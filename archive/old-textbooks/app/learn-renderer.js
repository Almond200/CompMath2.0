// The old Learn renderer, cut from js/app.js when the new textbooks replaced the thirteen earlier ones
// (2026-12-23). It is an excerpt of the app's own function scope, not a file that runs by itself.

  // ---------- Learn: books, chapters, lessons and reviews (PLAN step L5, CONVENTIONS §14) ----------
  // The shelf (js/data/learn/shelf.js) gives every book, chapter and lesson its code and title;
  // a written chapter is a file js/data/learn/<book>/<code>.js that fills window.MATH_LEARN[code]
  // with each lesson's prose, checks and problems, and the chapter's review. A lesson with no
  // entry there shows as "Not written yet".
  const LEARN_SHELF = window.MATH_LEARN_SHELF || [];
  const learnSummary = window.MATH_LEARN_SUMMARY;
  const learnLessonSummary = (c, l) => learnSummary[c.code]?.lessons[l.code];
  const learnChapterData = c => (window.MATH_LEARN || {})[c.code] || null;
  const learnLessonData = (c, l) => { const d = learnChapterData(c); return d && d.lessons && d.lessons[l.code] || null; };
  const learnReview = c => { const d = learnChapterData(c); return d && Array.isArray(d.review) ? d.review : []; };
  // The chapter structure of the pilot (owner, 2026-10-31; C5 first): X.1 is the chapter's
  // Introduction and its opening page, the lessons follow, the last lesson is the Summary (with
  // Problem Solving Strategies), and two pages close the chapter: Review Problems (mostly
  // comprehension) and Challenge Problems (contest problems, or our own). A chapter whose first
  // lesson is not an Introduction keeps the old overview page and chapter review.
  const learnHasIntro = c => !!(c && c.lessons[0] && (c.lessons[0].title === "Introduction" || c.kind === "reference" && c.lessons[0].title === "Overview") && learnLessonSummary(c, c.lessons[0]));
  const LEARN_END = { review: "Review Problems", challenge: "Challenge Problems" };
  const learnEndSet = (c, kind) => {
    const d = learnChapterData(c), x = d && (kind === "review" ? d.reviewProblems : d.challenge);
    return x ? { exercises: x.exercises || [], problems: x.problems || [] } : null;
  };
  const learnEndCount = (c, kind) => learnSummary[c.code]?.[kind] || 0;
  // Review Problems and Challenge Problems are numbered on from the Summary: C5.8 and C5.9 (owner, 2026-10-31).
  const learnEndCode = (c, kind) => c.code + "." + (c.lessons.length + (kind === "challenge" && learnEndCount(c, "review") ? 2 : 1));
  // #/learn/<book>, then /<code in lower case>, then /<lesson number> or /review.
  function learnHash(b, c, page) {
    if (c && String(page) === "1" && learnHasIntro(c)) page = null;
    return "#/learn/" + b.id + (c ? "/" + c.code.toLowerCase() + (page != null ? "/" + page : "") : "");
  }
  const lessonNum = l => l.code.split(".")[1];
  function learnRoute(hash) {
    const how = hash.match(/^#\/learn\/([\w-]+)\/how-to-use$/);
    if (how) {
      const book = LEARN_SHELF.find(b => b.id === how[1]);
      return book ? { type: "learn", book, chapter: null, lesson: null, howto: true, key: how[1] + "/how-to-use" } : null;
    }
    const m = hash.match(/^#\/learn\/([\w-]+)(?:\/([a-z]\d+)(?:\/(\d+|review|challenge))?)?$/);
    if (!m) return null;
    const book = LEARN_SHELF.find(b => b.id === m[1]);
    if (!book) return null;
    const chapter = m[2] ? book.chapters.find(c => c.code.toLowerCase() === m[2]) : null;
    if (m[2] && !chapter) return null;
    const end = m[3] === "review" || m[3] === "challenge" ? m[3] : null;
    if (end === "challenge" && !learnEndCount(chapter, "challenge")) return null;
    let lesson = m[3] && !end ? chapter.lessons.find(l => lessonNum(l) === m[3]) : null;
    if (m[3] && !end && !lesson) return null;
    // A chapter with an Introduction opens on it.
    if (chapter && !m[3] && learnHasIntro(chapter)) lesson = chapter.lessons[0];
    return { type: "learn", book, chapter, lesson, review: end === "review", challenge: end === "challenge", key: m.slice(1).filter(Boolean).join("/") };
  }
  const learnProblem = ref => PROBLEM_BY_SLUG[problemSlug(ref)] || null;

  // Progress lives in one localStorage key, "mq-learn", which Export and Import carry
  // (PROGRESS_KEYS). Reading a lesson, answering a check and working a problem are kept apart,
  // and a solution that was shown never counts as solved.
  const liveProgress = window.TextbookProgress.open("mq-learn", toast);
  const learnProgress = liveProgress.get;
  const saveLearn = liveProgress.save;

  const learnLevelSlug = lv => lv.toLowerCase().replace(/\s+/g, "");
  const learnLevelHtml = c => c.level ? `<span class="lb-level lb-${learnLevelSlug(c.level)}">${c.level}</span>` : "";

  // One line per lesson: its code and title, a link once it is written, and a tick once read.
  function learnLessonRow(b, c, l, current) {
    // A lesson's own importance (owner, 2026-10-31): the chapter's tag is the concept's overall
    // importance, and each lesson carries its own, except the Introduction and the Summary.
    const inner = `<span class="lb-code">${l.code}</span><span class="lb-title">${escapeAttr(l.title)}</span>${l.level ? learnLevelHtml(l) : ""}`;
    if (!learnLessonSummary(c, l)) return `<li class="lb-lesson">${inner}<span class="lb-soon">Not written yet</span></li>`;
    return `<li class="lb-lesson${current ? " is-current" : ""}"><a href="${learnHash(b, c, lessonNum(l))}"${current ? ` aria-current="page"` : ""}>${inner}</a></li>`;
  }
  function learnReviewRow(b, c, current) {
    if (learnHasIntro(c)) return ["review", "challenge"].map(k => {
      const n = learnEndCount(c, k);
      return n ? `<li class="lb-lesson lb-review-row"><a href="${learnHash(b, c, k)}"><span class="lb-code">${learnEndCode(c, k)}</span><span class="lb-title">${LEARN_END[k]}</span></a></li>` : "";
    }).join("");
    const n = learnSummary[c.code]?.legacyReview || 0;
    if (!n) return "";
    return `<li class="lb-lesson lb-review-row${current ? " is-current" : ""}"><a href="${learnHash(b, c, "review")}"${current ? ` aria-current="page"` : ""}><span class="lb-code">${c.code}</span><span class="lb-title">Chapter review</span></a></li>`;
  }

  // ---------- Book covers and the book view ----------
  // Each book has a cover: a coloured rectangle with its series, title, a drawn motif and its
  // size. The Learn page shows the five covers; pressing one opens the book, whose pages (the
  // contents, a chapter, a lesson, a review) share a sidebar holding the whole table of contents.
  const BOOK_MOTIFS = {
    // an arch from one bank to the other
    // a parabola on its axes
    "aime-algebra": `<path d="M8 70 H92 M50 92 V8" /><path d="M20 18 Q50 118 80 18" />`,
    // twelve residues round a clock
    "aime-number-theory": `<circle cx="50" cy="50" r="34" />${Array.from({ length: 12 }, (_, k) => `<circle cx="${(50 + 34 * Math.sin(k * Math.PI / 6)).toFixed(1)}" cy="${(50 - 34 * Math.cos(k * Math.PI / 6)).toFixed(1)}" r="${k % 3 ? 2.6 : 4.2}" class="mf" />`).join("")}<path d="M50 50 L50 24 M50 50 L68 60" />`,
    // a triangle in its circumcircle
    "aime-geometry": `<circle cx="50" cy="52" r="36" /><path d="M50 16 L19 70 L83 66 Z" /><path d="M50 16 L51 68" />`,
    // a function graph crossing its axes
    "amc-algebra": `<path d="M14 64 H86 M40 14 V86" class="mg" /><path d="M16 82 Q40 10 62 50 T86 30" />`,
    // a factor tree
    "amc-number-theory": `<path d="M50 20 L32 46 M50 20 L68 46 M68 46 L56 74 M68 46 L80 74" /><circle cx="50" cy="20" r="5" class="mf" /><circle cx="32" cy="48" r="5" class="mf" /><circle cx="68" cy="46" r="4" /><circle cx="56" cy="76" r="5" class="mf" /><circle cx="80" cy="76" r="5" class="mf" />`,
    // a die face
    "amc-counting": `<rect x="22" y="22" width="56" height="56" rx="10" />${[[36,36],[64,36],[50,50],[36,64],[64,64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="mf" />`).join("")}`,
    // a right triangle with a square on its hypotenuse corner
    "amc-geometry": `<path d="M20 78 H80 V30 Z" /><path d="M72 78 V70 H80" class="mg" /><circle cx="50" cy="54" r="12" />`,
    // a domino row falling: induction
    "olympiad-proofs": `${[20, 38, 56, 74].map((x, k) => `<rect x="${x}" y="${30 + k * 4}" width="8" height="40" rx="2" transform="rotate(${k === 3 ? 0 : -18} ${x + 4} 74)" />`).join("")}<path d="M12 78 H88" class="mg" />`,
    // the curves of y = x and y = x^2 between 0 and 1
    "olympiad-algebra": `<path d="M16 84 H84 M16 84 V16" class="mg" /><path d="M16 84 L84 16" /><path d="M16 84 Q50 84 84 16" />`,
    // a prime spiral of dots
    "olympiad-number-theory": `${[[50,50],[62,50],[62,38],[50,38],[38,38],[38,50],[38,62],[50,62],[62,62],[74,62],[74,50],[74,38],[74,26],[62,26]].map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="${[1,2,4,6,10,12].includes(k) ? 4.5 : 2.2}" class="mf" />`).join("")}`,
    // a small graph: a 5-cycle with a star inside
    "olympiad-combinatorics": `${Array.from({ length: 5 }, (_, k) => [50 + 32 * Math.sin(2 * Math.PI * k / 5), 52 - 32 * Math.cos(2 * Math.PI * k / 5)]).map(([x, y], k, a) => `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${a[(k + 2) % 5][0].toFixed(1)} ${a[(k + 2) % 5][1].toFixed(1)}" /><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="mf" />`).join("")}`,
    // a triangle with its circumcircle and incircle
    "olympiad-geometry": `<circle cx="50" cy="50" r="36" /><path d="M50 14 L18 68 L82 68 Z" /><circle cx="50" cy="51" r="16" />`,
    // a lattice path on a grid
    "aime-counting": `${[14, 32, 50, 68, 86].map(v => `<path d="M14 ${v} H86 M${v} 14 V86" class="mg" />`).join("")}<path d="M14 86 H32 V68 H68 V32 H86 V14" />`
  };
  function bookParts(b) {
    const m = b.title.match(/^AIME (.+)$/);
    if (m) return { series: "AIME", name: m[1] };
    if (/^amc-/.test(b.id)) return { series: "AMC 10 & 12", name: b.title.replace(/^AMC /, "") };
    const o = b.title.match(/^Olympiad (.+)$/);
    if (o) return { series: "Olympiad", name: o[1] };
    return { series: "Foundations", name: b.title };
  }
  const learnWrittenIn = b => b.chapters.reduce((n, c) => n + (c.kind === "reference" ? 0 : c.lessons.filter(l => learnLessonSummary(c, l)).length), 0);
  const learnLessonsIn = b => b.chapters.reduce((n, c) => n + (c.kind === "reference" ? 0 : c.lessons.length), 0);
  function bookCoverHtml(b, size) {
    const { series, name } = bookParts(b);
    return `<span class="bk-cover bk-${b.id} bk-${size}" aria-hidden="true">
        <span class="bk-series">${escapeAttr(series)}</span>
        <span class="bk-name${/ & /.test(name) ? " bk-name-amp" : ""}${/\S{12,}/.test(name) ? " bk-name-long" : ""}">${escapeAttr(name).replace(/ &amp; /g, "\u00a0&amp; ")}</span>
        <svg class="bk-motif" viewBox="0 0 100 100">${BOOK_MOTIFS[b.id] || ""}</svg>
        ${size === "s" ? "" : `<span class="bk-size">${b.chapters.length} chapters &middot; ${learnLessonsIn(b)} lessons</span>`}
      </span>`;
  }
  // More than two rows of books fold away behind a "Show all" button (owner, 2026-10-31); the
  // number of columns comes from the grid itself, so the cut follows the screen width.
  let showAllBooks = false, shelfFit = null;
  function wireShelfMore(root) {
    const grid = root.querySelector(".bk-shelf-m"), btn = root.querySelector("#bk-more");
    shelfFit = null;
    if (!grid || !btn) return;
    const tiles = Array.from(grid.children);
    shelfFit = () => {
      if (!grid.isConnected) return;
      tiles.forEach(t => { t.hidden = false; });
      // Rows are counted from where the tiles actually sit; the button exists only past two rows.
      const tops = [...new Set(tiles.map(t => t.offsetTop))].sort((a, b) => a - b);
      const keep = tops.length > 2 ? tiles.filter(t => t.offsetTop <= tops[1]).length : tiles.length;
      const extra = tiles.length - keep;
      btn.hidden = extra <= 0;
      if (extra <= 0) { btn.textContent = ""; return; }
      if (!showAllBooks) tiles.slice(keep).forEach(t => { t.hidden = true; });
      btn.setAttribute("aria-expanded", String(showAllBooks));
      btn.textContent = showAllBooks ? "Show fewer" : `Show ${extra} more textbook${extra === 1 ? "" : "s"}`;
    };
    btn.addEventListener("click", () => { showAllBooks = !showAllBooks; shelfFit(); });
    requestAnimationFrame(shelfFit);
  }
  window.addEventListener("resize", () => { if (shelfFit) shelfFit(); });
  // The shelf on the Learn page (and, smaller, on the home page).
  function learnCoversHtml(size) {
    return `<div class="bk-shelf bk-shelf-${size}">${LEARN_SHELF.map(b => `
        <a class="bk-tile" href="${learnHash(b)}" aria-label="${escapeAttr(b.title)}">
          ${bookCoverHtml(b, size)}
          ${size === "s" ? "" : `<span class="bk-tile-role">${escapeAttr(b.role.charAt(0).toUpperCase() + b.role.slice(1))}.</span>`}
        </a>`).join("")}</div>`;
  }
  function learnShelfHtml() {
    return `<section class="sh-section" id="learn-books">
        <h3>Textbooks</h3>
        <p class="learn-note">Books from the AMC to the AIME and on to olympiads. Open one to see its chapters and lessons; each lesson teaches from the cards and ends with contest problems.</p>
        ${learnCoversHtml("m")}
        <button type="button" class="show-more-btn bk-more" id="bk-more" hidden></button>
      </section>`;
  }
  // Where to pick up: the lesson after the last one read, else the first written lesson.
  function learnLessonByCode(code) {
    for (const b of LEARN_SHELF) for (const c of b.chapters) for (const l of c.lessons) if (l.code === code) return { b, c, l };
    return null;
  }
  function learnContinue() {
    const prog = learnProgress();
    const all = [];
    LEARN_SHELF.forEach(b => b.chapters.filter(c => c.kind !== "reference").forEach(c => c.lessons.forEach(l => { if (learnLessonSummary(c, l)) all.push({ b, c, l }); })));
    if (!all.length) return null;
    // Continue opens the most recent lesson, regardless of its visit count.
    const last = prog.last && learnLessonByCode(prog.last);
    if (last && last.c.kind !== "reference" && learnLessonSummary(last.c, last.l)) return Object.assign({ again: true }, last);
    return all[0];
  }

  // The book view (owner, 2026-10-31, modelled on the way an online textbook is read): a slim
  // rail of chapter tabs on the left (C for the contents, then each chapter's number; hovering a
  // tab names the chapter), two title bars over the page, the chapter's and the page's, each with
  // arrows to step back and forward, and Previous, Back to Top and Next at the bottom.
  // Every page of a book sits in one order: for each chapter, its overview, its lessons, then its
  // review. The arrows and the bottom links walk that order.
  function learnPages(b) {
    const out = [];
    b.chapters.forEach(c => {
      if (learnHasIntro(c)) {
        c.lessons.forEach(l => out.push({ c, l, page: lessonNum(l) }));
        ["review", "challenge"].forEach(k => { if (learnEndCount(c, k)) out.push({ c, page: k, end: k, review: k === "review" }); });
        return;
      }
      out.push({ c, page: null });
      c.lessons.forEach(l => out.push({ c, l, page: lessonNum(l) }));
      if (learnSummary[c.code]?.legacyReview) out.push({ c, page: "review", review: true });
    });
    return out;
  }
  const learnPageLabel = x => x.label ? x.label : x.l ? `${x.l.code} ${escapeAttr(x.l.title)}` : x.end ? `${learnEndCode(x.c, x.end)} ${LEARN_END[x.end]}` : x.review ? `${x.c.code} Chapter Review` : `${x.c.code} Overview`;
  function learnArrow(href, dir, label) {
    const icon = uiIcon(dir < 0 ? "chevron-left" : "chevron-right");
    return href ? `<a class="bk-arrow" href="${href}" aria-label="${dir < 0 ? "Previous" : "Next"}: ${escapeAttr(label.replace(/<[^>]*>/g, ""))}" title="${escapeAttr(label.replace(/<[^>]*>/g, "").replace(/\$/g, ""))}">${icon}</a>`
      : `<span class="bk-arrow is-off" aria-hidden="true">${icon}</span>`;
  }
  // Each chapter tab is also a scrubber (owner, 2026-10-31, after the way an online textbook's
  // rail works): the tab is split by height into the chapter's pages (overview, lessons, review),
  // pointing or pressing at a height names that page, and a click or a release opens it. Every
  // tab is the same height, with no markers (owner, 2026-10-31).
  function learnRailHtml(b, c) {
    const pages = learnPages(b);
    const tab = ch => {
      const ps = pages.filter(x => x.c === ch), cur = ch === c;
      const tips = ps.map((x, i) => `<span class="bk-tip-p" data-i="${i}" hidden>${learnPageLabel(x)}</span>`).join("");
      const ticks = ps.map((x, i) => `<i data-href="${learnHash(b, x.c, x.page)}"></i>`).join("");
      return `<a class="bk-tab bk-scrub${cur ? " is-current" : ""}" href="${learnHash(b, ch)}"${cur ? ` aria-current="page"` : ""}><span class="bk-tab-n">${ch.code.slice(1)}</span><span class="bk-ticks" aria-hidden="true">${ticks}</span><span class="bk-tip"><span class="bk-tip-ch">${ch.code} ${escapeAttr(ch.title)}</span>${tips}</span></a>`;
    };
    return `<nav class="bk-rail" aria-label="Chapters">
        <a class="bk-tab bk-scrub${!c ? " is-current" : ""}" href="${learnHash(b)}"${!c ? ` aria-current="page"` : ""}><span class="bk-tab-n">C</span><span class="bk-ticks" aria-hidden="true"><i data-href="${learnHash(b)}" data-w="3"></i><i data-href="${learnHash(b)}/how-to-use" data-w="1"></i></span><span class="bk-tip"><span class="bk-tip-ch">Contents and Introduction</span><span class="bk-tip-p" data-i="0" hidden>Contents</span><span class="bk-tip-p" data-i="1" hidden>How to Use This Book</span></span></a>
        ${b.chapters.map(tab).join("")}
      </nav>`;
  }
  function wireLearnRail(root) {
    const rail = root.querySelector(".bk-rail");
    if (!rail) return;
    let live = null, press = null;
    const clear = () => {
      if (!live) return;
      live.tab.classList.remove("is-scrub");
      live.tab.querySelectorAll(".bk-tip-p").forEach(p => { p.hidden = true; });
      live.tab.href = live.home;
      live = null;
    };
    const pick = (x, y) => {
      const el = document.elementFromPoint(x, y), tab = el && el.closest(".bk-scrub");
      if (!tab || !rail.contains(tab)) { clear(); return; }
      const ticks = tab.querySelectorAll(".bk-ticks i");
      const r = tab.getBoundingClientRect();
      // A tick's share of the tab is its data-w (default 1): on the C tab, Contents takes three quarters
      // and How to Use This Book one quarter (owner, 2026-11-01).
      const ws = [...ticks].map(t => +t.dataset.w || 1), f = (y - r.top) / r.height * ws.reduce((a, w) => a + w, 0);
      let i = 0;
      for (let acc = ws[0]; i < ws.length - 1 && f >= acc; acc += ws[++i]);
      if (!live || live.tab !== tab) { clear(); live = { tab, home: tab.getAttribute("href") }; }
      if (live.i === i) return;
      live.i = i;
      tab.classList.add("is-scrub");
      tab.querySelectorAll(".bk-tip-p").forEach(p => { p.hidden = +p.dataset.i !== i; });
      tab.href = ticks[i].dataset.href;
    };
    rail.addEventListener("pointermove", e => { if (e.pointerType === "mouse" || press) pick(e.clientX, e.clientY); });
    rail.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") clear(); });
    // A press on a touch screen: the finger slides along the rail and the page under it opens on release.
    rail.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse") return;
      press = e.pointerId;
      try { rail.releasePointerCapture(e.pointerId); } catch (_) {}
      pick(e.clientX, e.clientY);
    });
    rail.addEventListener("pointerup", e => {
      if (press !== e.pointerId) return;
      press = null;
      const go = live && live.tab.getAttribute("href");
      clear();
      if (go) { e.preventDefault(); location.hash = go.replace(/^#/, ""); }
    });
    rail.addEventListener("pointercancel", () => { press = null; clear(); });
    rail.addEventListener("click", e => { if (e.pointerType && e.pointerType !== "mouse") e.preventDefault(); });
  }
  let bookSearchSerial = 0;
  function bookSearchHtml(place) {
    const id = 'book-search-' + place + '-' + (++bookSearchSerial);
    return `<div class="book-search set-find"><input class="set-find-input" type="search" placeholder="Search this book..." aria-label="Search this book" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}" autocomplete="off" spellcheck="false"><div class="set-find-list" id="${id}" role="listbox" hidden></div></div>`;
  }
  // Book search: one ranked list of chapters, single lessons, Index entries and glossary
  // terms, each result carrying its chapter `c` (a lesson's own chapter; for a glossary term,
  // the chapter where the index first locates it). An exact chapter title still ranks first.
  function bookSearchRanker(b) {
    const stop = new Set('a an the how to do i can find learn about chapter lesson book this with of in on for and or is are what does use using where me please want looking look understand explain help'.split(' ').map(normWord));
    const tokens = text => wordsOf(String(text).replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&')).filter(w => !stop.has(w));
    const cardText = d => (d?.cards || []).map(id => BY_ID[typeof id === 'string' ? id : id.id]?.formula).filter(Boolean)
      .map(f => f.name + ' ' + (f.keywords || []).join(' ')).join(' ');
    const index = (window.MATH_BOOK_INDEX || {})[b.id] || [];
    const indexFor = test => tokens(index.filter(e => e.lessons.some(test)).map(e => e.term + ' ' + e.aliases.join(' ')).join(' '));
    const entries = [];
    b.chapters.forEach(c => {
      const lessons = c.lessons.map(l => ({ l, d: learnLessonData(c, l) }));
      const ref = c.kind === 'reference';
      entries.push({ kind: 'chapter', c, phrase: tokens(c.title).join(' '), bonus: 100.5,
        fields: [[new Set(tokens(c.code + ' ' + c.title)), 12], [new Set(tokens(c.lessons.map(l => l.title).join(' '))), 8],
          [new Set(tokens(lessons.map(({ d }) => cardText(d)).join(' '))), 5], [new Set(indexFor(code => code.startsWith(c.code + '.'))), 0.8],
          [new Set(ref ? [] : tokens(lessons.map(({ d }) => d?.body || '').join(' '))), 1]] });
      lessons.forEach(({ l, d }) => {
        if (/^(Introduction|Summary)$/.test(l.title)) return;
        entries.push({ kind: 'lesson', c, l, phrase: tokens(l.title).join(' '), bonus: 95,
          fields: [[new Set(tokens(l.code + ' ' + l.title)), 12], [new Set(tokens(cardText(d))), 5],
            [new Set(indexFor(code => code === l.code)), 4], [new Set(ref ? [] : tokens(d?.body || '')), 1]] });
      });
    });
    // Glossary terms, read from the generated Glossary page: <dfn>Term</dfn>. Definition ...
    const notes = b.chapters.find(c => c.kind === 'reference');
    const glossaryLesson = notes && notes.lessons.find(l => l.title === 'Glossary');
    const glossaryBody = glossaryLesson && learnLessonData(notes, glossaryLesson)?.body || '';
    let dfnIndex = 0;
    for (const m of glossaryBody.matchAll(/<dfn>([^<]+)<\/dfn>\.?\s*([^\n]*)/g)) {
      const dfnAt = dfnIndex++;
      const term = m[1].replace(/&amp;/g, '&'), entry = index.find(e => e.term === term);
      const home = entry && b.chapters.find(c => c !== notes && entry.lessons.some(code => code.startsWith(c.code + '.')));
      const aliases = entry ? entry.aliases : [];
      const first = m[2].replace(/<[^>]*>/g, '').match(/^.*?[.!?](?=\s|$)/);
      entries.push({ kind: 'glossary', c: home || notes, l: glossaryLesson, term, dfnAt, snippet: (first ? first[0] : m[2]).slice(0, 160),
        phrase: tokens(term).join(' '), aliases, aliasPhrases: aliases.map(a => [...new Set(tokens(a))].join(' ')), bonus: 90,
        fields: [[new Set(tokens(term)), 11]] });
    }
    const indexLesson = notes && notes.lessons.find(l => l.title === 'Index');
    if (indexLesson) index.forEach((entry, indexAt) => {
      const aliases = entry.aliases || [];
      entries.push({ kind:'index', c:notes, l:indexLesson, term:entry.term, indexAt,
        snippet:`${entry.lessons.length} lesson reference${entry.lessons.length === 1 ? '' : 's'} in this book.`,
        phrase:tokens(entry.term).join(' '), aliases, aliasPhrases:aliases.map(a => [...new Set(tokens(a))].join(' ')), bonus:85,
        fields:[[new Set(tokens(entry.term)), 11]] });
    });
    const KIND_ORDER = { chapter: 0, lesson: 1, glossary: 2, index: 3 };
    const rank = query => {
      const chapterNumber = query.trim().match(/^(?:chapter\s*|([a-z]))?(\d+)$/i);
      if (chapterNumber) return entries.filter(e => e.kind === 'chapter' && +e.c.code.slice(1) === +chapterNumber[2] && (!chapterNumber[1] || e.c.code[0].toLowerCase() === chapterNumber[1].toLowerCase()));
      const lessonCode = query.trim().match(/^([a-z])(\d+)\.(\d+)$/i);
      if (lessonCode) return entries.filter(e => e.kind === 'lesson' && e.l.code.toLowerCase() === query.trim().toLowerCase());
      const q = [...new Set(tokens(query))];
      if (!q.length) return [];
      const joined = q.join(' ');
      const ranked = entries.map(entry => {
        let score = 0, matched = 0;
        q.forEach(token => {
          let best = 0;
          for (const [field, weight] of entry.fields) {
            for (const variant of expandToken(token)) {
              const factor = variant === token ? 1 : 0.7;
              if (field.has(variant)) best = Math.max(best, weight * factor);
              else if (variant.length >= 3 && [...field].some(w => w.startsWith(variant))) best = Math.max(best, weight * factor * 0.8);
              else if (variant === token && token.length >= 4 && [...field].some(w => fuzzy(w, token))) best = Math.max(best, weight * 0.5);
            }
          }
          if (best) matched++;
          score += best;
        });
        // Reference terms require every query word, or a complete alias match.
        const alias = (entry.kind === 'glossary' || entry.kind === 'index') && entry.phrase !== joined ? entry.aliases[entry.aliasPhrases.indexOf(joined)] : null;
        if (alias) { score = 11 * q.length; matched = q.length; }
        const exact = entry.phrase === joined || !!alias;
        return { ...entry, alias, score: score * matched / q.length + (exact ? entry.bonus : 0), matched };
      }).filter(e => e.kind === 'glossary' || e.kind === 'index' ? e.matched === q.length : e.matched >= Math.ceil(q.length * 0.6))
        .map((e, i) => ({ e, i })).sort((a, z) => z.e.score - a.e.score || KIND_ORDER[a.e.kind] - KIND_ORDER[z.e.kind] || a.i - z.i).map(x => x.e);
      // An Index entry is a route to the book's list of locations, below the first two direct results when available.
      const direct = ranked.filter(entry => entry.kind !== 'index').slice(0, 2);
      return [...direct, ...ranked.filter(entry => !direct.includes(entry))].slice(0, 8);
    };
    return rank;
  }
  // A page-local suggestion list stays open while its field scrolls out of view: it sits
  // under the sticky navigation (z-index 20 against 50), so scrolling back finds it still
  // there. It closes only when its field is no longer rendered. Shared by Settings, the
  // practice topics and both book fields.
  function dismissOccludedSearchSuggestions() {
    document.querySelectorAll('.set-find-list:not([hidden])').forEach(list => {
      const input = list.parentElement.querySelector('.set-find-input');
      if (!input) return;
      if (!input.getClientRects().length) {
        list.hidden = true;
        if (input.hasAttribute('aria-expanded')) input.setAttribute('aria-expanded', 'false');
        input.removeAttribute('aria-activedescendant');
      }
    });
  }
  let searchVisibilityFrame = 0;
  const scheduleSearchVisibility = () => {
    if (!searchVisibilityFrame) searchVisibilityFrame = requestAnimationFrame(() => {
      searchVisibilityFrame = 0;
      dismissOccludedSearchSuggestions();
    });
  };
  window.addEventListener('scroll', scheduleSearchVisibility, { passive: true, capture: true });
  window.addEventListener('resize', scheduleSearchVisibility, { passive: true });
  window.visualViewport?.addEventListener('resize', scheduleSearchVisibility, { passive: true });
  window.visualViewport?.addEventListener('scroll', scheduleSearchVisibility, { passive: true });

  let pendingBookReference = null;
  // Target positions are generated alongside the reference pages, so mathematical terms work after KaTeX rendering.
  function showPendingBookReference() {
    const pending = pendingBookReference;
    if (!pending) return;
    if (location.hash !== pending.hash) { pendingBookReference = null; return; }
    const target = pending.kind === 'index' ? $content.querySelector('#book-index-' + pending.indexAt)
      : [...$content.querySelectorAll('dfn')][pending.dfnAt];
    if (!target) return;
    pendingBookReference = null;
    const block = target.closest('p') || target;
    block.tabIndex = -1;
    block.classList.add('bks-target');
    block.focus({ preventScroll:true });
    block.scrollIntoView({ block:'center', behavior:window.AppAccessibility.scrollBehavior() });
    block.classList.remove('bks-found');
    void block.offsetWidth;
    block.classList.add('bks-found');
    clearTimeout(block._bksTimer);
    block._bksTimer = setTimeout(() => block.classList.remove('bks-found'), 4800);
  }
  function wireBookSearch(root, b) {
    let rank, rankLoading;
    root.querySelectorAll('.book-search').forEach(box => {
      const input = box.querySelector('input'), list = box.querySelector('[role="listbox"]');
      let results = [], active = 0;
      // A reference result opens its own entry; the Index contains all of that term's lesson locations.
      const go = r => {
        if (r.kind === 'glossary' || r.kind === 'index') {
          const hash = learnHash(b, b.chapters.find(c => c.kind === 'reference'), lessonNum(r.l));
          pendingBookReference = { kind:r.kind, term:r.term, dfnAt:r.dfnAt, indexAt:r.indexAt, hash };
          location.hash = hash;
          setTimeout(showPendingBookReference, 60);
        } else location.hash = r.kind === 'lesson' ? learnHash(b, r.c, lessonNum(r.l)) : learnHash(b, r.c);
      };
      const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
      const select = () => {
        [...list.querySelectorAll('[role="option"]')].forEach((el, i) => { el.classList.toggle('is-cur', i === active); el.setAttribute('aria-selected', String(i === active)); });
        if (results[active]) input.setAttribute('aria-activedescendant', list.id + '-' + active);
        else input.removeAttribute('aria-activedescendant');
      };
      const update = async () => {
        // An empty field shows nothing, as in Settings (owner, 2026-11-06); only the Practice
        // topic picker offers defaults.
        if (!input.value.trim()) { results = []; close(); return; }
        if (!rank) {
          results = [];
          list.innerHTML = '<div class="set-find-none" role="status">Loading book search…</div>';
          list.hidden = false;
          try {
            rankLoading ||= Promise.all(b.chapters.map(c => loadChapter(b, c))).then(() => bookSearchRanker(b));
            rank = await rankLoading;
          } catch (error) {
            rankLoading = null;
            list.innerHTML = '<div class="set-find-none" role="status">Book search could not load. Type to retry.</div>';
            return;
          }
          if (!input.isConnected || !box.contains(document.activeElement) || list.hidden || !input.value.trim()) return;
        }
        results = rank(input.value); active = 0;
        const label = r => r.kind === 'glossary' || r.kind === 'index' ? `<span class="bks-main"><span>${escapeAttr(r.term)}</span><small class="bks-snip">${r.alias ? 'Matches &ldquo;' + escapeAttr(r.alias) + '&rdquo;. ' : ''}${escapeAttr(r.snippet)}</small></span><span class="set-find-group">${r.kind === 'index' ? 'Index' : 'Glossary'}</span>`
          : r.kind === 'lesson' ? `<span class="bks-main"><span>${escapeAttr(r.l.title)}</span><small class="bks-snip">${escapeAttr(r.c.title)}</small></span><span class="set-find-group">Lesson ${escapeAttr(r.l.code)}</span>`
          : `<span>${escapeAttr(r.c.title)}</span><span class="set-find-group">Chapter ${escapeAttr(r.c.code.slice(1))}</span>`;
        list.innerHTML = results.length ? results.map((r, i) => `<button type="button" class="set-find-opt book-search-option" role="option" id="${list.id}-${i}" aria-selected="${i === 0}">${label(r)}</button>`).join('') : '<div class="set-find-none">No matching chapters, lessons, index entries or glossary terms. Try another topic.</div>';
        list.querySelectorAll('button').forEach((button, i) => {
          button.addEventListener('click', () => { go(results[i]); close(); });
          // The pointer moves the selection, so only one option is ever highlighted.
          button.addEventListener('mousemove', () => { if (active !== i) { active = i; select(); } });
        });
        list.hidden = false; input.setAttribute('aria-expanded', 'true'); select(); renderMath(list);
      };
      input.addEventListener('input', update);
      input.addEventListener('focus', update);
      input.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.preventDefault(); close(); }
        else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault(); if (list.hidden) update();
          else if (results.length) active = (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
          select();
        } else if (e.key === 'Enter' && !list.hidden && results[active]) { e.preventDefault(); go(results[active]); close(); }
      });
      box.addEventListener('focusout', () => setTimeout(() => { if (!box.contains(document.activeElement)) close(); }, 0));
    });
  }
  // cur: "book", "chapter", "review", "challenge", or the lesson.
  function learnBookShell(b, c, cur, main) {
    $content.innerHTML = learnBookShellHtml(b, c, cur, main);
    wireLearnRail($content);
    wireBookSearch($content, b);
    if (pendingBookReference) requestAnimationFrame(() => requestAnimationFrame(showPendingBookReference));
    const msel = $content.querySelector(".bk-mnav-sel");
    if (msel) msel.addEventListener("change", () => { location.hash = msel.value; });
    renderMath($content);
  }
  // The book view's markup, shared by the page and the Settings preview's lesson screen.
  function learnBookShellHtml(b, c, cur, main, drawerInner) {
    const pages = learnPages(b);
    const at = !c ? -1 : pages.findIndex(x => x.c === c && (cur === "chapter" ? x.page === null : cur === "review" ? x.review : cur === "challenge" ? x.end === "challenge" : x.l === cur));
    // The C pages (owner, 2026-11-01): Contents, then How to Use This Book, then chapter 1.
    const TOC = { hash: learnHash(b), label: "Contents" }, HOW = { hash: learnHash(b) + "/how-to-use", label: "How to Use This Book" };
    const howto = cur === "howto";
    const prev = howto ? TOC : at > 0 ? pages[at - 1] : at === 0 ? HOW : null;
    const next = at < 0 ? pages[0] : pages[at + 1] || null;
    const hashOf = x => x ? x.hash || learnHash(b, x.c, x.page) : "";
    const ci = c ? b.chapters.indexOf(c) : -1;
    const pc = ci > 0 ? b.chapters[ci - 1] : null, nc = c ? b.chapters[ci + 1] : b.chapters[0];
    // Each bar: a small label, the title, and the two arrows at its right.
    const bar = (cls, label, title, l, r) => `<div class="bk-bar ${cls}"><span class="bk-bar-k">${label}</span>${title}<span class="bk-arrows">${l}${r}</span></div>`;
    const bar1 = c
      ? bar("bk-bar1", `Chapter ${c.code.slice(1)}`, `<a class="bk-bar-t" href="${learnHash(b, c)}">${escapeAttr(c.title)}</a>`,
          learnArrow(pc ? learnHash(b, pc) : "", -1, pc ? pc.code + " " + pc.title : ""), learnArrow(nc ? learnHash(b, nc) : "", 1, nc ? nc.code + " " + nc.title : ""))
      : bar("bk-bar1", "Book", `<span class="bk-bar-t">${escapeAttr(b.title)}</span>`, "", "");
    const bar2 = c
      ? bar("bk-bar2", c.kind === "reference" ? "Section" : "Lesson", `<span class="bk-bar-t">${learnPageLabel(pages[at])}</span>`,
          learnArrow(hashOf(prev), -1, prev ? learnPageLabel(prev) : ""), learnArrow(hashOf(next), 1, next ? learnPageLabel(next) : ""))
      : bar("bk-bar2", "Introduction", `<span class="bk-bar-t">${howto ? HOW.label : TOC.label}</span>`, learnArrow(hashOf(prev), -1, prev ? learnPageLabel(prev) : ""), learnArrow(hashOf(next), 1, next ? learnPageLabel(next) : ""));
    // The bottom: three small plain links, the previous page, Back to top, and the next page
    // (owner, 2026-10-31: discreet, no cards).
    const footCard = (x, dir) => x ? `<a class="bk-foot-link bk-foot-${dir < 0 ? "prev" : "next"}" href="${hashOf(x)}" aria-label="${dir < 0 ? "Previous" : "Next"}: ${escapeAttr(learnPageLabel(x).replace(/<[^>]*>/g, ""))}">${dir < 0 ? `<span class="bk-foot-a">${uiIcon("chevron-left")}</span>` : ""}<span class="bk-foot-t">${learnPageLabel(x)}</span>${dir > 0 ? `<span class="bk-foot-a">${uiIcon("chevron-right")}</span>` : ""}</a>` : `<span></span>`;
    const foot = `<nav class="bk-foot">
        ${footCard(prev, -1)}
        <a class="bk-foot-top" href="#" data-bk-top>Back to top</a>
        ${footCard(next, 1)}
      </nav>`;
    // The phone's navigation (owner, 2026-10-31): no rail; the book and where the page sits, then
    // the previous page, a menu of every chapter and page, and the next page. Its row stays under
    // the top bar while reading.
    const plain = t => String(t).replace(/<[^>]*>/g, "").replace(/\$/g, "").replace(/\\[a-z]+/gi, "").replace(/[{}]/g, "");
    const here = at >= 0 ? pages[at] : null;
    const where = !c ? (howto ? HOW.label : TOC.label) : here && here.l ? `${c.kind === "reference" ? "Section" : "Lesson"} ${c.lessons.indexOf(here.l) + 1} of ${c.lessons.length}`
      : here && here.end ? LEARN_END[here.end] : here && here.review ? "Chapter review" : "Overview";
    const mnav = `<nav class="bk-mnav" aria-label="Chapters and lessons">
        <div class="bk-mnav-k"><span class="bk-mnav-book">${escapeAttr(b.title)}</span>${c ? ` &middot; Chapter ${c.code.slice(1)}` : ""} &middot; ${where}</div>
        <div class="bk-mnav-row">
          ${prev || c ? `<a class="bk-mnav-step" href="${prev ? hashOf(prev) : learnHash(b)}" aria-label="Previous page">${stepChevron(-1)}</a>` : `<span class="bk-mnav-step is-off" aria-hidden="true">${stepChevron(-1)}</span>`}
          <select class="bk-mnav-sel" aria-label="Go to a chapter or page">
            <option value="${learnHash(b)}"${!c && !howto ? " selected" : ""}>Contents</option>
            <option value="${HOW.hash}"${howto ? " selected" : ""}>How to Use This Book</option>
            ${b.chapters.map(ch => `<optgroup label="Chapter ${ch.code.slice(1)}: ${escapeAttr(plain(ch.title))}">${pages.filter(x => x.c === ch).map(x =>
              `<option value="${hashOf(x)}"${x === here ? " selected" : ""}>${escapeAttr(plain(learnPageLabel(x)))}</option>`).join("")}</optgroup>`).join("")}
          </select>
          ${next ? `<a class="bk-mnav-step" href="${hashOf(next)}" aria-label="Next page">${stepChevron(1)}</a>` : `<span class="bk-mnav-step is-off" aria-hidden="true">${stepChevron(1)}</span>`}
        </div>
      </nav>`;
    return `<div class="learn-page lesson-page bk-view bk-${b.id}">
        ${learnRailHtml(b, c)}
        <div class="bk-body">
          ${mnav}
          <div class="book-search-mobile">${bookSearchHtml("mobile")}</div>
          <header class="bk-bars">
            <a class="bk-bars-cover" href="${learnHash(b)}" aria-label="${escapeAttr(b.title)}: contents">${bookCoverHtml(b, "s")}</a>
            <div class="bk-bars-navigation">${bar1}${bar2}</div>
            ${bookSearchHtml("header")}
          </header>
          <div class="lp-grid${drawerInner ? " has-drawer" : ""}">
            <article class="lp-main">${main}${foot}</article>
            <aside class="lp-drawer" aria-label="Card"${drawerInner ? "" : " hidden"}>${drawerInner || ""}</aside>
          </div>
        </div>
      </div>`;
  }

  function renderLearnBook(b) {
    noteRecent("b:" + b.id);
    const start = (() => {
      // Each book keeps its own place (lastBy), so opening another book doesn't move this one's
      // Continue back to the start; the newest lesson overall still serves the front page.
      const own = learnProgress().lastBy?.[b.id], mine = own && learnLessonByCode(own);
      if (mine && mine.b === b && learnLessonSummary(mine.c, mine.l)) return Object.assign({ again: true }, mine);
      const k = learnContinue();
      return k && k.b === b ? k : (() => { for (const c of b.chapters) for (const l of c.lessons) if (learnLessonSummary(c, l)) return { b, c, l }; return null; })();
    })();
    // The book's own page has no rail and no header (owner, 2026-10-31): the cover and a few
    // lines about the book, then its table of contents, each chapter a heading over its lessons.
    $content.innerHTML = `<div class="learn-page bk-contents bk-${b.id}">
        <div class="back-row"><a class="back-link" href="#/learn">${uiIcon("arrow-left")} Learn</a></div>
        <div class="bk-hero">
          ${bookCoverHtml(b, "l")}
          <div class="bk-hero-text">
            <h1 class="learn-h">${escapeAttr(b.title)}</h1>
            <p class="learn-note">${escapeAttr(b.role.charAt(0).toUpperCase() + b.role.slice(1))}.</p>
            ${bookSearchHtml("contents")}
            <p class="bk-stats">${b.chapters.length} chapters &middot; ${learnLessonsIn(b)} lessons</p>
            <button type="button" class="bk-reset" data-learn-reset>Reset textbook</button>
            ${start ? `<a class="hp-btn bk-start" href="${learnHash(b, start.c, lessonNum(start.l))}">${start.again ? "Continue" : "Start"} with ${start.l.code} ${uiIcon("arrow-right")}</a>` : `<p class="learn-note">No lesson in this book is written yet.</p>`}
          </div>
        </div>
        <h3 class="bk-toc-h">Contents</h3>
        <ol class="bk-toc">
          <li class="bk-toc-ch bk-toc-intro">
            <div class="bk-toc-chh"><span class="lb-code">C</span><span class="bk-toc-t">Contents and Introduction</span></div>
            <ol class="lb-lessons">
              <li class="lb-lesson"><a href="${learnHash(b)}" aria-current="page"><span class="lb-title">Contents</span></a></li>
              <li class="lb-lesson"><a href="${learnHash(b)}/how-to-use"><span class="lb-title">How to Use This Book</span></a></li>
            </ol>
          </li>${b.chapters.map((c, i) => `${c.part && c.part !== (b.chapters[i - 1] || {}).part ? `
          <li class="bk-toc-part"><h4>${escapeAttr(c.part)}</h4></li>` : ""}
          <li class="bk-toc-ch">
            <a class="bk-toc-chh" href="${learnHash(b, c)}"><span class="lb-code">${c.code}</span><span class="bk-toc-t">${escapeAttr(c.title)}</span><span class="bk-toc-meta">${learnLevelHtml(c)}<span class="lb-n">${c.lessons.length} ${c.kind === "reference" ? "sections" : "lessons"}</span></span></a>
            <ol class="lb-lessons">${c.lessons.map(l => learnLessonRow(b, c, l, false)).join("")}${learnReviewRow(b, c, false)}</ol>
          </li>`).join("")}
        </ol>
      </div>`;
    wireBookSearch($content, b);
    $content.querySelector("[data-learn-reset]").addEventListener("click", () => resetLearnBook(b));
    renderMath($content);
  }
  // Reset textbook (owner, 2026-12-13): after the app's own confirmation, forget the answers to
  // the book's lesson checks and the lesson it was last opened at. Work on contest problems is
  // kept, because Practice and Arena read the same record.
  function resetLearnBook(b) {
    const codes = new Set();
    b.chapters.forEach(c => { codes.add(c.code); c.lessons.forEach(l => codes.add(l.code)); });
    appConfirm({ title: `Reset ${b.title}?`, text: "This removes your lesson answers and reading history in this textbook, and Continue goes back to the beginning. Your work on contest problems stays, since Practice and Arena use it too. It can't be undone.", ok: "Reset", danger: true }).then(yes => {
      if (!yes) return;
      if (!saveLearn(p => {
        for (const key of Object.keys(p.checks)) if (codes.has(key.split("#")[0])) delete p.checks[key];
        for (const code of codes) delete p.read[code];
        if (codes.has(p.last)) delete p.last;
        delete p.lastBy[b.id];
      })) return;
      if (location.hash === learnHash(b)) renderLearnBook(b);
      toast(`${escapeAttr(b.title)} is reset.`);
    });
  }

  // How to Use This Book (owner, 2026-10-31): the book's approach and how its parts work, linked
  // from the top of its contents.
  function renderLearnHowTo(b) {
    const amc = /^amc-/.test(b.id), aime = /^aime-/.test(b.id);
    const text = `This book teaches. The facts themselves live on the reference cards: each formula, method and pattern has one card, with its statement, its conditions, why it is true, and worked examples. A lesson does not copy a card. It explains how a few cards fit together, when to reach for them, and how they are used on real contest problems, and it links each card by name. Press a name to open the card beside the lesson, so you never lose your place. Settings can make the name open the card's own page instead.

## How a chapter is built
A chapter is a short run of lessons on one theme. Each lesson starts with the cards it teaches and the cards it assumes you know, then explains the idea in one piece, with worked examples. Read more links to resources outside this app. Related cards connect the lesson to the reference. Then come the lesson's own problems and worked solutions, followed by contest problems under Exercises when available. The problems in an Introduction use the chapter's first ideas.

A chapter ends with problems that mix its lessons, without saying which idea each one needs. In the newer chapters, the first page is an Introduction that gives a short overview of the chapter's ideas, and the last lesson is a Summary with a list of problem solving strategies. Then come Review Problems, which mostly check that the ideas are understood, and Challenge Problems, which are harder.

## What the tags mean
Every chapter is tagged by how much it matters for ${amc ? "the AMC" : aime ? "the AIME" : "olympiad problem solving"}. ${learnLevelHtml({ level: "Core" })} chapters are needed for ${amc ? "the early and middle problems" : aime ? "the early AIME problems" : "the foundations of the subject"}. ${learnLevelHtml({ level: "Core II" })} chapters are needed for ${amc ? "the hard problems" : aime ? "the later AIME problems" : "more advanced problems"}. ${amc ? "A strong score needs both" : "A high score needs both"}. ${learnLevelHtml({ level: "Extension" })} chapters are optional, and nothing else in the book depends on them. A chapter's tag is the importance of its idea as a whole; each lesson carries its own tag as well, so a ${learnLevelHtml({ level: "Core" })} chapter can hold a ${learnLevelHtml({ level: "Core II" })} lesson on a harder corner of the idea.

## How to use it
Read the chapters in order if the subject is new to you. If it is not, start at any chapter: the cards it assumes are listed at the top of each lesson, and each one opens in a click.

Try every problem before you look at its solution. A contest problem's Show Solution works only once you have written something in its box, so the attempt comes first. The problems on a page run from easier to harder, and getting stuck on the last ones is expected.

Come back to the strategies. When a problem resists, the chapter's Summary and the lesson that matches its theme are the place to look, and the cards hold every formula in full.

The book remembers the last lesson you opened, in this browser, and the contents page offers to continue from it.`;
    learnBookShell(b, null, "howto", `
        <div class="book-eyebrow">${escapeAttr(b.title)} &middot; Contents and Introduction</div>
        <h1 class="learn-h"><span class="lb-code">C</span> How to Use This Book</h1>
        <div class="detail-body lp-body bk-howto">${detailBodyHtml(text, "howto:" + b.id)}</div>`);
    window.scrollTo({ top: 0 });
  }

  function renderLearnChapter(b, c) {
    learnBookShell(b, c, "chapter", `
        <div class="book-eyebrow">${escapeAttr(b.title)} &middot; Chapter ${c.code.slice(1)}</div>
        <h1 class="learn-h"><span class="lb-code">${c.code}</span> ${escapeAttr(c.title)} ${learnLevelHtml(c)}</h1>
        <ol class="lb-lessons lb-chapter-page">${c.lessons.map(l => learnLessonRow(b, c, l, false)).join("")}${learnReviewRow(b, c, false)}</ol>`);
  }

  // ---------- The math keyboard (LQ5) ----------
  // Unused since 2026-10-31: lessons now end with problems and worked solutions instead of checks
  // to answer (owner). The keyboard, its grammar (js/learn-answer.js) and the check code below are
  // kept, at the owner's word, in case answers are typed again later.
  // A keypad that pops up from the answer box when the box is pressed, and closes when the
  // student presses elsewhere, checks the answer, or presses Escape. The box holds the plain
  // answer (with √, π, × and ÷ as typed symbols), and the top of the pop-up shows it typeset as
  // it is built, so nothing is ever typed in LaTeX. On a phone the system keyboard stays closed
  // (inputmode="none"); on a computer the physical keys work too.
  const MK_KEYS = [
    ["7", "7"], ["8", "8"], ["9", "9"], ["÷", "÷", "Fraction (divide)"], ["(", "("], [")", ")"],
    ["4", "4"], ["5", "5"], ["6", "6"], ["×", "×", "Times"], ["xⁿ", "^", "Power"], ["√", "√(", "Square root"],
    ["1", "1"], ["2", "2"], ["3", "3"], ["−", "−", "Minus"], ["+", "+"], ["π", "π", "Pi"],
    ["0", "0"], [".", ".", "Decimal point"], [",", ", ", "Comma, for a list of answers"], ["←", "left", "Move left"], ["→", "right", "Move right"], ["⌫", "back", "Backspace"]
  ];
  // The stored form is the plain grammar: 3/4, 2sqrt(3), 7pi/2, -5, 4, 9.
  const mkPlain = s => s.replace(/√/g, "sqrt").replace(/∛/g, "cbrt").replace(/π/g, "pi").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").trim();
  // The box shows the symbols: typed sqrt, pi, *, / and - become √, π, ×, ÷ and −. LaTeX typed
  // by habit (anything with a backslash) is left as it is; the grammar reads it.
  const mkShow = s => /\\/.test(s) ? s : s.replace(/\*\*/g, "^").replace(/sqrt/gi, "√").replace(/cbrt/gi, "∛").replace(/pi/gi, "π")
    .replace(/[*·]/g, "×").replace(/\//g, "÷").replace(/[-–]/g, "−");
  // `name` tells one box from another for a screen reader ("Check 3"), since every box looks alike.
  function mathKeyboardHtml(value, name) {
    return `<div class="mk">
        <div class="mk-row">
          <input class="mk-input" type="text" inputmode="none" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${name ? `Your answer to ${name}` : "Your answer"}" placeholder="Your answer" maxlength="120" value="${escapeAttr(mkShow(value || ""))}">
          <button type="button" class="hp-btn mk-submit"${name ? ` aria-label="Check your answer to ${name}"` : ""}>Check</button>
        </div>
        <div class="mk-pop">
          <div class="mk-top"><div class="mk-preview" aria-live="polite"></div><button type="button" class="mk-key mk-clear" data-mk="clear">Clear</button></div>
          <div class="mk-keys">${MK_KEYS.map(([label, ins, name]) => `<button type="button" class="mk-key${/^\d$/.test(label) ? " mk-digit" : ""}${/^(back|left|right)$/.test(ins) ? " mk-edit" : ""}" data-mk="${escapeAttr(ins)}"${name ? ` aria-label="${name}" title="${name}"` : ""}>${ins === "left" ? uiIcon("arrow-left") : ins === "right" ? uiIcon("arrow-right") : ins === "back" ? uiIcon("backspace") : label}</button>`).join("")}</div>
          <p class="mk-hint">You can also type: sqrt(2), pi, 2^10, 3/4, and a comma between answers.</p>
        </div>
      </div>`;
  }
  // The typeset answer at the top of the pop-up; while the answer cannot be read yet, a short
  // note says why (an answer still being built, like "3+", just shows a dot).
  function mkPreview(box) {
    const input = box.querySelector(".mk-input"), out = box.querySelector(".mk-preview");
    const plain = mkPlain(input.value);
    out.classList.remove("mk-note");
    if (!plain) { out.textContent = ""; return; }
    try {
      const closed = window.LearnAnswer.closeOpen(plain), tex = window.LearnAnswer.toTex(closed);
      if (window.katex) window.katex.render(tex, out, { throwOnError: false, displayMode: false });
      else out.textContent = tex;
      // The preview closes an open bracket so it can be drawn while typing, but Check reads only
      // what was typed, so the preview says the bracket still needs closing (audit item 129).
      if (closed !== plain) out.insertAdjacentHTML("beforeend", ' <span class="mk-open-note">(close the bracket before Check)</span>');
    } catch (e) {
      out.classList.add("mk-note");
      out.textContent = /^Something is missing after|stops too soon|needs a number after/.test(e.message) ? "…" : e.message;
    }
  }
  function mkPress(box, ins) {
    const input = box.querySelector(".mk-input");
    let v = input.value, a = input.selectionStart, z = input.selectionEnd;
    if (a == null) a = z = v.length;
    if (ins === "clear") { v = ""; a = z = 0; }
    else if (ins === "left") { a = z = Math.max(0, (a === z ? a - 1 : a)); }
    else if (ins === "right") { a = z = Math.min(v.length, (a === z ? z + 1 : z)); }
    else if (ins === "back") {
      if (a === z && a > 0) a -= /(√\(|∛\(|, )$/.test(v.slice(0, a)) ? 2 : 1;
      v = v.slice(0, a) + v.slice(z); z = a;
    } else { v = v.slice(0, a) + ins + v.slice(z); a = z = a + ins.length; }
    input.value = v;
    // The keys never take the focus (mousedown is cancelled), so the caret stays where the
    // student put it; the box is not focused here, which would open a phone's own keyboard.
    try { input.setSelectionRange(a, z); } catch (e) {}
    mkPreview(box);
  }
  // Typing on a keyboard: the symbols are put in as they are typed, keeping the caret in place.
  function mkTyped(input) {
    const a = input.selectionStart, v = input.value;
    if (a == null || /\\/.test(v)) return;
    const before = mkShow(v.slice(0, a)), after = mkShow(v.slice(a));
    if (before + after === v) return;
    input.value = before + after;
    try { input.setSelectionRange(before.length, before.length); } catch (e) {}
  }

  // A check (LQ5): typed with the keyboard, compared by value, then marked and explained in one
  // line. Nothing shows before an answer, since there are no hints.
  function learnCheckHtml(l, n, ch) {
    const key = l.code + "#" + n, saved = learnProgress().checks[key];
    return `<div class="lc-check" data-check="${escapeAttr(key)}" id="check-${n}">
        <div class="lc-q"><span class="lc-n">Check ${n}</span> ${ch.q}</div>
        ${mathKeyboardHtml(saved ? saved.a : "", "Check " + n)}
        <div class="lc-result" aria-live="polite" hidden></div>
      </div>`;
  }
  function learnCheckResult(el, ch, ok) {
    const res = el.querySelector(".lc-result");
    res.hidden = false;
    res.className = "lc-result " + (ok ? "lc-right" : "lc-wrong");
    res.innerHTML = `<strong>${ok ? "Right." : "Not quite."}</strong> ${ch.why}`;
    renderMath(el);
  }

  // The AoPS-style problem list (LQ6): the statement, a box for the student's work, and Show
  // Solution, which works only once the box has text. The strategy and the card chain are always
  // hidden until then, whatever the Strategy setting says.
  // Every problem has a label that names it uniquely (owner, 2026-10-31): a page's contest problems
  // are numbered on from its own problems, so with three own problems the first contest problem
  // of C1.2 is Problem C1.2.4. The old chapter reviews use Problem N3.R.1, N3.R.2, ...
  function learnProblemsHtml(refs, name) {
    const prog = learnProgress().problems;
    name = name || (i => `${i + 1}.`);
    // Easiest first, harder after (owner, 2026-10-31), whatever order the file lists them in.
    const probs = refs.map(learnProblem).filter(Boolean).map((p, k) => ({ p, k }))
      .sort((x, y) => difficultyScore(x.p) - difficultyScore(y.p) || x.k - y.k).map(x => x.p);
    return `<ol class="lp-problems">${probs.map((p, i) => {
      const saved = prog[p.slug] || {};
      return `<li class="lp-prob" id="lp-${p.slug}" data-slug="${p.slug}">
          <div class="lp-prob-head"><span class="lp-prob-n">${name(i)}</span>${/\.$/.test(name(i)) ? "" : ` <span class="lp-prob-sep">&middot;</span>`} <a href="#/problem/${p.slug}">${escapeAttr(refShort(p.ref))}</a></div>
          ${hasProblemStatement(p) ? `<section class="prob-st lp-st" data-slug="${p.slug}" hidden><div class="prob-statement"></div></section>` : ""}
          ${p.url ? `<p class="prob-note" data-statement-fallback><a href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer">Read the problem on ${p.urlLabel === "archive" ? "the official archive" : "AoPS"} ${uiIcon("arrow-up-right")}</a></p>` : ""}
          <div class="lp-work">
            <textarea class="lp-notes" rows="2" placeholder="Type your solution, notes and/or work here." aria-label="Your solution and notes for ${escapeAttr(refShort(p.ref))}">${escapeAttr(saved.notes || "")}</textarea>
            <button type="button" class="hp-btn lp-show" aria-expanded="false"${(saved.notes || "").trim() ? "" : " disabled"}>Show Solution</button>
          </div>
          <div class="lp-sol" hidden></div>
        </li>`;
    }).join("")}</ol>`;
  }
  // A textbook problem's solution opens inside the problem's own box, like a practice set's
  // review (owner, 2026-11-08): a hairline, "Solution for Problem R5.5.4:" in italics, the
  // strategy and its three columns, Open in app and Open in AoPS, then Study a concept more.
  function learnSolutionHtml(p, label) {
    return `<p class="lp-sol-title">Solution for ${escapeAttr(label)}:</p>${chainInnerHtml(p, solutionLinksHtml(p))}`;
  }
  async function showLearnSolution(li) {
    const p = PROBLEM_BY_SLUG[li.dataset.slug], sol = li.querySelector(".lp-sol");
    if (!p || !sol) return false;
    const pending = solutionRequirements([p.year]);
    if (pending.length) {
      const button = li.querySelector(".lp-show");
      if (button) button.disabled = true;
      try { await Promise.all(pending); }
      catch (error) {
        if (li.isConnected) {
          sol.hidden = false;
          sol.textContent = "The solution could not load. Try Show Solution again.";
        }
        return false;
      } finally { if (button) button.disabled = false; }
      if (!li.isConnected) return false;
    }
    const n = (li.querySelector(".lp-prob-n")?.textContent || "").trim().replace(/\.$/, "");
    sol.innerHTML = learnSolutionHtml(p, /^\d+$/.test(n) ? "Problem " + n : n || refShort(p.ref));
    sol.hidden = false;
    const btn = li.querySelector(".lp-show");
    if (btn) { btn.setAttribute("aria-expanded", "true"); btn.textContent = "Hide Solution"; btn.classList.add("is-open"); }
    renderMath(li);
    return true;
  }

  // The lesson: its explanation all in one piece (the write-up format, §2), then its own problems,
  // then their worked solutions, each under the problem stated again (owner, 2026-10-31: practice to work through, not checks to pass;
  // no answer box and no marking). The contest problems follow in their own list.
  function learnBodyHtml(c, l, d) {
    const ex = d.exercises || [];
    const reading = window.MATH_LEARN_READING?.[l.code] ?? window.MATH_LEARN_READING?.[c.code] ?? [];
    // Related cards (owner, 2026-10-31): how the lesson connects to cards it does not teach in its
    // explanation, one line each, so the explanation itself never breaks off to talk about them.
    const related = (d.related || []).filter(r => BY_ID[r.card]);
    // The Summary's Problem Solving Strategies: a bulleted list under its own heading.
    const strat = Array.isArray(d.strategies) && d.strategies.length ? `<section class="lp-strategies"><h3 class="lp-h3">Problem Solving Strategies</h3>
        <ul>${d.strategies.map(t => `<li>${linkifyCards(t)}</li>`).join("")}</ul></section>` : "";
    return `<div class="detail-body lp-body">${linkLessonRefs(detailBodyHtml(notate(String(d.body || "")), "learn:" + l.code))}</div>
      ${strat}
      ${reading.length ? `<section class="lp-reading"><h3 class="lp-h3">Read more</h3>
        <ul class="lp-related">${reading.map(([title, url, note]) => `<li><a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer">${escapeAttr(title)}</a>: ${escapeAttr(note)}</li>`).join("")}</ul></section>` : ""}
      ${related.length ? `<h3 class="lp-h3">Related cards</h3>
        <ul class="lp-related">${related.map(r => `<li><a class="card-link" href="#/f/${r.card}" data-card="${r.card}">${BY_ID[r.card].formula.name}</a>: ${linkLessonRefs(linkifyCards(r.note))}</li>`).join("")}</ul>` : ""}
      ${learnExercisesHtml(ex, i => `Problem ${l.code}.${i + 1}`)}`;
  }
  // A page's contest problems and then the solutions of its own problems, labels numbered on.
  // Lessons run our problems, their solutions, then the contest problems (Exercises); Review and
  // Challenge Problems run our problems, the contest problems, then the solutions, so that the
  // problems sit together (owner, 2026-11-01).
  function learnTailHtml(code, ex, refs, heading, solutionsFirst) {
    const name = i => `Problem ${code}.${i + 1}`;
    const contest = refs.length ? `<h3 class="lp-h3">${heading}</h3>${learnProblemsHtml(refs, i => name(ex.length + i))}` : "";
    return solutionsFirst ? `${learnSolutionsHtml(ex, name)}${contest}` : `${contest}${learnSolutionsHtml(ex, name)}`;
  }
  // A lesson reference in parentheses, such as "(L3.4)", links to that lesson (owner, 2026-11-01).
  let LESSON_BY_CODE = null;
  function linkLessonRefs(html) {
    if (!LESSON_BY_CODE) {
      LESSON_BY_CODE = {};
      for (const b of LEARN_SHELF) for (const c of b.chapters) for (const l of c.lessons) LESSON_BY_CODE[l.code] = { b, c, l };
    }
    return String(html).replace(/\(([A-Z]\d{1,2}\.\d{1,2})\)/g, (m, code) => {
      const x = LESSON_BY_CODE[code];
      return x ? `(<a class="lp-ref" href="${learnHash(x.b, x.c, lessonNum(x.l))}">${code}</a>)` : m;
    });
  }
  // Our own problems, each with Jump to solution; the solutions and the contest problems follow (learnTailHtml).
  function learnExercisesHtml(ex, name) {
    return `${ex.length ? `<h3 class="lp-h3" id="lx-problems">Problems</h3>
        <ol class="lx-list">${ex.map((x, i) => `<li class="lx" id="lx-${i + 1}">
            <div class="lx-head"><span class="lx-n">${name(i)}</span><button type="button" class="lx-jump" data-lx-jump="lx-sol-${i + 1}">Jump to solution</button></div>
            <div class="lx-q">${x.q}</div></li>`).join("")}</ol>` : ""}`;
  }
  function learnSolutionsHtml(ex, name) {
    return `${ex.length ? `<h3 class="lp-h3" id="lx-solutions">Solutions</h3>
        <div class="lx-sols">${ex.map((x, i) => `<div class="lx-sol" id="lx-sol-${i + 1}">
            <div class="lx lx-again">
              <div class="lx-head"><span class="lx-n">${name(i)}</span><button type="button" class="lx-jump" data-lx-jump="lx-${i + 1}">Back to problem</button></div>
              <div class="lx-q">${x.q}</div>
            </div>
            <p class="lx-sol-h">Solution for ${name(i)}:</p>
            <div class="lx-s">${x.solution}</div></div>`).join("")}</div>` : ""}`;
  }

  // The card drawer: a card opened from a lesson shows beside it (below it on a phone), so the
  // student never leaves the page.
  // The drawer's contents for a card, shared by the drawer and the Settings preview.
  function learnDrawerInnerHtml(id) {
    const e = BY_ID[id];
    if (!e) return "";
    const f = e.formula, sec = cardSections(e);
    const fig = ((window.MATH_DIAGRAMS || {})[id] || [])[0];
    return `<div class="lp-drawer-head">
          <div class="card-meta">${kindBadgeHtml(f)}${impBadgeHtml(f)}</div>
          <button type="button" class="lp-drawer-close" aria-label="Close the card">${uiIcon("close")}</button>
        </div>
        <div class="detail lp-preview">
          <div class="lp-preview-title"><h3 class="card-name"><a class="lp-preview-name" href="#/f/${id}" title="Open the full card">${f.name}</a></h3><span class="detail-actions">${starBtnHtml(id)}${addListBtnHtml(id)}</span></div>
          ${f.latex ? `<div class="formula-display detail-formula" data-latex="${escapeAttr(latexFor(f))}"></div>` : ""}
          ${leadBoxHtml(f)}
          <p class="card-desc detail-summary">${linkifyCards(f.descriptionLinked || f.description)}</p>
          ${fig ? `<div class="diagram detail-diagram">${fig}</div>` : ""}
          ${cardExplanationHtml(e, sec)}
        </div>`;
  }
  function openLearnDrawer(id) {
    const e = BY_ID[id], drawer = $content.querySelector(".lp-drawer");
    if (!e || !drawer) return;
    // The preview: what the card is (kind, tier), its name (which opens the full card, where the
    // examples, practice problems and links stay), its formula at full width, the one-line
    // summary and the first figure, then the explanation drawn exactly as on the card page.
    drawer.innerHTML = learnDrawerInnerHtml(id);
    drawer.hidden = false;
    drawer.scrollTop = 0;
    drawer.style.transform = "";
    wireDrawerSwipe(drawer);
    $content.querySelector(".lp-grid").classList.add("has-drawer");
    renderMath(drawer);
    wireProofToggles(drawer);
    fitBatch([...drawer.querySelectorAll(".formula-display[data-latex]")]);
    // The drawer itself takes the focus (Escape closes it), so no focus ring lands on the ×.
    drawer.tabIndex = -1;
    drawer.focus({ preventScroll: true });
  }
  // On a phone the drawer is a sheet at the bottom of the screen: swiping it down closes it
  // (owner, 2026-10-31). The sheet follows the finger only while its content is scrolled to the
  // top, so scrolling inside a long card still works.
  function wireDrawerSwipe(drawer) {
    if (drawer.dataset.swipe) return;
    drawer.dataset.swipe = "1";
    let y0 = null, dy = 0, t0 = 0;
    const sheet = () => window.matchMedia("(max-width: 899px)").matches;
    drawer.addEventListener("touchstart", e => {
      if (!sheet() || drawer.scrollTop > 0 || e.touches.length !== 1) { y0 = null; return; }
      y0 = e.touches[0].clientY; dy = 0; t0 = Date.now();
    }, { passive: true });
    drawer.addEventListener("touchmove", e => {
      if (y0 == null) return;
      dy = e.touches[0].clientY - y0;
      if (dy <= 0) { drawer.style.transform = ""; drawer.classList.remove("is-dragging"); return; }
      e.preventDefault();
      drawer.classList.add("is-dragging");
      drawer.style.transform = `translateY(${dy}px)`;
    }, { passive: false });
    const end = () => {
      if (y0 == null) return;
      y0 = null;
      drawer.classList.remove("is-dragging");
      const fast = dy > 40 && dy / Math.max(1, Date.now() - t0) > 0.5;
      drawer.classList.add("is-settling");
      if (dy > Math.min(120, drawer.offsetHeight / 3) || fast) {
        drawer.style.transform = `translateY(${drawer.offsetHeight}px)`;
        setTimeout(() => { drawer.classList.remove("is-settling"); drawer.style.transform = ""; closeLearnDrawer(); }, 200);
      } else {
        drawer.style.transform = "";
        setTimeout(() => drawer.classList.remove("is-settling"), 200);
      }
      dy = 0;
    };
    drawer.addEventListener("touchend", end);
    drawer.addEventListener("touchcancel", end);
  }
  function closeLearnDrawer() {
    const drawer = $content.querySelector(".lp-drawer");
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    drawer.innerHTML = "";
    $content.querySelector(".lp-grid").classList.remove("has-drawer");
  }

  // A lesson or a review: the outline, the reading column and the drawer.
  // A written lesson's reading column, shared by the page and the Settings preview.
  function learnLessonMainHtml(b, c, l, d, preview = false) {
    const opener = learnHasIntro(c) && l === c.lessons[0];
    const covered = window.MATH_LESSON_TOPICS[l.code] || [];
    return `${opener ? `<header class="ch-open">
          <span class="ch-open-n">${c.code.slice(1)}</span>
          <span class="ch-open-txt"><span class="ch-open-k">Chapter ${c.code.slice(1)} ${learnLevelHtml(c)}</span><span class="ch-open-t">${escapeAttr(c.title)}</span></span>
        </header>` : `<div class="book-eyebrow">Learn &middot; ${escapeAttr(b.title)} &middot; ${c.code}</div>`}
        <${preview ? "h2" : "h1"} class="learn-h"><span class="lb-code">${l.code}</span> ${escapeAttr(l.title)}${l.level ? ` ${learnLevelHtml(l)}` : ""}</${preview ? "h2" : "h1"}>
        <div class="lp-cards">
          ${(d.cards || []).length ? `<div class="lp-cards-row"><span class="lp-cards-label">Teaches you about</span>${lessonCardLinks(d.cards)}</div>` : ""}
          ${(d.prereq || []).length ? `<div class="lp-cards-row"><span class="lp-cards-label">Assumes you know</span>${lessonCardLinks(d.prereq)}</div>` : ""}
          ${covered.length ? `<div class="lp-cards-row"><span class="lp-cards-label">Topics covered</span>${inlineStudyLinks(covered.map(id => TOPIC_NODES.has(id)
            ? `<a href="${topicHash(id)}">${topicLabel(TOPIC_NODES.get(id))}</a>` : escapeAttr(id)))}</div>` : ""}
        </div>
        ${learnBodyHtml(c, l, d)}
        ${learnTailHtml(l.code, d.exercises || [], d.problems || [], "Exercises", true)}
        ${c.kind === "reference" ? "" : lessonPracticeHtml(c, d, covered)}`;
  }
  function renderLearnLesson(b, c, l, end) {
    const d = l ? learnLessonData(c, l) : null;
    const isReview = !l;
    let main;
    if (isReview && learnHasIntro(c)) {
      // Review Problems or Challenge Problems: our own problems first, then contest problems.
      const kind = end || "review", set = learnEndSet(c, kind) || { exercises: [], problems: [] };
      main = `<div class="book-eyebrow">Learn &middot; ${escapeAttr(b.title)} &middot; ${c.code}</div>
        <h1 class="learn-h"><span class="lb-code">${learnEndCode(c, kind)}</span> ${LEARN_END[kind]}</h1>
        <p class="learn-note">${kind === "review" ? "Problems that check the ideas of the whole chapter, mostly direct uses of them." : "Harder problems that combine the chapter's ideas, in rising order of difficulty."}</p>
        ${learnExercisesHtml(set.exercises || [], i => `Problem ${learnEndCode(c, kind)}.${i + 1}`)}
        ${learnTailHtml(learnEndCode(c, kind), set.exercises || [], set.problems || [], "Contest problems")}`;
    } else if (isReview) {
      main = `<div class="book-eyebrow">Learn &middot; ${escapeAttr(b.title)} &middot; ${c.code}</div>
        <h1 class="learn-h">${c.code} chapter review</h1>
        <p class="learn-note">Mixed problems from the whole chapter, in rising order of difficulty.</p>
        ${learnProblemsHtml(learnReview(c), i => `Problem ${c.code}.R.${i + 1}`)}`;
    } else if (!d) {
      main = `<div class="book-eyebrow">Learn &middot; ${escapeAttr(b.title)} &middot; ${c.code}</div>
        <h1 class="learn-h"><span class="lb-code">${l.code}</span> ${escapeAttr(l.title)}</h1>
        <p class="learn-note">This lesson is not written yet.</p>`;
    } else {
      // The Introduction opens the chapter: the chapter's number and title above the lesson's heading.
      main = learnLessonMainHtml(b, c, l, d);
    }
    learnBookShell(b, c, isReview ? (end || "review") : l, main);
    if (l && d && c.kind !== "reference") { noteRecent("l:" + l.code); const prog = learnProgress(); if (prog.last !== l.code || !prog.read[l.code]) {
      prog.read[l.code] = Date.now();
      prog.last = l.code;
      if (!prog.lastBy || typeof prog.lastBy !== "object") prog.lastBy = {};
      prog.lastBy[b.id] = l.code; saveLearn();
      activity.record("learn", "exposure", l.code, "opened", "lesson");
    } }
    $content.querySelectorAll(".lp-prob").forEach(li => {
      const p = PROBLEM_BY_SLUG[li.dataset.slug];
      const box = li.querySelector(".lp-notes");
      if (box && box.value) lpGrow(box);
      if (p && hasProblemStatement(p)) showStatement(p, ".lp-st");
      const saved = learnProgress().problems[li.dataset.slug];
      if (saved && saved.shown && !saved.hidden && (saved.notes || "").trim()) showLearnSolution(li);
    });
  }

  function renderLearn(route) {
    if (route.howto) { renderLearnHowTo(route.book); return; }
    if (route.lesson || route.review || route.challenge) renderLearnLesson(route.book, route.chapter, route.lesson, route.challenge ? "challenge" : route.review ? "review" : null);
    else if (route.chapter) renderLearnChapter(route.book, route.chapter);
    else renderLearnBook(route.book);
  }

  // The lesson page's own events, delegated once on $content.
  let learnNotesTimer = 0;
  $content.addEventListener("click", e => {
    if (!e.target.closest(".lesson-page")) return;
    const key = e.target.closest(".mk-key");
    if (key) { mkPress(key.closest(".mk"), key.dataset.mk); return; }
    const submit = e.target.closest(".mk-submit");
    if (submit) { learnSubmitCheck(submit.closest(".lc-check")); return; }
    const show = e.target.closest(".lp-show");
    if (show) {
      const li = show.closest(".lp-prob"), notes = li.querySelector(".lp-notes").value;
      const prog = learnProgress();
      // A shown solution can be hidden again; "shown" keeps the fact that it was seen.
      if (show.classList.contains("is-open")) {
        li.querySelector(".lp-sol").hidden = true;
        show.setAttribute("aria-expanded", "false"); show.textContent = "Show Solution"; show.classList.remove("is-open");
        prog.problems[li.dataset.slug] = Object.assign(prog.problems[li.dataset.slug] || {}, { notes, hidden: true });
        saveLearn();
        return;
      }
      if (!notes.trim()) return;
      // The solution counts as seen only once it is on the screen; a failed load records nothing.
      showLearnSolution(li).then(shown => {
        if (!shown) return;
        const now = learnProgress(), text = li.querySelector(".lp-notes")?.value ?? notes;
        now.problems[li.dataset.slug] = { notes: text, shown: true };
        activity.record("learn", "exposure", li.dataset.slug, "solution-shown", "problem");
        saveLearn();
      });
      return;
    }
    if (e.target.closest(".lp-drawer-close")) { closeLearnDrawer(); return; }
    if (e.target.closest("[data-bk-top]")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: window.AppAccessibility.scrollBehavior() }); return; }
    // A lesson problem's "Jump to solution", and the solution's "Back to problem". The address is a
    // route, so these scroll instead of using #fragments.
    const jump = e.target.closest("[data-lx-jump]");
    if (jump) {
      const to = document.getElementById(jump.dataset.lxJump), bar = document.querySelector(".topbar");
      // The top bar covers the page only where it stays put (it scrolls away on a phone).
      const cover = bar && !window.matchMedia("(max-width: 900px)").matches ? bar.offsetHeight : 0;
      if (to) window.scrollTo({ top: to.getBoundingClientRect().top + window.scrollY - cover - 16, behavior: window.AppAccessibility.scrollBehavior() });
      return;
    }
    // A card link in the lesson opens in the drawer instead of leaving the page.
    const link = e.target.closest(".lp-main .card-link[data-card], .lp-preview .card-link[data-card]");
    if (link && state.lessonLinks !== "card" && BY_ID[link.dataset.card] && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      e.stopImmediatePropagation();
      hideCardPreview();
      openLearnDrawer(link.dataset.card);
    }
  }, true);
  // The work box starts about two lines tall and grows with what is typed; it is never dragged.
  function lpGrow(t) {
    t.style.height = "auto";
    t.style.height = (t.scrollHeight + t.offsetHeight - t.clientHeight) + "px";
  }
  function learnSubmitCheck(el) {
    if (!el) return;
    const route = getRoute();
    const d = route.type === "learn" && route.lesson ? learnLessonData(route.chapter, route.lesson) : null;
    const n = +el.dataset.check.split("#")[1], ch = d && d.checks[n - 1];
    const typed = mkPlain(el.querySelector(".mk-input").value);
    if (!ch || !typed) return;
    const res = el.querySelector(".lc-result");
    try { window.LearnAnswer.parse(typed); }
    catch (err) {
      res.hidden = false; res.className = "lc-result lc-unread";
      res.textContent = "This answer cannot be read yet. " + err.message;
      return;
    }
    const ok = window.LearnAnswer.same(typed, ch.answer);
    learnProgress().checks[el.dataset.check] = { a: typed, ok };
    activity.record("learn", "attempt", el.dataset.check, ok ? "correct" : "incorrect", "check");
    saveLearn();
    el.querySelector(".mk").classList.remove("is-open");
    el.querySelector(".mk-input").blur();
    learnCheckResult(el, ch, ok);
  }
  $content.addEventListener("input", e => {
    const input = e.target.closest(".lesson-page .mk-input");
    if (input) { if (!e.isComposing) mkTyped(input); mkPreview(input.closest(".mk")); return; }
    const notes = e.target.closest(".lesson-page .lp-notes");
    if (!notes) return;
    lpGrow(notes);
    const li = notes.closest(".lp-prob");
    const btn = li.querySelector(".lp-show");
    btn.disabled = !notes.value.trim() && !btn.classList.contains("is-open");
    // The note goes into the record at once and only the write waits, so typing in a second
    // problem can't drop the first one's note, and leaving the page writes what's pending.
    const prog = learnProgress(), cur = prog.problems[li.dataset.slug] || {};
    if (!notes.value.trim() && !cur.shown) delete prog.problems[li.dataset.slug];
    else prog.problems[li.dataset.slug] = Object.assign(cur, { notes: notes.value });
    clearTimeout(learnNotesTimer);
    learnNotesTimer = setTimeout(flushLearnNotes, 400);
  });
  function flushLearnNotes() { if (!learnNotesTimer) return; clearTimeout(learnNotesTimer); learnNotesTimer = 0; saveLearn(); }
  addEventListener("pagehide", flushLearnNotes);
  addEventListener("hashchange", flushLearnNotes);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushLearnNotes(); });
  $content.addEventListener("keydown", e => {
    const input = e.target.closest(".lesson-page .mk-input");
    if (input && e.key === "Enter") { e.preventDefault(); learnSubmitCheck(input.closest(".lc-check")); }
    else if (input && e.key === "Escape") { input.closest(".mk").classList.remove("is-open"); input.blur(); }
    else if (e.key === "Escape" && e.target.closest(".lp-drawer")) closeLearnDrawer();
  });
  $content.addEventListener("mousedown", e => { if (e.target.closest(".lesson-page .mk-key")) e.preventDefault(); });
  // The keypad opens with its box and closes on a press anywhere outside it.
  function mkOpen(box) {
    $content.querySelectorAll(".mk.is-open").forEach(x => { if (x !== box) x.classList.remove("is-open"); });
    if (box) { box.classList.add("is-open"); mkPreview(box); }
  }
  $content.addEventListener("focusin", e => { const input = e.target.closest(".lesson-page .mk-input"); if (input) mkOpen(input.closest(".mk")); });
  $content.addEventListener("click", e => { const input = e.target.closest(".lesson-page .mk-input"); if (input) mkOpen(input.closest(".mk")); });
  document.addEventListener("pointerdown", e => { if (!e.target.closest(".mk")) mkOpen(null); });
