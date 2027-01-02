// Build the static catalog and solution files from the editorial sources.
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const sources = require('../js/contest-sources.js');

const root = path.resolve(__dirname, '..');
global.window = {};
for (const file of ['problem-db', 'difficulty-ratings', 'contest-papers']) require(`../js/data/problems/${file}.js`);
for (const file of ['answer-keys', 'answer-keys-more', 'answer-keys-short']) require(`../js/data/problems/${file}.js`);
require('../js/data/topic-tree.js');
require('../js/data/curriculum/shelf.js');
require('../js/data/textbook-summary.js');
const aliases = require('../js/data/problems/problem-aliases.json');
const db = window.MATH_PROBLEM_DB;
const ids = new Set(db.map(p => sources.problemSlug(p.ref)));
assert.equal(ids.size, db.length, 'Every contest appearance needs a unique slug');
for (const [from, to] of Object.entries(aliases)) {
  assert(ids.has(from) && ids.has(to), `Unknown problem in identity alias ${from} → ${to}`);
  assert(!Object.hasOwn(aliases, to), `Identity alias must point directly to a canonical slug: ${from} → ${to}`);
}

const families = [...sources.FAM_ORDER];
const splitCards = [["lte", "lte-lemma"], ["pie", "inclusion-exclusion"], ["homothety-monge", "monges-theorem"],
  ["symmetric-polynomial-strategies", "fundamental-theorem-symmetric"], ["inversion-properties", "inversion-facts"],
  ["lagrange-interpolation", "lagrange-interpolation-formula"]];
