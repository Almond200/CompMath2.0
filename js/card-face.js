// A card's face: its figure with readable labels, its badges and tags, and formulas fitted to its width.
// Moved out of js/app.js, which calls this once while it starts and passes what is shared as `app`.
// A name that changes while the app runs, or is set later in js/app.js, is read as `app.name`.
window.AppCardFace = function (app) {
  const {
    uiIcon, tierKey, state, $content, wordsOf, starBtnHtml, addListBtnHtml, splitLatexParts,
    renderMath, fitInlineMath, cardLeadHtml, fillContestProblemRows, firstSentences, escapeAttr, latexFor, toDisplayLatex
  } = app;

  // ---------- Diagram legibility pass ----------
  // Computed SVG figures are geometrically exact but can crowd: point dots
  // hidden under strokes and (in dense figures) labels overlapping each other.
  // This runs once per render and, without touching the geometry, raises dots
  // and labels above the lines, then nudges apart labels that actually overlap.
  function tidyDiagrams(container) {
    // The hover preview's thumbnail is the same figure, so it gets the same pass; without it
    // the preview showed the labels where they were drawn, not where the card page puts them.
    container.querySelectorAll(".diagram svg, .cp-thumb svg").forEach(svg => {
      try {
        tidyDiagram(svg);
        centerDiagram(svg);
        // Only the at-a-glance figures on the scrolling card list get cropped. Detail pages
        // have room to breathe; the card list is where an over-tall canvas costs real scroll.
        if (svg.closest(".card-glance")) cropDiagramHeight(svg);
        // A preview has a fixed box: crop to the drawing on both sides so it fills the box.
        if (svg.closest(".cp-thumb")) fitDiagramToContent(svg);
      } catch (e) { /* getBBox can throw if the svg isn't laid out */ }
    });
  }

  // Crop the viewBox to the drawing itself, with a small margin, on all four sides. Used for
  // the hover preview, where many figures drawn on a roomy canvas otherwise filled only half
  // of the box.
  function fitDiagramToContent(svg) {
    const vb = (svg.getAttribute("viewBox") || "").trim().split(/\s+/).map(Number);
    const bb = svg.getBBox();
    if (vb.length !== 4 || !vb.every(isFinite) || !bb || !(bb.width > 20) || !(bb.height > 20)) return;
    // Only inside the original canvas: a figure may draw past its edge (a large circle the
    // page clips), and that part was never meant to be seen.
    const pad = 10;
    const x0 = Math.max(vb[0], bb.x - pad), y0 = Math.max(vb[1], bb.y - pad);
    const x1 = Math.min(vb[0] + vb[2], bb.x + bb.width + pad), y1 = Math.min(vb[1] + vb[3], bb.y + bb.height + pad);
    if (x1 - x0 > 20 && y1 - y0 > 20) svg.setAttribute("viewBox", [x0, y0, x1 - x0, y1 - y0].map(v => v.toFixed(1)).join(" "));
  }

  // Shift the viewBox sideways so the drawing sits in the middle of its canvas. Only x moves:
  // the width, and so the scale, is untouched. Figures composed with a wide label column on
  // one side otherwise read as pushed off to the right inside their centered frame.
  function centerDiagram(svg) {
    const vb = (svg.getAttribute("viewBox") || "").trim().split(/\s+/).map(Number);
    if (vb.length !== 4 || !vb.every(isFinite)) return;
    const bb = svg.getBBox();
    if (!bb || !isFinite(bb.width) || bb.width <= 0 || bb.width >= vb[2]) return;
    const x = bb.x + bb.width / 2 - vb[2] / 2;
    if (Math.abs(x - vb[0]) > 4) svg.setAttribute("viewBox", x.toFixed(1) + " " + vb[1] + " " + vb[2] + " " + vb[3]);
  }

  // Trim the empty band above and below the drawing. Only the vertical extent of the
  // viewBox changes: x and width are left alone, so the horizontal scale, and therefore the
  // rendered size of the figure itself, is untouched. Several diagrams were composed on a
  // canvas far taller than their content (AM-GM used 57% of its height on nothing), which
  // read as a large empty box around a small picture. Runs after tidyDiagram so that labels
  // it has just moved are inside the measured bounds.
  function cropDiagramHeight(svg) {
    const vb = (svg.getAttribute("viewBox") || "").trim().split(/\s+/).map(Number);
    if (vb.length !== 4 || !vb.every(isFinite)) return;
    const bb = svg.getBBox();
    if (!bb || !isFinite(bb.height) || bb.height <= 0) return;
    const pad = 12;                                   // room for stroke width and descenders
    const top = Math.max(vb[1], bb.y - pad);
    const bottom = Math.min(vb[1] + vb[3], bb.y + bb.height + pad);
    const h = bottom - top;
    if (h > 20 && h < vb[3] - 6) svg.setAttribute("viewBox", vb[0] + " " + top.toFixed(1) + " " + vb[2] + " " + h.toFixed(1));
  }

  function tidyDiagram(svg) {
    const texts = [...svg.querySelectorAll("text")];
    if (!texts.length) return;

    // raise point dots (small filled circles) above the lines, then labels on top
    svg.querySelectorAll("circle").forEach(c => {
      const r = parseFloat(c.getAttribute("r") || "0");
      const fill = (c.getAttribute("fill") || "").toLowerCase();
      if (r > 0 && r <= 7 && fill && fill !== "none") svg.appendChild(c);
    });
    texts.forEach(t => svg.appendChild(t));

    // (3) push apart labels that genuinely overlap (SVG y-down coordinates)
    const badges = [...svg.querySelectorAll("circle")].map(c => ({
      cx: +c.getAttribute("cx"), cy: +c.getAttribute("cy"), r: parseFloat(c.getAttribute("r") || "0"),
      fill: (c.getAttribute("fill") || "").toLowerCase()
      // A mass-point weight badge is a small disk filled in the card colour. The
      // old test — any filled circle of radius 9 or more — also caught the main
      // circles of a figure, so every label inside one was flung out to its rim,
      // stacking three labels on the same spot in Apollonius, inversion and
      // Descartes.
    })).filter(c => c.r >= 9 && c.r <= 15 && /bg-card/.test(c.fill));
    const L = texts.map(t => {
      const b = t.getBBox();
      const o = { t, w: b.width, h: b.height, x: b.x + b.width / 2, y: b.y + b.height / 2, dx: 0, dy: 0 };
      o.fixed = /^\d+$/.test((t.textContent || "").trim()) &&
        badges.some(c => Math.hypot(o.x - c.cx, o.y - c.cy) < c.r * 0.7);   // a weight centered in a badge — leave put
      return o;
    }).filter(o => o.w > 0);
    // Relax every overlapping pair at once, pushing both halves apart. Moving one
    // label at a time could not untangle a three-way pile-up: each fix recreated
    // an overlap with the label handled just before it.
    function separateLabels() {
      for (let it = 0; it < 30; it++) {
        let worst = 0;
        for (let i = 0; i < L.length; i++) {
          for (let j = i + 1; j < L.length; j++) {
            const a = L[i], b = L[j];
            if (a.fixed && b.fixed) continue;
            const ox = (a.w + b.w) / 2 + 2 - Math.abs((a.x + a.dx) - (b.x + b.dx));
            const oy = (a.h + b.h) / 2 - Math.abs((a.y + a.dy) - (b.y + b.dy));
            if (ox <= 0 || oy <= Math.min(a.h, b.h) * 0.35) continue;
            worst = Math.max(worst, oy);
            let vx = (a.x + a.dx) - (b.x + b.dx), vy = (a.y + a.dy) - (b.y + b.dy);
            if (!vx && !vy) { vx = (i % 2) ? 1 : -1; vy = 1; }
            const n = Math.hypot(vx, vy) || 1;
            const step = Math.min(oy, Math.min(a.h, b.h) * 0.55) * 0.6;
            const wa = b.fixed ? 1 : 0.5, wb = a.fixed ? 1 : 0.5;
            if (!a.fixed) { a.dx += vx / n * step * (wa * 2); a.dy += vy / n * step * (wa * 2); }
            if (!b.fixed) { b.dx -= vx / n * step * (wb * 2); b.dy -= vy / n * step * (wb * 2); }
          }
        }
        if (worst === 0) break;
      }
    }

    // (4) push labels off any line drawn through them. Label-vs-label was already
    // handled above, but a segment running under a label cut straight through the
    // glyphs, which is the more common and more damaging collision.
    // Every drawn outline, not just <line>. Only straight segments were considered before,
    // which left 40% of the collisions untouched: a label could sit squarely on a triangle
    // edge (<polygon>), a circle, or an arc and nothing would move it. Curved and polygonal
    // outlines are flattened into short segments so the same push-off maths applies.
    const segs = [];
    // Paint order, so a stroke can be recognised as hidden: a grid line drawn under an opaque
    // node circle does not cross the number printed in that node, however close the two are.
    // Treating it as visible shoved every node number in the grid-path figures off-centre.
    const order = new Map([...svg.querySelectorAll("*")].map((el, i) => [el, i]));
    const opaque = el => {
      const f = (el.getAttribute("fill") || "").trim().toLowerCase();
      if (!f || f === "none" || f === "transparent" || /rgba|hsla/.test(f)) return false;
      const fo = el.getAttribute("fill-opacity"), op = el.getAttribute("opacity");
      return !(fo && +fo < 0.95) && !(op && +op < 0.95);
    };
    const covers = [];
    svg.querySelectorAll("circle, rect").forEach(el => {
      if (!opaque(el)) return;
      const ord = order.get(el);
      if (el.tagName.toLowerCase() === "circle") {
        const r = parseFloat(el.getAttribute("r") || "0");
        if (r > 7) covers.push({ ord, inside: (x, y) => Math.hypot(x - +el.getAttribute("cx"), y - +el.getAttribute("cy")) <= r - 1 });
      } else {
        const x = +el.getAttribute("x"), y = +el.getAttribute("y"), w = +el.getAttribute("width"), h = +el.getAttribute("height");
        covers.push({ ord, inside: (px, py) => px >= x - 1 && px <= x + w + 1 && py >= y - 1 && py <= y + h + 1 });
      }
    });
    // Is this stroke painted over by an opaque shape wherever it could meet box b?
    const hiddenIn = (sg, b) => covers.some(c => c.ord > sg.ord &&
      c.inside(b[0], b[1]) && c.inside(b[2], b[1]) && c.inside(b[0], b[3]) && c.inside(b[2], b[3]));
    // `vertex` marks a real endpoint of a drawn segment. A label sitting near one is
    // usually labelling that very point, so the push-off below leaves it alone. Samples taken
    // along a flattened curve have no such meaning: every one of their endpoints is near the
    // label, which silently exempted whole circles from the pass.
    // A stroke at 10% opacity or less (the barely-there coordinate grids) cannot cut a glyph.
    const invisible = el => { const m = (el.getAttribute("stroke") || "").match(/rgba\([^)]*,\s*([\d.]+)\)/); return !!m && +m[1] <= 0.1; };
    const addSeg = (p, q, vertex, el) => {
      if (invisible(el)) return;
      if (isFinite(p[0]) && isFinite(p[1]) && isFinite(q[0]) && isFinite(q[1]) &&
          (p[0] !== q[0] || p[1] !== q[1])) segs.push({ p, q, vertex: !!vertex, el, ord: order.get(el) });
    };
    svg.querySelectorAll("line").forEach(l =>
      addSeg([+l.getAttribute("x1"), +l.getAttribute("y1")], [+l.getAttribute("x2"), +l.getAttribute("y2")], true, l));
    svg.querySelectorAll("polygon, polyline").forEach(el => {
      if ((el.getAttribute("stroke") || "").toLowerCase() === "none") return;
      const pts = (el.getAttribute("points") || "").trim().split(/\s+/)
        .map(t => t.split(",").map(Number)).filter(p => p.length === 2 && p.every(isFinite));
      for (let k = 0; k + 1 < pts.length; k++) addSeg(pts[k], pts[k + 1], true, el);
      if (el.tagName.toLowerCase() === "polygon" && pts.length > 2) addSeg(pts[pts.length - 1], pts[0], true, el);
    });
    svg.querySelectorAll("rect").forEach(el => {
      const st = (el.getAttribute("stroke") || "none").toLowerCase();
      if (st === "none") return;
      const x = +el.getAttribute("x"), y = +el.getAttribute("y"), w = +el.getAttribute("width"), h = +el.getAttribute("height");
      const c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      for (let k = 0; k < 4; k++) addSeg(c[k], c[(k + 1) % 4], true, el);
    });
    // Curves and circle outlines: sample the path into a polyline. Filled shapes are skipped,
    // since a label sitting on a shaded region is fine; it is the stroke that cuts glyphs.
    svg.querySelectorAll("path, circle, ellipse").forEach(el => {
      const fill = (el.getAttribute("fill") || "none").toLowerCase();
      const stroke = (el.getAttribute("stroke") || "").toLowerCase();
      if (el.tagName.toLowerCase() !== "path" && fill !== "none" && fill !== "") return;
      if (stroke === "none") return;
      let len;
      try { len = el.getTotalLength ? el.getTotalLength() : 0; } catch (e) { return; }
      if (!len || !isFinite(len)) return;
      const n = Math.max(8, Math.min(160, Math.round(len / 6)));
      let prev = null;
      for (let k = 0; k <= n; k++) {
        let pt;
        try { pt = el.getPointAtLength(len * k / n); } catch (e) { return; }
        const cur = [pt.x, pt.y];
        if (prev) addSeg(prev, cur, false, el);
        prev = cur;
      }
    });
    // Smallest move that takes box b off segment pq, or null when they do not touch. Separating
    // axes: x, y and the segment's normal. The old test compared the distance to the nearest
    // point of the segment against the box's reach in that direction, which is only right for
    // points straight above or beside the label; a wide label with a line off to one side
    // diagonally "hit" a line nowhere near its glyphs and was thrown 50 to 100px across the
    // figure (the periodic-sequence arc, the vertex-form parabola, the product-to-sum rays).
    function satPush(b, p, q) {
      const ox1 = Math.max(p[0], q[0]) - b[0], ox2 = b[2] - Math.min(p[0], q[0]);
      const oy1 = Math.max(p[1], q[1]) - b[1], oy2 = b[3] - Math.min(p[1], q[1]);
      if (ox1 <= 0 || ox2 <= 0 || oy1 <= 0 || oy2 <= 0) return null;
      let vx = q[1] - p[1], vy = p[0] - q[0];
      const n = Math.hypot(vx, vy); if (!n) return null; vx /= n; vy /= n;
      const hw = (b[2] - b[0]) / 2, hh = (b[3] - b[1]) / 2, cx = b[0] + hw, cy = b[1] + hh;
      const dn = (cx - p[0]) * vx + (cy - p[1]) * vy, on = Math.abs(vx) * hw + Math.abs(vy) * hh - Math.abs(dn);
      if (on <= 0) return null;
      const sg = dn >= 0 ? 1 : -1;
      return [[1, 0, ox1], [-1, 0, ox2], [0, 1, oy1], [0, -1, oy2], [sg * vx, sg * vy, on]]
        .reduce((m, c) => (c[2] < m[2] ? c : m));
    }
    function clearLines() {
      if (!segs.length) return;
      for (const o of L) {
        if (o.fixed) continue;
        for (let it = 0; it < 4; it++) {
          const cx = o.x + o.dx, cy = o.y + o.dy;
          // The glyphs plus a small margin, not the em box: the em box carries empty ascent and
          // descent bands, and a line through those is not touching the label at all.
          const hw = o.w / 2 + 1, hh = o.h * 0.3 + 2;
          const box = [cx - hw, cy - hh, cx + hw, cy + hh];
          let best = null;
          for (const sg of segs) {
            if (hiddenIn(sg, box)) continue;
            if (sg.vertex) {
              const near = Math.min(Math.hypot(sg.p[0] - cx, sg.p[1] - cy),
                                    Math.hypot(sg.q[0] - cx, sg.q[1] - cy));
              if (near < Math.max(20, o.h * 1.6)) continue;   // it is labelling that endpoint
            }
            const push = satPush(box, sg.p, sg.q);
            if (push && (!best || push[2] > best[2])) best = push;
          }
          if (!best) break;
          o.dx += best[0] * (best[2] + 0.5); o.dy += best[1] * (best[2] + 0.5);
        }
      }
    }

    // The two passes can undo one another (clearing a line can shove a label onto
    // its neighbour), so alternate them. Label-on-label is the worse defect —
    // overlapping glyphs are unreadable, while a line grazing a label is only
    // untidy — so the separation pass runs last and gets the final say.
    // Clamp inside the loop, not after it: capping a label's travel at the very
    // end could drop it back on top of a neighbour the separation pass had just
    // resolved.
    function capMoves() {
      L.forEach(o => {
        const cap = o.h * 2.6, d = Math.hypot(o.dx, o.dy);
        if (d > cap) { o.dx *= cap / d; o.dy *= cap / d; }
      });
    }
    for (let round = 0; round < 4; round++) { clearLines(); capMoves(); separateLabels(); }
    capMoves(); separateLabels();

    // (5) Anything still printed on a stroke, a marker dot or another label is re-placed
    // around the point it labels. The passes above only nudge, and they deliberately ignore
    // the segments that end at a label's own vertex, so a vertex letter could sit squarely on
    // one of its own sides, and a label could sit on its own dot (the "1"s on the circle
    // centres in the Soddy figure, O1 on its centre in Monge). Candidate spots ring the
    // anchor, and the nearest one in angle that is clear wins; a label with no nearby point
    // searches outward from where it was drawn instead. Nothing is moved unless the new spot
    // is strictly cleaner, so every label that was already legible stays exactly where its
    // figure put it.
    const dots = [...svg.querySelectorAll("circle")].map(c => ({
      x: +c.getAttribute("cx"), y: +c.getAttribute("cy"), r: parseFloat(c.getAttribute("r") || "0"),
      fill: (c.getAttribute("fill") || "none").toLowerCase()
    })).filter(d => d.r > 0 && d.r <= 7 && d.fill !== "none" && !/rgba\(255,\s*255,\s*255/.test(d.fill));
    const ends = segs.filter(sg => sg.vertex).flatMap(sg => [sg.p, sg.q]);
    const glyph = (o, cx, cy, pad) => {
      const hw = o.w / 2 - 0.8 + pad, hh = o.h * 0.3 + pad;
      return [cx - hw, cy - hh, cx + hw, cy + hh];
    };
    const segHits = (b, p, q) => {
      let t0 = 0, t1 = 1; const dx = q[0] - p[0], dy = q[1] - p[1];
      for (const [pp, qq] of [[-dx, p[0] - b[0]], [dx, b[2] - p[0]], [-dy, p[1] - b[1]], [dy, b[3] - p[1]]]) {
        if (pp === 0) { if (qq < 0) return false; continue; }
        const r = qq / pp;
        if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
      }
      return true;
    };
    const boxGap = (b, x, y) => Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3]));
    const vbx = (svg.getAttribute("viewBox") || "0 0 400 300").split(/\s+/).map(Number);
    function clutter(o, cx, cy, pad) {
      const b = glyph(o, cx, cy, pad);
      let n = 0;
      const crossed = new Set();
      for (const sg of segs) if (!crossed.has(sg.el) && segHits(b, sg.p, sg.q) && !hiddenIn(sg, b)) crossed.add(sg.el);
      n += crossed.size;
      for (const d of dots) if (boxGap(b, d.x, d.y) < d.r) n++;
      for (const q of L) if (q !== o) {
        const c = glyph(q, q.x + q.dx, q.y + q.dy, 0);
        if (b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3]) n += 1.5;
      }
      if (b[0] < vbx[0] || b[2] > vbx[0] + vbx[2] || b[1] < vbx[1] || b[3] > vbx[1] + vbx[3]) n += 3;
      return n;
    }
    for (const o of L) {
      if (o.fixed) continue;
      const cx = o.x + o.dx, cy = o.y + o.dy;
      if (clutter(o, cx, cy, -1) === 0) continue;
      const now = clutter(o, cx, cy, 1);
      const hw = o.w / 2, hh = o.h * 0.3, reach = Math.max(hw, hh) + 16;
      let anchor = null, ar = 0, best = null;
      for (const d of dots) { const g = Math.hypot(d.x - cx, d.y - cy); if (g < reach && (!anchor || g < anchor.g)) { anchor = { x: d.x, y: d.y, g }; ar = d.r; } }
      if (!anchor) for (const p of ends) { const g = Math.hypot(p[0] - cx, p[1] - cy); if (g < reach && (!anchor || g < anchor.g)) { anchor = { x: p[0], y: p[1], g }; ar = 0; } }
      const consider = (x, y, pen) => {
        const sc = clutter(o, x, y, 1);
        if (!best || sc + pen < best.sc + best.pen) best = { x, y, sc, pen };
      };
      if (anchor) {
        const a0 = Math.atan2(cy - anchor.y, cx - anchor.x);
        for (let k = 0; k < 24; k++) {
          const a = k * Math.PI / 12, ux = Math.cos(a), uy = Math.sin(a);
          let dev = Math.abs(a - a0) % (2 * Math.PI); if (dev > Math.PI) dev = 2 * Math.PI - dev;
          const d0 = Math.abs(ux) * (hw + 1.5) + Math.abs(uy) * (hh + 1.5) + ar + 2.5;
          for (const extra of [0, 5, 10]) consider(anchor.x + ux * (d0 + extra), anchor.y + uy * (d0 + extra), dev * 0.17 + extra * 0.01);
        }
      } else {
        for (let rr = 3; rr <= o.h * 2.6; rr += 3)
          for (let k = 0; k < 16; k++) consider(cx + rr * Math.cos(k * Math.PI / 8), cy + rr * Math.sin(k * Math.PI / 8), rr * 0.02);
      }
      if (best && best.sc < now) { o.dx = best.x - o.x; o.dy = best.y - o.y; }
    }

    const vb = (svg.getAttribute("viewBox") || "0 0 400 300").split(/\s+/).map(Number);
    const ctr = [(vb[2] || 400) / 2, (vb[3] || 300) / 2];
    L.forEach(o => {
      // keep letter labels off weight-badge disks (badges sit outside the figure,
      // so push the label inward, toward the figure's center, until it clears)
      if (!o.fixed) {
        for (const c of badges) {
          if (Math.hypot(o.x + o.dx - c.cx, o.y + o.dy - c.cy) < c.r + o.h * 0.35) {
            let ix = ctr[0] - c.cx, iy = ctr[1] - c.cy; const n = Math.hypot(ix, iy) || 1;
            o.dx = c.cx + ix / n * (c.r + o.h * 0.6) - o.x;
            o.dy = c.cy + iy / n * (c.r + o.h * 0.6) - o.y;
          }
        }
      }
      if (Math.abs(o.dx) > 0.5 || Math.abs(o.dy) > 0.5) {
        const x = parseFloat(o.t.getAttribute("x") || "0"), y = parseFloat(o.t.getAttribute("y") || "0");
        o.t.setAttribute("x", (x + o.dx).toFixed(1));
        o.t.setAttribute("y", (y + o.dy).toFixed(1));
      }
    });
  }

  // Importance means how much a card matters inside its own subsection, whatever its contest tier.
  const IMPORTANCE_LABELS = {
    high: ["HIGH", "High importance: central to its subsection"],
    medium: ["MED", "Medium importance: builds on the core of its subsection"],
    low: ["LOW", "Low importance: useful now and then within its subsection"],
    lower: ["LOWER", "Lower importance: marginal use, needed perhaps once in ten years"],
    lowest: ["LOWEST", "Lowest importance: never expected on a contest; here for completeness or beauty"]
  };

  const TIER_LABELS = {
    "amc": ["AMC", "AMC: needed for AMC 10 and 12 problems 1 to 25"],
    "aime-early": ["AIME-E", "AIME Early: first needed at AIME problems 1 to 10"],
    "aime-late": ["AIME-L", "AIME Late: first needed at AIME problems 11 to 15"],
    "olympiad": ["OLYMPIAD", "Olympiad: beyond the AMC and AIME"]
  };
  // One split oval beside the title: the left half is the contest tier, the right half is the
  // card's importance within its subsection.
  function impBadgeHtml(f) {
    const t = tierKey(f), tl = TIER_LABELS[t], il = IMPORTANCE_LABELS[f.importance];
    if (!tl) return "";
    return `<span class="tagpill tagpill-${t}" title="${tl[1]}${il ? "; " + il[1] : ""}">` +
      `<span class="tp-tier">${tl[0]}</span>${il ? `<span class="tp-imp tp-imp-${f.importance}">${il[0]}</span>` : ""}</span>`;
  }

  function tagRowHtml(f, queryTokens, topics) {
    const tchips = (topics || []).map(t =>
      `<span class="topic-chip" data-topic="${escapeAttr(t.id)}" title="Browse every card tagged &ldquo;${escapeAttr(t.label)}&rdquo;">${escapeAttr(t.label)}</span>`);
    const tags = f.keywords.slice(0, 6).map(k => {
      const hit = queryTokens && queryTokens.some(tok =>
        wordsOf(k).some(w => w === tok || (tok.length >= 3 && w.startsWith(tok))));
      return `<span class="tag${hit ? " tag-hit" : ""}" data-tag="${escapeAttr(k)}">${app.tagText(k)}</span>`;
    });
    return `<div class="tag-row">${tchips.join("")}${tags.join("")}</div>`;
  }

  // The kind badge alone; the contest tier (or importance) is the card's one other tag.
  function kindBadgeHtml(f) {
    const k = app.kindOf(f);
    return `<span class="badge badge-${k}">${k.toUpperCase()}</span>`;
  }

  // A browsing card stays calm: name, kind and contest tier, the formula (or a method's When /
  // Core move, a pattern's Recognize / Try), the summary. Star, add and copy show on hover;
  // importance and keyword tags live on the card's own page.
  function cardHtml(entry, showCrumb, queryTokens) {
    const f = entry.formula;
    const crumb = showCrumb
      ? `<span class="card-crumb">${entry.section.title} ${uiIcon("chevron-right")} ${entry.subsection.title}</span>`
      : "";
    return `
      <article class="card card-${app.kindOf(f)}" data-id="${f.id}" id="f-${f.id}" data-angles>
        <div class="card-head">
          <h4 class="card-name"><a href="#/f/${f.id}">${f.name}</a></h4>
          <span class="card-tags">${kindBadgeHtml(f)}${impBadgeHtml(f)}</span>
          <span class="card-actions">
            ${starBtnHtml(f.id)}
            ${addListBtnHtml(f.id)}
          </span>
        </div>
        ${crumb ? `<div class="card-meta">${crumb}</div>` : ""}
        ${f.placeholder ? `<p class="card-planned">Planned card</p>` : app.isConverted(f) && !f.latex ? cardLeadHtml(f) : cardFormulaHtml(f)}
        <p class="card-desc">${firstSentences(f.description, app.GRID_SENTENCES)}</p>
        ${extraHtml(f)}
        <div class="more-hint">Open ${uiIcon("chevron-right")}</div>
      </article>`;
  }

  // A browsing card shows at most as many rows of its formulas as the Formula lines setting
  // allows (1, 2, 3, or all), so the cards in a grid stay about the same height. A row is one
  // form, or one row of a thumbnail that is stacked in a gathered block; the rest are on the
  // card's own page.
  function formulaRows(latex) {
    const rows = [];
    splitLatexParts(latex).forEach(p => {
      const m = p.match(/^\\begin\{gathered\}([\s\S]*)\\end\{gathered\}$/);
      if (m && !/\\begin/.test(m[1])) rows.push(...m[1].split(/\\\\(?:\[[^\]]*\])?/).map(t => t.trim()).filter(Boolean));
      else rows.push(p);
    });
    return rows;
  }
  function cardFormulaHtml(f) {
    const rows = formulaRows(latexFor(f) || "");
    const n = state.lines === "all" ? rows.length : Math.min(+state.lines || 1, rows.length);
    const shown = rows.slice(0, n), more = rows.length - n;
    const latex = shown.length > 1 ? "\\begin{gathered}" + shown.join(" \\\\[0.55em] ") + "\\end{gathered}" : (shown[0] || "");
    return `<div class="formula-display"${n > 1 ? ' data-full="1"' : ""} data-latex="${escapeAttr(latex)}"></div>` +
      (more > 0 ? `<div class="more-forms">+ ${more} more line${more > 1 ? "s" : ""} on its page</div>` : "");
  }
  // A long formula is scaled down to fit its card, never scrolled, and a tall one to a fixed
  // height. When even that would make it too small to read, it keeps a readable size and
  // scrolls sideways.
  // Run after every render of cards, after the math fonts load, and on resize.
  const CARD_FORMULA_MAX_H = 104, CARD_FORMULA_MIN = 0.72;
  // Measured in batches (clear every scale, read every card, write every scale, then check):
  // fitting one card at a time forced a fresh layout per card and made a 200-card subject
  // take seconds to open. The rare card still too wide is fitted on its own afterwards.
  // Fit a batch of formula boxes in a fixed number of layout passes: clear, read, write;
  // the few still too wide get a scrollbar. Fitting card by card forced a fresh layout of the
  // whole page per card.
  // On a phone, a card's main formula that holds several statements side by side stands them one
  // below the other when they would not fit in a row (owner, 2027-01-02).
  const PHONE = window.matchMedia("(max-width: 640px)");
  function stackMain(el) {
    const row = el.dataset.latex;
    if (el.dataset.stacked) { delete el.dataset.stacked; typeset(el, row); }
    const d = el.querySelector(".katex-display"), cs = getComputedStyle(el);
    const room = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (!PHONE.matches || !d || room <= 0 || d.scrollWidth <= room * 1.25) return;
    const rows = formulaRows(row);
    if (rows.length < 2) return;
    el.dataset.stacked = "1";
    typeset(el, "\\begin{gathered}" + rows.join(" \\\\[0.7em] ") + "\\end{gathered}");
  }
  function typeset(el, latex) {
    try { katex.render(toDisplayLatex(latex), el, { throwOnError: false, displayMode: true }); } catch (err) { /* keep what is there */ }
  }
  // The soft edge of a formula that still runs past its box goes once it is scrolled to its end.
  function markEnd(el) {
    const d = el.querySelector(".katex-display");
    const mark = () => d.classList.toggle("fd-end", d.scrollLeft + d.clientWidth >= d.scrollWidth - 2);
    d.addEventListener("scroll", mark, { passive: true }); mark();
  }
  function fitBatch(els) {
    if (!els.length) return;
    // The formula at the top of a card's own page is larger, and only its width is fitted.
    const isMain = el => el.classList.contains("detail-formula"), size = el => isMain(el) ? 1.45 : 1.18;
    // On a phone its smallest size is a little under the browsing cards' own.
    const least = el => isMain(el) && PHONE.matches ? 0.56 : CARD_FORMULA_MIN;
    els.forEach(el => {
      el.classList.remove("fd-scroll");
      const k = el.querySelector(".katex");
      if (k) k.style.fontSize = "";
      if (isMain(el)) stackMain(el);
    });
    // The box's own padding does not scale with the formula, so it comes off both widths.
    const cs = getComputedStyle(els[0]);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const measure = list => list.map(el => {
      const k = el.querySelector(".katex"), w = el.clientWidth - pad;
      if (!k || w <= 0) return null;
      const d = el.querySelector(".katex-display") || k;
      // A full formula on a large card may be as tall as it needs; only its width is fitted.
      const wide = isMain(el) ? d.scrollWidth / w : (el.scrollWidth - pad) / w;
      return { el, k, over: el.dataset.full || isMain(el) ? wide : Math.max(wide, d.offsetHeight / CARD_FORMULA_MAX_H) };
    }).filter(x => x && x.over > 1.002);
    const scaleAll = items => items.forEach(x => {
      x.scale = Math.max(0.55, 0.96 / x.over);
      x.k.style.fontSize = (size(x.el) * x.scale).toFixed(3) + "em";
    });
    const first = measure(els);
    scaleAll(first);
    // A formula that would have to shrink below a readable size stays at that size and gets a
    // horizontal scrollbar instead of being cut short. Thumbnails are written to fit, so this
    // is a fallback.
    first.filter(x => x.scale < least(x.el) && !x.el.dataset.full).forEach(x => {
      x.k.style.fontSize = (size(x.el) * least(x.el)).toFixed(3) + "em";
      x.el.classList.add("fd-scroll");
      if (isMain(x.el)) markEnd(x.el);
    });
  }
  // Cards are fitted as they come near the screen, so a subject of two hundred cards opens
  // without measuring the ones far below.
  let fitObserver = null;
  function fitCardFormulas(container) {
    const cards = container.querySelectorAll(".cards > .card");
    fitBatch([...container.querySelectorAll(".detail-formula[data-latex]")]);
    if (!("IntersectionObserver" in window)) {
      container.querySelectorAll('.card[data-math="0"]').forEach(c => { c.dataset.math = "1"; renderMath(c); });
      fitBatch([...container.querySelectorAll(".card .formula-display[data-latex]")]);
      return;
    }
    if (!fitObserver) fitObserver = new IntersectionObserver(entries => {
      const els = [];
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        fitObserver.unobserve(en.target);
        if (en.target.dataset.math === "0") { en.target.dataset.math = "1"; renderMath(en.target); }
        en.target.querySelectorAll(".formula-display[data-latex]").forEach(el => els.push(el));
      });
      fitBatch(els);
    }, { rootMargin: "600px 0px" });
    if (container === $content) fitObserver.disconnect();
    cards.forEach(c => fitObserver.observe(c));
  }
  // Printing (owner, 2026-10-31): cards far down a page are typeset only as they come near the
  // screen, so before a print every card still waiting is typeset, or its math would print raw.
  // This runs for the browser's own Print as well as for a list's "Print this list".
  function prepareMathForPrint() {
    $content.querySelectorAll(".contest-refs .prob-group").forEach(fillContestProblemRows);
    const waiting = [...$content.querySelectorAll('.card[data-math="0"]')];
    waiting.forEach(c => {
      c.dataset.math = "1";
      if (fitObserver) fitObserver.unobserve(c);
      renderMath(c);
    });
    if (waiting.length) fitBatch(waiting.flatMap(c => [...c.querySelectorAll(".formula-display[data-latex]")]));
  }
  window.addEventListener("beforeprint", prepareMathForPrint);
  // Paper is white: the dark theme's pale text would print gray, so a print is always in the light
  // theme, and the reader's own theme comes back afterwards.
  let printedFrom = "";
  window.addEventListener("beforeprint", () => {
    const root = document.documentElement;
    if (root.dataset.theme !== "dark") return;
    printedFrom = root.dataset.theme;
    root.dataset.theme = "light";
  });
  window.addEventListener("afterprint", () => {
    if (printedFrom) document.documentElement.dataset.theme = printedFrom;
    printedFrom = "";
  });
  if (window.matchMedia) {
    const pm = window.matchMedia("print");
    if (pm.addEventListener) pm.addEventListener("change", e => { if (e.matches) prepareMathForPrint(); });
  }
  let fitTimer = 0;
  window.addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(() => { fitCardFormulas($content); fitInlineMath($content); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitCardFormulas($content));

  // Cards preview only the diagram; examples and questions live on the detail
  // page. With figures on, every card that has a figure borrows its first detail
  // diagram at a reduced size on the card face. There is one
  // diagram source now: a handful of cards used to carry raw SVG in a `diagram:`
  // field, which skipped the caption and crop passes and drew outside its own
  // viewBox, so it was migrated into MATH_DIAGRAMS and the field removed.
  function extraHtml(f) {
    if (state.diagrams === "none") return "";
    const glance = ((window.MATH_DIAGRAMS || {})[f.id] || [])[0];
    if (!glance) return "";
    return `
      <div class="card-extra card-thumb">
        <div class="diagram card-glance">${glance}</div>
      </div>`;
  }

  return {
    tidyDiagrams, IMPORTANCE_LABELS, TIER_LABELS, impBadgeHtml, tagRowHtml, kindBadgeHtml, cardHtml, fitBatch,
    fitCardFormulas, prepareMathForPrint
  };
};
