// Every link between the repository's Markdown files leads somewhere: the file exists, and so does the heading
// after "#". Prints the broken ones and fails.   node tools/check-md-links.cjs
// Left out: archive/, and curriculum/source/, whose text was converted from the owner's Word file.
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const root = path.join(__dirname, "..");
const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "*.md"], { cwd: root, encoding: "utf8" })
  .split("\n").filter(f => f && !/^(archive|curriculum\/source)\//.test(f) && fs.existsSync(path.join(root, f)));

// GitHub's name for a heading: lower case, without punctuation, spaces as hyphens, a number added to a repeat.
function anchors(text) {
  const seen = new Map(), out = new Set();
  let fenced = false;
  for (const line of text.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; continue; }
    const h = !fenced && line.match(/^#{1,6}\s+(.*?)\s*#*\s*$/);
    for (const m of line.matchAll(/<a (?:id|name)="([^"]+)"/g)) out.add(m[1]);
    if (!h) continue;
    const name = h[1].replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, "")
      .toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, "").replace(/ /g, "-");
    const n = seen.get(name) || 0;
    seen.set(name, n + 1);
    out.add(n ? `${name}-${n}` : name);
  }
  return out;
}
const cache = new Map();
const anchorsOf = f => { if (!cache.has(f)) cache.set(f, anchors(fs.readFileSync(path.join(root, f), "utf8"))); return cache.get(f); };

// The links of a text, code left out: [address, line].
function links(text) {
  const out = [];
  let fenced = false;
  text.split("\n").forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; return; }
    if (fenced) return;
    for (const m of line.replace(/`[^`]*`/g, s => " ".repeat(s.length)).matchAll(/\]\(<?([^)\s>]+)>?(?:\s+"[^"]*")?\)/g)) out.push([m[1], i + 1]);
  });
  return out;
}

function broken() {
  const bad = [];
  for (const f of files) for (const [url, line] of links(fs.readFileSync(path.join(root, f), "utf8"))) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//")) continue;
    const [file, hash] = url.split("#"), target = file ? path.posix.join(path.posix.dirname(f), decodeURIComponent(file)) : f;
    if (!fs.existsSync(path.join(root, target))) { bad.push(`${f}:${line}: no file ${url}`); continue; }
    if (hash && /\.md$/.test(target) && !/^(archive|curriculum\/source)\//.test(target) && !anchorsOf(target).has(decodeURIComponent(hash).toLowerCase())) bad.push(`${f}:${line}: no heading ${url}`);
  }
  return bad;
}
module.exports = { files, anchors, links, root };
if (require.main === module) {
  const bad = broken();
  if (bad.length) { console.log(bad.join("\n")); console.log(`${bad.length} broken links between Markdown files`); process.exit(1); }
  console.log(`links between ${files.length} Markdown files: all good`);
}
