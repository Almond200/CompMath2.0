const fs = require('node:fs'), assert = require('node:assert/strict');
global.window = {};
require('../js/data/problems/answer-keys.js');
require('../js/data/problems/problem-db.js');
// The MAA papers: the top-level statement files and the AHSME (keyed from LIVE since 2026-11-22).
for (const d of ['', 'ahsme/']) for (const f of fs.readdirSync('js/data/problems/statements/' + d)) if (f.endsWith('.js')) require('../js/data/problems/statements/' + d + f);
const {answers,sources} = window.MATH_ANSWER_KEYS;
const statements = window.MATH_STATEMENTS;
assert.equal(Object.keys(answers).length,Object.keys(statements).length,'every available statement has a key');
for (const [slug,answer] of Object.entries(answers)) {
  assert(statements[slug],slug);
  assert.match(answer,slug.includes('-aime-') ? /^\d{1,3}$/ : /^[A-E]$/);
  // The 2026 AMC 10A and 12A were keyed by hand from Random Math's wiki before LIVE had it (each answer checked by computation).
  assert.match(sources[slug.replace(/-\d+$/,'')],/^https:\/\/(live\.poshenloh\.com\/past-contests\/|wiki\.randommath\.com\/amc1[02]\/2026\/part-a$)/);
}
// Known answers include the two strategy discrepancies found during import.
assert.equal(answers['2020-amc-10b-1'],'D');
assert.equal(answers['1993-ajhsme-5'],'C');
assert.equal(answers['2021-fall-amc-12a-24'],'E');
assert.equal(answers['2021-fall-amc-10b-15'],'D');
for(const p of window.MATH_PROBLEM_DB){
  const slug=p.ref.toLowerCase().replace(', problem ','-').replace(/[^a-z0-9]+/g,'-');
  const explicit=[...(p.strategy||'').matchAll(/choice\s*\(?([A-E])\)?/g)];
  if(answers[slug] && explicit.length) assert.equal(answers[slug],explicit.at(-1)[1],p.ref);
}
// Voided problems keep their official letter and carry a note; practice sets skip them.
for (const slug of Object.keys(window.MATH_ANSWER_KEYS.voided || {})) { assert(answers[slug], slug); assert(statements[slug], slug); }
assert(window.MATH_ANSWER_KEYS.voided['2025-amc-12a-25']);
const practice = require('../js/practice-sessions.js');
require('../js/data/problems/answer-keys-more.js');
require('../js/data/problems/answer-keys-short.js');
require('../js/data/problems/statements/utah/2012.js');
require('../js/data/problems/statements/utah/2013.js');
const extra = window.MATH_EXTRA_KEYS;
const utah2013 = 'DEDBBDDBDECCACCD AAEABCBDAABDEA'.replace(/ /g, '');
assert.equal(utah2013.length, 30);
for (const division of ['junior', 'senior']) {
  for (const [i, letter] of [...utah2013].entries()) {
    const slug = `2013-utah-state-math-contest-${division}-${i + 1}`;
    assert.match(statements[slug].s, new RegExp(`\\(${letter}\\)`, 'i'));
    // junior 8: the official B is wrong; senior 14: no choice is right (tools/answer-keys/README.md)
    const own = { '2013-utah-state-math-contest-junior-8': 'E', '2013-utah-state-math-contest-senior-14': undefined };
    assert.equal(extra.answers[slug], slug in own ? own[slug] : letter);
    if (extra.voided[slug]) continue;
    assert(practice.allowsMultipleChoices(slug));
  }
}
function grade(slug, answer, result) {
  const set = practice.create('Official grading check', 'Any', [slug]);
  assert(practice.answer(set, slug, answer, false), slug + ' rejected ' + answer);
  assert.equal(practice.result(set, slug), result);
}
grade('2012-amc-12b-12', 'D', 'Correct');
grade('2012-amc-12b-12', 'E', 'Correct');
grade('2012-amc-12b-12', 'ED', 'Correct');
grade('2012-amc-12b-12', 'AD', 'Incorrect');
grade('2012-amc-12b-12', 'A', 'Incorrect');
require('../js/data/problems/statements/cemc/2005.js');
assert.match(statements['2005-fermat-contest-25'].s, /positive integer/);
grade('2005-fermat-contest-25', 'B', 'Correct');
grade('2005-fermat-contest-25', 'A', 'Incorrect');
require('../js/data/problems/statements/cemc/2021.js');
assert.match(statements['2021-pascal-contest-25'].s, /\(E\) \$22\$/);
grade('2021-pascal-contest-25', 'E', 'Correct');
require('../js/data/problems/statements/columbus/2009.js');
assert.match(statements['2009-columbus-state-tournament-17'].s, /\(E\) \$889\$/);
grade('2009-columbus-state-tournament-17', 'E', 'Correct');
for (const directory of ['cemc', 'columbus', 'umd', 'utah']) {
  for (const file of fs.readdirSync('js/data/problems/statements/' + directory)) {
    if (file.endsWith('.js')) require(`../js/data/problems/statements/${directory}/${file}`);
  }
}
const indexed = new Set(window.MATH_PROBLEM_DB.map(({ref}) =>
  ref.toLowerCase().replace(', problem ', '-').replace(/[^a-z0-9]+/g, '-')));
