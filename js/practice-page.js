// Practice: its sets and mocks, the answer box, results, and the study suggestions made from them.
// Moved out of js/app.js, which calls this once while it starts and passes what is shared as `app`.
// A name that changes while the app runs, or is set later in js/app.js, is read as `app.name`.
window.AppPracticePage = function (app) {
  const {
    activity, uiIcon, state, SPACE_SECTIONS, $content, BY_ID, getRoute, toast, searchFormulas, renderMath,
    fitInlineMath, kindOf, resourceList, cardTextLink, inlineStudyLinks, refShort, problemDifficulty, mathHtml,
    escapeAttr, DIFFS, practiceSessions, updatePageTitle
  } = app;
  const plainMath = window.PlainMath.html;

  let practiceFinishConfirm = null;
  function cancelPracticeFinishConfirm() {
    practiceFinishConfirm?.abort();
    practiceFinishConfirm = null;
  }
  const isMock = set => set.kind === 'mock';
  function practiceSetLabel(set) {
    const label = isMock(set) && set.mock.mode === 'generated' ? 'Generated ' + set.mock.family
      : !isMock(set) && set.label === 'Mixed' && !set.cardId ? window.PracticeTopics.mixedLabel : set.label;
    // A progress file held the same set with other answers (js/practice-sessions.js, mergeImported).
    return set.copy ? label + ' (other copy)' : label;
  }
  const practiceProblemNumber = (set, index) => set.mock?.mode === 'paper'
    ? app.PROBLEM_BY_SLUG[set.slugs[index]]?.num ?? index + 1 : index + 1;
  // The official key: LIVE's MAA keys (answer-keys.js), else the other contests' letters (answer-keys-more.js, 2026-11-22).
  const officialKey = practiceSessions.officialKey;
  const hasMockAnswer = p => officialKey(p.slug) != null || !!practiceSessions.exactKey(p.slug);
  // Practice draws from every contest (owner, 2026-11-14). A problem whose statement and answer
  // the app does not keep is read where its page links (the official paper, or the AoPS wiki for
  // the AHSME), and the solver checks their answer against the official solution at review.
  const isVoidedProblem = p => !!practiceSessions.voidReason(p.slug);
  const paperProblem = p => !isVoidedProblem(p) && !hasMockAnswer(p) && !!p.url;
  const externalPracticePrompt = p => !!p.url && (practiceSessions.exactKey(p.slug)?.external ||
    (officialKey(p.slug) != null && !app.hasProblemStatement(p)));
  const practiceEligible = p => (hasMockAnswer(p) || paperProblem(p)) && !isVoidedProblem(p);
  // A problem with an official letter key is multiple choice whatever its contest. The rest go by the
  // contest: some papers have five options, like the AMC (`choice` in js/contest-facts.js), the others
  // take a short answer.
  const multipleChoice = p => { const k = officialKey(p.slug); return k != null ? /^[A-F]$/.test(k) : !practiceSessions.exactKey(p.slug) && window.ContestFacts.contest(p.fam).choice === true; };
  const loadPracticeStatements = problems => Promise.all([...new Set(problems
    .filter(p => !paperProblem(p) && !externalPracticePrompt(p) && !window.MATH_MOCK_EXTRAS?.[p.slug])
    .map(app.statementFile))].map(app.loadStatements));
  const hasPracticePrompt = p => isVoidedProblem(p) || paperProblem(p) || externalPracticePrompt(p) ||
    !!(window.MATH_STATEMENTS?.[p.slug] || window.MATH_MOCK_EXTRAS?.[p.slug]);
  const SELF_CHECK_NOTE = "The app can’t grade a few of them: after you finish, you compare your answer with the solution and mark it right or wrong.";
  // "Only problems in this format" for a generated mock (owner, 2026-11-15): multiple choice for
  // the AMC formats, short answer for the AIME.
  const sameAnswerFormat = (p, family) => multipleChoice(p) === (family !== "AIME");
  // The contests a topic or card set may draw from, kept between visits.
  let practiceOff = (() => { try { return new Set(JSON.parse(localStorage.getItem("mq-practice-off") || "[]")); } catch (e) { return new Set(); } })();
  const practiceFamOn = p => !practiceOff.has(p.fam);
  function practiceFamsHtml() {
    const fams = app.FAMILIES.filter(f => app.PROBLEM_DB.some(p => p.fam === f && practiceEligible(p)));
    const on = fams.filter(f => !practiceOff.has(f)).length;
    const sum = on === fams.length ? "All contests" : on ? `${on} of ${fams.length} contests` : "No contest";
    return `<details class="pr-fams"><summary><span class="pr-fams-label">Contests</span><span class="pr-fams-sum">${sum}</span></summary>
      <p class="pr-fams-note">Choose the contests to draw from. Some problems open in the original paper on another site. ${SELF_CHECK_NOTE}</p>
      <div class="fam-bulk"><button type="button" class="fam-bulk-btn" data-pr-all="on"${on === fams.length ? " disabled" : ""}>Select all</button><button type="button" class="fam-bulk-btn" data-pr-all="off"${on ? "" : " disabled"}>Deselect all</button></div>
      <div class="fam-chips" role="group" aria-label="Contests to draw from">${fams.map(f => `<button type="button" class="fam-chip" data-pr-fam="${escapeAttr(f)}" aria-pressed="${!practiceOff.has(f)}">${app.famDot(f)}${f}</button>`).join("")}</div></details>`;
  }
  // A change in one panel's chooser updates both, keeping each open as it was.
  document.addEventListener("click", e => {
    const one = e.target.closest("[data-pr-fam]"), all = e.target.closest("[data-pr-all]");
    if (!one && !all) return;
    if (one) { const f = one.dataset.prFam; practiceOff.has(f) ? practiceOff.delete(f) : practiceOff.add(f); }
    else practiceOff = all.dataset.prAll === "on" ? new Set() : new Set(app.FAMILIES);
    try { localStorage.setItem("mq-practice-off", JSON.stringify([...practiceOff])); } catch (err) {}
    const focus = one ? `[data-pr-fam="${CSS.escape(one.dataset.prFam)}"]` : `[data-pr-all="${all.dataset.prAll}"]`, inPanel = e.target.closest("#pr-topic, #pr-card")?.id;
    const selector = "#pr-topic .pr-fams, #pr-card .pr-fams";
    const wasOpen = new Set([...document.querySelectorAll(selector)].filter(d => d.open).map(d => d.closest("#pr-topic, #pr-card")?.id));
    document.querySelectorAll(selector).forEach(d => { d.outerHTML = practiceFamsHtml(); });
    document.querySelectorAll(selector).forEach(d => { d.open = wasOpen.has(d.closest("#pr-topic, #pr-card")?.id); });
    const target = document.querySelector(`#${inPanel} ${focus}`);
    (target && !target.disabled ? target : document.querySelector(`#${inPanel} [data-pr-all]:not([disabled])`))?.focus({ preventScroll: true });
    document.dispatchEvent(new Event("practice-fams"));
  });
  function mockPapers() { return app.mockPaperCatalog ||= window.MockContests.papers(app.PROBLEM_DB, hasMockAnswer); }
  function pastPapers() {
    if (app.pastPaperCatalog) return app.pastPaperCatalog;
    const groups = new Map();
    for (const p of app.PROBLEM_DB) {
      if (!practiceEligible(p) && !isVoidedProblem(p)) continue;
      const label = app.paperKey(p);
      if (!groups.has(label)) groups.set(label, {
        label, family: p.fam, year: p.year,
        ...window.MockContests.paperTiming({ family: p.fam, label, year: p.year }),
        words: app.contestSearchWords(label), aliases: app.contestAliasWords(p.fam), problems: []
      });
      groups.get(label).problems.push(p);
    }
    for (const paper of groups.values()) paper.problems.sort((a, b) => a.num - b.num);
    return app.pastPaperCatalog = [...groups.values()].sort((a, b) => b.year - a.year || a.label.localeCompare(b.label, undefined, { numeric: true }));
  }
  function mockTime(ms) { const s=Math.ceil(Math.max(0,ms)/1000); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
  function mockScore(set) { return set.clock ? window.MockContests.score(set, slug=>practiceSessions.result(set,slug)) : null; }
  function mockTimeSummary(set) {
    const used=set.clock.limitMs-practiceSessions.timeLeft(set)-(set.clock.skippedMs || 0);
    return `${set.timedOut ? 'Time limit reached · ' : ''}${mockTime(used)} used of ${mockTime(set.clock.limitMs)}`;
  }
  function startMockClock(set, displayedPair) {
    clearInterval(app.mockClockInterval); app.mockClockInterval=0;
    if(!set.clock||set.status==='finished')return;
    const tick=()=>{
      if(document.hidden||set.status==='paused')return true;
      if(app.topicPracticeSet!==set||!location.hash.startsWith('#/practice/set/'+set.id)){clearInterval(app.mockClockInterval);return false;}
      const now = Date.now();
      practiceSessions.checkpoint(set, now);
      if (set.status === 'finished') {
        clearInterval(app.mockClockInterval);
        savePractice();
        toast('Time is up. Your mock has been graded.');
        renderTopicPracticeSet();
        return false;
      }
      const pair = practiceSessions.pairWindow(set, now);
      if (pair?.start !== displayedPair?.start) {
        renderTopicPracticeSet();
        focusPracticeProblem();
        return false;
      }
      const el=$content.querySelector('.mock-clock-value'), box=$content.querySelector('.mock-clock');
      const left=pair?.remainingMs ?? practiceSessions.timeLeft(set, now);
      if(el)el.textContent=mockTime(left);
      if(box)box.classList.toggle('is-low',left<=(pair ? 1 : 5)*60000);
      return true;
    };
    if (tick()) app.mockClockInterval=setInterval(tick,1000);
  }
  function focusPracticeProblem() {
    const heading = $content.querySelector('.practice-question h3');
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
  function exactAnswerHtml(text, key = {}) {
    if(!text)return '';
    if (key.format === 'text') return escapeAttr(text);
    try { return `<span class="practice-answer-math">$${escapeAttr(practiceSessions.exactTex(text, key.format, key.notation, key.alternatives))}$</span>`; }
    catch (err) { return escapeAttr(text); }
  }
  const PRACTICE_MATH_KEYS = [
    { tex: '+', name: 'Add', open: '+' },
    { tex: '-', name: 'Subtract', open: '-' },
    { tex: '\\times', name: 'Multiply', open: '*' },
    { tex: '\\div', name: 'Divide', open: '/' },
    { tex: '=', name: 'Equals', open: '=' },
    { tex: '\\dfrac{n}{k}', name: 'Fraction', open: '(', close: ')/()', nextArgument: true },
    { tex: '\\sqrt{x}', name: 'Square root', open: 'sqrt(', close: ')' },
    { tex: '\\sqrt[3]{x}', name: 'Cube root', open: 'cbrt(', close: ')' },
    { tex: 'x^n', name: 'Power', open: '^(', close: ')' },
    { tex: 'x_n', name: 'Subscript', open: '_{', close: '}' },
    { tex: '\\pi', name: 'Pi', open: 'pi' },
    { tex: '\\phi', name: 'Phi', open: 'φ' },
    { tex: 'e', name: 'Euler’s number', open: 'e' },
    { tex: 'i', name: 'Imaginary unit', open: 'i' },
    { tex: '!', name: 'Factorial', open: '!' },
    { tex: '\\dbinom{n}{k}', name: 'Binomial coefficient (choose)', open: 'choose(', close: ',)', nextArgument: true },
    { tex: 'F_n', name: 'Fibonacci number', open: 'fib(', close: ')' },
    { tex: '\\ln', name: 'Natural logarithm', open: 'ln(', close: ')' },
    { tex: '\\exp', name: 'Exponential', open: 'exp(', close: ')' },
    { tex: '\\log_n', name: 'Logarithm with a specified base', open: 'log_', close: '()', nextArgument: true },
    { tex: '\\sin', name: 'Sine', open: 'sin(', close: ')' },
    { tex: '\\cos', name: 'Cosine', open: 'cos(', close: ')' },
    { tex: '\\tan', name: 'Tangent', open: 'tan(', close: ')' },
    { tex: '\\arctan', name: 'Inverse tangent', open: 'arctan(', close: ')' },
    { tex: '{}^\\circ', name: 'Degrees', open: '°' },
    { tex: '\\%', name: 'Percent', open: '%' },
    { tex: ':', name: 'Ratio separator', open: ':' },
    { tex: '\\pm', name: 'Plus or minus', open: '±' },
    { tex: ',', name: 'Separate answers', open: ', ' },
    { tex: ';', name: 'Separate answer lists', open: '; ' },
    { tex: '(', name: 'Open parenthesis', open: '(' },
    { tex: ')', name: 'Close parenthesis', open: ')' },
    { tex: '[', name: 'Open square bracket', open: '[' },
    { tex: ']', name: 'Close square bracket', open: ']' },
    { tex: '\\{', name: 'Open brace', open: '{' },
    { tex: '\\}', name: 'Close brace', open: '}' },
    { tex: '<', name: 'Less than', open: '<' },
    { tex: '\\le', name: 'Less than or equal to', open: '≤' },
    { tex: '>', name: 'Greater than', open: '>' },
    { tex: '\\ge', name: 'Greater than or equal to', open: '≥' },
    { tex: '\\infty', name: 'Infinity', open: '∞' },
    { tex: '\\cup', name: 'Union', open: ' U ' },
    { tex: '\\varnothing', name: 'Empty set', open: '∅' }
  ];
  function practiceMathKeysHtml() {
    return `<div class="practice-preview" hidden>
        <span id="practice-preview-label">Preview</span>
        <output class="practice-answer-preview" aria-labelledby="practice-preview-label" for="practice-answer"></output>
      </div>
      <p id="practice-answer-error" role="status"></p>
      <details class="practice-math-keys"><summary>Math keypad</summary>
        <div>${PRACTICE_MATH_KEYS.map((key, i) => `<button class="hp-btn hp-btn-soft" type="button" data-practice-math-key="${i}" aria-label="${escapeAttr(key.name)}"><span aria-hidden="true">${window.katex ? mathHtml('$' + key.tex + '$') : escapeAttr(key.name)}</span></button>`).join('')}</div>
      </details>`;
  }
  // The red line under the answer box, the same in Practice and Arena, for an answer whose form can't
  // be right. It shows at once, or after a pause when the typing may be on its way to a good answer.
  // Leaving the box doesn't hurry it: a line that appears during a press moves the button being pressed.
  // Returns a function to call after each change: whether the answer could be read.
  function watchAnswerForm(input, slug) {
    const line = $content.querySelector('#practice-answer-error');
    let timer, text = '';
    const show = () => {
      clearTimeout(timer);
      if (input.isConnected) line.textContent = text;
    };
    return readable => {
      clearTimeout(timer);
      input.setAttribute('aria-invalid', String(!readable));
      text = readable ? '' : 'This answer isn’t in the right form and can’t be marked correct. ' +
        (practiceSessions.wantsNumberOnly(slug, input.value) ? 'Leave out units, words and variables. ' : '') + 'This value has not been saved.';
      if (!readable && practiceSessions.unfinishedAnswer(slug, input.value)) {
        line.textContent = '';
        timer = setTimeout(show, 700);
      } else show();
    };
  }
  function wirePracticeMathKeys(input, key) {
    const preview = $content.querySelector('.practice-answer-preview');
    const keypad = $content.querySelector('.practice-math-keys');
    if (!preview || !keypad) return;
    function renderPreview() {
      const text = input.value.trim();
      const region = preview.closest('.practice-preview');
      region.hidden = !text;
      preview.textContent = text;
      if (!text || key?.format === 'text') return;
      let tex;
      try { tex = practiceSessions.exactTex(text, key?.format, key?.notation, key?.alternatives); }
      catch (err) { tex = text.replace(/^\$\$(.*)\$\$$|^\$(.*)\$$/, '$1$2'); }
      try {
        window.katex.render(tex, preview, { throwOnError: true, maxExpand: 100 });
        fitInlineMath(region);
      } catch (err) { preview.textContent = text; }
    }
    input.addEventListener('input', renderPreview);
    keypad.addEventListener('mousedown', e => {
      if (e.target.closest('[data-practice-math-key]') && document.activeElement === input) e.preventDefault();
    });
    keypad.addEventListener('click', e => {
      const button = e.target.closest('[data-practice-math-key]');
      if (!button) return;
      const { open, close = '', nextArgument } = PRACTICE_MATH_KEYS[button.dataset.practiceMathKey];
      const start = input.selectionStart, end = input.selectionEnd;
      const selected = input.value.slice(start, end);
      const inserted = open + (close ? selected : '') + close;
      if (input.value.length - (end - start) + inserted.length > input.maxLength) return;
      const caret = start + (selected && nextArgument ? inserted.length - 1 : open.length + (close ? selected.length : 0));
      input.setRangeText(inserted, start, end);
      input.focus({ preventScroll: true });
      input.setSelectionRange(caret, caret);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    renderPreview();
  }
  function mockPracticePanelHtml() {
    return `<section class="sh-section" id="pr-mock">
      <h3>Mock a contest</h3>
      <p class="practice-panel-intro">Take a past paper, or generate a new mock like the recent papers.</p>
      <form id="mock-contest-form"><fieldset aria-label="Mock contest options">
        <div class="rand-btns mock-modes" role="radiogroup" aria-label="Mock type">
          <button type="button" role="radio" aria-checked="true" data-mock-mode="paper">Past paper</button>
          <button type="button" role="radio" aria-checked="false" data-mock-mode="generated">Generate a mock</button>
        </div>
        <div class="mock-format-field" hidden>
          <span class="mock-field-label">Contest format</span>
          <div class="rand-btns" role="radiogroup" aria-label="Mock contest">${Object.keys(window.MockContests.formats).map((f,i)=>`<button type="button" role="radio" aria-checked="${i===0}" data-mock-family="${f}">${f}</button>`).join('')}</div>
        </div>
        <div class="mock-source-field" hidden></div>
        <label class="mock-same-format" hidden><input type="checkbox" id="mock-same-format"> <span id="mock-same-format-text">Only multiple-choice problems, like the AMC</span></label>
        <div class="mock-paper-field">
          <label for="mock-paper-name">Past paper</label>
          <div class="mock-paper-search"><input id="mock-paper-name" class="set-find-input" type="search" placeholder="Find a contest, year or round" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="mock-paper-options">
          <div id="mock-paper-options" class="set-find-list" role="listbox" aria-label="Past papers" hidden></div></div>
        </div>
        <label class="mock-check" data-mock-check="trig" hidden><input type="checkbox" id="mock-no-trig"> <span>No trigonometry</span></label>
        <label class="mock-check" data-mock-check="calc" hidden><input type="checkbox" id="mock-no-calc"> <span>No calculus</span></label>
        <label class="mock-check" data-mock-check="statements" hidden><input type="checkbox" id="mock-statements"> <span>Only problems shown in the app</span></label>
        <div class="mock-advanced-field" hidden></div>
        <p class="mock-generation-info" hidden></p>
        <p id="mock-contest-info" class="prob-note"></p><p id="mock-contest-status" role="status"></p>
        <button type="submit" class="hp-btn">Start mock</button>
      </fieldset></form>
    </section>`;
  }
  function wireMockPractice(root) {
    const form=root.querySelector('#mock-contest-form');if(!form)return;
    const input=form.querySelector('#mock-paper-name'), options=form.querySelector('#mock-paper-options');
    const status=form.querySelector('#mock-contest-status'), submit=form.querySelector('[type="submit"]'), info=form.querySelector('#mock-contest-info');
    const modelCatalog=mockPapers(), catalog=pastPapers();
    const papersByLabel=new Map(catalog.map(p=>[p.label.toLowerCase(),p]));
    const selectedPaper=()=>papersByLabel.get(input.value.trim().toLowerCase());
    let family='AMC 8',mode='paper',busy=false,choices=[];
    let sourceOff;try{sourceOff=new Set(JSON.parse(localStorage.getItem('mq-mock-sources-off')||'[]'));}catch(e){sourceOff=new Set();}
    const sourceBox=form.querySelector('.mock-source-field'), sameBox=form.querySelector('#mock-same-format'), advBox=form.querySelector('.mock-advanced-field');
    const trigBox=form.querySelector('#mock-no-trig'), calcBox=form.querySelector('#mock-no-calc'), stmtBox=form.querySelector('#mock-statements');
    try{sameBox.checked=localStorage.getItem('mq-mock-same-format')==='1';}catch(e){}
    // Settings under the format buttons (owner, 2026-11-21): no trigonometry (AMC 8 and 10), no calculus, and a closed
    // "More settings" panel: contest and subject variety, and difficulty. "Only problems shown in the app"
    // sits with the other checkboxes (owner, 2026-11-22); it is still saved as adv.statementsOnly. The three boxes show
    // and count only with Contests you choose (owner, 2026-12-26): the AMC and AIME have no calculus, all their
    // statements are in the app, and their trigonometry belongs to them. A saved tick waits until then.
    const ADV_DEFAULT={contestVariety:'any',subjectVariety:'any',statementsOnly:false,difficulty:0};
    let adv={...ADV_DEFAULT};
    // Where a generated mock's problems come from: the contest's own papers ('own', the default since 2026-12-26) or the
    // contests the student chose ('chosen'). A choice of contests saved before that date stands.
    let sourceMode=sourceOff.size?'chosen':'own',openSources=false;
    try{const saved=JSON.parse(localStorage.getItem('mq-mock-options')||'{}');adv={...ADV_DEFAULT,...saved.adv};trigBox.checked=!!saved.noTrig;calcBox.checked=!!saved.noCalc;if(saved.sources==='own'||saved.sources==='chosen')sourceMode=saved.sources;}catch(e){}
    stmtBox.checked=!!adv.statementsOnly;
    const saveOptions=()=>{try{localStorage.setItem('mq-mock-options',JSON.stringify({adv,noTrig:trigBox.checked,noCalc:calcBox.checked,sources:sourceMode}));}catch(e){}};
    const trigApplies=()=>family==='AMC 8'||family==='AMC 10';
    const isTrig=p=>p.tree.some(id=>/^(alg\.trig|geo\.tri\.trig)(\.|$)/.test(id));
    const isCalc=p=>p.offtree==='calculus';
    const inApp=p=>!externalPracticePrompt(p)&&(!paperProblem(p)||!!app.archiveStatement(p));
    const areaOf=p=>p.tree[0]?p.tree[0].split('.')[0]:(p.offtree||'other');
    const DIFFICULTY_STEPS=[['Easier',-300],['Recent papers',0],['Harder',300]];
    const own=()=>sourceMode==='own';
    const contestVariety=()=>own()?'any':adv.contestVariety;   // one contest has no variety to balance
    const advChanged=()=>(contestVariety()!==ADV_DEFAULT.contestVariety)+(adv.subjectVariety!==ADV_DEFAULT.subjectVariety)+(adv.difficulty!==ADV_DEFAULT.difficulty);
    // Problems the student hasn't tried go first. In a mock from the contest's own papers, papers under its old name
    // (AHSME, AJHSME) come after that, and problems tried before come last.
    const rankOf=worked=>p=>{const tried=worked.has(p.identity);return !own()?Number(tried):tried?2:window.ContestFacts.oldNames([p.ref]).length?1:0;};
    const genOptions=worked=>({difficultyShift:adv.difficulty,contestVariety:contestVariety(),subjectVariety:adv.subjectVariety,areaOf,rank:rankOf(worked)});
    // The problems a generated mock may use: eligible, and in the chosen format's answer style when asked.
    const mockEligible=p=>practiceEligible(p)&&(!(sameBox.checked||own())||sameAnswerFormat(p,family))&&(own()||!(trigBox.checked&&trigApplies()&&isTrig(p))&&!(calcBox.checked&&isCalc(p))&&(!adv.statementsOnly||inApp(p)));
    // Each of the four contests has hundreds of older problems of its own, so its papers alone always fill a mock.
    const mockSources=()=>own()?[family]:app.FAMILIES.filter(f=>!sourceOff.has(f));
    const menu=window.SuggestList(input,options,{suggest,choose:(row,i)=>{input.value=choices[i].label;update();input.focus();menu.close();}});
    function suggest(){
      const q=input.value.trim().toLowerCase();
      if(!q){choices=[];menu.show('');return;}
      const words=app.contestSearchWords(q);
      const ranked=partial=>{
        const score=app.contestWordScorer(words,partial);
        return catalog.map(p=>({p,rank:score(p.words,p.aliases)})).filter(x=>Number.isFinite(x.rank));
      };
      const exact=selectedPaper();
      let found=exact?[]:ranked(false);
      if(!exact&&!found.length)found=ranked(true);   // a year or number still being typed: "mmaths 202"
      choices=exact?[exact]:found.sort((a,b)=>a.rank-b.rank).slice(0,8).map(x=>x.p);
      menu.show(choices.length?choices.map((g,i)=>`<button type="button" class="set-find-opt" id="mock-paper-${i}" role="option" aria-selected="false">${escapeAttr(g.label)}</button>`).join(''):'<div class="set-find-empty">No contest matches.</div>');
    }
    function update(clearStatus=true){
      const f=window.MockContests.formats[family],paper=selectedPaper();
      const model=mode==='generated'?window.MockContests.curve(modelCatalog,family,isVoidedProblem):null;
      form.querySelector('.mock-paper-field').hidden=mode!=='paper';form.querySelector('.mock-generation-info').hidden=mode!=='generated';sourceBox.hidden=mode!=='generated';
      form.querySelector('.mock-format-field').hidden=mode!=='generated';
      form.querySelector('.mock-same-format').hidden=mode!=='generated'||own();
      form.querySelector('[data-mock-check="trig"]').hidden=mode!=='generated'||own()||!trigApplies();form.querySelector('[data-mock-check="calc"]').hidden=mode!=='generated'||own();form.querySelector('[data-mock-check="statements"]').hidden=mode!=='generated'||own();advBox.hidden=mode!=='generated';
      form.querySelector('#mock-same-format-text').textContent=family==='AIME'?'Only typed-answer problems, like the AIME':'Only multiple-choice problems, like the AMC';
      const selfChecks=paper?.problems.filter(paperProblem).length;
      const pairs=paper?.minutesPerPair ? ' · '+paper.minutesPerPair+' minutes per pair' : '';
      info.textContent=mode==='paper'
        ? paper ? `${paper.problems.length} problems · ${paper.minutes ? paper.minutes+' minutes' : 'Untimed'}${pairs}${selfChecks ? ' · '+selfChecks+' you check yourself' : ''}` : ''
        : `${f.count} problems · ${f.minutes} minutes · ${adv.difficulty<0?'Easier than':adv.difficulty>0?'Harder than':'About as hard as'} the ${model.startYear}–${model.endYear} papers`;
      info.hidden=!info.textContent;
      let pool=[];
      if(model){
        const available=window.MockContests.sourcePool(app.PROBLEM_DB,model,mockEligible,isVoidedProblem);
        const fams=app.FAMILIES.filter(f=>available.some(p=>p.fam===f)),on=fams.filter(f=>!sourceOff.has(f)).length;
        const open=openSources||sourceBox.querySelector('details')?.open;openSources=false;
        const choice=(value,text)=>`<button type="button" role="radio" aria-checked="${sourceMode===value}" data-mock-sources="${value}">${text}</button>`;
        sourceBox.innerHTML=`<span class="mock-field-label" id="mock-sources-label">Problems from</span>
          <div class="rand-btns" role="radiogroup" aria-labelledby="mock-sources-label">${choice('own',family+' only')}${choice('chosen','Contests you choose')}</div>
          ${own()?'':`<details class="pr-fams"${open?' open':''}><summary><span class="pr-fams-label">Contests</span><span class="pr-fams-sum">${on===fams.length?'All contests':on?`${on} of ${fams.length} contests`:'No contests'}</span></summary>
          <div class="fam-bulk"><button type="button" class="fam-bulk-btn" data-mock-source-all="on"${on===fams.length?' disabled':''}>Select all</button><button type="button" class="fam-bulk-btn" data-mock-source-all="off"${on?'':' disabled'}>Deselect all</button></div>
          <div class="fam-chips" role="group" aria-label="Contests to draw from">${fams.map(f=>`<button type="button" class="fam-chip" data-mock-source="${escapeAttr(f)}" aria-pressed="${!sourceOff.has(f)}">${app.famDot(f)}${f}</button>`).join('')}</div></details>`}`;
        const sources=mockSources(),oldName=window.ContestFacts.contest(family).was;
        pool=window.MockContests.sourcePool(app.PROBLEM_DB,model,mockEligible,isVoidedProblem,sources);
        form.querySelector('.mock-generation-info').textContent=own()
          ? `The problems come from older ${family} papers${oldName?` (called ${oldName[0]} until ${oldName[1]})`:''}, starting with ones you haven’t tried in this app. The ${model.startYear}–${model.endYear} papers are left out, so you can still take those as mocks.`
          : `The problems come from the contests you choose, starting with ones you haven’t tried in this app, and keep their own kind of answer. ${SELF_CHECK_NOTE}`;
      }
      if(mode==='generated'){
        const openAdv=advBox.querySelector('details')?.open, n=advChanged();
        const seg=(key,label,values)=>`<div class="mock-adv-row"><span class="mock-adv-label" id="mock-adv-${key}">${label}</span><div class="rand-btns" role="radiogroup" aria-labelledby="mock-adv-${key}">${values.map(([text,v])=>`<button type="button" role="radio" aria-checked="${adv[key]===v}" data-mock-adv="${key}" data-value="${v}">${text}</button>`).join('')}</div></div>`;
        advBox.innerHTML=`<details class="pr-fams"${openAdv?' open':''}><summary><span class="pr-fams-label">More settings</span><span class="pr-fams-sum">${n?n+' changed':'Default'}</span></summary>
          <div class="mock-adv-body">${own()?'':seg('contestVariety','Contest variety',[['Any mix','any'],['Balanced','balanced']])}${seg('subjectVariety','Subject variety',[['Any mix','any'],['Balanced','balanced']])}
          <p class="mock-adv-note">Balanced mixes ${own()?'the subjects, so that no one subject':'contests or subjects, so that no single one'} fills more than 40% of the mock where possible.</p>
          ${seg('difficulty','Difficulty',DIFFICULTY_STEPS.map(([t,v])=>[t,v]))}</div></details>`;
      }
      submit.textContent=mode==='paper'?'Start mock':'Generate mock';submit.disabled=busy||(mode==='paper'?!paper:pool.length<f.count);
      if(!busy&&clearStatus){
        status.textContent=mode!=='generated'?'':`${pool.length.toLocaleString("en-US")} ${own()?family+' ':''}problems to choose from.${pool.length<f.count?` Choose more contests to reach ${f.count} problems.`:''}`;
        if(model&&pool.length>=f.count&&model.targets.some(t=>!pool.some(p=>Math.abs(p.elo-t-(Number(adv.difficulty)||0))<=350)))status.textContent+=` Some of the ${f.count} have no problem of the right difficulty, so the closest one is used.`;
      }
    }
    advBox.addEventListener('click',e=>{
      const b=e.target.closest('[data-mock-adv]');if(!b)return;
      adv[b.dataset.mockAdv]=b.dataset.mockAdv==='difficulty'?Number(b.dataset.value):b.dataset.value;saveOptions();update();
      advBox.querySelector(`[data-mock-adv="${b.dataset.mockAdv}"][data-value="${b.dataset.value}"]`)?.focus({preventScroll:true});
    });
    stmtBox.addEventListener('change',()=>{adv.statementsOnly=stmtBox.checked;saveOptions();update();});
    [trigBox,calcBox].forEach(b=>b.addEventListener('change',()=>{saveOptions();update();}));
    sourceBox.addEventListener('click',e=>{
      const b=e.target.closest('[data-mock-sources]');if(!b||b.dataset.mockSources===sourceMode)return;
      sourceMode=b.dataset.mockSources;openSources=!own();saveOptions();update();
      sourceBox.querySelector(`[data-mock-sources="${sourceMode}"]`)?.focus({preventScroll:true});
    });
    form.addEventListener('click',e=>{
      const one=e.target.closest('[data-mock-source]'),all=e.target.closest('[data-mock-source-all]');if(!one&&!all)return;
      if(one){const f=one.dataset.mockSource;sourceOff.has(f)?sourceOff.delete(f):sourceOff.add(f);}
      else sourceOff=all.dataset.mockSourceAll==='on'?new Set():new Set(app.FAMILIES);
      try{localStorage.setItem('mq-mock-sources-off',JSON.stringify([...sourceOff]));}catch(e){}
      const selector=one?`[data-mock-source="${CSS.escape(one.dataset.mockSource)}"]`:`[data-mock-source-all="${all.dataset.mockSourceAll}"]`;
      update();sourceBox.querySelector(selector)?.focus({preventScroll:true});
    });
    function setFamily(f){family=f;form.querySelectorAll('[data-mock-family]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.mockFamily===f)));update();}
    form.querySelectorAll('[data-mock-family]').forEach(b=>b.addEventListener('click',()=>setFamily(b.dataset.mockFamily)));
    sameBox.addEventListener('change',()=>{try{localStorage.setItem('mq-mock-same-format',sameBox.checked?'1':'0');}catch(e){}update();});
    form.querySelectorAll('[data-mock-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mockMode;form.querySelectorAll('[data-mock-mode]').forEach(x=>x.setAttribute('aria-checked',String(x===b)));menu.close();update();}));
    input.addEventListener('focus',suggest);input.addEventListener('input',()=>{update();suggest();});
    input.addEventListener('keydown',menu.keys);menu.pointer();
    menu.closeOnLeave(form,'.mock-paper-search');
    form.addEventListener('submit',async e=>{
      e.preventDefault();if(busy)return;
      const paper=selectedPaper();if(mode==='paper'&&!paper)return;
      busy=true;form.querySelector('fieldset').disabled=true;status.textContent='Loading mock problems...';
      try{
        const sources=mode==='paper'?null:mockSources();
        const plan=mode==='paper'?{problems:paper.problems}:window.MockContests.generate(app.PROBLEM_DB,modelCatalog,family,mockEligible,isVoidedProblem,Math.random,sources,genOptions(await workedProblems()));
        await loadPracticeStatements(plan.problems);
        if(!form.isConnected)return;
        if(plan.problems.some(p=>!hasPracticePrompt(p)))throw Error('Some statements could not be loaded. Try again.');
        const label=mode==='paper'?paper.label:'Generated '+family;
        const mock=mode==='paper'
          ? {mode,family:paper.family,durationMs:paper.minutes ? paper.minutes*60000 : null}
          : {mode,family,durationMs:window.MockContests.formats[family].minutes*60000};
        if (mode === 'paper' && paper.minutesPerPair) mock.pairDurationMs = paper.minutesPerPair * 60000;
        if(plan.model){mock.modelStartYear=plan.model.startYear;mock.modelEndYear=plan.model.endYear;mock.targets=plan.model.targets;mock.sources=sources;mock.usedSources=plan.sources;mock.hmmtException=true;if(sameBox.checked||own())mock.sameFormat=true;mock.options={...adv,noTrig:!own()&&trigBox.checked&&trigApplies(),noCalc:!own()&&calcBox.checked,statementsOnly:!own()&&adv.statementsOnly,contestVariety:contestVariety()};}
        app.topicPracticeSet=practiceSessions.createMock(label,plan.problems.map(p=>p.slug),mock);markPaperProblems(app.topicPracticeSet,plan.problems);savePractice();location.hash='#/practice/set/'+app.topicPracticeSet.id;
      }catch(err){status.textContent=err.message;}finally{busy=false;form.querySelector('fieldset').disabled=false;update(false);}
    });
    const wanted = getRoute().mockPreset;
    const preset = wanted && papersByLabel.get(wanted.toLowerCase());
    if (preset) {
      if (window.MockContests.formats[preset.family]) setFamily(preset.family);
      input.value = preset.label; update();
      setTimeout(() => { if (submit.isConnected) submit.focus({ preventScroll: true }); }, 0);
    } else setFamily(family);
  }
  function schedulePracticeSave() { clearTimeout(app.practiceSaveTimer); app.practiceSaveTimer = setTimeout(savePractice, 120); }
  function savePractice() {
    clearTimeout(app.practiceSaveTimer);
    if (!app.topicPracticeSet) return;
    practiceSessions.checkpoint(app.topicPracticeSet);
    try { if (practiceSessions.save(localStorage, app.topicPracticeSet)) showPulledPractice(); app.practiceSaveFailed = false; }
    catch (err) { app.practiceSaveFailed = app.topicPracticeSet.id; }
    showSaveStatus();
  }
  // The line on the set, its results and its review while the last save of this set has failed.
  function showSaveStatus() {
    const status = $content.querySelector('#practice-save-status'), set = app.topicPracticeSet;
    if (!status || !set) return;
    const failed = app.practiceSaveFailed === set.id;
    if (failed === !!status.firstChild) return;
    status.innerHTML = failed ? `This ${set.status === 'finished' ? 'result' : 'set'} is not saved: this browser’s storage is full or blocked. Keep this tab open until it is saved. <button type="button" class="hp-btn hp-btn-soft">Save again</button>` : '';
    status.querySelector('button')?.addEventListener('click', () => {
      savePractice();
      toast(app.practiceSaveFailed ? 'It still could not be saved.' : 'Saved.');
    });
  }
  function pausePractice() {
    if (!app.topicPracticeSet) return;
    practiceSessions.pause(app.topicPracticeSet);
    savePractice();
  }
  const onPracticeSet = () => !!app.topicPracticeSet && location.hash.startsWith('#/practice/set/');
  // Another tab worked on, or finished, the set this tab holds: take that in and show it.
  function showPulledPractice() { setTimeout(() => { if (onPracticeSet() && !document.hidden) renderTopicPracticeSet(); }, 0); }
  function pullPractice() {
    try { if (app.topicPracticeSet && practiceSessions.sync(localStorage, app.topicPracticeSet)) showPulledPractice(); } catch (err) {}
  }
  // Leaving the set's page has saved it already, so a tab that has moved on writes nothing when it closes.
  window.addEventListener('pagehide', () => { if (onPracticeSet()) pausePractice(); });
  document.addEventListener('visibilitychange', () => {
    if (!onPracticeSet()) return;
    if (!document.hidden) pullPractice();
    if (document.hidden) pausePractice();
    else if (app.topicPracticeSet.status !== 'finished') {
      practiceSessions.resume(app.topicPracticeSet);
      savePractice();startMockClock(app.topicPracticeSet);
    }
  });
  function practiceAnswerableSlugs(set) {
    return set.slugs.filter(slug => !practiceSessions.voidReason(slug));
  }
  // An answer that has no verdict yet: it is neither right nor wrong in a score.
  const isPending = result => result === 'Check yourself' || result === 'Answer unavailable';
  const pendingLabel = counts => counts['Answer unavailable'] ? 'Awaiting grading' : 'Awaiting self-check';
  function practiceCorrectFraction(correct, total) {
    return total ? `${correct}/${total}` : '—';
  }
  function pastPracticeHtml() {
    let sets;
    try { sets = practiceSessions.read(localStorage).sort((a,b) => b.updated - a.updated); }
    catch (err) {
      return SPACE_SECTIONS.practice.slice(-2).map(([id, title]) =>
        `<section class="sh-section" id="${id}"><h3>${title}</h3><p>Saved sets could not be read in this browser.</p></section>`).join('');
    }
    const group = (finished, title) => {
      const items = sets.filter(s => (s.status === 'finished') === finished);
      if (!items.length) return `<p class="prob-note">${finished ? 'No finished sets yet.' : 'No unfinished sets.'}</p>`;
      const listId = 'practice-history-' + (finished ? 'completed' : 'unfinished');
      const rows = items.map(s => {
        const score = finished ? mockScore(s) : null;
        const total = s.slugs.length;
        const answerable = practiceAnswerableSlugs(s);
        const results = finished ? answerable.map(id => practiceSessions.result(s, id)) : [];
        const pending = results.filter(isPending).length, correct = results.filter(result => result === 'Correct').length;
        const status = score ? `${score.points}/${score.max} points${pending ? ' so far' : ''}` : finished
          ? pending ? `${correct} correct, ${pending} to check` : `${practiceCorrectFraction(correct, answerable.length)} correct`
          : `${answerable.filter(id => s.answers[id]).length}/${answerable.length} answered${s.clock ? ` <span>${mockTime(practiceSessions.timeLeft(s))} left</span>` : ''}`;
        const kind = isMock(s) ? s.mock.mode === 'paper' ? 'Past paper' : 'Mock' : 'Practice';
        // The kind and the date stand at the two ends of one line, and so do the progress and the clock,
        // so no separator is left at a line's end. The boxes' styles: css/styles.css, "Saved sets".
        return `<a class="pl-item" href="#/practice/set/${encodeURIComponent(s.id)}"><span class="practice-history-name">${escapeAttr(practiceSetLabel(s))}</span> <small class="practice-history-meta">${kind} · ${total} problem${total === 1 ? '' : 's'} <bdi>${new Date(s.created).toLocaleDateString()}</bdi></small> <span class="pl-n">${status}</span></a>`;
      }).join('');
      return `<div class="pl-list practice-history-list" id="${listId}">${rows}</div><button type="button" class="show-more-btn practice-history-more" aria-controls="${listId}" aria-expanded="false" hidden>Show all</button>`;
    };
    return `<section class="sh-section" id="resume-practice-sets"><h3>Resume a set</h3>${group(false)}</section><section class="sh-section" id="past-practice-sets"><h3>Finished sets</h3>${group(true)}</section>`;
  }
  let practiceHistoryObserver;
  function wirePracticeHistory(root) {
    practiceHistoryObserver?.disconnect();
    const lists = [...root.querySelectorAll('.practice-history-list')];
    if (!lists.length) return;
    const update = () => {
      if (!lists[0].isConnected) { practiceHistoryObserver?.disconnect(); return; }
      lists.forEach(list => {
        const button = list.nextElementSibling;
        const columns = getComputedStyle(list).gridTemplateColumns.split(' ').filter(Boolean).length;
        const limit = Math.max(1, columns) * 2;
        const expanded = button.getAttribute('aria-expanded') === 'true';
        [...list.children].forEach((item, i) => { item.hidden = !expanded && i >= limit; });
        button.hidden = list.children.length <= limit;
        const more = list.children.length - limit;
        button.textContent = expanded ? 'Show fewer' : `Show ${more} more set${more === 1 ? '' : 's'}`;
      });
    };
    lists.forEach(list => list.nextElementSibling.addEventListener('click', e => {
      const button = e.currentTarget;
      button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
      update();
    }));
    practiceHistoryObserver = new ResizeObserver(update);
    lists.forEach(list => practiceHistoryObserver.observe(list));
    update();
  }
  const MISTAKE_REASONS = {
    concept: ["Missing concept", "I didn’t know a concept, formula, or theorem I needed."],
    starting: ["Had no clue where to start", "I couldn’t think of a first step to try."],
    recognition: ["Choosing a strategy", "I understood the concepts but couldn’t choose an approach or put the steps together."],
    carelessness: ["Careless mistake", "I misread the problem, missed a condition, or made a calculation or logic slip."],
    timing: ["Ran out of time", "I had a workable approach and could likely have solved it with more time."],
    unsure: ["Something else or not sure", "None of these fits, or I haven’t found where I got stuck."]
  };
  // Which results feed Arena's study recommendations: always Arena's own; Practice results only
  // when the learner opts in for that kind of set (Settings, Practice; off by default).
  const practiceFeedsArena = set => !!set && (isMock(set) ? state.mockStudy === "on" : state.setStudy === "on");
  // Study recommendations weigh each card a missed problem cites by how much the miss says about it
  // (js/arena.js, setCardWeight). Main cards count fully, and supporting cards count at
  // most half when the problem has explicit main cards. Outside a card's home topic,
  // weight falls with citation count after 40 cites, to a floor of 0.2.
  let CARD_CITATIONS = null;
  function studyCardWeight(id, p) {
    if (!p || p.mainCards.includes(id) || p.alternateMainCards.includes(id)) return 1;
    const maxWeight = p.mainCards.length || p.alternateMainCards.length ? 0.5 : 1;
    const home = window.MATH_TOPIC_HOMES?.[id];
    if (home && (p.tree || []).some(t => app.topicPath(t).some(node => node.id === home))) return maxWeight;
    if (!CARD_CITATIONS || CARD_CITATIONS.size === 0) {
      CARD_CITATIONS = new Map();
      for (const q of app.PROBLEM_DB) for (const c of new Set([...q.cards, ...q.alternateCards])) CARD_CITATIONS.set(c, (CARD_CITATIONS.get(c) || 0) + 1);
    }
    const uses = CARD_CITATIONS.get(id) || 1;
    return Math.max(0.2, Math.min(maxWeight, Math.sqrt(40 / uses)));
  }
  window.Arena.setCardWeight(studyCardWeight);
  function studyEventIncluded(event) {
    if (event.source === "arena") return !!(event.session && event.reviewNumber);
    if (event.source !== "practice" || !event.session || !event.reviewNumber) return false;
    return event.setKind === "mock" ? state.mockStudy === "on" : state.setStudy === "on";
  }
  const studyReviewHash = event => event.source === "practice"
    ? "#/practice/set/" + encodeURIComponent(event.session) + "/review/" + event.reviewNumber
    : "#/arena/review/" + encodeURIComponent(event.session) + "/" + event.reviewNumber;
  function mistakeReviewHtml(eligible, {solvedOnRetry = false, fromPractice = false, practiceSet = null} = {}) {
    if (!eligible) return "";
    const reasons = activity.mistakeReasons(Object.keys(MISTAKE_REASONS), solvedOnRetry);
    const feedsArena = fromPractice && practiceFeedsArena(practiceSet);
    const recommendation = !fromPractice
      ? "Choose any reasons that fit to improve your study recommendations. Only your rated results affect your Elo."
      : feedsArena
        ? `Choose any reasons that fit. Your selections personalize recommendations for this Practice set and also Arena’s study recommendations, because ${isMock(practiceSet) ? "Mock contests" : "Practice sets"} in Arena recommendations is turned on in Settings. You can turn it off there at any time.`
        : "Choose any reasons that fit. Your selections only personalize recommendations for this Practice set and don’t affect Arena.";
    return `<details class="review-mistake"><summary>Mark your mistake <span data-mistake-selection>Optional</span></summary>
      <p>${solvedOnRetry ? "Think about what went wrong on your first try. " : ""}${recommendation} Select a reason again to clear it.</p>
      <div class="review-mistake-options" role="group" aria-label="Mistake reasons">
        ${reasons.map(id => {
          const [label, detail] = MISTAKE_REASONS[id];
          return `<button type="button" data-mistake-reason="${id}" aria-pressed="false" aria-disabled="true">
            <strong>${label}</strong><span>${detail}</span></button>`;
        }).join("")}
      </div>
      <button type="button" class="review-mistake-clear" hidden>Deselect all</button>
      <p class="review-mistake-status" role="status"></p></details>`;
  }
  function studyTypeFilterHtml() {
    return `<select class="study-filter" data-study-type aria-label="Recommendation type">
      <option value="all">All resources</option><option value="topic">Topics</option><option value="card">Cards</option><option value="activity">Activities</option></select>`;
  }
  // The top of Next steps: the key idea, whether or not a mistake is marked (owner, 2026-12-31), and a place
  // for the recommendations that follow from the marked mistakes. Empty for a problem with no follow-up.
  function guidanceHtml(slug) {
    const guide = activity.guidanceFor(slug);
    if (!guide) return "";
    return (guide.insight ? `<div class="review-resource-group"><h5>Key idea</h5><p>${plainMath(guide.insight)}</p></div>` : "") +
      '<div data-review-guidance hidden></div>';
  }
  function nextStepsHtml(p) {
    const cards = [...new Set([...p.mainCards, ...p.cards, ...p.alternateCards])].filter(id => BY_ID[id]);
    const paths = p.tree.map(id => [...app.topicPath(id)].reverse());
    const lessons = cards.map(id => app.lessonForCard(id, app.problemVolume(p))).filter(Boolean);
    if (!lessons.length) {
      for (const node of paths[0] || []) {
        const section = app.lessonForTopic(node.id, app.problemVolume(p));
        if (section) { lessons.push(section); break; }
      }
    }
    const relatedTopics = p.tree.map(id => app.topicPracticeLink(id, "Topic: ")).filter(Boolean);
    const relatedCards = cards.map(id => app.cardPracticeLink(id, `Card: ${BY_ID[id].formula.name}`, "Topic: ")).filter(Boolean);
    const similar = Number.isFinite(p.elo) && paths.flat().find(node =>
      app.topicProblems(node.id).some(other => Number.isFinite(other.elo) && practiceEligible(other) && other.identity !== p.identity));
    const timing = similar && `<a href="#/practice/topic/${similar.id}?similar=${p.slug}">Set up one practice problem at a similar Elo</a>`;
    const practice = [...new Set([...relatedTopics, ...relatedCards])].slice(0, 3);
    if (timing) practice.push(timing);
    const sections = [
      ["Cards to study", cards.map(cardTextLink)],
      ["Textbook sections to review", [...new Set(lessons.map(app.studyLessonLink))].slice(0, 3)],
      ["Additional practice", practice]
    ].filter(([, links]) => links.length);
    const guidance = guidanceHtml(p.slug);
    if (!sections.length && !guidance) return "";
    return `<div class="review-next chain-study"><h4 class="chain-study-h">Next steps</h4>
      ${guidance}
      ${sections.map(([label, links]) => `<div class="review-resource-group"><h5>${label}</h5>${resourceList(links)}</div>`).join("")}</div>`;
  }
  const FOLLOW_UP_PROMPTS = {
    concept: "Which concepts or formulas would you like to review?",
    starting: "What did you try before getting stuck?",
    recognition: "Which step was hardest to choose?",
    carelessness: "Where do you think the slip happened?",
    timing: "Which step took the most time?",
    unsure: "Is there a step you would like to revisit?"
  };
  function reviewGuidanceHtml(problem, guide, reasons, answers, diagnosis) {
    if (!reasons.length) return "";
    if (guide.diagnostic && diagnosis) {
      const choice = activity.diagnosticChoice(problem.slug, diagnosis);
      if (!choice?.task) return "";
      const link = choice.card ? (diagnosis === "concept" ? cardTextLink(choice.card) :
        app.cardPracticeLink(choice.card, "Practice " + BY_ID[choice.card].formula.name)) : "";
      const retry = diagnosis === "timing" ? ` <a href="#/practice/retry/${problem.slug}">Retry untimed</a>` : "";
      return "<h5>Initial recommendations based on your selections</h5>" +
        resourceList([plainMath(choice.task) + (link ? " " + link : "") + retry]);
    }
    const items = [];
    for (const {card, tip} of guide.steps || []) {
      const reported = reasons.filter(reason => answers[reason]?.includes(card));
      if (!reported.length) continue;
      const link = reported.includes("concept") ? cardTextLink(card) : app.cardPracticeLink(card, "Practice " + BY_ID[card].formula.name);
      items.push(plainMath(tip) + " " + link);
    }
    if (reasons.includes("concept") && !answers.concept?.length && problem.mainCards.length) {
      items.push("Review the main idea · " + inlineStudyLinks(problem.mainCards.map(cardTextLink)));
    }
    if ((reasons.includes("starting") || reasons.includes("recognition")) && !answers.starting?.length && !answers.recognition?.length) {
      if (guide.practiceChoices) {
        const choices = guide.practiceChoices.map(([card, label]) => app.cardPracticeLink(card, label));
        items.push("Choose a skill to practice · " + inlineStudyLinks(choices));
      } else {
        // A problem that uses no card sends the reader to its topic instead.
        const link = guide.practiceCard ? app.cardPracticeLink(guide.practiceCard, "Practice " + BY_ID[guide.practiceCard].formula.name)
          : app.topicPracticeLink(problem.tree[0]);
        if (link) items.push(link);
      }
    }
    if (reasons.includes("carelessness") && !answers.carelessness?.length) items.push(plainMath(guide.check));
    if (reasons.includes("timing")) {
      items.push(`<a href="#/practice/retry/${problem.slug}">Try this problem again untimed</a>`);
    }
    return items.length ? "<h5>Initial recommendations based on your selections</h5>" + resourceList(items) : "";
  }
  function wireMistakeReview(panel, slug, {source, setId, initial}) {
    const details = panel.querySelector(".review-mistake");
    if (activity.guidanceMissing(slug)) {
      // The key ideas and follow-up questions are still on their way: add the key idea, and build the
      // panel again, when they arrive. A correct answer has a key idea but no panel.
      activity.loadGuidance([slug]).then(() => {
        const next = panel.querySelector(".review-next");
        if (!next?.isConnected) return;
        next.querySelector("h4").insertAdjacentHTML("afterend", guidanceHtml(slug));
        renderMath(next);
        if (!details || !activity.guidanceFor(slug)) return;
        const parts = "summary, button, input", at = [...details.querySelectorAll(parts)].indexOf(document.activeElement);
        const fresh = details.cloneNode(true);
        details.replaceWith(fresh);
        wireMistakeReview(panel, slug, {source, setId});
        if (at >= 0) fresh.querySelectorAll(parts)[at]?.focus({preventScroll:true});
      }, () => {});
    }
    if (!details) return;
    const buttons = [...details.querySelectorAll("[data-mistake-reason]")];
    const selection = details.querySelector("[data-mistake-selection]");
    const clear = details.querySelector(".review-mistake-clear");
    const status = details.querySelector(".review-mistake-status");
    const guide = activity.guidanceFor(slug);
    const problem = app.PROBLEM_BY_SLUG[slug];
    const nextSteps = panel.querySelector(".review-next");
    const guidance = nextSteps?.querySelector("[data-review-guidance]");
    let answers = initial?.followUps || {};
    let reasons = initial?.mistakes || [], busy = initial === undefined;
    let diagnosis = initial?.diagnosis;
    let diagnosticPanel;
    if (guide?.diagnostic) {
      diagnosticPanel = document.createElement("section");
      diagnosticPanel.className = "review-follow-ups";
      diagnosticPanel.innerHTML = `<h4>Follow-up questions</h4><fieldset><legend>${plainMath(guide.diagnostic.question)}</legend>` +
        Object.entries(guide.diagnostic.choices).map(([key, choice]) =>
          `<label><input type="checkbox" data-diagnosis="${key}"> ${plainMath(choice.label)}</label>`).join("") + "</fieldset>";
      clear.after(diagnosticPanel);
      diagnosticPanel.addEventListener("change", event => {
        const input = event.target.closest("input[data-diagnosis]");
        if (input) saveSelection(reasons, {}, input.checked ? input.dataset.diagnosis : null);
      });
    }
    let followUps;
    if (!diagnosticPanel && guide?.steps) {
      followUps = document.createElement("section");
      followUps.className = "review-follow-ups";
      followUps.innerHTML = "<h4>Follow-up questions</h4><p>Select any that fit to refine your recommendations.</p>" +
        buttons.map(button => {
          const reason = button.dataset.mistakeReason;
          const options = guide.steps.map(({card, step, attempt}) => {
            const label = reason === "concept" ? mathHtml(BY_ID[card].formula.name) : plainMath(reason === "starting" ? attempt : step);
            return `<label><input type="checkbox" data-skill="${card}"> ${label}</label>`;
          }).join("");
          return `<fieldset data-follow-reason="${reason}"><legend>${FOLLOW_UP_PROMPTS[reason]}</legend>${options}</fieldset>`;
        }).join("");
      clear.after(followUps);
      followUps.addEventListener("change", event => {
        const input = event.target.closest("input[data-skill]");
        if (!input || busy) return;
        const reason = input.closest("fieldset").dataset.followReason;
        const selected = [...(answers[reason] || [])].filter(id => id !== input.dataset.skill);
        if (input.checked) selected.push(input.dataset.skill);
        saveSelection(reasons, {...answers, [reason]:selected});
      });
    }
    let displayedReasons, displayedAnswers;
    const update = () => {
      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(reasons.includes(button.dataset.mistakeReason)));
        button.setAttribute("aria-disabled", String(busy));
      }
      selection.textContent = reasons.length ? `${reasons.length} selected` : "Optional";
      if (diagnosticPanel) {
        diagnosticPanel.hidden = !reasons.length;
        for (const input of diagnosticPanel.querySelectorAll("input")) {
          const key = input.dataset.diagnosis;
          input.closest("label").hidden = !!MISTAKE_REASONS[key] && !reasons.includes(key) && !reasons.includes("unsure") && diagnosis !== key;
          input.checked = diagnosis === key;
          input.disabled = busy;
        }
      }
      if (followUps) {
        followUps.hidden = !reasons.length;
        for (const field of followUps.querySelectorAll("fieldset")) {
          const reason = field.dataset.followReason;
          field.hidden = !reasons.includes(reason);
          for (const input of field.querySelectorAll("input")) {
            input.checked = !!answers[reason]?.includes(input.dataset.skill);
            input.disabled = busy;
          }
        }
      }
      if (guidance && (reasons !== displayedReasons || answers !== displayedAnswers)) {
        displayedAnswers = answers;
        displayedReasons = reasons;
        guidance.hidden = !reasons.length;
        guidance.innerHTML = reviewGuidanceHtml(problem, guide, reasons, answers, diagnosis);
        renderMath(guidance);
        const recommended = new Set([...guidance.querySelectorAll("a")].map(link => link.href));
        for (const group of nextSteps.querySelectorAll(".review-resource-group")) {
          const items = [...group.querySelectorAll("li")];
          for (const item of items) item.hidden = recommended.has(item.querySelector("a")?.href);
          group.hidden = items.length > 0 && items.every(item => item.hidden);
        }
      }
      clear.hidden = reasons.length === 0;
      clear.setAttribute("aria-disabled", String(busy));
    };
    update();
    if (busy) {
      activity.reviewMarksFor(source, setId).then(marks => {
        if (!details.isConnected) return;
        reasons = marks.get(slug)?.mistakes || [];
        answers = marks.get(slug)?.followUps || {};
        diagnosis = marks.get(slug)?.diagnosis;
        busy = false;
        update();
      }).catch(() => { status.textContent = "Couldn’t load your saved mistake reasons."; });
    }
    async function saveSelection(selected, responses = answers, choice = diagnosis) {
      if (busy) return;
      busy = true;
      status.textContent = "";
      update();
      try {
        const kept = Object.fromEntries(Object.entries(responses).filter(([reason, ids]) => selected.includes(reason) && ids.length));
        if (!selected.length || (MISTAKE_REASONS[choice] && !selected.includes(choice) && !selected.includes("unsure"))) choice = null;
        await activity.saveMistakes(source, setId, slug, selected, kept, choice);
        diagnosis = choice;
        answers = kept;
        reasons = selected;
        if (!reasons.length && document.activeElement === clear) {
          details.querySelector("summary").focus({preventScroll:true});
        }
      } catch {
        status.textContent = "Couldn’t save your selections. Try again.";
      } finally {
        busy = false;
        update();
      }
    }
    for (const button of buttons) button.addEventListener("click", () => {
      const id = button.dataset.mistakeReason;
      saveSelection(reasons.includes(id) ? reasons.filter(reason => reason !== id) : [...reasons, id]);
    });
    clear.addEventListener("click", () => saveSelection([]));
  }
  function practiceGradingNote(slug) {
    return window.MATH_EXTRA_KEYS?.notes?.[slug] ?? window.MATH_SHORT_ANSWER_KEYS?.notes?.[slug] ?? '';
  }
  function practiceExplanationHtml(p, showSource = true) {
    if (!p) return '';
    const ruling = practiceSessions.voidReason(p.slug);
    const note = ruling || practiceGradingNote(p.slug);
    const alone = !p.solUrl && !ruling;   // no official solution for the note to stand beside
    return `<div class="practice-explanation"><h4>Solution and topics</h4>
      ${alone && note ? `<p class="prob-note">${plainMath(note)}</p>` : ''}
      ${app.chainInnerHtml(p, solutionLinksHtml(p, showSource && !p.solAops), {includeStudy:false, gradingNote:note})}
      ${alone && !note && practiceSessions.exactKey(p.slug) && p.url ? '<p class="prob-note">We worked out and checked this answer ourselves, from the official paper.</p>' : ''}</div>`;
  }
  // The problem's own page and its source, under a solution's three columns (practice review, textbooks).
  function solutionLinksHtml(p, showSource = true) {
    const ext = showSource && p.url ? `<a class="hp-btn hp-btn-soft aops-btn" href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer">${app.problemSourceLabel(p)} ${uiIcon("arrow-up-right")}</a>` : "";
    return `<div class="practice-solution-links"><a class="hp-btn hp-btn-soft aops-btn" href="#/problem/${p.slug}">Open the problem page</a>${ext}</div>`;
  }
  function practiceExactLabel(exact, p) {
    if (!exact && /AIME/.test(p?.fam)) return 'Whole number from 0 to 999';
    const alternativeLabel = exact?.alternatives ? (exact.format === 'sequence'
      ? 'Separate values within a list with commas and separate complete lists with a semicolon.'
      : 'Enter one or more answers. Separate answers with commas (spaces optional). Write numbers without commas.') : '';
    return alternativeLabel || { set: exact?.notation === 'letter-list' ? 'All letters, separated by commas (spaces optional).' :
      exact?.notation === 'value-or-set' ? 'Enter your answer. Separate values with commas and write numbers without commas.' :
      'All values, separated by commas (spaces optional). Write numbers without commas, like 1398.',
      sequence: exact?.notation === 'base-3'
        ? 'Base 3 digits in the requested order, separated by commas (spaces optional). The _3 suffix is optional.'
        : 'List values in the requested order, separated by commas (spaces optional). Write numbers without commas, like 1398.',
      complex: 'Complex value, for example 2+3i',
      'complex-set': 'All complex values, separated by commas (spaces optional). Use i for the imaginary unit and write numbers without commas.',
      interval: 'Interval or inequality, for example [2, 5) or 2 ≤ x < 5',
      polynomial: `Polynomial in ${exact?.notation}`,
      'rational-function': `Expression in ${exact?.notation}`,
      'exponential-function': `Expression in ${exact?.notation}`,
      'symbolic-equation': 'Equation',
      numeral: 'Numeral in the requested base',
      'set-set': 'Enter each set in braces or parentheses, separated by commas.',
      'ratio-list': 'Ratio, for example 2:3:4',
      tuple: exact?.notation === 'polar' ? 'Polar coordinates (radius, angle). For degrees, use ° or deg.' : 'Ordered tuple, for example (2, 3)',
      'tuple-set': 'All tuples, for example (2, 3), (4, 5)', text: 'Short answer',
      percent: exact?.notation === 'percent-change' ? 'Percentage change. Use a negative value for a decrease.' : 'Percentage (% is optional)' }[exact?.format] ||
      (exact?.notation === 'ratio' ? 'Ratio, for example 2:3 or 2/3' :
        exact?.notation === 'angle' ? 'Angle. For degrees, use ° or deg.' : 'Type a number, fraction or expression, like 12, 3/4, 2sqrt(3) or 5pi');
  }
  function practiceChoiceLabels(slug) {
    const statement = window.MATH_STATEMENTS?.[slug]?.s || '';
    const start = statement.search(/\n\s*\(a\)\s/i);
    const labels = start < 0 ? [] : [...new Set([...statement.slice(start).matchAll(/\(([A-F])\)\s/gi)]
      .map(match => match[1].toUpperCase()))];
    return labels.length >= 3 ? labels.sort() : ['A','B','C','D','E'];
  }
  function practiceAnswerChoices(set, slug, finished) {
    const multi = practiceSessions.allowsMultipleChoices(slug), selected = set.answers[slug] || '';
    const choices = practiceChoiceLabels(slug);
    return `<div class="rand-btns" role="${multi ? 'group' : 'radiogroup'}" aria-label="${finished ? 'Submitted answer' : 'Your answer'}">${choices.map(a =>
      `<button type="button" ${finished ? 'aria-disabled="true"' : `data-practice-answer="${a}"`} role="${multi ? 'checkbox' : 'radio'}" aria-checked="${multi ? selected.includes(a) : selected === a}">${a}</button>`).join('')}</div>`;
  }
  function answerBreakdown({first, second = null, incorrect, unanswered, pending = 0, pendingLabel = 'Awaiting grading'}, accuracyLabel) {
    const correct = first + (second || 0), attempted = correct + incorrect;
    const total = attempted + unanswered + pending;
    if (!total) return '';
    const percent = (count, base) => base ? Math.round(count * 100 / base) + '%' : '—';
    // Blank answers are left out of these percentages, so the label says so where there are some.
    const only = pending ? ' (graded answers only)' : unanswered ? ' (answered problems only)' : '';
    const stats = [[percent(correct,attempted),accuracyLabel + only]];
    if (second !== null) stats.unshift([percent(first,attempted),'Solved on the first try' + only]);
    const groups = second === null ? [['right','Correct',first]] : [['right','Correct on first try',first],['retry','Correct on second try',second]];
    groups.push(['wrong','Incorrect',incorrect],['blank','Unanswered',unanswered]);
    if (pending) groups.push(['pending',pendingLabel,pending]);
    const description = groups.map(([, label, count]) => count + ' ' + label.toLowerCase()).join(', ');
    return `<div class="answer-breakdown">
      <div class="answer-breakdown-stats">${stats.map(([value,label]) => `<div><strong>${value}</strong><small>${label}</small></div>`).join('')}</div>
      <div class="answer-breakdown-track" role="img" aria-label="${description}">${groups.filter(([, , n]) => n).map(([kind,label,n]) =>
        `<span class="insight-${kind}" style="flex:${n}" title="${label} · ${n} of ${total}"></span>`).join('')}</div>
      <div class="insight-legend">${groups.map(([kind,label,n]) => `<span><i class="insight-${kind}"></i>${label} · ${n}</span>`).join('')}</div>
    </div>`;
  }
  function insightProblemLink(problem, href) {
    return `<a class="review-problem-link" data-problem-preview="${escapeAttr(problem.slug)}" href="${href}">${escapeAttr(refShort(problem.ref))}</a>`;
  }
  function studyItem(row) {
    if (row.kind === "activity") {
      return {kind:"Activity", link:insightProblemLink(app.PROBLEM_BY_SLUG[row.examples[0].item], studyReviewHash(row.examples[0]))};
    }
    if (row.kind === "topic") {
      const topic = app.TOPIC_NODES.get(row.id);
      if (topic) return {kind:"Topic", link:`<a data-topic-preview="${topic.id}" href="${app.topicHash(topic.id)}">${app.topicLabel(topic)}</a>`};
    } else if (BY_ID[row.id]) {
      const kind = kindOf(BY_ID[row.id].formula);
      return {kind:kind[0].toUpperCase() + kind.slice(1), link:cardTextLink(row.id)};
    }
    return null;
  }
  // The tasks of a recommendation that names one or more problems. With several, each task says which problem it is for.
  function studyTasksHtml(examples) {
    return examples.filter(([, task]) => task).map(([ref, task]) =>
      (examples.length > 1 ? "For " + escapeAttr(refShort(ref)) + ": " : "") + plainMath(task));
  }
  function resultStudyNotes(history, source, setId, outcomes, reviewUrl) {
    const relevantHistory = history.filter(event => event.source === source);
    const key = item => item.kind + ":" + item.id;
    const indices = new Map(outcomes.map(([slug],i) => [slug,i]));
    const localEvidence = new Map();
    for (const event of relevantHistory) {
      if (event.session !== setId || !window.Arena.studyEvidence(event)) continue;
      const problem = app.PROBLEM_BY_SLUG[event.item], index = indices.get(event.item);
      if (!problem || index == null) continue;
      for (const {target} of window.Arena.eventTargets(event, problem)) {
        const id = key(target);
        if (!localEvidence.has(id)) localEvidence.set(id, []);
        localEvidence.get(id).push({problem, index, outcome:event.outcome, task:window.Arena.chosenTask(event, target)});
      }
    }
    const now = source === "practice" ? relevantHistory[0]?.at ?? Date.now() : Date.now();
    // The ranking looks at every set, but what is shown comes from this one: its problems, and the tasks chosen for them.
    const rows = window.Arena.studyRecommendations(relevantHistory, slug => app.PROBLEM_BY_SLUG[slug], now,
      row => localEvidence.has(key(row)) && studyItem(row)).slice(0, 3);
    return rows.map(row => {
      const item = studyItem(row), evidence = localEvidence.get(key(row));
      const tasks = studyTasksHtml(evidence.map(({problem, task}) => [problem.ref, task]));
      const note = (link, lines) => `<div data-study-result><p><strong>${item.kind} to revisit</strong> · ${link}</p>${resourceList(lines)}</div>`;
      if (row.kind === "activity") return note(insightProblemLink(evidence[0].problem, reviewUrl(evidence[0].index)), tasks);
      const groups = [["incorrect","missed"],["correct","needed a second try"],["unanswered","unanswered"]];
      const examples = groups.map(([outcome, description]) => {
        const group = evidence.filter(event => event.outcome === outcome);
        return group.length ? `${group.length} ${description}: ${group.map(event =>
          insightProblemLink(event.problem, reviewUrl(event.index))).join(", ")}` : "";
      }).filter(Boolean);
      return note(item.link, [...examples, ...tasks]);
    }).join("");
  }
  function highestSolveHtml(outcomes, reviewUrl) {
    let hardest = null;
    for (const [index, [slug, outcome]] of outcomes.entries()) {
      const problem = app.PROBLEM_BY_SLUG[slug];
      if (outcome === "Correct" && Number.isFinite(problem?.elo) && (!hardest || problem.elo > hardest.problem.elo)) {
        hardest = {problem, index};
      }
    }
    return hardest ? `<p><strong>Highest-rated solve</strong> · ${insightProblemLink(hardest.problem, reviewUrl(hardest.index))} · ${hardest.problem.elo} Elo</p>` : "";
  }
  const shownResultRecommendations = new Map();
  function notifyStudyUpdate() {
    $content.querySelector("[data-study-items]")?.dispatchEvent(new Event("study-history-changed"));
  }
  function wireResultStudy(root, source, setId, outcomes, reviewUrl, loadHistory, initial) {
    const notes = root.querySelector("[data-result-study]");
    if (!notes) return;
    const list = notes.querySelector("[data-study-items]");
    const status = notes.querySelector("[data-study-update]");
    const key = source + ":" + setId;
    let rendered = list.innerHTML, request = 0;
    const show = history => {
      const items = resultStudyNotes(history, source, setId, outcomes, reviewUrl);
      const previous = shownResultRecommendations.get(key);
      status.hidden = !items || previous === undefined || previous === items;
      shownResultRecommendations.set(key, items);
      notes.hidden = !items;
      if (items !== rendered) {
        rendered = items;
        list.innerHTML = items;
        renderMath(list);
      }
    };
    const load = async () => {
      const current = ++request;
      try {
        const latest = await loadHistory();
        if (current !== request || !list.isConnected) return;
        show(latest);
      } catch {
        if (current !== request || !list.isConnected || notes.hidden) return;
        rendered = null;
        status.hidden = true;
        list.textContent = "Study recommendations are unavailable.";
      }
    };
    list.addEventListener("study-history-changed", load);
    if (initial) show(initial);
    else load();
  }
  function practiceInsightsHtml(set, outcomes, counts, reviewUrl, breakdown) {
    const accuracy = breakdown ?? answerBreakdown({first:counts.Correct, incorrect:counts.Incorrect, unanswered:counts.Unanswered,
      pending:(counts['Answer unavailable'] || 0) + (counts['Check yourself'] || 0), pendingLabel:pendingLabel(counts)}, 'Accuracy');
    const styles = { Correct: 'right', Incorrect: 'wrong', Unanswered: 'blank', Voided: 'void', 'Check yourself': 'pending', 'Answer unavailable': 'pending', 'Previously seen': 'void' };
    const subjects = new Map();
    const sequence = outcomes.map(([slug, result], i) => {
      const p = app.PROBLEM_BY_SLUG[slug];
      if (styles[result] !== 'void') {
        const roots = new Set((p?.tree || []).map(id => app.topicPath(id)[0]).filter(Boolean));
        for (const root of roots) {
          const row = subjects.get(root) || { total: 0, right: 0, wrong: 0, blank: 0, pending: 0 };
          row.total++;
          row[styles[result]]++;
          subjects.set(root, row);
        }
      }
      const num = practiceProblemNumber(set, i);
      const desc = `Problem ${num}, ${result}${set.marks[slug] ? ', marked for review' : ''}`;
      return `<a class="insight-cell insight-${styles[result]}" href="${reviewUrl(i)}" aria-label="${desc}" title="${desc}">${num}</a>`;
    }).join('');
    const overlap = [...subjects.values()].reduce((sum, row) => sum + row.total, 0) > outcomes.filter(([, result]) => styles[result] !== 'void').length;
    const legend = Object.keys(counts).filter(k => counts[k]).map(k =>
      `<span><i class="insight-${styles[k]}"></i>${escapeAttr(k)}</span>`).join('');
    const bars = [...subjects].sort(([a], [b]) => a.order - b.order).map(([subject, row]) => {
      const segments = ['right','wrong','blank','pending'].filter(k => row[k]).map(k =>
        `<i class="insight-${k}" style="flex:${row[k]}"></i>`).join('');
      const desc = `${row.right} correct, ${row.wrong} incorrect, ${row.blank} unanswered, ${row.pending} pending`;
      return `<div class="insight-bar-row"><span>${app.topicLabel(subject)}</span><span class="insight-track" role="img" aria-label="${desc}" title="${desc}">${segments}</span><strong>${row.right}/${row.total}</strong></div>`;
    }).join('');
    return `<div class="practice-insights">${accuracy}<div class="insight-charts">
      ${bars ? `<section><h3>Correct by subject</h3>${bars}${overlap ? '<p class="insight-bars-note">A problem in more than one subject counts in each.</p>' : ''}</section>` : ''}
      <section><h3>Results by problem</h3><div class="insight-cells">${sequence}</div></section></div>
      <div class="insight-legend">${legend}</div><div class="insight-notes"><div data-result-study hidden>
        <p class="study-update" data-study-update role="status" hidden><em>Recommendations updated</em></p>
        <div data-study-items aria-live="polite"></div>
      </div>${highestSolveHtml(outcomes,reviewUrl)}</div></div>`;
  }
  function practiceResultRow({href, index, number, problem, summary, result}) {
    return `<a class="practice-result-row" href="${href}" data-result-index="${index}"><span><strong>Problem ${number}${problem ? ' · ' + escapeAttr(refShort(problem.ref)) : ''}</strong>${summary ? '<small>' + summary + '</small>' : ''}</span><span class="practice-result-badge" data-result="${result}">${result}</span></a>`;
  }
  function practiceResultsHtml({back, title, subtitle, intro = "", meta = "", stats, insights, reviewUrl, rows, missed = 0, arena = false}) {
    return `<div class="space-home practice-session practice-results${arena ? ' arena arena-play' : ' practice-play'}">${back}
      <section class="sh-section"><h1>${title}</h1><p class="practice-results-subtitle">${subtitle}</p>${intro}
        <div class="practice-results-stats">${stats.map(([value,label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join('')}</div>
        ${meta}${insights}<div class="prob-actions"><a class="hp-btn${arena ? ' arena-primary' : ''}" href="${reviewUrl}">Review problems</a>${missed ? `<button type="button" class="hp-btn hp-btn-soft practice-missed" data-practice-missed>${missed === 1 ? 'Practice the one you missed' : `Practice the ${missed} you missed`}</button>` : ''}</div>
      </section>
      <section class="sh-section"><h3>Your results</h3><div class="practice-results-list">${rows}</div></section></div>`;
  }
  // A level is relative to what the set was drawn from: Easy in a hard topic can still be hard.
  const levelText = set => set.difficulty === 'Any' || !(set.topicId || set.cardId) ? set.difficulty + ' difficulty'
    : `${set.difficulty} for this ${set.cardId ? 'card' : 'topic'}`;
  // "AHSME is the AMC 12’s old name.", for a list of problems that shows such a name.
  const oldNamesNote = slugs => window.ContestFacts.oldNames(slugs.map(slug => app.PROBLEM_BY_SLUG[slug]?.ref || ''))
    .map(([old, now]) => `${old} is the ${now}’s old name.`).join(' ');
  function renderPracticeResults(set) {
    const total = set.slugs.length;
    const counts = { Correct: 0, Incorrect: 0, Unanswered: 0, 'Answer unavailable': 0, Voided: 0, 'Check yourself': 0 };
    const outcomes = set.slugs.map(slug => [slug, practiceSessions.result(set, slug)]);
    outcomes.forEach(([, result]) => counts[result]++);
    const reviewUrl = '#/practice/set/' + encodeURIComponent(set.id) + '/review';
    const detailUrl = i => reviewUrl + '/' + (i + 1);
    const mock = isMock(set), score = mockScore(set);
    const gradedTotal = practiceAnswerableSlugs(set).length;
    const pending = outcomes.filter(([, result]) => isPending(result)).length, toCheck = outcomes.findIndex(([, result]) => result === 'Check yourself');
    const stats = [[practiceCorrectFraction(counts.Correct, gradedTotal), 'Correct'], [counts.Incorrect, 'Incorrect'], [counts.Unanswered, 'Unanswered']];
    if (score) {
      const mark = score.points + '/' + score.max;
      if (mark === stats[0][0]) stats.shift();   // one point a problem: the score is the number correct
      stats.unshift([mark, pending ? 'Score so far' : 'Mock score']);
    }
    // No percentage while an answer has no verdict: it would count as wrong.
    else if (pending) stats.splice(0, 1, [counts.Correct, 'Correct'], [pending, pendingLabel(counts)]);
    else if (!mock && gradedTotal) stats.splice(1, 0, [Math.round(100 * counts.Correct / gradedTotal) + '%', 'Score']);
    const rows = outcomes.map(([slug, result], i) => {
        const p = app.PROBLEM_BY_SLUG[slug];
        const answer = set.answers[slug], exact = practiceSessions.exactKey(slug);
        const paper = practiceSessions.needsSelfCheck(set, slug);
      const submitted = (exact || /AIME/.test(p?.fam)) && !paper
        ? exactAnswerHtml(answer, exact) : escapeAttr(practiceSessions.allowsMultipleChoices(slug) && !paper
          ? [...(answer || '')].join(', ') : answer || '');
      const summary = result === 'Voided' ? '' : `${answer ? 'Your answer: ' + submitted : 'No answer submitted'}${set.marks[slug] ? ' · Marked for review' : ''}`;
      return practiceResultRow({href:detailUrl(i), index:i, number:practiceProblemNumber(set,i), problem:p, summary, result});
    }).join('');
    const meta = [
      set.clock ? mockTimeSummary(set) : '',
      counts['Answer unavailable'] ? counts['Answer unavailable'] + ' awaiting an answer key' : '',
      counts['Check yourself'] ? `${counts['Check yourself']} for self-check. <a href="${detailUrl(toCheck)}">Open ${counts['Check yourself'] === 1 ? 'it' : 'the first'} in the review</a> and mark your answer right or wrong.` : '',
      counts.Voided ? counts.Voided + ' voided' + (score ? ' · Full credit awarded' : '') : '',
      oldNamesNote(set.slugs)
    ].filter(Boolean).map(value => `<p class="practice-results-meta">${value}</p>`).join('');
    const missed = outcomes.filter(([, result]) => result === 'Incorrect' || result === 'Unanswered')
      .map(([slug]) => app.PROBLEM_BY_SLUG[slug]).filter(p => p && practiceEligible(p));
    $content.innerHTML = practiceResultsHtml({
      back:`<a class="back-link" href="#/practice">${uiIcon("arrow-left")} Back to Practice</a>`,
      title:mock ? 'Mock finished' : 'Practice finished',
      subtitle:`${escapeAttr(practiceSetLabel(set))} · ${total} problem${total === 1 ? '' : 's'}${mock ? (set.mock.mode==='paper' ? ' · Past paper' : '') : ' · '+escapeAttr(levelText(set))}`,
      intro:'<p id="practice-save-status" role="status"></p>', meta, stats, insights:practiceInsightsHtml(set,outcomes,counts,detailUrl), reviewUrl, rows, missed:missed.length
    });
    // A new set, without a clock, of the problems answered wrong or left blank.
    $content.querySelector('[data-practice-missed]')?.addEventListener('click', () => {
      const label = practiceSetLabel(set), again = 'Missed: ';
      app.topicPracticeSet = practiceSessions.create(label.startsWith(again) ? label : again + label, 'Any', missed.map(p => p.slug));
      markPaperProblems(app.topicPracticeSet, missed);
      savePractice();
      location.hash = '#/practice/set/' + app.topicPracticeSet.id;
    });
    renderMath($content);
    showSaveStatus();
    wireResultStudy($content, "practice", set.id, outcomes, detailUrl, () => activity.practiceReviewHistory(set.id));
  }
  function renderTopicPracticeSet() {
    cancelPracticeFinishConfirm();
    clearInterval(app.mockClockInterval);app.mockClockInterval=0;
    const { practiceSetId: id, practiceReview, practiceReviewIndex } = getRoute();
    if (!app.topicPracticeSet || app.topicPracticeSet.id !== id) {
      try { app.topicPracticeSet = practiceSessions.open(localStorage, id); } catch (err) { app.topicPracticeSet = null; }
    } else {
      try { practiceSessions.sync(localStorage, app.topicPracticeSet); } catch (err) {}
    }
    const set = app.topicPracticeSet;
    if (!set) {
      $content.innerHTML = `<div class="space-home"><a class="back-link" href="#/practice">${uiIcon('arrow-left')} Back to Practice</a><p>This practice set is not available on this device.</p></div>`;
      return;
    }
    if (!document.hidden) practiceSessions.resume(set);
    const mock = isMock(set);
    const finished = set.status === 'finished';
    // Sets begun before 2026-12-26 may hold an answer such as "12 ways", which isn't saved any more.
    if (!finished) for (const id of set.slugs)
      if (!set.selfCheck?.[id] && practiceSessions.wantsNumberOnly(id, set.answers[id])) set.answers[id] = '';
    if (finished && !practiceReview) { renderPracticeResults(set); return; }
    if (finished && practiceReviewIndex != null && set.slugs[practiceReviewIndex]) set.current = practiceReviewIndex;
    // A review number past the set (or 0) shows the problem it was on, and the address names that
    // problem instead of the missing one (audit item 132).
    else if (finished && practiceReviewIndex != null) {
      if (!set.slugs[set.current]) set.current = 0;
      history.replaceState(history.state, "", `#/practice/set/${id}/review/${set.current + 1}`);
    }
    const pair = practiceSessions.pairWindow(set);
    const canNavigate = index => index >= (pair?.start ?? 0) && index < (pair?.end ?? set.slugs.length);
    if (pair && !canNavigate(set.current)) set.current = pair.start;
    const canSubmitPair = pair && pair.number < pair.count;
    const slug = set.slugs[set.current], p = app.PROBLEM_BY_SLUG[slug];
    if (p && !finished) activity.sawProblem("practice", slug);
    const answerable = practiceAnswerableSlugs(set);
    const answeredSummary = () => `${answerable.filter(id => set.answers[id]).length} of ${answerable.length} answered`;
    const voidNote = practiceSessions.voidReason(slug);
    const outcome = practiceSessions.result(set, slug), reviewOutcome = outcome.toLowerCase();
    const aime = p && /AIME/.test(p.fam), exact = practiceSessions.exactKey(slug);
    const paper = !!(p && !voidNote && practiceSessions.needsSelfCheck(set, slug));
    const inlinePaper = paper && app.archiveStatement(p);
    const external = p && !paper && externalPracticePrompt(p);
    const typedAnswer = aime || exact || paper;
    const exactLabel = practiceExactLabel(aime ? null : exact, p);
    const paperNum = paper ? (p.ref.match(/Problem\s+(\d+)$/) || [])[1] : null, paperWhere = paper && /artofproblemsolving/.test(p.url) ? "AoPS" : "the official paper";
    const acceptedChoices = practiceSessions.choiceAnswers(slug);
    const correct = voidNote ? '' : !paper && exact ? exact.answers.map(value => exactAnswerHtml(value, exact)).join(' or ') :
      escapeAttr(acceptedChoices.length ? acceptedChoices.map(choice => [...choice].join(' and ')).join(' or ') : officialKey(slug) || '');
    const nav = set.slugs.map((id, i) => {
      const result = practiceSessions.result(set, id);
      const reviewed = finished || result === 'Voided';
      const locked = !canNavigate(i);
      const suffix = locked ? (i < pair.start ? 'Pair submitted' : 'Later pair') : reviewed ? result : set.answers[id] ? 'Answered' : 'Unanswered';
      const number = practiceProblemNumber(set, i);
      return `<button type="button" class="cn-num${i === set.current ? ' cn-here' : ''}${reviewed ? ' practice-reviewed' : ''}${!reviewed && set.answers[id] ? ' practice-answered' : ''}${set.marks[id] ? ' practice-marked' : ''}" data-result="${reviewed ? result : ''}" data-practice-index="${i}" aria-current="${i === set.current ? 'step' : 'false'}" aria-label="Problem ${number}, ${suffix}${set.marks[id] ? ', marked for review' : ''}"${locked ? ' disabled' : ''}>${number}</button>`;
    }).join('');
    app.shownIds = [];
    // A mock hides where its problems come from until it is finished, so it doesn't explain their names either.
    const setNote = [set.clock && !finished ? 'The clock stops when you leave.' : '', finished ? '' : 'Your answers are checked when you finish.',
      mock ? '' : oldNamesNote(set.slugs)].filter(Boolean).join(' ');
    $content.innerHTML = `<div class="space-home practice-session practice-play">
      ${finished ? `<a class="back-link practice-back-results" href="#/practice/set/${encodeURIComponent(set.id)}">${uiIcon("arrow-left")} Back to Results overview</a>` : ''}
      <a class="back-link" href="#/practice">${uiIcon("arrow-left")} Back to Practice</a>
      <section class="sh-section">
        <div class="practice-session-top"><div><h1>${mock ? 'Mock set' : 'Practice set'} · ${escapeAttr(practiceSetLabel(set))}</h1><p>${set.slugs.length} problem${set.slugs.length === 1 ? '' : 's'}${mock ? (set.clock ? ' · '+set.clock.limitMs/60000+' minutes' : ' · Untimed') : ' · '+escapeAttr(levelText(set))}${finished ? ' · Review' : ''}</p>${setNote ? `<p>${setNote}</p>` : ''}</div>
          ${set.clock && !finished ? `<div class="mock-clock" role="timer" aria-label="${pair ? `Time remaining for pair ${pair.number} of ${pair.count}` : 'Time remaining'}"><span>${pair ? `Pair ${pair.number} of ${pair.count}` : 'Time remaining'}</span><strong class="mock-clock-value">${mockTime(pair?.remainingMs ?? practiceSessions.timeLeft(set))}</strong></div>` : ''}</div>
        <nav class="cn-nums" aria-label="Practice problems">${nav}</nav>
        ${finished ? '' : `<div class="practice-session-actions"><span>${answeredSummary()}</span><div><a class="hp-btn hp-btn-soft" href="#/practice">Save and exit</a><button type="button" class="hp-btn${canSubmitPair ? ' hp-btn-soft' : ''}" id="finish-practice">Finish and review</button>${canSubmitPair ? '<button type="button" class="hp-btn" id="submit-practice-pair">Submit pair</button>' : ''}</div></div>`}
        <p id="practice-save-status" role="status"></p>
      </section>
      <section class="sh-section practice-question"><h3>Problem ${practiceProblemNumber(set, set.current)}${p && (!mock || finished) ? ' · ' + (finished ? `<a class="practice-prob-link" href="#/problem/${p.slug}">${escapeAttr(refShort(p.ref))}</a>` : escapeAttr(refShort(p.ref))) : ''}</h3>
        ${paper ? `${inlinePaper ? `<div class="practice-set-st" data-slug="${p.slug}" hidden><div class="prob-statement"></div></div>` : ''}
          <div class="practice-paper"><p data-statement-fallback>${finished ? `This is Problem ${paperNum}${paperWhere === "AoPS" ? "" : ` of ${escapeAttr(p.cname)}`}, read in ${paperWhere}. ${p.solUrl && !p.solAops ? 'Compare your answer with the official solution and mark it below.' : 'Check your answer and mark it below.'}` : `This problem is read in ${paperWhere}: open it, find Problem ${paperNum}${paperWhere === "AoPS" ? "" : ` of ${escapeAttr(p.cname)}`}, and enter your answer below. ${p.solUrl && !p.solAops ? 'When you review, you check it against the official solution.' : 'You can check your answer during review.'}`}</p><a class="hp-btn aops-btn" href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer">${app.problemSourceLabel(p)} ${uiIcon("arrow-up-right")}</a></div>`
          : external ? `<div class="practice-paper"><p>Read Problem ${p.num} in the original paper.</p><a class="hp-btn aops-btn" href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer">${app.problemSourceLabel(p)} ${uiIcon("arrow-up-right")}</a></div>`
          : p ? `<div class="practice-set-st" data-slug="${p.slug}"><div class="prob-statement">Loading statement…</div></div>` : '<p>This problem is no longer available in the current database.</p>'}
        ${finished ? `</section><section class="sh-section practice-review detail"><h3>${voidNote ? "Voided" : "Your answer"}</h3>
          ${voidNote ? '' : typedAnswer ? (set.answers[slug] ? `<p class="practice-submitted">${paper ? escapeAttr(set.answers[slug]) : exactAnswerHtml(set.answers[slug], exact)}</p>` : '') : practiceAnswerChoices(set, slug, true)}
          <p class="practice-result">${voidNote ? plainMath(voidNote) : outcome}${correct && (outcome === 'Incorrect' || (mock && outcome === 'Unanswered')) ? ' · Correct answer: ' + correct : ''}</p>
          ${mistakeReviewHtml(p && activity.canMarkMistake(reviewOutcome), {fromPractice:true, practiceSet:set})}
          ${practiceExplanationHtml(p, !paper || !!inlinePaper)}
          ${paper && set.answers[slug] ? `<div class="practice-self"><div class="rand-btns" role="group" aria-label="Check your answer"><button type="button" data-self="Correct" aria-pressed="${set.self?.[slug] === 'Correct'}">I was right</button><button type="button" data-self="Incorrect" aria-pressed="${set.self?.[slug] === 'Incorrect'}">I was wrong</button></div></div>` : ''}
          ${p && !voidNote ? nextStepsHtml(p) : ""}`
          : voidNote ? `<p class="prob-note">Voided · ${plainMath(voidNote)}</p>`
          : p ? `<div class="practice-answer"><h4>Your answer</h4>${typedAnswer ? `<label for="practice-answer">${paper ? 'Your answer, as the paper asks for it' : exactLabel}</label><input id="practice-answer" type="text" maxlength="${paper ? '60' : '120'}" autocomplete="off" aria-describedby="practice-answer-error" value="${escapeAttr(set.answers[slug] || '')}">${practiceMathKeysHtml()}` : practiceAnswerChoices(set, slug, false)}<button type="button" class="practice-answer-clear" id="clear-practice-answer"${set.answers[slug] ? '' : ' disabled'}>Clear answer</button><label class="practice-mark"><input type="checkbox" id="practice-mark" ${set.marks[slug] ? 'checked' : ''}> Mark for review</label></div>` : ''}
        <div class="practice-problem-nav"><button type="button" class="hp-btn hp-btn-soft" data-practice-index="${set.current - 1}" ${canNavigate(set.current - 1) ? '' : 'disabled'}>Previous</button><button type="button" class="hp-btn hp-btn-soft" data-practice-index="${set.current + 1}" ${canNavigate(set.current + 1) ? '' : 'disabled'}>Next</button></div>
      </section></div>`;
    const redraw = () => {
      const active = document.activeElement;
      const selector = active?.id ? '#' + active.id : active?.dataset.practiceAnswer ? `[data-practice-answer="${active.dataset.practiceAnswer}"]` : null;
      renderTopicPracticeSet();
      if (selector) $content.querySelector(selector)?.focus({preventScroll:true});
    };
    const sessionAdvanced = () => {
      if (set.status !== 'finished' && pair?.start === practiceSessions.pairWindow(set)?.start) return false;
      savePractice();
      redraw();
      focusPracticeProblem();
      return true;
    };
    $content.querySelectorAll('[data-practice-index]').forEach(b => b.addEventListener('click', () => {
      const index = Number(b.dataset.practiceIndex);
      if (!canNavigate(index) || (!finished && sessionAdvanced())) return;
      set.current = index;
      if (finished && practiceReviewIndex != null) history.replaceState(history.state, "", `#/practice/set/${id}/review/${set.current + 1}`);
      savePractice();
      redraw();
      focusPracticeProblem();
    }));
    const submitPractice = async onlyPair => {
      if (onlyPair && sessionAdvanced()) return;
      if (set.status === 'finished' || practiceFinishConfirm) return;
      const slots = onlyPair ? set.slugs.slice(pair.start, pair.end) : set.slugs;
      const remaining = answerable.filter(id => slots.includes(id) && !set.answers[id]).length;
      if (remaining) {
        const controller = new AbortController();
        practiceFinishConfirm = controller;
        const confirmed = await app.appConfirm({
          title: `${onlyPair ? 'Submit pair' : 'Finish'} with ${remaining} unanswered problem${remaining === 1 ? '' : 's'}?`,
          text: onlyPair ? 'The next pair opens, and you can’t change these answers after this.' : 'You can’t change your answers after this.',
          ok: onlyPair ? 'Submit pair' : 'Finish and review', signal: controller.signal
        });
        if (practiceFinishConfirm === controller) practiceFinishConfirm = null;
        if (!confirmed) return;
      }
      if (app.topicPracticeSet !== set || set.status === 'finished' || location.hash !== '#/practice/set/' + encodeURIComponent(set.id)) return;
      if (onlyPair) {
        if (!practiceSessions.submitPair(set, pair.start)) { sessionAdvanced(); return; }
        savePractice();
        redraw();
        focusPracticeProblem();
        return;
      }
      practiceSessions.finish(set);
      savePractice();
      redraw();
      window.scrollTo(0, 0);
      updatePageTitle(getRoute()); window.AppAccessibility.focusMain();
    };
    $content.querySelector('#finish-practice')?.addEventListener('click', () => submitPractice(false));
    $content.querySelector('#submit-practice-pair')?.addEventListener('click', () => submitPractice(true));
    const answerChoices = $content.querySelectorAll('[data-practice-answer]');
    const clearAnswer = $content.querySelector('#clear-practice-answer');
    const answerInput = $content.querySelector('#practice-answer');
    // Use the original tap location when the browser snaps a nearby touch to the input or label.
    const outsideControl = (control, {clientX, clientY}) => {
      return [...control.getClientRects()].every(r => clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom);
    };
    answerInput?.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch' && outsideControl(e.currentTarget, e)) e.preventDefault();
    });
    $content.querySelector('label[for="practice-answer"]')?.addEventListener('touchend', e => {
      const tap = e.changedTouches[0];
      if (tap && outsideControl(e.currentTarget, tap)) e.preventDefault();
    }, {passive:false});
    const multi = practiceSessions.allowsMultipleChoices(slug);
    const syncAnswerUI = () => {
      const value = set.answers[slug] || '';
      answerChoices.forEach(b => b.setAttribute('aria-checked', String(multi ? value.includes(b.dataset.practiceAnswer) : b.dataset.practiceAnswer === value)));
      if (clearAnswer) clearAnswer.disabled = !value && !answerInput?.value;
      $content.querySelector('.practice-session-actions > span').textContent = answeredSummary();
      const current = $content.querySelector('[aria-current="step"]');
      current.classList.toggle('practice-answered', !!value);
      current.setAttribute('aria-label', `Problem ${set.current + 1}, ${value ? 'Answered' : 'Unanswered'}${set.marks[slug] ? ', marked for review' : ''}`);
    };
    const updateChoice = value => {
      if (!practiceSessions.answer(set, slug, value, false)) { sessionAdvanced(); return; }
      schedulePracticeSave();
      // Keep the controls mounted so double-click and keyboard clearing remain available.
      syncAnswerUI();
    };
    answerChoices.forEach(b => {
      const choice = b.dataset.practiceAnswer;
      b.addEventListener('click', () => {
        const selected = set.answers[slug] || '';
        if (multi) updateChoice(selected.includes(choice) ? selected.replace(choice, '') : selected + choice);
        else if (selected !== choice) updateChoice(choice);
      });
      if (!multi) b.addEventListener('dblclick', () => { if (set.answers[slug] === choice) updateChoice(''); });
      b.addEventListener('keydown', e => {
        const selected = set.answers[slug] || '';
        if ((e.key === 'Delete' || e.key === 'Backspace') && (multi ? selected.includes(choice) : selected === choice)) {
          e.preventDefault(); updateChoice(selected.replace(choice, ''));
        }
      });
    });
    const showAnswerForm = answerInput && !paper && !finished ? watchAnswerForm(answerInput, slug) : null;
    showAnswerForm?.(true);
    $content.querySelector('#practice-answer')?.addEventListener('input', e => {
      const valid = practiceSessions.answer(set, slug, e.target.value, aime);
      if(sessionAdvanced())return;
      if (showAnswerForm) showAnswerForm(valid);
      else {
        e.target.setAttribute('aria-invalid', String(!valid));
        $content.querySelector('#practice-answer-error').textContent = valid ? '' : 'Use at most 60 characters. This value has not been saved.';
      }
      schedulePracticeSave(); syncAnswerUI();
    });
    if (answerInput) wirePracticeMathKeys(answerInput, paper ? undefined : exact);
    clearAnswer?.addEventListener('click', () => {
      if (!practiceSessions.answer(set, slug, '', aime)) { sessionAdvanced(); return; }
      if (answerInput) {
        answerInput.value = '';
        if (showAnswerForm) showAnswerForm(true);
        else {
          answerInput.setAttribute('aria-invalid', 'false');
          $content.querySelector('#practice-answer-error').textContent = '';
        }
        const preview = $content.querySelector('.practice-answer-preview');
        if (preview) {
          preview.textContent = '';
          preview.closest('.practice-preview').hidden = true;
        }
      }
      schedulePracticeSave(); syncAnswerUI();
      (answerInput || answerChoices[0])?.focus({preventScroll:true});
    });
    $content.querySelector('#practice-mark')?.addEventListener('change', e => { if (sessionAdvanced()) return; set.marks[slug] = e.target.checked; schedulePracticeSave(); const current = $content.querySelector('[aria-current="step"]'); current.classList.toggle('practice-marked', e.target.checked); current.setAttribute('aria-label', `Problem ${practiceProblemNumber(set, set.current)}, ${set.answers[slug] ? 'Answered' : 'Unanswered'}${e.target.checked ? ', marked for review' : ''}`); });
    savePractice();
    if (p && !external && (!paper || inlinePaper)) {
      const pendingChoices = !typedAnswer && !voidNote && !window.MATH_STATEMENTS?.[slug];
      app.showStatement(p, '.practice-set-st', !paper, !finished);
      if (pendingChoices) {
        const route = location.hash;
        app.loadStatements(app.statementFile(p)).then(() => {
          if (location.hash === route && app.topicPracticeSet === set && set.slugs[set.current] === slug &&
              practiceChoiceLabels(slug).join('') !== 'ABCDE') redraw();
        });
      }
    }
    $content.querySelectorAll('[data-self]').forEach(b => b.addEventListener('click', () => {
      const v = b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.self;
      if (!practiceSessions.selfMark(set, slug, v)) return;
      savePractice();
      redraw(); $content.querySelector(`[data-self="${b.dataset.self}"]`)?.focus({ preventScroll: true });
    }));
    if (p && finished && !voidNote) wireMistakeReview($content.querySelector(".practice-review"), p.slug, {
      source: "practice", setId: set.id
    });
    renderMath($content);
    startMockClock(set, pair);
  }
  let practiceTopicIndex;
  function markPaperProblems(set, problems) {
    const paper = problems.filter(paperProblem);
    if (paper.length) set.selfCheck = Object.fromEntries(paper.map(p => [p.slug, true]));
  }
  // A damaged Practice record leaves Arena's "seen before" list without it rather than stopping Arena.
  function answeredPracticeSlugs() {
    try {
      return practiceSessions.read(localStorage).flatMap(set =>
        Object.keys(set.answers).filter(slug => set.answers[slug]));
    } catch (error) { return []; }
  }

  // The problems the student has already worked on, anywhere in the app.
  async function workedProblems() {
    const worked = new Set(app.textbookProblems().map(window.Arena.canonical));
    // Read each source independently so an unavailable history cannot disable the picker.
    try {
      for (const slug of answeredPracticeSlugs()) worked.add(window.Arena.canonical(slug));
    } catch (error) { console.warn("Practice history unavailable", error); }
    try {
      const arena = await window.Arena.read();
      for (const event of arena.events) {
        if (event.outcome !== "unanswered") worked.add(window.Arena.canonical(event.slug));
      }
      const drafts = arena.session?.round?.items || [arena.session?.slot];
      for (const item of drafts) {
        if (item && (item.firstMiss || item.draft || item.outcome === "seen")) worked.add(window.Arena.canonical(item.slug));
      }
    } catch (error) { console.warn("Arena history unavailable", error); }
    return worked;
  }
  async function drawPracticeProblems(pool, requested, form) {
    const worked = await workedProblems();
    const fresh = [], repeats = [], problems = [];
    for (const p of pool) (worked.has(p.identity) ? repeats : fresh).push(p);
    for (const candidates of [fresh, repeats]) {
      const available = [];
      while (candidates.length && problems.length + available.length < requested && form.isConnected) {
        const batch = [];
        const needed = requested - problems.length - available.length;
        while (candidates.length && batch.length < needed) {
          const i = Math.floor(Math.random() * candidates.length);
          batch.push(candidates[i]);
          candidates[i] = candidates[candidates.length - 1];
          candidates.pop();
        }
        await loadPracticeStatements(batch);
        available.push(...batch.filter(hasPracticePrompt));
      }
      problems.push(...problemDifficulty.order(available));
    }
    return problems;
  }

  // How far along a slider is, 0 to 1, for the filled part of its track (css, .rand-diff input).
  const fillSlider = el => el.style.setProperty("--at", (el.value - el.min) / (el.max - el.min || 1));

  // Opened from a recommendation, a set starts at the student's level until they move the slider.
  // The note says so when that level has fewer problems than a usual set, or none near the rating.
  function levelNote(elo, moved, pool) {
    if (!Number.isFinite(elo) || moved || !pool.length) return "";
    if (Math.min(...pool.map(p => Math.abs(p.elo - elo))) > 300) return ` This is the closest level to your rating of ${elo}, but it has no problem near it.`;
    const few = pool.length < 5 ? ` Only ${pool.length === 1 ? "1 problem is" : pool.length + " problems are"} at this level. For a longer set, choose another difficulty or Any.` : "";
    return ` Set near your rating of ${elo}.${few}`;
  }
  function wireTopicPractice(root, initialId, similarTo, elo) {
    const form = root.querySelector("#topic-practice-form");
    if (!form) return;
    const topic = form.elements.topic, count = form.elements.count;
    const suggestions = form.querySelector("#practice-topic-options");
    const status = root.querySelector("#topic-practice-status");
    const difficulty = form.elements.difficulty;
    let generating = false, selectedTopicId = initialId;
    const similar = app.PROBLEM_BY_SLUG[similarTo];
    const original = similar?.identity;
    let desiredCount = similar ? 1 : count.valueAsNumber;
    const topics = practiceTopicIndex ||= window.PracticeTopics.build(window.MATH_TOPIC_TREE, app.PROBLEM_DB, practiceEligible, app.topicProblems);
    const selectedPool = id => {
      const pool = topics.select(id, practiceFamOn);
      return original ? pool.filter(problem => problem.identity !== original) : pool;
    };
    if (initialId) {
      topic.value = topics.nodes.get(initialId).label;
      if (Number.isFinite(similar?.elo)) {
        const pool = selectedPool(initialId);
        const nearest = pool.reduce((best, p) => Number.isFinite(p.elo) && Math.abs(p.elo - similar.elo) < Math.abs(best - similar.elo) ? p.elo : best, Infinity);
        difficulty.value = problemDifficulty.ranges(pool).findIndex(band => band && nearest >= band.low && nearest <= band.high) + 1;
      } else if (Number.isFinite(elo)) difficulty.value = problemDifficulty.levelNear(selectedPool(initialId), elo);
    }
    const leveled = difficulty.value;
    // The pool a topic draws from under the current contest choice, for the browser checks.
    window.MATH_PRACTICE_POOL = id => selectedPool(id).map(p => p.slug);
    const findTopic = () => {
      const selected = topics.nodes.get(selectedTopicId);
      return selected && topic.value === selected.label ? selected : topics.resolve(topic.value);
    };
    function update() {
      const choices = topics.search(topic.value);
      suggestions.innerHTML = choices.map((node,i) => {
        const size = problemDifficulty.filter(selectedPool(node.id), DIFFS[difficulty.valueAsNumber]).length;
        const context = node.path.slice(0, -1).join(' › ');
        return `<button type="button" class="set-find-opt practice-topic-option${i === 0 ? ' is-cur' : ''}" role="option" id="practice-topic-${i}" data-topic-id="${node.id}" aria-selected="${i === 0}"><span class="practice-topic-name">${mathHtml(node.name)}</span><span class="practice-topic-context">${escapeAttr(context)}${context ? ' · ' : ''}${size.toLocaleString('en-US')} problem${size === 1 ? '' : 's'}</span></button>`;
      }).join('');
      renderMath(suggestions);
      const match = findTopic(), pool = matchingProblems();
      count.max = match ? Math.max(1, Math.min(30, pool.length)) : 30;
      count.value = Math.min(desiredCount, Number(count.max));
      [count, difficulty].forEach(fillSlider);
      form.querySelector("#topic-count-value").textContent = count.value;
      form.querySelector("#topic-band-value").textContent = difficultyLabel();
      difficulty.setAttribute("aria-valuetext", difficultyLabel());
      form.querySelector("#topic-band-note").textContent = match
        ? problemDifficulty.describe(selectedPool(match.id), DIFFS[difficulty.valueAsNumber], "this topic") + levelNote(elo, leveled !== difficulty.value || match.id !== initialId, pool)
        : "Choose a topic to see what each difficulty means.";
      let timerNote = "";
      if (similar) {
        const minutes = new Set(pool.filter(p => Number.isFinite(p.elo)).map(p => window.Arena.problemMinutes(p.elo)));
        if (minutes.size) {
          const duration = minutes.size === 1 ? minutes.values().next().value : `${Math.min(...minutes)}–${Math.max(...minutes)}`;
          timerNote = ` For this drill, try ${duration} minutes per problem.`;
        }
      }
      status.textContent = match ? pool.length.toLocaleString("en-US") + " matching problem" + (pool.length === 1 ? "" : "s") + " available" + (match.children.length ? ", including subtopics." : ".") + timerNote
        : topic.value.trim() ? "Choose a topic from the suggestions." : "";
      form.querySelector("button[type=submit]").disabled = generating || !pool.length;
    }
    function difficultyLabel() {
      return problemDifficulty.levels[difficulty.valueAsNumber].label;
    }
    const onFams = () => form.isConnected ? update() : document.removeEventListener("practice-fams", onFams);
    document.addEventListener("practice-fams", onFams);
    function matchingProblems() {
      const match = findTopic(), band = DIFFS[difficulty.valueAsNumber];
      return match ? problemDifficulty.filter(selectedPool(match.id), band) : [];
    }
    // The rows are drawn by update(), with the counts for the chosen contests and difficulty.
    const menu = window.SuggestList(topic, suggestions, {
      suggest: by => { menu.open(); menu.step(by); }, scroll: true,
      choose: (row, i) => { selectedTopicId = row.dataset.topicId; topic.value = topics.nodes.get(selectedTopicId).label; topic.focus({preventScroll:true}); update(); menu.close(); }
    });
    topic.addEventListener('focus', () => { update(); menu.open(); });
    topic.addEventListener('keydown', menu.keys);
    menu.pointer();
    menu.closeOnLeave(form, '.practice-topic-search');
    form.addEventListener('input', e => {
      if (e.target === topic) selectedTopicId = null;
      if (e.target === count) desiredCount = count.valueAsNumber;
      update();
      if (e.target === topic) menu.open(0);
      else if (!suggestions.hidden) menu.open();
    });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const pool = matchingProblems(), requested = count.valueAsNumber;
      if (generating || !pool.length || !Number.isSafeInteger(requested) || requested < 1) return;
      const match = findTopic(), label = match.label, level = difficultyLabel();
      generating = true;
      form.querySelector("fieldset").disabled = true;
      status.textContent = "Loading problem statements…";
      const problems = await drawPracticeProblems(pool, requested, form);
      if (!form.isConnected) return;
      generating = false;
      form.querySelector("fieldset").disabled = false;
      if (!problems.length) { status.textContent = "No statements could be loaded. Try again or choose another topic."; return; }
      app.topicPracticeSet = practiceSessions.create(label, level, problems.map(p => p.slug));
      app.topicPracticeSet.topicId = match.id;
      markPaperProblems(app.topicPracticeSet, problems);
      savePractice();
      location.hash = '#/practice/set/' + app.topicPracticeSet.id;
    });
    update();
  }
  // The card view of Practice a concept builds an untimed set from problems that cite one
  // formula, method or pattern. It draws from the same eligible, twin-free pool as Practice a
  // topic (the Mixed subjects pool) and builds the same kind of saved set; only the choice differs.
  function cardPracticePanelHtml() {
    return `<div class="concept-panel" id="pr-card" role="tabpanel" aria-labelledby="concept-card-tab"${app.practiceConceptMode === "card" ? "" : " hidden"}>
      <p class="practice-panel-intro">Choose one of the reference's cards (a formula, method or pattern) to build an untimed set from the contest problems that use it.</p>
      <form id="card-practice-form" novalidate><fieldset aria-label="Card practice options">
        <label for="card-practice-name">Reference card</label>
        <div class="practice-topic-search"><input id="card-practice-name" class="set-find-input" type="search" placeholder="Search the reference's cards…" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="card-practice-options" aria-describedby="card-practice-status">
        <div id="card-practice-options" class="set-find-list" role="listbox" aria-label="Cards" hidden></div></div>
        ${practiceFamsHtml()}
        <div class="rand-diff"><label for="card-count">Problems</label>
          <input id="card-count" type="range" min="1" max="30" value="5"><output id="card-count-value" for="card-count">5</output></div>
        <div class="rand-diff"><label for="card-band">Difficulty</label>
          <input id="card-band" type="range" min="0" max="5" value="0"><output id="card-band-value" for="card-band">Any</output></div>
        <p class="rand-diff-note" id="card-band-note" aria-live="polite"></p>
        <p id="card-practice-status" role="status"></p>
        <button type="submit" class="hp-btn">Generate set</button>
      </fieldset></form>
    </div>`;
  }
  function wireConceptPractice(root) {
    const bar = root.querySelector('.concept-modes'); if (!bar) return;
    const tabs = [...bar.querySelectorAll('[role="tab"]')];
    function choose(mode, focus=false) {
      app.practiceConceptMode = mode; bar.dataset.mode = mode;
      for (const tab of tabs) {
        const selected = tab.dataset.conceptMode === mode;
        tab.setAttribute('aria-selected', String(selected)); tab.tabIndex = selected ? 0 : -1;
        root.querySelector('#'+tab.getAttribute('aria-controls')).hidden = !selected;
        if (selected && focus) tab.focus();
      }
    }
    tabs.forEach(tab => tab.addEventListener('click', () => choose(tab.dataset.conceptMode)));
    bar.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      choose(e.key === 'Home' ? 'topic' : e.key === 'End' ? 'card' : app.practiceConceptMode === 'topic' ? 'card' : 'topic', true);
    });
  }
  let cardPracticePools = null;
  function wireCardPractice(root, initialId, elo) {
    const form = root.querySelector("#card-practice-form");
    if (!form) return;
    const input = form.querySelector("#card-practice-name"), options = form.querySelector("#card-practice-options");
    const count = form.querySelector("#card-count"), band = form.querySelector("#card-band"), status = form.querySelector("#card-practice-status"), submit = form.querySelector("[type=submit]");
    const plain = name => window.PracticeTopics.label(name);
    // Every card's eligible problems, each shared AMC 10/12 problem once.
    const pools = cardPracticePools ||= (() => {
      practiceTopicIndex ||= window.PracticeTopics.build(window.MATH_TOPIC_TREE, app.PROBLEM_DB, practiceEligible, app.topicProblems);
      const by = {};
      Object.keys(app.PROBLEMS_BY_CARD).forEach(id => { const ps = app.PROBLEMS_BY_CARD[id].filter(practiceEligible); if (ps.length && BY_ID[id]) by[id] = ps; });
      return by;
    })();
    // One search over every kind of card (owner, 2026-11-14); each suggestion names its kind.
    const KIND_NAME = { formula: "Formula", method: "Method", pattern: "Pattern" };
    let chosen = initialId, choices = [], desired = count.valueAsNumber, generating = false;
    if (chosen) input.value = plain(BY_ID[chosen].formula.name);
    const selectedPool = id => practiceTopicIndex.unique((pools[id] || []).filter(practiceFamOn));
    // Ordered by the number shown beside each card (shared AMC 10/12 problems counted once), then by name.
    const allCards = () => { const n = new Map(Object.keys(pools).map(id => [id, selectedPool(id).length]));
      return Object.keys(pools).sort((a, b) => n.get(b) - n.get(a) || plain(BY_ID[a].formula.name).localeCompare(plain(BY_ID[b].formula.name))); };
    if (chosen && Number.isFinite(elo)) band.value = problemDifficulty.levelNear(selectedPool(chosen), elo);
    const leveled = band.value;
    const level = () => problemDifficulty.levels[band.valueAsNumber].label;
    const pool = () => chosen ? problemDifficulty.filter(selectedPool(chosen), DIFFS[band.valueAsNumber]) : [];
    const menu = window.SuggestList(input, options, {
      suggest, scroll: true,
      choose: (row, i) => { chosen = choices[i]; input.value = plain(BY_ID[chosen].formula.name); update(); input.focus({ preventScroll: true }); menu.close(); }
    });
    // Nothing is offered until something is typed (owner, 2026-11-11). Then the cards whose names
    // contain the words, names that start with them first and the most used next; after them the
    // reference search's own answers among these cards (owner, 2026-11-15: a typo, a keyword or a
    // plain description, "pythagoren", "ways to choose", "angle half split", still finds the card).
    function suggest() {
      const q = input.value.trim().toLowerCase();
      if (!q || (chosen && plain(BY_ID[chosen].formula.name).toLowerCase() === q)) { choices = []; menu.show(""); return; }
      const ids = allCards(), name = id => plain(BY_ID[id].formula.name).toLowerCase();
      const named = ids.filter(id => name(id).includes(q)).sort((a, b) => name(b).startsWith(q) - name(a).startsWith(q));
      let found = [];
      if (named.length < 8) {
        try { found = searchFormulas(input.value, { only: new Set(ids) }).results.map(e => e.formula.id).filter(id => pools[id] && !named.includes(id)); }
        catch (err) { found = []; }
      }
      choices = named.concat(found).slice(0, 8);
      menu.show(choices.map((id, i) => { const n = problemDifficulty.filter(selectedPool(id), DIFFS[band.valueAsNumber]).length;
        return `<button type="button" class="set-find-opt practice-topic-option" id="card-practice-${i}" role="option" aria-selected="false"><span class="practice-topic-name">${BY_ID[id].formula.name}</span><span class="practice-topic-context">${KIND_NAME[kindOf(BY_ID[id].formula)] || "Card"} · ${n.toLocaleString("en-US")} problem${n === 1 ? "" : "s"}</span></button>`; }).join(""));
      renderMath(options);
    }
    function update() {
      const ps = pool();
      count.max = chosen ? Math.max(1, Math.min(30, ps.length)) : 30;
      count.value = Math.min(desired, Number(count.max));
      [count, band].forEach(fillSlider);
      form.querySelector("#card-count-value").textContent = count.value;
      form.querySelector("#card-band-value").textContent = level();
      band.setAttribute("aria-valuetext", level());
      form.querySelector("#card-band-note").textContent = chosen
        ? problemDifficulty.describe(selectedPool(chosen), DIFFS[band.valueAsNumber], "this card") + levelNote(elo, leveled !== band.value || chosen !== initialId, ps)
        : "Choose a card to see what each difficulty means.";
      status.textContent = chosen ? `${ps.length.toLocaleString("en-US")} matching problem${ps.length === 1 ? "" : "s"} available.` : input.value.trim() ? "Choose a card from the suggestions." : "";
      submit.disabled = generating || !ps.length;
    }
    input.addEventListener("focus", suggest);
    input.addEventListener("input", () => { chosen = null; update(); suggest(); });
    input.addEventListener("keydown", menu.keys);
    menu.pointer();
    menu.closeOnLeave(form, "#card-practice-form .practice-topic-search");
    count.addEventListener("input", () => { desired = count.valueAsNumber; update(); });
    band.addEventListener("input", update);
    const onFams = () => form.isConnected ? update() : document.removeEventListener("practice-fams", onFams);
    document.addEventListener("practice-fams", onFams);
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const ps = pool(), requested = count.valueAsNumber;
      if (generating || !chosen || !ps.length || !Number.isSafeInteger(requested) || requested < 1) return;
      const id = chosen, label = plain(BY_ID[id].formula.name), lv = level();
      generating = true; form.querySelector("fieldset").disabled = true; status.textContent = "Loading problem statements…";
      const problems = await drawPracticeProblems(ps, requested, form);
      if (!form.isConnected) return;
      generating = false; form.querySelector("fieldset").disabled = false;
      if (!problems.length) { status.textContent = "No statements could be loaded. Try again or choose another card."; return; }
      app.topicPracticeSet = practiceSessions.create(label, lv, problems.map(p => p.slug));
      app.topicPracticeSet.cardId = id;
      markPaperProblems(app.topicPracticeSet, problems);
      savePractice();
      location.hash = "#/practice/set/" + app.topicPracticeSet.id;
    });
    update();
  }

  return {
    cancelPracticeFinishConfirm, isMock, practiceSetLabel, hasMockAnswer, isVoidedProblem, externalPracticePrompt,
    practiceEligible, practiceFamsHtml, pastPapers, exactAnswerHtml, practiceMathKeysHtml, wirePracticeMathKeys, watchAnswerForm,
    mockPracticePanelHtml, wireMockPractice, savePractice, pausePractice, onPracticeSet, pullPractice,
    pastPracticeHtml, wirePracticeHistory, studyEventIncluded, studyReviewHash, mistakeReviewHtml,
    studyTypeFilterHtml, nextStepsHtml, wireMistakeReview, practiceExplanationHtml, practiceExactLabel,
    practiceAnswerChoices, answerBreakdown, studyItem, studyTasksHtml, notifyStudyUpdate, wireResultStudy, practiceInsightsHtml,
    practiceResultRow, practiceResultsHtml, oldNamesNote, renderTopicPracticeSet, markPaperProblems,
    answeredPracticeSlugs, wireTopicPractice, cardPracticePanelHtml, wireConceptPractice, wireCardPractice
  };
};
