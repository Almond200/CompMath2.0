// The app in Firefox's engine: the main pages open and draw, search finds, a set and an answer work, and
// nothing throws. The other checks run in Chrome's engine, some also in Safari's.
//   COMPMATH_URL=http://localhost:8765 node tools/check-firefox.cjs
const assert = require('node:assert/strict');
const { firefox } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';

(async () => {
  const browser = await firefox.launch();
  try {
    for (const width of [1280, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } }), errors = [];
      page.setDefaultTimeout(30000); page.on('pageerror', e => errors.push(e.message));
      const fits = async name => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width} ${name}: no sideways scrolling`);
      // Every kind of page, and what shows that it has been drawn.
      for (const [hash, ready] of [
        ['#/', '#content :is(h1, h2, h3)'], ['#/formulas/geometry', '#content a[href^="#/f/"]'], ['#/f/power-of-a-point', '#formula-widget .geo-svg'],
        ['#/learn', '#content a[href^="#/learn/"]'], ['#/learn/geometry-1/g1.1/1', '.lesson-page'], ['#/practice', '#topic-practice-form'],
        ['#/browse/topics/geo', '.pf-stats'], ['#/problems/aime/2019', '.pf-stats'], ['#/problem/2019-aime-i-6', '.detail .card-name'],
        ['#/arena', '#arena-start'], ['#/lists', '#content :is(h1, h2, h3)'], ['#/settings', '.settings-page']
      ]) {
        await page.goto(base + '/' + hash); await page.locator(ready).filter({ visible: true }).first().waitFor(); await fits(hash);
      }

      // Search, from any page.
      await page.fill('#search-input', 'power of a point');
      await page.locator('.search-results .card-name').filter({ hasText: 'Power of a Point' }).first().waitFor();

      // A practice set from a topic: made, answered, kept over a reload.
      await page.goto(base + '/#/practice'); await page.locator('#topic-name').fill('Triangles');
      await page.locator('[data-topic-id="geo.tri"]').click(); await page.locator('#topic-count').fill('3');
      assert.equal(await page.locator('#topic-count-value').innerText(), '3');
      await page.locator('#topic-practice-form button[type=submit]').click();
      await page.locator('.practice-play').waitFor();
      const input = page.locator('#practice-answer'), choice = page.locator('[data-practice-answer]').first();
      await input.or(choice).first().waitFor();
      const typed = await input.count() > 0;
      if (typed) await input.fill('12'); else await choice.click();
      const answered = () => typed ? input.inputValue() : choice.getAttribute('aria-checked');
      const now = await answered(); assert.ok(typed ? now === '12' : now === 'true', 'the answer is taken');
      await page.waitForTimeout(500);
      await page.reload(); await page.locator('.practice-play').waitFor();
      assert.equal(await answered(), now, 'the answer is there after a reload');

      // The theme, and saved settings.
      await page.goto(base + '/#/settings'); await page.getByRole('radio', { name: 'Dark', exact: true }).click();
      await page.reload(); await page.locator('.settings-page').waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark', 'the theme is kept');
      assert.deepEqual(errors, [], `${width}: no page throws`);
      console.log('firefox', width, 'pages, search, a practice set and settings passed'); await page.close();
    }
    // The two study pages and the tools' numbers have their own checks; here they only have to open.
    const page = await browser.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
    for (const lab of ['flashcards', 'quiz']) { await page.goto(`${base}/lab/${lab}.html`); await page.locator('#go').click(); await page.locator('.meta').waitFor(); }
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
