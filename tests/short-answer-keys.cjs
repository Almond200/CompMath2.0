const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

global.window = {};
const data = path.join(__dirname, '../js/data/problems');
require(path.join(data, 'problem-db.js'));
require(path.join(data, 'answer-keys.js'));
require(path.join(data, 'answer-keys-more.js'));
require(path.join(data, 'answer-keys-short.js'));
require(path.join(data, 'mock-extras.js'));
const practice = require('../js/practice-sessions.js');
const { answers, sources, voided, notes } = window.MATH_SHORT_ANSWER_KEYS;
const indexed = new Set(window.MATH_PROBLEM_DB.map(({ref}) =>
  ref.toLowerCase().replace(/,?\s*problem\s+/, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')));
assert.equal(indexed.size, window.MATH_PROBLEM_DB.length);
for (const slug of indexed) {
  assert(practice.voidReason(slug) || practice.officialKey(slug) || practice.exactKey(slug) ||
    practice.needsSelfCheck({}, slug), slug + ' needs a documented grading disposition');
}
for (const slug of [...Object.keys(answers), ...Object.keys(voided), ...Object.keys(notes)]) assert(indexed.has(slug), slug);
const voidNotices = { ...window.MATH_ANSWER_KEYS.voided, ...window.MATH_EXTRA_KEYS.voided, ...voided };
for (const [slug, notice] of Object.entries(voidNotices)) {
  assert.match(notice, /^(?:Organizer|Practice) ruling\. \S/, slug);
}
assert.match(voidNotices['2025-amc-12a-25'], /^Organizer ruling\./);
assert.match(voidNotices['2015-columbus-state-tournament-31'], /^Practice ruling\./);
const statementDir = path.join(data, 'statements');
for (const dir of fs.readdirSync(statementDir, { withFileTypes: true }).filter(dir => dir.isDirectory())) {
  for (const file of fs.readdirSync(path.join(statementDir, dir.name)).filter(file => file.endsWith('.js'))) {
    require(path.join(statementDir, dir.name, file));
  }
}

const usedSources = new Set();
for (const [slug, key] of Object.entries(answers)) {
  const statement = window.MATH_STATEMENTS[slug];
  if (key.external) assert.equal(statement, undefined, slug + ' already has a local prompt');
  else {
    assert(statement, slug + ' needs a local prompt');
    assert(!/(?:^|\n)\([A-E]\)\s/.test(statement.s || statement), slug + ' has answer choices');
  }
  assert.equal(window.MATH_ANSWER_KEYS.answers[slug], undefined, slug);
  assert.equal(window.MATH_EXTRA_KEYS.answers[slug], undefined, slug);
  assert.equal(window.MATH_MOCK_EXTRAS[slug], undefined, slug);
  const paper = slug.replace(/-\d+$/, '');
  assert.match(sources[paper], /^https:\/\//, slug);
  usedSources.add(paper);
  assert([undefined, 'set', 'sequence', 'tuple', 'tuple-set', 'set-set', 'ratio-list', 'text', 'numeral', 'percent', 'complex', 'complex-set', 'interval', 'formal-log', 'polynomial', 'rational-function', 'quadratic-radical', 'exponential-function', 'factored-number', 'prime-factorization', 'symbolic-rational', 'symbolic-radical', 'symbolic-equation', 'polynomial-multiple', 'integer-polynomial-multiple', 'natural-exponential', 'inverse-tangent-formula'].includes(key.format), slug);
  if (['polynomial', 'rational-function', 'exponential-function'].includes(key.format)) assert.match(key.notation, /^[a-z]$/i, slug);
  if (Array.isArray(key.notation)) {
    assert.equal(key.format, 'tuple', slug);
    assert(key.notation.every(part => [null, 'letter', 'feet'].includes(part)), slug);
  }
  assert(key.answers.length, slug);
  for (const value of key.answers) check(slug, value, 'Correct');
}
for (const [slug, key] of Object.entries({ ...answers, ...window.MATH_MOCK_EXTRAS })) {
  if (!key.alternatives) continue;
  const separator = key.format === 'sequence' ? '; ' : ', ';
  const individual = key.format === 'set' ? key.answers.filter(answer => !answer.includes(',')) : key.answers;
  assert(individual.length > 1, slug);
  for (const first of individual) {
    for (const second of individual.filter(answer => answer !== first)) {
      check(slug, first + separator + second, 'Correct');
    }
  }
  const wrong = key.format === 'sequence' ? '0, 0' : '888888888';
  check(slug, individual[0] + separator + wrong, 'Incorrect');
}
assert.equal(usedSources.size, Object.keys(sources).length);

for (const [slug, reason] of Object.entries(voided)) {
  assert(reason, slug);
  assert.match(sources[slug.replace(/-\d+$/, '')], /^https:\/\//, slug);
  assert.equal(practice.exactKey(slug), undefined, slug);
  const set = practice.create('Voided question', 'Any', [slug]);
  assert.equal(practice.result(set, slug), 'Voided');
  assert.equal(practice.answer(set, slug, '90', false), false);
  set.answers[slug] = '90';
  set.selfCheck = { [slug]: true };
  practice.finish(set);
  assert.equal(practice.result(set, slug), 'Voided');
  assert.equal(practice.selfMark(set, slug, 'Correct'), false);
}
assert.match(voided['2015-mmaths-individual-7'], /^Practice ruling\..*4\/7.*degree-ten.*impractical/);

const hmmt2010 = Object.keys(window.MATH_STATEMENTS).filter(slug => /^2010-hmmt-february-/.test(slug));
assert.equal(hmmt2010.length, 32);   // 30, and 2 of its Calculus round for the textbook Calculus
const hmmt2010Voids = ['2010-hmmt-february-algebra-7', '2010-hmmt-february-combinatorics-8'];
assert.deepEqual(hmmt2010.filter(slug => !practice.exactKey(slug)), hmmt2010Voids);
assert(hmmt2010Voids.every(slug => voided[slug]));

check('2025-bmt-algebra-6', '1/(10^π-1)', 'Correct');
check('2025-bmt-algebra-6', '10^(-pi)/(1-10^(-pi))', 'Correct');
check('2025-bmt-algebra-6', '1/(10pi-1)', 'Incorrect');

function check(slug, value, verdict) {
  const set = practice.create('Short-answer check', 'Any', [slug]);
  if (!practice.answer(set, slug, value, false)) {
    // An answer in the wrong form is left unsaved instead of being marked incorrect.
    assert.equal(verdict, 'Incorrect', slug + ' rejected ' + value);
    assert.equal(practice.result(set, slug), 'Unanswered', slug + ' saved ' + value);
    return;
  }
  assert.equal(practice.result(set, slug), verdict, slug + ' with ' + value);
}

const set = '2014-hmmt-february-algebra-1';
for (const slug of ['2001-hmmt-february-advanced-topics-1', '2001-hmmt-february-algebra-1', '2001-hmmt-february-advanced-topics-3']) {
  assert.match(practice.voidReason(slug), /^Practice ruling\./);
}
for (const slug of ['2001-hmmt-february-advanced-topics-8', '2001-hmmt-february-algebra-9']) {
  check(slug, '9', 'Correct');
  check(slug, '10', 'Incorrect');
}
check('2012-hmmt-february-algebra-9', '17', 'Correct');
check('2012-hmmt-february-algebra-9', '18', 'Incorrect');
check('2025-chmmc-individual-10', '6', 'Correct');
check('2025-chmmc-individual-10', '7', 'Incorrect');
assert.match(notes['2025-chmmc-individual-10'], /accepting 7.*6/);
assert.match(voided['2015-bmt-analysis-4'], /1 \+ 2a₄/);
assert.match(voided['2016-bmt-analysis-6'], /no path/);
assert.match(voided['2018-smt-general-25'], /nonzero-root.*zero.*published answer 3/);
assert.match(voided['2016-bmt-geometry-10'], /return to the incircle/);
const permutationOrder = '2013-bmt-discrete-math-10';
const priorPractice = practice.create('Saved permutation order answer', 'Any', [permutationOrder]);
priorPractice.answers[permutationOrder] = '75';
practice.finish(priorPractice);
assert.equal(practice.result(priorPractice, permutationOrder), 'Check yourself');
assert(practice.selfMark(priorPractice, permutationOrder, 'Incorrect'));
assert.equal(practice.result(priorPractice, permutationOrder), 'Incorrect');
assert.match(notes[permutationOrder], /general k/);
check('2016-bmt-analysis-9', '77/2', 'Correct');
check('2016-bmt-analysis-9', '-2', 'Incorrect');
for (const slug of ['2017-bmt-analysis-8','2017-bmt-discrete-math-7','2017-bmt-geometry-5']) {
  assert.match(voided[slug], /^Practice ruling\./);
}
check('2017-bmt-discrete-math-8', '257/268435456', 'Correct');
check('2017-bmt-discrete-math-8', '257/228', 'Incorrect');
check('2017-bmt-geometry-6', '275/1152', 'Correct');
check('2017-bmt-geometry-6', '35/192', 'Incorrect');
check('2017-bmt-geometry-8', '0', 'Correct');
check('2017-bmt-geometry-8', '49pi', 'Correct');
check('2017-bmt-geometry-9', '2sqrt(5)/5', 'Correct');
check('2017-bmt-geometry-9', '(5+sqrt(5))/8', 'Incorrect');
check('2018-bmt-discrete-math-1', '1331', 'Correct');
check('2018-bmt-discrete-math-1', '990', 'Correct');
check('2018-bmt-discrete-math-2', '1190', 'Correct');
check('2018-bmt-discrete-math-2', '1694', 'Incorrect');
check('2018-bmt-geometry-6', 'sqrt(2499)', 'Correct');
check('2018-bmt-geometry-6', 'sqrt(751)', 'Incorrect');
check('2019-bmt-geometry-10', '36sqrt(35)', 'Correct');
check('2019-bmt-geometry-10', '81sqrt(35)', 'Incorrect');
for (const [number, correct, imported] of [
  [3, 'sqrt(148)', 'sqrt(237)'],
  [7, '74sqrt(3)', 'sqrt(743)'],
  [10, 'sqrt(1152)', 'sqrt(242)'],
]) {
  const slug = '2021-bmt-geometry-' + number;
  check(slug, correct, 'Correct');
  check(slug, imported, 'Incorrect');
}
check('2022-bmt-geometry-7', '4sqrt(35)', 'Correct');
check('2022-bmt-geometry-7', 'sqrt(435)', 'Incorrect');
check('2022-bmt-geometry-10', '2sqrt(21)', 'Correct');
check('2022-bmt-geometry-10', 'sqrt(12/7)', 'Correct');
check('2022-bmt-geometry-10', 'sqrt(221)', 'Incorrect');
// The adapted prompts (owner, 2026-12-06): graded, with a note on what Practice adds to the printed question.
assert.equal(practice.voidReason('2022-bmt-geometry-5'), undefined);
assert.match(notes['2022-bmt-geometry-5'], /back wheels turn together/);
check('2022-bmt-geometry-5', '114sqrt(1601)', 'Correct');
for (const slug of ['2022-pumac-division-a-algebra-5', '2022-pumac-division-b-algebra-7']) {
  assert.equal(practice.voidReason(slug), undefined);
  assert.match(notes[slug], /arbitrarily large/);
  check(slug, '29', 'Correct');
}
// 2016 MBMT Upper Algebra 8: the import ran 2016√5 together as √20165.
check('2016-mbmt-upper-algebra-8', '2016sqrt(5)', 'Correct');
check('2016-mbmt-upper-algebra-8', 'sqrt(20165)', 'Incorrect');
assert.match(notes['2016-mbmt-upper-algebra-8'], /2016√5/);
assert(practice.needsSelfCheck({}, '2022-bmt-geometry-9'));
assert.match(notes['2022-bmt-geometry-9'], /configuration gives 725/);
for (const [number, correct, imported] of [
  [1, '2sqrt(5)', '5'],
  [8, '16sqrt(3)', 'sqrt(163)'],
  [9, '6sqrt(5)', 'sqrt(65)'],
]) {
  const slug = '2023-bmt-geometry-' + number;
  check(slug, correct, 'Correct');
  check(slug, imported, 'Incorrect');
}
assert(practice.needsSelfCheck({}, '2025-bmt-algebra-10'));
assert.match(notes['2025-bmt-algebra-10'], /negative rational product rules out repetitions/);
check('2018-lehigh-math-contest-1', '20', 'Correct');
check('2018-lehigh-math-contest-1', '400', 'Incorrect');
check('2018-lehigh-math-contest-20', 'sqrt(26)', 'Correct');
check('2018-lehigh-math-contest-20', '26', 'Incorrect');
check('2013-lehigh-math-contest-6', 'sqrt(2)', 'Correct');
check('2013-lehigh-math-contest-6', '2', 'Incorrect');
check('2020-lehigh-math-contest-7', 'sqrt(5)', 'Correct');
check('2020-lehigh-math-contest-36', 'sqrt(6)', 'Correct');
check('2019-lehigh-math-contest-12', '20 mph', 'Correct');
check('2011-calgary-junior-math-contest-2', '38 m²', 'Correct');
check('2022-girls-in-math-at-yale-individual-6', '10 ft/s', 'Correct');
check('2021-hmmt-november-theme-2', '19%', 'Correct');
check('2025-lehigh-math-contest-25', '3456891012151618', 'Correct');
check('2025-lehigh-math-contest-25', '03456891012151618', 'Incorrect');
for (const year of [2022, 2023, 2024, 2025]) {
  for (const contest of ['pascal', 'cayley', 'fermat']) {
    const paper = year + '-' + contest + '-contest';
    for (let number = 21; number <= 25; number++) {
      const slug = paper + '-' + number;
      assert.match(answers[slug].answers[0], /^\d{2}$/, slug);
      assert.equal(practice.officialKey(slug), undefined, slug);
    }
  }
}
check('2022-cayley-contest-25', '09', 'Correct');
check('2022-cayley-contest-25', '9', 'Correct');
for (const [number, value] of [[23, '129'], [24, '140'], [25, '528']]) {
  const slug = '2026-ukmt-smc-' + number;
  assert(answers[slug].external);
  check(slug, value, 'Correct');
}
for (const slug of ['2025-mbmt-lower-geometry-7', '2025-mbmt-upper-geometry-5']) {
  check(slug, '10', 'Correct');
  check(slug, 'sqrt(1360)', 'Correct');
  check(slug, '36', 'Incorrect');
}
assert.match(practice.exactTex('55 degrees', undefined, 'degrees'), /\\circ/);
check('1999-lehigh-math-contest-35', 'x_1=1/x_2', 'Correct');
check('2000-lehigh-math-contest-7', '2x+y=6', 'Correct');
// An answer whose denominator vanishes wherever its numerator does has no solutions (audit 164).
check('2000-lehigh-math-contest-7', '(y+2x-6)/(y+2x-6)=0', 'Incorrect');
check('2000-lehigh-math-contest-7', '(y+2x-6)^2/(y+2x-6)=0', 'Incorrect');
check('1999-lehigh-math-contest-35', '(x_1*x_2-1)/(x_1*x_2-1)=0', 'Incorrect');
// A repeated member doesn't change a set (audit 157).
check('1999-hmmt-february-algebra-4', '{1/4,1/2,1/2}', 'Correct');
check('2000-lehigh-math-contest-31', '166500', 'Correct');
check('2000-lehigh-math-contest-31', '1499500', 'Correct');
check('2001-lehigh-math-contest-20', 'A+B', 'Correct');
check('2001-lehigh-math-contest-33', '3(x^4-14x^2+9)', 'Correct');
check('2001-lehigh-math-contest-33', '(x^4-14x^2+9)/2', 'Incorrect');
check('2002-lehigh-math-contest-10', 'a=(b^2-c^2)/(2b)', 'Correct');
check('2002-lehigh-math-contest-22', 'x^2-8x/5-16/5', 'Correct');
check('2007-lehigh-math-contest-25', '(1+2c)^(1/2)', 'Correct');
check('2008-lehigh-math-contest-9', '101*101^3', 'Correct');
check('2008-lehigh-math-contest-9', '104060401', 'Incorrect');
check('2008-lehigh-math-contest-35', 'a₅', 'Correct');
check('2009-lehigh-math-contest-18', 'b=2e-d^2', 'Correct');
check('2010-lehigh-math-contest-4', '4% decrease', 'Correct');
check('2010-lehigh-math-contest-4', '4%', 'Correct');
check('2010-lehigh-math-contest-4', '4% increase', 'Incorrect');
check('2010-lehigh-math-contest-16', '8:4:2', 'Correct');
check('2015-lehigh-math-contest-38', '28:32:10', 'Correct');
check('2016-lehigh-math-contest-9', 'a=3/b', 'Correct');
check('2017-lehigh-math-contest-5', 'D,C,A', 'Correct');
check('2017-lehigh-math-contest-12', 'G < F < E', 'Correct');
check('2017-lehigh-math-contest-12', 'E,F,G', 'Incorrect');
check('2018-lehigh-math-contest-38', '{{283,2,281},{29,31,2}}', 'Correct');
check('2018-lehigh-math-contest-38', '{283,2,281}', 'Incorrect');
check('2019-lehigh-math-contest-5', 'x^2+y^2-2x-4y=20', 'Correct');
check('2019-lehigh-math-contest-5', 'x^2+y^2-2x-4y=25', 'Incorrect');
check('2014-lehigh-math-contest-23', '(b,3^2)', 'Correct');
check('2014-lehigh-math-contest-23', '(9,B)', 'Incorrect');
check('2015-lehigh-math-contest-34', '-1/2 <= x < 0 or 0 < x < 45/8', 'Correct');
check('2015-lehigh-math-contest-34', '[-1/2,45/8)', 'Incorrect');
check('2024-lehigh-math-contest-15', '(x+2y+5)/2', 'Correct');
check('2024-lehigh-math-contest-16', 'sin(18°)/(1+sin(18°))', 'Correct');
check('2026-lehigh-math-contest-24', '3*(3^2024-1)/4', 'Correct');
check('1998-hmmt-february-geometry-10', '3^3, h, 416/2 feet', 'Correct');
check('1998-hmmt-february-geometry-10', '(27,T,208)', 'Incorrect');
check('1998-hmmt-february-geometry-10', '(208,H,27)', 'Incorrect');
assert.equal(practice.exactTex('27, h, 208 ft', 'tuple', [null, 'letter', 'feet']), '\\left(27,\\ H,\\ 208\\right)');
check('2001-hmmt-february-geometry-2', '1/6', 'Correct');
check('2001-hmmt-february-geometry-2', '1/2', 'Correct');
check('2001-hmmt-february-geometry-1', '9pi-4', 'Correct');
check('2001-hmmt-february-geometry-1', '9pi^2-4', 'Incorrect');
check('2001-hmmt-february-geometry-7', '3(sqrt(3)-1)/8', 'Correct');
check('2001-hmmt-february-geometry-7', 'sqrt(3)/(4(sqrt(3)+1))', 'Incorrect');
check('2011-hmmt-february-algebra-and-combinatorics-14', '504509', 'Correct');
check('2011-hmmt-february-algebra-and-combinatorics-14', '504510', 'Incorrect');
check('2011-hmmt-february-algebra-and-combinatorics-17', '2011^2008(1005^2011-1004^2011)', 'Correct');
check('2011-hmmt-february-algebra-and-combinatorics-17', '2011^2009(1005^2011-1004^2011)', 'Incorrect');
check('2000-hmmt-february-geometry-4', 'ab-ab/4', 'Correct');
check('2000-hmmt-february-geometry-4', '3(a+b)/4', 'Incorrect');
check('2005-hmmt-february-geometry-7', 'sqrt(4z^2+4x^2+4y^2)/2', 'Correct');
check('2005-hmmt-february-geometry-7', '(z^2+y*y+x^2)^(1/2)', 'Correct');
check('2005-hmmt-february-geometry-7', '-sqrt(x^2+y^2+z^2)', 'Incorrect');
check('2009-hmmt-february-algebra-7', '(x^9900+2x^10000+x^10100)/4', 'Correct');
check('2009-hmmt-february-algebra-7', '(x^9900+2x^10000+x^10100)/2', 'Incorrect');
answers['symbolic-distribution-test'] = { format: 'symbolic-rational', notation: 'a,b,c,d', answers: ['(ab-ac)/d'] };
check('symbolic-distribution-test', 'a(b-c)/d', 'Correct');
delete answers['symbolic-distribution-test'];
check('2009-hmmt-february-geometry-7', '21sqrt(37/205)', 'Correct');
check('2009-hmmt-february-geometry-7', '6sqrt(37)/5', 'Correct');
check('2012-hmmt-february-algebra-1', '(2^4024+1)^(1/2)', 'Correct');
check('2012-hmmt-february-algebra-1', '2^2012*sqrt(1+4^(-2012))', 'Correct');
check('2012-hmmt-february-algebra-1', '2^2012', 'Incorrect');
check('2012-hmmt-february-algebra-6', '4/(sqrt(1+2^(-2009))+1)', 'Correct');
check('2012-hmmt-february-algebra-6', '2', 'Incorrect');
check('2012-hmmt-february-algebra-6', '2^1006*sqrt(2^2010+2)-2^2011+1/2^4024', 'Incorrect');
check('2011-hmmt-february-algebra-and-combinatorics-4', '2^n/2', 'Correct');
check('2011-hmmt-february-algebra-and-combinatorics-4', '(1/2)^(1-n)', 'Correct');
check('2011-hmmt-february-algebra-and-combinatorics-18', '(2-2^(1-n))/n', 'Correct');
check('2011-hmmt-february-algebra-and-combinatorics-18', '2/n', 'Incorrect');
for (const slug of ['2011-hmmt-february-algebra-and-combinatorics-2', '2011-hmmt-february-combinatorics-and-geometry-1']) {
  assert.equal(practice.voidReason(slug), undefined);
  check(slug, '2', 'Correct');
  check(slug, '2*(15!)^2', 'Correct');
  check(slug, '3', 'Incorrect');
}
check('2024-hmmt-november-theme-5', '198193', 'Correct');
check('2025-hmmt-november-theme-1', '79%', 'Correct');
check('2025-hmmt-november-theme-1', '$79\\%$', 'Correct');
check('2025-hmmt-november-theme-1', '0.79', 'Correct');
check('2025-hmmt-november-theme-1', '0.79%', 'Incorrect');
check('2025-hmmt-november-theme-5', '495*26!', 'Correct');
check('2018-hmmt-february-algebra-and-number-theory-8', '(2^2019-1)^1009*(2^2019-1)^1009', 'Correct');
check('2018-hmmt-february-algebra-and-number-theory-8', '((2^673-1)*(2^1346+2^673+1))^2018', 'Correct');
check('2018-hmmt-february-algebra-and-number-theory-8', '(2^2019-1)^2017', 'Incorrect');
check('2009-hmmt-february-combinatorics-10', '3^n-2^n-n*2^n+(n^2+n)/2', 'Correct');
check('2001-hmmt-february-advanced-topics-2', '-(-1)^n', 'Correct');
check('2001-hmmt-february-advanced-topics-2', '(-1)^n', 'Incorrect');
check('2017-hmmt-february-combinatorics-10', 'choose(85,50)-choose(85,51)', 'Correct');
check('2013-arml-local-individual-10', '21,5,14', 'Correct');
check('2013-arml-individual-2', '115', 'Correct');
check('2016-cmimc-computer-science-3', '2^13', 'Correct');
check('2016-cmimc-computer-science-3', '13', 'Correct');
check('2017-pumac-division-b-algebra-1', '27', 'Correct');
check('2017-pumac-division-b-algebra-1', '1', 'Correct');
check('2019-pumac-division-a-geometry-6', '4046', 'Correct');
check('2019-pumac-division-b-geometry-7', '4046', 'Correct');
check('2016-arml-individual-8', '(20, 5, 11)', 'Incorrect');
check('2017-mathcounts-national-sprint-25', 'sqrt(193)/2', 'Correct');
check('2017-mathcounts-national-sprint-25', 'sqrt(457)/2', 'Correct');
check('2012-mathcounts-national-sprint-22', '12 units', 'Correct');
check('2012-mathcounts-national-sprint-22', 'sqrt(1216)/3', 'Correct');
check('2012-mathcounts-national-sprint-22', '8sqrt(19)', 'Incorrect');
check('2015-mathcounts-national-sprint-17', '1100₃', 'Correct');
check('2015-mathcounts-national-sprint-17', '(001100)_{3}', 'Correct');
check('2017-cmimc-computer-science-3', '111101 (base 2)', 'Correct');
check('2017-cmimc-computer-science-3', '0b111101', 'Correct');
check('2017-mathcounts-national-sprint-8', '16₈', 'Correct');
check('2019-chmmc-individual-10', '10000.00010', 'Correct');
check('2019-chmmc-individual-10', '010000.000100_{\\phi}', 'Correct');
check('2019-chmmc-individual-10', '10000.00100φ', 'Incorrect');
const baseCheck = practice.create('Base check', 'Any', ['2017-cmimc-computer-science-3']);
assert(!practice.answer(baseCheck, '2017-cmimc-computer-science-3', '61', false));
assert(!practice.answer(baseCheck, '2017-cmimc-computer-science-3', '111101_3', false));
assert.equal(practice.exactTex('10000.00010 φ', 'numeral', 'base-phi'), '10000.00010_{\\phi}');
check('2024-hmmt-february-algebra-and-number-theory-1', '29', 'Correct');
check('2024-hmmt-february-algebra-and-number-theory-1', '-6', 'Correct');
check('2024-hmmt-february-algebra-and-number-theory-1', '-6,29', 'Correct');
check('2024-hmmt-february-algebra-and-number-theory-1', '29 or -6', 'Correct');
check('2024-hmmt-february-algebra-and-number-theory-1', '29,-6,0', 'Incorrect');
check('2008-pumac-division-a-algebra-5', 'n*H_n+H_n-n', 'Correct');
check('2008-pumac-division-b-algebra-8', '(1+n)*H_{n}-n', 'Correct');
for (const slug of ['2008-pumac-division-a-number-theory-6', '2008-pumac-division-b-number-theory-8']) {
  check(slug, '2022058', 'Correct');
  check(slug, '2016031', 'Incorrect');
  assert.match(notes[slug], /positive shifts every representation/);
}
for (const slug of ['2008-pumac-division-a-geometry-7', '2008-pumac-division-b-geometry-9']) {
  check(slug, 'sqrt(3)', 'Correct');
  check(slug, '2', 'Correct');
}
check('2008-pumac-division-a-geometry-9', 'pi/6', 'Correct');
check('2008-pumac-division-a-geometry-9', '5pi/6,pi/6', 'Correct');
check('2008-pumac-division-a-geometry-9', '5pi/6', 'Incorrect');
for (const slug of ['2009-pumac-division-a-combinatorics-7', '2009-pumac-division-b-combinatorics-8']) {
  check(slug, '303', 'Correct');
  check(slug, '606', 'Incorrect');
}
for (const slug of ['2009-pumac-division-a-number-theory-4', '2009-pumac-division-b-number-theory-6']) {
  check(slug, '1', 'Correct');
  check(slug, '6', 'Incorrect');
}
for (const slug of ['2009-pumac-division-a-geometry-3', '2009-pumac-division-b-geometry-5']) {
  check(slug, '2', 'Correct');
  check(slug, '1', 'Correct');
}
assert(practice.needsSelfCheck({}, '2010-pumac-division-a-algebra-8'));
assert.match(notes['2010-pumac-division-a-algebra-8'], /has no such integer n/);
for (const slug of ['2010-pumac-division-a-geometry-2', '2010-pumac-division-b-geometry-5']) {
  check(slug, '793', 'Correct');
  check(slug, '1586', 'Correct');
}
check('2010-pumac-division-a-geometry-8', '1', 'Correct');
check('2010-pumac-division-a-geometry-8', '4', 'Correct');
check('2011-smt-algebra-4', 'exp(402.2pi)', 'Correct');
check('2021-smt-combinatorics-7', '1/2021', 'Correct');
check('2021-smt-combinatorics-7', '2021', 'Correct');
check('2021-smt-general-13', '90', 'Correct');
check('2021-smt-general-13', '30', 'Incorrect');
check('2011-smt-algebra-10', '16', 'Correct');
check('2012-smt-geometry-3', 'sqrt(3)/2', 'Correct');
check('2012-smt-geometry-3', '3/2', 'Incorrect');
check('2019-smt-geometry-3', '75', 'Correct');
check('2020-smt-general-3', '15', 'Correct');
check('2020-smt-general-3', '12', 'Incorrect');
check('2011-smt-general-20', '((e^pi)^2011)^(1/5)', 'Correct');
check('2011-smt-general-20', 'e^(2010pi/5)', 'Incorrect');
check('2011-smt-geometry-6', 'pi/2+tan^{-1}(d)', 'Correct');
check('2011-smt-geometry-6', 'pi/2+atan(1/d)', 'Incorrect');
check('2011-smt-general-21', '(79pi+6-50x)/2', 'Correct');
check('2011-smt-general-21', '79pi/2+3/2-5x', 'Incorrect');
check('2014-smt-algebra-10', '1-x_{2014}/(3y_2014)', 'Correct');
check('2014-smt-algebra-10', '1+x_2014/(3y_2014)', 'Incorrect');
check('2006-hmmt-february-combinatorics-7', '4^(-n)-8^(-n)', 'Correct');
check('2006-hmmt-february-combinatorics-7', '4^(-n)', 'Incorrect');
check('2007-hmmt-february-algebra-8', 'log(2007)-log(2006)', 'Correct');
check('2007-hmmt-february-algebra-8', '(ln(2007)-ln(2006/2007)+ln(1/2006))/2', 'Correct');
check('2007-hmmt-february-algebra-8', 'log(2006/2007)', 'Incorrect');
check('2007-hmmt-february-algebra-8', '0.000498', 'Incorrect');
assert.match(practice.exactTex('\\log\\left(\\frac{2007}{2006}\\right)', 'formal-log'), /\\log/);
check('2023-mbmt-lower-number-theory-5', '∞', 'Correct');
check('2023-mbmt-lower-number-theory-5', '17', 'Incorrect');
check('2016-bmt-discrete-math-6', 'n*2^n-2^n+1', 'Correct');
check('2010-duke-math-meet-individual-1', '18.5 minutes', 'Correct');
check('2010-duke-math-meet-individual-6', '41*3*7*3*7', 'Correct');
check('2010-duke-math-meet-individual-6', '18081', 'Incorrect');
check('2010-duke-math-meet-individual-8', '2/2010', 'Correct');
check('2011-duke-math-meet-individual-1', '2*60 mins', 'Correct');
check('2011-duke-math-meet-individual-10', '1/(2+2/(sqrt(6)-sqrt(2)))', 'Correct');
check('2014-duke-math-meet-individual-9', '321', 'Correct');
check('2014-duke-math-meet-individual-9', '3', 'Incorrect');
check('2017-duke-math-meet-individual-3', 'choose(12,4)', 'Correct');
check('2017-duke-math-meet-individual-3', '715', 'Incorrect');
check('2017-duke-math-meet-individual-4', '144 degrees', 'Correct');
check('2018-duke-math-meet-individual-1', '2,-2,-4,-8', 'Correct');
assert.equal(sources['2017-duke-math-meet-individual'], 'https://dukemathmeet.org/2017/indiv_sol.pdf');
assert.match(window.MATH_SHORT_ANSWER_KEYS.notes['2017-duke-math-meet-individual-3'], /leading|zero/);
check('2025-mathcounts-national-sprint-4', 'SATURDAY', 'Correct');
check('2025-mathcounts-national-sprint-4', 'Sunday', 'Incorrect');
check('2025-mathcounts-national-target-6', '90.08%', 'Correct');
check('2025-mathcounts-national-target-6', '90.08', 'Correct');
check('2025-mathcounts-national-target-6', '0.9008', 'Incorrect');
check('2013-math-prize-for-girls-10', '236', 'Correct');
check('2017-math-prize-for-girls-19', '60,20,20,20,20,40,40,20,20,40,20,20,20', 'Correct');
check('2017-math-prize-for-girls-19', '20,60,20,20,40,20,20,40,40,20,20,20,20', 'Incorrect');
check('2023-math-prize-for-girls-10', '4083, 520, 3595', 'Correct');
check('2024-math-prize-for-girls-11', '2, 8, 6, 20', 'Incorrect');
check('2025-math-prize-for-girls-16', '6*3^298', 'Correct');
check('2025-math-prize-for-girls-16', 'sqrt(8/2)*3^299', 'Correct');
check('2025-math-prize-for-girls-16', '2*(pi-pi+1.000000000000000000000000000000000000000000000001)*3^299', 'Incorrect');
check('2025-math-prize-for-girls-16', '1.000000000000000000000000000000000000000000000001*2*3^299', 'Incorrect');
check('2019-duke-math-meet-individual-10', '1369657969', 'Correct');
check('2019-duke-math-meet-individual-10', '\\binom{2019}{3}', 'Correct');
check('2019-duke-math-meet-individual-10', 'choose(2019,3)+1', 'Incorrect');
check('2013-chmmc-individual-13', '-125', 'Correct');
check('2013-chmmc-individual-15', '144', 'Correct');
check('2014-chmmc-individual-3', '106', 'Incorrect');
check('2014-chmmc-individual-5', '2pi', 'Correct');
check('2016-chmmc-individual-14', 'tan(36°)', 'Correct');
check('2019-chmmc-individual-12', '2*2^2020-6', 'Correct');
check('2019-chmmc-individual-12', '2*2^2020-5', 'Incorrect');
check('2017-arml-individual-7', '-4(5+6i)', 'Correct');
check('2017-chmmc-individual-13', '(7-4i)^2', 'Correct');
check('2017-chmmc-individual-13', '(7+4i)^2', 'Incorrect');
check('2010-hmmt-february-algebra-4', '\\{i,-1,1,1/i\\}', 'Correct');
check('2010-hmmt-february-algebra-4', '1,-1,2i,-i', 'Incorrect');
check('2024-hmmt-february-algebra-and-number-theory-9', '0,±sqrt(-6)', 'Correct');
check('2024-hmmt-february-algebra-and-number-theory-9', 'sqrt(6)i,0', 'Incorrect');
check('2017-bmt-analysis-2', 'log_3(6),1', 'Correct');
check('2016-bmt-analysis-8', 'e*e', 'Correct');
check('2012-bmmt-individual-1', '4/9', 'Correct');
check('2012-bmmt-individual-1', '-9/4', 'Incorrect');
check('2013-bmmt-individual-18', '2012', 'Correct');
check('2013-bmmt-individual-18', '1858', 'Incorrect');
check('2013-bmt-geometry-4', '7776:1', 'Correct');
check('2013-bmt-geometry-4', '1/1296', 'Incorrect');
check('2013-bmt-geometry-2', '14', 'Correct');
check('2013-bmt-geometry-2', '21', 'Incorrect');
check('2014-bmt-geometry-4', '9+sqrt(24)+sqrt(48)', 'Correct');
check('2014-bmt-geometry-4', '7+6sqrt(2)+4sqrt(3)', 'Incorrect');
const bmt2014Voids = [
  '2014-bmt-analysis-3', '2014-bmt-analysis-8', '2014-bmt-geometry-5', '2014-bmt-geometry-9', '2014-bmt-geometry-10'
];
assert(bmt2014Voids.every(slug => voided[slug] && !practice.exactKey(slug)));
check('2013-bmt-discrete-math-5', '2^2013', 'Correct');
check('2018-bmt-geometry-10', '(4sqrt(7)-10)pi', 'Correct');
check('2019-bmt-discrete-math-2', '0.(18)', 'Correct');
check('2019-bmt-discrete-math-2', '0.\\overline{18}', 'Correct');
check('2019-bmt-discrete-math-2', '0.18', 'Incorrect');
check('2017-cmimc-computer-science-5', '7-1/13', 'Correct');
check('2017-cmimc-computer-science-5', '97/14', 'Incorrect');
check('2018-cmimc-combinatorics-6', '1/3', 'Incorrect');
check('2018-cmimc-combinatorics-6', '111*2^18/5^20', 'Incorrect');
check('2019-cmimc-combinatorics-and-computer-science-6', '25*2^99/(2^98-1)', 'Correct');
check('2019-cmimc-combinatorics-and-computer-science-6', '50', 'Correct');
check('2013-bmmt-individual-14', '145 inches', 'Correct');
check('2013-bmmt-individual-14', '145 cm', 'Incorrect');
check('2009-lehigh-math-contest-27', '184 sq in', 'Correct');
check('2009-lehigh-math-contest-27', '184 in^2', 'Correct');
check('2015-mmaths-individual-6', '15/4', 'Correct');
check('2015-mmaths-individual-6', '4-(500/999)^2', 'Correct');
check('2019-mmaths-individual-1', '3 hours', 'Correct');
check('2019-mmaths-individual-2', '300pi units squared', 'Correct');
check('2019-mmaths-individual-5', '35/6 lbs', 'Correct');
check('2009-duke-math-meet-individual-2', '1/n+1/n', 'Correct');
check('2009-duke-math-meet-individual-2', '2*n^-1', 'Correct');
check('2009-duke-math-meet-individual-2', '2/(n-n)', 'Incorrect');
check('2009-duke-math-meet-individual-2', '1/n', 'Incorrect');
check('2009-duke-math-meet-individual-3', '9 points', 'Correct');
check('2025-smt-algebra-8', '435°', 'Correct');
check('2025-smt-algebra-8', '435 deg', 'Correct');
check('2025-smt-algebra-8', '29pi/12 radians', 'Correct');
check('2025-smt-algebra-8', '435', 'Incorrect');
assert.equal(practice.exactTex('435°', undefined, 'angle'), '{435}^{\\circ}');
check('2015-bmmt-individual-6', '2+9+6+1', 'Correct');
check('2015-bmmt-individual-6', '17', 'Incorrect');
check('2018-bmmt-individual-13', '217pi/3 cubic inches', 'Correct');
check('2022-bmmt-individual-17', '5-3sqrt(2)', 'Correct');
check('2023-bmmt-individual-20', '1/sin(3pi/8)-1', 'Correct');
check('2026-bmmt-individual-7', '46 dollars', 'Correct');
check('2026-bmmt-individual-10', '0.84 miles per hour', 'Correct');
check('2026-bmmt-individual-17', '1:sqrt(3)', 'Correct');
check('2020-smt-general-18', '(673,3),(3,673)', 'Correct');
check('2020-smt-general-18', '(673,3)', 'Incorrect');
check('2015-bmt-analysis-9', '0', 'Correct');
const fibonacciProblem = '2020-cmimc-combinatorics-and-computer-science-8';
check(fibonacciProblem, '(100, F_104+1223)', 'Correct');
check(fibonacciProblem, '(100, F_{104}+1223)', 'Correct');
check(fibonacciProblem, '(100, F₁₀₄+1223)', 'Correct');
check(fibonacciProblem, '(100, 2427893228399975083676)', 'Correct');
check(fibonacciProblem, '(100, fib(106)-fib(105)+1223)', 'Correct');
check(fibonacciProblem, '(100, F_104)', 'Incorrect');
assert.match(practice.exactTex('(100,F_{104}+1223)', 'tuple', 'fibonacci'), /F_\{104\}\+1223/);
check(set, 'F_4', 'Incorrect');
check('2008-lehigh-math-contest-4', '38<=x<88', 'Correct');
check('2008-lehigh-math-contest-4', '88>x≥38', 'Correct');
check('2008-lehigh-math-contest-4', '[38,50] U (50,88)', 'Correct');
check('2008-lehigh-math-contest-4', '[38,50) U (50,88)', 'Incorrect');
check('2008-lehigh-math-contest-4', '[38,88]', 'Incorrect');
check('2022-bmt-algebra-4', '[2022/45,2023/45)', 'Correct');
check('2007-hmmt-february-algebra-6', 'r>3 or r<49/27', 'Correct');
check('2007-hmmt-february-algebra-6', '(3, inf) U (-infinity, 49/27]', 'Incorrect');
const intervalSet = practice.create('Interval validation', 'Any', ['2008-lehigh-math-contest-4']);
for (const input of ['[38, inf]', '[88,38)', '38<x>88', '3<x<']) {
  assert(!practice.answer(intervalSet, '2008-lehigh-math-contest-4', input, false), input);
}
assert.match(practice.exactTex('38 ≤ x < 88', 'interval'), /^\[38,/);
check('1999-lehigh-math-contest-26', '-3,-2,sqrt(-4)*(-1)', 'Correct');
check('2006-lehigh-math-contest-25', '0 ≤ k ≤ 1', 'Correct');
check('2006-lehigh-math-contest-25', '(0,1)', 'Incorrect');
check('2000-lehigh-math-contest-26', 'sqrt(6)/2,-sqrt(6)/2,±i/sqrt(2)', 'Correct');
check('2000-lehigh-math-contest-26', '±3/2,±i/sqrt(2)', 'Incorrect');
check('2002-lehigh-math-contest-5', 'b , c,a', 'Correct');
check('2003-lehigh-math-contest-11', '$40 loss', 'Correct');
check('2003-lehigh-math-contest-11', '40', 'Incorrect');
check('2003-lehigh-math-contest-24', '(4,25pi/12)', 'Correct');
check('2003-lehigh-math-contest-24', '(4,15°)', 'Correct');
check('2003-lehigh-math-contest-24', '(4,-345 deg)', 'Correct');
check('2003-lehigh-math-contest-24', '(4,15)', 'Incorrect');
check('2019-lehigh-math-contest-13', '15,5', 'Correct');
check('2019-lehigh-math-contest-13', '5', 'Incorrect');
check('2019-lehigh-math-contest-22', '4:6', 'Correct');
check('2019-lehigh-math-contest-22', '3:2', 'Incorrect');
check('1998-hmmt-february-algebra-8', '[-4.5,-2] U ((1-sqrt(5))/2,(1+sqrt(5))/2)', 'Incorrect');
check('2010-hmmt-february-geometry-6', 'sqrt(6)/4+sqrt(2)/4+2', 'Correct');
check('2014-hmmt-february-algebra-4', '-1 1/2', 'Correct');
check('2014-hmmt-february-algebra-4', '-(1+1/2)', 'Correct');
check('2014-hmmt-february-algebra-4', '-1 1/3', 'Incorrect');
const ternaryProblem = '2011-hmmt-february-algebra-and-combinatorics-19';
check(ternaryProblem, '(1000001100111222)_{3},2211100110000012₃', 'Correct');
check(ternaryProblem, '2211100110000012,1000001100111222', 'Incorrect');
assert.equal(practice.exactTex('1000001100111222, 2211100110000012', 'sequence', 'base-3'),
  '1000001100111222_{3},\\ 2211100110000012_{3}');
check('2015-hmmt-february-combinatorics-7', 'choose(4030,2014)/2^4030', 'Correct');
check('2016-mbmt-upper-algebra-4', '(8,4),(5,5),(3,9),(4,6)', 'Correct');
check('2016-mbmt-upper-algebra-4', '(4,8),(5,5),(3,9),(4,6)', 'Incorrect');
check('2018-mbmt-upper-algebra-5', '2,(15-sqrt(105))/4', 'Correct');
check('2018-mbmt-upper-algebra-5', '2', 'Incorrect');
check('2019-mbmt-upper-algebra-6', '3019!/(3019*1018!*2^1000)', 'Correct');
// The standalone Division A paper has a constant summand. The app grades the indexed sum.
for (const slug of ['2019-pumac-division-a-number-theory-4', '2019-pumac-division-b-number-theory-7']) {
  assert.match(window.MATH_STATEMENTS[slug].s, /\\log_2\s*i\\rfloor/, slug);
  check(slug, '1013', 'Correct');
  check(slug, '2017', 'Incorrect');
}
for (const slug of ['2020-pumac-division-a-number-theory-4', '2020-pumac-division-b-number-theory-6']) {
  assert.match(window.MATH_STATEMENTS[slug].s, /smallest positive integer that divides/, slug);
  check(slug, '706', 'Correct');
  check(slug, '1546', 'Incorrect');
}
const alternativesProblem = '2017-pumac-division-a-algebra-6';
check(alternativesProblem, '2', 'Correct');
check(alternativesProblem, '3', 'Correct');
check(alternativesProblem, '4', 'Incorrect');
check(alternativesProblem, '2,3', 'Correct');
check(alternativesProblem, '2, 4', 'Incorrect');
check('2006-lehigh-math-contest-21', '2(135-B)', 'Correct');
check('2006-lehigh-math-contest-30', 'n(n+5)-3', 'Correct');
check('2006-lehigh-math-contest-34', '4sqrt(5)', 'Correct');
check('2006-lehigh-math-contest-34', '4/5', 'Incorrect');
check('2006-lehigh-math-contest-30', 'n^2+5n-3.0000000001', 'Incorrect');
check('2021-smt-algebra-1', '63(x-1)+1', 'Correct');
check('2008-pumac-division-a-algebra-8', 'x(x^5+x^3+34x+36)', 'Correct');
check('2008-pumac-division-a-algebra-7', 'x^3(x-x^2-1)', 'Correct');
check('2008-pumac-division-b-geometry-1', '9% decrease', 'Correct');
check('2008-pumac-division-b-geometry-1', 'decreases by 9%', 'Correct');
check('2008-pumac-division-b-geometry-1', '9% increase', 'Incorrect');
check('2010-pumac-division-b-algebra-6', '0', 'Correct');
check('2010-pumac-division-b-algebra-6', '2400', 'Correct');
check('2013-pumac-division-a-algebra-8', '2!*4!', 'Correct');
check('2013-pumac-division-a-algebra-8', '192', 'Incorrect');
check('2013-pumac-division-a-geometry-6', '13*(13+84/13)', 'Correct');
check('2017-pumac-division-a-geometry-8', '16', 'Correct');
check('2017-pumac-division-a-geometry-8', '33', 'Incorrect');
const polynomialSet = practice.create('Polynomial validation', 'Any', ['2021-smt-algebra-1']);
for (const input of ['(63x-62)(x-1)/(x-1)', '63y-62', 'x^1000', '63x-62,0']) {
  assert(practice.answer(polynomialSet, '2021-smt-algebra-1', input, false), input);
  assert.equal(practice.result(polynomialSet, '2021-smt-algebra-1'), 'Incorrect', input);
}
assert.equal(practice.exactTex('n^2+5n-3', 'polynomial', 'n'), 'n^{2}+5n-3');
check('2022-hmmt-november-theme-2', '16\\sqrt[4]{3}', 'Correct');
check('2019-hmmt-february-algebra-and-number-theory-8', '4038!^2/(2019!^4*2^8076)', 'Correct');
check('2026-hmmt-november-theme-4', '1013*2027!/2027', 'Correct');
check('2026-hmmt-november-theme-4', '1013*2026!+1', 'Incorrect');
answers['factorial-test'] = { answers: ['202!'] };
check('factorial-test', '203!/203', 'Correct');
check('factorial-test', '1.000000000000000000000000000000000000000000000001*202!', 'Incorrect');
delete answers['factorial-test'];
check(set, '6, 4', 'Correct');
check(set, '4', 'Incorrect');
check(set, '4, 6, 7', 'Incorrect');
check(set, '4, 4', 'Incorrect');
check('2025-hmmt-february-algebra-and-number-theory-10', '(-1±sqrt(17))/2', 'Correct');
check('2026-hmmt-february-combinatorics-6', '(4-pi)/2', 'Correct');
check('2026-hmmt-february-combinatorics-6', '2-pi/2', 'Correct');
check('2026-hmmt-february-combinatorics-6', '(4-pi)/pi', 'Incorrect');
check('2026-hmmt-february-geometry-4', '7sqrt(3)/3', 'Correct');
check('2026-hmmt-february-geometry-4', '7/sqrt(3)', 'Correct');
check('2026-hmmt-february-geometry-4', '7/(3sqrt(3))', 'Incorrect');
check('2018-hmmt-february-geometry-2', '(9, 7)', 'Incorrect');
check('2011-hmmt-november-general-1', '(3, 2/6), (1, 3)', 'Correct');
check('2011-hmmt-november-general-1', '(1, 3), (1/3, 3)', 'Incorrect');
check('2017-hmmt-february-algebra-and-number-theory-4', '(2, 4^1008*2), (1, 1)', 'Correct');
check('2017-hmmt-february-algebra-and-number-theory-4', '(2, 2^2017+1), (1, 1)', 'Incorrect');
check('1999-hmmt-february-algebra-4', '0.5, 2/8', 'Correct');
check('2018-hmmt-february-combinatorics-2', '11,100,110', 'Correct');
check('2025-hmmt-february-algebra-and-number-theory-1', '102+1', 'Correct');
check('2025-hmmt-february-algebra-and-number-theory-1', '102.999999999', 'Incorrect');
check('2025-hmmt-february-algebra-and-number-theory-7', '9sqrt(23)/23', 'Correct');
check('2025-hmmt-february-algebra-and-number-theory-3', '0.001736111111', 'Incorrect');
check('2025-hmmt-february-combinatorics-7', '2^24*26!*2', 'Correct');
check('2025-hmmt-february-combinatorics-7', '2^25*26!+1', 'Incorrect');
check('2025-pumac-division-a-geometry-4', '5sqrt(58)/2', 'Correct');
check('2025-pumac-division-b-geometry-6', 'sqrt(362.5)', 'Correct');
check('2025-pumac-division-a-geometry-4', 'sqrt(139)/2', 'Incorrect');
check('2021-pumac-division-a-combinatorics-8', '350976', 'Correct');
check('2021-pumac-division-a-combinatorics-8', '354476', 'Incorrect');
check('2019-pumac-division-a-combinatorics-8', '396', 'Correct');
check('2019-pumac-division-a-combinatorics-8', '399', 'Incorrect');
check('2019-pumac-division-a-combinatorics-6', '16004/24003', 'Correct');
check('2019-pumac-division-b-combinatorics-8', '40007', 'Correct');
check('2019-hmmt-february-geometry-5', '(sqrt(2)+1)/2', 'Correct');
check('2019-hmmt-february-geometry-5', '(sqrt(2)-1)/2', 'Correct');
check('2010-chmmc-fall-individual-9', 'sqrt(2)+1', 'Correct');
check('2010-chmmc-fall-individual-9', '(sqrt(2)+1)/(sqrt(2)-1)', 'Incorrect');
check('2012-chmmc-fall-individual-7', '1', 'Correct');
check('2012-chmmc-fall-individual-7', '2', 'Incorrect');
check('2012-chmmc-fall-individual-14', '1225/1024', 'Correct');
check('2012-chmmc-fall-individual-14', '9216/11025', 'Incorrect');
check('2013-chmmc-individual-10', '12', 'Correct');
check('2014-chmmc-individual-2', '65', 'Correct');
check('2019-chmmc-individual-3', '2/3', 'Correct');
check('2019-chmmc-individual-3', '23', 'Incorrect');
check('2013-arml-individual-8', '2/27', 'Correct');
check('2013-arml-individual-8', '1/54', 'Incorrect');
check('2013-arml-local-individual-6', '-1/3', 'Correct');
check('2013-arml-local-individual-6', '1/3', 'Correct');
check('2019-mbmt-upper-algebra-6', '3018!/(1018!*2^1000)', 'Correct');
check('2019-mbmt-upper-algebra-6', '3038!/(1018!*2^1000)', 'Incorrect');
check('2024-mbmt-upper-geometry-5', '4pi/3+sqrt(3)/2', 'Correct');
check('2024-mbmt-upper-geometry-5', '4pi/3-sqrt(3)/2', 'Incorrect');
check('2017-bmmt-individual-2', '9.6', 'Correct');
check('2017-bmmt-individual-2', '.96', 'Incorrect');
check('2017-bmmt-individual-19', 'sqrt(3)/3', 'Correct');
check('2017-bmmt-individual-19', '1', 'Incorrect');
check('2014-bmmt-individual-11', '180', 'Correct');
check('2014-bmmt-individual-11', '360', 'Incorrect');
check('2014-bmmt-individual-13', '7/36', 'Correct');
check('2014-bmmt-individual-13', '5/36', 'Incorrect');
check('2014-bmmt-individual-18', '1/4', 'Correct');
check('2014-bmmt-individual-18', '3/8', 'Incorrect');
check('2012-bmmt-individual-7', '35', 'Correct');
check('2012-bmmt-individual-7', '45', 'Incorrect');
answers['radical-test'] = { answers: ['(sqrt(6)+sqrt(2))/4'] };
check('radical-test', 'sqrt6/4+sqrt2/4', 'Correct');
check('radical-test', '(sqrt(6)+sqrt(2))/5', 'Incorrect');
delete answers['radical-test'];

answers['tiny-value'] = { answers: ['0.000000000001'] };
check('tiny-value', 'pi-pi', 'Incorrect');
check('tiny-value', 'pi+1/10^12-pi', 'Correct');
check('tiny-value', 'pi+2/10^12-pi', 'Incorrect');
check('tiny-value', 'sqrt(2)-sqrt(2)', 'Incorrect');
answers['exact-one'] = { answers: ['1'] };
check('exact-one', 'y=2x', 'Incorrect');
check('exact-one', '(x,F_4)', 'Incorrect');
assert.equal(practice.exactTex('y=2x'), 'y=2x');
assert.equal(practice.exactTex('A_{104}/z'), '\\frac{A_{104}}{z}');
check('exact-one', '(4096!)^4/(4096!)^4', 'Correct');
check('exact-one', '(3*(4096!)^4)/((4096!)^4*3)', 'Correct');
check('exact-one', 'pi*(1/pi)', 'Correct');
check('exact-one', 'sqrt(2)^2/2', 'Correct');
check('exact-one', 'sin(30°)+cos(pi/3)', 'Correct');
// Degrees inside a trig call are found by matching brackets (audit item 165).
check('exact-one', 'sin((30)°)+cos(pi/3)', 'Correct');
check('exact-one', 'sin(30^{\\circ})+sin((15+15)°)', 'Correct');
check('exact-one', 'sin(20°+10°)+cos(60 deg)', 'Correct');
check('exact-one', '2*sin(2*15°)', 'Correct');
check('exact-one', '2sin(30°)', 'Correct');
check('exact-one', '2\\sin 30^\\circ', 'Correct');
check('exact-one', 'tan 45°', 'Correct');
check('exact-one', 'sin(30°°)+cos(pi/3)', 'Incorrect');
assert.equal(practice.exactTex('sin 60°'), '\\sin\\left({60}^{\\circ}\\right)');
check('exact-one', 'sin(30)+cos(pi/3)', 'Incorrect');
check('exact-one', 'pi-pi+1.000000000000000001', 'Incorrect');
const invalidSet = practice.create('Undefined expressions', 'Any', ['exact-one']);
for (const input of ['0$1', '(pi-pi)/(pi-pi)', '(1/0)/(1/0)', '1/(1/0)', 'sqrt(-1)/sqrt(-1)', '0^0/0^0', 'tan(pi/2)/tan(pi/2)']) {
  assert(!practice.answer(invalidSet, 'exact-one', input, false), input);
}
answers['factored-power'] = { answers: ['2'] };
check('factored-power', '2^12000/2^11999', 'Correct');
check('factored-power', '(4096!)^4/(4096!)^4+1', 'Correct');
answers['irrational-sum'] = { answers: ['1+sqrt(2)'] };
check('irrational-sum', '(4096!)^4/(4096!)^4+sqrt(2)', 'Correct');
answers['complex-root'] = { format: 'complex', answers: ['(1+i)/sqrt(2)'] };
check('complex-root', 'sqrt(i)', 'Correct');
check('complex-root', '-sqrt(i)', 'Incorrect');
answers['complex-integer'] = { format: 'complex', answers: ['2+i'] };
check('complex-integer', 'sqrt(3+4i)', 'Correct');
check('complex-integer', 'sqrt(3-4i)', 'Incorrect');
check('complex-integer', '2+i^2025', 'Correct');
check('complex-integer', '2+(sqrt(i))^2', 'Correct');
for (const slug of ['tiny-value', 'exact-one', 'factored-power', 'irrational-sum', 'complex-root', 'complex-integer']) delete answers[slug];

// Radical transcription errors can still produce valid, parseable key expressions.
for (const [slug, correct, former] of [
  ['2013-smt-general-24', '2-sqrt(3)', '-2sqrt(3)'],
  ['2014-smt-geometry-9', 'sqrt(275)', 'sqrt(511)'],
  ['2014-smt-general-18', 'sqrt(20)', 'sqrt(25)'],
  ['2014-smt-geometry-3', 'sqrt(20)', 'sqrt(25)'],
  ['2013-smt-general-5', 'sqrt(720)', 'sqrt(125)'],
  ['2013-smt-geometry-9', 'sqrt(35/5184)', '35/72'],
  ['2013-smt-geometry-5', 'sqrt(3)/4', '3/4'],
  ['2018-smt-geometry-1', 'sqrt(20)', 'sqrt(25)'],
  ['2018-smt-geometry-7', '2/(3sqrt(2))', '2/3'],
  ['2018-smt-geometry-4', '2/(2+sqrt(3))', '-42sqrt(3)'],
  ['2020-smt-algebra-5', 'sqrt(10100)', 'sqrt(10101)'],
  ['2023-smt-algebra-7', 'sqrt(17/4)', '17/2'],
  ['2023-smt-general-25', 'sqrt(17/4)', '17/2'],
  ['2023-smt-geometry-5', 'sqrt(12288)', 'sqrt(643)'],
  ['2023-smt-general-24', 'sqrt(12288)', 'sqrt(643)'],
  ['2012-hmmt-november-general-9', 'sqrt(145/81)', '145/9']
]) {
  check(slug, correct, 'Correct');
  check(slug, former, 'Incorrect');
}
const splitSquare = '2024-smt-discrete-2';
check(splitSquare, '9108', 'Correct');
check(splitSquare, '9013', 'Correct');
check(splitSquare, '9090', 'Incorrect');
assert.match(notes[splitSquare], /zero-padded/);

const kite = '2020-smt-geometry-4';
check(kite, '25', 'Correct');
check(kite, '5', 'Correct');
check(kite, '15', 'Incorrect');
assert.match(notes[kite], /concave/);

const typo = '2016-cmimc-computer-science-6';
check(typo, '617', 'Correct');
check(typo, '616', 'Incorrect');
assert.match(notes[typo], /617 values/);

const mystery = '2017-cmimc-computer-science-7';
check(mystery, '189', 'Correct');
check(mystery, '209', 'Incorrect');
assert.match(notes[mystery], /one diagonal too many/);

const quartics = '2023-pumac-division-a-algebra-7';
check(quartics, '(120*1643751-1)/119', 'Correct');
check(quartics, '1643751', 'Incorrect');
assert.match(notes[quartics], /119 quartics/);

const heptagon = '2019-math-prize-for-girls-16';
check(heptagon, 'sqrt(7)/2', 'Correct');
check(heptagon, '7/2', 'Incorrect');
assert.match(notes[heptagon], /root had been lost/);

const spider = '2020-duke-math-meet-individual-7';
assert(practice.needsSelfCheck({}, spider));
assert.match(notes[spider], /5\/36/);

const pilot = practice.createMock('2025 HMMT February Algebra and Number Theory', [set],
  { mode: 'paper', family: 'HMMT February', durationMs: null });
const restored = practice.read({ getItem: () => JSON.stringify([pilot]) })[0];
assert.equal(restored.status, 'paused');
assert.equal(practice.timeLeft(restored), null);
practice.resume(restored);
assert(practice.answer(restored, set, '6, 4', false));
practice.finish(restored);
assert.equal(practice.result(restored, set), 'Correct');

const legacy = practice.create('Saved self-check', 'Any', [set]);
legacy.selfCheck = { [set]: true };
assert(practice.answer(legacy, set, '4, 6', false));
practice.finish(legacy);
assert.equal(practice.result(legacy, set), 'Check yourself');
assert(practice.selfMark(legacy, set, 'Correct'));
assert.equal(practice.result(legacy, set), 'Correct');

console.log(`${Object.keys(answers).length} short-answer keys from ${usedSources.size} papers passed coverage, parsing, grading and saved-set checks.`);
