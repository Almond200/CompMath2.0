// One question printed in two papers is one problem: js/data/problems/problem-aliases.json links its copies, so a
// set never holds both and an attempt on one counts for the other.
//   node tools/check-twins.cjs           lists copies that are not linked, and near ones to read side by side
//   node tools/check-twins.cjs --check   fails on an unlinked copy, or on linked copies filed or rated differently
// A copy has the same statement and the same answer; the choices may stand in another order. Two questions that differ
// in a number are not copies, however alike they look (BmMT online and in person).
const fs = require('fs'), path = require('path'), data = path.join(__dirname, '../js/data/problems/');
global.window = global;
const load = folder => { for (const f of fs.readdirSync(folder, { recursive: true }).sort()) if (f.endsWith('.js')) require(path.join(folder, f)); };
load(data + 'statements');
for (const f of ['problem-db', 'answer-keys', 'answer-keys-more', 'answer-keys-short', 'difficulty-ratings']) require(data + f);
const aliases = require(data + 'problem-aliases.json');
const slugOf = ref => ref.toLowerCase().replace(/,?\s*problem\s+/, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const letters = Object.assign({}, window.MATH_ANSWER_KEYS?.answers, window.MATH_EXTRA_KEYS?.answers);
const typed = window.MATH_SHORT_ANSWER_KEYS.answers;
const plain = text => text.replace(/@@\w+:[^@]*@@/g, '').replace(/\\[dt]frac/g, '\\frac')
  .replace(/\\(displaystyle|quad|text|mathrm|[,;!])/g, '').replace(/[\s$.,:{}~?]/g, '').toLowerCase();
function read(slug) {
  const text = window.MATH_STATEMENTS[slug]?.s;
  if (!text) return null;
  const parts = text.split(/\(([A-Ea-e])\)\s/), choices = {};
  let stem = text;
  for (let i = parts.length - 10; i >= 1; i -= 2) if ([0, 2, 4, 6, 8].every(k => parts[i + k].toUpperCase() === 'ABCDE'[k / 2])) {
    stem = parts.slice(0, i).join('');
    for (let k = 0; k < 10; k += 2) choices[parts[i + k].toUpperCase()] = plain(parts[i + k + 1]);
    break;
  }
  const letter = letters[slug], answer = typed[slug] ? typed[slug].answers.map(plain).join('|') : choices[letter] ?? letter;
  return { stem: plain(stem), words: new Set(stem.toLowerCase().replace(/@@\w+:[^@]*@@/g, '').match(/[a-z]+|\d+/g) || []), answer, figure: text.includes('@@') };
}
// Only one organizer's papers share a question. The same words in an unrelated contest are a separate problem (owner, 2026-12-26).
const organizer = ref => {
  const name = ref.replace(/^\d{4} /, '').replace(/^(Fall|Spring) /, '');
  if (/^(AMC|AIME|AJHSME|AHSME)\b/.test(name)) return 'MAA';
  return /^(Pascal|Cayley|Fermat) Contest/.test(name) ? 'CEMC' : name.split(/[ ,]/)[0];
};
const problems = window.MATH_PROBLEM_DB.map(p => ({ ...p, slug: slugOf(p.ref) }))
  .map(p => ({ ...p, identity: aliases[p.slug] || p.slug, paper: p.ref.split(', ')[0], year: p.ref.slice(0, 4), q: read(p.slug) }));
const bySlug = new Map(problems.map(p => [p.slug, p]));
const bad = [], byStem = new Map();
// Words such as "The value of x is" over a different figure are no copy, so a short statement with a figure is only listed.
const short = p => p.q.figure && p.q.words.size < 16;
const near = [];
for (const p of problems) if (p.q?.stem) (byStem.get(p.q.stem) || byStem.set(p.q.stem, []).get(p.q.stem)).push(p);
for (const group of byStem.values()) for (let i = 1; i < group.length; i++) for (let j = 0; j < i; j++) {
  const [a, b] = [group[j], group[i]];
  if (a.identity === b.identity || a.paper === b.paper || organizer(a.ref) !== organizer(b.ref)) continue;
  if (a.q.answer !== b.q.answer) { if (!short(a)) near.push(`${a.ref} ~ ${b.ref}: same statement, answers ${a.q.answer} and ${b.q.answer}`); }
  else if (a.q.answer === undefined || short(a)) near.push(`${a.ref} ~ ${b.ref}: same short statement; compare the figures`);
  else bad.push(`${a.ref} and ${b.ref} are the same question: link them in problem-aliases.json`);
}
const list = v => JSON.stringify([].concat(v || []));
for (const [from, to] of Object.entries(aliases)) {
  const a = bySlug.get(from), b = bySlug.get(to);
  if (!a || !b) continue;   // tools/build-problem-catalog.cjs reports an unknown one
  if (organizer(a.ref) !== organizer(b.ref)) bad.push(`${a.ref} and ${b.ref} are from unrelated contests: do not link them`);
  for (const field of ['tree', 'cards', 'alternateCards', 'mainCards'])
    if (list(a[field]) !== list(b[field])) bad.push(`${a.ref} and ${b.ref} are one question with different ${field}: ${list(a[field])} and ${list(b[field])}`);
  const rate = p => window.MATH_PROBLEM_RATINGS.ratings[p.slug];
  if (rate(a)?.source === 'manual' && rate(b)?.source === 'manual' && rate(a).elo !== rate(b).elo)
    bad.push(`${a.ref} and ${b.ref} are one question rated ${rate(a).elo} and ${rate(b).elo}`);
}
if (!process.argv.includes('--check')) {
  const byYear = Map.groupBy(problems.filter(p => p.q), p => p.year);
  for (const group of byYear.values()) for (let i = 1; i < group.length; i++) for (let j = 0; j < i; j++) {
    const [a, b] = [group[j], group[i]];
    if (a.identity === b.identity || a.paper === b.paper || a.q.stem === b.q.stem || a.q.answer !== b.q.answer || a.q.words.size < 6) continue;
    let shared = 0; for (const w of a.q.words) if (b.q.words.has(w)) shared++;
    if (shared / (a.q.words.size + b.q.words.size - shared) > .6) near.push(`${a.ref} ~ ${b.ref}: nearly the same statement, same answer`);
  }
  console.log(near.join('\n'));
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
const compared = problems.filter(p => p.q?.stem).length;
console.log(`Twins: ${Object.keys(aliases).length} copies linked; no question is stored twice without a link among the ${compared} problems with a statement here (${problems.length - compared} have none and were not compared).`);
