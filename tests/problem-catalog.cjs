const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
global.window = {};
const data = '../js/data/problems/';
for (const file of ['problem-db', 'contest-papers', 'difficulty-ratings', 'problem-catalog',
  'answer-keys', 'answer-keys-more', 'answer-keys-short']) require(data + file);
const keyFiles = [window.MATH_ANSWER_KEYS, window.MATH_EXTRA_KEYS, window.MATH_SHORT_ANSWER_KEYS];
const noteFor = slug => ['voided', 'notes'].flatMap(kind => keyFiles.map(keys => keys[kind]?.[slug])).find(Boolean) || '';
const { open } = require('../js/problem-catalog');
const sources = require('../js/contest-sources');
const aliases = require(data + 'problem-aliases.json');
const catalog = open(window.MATH_PROBLEM_CATALOG, ({ types }) => types, ({ subjects }) => subjects, 200);
assert.equal(catalog.problems.length, window.MATH_PROBLEM_DB.length);
assert.equal(catalog.problems[0].strategy, '', 'the catalog opens before solution assets');
for (const file of fs.readdirSync(path.join(__dirname, data, 'solutions'))) require(data + 'solutions/' + file);
for (const [i, entry] of window.MATH_PROBLEM_DB.entries()) {
  const p = catalog.problems[i], slug = sources.problemSlug(entry.ref);
  const rating = window.MATH_PROBLEM_RATINGS.ratings[slug];
  const archive = window.MATH_CONTEST_PAPERS[entry.ref.replace(/,\s*Problem\s+\d+$/, '')];
  const fallback = sources.aopsUrl(entry.ref, p.fam);
  assert.equal(p.slug, slug, entry.ref);
  assert.equal(catalog.bySlug[slug], p);
  assert.equal(p.identity, aliases[slug] || slug);
  assert.equal(p.elo, rating?.elo ?? null);
  assert.equal(p.eloSource, rating?.source ?? null);
  assert.equal(p.strategy, entry.strategy || '');
  assert.equal(p.alternateStrategy, entry.alternateStrategy || '');
  assert.equal(p.gradingNote, noteFor(slug), entry.ref);
  assert.equal(p.url, entry.url || archive?.url || sources.officialPdf(entry.ref, 'problems') || fallback, entry.ref);
  assert.equal(p.solUrl, archive?.solUrl || sources.officialPdf(entry.ref, 'solutions') ||
    (sources.linkLabel(p.fam) === 'AoPS' ? fallback : null), entry.ref);
  assert.deepEqual(p.cards, entry.cards || []);
  assert.deepEqual(p.alternateCards, entry.alternateCards || []);
  assert.deepEqual(p.mainCards, Array.isArray(entry.mainCards) ? entry.mainCards : entry.mainCards ? [entry.mainCards] : [], entry.ref);
  assert.deepEqual(p.alternateMainCards,entry.alternateMainCards || [],entry.ref);
  assert.deepEqual(p.tree, entry.tree || []);
  assert.equal(catalog.byPaper[p.year + ' ' + p.cname].find(q => q.num === p.num), p);
}
assert.equal(catalog.bySlug['2021-amc-10a-1'], catalog.bySlug['2021-spring-amc-10a-1']);
assert.equal(catalog.bySlug['2026-cmm-individual-1'], catalog.bySlug['2026-chmmc-individual-1']);
assert.equal(catalog.bySlug['2026-amc-12b-19'].identity, catalog.bySlug['2026-amc-10b-24'].identity);
assert.deepEqual(catalog.bySlug['2018-pumac-division-a-algebra-7'].mainCards,
  ['generating-function-method', 'legendres-formula']);
assert.equal(new Set(catalog.forTopic('geo').map(p => p.slug)).size, catalog.forTopic('geo').length);
assert.equal(catalog.forTopic('missing').length, 0);
console.log('Problem catalog: all appearance IDs, archive URLs, ratings, tags and solution shards match the sources.');

