// Saved work survives: a backup and its import, a study database that won't open or drops its connection,
// asking the browser to keep progress, and popups that close with their page. In Chrome's engine and Safari's.
//   COMPMATH_URL=http://localhost:8765 node tools/check-saved-progress.cjs
const assert = require('node:assert/strict'), fs = require('fs');
const { chromium, webkit } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';
const LISTS = { items: [{ id: 'starred', name: 'Starred', ids: ['crt'], builtin: true }, { id: 'u_mine', name: 'Mine', ids: ['vietas-quadratic', 'crt'] }] };
const ATTEMPT = { session: 'old', slug: '2018-amc-10a-1', identity: '2018-amc-10a-1', subjects: ['alg'], outcome: 'correct', answer: 'A', elo: 1200, at: 1000 };
const LESSON = { id: 'lesson-open', source: 'learn', type: 'exposure', kind: 'lesson', item: 'G1.1.5', outcome: 'opened', at: 2000 };
const DAY = 864e5;

async function check(engine) {
  const browser = await engine.launch({ executablePath: engine === chromium && process.env.CHROME || undefined }), errors = [];
  // Each part starts from its own empty browser. `window.testDb.dead` makes the study database fail to open.
  const fresh = async (seed = {}, init) => {
    const context = await browser.newContext({ acceptDownloads: true }), page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/favicon.svg');
    await page.evaluate(s => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); }, seed);
    await context.addInitScript(() => {
      const T = window.testDb = { dead: sessionStorage.getItem('dead') === '1', open: [] }, open = IDBFactory.prototype.open;
      IDBFactory.prototype.open = function (...a) {
        if (T.dead) throw new DOMException('Internal error opening backing store for indexedDB.open.', 'UnknownError');
        const r = open.apply(this, a); r.addEventListener('success', () => T.open.push(r.result)); return r;
      };
    });
    if (init) await context.addInitScript(init);
    return { context, page };
  };
  const go = async (page, hash) => { await page.goto(base + '/' + hash); await page.locator('body:not(.app-pending)').waitFor(); };
  const local = page => page.evaluate(() => Object.fromEntries(Object.entries(localStorage)));
  const exported = async page => {
    const [d] = await Promise.all([page.waitForEvent('download'), page.locator('.progress-export').click()]);
    return JSON.parse(fs.readFileSync(await d.path(), 'utf8'));
  };
  const pickImport = async (page, file, all) => {
    await page.locator('.progress-file').setInputFiles({ name: 'progress.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) });
    const d = page.locator('dialog.app-confirm[open]'); await d.waitFor();
    if (all) for (const box of await d.locator('input[type=checkbox]').all()) await box.check();
    await d.getByRole('button', { name: 'Import', exact: true }).click();
  };

  // 1. A backup brings everything back in an empty browser.
  const learn = { v: 1, read: { 'geometry-1/G1.1/1': 5 }, checks: { 'geometry-1/G1.1#c-1': { a: '7', ok: true, open: true } }, problems: {}, notes: { 'geometry-1/G1.1#c-1': 'a note' } };
  const seed = { 'mq-lists': LISTS, 'mq-learn2': learn, 'mq-quiz-misses': { crt: 2 }, 'mq-flashcards-prefs': { fresh: 5 }, theme: 'dark',
    'mq-arena': { version: 1, events: [ATTEMPT], session: null }, 'mq-learning-activity': { version: 1, events: [LESSON] } };
  const a = await fresh(seed); await go(a.page, '#/settings');
  await a.page.evaluate(() => { const P = PracticeSessions, s = P.create('Circles', 'Any difficulty', ['2025-amc-8-12']); s.answers['2025-amc-8-12'] = 'C'; P.finish(s); P.save(localStorage, s); });
  const before = await local(a.page), file = await exported(a.page);
  assert.match(await a.page.locator('.progress-msg').innerText(), /^Exported\.$/);
  assert.match(await a.page.locator('.progress-kept').innerText(), /Last exported /);
  const b = await fresh(); await go(b.page, '#/settings');
  await Promise.all([b.page.waitForEvent('load'), pickImport(b.page, file, true)]);
  await b.page.locator('body:not(.app-pending)').waitFor();
  const after = await local(b.page);
  for (const k of ['mq-learn2', 'mq-quiz-misses', 'mq-flashcards-prefs', 'mq-practice-sets', 'mq-lists']) assert.deepEqual(JSON.parse(after[k]), JSON.parse(before[k]), k + ' comes back');
  assert.equal(after.theme, 'dark');
  const study = await b.page.evaluate(() => StudyStorage.snapshot());
  assert.deepEqual([study.arena.events, study.activity.events], [[ATTEMPT], [LESSON]], 'Arena results and study history come back');

  // 2. The study database won't open: the rest is exported and imported, and the reader is told.
  await a.page.evaluate(() => sessionStorage.setItem('dead', '1')); await a.page.reload(); await a.page.locator('body:not(.app-pending)').waitFor();
  const partial = await exported(a.page);
  assert.deepEqual(partial.data['mq-lists'], LISTS); assert(partial.data['mq-learn2'] && partial.data['mq-practice-sets']);
  assert(!('mq-arena' in partial.data));
  assert.match(await a.page.locator('.progress-msg').innerText(), /without Arena results and study history/);
  const c = await fresh(); await go(c.page, '#/settings'); await c.page.evaluate(() => sessionStorage.setItem('dead', '1'));
  await c.page.reload(); await c.page.locator('body:not(.app-pending)').waitFor();
  await pickImport(c.page, file, true);
  const told = c.page.getByRole('dialog', { name: 'Imported without Arena results' }); await told.waitFor();
  await c.page.evaluate(() => sessionStorage.removeItem('dead'));
  await Promise.all([c.page.waitForEvent('load'), told.getByRole('button', { name: 'Reload' }).click()]);
  await c.page.locator('body:not(.app-pending)').waitFor();
  assert.deepEqual(JSON.parse((await local(c.page))['mq-learn2']), learn);
  await c.page.evaluate(() => sessionStorage.setItem('dead', '1')); await go(c.page, '#/arena'); await c.page.reload();
  await c.page.getByText('Arena progress is unavailable').waitFor(); await c.page.getByText('Reload the page to try again.').waitFor();
  // A file with nothing but Arena results changes nothing and says why.
  await go(c.page, '#/settings');
  await pickImport(c.page, { ...file, data: { 'mq-arena': file.data['mq-arena'] } }, true);
  await c.page.getByText('nothing was imported').waitFor();

  // 3. The browser drops the connection while a set is open: answers are still saved.
  const d = await fresh(); await go(d.page, '#/arena');
  await d.page.getByRole('button', { name: 'Start placement' }).click();
  await d.page.locator('.arena-response').waitFor();
  const drop = () => d.page.evaluate(() => { testDb.open.forEach(db => db.close()); return testDb.open.length; });
  assert(await drop() >= 1);
  const typed = d.page.locator('#practice-answer'), choice = d.page.locator('[data-practice-answer]').first();
  if (await typed.count()) await typed.fill('7'); else await choice.click();
  await d.page.waitForFunction(() => StudyStorage.snapshot().then(s => !!s.arena.session.round.items[0].draft));
  await drop();
  await d.page.getByRole('button', { name: 'Give up' }).click();
  await d.page.locator('dialog.app-confirm[open]').getByRole('button', { name: 'Give up' }).click();
  await d.page.waitForFunction(() => StudyStorage.snapshot().then(s => !!s.arena.session.round.items[0].outcome));
  await drop();
  await go(d.page, '#/arena'); await d.page.getByText('Placement set').first().waitFor();
  assert.equal(await d.page.getByText('Arena progress is unavailable').count(), 0);
  assert.equal(await d.page.locator('.arena-save-error').count(), 0);

  // 4. The browser is asked to keep progress once there is some, and a reminder comes seldom.
  const stub = () => { window.asked = 0; const s = navigator.storage || {}; Object.defineProperty(navigator, 'storage', { configurable: true, value: s });
    s.persist = async () => { window.asked++; return false; }; s.persisted = async () => false; };
  const e = await fresh({}, stub); await go(e.page, '#/f/crt'); await go(e.page, '#/learn'); await go(e.page, '#/f/crt');
  assert.equal(await e.page.evaluate(() => asked), 0, 'nothing to keep yet');
  await e.page.locator('.star-btn').first().click();
  await e.page.evaluate(() => { location.hash = '#/learn'; }); await e.page.waitForFunction(() => asked === 1);
  await e.page.evaluate(() => { location.hash = '#/f/crt'; }); await e.page.waitForTimeout(300);
  assert.equal(await e.page.evaluate(() => asked), 1, 'asked once');
  const remind = record => e.page.evaluate(async r => { localStorage.setItem('mq-keep', JSON.stringify(r)); let said = 0; await KeepProgress.remind(() => said++); await KeepProgress.remind(() => said++); return said; }, record);
  const now = Date.now();
  assert.equal(await remind({}), 0, 'not on the first day');
  assert.equal(await remind({ since: now - 8 * DAY }), 1, 'once after a week');
  assert.equal(await remind({ since: now - 90 * DAY, reminded: now - 29 * DAY }), 0);
  assert.equal(await remind({ since: now - 90 * DAY, reminded: now - 31 * DAY }), 1, 'again after a month');
  assert.equal(await remind({ since: now - 90 * DAY, exported: now - 2 * DAY }), 0, 'not after an export');
  await e.page.evaluate(n => localStorage.setItem('mq-keep', JSON.stringify({ since: n })), now - 8 * DAY);
  await e.page.reload(); await e.page.locator('.toast.show', { hasText: 'saved only in this browser' }).waitFor();

  // 5. Popups close when their page does; a question left that way is not a yes.
  const f = await fresh({ 'mq-lists': LISTS }), p = f.page;
  const popups = [
    ['By tag', '#/f/crt', () => p.locator('#adv-btn').click(), '.adv-tagmodal'],
    ['Filters', '#/formulas/geometry', () => p.locator('#filters-btn').click(), '.settings-modal'],
    ['Add to list', '#/f/crt', () => p.locator('.addlist-btn').first().click(), '.listmenu'],
    ['New list', '#/learn/lists', () => p.locator('.pl-new-btn').first().click(), 'dialog.app-dialog[open]'],
    ['Delete list', '#/list/u_mine', () => p.getByRole('button', { name: /Delete/ }).first().click(), 'dialog.app-confirm[open]']];
  for (const [name, hash, open, box] of popups) {
    await go(p, '#/practice'); await p.evaluate(h => { location.hash = h; }, hash);
    await p.waitForFunction(() => !/Loading/.test(document.querySelector('#content').textContent));
    await open(); await p.locator(box).first().waitFor();
    await p.goBack(); await p.getByRole('heading', { name: 'Practice', exact: true }).waitFor();
    assert.equal(await p.locator(box).count(), 0, name + ' closes with its page');
    await p.keyboard.press('Tab');
    assert.notEqual(await p.evaluate(() => document.activeElement.tagName), 'BODY', name + ' lets the keyboard go');
  }
  assert.deepEqual(JSON.parse((await local(p))['mq-lists']).items.map(l => l.id), ['starred', 'u_mine'], 'Back is not a yes to Delete');
  assert.deepEqual(errors, []);
  await browser.close();
  console.log(engine.name() + ': backups, the study database, keeping progress and popups checked');
}
(async () => { for (const engine of [chromium, webkit]) await check(engine); })().catch(e => { console.error(e); process.exit(1); });
