// The textbooks' "Search this book..." (js/textbooks.js, searchEntries and searchRank), on
// whole books: chapters, sections, statements, glossary and subject index (owner, 2026-12-12), and the
// core elements by label and contest name, lessons by what they teach, looser matching and a cap on the
// list (owner, 2026-12-23). Exact and title matches first, small typos forgiven, nonsense not.
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path'), assert = require('node:assert/strict');
const ctx = vm.createContext({}); ctx.window = ctx;
const load = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
load('js/data/curriculum/shelf.js'); load('js/data/textbook-summary.js'); load('js/textbooks.js');
// The app's kit.problem() gives a contest problem's reference; here it is rebuilt from the slug.
const cap = w => /^(amc|aime|hmmt|smt|bmt|cmimc|umd|hsmc|ahsme|mmaths|pumac|arml|ii|iii|i)$/.test(w) || /^\d+[ab]$/.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1);
const kit = { problem: slug => { const ws = slug.split('-'), n = ws.pop(), head = ws.map(cap).join(' '); return { slug, ref: `${head}, Problem ${n}`, short: `${head} #${n}` }; } };
const books = {};
const book = id => {
  if (books[id]) return books[id];
  const dir = 'js/data/curriculum/' + id;
  for (const f of fs.readdirSync(dir).sort()) load(path.join(dir, f));
  return (books[id] = ctx.MATH_CURRICULUM_SHELF.books.find(b => b.id === id));
};
const S = ctx.Textbooks.search;
const run = (id, q) => S.book(book(id), q, kit);
if (process.argv[2]) { for (const q of process.argv.slice(3)) console.log(q, '->', run(process.argv[2], q).map(e => e.group + ': ' + e.title).join(' | ')); process.exit(0); }
const first = (id, q) => run(id, q)[0] || {};
const top = (id, q) => first(id, q).title;
const count = (id, q) => run(id, q).length;
const A2 = 'algebra-2', A3 = 'algebra-3', C1 = 'combinatorics-1', N3 = 'number-theory-3';

// Algebra II, as before: a shelved chapter is not searched
assert(!book(A2).chapters.some(c => c.id === 'A2.22'), 'A2.22 is shelved: not on the shelf');
assert(run(A2, 'limits continuity convergence').every(e => !/a2\.22/.test(e.href)), 'nothing of the shelved chapter is found');
// Exact and title matches first
assert.equal(top(A2, 'Logarithms and Logarithmic Functions I'), 'Logarithms and Logarithmic Functions I', 'exact chapter title');
assert.equal(top(A2, 'recursive sequences'), 'Recursive Sequences', 'exact title, any case');
assert.equal(top(A2, 'Cauchy-Schwarz'), 'Cauchy–Schwarz, Weighted Means and Optimization', 'title prefix, either dash');
// Realistic typos
assert.equal(top(A2, 'logarithims'), 'Logarithms and Logarithmic Functions I', 'inserted letter');
assert.equal(top(A2, 'logrithms'), 'Logarithms and Logarithmic Functions I', 'dropped letter');
assert.equal(top(A2, 'polynomails'), 'Advanced Polynomials and Symmetric Expressions', 'swapped letters');
assert.equal(top(A2, 'trigonometrc identites'), 'Trigonometric Identities I', 'one typo in each of two words');
assert.equal(top(A2, 'recursive sequnces'), 'Recursive Sequences', 'dropped letter');
assert.equal(top(A2, 'functonal equations'), 'Functional Equations and Mathematical Induction', 'dropped letter in the first word');
assert.equal(top(A2, 'matricies'), 'Matrices, Linear Systems and Linear Transformations', 'a common misspelling');
assert.equal(top(A2, 'complx numbers'), 'Complex Numbers and Roots of Unity', 'dropped vowel');
assert.equal(top(A2, 'cauchy shwarz'), 'Cauchy–Schwarz, Weighted Means and Optimization', 'a misspelt name');
// The word still being typed, with a slip
assert.equal(top(A2, 'roots of unty'), 'Complex Numbers and Roots of Unity', 'typo in the last word');
// A word naming a kind of entry lifts that kind instead of having to match (owner, 2026-12-12)
assert.equal(top(A2, 'logarithms chapter'), 'Logarithms and Logarithmic Functions I', 'chapter word after the topic');
assert.equal(top(A2, 'chapter on recursive sequences'), 'Recursive Sequences', 'chapter word before the topic');
assert.equal(first(A2, 'logarithms section').kind, 'section', 'section word lifts sections');
assert.equal(first(A2, 'vieta glossary').kind, 'glossary', 'glossary word lifts the glossary');
assert.equal(count(A2, 'zzzz chapter'), 0, 'a kind word does not rescue nonsense');
// Not excessively forgiving
assert.equal(count(A2, 'zzzzqqqq'), 0, 'nonsense');
assert.equal(count(A2, 'integral calculus'), 0, 'calculus is not in the book');
assert.equal(count(A2, 'the of and'), 0, 'filler only');

