// COMPMATH_URL=http://localhost:8765 node tools/check-practice-history.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';

async function check(page, mode, id) {
  const route = base + '/#/practice/' + mode + '/' + id;
  const form = page.locator('#' + mode + '-practice-form');
  const count = page.locator('#' + mode + '-count');
  await page.goto(route);
  await form.locator('.pr-fams summary').click();
  await form.locator('[data-pr-all="off"]').click();
  await form.locator('[data-pr-fam="PUMaC Division A"]').click();
  const size = Number(await count.getAttribute('max'));
  assert(size >= 4 && size < 30, 'the selected filter gives a small complete pool');

  async function draw(length) {
    await page.goto(route);
    await count.fill(String(length));
    await form.locator('[type=submit]').click();
    await page.waitForURL('**/#/practice/set/*');
    return page.evaluate(() => PracticeSessions.read(localStorage).find(set => location.hash.endsWith(set.id)).slugs);
  }

  const pool = await draw(size);
  assert(pool.every(slug => slug.includes('-pumac-division-a-')));
  const fresh = await page.evaluate(async pool => {
    const aliases = Object.entries(MATH_PROBLEM_CATALOG.aliases);
    const twin = aliases.find(([slug, canonical]) => !pool.includes(slug) && pool.includes(canonical));
    // One unanswered Arena appearance and one blank Practice slot are still new.
    const fresh = pool.filter(slug => slug !== twin?.[1]).slice(0, 2);
    const worked = pool.filter(slug => !fresh.includes(slug));
    const known = worked.pop();
    const set = PracticeSessions.create('Earlier practice', 'Any', [...pool]);
    for (const slug of worked) {
      const recorded = slug === twin?.[1] ? twin[0] : slug;
      if (recorded !== slug) set.slugs[set.slugs.indexOf(slug)] = recorded;
      set.answers[recorded] = '1';
    }
    PracticeSessions.save(localStorage, set);
    await Arena.change(state => {
      for (const [slug, outcome] of [[known === twin?.[1] ? twin[0] : known, 'seen'], [fresh[0], 'unanswered']]) {
        state.events.push({session:'previous-round', slug, identity:Arena.canonical(slug), elo:2000,
          subjects:['geo'], at:Date.now(), outcome, answer:''});
      }
    });
    return fresh;
  }, pool);
  assert.deepEqual(new Set(await draw(2)), new Set(fresh), 'new matches fill the whole request');
  const mixed = await draw(4);
  assert.deepEqual(new Set(mixed.slice(0, 2)), new Set(fresh), 'new matches precede repeat matches');
  assert.equal(new Set(mixed).size, 4);
  assert(mixed.every(slug => pool.includes(slug)));

  await page.evaluate(fresh => {
    const set = PracticeSessions.create('Finished practice', 'Any', fresh);
    set.answers = Object.fromEntries(fresh.map(slug => [slug, '2']));
    PracticeSessions.finish(set);
    PracticeSessions.save(localStorage, set);
  }, fresh);
  assert.deepEqual(new Set(await draw(size)), new Set(pool), 'exhausted filters still return matching repeats');
  console.log(mode, 'filtered new-only, mixed and exhausted draws passed');
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROME || '/usr/bin/chromium'});
  try {
    for (const [mode, id] of [['topic', 'geo.circ.proj'], ['card', 'ellipse-properties']]) {
      const page = await browser.newPage();
      try { await check(page, mode, id); } finally { await page.close(); }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
