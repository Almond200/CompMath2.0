// These pages share disposable storage and never use a student's browser profile.
const assert = require('node:assert/strict');
const fs = require('node:fs');
module.exports = async function checkProgress(browser, base) {
  const context = await browser.newContext();
  try {
    const page = await context.newPage(), other = await context.newPage();
    const errors = [];
    for (const tab of [page, other]) tab.on('pageerror', e => errors.push(e.message));
    const record = key => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
    const preview = 'mq-learn2', live = 'mq-learn';
    const proof = 'geometry-2/G2.3#pp-trapezoid', answer = 'geometry-2/G2.2#c-basic';
    await page.goto(base + '/#/preview/geometry-2/g2.3/3');
    const field = page.locator('[data-cp-proof="pp-trapezoid"]');
    await field.waitFor();
    await other.goto(base + '/#/preview/geometry-2/g2.2/2');
    const input = other.locator('[data-cp-input="c-basic"]');
    await input.waitFor();
    // Two inputs and navigation in one turn, before any debounce timer can fire.
    await field.evaluate(box => {
      const second = box.cloneNode();
      second.dataset.cpProof = 'second-proof';
      box.after(second);
      for (const node of [box, second]) {
        node.value = node.dataset.cpProof;
        node.dispatchEvent(new Event('input', {bubbles:true}));
      }
      location.hash = '#/preview/geometry-2/g2.2/2';
    });
    await page.locator('[data-cp-input="c-basic"]').waitFor();
    await input.fill('8');
    await input.press('Enter');
    const saved = (await record(preview)).checks;
    assert.equal(saved[proof].a, 'pp-trapezoid');
    assert.equal(saved['geometry-2/G2.3#second-proof'].a, 'second-proof');
    assert.equal(saved[answer].ok, true);
    await page.goto(base + '/#/preview/geometry-2/g2.3/3');
    await page.reload();
    assert.equal(await field.inputValue(), 'pp-trapezoid');
    await other.close();

    for (const lesson of ['s5/5','s1/1','s5/5']) {
      await page.goto(base + '/#/learn/amc-geometry/' + lesson);
      const code = lesson.replace('/', '.').toUpperCase();
      await page.waitForFunction(c => JSON.parse(localStorage.getItem('mq-learn'))?.last === c, code);
    }
    assert.deepEqual(Object.keys((await record(live)).read).sort(), ['S1.1','S5.5']);

    for (const [route, key] of [['learn/amc-geometry',live],['preview/geometry-2',preview]]) {
      await page.goto(base + '/#/' + route);
      const button = page.locator('.bk-reset');
      await button.waitFor();
      const before = await record(key);
      await page.evaluate(k => {
        const set = Storage.prototype.setItem;
        Storage.prototype.setItem = function (name, value) {
          if (name === k) throw new Error('Simulated quota error');
          return set.call(this, name, value);
        };
      }, key);
      await button.click();
      await page.click('dialog.app-confirm button[value="ok"]');
      await page.locator('#mq-toast').filter({hasText:'Nothing was reset'}).waitFor();
      await page.reload();
      await button.waitFor();
      assert.deepEqual(await record(key), before);
    }

    await page.goto(base + '/#/settings');
    const search = page.locator('.settings-head .set-find-input').first();
    await search.fill('Density');
    assert.equal(await search.getAttribute('aria-expanded'), 'true');
    assert.equal(await search.getAttribute('aria-activedescendant'), 'setting-option-0');
    await search.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.set), 'density');
    assert.equal(await search.getAttribute('aria-expanded'), 'false');
    const upload = data => page.setInputFiles('.progress-file', {name:'progress.json', mimeType:'application/json',
      buffer:Buffer.from(JSON.stringify({format:'competition-math-reference/progress',version:1,data}))});
    const current = {v:1, problems:{p:{notes:'newer notes'}}};
    await page.evaluate(p => localStorage.setItem('mq-learn', JSON.stringify(p)), current);
    await upload({[live]:[],theme:'dark'});
    await page.locator('.progress-msg').filter({hasText:'Invalid live textbook'}).waitFor();
    await upload({[live]:{v:1},[preview]:{checks:{x:{a:[]}}}});
    await page.locator('.progress-msg').filter({hasText:'Invalid preview textbook'}).waitFor();
    assert.deepEqual(await record(live), current);
    await upload({[live]:{v:1,problems:{p:{notes:'old notes'}}},theme:'light'});
    const choice = page.locator('dialog label').filter({hasText:'Live textbook'}).locator('input');
    assert.equal(await choice.isChecked(), false);
    const [download] = await Promise.all([page.waitForEvent('download'), page.click('dialog button[value="ok"]')]);
    assert.deepEqual(JSON.parse(fs.readFileSync(await download.path(),'utf8')).data[live], current);
    await page.waitForFunction(() => localStorage.getItem('theme') === 'light');
    assert.deepEqual(await record(live), current);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
};
