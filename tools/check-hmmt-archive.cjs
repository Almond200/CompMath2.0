// Check the backward archive lane against the official round names and PDF addresses.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.COMPMATH_URL || 'http://localhost:8898';
// The years with a few calculus questions, kept for the textbook Calculus (CONVENTIONS §15).
const CALCULUS_YEARS = [1998, 2002, 2005, 2006, 2007, 2008, 2009, 2010];
const roundLabels = {}; // the paper selector spells every round out (owner, 2026-11-21)
// The 2011 mixed papers reuse 27 questions across 60 paper references.
// Preserve those paper references while requiring shared questions to agree.
const fs = require('node:fs'), vm = require('node:vm');
const context = { window: {} };
for (const file of ['problem-db.js', 'difficulty-ratings.js'])
  vm.runInNewContext(fs.readFileSync(`js/data/problems/${file}`, 'utf8'), context);
const shared = [
  ['Algebra and Combinatorics', Array.from({length:20}, (_, i) => i + 1)],
  ['Algebra and Geometry', [1,3,4,21,5,6,7,8,9,22,11,23,13,24,15,25,17,26,19,27]],
  ['Combinatorics and Geometry', [2,3,1,4,21,6,8,10,22,12,23,14,24,16,15,25,18,26,20,27]]
];
const groups = new Map();
for (const [round, ids] of shared) for (const [i, id] of ids.entries()) {
  const ref = `2011 HMMT February ${round}, Problem ${i + 1}`;
  const problem = context.window.MATH_PROBLEM_DB.find(p => p.ref === ref);
  assert(problem, ref);
  const slug = ref.replace(', Problem ', ' ').toLowerCase().replaceAll(' ', '-');
  const metadata = JSON.stringify([problem.cards, problem.tree, context.window.MATH_PROBLEM_RATINGS.ratings[slug].elo]);
  if (groups.has(id)) assert.equal(metadata, groups.get(id), ref + ': shared question metadata');
  else groups.set(id, metadata);
}
assert.equal(groups.size, 27);
const sharedPapers = [
  ...[[1,1], [5,5], [9,8], [10,9]].map(([a,b]) => [`2001 HMMT February Algebra, Problem ${a}`, `2001 HMMT February Advanced Topics, Problem ${b}`]),
  ['1999 HMMT February Algebra, Problem 7', '1999 HMMT February Advanced Topics, Problem 6'],
  ['2000 HMMT February Algebra, Problem 9', '2000 HMMT February Advanced Topics, Problem 7'],
  ['2004 HMMT February Combinatorics, Problem 6', '2007 HMMT February Combinatorics, Problem 1']
];
for (const refs of sharedPapers) {
  const metadata = refs.map(ref => {
    const p = context.window.MATH_PROBLEM_DB.find(p => p.ref === ref);
    assert(p, ref);
    const slug = ref.replace(', Problem ', ' ').toLowerCase().replaceAll(' ', '-');
    return JSON.stringify([p.cards, p.tree, context.window.MATH_PROBLEM_RATINGS.ratings[slug].elo]);
  });
  assert.equal(metadata[0], metadata[1], refs.join(' / '));
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/chromium', args: ['--no-sandbox'] });
  try {
    for (const theme of ['light', 'dark']) for (const width of [1280, 375]) {
      const page = await browser.newPage({ viewport: { width, height: 950 } });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.addInitScript(theme => localStorage.setItem('theme', theme), theme);
      const roundYears = [[2018, 'Algebra and Number Theory', 'algnt'], [2017, 'Algebra and Number Theory', 'algnt'], [2016, 'Algebra', 'alg'], [2015, 'Algebra', 'alg'], [2014, 'Algebra', 'alg'], [2013, 'Algebra', 'alg'], [2012, 'Algebra', 'alg'], [2010, 'Algebra', 'alg'], [2009, 'Algebra', 'alg'], [2008, 'Algebra', 'alg'], [2007, 'Algebra', 'alg'], [2006, 'Algebra', 'alg'], [2005, 'Algebra', 'alg'], [2004, 'Algebra', 'alg'], [2003, 'Algebra', 'alg'], [2002, 'Algebra', 'alg']];
      const mixedRounds = [['Algebra and Combinatorics', 'algcomb'], ['Algebra and Geometry', 'alggeo'], ['Combinatorics and Geometry', 'combgeo']];
      roundYears.push([2011]);
      roundYears.push(...[2001, 2000, 1999, 1998].map(year => [year, 'Algebra', 'alg']));
      for (const [year, algebra, algebraFolder] of roundYears) {
        if (process.env.HMMT_YEARS && !process.env.HMMT_YEARS.split(',').map(Number).includes(year)) continue;
        const counting = year <= 2002 ? ['Advanced Topics', 'adv'] : ['Combinatorics', 'comb'];
        const rounds = year === 2011 ? mixedRounds : [[algebra, algebraFolder], counting, ['Geometry', 'geo']];
        const count = year === 2011 ? 20 : 10;
        await page.goto(`${base}/#/problems/hmmt-february/${year}`);
        await page.locator('.ct-papers [role="tab"]').first().waitFor();
        assert.deepEqual((await page.locator('.ct-papers [role="tab"]').allInnerTexts()).sort(), [...rounds.map(([round]) => roundLabels[round] || round), ...(CALCULUS_YEARS.includes(year) ? ['Calculus'] : [])].sort());
        assert.equal(await page.locator('.db-group.is-shown .pp-tiles .br-row').count(), count);
        for (const [round, folder] of rounds) {
          let numbers = [1, count];
          if (year === 2000 && round === 'Algebra') numbers = [1, 4, 5, 6, count];
          if (year === 2000 && round === 'Geometry') numbers = [1, 2, 3, count];
          if (year === 2010 && round === 'Algebra') numbers = [1, 2, count];
          if (year === 2018 && round === 'Geometry') numbers = [1, 6, count];
          for (const number of numbers) {
            const ref = `${year} HMMT February ${round}, Problem ${number}`;
            const slug = ref.replace(', Problem ', ' ').toLowerCase().replaceAll(' ', '-');
            await page.goto(`${base}/#/problem/${slug}`);
            const statement = page.locator('#prob-st');
            const credit = statement.locator('.prob-statement + .statement-credit');
            await credit.waitFor();
            assert.match(await credit.innerText(), /^© HMMT$/);
            assert.equal(await credit.locator('a').count(), 0);
            assert.equal(await page.getByRole('link', { name: 'Open the original paper', exact: true }).count(), 1);
            if (year === 2000 && round === 'Geometry') {
              const figure = statement.locator('img.prob-figure');
              if (number === 2) assert.equal(await figure.count(), 0);
              if (number === 3) {
                assert.match(await figure.getAttribute('src'), /\/hmmt\/2000\/feb-geo-3-1\.png\?/);
                await page.waitForFunction(() => document.querySelector('#prob-st img').naturalWidth > 0);
              }
            }
            const toggle = page.locator('.prob-chain .chain-toggle');
            await toggle.waitFor();
            if (await toggle.getAttribute('aria-expanded') === 'false') await toggle.click();
            assert.deepEqual(await page.locator('.aops-btn').evaluateAll(xs => xs.map(x => x.getAttribute('href'))), [
              `https://hmmt-archive.s3.amazonaws.com/tournaments/${year}/feb/${folder}/problems.pdf`,
              `https://hmmt-archive.s3.amazonaws.com/tournaments/${year}/feb/${folder}/solutions.pdf`
            ]);
            // A brief solution shows exactly when the problem has one.
            const written = !!context.window.MATH_PROBLEM_DB.find(p => p.ref === ref).strategy;
            assert.equal(await page.locator('.chain-strategy:not(.chain-official, .chain-book)').count() > 0, written, ref);
            assert(await page.locator('.ptree-node.is-filed').count() >= 1);
            assert.match(await page.locator('.elo-box .elo-num').innerText(), /^\d+$/);
            const note = await page.locator('.chain-official-note').innerText();
            const solution = year === 2000 && round === 'Algebra' ? ({4:6, 5:4, 6:5}[number] || number) : number;
            // A corrected answer's grading note stands in place of the pointer into the PDF.
            if (!note.startsWith('Grading note.')) assert(note.includes(solution !== number ? `paper problem ${number} is solution ${solution}.` : `this is problem ${number}.`));
            if (note.startsWith('Grading note.')) { /* the pointer into the PDF is replaced */ }
            else if (year === 2000) {
              assert(note.includes('headed “Rice Mathematics Tournament 2000.”'));
              assert.equal(await page.locator('.chain-official-note a').getAttribute('href'), 'https://www.hmmt.org/www/archive/32');
            } else assert(!note.includes('Rice Mathematics Tournament'));
            assert.equal(await page.locator('.katex-error').count(), 0);
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          }
        }
      }
      assert.deepEqual(errors, []);
      console.log(theme, width, 'official archive folders, three paper tabs, source links, brief solutions, ratings, tree filings and layout: passed');
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
