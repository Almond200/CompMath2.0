// Temporary (second technical audit): the profile tables on paper and at in-between widths, in three engines.
const playwright = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';
(async () => { await Promise.all((process.env.ENGINES || 'chromium,webkit,firefox').split(',').map(async engine => {
  const browser = await playwright[engine].launch();
  for (const [width, media, text] of true ? [[375, 'screen', 'larger'], [344, 'screen', 'larger'], [344, 'screen'], [390, 'screen', 'larger'], [720, 'print']] : [[680, 'print'], [720, 'print'], [650, 'screen'], [700, 'screen'], [768, 'screen'], [960, 'screen'], [1101, 'screen'], [1200, 'screen'], [375, 'screen'], [375, 'screen', 'larger'], [344, 'screen', 'larger'], [700, 'screen', 'larger']]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    for (const h of ['f/cevas-theorem', 'f/brahmaguptas-formula', 'f/de-moivre', 'f/inversion-facts', 'f/pythagorean-theorem', 'browse/topics/geo', 'problems/amc-8/2019']) {
      await page.goto(base + '/#/' + h); await page.emulateMedia({ media }); await page.waitForSelector('.pf-table', { timeout: 20000 }); if (text) await page.evaluate(t => document.documentElement.setAttribute('data-text', t), text); await page.waitForTimeout(400);
      const r = await page.evaluate(() => [...document.querySelectorAll('.pf-table')].map(t => Math.round(t.getBoundingClientRect().right - Math.min(t.parentElement.getBoundingClientRect().right, document.documentElement.clientWidth))));
      const worst = Math.max(...r); if (worst > 1) console.log(`${engine} ${width} ${media} ${text || ''} ${h}: a table ${worst}px too wide`);
    }
    await page.close();
  }
  await browser.close(); console.log(engine + ' done');
})); })().catch(e => { console.error(e); process.exitCode = 1; });
