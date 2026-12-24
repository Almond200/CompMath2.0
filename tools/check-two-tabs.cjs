// Two real tabs of the app: neither undoes what the other saved (js/tab-sync.js).
// COMPMATH_URL=http://localhost:8765 node tools/check-two-tabs.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';
const stored = (page, key) => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const context = await browser.newContext();
  const errors = [];
  const tab = async hash => {
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/' + hash);
    await page.locator('body:not(.app-pending)').waitFor();
    return page;
  };
  // `deaf` tabs miss the notices browsers send between tabs, as a tab asleep in the background can.
  for (const deaf of [false, true]) {
    await context.clearCookies();
    const first = await tab('#/settings');
    await first.evaluate(() => localStorage.clear());
    await first.close();
    const older = await tab('#/formulas/geometry/circles');
    if (deaf) await older.evaluate(() => window.addEventListener('storage', e => e.stopImmediatePropagation(), true));
    const newer = await tab('#/settings');

    // Settings: density in one tab, text size in the other.
    await newer.locator('[data-set="density"][data-val="compact"]').first().click();
    await newer.evaluate(() => {
      const lists = JSON.parse(localStorage.getItem('mq-lists'));
      lists.items.push({ id: 'l_other', name: 'Made in the other tab', ids: [] });
      localStorage.setItem('mq-lists', JSON.stringify(lists));
    });
    await older.evaluate(() => { location.hash = '#/settings'; });
    await older.locator('[data-set="text"][data-val="large"]').first().click();
    const prefs = (await stored(older, 'mq-settings')).prefs;
    assert.deepEqual([prefs.density, prefs.text], ['compact', 'large'], 'both settings are kept');
    if (!deaf) assert.equal(await older.locator('html').getAttribute('data-density'), 'compact', 'the older tab shows the newer setting');

    // Lists: a star in the older tab keeps the list made in the newer one.
    await older.evaluate(() => { location.hash = '#/formulas/geometry/circles'; });
    await older.locator('.star-btn').first().click();
    const lists = (await stored(older, 'mq-lists')).items;
    assert(lists.some(l => l.id === 'l_other'), 'the list made in the other tab is kept');
    assert.equal(lists.find(l => l.id === 'starred').ids.length, 1);

    // A practice set finished in the newer tab stays finished when the older tab closes.
    const id = await older.evaluate(() => {
      const set = PracticeSessions.create('Two tabs', 'Any', ['2016-aime-i-1', '2016-aime-i-2']);
      PracticeSessions.save(localStorage, set);
      location.hash = '#/practice/set/' + set.id;
      return set.id;
    });
    await older.locator('#practice-answer').waitFor();
    await newer.goto(base + '/#/practice/set/' + id);
    await newer.locator('#practice-answer').fill('277');
    await newer.locator('#finish-practice').click();
    await newer.locator('.app-confirm').getByRole('button', { name: 'Finish and review' }).click();
    await newer.waitForFunction(id => PracticeSessions.read(localStorage).find(s => s.id === id).status === 'finished', id);
    if (!deaf) await older.locator('#practice-answer').waitFor({ state: 'detached' });
    await older.close({ runBeforeUnload: false });
    await newer.waitForTimeout(300);
    const set = await newer.evaluate(id => PracticeSessions.read(localStorage).find(s => s.id === id), id);
    assert.equal(set.status, 'finished'); assert.equal(set.answers['2016-aime-i-1'], '277');
    await newer.close();
  }
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('Two tabs: settings, lists and a finished practice set all kept, with and without notices between tabs.');
})().catch(error => { console.error(error); process.exit(1); });
