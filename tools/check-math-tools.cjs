// The interactive tools on the cards (js/math-tools.js, js/geo-interactive.js, js/recurrence-solver.js,
// js/mass-balance.js): every one opens with a result, several give known answers, a bad entry says what is
// needed, and a figure follows a drag.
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

    assert.deepEqual(errors, []);
    console.log(`${all.length} tools open with a result; known answers, bad entries and a drag passed`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
