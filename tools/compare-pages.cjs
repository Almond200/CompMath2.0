#!/usr/bin/env node
// Compares the app before and after a change, page by page (CLAUDE.md, "Publish a change").
//
//   node tools/compare-pages.cjs [commit] [widths]     default: origin/main, 1512,375
//   node tools/compare-pages.cjs 4314ad17 1728,1050
//
// It opens the same pages in the old commit and in the working folder, and lists every kind of block that
// appeared, disappeared, or changed its width, left edge, number of columns or text size. It passes no judgment:
// read the list, and explain or repair each line. It doesn't press anything, so open dialogs, practice sets and
// menus that the change touches by hand. Use more than one width: a wide laptop (1512) shows what 1280 hides.
const { execFileSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path"), http = require("http");
const { chromium } = require("playwright");
const ROOT = path.dirname(__dirname), base = process.argv[2] || "origin/main", widths = (process.argv[3] || "1512,375").split(",").map(Number);
const PAGES = `#/ #/formulas/geometry #/methods/geometry #/patterns/number-theory #/f/pythagorean-theorem #/f/small-cases-pattern
#/tag/circles #/search/angle #/search/2019 #/settings #/settings/credits #/list/route-amc-geometry #/list/starred
#/special/allcards #/special/newcards #/special/statistics #/special/recent #/special/browse #/special/whatlinkshere/pythagorean-theorem
#/special/problemsusing/pythagorean-theorem #/browse/topics #/browse/topics/geo #/browse/difficulty #/practice #/problems/aime/2019
#/problems/hmmt-february/2025/hmmt-february-geometry #/problem/2024-aime-i-11 #/arena #/learn #/learn/algebra-2 #/learn/algebra-2/a2.1/1
#/learn/geometry-1/g1.2/3 #/learn/algebra-2/back/glossary #/no/such/page`.split(/\s+/);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const serve = dir => new Promise(done => {
  const server = http.createServer((q, r) => {
    const file = path.join(dir, decodeURIComponent(new URL(q.url, "http://x").pathname));
    if (!file.startsWith(dir) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }); fs.createReadStream(file).pipe(r);
  }).listen(0, "127.0.0.1", () => done(server));
});
const measure = () => {
  const out = {};
  for (const e of document.querySelectorAll(".content, .content [class], .content h1, .content h2, .sidebar, .topbar [class]")) {
    if (typeof e.className !== "string" || !e.offsetWidth || !e.offsetHeight || e.closest(".katex, svg")) continue;
    const key = [e.tagName.toLowerCase(), ...e.className.trim().split(/\s+/).filter(Boolean).sort()].join("."), r = e.getBoundingClientRect(), s = getComputedStyle(e);
    const x = out[key] ??= { count: 0, width: 0, left: Math.round(r.left), columns: s.display.includes("grid") ? s.gridTemplateColumns.split(" ").length : 0, text: parseFloat(s.fontSize) };
    x.count++; x.width = Math.max(x.width, Math.round(r.width));
  }
  return { out, over: Math.max(0, document.documentElement.scrollWidth - innerWidth) };
};
(async () => {
  const old = fs.mkdtempSync(path.join(os.tmpdir(), "compare-pages-"));
  const git = (...a) => execFileSync("git", ["-C", ROOT, ...a], { stdio: ["ignore", "pipe", "inherit"] });
  git("worktree", "add", "-q", "--detach", "--force", old, base);
  const servers = [], browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  try {
    servers.push(await serve(old), await serve(ROOT));
    for (const width of widths) {
      const queue = PAGES.map((p, i) => [p, i]), report = [];
      await Promise.all([0, 1, 2, 3].map(async () => {
        const context = await browser.newContext({ viewport: { width, height: 950 }, reducedMotion: "reduce" });
        await context.addInitScript(() => { Math.random = () => 0.4; });
        for (let next; (next = queue.shift());) {
          const [hash, i] = next;
          const [a, b] = await Promise.all(servers.map(async server => {
            const page = await context.newPage(); let error = ""; page.on("pageerror", e => { error = e.message; });
            await page.goto(`http://127.0.0.1:${server.address().port}/index.html${hash}`); await page.waitForTimeout(900);
            // Long pages draw their cards bit by bit: measure once two looks in a row agree.
            let m, last = "", now = "x";
            for (let k = 0; k < 12 && now !== last; k++) { last = now; await page.waitForTimeout(500); m = await page.evaluate(measure); now = JSON.stringify(m); } await page.close(); return { ...m, error };
          }));
          const lines = [];
          if (b.error) lines.push("error now: " + b.error);
          if (b.over > a.over) lines.push(`scrolls sideways by ${b.over}px (was ${a.over})`);
          for (const key of new Set([...Object.keys(a.out), ...Object.keys(b.out)])) {
            const p = a.out[key], n = b.out[key];
            if (!p || !n) { lines.push(`${p ? "gone" : "new "}  ${key}`); continue; }
            const d = [["width", 14], ["left", 14], ["columns", 0], ["text", 0.6], ["count", 0]].filter(([k, tolerance]) => Math.abs(p[k] - n[k]) > tolerance).map(([k]) => `${k} ${p[k]} -> ${n[k]}`);
            if (d.length) lines.push(`moved ${key}: ${d.join(", ")}`);
          }
          report[i] = lines.length ? `${hash}\n${lines.map(l => "  " + l).join("\n")}` : "";
        }
        await context.close();
      }));
      const changed = report.filter(Boolean);
      console.log(`== ${width}px: ${changed.length} of ${PAGES.length} pages differ from ${base}\n${changed.join("\n")}`);
    }
  } finally { await browser.close(); servers.forEach(s => s.close()); git("worktree", "remove", "--force", old); }
})().catch(e => { console.error(e); process.exit(1); });