const parents = new Map(window.MATH_TOPIC_TREE.map(([id,,parent]) => [id, parent]));
const links = [], linkIds = new Map(), papers = [], paperIds = new Map();
const tags = [[]], tagIds = new Map([["[]", 0]]), sourcesOfRating = [null];
const byCard = new Map(), byTopic = new Map(), byPaper = new Map();
const prose = new Map();
// A voided problem's ruling, else its grading note, travels with the solution, so a problem's own
// page can show it without loading the answer keys.
const keyFiles = [window.MATH_ANSWER_KEYS, window.MATH_EXTRA_KEYS, window.MATH_SHORT_ANSWER_KEYS];
const gradingNote = slug => keyFiles.map(k => k.voided?.[slug]).find(Boolean) || keyFiles.map(k => k.notes?.[slug]).find(Boolean) || '';
// Where the textbooks solve a problem: the page's number and the problem's name on it, "A1.4.1#ex-09".
// A volume's own review set has no number, so the book stands there, "algebra-1#r-19q".
// Papers that share a problem share its place. A section comes before a problem set, an Example first.
const places = new Map();
{
  const load = file => vm.runInThisContext(fs.readFileSync(path.join(root, 'js/data/curriculum', file), 'utf8'));
  const place = (items, id, page, rank) => {
    const item = items[id], problem = item?.slug && (aliases[item.slug] || item.slug);
    if (!problem || !item.solution) return;
    if (item.kind === 'example') rank -= 1;
    // Calculus solves again some problems of the other books. Those keep the solution without calculus.
    if (page.startsWith('K1') || page === 'calculus') rank += 10;
    if (!places.has(problem) || places.get(problem).rank > rank) places.set(problem, { rank, at: `${page}#${id}` });
  };
  for (const book of window.MATH_CURRICULUM_SHELF.books) {
    load(`${book.id}/review.js`);
    const { items } = window.MATH_CURRICULUM_REVIEW[book.id];
    for (const id of Object.keys(items)) place(items, id, book.id, 6);
    for (const chapter of book.chapters) {
      const [prefix, number] = chapter.id.split('.');
      load(`${book.id}/${prefix.toLowerCase()}.${number.padStart(2, '0')}.js`);
      const data = window.MATH_CURRICULUM[`${book.id}/${chapter.id}`];
      for (const [page, { body }] of Object.entries(data.sections)) {
        for (const [, id] of body.matchAll(/\{\{item:([\w-]+)\}\}/g)) place(data.items, id, page, 2);
      }
      ['review', 'challenge'].forEach((set, i) => {
        for (const id of data[set].items) place(data.items, id, `${chapter.id}.${chapter.sections.length + 2 + i}`, 4);
      });
    }
  }
}
const tagSet = ids => intern(tags, tagIds, ids || []);
const append = (index, key, row) => {
  if (!index.has(key)) index.set(key, []);
  index.get(key).push(row);
};
function intern(values, ids, value) {
  const key = JSON.stringify(value);
  if (!ids.has(key)) {
    ids.set(key, values.length);
    values.push(value);
  }
  return ids.get(key);
}
const rows = db.map((entry, i) => {
  const slug = sources.problemSlug(entry.ref);
  const ref = entry.ref.replace(/^(202[4-6]) CHMMC\b/, '$1 CMM');
  const { fam, year, cname, num } = sources.parseRef(ref);
  assert(num && year, `Invalid contest reference ${entry.ref}`);
  if (!families.includes(fam)) families.push(fam);
  const paper = intern(papers, paperIds, [families.indexOf(fam), year, cname]);
  append(byPaper, paper, i);
  const archive = window.MATH_CONTEST_PAPERS[entry.ref.replace(/,\s*Problem\s+\d+$/, '')];
  const fallback = sources.aopsUrl(entry.ref, fam);
  const url = entry.url || archive?.url || sources.officialPdf(entry.ref, 'problems') || fallback;
  const officialSolution = archive?.solUrl || sources.officialPdf(entry.ref, 'solutions');
  const urlLabel = sources.linkLabel(fam);
  const aopsSolution = !officialSolution && urlLabel === 'AoPS' && !!fallback;
  const source = intern(links, linkIds, [urlLabel === "AoPS" && url === fallback ? true : url, officialSolution || (aopsSolution ? true : null),
    archive?.solKind || null, !!archive?.mirror, aopsSolution, urlLabel]);
  const rating = window.MATH_PROBLEM_RATINGS.ratings[slug];
  for (const id of new Set([...(entry.cards || []), ...(entry.alternateCards || [])])) append(byCard, id, i);
  const topics = new Set();
  for (const id of entry.tree || []) {
    for (let parent = id; parent && !topics.has(parent); parent = parents.get(parent)) topics.add(parent);
  }
  for (const id of topics) append(byTopic, id, i);
  const hints = (entry.hints || []).filter(hint => typeof hint === 'string' && hint.trim());
  const note = gradingNote(slug), place = places.get(aliases[slug] || slug)?.at;
  if (entry.strategy || entry.alternateStrategy || hints.length || note || place) {
    const group = Math.floor(year / 10) * 10;
    if (!prose.has(group)) prose.set(group, {});
    prose.get(group)[slug] = [entry.strategy || '', entry.alternateStrategy || '', hints, ...(note || place ? [note] : []), ...(place ? [place] : [])];
  }
  const ratingSource = rating?.source ?? null;
  if (!sourcesOfRating.includes(ratingSource)) sourcesOfRating.push(ratingSource);
  const optional = [tagSet(entry.alternateCards), entry.offtree || 0, entry.mainCards || 0,
    tagSet(entry.types), tagSet(entry.subjects), tagSet(entry.alternateMainCards)];
  while (optional.length && !optional.at(-1)) optional.pop();
  return [paper, num, source, rating?.elo ?? null, sourcesOfRating.indexOf(ratingSource),
    tagSet(entry.cards), tagSet(entry.tree), entry.strategy ? 1 : 0, ...optional];
});
const compare = new Intl.Collator('en-US').compare;
function byNewest(a, b) {
  return papers[rows[b][0]][1] - papers[rows[a][0]][1] || compare(db[a].ref, db[b].ref);
}
for (const positions of byCard.values()) positions.sort(byNewest);
for (const [a, b] of splitCards) {
  const both = [...new Set([...(byCard.get(a) || []), ...(byCard.get(b) || [])])].sort(byNewest);
  if (both.length) { byCard.set(a, both); byCard.set(b, both); }
}
for (const positions of byPaper.values()) positions.sort((a, b) => rows[a][1] - rows[b][1]);
const topicLessons = new Map(), cardLessons = new Map();
// The textbook sections for each topic and card, Volume I first and Calculus last. A section names its topics most
// relevant first, so the sections mainly about a topic come before those that only touch it.
const volume = code => code[0] === 'K' ? 4 : +code[1];
const volumes = window.MATH_CURRICULUM_SHELF.books.slice().sort((a, b) => volume(a.prefix) - volume(b.prefix));
const sections = volumes.flatMap(book => book.chapters.flatMap(chapter => chapter.sections.map(section => section.id)));
for (const main of [true, false]) for (const id of sections) {
  window.MATH_TEXTBOOK_SUMMARY.sections[id][3].forEach((topic, i) => { if (!i === main) append(topicLessons, topic, id); });
}
for (const id of sections) {
  const [, taught, mentioned] = window.MATH_TEXTBOOK_SUMMARY.sections[id];
  for (const card of taught) append(cardLessons, card, [id, true]);
  for (const card of mentioned) append(cardLessons, card, [id, false]);
}
// A broad topic that no section names directly takes the first section of each of its subtopics.
const children = new Map();
for (const [id,,parent] of window.MATH_TOPIC_TREE) if (parent) append(children, parent, id);
const direct = new Map(topicLessons);
const under = id => direct.get(id) || [...new Set((children.get(id) || []).map(child => under(child)[0]).filter(Boolean))].slice(0, 6);
for (const id of parents.keys()) if (!direct.has(id) && under(id).length) topicLessons.set(id, under(id));
// A broad topic named by sections of one volume only also takes, for each other volume, up to three
// sections of its subtopics: Distance, speed and time has Algebra I sections besides its Geometry II one.
const below = id => (children.get(id) || []).flatMap(child => [...(direct.get(child) || []), ...below(child)]);
for (const [id, own] of direct) {
  const extra = [...new Set(below(id))];
  topicLessons.set(id, [...own, ...[1, 2, 3].filter(v => !own.some(code => volume(code) === v))
    .flatMap(v => extra.filter(code => volume(code) === v).slice(0, 3))]);
}
const config = { families, papers, links, tags, rows, sourcesOfRating, aliases, splitCards, card: Object.fromEntries(byCard),
  topic: Object.fromEntries(byTopic), paper: Object.fromEntries(byPaper) };

