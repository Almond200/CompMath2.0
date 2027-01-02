// A light look at the app on phones, tablets and large screens, in every browser engine that is installed (GitHub has
// Chrome's, Safari's and Firefox's). On each device a few kinds of pages must open without a script error, a broken
// formula, sideways scrolling or a cut-off control, and a search must open a card.
//   COMPMATH_URL=http://localhost:8765 node tools/check-devices.cjs      SHOTS=folder keeps a picture of every page
const assert = require('node:assert/strict'), path = require('path'), playwright = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765', shots = process.env.SHOTS;
const PAGES = ['#/', '#/formulas/geometry/circles', '#/f/power-of-a-point', '#/f/euler-quadrilateral', '#/practice', '#/problem/2024-aime-i-11', '#/problems/amc-10/2021',
  '#/arena', '#/learn', '#/learn/geometry-1/g1.5/1', '#/settings', '#/browse/topics'];
const { devices } = playwright, size = (width, height, touch) => ({ viewport: { width, height }, hasTouch: !!touch });
const DEVICES = {
  'small iPhone (SE)': devices['iPhone SE'], 'iPhone 15 Pro': devices['iPhone 15 Pro'], 'iPhone 15 Pro sideways': devices['iPhone 15 Pro landscape'],
  'iPad Mini': devices['iPad Mini'], 'iPad Pro 11 sideways': devices['iPad Pro 11 landscape'],
  'Pixel 7': devices['Pixel 7'], 'folding phone, closed': { ...devices['Pixel 7'], viewport: { width: 344, height: 882 } }, 'Android tablet': devices['Galaxy Tab S4'],
  'laptop': size(1440, 900), 'large screen': size(2560, 1440),
};
const APPLE = /iP(hone|ad)/;
// Chrome's engine opens all of them; Safari's its own devices and the computers; Firefox can't play a phone, so the computers.
const fits = (engine, name) => engine === 'chromium' || !/iP|Pixel|phone|tablet/.test(name) || (engine === 'webkit' && APPLE.test(name));

const look = () => {
  const wide = document.documentElement.clientWidth, cut = [];
  const inScroller = e => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX)) return true; return false; };
  for (const e of document.querySelectorAll('#content button, #content input, #content select, #content a, #content .pf-odd, #content .katex-display .base, .topbar button, .topbar input, .topbar a')) {
    const r = e.getBoundingClientRect();
    if (r.width && r.height && getComputedStyle(e).visibility !== 'hidden' && (r.right > wide + 1 || r.left < -1) && !inScroller(e)) cut.push((e.id || e.className || e.textContent).toString().trim().slice(0, 40));
  }
  return { over: document.documentElement.scrollWidth - wide, broken: document.querySelectorAll('#content .katex-error').length, cut: [...new Set(cut)].slice(0, 5) };
};
(async () => {
  const bad = [], engines = []; let count = 0;
  for (const engine of ['chromium', 'webkit', 'firefox']) {
    let browser;
    try { browser = await playwright[engine].launch(engine === 'chromium' ? { executablePath: process.env.CHROME || undefined } : {}); }
    catch (e) {
      // GitHub installs all three, so there an engine that does not start is a failure.
      if (process.env.CI) bad.push(`${engine} did not start: ${e.message.split('\n')[0]}`);
      else console.log(`${engine} did not start here, so it was not checked: ${e.message.split('\n')[0]}`);
      continue;
    }
    engines.push(engine);
    const queue = Object.keys(DEVICES).filter(name => fits(engine, name));
    await Promise.all([1, 2, 3].map(async () => {
      for (let name; (name = queue.shift());) {
        const { defaultBrowserType, ...options } = DEVICES[name], context = await browser.newContext(options), page = await context.newPage();
        let where = ''; const say = text => bad.push(`${engine}, ${name}, ${where}: ${text}`);
        page.on('pageerror', e => say('script error: ' + e.message));
        try {
          for (const hash of PAGES) {
            where = hash;
            await page.goto('about:blank'); await page.goto(`${base}/${hash}`);
            await page.waitForFunction(() => { const c = document.querySelector('#content'); return c && c.textContent.trim().length > 40 && !/^\s*Loading/.test(c.textContent); });
            await page.waitForTimeout(400);
            if (await page.locator('#content .route-status').count()) say('the app has no such page');
            const seen = await page.evaluate(look); count++;
            if (seen.over > 1) say(`scrolls sideways by ${seen.over}px`);
            if (seen.broken) say(`${seen.broken} broken formulas`);
            if (seen.cut.length) say('cut off at the edge: ' + seen.cut.join(', '));
            // A card's odds name three contests; opened in full they hold the longest names.
            const more = page.locator('.pf-odds .fam-more-btn');
            if (await more.count()) {
              await more.evaluate(button => button.click());
              const all = await page.evaluate(look);
              if (all.over > 1 || all.cut.length) say('with every contest open, cut off at the edge: ' + all.cut.join(', '));
            }
            if (shots) await page.screenshot({ path: path.join(shots, `${engine}-${name}-${hash}`.replace(/[^\w-]+/g, '_') + '.png') });
          }
          where = 'search';
          const box = page.locator('#search-input');
          await (options.hasTouch ? box.tap() : box.click()); await page.keyboard.type('power of a point');
          const hit = page.locator('#content a[href="#/f/power-of-a-point"], #content [data-id="power-of-a-point"] a').first();
          await hit.waitFor({ timeout: 8000 });
          await (options.hasTouch ? hit.tap() : hit.click());
          await page.waitForFunction(() => location.hash === '#/f/power-of-a-point', null, { timeout: 5000 });
        } catch (e) { say(e.message.split('\n')[0]); }
        await context.close();
      }
    }));
    await browser.close();
  }
  assert(!bad.length, bad.join('\n'));
  assert(count, 'no browser engine started, so no page was opened');
  console.log(`${count} pages opened cleanly in ${engines.join(', ')} on phones, tablets and computers, and a search opened a card on each.`);
})().catch(e => { console.error(e.message || e); process.exit(1); });
