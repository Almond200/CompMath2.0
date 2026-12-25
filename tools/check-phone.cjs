// Every kind of page at 375 px, in both themes: nothing wider than the screen, no failed math, no script error,
// and no button whose invisible tap area (a ::before or ::after) spreads far over what is around it.
// Screenshots go to UI_ARTIFACT_DIR when it is set. COMPMATH_URL=http://localhost:8765 node tools/check-phone.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const base = process.env.COMPMATH_URL || 'http://localhost:8765', shots = process.env.UI_ARTIFACT_DIR;
const PAGES = {
  home: '#', arena: '#/arena', formulas: '#/formulas/geometry/circles', 'formula-tiles': '#/formulas/algebra', methods: '#/methods/geometry', patterns: '#/patterns/number-theory',
  card: '#/f/power-of-a-point', 'card-table': '#/f/crt', tag: '#/tag/Circles', search: '#/search/power%20of%20a%20point', 'search-contest': '#/search/2019%20aime%20i',
  learn: '#/learn', 'book-contents': '#/learn/geometry-2', lesson: '#/learn/geometry-2/g2.2/3', 'lesson-review': '#/learn/algebra-2/a2.12/review', glossary: '#/learn/number-theory-1/back/glossary',
  starred: '#/list/starred', practice: '#/practice', mock: '#/practice/mock', problem: '#/problem/2019-aime-i-3', 'problem-hmmt': '#/problem/2019-hmmt-february-geometry-5',
  contest: '#/problems/aime/2019', topics: '#/browse/topics', difficulty: '#/browse/difficulty', settings: '#/settings', credits: '#/settings/credits', statistics: '#/special/statistics', missing: '#/no/such/page',
};
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const fails = [];
  if (shots) fs.mkdirSync(shots, { recursive: true });
  await Promise.all(['light', 'dark'].map(async theme => {
    const context = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await context.addInitScript(t => localStorage.setItem('theme', t), theme);
    const page = await context.newPage();
    let errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const [name, hash] of Object.entries(PAGES)) {
      errors = [];
      await page.goto(base + '/' + hash); await page.reload();
      await page.locator('body:not(.app-pending)').waitFor();
      await page.waitForFunction(() => !/^Loading/.test(document.querySelector('#content').textContent.trim()));
      await page.waitForTimeout(700);
      const seen = await page.evaluate(() => {
        // What sticks out past the screen without a scrolling box of its own around it.
        const wide = [...document.querySelectorAll('body *')].filter(el => {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0 || (r.right <= innerWidth + 1 && r.left >= -1)) return false;
          for (let p = el; p && p !== document.body; p = p.parentElement) {
            const s = getComputedStyle(p);
            if (p !== el && s.overflowX !== 'visible' || s.position === 'fixed' || s.visibility === 'hidden') return false;
          }
          return !el.closest('.katex-mathml, .sr-only, .skip-link');
        }).map(el => el.tagName.toLowerCase() + '.' + String(el.className?.baseVal ?? el.className).split(' ').join('.'));
        const taps = [...document.querySelectorAll('a, button, input, [role="button"]')].filter(el => el.offsetWidth && ['::before', '::after'].some(p => {
          const s = getComputedStyle(el, p), r = el.getBoundingClientRect();
          return s.content !== 'none' && s.position === 'absolute' && s.pointerEvents !== 'none' && (parseFloat(s.width) > r.width + 60 || parseFloat(s.height) > r.height + 60);
        })).map(el => `${el.tagName.toLowerCase()}.${el.className}`);
        return { taps: [...new Set(taps)].slice(0, 5), page: document.documentElement.scrollWidth, screen: innerWidth, katex: document.querySelectorAll('.katex-error').length, wide: [...new Set(wide)].slice(0, 5) };
      });
      const wrong = [seen.page > seen.screen + 1 && `the page is ${seen.page}px wide`, seen.wide.length && `past the edge: ${seen.wide.join(', ')}`, seen.taps.length && `too large a tap area: ${seen.taps.join(', ')}`, seen.katex && `${seen.katex} failed formulas`, ...errors].filter(Boolean);
      if (wrong.length) { fails.push(name); console.log(`FAIL ${name} (${theme}): ${wrong.join('; ')}`); }
      if (shots) await page.screenshot({ path: path.join(shots, `${name}-${theme}.jpg`), type: 'jpeg', quality: 60 });
    }
    await context.close();
  }));
  await browser.close();
  console.log(`${Object.keys(PAGES).length} kinds of page at 375 px in both themes: ${fails.length ? fails.length + ' failed' : 'all fit, no failed math, no errors'}.`);
  process.exit(fails.length ? 1 : 0);
})().catch(error => { console.error(error); process.exit(1); });
