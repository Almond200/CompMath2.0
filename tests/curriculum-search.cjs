// The new books' "Search this book..." ranking (js/curriculum-preview.js, searchRank), on Algebra II's
// chapters, sections, glossary and subject index: exact and title matches first, small typos forgiven,
// nonsense and far-off words not (owner, 2026-12-12).
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const source = fs.readFileSync('js/curriculum-preview.js', 'utf8');
const grab = (start, end) => { const i = source.indexOf(start); assert(i >= 0, start); return source.slice(i, source.indexOf(end, i) + end.length); };
const code = [
  grab('  const plain = t =>', ';\n'), grab('  const norm = t =>', ';\n'), grab('  const KIND_RANK =', ';\n'),
  grab('  function searchLev(', '\n  }\n'), grab('  function searchTypo(', '\n  }\n'), grab('  function searchWordScore(', '\n  }\n'),
  grab('  const SEARCH_STOP =', ';\n'), grab('  const SEARCH_KIND =', ';\n'), grab('  function searchRank(', '\n  }\n'),
].join('');
const ctx = vm.createContext({ window: {} });
vm.runInContext(code + '\nthis.searchRank = searchRank; this.norm = norm;', ctx);
vm.runInContext(fs.readFileSync('js/data/curriculum/shelf.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync('js/data/curriculum/algebra-2/matter.js', 'utf8'), ctx);
const { norm, searchRank } = ctx, book = ctx.window.MATH_CURRICULUM_SHELF.books.find(b => b.id === 'algebra-2'), M = ctx.window.MATH_CURRICULUM_MATTER['algebra-2'];
const entries = [];
const add = (kind, title, snip) => entries.push({ kind, title, t: norm(title), s: norm(title + ' ' + snip) });
for (const c of book.chapters) { add('chapter', c.title, c.id); for (const s of c.sections) add('section', s.title, c.title); }
for (const g of M.glossary) add('glossary', g.term, g.def);
for (const e of M.index) add('index', e.term, e.see ? 'see ' + e.see : '');
const top = q => (searchRank(entries, norm(q))[0] || {}).title;
const count = q => searchRank(entries, norm(q)).length;

assert(!book.chapters.some(c => c.id === 'A2.22'), 'A2.22 is shelved: not on the shelf');
assert.equal(count('limits continuity convergence'), 0, 'nothing of the shelved chapter is found');
if (process.argv[2]) { for (const q of process.argv.slice(2)) console.log(q, '->', searchRank(entries, norm(q)).slice(0, 4).map(e => e.kind + ':' + e.title).join(' | ')); process.exit(0); }
// Exact and title matches first
assert.equal(top('Logarithms and Logarithmic Functions I'), 'Logarithms and Logarithmic Functions I', 'exact chapter title');
assert.equal(top('recursive sequences'), 'Recursive Sequences', 'exact title, any case');
assert.equal(top('Cauchy-Schwarz'), 'Cauchy–Schwarz, Weighted Means and Optimization', 'title prefix, either dash');
// Realistic typos
assert.equal(top('logarithims'), 'Logarithms and Logarithmic Functions I', 'inserted letter');
assert.equal(top('logrithms'), 'Logarithms and Logarithmic Functions I', 'dropped letter');
assert.equal(top('polynomails'), 'Advanced Polynomials and Symmetric Expressions', 'swapped letters');
assert.equal(top('trigonometrc identites'), 'Trigonometric Identities I', 'one typo in each of two words');
assert.equal(top('recursive sequnces'), 'Recursive Sequences', 'dropped letter');
assert.equal(top('functonal equations'), 'Functional Equations and Mathematical Induction', 'dropped letter in the first word');
assert.equal(top('matricies'), 'Matrices, Linear Systems and Linear Transformations', 'a common misspelling');
assert.equal(top('complx numbers'), 'Complex Numbers and Roots of Unity', 'dropped vowel');
assert.equal(top('cauchy shwarz'), 'Cauchy–Schwarz, Weighted Means and Optimization', 'a misspelt name');
assert.equal(top('periodic functions'), 'Odd, Even and Periodic Functions', 'words inside a title');
// The word still being typed, with a slip
assert.equal(top('partial frac'), 'Partial fractions with distinct linear factors', 'partial last word');
assert.equal(top('roots of unty'), 'Complex Numbers and Roots of Unity', 'typo in the last word');
// A word naming a kind of entry lifts that kind instead of having to match (owner, 2026-12-12)
assert.equal(top('logarithms chapter'), 'Logarithms and Logarithmic Functions I', 'chapter word after the topic');
assert.equal(top('chapter on recursive sequences'), 'Recursive Sequences', 'chapter word before the topic');
assert.equal(searchRank(entries, norm('logarithms section'))[0].kind, 'section', 'section word lifts sections');
assert.equal(searchRank(entries, norm('vieta glossary'))[0].kind, 'glossary', 'glossary word lifts the glossary');
assert.equal(count('zzzz chapter'), 0, 'a kind word does not rescue nonsense');
// Not excessively forgiving
assert.equal(count('zzzzqqqq'), 0, 'nonsense');
assert.equal(count('derivative'), 0, 'a word the book does not use');
assert.equal(count('integral calculus'), 0, 'calculus is not in the book');
assert.equal(count('cat'), 0, 'a short word is not stretched to fit');
assert.equal(count('the of and'), 0, 'filler only');
console.log('Curriculum book search: shelved chapter hidden; exact and title first; typos, endings and partial words forgiven; nonsense and far words not.');
