// A link that names a place on a page lands there the first time, also on a slow connection, in Chromium
// and in WebKit (Safari, which does not hold the page still when something above the reader appears), at a
// computer's and a phone's width. Run it after changing landOn in js/textbooks.js or how js/app.js loads a
// page or saves the reader's place. COMPMATH_URL=http://localhost:8765 node tools/check-jumps.cjs
const { chromium, webkit } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';
const VIEWS = { computer: { viewport: { width: 1400, height: 700 } }, phone: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true } };
const wait = ms => new Promise(done => setTimeout(done, ms));
(async () => {
  const fails = []; let jumps = 0;
  for (const [engine, type] of Object.entries({ chromium, webkit })) {
    const browser = await type.launch({ executablePath: engine === 'chromium' && process.env.CHROME || undefined });
    for (const [view, options] of Object.entries(VIEWS)) {
      const context = await browser.newContext(options), page = await context.newPage(), where = `${engine}, ${view}`;
      // The slow connection: a chapter's files take 1.2 seconds, the contest statements 3.
      await page.route(/js\/data\/curriculum\/geometry-1\/g1\.08/, async route => { await wait(1200); await route.continue(); });
      await page.route(/js\/data\/problems\/statements\//, async route => { await wait(3000); await route.continue(); });
      const go = hash => turn(() => page.evaluate(h => { location.hash = h; }, hash));
      const drawn = () => page.waitForFunction(() => !document.querySelector('#content .route-status') && document.querySelector('#content').textContent.trim());
      // Goes to another page and waits until it is drawn. The app hears of a new address a moment after the click;
      // on a busy machine, asking `drawn` before that found the old page still there (2026-12-29).
      const turn = async act => {
        await page.evaluate(() => { window.turned = false; addEventListener('hashchange', () => { window.turned = true; }, { once: true }); });
        await act();
        await page.waitForFunction(() => window.turned);
        await drawn();
      };
      const seen = id => page.evaluate(id => { const r = document.getElementById(id)?.getBoundingClientRect(); return r && { top: Math.round(r.top), y: Math.round(scrollY), high: innerHeight }; }, id);
      const landed = async (id, what) => {
        jumps++;
        const s = await seen(id);
        if (!s || !(s.y > 200) || s.top < 0 || s.top > 0.7 * s.high) fails.push(`${where}: ${what}: ${JSON.stringify(s)}`);
      };
      await page.goto(base + '/#/learn/algebra-1/a1.1/1'); await drawn();
      // Practice to the textbook, with another textbook page already seen and this chapter not loaded yet.
      await go('#/problem/2021-fall-amc-12a-13');
      if (!await page.locator('.chain-book a').isVisible()) await page.locator('.chain-toggle').first().click();
      await turn(() => page.locator('.chain-book a').click()); await wait(900);
      await landed('cp-p-21', 'the first click from a problem to the textbook');
      await wait(4500);
      await landed('cp-p-21', 'the same after the statements above it arrived');
      // The reader scrolls on: the page is not pulled back, and Back and Forward keep the place.
      await page.mouse.move(150, 400);
      if (options.isMobile) await page.evaluate(() => { dispatchEvent(new Event('touchstart')); scrollBy({ top: -900, behavior: 'instant' }); }); else await page.mouse.wheel(0, -900);
      await wait(1000);
      const left = await seen('cp-p-21');
      if (left.top < 500) fails.push(`${where}: the page was pulled back to the problem after the reader scrolled: ${JSON.stringify(left)}`);
      await turn(() => page.goBack()); await wait(400);
      await turn(() => page.goForward()); await wait(2000);
      const back = await seen('cp-p-21');
      if (Math.abs(back.top - left.top) > 60) fails.push(`${where}: Forward did not return to the place left: ${JSON.stringify([left, back])}`);
      // Between a chapter's pages: from the Review to a figure, and to a problem named in the address.
      await go('#/learn/geometry-1/g1.8/review');
      await page.evaluate(() => document.querySelector('a[data-cp-anchor="cp-fig-reflect"]').click());
      await drawn(); await wait(800);
      await landed('cp-fig-reflect', 'from the Review to a figure of a section');
      await go('#/learn/geometry-1/g1.8/review?at=r-fold'); await wait(800);
      await landed('cp-r-fold', 'to a Review Problem');
      // A figure in a closed solution can't be shown: the jump goes to its problem and opens nothing.
      await go('#/learn/geometry-1/g1.8/7?at=fig-fold19'); await wait(800);
      await landed('cp-p-19f', 'to a figure in a closed solution');
      if (!await page.evaluate(() => document.querySelector('[data-cp-sol="p-19f"]').hidden)) fails.push(`${where}: a jump opened a solution`);
      // On the same page, from the top.
      await go('#/learn/geometry-1/g1.8/6');
      await page.evaluate(() => document.querySelector('a[data-cp-anchor="cp-fig-pick"]').click()); await wait(2500);
      await landed('cp-fig-pick', 'to a figure on the same page');
      await context.close();
    }
    await browser.close();
  }
  fails.forEach(f => console.log('FAIL ' + f));
  console.log(`${jumps} jumps on a slow connection: ${fails.length ? fails.length + ' problems' : 'every one landed the first time and stayed'}.`);
  process.exit(fails.length ? 1 : 0);
})().catch(error => { console.error(error); process.exit(1); });
