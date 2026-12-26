// Finds a style value that a later rule always replaces: the same selector, on the same screen size, given the
// same property again further down. Such a leftover does nothing until someone edits the later rule, and then an
// old look comes back (the contest box on 2026-12-24). Delete the older value it names.
// Also fails on a font weight or a screen width that is not one of the app's steps (CONVENTIONS §16).
//   node tools/check-doubled-styles.cjs     (part of tools/gates.sh)
// A value in a rule for several selectors counts only when every one of them is replaced, so a group's value with
// a later exception is fine. So are two values in one rule: the first is for browsers that lack the second.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const LONGHAND = { margin: /^margin-/, padding: /^padding-/, background: /^background-/, border: /^border-(?!radius)/, overflow: /^overflow-/, gap: /^(row|column)-gap$/ };
const covers = (later, older) => later === older || !!LONGHAND[later]?.test(older);

// Splits at a separator that stands outside brackets and quotes.
function split(text, sep) {
  const out = []; let depth = 0, quote = '', from = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) { if (c === '\\') i++; else if (c === quote) quote = ''; }
    else if (c === '"' || c === "'") quote = c;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    else if (c === sep && !depth) { out.push([text.slice(from, i), from]); from = i + 1; }
  }
  out.push([text.slice(from), from]);
  return out;
}
function declarations(file) {
  // Comments become spaces, so every line keeps its number.
  const css = fs.readFileSync(path.join(root, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
  const line = at => css.slice(0, at).split('\n').length, out = [];
  (function read(from, to, context) {
    let start = from, quote = '';
    for (let i = from; i < to; i++) {
      const c = css[i];
      if (quote) { if (c === '\\') i++; else if (c === quote) quote = ''; continue; }
      if (c === '"' || c === "'") { quote = c; continue; }
      if (c === ';') { start = i + 1; continue; }
      if (c !== '{') continue;
      let depth = 1, end = i + 1, q = '';
      for (; depth; end++) {
        const d = css[end];
        if (d === undefined) throw new Error(`${file}:${line(i)}: a rule that never closes`);
        if (q) { if (d === '\\') end++; else if (d === q) q = ''; }
        else if (d === '"' || d === "'") q = d;
        else if (d === '{') depth++;
        else if (d === '}') depth--;
      }
      const head = css.slice(start, i).trim().replace(/\s+/g, ' ');
      if (/^@(media|supports|container|layer)/.test(head)) read(i + 1, end - 1, context + head);
      else if (!head.startsWith('@')) {
        const rule = {}, selectors = split(head, ',').map(([s]) => s.trim());
        for (const [text, at] of split(css.slice(i + 1, end - 1), ';')) {
          const m = text.match(/^(\s*)([\w-]+)\s*:([\s\S]*)$/);
          if (m) out.push({ rule, context, selectors, prop: m[2], important: /!important\s*$/.test(m[3]), value: m[3].trim().replace(/\s+/g, ' '), where: `${file}:${line(i + 1 + at + m[1].length)}`, at: out.length });
        }
      }
      i = end - 1; start = end;
    }
  })(0, css.length, '');
  return out;
}
// css/textbooks.css loads after css/styles.css, so the two are read as one.
const all = ['css/styles.css', 'css/textbooks.css'].flatMap(declarations).map((d, at) => ({ ...d, at })), byName = new Map();
for (const d of all) for (const s of d.selectors) {
  const key = d.context + '|' + s;
  if (!byName.has(key)) byName.set(key, []);
  byName.get(key).push(d);
}
let found = 0;
for (const d of all) {
  const later = d.selectors.map(s => byName.get(d.context + '|' + s).find(x => x.at > d.at && x.rule !== d.rule && covers(x.prop, d.prop) && x.important >= d.important));
  if (!later.every(Boolean)) continue;
  found++;
  console.log(`${d.where}  ${d.selectors[0]}${d.selectors.length > 1 ? ' (and the others in its rule)' : ''}: "${d.prop}: ${d.value}" is always replaced at ${later[0].where}. Delete the older one.`);
}
console.log(found ? `${found} style values are set again further down.` : `OK - none of ${all.length} style values is replaced by a later one for the same style`);
const WEIGHTS = new Set(['400', '500', '600', '700', '800']), WIDTHS = new Set([360, 500, 560, 600, 640, 700, 760, 900, 1000, 1100, 1280, 1400]);
const off = all.filter(d => d.prop === 'font-weight' && /^\d+$/.test(d.value) && !WEIGHTS.has(d.value)).map(d => `${d.where}  font-weight ${d.value}: use 400, 500, 600, 700 or 800`);
for (const file of ['css/styles.css', 'css/textbooks.css']) fs.readFileSync(path.join(root, file), 'utf8').split('\n').forEach((text, i) => {
  if (!/^\s*@media/.test(text)) return;
  // A minimum may stand one above a step, and a maximum one below it, so that two rules meet without overlapping.
  for (const [, side, px] of text.matchAll(/\((max|min)-width: (\d+)px\)/g)) if (!WIDTHS.has(+px) && !WIDTHS.has(+px + (side === 'min' ? -1 : 1))) off.push(`${file}:${i + 1}  ${side}-width ${px}px: use one of ${[...WIDTHS].join(', ')}`);
});
off.forEach(line => console.log(line));
if (!off.length) console.log('OK - every font weight and screen width is one of the steps');
process.exit(found || off.length ? 1 : 0);
