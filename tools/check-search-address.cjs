// A search has an address: Back, Forward, reload and emptying the box behave like pages do, and a
// bad address says so. COMPMATH_URL=http://localhost:8765 node tools/check-search-address.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const at = hash => page.waitForFunction(h => location.hash === h, hash);
  const box = page.locator('#search-input'), results = page.locator('.results-meta');

  await page.goto(base + '/#/formulas/geometry/circles');
  await page.getByRole('heading', { name: 'Geometry Formulas', level: 1 }).waitFor();
  // The math is typeset as it comes near, which moves the page a little; the place is read once it is still.
  // A place is the card at the top of the view and where it sits: the pixels above it change with what is typeset.
  const spot = () => page.evaluate(() => {
    const top = document.querySelector('.topbar').getBoundingClientRect().bottom + 8;
    const card = [...document.querySelectorAll('#content [id^="f-"]')].find(e => e.getBoundingClientRect().bottom > top);
    return card ? { card: card.id, top: Math.round(card.getBoundingClientRect().top), y: Math.round(scrollY), state: history.state } : null;
  });
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(1500);
  const place = await spot();
  assert(place, 'a card stands at the top of the view');
  await box.pressSequentially('power of a point', { delay: 40 });
  await at('#/search/power%20of%20a%20point');
  await results.waitFor();
  await page.locator('#content a[href="#/f/power-of-a-point"]').first().click();
  await page.getByRole('heading', { name: 'Power of a Point', level: 1 }).waitFor();
  await page.goBack(); await results.waitFor();
  assert.equal(await box.inputValue(), 'power of a point');
  await page.reload(); await results.waitFor();
  assert.equal(await box.inputValue(), 'power of a point', 'a reload keeps the search');
  await page.goBack();
  await page.getByRole('heading', { name: 'Geometry Formulas', level: 1 }).waitFor();
  assert.equal(await box.inputValue(), '', 'one Back leaves the search, however it was typed');
  let back;
  for (let i = 0; i < 40; i++) {
    back = await spot();
    if (back && back.card === place.card && Math.abs(back.top - place.top) < 60) break;
    await page.waitForTimeout(100);
  }
  assert(back && back.card === place.card && Math.abs(back.top - place.top) < 60, 'Back returns to the same place: ' + JSON.stringify([place, back]));

  // Emptying the box returns to where the search began, and the box keeps the focus.
  // The address names the group in view, so it is read here rather than taken from the first visit.
  const from = await page.evaluate(() => location.hash);
  await box.click(); await box.pressSequentially('ptolemy', { delay: 30 }); await results.waitFor();
  await box.fill('');
  await at(from);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'search-input');

  await page.goto(base + '/#/special/search/angle%20bisector');
  await at('#/search/angle%20bisector'); await results.waitFor();
  await page.goto(base + '/#/search/%CF%80'); await page.reload(); await results.waitFor();
  assert(await page.locator('#content .card-name').count() > 3, 'a symbol finds cards');

  for (const hash of ['#/f/no-such-card', '#/problem/2019-no-such-1', '#/no/such/page']) {
    await page.goto(base + '/' + hash);
    await page.getByRole('heading', { name: 'We couldn’t find that page' }).waitFor();
  }
  await page.goto(base + '/#'); await page.locator('.home:not(.static-home)').waitFor();
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('Search addresses, Back, reload, emptying the box, symbols and bad addresses passed.');
})().catch(error => { console.error(error); process.exit(1); });
