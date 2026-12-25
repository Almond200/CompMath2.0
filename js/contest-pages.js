// Contest and year pages, problem statements, the topic and difficulty lists, and written solutions.
// Moved out of js/app.js, which calls this once while it starts and passes what is shared as `app`.
// A name that changes while the app runs, or is set later in js/app.js, is read as `app.name`.
window.AppContestPages = function (app) {
  const {
    activity, uiIcon, state, $content, BY_ID, getRoute, renderMath, kindOf, resourceList, inlineStudyLinks, ordinal,
    quantile, topicProfileHtml, savedStrategy, ROUNDED, refShort, refInGroup, stepChevron, famSlug, paperSlug,
    paperHref, FAM_LENGTH, contestKey, ELO_BIN, famCount, CT_YEARS, ctYearsOpen, detailBodyHtml, noteRecent,
    mathHtml, escapeAttr, practiceEligible, pastPapers, renderTopicPracticeSet, textbookPage, sectionSummary,
    contestSearchWords, contestAliasWords, contestWordScorer, render, updatePageTitle
  } = app;

  // ---------- Problem Database: competition/year navigator + per-problem detail ----------
  // A contest's papers in the order they were sat. A sitting is a year, except in 2021, when the
  // AMC 10 and 12 were held twice (spring, the contest moved from fall 2020, and fall): those
  // are two sittings, so "the contest before" a 2022 paper is fall 2021 and before fall 2021
  // it is spring 2021.
  const FAM_PAPERS = {};
  const sitOf = p => p.year * 10 + (/^Fall\b/i.test(p.cname) ? 2 : /^Spring\b/i.test(p.cname) ? 1 : 0);
  const sitLabel = s => { const y = Math.floor(s / 10), k = s % 10; return k === 2 ? `Fall ${y}` : k === 1 ? `Spring ${y}` : String(y); };
  const sitSpan = sits => sits.length === 1 ? sitLabel(sits[0]) : `${sitLabel(sits[0])}&ndash;${sitLabel(sits[sits.length - 1])}`;
  const paperKey = p => p.year + " " + p.cname;
  const primarySubject = p => { const id = p.tree.find(t => TOPIC_NODES.has(t)); return id ? topicPath(id)[0].id : null; };
  // An HMMT February paper is one round of the tournament, and the rounds differ in kind, so a
  // round is compared only with the same round in other years (owner, 2026-11-13): its "usual",
  // its rank and its years chart. The round was called Algebra until 2018 and Algebra and Number
  // Theory from 2019; they are one series. Other contests have one series per family.
  const roundOf = p => /^HMMT/.test(p.fam) ? p.cname.replace(/^HMMT \w+ /, "").replace(/^Algebra and Number Theory$/, "Algebra")
    // SMT's third subject was Advanced, then Discrete (Combinatorics and Number Theory in 2021): one series.
    : p.fam === "SMT" ? p.cname.replace(/^SMT /, "").replace(/^Advanced$/, "Discrete")
    : p.fam === "CMIMC" ? p.cname.replace(/^CMIMC /, "")
    : p.fam === "Utah State Math Contest" ? p.cname.replace(/^Utah State Math Contest /, "")
    : /^(BMT|BmMT|PUMaC Division [AB]|MATHCOUNTS (?:Chapter|State|National)|MBMT (?:Lower|Upper))$/.test(p.fam) ? p.cname.slice(p.fam.length + 1) : "";
  const roundSlug = slug => String(slug || "").replace(/algebra-and-number-theory$/, "algebra").replace(/^smt-advanced$/, "smt-discrete");
  function famPapers(fam, round = "") {
    const id = fam + "|" + round;
    if (FAM_PAPERS[id]) return FAM_PAPERS[id];
    const by = {};
    app.PROBLEM_DB.forEach(p => {
      if (p.fam !== fam || !Number.isFinite(p.elo) || roundOf(p) !== round) return;
      (by[paperKey(p)] = by[paperKey(p)] || { key: paperKey(p), sit: sitOf(p), year: p.year, cname: p.cname, ps: [] }).ps.push(p);
    });
    const papers = Object.values(by).sort((x, y) => x.sit - y.sit || x.cname.localeCompare(y.cname));
    papers.forEach(x => { x.desc = x.ps.map(p => p.elo).sort((u, v) => v - u); x.med = quantile(x.desc.slice().reverse(), 0.5); });
    return FAM_PAPERS[id] = papers;
  }
  // Which of two papers is harder: the higher median rating; on a tie (medians tie often), the
  // paper whose hardest problem is rated higher, then its second hardest, and so on down (owner,
  // 2026-11-11), so two papers share a rank only if every rating matches.
  function paperHarder(a, b) {
    if (a.med !== b.med) return a.med > b.med;
    for (let i = 0; i < Math.min(a.desc.length, b.desc.length); i++) if (a.desc[i] !== b.desc[i]) return a.desc[i] > b.desc[i];
    return false;
  }
  // What a set of papers says a paper usually looks like: the median rating at each question
  // number, the average number of problems filed first under each subject, and the median of
  // the papers' median ratings.
  function paperBaseline(papers) {
    const byNum = {}, subjects = {}, usual = {};
    papers.forEach(x => x.ps.forEach(p => {
      (byNum[p.num] = byNum[p.num] || []).push(p.elo);
      const sub = primarySubject(p);
      if (sub) subjects[sub] = (subjects[sub] || 0) + 1;
    }));
    Object.keys(byNum).forEach(n => { usual[n] = quantile(byNum[n].sort((x, y) => x - y), 0.5); });
    Object.keys(subjects).forEach(k => { subjects[k] /= papers.length; });
    return { count: papers.length, usual, subjects, med: quantile(papers.map(x => x.med).sort((x, y) => x - y), 0.5) };
  }
  // What the paper is compared with (owner, 2026-11-11: papers have grown harder, so the whole
  // record is not the fairest yardstick): every year, the five contests before it, the one
  // before it, or the other paper of its own sitting. The choice is kept while browsing.
  let paperBase = "recent";
  function paperBases(fam, ps) {
    const round = roundOf(ps[0]), series = round ? `${fam} ${round}` : fam;
    const papers = famPapers(fam, round), me = paperKey(ps[0]), sit = sitOf(ps[0]);
    const sits = [...new Set(papers.map(x => x.sit))], at = sits.indexOf(sit);
    const of = ss => papers.filter(x => ss.includes(x.sit));
    // The choices are named plainly ("Past 10 AMCs"; owner, 2026-11-11) and the exact years
    // are given in the line under the chart. "Past 10" is whole sittings, newest first, until
    // there are ten papers (five years of A and B papers, ten years of the AMC 8).
    const noun = /^AMC/.test(fam) ? "AMC" : /^AIME/.test(fam) ? "AIME" : "paper";
    const past = n => n === 1 ? `Last ${noun}` : `Past ${n} ${noun}s`, onPast = n => n === 1 ? `on the last ${noun}` : `on the past ${n} ${noun}s`;
    let recent = [];
    for (let i = at - 1; i >= 0 && of(recent).length < 10; i--) recent = [sits[i], ...recent];
    const prev = at > 0 ? [sits[at - 1]] : [], twins = papers.filter(x => x.sit === sit && x.key !== me);
    const nR = of(recent).length, nP = of(prev).length;
    return [
      papers.length >= 3 ? { id: "all", label: "All years", papers, than: "usual", key: `the usual rating at that question, over all ${papers.length} ${escapeAttr(series)} papers (${sitSpan([sits[0], sits[sits.length - 1]])})` } : null,
      nR > nP ? { id: "recent", label: past(nR), papers: of(recent), than: onPast(nR), key: `the usual rating at that question ${onPast(nR)} (${sitSpan(recent)})` } : null,
      nP ? { id: "prev", label: past(nP), papers: of(prev), than: onPast(nP), key: `the ${nP > 1 ? "usual " : ""}rating at that question ${onPast(nP)} (${sitLabel(prev[0])})` } : null,
      twins.length === 1 ? { id: "twin", label: escapeAttr(twins[0].cname.replace(/^(Spring|Fall) /, "")), papers: twins, than: `on the ${escapeAttr(twins[0].cname.replace(/^(Spring|Fall) /, ""))}`, key: `the rating at that question on the ${sitLabel(sit)} ${escapeAttr(twins[0].cname.replace(/^(Spring|Fall) /, ""))}` } : null
    ].filter(Boolean);
  }
  // One paper's page (owner, 2026-11-11): headline figures, the problems as plain tiles (a number
  // and a rating; the chips and solution text they used to carry are gone), then what the ratings
  // and tree filings say about the paper: its difficulty question by question and its subjects
  // against a chosen yardstick, the contest's median rating sitting by sitting, and its topics.
  function paperInfoHtml(fam, ps) {
    const rated = ps.filter(p => Number.isFinite(p.elo));
    const sec = (title, body, action = "") => `<section class="pp-sec">${action ? `<div class="pp-head"><h3 class="pp-h">${title}</h3>${action}</div>` : `<h3 class="pp-h">${title}</h3>`}${body}</section>`;
    const mockable = pastPapers().find(g => g.label === paperKey(ps[0]));
    const mock = mockable ? `<a class="hp-btn hp-btn-soft pp-mock" href="#/practice/mock/${escapeAttr(encodeURIComponent(mockable.label))}" data-goto="pr-mock">${mockable.minutes ? "Mock this paper" : "Practice this paper"}</a>` : "";
    const tiles = `<div class="br-list pp-tiles">${ps.map(p => `<a class="br-row" href="#/problem/${p.slug}"><span class="br-ref">Problem ${p.num}</span>${Number.isFinite(p.elo) ? `<span class="br-elo">${p.elo}</span>` : ""}</a>`).join("")}</div>`;
    if (!rated.length) return sec("Problems", tiles, mock);
    const round = roundOf(ps[0]), series = round ? `${fam} ${round}` : fam;
    const papers = famPapers(fam, round), bases = paperBases(fam, ps);
    const base = bases.find(x => x.id === paperBase) || bases.find(x => x.id === "recent") || bases[0] || null, cmp = base ? paperBaseline(base.papers) : null;
    const elos = rated.map(p => p.elo).sort((x, y) => x - y), med = quantile(elos, 0.5);
    const hardest = rated.reduce((x, y) => y.elo > x.elo ? y : x);
    // The two ends of the paper: the opening questions everyone is meant to get and the closing
    // five that separate the top scores (the first ten and last five of a 25-question paper,
    // the first and last five of a shorter one).
    const last = Math.max(...ps.map(p => p.num)), ends = last >= 10 ? [[1, last >= 20 ? 10 : 5], [last - 4, last]] : [];
    const signed = d => `${d > 0 ? "+" : d < 0 ? "&minus;" : ""}${Math.abs(d)}`;
    const stat = (big, small, title = "") => `<div class="pf-stat"${title ? ` title="${title}"` : ""}><b>${big}</b><span>${small}</span></div>`;
    const recent = bases.find(x => x.id === "recent"), me = papers.find(x => x.key === paperKey(ps[0]));
    const stats = `<div class="pf-stats pp-stats">${[
      stat(ps.length, "problems"),
      stat(med, "median rating"),
      ...ends.map(([lo, hi]) => { const xs = rated.filter(p => p.num >= lo && p.num <= hi).map(p => p.elo).sort((x, y) => x - y); return xs.length ? stat(quantile(xs, 0.5), `median of questions ${lo}&ndash;${hi}`) : ""; }),
      recent ? stat(signed(med - paperBaseline(recent.papers).med), `median rating against the ${recent.label.toLowerCase().replace(/amc/, "AMC").replace(/aime/, "AIME")}`) : "",
      papers.length >= 3 && me ? stat(ordinal(1 + papers.filter(x => paperHarder(x, me)).length), `hardest of all ${papers.length} ${escapeAttr(series)} papers`, "By median rating. A tie goes to the paper whose hardest problem is rated higher, then to the one whose second hardest is, and so on.") : ""
    ].join("")}</div>`;
    const chips = bases.length > 1 ? `<div class="pp-base"><span class="br-kids-l">Compare with</span><div class="fam-chips" role="group" aria-label="Compare with">${bases.map(x =>
      `<button type="button" class="fam-chip" data-pp-base="${x.id}" aria-pressed="${x === base}">${x.label}</button>`).join("")}</div></div>` : "";

    // Difficulty by question: a bar per problem (it opens the problem), with a tick at the
    // yardstick's rating for that question number.
    const top = Math.ceil(Math.max(hardest.elo, ...(cmp ? rated.map(p => cmp.usual[p.num] || 0) : [0])) / 500) * 500;
    const lines = []; for (let y = 1000; y < top; y += 1000) lines.push(y);
    const bars = ps.map(p => {
      const u = cmp ? cmp.usual[p.num] : null;
      if (!Number.isFinite(p.elo)) return `<span class="pq-bar"><span class="pq-n">${p.num}</span></span>`;
      return `<a class="pq-bar" href="#/problem/${p.slug}" data-tip="Problem ${p.num}: rated ${p.elo}${u ? `; ${base.label}: ${u}` : ""}" aria-label="Problem ${p.num}, rated ${p.elo}${u ? `, against ${u}` : ""}"><span class="pq-col"><i style="height:${(p.elo / top * 100).toFixed(1)}%"></i>${u ? `<b style="bottom:${(u / top * 100).toFixed(1)}%"></b>` : ""}</span><span class="pq-n">${p.num}</span></a>`;
    }).join("");
    const off = cmp ? rated.filter(p => cmp.usual[p.num]).map(p => ({ p, d: p.elo - cmp.usual[p.num] })).filter(x => Math.abs(x.d) >= 300).sort((x, y) => Math.abs(y.d) - Math.abs(x.d)) : [];
    const listed = xs => { const t = xs.slice(0, 4).map(x => `<a href="#/problem/${x.p.slug}">#${x.p.num}</a> (${signed(x.d)})`); return t.length < 3 ? t.join(" and ") : `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`; };
    const harder = off.filter(x => x.d > 0), easier = off.filter(x => x.d < 0);
    const versus = !cmp ? "" : !off.length ? `Every question is within 300 points of its rating ${base.than === "usual" ? "in the usual paper" : base.than}.`
      : [harder.length ? `Harder than ${base.than}: ${listed(harder)}.` : "", easier.length ? `Easier than ${base.than}: ${listed(easier)}.` : ""].filter(Boolean).join(" ");
    const curve = sec("Difficulty by question", `${chips}<div class="pq" style="--pq:${famColor(fam)}"><div class="pq-plot"><div class="pq-grid" aria-hidden="true">${lines.map(y => `<span class="pq-line" style="bottom:${(y / top * 100).toFixed(1)}%"><em>${y}</em></span>`).join("")}</div><div class="pq-bars${ps.length > 15 ? " pq-many" : ""}">${bars}</div></div></div>
      ${cmp ? `<p class="pp-note" style="--pq:${famColor(fam)}"><span class="pq-key"><i></i>this paper</span><span class="pq-key"><b></b>${base.key}</span></p><p class="pp-words">${versus}</p>` : ""}`);

    // Subjects: where the paper's problems are filed first, against the same yardstick.
    const bySub = {};
    rated.forEach(p => { const k = primarySubject(p); if (k) (bySub[k] = bySub[k] || []).push(p.elo); });
    const subs = TOPIC_ROOTS.filter(r => bySub[r.id] || (cmp && cmp.subjects[r.id])), subMax = Math.max(...subs.map(r => (bySub[r.id] || []).length));
    // A pie of the split beside the table (owner, 2026-11-11); each subject keeps one colour in
    // the pie, its dot and its bar, so the rows are the pie's legend.
    const total = subs.reduce((n, r) => n + (bySub[r.id] || []).length, 0);
    let turn = -Math.PI / 2;
    const slices = subs.filter(r => (bySub[r.id] || []).length).map(r => {
      const n = bySub[r.id].length, end = turn + 2 * Math.PI * n / total, at = t => `${(50 + 48 * Math.cos(t)).toFixed(2)},${(50 + 48 * Math.sin(t)).toFixed(2)}`;
      const shape = n === total ? `<circle cx="50" cy="50" r="48"` : `<path d="M50,50 L${at(turn)} A48,48 0 ${end - turn > Math.PI ? 1 : 0} 1 ${at(end)} Z"`;
      turn = end;
      return `${shape} style="fill:var(--subj-${r.id})"><title>${topicLabel(r)}: ${n} of ${total} (${Math.round(n / total * 100)}%)</title>${n === total ? "</circle>" : "</path>"}`;
    }).join("");
    const pie = `<svg class="pp-pie" viewBox="0 0 100 100" role="img" aria-label="Subjects: ${subs.map(r => `${topicLabel(r)} ${(bySub[r.id] || []).length}`).join(", ")}">${slices}</svg>`;
    const subjects = sec("Subjects", `<div class="pp-subjects">${pie}<table class="pf-table pp-table"><thead><tr><th scope="col" aria-label="Subject"></th><th class="pf-meter-cell"></th><th scope="col">Problems</th>${cmp ? `<th scope="col">${base.id === "all" ? "Usual" : base.label}</th>` : ""}<th scope="col"><span class="pf-long">Median rating</span><span class="pf-short" aria-hidden="true">Median</span></th></tr></thead><tbody>${subs.map(r => {
      const xs = (bySub[r.id] || []).sort((x, y) => x - y), u = cmp ? cmp.subjects[r.id] || 0 : 0;
      return `<tr><th scope="row"><i class="fam-dot" style="background:var(--subj-${r.id})"></i><a href="${topicHash(r.id)}">${topicHtml(r)}</a></th><td class="pf-meter-cell"><span class="pf-meter"><i style="width:${xs.length ? Math.max(2, xs.length / subMax * 100).toFixed(1) : 0}%;background:var(--subj-${r.id})"></i></span></td><td>${xs.length}</td>${cmp ? `<td>${Number.isInteger(u) ? u : u.toFixed(1)}</td>` : ""}<td>${xs.length ? quantile(xs, 0.5) : "&ndash;"}</td></tr>`;
    }).join("")}</tbody></table></div>${(kinds => { const parts = Object.entries(kinds).map(([k, n]) => `${n} ${k} problem${n === 1 ? "" : "s"}`); return parts.length ? `<p class="pp-words">${parts.join(" and ")} ${parts.length === 1 && Object.values(kinds)[0] === 1 ? "is" : "are"} not filed under a subject.</p>` : ""; })(rated.filter(p => p.offtree).reduce((o, p) => (o[p.offtree] = (o[p.offtree] || 0) + 1, o), {}))}`);

    // Over the years: the contest's median paper rating, sitting by sitting, with this paper's
    // sitting picked out. Each bar opens its year.
    const sits = [...new Set(papers.map(x => x.sit))], sit = sitOf(ps[0]);
    let years = "";
    if (sits.length >= 3) {
      const per = sits.map(s => { const xs = papers.filter(x => x.sit === s); return { s, year: xs[0].year, paper: round ? "/" + paperSlug(xs[0].cname) : "", n: xs.length, med: Math.round(xs.reduce((n, x) => n + x.med, 0) / xs.length) }; });
      // A sitting with two papers is one bar, both papers together; the page says so (owner,
      // 2026-11-11), since the page itself is about one of the two.
      const pair = papers.some(x => /[AB]$/.test(x.cname)) ? "A and B papers" : papers.some(x => /\bII$/.test(x.cname)) ? "I and II papers" : "", cur = per.find(x => x.s === sit);
      const both = n => n === 2 ? "both papers" : `its ${n} papers`;
      // The bars start from a labelled floor, not zero: a rise of a few hundred points is the
      // whole story here and would vanish on a scale from zero.
      const yTop = Math.ceil(Math.max(...per.map(x => x.med)) / 100) * 100, yLow = Math.max(0, Math.floor(Math.min(...per.map(x => x.med)) / 100) * 100 - 200);
      const mean = xs => Math.round(xs.reduce((n, x) => n + x.med, 0) / xs.length);
      const first = per.slice(0, Math.min(5, per.length >> 1)), last = per.slice(-first.length);
      const drift = mean(last) - mean(first);
      // A long run of sittings (the AMC 12 back to the 1950 AHSME) cannot label every bar: label
      // round years only, every 2, 5 or 10, always the current sitting, never right beside it, and
      // half as many on a phone (owner, 2026-11-15).
      const step = per.length <= 30 ? 1 : per.length <= 60 ? 2 : per.length <= 120 ? 5 : 10, at = per.findIndex(x => x.s === sit);
      const labelled = (x, i) => i === at || (step === 1 || (x.year % step === 0 && (i === 0 || per[i - 1].year !== x.year) && Math.abs(i - at) > 1));
      const halved = (x, i) => i !== at && (step === 1 ? i % 2 === 1 || Math.abs(i - at) === 1 : x.year % (2 * step) !== 0 || Math.abs(i - at) <= step);
      years = sec("Over the years", `<div class="py-plot"><span class="py-axis" aria-hidden="true"><em>${yTop}</em><em>${yLow}</em></span><div class="py" style="--pq:${famColor(fam)}">${per.map((x, i) =>
        `<a class="py-bar${x.s === sit ? " is-cur" : ""}${labelled(x, i) ? "" : " py-nolab"}${halved(x, i) ? " py-half" : ""}" href="#/problems/${famSlug(fam)}/${x.year}${x.paper}" data-tip="${sitLabel(x.s)}${x.n > 1 ? `, ${both(x.n)}` : ""}: median paper rating ${x.med}" aria-label="${sitLabel(x.s)}${x.n > 1 ? `, ${both(x.n)}` : ""}, median paper rating ${x.med}"${x.s === sit ? ' aria-current="true"' : ""}><span class="py-col"><i style="height:${((x.med - yLow) / (yTop - yLow) * 100).toFixed(1)}%"></i></span><span class="py-n">${String(x.year).slice(2)}${x.s % 10 === 2 ? "F" : x.s % 10 === 1 ? "S" : ""}</span></a>`).join("")}</div></div>
        <p class="pp-words">${pair ? `Each bar is one sitting of the contest, with its ${pair} taken together. ` : ""}The median ${escapeAttr(series)} paper was rated ${mean(first)} in ${sitSpan(first.map(x => x.s))} and ${mean(last)} in ${sitSpan(last.map(x => x.s))}: ${drift === 0 ? "no change" : `${Math.abs(drift)} points ${drift > 0 ? "harder" : "easier"}`}. ${cur.n > 1 ? `${sitLabel(sit)} averages ${cur.med} over ${both(cur.n)}; this paper is rated ${med}.` : `This paper is rated ${med}.`}</p>`);
    }

    // Topics: the areas (one level under a subject) the paper's problems fall in, most first.
    const areas = {};
    ps.forEach(p => new Set(p.tree.filter(t => TOPIC_NODES.has(t)).map(t => { const path = topicPath(t); return path[Math.min(1, path.length - 1)].id; })).forEach(id => { areas[id] = (areas[id] || 0) + 1; }));
    const areaIds = Object.keys(areas).sort((x, y) => areas[y] - areas[x] || TOPIC_NODES.get(x).order - TOPIC_NODES.get(y).order);
    const topics = areaIds.length ? sec("Topics", `<div class="br-kids pp-areas">${areaIds.map(id => `<a class="br-kid" href="${topicHash(id)}">${topicHtml(TOPIC_NODES.get(id))}<span class="br-count">${areas[id]}</span></a>`).join("")}</div>`) : "";
    return stats + sec("Problems", tiles, mock) + curve + subjects + years + topics;
  }
  // Choosing what to compare with redraws the page in place.
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-pp-base]");
    if (!b) return;
    paperBase = b.dataset.ppBase;
    const y = window.scrollY;
    renderProblems(getRoute());
    window.scrollTo(0, y);
    $content.querySelector(`.db-group.is-shown [data-pp-base="${paperBase}"]`)?.focus({ preventScroll: true });
  });
  // One sitting of one contest, opened from the Practice page: every year of that contest
  // one click away at the top, a toggle between the year's papers (at every width since
  // 2026-11-11; it began as the phone's), the chosen paper's page, and the neighbouring years
  // at the foot. Problems are searched from the main search box.
  function renderProblems(route) {
    app.shownIds = [];
    if (route?.fam === "chmmc" && app.DB_TREE.CMM?.[route.year]) {
      const paper = route.paper ? "/" + route.paper.replace(/^chmmc-/, "cmm-") : "";
      history.replaceState(null, "", `#/problems/cmm/${route.year}${paper}`);
      route = getRoute();
    }
    const fam = route && route.fam && app.FAM_BY_SLUG[route.fam] ? app.FAM_BY_SLUG[route.fam] : null;
    if (!fam || !app.DB_TREE[fam]) { history.replaceState(null, "", "#/practice"); render(); return; }
    const years = Object.keys(app.DB_TREE[fam]).map(Number).sort((a, b) => b - a);
    // A year the archive doesn't have shows the latest year, and the address and tab title say
    // so instead of naming the missing year (audit item 131).
    if (route.year && !app.DB_TREE[fam][route.year]) {
      history.replaceState(null, "", `#/problems/${route.fam}/${years[0]}`);
      route = getRoute();
    }
    const year = route.year && app.DB_TREE[fam][route.year] ? route.year : years[0];
    const groups = {};
    app.DB_TREE[fam][year].forEach(p => { (groups[p.cname] = groups[p.cname] || []).push(p); });
    // Spring before Fall within a year (2021 had both), then A before B.
    const seasonRank = gn => /^Spring\b/i.test(gn) ? 0 : /^Fall\b/i.test(gn) ? 1 : 0;
    // Advanced Topics occupies the counting slot in the historical subject-paper order.
    // This affects the tabs only; its difficulty series remains separate from Combinatorics.
    // SMT's Advanced test (2011 to 2014) sits where Discrete does later.
    const tabKey = gn => gn.replace(/Advanced Topics$/, "Combinatorics").replace(/^SMT Advanced$/, "SMT Discrete");
    const gnames = Object.keys(groups).sort((a, b) => seasonRank(a) - seasonRank(b) || tabKey(a).localeCompare(tabKey(b)));
    // #/problems/aime/2025/aime-i names one paper (a contest result in the search links there,
    // and the toggle writes it): the page opens on it.
    let shownG = gnames.findIndex(gn => paperSlug(gn) === route.paper);
    if (shownG < 0) shownG = Math.max(0, gnames.findIndex(gn => roundSlug(paperSlug(gn)) === roundSlug(route.paper)));
    const twoSittings = gnames.some(gn => /^Spring\b/i.test(gn)) && gnames.some(gn => /^Fall\b/i.test(gn));
    const body = gnames.map((gn, k) => {
      const ps = groups[gn].sort((a, b) => a.num - b.num);
      return `<div class="db-group${k === shownG ? " is-shown" : ""}" data-g="${k}"${gnames.length > 1 ? ` id="ct-paper-panel-${k}" role="tabpanel" aria-labelledby="ct-paper-tab-${k}"` : ""}>${paperInfoHtml(fam, ps)}</div>`;
    }).join("");
    const i = years.indexOf(year);
    const newer = years[i - 1], older = years[i + 1];
    // A step to another year keeps the paper being looked at (the same round of HMMT, the same
    // A or B paper), when that year has it; the year page falls back to its first paper.
    let curPaper = gnames.length > 1 ? paperSlug(gnames[shownG]) : "";
    const yhref = y => `#/problems/${famSlug(fam)}/${y}`, ystep = y => `${yhref(y)}${curPaper ? "/" + curPaper : ""}`;
    $content.innerHTML = `
      <div class="back-row"><a class="back-link" href="#/practice">${uiIcon("arrow-left")} Practice</a></div>
      <div class="section-header topic-header">
        <div class="book-eyebrow">Practice</div>
        <h1>${escapeAttr(fam)} <span class="db-main-year">${year}</span></h1>
      </div>
      <div class="ct-years ct-years-page">${years.map(y => `<a href="${yhref(y)}"${y === year ? ' aria-current="page"' : ""}>${y}</a>`).join("")}</div>
      <div class="ct-yearbar" aria-label="Year">
        ${older ? `<a class="ct-yb-step" href="${ystep(older)}" data-step-year="${older}" aria-label="${older}">${stepChevron(-1)}</a>` : `<span class="ct-yb-step is-off" aria-hidden="true">${stepChevron(-1)}</span>`}
        <select class="ct-yb-select" aria-label="Year">${years.map(y => `<option value="${y}"${y === year ? " selected" : ""}>${y}</option>`).join("")}</select>
        ${newer ? `<a class="ct-yb-step" href="${ystep(newer)}" data-step-year="${newer}" aria-label="${newer}">${stepChevron(1)}</a>` : `<span class="ct-yb-step is-off" aria-hidden="true">${stepChevron(1)}</span>`}
      </div>
      ${gnames.length > 1 ? `<div class="ct-papers" role="tablist" aria-label="Contest papers">${gnames.map((gn, k) => `<button type="button" role="tab" id="ct-paper-tab-${k}" aria-controls="ct-paper-panel-${k}" data-g="${k}" aria-selected="${k === shownG}">${escapeAttr(gn.replace(new RegExp("^" + year + "\\s*"), "").replace(/^(Spring|Fall) AMC /, "$1 ").replace(new RegExp(`^(?:${ROUNDED}|BmMT) (.+)$`), (_, r) => r))}</button>`).join("")}</div>${twoSittings ? `<p class="pp-twice">${escapeAttr(fam)} was held twice in 2021: in spring, the contest moved from fall 2020, and again in fall.</p>` : ""}` : ""}
      ${body}
      <nav class="topic-nav" aria-label="Neighbouring years">
        ${older ? `<a class="topic-step" href="${ystep(older)}" data-step-year="${older}"><span class="ts-dir">${uiIcon("arrow-left")} Earlier</span><span class="ts-name">${escapeAttr(fam)} ${older}</span></a>` : "<span></span>"}
        ${newer ? `<a class="topic-step topic-step-next" href="${ystep(newer)}" data-step-year="${newer}"><span class="ts-dir">Later ${uiIcon("arrow-right")}</span><span class="ts-name">${escapeAttr(fam)} ${newer}</span></a>` : ""}
      </nav>`;
    renderMath($content);
    // The phone's year bar is a menu; the paper toggle shows one paper at a time and writes
    // the paper into the address, so a reload or a shared link opens the same one.
    const sel = $content.querySelector(".ct-yb-select");
    if (sel) sel.addEventListener("change", () => { location.hash = ystep(+sel.value); });
    const tabs = $content.querySelector(".ct-papers");
    if (tabs) tabs.addEventListener("click", e => {
      const b = e.target.closest("[data-g]");
      if (!b) return;
      tabs.querySelectorAll("[data-g]").forEach(t => t.setAttribute("aria-selected", String(t === b)));
      $content.querySelectorAll(".db-group").forEach(g => g.classList.toggle("is-shown", g.dataset.g === b.dataset.g));
      curPaper = paperSlug(gnames[+b.dataset.g]);
      history.replaceState(history.state, "", `${yhref(year)}/${curPaper}`);
      $content.querySelectorAll("[data-step-year]").forEach(a => { a.href = ystep(+a.dataset.stepYear); });
      updatePageTitle(getRoute(), gnames[+b.dataset.g]);
    });
  }
  // The AoPS "See also" box, rebuilt against our own data: the sitting, previous and next,
  // and every problem number in the paper. Numbers we have not tagged are shown but inert, so
  // the strip doubles as a coverage map instead of hiding the gaps.
  function contestNavHtml(p) {
    const sibs = app.CONTEST_TREE[contestKey(p)] || [];
    if (!sibs.length) return "";
    const i = sibs.findIndex(q => q.slug === p.slug);
    const prev = i > 0 ? sibs[i - 1] : null;
    const next = i >= 0 && i < sibs.length - 1 ? sibs[i + 1] : null;
    const bySlot = {}; sibs.forEach(q => { bySlot[q.num] = q; });
    const total = Math.max(FAM_LENGTH[p.fam] || 0, sibs[sibs.length - 1].num);
    const cells = [];
    for (let k = 1; k <= total; k++) {
      const q = bySlot[k];
      cells.push(q
        ? `<a class="cn-num${q.slug === p.slug ? " cn-here" : ""}" href="#/problem/${q.slug}"${q.slug === p.slug ? ' aria-current="true"' : ""}>${k}</a>`
        : `<span class="cn-num cn-missing" title="Not yet in the database">${k}</span>`);
    }
    const side = (label, q) => q
      ? `<a class="cn-side" href="#/problem/${q.slug}"><span class="cn-side-label">${label}</span><span class="cn-side-ref">Problem ${q.num}</span></a>`
      : `<span class="cn-side cn-side-off"><span class="cn-side-label">${label}</span><span class="cn-side-ref">&mdash;</span></span>`;
    const famHref = paperHref(p);
    return `
      <nav class="contest-nav" aria-label="Other problems in this contest">
        <div class="cn-head"><a href="${famHref}">${escapeAttr(p.year + " " + p.cname)}</a></div>
        <div class="cn-sides">${side("Preceded by", prev)}${side("Followed by", next)}</div>
        <div class="cn-nums">${cells.join("")}</div>
        <div class="cn-foot"><a href="${famHref}">All ${escapeAttr(p.fam)} problems</a></div>
      </nav>`;
  }

  // ---------- Problem statements ----------
  // Keep the MAA files at the root so the existing importer can refresh them independently.
  const MAA_RE = /\b(AMC|AIME|AJHSME)\b/;
  const HMMT_STATEMENTS = {
    dir: "hmmt",
    credit: "© HMMT"
  };
  const CEMC_STATEMENTS = {
    dir: "cemc",
    credit: "© University of Waterloo (CEMC)"
  };
  const MAA_CREDIT = "© Mathematical Association of America";
  const AHSME_STATEMENTS = { dir: "ahsme", credit: MAA_CREDIT };
  // Statements reproduced with the organizers' permission (owner, 2026-11-20).
  const PERMITTED_STATEMENTS = {
    "SMT": { dir: "smt", credit: "© Stanford Math Tournament" },
    "BMT": { dir: "bmt", credit: "© Berkeley Math Tournament" },
    "BmMT": { dir: "bmmt", credit: "© Berkeley Math Tournament" },
    "ARML": { dir: "arml", credit: "© American Regions Mathematics League" },
    "ARML Local": { dir: "arml", credit: "© American Regions Mathematics League" },
    "CMIMC": { dir: "cmimc", credit: "© Carnegie Mellon Informatics and Mathematics Competition" },
    "CHMMC": { dir: "chmmc", credit: "© Caltech Harvey Mudd Math Competition" },
    "CMM": { dir: "chmmc", credit: "© Caltech Math Meet" },
    "Duke Math Meet": { dir: "duke", credit: "© Duke Math Meet" },
    "MMATHS": { dir: "mmaths", credit: "© Yale Math Competitions" },
    "Girls in Math at Yale": { dir: "gmay", credit: "© Yale Math Competitions" },
    "UMD HSMC": { dir: "umd", credit: "© University of Maryland High School Mathematics Competition" },
    "Lehigh": { dir: "lehigh", credit: "© Lehigh University High School Math Contest" },
    "Utah State Math Contest": { dir: "utah", credit: "© Utah State Math Contest" },
    "Columbus State Tournament": { dir: "columbus", credit: "© Columbus State Invitational Mathematics Tournament" },
    "MBMT Lower": { dir: "mbmt", credit: "© Montgomery Blair Math Tournament" },
    "MBMT Upper": { dir: "mbmt", credit: "© Montgomery Blair Math Tournament" },
    "Calgary Junior Math Contest": { dir: "calgary", credit: "© University of Calgary Junior Mathematics Contest" },
    "PUMaC Division A": { dir: "pumac", credit: "© Princeton University Mathematics Competition" },
    "PUMaC Division B": { dir: "pumac", credit: "© Princeton University Mathematics Competition" }
  };
  function problemSourceLabel(p) {
    if (p.sourceMirror) return "Open the original paper (mirror)";
    return p.urlLabel === "archive" ? "Open in archive" : "Open on AoPS";
  }
  function archiveStatement(p) {
    if (p.year >= 1998 && p.year <= 2026 && /^HMMT (February|November)$/.test(p.fam)) return HMMT_STATEMENTS;
    if (p.year >= 1998 && /^(Pascal|Cayley|Fermat) Contest$/.test(p.fam)) return CEMC_STATEMENTS;
    if (/\bAHSME\b/.test(p.ref)) return AHSME_STATEMENTS;
    return PERMITTED_STATEMENTS[p.fam] || null;
  }
  const hasProblemStatement = p => MAA_RE.test(p.ref) || !!archiveStatement(p);
  // The statement file a problem lives in: its contest's folder and year, or the MAA year file. Sets graded from
  // other contests' keys (2026-11-22) load their statements from these folders.
  const statementFile = p => { const a = archiveStatement(p); return a ? `${a.dir}/${p.year}` : p.year; };
  // Bumped by tools/fetch-live-statements.py whenever the statement files change, so a browser that
  // cached an older file loads the new one.
  const STATEMENTS_V = 141;
  const statementLoads = {};
  function loadStatements(file) {
    if (!statementLoads[file]) {
      statementLoads[file] = new Promise(res => {
        const sc = document.createElement("script");
        sc.src = `js/data/problems/statements/${file}.js?v=${STATEMENTS_V}`;
        sc.onload = () => res(true);
        sc.onerror = () => { delete statementLoads[file]; sc.remove(); res(false); };
        document.head.appendChild(sc);
      });
    }
    return statementLoads[file];
  }
  // `box` picks the section to fill: the problem page's own, or the home page's problem of the day.
  function showStatement(p, box = "#prob-st", preferMock = false, hideCredit = false) {
    const wrap = box instanceof Element ? box : $content.querySelector(`${box}[data-slug="${p.slug}"]`);
    if (!wrap) return;
    const extra = window.MATH_MOCK_EXTRAS?.[p.slug];
    const source = archiveStatement(p);
    const useMock = extra && (preferMock || !source);
    const archive = useMock ? null : source;
    (useMock ? Promise.resolve(true) : loadStatements(archive ? `${archive.dir}/${p.year}` : p.year)).then(loaded => {
      if (!wrap.isConnected) return;
      const body = wrap.querySelector(".prob-statement");
      const st = useMock ? extra.statement : window.MATH_STATEMENTS?.[p.slug];
      if (!st && !loaded) {
        body.innerHTML = `<p class="statement-failed" role="status">The problem could not load. Check your connection. <button type="button" class="hp-btn hp-btn-soft">Try again</button></p>`;
        body.querySelector("button").onclick = event => {
          event.currentTarget.disabled = true;
          // The set page also draws its answer choices from the statement.
          if (wrap.classList.contains("practice-set-st")) renderTopicPracticeSet();
          else showStatement(p, wrap, preferMock, hideCredit);
        };
        wrap.hidden = false;
        return;
      }
      if (!st) return;
      body.textContent = "";
      // A figure sits in the text as @@fig:<path>@@ and uses an SVG or PNG in the figures directory.
      (typeof st === "string" ? st : st.s).split(/@@fig:([^@]+)@@/).forEach((part, i) => {
        if (i % 2) {
          const img = new Image();
          img.className = "prob-figure"; img.alt = "Figure for the problem";
          // The SVGs come at the size of a printed page figure, which reads small on screen:
          // draw them at one consistent size.
          img.addEventListener("load", () => {
            const nw = img.naturalWidth, nh = img.naturalHeight;
            if (!nw || !nh) return;
            // The same size for every figure, whatever the file: scale it (up or down) to fit a 420 by 280 box.
            let k = Math.min(420 / nw, 280 / nh);
            // A thin strip (a row of numbered cards) would shrink to unreadable digits, so it may run wider.
            if (nh * k < 60) k = Math.min(600 / nw, 60 / nh);
            img.style.width = Math.round(nw * k) + "px";
          });
          img.src = "js/data/problems/figures/" + part + "?v=" + STATEMENTS_V;
          body.appendChild(img);
        } else if (part) {
          // Each answer choice on its own line is its own block, so a tall fraction cannot run
          // into the choice above or below it.
          part.split(/\n(?=\([A-E]\) )/).forEach(piece => {
            if (/^\([A-E]\) /.test(piece)) {
              const d = document.createElement("div");
              d.className = "prob-choice";
              // A choice that is a picture is marked @@ci:<file>|<height>@@ and sits small beside its letter.
              piece.replace(/\n+$/, "").split(/@@ci:([^|@]+)\|?([^@]*)@@/).forEach((bit, k, arr) => {
                if (k % 3 === 1) {
                  const im = new Image();
                  im.className = "prob-choice-img"; im.alt = "Answer choice";
                  im.style.maxHeight = arr[k + 1] || "4rem";
                  im.src = "js/data/problems/figures/" + bit + "?v=" + STATEMENTS_V;
                  d.appendChild(im);
                } else if (k % 3 === 0 && bit) d.appendChild(document.createTextNode(bit));
              });
              body.appendChild(d);
            } else body.appendChild(document.createTextNode(piece));
          });
        }
      });
      const inPractice = wrap.classList.contains("practice-set-st");
      const credit = source?.credit || (MAA_RE.test(p.ref) ? MAA_CREDIT : "");
      if (credit && !hideCredit && !wrap.querySelector(".statement-credit")) {
        wrap.insertAdjacentHTML("beforeend", `<p class="prob-note statement-credit">${escapeAttr(credit)}</p>`);
      }
      const fallback = wrap.parentElement.querySelector("[data-statement-fallback]");
      if (fallback) {
        fallback.hidden = true;
        if (inPractice && fallback.parentElement.classList.contains("practice-paper")) fallback.parentElement.hidden = true;
      }
      wrap.hidden = false;
      renderMath(wrap);
    });
  }
  // ---------- Topics and difficulty (owner, 2026-11-11) ----------
  // The topic tree (js/data/topic-tree.js) and the Elo ratings feed three places: the Topic and
  // Difficulty sections of How this problem works, and the two pages opened from Practice's
  // Contests panel, Problems by topic and Problems by difficulty. A problem files under one to
  // three tree nodes; a branch holds everything filed under it or below it.
  const TOPIC_NODES = new Map((window.MATH_TOPIC_TREE || []).map(([id, name, parent], order) =>
    [id, { id, name, parent, order, children: [] }]));
  TOPIC_NODES.forEach(n => { if (n.parent && TOPIC_NODES.has(n.parent)) TOPIC_NODES.get(n.parent).children.push(n.id); });
  const TOPIC_ROOTS = [...TOPIC_NODES.values()].filter(n => !n.parent);
  const topicPath = id => { const out = []; let n = TOPIC_NODES.get(id); while (n) { out.unshift(n); n = TOPIC_NODES.get(n.parent); } return out; };
  // A node's name as plain text (no LaTeX), for the dense tree rail and its labels.
  const topicLabel = n => escapeAttr(window.PracticeTopics.label(n.name));
  // A topic's name as HTML: its $...$ parts set by KaTeX (as everywhere else in the app), the rest
  // escaped. topicLabel stays plain text for attributes, SVG titles and aria labels.
  const topicHtml = n => mathHtml(n.name);
  const topicPools = new Map();
  function topicProblems(id) {
    if (!app.problemCatalog) return [];
    if (!topicPools.has(id)) topicPools.set(id, app.problemCatalog.forTopic(id));
    return topicPools.get(id);
  }
  const topicHash = id => "#/browse/topics/" + id;
  // A problem's topics as small trees, one per subject: each path runs from the subject down to
  // the node it is filed under, and paths that share a beginning share it on the page. The whole
  // connector is drawn in SVG at one stroke width: a stem down the list's left edge and an elbow
  // (corner and arrowhead together) that starts on it, so the two meet at the same thickness at
  // any zoom. (A CSS-drawn stem snaps to whole pixels and an SVG elbow does not.)
  const PTREE_ELBOW = `<svg class="ptree-stem" aria-hidden="true"><line x1=".75" y1="0" x2=".75" y2="100%"/></svg><svg class="ptree-elbow" viewBox="0 0 20 12" width="20" height="12" aria-hidden="true"><path d="M.75 0v2a4 4 0 0 0 4 4H18.5M14.5 2l4 4-4 4"/></svg>`;
  function topicTreeHtml(p) {
    const paths = p.tree.filter(id => TOPIC_NODES.has(id)).map(topicPath);
    if (!paths.length) return `<p class="chain-empty">${p.offtree ? "n/a" : "Not filed yet."}</p>`;
    const filed = new Set(p.tree);
    const trie = new Map();
    for (const path of paths) {
      let level = trie;
      for (const n of path) {
        if (!level.has(n.id)) level.set(n.id, { n, kids: new Map() });
        level = level.get(n.id).kids;
      }
    }
    const node = (n, root) => `<a class="ptree-node${root ? " ptree-root" : ""}${filed.has(n.id) ? " is-filed" : ""}" href="${topicHash(n.id)}">${n.name}</a>`;
    const branch = level => `<ul class="ptree-list">${[...level.values()].sort((a, b) => a.n.order - b.n.order).map(({ n, kids }) =>
      `<li>${PTREE_ELBOW}${node(n)}${kids.size ? branch(kids) : ""}</li>`).join("")}</ul>`;
    return `<div class="ptree">${[...trie.values()].sort((a, b) => a.n.order - b.n.order).map(root =>
      `<div class="ptree-group">${node(root.n, true)}${root.kids.size ? branch(root.kids) : ""}</div>`).join("")}</div>`;
  }
  // Difficulty: Elo ratings in bins of 200. Each contest has its own colour (the level tokens),
  // so one chart can stack every contest and still show which is which.
  const FAM_COLOR = { "AMC 8": "var(--level-mc)", "AMC 10": "var(--level-10)", "AMC 12": "var(--level-12)", "AIME": "var(--level-aime)", "HMMT November": "var(--level-hmmtn)", "PUMaC Division A": "var(--level-pumac-a)", "PUMaC Division B": "var(--level-pumac-b)", "BMT": "var(--level-bmt)", "BmMT": "var(--level-bmmt)", "ARML": "var(--level-arml)", "ARML Local": "var(--level-arml-local)", "SMT": "var(--level-smt)", "Duke Math Meet": "var(--level-dmm)", "CHMMC": "var(--level-chmmc)", "CMM": "var(--level-chmmc)", "UMD HSMC": "var(--level-umd)", "CMIMC": "var(--level-cmimc)", "Math Prize for Girls": "var(--level-mpfg)", "MMATHS": "var(--level-mmaths)", "Girls in Math at Yale": "var(--level-gim)", "Lehigh": "var(--level-lehigh)", "Utah State Math Contest": "var(--level-utah)", "MATHCOUNTS Chapter": "var(--level-mcc)", "MATHCOUNTS State": "var(--level-mcs)", "MATHCOUNTS National": "var(--level-mcn)", "MBMT Lower": "var(--level-mbl)", "MBMT Upper": "var(--level-mbu)", "Calgary Junior Math Contest": "var(--level-calg)", "Columbus State Tournament": "var(--level-cols)", "Fermat Contest": "var(--level-fermat)", "Cayley Contest": "var(--level-cayley)", "Pascal Contest": "var(--level-pascal)", "UKMT SMC": "var(--level-ukmt)", "UKMT IMC": "var(--level-ukmti)", "UKMT JMC": "var(--level-ukmtj)" };
  const famColor = f => FAM_COLOR[f] || "var(--level-oly)";

  // The scale ends at 3800 unless a problem is rated above that (owner, 2026-11-12: harder
  // contests than the AIME may be added); both ends grow to include every actual rating.

  const eloBins = () => Array.from({ length: (app.ELO_HI - app.ELO_LO) / ELO_BIN }, (_, i) => app.ELO_LO + i * ELO_BIN);
  const binOf = elo => Math.min(app.ELO_HI - ELO_BIN, Math.max(app.ELO_LO, Math.floor(elo / ELO_BIN) * ELO_BIN));
  const famDot = f => `<i class="fam-dot" style="background:${famColor(f)}"></i>`;
  // The chart: one bar per bin, stacked by contest, its height the bin's share of the tallest bin.
  // `shown` are the contests drawn, `active` those in colour (the rest stay as a grey backdrop);
  // `mark` is a rating drawn as a line, `selected` the bin whose problems are listed below. Every
  // bar links to its range on the difficulty page, unless `pool` is some other set of problems.
  function eloChartHtml({ pool = app.PROBLEM_DB, shown = app.RATED_FAMS, active = shown, mark = null, selected = null, compact = false, links = true, focus = true } = {}) {
    const bins = eloBins(), counts = new Map(bins.map(b => [b, {}]));
    for (const p of pool) if (Number.isFinite(p.elo) && shown.includes(p.fam)) { const c = counts.get(binOf(p.elo)); c[p.fam] = (c[p.fam] || 0) + 1; }
    const total = (b, fams) => fams.reduce((n, f) => n + (counts.get(b)[f] || 0), 0);
    const max = Math.max(1, ...bins.map(b => total(b, shown))), span = app.ELO_HI - app.ELO_LO;
    const order = [...shown.filter(f => active.includes(f)), ...shown.filter(f => !active.includes(f))];
    // `focus: false` draws every bar at full strength: a card's or a topic's chart marks its
    // median with the line, and no one bar is the subject.
    const cur = !links || !focus ? null : mark != null ? binOf(mark) : selected;
    const bars = bins.map(b => {
      const n = total(b, shown), on = total(b, active);
      const segs = order.filter(f => counts.get(b)[f]).map(f => `<i style="flex:${counts.get(b)[f]};background:${active.includes(f) ? famColor(f) : "var(--border)"}"></i>`).join("");
      const label = `${on} problem${on === 1 ? "" : "s"}`, col = `<span style="height:${n ? Math.max(1.5, n / max * 100).toFixed(1) : 0}%">${segs}</span>`;
      // The whole column answers the pointer, not only the drawn bar, so hovering it tints the
      // column and shows its range and count at once (`data-tip`, drawn by CSS; the browser's
      // own tooltip came late and lingered over the wrong column). A column with no problems
      // behaves the same, "0 problems" and all, and still opens its range (owner, 2026-11-11:
      // an empty stretch of the chart should not feel dead).
      const tip = `${b}–${b + ELO_BIN - 1}: ${label}`, here = `${on ? "" : " is-empty"}${cur === b ? " is-cur" : ""}"${selected === b ? ' aria-current="true"' : ""}`;
      if (!links) return `<span class="elo-bar${on ? "" : " is-empty"}" data-tip="${tip}">${col}</span>`;
      return `<a class="elo-bar${here} href="#/browse/difficulty/${b}" aria-label="${label} rated ${b} to ${b + ELO_BIN - 1}" data-tip="${tip}">${col}</a>`;
    }).join("");
    const line = mark != null ? `<span class="elo-mark" style="left:${((Math.min(app.ELO_HI, Math.max(app.ELO_LO, mark)) - app.ELO_LO) / span * 100).toFixed(2)}%"></span>` : "";
    const ticks = Array.from({ length: Math.floor((app.ELO_HI - ELO_BIN - app.ELO_LO) / 800) + 1 }, (_, i) => app.ELO_LO + 800 * i).map(t => `<span style="left:${((t - app.ELO_LO) / span * 100).toFixed(2)}%">${t}</span>`).join("");
    return `<div class="elo-chart${compact ? " is-compact" : ""}${cur != null ? " has-cur" : ""}"><div class="elo-bars">${bars}${line}</div><div class="elo-ticks" aria-hidden="true">${ticks}</div></div>`;
  }
  // On a problem page: the rating, where it sits among its own contest's problems, and that
  // contest's chart with a line at the rating. The chips compare it with another contest instead:
  // every contest that has rated problems, HMMT February included (owner, 2026-11-11), so a
  // contest added later gets its chip without a change here.
  const ratedIn = fam => app.PROBLEM_DB.filter(p => Number.isFinite(p.elo) && (!fam || p.fam === fam));
  function eloNote(elo, fam, manual) {
    const pool = ratedIn(fam), below = pool.filter(q => q.elo < elo).length;
    return `Harder than ${Math.round(below / Math.max(1, pool.length) * 100)}% of ${fam || "all"} problems${manual ? " (estimated)" : ""}`;
  }
  function difficultyHtml(p) {
    if (!Number.isFinite(p.elo)) return `<p class="chain-empty">Not rated yet.</p>`;
    const fam = app.RATED_FAMS.includes(p.fam) ? p.fam : null, manual = p.eloSource === "manual";
    return `<div class="elo-box" data-elo="${p.elo}"${manual ? " data-manual" : ""}>
      <p class="elo-head"><span class="elo-num">${p.elo}</span><span class="elo-note">${eloNote(p.elo, fam, manual)}</span></p>
      <div class="elo-plot">${eloChartHtml({ shown: fam ? [fam] : app.RATED_FAMS, mark: p.elo, compact: true })}</div>
      <div class="fam-chips" role="group" aria-label="Compare with">${[...app.RATED_FAMS, null].map(f =>
        `<button type="button" class="fam-chip" data-elo-fam="${f ? famSlug(f) : "all"}" aria-pressed="${f === fam}"${famExtra(f && f !== fam && !CORE_FAMS.has(f), "problem-rating-contests")}>${f ? famDot(f) : ""}${f || "All contests"}</button>`).join("")}${famMoreBtn(extraFams(app.RATED_FAMS.filter(f => f !== fam)), "fam-chip", "problem-rating-contests")}</div>
    </div>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-elo-fam]");
    if (!b) return;
    const box = b.closest(".elo-box"), elo = +box.dataset.elo, fam = app.FAM_BY_SLUG[b.dataset.eloFam] || null;
    box.querySelector(".elo-plot").innerHTML = eloChartHtml({ shown: fam ? [fam] : app.RATED_FAMS, mark: elo, compact: true });
    box.querySelector(".elo-note").textContent = eloNote(elo, fam, box.hasAttribute("data-manual"));
    box.querySelectorAll("[data-elo-fam]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  });

  // ---------- Practice's Contests list: groups, a finder and jump chips (owner, 2026-11-21) ----------
  // The list grew to some forty contests, so it is grouped under headings that open and close, with a finder
  // for a contest name or a year and a chip per group to jump to it.
  const CT_GROUPS = [
    ["maa", "AMC and AIME", f => /^(AMC \d+|AIME)$/.test(f)],
    ["college", "College tournaments", f => /^(HMMT (February|November)|PUMaC|CMIMC|SMT|BMT|BmMT|CHMMC|CMM|Duke Math Meet|MMATHS|Girls in Math|UMD HSMC|Lehigh|Math Prize)/.test(f)],
    ["middle", "Middle school", f => /^(MATHCOUNTS|MBMT)/.test(f)],
    ["regional", "Regional and state", f => /^(ARML|Utah State|Columbus State|Calgary)/.test(f)],
    ["intl", "Canada and the UK", f => /^(Pascal|Cayley|Fermat|UKMT)/.test(f)]
  ];
  const ctGroupsOpen = new Set();
  const ctGroupsOf = fams => {
    const out = CT_GROUPS.map(([key, label, test]) => ({ key, label, items: fams.filter(test) })).filter(g => g.items.length);
    const rest = fams.filter(f => !CT_GROUPS.some(g => g[2](f)));
    if (rest.length) out.push({ key: "other", label: "Other contests", items: rest });
    return out;
  };
  const ctYearsHtml = (f, years) => (ctYearsOpen.has(f) ? years : years.slice(0, CT_YEARS)).map(y => `<a href="#/problems/${famSlug(f)}/${y}">${y}</a>`).join("") + (years.length > CT_YEARS
    ? `<button type="button" class="show-more-btn ct-years-more" data-ct-years="${escapeAttr(f)}" aria-expanded="${ctYearsOpen.has(f)}">${ctYearsOpen.has(f) ? "Show fewer" : `Show ${years.length - CT_YEARS} more year${years.length - CT_YEARS === 1 ? "" : "s"}`}</button>` : "");
  function contestFinderHtml(fams) {
    const groups = ctGroupsOf(fams);
    return `<div class="ct-find mock-paper-search"><input id="ct-find" class="set-find-input" type="search" placeholder="Find a contest or year" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="ct-find-options" aria-label="Find a contest or year">
          <div id="ct-find-options" class="set-find-list" role="listbox" aria-label="Contests" hidden></div></div>
          <div class="fam-chips ct-jump" role="group" aria-label="Jump to a group of contests">${groups.map(g => `<button type="button" class="fam-chip" data-ct-jump="${g.key}">${escapeAttr(g.label)}<span class="br-count">${g.items.length}</span></button>`).join("")}<button type="button" class="ct-fold-all" id="ct-fold-all">Collapse all</button></div>`;
  }
  function contestGroupsHtml(fams, yearsOf) {
    return ctGroupsOf(fams).map(g => {
      const n = g.items.reduce((t, f) => t + famCount(f), 0);
      return `<details class="ct-group" data-ct-group="${g.key}" id="ct-group-${g.key}"${ctGroupsOpen.has(g.key) ? " open" : ""}>
            <summary><span class="ct-group-name">${escapeAttr(g.label)}</span><span class="ct-group-n">${g.items.length} contest${g.items.length === 1 ? "" : "s"} &middot; ${n.toLocaleString("en-US")} problems</span></summary>
            <div class="ct-group-rows">${g.items.map((f, i, a) => `
            <div class="ct-row${i && famSeries(a[i - 1]) === famSeries(f) ? " ct-same" : ""}" data-ct-fam="${escapeAttr(f)}">
              <a class="ct-name" href="#/problems/${famSlug(f)}/${yearsOf(f)[0]}"><span class="ct-t">${f}</span><span class="ct-n">${famCount(f).toLocaleString("en-US")} problem${famCount(f) === 1 ? "" : "s"}</span></a>
              <div class="ct-years">${ctYearsHtml(f, yearsOf(f))}</div>
            </div>`).join("")}</div></details>`;
    }).join("");
  }
  // Index paper titles once. A search without a year offers the latest sitting of each round.
  let contestFinderIndex;
  function contestMatches(query, globalSearch = false) {
    if (!app.FAMILIES.length) return [];
    if (!contestFinderIndex) {
      contestFinderIndex = [];
      for (const f of app.FAMILIES) {
        const aliases = contestAliasWords(f), seen = new Set();
        const years = Object.keys(app.DB_TREE[f]).map(Number).sort((a, b) => b - a);
        for (const year of years) {
          const names = [...new Set(app.DB_TREE[f][year].map(p => p.cname))];
          for (const cname of names) {
            const round = roundOf({ fam: f, cname });
            const series = round || (/^(AMC |AIME$)/.test(f) ? cname.replace(/^(Fall|Spring) /, "") : "");
            const latest = !seen.has(series);
            seen.add(series);
            const href = `#/problems/${famSlug(f)}/${year}${names.length > 1 ? "/" + paperSlug(cname) : ""}`;
            contestFinderIndex.push({ fam: f, cname, year, latest, latestYear: year === years[0], aliases, href,
              words: contestSearchWords(cname), label: round ? cname : f });
          }
        }
      }
    }
    const tokens = contestSearchWords(query);
    const yearTokens = tokens.filter(w => /^\d{4}$/.test(w));
    const words = tokens.filter(w => !yearTokens.includes(w));
    const descriptor = /\b(?:contests?|competitions?|tournaments?)\b/i.test(query);
    if (!tokens.length && !descriptor) return [];
    const identify = words.filter(w => !/^(math|high|school|university|state|junior|senior|individual|team|number|theory|algebra|geometry|division|[abi]|\d+)$/.test(w));
    if (globalSearch && !descriptor && !identify.length) return [];
    const score = contestWordScorer(words);
    const identities = identify.map(w => contestWordScorer([w]));
    const version = words.some(w => /^(a|b|i|ii|fall|spring|ahsme|ajhsme)$/.test(w));
    const out = [];
    for (const p of contestFinderIndex) {
      if (yearTokens.length ? !yearTokens.includes(String(p.year)) : !p.latest) continue;
      if (!yearTokens.length && /^(AMC |AIME$)/.test(p.fam) && !version
          && !p.latestYear) continue;
      if (globalSearch && !descriptor && !identities.some(matches => Number.isFinite(matches(p.aliases)))) continue;
      const quality = score(p.words, p.aliases);
      if (!Number.isFinite(quality)) continue;
      const full = p.words.join(" ") === words.join(" ");
      const rank = quality * 100 + (full ? 0 : p.words.length) - (descriptor && /contest/i.test(p.fam) ? 0.5 : 0);
      out.push({ ...p, quality, score: rank, label: yearTokens.length ? p.year + " " + p.cname : version ? p.cname : p.label });
    }
    out.sort((a, b) => a.score - b.score || b.year - a.year);
    if (!out.length) return [];
    const cutoff = out[0].quality + (out[0].quality < 4 ? 3 : 1);
    const seenLinks = new Set();
    return out.filter(x => {
      if (x.quality > cutoff) return false;
      const key = !yearTokens.length && x.label === x.fam && !version ? x.fam : x.href;
      if (seenLinks.has(key)) return false;
      seenLinks.add(key);
      return true;
    }).slice(0, globalSearch ? 6 : yearTokens.length && !words.length ? 120 : 40);
  }
  function wireContestFinder(root) {
    const input = root.querySelector("#ct-find"); if (!input) return;
    const options = root.querySelector("#ct-find-options"), groups = [...root.querySelectorAll(".ct-group")], foldAll = root.querySelector("#ct-fold-all");
    let choices = [], active = -1;
    const matches = () => contestMatches(input.value);
    function close() { options.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); active = -1; }
    function highlight() {
      [...options.children].forEach((b, i) => { b.classList.toggle("is-cur", i === active); b.setAttribute("aria-selected", String(i === active)); });
      if (choices[active]) input.setAttribute("aria-activedescendant", "ct-find-opt-" + active); else input.removeAttribute("aria-activedescendant");
    }
    function suggest() {
      choices = matches();
      options.innerHTML = input.value.trim() && !choices.length ? `<div class="set-find-empty">No contest matches.</div>`
        : choices.map((c, i) => `<button type="button" class="set-find-opt" id="ct-find-opt-${i}" role="option" aria-selected="false">${escapeAttr(c.label)}</button>`).join("");
      active = choices.length ? 0 : -1; options.hidden = !options.innerHTML; input.setAttribute("aria-expanded", String(!options.hidden)); highlight();
      [...options.querySelectorAll("button")].forEach((b, i) => {
        b.addEventListener("mousemove", () => { active = i; highlight(); });
        b.addEventListener("click", () => { location.hash = choices[i].href; });
      });
    }
    input.addEventListener("input", suggest);
    input.addEventListener("focus", () => { if (input.value.trim()) suggest(); });
    input.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.preventDefault(); if (options.hidden) input.value = ""; close(); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (options.hidden) suggest(); else if (choices.length) active = (active + (e.key === "ArrowDown" ? 1 : -1) + choices.length) % choices.length; highlight(); }
      else if (e.key === "Enter" && !options.hidden && choices[active]) { e.preventDefault(); location.hash = choices[active].href; }
    });
    root.querySelector(".ct-find").addEventListener("focusout", e => { if (!e.relatedTarget?.closest(".ct-find")) close(); });
    const syncFold = () => { foldAll.textContent = groups.some(g => g.open) ? "Collapse all" : "Expand all"; };
    groups.forEach(g => g.addEventListener("toggle", () => {
      if (!g.isConnected) return;
      if (g.open) ctGroupsOpen.add(g.dataset.ctGroup);
      else ctGroupsOpen.delete(g.dataset.ctGroup);
      syncFold();
    }));
    root.querySelectorAll("[data-ct-jump]").forEach(b => b.addEventListener("click", () => {
      const g = root.querySelector(`#ct-group-${b.dataset.ctJump}`); if (!g) return;
      g.open = true; ctGroupsOpen.add(b.dataset.ctJump); syncFold();
      g.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      g.querySelector("summary").focus({ preventScroll: true });
    }));
    foldAll.addEventListener("click", () => {
      const anyOpen = groups.some(g => g.open); ctGroupsOpen.clear();
      groups.forEach(g => { g.open = !anyOpen; if (!anyOpen) ctGroupsOpen.add(g.dataset.ctGroup); });
      syncFold();
    });
    syncFold();
  }

  // Contest filters feature the AMC and AIME. Profiles and card problems show the first three
  // available contests. Expansions reset on navigation unless Settings opens them by default.
  const CONTEST_PREVIEW = 3;
  const CORE_FAMS = new Set(["AMC 8", "AMC 10", "AMC 12", "AIME"]);
  const contestExpansions = new Map();
  const famsOpen = key => contestExpansions.get(key) ?? state.contestLists === "show";
  // n counts the contests hidden when the list is folded.
  const famMoreLabel = (n, open) => open ? "Show fewer contests" : `Show ${n} more contest${n === 1 ? "" : "s"}`;
  const famMoreBtn = (n, cls = "show-more-btn", key = "browse-contests") => n > 0 ? `<button type="button" class="${cls} fam-more-btn" data-fam-list="${key}" data-fam-n="${n}" aria-expanded="${famsOpen(key)}">${famMoreLabel(n, famsOpen(key))}</button>` : "";
  // Every contest is rendered; a folded row carries the list's key and is hidden
  // while the list is folded, so the button only shows or hides it, without redrawing the page
  // (owner, 2026-11-15: a redraw cleared typed input and moved the page).
  const famExtra = (extra, key) => extra ? ` data-fam-extra="${key}"${famsOpen(key) ? "" : " hidden"}` : "";
  // Papers of one contest (the AMC 8, 10 and 12; HMMT February and November; ARML and ARML Local;
  // PUMaC's two divisions) sit together in the Contests list, without a rule between them (owner, 2026-11-14).
  const famSeries = f => f.replace(/^(?:CHMMC|CMM)$/, "Caltech Math Meet").replace(/^AMC \d+$/, "AMC").replace(/^MATHCOUNTS (Chapter|State|National)$/, "MATHCOUNTS").replace(/^(Fermat|Cayley|Pascal) Contest$/, "CEMC").replace(/^UKMT [SIJ]MC$/, "UKMT").replace(/^(MMATHS|Girls in Math at Yale)$/, "Yale Math Competitions").replace(/^(BMT|BmMT)$/, "Berkeley Math Tournament").replace(/ (February|November|Local|Division [AB]|Lower|Upper)$/, "");
  const extraFams = list => list.filter(f => !CORE_FAMS.has(f)).length;
  document.addEventListener("click", e => {
    const b = e.target.closest(".fam-more-btn");
    if (!b) return;
    const y = window.scrollY;
    const key = b.dataset.famList, open = !famsOpen(key), top = b.getBoundingClientRect().top;
    contestExpansions.set(key, open);
    document.querySelectorAll(`[data-fam-extra="${CSS.escape(key)}"]`).forEach(el => { el.hidden = !open; });
    document.querySelectorAll(`.fam-more-btn[data-fam-list="${CSS.escape(key)}"]`).forEach(x => {
      x.setAttribute("aria-expanded", String(open)); x.textContent = famMoreLabel(+x.dataset.famN, open);
    });
    // Opening keeps the page where it is, so the new contests appear in place; folding keeps the
    // pressed button under the pointer, since the rows above it go away.
    window.scrollTo(0, open ? y : y + b.getBoundingClientRect().top - top);
  });

  // ---------- Problems by topic, Problems by difficulty ----------
  // Two separate pages (owner, 2026-11-11). Both list problems grouped by contest, and both carry
  // the same contest chips: a chip switches its contest off and on, on the chart and in the lists.
  const BROWSE_PAGE = 30;
  let browseOff = new Set();          // contests switched off, kept while moving between pages
  const browseBackHtml = () => `<div class="back-row"><a class="back-link" href="#/practice/contests" data-goto="pr-contests">${uiIcon("arrow-left")} Contests</a></div>`;
  function famChipsHtml(problems) {
    const all = app.FAMILIES.filter(f => problems.some(p => p.fam === f)), fams = all;
    // Select all and Deselect all (owner, 2026-11-14): deselect, then choose the one contest wanted.
    const offN = all.filter(f => browseOff.has(f)).length;
    return `<div class="fam-bulk"><button type="button" class="fam-bulk-btn" data-br-all="on"${offN ? "" : " disabled"}>Select all</button><button type="button" class="fam-bulk-btn" data-br-all="off"${offN === all.length ? " disabled" : ""}>Deselect all</button></div>
      <div class="fam-chips" role="group" aria-label="Contests shown">${fams.map(f =>
      `<button type="button" class="fam-chip" data-br-fam="${escapeAttr(f)}" aria-pressed="${!browseOff.has(f)}"${famExtra(!CORE_FAMS.has(f), "browse-contests")}>${famDot(f)}${f}<span class="br-count">${problems.filter(p => p.fam === f).length.toLocaleString("en-US")}</span></button>`).join("")}${famMoreBtn(extraFams(all), "fam-chip")}</div>`;
  }
  function browseGroupsHtml(key, problems, sort) {
    if (app.browseKey !== key) { app.browseKey = key; app.browseOpen = new Set(state.contestLists === "show" ? app.FAMILIES : []); }
    const groups = app.FAMILIES.filter(f => !browseOff.has(f)).map(f => {
      const list = problems.filter(p => p.fam === f).sort(sort);
      if (!list.length) return "";
      const shown = app.browseOpen.has(f) ? list : list.slice(0, BROWSE_PAGE);
      return `<section class="br-group"><h3 class="br-group-h">${famDot(f)}${f}<span class="br-count">${list.length.toLocaleString("en-US")} problem${list.length === 1 ? "" : "s"}</span></h3>
        <div class="br-list">${shown.map(p => `<a class="br-row" href="#/problem/${p.slug}" title="${escapeAttr(refShort(p.ref))}"><span class="br-ref">${refInGroup(p.ref)}</span><span class="br-elo">${Number.isFinite(p.elo) ? p.elo : "–"}</span></a>`).join("")}</div>
        ${list.length > shown.length ? `<button type="button" class="show-more-btn" data-br-more="${escapeAttr(f)}">Show ${list.length - shown.length} more problem${list.length - shown.length === 1 ? "" : "s"}</button>`
          : list.length > BROWSE_PAGE ? `<button type="button" class="show-more-btn" data-br-less="${escapeAttr(f)}">Show fewer</button>` : ""}</section>`;
    }).join("");
    return groups || `<p class="chain-empty">${app.FAMILIES.every(f => browseOff.has(f) || !problems.some(p => p.fam === f)) ? "No contest is chosen: choose one above." : "No problems here."}</p>`;
  }
  const eloOf = p => Number.isFinite(p.elo) ? p.elo : 1e9;
  const byEasiest = (a, b) => eloOf(a) - eloOf(b) || b.year - a.year || a.ref.localeCompare(b.ref, undefined, { numeric: true });
  const byNewest = (a, b) => b.year - a.year || a.ref.localeCompare(b.ref, undefined, { numeric: true });
  // The topic tree as a rail: every branch opens and closes in place, and the page beside it shows
  // the chosen topic. Subjects start open to their areas; the path to the chosen topic is opened.
  let ttOpen = new Set(TOPIC_ROOTS.map(r => r.id));
  function topicRailHtml(sel) {
    const row = (n, d) => {
      const kids = n.children.length, open = kids && ttOpen.has(n.id);
      return `<li><div class="tt-row${n.id === sel ? " is-cur" : ""}" style="--d:${d}">${kids
        ? `<button type="button" class="tt-tw" data-tt="${n.id}" aria-expanded="${!!open}" aria-label="${open ? "Collapse" : "Expand"} ${topicLabel(n)}">${uiIcon("chevron-right")}</button>`
        : `<span class="tt-tw" aria-hidden="true"></span>`}<a class="tt-name" href="${topicHash(n.id)}"${n.id === sel ? ' aria-current="page"' : ""}>${topicHtml(n)}</a><span class="br-count">${topicProblems(n.id).length.toLocaleString("en-US")}</span></div>${open ? `<ul>${n.children.map(c => row(TOPIC_NODES.get(c), d + 1)).join("")}</ul>` : ""}</li>`;
    };
    return `<ul class="tt-list">${TOPIC_ROOTS.map(r => row(r, 0)).join("")}</ul>`;
  }
  document.addEventListener("click", e => {
    const fold = e.target.closest("[data-tp-toggle]");
    if (fold) {
      app.topicProfileOpen = !app.topicProfileOpen;
      const y = window.scrollY;
      renderBrowse(getRoute());
      window.scrollTo(0, y);
      $content.querySelector("[data-tp-toggle]")?.focus({ preventScroll: true });
      return;
    }
    const tw = e.target.closest("[data-tt]");
    if (tw) {
      const rail = tw.closest(".tt"), top = rail.scrollTop, id = tw.dataset.tt;
      ttOpen.has(id) ? ttOpen.delete(id) : ttOpen.add(id);
      rail.querySelector(".tt-body").innerHTML = topicRailHtml(rail.dataset.sel || null);
      rail.scrollTop = top;
      rail.querySelector(`[data-tt="${id}"]`)?.focus({ preventScroll: true });
      return;
    }
    const bulk = e.target.closest("[data-br-all]");
    if (bulk) {
      browseOff = bulk.dataset.brAll === "on" ? new Set() : new Set(app.FAMILIES);
      const y = window.scrollY, which = bulk.dataset.brAll;
      renderBrowse(getRoute());
      window.scrollTo(0, y);
      const again = $content.querySelector(`[data-br-all="${which}"]`);
      (again && !again.disabled ? again : $content.querySelector(`[data-br-all]:not([disabled])`))?.focus({ preventScroll: true });
      return;
    }
    const fam = e.target.closest("[data-br-fam]"), more = e.target.closest("[data-br-more]"), less = e.target.closest("[data-br-less]"), mob = e.target.closest(".tt-mobile-btn");
    if (mob) { const open = mob.closest(".browse-topics").classList.toggle("rail-open"); mob.setAttribute("aria-expanded", String(open)); return; }
    // Show fewer folds a contest's list back to its first rows and brings its heading into view,
    // since the button sat at the foot of a long list that has just gone.
    if (less) {
      const f = less.dataset.brLess;
      app.browseOpen.delete(f);
      renderBrowse(getRoute());
      const again = $content.querySelector(`[data-br-more="${CSS.escape(f)}"]`), head = again?.closest(".br-group")?.querySelector(".br-group-h");
      if (head) { const top = head.getBoundingClientRect().top; if (top < (document.querySelector(".topbar")?.offsetHeight || 0) + 8 || top > window.innerHeight) window.scrollTo({ top: window.scrollY + top - (document.querySelector(".topbar")?.offsetHeight || 0) - 14, behavior: "instant" }); }
      again?.focus({ preventScroll: true });
      return;
    }
    if (!fam && !more) return;
    if (fam) {
      const f = fam.dataset.brFam;
      // Switching the last contest off leaves none chosen (owner, 2026-11-14), as Deselect all does.
      browseOff.has(f) ? browseOff.delete(f) : browseOff.add(f);
    } else app.browseOpen.add(more.dataset.brMore);
    const y = window.scrollY, name = fam ? "data-br-fam" : null, value = fam && fam.dataset.brFam;
    renderBrowse(getRoute());
    window.scrollTo(0, y);
    if (name) $content.querySelector(`[${name}="${CSS.escape(value)}"]`)?.focus({ preventScroll: true });
    else if (more) $content.querySelector(`[data-br-less="${CSS.escape(more.dataset.brMore)}"]`)?.focus({ preventScroll: true });
  });
  function renderBrowse(route) {
    app.shownIds = [];
    const railTop = $content.querySelector(".tt")?.scrollTop ?? null;
    if (route.kind === "topics") {
      const node = (route.node && TOPIC_NODES.get(route.node)) || null;
      if (node) topicPath(node.id).forEach(n => { if (n.children.length) ttOpen.add(n.id); });
      let main;
      if (!node) {
        main = `<div class="detail-head"><h1 class="card-name">Problems by topic</h1></div>
          <p class="practice-panel-intro">Every problem is filed in one tree of topics, from a subject down to a specific kind of problem. Choose a topic to see its problems, grouped by contest.</p>
          <div class="br-subjects">${TOPIC_ROOTS.map(r => `<section class="br-subject"><h3><a href="${topicHash(r.id)}">${topicHtml(r)}</a><span class="br-count">${topicProblems(r.id).length.toLocaleString("en-US")} problems</span></h3>
            <ul>${r.children.map(c => TOPIC_NODES.get(c)).map(c => `<li><a href="${topicHash(c.id)}">${topicHtml(c)}</a><span class="br-count">${topicProblems(c.id).length}</span></li>`).join("")}</ul></section>`).join("")}</div>`;
      } else {
        const all = topicProblems(node.id), kids = node.children.map(c => TOPIC_NODES.get(c));
        const crumbs = [`<a href="#/browse/topics">Topics</a>`, ...topicPath(node.id).slice(0, -1).map(n => `<a href="${topicHash(n.id)}">${topicHtml(n)}</a>`)].join(` <span aria-hidden="true">›</span> `);
        main = `<div class="br-crumbs">${crumbs}</div>
          <div class="detail-head"><h1 class="card-name">${node.name}</h1></div>
          <p class="practice-panel-intro">${all.length.toLocaleString("en-US")} problem${all.length === 1 ? "" : "s"}${kids.length ? ", including its subtopics" : ""}. Each contest's problems run from easiest to hardest.</p>
          ${kids.length ? `<div class="br-kids"><span class="br-kids-l">Subtopics</span>${kids.map(c => `<a class="br-kid" href="${topicHash(c.id)}">${topicHtml(c)}<span class="br-count">${topicProblems(c.id).length}</span></a>`).join("")}</div>` : ""}
          ${topicProfileHtml(node, all)}
          ${topicLessonsHtml(node.id)}
          <h3 class="pp-h tp-problems-h">Problems</h3>
          ${famChipsHtml(all)}
          ${browseGroupsHtml("t:" + node.id, all, byEasiest)}`;
      }
      $content.innerHTML = `<div class="detail browse-page">${browseBackHtml()}<div class="book-eyebrow prob-eyebrow">Practice</div>
        <div class="browse-topics${node ? "" : " is-index"}">
          <button type="button" class="hp-btn hp-btn-soft tt-mobile-btn" aria-expanded="false">All topics</button>
          <nav class="tt" aria-label="Topics" data-sel="${node ? node.id : ""}"><div class="tt-h">Topics</div><div class="tt-body">${topicRailHtml(node && node.id)}</div></nav>
          <div class="browse-main">${main}</div>
        </div></div>`;
      const rail = $content.querySelector(".tt"), cur = rail.querySelector(".tt-row.is-cur");
      if (railTop != null) rail.scrollTop = railTop;
      if (cur) {
        // Keep the chosen topic in view inside the rail, without moving the page.
        const r = cur.getBoundingClientRect(), box = rail.getBoundingClientRect();
        if (r.top < box.top + 8 || r.bottom > box.bottom - 8) rail.scrollTop += r.top - box.top - box.height / 3;
      }
    } else {
      const rated = app.PROBLEM_DB.filter(p => Number.isFinite(p.elo));
      const active = app.RATED_FAMS.filter(f => !browseOff.has(f));
      const inBinN = b => rated.filter(p => binOf(p.elo) === b && active.includes(p.fam)).length;
      const filled = eloBins().filter(b => inBinN(b));
      // With no range chosen, the fullest one opens, so the page never starts empty.
      const bin = route.bin != null ? binOf(route.bin) : filled.slice().sort((a, b) => inBinN(b) - inBinN(a))[0] ?? app.ELO_LO;
      const inBin = rated.filter(p => binOf(p.elo) === bin);
      const prev = filled.filter(b => b < bin).pop(), next = filled.find(b => b > bin);
      const step = (b, dir, label) => b != null ? `<a class="br-step" href="#/browse/difficulty/${b}" aria-label="${label}: ${b} to ${b + ELO_BIN - 1}">${uiIcon("chevron-" + dir)}</a>` : `<span class="br-step is-off" aria-hidden="true">${uiIcon("chevron-" + dir)}</span>`;
      const shownN = inBin.filter(p => active.includes(p.fam)).length;
      $content.innerHTML = `<div class="detail browse-page">${browseBackHtml()}<div class="book-eyebrow prob-eyebrow">Practice</div>
        <div class="detail-head"><h1 class="card-name">Problems by difficulty</h1></div>
        <p class="practice-panel-intro">Every problem has an Elo rating: the higher the rating, the harder the problem. The chart shows how the ratings spread; choose a bar to list the problems in that range.</p>
        <section class="elo-panel">${famChipsHtml(rated)}${eloChartHtml({ active, selected: bin })}</section>
        <div class="br-band">${step(prev, "left", "Easier range")}<h3 class="br-band-h">Rated ${bin} to ${bin + ELO_BIN - 1}</h3>${step(next, "right", "Harder range")}<span class="br-count">${shownN.toLocaleString("en-US")} problem${shownN === 1 ? "" : "s"}</span></div>
        ${browseGroupsHtml("d:" + bin, inBin, byNewest)}</div>`;
    }
    renderMath($content);
  }

  // ---------- Written solutions ----------
  // A complete solution, written for the app and checked by computation, sits below "How this
  // problem works". The solutions are stored one file per year under js/data/problems/solutions/
  // and loaded when a problem page opens, like the statements. A file may also register figures
  // as MATH_BODY_DIAGRAMS["sol:<slug>"], placed in the text with the {{figure:name}} marker the
  // write-ups use. SOLUTION_YEARS lists the files that exist, so a year with none makes no
  // request. Full written solutions are deferred (CONVENTIONS, 2026-10-16), so it is empty.
  const SOLUTION_YEARS = new Set([]);
  const SOLUTIONS_V = 1;
  const solutionLoads = {};
  function loadSolutions(year) {
    if (!solutionLoads[year]) {
      solutionLoads[year] = new Promise(res => {
        const sc = document.createElement("script");
        sc.src = `js/data/problems/solutions/${year}.js?v=${SOLUTIONS_V}`;
        sc.onload = () => res(true);
        sc.onerror = () => res(false);
        document.head.appendChild(sc);
      });
    }
    return solutionLoads[year];
  }
  function showSolution(p, box = "#prob-sol") {
    loadSolutions(p.year).then(() => {
      const sol = window.MATH_SOLUTIONS && window.MATH_SOLUTIONS[p.slug];
      const wrap = $content.querySelector(`${box}[data-slug="${p.slug}"]`);
      if (!sol || !wrap) return;
      wrap.querySelector(".prob-solution-body").innerHTML = detailBodyHtml(sol, "sol:" + p.slug);
      wrap.hidden = false;
      renderMath(wrap);
    });
  }

  // The "How this problem works" box. With Settings -> Practice -> Strategy on "Click to show",
  // its contents wait behind a button so the reader can try the problem first.
  // A figure we drew for a problem printed without one is help a contestant would not have, so it
  // shows only here, with the solution: under the box's title, above the strategy (owner, 2026-10-31).
  function ownFigureHtml(p) {
    const fig = (window.MATH_PROBLEM_DIAGRAMS || {})[p.slug];
    return fig ? `<div class="diagram prob-own-figure">${fig}</div>` : "";
  }
  // How this problem works in sections (owner, 2026-11-11), each headed like Study a concept
  // more: Topic (where it sits in the topic tree), Difficulty (its Elo among its contest's),
  // Brief solution(s), then Study a concept more.
  const chainSec = (title, body) => `<div class="chain-study chain-sec"><h4 class="chain-study-h">${title}</h4>${body}</div>`;
  function officialSolutionNote(p) {
    if (p.slug === "2012-mathcounts-national-sprint-22") return "The organizer’s errata explains the two answers accepted for this problem.";
    const legacy = /^2000 HMMT February /.test(p.ref);
    // The canonical archive's 2000 algebra solution PDF orders these three items differently.
    const solution = legacy && /^2000 HMMT February Algebra,/.test(p.ref)
      ? ({ 4: 6, 5: 4, 6: 5 }[p.num] || p.num) : p.num;
    const number = solution !== p.num
      ? `; paper problem ${p.num} is solution ${solution}`
      : p.num ? `; this is problem ${p.num}` : "";
    return `The round's official ${p.solKind === "answer-key" ? "answer key" : "solutions"}, as one PDF${number}.${legacy
      ? ` The <a href="https://www.hmmt.org/www/archive/32" target="_blank" rel="noopener noreferrer">HMMT February 2000 archive</a> links these PDFs, which are headed “Rice Mathematics Tournament 2000.”` : ""}`;
  }
  function officialSolutionHtml(p, gradingNote) {
    const label = p.solAops ? "Open the solutions on AoPS" :
      p.solKind === "answer-key" ? "Open the official answer key" : "Open the official solution";
    const noteId = gradingNote ? `grading-note-${p.slug}` : "";
    const note = gradingNote ? `<strong>Grading note.</strong> ${escapeAttr(gradingNote)}` :
      p.solAops ? "The Art of Problem Solving wiki's page for this problem, with its solutions." :
      /^ARML/.test(p.fam) ? `The contest's official booklet, open at the Individual round's solutions${p.num ? `; this is problem I-${p.num}` : ""}.` :
      officialSolutionNote(p);
    return `<p class="chain-strategy chain-official">
      <a class="hp-btn aops-btn" href="${escapeAttr(p.solUrl)}" target="_blank" rel="noopener noreferrer"${noteId ? ` aria-describedby="${noteId}"` : ""}>${label} <span aria-hidden="true">${uiIcon("arrow-up-right")}</span></a>
      <span class="chain-official-note"${noteId ? ` id="${noteId}"` : ""}>${note}</span></p>`;
  }
  // A brief solution's text: a blank line starts a paragraph, and lines opening "- " are a list.
  function chainTextHtml(text) {
    return text.split(/\n{2,}/).map(part => /^- /.test(part)
      ? `<ul class="chain-strategy chain-list">${part.split(/\n(?=- )/).map(item => `<li>${item.slice(2)}</li>`).join("")}</ul>`
      : `<p class="chain-strategy">${part}</p>`).join("");
  }
  function chainInnerHtml(p, afterChain = "", {includeStudy = true, includeOfficial = false, gradingNote = ""} = {}) {
    const official = p.solUrl && (!p.strategy || includeOfficial && (p.solKind !== "answer-key" || gradingNote))
      ? officialSolutionHtml(p, gradingNote) : "";
    const primary = (p.strategy ? chainTextHtml(p.strategy) : "") + official;
    const solutions = [{ text: primary, cards: p.cards }];
    if (p.alternateStrategy) solutions.push({ text: chainTextHtml(p.alternateStrategy), cards: p.alternateCards });
    const routes = solutions.map(({ text, cards }) => `<div class="chain-solution">${text}${chainCardsHtml(cards)}</div>`).join("");
    return `<div class="chain-duo">${chainSec("Topic", topicTreeHtml(p))}${chainSec("Difficulty", difficultyHtml(p))}</div>
        ${chainSec("Brief solution(s)", `${ownFigureHtml(p)}${routes}${afterChain}`)}${includeStudy ? studyMoreHtml(p) : ""}`;
  }
  // Study a concept more (owner, 2026-11-01): under the three columns, one link per card the problem
  // uses, to the textbook section that teaches that card. An AIME problem prefers Volume II, then III;
  // any other problem the earliest volume. A card no section teaches gets no link.
  function lessonForCard(fid, aime) {
    const taught = lessonsForCard(fid).filter(x => x.taught);
    return (aime ? [2, 3, 1] : [1, 2, 3]).map(v => taught.find(x => Textbooks.volumeOf(x.b) === v)).find(Boolean) || null;
  }
  function lessonsForCard(fid) {
    return (window.MATH_LESSON_LINKS.card[fid] || []).map(([code, taught]) => ({ ...textbookPage(code), taught }));
  }
  function studyLessonLink({ b, code, title, href }) {
    return `<a class="chain-study-link" data-lesson-preview="${code}" href="${href}">${escapeAttr(b.title)} · ${mathHtml(title)} <span class="chain-study-l">${code}</span></a>`;
  }
  function topicLessonsHtml(id) {
    const links = (window.MATH_LESSON_LINKS.topic[id] || []).map(code => studyLessonLink(textbookPage(code)));
    return links.length ? `<section class="topic-lessons"><h3 class="pp-h">Textbook sections</h3>${resourceList(links)}</section>` : "";
  }
  function topicPracticeLink(id) {
    if (!TOPIC_NODES.has(id)) return "";
    const topic = [...topicPath(id)].reverse().find(n => !app.problemsReady || topicProblems(n.id).some(practiceEligible));
    return topic ? `<a data-topic-preview="${topic.id}" href="#/practice/topic/${topic.id}">Practice ${topicLabel(topic)}</a>` : "";
  }
  function cardPracticeLink(id, label) {
    if (app.problemsReady && !(app.PROBLEMS_BY_CARD[id] || []).some(practiceEligible)) {
      return topicPracticeLink(window.MATH_TOPIC_HOMES[id]);
    }
    return `<a data-practice-card="${id}" href="#/practice/card/${id}">${label}</a>`;
  }
  function cardPracticeResource(id) {
    const link = cardPracticeLink(id, "Build a practice set for this card");
    return link ? resourceList([link]) : '<p class="sec-note">No linked contest problems yet.</p>';
  }
  function cardLessonsHtml(fid) {
    const lessons = lessonsForCard(fid);
    const taught = lessons.filter(x => x.taught);
    const items = (taught.length ? taught : lessons.slice(0, 3)).map(studyLessonLink);
    const resources = (BY_ID[fid].formula.resources || []).filter(r => /^https?:\/\//i.test(r.url));
    const external = resources.map(r => `<a href="${escapeAttr(r.url)}">${escapeAttr(r.title)}</a>`);
    return `<section class="related try-block card-resources"><h4>Additional resources</h4>
      <h5 class="try-sub">Learn more</h5>${items.length ? resourceList(items) : '<p class="sec-note">No textbook section teaches this card yet.</p>'}
      <h5 class="try-sub">Practice more</h5><div data-resource-practice>${cardPracticeResource(fid)}</div>
      ${external.length ? `<h5 class="try-sub">Also check out</h5>${inlineStudyLinks(external)}` : ""}</section>`;
  }
  // The foot of a textbook section: practice sets on its topics and its cards.
  function sectionPracticeHtml(code) {
    const { cards, mentioned, topics } = sectionSummary(code);
    const links = [...cards, ...mentioned].filter(id => BY_ID[id]).map(id => cardPracticeLink(id, BY_ID[id].formula.name));
    const options = [...new Set([...topics.map(topicPracticeLink), ...links].filter(Boolean))].slice(0, 4);
    return `<section class="lesson-practice"><h3 class="lp-h3">Practice this more</h3>${options.length
      ? `<p class="learn-note">Choose a focus for a contest problem set.</p>${resourceList(options)}`
      : resourceList(['<a href="#/practice">Choose a topic in Practice</a>'])}</section>`;
  }
  function studyMoreHtml(p) {
    const aime = /AIME/.test(p.ref || p.cname || "");
    const ids = [...new Set([...p.cards, ...p.alternateCards])];
    const lessons = ids.map(fid => lessonForCard(fid, aime)).filter(Boolean);
    const links = [...new Set(lessons.map(studyLessonLink))];
    return links.length ? `<div class="chain-study"><h4 class="chain-study-h">Study a concept more</h4><div class="chain-study-links">${links.join("")}</div></div>` : "";
  }
  // Each solution gives its own Pattern, Method and Formulas directly below the write-up.
  function chainCardsHtml(cards) {
    const chain = { pattern: [], method: [], formula: [] };
    cards.forEach(fid => chain[kindOf(BY_ID[fid].formula)].push(fid));
    const chainChip = fid => `<a class="related-item" href="#/f/${fid}">${BY_ID[fid].formula.name}</a>`;
    const chainCol = (label, ids, empty) => `<div class="chain-col"><div class="chain-label">${label}</div><div class="chain-cards">${ids.length ? ids.map(chainChip).join("") : `<span class="chain-empty">${empty}</span>`}</div></div>`;
    return `<div class="chain-grid">
      ${chainCol("Pattern", chain.pattern, "Not classified yet")}
      ${chainCol("Method", chain.method, "Not classified yet")}
      ${chainCol("Formulas", chain.formula, "&mdash;")}
    </div>`;
  }
  function chainBoxHtml(p, preview) {
    // The grading note stands beside the official solution here as in the review (owner, 2026-12-22):
    // the reader who opens a solution with another answer learns why the app's differs. It comes with the solution file (tools/build-problem-catalog.cjs).
    const note = p.gradingNote;
    const inner = (note && !p.solUrl ? `<p class="prob-note"><strong>Grading note.</strong> ${escapeAttr(note)}</p>` : "")
      + chainInnerHtml(p, "", {includeOfficial:!!note, gradingNote:note});
    // A small "+ Show" / "- Hide" beside the heading opens and closes the strategy, like the
    // new-list + (owner, 2026-10-31). Click to show starts it closed; Shown starts it open.
    // Every problem gets the button, calculus and other off-tree ones with nothing classified
    // included, so the box behaves the same on every page (owner, 2026-11-21).
    const can = true;
    const key = "problem-" + p.slug;
    const open = (!preview ? savedStrategy(key) : undefined) ?? (state.strategy !== "click");
    const hide = can && !open;
    return `<div class="prob-chain"><div class="chain-head"><h4>How this problem works</h4>${can ? `<button type="button" class="chain-toggle" ${preview ? "" : `data-solution-key="${key}"`} aria-expanded="${!hide}">${uiIcon(hide ? "plus" : "minus")} ${hide ? "Show" : "Hide"}</button>` : ""}</div>
        <div class="chain-body"${hide ? " hidden" : ""}>${inner}</div>
      </div>`;
  }

  const backToLearnHtml = key => app.backFromLearn && app.backFromLearn.to === key
    ? `<a class="back-link" href="${app.backFromLearn.hash}" data-history-back>${uiIcon("arrow-left")} Back to ${escapeAttr(app.backFromLearn.label)}</a>` : "";
  // A problem page's markup, shared by the page itself and the Settings preview (pv), so the
  // preview shows exactly what the page does (owner, 2026-10-31). The preview has no journey to
  // go back along, and its statement and solution boxes carry classes instead of the page's ids.
  function problemDetailHtml(p, pv) {
    // The topic chips once under the heading are retired (owner, 2026-11-11): the Topic section
    // of How this problem works shows the problem's place in the topic tree instead.
    // How this problem works sits near the bottom of the page: the problem itself, and thinking
    // about it, come first.
    const chainHtml = chainBoxHtml(p, pv);
    // A geometry problem printed without a figure gets one drawn for the app
    // (js/data/diagrams/problem-diagrams.js), labelled as ours; it shows only inside How this
    // problem works (ownFigureHtml).
    return `
      <div class="detail">
        <div class="back-row">
          ${pv ? "" : backToLearnHtml("problem:" + p.slug)}
          ${!pv && app.backFromProblem && app.backFromProblem.slug === p.slug && BY_ID[app.backFromProblem.fid]
            ? `<a class="back-link" href="#/f/${app.backFromProblem.fid}">${uiIcon("arrow-left")} Back to ${escapeAttr(BY_ID[app.backFromProblem.fid].formula.name)}</a>`
            : ""}
          <a class="back-link" href="${paperHref(p)}">${uiIcon("arrow-left")} ${escapeAttr(p.fam)} ${p.year}</a>
        </div>
        <div class="book-eyebrow prob-eyebrow">Practice</div>
        <div class="detail-head">
          <${pv ? "h2" : "h1"} class="card-name">${refShort(p.ref)}</${pv ? "h2" : "h1"}>
        </div>
        ${hasProblemStatement(p) ? `<section class="prob-st${pv ? " pv-st" : ""}"${pv ? "" : ` id="prob-st"`} data-slug="${p.slug}" hidden>
          <div class="prob-statement"></div>

        </section>` : ""}
        <p class="prob-note" data-statement-fallback>${p.sourceMirror ? `The round's original paper is hosted by an external archive${p.num ? `; this is problem ${p.num}` : ""}.` : p.urlLabel === "archive" ? (/^ARML/.test(p.fam) ? `The statement is in the contest's official booklet, open at the Individual round${p.num ? `; this is problem I-${p.num}` : ""}.` : `The statement is in the round's official paper, as one PDF${p.num ? `; this is problem ${p.num}` : ""}.`) : "&copy; Mathematical Association of America"}</p>
        ${p.url ? `<a class="hp-btn aops-btn" href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer">${problemSourceLabel(p)} <span aria-hidden="true">${uiIcon("arrow-up-right")}</span></a>` : ""}
        ${chainHtml}
        ${SOLUTION_YEARS.has(String(p.year)) ? `<section class="prob-chain prob-solution${pv ? " pv-sol" : ""}"${pv ? "" : ` id="prob-sol"`} data-slug="${p.slug}" hidden>
          <h4>Solution</h4>
          <div class="detail-body prob-solution-body"></div>
        </section>` : ""}
        ${contestNavHtml(p)}
      </div>`;
  }
  function renderProblemDetail(slug) {
    const p = app.PROBLEM_BY_SLUG[slug];
    if (!p) { location.hash = "#/practice"; return; }
    noteRecent("p:" + p.slug);
    activity.sawProblem("archive", p.slug);
    app.shownIds = [];
    $content.innerHTML = problemDetailHtml(p, false);
    renderMath($content);
    if (hasProblemStatement(p)) showStatement(p);
    if (SOLUTION_YEARS.has(String(p.year))) showSolution(p);
  }

  return {
    paperKey, renderProblems, MAA_RE, MAA_CREDIT, PERMITTED_STATEMENTS, problemSourceLabel, archiveStatement,
    hasProblemStatement, statementFile, loadStatements, showStatement, TOPIC_NODES, TOPIC_ROOTS, topicPath,
    topicLabel, topicHtml, topicProblems, topicHash, famColor, famDot, eloChartHtml, ctGroupsOf, contestFinderHtml,
    contestGroupsHtml, contestMatches, wireContestFinder, CONTEST_PREVIEW, contestExpansions, famMoreBtn, famExtra,
    renderBrowse, SOLUTION_YEARS, showSolution, chainInnerHtml, lessonForCard, studyLessonLink, topicPracticeLink,
    cardPracticeLink, cardPracticeResource, cardLessonsHtml, sectionPracticeHtml, backToLearnHtml, problemDetailHtml,
    renderProblemDetail
  };
};
