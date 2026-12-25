// Printing: a card prints without the navigation and buttons and with every solution, from the dark theme
// too, and a card, a lesson and a contest paper each make a PDF that is no wider than the paper.
//   COMPMATH_URL=http://localhost:8765 node tools/check-print.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  try {
    for (const theme of ['light', 'dark']) {
      // 720 px is about what a letter page holds between its margins.
      const page = await browser.newPage({ viewport: { width: 720, height: 960 } }), errors = [];
      page.setDefaultTimeout(20000); page.on('pageerror', e => errors.push(e.message));
      await page.addInitScript(t => localStorage.setItem('theme', t), theme);
      const open = async (hash, ready) => { await page.emulateMedia({ media: 'screen' }); await page.goto(base + '/' + hash); await page.locator(ready).first().waitFor(); };
      const shown = sel => page.locator(sel).evaluateAll(es => es.filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').map(e => e.className || e.id));

      await open('#/f/vietas-quadratic', '.detail .sol-toggle');
      assert.equal(await page.locator('.problem-sol').first().isVisible(), false, 'on screen a solution waits for its button');
      await page.emulateMedia({ media: 'print' });
      assert.deepEqual(await shown('.topbar, .sidebar, .page-tools, .detail-actions, .back-link, .sol-toggle, .show-more-btn, .star-btn, .copy-btn, .skip-link'), [], `${theme}: no navigation or buttons on paper`);
      assert.equal(await page.locator('.problem-sol').evaluateAll(es => es.every(e => e.getClientRects().length > 0)), true, `${theme}: every solution prints`);
      assert.equal(await page.locator('.detail .katex').first().isVisible(), true);
      assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'light', 'paper is light');

      for (const [name, hash, ready] of [['card', '#/f/vietas-quadratic', '.detail .katex'], ['lesson', '#/learn/geometry-1/g1.1/1', '.lesson-page'], ['contest paper', '#/problems/aime/2019', '.pf-stats']]) {
        await open(hash, ready); await page.emulateMedia({ media: 'print' });
        assert.deepEqual(await shown('.topbar'), [], `${theme} ${name}: no top bar`);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        assert.ok(wide <= 1, `${theme} ${name}: ${wide} px wider than the paper`);
        const pdf = await page.pdf({ format: 'Letter' });
        assert.ok(pdf.length > 10000 && pdf.subarray(0, 5).toString() === '%PDF-', `${theme} ${name}: a PDF with something on it`);
      }
      assert.deepEqual(errors, []);
      console.log(theme, 'a card, a lesson and a contest paper print'); await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