for (const slug of indexed) {
  const isExtraPaper = /-(?:ukmt-[ijs]mc|utah-state-math-contest-(?:junior|senior)|umd-hsmc-part-i|columbus-state-tournament|(?:pascal|cayley|fermat)-contest)-\d+$/.test(slug);
  if (!isExtraPaper) continue;
  if (window.MATH_SHORT_ANSWER_KEYS.answers[slug]) {
    assert.equal(extra.answers[slug], undefined, slug);
    continue;
  }
  assert(extra.answers[slug] || extra.voided[slug], slug);
  const statement = statements[slug]?.s;
  if (!statement || extra.voided[slug]) continue;
  const choiceStart = statement.search(/\n\s*\(a\)\s/i);
  if (choiceStart < 0) {
    assert.match(statement, /@@fig:[^@]+@@\s*$/, slug);
    continue;
  }
  const choices = statement.slice(choiceStart);
  for (const submitted of practice.choiceAnswers(slug)) {
    for (const letter of submitted) assert.match(choices, new RegExp(`\\(${letter}\\)\\s`, 'i'), slug);
  }
}
for (const slug of [...Object.keys(extra.answers), ...Object.keys(extra.voided)]) assert(indexed.has(slug), slug);
grade('2014-utah-state-math-contest-junior-20', 'B', 'Correct');
grade('2014-utah-state-math-contest-junior-30', 'D', 'Correct');
grade('2014-utah-state-math-contest-senior-20', 'B', 'Correct');
grade('2014-utah-state-math-contest-senior-30', 'C', 'Correct');
grade('2016-utah-state-math-contest-junior-13', 'E', 'Correct');
grade('2015-ukmt-imc-2', 'E', 'Correct');
grade('2015-ukmt-imc-2', 'A', 'Incorrect');
grade('1997-umd-hsmc-part-i-25', 'C', 'Correct');
grade('1997-umd-hsmc-part-i-25', 'D', 'Correct');
grade('1998-umd-hsmc-part-i-11', 'E', 'Correct');
grade('1998-umd-hsmc-part-i-14', 'D', 'Correct');
grade('1999-umd-hsmc-part-i-25', 'C', 'Correct');
grade('2002-columbus-state-tournament-43', 'E', 'Correct');
assert.match(statements['2003-columbus-state-tournament-26'].s, /ac\^2\+b\^2=2003/);
grade('2003-columbus-state-tournament-26', 'B', 'Correct');
assert.match(statements['2015-columbus-state-tournament-36'].s, /there are \$2015\$ triangles in all/);
grade('2015-columbus-state-tournament-36', 'B', 'Correct');
grade('2015-columbus-state-tournament-36', 'C', 'Incorrect');
grade('2019-columbus-state-tournament-21', 'A', 'Correct');
grade('2019-columbus-state-tournament-21', 'D', 'Incorrect');
grade('2022-columbus-state-tournament-15', 'F', 'Correct');
for (const slug of ['2015-columbus-state-tournament-31', '2022-columbus-state-tournament-28']) {
  const set = practice.create('Inconsistent geometry question', 'Any', [slug]);
  assert.equal(practice.result(set, slug), 'Voided');
  assert(!practice.answer(set, slug, 'A', false));
}
for (const slug of ['2011-umd-hsmc-part-i-18', '2018-umd-hsmc-part-i-7']) {
  const set = practice.create('Maryland full-credit question', 'Any', [slug]);
  assert.equal(practice.result(set, slug), 'Voided');
  assert(!practice.answer(set, slug, 'C', false));
}
assert(!practice.answer(practice.create('Single selection', 'Any', ['2018-amc-10a-1']), '2018-amc-10a-1', 'DE', false));
for (const [suffix, letters] of [['junior-2', 'AD'], ['senior-6', 'AB'], ['senior-23', 'ACD']]) {
  const slug = '2012-utah-state-math-contest-' + suffix;
  assert(practice.allowsMultipleChoices(slug));
  for (const choice of letters) grade(slug, choice, 'Correct');
  grade(slug, letters, 'Correct');
  grade(slug, letters + 'E', 'Incorrect');
  grade(slug, 'E', 'Incorrect');
}
grade('2012-utah-state-math-contest-senior-23', 'DA', 'Correct');
grade('2012-utah-state-math-contest-senior-8', 'B', 'Correct');
grade('2012-utah-state-math-contest-senior-28', 'E', 'Correct');
for (const [suffix, a, b] of [['junior-24', 'D', 'E'], ['junior-26', 'A', 'D'], ['senior-12', 'C', 'D']]) {
  const slug = '2013-utah-state-math-contest-' + suffix;
  for (const submitted of [a, b, b + a]) grade(slug, submitted, 'Correct');
  const distractor = [...'ABCDE'].find(letter => letter !== a && letter !== b);
  grade(slug, a + distractor, 'Incorrect');
}
grade('2013-utah-state-math-contest-junior-1', 'DE', 'Incorrect');
for (const n of [4, 13]) {
  const slug = '2012-utah-state-math-contest-senior-' + n;
  const set = practice.create('Utah withdrawal', 'Any', [slug]);
  assert.equal(practice.officialKey(slug), undefined);
  assert.equal(practice.result(set, slug), 'Voided');
  assert(!practice.answer(set, slug, 'C', false));
  assert(statements[slug]);
}
console.log(`${Object.keys(answers).length} MAA and ${Object.keys(extra.answers).length} extra answer keys: coverage, formats, source links and explicit strategy choices passed.`);

