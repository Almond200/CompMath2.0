// The interactive tools on the cards (js/math-tools.js, js/geo-interactive.js, js/recurrence-solver.js,
// js/mass-balance.js): every one opens with a result, several give known answers, a bad entry says what is
// needed, a figure follows a drag, and ten figures keep a true caption when dragged at random.
//   COMPMATH_URL=http://localhost:8765 node tools/check-math-tools.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.COMPMATH_URL || 'http://localhost:8765';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } }), errors = [];
    page.setDefaultTimeout(20000); page.on('pageerror', e => errors.push(e.message));
    const open = async id => { await page.goto(base + '/#/f/' + id); const t = page.locator('#formula-widget'); await t.locator('> *').first().waitFor(); await t.scrollIntoViewIfNeeded(); return t; };

    // Every tool, on a page of its own making: something is drawn, no error, no number that isn't one.
    await open('crt');
    const all = await page.evaluate(() => Object.entries(window.MATH_WIDGETS).map(([id, tool]) => {
      const host = document.createElement('div'); document.querySelector('.detail').append(host);
      const out = { id };
      try { tool.mount(host); out.empty = !host.children.length; out.asks = !!host.querySelector('.tool-err, .rs-err'); out.bad = (host.innerHTML.match(/.{0,30}\b(NaN|undefined|Infinity)\b.{0,20}/) || [])[0]; }
      catch (e) { out.threw = e.message; }
      host.remove(); return out;
    }));
    assert.ok(all.length >= 110, 'all four files of tools loaded: ' + all.length);
    assert.deepEqual(all.filter(t => t.empty || t.asks || t.bad || t.threw), [], 'every tool opens with a result');
    const cards = await page.evaluate(() => { const ids = new Set(); for (const s of window.MATH_SECTIONS) for (const sub of s.subsections || []) for (const f of sub.formulas || []) ids.add(f.id); return Object.keys(window.MATH_WIDGETS).filter(id => !ids.has(id)); });
    assert.deepEqual(cards, [], 'every tool belongs to a card');

    // Known answers: [card, fields, button, result box, what it says].
    for (const [id, fields, button, box, says] of [
      ['euclidean-algorithm', { '.eu-a': '252', '.eu-b': '198' }, '.eu-go', '.eu-out', /gcd\(252, 198\) = 18/],
      ['crt', { '.cr-a1': '2', '.cr-m1': '3', '.cr-a2': '3', '.cr-m2': '5' }, '.cr-go', '.cr-out', /Smallest non-negative: 8\b/],
      ['crt', { '.cr-a1': '1', '.cr-m1': '4', '.cr-a2': '2', '.cr-m2': '6' }, '.cr-go', '.cr-out', /no solution/],
      ['number-of-divisors', { '.nd-n': '360' }, '.nd-go', '.nd-out', /= 24\b[\s\S]*= 1170\b/],
      ['base-conversion', { '.bc-v': '2024', '.bc-from': '10', '.bc-to': '2' }, '.bc-go', '.bc-out', /11111101000/],
      ['modular-inverse', { '.mi-a': '17', '.mi-m': '43' }, '.mi-go', '.mi-out', /≡ 38 \(mod 43\)/],
      ['quadratic-formula', { '.q-a': '0.1', '.q-b': '0.6', '.q-c': '0.9' }, '.q-go', '.q-out', /= 0 → one \(double\) root: -3\b/],
      ['quadratic-formula', { '.q-a': '0.1', '.q-b': '0.6', '.q-c': '0.899' }, '.q-go', '.q-out', /= 0\.0004 → two real roots/],
      ['quadratic-formula', { '.q-a': '0.1', '.q-b': '0.6', '.q-c': '0.901' }, '.q-go', '.q-out', /= -0\.0004 → no real roots/],
      ['first-order-recurrence', { '.rs-r': '2', '.rs-f': '3', '.rs-n0': '0', '.rs-a0': '1' }, '.rs-go', '.rs-out', /formula matches the recurrence/]
    ]) {
      const tool = await open(id);
      for (const [field, value] of Object.entries(fields)) await tool.locator(field).fill(value);
      await tool.locator(button).click();
      assert.match(await tool.locator(box).innerText(), says, id);
    }
    const divisors = await open('number-of-divisors');
    for (const bad of ['0', '', '1.5']) {
      await divisors.locator('.nd-n').fill(bad); await divisors.locator('.nd-n').press('Enter');
      assert.match(await divisors.locator('.nd-out').innerText(), /Enter an integer from 1/, `"${bad}" is not accepted`);
    }

    // A figure: dragging the point changes the numbers, and the two products stay equal.
    const power = await open('power-of-a-point'), cap = power.locator('.geo-cap'), handle = power.locator('.geo-handle[data-pt="P"]');
    const equal = async () => { const [a, b] = (await cap.locator('b').allInnerTexts()).map(Number); assert.ok(a > 0 && Math.abs(a - b) <= 0.02, `${a} and ${b}`); return b; };
    const before = await equal(), at = await handle.boundingBox();
    await page.mouse.move(at.x + at.width / 2, at.y + at.height / 2); await page.mouse.down();
    await page.mouse.move(at.x + at.width / 2 - 30, at.y + at.height / 2 + 12, { steps: 4 }); await page.mouse.up();
    assert.notEqual(await equal(), before, 'the figure follows the drag');

    // Figures dragged at random: whatever the position, the two sides of what the caption says agree
    // (second technical audit, 2027-01-02: corners dragged past each other made several captions false).
    const wrong = await page.evaluate(() => {
      const near = (a, b) => Math.abs(a - b) <= Math.max(0.06, 0.012 * Math.abs(a)), out = [];
      const TRUE = {
        'ptolemys-theorem': n => near(n[0], n[1]), 'cyclic-opposite-angles': n => near(n[0], 180) && near(n[1], 180),
        'brahmaguptas-formula': (n, t) => near(n[0], +t.match(/shoelace area ([\d.]+)/)[1]), 'picks-theorem': (n, t) => /not a simple/.test(t) || n[2] === n[3],
        'tangent-chord-angle': n => near(n[0], n[1]), 'isogonal-conjugate': n => near(n[0], n[1]) && near(n[2], n[3]), 'butterfly-theorem': n => near(n[0], n[1]),
        'cevas-theorem': n => near(n[0], 1), 'fermat-point': n => n[0] >= n[1] - 0.011,
        // The angle at P, measured from where the four endpoints stand.
        'angle-chord-secant': (n, t, q) => {
          const d = (X, Y) => [Y[0] - X[0], Y[1] - X[1]], x = (u, v) => u[0] * v[1] - u[1] * v[0], ab = d(q.A, q.B), cd = d(q.C, q.D), s = x(d(q.A, q.C), cd) / x(ab, cd);
          const P = [q.A[0] + s * ab[0], q.A[1] + s * ab[1]], u = d(P, q.A), v = d(P, q.C), angle = Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI;
          return /parallel/.test(t) || Math.abs(n.at(-1) - angle) < 0.5;
        }
      };
      let seed = 7; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (const [id, holds] of Object.entries(TRUE)) {
        const host = document.createElement('div'); host.style.width = '600px'; document.querySelector('.detail').append(host); window.MATH_WIDGETS[id].mount(host);
        const svg = host.querySelector('.geo-svg'), says = host.querySelector('.geo-cap'), box = svg.getBoundingClientRect();
        const send = (type, el, x, y) => el.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: 1, bubbles: true }));
        for (let i = 0; i < 80; i++) {
          const dots = [...svg.querySelectorAll('.geo-handle')], dot = dots[Math.floor(random() * dots.length)];
          send('pointerdown', dot, 0, 0); send('pointermove', svg, box.left + random() * box.width, box.top + random() * box.height); send('pointerup', svg, 0, 0);
          const at = Object.fromEntries([...svg.querySelectorAll('.geo-handle')].map(h => [h.dataset.pt, [+h.getAttribute('cx'), +h.getAttribute('cy')]]));
          if (!holds([...says.innerHTML.matchAll(/<b>(-?[\d.]+)/g)].map(m => +m[1]), says.innerHTML, at)) { out.push(id + ': ' + says.innerText); break; }
        }
        host.remove();
      }
      return out;
    });
    assert.deepEqual(wrong, [], 'captions stay true wherever the points are dragged');

    // Paths that stay below a barrier, against a direct count; and expressions read as they are written.
    const paths = await open('reflection-principle');
    for (const [w, h, b, good] of [[6, 4, 1, 90], [10, 6, 6, 8007], [1, 5, 1, 0], [3, 3, 4, 20]]) {
      await paths.locator('.rp-w').fill(String(w)); await paths.locator('.rp-h').fill(String(h)); await paths.locator('.rp-b').fill(String(b)); await paths.locator('.rp-go').click();
      assert.equal(await paths.locator('.rp-cap b').innerText(), String(good), `paths to (${w}, ${h}) below y = x + ${b}`);
    }
    const bars = await open('abs-value-graphing');
    for (const [typed, read] of [['-x^2', 'y = -x^{2}'], ['|2|x|-3|', 'y = \\left|2\\left|x\\right| - 3\\right|'], ['2||x-5|-5|', 'y = 2\\left|\\left|x - 5\\right| - 5\\right|']]) {
      await bars.locator('.av-eq').fill(typed); await bars.locator('.av-go').click();
      while (await bars.locator('.av-next').isEnabled()) await bars.locator('.av-next').click();
      assert.equal(await bars.locator('.av-tex annotation').textContent(), read, typed);
    }

    assert.deepEqual(errors, []);
    console.log(`${all.length} tools open with a result; known answers, bad entries and a drag passed`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
