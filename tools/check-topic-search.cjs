#!/usr/bin/env node
// Topics of the topic tree in the main search (owner, 2026-12-24): one, only for a query that is its name, a
// clear part of it or a description of it, after the first cards; the word "topic" asks for them, and then up
// to three lead. A study list that the query describes stands right after it.
//   CHROME=/path/to/chromium COMPMATH_URL=http://localhost:8765 node tools/check-topic-search.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const URL = process.env.COMPMATH_URL || 'http://localhost:8765';
// Query, then the topic that must be shown.
const FIND = {
  'geometric probability': 'cp.prob.geom', 'power of a point': 'geo.circ.power.pop', 'crt': 'Chinese remainder theorem', 'circles': 'geo.circ',
  'clock problems': 'alg.word.rates.clock', 'ages': 'alg.word.everyday.age', 'area of a triangle': 'Area of a triangle', 'expected value': 'Expected value, variance',
  'angle bisector': 'Angle bisector theorem', 'similar triangels': 'Similar triangles', 'cyclic quadrilateral': 'geo.circ.cyclic.ptolemy', 'dice': 'Dice',
  'stars and bars': 'Stars and bars', 'functional equations': 'Functional equations', 'perimeter': 'geo.poly.general'
};
// Described in other words: found by meaning, with the first card in the same branch.
const DESCRIBED = {
  'when do the clock hands overlap': 'alg.word.rates.clock', 'what weekday will it be in 100 days': 'alg.word.units.calendar', 'folding a sheet of paper': 'geo.basic.pyth.fold',
  'digits that add up to nine': 'nt.digit.sum.nines', 'winning strategy when taking stones': 'cp.logic.game', 'shaded part of a square': 'geo.poly.composite'
};
const LISTS = {
  'how to check my answer': 'set-checking', 'how to write proofs': 'set-proof-methods', 'surprising probability results': 'set-fun-counting', 'hardest olympiad theorems': 'set-olympiad',
  'inequalities from easy to hard': 'set-inequalities', 'trigonometry formulas to learn': 'config-trig', 'volume and surface area of solids': 'config-solid-geometry'
};
const NO_LIST = ['law of cosines', 'binomial theorem', 'conditional probability', 'number of terms in an arithmetic sequence', 'three dimensional shapes', 'frog jumping on lily pads', '2024 aime 1', 'hello world'];
Object.assign(FIND, DESCRIBED);
const ASK = { 'circles topic': 'geo.circ', 'topics on inversion': 'geo.circ.proj' };
const NONE = ['ptolemy', 'vieta', 'heron', 'distance', 'sum', 'counting', 'inversion', 'calculus', 'hello world', '17', 'topics', '2024 aime 1', '2023 amc 10a 14', 'geometry 2',
  'mass points lesson', 'expected number of rolls', 'frog jumping on lily pads', 'how many zeros at the end of a factorial', 'mathcounts formulas', 'zzzqqq'];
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
    return page.locator('.search-results > *').evaluateAll(cards => cards.map((c, i) => ({ i, topic: c.classList.contains('card-topic-result'),
      id: c.getAttribute('href')?.split('/').pop(), name: c.querySelector('.card-name')?.textContent.trim() })).filter(r => r.topic));
  };
  const is = (r, want) => /^[a-z]+\./.test(want) ? r.id === want : r.name.startsWith(want);
  const lists = async () => {
    const page = await open(1200, 'light');
    for (const q of [...Object.keys(LISTS), ...NO_LIST]) {
      await search(page, q);
      const got = await page.locator('.search-results > *').evaluateAll(c => c.slice(0, 9).flatMap((x, i) => x.matches('.card-list-result') ? [[i, x.getAttribute('href').split('/').pop()]] : []));
      if (NO_LIST.includes(q)) assert.equal(got.length, 0, `${q}: ${JSON.stringify(got)}`);
      else assert.ok(got.length === 1 && got[0][1] === LISTS[q] && got[0][0] >= 3, `${q}: ${JSON.stringify(got)}`);
    }
    assert.deepEqual(page.errors, []); await page.close();
  };
  const run = async queries => {
    const page = await open(1200, 'light');
    for (const q of queries) {
      const got = await search(page, q), said = `${q}: ${got.map(r => `${r.name} (${r.i + 1})`).join(', ') || 'no topic'}`;
      if (NONE.includes(q)) { assert.equal(got.length, 0, said); continue; }
      if (ASK[q]) { assert.ok(got.length <= 3 && got[0]?.i === 0 && got.some(r => is(r, ASK[q])), said); continue; }
      assert.ok(got.length === 1 && is(got[0], FIND[q]), said);
      assert.ok(got[0].i >= 2 && got[0].i <= 4, `${said}: neither first nor out of sight`);
    }
    assert.deepEqual(page.errors, []); await page.close();
  };
  const look = async (width, scheme) => {
    const page = await open(width, scheme);
    await search(page, 'geometric probability');
    const card = page.locator('.card-topic-result');
    assert.match(await card.textContent(), /TOPIC/);
    // Its box of figures, and one for a topic with no subtopics, whose numbers match the topic's page.
    assert.deepEqual(await card.locator('.rs-stats .rs-k').allTextContents(), ['Problems', 'Contests', 'Rating']);
    await search(page, 'clock problems');
    assert.deepEqual(await card.locator('.rs-stats .rs-k').allTextContents(), ['Problems', 'Contests', 'Rating', 'Cards']);
    const said = await card.locator('.rs-stats .rs-v').allTextContents();
    assert.ok(await card.locator('.rs-wrap').evaluateAll(v => v.every(x => x.scrollWidth <= x.clientWidth)), 'no figure is cut off');
    await card.click();
    await page.waitForSelector('.tp-stats', { timeout: 5000 });
    const stats = await page.locator('.tp-stats .pf-stat').allTextContents();
    assert.equal(parseInt(said[0]), parseInt(stats[0]), `${said[0]} / ${stats[0]}`);
    assert.ok(stats.some(x => x === said[2].match(/^Median (\d+)/)[1] + 'median rating'), `${said[2]} / ${stats.join(' | ')}`);
    await page.goBack(); await page.waitForSelector('.card-topic-result');
    await search(page, 'geometric probability');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no overflow at ${width}`);
    await card.click();
    await page.waitForFunction(() => location.hash === '#/browse/topics/cp.prob.geom', null, { timeout: 5000 });
    assert.deepEqual(page.errors, []); await page.close();
  };
  const all = [...Object.keys(FIND), ...Object.keys(ASK), ...NONE], half = Math.ceil(all.length / 2);
  await Promise.all([run(all.slice(0, half)), run(all.slice(half)), lists(), look(375, 'dark'), look(1200, 'light')]);
  await browser.close();
  console.log(`Topics in the main search: ${Object.keys(FIND).length} queries find their topic after the cards, ${Object.keys(ASK).length} ask for topics, ${NONE.length} show none. ${Object.keys(LISTS).length} described study lists found, ${NO_LIST.length} queries show none.`);
})().catch(e => { console.error(e.message || e); process.exit(1); });
