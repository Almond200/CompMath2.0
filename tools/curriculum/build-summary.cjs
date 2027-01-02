// Build js/data/textbook-summary.js, what the app knows about the textbooks before any chapter
// loads: each book's front matter, volume review and counts, and each section's opening lines, the
// reference cards it teaches or mentions, the topics it covers and what it needs.
//
// The links come from curriculum/data/section-links.json, which is edited by hand: every section has
// an entry; "cards" are the cards it teaches, "related" are cards it touches on without teaching
// them, "topics" are nodes of TOPIC-TREE.md, most relevant first, "needs" are the sections that lead
// into it and "needCards" the cards to understand before it. Each card in the list that closes a
// chapter is taught in one of its sections or needed there. A mixed section that belongs to no topic
// has an empty list. The rest is read from the chapters.
//
// usage: node tools/curriculum/build-summary.cjs [--check]
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '../..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const context = vm.createContext({ window: {} });
const load = file => vm.runInContext(read(file), context, { filename: file });
load('js/data/topic-tree.js');
load('js/data/curriculum/shelf.js');
const w = context.window, shelf = w.MATH_CURRICULUM_SHELF;
const links = JSON.parse(read('curriculum/data/section-links.json'));
const topics = new Set(w.MATH_TOPIC_TREE.map(row => row[0]));
['algebra', 'geometry', 'counting', 'number-theory', 'patterns', 'new-cards'].forEach(name => load(`js/data/${name}.js`));
const cardIds = new Set(w.MATH_SECTIONS.flatMap(s => s.subsections.flatMap(sub => (sub.formulas || []).map(f => f.id))));
// Reading order inside a book, and a book's volume: a section needs only what comes before it in its
// own book, or a section of another book of the same or an earlier volume. Calculus comes after every volume.
const place = new Map();
for (const book of shelf.books) book.chapters.forEach((chapter, i) => chapter.sections.forEach((section, j) => place.set(section.id, { book: book.id, volume: book.prefix[0] === 'K' ? 4 : +book.prefix[1], at: i * 100 + j, optional: /\(Optional\)$/.test(section.title) })));

