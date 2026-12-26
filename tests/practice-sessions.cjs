const assert = require('node:assert/strict');
const P = require('../js/practice-sessions.js');
global.MATH_ANSWER_KEYS = { answers: { amc: 'C', aime: '7', missing: undefined } };
let raw = null;
const storage = { getItem: () => raw, setItem: (_, value) => { raw = value; } };
const s = P.create('Geometry', 'Any', ['amc', 'aime'], 1000);
assert(!('stopwatch' in s));
assert(P.answer(s, 'amc', 'C', false));
assert(!P.answer(s, 'amc', 'F', false));
// Columbus State papers have six choices, A to F (2026-11-22).
{ const c=P.create('Columbus',null,['2015-columbus-state-tournament-3']); assert(P.answer(c,'2015-columbus-state-tournament-3','F',false)); };
assert(P.answer(s, 'aime', '007', true));
for (const invalid of ['1000','-1','1.2','0007','999+1','sqrt(2)','7,7','asdf']) {
  assert(P.answer(s, 'aime', '007', true));
  assert(!P.answer(s, 'aime', invalid, true));
  assert.equal(P.result(s, 'aime'), 'Unanswered', invalid + ' leaves nothing saved');
}
assert(P.answer(s, 'aime', '007', true));
assert.equal(P.result(s, 'amc'), 'Correct');
assert.equal(P.result(s, 'aime'), 'Correct', 'leading zeros compare numerically');
assert(P.answer(s, 'aime', '3!+1', true));
assert.equal(P.result(s, 'aime'), 'Correct', 'a keypad expression can evaluate to the required integer');
assert(P.answer(s, 'aime', '007', true));
P.answer(s, 'amc', 'D', false);
assert.equal(P.result(s, 'amc'), 'Incorrect');
P.answer(s, 'amc', '', false);
assert.equal(P.result(s, 'amc'), 'Unanswered');
// A voided problem is never graded, answered or not.
global.MATH_ANSWER_KEYS.voided = { aime: 'voided' };
assert.equal(P.result(s, 'aime'), 'Voided');
delete global.MATH_ANSWER_KEYS.voided;
assert.equal(P.result(s, 'aime'), 'Correct');
for(let i=0;i<200;i++){ assert(P.answer(s,'amc','C',false)); assert(P.answer(s,'amc','',false)); }
P.answer(s,'amc','C',false);
s.current = 1; s.marks.aime = true;
P.save(storage, s);
let loaded = P.read(storage)[0];
assert.equal(loaded.answers.aime, '007');assert.equal(loaded.current, 1);assert.equal(loaded.marks.aime, true);
assert.equal(loaded.status, 'paused');
P.finish(s, 10000);P.save(storage,s);
assert(!P.answer(s,'amc','A',false));
assert.equal(P.read(storage)[0].status,'finished');
const old = {...s, stopwatch:true,elapsed:123000,runningSince:100,reviews:{amc:'revisit'}};
raw=JSON.stringify([old]);loaded=P.read(storage)[0];
assert(!('stopwatch' in loaded));assert(!('elapsed' in loaded));
assert.equal(P.result(loaded,'amc'),'Correct','old self-check cannot override key');
loaded.answers.missing='A';assert.equal(P.result(loaded,'missing'),'Answer unavailable');
assert.throws(()=>P.save({getItem:()=>'{bad',setItem(){assert.fail();}},s));
assert.throws(()=>P.save({getItem:()=>'[]',setItem(){throw Error('quota');}},s));

global.MATH_MOCK_EXTRAS = { radical: { answers: ['79507'] }, numbers: { format: 'set', answers: ['1,234'] } };
const typed = P.create('Typed answers', 'Any', ['radical', 'numbers']);
for (const input of ['sqrt(6,321,363,049)', 'sqrt(6, 321, 363, 049)', '\\sqrt{6,321,363,049}']) {
  assert.equal(P.exactTex(input), '\\sqrt{6{,}321{,}363{,}049}');
  assert(P.answer(typed, 'radical', input, false));
  assert.equal(P.result(typed, 'radical'), 'Correct');
}
assert.equal(P.exactTex('6,321,363,049'), '6{,}321{,}363{,}049');
assert.equal(P.exactTex('1,234', 'set'), '1,\\ 234');
assert.equal(P.exactTex('(1,234)', 'tuple'), '\\left(1,\\ 234\\right)');
assert.equal(P.exactTex('4, sqrt(6,321,363,049)', 'sequence'), '4,\\ \\sqrt{6{,}321{,}363{,}049}');
assert.equal(P.exactTex('choose(12,345)+1,000'), '\\binom{12}{345}+1{,}000');
assert(P.answer(typed, 'numbers', '234,1', false));
assert.equal(P.result(typed, 'numbers'), 'Correct');
{ // A stored record this version can't read survives the next save (audit 154).
  let held = JSON.stringify([{ id: 'broken', label: 'x', slugs: [] }]);
  const box = { getItem: () => held, setItem: (_, v) => { held = v; } };
  P.save(box, P.create('Kept', 'Any', ['2020-amc-10a-1']));
  const after = JSON.parse(held);
  assert.equal(after.length, 2);
  assert(after.some(r => r.id === 'broken'));
  assert.equal(P.read(box).length, 1);
}
// A progress file and this browser hold the same set (mergeImported): finished work is never lost to a later, emptier copy.
{
  const at = (answers, updated, more = {}) => ({ id: 'x', label: 'Arithmetic', slugs: ['a', 'b', 'c'], answers, marks: {}, current: 0, status: 'paused', updated, ...more });
  const finished = { status: 'finished', finishedAt: 5 };
  const done = at({ a: '8', b: '16' }, 5, finished), blank = at({ a: '' }, 9), one = at({ a: '8' }, 9);
  for (const later of [blank, one]) for (const pair of [[done, later], [later, done]]) {
    const kept = P.mergeImported(...pair);
    assert.equal(kept.length, 1); assert.equal(kept[0].status, 'finished'); assert.deepEqual(kept[0].answers, done.answers);
  }
  const other = at({ a: '9' }, 9);
  const [kept, copy] = P.mergeImported(done, other);
  assert.deepEqual([kept.answers, kept.status, copy.answers, copy.status, copy.copy], [done.answers, 'finished', other.answers, 'paused', true]);
  assert.notEqual(copy.id, 'x');
  assert.equal(P.mergeImported(kept, other)[1].id, copy.id, 'the same file again gives the same copy');
  assert.equal(P.mergeImported(done, { ...done, updated: 20 }).length, 1);
  assert.equal(P.mergeImported(done, at({ a: '8' }, 9, finished)).length, 2, 'two different results are both kept');
  assert.deepEqual(P.mergeImported({ ...done, self: { a: 'Correct' } }, { ...done, updated: 20 })[0].self, { a: 'Correct' });
  const [joined, none] = P.mergeImported(at({ a: '8' }, 1), at({ b: '16' }, 2));
  assert.deepEqual(joined.answers, { a: '8', b: '16' }); assert.equal(none, undefined);
  assert.equal(P.mergeImported(at({ a: '8' }, 1), at({ a: '7' }, 2)).length, 2);
  const timed = ms => at({}, ms, { clock: { limitMs: 90, remainingMs: ms, deadline: null } });
  assert.equal(P.mergeImported(timed(30), timed(60))[0].clock.remainingMs, 30, 'time used in either copy is used');
}
console.log('Practice sessions: automatic grades, leading zeros, rapid edits, persistence, legacy migration, storage failures and unreadable records kept passed.');
