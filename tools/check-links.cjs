// Links behave by one set of rules (CONVENTIONS, "Links"): on the main pages, one link of every kind is
// hovered, and it has to underline (a text link) or change its box (a tile, row, button, chip or number).
//   CHROME=/path/to/chromium COMPMATH_URL=http://localhost:8765 node tools/check-links.cjs
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright'), path = require('node:path');
const base = (process.env.COMPMATH_URL || 'http://localhost:8765').replace(/\/$/, ''), shots = process.env.UI_ARTIFACT_DIR;
const PAGES = ['#/', '#/formulas', '#/formulas/geometry', '#/methods', '#/f/pythagorean-theorem', '#/problem/2025-amc-10a-9',
  '#/problems/amc-10/2025/amc-10a', '#/practice', '#/practice/contests', '#/arena', '#/browse/topics', '#/browse/topics/geometry', '#/browse/difficulty/1500',
  '#/learn', '#/learn/lists', '#/list/route-amc-geometry', '#/learn/algebra-1', '#/learn/algebra-1/a1.1/1', '#/learn/algebra-1/a1.1/close',
  '#/special/statistics', '#/special/allpages', '#/special/newcards', '#/special/whatlinkshere/pythagorean-theorem',
  '#/search/angle%20bisector', '#/settings/credits', '#/no-such-page'];
// A card's name in running text only changes color; an opening paragraph's links always have their line.
const PLAIN = '.card-link, .lp-ref', LINED = '.sh-intro a';
// Buttons that look like links.
const TEXT_BUTTONS = '.toc-tool, .pt-act, .strategy-reset, .bk-reset, .adv-link, .ge-link, .ge-inline, .cp-hint-btn, .letter-jump button';

(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox'] });
  const problems = new Set(), seen = new Map(), missed = [];
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 950 } });
    page.on('pageerror', e => problems.add('page error: ' + e.message));
    await page.addInitScript(t => { localStorage.setItem('theme', t); }, theme);
    for (const hash of PAGES) {
      await page.goto('about:blank');
      await page.goto(base + '/' + hash);
      await page.locator('#content :is(a, button):visible').first().waitFor();
      await page.waitForTimeout(700);
      await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
      await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
      // One link of each kind: the same classes on the link and on the two elements around it.
      const count = await page.evaluate(({ buttons }) => {
        const kinds = new Set(), list = window.__links = [];
        const name = el => el ? el.tagName.toLowerCase() + [...el.classList].map(c => '.' + c).join('') : '';
        for (const el of document.querySelectorAll('a[href], ' + buttons)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
          if (el.closest('.skip-link, .is-off, [aria-current], .active, .pv-inner, [aria-hidden="true"], [inert]') || el.disabled) continue;
          const kind = [name(el.parentElement?.parentElement), name(el.parentElement), name(el)].join(' > ');
          if (!kinds.has(kind)) { kinds.add(kind); list.push({ el, kind }); }
        }
        return list.length;
      }, { buttons: TEXT_BUTTONS });
      const look = i => page.evaluate(i => {
        const { el } = window.__links[i], around = [];
        for (let p = el.parentElement, n = 0; p && p.id !== 'content' && n < 5; p = p.parentElement, n++) around.push(p);
        const box = x => { const c = getComputedStyle(x); return [c.backgroundColor, c.borderTopColor, c.borderLeftColor, c.boxShadow, c.filter, c.opacity, c.transform].join('|'); };
        const own = getComputedStyle(el), parts = [el, ...el.querySelectorAll('*')].filter(x => !x.closest('.katex'));
        const line = parts.filter(x => getComputedStyle(x).textDecorationLine.includes('underline'));
        const sides = ['Top', 'Right', 'Bottom', 'Left'].filter(s => parseFloat(own['border' + s + 'Width']) > 0 && own['border' + s + 'Style'] !== 'none');
        return { hover: el.matches(':hover'), color: own.color, box: [...parts, ...around].map(box).join('\n'), underlined: line.length > 0,
          offsets: line.map(x => getComputedStyle(x).textUnderlineOffset), boxed: own.backgroundColor !== 'rgba(0, 0, 0, 0)' || sides.length > 0 };
      }, i);
      for (let i = 0; i < count; i++) {
        await page.mouse.move(1279, 949);
        const { point, kind, plain, lined, text } = await page.evaluate(([i, PLAIN, LINED]) => {
          const { el, kind } = window.__links[i];
          el.scrollIntoView({ block: 'center', behavior: 'instant' });
          const spot = [...el.getClientRects()].flatMap(r => [0.5, 0.25, 0.75].map(f => ({ x: r.x + r.width * f, y: r.y + r.height / 2 })))
            .find(p => { const hit = document.elementFromPoint(p.x, p.y); return hit && el.contains(hit); });
          return { point: spot, kind, plain: el.matches(PLAIN), lined: el.matches(LINED), text: el.textContent.trim().slice(0, 40) };
        }, [i, PLAIN, LINED]);
        if (!point) { missed.push(`${hash} ${kind}`); continue; }
        const before = await look(i);
        await page.mouse.move(point.x, point.y);
        const after = await look(i), says = why => problems.add(`${why}: "${text}" (${kind}) on ${hash}, ${theme}`);
        if (!after.hover) { missed.push(`${hash} ${kind}`); continue; }
        const changed = before.box !== after.box;
        seen.set(kind, plain ? 'plain' : lined ? 'lined' : after.underlined ? 'underline' : changed ? 'box' : 'NOTHING');
        if (plain) { if (after.underlined || before.color === after.color) says('a card\'s name should change color and have no line'); }
        else if (lined) { if (!before.underlined || !after.underlined) says('should always be underlined'); }
        else if (before.underlined) says('underlined before the pointer is on it');
        else if (!after.underlined && !changed) says('nothing happens on hover');
        else if (after.underlined && after.boxed) says('a box should not underline its text');
        if (after.offsets.some(o => o !== '3px')) says('the line should sit 3px under the text, not ' + after.offsets.join(', '));
      }
      if (shots) await page.screenshot({ path: path.join(shots, `links-${theme}-${hash.replace(/\W+/g, '-')}.png`) }).catch(() => {});
    }
    await page.close();
  }
  await browser.close();
  for (const how of ['underline', 'box', 'plain', 'lined', 'NOTHING']) {
    const kinds = [...seen].filter(([, h]) => h === how).map(([k]) => k);
    console.log(`\n${how}: ${kinds.length}\n  ${kinds.join('\n  ')}`);
  }
  if (missed.length) console.log(`\nCould not be reached with the pointer: ${missed.length}\n  ${[...new Set(missed)].join('\n  ')}`);
  console.log(problems.size ? `\nFAIL: ${problems.size}\n  ${[...problems].join('\n  ')}` : `\nOK: ${seen.size} kinds of link follow the rules.`);
  process.exit(problems.size ? 1 : 0);
})();