// A reviewed identity can have several paper appearances and distinct route roles.
require(data + 'review-guidance');
const activity = require('../js/learning-activity');
window.ProblemCatalog = require('../js/problem-catalog');
const arena = require('../js/arena');
const now = Date.now();
const reviews = require('../tools/data/diagnostic-reviews.json');
for (const [slug, review] of Object.entries(reviews)) {
  const problem = catalog.bySlug[slug];
  assert.equal(problem.identity,slug);
  assert(review.verification, slug);
  // Each step has one honest answer, "not done" included. An entry from before 2026-12-27 has three flags instead
  // (CONVENTIONS §11, "Finishing a problem").
  if (review.steps) {
    assert.deepEqual(Object.keys(review.steps), ['solved','solution','cards','topic','rating','followup','figure'], slug);
    for (const answer of Object.values(review.steps)) assert.match(answer, /^(done|not done|not needed: \S.*)$/, slug);
  } else assert(typeof review.mathVerified === 'boolean' && typeof review.cardsReviewed === 'boolean' &&
    typeof review.followUpsReviewed === 'boolean', slug);
  if (review.ratingReview) assert.equal(problem.elo, review.ratingReview.elo, slug);
  // A voided problem has no answer to miss, so it needs no follow-up.
  if (!activity.guidanceFor(slug) && keyFiles.some(keys => keys.voided?.[slug])) continue;
  const {choices} = activity.guidanceFor(slug).diagnostic;
  for (const [id, choice] of Object.entries(choices)) {
    if (choice.card) assert([...problem.cards,...problem.alternateCards].includes(choice.card), choice.card);
    assert(choice.label && (id === 'none' || choice.task), slug);
    const event = {kind:'problem', source:'arena', item:slug, at:now, outcome:'incorrect',
      mistakes:['unsure'], diagnosis:id};
    const recommendations = arena.studyRecommendations([event], item => catalog.bySlug[item], now);
    if (id === 'none') {
      assert.deepEqual(recommendations, [], slug);
    } else {
      const target = recommendations.find(row => row.reported && arena.chosenTask(event,row) === choice.task);
      assert(target, slug + ' / ' + id);
      assert.equal(target.kind, choice.card ? 'card' : 'activity');
      assert.equal(target.id, choice.card || slug + '/' + id);
    }
  }
  for (const [alias, target] of Object.entries(aliases)) {
    if (target !== slug) continue;
    assert.equal(activity.guidanceFor(alias),activity.guidanceFor(slug));
    if (review.ratingReview) {
      assert.equal(catalog.bySlug[alias].elo, review.ratingReview.elo, alias);
      assert.equal(catalog.bySlug[alias].strategy, problem.strategy, alias);
      assert.equal(catalog.bySlug[alias].alternateStrategy, problem.alternateStrategy, alias);
    }
    for (const field of ['tree','cards','mainCards','alternateCards','alternateMainCards'])
      assert.deepEqual(catalog.bySlug[alias][field],problem[field],alias);
  }
}

// Both copies of each repeated question must lead to the same complete review.
const smt2018 = catalog.problems.filter(p => p.slug.startsWith('2018-smt-'));
assert.equal(smt2018.length, 55);
assert.equal(new Set(smt2018.map(p => p.identity)).size, 53);
assert.equal(aliases['2018-smt-general-7'], '2018-smt-discrete-1');
assert.equal(aliases['2018-smt-general-22'], '2018-smt-discrete-4');
for (const p of smt2018) {
  assert(reviews[p.identity] && p.strategy, p.slug);
  const {choices} = activity.guidanceFor(p.slug).diagnostic;
  for (const id of ['concept','starting','recognition','carelessness','timing','connect','different','none'])
    assert(choices[id], p.slug + ' / ' + id);
}

const octagon = catalog.bySlug['2018-amc-10b-17'];
const reported = diagnosis => arena.studyRecommendations([{
  kind:'problem', source:'arena', item:octagon.slug, at:now, outcome:'incorrect',
  mistakes:['concept'], diagnosis
}],slug => catalog.bySlug[slug],now);
assert.equal(reported('concept')[0].id,'triangle-congruence');
assert(reported('concept').find(r => r.kind === 'topic').recentMisses < reported(undefined).find(r => r.kind === 'topic').recentMisses);
assert.deepEqual(reported('different').map(r => r.kind),['activity']);
assert(arena.chosenTask({item:octagon.slug, diagnosis:'connect'},reported('connect')[0]).includes('equalities'));
assert.deepEqual(reported('none'),[]);
// Two misses on one card in two sets: each keeps its own task, whichever is newer, and clearing one leaves the other.
const leapYears = '2014-smt-general-16', digitString = '2018-bmt-discrete-math-4';
for (const [older, newer] of [[leapYears,digitString],[digitString,leapYears]]) {
  const events = [older,newer].map((item,i) => ({kind:'problem', source:'arena', item, session:item, at:now + i, outcome:'incorrect',
    mistakes:['carelessness'], diagnosis:'carelessness'}));
  const shared = arena.studyRecommendations(events,slug => catalog.bySlug[slug],now + 2).find(row => row.kind === 'card' && row.examples.length === 2);
  for (const event of events) {
    const task = arena.chosenTask(event,shared);
    assert(task && task === activity.guidanceFor(event.item).diagnostic.choices.carelessness.task, event.item);
    assert(arena.eventTargets(event,catalog.bySlug[event.item]).some(({target}) => target.id === shared.id));
    assert.equal(arena.chosenTask({...event, diagnosis:undefined},shared),'');
  }
}