// The first plain paragraph: no heading, figure, statement block or displayed formula.
function leadOf(body) {
  const paragraphs = String(body).replace(/^:::[\s\S]*?^:::$/gm, '').split(/\n\s*\n/).map(p => p.trim().replace(/\s+/g, ' '))
    .filter(p => p && !/^(#|\{\{|\||- |\d+\. |\$\$|:::)/.test(p) && !/\{\{|\[\[/.test(p));
  const lead = (paragraphs[0] || '').replace(/__/g, '').replace(/\$\$/g, () => '$');
  if (lead.length <= 360) return lead;
  // Whole sentences only, and never a cut inside math.
  let cut = 0, dollars = 0;
  for (let i = 0; i < lead.length && (i < 360 || !cut); i++) {
    if (lead[i] === '$') dollars++;
    else if (!(dollars % 2) && /[.?!]/.test(lead[i]) && (i + 1 === lead.length || lead[i + 1] === ' ')) cut = i + 1;
  }
  return lead.slice(0, cut || lead.length);
}

const books = {}, sections = {}, taught = new Set(), missingLead = [];
for (const book of shelf.books) {
  const dir = 'js/data/curriculum/' + book.id + '/';
  load(dir + 'matter.js');
  load(dir + 'review.js');
  const review = w.MATH_CURRICULUM_REVIEW[book.id];
  const counts = { checkpoints: 0, examples: 0, problems: 0, contest: 0 };
  const count = items => Object.values(items).forEach(it => {
    counts[{ checkpoint: 'checkpoints', example: 'examples' }[it.kind] || 'problems']++;
    if (it.slug) counts.contest++;
  });
  count(review.items);
  books[book.id] = { front: w.MATH_CURRICULUM_MATTER[book.id].front.map(p => [p.slug, p.title]), review: review.title, counts };
  for (const chapter of book.chapters) {
    const [prefix, number] = chapter.id.split('.');
    load(`${dir}${prefix.toLowerCase()}.${number.padStart(2, '0')}.js`);
    const data = w.MATH_CURRICULUM[book.id + '/' + chapter.id];
    const listed = [...data.close.body.matchAll(/^- \[\[([\w-]+)\]\]/gm)].map(m => m[1]);
    const placed = new Set();
    count(data.items);
    for (const section of chapter.sections) {
      const link = links[section.id];
      assert(link, `curriculum/data/section-links.json has no entry for ${section.id}`);
      for (const id of link.topics) assert(topics.has(id), `${section.id}: unknown topic ${id}`);
      for (const id of link.cards) { placed.add(id); taught.add(id); }
      assert(link.needs && link.needCards, `${section.id} needs "needs" and "needCards" in curriculum/data/section-links.json`);
      const here = place.get(section.id);
      for (const id of link.needs) {
        const there = place.get(id);
        assert(there, `${section.id} needs ${id}, which is not a section`);
        assert(there.book === here.book ? there.at < here.at : there.volume <= here.volume, `${section.id} needs ${id}, which comes after it`);
        assert(here.optional || !there.optional, `${section.id} needs ${id}, which is optional (curriculum/OPTIONAL-LESSONS.md)`);
      }
      for (const id of link.needCards) {
        assert(cardIds.has(id), `${section.id} needs the unknown card ${id}`);
        placed.add(id);
        assert(!link.cards.includes(id), `${section.id} both needs and teaches the card ${id}`);
      }
      const body = data.sections[section.id].body, mentioned = new Set(link.related || []);
      for (const id of link.related || []) assert(cardIds.has(id) && !link.cards.includes(id), `${section.id}: ${id} is not a card, or the section teaches it`);
      for (const match of body.matchAll(/\[\[([\w-]+)\]\]/g)) if (!link.cards.includes(match[1])) mentioned.add(match[1]);
      const lead = leadOf(body);
      if (!lead) missingLead.push(section.id);
      sections[section.id] = [lead, link.cards, [...mentioned], link.topics, link.needs, link.needCards];
    }
    for (const id of listed) assert(placed.has(id), `${chapter.id}'s reference card ${id} is neither taught nor needed in one of its sections (curriculum/data/section-links.json)`);
  }
}
for (const id of Object.keys(links)) assert(sections[id], `curriculum/data/section-links.json: ${id} is not a section`);
// No two sections may each lead into the other, across books included.
const state = new Map();
const visit = (id, trail) => {
  assert(state.get(id) !== 1, `these sections need each other: ${[...trail, id].join(', ')}`);
  if (state.has(id)) return;
  state.set(id, 1);
  links[id].needs.forEach(need => visit(need, [...trail, id]));
  state.set(id, 2);
};
Object.keys(links).forEach(id => visit(id, []));

const output = '// Generated by tools/curriculum/build-summary.cjs. Edit the chapters or curriculum/data/section-links.json.\n' +
  '// sections: [opening lines, cards taught, cards mentioned, topics, sections needed first, cards needed first].\nwindow.MATH_TEXTBOOK_SUMMARY = {\n"books": ' + JSON.stringify(books) + ',\n"sections": {\n' +
  Object.entries(sections).map(([id, row]) => JSON.stringify(id) + ': ' + JSON.stringify(row)).join(',\n') + '\n}\n};\n';
const target = path.join(root, 'js/data/textbook-summary.js');
const current = fs.existsSync(target) && fs.readFileSync(target, 'utf8') === output;
if (process.argv.includes('--check')) {
  if (!current) { console.error('The textbook summary is out of date. Run node tools/curriculum/build-summary.cjs.'); process.exitCode = 1; }
  else console.log('textbook summary up to date');
} else {
  if (!current) fs.writeFileSync(target, output);
  console.log(`${Object.keys(sections).length} sections, ${taught.size} cards taught${missingLead.length ? '; no opening paragraph: ' + missingLead.join(' ') : ''}`);
}
