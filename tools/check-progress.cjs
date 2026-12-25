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
    const books = 'mq-learn2', earlier = 'mq-learn';   // the textbooks' record, and the first thirteen textbooks' (kept, never written)
    const proof = 'geometry-2/G2.3#pp-trapezoid', answer = 'geometry-2/G2.2#c-basic';
    await page.goto(base + '/#/learn/geometry-2/g2.3/3');
    const field = page.locator('[data-cp-proof="pp-trapezoid"]');
    await field.waitFor();
    await other.goto(base + '/#/learn/geometry-2/g2.2/2');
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
      location.hash = '#/learn/geometry-2/g2.2/2';
    });
    await page.locator('[data-cp-input="c-basic"]').waitFor();
    await input.fill('8');
    await input.press('Enter');
    const saved = (await record(books)).checks;
    assert.equal(saved[proof].a, 'pp-trapezoid');
    assert.equal(saved['geometry-2/G2.3#second-proof'].a, 'second-proof');
    assert.equal(saved[answer].ok, true);
    await page.goto(base + '/#/learn/geometry-2/g2.3/3');
    await page.reload();
    assert.equal(await field.inputValue(), 'pp-trapezoid');
    await other.close();

    // A page counts as visited once it has been open for 20 seconds (js/textbooks.js, VISIT).
    await page.goto(base + '/#/learn/geometry-1/g1.2/2');
    await page.waitForTimeout(1000);
    assert.equal((await record(books)).read['geometry-1/G1.2/2'], undefined);
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('mq-learn2'))?.read['geometry-1/G1.2/2']);
    assert.equal(await record(earlier), null);

    {
      const key = books;
      await page.goto(base + '/#/learn/geometry-2');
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
    await upload({[earlier]:[],theme:'dark'});
    await page.locator('.progress-msg').filter({hasText:'Invalid earlier textbook'}).waitFor();
    await upload({[earlier]:{v:1},[books]:{checks:{x:{a:[]}}}});
    await page.locator('.progress-msg').filter({hasText:'Invalid textbook'}).waitFor();
    assert.deepEqual(await record(earlier), current);
    await upload({[earlier]:{v:1,problems:{p:{notes:'old notes'}}},theme:'light'});
    const choice = page.locator('dialog label').filter({hasText:'earlier textbooks'}).locator('input');
    assert.equal(await choice.isChecked(), false);
    const [download] = await Promise.all([page.waitForEvent('download'), page.click('dialog button[value="ok"]')]);
    assert.deepEqual(JSON.parse(fs.readFileSync(await download.path(),'utf8')).data[earlier], current);
    await page.waitForFunction(() => localStorage.getItem('theme') === 'light');
    assert.deepEqual(await record(earlier), current);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
};
