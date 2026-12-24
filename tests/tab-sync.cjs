// Two open tabs never undo each other's saved work (js/tab-sync.js, js/practice-sessions.js).
const assert = require('node:assert/strict');
const T = require('../js/tab-sync.js');
const P = require('../js/practice-sessions.js');
const copy = v => JSON.parse(JSON.stringify(v));

{ // Lists: a list made in another tab survives a star here.
  const base = { items: [{ id: 'starred', name: 'Starred', ids: ['a', 'b'], builtin: true }, { id: 'l_1', name: 'One', ids: ['a', 'b', 'c'] }] };
  const theirs = copy(base); theirs.items.push({ id: 'l_2', name: 'Two', ids: ['x'] }); theirs.items[0].ids.push('t');
  const ours = copy(base); ours.items[0].ids.push('o');
  let out = T.mergeLists(base, ours, theirs);
  assert.deepEqual(out.items.map(l => l.id), ['starred', 'l_1', 'l_2']);
  assert.deepEqual(out.items[0].ids, ['a', 'b', 't', 'o']);
  // Nothing changed here: what is stored stays exactly as it is.
  assert.deepEqual(T.mergeLists(base, copy(base), theirs), theirs);
  // Removals on both sides hold, and a removed card leaves its sections.
  const left = copy(base), right = copy(base);
  left.items[1].ids = ['a', 'b']; right.items[1].ids = ['b', 'c']; right.items[1].customSections = [{ title: 'S', note: '', ids: ['b', 'c'] }];
  out = T.mergeLists(base, left, right);
  assert.deepEqual(out.items[1].ids, ['b']); assert.deepEqual(out.items[1].customSections[0].ids, ['b']);
  // Name here, description there, order here.
  const named = copy(base), described = copy(base);
  named.items[1].name = 'Renamed'; named.items[1].ids = ['c', 'a', 'b']; described.items[1].blurb = 'About'; described.items[1].ids.push('d');
  out = T.mergeLists(base, named, described).items[1];
  assert.deepEqual([out.name, out.blurb, out.ids], ['Renamed', 'About', ['c', 'a', 'b', 'd']]);
  // Deleted elsewhere: gone, unless it was changed here since. Deleted here: gone.
  const without = copy(base); without.items.pop();
  assert.equal(T.mergeLists(base, copy(base), without).items.length, 1);
  assert.equal(T.mergeLists(base, named, without).items[1].name, 'Renamed');
  assert.equal(T.mergeLists(base, without, described).items.length, 1);
  // With nothing remembered, both sides are kept.
  assert.deepEqual(T.mergeLists(null, ours, theirs).items[0].ids.sort(), ['a', 'b', 'o', 't']);
}
{ // Settings: only what was changed here is written.
  const base = { filter: { tiers: ['1', '2'] }, prefs: { density: 'comfortable', text: 'normal', order: 'tier' } };
  const theirs = copy(base); theirs.prefs.density = 'compact'; theirs.filter.tiers = ['1']; theirs.prefs.later = 'kept';
  const ours = copy(base); ours.prefs.text = 'large';
  assert.deepEqual(T.mergeSettings(base, ours, theirs), { filter: { tiers: ['1'] }, prefs: { density: 'compact', text: 'large', order: 'tier', later: 'kept' } });
}
const box = () => { let raw = null; return { getItem: () => raw, setItem: (_, v) => { raw = v; } }; };
const start = () => { const store = box(), a = P.create('Set', 'Any', ['p1', 'p2', 'p3']); P.save(store, a); return { store, a, b: P.open(store, a.id) }; };
{ // A set finished in one tab is not reopened by the tab it was started in.
  const { store, a, b } = start();
  b.answers.p1 = 'A'; b.answers.p2 = 'B'; P.finish(b); P.save(store, b);
  P.pause(a); assert.equal(P.save(store, a), true);
  const kept = P.read(store)[0];
  assert.equal(kept.status, 'finished'); assert.deepEqual(kept.answers, { p1: 'A', p2: 'B' });
  assert.equal(a.status, 'finished', 'the older tab shows the finished set');
}
{ // An answer given in the older tab after the finish does not reopen it either.
  const { store, a, b } = start();
  P.finish(b); P.save(store, b); a.answers.p1 = 'C'; P.save(store, a);
  assert.equal(P.read(store)[0].status, 'finished'); assert.deepEqual(P.read(store)[0].answers, {});
}
{ // Answers from both tabs are kept while the set is open, and a cleared answer stays cleared.
  const { store, a, b } = start();
  b.answers.p1 = 'A'; P.save(store, b);
  a.answers.p2 = 'B'; assert.equal(P.save(store, a), true);
  assert.deepEqual(P.read(store)[0].answers, { p2: 'B', p1: 'A' });
  assert.equal(P.sync(store, b), true); assert.deepEqual(b.answers, { p1: 'A', p2: 'B' });
  assert.equal(P.save(store, b), false); assert.equal(P.sync(store, a), false, 'the tabs settle');
  delete a.answers.p1; P.save(store, a); P.pause(b); P.save(store, b);
  assert.deepEqual(P.read(store)[0].answers, { p2: 'B' });
}
{ // Finishing takes in the other tab's answers; marks made in review on both sides are kept.
  const { store, a, b } = start();
  b.answers.p1 = 'A'; P.save(store, b); P.finish(a); P.save(store, a);
  assert.deepEqual([P.read(store)[0].status, P.read(store)[0].answers], ['finished', { p1: 'A' }]);
  P.sync(store, b); assert.equal(b.status, 'finished');
  a.marks.p2 = true; P.save(store, a); b.marks.p3 = true; P.save(store, b);
  assert.deepEqual(P.read(store)[0].marks, { p2: true, p3: true });
}
{ // A mock's clock never gets time back from an older tab.
  const store = box(), a = P.createMock('Mock', ['p1', 'p2'], { mode: 'generated', family: 'AMC 8', durationMs: 60000 }, 1000);
  P.pause(a, 1000); P.save(store, a);
  const b = P.open(store, a.id);
  P.resume(b, 2000); P.pause(b, 32000); P.save(store, b);
  assert.equal(P.save(store, a), false); assert.equal(P.read(store)[0].clock.remainingMs, 30000);
}
{ // Records read without open(), and sets no other tab touched, save as before.
  const { store, a } = start();
  a.answers.p1 = 'A'; P.save(store, a); a.answers.p1 = 'B'; assert.equal(P.save(store, a), false);
  assert.equal(P.read(store)[0].answers.p1, 'B');
  const plain = P.read(store)[0]; plain.answers.p3 = 'C'; P.save(store, plain);
  assert.equal(P.read(store)[0].answers.p3, 'C');
}
console.log('Two tabs: lists, settings, practice sets and clocks keep what each tab saved.');
