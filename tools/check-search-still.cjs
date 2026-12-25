// The search box must never move the page behind it (the owner has met this since the first version).
// Every way into the box and every way of using it, from the top and from far down, on each kind of
// page, wide and phone, in Chrome's engine and, where it is installed, Safari's.
//   COMPMATH_URL=http://localhost:8765 node tools/check-search-still.cjs
// PROBE=1 only prints how far the page moved with parts of the fix switched off.
const assert = require('node:assert/strict');
const playwright = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';
const PAGES = ['#/formulas/geometry/circles', '#/f/power-of-a-point', '#/learn/geometry-1/g1.5/1', '#/practice', '#/problems/amc-10/2021',
  '#/settings', '#/'];
const NO_CSS = 'html:has(.topbar :focus) { scroll-padding-top: calc(var(--topbar-h) + 12px) !important; }';

(async () => {
  const rows = [], failures = [];
  const probe = true;
  for (const engine of ['chromium', 'webkit']) {
    let browser;
    try { browser = await playwright[engine].launch(engine === 'chromium' ? { executablePath: process.env.CHROME || undefined } : {}); }
    catch (e) { console.log(`${engine} is not installed here, so it was not checked.`); continue; }
    for (const variant of probe ? ['both', 'css only', 'holds only', 'neither'] : ['both']) for (const [width, height] of [[1280, 900], [375, 760]]) {
      const phone = width < 700, ways = phone ? ['tap', 'tab', 'click'] : ['click', 'slash', 'tab'];
      const cases = (probe ? PAGES.slice(0, 2) : PAGES).flatMap(hash => (probe ? [true] : [true, false]).flatMap(far => ways.map(way => ({ hash, far, way }))));
      const worker = async () => { try {
      const context = await browser.newContext({ viewport: { width, height }, hasTouch: phone });
      const page = await context.newPage(), errors = [];
      page.on('pageerror', e => errors.push(e.message));
      if (/css|neither/.test(variant)) await page.route('**/js/app.js*', async route => {
        const r = await route.fetch(); route.fulfill({ response: r, body: (await r.text()).replace('function holdPage(y) {', 'function holdPage(y) { return;') });
      });
      const y = () => page.evaluate(() => scrollY);
      while (cases.length) {
          const { hash, far, way } = cases.shift();
          const box = page.locator('#search-input');
          await page.goto('about:blank'); await page.goto(base + '/' + hash);
          await page.waitForFunction(() => document.querySelector('#content')?.textContent.trim().length > 40 && !/^\s*Loading/.test(document.querySelector('#content').textContent));
          if (/holds|neither/.test(variant)) await page.addStyleTag({ content: NO_CSS });
          await page.waitForTimeout(400);
          await page.evaluate(n => window.scrollTo({ top: n, behavior: 'instant' }), far ? 1500 : 0);
          await page.waitForTimeout(700);
          const seen = await box.evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
          if (!seen) continue;   // on a phone a textbook's bar scrolls away with the page
          const start = await y();
          let most = 0;
          const settle = async ms => { for (let t = 0; t < ms; t += 50) { most = Math.max(most, Math.abs(await y() - start)); await page.waitForTimeout(50); } };
          if (way === 'click') await box.click(); else if (way === 'tap') await box.tap(); else if (way === 'slash') await page.keyboard.press('/');
          else { await page.evaluate(() => { const all = [...document.querySelectorAll('.topbar a, .topbar button, .topbar input')].filter(e => e.offsetParent); all[all.indexOf(document.getElementById('search-input')) - 1].focus({ preventScroll: true }); }); await page.keyboard.press('Tab'); }
          await settle(700);
          const focused = most;
          // Keys that open no results: spaces, so the page behind stays in view. Slower than any hold lasts.
          for (let i = 0; i < 6; i++) { await page.keyboard.press('Space'); await settle(i % 2 ? 550 : 100); }
          for (let i = 0; i < 3; i++) { await page.keyboard.press('Backspace'); await settle(150); }
          const typed = most;
          await page.keyboard.type('circle', { delay: 90 });
          await page.locator('.results-meta').waitFor();
          await page.waitForTimeout(300);
          if (way === 'click') await box.fill(''); else { for (let i = 0; i < 12; i++) await page.keyboard.press('Backspace'); }
          await page.waitForFunction(() => !document.querySelector('.results-meta'));
          await page.waitForTimeout(1700);
          const back = Math.abs(await y() - start);
          for (let i = 0; i < 3; i++) await page.keyboard.press('Space');
          await page.keyboard.press('Escape'); await page.waitForTimeout(500);
          const closed = Math.abs(await y() - start);
          const row = { engine, variant, width, hash, far: far ? start : 0, way, focused, typed, back, closed };
          rows.push(row); if (probe) console.log(JSON.stringify(row));
          if (typed > 2 || back > 60 || closed > 60) failures.push(row);
      }
      if (errors.length) failures.push({ engine, width, errors });
      await context.close();
      } catch (e) { failures.push({ engine, variant, width, error: String(e).slice(0, 400) }); console.log(JSON.stringify(failures.at(-1))); }
      };
      await Promise.all([1, 2, 3, 4].map(worker));   // four pages at a time
    }
    await browser.close();
  }
  if (probe) return;
  assert.deepEqual(failures, [], 'the page moved behind the search box');
  console.log(`${rows.length} ways into and through the search box left the page where it was.`);
})().catch(e => { console.error(e); process.exit(1); });
