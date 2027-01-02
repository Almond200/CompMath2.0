// Runs the browser checks (every tools/check-*.cjs that drives a browser) one after another against its
// own server, and says at the end which failed. GitHub runs it on main (.github/workflows/browser.yml).
//   node tools/browser-checks.cjs                 all of them
//   node tools/browser-checks.cjs 2/6             the second of six shares
//   node tools/browser-checks.cjs check-browse    the ones named
//   node tools/browser-checks.cjs pages 2/6       every textbook page, the second of six shares
//   node tools/browser-checks.cjs changed <ref>   the textbook pages of the chapters changed since <ref>
const fs = require('fs'), path = require('path'), http = require('http');
const { spawn, execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), args = process.argv.slice(2);
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2' };
const LIMIT = 12 * 60000;   // one script's time limit

const share = (list, part) => {
  const [i, n] = /^\d+\/\d+$/.test(part) ? part.split('/').map(Number) : [];
  // A share that doesn't exist, such as 7/6, would check nothing and still pass.
  if (!(i >= 1 && i <= n)) { console.error(`There is no share ${part}: write 1/6 to 6/6 for six shares.`); process.exit(1); }
  return list.filter((_, k) => k % n === i - 1);
};
const SHARED = ['js/textbooks.js', 'js/learn-answer.js', 'css'], SAMPLE = ['A1.4', 'G2.2', 'N1.6', 'C2.5'];
function chapters() {
  global.window = {}; require('../js/data/curriculum/shelf.js');
  const shelf = window.MATH_CURRICULUM_SHELF;
  return [...shelf.written.map(key => key.split('/')[1]), ...shelf.books.map(b => b.id + ' matter')];
}
function changedChapters(ref) {
  const files = execFileSync('git', ['diff', '--name-only', ref, '--', 'js/data/curriculum'], { cwd: root, encoding: 'utf8' }).split('\n');
  const all = new Map(chapters().map(id => [id.toLowerCase(), id])), out = new Set();
  for (const file of files) {
    const m = file.match(/^js\/data\/curriculum\/([\w-]+)\/(?:([a-z]\d)\.(\d+)|matter|review)(?:-figures)?\.js$/);
    const id = m && all.get(m[2] ? `${m[2]}.${+m[3]}` : `${m[1]} matter`);
    if (id) out.add(id);
  }
  // The renderer and the styles are shared by every chapter: a change to them alone checks a few that hold
  // between them long solutions, choices, wide formulas and figures.
  if (execFileSync('git', ['diff', '--name-only', ref, '--', ...SHARED], { cwd: root, encoding: 'utf8' }).trim()) SAMPLE.forEach(id => out.add(id));
  return [...out];
}
function jobs() {
  const pages = list => list.length ? [{ name: 'textbook pages', file: 'tools/curriculum/check-pages.cjs', env: { PART: 'pages', CHAPTERS: list.join(',') } }] : [];
  if (args[0] === 'pages') return pages(args[1] ? share(chapters(), args[1]) : chapters());
  // A change that touches most of the books is checked in parts of 20 chapters, each with a browser of its own:
  // in one go, 123 parts of the books took too much for GitHub's machine, and one script's time limit too.
  if (args[0] === 'changed') {
    const list = changedChapters(args[1] || 'HEAD^1'), n = Math.ceil(list.length / 20);
    return Array.from({ length: n }, (_, i) => pages(list.slice(20 * i, 20 * (i + 1)))[0])
      .map((job, i) => n > 1 ? { ...job, name: `${job.name} ${i + 1}/${n}` } : job);
  }
  const all = fs.readdirSync(__dirname).filter(f => /^check-.*\.cjs$/.test(f) && /require\([^)]*playwright/.test(fs.readFileSync(path.join(__dirname, f), 'utf8')))
    .map(f => ({ name: f.replace('.cjs', ''), file: 'tools/' + f, env: {} }));
  all.push({ name: 'textbook app checks', file: 'tools/curriculum/check-pages.cjs', env: { PART: 'app' } });
  if (/^\d+\/\d+$/.test(args[0] || '')) return share(all, args[0]);
  // A misspelled name would check nothing and still pass.
  const unknown = args.filter(a => !all.some(j => j.name === a));
  if (unknown.length) { console.error(`No browser check is called ${unknown.join(', ')}. The names: ${all.map(j => j.name).join(', ')}`); process.exit(1); }
  return args.length ? all.filter(j => args.includes(j.name)) : all;
}
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[file.split('.').pop()] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
const run = (job, base) => new Promise(done => {
  const started = Date.now();
  console.log(`::group::${job.name}`);
  const child = spawn(process.execPath, [job.file], { cwd: root, stdio: 'inherit', env: { ...process.env, ...job.env, COMPMATH_URL: base } });
  const timer = setTimeout(() => { console.log(`Stopped after ${LIMIT / 60000} minutes.`); child.kill('SIGKILL'); }, LIMIT);
  child.on('exit', code => {
    clearTimeout(timer);
    console.log('::endgroup::');
    done({ ...job, ok: code === 0, seconds: Math.round((Date.now() - started) / 1000) });
  });
});
server.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${server.address().port}`, results = [];
  for (const job of jobs()) results.push(await run(job, base));
  const lines = results.map(r => `${r.ok ? 'passed' : 'FAILED'}  ${r.name}  ${r.seconds} s`);
  console.log(lines.join('\n') || 'Nothing to check.');
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.map(l => `- ${l}\n`).join(''));
  process.exit(results.every(r => r.ok) ? 0 : 1);
});
