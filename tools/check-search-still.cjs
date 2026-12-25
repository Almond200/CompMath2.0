// The search box must never move the page behind it (the owner has met this since the first version).
// Every way into the box and every way of using it, from the top and from far down, on each kind of
// page, wide and phone, in Chrome's engine and, where it is installed, Safari's.
//   COMPMATH_URL=http://localhost:8765 node tools/check-search-still.cjs
const assert = require('node:assert/strict');
const playwright = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';
const PAGES = ['#/formulas/geometry/circles', '#/f/power-of-a-point', '#/learn/geometry-1/g1.5/1', '#/practice', '#/problems/amc-10/2021',
  '#/settings', '#/'];

const RESULTS = '#content .results-meta:not(.set-preview *)';   // the Settings preview shows results of its own

(async () => {
  const rows = [], failures = [];
  for (const engine of ['chromium', 'webkit']) {
    let browser;
    try { browser = await playwright[engine].launch(engine === 'chromium' ? { executablePath: process.env.CHROME || undefined } : {}); }
    catch (e) { console.log(`${engine} is not installed here, so it was not checked.`); continue; }
    for (const [width, height] of [[1280, 900], [375, 760]]) {
      const phone = width < 700, ways = phone ? ['tap', 'tab', 'click'] : ['click', 'slash', 'tab'];
      // From the very top the page can't move up, so one way in is enough there.
      const cases = PAGES.flatMap(hash => [...ways.map(way => ({ hash, far: true, way })), { hash, far: false, way: ways[0] }]);
      const worker = async () => {
        const context = await browser.newContext({ viewport: { width, height }, hasTouch: phone });
        const page = await context.newPage(), errors = [];
        let now = '';
        try {
          page.on('pageerror', e => errors.push(e.message));
          const y = () => page.evaluate(() => scrollY);
          // Once the page is drawn again, pixels above change with what is typeset, so its place is where
          // the first thing with an id on screen sits.
          const mark = () => page.evaluate(() => {
            const e = [...document.querySelectorAll('#content [id]')].find(e => { const r = e.getBoundingClientRect(); return r.height && r.top > 90 && r.top < innerHeight; });
            return e ? { id: e.id, top: e.getBoundingClientRect().top } : { y: scrollY };
          });
          const moved = m => page.evaluate(m => {
            const e = m.id && document.getElementById(m.id);
            return Math.round(Math.abs(e ? e.getBoundingClientRect().top - m.top : scrollY - m.y)) || 0;
          }, { y: 0, ...m });
          while (cases.length) {
            const { hash, far, way } = cases.shift();
            now = hash + ' ' + way + (far ? ' far' : ' top');
            const box = page.locator('#search-input');
            await page.goto('about:blank'); await page.goto(base + '/' + hash);
            await page.waitForFunction(() => document.querySelector('#content')?.textContent.trim().length > 40 && !/^\s*Loading/.test(document.querySelector('#content').textContent));
            await page.waitForTimeout(400);
            await page.evaluate(n => window.scrollTo({ top: n, behavior: 'instant' }), far ? 1500 : 0);
            // Still once nothing has moved for a second: on a first visit fonts and math are still arriving.
            for (let last = '', same = 0, n = 0; same < 5 && n < 40; n++) { const now = JSON.stringify([await mark(), await y()]); same = now === last ? same + 1 : 0; last = now; await page.waitForTimeout(200); }
            const seen = await box.evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
            if (!seen) continue;   // on a phone a textbook's bar scrolls away with the page
            const start = await y(), place = await mark();
            let most = 0;
            const settle = async ms => { for (let t = 0; t < ms; t += 50) { most = Math.max(most, Math.abs(await y() - start)); await page.waitForTimeout(50); } };
            // The pointer itself, not Playwright's click(), which first scrolls the page on its own account.
            const r = await box.boundingBox(), at = [r.x + r.width / 2, r.y + r.height / 2];
            if (way === 'click') await page.mouse.click(...at); else if (way === 'tap') await page.touchscreen.tap(...at); else if (way === 'slash') await page.keyboard.press('/');
            else { await page.evaluate(() => { const all = [...document.querySelectorAll('.topbar a, .topbar button, .topbar input')].filter(e => e.offsetParent); all[all.indexOf(document.getElementById('search-input')) - 1].focus({ preventScroll: true }); }); await page.keyboard.press('Tab'); }
            await settle(700);
            const focused = most;
            // Keys that open no results: spaces, so the page behind stays in view. Some come slowly, as a reader types.
            for (let i = 0; i < 6; i++) { await page.keyboard.press('Space'); await settle(i % 2 ? 550 : 100); }
            for (let i = 0; i < 3; i++) { await page.keyboard.press('Backspace'); await settle(150); }
            const typed = most;
            await page.keyboard.type('circle', { delay: 90 });
            await page.locator(RESULTS).waitFor();
            await page.waitForTimeout(300);
            if (way === 'click') await box.fill(''); else { for (let i = 0; i < 12; i++) await page.keyboard.press('Backspace'); }
            await page.locator(RESULTS).waitFor({ state: 'detached' });
            await page.waitForTimeout(1700);
            const back = await moved(place);
            for (let i = 0; i < 3; i++) await page.keyboard.press('Space');
            await page.keyboard.press('Escape'); await page.waitForTimeout(500);
            const closed = await moved(place);
            // Escape with the results open goes back to the page as well.
            await page.mouse.click(...at); await page.keyboard.type('circle', { delay: 60 }); await page.locator(RESULTS).waitFor();
            await page.keyboard.press('Escape'); await page.locator(RESULTS).waitFor({ state: 'detached' });
            await page.waitForTimeout(1700);
            const escaped = await moved(place);
            const row = { engine, width, hash, far: far ? start : 0, way, focused, typed, back, closed, escaped };
            rows.push(row);
            if (typed > 2 || back > 20 || closed > 20 || escaped > 20) failures.push(row);
          }
          if (errors.length) failures.push({ engine, width, errors });
          await context.close();
        } catch (e) { failures.push({ engine, width, case: now, at: await page.evaluate(() => [location.hash, document.querySelector('#search-input').value, JSON.stringify(history.state), document.querySelector('#content').textContent.trim().slice(0, 80)]).catch(() => 0), error: String(e).slice(0, 200) }); }
      };
      await Promise.all([1, 2, 3, 4].map(worker));   // four pages at a time
    }
    await browser.close();
  }
  assert(rows.length > 40, 'only ' + rows.length + ' cases ran');
  assert(!failures.length, 'the page moved behind the search box:\n' + failures.map(f => JSON.stringify(f)).join('\n'));
  console.log(`${rows.length} ways into and through the search box left the page where it was.`);
})().catch(e => { console.error(e); process.exit(1); });
