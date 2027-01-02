// Temporary (second technical audit): many pages of every kind in all three engines, on screen and on paper.
const playwright = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';
const KINDS = `#/ #/formulas/geometry #/methods/geometry #/patterns/number-theory #/tag/circles #/search/angle #/search/2019 #/settings #/settings/credits #/settings/commands #/lists #/list/route-amc-geometry #/list/starred
#/special/allcards #/special/newcards #/special/statistics #/special/recent #/special/browse #/special/whatlinkshere/pythagorean-theorem #/special/problemsusing/pythagorean-theorem
#/browse/topics #/browse/topics/geo #/browse/difficulty #/browse/difficulty/3 #/problems #/problems/aime/2019 #/problems/amc-8/2019 #/problems/hmmt-february/2025/hmmt-february-geometry
#/practice #/practice/mock #/practice/contests #/practice/topic/geo.tri #/practice/card/vietas-quadratic #/arena #/learn #/learn/lists #/learn/algebra-2 #/learn/algebra-2/back/glossary #/learn/geometry-1/back/index #/no/such/page`.split(/\s+/);
const look = () => {
  const wide = document.documentElement.clientWidth, cut = [], c = document.querySelector('#content');
  const scroller = e => { for (let a = e; a && a !== document.body; a = a.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX)) return true; return false; };
  for (const e of document.querySelectorAll('#content *')) { if (e.closest('.katex-mathml, svg svg, .pf-stats')) continue;
    const r = e.getBoundingClientRect(); if (r.width && r.height && (r.right > wide + 2 || r.left < -2) && !scroller(e)) cut.push(e.tagName + '.' + String(e.className.baseVal ?? e.className).slice(0, 30)); }
  const hidden = [];   // text cut by a box that hides what doesn't fit
  for (const e of c.querySelectorAll('button, a, span, td, th, h1, h2, h3, p, label')) { const s = getComputedStyle(e); if (/hidden|clip/.test(s.overflowX) && s.textOverflow !== 'ellipsis' && e.scrollWidth > e.clientWidth + 3 && e.clientWidth > 10 && !e.closest('.katex')) hidden.push(e.tagName + '.' + String(e.className).slice(0, 30)); }
  return { over: document.documentElement.scrollWidth - wide, katex: c.querySelectorAll('.katex-error').length, raw: (c.innerText.match(/\\(frac|sqrt|left|cdot|text|overline)\b.{0,20}|\bNaN\b|\[object/) || [''])[0], cut: [...new Set(cut)].slice(0, 4).join(','), hidden: [...new Set(hidden)].slice(0, 4).join(','),
    height: c.scrollHeight, imgs: [...c.querySelectorAll('img')].filter(i => i.complete && !i.naturalWidth).length, text: c.innerText.length };
};
(async () => {
  const seen = {}, out = [], started = Date.now();
  const only = (process.env.ENGINES || 'chromium,webkit,firefox').split(','), step = +(process.env.STEP || 8);
  await Promise.all(only.map(async engine => {
    const browser = await playwright[engine].launch();
    await Promise.all([[1280, 'screen'], [375, 'screen'], [720, 'print']].map(async ([width, media]) => {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }), page = await context.newPage();
      await page.addInitScript(() => { Math.random = () => 0.4; });
      let where = '';
      const say = t => { const l = `${engine} ${width} ${media} ${where}: ${t}`; out.push(l); console.log(l); };
      page.on('pageerror', e => say('ERROR ' + e.message)); page.on('console', m => m.type() === 'error' && say('console ' + m.text().slice(0, 200)));
      page.on('response', r => r.status() >= 400 && say(r.status() + ' ' + r.url()));
      await page.goto(base + '/#/f/crt'); await page.waitForFunction(() => window.MATH_WIDGETS && document.querySelector('#formula-widget > *'));
      const ids = await page.evaluate(() => { const ids = [], less = []; for (const s of window.MATH_SECTIONS) for (const t of s.subsections || []) for (const f of (t.formulas || []).concat(...(t.groups || []).map(g => g.formulas || g.items || []))) if (f && f.id) ids.push(f.id);
        return { tools: Object.keys(window.MATH_WIDGETS), ids: [...new Set(ids)], keys: window.MATH_CURRICULUM_SHELF ? window.MATH_CURRICULUM_SHELF.written : [] }; });
      const cards = [...new Set([...ids.tools, ...ids.ids])].map(id => '#/f/' + id).filter((_, i) => i % step === 0);
      const lessons = ids.keys.map(k => '#/learn/' + k.toLowerCase() + '/1').filter((_, i) => i % step === 0);
      const problems = ['aime-i-11', 'aime-ii-3', 'amc-10a-20', 'amc-12b-24', 'amc-8-15'].flatMap(x => [2004, 2013, 2022].map(y => `#/problem/${y}-${x}`));
      for (const hash of [...KINDS, ...problems, ...lessons, ...cards]) {
        where = hash;
        try {
          if (media === 'print') await page.emulateMedia({ media: 'screen' });
          await page.evaluate(h => { document.querySelector('#content').dataset.old = 1; const first = document.querySelector('#content').firstElementChild; if (first) first.dataset.old = 1; location.hash = h; }, hash);
          await page.waitForFunction(() => { const c = document.querySelector('#content'), f = c.firstElementChild; return f && !f.dataset.old && c.textContent.trim().length > 40 && !/^\s*Loading/.test(c.textContent); }, null, { timeout: 15000 });
          await page.waitForTimeout(/#\/(f|problem)\//.test(hash) ? 300 : 600); await page.evaluate(() => window.dispatchEvent(new Event('beforeprint'))); await page.waitForTimeout(60);
          if (media === 'print') { await page.emulateMedia({ media: 'print' }); await page.waitForTimeout(60); }
          const r = await page.evaluate(look);
          if (r.over > 1) say('sideways ' + r.over); for (const k of ['katex', 'raw', 'cut', 'hidden', 'imgs']) if (r[k]) say(k + ' ' + r[k]);
          ((seen[`${width} ${media} ${hash}`] ||= {}))[engine] = r;
        } catch (e) { say('FAILED ' + e.message.split('\n')[0]); }
      }
    }));
    await browser.close(); console.log(engine + ' finished after ' + Math.round((Date.now() - started) / 1000) + ' s');
  }));
  for (const [where, r] of Object.entries(seen)) { const a = r.chromium; if (!a) continue; for (const k of ['webkit', 'firefox']) if (r[k]) {
    if (Math.abs(r[k].height - a.height) > Math.max(60, a.height * 0.08)) out.push(`HEIGHT ${where}: chromium ${a.height}, ${k} ${r[k].height}`);
    if (Math.abs(r[k].text - a.text) > Math.max(20, a.text * 0.02)) out.push(`TEXT ${where}: chromium ${a.text}, ${k} ${r[k].text}`); } }
  console.log(out.filter(l => /^(HEIGHT|TEXT)/.test(l)).join('\n')); console.log(Object.keys(seen).length + ' pages, ' + out.length + ' lines, ' + Math.round((Date.now() - started) / 1000) + ' s');
})().catch(e => { console.error(e); process.exitCode = 1; });
