#!/usr/bin/env node
// Problems found by their statement in the main search (owner, 2026-12-24): a quoted or described problem
// leads, a query for a formula keeps its cards first, short or named queries show none, and typos count.
//   CHROME=/path/to/chromium COMPMATH_URL=http://localhost:8765 node tools/check-problem-text.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const URL = process.env.COMPMATH_URL || 'http://localhost:8765';
const LEAD = {
  'walks 9 kilometers every morning and stops at a coffee shop': '2024-aime-i-1', 'aya walks coffe shop every morning': '2024-aime-i-1',
  'Each vertex of a regular octagon is independently colored either red or blue': '2024-aime-i-11', 'frog jumping on lily pads in a pond': '2019-aime-ii-2 2019-amc-12b-16 2014-amc-10b-25',
  'Let $\\triangle ABC$ have side lengths $AB = 5,$ $BC = 9,$ and $CA = 10.$ The tangents to the circumcircle at $B$ and $C$ intersect': '2024-aime-i-10',
  'Two mathematicians take a morning coffee break each day': '1998-aime-9'
};
const CARDS = ['circle tangent to all three sides', 'radius of the circle passing through all three vertices', 'sum of an infinite geometric series', 'number of spanning trees of a graph'];
const NONE = ['triangle area', 'vieta', '2024 aime 1', 'power of a point lesson', 'zzzqqq hhhkkk wwwvvv', 'algebra 2'];
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const open = async (width, scheme, block) => {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.addInitScript(t => localStorage.setItem('theme', t), scheme);
    page.errors = []; page.on('pageerror', e => page.errors.push(String(e)));
    if (block) await page.route('**/problem-text-index.js*', r => r.abort());
    await page.goto(URL + '/#/'); await page.locator('#search-input').click();
    await page.fill('#search-input', 'frog lily pads');
    if (!block) await page.waitForFunction(() => window.MATH_PROBLEM_TEXT && window.MathSemantic.ready(), null, { timeout: 20000 });
    return page;
  };
  const search = async (page, q) => {
    await page.fill('#search-input', q);
    await page.waitForFunction(q => document.querySelector('.results-meta')?.textContent.includes('\u201c' + q + '\u201d'), q.trim(), { timeout: 5000 });
    return page.locator('.search-results > *').evaluateAll(cards => cards.map((c, i) => ({ i, slug: c.querySelector('.prob-excerpt') && c.getAttribute('href').replace('#/problem/', '') })).filter(r => r.slug));
  };
  const run = async (queries, test) => {
    const page = await open(1200, 'light');
    for (const q of queries) test(q, await search(page, q));
    assert.deepEqual(page.errors, []); await page.close();
  };
  const look = async (width, scheme) => {
    const page = await open(width, scheme);
    await search(page, 'regular octagon colored either red or blue rotated');
    await page.waitForFunction(() => /octagon/.test(document.querySelector('.prob-excerpt')?.textContent), null, { timeout: 8000 });
    assert.equal(await page.locator('.prob-excerpt .katex-error').count(), 0);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no overflow at ${width}`);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/text-${width}-${scheme}.png` });
    await page.locator('.card-problem-result').first().click();
    await page.waitForFunction(() => location.hash === '#/problem/2024-aime-i-11', null, { timeout: 5000 });
    assert.deepEqual(page.errors, []); await page.close();
  };
  const without = async () => {                               // the search still works without the index
    const page = await open(1200, 'light', true);
    assert.equal((await search(page, 'circle tangent to all three sides')).length, 0);
    assert.ok(await page.locator('.search-results > *').count()); assert.deepEqual(page.errors, []); await page.close();
  };
  await Promise.all([
    run(Object.keys(LEAD), (q, got) => assert.ok(got[0]?.i === 0 && got.length <= 3 && got.some(r => LEAD[q].split(' ').includes(r.slug)), `${q}: ${JSON.stringify(got)}`)),
    run([...CARDS, ...NONE], (q, got) => assert.ok(NONE.includes(q) ? !got.length : got.length <= 3 && got.every(r => r.i >= 6), `${q}: ${JSON.stringify(got)}`)),
    look(1200, 'dark'), look(375, 'light'), without()]);
  await browser.close();
  console.log('Problems by their text: quoted and described problems lead, formula searches keep their cards first, short and named queries show none.');
})().catch(e => { console.error(e); process.exit(1); });