// Labels (owner, 2026-12-23): "Theorem 6.6" was not found on its own page
const label = (id, q) => { const e = first(id, q); return e.group; };
assert.equal(label(A3, 'Theorem 6.6'), 'Theorem 6.6', 'a theorem by its label');
assert.equal(count(A3, 'Theorem 6.6'), 1, 'a label with its kind names one entry');
assert.equal(label(A3, 'thm 6.6'), 'Theorem 6.6', 'a short form before a number');
assert.equal(label(A3, 'therom 6.6'), 'Theorem 6.6', 'a misspelt kind before a number');
assert.equal(label(A3, 'a3 theorem 6.6'), 'Theorem 6.6', 'with the book code');
assert.equal(label(A3, 'Example 6.3'), 'Example 6.3', 'an Example');
assert.equal(label(A3, 'checkpoint 6.2'), 'Checkpoint 6.2', 'a Checkpoint');
assert.equal(label(A3, 'practice problem 6.18'), 'Practice Problem 6.18', 'a Practice Problem');
assert.equal(label(A3, 'review problem 6.6'), 'Review Problem 6.6', 'a Review Problem');
assert.equal(label(A3, 'fig 6.1'), 'Figure 6.1', 'a figure');
assert.equal(label(A3, 'chapter 6'), 'Chapter 6', 'a chapter by number');
assert.equal(label(A3, 'A3.6.5'), 'Section A3.6.5', 'a section by its code');
assert.equal(label(A3, 'section 6.5'), 'Section A3.6.5', 'a section by its number');
assert(run(A3, '6.6').length >= 5 && run(A3, '6.6').every(e => /6\.6$/.test(e.group)), 'a bare number lists everything with that label');
assert.equal(first(A3, 'Theorem 6.6').anchor, first(A3, 'least order reduced denominator').anchor, 'a statement by its label or its title');
// Contest problems by name: strong matches only, and a number never stretches ("2018" is not "2016")
assert.equal(label(A3, '2018 aime ii 2'), 'Example 6.8', 'a contest problem by its name');
assert.equal(count(A3, '2018 aime ii 2'), 1, 'only that problem');
assert.equal(label(A3, 'aime ii 2018 #2'), 'Example 6.8', 'any word order, # before the number');
assert.equal(label(A3, 'amc12b 2008 24'), 'Practice Problem 6.4', 'joined contest name');
assert(run(A3, 'aime 2018').every(e => / 2018 /.test(' ' + e.title + ' ') || / 2018 /.test(' ' + (e.snip || '') + ' ')), 'a year matches only that year');
// Loose matches of core elements sink and are few
const gf = run(A3, 'generating functions');
assert.equal(gf[0].group, 'Section A3.6.5', 'the lesson comes first');
assert(gf.filter(e => e.kind === 'item' || e.kind === 'figure').length <= 3, 'at most three loosely matched core elements');
const firstCore = gf.findIndex(e => e.kind === 'item' || e.kind === 'figure');
assert(firstCore < 0 || gf.slice(firstCore).every(e => e.kind === 'item' || e.kind === 'figure' || e.kind === 'chapter'), 'loose core elements come after the other matches');
assert.equal(first(A3, 'checkpoint generating functions').group, 'Checkpoint 6.7', 'a kind word lifts that kind in the lesson named');
assert.equal(top(A3, 'shrinking factor'), 'Normalization of variable-coefficient recurrences', 'an own problem title still ranks under its lesson');
// Every list is capped
for (const q of ['a', 'the', 'number', 'aime', 'e', 'problem', 'x']) assert(run(A3, q).length <= 12, 'at most 12 results: ' + q);
// Lessons by what they teach
assert.equal(first(A3, 'how to find a minimal recurrence from a generating function').group, 'Section A3.6.5', 'a description');
assert.equal(first(C1, 'how to count paths on a grid').group, 'Section C1.8.1', 'a description in plain words');
assert.equal(first(A3, 'periodic sequences modulo m').group, 'Section A3.6.4', 'a lesson by its key terms');
// Looser words: word families, joined words, acronyms
assert.equal(first(A3, 'factoring').group, 'Section A3.1.6', 'factoring finds factorizations');
assert.equal(first(C1, 'pigeon hole').title, 'Pigeonhole principle', 'two words for one');
assert.equal(first(A3, 'gf').group, 'Section A3.6.5', 'gf: generating function');
assert(run(N3, 'crt').some(e => e.title === 'Chinese remainder theorem'), 'crt: Chinese remainder theorem');
assert(run(N3, 'lte').some(e => e.title === 'lifting the exponent'), 'lte: lifting the exponent');
assert(!run(C1, 'crt').some(e => e.kind === 'item'), 'an Example title is no acronym');
// "no" before a number adds nothing
for (const q of ['practice problem no 3.12', 'practice problem no. 3.12', 'practice problem #3.12']) assert.equal(first(A2, q).group, 'Practice Problem 3.12', q);
console.log('Curriculum book search: labels, contest names, lessons by description, word families, acronyms, typos; loose core elements sink; at most 12 results.');