// Combinatorics II review. A relative tolerance used to admit thousands of extra pairs.
const learn = require('../js/learn-answer.js');
for (const [answer, correct] of [['4068434225296', true], ['4068434225297', false], ['4068434229296', false],
  ['4,068,434,225,297', false], ['4068434225296+1', false], ['8136868450592/2', true]]) {
  assert.equal(learn.same(answer, '4068434225296'), correct, answer);
}
assert.equal(learn.same('9007199254740993', '9007199254740992'), false);
assert(learn.same('1.41421356237', 'sqrt(2)'));
assert(learn.same('9, 4', '4, 9'));
// A textbook's answer box takes the forms Practice takes (tidy), and still refuses what is wrong.
for (const [typed, key, correct] of [
  ['{9, 169}', '9, 169', true], ['(9, 169)', '9, 169', true], ['9; 169', '9, 169', true], ['x = 9 or x = 169', '9, 169', true],
  ['{9,169}', '9169', true], ['(1+2), (3+4)', '3, 7', true], ['(2, 3)', '(2, 3)', true], ['2, 3', '(2, 3)', false],
  ['540°', '540', true], ['540 degrees', '540', true], ['30°', 'pi/6', true], ['30', 'pi/6', false],
  ['5 1/2', '11/2', true], ['-5 1/2', '-11/2', true], ['1 1/2', '11/2', false],
  ['25%', '1/4', true], ['0.25%', '1/4', false], ['150%', '3/2', true]
]) assert.equal(learn.same(learn.tidy(typed, key), key), correct, `${typed} for ${key}`);
// What a textbook item takes (read): true or false is the verdict, null an answer sent back without a try.
const places = { answer: '4, 5', ordered: true, prompt: 'Enter $r$ and $s$ in that order, separated by a comma.' };
const point = { answer: '(2,3)', prompt: 'Enter the point in the form $(x,y)$.' };
const share = { answer: '15', prompt: 'Enter the percentage.' };
for (const [item, typed, verdict] of [
  [places, '4,5', true], [places, '[4;5]', true], [places, '5,4', false], [places, 'r=4, s=5', true], [places, '$r=4$ and $s=5$', true],
  [places, 's=5, r=4', true], [places, 's=4, r=5', false], [places, 'r=4, 5', null], [places, 'r=4, r=5', null], [places, 'a=4, b=5', null], [places, 's=5', null],
  [point, '(2,3)', true], [point, '(y=3, x=2)', true], [point, '(y=2, x=3)', false], [point, '2, 3', null],
  [{ answer: '8' }, '8', true], [{ answer: '8' }, '$8$', true], [{ answer: '8' }, '8%', null], [{ answer: '8' }, '8°', null],
  [{ answer: '8', solution: 'The angle is $8^\\circ$.' }, '8°', true], [{ answer: '1/4' }, '25%', true], [share, '15%', true], [share, '15', true], [share, '1500%', false], [{ answer: '12' }, '12%', null],
  [{ answer: '2' }, '1/0', null], [{ answer: '2' }, '(-4)^(1/2)', null], [{ answer: '-1/27' }, '(-243)^(-3/5)', true], [{ answer: '-1/27' }, '(-243)^(-6/10)', true],
  [{ answer: '100' }, '1$00', null], [{ answer: '100' }, '1%00', null], [{ answer: '100' }, '1°00', null], [{ answer: '9, 169' }, 'x = 9 or x = 169', true]
]) {
  let got = null;
  try { got = learn.same(learn.read(typed, item), item.answer, item.ordered); } catch (e) { /* sent back */ }
  assert.equal(got, verdict, `${typed} for ${item.answer}`);
}
// Degrees inside sin, cos and tan are read as degrees whatever the key looks like, once each, and no mark means radians.
for (const [typed, key, verdict] of [
  ['sin(60°)', 'sqrt(3)/2', true], ['sin(pi/3)', 'sqrt(3)/2', true], ['sin(60)', 'sqrt(3)/2', false], ['sin 60°', 'sqrt(3)/2', true],
  ['\\sin 60^\\circ', 'sqrt(3)/2', true], ['sin(60 degrees)', 'sqrt(3)/2', true], ['sin((30°+30°))', 'sqrt(3)/2', true], ['sin(30°)*pi', 'pi/2', true],
  ['1/2*6*8*sin(30°)', '12', true], ['6*sin(45°)/sin(30°)', '6sqrt(2)', true], ['20*sin(60°)', '10sqrt(3)', true], ['2sin(60°)', 'sqrt(3)', true],
  ['tan 45°', '1', true], ['sin(pi/6+30°)', 'sqrt(3)/2', true], ['tan(22 1/2° + 52.5°)', '2+sqrt(3)', true], ['sin(60°°)', 'sqrt(3)/2', null], ['sin(30°), tan 45°', '1/2, 1', true]
]) {
  let got = null;
  try { got = learn.same(learn.read(typed, { answer: key }), key); } catch (e) { /* sent back */ }
  assert.equal(got, verdict, `${typed} for ${key}`);
}
assert(learn.sameExpression('x*sin(30°)', 'x/2', 'x'));
// Rational values are compared exactly, so a term too small or too large for Number still counts (audit, 2026-12-26).
for (const [key, wrong, equivalent] of [
  ['1/2^2012', '0', '2^(-2012)'], ['2/3 + (1/4)^2013/3', '2/3', '(2+(1/4)^2013)/3'], ['3 + 1/2^99', '3', '(3*2^99+1)/2^99'],
  ['5*2^98', '5*2^98+1', '10*2^97'], ['3^43-2^43-1', '3^43-2^43', '-1-2^43+3^43'], ['(1+(1/3)^50)/2', '1/2', '1/2+1/(2*3^50)'],
  ['(1009, 2^1009-2)', '(1009, 2^1009)', '(1009, 2(2^1008-1))'], ['1/3+1/(3*2^2003)', '1/3', '(1+2^(-2003))/3']
]) {
  assert.equal(learn.same(wrong, key), false, `${wrong} for ${key}`);
  assert(learn.same(key, key) && learn.same(equivalent, key), `${equivalent} for ${key}`);
}
for (let n = 1; n <= 200; n++) {
  assert(!learn.same('0', `1/3^${n}`) && !learn.same(`7^${n}+1`, `7^${n}`) && learn.same(`14^${n}/2^${n}`, `7^${n}`), `power ${n}`);
}
// A negative base has a real power when the exponent in lowest terms has an odd denominator.
assert(learn.same('(-8)^(1/3)', '-2') && learn.same('(-2)^(1/3)', '-cbrt(2)') && learn.same('8^(2/3)', '4'));
assert(!learn.same('(-4)^(1/2)', '2') && !learn.same('(-4)^(1/2)', '-2'));
assert(learn.sameExpression('x^(1/3)', 'cbrt(x)', 'x'));
