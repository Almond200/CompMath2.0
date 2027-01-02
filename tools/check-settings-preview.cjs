// Compare the rendered Settings control with Practice, and guard the reported
// raw-comparison/linked-prose regression through HTML parsing and KaTeX. Then press every option of every
// setting: the screens that change must be the ones its row names, so pointing at it lights the right ones.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const url = process.env.COMPMATH_URL || 'http://localhost:8765';
const controlStyle = el => {
  const c = getComputedStyle(el);
  return { color: c.color, background: c.backgroundColor, radius: c.borderRadius,
    height: c.height, padding: c.padding, font: c.font, icon: el.querySelector('svg')?.outerHTML };
};
// What no still picture can show.
const NO_PICTURE = ['scroll'];
async function everySetting(browser) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
  const shots = process.env.UI_ARTIFACT_DIR, wrong = [];
  await page.goto(`${url}/#/settings`);
  await page.locator('.pv-screen .chain-toggle').waitFor({ state: 'attached' });
  const compare = await browser.newPage();
  const differing = (a, b) => compare.evaluate(async pair => {
    const [x, y] = await Promise.all(pair.map(async data => {
      const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + data)).blob());
      const c = new OffscreenCanvas(img.width, img.height).getContext('2d'); c.drawImage(img, 0, 0);
      return c.getImageData(0, 0, img.width, img.height).data;
    }));
    if (x.length !== y.length) return Infinity;
    let n = 0;
    for (let i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 60) n++;
    return n;
  }, [a, b]);
  // Every screen as it stands, a set of three at a time.
  const pictures = async name => {
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(2, 2);
    await page.waitForFunction(() => ['.pv-st', '.pv-sol', '.arena-st'].every(s => { const e = document.querySelector('.set-preview ' + s); return !e || e.textContent.trim(); }));
    await page.waitForTimeout(400);
    const out = {};
    while (await page.locator('.pv-prev').isEnabled()) await page.locator('.pv-prev').click();
    for (let set = 0; ; set++) {
      if (shots) await page.locator('.set-preview').screenshot({ path: `${shots}/settings-${name}-${set + 1}.png` });
      for (const screen of await page.locator('.pv-screen:not([hidden])').all())
        out[await screen.getAttribute('data-pv')] = (await screen.locator('.pv-frame').screenshot()).toString('base64');
      if (!await page.locator('.pv-next').isEnabled()) return out;
      await page.locator('.pv-next').click();
    }
  };
  const start = await pictures('start');
  const again = await pictures('again');
  for (const k of Object.keys(start)) assert.equal(await differing(start[k], again[k]), 0, `${k} draws the same twice`);
  const rows = await page.locator('.set-row:has([data-set])').evaluateAll(list => list.map(r => ({ named: (r.dataset.pv || '').split(' ').filter(Boolean),
    key: r.querySelector('[data-set]').dataset.set, values: [...r.querySelectorAll('[data-set]')].map(b => b.dataset.val), at: r.querySelector('[aria-checked="true"]').dataset.val })));
  assert(rows.length >= 23);
  for (const { key, named, values, at } of rows) {
    const changed = new Set(), drawn = [[at, start]];
    for (const value of values.filter(v => v !== at)) {
      await page.locator(`[data-set="${key}"][data-val="${value}"]`).click();
      const now = await pictures(`${key}-${value}`), seen = [];
      for (const k of Object.keys(start)) { const n = await differing(start[k], now[k]); if (n > 30) seen.push(`${k} ${n}`), changed.add(k); }
      // "Match device" looks like the light or the dark theme, whichever the device has.
      if (value === 'device') { console.log('theme device: as the device'); continue; }
      // Each option looks different from every other, not only from the first.
      for (const [other, then] of drawn) {
        let apart = false;
        for (const k of named) apart ||= await differing(then[k], now[k]) > 30;
        if (named.length && !apart) wrong.push(`${key}: ${other} and ${value} look the same`);
      }
      drawn.push([value, now]);
      console.log(`${key} ${value}: ${seen.join(', ') || 'nothing changes'}`);
      if (!NO_PICTURE.includes(key) && !named.length) wrong.push(`${key} has no preview`);
    }
    await page.locator(`[data-set="${key}"][data-val="${at}"]`).click();
    for (const k of named) if (!changed.has(k)) wrong.push(`${key} names ${k}, which it does not change`);
    for (const k of changed) if (!named.includes(k)) wrong.push(`${key} changes ${k}, which it does not name`);
  }
  assert.deepEqual(wrong, []);
  console.log('Every setting changes the preview screens it names, and no others');
}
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
      for (const [key, space] of [['browse', 'formulas'], ['page', 'formulas'], ['subject', 'formulas'], ['problem', 'practice'], ['search', 'practice'], ['space', 'practice'], ['contests', 'formulas'], ['lesson', 'learn'], ['arena', 'arena']]) {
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
    await everySetting(browser);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
