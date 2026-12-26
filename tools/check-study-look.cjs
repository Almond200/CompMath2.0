// The cards and questions of Learn's packs and quizzes in a real browser, at a laptop's, a short window's and a phone's size:
// every card of every pack has the same size, front and back, holds all of its content, and nothing makes the page wider than
// the screen. Pictures of a card and a question with a drawing go to UI_ARTIFACT_DIR when it is set.
//   COMPMATH_URL=http://localhost:8765 node tools/check-study-look.cjs
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const base = process.env.COMPMATH_URL || 'http://localhost:8765', dir = process.env.UI_ARTIFACT_DIR, fails = [], notes = [];
const SIZES = [['wide', 1512, 860], ['short', 1366, 640], ['phone', 390, 844], ['narrow', 360, 740]];
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  if (dir) fs.mkdirSync(dir, { recursive: true });
  await Promise.all(SIZES.map(async ([name, width, height]) => {
    const phone = width < 600, context = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce' });
    const page = await context.newPage();
    page.on('pageerror', e => fails.push(`${name}: ${e.message}`));
    const open = async hash => { await page.goto(`${base}/#/learn/${hash}`); await page.waitForSelector('.qf-set, .qf-play'); await page.evaluate(() => document.fonts.ready); };
    const shot = async what => { if (dir) await page.screenshot({ path: path.join(dir, `${what}-${name}.png`) }); };
    // What one card holds on each side against the card's height, for all cards of a pack, before it starts and while it runs.
    const cards = run => page.evaluate(async run => {
      const out = [], frame = () => new Promise(done => requestAnimationFrame(done)), press = action => document.querySelector(`[data-qf="${action}"]`).click();
      while (document.querySelector('.qf-card')) {
        await frame();
        const card = document.querySelector('.qf-card'), box = [card.clientWidth, card.clientHeight].join(' x ');
        for (const side of card.querySelectorAll('.qf-side')) {
          const style = getComputedStyle(side), parts = [...side.children], needs = parts.reduce((sum, part) => sum + part.offsetHeight, 0) + parseFloat(style.rowGap) * (parts.length - 1);
          const wide = parts.find(part => part.scrollWidth > side.clientWidth);
          out.push({ box, needs: Math.ceil(needs), room: Math.floor(card.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)), wide: !!wide, text: side.textContent.slice(0, 45) });
        }
        if (run) { press('turn'); press('got'); } else if (document.querySelector('[data-qf="following"]').disabled) break; else press('following');
      }
      if (document.documentElement.scrollWidth > innerWidth + 1) out.push({ box: out[0].box, needs: 0, room: 0, wide: true, text: 'the page' });
      return out;
    }, run);
    await open('quiz/famous-shapes');
    const packs = await page.evaluate(() => MATH_STUDY_SETS.packs.map(pack => pack.id));
    const sizes = [new Set(), new Set()], fullest = [];
    for (const id of packs) for (const run of [0, 1]) {
      await open(`cards/${id}${run ? '/play' : ''}`);
      for (const card of await cards(!!run)) {
        sizes[run].add(card.box);
        if (card.needs) fullest.push([card.needs, card.room, card.text]);
        if (card.needs > card.room) fails.push(`${name}, ${id}: a card's side needs ${card.needs}px and has ${card.room}px: ${card.text}`);
        if (card.wide) fails.push(`${name}, ${id}: too wide: ${card.text}`);
      }
    }
    sizes.forEach((set, run) => { if (set.size !== 1) fails.push(`${name}: cards ${run ? 'while a pack runs' : 'before a pack starts'} have ${set.size} sizes: ${[...set].join(', ')}`); });
    notes.push(`${name}: cards ${[...sizes[0]]} before, ${[...sizes[1]]} while it runs; fullest ${fullest.sort((a, b) => b[0] - b[1] - a[0] + a[1]).slice(0, 4).map(f => f.join(' / ')).join('; ')}`);
    // Every quiz question with a drawing: the question and its four answers fit in the window, before and after the answer.
    const drawn = await page.evaluate(() => MATH_STUDY_SETS.quizzes.filter(quiz => quiz.items.some(item => item.fig)).map(quiz => quiz.id));
    for (const id of drawn) {
      await open(`quiz/${id}/play`);
      const over = await page.evaluate(async () => {
        const out = [], page = document.documentElement;
        while (document.querySelector('.qf-quiz')) {
          const look = when => { if (document.querySelector('.qf-quiz .qf-fig')) out.push([when, page.scrollHeight - innerHeight, page.scrollWidth - innerWidth, document.querySelector('.qf-plain').textContent.slice(0, 40)]); };
          look('asked'); document.querySelector('[data-qf-pick="0"]').click(); look('answered');
          await new Promise(done => setTimeout(done, 360)); document.querySelector('.qf-bar').click();
        }
        return out;
      });
      over.forEach(([when, down, right, text]) => { if (right > 1) fails.push(`${name}, ${id}: the page is ${right}px too wide: ${text}`); if (down > 1) notes.push(`${name}, ${id}, ${when}: scrolls ${down}px: ${text}`); });
    }
    if (dir) {
      await open('cards/triangle-theorems'); await shot('pack');
      await open('quiz/famous-shapes'); await shot('quiz');
    }
    await context.close();
  }));
  await browser.close();
  const github = process.env.GITHUB_ACTIONS;
  notes.forEach(text => console.log(github ? `::notice::${text}` : text));
  fails.slice(0, 40).forEach(text => console.log(github ? `::error::${text}` : text));
  console.log(fails.length ? `${fails.length} problems` : 'OK - every card has one size and holds its content');
  process.exit(fails.length ? 1 : 0);
})();