const generated = '// Generated by tools/build-problem-catalog.cjs. Edit the source files and regenerate.\n';
const objectLines = object => "{\n" + Object.entries(object).map(([key, value]) =>
  JSON.stringify(key) + ": " + JSON.stringify(value)).join(",\n") + "\n}";
const files = {
  'problem-catalog.js': generated + 'window.MATH_PROBLEM_CATALOG = {\n' +
    Object.entries(config).map(([key, value]) => JSON.stringify(key) + ': ' +
      (key === 'rows' ? '[\n' + value.map(row => JSON.stringify(row)).join(',\n') + '\n]' : JSON.stringify(value))).join(',\n') + '\n};\n',
  'lesson-links.js': generated + `window.MATH_LESSON_LINKS = ${JSON.stringify({topic: Object.fromEntries(topicLessons), card: Object.fromEntries(cardLessons)})};\n`
};
// The URL version follows the content. Content editors only need to rerun this command.
const indexPath = path.join(root, 'index.html');
const originalHtml = fs.readFileSync(indexPath, 'utf8');
let html = originalHtml;
const hash = data => createHash('sha256').update(data).digest('hex').slice(0, 12);
const solutionScripts = [];
for (const [decade, solutions] of [...prose].sort(([a], [b]) => a - b)) {
  const file = `solutions/${decade}.js`;
  files[file] = generated + `Object.assign(window.MATH_PROBLEM_SOLUTIONS ||= {}, ${objectLines(solutions)});\n`;
  solutionScripts.push(`    <script data-group="solutions" data-decade="${decade}" src="js/data/problems/${file}?v=${hash(files[file])}"></script>`);
}
html = html.replace(/(<!-- start generated solution assets -->\n)[\s\S]*?(    <!-- end generated solution assets -->)/,
  (_, start, end) => start + solutionScripts.join('\n') + '\n' + end);
assert(html.includes(solutionScripts[0]), 'Missing solution asset markers in index.html');
// The key ideas and Mark your mistake questions, one file a year, so that a page loads only those it shows.
require('../js/data/problems/review-guidance.js');
const reviewYears = new Map();
for (const [slug, guide] of Object.entries(window.MATH_REVIEW_GUIDANCE)) {
  assert(!aliases[slug], `A follow-up belongs to the canonical problem: ${slug}`);
  const year = slug.slice(0, 4);
  if (!reviewYears.has(year)) reviewYears.set(year, {});
  reviewYears.get(year)[slug] = guide;
}
const reviewScripts = [...reviewYears].sort(([a], [b]) => a - b).map(([year, guides]) => {
  const file = `reviews/${year}.js`;
  files[file] = generated + `Object.assign(window.MATH_REVIEW_GUIDANCE ||= {}, ${objectLines(guides)});\n`;
  return `    <script data-group="reviews" data-year="${year}" src="js/data/problems/${file}?v=${hash(files[file])}"></script>`;
});
html = html.replace(/(<!-- start generated review assets -->\n)[\s\S]*?(    <!-- end generated review assets -->)/,
  (_, start, end) => start + reviewScripts.join('\n') + '\n' + end);
assert(html.includes(reviewScripts[0]), 'Missing review asset markers in index.html');
const check = process.argv.includes('--check');
for (const [file, data] of Object.entries(files)) {
  const dest = path.join(root, 'js/data/problems', file);
  const version = hash(data);
  const pattern = new RegExp(`(src="js/data/problems/${file.replace('.', '\\.')}\\?v=)[^"]+`);
  assert(pattern.test(html), `Missing ${file} in index.html`);
  html = html.replace(pattern, (_, prefix) => prefix + version);
  if (check) assert.equal(fs.readFileSync(dest, 'utf8') === data, true, `Regenerate ${file} with node tools/build-problem-catalog.cjs`);
  else { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.writeFileSync(dest, data); }
}
if (check) assert.equal(originalHtml === html, true, 'Regenerate catalog URL versions');
else fs.writeFileSync(indexPath, html);
console.log(`Problem catalog: ${rows.length} appearances, ${Object.keys(aliases).length} explicit aliases, ${[...prose.values()].reduce((total, group) => total + Object.keys(group).length, 0)} solution records.`);
