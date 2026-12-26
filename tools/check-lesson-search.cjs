#!/usr/bin/env node
// Lessons in the main search (owner, 2026-12-23): found by title, by what they teach, by their text, by
// everyday words and with typos; first when the query asks for a lesson, else at most three among the cards, the best near the top.
//   CHROME=/path/to/chromium COMPMATH_URL=http://localhost:8765 node tools/check-lesson-search.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const URL = process.env.COMPMATH_URL || 'http://localhost:8765';
// Query, then the lessons that answer it: one of them must be among the first three lessons shown.
const FIND = {
  'newton sums': 'A3.3.1', 'netwons sums lessons': 'A3.3.1', 'newtons sums lession': 'A3.3.1', 'power sums of roots': 'A3.3.1 A2.13.1',
  'mass points': 'G2.8.2', 'elssons on mass points': 'G2.8.2', 'radical axis': 'G3.3.2 G3.3.1 G2.6.7', 'quadratic formula': 'A1.5.3', 'sfft': 'N1.8.2 N2.8.5',
  'crt': 'N2.1.3', 'lte': 'N3.3.3 N2.5.4', 'vieta': 'A1.5.4', 'ptolemy': 'G2.5.1', 'menelaus': 'G2.8.3', 'burnside': 'C3.7.2', 'stars and bars': 'C1.3.3',
  'how to count paths on a grid': 'C1.8.1', 'how many zeros at the end of a factorial': 'N1.4.3', 'last digit of a big power': 'N1.7.5',
  'adding up a long series where terms cancel': 'A2.10.1 A1.9.3', 'coloring a cube up to rotation': 'C3.7.4 C3.7.2', 'liars and truth tellers': 'C1.10.2',
  'reflection shortest path': 'G2.12.3', 'largest product with a fixed sum': 'A2.11.3 A2.11.1', 'expected number of rolls': 'C1.7.2 C2.10.2 C2.10.6',
  'power of a point': 'G2.2', 'probability': 'C1.5 C1.5.1', 'graph theory': 'C2.11 C2.11.1', 'trig identities': 'A2.16 A2.16.3', 'pigeon hole': 'C2.4.1',
  'geometry 2 lesson 4.1': 'G2.4.1', 'algebra 3 chapter 3': 'A3.3', 'A3.3.1': 'A3.3.1'
};
const NONE = ['zzzqqq', 'hello world', 'calculus', '2024 aime 1', '2023 amc 10a 14', '17', 'lessons', 'geometry 2'];
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const open = async (width, scheme) => {
    const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: scheme });
    page.errors = []; page.on('pageerror', e => page.errors.push(String(e)));
    await page.goto(URL + '/#/'); await page.locator('#search-input').click();
    await page.waitForFunction(() => window.MATH_LESSON_INDEX && window.MathSemantic.ready(), null, { timeout: 20000 });
    return page;
  };
  const search = async (page, q) => {
    await page.fill('#search-input', q);
    await page.waitForFunction(q => document.querySelector('.results-meta')?.textContent.includes('\u201c' + q + '\u201d'), q, { timeout: 5000 });
    return page.locator('.search-results > *').evaluateAll(cards => cards.map((c, i) => ({ i, lesson: c.classList.contains('card-lesson-result') && !/BOOK/.test(c.querySelector('.badge-lesson').textContent),
      code: c.querySelector('.card-crumb')?.textContent.trim().split(/\s+/).pop() })).filter(r => r.lesson));
  };
  const run = async queries => {
    const page = await open(1200, 'light');
    for (const q of queries) {
      const got = await search(page, q), said = `${q}: ${got.map(r => r.code).join(' ') || 'no lesson'}`;
      if (NONE.includes(q)) { assert.equal(got.length, 0, said); continue; }
      assert.ok(got.slice(0, 3).some(r => FIND[q].split(' ').includes(r.code)), said);
      const asked = /less|elss|chapter|\d\.\d/i.test(q);
      assert.ok(got.length <= (asked ? 6 : 3), `${said}: too many lessons`);
      assert.ok(asked ? got[0].i === 0 : got[0].i <= 3, `${said}: the first lesson is result ${got[0].i + 1}`);
    }
    assert.deepEqual(page.errors, []); await page.close();
  };
  const all = [...Object.keys(FIND), ...NONE], half = Math.ceil(all.length / 2);
  const look = async (width, scheme) => {
    const page = await open(width, scheme);
    await search(page, 'mass points lesson');
    assert.match(await page.locator('.card-lesson-result .badge-lesson').first().textContent(), /SECTION/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no overflow at ${width}`);
    await page.locator('.card-lesson-result').first().click();
    await page.waitForFunction(() => location.hash === '#/learn/geometry-2/g2.8/2', null, { timeout: 5000 });
    assert.deepEqual(page.errors, []); await page.close();
  };
  // Before the lesson index arrives, or without it, titles and cards still find lessons.
  const without = async () => {
    const page = await browser.newPage(); page.errors = []; page.on('pageerror', e => page.errors.push(String(e)));
    await page.route('**/lesson-index.js*', r => r.abort());
    await page.goto(URL + '/#/'); await page.locator('#search-input').click();
    const got = await search(page, 'newton sums');
    assert.ok(got.some(r => r.code === 'A3.3.1'), 'titles and cards work without the index'); assert.deepEqual(page.errors, []); await page.close();
  };
  await Promise.all([run(all.slice(0, half)), run(all.slice(half)), look(375, 'dark').then(() => look(1200, 'light')).then(without)]);
  await browser.close();
  console.log(`Lesson search: ${Object.keys(FIND).length} queries find their lesson, ${NONE.length} rightly find none; lessons lead when asked for and never crowd out the cards.`);
})().catch(e => { console.error(e); process.exit(1); });
