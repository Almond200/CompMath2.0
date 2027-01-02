// Computed SVG diagrams for Geometry detail pages, keyed by formula id.
// Every point is constructed with exact geometry (intersections, feet,
// centers, tangencies), so the figures are true, not sketched.
(function () {
  const DIAGRAMS = window.MATH_DIAGRAMS = window.MATH_DIAGRAMS || {};
  // An example's own figure, EXAMPLE["card-id"] = { q: setupPanel, s: optionalSolutionPanel },
  // and figures placed inside a write-up at a {{figure:name}} marker, BODY["card-id"] =
  // { name: panel }. Declared here so they are built with this file's helpers and colors.
  const EXAMPLE = window.MATH_EXAMPLE_DIAGRAMS = window.MATH_EXAMPLE_DIAGRAMS || {};
  const BODY = window.MATH_BODY_DIAGRAMS = window.MATH_BODY_DIAGRAMS || {};

  // ---------- vector & geometry helpers (screen coords, y down) ----------
  const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const mul = (p, k) => [p[0] * k, p[1] * k];
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const mid = (p, q) => lerp(p, q, 0.5);
  const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const norm = p => { const d = Math.hypot(p[0], p[1]); return [p[0] / d, p[1] / d]; };
  const perp = p => [-p[1], p[0]];
  const away = (p, from, d) => add(p, mul(norm(sub(p, from)), d));
  const rad = deg => deg * Math.PI / 180;
  const onC = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] + r * Math.sin(rad(deg))];

  // ---- 3D ----------------------------------------------------------------
  // Solid figures are projected from real (x, y, z) rather than drawn as
  // hand-tuned parallelograms, so a box is guaranteed to close and a hidden
  // edge can be decided instead of guessed. Axes: +x toward the viewer-left,
  // +y toward the viewer-right, +z up. A point is nearer the viewer as x + y
  // grows, so for an axis-aligned box the origin corner is the hidden one.
  const AX3 = { ex: [-0.62, 0.36], ey: [1, 0.17], ez: [0, -1] };
  // True isometric: the three axes are unit length and 120 degrees apart on
  // screen. Boxes read better under AX3, but solids of revolution need the
  // even foreshortening this gives, or they look squashed along one axis.
  const AX3_ISO = { ex: [-0.866, 0.5], ey: [0.866, 0.5], ez: [0, -1] };
  const proj3 = (O, s = 1, ax = AX3) => (x, y, z) => [
    O[0] + s * (ax.ex[0] * x + ax.ey[0] * y + ax.ez[0] * z),
    O[1] + s * (ax.ex[1] * x + ax.ey[1] * y + ax.ez[1] * z)
  ];
  const depth3 = (x, y, z) => x + y;
  // Wireframe box [0,a]x[0,b]x[0,c]: returns the twelve edges with the three
  // meeting the hidden corner dashed, plus the eight projected vertices in the
  // order A B C D (bottom) E F G H (top), so ABCD-EFGH labeling stays honest.
  function box3(P, a, b, c) {
    const V = [[0,0,0],[a,0,0],[a,b,0],[0,b,0],[0,0,c],[a,0,c],[a,b,c],[0,b,c]];
    const pts = V.map(v => P(v[0], v[1], v[2]));
    const E = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const hidden = V.map(v => depth3(v[0], v[1], v[2]))
      .reduce((lo, d, i, arr) => (d < arr[lo] ? i : lo), 0);
    const edges = E.map(([i, j]) =>
      seg(pts[i], pts[j], DIM, 1.8, (i === hidden || j === hidden) ? "5 4" : ""));
    return { pts, edges, hidden };
  }

  function lineInt(p1, p2, p3, p4) {
    const [x1, y1] = p1, [x2, y2] = p2, [x3, y3] = p3, [x4, y4] = p4;
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    const a = x1 * y2 - y1 * x2, b = x3 * y4 - y3 * x4;
    return [(a * (x3 - x4) - (x1 - x2) * b) / den, (a * (y3 - y4) - (y1 - y2) * b) / den];
  }
  function foot(p, a, b) {
    const ab = sub(b, a);
    const t = ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / (ab[0] * ab[0] + ab[1] * ab[1]);
    return lerp(a, b, t);
  }
  const centroidOf = (A, B, C) => mul(add(add(A, B), C), 1 / 3);
  function circumcenterOf(A, B, C) {
    const m1 = mid(A, B), m2 = mid(B, C);
    return lineInt(m1, add(m1, perp(sub(B, A))), m2, add(m2, perp(sub(C, B))));
  }
  const orthocenterOf = (A, B, C) => lineInt(A, foot(A, B, C), B, foot(B, A, C));
  function incenterOf(A, B, C) {
    const a = dist(B, C), b = dist(A, C), c = dist(A, B), s = a + b + c;
    return [(a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s];
  }
  function circleLineInts(cen, r, p, q) {
    const d = sub(q, p), f = sub(p, cen);
    const a = d[0] * d[0] + d[1] * d[1], b = 2 * (f[0] * d[0] + f[1] * d[1]);
    const c = f[0] * f[0] + f[1] * f[1] - r * r;
    const disc = Math.sqrt(Math.max(0, b * b - 4 * a * c));
    return [lerp(p, q, (-b - disc) / (2 * a)), lerp(p, q, (-b + disc) / (2 * a))];
  }
  function tangentPoints(cen, r, p) {
    const d = dist(cen, p), phi = Math.acos(r / d) * 180 / Math.PI;
    const base = Math.atan2(p[1] - cen[1], p[0] - cen[0]) * 180 / Math.PI;
    return [onC(cen, r, base + phi), onC(cen, r, base - phi)];
  }
  const rotv = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  function insideTri(p, a, b, c) {
    const s = (u, v, w) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]);
    const d1 = s(a, b, p), d2 = s(b, c, p), d3 = s(c, a, p);
    return (d1 >= 0 && d2 >= 0 && d3 >= 0) || (d1 <= 0 && d2 <= 0 && d3 <= 0);
  }
  // External tangent segment between two circles (same-side touch points).
  function extTangent(c1, r1c, c2, r2c) {
    const u = norm(sub(c2, c1)), d = dist(c1, c2);
    const phi = Math.acos(Math.max(-1, Math.min(1, -(r2c - r1c) / d)));
    const n = rotv(u, phi);
    return [add(c1, mul(n, r1c)), add(c2, mul(n, r2c))];
  }

  // ---------- svg builders ----------
  const FNT = "var(--text-faint)", DIM = "var(--text-dim)", ACC = "var(--accent)",
        GLD = "var(--gold)", GRN = "var(--level-mc)",
        PUR = "var(--level-12)", ORG = "var(--level-aime)", PNK = "var(--level-oly)",
        ACCS = "rgba(91,140,255,0.13)", GLDS = "rgba(245,196,81,0.13)";
  const r1 = x => Math.round(x * 10) / 10;
  const pf = p => `${r1(p[0])},${r1(p[1])}`;
  const seg = (p, q, c = DIM, w = 2, dash = "") =>
    `<line x1="${r1(p[0])}" y1="${r1(p[1])}" x2="${r1(q[0])}" y2="${r1(q[1])}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const dot = (p, c = DIM, r = 4) =>
    `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r}" fill="${c}"/>`;
  const circ = (cen, r, c = FNT, w = 1.5, fill = "none", dash = "") =>
    `<circle cx="${r1(cen[0])}" cy="${r1(cen[1])}" r="${r1(r)}" fill="${fill}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  // Open curve: same arguments as poly() but the path is not closed, which is what
  // every conic section needs (an ellipse is the one that closes, and SVG <ellipse>
  // already covers the axis-aligned case).
  const pline = (pts, c = DIM, w = 2, dash = "") =>
    `<polyline points="${pts.map(pf).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const poly = (pts, c = DIM, w = 2, fill = "none", dash = "") =>
    `<polygon points="${pts.map(pf).join(" ")}" fill="${fill}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const txt = (p, s, c = DIM, size = 13, anchor = "middle") =>
    `<text x="${r1(p[0])}" y="${r1(p[1])}" fill="${c}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  // An opaque patch behind a label, for in-text figures drawn on a grid: a coordinate label
  // cannot dodge every grid line, so the line is hidden where the label sits instead, the way a
  // map prints a town name over its roads. In-text figures sit on the page background, var(--bg);
  // a card panel sits on var(--bg-card) as well, so plates belong in BODY figures only.
  const plate = (p, s, size = 13, anchor = "middle") => {
    const w = [...s].length * size * 0.6 + 6, x = anchor === "middle" ? p[0] - w / 2 : anchor === "end" ? p[0] - w + 3 : p[0] - 3;
    return `<rect x="${r1(x)}" y="${r1(p[1] - size * 0.92)}" width="${r1(w)}" height="${r1(size * 1.2)}" rx="3" fill="var(--bg)"/>`;
  };
  // Put a point's label in the widest gap between the lines leaving it, so it never sits on one.
  const gapLabel = (p, others, s, c = DIM, size = 13, d = 14) => {
    const a = others.map(q => Math.atan2(q[1] - p[1], q[0] - p[0])).sort((x, y) => x - y);
    let best = 0, at = 0;
    a.forEach((x, i) => { const y = i + 1 < a.length ? a[i + 1] : a[0] + 2 * Math.PI; if (y - x > best) { best = y - x; at = (x + y) / 2; } });
    return txt(add(p, [d * Math.cos(at), d * Math.sin(at) + size * 0.35]), s, c, size);
  };
  function angleArc(P, Q, R, ra, c = ACC, double = false) {
    const a1 = Math.atan2(Q[1] - P[1], Q[0] - P[0]);
    let da = Math.atan2(R[1] - P[1], R[0] - P[0]) - a1;
    while (da > Math.PI) da -= 2 * Math.PI;
    while (da < -Math.PI) da += 2 * Math.PI;
    const arc = rr => {
      const p1 = [P[0] + rr * Math.cos(a1), P[1] + rr * Math.sin(a1)];
      const p2 = [P[0] + rr * Math.cos(a1 + da), P[1] + rr * Math.sin(a1 + da)];
      return `<path d="M ${pf(p1)} A ${rr} ${rr} 0 0 ${da > 0 ? 1 : 0} ${pf(p2)}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
    };
    return arc(ra) + (double ? arc(ra + 5) : "");
  }
  function rightAngle(P, Q, R, size = 12, c = FNT) {
    const u = mul(norm(sub(Q, P)), size), v = mul(norm(sub(R, P)), size);
    return `<polyline points="${pf(add(P, u))} ${pf(add(add(P, u), v))} ${pf(add(P, v))}" fill="none" stroke="${c}" stroke-width="1.5"/>`;
  }
  // Equal-segment marks: n short strokes across the middle of PQ (one tick, two ticks, ...),
  // the usual way to show that a point is a midpoint or that two lengths are equal.
  const ticksOn = (P, Q, n = 1, c = DIM) => {
    const M = mid(P, Q), u = norm(sub(Q, P)), v = perp(u);
    let out = "";
    for (let i = 0; i < n; i++) { const c0 = add(M, mul(u, (i - (n - 1) / 2) * 5)); out += seg(add(c0, mul(v, 6)), add(c0, mul(v, -6)), c, 1.8); }
    return out;
  };
  // A line drawn by the figure rule (CONVENTIONS, "Lines run to where they meet"): solid where
  // it lies inside the shape `shape` (a convex or simple polygon), dashed where it has been
  // extended outside it. P and Q are the two points it runs between, so it never stops short.
  const insidePoly = (pt, shape) => {
    let inside = false;
    for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
      const a = shape[i], b = shape[j];
      if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
    }
    return inside;
  };
  const segIn = (P, Q, shape, c = DIM, w = 2, dash = "5 4") => {
    const ts = [0, 1], d = sub(Q, P);
    for (let i = 0; i < shape.length; i++) {
      const a = shape[i], b = shape[(i + 1) % shape.length], e = sub(b, a);
      const den = d[0] * e[1] - d[1] * e[0];
      if (Math.abs(den) < 1e-12) continue;
      const w0 = sub(a, P), t = (w0[0] * e[1] - w0[1] * e[0]) / den, s2 = (w0[0] * d[1] - w0[1] * d[0]) / den;
      if (t > 1e-9 && t < 1 - 1e-9 && s2 >= -1e-9 && s2 <= 1 + 1e-9) ts.push(t);
    }
    ts.sort((x, y) => x - y);
    let out = "";
    for (let i = 0; i + 1 < ts.length; i++) {
      if (ts[i + 1] - ts[i] < 1e-9) continue;
      const p0 = lerp(P, Q, ts[i]), p1 = lerp(P, Q, ts[i + 1]);
      out += seg(p0, p1, c, w, insidePoly(lerp(P, Q, (ts[i] + ts[i + 1]) / 2), shape) ? "" : dash);
    }
    return out;
  };
  // A subscript inside an SVG label (Unicode has no subscript b or c).
  const subT = (base, s2) => base + '<tspan dy="3" font-size="0.75em">' + s2 + '</tspan>';
  const massBadge = (p, n) =>
    `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="12" fill="var(--bg-card)" stroke="${GLD}" stroke-width="1.8"/>` +
    `<text x="${r1(p[0])}" y="${r1(p[1]) + 4.5}" fill="${GLD}" font-size="12.5" font-weight="600" text-anchor="middle">${n}</text>`;
  // Captions live OUTSIDE the SVG as wrapping HTML, so they can never collide
  // with the drawing or with surrounding page text. cap() emits a marked string
  // that wrap() extracts and appends after the closing </svg>.
  const CAPMARK = String.fromCharCode(1);
  const cap = (w, h, s) => CAPMARK + s;
  const wrap = (w, h, parts) => {
    let caption = "";
    const body = parts.filter(p => {
      if (typeof p === "string" && p.charCodeAt(0) === 1) { caption = p.slice(1); return false; }
      return true;
    });
    // aria-hidden because the figure carries no text a screen reader can use: every
    // label inside is a bare letter or a symbol, and the meaning lives in the cap()
    // caption sitting right after it in the DOM. Left exposed, each diagram was
    // announced as an unlabeled graphic -- 221 of them.
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body.join("")}</svg>` +
           (caption ? `<div class="diagram-cap">${caption}</div>` : "");
  };

  // Standard scalene acute triangle used by most figures.
  const A = [180, 48], B = [58, 272], C = [368, 272];
  const CEN = centroidOf(A, B, C);
  const vlab = (p, s, c = DIM) => txt(add(away(p, CEN, 16), [0, 4.5]), s, c, 13.5);
  const triangle = (c = DIM, w = 2) => poly([A, B, C], c, w);
  const ABC = () => triangle() + vlab(A, "A") + vlab(B, "B") + vlab(C, "C");

  // ---------- Fundamentals ----------

  DIAGRAMS["pythagorean-theorem"] = [(() => {
    // The statement itself: a square on each side of a 3-4-5 right triangle, so the two
    // smaller areas visibly add up to the largest one.
    const k = 30, P = [150, 250], Q = [150 + 4 * k, 250], R = [150, 250 - 3 * k];
    const out = norm(perp(sub(R, Q))), hyp = dist(Q, R);   // perpendicular to QR, away from P
    const away = sub(mid(Q, R), P), GRNS = "rgba(76, 195, 138, 0.13)";
    const n = out[0] * away[0] + out[1] * away[1] > 0 ? mul(out, hyp) : mul(out, -hyp);
    const sqA = [P, Q, add(Q, [0, 4 * k]), add(P, [0, 4 * k])];
    const sqB = [P, R, add(R, [-3 * k, 0]), add(P, [-3 * k, 0])];
    const sqC = [Q, R, add(R, n), add(Q, n)];
    const ctr = q => mul(q.reduce(add), 1 / 4);
    const ok = Math.abs(dist(P, Q) ** 2 + dist(P, R) ** 2 - hyp ** 2) < 1e-6;
    return wrap(430, 390, [
      poly(sqA, GLD, 1.8, GLDS), poly(sqB, GRN, 1.8, GRNS), poly(sqC, ACC, 1.8, ACCS),
      poly([P, Q, R], DIM, 2), rightAngle(P, Q, R),
      txt(add(ctr(sqA), [0, 5]), "a²", GLD, 16), txt(add(ctr(sqB), [0, 5]), "b²", GRN, 16), txt(add(ctr(sqC), [0, 5]), "c²", ACC, 16),
      txt(add(mid(P, Q), [0, -8]), "a", DIM, 13), txt(add(mid(P, R), [10, 4]), "b", DIM, 13),
      txt(add(mid(Q, R), mul(n, -0.09)), "c", DIM, 13),
      cap(430, 390, "the squares on the two legs together have the area of the square on the hypotenuse: a² + b² = c² (here 9 + 16 = 25)" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["special-right-triangles"] = [(() => {
    const a1 = [55, 250], b1 = [185, 250], c1 = [185, 120];
    const a2 = [245, 250], b2 = [395, 250], c2 = [395, 163.4];
    return wrap(430, 290, [
      poly([a1, b1, c1], DIM, 2), rightAngle(b1, a1, c1),
      angleArc(a1, b1, c1, 22, GLD), txt([92, 243], "45°", GLD, 11.5),
      txt([120, 270], "1"), txt([200, 190], "1"), txt([105, 175], "√2", ACC, 13.5),
      poly([a2, b2, c2], DIM, 2), rightAngle(b2, a2, c2),
      angleArc(a2, b2, c2, 26, GLD), txt([290, 243], "30°", GLD, 11.5),
      txt([320, 270], "√3"), txt([410, 212], "1"), txt([305, 190], "2", ACC, 13.5)
    ]);
  })()];

  DIAGRAMS["altitude-hypotenuse"] = [(() => {
    const B = [60, 250], C = [340, 250], cen = mid(B, C), r = 140;
    const A = onC(cen, r, -115), H = foot(A, B, C);
    return wrap(420, 300, [
      seg(A, B, GRN, 2.2), seg(A, C, ORG, 2.2),          // legs a, b
      seg(B, H, GLD, 2.6), seg(H, C, PUR, 2.6),          // hypotenuse pieces p, q
      seg(A, H, ACC, 2, "5 4"),                          // altitude h
      rightAngle(A, B, C, 12), rightAngle(H, C, A, 10, ACC),
      dot(H, ACC, 3.5),
      txt(add(mid(B, H), [0, 18]), "p", GLD, 13), txt(add(mid(H, C), [0, 18]), "q", PUR, 13),
      txt(add(mid(A, H), [12, 0]), "h", ACC),
      txt(add(mid(A, B), [-14, -2]), "a", GRN, 12.5), txt(add(mid(A, C), [14, -2]), "b", ORG, 12.5),
      cap(420, 300, "h² = pq,  a² = pc,  b² = qc   (hypotenuse c = p + q; leg a sits over p, leg b over q)")
    ]);
  })()];

  DIAGRAMS["polygon-angle-sums"] = [(() => {
    const cen = [210, 165], v = [0, 1, 2, 3, 4].map(i => onC(cen, 120, -90 + 72 * i));
    return wrap(420, 320, [
      poly(v, DIM, 2), seg(v[0], v[2], ACC, 1.8, "6 4"), seg(v[0], v[3], ACC, 1.8, "6 4"),
      txt(centroidOf(v[0], v[1], v[2]), "1", ACC, 13), txt(centroidOf(v[0], v[2], v[3]), "2", ACC, 13), txt(centroidOf(v[0], v[3], v[4]), "3", ACC, 13),
      cap(420, 320, "n = 5: diagonals from one vertex cut it into n − 2 = 3 triangles → interior sum 3 · 180° = 540°")
    ]);
  })()];

  DIAGRAMS["similar-figures-ratios"] = [(() => {
    const P = lerp(A, B, 0.55), Q = lerp(A, C, 0.55);
    return wrap(430, 320, [
      poly([A, P, Q], "none", 0, ACCS), ABC(), seg(P, Q, ACC, 2.5),
      txt(add(mid(P, Q), [0, -8]), "k · BC", ACC, 12.5),
      txt(centroidOf(A, P, Q), "A₁", ACC, 12.5), txt([mid(B, C)[0], mid(B, C)[1] - 28], "A₂ = k²A₁", DIM, 12),
      cap(430, 320, "lengths ×k  ⇒  areas ×k² (and volumes ×k³)")
    ]);
  })()];

  DIAGRAMS["midsegment-theorem"] = [(() => {
    const M = mid(A, B), N = mid(A, C);
    return wrap(430, 320, [
      ABC(), ticksOn(A, M, 1), ticksOn(M, B, 1), ticksOn(A, N, 2), ticksOn(N, C, 2),
      seg(M, N, ACC, 2.5), dot(M, ACC), dot(N, ACC),
      txt(add(M, [-16, 0]), "M", ACC), txt(add(N, [16, 0]), "N", ACC),
      txt(add(mid(M, N), [0, -8]), "½ BC", ACC, 12.5),
      cap(430, 320, "MN is parallel to BC")
    ]);
  })()];

  DIAGRAMS["centroid-division"] = [(() => {
    const Ma = mid(B, C), Mb = mid(C, A), Mc = mid(A, B), G = centroidOf(A, B, C);
    return wrap(430, 320, [
      ABC(), seg(A, Ma, ACC, 1.8), seg(B, Mb, ACC, 1.8), seg(C, Mc, ACC, 1.8),
      dot(G, GLD, 5), txt(add(G, [14, -6]), "G", GLD),
      ticksOn(B, Ma, 1), ticksOn(Ma, C, 1),
      dot(Ma, ACC, 3.5), txt(add(Ma, [0, 17]), "M", ACC, 12),
      txt(add(lerp(A, G, 0.5), [12, 0]), "2", GLD, 12.5),
      txt(add(lerp(G, Ma, 0.5), [12, 0]), "1", GLD, 12.5),
      cap(430, 320, "medians meet at G, which splits each one 2 : 1 (AG : GM = 2 : 1)")
    ]);
  })()];

  DIAGRAMS["cevian-area-ratio"] = [(() => {
    const D = lerp(B, C, 0.6);
    return wrap(430, 320, [
      poly([A, B, D], "none", 0, ACCS), poly([A, D, C], "none", 0, GLDS),
      ABC(), seg(A, D, DIM, 2), dot(D, DIM, 3.5), txt(add(D, [0, 20]), "D"),
      txt(add(mid(B, D), [0, 18]), "m", ACC), txt(add(mid(D, C), [0, 18]), "n", GLD),
      cap(430, 320, "D splits BC into BD = m and DC = n. Triangles ABD (blue) and ACD (gold) share the height from A, so [ABD] : [ACD] = m : n.")
    ]);
  })()];

  DIAGRAMS["trapezoid-parallelogram-areas"] = [(() => {
    // Parallelogram to rectangle: the triangle cut from the left end fits on the right end.
    const x0 = 70, w = 200, sh = 70, top = 70, bot = 230, h = bot - top;
    const A = [x0 + sh, top], B = [x0 + sh + w, top], C = [x0 + w, bot], D = [x0, bot], F = [x0 + sh, bot];
    const Bp = [x0 + sh + w, bot];
    const ok = Math.abs(dist(A, F) - h) < 1e-9 && Math.abs(dist(C, Bp) - sh) < 1e-9 && Math.abs(dist(D, F) - sh) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2, ACCS),
      poly([D, A, F], GLD, 1.8, "rgba(245,196,81,0.18)"), poly([C, B, Bp], GLD, 1.8, "rgba(245,196,81,0.18)"),
      seg(B, Bp, GLD, 1.6, "5 4"), seg(C, Bp, GLD, 1.6, "5 4"),
      seg(A, F, GLD, 1.8, "5 4"), rightAngle(F, D, A, 10, GLD),
      txt(add(mid(D, C), [0, 18]), "b", ACC, 13), txt(add(mid(A, F), [-12, 0]), "h", GLD, 13, "end"),
      cap(430, 300, "Cut the gold triangle from one end of the parallelogram and move it to the other: the shape becomes a b × h rectangle, so the area is bh." + (ok ? "" : " MISMATCH"))
    ]);
  })(), (() => {
    const p = [210, 60], q = [340, 165], r = [210, 270], s = [80, 165];
    return wrap(430, 310, [
      poly([p, q, r, s], DIM, 2, ACCS),
      seg(p, r, GLD, 1.8, "5 4"), seg(q, s, GLD, 1.8, "5 4"),
      rightAngle([210, 165], p, q, 11, GLD),
      txt([222, 120], "d₁", GLD), txt([280, 155], "d₂", GLD),
      cap(430, 310, "perpendicular diagonals ⇒ A = ½ d₁d₂")
    ]);
  })(), (() => {
    const a1 = [130, 80], a2 = [300, 80], b1 = [70, 240], b2 = [360, 240];
    const F = [a1[0], 240];
    return wrap(430, 310, [
      poly([a1, a2, b2, b1], DIM, 2, ACCS),
      seg(a1, F, GLD, 1.8, "5 4"), rightAngle(F, a1, b2, 10, GLD),
      txt(add(mid(a1, a2), [0, -10]), "b₁", DIM, 12.5), txt(add(mid(b1, b2), [0, 18]), "b₂", DIM, 12.5),
      txt(add(mid(a1, F), [-12, 0]), "h", GLD, 12.5),
      cap(430, 310, "trapezoid: A = ½(b₁ + b₂)h — average the parallel sides, times the height")
    ]);
  })()];

  DIAGRAMS["regular-polygon-area"] = [(() => {
    const cen = [210, 158], v = [0, 1, 2, 3, 4, 5].map(i => onC(cen, 115, 30 + 60 * i));
    const ap = foot(cen, v[1], v[2]);
    return wrap(420, 320, [
      poly(v, DIM, 2), dot(cen, DIM, 3), seg(cen, ap, ACC, 2, "5 4"),
      rightAngle(ap, cen, v[1], 10, ACC),
      txt(add(mid(cen, ap), [12, 0]), "a", ACC), txt(add(mid(v[1], v[2]), [0, 18]), "s", GLD),
      cap(420, 320, "A = ½ · a · (perimeter)")
    ]);
  })()];

  DIAGRAMS["clock-angle"] = [(() => {
    const cen = [210, 160], R = 120;
    const ticks = [];
    for (let i = 0; i < 12; i++) ticks.push(seg(onC(cen, R - 8, 30 * i), onC(cen, R, 30 * i), FNT, 2));
    const hour = onC(cen, 70, 130), minute = onC(cen, 100, 30);
    return wrap(420, 320, [
      circ(cen, R, FNT, 1.5), ...ticks,
      seg(cen, hour, GLD, 4), seg(cen, minute, ACC, 3), dot(cen, DIM, 4),
      txt(onC(cen, R + 16, -90), "12", FNT, 11.5), txt(onC(cen, R + 16, 90), "6", FNT, 11.5),
      txt(add(hour, [-14, 8]), "hour", GLD, 11), txt(add(minute, [4, -10]), "minute", ACC, 11),
      angleArc(cen, minute, hour, 34, GRN), txt(onC(cen, 52, 80), "100°", GRN, 12.5),
      cap(420, 320, "7:20 — hour hand at 30·7 + 0.5·20 = 220°, minute at 6·20 = 120°: angle |30H − 5.5M| = 100°")
    ]);
  })()];

  // ---------- Areas & radii ----------

  DIAGRAMS["trig-area"] = [(() => wrap(430, 320, [
    ABC(), seg(C, B, ACC, 2.5), seg(C, A, ACC, 2.5),
    angleArc(C, B, A, 26, GLD), txt(add(C, [-34, -12]), "C", GLD),
    txt(add(mid(B, C), [0, 20]), "a", ACC), txt(add(mid(C, A), [16, 0]), "b", ACC),
    cap(430, 320, "A = ½ a b sin C")
  ]))()];

  DIAGRAMS["inradius-area"] = [(() => {
    const I = incenterOf(A, B, C), f = foot(I, B, C);
    return wrap(430, 320, [
      ABC(), circ(I, dist(I, f), ACC, 1.8), dot(I, ACC, 3.5),
      seg(I, f, ACC, 2, "4 3"), txt(add(mid(I, f), [10, 0]), "r", ACC),
      txt(add(I, [0, -12]), "I", ACC),
      cap(430, 320, "A = r · s")
    ]);
  })()];

  DIAGRAMS["circumradius-area"] = [(() => {
    const O = circumcenterOf(A, B, C), R = dist(O, A);
    return wrap(430, 395, [
      circ(O, R, FNT, 1.5),
      seg(B, C, GRN, 2.2), seg(C, A, ORG, 2.2), seg(A, B, PNK, 2.2),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      dot(O, GLD, 4), txt(add(O, [0, 20]), "O", GLD),
      seg(O, A, GLD, 2, "5 4"), txt(add(mid(O, A), [12, 0]), "R", GLD),
      txt(add(mid(B, C), [0, 18]), "a", GRN), txt(add(mid(C, A), [16, -4]), "b", ORG), txt(add(mid(A, B), [-16, -4]), "c", PNK),
      cap(430, 395, "A = abc / 4R, with the three sides and the circumradius R, each colored to match")
    ]);
  })()];

  DIAGRAMS["right-triangle-inradius"] = [(() => {
    const P = [80, 260], Q = [330, 260], R = [80, 90];
    const I = incenterOf(P, Q, R), r = dist(I, foot(I, P, Q));
    return wrap(420, 310, [
      poly([P, Q, R], DIM, 2), rightAngle(P, Q, R),
      circ(I, r, ACC, 1.8), dot(I, ACC, 3),
      poly([P, [P[0] + r, P[1]], [P[0] + r, P[1] - r], [P[0], P[1] - r]], GLD, 1.3, "none"),
      txt([P[0] + r / 2, P[1] - r - 6], "r", GLD),
      txt([205, 282], "a"), txt([62, 180], "b"), txt([225, 162], "c"),
      cap(420, 310, "r = (a + b − c) / 2, the side of the corner square")
    ]);
  })()];

  DIAGRAMS["incircle-tangent-lengths"] = [(() => {
    const I = incenterOf(A, B, C);
    const fa = foot(I, B, C), fb = foot(I, C, A), fc = foot(I, A, B);
    return wrap(430, 330, [
      ABC(), circ(I, dist(I, fa), FNT, 1.5),
      seg(A, fc, ACC, 3), seg(A, fb, ACC, 3),
      seg(B, fc, GLD, 3), seg(B, fa, GLD, 3),
      seg(C, fa, GRN, 3), seg(C, fb, GRN, 3),
      dot(fa, DIM, 3.5), dot(fb, DIM, 3.5), dot(fc, DIM, 3.5),
      txt(add(fa, [0, 16]), "D", DIM, 11.5), txt(add(fb, [14, -4]), "E", DIM, 11.5), txt(add(fc, [-14, -4]), "F", DIM, 11.5),
      txt(add(mid(A, fc), [-18, 0]), "s−a", ACC, 12),
      txt(add(mid(B, fa), [0, 18]), "s−b", GLD, 12),
      txt(add(mid(C, fb), [20, 0]), "s−c", GRN, 12)
    ]);
  })()];

  // ---------- Advanced triangle theorems ----------

  DIAGRAMS["law-of-sines"] = [(() => {
    const O = circumcenterOf(A, B, C), R = dist(O, A);
    return wrap(430, 395, [
      circ(O, R, FNT, 1.5), ABC(), dot(O, GLD, 4),
      seg(O, A, GLD, 1.8, "5 4"), txt(add(mid(O, A), [13, 0]), "R", GLD),
      seg(B, C, ACC, 2.5), txt(add(mid(B, C), [0, 20]), "a", ACC),
      angleArc(A, B, C, 26, ACC), txt(add(A, [0, 34]), "A", ACC),
      cap(430, 395, "a / sin A = 2R")
    ]);
  })()];

  DIAGRAMS["law-of-cosines"] = [(() => wrap(430, 320, [
    seg(B, C, GRN, 2.4), seg(C, A, ORG, 2.4), seg(A, B, ACC, 2.4),
    vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
    angleArc(C, B, A, 26, GLD, true),
    txt(add(mid(B, C), [0, 20]), "a", GRN, 13), txt(add(mid(C, A), [16, -2]), "b", ORG, 13),
    txt(add(mid(A, B), [-14, -4]), "c", ACC, 14),
    cap(430, 320, "c² = a² + b² − 2ab cos C, where side c (blue) is opposite the marked angle C")
  ]))()];

  DIAGRAMS["angle-bisector-theorem"] = [(() => {
    const c = dist(A, B), b = dist(A, C), D = lerp(B, C, c / (b + c));
    return wrap(430, 330, [
      seg(A, B, ACC, 2.2), seg(A, C, ORG, 2.2),           // sides c, b
      seg(B, D, GLD, 2.4), seg(D, C, PUR, 2.4),           // split pieces BD, DC
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      seg(A, D, GRN, 2.4), dot(D, GRN, 3.5), txt(add(D, [0, 20]), "D", GRN),
      angleArc(A, B, D, 24, DIM, true), angleArc(A, D, C, 24, DIM, true),
      txt(add(mid(B, D), [0, 18]), "BD", GLD, 11.5), txt(add(mid(D, C), [0, 18]), "DC", PUR, 11.5),
      txt(add(mid(A, B), [-14, -2]), "c", ACC, 12), txt(add(mid(A, C), [15, -2]), "b", ORG, 12),
      cap(430, 330, "AB / AC = BD / DC  (bisector from A; BD and DC are colored to match the ratio)")
    ]);
  })() , (() => {
    // Its own triangle, not the shared one: with AB and AC close in length the external
    // bisector is nearly parallel to BC and its foot lands thousands of pixels off canvas.
    // At AB : AC = 110 : 230 the foot sits at x = 53, comfortably inside the frame.
    const Bv = [190, 255], Cv = [340, 255], Av = [129, 163.5];
    const c = dist(Av, Bv), b = dist(Av, Cv);
    const D = lerp(Bv, Cv, c / (b + c));          // internal foot
    const D2 = lerp(Bv, Cv, c / (c - b));         // external foot, outside segment BC
    const ext = add(Av, mul(norm(sub(D2, Av)), dist(Av, D2) * 1.06));
    // The external angle at A is the one between ray AB and CA *continued past A*, so
    // without that continuation drawn the gold ray appears to bisect nothing. E is the
    // far end of it; the two ticked arcs are the halves it cuts (73.6° each).
    const E = add(Av, mul(norm(sub(Av, Cv)), 86));
    return wrap(430, 330, [
      // Only the part OUTSIDE segment BC, so it reads as the line continued rather than
      // vanishing beneath the triangle's own base edge — which is what the previous
      // D2-to-C line did for most of its length.
      seg(Bv, add(D2, [-24, 0]), DIM, 1.6, "6 4"),
      txt([Math.round((D2[0] + Bv[0]) / 2) - 8, D2[1] - 12], "BC extended", DIM, 11),
      seg(Av, E, DIM, 1.6, "5 4"),
      txt(add(E, [10, -12]), "CA extended", DIM, 11),
      poly([Av, Bv, Cv], ACC, 2, ACCS),
      seg(Av, D, GRN, 2.2), dot(D, GRN, 3.5), txt(add(D, [0, 18]), "D", GRN, 12),
      seg(Av, ext, GLD, 2.2), dot(D2, GLD, 4), txt(add(D2, [0, 18]), "D′", GLD, 12),
      angleArc(Av, E, D2, 30, GLD, true), angleArc(Av, D2, Bv, 30, GLD, true),
      rightAngle(Av, D, D2, 11, FNT),
      // Straight up is the one direction neither arc sweeps, so the vertex label goes
      // there rather than through vlab(), which aims at the shared triangle's centroid.
      txt(add(Av, [0, -15]), "A", DIM, 13.5), vlab(Bv, "B"), vlab(Cv, "C"),
      dot(Av, ACC, 4), dot(Bv, ACC, 4), dot(Cv, ACC, 4),
      cap(430, 330, "the gold ray halves the external angle at A (both ticked arcs), and splits BC outside: BD′/D′C = AB/AC")
    ]);
  })()];

  DIAGRAMS["angle-bisector-length"] = [(() => {
    // Bisected angle at C (top), so the two sides meeting there are a and b —
    // matching d² = ab − mn — and the opposite side AB is split into m, n.
    const Cv = [180, 48], Av = [58, 272], Bv = [368, 272];
    const b = dist(Cv, Av), a = dist(Cv, Bv);
    const D = lerp(Av, Bv, b / (a + b));            // AD:DB = CA:CB = b:a
    const cen = centroidOf(Av, Bv, Cv);
    const vl = (p, s) => txt(add(away(p, cen, 16), [0, 4.5]), s, DIM, 13.5);
    return wrap(430, 330, [
      seg(Cv, Av, ORG, 2.2), seg(Cv, Bv, GRN, 2.2),      // sides b, a (meeting at C)
      seg(Av, D, GLD, 2.2), seg(D, Bv, PUR, 2.2),         // base pieces m, n
      seg(Cv, D, ACC, 2.5), dot(D, ACC, 3.5),             // bisector d
      vl(Cv, "C"), vl(Av, "A"), vl(Bv, "B"),
      angleArc(Cv, Av, D, 24, DIM, true), angleArc(Cv, D, Bv, 24, DIM, true),
      txt(add(mid(Cv, D), [14, 0]), "d", ACC, 14),
      txt(add(mid(Av, D), [0, 18]), "m", GLD, 12), txt(add(mid(D, Bv), [0, 18]), "n", PUR, 12),
      txt(add(mid(Cv, Av), [-15, -2]), "b", ORG, 12.5), txt(add(mid(Cv, Bv), [15, -2]), "a", GRN, 12.5),
      cap(430, 330, "d² = ab − mn  (bisector of angle C; sides a, b meet at C, and m, n split AB)")
    ]);
  })() , (() => {
    // The external bisector of the same angle; d'^2 = m'n' - ab, the internal formula with
    // the subtraction reversed. The foot sits at t = b/(b-a) along AB, so as a approaches b
    // it runs away to infinity — an isosceles-ish triangle throws it thousands of pixels off
    // canvas. These sides are 197 : 104, putting D' at x = 337 with room for its label.
    const Av = [40, 250], Bv = [180, 250], Cv = [210, 150];
    const b = dist(Cv, Av), a = dist(Cv, Bv);
    const D2 = lerp(Av, Bv, b / (b - a));            // external foot, outside segment AB
    const ray = add(Cv, mul(norm(sub(D2, Cv)), dist(Cv, D2) * 1.05));
    // AC continued past C: the external angle at C is between that continuation and CB,
    // and the gold ray halves it. Without the continuation there is no visible angle.
    const E = add(Cv, mul(norm(sub(Cv, Av)), 78));
    return wrap(430, 330, [
      seg(add(Bv, [14, 0]), add(D2, [22, 0]), DIM, 1.6, "6 4"),
      txt([Math.round((D2[0] + Bv[0]) / 2) + 6, D2[1] + 20], "AB extended", DIM, 11),
      seg(Cv, E, DIM, 1.6, "5 4"),
      txt(add(E, [16, -8]), "AC extended", DIM, 11),
      seg(Cv, Av, ORG, 2.2), seg(Cv, Bv, GRN, 2.2),
      seg(Av, Bv, DIM, 1.8),
      seg(Cv, ray, GLD, 2.4), dot(D2, GLD, 4),
      txt(add(D2, [6, 18]), "D′", GLD, 12),
      angleArc(Cv, E, ray, 26, GLD, true), angleArc(Cv, ray, Bv, 26, GLD, true),
      txt(add(Cv, [-4, -14]), "C", DIM, 13.5),
      txt(add(Av, [-14, 6]), "A", DIM, 13.5), txt(add(Bv, [-15, 19]), "B", DIM, 13.5),
      txt(add(mid(Cv, D2), [16, -4]), "d′", GLD, 14),
      txt(add(mid(Cv, Av), [-4, -10]), "b", ORG, 12.5), txt(add(mid(Cv, Bv), [-12, 0]), "a", GRN, 12.5),
      // m' = AD' and n' = BD' overlap as spans, so they get their own stacked rules below
      // the base rather than a midpoint label each, which would read as adjacent pieces.
      // Labels sit a third of the way along, not at the midpoint: the m′ midpoint lands
      // directly under B and collides with its vertex label.
      seg([Av[0], 284], [D2[0], 284], GLD, 1.4), txt([Av[0] + (D2[0] - Av[0]) / 3, 280], "m′", GLD, 11.5),
      seg([Bv[0], 302], [D2[0], 302], PUR, 1.4), txt([Bv[0] + (D2[0] - Bv[0]) / 2, 298], "n′", PUR, 11.5),
      cap(430, 330, "d′² = m′n′ − ab  (external bisector of C; its foot D′ lies outside AB)")
    ]);
  })()];

  DIAGRAMS["stewarts-theorem"] = [(() => {
    const D = lerp(B, C, 0.58);
    return wrap(430, 330, [
      seg(A, B, GRN, 2.4), seg(A, C, ORG, 2.4),         // sides c, b
      seg(B, D, GLD, 2.4), seg(D, C, PUR, 2.4),         // base pieces m, n
      seg(A, D, ACC, 2.4), dot(D, ACC, 3.5),            // cevian d
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(mid(A, D), [13, 0]), "d", ACC, 14),
      txt(add(mid(B, D), [0, 18]), "m", GLD, 13), txt(add(mid(D, C), [0, 18]), "n", PUR, 13),
      txt(add(mid(A, B), [-14, -4]), "c", GRN, 13), txt(add(mid(A, C), [16, -2]), "b", ORG, 13),
      cap(430, 330, "a(d² + mn) = b²m + c²n: each length is colored to match its label (a = m + n is the base)")
    ]);
  })()];

  DIAGRAMS["cevas-theorem"] = [(() => {
    const P = add(add(mul(A, 0.25), mul(B, 0.40)), mul(C, 0.35));
    const D = lineInt(A, P, B, C), E = lineInt(B, P, C, A), F = lineInt(C, P, A, B);
    return wrap(430, 330, [
      ABC(), seg(A, D, ACC, 1.8), seg(B, E, ACC, 1.8), seg(C, F, ACC, 1.8),
      dot(P, GLD, 4.5), dot(D, DIM, 3.2), dot(E, DIM, 3.2), dot(F, DIM, 3.2),
      txt(add(D, [0, 20]), "D"), txt(add(E, [16, 0]), "E"), txt(add(F, [-16, 0]), "F"),
      cap(430, 330, "concurrent ⟺ (AF/FB)(BD/DC)(CE/EA) = 1")
    ]);
  })()];

  DIAGRAMS["menelaus-theorem"] = [(() => {
    const F = lerp(A, B, 0.25), E = lerp(C, A, 0.35);
    const D = lineInt(F, E, B, C);
    return wrap(480, 330, [
      ABC(), seg(C, D, FNT, 1.5, "5 4"),
      seg(lerp(F, D, -0.1), lerp(F, D, 1.08), GLD, 2),
      dot(D, ACC, 3.8), dot(E, ACC, 3.8), dot(F, ACC, 3.8),
      txt(add(D, [4, 20]), "D", ACC), txt(add(E, [18, -4]), "E", ACC), txt(add(F, [-16, -2]), "F", ACC),
      cap(480, 330, "one transversal cuts sides AB, CA, and BC extended beyond C")
    ]);
  })()];

  DIAGRAMS["apollonius-theorem"] = [(() => {
    const M = mid(B, C);
    const t1 = mid(B, M), t2 = mid(M, C), d = mul(norm(sub(C, B)), 1);
    const tick = p => seg(add(p, mul(perp(d), 6)), add(p, mul(perp(d), -6)), PUR, 2);
    return wrap(430, 330, [
      seg(C, A, ORG, 2.2), seg(A, B, PNK, 2.2),
      seg(B, M, GRN, 2.2), seg(M, C, GRN, 2.2),                 // side a, halved at M
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      seg(A, M, ACC, 2.4), dot(M, ACC, 3.5), txt(add(M, [0, 20]), "M", ACC, 12),
      tick(t1), tick(t2),
      txt(add(mid(A, M), [16, 0]), "mₐ", ACC),
      txt(add(mid(B, M), [0, -8]), "a/2", GRN, 10.5), txt(add(mid(M, C), [0, -8]), "a/2", GRN, 10.5),
      txt(add(mid(C, A), [12, -2]), "b", ORG, 11.5), txt(add(mid(A, B), [-12, -2]), "c", PNK, 11.5),
      cap(430, 330, "b² + c² = 2(mₐ² + (a/2)²), with mₐ the median to side a, whose halves are tick-marked")
    ]);
  })()];

  DIAGRAMS["median-triangle-area"] = [(() => {
    // Reflect the centroid G across the midpoint M of BC: BGCP is a parallelogram, so BGP has
    // sides (2/3)m_b, (2/3)m_a, (2/3)m_c, a copy of the median triangle scaled by 2/3.
    const A = [190, 28], B = [64, 196], C = [346, 196];
    const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], M = mid(B, C), P = sub(mul(M, 2), G);
    const Mb = mid(C, A), Mc = mid(A, B);
    const ok = Math.abs(dist(B, G) - dist(B, Mb) * 2 / 3) < 1e-9 && Math.abs(dist(G, P) - dist(A, M) * 2 / 3) < 1e-9 && Math.abs(dist(B, P) - dist(C, Mc) * 2 / 3) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), poly([B, G, P], GLD, 2.4, GLDS),
      seg(A, M, FNT, 1.4), seg(B, Mb, FNT, 1.4), seg(C, Mc, FNT, 1.4),
      seg(B, G, GLD, 2.6), seg(G, P, ACC, 2.6), seg(B, P, GRN, 2.6), seg(C, P, FNT, 1.4, "4 3"), seg(C, G, GRN, 1.6, "4 3"),
      dot(G, GLD, 4), dot(M, DIM, 3.5), dot(P, DIM, 3.5),
      txt(add(A, [0, -9]), "A", DIM, 13.5), txt(add(B, [-10, 5]), "B", DIM, 13.5), txt(add(C, [10, 5]), "C", DIM, 13.5),
      txt(add(G, [-12, -8]), "G", GLD, 12.5), txt(add(M, [10, -6]), "M", DIM, 12), txt(add(P, [12, 6]), "P", DIM, 12.5),
      txt(add(lerp(B, G, 0.5), [-8, -16]), subT("⅔m", "b"), GLD, 11.5), txt(add(lerp(G, P, 0.78), [24, 4]), "⅔mₐ", ACC, 11.5), txt(add(lerp(B, P, 0.5), [-4, 22]), subT("⅔m", "c"), GRN, 11.5),
      cap(430, 300, "the shaded triangle BGP has sides ⅔m<sub>b</sub>, ⅔mₐ, ⅔m<sub>c</sub>, and its area is ⅓[ABC]" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["rouths-theorem"] = [(() => {
    const D = lerp(B, C, 2 / 3), E = lerp(C, A, 2 / 3), F = lerp(A, B, 2 / 3);
    const X = lineInt(A, D, B, E), Y = lineInt(B, E, C, F), Z = lineInt(C, F, A, D);
    return wrap(430, 330, [
      ABC(), seg(A, D, FNT, 1.6), seg(B, E, FNT, 1.6), seg(C, F, FNT, 1.6),
      poly([X, Y, Z], GLD, 1.8, GLDS),
      txt(add(D, [8, 16]), "x = 2", ACC, 11), txt(add(E, [18, -2]), "y = 2", ACC, 11), txt(add(F, [-20, -4]), "z = 2", ACC, 11),
      cap(430, 330, "cevians split each side in ratio x = y = z = 2 → inner triangle = 1/7 of [ABC]")
    ]);
  })()];

  DIAGRAMS["vivianis-theorem"] = [(() => {
    const a = [200, 37.5], b = [60, 280], c = [340, 280], P = [228, 198];
    const f1 = foot(P, b, c), f2 = foot(P, c, a), f3 = foot(P, a, b);
    return wrap(420, 320, [
      poly([a, b, c], DIM, 2), dot(P, GLD, 4.5), txt(add(P, [0, -12]), "P", GLD),
      seg(P, f1, ACC, 1.8, "4 3"), seg(P, f2, ACC, 1.8, "4 3"), seg(P, f3, ACC, 1.8, "4 3"),
      txt(add(mid(P, f1), [10, 0]), "d₁", ACC, 12), txt(add(mid(P, f2), [4, -8]), "d₂", ACC, 12),
      txt(add(mid(P, f3), [4, -8]), "d₃", ACC, 12),
      cap(420, 320, "d₁ + d₂ + d₃ = h, wherever P is")
    ]);
  })()];

  // ---------- Triangle centers ----------

  DIAGRAMS["euler-line-ratio"] = [(() => {
    // A lopsided triangle, so that O, G, H are visibly apart: the altitudes meet at H, the medians
    // at G, and the perpendicular bisectors at O, which lie on one line with HG = 2 GO.
    const A = [262, 36], B = [46, 250], C = [388, 232];
    const O = circumcenterOf(A, B, C), G = centroidOf(A, B, C), H = orthocenterOf(A, B, C);
    const ok = Math.abs(dist(H, G) - 2 * dist(G, O)) < 1e-6 && Math.abs(((H[0] - O[0]) * (G[1] - O[1]) - (H[1] - O[1]) * (G[0] - O[0]))) < 1e-3;
    const M = [mid(B, C), mid(C, A), mid(A, B)], V = [A, B, C], F = [foot(A, B, C), foot(B, C, A), foot(C, A, B)];
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2),
      ...V.map((v, i) => seg(v, F[i], ACC, 1.3, "4 3")),            // altitudes meet at H
      ...V.map((v, i) => seg(v, M[i], GRN, 1.3, "2 3")),            // medians meet at G
      ...M.map(m => seg(m, O, GLD, 1.3, "6 3")),                     // perpendicular bisectors meet at O
      seg(lerp(O, H, -0.12), lerp(O, H, 1.12), DIM, 2.2),
      dot(O, GLD, 5), dot(G, GRN, 5), dot(H, ACC, 5),
      txt(add(O, [-13, 5]), "O", GLD, 13), txt(add(G, [14, 5]), "G", GRN, 13), txt(add(H, [12, -7]), "H", ACC, 13),
      txt(add(A, [0, -9]), "A", DIM, 13.5), txt(add(B, [-12, 6]), "B", DIM, 13.5), txt(add(C, [12, 6]), "C", DIM, 13.5),
      txt(add(lerp(O, G, 0.5), [-8, -10]), "1", DIM, 12), txt(add(lerp(G, H, 0.5), [10, 16]), "2", DIM, 12),
      cap(430, 300, "altitudes meet at H (blue), medians at G (green), perpendicular bisectors at O (gold): all three centers lie on one line, with HG = 2·GO" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["euler-distance-theorem"] = [(() => {
    const O = circumcenterOf(A, B, C), I = incenterOf(A, B, C);
    const R = dist(O, A), r = dist(I, foot(I, B, C));
    return wrap(430, 395, [
      circ(O, R, FNT, 1.4), circ(I, r, ACC, 1.6), ABC(),
      dot(O, GLD, 4), dot(I, ACC, 4),
      txt(add(O, [4, 22]), "O", GLD), txt(add(I, [-14, -6]), "I", ACC),
      seg(I, foot(I, B, C), ACC, 1.5, "4 3"), txt(add(mid(I, foot(I, B, C)), [10, 0]), "r", ACC, 12),
      seg(O, A, GLD, 1.5, "5 4"), txt(add(mid(O, A), [12, 0]), "R", GLD, 12),
      seg(O, I, GRN, 2), txt(add(mid(O, I), [8, -8]), "d", GRN),
      cap(430, 395, "d² = R(R − 2r)")
    ]);
  })()];

  DIAGRAMS["nine-point-circle"] = [(() => {
    const O = circumcenterOf(A, B, C), H = orthocenterOf(A, B, C), N = mid(O, H);
    const R9 = dist(O, A) / 2;
    const mids = [mid(A, B), mid(B, C), mid(C, A)];
    const feet = [foot(A, B, C), foot(B, C, A), foot(C, A, B)];
    return wrap(430, 330, [
      ABC(), circ(N, R9, ACC, 1.8), dot(N, ACC, 3.5),
      ...mids.map(p => dot(p, GLD, 4)), ...feet.map(p => dot(p, GRN, 4)),
      txt(add(N, [0, -10]), "N", ACC),
      seg(N, mids[0], ACC, 1.5, "4 3"), txt(add(mid(N, mids[0]), [16, 0]), "R/2", ACC, 11.5),
      cap(430, 330, "midpoints (gold) and altitude feet (green) share one circle of radius R/2")
    ]);
  })()];

  DIAGRAMS["carnots-theorem"] = [(() => {
    const O = circumcenterOf(A, B, C);
    const f1 = foot(O, B, C), f2 = foot(O, C, A), f3 = foot(O, A, B);
    return wrap(430, 330, [
      ABC(), dot(O, GLD, 4.5), txt(add(O, [0, -10]), "O", GLD),
      seg(O, f1, ACC, 2, "4 3"), seg(O, f2, ACC, 2, "4 3"), seg(O, f3, ACC, 2, "4 3"),
      txt(add(mid(O, f1), [12, 0]), "d₁", ACC, 12), txt(add(mid(O, f2), [10, -6]), "d₂", ACC, 12),
      txt(add(mid(O, f3), [-12, -4]), "d₃", ACC, 12),
      cap(430, 330, "d₁ + d₂ + d₃ = R + r")
    ]);
  })()];

  DIAGRAMS["simson-line"] = [(() => {
    const O = circumcenterOf(A, B, C), R = dist(O, A);
    const P = onC(O, R, 40);
    const f1 = foot(P, B, C), f2 = foot(P, C, A), f3 = foot(P, A, B);
    const extend = (U, V, f) => {
      const uv = sub(V, U), t = ((f[0] - U[0]) * uv[0] + (f[1] - U[1]) * uv[1]) / (uv[0] ** 2 + uv[1] ** 2);
      if (t < 0) return seg(U, f, FNT, 1.3, "4 4");
      if (t > 1) return seg(V, f, FNT, 1.3, "4 4");
      return "";
    };
    return wrap(440, 395, [
      circ(O, R, FNT, 1.4), ABC(),
      extend(B, C, f1), extend(C, A, f2), extend(A, B, f3),
      seg(P, f1, FNT, 1.3, "3 3"), seg(P, f2, FNT, 1.3, "3 3"), seg(P, f3, FNT, 1.3, "3 3"),
      seg(lerp(f3, f1, -0.15), lerp(f3, f1, 1.2), ACC, 2),
      dot(P, GLD, 5), txt(add(P, [14, 4]), "P", GLD),
      dot(f1, ACC, 4), dot(f2, ACC, 4), dot(f3, ACC, 4),
      cap(440, 395, "the three feet of perpendiculars from P are collinear")
    ]);
  })()];

  // ---------- Circles ----------

  DIAGRAMS["circle-basics"] = [(() => {
    const cen = [200, 170], R = 120, a1 = -25, a2 = 65;
    const p1 = onC(cen, R, a1), p2 = onC(cen, R, a2);
    return wrap(420, 320, [
      circ(cen, R, FNT, 1.5),
      `<path d="M ${pf(cen)} L ${pf(p1)} A ${R} ${R} 0 0 1 ${pf(p2)} Z" fill="${ACCS}" stroke="none"/>`,
      seg(cen, p1, DIM, 2), seg(cen, p2, DIM, 2),
      `<path d="M ${pf(p1)} A ${R} ${R} 0 0 1 ${pf(p2)}" fill="none" stroke="${GLD}" stroke-width="3.5"/>`,
      angleArc(cen, p1, p2, 30, GRN), txt(onC(cen, 46, 20), "θ", GRN),
      txt(add(mid(cen, p1), [0, 18]), "r"), txt(onC(cen, R + 16, 20), "s = rθ", GLD, 12.5),
      cap(420, 320, "sector = ½ r²θ")
    ]);
  })()];

  DIAGRAMS["power-of-a-point"] = [(() => {
    const cen = [160, 165], R = 92, P = [392, 240];
    const T = tangentPoints(cen, R, P)[1];
    const [Aa, Bb] = circleLineInts(cen, R, P, [140, 205]);
    // O, OP and r are drawn because the common value of every product is OP^2 - r^2,
    // and without them the card's headline quantity appears nowhere in the figure.
    // This panel is also the card-face thumbnail (Figures on cards: On), so it has to
    // read on its own: hence the value named in the caption rather than only the ratio.
    const rEnd = add(cen, mul(norm(sub(P, cen)), R));
    return wrap(430, 330, [
      circ(cen, R, FNT, 1.5), dot(P, DIM, 4), txt(add(P, [12, 4]), "P"),
      seg(cen, P, DIM, 1.3, "5 4"),
      seg(cen, rEnd, GLD, 1.8), txt(add(mid(cen, rEnd), [2, -8]), "r", GLD, 12),
      dot(cen, DIM, 3), txt(add(cen, [-11, 5]), "O", DIM, 12),
      seg(P, T, GLD, 2), dot(T, GLD, 4), txt(add(T, [4, -12]), "T", GLD),
      seg(cen, T, FNT, 1.3, "4 3"), rightAngle(T, cen, P, 10, GLD),
      seg(P, Bb, ACC, 2), dot(Aa, ACC, 4), dot(Bb, ACC, 4),
      txt(add(Bb, [-2, -12]), "A", ACC), txt(add(Aa, [-14, 8]), "B", ACC),
      seg(P, circleLineInts(cen, R, P, [150, 115])[1], GRN, 1.8),   // the secant runs through D to C
      dot(circleLineInts(cen, R, P, [150, 115])[0], GRN, 4), dot(circleLineInts(cen, R, P, [150, 115])[1], GRN, 4),
      txt(add(circleLineInts(cen, R, P, [150, 115])[1], [0, -11]), "C", GRN), txt(add(circleLineInts(cen, R, P, [150, 115])[0], [-14, -4]), "D", GRN),
      cap(430, 330, "one number belongs to P: PA · PB = PC · PD = PT² = OP² − r², whichever line you draw")
    ]);
  })(), (() => {
    // P inside the circle: intersecting chords.
    const cen = [215, 165], R = 120, P = [245, 130];
    const [Aa, Bb] = circleLineInts(cen, R, P, add(P, [1, 0.55]));
    const [Cc, Dd] = circleLineInts(cen, R, P, add(P, [-0.35, 1]));
    return wrap(430, 330, [
      circ(cen, R, FNT, 1.5),
      seg(Aa, Bb, ACC, 2), seg(Cc, Dd, GRN, 2),
      dot(P, "var(--text)", 4.5), txt(add(P, [12, -6]), "P", "var(--text)"),
      dot(Aa, ACC, 4), dot(Bb, ACC, 4), dot(Cc, GRN, 4), dot(Dd, GRN, 4),
      txt(away(Aa, cen, 14), "A", ACC), txt(away(Bb, cen, 14), "B", ACC),
      txt(away(Cc, cen, 14), "C", GRN), txt(away(Dd, cen, 14), "D", GRN),
      cap(430, 330, "P inside: same invariant, now signed negative — PA · PB = PC · PD = r² − OP²")
    ]);
  })()];

  DIAGRAMS["chord-length"] = [(() => {
    const cen = [210, 155], R = 120, y = 215;
    const half = Math.sqrt(R * R - (y - cen[1]) ** 2);
    const p = [cen[0] - half, y], q = [cen[0] + half, y], m = [cen[0], y];
    return wrap(420, 330, [
      circ(cen, R, FNT, 1.5), seg(p, q, ACC, 2.5), dot(cen, DIM, 3.5),
      seg(cen, m, GLD, 2, "4 3"), rightAngle(m, cen, q, 10, GLD),
      seg(cen, q, DIM, 1.8), txt(add(mid(cen, q), [4, -8]), "R"),
      txt(add(mid(cen, m), [12, 0]), "d", GLD),
      cap(420, 330, "chord = 2√(R² − d²)")
    ]);
  })(), (() => {
    // Regular n-gon diagonals are just chords: dₖ = 2R sin(kπ/n).
    const cen = [210, 165], R = 118, n = 8;
    const V = [];
    for (let i = 0; i < n; i++) V.push(onC(cen, R, -90 + 360 * i / n));
    return wrap(420, 330, [
      circ(cen, R, FNT, 1.2, "none", "4 4"), poly(V, DIM, 1.8),
      dot(cen, DIM, 3), seg(cen, V[0], GLD, 1.6, "4 3"), txt(add(mid(cen, V[0]), [12, 0]), "R", GLD, 12),
      seg(V[0], V[2], ACC, 2.2), txt(add(mid(V[0], V[2]), [18, -4]), "d₂", ACC, 12.5),
      seg(V[0], V[3], GRN, 2), txt(add(mid(V[0], V[3]), [-14, -4]), "d₃", GRN, 12.5),
      ...V.map(p => dot(p, DIM, 3)),
      cap(420, 330, "a regular n-gon's diagonals are chords of its circumcircle: dₖ = 2R sin(kπ/n). Here n = 8, so d₂ = R√2 and d₃ = 2R sin(67.5°)")
    ]);
  })()];

  // Thales: the right angle is forced by the diameter, and holds wherever C sits on the arc.
  DIAGRAMS["thales-theorem"] = [(() => {
    const O = [215, 178], R = 125;
    const A = onC(O, R, 180), B = onC(O, R, 0);
    const C = onC(O, R, -58), C2 = onC(O, R, -132);
    return wrap(440, 330, [
      circ(O, R, FNT, 1.5),
      seg(A, B, GLD, 2.2),
      seg(A, C2, FNT, 1.2), seg(B, C2, FNT, 1.2), rightAngle(C2, A, B, 13, FNT),
      seg(A, C, ACC, 2), seg(B, C, ACC, 2), rightAngle(C, A, B, 15, ACC),
      seg(O, C, FNT, 1.1, "4 3"),
      dot(O, DIM, 4), dot(A, GLD, 4.5), dot(B, GLD, 4.5), dot(C, ACC, 4.5), dot(C2, FNT, 4),
      txt(add(A, [-15, 5]), "A", GLD), txt(add(B, [15, 5]), "B", GLD),
      txt(add(C, [10, 16]), "C", ACC), txt(add(C2, [-12, 16]), "C\u2032", FNT),
      txt(add(O, [0, 18]), "O", DIM, 12),
      cap(440, 330, "AB is a diameter, so every C on the circle sees it at a right angle")
    ]);
  })()];

  DIAGRAMS["angle-chord-secant"] = [(() => {
    const cen = [210, 165], R = 122;
    const Aa = onC(cen, R, -140), Cc = onC(cen, R, 20), Bb = onC(cen, R, -40), Dd = onC(cen, R, 160);
    const E = lineInt(Aa, Cc, Bb, Dd);
    const arc = (a1, a2, c) => {
      const p1 = onC(cen, R, a1), p2 = onC(cen, R, a2);
      return `<path d="M ${pf(p1)} A ${R} ${R} 0 0 1 ${pf(p2)}" fill="none" stroke="${c}" stroke-width="4"/>`;
    };
    return wrap(430, 330, [
      circ(cen, R, FNT, 1.5), seg(Aa, Cc, DIM, 1.8), seg(Bb, Dd, DIM, 1.8),
      arc(-140, -40, ACC), arc(20, 160, GLD),
      dot(E, GRN, 4), angleArc(E, Cc, Dd, 20, GRN),
      txt(add(E, [22, 18]), "θ", GRN),
      txt(away(Aa, cen, 15), "A", DIM, 12), txt(away(Bb, cen, 15), "B", DIM, 12),
      txt(away(Cc, cen, 15), "C", DIM, 12), txt(away(Dd, cen, 15), "D", DIM, 12),
      txt(onC(cen, R + 17, -90), "x", ACC, 13), txt(onC(cen, R + 17, 90), "y", GLD, 13),
      cap(430, 330, "chords AC, BD meet at θ = ½(x + y), the average of the two intercepted arcs")
    ]);
  })()];

  DIAGRAMS["tangent-facts"] = [(() => {
    const cen = [150, 170], R = 78, P = [385, 170];
    const [T1, T2] = tangentPoints(cen, R, P);
    return wrap(430, 340, [
      circ(cen, R, FNT, 1.5), dot(cen, DIM, 3.5), txt(add(cen, [-14, 4]), "O"),
      dot(P, DIM, 4), txt(add(P, [12, 4]), "P"),
      seg(P, T1, ACC, 2), seg(P, T2, ACC, 2), dot(T1, ACC, 4), dot(T2, ACC, 4),
      txt(add(T1, [4, -10]), "A", ACC, 12.5), txt(add(T2, [4, 18]), "B", ACC, 12.5),
      seg(cen, T1, GLD, 1.6, "4 3"), seg(cen, T2, GLD, 1.6, "4 3"),
      rightAngle(T1, cen, P, 10, GLD), rightAngle(T2, cen, P, 10, GLD),
      cap(430, 340, "OT ⊥ tangent, and PA = PB")
    ]);
  })()];

  // Two panels on purpose. The equality and the reason it holds are separate ideas, and
  // drawing both at once made triangle ABT enclose the whole center construction. The two
  // equal angles are both ACC, since coloring them differently hid that they are equal.
  DIAGRAMS["tangent-chord-angle"] = [(() => {
    const cen = [215, 176], R = 118;
    const T = onC(cen, R, 90);      // tangency point at the bottom (horizontal tangent)
    const A = onC(cen, R, 205);     // chord endpoint, upper-left
    const B = onC(cen, R, -25);     // point in the alternate (far) segment, upper-right
    const tanL = [T[0] - 122, T[1]], tanR = [T[0] + 122, T[1]];
    const arcHi = `<path d="M ${pf(T)} A ${R} ${R} 0 0 1 ${pf(A)}" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>`;
    return wrap(430, 340, [
      circ(cen, R, FNT, 1.5), arcHi,
      seg(tanL, tanR, DIM, 1.8),
      seg(T, A, ACC, 2.2), seg(B, T, ACC, 1.8), seg(B, A, ACC, 1.8),
      dot(T, ACC, 4), dot(A, ACC, 4), dot(B, ACC, 4),
      angleArc(T, tanL, A, 26, ACC), angleArc(B, T, A, 24, ACC),
      txt(add(T, [-36, -12]), "θ", ACC, 13.5), txt(add(B, [-8, 21]), "θ", ACC, 13.5),
      txt(add(T, [0, 25]), "T", DIM, 12.5),
      txt(away(A, cen, 16), "A", ACC, 12.5), txt(away(B, cen, 16), "B", ACC, 12.5),
      txt(add(tanL, [30, -10]), "ℓ", DIM, 12.5),
      cap(430, 340, "The tangent–chord angle θ at T and the inscribed angle at B both stand on the highlighted arc TA, so they are equal.")
    ]);
  })(), (() => {
    const cen = [215, 176], R = 118;
    const T = onC(cen, R, 90), A = onC(cen, R, 205);
    const tanL = [T[0] - 122, T[1]], tanR = [T[0] + 122, T[1]];
    const arcHi = `<path d="M ${pf(T)} A ${R} ${R} 0 0 1 ${pf(A)}" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>`;
    return wrap(430, 340, [
      circ(cen, R, FNT, 1.5), arcHi,
      seg(tanL, tanR, DIM, 1.8),
      seg(cen, T, ORG, 1.6, "5 4"), seg(cen, A, ORG, 1.6, "5 4"),
      seg(T, A, ACC, 2.2),
      dot(cen, ORG, 3.5), dot(T, ACC, 4), dot(A, ACC, 4),
      angleArc(cen, A, T, 34, ORG),
      rightAngle(T, cen, tanR, 11, ORG),
      angleArc(T, tanL, A, 26, ACC),
      txt(onC(cen, 55, 147), "2θ", ORG, 13.5),
      txt(add(T, [-36, -12]), "θ", ACC, 13.5),
      txt(add(T, [0, 25]), "T", DIM, 12.5), txt(add(cen, [15, -7]), "O", ORG, 12.5),
      txt(away(A, cen, 16), "A", ACC, 12.5),
      cap(430, 340, "The tangent ℓ is perpendicular to the radius OT, and triangle OTA is isosceles, so the central angle ∠AOT is 2θ: the tangent–chord angle is half the arc TA.")
    ]);
  })()];

  DIAGRAMS["two-tangents-angle"] = [(() => {
    const cen = [272, 175], R = 90, P = [72, 175];
    const [A, B] = tangentPoints(cen, R, P);
    return wrap(440, 350, [
      circ(cen, R, FNT, 1.5),
      dot(cen, DIM, 3.5), txt(add(cen, [13, 4]), "O", DIM, 12.5),
      dot(P, DIM, 4), txt(add(P, [-17, 4]), "P", DIM, 12.5),
      seg(P, A, ACC, 2), seg(P, B, ACC, 2), dot(A, ACC, 4), dot(B, ACC, 4),
      txt(away(A, cen, 16), "A", ACC, 12.5), txt(away(B, cen, 16), "B", ACC, 12.5),
      seg(cen, A, GLD, 1.6, "4 3"), seg(cen, B, GLD, 1.6, "4 3"),
      rightAngle(A, cen, P, 10, GLD), rightAngle(B, cen, P, 10, GLD),
      angleArc(P, A, B, 30, ACC), angleArc(cen, A, B, 30, GLD),
      txt(add(P, [42, 4]), "∠P", ACC, 12.5), txt(add(cen, [-34, 4]), "∠O", GLD, 12.5),
      cap(440, 350, "∠P = 180° − ∠AOB;  PA = PB,  OA ⊥ PA")
    ]);
  })()];

  DIAGRAMS["common-tangent-lengths"] = [(() => {
    const c1 = [135, 205], r1c = 55, c2 = [315, 165], r2c = 85;
    const u = norm(sub(c2, c1)), d = dist(c1, c2);
    const phi = Math.acos(-(r2c - r1c) / d);
    const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
    let n = rot(u, phi);
    if (n[1] > 0) n = rot(u, -phi);
    const T1 = add(c1, mul(n, r1c)), T2 = add(c2, mul(n, r2c));
    return wrap(430, 330, [
      circ(c1, r1c, FNT, 1.5), circ(c2, r2c, FNT, 1.5),
      dot(c1, DIM, 3), dot(c2, DIM, 3), seg(c1, c2, ORG, 1.6, "5 4"),
      txt(add(mid(c1, c2), [0, 16]), "d", ORG),
      seg(T1, T2, ACC, 2.4), dot(T1, ACC, 3.5), dot(T2, ACC, 3.5),
      seg(c1, T1, GLD, 1.8), seg(c2, T2, PUR, 1.8),
      txt(add(mid(c1, T1), [-12, 0]), "r₁", GLD, 12), txt(add(mid(c2, T2), [14, 0]), "r₂", PUR, 12),
      txt(add(mid(T1, T2), [0, -10]), "t", ACC),
      cap(430, 330, "t² = d² − (r₂ − r₁)²  (external tangent)")
    ]);
  })(), (() => {
    // Internal tangent: crosses between the circles, so the radii add.
    const c1 = [110, 170], r1c = 45, c2 = [330, 170], r2c = 60;
    const u = norm(sub(c2, c1)), d = dist(c1, c2);
    const phi = Math.acos((r1c + r2c) / d);
    const n = rotv(u, -phi);
    const T1 = add(c1, mul(n, r1c)), T2 = sub(c2, mul(n, r2c));
    return wrap(430, 330, [
      circ(c1, r1c, FNT, 1.5), circ(c2, r2c, FNT, 1.5),
      dot(c1, DIM, 3), dot(c2, DIM, 3), seg(c1, c2, ORG, 1.6, "5 4"),
      txt(add(mid(c1, c2), [30, 14]), "d", ORG),
      seg(T1, T2, ACC, 2.4), dot(T1, ACC, 3.5), dot(T2, ACC, 3.5),
      seg(c1, T1, GLD, 1.8), seg(c2, T2, PUR, 1.8),
      txt(add(mid(c1, T1), [-12, -2]), "r₁", GLD, 12), txt(add(mid(c2, T2), [14, 2]), "r₂", PUR, 12),
      txt(add(mid(T1, T2), [-16, -6]), "t", ACC),
      cap(430, 330, "t² = d² − (r₁ + r₂)²  (internal tangent: it crosses the center line, so the radii add)")
    ]);
  })(), (() => {
    // Externally tangent circles: the tangent-length belt is 2√(r₁r₂).
    const r1c = 70, r2c = 30;
    const c1 = [140, 200], c2 = [c1[0] + r1c + r2c, 200];
    const [T1, T2] = extTangent(c1, r1c, c2, r2c);
    const K = [c1[0] + r1c, 200];
    return wrap(430, 330, [
      circ(c1, r1c, FNT, 1.5), circ(c2, r2c, FNT, 1.5),
      dot(c1, DIM, 3), dot(c2, DIM, 3), dot(K, GRN, 4),
      seg(c1, T1, GLD, 1.6), seg(c2, T2, GLD, 1.6),
      txt(add(mid(c1, T1), [-12, 0]), "r₁", GLD, 12), txt(add(mid(c2, T2), [14, 0]), "r₂", GLD, 12),
      seg(T1, T2, ACC, 2.2), dot(T1, ACC, 3.5), dot(T2, ACC, 3.5),
      txt(add(mid(T1, T2), [12, 17]), "2√(r₁r₂)", ACC, 12),
      cap(430, 330, "circles tangent at the green point (d = r₁ + r₂): the external tangent segment collapses to t = 2√(r₁r₂), the workhorse for chains of tangent circles")
    ]);
  })()];

  DIAGRAMS["descartes-circle-theorem"] = [(() => {
    const g = 250;
    return wrap(430, 300, [
      seg([50, g], [390, g], DIM, 2),
      circ([160, g - 60], 60, ACC, 1.8), circ([280, g - 60], 60, ACC, 1.8),
      circ([220, g - 15], 15, GLD, 1.8),
      txt([160, g - 60], "k₁ = 1", ACC, 12), txt([280, g - 60], "k₂ = 1", ACC, 12),
      txt([220, g + 18], "k₄ = 4", GLD, 11), txt([90, g + 18], "k₃ = 0 (line)", DIM, 11.5),
      cap(430, 300, "curvatures kᵢ = 1/rᵢ, line = 0: Descartes gives k₄ = 4, radius ¼")
    ]);
  })()];

  DIAGRAMS["butterfly-theorem"] = [(() => {
    const cen = [210, 160], R = 125, y = 200;
    const half = Math.sqrt(R * R - (y - cen[1]) ** 2);
    const P = [cen[0] - half, y], Q = [cen[0] + half, y], M = [cen[0], y];
    const pick = ang => {
      const dir = [Math.cos(rad(ang)), Math.sin(rad(ang))];
      const [p1, p2] = circleLineInts(cen, R, M, add(M, dir));
      return p1[1] < p2[1] ? [p1, p2] : [p2, p1]; // [upper, lower]
    };
    const [Aa, Bb] = pick(-52), [Cc, Dd] = pick(-122);
    const X = lineInt(Aa, Dd, P, Q), Y = lineInt(Cc, Bb, P, Q);
    return wrap(430, 330, [
      circ(cen, R, FNT, 1.5), seg(P, Q, DIM, 2),
      seg(Aa, Bb, FNT, 1.5), seg(Cc, Dd, FNT, 1.5),
      seg(Aa, Dd, ACC, 1.8), seg(Cc, Bb, GLD, 1.8),
      dot(M, GRN, 4.5), txt(add(M, [0, 18]), "M", GRN),
      dot(X, ACC, 4), dot(Y, GLD, 4),
      txt(add(X, [-4, 18]), "X", ACC), txt(add(Y, [6, 18]), "Y", GLD),
      cap(430, 330, "M the midpoint of PQ ⇒ MX = MY")
    ]);
  })()];

  // ---------- Cyclic & tangential quadrilaterals ----------

  const QCEN = [210, 168], QR = 126;
  const QA = onC(QCEN, QR, -120), QB = onC(QCEN, QR, -20), QC2 = onC(QCEN, QR, 68), QD = onC(QCEN, QR, 172);
  const quadLabels = () =>
    txt(away(QA, QCEN, 15), "A") + txt(away(QB, QCEN, 15), "B") +
    txt(away(QC2, QCEN, 15), "C") + txt(away(QD, QCEN, 15), "D");

  DIAGRAMS["cyclic-opposite-angles"] = [wrap(430, 340, [
    circ(QCEN, QR, FNT, 1.5), poly([QA, QB, QC2, QD], DIM, 2), quadLabels(),
    angleArc(QA, QD, QB, 22, ACC), angleArc(QC2, QB, QD, 22, GLD),
    cap(430, 340, "∠A + ∠C = 180°")
  ]), (() => {
    // The same quadrilateral, one side produced. Supplementary opposite angles says the same
    // thing as "an exterior angle equals the opposite interior angle", because the exterior
    // angle at B is 180° − ∠B and ∠D is 180° − ∠B too. Deliberately the SAME figure as panel 1
    // so the reader sees one fact, not two. AB is the side produced because extending BC sends
    // the ray off the bottom of the canvas.
    const F = add(QB, mul(sub(QB, QA), 0.34));
    return wrap(430, 340, [
      circ(QCEN, QR, FNT, 1.5),
      seg(QB, F, DIM, 1.6, "6 4"),
      poly([QA, QB, QC2, QD], DIM, 2), quadLabels(),
      angleArc(QB, QC2, F, 21, GRN, true),          // exterior angle at B
      angleArc(QD, QC2, QA, 21, GRN, true),         // interior angle at D
      dot(F, DIM, 3.2), txt(add(F, [11, 5]), "E", DIM, 12),
      txt(add(QB, [46, -1]), "exterior", GRN, 11),
      cap(430, 340, "produce AB to E: the exterior angle ∠CBE is 180° − ∠B, and so is ∠D. The ticked angles are equal, which is the supplementary rule said the other way round")
    ]);
  })()];

  DIAGRAMS["concyclicity-tests"] = [(() => {
    // Panel 1: the two angle tests on one circle. C and D sit on the SAME side of AB, which is
    // the condition the equal-angle test needs; the supplementary pair is the same picture read
    // with a vertex on the far side, so both tests share a figure rather than needing two.
    const O = [214, 150], R = 108;
    const A = onC(O, R, 202), B = onC(O, R, 338);
    const C = onC(O, R, 268), D = onC(O, R, 296);   // same side of AB as each other
    const E = onC(O, R, 78);                         // the far side
    return wrap(430, 330, [
      circ(O, R, FNT, 1.6),
      seg(A, B, DIM, 2),
      seg(A, C, ACC, 1.8), seg(B, C, ACC, 1.8),
      seg(A, D, ACC, 1.8), seg(B, D, ACC, 1.8),
      seg(A, E, GLD, 1.6), seg(B, E, GLD, 1.6),
      angleArc(C, A, B, 19, ACC, true), angleArc(D, A, B, 19, ACC, true),
      angleArc(E, A, B, 19, GLD, false),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, ACC, 4), dot(D, ACC, 4), dot(E, GLD, 4),
      txt(add(A, [-15, 4]), "A", DIM, 12.5), txt(add(B, [15, 4]), "B", DIM, 12.5),
      txt(add(C, [-4, 20]), "C", ACC, 12.5), txt(add(D, [8, 19]), "D", ACC, 12.5),
      txt(add(E, [2, -12]), "E", GLD, 12.5),
      cap(430, 330, "C and D are on the same side of AB, so the ticked angles are equal; E is on the far side, so its angle is the supplement. The two angle tests are one picture")
    ]);
  })(), (() => {
    // Panel 2: the metric tests, on ONE labeling. A, B, C, D go round the circle in order, so
    // the same four letters serve both statements: the diagonals AC and BD meet at P, giving
    // PA·PC = PB·PD, and those same diagonals are the ones Ptolemy multiplies. P is solved for
    // rather than placed, since the equal products are the whole claim.
    const O = [214, 152], R = 104;
    const [A, B, C, D] = [175, 250, 320, 50].map(a => onC(O, R, a));
    const P = lineInt(A, C, B, D);
    return wrap(430, 330, [
      circ(O, R, FNT, 1.6),
      poly([A, B, C, D], ACC, 2),
      seg(A, C, GLD, 1.7, "5 4"), seg(B, D, GLD, 1.7, "5 4"),
      dot(P, GLD, 4.5), dot(A, ACC, 4), dot(B, ACC, 4), dot(C, ACC, 4), dot(D, ACC, 4),
      txt(add(P, [10, -6]), "P", GLD, 12.5),
      txt(add(A, [-15, 0]), "A", ACC, 12), txt(add(B, [-9, 16]), "B", ACC, 12),
      txt(add(C, [13, 8]), "C", ACC, 12), txt(add(D, [13, 14]), "D", ACC, 12),
      cap(430, 330, "the diagonals meet at P, so PA·PC = PB·PD tests it from inside, and those same diagonals give Ptolemy: AC·BD = AB·CD + BC·AD")
    ]);
  })()];

  DIAGRAMS["ptolemys-theorem"] = [wrap(430, 340, [
    circ(QCEN, QR, FNT, 1.5),
    seg(QA, QB, GRN, 2.2), seg(QB, QC2, ORG, 2.2), seg(QC2, QD, PUR, 2.2), seg(QD, QA, PNK, 2.2),  // sides a,b,c,d
    seg(QA, QC2, ACC, 1.8), seg(QB, QD, GLD, 1.8),                                                  // diagonals p,q
    quadLabels(),
    txt(add(mid(QA, QB), [8, -8]), "a", GRN, 12), txt(add(mid(QB, QC2), [14, 0]), "b", ORG, 12),
    txt(add(mid(QC2, QD), [0, 16]), "c", PUR, 12), txt(add(mid(QD, QA), [-14, 0]), "d", PNK, 12),
    txt(add(lerp(QA, QC2, 0.3), [12, 4]), "p", ACC, 12.5), txt(add(lerp(QB, QD, 0.3), [0, -8]), "q", GLD, 12.5),
    cap(430, 340, "ac + bd = pq, with the four sides and two diagonals, each colored to match its label")
  ])];

  DIAGRAMS["brahmaguptas-formula"] = [wrap(430, 340, [
    circ(QCEN, QR, FNT, 1.5), poly([QA, QB, QC2, QD], ACC, 2, ACCS), quadLabels(),
    txt(add(mid(QA, QB), [8, -8]), "a", DIM, 12), txt(add(mid(QB, QC2), [14, 0]), "b", DIM, 12),
    txt(add(mid(QC2, QD), [0, 16]), "c", DIM, 12), txt(add(mid(QD, QA), [-14, 0]), "d", DIM, 12),
    cap(430, 340, "A = √((s−a)(s−b)(s−c)(s−d))")
  ])];

  DIAGRAMS["ptolemy-equilateral"] = [(() => {
    const cen = [210, 168], R = 126;
    const a = onC(cen, R, -90), b = onC(cen, R, 150), c = onC(cen, R, 30), P = onC(cen, R, 100);
    return wrap(430, 340, [
      circ(cen, R, FNT, 1.5), poly([a, b, c], DIM, 2),
      txt(away(a, cen, 15), "A"), txt(away(b, cen, 15), "B"), txt(away(c, cen, 15), "C"),
      seg(P, a, GLD, 2.2), seg(P, b, ACC, 1.8), seg(P, c, ACC, 1.8),
      dot(P, GLD, 4.5), txt(away(P, cen, 15), "P", GLD),
      cap(430, 340, "PA = PB + PC")
    ]);
  })()];

  DIAGRAMS["varignons-theorem"] = [(() => {
    const p = [75, 92], q = [345, 58], r = [305, 282], s = [112, 252];
    const m1 = mid(p, q), m2 = mid(q, r), m3 = mid(r, s), m4 = mid(s, p);
    return wrap(430, 330, [
      poly([p, q, r, s], DIM, 2),
      seg(p, r, FNT, 1.4, "5 4"), seg(q, s, FNT, 1.4, "5 4"),
      poly([m1, m2, m3, m4], GLD, 2, GLDS),
      dot(m1, GLD, 3.5), dot(m2, GLD, 3.5), dot(m3, GLD, 3.5), dot(m4, GLD, 3.5),
      txt(add(p, [-12, -6]), "A", DIM, 12.5), txt(add(q, [12, -6]), "B", DIM, 12.5),
      txt(add(r, [14, 10]), "C", DIM, 12.5), txt(add(s, [-14, 10]), "D", DIM, 12.5),
      txt(add(m1, [0, -10]), "M₁", GLD, 11), txt(add(m2, [16, 0]), "M₂", GLD, 11),
      txt(add(m3, [0, 14]), "M₃", GLD, 11), txt(add(m4, [-17, 0]), "M₄", GLD, 11),
      cap(430, 330, "side midpoints M₁M₂M₃M₄ form a parallelogram, with sides parallel to the diagonals (dashed), area half of ABCD")
    ]);
  })()];

  // ---------- Coordinate & grid ----------

  DIAGRAMS["shoelace-formula"] = [(() => {
    const o = [60, 280], sc = 40;
    const map = (x, y) => [o[0] + sc * x, o[1] - sc * y];
    const pts = [[0, 0], [5, 0], [6, 4], [1, 3]].map(v => map(v[0], v[1]));
    const grid = [];
    for (let x = 0; x <= 8; x++) grid.push(seg(map(x, -0.4), map(x, 5.4), "rgba(255,255,255,0.05)", 1));
    for (let y = 0; y <= 5; y++) grid.push(seg(map(-0.4, y), map(8.4, y), "rgba(255,255,255,0.05)", 1));
    return wrap(430, 330, [
      ...grid, poly(pts, ACC, 2, ACCS),
      ...pts.map(p => dot(p, GLD, 4)),
      txt(add(pts[0], [-6, 18]), "(0,0)", GLD, 11.5), txt(add(pts[1], [10, 18]), "(5,0)", GLD, 11.5),
      txt(add(pts[2], [18, -2]), "(6,4)", GLD, 11.5), txt(add(pts[3], [-24, -6]), "(1,3)", GLD, 11.5),
      cap(430, 330, "vertices (xᵢ, yᵢ) in order, cross-multiplied around: here A = ½|Σ(xᵢyᵢ₊₁ − yᵢxᵢ₊₁)| = 17")
    ]);
  })()];

  DIAGRAMS["point-line-distance"] = [(() => {
    const L1 = [50, 262], L2 = [395, 108], P = [150, 88];
    const f = foot(P, L1, L2);
    return wrap(430, 310, [
      seg(L1, L2, DIM, 2), dot(P, GLD, 4.5), txt(add(P, [0, -12]), "(x₀, y₀)", GLD, 12),
      seg(P, f, ACC, 2, "5 4"), rightAngle(f, P, L2, 11, ACC),
      txt(add(mid(P, f), [16, 0]), "d", ACC, 14),
      txt(add(L2, [-30, -10]), "Ax + By + C = 0", DIM, 12)
    ]);
  })()];

  DIAGRAMS["british-flag-theorem"] = [(() => {
    const a = [85, 78], b = [355, 78], c = [355, 262], d = [85, 262], P = [190, 185];
    return wrap(430, 320, [
      poly([a, b, c, d], DIM, 2),
      seg(P, a, ACC, 1.8), seg(P, c, ACC, 1.8), seg(P, b, GLD, 1.8), seg(P, d, GLD, 1.8),
      dot(P, DIM, 4.5), txt(add(P, [0, 20]), "P"),
      txt(away(a, P, 14), "A", ACC), txt(away(c, P, 14), "C", ACC),
      txt(away(b, P, 14), "B", GLD), txt(away(d, P, 14), "D", GLD),
      cap(430, 320, "PA² + PC² = PB² + PD², for P anywhere in the plane or off it")
    ]);
  })(), (() => {
    // The box form, projected from real coordinates: the four space diagonals
    // pair the vertices, and every pair gives the same sum of squares.
    const O = [128, 216], a = 125, b = 155, c = 112;
    const P3 = proj3(O);
    const { pts, edges } = box3(P3, a, b, c);
    const [A, B, C, D, E, F, G, H] = pts;
    const ctr = P3(a / 2, b / 2, c / 2);
    // A is the hidden corner and projects near the middle of the figure, so P
    // is placed well clear of it or the four segments bunch up around one dot.
    const Q = P3(0.30 * a, 0.82 * b, 0.25 * c);
    const L = (p, t, col) => txt(away(p, ctr, 14), t, col, 12);
    return wrap(430, 320, [
      edges.join(""),
      seg(Q, A, ACC, 1.7, "5 4"), seg(Q, G, ACC, 1.7),
      seg(Q, B, GLD, 1.7), seg(Q, H, GLD, 1.7),
      dot(A, ACC, 4), dot(G, ACC, 4), dot(B, GLD, 4), dot(H, GLD, 4),
      dot(C, DIM, 3), dot(D, DIM, 3), dot(E, DIM, 3), dot(F, DIM, 3),
      dot(Q, GRN, 4.5), txt(add(Q, [0, -11]), "P", GRN, 12.5),
      gapLabel(A, [B, D, E, Q], "A", ACC, 12, 14), L(G, "G", ACC), L(B, "B", GLD), L(H, "H", GLD),
      L(C, "C", FNT), L(D, "D", FNT), L(E, "E", FNT), L(F, "F", FNT),
      cap(430, 320, "in a box the same thing happens twice over: PA² + PG² = PB² + PH² = PC² + PE² = PD² + PF², each pair being the ends of a space diagonal")
    ]);
  })()];

  // ---------- Solid geometry ----------

  DIAGRAMS["cone-formulas"] = [(() => {
    const apex = [110, 55], bc = [110, 240], rx = 72, ry = 17;
    const sc = [305, 85], sr = 132, sa1 = 55, sa2 = 125;
    const sp1 = onC(sc, sr, sa1), sp2 = onC(sc, sr, sa2);
    return wrap(440, 320, [
      `<ellipse cx="${bc[0]}" cy="${bc[1]}" rx="${rx}" ry="${ry}" fill="none" stroke="${FNT}" stroke-width="1.5"/>`,
      seg(apex, [bc[0] - rx, bc[1]], DIM, 2), seg(apex, [bc[0] + rx, bc[1]], DIM, 2),
      seg(apex, bc, FNT, 1.4, "4 3"), seg(bc, [bc[0] + rx, bc[1]], GLD, 1.8),
      txt([bc[0] + rx / 2, bc[1] + 16], "r", GLD), txt([98, 150], "h"),
      txt([190, 140], "ℓ", ACC, 14),
      seg(sc, sp1, DIM, 2), seg(sc, sp2, DIM, 2),
      `<path d="M ${pf(sp2)} A ${sr} ${sr} 0 0 0 ${pf(sp1)}" fill="none" stroke="${GLD}" stroke-width="2.5"/>`,
      txt(add(mid(sc, sp2), [-12, -4]), "ℓ", ACC, 13),
      txt(onC(sc, sr + 16, 90), "arc = 2πr", GLD, 12),
      cap(440, 320, "unrolled: a sector of radius ℓ, with lateral area πrℓ")
    ]);
  })()];

  // A can: the side unrolls to a rectangle as wide as the base is around, drawn to the can's own scale.
  DIAGRAMS["prism-surface-area"] = [(() => {
    const r = 30, h = 92, ry = 9, c = [66, 158], top = [c[0], c[1] - h], W = 2 * Math.PI * r, x0 = 176, y0 = top[1];
    const side = [[x0, y0], [x0 + W, y0], [x0 + W, y0 + h], [x0, y0 + h]], d1 = [x0 + W / 2, y0 - r], d2 = [x0 + W / 2, y0 + h + r];
    const ok = Math.abs(W * h + 2 * Math.PI * r * r - 2 * Math.PI * r * (r + h)) < 1e-6 && Math.abs(dist(side[0], side[1]) - 2 * Math.PI * r) < 1e-6;
    return wrap(430, 250, [
      `<ellipse cx="${top[0]}" cy="${top[1]}" rx="${r}" ry="${ry}" fill="${GLDS}" stroke="${GLD}" stroke-width="2"/>`,
      `<path d="M ${c[0] - r} ${c[1]} A ${r} ${ry} 0 0 0 ${c[0] + r} ${c[1]}" fill="none" stroke="${GLD}" stroke-width="2"/>`,
      `<path d="M ${c[0] - r} ${c[1]} A ${r} ${ry} 0 0 1 ${c[0] + r} ${c[1]}" fill="none" stroke="${FNT}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
      seg([c[0] - r, c[1]], [c[0] - r, top[1]], ACC, 2), seg([c[0] + r, c[1]], [c[0] + r, top[1]], ACC, 2),
      txt([c[0] + r + 14, c[1] - h / 2 + 4], "h", ACC), 
      poly(side, ACC, 2, ACCS), circ(d1, r, GLD, 2, GLDS), circ(d2, r, GLD, 2, GLDS),
      seg(d1, add(d1, [r, 0]), GLD, 1.6), txt(add(d1, [r / 2, -6]), "r", GLD), seg(d2, add(d2, [r, 0]), GLD, 1.6), txt(add(d2, [r / 2, -6]), "r", GLD),
      txt([x0 - 13, y0 + h / 2 + 4], "h", ACC), txt([x0 + W / 2, y0 + h / 2 + 5], "2πr × h", ACC, 14),
      cap(430, 250, "A can cut open: two disks of area πr², and the side unrolled to a rectangle whose width is the distance around the base, 2πr." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // The net of a box: the strip of four side faces is P wide, and the bases fold up from it.
  BODY["prism-surface-area"] = { net: (() => {
    const l = 92, w = 54, h = 70, x0 = 64, y0 = 84;
    const R = (x, y, a, b, c, f) => poly([[x, y], [x + a, y], [x + a, y + b], [x, y + b]], c, 2, f);
    const widths = [l, w, l, w], faces = [], xs = [];
    let x = x0;
    widths.forEach(a => { xs.push(x); faces.push([a, h]); x += a; });
    faces.push([l, w], [l, w]);
    const ok = Math.abs(faces.reduce((s, [a, b]) => s + a * b, 0) - 2 * (l * w + w * h + h * l)) < 1e-9 && x - x0 === 2 * (l + w);
    return wrap(430, 250, [
      ...widths.map((a, i) => R(xs[i], y0, a, h, ACC, ACCS)), R(x0, y0 - w, l, w, GLD, GLDS), R(x0, y0 + h, l, w, GLD, GLDS),
      ...widths.map((a, i) => txt([xs[i] + a / 2, y0 + h / 2 + 5], i % 2 ? "wh" : "ℓh", ACC, 14)),
      txt([x0 + l / 2, y0 - w / 2 + 5], "ℓw", GLD, 14), txt([x0 + l / 2, y0 + h + w / 2 + 5], "ℓw", GLD, 14),
      txt([x0 - 14, y0 + h / 2 + 4], "h", DIM), txt([x0 - 14, y0 - w / 2 + 4], "w", DIM), txt([x0 + l / 2, y0 - w - 9], "ℓ", DIM),
      txt([xs[1] + w / 2, y0 - 8], "w", DIM), txt([xs[2] + l / 2, y0 - 8], "ℓ", DIM), txt([xs[3] + w / 2, y0 - 8], "w", DIM),
      cap(430, 250, "A box cut open: the four side faces make one strip, 2ℓ + 2w wide and h high, and the two bases have area ℓw each." + (ok ? "" : " MISMATCH"))
    ]);
  })() };

  DIAGRAMS["frustum-volume"] = [(() => {
    const b = [210, 248], brx = 108, bry = 21, t = [210, 118], trx = 58, try_ = 12;
    return wrap(430, 310, [
      `<ellipse cx="${t[0]}" cy="${t[1]}" rx="${trx}" ry="${try_}" fill="none" stroke="${FNT}" stroke-width="1.5"/>`,
      `<ellipse cx="${b[0]}" cy="${b[1]}" rx="${brx}" ry="${bry}" fill="none" stroke="${FNT}" stroke-width="1.5"/>`,
      seg([t[0] - trx, t[1]], [b[0] - brx, b[1]], DIM, 2),
      seg([t[0] + trx, t[1]], [b[0] + brx, b[1]], DIM, 2),
      seg(t, b, ACC, 1.6, "5 4"), txt([222, 185], "h", ACC),
      txt([194, 112], "A₂", GLD, 12.5), txt([210, 254], "A₁", GLD, 12.5),
      cap(430, 310, "V = ⅓ h (A₁ + A₂ + √(A₁A₂))")
    ]);
  })()];

  // Two arbitrary points in space, with the axis-aligned box they bound. The
  // base leg and the vertical rise are the two Pythagorean steps; the box is
  // projected from real (x, y, z) so it is guaranteed to close.
  DIAGRAMS["distance-3d"] = [(() => {
    const P = proj3([190, 200], 1, AX3), a = 190, b = 140, c = 120;
    const B = box3(P, a, b, c);
    const P1 = B.pts[0], base = B.pts[2], P2 = B.pts[6];
    return wrap(430, 330, [
      ...B.edges,
      seg(P1, base, GLD, 2, "6 4"),
      seg(base, P2, ACC, 1.6, "3 3"),
      seg(P1, P2, ACC, 2.4),
      rightAngle(base, P1, P2, 13),
      dot(P1, DIM, 4.5), dot(P2, DIM, 4.5),
      txt(add(P1, [-16, -8]), "P\u2081", DIM, 13, "end"),
      txt(add(P2, [-2, -10]), "P\u2082", DIM, 13, "start"),
      txt(add(mid(B.pts[0], B.pts[1]), [-12, 14]), "\u0394x", FNT, 12.5),
      txt(add(mid(B.pts[1], B.pts[2]), [16, 12]), "\u0394y", FNT, 12.5),
      txt(add(mid(B.pts[2], B.pts[6]), [18, 4]), "\u0394z", FNT, 12.5),
      txt(add(mid(P1, base), [45, 4]), "\u221a(\u0394x\u00b2+\u0394y\u00b2)", GLD, 11.5),
      txt(add(mid(P1, P2), [-16, -8]), "d", ACC, 14),
      cap(430, 330, "the base leg, then the rise: d\u00b2 = \u0394x\u00b2 + \u0394y\u00b2 + \u0394z\u00b2")
    ]);
  })()];

  DIAGRAMS["space-diagonal"] = [(() => {
    const o = [100, 260], w = 180, hh = 120, dx = 70, dy = 50;
    const f1 = o, f2 = [o[0] + w, o[1]], f3 = [o[0] + w, o[1] - hh], f4 = [o[0], o[1] - hh];
    const b1 = [f1[0] + dx, f1[1] - dy], b2 = [f2[0] + dx, f2[1] - dy],
          b3 = [f3[0] + dx, f3[1] - dy], b4 = [f4[0] + dx, f4[1] - dy];
    return wrap(430, 330, [
      seg(f1, b1, FNT, 1.3, "4 3"), seg(b1, b2, FNT, 1.3, "4 3"), seg(b1, b4, FNT, 1.3, "4 3"),
      poly([f1, f2, f3, f4], DIM, 1.8),
      seg(f2, b2, DIM, 1.8), seg(f3, b3, DIM, 1.8), seg(f4, b4, DIM, 1.8),
      seg(b2, b3, DIM, 1.8), seg(b3, b4, DIM, 1.8),
      seg(f1, b2, GLD, 1.8, "6 4"), seg(f1, b3, ACC, 2.2),
      txt([190, 282], "ℓ"), txt([352, 240], "w"), txt([388, 175], "h"),
      txt([225, 168], "d", ACC, 14),
      cap(430, 330, "d² = ℓ² + w² + h²")
    ]);
  })()];

  DIAGRAMS["de-guas-theorem"] = [(() => {
    const O = [150, 235], X = [330, 262], Y = [62, 292], Z = [150, 72];
    return wrap(430, 330, [
      poly([X, Y, Z], ACC, 1.8, ACCS),
      seg(O, X, DIM, 2), seg(O, Y, DIM, 2), seg(O, Z, DIM, 2),
      dot(O, GLD, 4), txt(add(O, [14, 12]), "O", GLD),
      txt([255, 175], "A₀", ACC, 13),
      txt(centroidOf(O, X, Y), "A₁", FNT, 11.5), txt(centroidOf(O, Y, Z), "A₂", FNT, 11.5), txt(centroidOf(O, X, Z), "A₃", FNT, 11.5),
      cap(430, 330, "right angles at O: hypotenuse-face A₀² = A₁² + A₂² + A₃²")
    ]);
  })()];

  // ---------- Ratios & constants ----------

  DIAGRAMS["equilateral-triangle-facts"] = [(() => {
    const a = [200, 53.5], b = [75, 270], c = [325, 270];
    const G = centroidOf(a, b, c), R = dist(G, a), r = dist(G, foot(G, b, c));
    return wrap(420, 366, [
      circ(G, R, FNT, 1.4), circ(G, r, ACC, 1.6), poly([a, b, c], DIM, 2),
      dot(G, DIM, 3.5),
      seg(G, a, GLD, 1.8, "4 3"), txt(add(mid(G, a), [14, 0]), "R", GLD),
      seg(G, foot(G, b, c), ACC, 1.8), txt(add(mid(G, foot(G, b, c)), [10, 0]), "r", ACC),
      txt(add(mid(b, c), [0, 18]), "s", DIM, 13),
      cap(420, 366, "R = 2r, and h = s√3/2 = R + r, A = s²√3/4")
    ]);
  })()];

  DIAGRAMS["regular-hexagon-area"] = [(() => {
    const cen = [210, 168], v = [0, 1, 2, 3, 4, 5].map(i => onC(cen, 118, 60 * i));
    return wrap(430, 340, [
      poly([cen, v[0], v[1]], "none", 0, ACCS),
      poly(v, DIM, 2),
      ...v.map(p => seg(cen, p, FNT, 1.3)),
      dot(cen, DIM, 3),
      txt(add(mid(v[0], v[1]), [16, 0]), "s", GLD),
      seg(v[0], v[3], GLD, 1.6, "6 4"), txt(add(mid(v[0], v[3]), [24, -8]), "2s", GLD, 12),
      cap(430, 340, "The segments from the center cut the hexagon into six equilateral triangles of side s, so its area is six times √3s²/4, and the long diagonal (dashed) is 2s.")
    ]);
  })(), (() => {
    const O = [230, 175], R = 105;
    const V = [];
    for (let k = 0; k < 6; k++) {
      const a = rad(60 * k - 30);
      V.push([O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]);
    }
    const mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
    return wrap(460, 330, [
      poly(V, DIM, 2),
      seg(V[0], V[3], GLD, 2.6),
      seg(V[1], V[5], ACC, 2.6),
      rightAngle(mid(V[1], V[5]), V[5], V[0], 10, FNT),
      seg(V[0], mid(V[1], V[5]), FNT, 1.2, "4 3"),
      ...V.map(p => dot(p, DIM, 3.5)), dot(O, GLD, 3.5),
      txt(add(mid(V[0], V[3]), [6, -8]), "2s", GLD, 12.5),
      txt(add(mid(V[1], V[5]), [-30, 4]), "s\u221A3", ACC, 12.5),
      txt(add(mid(V[0], V[1]), [12, 2]), "s", DIM, 12),
      cap(460, 330, "only two diagonal lengths: 2s through the center, s\u221A3 skipping one vertex")
    ]);
  })()];

  DIAGRAMS["15-75-90-triangle"] = [(() => {
    const b = [60, 240], c = [360, 240], cen = mid(b, c), R = 150;
    const v = onC(cen, R, -30), f = foot(v, b, c);
    return wrap(430, 300, [
      poly([b, c, v], DIM, 2), rightAngle(v, b, c, 11),
      angleArc(b, c, v, 30, GLD), txt(add(b, [46, -8]), "15°", GLD, 11.5),
      angleArc(c, v, b, 20, ACC), txt(add(c, [-34, -12]), "75°", ACC, 11.5),
      seg(v, f, GRN, 1.8, "4 3"), txt(add(mid(v, f), [16, 0]), "c/4", GRN, 12),
      txt(add(mid(b, c), [0, 20]), "c"),
      cap(430, 300, "the altitude to the hypotenuse is exactly c/4")
    ]);
  })()];

  DIAGRAMS["golden-ratio-pentagon"] = [(() => {
    const cen = [210, 175], v = [0, 1, 2, 3, 4].map(i => onC(cen, 128, -90 + 72 * i));
    const diags = [];
    for (let i = 0; i < 5; i++) diags.push(seg(v[i], v[(i + 2) % 5], FNT, 1.4));
    return wrap(430, 340, [
      poly(v, DIM, 2), ...diags,
      seg(v[0], v[2], GLD, 2.4),
      txt(add(mid(v[0], v[2]), [16, -4]), "φ", GLD, 15),
      txt(add(mid(v[0], v[1]), [14, -6]), "1", DIM, 12.5),
      cap(430, 340, "diagonal / side = φ")
    ]);
  })()];

  DIAGRAMS["inscribed-square"] = [(() => {
    const b = [60, 270], c = [340, 270], apex = [170, 90];
    const x = (dist(b, c) * 180) / (dist(b, c) + 180);
    const yline = 270 - x;
    const L = lineInt(b, apex, [0, yline], [430, yline]);
    const Rr = lineInt(c, apex, [0, yline], [430, yline]);
    return wrap(420, 310, [
      poly([apex, b, c], DIM, 2),
      poly([[L[0], 270], [Rr[0], 270], Rr, L], ACC, 2, ACCS),
      txt([(L[0] + Rr[0]) / 2, 296], "x", ACC), txt(add(mid(b, c), [110, 20]), "a", DIM, 12),
      txt([120, 185], "h", DIM, 12),
      cap(420, 310, "x = ah / (a + h)")
    ]);
  })()];

  // ---------- Methods ----------

  DIAGRAMS["mass-points"] = [(() => {
    const D = lerp(B, C, 1 / 3), E = lerp(A, C, 2 / 5);
    const P = lineInt(A, D, B, E);
    return wrap(430, 330, [
      ABC(), seg(A, D, ACC, 1.8), seg(B, E, ACC, 1.8),
      dot(P, GRN, 4.5), txt(add(P, [12, -8]), "P", GRN),
      dot(D, DIM, 3.2), dot(E, DIM, 3.2),
      massBadge(add(away(A, CEN, 30), [16, 0]), "3"),
      massBadge(add(B, [-34, 2]), "4"),
      massBadge(add(C, [34, 2]), "2"),
      massBadge(add(D, [0, 24]), "6"),
      cap(430, 330, "BD:DC = 1:2, AE:EC = 2:3  ⇒  AP:PD = 6:3 = 2:1")
    ]);
  })(), (() => {
    // Same triangle, same masses as panel 1, because the point is a comparison. One mass
    // assignment ALWAYS yields three concurrent cevians -- that is Ceva -- so the third cevian
    // is not free: masses 3, 4, 2 force AF:FB = m_B:m_A = 4:3, and it is the only cevian from C
    // that reaches P. The contrast cevian is 1:2 rather than the median: the median is the more
    // natural wrong guess but misses P by only 15px, which reads as a drawing error instead of
    // a fact. At 1:2 the miss is 53px and unmistakable.
    const D = lerp(B, C, 1 / 3), E = lerp(A, C, 2 / 5);
    const P = lineInt(A, D, B, E);
    const Fc = lerp(A, B, 4 / 7);          // AF:FB = 4:3 -- concurrent
    const Fm = lerp(A, B, 1 / 3);          // AF:FB = 1:2 -- any other ratio misses P
    const X = lineInt(C, Fm, A, D);        // where the median actually crosses AD
    return wrap(430, 330, [
      ABC(),
      seg(A, D, ACC, 1.8), seg(B, E, ACC, 1.8),
      seg(C, Fc, GRN, 1.8),
      seg(C, Fm, PNK, 1.7, "5 4"),
      dot(P, GRN, 5), dot(X, PNK, 4),
      dot(Fc, GRN, 3.2), dot(Fm, PNK, 3.2),
      txt(add(P, [13, -7]), "P", GRN, 12.5),
      // The two feet are only 20px apart on AB, so the ratio labels are thrown to opposite
      // sides of it rather than stacked, which is what the collision checker caught.
      txt(add(Fc, [-17, -6]), "4:3", GRN, 11.5),
      txt(add(Fm, [18, 10]), "1:2", PNK, 11.5),
      massBadge(add(away(A, CEN, 30), [16, 0]), "3"),
      massBadge(add(B, [-34, 2]), "4"),
      massBadge(add(C, [34, 2]), "2"),
      cap(430, 330, "the masses force the third cevian: only AF:FB = m<sub>B</sub>:m<sub>A</sub> = 4:3 (green) reaches P. Any other ratio (pink) misses, which is exactly Ceva's condition")
    ]);
  })()];

  DIAGRAMS["rotation-trick"] = [(() => {
    const k = 85, ox = 70, oy = 320, s = Math.sqrt(5 + 2 * Math.SQRT2);
    const m = (u, v) => [ox + k * u, oy - k * v];
    const a = m(0, 0), b = m(s, 0), c = m(s, s), d = m(0, s);
    const Pm = [(1 + Math.SQRT2) / s, Math.SQRT2 / s];
    const p = m(Pm[0], Pm[1]);
    const pr = m(s + Pm[1], s - Pm[0]); // rotate P by -90° about B (A→C)
    return wrap(440, 360, [
      poly([a, b, c, d], DIM, 2),
      txt(add(a, [-12, 14]), "A"), txt(add(b, [10, 14]), "B"), txt(add(c, [12, -6]), "C"), txt(add(d, [-12, -6]), "D"),
      dot(p, GLD, 4.5), txt(add(p, [-4, -10]), "P", GLD),
      dot(pr, GRN, 4.5), txt(add(pr, [14, 0]), "P′", GRN),
      seg(p, a, ACC, 1.8), seg(p, b, ACC, 1.8), seg(p, c, ACC, 1.8),
      seg(b, pr, GRN, 1.6, "5 3"), seg(p, pr, GRN, 1.6, "5 3"), seg(pr, c, GRN, 1.6, "5 3"),
      txt(add(mid(p, a), [-10, 6]), "1", ACC, 12), txt(add(mid(p, b), [0, 14]), "2", ACC, 12),
      txt(add(mid(p, c), [-10, -6]), "3", ACC, 12),
      cap(440, 360, "rotate 90° about B (A→C): P′C = PA, and △PBP′ is an isosceles right triangle")
    ]);
  })()];

  DIAGRAMS["spiral-similarity"] = [(() => {
    // Built P-first: A, C on one line through P and B, D on another, then the
    // center X is the second intersection of circles (PAB) and (PCD).
    const P = [320, 110], Aa = [90, 255], Bb = [180, 295];
    const Cc = add(P, mul(sub(Aa, P), 0.45)), Dd = add(P, mul(sub(Bb, P), 0.5));
    const O1 = circumcenterOf(P, Aa, Bb), O2 = circumcenterOf(P, Cc, Dd);
    const F = foot(P, O1, O2), X = sub(mul(F, 2), P);
    return wrap(430, 330, [
      circ(O1, dist(O1, P), FNT, 1.2, "none", "5 4"), circ(O2, dist(O2, P), FNT, 1.2, "none", "5 4"),
      seg(Aa, P, FNT, 1.2), seg(Bb, P, FNT, 1.2),
      seg(X, Aa, FNT, 1.3, "3 4"), seg(X, Cc, FNT, 1.3, "3 4"),
      seg(Aa, Bb, ACC, 2.5), seg(Cc, Dd, GLD, 2.5),
      dot(Aa, ACC, 4), dot(Bb, ACC, 4), dot(Cc, GLD, 4), dot(Dd, GLD, 4),
      txt(add(Aa, [-13, 4]), "A", ACC, 12.5), txt(add(Bb, [0, 17]), "B", ACC, 12.5),
      txt(add(Cc, [-13, -4]), "C", GLD, 12.5), txt(add(Dd, [-4, 17]), "D", GLD, 12.5),
      dot(P, "var(--text)", 4.5), txt(add(P, [4, -10]), "P", "var(--text)", 12.5),
      dot(X, GRN, 5), txt(add(X, [14, 8]), "X", GRN, 13),
      angleArc(X, Aa, Cc, 24, GRN),
      cap(430, 330, "the spiral similarity at X rotates and scales AB onto CD (A→C, B→D); with P = AC ∩ BD, the center X is the second intersection of circles (PAB) and (PCD)")
    ]);
  })()];

  // ---------- Remaining coverage ----------

  DIAGRAMS["triangle-inequality"] = [(() => {
    // Left: B to C directly (gold) against the detour through A (blue). Right: A on BC, the flat triangle.
    const B1 = [30, 230], C1 = [210, 230], A1 = [140, 70];
    const B2 = [250, 230], C2 = [405, 230], A2 = [340, 230];
    const direct = dist(B1, C1), detour = dist(B1, A1) + dist(A1, C1);
    const ok = direct < detour && Math.abs(dist(B2, A2) + dist(A2, C2) - dist(B2, C2)) < 1e-9;
    return wrap(430, 300, [
      seg(B1, A1, ACC, 2.4), seg(A1, C1, ACC, 2.4), seg(B1, C1, GLD, 3),
      seg(B2, C2, GLD, 3), seg([B2[0], B2[1] - 8], [A2[0], A2[1] - 8], ACC, 2.4), seg([A2[0], A2[1] - 8], [C2[0], C2[1] - 8], ACC, 2.4),
      ...[B1, C1, A1, B2, C2, A2].map(p => dot(p, DIM, 3.8)),
      txt(add(B1, [-6, 18]), "B", DIM, 13), txt(add(C1, [6, 18]), "C", DIM, 13), txt(add(A1, [0, -10]), "A", DIM, 13),
      txt(add(B2, [-6, 18]), "B", DIM, 13), txt(add(C2, [6, 18]), "C", DIM, 13), txt(add(A2, [0, 20]), "A", DIM, 13),
      txt(add(mid(B1, A1), [-14, -2]), "c", ACC, 13), txt(add(mid(A1, C1), [14, -2]), "b", ACC, 13), txt(add(mid(B1, C1), [0, 18]), "a", GLD, 13),
      txt([115, 268], "a < b + c", DIM, 13), txt([330, 268], "a = b + c", DIM, 13),
      cap(430, 300, "Going from B to C through A (blue) is never shorter than going straight (gold), so a < b + c. When A lies on segment BC the triangle is flat and the two routes tie." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["triangle-area-standard"] = [(() => {
    const f = foot(A, B, C);
    return wrap(430, 320, [
      ABC(), seg(A, f, ACC, 2, "5 4"), rightAngle(f, C, A, 10, ACC),
      txt(add(mid(A, f), [12, 0]), "h", ACC), txt(add(mid(B, C), [0, 20]), "b", GLD),
      cap(430, 320, "A = ½ b h")
    ]);
  })()];

  DIAGRAMS["herons-formula"] = [(() => {
    const b = [70, 275], c = [350, 275], a = [170, 35];
    return wrap(420, 320, [
      poly([a, b, c], DIM, 2),
      txt(add(mid(a, b), [-24, -2]), "c = 13", ACC, 12.5), txt(add(mid(a, c), [28, -2]), "b = 15", ACC, 12.5),
      txt(add(mid(b, c), [0, 18]), "a = 14", ACC, 12.5),
      cap(420, 320, "s = (a + b + c)/2 = 21 ⇒ A = √(21·8·7·6) = 84")
    ]);
  })()];

  // A triangle with sides a (along the base) and b around a 60 degree angle at Q. Cutting off the
  // equilateral triangle QSR of side b leaves SPR, with sides a - b and b around 120 degrees at S
  // and the same third side c. Both panels check |PR| against c.
  DIAGRAMS["law-of-cosines-special-triangles"] = [[8, 5, 7, "7"], [3, 1, Math.sqrt(7), "√7"]].map(([a, b, c, cl]) => {
    const k = a === 8 ? 40 : 110, Q = [48, 226];
    const P = add(Q, [a * k, 0]), S = add(Q, [b * k, 0]), R = add(Q, [b * k / 2, -b * k * Math.sqrt(3) / 2]);
    const bad = Math.abs(Math.hypot(P[0] - R[0], P[1] - R[1]) - c * k) > 1e-6;
    const n = x => (Number.isInteger(x) ? String(x) : x.toFixed(2));
    return wrap(430, 270, [
      poly([Q, S, R], FNT, 1.4, "rgba(150,150,150,0.10)"),
      poly([S, P, R], ACC, 2, ACCS),
      poly([Q, P, R], DIM, 2.2),
      angleArc(Q, P, R, 24, GLD), angleArc(S, P, R, 20, ACC),
      txt(add(Q, [38, -9]), "60°", GLD, 12.5, "start"), txt(add(S, [26, -10]), "120°", ACC, 12.5, "start"),
      txt(add(mid(Q, S), [0, 20]), n(b), DIM, 13.5), txt(add(mid(S, P), [0, 20]), n(a - b), ACC, 13.5),
      txt(add(mid(Q, R), [-10, -2]), n(b), DIM, 13.5, "end"), txt(add(mid(S, R), [-8, 8]), n(b), ACC, 13, "end"),
      txt(add(mid(R, P), [10, -6]), cl, ACC, 14, "start"),
      txt(add(Q, [-8, 5]), "Q", DIM, 12.5, "end"), txt(add(P, [8, 5]), "P", DIM, 12.5, "start"),
      txt(add(R, [0, -10]), "R", DIM, 12.5), txt(add(S, [0, 19]), "S", DIM, 12.5),
      cap(430, 270, (a === 8
        ? "The 5-7-8 triangle has a 60° angle between the sides 5 and 8. Cutting off an equilateral triangle of side 5 (gray) leaves the 3-5-7 triangle, with a 120° angle between 3 and 5 and the same third side, 7."
        : "The same cut on the 1-3-√7 triangle, with 60° between 1 and 3, leaves the 1-2-√7 triangle, with 120° between 1 and 2.") + (bad ? " MISMATCH" : ""))
    ]);
  });

  DIAGRAMS["law-cosines-60-120"] = [(() => {
    const v = [150, 240], w = [270, 240], u = [50, 66.8];
    return wrap(420, 300, [
      seg(v, w, GRN, 2.4), seg(v, u, ORG, 2.4), seg(w, u, ACC, 2.4),
      angleArc(v, w, u, 24, GLD), txt(add(v, [2, -40]), "C = 120°", GLD, 11.5),
      txt(add(mid(v, w), [0, 18]), "a = 3", GRN), txt(add(mid(v, u), [-24, 0]), "b = 5", ORG),
      txt(add(mid(w, u), [28, 0]), "c = 7", ACC, 13),
      cap(420, 300, "c² = a² + b² + ab at 120°: 49 = 9 + 25 + 15, the (3, 5, 7) triangle")
    ]);
  })(), (() => {
    // The 60° companion: c² = a² + b² − ab, with the (5, 8, 7) triangle.
    const sc = 28;
    const v = [110, 250], w = [v[0] + 8 * sc, 250];
    const u = [v[0] + 5 * sc * Math.cos(rad(-60)), 250 + 5 * sc * Math.sin(rad(-60))];
    return wrap(420, 300, [
      seg(v, w, GRN, 2.4), seg(v, u, ORG, 2.4), seg(w, u, ACC, 2.4),
      angleArc(v, w, u, 26, GLD), txt(add(v, [42, -14]), "C = 60°", GLD, 11.5),
      txt(add(mid(v, w), [0, 18]), "a = 8", GRN), txt(add(mid(v, u), [-28, 0]), "b = 5", ORG),
      txt(add(mid(w, u), [30, 0]), "c = 7", ACC, 13),
      cap(420, 300, "c² = a² + b² − ab at 60°: 49 = 64 + 25 − 40, the (5, 8, 7) triangle")
    ]);
  })()];

  DIAGRAMS["brocard-angle"] = [(() => {
    const a = dist(B, C), b = dist(C, A), c = dist(A, B);
    const area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2;
    const w = Math.atan(4 * area / (a * a + b * b + c * c));
    const ray = (P, Q, sgn) => add(P, rotv(mul(norm(sub(Q, P)), 600), sgn * w));
    let Om = lineInt(A, ray(A, B, 1), B, ray(B, C, 1));
    if (!insideTri(Om, A, B, C)) Om = lineInt(A, ray(A, B, -1), B, ray(B, C, -1));
    const wlab = (P, Q) => txt(add(P, mul(norm(add(norm(sub(Q, P)), norm(sub(Om, P)))), 40)), "ω", GRN, 12);
    return wrap(430, 330, [
      ABC(), seg(A, Om, ACC, 1.8), seg(B, Om, ACC, 1.8), seg(C, Om, ACC, 1.8),
      dot(Om, GLD, 4.5), txt(add(Om, [14, -6]), "Ω", GLD),
      angleArc(A, B, Om, 24, GRN), angleArc(B, C, Om, 24, GRN), angleArc(C, A, Om, 24, GRN),
      wlab(A, B), wlab(B, C), wlab(C, A),
      cap(430, 330, "∠ΩAB = ∠ΩBC = ∠ΩCA = ω")
    ]);
  })()];

  DIAGRAMS["caseys-theorem"] = [(() => {
    const cen = [215, 168], R = 130;
    const angs = [-95, -5, 85, 185], rads = [24, 20, 26, 22];
    const cs = angs.map((ang, i) => onC(cen, R - rads[i], ang));
    const t = (i, j) => extTangent(cs[i], rads[i], cs[j], rads[j]);
    const [p12a, p12b] = t(0, 1), [p23a, p23b] = t(1, 2), [p34a, p34b] = t(2, 3), [p14a, p14b] = t(0, 3);
    const [p13a, p13b] = t(0, 2), [p24a, p24b] = t(1, 3);
    return wrap(440, 340, [
      circ(cen, R, FNT, 1.5),
      ...cs.map((cc, i) => circ(cc, rads[i], DIM, 1.6)),
      seg(p12a, p12b, ACC, 1.7), seg(p23a, p23b, ACC, 1.7), seg(p34a, p34b, ACC, 1.7), seg(p14a, p14b, ACC, 1.7),
      seg(p13a, p13b, GLD, 1.6, "5 4"), seg(p24a, p24b, GLD, 1.6, "5 4"),
      ...cs.map((cc, i) => txt(add(cc, [0, 4]), String(i + 1), DIM, 11.5)),
      txt(add(mid(p12a, p12b), [14, -4]), "t₁₂", ACC, 11), txt(add(mid(p23a, p23b), [14, 4]), "t₂₃", ACC, 11),
      txt(add(mid(p34a, p34b), [-14, 6]), "t₃₄", ACC, 11), txt(add(mid(p14a, p14b), [-14, -4]), "t₁₄", ACC, 11),
      txt(add(mid(p13a, p13b), [16, 0]), "t₁₃", GLD, 11), txt(add(mid(p24a, p24b), [0, -8]), "t₂₄", GLD, 11),
      cap(440, 340, "tᵢⱼ = external tangent length between circles i, j: t₁₂t₃₄ + t₁₄t₂₃ = t₁₃t₂₄, Ptolemy with circles for vertices")
    ]);
  })()];

  DIAGRAMS["ptolemys-inequality"] = [(() => {
    const O = [215, 165], R = 125;
    const a = onC(O, R, -140), b = onC(O, R, -40), c = onC(O, R, 60);
    const d = onC(O, R * 0.62, 165);
    return wrap(440, 340, [
      circ(O, R, FNT, 1.4, "none", "6 5"), poly([a, b, c, d], DIM, 2),
      seg(a, c, ACC, 1.7, "5 4"), seg(b, d, GLD, 1.7, "5 4"),
      txt(away(a, O, 15), "A"), txt(away(b, O, 15), "B"), txt(away(c, O, 15), "C"),
      txt(add(d, [-17, 6]), "D", GLD),
      cap(440, 340, "D off the circle ⇒ AB·CD + BC·DA > AC·BD (strict)")
    ]);
  })()];

  DIAGRAMS["bretschneiders-formula"] = [(() => {
    const p = [80, 95], q = [335, 65], r = [305, 275], s = [105, 245];
    return wrap(420, 310, [
      poly([p, q, r, s], DIM, 2),
      angleArc(p, s, q, 24, GLD), angleArc(r, q, s, 24, GLD),
      txt(add(p, [22, 22]), "A", GLD), txt(add(r, [-22, -16]), "C", GLD),
      txt(add(mid(p, q), [0, -8]), "a", DIM, 12), txt(add(mid(q, r), [14, 0]), "b", DIM, 12),
      txt(add(mid(r, s), [0, 16]), "c", DIM, 12), txt(add(mid(s, p), [-14, 0]), "d", DIM, 12),
      cap(420, 310, "sides a, b, c, d with opposite angles A, C: the cos²((A+C)/2) term corrects Brahmagupta")
    ]);
  })()];

  DIAGRAMS["euler-quadrilateral"] = [(() => {
    const p = [80, 95], q = [335, 65], r = [305, 275], s = [105, 245];
    const m1 = mid(p, r), m2 = mid(q, s);
    return wrap(420, 310, [
      poly([p, q, r, s], DIM, 2),
      seg(p, r, GLD, 1.4, "5 4"), seg(q, s, GLD, 1.4, "5 4"),
      txt(add(mid(p, q), [0, -8]), "a", DIM, 12), txt(add(mid(q, r), [14, 0]), "b", DIM, 12),
      txt(add(mid(r, s), [0, 16]), "c", DIM, 12), txt(add(mid(s, p), [-14, 0]), "d", DIM, 12),
      txt(add(lerp(p, r, 0.3), [12, 0]), "p", GLD, 12), txt(add(lerp(q, s, 0.26), [-2, -9]), "q", GLD, 12),
      dot(m1, GLD, 4), dot(m2, GLD, 4), seg(m1, m2, ACC, 2.2),
      txt(add(mid(m1, m2), [0, -10]), "m", ACC),
      cap(420, 310, "m joins the midpoints of the diagonals: a² + b² + c² + d² = p² + q² + 4m²")
    ]);
  })()];

  DIAGRAMS["distance-midpoint"] = [(() => {
    const o = [60, 280], sc = 40;
    const map = (x, y) => [o[0] + sc * x, o[1] - sc * y];
    const p1 = map(1, 1), p2 = map(6, 4), corner = map(6, 1), M = mid(p1, p2);
    const grid = [];
    for (let x = 0; x <= 8; x++) grid.push(seg(map(x, -0.4), map(x, 5.4), "rgba(255,255,255,0.05)", 1));
    for (let y = 0; y <= 5; y++) grid.push(seg(map(-0.4, y), map(8.4, y), "rgba(255,255,255,0.05)", 1));
    return wrap(430, 330, [
      ...grid,
      seg(p1, corner, GLD, 1.7, "5 4"), seg(corner, p2, GLD, 1.7, "5 4"),
      seg(p1, p2, ACC, 2.2), dot(p1, DIM, 4), dot(p2, DIM, 4), dot(M, GRN, 4.5),
      txt(add(p1, [-16, 27]), "(x₁, y₁)", DIM, 11.5), txt(add(p2, [18, -10]), "(x₂, y₂)", DIM, 11.5),
      txt(add(mid(p1, corner), [0, 18]), "Δx", GLD, 12), txt(add(mid(corner, p2), [20, 0]), "Δy", GLD, 12),
      txt(add(mid(p1, M), [-8, -10]), "d", ACC), txt(add(M, [4, -12]), "M", GRN),
      cap(430, 330, "d = √(Δx² + Δy²);  M averages the endpoints")
    ]);
  })()];

  DIAGRAMS["circle-equation"] = [(() => {
    const cen = [215, 165], r = 95, p = onC(cen, r, -35);
    return wrap(430, 320, [
      circ(cen, r, ACC, 2), dot(cen, GLD, 4), txt(add(cen, [-2, 20]), "(h, k)", GLD, 12),
      seg(cen, p, GLD, 1.8, "4 3"), txt(add(mid(cen, p), [0, -8]), "r", GLD),
      dot(p, DIM, 4), txt(add(p, [30, -4]), "(x, y)", DIM, 12),
      cap(430, 320, "(x − h)² + (y − k)² = r²")
    ]);
  })()];

  DIAGRAMS["rotation-90"] = [(() => {
    const O = [210, 235], P = [345, 185];
    const v = sub(P, O), Pr = add(O, [v[1], -v[0]]);
    return wrap(430, 330, [
      seg(O, P, ACC, 2), seg(O, Pr, GLD, 2),
      dot(O, DIM, 4), dot(P, ACC, 4.5), dot(Pr, GLD, 4.5),
      txt(add(O, [0, 20]), "O"), txt(add(P, [22, 4]), "(x, y)", ACC, 12),
      txt(add(Pr, [0, -12]), "(−y, x)", GLD, 12),
      angleArc(O, P, Pr, 46, GRN), rightAngle(O, P, Pr, 14, GRN),
      cap(430, 330, "90° counterclockwise about the origin")
    ]);
  })()];

  DIAGRAMS["eulers-polyhedron-formula"] = [(() => {
    const o = [110, 255], w = 160, hh = 110, dx = 65, dy = 45;
    const f = [o, [o[0] + w, o[1]], [o[0] + w, o[1] - hh], [o[0], o[1] - hh]];
    const bk = f.map(p => [p[0] + dx, p[1] - dy]);
    return wrap(430, 330, [
      seg(f[0], bk[0], FNT, 1.3, "4 3"), seg(bk[0], bk[1], FNT, 1.3, "4 3"), seg(bk[0], bk[3], FNT, 1.3, "4 3"),
      poly(f, DIM, 1.8),
      seg(f[1], bk[1], DIM, 1.8), seg(f[2], bk[2], DIM, 1.8), seg(f[3], bk[3], DIM, 1.8),
      seg(bk[1], bk[2], DIM, 1.8), seg(bk[2], bk[3], DIM, 1.8),
      ...f.map(p => dot(p, GLD, 4)), ...bk.map(p => dot(p, GLD, 4)),
      txt([365, 90], "V = 8", GLD, 12.5, "start"), txt([365, 112], "E = 12", DIM, 12.5, "start"), txt([365, 134], "F = 6", ACC, 12.5, "start"),
      cap(430, 330, "cube: V − E + F = 8 − 12 + 6 = 2 (gold dots = vertices)")
    ]);
  })()];

  DIAGRAMS["prism-pyramid-volumes"] = [(() => {
    const cyl = [120, 0], ct = 105, cb = 250, crx = 55, cry = 13;
    return wrap(430, 320, [
      `<ellipse cx="120" cy="${ct}" rx="${crx}" ry="${cry}" fill="none" stroke="${DIM}" stroke-width="1.6"/>`,
      `<ellipse cx="120" cy="${cb}" rx="${crx}" ry="${cry}" fill="none" stroke="${FNT}" stroke-width="1.4"/>`,
      seg([120 - crx, ct], [120 - crx, cb], DIM, 1.8), seg([120 + crx, ct], [120 + crx, cb], DIM, 1.8),
      `<ellipse cx="300" cy="${cb}" rx="62" ry="14" fill="none" stroke="${FNT}" stroke-width="1.4"/>`,
      seg([300 - 62, cb], [300, ct], DIM, 1.8), seg([300 + 62, cb], [300, ct], DIM, 1.8),
      seg([300, ct], [300, cb], ACC, 1.5, "4 3"), txt([312, 180], "h", ACC),
      seg([120, ct], [120, cb], ACC, 1.5, "4 3"), txt([132, 180], "h", ACC),
      txt([120, 285], "V = Bh", DIM, 12.5), txt([300, 285], "V = ⅓Bh", DIM, 12.5),
      cap(430, 320, "same base and height: the pointed solid holds a third")
    ]);
  })()];

  DIAGRAMS["sphere-formulas"] = [(() => {
    const cen = [210, 160], r = 112;
    return wrap(420, 320, [
      circ(cen, r, DIM, 2),
      `<ellipse cx="${cen[0]}" cy="${cen[1]}" rx="${r}" ry="26" fill="none" stroke="${FNT}" stroke-width="1.3" stroke-dasharray="5 4"/>`,
      dot(cen, DIM, 3.5), seg(cen, onC(cen, r, -30), GLD, 1.8, "4 3"),
      txt(add(mid(cen, onC(cen, r, -30)), [0, -8]), "r", GLD),
      seg([cen[0] - 93, cen[1] - 62], [cen[0] + 93, cen[1] - 62], ACC, 1.6),
      seg([cen[0], cen[1] - r], [cen[0], cen[1] - 62], ACC, 1.4, "3 3"),
      txt([cen[0] + 10, cen[1] - 78], "h", ACC, 12),
      cap(420, 320, "SA = 4πr², V = 4/3 πr³; the plane at depth h cuts off a cap of volume πh²(3r − h)/3")
    ]);
  })()];

  DIAGRAMS["cross-product-area"] = [(() => {
    const O = [95, 250], u = [200, -35], v = [70, -130];
    const U = add(O, u), V2 = add(O, v), W = add(U, v);
    return wrap(430, 320, [
      poly([O, U, W, V2], "none", 0, ACCS),
      seg(O, V2, GLD, 2.2), seg(O, U, ACC, 2.2),
      seg(U, W, FNT, 1.5, "4 3"), seg(V2, W, FNT, 1.5, "4 3"),
      seg(O, W, FNT, 1.3, "3 4"),
      dot(O, DIM, 4), dot(U, ACC, 4), dot(V2, GLD, 4),
      txt(add(mid(O, U), [0, 16]), "u", ACC, 13.5), txt(add(mid(O, V2), [-14, 0]), "v", GLD, 13.5),
      cap(430, 320, "parallelogram = |u × v|;  triangle = ½ |u × v|")
    ]);
  })()];

  DIAGRAMS["regular-tetrahedron"] = [(() => {
    const b1 = [100, 262], b2 = [330, 262], b3 = [252, 205], apex = [215, 62];
    const gb = [(b1[0] + b2[0] + b3[0]) / 3, (b1[1] + b2[1] + b3[1]) / 3];
    return wrap(430, 320, [
      seg(b1, b3, FNT, 1.4, "5 4"), seg(b2, b3, FNT, 1.4, "5 4"),
      seg(b1, b2, DIM, 2), seg(apex, b1, DIM, 2), seg(apex, b2, DIM, 2), seg(apex, b3, DIM, 1.7),
      seg(apex, gb, ACC, 1.5, "4 3"), dot(gb, ACC, 3),
      txt(add(mid(apex, gb), [14, 0]), "h", ACC), txt(add(mid(b1, b2), [0, 18]), "s", GLD),
      cap(430, 320, "h = s√6/3,  V = s³√2/12")
    ]);
  })()];

  DIAGRAMS["cayley-menger"] = [(() => {
    // A scalene tetrahedron with all six edges labeled.
    const A = [80, 272], B = [340, 250], C = [258, 198], D = [160, 60];
    return wrap(430, 320, [
      seg(A, C, FNT, 1.4, "5 4"),                       // back edge (hidden)
      poly([A, B, D], DIM, 2),                          // front face
      seg(B, C, DIM, 1.9), seg(D, C, DIM, 1.9),         // remaining edges to back vertex
      dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(C, DIM, 3.5), dot(D, DIM, 3.5),
      txt(add(mid(A, B), [0, 17]), "a", GLD),
      txt(add(mid(A, D), [-13, 0]), "b", GLD),
      txt(add(mid(B, D), [13, -2]), "c", GLD),
      txt(add(mid(D, C), [11, 2]), "d", ACC),
      txt(add(mid(B, C), [-5, -7]), "e", ACC),
      txt(add(mid(A, C), [-8, -4]), "f", ACC),
      cap(430, 320, "volume from all six edge lengths: the 3D Heron's formula")
    ]);
  })()];

  DIAGRAMS["isosceles-tetrahedron"] = [(() => {
    // Tetrahedron inscribed in a box as the six face diagonals.
    const o = [98, 256], w = 172, hh = 116, dx = 64, dy = 48;
    const f1 = o, f2 = [o[0] + w, o[1]], f3 = [o[0] + w, o[1] - hh], f4 = [o[0], o[1] - hh];
    const b1 = add(f1, [dx, -dy]), b2 = add(f2, [dx, -dy]),
          b3 = add(f3, [dx, -dy]), b4 = add(f4, [dx, -dy]);
    const T = [f1, f3, b2, b4];   // alternating box vertices → the tetrahedron
    const boxEdge = (p, q) => seg(p, q, FNT, 1.2, "3 4");
    const tet = (p, q, col) => seg(p, q, col, 2.1);
    return wrap(440, 320, [
      // box scaffold (faint dashed)
      boxEdge(f1, f2), boxEdge(f2, f3), boxEdge(f3, f4), boxEdge(f4, f1),
      boxEdge(b1, b2), boxEdge(b2, b3), boxEdge(b3, b4), boxEdge(b4, b1),
      boxEdge(f1, b1), boxEdge(f2, b2), boxEdge(f3, b3), boxEdge(f4, b4),
      // the six tetrahedron edges (each a face diagonal)
      tet(T[0], T[1], GLD), tet(T[0], T[2], GLD), tet(T[0], T[3], GLD),
      tet(T[1], T[2], ACC), tet(T[1], T[3], ACC), tet(T[2], T[3], ACC),
      dot(T[0], DIM, 3.5), dot(T[1], DIM, 3.5), dot(T[2], DIM, 3.5), dot(T[3], DIM, 3.5),
      txt(add(mid(f1, f2), [0, 16]), "p", FNT, 12),
      txt(add(mid(f2, b2), [16, 4]), "q", FNT, 12),
      txt(add(mid(f2, f3), [16, 0]), "r", FNT, 12),
      cap(440, 320, "opposite edges equal ⇒ fits a box as face diagonals; V = pqr⁄3")
    ]);
  })()];

  DIAGRAMS["tetrahedron-centroid"] = [(() => {
    const A = [80, 272], B = [340, 258], C = [252, 200], D = [178, 60];
    const G = mul(add(add(A, B), add(C, D)), 1 / 4);
    const MD = mul(add(add(A, B), C), 1 / 3);   // centroid of face ABC (opposite D)
    return wrap(430, 322, [
      seg(A, C, FNT, 1.4, "5 4"),
      poly([A, B, D], DIM, 1.9), seg(B, C, DIM, 1.8), seg(D, C, DIM, 1.6),
      // three bimedians (midpoints of opposite edges) meeting at G
      seg(mid(A, B), mid(C, D), ACC, 1.7), seg(mid(A, C), mid(B, D), ACC, 1.7),
      seg(mid(A, D), mid(B, C), ACC, 1.7),
      // one median D → face centroid, split 3:1 at G
      seg(D, MD, GLD, 1.6, "4 3"), dot(MD, GLD, 3),
      dot(G, ACC, 4.5), txt(add(G, [13, 4]), "G", ACC, 13),
      txt(add(mid(D, G), [12, 0]), "3", GLD, 12), txt(add(mid(G, MD), [11, 2]), "1", GLD, 12),
      cap(430, 322, "medians concur at G, split 3 : 1; bimedians bisect there")
    ]);
  })()];

  // ---------- Entries from the 2023-2025 contest sweep ----------

  // The ellipse through the minimizing point is the smallest one that reaches the line, so it
  // touches. Drawn with the reflection construction beside it, since they are the same fact.
  DIAGRAMS["ellipse-tangent-line"] = [(() => {
    // The reflection lands at 2*yAx - F1.y, so the line cannot sit low in the frame or the
    // reflected focus drops off the bottom edge: at yAx = 268 with F1.y = 168 it was at 368
    // on a 330-tall canvas, taking its dot and label with it. 244/172 puts it at 316.
    const yAx = 244, F1 = [132, 172], F2 = [318, 120];
    const F1r = [F1[0], 2 * yAx - F1[1]];                 // F1 reflected over the line
    const T = (() => {                                    // where F1'F2 crosses the line
      const t = (yAx - F1r[1]) / (F2[1] - F1r[1]);
      return [F1r[0] + t * (F2[0] - F1r[0]), yAx];
    })();
    const k = dist(T, F1) + dist(T, F2);                  // the minimal focal sum
    const C = mid(F1, F2), a = k / 2, c = dist(F1, F2) / 2, b = Math.sqrt(a * a - c * c);
    const ang = Math.atan2(F2[1] - F1[1], F2[0] - F1[0]) * 180 / Math.PI;
    const pts = [];
    for (let i = 0; i <= 180; i++) {
      const th = i * Math.PI / 90, ca = Math.cos(rad(ang)), sa = Math.sin(rad(ang));
      const x = a * Math.cos(th), y = b * Math.sin(th);
      pts.push([C[0] + x * ca - y * sa, C[1] + x * sa + y * ca]);
    }
    return wrap(440, 330, [
      seg([40, yAx], [410, yAx], DIM, 1.8),
      `<polyline points="${pts.map(pf).join(" ")}" fill="none" stroke="${ACC}" stroke-width="2"/>`,
      seg(F1r, F2, GLD, 1.5, "5 4"), seg(F1, F1r, FNT, 1.1, "3 3"),
      seg(F1, T, GLD, 2), seg(F2, T, GLD, 2),
      dot(F1, DIM, 4.5), dot(F2, DIM, 4.5), dot(T, ACC, 5), dot(F1r, FNT, 4),
      txt(add(F1, [-14, -8]), "F\u2081", DIM), txt(add(F2, [14, -8]), "F\u2082", DIM),
      txt(add(T, [0, 20]), "T", ACC), txt(add(F1r, [-16, 6]), "F\u2081\u2032", FNT, 12),
      cap(440, 330, "the smallest ellipse reaching the line touches it, and T minimizes PF\u2081 + PF\u2082")
    ]);
  })()];

  DIAGRAMS["conic-sections"] = [(() => {
    const cen = [215, 145], a = 150, b = 88, c = Math.sqrt(a * a - b * b);
    const F1 = [cen[0] - c, cen[1]], F2 = [cen[0] + c, cen[1]];
    const t = rad(52), Pp = [cen[0] + a * Math.cos(t), cen[1] - b * Math.sin(t)];
    return wrap(430, 300, [
      `<ellipse cx="${cen[0]}" cy="${cen[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
      dot(F1, GLD, 4.5), dot(F2, GLD, 4.5), dot(Pp, ACC, 4.5),
      dot(cen, DIM, 3), seg(cen, [cen[0], cen[1] - b], ACC, 1.5, "4 3"), txt([cen[0] + 10, cen[1] - b / 2], "b", ACC, 12),
      seg(cen, [cen[0] + a, cen[1]], DIM, 1.3, "4 3"), txt([cen[0] + a - 22, cen[1] - 8], "a", DIM, 12),
      txt([cen[0] + c / 2, cen[1] + 16], "c", GLD, 12),
      txt(add(F1, [0, 18]), "F₁", GLD, 12), txt(add(F2, [0, 18]), "F₂", GLD, 12),
      seg(Pp, F1, ACC, 1.8), seg(Pp, F2, ACC, 1.8),
      txt(add(Pp, [4, -10]), "P", ACC),
      cap(430, 300, "ellipse: PF₁ + PF₂ = 2a  (hyperbola: |PF₁ − PF₂| = 2a)")
    ]);
  })()];

  DIAGRAMS["tangency-condition"] = [(() => {
    const cen = [165, 150], r = 78;
    const T = onC(cen, r, -38);
    const dir = [-Math.sin(rad(-38)), Math.cos(rad(-38))];
    return wrap(430, 300, [
      circ(cen, r, DIM, 2), dot(cen, DIM, 3.5),
      seg(add(T, mul(dir, -130)), add(T, mul(dir, 150)), GLD, 2),
      seg(cen, T, ACC, 1.8, "4 3"), dot(T, ACC, 4), rightAngle(T, cen, add(T, mul(dir, 40)), 11, ACC),
      txt(add(mid(cen, T), [-8, -8]), "r", ACC),
      dot(cen, DIM, 3.5), txt(add(cen, [-14, 2]), "O", DIM, 12.5),
      txt(add(T, [18, 8]), "T", ACC, 12.5),
      txt(add(add(T, mul(dir, 150)), [-33, 4]), "y = mx + c", GLD, 11.5),
      cap(430, 300, "exactly one common point ⟺ distance(center, line) = r ⟺ Δ = 0")
    ]);
  })()];

  DIAGRAMS["insphere-radius"] = [(() => {
    // A tetrahedron with its insphere, not a triangle with its incircle: this card is about a
    // polyhedron, and the flat version said nothing the 2D inradius card had not already said.
    // Same viewing angle as regular-tetrahedron, so the two read as the same solid.
    const b1 = [96, 266], b2 = [334, 266], b3 = [256, 208], apex = [206, 60];
    const cen = [(b1[0] + b2[0] + b3[0] + apex[0]) / 4, (b1[1] + b2[1] + b3[1] + apex[1]) / 4];
    const r = 44;
    return wrap(430, 310, [
      seg(b1, b3, FNT, 1.4, "5 4"), seg(b2, b3, FNT, 1.4, "5 4"), seg(apex, b3, FNT, 1.4, "5 4"),
      circ(cen, r, ACC, 1.8, ACCS),
      `<ellipse cx="${r1(cen[0])}" cy="${r1(cen[1])}" rx="${r}" ry="${r1(r * 0.34)}" fill="none" stroke="${ACC}" stroke-width="1" stroke-dasharray="4 3"/>`,
      seg(b1, b2, DIM, 2), seg(apex, b1, DIM, 2), seg(apex, b2, DIM, 2),
      dot(cen, ACC, 3.5), txt(add(cen, [-16, -7]), "I", ACC, 12.5),
      seg(cen, add(cen, [0, r]), GLD, 1.6, "4 3"),
      txt(add(cen, [11, r - 7]), "r", GLD, 12),
      cap(430, 310, "the sphere touching every face: joining I to each face cuts the solid into pyramids of height r, so V = ⅓ r S, the 3D twin of A = rs")
    ]);
  })()];

  DIAGRAMS["cross-section-method"] = [(() => {
    // A REAL projection, not ellipses arranged to suggest one. The previous attempt drew the
    // torus as three concentric ellipses -- one of which (rx = Rmajor, ry = rtube) is not a
    // feature of a torus at all -- and put the cutting plane face-on to the viewer, where a
    // plane is indistinguishable from a background rectangle.
    //
    // Both are fixed by giving the scene a camera. Azimuth 52 degrees turns the cutting plane
    // (the x-z plane) away from face-on so it projects to a slanted parallelogram and reads as
    // a plane in space. Elevation matters more than it looks: at 22 degrees the torus is nearly
    // edge-on and reads as a flat ring, because its hole never opens. 38 degrees opens it. The torus is
    // then the actual parametric surface ((Rm + r cos v)cos u, (Rm + r cos v)sin u, r sin v)
    // sampled as tube rings and projected, which is what makes it look like a torus.
    const TH = 52 * Math.PI / 180, PH = 38 * Math.PI / 180;
    const st = Math.sin(TH), ct = Math.cos(TH), sp = Math.sin(PH), cp = Math.cos(PH);
    const O = [215, 180], R = 96, rt = 22, Rm = R - rt;   // internally tangent: Rm + rt = R
    // Orthographic camera. Screen y is negated because SVG counts downwards.
    const P3 = (x, y, z) => [O[0] + (-x * st + y * ct), O[1] - (-(x * ct + y * st) * sp + z * cp)];
    const depth = (x, y, z) => (x * ct + y * st) * cp + z * sp;
    const tubeRing = (u, n) => {
      const pts = [];
      for (let k = 0; k < n; k++) {
        const v = 2 * Math.PI * k / n, rad = Rm + rt * Math.cos(v);
        pts.push(P3(rad * Math.cos(u), rad * Math.sin(u), rt * Math.sin(v)));
      }
      return pts;
    };
    const lonRing = (v, n) => {          // constant v: a circle running the long way round
      const pts = [], rad = Rm + rt * Math.cos(v), zz = rt * Math.sin(v);
      for (let k = 0; k < n; k++) {
        const u = 2 * Math.PI * k / n;
        pts.push(P3(rad * Math.cos(u), rad * Math.sin(u), zz));
      }
      return pts;
    };
    const planeCircle = (rad, n) => {    // a circle drawn IN the cutting plane (y = 0)
      const pts = [];
      for (let k = 0; k < n; k++) {
        const t = 2 * Math.PI * k / n;
        pts.push(P3(rad * Math.cos(t), 0, rad * Math.sin(t)));
      }
      return pts;
    };

    // Only the NEAR half is ribbed, and sparsely. Twenty rings round the whole torus put 52px
    // circles 22px apart and the result was a ball of wool; the far side doubles the crossings
    // for nothing, since the outer equator and the dashed hole already place it. Even on the
    // near side the rings foreshorten into a cluster, so five is the most that reads -- the two
    // bold rings the plane cuts are themselves tube circles and carry most of the 3D cue.
    const NU = 10, ribs = [];
    for (let i = 0; i < NU; i++) {
      const u = 2 * Math.PI * i / NU;
      if (depth(Rm * Math.cos(u), Rm * Math.sin(u), 0) > 0) {
        ribs.push(poly(tubeRing(u, 26), FNT, 0.8, "none"));
      }
    }
    const S = 130;
    return wrap(430, 360, [
      // the cutting plane: a real square in the x-z plane, so its projection is a slanted
      // parallelogram rather than an axis-aligned box
      poly([P3(S, 0, S), P3(S, 0, -S), P3(-S, 0, -S), P3(-S, 0, S)],
           FNT, 1.1, "rgba(120,140,190,0.07)"),
      poly(planeCircle(R, 72), FNT, 1, "none"),          // where the plane meets the sphere
      circ(O, R, FNT, 1.6),                              // the sphere, kept quiet: the torus is the subject
      poly(lonRing(Math.PI, 72), ACC, 1.1, "none", "5 4"), // the hole, dashed: it is behind the tube
      ...ribs,
      poly(lonRing(0, 72), ACC, 1.6, "none"),            // the outer equator
      poly(tubeRing(0, 48), ACC, 2.6, "none"),           // the two rings the plane actually cuts
      poly(tubeRing(Math.PI, 48), ACC, 2.6, "none"),
      seg(P3(0, 0, -120), P3(0, 0, 125), FNT, 1.3, "5 4"),
      txt([O[0], 52], "axis", FNT, 11),
      txt([340, 104], "sphere", DIM, 11.5),
      txt([250, 300], "torus", ACC, 11.5),
      txt([116, 348], "cutting plane", FNT, 10.5, "start"),
      cap(430, 360, "a torus inside a sphere, and the plane through their common axis: it meets the tube in the two bold rings, which are the circles panel 2 draws")
    ]);
  })(), (() => {
    // Panel 2 is that same plane, now looked at straight on. The two bold rings above become
    // true circles here, each tangent to the sphere's great circle because Rm + r = R.
    const O = [215, 178], R = 112, rt = 30, d = R - rt;
    const c1 = [O[0] - d, O[1]], c2 = [O[0] + d, O[1]];
    return wrap(430, 360, [
      circ(O, R, DIM, 2), dot(O, DIM, 3.5),
      seg([O[0], 50], [O[0], 310], FNT, 1.3, "5 4"),
      circ(c1, rt, ACC, 2.4), circ(c2, rt, ACC, 2.4),
      dot(c1, ACC, 3), dot(c2, ACC, 3),
      seg(O, c2, GLD, 1.6, "4 3"),
      txt(add(mid(O, c2), [0, -9]), "R − r", GLD, 11.5),
      seg(c2, add(c2, [rt, 0]), ACC, 1.6),
      txt(add(c2, [14, -8]), "r", ACC, 12),
      txt([O[0], 42], "axis", FNT, 11),
      txt(add(c1, [0, -44]), "tube", ACC, 11.5),
      cap(430, 360, "looking straight at that plane: the sphere is a circle, the tube is two circles of radius r whose centers sit R − r from the axis, each touching it")
    ]);
  })()];

  // ---------- Advanced additions (radical axis, Miquel, symmedian, ...) ----------

  // Panel 1 shows the equality rather than asserting it: a point on the axis with its two
  // tangent segments drawn, equal by construction. Panel 2 is the intersecting case, which
  // is what every problem in the database actually uses -- there the axis is the common chord.
  // Every side replaced by an angle: the figure shows the circumcircle with R marked and
  // the three angles labeled, and no side length named anywhere, which is the whole point.
  DIAGRAMS["trig-area-circumradius"] = [(() => {
    const O = [215, 172], R = 108;
    const A = onC(O, R, -104), B = onC(O, R, 152), C = onC(O, R, 34);
    return wrap(430, 330, [
      circ(O, R, FNT, 1.5),
      poly([A, B, C], ACC, 2, ACCS),
      seg(O, A, GLD, 1.8), txt(add(mid(O, A), [-11, 2]), "R", GLD, 12),
      dot(O, DIM, 3), txt(add(O, [10, 12]), "O", DIM, 12),
      dot(A, ACC, 4), dot(B, ACC, 4), dot(C, ACC, 4),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      angleArc(A, B, C, 20), angleArc(B, C, A, 20), angleArc(C, A, B, 20),
      cap(430, 330, "no side length appears: A = 2R\u00b2 sin A sin B sin C")
    ]);
  })()];

  // Built from the arc condition rather than nudged into place: perpendicular diagonals
  // hold exactly when the two arcs they cut off are supplementary, so choosing the arcs
  // as 70 and 110 degrees guarantees the right angle at P closes to machine precision.
  DIAGRAMS["cyclic-perpendicular-diagonals"] = [(() => {
    const O = [212, 168], R = 112;
    const A = onC(O, R, 0), B = onC(O, R, 70), C = onC(O, R, 170), D = onC(O, R, 280);
    const P = lineInt(A, C, B, D);
    const F = foot(P, A, B);                       // perpendicular from P to side AB
    const M = mid(C, D);                           // which, produced, lands on the midpoint of CD
    return wrap(430, 330, [
      circ(O, R, FNT, 1.5),
      poly([A, B, C, D], ACC, 2, ACCS),
      seg(A, C, DIM, 1.8), seg(B, D, DIM, 1.8),
      rightAngle(P, A, B, 12, GLD),
      seg(F, M, GLD, 1.8, "5 4"),
      dot(F, GLD, 3.5), dot(M, GLD, 4), dot(P, GLD, 4.5),
      txt(add(P, [9, 13]), "P", GLD, 12),
      txt(add(away(M, P, 15), [0, 4]), "M", GLD, 12),
      dot(A, ACC, 4), dot(B, ACC, 4), dot(C, ACC, 4), dot(D, ACC, 4),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"), vlab(D, "D"),
      cap(430, 330, "a² + c² = b² + d² = 4R², and the perpendicular from P to AB bisects CD at M")
    ]);
  })()];

  // Incircle, A-excircle, and the dilation at A that carries one to the other. D' is the
  // antipode of the incircle touch point, and A, D', E come out collinear by construction.
  DIAGRAMS["incircle-excircle-homothety"] = [(() => {
    const A = [172, 44], B = [70, 250], C = [332, 250];
    const a = dist(B, C), b = dist(A, C), c = dist(A, B);
    const I = incenterOf(A, B, C);
    const D = foot(I, B, C), r = dist(I, D);
    const Dp = add(mul(I, 2), mul(D, -1));          // antipode of D on the incircle
    const per = -a + b + c;
    const IA = [(-a * A[0] + b * B[0] + c * C[0]) / per, (-a * A[1] + b * B[1] + c * C[1]) / per];
    const E = foot(IA, B, C), ra = dist(IA, E);
    const ray = add(A, mul(norm(sub(E, A)), dist(A, E) * 1.04));
    // The A-excircle here has radius 236 against a 330-tall canvas, so drawing it whole
    // would spill far past the frame and show as a meaningless clipped band. A 40-degree
    // arc either side of the tangency point stays on canvas and still reads as "a larger
    // circle touching BC from below", which is all the figure needs it to say.
    const arcQ = add(IA, rotv(sub(E, IA), rad(-40)));
    const arcR = add(IA, rotv(sub(E, IA), rad(40)));
    return wrap(430, 330, [
      angleArc(IA, arcQ, arcR, ra, FNT),
      poly([A, B, C], ACC, 2, ACCS),
      seg(B, add(C, mul(norm(sub(C, B)), 84)), FNT, 1.2, "4 4"),
      circ(I, r, GLD, 1.8),
      seg(A, ray, GRN, 1.8),
      dot(I, GLD, 3), dot(D, GLD, 4), dot(Dp, GRN, 4.5), dot(E, GRN, 4.5),
      txt(add(D, [-4, 15]), "D", GLD, 12), txt(add(Dp, [-13, 1]), "D′", GRN, 12),
      txt(add(E, [4, 16]), "E", GRN, 12), txt(add(I, [11, 4]), "I", GLD, 12),
      dot(A, ACC, 4), dot(B, ACC, 4), dot(C, ACC, 4),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      cap(430, 330, "the dilation at A sends the incircle to the excircle, D′ to E, so A, D′, E are collinear")
    ]);
  })()];

  // Semicircles are drawn as two quarter-arcs rather than one half-arc: angleArc normalizes
  // its sweep into (-pi, pi], so a 180-degree call sits exactly on the boundary and which
  // way it bulges is luck. Two 90-degree calls are unambiguous.
  const semiUp = (cen, R, c, w) =>
    angleArc(cen, onC(cen, R, 180), onC(cen, R, 270), R, c) +
    angleArc(cen, onC(cen, R, 270), onC(cen, R, 0), R, c);

  DIAGRAMS["arbelos"] = [(() => {
    // Panel 1 is an EQUALITY, so the two shapes sit side by side and are both derived from
    // the same a, b. The previous version superimposed the comparison circle at a hardcoded
    // [330,118]; measured, it ran x 260..400 straight through the arbelos at x 46..334, and
    // its label landed inside the figure. Nothing in the checklist catches that, so the
    // layout is now computed and asserted disjoint instead of eyeballed.
    const aa = 40, bb = 66, base = 250;
    const A = [20, base], B = [A[0] + 2 * aa, base], C = [A[0] + 2 * (aa + bb), base];
    const Obig = mid(A, C), Rbig = aa + bb;
    const BD = 2 * Math.sqrt(aa * bb);
    const D = [B[0], base - BD];
    // The circle whose diameter is BD, placed to the right of the arbelos with a real gap.
    const eqR = BD / 2, gap = 36;
    const eqC = [C[0] + gap + eqR, base - Rbig / 2 - 4];
    // Three arcs bound the region and no helper can express that: angleArc and semiUp
    // hardcode fill="none", poly is straight-edged, circ fills a whole disc. One raw path,
    // in the same idiom the sector and segment figures already use.
    const arc = (r, to, sweep) => `A ${r1(r)} ${r1(r)} 0 0 ${sweep} ${pf(to)}`;
    const region = `<path d="M ${pf(A)} ${arc(Rbig, C, 1)} ${arc(bb, B, 0)} ${arc(aa, A, 0)} Z" fill="${ACCS}" stroke="none"/>`;
    return wrap(430, 330, [
      region,
      semiUp(Obig, Rbig, DIM, 1.8),
      semiUp(mid(A, B), aa, FNT, 1.5),
      semiUp(mid(B, C), bb, FNT, 1.5),
      seg(A, C, DIM, 1.6),
      seg(B, D, GLD, 2), dot(D, GLD, 3.5), txt(add(D, [-10, -6]), "D", GLD, 12),
      circ(eqC, eqR, GLD, 1.8, GLDS),
      seg(add(eqC, [-eqR - 26, 0]), add(eqC, [-eqR - 14, 0]), DIM, 1.6),
      seg(add(eqC, [-eqR - 26, 6]), add(eqC, [-eqR - 14, 6]), DIM, 1.6),
      txt(add(eqC, [0, eqR + 18]), "circle on BD", GLD, 11.5),
      dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(C, DIM, 3.5),
      txt(add(A, [-2, 17]), "A", DIM, 12), txt(add(B, [0, 17]), "B", DIM, 12), txt(add(C, [3, 17]), "C", DIM, 12),
      cap(430, 330, "the shaded arbelos and the circle on BD have the same area, πab")
    ]);
  })(), (() => {
    // Archimedes' twin circles, on their own so they are not lost in the area figure.
    const aa = 54, bb = 90;
    const A = [46, 250], B = [A[0] + 2 * aa, 250], C = [A[0] + 2 * (aa + bb), 250];
    const Obig = mid(A, C), Rbig = aa + bb;
    const D = [B[0], B[1] - 2 * Math.sqrt(aa * bb)];
    const tw = aa * bb / (aa + bb);
    const L = [B[0] - tw, B[1] - Math.sqrt(4 * aa * tw)];
    const R = [B[0] + tw, B[1] - Math.sqrt(4 * bb * tw)];
    return wrap(430, 330, [
      semiUp(Obig, Rbig, DIM, 1.8),
      semiUp(mid(A, B), aa, FNT, 1.5),
      semiUp(mid(B, C), bb, FNT, 1.5),
      seg(A, C, DIM, 1.6),
      seg(B, D, GLD, 1.6, "5 4"),
      circ(L, tw, GRN, 2, "rgba(76,195,138,0.13)"),
      circ(R, tw, GRN, 2, "rgba(76,195,138,0.13)"),
      dot(L, GRN, 3), dot(R, GRN, 3),
      seg(L, add(L, [tw, 0]), GRN, 1.4), seg(R, add(R, [tw, 0]), GRN, 1.4),
      dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(C, DIM, 3.5),
      txt(add(A, [-3, 17]), "A", DIM, 12), txt(add(B, [0, 17]), "B", DIM, 12), txt(add(C, [3, 17]), "C", DIM, 12),
      cap(430, 330, "the two circles wedged against BD have equal radii ab/(a+b), however lopsided the lobes")
    ]);
  })()];

  DIAGRAMS["corner-circle-chain"] = [(() => {
    const V = [52, 168], half = 22;              // half-angle, so the full corner is 44 degrees
    const th = rad(half), k = (1 + Math.sin(th)) / (1 - Math.sin(th));
    const bis = [Math.cos(0), Math.sin(0)];      // bisector along +x from V
    const up = [Math.cos(-th), Math.sin(-th)], dn = [Math.cos(th), Math.sin(th)];
    const parts = [
      seg(V, add(V, mul(up, 372)), DIM, 1.8),
      seg(V, add(V, mul(dn, 372)), DIM, 1.8),
      seg(V, add(V, mul(bis, 366)), FNT, 1.2, "5 4")
    ];
    let r = 9.2;
    for (let i = 0; i < 4; i++) {
      const d = r / Math.sin(th);
      const cen = add(V, mul(bis, d));
      parts.push(circ(cen, r, i === 1 ? ACC : FNT, i === 1 ? 2 : 1.5));
      if (i === 1) {
        const T = add(cen, mul(up, 0));
        parts.push(dot(cen, ACC, 3));
        parts.push(txt(add(cen, [0, -r - 8]), "r", ACC, 12));
      }
      r *= k;
    }
    parts.push(dot(V, DIM, 3.5), txt(add(V, [-11, 5]), "V", DIM, 12));
    parts.push(cap(430, 330, "centers on the bisector, r = d sin θ, so the radii form a geometric progression"));
    return wrap(430, 330, parts);
  })()];

  DIAGRAMS["radical-axis"] = [(() => {
    // Genuinely disjoint circles: at d = 190 against r1 + r2 = 126 the two tangent
    // segments from Q land far apart. Touching circles put both tangent points on the
    // tangency point, which collapses the figure to a single visible line.
    const c1 = [128, 170], r1c = 74, c2 = [318, 176], r2c = 52;
    const d = dist(c1, c2);
    const a = (d * d + r1c * r1c - r2c * r2c) / (2 * d);
    const u = norm(sub(c2, c1)), n = perp(u);
    const F = add(c1, mul(u, a));
    const Q = add(F, mul(n, -96));
    const T1 = tangentPoints(c1, r1c, Q)[0], T2 = tangentPoints(c2, r2c, Q)[1];
    return wrap(430, 330, [
      circ(c1, r1c, DIM, 1.8), circ(c2, r2c, DIM, 1.8),
      seg(c1, c2, FNT, 1.3, "5 4"),
      seg(add(F, mul(n, -128)), add(F, mul(n, 128)), ACC, 2),
      rightAngle(F, c2, add(F, mul(n, 30)), 11, GLD),
      seg(Q, T1, GLD, 1.8), seg(Q, T2, GRN, 1.8),
      dot(T1, GLD, 3.5), dot(T2, GRN, 3.5),
      dot(Q, ACC, 4.5), txt(add(Q, [11, -5]), "Q", ACC, 12),
      dot(c1, DIM, 3), dot(c2, DIM, 3),
      txt(add(c1, [-6, 16]), "O\u2081", DIM, 12), txt(add(c2, [8, 16]), "O\u2082", DIM, 12),
      cap(430, 330, "every Q on the axis has equal tangent lengths to both circles, and the axis is \u22a5 O\u2081O\u2082")
    ]);
  })(), (() => {
    // Two circles that actually meet: here the radical axis IS the common chord, which
    // is the case the contest problems turn on.
    const c1 = [175, 168], r1c = 96, c2 = [272, 168], r2c = 78;
    const d = dist(c1, c2);
    const a = (d * d + r1c * r1c - r2c * r2c) / (2 * d);
    const u = norm(sub(c2, c1)), n = perp(u);
    const F = add(c1, mul(u, a));
    const half = Math.sqrt(Math.max(0, r1c * r1c - a * a));
    const A = add(F, mul(n, half)), B = add(F, mul(n, -half));
    return wrap(430, 330, [
      circ(c1, r1c, DIM, 1.8), circ(c2, r2c, DIM, 1.8),
      seg(c1, c2, FNT, 1.3, "5 4"),
      seg(add(F, mul(n, half + 46)), add(F, mul(n, -half - 46)), ACC, 2),
      seg(A, B, GLD, 2.6),
      dot(A, GLD, 4.5), dot(B, GLD, 4.5),
      txt(add(A, [10, -6]), "A", GLD, 12), txt(add(B, [10, 13]), "B", GLD, 12),
      rightAngle(F, c2, A, 11, GLD),
      dot(c1, DIM, 3), dot(c2, DIM, 3),
      txt(add(c1, [-8, 16]), "O\u2081", DIM, 12), txt(add(c2, [8, 16]), "O\u2082", DIM, 12),
      cap(430, 330, "when the circles meet, the common chord AB is the radical axis: subtract the equations to get it without finding A or B")
    ]);
  })()];

  DIAGRAMS["extend-sides-to-meet"] = [(() => {
    // The card's own example: a trapezoid with bases 4 and 10 and height 3 (30 px per unit).
    // Extending the legs meets at E, 2 above the short base, since x / (x + 3) = 4 / 10.
    const A = [65, 250], B = [365, 250], D = [140, 160], C = [260, 160];
    const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
    const meetAt = (P, u, Q, v) => add(P, mul(u, cross(sub(Q, P), v) / cross(u, v)));
    const E = meetAt(A, sub(D, A), B, sub(C, B)), F = [E[0], A[1]], G = [E[0], D[1]];
    const ok = Math.abs(dist(D, C) / dist(A, B) - 0.4) < 1e-9 && Math.abs((G[1] - E[1]) / (F[1] - E[1]) - 0.4) < 1e-9 && Math.abs(G[1] - E[1] - 60) < 1e-9;
    return wrap(430, 300, [
      poly([E, D, C], GLD, 1, GLDS),
      poly([A, B, C, D], DIM, 2.2),
      seg(D, E, ACC, 1.8, "6 4"), seg(C, E, ACC, 1.8, "6 4"),
      seg(E, F, FNT, 1.2, "3 4"),
      ...[A, B, C, D].map(p => dot(p, DIM, 3.5)), dot(E, ACC, 4),
      txt(add(A, [-8, 6]), "A", DIM, 13, "end"), txt(add(B, [8, 6]), "B", DIM, 13, "start"),
      txt(add(C, [10, 2]), "C", DIM, 13, "start"), txt(add(D, [-10, 2]), "D", DIM, 13, "end"),
      txt(add(E, [0, -10]), "E", ACC, 13),
      txt(add(mid(D, C), [-26, -6]), "4", GLD, 13), txt(add(mid(A, B), [-30, 18]), "10", DIM, 13),
      txt(add(mid(E, G), [8, 4]), "2", ACC, 12, "start"), txt(add(mid(G, F), [8, 4]), "3", DIM, 12, "start"),
      cap(430, 300, "extend the legs of the trapezoid to meet at E: triangle EDC is similar to triangle EAB with ratio 4 : 10, so the height x of E above DC satisfies x / (x + 3) = 2 / 5, and x = 2" + (ok ? "" : " MISMATCH"))
    ]);
  })(), (() => {
    // A general quadrilateral with both pairs of opposite sides extended: AB and DC meet at E,
    // AD and BC at F, the complete quadrilateral with diagonals AC, BD and EF. E and F are
    // placed first and B, D on the rays toward them, so C is where lines ED and FB cross.
    const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
    const meetAt = (P, u, Q, v) => add(P, mul(u, cross(sub(Q, P), v) / cross(u, v)));
    const A = [40, 262], E = [388, 256], F = [178, 38];
    const B = add(A, mul(sub(E, A), 0.6)), D = add(A, mul(sub(F, A), 0.5));
    const C = meetAt(E, sub(D, E), F, sub(B, F));
    const on = (P, Q, R) => Math.abs(cross(sub(Q, P), sub(R, P))) < 1e-6;
    const ok = on(A, B, E) && on(D, C, E) && on(A, D, F) && on(B, C, F) && C[0] > D[0] && C[0] < B[0];
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2.2),
      seg(B, E, ACC, 1.6, "6 4"), seg(C, E, ACC, 1.6, "6 4"), seg(D, F, ACC, 1.6, "6 4"), seg(C, F, ACC, 1.6, "6 4"),
      seg(A, C, FNT, 1.2, "3 4"), seg(B, D, FNT, 1.2, "3 4"), seg(E, F, GLD, 1.4, "3 4"),
      ...[A, B, C, D].map(p => dot(p, DIM, 3.5)), dot(E, ACC, 4), dot(F, ACC, 4),
      txt(add(A, [-8, 6]), "A", DIM, 13, "end"), txt(add(B, [2, 18]), "B", DIM, 13),
      txt(add(C, [12, 4]), "C", DIM, 13, "start"), txt(add(D, [-10, 2]), "D", DIM, 13, "end"),
      txt(add(E, [0, 20]), "E", ACC, 13), txt(add(F, [-10, -4]), "F", ACC, 13, "end"),
      cap(430, 300, "a general quadrilateral: AB and DC meet at E, AD and BC at F, the complete quadrilateral, whose three diagonals are AC, BD and EF; triangle EAD holds the angles at A and D, so angle E = 180° − A − D" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["monges-theorem"] = [(() => {
    // Three circles of different radii. Each external center of similitude is computed from
    // E = (r_j O_i - r_i O_j) / (r_j - r_i); the external tangents of each pair are drawn from it,
    // and the three centers land on one line, as the theorem says.
    const C = [[[339, 90], 54], [[254, 182], 12], [[142, 170], 20]];
    const E = (a, b) => mul(sub(mul(a[0], b[1]), mul(b[0], a[1])), 1 / (b[1] - a[1]));
    const pairs = [[0, 1], [0, 2], [1, 2]];
    const Es = pairs.map(([i, j]) => E(C[i], C[j]));
    const tang = [];
    pairs.forEach(([i, j], k) => {
      const big = C[i][1] > C[j][1] ? C[i] : C[j];
      tangentPoints(big[0], big[1], Es[k]).forEach(T => tang.push(seg(Es[k], T, FNT, 1.1, "4 4")));
    });
    const dir = norm(sub(Es[2], Es[1]));
    return wrap(450, 330, [
      ...tang,
      seg(add(Es[1], mul(dir, -12)), add(Es[2], mul(dir, 12)), ACC, 2.2),
      ...C.map(c => circ(c[0], c[1], DIM, 1.8)),
      ...C.map(c => dot(c[0], DIM, 3)),
      ...Es.map(e => dot(e, ACC, 4.5)),
      txt(add(Es[0], [-10, 22]), "E\u2081\u2082", ACC, 12),
      txt(add(Es[1], [4, 24]), "E\u2081\u2083", ACC, 12),
      txt(add(Es[2], [-34, 24]), "E\u2082\u2083", ACC, 12),
      txt(add(C[0][0], [14, 4]), "O\u2081", DIM, 12), txt(add(C[1][0], [-8, -18]), "O\u2082", DIM, 12),
      txt(add(C[2][0], [-8, -28]), "O\u2083", DIM, 12),
      cap(450, 330, "the external tangents of each pair meet at a center of similitude, and the three centers are collinear")
    ]);
  })()];

  DIAGRAMS["inversion-facts"] = [(() => {
    // Inversion in the circle (O, 90). P inside goes to P* outside on the same ray, with
    // OP * OP* = 90^2; the vertical line x = 280 (not through O) goes to the circle on diameter
    // OA*, where A is the foot from O and OA* = 90^2 / OA, and Q on the line goes to Q* on it.
    const O = [150, 175], R = 90;
    const inv = X => { const v = sub(X, O), d2 = v[0] * v[0] + v[1] * v[1]; return add(O, mul(v, R * R / d2)); };
    const u = [Math.cos(rad(250)), Math.sin(rad(250))];
    const P = add(O, mul(u, 55)), Ps = inv(P);
    const A = [280, 175], As = inv(A), Q = [280, 95], Qs = inv(Q);
    const cen = mid(O, As), rr = dist(O, As) / 2;
    return wrap(430, 330, [
      circ(O, R, DIM, 1.8),
      seg([280, 24], [280, 300], ACC, 2), circ(cen, rr, GLD, 2),
      seg(O, Ps, FNT, 1.3, "5 4"), seg(O, Q, FNT, 1.3, "5 4"), seg(O, A, FNT, 1.3, "5 4"),
      dot(O, DIM, 3.5), txt(add(O, [-16, 16]), "O", DIM, 12),
      dot(P, GRN, 4), txt(add(P, [10, 4]), "P", GRN, 12),
      dot(Ps, GRN, 4), txt(add(Ps, [10, -2]), "P*", GRN, 12),
      dot(A, ACC, 4), txt(add(A, [8, 16]), "A", ACC, 12),
      dot(As, GLD, 4), txt(add(As, [-6, 20]), "A*", GLD, 12),
      dot(Q, ACC, 4), txt(add(Q, [9, -6]), "Q", ACC, 12),
      dot(Qs, GLD, 4), txt(add(Qs, [6, -10]), "Q*", GLD, 12),
      cap(430, 330, "OP \u00b7 OP* = r\u00b2; the line maps to the gold circle through O, with OA* = r\u00b2/OA")
    ]);
  })()];

  DIAGRAMS["miquels-theorem"] = [(() => {
    const D = lerp(B, C, 0.55), E = lerp(C, A, 0.4), F = lerp(A, B, 0.45);
    const o1 = circumcenterOf(A, F, E), o2 = circumcenterOf(B, D, F), o3 = circumcenterOf(C, E, D);
    // Miquel point: second intersection of circles (BDF) and (CED).
    const [m1, m2] = circleLineInts(o2, dist(o2, D), D, add(D, perp(sub(o3, o2))));
    const M = dist(m1, D) > dist(m2, D) ? m1 : m2;
    return wrap(430, 330, [
      ABC(),
      circ(o1, dist(o1, A), ACC, 1.5), circ(o2, dist(o2, B), GLD, 1.5), circ(o3, dist(o3, C), GRN, 1.5),
      dot(D, DIM, 3.5), dot(E, DIM, 3.5), dot(F, DIM, 3.5),
      txt(add(D, [0, 17]), "D", DIM, 11.5), txt(add(E, [15, -2]), "E", DIM, 11.5), txt(add(F, [-15, -2]), "F", DIM, 11.5),
      dot(M, "var(--text)", 5),
      txt(add(M, [14, 4]), "M", "var(--text)", 13),
      cap(430, 330, "three circles, one per vertex, all through the Miquel point M")
    ]);
  })()];

  DIAGRAMS["symmedian-lemoine"] = [(() => {
    const Mm = mid(B, C);
    const c = dist(A, B), b = dist(A, C);
    const T = lerp(B, C, c / (b + c));                       // bisector foot
    const S = lerp(B, C, (c * c) / (b * b + c * c));         // symmedian foot: BD:DC = c^2:b^2
    return wrap(430, 330, [
      ABC(),
      seg(A, Mm, GLD, 1.7, "6 4"), seg(A, T, FNT, 1.5), seg(A, S, ACC, 2.2),
      dot(Mm, GLD, 3.5), dot(T, FNT, 3), dot(S, ACC, 4),
      txt(add(Mm, [8, 20]), "median", GLD, 11.5), txt(add(S, [-25, 25]), "symmedian", ACC, 11.5),
      cap(430, 330, "reflect the median over the bisector: BS : SC = c² : b²")
    ]);
  })()];

  DIAGRAMS["lemoine-point"] = [(() => {
    // The Lemoine point: all three symmedians concur, and the perpendiculars from K to
    // the sides come out proportional to those sides, which is the property worth seeing.
    const a = dist(B, C), b = dist(A, C), c = dist(A, B);
    const w = a * a + b * b + c * c;
    const K = [(a * a * A[0] + b * b * B[0] + c * c * C[0]) / w,
               (a * a * A[1] + b * b * B[1] + c * c * C[1]) / w];
    const Sa = lerp(B, C, (c * c) / (b * b + c * c));
    const Sb = lerp(C, A, (a * a) / (c * c + a * a));
    const Sc = lerp(A, B, (b * b) / (a * a + b * b));
    const Fa = foot(K, B, C), Fb = foot(K, C, A), Fc = foot(K, A, B);
    return wrap(430, 330, [
      ABC(),
      seg(A, Sa, ACC, 2), seg(B, Sb, ACC, 2), seg(C, Sc, ACC, 2),
      dot(Sa, ACC, 3), dot(Sb, ACC, 3), dot(Sc, ACC, 3),
      seg(K, Fa, ORG, 1.5, "4 3"), seg(K, Fb, ORG, 1.5, "4 3"), seg(K, Fc, ORG, 1.5, "4 3"),
      rightAngle(Fa, K, B, 8, ORG), rightAngle(Fb, K, C, 8, ORG), rightAngle(Fc, K, A, 8, ORG),
      dot(Fa, ORG, 2.5), dot(Fb, ORG, 2.5), dot(Fc, ORG, 2.5),
      dot(K, GLD, 5), txt(add(K, [10, -8]), "K", GLD, 13),
      cap(430, 330, "the three symmedians meet at the Lemoine point K, whose distances to the sides are proportional to a : b : c")
    ]);
  })()];

  DIAGRAMS["harmonic-quadrilateral"] = [(() => {
    // Own points rather than the shared triangle: the pole of BC sits at distance R^2/d
    // from the center, so a wide BC throws X hundreds of pixels off-canvas. A short chord
    // low on the circle keeps the tangent intersection inside the frame.
    const O = [215, 138], R = 100;
    const B = onC(O, R, 135), C = onC(O, R, 45), Ap = onC(O, R, 249);
    const X = lineInt(B, add(B, perp(sub(B, O))), C, add(C, perp(sub(C, O))));
    const ints = circleLineInts(O, R, Ap, X);
    const D = dist(ints[0], Ap) > dist(ints[1], Ap) ? ints[0] : ints[1];
    const E = lineInt(Ap, D, B, C);
    return wrap(430, 350, [
      circ(O, R, FNT, 1.4),
      poly([X, B, Ap], ACC, 0, ACCS), poly([X, D, B], GLD, 0, GLDS),
      seg(B, X, DIM, 1.5), seg(C, X, DIM, 1.5),
      poly([Ap, B, C], DIM, 1.8),
      seg(Ap, X, ACC, 2),
      seg(B, D, GLD, 1.7), seg(C, D, GLD, 1.7),
      dot(Ap, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4),
      dot(X, DIM, 4.5), dot(D, GLD, 4.5), dot(E, ACC, 4),
      txt(away(Ap, O, 15), "A", DIM, 12.5),
      txt(add(B, [-14, 2]), "B", DIM, 12.5), txt(add(C, [14, 2]), "C", DIM, 12.5),
      txt(add(X, [0, 20]), "X", DIM, 12.5),
      txt(add(D, [16, 6]), "D", GLD, 12.5),
      txt(add(E, [-13, -6]), "E", ACC, 12),
      cap(430, 350, "tangents at B and C meet at X, so AX is the A-symmedian: △XBA ∼ △XDB gives BD : CD = AB : AC, and BE : CE = (AB : AC)²")
    ]);
  })()];

DIAGRAMS["trig-ceva"] = [(() => {
    const P = add(add(mul(A, 0.3), mul(B, 0.38)), mul(C, 0.32));
    const D = lineInt(A, P, B, C), E = lineInt(B, P, C, A), F = lineInt(C, P, A, B);
    return wrap(430, 330, [
      ABC(), seg(A, D, ACC, 1.7), seg(B, E, ACC, 1.7), seg(C, F, ACC, 1.7),
      dot(P, GLD, 4.5),
      angleArc(A, B, P, 24, GRN), angleArc(A, P, C, 32, GLD),
      angleArc(B, C, P, 24, GRN), angleArc(B, P, A, 32, GLD),
      angleArc(C, A, P, 24, GRN), angleArc(C, P, B, 32, GLD),
      cap(430, 330, "concurrent ⟺ the product of the sine ratios of the vertex splits is 1")
    ]);
  })()];

  // Points D, E, F on the side lines of ABC and on one line, with the two angles that each of AD, BE, CF makes at its vertex.
  DIAGRAMS["trig-menelaus"] = [(() => {
    const A = [196, 44], B = [52, 262], C = [306, 262], F = lerp(A, B, 0.36), E = lerp(A, C, 0.6);
    const D = lineInt(F, E, B, C);
    const sine = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0])) / dist(P, Q) / dist(P, R);
    const product = sine(A, B, D) / sine(A, D, C) * sine(B, C, E) / sine(B, E, A) * sine(C, A, F) / sine(C, F, B);
    const ok = Math.abs(product - 1) < 1e-9 && D[0] > C[0];
    return wrap(480, 300, [
      seg(C, D, FNT, 1.5, "5 4"), poly([A, B, C], DIM, 2),
      seg(A, D, ACC, 1.7), seg(B, E, ACC, 1.7), seg(C, F, ACC, 1.7), seg(F, D, GLD, 2.2),
      angleArc(A, B, D, 24, GRN), angleArc(A, D, C, 34, PNK),
      angleArc(B, C, E, 32, GRN), angleArc(B, E, A, 24, PNK),
      angleArc(C, A, F, 24, GRN), angleArc(C, F, B, 32, PNK),
      dot(D, GLD, 4), dot(E, GLD, 4), dot(F, GLD, 4),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-12, 8]), "B"), txt(add(C, [0, 20]), "C"),
      txt(add(D, [4, 20]), "D", GLD), txt(add(E, [13, -7]), "E", GLD), txt(add(F, [-14, -2]), "F", GLD),
      cap(480, 300, "D, E, F are on one line ⟺ the three ratios, sine of the green angle over sine of the pink angle, multiply to −1. The ratio at A is negative, because D is on the extension of BC." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["trig-menelaus"] = {
    // A line cuts the side lines with one point outside the sides (left) or three (right).
    transversal: (() => {
      const panel = (A, B, C, f, e) => {
        const F = lerp(A, B, f), E = lerp(A, C, e), D = lineInt(F, E, B, C), T = [A, B, C], G = centroidOf(A, B, C);
        const along = (P, Q, X) => ((X[0] - P[0]) * (Q[0] - P[0]) + (X[1] - P[1]) * (Q[1] - P[1])) / dist(P, Q) ** 2;
        const outside = [along(B, C, D), along(C, A, E), along(A, B, F)].filter(t => t < 0 || t > 1).length;
        const svg = seg(C, D, FNT, 1.4, "5 4") + (e > 1 ? seg(C, E, FNT, 1.4, "5 4") + seg(B, F, FNT, 1.4, "5 4") : "") + poly(T, DIM, 2) + seg(F, D, GLD, 2)
          + dot(D, GLD, 4) + dot(E, GLD, 4) + dot(F, GLD, 4)
          + txt(add(A, [0, -10]), "A") + txt(add(D, [2, e > 1 ? -10 : 20]), "D", GLD);
        return { svg, outside, B, C, E, F };
      };
      const one = panel([100, 40], [36, 170], [150, 170], 0.4, 0.62), three = panel([335, 40], [285, 125], [380, 125], 1.9, 1.25);
      const ok = one.outside === 1 && three.outside === 3;
      return wrap(480, 230, [
        one.svg, txt(add(one.B, [-10, 14]), "B"), txt(add(one.C, [0, 20]), "C"), txt(add(one.E, [12, -6]), "E", GLD), txt(add(one.F, [-13, 0]), "F", GLD),
        three.svg, txt(add(three.B, [-13, 4]), "B"), txt(add(three.C, [9, -8]), "C"), txt(add(three.E, [8, 18]), "E", GLD), txt(add(three.F, [-14, 4]), "F", GLD),
        cap(480, 230, "A line through no vertex has one of D, E, F on an extension (left) or all three (right), so one or three of the ratios are negative and their product is −1." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // Reflecting AD, BE, CF in the bisectors at A, B, C takes the gold line's points to three points of the green line.
    reflected: (() => {
      const A = [215, 40], B = [100, 262], C = [352, 262], E = lerp(A, C, 0.68), F = lerp(A, B, 0.36), D = lineInt(F, E, B, C);
      const image = (P, Q, R, X) => {               // the mirror image of line PX in the bisector of angle QPR, cut with QR
        const u = norm(sub(Q, P)), v = norm(sub(R, P)), b = norm(add(u, v)), x = sub(X, P), k = 2 * (x[0] * b[0] + x[1] * b[1]);
        return lineInt(P, add(P, sub(mul(b, k), x)), Q, R);
      };
      const D1 = image(A, B, C, D), E1 = image(B, C, A, E), F1 = image(C, A, B, F);
      const area = (P, Q, R) => (Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0]);
      const ok = Math.abs(area(D, E, F)) < 1e-6 && Math.abs(area(D1, E1, F1)) < 1e-6;
      return wrap(480, 300, [
        seg(D1, D, FNT, 1.4, "5 4"), poly([A, B, C], DIM, 2),
        seg(A, D, ACC, 1.5), seg(A, D1, ACC, 1.5),
        seg(F, D, GLD, 2.2), seg(E1, D1, GRN, 2.2),
        angleArc(A, C, D, 34, PNK), angleArc(A, B, D1, 34, PNK),
        dot(D, GLD, 4), dot(E, GLD, 4), dot(F, GLD, 4), dot(D1, GRN, 4), dot(E1, GRN, 4), dot(F1, GRN, 4),
        txt(add(A, [0, -10]), "A"), txt(add(B, [4, 20]), "B"), txt(add(C, [0, 20]), "C"),
        txt(add(D, [2, 20]), "D", GLD), txt(add(E, [6, 20]), "E", GLD), txt(add(F, [4, -10]), "F", GLD),
        txt(add(D1, [0, 20]), "D′", GRN), txt(add(E1, [-19, 0]), "E′", GRN), txt(add(F1, [-4, 20]), "F′", GRN),
        cap(480, 300, "AD and AD′ are mirror images in the bisector of angle A, so the pink angles are equal; the same is done at B and C. D, E, F are on one line, and so are D′, E′, F′." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // The example: angles 60°, 45°, 75°, with angle CAD = 45° and angle CBE = 15°.
  EXAMPLE["trig-menelaus"] = {
    q: (() => {
      const L = 178, s = d => Math.sin(rad(d)), B = [46, 212], C = [46 + L, 212], AB = L * s(75) / s(60), A = [B[0] + AB * Math.cos(rad(45)), B[1] - AB * s(45)];
      const D = [B[0] + AB * s(105) / s(30), 212], E = lineInt(B, [B[0] + Math.cos(rad(15)), B[1] - s(15)], C, A), F = lineInt(D, E, A, B);
      const angle = (P, Q, R) => Math.acos(((Q[0] - P[0]) * (R[0] - P[0]) + (Q[1] - P[1]) * (R[1] - P[1])) / dist(P, Q) / dist(P, R)) * 180 / Math.PI;
      const ok = Math.abs(angle(A, C, D) - 45) < 1e-6 && Math.abs(angle(C, A, F) - 45) < 1e-6;
      return wrap(480, 250, [
        seg(C, D, FNT, 1.5, "5 4"), poly([A, B, C], DIM, 2),
        seg(A, D, ACC, 1.7), seg(B, E, ACC, 1.7), seg(C, F, ACC, 1.7), seg(F, D, GLD, 2),
        angleArc(A, C, D, 26, PNK), txt(add(A, [27, 37]), "45°", PNK, 11.5),
        angleArc(B, C, E, 62, GRN), txt(add(B, [84, -8]), "15°", GRN, 11.5),
        dot(D, GLD, 4), dot(E, GLD, 4), dot(F, GLD, 4),
        txt(add(A, [0, -10]), "A"), txt(add(B, [-12, 8]), "B"), txt(add(C, [0, 20]), "C"),
        txt(add(D, [0, 20]), "D", GLD), txt(add(E, [13, -7]), "E", GLD), txt(add(F, [-12, -4]), "F", GLD),
        cap(480, 250, "The given angles at A and B, with F where line DE crosses AB. Angle ACF is wanted." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  DIAGRAMS["erdos-mordell"] = [(() => {
    const P = add(add(mul(A, 0.35), mul(B, 0.33)), mul(C, 0.32));
    const f1 = foot(P, B, C), f2 = foot(P, C, A), f3 = foot(P, A, B);
    return wrap(430, 330, [
      ABC(),
      seg(P, A, ACC, 1.8), seg(P, B, ACC, 1.8), seg(P, C, ACC, 1.8),
      seg(P, f1, GLD, 1.7, "4 3"), seg(P, f2, GLD, 1.7, "4 3"), seg(P, f3, GLD, 1.7, "4 3"),
      dot(P, "var(--text)", 4.5), txt(add(P, [12, -6]), "P", "var(--text)"),
      txt(add(mid(P, f1), [10, 4]), "dₐ", GLD, 11), txt(add(mid(P, f2), [15, 5]), subT("d", "b"), GLD, 11), txt(add(mid(P, f3), [-12, 8]), subT("d", "c"), GLD, 11),
      cap(430, 330, "PA + PB + PC ≥ 2(dₐ + d<sub>b</sub> + d<sub>c</sub>): distances to vertices vs. perpendiculars to sides")
    ]);
  })()];

  DIAGRAMS["pascals-theorem"] = [(() => {
    const cen = [225, 180], R = 115;
    // Crossed hexagon ordering keeps the three intersection points inside the circle.
    const P = [-160, -100, -50, 10, 70, 135].map(a => onC(cen, R, a));
    const H = [0, 3, 1, 5, 2, 4].map(i => P[i]);
    const X1 = lineInt(H[0], H[1], H[3], H[4]);
    const X2 = lineInt(H[1], H[2], H[4], H[5]);
    const X3 = lineInt(H[2], H[3], H[5], H[0]);
    const lab = (i, s) => txt(away(H[i], cen, 16), s, DIM, 12);
    return wrap(450, 360, [
      circ(cen, R, FNT, 1.4),
      poly(H, DIM, 1.5),
      seg(lerp(X3, X2, -0.35), lerp(X3, X2, 1.45), GLD, 2),
      dot(X1, GLD, 4.5), dot(X2, GLD, 4.5), dot(X3, GLD, 4.5),
      ...H.map((p, i) => dot(p, ACC, 3.5)),
      lab(0, "1"), lab(1, "2"), lab(2, "3"), lab(3, "4"), lab(4, "5"), lab(5, "6"),
      txt([378, 132], "Pascal line", GLD, 11.5),
      cap(450, 360, "hexagon 123456 inscribed in a circle: opposite sides (12,45), (23,56), (34,61) meet in three collinear points")
    ]);
  })()];

  DIAGRAMS["homothety-monge"] = [(() => {
    const c1 = [85, 175], r1c = 60, c2 = [240, 140], r2c = 30, c3 = [330, 205], r3c = 16;
    // External similitude center of circles i, j divides the center line externally in ratio ri : rj.
    const ext = (ca, ra, cb, rb) => mul(sub(mul(cb, ra), mul(ca, rb)), 1 / (ra - rb));
    const X12 = ext(c1, r1c, c2, r2c), X13 = ext(c1, r1c, c3, r3c), X23 = ext(c2, r2c, c3, r3c);
    const [t1a, t1b] = tangentPoints(c1, r1c, X12);
    return wrap(480, 330, [
      seg(X12, lerp(X12, t1a, 1.22), FNT, 1.2, "5 4"),
      seg(X12, lerp(X12, t1b, 1.22), FNT, 1.2, "5 4"),
      circ(c1, r1c, DIM, 1.8), circ(c2, r2c, DIM, 1.8), circ(c3, r3c, DIM, 1.8),
      dot(c1, DIM, 3.5), dot(c2, DIM, 3.5), dot(c3, DIM, 3.5),
      txt(add(c1, [0, 5]), "O₁", DIM, 12), txt(add(c2, [0, 5]), "O₂", DIM, 12), txt(add(c3, [0, -17]), "O₃", DIM, 11),
      seg(c1, onC(c1, r1c, 210), ACC, 1.5), txt(add(mid(c1, onC(c1, r1c, 210)), [-10, -4]), "r₁", ACC, 11.5),
      seg(c2, onC(c2, r2c, 230), ACC, 1.5), txt(add(mid(c2, onC(c2, r2c, 230)), [-9, -4]), "r₂", ACC, 11.5),
      seg(lerp(X12, X23, -0.1), lerp(X12, X23, 1.14), GLD, 2),
      dot(X12, GLD, 4.5), dot(X13, GLD, 4.5), dot(X23, GLD, 4.5),
      txt(add(X12, [2, -12]), "X₁₂", GLD, 12), txt(add(X13, [16, -6]), "X₁₃", GLD, 12), txt(add(X23, [14, 12]), "X₂₃", GLD, 12),
      cap(480, 330, "X₁₂ = meeting point of the external tangents of circles 1 and 2 (their external similitude center); Monge: X₁₂, X₁₃, X₂₃ are collinear")
    ]);
  })()];

  // ---------- Gap-scan additions ----------

  // The 共角定理 / bird's-head family. One theorem, three figures: the ratio is the product of
  // the two adjacent side ratios whenever the angles are equal OR supplementary, because
  // sin(180 - t) = sin t. All three panels share a canvas so they render at one scale.
  DIAGRAMS["shared-angle-area-ratio"] = [(() => {
    const X = lerp(A, B, 0.55), Y = lerp(A, C, 0.7);
    return wrap(430, 320, [
      poly([A, X, Y], "none", 0, ACCS), ABC(),
      seg(X, Y, ACC, 2), dot(X, ACC, 3.8), dot(Y, ACC, 3.8),
      txt(add(X, [-16, 0]), "X", ACC), txt(add(Y, [16, 0]), "Y", ACC),
      cap(430, 320, "shared angle at A: [AXY] / [ABC] = (AX/AB) · (AY/AC)")
    ]);
  })(), (() => {
    // Supplementary: X sits on BA produced, so angle XAY = 180 - angle BAC. This is the
    // figure the "bird's head" name describes, and the case readers most often miss.
    const A2 = [212, 132], B2 = [92, 288], C2 = [352, 288];
    const X = lerp(B2, A2, 1.32), Y = lerp(A2, C2, 0.62);
    return wrap(430, 320, [
      poly([A2, X, Y], "none", 0, GLDS), poly([A2, B2, C2], DIM, 2),
      seg(B2, X, GLD, 1.6, "5 4"),
      seg(X, Y, GLD, 2), seg(A2, Y, GLD, 2),
      dot(A2, DIM, 4), dot(X, GLD, 3.8), dot(Y, GLD, 3.8),
      txt(add(A2, [-14, 6]), "A", DIM, 13.5), txt(add(B2, [-14, 6]), "B", DIM, 13.5), txt(add(C2, [14, 6]), "C", DIM, 13.5),
      txt(add(X, [2, -12]), "X", GLD), txt(add(Y, [14, 6]), "Y", GLD),
      cap(430, 320, "X on BA produced: angle XAY is supplementary, and the same product still works")
    ]);
  })(), (() => {
    // Vertical angles at a crossing point: equal angles, so the same product again.
    const P = [214, 175];
    const u = norm([-118, -88]), v = norm([124, -74]);
    const Aa = add(P, mul(u, 128)), Bb = add(P, mul(u, -104));
    const Cc = add(P, mul(v, 132)), Dd = add(P, mul(v, -96));
    return wrap(430, 320, [
      poly([P, Aa, Cc], "none", 0, ACCS), poly([P, Bb, Dd], "none", 0, GLDS),
      seg(Aa, Bb, DIM, 1.8), seg(Cc, Dd, DIM, 1.8),
      seg(Aa, Cc, ACC, 2), seg(Bb, Dd, GLD, 2),
      dot(P, "var(--text)", 4.5), txt(add(P, [13, -6]), "P", "var(--text)"),
      dot(Aa, ACC, 3.8), dot(Cc, ACC, 3.8), dot(Bb, GLD, 3.8), dot(Dd, GLD, 3.8),
      txt(add(Aa, [-14, -4]), "A", ACC), txt(add(Cc, [14, -4]), "C", ACC),
      txt(add(Bb, [14, 10]), "B", GLD), txt(add(Dd, [-14, 10]), "D", GLD),
      cap(430, 320, "vertical angles at P: [PAC] / [PBD] = (PA/PB) · (PC/PD)")
    ]);
  })()];

  DIAGRAMS["exradii"] = [(() => {
    const a2 = [210, 60], b2 = [150, 150], c2 = [290, 150];
    const la = dist(b2, c2), lb = dist(c2, a2), lc = dist(a2, b2);
    const s = -la + lb + lc;
    const Ia = [(-la * a2[0] + lb * b2[0] + lc * c2[0]) / s, (-la * a2[1] + lb * b2[1] + lc * c2[1]) / s];
    const ra = dist(Ia, foot(Ia, b2, c2));
    return wrap(430, 480, [
      poly([a2, b2, c2], DIM, 2),
      seg(b2, lerp(a2, b2, 2.6), FNT, 1.3, "5 4"), seg(c2, lerp(a2, c2, 2.6), FNT, 1.3, "5 4"),
      circ(Ia, ra, ACC, 1.8), dot(Ia, ACC, 3.5),
      seg(Ia, foot(Ia, b2, c2), ACC, 1.6, "4 3"),
      txt(add(mid(Ia, foot(Ia, b2, c2)), [14, 0]), "rₐ", ACC),
      txt(add(Ia, [18, -6]), "Iₐ", ACC, 12),
      txt(add(b2, [-13, 0]), "B", DIM, 12.5), txt(add(c2, [13, 0]), "C", DIM, 12.5),
      txt(add(a2, [0, -12]), "A"),
      cap(430, 480, "the A-excircle (radius rₐ) touches BC and the two side extensions; A = rₐ(s − a), and r<sub>b</sub>, r<sub>c</sub> sit opposite B, C likewise")
    ]);
  })()];

  DIAGRAMS["ratio-lemma"] = [(() => {
    const D = lerp(B, C, 0.42);
    return wrap(430, 330, [
      ABC(), seg(A, D, ACC, 2), dot(D, ACC, 3.5), txt(add(D, [0, 20]), "D", ACC),
      angleArc(A, B, D, 26, GLD), angleArc(A, D, C, 34, GRN),
      txt(add(A, [-16, 40]), "α", GLD, 12.5), txt(add(A, [18, 46]), "β", GRN, 12.5),
      txt(add(mid(B, D), [0, 18]), "BD", DIM, 11.5), txt(add(mid(D, C), [0, 18]), "DC", DIM, 11.5),
      cap(430, 330, "BD/DC = (AB/AC) · (sin α / sin β)")
    ]);
  })()];

  DIAGRAMS["incenter-excenter-lemma"] = [(() => {
    const A2 = [190, 58], B2 = [85, 225], C2 = [325, 235];
    const cen2 = centroidOf(A2, B2, C2);
    const O = circumcenterOf(A2, B2, C2), R = dist(O, A2);
    const I = incenterOf(A2, B2, C2);
    const [p1, p2] = circleLineInts(O, R, A2, I);
    const M = dist(p1, A2) > dist(p2, A2) ? p1 : p2;
    const vl = (p, s) => txt(add(away(p, cen2, 16), [0, 4.5]), s, DIM, 13);
    return wrap(450, 480, [
      circ(O, R, FNT, 1.4), poly([A2, B2, C2], DIM, 2),
      vl(A2, "A"), vl(B2, "B"), vl(C2, "C"),
      segIn(A2, sub(mul(M, 2), I), [A2, B2, C2], ACC, 1.6),
      circ(M, dist(M, B2), GLD, 1.6, "none", "6 4"),
      seg(M, B2, GLD, 1.4, "3 4"), seg(M, I, GLD, 1.4, "3 4"),
      dot(I, ACC, 4.5), dot(M, GLD, 4.5), dot(sub(mul(M, 2), I), GLD, 4.5),
      txt(add(I, [-14, -4]), "I", ACC), txt(add(M, [-2, 20]), "M", GLD),
      txt(add(sub(mul(M, 2), I), [18, 6]), subT("I", "A"), GLD, 12),
      cap(450, 480, "M = arc midpoint of BC on line AI, and MB = MC = MI: the gold circle through B, I, C is centered at M, and it meets line AI again at the excenter I<sub>A</sub>. The line AI is solid inside the triangle and dashed beyond it.")
    ]);
  })()];

  DIAGRAMS["orthocenter-properties"] = [(() => {
    const O = circumcenterOf(A, B, C), R = dist(O, A);
    const H = orthocenterOf(A, B, C);
    const Hr = sub(mul(foot(H, B, C), 2), H);
    return wrap(440, 400, [
      circ(O, R, FNT, 1.4), ABC(),
      seg(A, foot(A, B, C), FNT, 1.3, "4 3"), seg(B, foot(B, C, A), FNT, 1.3, "4 3"),
      dot(H, ACC, 4.5), txt(add(H, [14, -4]), "H", ACC),
      dot(O, GLD, 4), txt(add(O, [12, 14]), "O", GLD),
      seg(O, mid(B, C), GLD, 1.6), dot(mid(B, C), GLD, 3.5), txt(add(mid(B, C), [0, 17]), "M", GLD, 12),
      seg(H, Hr, GLD, 1.6, "5 4"), dot(Hr, GLD, 4.5), txt(add(Hr, [14, 4]), "H′", GLD),
      cap(440, 400, "AH = 2·OM = 2R cos A (M = midpoint of BC), and reflecting H over BC lands on the circumcircle")
    ]);
  })()];

  DIAGRAMS["fermat-point"] = [(() => {
    const apex = (P, Q, opp) => {
      const m = mid(P, Q), off = mul(norm(perp(sub(Q, P))), Math.sqrt(3) / 2 * dist(P, Q));
      const cand1 = add(m, off), cand2 = sub(m, off);
      return dist(cand1, opp) > dist(cand2, opp) ? cand1 : cand2;
    };
    const Ebc = apex(B, C, A), Eca = apex(C, A, B);
    const F = lineInt(A, Ebc, B, Eca);
    return wrap(430, 330, [
      ABC(), seg(F, A, ACC, 2), seg(F, B, ACC, 2), seg(F, C, ACC, 2),
      dot(F, GLD, 5), gapLabel(F, [A, B, C], "X", GLD, 13, 31),
      angleArc(F, A, B, 20, GRN), angleArc(F, B, C, 20, GRN), angleArc(F, C, A, 20, GRN),
      cap(430, 330, "the three 120° angles at X minimize XA + XB + XC")
    ]);
  })()];

  DIAGRAMS["point-plane-distance"] = [(() => {
    const p1 = [80, 235], p2 = [225, 172], p3 = [390, 212], p4 = [245, 275];
    const Q = [240, 62], Ff = [237, 222];
    return wrap(430, 330, [
      poly([p1, p2, p3, p4], DIM, 1.8, "rgba(255,255,255,0.03)"),
      dot(Q, GLD, 4.5), txt(add(Q, [22, 0]), "P", GLD),
      seg(Q, Ff, ACC, 2, "5 4"), dot(Ff, ACC, 3.5),
      rightAngle(Ff, Q, p3, 11, ACC),
      txt(add(mid(Q, Ff), [14, 0]), "d", ACC, 14),
      txt([120, 262], "ax + by + cz + d₀ = 0", DIM, 12),
      cap(430, 330, "d = |ax₀ + by₀ + cz₀ + d₀| / √(a² + b² + c²)")
    ]);
  })()];

  DIAGRAMS["ravi-substitution"] = [(() => {
    const I = incenterOf(A, B, C);
    const fa = foot(I, B, C), fb = foot(I, C, A), fc = foot(I, A, B);
    return wrap(430, 330, [
      ABC(), circ(I, dist(I, fa), FNT, 1.5),
      seg(A, fc, ACC, 3), seg(A, fb, ACC, 3),
      seg(B, fc, GLD, 3), seg(B, fa, GLD, 3),
      seg(C, fa, GRN, 3), seg(C, fb, GRN, 3),
      txt(add(mid(A, fc), [-14, 0]), "x", ACC, 13), txt(add(mid(A, fb), [16, 0]), "x", ACC, 13),
      txt(add(mid(B, fc), [-14, 0]), "y", GLD, 13), txt(add(mid(B, fa), [0, 18]), "y", GLD, 13),
      txt(add(mid(C, fb), [18, 0]), "z", GRN, 13), txt(add(mid(C, fa), [0, 18]), "z", GRN, 13),
      cap(430, 330, "a = y + z, b = z + x, c = x + y: positivity replaces the triangle inequality")
    ]);
  })()];

  // ---------- "Sometimes useful" additions ----------

  DIAGRAMS["center-distance-formulas"] = [(() => {
    const O = circumcenterOf(A, B, C), G = centroidOf(A, B, C), H = orthocenterOf(A, B, C);
    return wrap(430, 330, [
      ABC(), seg(lerp(O, H, -0.3), lerp(O, H, 1.3), FNT, 1.5, "6 4"),
      dot(O, GLD, 4.5), dot(G, ACC, 4.5), dot(H, GRN, 4.5),
      txt(add(O, [0, 22]), "O", GLD), txt(add(G, [4, -12]), "G", ACC), txt(add(H, [-2, -12]), "H", GRN),
      cap(430, 330, "OH² = 9R² − (a² + b² + c²),  OG = OH/3")
    ]);
  })()];

  DIAGRAMS["feuerbach-theorem"] = [(() => {
    const O = circumcenterOf(A, B, C), H = orthocenterOf(A, B, C);
    const N = mid(O, H), R9 = dist(O, A) / 2;
    const I = incenterOf(A, B, C), r = dist(I, foot(I, B, C));
    const T = add(N, mul(norm(sub(I, N)), R9));
    return wrap(430, 340, [
      ABC(), circ(N, R9, ACC, 1.8), circ(I, r, GLD, 1.8),
      dot(N, ACC, 3.5), dot(I, GLD, 3.5), dot(T, GRN, 4.5),
      txt(add(N, [-4, -10]), "N", ACC), txt(add(I, [-14, 6]), "I", GLD),
      cap(430, 340, "the nine-point circle is internally tangent to the incircle: NI = R/2 − r")
    ]);
  })()];

  DIAGRAMS["leibniz-formula"] = [(() => {
    const G = centroidOf(A, B, C), P = [262, 128];
    return wrap(430, 330, [
      ABC(), dot(G, GLD, 4.5), txt(add(G, [-4, 20]), "G", GLD),
      dot(P, GRN, 4.5), txt(add(P, [14, -4]), "P", GRN),
      seg(P, A, ACC, 1.6), seg(P, B, ACC, 1.6), seg(P, C, ACC, 1.6),
      seg(P, G, GLD, 1.8, "5 3"),
      cap(430, 330, "PA² + PB² + PC² = 3·PG² + (a² + b² + c²)/3")
    ]);
  })()];

  DIAGRAMS["incenter-coordinates"] = [(() => {
    const o = [90, 290], sc = 50;
    const map = (x, y) => [o[0] + sc * x, o[1] - sc * y];
    const Cc = map(0, 0), Bb = map(4, 0), Aa = map(0, 3), I = map(1, 1);
    const grid = [];
    for (let x = 0; x <= 5; x++) grid.push(seg(map(x, -0.3), map(x, 3.4), "rgba(255,255,255,0.05)", 1));
    for (let y = 0; y <= 3; y++) grid.push(seg(map(-0.3, y), map(5.4, y), "rgba(255,255,255,0.05)", 1));
    return wrap(430, 340, [
      ...grid, poly([Aa, Bb, Cc], DIM, 2), circ(I, sc, ACC, 1.6),
      dot(I, ACC, 4.5), txt(add(I, [0, 24]), "I = (1, 1)", ACC, 12.5),
      txt(add(Aa, [-16, 0]), "(0,3)", DIM, 11.5), txt(add(Bb, [8, 18]), "(4,0)", DIM, 11.5),
      txt(add(Cc, [-14, 18]), "(0,0)", DIM, 11.5),
      cap(430, 340, "I = (aA + bB + cC)/(a + b + c), here (4A + 3B + 5C)/12 = (1, 1)")
    ]);
  })()];

  DIAGRAMS["law-of-tangents"] = [(() => {
    // The circle about C through A meets line BC at D and E, so BD = a - b and BE = a + b, and
    // the angle DAE in a semicircle is a right angle.
    const B = [34, 236], C = [214, 236], b = 122, A = onC(C, b, -62);
    const D = [C[0] - b, 236], E = [C[0] + b, 236];
    const ok = Math.abs(dist(B, D) - (dist(B, C) - dist(C, A))) < 1e-9 && Math.abs(dist(B, E) - (dist(B, C) + dist(C, A))) < 1e-9;
    return wrap(430, 300, [
      `<path d="M ${pf(D)} A ${b} ${b} 0 0 1 ${pf(E)}" fill="none" stroke="${FNT}" stroke-width="1.4" stroke-dasharray="5 4"/>`, seg(B, E, DIM, 2), seg(B, A, DIM, 2), seg(A, C, GRN, 2),
      seg(A, D, ACC, 2.2), seg(A, E, GLD, 2.2), seg(B, D, ACC, 4), seg(C, E, GRN, 4),
      rightAngle(A, D, E, 11),
      dot(C, DIM, 3.5), dot(D, ACC, 3.5), dot(E, GLD, 3.5),
      txt(add(A, [0, -9]), "A", DIM, 13.5), txt(add(B, [-4, 18]), "B", DIM, 13.5), txt(add(C, [0, 18]), "C", DIM, 13.5),
      txt(add(D, [0, 18]), "D", ACC, 12.5), txt(add(E, [4, 18]), "E", GLD, 12.5),
      txt(add(lerp(B, D, 0.5), [0, 34]), "a − b", ACC, 12), txt(add(lerp(D, E, 0.5), [0, 34]), "", DIM, 12),
      seg(add(B, [0, 44]), add(E, [0, 44]), FNT, 1.2), txt(add(lerp(B, E, 0.5), [0, 60]), "a + b", DIM, 12),
      txt(add(lerp(A, C, 0.5), [14, -2]), "b", GRN, 12.5),
      cap(430, 300, "the circle about C of radius b cuts BC at D and E: BD = a − b, BE = a + b, and ∠DAE = 90°" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["napoleons-theorem"] = [(() => {
    const apexOut = (P, Q, opp) => {                     // outward apex of the equilateral triangle on PQ
      const m = mid(P, Q), h = dist(P, Q) * Math.sqrt(3) / 2, dir = norm(perp(sub(Q, P)));
      const a1 = add(m, mul(dir, h)), a2 = sub(m, mul(dir, h));
      return dist(a1, opp) > dist(a2, opp) ? a1 : a2;
    };
    const ctr = (P, Q, opp) => {
      const m = mid(P, Q), off = mul(norm(perp(sub(Q, P))), dist(P, Q) / (2 * Math.sqrt(3)));
      const c1 = add(m, off), c2 = sub(m, off);
      return dist(c1, opp) > dist(c2, opp) ? c1 : c2;
    };
    const eA = apexOut(B, C, A), eB = apexOut(C, A, B), eC = apexOut(A, B, C);
    const n1 = ctr(B, C, A), n2 = ctr(C, A, B), n3 = ctr(A, B, C);
    // The outward triangles blow past the standard frame, so fit everything to view.
    const pts = [A, B, C, eA, eB, eC, n1, n2, n3];
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs),
          miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    const W = 460, H = 430, mg = 42;
    const sc = Math.min((W - 2 * mg) / (maxx - minx), (H - 2 * mg) / (maxy - miny));
    const tx = p => [mg + (p[0] - minx) * sc + (W - 2 * mg - (maxx - minx) * sc) / 2, mg + (p[1] - miny) * sc];
    const A1 = tx(A), B1 = tx(B), C1 = tx(C), ea = tx(eA), eb = tx(eB), ec = tx(eC),
          N1 = tx(n1), N2 = tx(n2), N3 = tx(n3);
    const cen = mul(add(add(A1, B1), C1), 1 / 3);
    const vl = (p, s) => txt(add(p, mul(norm(sub(p, cen)), 15)), s, DIM, 12);
    return wrap(W, H, [
      poly([B1, C1, ea], DIM, 1.2, ACCS), poly([C1, A1, eb], DIM, 1.2, ACCS), poly([A1, B1, ec], DIM, 1.2, ACCS),
      poly([A1, B1, C1], "var(--text)", 2),
      poly([N1, N2, N3], GLD, 2, GLDS),
      dot(N1, GLD, 3.5), dot(N2, GLD, 3.5), dot(N3, GLD, 3.5),
      vl(A1, "A"), vl(B1, "B"), vl(C1, "C"),
      cap(W, H, "erect an outward equilateral triangle on each side; their centers (gold) form an equilateral triangle")
    ]);
  })()];

  DIAGRAMS["cyclic-quad-radius"] = [wrap(430, 340, [
    circ(QCEN, QR, FNT, 1.5), poly([QA, QB, QC2, QD], DIM, 2),
    dot(QCEN, GLD, 3.5), seg(QCEN, QA, GLD, 1.8, "5 4"),
    txt(add(mid(QCEN, QA), [14, 0]), "R", GLD),
    txt(add(mid(QA, QB), [8, -8]), "a", DIM, 12), txt(add(mid(QB, QC2), [14, 0]), "b", DIM, 12),
    txt(add(mid(QC2, QD), [0, 16]), "c", DIM, 12), txt(add(mid(QD, QA), [-14, 0]), "d", DIM, 12),
    cap(430, 340, "R = √((ab+cd)(ac+bd)(ad+bc)) / (4K)")
  ])];

  DIAGRAMS["van-aubel"] = [(() => {
    const q = [[185, 185], [258, 178], [268, 236], [178, 248]];
    const cen0 = mul(add(add(q[0], q[1]), add(q[2], q[3])), 0.25);
    const parts = [], ctrs = [];
    for (let i = 0; i < 4; i++) {
      const P = q[i], Q = q[(i + 1) % 4], L = dist(P, Q);
      let n = mul(norm(perp(sub(Q, P))), L);
      if (dist(add(mid(P, Q), n), cen0) < dist(sub(mid(P, Q), n), cen0)) n = mul(n, -1);
      const c1 = add(P, n), c2 = add(Q, n);
      parts.push(poly([P, Q, c2, c1], FNT, 1.3));
      ctrs.push(add(mid(P, Q), mul(n, 0.5)));
    }
    return wrap(450, 400, [
      ...parts, poly(q, DIM, 2),
      seg(ctrs[0], ctrs[2], ACC, 2), seg(ctrs[1], ctrs[3], GLD, 2),
      ...ctrs.map((c, i) => dot(c, i % 2 ? GLD : ACC, 4)),
      txt(add(ctrs[0], [0, -10]), "P", ACC, 12.5), txt(add(ctrs[1], [14, 0]), "Q", GLD, 12.5),
      txt(add(ctrs[2], [0, 15]), "R", ACC, 12.5), txt(add(ctrs[3], [-14, 0]), "S", GLD, 12.5),
      cap(450, 400, "P, Q, R, S = centers of the outward squares: PR = QS and PR ⊥ QS")
    ]);
  })()];

  // ---------- Geometry gap-check additions ----------

  DIAGRAMS["intercept-theorem"] = [(() => {
    // AD : DB = 4 : 6 and AE : EC = 6 : 9, both 2 : 3, so DE is parallel to BC.
    const D = lerp(A, B, 0.4), E = lerp(A, C, 0.4);
    const ok = Math.abs(dist(A, D) / dist(D, B) - dist(A, E) / dist(E, C)) < 1e-9 && Math.abs((D[1] - E[1])) < 1e-9;
    return wrap(430, 320, [
      ABC(), seg(D, E, DIM, 2),
      seg(A, D, GLD, 3), seg(D, B, ACC, 3), seg(A, E, GLD, 3), seg(E, C, ACC, 3),
      dot(D, DIM, 3.8), dot(E, DIM, 3.8),
      txt(add(D, [-16, 0]), "D", DIM), txt(add(E, [16, 0]), "E", DIM),
      txt(add(mid(A, D), [-14, 0]), "4", GLD, 13, "end"), txt(add(mid(D, B), [-14, 0]), "6", ACC, 13, "end"),
      txt(add(mid(A, E), [14, 0]), "6", GLD, 13, "start"), txt(add(mid(E, C), [14, 0]), "9", ACC, 13, "start"),
      cap(430, 320, "AD : DB = 4 : 6 and AE : EC = 6 : 9 are the same ratio, 2 : 3, so DE is parallel to BC. Run the other way, a line parallel to BC cuts both sides in one ratio." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["intercept-theorem"] = {
    lines: (() => {
      // Three parallel lines cut two transversals in the same ratio: spacings 80 : 110 along each.
      const ys = [60, 140, 250];
      const x1 = y => 60 + 0.3 * (y - 60), x2 = y => 300 - 0.15 * (y - 60);
      const P = ys.map(y => [x1(y), y]), Q = ys.map(y => [x2(y), y]);
      const r1 = dist(P[0], P[1]) / dist(P[1], P[2]), r2 = dist(Q[0], Q[1]) / dist(Q[1], Q[2]);
      const ok = Math.abs(r1 - r2) < 1e-9;
      return wrap(430, 300, [
        ...ys.map(y => seg([20, y], [410, y], FNT, 1.6)),
        seg([x1(30), 30], [x1(280), 280], DIM, 2), seg([x2(30), 30], [x2(280), 280], DIM, 2),
        seg(P[0], P[1], GLD, 3.4), seg(P[1], P[2], ACC, 3.4), seg(Q[0], Q[1], GLD, 3.4), seg(Q[1], Q[2], ACC, 3.4),
        ...P.map(p => dot(p, DIM, 3.8)), ...Q.map(p => dot(p, DIM, 3.8)),
        txt(add(mid(P[0], P[1]), [-12, 0]), "a", GLD, 13, "end"), txt(add(mid(P[1], P[2]), [-12, 0]), "b", ACC, 13, "end"),
        txt(add(mid(Q[0], Q[1]), [12, 0]), "a′", GLD, 13, "start"), txt(add(mid(Q[1], Q[2]), [12, 0]), "b′", ACC, 13, "start"),
        cap(430, 300, "Three parallel lines cut every transversal in the same proportion: a : b = a′ : b′, even though the two transversals have different slopes and the lines are not equally spaced." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  DIAGRAMS["trapezoid-special-segments"] = [(() => {
    const a = 90, b = 260, yT = 80, yB = 270;
    const TL = [215 - a / 2, yT], TR = [215 + a / 2, yT], BL = [215 - b / 2, yB], BR = [215 + b / 2, yB];
    const segAt = t => [lerp(BL, TL, t), lerp(BR, TR, t)];
    const tFor = L => (L - b) / (a - b);
    const hm = 2 * a * b / (a + b), gm = Math.sqrt(a * b), am = (a + b) / 2, qm = Math.sqrt((a * a + b * b) / 2);
    const mk = (L, c, label) => {
      const pq = segAt(tFor(L));
      return seg(pq[0], pq[1], c, 2) + txt(add(pq[1], [34, 4]), label, c, 11);
    };
    return wrap(470, 350, [
      poly([TL, TR, BR, BL], DIM, 2),
      seg(TL, BR, FNT, 1.2, "4 4"), seg(TR, BL, FNT, 1.2, "4 4"),
      mk(qm, GRN, "QM"), mk(am, ACC, "AM"), mk(gm, GLD, "GM"), mk(hm, "var(--level-oly)", "HM"),
      cap(470, 350, "four parallel segments, one per mean of the bases, in mean-inequality order")
    ]);
  })()];

  DIAGRAMS["circular-segment"] = [(() => {
    const cen = [210, 165], R = 120, a1 = -30, a2 = 90;
    const p1 = onC(cen, R, a1), p2 = onC(cen, R, a2);
    return wrap(430, 330, [
      circ(cen, R, FNT, 1.5),
      `<path d="M ${pf(p1)} A ${R} ${R} 0 0 1 ${pf(p2)} Z" fill="${ACCS}" stroke="${ACC}" stroke-width="2"/>`,
      seg(cen, p1, FNT, 1.3, "4 3"), seg(cen, p2, FNT, 1.3, "4 3"),
      seg(p1, p2, ACC, 1.8), txt(add(mid(p1, p2), [14, 10]), "c", ACC, 12.5),
      angleArc(cen, p1, p2, 30, GLD), txt(onC(cen, 48, 30), "θ", GLD),
      txt(add(mid(cen, p2), [-16, -2]), "r", FNT, 12.5), dot(cen, DIM, 3),
      cap(430, 330, "shaded segment = sector − triangle = ½r²(θ − sin θ); chord c = 2r sin(θ/2)")
    ]);
  })()];

  DIAGRAMS["cyclic-quad-diagonals"] = [wrap(430, 340, [
    circ(QCEN, QR, FNT, 1.5), poly([QA, QB, QC2, QD], DIM, 2),
    seg(QA, QC2, ACC, 2), seg(QB, QD, GLD, 2),
    txt(add(lerp(QA, QC2, 0.3), [12, 4]), "p", ACC, 13), txt(add(lerp(QB, QD, 0.3), [0, -8]), "q", GLD, 13),
    txt(add(mid(QA, QB), [8, -8]), "a", DIM, 12), txt(add(mid(QB, QC2), [14, 0]), "b", DIM, 12),
    txt(add(mid(QC2, QD), [0, 16]), "c", DIM, 12), txt(add(mid(QD, QA), [-14, 0]), "d", DIM, 12),
    cap(430, 340, "p/q = (ad+bc)/(ab+cd): with Ptolemy's pq = ac+bd, both diagonals follow")
  ])];

  DIAGRAMS["angle-between-lines"] = [(() => {
    const P = [110, 250];
    const q1 = add(P, [280, -140]), q2 = add(P, [270, -90]);
    return wrap(430, 300, [
      seg(P, q1, ACC, 2), seg(P, q2, GLD, 2),
      angleArc(P, q1, q2, 60, GRN), txt(add(P, [90, -17]), "θ", GRN, 13),
      txt(add(q1, [-30, -8]), "slope m₁", ACC, 11.5), txt(add(q2, [-25, 26]), "slope m₂", GLD, 11.5),
      cap(430, 300, "tan θ = |(m₁ − m₂) / (1 + m₁m₂)|")
    ]);
  })()];

  DIAGRAMS["reflection-coordinates"] = [(() => {
    const L1 = [60, 265], L2 = [390, 105];
    const P = [150, 100];
    const f = foot(P, L1, L2), Pr = sub(mul(f, 2), P);
    return wrap(430, 330, [
      seg(L1, L2, DIM, 2),
      dot(P, ACC, 4.5), dot(Pr, GLD, 4.5), dot(f, DIM, 3),
      seg(P, Pr, FNT, 1.4, "5 4"), rightAngle(f, P, L2, 10, FNT),
      txt(add(P, [-14, 0]), "P", ACC), txt(add(Pr, [16, 0]), "P′", GLD),
      txt(add(f, [16, -6]), "M", DIM, 12), txt(add(L2, [-30, -10]), "ℓ", DIM, 13),
      cap(430, 330, "reflect P over line ℓ: the foot M is the midpoint of PP′, so step twice the signed distance along the normal (a, b)")
    ]);
  })()];

  // A turn about P and the same turn back about Q: the segment ends up parallel and equal.
  DIAGRAMS["composing-rotations"] = [(() => {
    const P = [80, 285], Q = [250, 285], A = [150, 250], B = [225, 262], al = rad(-50);
    const rot = (X, C, a) => add(C, rotv(sub(X, C), a));
    const A1 = rot(A, P, al), B1 = rot(B, P, al), A2 = rot(A1, Q, -al), B2 = rot(B1, Q, -al);
    const ok = dist(sub(A2, A), sub(B2, B)) < 1e-9 && Math.abs(dist(A2, B2) - dist(A, B)) < 1e-9;
    return wrap(470, 330, [
      seg(A, A2, FNT, 1.3, "5 4"), seg(B, B2, FNT, 1.3, "5 4"),
      seg(A1, B1, FNT, 2, "4 3"), seg(A, B, ACC, 2.6), seg(A2, B2, GLD, 2.6),
      dot(P, DIM, 4), dot(Q, DIM, 4), txt(add(P, [0, 20]), "P", DIM, 13), txt(add(Q, [0, 20]), "Q", DIM, 13),
      dot(A, ACC, 4), dot(B, ACC, 4), txt(add(A, [-4, 20]), "A", ACC), txt(add(B, [10, 18]), "B", ACC),
      dot(A1, FNT, 3.5), dot(B1, FNT, 3.5), txt(add(A1, [-16, 4]), "A′", FNT), txt(add(B1, [-16, -6]), "B′", FNT),
      dot(A2, GLD, 4), dot(B2, GLD, 4), txt(add(A2, [-6, -12]), "A″", GLD), txt(add(B2, [14, -8]), "B″", GLD),
      cap(470, 330, "turn AB by 50° about P, then back by 50° about Q: A″B″ is AB slid, parallel and equal, so ABB″A″ is a parallelogram" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["reflection-composition"] = [(() => {
    const O = [215, 235], r = 105;
    const m = (p, a, b) => sub(mul(foot(p, a, b), 2), p);   // mirror p in line ab
    const L1a = onC(O, 150, -115), L1b = onC(O, 55, 65);
    const L2a = onC(O, 150, -65), L2b = onC(O, 55, 115);
    const P = onC(O, r, -90);
    const P1 = m(P, L1a, L1b), P2 = m(P1, L2a, L2b);
    return wrap(470, 330, [
      seg(L1a, L1b, DIM, 2), seg(L2a, L2b, DIM, 2),
      seg(O, P, FNT, 1.3, "4 4"), seg(O, P1, FNT, 1.3, "4 4"), seg(O, P2, FNT, 1.3, "4 4"),
      angleArc(O, L1a, L2a, 34, GRN), txt(add(O, [0, -48]), "\u03b8", GRN, 13),
      angleArc(O, P, P2, 68, GLD, true), txt(add(O, [68, -56]), "2\u03b8", GLD, 13),
      dot(P, ACC, 4.5), dot(P1, FNT, 4), dot(P2, GLD, 4.5), dot(O, DIM, 3.5),
      txt(add(P, [0, -12]), "P", ACC), txt(add(P1, [-14, -4]), "P\u2032", FNT),
      txt(add(P2, [16, 4]), "P\u2033", GLD),
      txt(add(O, [-12, 14]), "O", DIM, 12),
      txt(add(L1a, [-16, -6]), "\u2113\u2081", DIM, 13), txt(add(L2a, [18, -6]), "\u2113\u2082", DIM, 13),
      cap(470, 330, "mirrors meeting at angle \u03b8: reflecting in \u2113\u2081 then \u2113\u2082 turns P through 2\u03b8 about O, so the pair is a rotation")
    ]);
  })(), (() => {
    const x1 = 165, x2 = 245, y = 175, top = 70, bot = 280;
    const P = [110, y], P1 = [2 * x1 - P[0], y], P2 = [2 * x2 - P1[0], y];
    return wrap(470, 330, [
      seg([x1, top], [x1, bot], DIM, 2), seg([x2, top], [x2, bot], DIM, 2),
      seg([x1, 250], [x2, 250], GRN, 1.6), txt([(x1 + x2) / 2, 266], "d", GRN, 13),
      seg(P, P2, GLD, 1.6, "5 4"),
      dot(P, ACC, 4.5), dot(P1, FNT, 4), dot(P2, GLD, 4.5),
      txt(add(P, [0, -14]), "P", ACC), txt(add(P1, [0, -14]), "P\u2032", FNT),
      txt(add(P2, [0, -14]), "P\u2033", GLD),
      txt([(P[0] + P2[0]) / 2, y + 24], "2d", GLD, 13),
      txt([x1 - 16, top + 14], "\u2113\u2081", DIM, 13), txt([x2 + 16, top + 14], "\u2113\u2082", DIM, 13),
      cap(470, 330, "parallel mirrors have no fixed point: the same pair of reflections slides P by 2d instead, a translation")
    ]);
  })()];

  DIAGRAMS["skew-lines-distance"] = [(() => {
    // Two bare segments on a blank canvas look like they cross. A faint floor gives the picture
    // depth, and dropping line 2 onto it shows the line passing over rather than through —
    // which is the whole content of the word "skew".
    const fl = [[52, 216], [278, 272], [396, 212], [166, 164]];   // floor parallelogram
    const lift = 92;
    const up = p => [p[0], p[1] - lift];
    const a1 = [72, 214], a2 = [382, 240];                        // line 1, lying on the floor
    const s1 = [156, 180], s2 = [344, 228];                       // line 2's shadow on the floor
    const b1 = up(s1), b2 = up(s2);                               // line 2, lifted off it
    const T = up(lerp(s1, s2, 0.44)), B = lerp(a1, a2, 0.40);
    return wrap(430, 320, [
      poly(fl, FNT, 1, "rgba(120,140,190,0.05)"),
      seg(s1, s2, FNT, 1, "4 4"),
      seg(s1, b1, FNT, 1, "3 3"), seg(s2, b2, FNT, 1, "3 3"),
      seg(a1, a2, ACC, 2.2),
      seg(b1, b2, GLD, 2.2),
      seg(B, T, GRN, 2.2),
      dot(B, GRN, 3.8), dot(T, GRN, 3.8),
      txt(add(mid(B, T), [14, 2]), "d", GRN, 14),
      txt(add(a1, [6, 18]), "line 1", ACC, 11.5, "start"),
      txt(add(b1, [2, -11]), "line 2", GLD, 11.5, "start"),
      txt(add(mid(s1, s2), [24, 15]), "its shadow", FNT, 10.5),
      cap(430, 320, "the lines never meet — line 2 passes above line 1, and d is the only segment perpendicular to both: project P₂ − P₁ onto d₁ × d₂")
    ]);
  })()];

  DIAGRAMS["isoperimetric-facts"] = [(() => {
    const k = 11;                                  // px per unit — every shape has perimeter 20·k
    const cC = [95, 118], R = (10 / Math.PI) * k;  // circumference 20
    const sq = 5 * k, sqx = 205, sqy = 118 - sq / 2;
    const rw = 7 * k, rh = 3 * k, rx = 335, ry = 118 - rh / 2;
    return wrap(470, 250, [
      circ(cC, R, ACC, 2, ACCS),
      poly([[sqx, sqy], [sqx + sq, sqy], [sqx + sq, sqy + sq], [sqx, sqy + sq]], GLD, 2, GLDS),
      poly([[rx, ry], [rx + rw, ry], [rx + rw, ry + rh], [rx, ry + rh]], GRN, 2, "rgba(76,195,138,0.13)"),
      txt(add(cC, [0, 4]), "≈31.8", ACC, 13.5),
      txt([sqx + sq / 2, sqy + sq / 2 + 4], "25", GLD, 14),
      txt([rx + rw / 2, ry + rh / 2 + 4], "21", GRN, 13),
      txt([cC[0], 198], "circle", DIM, 11.5), txt([sqx + sq / 2, 198], "5 × 5", DIM, 11.5), txt([rx + rw / 2, 198], "7 × 3", DIM, 11.5),
      cap(470, 250, "same perimeter 20: the circle wins (≈31.8), then the square (25) — symmetry maximizes area")
    ]);
  })()];

  DIAGRAMS["solid-tactics"] = [(() => {
    const o = [100, 250], w = 180, hh = 110, dx = 60, dy = 45;
    const f = [o, [o[0] + w, o[1]], [o[0] + w, o[1] - hh], [o[0], o[1] - hh]];
    const bk = f.map(p => [p[0] + dx, p[1] - dy]);
    return wrap(430, 320, [
      poly([f[0], f[1], bk[2], bk[3]], ACC, 1.6, ACCS),
      seg(f[0], bk[0], FNT, 1.3, "4 3"), seg(bk[0], bk[1], FNT, 1.3, "4 3"), seg(bk[0], bk[3], FNT, 1.3, "4 3"),
      poly(f, DIM, 1.8),
      seg(f[1], bk[1], DIM, 1.8), seg(f[2], bk[2], DIM, 1.8), seg(f[3], bk[3], DIM, 1.8),
      seg(bk[1], bk[2], DIM, 1.8), seg(bk[2], bk[3], DIM, 1.8),
      txt(mid(mid(f[0], bk[2]), mid(f[1], bk[3])), "slice", ACC, 12.5),
      cap(430, 320, "slice, coordinatize, unfold, or recount the volume: one of the four always works")
    ]);
  })()];

  DIAGRAMS["angle-chasing"] = [(() => {
    // The 36-72-72 golden-gnomon chase: bisect angle B, then every angle follows.
    const B2 = [130, 290], C2 = [270, 290];
    const A2 = [200, 290 - 70 * Math.tan(rad(72))];
    const bis = [Math.cos(rad(-36)), Math.sin(rad(-36))];
    const D2 = lineInt(B2, add(B2, bis), A2, C2);
    return wrap(430, 340, [
      poly([A2, B2, C2], DIM, 2),
      seg(B2, D2, ACC, 2),
      angleArc(A2, B2, C2, 26, GLD), txt(add(A2, [2, 40]), "36°", GLD, 11.5),
      angleArc(B2, C2, D2, 30, ACC), txt(add(B2, [40, -8]), "36°", ACC, 11),
      angleArc(B2, D2, A2, 44, ACC), txt(add(B2, [30, -38]), "36°", ACC, 11),
      angleArc(C2, D2, B2, 26, GLD), txt(add(C2, [-24, -18]), "72°", GLD, 11.5),
      angleArc(D2, B2, C2, 22, GRN), txt(add(D2, [-8, 30]), "72°", GRN, 11.5),
      dot(D2, ACC, 3.5),
      txt(add(A2, [0, -10]), "A", DIM, 12.5), txt(add(B2, [-13, 6]), "B", DIM, 12.5),
      txt(add(C2, [13, 6]), "C", DIM, 12.5), txt(add(D2, [14, -4]), "D", ACC, 12.5),
      cap(430, 340, "label ∠A = 36° and push: base angles 72°, the bisector makes 36°, so ∠BDC = 72°, and triangle BDC is isosceles (BD = BC)")
    ]);
  })()];

  DIAGRAMS["section-formula"] = [(() => {
    const A = [65, 235], B = [375, 120];
    const P = lerp(A, B, 0.25);
    return wrap(440, 300, [
      seg(A, B, DIM, 2),
      dot(A, ACC, 5), dot(B, ACC, 5), dot(P, GLD, 5.5),
      txt(add(A, [-14, 4]), "A", ACC, 13), txt(add(B, [15, 4]), "B", ACC, 13),
      txt(add(P, [0, -14]), "P", GLD, 13),
      txt(add(mid(A, P), [0, 20]), "m = 1", DIM, 12),
      txt(add(mid(P, B), [0, 20]), "n = 3", DIM, 12),
      cap(440, 300, "P divides AB with AP : PB = m : n, so P = (m·B + n·A)/(m + n), here a quarter of the way from A to B")
    ]);
  })()];

  DIAGRAMS["vector-dot-product"] = [(() => {
    const O = [90, 250], U = [300, 175], V = [210, 80];
    const f = foot(U, O, V);
    return wrap(440, 300, [
      seg(O, V, GLD, 2.5), seg(O, U, ACC, 2.5),
      seg(U, f, FNT, 1.3, "4 3"), rightAngle(f, U, O, 9, FNT),
      seg(O, f, GRN, 2.5),
      dot(O, DIM, 4),
      txt(add(U, [16, 4]), "u", ACC, 14), txt(add(V, [-2, -10]), "v", GLD, 14),
      angleArc(O, U, V, 32, DIM), txt([152, 202], "θ", DIM, 13),
      txt(add(mid(O, f), [-20, 12]), "proj", GRN, 11),
      cap(440, 300, "u · v = |u||v| cos θ: positive for an acute θ, zero when u ⊥ v; the green segment is u's projection onto v")
    ]);
  })()];

  DIAGRAMS["cavalieris-principle"] = [(() => {
    const bw = 92, bh = 40, n = 4, y0 = 250;
    const stack = (x0, shear) => {
      const parts = [];
      for (let i = 0; i < n; i++) {
        const y = y0 - (i + 1) * bh, dx = shear * i, hl = i === 1;
        parts.push(`<rect x="${x0 + dx}" y="${y}" width="${bw}" height="${bh - 2}" fill="${hl ? ACCS : "none"}" stroke="${hl ? ACC : DIM}" stroke-width="${hl ? 2.2 : 1.6}"/>`);
      }
      return parts;
    };
    const ySlice = y0 - 2 * bh + (bh - 2) / 2;
    return wrap(440, 300, [
      ...stack(66, 0), ...stack(262, 16),
      seg([66, ySlice], [400, ySlice], GLD, 1.2, "5 4"),
      txt([214, ySlice - 8], "equal area", GLD, 11),
      txt([112, 274], "upright", DIM, 12), txt([330, 274], "sheared", DIM, 12),
      cap(440, 300, "same slice area at every height ⇒ same volume: shearing the stack moves no cross-section, so V = Bh is unchanged")
    ]);
  })()];

  DIAGRAMS["coordinate-bash"] = [(() => {
    const B = [80, 250], C = [360, 250], A = [180, 92];
    return wrap(440, 300, [
      seg([48, 250], [422, 250], FNT, 1.2), seg([80, 276], [80, 58], FNT, 1.2),
      poly([A, B, C], DIM, 2, ACCS),
      dot(B, GLD, 4.5), dot(C, GLD, 4.5), dot(A, GLD, 4.5),
      txt([84, 270], "B (0, 0)", DIM, 12, "start"),
      txt(add(C, [8, 18]), "C (a, 0)", DIM, 12, "start"),
      txt(add(A, [0, -12]), "A (x, y)", DIM, 12),
      cap(440, 300, "put a vertex at the origin and a side on the x-axis: B = (0,0), C = (a,0), A = (x,y), then distance / shoelace / slopes finish it")
    ]);
  })()];

  DIAGRAMS["auxiliary-lines"] = [(() => {
    const sc = 22, y0 = 240;
    const BL = [96, y0], BR = [96 + 11 * sc, y0];
    const TL = [96 + 3 * sc, y0 - 4 * sc], TR = [96 + 8 * sc, y0 - 4 * sc];
    const F1 = [TL[0], y0], F2 = [TR[0], y0];
    return wrap(440, 300, [
      poly([BL, BR, TR, TL], DIM, 2),
      seg(TL, F1, ACC, 1.8, "5 4"), seg(TR, F2, ACC, 1.8, "5 4"),
      rightAngle(F1, TL, BR, 9, ACC), rightAngle(F2, TR, BL, 9, ACC),
      txt(add(mid(BL, F1), [0, 18]), "3", DIM, 12),
      txt(add(mid(F1, F2), [0, 18]), "5", DIM, 12),
      txt(add(mid(F2, BR), [0, 18]), "3", DIM, 12),
      txt(add(mid(TL, F1), [-16, 2]), "h = 4", ACC, 12),
      txt(add(mid(BL, TL), [-14, 2]), "5", DIM, 12),
      txt(add(mid(TL, TR), [0, -10]), "5", DIM, 12),
      cap(440, 300, "drop perpendiculars from the short base: the base 11 splits 3 + 5 + 3, so h = √(5² − 3²) = 4 and A = ½(11 + 5)(4) = 32")
    ]);
  })()];

  DIAGRAMS["trig-bash"] = [(() => {
    const A2 = [180, 62], B2 = [72, 262], C2 = [340, 262];
    const O = circumcenterOf(A2, B2, C2), R = dist(O, A2);
    const cen2 = centroidOf(A2, B2, C2);
    const vl = (p, s) => txt(add(away(p, cen2, 16), [0, 4.5]), s, DIM, 13);
    return wrap(440, 390, [
      circ(O, R, FNT, 1.3), poly([A2, B2, C2], DIM, 2),
      vl(A2, "A"), vl(B2, "B"), vl(C2, "C"),
      angleArc(C2, A2, B2, 30, ACC), txt(add(C2, [-34, -14]), "θ", ACC, 13),
      txt(add(mid(B2, C2), [0, 18]), "a", GLD, 12.5),
      txt(add(mid(C2, A2), [20, -2]), "b", GLD, 12.5),
      txt(add(mid(A2, B2), [-20, -2]), "c", GLD, 12.5),
      dot(O, ACC, 4), seg(O, A2, ACC, 1.5, "5 4"),
      txt(add(mid(O, A2), [13, 0]), "R", ACC, 12),
      cap(440, 390, "name one angle θ, then a/sin θ = 2R and c² = a² + b² − 2ab cos θ turn the whole figure into one equation in θ")
    ]);
  })()];

  DIAGRAMS["complex-bash"] = [(() => {
    const P = [215, 195], Z = [330, 195];
    const th = rad(-70), v = sub(Z, P);
    const W = add(P, [v[0] * Math.cos(th) - v[1] * Math.sin(th), v[0] * Math.sin(th) + v[1] * Math.cos(th)]);
    return wrap(440, 330, [
      seg([45, 288], [425, 288], FNT, 1.2), seg([80, 315], [80, 50], FNT, 1.2),
      txt([414, 305], "Re", FNT, 11), txt([97, 60], "Im", FNT, 11),
      circ(P, dist(P, Z), FNT, 1.1, "none", "4 4"),
      seg(P, Z, ACC, 2.2), seg(P, W, GLD, 2.2),
      dot(P, DIM, 4.5), dot(Z, ACC, 5), dot(W, GLD, 5),
      txt(add(P, [-13, 16]), "p", DIM, 13),
      txt(add(Z, [15, 6]), "z", ACC, 13.5),
      txt(add(W, [14, -6]), "w", GLD, 13.5),
      angleArc(P, Z, W, 40, GLD), txt(add(P, [48, -20]), "θ", GLD, 12.5),
      cap(440, 330, "rotating z about p by θ is a single multiplication: w = p + e<sup>iθ</sup>(z − p). The dashed circle shows |z − p| is preserved")
    ]);
  })()];

  DIAGRAMS["triangle-center-angles"] = [(() => {
    // A scalene acute triangle so the circumcenter and incenter separate
    // (they coincide only for equilateral triangles): O sits lower-right, I upper-left.
    const A2 = [150, 72], B2 = [70, 280], C2 = [382, 258];
    const O = circumcenterOf(A2, B2, C2), R = dist(O, A2);
    const I = incenterOf(A2, B2, C2);
    const cen2 = centroidOf(A2, B2, C2);
    const vl = (p, s) => txt(add(away(p, cen2, 17), [0, 4.5]), s, DIM, 13);
    return wrap(460, 400, [
      circ(O, R, FNT, 1.2), poly([A2, B2, C2], DIM, 2),
      vl(A2, "A"), vl(B2, "B"), vl(C2, "C"),
      angleArc(A2, B2, C2, 26, GLD), txt(add(A2, [6, 34]), "A", GLD, 12.5),
      // circumcenter O — central angle 2A (labels pushed right, away from I)
      seg(O, B2, ACC, 1.6), seg(O, C2, ACC, 1.6), dot(O, ACC, 4.5),
      txt(add(O, [15, -9]), "O", ACC, 12.5),
      angleArc(O, B2, C2, 25, ACC), txt(add(O, [26, 22]), "2A", ACC, 12),
      // incenter I — 90 + A/2 (labels pushed left, away from O)
      seg(I, B2, GRN, 1.6), seg(I, C2, GRN, 1.6), dot(I, GRN, 4.5),
      txt(add(I, [-15, -9]), "I", GRN, 12.5),
      angleArc(I, C2, B2, 21, GRN), txt(add(I, [-46, 16]), "90°+A/2", GRN, 11),
      cap(460, 400, "from side BC: the circumcenter O subtends 2A (central angle), the incenter I subtends 90° + A/2")
    ]);
  })(), (() => {
    // The other two centers named on the card. They need their own panel: the A-excenter
    // sits far outside the triangle, so drawing all four at once would either shrink the
    // figure to nothing or push the excenter off the canvas.
    const A2 = [150, 62], B2 = [95, 152], C2 = [280, 142];
    const a = dist(B2, C2), b = dist(C2, A2), c = dist(A2, B2);
    const w = -a + b + c;
    const IA = [(-a * A2[0] + b * B2[0] + c * C2[0]) / w, (-a * A2[1] + b * B2[1] + c * C2[1]) / w];
    const H = orthocenterOf(A2, B2, C2);
    const cen2 = centroidOf(A2, B2, C2);
    const vl = (p, s2) => txt(add(away(p, cen2, 16), [0, 4.5]), s2, DIM, 12.5);
    return wrap(460, 400, [
      poly([A2, B2, C2], DIM, 2),
      vl(A2, "A"), vl(B2, "B"), vl(C2, "C"),
      angleArc(A2, B2, C2, 20, GLD), txt(add(A2, [4, 26]), "A", GLD, 12),
      seg(H, B2, PUR, 1.6), seg(H, C2, PUR, 1.6), dot(H, PUR, 4.5),
      txt(add(H, [12, -8]), "H", PUR, 12.5),
      angleArc(H, B2, C2, 20, PUR), txt(add(H, [26, 39]), "180°−A", PUR, 11),
      seg(IA, B2, ORG, 1.5, "5 4"), seg(IA, C2, ORG, 1.5, "5 4"), dot(IA, ORG, 4.5),
      txt(add(IA, [14, 6]), subT("I", "A"), ORG, 12.5),
      angleArc(IA, C2, B2, 24, ORG), txt(add(IA, [-9, -56]), "90°−A/2", ORG, 11),
      cap(460, 400, "the orthocenter H subtends 180° − A, and the A-excenter I<sub>A</sub> subtends 90° − A/2, the incenter's supplement")
    ]);
  })()];

  DIAGRAMS["barycentric-coordinates"] = [(() => {
    const A = [216, 62], B = [72, 300], C = [360, 300];
    const P = [(2 * A[0] + 3 * B[0] + 5 * C[0]) / 10, (2 * A[1] + 3 * B[1] + 5 * C[1]) / 10];
    const cen = centroidOf(A, B, C), GRNS = "rgba(76, 195, 138, 0.13)";
    return wrap(440, 360, [
      poly([P, B, C], DIM, 1.4, ACCS), poly([P, C, A], DIM, 1.4, GLDS), poly([P, A, B], DIM, 1.4, GRNS),
      poly([A, B, C], DIM, 2),
      seg(A, P, FNT, 1.2), seg(B, P, FNT, 1.2), seg(C, P, FNT, 1.2),
      dot(P, DIM, 4), txt(add(P, [12, 4]), "P", DIM, 12.5),
      txt(away(A, cen, 16), "A", DIM, 12.5), txt(away(B, cen, 16), "B", DIM, 12.5), txt(away(C, cen, 16), "C", DIM, 12.5),
      txt(centroidOf(P, B, C), "[PBC]", ACC, 11), txt(centroidOf(P, C, A), "[PCA]", GLD, 11), txt(centroidOf(P, A, B), "[PAB]", GRN, 11),
      cap(440, 360, "P = (α:β:γ) with α:β:γ = [PBC]:[PCA]:[PAB]")
    ]);
  })()];

  DIAGRAMS["affine-transformations"] = [(() => {
    // Left: an ellipse with an inscribed triangle. Right: the same triangle after
    // a one-axis scale turns the ellipse into a circle — area ratios unchanged.
    const Ec = [116, 158], erx = 84, ery = 48, Cc = [322, 150], R = 66;
    const angs = [-90, 150, 30];
    const ell = angs.map(a => [Ec[0] + erx * Math.cos(rad(a)), Ec[1] + ery * Math.sin(rad(a))]);
    const cir = angs.map(a => [Cc[0] + R * Math.cos(rad(a)), Cc[1] + R * Math.sin(rad(a))]);
    const ellipse = `<ellipse cx="${Ec[0]}" cy="${Ec[1]}" rx="${erx}" ry="${ery}" fill="none" stroke="${FNT}" stroke-width="1.5"/>`;
    const arrow = seg([214, 152], [252, 152], DIM, 2) +
      `<polyline points="246,147 252,152 246,157" fill="none" stroke="${DIM}" stroke-width="2"/>`;
    return wrap(420, 300, [
      ellipse, poly(ell, ACC, 1.8, ACCS),
      circ(Cc, R, FNT, 1.5), poly(cir, GLD, 1.8, GLDS),
      arrow, txt([233, 143], "scale", DIM, 11),
      txt(add(Ec, [0, ery + 22]), "ellipse", DIM, 11.5),
      txt(add(Cc, [0, R + 22]), "circle", DIM, 11.5),
      cap(420, 300, "one-axis scale: ellipse → circle; ratios of areas are unchanged")
    ]);
  })()];

  DIAGRAMS["pole-polar"] = [(() => {
    const O = [168, 165], R = 92, P = [372, 150];
    const [Ta, Tb] = tangentPoints(O, R, P);         // chord of contact = polar of P
    const S = [150, 100];                            // interior aim → secant crosses twice
    const [X, Y] = circleLineInts(O, R, P, S);
    const Q = lineInt(P, S, Ta, Tb);
    return wrap(430, 320, [
      circ(O, R), dot(O, DIM, 3),
      seg(P, Ta, DIM, 1.6), seg(P, Tb, DIM, 1.6),     // the two tangents
      seg(Ta, Tb, ACC, 2.2),                          // polar (chord of contact)
      seg(P, Y, GLD, 1.8),                            // secant PXY, through X and Q to Y
      dot(Ta, ACC, 3.5), dot(Tb, ACC, 3.5), dot(P, DIM, 4),
      dot(X, GLD, 3.5), dot(Y, GLD, 3.5), dot(Q, ACC, 4),
      txt(add(Ta, [10, -6]), "A", ACC, 12.5), txt(add(Tb, [10, 12]), "B", ACC, 12.5),
      txt(add(P, [12, 4]), "P", DIM, 13), txt(add(Q, [-2, -10]), "Q", ACC, 12),
      txt(add(X, [-12, -2]), "X", GLD, 12), txt(add(Y, [-4, 16]), "Y", GLD, 12),
      cap(430, 320, "polar of P = chord of contact AB;  (X, Y; P, Q) = −1")
    ]);
  })()];

  DIAGRAMS["directed-angles"] = [(() => {
    const O = [205, 168], R = 116;
    const A = onC(O, R, 200), B = onC(O, R, 340);     // chord AB (upper arc)
    const C = onC(O, R, 70), D = onC(O, R, 115);       // two viewpoints on the lower arc
    return wrap(430, 330, [
      circ(O, R),
      seg(A, B, DIM, 1.4, "5 4"),
      seg(C, A, ACC, 1.8), seg(C, B, ACC, 1.8),
      seg(D, A, GLD, 1.8), seg(D, B, GLD, 1.8),
      angleArc(C, A, B, 20, ACC), angleArc(D, A, B, 20, GLD),
      dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(C, ACC, 3.5), dot(D, GLD, 3.5),
      txt(add(away(A, O, 15), [0, 4]), "A", DIM, 12.5),
      txt(add(away(B, O, 15), [0, 4]), "B", DIM, 12.5),
      txt(add(away(C, O, 15), [0, 4]), "C", ACC, 12.5),
      txt(add(away(D, O, 15), [0, 4]), "D", GLD, 12.5),
      cap(430, 330, "∠(CA, CB) = ∠(DA, DB): one directed-angle test for every configuration")
    ]);
  })()];

  // Directed lengths: with the line BC pointing right, the foot D of the altitude from A lies
  // beyond B when the angle at B is obtuse, so the directed length BD is negative.
  DIAGRAMS["directed-lengths"] = [(() => {
    const y0 = 220, A = [100, 64], B = [180, y0], C = [372, y0], D = [A[0], y0];
    const arrow = (P, Q, col, w = 2.2) => { const d = norm(sub(Q, P)), q = perp(d);
      return seg(P, Q, col, w) + `<polygon points="${pf(Q)} ${pf(add(sub(Q, mul(d, 10)), mul(q, 5)))} ${pf(sub(sub(Q, mul(d, 10)), mul(q, 5)))}" fill="${col}"/>`; };
    const ok = (A[0] - B[0]) * (C[0] - B[0]) + (A[1] - B[1]) * (C[1] - B[1]) < 0 && D[0] < B[0];
    return wrap(430, 330, [
      arrow([34, y0], [412, y0], FNT, 1.4),
      poly([A, B, C], DIM, 2), seg(A, D, FNT, 1.5, "5 4"), rightAngle(D, A, C, 11),
      arrow([B[0], y0 + 30], [D[0], y0 + 30], GLD), arrow([B[0], y0 + 56], [C[0], y0 + 56], ACC),
      dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(C, DIM, 3.5), dot(D, GLD, 3.5),
      txt(add(A, [0, -12]), "A", DIM, 13), txt(add(B, [6, -10]), "B", DIM, 13), txt(add(C, [0, -12]), "C", DIM, 13), txt(add(D, [-14, -8]), "D", GLD, 13),
      txt([D[0] + 40, y0 + 48], "BD < 0", GLD, 12.5), txt([(B[0] + C[0]) / 2, y0 + 74], "BC > 0", ACC, 12.5),
      cap(430, 330, "With the line pointing right, directed lengths read off coordinates: BC is positive, and BD is negative because the angle at B is obtuse and the foot D lies beyond B." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["phantom-point"] = [(() => {
    // Two circles meet in ≤ 2 points; if X and X' are both the second common point
    // beyond the known K, they must coincide — the standard phantom-point closer.
    const O1 = [162, 168], O2 = [300, 168], R = 100;
    const d = dist(O1, O2), mx = (O1[0] + O2[0]) / 2;
    const hy = Math.sqrt(Math.max(0, R * R - (d / 2) * (d / 2)));
    const K = [mx, O1[1] - hy], X = [mx, O1[1] + hy];
    return wrap(430, 330, [
      circ(O1, R), circ(O2, R), dot(O1, DIM, 2.5), dot(O2, DIM, 2.5),
      seg(O1, O2, FNT, 1.2, "4 4"),
      dot(K, DIM, 3.5), dot(X, ACC, 5),
      txt(add(K, [0, -10]), "K", DIM, 12.5),
      txt(add(X, [14, 33]), "X = X′", ACC, 13),
      cap(430, 330, "X and X′ are both the second intersection of the two circles ⇒ X = X′")
    ]);
  })()];

  DIAGRAMS["area-method"] = [(() => {
    // The method's own move, not the single-cevian picture (that one belongs to cevian-area-ratio):
    // two cevians, the pieces as unknowns, one linear equation per base ratio. Area 24,
    // BD : DC = 1 : 2, E the midpoint of CA; the pieces come out 6, 2, 6 and 10.
    const D = lerp(B, C, 1 / 3), E = mid(C, A), P = lineInt(A, D, B, E);
    const ar = pts => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const T = ar([A, B, C]), u = x => 24 * x / T;
    const pieces = [u(ar([A, P, B])), u(ar([B, P, D])), u(ar([A, P, E])), u(ar([P, D, C, E]))];
    const ok = [6, 2, 6, 10].every((v, i) => Math.abs(pieces[i] - v) < 1e-9);
    return wrap(430, 330, [
      poly([A, P, B], ACC, 1, ACCS), poly([B, P, D], GLD, 1, GLDS), poly([A, P, E], GRN, 1, "rgba(76,195,138,0.13)"),
      poly([P, D, C, E], PUR, 1, "rgba(160,120,255,0.12)"),
      ABC(), seg(A, D, DIM, 2), seg(B, E, DIM, 2), seg(P, C, FNT, 1.3, "4 4"),
      dot(D, DIM, 3.5), dot(E, DIM, 3.5), dot(P, DIM, 3.5),
      txt(add(D, [0, 19]), "D", DIM, 12.5), txt(add(E, [12, 0]), "E", DIM, 12.5, "start"), txt(add(P, [-12, -6]), "P", DIM, 12.5, "end"),
      txt(add(centroidOf(A, P, B), [0, 5]), "6", ACC, 15), txt(add(centroidOf(B, P, D), [0, 5]), "2", GLD, 15),
      txt(add(centroidOf(A, P, E), [0, 5]), "6", GRN, 15), txt(add(centroidOf(P, D, C), [8, 12]), "10", PUR, 15),
      cap(430, 330, "Two cevians cut a triangle of area 24, with BD : DC = 1 : 2 and E the midpoint of CA. Each base ratio is a linear equation in the pieces: [ABD] = 8 and [ABE] = 12, and cutting the quadrilateral along PC gives [PDC] = 2[PBD] and [PEC] = [PEA]. Solving gives 6, 2, 6 and 10." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["apollonius-circle"] = [(() => {
    // A, B on a line; ratio k = 2. D divides AB internally 2:1, E externally 2:1;
    // DE is the diameter. P is a sample point on the circle with PA/PB = 2.
    const A = [120, 175], B = [240, 175], D = [200, 175], E = [360, 175];
    const Oc = [280, 175], r = 80, P = [280, 95];
    return wrap(450, 300, [
      seg([80, 175], [400, 175], FNT, 1.4),
      circ(Oc, r, ACC, 2, ACCS),
      seg(P, A, GLD, 1.6), seg(P, B, GLD, 1.6),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(D, ACC, 3.5), dot(E, ACC, 3.5), dot(P, ACC, 4.5),
      txt(add(A, [0, 20]), "A", DIM), txt(add(B, [-2, 20]), "B", DIM),
      txt(add(D, [10, -9]), "D", ACC, 12), txt(add(E, [8, 20]), "E", ACC, 12),
      txt(add(P, [0, -10]), "P", ACC),
      txt(add(mid(P, A), [-11, -1]), "2k", GLD, 11.5), txt(add(mid(P, B), [12, -1]), "k", GLD, 11.5),
      cap(450, 300, "PA : PB = 2 : 1 for all P on the circle; D, E divide AB internally & externally in that ratio")
    ]);
  })()];

  DIAGRAMS["pappus-centroid"] = [(() => {
    // A plane region (disk) at distance d from an axis; revolving it sweeps a torus.
    const axisX = 110, cy = 158, C = [270, cy], rgen = 46;
    return wrap(440, 300, [
      seg([axisX, 40], [axisX, 276], DIM, 2, "6 5"), txt([axisX, 28], "axis", DIM, 11),
      circ(C, rgen, ACC, 2, ACCS), dot(C, ACC, 4),
      txt(add(C, [0, -rgen - 9]), "region  A,  boundary L", ACC, 11),
      txt(add(C, [0, 18]), "centroid", ACC, 10),
      seg([axisX, cy], C, GLD, 1.8), txt(add(mid([axisX, cy], C), [0, -9]), "d", GLD, 14),
      dot([axisX, cy], DIM, 3),
      cap(440, 300, "revolve about the axis → V = 2πd·A, S = 2πd·L   (torus: V = 2π²Rr², S = 4π²Rr)")
    ]);
  })()];

  DIAGRAMS["triangle-half-angle-identities"] = [(() => {
    const I = incenterOf(A, B, C), O = circumcenterOf(A, B, C);
    const r = dist(I, foot(I, B, C)), R = dist(O, A);
    return wrap(430, 384, [
      circ(O, R, FNT, 1.4), circ(I, r, ACC, 1.8),
      triangle(), vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      dot(I, ACC, 3), txt(add(I, [11, 4]), "I", ACC, 11),
      dot(O, GLD, 3), txt(add(O, [11, 4]), "O", GLD, 11),
      cap(430, 384, "inradius r, circumradius R:  r = 4R sin(A/2) sin(B/2) sin(C/2)")
    ]);
  })()];

  DIAGRAMS["gergonne-nagel-points"] = [(() => {
    const I = incenterOf(A, B, C);
    const X = foot(I, B, C), Y = foot(I, C, A), Z = foot(I, A, B);
    const r = dist(I, X), Ge = lineInt(A, X, B, Y);
    return wrap(430, 340, [
      circ(I, r, FNT, 1.5), triangle(), vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      seg(A, X, ACC, 1.4), seg(B, Y, ACC, 1.4), seg(C, Z, ACC, 1.4),
      dot(X, GLD, 3), dot(Y, GLD, 3), dot(Z, GLD, 3),
      dot(Ge, ACC, 4.5), txt(add(Ge, [11, 4]), "Ge", ACC, 11),
      cap(430, 340, "Gergonne point: the cevians to the incircle touch points concur")
    ]);
  })()];

  DIAGRAMS["mollweides-formula"] = [(() => {
    // Extend BC past C by CE = b. Triangle ACE is isosceles, so its base angle at E is half the
    // exterior angle ACE = 180 - C... that is C/2 on the far side, and the Law of Sines in ABE
    // turns BE = a + b into cos((A - B)/2) against sin(C/2).
    const B = [30, 205], C = [190, 205], b = 110, A = onC(C, b, -120), E = [C[0] + b, 205];
    const ang = (V, P, Q) => { const d = Math.abs(Math.atan2(P[1] - V[1], P[0] - V[0]) - Math.atan2(Q[1] - V[1], Q[0] - V[0])); return (d > Math.PI ? 2 * Math.PI - d : d) * 180 / Math.PI; };
    const ok = Math.abs(ang(E, A, C) - ang(C, A, B) / 2) < 1e-6;
    return wrap(430, 262, [
      seg(B, E, DIM, 2), seg(A, B, DIM, 2), seg(A, C, GRN, 2.4), seg(C, E, GRN, 4), seg(A, E, GLD, 2.2),
      angleArc(C, A, B, 22, ACC), angleArc(E, A, C, 24, GLD),
      dot(C, DIM, 3.5), dot(E, GLD, 3.5),
      txt(add(A, [-4, -9]), "A", DIM, 13.5), txt(add(B, [-6, 18]), "B", DIM, 13.5), txt(add(C, [-4, 18]), "C", DIM, 13.5), txt(add(E, [6, 18]), "E", GLD, 13),
      txt(add(lerp(B, C, 0.5), [0, 18]), "a", DIM, 12.5), txt(add(lerp(A, C, 0.5), [14, -2]), "b", GRN, 12.5), txt(add(lerp(C, E, 0.5), [0, 18]), "b", GRN, 12.5),
      txt(add(lerp(A, B, 0.5), [-12, -4]), "c", DIM, 12.5), txt(add(C, [-26, -26]), "C", ACC, 11.5), txt(add(E, [-44, -6]), "C/2", GLD, 11.5),
      seg(add(B, [0, 38]), add(E, [0, 38]), FNT, 1.2), txt(add(lerp(B, E, 0.5), [0, 54]), "a + b", DIM, 12),
      cap(430, 262, "extend BC by CE = b: triangle ACE is isosceles with ∠E = C/2, and the Law of Sines in ABE gives (a + b)/cos((A−B)/2) = c/sin(C/2)" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["morleys-theorem"] = [(() => {
    function tris(P, Q, R) {
      const u = Math.atan2(Q[1] - P[1], Q[0] - P[0]);
      let dv = Math.atan2(R[1] - P[1], R[0] - P[0]) - u;
      while (dv > Math.PI) dv -= 2 * Math.PI;
      while (dv < -Math.PI) dv += 2 * Math.PI;
      return [u + dv / 3, u + 2 * dv / 3];
    }
    const far = (P, ang) => [P[0] + Math.cos(ang) * 600, P[1] + Math.sin(ang) * 600];
    const [a1, a2] = tris(A, B, C), [b1, b2] = tris(B, C, A), [c1, c2] = tris(C, A, B);
    const PA = lineInt(B, far(B, b1), C, far(C, c2));
    const PB = lineInt(C, far(C, c1), A, far(A, a2));
    const PC = lineInt(A, far(A, a1), B, far(B, b2));
    return wrap(430, 330, [
      triangle(), vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      seg(B, PA, FNT, 1), seg(C, PA, FNT, 1), seg(C, PB, FNT, 1), seg(A, PB, FNT, 1), seg(A, PC, FNT, 1), seg(B, PC, FNT, 1),
      poly([PA, PB, PC], ACC, 2, ACCS),
      dot(PA, ACC, 3.5), dot(PB, ACC, 3.5), dot(PC, ACC, 3.5),
      cap(430, 330, "adjacent angle trisectors meet at an equilateral triangle (Morley)")
    ]);
  })()];

  DIAGRAMS["newtons-line"] = [(() => {
    const P = [80, 92], Q = [362, 70], R = [332, 268], S = [112, 250], cen = [220, 170];
    const M1 = mid(P, R), M2 = mid(Q, S), d = norm(sub(M2, M1));
    return wrap(430, 320, [
      poly([P, Q, R, S], DIM, 2),
      seg(P, R, FNT, 1.4, "5 4"), seg(Q, S, FNT, 1.4, "5 4"),
      seg(add(M1, mul(d, -110)), add(M2, mul(d, 110)), ACC, 1.6),
      dot(M1, ACC, 4), dot(M2, ACC, 4),
      txt(add(M1, [-2, -10]), "M₁", ACC, 11), txt(add(M2, [10, -6]), "M₂", ACC, 11),
      txt(away(P, cen, 15), "A", DIM), txt(away(Q, cen, 15), "B", DIM), txt(away(R, cen, 15), "C", DIM), txt(away(S, cen, 15), "D", DIM),
      cap(430, 320, "midpoints of the diagonals lie on the Newton–Gauss line")
    ]);
  })()];

  DIAGRAMS["convex-position"] = [(() => {
    const hull = [[90, 250], [180, 92], [322, 112], [362, 240], [212, 292]];
    const inner = [[205, 195], [272, 205]];
    return wrap(430, 330, [
      poly(hull, ACC, 2, ACCS)
    ].concat(hull.map(p => dot(p, ACC, 4.5)))
      .concat(inner.map(p => dot(p, DIM, 4)))
      .concat([cap(430, 330, "hull vertices are in convex position; interior points are not")]));
  })()];

  DIAGRAMS["sylvester-gallai"] = [(() => {
    const top = [[95, 125], [212, 125], [329, 125]], bot = [[152, 245], [272, 245]];
    return wrap(430, 340, [
      seg([70, 125], [352, 125], FNT, 1.4),
      seg([132, 245], [292, 245], FNT, 1.4),
      seg(bot[0], top[2], ACC, 2)
    ].concat(top.map(p => dot(p, DIM, 4.5))).concat(bot.map(p => dot(p, DIM, 4.5)))
      .concat([dot(bot[0], ACC, 5), dot(top[2], ACC, 5),
        txt([260, 203], "ordinary line", ACC, 11),
        cap(430, 340, "not all collinear ⇒ some line passes through exactly two points")]));
  })()];

  DIAGRAMS["hellys-theorem"] = [(() => {
    const c1 = [165, 150], c2 = [262, 150], c3 = [212, 234], r = 94, cp = [212, 165];
    return wrap(430, 336, [
      circ(c1, r, ACC, 1.8, ACCS), circ(c2, r, GLD, 1.8, GLDS),
      circ(c3, r, GRN, 1.8, "rgba(76,195,138,0.13)"),
      dot(cp, DIM, 5), txt(add(cp, [0, 21]), "common point", DIM, 10),
      cap(430, 336, "every 3 convex sets meet ⇒ all meet (Helly, in the plane)")
    ]);
  })()];

  DIAGRAMS["minkowski-lattice"] = [(() => {
    const O = [215, 165], step = 44, pts = [];
    for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) pts.push(dot([O[0] + i * step, O[1] + j * step], FNT, 2.5));
    const ell = `<ellipse cx="${O[0]}" cy="${O[1]}" rx="96" ry="60" fill="${ACCS}" stroke="${ACC}" stroke-width="2"/>`;
    const Pt = [O[0] + step, O[1]];
    return wrap(430, 330, pts.concat([
      ell, dot(O, DIM, 3.5), txt(add(O, [-6, -9]), "O", DIM, 11),
      dot(Pt, ACC, 5), txt(add(Pt, [10, -8]), "lattice pt", ACC, 10.5),
      cap(430, 330, "centrally symmetric, area > 4 ⇒ a nonzero lattice point inside")
    ]));
  })()];

  // ---------- Added: advanced geometry ----------
  const vdot = (p, q) => p[0] * q[0] + p[1] * q[1];
  const farFrom = (pair, p) => (dist(pair[0], p) > dist(pair[1], p) ? pair[0] : pair[1]);

  DIAGRAMS["isogonal-conjugate"] = [(() => {
    const P = [200, 172];
    const reflectDir = (v, u) => sub(mul(u, 2 * vdot(v, u)), v);
    const biseA = norm(add(norm(sub(B, A)), norm(sub(C, A))));
    const biseB = norm(add(norm(sub(A, B)), norm(sub(C, B))));
    const rA = reflectDir(norm(sub(P, A)), biseA);
    const rB = reflectDir(norm(sub(P, B)), biseB);
    const Ps = lineInt(A, add(A, rA), B, add(B, rB));
    return wrap(430, 330, [
      triangle(),
      seg(A, P, ACC, 1.6, "4 3"), seg(B, P, ACC, 1.6, "4 3"), seg(C, P, ACC, 1.6, "4 3"),
      seg(A, Ps, GLD, 1.6, "4 3"), seg(B, Ps, GLD, 1.6, "4 3"), seg(C, Ps, GLD, 1.6, "4 3"),
      angleArc(A, B, P, 30, ACC), angleArc(A, Ps, C, 30, GLD),
      dot(P, ACC, 5), dot(Ps, GLD, 5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(P, [-6, 16]), "P", ACC, 13), txt(add(Ps, [12, 4]), "P*", GLD, 13),
      cap(430, 330, "Reflecting each cevian across its angle bisector carries P to its isogonal conjugate P*: here ∠BAP = ∠CAP* (and likewise at B, C).")
    ]);
  })()];

  DIAGRAMS["pedal-triangle"] = [(() => {
    const P = [206, 168];
    const Fa = foot(P, B, C), Fb = foot(P, C, A), Fc = foot(P, A, B);
    return wrap(430, 330, [
      triangle(),
      seg(P, Fa, FNT, 1.4, "4 3"), seg(P, Fb, FNT, 1.4, "4 3"), seg(P, Fc, FNT, 1.4, "4 3"),
      poly([Fa, Fb, Fc], ACC, 2, ACCS),
      dot(Fa, ACC, 3.5), dot(Fb, ACC, 3.5), dot(Fc, ACC, 3.5), dot(P, GLD, 5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(P, [12, 4]), "P", GLD, 13),
      cap(430, 330, "The feet of the perpendiculars from P form its pedal triangle, with area |R² − OP²|/(4R²)·[ABC]; when P is on the circumcircle it flattens to the Simson line.")
    ]);
  })()];

  DIAGRAMS["reims-theorem"] = [(() => {
    const O1 = [162, 178], r1 = 100, O2 = [300, 190], r2 = 104;
    const d = dist(O1, O2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a);
    const base = add(O1, mul(norm(sub(O2, O1)), a)), nrm = norm(perp(sub(O2, O1)));
    const P = add(base, mul(nrm, h)), Q = sub(base, mul(nrm, h));
    const dir1 = norm([0.55, -1]), dir2 = norm([0.9, 1]);
    const Ap = farFrom(circleLineInts(O1, r1, P, add(P, dir1)), P);
    const Cp = farFrom(circleLineInts(O2, r2, P, add(P, dir1)), P);
    const Bp = farFrom(circleLineInts(O1, r1, Q, add(Q, dir2)), Q);
    const Dp = farFrom(circleLineInts(O2, r2, Q, add(Q, dir2)), Q);
    return wrap(440, 360, [
      circ(O1, r1, FNT, 1.5), circ(O2, r2, FNT, 1.5),
      seg(Ap, Cp, DIM, 1.6), seg(Bp, Dp, DIM, 1.6),
      seg(Ap, Bp, ACC, 2.4), seg(Cp, Dp, ACC, 2.4),
      dot(P, GLD, 4.5), dot(Q, GLD, 4.5),
      dot(Ap, ACC), dot(Bp, ACC), dot(Cp, ACC), dot(Dp, ACC),
      txt(add(Ap, [-12, -4]), "A", DIM, 13), txt(add(Cp, [10, -2]), "C", DIM, 13),
      txt(add(Bp, [-12, 8]), "B", DIM, 13), txt(add(Dp, [10, 10]), "D", DIM, 13),
      txt(add(P, [4, -10]), "P", GLD, 13), txt(add(Q, [4, 16]), "Q", GLD, 13),
      cap(440, 360, "Two circles meet at P, Q. A line through P gives A, C and a line through Q gives B, D. Then AB is parallel to CD (Reim's theorem).")
    ]);
  })()];

  DIAGRAMS["mixtilinear-incircle"] = [(() => {
    const Am = [205, 72], Bm = [92, 250], Cm = [332, 244];
    const O = circumcenterOf(Am, Bm, Cm), R = dist(O, Am), I = incenterOf(Am, Bm, Cm);
    const uA = norm(add(norm(sub(Bm, Am)), norm(sub(Cm, Am))));
    const cosA = vdot(norm(sub(Bm, Am)), norm(sub(Cm, Am))), halfA = Math.acos(cosA) / 2;
    const sinH = Math.sin(halfA), cosH = Math.cos(halfA), w = sub(Am, O);
    const t = (-2 * R * sinH - 2 * vdot(w, uA)) / (cosH * cosH);
    const K = add(Am, mul(uA, t)), rho = t * sinH;
    const T = add(O, mul(norm(sub(K, O)), R));
    const Tc = foot(K, Am, Bm), Tb = foot(K, Am, Cm);
    const M0 = farFrom(circleLineInts(O, R, Am, add(Am, uA)), Am), Marc = sub(mul(O, 2), M0);
    return wrap(440, 400, [
      circ(O, R, FNT, 1.5),
      poly([Am, Bm, Cm], DIM, 2),
      circ(K, rho, ACC, 1.8, ACCS),
      seg(T, Marc, GLD, 1.6, "5 4"),
      dot(Tb, ACC, 3.5), dot(Tc, ACC, 3.5), dot(T, GLD, 5), dot(I, GRN, 5), dot(Marc, DIM, 3.5),
      txt(add(away(Am, O, 15), [0, 3]), "A", DIM, 13.5), txt(add(away(Bm, O, 15), [0, 6]), "B", DIM, 13.5),
      txt(add(away(Cm, O, 15), [0, 6]), "C", DIM, 13.5),
      txt(add(T, [10, -2]), "T", GLD, 13), txt(add(I, [10, 4]), "I", GRN, 13),
      cap(440, 400, "The A-mixtilinear incircle touches AB, AC and the circumcircle at T; T, the incenter I, and the midpoint of arc BAC are collinear (dashed).")
    ]);
  })()];

  DIAGRAMS["orthic-triangle"] = [(() => {
    const H = orthocenterOf(A, B, C);
    const Fa = foot(A, B, C), Fb = foot(B, C, A), Fc = foot(C, A, B);
    return wrap(430, 340, [
      triangle(),
      seg(A, Fa, FNT, 1.4, "4 3"), seg(B, Fb, FNT, 1.4, "4 3"), seg(C, Fc, FNT, 1.4, "4 3"),
      poly([Fa, Fb, Fc], ACC, 2, ACCS),
      dot(Fa, ACC, 3.5), dot(Fb, ACC, 3.5), dot(Fc, ACC, 3.5), dot(H, GLD, 4.5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"), txt(add(H, [11, 4]), "H", GLD, 13),
      cap(430, 340, "The altitude feet form the orthic triangle (blue); the orthocenter H is its incenter, and it is the least-perimeter inscribed triangle.")
    ]);
  })()];

  DIAGRAMS["medial-triangle"] = [(() => {
    const Ma = mid(B, C), Mb = mid(C, A), Mc = mid(A, B);
    return wrap(430, 340, [
      triangle(),
      poly([Ma, Mb, Mc], ACC, 2, ACCS),
      dot(Ma, ACC, 3.5), dot(Mb, ACC, 3.5), dot(Mc, ACC, 3.5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      cap(430, 340, "Side midpoints form the medial triangle, similar to ABC with ratio ½, a quarter of the area, cutting it into four congruent triangles.")
    ]);
  })()];

  DIAGRAMS["contact-triangle"] = [(() => {
    const I = incenterOf(A, B, C);
    const Ta = foot(I, B, C), Tb = foot(I, C, A), Tc = foot(I, A, B), r = dist(I, Ta);
    const Ge = lineInt(A, Ta, B, Tb);
    return wrap(430, 340, [
      triangle(),
      circ(I, r, ACC, 1.5),
      seg(A, Ta, FNT, 1.3, "4 3"), seg(B, Tb, FNT, 1.3, "4 3"), seg(C, Tc, FNT, 1.3, "4 3"),
      poly([Ta, Tb, Tc], GLD, 2, GLDS),
      dot(Ta, GLD, 3.5), dot(Tb, GLD, 3.5), dot(Tc, GLD, 3.5), dot(I, ACC, 2.5), dot(Ge, GRN, 4.5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"), txt(add(Ge, [10, 4]), "Ge", GRN, 12.5),
      cap(430, 340, "The incircle touch points form the contact triangle (gold); the cevians to them meet at the Gergonne point (green).")
    ]);
  })()];

  DIAGRAMS["perp-to-angle-bisector"] = [(() => {
    const uA = norm(add(norm(sub(B, A)), norm(sub(C, A))));   // A-bisector direction (inward)
    const bisEnd = add(A, mul(uA, 250));
    const P = foot(B, A, bisEnd);            // foot of perpendicular from B to the bisector
    const Bp = sub(mul(P, 2), B);            // reflection of B over the bisector (lands on AC)
    const M = mid(B, C);
    return wrap(430, 340, [
      triangle(),
      seg(A, bisEnd, GLD, 1.5),              // angle bisector
      seg(B, Bp, ACC, 2),                    // perpendicular, doubled to B'
      rightAngle(P, A, B, 11),
      seg(P, M, GRN, 2, "5 4"),              // midline PM ∥ AC
      dot(P, ACC, 4), dot(Bp, GLD, 4.5), dot(M, GRN, 4), dot(B, DIM, 3.5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(Bp, [8, 4]), "B′", GLD, 12.5), txt(add(P, [-6, -8]), "F", ACC, 12.5), txt(add(M, [2, 18]), "M", GRN, 12.5),
      cap(430, 340, "Drop a perpendicular from B to the A-bisector and double it: B reflects to B′ on AC (AB′ = AB). The foot F and the midpoint M give FM parallel to AC with FM = |b − c|/2.")
    ]);
  })()];

  // ---------- Added: inscribed angle, Pick, projective & new theorems ----------

  DIAGRAMS["inscribed-angle-theorem"] = [(() => {
    const cen = [220, 185], R = 120;
    const Bp = onC(cen, R, 205), Cp = onC(cen, R, 335), Ap = onC(cen, R, 78);
    return wrap(440, 340, [
      circ(cen, R, FNT, 1.5),
      seg(Ap, Bp, ACC, 2), seg(Ap, Cp, ACC, 2),
      seg(cen, Bp, GLD, 1.8), seg(cen, Cp, GLD, 1.8),
      angleArc(Ap, Bp, Cp, 26, ACC), txt(add(Ap, [0, 30]), "θ", ACC, 13),
      angleArc(cen, Bp, Cp, 28, GLD), txt(add(cen, [0, 46]), "2θ", GLD, 13),
      dot(cen, DIM, 3.5), txt(add(cen, [-4, -10]), "O", DIM),
      dot(Ap, "var(--text)", 4.5), dot(Bp, DIM, 3.5), dot(Cp, DIM, 3.5),
      txt(add(Ap, [0, -12]), "A", "var(--text)"), txt(add(Bp, [-14, 4]), "B", DIM), txt(add(Cp, [14, 4]), "C", DIM),
      cap(440, 340, "the inscribed angle at A is half the central angle at O subtending the same arc BC")
    ]);
  })()];

  DIAGRAMS["picks-theorem"] = [(() => {
    const st = 32, ox = 70, oy = 284, GW = 8, GH = 6;
    const gp = (i, j) => [ox + i * st, oy - j * st];
    const VL = [[1, 1], [6, 1], [6, 3], [4, 5], [1, 4]];
    const onSeg = (p, a, b) => {
      const cr = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
      if (cr !== 0) return false;
      return Math.min(a[0], b[0]) <= p[0] && p[0] <= Math.max(a[0], b[0]) &&
             Math.min(a[1], b[1]) <= p[1] && p[1] <= Math.max(a[1], b[1]);
    };
    const onBnd = p => VL.some((v, k) => onSeg(p, v, VL[(k + 1) % VL.length]));
    const inPoly = p => {
      let c = false;
      for (let k = 0, l = VL.length - 1; k < VL.length; l = k++) {
        const xi = VL[k][0], yi = VL[k][1], xj = VL[l][0], yj = VL[l][1];
        if (((yi > p[1]) !== (yj > p[1])) && (p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi)) c = !c;
      }
      return c;
    };
    const parts = [];
    for (let i = 0; i <= GW; i++) for (let j = 0; j <= GH; j++) parts.push(dot(gp(i, j), FNT, 1.6));
    parts.push(poly(VL.map(v => gp(v[0], v[1])), ACC, 2, ACCS));
    for (let i = 0; i <= GW; i++) for (let j = 0; j <= GH; j++) {
      if (onBnd([i, j])) parts.push(dot(gp(i, j), GLD, 4));
      else if (inPoly([i, j])) parts.push(dot(gp(i, j), GRN, 4));
    }
    parts.push(cap(400, 330, "A = I + B/2 − 1.  Interior I = 11 (green), boundary B = 13 (gold), so A = 11 + 6.5 − 1 = 16.5"));
    return wrap(400, 330, parts);
  })()];

  DIAGRAMS["ngon-vertex-distance-product"] = [(() => {
    const cen = [225, 190], R = 125, n = 6;
    const V = [];
    for (let k = 0; k < n; k++) V.push(onC(cen, R, -90 + 360 * k / n));
    const P = onC(cen, R, -90 + 180 / n);        // midpoint of arc V0V1
    return wrap(450, 350, [
      circ(cen, R, FNT, 1.4),
      poly(V, DIM, 1.6),
      ...V.map(v => seg(P, v, ACC, 1.5)),
      ...V.map(v => dot(v, DIM, 3.5)),
      dot(cen, FNT, 2.5),
      dot(P, GLD, 5.5), txt(add(P, [12, 14]), "P", GLD, 13),
      cap(450, 350, "P at an arc midpoint: the product PV₁···PVₙ reaches its maximum 2Rⁿ (it is 0 when P is a vertex)")
    ]);
  })()];

  DIAGRAMS["inversion-properties"] = [(() => {
    const O = [150, 178], r = 108;
    const L1 = [300, 44], L2 = [300, 322];
    const F = foot(O, L1, L2);
    const inv = p => add(O, mul(sub(p, O), r * r / (dist(O, p) * dist(O, p))));
    const Fs = inv(F), ccen = mid(O, Fs), crad = dist(O, Fs) / 2;
    const P = [300, 92], Ps = inv(P);
    return wrap(460, 340, [
      circ(O, r, GLD, 1.8, GLDS, "6 4"),
      seg(L1, L2, ACC, 2),
      circ(ccen, crad, GRN, 1.8),
      dot(O, DIM, 4), txt(add(O, [-6, 18]), "O", DIM, 12.5),
      dot(F, ACC, 3.5), dot(Fs, GRN, 3.5),
      seg(O, P, FNT, 1.2, "4 3"),
      dot(P, ACC, 4.5), dot(Ps, GRN, 4.5),
      txt(add(P, [12, 2]), "P", ACC, 12), txt(add(Ps, [-4, -12]), "P*", GRN, 12),
      txt([314, 60], "line ℓ", ACC, 12),
      txt(add(ccen, [4, -crad - 24]), "image circle", GRN, 11.5),
      cap(460, 340, "a line not through O inverts to a circle through O; OP · OP* = r² and angles are preserved")
    ]);
  })()];

  DIAGRAMS["brianchon-theorem"] = [(() => {
    const cen = [230, 195], R = 92;
    const ang = [-78, -18, 46, 112, 178, 244];
    const tan = a => { const t = onC(cen, R, a), d = [-Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)]; return [t, add(t, d)]; };
    const TL = ang.map(tan), T = ang.map(a => onC(cen, R, a));
    const V = ang.map((a, i) => lineInt(TL[i][0], TL[i][1], TL[(i + 1) % 6][0], TL[(i + 1) % 6][1]));
    const Pt = lineInt(V[0], V[3], V[1], V[4]);
    return wrap(460, 390, [
      circ(cen, R, FNT, 1.5, GLDS),
      poly(V, DIM, 1.8),
      seg(V[0], V[3], ACC, 1.8), seg(V[1], V[4], ACC, 1.8), seg(V[2], V[5], ACC, 1.8),
      ...T.map(t => dot(t, GLD, 3)),
      ...V.map(v => dot(v, DIM, 3.5)),
      dot(Pt, "var(--text)", 5),
      gapLabel(Pt, V, "P", "var(--text)", 13, 15),
      cap(460, 390, "hexagon circumscribed about a conic (each side tangent): the three main diagonals meet in one point, the Brianchon point P")
    ]);
  })()];

  DIAGRAMS["desargues-theorem"] = [(() => {
    // Built in plain coordinates with O at the origin, then fitted to the canvas, so the two
    // triangles stay well apart and every side line can be followed to its point on the axis.
    const raw0 = { A: [2.97, -0.12], B: [1.27, 0.37], C: [2.24, -1.27] }, k = { A: 1.97, B: 2.99, C: 1.61 };
    const raw = { O: [0, 0], A: raw0.A, B: raw0.B, C: raw0.C,
      Ap: mul(raw0.A, k.A), Bp: mul(raw0.B, k.B), Cp: mul(raw0.C, k.C) };
    raw.X = lineInt(raw.A, raw.B, raw.Ap, raw.Bp); raw.Y = lineInt(raw.B, raw.C, raw.Bp, raw.Cp); raw.Z = lineInt(raw.C, raw.A, raw.Cp, raw.Ap);
    const W = 470, H = 360, m = 34, ks = Object.keys(raw);
    const xs = ks.map(q => raw[q][0]), ys = ks.map(q => raw[q][1]);
    const sc = Math.min((W - 2 * m) / (Math.max(...xs) - Math.min(...xs)), (H - 2 * m) / (Math.max(...ys) - Math.min(...ys)));
    const ox = (W - sc * (Math.max(...xs) - Math.min(...xs))) / 2, oy = (H - sc * (Math.max(...ys) - Math.min(...ys))) / 2;
    const P = {}; ks.forEach(q => { P[q] = [ox + (raw[q][0] - Math.min(...xs)) * sc, oy + (raw[q][1] - Math.min(...ys)) * sc]; });
    const { O, A, B, C, Ap, Bp, Cp, X, Y, Z } = P;
    // A side is solid between its vertices and dashed from the nearer vertex out to its axis point.
    const ext = (U, V, T, c) => seg(dist(U, T) < dist(V, T) ? U : V, T, c, 1.2, "5 4");
    const cross = (sub(Y, X)[0] * sub(Z, X)[1] - sub(Y, X)[1] * sub(Z, X)[0]) / dist(X, Y);
    const ok = Math.abs(cross) < 0.5;
    const ends = [X, Y, Z].sort((u, v) => u[0] - v[0] || u[1] - v[1]);
    const g = centroidOf(A, B, C), gp = centroidOf(Ap, Bp, Cp);
    const nrm = norm(perp(sub(ends[2], ends[0])));
    return wrap(W, H, [
      seg(O, Ap, FNT, 1, "3 3"), seg(O, Bp, FNT, 1, "3 3"), seg(O, Cp, FNT, 1, "3 3"),
      seg(lerp(ends[0], ends[2], -0.08), lerp(ends[0], ends[2], 1.08), GRN, 2),
      ext(A, B, X, ACC), ext(B, C, Y, ACC), ext(C, A, Z, ACC),
      ext(Ap, Bp, X, GLD), ext(Bp, Cp, Y, GLD), ext(Cp, Ap, Z, GLD),
      poly([A, B, C], ACC, 2), poly([Ap, Bp, Cp], GLD, 2),
      dot(O, "var(--text)", 4.5), txt(add(O, [-12, 4]), "O", "var(--text)", 12.5),
      dot(X, GRN, 4), dot(Y, GRN, 4), dot(Z, GRN, 4),
      ...[["X", X], ["Y", Y], ["Z", Z]].map(([n, q]) => txt(add(q, mul(nrm, 14)), n, GRN, 12)),
      dot(A, ACC, 3.5), dot(B, ACC, 3.5), dot(C, ACC, 3.5),
      dot(Ap, GLD, 3.5), dot(Bp, GLD, 3.5), dot(Cp, GLD, 3.5),
      txt(add(away(A, g, 13), [0, 4]), "A", ACC, 12), txt(add(away(B, g, 13), [0, 4]), "B", ACC, 12), txt(add(away(C, g, 13), [0, 4]), "C", ACC, 12),
      txt(add(away(Ap, gp, 14), [0, 4]), "A′", GLD, 12), txt(add(away(Bp, gp, 14), [0, 4]), "B′", GLD, 12), txt(add(away(Cp, gp, 14), [0, 4]), "C′", GLD, 12),
      cap(W, H, "AA′, BB′, CC′ meet at O, so the side pairs AB and A′B′, BC and B′C′, CA and C′A′ meet at three points X, Y, Z on one line, the axis (green). The sides are dashed where they are extended to the axis." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["cross-ratio"] = [(() => {
    const O = [225, 52];
    const A = [80, 250], B = [160, 250], C = [262, 250], D = [372, 250];
    const l2a = [45, 150], l2b = [420, 118];
    const proj = p => lineInt(O, p, l2a, l2b);
    const A2 = proj(A), B2 = proj(B), C2 = proj(C), D2 = proj(D);
    return wrap(460, 300, [
      seg([40, 250], [420, 250], DIM, 2), seg(l2a, l2b, DIM, 2),
      seg(O, A, ACC, 1.2), seg(O, B, ACC, 1.2), seg(O, C, ACC, 1.2), seg(O, D, ACC, 1.2),
      dot(O, "var(--text)", 4.5), txt(add(O, [0, -10]), "O", "var(--text)", 12),
      dot(A, GLD, 4), dot(B, GLD, 4), dot(C, GLD, 4), dot(D, GLD, 4),
      txt(add(A, [0, 20]), "A", GLD, 12), txt(add(B, [0, 20]), "B", GLD, 12), txt(add(C, [0, 20]), "C", GLD, 12), txt(add(D, [0, 20]), "D", GLD, 12),
      dot(A2, GRN, 3.5), dot(B2, GRN, 3.5), dot(C2, GRN, 3.5), dot(D2, GRN, 3.5),
      txt(add(A2, [-4, -9]), "A'", GRN, 11), txt(add(B2, [-4, -9]), "B'", GRN, 11), txt(add(C2, [-2, -9]), "C'", GRN, 11), txt(add(D2, [2, -9]), "D'", GRN, 11),
      cap(460, 300, "(A,B;C,D) = (A',B';C',D'): every projection from O preserves the cross-ratio")
    ]);
  })()];

  DIAGRAMS["harmonic-bundle"] = [(() => {
    const y = 158, A = [90, y], B = [300, y], M = mid(A, B), MA = dist(A, M);
    const MC = 70, C = [M[0] + MC, y], MD = MA * MA / MC, D = [M[0] + MD, y];
    return wrap(470, 300, [
      circ(M, MA, FNT, 1.2, "none", "5 4"),
      seg([60, y], [D[0] + 34, y], DIM, 2),
      dot(A, ACC, 4), dot(B, ACC, 4), dot(M, FNT, 3), dot(C, GLD, 4.5), dot(D, GLD, 4.5),
      txt(add(A, [0, 22]), "A", ACC, 12), txt(add(B, [-4, 22]), "B", ACC, 12),
      txt(add(M, [0, 22]), "M", FNT, 11), txt(add(C, [4, 22]), "C", GLD, 12), txt(add(D, [0, 22]), "D", GLD, 12),
      cap(470, 300, "(A,B;C,D) = −1: C divides AB internally and D externally in the same ratio, so MA² = MC · MD")
    ]);
  })()];

  DIAGRAMS["isotomic-conjugate"] = [(() => {
    const P = add(add(mul(A, 0.32), mul(B, 0.42)), mul(C, 0.26));
    const D = lineInt(A, P, B, C), E = lineInt(B, P, C, A), F = lineInt(C, P, A, B);
    const refl = (x, m) => sub(mul(m, 2), x);
    const Dp = refl(D, mid(B, C)), Ep = refl(E, mid(C, A)), Fp = refl(F, mid(A, B));
    const Ps = lineInt(A, Dp, B, Ep);
    return wrap(440, 340, [
      ABC(),
      seg(A, D, ACC, 1.5), seg(B, E, ACC, 1.5), seg(C, F, ACC, 1.5),
      seg(A, Dp, GLD, 1.8), seg(B, Ep, GLD, 1.8), seg(C, Fp, GLD, 1.8),
      dot(mid(B, C), FNT, 2.5), dot(mid(C, A), FNT, 2.5), dot(mid(A, B), FNT, 2.5),
      dot(D, ACC, 3), dot(E, ACC, 3), dot(F, ACC, 3),
      dot(Dp, GLD, 3.5), dot(Ep, GLD, 3.5), dot(Fp, GLD, 3.5),
      dot(P, ACC, 5), txt(add(P, [11, 4]), "P", ACC, 12.5),
      dot(Ps, GLD, 5), txt(add(Ps, [11, 4]), "P*", GLD, 12.5),
      cap(440, 340, "reflect each cevian foot over the midpoint of its side; the new cevians meet at the isotomic conjugate P*")
    ]);
  })()];

  DIAGRAMS["excentral-triangle"] = [(() => {
    const mA = [0, -80], mB = [-96, 58], mC = [86, 66];
    const a = dist(mB, mC), b = dist(mC, mA), c = dist(mA, mB);
    const ex = (sa, sb, sc) => mul(add(add(mul(mA, sa), mul(mB, sb)), mul(mC, sc)), 1 / (sa + sb + sc));
    const IA = ex(-a, b, c), IB = ex(a, -b, c), IC = ex(a, b, -c), I = ex(a, b, c);
    const pts = [mA, mB, mC, IA, IB, IC];
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
    const W = 460, H = 380, m = 46;
    const s = Math.min((W - 2 * m) / (maxx - minx), (H - 2 * m) / (maxy - miny));
    const tx = p => [m + (p[0] - minx) * s + (W - 2 * m - (maxx - minx) * s) / 2, m + (p[1] - miny) * s];
    const A1 = tx(mA), B1 = tx(mB), C1 = tx(mC), ia = tx(IA), ib = tx(IB), ic = tx(IC), ii = tx(I);
    const subL = (base, s2) => base + '<tspan dy="4" font-size="9">' + s2 + '</tspan>';
    return wrap(W, H, [
      poly([ia, ib, ic], GLD, 2),
      poly([A1, B1, C1], DIM, 2),
      seg(ia, A1, ACC, 1.3, "4 3"), seg(ib, B1, ACC, 1.3, "4 3"), seg(ic, C1, ACC, 1.3, "4 3"),
      dot(ia, GLD, 4.5), dot(ib, GLD, 4.5), dot(ic, GLD, 4.5),
      dot(A1, DIM, 3.5), dot(B1, DIM, 3.5), dot(C1, DIM, 3.5),
      dot(ii, "var(--text)", 4.5), txt(add(ii, [12, 4]), "I", "var(--text)", 12.5),
      txt(add(ia, [0, 18]), subL("I", "A"), GLD, 12.5), txt(add(ib, [-14, -6]), subL("I", "B"), GLD, 12.5), txt(add(ic, [16, -6]), subL("I", "C"), GLD, 12.5),
      txt(add(A1, [10, 4]), "A", DIM, 11.5), txt(add(B1, [12, 4]), "B", DIM, 11.5), txt(add(C1, [-12, 4]), "C", DIM, 11.5),
      cap(W, H, "the three excenters form the excentral triangle; ABC is its orthic triangle and the incenter I is its orthocenter")
    ]);
  })()];

  DIAGRAMS["complete-quadrilateral-miquel"] = [(() => {
    const lines = [[[-55, 117], [525, 273]], [[175, -102], [380, 462]], [[337, -99], [-7, 392]], [[545, 227], [-46, 331]]];
    const X = (i, j) => lineInt(lines[i][0], lines[i][1], lines[j][0], lines[j][1]);
    const P01 = X(0, 1), P02 = X(0, 2), P03 = X(0, 3), P12 = X(1, 2), P13 = X(1, 3), P23 = X(2, 3);
    const o0 = circumcenterOf(P12, P13, P23), o1 = circumcenterOf(P02, P03, P23),
          o2 = circumcenterOf(P01, P03, P13), o3 = circumcenterOf(P01, P02, P12);
    const r0 = dist(o0, P12), r1c = dist(o1, P02), r2c = dist(o2, P01), r3 = dist(o3, P01);
    const circInts = (oa, ra, ob, rb) => {
      const d = dist(oa, ob), aa = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ra * ra - aa * aa));
      const u = norm(sub(ob, oa)), base = add(oa, mul(u, aa)), pp = perp(u);
      return [add(base, mul(pp, h)), sub(base, mul(pp, h))];
    };
    const cc = circInts(o0, r0, o3, r3);
    const M0 = dist(cc[0], P12) > dist(cc[1], P12) ? cc[0] : cc[1];
    // Fit the four circles (not the lines) to the canvas, then draw each line only a little past
    // its outermost meeting points, so no circle is cut off and no line runs on for nothing.
    const cs = [[o0, r0], [o1, r1c], [o2, r2c], [o3, r3]];
    const lo = [Math.min(...cs.map(c => c[0][0] - c[1])), Math.min(...cs.map(c => c[0][1] - c[1]))];
    const hi = [Math.max(...cs.map(c => c[0][0] + c[1])), Math.max(...cs.map(c => c[0][1] + c[1]))];
    const W = 470, H = 400, m = 10, k = Math.min((W - 2 * m) / (hi[0] - lo[0]), (H - 2 * m) / (hi[1] - lo[1]));
    const T = q => [(W - k * (hi[0] - lo[0])) / 2 + (q[0] - lo[0]) * k, (H - k * (hi[1] - lo[1])) / 2 + (q[1] - lo[1]) * k];
    const meets = [[P01, P02, P03], [P01, P12, P13], [P02, P12, P23], [P03, P13, P23]];
    const lineSeg = pts => {
      const d = norm(sub(pts[1], pts[0])), t = pts.map(q => (q[0] - pts[0][0]) * d[0] + (q[1] - pts[0][1]) * d[1]);
      const pad = 22 / k;
      return seg(T(add(pts[0], mul(d, Math.min(...t) - pad))), T(add(pts[0], mul(d, Math.max(...t) + pad))), DIM, 1.6);
    };
    const M = T(M0);
    const ok = cs.every(([o, r]) => Math.abs(dist(o, M0) - r) < 0.5);
    return wrap(W, H, [
      ...meets.map(lineSeg),
      ...cs.map(([o, r], i) => circ(T(o), r * k, [ACC, GLD, GRN, "rgba(91,140,255,0.55)"][i], 1.3)),
      ...[P01, P02, P03, P12, P13, P23].map(q => dot(T(q), DIM, 3)),
      dot(M, "var(--text)", 5.5), txt(add(M, [12, 4]), "M", "var(--text)", 13),
      cap(W, H, "four lines → four triangles; the four circumcircles all pass through the Miquel point M" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["brocards-theorem"] = [(() => {
    // A, B, C, D at 0, 120, 170, 220 degrees on the circle. E = AB x CD, F = AD x BC, G = AC x BD are
    // computed; O is checked to lie on the altitude from each of E, F, G (the theorem itself).
    const O = [292, 150], R = 62;
    const pt = a => [O[0] + R * Math.cos(rad(a)), O[1] - R * Math.sin(rad(a))];
    const A = pt(0), B = pt(120), C = pt(170), D = pt(220);
    const E = lineInt(A, B, C, D), F = lineInt(A, D, B, C), G = lineInt(A, C, B, D);
    const hE = foot(E, F, G), hF = foot(F, E, G), hG = foot(G, E, F);
    const offLine = (P, Q, X) => Math.abs((Q[0] - P[0]) * (X[1] - P[1]) - (Q[1] - P[1]) * (X[0] - P[0])) / dist(P, Q);
    const ok = offLine(E, hE, O) < 1e-6 && offLine(F, hF, O) < 1e-6 && offLine(G, hG, O) < 1e-6;
    if (!ok) return "";
    return wrap(440, 300, [
      circ(O, R, FNT, 1.5),
      seg(E, B, FNT, 1.2, "5 4"), seg(A, E, FNT, 1.2, "5 4"), seg(E, D, FNT, 1.2, "5 4"), seg(E, C, FNT, 1.2, "5 4"),
      seg(F, B, FNT, 1.2, "5 4"), seg(F, A, FNT, 1.2, "5 4"),
      poly([A, B, C, D], DIM, 1.8),
      seg(A, C, DIM, 1.4, "2 3"), seg(B, D, DIM, 1.4, "2 3"),
      poly([E, F, G], GLD, 2, GLDS),
      // each altitude runs past its foot to O when O lies beyond it (the diagonal triangle is obtuse)
      [[E, hE], [F, hF], [G, hG]].map(([X, h]) => seg(X, dist(X, O) > dist(X, h) ? O : h, ACC, 1.5, "6 3")).join(""),
      rightAngle(hE, E, F, 8, ACC), rightAngle(hF, F, E, 8, ACC), rightAngle(hG, G, E, 8, ACC),
      [A, B, C, D].map(p => dot(p, DIM, 3.5)).join(""),
      dot(E, GLD, 4), dot(F, GLD, 4), dot(G, GLD, 4), dot(O, ORG, 5),
      txt(away(A, O, 13), "A", DIM, 13), txt(away(B, O, 13), "B", DIM, 13),
      txt(away(C, O, 13), "C", DIM, 13), txt(add(away(D, O, 13), [0, 6]), "D", DIM, 13),
      txt(add(E, [-13, 4]), "E", GLD, 13), txt(add(F, [12, 4]), "F", GLD, 13),
      txt(add(G, [14, 4]), "G", GLD, 13), txt(add(O, [11, 15]), "O", ORG, 13),
      cap(440, 300, "the circumcenter O lies on all three altitudes of the diagonal triangle EFG: OE ⟂ FG, OF ⟂ EG, OG ⟂ EF")
    ]);
  })()];

  DIAGRAMS["descartes-sphere-theorem"] = [(() => {
    // A genuine 3D arrangement rather than a cross-section: four equal spheres
    // whose centers form a regular tetrahedron of edge 2R are mutually tangent,
    // and the sphere in the central gap touches all four, giving five mutually
    // tangent spheres. Its radius is the circumradius minus R, so with R = 1 it
    // is sqrt(6)/2 - 1, and the curvatures then satisfy the theorem exactly.
    // Tangent spheres seen from an angle project to OVERLAPPING circles, so the
    // fills are opaque and painted back to front; drawn translucent they read
    // as interpenetrating instead of as one sphere in front of another.
    const O = [225, 185], R = 46, a = 2 * R;
    const P3 = proj3(O, 1, AX3_ISO);
    const rho = a / Math.sqrt(3), h = a * Math.sqrt(2 / 3);
    const rin = a * Math.sqrt(6) / 4 - R;
    const C = [
      [rho * Math.cos(rad(90)), rho * Math.sin(rad(90)), 0],
      [rho * Math.cos(rad(210)), rho * Math.sin(rad(210)), 0],
      [rho * Math.cos(rad(330)), rho * Math.sin(rad(330)), 0],
      [0, 0, h]
    ];
    const col = [ACC, GRN, ACC, GLD];
    const sph = (c, r, cc, fill) =>
      `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(r)}" fill="${fill}" stroke="${cc}" stroke-width="2"/>` +
      `<circle cx="${r1(c[0] - r * 0.36)}" cy="${r1(c[1] - r * 0.36)}" r="${r1(r * 0.18)}" fill="rgba(255,255,255,0.28)"/>`;
    const order = C.map((v, i) => i).sort((p, q) => depth3(...C[p]) - depth3(...C[q]));
    const Cin = P3(0, 0, h / 4);
    return wrap(450, 340, [
      order.map(i => sph(P3(...C[i]), R, col[i], "var(--bg-card)")).join(""),
      sph(Cin, rin, GLD, GLD),
      txt(add(P3(...C[0]), [R + 14, 4]), "k\u2081", ACC, 12),
      txt(add(P3(...C[1]), [R + 14, 4]), "k\u2082", GRN, 12),
      txt(add(P3(...C[2]), [-4, R + 17]), "k\u2083", ACC, 12),
      txt(add(P3(...C[3]), [0, -R - 10]), "k\u2084", GLD, 12),
      txt(add(Cin, [0, 3.5]), "k\u2085", "rgba(0,0,0,0.8)", 10),
      cap(450, 340, "four equal spheres centered at a regular tetrahedron are mutually tangent, and the small sphere filling the central gap touches all four, so all five are mutually tangent. With R = 1 the gap sphere has radius \u221a6/2 \u2212 1, and those five curvatures satisfy the relation exactly")
    ]);
  })(), (() => {
    // A plane through two of the spheres, where the gap the fifth fills is legible.
    const O = [225, 178], R = 66, d = 2 * R / Math.sqrt(3), rin = R * (2 - Math.sqrt(3)) / Math.sqrt(3);
    const sph = (c, r, col, lab) =>
      circ(c, r, col, 2, "rgba(91,140,255,0.08)") +
      `<circle cx="${r1(c[0] - r * 0.34)}" cy="${r1(c[1] - r * 0.34)}" r="${r1(r * 0.20)}" fill="rgba(255,255,255,0.42)"/>` +
      txt(add(c, [0, 4.5]), lab, col, 13);
    const c1 = onC(O, d, -90), c2 = onC(O, d, 30), c3 = onC(O, d, 150);
    return wrap(450, 340, [
      sph(c1, R, ACC, "k\u2081"), sph(c2, R, GLD, "k\u2082"), sph(c3, R, GRN, "k\u2083"),
      circ(O, rin, DIM, 1.8, "rgba(245,196,81,0.20)"),
      cap(450, 340, "the same idea one dimension down: three mutually tangent circles leave a curvilinear gap, and curvatures k\u1d62 = 1/r\u1d62 satisfy (\u03a3k)\u00b2 = 3\u03a3k\u00b2 in space, against 2\u03a3k\u00b2 in the plane")
    ]);
  })()];

  DIAGRAMS["triangle-13-14-15"] = [(() => {
    // Exact coordinates, not a sketch: with the 14-side on the axis from (0,0) to (14,0), the
    // apex solves x^2+y^2 = 13^2 against (x-14)^2+y^2 = 15^2 and lands on the lattice point
    // (5,12). Drawing it to scale is the point of the figure -- the whole card is that the foot
    // is integral, so the triangle really is two Pythagorean triples sharing the altitude.
    const k = 19, ox = 60, oy = 270;
    const pt = (x, y) => [ox + k * x, oy - k * y];
    const B = pt(0, 0), C = pt(14, 0), A = pt(5, 12), H = pt(5, 0);
    return wrap(430, 320, [
      poly([A, B, H], "none", 0, ACCS),                 // 5-12-13
      poly([A, H, C], "none", 0, GLDS),                 // 9-12-15
      poly([A, B, C], DIM, 2),
      seg(A, H, ORG, 2),
      rightAngle(H, A, C, 11, ORG),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(H, ORG, 4),
      txt(add(A, [0, -12]), "A", DIM, 12.5),
      txt(add(B, [-14, 6]), "B", DIM, 12.5),
      txt(add(C, [14, 6]), "C", DIM, 12.5),
      txt(add(H, [0, 20]), "H", ORG, 12),
      txt(add(mid(A, B), [-17, 0]), "13", ACC, 12.5),
      txt(add(mid(A, C), [17, 0]), "15", GLD, 12.5),
      txt(add(mid(B, H), [0, -9]), "5", DIM, 12),
      txt(add(mid(H, C), [0, -9]), "9", DIM, 12),
      txt(add(mid(A, H), [13, 0]), "12", ORG, 12.5),
      cap(430, 320, "the altitude to the side 14 is 12 and lands 5 from B: a 5-12-13 glued to a 9-12-15, so [ABC] = 84")
    ]);
  })()];

  DIAGRAMS["integer-triangles-perimeter"] = [(() => {
    const sc = 15, baseY = 172;
    const draw = (a, b, c, cx) => {                     // sides a, b, c; base = c
      const A = [cx - c * sc / 2, baseY], B = [cx + c * sc / 2, baseY];
      const apexx = (c * c + b * b - a * a) / (2 * c), apexy = Math.sqrt(Math.max(0, b * b - apexx * apexx));
      const C = [A[0] + apexx * sc, baseY - apexy * sc];
      return poly([A, B, C], DIM, 1.8, ACCS)
        + txt([(A[0] + B[0]) / 2, baseY + 15], String(c), DIM, 11)
        + txt([(A[0] + C[0]) / 2 - 9, (A[1] + C[1]) / 2], String(b), DIM, 11)
        + txt([(B[0] + C[0]) / 2 + 9, (B[1] + C[1]) / 2], String(a), DIM, 11);
    };
    return wrap(440, 220, [
      draw(2, 5, 5, 90), draw(3, 4, 5, 220), draw(4, 4, 4, 350),
      cap(440, 220, "the 3 integer-sided triangles with perimeter 12: (2,5,5), (3,4,5), (4,4,4)")
    ]);
  })()];

  DIAGRAMS["angle-bisector-circumcircle"] = [(() => {
    const O = circumcenterOf(A, B, C), R = dist(O, A);
    const c = dist(A, B), b = dist(A, C);
    const L = lerp(B, C, c / (b + c));                  // A-bisector foot on BC
    const ints = circleLineInts(O, R, A, L);
    const D = dist(ints[0], A) > dist(ints[1], A) ? ints[0] : ints[1];
    const I = incenterOf(A, B, C);
    return wrap(440, 400, [
      circ(O, R, FNT, 1.4),
      triangle(),
      seg(A, D, GLD, 2),                                // bisector extended to D
      seg(B, D, ACC, 1.8), seg(C, D, ACC, 1.8), seg(I, D, ACC, 2.6),
      // equal-length ticks drawn ON each segment: DB = DC = DI (the incenter-excenter lemma)
      ...[[B, D], [C, D], [I, D]].map(([p, q]) => { const m = mid(p, q), n = mul(norm(perp(sub(q, p))), 6); return seg(add(m, n), sub(m, n), ACC, 2.2); }),
      dot(L, DIM, 3.5), dot(I, GRN, 4), dot(D, ACC, 4.5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(D, [0, 18]), "D", ACC, 12.5),
      txt(add(L, [11, -5]), "L", DIM, 11.5),
      txt(add(I, [-10, 3]), "I", GRN, 11.5, "end"),
      cap(440, 400, "The bisector of angle A crosses BC at L and meets the circumcircle again at D, the midpoint of arc BC. The tick marks show DB = DC = DI, where I is the incenter, and the similar triangles ABL and ADC give AB · AC = AL · AD.")
    ]);
  })()];

  DIAGRAMS["tangent-circles"] = [(() => {
    const O1 = [140, 150], R = 80, O2 = [320, 150], r = 100, T = [220, 150];
    return wrap(460, 300, [
      circ(O1, R, ACC, 1.6), circ(O2, r, GLD, 1.6),
      seg([50, 150], [430, 150], FNT, 1.3, "5 4"),
      seg(O1, T, ACC, 2.4), seg(O2, T, GLD, 2.4),
      dot(O1, ACC, 3.5), dot(O2, GLD, 3.5), dot(T, GRN, 4.5),
      txt(add(O1, [-6, 18]), "O\u2081", ACC, 11.5), txt(add(O2, [-2, 18]), "O\u2082", GLD, 11.5),
      txt(add(T, [-4, -12]), "T", GRN, 12.5),
      txt([175, 142], "R", ACC, 11.5), txt([268, 142], "r", GLD, 11.5),
      cap(460, 300, "externally tangent: T lies on O\u2081O\u2082, so d = R + r")
    ]);
  })(), (() => {
    const O1 = [200, 150], R = 120, O2 = [270, 150], r = 50, T = [320, 150];
    return wrap(460, 300, [
      circ(O1, R, ACC, 1.6), circ(O2, r, GLD, 1.6),
      seg([60, 150], [400, 150], FNT, 1.3, "5 4"),
      seg(O1, T, ACC, 2.4),
      dot(O1, ACC, 3.5), dot(O2, GLD, 3.5), dot(T, GRN, 4.5),
      txt(add(O1, [-8, 18]), "O\u2081", ACC, 11.5), txt(add(O2, [-4, -12]), "O\u2082", GLD, 11.5),
      txt(add(T, [4, -10]), "T", GRN, 12.5),
      txt([228, 142], "d", FNT, 11.5),
      cap(460, 300, "internally tangent: T is still on the line of centers, so d = R \u2212 r")
    ]);
  })()];

  DIAGRAMS["common-chord-length"] = [(() => {
    const O1 = [150, 150], R = 105, O2 = [300, 150], r = 120, d = dist(O1, O2);
    const d1 = (d * d + R * R - r * r) / (2 * d);
    const u = norm(sub(O2, O1)), M = add(O1, mul(u, d1)), pp = perp(u);
    const half = Math.sqrt(Math.max(0, R * R - d1 * d1));
    const P = add(M, mul(pp, half)), Q = sub(M, mul(pp, half));
    return wrap(460, 300, [
      circ(O1, R, ACC, 1.6), circ(O2, r, GLD, 1.6),
      seg(O1, O2, FNT, 1.3, "5 4"),
      seg(P, Q, GRN, 2.4),
      rightAngle(M, O2, P, 11, FNT),
      dot(O1, ACC, 3.5), dot(O2, GLD, 3.5), dot(M, GRN, 3.5),
      dot(P, "var(--text)", 4), dot(Q, "var(--text)", 4),
      txt(add(O1, [-6, 16]), "O₁", ACC, 11.5), txt(add(O2, [8, 16]), "O₂", GLD, 11.5),
      txt(add(P, [10, 0]), "P", "var(--text)", 11.5), txt(add(Q, [10, 6]), "Q", "var(--text)", 11.5),
      cap(460, 300, "the common chord PQ lies on the radical axis, ⟂ to O₁O₂; its length is 2√(R² − d₁²)")
    ]);
  })()];

  DIAGRAMS["equal-chords-arcs"] = [(() => {
    const O = [210, 190], R = 140, d = 72;
    const chord = (deg) => { const n = [Math.cos(rad(deg)), Math.sin(rad(deg))], m = [O[0] + d * n[0], O[1] + d * n[1]], t = [-n[1], n[0]], h = Math.sqrt(R * R - d * d); return { m: m, P: [m[0] + h * t[0], m[1] + h * t[1]], Q: [m[0] - h * t[0], m[1] - h * t[1]] }; };
    const arc = (P, Q) => { const a1 = Math.atan2(P[1] - O[1], P[0] - O[0]), a2 = Math.atan2(Q[1] - O[1], Q[0] - O[0]); let da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; return `<path d="M ${pf(P)} A ${r1(R)} ${r1(R)} 0 0 ${da > 0 ? 1 : 0} ${pf(Q)}" fill="none" stroke="${GLD}" stroke-width="3.5"/>`; };
    const tick = (P, Q) => { const m = mid(P, Q), dd = mul(norm(perp(sub(Q, P))), 5); return seg(sub(m, dd), add(m, dd), GRN, 2); };
    const c1 = chord(212), c2 = chord(328);
    return wrap(430, 380, [
      circ(O, R, FNT, 1.5),
      arc(c1.P, c1.Q), arc(c2.P, c2.Q),
      seg(c1.P, c1.Q, ACC, 2.4), seg(c2.P, c2.Q, ACC, 2.4),
      seg(O, c1.m, DIM, 1.3, "4 3"), seg(O, c2.m, DIM, 1.3, "4 3"),
      tick(O, c1.m), tick(O, c2.m),
      dot(O, DIM, 3.5), txt(add(O, [0, -8]), "O", DIM, 11.5),
      cap(430, 380, "equal chords ⟺ equal arcs (gold) ⟺ equal distance from the center (ticks)")
    ]);
  })()];

  DIAGRAMS["orthocentric-system"] = [(() => {
    const H = orthocenterOf(A, B, C), O = circumcenterOf(A, B, C), R = dist(O, A);
    const fa = foot(A, B, C), fb = foot(B, C, A), fc = foot(C, A, B);
    const N = mid(O, H);
    return wrap(430, 340, [
      circ(N, R / 2, GLD, 1.6),                     // shared nine-point circle (outline only, so tidyDiagram won't treat it as a badge)
      triangle(),
      seg(A, fa, ACC, 1.4), seg(B, fb, ACC, 1.4), seg(C, fc, ACC, 1.4),
      dot(fa, DIM, 3), dot(fb, DIM, 3), dot(fc, DIM, 3),
      dot(H, "var(--text)", 5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(H, [10, 5]), "H", "var(--text)", 12.5),
      cap(430, 340, "A, B, C, H: each is the orthocenter of the other three; all four triangles share the gold nine-point circle")
    ]);
  })()];

  DIAGRAMS["altitude-bisector-angle"] = [(() => {
    // Canvas is 392 tall, not 340: the circumcircle reaches y = 378 and was being
    // sliced flat along the bottom edge.
    const O = circumcenterOf(A, B, C);
    const fa = foot(A, B, C);
    const c = dist(A, B), b = dist(A, C), L = lerp(B, C, c / (b + c));
    return wrap(430, 392, [
      circ(O, dist(O, A), FNT, 1.0, "none", "5 4"),
      triangle(),
      seg(A, fa, ACC, 1.8), seg(A, L, GLD, 1.9), seg(A, O, GRN, 1.6, "5 4"),
      rightAngle(fa, A, B, 9),
      angleArc(A, fa, L, 30, GLD), angleArc(A, L, O, 30, GLD),
      dot(fa, DIM, 3), dot(L, GLD, 3.5), dot(O, GRN, 4),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(O, [10, 4]), "O", GRN, 11.5),
      txt(add(fa, [-4, 18]), "alt", ACC, 10.5), txt(add(L, [6, 18]), "bis", GLD, 10.5),
      txt(add(A, [46, 44]), "|B−C|/2", GLD, 10.5),
      cap(430, 392, "the A-bisector (gold) bisects the angle between the A-altitude and AO, so they are isogonal and each half is |B−C|/2")
    ]);
  })()];

  DIAGRAMS["incircle-excircle-touch"] = [(() => {
    const a = dist(B, C), b = dist(A, C), c = dist(A, B), s = (a + b + c) / 2;
    const I = incenterOf(A, B, C), X = foot(I, B, C), r = dist(I, X);
    const Xp = lerp(B, C, (s - c) / a), M = mid(B, C);
    return wrap(440, 330, [
      triangle(),
      circ(I, r, ACC, 1.4),
      seg(I, X, ACC, 1.1, "3 3"),
      seg(B, X, GLD, 3), seg(X, Xp, PUR, 3),                     // BX = s−b, XX' = |b−c|
      dot(I, ACC, 2.5), dot(X, "var(--text)", 4), dot(Xp, "var(--text)", 4), dot(M, GRN, 3.5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(X, [-4, -9]), "X", "var(--text)", 11.5), txt(add(Xp, [8, -9]), "X'", "var(--text)", 11.5),
      txt(add(M, [0, -9]), "M", GRN, 11),
      txt(add(mid(B, X), [0, 20]), "s−b", GLD, 11), txt(add(mid(X, Xp), [4, 20]), "|b−c|", PUR, 11),
      cap(440, 330, "on BC: X (incircle touch) is s−b from B and X' (A-excircle touch) is s−c from B, symmetric about the midpoint M, so XX' = |b−c|")
    ]);
  })()];

  DIAGRAMS["regular-dodecagon"] = [(() => {
    // Exact dissection: central hexagon (6 triangles) + a square on each hexagon
    // edge + a triangle filling each gap = regular 12-gon (6 squares, 12 triangles).
    const cen = [215, 176], s = 74;
    const H = [0, 1, 2, 3, 4, 5].map(i => onC(cen, s, 60 * i));
    const A2 = [], B2 = [];
    for (let i = 0; i < 6; i++) {
      const a = H[i], b = H[(i + 1) % 6];
      let n = norm(perp(sub(b, a)));
      if (dist(add(mid(a, b), n), cen) < dist(mid(a, b), cen)) n = mul(n, -1);
      A2.push(add(a, mul(n, s))); B2.push(add(b, mul(n, s)));
    }
    const dod = [];
    for (let i = 0; i < 6; i++) { dod.push(A2[i]); dod.push(B2[i]); }
    const parts = [];
    for (let i = 0; i < 6; i++) parts.push(poly([H[i], H[(i + 1) % 6], B2[i], A2[i]], "none", 0, ACCS));       // squares
    for (let i = 0; i < 6; i++) parts.push(poly([cen, H[i], H[(i + 1) % 6]], "none", 0, GLDS));                 // central triangles
    for (let i = 0; i < 6; i++) parts.push(poly([H[i], B2[(i + 5) % 6], A2[i]], "none", 0, GLDS));              // gap triangles
    for (let i = 0; i < 6; i++) parts.push(poly([H[i], H[(i + 1) % 6], B2[i], A2[i]], FNT, 1.2));               // square outlines
    for (let i = 0; i < 6; i++) parts.push(seg(cen, H[i], FNT, 1));                                             // central spokes
    parts.push(poly(dod, DIM, 2));                                                                              // dodecagon boundary
    parts.push(dot(cen, DIM, 2.5));
    parts.push(txt(add(away(mid(A2[0], B2[0]), cen, 15), [0, 4]), "s", GLD));
    parts.push(cap(430, 360, "6 squares + 12 equilateral triangles of side s  →  area 3(2+√3)s²"));
    return wrap(430, 360, parts);
  })()];

  DIAGRAMS["regular-octahedron"] = [(() => {
    // Schematic projection: two square pyramids sharing the equatorial square.
    const T = [215, 66], Bt = [215, 302], L = [96, 184], R = [334, 184],
          Bk = [215, 150], Fr = [215, 218], O = [215, 184];
    return wrap(430, 352, [
      poly([L, Bk, R, Fr], "none", 0, ACCS),                                   // equatorial cut square
      seg(L, Bk, FNT, 1.3, "5 4"), seg(Bk, R, FNT, 1.3, "5 4"),                // hidden back equator edges
      seg(T, Bk, FNT, 1.3, "5 4"), seg(Bt, Bk, FNT, 1.3, "5 4"),              // hidden edges to back vertex
      seg(L, Fr, DIM, 2), seg(Fr, R, DIM, 2),                                  // visible front equator edges
      seg(T, L, DIM, 2), seg(T, R, DIM, 2), seg(T, Fr, DIM, 2),               // top pyramid
      seg(Bt, L, DIM, 2), seg(Bt, R, DIM, 2), seg(Bt, Fr, DIM, 2),            // bottom pyramid
      seg(T, O, GRN, 1.6, "4 3"), dot(O, GRN, 3),                              // pyramid height
      txt(add(mid(T, O), [20, 0]), "s/√2", GRN, 12),
      txt(add(mid(Fr, R), [10, 11]), "s", GLD),
      cap(430, 352, "a cut through the four equatorial vertices → two square pyramids")
    ]);
  })()];


  DIAGRAMS["max-rectangle-in-triangle"] = [(() => {
    // The maximal inscribed rectangle: top corners at the midpoints of the two
    // sides (half height), so width = ½ base, height = ½ altitude, area = ½[△].
    const A = [180, 48], B = [58, 272], C = [368, 272];
    const L = mid(A, B), R = mid(A, C), Lb = [L[0], C[1]], Rb = [R[0], C[1]];
    return wrap(430, 320, [
      poly([A, B, C], DIM, 2),
      poly([L, R, Rb, Lb], ACC, 1.8, ACCS),
      seg([B[0], L[1]], [C[0], L[1]], FNT, 1.2, "5 4"),
      dot(L, ACC, 3.5), dot(R, ACC, 3.5),
      txt(add(mid(L, R), [0, -8]), "midline (½ h)", ACC, 11),
      txt(add(mid(Lb, Rb), [0, 18]), "½ base", GLD, 12),
      cap(430, 320, "top edge on the midline → width ½·base, height ½·altitude, so area = ½ [△]")
    ]);
  })()];

  // Guard: warn on any NaN coordinates (a construction bug would show here).
  Object.keys(DIAGRAMS).forEach(k => {
    DIAGRAMS[k].forEach(s => {
      if (s.indexOf("NaN") !== -1 && typeof console !== "undefined") console.warn("NaN in diagram: " + k);
    });
  });
  // ---------- figures for cards that do not read without one ----------

  DIAGRAMS["median-to-hypotenuse"] = [(() => {
    // Legs 180 and 240 with hypotenuse 300 -- a 3-4-5, which is this card's own worked example
    // (6-8-10) scaled by 30. Sized so the circumcircle FITS: R = 150 centered at [215,170] clears
    // every edge of the 430x340 canvas by 20px. The previous construction had R = 166.4 centered
    // at y = 160 on a canvas only 320 tall, so the circle -- the whole subject of the figure --
    // was sliced flat at the top AND the bottom.
    const Bp = [95, 260], Cp = [335, 260], Ap = [95, 80];   // right angle at B
    const M = mid(Ap, Cp), R = dist(M, Ap);
    // Push the two hypotenuse R labels perpendicular to AC, on the side away from B, so neither
    // sits on top of the segment it is measuring.
    const off = mul(norm(perp(sub(Cp, Ap))), -16);
    return wrap(430, 340, [
      circ(M, R, FNT, 1.3, "none", "5 4"),
      poly([Ap, Bp, Cp], DIM, 2),
      rightAngle(Bp, Ap, Cp, 12, DIM),
      seg(Bp, M, ACC, 2.4),
      dot(M, ACC, 4.5), dot(Ap, DIM, 4), dot(Bp, DIM, 4), dot(Cp, DIM, 4),
      txt(add(Ap, [-14, -4]), "A", DIM, 12.5), txt(add(Bp, [-14, 6]), "B", DIM, 12.5),
      txt(add(Cp, [14, 6]), "C", DIM, 12.5), txt(add(M, [12, -8]), "M", ACC, 12.5),
      txt(add(mid(Bp, M), [-6, 18]), "R", ACC, 12),
      txt(add(mid(Ap, M), off), "R", FNT, 12), txt(add(mid(M, Cp), off), "R", FNT, 12),
      cap(430, 340, "M is the midpoint of the hypotenuse, so MA = MB = MC = R: M is the circumcenter and AC is a diameter")
    ]);
  })()];

  DIAGRAMS["quadrilateral-diagonal-area"] = [(() => {
    const P1 = [90, 88], P2 = [352, 62], P3 = [372, 246], P4 = [62, 268];
    const X = lineInt(P1, P3, P2, P4);
    return wrap(430, 330, [
      poly([P1, P2, P3, P4], DIM, 2),
      seg(P1, P3, ACC, 2.2), seg(P2, P4, GLD, 2.2),
      angleArc(X, P3, P2, 26, ORG),
      dot(X, ORG, 4),
      dot(P1, DIM, 3.5), dot(P2, DIM, 3.5), dot(P3, DIM, 3.5), dot(P4, DIM, 3.5),
      txt(add(P1, [-13, -2]), "A", DIM, 12.5), txt(add(P2, [13, -2]), "B", DIM, 12.5),
      txt(add(P3, [13, 10]), "C", DIM, 12.5), txt(add(P4, [-13, 10]), "D", DIM, 12.5),
      txt(add(mid(P1, X), [10, -8]), "d₁", ACC, 12.5),
      txt(add(mid(P2, X), [8, 12]), "d₂", GLD, 12.5),
      txt(add(X, [26, 16]), "θ", ORG, 13),
      cap(430, 330, "A = ½ d₁d₂ sin θ for any quadrilateral; perpendicular diagonals give ½ d₁d₂, the largest it can be")
    ]);
  })()];


  DIAGRAMS["same-base-area-ratio"] = [(() => {
    const Aq = [92, 70], Bq = [70, 250], Cq = [350, 262], Dq = [330, 78];
    const Pp = lineInt(Aq, Cq, Bq, Dq);
    const fA = foot(Aq, Bq, Dq), fC = foot(Cq, Bq, Dq);
    return wrap(430, 330, [
      poly([Aq, Bq, Dq], ACC, 0, ACCS), poly([Cq, Bq, Dq], GLD, 0, GLDS),
      seg(Bq, Dq, DIM, 2.4),
      seg(Aq, Cq, ORG, 1.8),
      seg(Aq, Bq, DIM, 1.4), seg(Aq, Dq, DIM, 1.4), seg(Cq, Bq, DIM, 1.4), seg(Cq, Dq, DIM, 1.4),
      seg(Aq, fA, ACC, 1.5, "4 3"), seg(Cq, fC, GLD, 1.5, "4 3"),
      rightAngle(fA, Aq, Bq, 8, ACC), rightAngle(fC, Cq, Dq, 8, GLD),
      dot(Pp, ORG, 4.5), dot(Aq, DIM, 3.5), dot(Bq, DIM, 3.5), dot(Cq, DIM, 3.5), dot(Dq, DIM, 3.5),
      txt(add(Aq, [-14, -2]), "A", DIM, 12.5), txt(add(Bq, [-14, 8]), "B", DIM, 12.5),
      txt(add(Cq, [14, 8]), "C", DIM, 12.5), txt(add(Dq, [14, -2]), "D", DIM, 12.5),
      txt(add(Pp, [4, -10]), "P", ORG, 12.5),
      cap(430, 330, "△ABD and △CBD share base BD, so their areas are in the ratio of the two dashed heights, which is AP : PC")
    ]);
  })()];

  DIAGRAMS["projection-formula"] = [(() => {
    const H = foot(A, B, C);
    return wrap(430, 320, [
      ABC(),
      seg(A, H, ORG, 1.8, "5 4"),
      rightAngle(H, A, C, 10, ORG),
      seg(B, H, ACC, 4), seg(H, C, GLD, 4),
      dot(H, ORG, 4),
      angleArc(B, A, C, 24, ACC), angleArc(C, A, B, 24, GLD),
      txt(add(H, [0, 20]), "H", ORG, 12),
      txt(add(mid(B, H), [0, -9]), "c·cos B", ACC, 11.5),
      txt(add(mid(H, C), [0, -9]), "b·cos C", GLD, 11.5),
      cap(430, 320, "the foot of the altitude splits a into the projections of the other two sides: a = b cos C + c cos B")
    ]);
  })()];

  DIAGRAMS["pitots-theorem"] = [(() => {
    // Build a genuinely tangential quadrilateral: pick a circle and four tangent lines.
    const O = [215, 160], r = 78;
    const angs = [205, 300, 30, 130];
    const T = angs.map(d => onC(O, r, d));
    const tanLine = p => [p, add(p, perp(sub(p, O)))];
    const V = [];
    for (let i = 0; i < 4; i++) {
      const L1 = tanLine(T[i]), L2 = tanLine(T[(i + 1) % 4]);
      V.push(lineInt(L1[0], L1[1], L2[0], L2[1]));
    }
    // tangent lengths from each vertex are equal in pairs, which is the proof
    const COL = [ACC, GLD, GRN, PUR];
    const segs = [];
    for (let i = 0; i < 4; i++) {
      segs.push(seg(V[i], T[(i + 1) % 4], COL[i], 3.4));
      segs.push(seg(V[i], T[i], COL[i], 3.4));
    }
    return wrap(430, 330, [
      circ(O, r, FNT, 1.4),
      ...segs,
      ...T.map(p => dot(p, DIM, 3)),
      ...V.map(p => dot(p, DIM, 4)),
      txt(add(V[0], [-13, 8]), "A", DIM, 12.5), txt(add(V[1], [13, 8]), "B", DIM, 12.5),
      txt(add(V[2], [13, -4]), "C", DIM, 12.5), txt(add(V[3], [-13, -4]), "D", DIM, 12.5),
      cap(430, 330, "the two tangent segments from each vertex are equal, shown in matching colors; adding them up gives AB + CD = BC + AD")
    ]);
  })()];

  DIAGRAMS["spieker-point"] = [(() => {
    const Ma = mid(B, C), Mb = mid(C, A), Mc = mid(A, B);
    const S = incenterOf(Ma, Mb, Mc);
    const rS = dist(S, foot(S, Ma, Mb));
    const I = incenterOf(A, B, C);
    const G = centroidOf(A, B, C);
    const N = [3 * G[0] - 2 * I[0], 3 * G[1] - 2 * I[1]];   // Nagel point: I + 3(G - I)
    return wrap(430, 340, [
      ABC(),
      poly([Ma, Mb, Mc], ACC, 1.8),
      circ(S, rS, GLD, 1.8),
      seg(I, N, ORG, 1.4, "5 4"),
      dot(I, ORG, 4), dot(G, ORG, 3.5), dot(S, GLD, 5), dot(N, ORG, 4),
      dot(Ma, ACC, 3), dot(Mb, ACC, 3), dot(Mc, ACC, 3),
      txt(add(I, [-13, 4]), "I", ORG, 12), txt(add(G, [7, -8]), "G", ORG, 12),
      txt(add(S, [11, -8]), "S", GLD, 13), txt(add(N, [8, 12]), "N", ORG, 12),
      cap(430, 340, "S is the incenter of the medial triangle, so the Spieker circle has radius r/2; I, G, S, N lie on the Nagel line with S the midpoint of IN")
    ]);
  })()];

  DIAGRAMS["triangle-sin2-sum-ratio"] = [(() => {
    // Canvas is 392 tall, not 350: the circumcircle reaches y = 378 and was being
    // sliced flat along the bottom edge.
    const I = incenterOf(A, B, C), O = circumcenterOf(A, B, C);
    const r = dist(I, foot(I, B, C)), R = dist(O, A);
    return wrap(430, 392, [
      circ(O, R, FNT, 1.4),
      ABC(),
      circ(I, r, ACC, 1.8),
      seg(O, A, GLD, 1.5, "5 4"), seg(I, foot(I, B, C), ACC, 1.6),
      dot(O, GLD, 4), dot(I, ACC, 4),
      txt(add(O, [10, -7]), "O", GLD, 12), txt(add(I, [10, -7]), "I", ACC, 12),
      txt(add(mid(O, A), [-13, 0]), "R", GLD, 12),
      txt(add(mid(I, foot(I, B, C)), [10, 2]), "r", ACC, 12),
      cap(430, 392, "the whole sine ratio collapses to 2r/R, so only the incircle and circumcircle radii matter, not the shape")
    ]);
  })()];

  DIAGRAMS["half-angle-tangent-identity"] = [(() => {
    const I = incenterOf(A, B, C);
    const r = dist(I, foot(I, B, C));
    return wrap(430, 335, [
      ABC(),
      circ(I, r, FNT, 1.3, "none", "4 3"),
      seg(A, I, ACC, 1.7), seg(B, I, GLD, 1.7), seg(C, I, GRN, 1.7),
      angleArc(A, B, I, 30, ACC), angleArc(A, I, C, 36, ACC),
      angleArc(B, I, A, 26, GLD), angleArc(B, C, I, 32, GLD),
      angleArc(C, I, B, 26, GRN), angleArc(C, A, I, 32, GRN),
      dot(I, DIM, 4), txt(add(I, [10, -8]), "I", DIM, 12),
      txt(add(A, [-4, 44]), "A/2", ACC, 11.5),
      txt(add(B, [40, -16]), "B/2", GLD, 11.5),
      txt(add(C, [-46, -16]), "C/2", GRN, 11.5),
      cap(430, 335, "the bisectors halve each angle, and A/2 + B/2 + C/2 = 90°, which is the whole source of the identity")
    ]);
  })()];

  DIAGRAMS["plane-intercept-form"] = [(() => {
    // axonometric axes: x toward the viewer-left, y right, z up
    const O = [150, 250];
    const ex = [-0.62, 0.36], ey = [1, 0.17], ez = [0, -1];
    const P = (u, v, w) => [O[0] + ex[0] * u + ey[0] * v + ez[0] * w,
                            O[1] + ex[1] * u + ey[1] * v + ez[1] * w];
    const a = 120, b = 190, c = 175;
    const Xa = P(a, 0, 0), Yb = P(0, b, 0), Zc = P(0, 0, c);
    return wrap(430, 330, [
      seg(O, P(170, 0, 0), FNT, 1.3), seg(O, P(0, 250, 0), FNT, 1.3), seg(O, P(0, 0, 235), FNT, 1.3),
      poly([Xa, Yb, Zc], ACC, 2, ACCS),
      dot(Xa, ACC, 4.5), dot(Yb, ACC, 4.5), dot(Zc, ACC, 4.5), dot(O, DIM, 3),
      txt(add(P(170, 0, 0), [-8, 14]), "x", FNT, 12),
      txt(add(P(0, 250, 0), [12, 6]), "y", FNT, 12),
      txt(add(P(0, 0, 235), [9, -2]), "z", FNT, 12),   // centered above the tip would clip the top edge
      txt(add(Xa, [-26, -3]), "(a,0,0)", ACC, 11.5),
      txt(add(Yb, [22, 10]), "(0,b,0)", ACC, 11.5),
      txt(add(Zc, [6, -10]), "(0,0,c)", ACC, 11.5),
      txt(add(O, [-14, 12]), "O", DIM, 12),
      cap(430, 330, "x/a + y/b + z/c = 1 is the plane through the three intercepts, cutting off a tetrahedron of volume abc/6")
    ]);
  })()];

  DIAGRAMS["mobius-transformations"] = [(() => {
    // Every Möbius map is built from one inversion plus similarities, so the family it
    // preserves is lines-and-circles together. Both cases are drawn with their images.
    const O = [200, 168], K = 95;
    const c1 = [200, 233], r1c = 65;                       // passes through O -> becomes a line
    const far = [c1[0], c1[1] + r1c];
    const d1 = dist(O, far);
    const img1 = add(O, mul(norm(sub(far, O)), K * K / d1));
    const c2 = [318, 116], r2c = 34;                       // misses O -> stays a circle
    const p = dist(O, c2) * dist(O, c2) - r2c * r2c;
    const kc = K * K / p;
    const c2i = add(O, mul(sub(c2, O), kc)), r2i = K * K * r2c / Math.abs(p);
    return wrap(430, 340, [
      circ(O, K, FNT, 1.4, "none", "5 4"),
      circ(c1, r1c, ACC, 2),
      seg([img1[0] - 150, img1[1]], [img1[0] + 150, img1[1]], ACC, 2),
      circ(c2, r2c, GLD, 2), circ(c2i, r2i, GLD, 2, "none", "5 4"),
      dot(O, DIM, 3.5), dot(far, ACC, 3.5), dot(img1, ACC, 3.5),
      txt(add(O, [-13, -7]), "O", DIM, 12),
      txt(add(c1, [0, 34]), "circle through O", ACC, 10.5),
      txt(add(img1, [136, -20]), "becomes a line", ACC, 11),
      txt(add(c2, [4, -42]), "circle missing O", GLD, 10.5),
      txt(add(c2i, [-4, 34]), "stays a circle", GLD, 11),
      cap(430, 340, "lines and circles are one family here: a circle through the center flattens to a line, one missing it stays a circle")
    ]);
  })()];


  DIAGRAMS["vector-projection"] = [(() => {
    // u = (4,3), v = (2,1) in math coords, exactly the worked example.
    const O = [78, 286], k = 58;
    const P = (x, y) => [O[0] + k * x, O[1] - k * y];
    const u = [4, 3], v = [2, 1];
    const t = (u[0] * v[0] + u[1] * v[1]) / (v[0] * v[0] + v[1] * v[1]);  // 2.2
    const U = P(u[0], u[1]), V = P(v[0], v[1]);
    const F = P(v[0] * t, v[1] * t);
    const far = P(v[0] * 2.85, v[1] * 2.85);
    return wrap(430, 330, [
      seg(O, far, FNT, 1.4, "5 4"),
      seg(O, F, ORG, 3.4),
      seg(O, V, GLD, 2.6), seg(O, U, ACC, 2.6),
      seg(U, F, PNK, 1.9, "4 4"),
      rightAngle(F, U, O, 11),
      dot(O, DIM, 4), dot(U, ACC, 4), dot(V, GLD, 4), dot(F, ORG, 4),
      txt(add(O, [-12, 16]), "O", DIM, 12.5),
      txt(add(U, [1, -12]), "u", ACC, 14),
      txt(add(V, [-4, 21]), "v", GLD, 14),
      txt(add(F, [14, 20]), "F", ORG, 13),
      txt(add(mid(U, F), [15, -2]), "leftover", PNK, 11, "start"),
      cap(430, 330, "OF is the projection of u on v; FU is the perpendicular leftover, whose length is the distance from the tip of u to the line")
    ]);
  })()];

  DIAGRAMS["rotation-reflection-matrices"] = [(() => {
    // Rotation by 60 degrees about the origin. Screen angles are negated so
    // that a counterclockwise turn reads counterclockwise with y pointing down.
    const O = [118, 236], R = 96, a0 = -18, th = 60;
    const A = onC(O, R, a0), A2 = onC(O, R, a0 - th);
    return wrap(430, 312, [
      seg([O[0] - 88, O[1]], [O[0] + 128, O[1]], FNT, 1.3),
      seg([O[0], O[1] + 52], [O[0], O[1] - 132], FNT, 1.3),
      seg(O, A, GLD, 2.5), seg(O, A2, ACC, 2.5),
      angleArc(O, A, A2, 42, ORG),
      dot(O, DIM, 4), dot(A, GLD, 4.5), dot(A2, ACC, 4.5),
      txt(add(A, [16, 6]), "A", GLD, 13),
      txt(add(A2, [6, -12]), "A′", ACC, 13),
      txt(add(onC(O, 60, a0 - th / 2), [8, -4]), "θ", ORG, 13),
      cap(430, 312, "R<sub>θ</sub> turns A to A′ about the origin: det = +1, so orientation is kept")
    ]);
  })(), (() => {
    // Reflection in the line through the origin at angle alpha: the image sits
    // at screen angle 2*alpha - theta, derived rather than placed by eye.
    const O = [300, 236], R = 92, al = -32, b0 = -86;
    const B = onC(O, R, b0), B2 = onC(O, R, 2 * al - b0);
    const M1 = onC(O, 128, al), M2 = onC(O, 128, al + 180);
    return wrap(430, 312, [
      seg(M2, M1, FNT, 1.6, "6 4"),
      seg(O, B, GLD, 2.5), seg(O, B2, ACC, 2.5),
      seg(B, B2, PNK, 1.6, "4 4"),
      rightAngle(mid(B, B2), B, O, 10),
      dot(O, DIM, 4), dot(B, GLD, 4.5), dot(B2, ACC, 4.5),
      txt(add(B, [-3, -12]), "B", GLD, 13),
      txt(add(B2, [14, 10]), "B′", ACC, 13),
      txt(add(M1, [4, -8]), "α", ORG, 13, "start"),
      cap(430, 312, "F<sub>α</sub> reflects B in the mirror at angle α: det = −1, so orientation is reversed")
    ]);
  })()];


  // ---- Tangent lines to conics ----
  // Ellipse a = 150, b = 100 px. Tangent at P (eccentric angle 1.0) from xx0/a^2 + yy0/b^2 = 1,
  // and the parallel tangent at the opposite point; both satisfy k^2 = a^2 m^2 + b^2.
  DIAGRAMS["conic-tangent-lines"] = [(() => {
    const O = [215, 165], a = 150, b = 100, t = 1.0;
    const S = (x, y) => [O[0] + x, O[1] - y];
    const x0 = a * Math.cos(t), y0 = b * Math.sin(t), m = -(b * b * x0) / (a * a * y0), k = y0 - m * x0;
    const ok = Math.abs(x0 * x0 / (a * a) + y0 * y0 / (b * b) - 1) < 1e-9 && Math.abs(k * k - (a * a * m * m + b * b)) < 1e-6;
    const line = (kk, x1, x2) => seg(S(x1, m * x1 + kk), S(x2, m * x2 + kk), ACC, 2);
    return wrap(430, 330, [
      `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
      seg(S(-200, 0), S(200, 0), FNT, 1.1, "5 4"), seg(S(0, -150), S(0, 150), FNT, 1.1, "5 4"),
      line(k, -20, 205), line(-k, -205, 20),
      dot(S(x0, y0), ACC, 4.5), dot(S(-x0, -y0), ACC, 4.5), dot(O, DIM, 3),
      txt(add(S(x0, y0), [6, -10]), "P", ACC, 13, "start"), txt(add(S(-x0, -y0), [-6, 18]), "Q", ACC, 13, "end"),
      cap(430, 330, "The tangent at P is xx₀/a² + yy₀/b² = 1. Its slope m has a second tangent, at the opposite point Q, and both lines y = mx ± k satisfy k² = a²m² + b², the condition for the line to meet the ellipse exactly once." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["conic-tangent-lines"] = {
    // A line of slope m slid across the ellipse: two intersections, one (tangent), none.
    double: (() => {
      const O = [215, 160], a = 150, b = 95, m = -0.5;
      const S = (x, y) => [O[0] + x, O[1] - y];
      const kt = Math.sqrt(a * a * m * m + b * b);
      const cut = (kk) => { const A = b * b + a * a * m * m, B = 2 * a * a * m * kk, C = a * a * (kk * kk - b * b); return B * B - 4 * A * C; };
      const ok = cut(kt * 0.5) > 0 && Math.abs(cut(kt)) < 1e-3 && cut(kt * 1.45) < 0;
      // each line is clipped to the canvas: y = mx + k stays between -150 and 150
      const line = (kk, col, dash) => { const xs = Math.max(-205, (kk - 150) / -m); return seg(S(xs, m * xs + kk), S(205, m * 205 + kk), col, 2, dash); };
      const lab = (kk, s, col, off) => txt(add(S(205, m * 205 + kk), off || [-2, -9]), s, col, 12, "end");
      return wrap(430, 320, [
        `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
        line(kt * 0.5, PUR, "6 4"), line(kt, ACC), line(kt * 1.45, FNT, "3 4"),
        lab(kt * 0.5, "two points", PUR, [-2, 17]), lab(kt, "tangent", ACC, [-2, 17]), lab(kt * 1.45, "misses", FNT, [-2, 17]),
        cap(430, 320, "Lines of one slope m slid across the ellipse meet it twice, then once, then not at all. Substituting y = mx + k gives a quadratic whose discriminant is a positive multiple of a²m² + b² − k², so the tangent is k² = a²m² + b²." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Parametric forms of conics ----
  // Ellipse a = 150, b = 90 px with its auxiliary circle; Q = (a cos t, a sin t), P = (a cos t, b sin t).
  DIAGRAMS["conic-parametric"] = [(() => {
    const O = [215, 172], a = 150, b = 90, t = 0.95;
    const S = (x, y) => [O[0] + x, O[1] - y];
    const Q = S(a * Math.cos(t), a * Math.sin(t)), P = S(a * Math.cos(t), b * Math.sin(t)), X = S(a * Math.cos(t), 0);
    const ok = Math.abs((a * Math.cos(t)) ** 2 / (a * a) + (b * Math.sin(t)) ** 2 / (b * b) - 1) < 1e-9 && Math.abs(Q[0] - P[0]) < 1e-9;
    return wrap(430, 340, [
      circ(O, a, FNT, 1.4, "none", "6 5"),
      `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
      seg(S(-170, 0), S(170, 0), FNT, 1.1, "5 4"),
      seg(O, Q, GLD, 2), seg(Q, X, PUR, 1.6, "4 4"),
      angleArc(O, S(1, 0), Q, 26, GLD),
      dot(O, DIM, 3), dot(Q, GLD, 4.5), dot(P, ACC, 4.5),
      txt(add(Q, [6, -8]), "Q", GLD, 13, "start"), txt(add(P, [9, 4]), "P", ACC, 13, "start"),
      txt(add(O, [36, -10]), "t", GLD, 13, "start"),
      cap(430, 340, "Q = (a cos t, a sin t) runs around the circle of radius a, and P = (a cos t, b sin t) sits straight below it on the ellipse: squashing the circle by b/a carries Q to P, so t is the circle's angle." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["conic-parametric"] = {
    eccentric: (() => {
      // The squash: several circle points and their images on the ellipse, joined by vertical segments.
      const O = [215, 170], a = 150, b = 80;
      const S = (x, y) => [O[0] + x, O[1] - y];
      const ts = [0.5, 1.1, 1.9, 2.6, 3.7, 4.4, 5.3];
      let ok = true; const parts = [circ(O, a, FNT, 1.4, "none", "6 5"),
        `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`];
      ts.forEach(t => {
        const Q = S(a * Math.cos(t), a * Math.sin(t)), P = S(a * Math.cos(t), b * Math.sin(t));
        if (Math.abs((P[1] - O[1]) / (Q[1] - O[1]) - b / a) > 1e-9) ok = false;
        parts.push(seg(Q, P, PUR, 1.4, "4 4"), dot(Q, GLD, 3.5), dot(P, ACC, 3.5));
      });
      parts.push(cap(430, 340, "Each point of the circle of radius a moves straight toward the axis, its height multiplied by b/a, and lands on the ellipse. The parameter t of a point on the ellipse is the angle of its partner on the circle." + (ok ? "" : " MISMATCH")));
      return wrap(430, 340, parts);
    })()
  };

  // ---- Focal radii ----
  // Ellipse a = 150, b = 120, c = 90 px (e = 0.6); P at x = -60: PF1 = a + ex = 114, PF2 = a - ex = 186.
  DIAGRAMS["focal-radii"] = [(() => {
    const O = [215, 170], a = 150, b = 120, c = 90, e = c / a, x = -60, y = b * Math.sqrt(1 - x * x / (a * a));
    const S = (u, v) => [O[0] + u, O[1] - v];
    const P = S(x, y), F1 = S(-c, 0), F2 = S(c, 0), X = S(x, 0);
    const ok = Math.abs(dist(P, F1) - (a + e * x)) < 1e-6 && Math.abs(dist(P, F2) - (a - e * x)) < 1e-6;
    return wrap(430, 330, [
      `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
      seg(S(-170, 0), S(170, 0), FNT, 1.1, "5 4"),
      seg(P, F1, ACC, 2.4), seg(P, F2, PUR, 2.4), seg(P, X, FNT, 1.4, "4 4"),
      dot(F1, ORG, 4.5), dot(F2, ORG, 4.5), dot(P, DIM, 4.5), dot(O, DIM, 3),
      txt(add(P, [0, -12]), "P", DIM, 13), txt(add(F1, [-4, 19]), "F₁", ORG, 12), txt(add(F2, [4, 19]), "F₂", ORG, 12),
      txt(add(mid(P, F1), [-12, 0]), "a + ex", ACC, 12.5, "end"), txt(add(mid(P, F2), [12, -4]), "a − ex", PUR, 12.5, "start"),
      txt(add(X, [0, 19]), "x", FNT, 12.5),
      cap(430, 330, "Each focal radius is linear in the x-coordinate of P: a + ex to the left focus and a − ex to the right one, so they always add to 2a." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["focal-radii"] = {
    radii: (() => {
      // Focus-directrix view of the right focal radius: PF2 = e * (distance from P to the directrix x = a/e).
      const O = [190, 170], a = 120, b = 96, c = 72, e = c / a, dx = a / e, x = 40, y = b * Math.sqrt(1 - x * x / (a * a));
      const S = (u, v) => [O[0] + u, O[1] - v];
      const P = S(x, y), F2 = S(c, 0), D = S(dx, y);
      const ok = Math.abs(dist(P, F2) - e * dist(P, D)) < 1e-6;
      return wrap(430, 330, [
        `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
        seg(S(dx, -150), S(dx, 150), PNK, 2), seg(S(-140, 0), S(dx + 20, 0), FNT, 1.1, "5 4"),
        seg(P, F2, PUR, 2.4), seg(P, D, ACC, 2, "6 4"),
        dot(P, DIM, 4.5), dot(F2, ORG, 4.5), dot(D, ACC, 3.5),
        txt(add(P, [-4, -12]), "P", DIM, 13), txt(add(F2, [0, 19]), "F₂", ORG, 12), txt(add(S(dx, -140), [-8, 0]), "x = a/e", PNK, 12, "end"),
        txt(add(mid(P, D), [0, -10]), "a/e − x", ACC, 12), txt(add(mid(P, F2), [-10, 8]), "PF₂", PUR, 12, "end"),
        cap(430, 330, "The distance to the focus is e times the distance to the directrix x = a/e, so PF₂ = e(a/e − x) = a − ex: the directrix is what makes the focal radius linear in x." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Area of a parabolic segment ----
  // y = x^2 / 2 (k = 30 px per unit), chord from x = -2 to x = 3; the inscribed triangle's apex is at x = 0.5.
  DIAGRAMS["parabolic-segment-area"] = [(() => {
    const O = [200, 292], k = 30, f = x => x * x / 2, x1 = -2, x2 = 3, xm = (x1 + x2) / 2;
    const S = (x, y) => [O[0] + k * x, O[1] - k * y];
    const A = S(x1, f(x1)), B = S(x2, f(x2)), M = S(xm, f(xm)), slope = (f(x2) - f(x1)) / (x2 - x1);
    const curve = []; for (let i = 0; i <= 60; i++) { const x = -3.3 + 7.2 * i / 60; curve.push(S(x, f(x))); }
    const seg_pts = []; for (let i = 0; i <= 40; i++) { const x = x1 + (x2 - x1) * i / 40; seg_pts.push(S(x, f(x))); }
    const d = x2 - x1, T = 0.5 * d * (f(xm) + slope * 0 - f(xm) + (f(x1) + slope * (xm - x1) - f(xm)));
    const ok = Math.abs(xm - slope) < 1e-9 && Math.abs((4 / 3) * T - Math.abs(0.5) * d ** 3 / 6) < 1e-9;
    const tan = x => f(xm) + slope * (x - xm);
    return wrap(430, 310, [
      poly(seg_pts.concat([B, A]).slice(0, -1), "none", 0, "rgba(91,140,255,0.10)"),
      poly([A, M, B], GLD, 1.8, GLDS),
      pline(curve, DIM, 2.4), seg(A, B, ACC, 2.2),
      seg(S(xm - 2.6, tan(xm - 2.6)), S(xm + 2.6, tan(xm + 2.6)), FNT, 1.4, "6 4"),
      seg(S(-3.6, 0), S(4.2, 0), FNT, 1.1, "5 4"),
      dot(A, ACC, 4), dot(B, ACC, 4), dot(M, GLD, 4),
      txt(add(A, [-8, -6]), "A", ACC, 13, "end"), txt(add(B, [8, -6]), "B", ACC, 13, "start"), txt(add(M, [0, 18]), "M", GLD, 13),
      cap(430, 310, "The chord AB cuts off a segment of the parabola. Its area is 4/3 of triangle AMB, whose vertex M is where the tangent (dashed) is parallel to AB, above the midpoint of the chord's x-interval." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["parabolic-segment-area"] = {
    exhaust: (() => {
      // Archimedes' first two steps: triangle T, then two triangles of area T/8 each.
      const O = [200, 292], k = 30, f = x => x * x / 2, x1 = -2, x2 = 3;
      const S = (x, y) => [O[0] + k * x, O[1] - k * y];
      const P = x => S(x, f(x));
      const area = (u, v, w) => Math.abs((u[0] * (v[1] - w[1]) + v[0] * (w[1] - u[1]) + w[0] * (u[1] - v[1])) / 2);
      const m = (x1 + x2) / 2, mL = (x1 + m) / 2, mR = (m + x2) / 2;
      const T = area(P(x1), P(m), P(x2)), tL = area(P(x1), P(mL), P(m)), tR = area(P(m), P(mR), P(x2));
      const ok = Math.abs(tL - T / 8) < 1e-6 && Math.abs(tR - T / 8) < 1e-6;
      const curve = []; for (let i = 0; i <= 60; i++) { const x = -3.3 + 7.2 * i / 60; curve.push(S(x, f(x))); }
      return wrap(430, 310, [
        poly([P(x1), P(m), P(x2)], GLD, 1.6, GLDS),
        poly([P(x1), P(mL), P(m)], PUR, 1.4, "rgba(155,93,229,0.14)"), poly([P(m), P(mR), P(x2)], PUR, 1.4, "rgba(155,93,229,0.14)"),
        pline(curve, DIM, 2.4), seg(P(x1), P(x2), ACC, 2),
        txt(add(S(m, (f(x1) + f(x2)) / 2), [0, 16]), "T", GLD, 13),
        txt(add(P(mL), [-14, -4]), "T/8", PUR, 12, "end"), txt(add(P(mR), [14, -4]), "T/8", PUR, 12, "start"),
        cap(430, 310, "After the first triangle T, each leftover piece is a segment of half the width, whose triangle has area T/8. The pieces keep halving, so the segment's area is T(1 + 1/4 + 1/16 + ⋯) = 4T/3." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---------- Conics ----------
  // Every conic below is plotted from its own equation at a stated scale, so the
  // foci, vertices and asymptotes land where the algebra puts them rather than
  // where they look right. The 3-4-5 and 5-12-13 triples keep a, b, c integral.

  DIAGRAMS["ellipse-properties"] = [(() => {
    const O = [215, 172], a = 150, b = 120, c = Math.sqrt(a * a - b * b);   // 90, from 3-4-5
    const F1 = [O[0] - c, O[1]], F2 = [O[0] + c, O[1]], B = [O[0], O[1] - b];
    return wrap(430, 340, [
      `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
      seg([O[0] - a, O[1]], [O[0] + a, O[1]], FNT, 1.2, "5 4"),
      seg(B, F2, ACC, 2.4), seg(O, B, GLD, 2.4), seg(O, F2, ORG, 2.4),
      rightAngle(O, B, F2, 11),
      dot(O, DIM, 3.5), dot(F1, ORG, 4.5), dot(F2, ORG, 4.5), dot(B, GLD, 4),
      txt(add(mid(O, B), [-11, 2]), "b", GLD, 13),
      txt(add(mid(O, F2), [0, 16]), "c", ORG, 13),
      txt(add(mid(B, F2), [14, -2]), "a", ACC, 13),
      txt(add(F1, [-2, 19]), "F₁", ORG, 12), txt(add(F2, [4, 19]), "F₂", ORG, 12),
      cap(430, 340, "at the end of the minor axis both focal radii equal a, so a² = b² + c² is a right triangle, not a formula to memorize")
    ]);
  })()];

  DIAGRAMS["hyperbola-properties"] = [(() => {
    const O = [215, 170], a = 48, b = 64, c = Math.sqrt(a * a + b * b);     // 80, from 3-4-5
    const YM = 148;                                       // clip height
    const tm = Math.asinh(YM / b);
    const arm = s => {
      const pts = [];
      for (let i = -24; i <= 24; i++) {
        const t = tm * i / 24;
        pts.push([O[0] + s * a * Math.cosh(t), O[1] - b * Math.sinh(t)]);
      }
      return pts;
    };
    const xa = YM * a / b;                                 // asymptote reach at y = YM
    return wrap(430, 340, [
      seg([O[0] - xa, O[1] + YM], [O[0] + xa, O[1] - YM], FNT, 1.3, "6 4"),
      seg([O[0] - xa, O[1] - YM], [O[0] + xa, O[1] + YM], FNT, 1.3, "6 4"),
      pline(arm(1), DIM, 2.4), pline(arm(-1), DIM, 2.4),
      dot(O, DIM, 3.5),
      dot([O[0] - a, O[1]], ACC, 4), dot([O[0] + a, O[1]], ACC, 4),
      dot([O[0] - c, O[1]], ORG, 4.5), dot([O[0] + c, O[1]], ORG, 4.5),
      seg(O, [O[0] + a, O[1]], ACC, 2.6),
      txt([O[0] + a / 2, O[1] + 19], "a", ACC, 12.5),
      txt([O[0] + c + 4, O[1] + 20], "F₂", ORG, 12),
      txt([O[0] - c - 4, O[1] + 20], "F₁", ORG, 12),
      txt([O[0] + xa - 46, O[1] - YM + 30], "y = (b/a)x", FNT, 11, "end"),
      cap(430, 340, "drop the 1 from x²/a² − y²/b² = 1 and it factors into the two dashed asymptotes, which cap every slope the branches can reach")
    ]);
  })()];

  DIAGRAMS["parabola-focus-directrix"] = [(() => {
    const V = [215, 240], p = 44;
    const F = [V[0], V[1] - p], dy = V[1] + p;             // directrix y = V + p
    const Y = x => V[1] - x * x / (4 * p);
    const pts = [];
    for (let i = -30; i <= 30; i++) { const x = 150 * i / 30; pts.push([V[0] + x, Y(x)]); }
    const P = [V[0] + 120, Y(120)], Pd = [V[0] + 120, dy];
    const L1 = [V[0] - 2 * p, F[1]], L2 = [V[0] + 2 * p, F[1]];
    return wrap(430, 340, [
      seg([50, dy], [380, dy], PNK, 2),
      pline(pts, DIM, 2.4),
      seg(L1, L2, GLD, 3), dot(L1, GLD, 3.5), dot(L2, GLD, 3.5),
      seg(P, F, ACC, 2.2), seg(P, Pd, ACC, 2.2),
      dot(F, ORG, 5), dot(P, ACC, 4.5), dot(V, DIM, 3.5), dot(Pd, ACC, 3.5),
      txt(add(F, [-14, 6]), "F", ORG, 13),
      txt(add(V, [-13, 6]), "V", DIM, 12.5),
      txt(add(P, [11, -4]), "P", ACC, 13, "start"),
      txt([V[0] - 2 * p + 26, F[1] - 10], "4p", GLD, 12),
      txt([70, dy + 18], "directrix", PNK, 11.5, "start"),
      cap(430, 340, "PF equals the vertical drop from P to the directrix: that is the definition, and the chord through F has length 4p")
    ]);
  })()];

  DIAGRAMS["eccentricity"] = [(() => {
    // One focus, one directrix, r = ed / (1 + e cos theta). The ellipse and the
    // parabola share a scale; the hyperbola needs its own, which is the honest
    // reason it gets a second panel rather than being squeezed into this one.
    const O = [292, 150], d = 118;
    const arc = (e, box) => {
      const pts = [];
      for (let i = -300; i <= 300; i++) {
        const th = Math.PI * i / 301, den = 1 + e * Math.cos(th);
        if (den <= 0.02) continue;
        const r = e * d / den;
        const q = [O[0] + r * Math.cos(th), O[1] - r * Math.sin(th)];
        if (q[0] < box[0] || q[0] > box[1] || q[1] < box[2] || q[1] > box[3]) continue;
        pts.push(q);
      }
      return pts;
    };
    const BOX = [14, 418, 14, 286];
    return wrap(430, 300, [
      seg([O[0] + d, 20], [O[0] + d, 280], PNK, 2, "6 4"),
      pline(arc(1, BOX), GLD, 2.4), pline(arc(0.5, BOX), ACC, 2.4),
      dot(O, DIM, 5), txt(add(O, [-3, 19]), "F", DIM, 13),
      txt([O[0] + d - 7, 34], "directrix", PNK, 11, "end"),
      txt([O[0] - 128, O[1] - 30], "e = ½", ACC, 12, "end"),
      txt([O[0] - 44, O[1] - 116], "e = 1", GLD, 12, "end"),
      cap(430, 300, "same focus, same directrix: at e = ½ the curve closes into an ellipse, and at e = 1 it fails to close and runs off as a parabola")
    ]);
  })(), (() => {
    const O = [300, 150], d = 60, e = 1.6;
    const pts = [];
    for (let i = -300; i <= 300; i++) {
      const th = Math.PI * i / 301, den = 1 + e * Math.cos(th);
      if (den <= 0.02) continue;
      const r = e * d / den;
      const q = [O[0] + r * Math.cos(th), O[1] - r * Math.sin(th)];
      if (q[0] < 14 || q[0] > 418 || q[1] < 14 || q[1] > 286) continue;
      pts.push(q);
    }
    return wrap(430, 300, [
      seg([O[0] + d, 20], [O[0] + d, 280], PNK, 2, "6 4"),
      pline(pts, ORG, 2.4),
      dot(O, DIM, 5), txt(add(O, [-3, 19]), "F", DIM, 13),
      txt([O[0] + d + 7, 34], "directrix", PNK, 11, "start"),
      txt([O[0] - 44, O[1] - 112], "e = 1.6", ORG, 12, "end"),
      cap(430, 300, "past e = 1 the curve opens wider still and becomes one branch of a hyperbola; the scale here is smaller, since a fixed directrix sends it off the page fast")
    ]);
  })()];

  DIAGRAMS["conic-classification"] = [(() => {
    // 5x² − 6xy + 5y² = 8 is 2u² + 8v² = 8 after a 45° turn: semi-axes 2 and 1.
    const O = [215, 158], s = 62;
    const u = [Math.SQRT1_2, -Math.SQRT1_2], v = [Math.SQRT1_2, Math.SQRT1_2];
    const A1 = add(O, mul(u, 2 * s)), A2 = sub(O, mul(u, 2 * s));
    const B1 = add(O, mul(v, s)), B2 = sub(O, mul(v, s));
    return wrap(430, 300, [
      `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${2 * s}" ry="${s}" transform="rotate(-45 ${O[0]} ${O[1]})" fill="none" stroke="${DIM}" stroke-width="2.4"/>`,
      seg(A2, A1, ACC, 1.6, "5 4"), seg(B2, B1, GLD, 1.6, "5 4"),
      dot(O, DIM, 3.5),
      txt(add(A1, [12, 2]), "u", ACC, 12.5), txt(add(B1, [12, 6]), "v", GLD, 12.5),
      cap(430, 300, "5x² − 6xy + 5y² = 8 has B² − 4AC = −64 < 0, so it is an ellipse; the xy term only means its axes are turned 45°")
    ]);
  })(), (() => {
    // x² − 4xy + 4y² + 3x − 6y − 4 = 0 factors as (x−2y−1)(x−2y+4) = 0.
    const O = [215, 168], s = 20;
    const P = (x, y) => [O[0] + s * x, O[1] - s * y];
    const line = k => [P(-7, (-7 - k) / 2), P(7, (7 - k) / 2)];
    const [a1, a2] = line(1), [b1, b2] = line(-4);
    return wrap(430, 300, [
      seg(a1, a2, ORG, 2.4), seg(b1, b2, ORG, 2.4),
      txt(add(a2, [10, 6]), "x − 2y = 1", ORG, 11, "start"),
      txt(add(b2, [10, 6]), "x − 2y = −4", ORG, 11, "start"),
      cap(430, 300, "same test, degenerate answer: B² − 4AC = 0 here too, but the curve is a pair of parallel lines, not a parabola")
    ]);
  })()];

  DIAGRAMS["conic-reflective-property"] = [(() => {
    const O = [212, 152], a = 125, b = 100, c = Math.sqrt(a * a - b * b);   // 75, from 3-4-5
    const F1 = [O[0] - c, O[1]], F2 = [O[0] + c, O[1]];
    const t = rad(68);
    const T = [O[0] + a * Math.cos(t), O[1] - b * Math.sin(t)];
    const tg = norm([-a * Math.sin(t), -b * Math.cos(t)]);
    return wrap(430, 300, [
      `<ellipse cx="${O[0]}" cy="${O[1]}" rx="${a}" ry="${b}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
      seg(sub(T, mul(tg, 86)), add(T, mul(tg, 86)), FNT, 1.8, "6 4"),
      seg(F1, T, ACC, 2.4), seg(T, F2, ORG, 2.4),
      angleArc(T, F1, add(T, mul(tg, 40)), 26, ACC),
      angleArc(T, F2, sub(T, mul(tg, 40)), 26, ORG),
      dot(F1, DIM, 4.5), dot(F2, DIM, 4.5), dot(T, GLD, 4.5),
      txt(add(F1, [-2, 19]), "F₁", DIM, 12), txt(add(F2, [2, 19]), "F₂", DIM, 12),
      txt(add(T, [2, -13]), "T", GLD, 13),
      cap(430, 300, "the tangent at T makes equal angles with TF₁ and TF₂, so a ray leaving one focus arrives at the other")
    ]);
  })(), (() => {
    const V = [215, 246], p = 40, F = [V[0], V[1] - p];
    const Y = x => V[1] - x * x / (4 * p);
    const pts = [];
    for (let i = -26; i <= 26; i++) { const x = 130 * i / 26; pts.push([V[0] + x, Y(x)]); }
    const hits = [-104, -40, 62].map(x => [V[0] + x, Y(x)]);
    return wrap(430, 300, [
      pline(pts, DIM, 2.4),
      ...hits.map(H => seg(F, H, ACC, 1.9)),
      ...hits.map(H => seg(H, [H[0], 44], ORG, 1.9)),
      ...hits.map(H => dot(H, GLD, 3.8)),
      dot(F, DIM, 5), txt(add(F, [-13, 5]), "F", DIM, 13),
      cap(430, 300, "on a parabola the second focus is at infinity, so every ray out of F leaves parallel to the axis")
    ]);
  })()];


  DIAGRAMS["projected-area-cosine"] = [(() => {
    // A rectangle in a plane hinged along the y-axis and tilted by theta, plus the
    // same rectangle's shadow on z = 0. Both come from true (x, y, z) points, so the
    // shadow really is the original shortened by cos(theta) in one direction.
    // The origin is placed from the projected bounding box, not by eye.
    const th = rad(38), L = 46, w = 40, s = 4.5;
    const cx = w * Math.cos(th), cz = w * Math.sin(th);
    const top3 = [[0, 0, 0], [0, L, 0], [cx, L, cz], [cx, 0, cz]];
    const bot3 = [[0, 0, 0], [0, L, 0], [cx, L, 0], [cx, 0, 0]];
    const raw = v => [s * (AX3.ex[0] * v[0] + AX3.ey[0] * v[1]),
                      s * (AX3.ex[1] * v[0] + AX3.ey[1] * v[1] + AX3.ez[1] * v[2])];
    const all = top3.concat(bot3).map(raw);
    const xs = all.map(q => q[0]), ys = all.map(q => q[1]);
    const O = [215 - (Math.min(...xs) + Math.max(...xs)) / 2,
               168 - (Math.min(...ys) + Math.max(...ys)) / 2];
    const P = proj3(O, s, AX3);
    const top = top3.map(v => P(v[0], v[1], v[2])), bot = bot3.map(v => P(v[0], v[1], v[2]));
    return wrap(430, 330, [
      poly(bot, FNT, 1.8, "rgba(91,140,255,0.10)", "5 4"),
      poly(top, ACC, 2.4, ACCS),
      seg(top[2], bot[2], PNK, 1.7, "4 4"), seg(top[3], bot[3], PNK, 1.7, "4 4"),
      seg(P(0, 0, 0), P(0, L, 0), DIM, 3),
      angleArc(P(0, 0, 0), P(cx, 0, 0), P(cx, 0, cz), 34, ORG),
      txt(add(P(0, 0, 0), [-34, -10]), "θ", ORG, 13),
      txt(add(mid(top[2], top[3]), [8, -12]), "area A", ACC, 12, "start"),
      txt(add(mid(bot[2], bot[3]), [10, 24]), "A · cos θ", FNT, 12, "start"),
      cap(430, 330, "the hinge keeps its length and the perpendicular direction shrinks by cos θ, so every region on the tilted plane casts a shadow of cos θ times its area")
    ]);
  })()];


  DIAGRAMS["euler-line-parallel-side"] = [(() => {
    // tan B tan C = 3, taken as C = 45 degrees and tan B = 3. The triangle is built
    // from those angles and O, H, D come from the existing constructors, so the line
    // OH comes out horizontal because the configuration makes it so, not because it
    // was drawn that way.
    const Bang = Math.atan(3), Cang = rad(45), Aang = Math.PI - Bang - Cang;
    const k = 148, a = 2 * Math.sin(Aang), b = 2 * Math.sin(Bang), c = 2 * Math.sin(Cang);
    const Bp = [96, 286], Cp = [96 + k * a, 286];
    const ax = (c * c - b * b + a * a) / (2 * a);
    const Ap = [96 + k * ax, 286 - k * Math.sqrt(c * c - ax * ax)];
    const O = circumcenterOf(Ap, Bp, Cp), H = orthocenterOf(Ap, Bp, Cp), D = foot(Ap, Bp, Cp);
    // O's own foot on BC. It lands on the midpoint, because the perpendicular from the
    // circumcenter to a chord bisects it -- the single tick on each half says so.
    const M = foot(O, Bp, Cp);
    const eL = [40, O[1]], eR = [396, O[1]];
    return wrap(430, 340, [
      poly([Ap, Bp, Cp], DIM, 2),
      seg(Ap, D, FNT, 1.5, "5 4"), rightAngle(D, Ap, Cp, 10),
      seg(eL, eR, GLD, 2, "7 5"),
      seg(Ap, H, ACC, 3.4), seg(H, D, ORG, 3.4),
      seg(O, M, GLD, 1.4, "3 4"), rightAngle(M, O, Cp, 9, GLD),
      // The equal-halves ticks cross BC itself, as in a textbook figure. The midpoint of
      // BM coincides with the altitude foot D here, so each tick sits a little off its
      // half's midpoint, mirrored about M, where it cannot hide under the altitude.
      ...[add(Bp, mul(sub(M, Bp), 0.32)), sub(Cp, mul(sub(Cp, M), 0.32))].map(q => seg(add(q, [0, -6]), add(q, [0, 6]), GLD, 2.2)),
      dot(O, GLD, 5), dot(H, ACC, 5), dot(D, ORG, 4), dot(Ap, DIM, 4), dot(Bp, DIM, 4), dot(Cp, DIM, 4),
      txt(add(Ap, [0, -12]), "A", DIM, 13),
      txt(add(Bp, [-13, 6]), "B", DIM, 13), txt(add(Cp, [13, 6]), "C", DIM, 13),
      txt(add(O, [10, -9]), "O", GLD, 13, "start"),
      txt(add(H, [-13, -6]), "H", ACC, 13, "end"),
      txt(add(D, [-13, 17]), "D", ORG, 12.5),
      dot(M, GLD, 4), txt(add(M, [14, 15]), "M", GLD, 12.5),
      txt(add(mid(Ap, H), [-11, 4]), "2t", ACC, 12.5, "end"),
      txt(add(mid(H, D), [-11, 4]), "t", ORG, 12.5, "end"),
      txt([eR[0] - 6, O[1] - 10], "Euler line", GLD, 11, "end"),
      cap(430, 340, "O and H stand at the same height above BC, and that height is always half of AH, so AH = 2·HD, and in angles tan B · tan C = 3. O drops onto the midpoint M, since the perpendicular from a circumcenter bisects its chord")
    ]);
  })()];


  DIAGRAMS["perpendicular-bisector-locus"] = [(() => {
    // AB sits mid-canvas so the bisector has room on BOTH sides -- P above it and Q below
    // are the two cases the caption talks about, and the earlier version pushed P off the
    // bottom edge entirely.
    const A = [112, 196], B = [318, 196], M = mid(A, B);
    const n = mul(norm(perp(sub(B, A))), 108);              // along the bisector
    const P = sub(M, mul(n, 1.0)), Q = add(M, mul(n, 0.62));
    return wrap(430, 340, [
      seg(sub(M, n), add(M, n), GLD, 2.4, "7 5"),
      seg(A, B, DIM, 2.2),
      rightAngle(M, A, P, 11, GLD),
      seg(A, P, ACC, 2), seg(B, P, ACC, 2),
      seg(A, Q, PNK, 1.8, "4 4"), seg(B, Q, PNK, 1.8, "4 4"),
      ...[mid(A, M), mid(M, B)].map(q => seg(add(q, [0, -6]), add(q, [0, 6]), DIM, 2.2)),
      dot(A, DIM, 4.5), dot(B, DIM, 4.5), dot(M, DIM, 4), dot(P, ACC, 5), dot(Q, PNK, 4.5),
      txt(add(A, [-14, 6]), "A", DIM, 13), txt(add(B, [14, 6]), "B", DIM, 13),
      txt(add(M, [-15, 17]), "M", DIM, 12.5),
      txt(add(P, [0, -13]), "P", ACC, 13), txt(add(Q, [15, 6]), "Q", PNK, 13),
      cap(430, 340, "every point of the dashed line is the same distance from A and B, and every point that is, lies on it: PA = PB and QA = QB")
    ]);
  })()];

  DIAGRAMS["isosceles-triangle"] = [(() => {
    // Equal sides 13, base 10, height 12 (two 5-12-13 halves) at 17 px per unit: the numbers the
    // caption quotes, so the figure and the height formula agree.
    const k = 17, M = [215, 268], B = [215 - 5 * k, 268], C = [215 + 5 * k, 268], A = [215, 268 - 12 * k];
    const ok = Math.abs(dist(A, B) - 13 * k) < 1e-9 && Math.abs(dist(A, B) - dist(A, C)) < 1e-9
      && Math.abs((A[0] - M[0]) * (C[0] - B[0]) + (A[1] - M[1]) * (C[1] - B[1])) < 1e-9 && Math.abs(dist(B, M) - dist(M, C)) < 1e-9;
    return wrap(430, 340, [
      poly([A, B, C], DIM, 2.2, ACCS),
      seg(A, M, GLD, 2, "6 4"), rightAngle(M, C, A, 11, GLD),
      ticksOn(A, B, 1, ACC), ticksOn(A, C, 1, ACC), ticksOn(B, M, 2, DIM), ticksOn(M, C, 2, DIM),
      angleArc(B, C, A, 26, ORG), angleArc(C, A, B, 26, ORG),
      dot(A, DIM, 4.5), dot(B, DIM, 4.5), dot(C, DIM, 4.5), dot(M, DIM, 4),
      txt(add(A, [0, -12]), "A", DIM, 13), txt(add(B, [-14, 7]), "B", DIM, 13), txt(add(C, [14, 7]), "C", DIM, 13), txt(add(M, [0, 20]), "M", DIM, 12.5),
      txt(add(mid(A, B), [-24, 2]), "13", ACC, 12.5), txt(add(mid(A, C), [24, 2]), "13", ACC, 12.5), txt(add(mid(A, M), [15, 14]), "12", GLD, 12.5),
      txt(add(mid(B, M), [0, -10]), "5", DIM, 12), txt(add(mid(M, C), [0, -10]), "5", DIM, 12),
      cap(430, 340, "equal sides AB = AC face equal angles at B and C, and the line from A to the midpoint M of BC is the altitude, the median and the angle bisector at once (here 5² + 12² = 13²)" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["cotangent-rule"] = [(() => {
    // a = 13, b = 14, c = 15 at k = 19 -- the triangle the worked example uses, so the figure and
    // the numbers below it agree. A sits 99/13 along BC and 12.923 up (sides 15 and 14 from B, C).
    const k = 19, B = [82, 282], C = [82 + 13 * k, 282], A = [82 + (99 / 13) * k, 282 - Math.sqrt(225 - (99 / 13) ** 2) * k];
    const F = foot(A, B, C);
    return wrap(430, 340, [
      poly([A, B, C], DIM, 2.2, ACCS),
      seg(A, F, FNT, 1.6, "5 4"), rightAngle(F, A, C, 10),
      angleArc(A, B, C, 30, ORG),
      dot(A, DIM, 4.5), dot(B, DIM, 4.5), dot(C, DIM, 4.5),
      txt(add(A, [0, -13]), "A", DIM, 13),
      txt(add(B, [-14, 7]), "B", DIM, 13), txt(add(C, [14, 7]), "C", DIM, 13),
      txt(add(mid(A, B), [-8, -4]), "c = 15", DIM, 12, "end"),
      txt(add(mid(A, C), [10, -2]), "b = 14", DIM, 12, "start"),
      txt([mid(B, C)[0], 305], "a = 13", DIM, 12),
      txt(add(A, [-9, 40]), "\u2220A", ORG, 12, "end"),
      cap(430, 340, "cot A = (b² + c² − a²) / 4K: the law of cosines over the sine area formula, with the bc canceling")
    ]);
  })()];

  DIAGRAMS["rotation-center"] = [(() => {
    // 90 degrees about O. P, Q and their images are rotated for real, and the center is
    // recovered by intersecting the two bisectors -- so the figure proves its own claim.
    // 120 degrees, not 90: under a quarter turn Q lands almost on top of P for most
    // choices of the two points, and their labels collide. A wider angle separates all
    // four points without making the construction any less typical.
    const O = [214, 190], th = rad(120);
    const rot = p => {
      const v = sub(p, O);
      return [O[0] + v[0] * Math.cos(th) - v[1] * Math.sin(th),
              O[1] + v[0] * Math.sin(th) + v[1] * Math.cos(th)];
    };
    const P = [O[0] + 130, O[1]], Q = [O[0], O[1] - 120];
    const Pp = rot(P), Qp = rot(Q);
    const bis = (X, Y) => { const m = mid(X, Y), d = mul(norm(perp(sub(Y, X))), 150); return [sub(m, d), add(m, d)]; };
    const b1 = bis(P, Pp), b2 = bis(Q, Qp);
    const hit = lineInt(b1[0], b1[1], b2[0], b2[1]);        // lands on O by construction
    return wrap(430, 380, [
      seg(b1[0], b1[1], GLD, 1.8, "6 4"), seg(b2[0], b2[1], GLD, 1.8, "6 4"),
      seg(P, Pp, PNK, 1.8), seg(Q, Qp, PNK, 1.8),
      seg(hit, P, ACC, 1.6, "3 4"), seg(hit, Pp, ACC, 1.6, "3 4"),
      angleArc(hit, P, Pp, 34, ORG),
      dot(P, ACC, 4.5), dot(Pp, ACC, 4.5), dot(Q, DIM, 4.5), dot(Qp, DIM, 4.5), dot(hit, ORG, 6),
      // Every label is pushed straight out from O. The two bisectors and all four spokes
      // pass through O, so radially outward is the one direction guaranteed to be clear of
      // them -- placing these by hand is what left Q′ sitting on top of P.
      ...[[P, "P", ACC], [Pp, "P′", ACC], [Q, "Q", DIM], [Qp, "Q′", DIM]].map(([pt, t, c]) =>
        txt(add(add(pt, mul(norm(sub(pt, hit)), 19)), [0, 4]), t, c, 13)),
      txt(add(hit, [-15, -10]), "O", ORG, 13, "end"),
      txt(add(add(hit, mul(norm(add(norm(sub(P, hit)), norm(sub(Pp, hit)))), 52)), [0, 4]), "θ", ORG, 13),
      cap(430, 380, "O is equidistant from each point and its image, so it sits on both dashed perpendicular bisectors: two pairs are enough to find it")
    ]);
  })()];

  DIAGRAMS["zonogon-minkowski"] = [(() => {
    // The Minkowski sum of three segments, built the way the definition says: sort the
    // generators by direction, walk them, then walk their negatives. The hexagon closes
    // because each generator is traversed exactly twice -- so the three edges leaving the
    // start vertex ARE the three generators, and highlighting those says more than drawing
    // the vectors loose inside the shape, which was the earlier version's mistake.
    const O = [150, 286], s = 29;
    const gens = [[3, 0], [0, 4], [-1, 1]].map(v => [v[0] * s, -v[1] * s]);
    const byAngle = gens.slice().sort((u, v) => Math.atan2(-u[1], u[0]) - Math.atan2(-v[1], v[0]));
    const pts = [O];
    byAngle.forEach(v => pts.push(add(pts[pts.length - 1], v)));
    byAngle.forEach(v => pts.push(sub(pts[pts.length - 1], v)));
    pts.pop();                                              // the last step returns to O
    const cen = mul(pts.reduce(add, [0, 0]), 1 / pts.length);
    const COL = [ORG, GLD, PNK];
    const label = v => "(" + Math.round(v[0] / s) + ", " + Math.round(-v[1] / s) + ")";
    // Each generator edge, drawn where it actually is, with its vector set outside the
    // polygon along the outward normal so no label can sit on a line.
    const edges = byAngle.map((v, i) => {
      const a = pts[i], b = pts[i + 1], m = mid(a, b);
      const out = mul(norm(sub(m, cen)), 21);
      return seg(a, b, COL[i], 4) + txt(add(add(m, out), [0, 4]), label(v), COL[i], 11.5);
    });
    return wrap(430, 340, [
      poly(pts, ACC, 2.2, ACCS),
      ...edges,
      dot(O, DIM, 5),
      txt(add(O, [-6, 19]), "O", DIM, 12.5, "end"),
      cap(430, 340, "the three colored edges are the generators themselves; each reappears opposite as its negative, so the perimeter is 2(3 + 4 + √2) whatever directions they point")
    ]);
  })()];


  // ---------- Deeper configurations ----------
  // Each of these is constructed, never arranged: the reflections are real reflections, the
  // tangent circle is found by bisection, the incentres are computed. Where a figure asserts
  // a collinearity or a concyclicity, the points are placed independently and the claim is
  // something you can measure off the emitted SVG.

  DIAGRAMS["steiner-line"] = [(() => {
    // Its own triangle rather than the shared one: reflections of a circumcircle point run
    // far outside a large frame, so R and the vertex angles were picked by fitting every
    // derived point (feet, reflections, H, the circle) inside the canvas.
    const O = [215, 178], R = 80;
    const V = [-90, 30, 160].map(d => onC(O, R, d));
    const [Aa, Bb, Cc] = V;
    const H = orthocenterOf(Aa, Bb, Cc);
    const P = onC(O, R, 90);
    const refl = (Q, U, W) => { const f = foot(Q, U, W); return sub(mul(f, 2), Q); };
    const fs = [foot(P, Bb, Cc), foot(P, Aa, Cc), foot(P, Aa, Bb)];
    const rs = [refl(P, Bb, Cc), refl(P, Aa, Cc), refl(P, Aa, Bb)];
    // Span the EXTREMES of all three points, not an arbitrary pair: the middle reflection
    // sits outside the rs[0]-rs[2] range, and a shorter line left it as a dot floating in
    // space -- the exact opposite of what the figure is meant to show.
    const span = (ps, k) => {
      const d = norm(sub(ps[2], ps[0]));
      const ts = ps.map(q => (q[0] - ps[0][0]) * d[0] + (q[1] - ps[0][1]) * d[1]);
      const lo = Math.min(...ts), hi = Math.max(...ts), pad = (hi - lo) * k;
      return [add(ps[0], mul(d, lo - pad)), add(ps[0], mul(d, hi + pad))];
    };
    const [sL, sR] = span(fs, 0.12), [tL, tR] = span(rs, 0.06);
    return wrap(430, 360, [
      circ(O, R, FNT, 1.4),
      poly(V, DIM, 2),
      seg(sL, sR, GLD, 1.8, "5 4"),
      seg(tL, tR, ACC, 2.2),
      ...fs.map(q => seg(P, q, FNT, 1.1, "3 3")),
      ...fs.map(q => dot(q, GLD, 3.2)),
      ...rs.map(q => dot(q, ACC, 4)),
      dot(P, PNK, 5), dot(H, ORG, 5),
      ...V.map((v, k) => txt(add(add(v, mul(norm(sub(v, O)), 15)), [0, 4]), "ABC"[k], DIM, 12.5)),
      txt(add(add(P, mul(norm(sub(P, O)), 16)), [0, 4]), "P", PNK, 13),
      txt(add(H, [-12, -8]), "H", ORG, 13, "end"),
      cap(430, 360, "the three reflections of P (solid) are collinear on a line through H, and that line is the Simson line (dashed) doubled from P")
    ]);
  })()];

  DIAGRAMS["anticomplementary-triangle"] = [(() => {
    // The anticomplementary triangle is twice the size, so the inner triangle has to be
    // small: these vertices put G at the canvas center and keep A′B′C′ inside the frame.
    const Aa = [215, 128], Bb = [150, 238], Cc = [280, 213];
    const G = centroidOf(Aa, Bb, Cc);
    const anti = [Aa, Bb, Cc].map(V => sub(G, mul(sub(V, G), 2)));
    const Oa = circumcenterOf(anti[0], anti[1], anti[2]);   // lands on H of ABC
    return wrap(430, 360, [
      poly(anti, ACC, 2.2, ACCS),
      poly([Aa, Bb, Cc], DIM, 2.2),
      ...[[anti[1], anti[2]], [anti[0], anti[2]], [anti[0], anti[1]]].map(([u, w]) => dot(mid(u, w), GLD, 4)),
      dot(G, DIM, 4), dot(Oa, ORG, 5.5),
      txt(add(G, [12, 5]), "G", DIM, 12.5, "start"),
      txt(add(Oa, [13, -7]), "H", ORG, 12.5, "start"),
      txt(add(anti[0], [0, -12]), "A′", ACC, 13),
      txt(add(anti[1], [-13, 11]), "B′", ACC, 13, "end"),
      txt(add(anti[2], [14, 11]), "C′", ACC, 13, "start"),
      cap(430, 360, "A, B, C (gold) are the midpoints of A′B′C′, by the homothety at G of ratio −2, so R doubles and A′B′C′ has its circumcenter at H")
    ]);
  })()];


  DIAGRAMS["ptolemy-second-theorem"] = [(() => {
    const O = [215, 180], R = 118;
    const V = [-128, -28, 46, 150].map(d => onC(O, R, d));
    const [Pa, Pb, Pc, Pd] = V;
    return wrap(430, 360, [
      circ(O, R, FNT, 1.4),
      poly(V, DIM, 2.2),
      seg(Pa, Pc, ACC, 2.6), seg(Pb, Pd, ORG, 2.6),
      ...V.map((v, k) => dot(v, DIM, 4.5)),
      ...V.map((v, k) => txt(add(add(v, mul(norm(sub(v, O)), 16)), [0, 4]), "ABCD"[k], DIM, 13)),
      txt(add(mid(Pa, Pc), [8, -8]), "AC", ACC, 12, "start"),
      txt(add(mid(Pb, Pd), [-8, 14]), "BD", ORG, 12, "end"),
      cap(430, 360, "Ptolemy gives the product AC·BD; the second theorem gives the ratio AC/BD, and together they pin down each diagonal from the four sides")
    ]);
  })(), ...DIAGRAMS["cyclic-quad-diagonals"]];
  delete DIAGRAMS["cyclic-quad-diagonals"];

  DIAGRAMS["poncelet-closure"] = [(() => {
    // A genuine bicentric pair: pick R and r, take d from Euler's relation, then build two
    // triangles from different starting points -- both close, which is the theorem.
    const R = 120, r = 50, d = Math.sqrt(R * R - 2 * R * r);
    const O = [215, 176], I = [O[0] + d, O[1]];
    // a triangle inscribed in (O,R) and tangent to (I,r): start at angle t, the other two
    // vertices follow from the tangent lines, so just solve for them numerically.
    const tri = t0 => {
      const pts = [onC(O, R, t0)];
      for (let k = 0; k < 2; k++) {
        const P = pts[pts.length - 1];
        // the next vertex: the far intersection of the tangent from P to (I,r) with (O,R)
        const dp = dist(P, I), phi = Math.asin(Math.min(1, r / dp));   // angle between PI and the tangent
        const base = Math.atan2(I[1] - P[1], I[0] - P[0]);
        const dir = [Math.cos(base - phi), Math.sin(base - phi)];
        const hits = circleLineInts(O, R, P, add(P, dir));
        pts.push(dist(hits[0], P) > 1 ? hits[0] : hits[1]);
      }
      return pts;
    };
    const t1 = tri(-64), t2 = tri(58);
    // The theorem's content: the third side, never constructed as a tangent, is one anyway.
    const ok = [t1, t2].every(t => Math.abs(dist(I, foot(I, t[2], t[0])) - r) < 0.5);
    return wrap(430, 360, [
      circ(O, R, DIM, 1.8), circ(I, r, GLD, 1.8),
      poly(t1, ACC, 2.2), poly(t2, PNK, 1.8, "none", "6 4"),
      dot(O, DIM, 4), dot(I, GLD, 4),
      txt(add(O, [-13, -8]), "O", DIM, 12.5, "end"),
      txt(add(I, [11, -7]), "I", GLD, 12.5, "start"),
      cap(430, 360, "d² = R² − 2Rr holds here, so a bicentric triangle exists, and by Poncelet every starting point gives one, as the dashed second triangle shows" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["conway-circle"] = [(() => {
    // The Conway radius is sqrt(r^2 + s^2), which is a shade more than the semiperimeter --
    // so the triangle has to be small or the circle leaves the frame. These vertices were
    // chosen by fitting the six extension points and the whole circle inside the canvas.
    const Aa = [215, 122], Bb = [161, 217], Cc = [263, 213];
    const a = dist(Bb, Cc), b = dist(Aa, Cc), c = dist(Aa, Bb);
    const I = incenterOf(Aa, Bb, Cc);
    const sp = (a + b + c) / 2, K = Math.abs((Bb[0] - Aa[0]) * (Cc[1] - Aa[1]) - (Cc[0] - Aa[0]) * (Bb[1] - Aa[1])) / 2;
    const rr = K / sp;
    const beyond = (V, W, len) => add(V, mul(norm(sub(V, W)), len));
    const six = [beyond(Aa, Bb, a), beyond(Aa, Cc, a), beyond(Bb, Aa, b),
                 beyond(Bb, Cc, b), beyond(Cc, Aa, c), beyond(Cc, Bb, c)];
    return wrap(430, 360, [
      circ(I, Math.sqrt(rr * rr + sp * sp), ACC, 1.8),
      circ(I, rr, GLD, 1.5, "none", "4 3"),
      ...[[six[0], six[2]], [six[3], six[5]], [six[1], six[4]]].map(([u, w]) => seg(u, w, FNT, 1.4)),
      poly([Aa, Bb, Cc], DIM, 2.2),
      ...six.map(q => dot(q, ACC, 4)),
      dot(I, GLD, 4),
      txt(add(I, [0, 17]), "I", GLD, 12.5),
      cap(430, 360, "each side runs on past each endpoint by the length of the opposite side; the six ends lie on one circle about I of radius √(r² + s²)")
    ]);
  })()];


  DIAGRAMS["sawayama-thebault"] = [(() => {
    // The tangent circle is FOUND, not drawn: its center runs along the bisector of angle
    // ADC, and the distance is solved by bisection on |O-center| = R - rho. The collinearity
    // of the two touch points with I is then something the figure exhibits rather than claims.
    // Shrunk from the first attempt: the circumcircle of a wide triangle overshot the frame
    // and got sliced flat, which check-diagrams rightly rejects.
    const Aa = [192, 92], Bb = [96, 266], Cc = [338, 266];
    const O = circumcenterOf(Aa, Bb, Cc), R = dist(O, Aa), I = incenterOf(Aa, Bb, Cc);
    const D = lerp(Bb, Cc, 0.42);
    const uA = norm(sub(Aa, D)), uC = norm(sub(Cc, D));
    const bis = norm(add(uA, uC));
    const half = Math.acos(Math.max(-1, Math.min(1, uA[0] * uC[0] + uA[1] * uC[1]))) / 2;
    const f = u => dist(O, add(D, mul(bis, u))) - (R - u * Math.sin(half));
    let lo = 1e-4, hi = 3 * R;
    for (let k = 0; k < 160; k++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; }
    const u = (lo + hi) / 2, P = add(D, mul(bis, u)), rho = u * Math.sin(half);
    const E = foot(P, D, Aa), F = foot(P, D, Cc);
    const ext = (U, W, k) => [add(U, mul(sub(W, U), -k)), add(W, mul(sub(W, U), k))];
    const [eL, eR] = ext(E, F, 0.55);
    return wrap(430, 360, [
      circ(O, R, FNT, 1.4),
      poly([Aa, Bb, Cc], DIM, 2.2),
      seg(Aa, D, GLD, 2),
      circ(P, rho, ACC, 2),
      seg(eL, eR, PNK, 2.2, "6 4"),
      dot(E, ACC, 4), dot(F, ACC, 4), dot(I, ORG, 5.5), dot(D, GLD, 4),
      txt(add(Aa, [0, -12]), "A", DIM, 12.5),
      txt(add(Bb, [-13, 8]), "B", DIM, 12.5, "end"), txt(add(Cc, [13, 8]), "C", DIM, 12.5, "start"),
      txt(add(D, [2, 19]), "D", GLD, 12.5),
      txt(add(I, [-12, 6]), "I", ORG, 13, "end"),
      cap(430, 360, "a circle tangent to the cevian AD, to BC and inside the circumcircle: the chord joining its two touch points runs through the incenter")
    ]);
  })()];

  DIAGRAMS["japanese-theorem"] = [(() => {
    const O = [215, 178], R = 116;
    const V = [-136, -34, 40, 158].map(d => onC(O, R, d));
    const [Pa, Pb, Pc, Pd] = V;
    // the four incentres, computed -- the rectangle is the output, not the input
    const I1 = incenterOf(Pa, Pb, Pc), I2 = incenterOf(Pb, Pc, Pd),
          I3 = incenterOf(Pc, Pd, Pa), I4 = incenterOf(Pd, Pa, Pb);
    return wrap(430, 360, [
      circ(O, R, FNT, 1.4),
      poly(V, DIM, 2),
      seg(Pa, Pc, FNT, 1.2, "4 4"), seg(Pb, Pd, FNT, 1.2, "4 4"),
      poly([I4, I1, I2, I3], ACC, 2.4, ACCS),
      ...[I1, I2, I3, I4].map(q => dot(q, ACC, 4.2)),
      ...V.map((v, k) => dot(v, DIM, 4)),
      ...V.map((v, k) => txt(add(add(v, mul(norm(sub(v, O)), 16)), [0, 4]), "ABCD"[k], DIM, 13)),
      cap(430, 360, "the four incenters are computed independently, one per triangle cut off by a diagonal, and they come out as a rectangle")
    ]);
  })()];

  DIAGRAMS["pappus-hexagon"] = [(() => {
    const L = t => [58 + t * 316, 92 + t * 46];           // first line
    const M = t => [50 + t * 330, 292 - t * 58];          // second line
    const Aa = L(0.06), Bb = L(0.46), Cc = L(0.92);
    const Dd = M(0.10), Ee = M(0.54), Ff = M(0.95);
    const X = lineInt(Aa, Ee, Bb, Dd), Y = lineInt(Aa, Ff, Cc, Dd), Z = lineInt(Bb, Ff, Cc, Ee);
    const ext = (U, W, k) => [add(U, mul(sub(W, U), -k)), add(W, mul(sub(W, U), k))];
    const [pL, pR] = ext(X, Z, 0.22);
    return wrap(430, 360, [
      seg(L(-0.03), L(1.03), DIM, 2.2), seg(M(-0.03), M(1.03), DIM, 2.2),
      ...[[Aa, Ee], [Bb, Dd], [Aa, Ff], [Cc, Dd], [Bb, Ff], [Cc, Ee]].map(([u, w]) => seg(u, w, FNT, 1.2)),
      seg(pL, pR, ACC, 2.6),
      ...[Aa, Bb, Cc, Dd, Ee, Ff].map(q => dot(q, DIM, 4)),
      ...[X, Y, Z].map(q => dot(q, ACC, 5)),
      txt(add(Aa, [-2, -11]), "A", DIM, 12), txt(add(Bb, [-2, -11]), "B", DIM, 12), txt(add(Cc, [-2, -11]), "C", DIM, 12),
      txt(add(Dd, [-2, 18]), "D", DIM, 12), txt(add(Ee, [-2, 18]), "E", DIM, 12), txt(add(Ff, [-2, 18]), "F", DIM, 12),
      txt(add(pR, [47, -10]), "Pappus line", ACC, 11, "end"),
      cap(430, 360, "three points on each of two lines, joined crosswise: the three crossing points are collinear — Pascal's theorem with the conic split into two lines")
    ]);
  })()];


  // ---- Pick's theorem family -------------------------------------------------
  // Every dot below is classified by the same point-in-polygon test the existing
  // picks-theorem panel uses, so the counts printed in the captions are counted,
  // not asserted.
  const _onSeg = (p, a, b) => {
    const cr = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    if (cr !== 0) return false;
    return Math.min(a[0], b[0]) <= p[0] && p[0] <= Math.max(a[0], b[0]) &&
           Math.min(a[1], b[1]) <= p[1] && p[1] <= Math.max(a[1], b[1]);
  };
  const _onBnd = (p, V) => V.some((v, k) => _onSeg(p, v, V[(k + 1) % V.length]));
  const _inPoly = (p, V) => {
    let c = false;
    for (let k = 0, l = V.length - 1; k < V.length; l = k++) {
      const xi = V[k][0], yi = V[k][1], xj = V[l][0], yj = V[l][1];
      if (((yi > p[1]) !== (yj > p[1])) && (p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi)) c = !c;
    }
    return c;
  };

  DIAGRAMS["picks-theorem-general"] = [(() => {
    // basis (2,1) and (-1,2) in grid steps -> d = |2*2 - 1*(-1)| = 5
    const st = 26, ox = 196, oy = 196;
    const U = [2, 1], W = [-1, 2];
    const gp = (i, j) => [ox + (i * U[0] + j * W[0]) * st, oy - (i * U[1] + j * W[1]) * st];
    const VL = [[0, 0], [2, 0], [2, 1], [0, 2]];
    const parts = [];
    // Lattice LINES, not just dots: on a skewed basis a field of bare dots reads as scatter
    // and the whole point of the panel is that these points form a lattice.
    const vis = p => p[0] > 14 && p[0] < 386 && p[1] > 14 && p[1] < 300;
    for (let j = -2; j <= 3; j++) {
      const row = [];
      for (let i = -3; i <= 4; i++) { const p = gp(i, j); if (vis(p)) row.push(p); }
      if (row.length > 1) parts.push(seg(row[0], row[row.length - 1], FNT, 0.7));
    }
    for (let i = -3; i <= 4; i++) {
      const col = [];
      for (let j = -2; j <= 3; j++) { const p = gp(i, j); if (vis(p)) col.push(p); }
      if (col.length > 1) parts.push(seg(col[0], col[col.length - 1], FNT, 0.7));
    }
    for (let i = -3; i <= 4; i++) for (let j = -2; j <= 3; j++) {
      const p = gp(i, j);
      if (!vis(p)) continue;
      parts.push(dot(p, FNT, 1.8));
    }
    parts.push(poly(VL.map(v => gp(v[0], v[1])), ACC, 2, ACCS));
    let I = 0, B = 0;
    for (let i = -3; i <= 4; i++) for (let j = -2; j <= 3; j++) {
      if (_onBnd([i, j], VL)) { B++; parts.push(dot(gp(i, j), GLD, 4)); }
      else if (_inPoly([i, j], VL)) { I++; parts.push(dot(gp(i, j), GRN, 4)); }
    }
    const o = gp(0, 0);
    parts.push(seg(o, gp(1, 0), PUR, 2.4), seg(o, gp(0, 1), PUR, 2.4));
    parts.push(poly([o, gp(1, 0), gp(1, 1), gp(0, 1)], PUR, 1.4, "rgba(150,110,220,0.14)"));
    parts.push(txt(add(gp(1, 0), [7, 14]), "u", PUR, 12.5));
    parts.push(txt(add(gp(0, 1), [-14, -6]), "v", PUR, 12.5, "end"));
    parts.push(cap(400, 330, "basis u=(2,1), v=(-1,2) so d = 5. I = " + I + ", B = " + B +
      ", giving A = 5(" + I + " + " + B + "/2 - 1) = " + (5 * (I + B / 2 - 1)) + " square units"));
    return wrap(400, 330, parts);
  })()];

  BODY["picks-theorem"] = { hole: (() => {
    const st = 38, ox = 106, oy = 286;
    const gp = (i, j) => [ox + i * st, oy - j * st];
    const OUT = [[0, 0], [6, 0], [6, 6], [0, 6]], HOLE = [[2, 2], [4, 2], [4, 4], [2, 4]];
    const parts = [];
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) parts.push(dot(gp(i, j), FNT, 1.6));
    parts.push(poly(OUT.map(v => gp(v[0], v[1])), ACC, 2.2, ACCS));
    parts.push(poly(HOLE.map(v => gp(v[0], v[1])), GLD, 2.2, "var(--bg)"));
    let I = 0, Bo = 0, Bh = 0;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
      const p = [i, j];
      if (_onBnd(p, OUT)) { Bo++; parts.push(dot(gp(i, j), GLD, 4)); }
      else if (_onBnd(p, HOLE)) { Bh++; parts.push(dot(gp(i, j), GLD, 4)); }
      else if (_inPoly(p, OUT) && !_inPoly(p, HOLE)) { I++; parts.push(dot(gp(i, j), GRN, 4)); }
    }
    const B = Bo + Bh;
    parts.push(cap(400, 330, "B = " + Bo + " outer + " + Bh + " on the hole = " + B + ", I = " + I +
      " (points on the hole's edge are boundary, not interior).  A = " + I + " + " + B + "/2 + 1 - 1 = " +
      (I + B / 2) + " = 36 - 4"));
    return wrap(400, 330, parts);
  })() };
  BODY["picks-theorem-general"] = { triangular: (() => {
    // a non-convex hexagon counted the same way, in lattice coordinates
    // Sized so the hexagon fills the frame: at st = 30 the whole figure was a 104px band
    // across a 330px canvas. The mesh is drawn over a wider range than the polygon needs and
    // clipped to the frame, so the grid reads as a grid rather than as a scrap under the shape.
    const st = 50, ox = 196, oy = 274;
    const gp = (i, j) => [ox + (i + j / 2) * st, oy - j * st * Math.sqrt(3) / 2];
    const VL = [[0, 0], [2, 0], [2, 3], [1, 4], [-3, 4], [0, 1]];
    const parts = [];
    const lo = -7, hi = 7;
    for (let j = -1; j <= 5; j++) for (let i = lo; i <= hi; i++) {
      const p = gp(i, j);
      if (p[0] < 12 || p[0] > 418 || p[1] < 12 || p[1] > 300) continue;
      // the three grid directions, drawn short so the mesh reads as triangles
      [[1, 0], [0, 1], [-1, 1]].forEach(d => {
        const q = gp(i + d[0], j + d[1]);
        if (q[0] >= 12 && q[0] <= 418 && q[1] >= 12 && q[1] <= 300) parts.push(seg(p, q, FNT, 0.8));
      });
    }
    parts.push(poly(VL.map(v => gp(v[0], v[1])), ACC, 2.4, ACCS));
    let I = 0, B = 0;
    for (let j = -1; j <= 5; j++) for (let i = lo; i <= hi; i++) {
      if (_onBnd([i, j], VL)) { B++; parts.push(dot(gp(i, j), GLD, 4)); }
      else if (_inPoly([i, j], VL)) { I++; parts.push(dot(gp(i, j), GRN, 4)); }
    }
    parts.push(cap(430, 330, "I = " + I + " (green), B = " + B + " (gold), so the hexagon is 2(" + I +
      ") + " + B + " - 2 = " + (2 * I + B - 2) + " unit triangles"));
    return wrap(430, 330, parts);
  })() };


  DIAGRAMS["picks-hexagonal-grid"] = [(() => {
    // Two congruent triangles on the honeycomb. Their vertices are three mutually nearest
    // corners of the SAME sublattice; the down-pointing one has a corner of the other
    // sublattice exactly at its center and the up-pointing one does not. Both facts are
    // derived here by testing every drawn vertex, not drawn by eye.
    const s = 52, ox = 150, oy = 176;
    const A = (i, j) => [ox + (i * Math.sqrt(3) + j * Math.sqrt(3) / 2) * s, oy - (j * 1.5) * s];
    const B = (i, j) => { const p = A(i, j); return [p[0], p[1] - s]; };
    const V = [];
    for (let i = -2; i <= 3; i++) for (let j = -2; j <= 2; j++) { V.push(A(i, j)); V.push(B(i, j)); }
    const keep = p => p[0] > 10 && p[0] < 420 && p[1] > 10 && p[1] < 292;
    const parts = [];
    // bonds: every A-B pair at distance s
    V.forEach(p => V.forEach(q => {
      if (p === q || !keep(p) || !keep(q)) return;
      if (p[0] < q[0] || (Math.abs(p[0] - q[0]) < 0.01 && p[1] < q[1])) {
        if (Math.abs(dist(p, q) - s) < 0.01) parts.push(seg(p, q, FNT, 1));
      }
    }));
    const up = [A(0, 0), A(1, 0), A(0, 1)];
    const dn = [A(0, 0), A(1, 0), [A(1, 0)[0] - (A(0, 1)[0] - A(0, 0)[0]), 2 * A(0, 0)[1] - A(0, 1)[1]]];
    const cen = T => [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3];
    const has = c => V.some(p => dist(p, c) < 0.6);
    parts.push(poly(up, ACC, 2.2, ACCS), poly(dn, GLD, 2.2, GLDS));
    [up, dn].forEach(T => T.forEach(p => parts.push(dot(p, DIM, 4))));
    const cu = cen(up), cd = cen(dn);
    if (has(cd)) parts.push(dot(cd, GRN, 5.5));
    // Anchor the labels to each triangle's free apex and push them further out, clear of the
    // figure: centered on the centroid they sat on top of the edges and the dot they describe.
    const apexU = up.reduce((a2, p2) => (p2[1] < a2[1] ? p2 : a2));
    const apexD = dn.reduce((a2, p2) => (p2[1] > a2[1] ? p2 : a2));
    parts.push(txt(add(apexU, [15, -10]), "I = " + (has(cu) ? 1 : 0), ACC, 12.5));
    parts.push(txt(add(apexD, [0, 22]), "I = " + (has(cd) ? 1 : 0), GLD, 12.5));
    parts.push(cap(430, 330, "both triangles are equilateral of side √3 with B = 3 and the same area, " +
      "yet I differs, so no formula in I and B can give the area on a honeycomb"));
    return wrap(430, 330, parts);
  })()];

  DIAGRAMS["equiangular-hexagon-area"] = [(() => {
    // sides 3,2,4,2,3,3 -- the worked example. The enclosing equilateral triangle is
    // obtained by intersecting the extended lines of sides b, d and f, so if the closure
    // condition were wrong the three lines would not meet and the figure would break.
    const S = [3, 2, 4, 2, 3, 3], u = 30;
    const P = [[0, 0]];
    for (let k = 0; k < 5; k++) {
      const a = k * Math.PI / 3;
      P.push([P[k][0] + S[k] * u * Math.cos(a), P[k][1] - S[k] * u * Math.sin(a)]);
    }
    const Tv = [lineInt(P[1], P[2], P[3], P[4]), lineInt(P[3], P[4], P[5], P[0]), lineInt(P[5], P[0], P[1], P[2])];
    const all = P.concat(Tv);
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
    const sc = Math.min(352 / (Math.max(...xs) - Math.min(...xs)), 236 / (Math.max(...ys) - Math.min(...ys)));
    // Flip y so the enclosing equilateral triangle points up, which is how it is always drawn.
    const fix = p => [24 + (p[0] - Math.min(...xs)) * sc, 30 + (Math.max(...ys) - p[1]) * sc];
    const H = P.map(fix), T = Tv.map(fix);
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    // Tv[k] is where the lines of two alternate sides meet; the corner triangle cut off
    // there is bounded by the side BETWEEN them, not by either of the two extended. Pairing
    // each apex with an adjacent side instead gave three non-equilateral slivers.
    const cn = [[H[2], H[3]], [H[4], H[5]], [H[0], H[1]]];
    const parts = [poly(T, GLD, 2, GLDS), poly(H, ACC, 2.6, ACCS)];
    T.forEach((t, k) => parts.push(poly([t, cn[k][0], cn[k][1]], GLD, 1.6, "rgba(245,196,81,0.22)")));
    const lab = ["a", "b", "c", "d", "e", "f"];
    H.forEach((p, k) => {
      const q = H[(k + 1) % 6], m = mid(p, q);
      const c = [H.reduce((s, v) => s + v[0], 0) / 6, H.reduce((s, v) => s + v[1], 0) / 6];
      const n = norm(sub(m, c));
      parts.push(txt([m[0] + n[0] * 15, m[1] + n[1] * 15 + 4], lab[k] + "=" + S[k], DIM, 12));
    });
    parts.push(cap(400, 330, "extend b, d and f: an equilateral triangle of side a+b+c = 9 with corners of " +
      "sides a=3, c=4, e=3 cut off, so A = (√3/4)(81 − 9 − 16 − 9) = 47√3/4"));
    return wrap(400, 330, parts);
  })()];


  // ---------- Figures placed inside write-ups ({{figure:name}} markers) ----------

  BODY["pythagorean-theorem"] = {
    // Four copies of an a-b-c right triangle in a square of side a + b, arranged two ways.
    rearrangement: (() => {
      const u = 24, a = 3 * u, b = 4 * u, S = a + b;
      const sq = (x, y) => ({ TL: [x, y], TR: [x + S, y], BR: [x + S, y + S], BL: [x, y + S] });
      const L = sq(30, 52), R = sq(232, 52);
      // left: a point a along each side, clockwise, so every corner triangle has legs a and b
      const P1 = add(L.TL, [a, 0]), P2 = add(L.TR, [0, a]), P3 = add(L.BR, [-a, 0]), P4 = add(L.BL, [0, -a]);
      const leftTris = [[L.TL, P1, P4], [L.TR, P2, P1], [L.BR, P3, P2], [L.BL, P4, P3]];
      // right: an a-by-a square top-left, a b-by-b square bottom-right, and two a-by-b
      // rectangles, each cut along a diagonal into two copies of the triangle
      const x = R.TL[0], y = R.TL[1];
      const rTris = [
        [[x + a, y], [x + S, y], [x + a, y + a]], [[x + S, y], [x + S, y + a], [x + a, y + a]],
        [[x, y + a], [x + a, y + a], [x, y + S]], [[x + a, y + a], [x + a, y + S], [x, y + S]]
      ];
      return wrap(430, 246, [
        ...leftTris.map(t => poly(t, GLD, 1.4, GLDS)),
        poly([P1, P2, P3, P4], ACC, 2.2, ACCS),
        ...rTris.map(t => poly(t, GLD, 1.4, GLDS)),
        poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], ACC, 2.2, ACCS),
        poly([[x + a, y + a], [x + S, y + a], [x + S, y + S], [x + a, y + S]], ACC, 2.2, ACCS),
        poly([L.TL, L.TR, L.BR, L.BL], DIM, 2), poly([R.TL, R.TR, R.BR, R.BL], DIM, 2),
        txt(add(L.TL, [a / 2, -9]), "a", DIM, 13), txt(add(L.TL, [a + b / 2, -9]), "b", DIM, 13),
        txt(add(R.TL, [a / 2, -9]), "a", DIM, 13), txt(add(R.TL, [a + b / 2, -9]), "b", DIM, 13),
        txt(add(centroidOf(P1, P2, P3), [0, 5]), "c²", ACC, 17),
        txt([x + a / 2, y + a / 2 + 5], "a²", ACC, 15), txt([x + a + b / 2, y + a + b / 2 + 5], "b²", ACC, 17),
        cap(430, 246, "Four copies of the right triangle inside a square of side a + b. On the left they leave a square of side c uncovered; on the right, squares of sides a and b. Same square, same four triangles, so c² = a² + b².")
      ]);
    })()
  };

  BODY["law-of-cosines"] = {
    // A cyclic quadrilateral ABCD and its diagonal BD: the angles at A and C are supplementary, so the
    // law of cosines gives BD twice with opposite signs on the cosine term.
    diagonal: (() => {
      const O = [215, 124], r = 100, A = onC(O, r, 180), B = onC(O, r, 272), C = onC(O, r, 8), D = onC(O, r, 118);
      const ang = (P, Q, S) => Math.acos(((Q[0] - P[0]) * (S[0] - P[0]) + (Q[1] - P[1]) * (S[1] - P[1])) / (dist(P, Q) * dist(P, S))) * 180 / Math.PI;
      const cosA = Math.cos(rad(ang(A, B, D)));
      const bd1 = dist(A, B) ** 2 + dist(A, D) ** 2 - 2 * dist(A, B) * dist(A, D) * cosA, bd2 = dist(C, B) ** 2 + dist(C, D) ** 2 + 2 * dist(C, B) * dist(C, D) * cosA;
      const ok = Math.abs(ang(A, B, D) + ang(C, B, D) - 180) < 1e-9 && Math.abs(bd1 - dist(B, D) ** 2) < 1e-6 && Math.abs(bd2 - dist(B, D) ** 2) < 1e-6;
      return wrap(430, 250, [
        circ(O, r, FNT, 1.4), poly([A, B, D], ACC, 1.4, ACCS), poly([C, B, D], GLD, 1.4, GLDS), seg(B, D, GRN, 2.6),
        angleArc(A, B, D, 26, ACC), angleArc(C, D, B, 26, GLD),
        ...[A, B, C, D].map(p => dot(p, DIM, 3.5)),
        txt(away(A, O, 14), "A", DIM, 13), txt(away(B, O, 14), "B", DIM, 13), txt(away(C, O, 14), "C", DIM, 13), txt(away(D, O, 14), "D", DIM, 13),
        txt(add(A, [34, 5]), "A", ACC, 12, "start"), txt(add(C, [-34, 4]), "180° − A", GLD, 12, "end"),
        cap(430, 250, "In a cyclic quadrilateral the diagonal BD (green) splits it into triangles ABD and CBD whose angles at A and C add to 180°. The law of cosines gives BD² in each, and since cos(180° − A) = −cos A, the two expressions differ only in the sign of the cosine term." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // The foot of the altitude from A splits side a into b cos C and a - b cos C.
    shadow: (() => {
      const Cc = [60, 240], Bb = [370, 240], bLen = 200, angC = 58;
      const Aa = [Cc[0] + bLen * Math.cos(rad(angC)), Cc[1] - bLen * Math.sin(rad(angC))];
      const H = foot(Aa, Cc, Bb);
      return wrap(430, 300, [
        poly([Aa, Bb, Cc], DIM, 2),
        seg(Aa, H, ACC, 2, "5 4"),
        rightAngle(H, Bb, Aa, 11),
        seg(Cc, H, GLD, 3.4), seg(H, Bb, ACC, 3.4),
        angleArc(Cc, Bb, Aa, 26, DIM),
        txt(add(Cc, [36, -9]), "C", DIM, 12.5),
        txt(add(Aa, [0, -11]), "A", DIM, 13), txt(add(Bb, [12, 5]), "B", DIM, 13, "start"),
        txt(add(mid(Cc, Aa), [-14, -2]), "b", DIM, 14, "end"),
        txt(add(mid(Aa, Bb), [14, -4]), "c", DIM, 14, "start"),
        txt(add(mid(Cc, H), [0, 22]), "b cos C", GLD, 13),
        txt(add(mid(H, Bb), [0, 22]), "a − b cos C", ACC, 13),
        txt(add(mid(Aa, H), [10, 4]), "b sin C", ACC, 13, "start"),
        cap(430, 300, "The altitude from A lands b cos C along side a from C: the shadow of side b. The right triangle on the right has legs a − b cos C and b sin C and hypotenuse c, and that is the whole law.")
      ]);
    })()
  };

  BODY["barycentric-coordinates"] = {
    // The three side lines cut the plane into seven regions; each label is the sign pattern
    // of (alpha, beta, gamma) COMPUTED at the label's own position, not typed in.
    "sign-regions": (() => {
      const Aa = [215, 108], Bb = [150, 212], Cc = [280, 212];
      const area = (P, Q, R) => ((Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0])) / 2;
      const T = area(Aa, Bb, Cc);
      const signs = P => [area(P, Bb, Cc), area(Aa, P, Cc), area(Aa, Bb, P)]
        .map(v => (v / T > 0 ? "+" : "−")).join(", ");
      const G = centroidOf(Aa, Bb, Cc);
      const far = (P, Q) => [add(P, mul(sub(P, Q), 3)), add(Q, mul(sub(Q, P), 3))];
      const edgeOut = (P, Q, Opp) => { const M = mid(P, Q); return add(M, mul(norm(sub(M, Opp)), 46)); };
      const cornerOut = V => add(V, mul(norm(sub(V, G)), 50));
      const spots = [G, edgeOut(Bb, Cc, Aa), edgeOut(Cc, Aa, Bb), edgeOut(Aa, Bb, Cc),
                     cornerOut(Aa), cornerOut(Bb), cornerOut(Cc)];
      return wrap(430, 320, [
        poly([Aa, Bb, Cc], "none", 0, ACCS),
        ...[[Aa, Bb], [Bb, Cc], [Cc, Aa]].map(([P, Q]) => seg(...far(P, Q), FNT, 1.4)),
        poly([Aa, Bb, Cc], ACC, 2.2),
        ...[Aa, Bb, Cc].map(V => dot(V, DIM, 3.6)),
        // vertex labels just inside each corner, so they never sit on an extended side line
        ...[[Aa, "A"], [Bb, "B"], [Cc, "C"]].map(([V, n]) => txt(add(lerp(V, G, 0.3), [0, 5]), n, DIM, 13)),
        ...spots.map((p, k) => txt(add(p, [0, 4]), "(" + signs(p) + ")", k ? DIM : ACC, 12)),
        cap(430, 320, "The side lines cut the plane into seven regions, labeled with the signs of (α, β, γ). Crossing a side line flips the sign of the weight on the vertex opposite it, so all three are positive only inside the triangle.")
      ]);
    })(),
    // The whole method on one diagram: mark two points on sides, turn each cevian into one
    // equation, and solve. P is COMPUTED as the crossing of AD and BE, not placed at (1:2:1).
    "finding-a-point": (() => {
      const Aa = [215, 62], Bb = [95, 262], Cc = [365, 262];
      const D = lerp(Bb, Cc, 1 / 3), E = mid(Cc, Aa);
      const P = lineInt(Aa, D, Bb, E);
      const tick = (U, V) => { const m = mid(U, V), n = mul(norm(perp(sub(V, U))), 6); return seg(add(m, n), sub(m, n), DIM, 1.6); };
      return wrap(430, 330, [
        poly([Aa, Bb, Cc], DIM, 2),
        seg(Aa, D, ACC, 2.2), seg(Bb, E, GRN, 2.2),
        tick(Cc, E), tick(E, Aa),
        ...[Aa, Bb, Cc].map(V => dot(V, DIM, 3.6)),
        dot(D, ACC, 4.5), dot(E, GRN, 4.5), dot(P, GLD, 5.5),
        txt(add(Aa, [0, -12]), "A = (1 : 0 : 0)", DIM, 13),
        txt(add(Bb, [0, 24]), "B = (0 : 1 : 0)", DIM, 13),
        txt(add(Cc, [0, 24]), "C = (0 : 0 : 1)", DIM, 13),
        txt(add(D, [-12, 24]), "D = (0 : 2 : 1)", ACC, 13, "start"),
        txt(add(E, [11, 4]), "E = (1 : 0 : 1)", GRN, 13, "start"),
        txt(add(P, [12, 20]), "P = (1 : 2 : 1)", GLD, 13, "start"),
        txt(add(mid(Bb, D), [0, -9]), "1", DIM, 12.5), txt(add(mid(D, Cc), [0, -9]), "2", DIM, 12.5),
        cap(430, 330, "Each vertex has all its weight on itself. D splits BC as 1&nbsp;:&nbsp;2, so D = (0&nbsp;:&nbsp;2&nbsp;:&nbsp;1); E is the midpoint of CA, so E = (1&nbsp;:&nbsp;0&nbsp;:&nbsp;1). Every point of AD has y = 2z, every point of BE has x = z, and the one point with both is P = (1&nbsp;:&nbsp;2&nbsp;:&nbsp;1).")
      ]);
    })()
  };


  BODY["circle-basics"] = {
    // Twelve equal sectors, laid head to tail: six arcs along the bottom, six along the top.
    slices: (() => {
      const n = 12, r = 58, a = 2 * Math.PI / n, w = r * a;         // w = one arc length
      const C = [82, 128], parts = [];
      const wedge = (apex, dir, fill, stroke) => {                  // dir: angle the wedge opens toward
        const pts = [apex];
        for (let k = 0; k <= 8; k++) { const t = dir - a / 2 + a * k / 8; pts.push([apex[0] + r * Math.cos(t), apex[1] + r * Math.sin(t)]); }
        return poly(pts, stroke, 1.2, fill);
      };
      for (let i = 0; i < n; i++) {                                 // the circle: bottom half blue, top half gold
        const mid = a * (i + 0.5);
        parts.push(wedge(C, mid, mid < Math.PI ? ACCS : GLDS, mid < Math.PI ? ACC : GLD));
      }
      const X = 196, top = 98, bot = top + r * Math.cos(a / 2);
      for (let i = 0; i < n / 2; i++) {
        parts.push(wedge([X + w / 2 + i * w, top], Math.PI / 2, ACCS, ACC));       // point up, arc down
        parts.push(wedge([X + w + i * w, bot], -Math.PI / 2, GLDS, GLD));          // point down, arc up
      }
      parts.push(txt([X + 3.5 * w, bot + 26], "six arcs: half the circumference, πr", ACC, 12.5));
      parts.push(txt([X + 3.5 * w, top - 12], "πr", GLD, 13));
      parts.push(txt([X - 10, (top + bot) / 2 + 4], "r", DIM, 14, "end"));
      parts.push(seg([X - 4, top], [X - 4, bot], DIM, 1.2, "3 3"));
      parts.push(cap(430, 250, "Cut the circle into thin sectors and lay them head to tail. They make nearly a parallelogram of height r whose long sides are each half the circumference, πr, and thinner slices make it closer, so the area is πr · r = πr²."));
      return wrap(430, 250, parts);
    })()
  };


  BODY["law-of-sines"] = {
    // The diameter from B through O meets the circle again at A'; angle BCA' is right, and
    // angle BA'C equals angle A (same arc). So a = 2R sin A, read off a right triangle.
    diameter: (() => {
      const O = [215, 158], R = 118;
      const Aa = onC(O, R, -118), Bb = onC(O, R, 158), Cc = onC(O, R, 28);
      const Ap = [2 * O[0] - Bb[0], 2 * O[1] - Bb[1]];        // antipode of B
      return wrap(430, 330, [
        circ(O, R, FNT, 1.4),
        poly([Aa, Bb, Cc], DIM, 2),
        poly([Bb, Cc, Ap], ACC, 2, ACCS),
        seg(Bb, Ap, ACC, 2.2, "6 4"),
        rightAngle(Cc, Bb, Ap, 11),
        angleArc(Aa, Bb, Cc, 24, GLD), angleArc(Ap, Bb, Cc, 24, GLD),
        dot(O, DIM, 3.5), dot(Ap, ACC, 4),
        txt(add(Aa, [0, -11]), "A", DIM, 13), txt(add(Bb, [-12, 5]), "B", DIM, 13, "end"),
        txt(add(Cc, [11, 4]), "C", DIM, 13, "start"), txt(add(Ap, [10, 6]), "A′", ACC, 13, "start"),
        txt(add(O, [0, 18]), "O", DIM, 12),
        txt(add(mid(Bb, Ap), [-10, -12]), "2R", ACC, 13, "end"),
        txt(add(mid(Bb, Cc), [0, 20]), "a", DIM, 14),
        cap(430, 330, "BA′ is a diameter, so angle BCA′ is a right angle, and angle BA′C equals angle A because both stand on arc BC. In the right triangle BCA′, the side opposite that angle is a and the hypotenuse is 2R, so a = 2R sin A.")
      ]);
    })()
  };

  BODY["angle-addition"] = {
    // Q is cos b along the ray at angle a; P is the unit point at angle a + b. P's height
    // sin(a+b) splits at Q's level into sin a cos b (below) and cos a sin b (above).
    stacked: (() => {
      const a = 30 * Math.PI / 180, b = 32 * Math.PI / 180, U = 250, O = [60, 280];
      const pt = (r, t) => [O[0] + U * r * Math.cos(t), O[1] - U * r * Math.sin(t)];
      const Q = pt(Math.cos(b), a), P = pt(1, a + b);
      const Pfoot = [P[0], O[1]], Qlevel = [P[0], Q[1]];
      return wrap(430, 330, [
        seg(O, [O[0] + 340, O[1]], FNT, 1.4),
        seg(O, pt(1.25, a), FNT, 1.2, "4 4"),
        poly([O, Q, P], ACC, 2, ACCS),
        rightAngle(Q, O, P, 10),
        seg(Q, [Q[0], O[1]], DIM, 1.2, "3 3"), seg(Q, Qlevel, DIM, 1.2, "3 3"),
        seg(Pfoot, Qlevel, GLD, 3.4), seg(Qlevel, P, GRN, 3.4),
        angleArc(O, [O[0] + 50, O[1]], Q, 42, DIM), angleArc(O, Q, P, 62, ACC),
        dot(O, DIM, 3.5), dot(Q, DIM, 4), dot(P, ACC, 4.5),
        txt(add(O, [-6, 16]), "O", DIM, 12.5, "end"),
        txt(add(Q, [10, 10]), "Q", DIM, 13, "start"), txt(add(P, [-8, -8]), "P", ACC, 13, "end"),
        txt(pt(0.27, a / 2), "a", DIM, 13), txt(pt(0.37, a + b / 2), "b", ACC, 13),
        txt(add(mid(O, P), [-10, -4]), "1", ACC, 13, "end"),
        // Labels sit right of Q, level with their segments and in matching colors: next to the
        // segments themselves they were crossed by side PQ and by the dashed drop from Q.
        txt([Q[0] + 12, mid(Pfoot, Qlevel)[1] + 4], "sin a cos b", GLD, 12.5, "start"),
        txt([Q[0] + 12, mid(Qlevel, P)[1] + 4], "cos a sin b", GRN, 12.5, "start"),
        cap(430, 330, "OP = 1 at angle a + b, so P is sin(a + b) high. Q is cos b along the line at angle a, so Q is sin a cos b high, and the leg QP = sin b, tilted a from vertical, climbs cos a sin b more.")
      ]);
    })()
  };


  BODY["inscribed-angle-theorem"] = {
    // AC is a diameter through O. Triangle OAB is isosceles (OA = OB), so its base angles are
    // equal, and the central angle BOC is the exterior angle at O: twice the inscribed angle.
    "diameter-case": (() => {
      const O = [215, 162], R = 118;
      const Aa = onC(O, R, 205), Cc = [2 * O[0] - Aa[0], 2 * O[1] - Aa[1]], Bb = onC(O, R, -62);
      return wrap(430, 320, [
        circ(O, R, FNT, 1.4),
        poly([O, Aa, Bb], ACC, 1.8, ACCS),
        seg(Aa, Cc, DIM, 2), seg(Aa, Bb, DIM, 2), seg(O, Bb, DIM, 2),
        angleArc(Aa, Cc, Bb, 34, GLD), angleArc(Bb, Aa, O, 30, GLD),
        angleArc(O, Cc, Bb, 26, GRN),
        ...[Aa, Bb, Cc].map(p => dot(p, DIM, 4)), dot(O, DIM, 4),
        txt(add(Aa, [-12, 6]), "A", DIM, 13, "end"), txt(add(Bb, [8, -8]), "B", DIM, 13, "start"),
        txt(add(Cc, [12, 6]), "C", DIM, 13, "start"), txt(add(O, [-4, 22]), "O", DIM, 13),
        // each θ sits on its angle's bisector, just outside the arc
        ...[[Aa, Cc, Bb, 48], [Bb, Aa, O, 46]].map(([V, P, Q, r]) =>
          txt(add(add(V, mul(norm(add(norm(sub(P, V)), norm(sub(Q, V)))), r)), [0, 5]), "θ", GLD, 14)),
        txt(add(O, [40, -12]), "2θ", GRN, 14),
        cap(430, 320, "AC is a diameter. OA = OB are radii, so triangle OAB is isosceles with base angles θ, and the central angle BOC is the exterior angle at O, the sum of the two remote angles: 2θ.")
      ]);
    })()
  };


  // ---------- barycentric-coordinates: the lesson figures ----------
  const baryPt = (Aa, Bb, Cc, w) => {            // (x:y:z) -> point, normalized here
    const s = w[0] + w[1] + w[2];
    return [(w[0] * Aa[0] + w[1] * Bb[0] + w[2] * Cc[0]) / s, (w[0] * Aa[1] + w[1] * Bb[1] + w[2] * Cc[1]) / s];
  };
  Object.assign(BODY["barycentric-coordinates"], {
    // Masses 3, 2, 1 at A, B, C; P is their balance point, computed from the weights.
    balance: (() => {
      const Aa = [215, 70], Bb = [80, 262], Cc = [352, 262], w = [3, 2, 1];
      const P = baryPt(Aa, Bb, Cc, w);
      const mass = (V, m, col, fill, lab, off) => [
        circ(V, 9 + 6 * Math.sqrt(m), col, 2, "var(--bg)"), circ(V, 9 + 6 * Math.sqrt(m), col, 2, fill),
        txt(add(V, [0, 5]), String(m), col, 13),
        txt(add(V, off), lab, DIM, 13)];
      return wrap(430, 320, [
        poly([Aa, Bb, Cc], DIM, 2),
        ...mass(Aa, w[0], ACC, ACCS, "A", [30, 4]), ...mass(Bb, w[1], ACC, ACCS, "B", [-26, 6]),
        ...mass(Cc, w[2], ACC, ACCS, "C", [22, 6]),
        dot(P, GLD, 5.5), txt(add(P, [0, 24]), "P = (3 : 2 : 1)", GLD, 13),
        cap(430, 320, "Masses 3, 2 and 1 at A, B and C balance at P = (3&nbsp;:&nbsp;2&nbsp;:&nbsp;1), that is P = ½A + ⅓B + ⅙C. The heaviest vertex, A, pulls the balance point toward itself.")
      ]);
    })(),
    // Vertices, side midpoints and centroid, each with its coordinates; the median from C
    // through the midpoint of AB is drawn, since the text checks it with a determinant.
    landmarks: (() => {
      const Aa = [215, 62], Bb = [78, 262], Cc = [352, 262];
      const Mab = baryPt(Aa, Bb, Cc, [1, 1, 0]), Mbc = baryPt(Aa, Bb, Cc, [0, 1, 1]), Mca = baryPt(Aa, Bb, Cc, [1, 0, 1]);
      const G = baryPt(Aa, Bb, Cc, [1, 1, 1]);
      return wrap(430, 320, [
        poly([Aa, Bb, Cc], DIM, 2),
        seg(Cc, Mab, GRN, 2.2), seg(Aa, Mbc, FNT, 1.2, "4 4"), seg(Bb, Mca, FNT, 1.2, "4 4"),
        ...[Aa, Bb, Cc].map(V => dot(V, DIM, 4)),
        ...[Mab, Mbc, Mca].map(M => dot(M, ACC, 4.5)), dot(G, GLD, 5.5),
        txt(add(Aa, [0, -12]), "A = (1 : 0 : 0)", DIM, 12.5),
        txt(add(Bb, [0, 24]), "B = (0 : 1 : 0)", DIM, 12.5), txt(add(Cc, [0, 24]), "C = (0 : 0 : 1)", DIM, 12.5),
        txt(add(Mab, [-10, 0]), "(1 : 1 : 0)", ACC, 12.5, "end"),
        txt(add(Mca, [10, 0]), "(1 : 0 : 1)", ACC, 12.5, "start"),
        txt(add(Mbc, [0, 24]), "(0 : 1 : 1)", ACC, 12.5),
        // Three medians meet at G and the open wedge to its right is too short for the label,
        // so it sits outside side AC with a leader running along that wedge.
        ...(() => { const xAC = Aa[0] + (G[1] - Aa[1]) / (Cc[1] - Aa[1]) * (Cc[0] - Aa[0]);
          return [seg(add(G, [7, 0]), [xAC + 8, G[1]], GLD, 1, "2 3"), txt([xAC + 12, G[1] + 4], "G = (1 : 1 : 1)", GLD, 12.5, "start")]; })(),
        cap(430, 320, "The landmarks. A midpoint is an equal mix of two vertices and the centroid an equal mix of all three. The green median from C passes through (1&nbsp;:&nbsp;1&nbsp;:&nbsp;0) and G, and every point on it has x = y.")
      ]);
    })(),
    // The areas of PBC, PCA, PAB are the normalized weights of P = (1:2:1): 1/4, 1/2, 1/4.
    "read-off": (() => {
      const Aa = [215, 62], Bb = [95, 262], Cc = [365, 262];
      const P = baryPt(Aa, Bb, Cc, [1, 2, 1]);
      const T = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) / 2;
      const tot = T(Aa, Bb, Cc);
      const frac = v => { const f = v / tot; return f > 0.4 ? "½" : "¼"; };
      const regions = [[P, Bb, Cc, ACCS, "[PBC]"], [P, Cc, Aa, GLDS, "[PCA]"], [P, Aa, Bb, "rgba(40,160,100,0.13)", "[PAB]"]];
      return wrap(430, 320, [
        ...regions.map(([p, q, r, fill]) => poly([p, q, r], DIM, 1.4, fill)),
        poly([Aa, Bb, Cc], DIM, 2),
        ...regions.map(([p, q, r, , lab], k) => {
          const c = [(p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3];
          const text = lab + " = " + frac(T(p, q, r));
          if (k !== 2) return txt(add(c, [0, 5]), text, DIM, 12.5);
          // PAB is a thin sliver along AB: label it outside that side, with a short leader
          const out = add(mid(Aa, Bb), mul(norm(sub(mid(Aa, Bb), Cc)), 34));
          return seg(c, add(out, [4, -4]), DIM, 1, "2 3") + txt(add(out, [0, 0]), text, DIM, 12.5, "end");
        }),
        dot(P, GLD, 5.5), txt(add(P, [10, -8]), "P", GLD, 13, "start"),
        txt(add(Aa, [0, -12]), "A", DIM, 13), txt(add(Bb, [-10, 6]), "B", DIM, 13, "end"), txt(add(Cc, [10, 6]), "C", DIM, 13, "start"),
        cap(430, 320, "P = ¼A + ½B + ¼C cuts the triangle into pieces of exactly those sizes: the weight on each vertex is the share of area opposite it.")
      ]);
    })(),
    // Sides a = 7, b = 6, c = 5. G = (1:1:1); I = (a:b:c) = (7:6:5), placed by its weights and
    // cross-checked below against the incenter found independently from the angle bisectors.
    centers: (() => {
      const a = 7, b = 6, c = 5, k = 40, B0 = [72, 268];
      const ax = (c * c - b * b + a * a) / (2 * a), ay = Math.sqrt(c * c - ax * ax);
      const Bb = B0, Cc = [B0[0] + a * k, B0[1]], Aa = [B0[0] + ax * k, B0[1] - ay * k];
      const G = baryPt(Aa, Bb, Cc, [1, 1, 1]), I = baryPt(Aa, Bb, Cc, [a, b, c]);
      const Ichk = incenterOf(Aa, Bb, Cc);
      const s = (a + b + c) / 2, r = Math.sqrt(s * (s - a) * (s - b) * (s - c)) / s * k;
      return wrap(430, 320, [
        poly([Aa, Bb, Cc], DIM, 2),
        circ(I, r, ACC, 1.6, "none", "5 4"),
        dot(G, GLD, 5), dot(I, ACC, 5),
        txt(add(Aa, [0, -12]), "A", DIM, 13), txt(add(Bb, [-10, 6]), "B", DIM, 13, "end"), txt(add(Cc, [10, 6]), "C", DIM, 13, "start"),
        txt(add(mid(Bb, Cc), [0, 22]), "a = 7", DIM, 12.5), txt(add(mid(Cc, Aa), [16, -2]), "b = 6", DIM, 12.5, "start"),
        txt(add(mid(Aa, Bb), [-14, -2]), "c = 5", DIM, 12.5, "end"),
        // G and I sit close together inside the incircle, so the points get short labels and
        // the coordinates go in a key in the free corner, color-matched to the dots.
        txt(add(G, [9, 12]), "G", GLD, 12.5, "start"), txt(add(I, [-9, -4]), "I", ACC, 12.5, "end"),
        dot([296, 44], ACC, 4.5), txt([306, 48], "I = (7 : 6 : 5)", ACC, 12.5, "start"),
        dot([296, 66], GLD, 4.5), txt([306, 70], "G = (1 : 1 : 1)", GLD, 12.5, "start"),
        cap(430, 320, "The centroid weights the vertices equally; the incenter weights each vertex by the length of the side opposite it, (a&nbsp;:&nbsp;b&nbsp;:&nbsp;c) = (7&nbsp;:&nbsp;6&nbsp;:&nbsp;5), and the dashed circle drawn around it touches all three sides." +
          (Math.hypot(I[0] - Ichk[0], I[1] - Ichk[1]) > 0.5 ? " MISMATCH" : ""))
      ]);
    })()
  });


  BODY["shoelace-formula"] = {
    // O = (0,0), P = (3,1), Q = (6,3), R = (2,5), 30 px per unit, drawn twice side by side.
    // Signed areas: [OPQ] = 3/2, [OQR] = 12, [ORP] = -13/2; [PQR] = 7.
    fan: (() => {
      const k = 30, parts = [];
      const panel = (ox, positive) => {
        const m = (x, y) => [ox + k * x, 220 - k * y];
        const O = m(0, 0), P = m(3, 1), Q = m(6, 3), R = m(2, 5);
        if (positive) parts.push(poly([O, P, Q, R], ACC, 1.6, ACCS), seg(O, Q, ACC, 1.2, "4 3"));
        else parts.push(poly([O, R, P], PNK, 1.6, "rgba(236,72,153,0.12)"));
        parts.push(poly([P, Q, R], DIM, 2.4));
        parts.push(dot(O, DIM, 3.5), dot(P, DIM, 3.5), dot(Q, DIM, 3.5), dot(R, DIM, 3.5));
        parts.push(txt(add(O, [-4, 17]), "O", DIM, 12.5), txt(add(P, [11, 12]), "P", DIM, 12.5),
                   txt(add(Q, [3, -11]), "Q", DIM, 12.5), txt(add(R, [0, -10]), "R", DIM, 12.5));
        parts.push(positive
          ? txt([ox + 90, 26], "+ [OPQ] + [OQR] = 3/2 + 12", ACC, 12)
          : txt([ox + 90, 26], "− [ORP] = − 13/2", PNK, 12));
      };
      panel(28, true); panel(238, false);
      parts.push(cap(430, 250, "Going around P → Q → R counterclockwise, the triangles from O to the far edges PQ and QR turn counterclockwise and count positive (left). The triangle to the near edge RP turns back and counts negative (right). Take the right from the left and exactly triangle PQR is left: 3/2 + 12 − 13/2 = 7."));
      return wrap(430, 250, parts);
    })()
  };

  BODY["perpendicular-bisector-locus"] = {
    // Two chords of one circle: their perpendicular bisectors both pass through the center.
    center: (() => {
      const O = [200, 124], r = 96, A1 = onC(O, r, 196), B1 = onC(O, r, 258), A2 = onC(O, r, 312), B2 = onC(O, r, 28);
      const M1 = mid(A1, B1), M2 = mid(A2, B2), d1 = norm(sub(O, M1)), d2 = norm(sub(O, M2));
      const ok = Math.abs(dist(O, A1) - dist(O, B1)) < 1e-9 && Math.abs((B1[0] - A1[0]) * d1[0] + (B1[1] - A1[1]) * d1[1]) < 1e-9;
      return wrap(430, 250, [
        circ(O, r, FNT, 1.5),
        seg(A1, B1, ACC, 2.4), seg(A2, B2, GLD, 2.4),
        seg(sub(M1, mul(d1, 26)), add(O, mul(d1, 70)), ACC, 1.4, "5 4"), seg(sub(M2, mul(d2, 26)), add(O, mul(d2, 70)), GLD, 1.4, "5 4"),
        rightAngle(M1, B1, O, 9, ACC), rightAngle(M2, B2, O, 9, GLD),
        ...[A1, B1].map(p => dot(p, ACC, 3.5)), ...[A2, B2].map(p => dot(p, GLD, 3.5)), dot(O, DIM, 4),
        txt(away(A1, O, 14), "A", ACC, 13), txt(away(B1, O, 14), "B", ACC, 13), txt(away(A2, O, 14), "C", GLD, 13), txt(away(B2, O, 14), "D", GLD, 13),
        txt(add(O, [10, 16]), "O", DIM, 13, "start"),
        cap(430, 250, "Every point equidistant from A and B lies on the perpendicular bisector of AB, and the center of the circle is such a point. So the perpendicular bisectors of any two chords (dashed) both pass through the center, and they meet there." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // An 8 x 5 sheet at 40 px per unit, corner A = (0,0) folded onto T = (3,5). The crease is the
    // perpendicular bisector of AT, through (1.5, 2.5) with direction (5, -3): it meets the left
    // edge at (0, 3.4) and the bottom edge at (17/3, 0), and both ends are equidistant from A and T.
    fold: (() => {
      const k = 40, m = (x, y) => [40 + k * x, 240 - k * y];
      const A = m(0, 0), T = m(3, 5), E1 = m(0, 3.4), E2 = m(17 / 3, 0), M = m(1.5, 2.5);
      const bad = [[0, 3.4], [17 / 3, 0]].some(([x, y]) => Math.abs(Math.hypot(x, y) - Math.hypot(x - 3, y - 5)) > 1e-9);
      const tick = (U, V) => { const c = mid(U, V), n = mul(norm(perp(sub(V, U))), 6); return seg(add(c, n), sub(c, n), ACC, 1.6); };
      return wrap(430, 280, [
        poly([m(0, 0), m(8, 0), m(8, 5), m(0, 5)], DIM, 1.6),
        poly([A, E2, E1], FNT, 1.2, "none", "5 4"),
        poly([T, E2, E1], GLD, 1.4, GLDS),
        seg(E1, E2, GLD, 2.6),
        seg(A, T, ACC, 1.6, "5 4"),
        rightAngle(M, E2, T, 10, ACC),
        tick(A, M), tick(M, T),
        dot(A, ACC, 4.5), dot(T, ACC, 4.5),
        txt(add(A, [-8, 16]), "A", ACC, 13), txt(add(T, [0, -10]), "T", ACC, 13),
        txt(add(E2, [12, -6]), "crease", GLD, 12.5, "start"),
        cap(430, 280, "Fold corner A onto the point T. The crease stays put while A lands on T, so every point of the crease is as far from A as from T: the crease is the perpendicular bisector of AT, through its midpoint at a right angle." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };


  BODY["triangle-area-standard"] = {
    // Triangle ABC and its copy turned half a turn about the midpoint of AC: D = A + C - B.
    doubling: (() => {
      const B = [60, 240], C = [270, 240], A = [130, 80], D = add(A, sub(C, B)), H = [A[0], B[1]];
      const g1 = mul(add(add(A, B), C), 1 / 3), g2 = mul(add(add(A, C), D), 1 / 3);
      return wrap(430, 290, [
        poly([A, B, C], ACC, 2, ACCS), poly([A, C, D], GLD, 2, GLDS),
        seg(A, H, DIM, 1.6, "5 4"), rightAngle(H, C, A, 10),
        txt(add(mid(B, C), [0, 22]), "b", DIM, 14), txt(add(mid(A, D), [0, -10]), "b", DIM, 14),
        txt(add(mid(A, H), [-10, 5]), "h", DIM, 14, "end"),
        txt(add(g1, [8, 5]), "½ bh", ACC, 13), txt(add(g2, [0, 5]), "copy", GLD, 12.5),
        cap(430, 290, "Two copies of the triangle, one turned half a turn, make a parallelogram with the same base b and the same height h. The parallelogram's area is bh, so each triangle has ½ bh.")
      ]);
    })(),
    // One base, three apexes on a line parallel to it: the same height, so the same area.
    shear: (() => {
      const B = [80, 240], C = [220, 240], yT = 84;
      const tops = [[60, ACC], [170, GLD], [340, GRN]].map(([x, c]) => [[x, yT], c]);
      const T3 = tops[2][0], F3 = [T3[0], B[1]];
      return wrap(430, 290, [
        seg([30, yT], [410, yT], FNT, 1.4, "6 4"),
        seg(C, [400, B[1]], FNT, 1.4, "6 4"),
        ...tops.map(([T, c]) => poly([T, B, C], c, 2)),
        seg(T3, F3, DIM, 1.5, "4 3"), rightAngle(F3, C, T3, 10),
        seg(B, C, DIM, 3.2),
        ...tops.map(([T, c]) => dot(T, c, 4.5)),
        txt(add(mid(B, C), [0, 22]), "the same base", DIM, 12.5),
        txt(add(mid(T3, F3), [9, 4]), "h", DIM, 14, "start"),
        txt([400, yT - 10], "parallel to the base", FNT, 12, "end"),
        cap(430, 290, "Three triangles on one base with their top vertices on a line parallel to it. Each has the same height h, measured to the base line extended if need be, so all three have the same area, ½ bh, however slanted.")
      ]);
    })()
  };

  BODY["stewarts-theorem"] = {
    // B = (0,0), C = (14,0), A = (5,12), D = (9,0) at 16 px per unit, the piece ADC pulled 48 px
    // right. m = BD = 9, n = DC = 5, c = 13, b = 15, d^2 = 160: 15^2*9 + 13^2*5 = 14(160 + 45).
    split: (() => {
      const k = 16, o = [58, 240], P = (x, y) => [o[0] + k * x, o[1] - k * y], sh = [48, 0];
      const B = P(0, 0), D = P(9, 0), A = P(5, 12), A2 = add(A, sh), D2 = add(D, sh), C2 = add(P(14, 0), sh);
      const bis = (V, U, W) => norm(add(norm(sub(U, V)), norm(sub(W, V))));
      const ok = 15 * 15 * 9 + 13 * 13 * 5 === 14 * (160 + 45);
      return wrap(430, 290, [
        poly([A, B, D], ACC, 2, ACCS), poly([A2, D2, C2], GLD, 2, GLDS),
        angleArc(D, B, A, 20, ACC), angleArc(D2, A2, C2, 20, GLD),
        txt(add(add(D, mul(bis(D, B, A), 34)), [0, 5]), "θ", ACC, 13),
        txt(add(add(D2, mul(bis(D2, A2, C2), 36)), [2, 5]), "180° − θ", GLD, 11.5),
        txt(add(mid(A, B), [-12, 0]), "c", ACC, 14, "end"), txt(add(mid(B, D), [0, 21]), "m", ACC, 14),
        txt(add(mid(A, D), [9, 4]), "d", DIM, 14, "start"), txt(add(mid(A2, D2), [-9, 4]), "d", DIM, 14, "end"),
        txt(add(mid(A2, C2), [12, -2]), "b", GLD, 14, "start"), txt(add(mid(D2, C2), [0, 21]), "n", GLD, 14),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(A2, [0, -10]), "A", DIM, 13),
        txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C2, [10, 5]), "C", DIM, 13, "start"),
        txt(add(D, [0, 20]), "D", DIM, 13), txt(add(D2, [0, 20]), "D", DIM, 13),
        cap(430, 290, "The cevian AD cuts the triangle into two pieces that share the side d. Their angles at D are θ and 180° − θ, whose cosines are opposite numbers, so the two laws of cosines can be combined to cancel the angle." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["distance-midpoint"] = {
    // Slope 1/2 and slope -2 through O, 55 px per unit: the second slope triangle is the first
    // turned a quarter turn about O, (2, 1) -> (-1, 2).
    "quarter-turn": (() => {
      const u = 55, O = [215, 205];
      const L = (t, d) => add(O, mul(d, t * u));
      const d1 = [2, -1], d2 = [-1, -2];
      const P1 = [O[0] + 2 * u, O[1]], Q1 = [O[0] + 2 * u, O[1] - u];
      const P2 = [O[0], O[1] - 2 * u], Q2 = [O[0] - u, O[1] - 2 * u];
      return wrap(430, 290, [
        seg(L(-0.9, d1), L(1.6, d1), ACC, 2.2), seg(L(-0.45, d2), L(1.3, d2), GLD, 2.2),
        seg(O, P1, DIM, 2.4), seg(P1, Q1, DIM, 2.4, "5 3"),
        seg(O, P2, DIM, 2.4), seg(P2, Q2, DIM, 2.4, "5 3"),
        rightAngle(O, Q1, Q2, 12),
        dot(O, DIM, 4), dot(Q1, ACC, 4), dot(Q2, GLD, 4),
        txt(add(mid(O, P1), [0, 18]), "run 2", DIM, 12.5), txt(add(mid(P1, Q1), [8, 5]), "rise 1", DIM, 12.5, "start"),
        txt(add(mid(O, P2), [8, 18]), "rise 2", DIM, 12.5, "start"), txt(add(mid(P2, Q2), [0, -9]), "run −1", DIM, 12.5),
        txt(add(L(1.6, d1), [-4, -10]), "slope ½", ACC, 13, "end"), txt(add(L(1.3, d2), [-8, 4]), "slope −2", GLD, 13, "end"),
        cap(430, 290, "Turning a line a quarter turn turns its slope triangle too: run 2 and rise 1 become rise 2 and run −1. The slope ½ becomes −2, and perpendicular slopes multiply to ½ · (−2) = −1.")
      ]);
    })()
  };

  BODY["thales-theorem"] = {
    // Forward direction: OA = OB = OC makes OAC and OBC isosceles, so angle ACB = A + B = 90.
    isosceles: (() => {
      const O = [215, 214], r = 150, A = [O[0] - r, O[1]], B = [O[0] + r, O[1]], C = onC(O, r, -62);
      const ang = (P, Q, S) => Math.acos(((Q[0] - P[0]) * (S[0] - P[0]) + (Q[1] - P[1]) * (S[1] - P[1])) / (dist(P, Q) * dist(P, S))) * 180 / Math.PI;
      const ok = Math.abs(ang(A, B, C) - ang(C, A, O)) < 1e-9 && Math.abs(ang(B, A, C) - ang(C, O, B)) < 1e-9 && Math.abs(ang(C, A, B) - 90) < 1e-9;
      const semi = Array.from({ length: 61 }, (_, i) => onC(O, r, -180 + 180 * i / 60));
      return wrap(430, 244, [
        pline(semi, FNT, 1.4), poly([A, B, C], DIM, 2), seg(O, C, DIM, 1.6, "5 4"),
        angleArc(A, B, C, 34, ACC), angleArc(C, A, O, 30, ACC),
        angleArc(B, C, A, 34, GLD), angleArc(C, O, B, 40, GLD),
        dot(O, DIM, 3.5),
        txt(add(A, [-10, 5]), "A", DIM, 13, "end"), txt(add(B, [10, 5]), "B", DIM, 13, "start"), txt(add(C, [4, -10]), "C", DIM, 13), txt(add(O, [0, 20]), "O", DIM, 13),
        cap(430, 244, "OA = OB = OC, so triangles OAC and OBC are isosceles: the angle at A equals ∠OCA (blue), and the angle at B equals ∠OCB (gold). So ∠ACB = ∠A + ∠B, and since the three angles of triangle ABC add to 180°, ∠ACB = 90°." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // Circle center O = (215,150), R = 110; A, B at 200 and 20 degrees, C at 110, D = A + B - C
    // lands at 290 degrees, on the circle. ACBD is a rectangle with diagonals AB and CD.
    rectangle: (() => {
      const O = [215, 150], R = 110;
      const A = onC(O, R, 200), B = onC(O, R, 20), C = onC(O, R, 110), D = sub(add(A, B), C);
      const bad = Math.abs(Math.hypot(D[0] - O[0], D[1] - O[1]) - R) > 1e-6;
      return wrap(430, 300, [
        circ(O, R, FNT, 1.4),
        poly([A, C, B, D], DIM, 1.4, "none", "6 4"),
        seg(A, C, ACC, 2.2), seg(C, B, ACC, 2.2),
        seg(A, B, GLD, 2.2), seg(C, D, GLD, 2, "5 4"),
        rightAngle(C, A, B, 11, ACC),
        dot(O, GLD, 4.5), dot(A, DIM, 4), dot(B, DIM, 4), dot(C, ACC, 4.5), dot(D, DIM, 4),
        txt(away(A, O, 14), "A", DIM, 13), txt(away(B, O, 14), "B", DIM, 13),
        txt(add(away(C, O, 14), [0, 4]), "C", ACC, 13), txt(away(D, O, 13), "D", DIM, 13),
        txt(add(O, [10, 16]), "O", GLD, 13, "start"),
        cap(430, 300, "Complete the right angle at C to a rectangle ACBD. Its diagonals AB and CD are equal and cut each other in half at O, so O is the same distance from all four corners, and C lies on the circle with diameter AB." + (bad ? " MISMATCH" : ""))
      ]);
    })(),
    // Acute triangle; the feet E (from B) and F (from C) see BC at right angles, so they lie on
    // the semicircle on BC.
    feet: (() => {
      const B = [60, 262], C = [370, 262], A = [170, 52];
      const E = foot(B, A, C), F = foot(C, A, B), M = mid(B, C), R = (C[0] - B[0]) / 2;
      const off = [E, F].some(P => Math.abs(Math.hypot(P[0] - M[0], P[1] - M[1]) - R) > 1e-6);
      return wrap(430, 300, [
        `<path d="M ${pf(B)} A ${R} ${R} 0 0 1 ${pf(C)}" fill="none" stroke="${GLD}" stroke-width="1.6" stroke-dasharray="6 4"/>`,
        poly([A, B, C], DIM, 2),
        seg(B, E, ACC, 1.8), seg(C, F, ACC, 1.8),
        rightAngle(E, B, C, 10, ACC), rightAngle(F, C, B, 10, ACC),
        dot(E, ACC, 4.5), dot(F, ACC, 4.5), dot(B, DIM, 4), dot(C, DIM, 4),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
        txt(away(E, M, 14), "E", ACC, 13), txt(away(F, M, 14), "F", ACC, 13),
        cap(430, 300, "The feet E and F of the altitudes from B and C both see BC at a right angle, so both lie on the circle with diameter BC (dashed), and B, C, E, F are concyclic." + (off ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["parallel-line-similarity"] = {
    // BD : DC = 1 : 2, E the midpoint of AD, BE meets AC at F. The line through D parallel to BF
    // meets AC at G; then AF = FG and CG = 2 FG, so AF : FC = 1 : 3.
    cevian: (() => {
      const B = [50, 262], C = [380, 262], A = [140, 52];
      const D = add(B, mul(sub(C, B), 1 / 3)), E = mid(A, D);
      const F = add(A, mul(sub(C, A), 1 / 4)), G = add(A, mul(sub(C, A), 1 / 2));
      const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
      const bad = Math.abs(cross(sub(E, B), sub(F, B))) > 1e-6 || Math.abs(cross(sub(G, D), sub(F, B))) > 1e-6;
      const nrm = mul(norm(perp(sub(C, A))), -15);
      const tick = (U, V, n) => { const c = mid(U, V), t = mul(norm(perp(sub(V, U))), 6), s = mul(norm(sub(V, U)), 3);
        return n === 1 ? seg(add(c, t), sub(c, t), DIM, 1.6) : seg(add(add(c, t), s), sub(add(c, s), t), DIM, 1.6) + seg(sub(add(c, t), s), sub(sub(c, s), t), DIM, 1.6); };
      return wrap(430, 300, [
        poly([A, B, C], DIM, 2),
        seg(A, D, DIM, 1.6), seg(B, F, ACC, 2),
        seg(D, G, GLD, 2.2, "6 4"),
        tick(A, E, 1), tick(E, D, 1),
        dot(D, DIM, 4), dot(E, ACC, 4), dot(F, ACC, 4.5), dot(G, GLD, 4.5),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
        txt(add(D, [0, 20]), "D", DIM, 13), txt(add(E, [-11, 2]), "E", ACC, 13, "end"),
        txt(add(F, [-10, 4]), "F", ACC, 13, "end"), txt(add(G, [-10, 4]), "G", GLD, 13, "end"),
        txt(add(mid(A, F), nrm), "1", GLD, 12.5), txt(add(mid(F, G), nrm), "1", GLD, 12.5), txt(add(mid(G, C), nrm), "2", GLD, 12.5),
        txt(add(mid(B, D), [0, 20]), "1", DIM, 12.5), txt(add(mid(D, C), [0, 20]), "2", DIM, 12.5),
        cap(430, 300, "The added line DG, parallel to BF, is what makes the ratio visible: E is the midpoint of AD, so F is the midpoint of AG, and CD is two thirds of CB, so CG is two thirds of CF. AC splits as 1 : 1 : 2, and AF : FC = 1 : 3." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };


  BODY["trapezoid-parallelogram-areas"] = {
    // Trapezoid A B C D (AB = 140 below, DC = 60 above) and its copy turned half a turn about
    // the midpoint of BC: together a parallelogram with base 140 + 60.
    doubling: (() => {
      const A = [70, 230], B = [210, 230], C = [170, 110], D = [110, 110];
      const A2 = sub(add(B, C), A), D2 = sub(add(B, C), D), H = [D[0], A[1]];
      return wrap(430, 280, [
        poly([A, B, C, D], ACC, 2, ACCS), poly([C, B, D2, A2], GLD, 2, GLDS),
        seg(D, H, DIM, 1.5, "5 4"), rightAngle(H, B, D, 9),
        txt(add(mid(A, B), [0, 20]), "b₁", ACC, 13.5), txt(add(mid(B, D2), [0, 20]), "b₂", GLD, 13.5),
        txt(add(mid(D, C), [0, -10]), "b₂", ACC, 13.5), txt(add(mid(C, A2), [0, -10]), "b₁", GLD, 13.5),
        txt(add(mid(D, H), [-8, 5]), "h", DIM, 14, "end"),
        cap(430, 280, "Two copies of the trapezoid, one turned half a turn, make a parallelogram whose base is b₁ + b₂ and whose height is still h. Its area is (b₁ + b₂)h, so one trapezoid has half of that.")
      ]);
    })(),
    // AB = 290 below, DC = 140 above. The diagonals cross at O with AO : OC = AB : DC, checked.
    diagonals: (() => {
      const A = [70, 240], B = [360, 240], C = [290, 90], D = [150, 90];
      const t = 290 / (290 + 140), O = add(A, mul(sub(C, A), t));
      const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
      const bad = Math.abs(cross(sub(O, B), sub(D, B))) > 1e-6;
      const cen = (P, Q, R) => mul(add(add(P, Q), R), 1 / 3);
      return wrap(430, 290, [
        poly([O, A, B], ACC, 1.4, ACCS), poly([O, C, D], ACC, 1.4, ACCS),
        poly([O, B, C], GLD, 1.4, GLDS), poly([O, D, A], GLD, 1.4, GLDS),
        poly([A, B, C, D], DIM, 2.2),
        dot(O, DIM, 4),
        txt(add(cen(O, A, B), [0, 6]), "X", ACC, 14), txt(add(cen(O, C, D), [0, 5]), "Y", ACC, 13),
        txt(add(cen(O, B, C), [4, 5]), "√XY", GLD, 12.5), txt(add(cen(O, D, A), [-4, 5]), "√XY", GLD, 12.5),
        txt(add(A, [-10, 6]), "A", DIM, 13, "end"), txt(add(B, [10, 6]), "B", DIM, 13, "start"),
        txt(add(C, [8, -6]), "C", DIM, 13, "start"), txt(add(D, [-8, -6]), "D", DIM, 13, "end"),
        txt(add(O, [0, -12]), "O", DIM, 12.5),
        cap(430, 290, "The diagonals cut out two similar triangles, X and Y, scaled by the ratio of the parallel sides. The two triangles along the legs always have equal areas, √(XY) each, so the whole trapezoid is X + Y + 2√(XY) = (√X + √Y)²." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["chord-length"] = {
    // Center O, R = 120, chord endpoints at 140 and 40 degrees (screen), so theta = 100 degrees.
    "half-chord": (() => {
      const O = [215, 135], R = 120, A = onC(O, R, 140), B = onC(O, R, 40), M = mid(A, B);
      return wrap(430, 290, [
        circ(O, R, FNT, 1.4),
        seg(A, B, GLD, 2.6), seg(O, A, ACC, 2), seg(O, B, FNT, 1.4), seg(O, M, DIM, 1.6, "5 4"),
        rightAngle(M, B, O, 10),
        angleArc(O, M, A, 26, ACC),
        txt(add(O, [-17, 42]), "θ/2", ACC, 12.5, "end"),
        dot(O, DIM, 4), dot(A, DIM, 4), dot(B, DIM, 4), dot(M, DIM, 3.5),
        txt(add(O, [0, -11]), "O", DIM, 13), txt(away(A, O, 13), "A", DIM, 13), txt(away(B, O, 13), "B", DIM, 13),
        txt(add(M, [0, 18]), "M", DIM, 12.5),
        txt(add(mid(O, A), [-12, -4]), "R", ACC, 14, "end"), txt(add(mid(O, M), [7, 4]), "d", DIM, 14, "start"),
        txt(add(mid(A, M), [0, 18]), "R sin(θ/2)", GLD, 12.5),
        cap(430, 290, "The perpendicular from the center meets the chord at its midpoint M. In the right triangle OMA the hypotenuse is R and the angle at O is half the central angle, so the half chord is R sin(θ/2), and also √(R² − d²) by Pythagoras.")
      ]);
    })(),
    // Circles r1 = 100 at (150,150) and r2 = 80 at (300,150): the chord sits d1 = 87 from the
    // first center and d2 = 63 from the second, with half chord sqrt(2431) from both.
    "common-chord": (() => {
      const O1 = [150, 150], O2 = [300, 150], r1 = 100, r2 = 80, D = 150;
      const d1 = (D * D + r1 * r1 - r2 * r2) / (2 * D), h = Math.sqrt(r1 * r1 - d1 * d1);
      const M = [O1[0] + d1, 150], P = [M[0], 150 - h], Q = [M[0], 150 + h];
      const bad = Math.abs(Math.hypot(P[0] - O2[0], P[1] - O2[1]) - r2) > 1e-6;
      return wrap(430, 300, [
        circ(O1, r1, FNT, 1.4), circ(O2, r2, FNT, 1.4),
        seg(O1, O2, DIM, 1.6, "5 4"), seg(P, Q, GLD, 2.6),
        seg(O1, P, ACC, 1.8), seg(O2, P, ACC, 1.8),
        rightAngle(M, O2, P, 9),
        dot(O1, DIM, 4), dot(O2, DIM, 4), dot(P, GLD, 4), dot(Q, GLD, 4),
        txt(add(O1, [-6, 18]), "O₁", DIM, 13), txt(add(O2, [6, 18]), "O₂", DIM, 13),
        txt(add(mid(O1, M), [0, 18]), "d₁", DIM, 13), txt(add(mid(M, O2), [0, 18]), "d₂", DIM, 13),
        txt(add(mid(M, P), [7, 4]), "h", GLD, 14, "start"),
        txt(add(mid(O1, P), [-8, -6]), "r₁", ACC, 13, "end"), txt(add(mid(O2, P), [8, -6]), "r₂", ACC, 13, "start"),
        cap(430, 300, "The line of centers is the perpendicular bisector of the common chord. Both circles give the same half chord h, so h² = r₁² − d₁² = r₂² − d₂², where d₁ + d₂ is the distance between the centers." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };


  BODY["inradius-area"] = {
    // The 13-14-15 triangle, B = (0,0), C = (14,0), A = (5,12) at 17 px per unit; I = (6,4), r = 4.
    dissection: (() => {
      const k = 17, P = (x, y) => [96 + k * x, 250 - k * y];
      const A = P(5, 12), B = P(0, 0), C = P(14, 0), I = incenterOf(A, B, C);
      const bad = Math.hypot(I[0] - P(6, 4)[0], I[1] - P(6, 4)[1]) > 0.5;
      const Fa = foot(I, B, C), Fb = foot(I, C, A), Fc = foot(I, A, B);
      const GRS = "rgba(40,167,90,0.12)";
      return wrap(430, 290, [
        poly([I, B, C], ACC, 1.4, ACCS), poly([I, C, A], GLD, 1.4, GLDS), poly([I, A, B], GRN, 1.4, GRS),
        poly([A, B, C], DIM, 2.2),
        seg(I, Fa, ACC, 1.8, "4 3"), seg(I, Fb, GLD, 1.8, "4 3"), seg(I, Fc, GRN, 1.8, "4 3"),
        rightAngle(Fa, C, I, 8, ACC), rightAngle(Fb, A, I, 8, GLD), rightAngle(Fc, B, I, 8, GRN),
        dot(I, DIM, 4),
        txt(add(I, [-10, -8]), "I", DIM, 13, "end"),
        txt(add(mid(I, Fa), [7, 4]), "r", ACC, 13, "start"), txt(add(mid(I, Fb), [2, -8]), "r", GLD, 13),
        txt(add(mid(I, Fc), [-4, -8]), "r", GRN, 13),
        txt(add(mid(B, C), [0, 22]), "a", ACC, 14), txt(away(mid(C, A), I, 16), "b", GLD, 14), txt(away(mid(A, B), I, 16), "c", GRN, 14),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
        cap(430, 290, "Joining the incenter I to the vertices cuts the triangle into three triangles with bases a, b, c. The radius to each side meets it at a right angle, so all three have height r, and the areas add to ½r(a + b + c) = rs." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["inradius-area"].polygon = (() => {
    // A pentagon around a circle: the tangent lines at angles t give the vertices at distance r / cos(gap / 2).
    const I = [215, 140], r = 92, t = [-100, -30, 40, 110, 185].map(rad), n = t.length;
    const V = t.map((a, k) => { const b = t[(k + 1) % n] + (k === n - 1 ? 2 * Math.PI : 0), m = (a + b) / 2, d = r / Math.cos((b - a) / 2); return [I[0] + d * Math.cos(m), I[1] + d * Math.sin(m)]; });
    const T = t.map(a => [I[0] + r * Math.cos(a), I[1] + r * Math.sin(a)]);
    // the tangent point t[k] lies on the side between V[k-1] and V[k]
    const side = k => [V[(k + n - 1) % n], V[k]];
    const area = Math.abs(V.reduce((s, p, i) => { const q = V[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const perim = V.reduce((s, p, i) => s + Math.hypot(...sub(V[(i + 1) % n], p)), 0);
    const ok = Math.abs(area - r * perim / 2) < 1e-6 && T.every((p, k) => { const [P, Q] = side(k), d = norm(sub(Q, P)); return Math.abs((p[0] - P[0]) * (-d[1]) + (p[1] - P[1]) * d[0]) < 1e-6; });
    const fills = [ACCS, GLDS, "rgba(40,167,90,0.12)", ACCS, GLDS];
    return wrap(430, 290, [
      ...V.map((p, k) => poly([I, p, V[(k + 1) % n]], "none", 0, fills[k])),
      circ(I, r, ACC, 1.6), poly(V, DIM, 2.2), ...V.map(p => seg(I, p, FNT, 1.2, "4 3")), ...T.map(p => seg(I, p, ACC, 1.6, "4 3")),
      ...T.map((p, k) => { const [P, Q] = side(k); return rightAngle(p, I, Q, 8, ACC); }),
      dot(I, DIM, 4), txt(add(I, [8, 18]), "I", DIM, 13, "start"), txt(add(mid(I, T[1]), [8, 2]), "r", ACC, 13, "start"),
      cap(430, 290, "A polygon with an inscribed circle is cut by the segments from the incenter to its vertices into one triangle on each side. Each has height r, so the area is ½r times the sum of the sides, which is r times the semiperimeter." + (ok ? "" : " MISMATCH"))
    ]);
  })();

  BODY["circumradius-area"] = {
    // The 13-14-15 triangle at 16 px per unit: circumcenter (7, 33/8), R = 65/8; incenter (6, 4), r = 4.
    "both-radii": (() => {
      const k = 16, O0 = [215, 150], P = (x, y) => [O0[0] + k * (x - 7), O0[1] - k * (y - 33 / 8)];
      const A = P(5, 12), B = P(0, 0), C = P(14, 0);
      const O = circumcenterOf(A, B, C), I = incenterOf(A, B, C), R = Math.hypot(A[0] - O[0], A[1] - O[1]);
      const bad = Math.abs(R - 65 / 8 * k) > 0.5 || Math.hypot(I[0] - P(6, 4)[0], I[1] - P(6, 4)[1]) > 0.5;
      const F = foot(I, B, C);
      return wrap(430, 300, [
        circ(O, R, GLD, 1.6), circ(I, 4 * k, ACC, 1.6),
        poly([A, B, C], DIM, 2.2),
        seg(O, C, GLD, 1.8, "5 4"), seg(I, F, ACC, 1.8, "5 4"),
        dot(O, GLD, 4.5), dot(I, ACC, 4.5),
        txt(add(O, [9, -6]), "O", GLD, 12.5, "start"), txt(add(I, [-9, -6]), "I", ACC, 12.5, "end"),
        txt(add(mid(O, C), [4, -8]), "R", GLD, 13), txt(add(mid(I, F), [-8, 4]), "r", ACC, 13, "end"),
        txt(add(A, [-4, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
        txt([400, 262], "r = 4", ACC, 13, "end"), txt([400, 282], "R = 65/8", GLD, 13, "end"),
        cap(430, 300, "The 13-14-15 triangle: one area, 84, gives both radii, r = 84/21 = 4 for the incircle and R = (13 · 14 · 15)/(4 · 84) = 65/8 for the circumcircle." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["ptolemys-theorem"] = {
    // A, B, C, D on a circle at 200, 290, 10, 120 degrees (screen). E on AC with angle ABE = angle
    // DBC, found by bisection; the two similarities are checked as AE*BD = AB*CD, EC*BD = BC*AD.
    proof: (() => {
      const ang = (V, U, W) => { const a = sub(U, V), b = sub(W, V); return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))); };
      const len = (U, V) => Math.hypot(U[0] - V[0], U[1] - V[1]);
      const panel = (cx, first) => {
        const O = [cx, 150], R = 86;
        const A = onC(O, R, 200), B = onC(O, R, 290), C = onC(O, R, 10), D = onC(O, R, 120);
        const target = ang(B, D, C);
        let lo = 0, hi = 1;
        for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; ang(B, A, add(A, mul(sub(C, A), m))) < target ? lo = m : hi = m; }
        const E = add(A, mul(sub(C, A), lo));
        const ok = Math.abs(len(A, E) * len(B, D) - len(A, B) * len(C, D)) < 1e-6 * 1e4 && Math.abs(len(E, C) * len(B, D) - len(B, C) * len(A, D)) < 1e-6 * 1e4;
        const out = [circ(O, R, FNT, 1.3)];
        if (first) out.push(poly([A, B, E], ACC, 1.4, ACCS), poly([D, B, C], ACC, 1.4, ACCS), angleArc(B, A, E, 18, GLD), angleArc(B, D, C, 30, GLD));
        else out.push(poly([E, B, C], GLD, 1.4, GLDS), poly([A, B, D], GLD, 1.4, GLDS), angleArc(B, E, C, 18, ACC), angleArc(B, A, D, 30, ACC));
        out.push(poly([A, B, C, D], DIM, 1.8), seg(A, C, DIM, 1.4), seg(B, D, DIM, 1.4), seg(B, E, first ? ACC : GLD, 1.8));
        out.push(dot(E, first ? ACC : GLD, 4));
        [[A, "A"], [B, "B"], [C, "C"], [D, "D"]].forEach(([Q, n]) => out.push(txt(add(away(Q, O, 13), [0, 4]), n, DIM, 13)));
        out.push(txt(add(E, [-8, 14]), "E", first ? ACC : GLD, 12.5, "end"));
        return { out, ok };
      };
      const p1 = panel(108, true), p2 = panel(322, false);
      return wrap(430, 300, [
        ...p1.out, ...p2.out,
        cap(430, 300, "Choose E on AC with angle ABE equal to angle DBC (left, gold arcs). Then triangles ABE and DBC are similar, giving AE · BD = AB · CD. The same choice makes angle EBC equal angle ABD (right), so triangles EBC and ABD are similar, giving EC · BD = BC · AD. Adding them gives Ptolemy." + (p1.ok && p2.ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["point-line-distance"] = {
    // Line through L1, L2; P above it. Q is any point of the line; the component of QP along the
    // unit normal equals |PF|, the perpendicular distance. N = Q + d n, so PN is parallel to the line.
    projection: (() => {
      const L1 = [40, 250], L2 = [400, 120], P = [262, 62];
      const u = norm(sub(L2, L1)), n = [u[1], -u[0]];                  // unit normal toward P's side
      const F = foot(P, L1, L2), d = Math.hypot(P[0] - F[0], P[1] - F[1]);
      const Q = add(L1, mul(sub(L2, L1), 0.2)), N = add(Q, mul(n, d));
      const tip = add(Q, mul(n, d + 34));
      const bad = Math.abs(((P[0] - Q[0]) * n[0] + (P[1] - Q[1]) * n[1]) - d) > 1e-6;
      return wrap(430, 290, [
        seg(L1, L2, DIM, 2.2),
        seg(Q, P, ACC, 1.8, "6 4"),
        seg(Q, tip, GLD, 2), `<polygon points="${pf(tip)} ${pf(add(tip, add(mul(n, -9), mul(u, 5))))} ${pf(add(tip, add(mul(n, -9), mul(u, -5))))}" fill="${GLD}"/>`,
        seg(P, N, FNT, 1.4, "3 3"),
        seg(P, F, ACC, 2.2), rightAngle(F, L2, P, 9, ACC), rightAngle(Q, L2, tip, 9, GLD),
        dot(P, ACC, 4.5), dot(Q, DIM, 4), dot(N, GLD, 3.5),
        txt(add(P, [0, -12]), "P = (x₀, y₀)", ACC, 12.5),
        txt(add(Q, [4, 20]), "Q", DIM, 13),
        txt(add(tip, [-6, -6]), "(A, B)", GLD, 12.5, "end"),
        txt(add(mid(P, F), [10, 2]), "d", ACC, 14, "start"), txt(add(mid(Q, N), [-9, 4]), "d", GLD, 14, "end"),
        txt(add(L1, [4, 28]), "Ax + By + C = 0", DIM, 12, "start"),
        cap(430, 290, "Take any point Q of the line and the vector from Q to P. Its part along the normal (A, B) is the same for every Q, and it is the distance d: the dotted segment from P runs parallel to the line. Measuring it with the unit normal gives (Ax₀ + By₀ + C)/√(A² + B²)." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["reflection-coordinates"] = {
    // P = (3, 1) and its images over the x-axis, the y-axis, y = x and y = -x, 38 px per unit.
    instant: (() => {
      const k = 38, O = [215, 150], M = (x, y) => [O[0] + k * x, O[1] - k * y];
      const P = M(3, 1);
      const imgs = [[[3, -1], "x-axis", GLD], [[-3, 1], "y-axis", GRN], [[1, 3], "y = x", ACC], [[-1, -3], "y = −x", PNK]];
      const out = [
        seg(M(-5.4, 0), M(5.4, 0), FNT, 1.3), seg(M(0, -3.8), M(0, 3.8), FNT, 1.3),
        seg(M(-3.8, -3.8), M(3.8, 3.8), ACC, 1.2, "6 4"), seg(M(-3.8, 3.8), M(3.8, -3.8), PNK, 1.2, "6 4"),
        txt(add(M(3.8, 3.8), [6, 6]), "y = x", ACC, 12, "start"), txt(add(M(-3.8, 3.8), [-6, 6]), "y = −x", PNK, 12, "end")
      ];
      imgs.forEach(([[x, y], , c]) => out.push(seg(P, M(x, y), c, 1.4, "3 3"), dot(M(x, y), c, 4.5)));
      out.push(dot(P, DIM, 5), txt(add(P, [10, 4]), "(3, 1)", DIM, 13, "start"));
      out.push(txt(add(M(3, -1), [10, 5]), "(3, −1)", GLD, 12.5, "start"), txt(add(M(-3, 1), [-10, 5]), "(−3, 1)", GRN, 12.5, "end"),
               txt(add(M(1, 3), [10, 4]), "(1, 3)", ACC, 12.5, "start"), txt(add(M(-1, -3), [-10, 5]), "(−1, −3)", PNK, 12.5, "end"));
      out.push(cap(430, 300, "The point (3, 1) reflected in four mirrors: over the x-axis the y-coordinate changes sign, over the y-axis the x-coordinate does, over y = x the coordinates swap, and over y = −x they swap and both change sign. Each dotted segment crosses its mirror at a right angle and is cut in half by it."));
      return wrap(430, 300, out);
    })()
  };


  BODY["rotation-90"] = {
    // Unit vectors (130 px) turned by 35 degrees: (1,0) -> (cos, sin), (0,1) -> (-sin, cos).
    basis: (() => {
      const O = [200, 240], u = 130, th = 35, c = Math.cos(rad(th)), s = Math.sin(rad(th));
      const V = (x, y) => [O[0] + u * x, O[1] - u * y];
      const E1 = V(1, 0), E2 = V(0, 1), F1 = V(c, s), F2 = V(-s, c);
      const arrow = (P, col, w = 2.2) => { const d = norm(sub(P, O)), q = perp(d);
        return seg(O, P, col, w) + `<polygon points="${pf(P)} ${pf(add(sub(P, mul(d, 10)), mul(q, 5)))} ${pf(sub(sub(P, mul(d, 10)), mul(q, 5)))}" fill="${col}"/>`; };
      return wrap(430, 290, [
        seg([O[0] - 150, O[1]], [O[0] + 170, O[1]], FNT, 1.1), seg([O[0], O[1] + 20], [O[0], O[1] - 170], FNT, 1.1),
        arrow(E1, FNT, 1.8), arrow(E2, FNT, 1.8), arrow(F1, ACC), arrow(F2, GLD),
        angleArc(O, E1, F1, 46, ACC), angleArc(O, E2, F2, 46, GLD),
        txt(add(E1, [0, 18]), "(1, 0)", DIM, 12.5), txt(add(E2, [8, 4]), "(0, 1)", DIM, 12.5, "start"),
        txt(add(F1, [8, 4]), "(cos θ, sin θ)", ACC, 12.5, "start"), txt(add(F2, [-8, 0]), "(−sin θ, cos θ)", GLD, 12.5, "end"),
        txt(add(O, [58, -14]), "θ", ACC, 13), txt(add(O, [-18, -54]), "θ", GLD, 13),
        cap(430, 290, "Rotating by θ sends (1, 0) to (cos θ, sin θ) and (0, 1) to (−sin θ, cos θ). A point (x, y) is x of the first plus y of the second, so it goes to x(cos θ, sin θ) + y(−sin θ, cos θ). For θ = 90° that is (−y, x).")
      ]);
    })(),
    // A = (3,4) turned a quarter turn about C = (1,1): relative to C, (2,3) -> (-3,2), so A' = (-2,3).
    "about-a-point": (() => {
      const k = 38, M = (x, y) => [196 + k * x, 238 - k * y];
      const C = M(1, 1), A = M(3, 4), A2 = M(-2, 3);
      const grid = [];
      for (let x = -3; x <= 5; x++) grid.push(seg(M(x, -0.6), M(x, 5.3), FNT, 0.5));
      for (let y = -0.6 + 0.6; y <= 5; y++) grid.push(seg(M(-4, y), M(5.8, y), FNT, 0.5));
      return wrap(430, 290, [
        ...grid,
        seg(C, M(3, 1), ACC, 2.4), seg(M(3, 1), A, GLD, 2.4),
        seg(C, M(1, 3), ACC, 2.4), seg(M(1, 3), A2, GLD, 2.4),
        seg(C, A, DIM, 1.6, "5 4"), seg(C, A2, DIM, 1.6, "5 4"),
        rightAngle(C, A, A2, 11, DIM),
        dot(C, DIM, 4.5), dot(A, ACC, 5), dot(A2, GLD, 5),
        plate(add(C, [-8, 18]), "C = (1, 1)", 12.5, "end"), txt(add(C, [-8, 18]), "C = (1, 1)", DIM, 12.5, "end"),
        plate(add(A, [8, 4]), "A = (3, 4)", 12.5, "start"), txt(add(A, [8, 4]), "A = (3, 4)", ACC, 12.5, "start"),
        plate(add(A2, [-8, -8]), "A′ = (−2, 3)", 12.5, "end"), txt(add(A2, [-8, -8]), "A′ = (−2, 3)", GLD, 12.5, "end"),
        txt(add(mid(C, M(3, 1)), [0, 17]), "2", ACC, 13), txt(add(mid(M(3, 1), A), [9, 5]), "3", GLD, 13, "start"),
        txt(add(mid(C, M(1, 3)), [9, 5]), "2", ACC, 13, "start"), txt(add(mid(M(1, 3), A2), [0, -8]), "3", GLD, 13),
        cap(430, 290, "Turning A = (3, 4) a quarter turn about C = (1, 1). Measured from C, A is 2 across and 3 up; the turn makes that 2 up and 3 to the left, (2, 3) → (−3, 2), so A′ = (1 − 3, 1 + 2) = (−2, 3).")
      ]);
    })()
  };

  BODY["circular-segment"] = {
    // Two circles of radius 90 px with centers 90 px apart, each through the other's center.
    lens: (() => {
      const r = 90, O1 = [170, 150], O2 = [260, 150], h = Math.sqrt(r * r - 45 * 45);
      const P = [215, 150 - h], Q = [215, 150 + h];
      const bad = Math.abs(Math.hypot(P[0] - O2[0], P[1] - O2[1]) - r) > 1e-6;
      return wrap(430, 300, [
        circ(O1, r, FNT, 1.4), circ(O2, r, FNT, 1.4),
        `<path d="M ${pf(P)} A ${r} ${r} 0 0 1 ${pf(Q)} Z" fill="${ACCS}" stroke="${ACC}" stroke-width="1.8"/>`,
        `<path d="M ${pf(Q)} A ${r} ${r} 0 0 1 ${pf(P)} Z" fill="${GLDS}" stroke="${GLD}" stroke-width="1.8"/>`,
        seg(O1, P, DIM, 1.4), seg(O1, Q, DIM, 1.4), seg(O2, P, DIM, 1.4), seg(O2, Q, DIM, 1.4),
        seg(P, Q, DIM, 1.4, "4 3"),
        angleArc(O1, P, Q, 20, ACC), angleArc(O2, Q, P, 20, GLD),
        dot(O1, DIM, 4), dot(O2, DIM, 4),
        txt(add(O1, [-26, 5]), "120°", ACC, 12, "end"), txt(add(O2, [26, 5]), "120°", GLD, 12, "start"),
        txt(add(mid(O1, P), [-12, -2]), "r", DIM, 13, "end"),
        cap(430, 300, "Two circles of radius r, each passing through the other's center. The common chord cuts the lens into two segments, each with central angle 120°, so the lens has area 2 · ½r²(2π/3 − sin 120°) = r²(2π/3 − √3/2)." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };


  BODY["conic-sections"] = {
    // Dandelin spheres, seen edge-on. Cone half-angle 22 degrees, apex V; the cutting plane is the
    // line y = -5.5 + 0.3x (units, y up). Each sphere is centered on the axis at depth t with radius
    // t sin 22, tangent to the plane: t = 5.5/(1 + |n| sin 22) and 5.5/(1 - |n| sin 22).
    dandelin: (() => {
      const al = rad(22), sa = Math.sin(al), ca = Math.cos(al), m = 0.3, q = -5.5, nl = Math.hypot(m, 1);
      const k = 22, V = [215, 12], S = (x, y) => [V[0] + x * k, V[1] - y * k];
      const t1 = -q / (1 + nl * sa), t2 = -q / (1 - nl * sa);
      const C1 = [0, -t1], C2 = [0, -t2], r1c = t1 * sa, r2c = t2 * sa;
      const footOn = (p) => { const d = (m * p[0] - p[1] + q) / (m * m + 1); return [p[0] - m * d, p[1] + d]; };
      const F1 = footOn(C1), F2 = footOn(C2);
      const gen = (s, side) => [side * s * sa, -s * ca];
      const sP = -q / (ca - m * sa), sQ = -q / (ca + m * sa), P = gen(sP, -1), Q = gen(sQ, 1);
      const T1 = gen(t1 * ca, -1), T2 = gen(t2 * ca, -1), T1r = gen(t1 * ca, 1), T2r = gen(t2 * ca, 1);
      const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
      const ok = Math.abs(D(P, F1) - D(P, T1)) < 1e-9 && Math.abs(D(P, F2) - D(P, T2)) < 1e-9 && Math.abs(D(C1, F1) - r1c) < 1e-9 && Math.abs(D(C2, F2) - r2c) < 1e-9;
      const L0 = [P[0] - 1.6, q + m * (P[0] - 1.6)], L1 = [Q[0] + 1.6, q + m * (Q[0] + 1.6)];
      return wrap(430, 300, [
        seg(S(...gen(0, 1)), S(...gen(13.4, -1)), DIM, 1.8), seg(S(...gen(0, 1)), S(...gen(13.4, 1)), DIM, 1.8),
        circ(S(...C1), r1c * k, ACC, 1.5), circ(S(...C2), r2c * k, GLD, 1.5),
        seg(S(...T1), S(...T1r), ACC, 1.1, "4 3"), seg(S(...T2), S(...T2r), GLD, 1.1, "4 3"),
        seg(S(...L0), S(...L1), DIM, 2.2),
        // PF1 and PF2 run along the same edge-on plane, so they are drawn just above and below it.
        ...(() => {
          let nv = norm(perp(sub(S(...F1), S(...P)))); if (nv[1] > 0) nv = mul(nv, -1);
          const up = p => add(S(...p), mul(nv, 4.5)), dn = p => add(S(...p), mul(nv, -4.5));
          return [seg(up(P), up(F1), ACC, 3), seg(dn(P), dn(F2), GLD, 3)];
        })(),
        seg(S(...P), S(...T1), ACC, 3), seg(S(...P), S(...T2), GLD, 3),
        ...[F1, F2, T1, T2].map(p => dot(S(...p), DIM, 3.2)), dot(S(...P), DIM, 4),
        txt(add(S(...P), [-9, -7]), "P", DIM, 13, "end"),
        txt(add(S(...F1), [4, -9]), "F₁", ACC, 12.5), txt(add(S(...F2), [2, 18]), "F₂", GLD, 12.5),
        txt(add(S(...T1), [-9, -2]), "T₁", ACC, 12.5, "end"), txt(add(S(...T2), [-9, 4]), "T₂", GLD, 12.5, "end"),
        txt(add(S(...L1), [6, 4]), "cutting plane", FNT, 11.5, "start"),
        cap(430, 300, "The cone and the cutting plane seen edge-on, with the two Dandelin spheres. From a point P of the curve, PF₁ and PT₁ are tangents to the upper sphere, so they are equal (blue), and PF₂ = PT₂ likewise (gold). So PF₁ + PF₂ = T₁T₂, the length of cone between the two circles of contact (dashed), which is the same for every point of the curve." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // Three double cones (half-angle 26 degrees) with a plane seen edge-on: less steep than the side
    // (ellipse), parallel to a side (parabola), steeper than the side (hyperbola, both nappes).
    slices: (() => {
      const al = rad(26), L = 108, cy = 128, parts = [];
      const g = (c, sx, sy, t) => [c[0] + sx * Math.sin(al) * t, c[1] + sy * Math.cos(al) * t];
      [[75, "ellipse", ACC], [215, "parabola", GLD], [355, "hyperbola", PNK]].forEach(([cx, name, col], i) => {
        const V = [cx, cy];
        parts.push(seg(g(V, -1, -1, L), g(V, 1, 1, L), DIM, 1.6), seg(g(V, 1, -1, L), g(V, -1, 1, L), DIM, 1.6));
        parts.push(seg([cx, cy - L], [cx, cy + L], FNT, 1, "3 4"));
        if (i === 0) { const P1 = g(V, -1, 1, 0.42 * L), P2 = g(V, 1, 1, 0.86 * L), d = norm(sub(P2, P1));
          parts.push(seg(sub(P1, mul(d, 14)), add(P2, mul(d, 14)), col, 2.6), dot(P1, col, 3.5), dot(P2, col, 3.5)); }
        if (i === 1) { const P1 = g(V, -1, 1, 0.3 * L), d = [Math.sin(al), Math.cos(al)];
          parts.push(seg(sub(P1, mul(d, 16)), add(P1, mul(d, 82)), col, 2.6), dot(P1, col, 3.5)); }
        if (i === 2) { const x = cx + 20;
          parts.push(seg([x, cy - L + 4], [x, cy + L - 4], col, 2.6), dot([x, cy - 20 / Math.tan(al)], col, 3.5), dot([x, cy + 20 / Math.tan(al)], col, 3.5)); }
        parts.push(txt([cx, cy + L + 22], name, col, 13));
      });
      parts.push(cap(430, 270, "Slicing a double cone, seen edge-on. A plane tilted less steeply than the cone's side closes up into an ellipse; a plane parallel to a side gives a parabola, which never closes; a plane steeper than the side cuts both halves of the cone, giving the two branches of a hyperbola."));
      return wrap(430, 270, parts);
    })()
  };

  BODY["cone-formulas"] = {
    // Radius 6, height 8, slant 10, at 15 px per unit.
    slant: (() => {
      const k = 15, O = [215, 232], A = [215, 232 - 8 * k], B = [215 + 6 * k, 232], Bl = [215 - 6 * k, 232], ry = 20;
      const bad = Math.abs(Math.hypot(B[0] - A[0], B[1] - A[1]) - 10 * k) > 1e-9;
      return wrap(430, 290, [
        `<path d="M ${pf(Bl)} A ${6 * k} ${ry} 0 0 0 ${pf(B)}" fill="none" stroke="${DIM}" stroke-width="2"/>`,
        `<path d="M ${pf(Bl)} A ${6 * k} ${ry} 0 0 1 ${pf(B)}" fill="none" stroke="${FNT}" stroke-width="1.4" stroke-dasharray="5 4"/>`,
        seg(A, Bl, DIM, 2), seg(A, B, GLD, 2.6),
        poly([A, O, B], "none", 0, GLDS),
        seg(A, O, ACC, 2, "5 4"), seg(O, B, ACC, 2.2),
        rightAngle(O, B, A, 10, ACC),
        dot(A, DIM, 4), dot(O, DIM, 3.5),
        txt(add(mid(A, O), [-8, 4]), "h = 8", ACC, 13, "end"), txt(add(mid(O, B), [0, 34]), "r = 6", ACC, 13),
        txt(add(mid(A, B), [12, -4]), "ℓ = 10", GLD, 13, "start"),
        cap(430, 290, "The height, the base radius and the slant height form a right triangle inside the cone, so ℓ² = r² + h², here 6² + 8² = 10². The lateral area uses the slant height, not the height: πrℓ = 60π." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["homothety-monge"] = {
    // Radii 2 and 6 (18 px per unit), centers 8 apart; the external center E is 4 before O1, and
    // the external tangents from E make 30 degrees with the line of centers. Distances are checked.
    similitude: (() => {
      const k = 18, E = [40, 150], O1 = [40 + 4 * k, 150], O2 = [40 + 12 * k, 150], r1 = 2 * k, r2 = 6 * k;
      const dirs = [-30, 30].map(d => [Math.cos(rad(d)), Math.sin(rad(d))]);
      const parts = [circ(O1, r1, ACC, 1.8), circ(O2, r2, GLD, 1.8), seg(E, [O2[0] + r2 + 16, 150], FNT, 1.3, "5 4")];
      let bad = false;
      dirs.forEach(u => {
        const Q = add(E, mul(u, 10)), T1 = foot(O1, E, Q), T2 = foot(O2, E, Q);
        bad = bad || Math.abs(Math.hypot(T1[0] - O1[0], T1[1] - O1[1]) - r1) > 1e-6 || Math.abs(Math.hypot(T2[0] - O2[0], T2[1] - O2[1]) - r2) > 1e-6;
        parts.push(seg(E, add(T2, mul(u, 40)), DIM, 1.6), dot(T1, ACC, 3.5), dot(T2, GLD, 3.5));
      });
      parts.push(dot(E, DIM, 4.5), dot(O1, ACC, 4), dot(O2, GLD, 4));
      parts.push(txt(add(E, [0, 20]), "E", DIM, 13), txt(add(O1, [0, 18]), "O₁", ACC, 12.5), txt(add(O2, [0, 18]), "O₂", GLD, 12.5));
      parts.push(txt(add(mid(E, O1), [-6, 20]), "4", DIM, 12.5), txt(add(mid(O1, O2), [0, 20]), "8", DIM, 12.5));
      parts.push(cap(430, 300, "Circles of radii 2 and 6 with centers 8 apart. Their external tangents meet at E on the line of centers, and the homothety centered at E with ratio 3 carries the small circle onto the large one, so EO₂ = 3 · EO₁, which makes EO₁ = 4." + (bad ? " MISMATCH" : "")));
      return wrap(430, 300, parts);
    })()
  };

  BODY["area-method"] = {
    // P on cevian AD with AP : PD = 3 : 1. The heights from A and P to BC are in the ratio AD : PD.
    heights: (() => {
      const B = [50, 250], C = [390, 250], A = [150, 50], D = add(B, mul(sub(C, B), 0.4)), P = add(A, mul(sub(D, A), 0.75));
      const HA = [A[0], B[1]], HP = [P[0], B[1]];
      const bad = Math.abs((P[1] - B[1]) / (A[1] - B[1]) - 0.25) > 1e-9;
      return wrap(430, 300, [
        poly([P, B, C], ACC, 1.4, ACCS),
        poly([A, B, C], DIM, 2.2), seg(A, D, DIM, 1.8),
        seg(A, HA, GLD, 1.6, "5 4"), seg(P, HP, GLD, 1.6, "5 4"),
        rightAngle(HA, C, A, 9, GLD), rightAngle(HP, C, P, 8, GLD),
        dot(D, DIM, 4), dot(P, ACC, 4.5),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
        txt(add(D, [4, 20]), "D", DIM, 13), txt(add(P, [10, -4]), "P", ACC, 13, "start"),
        txt(add(mid(A, P), [10, 0]), "3", DIM, 12.5, "start"), txt(add(mid(P, D), [10, 0]), "1", DIM, 12.5, "start"),
        cap(430, 300, "Triangles PBC and ABC share the base BC, so their areas are in the ratio of their heights. The two heights are matching legs of similar right triangles with hypotenuses PD and AD, so [PBC] / [ABC] = PD / AD = 1/4." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };


  BODY["altitude-hypotenuse"] = {
    // The 3-4-5 triangle: p = 9/5, q = 16/5, h = 12/5. The three similar triangles are drawn in the
    // same orientation (shared angle at the left, right angle at the bottom right), 30 px per unit.
    similar: (() => {
      const k = 30, base = 238, tris = [[9 / 5, 12 / 5, ["p", "h", "a"], ACC, ACCS], [12 / 5, 16 / 5, ["h", "q", "b"], GLD, GLDS], [3, 4, ["a", "b", "c"], DIM, "none"]];
      let x = 34; const parts = [];
      const ratios = tris.map(([ad, op]) => op / ad);
      const bad = ratios.some(r => Math.abs(r - 4 / 3) > 1e-12);
      tris.forEach(([ad, op, [la, lo, lh], col, fill]) => {
        const A = [x, base], R = [x + ad * k, base], T = [x + ad * k, base - op * k];
        parts.push(poly([A, R, T], col, 2, fill), rightAngle(R, A, T, 9, col), angleArc(A, R, T, 20, col));
        parts.push(txt(add(mid(A, R), [0, 20]), la, col, 14), txt(add(mid(R, T), [9, 5]), lo, col, 14, "start"), txt(add(mid(A, T), [-9, -4]), lh, col, 14, "end"));
        x += ad * k + 58;
      });
      parts.push(cap(430, 290, "The three triangles made by the altitude to the hypotenuse, in the same orientation with the shared angle at the left: legs p and h, h and q, a and b, with hypotenuses a, b and c. Matching sides gives h/p = q/h, p/a = a/c and q/b = b/c, which are h² = pq, a² = pc and b² = qc." + (bad ? " MISMATCH" : "")));
      return wrap(430, 290, parts);
    })()
  };

  BODY["centroid-division"] = {
    // The three medians cut the triangle into six pieces, equal in area; pieces touching the same
    // midpoint are paired as x, y, z. Areas are computed and compared.
    six: (() => {
      const A = [150, 42], B = [52, 250], C = [388, 250];
      const Ma = mid(B, C), Mb = mid(C, A), Mc = mid(A, B), G = mul(add(add(A, B), C), 1 / 3);
      const area = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
      const pieces = [[G, B, Ma, "x", ACC, ACCS], [G, Ma, C, "x", ACC, ACCS], [G, C, Mb, "y", GLD, GLDS], [G, Mb, A, "y", GLD, GLDS], [G, A, Mc, "z", GRN, "rgba(40,167,90,0.12)"], [G, Mc, B, "z", GRN, "rgba(40,167,90,0.12)"]];
      const areas = pieces.map(([P, Q, R]) => area(P, Q, R));
      const bad = areas.some(a => Math.abs(a - areas[0]) > 1e-6);
      const parts = pieces.map(([P, Q, R, , col, fill]) => poly([P, Q, R], col, 1.2, fill));
      pieces.forEach(([P, Q, R, lab, col]) => parts.push(txt(add(mul(add(add(P, Q), R), 1 / 3), [0, 5]), lab, col, 14)));
      parts.push(poly([A, B, C], DIM, 2.2), seg(A, Ma, DIM, 1.6), seg(B, Mb, DIM, 1.6), seg(C, Mc, DIM, 1.6), dot(G, DIM, 4.5));
      parts.push(txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"), txt(add(G, [10, -8]), "G", DIM, 13, "start"));
      parts.push(cap(430, 290, "The medians cut the triangle into six pieces. The two touching the same midpoint have equal bases and the same height from G, so they are equal: x, y and z. The median from A splits the triangle into halves x + 2z and x + 2y, so y = z, and another median gives x = y." + (bad ? " MISMATCH" : "")));
      return wrap(430, 290, parts);
    })()
  };

  BODY["polygon-angle-sums"] = {
    // A convex pentagon. At each vertex the extension of the incoming side and the outgoing side
    // bound the exterior angle; the five exterior angles are computed and add to 360 degrees.
    walk: (() => {
      const P = [[120, 236], [300, 246], [362, 146], [232, 62], [88, 134]], parts = [poly(P, DIM, 2.2)];
      let total = 0;
      P.forEach((V, i) => {
        const prev = P[(i + 4) % 5], next = P[(i + 1) % 5];
        const din = norm(sub(V, prev)), dout = norm(sub(next, V));
        const ext = add(V, mul(din, 42));
        total += Math.acos(Math.max(-1, Math.min(1, din[0] * dout[0] + din[1] * dout[1]))) * 180 / Math.PI;
        parts.push(seg(V, ext, FNT, 1.4, "4 4"), angleArc(V, ext, add(V, mul(dout, 42)), 20, ACC));
        const a = add(V, mul(dout, 58)), b = add(V, mul(dout, 76));
        parts.push(seg(a, b, GLD, 1.8), `<polygon points="${pf(b)} ${pf(add(sub(b, mul(dout, 8)), mul(perp(dout), 4)))} ${pf(sub(sub(b, mul(dout, 8)), mul(perp(dout), 4)))}" fill="${GLD}"/>`);
        parts.push(dot(V, DIM, 3.5));
      });
      parts.push(cap(430, 290, `Walk around the boundary in the direction of the gold arrows. At each corner you turn through the exterior angle (blue), between the extended side you arrived on and the side you leave by, and after the last corner you face the way you started: the five turns add to ${Math.round(total)}°.` + (Math.abs(total - 360) < 1e-6 ? "" : " MISMATCH")));
      return wrap(430, 290, parts);
    })()
  };


  BODY["law-cosines-60-120"] = {
    // a = 200 px along the base from C to B, b = 130 px at 120 degrees from CB. The foot H of the
    // altitude from A lands on the extension past C, with CH = b/2 and AH = (sqrt3/2) b.
    extended: (() => {
      const C = [175, 212], B = [375, 212], b = 130, A = [C[0] - b / 2, C[1] - b * Math.sqrt(3) / 2], H = [A[0], C[1]];
      const c2 = (B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2, bad = Math.abs(c2 - (200 * 200 + 200 * b + b * b)) > 1e-6;
      return wrap(430, 280, [
        poly([A, H, C], GLD, 1.4, GLDS),
        poly([A, C, B], DIM, 2.2),
        seg(H, C, GLD, 1.6, "5 4"), seg(A, H, GLD, 1.6, "5 4"), rightAngle(H, C, A, 9, GLD),
        angleArc(C, B, A, 22, ACC), angleArc(C, A, H, 16, GLD),
        txt(add(C, [16, -26]), "120°", ACC, 12.5, "start"), txt(add(C, [-30, -8]), "60°", GLD, 11.5, "end"),
        txt(add(mid(C, B), [0, 20]), "a", DIM, 14), txt(add(mid(A, C), [12, -2]), "b", DIM, 14, "start"), txt(add(mid(A, B), [8, -8]), "c", DIM, 14, "start"),
        txt(add(mid(H, C), [0, 20]), "b/2", GLD, 12.5), txt(add(mid(A, H), [-8, 4]), "(√3/2)b", GLD, 12.5, "end"),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [10, 6]), "B", DIM, 13, "start"), txt(add(C, [0, 20]), "C", DIM, 13), txt(add(H, [-10, 16]), "H", DIM, 12.5, "end"),
        cap(430, 280, "Extend side a past the 120° angle and drop the altitude from A. The small triangle outside has a 60° angle, so its legs are b/2 and (√3/2)b, and the big right triangle gives c² = (a + b/2)² + (3/4)b² = a² + ab + b²." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["radical-axis"] = {
    // Three circles; each pair's radical axis is computed from 2(Oj - Oi).P = |Oj|^2 - |Oi|^2 - rj^2 + ri^2.
    // The three axes meet at the radical center R, from which the three tangent lengths are equal.
    center: (() => {
      const Cs = [[[92, 112], 58], [[335, 104], 50], [[214, 246], 38]];
      const ax = (i, j) => { const [Oi, ri] = Cs[i], [Oj, rj] = Cs[j];
        return { n: [2 * (Oj[0] - Oi[0]), 2 * (Oj[1] - Oi[1])], k: (Oj[0] ** 2 + Oj[1] ** 2) - (Oi[0] ** 2 + Oi[1] ** 2) - rj * rj + ri * ri }; };
      const L = [ax(0, 1), ax(1, 2), ax(0, 2)];
      const det = L[0].n[0] * L[1].n[1] - L[0].n[1] * L[1].n[0];
      const R = [(L[0].k * L[1].n[1] - L[0].n[1] * L[1].k) / det, (L[0].n[0] * L[1].k - L[0].k * L[1].n[0]) / det];
      const onThird = Math.abs(L[2].n[0] * R[0] + L[2].n[1] * R[1] - L[2].k) < 1e-6;
      const pw = Cs.map(([O, r]) => (R[0] - O[0]) ** 2 + (R[1] - O[1]) ** 2 - r * r);
      const bad = !onThird || pw.some(p => p <= 0) || pw.some(p => Math.abs(p - pw[0]) > 1e-6);
      const parts = Cs.map(([O, r]) => circ(O, r, FNT, 1.5));
      L.forEach(({ n }) => { const d = norm([-n[1], n[0]]); parts.push(seg(add(R, mul(d, -150)), add(R, mul(d, 150)), GLD, 1.4, "6 4")); });
      const t = Math.sqrt(pw[0]);
      Cs.forEach(([O, r]) => {
        const D = Math.hypot(O[0] - R[0], O[1] - R[1]), u = norm(sub(O, R)), al = Math.asin(r / D);
        const dir = [u[0] * Math.cos(al) - u[1] * Math.sin(al), u[0] * Math.sin(al) + u[1] * Math.cos(al)];
        const T = add(R, mul(dir, t));
        parts.push(seg(R, T, ACC, 2), dot(T, ACC, 3.5), dot(O, DIM, 3));
      });
      parts.push(dot(R, GLD, 5.5), txt(add(R, [10, -8]), "R", GLD, 13, "start"));
      parts.push(cap(430, 300, "Three circles and their three radical axes (dashed), which meet at one point, the radical center R. R has equal power with respect to all three circles, so the three tangent segments drawn from it (blue) are equal." + (bad ? " MISMATCH" : "")));
      return wrap(430, 300, parts);
    })()
  };


  BODY["complex-bash"] = {
    // (c - a)/(b - a): length |c - a| / |b - a|, angle theta at a from b to c.
    quotient: (() => {
      const a = [90, 220], b = [330, 200], c = [220, 70];
      const arrow = (P, Q, col) => { const d = norm(sub(Q, P)), q = perp(d);
        return seg(P, Q, col, 2.2) + `<polygon points="${pf(Q)} ${pf(add(sub(Q, mul(d, 10)), mul(q, 5)))} ${pf(sub(sub(Q, mul(d, 10)), mul(q, 5)))}" fill="${col}"/>`; };
      return wrap(430, 280, [
        arrow(a, b, ACC), arrow(a, c, GLD), seg(b, c, FNT, 1.2, "4 4"),
        angleArc(a, b, c, 34, DIM),
        dot(a, DIM, 4.5), dot(b, ACC, 4.5), dot(c, GLD, 4.5),
        txt(add(a, [-10, 8]), "a", DIM, 14, "end"), txt(add(b, [10, 5]), "b", ACC, 14, "start"), txt(add(c, [0, -10]), "c", GLD, 14),
        txt(add(a, [44, -22]), "θ", DIM, 14),
        txt(add(mid(a, b), [0, 22]), "b − a", ACC, 13), txt(add(mid(a, c), [-12, -2]), "c − a", GLD, 13, "end"),
        cap(430, 280, "The quotient (c − a)/(b − a) has length |c − a| / |b − a| and angle θ, the angle at a turning from b toward c. It is real exactly when θ is 0° or 180°, so a, b, c are collinear, and purely imaginary exactly when θ = ±90°.")
      ]);
    })()
  };

  BODY["median-to-hypotenuse"] = {

  };

  BODY["midsegment-theorem"] = {
    // The three midsegments cut the triangle into four triangles with half-size sides; areas checked.
    four: (() => {
      const A = [150, 40], B = [50, 250], C = [390, 250], Ma = mid(B, C), Mb = mid(C, A), Mc = mid(A, B);
      const area = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
      const T = [[A, Mc, Mb], [Mc, B, Ma], [Mb, Ma, C], [Ma, Mb, Mc]];
      const bad = T.some(t => Math.abs(area(...t) - area(A, B, C) / 4) > 1e-6);
      const parts = T.map((t, i) => poly(t, i === 3 ? GLD : ACC, 1.4, i === 3 ? GLDS : ACCS));
      T.forEach(t => parts.push(txt(add(mul(add(add(t[0], t[1]), t[2]), 1 / 3), [0, 5]), "¼", DIM, 14)));
      parts.push(poly([A, B, C], DIM, 2.2), dot(Ma, DIM, 3.5), dot(Mb, DIM, 3.5), dot(Mc, DIM, 3.5));
      parts.push(txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"));
      parts.push(cap(430, 290, "The three midsegments cut the triangle into four triangles whose sides are each half a side of the original, so the four are congruent and each has a quarter of the area. Each midsegment is parallel to the side it does not touch." + (bad ? " MISMATCH" : "")));
      return wrap(430, 290, parts);
    })()
  };


  BODY["regular-polygon-area"] = {
    // A regular octagon with circumradius R = 112 px: center O, midpoint F of a side, vertex V.
    // R^2 = a^2 + (s/2)^2, so the ring between the circles has area pi (s/2)^2. Checked.
    radii: (() => {
      const O = [215, 150], R = 112, n = 8, V = [...Array(n)].map((_, k) => onC(O, R, -90 + 22.5 + 45 * k));
      const a = R * Math.cos(Math.PI / n), s = 2 * R * Math.sin(Math.PI / n);
      const F = mid(V[1], V[2]), bad = Math.abs(R * R - (a * a + (s / 2) ** 2)) > 1e-6 || Math.abs(Math.hypot(F[0] - O[0], F[1] - O[1]) - a) > 1e-6;
      return wrap(430, 300, [
        circ(O, R, GLD, 1.4, GLDS), circ(O, a, GLD, 1.4, "var(--bg)"),
        poly(V, DIM, 2),
        poly([O, F, V[2]], ACC, 1.8, ACCS), rightAngle(F, O, V[2], 9, ACC),
        dot(O, DIM, 4),
        txt(add(mid(O, F), [-8, -6]), "a", ACC, 14, "end"), txt(add(mid(O, V[2]), [8, 12]), "R", ACC, 14, "start"), txt(add(mid(F, V[2]), [10, -2]), "s/2", ACC, 12.5, "start"),
        txt(add(O, [-6, 18]), "O", DIM, 12.5),
        cap(430, 300, "Center, midpoint of a side and a vertex make a right triangle with legs a (the apothem) and s/2 and hypotenuse R, so R² = a² + (s/2)². The ring between the circumcircle and the incircle therefore has area π(R² − a²) = πs²/4, the same for every n." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["line-forms"] = {
    // 3x + 4y = 12 at 44 px per unit: the normal (3, 4) and the direction (4, -3) from the point (2, 1.5).
    normal: (() => {
      const k = 44, M = (x, y) => [110 + k * x, 236 - k * y];
      const P0 = M(1, 2.25), un = [3 / 5, 4 / 5], ud = [4 / 5, -3 / 5];
      const N = M(1 + 1.6 * un[0], 2.25 + 1.6 * un[1]), D = M(1 + 1.6 * ud[0], 2.25 + 1.6 * ud[1]);
      const arrow = (P, Q, col) => { const d = norm(sub(Q, P)), q = perp(d); return seg(P, Q, col, 2.2) + `<polygon points="${pf(Q)} ${pf(add(sub(Q, mul(d, 10)), mul(q, 5)))} ${pf(sub(sub(Q, mul(d, 10)), mul(q, 5)))}" fill="${col}"/>`; };
      return wrap(430, 280, [
        seg(M(-0.6, 0), M(6.4, 0), FNT, 1.2), seg(M(0, -0.6), M(0, 4.8), FNT, 1.2),
        seg(M(-0.4, 3.3), M(5.4, -1.05), DIM, 2.2),
        arrow(P0, N, ACC), arrow(P0, D, GLD), rightAngle(P0, N, D, 9, DIM),
        dot(M(4, 0), DIM, 4), dot(M(0, 3), DIM, 4), dot(P0, DIM, 4),
        txt(add(M(4, 0), [-8, 18]), "(4, 0)", DIM, 12, "end"), txt(add(M(0, 3), [-8, 4]), "(0, 3)", DIM, 12, "end"),
        txt(add(N, [6, -4]), "(A, B) = (3, 4)", ACC, 12.5, "start"), txt(add(D, [-4, 22]), "(B, −A) = (4, −3)", GLD, 12.5, "end"),
        txt(M(3.2, 2.6), "3x + 4y = 12", DIM, 12.5, "start"),
        cap(430, 280, "The line 3x + 4y = 12 in standard form. The coefficient vector (3, 4) is perpendicular to the line and (4, −3) runs along it, so the slope is −3/4; the intercepts (4, 0) and (0, 3) give the intercept form x/4 + y/3 = 1.")
      ]);
    })()
  };



  BODY["point-plane-distance"] = {
    // The unit cube; the plane x + y + z = 2 cuts off the front corner (1,1,1). The perpendicular
    // from (1,1,1) lands at (2/3, 2/3, 2/3), the centroid of the cut face; its length is 1/sqrt3.
    corner: (() => {
      const P = proj3([185, 178], 150), bx = box3(P, 1, 1, 1);
      const T = [P(1, 1, 0), P(1, 0, 1), P(0, 1, 1)], C = P(1, 1, 1), F = P(2 / 3, 2 / 3, 2 / 3);
      const d = Math.abs(3 - 2) / Math.sqrt(3), threeVoverA = 3 * (1 / 6) / (Math.sqrt(3) / 4 * 2);
      const bad = Math.abs(d - threeVoverA) > 1e-12;
      return wrap(430, 300, [
        ...bx.edges,
        poly(T, ACC, 1.8, ACCS),
        seg(C, F, GLD, 2.4), dot(C, DIM, 4.5), dot(F, GLD, 4),
        txt(add(C, [10, -6]), "(1, 1, 1)", DIM, 12.5, "start"),
        txt(add(F, [-8, 16]), "foot", GLD, 12, "end"),
        cap(430, 300, "The plane x + y + z = 2 cuts the corner (1, 1, 1) off a unit cube. The formula gives the distance |1 + 1 + 1 − 2|/√3 = 1/√3, and so does 3V/A: the cut-off tetrahedron has volume 1/6, and its face is an equilateral triangle of side √2, area √3/2." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };

  BODY["golden-ratio-pentagon"] = {
    // The 36-72-72 triangle with legs d and base s; bisecting a base angle cuts off a smaller
    // 36-72-72 triangle. d/s = s/(d - s) forces d/s = phi. Built with s = 150 px and checked.
    gnomon: (() => {
      const phi = (1 + Math.sqrt(5)) / 2, s = 150, d = s * phi;
      const B = [140, 262], C = [140 + s, 262];
      const A = [140 + s / 2, 262 - Math.sqrt(d * d - (s / 2) ** 2)];
      const D = add(A, mul(sub(C, A), (d - s) === 0 ? 0 : s / d));
      const L = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
      const bad = Math.abs(L(B, D) - s) > 1e-6 || Math.abs(L(A, D) - s) > 1e-6 || Math.abs(L(D, C) - (d - s)) > 1e-6;
      return wrap(430, 290, [
        poly([A, B, D], GLD, 1.4, GLDS), poly([B, C, D], ACC, 1.4, ACCS),
        poly([A, B, C], DIM, 2.2), seg(B, D, DIM, 1.8),
        angleArc(A, B, C, 30, DIM), angleArc(B, D, C, 26, ACC), angleArc(C, A, B, 22, ACC),
        txt(add(A, [0, 46]), "36°", DIM, 11.5), txt(add(C, [-30, -8]), "72°", ACC, 11.5, "end"),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"), txt(add(D, [10, 0]), "D", DIM, 13, "start"),
        txt(add(mid(A, B), [-12, -2]), "d", DIM, 14, "end"), txt(add(mid(B, C), [0, 20]), "s", ACC, 14),
        txt(add(mid(A, D), [10, -4]), "s", GLD, 13, "start"), txt(add(mid(D, C), [10, 4]), "d − s", ACC, 12.5, "start"), txt(add(mid(B, D), [8, 14]), "s", DIM, 13, "start"),
        cap(430, 290, "A 36-72-72 triangle with legs d and base s, as two diagonals and a side of a regular pentagon make. Bisecting the angle at B cuts off a smaller 36-72-72 triangle BCD, and the leftover triangle ABD is isosceles, so AD = BD = s. The similarity gives d/s = s/(d − s), which is φ² = φ + 1." + (bad ? " MISMATCH" : ""))
      ]);
    })()
  };




  // ---- figures added to cards rewritten before the figure guidance (pass A) ----
  BODY["similar-figures-ratios"] = {
    // A curved region on a grid, and the same region scaled by k = 2 with its grid: one cell
    // becomes a cell of side 2, which holds 4 original cells.
    grid: (() => {
      const parts = [];
      const blob = (c, s) => Array.from({ length: 120 }, (_, i) => {
        const t = 2 * Math.PI * i / 120, rr = s * (1 + 0.16 * Math.cos(3 * t) + 0.06 * Math.sin(2 * t));
        return [c[0] + rr * Math.cos(t), c[1] + rr * Math.sin(t)];
      });
      const panel = (c, s, g) => {
        const R = 5 * g;
        for (let i = -5; i <= 5; i++) parts.push(seg([c[0] + i * g, c[1] - R], [c[0] + i * g, c[1] + R], FNT, 0.6), seg([c[0] - R, c[1] + i * g], [c[0] + R, c[1] + i * g], FNT, 0.6));
        parts.push(poly(blob(c, s), ACC, 2, ACCS));
        const x = c[0] + g, y = c[1] - g;
        parts.push(poly([[x, y], [x + g, y], [x + g, y + g], [x, y + g]], GLD, 2, GLDS));
        return [x, y];
      };
      panel([98, 112], 36, 9);
      const [x2, y2] = panel([308, 112], 72, 18);
      parts.push(seg([x2 + 9, y2], [x2 + 9, y2 + 18], GLD, 1.1, "3 2"), seg([x2, y2 + 9], [x2 + 18, y2 + 9], GLD, 1.1, "3 2"));
      parts.push(txt([190, 116], "× 2", FNT, 15), txt([98, 188], "area A", ACC, 12.5), txt([308, 216], "area 4A", ACC, 12.5));
      parts.push(cap(430, 226, "Scaling a curved region by k = 2. The grid scales with it, so each small square (gold) becomes a square of side 2, which holds four of the original squares. The number of squares covering the region does not change, so its area is multiplied by 4 = k², curved edge and all."));
      return wrap(430, 226, parts);
    })(),

    // A line parallel to BC at AD : DB = 2 : 1 cuts off ADE with k = 2/3: area 4/9, trapezoid 5/9.
    cut: (() => {
      const A = [215, 34], B = [78, 236], C = [352, 236], k = 2 / 3;
      const D = lerp(A, B, k), E = lerp(A, C, k);
      const area = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
      const ratio = area(A, D, E) / area(A, B, C), ok = Math.abs(ratio - 4 / 9) < 1e-12;
      return wrap(430, 256, [
        poly([D, B, C, E], GLD, 1.4, GLDS), poly([A, D, E], ACC, 1.8, ACCS),
        poly([A, B, C], DIM, 2), seg(D, E, ACC, 2.2),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
        txt(add(D, [-10, 4]), "D", ACC, 13, "end"), txt(add(E, [10, 4]), "E", ACC, 13, "start"),
        txt(add(mid(A, D), [-12, 0]), "2", DIM, 13, "end"), txt(add(mid(D, B), [-12, 0]), "1", DIM, 13, "end"),
        txt(add(centroidOf(A, D, E), [0, 10]), "4/9", ACC, 14), txt([215, 212], "5/9", GLD, 14),
        cap(430, 256, "A line DE parallel to BC cuts off triangle ADE, similar to ABC with ratio k = AD/AB = 2/3. Its area is k² = 4/9 of the whole, so the trapezoid left over holds 1 − k² = 5/9." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["power-of-a-point"] = {
    // Two secants from P outside the circle. Angles ADC and ABC stand on arc AC, so PAD ~ PCB.
    similar: (() => {
      const O = [118, 138], r = 74, P = [318, 138];
      const line = phi => circleLineInts(O, r, P, add(P, [-Math.cos(rad(phi)), -Math.sin(rad(phi))]));
      const [A, B] = line(13), [C, D] = line(-15);
      const pw = dist(O, P) ** 2 - r * r, ok = Math.abs(dist(P, A) * dist(P, B) - pw) < 1e-6 && Math.abs(dist(P, C) * dist(P, D) - pw) < 1e-6;
      return wrap(430, 260, [
        poly([P, A, D], ACC, 1.6, ACCS), poly([P, C, B], GLD, 1.6, GLDS),
        circ(O, r, DIM, 1.8), seg(P, B, DIM, 1.8), seg(P, D, DIM, 1.8),
        angleArc(D, A, C, 24, GRN), angleArc(B, C, A, 24, GRN),
        dot(O, DIM, 3), dot(P, DIM, 4), ...[A, B, C, D].map(q => dot(q, DIM, 3.5)),
        txt(add(O, [0, 16]), "O", FNT, 12), txt(add(P, [12, 5]), "P", DIM, 13, "start"),
        txt(add(A, [4, -10]), "A", ACC, 13), txt(away(B, O, 14), "B", GLD, 13), txt(add(C, [4, 18]), "C", GLD, 13), txt(away(D, O, 14), "D", ACC, 13),
        cap(430, 260, "Two secants from P. The angles at B and D (green) stand on the same arc AC, so they are equal, and with the angle at P shared, triangle PAD (blue) is similar to triangle PCB (gold). Matching sides gives PA/PC = PD/PB, which is PA · PB = PC · PD." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["law-of-cosines-special-triangles"] = {
    // Equilateral triangle of side 8; X on BC with BX = 3 is 7 from A (64 + 9 - 24 = 49).
    cevian: (() => {
      const k = 26, B = [110, 236], C = [110 + 8 * k, 236], A = [110 + 4 * k, 236 - 4 * Math.sqrt(3) * k], X = [110 + 3 * k, 236];
      const ok = Math.abs(dist(A, X) - 7 * k) < 1e-9;
      return wrap(430, 262, [
        poly([A, B, X], ACC, 1.4, ACCS), poly([A, X, C], GLD, 1.4, GLDS),
        poly([A, B, C], DIM, 2), seg(A, X, DIM, 2),
        angleArc(B, C, A, 22, ACC), angleArc(C, A, B, 22, GLD),
        txt(add(B, [30, -8]), "60°", ACC, 11.5, "start"), txt(add(C, [-30, -8]), "60°", GLD, 11.5, "end"),
        txt(add(mid(B, X), [0, 18]), "3", ACC, 13), txt(add(mid(X, C), [0, 18]), "5", GLD, 13),
        txt(add(mid(A, B), [-12, 0]), "8", DIM, 13, "end"), txt(add(mid(A, C), [12, 0]), "8", DIM, 13, "start"),
        txt(add(mid(A, X), [-9, 6]), "7", DIM, 13, "end"),
        txt(add(A, [0, -10]), "A", DIM, 12.5), txt(add(B, [-10, 5]), "B", DIM, 12.5, "end"), txt(add(C, [10, 5]), "C", DIM, 12.5, "start"), txt(add(X, [0, 18]), "X", DIM, 12.5),
        cap(430, 262, "An equilateral triangle of side 8, and the point X on BC with BX = 3. By the law of cosines at B, AX² = 8² + 3² − 8 · 3 = 49, so AX = 7, and the cut splits the triangle into a 3-7-8 triangle and a 5-7-8 triangle, each with a 60° angle." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["tangent-circles"] = {
    // Radii R = 18 and r = 10 at five center distances: apart, external tangency, crossing,
    // internal tangency, nested. Tangent points are found on the line of centers.
    positions: (() => {
      const R = 21, r = 12, parts = [];
      const cases = [[40, "apart", "d > R + r"], [R + r, "tangent", "d = R + r"], [22, "crossing", "in between"], [R - r, "tangent", "d = R − r"], [4, "nested", "d < R − r"]];
      cases.forEach(([d, name, cond], i) => {
        const cx = 43 + i * 86, lo = Math.min(-R, d - r), hi = Math.max(R, d + r), off = cx - (lo + hi) / 2;
        const O1 = [off, 60], O2 = [off + d, 60], col = (d === R + r || d === R - r) ? GLD : ACC;
        parts.push(circ(O1, R, DIM, 1.6), circ(O2, r, col, 1.8), dot(O1, DIM, 2.2), dot(O2, col, 2.2));
        if (d === R + r || d === R - r) parts.push(dot([off + R, 60], GLD, 3.6));
        parts.push(txt([cx, 110], name, DIM, 11.5), txt([cx, 126], cond, FNT, 11));
      });
      parts.push(cap(430, 134, "Two circles of radii R and r, with the centers moving closer from left to right. Only the center distance d matters: the circles are apart while d > R + r, touch from outside at d = R + r, cross in two points in between, touch from inside at d = R − r, and are nested once d < R − r."));
      return wrap(430, 134, parts);
    })()
  };


  BODY["trig-area"] = {
    // Acute case: the altitude from A is the side opposite C in the right triangle AFC.
    height: (() => {
      const B = [70, 222], C = [340, 222], A = [250, 58], F = foot(A, B, C);
      const b = dist(A, C), sinC = (A[1] - F[1] === 0) ? 0 : dist(A, F) / b, ok = Math.abs(dist(A, F) - b * Math.sin(Math.acos(((B[0] - C[0]) * (A[0] - C[0]) + (B[1] - C[1]) * (A[1] - C[1])) / (dist(B, C) * b)))) < 1e-9;
      return wrap(430, 250, [
        poly([A, F, C], GLD, 1, GLDS), poly([A, B, C], DIM, 2),
        seg(A, F, ACC, 2, "5 4"), rightAngle(F, C, A, 11),
        angleArc(C, A, B, 26, GLD),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
        txt(add(mid(A, C), [12, -2]), "b", DIM, 14, "start"), txt(add(mid(B, C), [0, 20]), "a", DIM, 14),
        txt(add(mid(A, F), [-10, 4]), "h = b sin C", ACC, 13, "end"), txt(add(C, [-36, -9]), "C", GLD, 12.5),
        cap(430, 250, "Drop the altitude from A. In the shaded right triangle it is the side opposite angle C, with hypotenuse b, so h = b sin C, and the area is ½ · a · h = ½ab sin C." + (ok ? "" : " MISMATCH"))
      ]);
    })(),

    // Obtuse at C: the altitude from A lands on BC extended, and the right triangle holds 180 - C.
    obtuse: (() => {
      const B = [50, 222], C = [226, 222], A = [336, 70], F = [A[0], C[1]];
      const angC = Math.acos(((B[0] - C[0]) * (A[0] - C[0]) + (B[1] - C[1]) * (A[1] - C[1])) / (dist(B, C) * dist(A, C)));
      const ok = angC > Math.PI / 2 && Math.abs(dist(A, F) - dist(A, C) * Math.sin(Math.PI - angC)) < 1e-9;
      return wrap(430, 250, [
        poly([A, F, C], GLD, 1, GLDS), poly([A, B, C], DIM, 2),
        seg(C, F, FNT, 1.4, "4 3"), seg(A, F, ACC, 2, "5 4"), rightAngle(F, C, A, 11),
        angleArc(C, A, B, 20, DIM), angleArc(C, F, A, 34, GLD),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [0, 20]), "C", DIM, 13),
        txt(add(mid(A, C), [-10, -6]), "b", DIM, 14, "end"), txt(add(mid(B, C), [0, 20]), "a", DIM, 14),
        txt(add(mid(A, F), [10, 4]), "h", ACC, 14, "start"),
        txt(add(C, [-2, -26]), "C", DIM, 12), txt(add(C, [46, -12]), "180° − C", GLD, 12, "start"),
        cap(430, 250, "When C is obtuse, the altitude from A lands on BC extended, and the shaded right triangle holds the angle 180° − C instead. The height is b sin(180° − C), which is the same number as b sin C, so the formula does not change." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["tangent-facts"] = {
    // Tangent at T (bottom of the circle) and chord TC; the tangent-chord angle equals the
    // inscribed angle TXC from the far arc, both half of arc TC (110 degrees here, so 55).
    chord: (() => {
      const O = [180, 128], r = 86, T = onC(O, r, 90), C = onC(O, r, -20), X = onC(O, r, 205);
      const ang = (P, Q, R) => Math.acos(((Q[0] - P[0]) * (R[0] - P[0]) + (Q[1] - P[1]) * (R[1] - P[1])) / (dist(P, Q) * dist(P, R))) * 180 / Math.PI;
      const tc = ang(T, add(T, [1, 0]), C), ins = ang(X, T, C), ok = Math.abs(tc - 55) < 1e-9 && Math.abs(ins - 55) < 1e-9;
      const arcPts = Array.from({ length: 41 }, (_, i) => onC(O, r, 90 - 110 * i / 40));
      return wrap(430, 250, [
        circ(O, r, DIM, 1.6), pline(arcPts, GLD, 3.2),
        seg([40, T[1]], [340, T[1]], DIM, 1.8), seg(T, C, ACC, 2), seg(X, T, FNT, 1.6), seg(X, C, FNT, 1.6),
        angleArc(T, add(T, [1, 0]), C, 30, ACC), angleArc(X, T, C, 30, ACC),
        dot(T, DIM, 3.5), dot(C, DIM, 3.5), dot(X, DIM, 3.5), dot(O, FNT, 2.5),
        txt(add(T, [0, 18]), "T", DIM, 13), txt(away(C, O, 14), "C", DIM, 13), txt(away(X, O, 14), "X", DIM, 13),
        txt(add(T, [44, -8]), "55°", ACC, 12, "start"), txt(add(X, [40, 2]), "55°", ACC, 12, "start"), txt(away(onC(O, r, 35), O, 16), "110°", GLD, 12),
        cap(430, 250, "The angle between the tangent at T and the chord TC equals the inscribed angle TXC from any point X on the far side of the circle: both are half of the arc TC (gold), here 110° ÷ 2 = 55°." + (ok ? "" : " MISMATCH"))
      ]);
    })(),


  };

  BODY["angle-bisector-theorem"] = {
    // AB = 10, AC = 17, BC = 21 (A = (6, 8)): the bisector foot D has BD : DC = 10 : 17, and the
    // altitude from A (foot H) is the shared height of ABD and ACD.
    areas: (() => {
      const k = 17, P = (x, y) => [36 + x * k, 236 - y * k];
      const B = P(0, 0), C = P(21, 0), A = P(6, 8), D = lerp(B, C, 10 / 27), H = foot(A, B, C);
      const ok = Math.abs(dist(B, D) / dist(D, C) - dist(A, B) / dist(A, C)) < 1e-9 && Math.abs(dist(A, B) / k - 10) < 1e-9 && Math.abs(dist(A, C) / k - 17) < 1e-9;
      return wrap(430, 262, [
        poly([A, B, D], ACC, 1.2, ACCS), poly([A, D, C], GLD, 1.2, GLDS),
        poly([A, B, C], DIM, 2), seg(A, D, GRN, 2.2), seg(A, H, DIM, 1.4, "5 4"), rightAngle(H, B, A, 9),
        angleArc(A, B, D, 30, GRN), angleArc(A, D, C, 36, GRN),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
        txt(add(D, [4, 18]), "D", GRN, 13), txt(add(H, [-4, 18]), "H", FNT, 12),
        txt(add(mid(A, B), [-10, 0]), "c", ACC, 14, "end"), txt(add(mid(A, C), [8, -8]), "b", GLD, 14, "start"),
        txt(add(mid(A, H), [-7, 4]), "h", DIM, 13, "end"),
        cap(430, 262, "Triangles ABD (blue) and ACD (gold) share the height h from A, so their areas are in the ratio BD : DC. They also share the side AD and have equal angles A/2 at A, so by the sine area formula their areas are in the ratio AB : AC. The two ratios must agree." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // The proof with no trigonometry. B = (0,0), A = (2,6), C = (11,0) in units. B' is B reflected
    // across AD, so it lies on AC with AB' = AB; M, the midpoint of BB', lies on AD. The parallel to
    // BC through B' meets AD at E, and the half-turn about M carries D to E, so B'E = BD.
    reflect: (() => {
      const k = 32, P = (x, y) => [40 + x * k, 230 - y * k];
      const B = P(0, 0), C = P(11, 0), A = P(2, 6);
      const c = dist(A, B), b = dist(A, C), D = lerp(B, C, c / (b + c));
      const Bp = lerp(A, C, c / b), M = mid(B, Bp);
      const E = lineInt(Bp, add(Bp, sub(C, B)), A, D);
      const onAD = p => Math.abs((D[0] - A[0]) * (p[1] - A[1]) - (D[1] - A[1]) * (p[0] - A[0])) < 1e-6;
      const perpAD = Math.abs((Bp[0] - B[0]) * (D[0] - A[0]) + (Bp[1] - B[1]) * (D[1] - A[1])) < 1e-6;
      const ok = onAD(M) && onAD(E) && perpAD && Math.abs(dist(A, Bp) - c) < 1e-9 && Math.abs(dist(Bp, E) - dist(B, D)) < 1e-9 &&
        Math.abs(dist(M, E) - dist(M, D)) < 1e-9 && Math.abs(dist(Bp, E) / dist(D, C) - c / b) < 1e-9;
      // n short strokes across the middle of UV: equal counts mark equal lengths
      const ticks = (U, V, n, col) => {
        const u = norm(sub(V, U)), w = mul(perp(u), 5.5), m = mid(U, V), out = [];
        for (let i = 0; i < n; i++) { const c = add(m, mul(u, (i - (n - 1) / 2) * 4.5)); out.push(seg(add(c, w), sub(c, w), col, 1.6)); }
        return out.join("");
      };
      return wrap(430, 262, [
        poly([M, B, D], GLD, 1, GLDS), poly([M, Bp, E], GLD, 1, GLDS),
        poly([A, B, C], DIM, 2), seg(A, D, GRN, 2.2),
        seg(B, Bp, DIM, 1.5, "5 4"), rightAngle(M, A, Bp, 9, DIM),
        seg(B, D, GLD, 3), seg(Bp, E, GLD, 3),
        ticks(A, B, 1, ACC), ticks(A, Bp, 1, ACC), ticks(B, M, 2, DIM), ticks(M, Bp, 2, DIM), ticks(B, D, 3, GLD), ticks(Bp, E, 3, GLD),
        angleArc(A, B, D, 28, GRN), angleArc(A, D, C, 34, GRN),
        dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(C, DIM, 3.5), dot(D, GRN, 4), dot(Bp, ACC, 4.5), dot(M, DIM, 3.5), dot(E, GRN, 4),
        txt(add(A, [0, -11]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
        txt(add(D, [0, 19]), "D", GRN, 13), txt(add(Bp, [11, -3]), "B′", ACC, 13, "start"), txt(add(E, [-10, 3]), "E", GRN, 13, "end"),
        gapLabel(M, [A, D, B, Bp], "M", DIM, 12.5, 15),
        cap(430, 262, "Reflect B across the bisector to B′, which lands on AC with AB′ = AB (one tick). The midpoint M of BB′ lies on AD, and the half-turn about M swaps B and B′, keeps line AD and turns BC into the parallel through B′, so it carries D to E: the gold triangles are congruent, with BM = MB′ (two ticks) and B′E = BD (three ticks). Since B′E is parallel to DC, B′E : DC = AB′ : AC = AB : AC." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };


  BODY["special-right-triangles"] = {
    // A unit square cut along its diagonal: each half is 45-45-90 with hypotenuse sqrt 2.
    square: (() => {
      const s = 130, A = [150, 36], B = [150, 36 + s], C = [150 + s, 36 + s], D = [150 + s, 36];
      const ok = Math.abs(dist(A, C) / s - Math.SQRT2) < 1e-12;
      return wrap(430, 196, [
        poly([A, B, C], ACC, 1.2, ACCS), poly([A, B, C, D], DIM, 2), seg(A, C, ACC, 2.2), rightAngle(B, A, C, 11),
        angleArc(C, A, B, 26, GLD), angleArc(A, B, C, 26, GLD),
        txt(add(A, [16, 38]), "45°", GLD, 11.5, "start"), txt(add(C, [-34, -8]), "45°", GLD, 11.5, "end"),
        txt(add(mid(A, B), [-10, 5]), "1", DIM, 14, "end"), txt(add(mid(B, C), [0, 20]), "1", DIM, 14),
        txt(add(mid(A, C), [14, -6]), "√2", ACC, 14, "start"),
        cap(430, 196, "Cutting a square of side 1 along a diagonal gives two 45-45-90 triangles. The legs are sides of the square, 1 and 1, and the hypotenuse is the diagonal, √(1² + 1²) = √2." + (ok ? "" : " MISMATCH"))
      ]);
    })(),

    // An equilateral triangle of side 2 cut along an altitude: each half is 30-60-90, 1 : sqrt 3 : 2.
    equilateral: (() => {
      const k = 80, B = [135, 176], C = [135 + 2 * k, 176], A = [135 + k, 176 - Math.sqrt(3) * k], M = [135 + k, 176];
      const ok = Math.abs(dist(A, M) / k - Math.sqrt(3)) < 1e-12 && Math.abs(dist(A, B) / k - 2) < 1e-12;
      return wrap(430, 206, [
        poly([A, B, M], ACC, 1.2, ACCS), poly([A, B, C], DIM, 2), seg(A, M, ACC, 2.2), rightAngle(M, B, A, 10),
        angleArc(B, M, A, 24, GLD), angleArc(A, B, M, 30, GLD),
        txt(add(B, [28, -8]), "60°", GLD, 11.5, "start"), txt(add(A, [-12, 52]), "30°", GLD, 11),
        txt(add(mid(A, B), [-12, 0]), "2", DIM, 14, "end"), txt(add(mid(B, M), [0, 20]), "1", DIM, 14),
        txt(add(mid(A, M), [9, 4]), "√3", ACC, 14, "start"), txt(add(mid(M, C), [0, 20]), "1", FNT, 13),
        cap(430, 206, "Cutting an equilateral triangle of side 2 along an altitude gives two 30-60-90 triangles. The hypotenuse is a side, 2, the short leg is half the base, 1, and the altitude is √(2² − 1²) = √3." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["triangle-inequality"] = {
    // a = BC = 5 fixed, b = CA = 3 swinging around C: c = BA runs from 2 (folded) to 8 (straight).
    range: (() => {
      const k = 24, B = [60, 118], C = [60 + 5 * k, 118], b = 3 * k;
      const Anear = [C[0] - b, C[1]], Afar = [C[0] + b, C[1]], A = onC(C, b, -118);
      const ok = Math.abs(dist(B, Anear) / k - 2) < 1e-12 && Math.abs(dist(B, Afar) / k - 8) < 1e-12 && dist(B, A) / k > 2 && dist(B, A) / k < 8;
      return wrap(430, 250, [
        circ(C, b, FNT, 1.3, "none", "4 4"),
        seg(B, C, DIM, 2.2), seg(C, A, DIM, 2), seg(B, A, ACC, 2.2),
        dot(B, DIM, 4), dot(C, DIM, 4), dot(A, ACC, 4), dot(Anear, GLD, 4), dot(Afar, GRN, 4),
        txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [6, 20]), "C", DIM, 13), txt(add(A, [0, -10]), "A", ACC, 13),
        txt(add(mid(C, A), [10, 0]), "b = 3", DIM, 12, "start"), txt(add(mid(B, A), [-8, -8]), "c", ACC, 14, "end"),
        txt([B[0] + 88, 140], "a = 5", DIM, 12), seg(C, Afar, GRN, 1.2, "3 3"),
        seg([B[0], 206], [Anear[0], 206], GLD, 4), seg([B[0], 232], [Afar[0], 232], GRN, 4),
        txt([Anear[0] + 10, 210], "c = 2: A folded back onto BC", GLD, 12, "start"),
        txt([Afar[0] + 10, 236], "c = 8", GRN, 12, "start"),
        cap(430, 250, "Keep BC = 5 and CA = 3, and swing A around C. The third side c = BA is shortest when A folds back onto BC, c = 5 − 3 = 2 (gold), and longest when A lines up beyond C, c = 5 + 3 = 8 (green). Every position in between is a real triangle, so 2 < c < 8." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["prism-pyramid-volumes"] = {
    // A cube split into three congruent square pyramids with apex at the hidden corner O; their
    // bases are the three faces that do not touch O.
    cube: (() => {
      const P = proj3([176, 182], 142), bx = box3(P, 1, 1, 1), O = P(0, 0, 0);
      const fx = [P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)], fy = [P(0, 1, 0), P(1, 1, 0), P(1, 1, 1), P(0, 1, 1)], fz = [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)];
      return wrap(430, 300, [
        poly(fx, ACC, 1, ACCS), poly(fy, GLD, 1, GLDS), poly(fz, GRN, 1, "rgba(40,167,90,0.12)"),
        ...bx.edges,
        ...[P(1, 1, 0), P(1, 0, 1), P(0, 1, 1), P(1, 1, 1)].map(q => seg(O, q, DIM, 1.3, "4 3")),
        dot(O, DIM, 4), txt(add(O, [-8, -8]), "O", DIM, 13, "end"),
        txt(add(mid(bx.pts[1], bx.pts[2]), [4, 20]), "s", DIM, 13),
        cap(430, 300, "A cube splits into three congruent square pyramids that share the hidden corner O as their apex. Their bases are the three faces that do not touch O (colored), and the dashed lines are the pyramids' edges inside. Each has base s² and height s, and the three fill the cube, so each has volume s³/3 = ⅓Bh.")
      ]);
    })()
  };



  BODY["angle-chasing"] = {
    // The triangle sum: the parallel to BC through A makes alternate angles equal to B and C.
    sum: (() => {
      const B = [86, 222], C = [344, 222], A = [168, 70], L = [34, 70], R = [400, 70];
      const ang = (P, Q, S) => Math.acos(((Q[0] - P[0]) * (S[0] - P[0]) + (Q[1] - P[1]) * (S[1] - P[1])) / (dist(P, Q) * dist(P, S)));
      const ok = Math.abs(ang(A, L, B) - ang(B, C, A)) < 1e-12 && Math.abs(ang(A, C, R) - ang(C, A, B)) < 1e-12;
      return wrap(430, 250, [
        seg(L, R, FNT, 1.6), poly([A, B, C], DIM, 2),
        angleArc(B, C, A, 28, ACC), angleArc(A, L, B, 28, ACC),
        angleArc(C, A, B, 28, GLD), angleArc(A, C, R, 28, GLD),
        angleArc(A, B, C, 20, GRN),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
        txt(add(B, [40, -10]), "B", ACC, 12, "start"), txt(add(A, [-40, 18]), "B", ACC, 12, "end"),
        txt(add(C, [-40, -8]), "C", GLD, 12, "end"), txt(add(A, [40, 16]), "C", GLD, 12, "start"),
        txt(add(A, [2, 34]), "A", GRN, 12),
        txt([392, 62], "parallel to BC", FNT, 11.5, "end"),
        cap(430, 250, "Through A, draw the line parallel to BC. Alternate angles make the angle on its left equal to ∠B and the angle on its right equal to ∠C, and with ∠A between them they fill a straight line, so ∠A + ∠B + ∠C = 180°." + (ok ? "" : " MISMATCH"))
      ]);
    })(),


  };

  BODY["cross-section-method"] = {
    // The example's slice: sphere radius 11, tube radius 3 with its center 6 from the axis. The tube
    // center T is 8 from O, the touch point K is 11 from O on the same ray, so K is 33/4 from the axis.
    scale: (() => {
      const k = 10, O = [180, 132], R = 11, rt = 3, w = 6, OT = R - rt, h = Math.sqrt(OT * OT - w * w);
      const T = [O[0] + w * k, O[1] + h * k], Tl = [O[0] - w * k, O[1] + h * k], K = lerp(O, T, R / OT);
      const Ta = [O[0], T[1]], Ka = [O[0], K[1]], ok = Math.abs((K[0] - O[0]) / k - 33 / 4) < 1e-12;
      return wrap(430, 258, [
        seg([O[0], 2], [O[0], 254], FNT, 1.2, "6 4"), circ(O, R * k, DIM, 1.8),
        circ(T, rt * k, ACC, 1.8), circ(Tl, rt * k, ACC, 1.8),
        poly([O, Ka, K], GLD, 1, GLDS), seg(O, K, GLD, 2),
        seg(Ta, T, ACC, 1.6, "4 3"), seg(Ka, K, GLD, 1.6, "4 3"),
        dot(O, DIM, 3.5), dot(T, ACC, 3.5), dot(K, GLD, 4),
        txt(add(O, [-8, -6]), "O", DIM, 13, "end"), txt(add(T, [8, -8]), "T", ACC, 13, "start"), txt(add(K, [8, 10]), "K", GLD, 13, "start"),
        txt(add(lerp(Ta, T, 0.3), [0, -6]), "6", ACC, 12.5), txt(add(mid(Ka, K), [0, 16]), "33/4", GLD, 12.5),
        txt(add(mid(O, T), [-12, 0]), "8", DIM, 12.5, "end"),
        txt([O[0] + 6, 12], "axis", FNT, 11.5, "start"),
        cap(430, 258, "The example in the axial slice: a sphere of radius 11, and a torus whose tube circles have radius 3 with centers 6 from the axis. The tube touches the sphere at K, on the ray from O through the tube center T, with OT = 11 − 3 = 8 and OK = 11. The right triangles along the axis are similar, so K sits 6 · 11/8 = 33/4 from the axis: the radius of the circle of tangency." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };


  BODY["cyclic-opposite-angles"] = {
    // A at 195, B at 265, C at 10, D at 125 degrees: arc BCD = 220 so A = 110; arc DAB = 140 so C = 70.
    arcs: (() => {
      const O = [215, 126], r = 100, A = onC(O, r, 195), B = onC(O, r, 265), C = onC(O, r, 10), D = onC(O, r, 125);
      const ang = (P, Q, S) => Math.acos(((Q[0] - P[0]) * (S[0] - P[0]) + (Q[1] - P[1]) * (S[1] - P[1])) / (dist(P, Q) * dist(P, S))) * 180 / Math.PI;
      const arc = (a0, a1) => Array.from({ length: 49 }, (_, i) => onC(O, r, a0 + (a1 - a0) * i / 48));
      const ok = Math.abs(ang(A, B, D) - 110) < 1e-9 && Math.abs(ang(C, D, B) - 70) < 1e-9;
      return wrap(430, 256, [
        pline(arc(265, 485), ACC, 3.4), pline(arc(125, 265), GLD, 3.4),
        poly([A, B, C, D], DIM, 2),
        angleArc(A, B, D, 26, ACC), angleArc(C, D, B, 26, GLD),
        ...[A, B, C, D].map(p => dot(p, DIM, 3.5)),
        txt(away(A, O, 15), "A", DIM, 13), txt(away(B, O, 15), "B", DIM, 13), txt(away(C, O, 15), "C", DIM, 13), txt(away(D, O, 15), "D", DIM, 13),
        txt(add(A, [36, 6]), "110°", ACC, 12, "start"), txt(add(C, [-34, 0]), "70°", GLD, 12, "end"),
        txt(away(onC(O, r, 430), O, 20), "220°", ACC, 12.5), txt(away(onC(O, r, 150), O, 22), "140°", GLD, 12.5),
        cap(430, 256, "∠A stands on the blue arc BCD and ∠C on the gold arc DAB. Each angle is half its arc, and the two arcs make up the whole circle, so here 110° + 70° = ½ · (220° + 140°) = 180°." + (ok ? "" : " MISMATCH"))
      ]);
    })(),

    // The converse: D inside the circle through A, B, C on the far side of AC from B; ray AD meets the
    // circle again at D'. Angle AD'C = 180 - B, and angle ADC, exterior to triangle DD'C, is larger.
    converse: (() => {
      const O = [215, 126], r = 100, A = onC(O, r, 195), B = onC(O, r, 265), C = onC(O, r, 10), Dp = onC(O, r, 125), D = lerp(A, Dp, 0.5);
      const ang = (P, Q, S) => Math.acos(((Q[0] - P[0]) * (S[0] - P[0]) + (Q[1] - P[1]) * (S[1] - P[1])) / (dist(P, Q) * dist(P, S))) * 180 / Math.PI;
      const ok = dist(O, D) < r && Math.abs(ang(Dp, A, C) + ang(B, A, C) - 180) < 1e-9 && ang(D, A, C) > ang(Dp, A, C) + 1;
      return wrap(430, 256, [
        circ(O, r, FNT, 1.4),
        poly([D, Dp, C], GLD, 1, GLDS),
        seg(A, B, DIM, 1.8), seg(B, C, DIM, 1.8), seg(C, D, DIM, 1.8), seg(A, Dp, DIM, 1.8), seg(C, Dp, GLD, 1.6, "5 4"),
        angleArc(D, A, C, 22, ACC), angleArc(Dp, A, C, 22, GLD),
        ...[A, B, C].map(p => dot(p, DIM, 3.5)), dot(D, ACC, 3.8), dot(Dp, GLD, 3.8),
        txt(away(A, O, 15), "A", DIM, 13), txt(away(B, O, 15), "B", DIM, 13), txt(away(C, O, 15), "C", DIM, 13),
        txt(add(D, [-12, -4]), "D", ACC, 13, "end"), txt(away(Dp, O, 15), "D′", GLD, 13),
        cap(430, 256, "The converse. If D is inside the circle through A, B and C, the line AD meets the circle again at D′, and ∠AD′C (gold) = 180° − ∠B. But ∠ADC (blue) is an exterior angle of the shaded triangle DD′C, so it is larger. The two agree only when D is on the circle." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };




  BODY["quadrilateral-diagonal-area"] = {
    // Diagonals AC and BD cross at P with pieces a, b, c, d; the four triangles around P have areas
    // (1/2)(ab, bc, cd, da) sin(theta), which add to (1/2)(a + c)(b + d) sin(theta).
    four: (() => {
      const P = [212, 132], th = rad(62), u = [Math.cos(th), -Math.sin(th)], v = [1, 0];
      const a = 118, c = 92, b = 118, d = 100;
      const A = sub(P, mul(v, a)), C = add(P, mul(v, c)), B = sub(P, mul(u, b)), D = add(P, mul(u, d));
      const tri = (X, Y, Z) => Math.abs((Y[0] - X[0]) * (Z[1] - X[1]) - (Z[0] - X[0]) * (Y[1] - X[1])) / 2;
      const total = tri(A, B, C) + tri(A, C, D), formula = 0.5 * (a + c) * (b + d) * Math.sin(th);
      const ok = Math.abs(total - formula) < 1e-6;
      return wrap(430, 262, [
        poly([A, B, P], ACC, 1, ACCS), poly([B, C, P], GLD, 1, GLDS), poly([C, D, P], ACC, 1, ACCS), poly([D, A, P], GLD, 1, GLDS),
        poly([A, B, C, D], DIM, 2), seg(A, C, DIM, 1.8), seg(B, D, DIM, 1.8),
        angleArc(P, C, D, 22, GRN), txt(add(P, [34, -12]), "θ", GRN, 13), dot(P, DIM, 3.2), txt(add(P, [-4, -10]), "P", DIM, 12.5, "end"),
        txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 4]), "C", DIM, 13, "start"), txt(add(D, [8, -6]), "D", DIM, 13, "start"),
        txt(add(mid(A, P), [0, 16]), "a", DIM, 13), txt(add(mid(P, C), [4, 16]), "c", DIM, 13),
        txt(add(mid(B, P), [-10, 0]), "b", DIM, 13, "end"), txt(add(mid(P, D), [10, 4]), "d", DIM, 13, "start"),
        cap(430, 262, "The diagonals cut the quadrilateral into four triangles at P. Each has two sides along the diagonals with the angle θ or 180° − θ between them, and those have the same sine, so the area is ½ sin θ (ab + bc + cd + da) = ½ (a + c)(b + d) sin θ = ½ d₁d₂ sin θ." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["orthocenter-properties"] = {
    // Acute triangle ABC with circumcenter O and orthocenter H. A' = reflection of H over the midpoint M
    // of BC; BHCA' is a parallelogram, A' is the antipode of A, and AH = 2 OM.
    parallelogram: (() => {
      const A = [168, 44], B = [96, 222], C = [338, 222];
      const O = circumcenterOf(A, B, C), H = orthocenterOf(A, B, C), M = mid(B, C), Ap = sub(mul(M, 2), H), R = dist(O, A);
      const ok = Math.abs(dist(O, Ap) - R) < 1e-6 && Math.abs(dist(A, Ap) - 2 * R) < 1e-6 && Math.abs(dist(A, H) - 2 * dist(O, M)) < 1e-6;
      return wrap(430, 318, [
        circ(O, R, FNT, 1.4),
        poly([B, H, C, Ap], GLD, 1.2, GLDS),
        poly([A, B, C], DIM, 2),
        seg(A, Ap, ACC, 1.4, "5 4"), seg(H, Ap, GLD, 1.4), seg(A, H, ACC, 2.2), seg(O, M, ACC, 2.2),
        ...[A, B, C].map(p => dot(p, DIM, 3.5)), dot(H, GLD, 4), dot(Ap, GLD, 4), dot(O, ACC, 3.8), dot(M, DIM, 3.2),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 4]), "B", DIM, 13, "end"), txt(add(C, [10, 4]), "C", DIM, 13, "start"),
        txt(add(H, [-10, -4]), "H", GLD, 13, "end"), txt(add(Ap, [10, 6]), "A′", GLD, 13, "start"), txt(add(O, [10, -4]), "O", ACC, 13, "start"), txt(add(M, [4, 18]), "M", DIM, 12.5),
        cap(430, 318, "Reflecting H over the midpoint M of BC gives A′. The gold quadrilateral BHCA′ is a parallelogram, which makes the angles at B and C in triangles ABA′ and ACA′ right, so A′ is on the circumcircle, opposite A. In triangle AHA′, O and M are midpoints, so AH (blue) is twice OM (blue)." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["isosceles-tetrahedron"] = {
    // The example: a 2 x 3 x 4 box (p, q, r) with the tetrahedron on alternate corners; its opposite
    // edges are sqrt 13, 5 and sqrt 20, and removing four corner pyramids of pqr/6 leaves pqr/3 = 8.
    corners: (() => {
      const P = proj3([150, 186], 34), bx = box3(P, 2, 3, 4);
      const T = [P(2, 0, 0), P(0, 3, 0), P(0, 0, 4), P(2, 3, 4)], K = P(0, 3, 4);
      const p = 2, q = 3, r = 4, V = p * q * r - 4 * p * q * r / 6;
      const e = (x, y) => Math.sqrt(x * x + y * y), ok = V === 8 && Math.abs(e(p, q) ** 2 - 13) < 1e-9 && Math.abs(e(q, r) - 5) < 1e-9 && Math.abs(e(p, r) ** 2 - 20) < 1e-9;
      return wrap(430, 262, [
        ...bx.edges,
        poly([K, T[2], T[3]], GLD, 1.2, GLDS), poly([K, T[1], T[3]], GLD, 1.2, GLDS),
        seg(T[0], T[1], ACC, 1.8, "5 4"), seg(T[0], T[2], ACC, 1.8, "5 4"), seg(T[1], T[2], ACC, 1.8, "5 4"),
        seg(T[0], T[3], ACC, 2.4), seg(T[1], T[3], ACC, 2.4), seg(T[2], T[3], ACC, 2.4),
        ...T.map(t => dot(t, ACC, 3.8)),
        txt(add(mid(bx.pts[3], bx.pts[2]), [14, 14]), "p = 2", DIM, 12, "start"), txt(add(mid(bx.pts[1], bx.pts[2]), [-6, 20]), "q = 3", DIM, 12), txt(add(mid(bx.pts[2], bx.pts[6]), [-12, 4]), "r = 4", DIM, 12, "end"),
        cap(430, 262, "The example's tetrahedron on alternate corners of a 2 × 3 × 4 box, its edges the face diagonals √13, 5 and √20, each appearing twice on opposite faces. The rest of the box is four corner pyramids like the gold one, each ⅙ · 2 · 3 · 4 = 4, so the volume is 24 − 16 = 8 = pqr/3." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };


  // ---- new cards: median doubling, drawing a parallel line, equal angles in a cyclic quadrilateral ----
  DIAGRAMS["median-doubling"] = [(() => {
    const A = [175, 34], B = [92, 162], C = [318, 162], M = mid(B, C), Ap = sub(mul(M, 2), A);
    const ok = Math.abs(dist(B, Ap) - dist(A, C)) < 1e-9 && Math.abs(dist(C, Ap) - dist(A, B)) < 1e-9;
    return wrap(430, 318, [
      poly([A, B, Ap], ACC, 1, ACCS),
      poly([A, B, C], DIM, 2), seg(B, Ap, ACC, 1.8, "6 4"), seg(C, Ap, DIM, 1.6, "6 4"),
      seg(A, M, GLD, 2.2), seg(M, Ap, GLD, 2.2, "6 4"),
      ...[A, B, C, Ap].map(p => dot(p, DIM, 3.5)), dot(M, GLD, 3.5),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 4]), "B", DIM, 13, "end"), txt(add(C, [10, 4]), "C", DIM, 13, "start"),
      txt(add(Ap, [0, 20]), "A′", ACC, 13), txt(add(M, [10, -6]), "M", GLD, 13, "start"),
      txt(add(mid(A, B), [-10, 0]), "c", ACC, 14, "end"), txt(add(mid(A, C), [10, -4]), "b", DIM, 14, "start"),
      txt(add(mid(B, Ap), [-10, 6]), "b", ACC, 14, "end"), txt(add(mid(C, Ap), [10, 6]), "c", DIM, 14, "start"),
      txt(add(mid(A, M), [-9, 4]), "m", GLD, 13, "end"), txt(add(mid(M, Ap), [-9, 4]), "m", GLD, 13, "end"),
      cap(430, 318, "extend the median AM past M by its own length to A′: the diagonals of ABA′C bisect each other, so it is a parallelogram, and triangle ABA′ (blue) has sides c, b and 2m" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["median-doubling"] = {
    // AM perpendicular to AB and 30 degrees from AC. Doubling gives A' with a right angle at A' in
    // triangle ACA' and 30 degrees at A, so CA' = AC/2, and CA' = AB. Built with m = 105 px.
    chase: (() => {
      const m = 105, t = 2 * m / Math.sqrt(3), A = [64, 150], M = [A[0] + m, 150], Ap = [A[0] + 2 * m, 150];
      const B = [A[0], 150 + t], C = sub(mul(M, 2), B);
      const ang = (P, Q, S) => Math.acos(((Q[0] - P[0]) * (S[0] - P[0]) + (Q[1] - P[1]) * (S[1] - P[1])) / (dist(P, Q) * dist(P, S))) * 180 / Math.PI;
      const ok = Math.abs(ang(A, M, C) - 30) < 1e-9 && Math.abs(ang(Ap, C, A) - 90) < 1e-9 && Math.abs(dist(A, C) - 2 * dist(A, B)) < 1e-9;
      return wrap(430, 300, [
        poly([A, C, Ap], GLD, 1, GLDS),
        poly([A, B, C], DIM, 2), seg(C, Ap, GLD, 1.8, "6 4"), seg(B, Ap, FNT, 1.2, "6 4"),
        seg(A, M, ACC, 2.2), seg(M, Ap, ACC, 2.2, "6 4"),
        rightAngle(A, B, M, 11, ACC), rightAngle(Ap, C, A, 11, GLD), angleArc(A, M, C, 44, GLD),
        txt(add(A, [50, -10]), "30°", GLD, 12, "start"),
        ...[A, B, C, Ap].map(p => dot(p, DIM, 3.5)), dot(M, ACC, 3.5),
        txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(B, [-10, 4]), "B", DIM, 13, "end"), txt(add(C, [10, 0]), "C", DIM, 13, "start"),
        txt(add(Ap, [12, 5]), "A′", GLD, 13, "start"), txt(add(M, [0, 18]), "M", ACC, 13),
        txt(add(mid(A, B), [-10, 4]), "c", DIM, 14, "end"), txt(add(mid(C, Ap), [12, 4]), "c", GLD, 14, "start"),
        cap(430, 300, "The median AM is perpendicular to AB and makes 30° with AC. Doubling it to A′, alternate angles put a right angle at A′ in triangle ACA′ (gold), whose angle at A is 30°. So CA′ = ½ AC, and since CA′ = AB, the side AC is twice AB." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  DIAGRAMS["parallel-line-similarity"] = [(() => {
    // Angle bisector theorem by a parallel line: through C, parallel to AD, meeting BA extended at E.
    const B = [40, 270], C = [300, 270], A = [200, 150];
    const c = dist(A, B), b = dist(A, C), D = lerp(B, C, c / (b + c)), E = add(A, mul(norm(sub(A, B)), b));
    const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
    const ok = Math.abs(cross(sub(D, A), sub(C, E))) < 1e-6 && Math.abs(dist(A, E) - dist(A, C)) < 1e-9;
    return wrap(430, 300, [
      poly([A, C, E], GLD, 1, GLDS),
      poly([A, B, C], DIM, 2), seg(A, D, ACC, 2.2), seg(C, E, GLD, 2.2), seg(A, E, DIM, 1.6, "6 4"),
      angleArc(A, B, D, 24, ACC), angleArc(A, D, C, 30, ACC), angleArc(E, A, C, 26, ACC), angleArc(C, E, A, 26, ACC),
      ...[A, B, C, D, E].map(p => dot(p, DIM, 3.5)),
      txt(add(A, [-12, -4]), "A", DIM, 13, "end"), txt(add(B, [-10, 4]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
      txt(add(D, [0, 20]), "D", ACC, 13), txt(add(E, [10, -4]), "E", GLD, 13, "start"),
      cap(430, 300, "through C draw the parallel to the bisector AD, meeting BA extended at E: corresponding and alternate angles copy the two halves of angle A to E and to C, so triangle ACE is isosceles, AE = AC, and BD : DC = BA : AE = AB : AC" + (ok ? "" : " MISMATCH"))
    ]);
  })()];


  DIAGRAMS["cyclic-equal-angles"] = [(() => {
    // A 195, B 265, C 15, D 120 degrees on the circle. Arcs: AB 70, BC 110, CD 105, DA 75, so the
    // pairs are BAC = BDC = 55, CAD = CBD = 52.5, ABD = ACD = 37.5, ADB = ACB = 35.
    const O = [215, 150], r = 118, A = onC(O, r, 195), B = onC(O, r, 265), C = onC(O, r, 15), D = onC(O, r, 120);
    const ang = (P, Q, S) => Math.acos(((Q[0] - P[0]) * (S[0] - P[0]) + (Q[1] - P[1]) * (S[1] - P[1])) / (dist(P, Q) * dist(P, S))) * 180 / Math.PI;
    const ok = [[ang(A, B, C), ang(D, B, C), 55], [ang(A, C, D), ang(B, C, D), 52.5], [ang(B, A, D), ang(C, A, D), 37.5], [ang(D, A, B), ang(C, A, B), 35]].every(([x, y, v]) => Math.abs(x - v) < 1e-9 && Math.abs(y - v) < 1e-9);
    const PNKc = "var(--level-oly)";
    return wrap(430, 312, [
      circ(O, r, FNT, 1.4), poly([A, B, C, D], DIM, 2), seg(A, C, DIM, 1.4), seg(B, D, DIM, 1.4),
      angleArc(A, B, C, 30, ACC), angleArc(D, B, C, 30, ACC),
      angleArc(A, C, D, 22, GRN), angleArc(B, C, D, 22, GRN),
      angleArc(B, A, D, 26, GLD), angleArc(C, A, D, 26, GLD),
      angleArc(D, A, B, 36, PNKc), angleArc(C, A, B, 36, PNKc),
      ...[A, B, C, D].map(p => dot(p, DIM, 3.5)),
      txt(away(A, O, 15), "A", DIM, 13), txt(away(B, O, 15), "B", DIM, 13), txt(away(C, O, 15), "C", DIM, 13), txt(away(D, O, 15), "D", DIM, 13),
      cap(430, 312, "each side is seen at the same angle from the two vertices off it: ∠BAC = ∠BDC (blue), ∠CAD = ∠CBD (green), ∠ABD = ∠ACD (gold) and ∠ADB = ∠ACB (pink)" + (ok ? "" : " MISMATCH"))
    ]);
  })()];





  BODY["perp-to-angle-bisector"] = {
    // Angles B = 64 and C = 32, so A = 84. With the bisector AD, AB + BD = AC; reflecting B in AD gives
    // B' on AC with B'D = BD = B'C, so triangle B'DC is isosceles and its exterior angle at B' is 2C.
    twice: (() => {
      const Bdeg = 64, Cdeg = 32, a = 300, sA = Math.sin(rad(180 - Bdeg - Cdeg));
      const c = a * Math.sin(rad(Cdeg)) / sA, b = a * Math.sin(rad(Bdeg)) / sA;
      const B = [62, 250], C = [62 + a, 250], A = [B[0] + c * Math.cos(rad(Bdeg)), B[1] - c * Math.sin(rad(Bdeg))];
      const D = lerp(B, C, c / (b + c)), F = foot(B, A, D), Bp = sub(mul(F, 2), B);
      const ok = Math.abs(dist(A, B) + dist(B, D) - dist(A, C)) < 1e-6 && Math.abs(dist(Bp, D) - dist(Bp, C)) < 1e-6 && Math.abs(dist(A, Bp) - c) < 1e-6;
      return wrap(430, 276, [
        poly([Bp, D, C], GLD, 1, GLDS),
        poly([A, B, C], DIM, 2), seg(A, D, ACC, 2), seg(B, D, DIM, 1), seg(Bp, D, DIM, 1.8, "6 4"),
        angleArc(B, C, A, 26, ACC), angleArc(Bp, A, D, 22, ACC),
        angleArc(C, B, A, 30, GLD), angleArc(D, Bp, C, 24, GLD),
        ...[A, B, C, D, Bp].map(p => dot(p, DIM, 3.5)),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 4]), "B", DIM, 13, "end"), txt(add(C, [10, 4]), "C", DIM, 13, "start"),
        txt(add(D, [0, 20]), "D", ACC, 13), txt(add(Bp, [10, -6]), "B′", DIM, 13, "start"),
        cap(430, 276, "With the bisector AD and AB + BD = AC, reflect B in AD. Then AB′ = AB and B′D = BD, so B′C = AC − AB = BD = B′D, and the gold triangle B′DC is isosceles with base angles ∠C. Its exterior angle at B′ is 2∠C, and that angle is the reflected copy of ∠B (blue), so ∠B = 2∠C." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // B reflected in the bisector AD lands at B' on AC with AB' = AB; D is fixed, so B'D = BD.
    copy: (() => {
    // B reflected in the bisector AD lands at B' on AC with AB' = AB; D is fixed, so B'D = BD.
    const B = [70, 250], C = [370, 250], A = [160, 60];
    const c = dist(A, B), b = dist(A, C), D = lerp(B, C, c / (b + c)), Bp = add(A, mul(norm(sub(C, A)), c));
    const ok = Math.abs(dist(D, Bp) - dist(D, B)) < 1e-6 && Math.abs(dist(A, Bp) - c) < 1e-9;
    const tick = (U, V, n) => { const m = mid(U, V), t = mul(norm(perp(sub(V, U))), 6), s = mul(norm(sub(V, U)), 3); let out = "";
      for (let k = 0; k < n; k++) { const o = mul(norm(sub(V, U)), (k - (n - 1) / 2) * 6); out += seg(add(add(m, o), t), sub(add(m, o), t), DIM, 1.6); } return out; };
    return wrap(430, 290, [
      poly([A, B, D], ACC, 1, ACCS), poly([A, Bp, D], ACC, 1, ACCS),
      poly([A, B, C], DIM, 2), seg(A, D, ACC, 2.2), seg(Bp, D, DIM, 1.8, "6 4"), seg(B, Bp, FNT, 1.2, "3 3"),
      tick(A, B, 1), tick(A, Bp, 1), tick(B, D, 2), tick(Bp, D, 2),
      angleArc(A, B, D, 28, GRN), angleArc(A, D, C, 34, GRN),
      angleArc(B, C, A, 26, GLD), angleArc(Bp, A, D, 24, GLD),
      ...[A, B, C, D, Bp].map(p => dot(p, DIM, 3.5)),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 4]), "B", DIM, 13, "end"), txt(add(C, [10, 4]), "C", DIM, 13, "start"),
      txt(add(D, [0, 20]), "D", ACC, 13), txt(add(Bp, [10, -6]), "B′", DIM, 13, "start"),
      cap(430, 290, "reflect B in the bisector AD: B′ lands on AC with AB′ = AB, and D stays where it is, so B′D = BD and triangle AB′D (blue) is a copy of ABD; triangles ABB′ and DBB′ are isosceles" + (ok ? "" : " MISMATCH"))
    ]);
    })(),
    // External bisector at A: the perpendicular from B, doubled, lands at B' on CA extended beyond A
    // with AB' = c, so B'C = b + c and the midline FM of triangle BB'C is (b + c)/2, parallel to AC.
    external: (() => {
      const A = [200, 130], B = [110, 250], C = [390, 250];
      const uB = norm(sub(B, A)), uC = norm(sub(C, A)), ext = norm(perp(add(uB, uC)));
      const F = foot(B, A, add(A, ext)), Bp = sub(mul(F, 2), B), M = mid(B, C);
      const b = dist(A, C), c = dist(A, B), cr = (u, v) => u[0] * v[1] - u[1] * v[0];
      const ok = Math.abs(dist(F, M) - (b + c) / 2) < 1e-6 && Math.abs(cr(sub(M, F), uC)) < 1e-6 && Math.abs(dist(A, Bp) - c) < 1e-6;
      return wrap(430, 290, [
        poly([B, Bp, C], ACC, 1, ACCS),
        seg(sub(A, mul(ext, 120)), add(A, mul(ext, 150)), FNT, 1.6), seg(A, Bp, DIM, 1.6, "6 4"),
        poly([A, B, C], DIM, 2), seg(B, Bp, DIM, 1.6, "6 4"), seg(F, M, GRN, 3), rightAngle(F, B, A, 10),
        ...[A, B, C, Bp].map(p => dot(p, DIM, 3.5)), dot(F, GRN, 4), dot(M, GRN, 4),
        txt(add(A, [8, -10]), "A", DIM, 13, "start"), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 4]), "C", DIM, 13, "start"),
        txt(add(Bp, [-10, -4]), "B′", DIM, 13, "end"), txt(add(F, [-12, 2]), "F", GRN, 13, "end"), txt(add(M, [0, 20]), "M", GRN, 13),
        txt(add(A, add(mul(ext, -120), [-4, -8])), "external bisector", FNT, 11.5, "end"),
        cap(430, 290, "With the external bisector the construction works the same way: the perpendicular from B, doubled, lands at B′ on CA extended beyond A, with AB′ = AB. Now B′C = b + c, and the midline FM (green) of triangle BB′C is parallel to AC with length (b + c)/2." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };


  BODY["tangency-equation"] = {
    // One circle and three lines: missing, cutting, tangent. The discriminant of the substituted
    // quadratic has the sign of r^2 - d^2, so it follows the distance from the center to the line.
    trichotomy: (() => {
      const O = [150, 128], r = 70, parts = [circ(O, r, ACC, 2), dot(O, DIM, 3)];
      [[O[1] - r - 26, "d > r: no points, Δ < 0", FNT], [O[1] - 32, "d < r: two points, Δ > 0", DIM], [O[1] + r, "d = r: tangent, Δ = 0", GLD]].forEach(([y, t, c]) => {
        parts.push(seg([36, y], [276, y], c, 1.8));
        const d = Math.abs(y - O[1]);
        if (d < r - 1e-9) { const h = Math.sqrt(r * r - d * d); parts.push(dot([O[0] - h, y], c, 4), dot([O[0] + h, y], c, 4)); }
        else if (Math.abs(d - r) < 1e-9) parts.push(dot([O[0], y], c, 4.5));
        parts.push(txt([284, y + 4], t, c, 12, "start"));
      });
      parts.push(cap(430, 232, "A line and a circle meet in 0, 1 or 2 points as the distance d from the center to the line is greater than, equal to or less than the radius r. Substituting the line into the circle gives a quadratic whose discriminant has the same three signs, so \"exactly one solution\" is the boundary case, tangency."));
      return wrap(430, 232, parts);
    })()
  };

  BODY["descartes-circle-theorem"] = {
    // Three mutually tangent unit circles; the two circles tangent to all three are centered at the
    // centroid, with radii 2/sqrt3 - 1 (curvature 3 + 2 sqrt3) and 2/sqrt3 + 1 (curvature 3 - 2 sqrt3 < 0).
    soddy: (() => {
      const u = 46, G = [215, 138], R0 = 2 / Math.sqrt(3);
      const C = [0, 1, 2].map(i => onC(G, R0 * u, -90 + 120 * i));
      const rin = R0 - 1, rout = R0 + 1, kin = 1 / rin, kout = -1 / rout;
      const S = 3, desc = k => (S + k) ** 2 - 2 * (3 + k * k);
      const ok = Math.abs(kin - (3 + 2 * Math.sqrt(3))) < 1e-9 && Math.abs(kout - (3 - 2 * Math.sqrt(3))) < 1e-9 && Math.abs(desc(kin)) < 1e-9 && Math.abs(desc(kout)) < 1e-9;
      return wrap(430, 262, [
        circ(G, rout * u, GLD, 2), ...C.map(c => circ(c, u, DIM, 1.8)), circ(G, rin * u, ACC, 2),
        txt([G[0] + rout * u * 0.74 + 8, G[1] - rout * u * 0.74], "k = 3 − 2√3 < 0", GLD, 12, "start"),
        ...C.map(c => txt(add(c, [0, 4]), "k = 1", DIM, 12)),
        cap(430, 262, "Three mutually tangent circles of curvature 1 have two circles tangent to all three: a small one in the gap (blue), with curvature 3 + 2√3, and a large one around them (gold), whose curvature 3 − 2√3 is negative because it encloses the others. They are the two roots of Descartes' quadratic." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["roots-unity-distance-product"] = {
    // n = 7, k = 2 on the unit circle: the chord from 1 to w^k, bisected by the radius at angle k*pi/n,
    // has half-length sin(k*pi/n), so |1 - w^k| = 2 sin(k*pi/n).
    chord: (() => {
      const n = 7, k = 2, u = 112, O = [215, 150];
      const W = j => onC(O, u, -360 * j / n);
      const P1 = W(0), Pk = W(k), half = -180 * k / n, M = onC(O, u * Math.cos(Math.PI * k / n), half), Q = onC(O, u, half);
      const ok = Math.abs(dist(P1, Pk) - 2 * u * Math.sin(Math.PI * k / n)) < 1e-9 && Math.abs(dist(M, P1) - u * Math.sin(Math.PI * k / n)) < 1e-9;
      return wrap(430, 300, [
        circ(O, u, FNT, 1.4),
        seg(O, P1, DIM, 1.6), seg(O, Pk, DIM, 1.6), seg(O, Q, FNT, 1.3, "5 4"),
        seg(P1, Pk, ACC, 2.6), seg(M, P1, GLD, 3),
        rightAngle(M, O, P1, 9, DIM), angleArc(O, M, Pk, 30, GLD),
        ...Array.from({ length: n }, (_, j) => dot(W(j), j === 0 || j === k ? ACC : DIM, j === 0 || j === k ? 4.5 : 3)),
        dot(O, DIM, 3.5), txt(add(O, [-12, 5]), "O", DIM, 13, "end"),
        txt(add(P1, [12, 5]), "1", ACC, 13.5, "start"), txt(add(Pk, [-4, -12]), "ω²", ACC, 13.5),
        txt(add(O, [25, -41]), "kπ/n", GLD, 12, "end"),
        txt(add(O, [60, -3]), "sin(kπ/n)", GLD, 12),
        cap(430, 300, "On the unit circle the points 1 and ω<sup>k</sup> are separated by the central angle 2kπ/n (here n = 7 and k = 2). The radius that bisects that angle meets the chord at a right angle, so each half of the chord is sin(kπ/n), and |1 − ω<sup>k</sup>| = 2 sin(kπ/n)." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["cevian-area-ratio"] = {
    // One apex, bases 2 : 3 : 1 on one line: every triangle has the same height h, so the areas are 2 : 3 : 1.
    fan: (() => {
      const y = 210, unit = 55, A = [150, 52], B = [60, y], D = [60 + 2 * unit, y], E = [60 + 5 * unit, y], C = [60 + 6 * unit, y], H = [A[0], y];
      const area = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2;
      const ok = Math.abs(area(A, B, D) / area(A, E, C) - 2) < 1e-9 && Math.abs(area(A, D, E) / area(A, E, C) - 3) < 1e-9;
      return wrap(430, 262, [
        poly([A, B, D], ACC, 1.2, ACCS), poly([A, D, E], GLD, 1.2, GLDS), poly([A, E, C], GRN, 1.2, "rgba(76,195,138,0.13)"),
        seg([30, y], [410, y], DIM, 2), seg(A, H, DIM, 1.4, "5 4"), rightAngle(H, A, D, 9, DIM),
        ...[A, B, D, E, C].map(p => dot(p, DIM, 3.5)),
        txt(add(A, [0, -11]), "A", DIM, 13), txt(add(B, [-4, 19]), "B", DIM, 13), txt(add(D, [0, 19]), "D", DIM, 13),
        txt(add(E, [0, 19]), "E", DIM, 13), txt(add(C, [4, 19]), "C", DIM, 13),
        txt(add(mid(A, H), [-8, 4]), "h", DIM, 13, "end"),
        txt(add(mid(B, D), [18, 36]), "BD = 2", ACC, 12), txt(add(mid(D, E), [0, 36]), "DE = 3", GLD, 12), txt(add(mid(E, C), [6, 36]), "EC = 1", GRN, 12),
        cap(430, 262, "Every triangle with apex A and its base on line BC has the same height h, so its area is ½ · base · h. The three triangles have areas in the ratio 2 : 3 : 1, the ratio of their bases, and nothing requires the bases to touch B or C." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["regular-hexagon-area"] = {
    // Flat-topped hexagon ABCDEF around O. ACE is three half-rhombi AOC, COE, EOA, so it is half the
    // hexagon; each corner triangle such as ABC is the other half of a rhombus, one sixth.
    alternate: (() => {
      const O = [215, 150], R = 112;
      const V = [-120, -60, 0, 60, 120, 180].map(a => onC(O, R, a));
      const [A_, B_, C_, D_, E_, F_] = V;
      const area = pts => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
      const hex = area(V), ok = Math.abs(area([A_, C_, E_]) / hex - 0.5) < 1e-9 && Math.abs(area([A_, B_, C_]) / hex - 1 / 6) < 1e-9;
      const lab = (p, s, c) => txt(add(away(p, O, 15), [0, 4.5]), s, c, 13.5);
      return wrap(430, 300, [
        poly([A_, C_, E_], GLD, 1.6, GLDS), poly([A_, B_, C_], ACC, 1, ACCS), poly([C_, D_, E_], ACC, 1, ACCS), poly([E_, F_, A_], ACC, 1, ACCS),
        seg(A_, D_, FNT, 1.1, "4 4"), seg(B_, E_, FNT, 1.1, "4 4"), seg(C_, F_, FNT, 1.1, "4 4"),
        seg(O, A_, GLD, 1.2), seg(O, C_, GLD, 1.2), seg(O, E_, GLD, 1.2),
        poly(V, DIM, 2), dot(O, DIM, 3), txt(add(O, [10, 16]), "O", DIM, 12),
        lab(A_, "A", DIM), lab(B_, "B", DIM), lab(C_, "C", DIM), lab(D_, "D", DIM), lab(E_, "E", DIM), lab(F_, "F", DIM),
        cap(430, 300, "The long diagonals (dashed) cut the hexagon into six equilateral triangles, and each pair of neighbors forms a rhombus. Triangle ACE (gold) is made of the halves AOC, COE and EOA of three such rhombi, so it is half the hexagon; each corner triangle such as ABC (blue) is the other half of a rhombus, one sixth of the hexagon." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["tangent-chord-angle"] = {
    // Tangent at A to the circumcircle of ABC: its angle with AB equals angle C, its angle with AC equals angle B.
    circumtangent: (() => {
      const O = [215, 168], R = 112, A = onC(O, R, -90), B = onC(O, R, 158), C = onC(O, R, 28);
      const T1 = add(A, [-150, 0]), T2 = add(A, [150, 0]);
      const ang = (P, Q, S) => { const a = Math.atan2(Q[1] - P[1], Q[0] - P[0]), b = Math.atan2(S[1] - P[1], S[0] - P[0]); let d = Math.abs(a - b); return d > Math.PI ? 2 * Math.PI - d : d; };
      const ok = Math.abs(ang(A, T1, B) - ang(C, A, B)) < 1e-9 && Math.abs(ang(A, T2, C) - ang(B, A, C)) < 1e-9;
      return wrap(430, 300, [
        circ(O, R, FNT, 1.4), seg(T1, T2, DIM, 1.8), poly([A, B, C], DIM, 2),
        angleArc(A, T1, B, 30, GLD), angleArc(C, A, B, 30, GLD),
        angleArc(A, C, T2, 24, ACC, true), angleArc(B, C, A, 26, ACC, true),
        ...[A, B, C].map(p => dot(p, DIM, 3.5)),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
        txt(add(T2, [-4, -8]), "tangent at A", FNT, 11.5, "end"),
        cap(430, 300, "The tangent at A to the circumcircle makes the same angle with AB as the triangle has at C (gold), and the same angle with AC as it has at B (blue). Each is a tangent–chord angle, equal to the inscribed angle on the far side of its chord." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["shared-angle-area-ratio"] = {
    // The same-height proof: [AXY]/[ABY] = AX/AB (apex Y, bases on AB), [ABY]/[ABC] = AY/AC (apex B, bases on AC).
    // Its own triangle: B's foot on AC lands halfway down, well clear of Y, so the two heights stay apart.
    heights: (() => {
      const A = [200, 40], B = [52, 268], C = [336, 252];
      const tX = 0.55, tY = 0.32, X = lerp(A, B, tX), Y = lerp(A, C, tY), F1 = foot(Y, A, B), F2 = foot(B, A, C);
      const ar = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2;
      const ok = Math.abs(ar(A, X, Y) / ar(A, B, C) - tX * tY) < 1e-9 && Math.abs(ar(A, B, Y) / ar(A, B, C) - tY) < 1e-9;
      return wrap(430, 300, [
        poly([A, B, Y], ACC, 1, ACCS), poly([A, X, Y], GLD, 1.4, GLDS),
        poly([A, B, C], DIM, 2), seg(B, Y, ACC, 2.2), seg(X, Y, GLD, 2),
        seg(Y, F1, DIM, 1.3, "4 4"), rightAngle(F1, Y, A, 8, DIM),
        seg(B, F2, DIM, 1.3, "4 4"), rightAngle(F2, B, C, 8, DIM),
        dot(X, DIM, 3.5), dot(Y, DIM, 3.5),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
        txt(add(X, [-11, 4]), "X", DIM, 13, "end"), txt(add(Y, [11, 4]), "Y", DIM, 13, "start"),
        txt(add(mid(Y, F1), [-7, 14]), "h₁", DIM, 12), txt(add(mid(B, F2), [4, 17]), "h₂", DIM, 12),
        cap(430, 300, "Draw BY. Triangles AXY (gold) and ABY (blue, gold included) share the apex Y, so they have the same height h₁ to line AB and their areas are in the ratio AX : AB. Triangles ABY and ABC share the apex B and the height h₂ to line AC, so their areas are in the ratio AY : AC. Multiplying gives the product of the two side ratios." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---------- Linear change of variables and polar coordinates ----------
  // Polar helpers: the point at radius R and angle t (degrees, counterclockwise) from centre c,
  // and the circular arc between two angles.
  const pol = (c, R, t) => [c[0] + R * Math.cos(rad(t)), c[1] - R * Math.sin(rad(t))];
  const parc = (c, R, t1, t2, col, w, dash) =>
    `<path d="M ${pf(pol(c, R, t1))} A ${r1(R)} ${r1(R)} 0 ${Math.abs(t2 - t1) > 180 ? 1 : 0} 0 ${pf(pol(c, R, t2))}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;

  DIAGRAMS["linear-change-of-variables"] = [(() => {
    // u = 2x + y, v = x + 2y on one scale: the unit square (area 1) goes to the parallelogram
    // spanned by (2, 1) and (1, 2), of area |2*2 - 1*1| = 3, and the grid to a grid of copies.
    const s = 34, O1 = [44, 272], O2 = [206, 272];
    const P1 = (x, y) => [O1[0] + s * x, O1[1] - s * y], M = (x, y) => [2 * x + y, x + 2 * y], P2 = (x, y) => { const q = M(x, y); return [O2[0] + s * q[0], O2[1] - s * q[1]]; };
    const cell = [P2(0, 0), P2(1, 0), P2(1, 1), P2(0, 1)];
    const area = Math.abs((cell[1][0] - cell[0][0]) * (cell[3][1] - cell[0][1]) - (cell[3][0] - cell[0][0]) * (cell[1][1] - cell[0][1])) / (s * s);
    const parts = [poly([P1(0, 0), P1(1, 0), P1(1, 1), P1(0, 1)], GLD, 1.2, GLDS), poly(cell, GLD, 1.2, GLDS)];
    for (let k = 0; k <= 2; k++) parts.push(seg(P1(k, 0), P1(k, 2), DIM, 1.2), seg(P1(0, k), P1(2, k), DIM, 1.2), seg(P2(k, 0), P2(k, 2), DIM, 1.2), seg(P2(0, k), P2(2, k), DIM, 1.2));
    parts.push(
      seg(P1(0, 0), P1(1, 0), ACC, 2.6), seg(P1(0, 0), P1(0, 1), GRN, 2.6), seg(P2(0, 0), P2(1, 0), ACC, 2.6), seg(P2(0, 0), P2(0, 1), GRN, 2.6),
      txt(add(P1(1, 2), [0, -12]), "xy-plane", DIM, 12), txt(add(P2(0, 0), [-10, 4]), "O", DIM, 12, "end"), txt(add(P1(0, 0), [-8, 4]), "O", DIM, 12, "end"),
      txt(add(P1(0.5, 0.5), [0, 4]), "1", GLD, 13), txt(add(P2(0.5, 0.5), [0, 4]), "3", GLD, 13),
      txt(add(P2(1, 0), [12, 8]), "(2, 1)", ACC, 12, "start"), txt(add(P2(0, 1), [-10, 2]), "(1, 2)", GRN, 12, "end"),
      txt(add(P2(2, 0), [14, 16]), "uv-plane", DIM, 12, "start"),
      seg([130, 200], [176, 200], DIM, 1.6), `<polygon points="176,196 184,200 176,204" fill="${DIM}"/>`,
      txt([153, 180], "u = 2x + y", DIM, 11.5), txt([153, 222], "v = x + 2y", DIM, 11.5),
      cap(460, 300, "The substitution u = 2x + y, v = x + 2y, drawn on one scale. The unit square (area 1) goes to the parallelogram spanned by (2, 1) and (1, 2), whose area is |2 · 2 − 1 · 1| = 3, and every square of the grid goes to a copy of it, so every area is multiplied by 3." + (Math.abs(area - 3) < 1e-9 ? "" : " MISMATCH"))
    );
    return wrap(460, 300, parts);
  })()];

  BODY["linear-change-of-variables"] = {
    // |x + y| + |x - y| <= 2 is the square max(|x|,|y|) <= 1 (area 4); with u = x + y, v = x - y it is
    // the diamond |u| + |v| <= 2 (area 8). The determinant is -2.
    region: (() => {
      const s = 38, C1 = [100, 118], C2 = [342, 118];
      const P1 = (x, y) => [C1[0] + s * x, C1[1] - s * y], P2 = (u, v) => [C2[0] + s * u, C2[1] - s * v];
      const sq = [P1(1, 1), P1(-1, 1), P1(-1, -1), P1(1, -1)], dia = [P2(2, 0), P2(0, 2), P2(-2, 0), P2(0, -2)];
      const ar = pts => Math.abs(pts.reduce((t, p, i) => { const q = pts[(i + 1) % pts.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2 / (s * s);
      const ok = Math.abs(ar(sq) - 4) < 1e-9 && Math.abs(ar(dia) - 8) < 1e-9;
      return wrap(460, 236, [
        seg(P1(-1.9, 0), P1(1.9, 0), FNT, 1.1), seg(P1(0, -2.2), P1(0, 2.2), FNT, 1.1),
        seg(P2(-2.4, 0), P2(2.4, 0), FNT, 1.1), seg(P2(0, -2.4), P2(0, 2.4), FNT, 1.1),
        poly(sq, ACC, 2, ACCS), poly(dia, ACC, 2, ACCS),
        txt(add(P1(0.5, 0.5), [0, 4]), "area 4", ACC, 12), txt(add(P2(0.8, 0.8), [6, -2]), "area 8", ACC, 12, "start"),
        txt(add(P1(1, -1), [6, 18]), "(1, −1)", DIM, 11.5), txt(add(P2(2, 0), [6, 16]), "(2, 0)", DIM, 11.5),
        seg([186, 118], [222, 118], DIM, 1.6), `<polygon points="222,114 230,118 222,122" fill="${DIM}"/>`,
        txt([208, 100], "u = x + y", DIM, 11.5), txt([208, 140], "v = x − y", DIM, 11.5),
        cap(460, 236, "The region |x + y| + |x − y| ≤ 2 is the square with corners (±1, ±1), of area 4. In the coordinates u = x + y, v = x − y it is the square |u| + |v| ≤ 2 standing on a corner, of area 8: twice as large, because the determinant of the substitution is −2." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  DIAGRAMS["polar-coordinates"] = [(() => {
    // P at r = 3, theta = 40 degrees on a polar grid; its rectangular coordinates are (r cos, r sin).
    const O = [70, 262], s = 58, r = 3, th = 40, P = pol(O, r * s, th), F = [P[0], O[1]];
    const parts = [];
    for (let k = 1; k <= 2; k++) parts.push(parc(O, k * s, 0, 90, FNT, 1.1));
    for (const a of [30, 60, 90]) parts.push(seg(O, pol(O, 3.6 * s, a), FNT, 1.1));
    parts.push(
      seg(O, [O[0] + 3.9 * s, O[1]], DIM, 1.3),
      seg(O, P, ACC, 2.6), seg(P, F, GLD, 1.6, "5 4"), seg(O, F, GLD, 2.4), rightAngle(F, O, P, 9, DIM),
      angleArc(O, [O[0] + 10, O[1]], P, 34, ACC), dot(O, DIM, 3.5), dot(P, ACC, 5),
      txt(add(O, [-8, 5]), "O", DIM, 13, "end"),
      txt(add(pol(O, 1.5 * s, th), [-8, -6]), "r", ACC, 14, "end"), txt(add(pol(O, 46, th / 2), [5, 4]), "θ", ACC, 13, "start"),
      txt(add(mid(O, F), [0, 20]), "r cos θ", GLD, 12), txt(add(mid(P, F), [8, 4]), "r sin θ", GLD, 12, "start"),
      txt(add(P, [10, -6]), "P = (r cos θ, r sin θ)", ACC, 12.5, "start"),
      cap(430, 300, "The point at distance r from the origin and angle θ from the positive x-axis. Dropping a perpendicular to the axis makes a right triangle with hypotenuse r, so x = r cos θ and y = r sin θ, and r² = x² + y².")
    );
    return wrap(430, 300, parts);
  })()];

  BODY["polar-coordinates"] = {
    // r = 2 cos(theta): O and Q = (2, 0) are ends of a diameter of the circle (x - 1)^2 + y^2 = 1, so the
    // angle at P is right and OP = OQ cos(theta) = 2 cos(theta).
    circle: (() => {
      const s = 100, O = [104, 150], Q = [O[0] + 2 * s, O[1]], Cc = [O[0] + s, O[1]], th = 35;
      const P = pol(O, 2 * s * Math.cos(rad(th)), th);
      const ok = Math.abs(dist(P, Cc) - s) < 1e-9;
      return wrap(430, 262, [
        seg([O[0] - 30, O[1]], [Q[0] + 40, O[1]], FNT, 1.1),
        circ(Cc, s, DIM, 1.6), seg(O, Q, DIM, 1.6), seg(P, Q, DIM, 1.6), seg(O, P, ACC, 2.6),
        rightAngle(P, O, Q, 10, DIM), angleArc(O, Q, P, 30, ACC),
        dot(O, DIM, 3.5), dot(Q, DIM, 3.5), dot(P, ACC, 4.5), dot(Cc, FNT, 3),
        txt(add(O, [-9, 5]), "O", DIM, 13, "end"), txt(add(Q, [8, 18]), "(2, 0)", DIM, 12, "start"), txt(add(P, [4, -10]), "P", ACC, 13),
        txt(add(pol(O, 42, th / 2), [5, 4]), "θ", ACC, 13, "start"),
        txt(add(mid(O, P), [10, 14]), "r = 2 cos θ", ACC, 12.5, "start"),
        cap(430, 262, "O and (2, 0) are the ends of a diameter of the circle (x − 1)² + y² = 1, so the angle at any point P of the circle is a right angle, and OP = 2 cos θ. The polar equation r = 2 cos θ is exactly this circle." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // Two cells with the same dr = 0.5 and dtheta = 12 degrees, at r = 1 and r = 3: the outer one is about
    // three times the area, since a cell is about r dr dtheta.
    cell: (() => {
      const O = [56, 262], s = 62, t1 = 28, t2 = 42, dr = 0.5;
      const cellPath = (r0, col, fill) => `<path d="M ${pf(pol(O, r0 * s, t1))} L ${pf(pol(O, (r0 + dr) * s, t1))} A ${r1((r0 + dr) * s)} ${r1((r0 + dr) * s)} 0 0 0 ${pf(pol(O, (r0 + dr) * s, t2))} L ${pf(pol(O, r0 * s, t2))} A ${r1(r0 * s)} ${r1(r0 * s)} 0 0 1 ${pf(pol(O, r0 * s, t1))} Z" fill="${fill}" stroke="${col}" stroke-width="1.6"/>`;
      const exact = r0 => ((r0 + dr) ** 2 - r0 ** 2) / 2 * rad(t2 - t1);
      const ok = Math.abs(exact(3) / exact(1) - (3 + dr / 2) / (1 + dr / 2)) < 1e-9;
      const parts = [seg(O, [O[0] + 4.3 * s, O[1]], DIM, 1.3)];
      for (const k of [1, 1.5, 3, 3.5]) parts.push(parc(O, k * s, 0, 70, FNT, 1));
      for (const a of [t1, t2]) parts.push(seg(O, pol(O, 4 * s, a), FNT, 1.1));
      parts.push(cellPath(1, ACC, ACCS), cellPath(3, GLD, GLDS), dot(O, DIM, 3.5), txt(add(O, [-8, 5]), "O", DIM, 13, "end"),
        txt(add(pol(O, 3.25 * s, t1), [10, 12]), "Δr", GLD, 12, "start"),
        txt(add(pol(O, 3.5 * s, (t1 + t2) / 2), [10, 0]), "r Δθ", GLD, 12, "start"),
        txt(add(pol(O, 1.25 * s, t1), [8, 14]), "Δr", ACC, 12, "start"),
        txt(add(pol(O, 3 * s, 0), [0, 17]), "r = 3", DIM, 11.5), txt(add(pol(O, 1 * s, 0), [0, 17]), "r = 1", DIM, 11.5),
        cap(430, 300, "Both cells span the same Δr and Δθ. Each is nearly a rectangle with sides Δr and r Δθ, so its area is about r Δr Δθ, and the cell at r = 3 is about three times the one at r = 1. That factor r is how polar coordinates stretch areas." + (ok ? "" : " MISMATCH")));
      return wrap(430, 300, parts);
    })()
  };

  // ---------- Batch 25 ----------
  BODY["common-angle-values"] = {
    // 30, 150, 210, 330 degrees: mirror images across the axes, same reference angle, signs by quadrant.
    reference: (() => {
      const O = [215, 150], R = 108, angs = [30, 150, 210, 330];
      const P = angs.map(a => pol(O, R, a));
      const labs = ["(√3/2, 1/2)", "(−√3/2, 1/2)", "(−√3/2, −1/2)", "(√3/2, −1/2)"];
      const cols = [ACC, GLD, GRN, PUR];
      const ok = angs.every((a, i) => Math.abs(Math.abs(Math.cos(rad(a))) - Math.sqrt(3) / 2) < 1e-12 && Math.abs(Math.abs(Math.sin(rad(a))) - 0.5) < 1e-12);
      const parts = [seg([O[0] - R - 30, O[1]], [O[0] + R + 30, O[1]], FNT, 1.2), seg([O[0], O[1] - R - 22], [O[0], O[1] + R + 22], FNT, 1.2), circ(O, R, FNT, 1.4)];
      P.forEach((p, i) => {
        const axisPt = [O[0] + (Math.cos(rad(angs[i])) > 0 ? 40 : -40), O[1]];
        parts.push(seg(O, p, cols[i], 2), angleArc(O, axisPt, p, 26, cols[i]), dot(p, cols[i], 4.5));
        const out = pol(O, R + 16, angs[i]);
        parts.push(txt(add(out, [0, Math.sin(rad(angs[i])) > 0 ? -2 : 12]), labs[i], cols[i], 12, Math.cos(rad(angs[i])) > 0 ? "start" : "end"));
      });
      [["A", 45], ["S", 135], ["T", 225], ["C", 315]].forEach(([s, a]) => parts.push(txt(add(pol(O, 72, a), [0, 5]), s, DIM, 15)));
      parts.push(
        cap(430, 300, "The points at 30°, 150°, 210° and 330° are mirror images of one another across the axes, so their coordinates differ only in sign: each has reference angle 30°. The signs follow the quadrant, as ASTC records: All positive in the first, Sine in the second, Tangent in the third, Cosine in the fourth." + (ok ? "" : " MISMATCH")));
      return wrap(430, 300, parts);
    })()
  };

  BODY["handshake-lemma"] = {
    // A five-vertex graph: each vertex badge shows its degree, and each edge carries a short
    // stub at both ends, so the ends are visibly counted twice over (once per vertex).
    ends: (() => {
      const V = [[110, 92], [215, 52], [320, 92], [300, 205], [130, 205]];
      const E = [[0, 1], [1, 2], [0, 2], [2, 3], [0, 4]];
      const deg = V.map((_, i) => E.filter(e => e.includes(i)).length);
      const parts = [];
      E.forEach(([i, j]) => {
        parts.push(seg(V[i], V[j], FNT, 1.8));
        const u = norm(sub(V[j], V[i]));
        parts.push(seg(add(V[i], mul(u, 14)), add(V[i], mul(u, 30)), ACC, 4));
        parts.push(seg(add(V[j], mul(u, -14)), add(V[j], mul(u, -30)), ACC, 4));
      });
      V.forEach((p, i) => {
        const c = deg[i] % 2 ? GLD : DIM;
        parts.push(`<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="13" fill="var(--bg-card)" stroke="${c}" stroke-width="1.8"/>`);
        parts.push(`<text x="${r1(p[0])}" y="${r1(p[1]) + 4.5}" fill="${c}" font-size="12.5" font-weight="600" text-anchor="middle">${deg[i]}</text>`);
      });
      const sum = deg.reduce((a, b) => a + b, 0), odd = deg.filter(d => d % 2).length;
      parts.push(cap(430, 250, `Each vertex shows its degree, and each edge has a blue stub at each of its two ends. Counting stubs vertex by vertex gives ${deg.join(" + ")} = ${sum}; counting them edge by edge gives 2 × ${E.length} = ${2 * E.length}. The ${odd} gold vertices have odd degree, an even number of them.` + (sum === 2 * E.length && odd % 2 === 0 ? "" : " MISMATCH")));
      return wrap(430, 250, parts);
    })(),
    // A cube, projected from real coordinates: one edge, its two end vertices and the two faces
    // it borders. The same edge is counted once from each end and once from each face.
    faces: (() => {
      const s = 118, P3 = proj3([190, 228]);
      const { pts, edges } = box3(P3, s, s, s);
      const top = [4, 5, 6, 7].map(i => pts[i]), front = [1, 2, 6, 5].map(i => pts[i]);
      const parts = [poly(top, ACC, 0, "rgba(91,140,255,0.26)"), poly(front, GLD, 0, "rgba(245,196,81,0.30)"), edges.join("")];
      parts.push(seg(pts[5], pts[6], ACC, 4));
      parts.push(dot(pts[5], ACC, 5), dot(pts[6], ACC, 5));
      parts.push(cap(430, 290, "One edge of a cube (blue) has two ends, and it borders two faces, the top (blue) and the near left face (gold). So the vertex degrees add to 2E, 8 × 3 = 24, and the face sides add to 2E as well, 6 × 4 = 24: the cube has 12 edges."));
      return wrap(430, 290, parts);
    })()
  };

  BODY["pythagorean-triples"] = {
    // The line through (-1, 0) with slope 2/3 meets the unit circle again at (5/13, 12/13).
    rational: (() => {
      const u = 120, O = [210, 168], M = (x, y) => [O[0] + u * x, O[1] - u * y];
      const t = 2 / 3, px = (1 - t * t) / (1 + t * t), py = 2 * t / (1 + t * t);
      const A = M(-1, 0), P = M(px, py), F = M(px, 0), Yi = M(0, t), far = M(px + 0.35, t * (px + 0.35 + 1));
      const ok = Math.abs(px - 5 / 13) < 1e-12 && Math.abs(py - 12 / 13) < 1e-12 && Math.abs(px * px + py * py - 1) < 1e-12;
      return wrap(430, 300, [
        seg(M(-1.35, 0), M(1.35, 0), FNT, 1.2), seg(M(0, -1.1), M(0, 1.25), FNT, 1.2), circ(O, u, DIM, 1.5),
        seg(A, far, ACC, 2), poly([O, F, P], GLD, 1.6, GLDS), rightAngle(F, O, P, 8, DIM),
        dot(A, ACC, 4.5), dot(P, ACC, 4.5), dot(Yi, ACC, 3.5),
        txt(add(A, [-8, 18]), "(−1, 0)", ACC, 12, "end"), txt(add(P, [10, -6]), "(5/13, 12/13)", ACC, 12.5, "start"),
        txt(add(Yi, [-8, -6]), "(0, 2/3)", ACC, 11.5, "end"),
        txt(add(mid(O, F), [0, 17]), "5/13", GLD, 12), txt(add(mid(F, P), [8, 4]), "12/13", GLD, 12, "start"),
        txt(add(O, [-8, 16]), "O", DIM, 12, "end"),
        cap(430, 300, "A line through (−1, 0) with rational slope t meets the unit circle again at ((1 − t²)/(1 + t²), 2t/(1 + t²)), a point with rational coordinates. With t = 2/3 it is (5/13, 12/13), and clearing the denominator 13 gives the triple 5, 12, 13; slope n/m gives (m² − n², 2mn, m² + n²)." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["trapezoid-special-segments"] = {
    // Bases a = 4 (top) and b = 12 (bottom): the diagonals meet at P, AP : PC = a : b, and the parallel
    // through P has halves XP = PY = ab/(a + b) = 3, so XY = 2ab/(a + b) = 6.
    harmonic: (() => {
      const k = 22, a = 4, b = 12, h = 8, Dp = [60, 250], Cp = [60 + b * k, 250], Ap = [60 + 3 * k, 250 - h * k], Bp = [60 + (3 + a) * k, 250 - h * k];
      const P = lineInt(Ap, Cp, Bp, Dp), X = lineInt(Ap, Dp, P, add(P, [1, 0])), Y = lineInt(Bp, Cp, P, add(P, [1, 0]));
      const ok = Math.abs(dist(X, P) / k - a * b / (a + b)) < 1e-9 && Math.abs(dist(P, Y) / k - a * b / (a + b)) < 1e-9;
      return wrap(430, 290, [
        poly([Ap, Dp, Cp], ACC, 1, ACCS),
        poly([Ap, Bp, Cp, Dp], DIM, 2), seg(Ap, Cp, DIM, 1.4), seg(Bp, Dp, DIM, 1.4),
        seg(X, P, GLD, 3), seg(P, Y, GRN, 3),
        dot(P, DIM, 4), dot(X, GLD, 3.5), dot(Y, GRN, 3.5),
        txt(add(Ap, [-6, -8]), "A", DIM, 13, "end"), txt(add(Bp, [6, -8]), "B", DIM, 13, "start"),
        txt(add(Cp, [8, 16]), "C", DIM, 13, "start"), txt(add(Dp, [-8, 16]), "D", DIM, 13, "end"),
        txt(add(X, [-8, 4]), "X", GLD, 13, "end"), txt(add(Y, [8, 4]), "Y", GRN, 13, "start"), txt(add(P, [0, -10]), "P", DIM, 13),
        txt(add(mid(Ap, Bp), [0, -8]), "a", DIM, 13), txt(add(mid(Dp, Cp), [0, 20]), "b", DIM, 13),
        cap(430, 290, "AB = a and DC = b are parallel, so triangles PAB and PCD are similar and the diagonals cut each other in the ratio a : b. In triangle ACD (blue) the segment XP is parallel to DC, so XP = (a/(a + b)) · b = ab/(a + b), and PY is the same length by the same argument in triangle BCD. So XY = 2ab/(a + b), the harmonic mean." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["cevas-theorem"] = {
    // P = (-A + 3B + 2C)/4, across BC from A: BD/DC = 2/3 on the side, CE/EA = 1/2 and AF/FB = 3 on extensions.
    outside: (() => {
      const A = [222, 30], B = [146, 158], C = [288, 158];
      const P = mul(add(add(mul(A, -1), mul(B, 3)), mul(C, 2)), 1 / 4);
      const D = lineInt(A, P, B, C), E = lineInt(B, P, C, A), F = lineInt(C, P, A, B);
      const ok = Math.abs(dist(B, D) / dist(D, C) - 2 / 3) < 1e-9 && Math.abs(dist(C, E) / dist(E, A) - 1 / 2) < 1e-9 && Math.abs(dist(A, F) / dist(F, B) - 3) < 1e-9;
      return wrap(430, 330, [
        seg(B, F, FNT, 1.6, "5 4"), seg(C, E, FNT, 1.6, "5 4"),
        seg(A, P, ACC, 1.8), seg(B, E, ACC, 1.8), seg(C, F, ACC, 1.8),
        poly([A, B, C], DIM, 2),
        dot(P, GLD, 4.5), dot(D, DIM, 3.5), dot(E, DIM, 3.5), dot(F, DIM, 3.5),
        txt(add(A, [0, -9]), "A", DIM, 13), txt(add(B, [-10, 0]), "B", DIM, 13, "end"), txt(add(C, [11, 0]), "C", DIM, 13, "start"),
        txt(add(D, [9, -7]), "D", DIM, 13, "start"), txt(add(E, [10, 6]), "E", DIM, 13, "start"), txt(add(F, [-10, 6]), "F", DIM, 13, "end"),
        txt(add(P, [0, 22]), "P", GLD, 13),
        cap(430, 330, "P is outside the triangle. D is on side BC, and E and F are on the extensions of AC and AB. Here BD/DC = 2/3, CE/EA = 1/2, and AF/FB = 3, so the product is still 1." + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // P = (2A + 3B + 4C)/9 on cevian AD, D = (3B + 4C)/7: BD/DC = 4/3 = [ABP]/[ACP].
    areas: (() => {
      const P = mul(add(add(mul(A, 2), mul(B, 3)), mul(C, 4)), 1 / 9), D = lineInt(A, P, B, C);
      const ar = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2;
      const ok = Math.abs(dist(B, D) / dist(D, C) - ar(A, B, P) / ar(A, C, P)) < 1e-9 && Math.abs(dist(B, D) / dist(D, C) - 4 / 3) < 1e-9;
      return wrap(430, 330, [
        poly([A, B, P], ACC, 1, ACCS), poly([A, C, P], GLD, 1, GLDS),
        poly([P, B, D], ACC, 1.2, "none", "4 3"), poly([P, C, D], GLD, 1.2, "none", "4 3"),
        ABC(), seg(A, D, DIM, 2), dot(P, DIM, 4), dot(D, DIM, 3.5),
        txt(add(P, [-12, 2]), "P", DIM, 13, "end"), txt(add(D, [0, 19]), "D", DIM, 13),
        txt(add(centroidOf(A, B, P), [0, 4]), "[ABP]", ACC, 12), txt(add(centroidOf(A, C, P), [0, 4]), "[ACP]", GLD, 12),
        cap(430, 330, "BD : DC is the ratio of [ABD] to [ACD], with apex A, and also of [PBD] to [PCD], with apex P (dashed). Subtracting the dashed triangles from the big ones leaves the same ratio, so BD : DC = [ABP] : [ACP], the two triangles on either side of AP." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- circle batch figures (four-kind conversion) ----
  // An arc of circle (c, R) from screen angle d1 to d2, increasing (clockwise on screen).
  const arcOn = (c, R, d1, d2, col, w = 4.5) => {
    const p1 = onC(c, R, d1), p2 = onC(c, R, d2), large = ((d2 - d1 + 360) % 360) > 180 ? 1 : 0;
    return `<path d="M ${pf(p1)} A ${R} ${R} 0 ${large} 1 ${pf(p2)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-opacity="0.8"/>`;
  };
  const angDeg = (V, P, Q) => {
    const a = sub(P, V), b = sub(Q, V);
    return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180 / Math.PI;
  };

  BODY["angle-chord-secant"] = {
    // Chords AC and BD cross at P; arcs AB = 90 and CD = 100 degrees, so angle APB = 95.
    inside: (() => {
      const O = [215, 150], R = 112;
      const A = onC(O, R, 200), B = onC(O, R, 290), C = onC(O, R, 20), D = onC(O, R, 120);
      const P = lineInt(A, C, B, D), ang = angDeg(P, A, B), ok = Math.abs(ang - 95) < 1e-6;
      return wrap(430, 300, [
        circ(O, R, FNT, 1.4), arcOn(O, R, 200, 290, ACC), arcOn(O, R, 20, 120, GLD),
        seg(A, C, DIM, 2), seg(B, D, DIM, 2), seg(B, C, DIM, 1.6, "5 4"),
        angleArc(P, A, B, 20, PUR), angleArc(B, D, C, 26, GLD), angleArc(C, B, A, 26, ACC),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 4), dot(P, PUR, 4),
        txt(away(A, O, 14), "A", DIM, 13), txt(away(B, O, 14), "B", DIM, 13), txt(away(C, O, 14), "C", DIM, 13), txt(away(D, O, 16), "D", DIM, 13),
        txt(add(P, [-16, -10]), "P", PUR, 13),
        txt(onC(O, R + 24, 245), "90°", ACC, 12.5), txt(onC(O, R + 24, 70), "100°", GLD, 12.5),
        cap(430, 300, `Chords AC and BD cross at P. The dashed chord BC makes angle APB an exterior angle of triangle PBC, so it is the sum of the inscribed angles at B and C, which are half of arc CD and half of arc AB: ½(90° + 100°) = ${ang.toFixed(0)}°.` + (ok ? "" : " MISMATCH"))
      ]);
    })(),
    // Secants P-A-B and P-C-D from outside: far arc BD = 120, near arc AC = 50, so angle P = 35.
    outside: (() => {
      const O = [318, 150], R = 92;
      const A = onC(O, R, 205), B = onC(O, R, 300), C = onC(O, R, 155), D = onC(O, R, 60);
      const P = lineInt(A, B, C, D), ang = angDeg(P, B, D), ok = Math.abs(ang - 35) < 1e-6;
      return wrap(430, 300, [
        circ(O, R, FNT, 1.4), arcOn(O, R, 300, 420, GLD), arcOn(O, R, 155, 205, ACC),
        seg(P, B, DIM, 2), seg(P, D, DIM, 2), seg(A, D, DIM, 1.6, "5 4"),
        angleArc(P, B, D, 34, PUR), angleArc(A, B, D, 22, GLD), angleArc(D, A, C, 24, ACC),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 4), dot(P, PUR, 4),
        txt(add(A, [-4, -12]), "A", DIM, 13), txt(away(B, O, 14), "B", DIM, 13), txt(add(C, [-4, 20]), "C", DIM, 13), txt(away(D, O, 16), "D", DIM, 13),
        txt(add(P, [-14, 5]), "P", PUR, 13),
        txt(onC(O, R - 26, 0), "120°", GLD, 12.5), txt(onC(O, R - 22, 180), "50°", ACC, 12),
        cap(430, 300, `Secants from P cut off a far arc BD and a near arc AC. The dashed chord AD makes the inscribed angle BAD, half the far arc, an exterior angle of triangle PAD, so angle P is that angle minus angle ADP, half the near arc: ½(120° − 50°) = ${ang.toFixed(0)}°.` + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  BODY["cyclic-equal-angles"] = {
    // A cyclic quadrilateral with diagonals meeting at P; triangles PAB and PDC are similar.
    bowtie: (() => {
      const O = [215, 150], R = 115;
      const A = onC(O, R, 200), B = onC(O, R, 275), C = onC(O, R, 345), D = onC(O, R, 110);
      const P = lineInt(A, C, B, D);
      const ok = Math.abs(angDeg(A, B, C) - angDeg(D, B, C)) < 1e-6 && Math.abs(angDeg(B, A, D) - angDeg(C, A, D)) < 1e-6 &&
                 Math.abs(dist(P, A) * dist(P, C) - dist(P, B) * dist(P, D)) < 1e-6;
      return wrap(430, 300, [
        circ(O, R, FNT, 1.4),
        poly([A, B, P], ACC, 1.4, ACCS), poly([D, C, P], GLD, 1.4, GLDS),
        seg(A, B, DIM, 2), seg(B, C, DIM, 2), seg(C, D, DIM, 2), seg(D, A, DIM, 2), seg(A, C, DIM, 1.8), seg(B, D, DIM, 1.8),
        angleArc(A, B, C, 26, PUR), angleArc(D, B, C, 26, PUR),
        angleArc(B, A, D, 22, ORG, true), angleArc(C, A, D, 22, ORG, true),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 4), dot(P, DIM, 3.5),
        txt(away(A, O, 14), "A", DIM, 13), txt(away(B, O, 14), "B", DIM, 13), txt(away(C, O, 14), "C", DIM, 13), txt(away(D, O, 16), "D", DIM, 13),
        txt(add(P, [14, 4]), "P", DIM, 13, "start"),
        cap(430, 300, "Angles BAC and BDC stand on arc BC, and angles ABD and ACD on arc AD, so triangles PAB (blue) and PDC (gold) have two equal angles and are similar. Their ratios give PA · PC = PB · PD, the chord form of power of a point." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // Two circles resting on a line and touching: contact points are 2√(Rr) apart.
  BODY["tangent-circles"].floor = (() => {
    const R = 90, r = 40, y0 = 250, x1 = 120, gap = 2 * Math.sqrt(R * r), x2 = x1 + gap;
    const O1 = [x1, y0 - R], O2 = [x2, y0 - r], Q = [x1, y0 - r];
    const ok = Math.abs(dist(O1, O2) - (R + r)) < 1e-6;
    return wrap(430, 290, [
      seg([20, y0], [410, y0], DIM, 1.8),
      circ(O1, R, FNT, 1.5), circ(O2, r, FNT, 1.5),
      seg(O1, O2, ACC, 2.2), seg(O1, [x1, y0], DIM, 1.4, "4 4"), seg(O2, [x2, y0], DIM, 1.4, "4 4"),
      seg(Q, O2, GLD, 2.2), seg(O1, Q, PUR, 2.2), rightAngle(Q, O2, O1, 9),
      dot(O1, DIM, 4), dot(O2, DIM, 4), dot([x1, y0], DIM, 3.5), dot([x2, y0], DIM, 3.5),
      txt(add(mid(O1, O2), [-3, -7]), "R + r", ACC, 13, "start"), txt(add(mid(O1, Q), [-8, 4]), "R − r", PUR, 13, "end"),
      txt(add(mid(Q, O2), [9, 38]), "2√(Rr)", GLD, 13),
      txt(add(O1, [-12, -6]), "R", DIM, 12, "end"), txt(add(O2, [10, -6]), "r", DIM, 12, "start"),
      cap(430, 290, "Circles resting on a line and touching each other have centers R + r apart and heights differing by R − r. The horizontal leg of the right triangle is the distance between the contact points, √((R + r)² − (R − r)²) = 2√(Rr)." + (ok ? "" : " MISMATCH"))
    ]);
  })();

  // A chord of the outer circle tangent to the inner one: R = 110, r = 66, half chord 88.
  BODY["circle-basics"].annulus = (() => {
    const O = [215, 150], R = 110, r = 66, h = Math.sqrt(R * R - r * r);
    const T = [O[0], O[1] + r], A = [O[0] - h, T[1]], B = [O[0] + h, T[1]];
    const ok = Math.abs(dist(O, A) - R) < 1e-6 && Math.abs(h - 88) < 1e-9;
    return wrap(430, 290, [
      circ(O, R, GLD, 1.6, GLDS), circ(O, r, FNT, 1.5, "var(--bg)"),
      seg(A, B, ACC, 2.4), seg(O, T, DIM, 1.8), seg(O, A, DIM, 1.6, "5 4"), rightAngle(T, B, O, 9),
      dot(O, DIM, 4), dot(T, DIM, 3.5), dot(A, ACC, 4), dot(B, ACC, 4),
      txt(add(O, [0, -10]), "O", DIM, 13), txt(add(mid(O, T), [8, 4]), "r", DIM, 13, "start"),
      txt(add(mid(O, A), [-6, -8]), "R", DIM, 13, "end"), txt(add(mid(A, T), [0, 18]), "c/2", ACC, 13),
      cap(430, 290, "A chord of the outer circle tangent to the inner one is bisected at the touch point, so (c/2)² = R² − r². The ring's area π(R² − r²) is therefore π(c/2)², the area of the circle with that chord as diameter, whatever the two radii are." + (ok ? "" : " MISMATCH"))
    ]);
  })();

  // External common tangent of circles r1 = 70, r2 = 35 with centers 200 apart.
  BODY["tangent-facts"].belt = (() => {
    const O1 = [110, 170], O2 = [310, 170], r1 = 70, r2 = 35, d = 200;
    const nx = -(r1 - r2) / d, ny = Math.sqrt(1 - nx * nx), n = [nx, ny];
    const T1 = sub(O1, mul(n, r1)), T2 = sub(O2, mul(n, r2)), Q = sub(O1, mul(n, r1 - r2));
    const L = Math.sqrt(d * d - (r1 - r2) ** 2), ok = Math.abs(dist(T1, T2) - L) < 1e-6 && Math.abs(dist(Q, O2) - L) < 1e-6;
    return wrap(430, 280, [
      circ(O1, r1, FNT, 1.5), circ(O2, r2, FNT, 1.5),
      seg(add(T1, mul(sub(T1, T2), 0.15)), add(T2, mul(sub(T2, T1), 0.15)), DIM, 1.8),
      seg(T1, T2, ACC, 2.6), seg(O1, T1, DIM, 1.6), seg(O2, T2, DIM, 1.6),
      seg(O2, Q, GLD, 2, "6 4"), seg(O1, O2, DIM, 1.6, "4 4"),
      rightAngle(T1, T2, O1, 9), rightAngle(T2, T1, O2, 9), rightAngle(Q, O2, O1, 8, GLD),
      dot(O1, DIM, 4), dot(O2, DIM, 4), dot(T1, ACC, 4), dot(T2, ACC, 4), dot(Q, GLD, 3.5),
      txt(add(O1, [-6, 18]), "O₁", DIM, 13), txt(add(O2, [6, 18]), "O₂", DIM, 13),
      txt(add(mid(O1, O2), [0, 18]), "d", DIM, 13), txt(add(mid(T1, T2), [0, -12]), "L", ACC, 14),
      txt(add(mid(O1, Q), [-10, 4]), "r₁ − r₂", GLD, 12, "end"),
      cap(430, 280, "Both radii to an external common tangent are perpendicular to it, so sliding the tangent down by r₂ (dashed gold) leaves a right triangle with hypotenuse d and legs L and r₁ − r₂. So L = √(d² − (r₁ − r₂)²); for the internal tangent the leg becomes r₁ + r₂." + (ok ? "" : " MISMATCH"))
    ]);
  })();

  // ---- new method cards: reflecting across a line, unfolding a surface, the tangency equation ----
  // A = (1, 3), B = (7, 5) above the x-axis; the image A' = (1, -3) and the straight segment A'B
  // cross the axis at P = (13/4, 0), and A'B = 10.
  DIAGRAMS["reflect-across-the-line"] = [(() => {
    const k = 30, P0 = [60, 185], Q = (x, y) => [P0[0] + k * x, P0[1] - k * y];
    const A = Q(1, 3), B = Q(7, 5), A2 = Q(1, -3), P = Q(13 / 4, 0), X = Q(4.6, 0);
    const ok = Math.abs(dist(A2, B) - 10 * k) < 1e-6 && Math.abs(dist(A, P) + dist(P, B) - dist(A2, B)) < 1e-6;
    return wrap(430, 300, [
      seg(Q(-0.8, 0), Q(10.5, 0), DIM, 2),
      seg(A, P, ACC, 2.6), seg(P, B, ACC, 2.6), seg(A2, P, ACC, 1.8, "6 4"), seg(A, A2, FNT, 1.4, "3 4"),
      seg(A, X, FNT, 1.4), seg(X, B, FNT, 1.4),
      angleArc(P, Q(0, 0), A, 22, GLD), angleArc(P, Q(10, 0), B, 22, GLD),
      dot(A, DIM, 4.5), dot(B, DIM, 4.5), dot(A2, ACC, 4.5), dot(P, GLD, 4.5), dot(X, FNT, 3.5),
      txt(add(A, [-10, -8]), "A", DIM, 13, "end"), txt(add(B, [9, 12]), "B", DIM, 13, "start"),
      txt(add(A2, [-10, 6]), "A′", ACC, 13, "end"), txt(add(P, [0, 20]), "P", GLD, 13), txt(add(X, [0, 20]), "X", FNT, 12),
      cap(430, 300, "Every point of the line is as far from A as from its mirror image A′, so the path A → P → B has the same length as A′ → P → B. That is shortest when straight, so the best P is where A′B crosses the line, and the two parts of the path make equal angles with it. Any other point X gives a longer path (faint)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // A 1 x 2 x 4 box: the faces of widths 1 and 2 laid side by side make a 3 x 4 rectangle whose
  // diagonal 5 is the shortest corner-to-corner surface path; the other unfoldings give
  // sqrt(29) and sqrt(37).
  DIAGRAMS["unfold-the-surface"] = [(() => {
    const k = 52, O = [120, 250], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
    const L = Math.hypot(3, 4), ok = Math.abs(L - 5) < 1e-12 && Math.sqrt(29) > 5 && Math.sqrt(37) > 5;
    return wrap(430, 290, [
      poly([Q(0, 0), Q(1, 0), Q(1, 4), Q(0, 4)], DIM, 1.8, ACCS), poly([Q(1, 0), Q(3, 0), Q(3, 4), Q(1, 4)], DIM, 1.8, GLDS),
      seg(Q(0, 0), Q(3, 4), ACC, 2.8),
      dot(Q(0, 0), DIM, 4.5), dot(Q(3, 4), DIM, 4.5),
      txt(add(Q(0.5, 0), [0, 18]), "1", DIM, 13), txt(add(Q(2, 0), [0, 18]), "2", DIM, 13), txt(add(Q(3, 2), [10, 4]), "4", DIM, 13, "start"),
      txt(add(Q(0, 0), [-8, 4]), "start", DIM, 12, "end"), txt(add(Q(3, 4), [8, 4]), "end", DIM, 12, "start"),
      txt(add(Q(1.5, 2), [-14, -6]), "5", ACC, 15, "end"),
      cap(430, 290, "Opposite corners of a 1 × 2 × 4 box. Laying the 1 × 4 and 2 × 4 faces flat side by side makes a 3 × 4 rectangle, and the shortest surface path is its diagonal, √(3² + 4²) = 5. The other two unfoldings give √29 and √37, so 5 is the answer." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // A ball leaves the corner (0, 0) of a 3 x 2 table in the direction (1, 1). Folded, it bounces
  // at (2, 2), (3, 1) and (2, 0) and ends at the corner (0, 2); unfolded, it is the straight segment
  // from (0, 0) to (6, 6) through a 2 x 3 block of copies, length 6 sqrt 2 both ways.
  DIAGRAMS["unfold-the-bounces"] = [(() => {
    const k = 34, O1 = [38, 222], T = (x, y) => [O1[0] + k * x, O1[1] - k * y];
    const O2 = [210, 250], U = (x, y) => [O2[0] + 34 * x, O2[1] - 34 * y];
    const bounce = [[0, 0], [2, 2], [3, 1], [2, 0], [0, 2]];
    let folded = 0; for (let i = 1; i < bounce.length; i++) folded += Math.hypot(bounce[i][0] - bounce[i - 1][0], bounce[i][1] - bounce[i - 1][1]);
    const ok = Math.abs(folded - 6 * Math.SQRT2) < 1e-9 && 6 % 3 === 0 && 6 % 2 === 0 && [1, 2, 3, 4, 5].every(t => t % 3 !== 0 || t % 2 !== 0);
    const grid = [];
    for (let i = 0; i <= 2; i++) grid.push(seg(U(3 * i, 0), U(3 * i, 6), i % 2 ? FNT : DIM, 1.4));
    for (let j = 0; j <= 3; j++) grid.push(seg(U(0, 2 * j), U(6, 2 * j), j % 3 ? FNT : DIM, 1.4));
    const path = [];
    for (let i = 1; i < bounce.length; i++) path.push(seg(T(...bounce[i - 1]), T(...bounce[i]), ACC, 2.4));
    return wrap(430, 330, [
      poly([T(0, 0), T(3, 0), T(3, 2), T(0, 2)], DIM, 1.8, ACCS), ...path,
      ...[1, 2, 3].map(i => dot(T(...bounce[i]), GLD, 4)), dot(T(0, 0), DIM, 4.5), dot(T(0, 2), ACC, 5),
      txt(add(T(0, 0), [0, 18]), "start", DIM, 12), txt(add(T(0, 2), [0, -10]), "end", ACC, 12),
      txt(add(T(1.5, 0), [0, 34]), "the table, folded", DIM, 12),
      poly([U(0, 0), U(3, 0), U(3, 2), U(0, 2)], DIM, 1.2, ACCS), ...grid,
      seg(U(0, 0), U(6, 6), ACC, 2.6),
      ...[[2, 2], [3, 3], [4, 4]].map(p => dot(U(...p), GLD, 4)), dot(U(0, 0), DIM, 4.5), dot(U(6, 6), ACC, 5),
      txt(add(U(6, 6), [-8, -8]), "(6, 6)", ACC, 12, "end"), txt(add(U(3, 0), [0, 18]), "copies, unfolded", DIM, 12),
      cap(430, 330, "Reflect the table, not the ball. In the copies the path is the straight line from (0, 0) in the direction (1, 1); it first meets a corner of a copy, a point (3m, 2n), at (6, 6). It crosses three grid lines on the way (x = 3, y = 2, y = 4), the three bounces, and both paths have length 6√2. Since m = 2 is even and n = 3 is odd, the ball ends at the corner (0, 2)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["tangency-equation"] = DIAGRAMS["tangency-condition"];

  // ---- Quadrilateral Inscribed in a Circle (pattern hub) ----
  // The hidden circle: right angles at B and D over the same segment AC put both on the circle
  // with diameter AC (Thales), so ABCD is cyclic. AB = 5, BC = 12, AC = 13, AD = CD.
  DIAGRAMS["cyclic-quadrilateral"] = [(() => {
    const k = 22, O = [215, 158], R = 6.5 * k;
    const A = [O[0] - R, O[1]], C = [O[0] + R, O[1]];
    const bx = 25 / 13, by = Math.sqrt(25 - bx * bx);
    const B = [A[0] + k * bx, O[1] + k * by], D = [O[0], O[1] - R];
    const ok = Math.abs(dist(A, B) - 5 * k) < 1e-6 && Math.abs(dist(B, C) - 12 * k) < 1e-6 && Math.abs(dist(O, B) - R) < 1e-6;
    return wrap(430, 310, [
      circ(O, R, ACC, 1.6, "none", "6 5"),
      poly([A, B, C, D], DIM, 2, ACCS), seg(A, C, GLD, 2.2),
      rightAngle(B, A, C, 11, DIM), rightAngle(D, A, C, 11, DIM),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 4), dot(O, GLD, 3.5),
      txt(add(A, [-12, 5]), "A", DIM, 13, "end"), txt(add(C, [12, 5]), "C", DIM, 13, "start"),
      txt(add(B, [0, 20]), "B", DIM, 13), txt(add(D, [12, 2]), "D", DIM, 13, "start"),
      cap(430, 310, "A hidden circle: the right angles at B and D both stand on AC, so B and D lie on the circle with diameter AC (dashed), and ABCD is cyclic. From there every cyclic fact applies, such as Ptolemy's Theorem for the diagonal BD." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["cyclic-quadrilateral"] = {
    // The toolkit on one figure: A + C = 180 degrees, angle BAC = angle BDC, and PA * PC = PB * PD.
    toolkit: (() => {
      const O = [215, 150], R = 115;
      const A = onC(O, R, 205), B = onC(O, R, 290), C = onC(O, R, 350), D = onC(O, R, 120);
      const P = lineInt(A, C, B, D);
      const sup = angDeg(A, B, D) + angDeg(C, B, D), eq = Math.abs(angDeg(A, B, C) - angDeg(D, B, C));
      const pw = Math.abs(dist(P, A) * dist(P, C) - dist(P, B) * dist(P, D));
      const ok = Math.abs(sup - 180) < 1e-6 && eq < 1e-6 && pw < 1e-6;
      return wrap(430, 300, [
        circ(O, R, FNT, 1.4),
        poly([A, B, C, D], DIM, 2), seg(A, C, DIM, 1.6), seg(B, D, DIM, 1.6),
        angleArc(A, B, D, 20, GLD), angleArc(C, D, B, 20, GLD, true),
        angleArc(A, B, C, 34, PUR), angleArc(D, B, C, 34, PUR),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 4), dot(P, ACC, 4),
        txt(away(A, O, 14), "A", DIM, 13), txt(away(B, O, 14), "B", DIM, 13), txt(away(C, O, 14), "C", DIM, 13), txt(away(D, O, 16), "D", DIM, 13),
        txt(add(P, [12, -8]), "P", ACC, 13, "start"),
        cap(430, 300, "Three facts that hold at once. The gold angles at A and C are supplementary (single and double arcs). The purple angles BAC and BDC are equal, since both stand on arc BC. And the diagonals cut each other so that PA · PC = PB · PD. Ptolemy's Theorem and Brahmagupta's Formula complete the toolkit." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Joining the centers of tangent circles ----
  // Radii 1, 2, 3, mutually externally tangent: center distances 3, 4, 5, a right triangle.
  DIAGRAMS["triangle-of-centers"] = [(() => {
    const k = 30, B0 = [130, 248], Q = (x, y) => [B0[0] + k * x, B0[1] - k * y];
    const O1 = Q(0, 0), O2 = Q(3, 0), O3 = Q(0, 4);
    const ok = Math.abs(dist(O1, O2) - 3 * k) < 1e-9 && Math.abs(dist(O1, O3) - 4 * k) < 1e-9 && Math.abs(dist(O2, O3) - 5 * k) < 1e-9;
    const t12 = lerp(O1, O2, 1 / 3), t13 = lerp(O1, O3, 1 / 4), t23 = lerp(O2, O3, 2 / 5);
    return wrap(430, 320, [
      circ(O1, k, FNT, 1.5), circ(O2, 2 * k, FNT, 1.5), circ(O3, 3 * k, FNT, 1.5),
      poly([O1, O2, O3], ACC, 2.2, ACCS), rightAngle(O1, O2, O3, 11, ACC),
      dot(O1, DIM, 4), dot(O2, DIM, 4), dot(O3, DIM, 4), dot(t12, GLD, 3.5), dot(t13, GLD, 3.5), dot(t23, GLD, 3.5),
      txt(add(mid(O1, O2), [17, 14]), "1 + 2 = 3", ACC, 12.5), txt(add(mid(O1, O3), [-10, 0]), "1 + 3 = 4", ACC, 12.5, "end"),
      txt(add(mid(O2, O3), [23, 18]), "2 + 3 = 5", ACC, 12.5, "start"),
      cap(430, 320, "Circles of radii 1, 2, and 3 touching from outside. Each touch point (gold) lies on the line of centers, so the centers are 3, 4, and 5 apart, and the triangle they form is a right triangle with the right angle at the smallest circle." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Several tangent circles (pattern hub) ----
  // Three unit circles mutually tangent inside a circle of radius 1 + 2/sqrt(3).
  DIAGRAMS["tangent-circle-packing"] = [(() => {
    const k = 52, O = [215, 160], R = (1 + 2 / Math.sqrt(3)) * k, c = 2 / Math.sqrt(3) * k;
    const C = [-90, 30, 150].map(d => onC(O, c, d));
    const ok = Math.abs(dist(C[0], C[1]) - 2 * k) < 1e-9 && Math.abs(dist(O, C[0]) + k - R) < 1e-9;
    return wrap(430, 320, [
      circ(O, R, DIM, 1.6), ...C.map(p => circ(p, k, FNT, 1.5)),
      poly(C, ACC, 2, ACCS), ...C.map(p => seg(O, p, GLD, 1.6, "5 4")),
      ...C.map(p => dot(p, DIM, 3.5)), dot(O, GLD, 4),
      txt(add(mid(C[1], C[2]), [0, 18]), "2", ACC, 13),
      cap(430, 320, "Three unit circles touching each other inside a larger circle. Joining the centers gives an equilateral triangle of side 2, and the large circle's radius is 1 plus the distance from the triangle's center to a vertex: 1 + 2/√3." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["tangent-circle-packing"] = {
    // A circle wedged in a semicircle-style arbelos: radii 10 (outer), 4 and 6 (on a diameter), and 60/19.
    arbelos: (() => {
      const k = 18, O = [215, 225], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
      const semi = (c, rr, col, w) => `<path d="M ${pf([c[0] - rr, c[1]])} A ${rr} ${rr} 0 0 1 ${pf([c[0] + rr, c[1]])}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
      const A = Q(-6, 0), B = Q(4, 0), r = 60 / 19, P = Q(-50 / 19, 120 / 19);
      const ok = Math.abs(dist(P, O) + r * k - 10 * k) < 1e-6 && Math.abs(dist(P, A) - (4 + r) * k) < 1e-6 && Math.abs(dist(P, B) - (6 + r) * k) < 1e-6;
      return wrap(430, 300, [
        semi(O, 10 * k, DIM, 1.6), semi(A, 4 * k, FNT, 1.5), semi(B, 6 * k, FNT, 1.5), seg(Q(-10, 0), Q(10, 0), DIM, 1.6), circ(P, r * k, GLD, 1.8),
        seg(O, P, ACC, 1.6, "5 4"), seg(A, P, ACC, 1.6, "5 4"), seg(B, P, ACC, 1.6, "5 4"),
        dot(O, DIM, 3.5), dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(P, GLD, 4),
        txt(add(O, [0, 18]), "O", DIM, 13), txt(add(A, [0, 18]), "A", DIM, 13), txt(add(B, [0, 18]), "B", DIM, 13), txt(add(P, [0, -12]), "P", GLD, 13),
        cap(430, 300, "A circle wedged in an arbelos, between a semicircle and the two smaller semicircles on its diameter. Its center P is pinned by three center distances (dashed): R − r to the outer center O and the sums of radii to A and B. Subtracting the squared distance equations in pairs leaves linear equations for P." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Two right triangles sharing a leg ----
  // Circles of radii 10 and 17 with centers 21 apart: the common chord's midpoint is 6 and 15
  // from the centers, and the half chord is 8 in both right triangles.
  DIAGRAMS["shared-leg-pythagoras"] = [(() => {
    const k = 8, O1 = [100, 160], O2 = [100 + 21 * k, 160], M = [100 + 6 * k, 160], T = [M[0], 160 - 8 * k], U = [M[0], 160 + 8 * k];
    const ok = Math.abs(dist(O1, T) - 10 * k) < 1e-9 && Math.abs(dist(O2, T) - 17 * k) < 1e-9;
    return wrap(430, 320, [
      circ(O1, 10 * k, FNT, 1.5), circ(O2, 17 * k, FNT, 1.5),
      seg(T, U, GLD, 2.4), seg(O1, O2, DIM, 1.6),
      poly([O1, M, T], ACC, 1.6, ACCS), poly([O2, M, T], PUR, 1.6, "rgba(155,93,229,0.10)"), rightAngle(M, O2, T, 9),
      dot(O1, DIM, 4), dot(O2, DIM, 4), dot(T, GLD, 4), dot(M, DIM, 3.5),
      txt(add(mid(O1, M), [0, 18]), "6", ACC, 13), txt(add(mid(M, O2), [0, 18]), "15", PUR, 13),
      txt(add(mid(M, T), [8, 4]), "8", GLD, 13, "start"),
      txt(add(mid(O1, T), [-10, -4]), "10", ACC, 13, "end"), txt(add(mid(O2, T), [10, -6]), "17", PUR, 13, "start"),
      cap(430, 320, "The common chord's half (gold) is a leg of two right triangles. Setting h² = 10² − d² equal to 17² − (21 − d)² cancels d², leaving 42d = 252, so d = 6 and h = 8." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["shared-leg-pythagoras"] = {
    // The 13-14-15 triangle: the altitude to the side 14 lands 5 from one end and has length 12.
    altitude: (() => {
      const k = 20, O = [75, 260], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
      const B = Q(0, 0), C = Q(14, 0), A = Q(5, 12), D = Q(5, 0);
      const ok = Math.abs(dist(A, B) - 13 * k) < 1e-9 && Math.abs(dist(A, C) - 15 * k) < 1e-9;
      return wrap(430, 300, [
        poly([A, B, D], ACC, 1.8, ACCS), poly([A, D, C], PUR, 1.8, "rgba(155,93,229,0.10)"), seg(A, D, GLD, 2.4), rightAngle(D, C, A, 9),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 3.5),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
        txt(add(mid(A, B), [-10, 0]), "13", ACC, 13, "end"), txt(add(mid(A, C), [10, 0]), "15", PUR, 13, "start"),
        txt(add(mid(B, D), [0, 18]), "x = 5", ACC, 12.5), txt(add(mid(D, C), [0, 18]), "14 − x = 9", PUR, 12.5), txt(add(mid(A, D), [8, 4]), "h = 12", GLD, 12.5, "start"),
        cap(430, 300, "The altitude splits the 13-14-15 triangle into two right triangles sharing h. From 13² − x² = 15² − (14 − x)² the squares x² cancel, giving 169 = 29 + 28x, so x = 5 and h = 12." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Point inside an equilateral triangle (pattern hub) ----
  DIAGRAMS["point-in-equilateral"] = [(() => {
    const s = 260, B = [85, 270], C = [85 + s, 270], A = [85 + s / 2, 270 - s * Math.sqrt(3) / 2], P = [190, 205];
    const F = [foot(P, B, C), foot(P, C, A), foot(P, A, B)], alt = s * Math.sqrt(3) / 2;
    const ok = Math.abs(dist(P, F[0]) + dist(P, F[1]) + dist(P, F[2]) - alt) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2),
      seg(P, A, ACC, 2), seg(P, B, ACC, 2), seg(P, C, ACC, 2),
      ...F.map(f => seg(P, f, GLD, 1.8, "5 4")), rightAngle(F[0], C, P, 8), rightAngle(F[1], A, P, 8), rightAngle(F[2], B, P, 8),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(P, ACC, 4.5),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"), txt(add(P, [12, -6]), "P", ACC, 13, "start"),
      cap(430, 300, "Two kinds of data about one interior point. Distances to the vertices (blue) call for a rotation, which brings them into one triangle. Distances to the sides (dashed gold) always add up to the altitude, whatever the point." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["point-in-equilateral"] = {
    // Before and after a 60-degree turn about B, drawn to scale for PA = 5, PB = 12, PC = 13
    // (side sqrt(169 + 60 sqrt 3)). The turn sends A to C and P to P'; PP'C is a 12-5-13 right triangle.
    three: (() => {
      const s = Math.sqrt(169 + 60 * Math.sqrt(3)), L = 170, k = L / s, h = L * Math.sqrt(3) / 2;
      const x = (s * s - 25) / (2 * s), y = Math.sqrt(144 - x * x);
      const panel = (ox) => {
        const B = [ox, 200], C = [ox + L, 200], A = [ox + L / 2, 200 - h], P = [ox + k * x, 200 - k * y];
        const rot = (q) => { const v = sub(q, B), a = -Math.PI / 3; return add(B, [v[0] * Math.cos(a) + v[1] * Math.sin(a), -v[0] * Math.sin(a) + v[1] * Math.cos(a)]); };
        return { A, B, C, P, P2: rot(P), A2: rot(A) };
      };
      const L1 = panel(24), R = panel(236);
      const u = (a, b) => dist(a, b) / k;
      const ok = Math.abs(u(L1.P, L1.A) - 5) < 1e-6 && Math.abs(u(L1.P, L1.B) - 12) < 1e-6 && Math.abs(u(L1.P, L1.C) - 13) < 1e-6 &&
        dist(R.A2, R.C) < 1e-6 && Math.abs(u(R.P2, R.C) - 5) < 1e-6 && Math.abs(u(R.P, R.P2) - 12) < 1e-6 &&
        Math.abs(angDeg(R.P2, R.P, R.C) - 90) < 1e-6 && Math.abs(angDeg(R.P2, R.B, R.C) - 150) < 1e-6 && Math.abs(angDeg(L1.P, L1.A, L1.B) - 150) < 1e-6;
      const lab = (Q, d, t, c, anchor) => txt(add(Q, d), t, c, 12.5, anchor);
      return wrap(430, 262, [
        txt([24 + L / 2, 18], "before", FNT, 12.5), txt([236 + L / 2, 18], "after a 60° turn about B", FNT, 12.5),
        // before
        poly([L1.A, L1.B, L1.C], DIM, 1.8),
        poly([L1.A, L1.B, L1.P], "none", 0, ACCS),
        seg(L1.P, L1.A, ACC, 2.4), seg(L1.P, L1.B, GLD, 2.4), seg(L1.P, L1.C, PUR, 2.4),
        dot(L1.A, DIM, 3.5), dot(L1.B, DIM, 3.5), dot(L1.C, DIM, 3.5), dot(L1.P, DIM, 4),
        lab(L1.A, [0, -9], "A", DIM), lab(L1.B, [-8, 5], "B", DIM, "end"), lab(L1.C, [8, 5], "C", DIM, "start"), lab(L1.P, [9, -6], "P", DIM, "start"),
        lab(mid(L1.P, L1.A), [-9, 2], "5", ACC, "end"), lab(mid(L1.P, L1.B), [-6, -6], "12", GLD, "end"), lab(mid(L1.P, L1.C), [8, -2], "13", PUR, "start"),
        // after
        poly([R.A, R.B, R.C], FNT, 1.4),
        poly([R.C, R.B, R.P2], "none", 0, ACCS),
        poly([R.P, R.P2, R.C], "none", 0, "rgba(155,93,229,0.14)"),
        seg(R.P2, R.C, ACC, 2.4), seg(R.B, R.P2, GLD, 2.4, "6 4"), seg(R.B, R.P, GLD, 2.4), seg(R.P, R.P2, GLD, 2.4), seg(R.P, R.C, PUR, 2.4),
        angleArc(R.B, R.P2, R.P, 24, DIM), rightAngle(R.P2, R.P, R.C, 10, DIM),
        dot(R.A, FNT, 3.5), dot(R.B, DIM, 3.5), dot(R.C, DIM, 3.5), dot(R.P, DIM, 4), dot(R.P2, PUR, 4),
        lab(R.A, [0, -9], "A", FNT), lab(R.B, [-8, 5], "B", DIM, "end"), lab(R.C, [8, 5], "C", DIM, "start"), lab(R.P, [-8, -6], "P", DIM, "end"), lab(R.P2, [0, 18], "P′", PUR),
        lab(R.B, [30, -4], "60°", DIM, "start"),
        lab(mid(R.P2, R.C), [6, 14], "5", ACC, "start"), lab(mid(R.P, R.P2), [-10, 6], "12", GLD, "end"), lab(mid(R.B, R.P), [-6, -6], "12", GLD, "end"), lab(mid(R.P, R.C), [10, -4], "13", PUR, "start"),
        cap(430, 262, "Before: P is inside with PA = 5, PB = 12, PC = 13, and triangle ABP (shaded blue) holds two of the distances. After: the 60° turn about B carries A to C, so triangle ABP lands on CBP′. Lengths are kept, so P′C = PA = 5, and BP′ = BP = 12 with a 60° angle at B, which makes triangle BPP′ equilateral and PP′ = 12. Now triangle PP′C (purple) has sides 12, 5, 13, so the key observation is its right angle at P′. Then ∠BP′C = 60° + 90° = 150°, and since the turn carried angle APB onto angle CP′B, ∠APB = 150°." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Right triangle with the altitude to the hypotenuse (pattern hub) ----
  DIAGRAMS["right-triangle-altitude"] = [(() => {
    const O = [215, 240], R = 150, A = [O[0] - R, O[1]], B = [O[0] + R, O[1]], C = onC(O, R, 238), D = [C[0], O[1]];
    const ok = Math.abs((dist(A, D) * dist(D, B)) - dist(C, D) ** 2) < 1e-6;
    const arc = `<path d="M ${pf(A)} A ${R} ${R} 0 0 1 ${pf(B)}" fill="none" stroke="${FNT}" stroke-width="1.5"/>`;
    return wrap(430, 290, [
      arc, seg(A, B, DIM, 1.8), poly([A, C, B], DIM, 2), seg(C, D, GLD, 2.4), seg(O, C, FNT, 1.4, "4 4"),
      rightAngle(C, A, B, 10, DIM), rightAngle(D, B, C, 9),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 3.5), dot(O, DIM, 3),
      txt(add(A, [-8, 16]), "A", DIM, 13), txt(add(B, [8, 16]), "B", DIM, 13), txt(add(C, [-6, -10]), "C", DIM, 13), txt(add(D, [0, 18]), "D", DIM, 13),
      txt(add(mid(A, D), [0, 18]), "p", ACC, 14), txt(add(mid(D, B), [0, 18]), "q", ACC, 14), txt(add(mid(C, D), [8, 4]), "h", GLD, 14, "start"),
      cap(430, 290, "The hidden form: any point C on a semicircle sees the diameter AB at a right angle, so dropping the perpendicular CD builds the altitude configuration, with h² = pq. The dashed radius shows the median to the hypotenuse is half of AB." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["right-triangle-altitude"] = {
    copies: (() => {
      const C = [90, 230], A = [90, 60], B = [380, 230], D = foot(C, A, B);
      const ok = Math.abs(dist(C, D) ** 2 - dist(A, D) * dist(D, B)) < 1e-6;
      return wrap(430, 280, [
        poly([C, A, D], ACC, 1.8, ACCS), poly([C, D, B], PUR, 1.8, "rgba(155,93,229,0.10)"), seg(C, D, GLD, 2.4),
        rightAngle(C, A, B, 10, DIM), rightAngle(D, B, C, 9),
        angleArc(A, C, B, 22, ORG), angleArc(C, D, B, 30, ORG),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 3.5),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [10, 6]), "B", DIM, 13, "start"), txt(add(C, [-10, 6]), "C", DIM, 13, "end"), txt(add(D, [6, -10]), "D", DIM, 13, "start"),
        txt(add(mid(C, A), [-10, 0]), "b", DIM, 14, "end"), txt(add(mid(C, B), [0, 18]), "a", DIM, 14), txt(add(mid(C, D), [10, 6]), "h", GLD, 14, "start"),
        cap(430, 280, "The altitude from the right angle makes two triangles (blue and purple), each sharing an acute angle with the whole, so all three are similar. The marked angles at A and at C (between CD and CB) are equal, which gives h² = AD · DB, and each leg is the geometric mean of the hypotenuse and the piece next to it." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Acute, right, or obtuse from the sides ----
  // Base AB = 10 with C at three heights above the midpoint region: c^2 vs a^2 + b^2.
  DIAGRAMS["triangle-type-by-sides"] = [(() => {
    const k = 13, parts = [], cases = [["acute", 7.5, ACC], ["right", 5, GLD], ["obtuse", 2.5, PUR]];
    let ok = true;
    cases.forEach(([name, h, col], i) => {
      const ox = 22 + i * 138, A = [ox, 200], B = [ox + 10 * k, 200], C = [ox + 5 * k, 200 - h * k];
      const a2 = dist(B, C) ** 2, b2 = dist(A, C) ** 2, c2 = dist(A, B) ** 2, s = Math.sign(Math.round((a2 + b2 - c2) * 1000));
      if (s !== [1, 0, -1][i]) ok = false;
      parts.push(poly([A, B, C], col, 2, i === 0 ? ACCS : i === 1 ? GLDS : "rgba(155,93,229,0.10)"), dot(C, col, 3.5));
      parts.push(txt([ox + 5 * k, 228], name, col, 13), txt([ox + 5 * k, 246], ["c² < a² + b²", "c² = a² + b²", "c² > a² + b²"][i], DIM, 11.5));
    });
    parts.push(cap(430, 260, "The same base c with the opposite vertex moving closer: the angle at C is acute, right, or obtuse exactly as c² is less than, equal to, or greater than a² + b²." + (ok ? "" : " MISMATCH")));
    return wrap(430, 260, parts);
  })()];
  BODY["triangle-type-by-sides"] = {
    // Circle on diameter AB: C inside -> obtuse, on -> right, outside -> acute.
    thales: (() => {
      const O = [215, 170], R = 110, A = [O[0] - R, O[1]], B = [O[0] + R, O[1]];
      const Cin = [O[0] + 20, O[1] - 60], Con = onC(O, R, 250), Cout = [O[0] - 30, O[1] - 140];
      const ang = (C) => angDeg(C, A, B);
      const ok = ang(Cin) > 90 && Math.abs(ang(Con) - 90) < 1e-6 && ang(Cout) < 90;
      return wrap(430, 300, [
        circ(O, R, FNT, 1.5, "none", "6 5"), seg(A, B, DIM, 2.2),
        seg(A, Cin, PUR, 1.6), seg(B, Cin, PUR, 1.6), seg(A, Con, GLD, 1.6), seg(B, Con, GLD, 1.6), seg(A, Cout, ACC, 1.6), seg(B, Cout, ACC, 1.6),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(Cin, PUR, 4), dot(Con, GLD, 4), dot(Cout, ACC, 4),
        txt(add(A, [-10, 5]), "A", DIM, 13, "end"), txt(add(B, [10, 5]), "B", DIM, 13, "start"),
        txt(add(Cin, [26, -40]), "inside: obtuse", PUR, 12, "start"), txt(add(Con, [-10, -4]), "on: right", GLD, 12, "end"), txt(add(Cout, [10, 0]), "outside: acute", ACC, 12, "start"),
        cap(430, 300, "Fix AB and draw the circle with AB as diameter. A point on the circle sees AB at 90° (Thales), a point inside sees it at more than 90°, and a point outside at less. Being inside is the same as c² > a² + b²." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Drawing the bisector to compare distances to two sides ----
  DIAGRAMS["bisector-closer-region"] = [(() => {
    const k = 18, O = [90, 255], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
    const B = Q(0, 0), C = Q(14, 0), A = Q(5, 12), D = lerp(B, C, 13 / 28);
    const P = lerp(A, D, 0.55), F1 = foot(P, A, B), F2 = foot(P, A, C);
    const ok = Math.abs(dist(P, F1) - dist(P, F2)) < 1e-6;
    return wrap(430, 290, [
      poly([A, B, D], ACC, 1.6, ACCS), poly([A, D, C], DIM, 1.6),
      seg(A, D, GLD, 2.4), seg(P, F1, GLD, 1.6, "4 4"), seg(P, F2, GLD, 1.6, "4 4"), rightAngle(F1, A, P, 8), rightAngle(F2, A, P, 8),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, GLD, 4), dot(P, GLD, 3.5),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"), txt(add(D, [0, 18]), "D", GLD, 13),
      txt(add(mid(A, B), [-10, 0]), "13", DIM, 13, "end"), txt(add(mid(A, C), [10, 0]), "15", DIM, 13, "start"),
      cap(430, 290, "Every point of the bisector AD is equally far from AB and AC (dashed), so it separates the points closer to AB (blue) from those closer to AC. The bisector cuts BC in the ratio 13 : 15, so the blue region holds 13/28 of the area." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["bisector-closer-region"] = {
    regions: (() => {
      const k = 18, O = [90, 255], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
      const B = Q(0, 0), C = Q(14, 0), A = Q(5, 12), I = incenterOf(A, B, C);
      const area = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2;
      const tot = area(A, B, C), ok = Math.abs(area(I, B, C) / tot - 14 / 42) < 1e-6;
      return wrap(430, 290, [
        poly([I, B, C], ACC, 1.6, ACCS), poly([I, C, A], PUR, 1.6, "rgba(155,93,229,0.10)"), poly([I, A, B], GLD, 1.6, GLDS),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(I, DIM, 4),
        txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"), txt(add(I, [10, 4]), "I", DIM, 13, "start"),
        cap(430, 290, "The three bisectors meet at the incenter I and split the triangle into the regions nearest each side. Each region is a triangle of height r on its side, so the region nearest BC holds 14 / (13 + 14 + 15) = 1/3 of the area." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- A folded sheet of paper ----
  // An 8 x 6 rectangle folded so opposite corners meet: the crease is the perpendicular bisector of the diagonal.
  DIAGRAMS["folded-paper"] = [(() => {
    const k = 36, O = [70, 255], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
    const A = Q(0, 0), B = Q(8, 0), C = Q(8, 6), D = Q(0, 6), M = Q(4, 3);
    const E = Q(4 + 9 / 4, 0), F = Q(4 - 9 / 4, 6);
    const ok = Math.abs(dist(E, F) - 7.5 * k) < 1e-6 && Math.abs(dist(E, A) - dist(E, C)) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.6, "5 4"), seg(E, F, GLD, 2.6),
      poly([A, E, F], ACC, 1.2, ACCS), rightAngle(M, C, E, 9),
      dot(A, DIM, 4), dot(C, DIM, 4), dot(E, GLD, 4), dot(F, GLD, 4), dot(M, DIM, 3),
      txt(add(A, [-8, 16]), "A", DIM, 13), txt(add(C, [8, -8]), "C", DIM, 13), txt(add(E, [0, 18]), "E", GLD, 13), txt(add(F, [0, -9]), "F", GLD, 13),
      cap(430, 300, "Folding corner A onto corner C reflects across the crease EF, so EF is the perpendicular bisector of the diagonal AC. Every point of the crease is equally far from A and C, so EA = EC, and the crease has length 7.5 for an 8 by 6 sheet." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["folded-paper"] = {
    // Corner B of a 10 x 6 rectangle folded onto the top side at B' 2 from D... computed: crease from E on AB to F on BC.
    corner: (() => {
      const k = 30, O = [65, 245], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
      const A = Q(0, 0), B = Q(10, 0), C = Q(10, 6), D = Q(0, 6), Bp = Q(4, 6);
      // crease = perpendicular bisector of B B'; meets AB (y = 0) at E and BC (x = 10) at F
      const m = [(10 + 4) / 2, 3], dir = [6, 6];  // B'-B = (-6, 6), so the crease runs along (6, 6)
      const tE = (0 - m[1]) / dir[1], E = Q(m[0] + tE * dir[0], 0);
      const tF = (10 - m[0]) / dir[0], F = Q(10, m[1] + tF * dir[1]);
      const ok = Math.abs(dist(E, B) - dist(E, Bp)) < 1e-6 && Math.abs(dist(F, B) - dist(F, Bp)) < 1e-6;
      return wrap(430, 290, [
        poly([A, B, C, D], DIM, 1.8), poly([E, F, Bp], ACC, 1.6, ACCS), poly([E, B, F], FNT, 1.2, "none", "4 4"), seg(E, F, GLD, 2.4),
        dot(B, DIM, 4), dot(Bp, ACC, 4), dot(E, GLD, 4), dot(F, GLD, 4),
        txt(add(B, [8, 14]), "B", DIM, 13, "start"), txt(add(Bp, [0, -10]), "B′", ACC, 13), txt(add(E, [0, 18]), "E", GLD, 13), txt(add(F, [10, 4]), "F", GLD, 13, "start"),
        cap(430, 290, "Corner B folded up to B′ on the top edge. The flap EB′F is congruent to the triangle EBF it came from (dashed), so EB′ = EB and FB′ = FB, and the crease EF is the perpendicular bisector of BB′." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Circle inscribed in an angle ----
  DIAGRAMS["circle-in-angle"] = [(() => {
    const V = [60, 250], th = 50, h = th / 2, r = 55, d = r / Math.sin(rad(h));
    const u1 = [Math.cos(rad(0)), -Math.sin(rad(0))], u2 = [Math.cos(rad(th)), -Math.sin(rad(th))], ub = [Math.cos(rad(h)), -Math.sin(rad(h))];
    const O = add(V, mul(ub, d)), T1 = add(V, mul(u1, d * Math.cos(rad(h)))), T2 = add(V, mul(u2, d * Math.cos(rad(h))));
    const ok = Math.abs(dist(O, T1) - r) < 1e-6 && Math.abs(dist(O, T2) - r) < 1e-6;
    return wrap(430, 290, [
      seg(V, add(V, mul(u1, 340)), DIM, 2), seg(V, add(V, mul(u2, 340)), DIM, 2), seg(V, add(V, mul(ub, 330)), FNT, 1.4, "5 4"),
      circ(O, r, ACC, 1.8), seg(O, T1, GLD, 1.8), seg(O, T2, GLD, 1.8), seg(V, O, ACC, 1.6),
      rightAngle(T1, V, O, 8), rightAngle(T2, V, O, 8), angleArc(V, T1, O, 40, PUR),
      dot(V, DIM, 4), dot(O, ACC, 4), dot(T1, GLD, 3.5), dot(T2, GLD, 3.5),
      txt(add(V, [-8, 6]), "V", DIM, 13, "end"), txt(add(O, [8, -6]), "O", ACC, 13, "start"),
      txt(add(mid(O, T1), [8, 4]), "r", GLD, 13, "start"), txt(add(mid(V, O), [-4, -10]), "d", ACC, 13),
      txt(add(V, [46, -8]), "θ/2", PUR, 12, "start"),
      cap(430, 290, "A circle touching both sides of an angle has its center on the bisector (dashed). The right triangle with the vertex, the center, and a touch point has angle θ/2 at V, so r = d sin(θ/2), and the tangent lengths from V are equal." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["circle-in-angle"] = {
    chain: (() => {
      const V = [40, 250], th = 40, h = th / 2, s = Math.sin(rad(h)), q = (1 + s) / (1 - s);
      const ub = [Math.cos(rad(h)), -Math.sin(rad(h))], u2 = [Math.cos(rad(th)), -Math.sin(rad(th))];
      const rs = [11, 11 * q, 11 * q * q], Os = rs.map(r => add(V, mul(ub, r / s)));
      const ok = Math.abs(dist(Os[0], Os[1]) - (rs[0] + rs[1])) < 1e-6 && Math.abs(dist(Os[1], Os[2]) - (rs[1] + rs[2])) < 1e-6;
      return wrap(430, 280, [
        seg(V, [425, 250], DIM, 2), seg(V, add(V, mul(u2, 400)), DIM, 2), seg(V, add(V, mul(ub, 400)), FNT, 1.3, "5 4"),
        ...rs.map((r, i) => circ(Os[i], r, [ACC, GLD, PUR][i], 1.8)), ...Os.map(o => dot(o, DIM, 3)), dot(V, DIM, 4),
        txt(add(V, [-6, 6]), "V", DIM, 13, "end"),
        cap(430, 280, "Circles in a 40° wedge, each touching the next. Every circle is a scaled copy of the first from the vertex V, so the radii grow by the fixed ratio (1 + sin 20°)/(1 − sin 20°), about 2.04, from each circle to the next." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Finding the ratio between consecutive levels ----
  // Squares inscribed through the points one third along each side: area ratio 5/9 per level.
  DIAGRAMS["scale-one-level"] = [(() => {
    const O = [215, 150], parts = [];
    let sq = [[-120, -120], [120, -120], [120, 120], [-120, 120]].map(p => add(O, p));
    const area = (pts) => Math.abs(pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const a0 = area(sq); let ok = true;
    [ACCS, GLDS, "rgba(155,93,229,0.12)", ACCS].forEach((fill, lvl) => {
      parts.push(poly(sq, [ACC, GLD, PUR, ACC][lvl], 1.6, fill));
      const next = sq.map((p, i) => lerp(p, sq[(i + 1) % 4], 1 / 3));
      if (Math.abs(area(next) / area(sq) - 5 / 9) > 1e-9) ok = false;
      sq = next;
    });
    parts.push(cap(430, 300, "Each square is inscribed in the last through the points one third of the way along its sides. Its side squared is (1/3)² + (2/3)² = 5/9 of the previous one, so the areas form a geometric series with ratio 5/9 and add up to 9/4 of the first square." + (ok ? "" : " MISMATCH")));
    return wrap(430, 300, parts);
  })()];

  // ---- Nested similar figures (pattern hub) ----
  DIAGRAMS["nested-similar"] = [(() => {
    const O = [215, 165], parts = []; let R = 135, ok = true;
    for (let lvl = 0; lvl < 4; lvl++) {
      const tri = [-90, 30, 150].map(d => onC(O, R, d)), r = R / 2;
      parts.push(poly(tri, DIM, 1.6), circ(O, r, [ACC, GLD, PUR, ACC][lvl], 1.6, lvl % 2 ? GLDS : ACCS));
      const side = dist(tri[0], tri[1]); if (Math.abs(r - side / (2 * Math.sqrt(3))) > 1e-6) ok = false;
      R = r;
    }
    parts.push(cap(430, 320, "A triangle, its incircle, the triangle inscribed in that circle, and so on. The incircle of an equilateral triangle has half its circumradius, so every level is the previous one scaled by 1/2, and every area by 1/4." + (ok ? "" : " MISMATCH")));
    return wrap(430, 320, parts);
  })()];
  BODY["nested-similar"] = {
    levels: (() => {
      const O = [215, 150], parts = [];
      let sq = [[-120, -120], [120, -120], [120, 120], [-120, 120]].map(p => add(O, p)); let ok = true;
      for (let lvl = 0; lvl < 5; lvl++) {
        parts.push(poly(sq, lvl % 2 ? GLD : ACC, 1.6, lvl % 2 ? GLDS : ACCS));
        const next = sq.map((p, i) => mid(p, sq[(i + 1) % 4]));
        if (Math.abs(dist(next[0], next[1]) / dist(sq[0], sq[1]) - Math.SQRT1_2) > 1e-9) ok = false;
        sq = next;
      }
      parts.push(cap(430, 300, "Joining the midpoints of a square's sides gives a square with half its area, and repeating gives areas 1, 1/2, 1/4, ..., a geometric series with total 2." + (ok ? "" : " MISMATCH")));
      return wrap(430, 300, parts);
    })()
  };

  // ---- Equiangular polygon ----
  // Equiangular hexagon with sides 3, 4, 2, 5, 2, 4; extending sides 1, 3, 5 gives an equilateral triangle of side 11.
  const hexEq = (k, O0) => {
    const sides = [3, 4, 2, 5, 2, 4], P = [O0];
    sides.forEach((a, i) => { const t = rad(60 * i); P.push(add(P[i], [k * a * Math.cos(t), -k * a * Math.sin(t)])); });
    return { P: P.slice(0, 6), close: dist(P[6], O0) };
  };
  DIAGRAMS["equiangular-polygon"] = [(() => {
    const k = 26, { P, close } = hexEq(k, [150, 270]);
    const ok = close < 1e-6;
    const lab = ["3", "4", "2", "5", "2", "4"];
    return wrap(430, 300, [
      poly(P, ACC, 2.2, ACCS), ...P.map(p => dot(p, DIM, 3.5)),
      ...P.map((p, i) => { const q = P[(i + 1) % 6], mpt = mid(p, q), c = centroidOf(P[0], P[2], P[4]); return txt(away(mpt, c, 14), lab[i], DIM, 13); }),
      ...P.map((p, i) => angleArc(p, P[(i + 5) % 6], P[(i + 1) % 6], 14, GLD)),
      cap(430, 300, "An equiangular hexagon with sides 3, 4, 2, 5, 2, 4 in order: every angle is 120°, but the sides differ. Each side turns 60° from the last, so the six side vectors must add to zero, which forces relations among the sides." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["equiangular-polygon"] = {
    extend: (() => {
      const k = 22, { P } = hexEq(k, [115, 268]);
      const dir = d => [Math.cos(rad(d)), -Math.sin(rad(d))];
      const V1 = add(P[1], mul(dir(0), 4 * k)), V2 = add(P[3], mul(dir(120), 5 * k)), V3 = add(P[5], mul(dir(240), 4 * k));
      const ok = Math.abs(dist(V1, V2) - 11 * k) < 1e-6 && Math.abs(dist(V2, V3) - 11 * k) < 1e-6 && Math.abs(dist(V3, V1) - 11 * k) < 1e-6;
      return wrap(430, 300, [
        poly([V1, V2, V3], DIM, 1.6), poly([P[1], V1, P[2]], GLD, 1.4, GLDS), poly([P[3], V2, P[4]], GLD, 1.4, GLDS), poly([P[5], V3, P[0]], GLD, 1.4, GLDS),
        poly(P, ACC, 2.2, ACCS), dot(V1, DIM, 3.5), dot(V2, DIM, 3.5), dot(V3, DIM, 3.5),
        cap(430, 300, "Extending every other side of the hexagon builds an equilateral triangle of side 3 + 4 + 4 = 4 + 2 + 5 = 5 + 2 + 4 = 11, with three equilateral corners (gold) of sides 4, 5, and 4. The hexagon's area is the big triangle minus the three corners." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Solid batch: boxing a tetrahedron, dihedral angles, fitting copies ----
  // Tetrahedron at alternate corners (a,0,0), (0,b,0), (0,0,c), (a,b,c) of an a x b x c box.
  const tetInBox = (P, a, b, c) => {
    // The alternate corners that avoid the hidden back corner, so every vertex is visible.
    const B = box3(P, a, b, c), T = [B.pts[1], B.pts[3], B.pts[4], B.pts[6]];
    const E = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
    return { B, T, edges: E.map(([i, j]) => seg(T[i], T[j], ACC, 2.4)) };
  };
  DIAGRAMS["box-tetrahedron"] = [(() => {
    const k = 46, P = proj3([225, 225], k, AX3), { B, T, edges } = tetInBox(P, 3, 2, 4);
    const sq = (u, v) => (u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2 + (u[2] - v[2]) ** 2;
    const V3 = [[3, 0, 0], [0, 2, 0], [0, 0, 4], [3, 2, 4]];
    const ok = sq(V3[0], V3[1]) === 13 && sq(V3[2], V3[3]) === 13 && sq(V3[0], V3[2]) === 25 && sq(V3[1], V3[3]) === 25 && sq(V3[0], V3[3]) === 20 && sq(V3[1], V3[2]) === 20;
    return wrap(430, 345, [
      ...B.edges, ...edges, ...T.map(t => dot(t, ACC, 4)),
      txt(add(mid(B.pts[3], B.pts[2]), [10, 14]), "3", DIM, 13, "start"), txt(add(mid(B.pts[1], B.pts[2]), [-4, 18]), "2", DIM, 13), txt(add(mid(B.pts[1], B.pts[5]), [-10, 4]), "4", DIM, 13, "end"),
      cap(430, 345, "A tetrahedron with opposite edges √13, √20, and 5 sits at four alternate corners of a 3 × 2 × 4 box, each edge a face diagonal. Removing the four corner pieces, each one sixth of the box, leaves a third of the box: volume 8." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  DIAGRAMS["equal-edge-tetrahedron"] = [(() => {
    const k = 48, P = proj3([210, 240], k, AX3), { B, T, edges } = tetInBox(P, 3, 3, 3);
    const ok = T.length === 4;
    return wrap(430, 320, [
      ...B.edges, poly([T[1], T[2], T[3]], ACC, 0, ACCS), ...edges, ...T.map(t => dot(t, ACC, 4)),
      cap(430, 320, "A regular tetrahedron at alternate corners of a cube: its six edges are the cube's face diagonals. The same picture with a rectangular box holds any tetrahedron whose opposite edges are equal in pairs." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["equal-edge-tetrahedron"] = {
    inbox: (() => {
      const k = 46, P = proj3([225, 225], k, AX3), { B, T, edges } = tetInBox(P, 3, 2, 4);
      return wrap(430, 345, [
        ...B.edges, ...edges, ...T.map(t => dot(t, ACC, 4)),
        txt(add(mid(B.pts[3], B.pts[2]), [10, 14]), "p", DIM, 14, "start"), txt(add(mid(B.pts[1], B.pts[2]), [-4, 18]), "q", DIM, 14), txt(add(mid(B.pts[1], B.pts[5]), [-10, 4]), "r", DIM, 14, "end"),
        cap(430, 345, "Each pair of opposite edges is a pair of opposite face diagonals of the box, so the edges are √(p² + q²), √(q² + r²), and √(r² + p²), each appearing twice. The tetrahedron's circumsphere is the box's, with diameter √(p² + q² + r²).")
      ]);
    })()
  };
  // Square pyramid, base side 2, apex height 1: perpendiculars to a base edge at its midpoint.
  DIAGRAMS["dihedral-angle"] = [(() => {
    // Square pyramid, base side 2, apex height 1, measured at the midpoint M of the front base edge BC.
    const k = 90, P = proj3([230, 172], k, AX3);
    const A = P(0, 0, 0), B = P(2, 0, 0), C = P(2, 2, 0), D = P(0, 2, 0), S = P(1, 1, 1), M = P(2, 1, 0), Cen = P(1, 1, 0);
    const ang = Math.atan2(1, 1) * 180 / Math.PI, ok = Math.abs(ang - 45) < 1e-9;
    return wrap(430, 320, [
      seg(A, B, DIM, 1.4, "5 4"), seg(A, D, DIM, 1.4, "5 4"), seg(S, A, DIM, 1.4, "5 4"),
      seg(B, C, DIM, 2), seg(C, D, DIM, 2), seg(S, B, DIM, 2), seg(S, C, DIM, 2), seg(S, D, DIM, 2),
      seg(M, Cen, GLD, 2.2, "6 4"), seg(M, S, ACC, 2.4), seg(S, Cen, FNT, 1.4, "3 3"),
      angleArc(M, Cen, S, 24, PUR),
      dot(M, DIM, 4), dot(S, DIM, 4), dot(Cen, DIM, 3.5),
      txt(add(M, [8, 16]), "M", DIM, 13, "start"), txt(add(S, [0, -10]), "S", DIM, 13), txt(add(Cen, [-10, 4]), "O", DIM, 13, "end"),
      cap(430, 320, "The angle between a face and the base, measured at the midpoint M of a base edge: MO in the base (dashed, hidden under the pyramid) and MS up the face are both perpendicular to that edge. With base side 2 and height 1, the right triangle MOS has legs 1 and 1, so the dihedral angle is 45°." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // A cube split into three congruent pyramids, each with apex at the top corner above the origin.
  DIAGRAMS["fit-copies"] = [(() => {
    const k = 58, P = proj3([215, 240], k, AX3), a = 3, Bx = box3(P, a, a, a), E = P(0, 0, a);
    const faces = [[[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0]], [[a, 0, 0], [a, a, 0], [a, a, a], [a, 0, a]], [[0, a, 0], [a, a, 0], [a, a, a], [0, a, a]]];
    const cols = [ACC, GLD, PUR], fills = [ACCS, GLDS, "rgba(155,93,229,0.12)"];
    const ok = faces.every(f => f.every(v => !(v[0] === 0 && v[1] === 0 && v[2] === a)));
    return wrap(430, 330, [
      ...Bx.edges,
      ...faces.map((f, i) => poly(f.map(v => P(...v)), cols[i], 1.4, fills[i])),
      ...faces.flatMap((f, i) => f.map(v => seg(E, P(...v), cols[i], 1.2, "4 3"))),
      dot(E, DIM, 4.5), txt(add(E, [-10, -6]), "apex", DIM, 12, "end"),
      cap(430, 330, "The three faces of the cube that avoid the top corner (blue, gold, purple) are the bases of three congruent pyramids with that corner as apex. They fill the cube, so each has a third of its volume, which is the pyramid formula ⅓ · base · height in disguise." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Basic facts about trees ----
  // 10 vertices: four of degree 3 in a path, six leaves; 9 edges.
  DIAGRAMS["tree-basics"] = [(() => {
    const I = [[95, 160], [180, 160], [260, 160], [345, 160]];
    const L = [[45, 100], [45, 220], [180, 80], [260, 240], [395, 100], [395, 220]];
    const E = [[I[0], I[1]], [I[1], I[2]], [I[2], I[3]], [I[0], L[0]], [I[0], L[1]], [I[1], L[2]], [I[2], L[3]], [I[3], L[4]], [I[3], L[5]]];
    const deg = p => E.filter(e => e[0] === p || e[1] === p).length;
    const ok = E.length === I.length + L.length - 1 && I.every(p => deg(p) === 3) && L.every(p => deg(p) === 1);
    return wrap(430, 290, [
      ...E.map(e => seg(e[0], e[1], DIM, 2)),
      ...I.map(p => dot(p, ACC, 6)), ...L.map(p => dot(p, GLD, 5)),
      txt([215, 272], "4 vertices of degree 3 (blue), 6 leaves (gold), 9 edges", DIM, 12),
      cap(430, 290, "A tree with 10 vertices has 9 edges, so its degrees add up to 18; with every degree 1 or 3, that forces six leaves." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["tree-basics"] = {
    // A longest path (blue) ends at leaves; pruning a leaf removes one vertex and one edge.
    leaves: (() => {
      const V = { a: [60, 170], b: [140, 170], c: [220, 170], d: [300, 170], e: [380, 170], f: [140, 90], g: [220, 250], h: [300, 90] };
      const E = [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"], ["b", "f"], ["c", "g"], ["d", "h"]];
      const path = ["a", "b", "c", "d", "e"];
      const onPath = (u, v) => { const i = path.indexOf(u), j = path.indexOf(v); return i >= 0 && j >= 0 && Math.abs(i - j) === 1; };
      const deg = x => E.filter(e => e.includes(x)).length;
      const ok = E.length === Object.keys(V).length - 1 && deg("a") === 1 && deg("e") === 1;
      return wrap(430, 290, [
        ...E.map(([u, v]) => seg(V[u], V[v], onPath(u, v) ? ACC : DIM, onPath(u, v) ? 3 : 2)),
        ...Object.keys(V).map(k => dot(V[k], deg(k) === 1 ? GLD : DIM, 5)),
        txt(add(V.a, [0, 22]), "leaf", GLD, 12), txt(add(V.e, [0, 22]), "leaf", GLD, 12),
        cap(430, 290, "The ends of a longest path (blue) are leaves, since another neighbor would extend the path or close a cycle. Removing a leaf takes away one vertex and one edge, which is why edges are always one fewer than vertices." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Triangle congruence criteria ----
  DIAGRAMS["triangle-congruence"] = [(() => {
    // Two congruent triangles by SAS: equal sides marked with ticks, the included angle with an arc.
    const A = [40, 220], B = [170, 220], C = [70, 110], D = [250, 220], E = [380, 220], F = [280, 110];
    const ok = Math.abs(dist(A, B) - dist(D, E)) < 1e-9 && Math.abs(dist(A, C) - dist(D, F)) < 1e-9 && Math.abs(angDeg(A, B, C) - angDeg(D, E, F)) < 1e-9;
    const tick = (P, Q, n, c) => { const M = mid(P, Q), u = norm(sub(Q, P)), v = [-u[1], u[0]]; let out = ""; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 5; const c0 = add(M, mul(u, o)); out += seg(add(c0, mul(v, 6)), add(c0, mul(v, -6)), c, 1.8); } return out; };
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2, ACCS), poly([D, E, F], DIM, 2, ACCS),
      tick(A, B, 1, ACC), tick(D, E, 1, ACC), tick(A, C, 2, ACC), tick(D, F, 2, ACC),
      angleArc(A, B, C, 22, GLD), angleArc(D, E, F, 22, GLD),
      txt(add(A, [-8, 16]), "A", DIM, 13), txt(add(B, [8, 16]), "B", DIM, 13), txt(add(C, [-8, -8]), "C", DIM, 13),
      txt(add(D, [-8, 16]), "D", DIM, 13), txt(add(E, [8, 16]), "E", DIM, 13), txt(add(F, [-8, -8]), "F", DIM, 13),
      cap(430, 270, "SAS: AB = DE (one tick), AC = DF (two ticks), and the angles between them at A and D are equal, so the triangles are congruent and BC = EF." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["triangle-congruence"] = {
    // SSA: AB = 10, AC = 6, angle B = 30 degrees fits two triangles (k = 20 px per unit).
    ssa: (() => {
      const k = 20, B = [40, 245], A = add(B, [10 * k * Math.cos(Math.PI / 6), -10 * k * Math.sin(Math.PI / 6)]);
      const h = Math.sqrt((6 * k) ** 2 - (A[1] - B[1]) ** 2), C1 = [A[0] - h, B[1]], C2 = [A[0] + h, B[1]];
      const ok = Math.abs(dist(A, C1) - 6 * k) < 1e-9 && Math.abs(dist(A, C2) - 6 * k) < 1e-9 && Math.abs(dist(B, C2) / k - (5 * Math.sqrt(3) + Math.sqrt(11))) < 1e-9;
      return wrap(430, 290, [
        circ(A, 6 * k, FNT, 1.3, "none", "5 5"),
        seg(B, [415, B[1]], DIM, 1.6), seg(B, A, DIM, 2.2), seg(A, C1, PUR, 2.2), seg(A, C2, ACC, 2.2),
        angleArc(B, [100, B[1]], A, 34, GLD),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(C1, PUR, 4), dot(C2, ACC, 4),
        txt(add(A, [0, -12]), "A", DIM, 13), txt(add(B, [-8, 16]), "B", DIM, 13), txt(add(C1, [0, 19]), "C₁", PUR, 13), txt(add(C2, [0, 19]), "C₂", ACC, 13),
        txt(add(mid(B, A), [-6, -10]), "10", DIM, 12.5, "end"), txt(add(mid(A, C1), [-10, 0]), "6", PUR, 12.5, "end"), txt(add(mid(A, C2), [10, 0]), "6", ACC, 12.5, "start"),
        txt(add(B, [44, -6]), "30°", GLD, 12, "start"),
        cap(430, 290, "SSA is ambiguous: with AB = 10 and the 30° angle at B fixed, the side AC = 6 can swing to either C₁ or C₂, because the circle of radius 6 around A crosses the base line twice." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Parallel lines and the exterior angle theorem ----
  DIAGRAMS["parallel-exterior-angles"] = [(() => {
    // Triangle ABC, BC extended to D, and the parallel to AB through C splitting the exterior angle.
    const B = [50, 230], C = [250, 230], A = [140, 70], D = [400, 230];
    const u = norm(sub(A, B)), P1 = add(C, mul(u, 150)), P0 = add(C, mul(u, -40));
    const ok = Math.abs(angDeg(C, A, D) - (angDeg(A, B, C) + angDeg(B, A, C))) < 1e-9
      && Math.abs(angDeg(C, A, P1) - angDeg(A, B, C)) < 1e-9 && Math.abs(angDeg(C, P1, D) - angDeg(B, A, C)) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2, ACCS), seg(C, D, DIM, 2), seg(P0, P1, FNT, 1.6, "6 4"),
      angleArc(A, B, C, 24, GLD), angleArc(B, A, C, 26, ACC),
      angleArc(C, A, P1, 30, GLD), angleArc(C, P1, D, 30, ACC),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 3.5),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-8, 16]), "B", DIM, 13), txt(add(C, [-4, 18]), "C", DIM, 13), txt(add(D, [0, 18]), "D", DIM, 13),
      cap(430, 270, "The dashed line through C is parallel to AB. It splits the exterior angle ACD into a copy of angle A (gold, alternate angles) and a copy of angle B (blue, corresponding angles), so the exterior angle equals A + B." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["parallel-exterior-angles"] = {
    // The zigzag from the example: AP makes 40 degrees with l, BP makes 65 degrees with m, angle APB = 105 degrees.
    zigzag: (() => {
      const yl = 70, ym = 240, A = [90, yl], B = [110, ym];
      const dA = [Math.cos(40 * Math.PI / 180), Math.sin(40 * Math.PI / 180)], dB = [Math.cos(65 * Math.PI / 180), -Math.sin(65 * Math.PI / 180)];
      const P = lineInt(A, add(A, dA), B, add(B, dB));
      const ok = Math.abs(angDeg(P, A, B) - 105) < 1e-6 && P[1] > yl && P[1] < ym;
      return wrap(430, 300, [
        seg([30, yl], [410, yl], DIM, 2), seg([30, ym], [410, ym], DIM, 2), seg([30, P[1]], [410, P[1]], FNT, 1.6, "6 4"),
        seg(A, P, ACC, 2.2), seg(B, P, PUR, 2.2),
        angleArc(A, [200, yl], P, 30, GLD), angleArc(B, [220, ym], P, 30, GLD),
        angleArc(P, A, [30, P[1]], 22, GLD), angleArc(P, [30, P[1]], B, 28, ORG),
        dot(A, DIM, 4), dot(B, DIM, 4), dot(P, DIM, 4),
        txt(add(A, [-6, -10]), "A", DIM, 13, "end"), txt(add(B, [-6, 18]), "B", DIM, 13, "end"), txt(add(P, [10, -8]), "P", DIM, 13, "start"),
        txt([400, yl - 10], "ℓ", DIM, 14, "end"), txt([400, ym - 10], "m", DIM, 14, "end"), txt([400, P[1] - 10], "n", FNT, 14, "end"),
        txt(add(A, [36, 18]), "40°", GLD, 12, "start"), txt(add(B, [30, -14]), "65°", GLD, 12, "start"),
        cap(430, 300, "A line n through P parallel to ℓ and m splits angle APB into a copy of the 40° angle at A and a copy of the 65° angle at B (alternate angles), so angle APB = 105°." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // ---- Triangle similarity criteria ----
  // DE parallel to BC with AD : AB = 2 : 5 cuts off a triangle similar to ABC; equal angles marked.
  DIAGRAMS["triangle-similarity"] = [(() => {
    const A = [150, 40], B = [40, 260], C = [380, 260], D = lerp(A, B, 0.4), E = lerp(A, C, 0.4);
    const ok = Math.abs(dist(D, E) / dist(B, C) - 0.4) < 1e-9 && Math.abs(angDeg(D, A, E) - angDeg(B, A, C)) < 1e-9 && Math.abs(angDeg(E, A, D) - angDeg(C, A, B)) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), poly([A, D, E], ACC, 2, ACCS), seg(D, E, ACC, 2.4),
      angleArc(D, A, E, 18, GLD), angleArc(B, A, C, 20, GLD),
      angleArc(E, A, D, 16, PUR), angleArc(C, A, B, 18, PUR),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, ACC, 4), dot(E, ACC, 4),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-8, 16]), "B", DIM, 13), txt(add(C, [8, 16]), "C", DIM, 13),
      txt(add(D, [-10, 4]), "D", ACC, 13, "end"), txt(add(E, [10, 4]), "E", ACC, 13, "start"),
      cap(430, 300, "DE is parallel to BC, so the angles at D and B are equal (gold), the angles at E and C are equal (purple), and angle A is shared: triangle ADE is similar to triangle ABC by AA, here with ratio AD : AB = 2 : 5." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Consecutive angles of a trapezoid ----
  DIAGRAMS["trapezoid-consecutive-angles"] = [(() => {
    const D = [40, 230], C = [390, 230], A = [120, 80], B = [300, 80];
    const ok = Math.abs(angDeg(A, B, D) + angDeg(D, A, C) - 180) < 1e-9 && Math.abs(angDeg(B, A, C) + angDeg(C, B, D) - 180) < 1e-9;
    return wrap(430, 280, [
      poly([A, B, C, D], DIM, 2, ACCS),
      angleArc(A, B, D, 22, GLD), angleArc(D, A, C, 26, GLD),
      angleArc(B, A, C, 22, PUR), angleArc(C, B, D, 26, PUR),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, DIM, 4),
      txt(add(A, [-6, -10]), "A", DIM, 13), txt(add(B, [6, -10]), "B", DIM, 13), txt(add(C, [8, 16]), "C", DIM, 13), txt(add(D, [-8, 16]), "D", DIM, 13),
      txt([215, 72], "AB ∥ DC", FNT, 12),
      cap(430, 280, "The bases AB and DC are parallel, so each leg is a transversal: the two gold angles along leg AD add to 180°, and so do the two purple angles along leg BC." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Proving lines parallel by angle sums ----
  // Transversal t crosses l and m; the co-interior angles are 70 and 110 degrees, so l is parallel to m.
  DIAGRAMS["parallel-by-angle-sum"] = [(() => {
    const yl = 80, ym = 220, P = [190, yl], Q = [240, ym];
    const tdir = norm(sub(Q, P)), T1 = add(P, mul(tdir, -70)), T2 = add(Q, mul(tdir, 70));
    const a1 = angDeg(P, [400, yl], Q), a2 = angDeg(Q, [400, ym], P);
    const ok = Math.abs(a1 + a2 - 180) < 1e-9;
    return wrap(430, 290, [
      seg([30, yl], [410, yl], ACC, 2.2), seg([30, ym], [410, ym], ACC, 2.2), seg(T1, T2, DIM, 2),
      angleArc(P, [400, yl], Q, 26, GLD), angleArc(Q, P, [400, ym], 26, PUR),
      dot(P, DIM, 4), dot(Q, DIM, 4),
      txt([400, yl - 10], "ℓ", ACC, 14, "end"), txt([400, ym - 10], "m", ACC, 14, "end"), txt(add(T2, [8, 0]), "t", DIM, 14, "start"),
      txt(add(P, [34, 24]), Math.round(a1) + "°", GLD, 12, "start"), txt(add(Q, [26, -16]), Math.round(a2) + "°", PUR, 12, "start"),
      cap(430, 290, "The two interior angles on the same side of t add to " + Math.round(a1) + "° + " + Math.round(a2) + "° = 180°, so ℓ and m cannot meet: if they did, the triangle they form with t would have no angle left at the meeting point." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- The gliding principle ----
  // A'B'C' = s*ABC + t (rotation 50 degrees, scale 0.7); P, Q, R divide AA', BB', CC' at lambda = 0.5.
  DIAGRAMS["gliding-principle"] = [(() => {
    const A = [50, 230], B = [190, 230], C = [90, 120];
    const th = 50 * Math.PI / 180, sc = 0.7, T = [230, 150];
    const S = p => { const x = p[0] - A[0], y = p[1] - A[1]; return add(T, [sc * (x * Math.cos(th) - y * Math.sin(th)), sc * (x * Math.sin(th) + y * Math.cos(th))]); };
    const A2 = S(A), B2 = S(B), C2 = S(C), lam = 0.5;
    const P = lerp(A, A2, lam), Q = lerp(B, B2, lam), R = lerp(C, C2, lam);
    const r1 = dist(P, Q) / dist(A, B), r2 = dist(Q, R) / dist(B, C), r3 = dist(R, P) / dist(C, A);
    const ok = Math.abs(r1 - r2) < 1e-9 && Math.abs(r2 - r3) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2, ACCS), poly([A2, B2, C2], DIM, 2, ACCS), poly([P, Q, R], GLD, 2.2, GLDS),
      seg(A, A2, FNT, 1.3, "4 4"), seg(B, B2, FNT, 1.3, "4 4"), seg(C, C2, FNT, 1.3, "4 4"),
      ...[A, B, C, A2, B2, C2].map(p => dot(p, DIM, 3.5)), ...[P, Q, R].map(p => dot(p, GLD, 4)),
      txt(add(A, [-8, 14]), "A", DIM, 12.5, "end"), txt(add(B, [8, 14]), "B", DIM, 12.5, "start"), txt(add(C, [-8, -6]), "C", DIM, 12.5, "end"),
      txt(add(A2, [6, -8]), "A′", DIM, 12.5, "start"), txt(add(B2, [8, 6]), "B′", DIM, 12.5, "start"), txt(add(C2, [8, -2]), "C′", DIM, 12.5, "start"),
      cap(430, 300, "ABC and A′B′C′ are directly similar (turned 50° and scaled). The midpoints of AA′, BB′, and CC′ (gold) form a third triangle with the same shape, as the Gliding Principle predicts." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  BODY["gliding-principle"] = {
    // X and Y glide along two lines at constant speeds; their midpoint M glides along a third line.
    moving: (() => {
      const X0 = [40, 60], u = [70, 25], Y0 = [60, 260], v = [50, 0];
      const ts = [0, 1, 2, 3, 4];
      const X = t => add(X0, mul(u, t)), Y = t => add(Y0, mul(v, t)), M = t => mid(X(t), Y(t));
      const col = Math.abs((M(4)[0] - M(0)[0]) * (M(2)[1] - M(0)[1]) - (M(4)[1] - M(0)[1]) * (M(2)[0] - M(0)[0])) < 1e-9;
      const ok = col && Math.abs(dist(M(0), M(1)) - dist(M(3), M(4))) < 1e-9;
      return wrap(430, 300, [
        seg(X(0), X(4.6), ACC, 1.6), seg(Y(0), Y(4.6), PUR, 1.6), seg(M(0), M(4.6), GLD, 1.6, "6 4"),
        ...ts.map(t => seg(X(t), Y(t), FNT, 1, "3 4")),
        ...ts.map(t => dot(X(t), ACC, 3.5)), ...ts.map(t => dot(Y(t), PUR, 3.5)), ...ts.map(t => dot(M(t), GLD, 4)),
        txt(add(X(4.6), [6, -4]), "X", ACC, 13, "start"), txt(add(Y(4.6), [6, 6]), "Y", PUR, 13, "start"), txt(add(M(4.6), [6, 0]), "M", GLD, 13, "start"),
        cap(430, 300, "X and Y move along two lines, covering equal distances in equal times. Their midpoint M, shown at five equally spaced moments, also moves along a line and covers equal distances in equal times." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };


  DIAGRAMS["axis-stretch-area"] = [(() => {
    // The unit circle with an inscribed equilateral triangle, and the same picture stretched by
    // k = 1.5 along y: the ellipse and the image triangle, whose area is exactly k times larger.
    const k = 1.5, r = 62, C1 = [92, 150], C2 = [322, 150];
    const P = [-90, 30, 150].map(d => [r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180)]);
    const Q = P.map(p => [p[0], p[1] * k]);
    const area = pts => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % 3]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const ok = Math.abs(area(Q) / area(P) - k) < 1e-9;
    return wrap(430, 300, [
      circ(C1, r, FNT, 1.6), poly(P.map(p => add(C1, p)), ACC, 2.2, ACCS),
      `<ellipse cx="${C2[0]}" cy="${C2[1]}" rx="${r}" ry="${r * k}" fill="none" stroke="${FNT}" stroke-width="1.6"/>`,
      poly(Q.map(p => add(C2, p)), GLD, 2.2, GLDS),
      seg([C1[0] + r + 14, 150], [C2[0] - r - 14, 150], DIM, 1.8, "5 4"),
      txt([207, 140], "y × 1.5", DIM, 12.5),
      txt([C1[0], 250], "area A", ACC, 12.5), txt([C2[0], 262], "area 1.5 A", GLD, 12.5),
      cap(430, 300, "stretching y by 1.5 turns the circle into an ellipse and the inscribed triangle into another, and every area, the triangle's and the region's, is multiplied by exactly 1.5" + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["parallel-lines-distance"] = [(() => {
    const u = norm([1, -0.42]), n = perp(u), M1 = [225, 205], M2 = add(M1, mul(n, -95));
    const E = (M, t) => add(M, mul(u, t));
    const par = Math.abs((M1[0] - M2[0]) * u[0] + (M1[1] - M2[1]) * u[1]) < 1e-6;
    return wrap(430, 300, [
      seg(E(M1, -190), E(M1, 150), DIM, 2), seg(E(M2, -150), E(M2, 190), DIM, 2),
      seg(M1, M2, ACC, 2, "5 4"), rightAngle(M1, M2, E(M1, 1), 11, ACC), rightAngle(M2, M1, E(M2, 1), 11, ACC),
      dot(M1, GLD, 4.5), dot(M2, GLD, 4.5),
      txt(add(mid(M1, M2), [-14, 4]), "d", ACC, 14, "end"),
      txt(add(E(M2, 190), [-6, -10]), "ax + by + c₁ = 0", DIM, 12, "end"),
      txt(add(E(M1, 150), [-14, 3]), "ax + by + c₂ = 0", DIM, 12, "end"),
      cap(430, 300, "The distance between two parallel lines is the length of a common perpendicular: d = |c₁ − c₂| / √(a² + b²) once the coefficients of x and y match." + (par ? "" : " MISMATCH"))
    ]);
  })()];

  // Vector bashing: the parallelogram on a and d, with its two diagonals as sums and differences.
  DIAGRAMS["vector-bash"] = [(() => {
    const A = [105, 262], a = [150, 0], d = [125, -216.5], B = add(A, a), D = add(A, d), C = add(B, d);
    const arrow = (P, Q, col, w = 2.2) => { const u = norm(sub(Q, P)), q = perp(u), t = sub(Q, mul(u, 11));
      return seg(P, Q, col, w) + `<polygon points="${pf(Q)} ${pf(add(t, mul(q, 4.5)))} ${pf(sub(t, mul(q, 4.5)))}" fill="${col}"/>`; };
    const ok = Math.abs(C[0] - (A[0] + a[0] + d[0])) < 1e-9 && Math.abs(C[1] - (A[1] + a[1] + d[1])) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C, D], FNT, 1.4),
      seg(B, D, GLD, 1.8, "6 4"), arrow(A, C, ACC),
      arrow(A, B, DIM), arrow(A, D, DIM),
      dot(A, DIM, 4.5), txt(add(A, [-14, 14]), "A", DIM, 13), txt(add(B, [12, 14]), "B", DIM, 13), txt(add(C, [12, -6]), "C", DIM, 13), txt(add(D, [-12, -6]), "D", DIM, 13),
      txt(add(mid(A, B), [0, 20]), "a", DIM, 14), txt(add(mid(A, D), [-14, 0]), "d", DIM, 14),
      txt(add(mid(A, C), [-8, 28]), "a + d", ACC, 13, "end"), txt(add(mid(B, D), [14, -12]), "d − a", GLD, 13, "start"),
      cap(430, 300, "With A as the origin and a, d along two sides, the diagonals are the vector sum a + d and the difference d − a, and their dot product, lengths, and the angle between them follow from |a|, |d|, and a · d." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["vector-bash"] = {
    // AM and BD meet at P with AP : PM = 2 : 3; the point is computed from both parametrizations.
    intersect: (() => {
      const A = [80, 250], B = [380, 250], C = [150, 50], M = mid(B, C), D = add(A, mul(sub(C, A), 0.25));
      const P = add(A, mul(sub(M, A), 0.4)), P2 = add(B, mul(sub(D, B), 0.8));
      const ok = Math.hypot(P[0] - P2[0], P[1] - P2[1]) < 1e-9;
      return wrap(430, 300, [
        poly([A, B, C], FNT, 1.4), seg(A, M, ACC, 1.8), seg(B, D, GLD, 1.8),
        dot(P, DIM, 5), dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(M, DIM, 4), dot(D, DIM, 4),
        txt(add(A, [-12, 14]), "A", DIM, 13), txt(add(B, [12, 14]), "B", DIM, 13), txt(add(C, [-4, -12]), "C", DIM, 13),
        txt(add(M, [14, -4]), "M", DIM, 13, "start"), txt(add(D, [-14, 4]), "D", DIM, 13, "end"), txt(add(P, [10, 18]), "P", DIM, 13),
        txt(add(mid(A, B), [0, 20]), "b", ACC, 14), txt(add(mid(A, C), [-14, 0]), "c", ACC, 14),
        cap(430, 300, "With A as the origin, b = AB and c = AC: M = (b + c)/2 and D = c/4. Matching coefficients on AM and BD puts P two fifths of the way from A to M, so AP : PM = 2 : 3." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  // Tangents from an outside point: the radius to each point of contact is perpendicular, so the distance from the center is r.
  DIAGRAMS["tangent-lines-from-point"] = [(() => {
    const O = [150, 165], r = 85, P = [400, 90], dv = sub(O, P), dist = Math.hypot(dv[0], dv[1]);
    const L = Math.sqrt(dist * dist - r * r), phi = Math.atan2(dv[1], dv[0]), al = Math.asin(r / dist);
    const T = [phi + al, phi - al].map(t => add(P, mul([Math.cos(t), Math.sin(t)], L)));
    const ok = T.every(t => Math.abs(Math.hypot(t[0] - O[0], t[1] - O[1]) - r) < 1e-6);
    const ext = t => add(P, mul(norm(sub(t, P)), L + 38));
    return wrap(430, 300, [
      circ(O, r, DIM, 2), seg(P, ext(T[0]), ACC, 2), seg(P, ext(T[1]), ACC, 2),
      seg(O, T[0], GLD, 1.6, "5 4"), seg(O, T[1], GLD, 1.6, "5 4"),
      rightAngle(T[0], O, P, 10, GLD), rightAngle(T[1], O, P, 10, GLD),
      dot(O, DIM, 4), dot(P, ACC, 4.5), dot(T[0], GLD, 4), dot(T[1], GLD, 4),
      txt(add(O, [0, 20]), "O", DIM, 13), txt(add(P, [10, 4]), "P", ACC, 13, "start"),
      txt(add(mid(O, T[0]), [-12, -4]), "r", GLD, 13, "end"), txt(add(mid(O, T[1]), [-12, 12]), "r", GLD, 13, "end"),
      cap(430, 300, "From an outside point P two tangents touch the circle. Each is a line at distance r from the center O, since the radius to the point of contact is perpendicular to it." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Common Figures helpers: equal-length ticks, and an angle arc at a vertex between two directions (radians, screen coordinates) ----
  const cfTick = (P, Q, n = 1, col = ACC) => { const m = mid(P, Q), u = norm(sub(Q, P)), q = perp(u); let o = "";
    for (let i = 0; i < n; i++) { const c = add(m, mul(u, (i - (n - 1) / 2) * 6)); o += seg(add(c, mul(q, 6)), add(c, mul(q, -6)), col, 1.8); } return o; };
  const cfArc = (V, t1, t2, r, col = GLD) => { const a = [V[0] + r * Math.cos(t1), V[1] + r * Math.sin(t1)], b = [V[0] + r * Math.cos(t2), V[1] + r * Math.sin(t2)];
    return `<path d="M ${pf(a)} A ${r} ${r} 0 0 ${t2 > t1 ? 1 : 0} ${pf(b)}" fill="none" stroke="${col}" stroke-width="1.8"/>`; };
  const cfAng = (V, P) => Math.atan2(P[1] - V[1], P[0] - V[0]);

  DIAGRAMS["isosceles-trapezoid"] = [(() => {
    const A = [70, 244], B = [360, 244], C = [295, 152], D = [135, 152], E = [135, 244], F = [295, 244], P = [215, 244 + (152 - 244) * (215 - 70) / (135 - 70)];
    const ok = Math.abs(Math.hypot(...sub(D, A)) - Math.hypot(...sub(C, B))) < 1e-9 && Math.abs((D[0] - P[0]) * (A[1] - P[1]) - (D[1] - P[1]) * (A[0] - P[0])) < 1e-6;
    return wrap(430, 300, [
      seg(D, P, FNT, 1.4, "4 4"), seg(C, P, FNT, 1.4, "4 4"),
      poly([A, B, C, D], DIM, 2), seg(D, E, GLD, 1.6, "5 4"), seg(C, F, GLD, 1.6, "5 4"), rightAngle(E, D, A, 10, GLD), rightAngle(F, C, B, 10, GLD),
      cfTick(A, D, 1), cfTick(B, C, 1),
      dot(P, FNT, 4), txt(add(P, [0, -10]), "apex", FNT, 12),
      txt(add(A, [-12, 16]), "A", DIM, 13), txt(add(B, [12, 16]), "B", DIM, 13), txt(add(C, [12, -6]), "C", DIM, 13), txt(add(D, [-12, -6]), "D", DIM, 13),
      txt(add(mid(A, B), [0, 22]), "B", DIM, 13), txt(add(mid(D, C), [0, -10]), "b", DIM, 13), txt(add(mid(D, E), [-12, 4]), "h", GLD, 13, "end"),
      txt(add(mid(A, E), [0, 18]), "(B − b)/2", GLD, 12),
      cap(430, 300, "Equal legs make the figure symmetric: the perpendiculars from the shorter base cut off congruent right triangles with horizontal legs (B − b)/2, and the legs, extended, meet at an apex." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["isosceles-trapezoid"] = {
    // Three equal sides and a longer base, with 60-degree base angles: half of a regular hexagon.
    legs: (() => {
      const R = 90, O = [215, 190], V = k => [O[0] + R * Math.cos(Math.PI * k / 3), O[1] - R * Math.sin(Math.PI * k / 3)];
      const hex = [0, 1, 2, 3, 4, 5].map(V);
      const ok = Math.abs(Math.hypot(...sub(hex[1], hex[2])) - R) < 1e-9 && Math.abs(Math.hypot(...sub(hex[0], hex[1])) - R) < 1e-9;
      return wrap(430, 230, [
        poly([hex[3], hex[2], hex[1], hex[0]], ACC, 2.2, ACCS), seg(hex[3], hex[0], DIM, 2),
        poly([hex[0], hex[5], hex[4], hex[3]], FNT, 1.2),
        cfTick(hex[3], hex[2], 1), cfTick(hex[2], hex[1], 1), cfTick(hex[1], hex[0], 1),
        txt(add(O, [0, 18]), "O", DIM, 13), dot(O, DIM, 3.5),
        cap(430, 230, "With three equal sides s and the longer base 2s, the base angles are 60° and the trapezoid is half of a regular hexagon of side s." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  DIAGRAMS["cube"] = [(() => {
    const e = 150, p = [78, -52], A = [92, 244], B = add(A, [e, 0]), D = add(A, [0, -e]), C = add(B, [0, -e]), Ep = add(A, p), F = add(B, p), H = add(D, p), G = add(C, p);
    const cen = [(B[0] + D[0] + Ep[0]) / 3, (B[1] + D[1] + Ep[1]) / 3], third = [A[0] + (G[0] - A[0]) / 3, A[1] + (G[1] - A[1]) / 3];
    const ok = Math.abs(cen[0] - third[0]) < 1e-9 && Math.abs(cen[1] - third[1]) < 1e-9;
    return wrap(430, 300, [
      seg(Ep, F, FNT, 1.3, "5 4"), seg(Ep, H, FNT, 1.3, "5 4"), seg(Ep, A, FNT, 1.3, "5 4"),
      poly([A, B, C, D], DIM, 2), seg(B, F, DIM, 2), seg(C, G, DIM, 2), seg(D, H, DIM, 2), seg(F, G, DIM, 2), seg(H, G, DIM, 2),
      poly([B, D, Ep], GLD, 1.8, GLDS), seg(A, G, ACC, 2),
      dot(A, DIM, 4.5), dot(third, ACC, 5),
      txt(add(A, [-12, 16]), "A", DIM, 13), txt(add(B, [12, 16]), "B", DIM, 13), txt(add(D, [-12, -4]), "D", DIM, 13), txt(add(Ep, [-12, -6]), "E", DIM, 13), txt(add(G, [12, -6]), "G", DIM, 13),
      cap(430, 300, "The plane through the three vertices B, D, E adjacent to A (shaded) cuts the space diagonal AG at the centroid of triangle BDE, one third of the way from A. The diagonal AG has length s√3." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["cube"] = {
    // The regular hexagon through the midpoints of six edges; its side and area are computed from the 3D points.
    section: (() => {
      const O = [215, 135], R = 100, V = k => [O[0] + R * Math.cos(Math.PI * k / 3), O[1] - R * Math.sin(Math.PI * k / 3)];
      const hex = [0, 1, 2, 3, 4, 5].map(V);
      const pts = [[1, .5, 0], [1, 1, .5], [.5, 1, 1], [0, .5, 1], [0, 0, .5], [.5, 0, 0]];
      const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      const sides = pts.map((p, i) => dist(p, pts[(i + 1) % 6]));
      const ok = sides.every(x => Math.abs(x - Math.SQRT2 / 2) < 1e-12);
      return wrap(430, 270, [
        poly(hex, ACC, 2, ACCS), ...hex.map(p => dot(p, GLD, 4.5)), dot(O, DIM, 3),
        txt(add(mid(hex[0], hex[1]), [14, -6]), "s√2/2", GLD, 12.5, "start"),
        cap(430, 270, "A plane through the center perpendicular to a space diagonal cuts the cube in a regular hexagon through the midpoints of six edges. Its side is s√2/2, so its area is 3√3s²/4." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  DIAGRAMS["regular-octagon"] = [(() => {
    const O = [215, 150], w = 200, x = w / (2 + Math.SQRT2), c = O[0] - w / 2, t = O[1] - w / 2;
    const P = [[c + x, t], [c + w - x, t], [c + w, t + x], [c + w, t + w - x], [c + w - x, t + w], [c + x, t + w], [c, t + w - x], [c, t + x]];
    const sides = P.map((p, i) => Math.hypot(...sub(P[(i + 1) % 8], p))), ok = sides.every(v => Math.abs(v - sides[0]) < 1e-9) && Math.abs(sides[0] - x * Math.SQRT2) < 1e-9;
    return wrap(430, 300, [
      poly([[c, t], [c + w, t], [c + w, t + w], [c, t + w]], FNT, 1.4, "none"), poly(P, ACC, 2.2, ACCS),
      seg(P[0], P[1], GLD, 3), seg([c, t], P[0], DIM, 1.8), seg([c, t], P[7], DIM, 1.8),
      txt(add(mid(P[0], P[1]), [0, -10]), "s", GLD, 13), txt(add(mid([c, t], P[0]), [0, -8]), "x", DIM, 12.5),
      txt(add(mid([c, t + w], [c + w, t + w]), [0, 18]), "(1 + √2)s", DIM, 12.5),
      cap(430, 300, "A regular octagon of side s is a square of side (1 + √2)s with four right isosceles corners of leg x = s/√2 cut off. The area is that square minus the four corners, 2(1 + √2)s²." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["regular-octagon"] = {
    // Two squares turned by 45 degrees about one center have the octagon's eight vertices.
    square: (() => {
      const O = [215, 130], R = 100, V = k => [O[0] + R * Math.cos(Math.PI * (2 * k + 1) / 8), O[1] - R * Math.sin(Math.PI * (2 * k + 1) / 8)];
      const P = [0, 1, 2, 3, 4, 5, 6, 7].map(V), sq1 = [0, 2, 4, 6].map(k => P[k]), sq2 = [1, 3, 5, 7].map(k => P[k]);
      const ok = Math.abs(Math.hypot(...sub(sq1[0], sq1[1])) - Math.hypot(...sub(sq2[0], sq2[1]))) < 1e-9;
      return wrap(430, 260, [
        circ(O, R, FNT, 1.2), poly(sq1, ACC, 1.8), poly(sq2, GLD, 1.8), poly(P, DIM, 2.2), ...P.map(p => dot(p, DIM, 3.5)),
        cap(430, 260, "The eight vertices of a regular octagon are the vertices of two squares with the same center, turned by 45° from each other, on one circle." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  DIAGRAMS["parallelogram-area"] = [(() => {
    const A = [70, 244], B = [270, 244], D = [150, 112], C = add(B, sub(D, A)), E = [150, 244], th = Math.atan2(A[1] - D[1], D[0] - A[0]);
    const a = B[0] - A[0], bb = Math.hypot(...sub(D, A)), h = A[1] - D[1], ok = Math.abs(h - bb * Math.sin(th)) < 1e-9 && Math.abs(a * h - a * bb * Math.sin(th)) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2), seg(D, E, GLD, 1.8, "5 4"), rightAngle(E, D, A, 10, GLD),
      cfArc(A, 0, -th, 30, ACC), txt(add(A, [46, -8]), "θ", ACC, 14),
      txt(add(mid(A, B), [0, 20]), "a", DIM, 14), txt(add(mid(A, D), [-14, -2]), "b", DIM, 14, "end"), txt(add(mid(D, E), [12, 4]), "h = b sin θ", GLD, 12.5, "start"),
      txt(add(A, [-12, 16]), "A", DIM, 13), txt(add(B, [12, 16]), "B", DIM, 13), txt(add(C, [12, -6]), "C", DIM, 13), txt(add(D, [-12, -6]), "D", DIM, 13),
      cap(430, 300, "With side a as the base, the height is h = b sin θ, so the area is ah = ab sin θ." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  BODY["parallelogram-area"] = {
    // Sliding the shaded right triangle from the left end to the right end turns the parallelogram into a rectangle of the same base and height.
    cut: (() => {
      const A = [70, 220], B = [250, 220], D = [140, 100], C = add(B, sub(D, A)), E = [140, 220], F = [320, 220];
      const area = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
      const ok = Math.abs(area([A, B, C, D]) - area([E, F, C, D])) < 1e-9;
      return wrap(430, 270, [
        poly([E, F, C, D], FNT, 1.4, "none"), poly([A, B, C, D], DIM, 2), poly([A, E, D], ACC, 1.6, ACCS), poly([B, F, C], ACC, 1.6, "none"),
        seg(D, E, GLD, 1.4, "5 4"), txt(add(mid(E, F), [0, 20]), "b", DIM, 14), txt(add(mid(D, E), [-12, 4]), "h", GLD, 13, "end"),
        cap(430, 270, "Cutting the shaded right triangle from the left end and sliding it to the right end (outline) turns the parallelogram into a rectangle with the same base b and height h." + (ok ? "" : " MISMATCH"))
      ]);
    })()
  };

  DIAGRAMS["parallelogram-vertices"] = [(() => {
    const A = [150, 190], B = [270, 170], C = [210, 90];
    const D1 = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]], D2 = [A[0] + B[0] - C[0], A[1] + B[1] - C[1]], D3 = [B[0] + C[0] - A[0], B[1] + C[1] - A[1]];
    const ok = [[D1, A, C, B], [D2, A, B, C], [D3, B, C, A]].every(([D, P, Q, R]) => Math.abs((P[0] + Q[0]) - (R[0] + D[0])) < 1e-9 && Math.abs((P[1] + Q[1]) - (R[1] + D[1])) < 1e-9);
    return wrap(430, 300, [
      poly([D1, D2, D3], FNT, 1.4, "none"), poly([A, B, C], DIM, 2), seg(A, D1, ACC, 1.4, "5 4"), seg(C, D1, ACC, 1.4, "5 4"), seg(A, D2, GLD, 1.4, "5 4"), seg(B, D2, GLD, 1.4, "5 4"), seg(B, D3, GRN, 1.4, "5 4"), seg(C, D3, GRN, 1.4, "5 4"),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D1, ACC, 4.5), dot(D2, GLD, 4.5), dot(D3, GRN, 4.5),
      txt(add(A, [-10, 16]), "A", DIM, 13), txt(add(B, [10, 16]), "B", DIM, 13), txt(add(C, [0, 20]), "C", DIM, 13),
      txt(add(D1, [-12, -4]), "A + C − B", ACC, 12, "end"), txt(add(D2, [0, 20]), "A + B − C", GLD, 12), txt(add(D3, [12, -4]), "B + C − A", GRN, 12, "start"),
      cap(430, 300, "Three points give three parallelograms. Their fourth vertices A + C − B, A + B − C, and B + C − A form the triangle that has A, B, and C as the midpoints of its sides." + (ok ? "" : " MISMATCH"))
    ]);
  })()];


  // Perpendicularity lemma: a quadrilateral with perpendicular diagonals; the squares of opposite sides add up equally.
  DIAGRAMS["perpendicularity-lemma"] = [(() => {
    const P = [205, 170], u = norm([1, -0.26]), v = perp(u);
    const A = add(P, mul(u, -150)), C = add(P, mul(u, 135)), B = add(P, mul(v, -100)), D = add(P, mul(v, 118));
    const sq = (p, q) => dist(p, q) * dist(p, q);
    const ok = Math.abs((sq(A, B) + sq(C, D)) - (sq(B, C) + sq(D, A))) < 1e-6;
    const lab = (p, s) => txt(add(away(p, P, 17), [0, 5]), s, DIM, 14);
    return wrap(430, 340, [
      poly([A, B, C, D], DIM, 2),
      seg(A, C, ACC, 2), seg(B, D, GLD, 2),
      rightAngle(P, C, D, 11, FNT),
      dot(P, FNT, 3.5), dot(A, DIM, 4.5), dot(B, DIM, 4.5), dot(C, DIM, 4.5), dot(D, DIM, 4.5),
      lab(A, "A"), lab(B, "B"), lab(C, "C"), lab(D, "D"),
      cap(430, 340, "When the diagonals are perpendicular, the squares of opposite sides add to the same total: AB² + CD² = BC² + DA². Read backwards, equal totals prove the diagonals are perpendicular." + (ok ? "" : " MISMATCH"))
    ]);
  })()];


  // Carnot's perpendicularity theorem: three perpendiculars to the sides, concurrent exactly when the alternating sum is zero.
  DIAGRAMS["carnots-perpendicularity-theorem"] = [(() => {
    const A = [170, 40], B = [50, 282], C = [390, 282];
    const D = lerp(B, C, 0.45), E = lerp(C, A, 0.5);
    const sq = (p, q) => dist(p, q) * dist(p, q);
    const S0 = sq(B, D) - sq(D, C) + sq(C, E) - sq(E, A);
    const s = (1 - S0 / sq(A, B)) / 2, F = lerp(A, B, s);
    const sum = sq(B, D) - sq(D, C) + sq(C, E) - sq(E, A) + sq(A, F) - sq(F, B);
    const P = lineInt(D, add(D, perp(sub(C, B))), E, add(E, perp(sub(A, C))));
    const dr = (X, p, q) => { const n = norm(perp(sub(q, p))); return seg(add(X, mul(n, -dist(X, P) - 38)), add(X, mul(n, 32)), GLD, 1.8, "6 4"); };
    const ok = Math.abs(sum) < 1e-6 && dist(foot(P, A, B), F) < 1e-6;
    return wrap(430, 330, [
      poly([A, B, C], DIM, 2),
      dr(D, B, C), dr(E, C, A), dr(F, A, B),
      dot(P, GRN, 4.5), txt(add(P, [10, -9]), "P", GRN, 13),
      dot(D, GLD, 4), dot(E, GLD, 4), dot(F, GLD, 4),
      txt(add(A, [0, -9]), "A", DIM, 14), txt(add(B, [-12, 14]), "B", DIM, 14), txt(add(C, [12, 14]), "C", DIM, 14),
      txt(add(D, [0, 20]), "D", GLD, 13), txt(add(E, [14, 4]), "E", GLD, 13), txt(add(F, [-14, 2]), "F", GLD, 13),
      cap(430, 330, "The perpendiculars at D, E, F meet at P exactly when BD² − DC² + CE² − EA² + AF² − FB² = 0. Here F was solved from that equation, so the three lines pass through P." + (ok ? "" : " MISMATCH"))
    ]);
  })()];


  // Iran lemma: BI, the contact chord EF, and the midline parallel to AB meet at the foot of the perpendicular from C to BI.
  DIAGRAMS["iran-lemma"] = [(() => {
    const A = [112, 44], B = [36, 286], C = [396, 286], T = [A, B, C];
    const I = incenterOf(A, B, C), E = foot(I, C, A), F = foot(I, A, B), r = dist(I, foot(I, B, C));
    const K = lineInt(B, I, E, F), Mb = mid(C, A), Ma = mid(B, C);
    const cross = (p, q) => p[0] * q[1] - p[1] * q[0];
    const onLine = (P, Q, X) => Math.abs(cross(sub(Q, P), sub(X, P))) < 1e-6 * dist(P, Q) * Math.max(1, dist(P, X));
    // K is the foot from C to BI, and it lies on all three lines: BI, EF, and the midline.
    const ok = Math.abs(sub(C, K)[0] * sub(I, B)[0] + sub(C, K)[1] * sub(I, B)[1]) < 1e-6 * dist(C, K) * dist(I, B) &&
      onLine(B, I, K) && onLine(E, F, K) && onLine(Ma, Mb, K) && !insidePoly(K, T);
    // Each of the three lines runs all the way to K: solid inside the triangle, dashed outside it.
    return wrap(430, 330, [
      poly(T, DIM, 2), circ(I, r, FNT, 1.5),
      segIn(B, K, T, ACC, 1.8), segIn(F, K, T, GLD, 1.8), segIn(Ma, K, T, GRN, 1.8),
      ticksOn(C, Mb, 1, GRN), ticksOn(Mb, A, 1, GRN), ticksOn(B, Ma, 2, GRN), ticksOn(Ma, C, 2, GRN),
      seg(C, K, DIM, 1.6, "5 4"), rightAngle(K, C, B, 10, FNT),
      dot(I, FNT, 3.5), dot(E, GLD, 4), dot(F, GLD, 4), dot(Ma, GRN, 3.5), dot(Mb, GRN, 3.5), dot(K, GRN, 5),
      txt(add(A, [0, -9]), "A", DIM, 14), txt(add(B, [-12, 14]), "B", DIM, 14), txt(add(C, [12, 14]), "C", DIM, 14),
      txt(add(E, [-3, -12]), "E", GLD, 13), txt(add(F, [-13, -2]), "F", GLD, 13), txt(add(I, [4, 17]), "I", FNT, 13), txt(add(K, [12, -9]), "K", GRN, 14),
      cap(430, 330, "The bisector BI, the contact chord EF, and the midline through the midpoints of CB and CA (the tick marks show the equal halves) all pass through K, the foot of the perpendicular from C to BI, so ∠BKC = 90°. Each line is solid inside the triangle and dashed where it is extended to K." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Steiner's ratio theorem: isogonal cevians AD and AE cut BC in ratios whose product is (AB/AC)^2.
  DIAGRAMS["steiner-ratio-theorem"] = [(() => {
    const A = [150, 40], B = [36, 286], C = [400, 286], T = [A, B, C];
    const D = lerp(B, C, 0.26);
    const u = norm(sub(B, A)), v = norm(sub(C, A)), bis = norm(add(u, v)), w = sub(D, A);
    const refl = sub(mul(bis, 2 * (w[0] * bis[0] + w[1] * bis[1])), w);
    const E = lineInt(A, add(A, refl), B, C);
    const lhs = (dist(B, D) / dist(D, C)) * (dist(B, E) / dist(E, C)), rhs = Math.pow(dist(A, B) / dist(A, C), 2);
    const ok = Math.abs(lhs - rhs) < 1e-9 * rhs && Math.abs(angDeg(A, B, D) - angDeg(A, E, C)) < 1e-6;
    return wrap(430, 330, [
      poly(T, DIM, 2),
      seg(A, D, ACC, 2), seg(A, E, GLD, 2),
      angleArc(A, B, D, 38, ACC), angleArc(A, E, C, 38, GLD),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(D, ACC, 4.5), dot(E, GLD, 4.5),
      txt(add(A, [0, -10]), "A", DIM, 14), txt(add(B, [-12, 14]), "B", DIM, 14), txt(add(C, [12, 14]), "C", DIM, 14),
      txt(add(D, [0, 20]), "D", ACC, 13), txt(add(E, [0, 20]), "E", GLD, 13),
      cap(430, 330, "AD and AE are reflections of each other in the bisector of angle A, so the marked angles BAD and EAC are equal. The two ratios they cut on BC multiply to (AB/AC)²: (BD/DC)·(BE/EC) = AB²/AC²." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Isogonal line lemma: X, Y on isogonal lines through A; P = BX ∩ CY and Q = BY ∩ CX give isogonal lines AP, AQ.
  DIAGRAMS["isogonal-line-lemma"] = [(() => {
    const A = [196, 36], B = [34, 290], C = [404, 290], T = [A, B, C];
    const u = norm(sub(B, A)), v = norm(sub(C, A)), bis = norm(add(u, v));
    const reflect = w => sub(mul(bis, 2 * (w[0] * bis[0] + w[1] * bis[1])), w);
    const dX = rotv(u, -0.2), X = add(A, mul(dX, 205));
    const Y = add(A, mul(reflect(dX), 150));
    const P = lineInt(B, X, C, Y), Q = lineInt(B, Y, C, X);
    const far = (S, a, b) => dist(S, a) > dist(S, b) ? a : b;
    const rq = reflect(sub(P, A)), wq = sub(Q, A);
    const ok = Math.abs(rq[0] * wq[1] - rq[1] * wq[0]) < 1e-6 * Math.hypot(...rq) * Math.hypot(...wq) && insideTri(P, A, B, C) && insideTri(Q, A, B, C);
    return wrap(430, 330, [
      poly(T, DIM, 2),
      seg(A, X, GLD, 1.8), seg(A, Y, GLD, 1.8),
      seg(B, far(B, X, P), FNT, 1.4), seg(C, far(C, Y, P), FNT, 1.4), seg(B, far(B, Y, Q), FNT, 1.4), seg(C, far(C, X, Q), FNT, 1.4),
      seg(A, P, ACC, 2), seg(A, Q, ACC, 2),
      angleArc(A, B, X, 30, GLD), angleArc(A, Y, C, 30, GLD),
      angleArc(A, B, Q, 52, ACC, true), angleArc(A, P, C, 52, ACC, true),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(X, GLD, 4.5), dot(Y, GLD, 4.5), dot(P, ACC, 4.5), dot(Q, ACC, 4.5),
      txt(add(A, [0, -10]), "A", DIM, 14), txt(add(B, [-12, 14]), "B", DIM, 14), txt(add(C, [12, 14]), "C", DIM, 14),
      gapLabel(X, [A, B, C, P, Q], "X", GLD, 13, 15), gapLabel(Y, [A, B, C, P, Q], "Y", GLD, 13, 15),
      gapLabel(P, [A, B, C, X, Y], "P", ACC, 13, 15), gapLabel(Q, [A, B, C, X, Y], "Q", ACC, 13, 15),
      cap(430, 330, "AX and AY are isogonal (gold arcs equal). Crossing the lines from B and C gives P = BX ∩ CY and Q = BY ∩ CX, and AP and AQ are isogonal as well: the blue arcs BAQ and PAC are equal, so ∠BAP = ∠QAC." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Linearity of power of a point: the difference of the powers is 2·O1O2 times the signed distance to the radical axis.
  DIAGRAMS["power-of-a-point-linearity"] = [(() => {
    const O1 = [118, 190], r1 = 78, O2 = [318, 190], r2 = 52;
    const pw = (P, O, r) => dist(P, O) * dist(P, O) - r * r;
    const d12 = dist(O1, O2), xa = (d12 * d12 + r1 * r1 - r2 * r2) / (2 * d12);
    const R = [O1[0] + xa, O1[1]];
    const P = [262, 52], F = [R[0], P[1]];
    const T1 = tangentPoints(O1, r1, P)[1], T2 = tangentPoints(O2, r2, P)[0];
    const f = pw(P, O1, r1) - pw(P, O2, r2);
    const ok = Math.abs(f - 2 * d12 * (P[0] - R[0])) < 1e-6 * Math.abs(f) && Math.abs(pw(R, O1, r1) - pw(R, O2, r2)) < 1e-6;
    return wrap(430, 330, [
      circ(O1, r1, DIM, 1.8), circ(O2, r2, DIM, 1.8),
      seg([R[0], 22], [R[0], 300], GRN, 1.8),
      seg(O1, O2, FNT, 1.4, "5 4"),
      seg(P, T1, ACC, 1.8), seg(P, T2, GLD, 1.8),
      seg(P, F, PUR, 2), rightAngle(F, P, [R[0], 300], 9, FNT),
      dot(O1, DIM, 3.5), dot(O2, DIM, 3.5), dot(P, DIM, 4.5), dot(T1, ACC, 3.5), dot(T2, GLD, 3.5),
      txt(add(O1, [0, 18]), "O₁", DIM, 13), txt(add(O2, [0, 18]), "O₂", DIM, 13), txt(add(P, [12, -6]), "P", DIM, 14, "start"),
      txt([R[0] + 8, 296], "ℓ", GRN, 14, "start"), txt([mid(P, F)[0], P[1] - 9], "d", PUR, 13),
      txt(add(O1, [-r1 * 0.78, r1 * 0.78 + 12]), "ω₁", DIM, 13), txt(add(O2, [r2 * 0.82, r2 * 0.82 + 12]), "ω₂", DIM, 13),
      cap(430, 330, "The radical axis ℓ is where the two powers are equal. For any point P, the difference of the squared tangent lengths, PT₁² − PT₂², is 2·O₁O₂ times the distance d from P to ℓ, so it changes linearly as P moves." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Humpty and Queue points: X is the foot from H to the median AM, on circle (BHC); Q is where line MH meets the circumcircle again.
  DIAGRAMS["humpty-queue-points"] = [(() => {
    const O = [215, 168], R = 128;
    const A = onC(O, R, -112), B = onC(O, R, 158), C = onC(O, R, 24), T = [A, B, C];
    const H = orthocenterOf(A, B, C), M = mid(B, C), X = foot(H, A, M), Ap = sub(mul(M, 2), H);
    // second intersection of line A'H with the circumcircle
    const u = norm(sub(H, Ap)), w = sub(Ap, O), bq = w[0] * u[0] + w[1] * u[1], Q = add(Ap, mul(u, -2 * bq));
    const O2 = sub(mul(M, 2), O);
    const ok = Math.abs(dist(O2, X) - R) < 1e-6 && Math.abs(dist(O2, H) - R) < 1e-6 &&
      Math.abs(dist(M, X) * dist(M, A) - dist(M, B) * dist(M, B)) < 1e-6 * dist(M, B) * dist(M, B) &&
      Math.abs(dist(O, Q) - R) < 1e-6 && Math.abs((A[0] - Q[0]) * (H[0] - Q[0]) + (A[1] - Q[1]) * (H[1] - Q[1])) < 1e-6 * dist(A, Q) * dist(H, Q);
    // the arc of (BHC) inside the circumcircle, from B over H to C
    const arcBHC = `<path d="M ${pf(B)} A ${R} ${R} 0 0 1 ${pf(C)}" fill="none" stroke="${GRN}" stroke-width="1.5" stroke-dasharray="6 4"/>`;
    return wrap(430, 330, [
      circ(O, R, FNT, 1.5), arcBHC, poly(T, DIM, 2),
      seg(A, M, ACC, 1.8), seg(H, X, ACC, 1.6), rightAngle(X, H, A, 8, FNT),
      segIn(M, Q, T, GLD, 1.8), seg(A, Q, GLD, 1.6), rightAngle(Q, A, H, 9, FNT),
      dot(H, DIM, 4), dot(M, DIM, 3.5), dot(X, ACC, 5), dot(Q, GLD, 5),
      txt(add(A, [0, -10]), "A", DIM, 14), txt(add(B, [-13, 12]), "B", DIM, 14), txt(add(C, [13, 12]), "C", DIM, 14),
      txt(add(M, [0, 18]), "M", DIM, 13), gapLabel(H, [A, B, C, M, X, Q], "H", DIM, 13, 15), gapLabel(X, [A, M, H, B, C], "X", ACC, 13, 15),
      txt(add(Q, mul(norm(sub(Q, O)), 15)), "Q", GLD, 14),
      cap(430, 330, "X, the Humpty point, is the foot of the perpendicular from H to the median AM, and it lies on the dashed circle through B, H, C. Q, the Queue point, is where line MH meets the circumcircle again (solid inside the triangle, dashed outside), and ∠AQH = 90°." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Desargues Involution Theorem: the sides, diagonals, and circle through A, B, C, D cut line ℓ in four pairs of one involution.
  DIAGRAMS["desargues-involution"] = [(() => {
    const O = [215, 128], R = 100, y = 219;
    const A = onC(O, R, 16.1), B = onC(O, R, 137.2), C = onC(O, R, 298.5), D = onC(O, R, 356.0);
    const L0 = [0, y], L1 = [1, y];
    const at = (P, Q) => lineInt(P, Q, L0, L1);
    const pairs = [[at(A, B), at(C, D), ACC], [at(A, C), at(B, D), GLD], [at(A, D), at(B, C), GRN]];
    const h = y - O[1], wq = Math.sqrt(R * R - h * h), U = [O[0] - wq, y], V = [O[0] + wq, y];
    const ts = pairs.map(p => [p[0][0], p[1][0]]).concat([[U[0], V[0]]]);
    const det3 = (a, b, c) => { const r = q => [q[0] * q[1], q[0] + q[1], 1]; const [p, q, s] = [r(a), r(b), r(c)];
      return p[0] * (q[1] * s[2] - q[2] * s[1]) - p[1] * (q[0] * s[2] - q[2] * s[0]) + p[2] * (q[0] * s[1] - q[1] * s[0]); };
    const sc = Math.pow(Math.max(...ts.flat().map(Math.abs)), 4);
    const ok = Math.abs(det3(ts[0], ts[1], ts[2])) < 1e-9 * sc && Math.abs(det3(ts[0], ts[1], ts[3])) < 1e-9 * sc;
    const disk = Array.from({ length: 96 }, (_, k) => onC(O, R, k * 3.75));
    const far = (P, Q, S) => dist(S, P) > dist(S, Q) ? P : Q;
    const parts = [circ(O, R, PUR, 1.8), seg([16, y], [414, y], DIM, 2)];
    [[A, B, 0], [C, D, 0], [A, C, 1], [B, D, 1], [A, D, 2], [B, C, 2]].forEach(([P, Q, k]) => {
      const S = at(P, Q);
      parts.push(segIn(far(P, Q, S), S, disk, pairs[k][2], 1.6));
    });
    pairs.forEach(p => parts.push(dot(p[0], p[2], 4), dot(p[1], p[2], 4)));
    parts.push(dot(U, PUR, 4), dot(V, PUR, 4));
    [A, B, C, D].forEach((P, k) => parts.push(dot(P, DIM, 4), txt(add(P, mul(norm(sub(P, O)), 15)), "ABCD"[k], DIM, 14)));
    parts.push(txt([410, y + 18], "ℓ", DIM, 14, "end"));
    parts.push(cap(430, 260, "The line ℓ meets the sides and diagonals of ABCD in three pairs, AB with CD (blue), AC with BD (gold), AD with BC (green), and the circle in a fourth pair (purple). All four pairs belong to one involution of ℓ. Each line is solid inside the circle and dashed where it is extended to ℓ." + (ok ? "" : " MISMATCH")));
    return wrap(430, 260, parts);
  })()];


  // Shooting Lemma, drawn from the card's example: BC = 8, the arc midpoint M two above BC,
  // and the circle tangent to BC at D with BD = 3, on the far side of BC from M.
  DIAGRAMS["shooting-lemma"] = [(() => {
    const k = 30, P = (x, y) => [215 + k * x, 45 + k * (2 - y)];
    const B = P(-4, 0), C = P(4, 0), M = P(0, 2), O = P(0, -3), R = 5 * k;
    const Dt = P(-1, 0), W = P(-1, -3.75), r = 3.75 * k;
    const T = add(O, mul(sub(W, O), R / (R - r)));                 // the point of tangency of the two circles
    const ok = Math.abs(dist(O, T) - R) < 1e-6 && Math.abs(dist(W, T) - r) < 1e-6 &&
      Math.abs((Dt[0] - T[0]) * (M[1] - T[1]) - (Dt[1] - T[1]) * (M[0] - T[0])) < 1e-6 * R * R &&
      Math.abs(dist(M, Dt) * dist(M, T) - dist(M, B) ** 2) < 1e-6 * R * R &&
      Math.abs(dist(Dt, T) / k - 3 * Math.sqrt(5)) < 1e-9;
    return wrap(430, 360, [
      circ(O, R, FNT, 1.5), circ(W, r, GLD, 1.8),
      seg(B, C, DIM, 2), seg(M, B, GRN, 1.6), seg(M, C, GRN, 1.6), ticksOn(M, B, 1, GRN), ticksOn(M, C, 1, GRN),
      seg(M, T, ACC, 2),
      dot(M, ACC, 4.5), dot(T, ACC, 4.5), dot(Dt, GLD, 4.5), dot(B, DIM, 3.5), dot(C, DIM, 3.5),
      txt(add(M, [0, -10]), "M", ACC, 14), txt(add(T, [-12, 12]), "T", ACC, 14), txt(add(Dt, [12, -8]), "D", GLD, 14),
      txt(add(B, [-14, 4]), "B", DIM, 14), txt(add(C, [14, 4]), "C", DIM, 14),
      cap(430, 360, "The gold circle touches chord BC at D and the circle at T. Line TD passes through M, the midpoint of the arc BC on the other side of BC, and MD · MT = MB² = MC² (MB = MC, ticked). Here BC = 8, M is 2 above BC and BD = 3, so MD = √5, MT = 20/√5 = 4√5 and DT = 3√5." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Dumpty point of the card's example triangle, AB = 7, CA = 11, BC = 12: AK = 11, AD = DK = 11/2.
  // The tangents at B and C meet far below BC for this triangle, so T is described, not drawn.
  DIAGRAMS["dumpty-point"] = [(() => {
    const k = 26, P = (x, y) => [215 + k * (x - 6), 22 + k * (7.12 - y)];
    const A = P(3, Math.sqrt(40)), B = P(0, 0), C = P(12, 0), tri = [A, B, C];
    const O = circumcenterOf(A, B, C), R = dist(O, A), Mbc = mid(B, C);
    const Tt = add(O, mul(sub(Mbc, O), R * R / dist(Mbc, O) ** 2));  // the tangents at B and C meet here
    const u = sub(Tt, A), tq = -2 * ((A[0] - O[0]) * u[0] + (A[1] - O[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2);
    const K = add(A, mul(u, tq)), Dp = mid(A, K);
    const O2 = circumcenterOf(B, O, C);
    const ang = (U, V, Wp) => { const a = sub(U, V), b = sub(Wp, V); return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)); };
    const ok = Math.abs(dist(A, K) / k - 11) < 1e-6 && Math.abs(dist(O2, Dp) - dist(O2, B)) < 1e-6 &&
      Math.abs(dist(Dp, A) ** 2 - dist(Dp, B) * dist(Dp, C)) < 1e-6 * k * k &&
      Math.abs(ang(Dp, B, A) - ang(Dp, A, C)) < 1e-9 && Math.abs(ang(Dp, A, B) - ang(Dp, C, A)) < 1e-9;
    return wrap(430, 350, [
      circ(O, R, FNT, 1.5), circ(O2, dist(O2, B), GRN, 1.4, "none", "6 4"),
      poly(tri, DIM, 2), segIn(A, K, tri, ACC, 2), ticksOn(A, Dp, 1, ACC), ticksOn(Dp, K, 1, ACC),
      seg(Dp, B, GLD, 1.5), seg(Dp, C, GLD, 1.5),
      dot(O, DIM, 3.5), dot(Dp, GLD, 5), dot(K, ACC, 4),
      txt(add(A, [0, -10]), "A", DIM, 14), txt(add(B, [-13, 8]), "B", DIM, 14), txt(add(C, [13, 8]), "C", DIM, 14),
      txt(add(O, [12, -6]), "O", DIM, 13), txt(add(Dp, [15, 6]), "D", GLD, 14), txt(add(K, [-13, 8]), "K", ACC, 14),
      cap(430, 350, "The symmedian from A (blue, solid inside the triangle, dashed beyond BC) meets the circumcircle again at K; extended, it would reach the point where the tangents at B and C meet. The Dumpty point D is the midpoint of AK (ticks). It lies on the dashed green circle through B, O, C, and DA² = DB · DC. Here AB = 7, CA = 11, BC = 12, so AK = 11, DB = 7/2 and DC = 121/14." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // √bc inversion on the triangle of the card's example, AB = 5, AC = 8, angle A = 60°.
  DIAGRAMS["sqrt-bc-inversion"] = [(() => {
    const k = 25, P = (x, y) => [125 + k * x, 175 - k * y];
    const A = P(2.5, 2.5 * Math.sqrt(3)), B = P(0, 0), C = P(7, 0), tri = [A, B, C];
    const a = dist(B, C), b = dist(C, A), c = dist(A, B);
    const O = circumcenterOf(A, B, C), R = dist(O, A);
    const bis = norm(add(mul(sub(B, A), 1 / c), mul(sub(C, A), 1 / b)));
    const phi = Q => {                                              // invert at A with r² = bc, then reflect in the bisector
      const v = sub(Q, A), q = add(A, mul(v, b * c / (v[0] ** 2 + v[1] ** 2)));
      const w = sub(q, A), pr = mul(bis, w[0] * bis[0] + w[1] * bis[1]);
      return add(A, sub(mul(pr, 2), w));
    };
    const Pp = lerp(B, C, 2 / 7), Pc = phi(Pp);                      // P' on BC with BP' = 2, and its partner P on the circle
    const I = mul(add(add(mul(A, a), mul(B, b)), mul(C, c)), 1 / (a + b + c));
    const IA = mul(add(add(mul(A, -a), mul(B, b)), mul(C, c)), 1 / (b + c - a));
    const ok = dist(phi(B), C) < 1e-6 && Math.abs(dist(O, Pc) - R) < 1e-6 && dist(phi(I), IA) < 1e-6 &&
      Math.abs(dist(A, I) * dist(A, IA) - b * c) < 1e-6 * b * c && Math.abs(dist(A, Pc) * dist(A, Pp) - b * c) < 1e-6 * b * c;
    return wrap(430, 380, [
      circ(O, R, FNT, 1.5), seg(lerp(B, C, -0.25), lerp(B, C, 1.25), DIM, 1.2),
      segIn(A, IA, tri, GRN, 1.4, "5 4"),
      poly(tri, DIM, 2), segIn(A, Pc, tri, GLD, 1.8), seg(A, Pp, ACC, 1.8),
      angleArc(A, B, Pp, 34, PUR), angleArc(A, Pc, C, 34, PUR),
      dot(I, GRN, 4), dot(IA, GRN, 4.5), dot(Pc, GLD, 4.5), dot(Pp, ACC, 4.5),
      txt(add(A, [0, -10]), "A", DIM, 14), txt(add(B, [-13, 4]), "B", DIM, 14), txt(add(C, [13, 4]), "C", DIM, 14),
      txt(add(I, [12, 2]), "I", GRN, 13), txt(add(IA, [13, -19]), subT("I", "A"), GRN, 13),
      txt(add(Pc, [-12, 12]), "P", GLD, 14), txt(add(Pp, [4, -10]), "P′", ACC, 14),
      cap(430, 380, "The map inverts at A with radius √(bc) and reflects in the bisector of angle A (green). P on the circumcircle goes to P′ on line BC: AP and AP′ make equal angles with the sides (purple) and AP · AP′ = bc. B and C swap, and so do the incenter I and the excenter I<sub>A</sub>, with AI · AI<sub>A</sub> = bc. Here AB = 5, AC = 8 and A = 60°." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Van Aubel's Theorem for cevians, with the card's example: AF:FB = 1:2 and BD:DC = 3:4 force
  // AE:EC = 3:8 (Ceva) and AP:PD = 1/2 + 3/8 = 7/8.
  DIAGRAMS["van-aubel-cevians"] = [(() => {
    const A = [170, 40], B = [50, 290], C = [390, 290], tri = [A, B, C];
    const F = lerp(A, B, 1 / 3), Dp = lerp(B, C, 3 / 7), P = lineInt(A, Dp, C, F), E = lineInt(B, P, A, C);
    const ok = Math.abs(dist(A, E) / dist(E, C) - 3 / 8) < 1e-9 && Math.abs(dist(A, P) / dist(P, Dp) - 7 / 8) < 1e-9 &&
      Math.abs(dist(A, P) / dist(P, Dp) - (dist(A, F) / dist(F, B) + dist(A, E) / dist(E, C))) < 1e-9;
    const side = (U, V, t, d) => add(mid(U, V), mul(norm(perp(sub(V, U))), d * t));
    return wrap(430, 330, [
      poly(tri, DIM, 2),
      seg(A, F, GLD, 3), seg(F, B, GLD, 1.2), seg(A, E, GRN, 3), seg(E, C, GRN, 1.2),
      seg(A, P, ACC, 3.2), seg(P, Dp, ACC, 1.6), seg(B, E, FNT, 1.4), seg(C, F, FNT, 1.4),
      dot(P, ACC, 5), dot(Dp, ACC, 4), dot(E, GRN, 4), dot(F, GLD, 4),
      txt(add(A, [0, -10]), "A", DIM, 14), txt(add(B, [-13, 8]), "B", DIM, 14), txt(add(C, [13, 8]), "C", DIM, 14),
      txt(add(F, [-14, 2]), "F", GLD, 14), txt(add(E, [14, 0]), "E", GRN, 14), txt(add(Dp, [0, 20]), "D", ACC, 14),
      txt(add(P, [14, 8]), "P", ACC, 14),
      txt(side(A, F, 1, 15), "1", GLD, 12.5), txt(side(F, B, 1, 15), "2", GLD, 12.5),
      txt(side(A, E, -1, 15), "3", GRN, 12.5), txt(side(E, C, -1, 15), "8", GRN, 12.5),
      txt(side(B, Dp, -1, 14), "3", DIM, 12.5), txt(side(Dp, C, -1, 14), "4", DIM, 12.5),
      cap(430, 330, "The pieces next to A are drawn thick. AF : FB = 1 : 2 (gold) and AE : EC = 3 : 8 (green), so AP : PD = 1/2 + 3/8 = 7/8 (blue). Ceva fixes AE : EC from AF : FB and BD : DC = 3 : 4." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Archimedes' Broken Chord, with the card's example: AB = 4, BC = 10, angle ABC = 60°, so
  // BF = 3, FC = 7, MF = 3√3, MB = 6. G on BC with GC = AB is the point the proof uses.
  DIAGRAMS["archimedes-broken-chord"] = [(() => {
    const k = 28, P = (x, y) => [75 + k * x, 22 + k * (4.46 - y)];
    const B = P(0, 0), C = P(10, 0), A = P(2, 2 * Math.sqrt(3));
    const O = circumcenterOf(A, B, C), R = dist(O, A), mAC = mid(A, C);
    const cand = [add(O, mul(norm(sub(mAC, O)), R)), add(O, mul(norm(sub(mAC, O)), -R))];
    const sideAC = Q => (C[0] - A[0]) * (Q[1] - A[1]) - (C[1] - A[1]) * (Q[0] - A[0]);
    const M = sideAC(cand[0]) * sideAC(B) > 0 ? cand[0] : cand[1];        // the arc midpoint on B's side of AC
    const F = foot(M, B, C), G = lerp(C, B, 4 / 10);
    const ok = Math.abs((dist(A, B) + dist(B, F) - dist(F, C)) / k) < 1e-9 && Math.abs(dist(B, F) / k - 3) < 1e-9 &&
      Math.abs(dist(M, F) / k - 3 * Math.sqrt(3)) < 1e-9 && Math.abs(dist(M, B) / k - 6) < 1e-9 && Math.abs(dist(M, B) - dist(M, G)) < 1e-9;
    return wrap(430, 330, [
      circ(O, R, FNT, 1.5),
      seg(A, B, ACC, 2.4), seg(B, C, ACC, 2.4), seg(M, A, FNT, 1.2, "4 3"), seg(M, C, FNT, 1.2, "4 3"),
      seg(M, B, GRN, 1.4), seg(M, G, GRN, 1.4), seg(M, F, GLD, 1.8, "5 4"), rightAngle(F, M, C, 8, GLD),
      ticksOn(A, B, 1, ACC), ticksOn(G, C, 1, ACC), ticksOn(B, F, 2, GLD), ticksOn(F, G, 2, GLD),
      dot(A, DIM, 4), dot(B, DIM, 4), dot(C, DIM, 4), dot(M, GLD, 5), dot(F, GLD, 4.5), dot(G, GRN, 4),
      txt(add(A, [-4, -11]), "A", DIM, 14), txt(add(B, [-14, -4]), "B", DIM, 14), txt(add(C, [13, 6]), "C", DIM, 14),
      txt(add(M, [0, 19]), "M", GLD, 14), txt(add(F, [10, -9]), "F", GLD, 14), txt(add(G, [0, -9]), "G", GRN, 14),
      cap(430, 330, "M is the midpoint of the arc AC through B, and F is the foot from M to the longer chord BC. Marking G with GC = AB (one tick) makes MB = MG, so F is the midpoint of BG (two ticks), and AB + BF = FC. Here AB = 4, BC = 10 and ∠ABC = 60°: BF = 3, FC = 7, MF = 3√3." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // ---- Gap-scan cards, batch 1 (2026-10-12) ----
  // Orthogonal circles of the card's example: radii 3 and 4, centers 5 apart.
  DIAGRAMS["orthogonal-circles"] = [(() => {
    const k = 30, P = (x, y) => [110 + k * x, 150 - k * y];
    const O1 = P(0, 0), O2 = P(5, 0), X = P(9 / 5, 12 / 5), X2 = P(9 / 5, -12 / 5);
    const ok = Math.abs(dist(O1, X) - 3 * k) < 1e-9 && Math.abs(dist(O2, X) - 4 * k) < 1e-9 &&
      Math.abs((X[0] - O1[0]) * (X[0] - O2[0]) + (X[1] - O1[1]) * (X[1] - O2[1])) < 1e-6;
    return wrap(430, 300, [
      circ(O1, 3 * k, ACC, 1.8), circ(O2, 4 * k, GLD, 1.8),
      seg(O1, O2, FNT, 1.2), seg(X, X2, DIM, 1.4, "5 4"),
      seg(O1, X, ACC, 2), seg(O2, X, GLD, 2), rightAngle(X, O1, O2, 11, DIM),
      dot(O1, ACC, 4), dot(O2, GLD, 4), dot(X, DIM, 4), dot(X2, DIM, 3.5),
      txt(add(O1, [-6, 18]), subT("O", "1"), ACC, 14), txt(add(O2, [8, 18]), subT("O", "2"), GLD, 14), txt(add(X, [0, -12]), "X", DIM, 14),
      txt(add(mid(O1, X), [-12, -4]), "3", ACC, 13), txt(add(mid(O2, X), [12, -4]), "4", GLD, 13), txt(add(mid(O1, O2), [26, 16]), "5", FNT, 13),
      cap(430, 300, "Radii 3 and 4 with centers 5 apart: the radii to the crossing point X meet at a right angle, so each radius is tangent to the other circle. The common chord (dashed) is twice the altitude from X, 2 · 12/5 = 24/5." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Weitzenböck: the tangent lengths x, y, z from the vertices to the incircle.
  DIAGRAMS["weitzenbock-inequality"] = [(() => {
    const I = incenterOf(A, B, C), Ta = foot(I, B, C), Tb = foot(I, C, A), Tc = foot(I, A, B), r = dist(I, Ta);
    const ok = Math.abs(dist(A, Tb) - dist(A, Tc)) < 1e-6 && Math.abs(dist(B, Tc) - dist(B, Ta)) < 1e-6 &&
      Math.abs(dist(C, Ta) - dist(C, Tb)) < 1e-6 && Math.abs(dist(I, Tb) - r) < 1e-6 && Math.abs(dist(I, Tc) - r) < 1e-6;
    const lab = (P1, P2, s, c) => txt(add(away(mid(P1, P2), I, 13), [0, 4.5]), s, c, 14);
    return wrap(430, 310, [
      circ(I, r, FNT, 1.5),
      seg(A, Tb, ACC, 3), seg(A, Tc, ACC, 3), seg(B, Tc, GLD, 3), seg(B, Ta, GLD, 3), seg(C, Ta, GRN, 3), seg(C, Tb, GRN, 3),
      dot(Ta, DIM, 3.5), dot(Tb, DIM, 3.5), dot(Tc, DIM, 3.5),
      lab(A, Tb, "x", ACC), lab(A, Tc, "x", ACC), lab(B, Tc, "y", GLD), lab(B, Ta, "y", GLD), lab(C, Ta, "z", GRN), lab(C, Tb, "z", GRN),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      cap(430, 310, "The tangent lengths from the vertices to the incircle: x from A, y from B, z from C. Each side is a sum of two of them (a = y + z), so a² − (b − c)² = 4yz, and Heron's Formula reads K = √((x + y + z)xyz)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Steiner–Lehmus on the example's triangle a = 6, b = 5, c = 4.
  DIAGRAMS["steiner-lehmus"] = [(() => {
    const k = 50, P = (x, y) => [65 + k * x, 245 - k * y];
    const ax = 27 / 12, Ap = P(ax, Math.sqrt(16 - ax * ax)), Bp = P(0, 0), Cp = P(6, 0), tri = [Ap, Bp, Cp];
    const E = lerp(Ap, Cp, 0.4), F = lerp(Ap, Bp, 5 / 11);
    const ok = Math.abs(dist(Bp, E) / k - Math.sqrt(18)) < 1e-6 && Math.abs(dist(Cp, F) / k - 15 * Math.sqrt(14) / 11) < 1e-6 &&
      Math.abs(dist(Ap, Bp) / k - 4) < 1e-9 && Math.abs(dist(Ap, Cp) / k - 5) < 1e-9;
    return wrap(430, 300, [
      poly(tri, DIM, 2), seg(Bp, E, ACC, 2.2), seg(Cp, F, GLD, 2.2),
      angleArc(Bp, Cp, E, 30, ACC), angleArc(Bp, E, Ap, 36, ACC),
      angleArc(Cp, F, Bp, 30, GLD, true), angleArc(Cp, Ap, F, 30, GLD, true),
      dot(E, ACC, 4), dot(F, GLD, 4),
      txt(add(Ap, [0, -10]), "A", DIM, 14), txt(add(Bp, [-12, 8]), "B", DIM, 14), txt(add(Cp, [12, 8]), "C", DIM, 14),
      txt(add(E, [12, -4]), "E", ACC, 13.5), txt(add(F, [-12, -2]), "F", GLD, 13.5),
      txt(add(mid(Bp, E), [10, 16]), subT("t", "b"), ACC, 14), txt(add(mid(Cp, F), [-6, -10]), subT("t", "c"), GLD, 14),
      cap(430, 300, "The bisectors from B and C in the triangle with a = 6, b = 5, c = 4. The side b = CA is the longer of the two, and the bisector to it is the shorter: BE = 3√2 ≈ 4.24 against CF ≈ 5.10." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Cevian nest: DEF the cevian triangle of P, XYZ the cevian triangle of Q in DEF.
  DIAGRAMS["cevian-nest"] = [(() => {
    const bary = (U, V, W, a, b, c) => mul(add(add(mul(U, a), mul(V, b)), mul(W, c)), 1 / (a + b + c));
    const Pp = bary(A, B, C, 1.3, 1, 1.2);
    const D = lineInt(A, Pp, B, C), E = lineInt(B, Pp, C, A), F = lineInt(C, Pp, A, B);
    const Q = bary(D, E, F, 2.4, 0.4, 1);
    const X = lineInt(D, Q, E, F), Y = lineInt(E, Q, F, D), Z = lineInt(F, Q, D, E);
    const R = lineInt(A, X, B, Y);
    const off = (U, V, W) => Math.abs((V[0] - U[0]) * (W[1] - U[1]) - (V[1] - U[1]) * (W[0] - U[0])) / dist(U, V);
    const ok = off(C, Z, R) < 1e-6;
    return wrap(430, 310, [
      poly([A, B, C], DIM, 2), seg(A, D, FNT, 1.2), seg(B, E, FNT, 1.2), seg(C, F, FNT, 1.2),
      poly([D, E, F], GRN, 1.8), seg(D, X, GRN, 1.1, "4 3"), seg(E, Y, GRN, 1.1, "4 3"), seg(F, Z, GRN, 1.1, "4 3"),
      ...[[A, X], [B, Y], [C, Z]].map(([U, T]) => seg(U, dist(U, R) > dist(U, T) ? R : T, ACC, 1.8)),   // each runs on to the meeting point
      dot(D, GRN, 3.5), dot(E, GRN, 3.5), dot(F, GRN, 3.5), dot(X, ACC, 3.5), dot(Y, ACC, 3.5), dot(Z, ACC, 3.5), dot(Pp, DIM, 3), dot(Q, GRN, 3), dot(R, GLD, 4.5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(D, [0, 17]), "D", GRN, 13), txt(add(E, [13, -2]), "E", GRN, 13), txt(add(F, [-13, -2]), "F", GRN, 13),
      cap(430, 310, "DEF (green) is the cevian triangle of a point of ABC (gray cevians), and the dashed green cevians of DEF meet the sides EF, FD, DE at X, Y, Z. The lines AX, BY, CZ (blue) then meet at one point (gold)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Icosahedron of edge 2 from its golden-rectangle coordinates, one vertex at the top; hidden
  // edges dashed, and the vertices colored by their distance from the top along the edges.
  DIAGRAMS["dodecahedron-icosahedron"] = [(() => {
    const ph = (1 + Math.sqrt(5)) / 2, V = [];
    for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) V.push([0, s1, s2 * ph], [s1, s2 * ph, 0], [s2 * ph, 0, s1]);
    const th = Math.atan2(ph, 1), a = 0.25, b = 0.38;
    const rot = ([x, y, z]) => {
      const y1 = y * Math.cos(th) + z * Math.sin(th), z1 = -y * Math.sin(th) + z * Math.cos(th);   // (0, 1, φ) straight up
      const x2 = x * Math.cos(a) + z1 * Math.sin(a), z2 = -x * Math.sin(a) + z1 * Math.cos(a);     // a quarter turn about the vertical, slightly
      return [x2, y1 * Math.cos(b) - z2 * Math.sin(b), y1 * Math.sin(b) + z2 * Math.cos(b)];       // tilted to look down on the top
    };
    const W = V.map(rot), sc = 66, S = p => [215 + sc * p[0], 160 - sc * p[1]];
    const d3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const edges = [], faces = [];
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.abs(d3(V[i], V[j]) - 2) < 1e-9) edges.push([i, j]);
    for (const [i, j] of edges) for (let m = j + 1; m < 12; m++) if (Math.abs(d3(V[i], V[m]) - 2) < 1e-9 && Math.abs(d3(V[j], V[m]) - 2) < 1e-9) faces.push([i, j, m]);
    const front = f => W[f[0]][2] + W[f[1]][2] + W[f[2]][2] > 0;       // the outward normal of a face points along its centroid
    const seen = (i, j) => faces.some(f => f.includes(i) && f.includes(j) && front(f));
    const top = V.findIndex(p => p[0] === 0 && p[1] === 1 && p[2] > 0);
    const layer = V.map(p => { const d = d3(p, V[top]); return d < 1e-9 ? 0 : Math.abs(d - 2) < 1e-9 ? 1 : d < 3.5 ? 2 : 3; });
    const ok = edges.length === 30 && faces.length === 20 && [0, 1, 2, 3].map(L => layer.filter(x => x === L).length).join() === "1,5,5,1";
    const col = [GLD, GLD, GRN, GRN];
    return wrap(430, 330, [
      ...edges.filter(([i, j]) => !seen(i, j)).map(([i, j]) => seg(S(W[i]), S(W[j]), FNT, 1.2, "4 4")),
      ...edges.filter(([i, j]) => seen(i, j)).map(([i, j]) => seg(S(W[i]), S(W[j]), DIM, 1.8)),
      ...W.map((p, i) => dot(S(p), col[layer[i]], layer[i] % 3 === 0 ? 5.5 : 4)),
      cap(430, 330, "A regular icosahedron: 12 vertices, 30 edges, 20 triangular faces, five at each vertex. From the top vertex (large gold dot), 5 vertices are one edge away (gold), 5 are two edges away (green), and the bottom vertex (large green dot) is three away." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // Cutting a cube with a plane: the example's cube [0, 4]^3 and the plane x + 2y − 2z = 6.
  DIAGRAMS["plane-cross-section"] = [(() => {
    const u = 40, P3 = proj3([215, 192]), Pt = (x, y, z) => P3(u * x, u * y, u * z);
    const { edges } = box3(P3, 4 * u, 4 * u, 4 * u);
    const P = Pt(4, 1, 0), S = Pt(0, 3, 0), Q = Pt(0, 4, 1), R = Pt(4, 4, 3);
    const on = ([x, y, z]) => x + 2 * y - 2 * z === 6;
    const ok = [[4, 1, 0], [0, 3, 0], [0, 4, 1], [4, 4, 3]].every(on);
    return wrap(430, 320, [
      edges.join(""), poly([P, S, Q, R], ACC, 2, ACCS),
      dot(P, GLD, 4.5), dot(Q, GLD, 4.5), dot(R, GLD, 4.5), dot(S, GRN, 4.5),
      txt(add(P, [-12, 14]), "P", GLD, 14), txt(add(Q, [4, -11]), "Q", GLD, 14), txt(add(R, [13, 4]), "R", GLD, 14), txt(add(S, [-13, -6]), "S", GRN, 14),
      cap(430, 320, "The cube from (0, 0, 0) to (4, 4, 4) cut by the plane x + 2y − 2z = 6 through P, Q, R (gold). The plane meets one more edge, at S = (0, 3, 0) (green), and the cross-section PSQR is a trapezoid with SQ parallel to PR, of area 12." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // Projective transformations: the complete quadrilateral of the card's example, with
  // (A, B; X, P) = -1 checked numerically.
  DIAGRAMS["projective-transformations"] = [(() => {
    const A = [30, 295], B = [230, 295], C = [205, 225], D = [85, 170], quad = [A, B, C, D];
    const P = lineInt(A, B, C, D), Q = lineInt(A, D, B, C), R = lineInt(A, C, B, D), X = lineInt(Q, R, A, B);
    const cr = ((X[0] - A[0]) / (B[0] - X[0])) / ((P[0] - A[0]) / (B[0] - P[0]));
    const ok = Math.abs(cr + 1) < 1e-9;
    return wrap(430, 330, [
      segIn(A, P, quad, DIM, 1.6), segIn(D, P, quad, DIM, 1.6), segIn(A, Q, quad, DIM, 1.6), segIn(B, Q, quad, DIM, 1.6),
      poly(quad, DIM, 2), seg(A, C, FNT, 1.2), seg(B, D, FNT, 1.2),
      segIn(Q, X, quad, ACC, 1.8),
      dot(P, GLD, 4.5), dot(Q, GLD, 4.5), dot(R, ACC, 4), dot(X, ACC, 4.5),
      txt(add(A, [-4, 18]), "A", DIM, 14), txt(add(B, [0, 18]), "B", DIM, 14), txt(add(C, [12, -4]), "C", DIM, 14), txt(add(D, [-12, -4]), "D", DIM, 14),
      txt(add(P, [0, 18]), "P", GLD, 14), txt(add(Q, [0, -11]), "Q", GLD, 14), txt(add(R, [14, 2]), "R", ACC, 14), txt(add(X, [0, 18]), "X", ACC, 14),
      cap(430, 330, "Sides AB and CD meet at P, sides AD and BC at Q, and the diagonals at R. The line QR (blue) meets AB at X, and (A, B; X, P) = −1. Sending the line PQ to infinity makes ABCD a parallelogram, where X is the midpoint of AB." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // Painted cubes: the 4 × 4 × 4 cube of the example, each visible unit square colored by how
  // many painted faces its small cube has (gold 3, green 2, blue 1).
  DIAGRAMS["painted-cubes"] = [(() => {
    const n = 4, u = 38, P3 = proj3([212, 200]), Pt = (x, y, z) => P3(u * x, u * y, u * z);
    const fill = k => (k === 3 ? "rgba(245,196,81,0.55)" : k === 2 ? "rgba(46,160,110,0.40)" : "rgba(91,140,255,0.22)");
    const painted = (i, j, k) => [i, j, k].filter(t => t === 0 || t === n - 1).length;   // faces of the small cube on the outside
    const sq = [], tally = { 1: 0, 2: 0, 3: 0 };
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
      // top face z = n, front-left face x = n, front-right face y = n (the three faces toward the viewer)
      sq.push(poly([Pt(a, b, n), Pt(a + 1, b, n), Pt(a + 1, b + 1, n), Pt(a, b + 1, n)], DIM, 1.1, fill(painted(a, b, n - 1))));
      sq.push(poly([Pt(n, a, b), Pt(n, a + 1, b), Pt(n, a + 1, b + 1), Pt(n, a, b + 1)], DIM, 1.1, fill(painted(n - 1, a, b))));
      sq.push(poly([Pt(a, n, b), Pt(a + 1, n, b), Pt(a + 1, n, b + 1), Pt(a, n, b + 1)], DIM, 1.1, fill(painted(a, n - 1, b))));
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const p = painted(i, j, k); if (p) tally[p]++; }
    const ok = tally[3] === 8 && tally[2] === 24 && tally[1] === 24 && n ** 3 - tally[1] - tally[2] - tally[3] === 8;
    return wrap(430, 330, [
      ...sq,
      cap(430, 330, "A 4 × 4 × 4 cube painted on the outside: the small cubes at the 8 corners have three painted faces (gold), the 2 inside each of the 12 edges have two (green), the 4 inside each of the 6 faces have one (blue), and a hidden core of 8 has none. 8 + 24 + 24 + 8 = 64." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // Angle bisectors of two lines: the x-axis and y = 3x/4, the bisector y = x/3, and the
  // example's circle of radius 2 centered at (6, 2).
  DIAGRAMS["angle-bisectors-of-lines"] = [(() => {
    const k = 30, P = (x, y) => [45 + k * x, 262 - k * y];
    const O = P(0, 0), Cn = P(6, 2), T1 = P(6, 0), T2 = P(6 - 2 * 0.6, 2 + 2 * 0.8);   // feet of the radii on the two lines
    const ok = Math.abs(Math.abs(3 * 6 - 4 * 2) / 5 - 2) < 1e-12 && Math.abs((Math.sqrt(1 + 9 / 16) - 1) / 0.75 - 1 / 3) < 1e-12 &&
      Math.abs(T2[1] - P(4.8, 3.6)[1]) < 1e-9;
    return wrap(430, 300, [
      seg(P(-0.5, 0), P(12, 0), DIM, 2), seg(P(-0.4, -0.3), P(10.8, 8.1), DIM, 2),
      seg(O, P(12, 4), ACC, 2, "6 4"),
      circ(Cn, 2 * k, GLD, 1.8), seg(Cn, T1, GLD, 1.4), seg(Cn, T2, GLD, 1.4),
      rightAngle(T1, Cn, P(12, 0), 9, GLD), rightAngle(T2, Cn, O, 9, GLD),
      angleArc(O, P(12, 0), P(12, 4), 46, PUR), angleArc(O, P(12, 4), P(10.8, 8.1), 52, PUR),
      dot(O, DIM, 4), dot(Cn, GLD, 4.5),
      txt(add(P(12, 0), [-4, 18]), "y = 0", DIM, 13, "end"), txt(add(P(10.8, 8.1), [-8, -2]), "y = 3x/4", DIM, 13, "end"),
      txt(add(P(12, 4), [-2, -8]), "y = x/3", ACC, 13, "end"), txt(add(Cn, [12, -2]), "(6, 2)", GLD, 13, "start"),
      cap(430, 300, "The bisector (dashed blue) of the angle between the x-axis and y = 3x/4 has slope 1/3: the two purple angles are equal. A circle tangent to both lines has its center on it; the example's circle of radius 2 is centered at (6, 2), and its radii to the two lines are perpendicular to them." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // Practice-pass cards (2026-10-17).
  DIAGRAMS["diagonal-angle-from-sides"] = [(() => {
    const A = [70, 250], B = [318, 286], C = [368, 92], D = [132, 58];
    const X = lineInt(A, C, B, D), G = mul(add(add(A, B), add(C, D)), 0.25);
    const sq = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2;
    const ac = sub(C, A), bd = sub(D, B), cosT = Math.abs(ac[0] * bd[0] + ac[1] * bd[1]) / (dist(A, C) * dist(B, D));
    const ok = Math.abs(2 * dist(A, C) * dist(B, D) * cosT - Math.abs(sq(A, B) + sq(C, D) - sq(B, C) - sq(D, A))) < 1e-6;
    const side = (P, Q, s, c) => txt(add(away(mid(P, Q), G, 16), [0, 5]), s, c, 14);
    return wrap(430, 330, [
      poly([A, B, C, D], DIM, 2),
      seg(A, B, ACC, 2.6), seg(C, D, ACC, 2.6), seg(B, C, GLD, 2.6), seg(D, A, GLD, 2.6),
      seg(A, C, FNT, 1.6, "6 4"), seg(B, D, FNT, 1.6, "6 4"),
      angleArc(X, C, D, 24, ORG), dot(X, ORG, 3.5),
      dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(C, DIM, 3.5), dot(D, DIM, 3.5),
      txt(add(A, [-14, 6]), "A", DIM, 13), txt(add(B, [6, 18]), "B", DIM, 13),
      txt(add(C, [14, 0]), "C", DIM, 13), txt(add(D, [-8, -10]), "D", DIM, 13),
      side(A, B, "a", ACC), side(B, C, "b", GLD), side(C, D, "c", ACC), side(D, A, "d", GLD),
      txt(add(X, [2, -32]), "θ", ORG, 14),
      cap(430, 330, "With a = AB, b = BC, c = CD, d = DA, the squares of the blue pair of opposite sides minus the squares of the gold pair equal 2 d₁d₂ cos θ, up to sign, where θ is the angle between the dashed diagonals. With the area ½ d₁d₂ sin θ, it gives tan θ without either diagonal." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  DIAGRAMS["squares-on-triangle-flanks"] = [(() => {
    const A = [200, 140], B = [170, 215], C = [275, 215], G = centroidOf(A, B, C);
    const out = (P, Q) => { const n = perp(sub(Q, P)); const t = add(mid(P, Q), mul(norm(n), 5)); return dist(t, G) > dist(mid(P, Q), G) ? n : mul(n, -1); };
    const nAB = out(A, B), nAC = out(A, C), nBC = out(B, C);
    const Pp = add(A, nAB), Bq = add(B, nAB), Qp = add(A, nAC), Cq = add(C, nAC), Bs = add(B, nBC), Cs = add(C, nBC);
    const M = mid(B, C), H = lineInt(M, A, Pp, Qp);
    const ar = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
    const pq = sub(Qp, Pp), am = sub(A, M);
    const ok = Math.abs(ar(A, Pp, Qp) - ar(A, B, C)) < 1e-6 && Math.abs(dist(Pp, Qp) - 2 * dist(A, M)) < 1e-6 &&
      Math.abs(pq[0] * am[0] + pq[1] * am[1]) < 1e-6;
    return wrap(430, 340, [
      poly([A, B, C], ACC, 2, ACCS), poly([A, Pp, Qp], GLD, 2, GLDS),
      poly([A, B, Bq, Pp], DIM, 1.8), poly([A, C, Cq, Qp], DIM, 1.8), poly([B, C, Cs, Bs], DIM, 1.8),
      seg(M, A, PUR, 2), seg(A, H, PUR, 1.6, "5 4"), rightAngle(H, A, Qp, 8, PUR),
      dot(A, DIM, 3.5), dot(B, DIM, 3.5), dot(C, DIM, 3.5), dot(M, PUR, 3.5),
      txt(add(A, [-15, 8]), "A", DIM, 13), txt(add(B, [-12, 14]), "B", DIM, 13), txt(add(C, [12, 14]), "C", DIM, 13),
      txt(add(M, [8, 16]), "M", PUR, 13), txt(add(G, [0, 12]), "K", ACC, 13), txt(add(centroidOf(A, Pp, Qp), [-32, 6]), "K", GLD, 13),
      txt(add(mid(Pp, Qp), [-20, -10]), "2mₐ", GLD, 13), txt(add(mid(A, M), [-18, 8]), "mₐ", PUR, 13),
      cap(430, 340, "Squares on the three sides of triangle ABC. The gold flank between the two squares at A has the triangle's two sides at A with the supplementary angle, so it has the same area K. Its third side is twice the median AM and is perpendicular to the line of that median." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // Practice-pass cards P7 to P11 (2026-10-17).
  DIAGRAMS["cevian-ratio-sum"] = [(() => {
    const A = [205, 40], B = [50, 262], C = [380, 262], al = 0.25, be = 1 / 3, ga = 1 - al - be;
    const P = add(add(mul(A, al), mul(B, be)), mul(C, ga));
    const D = lineInt(A, P, B, C), E = lineInt(B, P, C, A), F = lineInt(C, P, A, B);
    const ok = Math.abs(dist(P, D) / dist(A, D) + dist(P, E) / dist(B, E) + dist(P, F) / dist(C, F) - 1) < 1e-9;
    return wrap(430, 300, [
      poly([P, B, C], "none", 0, ACCS), poly([P, C, A], "none", 0, GLDS), poly([P, A, B], "none", 0, "rgba(160,110,220,0.13)"),
      poly([A, B, C], DIM, 2), seg(A, D, DIM, 1.6), seg(B, E, DIM, 1.6), seg(C, F, DIM, 1.6),
      seg(P, D, ACC, 2.6), seg(P, E, GLD, 2.6), seg(P, F, PUR, 2.6),
      ...[A, B, C, D, E, F].map(q => dot(q, DIM, 3.2)), dot(P, DIM, 3.6),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
      txt(add(D, [0, 18]), "D"), gapLabel(E, [B, C, A], "E"), gapLabel(F, [A, B, C], "F"), gapLabel(P, [A, B, C, D, E, F], "P"),
      cap(430, 300, "The short pieces PD, PE, PF (colored) are the fractions of their cevians that the matching triangles PBC, PCA, PAB are of ABC, so the three fractions add to 1." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  DIAGRAMS["square-crossing-segments"] = [(() => {
    const k = 22, Q2 = (x, y) => [105 + k * x, 270 - k * y];
    const A = Q2(0, 0), B = Q2(10, 0), C = Q2(10, 10), D = Q2(0, 10);
    const t = Math.atan(0.42), P = Q2(2.6, 0), Qp = Q2(2.6 + 10 * Math.tan(t), 10), R = Q2(0, 6.8), S = Q2(10, 6.8 - 10 * Math.tan(t));
    const ok = Math.abs(dist(P, Qp) - dist(R, S)) < 1e-9 && Math.abs((Qp[0] - P[0]) * (S[0] - R[0]) + (Qp[1] - P[1]) * (S[1] - R[1])) < 1e-6;
    const X = lineInt(P, Qp, R, S);
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2), seg(P, Qp, ACC, 2.4), seg(R, S, GLD, 2.4), rightAngle(X, Qp, S, 9, FNT),
      ...[P, Qp, R, S].map(q => dot(q, DIM, 3.4)),
      txt(add(P, [0, 18]), "P"), txt(add(Qp, [0, -8]), "Q"), txt(add(R, [-8, 4]), "R", DIM, 13, "end"), txt(add(S, [8, 4]), "S", DIM, 13, "start"),
      cap(430, 300, "PQ joins the top and bottom sides and RS joins the left and right sides at right angles to it; a quarter turn about the center carries one direction to the other, so PQ = RS." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  DIAGRAMS["perimeter-cleavers"] = [(() => {
    const a = 7, b = 8, c = 5, k = 30, Bm = [0, 0], Cm = [a, 0], ax = (c * c - b * b + a * a) / (2 * a), Am = [ax, Math.sqrt(c * c - ax * ax)];
    const Q2 = p => [80 + k * p[0], 255 - k * p[1]], A = Q2(Am), B = Q2(Bm), C = Q2(Cm);
    const M = mid(A, B), X = lerp(A, C, ((a + b) / 2) / b), D = lerp(A, B, (b * c / (a + b)) / c);
    const per = dist(M, A) + dist(A, X), tot = (a + b + c) * k;
    const cr = (U, V, W, Z) => { const p = sub(V, U), q = sub(Z, W); return Math.abs(p[0] * q[1] - p[1] * q[0]) / (dist(U, V) * dist(W, Z)); };
    const ok = Math.abs(per - tot / 2) < 1e-6 && cr(M, X, C, D) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), seg(C, D, GLD, 1.8, "6 4"), seg(M, X, ACC, 2.4), ticksOn(A, M, 1), ticksOn(M, B, 1),
      ...[A, B, C, M, X, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
      txt(add(away(M, C, 14), [-2, 4]), "M", DIM, 13, "end"), gapLabel(X, [A, C, M], "X"), txt(add(D, [10, 10]), "D", GLD, 13, "start"),
      cap(430, 300, "In the 5-7-8 triangle, the cleaver MX from the midpoint of AB halves the perimeter (AM + AX = 2.5 + 7.5 = 10) and runs parallel to the bisector CD (dashed)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  DIAGRAMS["conic-perpendicular-radii"] = [(() => {
    const a = 3, b = 2, k = 52, O = [215, 150], Q2 = (x, y) => [O[0] + k * x, O[1] - k * y];
    const rho = th => 1 / Math.sqrt(Math.cos(th) ** 2 / (a * a) + Math.sin(th) ** 2 / (b * b)), t = 0.6;
    const Am = [rho(t) * Math.cos(t), rho(t) * Math.sin(t)], Bm = [rho(t + Math.PI / 2) * Math.cos(t + Math.PI / 2), rho(t + Math.PI / 2) * Math.sin(t + Math.PI / 2)];
    const d = 1 / Math.sqrt(1 / (a * a) + 1 / (b * b)), F = foot([0, 0], Am, Bm);
    const ok = Math.abs(Math.hypot(...F) - d) < 1e-9 && Math.abs(Am[0] ** 2 / 9 + Am[1] ** 2 / 4 - 1) < 1e-9;
    const ell = Array.from({ length: 121 }, (_, i) => Q2(a * Math.cos(i * Math.PI / 60), b * Math.sin(i * Math.PI / 60)));
    const A = Q2(...Am), B = Q2(...Bm);
    return wrap(430, 300, [
      pline(ell, DIM, 1.8), circ(O, d * k, FNT, 1.2, "none", "5 4"), seg(O, A, ACC, 2.2), seg(O, B, ACC, 2.2), seg(A, B, GLD, 2), rightAngle(O, A, B, 10, FNT),
      seg(O, Q2(...F), FNT, 1.2, "3 3"), dot(O, DIM, 3.2), dot(A, ACC, 3.4), dot(B, ACC, 3.4),
      txt(add(O, [-6, 16]), "O", DIM, 13, "end"), txt(add(A, [10, -4]), "A", ACC, 13, "start"), txt(add(B, [-10, -4]), "B", ACC, 13, "end"),
      cap(430, 300, "On x²/9 + y²/4 = 1, any perpendicular radii OA and OB have 1/OA² + 1/OB² = 1/9 + 1/4, so the chord AB (gold) always touches the dashed circle of radius 6/√13." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  DIAGRAMS["gram-determinant-volume"] = [(() => {
    const u = [1, 0, 0], v = [1, Math.sqrt(3), 0], w = [1.5, Math.sqrt(3) / 2, Math.sqrt(6)];
    const dt = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const G = [[dt(u, u), dt(u, v), dt(u, w)], [dt(u, v), dt(v, v), dt(v, w)], [dt(u, w), dt(v, w), dt(w, w)]];
    const det = G[0][0] * (G[1][1] * G[2][2] - G[1][2] * G[2][1]) - G[0][1] * (G[1][0] * G[2][2] - G[1][2] * G[2][0]) + G[0][2] * (G[1][0] * G[2][1] - G[1][1] * G[2][0]);
    const ok = Math.abs(det - 18) < 1e-9;
    const k = 46, Pj = q => [90 + k * (q[0] + 0.5 * q[1]), 255 - k * (q[2] + 0.32 * q[1])];
    const ad = (...vs) => vs.reduce((s, x) => [s[0] + x[0], s[1] + x[1], s[2] + x[2]], [0, 0, 0]);
    const V = [[0, 0, 0], u, v, w, ad(u, v), ad(u, w), ad(v, w), ad(u, v, w)].map(Pj);
    const [O, U, Vv, W, UV, UW, VW, UVW] = V;
    const back = [[O, Vv], [Vv, UV], [Vv, VW]];
    return wrap(430, 300, [
      ...back.map(([p, q]) => seg(p, q, FNT, 1.4, "5 4")),
      seg(U, UV, DIM, 1.8), seg(U, UW, DIM, 1.8), seg(W, UW, DIM, 1.8), seg(W, VW, DIM, 1.8), seg(UV, UVW, DIM, 1.8), seg(UW, UVW, DIM, 1.8), seg(VW, UVW, DIM, 1.8),
      seg(O, U, ACC, 2.6), seg(O, Vv, GLD, 2.6, "5 4"), seg(O, W, PUR, 2.6), dot(O, DIM, 3.4),
      txt(add(mid(O, U), [0, 17]), "u", ACC, 14), txt(add(mid(O, Vv), [10, 10]), "v", GLD, 14), txt(add(mid(O, W), [-10, 0]), "w", PUR, 14, "end"),
      cap(430, 300, "The parallelepiped on u, v, w with lengths 1, 2, 3 meeting at 60°: the determinant of the table of dot products is 18, so its volume is 3√2." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  DIAGRAMS["parallel-sided-hexagon"] = [(() => {
    const a = 10, b = 12, c = 15, s = 1 / (1 / a + 1 / b + 1 / c), k = 24;
    const px = (181 / 30), py = Math.sqrt(100 - px * px);
    const Q2 = (x, y) => [35 + k * x, 250 - k * y];
    const R = Q2(0, 0), Q = Q2(15, 0), P = Q2(px, py);
    const on = (U, V, t) => lerp(U, V, t / dist(U, V) * k);
    const A = on(R, P, a * s / b), B = on(P, R, a * s / c), C = on(P, Q, b * s / c), D = on(Q, P, b * s / a), E = on(Q, R, c * s / a), F = on(R, Q, c * s / b);
    const H = [A, B, C, D, E, F], O = mul(H.reduce((u, v) => add(u, v), [0, 0]), 1 / 6), Tc = centroidOf(P, Q, R);
    const cr = (U, V, W, Z) => { const p = sub(V, U), q = sub(Z, W); return Math.abs(p[0] * q[1] - p[1] * q[0]); };
    const ok = Math.abs(s - 4) < 1e-12 && H.every((p, i) => Math.abs(dist(p, H[(i + 1) % 6]) - s * k) < 1e-6) &&
      [0, 1, 2].every(i => cr(H[i], H[i + 1], H[i + 3], H[(i + 4) % 6]) < 1e-6);
    const lab = (p, n, from) => txt(add(away(p, from, 14), [0, 5]), n, DIM, 13);
    return wrap(430, 300, [
      poly([P, B, C], "none", 0, GLDS), poly([Q, D, E], "none", 0, GLDS), poly([R, F, A], "none", 0, GLDS),
      poly([P, Q, R], DIM, 1.8),
      poly(H, ACC, 2.4, ACCS),
      ...H.map(p => dot(p, ACC, 3.5)),
      lab(A, "A", Tc), lab(B, "B", Tc), lab(C, "C", Tc), lab(D, "D", Tc), lab(E, "E", Tc), lab(F, "F", Tc),
      txt(add(away(mid(R, P), Tc, 30), [-6, 0]), "10", DIM, 13), txt(add(away(mid(P, Q), Tc, 26), [4, 0]), "12", DIM, 13), txt(add(mid(Q, R), [0, 30]), "15", DIM, 13),
      txt(add(O, [0, 5]), "s = 4", ACC, 14),
      cap(430, 300, "Lines AB, CD, EF make a triangle with sides 10, 12, 15. The gold corners are copies of it scaled by s/10, s/12, s/15, so 1/s = 1/10 + 1/12 + 1/15 = 1/4 and every side of the hexagon is 4." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  DIAGRAMS["closing-polygon-vectors"] = [(() => {
    const sides = [4, 1, 3, 2, 3, 1], k = 34, V = [[0, 0]];
    for (let i = 0; i < 6; i++) V.push(add(V[i], mul([Math.cos(rad(60 * i)), -Math.sin(rad(60 * i))], sides[i] * k)));
    const shift = [215 - (V[0][0] + V[1][0] + V[3][0]) / 3 + 10, 0];
    const cy = (Math.min(...V.map(p => p[1])) + Math.max(...V.map(p => p[1]))) / 2, P = V.map(p => add(p, [shift[0], 150 - cy]));
    const ok = dist(P[0], P[6]) < 1e-9;
    const O = mul(P.slice(0, 6).reduce((s, p) => add(s, p), [0, 0]), 1 / 6), ext = add(P[1], mul(norm(sub(P[1], P[0])), 46));
    return wrap(430, 300, [
      poly(P.slice(0, 6), DIM, 2.2, ACCS), seg(P[1], ext, FNT, 1.4, "5 4"), angleArc(P[1], ext, P[2], 30, GLD),
      ...P.slice(0, 6).map(p => dot(p, DIM, 3)),
      ...[0, 1, 2, 3, 4, 5].map(i => txt(add(away(mid(P[i], P[i + 1]), O, 14), [0, 5]), String(sides[i]), ACC, 13)),
      ...["A", "B", "C", "D", "E", "F"].map((n, i) => txt(add(away(P[i], O, 14), [0, 5]), n, DIM, 13)),
      txt(add(P[1], [50, -6]), "60°", GLD, 12, "start"),
      cap(430, 300, "An equiangular hexagon: walking around it, each side turns 60° (gold) from the last, so the side vectors are the lengths times 1, ω, ω², ..., ω⁵ and add to zero. With AB = 4, BC = 1, CD = 3, DE = 2, closure forces EF = 3 and FA = 1." + (ok ? "" : " MISMATCH"))
    ]);
  })()];
  // ---------- Completeness batch 2 (2026-10-23) ----------
  // Rotating a line: the image crosses the original at the angle of rotation. The feet F, F' of
  // the perpendiculars from the center O make OFPF' a quadrilateral with two right angles, so
  // the angle at P is 180° minus the angle FOF', which is the rotation angle.
  DIAGRAMS["rotated-line-angle"] = [(() => {
    const O = [215, 250], th = 50, d = 125;
    const F = add(O, mul([Math.cos(rad(-115)), Math.sin(rad(-115))], d));        // foot of the perpendicular on ℓ
    const F2 = add(O, rotv(sub(F, O), rad(th)));                                 // its image, the foot on ℓ′
    const P = lineInt(F, add(F, perp(sub(F, O))), F2, add(F2, perp(sub(F2, O))));
    const L1 = [add(F, mul(norm(sub(F, P)), 70)), add(P, mul(norm(sub(P, F)), 60))];
    const L2 = [add(F2, mul(norm(sub(F2, P)), 70)), add(P, mul(norm(sub(P, F2)), 60))];
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) * 180 / Math.PI;
    const ok = Math.abs(ang(F, O, F2) - th) < 1e-6 && Math.abs(ang(F, P, L2[1]) - th) < 1e-6;
    return wrap(430, 300, [
      seg(L1[0], L1[1], DIM, 2.2), seg(L2[0], L2[1], ACC, 2.2),
      seg(O, F, FNT, 1.5, "5 4"), seg(O, F2, FNT, 1.5, "5 4"), rightAngle(F, O, P, 10), rightAngle(F2, O, P, 10),
      angleArc(O, F, F2, 30, GLD), angleArc(P, F, L2[1], 26, GLD),
      dot(O, DIM, 4), dot(F, DIM, 3.5), dot(F2, ACC, 3.5), dot(P, GLD, 4),
      txt(add(O, [0, 20]), "O", DIM, 13.5), txt(add(F, [-14, 4]), "F", DIM, 13), txt(add(F2, [14, 6]), "F′", ACC, 13),
      txt(add(P, [0, -12]), "P", GLD, 13.5), txt(add(L1[0], [-10, 4]), "ℓ", DIM, 14), txt(add(L2[0], [12, 4]), "ℓ′", ACC, 14),
      txt(add(O, mul(norm(sub(mid(F, F2), O)), 44)), "θ", GLD, 13), txt(add(P, mul(norm(add(norm(sub(F, P)), norm(sub(L2[1], P)))), 40)), "θ", GLD, 13),
      cap(430, 300, "Turning ℓ by θ = 50° about O gives ℓ′. The perpendiculars OF and OF′ turn together, so ∠FOF′ = θ, and with right angles at F and F′ the lines meet at P at the same angle θ." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Spheres tangent to two planes, seen along the planes' common edge: each plane is a line
  // through the edge E, each sphere a circle tangent to both, and every center sits on the
  // bisector of the angle.
  // The oblique cone with base radius 3 about O and vertex P = (3, 0, 8): the section y = 0 is the
  // 6-8-10 right triangle PAB, and its incircle (radius 2, center (1, 2)) is the great circle of the
  // largest sphere in the cone.
  DIAGRAMS["cone-insphere"] = [(() => {
    const k = 24, O = [150, 252], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
    const A = [3, 0], B = [-3, 0], P = [3, 8];
    const a = Math.hypot(P[0] - B[0], P[1] - B[1]), b = Math.hypot(P[0] - A[0], P[1] - A[1]), c = 6;
    const I = [(a * A[0] + b * B[0] + c * P[0]) / (a + b + c), (a * A[1] + b * B[1] + c * P[1]) / (a + b + c)];
    const r = 2 * 24 / (a + b + c);
    const ok = Math.abs(a - 10) < 1e-12 && Math.abs(b - 8) < 1e-12 && Math.abs(r - 2) < 1e-12 && Math.abs(I[0] - 1) < 1e-12 && Math.abs(I[1] - 2) < 1e-12;
    return wrap(430, 330, [
      seg(Q(-4.6, 0), Q(5.2, 0), FNT, 1.4),
      poly([Q(...A), Q(...P), Q(...B)], DIM, 2, ACCS),
      circ(Q(...I), r * k, ACC, 2.4, GLDS),
      seg(Q(...P), Q(3, 0), FNT, 1.2, "4 4"),
      dot(Q(...I), ACC, 4), dot(Q(0, 0), DIM, 3.5), dot(Q(1, 0), GLD, 4),
      txt(add(Q(...P), [8, 0]), "P", DIM, 13, "start"), txt(add(Q(...A), [8, 14]), "A", DIM, 13, "start"), txt(add(Q(...B), [-8, 14]), "B", DIM, 13, "end"),
      txt(add(Q(0, 0), [0, 18]), "O", DIM, 12), txt(add(Q(1, 0), [0, 18]), "T", GLD, 12),
      txt(add(Q(-0.4, 4.5), [-6, 0]), "10", DIM, 13, "end"), txt(add(Q(3, 4.6), [8, 0]), "8", DIM, 13, "start"), txt(add(Q(-1.6, 0), [0, 18]), "6", DIM, 13),
      txt(add(Q(...I), [0, -10]), "r = 2", ACC, 13),
      cap(430, 330, "The section of the cone through its vertex P, perpendicular to the base and through the base's center O, is the triangle PAB with sides 6, 8, 10. Its incircle, radius 24 ÷ 12 = 2, is a great circle of the largest sphere in the cone; the sphere touches the base at T." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["spheres-two-planes"] = [(() => {
    const E = [40, 262], phi = 40, half = rad(phi / 2);
    const dirP = [1, 0], dirT = [Math.cos(rad(-phi)), Math.sin(rad(-phi))], bis = [Math.cos(-half), Math.sin(-half)];
    const rs = [12, 26, 56], cens = rs.map(r => add(E, mul(bis, r / Math.sin(half))));
    const dl = (X, a, b) => Math.abs((b[0] - a[0]) * (a[1] - X[1]) - (a[0] - X[0]) * (b[1] - a[1])) / dist(a, b);
    const Pend = add(E, mul(dirP, 380)), Tend = add(E, mul(dirT, 380)), Bend = add(E, mul(bis, 370));
    const ok = cens.every((c, i) => Math.abs(dl(c, E, Pend) - rs[i]) < 1e-6 && Math.abs(dl(c, E, Tend) - rs[i]) < 1e-6);
    return wrap(430, 300, [
      seg(E, Pend, DIM, 2.2), seg(E, Tend, DIM, 2.2), seg(E, Bend, GLD, 1.6, "6 4"),
      ...cens.map((c, i) => circ(c, rs[i], ACC, 1.8, ACCS)), ...cens.map(c => dot(c, ACC, 3.5)),
      ...cens.map((c, i) => seg(c, foot(c, E, Pend), FNT, 1.3, "4 3")),
      angleArc(E, Pend, Bend, 46, GLD), angleArc(E, Bend, Tend, 52, GLD),
      dot(E, DIM, 4), txt(add(E, [-14, 4]), "E", DIM, 13.5),
      txt(add(Pend, [-24, 18]), "𝒫", DIM, 14), txt(add(Tend, [-34, 18]), "𝒯", DIM, 14),
      cap(430, 300, "The view along the edge where the planes 𝒫 and 𝒯 meet at 40°. A sphere tangent to both is a circle tangent to both lines, so its center is r from each plane and lies on the bisecting plane (gold); every such center is there, at distance r/sin 20° from the edge." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Steiner's formula: the points within r of a convex polygon are the polygon, a strip of width r
  // on each side, and a sector at each corner; the sectors' angles are the exterior angles, so they
  // make one disk.
  DIAGRAMS["steiner-neighborhood"] = [(() => {
    const P = [[120, 210], [310, 230], [250, 90]], r = 30, n = P.length;
    const cen = mul(add(add(P[0], P[1]), P[2]), 1 / 3);
    const nrm = i => { const a = P[i], b = P[(i + 1) % n], u = norm(sub(b, a)); let v = [u[1], -u[0]]; if ((cen[0] - a[0]) * v[0] + (cen[1] - a[1]) * v[1] > 0) v = mul(v, -1); return v; };
    const N = P.map((_, i) => nrm(i)), bd = [], sectors = [];
    for (let i = 0; i < n; i++) {
      const b = P[(i + 1) % n], n1 = N[i], n2 = N[(i + 1) % n];
      bd.push(add(P[i], mul(n1, r)), add(b, mul(n1, r)));
      let a1 = Math.atan2(n1[1], n1[0]), a2 = Math.atan2(n2[1], n2[0]), da = a2 - a1;
      while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      const arcPts = Array.from({ length: 25 }, (_, k) => add(b, mul([Math.cos(a1 + da * k / 24), Math.sin(a1 + da * k / 24)], r)));
      bd.push(...arcPts); sectors.push([b, ...arcPts]);
    }
    const area = pts => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const A = area(P), Per = P.reduce((s, p, i) => s + dist(p, P[(i + 1) % n]), 0);
    const ok = Math.abs(area(bd) - (A + Per * r + Math.PI * r * r)) / area(bd) < 0.005;
    return wrap(430, 300, [
      poly(bd, ACC, 1.8, ACCS),
      ...sectors.map(sc => poly(sc, GLD, 1.2, GLDS)),
      ...P.map((p, i) => seg(add(p, mul(N[i], r)), p, FNT, 1.2, "4 3")),
      ...P.map((p, i) => seg(add(P[(i + 1) % n], mul(N[i], r)), P[(i + 1) % n], FNT, 1.2, "4 3")),
      poly(P, DIM, 2.2),
      txt(add(mid(P[0], P[1]), mul(N[0], r / 2 - 4)), "r", ACC, 13),
      txt(cen, "A", DIM, 14),
      cap(430, 300, "The points within r of a convex region: the region itself, a strip of width r on each side (total area Pr), and a sector of radius r at each corner (gold). The sectors' angles are the exterior angles, which add to 360°, so together they make one disk of area πr²." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Lester's theorem: the two Fermat points, the circumcenter, and the nine-point center lie on
  // one circle.
  DIAGRAMS["lester-circle"] = [(() => {
    const A = [364, 36], B = [93, 243], C = [350, 204];
    const apex = (P, Q, R, out) => {
      let X = add(P, rotv(sub(Q, P), rad(60)));
      const s = (U, V, W) => (V[0] - U[0]) * (W[1] - U[1]) - (V[1] - U[1]) * (W[0] - U[0]);
      if ((s(P, Q, R) * s(P, Q, X) > 0) === out) X = add(P, rotv(sub(Q, P), rad(-60)));
      return X;
    };
    const fermat = out => lineInt(A, apex(B, C, A, out), B, apex(C, A, B, out));
    const F1 = fermat(true), F2 = fermat(false);
    const O = circumcenterOf(A, B, C), H = orthocenterOf(A, B, C), N = mid(O, H);
    const L = circumcenterOf(O, N, F1), rL = dist(L, O);
    const ok = Math.abs(dist(L, F2) - rL) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), circ(L, rL, GLD, 1.8),
      dot(O, ACC, 4), dot(N, GRN, 4), dot(F1, PNK, 4), dot(F2, PNK, 4), dot(H, FNT, 3), seg(O, H, FNT, 1.2, "4 3"),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"),
      txt(add(O, [12, 4]), "O", ACC, 13), txt(add(N, [-12, 12]), "N", GRN, 13), txt(add(H, [-12, -2]), "H", FNT, 12),
      txt(add(F1, [-13, 4]), subT("F", "1"), PNK, 13), txt(add(F2, [-14, -6]), subT("F", "2"), PNK, 13),
      cap(430, 300, "Lester's Theorem: the first and second Fermat points F₁ and F₂, the circumcenter O, and the nine-point center N (the midpoint of OH) lie on one circle (gold)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Droz-Farny: two perpendicular lines through the orthocenter cut the three side lines in
  // three segments whose midpoints are collinear.
  DIAGRAMS["droz-farny"] = [(() => {
    const A = [268, 104], B = [50, 253], C = [348, 275];
    const H = orthocenterOf(A, B, C), t = rad(44), d1 = [Math.cos(t), Math.sin(t)], d2 = perp(d1);
    const sides = [[B, C], [C, A], [A, B]];
    const cut = d => sides.map(([P, Q]) => lineInt(H, add(H, d), P, Q));
    const X = cut(d1), Y = cut(d2), M = X.map((x, i) => mid(x, Y[i]));
    const col = Math.abs((M[1][0] - M[0][0]) * (M[2][1] - M[0][1]) - (M[1][1] - M[0][1]) * (M[2][0] - M[0][0])) < 1e-6;
    const ext = pts => { const d = norm(sub(pts[1], pts[0])); const ts = pts.map(p => (p[0] - pts[0][0]) * d[0] + (p[1] - pts[0][1]) * d[1]); return [add(pts[0], mul(d, Math.min(...ts) - 14)), add(pts[0], mul(d, Math.max(...ts) + 14))]; };
    const l1 = ext([H, ...X]), l2 = ext([H, ...Y]), lm = ext(M);
    const sideExt = ([P, Q], i) => { const pts = [P, Q, X[i], Y[i]]; const e = ext(pts); return seg(e[0], e[1], FNT, 1.2, "5 4"); };
    return wrap(430, 320, [
      ...sides.map(sideExt), poly([A, B, C], DIM, 2),
      seg(l1[0], l1[1], ACC, 1.8), seg(l2[0], l2[1], ACC, 1.8), rightAngle(H, X[0], Y[0], 10, ACC),
      seg(lm[0], lm[1], GLD, 2),
      ...X.map(p => dot(p, ACC, 3)), ...Y.map(p => dot(p, ACC, 3)), ...M.map(p => dot(p, GLD, 4.5)), dot(H, DIM, 4),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"), txt(add(H, [12, 14]), "H", DIM, 13),
      cap(430, 320, "Two perpendicular lines through the orthocenter H (blue) cut each side line, extended where needed, in a segment. The midpoints of the three segments (gold) lie on one line, the Droz-Farny line." + (col ? "" : " MISMATCH"))
    ]);
  })()];

  // The anti-Steiner point: reflect a line through H in the three sides; the three images meet
  // on the circumcircle.
  DIAGRAMS["anti-steiner-point"] = [(() => {
    const A = [175, 52], B = [92, 215], C = [312, 215];
    const O = circumcenterOf(A, B, C), R = dist(O, A), H = orthocenterOf(A, B, C), t = rad(48), d = [Math.cos(t), Math.sin(t)];
    const refl = (X, P, Q) => { const F = foot(X, P, Q); return sub(mul(F, 2), X); };
    const imgs = [[B, C], [C, A], [A, B]].map(([P, Q]) => [refl(H, P, Q), refl(add(H, d), P, Q)]);
    const S = lineInt(imgs[0][0], imgs[0][1], imgs[1][0], imgs[1][1]);
    const on3 = Math.abs((imgs[2][1][0] - imgs[2][0][0]) * (S[1] - imgs[2][0][1]) - (imgs[2][1][1] - imgs[2][0][1]) * (S[0] - imgs[2][0][0])) / dist(imgs[2][0], imgs[2][1]) < 1e-6;
    const ok = on3 && Math.abs(dist(O, S) - R) < 1e-6;
    const ext = (P, Q, a, b) => { const u = norm(sub(Q, P)); return [add(P, mul(u, a)), add(P, mul(u, b))]; };
    const lines = imgs.map(([P, Q]) => { const u = norm(sub(Q, P)), tS = (S[0] - P[0]) * u[0] + (S[1] - P[1]) * u[1], tH = 0; return [add(P, mul(u, Math.min(tS, tH) - 20)), add(P, mul(u, Math.max(tS, tH) + 20))]; });
    const ell = ext(H, add(H, d), -130, 150);
    return wrap(430, 320, [
      circ(O, R, FNT, 1.5), poly([A, B, C], DIM, 2), seg(ell[0], ell[1], ACC, 2),
      ...lines.map(([P, Q]) => seg(P, Q, GRN, 1.5, "6 4")), ...imgs.map(([P]) => dot(P, GRN, 3)),
      dot(H, ACC, 4), dot(S, GLD, 5),
      vlab(A, "A"), vlab(B, "B"), vlab(C, "C"), txt(add(H, [-4, -10]), "H", ACC, 13), txt(add(ell[1], [-6, -8]), "ℓ", ACC, 14),
      txt(add(S, [14, 6]), "S", GLD, 13.5),
      cap(430, 320, "A line ℓ through the orthocenter H (blue), and its mirror images in the three sides (green, dashed), which pass through the reflections of H (green dots). The three images meet at one point S on the circumcircle, the anti-Steiner point of ℓ." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // Composing two moves: a 90° turn about O, then the reflection in y = x, is the reflection in
  // the x-axis, as the matrix product says.
  DIAGRAMS["composing-transformations"] = [(() => {
    const k = 34, O = [215, 150], Pp = ([x, y]) => [O[0] + k * x, O[1] - k * y];
    const T = [[1, 1], [3, 1], [1, 2]];
    const rot = ([x, y]) => [-y, x], ref = ([x, y]) => [y, x];
    const T1 = T.map(rot), T2 = T1.map(ref), T3 = T.map(([x, y]) => [x, -y]);
    const ok = T2.every((p, i) => Math.abs(p[0] - T3[i][0]) < 1e-12 && Math.abs(p[1] - T3[i][1]) < 1e-12);
    return wrap(430, 300, [
      seg(Pp([-4, 0]), Pp([4.6, 0]), FNT, 1.2), seg(Pp([0, -3.4]), Pp([0, 3.6]), FNT, 1.2), seg(Pp([-3.4, -3.4]), Pp([3.6, 3.6]), GLD, 1.4, "6 4"),
      poly(T.map(Pp), DIM, 2, "rgba(120,120,140,0.12)"), poly(T1.map(Pp), ACC, 1.8, ACCS), poly(T2.map(Pp), GRN, 2, "rgba(76,195,138,0.13)"),
      dot(Pp(T[1]), DIM, 3.5), dot(Pp(T1[1]), ACC, 3.5), dot(Pp(T2[1]), GRN, 3.5), dot(O, DIM, 3),
      txt(add(Pp([2.2, 2.0]), [0, 4]), "T", DIM, 13.5), txt(add(Pp([-2.6, 1.6]), [0, 4]), "T₁", ACC, 13), txt(add(Pp([2.2, -2.4]), [0, 4]), "T₂", GRN, 13),
      txt(add(Pp([3.6, 3.6]), [-8, -6]), "y = x", GLD, 12, "end"), txt(add(O, [-10, 14]), "O", DIM, 12.5),
      cap(430, 300, "T (gray) turned 90° counterclockwise about O gives T₁ (blue); reflecting T₁ in y = x (gold) gives T₂ (green), which is T reflected in the x-axis. The matrix product of the two moves is diag(1, −1)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Symmetries of a figure: a regular pentagon and hexagon with every mirror line ----
  DIAGRAMS["figure-symmetries"] = [(() => {
    const draw = (cen, R, n) => {
      const V = Array.from({ length: n }, (_, k) => onC(cen, R, -90 + 360 * k / n));
      const lines = Array.from({ length: n }, (_, k) => -90 + 180 * k / n);
      const refl = (p, deg) => { const u = [Math.cos(rad(deg)), Math.sin(rad(deg))], d = sub(p, cen), t = d[0] * u[0] + d[1] * u[1]; return add(cen, sub(mul(u, 2 * t), d)); };
      const okL = lines.every(a => V.every(p => V.some(q => dist(refl(p, a), q) < 0.01)));
      const parts = [poly(V, DIM, 2.2), ...lines.map((a, k) => seg(onC(cen, R * 1.18, a), onC(cen, R * 1.18, a + 180), n % 2 === 0 && k % 2 ? GLD : ACC, 1.3, "5 4"))];
      return { parts, ok: okL && lines.length === n };
    };
    const P5 = draw([110, 140], 78, 5), P6 = draw([320, 140], 78, 6);
    const ok = P5.ok && P6.ok;
    return wrap(430, 300, [
      ...P5.parts, ...P6.parts,
      txt([110, 252], "pentagon: 5 lines", DIM, 12), txt([320, 252], "hexagon: 6 lines", DIM, 12),
      cap(430, 300, "Every mirror line of a regular polygon passes through its center. In the pentagon each line joins a vertex to the midpoint of the opposite side; in the hexagon three lines join opposite vertices (blue) and three join midpoints of opposite sides (gold)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Folding a net into a cube: the cross, folded with C as the floor ----
  DIAGRAMS["cube-nets"] = [(() => {
    const sq = { A: [1, 0], B: [0, 1], C: [1, 1], D: [2, 1], E: [1, 2], F: [1, 3] };
    // roll the cube from the floor C, tracking each face's outward normal
    const neg = v => v.map(x => -x), key = Object.keys(sq), fr = { C: [[0, 0, -1], [1, 0, 0], [0, 1, 0]] }, Q = ["C"];
    while (Q.length) {
      const c = Q.shift(), [n, ex, ey] = fr[c];
      const moves = [[[1, 0], [ex, neg(n), ey]], [[-1, 0], [neg(ex), n, ey]], [[0, 1], [ey, ex, neg(n)]], [[0, -1], [neg(ey), ex, n]]];
      for (const [d, f] of moves) { const m = key.find(k => sq[k][0] === sq[c][0] + d[0] && sq[k][1] === sq[c][1] + d[1]); if (m && !fr[m]) { fr[m] = f; Q.push(m); } }
    }
    const opp = (a, b) => fr[a][0].every((x, i) => x === -fr[b][0][i]);
    const pairs = [["A", "E", ACC, ACCS], ["B", "D", GLD, GLDS], ["C", "F", PUR, "rgba(155,93,229,0.12)"]];
    const ok = pairs.every(([a, b]) => opp(a, b)) && new Set(key.map(k => fr[k][0].join())).size === 6;
    const s = 56, O = [130, 30], cell = k => { const [x, y] = sq[k]; const p = [O[0] + x * s, O[1] + y * s]; return [p, add(p, [s, 0]), add(p, [s, s]), add(p, [0, s])]; };
    const col = k => pairs.find(p => p.includes(k));
    return wrap(430, 300, [
      ...key.map(k => poly(cell(k), col(k)[2], 2, col(k)[3])),
      ...key.map(k => txt(add(cell(k)[0], [s / 2, s / 2 + 5]), k, DIM, 15)),
      txt([350, 90], "A, E opposite", ACC, 12), txt([350, 115], "B, D opposite", GLD, 12), txt([350, 140], "C, F opposite", PUR, 12),
      cap(430, 300, "Fold the cross with C as the floor. In each straight row of three the two ends are opposite: A and E in the column, B and D across. F, two steps beyond C along the column, becomes the lid." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Views of a stack of cubes: a height grid and the two views it gives ----
  DIAGRAMS["cube-stack-views"] = [(() => {
    const H = [[1, 2, 1], [3, 1, 0], [2, 0, 1]];  // rows back to front, columns left to right
    const front = [0, 1, 2].map(j => Math.max(...H.map(r => r[j]))), side = H.map(r => Math.max(...r));
    const ok = front.join() === "3,2,1" && side.join() === "2,3,2" && H.flat().reduce((a, b) => a + b, 0) === 11;
    const s = 34, G = [40, 60], parts = [];
    H.forEach((r, i) => r.forEach((h, j) => { const p = [G[0] + j * s, G[1] + i * s]; parts.push(poly([p, add(p, [s, 0]), add(p, [s, s]), add(p, [0, s])], DIM, 1.5, h ? ACCS : "none"), txt(add(p, [s / 2, s / 2 + 5]), String(h), DIM, 14)); }));
    parts.push(txt([G[0] + 1.5 * s, G[1] - 14], "heights, top view", DIM, 12), txt([G[0] + 1.5 * s, G[1] + 3 * s + 22], "front", DIM, 11));
    const u = 22, F0 = [200, 210];
    front.forEach((h, j) => { for (let k = 0; k < h; k++) { const p = [F0[0] + j * u, F0[1] - (k + 1) * u]; parts.push(poly([p, add(p, [u, 0]), add(p, [u, u]), add(p, [0, u])], ACC, 1.5, ACCS)); } });
    parts.push(txt([F0[0] + 1.5 * u, F0[1] + 18], "front view", ACC, 12));
    const S0 = [320, 210];
    side.forEach((h, i) => { for (let k = 0; k < h; k++) { const p = [S0[0] + i * u, S0[1] - (k + 1) * u]; parts.push(poly([p, add(p, [u, 0]), add(p, [u, u]), add(p, [0, u])], GLD, 1.5, GLDS)); } });
    parts.push(txt([S0[0] + 1.5 * u, S0[1] + 18], "right side view", GLD, 12));
    return wrap(430, 300, [...parts,
      cap(430, 300, "Each column of the height grid shows its tallest stack from the front (3, 2, 1), and each row its tallest stack from the side (2, 3, 2). The 11 cubes are not determined by the views: any count from 8 to 16 fits them." + (ok ? "" : " MISMATCH"))]);
  })()];

  // ---- Area by adding and subtracting pieces: an L shape two ways ----
  DIAGRAMS["area-by-pieces"] = [(() => {
    const u = 24, O = [70, 50], P = (x, y) => [O[0] + x * u, O[1] + (9 - y) * u];
    const L = [P(0, 0), P(6, 0), P(6, 5), P(4, 5), P(4, 9), P(0, 9)];
    const corner = [P(4, 5), P(6, 5), P(6, 9), P(4, 9)];
    const area = pts => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2 / (u * u);
    const ok = Math.abs(area(L) - 46) < 1e-9 && Math.abs(area(corner) - 8) < 1e-9;
    return wrap(430, 300, [
      poly(L, ACC, 2.2, ACCS), poly(corner, GLD, 1.6, GLDS, "5 4"), seg(P(0, 5), P(4, 5), FNT, 1.2, "4 3"),
      txt(mid(P(0, 0), P(6, 0)), "6", DIM, 13), txt(add(mid(P(0, 0), P(0, 9)), [-12, 4]), "9", DIM, 13),
      txt(add(mid(P(4, 5), P(6, 9)), [0, 4]), "2 × 4", GLD, 12), txt(add(mid(P(0, 0), P(4, 9)), [0, 4]), "46", ACC, 15),
      cap(430, 300, "The L (blue) is the 6 × 9 rectangle minus the missing 2 × 4 corner (gold): 54 − 8 = 46. Cutting along the dashed line gives the same total as a sum, 4 × 4 + 6 × 5 = 16 + 30 = 46." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Joining shapes hides edges: a T made of two 2 x 4 rectangles ----
  DIAGRAMS["joined-shapes-perimeter"] = [(() => {
    const u = 30, O = [155, 40], P = (x, y) => [O[0] + x * u, O[1] + (6 - y) * u];
    const T = [P(0, 4), P(4, 4), P(4, 6), P(0, 6)], S = [P(1, 0), P(3, 0), P(3, 4), P(1, 4)];
    const out = [P(1, 0), P(3, 0), P(3, 4), P(4, 4), P(4, 6), P(0, 6), P(0, 4), P(1, 4)];
    const per = pts => pts.reduce((s, p, i) => s + dist(p, pts[(i + 1) % pts.length]), 0) / u;
    const ok = Math.abs(per(out) - (per(T) + per(S) - 2 * 2)) < 1e-9 && Math.abs(per(out) - 20) < 1e-9;
    return wrap(430, 300, [
      poly(T, ACC, 2, ACCS), poly(S, GLD, 2, GLDS), seg(P(1, 4), P(3, 4), PNK, 4),
      txt(add(mid(P(1, 4), P(3, 4)), [0, -8]), "shared 2", PNK, 12),
      txt(add(mid(P(0, 6), P(4, 6)), [0, -8]), "4", DIM, 12), txt(add(mid(P(1, 0), P(1, 4)), [-12, 4]), "4", DIM, 12),
      cap(430, 300, "Two 2 × 4 rectangles, perimeter 12 each, make a T. The shared edge of length 2 (pink) was on both boundaries and is now inside, so the T's perimeter is 24 − 2 · 2 = 20." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Rolling without slipping: a coin of radius 1 rolled around a fixed coin of radius 3 ----
  DIAGRAMS["rolling-without-slipping"] = [(() => {
    const u = 28, O = [215, 148], R = 3, r = 1;
    const C0 = onC(O, (R + r) * u, -90), phi = 45, C1 = onC(O, (R + r) * u, -90 + phi);
    // the coin turns (R + r) / r degrees for each degree its center moves around O
    const turn = (R + r) / r * phi, M0 = onC(C0, r * u, -90), M1 = onC(C1, r * u, -90 + turn);
    const ok = Math.abs(turn - 180) < 1e-9 && Math.abs(dist(C0, O) - 4 * u) < 1e-9 && Math.abs(dist(C1, O) - 4 * u) < 1e-9;
    return wrap(430, 300, [
      circ(O, R * u, DIM, 2, ACCS), circ(O, (R + r) * u, FNT, 1.2, "none", "5 4"),
      circ(C0, r * u, GLD, 2, GLDS), circ(C1, r * u, GLD, 2, GLDS),
      seg(C0, M0, PNK, 2.4), seg(C1, M1, PNK, 2.4), dot(C0, GLD, 3), dot(C1, GLD, 3), dot(O, DIM, 3),
      txt(add(O, [0, 18]), "R = 3", DIM, 12), txt(add(C0, [-50, 4]), "r = 1", GLD, 12),
      txt(onC(O, (R + r) * u + 8, 160), "center's path", FNT, 11, "end"),
      cap(430, 300, "The small coin rolls clockwise around the fixed coin. Its center moves on a circle of radius 3 + 1 = 4, and the coin turns once for every 2π its center travels, so after the center has gone 45° around, the marked radius (pink) has turned 4 · 45° = 180°. A full trip is 4 turns, not 3." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- An animal tethered to a building: a 10-foot rope at a corner of a 6 by 4 shed ----
  DIAGRAMS["tethered-animal"] = [(() => {
    const u = 12.5, O = [205, 150], Q = (x, y) => [O[0] + u * x, O[1] - u * y];
    const sector = (cx, cy, rr, a0, a1) => [Q(cx, cy), ...Array.from({ length: 61 }, (_, i) => { const t = rad(a0 + (a1 - a0) * i / 60); return Q(cx + rr * Math.cos(t), cy + rr * Math.sin(t)); })];
    const L = 10, W = 6, H = 4, big = sector(0, 0, L, 90, 360), atB = sector(W, 0, L - W, 0, 90), atD = sector(0, H, L - H, 0, 90);
    const area = Math.PI * (0.75 * L * L + 0.25 * (L - W) ** 2 + 0.25 * (L - H) ** 2);
    const C = [W, H], meet = Math.abs(Math.hypot(C[0] - W, C[1]) - (L - W)) < 1e-9 && Math.abs(Math.hypot(C[0], C[1] - H) - (L - H)) < 1e-9;
    const ok = Math.abs(area / Math.PI - 88) < 1e-9 && meet;
    return wrap(430, 300, [
      poly(big, ACC, 1.4, ACCS), poly(atB, GRN, 1.4, "rgba(60,160,90,0.18)"), poly(atD, ORG, 1.4, "rgba(220,130,40,0.18)"),
      poly([Q(0, 0), Q(W, 0), Q(W, H), Q(0, H)], DIM, 2.2, "rgba(128,128,128,0.4)"), dot(Q(0, 0), PNK, 4),
      seg(Q(0, 0), Q(-L * 0.6, -L * 0.8), PNK, 1.6, "4 3"), txt(add(Q(-3, -4), [-14, 0]), "10", PNK, 12),
      txt(add(Q(W / 2, H / 2), [0, 4]), "6 × 4", DIM, 12), txt(add(Q(W + 1.6, 1.3), [0, 4]), "4", GRN, 12), txt(add(Q(1.8, H + 2.2), [0, 4]), "6", ORG, 12),
      cap(430, 300, "Tied at a corner of the 6 × 4 shed, a 10-foot rope sweeps three quarters of a disk of radius 10 (blue). Around the far corner of the 6-foot wall it has 4 feet left (green), and around the far corner of the 4-foot wall 6 feet (orange); the two small quarter disks just touch at the shed's opposite corner. Area: 75π + 4π + 9π = 88π." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // ---- Zack's Lemma: P moves along line BC; the midpoint Q of AP stays on the midline MN ----
  DIAGRAMS["zacks-lemma"] = [(() => {
    const A = [175, 52], B = [70, 236], C = [300, 236], M = mid(A, B), N = mid(A, C);
    const ts = [-0.25, 0.45, 1.25], Ps = ts.map(t => lerp(B, C, t)), Qs = Ps.map(P => mid(A, P));
    const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
    const ok = Qs.every(Q => Math.abs(cross(sub(N, M), sub(Q, M))) < 1e-9);
    const L0 = lerp(M, N, -0.75), L1 = lerp(M, N, 1.85), B0 = lerp(B, C, -0.42), C0 = lerp(B, C, 1.42);
    return wrap(430, 300, [
      seg(B0, C0, FNT, 1.2, "5 4"), seg(L0, L1, ACC, 1.6, "6 4"),
      poly([A, B, C], DIM, 2, "none"),
      ...Ps.map((P, i) => seg(A, P, i === 1 ? GLD : FNT, i === 1 ? 2 : 1.2, i === 1 ? "" : "4 3")),
      ...Ps.map((P, i) => dot(P, i === 1 ? GLD : FNT, i === 1 ? 4 : 3)), ...Qs.map((Q, i) => dot(Q, i === 1 ? PNK : FNT, i === 1 ? 4 : 3)),
      dot(M, ACC, 3.5), dot(N, ACC, 3.5),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-4, 18]), "B", DIM, 13), txt(add(C, [4, 18]), "C", DIM, 13),
      txt(add(M, [-14, -2]), "M", ACC, 13), txt(add(N, [14, -2]), "N", ACC, 13),
      txt(add(Ps[1], [0, 18]), "P", GLD, 13), txt(add(Qs[1], [8, -9]), "Q", PNK, 13),
      cap(430, 300, "P moves along line BC (three positions shown) and Q is the midpoint of AP. Q has degree 1 and M, N are fixed, so Q, M, N are collinear for every position as soon as they are for 1 + 0 + 0 + 1 = 2 of them: at P = B, Q is M, and at P = C, Q is N. Every Q lands on the midline MN (blue)." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  DIAGRAMS["parallel-lines-height-change"] = [(() => {
    const project = proj3([155, 179], 40);
    const footprint = [[0, 0], [0, 4], [3, 4], [3, 0]];
    const points = [[0, 0], [0, 2], [3, 0], [3, 4]];
    const height = ([x, y]) => 1 + (x + y) / 2;
    const ground = ([x, y]) => project(x, y, 0);
    const top = p => project(...p, height(p));
    const [a, b, c, d] = points.map(top);
    const [ga, gb, gc, gd] = points.map(ground);
    const [ha, hb, hc, hd] = points.map(height);
    const ok = dist(sub(points[3], points[2]), mul(sub(points[1], points[0]), 2)) < 1e-9 && hd - hc === 2 * (hb - ha);
    return wrap(410, 292, [
      poly(footprint.map(ground), FNT, 1.3),
      ...points.map(p => seg(ground(p), top(p), FNT, 1.2, "4 4")),
      poly(footprint.map(top), ACC, 1.6, ACCS),
      seg(ga, gb, GRN, 1.8), seg(gc, gd, ORG, 1.8),
      seg(a, b, GRN, 2.8), seg(c, d, ORG, 2.8),
      dot(a, GRN, 3), dot(b, GRN, 3), dot(c, ORG, 3), dot(d, ORG, 3),
      txt(add(a, [-14, 2]), "A", GRN, 13), txt(add(b, [11, 13]), "B", GRN, 13),
      txt(add(c, [-13, -3]), "C", ORG, 13), txt(add(d, [0, -12]), "D", ORG, 13),
      txt(add(mid(ga, gb), [5, -8]), "2 m", GRN, 12), txt(add(mid(gc, gd), [-9, 16]), "4 m", ORG, 12),
      cap(410, 292, "The run from C to D is twice the run from A to B in the same direction. On the same flat ramp, the rise doubles from 1 m to 2 m." + (ok ? "" : " MISMATCH"))
    ]);
  })()];

  // The helpers above, shared with js/data/diagrams/problem-diagrams.js (the figures drawn for
  // problems that print none), so a problem figure is built by the same rules as a card's.
  window.GEO_KIT = { add, sub, mul, lerp, mid, dist, norm, perp, away, rad, onC, rotv, lineInt, foot,
    centroidOf, circumcenterOf, orthocenterOf, incenterOf, circleLineInts, tangentPoints, insideTri, extTangent,
    proj3, depth3, box3, AX3, AX3_ISO,
    FNT, DIM, ACC, GLD, GRN, PUR, ORG, PNK, ACCS, GLDS, r1, pf, seg, dot, circ, pline, poly, txt, gapLabel,
    angleArc, rightAngle, ticksOn, segIn, subT, cap, wrap };
})();
