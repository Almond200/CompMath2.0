// Lists the textbooks' stars that sit far from the problems' current ratings, for a person to look at.
//   node tools/curriculum/check-stars.cjs [book]
// The stars are picked by hand (curriculum/AUTHORING-STANDARD.md, §13), so nothing here is an error and nothing
// is changed: a rating can move, or a star can be right for a reason that the rating does not show.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.join(__dirname, '..', '..'), dir = path.join(root, 'js/data/curriculum');
const w = {}; w.window = w; const ctx = vm.createContext(w);
const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
run(path.join(root, 'js/data/problems/difficulty-ratings.js'));
const only = process.argv[2], ratings = w.MATH_PROBLEM_RATINGS.ratings;
// By volume: a hard problem is usually rated about this or higher, a very hard one about 200 more.
const LINE = { 1: 1900, 2: 2300, 3: 2800 }, FAR = 300;
let shown = 0, stars = 0;
for (const b of fs.readdirSync(dir).filter(x => /-\d$/.test(x) && (!only || x === only))) {
  for (const f of fs.readdirSync(path.join(dir, b)).filter(x => /^\w\d\.\d+\.js$/.test(x))) run(path.join(dir, b, f));
}
for (const [key, c] of Object.entries(w.MATH_CURRICULUM || {})) {
  if (!c.marks) continue;
  const line = LINE[key.match(/-(\d)\//)[1]], hard = new Set(c.marks.hard), two = new Set(c.marks.veryHard);
  for (const [id, it] of Object.entries(c.items)) {
    if (it.kind !== 'practice') continue;
    const n = two.has(id) ? 2 : hard.has(id) ? 1 : 0, elo = it.slug && ratings[it.slug] ? ratings[it.slug].elo : null;
    stars += n > 0;
    if (elo === null) continue;
    const low = n && elo < line + (n - 1) * 200 - FAR, high = n < 2 && elo > line + (n ? 200 : 0) + 2 * FAR;
    if (low || high) { shown++; console.log(`${key} ${id}: ${n ? n + ' star' + (n > 1 ? 's' : '') : 'no star'}, rated ${elo} (${it.slug})`); }
  }
}
console.log(`${stars} starred problems, ${shown} to look at`);
