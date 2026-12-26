// A quiz question and a flashcard with a drawing, everywhere the drawing shows, at a laptop's and a phone's width in both themes:
// nothing is wider than its box or falls off a card. Pictures go to UI_ARTIFACT_DIR when it is set.
//   COMPMATH_URL=http://localhost:8765 node tools/check-study-look.cjs
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const base = process.env.COMPMATH_URL || 'http://localhost:8765', dir = process.env.UI_ARTIFACT_DIR;
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined }), fails = [];
  if (dir) fs.mkdirSync(dir, { recursive: true });
  const jobs = [['wide', 1512, 860], ['phone', 390, 844]].flatMap(size => ['light', 'dark'].map(theme => [...size, theme]));
  await Promise.all(jobs.map(async ([name, width, height, theme]) => {
    const phone = name === 'phone', context = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1.5 });
    await context.addInitScript(t => localStorage.setItem('theme', t), theme);
    const page = await context.newPage(), press = selector => page.click(selector);
    page.on('pageerror', e => fails.push(`${name} ${theme}: ${e.message}`));
    const look = async what => {
      await page.waitForTimeout(450);
      const bad = await page.evaluate(() => {
        const out = document.documentElement.scrollWidth > innerWidth + 1 ? ['the page is wider than the screen'] : [];
        document.querySelectorAll('.qf-side').forEach(side => { if (side.scrollHeight > side.clientHeight + 1) out.push(`a card's side holds ${side.scrollHeight}px in ${side.clientHeight}px: ${side.textContent.slice(0, 40)}`); });
        return out;
      });
      bad.forEach(text => fails.push(`${name} ${theme}, ${what}: ${text}`));
      if (dir) await page.screenshot({ path: path.join(dir, `${what}-${name}-${theme}.png`) });
    };
    const open = async hash => { await page.goto(`${base}/#/learn/${hash}`); await page.waitForSelector('.qf-set'); await press('[data-qf-value=listed]'); };
    await open('cards/triangle-theorems');
    const cards = await page.evaluate(() => MATH_STUDY_SETS.packs.find(p => p.id === 'triangle-theorems').items.length), at = await page.evaluate(() => MATH_STUDY_SETS.packs.find(p => p.id === 'triangle-theorems').items.findIndex(i => i.fig === 'ceva'));
    for (let i = 0; i < at; i++) await press('[data-qf=following]');
    await look('1-pack-page'); await press('[data-qf=flip]'); await look('2-pack-page-back');
    await press('[data-qf=start]');
    for (let i = 0; i < at; i++) { await press('.qf-rate [data-qf]'); await press('[data-qf=got]'); }
    await look('3-card'); await press('.qf-rate [data-qf]'); await look('4-card-back'); await press('[data-qf=again]');
    for (let i = 0; i < cards + 3 && !await page.$('.qf-done'); i++) { await press('.qf-rate [data-qf]'); await press('[data-qf=got]'); }
    await look('5-pack-end');
    const next = async () => { await page.waitForTimeout(400); await page.keyboard.press('Enter'); };
    await open('quiz/famous-shapes');
    await press('[data-qf=start]'); await page.waitForSelector('.qf-play'); await page.goBack(); await page.waitForSelector('.qf-set');
    await page.evaluate(() => document.querySelector('.qf-list .qf-fig').scrollIntoView({ block: 'center' })); await look('6-quiz-page');
    await page.evaluate(() => scrollTo(0, 0)); await page.click('.qf-start .hp-btn'); await page.waitForSelector('.qf-play');
    while (!await page.$('.qf-quiz .qf-fig')) { await press('[data-qf-pick="0"]'); await next(); }
    await look('7-question'); await press('[data-qf-pick="1"]'); await look('8-question-answered'); await next();
    while (!await page.$('.qf-done')) { await press('[data-qf-pick="0"]'); await next(); }
    await look('9-quiz-end');
    await context.close();
  }));
  await browser.close();
  console.log(fails.length ? fails.join('\n') : 'OK - drawings fit on every page of a quiz and a pack');
  process.exit(fails.length ? 1 : 0);
})();
