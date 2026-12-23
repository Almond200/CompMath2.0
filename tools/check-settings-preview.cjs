// Compare the rendered Settings control with Practice, and guard the reported
// raw-comparison/linked-prose regression through HTML parsing and KaTeX.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const url = process.env.COMPMATH_URL || 'http://localhost:8765';
const controlStyle = el => {
  const c = getComputedStyle(el);
  return { color: c.color, background: c.backgroundColor, radius: c.borderRadius,
    height: c.height, padding: c.padding, font: c.font, icon: el.querySelector('svg')?.outerHTML };
};
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/chromium', args: ['--no-sandbox'] });
  try {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
      await page.addInitScript(t => localStorage.setItem('theme', t), theme);
      await page.goto(`${url}/#/problem/2025-amc-10a-9`);
      await page.locator('.chain-toggle').waitFor();
      const actual = await page.locator('.chain-toggle').evaluate(controlStyle);
      await page.goto(`${url}/#/settings`);
      const preview = page.locator('[data-pv="problem"] .chain-toggle');
      await preview.waitFor({ state: 'attached' });
      assert.deepEqual(await preview.evaluate(controlStyle), actual, 'preview matches Practice control');
      for (const [key, space] of [['browse', 'formulas'], ['page', 'formulas'], ['subject', 'formulas'], ['problem', 'practice'], ['search', 'practice'], ['space', 'practice'], ['contests', 'formulas'], ['lesson', 'learn']]) {
        assert.equal(await page.locator(`[data-pv="${key}"] .pv-inner`).getAttribute('data-space'), space);
      }
      // The textbook screen is drawn by the page's own code: the same section and the same line above it.
      const code = (await page.locator('[data-pv="lesson"] .lb-code').first().textContent()).trim();
      await page.goto(`${url}/#/learn/combinatorics-2/c2.5/1`);
      await page.locator('.cp-root .learn-h').waitFor();
      assert.equal((await page.locator('.cp-root .learn-h .lb-code').textContent()).trim(), code);
      assert.equal(await page.locator('.cp-note a[href="#/learn"]').count(), 1);
      assert.equal(await page.locator('.katex-error').count(), 0);
      console.log(`${theme}: Settings control fidelity and the textbook page passed`);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
