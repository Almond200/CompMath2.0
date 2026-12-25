const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 375, height: 760 }, hasTouch: true }), page = await c.newPage();
  const look = async label => console.log(label, JSON.stringify(await page.evaluate(() => ({ y: scrollY, h: document.documentElement.scrollHeight, bar: document.querySelector('.topbar').getBoundingClientRect().bottom, state: history.state, hash: location.hash,
    els: [...document.querySelectorAll('#content [id]')].map(e => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.top), Math.round(r.height), e.querySelectorAll('.katex').length, (e.textContent.match(/\$/g) || []).length]; }).filter(r => r[1] + r[2] > -1400 && r[1] < 900) }))));
  await page.goto(process.env.COMPMATH_URL + '/#/formulas/geometry/circles'); await page.waitForFunction(() => document.querySelector('#content')?.textContent.trim().length > 40 && !/^\s*Loading/.test(document.querySelector('#content').textContent)); await page.waitForTimeout(400);
  await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' })); await page.waitForTimeout(150); await look('0.15s'); await page.waitForTimeout(2500); await look('before');
  const box = page.locator('#search-input'), r = await box.boundingBox();
  await page.mouse.click(r.x + 60, r.y + r.height / 2); await page.keyboard.type('circle', { delay: 60 }); await page.locator('#content .results-meta').waitFor(); await page.waitForTimeout(300);
  await box.fill(''); await page.waitForTimeout(400); await look('back 0.4s'); await page.waitForTimeout(2500); await look('back 3s');
  await b.close();
})();
