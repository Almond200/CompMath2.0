// Figures drawn for problems whose statement prints none, keyed by problem slug
// ("1983-aime-4"). The problem page shows the figure under the statement, labelled as drawn
// for the app. Built with the geometry helpers (window.GEO_KIT, from geometry-diagrams.js,
// which loads first), every point constructed from the problem's own numbers, and each figure
// carries an `ok` self-check that prints MISMATCH in its caption when a number is wrong.
(function () {
  const PROB = window.MATH_PROBLEM_DIAGRAMS = window.MATH_PROBLEM_DIAGRAMS || {};
  const K = window.GEO_KIT;
  if (!K) return;
  const { add, sub, mul, lerp, mid, dist, norm, perp, away, rad, onC, rotv, lineInt, foot, circleLineInts,
    FNT, DIM, ACC, GLD, GRN, PUR, ORG, ACCS, GLDS, seg, dot, circ, pline, poly, txt, gapLabel,
    angleArc, rightAngle, ticksOn, segIn, subT, cap, wrap } = K;
  const MM = ok => ok ? "" : " MISMATCH";

  // ---- 3D: which edges of a polyhedron the viewer cannot see ----------------------------------
  // V: named 3D points, faces: lists of names (planar polygons), view: a direction pointing from
  // the solid toward the viewer (parallel projection). An edge is hidden when the ray from its
  // midpoint toward the viewer passes through a face the edge is not on.
  const v3 = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] };
  function hiddenEdge(V, faces, view, e) {
    const M = [0, 1, 2].map(i => (V[e[0]][i] + V[e[1]][i]) / 2);
    return faces.some(f => {
      if (f.includes(e[0]) && f.includes(e[1])) return false;
      const P = f.map(n => V[n]), nrm = v3.cross(v3.sub(P[1], P[0]), v3.sub(P[2], P[0]));
      const den = v3.dot(nrm, view);
      if (Math.abs(den) < 1e-12) return false;
      const t = v3.dot(nrm, v3.sub(P[0], M)) / den;
      if (t < 1e-6) return false;
      const X = M.map((m, i) => m + t * view[i]);
      const drop = [0, 1, 2].reduce((b, i) => Math.abs(nrm[i]) > Math.abs(nrm[b]) ? i : b, 0);
      const k2 = q => [0, 1, 2].filter(i => i !== drop).map(i => q[i]);
      const pt = k2(X), pg = P.map(k2);
      let inside = false;
      for (let i = 0, j = pg.length - 1; i < pg.length; j = i++)
        if ((pg[i][1] > pt[1]) !== (pg[j][1] > pt[1]) && pt[0] < (pg[j][0] - pg[i][0]) * (pt[1] - pg[i][1]) / (pg[j][1] - pg[i][1]) + pg[i][0]) inside = !inside;
      return inside;
    });
  }
  // Every edge of the faces, drawn solid or dashed by hiddenEdge; Pj projects a 3D point.
  function solidEdges(V, faces, view, Pj, c = DIM, w = 2) {
    const seen = new Set(), out = [];
    faces.forEach(f => f.forEach((n, i) => {
      const m = f[(i + 1) % f.length], key = [n, m].sort().join("|");
      if (seen.has(key)) return; seen.add(key);
      out.push(seg(Pj(V[n]), Pj(V[m]), c, w, hiddenEdge(V, faces, view, [n, m]) ? "5 4" : ""));
    }));
    return out;
  }
  // A parallel projection from two screen axes for x and y and a vertical z, with the direction
  // toward the viewer that goes with it (perpendicular to both screen directions, from above).
  function projector(O, k, ex, ey) {
    const Pj = q => [O[0] + k * (ex[0] * q[0] + ey[0] * q[1]), O[1] + k * (ex[1] * q[0] + ey[1] * q[1] - q[2])];
    let view = v3.cross([ex[0], ey[0], 0], [ex[1], ey[1], -1]);
    if (view[2] < 0) view = view.map(x => -x);
    return { Pj, view };
  }

  // The outline of a sphere under a parallel projection Pj: the image of a ball is an ellipse,
  // with shape matrix M Mᵀ for the linear part M of Pj. Returned as a closed list of points.
  function sphereOutline(Pj, c, r, n = 72) {
    const o = Pj([0, 0, 0]), M = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(e => sub(Pj(e), o));
    const a = M.reduce((t, m) => t + m[0] * m[0], 0), b = M.reduce((t, m) => t + m[0] * m[1], 0), d = M.reduce((t, m) => t + m[1] * m[1], 0);
    const tr = (a + d) / 2, q = Math.sqrt(((a - d) / 2) ** 2 + b * b), l1 = tr + q, l2 = tr - q;
    const th = Math.abs(b) < 1e-12 ? (a >= d ? 0 : Math.PI / 2) : Math.atan2(l1 - a, b);
    const C = Pj(c), u = [Math.cos(th), Math.sin(th)], v = [-u[1], u[0]];
    return Array.from({ length: n + 1 }, (_, i) => { const t = 2 * Math.PI * i / n;
      return add(C, add(mul(u, r * Math.sqrt(l1) * Math.cos(t)), mul(v, r * Math.sqrt(l2) * Math.sin(t)))); });
  }

  const ell = (c, rx, ry, col = FNT, w = 1.5, dash = "") =>
    `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;

  // 2026 AIME I #3: the vertical cross-section through both centers. The radius-42 sphere is
  // drawn at the edge of the region, touching the dome; nothing past the setup is labelled.
  PROB["2026-aime-i-3"] = (() => {
    const k = 0.95, O = [215, 232], P = (x, y) => [O[0] + k * x, O[1] - k * y];
    const cx = Math.sqrt(158 * 158 - 42 * 42), S = P(cx, 42), T = P(cx * 200 / 158, 42 * 200 / 158);
    const ok = Math.abs(dist(O, T) - 200 * k) < 1e-9 && Math.abs(dist(S, T) - 42 * k) < 1e-9;
    return wrap(430, 262, [
      `<path d="M ${P(-200, 0).join(",")} A ${200 * k} ${200 * k} 0 0 1 ${P(200, 0).join(",")}" fill="${ACCS}" stroke="${ACC}" stroke-width="2"/>`,
      seg(P(-215, 0), P(215, 0), DIM, 2),
      circ(S, 42 * k, GLD, 2, GLDS), dot(S, GLD, 3.5), dot(O, DIM, 4), dot(P(cx, 0), GLD, 3.5),
      seg(O, P(-200 * Math.cos(rad(40)), 200 * Math.sin(rad(40))), DIM, 1.4, "5 4"),
      txt(add(mid(O, P(-200 * Math.cos(rad(40)), 200 * Math.sin(rad(40)))), [-10, -8]), "200", DIM, 13),
      seg(S, P(cx, 0), GLD, 1.4, "4 3"), txt(add(mid(S, P(cx, 0)), [-14, 4]), "42", GLD, 13),
      txt(add(P(cx, 0), [0, 18]), "P", GLD, 13), txt(add(O, [0, 18]), "O", DIM, 13),
      cap(430, 262, "The cross-section through the center O of the disk and the center of the small sphere: the hemisphere becomes a semicircle of radius 200, and the sphere of radius 42, resting on the disk above P, becomes a circle tangent to the base line. Drawn here at the farthest P, where it also touches the dome." + MM(ok))
    ]);
  })();

  // 1983 AIME #12: diameter AB, the perpendicular chord CD, and the right triangle O-H-C.
  PROB["1983-aime-12"] = (() => {
    const k = 4, O = [215, 160], R = 32.5 * k, H = [O[0] + 16.5 * k, O[1]];
    const C = [H[0], O[1] - 28 * k], D = [H[0], O[1] + 28 * k], A = [O[0] - R, O[1]], B = [O[0] + R, O[1]];
    const ok = Math.abs(dist(O, C) - R) < 1e-9 && Math.abs(dist(O, D) - R) < 1e-9;
    return wrap(430, 320, [
      circ(O, R, FNT, 1.6), seg(A, B, DIM, 2), seg(C, D, DIM, 2),
      poly([O, H, C], GLD, 1.8, GLDS), rightAngle(H, O, C, 10, GLD),
      ...[A, B, C, D, H, O].map(p => dot(p, DIM, 3.8)),
      txt(add(A, [-14, 5]), "A"), txt(add(B, [14, 5]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [0, 20]), "D"),
      txt(add(H, [12, 18]), "H"), txt(add(O, [-4, 18]), "O"),
      cap(430, 320, "AB is a diameter and CD a chord perpendicular to it at H. The radius OC, the half-chord HC and the distance OH make a right triangle (gold)." + MM(ok))
    ]);
  })();

  // 1985 AIME #2: the same right triangle (legs a and b) spun about each leg in turn.
  PROB["1985-aime-2"] = (() => {
    const k = 5.6, a = 24, b = 10, ry = 0.24;
    const A1 = [92, 40], B1 = [92, 40 + a * k], E1 = [92 + b * k, 40 + a * k];
    const A2 = [300, B1[1] - b * k], B2 = [300, B1[1]], E2 = [300 + a * k, B1[1]];
    const ok = Math.abs(dist(A1, E1) - dist(A2, E2)) < 1e-9;
    return wrap(450, 236, [
      ell(B1, b * k, b * k * ry), seg(A1, [B1[0] - b * k, B1[1]], DIM, 2), seg(A1, E1, DIM, 2),
      poly([A1, B1, E1], ACC, 2, ACCS), rightAngle(B1, A1, E1, 9, ACC),
      txt(add(mid(A1, B1), [-10, 4]), "a", ACC, 14, "end"), txt(add(mid(B1, E1), [0, 32]), "b", ACC, 14),
      ell(B2, a * k, a * k * ry), seg(A2, [B2[0] - a * k, B2[1]], DIM, 2), seg(A2, E2, DIM, 2),
      poly([A2, B2, E2], GLD, 2, GLDS), rightAngle(B2, A2, E2, 9, GLD),
      txt(add(mid(A2, B2), [-10, 4]), "b", GLD, 14, "end"), txt(add(mid(B2, E2), [0, 50]), "a", GLD, 14),
      cap(450, 236, "One right triangle with legs a and b. Spun about leg a (left) it sweeps a cone of height a and base radius b; spun about leg b (right) the roles swap." + MM(ok))
    ]);
  })();

  // 1991 AIME #12: rhombus PQRS inscribed in rectangle ABCD, drawn to the problem's numbers.
  PROB["1991-aime-12"] = (() => {
    const k = 6.6, w = 38.4 * k, h = 28.8 * k, A = [82, 38], B = [A[0] + w, A[1]], C = [A[0] + w, A[1] + h], D = [A[0], A[1] + h];
    const O = mid(A, C), P = [B[0] - 15 * k, B[1]], Q = [B[0], B[1] + 20 * k], R = sub(mul(O, 2), P), S = sub(mul(O, 2), Q);
    const ok = [dist(P, Q), dist(Q, R), dist(R, S), dist(S, P)].every(d => Math.abs(d - 25 * k) < 1e-9) &&
      Math.abs(dist(P, R) - 30 * k) < 1e-9 && Math.abs(dist(Q, S) - 40 * k) < 1e-9 && R[1] === C[1] && S[0] === A[0];
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), poly([P, Q, R, S], ACC, 2, ACCS),
      seg(P, R, ACC, 1.3, "5 4"), seg(Q, S, ACC, 1.3, "5 4"), dot(O, ACC, 3.5),
      ...[A, B, C, D, P, Q, R, S].map(p => dot(p, DIM, 3.5)),
      txt(add(A, [-10, -6]), "A"), txt(add(B, [10, -6]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [-10, 14]), "D"),
      txt(add(P, [0, -9]), "P"), txt(add(Q, [12, 4]), "Q"), txt(add(R, [0, 18]), "R"), txt(add(S, [-12, 4]), "S"),
      txt(add(mid(P, B), [0, -9]), "15", GLD, 12.5), txt(add(mid(B, Q), [16, 4]), "20", GLD, 12.5),
      cap(430, 270, "Rhombus PQRS with one vertex on each side of rectangle ABCD; PB = 15, BQ = 20, and the diagonals PR = 30 and QS = 40 cross at the center of both." + MM(ok))
    ]);
  })();

  // 1993 AIME #14: a rectangle inscribed in the 8 by 6 rectangle, and the circle its vertices
  // travel on when it turns about the common center.
  PROB["1993-aime-14"] = (() => {
    const k = 27, O = [215, 135], P = (x, y) => [O[0] + k * x, O[1] - k * y];
    const y = 1.2, x = Math.sqrt(y * y + 7), V = [P(4, y), P(-x, 3), P(-4, -y), P(x, -3)];
    const ok = Math.abs(dist(V[0], V[2]) - dist(V[1], V[3])) < 1e-9 && Math.abs((V[1][0] - V[0][0]) * (V[3][0] - V[0][0]) + (V[1][1] - V[0][1]) * (V[3][1] - V[0][1])) < 1e-6;
    return wrap(430, 270, [
      poly([P(-4, 3), P(4, 3), P(4, -3), P(-4, -3)], DIM, 2), circ(O, dist(O, V[0]), FNT, 1.2, "none", "5 4"),
      poly(V, ACC, 2, ACCS), dot(O, DIM, 3.5), ...V.map(p => dot(p, ACC, 3.5)),
      txt(add(mid(P(-4, -3), P(4, -3)), [0, 18]), "8", DIM, 13), txt(add(mid(P(4, 3), P(4, -3)), [14, 4]), "6", DIM, 13, "start"),
      cap(430, 270, "A rectangle (blue) inscribed in the 8 by 6 rectangle with one vertex on each side. Turning it about the shared center moves every vertex along the dashed circle, which is what decides whether it is stuck." + MM(ok))
    ]);
  })();

  // 1994 AIME #2: the circle of radius 20, the circle with diameter PQ = 10 tangent inside at P,
  // and the square hanging below the tangent at Q.
  PROB["1994-aime-2"] = (() => {
    const k = 5.8, O = [215, 140], s = (8 + Math.sqrt(304)) * k;
    const Pt = [O[0], O[1] - 20 * k], Q = [O[0], O[1] - 10 * k], c = [O[0], O[1] - 15 * k];
    const D = [O[0] - s / 2, Q[1]], C = [O[0] + s / 2, Q[1]], A = [D[0], Q[1] + s], B = [C[0], Q[1] + s];
    const ok = Math.abs(dist(O, A) - 20 * k) < 1e-6 && Math.abs(dist(O, B) - 20 * k) < 1e-6;
    return wrap(430, 280, [
      circ(O, 20 * k, FNT, 1.6), circ(c, 5 * k, GLD, 1.8), seg(Pt, Q, GLD, 1.6), seg(Q, O, FNT, 1.2, "4 3"),
      poly([A, B, C, D], ACC, 2, ACCS), dot(O, DIM, 3.5),
      ...[Pt, Q, A, B, C, D].map(p => dot(p, DIM, 3.5)),
      txt(add(Pt, [0, -8]), "P"), txt(add(Q, [10, 16]), "Q"), txt(add(O, [10, 4]), "O", DIM, 13, "start"),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      cap(430, 280, "The circle with diameter PQ = 10 touches the circle of radius 20 from inside at P. Square ABCD has A and B on the large circle and side CD tangent to the small circle at Q." + MM(ok))
    ]);
  })();

  // 1995 AIME #4: circles of radius 3 and 6 inside the circle of radius 9, and the chord that is
  // their common external tangent.
  PROB["1995-aime-4"] = (() => {
    const k = 13, O = [215, 135], Bc = [O[0] - 3 * k, O[1]], Ac = [O[0] + 6 * k, O[1]];
    const n = [1 / 3, Math.sqrt(8) / 3], h = n[0] * Ac[0] + n[1] * Ac[1] + 3 * k;
    const foot = sub(O, mul(n, (n[0] * O[0] + n[1] * O[1]) - h)), u = perp(n), half = Math.sqrt(81 * k * k - (h - n[0] * O[0] - n[1] * O[1]) ** 2);
    const E1 = add(foot, mul(u, half)), E2 = sub(foot, mul(u, half));
    const ok = Math.abs((h - n[0] * Bc[0] - n[1] * Bc[1]) - 6 * k) < 1e-9 && Math.abs(dist(O, E1) - 9 * k) < 1e-9;
    return wrap(430, 270, [
      circ(O, 9 * k, FNT, 1.6), circ(Bc, 6 * k, DIM, 1.8), circ(Ac, 3 * k, DIM, 1.8),
      seg(E1, E2, ACC, 2.2), dot(O, DIM, 3.5), dot(Ac, DIM, 3.5), dot(Bc, DIM, 3.5),
      seg(Bc, add(Bc, [-6 * k, 0]), FNT, 1.2, "4 3"), txt(add(Bc, [-3 * k, -6]), "6", DIM, 12.5),
      seg(Ac, add(Ac, [0, -3 * k]), FNT, 1.2, "4 3"), txt(add(Ac, [8, -1.5 * k + 4]), "3", DIM, 12.5, "start"),
      seg(O, add(O, [0, -9 * k]), FNT, 1.2, "4 3"), txt(add(O, [-8, -6 * k]), "9", DIM, 12.5, "end"),
      cap(430, 270, "Circles of radius 3 and 6 touch each other and touch the circle of radius 9 from inside. The blue chord of the big circle is a common external tangent of the two small ones." + MM(ok))
    ]);
  })();

  // 1997 AIME #4: four mutually externally tangent circles, radii 5, 5, 8 and the small one.
  PROB["1997-aime-4"] = (() => {
    const k = 11, M = [215, 248], r = 8 / 9, C1 = [M[0] - 5 * k, M[1]], C2 = [M[0] + 5 * k, M[1]];
    const C3 = [M[0], M[1] - 12 * k], C4 = [M[0], M[1] - (4 - r) * k];
    const ok = Math.abs(dist(C1, C3) - 13 * k) < 1e-9 && Math.abs(dist(C1, C4) - (5 + r) * k) < 1e-9 && Math.abs(dist(C3, C4) - (8 + r) * k) < 1e-9;
    return wrap(430, 318, [
      circ(C1, 5 * k, DIM, 1.8), circ(C2, 5 * k, DIM, 1.8), circ(C3, 8 * k, DIM, 1.8), circ(C4, r * k, GLD, 2, GLDS),
      txt(add(C1, [0, 5]), "5", DIM, 14), txt(add(C2, [0, 5]), "5", DIM, 14), txt(add(C3, [0, 5]), "8", DIM, 14),
      cap(430, 318, "Circles of radii 5, 5 and 8, each touching the other two from outside, and the small gold circle in the gap that touches all three." + MM(ok))
    ]);
  })();

  // 1998 AIME #10: a vertical cut through the ninth sphere and two opposite spheres of the ring.
  PROB["1998-aime-10"] = (() => {
    const k = 0.55, F0 = [215, 205], R = 100 / Math.sin(Math.PI / 8), r = R * R / 400;
    const P = (x, y) => [F0[0] + k * x, F0[1] - k * y], L = P(-R, 100), Rt = P(R, 100), N = P(0, r);
    const ok = Math.abs(dist(L, N) - (r + 100) * k) < 1e-9 && Math.abs(2 * R * Math.sin(Math.PI / 8) - 200) < 1e-9;
    return wrap(430, 222, [
      seg(P(-395, 0), P(395, 0), DIM, 2),
      circ(L, 100 * k, DIM, 1.8), circ(Rt, 100 * k, DIM, 1.8), circ(N, r * k, GLD, 2, GLDS),
      dot(L, DIM, 3), dot(Rt, DIM, 3), dot(N, GLD, 3),
      seg(L, add(L, [0, 100 * k]), FNT, 1.2, "4 3"), txt(add(L, [-6, 30]), "100", DIM, 12, "end"),
      cap(430, 222, "A vertical cut through the ninth sphere (gold) and two opposite spheres of the ring. The eight spheres of radius 100 sit on the floor with their centers at the corners of a regular octagon of side 200; the ninth also rests on the floor and touches all eight." + MM(ok))
    ]);
  })();

  // 2000 AIME II #8: right trapezoid with perpendicular diagonals, drawn to the problem's numbers.
  PROB["2000-aime-ii-8"] = (() => {
    const k = 11, B = [38, 44], C = [38, 44 + Math.sqrt(110) * k], A = [38 + Math.sqrt(11) * k, 44], D = [38 + 10 * Math.sqrt(11) * k, C[1]];
    const X = lineInt(A, C, B, D), dAC = sub(C, A), dBD = sub(D, B);
    const ok = Math.abs(dAC[0] * dBD[0] + dAC[1] * dBD[1]) < 1e-6 && Math.abs(dist(A, D) - Math.sqrt(1001) * k) < 1e-9;
    return wrap(430, 190, [
      poly([A, B, C, D], DIM, 2), seg(A, C, ACC, 1.8), seg(B, D, ACC, 1.8),
      rightAngle(B, A, C, 9), rightAngle(C, D, B, 9), rightAngle(X, A, B, 8, ACC),
      ...[A, B, C, D].map(p => dot(p, DIM, 3.5)),
      txt(add(A, [8, -6]), "A"), txt(add(B, [-10, -6]), "B"), txt(add(C, [-10, 14]), "C"), txt(add(D, [10, 14]), "D"),
      txt(add(mid(A, B), [0, -10]), "√11", GLD, 12.5), txt(add(mid(A, D), [16, -8]), "√1001", GLD, 12.5, "start"),
      cap(430, 190, "Trapezoid ABCD with leg BC perpendicular to both bases and the diagonals AC and BD perpendicular; AB = √11 and AD = √1001." + MM(ok))
    ]);
  })();

  // 2000 AIME II #12: the sphere, the plane of A, B, C cutting it in a circle, and the
  // perpendicular OD from the center to that plane.
  PROB["2000-aime-ii-12"] = (() => {
    const k = 6, O = [215, 128], beta = rad(42), Rs = 20, rc = 65 / 8, h = Math.sqrt(400 - rc * rc);
    const S = (x, y, z) => [O[0] + k * x, O[1] - k * (z * Math.cos(beta) + y * Math.sin(beta))];   // y recedes, z up
    const D = S(0, 0, -h), A3 = Math.asin(56 / 65), B3 = Math.asin(60 / 65);
    const on = t => [rc * Math.cos(t), rc * Math.sin(t), -h];
    const Bq = on(rad(-70)), Cq = on(rad(-70) + 2 * A3), Aq = on(rad(-70) + 2 * A3 + 2 * B3);
    const L = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const ok = Math.abs(L(Bq, Cq) - 14) < 1e-9 && Math.abs(L(Cq, Aq) - 15) < 1e-9 && Math.abs(L(Aq, Bq) - 13) < 1e-9 &&
      Math.abs(Math.hypot(...Aq) - 20) < 1e-9;
    const Pa = S(...Aq), Pb = S(...Bq), Pc = S(...Cq);
    return wrap(430, 262, [
      circ(O, Rs * k, FNT, 1.6),
      ell(D, rc * k, rc * k * Math.sin(beta), FNT, 1.3, "4 3"),
      poly([Pa, Pb, Pc], ACC, 2, ACCS), seg(O, D, GLD, 1.8, "5 4"), seg(O, Pa, DIM, 1.4),
      dot(O, DIM, 3.5), dot(D, GLD, 3.5), ...[Pa, Pb, Pc].map(q => dot(q, ACC, 3.5)),
      txt(add(O, [10, -6]), "O", DIM, 13, "start"), txt(add(D, [10, 4]), "D", GLD, 13, "start"),
      txt(add(Pa, [-12, 0]), "A", ACC), txt(add(Pb, [4, 17]), "B", ACC), txt(add(Pc, [12, 2]), "C", ACC),
      txt(add(mid(O, Pa), [-10, -2]), "20", DIM, 12.5, "end"),
      cap(430, 262, "A, B and C on the sphere of radius 20 about O. Their plane cuts the sphere in a circle (dashed), and D is the foot of the perpendicular from O to the plane; OD is the distance asked for." + MM(ok))
    ]);
  })();

  // 2002 AIME I #11: the cube, the face BCFG, and the beam's first leg from A to P.
  PROB["2002-aime-i-11"] = (() => {
    const { Pj, view } = projector([118, 238], 11.5, [1, 0], [0.62, -0.42]);
    // x along AB, y along BC, z up: A(0,0,0), B(12,0,0), C(12,12,0), D(0,12,0), G above B, F above C.
    const V = { A: [0, 0, 0], B: [12, 0, 0], C: [12, 12, 0], D: [0, 12, 0], G: [12, 0, 12], F: [12, 12, 12], H: [0, 0, 12], K: [0, 12, 12] };
    const faces = [["A", "B", "C", "D"], ["H", "G", "F", "K"], ["A", "B", "G", "H"], ["D", "C", "F", "K"], ["B", "C", "F", "G"], ["A", "D", "K", "H"]];
    const P3 = [12, 7, 5], P = Pj(P3), A = Pj(V.A);
    const ok = Math.abs(P3[1] - 7) < 1e-12 && Math.abs(P3[2] - 5) < 1e-12 && P3[0] === V.B[0];
    return wrap(430, 270, [
      poly(["B", "C", "F", "G"].map(n => Pj(V[n])), "none", 0, ACCS),
      ...solidEdges(V, faces, view, Pj),
      seg(A, P, GLD, 2.2), seg(P, Pj([12, 0, 5]), FNT, 1.3, "3 3"), seg(P, Pj([12, 7, 0]), FNT, 1.3, "3 3"),
      dot(P, GLD, 4), dot(A, DIM, 3.5),
      ...["A", "B", "C", "D", "G", "F"].map(n => txt(add(Pj(V[n]), n === "A" ? [-12, 10] : n === "B" ? [10, 12] : n === "C" ? [12, 6] : n === "D" ? [-12, 4] : n === "G" ? [10, -6] : [12, -6]), n)),
      txt(add(P, [10, -6]), "P", GLD, 13, "start"),
      txt(add(mid(P, Pj([12, 0, 5])), [0, 16]), "7", DIM, 12), txt(add(mid(P, Pj([12, 7, 0])), [10, 4]), "5", DIM, 12, "start"),
      cap(430, 270, "The cube with edge 12. The beam leaves A and first hits face BCFG (shaded) at P, which is 7 from edge BG and 5 from edge BC." + MM(ok))
    ]);
  })();

  // 2002 AIME I #15: the polyhedron drawn from its coordinates, with the hidden edges dashed.
  PROB["2002-aime-i-15"] = (() => {
    const g = -6 + Math.sqrt(19);
    const V = { A: [-6, -6, 0], B: [6, -6, 0], C: [6, 6, 0], D: [-6, 6, 0], E: [0, 2, 12], F: [3, g, 6], G: [-3, g, 6] };
    const faces = [["A", "B", "C", "D"], ["A", "B", "F", "G"], ["C", "D", "E"], ["A", "D", "E", "G"], ["B", "C", "E", "F"], ["E", "F", "G"]];
    const { Pj, view } = projector([205, 214], 13, [1, 0], [0.55, -0.32]);
    const L = (n, m) => Math.hypot(...[0, 1, 2].map(i => V[n][i] - V[m][i]));
    const ok = Math.abs(L("B", "F") - 8) < 1e-9 && Math.abs(L("A", "G") - 8) < 1e-9 && Math.abs(L("C", "E") - 14) < 1e-9 && Math.abs(L("F", "G") - 6) < 1e-9;
    const off = { A: [-10, 12], B: [10, 12], C: [12, 4], D: [-12, -2], E: [0, -10], F: [12, 2], G: [-12, 2] };
    return wrap(430, 262, [
      ...solidEdges(V, faces, view, Pj),
      ...Object.keys(V).map(n => dot(Pj(V[n]), DIM, 3.2)),
      ...Object.keys(V).map(n => txt(add(Pj(V[n]), off[n]), n)),
      cap(430, 262, "The polyhedron: square ABCD of side 12 at the bottom, trapezoid ABFG in front (GF = 6, AG = BF = 8), triangle CDE at the back (CE = DE = 14), and E at height 12 above the square." + MM(ok))
    ]);
  })();

  // 2003 AIME II #11: the right triangle, the point D over the midpoint M, and triangle CDM.
  PROB["2003-aime-ii-11"] = (() => {
    const k = 14.5, Q = (x, y) => [40 + k * x, 175 - k * y];
    const A = Q(0, 0), B = Q(25, 0), C = Q(49 / 25, 168 / 25), M = Q(12.5, 0), D = Q(12.5, Math.sqrt(225 - 156.25));
    const ok = Math.abs(dist(A, C) - 7 * k) < 1e-9 && Math.abs(dist(B, C) - 24 * k) < 1e-9 && Math.abs(dist(A, D) - 15 * k) < 1e-9;
    return wrap(430, 205, [
      poly([A, B, C], DIM, 2), seg(A, D, DIM, 1.6), seg(B, D, DIM, 1.6), poly([C, D, M], GLD, 1.8, GLDS),
      rightAngle(C, A, B, 9), ticksOn(A, M, 1), ticksOn(M, B, 1),
      ...[A, B, C, D, M].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-8, 14]), "A"), txt(add(B, [8, 14]), "B"), txt(add(C, [-4, -9]), "C"), txt(add(D, [0, -9]), "D"), txt(add(M, [0, 16]), "M"),
      txt(add(mid(A, C), [-10, 0]), "7", DIM, 12, "end"), txt(add(lerp(C, B, 0.74), [0, 15]), "24", DIM, 12),
      txt(add(mid(A, D), [-6, -8]), "15", DIM, 12), txt(add(mid(B, D), [8, -4]), "15", DIM, 12, "start"),
      cap(430, 205, "Right triangle ABC (right angle at C), M the midpoint of AB, and D on C's side of AB with AD = BD = 15. Triangle CDM is shaded." + MM(ok))
    ]);
  })();

  // 2004 AIME I #14: the view from above. The rope wraps part of the tower, then leaves along a
  // tangent to the unicorn U, which is 4 from the tower, so 12 from its center.
  PROB["2004-aime-i-14"] = (() => {
    const k = 9, O = [175, 120], U = [O[0] + 12 * k, O[1]];
    const th = Math.acos(8 / 12), T = [O[0] + 8 * k * Math.cos(th), O[1] - 8 * k * Math.sin(th)];
    const wrapAng = (8 * Math.sqrt(6) - 4 * Math.sqrt(5)) / 8, a0 = -th, a1 = a0 - wrapAng;
    const W = [O[0] + 8 * k * Math.cos(a1), O[1] + 8 * k * Math.sin(a1)];
    const ok = Math.abs((T[0] - O[0]) * (U[0] - T[0]) + (T[1] - O[1]) * (U[1] - T[1])) < 1e-6 && Math.abs(dist(T, U) - Math.sqrt(80) * k) < 1e-9;
    return wrap(430, 205, [
      circ(O, 8 * k, DIM, 2, "var(--bg-card)"),
      `<path d="M ${T.map(v => v.toFixed(1)).join(",")} A ${8 * k} ${8 * k} 0 0 0 ${W.map(v => v.toFixed(1)).join(",")}" fill="none" stroke="${GLD}" stroke-width="3"/>`,
      seg(T, U, GLD, 2.4), seg(O, T, FNT, 1.2, "4 3"), seg(O, [O[0] + 8 * k, O[1]], FNT, 1.2, "4 3"),
      seg([O[0] + 8 * k, O[1]], U, DIM, 1.2, "2 3"), rightAngle(T, O, U, 9),
      dot(O, DIM, 3.5), dot(U, GLD, 4), dot(W, GLD, 3.5), dot(T, DIM, 3),
      txt(add(U, [10, 4]), "U", GLD, 13, "start"), txt(add(W, [-10, -6]), "rope tied here", GLD, 11.5, "end"),
      txt(add(mid(O, T), [-12, -2]), "8", DIM, 12), txt(add(mid([O[0] + 8 * k, O[1]], U), [0, 16]), "4", DIM, 12),
      cap(430, 205, "The tower and rope seen from above. The rope (gold, 20 long in all) is tied at ground level, wraps part of the way round the tower of radius 8, and leaves it along a tangent to the unicorn U, 4 from the tower, where it is tied 4 above the ground." + MM(ok))
    ]);
  })();

  // An arc of the circle (center c, radius r) from point p to point q, inside the angle they make.
  const arcPQ = (c, r, p, q, col = FNT, w = 1.5, dash = "") => {
    const a1 = Math.atan2(p[1] - c[1], p[0] - c[0]), a2 = Math.atan2(q[1] - c[1], q[0] - c[0]);
    let da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    return `<path d="M ${p[0].toFixed(1)},${p[1].toFixed(1)} A ${r} ${r} 0 0 ${da > 0 ? 1 : 0} ${q[0].toFixed(1)},${q[1].toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  };

  // 2004 AIME II #12: the isosceles trapezoid, the four corner circles (the parts inside it), and
  // the small circle touching all four.
  PROB["2004-aime-ii-12"] = (() => {
    const k = 38, h = 2 * Math.sqrt(6), Q = (x, y) => [215 + k * x, 222 - k * y];
    const A = Q(-3, 0), B = Q(3, 0), C = Q(2, h), D = Q(-2, h);
    const r = (-60 + 48 * Math.sqrt(3)) / 23, O = Q(0, Math.sqrt(r * r + 6 * r));
    const ok = Math.abs(dist(O, A) - (r + 3) * k) < 1e-9 && Math.abs(dist(O, D) - (r + 2) * k) < 1e-9 && Math.abs(dist(A, D) - 5 * k) < 1e-9;
    const toward = (P, T, len) => add(P, mul(norm(sub(T, P)), len));
    return wrap(430, 250, [
      poly([A, B, C, D], DIM, 2),
      arcPQ(A, 3 * k, toward(A, B, 3 * k), toward(A, D, 3 * k), ACC, 1.8), arcPQ(B, 3 * k, toward(B, A, 3 * k), toward(B, C, 3 * k), ACC, 1.8),
      arcPQ(C, 2 * k, toward(C, D, 2 * k), toward(C, B, 2 * k), GRN, 1.8), arcPQ(D, 2 * k, toward(D, C, 2 * k), toward(D, A, 2 * k), GRN, 1.8),
      circ(O, r * k, GLD, 2, GLDS),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(mid(A, B), [0, 18]), "6", DIM, 12.5), txt(add(mid(D, C), [0, -8]), "4", DIM, 12.5),
      txt(add(mid(A, D), [-12, 0]), "5", DIM, 12.5, "end"), txt(add(mid(B, C), [12, 0]), "5", DIM, 12.5, "start"),
      cap(430, 250, "Isosceles trapezoid ABCD with circles of radius 3 about A and B (blue) and radius 2 about C and D (green), drawn where they lie inside it. The gold circle touches all four." + MM(ok))
    ]);
  })();

  // 2005 AIME II #8: circles of radius 4 and 10 inside the circle of radius 14, centers in line,
  // and the chord that is their common external tangent.
  PROB["2005-aime-ii-8"] = (() => {
    const k = 8.8, O = [215, 138], C2 = [O[0] - 4 * k, O[1]], C1 = [O[0] + 10 * k, O[1]];
    const n = [6 / 14, Math.sqrt(1 - 36 / 196)], h = n[0] * C1[0] + n[1] * C1[1] + 4 * k;
    const dO = h - n[0] * O[0] - n[1] * O[1], foot = add(O, mul(n, dO)), u = perp(n), half = Math.sqrt(196 * k * k - dO * dO);
    const E1 = add(foot, mul(u, half)), E2 = sub(foot, mul(u, half));
    const ok = Math.abs((h - n[0] * C2[0] - n[1] * C2[1]) - 10 * k) < 1e-9 && Math.abs(dist(O, E1) - 14 * k) < 1e-9;
    return wrap(430, 276, [
      circ(O, 14 * k, FNT, 1.6), circ(C2, 10 * k, DIM, 1.8), circ(C1, 4 * k, DIM, 1.8),
      seg(E1, E2, ACC, 2.2), dot(O, DIM, 3.5), dot(C1, DIM, 3.5), dot(C2, DIM, 3.5),
      txt(add(C2, [0, 18]), subT("C", "2"), DIM, 13), txt(add(C1, [0, 18]), subT("C", "1"), DIM, 13),
      txt(add(O, [0, -110]), subT("C", "3"), DIM, 13),
      cap(430, 276, "C1 (radius 4) and C2 (radius 10) touch each other and touch C3 from inside, with all three centers on one line. The blue chord of C3 is a common external tangent of C1 and C2." + MM(ok))
    ]);
  })();

  // 2006 AIME I #1: the quadrilateral with its two right angles.
  PROB["2006-aime-i-1"] = (() => {
    const k = 7.2, Q = (x, y) => [78 + k * x, 222 - k * y];
    const u = [18 / Math.hypot(18, 21), 21 / Math.hypot(18, 21)];
    const B = Q(0, 0), A = Q(0, 18), C = Q(21, 0), D = Q(21 + 14 * u[0], 14 * u[1]);
    const ok = Math.abs((A[0] - C[0]) * (D[0] - C[0]) + (A[1] - C[1]) * (D[1] - C[1])) < 1e-6 && Math.abs(dist(C, D) - 14 * k) < 1e-9;
    return wrap(430, 250, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.5, "5 4"),
      rightAngle(B, A, C, 11), rightAngle(C, A, D, 11),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, -4]), "A"), txt(add(B, [-10, 12]), "B"), txt(add(C, [6, 16]), "C"), txt(add(D, [10, -4]), "D", DIM, 13, "start"),
      txt(add(mid(A, B), [-10, 4]), "18", DIM, 12.5, "end"), txt(add(mid(B, C), [0, 18]), "21", DIM, 12.5), txt(add(mid(C, D), [12, 6]), "14", DIM, 12.5, "start"),
      cap(430, 250, "Quadrilateral ABCD with a right angle at B and the diagonal AC perpendicular to CD." + MM(ok))
    ]);
  })();

  // 2006 AIME II #1: the equilateral hexagon with right angles at A and D.
  PROB["2006-aime-ii-1"] = (() => {
    const k = 108, c = Math.SQRT1_2, Q = (x, y) => [83 + k * (x + c), 130 - k * y];
    const A = Q(-c, 0), B = Q(0, c), C = Q(1, c), D = Q(1 + c, 0), E = Q(1, -c), F = Q(0, -c);
    const H = [A, B, C, D, E, F], sides = H.map((p, i) => dist(p, H[(i + 1) % 6]));
    const ok = sides.every(d => Math.abs(d - k) < 1e-9);
    return wrap(430, 260, [
      poly(H, DIM, 2), rightAngle(A, B, F, 12), rightAngle(D, C, E, 12),
      ...H.map((p, i) => ticksOn(p, H[(i + 1) % 6], 1)),
      ...H.map(p => dot(p, DIM, 3.5)),
      ...[["A", [-12, 4]], ["B", [-4, -9]], ["C", [4, -9]], ["D", [12, 4]], ["E", [4, 18]], ["F", [-4, 18]]].map(([n, o], i) => txt(add(H[i], o), n)),
      cap(430, 260, "Convex hexagon ABCDEF with six equal sides, right angles at A and D, and the other four angles equal." + MM(ok))
    ]);
  })();

  // 2006 AIME II #6: the unit square, the equilateral triangle AEF, and the small square at B.
  PROB["2006-aime-ii-6"] = (() => {
    const k = 230, Q = (x, y) => [100 + k * x, 262 - k * y], x = Math.sqrt(3) - 1, s = (3 - Math.sqrt(3)) / 6;
    const A = Q(0, 0), B = Q(1, 0), C = Q(1, 1), D = Q(0, 1), E = Q(1, 1 - x), F = Q(1 - x, 1);
    const S1 = Q(1 - s, 0), S2 = Q(1 - s, s), S3 = Q(1, s);
    const onAE = Math.abs((S2[0] - A[0]) * (E[1] - A[1]) - (S2[1] - A[1]) * (E[0] - A[0])) < 1e-6;
    const ok = onAE && Math.abs(dist(A, E) - dist(E, F)) < 1e-9 && Math.abs(dist(A, F) - dist(E, F)) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C, D], DIM, 2), poly([A, E, F], ACC, 2, ACCS), poly([B, S1, S2, S3], GLD, 2, GLDS),
      ...[A, B, C, D, E, F, S2].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(E, [12, 4]), "E", DIM, 13, "start"), txt(add(F, [0, -9]), "F"),
      cap(430, 290, "Square ABCD of side 1 with the equilateral triangle AEF (blue), and the smaller square (gold) with vertex B, sides parallel to ABCD, and its opposite vertex on AE." + MM(ok))
    ]);
  })();

  // 2008 AIME II #11: the isosceles triangle and the two circles on the base.
  PROB["2008-aime-ii-11"] = (() => {
    const k = 2.45, Q = (x, y) => [215 + k * x, 262 - k * y], rq = 44 - 6 * Math.sqrt(35);
    const A = Q(0, 96), B = Q(-28, 0), C = Q(28, 0), P = Q(28 - 64 / 3, 16), Qc = Q(-28 + 4 * rq / 3, rq);
    const dl = (X, Y, Z) => Math.abs((Z[0] - Y[0]) * (Y[1] - X[1]) - (Y[0] - X[0]) * (Z[1] - Y[1])) / dist(Y, Z);
    const ok = Math.abs(dist(A, B) - 100 * k) < 1e-9 && Math.abs(dl(P, A, C) - 16 * k) < 1e-6 && Math.abs(dl(Qc, A, B) - rq * k) < 1e-6 &&
      Math.abs(dist(P, Qc) - (16 + rq) * k) < 1e-6;
    return wrap(430, 282, [
      poly([A, B, C], DIM, 2), circ(P, 16 * k, ACC, 1.8, ACCS), circ(Qc, rq * k, GLD, 1.8, GLDS),
      dot(P, ACC, 3), dot(Qc, GLD, 3), ...[A, B, C].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [0, -9]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"),
      txt(add(P, [9, 5]), "P", ACC, 12, "start"), txt(add(Qc, [0, -rq * k - 7]), "Q", GLD, 12),
      txt(add(mid(A, C), [12, 0]), "100", DIM, 12.5, "start"), txt(add(mid(A, B), [-12, 0]), "100", DIM, 12.5, "end"), txt(add(mid(B, C), [0, 16]), "56", DIM, 12.5),
      cap(430, 282, "Triangle ABC with AB = AC = 100 and BC = 56. Circle P (radius 16) touches AC and BC; circle Q touches AB, BC and circle P, and lies inside the triangle." + MM(ok))
    ]);
  })();

  // 2009 AMC 12A #19: a regular pentagon and a regular heptagon of side 2, each between its
  // inscribed and circumscribed circles.
  PROB["2009-amc-12a-19"] = (() => {
    const k = 40, fig = (c, n) => {
      const R = 1 / Math.sin(Math.PI / n), rho = 1 / Math.tan(Math.PI / n);
      const V = [...Array(n)].map((_, i) => onC(c, R * k, -90 + 360 * i / n));
      return { R, rho, V, parts: [`<circle cx="${c[0]}" cy="${c[1]}" r="${(R * k).toFixed(1)}" fill="${ACCS}" stroke="${ACC}" stroke-width="1.6"/>`,
        circ(c, rho * k, ACC, 1.6, "var(--bg-card)"), poly(V, DIM, 2)] };
    };
    const P5 = fig([112, 112], 5), P7 = fig([312, 112], 7);
    const ok = Math.abs(dist(P5.V[0], P5.V[1]) - 2 * k) < 1e-9 && Math.abs(dist(P7.V[0], P7.V[1]) - 2 * k) < 1e-9;
    return wrap(430, 222, [
      ...P5.parts, ...P7.parts,
      txt([112, 216], "pentagon, area A", DIM, 12.5), txt([312, 216], "heptagon, area B", DIM, 12.5),
      cap(430, 222, "A regular pentagon and a regular heptagon, each of side 2, with the region between the inscribed and circumscribed circles shaded." + MM(ok))
    ]);
  })();

  // 2010 AIME I #8: the region, twelve unit squares with lower-left corners on x² + y² = 25.
  PROB["2010-aime-i-8"] = (() => {
    const k = 21, O = [200, 152], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
    const pts = [];
    for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) if (x * x + y * y === 25) pts.push([x, y]);
    const ok = pts.length === 12;
    return wrap(430, 290, [
      seg(Q(-6, 0), Q(7, 0), FNT, 1.2), seg(Q(0, -6), Q(0, 6.6), FNT, 1.2),
      circ(O, 5 * k, FNT, 1.2, "none", "4 4"),
      ...pts.map(([x, y]) => poly([Q(x, y), Q(x + 1, y), Q(x + 1, y + 1), Q(x, y + 1)], ACC, 1.6, ACCS)),
      ...pts.map(([x, y]) => dot(Q(x, y), ACC, 2.8)),
      txt(add(Q(7, 0), [-4, 16]), "x", DIM, 13), txt(add(Q(0, 6.6), [12, 6]), "y", DIM, 13),
      txt(add(Q(5, 0), [4, 16]), "5", DIM, 12), txt(add(Q(0, 5), [-10, 0]), "5", DIM, 12, "end"),
      cap(430, 290, "The region: a point is in it when its floors lie on the circle x² + y² = 25 (dashed), so it is the union of the unit squares whose lower-left corners are the twelve lattice points of that circle." + MM(ok))
    ]);
  })();

  // 2010 AIME II #14: the right triangle with P on the hypotenuse and the two marked angles.
  PROB["2010-aime-ii-14"] = (() => {
    const k = 84, Q = (x, y) => [215 + k * x, 140 - k * y], cx = 5 / (2 * Math.SQRT2), cy = Math.sqrt(4 - cx * cx);
    const A = Q(-2, 0), B = Q(2, 0), C = Q(cx, cy), P = Q(Math.SQRT2, 0);
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V)));
    const ok = Math.abs(ang(A, P, C) - 2 * ang(A, C, P)) < 1e-9 && Math.abs(dist(C, P) - k) < 1e-9 && Math.abs(ang(A, C, B) - Math.PI / 2) < 1e-9;
    return wrap(430, 172, [
      poly([A, B, C], DIM, 2), seg(C, P, ACC, 2), rightAngle(C, A, B, 9),
      angleArc(C, A, P, 34, GLD), angleArc(P, A, C, 22, PUR), angleArc(P, A, C, 27, PUR),
      ...[A, B, C, P].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(P, [0, 18]), "P"),
      txt(add(mid(A, B), [-40, 18]), "4", DIM, 12.5), txt(add(mid(C, P), [12, 6]), "1", ACC, 12.5, "start"),
      cap(430, 172, "Right triangle ABC (right angle at C, AB = 4) and P on AB with CP = 1. The double-arc angle APC is twice the gold angle ACP." + MM(ok))
    ]);
  })();

  // 2011 AIME I #2: the rectangle with BE parallel to DF and EF parallel to AB.
  PROB["2011-aime-i-2"] = (() => {
    const k = 24, Q = (x, y) => [70 + k * x, 262 - k * y], uy = -10 / 17, ux = -Math.sqrt(1 - uy * uy);
    const A = Q(0, 10), B = Q(12, 10), C = Q(12, 0), D = Q(0, 0), E = Q(12 + 9 * ux, 10 + 9 * uy), F = Q(-8 * ux, -8 * uy);
    const ok = Math.abs(E[1] - F[1]) < 1e-9 && Math.abs(dist(B, E) - 9 * k) < 1e-9 && Math.abs(dist(D, F) - 8 * k) < 1e-9;
    return wrap(430, 285, [
      poly([A, B, C, D], DIM, 2), seg(B, E, ACC, 2), seg(D, F, ACC, 2), seg(E, F, GLD, 2.2),
      ...[A, B, C, D, E, F].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, -6]), "A"), txt(add(B, [10, -6]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [-10, 14]), "D"),
      txt(add(E, [-10, 4]), "E", DIM, 13, "end"), txt(add(F, [10, 4]), "F", DIM, 13, "start"),
      txt(add(mid(B, E), [8, -8]), "9", ACC, 12.5), txt(add(mid(D, F), [-8, 10]), "8", ACC, 12.5),
      txt(add(mid(A, B), [0, -9]), "12", DIM, 12.5), txt(add(mid(B, C), [14, 4]), "10", DIM, 12.5, "start"),
      cap(430, 285, "Rectangle ABCD with BE = 9 and DF = 8 parallel, and EF parallel to AB." + MM(ok))
    ]);
  })();

  // 2011 AIME II #2: the square with BE = EF = FD.
  PROB["2011-aime-ii-2"] = (() => {
    const k = 210, Q = (x, y) => [110 + k * x, 250 - k * y];
    const A = Q(0, 0), B = Q(1, 0), C = Q(1, 1), D = Q(0, 1), E = Q(0, 1 / 3), F = Q(1, 2 / 3);
    const ok = Math.abs(dist(B, E) - dist(E, F)) < 1e-9 && Math.abs(dist(E, F) - dist(F, D)) < 1e-9;
    return wrap(430, 280, [
      poly([A, B, C, D], DIM, 2), pline([B, E, F, D], ACC, 2.2),
      ...[A, B, C, D, E, F].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(E, [-10, 4]), "E", DIM, 13, "end"), txt(add(F, [10, 4]), "F", DIM, 13, "start"),
      ...[[B, E, 1], [E, F, -1], [F, D, -1]].map(([P1, P2, sg]) => txt(add(mid(P1, P2), add(mul(perp(norm(sub(P2, P1))), 14 * sg), [0, 4])), "30", ACC, 12.5)),
      cap(430, 280, "Square ABCD with E on AD and F on BC such that the zigzag BE, EF, FD has three equal segments of length 30." + MM(ok))
    ]);
  })();

  // 2012 AIME II #4: the field and the three routes from the northeast corner to D.
  PROB["2012-aime-ii-4"] = (() => {
    const k = 56, L = 6, W = 1.4, c = 4.8, Q = (x, y) => [44 + k * x, 140 - k * y];
    const NE = Q(L, W), NW = Q(0, W), SW = Q(0, 0), SE = Q(L, 0), D = Q(L - c, 0), g = 5;
    const ok = Math.abs((2 * L + W - c) / 8.6 - Math.hypot(W, c) / 5) < 1e-9 && Math.abs((W + c) / 6.2 - Math.hypot(W, c) / 5) < 1e-9;
    return wrap(430, 200, [
      poly([NW, NE, SE, SW], FNT, 1.4, "rgba(127,127,127,0.06)"),
      pline([add(NE, [0, g]), add(NW, [g, g]), add(SW, [g, -g]), add(D, [0, -g])], GLD, 2.2),
      pline([add(NE, [-g, 0]), add(SE, [-g, -g]), add(D, [0, -g])], GRN, 2.2, "6 4"),
      seg(NE, D, ACC, 2.2), dot(NE, DIM, 4), dot(D, DIM, 4),
      txt(add(NE, [0, -9]), "start", DIM, 12), txt(add(D, [0, 17]), "D", DIM, 13),
      txt(add(NW, [70, -8]), "Ana 8.6 m/s", GLD, 12, "start"), txt(add(SE, [-8, 30]), "Bob 6.2 m/s", GRN, 12, "end"),
      txt(add(lerp(D, NE, 0.42), [0, -10]), "Cao 5 m/s", ACC, 12, "end"),
      cap(430, 200, "The field, its longer side running west. Ana (gold) rides west along the edge, Bob (green, dashed) south, and Cao (blue) straight across, all from the northeast corner and all reaching D at the same moment." + MM(ok))
    ]);
  })();

  // 2013 AIME I #7: the box and the triangle joining the centers of three faces at a corner.
  PROB["2013-aime-i-7"] = (() => {
    const h = 36 / 5, { Pj, view } = projector([118, 238], 13, [1, 0], [0.55, -0.35]);
    const V = { a: [0, 0, 0], b: [12, 0, 0], c: [12, 16, 0], d: [0, 16, 0], e: [0, 0, h], f: [12, 0, h], g: [12, 16, h], m: [0, 16, h] };
    const faces = [["a", "b", "c", "d"], ["e", "f", "g", "m"], ["a", "b", "f", "e"], ["d", "c", "g", "m"], ["b", "c", "g", "f"], ["a", "d", "m", "e"]];
    const X = [12, 8, h / 2], Y = [6, 0, h / 2], Z = [6, 8, h];
    const L3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const ok = Math.abs(L3(X, Y) - 10) < 1e-9 && Math.abs(0.5 * L3(X, Y) * 6 - 30) < 1e-9 &&
      Math.abs(Math.sqrt(L3(Z, X) ** 2 - 36) + Math.sqrt(L3(Z, Y) ** 2 - 36) - 10) < 1e-9;
    return wrap(430, 262, [
      ...solidEdges(V, faces, view, Pj),
      poly([X, Y, Z].map(Pj), ACC, 2, ACCS), ...[X, Y, Z].map(q => dot(Pj(q), ACC, 3.5)),
      txt(add(mid(Pj(V.a), Pj(V.b)), [0, 18]), "12", DIM, 12.5), txt(add(mid(Pj(V.b), Pj(V.c)), [14, 8]), "16", DIM, 12.5, "start"),
      txt(add(mid(Pj(V.b), Pj(V.f)), [10, 4]), "height", DIM, 12, "start"),
      cap(430, 262, "The 12 by 16 box. The centers of the three faces that meet at one corner (front, right side and top) form the blue triangle, of area 30." + MM(ok))
    ]);
  })();

  // 2013 AIME II #8: the hexagon with sides 22, 22, 20, 22, 22, 20 in its circle.
  PROB["2013-aime-ii-8"] = (() => {
    const R = 5 + Math.sqrt(267), k = 5.4, O = [215, 132], sides = [22, 22, 20, 22, 22, 20];
    const angs = sides.map(c => 2 * Math.asin(c / (2 * R)));
    let t = -90 - angs[0] * 90 / Math.PI;
    const V = [];
    sides.forEach((c, i) => { V.push(onC(O, R * k, t)); t += angs[i] * 180 / Math.PI; });
    const ok = Math.abs(angs.reduce((a, b) => a + b, 0) - 2 * Math.PI) < 1e-9;
    return wrap(430, 262, [
      circ(O, R * k, FNT, 1.6), poly(V, DIM, 2), ...V.map(q => dot(q, DIM, 3.2)),
      ...sides.map((c, i) => { const M = mid(V[i], V[(i + 1) % 6]); return txt(add(M, mul(norm(sub(M, O)), -16)), String(c), c === 20 ? GLD : DIM, 12.5); }),
      cap(430, 262, "A hexagon inscribed in a circle with sides 22, 22, 20, 22, 22, 20 in order." + MM(ok))
    ]);
  })();

  // 2014 AIME I #15: the 3-4-5 triangle and circle ω through B meeting the sides at E, D, F, G.
  PROB["2014-aime-i-15"] = (() => {
    const k = 56, Q = (x, y) => [128 + k * x, 252 - k * y];
    // x along BC, y along BA; F and G are the points the conditions force (bisector foot, midpoint).
    const f = [12 / 7, 12 / 7], g = [2, 1.5];
    const det = 2 * (f[0] * g[1] - f[1] * g[0]), F2 = f[0] ** 2 + f[1] ** 2, G2 = g[0] ** 2 + g[1] ** 2;
    const o = [(F2 * g[1] - G2 * f[1]) / det, (G2 * f[0] - F2 * g[0]) / det], r = Math.hypot(o[0], o[1]);
    const e = [0, 2 * o[1]], d = [2 * o[0], 0];
    const L = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const ok = Math.abs(L(e, f) - L(d, f)) < 1e-9 && Math.abs(L(d, g) / L(e, g) - 0.75) < 1e-9 &&
      e[1] > 0 && e[1] < 3 && d[0] > 0 && d[0] < 4 && Math.abs(L(o, g) - r) < 1e-9;
    const [A, B, C, D, E, F, G] = [[0, 3], [0, 0], [4, 0], d, e, f, g].map(q => Q(...q));
    return wrap(430, 290, [
      circ(Q(...o), r * k, ACC, 1.8), poly([A, B, C], DIM, 2), rightAngle(B, A, C, 10),
      ...[A, B, C, D, E, F, G].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, -4]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"),
      txt(add(D, [0, 18]), "D"), txt(add(E, [-12, 4]), "E", DIM, 13, "end"),
      txt(add(F, [-6, -10]), "F", DIM, 13, "end"), txt(add(G, [8, -8]), "G", DIM, 13, "start"),
      txt(add(Q(...o), [-r * k * 0.25, r * k * 0.3]), "ω", ACC, 14),
      txt(add(mid(A, B), [-26, 0]), "3", DIM, 12.5), txt(add(mid(B, C), [40, 18]), "4", DIM, 12.5), txt(add(lerp(A, C, 0.25), [12, 6]), "5", DIM, 12.5),
      cap(430, 290, "Triangle ABC with AB = 3, BC = 4, CA = 5, and circle ω through B meeting AB again at E, BC at D and AC at F and G, with EF = DF and DG : EG = 3 : 4." + MM(ok))
    ]);
  })();

  // 2014 AIME II #8: circle C with diameter AB, circle D tangent inside at A, circle E on AB.
  PROB["2014-aime-ii-8"] = (() => {
    const k = 62, O = [215, 142], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
    // r is the radius the conditions force; it is drawn, not labelled.
    const r = (4 * Math.sqrt(15) - 14) / 3, x = (3 + Math.sqrt(15)) * r - 2, cd = [3 * r - 2, 0], ce = [x, r];
    const L = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const ok = Math.abs(L(ce, [0, 0]) - (2 - r)) < 1e-9 && Math.abs(L(ce, cd) - 4 * r) < 1e-9;
    const A = Q(-2, 0), B = Q(2, 0);
    return wrap(430, 300, [
      circ(O, 2 * k, DIM, 2), circ(Q(...cd), 3 * r * k, ACC, 1.8), circ(Q(...ce), r * k, GLD, 1.8),
      seg(A, B, DIM, 1.6), seg(O, Q(Math.cos(2.3) * 2, Math.sin(2.3) * 2), FNT, 1.3, "4 3"),
      ...[A, B, O].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(B, [10, 4]), "B", DIM, 13, "start"),
      txt(add(mid(O, Q(Math.cos(2.3) * 2, Math.sin(2.3) * 2)), [8, 10]), "2", DIM, 12.5),
      txt(Q(1.6, 1.6), "C", DIM, 14), txt(Q(...cd), "D", ACC, 14), txt(add(Q(...ce), [0, 5]), "E", GLD, 13),
      cap(430, 300, "Circle C of radius 2 with diameter AB. Circle D (blue) touches C inside at A; circle E (gold) touches C inside, D outside, and AB. The radius of D is three times that of E." + MM(ok))
    ]);
  })();

  // 2015 AIME II #4: the isosceles trapezoid, drawn to scale with common logarithms.
  PROB["2015-aime-ii-4"] = (() => {
    const lg = Math.log10, k = 150, b1 = lg(3), b2 = lg(192), h = lg(16), X0 = 44, Y0 = 228;
    const A = [X0, Y0], B = [X0 + k * b2, Y0], C = [X0 + k * (b2 + b1) / 2, Y0 - k * h], D = [X0 + k * (b2 - b1) / 2, Y0 - k * h];
    const ok = Math.abs(dist(A, D) - dist(B, C)) < 1e-9 && Math.abs(dist(C, D) - k * b1) < 1e-9 && Math.abs(dist(A, B) - k * b2) < 1e-9;
    const Hf = [D[0], Y0];
    return wrap(430, 290, [
      poly([A, B, C, D], DIM, 2), seg(D, Hf, ACC, 1.6, "5 4"), rightAngle(Hf, D, B, 9),
      txt(add(mid(C, D), [0, -10]), "log 3", DIM, 12.5), txt(add(mid(A, B), [0, 20]), "log 192", DIM, 12.5),
      txt(add(mid(D, Hf), [8, 4]), "log 16", ACC, 12.5, "start"),
      cap(430, 290, "The isosceles trapezoid with bases log 3 and log 192 and altitude log 16 (dashed), drawn to scale." + MM(ok))
    ]);
  })();

  // 2016 AIME I #4: the hexagonal prism and the pyramid on A and its three neighbours.
  PROB["2016-aime-i-4"] = (() => {
    const h = 6 * Math.sqrt(3), { Pj, view } = projector([215, 180], 8.6, [1, 0], [0.4, -0.72]);
    const V = {};
    for (let i = 0; i < 6; i++) {
      const t = Math.PI / 3 * i - Math.PI / 2;
      V["b" + i] = [12 * Math.cos(t), 12 * Math.sin(t), 0]; V["t" + i] = [12 * Math.cos(t), 12 * Math.sin(t), h];
    }
    const faces = [[0, 1, 2, 3, 4, 5].map(i => "b" + i), [0, 1, 2, 3, 4, 5].map(i => "t" + i),
      ...[0, 1, 2, 3, 4, 5].map(i => ["b" + i, "b" + (i + 1) % 6, "t" + (i + 1) % 6, "t" + i])];
    const A = V.b0, Bv = V.b1, Fv = V.b5, At = V.t0;
    const L3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const ok = Math.abs(L3(A, Bv) - 12) < 1e-9 && Math.abs(L3(A, Fv) - 12) < 1e-9 && Math.abs(L3(A, At) - h) < 1e-9;
    const [a, b, f, t] = [A, Bv, Fv, At].map(Pj);
    return wrap(430, 300, [
      poly([b, f, t], "none", 0, ACCS),
      ...solidEdges(V, faces, view, Pj, FNT, 1.6),
      seg(a, b, ACC, 2), seg(a, f, ACC, 2), seg(a, t, ACC, 2), seg(b, f, ACC, 2), seg(b, t, ACC, 2), seg(f, t, ACC, 2),
      ...[a, b, f, t].map(q => dot(q, ACC, 3.5)),
      txt(add(a, [0, 18]), "A", ACC), txt(add(mid(a, b), [6, 16]), "12", DIM, 12.5), txt(add(mid(a, t), [-8, 4]), "h", DIM, 13, "end"),
      cap(430, 300, "The right prism on a regular hexagon of side 12, height h. The pyramid (blue) has apex A and its three neighbors; the shaded face is the one not containing A." + MM(ok))
    ]);
  })();

  // 2017 AIME I #4: the pyramid on the 20-20-24 base with three lateral edges of 25.
  PROB["2017-aime-i-4"] = (() => {
    const H = 25 * Math.sqrt(3) / 2, { Pj, view } = projector([215, 238], 7.4, [1, 0], [0.45, -0.42]);
    const V = { B: [-12, 0, 0], C: [12, 0, 0], A: [0, 16, 0], P: [0, 3.5, H] };
    const faces = [["A", "B", "C"], ["P", "B", "C"], ["P", "C", "A"], ["P", "A", "B"]];
    const L3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const ok = ["A", "B", "C"].every(n => Math.abs(L3(V[n], V.P) - 25) < 1e-9) && Math.abs(L3(V.A, V.B) - 20) < 1e-9 && Math.abs(L3(V.A, V.C) - 20) < 1e-9;
    const [b, c, a, pp] = ["B", "C", "A", "P"].map(n => Pj(V[n]));
    return wrap(430, 290, [
      ...solidEdges(V, faces, view, Pj), ...[a, b, c, pp].map(q => dot(q, DIM, 3.5)),
      txt(add(mid(b, c), [0, 18]), "24", DIM, 12.5), txt(add(mid(b, a), [-14, -2]), "20", DIM, 12.5, "end"), txt(add(mid(c, a), [14, 2]), "20", DIM, 12.5, "start"),
      txt(add(mid(pp, b), [-12, 0]), "25", ACC, 12.5, "end"), txt(add(mid(pp, c), [12, 0]), "25", ACC, 12.5, "start"), txt(add(lerp(pp, a, 0.4), [10, 0]), "25", ACC, 12.5, "start"),
      cap(430, 290, "The pyramid: a base triangle with sides 20, 20 and 24, and three edges of length 25 up to the fourth vertex." + MM(ok))
    ]);
  })();

  // 2017 AIME II #15: the tetrahedron with opposite edges 28, 44 and 52 equal in pairs.
  PROB["2017-aime-ii-15"] = (() => {
    // Built from its box (x = √1928, z = √776, depth y = √8) so the six edges come out exactly.
    const p = Math.sqrt(1928), q = Math.sqrt(776), r = Math.sqrt(8), { Pj, view } = projector([95, 230], 5.3, [1, 0], [0.9, -0.9]);
    const V = { A: [0, 0, 0], B: [p, 0, q], C: [p, r, 0], D: [0, r, q] };
    const faces = [["A", "B", "C"], ["A", "B", "D"], ["A", "C", "D"], ["B", "C", "D"]];
    const L3 = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1], u[2] - w[2]);
    const want = { AD: 28, BC: 28, AC: 44, BD: 44, AB: 52, CD: 52 };
    const ok = Object.entries(want).every(([e, l]) => Math.abs(L3(V[e[0]], V[e[1]]) - l) < 1e-9);
    const P = n => Pj(V[n]);
    const lab = (e, d, anc = "middle") => txt(add(mid(P(e[0]), P(e[1])), d), String(want[e]), want[e] === 28 ? ACC : want[e] === 44 ? GLD : PUR, 12.5, anc);
    return wrap(430, 280, [
      ...solidEdges(V, faces, view, Pj), ...["A", "B", "C", "D"].map(n => dot(P(n), DIM, 3.5)),
      txt(add(P("A"), [-10, 14]), "A"), txt(add(P("B"), [10, -6]), "B"), txt(add(P("C"), [12, 10]), "C"), txt(add(P("D"), [-10, -8]), "D"),
      lab("AD", [-14, 0], "end"), lab("BC", [14, 4], "start"), lab("AC", [0, 16]), lab("BD", [0, -10]), lab("AB", [-18, -16]), lab("CD", [18, 14]),
      cap(430, 280, "Tetrahedron ABCD with AD = BC = 28, AC = BD = 44 and AB = CD = 52; each opposite pair has one color." + MM(ok))
    ]);
  })();

  // 2019 AIME II #1: the congruent triangles ABC and BAD on the same side of AB.
  PROB["2019-aime-ii-1"] = (() => {
    const k = 15.5, Q = (x, y) => [128 + k * x, 222 - k * y];
    const A = Q(0, 0), B = Q(9, 0), C = Q(15, 8), D = Q(-6, 8);
    const L = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1]) / k;
    const ok = Math.abs(L(B, C) - 10) < 1e-9 && Math.abs(L(C, A) - 17) < 1e-9 && Math.abs(L(A, D) - 10) < 1e-9 && Math.abs(L(D, B) - 17) < 1e-9;
    const X = lineInt(A, C, B, D);
    return wrap(430, 280, [
      poly([A, B, X], "none", 0, ACCS), poly([A, B, C], ACC, 2), poly([B, A, D], GLD, 2),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-4, 18]), "A"), txt(add(B, [4, 18]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(mid(A, B), [0, 18]), "9", DIM, 12.5), txt(add(mid(B, C), [14, 6]), "10", ACC, 12.5, "start"), txt(add(mid(A, D), [-14, 6]), "10", GLD, 12.5, "end"),
      txt(add(lerp(A, C, 0.72), [6, -10]), "17", ACC, 12.5), txt(add(lerp(B, D, 0.72), [-6, -10]), "17", GLD, 12.5),
      cap(430, 280, "Congruent triangles ABC (blue) and BAD (gold) on the same side of AB; their common region is shaded." + MM(ok))
    ]);
  })();

  // 2020 AIME I #6: the vertical cut through the centers of both holes.
  PROB["2020-aime-i-6"] = (() => {
    const r = Math.sqrt(160 / 13), h1 = Math.sqrt(r * r - 1), h2 = Math.sqrt(r * r - 4), k = 23, Q = (x, y) => [118 + k * x, 222 - k * y];
    const ok = Math.abs(Math.hypot(7, h1 - h2) - 2 * r) < 1e-9;
    const O1 = Q(0, h1), O2 = Q(7, h2);
    return wrap(430, 290, [
      seg(Q(-4.6, 0), Q(-1, 0), DIM, 3), seg(Q(1, 0), Q(5, 0), DIM, 3), seg(Q(9, 0), Q(11.6, 0), DIM, 3),
      circ(O1, r * k, ACC, 1.8), circ(O2, r * k, ACC, 1.8),
      seg(Q(0, -0.55), Q(-1, -0.55), FNT, 1.2), seg(Q(7, -0.55), Q(9, -0.55), FNT, 1.2), seg(Q(0, -1.5), Q(7, -1.5), FNT, 1.2, "4 3"),
      ...[Q(-1, 0), Q(1, 0), Q(5, 0), Q(9, 0)].map(q => dot(q, DIM, 2.8)), dot(O1, ACC, 3), dot(O2, ACC, 3),
      txt(add(Q(-0.5, -0.55), [0, 15]), "1", DIM, 12), txt(add(Q(8, -0.55), [0, 15]), "2", DIM, 12), txt(add(Q(3.5, -1.5), [0, 15]), "7", DIM, 12),
      cap(430, 290, "The cut through both hole centers: holes of radius 1 and 2 with centers 7 apart, and two equal spheres resting in them, tangent to each other." + MM(ok))
    ]);
  })();

  // 2021 AIME I #9: the isosceles trapezoid and the three distances from A.
  PROB["2021-aime-i-9"] = (() => {
    const s2 = Math.SQRT2, a = 4.5 * s2, c = 20.25 * s2, k = 9.6, Q = (x, y) => [70 + k * x, 238 - k * y];
    const A = Q(a, 18), B = Q(c - a, 18), C = Q(c, 0), D = Q(0, 0);
    const fBC = foot(A, B, C), fBD = foot(A, B, D), fCD = Q(a, 0);
    const ok = Math.abs(dist(A, fBC) / k - 15) < 1e-9 && Math.abs(dist(A, fBD) / k - 10) < 1e-9 && Math.abs(dist(A, fCD) / k - 18) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C, D], DIM, 2), seg(B, D, FNT, 1.5), seg(B, fBC, FNT, 1.2, "3 3"),
      seg(A, fCD, ACC, 1.6, "5 4"), seg(A, fBC, GLD, 1.6, "5 4"), seg(A, fBD, PUR, 1.6, "5 4"),
      rightAngle(fCD, A, C, 8), rightAngle(fBC, A, C, 8), rightAngle(fBD, A, D, 8),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-8, -8]), "A", DIM, 13, "end"), txt(add(B, [6, -8]), "B", DIM, 13, "start"), txt(add(C, [10, 14]), "C"), txt(add(D, [-10, 14]), "D"),
      txt(add(mid(A, fCD), [-8, 18]), "18", ACC, 12.5, "end"), txt(add(mid(A, fBC), [0, -10]), "15", GLD, 12.5), txt(add(mid(A, fBD), [10, 14]), "10", PUR, 12.5, "start"),
      cap(430, 290, "Isosceles trapezoid ABCD with AD = BC and AB shorter than CD. The distances from A to lines CD, BC (extended) and BD are 18, 15 and 10." + MM(ok))
    ]);
  })();

  // 2021 AIME II #10: the view along line ℓ, where the two planes look like lines from one point.
  PROB["2021-aime-ii-10"] = (() => {
    const s = 23 / Math.sqrt(1105), half = Math.asin(s), k = 2.55, L = [44, 140];
    const P2 = (d, t) => [L[0] + k * d * Math.cos(t), L[1] - k * d * Math.sin(t)];
    const big = P2(36 / s, 0), small = P2(13 / s, 0);
    const ok = Math.abs(Math.hypot(72 / 2, (36 - 13) / s) - 49) < 1e-9;
    return wrap(430, 300, [
      seg(L, P2(64, half), DIM, 2), seg(L, P2(64, -half), DIM, 2),
      circ(big, 36 * k, ACC, 1.8), circ(small, 13 * k, GLD, 1.8), dot(L, DIM, 4), dot(small, GLD, 2.6), dot(big, ACC, 2.6),
      txt(add(L, [-10, 4]), "ℓ", DIM, 14, "end"), txt(add(P2(64, half), [8, -4]), "P", DIM, 13, "start"), txt(add(P2(64, -half), [8, 12]), "Q", DIM, 13, "start"),
      txt(add(big, [0, 18]), "36", ACC, 12), txt(add(small, [0, 4]), "13", GLD, 12),
      cap(430, 300, "Looking along line ℓ, the planes P and Q are two lines from ℓ. Every sphere touches both; the two spheres of radius 36 sit one behind the other, and the sphere of radius 13 touches both of them." + MM(ok))
    ]);
  })();

  // 2022 AIME I #10: the three tangent spheres cut by one plane in congruent circles.
  PROB["2022-aime-i-10"] = (() => {
    const { Pj } = projector([92, 228], 4.3, [1, 0], [0.42, -0.3]);
    const b = Math.sqrt(560), cx = 356 / (2 * b), cy = Math.sqrt(756 - cx * cx), rr = Math.sqrt(105);
    const A3 = [0, 0, 0], B3 = [b, 0, 0], C3 = [cx, cy, 0], O = [[0, 0, 4], [b, 0, 8], [cx, cy, 16]], R = [11, 13, 19];
    const L3 = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1], u[2] - w[2]);
    const ok = Math.abs(L3(O[0], O[1]) - 24) < 1e-9 && Math.abs(L3(O[0], O[2]) - 30) < 1e-9 && Math.abs(L3(O[1], O[2]) - 32) < 1e-9 &&
      R.every((x, i) => Math.abs(x * x - O[i][2] ** 2 - 105) < 1e-9);
    const ring = c => Array.from({ length: 73 }, (_, i) => Pj([c[0] + rr * Math.cos(i * Math.PI / 36), c[1] + rr * Math.sin(i * Math.PI / 36), 0]));
    const [a, bb, c] = [A3, B3, C3].map(Pj);
    return wrap(430, 330, [
      poly([[-22, -18, 0], [48, -18, 0], [48, 44, 0], [-22, 44, 0]].map(Pj), FNT, 1.2, GLDS),
      ...O.map((o, i) => pline(sphereOutline(Pj, o, R[i]), i === 2 ? PUR : i === 1 ? GLD : ACC, 1.6)),
      ...[A3, B3, C3].map(q => pline(ring(q), DIM, 1.6)),
      ...[a, bb, c].map(q => dot(q, DIM, 3.2)),
      txt(add(a, [-10, 14]), "A"), txt(add(bb, [10, 14]), "B"), txt(add(c, [12, 12]), "C"),
      txt(add(Pj(O[0]), [-30, -26]), "11", ACC, 12), txt(add(Pj(O[1]), [36, -20]), "13", GLD, 12), txt(add(Pj(O[2]), [0, -60]), "19", PUR, 12),
      cap(430, 330, "Spheres of radii 11, 13 and 19, each touching the other two, cut by one plane in three congruent circles centered at A, B and C." + MM(ok))
    ]);
  })();

  // 2022 AIME II #3: the right square pyramid and the sphere through its five vertices.
  PROB["2022-aime-ii-3"] = (() => {
    const h = 4.5, R = 17 / 4, z0 = 0.25, { Pj, view } = projector([215, 186], 26, [1, 0], [0.42, -0.34]);
    const V = { a: [-3, -3, 0], b: [3, -3, 0], c: [3, 3, 0], d: [-3, 3, 0], p: [0, 0, h] };
    const faces = [["a", "b", "c", "d"], ["p", "a", "b"], ["p", "b", "c"], ["p", "c", "d"], ["p", "d", "a"]];
    const L3 = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1], u[2] - w[2]);
    const ok = Math.abs(36 * h / 3 - 54) < 1e-9 && Object.values(V).every(q => Math.abs(L3(q, [0, 0, z0]) - R) < 1e-9);
    return wrap(430, 300, [
      pline(sphereOutline(Pj, [0, 0, z0], R), ACC, 1.6),
      ...solidEdges(V, faces, view, Pj), ...Object.values(V).map(q => dot(Pj(q), DIM, 3.2)),
      txt(add(mid(Pj(V.a), Pj(V.b)), [0, 18]), "6", DIM, 12.5),
      cap(430, 300, "The right square pyramid with base side 6 and volume 54, and the sphere through all five of its vertices." + MM(ok))
    ]);
  })();

  // 2023 AMC 10A #17: the 30 by 28 rectangle with P on BC and Q on CD.
  PROB["2023-amc-10a-17"] = (() => {
    const k = 7.2, Q0 = (x, y) => [108 + k * x, 240 - k * y];
    const A = Q0(0, 0), B = Q0(30, 0), C = Q0(30, 28), D = Q0(0, 28), P = Q0(30, 16), Q = Q0(21, 28);
    const L = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1]) / k, isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    const ok = [[A, B], [B, P], [A, P], [P, C], [C, Q], [P, Q], [Q, D], [D, A], [A, Q]].every(([u, w]) => isInt(L(u, w)));
    return wrap(430, 280, [
      poly([A, B, C, D], DIM, 2), poly([A, P, Q], ACC, 2, ACCS),
      ...[A, B, C, D, P, Q].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(P, [10, 4]), "P", ACC, 13, "start"), txt(add(Q, [0, -10]), "Q", ACC, 13),
      txt(add(mid(A, B), [0, 18]), "30", DIM, 12.5), txt(add(mid(D, A), [-12, 4]), "28", DIM, 12.5, "end"),
      cap(430, 280, "Rectangle ABCD with AB = 30 and BC = 28, P on BC and Q on CD, with every side of triangles ABP, PCQ and QDA a whole number; triangle APQ is shaded." + MM(ok))
    ]);
  })();

  // 2024 AIME I #14: the tetrahedron with opposite edges √41, √80, √89 equal in pairs.
  PROB["2024-aime-i-14"] = (() => {
    // Built from its 4 × 5 × 8 box so that the six edges come out exactly (x = 4 deep, y = 5 across, z = 8 up).
    const { Pj, view } = projector([150, 248], 23, [0.55, -0.3], [1, 0]);
    const V = { A: [0, 0, 0], B: [4, 5, 0], C: [4, 0, 8], D: [0, 5, 8] };
    const faces = [["A", "B", "C"], ["A", "B", "D"], ["A", "C", "D"], ["B", "C", "D"]];
    const L3 = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1], u[2] - w[2]);
    const want = { AB: 41, CD: 41, AC: 80, BD: 80, BC: 89, AD: 89 };
    const ok = Object.entries(want).every(([e, l]) => Math.abs(L3(V[e[0]], V[e[1]]) ** 2 - l) < 1e-9);
    const P = n => Pj(V[n]);
    const lab = (e, d, anc = "middle") => txt(add(mid(P(e[0]), P(e[1])), d), "√" + want[e], want[e] === 41 ? ACC : want[e] === 80 ? GLD : PUR, 12.5, anc);
    return wrap(430, 290, [
      ...solidEdges(V, faces, view, Pj), ...["A", "B", "C", "D"].map(n => dot(P(n), DIM, 3.5)),
      txt(add(P("A"), [-10, 14]), "A"), txt(add(P("B"), [12, 12]), "B"), txt(add(P("C"), [-10, -8]), "C"), txt(add(P("D"), [12, -6]), "D"),
      lab("AB", [0, 18]), lab("CD", [0, -10]), lab("AC", [-16, 0], "end"), lab("BD", [16, 4], "start"), lab("AD", [-22, -18]), lab("BC", [-3, 27]),
      cap(430, 290, "Tetrahedron ABCD with AB = CD = √41, AC = BD = √80 and BC = AD = √89; each opposite pair has one color." + MM(ok))
    ]);
  })();

  // 2024 AMC 12B #23: the right pyramid on a regular octagon of side 1, with AV perpendicular to DV.
  PROB["2024-amc-12b-23"] = (() => {
    const R = 1 / (2 * Math.sin(Math.PI / 8)), h = Math.sqrt((1 + Math.SQRT2) / 2), { Pj, view } = projector([215, 200], 92, [1, 0], [0.45, -0.42]);
    const names = "ABCDEFGH".split(""), V = { V: [0, 0, h] };
    names.forEach((n, i) => { const t = -Math.PI / 2 - Math.PI / 8 - Math.PI / 4 * i; V[n] = [R * Math.cos(t), R * Math.sin(t), 0]; });
    const faces = [names, ...names.map((n, i) => ["V", n, names[(i + 1) % 8]])];
    const sub3 = (u, w) => [u[0] - w[0], u[1] - w[1], u[2] - w[2]], dot3 = (u, w) => u[0] * w[0] + u[1] * w[1] + u[2] * w[2];
    const ok = Math.abs(dot3(sub3(V.A, V.V), sub3(V.D, V.V))) < 1e-9 && Math.abs(Math.hypot(...sub3(V.A, V.B)) - 1) < 1e-9;
    const P = n => Pj(V[n]);
    return wrap(430, 290, [
      ...solidEdges(V, faces, view, Pj, FNT, 1.5),
      seg(P("V"), P("A"), ACC, 2), seg(P("V"), P("D"), ACC, 2), seg(P("A"), P("D"), ACC, 1.4, "5 4"),
      ...[...names, "V"].map(n => dot(P(n), n === "V" || n === "A" || n === "D" ? ACC : DIM, 3.2)),
      ...names.map(n => txt(add(P(n), mul(norm(sub(P(n), Pj([0, 0, 0]))), 15)), n, DIM, 12.5)),
      txt(add(P("V"), [0, -10]), "V", ACC), txt(add(mid(P("E"), P("F")), mul(norm(sub(mid(P("E"), P("F")), Pj([0, 0, 0]))), 14)), "1", DIM, 12),
      cap(430, 290, "The right pyramid on regular octagon ABCDEFGH of side 1, with apex V above its center and AV perpendicular to DV (blue)." + MM(ok))
    ]);
  })();

  // 2025 AIME I #6: the isosceles trapezoid around a circle of radius 3.
  PROB["2025-aime-i-6"] = (() => {
    const k = 12.4, Q = (x, y) => [215 + k * x, 222 - k * y], d = 6 * Math.sqrt(3);
    const r1 = 12 - d, s1 = 12 + d;  // the two bases, r + s = 24 and r - s = ±12√3
    const A = Q(-s1 / 2, 0), B = Q(s1 / 2, 0), C = Q(r1 / 2, 6), D = Q(-r1 / 2, 6), O = Q(0, 3);
    const distL = (p, u, w) => Math.abs((w[0] - u[0]) * (u[1] - p[1]) - (u[0] - p[0]) * (w[1] - u[1])) / Math.hypot(w[0] - u[0], w[1] - u[1]) / k;
    const ok = Math.abs(distL(O, B, C) - 3) < 1e-9 && Math.abs((r1 + s1) / 2 * 6 - 72) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), circ(O, 3 * k, ACC, 1.8), seg(O, Q(0, 0), ACC, 1.4, "4 3"), dot(O, ACC, 3),
      txt(add(mid(O, Q(0, 0)), [8, 4]), "3", ACC, 12.5, "start"),
      txt(add(mid(A, B), [0, 18]), "s", DIM, 13), txt(add(mid(C, D), [0, -10]), "r", DIM, 13),
      cap(430, 270, "An isosceles trapezoid of area 72 with parallel sides r and s, around a circle of radius 3 that touches all four sides." + MM(ok))
    ]);
  })();

  // 2025 AMC 10A #23 and AMC 12A #16 (the same problem): the bisector of B and the altitude to AB.
  PROB["2025-amc-10a-23"] = PROB["2025-amc-12a-16"] = (() => {
    const k = 4.4, Q = (x, y) => [40 + k * x, 232 - k * y], cx = 35 / 2, cy = Math.sqrt(45 * 45 - cx * cx);
    const B = Q(0, 0), A = Q(80, 0), C = Q(cx, cy), D = Q(cx, 0);
    const W = add(B, mul(norm(add(norm(sub(A, B)), norm(sub(C, B)))), 300)), P = lineInt(B, W, C, D);
    const ok = Math.abs(dist(A, C) / k - 75) < 1e-9 && Math.abs(dist(B, C) / k - 45) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(C, D, ACC, 1.8), seg(B, lineInt(B, W, A, C), GLD, 1.8), rightAngle(D, C, A, 8),
      angleArc(B, A, P, 30, GLD), angleArc(B, P, C, 36, GLD),
      ...[A, B, C, D, P].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [10, 14]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(P, [10, -4]), "P", DIM, 13, "start"),
      txt(add(mid(A, B), [0, 18]), "80", DIM, 12.5), txt(add(mid(B, C), [-12, 0]), "45", DIM, 12.5, "end"), txt(add(mid(A, C), [12, -6]), "75", DIM, 12.5, "start"),
      cap(430, 270, "Triangle ABC with AB = 80, BC = 45 and CA = 75. The bisector of angle B (gold) meets the altitude from C to AB (blue) at P." + MM(ok))
    ]);
  })();

  // 2026 AIME II #3: the nonconvex pentagon with right angles at A and E and 45° angles at B and D.
  PROB["2026-aime-ii-3"] = (() => {
    const b = 29, k = 8.6, Q = (x, y) => [80 + k * x, 222 - k * y];  // AB = 29 is one allowed length
    const A = Q(0, 0), B = Q(b, 0), C = Q(b - 14, 14), D = Q(b - 8, 20), E = Q(0, 20);
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) * 180 / Math.PI;
    const ok = Math.abs(ang(A, B, C) - 45) < 1e-9 && Math.abs(ang(E, D, C) - 45) < 1e-9 && Math.abs(dist(B, C) / k - 14 * Math.SQRT2) < 1e-9 && dist(D, E) < dist(A, B);
    return wrap(430, 270, [
      poly([A, B, C, D, E], DIM, 2), rightAngle(A, B, E, 10), rightAngle(E, A, D, 10),
      angleArc(B, A, C, 30, GLD), angleArc(D, E, C, 30, GLD),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [-12, 4]), "C", DIM, 13, "end"), txt(add(D, [10, -6]), "D"), txt(add(E, [-10, -6]), "E"),
      txt(add(mid(A, E), [-12, 4]), "20", DIM, 12.5, "end"), txt(add(mid(B, C), [14, -4]), "14√2", DIM, 12.5, "start"),
      txt(add(B, [-40, -10]), "45°", GLD, 11.5), txt(add(D, [-38, 22]), "45°", GLD, 11.5),
      cap(430, 270, "The pentagon ABCDE: right angles at A and E, 45° angles at B and D, AE = 20 and BC = 14√2, with the reflex angle at C. Drawn with AB = 29." + MM(ok))
    ]);
  })();

  // 1994 AIME #15: the 30-60-90 triangle, a fold point P and the three creases.
  PROB["1994-aime-15"] = (() => {
    const k = 3.9, Q = (x, y) => [70 + k * x, 232 - k * y];
    const B = Q(0, 0), C = Q(36 * Math.sqrt(3), 0), A = Q(0, 36), P = Q(16, 12);
    const tri = [A, B, C], inDisk = (X, Y, Z) => dist(Z, mid(X, Y)) < dist(X, Y) / 2;
    const ok = Math.abs(dist(A, C) / k - 72) < 1e-9 && inDisk(A, B, P) && inDisk(B, C, P);
    const crease = V => {
      const M = mid(V, P), u = perp(norm(sub(V, P))), hits = [];
      tri.forEach((X, i) => { const Y = tri[(i + 1) % 3], H = lineInt(M, add(M, u), X, Y);
        if (H && Math.abs(dist(X, H) + dist(H, Y) - dist(X, Y)) < 1e-6) hits.push(H); });
      return seg(hits[0], hits[1], ACC, 1.8);
    };
    return wrap(430, 270, [
      poly(tri, DIM, 2), rightAngle(B, A, C, 10), ...[A, B, C].map(crease),
      ...[A, B, C].map(V => seg(V, P, FNT, 1.2, "3 3")),
      ...[A, B, C].map(q => dot(q, DIM, 3.5)), dot(P, GLD, 4),
      txt(add(A, [-10, -4]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(P, [10, 14]), "P", GLD, 13, "start"),
      txt(add(mid(A, B), [-12, 4]), "36", DIM, 12.5, "end"), txt(add(mid(A, C), [14, -8]), "72", DIM, 12.5, "start"),
      cap(430, 270, "Triangle ABC with AB = 36, AC = 72 and a right angle at B. Folding A, B and C onto P makes the three creases (blue); here they do not meet, so P is a fold point." + MM(ok))
    ]);
  })();

  // 1995 AIME #12: the square pyramid with equal lateral edges and a 45° angle AOB.
  PROB["1995-aime-12"] = (() => {
    const L = 1 / Math.sin(Math.PI / 8), h = Math.sqrt(L * L - 2), { Pj, view } = projector([215, 228], 52, [1, 0], [0.45, -0.36]);
    const V = { A: [-1, -1, 0], B: [1, -1, 0], C: [1, 1, 0], D: [-1, 1, 0], O: [0, 0, h] };
    const faces = [["A", "B", "C", "D"], ["O", "A", "B"], ["O", "B", "C"], ["O", "C", "D"], ["O", "D", "A"]];
    const s3 = (u, w) => [u[0] - w[0], u[1] - w[1], u[2] - w[2]], d3 = (u, w) => u[0] * w[0] + u[1] * w[1] + u[2] * w[2];
    const u = s3(V.A, V.O), w = s3(V.B, V.O), ok = Math.abs(Math.acos(d3(u, w) / Math.sqrt(d3(u, u) * d3(w, w))) - Math.PI / 4) < 1e-9;
    const P = n => Pj(V[n]);
    return wrap(430, 280, [
      poly(["O", "A", "B"].map(P), "none", 0, ACCS), poly(["O", "B", "C"].map(P), "none", 0, GLDS),
      ...solidEdges(V, faces, view, Pj), ...["A", "B", "C", "D", "O"].map(n => dot(P(n), DIM, 3.4)),
      angleArc(P("O"), P("A"), P("B"), 34, GLD),
      txt(add(P("A"), [-10, 14]), "A"), txt(add(P("B"), [10, 14]), "B"), txt(add(P("C"), [12, 2]), "C", DIM, 13, "start"), txt(add(P("D"), [-10, -6]), "D"), txt(add(P("O"), [0, -10]), "O"),
      txt(add(P("O"), [-4, 52]), "45°", GLD, 11.5),
      cap(430, 280, "Pyramid OABCD on square ABCD with OA = OB = OC = OD and angle AOB = 45°; θ is the dihedral angle between the shaded faces OAB and OBC." + MM(ok))
    ]);
  })();

  // 2004 AIME II #1: the chord perpendicular to a radius at its midpoint.
  PROB["2004-aime-ii-1"] = (() => {
    const r = 108, O = [215, 128], R0 = onC(O, r, 0), Mq = mid(O, R0), [X, Y] = [onC(O, r, -60), onC(O, r, 60)];
    const ok = Math.abs(dist(mid(X, Y), Mq)) < 1e-9 && Math.abs((X[0] - Y[0])) < 1e-9;
    return wrap(430, 270, [
      circ(O, r, DIM, 2), seg(O, R0, FNT, 1.5), seg(X, Y, ACC, 2.2), rightAngle(Mq, R0, Y, 8),
      ticksOn(O, Mq, 1), ticksOn(Mq, R0, 1), dot(O, DIM, 3.4), dot(Mq, DIM, 3), dot(R0, DIM, 3),
      cap(430, 270, "A chord (blue) perpendicular to a radius at the midpoint of the radius, cutting the circle into two regions." + MM(ok))
    ]);
  })();

  // 2005 AIME I #11: a semicircle inside the square of side 8 (one of many, not the largest).
  PROB["2005-aime-i-11"] = (() => {
    const k = 26, Q = (x, y) => [111 + k * x, 238 - k * y], c = [4.1, 3.3], rr = 2.9, t = 20 * Math.PI / 180;
    const arc = Array.from({ length: 49 }, (_, i) => { const a = t + Math.PI * i / 48; return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)]; });
    const ok = arc.every(([x, y]) => x > 0 && x < 8 && y > 0 && y < 8);
    const e1 = [c[0] + rr * Math.cos(t), c[1] + rr * Math.sin(t)], e2 = [c[0] - rr * Math.cos(t), c[1] - rr * Math.sin(t)];
    return wrap(430, 270, [
      poly([Q(0, 0), Q(8, 0), Q(8, 8), Q(0, 8)], DIM, 2), pline(arc.map(p => Q(...p)), ACC, 2), seg(Q(...e1), Q(...e2), ACC, 2),
      txt(add(Q(4, 0), [0, 18]), "8", DIM, 12.5), txt(add(Q(...mid(e1, e2)), [8, 18]), "d", ACC, 13),
      cap(430, 270, "A semicircle with diameter d inside a square of side 8. The question asks how large d can be." + MM(ok))
    ]);
  })();

  // 2007 AIME II #11: the head-on view at the start, the big tube rolling toward the small one.
  PROB["2007-aime-ii-11"] = (() => {
    const k = 1.1, Q = (x, y) => [342 + k * x, 222 - k * y];
    const S = Q(0, 24), Bc = Q(-215, 72), ok = 215 > Math.sqrt(96 * 96 - 48 * 48);
    return wrap(430, 270, [
      seg(Q(-300, 0), Q(78, 0), DIM, 2.4), circ(Bc, 72 * k, ACC, 2), circ(S, 24 * k, GLD, 2),
      seg(Bc, Q(-215, 0), FNT, 1.3, "4 3"), seg(S, Q(0, 0), FNT, 1.3, "4 3"), dot(Bc, ACC, 3), dot(S, GLD, 3),
      txt(add(mid(Bc, Q(-215, 0)), [8, 4]), "72", ACC, 12.5, "start"), txt(add(mid(S, Q(0, 0)), [8, 4]), "24", GLD, 12.5, "start"),
      seg(Q(-125, 60), Q(-80, 60), DIM, 1.6), poly([Q(-80, 64), Q(-72, 60), Q(-80, 56)], DIM, 1.2, DIM),
      cap(430, 270, "Head-on view: the tube of radius 72 rolls to the right, over the fixed tube of radius 24, and on along the ground." + MM(ok))
    ]);
  })();

  // 2012 AIME I #12: the right triangle with the right angle at C trisected by CD and CE.
  PROB["2012-aime-i-12"] = (() => {
    const a = 4 * Math.sqrt(3), b = 11, k = 23, Q = (x, y) => [100 + k * x, 222 - k * y];
    const Cp = Q(0, 0), Bp = Q(b, 0), Ap = Q(0, a);
    const ray = deg => add(Cp, [Math.cos(deg * Math.PI / 180) * 600, -Math.sin(deg * Math.PI / 180) * 600]);
    const Dp = lineInt(Cp, ray(60), Ap, Bp), Ep = lineInt(Cp, ray(30), Ap, Bp);
    const ok = Math.abs(dist(Dp, Ep) / dist(Bp, Ep) - 8 / 15) < 1e-9;
    return wrap(430, 270, [
      poly([Ap, Bp, Cp], DIM, 2), seg(Cp, Dp, ACC, 1.8), seg(Cp, Ep, ACC, 1.8), rightAngle(Cp, Ap, Bp, 10),
      angleArc(Cp, Bp, Ep, 34, GLD), angleArc(Cp, Ep, Dp, 40, GLD), angleArc(Cp, Dp, Ap, 46, GLD),
      ...[Ap, Bp, Cp, Dp, Ep].map(q => dot(q, DIM, 3.4)),
      txt(add(Ap, [-10, -4]), "A"), txt(add(Bp, [10, 14]), "B"), txt(add(Cp, [-10, 14]), "C"), txt(add(Dp, [6, -8]), "D", DIM, 13, "start"), txt(add(Ep, [6, -8]), "E", DIM, 13, "start"),
      cap(430, 270, "Right triangle ABC with the right angle at C split into three equal angles by CD and CE, with DE : BE = 8 : 15." + MM(ok))
    ]);
  })();

  // 2014 AIME II #11: triangle RED, the midpoint M, C with RC ⟂ EM, and A on DE extended with CA = AR.
  PROB["2014-aime-ii-11"] = (() => {
    const k = 240, Q = (x, y) => [258 + k * x, 244 - k * y];
    const D = Q(0.5, 0), E = Q(-Math.sqrt(3) / 2, 0), R = Q(0, Math.sqrt(3) / 2), M = mid(R, D);
    const c = (6 * Math.sqrt(3) - 3) / 22, C = Q(c, 0), A = Q(-Math.sqrt(3) / 2 - (7 - 3 * Math.sqrt(3)) / 22, 0);
    const d2 = (u, w) => (u[0] * w[0] + u[1] * w[1]);
    const ok = Math.abs(d2(sub(C, R), sub(M, E))) < 1e-6 && Math.abs(dist(A, C) - dist(A, R)) < 1e-9 && Math.abs(dist(R, D) / k - 1) < 1e-9;
    return wrap(430, 290, [
      poly([R, E, D], DIM, 2), seg(A, E, DIM, 2), seg(E, M, ACC, 1.8), seg(R, C, GLD, 1.8), seg(A, R, FNT, 1.4, "4 3"),
      ...[R, E, D, M, C, A].map(q => dot(q, DIM, 3.4)), ticksOn(R, M, 1), ticksOn(M, D, 1),
      txt(add(R, [0, -10]), "R"), txt(add(E, [4, 18]), "E"), txt(add(D, [10, 14]), "D"), txt(add(M, [10, -4]), "M", DIM, 13, "start"),
      txt(add(C, [0, 18]), "C"), txt(add(A, [-8, 18]), "A"), txt(add(lerp(R, D, 0.25), [12, -2]), "1", DIM, 12.5, "start"),
      txt(add(R, [-12, 34]), "75°", DIM, 11.5), txt(add(E, [40, -8]), "45°", DIM, 11.5),
      cap(430, 290, "Triangle RED with RD = 1, angle R = 75° and angle E = 45°; M is the midpoint of RD, RC ⟂ EM (gold and blue), and A on DE extended has CA = AR." + MM(ok))
    ]);
  })();

  // 2014 AIME II #14: triangle ABC with the altitude AH, the bisector AD, the midpoint M, N and P.
  PROB["2014-aime-ii-14"] = (() => {
    const s2 = Math.SQRT2, ac = 10 * Math.sin(105 * Math.PI / 180) / Math.sin(Math.PI / 4), k = 21, Q = (x, y) => [70 + k * x, 252 - k * y];
    const C = Q(0, 0), B = Q(5 * s2, 0), A = Q(ac / s2, ac / s2), H = Q(ac / s2, 0), M = Q(5 * s2 / 2, 0);
    const D = Q(5 * s2 * ac / (10 + ac), 0), N = mid(H, M), P = lineInt(A, D, N, add(N, [0, -1]));
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) * 180 / Math.PI;
    const ok = Math.abs(dist(A, B) / k - 10) < 1e-9 && Math.abs(ang(B, A, C) - 30) < 1e-9 && Math.abs(ang(B, A, D) - ang(D, A, C)) < 1e-9;
    return wrap(430, 300, [
      seg(C, H, FNT, 1.4, "4 3"), poly([A, B, C], DIM, 2), seg(A, H, FNT, 1.5, "5 4"), seg(A, D, ACC, 1.8), seg(P, N, GLD, 1.6, "5 4"),
      rightAngle(H, A, C, 8), rightAngle(N, P, C, 8),
      ...[A, B, C, H, D, M, N, P].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [6, 18]), "B"), txt(add(C, [-10, 14]), "C"), txt(add(H, [8, 18]), "H"),
      txt(add(D, [0, 18]), "D"), txt(add(M, [0, 18]), "M"), txt(add(N, [0, 18]), "N"), txt(add(P, [-10, -2]), "P", DIM, 13, "end"),
      txt(add(mid(A, B), [7, 0]), "10", DIM, 12.5, "start"), txt(add(A, [-40, 28]), "30°", DIM, 11.5), txt(add(C, [36, -8]), "45°", DIM, 11.5),
      cap(430, 300, "Triangle ABC with AB = 10, angle A = 30° and angle C = 45°. On line BC: the foot H of the altitude, the foot D of the bisector, the midpoint M, and N midway between H and M, with P on AD above N." + MM(ok))
    ]);
  })();

  // 2014 AMC 10A #22: the 20 by 10 rectangle and E on CD with angle CBE = 15°.
  PROB["2014-amc-10a-22"] = (() => {
    const k = 15, Q = (x, y) => [65 + k * x, 222 - k * y], ce = 10 * Math.tan(Math.PI / 12);
    const A = Q(0, 0), B = Q(20, 0), C = Q(20, 10), D = Q(0, 10), E = Q(20 - ce, 10);
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) * 180 / Math.PI;
    const ok = Math.abs(ang(C, B, E) - 15) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), seg(B, E, ACC, 2), seg(A, E, GLD, 2, "6 4"), angleArc(B, E, C, 46, ACC),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.5)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"), txt(add(E, [0, -10]), "E"),
      txt(add(mid(A, B), [0, 18]), "20", DIM, 12.5), txt(add(mid(B, C), [12, 4]), "10", DIM, 12.5, "start"), txt(add(B, [-12, -54]), "15°", ACC, 11.5),
      cap(430, 270, "Rectangle ABCD with AB = 20 and BC = 10, and E on CD with angle CBE = 15°. The question asks for AE (dashed)." + MM(ok))
    ]);
  })();

  // 2018 AIME I #8: the equiangular hexagon with AB = 6, BC = 8, CD = 10, DE = 12.
  PROB["2018-aime-i-8"] = (() => {
    const sides = [6, 8, 10, 12, 2, 16], k = 9.2, names = "ABCDEF".split("");
    let p = [112, 238]; const V = [];
    sides.forEach((L, i) => { V.push(p); const t = -60 * i * Math.PI / 180; p = add(p, [k * L * Math.cos(t), k * L * Math.sin(t)]); });
    const ok = Math.abs(p[0] - V[0][0]) < 1e-9 && Math.abs(p[1] - V[0][1]) < 1e-9;
    const O = V.reduce((a, b) => add(a, mul(b, 1 / 6)), [0, 0]);
    return wrap(430, 290, [
      poly(V, DIM, 2), ...V.map(q => dot(q, DIM, 3.4)),
      ...V.map((q, i) => txt(add(q, mul(norm(sub(q, O)), 15)), names[i], DIM, 13)),
      ...[0, 1, 2, 3].map(i => { const Mq = mid(V[i], V[i + 1]); return txt(add(Mq, mul(norm(sub(Mq, O)), -16)), String(sides[i]), DIM, 12.5); }),
      cap(430, 290, "The equiangular hexagon ABCDEF (every angle 120°) with AB = 6, BC = 8, CD = 10 and DE = 12." + MM(ok))
    ]);
  })();

  // 2018 AIME II #4: the equiangular octagon CAROLINE and the self-intersecting octagon CORNELIA.
  PROB["2018-aime-ii-4"] = (() => {
    const k = 64, Q = (x, y) => [262 + k * x, 228 - k * y];
    const pts = { C: [0, 0], A: [1, 1], R: [1, 2], O: [0, 3], L: [-1, 3], I: [-2, 2], N: [-2, 1], E: [-1, 0] };
    const P = n => Q(...pts[n]);
    const ok = Math.abs(dist(P("C"), P("A")) / k - Math.SQRT2) < 1e-9 && Math.abs(dist(P("A"), P("R")) / k - 1) < 1e-9;
    const tris = [[[0, 0], [0, 4 / 3], [1, 1]], [[0, 5 / 3], [0, 3], [1, 2]], [[-2, 1], [-1, 4 / 3], [-1, 0]], [[-1, 3], [-1, 5 / 3], [-2, 2]],
      [[0, 4 / 3], [0, 5 / 3], [-0.5, 1.5]], [[-1, 4 / 3], [-1, 5 / 3], [-0.5, 1.5]]];
    return wrap(430, 290, [
      ...tris.map(t => poly(t.map(q => Q(...q)), "none", 0, ACCS)),
      poly("CAROLINE".split("").map(P), FNT, 1.5, "none", "4 3"), poly("CORNELIA".split("").map(P), ACC, 2),
      ...Object.keys(pts).map(n => dot(P(n), DIM, 3.4)),
      ...Object.keys(pts).map(n => txt(add(P(n), mul(norm(sub(P(n), Q(-0.5, 1.5))), 15)), n, DIM, 13)),
      cap(430, 290, "The equiangular octagon CAROLINE (dashed), with sides √2 and 1 alternating, and the self-intersecting octagon CORNELIA (blue), which encloses six triangles (shaded)." + MM(ok))
    ]);
  })();

  // 2022 AMC 10A #5: the unit square with the equilateral hexagon APQCRS.
  PROB["2022-amc-10a-5"] = (() => {
    const s = 2 - Math.SQRT2, t = 1 - s, k = 200, Q = (x, y) => [115 + k * x, 238 - k * y];
    const A = Q(0, 0), B = Q(1, 0), C = Q(1, 1), D = Q(0, 1), P = Q(1 - t, 0), Qq = Q(1, t), R = Q(t, 1), Sq = Q(0, 1 - t);
    const hex = [A, P, Qq, C, R, Sq], L = hex.map((q, i) => dist(q, hex[(i + 1) % 6]));
    const ok = L.every(x => Math.abs(x - L[0]) < 1e-9);
    return wrap(430, 270, [
      poly([A, B, C, D], FNT, 1.5), poly(hex, ACC, 2, ACCS), ...hex.map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(P, [0, 18]), "P"), txt(add(Qq, [12, 4]), "Q", DIM, 13, "start"), txt(add(R, [0, -10]), "R"), txt(add(Sq, [-12, 4]), "S", DIM, 13, "end"),
      cap(430, 270, "Square ABCD of side 1 with P, Q, R, S on its sides so that the hexagon APQCRS (blue) has six equal sides." + MM(ok))
    ]);
  })();

  // 2009 AIME I #12: the 12-35-37 triangle, the altitude CD and the circle on it as diameter.
  PROB["2009-aime-i-12"] = (() => {
    const k = 8.4, Q = (x, y) => [92 + k * x, 222 - k * y];
    // AB along the x-axis; D = (AD, 0) with AD = 144/37 and CD = 420/37.
    const ad = 144 / 37, cd = 420 / 37, A = Q(0, 0), B = Q(37, 0), C = Q(ad, cd), D = Q(ad, 0), O = Q(ad, cd / 2);
    const ok = Math.abs(dist(A, C) / k - 12) < 1e-9 && Math.abs(dist(B, C) / k - 35) < 1e-9;
    // I: the tangents from A and B (other than AB) meet at I; its tangent length is 37/3.
    const z = 37 / 3, r = cd / 2, tA = 2 * Math.atan(r / ad), tB = 2 * Math.atan(r / (37 - ad));
    const I = lineInt(A, add(A, [Math.cos(tA), -Math.sin(tA)]), B, add(B, [-Math.cos(tB), -Math.sin(tB)]));
    const okI = Math.abs(dist(A, I) / k - (ad + z)) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), seg(C, D, FNT, 1.5), circ(O, r * k, ACC, 1.8), rightAngle(D, A, C, 8),
      seg(A, I, GLD, 1.6, "5 4"), seg(B, I, GLD, 1.6, "5 4"),
      ...[A, B, C, D, I].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [-10, -2]), "C", DIM, 13, "end"), txt(add(D, [0, 18]), "D"), txt(add(I, [0, -10]), "I", GLD),
      txt(add(mid(A, C), [-12, 0]), "12", DIM, 12.5, "end"), txt(add(mid(B, C), [8, -10]), "35", DIM, 12.5, "start"), txt(add(O, [r * k + 6, 0]), "ω", ACC, 14, "start"),
      cap(430, 300, "Right triangle ABC with AC = 12, BC = 35 and altitude CD; ω has diameter CD, and AI and BI (dashed) are the other tangents from A and B." + MM(ok && okI))
    ]);
  })();

  // 2016 AIME II #5: the chain of altitude feet C₁, C₂, … toward B.
  PROB["2016-aime-ii-5"] = (() => {
    const k = 4.4, Q = (x, y) => [30 + k * x, 200 - k * y];
    // Drawn as the 13-84-85 triangle the problem forces, to true shape: C₀ = (0, 0), B = (84, 0), A = (0, 13).
    const C0 = Q(0, 0), B = Q(84, 0), A = Q(0, 13);
    const pts = [C0, foot(C0, A, B)];
    for (let n = 2; n <= 60; n++) pts.push(foot(pts[n - 1], pts[n - 2], B));
    const ok = Math.abs(dist(pts[0], pts[1]) / k - 13 * 84 / 85) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C0], DIM, 2), pline(pts, ACC, 1.2), ...pts.slice(0, 3).map(q => dot(q, ACC, 2.6)),
      txt(add(A, [-10, -4]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C0, [-12, 14]), subT("C", "0")), txt(add(pts[1], [-4, -12]), subT("C", "1")), txt(add(pts[2], [8, 18]), subT("C", "2")),
      cap(430, 270, "The right triangle ABC₀ and the zigzag C₀C₁C₂… (blue): each new point is the foot of the altitude in the previous small right triangle, closing in on B. Drawn as the triangle the condition forces." + MM(ok))
    ]);
  })();

  // 2019 AIME I #6: quadrilateral KLMN with MN ⟂ KM, KL ⟂ LN, and the perpendicular from L to KN.
  PROB["2019-aime-i-6"] = (() => {
    const k = 1.75, Q = (x, y) => [130 + k * x, 140 - k * y];
    const K = Q(0, 0), M = Q(98, 0), N = Q(98, 65);  // KM = 98 is what the problem forces
    const kn = Math.hypot(98, 65), t = Math.atan2(65, 98) - Math.acos(28 / kn), L = Q(28 * Math.cos(t), 28 * Math.sin(t));
    const P = foot(L, K, N), O = lineInt(L, P, K, M);
    const ok = Math.abs(dist(K, O) / k - 8) < 1e-6 && Math.abs(dist(M, N) / k - 65) < 1e-9 && Math.abs(dist(K, L) / k - 28) < 1e-9;
    return wrap(430, 300, [
      poly([K, L, M, N], DIM, 2), seg(K, M, FNT, 1.5), seg(L, N, FNT, 1.5), seg(L, P, ACC, 1.8, "5 4"),
      rightAngle(M, K, N, 8), rightAngle(L, K, N, 8), rightAngle(P, L, N, 7),
      ...[K, L, M, N, O, P].map(q => dot(q, DIM, 3.2)),
      txt(add(K, [-12, 4]), "K", DIM, 13, "end"), txt(add(L, [0, 18]), "L"), txt(add(M, [12, 12]), "M", DIM, 13, "start"), txt(add(N, [10, -4]), "N", DIM, 13, "start"),
      txt(add(O, [4, -10]), "O", ACC), txt(add(P, [-8, -8]), "P", ACC, 13, "end"),
      txt(add(mid(M, N), [12, 4]), "65", DIM, 12.5, "start"), txt(add(mid(K, L), [-12, 6]), "28", DIM, 12.5, "end"),
      cap(430, 300, "Quadrilateral KLMN with MN ⟂ KM, KL ⟂ LN, MN = 65 and KL = 28; the line through L perpendicular to KN (dashed) meets KM at O, with KO = 8." + MM(ok))
    ]);
  })();

  // 2004 AIME I #4: the square of side 2 and some segments of length 2 with ends on adjacent sides.
  PROB["2004-aime-i-4"] = (() => {
    const k = 100, Q = (x, y) => [115 + k * x, 238 - k * y], angs = [0.35, 0.8, 1.2];
    const segs = [];
    angs.forEach(t => { segs.push([[2 * Math.cos(t), 0], [0, 2 * Math.sin(t)]]); segs.push([[2, 2 - 2 * Math.cos(t)], [2 - 2 * Math.sin(t), 2]]); });
    const ok = segs.every(([u, w]) => Math.abs(Math.hypot(u[0] - w[0], u[1] - w[1]) - 2) < 1e-9);
    return wrap(430, 270, [
      poly([Q(0, 0), Q(2, 0), Q(2, 2), Q(0, 2)], DIM, 2),
      ...segs.map(([u, w]) => seg(Q(...u), Q(...w), ACC, 1.6)), ...segs.map(([u, w]) => dot(Q((u[0] + w[0]) / 2, (u[1] + w[1]) / 2), GLD, 3.4)),
      txt(add(Q(1, 0), [0, 18]), "2", DIM, 12.5), txt(add(Q(0, 1), [-12, 4]), "2", DIM, 12.5, "end"),
      cap(430, 270, "The square of side 2 and a few of the segments in S (blue): each has length 2 and ends on two adjacent sides. Their midpoints (gold) are what enclose the region." + MM(ok))
    ]);
  })();

  // 2008 AIME II #5: the trapezoid with base angles 37° and 53°, and the midpoints M and N.
  PROB["2008-aime-ii-5"] = (() => {
    const r = Math.PI / 180, k = 0.17, Q = (x, y) => [44 + k * x, 238 - k * y];
    // Legs extended meet at E with a right angle; A = (0, 0), D = (2008, 0), E above.
    const E = [2008 * Math.cos(37 * r) * Math.cos(37 * r), 2008 * Math.cos(37 * r) * Math.sin(37 * r)], f = (2008 - 1000) / 2008;
    const A = Q(0, 0), D = Q(2008, 0), B = Q(...E.map(v => v * f)), C = Q(2008 + (E[0] - 2008) * f, E[1] * f);
    const M = mid(B, C), N = mid(A, D);
    const ok = Math.abs(dist(B, C) / k - 1000) < 1e-6;
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), seg(M, N, ACC, 2), dot(M, ACC, 3.4), dot(N, ACC, 3.4), ...[A, B, C, D].map(q => dot(q, DIM, 3.4)),
      angleArc(A, D, B, 34, GLD), angleArc(D, C, A, 30, GLD),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [-10, -4]), "B"), txt(add(C, [10, -4]), "C"), txt(add(D, [10, 14]), "D"),
      txt(add(M, [0, -10]), "M", ACC), txt(add(N, [0, 18]), "N", ACC),
      txt(add(A, [52, -10]), "37°", GLD, 11.5), txt(add(D, [-46, -10]), "53°", GLD, 11.5),
      txt(add(mid(B, C), [-40, -10]), "1000", DIM, 12), txt(add(mid(A, D), [60, 18]), "2008", DIM, 12),
      cap(430, 270, "Trapezoid ABCD with BC ∥ AD, BC = 1000, AD = 2008, angle A = 37° and angle D = 53°; M and N are the midpoints of the bases." + MM(ok))
    ]);
  })();

  // 2024 AMC 12A #7: the isosceles right triangle with the points P₁, …, P₂₀₂₄ evenly spaced on AC.
  PROB["2024-amc-12a-7"] = (() => {
    const k = 150, Q = (x, y) => [215 + k * x, 222 - k * y];
    const A = Q(-1, 0), C = Q(1, 0), B = Q(0, -1 + 2);  // AC = 2 on the x-axis, B at height 1
    const ok = Math.abs(dist(A, B) / k - Math.SQRT2) < 1e-9;
    const ticks = Array.from({ length: 9 }, (_, i) => lerp(A, C, (i + 1) / 10));
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), rightAngle(B, A, C, 10), ...ticks.map(q => seg(B, q, ACC, 1.1)), ...ticks.map(q => dot(q, ACC, 2.8)),
      ...[A, B, C].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [0, -10]), "B"), txt(add(C, [10, 14]), "C"),
      txt(add(mid(A, B), [-14, 0]), "√2", DIM, 12.5, "end"), txt(add(mid(B, C), [14, 0]), "√2", DIM, 12.5, "start"),
      cap(430, 270, "Triangle ABC with the right angle at B and BA = BC = √2. The 2024 points cut AC into 2025 equal parts; nine evenly spaced vectors from B stand in for them here." + MM(ok))
    ]);
  })();

  // 2008 AIME I #10: the isosceles trapezoid with 60° base angles and diagonals 10√21.
  PROB["2008-aime-i-10"] = (() => {
    const r7 = Math.sqrt(7), k = 5.2, Q = (x, y) => [78 + k * x, 222 - k * y];
    // AD = 20√7 and CD = 10√7 are what the conditions force; E is not drawn (it is part of the answer).
    const ad = 20 * r7, cd = 10 * r7, h = cd * Math.sqrt(3) / 2;
    const A = Q(0, 0), D = Q(ad, 0), B = Q(cd / 2, h), C = Q(ad - cd / 2, h), F = Q(ad - cd / 2, 0);
    const ok = Math.abs(dist(A, C) / k - 10 * Math.sqrt(21)) < 1e-9 && Math.abs(dist(B, D) / k - 10 * Math.sqrt(21)) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.4), seg(B, D, FNT, 1.4), seg(C, F, ACC, 1.6, "5 4"), rightAngle(F, C, D, 8),
      angleArc(A, D, B, 26, GLD), angleArc(D, C, A, 26, GLD),
      ...[A, B, C, D, F].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [-8, -8]), "B"), txt(add(C, [8, -8]), "C"), txt(add(D, [10, 14]), "D"), txt(add(F, [0, 18]), "F", ACC),
      txt(add(A, [36, -8]), "60°", GLD, 11.5), txt(add(D, [-51, -9]), "60°", GLD, 11.5), txt(add(lerp(A, C, 0.3), [11, -19]), "10√21", DIM, 12),
      cap(430, 270, "Isosceles trapezoid ABCD with AD ∥ BC, angles of 60° at the longer base AD and diagonals 10√21; F is the foot of the altitude from C. The point E, 10√7 from A and 30√7 from D, is to be placed." + MM(ok))
    ]);
  })();

  // 2024 AMC 12B #20: one triangle with AB = 40, AC = 42 and the median x from A.
  PROB["2024-amc-12b-20"] = (() => {
    const t = 68 * Math.PI / 180, k = 5.2, Q = (x, y) => [60 + k * x, 240 - k * y];
    const A = Q(0, 0), B = Q(40, 0), C = Q(42 * Math.cos(t), 42 * Math.sin(t)), M = mid(B, C);
    const ok = Math.abs(dist(A, C) / k - 42) < 1e-9 && Math.abs(dist(A, B) / k - 40) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, M, ACC, 2), dot(M, ACC, 3.4), ...[A, B, C].map(q => dot(q, DIM, 3.4)), ticksOn(B, M, 1), ticksOn(M, C, 1),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"),
      txt(add(mid(A, B), [0, 18]), "40", DIM, 12.5), txt(add(mid(A, C), [-12, 0]), "42", DIM, 12.5, "end"), txt(add(mid(A, M), [10, 10]), "x", ACC, 13, "start"),
      cap(430, 270, "One of the triangles: AB = 40, AC = 42, and the median from A to the midpoint of BC has length x. The area depends on the angle at A." + MM(ok))
    ]);
  })();

  // 2001 AIME I #7: triangle ABC (21, 22, 20) and DE through the incenter, parallel to BC.
  PROB["2001-aime-i-7"] = (() => {
    const k = 11.5, y0 = 258, Q = (x, y) => [90 + k * x, y0 - k * y], ax = 357 / 40, ay = Math.sqrt(441 - ax * ax);
    const A = Q(ax, ay), B = Q(0, 0), C = Q(20, 0);
    const a = 20, b = 22, c = 21, I = mul(add(add(mul(A, a), mul(B, b)), mul(C, c)), 1 / (a + b + c));
    const D = lineInt(I, add(I, [1, 0]), A, B), E = lineInt(I, add(I, [1, 0]), A, C);
    const ok = Math.abs(dist(A, C) / k - 22) < 1e-9 && Math.abs(dist(A, B) / k - 21) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), seg(D, E, ACC, 2), circ(I, (y0 - I[1]), FNT, 1.3, "none", "4 3"),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.4)), dot(I, ACC, 3.4),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [-10, 4]), "D", DIM, 13, "end"), txt(add(E, [10, 4]), "E", DIM, 13, "start"),
      txt(add(mid(A, B), [-12, 0]), "21", DIM, 12.5, "end"), txt(add(mid(A, C), [12, 0]), "22", DIM, 12.5, "start"), txt(add(mid(B, C), [0, 18]), "20", DIM, 12.5),
      cap(430, 290, "Triangle ABC with AB = 21, AC = 22 and BC = 20; DE (blue) is parallel to BC and passes through the center of the inscribed circle (dashed)." + MM(ok))
    ]);
  })();

  // 2001 AIME II #7: the 90-120-150 triangle, its incircle C₁, the tangents ST and UV.
  PROB["2001-aime-ii-7"] = (() => {
    const k = 1.75, Q = (x, y) => [100 + k * x, 238 - k * y];
    const P = Q(0, 0), R = Q(120, 0), Qv = Q(0, 90), S = Q(60, 0), T = Q(60, 45), U = Q(0, 60), V = Q(40, 60);
    const ok = Math.abs(dist(Qv, R) / k - 150) < 1e-9 && Math.abs(dist(T, R) / k - 75) < 1e-9 && Math.abs(dist(Qv, V) / k - 50) < 1e-9;
    return wrap(430, 290, [
      poly([P, R, Qv], DIM, 2), circ(Q(30, 30), 30 * k, ACC, 1.6), seg(S, T, GLD, 1.8), seg(U, V, GLD, 1.8),
      circ(Q(75, 15), 15 * k, ACC, 1.4, "none", "4 3"), circ(Q(10, 70), 10 * k, ACC, 1.4, "none", "4 3"),
      rightAngle(P, R, Qv, 9), ...[P, R, Qv, S, T, U, V].map(q => dot(q, DIM, 3.2)),
      txt(add(P, [-10, 14]), "P"), txt(add(R, [10, 14]), "R"), txt(add(Qv, [-10, -4]), "Q"), txt(add(S, [0, 18]), "S"), txt(add(T, [8, -6]), "T", DIM, 13, "start"),
      txt(add(U, [-12, 4]), "U", DIM, 13, "end"), txt(add(V, [8, -6]), "V", DIM, 13, "start"),
      txt(add(Q(30, 30), [0, 4]), subT("C", "1"), ACC, 13), txt(add(mid(P, S), [0, 18]), "120", DIM, 12), txt(add(mid(P, Qv), [-12, 4]), "90", DIM, 12, "end"),
      cap(430, 290, "Right triangle PQR (PQ = 90, PR = 120, QR = 150) with incircle C₁. ST ⟂ PR and UV ⟂ PQ touch C₁ (gold); C₂ and C₃ (dashed) are the incircles of RST and QUV." + MM(ok))
    ]);
  })();

  // 2001 AIME II #12: the first step, a regular tetrahedron with one outward tetrahedron on a face's midpoint triangle.
  PROB["2001-aime-ii-12"] = (() => {
    const { Pj, view } = projector([215, 168], 62, [1, 0], [0.42, -0.36]);
    const V = { a: [1, 1, 1], b: [1, -1, -1], c: [-1, 1, -1], d: [-1, -1, 1] };
    const faces = [["a", "b", "c"], ["a", "b", "d"], ["a", "c", "d"], ["b", "c", "d"]];
    const m3 = (u, w) => u.map((x, i) => (x + w[i]) / 2), L3 = (u, w) => Math.hypot(...u.map((x, i) => x - w[i]));
    // the visible face seen most edge-on, so the new tetrahedron stands out sideways
    const outN = f => { const g = [0, 1, 2].map(i => f.reduce((t, n) => t + V[n][i], 0) / 3), l = Math.hypot(...g); return g.map(x => x / l); };
    const vl = Math.hypot(...view), dv = f => outN(f).reduce((t, x, i) => t + x * view[i], 0) / vl;
    const fc = faces.filter(f => dv(f) > 0.05).sort((f1, f2) => dv(f1) - dv(f2))[0];
    const M1 = m3(V[fc[0]], V[fc[1]]), M2 = m3(V[fc[1]], V[fc[2]]), M3 = m3(V[fc[2]], V[fc[0]]), G = [0, 1, 2].map(i => (M1[i] + M2[i] + M3[i]) / 3);
    const nrm = outN(fc), e = L3(M1, M2), hgt = e * Math.sqrt(2 / 3), X = G.map((x, i) => x + hgt * nrm[i]);
    const ok = Math.abs(L3(X, M1) - e) < 1e-9 && Math.abs(L3(X, M2) - e) < 1e-9 && Math.abs(e - L3(V.a, V.b) / 2) < 1e-9;
    const [p1, p2, p3, px] = [M1, M2, M3, X].map(Pj);
    return wrap(430, 290, [
      ...solidEdges(V, faces, view, Pj), poly([p1, p2, p3], ACC, 1.6, ACCS), seg(px, p1, ACC, 1.8), seg(px, p2, ACC, 1.8), seg(px, p3, ACC, 1.8),
      ...[p1, p2, p3, px].map(q => dot(q, ACC, 3)),
      cap(430, 290, "One step of the construction: on the midpoint triangle of a face (shaded) an outward regular tetrahedron is built (blue). Doing this on every face of the regular tetrahedron of volume 1 gives the next polyhedron." + MM(ok))
    ]);
  })();

  // 2001 AIME II #13: quadrilateral ABCD with the two pairs of equal angles.
  PROB["2001-aime-ii-13"] = (() => {
    const ad = Math.sqrt(60), de = 1.6 * ad, dm = de / 2, bm = Math.sqrt(100 - dm * dm), k = 17, Q = (x, y) => [80 + k * x, 36 + k * y];
    const D = Q(0, 0), A = Q(ad, 0), Bp = Q(dm, bm), Ep = Q(de, 0), C = add(Bp, mul(sub(Bp, Ep), 0.6));
    const ang = (X, Vv, Y) => Math.acos(((X[0] - Vv[0]) * (Y[0] - Vv[0]) + (X[1] - Vv[1]) * (Y[1] - Vv[1])) / (dist(X, Vv) * dist(Y, Vv)));
    const ok = Math.abs(ang(Bp, A, D) - ang(A, D, C)) < 1e-9 && Math.abs(ang(A, Bp, D) - ang(Bp, C, D)) < 1e-9 && Math.abs(dist(A, Bp) / k - 8) < 1e-9 && Math.abs(dist(Bp, C) / k - 6) < 1e-9;
    return wrap(430, 290, [
      poly([A, Bp, C, D], DIM, 2), seg(Bp, D, FNT, 1.5), ...[A, Bp, C, D].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [8, -8]), "A", DIM, 13, "start"), txt(add(Bp, [12, 6]), "B", DIM, 13, "start"), txt(add(C, [-4, 18]), "C"), txt(add(D, [-12, -2]), "D", DIM, 13, "end"),
      txt(add(mid(A, Bp), [12, -2]), "8", DIM, 12.5, "start"), txt(add(mid(Bp, D), [8, -8]), "10", DIM, 12.5), txt(add(mid(Bp, C), [10, 10]), "6", DIM, 12.5, "start"),
      cap(430, 290, "Quadrilateral ABCD with angle BAD = angle ADC and angle ABD = angle BCD, AB = 8, BD = 10 and BC = 6." + MM(ok))
    ]);
  })();

  // 2001 AIME II #15: the cube of edge 8 and the tunnel through I, J, K parallel to the diagonal AE.
  PROB["2001-aime-ii-15"] = (() => {
    const { Pj, view } = projector([150, 246], 17, [1, 0], [0.56, -0.33]);
    const V = { E: [0, 0, 0], F: [8, 0, 0], G: [8, 8, 0], H: [0, 8, 0], C: [0, 0, 8], D: [8, 0, 8], A: [8, 8, 8], B: [0, 8, 8] };
    const faces = [["E", "F", "G", "H"], ["C", "D", "A", "B"], ["E", "F", "D", "C"], ["H", "G", "A", "B"], ["E", "H", "B", "C"], ["F", "G", "A", "D"]];
    const I3 = [2, 0, 0], J3 = [0, 2, 0], K3 = [0, 0, 2], out = q => q.map(x => x + 8 - Math.max(...q));
    const ok = [I3, J3, K3].every(q => Math.max(...out(q)) === 8) && Math.hypot(...V.A) === 8 * Math.sqrt(3);
    const [i, j, kk] = [I3, J3, K3].map(Pj);
    return wrap(430, 300, [
      ...solidEdges(V, faces, view, Pj, FNT, 1.5),
      poly([i, j, kk], ACC, 1.8), ...[I3, J3, K3].map(q => seg(Pj(q), Pj(out(q)), ACC, 1.5, "6 3")),
      ...[i, j, kk].map(q => dot(q, ACC, 3)), ...["E", "A", "F", "H", "C"].map(n => dot(Pj(V[n]), DIM, 3)),
      txt(add(Pj(V.E), [-10, 14]), "E"), txt(add(Pj(V.A), [10, -6]), "A"), txt(add(Pj(V.F), [10, 14]), "F"), txt(add(Pj(V.H), [10, 12]), "H"), txt(add(Pj(V.C), [-12, -2]), "C", DIM, 13, "end"),
      txt(add(i, [0, 18]), "I", ACC), txt(add(j, [12, 6]), "J", ACC), txt(add(kk, [-12, 4]), "K", ACC, 13, "end"),
      cap(430, 300, "The cube with EC = 8 and EI = EJ = EK = 2. The tunnel's walls contain IJ, JK and KI and run parallel to the diagonal AE; the dashed blue lines are the tunnel's edges." + MM(ok))
    ]);
  })();

  // 2002 AIME II #13: triangle ABC, the cevians AD and BE meeting at P, and PQ ∥ CA, PR ∥ CB.
  PROB["2002-aime-ii-13"] = (() => {
    const k = 42, Q0 = (x, y) => [68 + k * x, 238 - k * y], cx = 31 / 16, cy = Math.sqrt(16 - cx * cx);
    const A = Q0(0, 0), B = Q0(8, 0), C = Q0(cx, cy), D = add(C, mul(sub(B, C), 2 / 7)), E = add(C, mul(sub(A, C), 1 / 4));
    const P = lineInt(A, D, B, E), Qp = lineInt(P, add(P, sub(A, C)), A, B), R = lineInt(P, add(P, sub(B, C)), A, B);
    const ok = Math.abs(dist(B, C) / k - 7) < 1e-9 && Math.abs(dist(A, C) / k - 4) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), seg(A, D, FNT, 1.5), seg(B, E, FNT, 1.5), poly([P, Qp, R], ACC, 1.8, ACCS),
      ...[A, B, C, D, E, P, Qp, R].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [10, -4]), "D", DIM, 13, "start"), txt(add(E, [-10, -2]), "E", DIM, 13, "end"),
      txt(add(P, [0, -10]), "P", ACC), txt(add(Qp, [0, 18]), "Q", ACC), txt(add(R, [0, 18]), "R", ACC), txt(add(mid(A, B), [0, 18]), "8", DIM, 12.5),
      cap(430, 290, "Triangle ABC with AB = 8, D on BC (CD = 2, DB = 5), E on AC (CE = 1, EA = 3); AD and BE meet at P, and PQ ∥ CA, PR ∥ CB with Q and R on AB." + MM(ok))
    ]);
  })();

  // 2002 AIME II #14: the right triangle APM and the circle of radius 19 centered on AP.
  PROB["2002-aime-ii-14"] = (() => {
    const k = 4.3, Q = (x, y) => [100 + k * x, 196 - k * y];
    // AM = 38 and AP = 152/3 are what the conditions force; only the perimeter 152 is labelled.
    const A = Q(0, 0), P = Q(152 / 3, 0), M = Q(0, 38), O = Q(19, 0);
    const ok = Math.abs((dist(A, P) + dist(P, M) + dist(M, A)) / k - 152) < 1e-9 && Math.abs(dist(O, foot(O, P, M)) / k - 19) < 1e-9;
    return wrap(430, 300, [
      poly([A, P, M], DIM, 2), circ(O, 19 * k, ACC, 1.8), rightAngle(A, P, M, 9), seg(O, foot(O, P, M), ACC, 1.4, "4 3"), dot(O, ACC, 3.4),
      ...[A, P, M].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(P, [10, 14]), "P"), txt(add(M, [-10, -4]), "M"), txt(add(O, [0, 18]), "O", ACC), txt(add(mid(O, foot(O, P, M)), [10, 4]), "19", ACC, 12, "start"),
      cap(430, 300, "Triangle APM with a right angle at A and perimeter 152; the circle of radius 19 centered at O on AP touches AM and PM." + MM(ok))
    ]);
  })();

  // 2003 AIME II #4: a regular tetrahedron and the smaller tetrahedron on its four face centers.
  PROB["2003-aime-ii-4"] = (() => {
    const { Pj, view } = projector([215, 150], 70, [1, 0], [0.42, -0.36]);
    const V = { a: [1, 1, 1], b: [1, -1, -1], c: [-1, 1, -1], d: [-1, -1, 1] };
    const faces = [["a", "b", "c"], ["a", "b", "d"], ["a", "c", "d"], ["b", "c", "d"]];
    const cen = f => [0, 1, 2].map(i => f.reduce((t, n) => t + V[n][i], 0) / 3), Cs = faces.map(cen);
    const L3 = (u, w) => Math.hypot(...u.map((x, i) => x - w[i]));
    const ok = Math.abs(L3(Cs[0], Cs[1]) * 3 - L3(V.a, V.b)) < 1e-9;
    const pc = Cs.map(Pj), pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
    return wrap(430, 290, [
      ...solidEdges(V, faces, view, Pj, FNT, 1.6), ...pairs.map(([x, y]) => seg(pc[x], pc[y], ACC, 1.6)), ...pc.map(q => dot(q, ACC, 3)),
      cap(430, 290, "A regular tetrahedron (gray) and the smaller tetrahedron (blue) whose vertices are the centers of its four faces." + MM(ok))
    ]);
  })();

  // 2004 AIME I #9: the 3-4-5 triangle and the 6-by-7 rectangle, before the cuts.
  PROB["2004-aime-i-9"] = (() => {
    const k = 26, T = [[30, 222], [30 + 4 * k, 222], [30, 222 - 3 * k]], R0 = [200, 222];
    const Rr = [R0, add(R0, [7 * k, 0]), add(R0, [7 * k, -6 * k]), add(R0, [0, -6 * k])];
    const ok = Math.abs(dist(T[1], T[2]) / k - 5) < 1e-9;
    return wrap(430, 270, [
      poly(T, DIM, 2), rightAngle(T[0], T[1], T[2], 9), poly(Rr, DIM, 2),
      txt(add(mid(T[0], T[1]), [0, 18]), "4", DIM, 12.5), txt(add(mid(T[0], T[2]), [-12, 4]), "3", DIM, 12.5, "end"), txt(add(mid(T[1], T[2]), [12, -4]), "5", DIM, 12.5, "start"),
      txt(add(mid(Rr[0], Rr[1]), [0, 18]), "7", DIM, 12.5), txt(add(mid(Rr[1], Rr[2]), [12, 4]), "6", DIM, 12.5, "start"),
      txt(add(T[2], [0, -10]), "ABC", DIM, 12), txt(add(Rr[3], [0, -10]), "DEFG", DIM, 12, "start"),
      cap(430, 270, "The 3-4-5 triangle ABC and the 6-by-7 rectangle DEFG. One segment cuts each into a triangle and a trapezoid, with the two triangles similar and the two trapezoids similar." + MM(ok))
    ]);
  })();

  // 2004 AIME I #10: the 15-by-36 rectangle, its diagonal AC and a circle of radius 1.
  PROB["2004-aime-i-10"] = (() => {
    const k = 10.4, Q = (x, y) => [28 + k * x, 216 - k * y];
    const A = Q(0, 0), B = Q(36, 0), C = Q(36, 15), D = Q(0, 15), O = Q(25, 4.5);
    const ok = 25 > 1 && 25 < 35 && 4.5 > 1 && 4.5 < 14;
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), seg(A, C, ACC, 1.8), circ(O, k, GLD, 1.8), poly([Q(1, 1), Q(35, 1), Q(35, 14), Q(1, 14)], FNT, 1.2, "none", "4 3"),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(mid(A, B), [0, 18]), "36", DIM, 12.5), txt(add(mid(B, C), [12, 4]), "15", DIM, 12.5, "start"),
      cap(430, 270, "The 15-by-36 rectangle with diagonal AC and a circle of radius 1 (gold) placed inside it; its center can be anywhere in the dashed rectangle." + MM(ok))
    ]);
  })();

  // 2004 AIME I #11: the cone (height 4, radius 3) and a plane parallel to the base.
  PROB["2004-aime-i-11"] = (() => {
    const k = 52, Ax = [215, 40], base = 40 + 4 * k, cut = 40 + 2.2 * k, rb = 3 * k, rc = 3 * k * 2.2 / 4, sq = 0.28;
    const ok = Math.abs(rb / (base - 40) - 0.75) < 1e-9;
    return wrap(430, 300, [
      seg(Ax, [215 - rb, base], DIM, 2), seg(Ax, [215 + rb, base], DIM, 2),
      ell([215, base], rb, rb * sq, DIM, 2), ell([215, cut], rc, rc * sq, ACC, 1.8, "5 4"),
      seg([215, base], [215 + rb, base], FNT, 1.3, "4 3"), seg(Ax, [215, base], FNT, 1.3, "4 3"),
      txt([215 + rb / 2, base + 16], "3", DIM, 12.5), txt([205, (40 + base) / 2 + 30], "4", DIM, 12.5, "end"),
      txt([215 + rc + 10, cut], "cut", ACC, 12, "start"),
      cap(430, 300, "The painted cone of height 4 and base radius 3, cut by a plane parallel to the base (dashed) into a small cone 𝒞 and a frustum ℱ." + MM(ok))
    ]);
  })();

  // 2004 AIME II #13: the pentagon ABCDE with its three pairs of parallel lines.
  PROB["2004-aime-ii-13"] = (() => {
    const k = 17, Q = (x, y) => [200 + k * x, 262 - k * y], kk = 15 / 7;
    const B3 = [0, 0], A3 = [3, 0], C3 = [5 * Math.cos(2 * Math.PI / 3), 5 * Math.sin(2 * Math.PI / 3)], F3 = [A3[0] + C3[0], A3[1] + C3[1]];
    const D3 = F3.map((f, i) => f - kk * (A3[i] - f)), E3 = F3.map((f, i) => f - kk * (C3[i] - f));
    const [A, B, C, D, E] = [A3, B3, C3, D3, E3].map(q => Q(...q));
    const cr = (u, w) => (u[0] * w[1] - u[1] * w[0]);
    const ok = Math.abs(cr(sub(B, A), sub(E, C))) < 1e-6 && Math.abs(cr(sub(C, B), sub(D, A))) < 1e-6 && Math.abs(dist(D, E) / k - 15) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C, D, E].map(q => q), DIM, 2), seg(A, C, FNT, 1.4), seg(A, D, FNT, 1.4), seg(C, E, FNT, 1.4), poly([E, B, D], "none", 0, ACCS),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.4)), angleArc(B, A, C, 16, GLD),
      txt(add(A, [10, 10]), "A", DIM, 13, "start"), txt(add(B, [0, 18]), "B"), txt(add(C, [-12, 2]), "C", DIM, 13, "end"), txt(add(D, [10, -4]), "D", DIM, 13, "start"), txt(add(E, [-10, -6]), "E", DIM, 13, "end"),
      txt(add(mid(A, B), [0, 18]), "3", DIM, 12.5), txt(add(mid(B, C), [-12, 2]), "5", DIM, 12.5, "end"), txt(add(mid(D, E), [0, -10]), "15", DIM, 12.5), txt(add(B, [16, -18]), "120°", GLD, 11),
      cap(430, 290, "Pentagon ABCDE with AB ∥ CE, BC ∥ AD and AC ∥ DE, angle ABC = 120°, AB = 3, BC = 5 and DE = 15; triangle EBD is shaded." + MM(ok))
    ]);
  })();

  // 2006 AIME II #12: the equilateral triangle in its circle, D and E on the extended sides, F and G.
  PROB["2006-aime-ii-12"] = (() => {
    const k = 17, Q = (x, y) => [24 + k * x, 140 - k * y], u = d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)];
    const A3 = [0, 0], B3 = mul(u(-30), 2 * Math.sqrt(3)), C3 = mul(u(30), 2 * Math.sqrt(3)), D3 = mul(u(-30), 13), E3 = mul(u(30), 11), F3 = add(D3, E3);
    const t = 2 * (F3[0] * 2) / (F3[0] ** 2 + F3[1] ** 2), G3 = mul(F3, t);  // second meeting of line AF with the circle (x − 2)² + y² = 4
    const [A, B, C, D, E, F, G, O] = [A3, B3, C3, D3, E3, F3, G3, [2, 0]].map(q => Q(...q));
    const ok = Math.abs(Math.hypot(G3[0] - 2, G3[1]) - 2) < 1e-9 && Math.abs(Math.hypot(B3[0] - 2, B3[1]) - 2) < 1e-9;
    return wrap(430, 290, [
      circ(O, 2 * k, DIM, 1.8), seg(A, D, DIM, 1.8), seg(A, E, DIM, 1.8), seg(B, C, DIM, 1.8), seg(D, F, FNT, 1.5, "5 4"), seg(E, F, FNT, 1.5, "5 4"), seg(A, F, ACC, 1.6),
      poly([C, B, G], "none", 0, ACCS), ...[A, B, C, D, E, F, G].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(B, [0, 18]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [0, 18]), "D"), txt(add(E, [0, -10]), "E"),
      txt(add(F, [10, 4]), "F", DIM, 13, "start"), txt(add(G, [10, 4]), "G", ACC, 13, "start"),
      txt(add(mid(A, D), [-6, 18]), "13", DIM, 12.5), txt(add(mid(A, E), [-6, -10]), "11", DIM, 12.5),
      cap(430, 290, "Equilateral ABC in a circle of radius 2, AD = 13 along AB and AE = 11 along AC, the parallels through D and E (dashed) meeting at F, and G where AF meets the circle again; triangle CBG is shaded." + MM(ok))
    ]);
  })();

  // 2008 AIME I #2: square AIME and the isosceles triangle GEM on its side EM.
  PROB["2008-aime-i-2"] = (() => {
    const k = 8.4, Q = (x, y) => [215 + k * x, 252 - k * y];  // the altitude 25 is what the area forces
    const E = Q(-5, 0), M = Q(5, 0), I = Q(5, 10), A = Q(-5, 10), G = Q(0, 25), X = lineInt(G, E, A, I), Y = lineInt(G, M, A, I);
    const ok = Math.abs(((10 + dist(X, Y) / k) / 2) * 10 - 80) < 1e-9;
    return wrap(430, 290, [
      poly([E, X, Y, M], "none", 0, ACCS), poly([A, I, M, E], DIM, 2), poly([G, E, M], ACC, 2),
      ...[A, I, M, E, G].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(I, [10, 4]), "I", DIM, 13, "start"), txt(add(M, [10, 14]), "M"), txt(add(E, [-10, 14]), "E"), txt(add(G, [0, -10]), "G", ACC),
      txt(add(mid(E, M), [0, 18]), "10", DIM, 12.5),
      cap(430, 290, "Square AIME of side 10 and isosceles triangle GEM on base EM (blue); the region they share (shaded) has area 80." + MM(ok))
    ]);
  })();

  // 2008 AIME I #14: diameter AB, C beyond A, the tangent CT and the foot P from A.
  PROB["2008-aime-i-14"] = (() => {
    const k = 8, x = 24, Q = (a, b) => [330 + k * a, 160 - k * b];  // O at the origin, C at (−24, 0); one of many positions of C
    const O = Q(0, 0), A = Q(-9, 0), B = Q(9, 0), C = Q(-x, 0), th = Math.acos(9 / x), T = Q(-9 * Math.cos(th), 9 * Math.sin(th)), P = foot(A, C, T);
    const ok = Math.abs(dist(O, T) / k - 9) < 1e-9 && Math.abs((T[0] - O[0]) * (T[0] - C[0]) + (T[1] - O[1]) * (T[1] - C[1])) < 1e-6;
    return wrap(430, 270, [
      circ(O, 9 * k, DIM, 1.8), seg(C, B, DIM, 1.6), seg(C, add(T, mul(sub(T, C), 0.25)), ACC, 1.8), seg(A, P, GLD, 1.6, "5 4"), seg(B, P, GLD, 1.8), seg(O, T, FNT, 1.3, "4 3"),
      rightAngle(P, A, C, 7), rightAngle(T, O, C, 7), ...[O, A, B, C, T, P].map(q => dot(q, DIM, 3.2)),
      txt(add(C, [-10, 14]), "C"), txt(add(A, [-4, 18]), "A"), txt(add(B, [10, 14]), "B"), txt(add(O, [0, 18]), "O"), txt(add(T, [4, -10]), "T"), txt(add(P, [-6, -10]), "P", GLD),
      cap(430, 270, "Circle ω with diameter AB = 18, C on AB extended past A, the tangent CT (blue) and the foot P of the perpendicular from A; BP is gold. C can be anywhere on the ray." + MM(ok))
    ]);
  })();

  // 2009 AIME II #3: rectangle ABCD with AB = 100, E the midpoint of AD and AC ⟂ BE.
  PROB["2009-aime-ii-3"] = (() => {
    const ad = 100 * Math.SQRT2, k = 1.5, Q = (x, y) => [140 + k * x, 250 - k * y];  // AD = 100√2 is what the condition forces
    const A = Q(0, 0), B = Q(100, 0), C = Q(100, ad), D = Q(0, ad), E = Q(0, ad / 2);
    const ok = Math.abs((C[0] - A[0]) * (E[0] - B[0]) + (C[1] - A[1]) * (E[1] - B[1])) < 1e-6;
    const X = lineInt(A, C, B, E);
    return wrap(430, 290, [
      poly([A, B, C, D], DIM, 2), seg(A, C, ACC, 1.8), seg(B, E, GLD, 1.8), rightAngle(X, C, E, 8), ...[A, B, C, D, E].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"), txt(add(E, [-12, 4]), "E", DIM, 13, "end"),
      txt(add(mid(A, B), [0, 18]), "100", DIM, 12.5),
      cap(430, 290, "Rectangle ABCD with AB = 100 and E the midpoint of AD, with AC ⟂ BE." + MM(ok))
    ]);
  })();

  // 2010 AIME II #9: the regular hexagon, its side midpoints, the six segments and the small hexagon.
  PROB["2010-aime-ii-9"] = (() => {
    const O = [215, 132], R = 112, names = "ABCDEF".split(""), V = names.map((_, i) => onC(O, R, 180 + 60 * i)), Mds = V.map((v, i) => mid(v, V[(i + 1) % 6]));
    const segs = V.map((v, i) => [v, Mds[(i + 1) % 6]]);  // A to H (midpoint of BC), B to I, …
    const inner = segs.map((sg, i) => lineInt(sg[0], sg[1], segs[(i + 5) % 6][0], segs[(i + 5) % 6][1]));
    const side = dist(inner[0], inner[1]), ok = Math.abs(side / R - 4 / Math.sqrt(7) / 2) < 1e-9;
    const mnames = "GHIJKL".split("");
    return wrap(430, 290, [
      poly(inner, "none", 0, ACCS), poly(V, DIM, 2), ...segs.map(([p, q]) => seg(p, q, ACC, 1.4)),
      ...V.map(q => dot(q, DIM, 3.2)), ...Mds.map(q => dot(q, DIM, 2.6)),
      ...V.map((q, i) => txt(add(q, mul(norm(sub(q, O)), 15)), names[i], DIM, 13)), ...Mds.map((q, i) => txt(add(q, mul(norm(sub(q, O)), 14)), mnames[i], DIM, 11.5)),
      cap(430, 290, "Regular hexagon ABCDEF with side midpoints G to L. The segments AH, BI, CJ, DK, EL, FG (blue) bound the smaller regular hexagon (shaded)." + MM(ok))
    ]);
  })();

  // 2013 AIME I #13: triangle AB₀C₀ (12, 17, 25) and the nested similar triangles.
  PROB["2013-aime-i-13"] = (() => {
    const k = 15, Q = (x, y) => [28 + k * x, 220 - k * y], r = 336 / 625;
    const B0 = [9.6, 7.2], C0 = [25, 0], Bs = [B0], Cs = [C0];
    for (let n = 1; n <= 6; n++) { Bs.push(mul(Bs[n - 1], r)); Cs.push(mul(Cs[n - 1], r)); }
    const L = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1]);
    const ok = Math.abs(L(B0, C0) - 17) < 1e-9 && Math.abs(L(B0, [0, 0]) - 12) < 1e-9 && Math.abs(L(Cs[1], C0) - 289 / 25) < 1e-9;
    const P = q => Q(...q);
    return wrap(430, 290, [
      ...[1, 2, 3, 4, 5, 6].map(n => poly([P(Bs[n - 1]), P(Cs[n]), P(Bs[n])], "none", 0, ACCS)),
      poly([Q(0, 0), P(B0), P(C0)], DIM, 2), ...[1, 2, 3, 4].map(n => seg(P(Bs[n]), P(Cs[n]), FNT, 1.3)), ...[1, 2, 3, 4].map(n => seg(P(Bs[n - 1]), P(Cs[n]), FNT, 1.3)),
      dot(Q(0, 0), DIM, 3.4), dot(P(B0), DIM, 3.4), dot(P(C0), DIM, 3.4), dot(P(Bs[1]), DIM, 3), dot(P(Cs[1]), DIM, 3),
      txt(add(Q(0, 0), [-10, 14]), "A"), txt(add(P(B0), [0, -10]), subT("B", "0")), txt(add(P(C0), [10, 14]), subT("C", "0")), txt(add(P(Bs[1]), [-8, -8]), subT("B", "1"), DIM, 12, "end"), txt(add(P(Cs[1]), [0, 18]), subT("C", "1"), DIM, 12),
      txt(add(lerp(Q(0, 0), P(B0), 0.8), [-12, -2]), "12", DIM, 12.5, "end"), txt(add(mid(P(B0), P(C0)), [12, -4]), "17", DIM, 12.5, "start"),
      cap(430, 290, "Triangle AB₀C₀ with AB₀ = 12, B₀C₀ = 17 and C₀A = 25, and the points Bₙ, Cₙ closing in on A; the triangles Bₙ₋₁CₙBₙ are shaded." + MM(ok))
    ]);
  })();

  // 2013 AIME II #10: the circle of radius √13, the point A, the nearest point B and one line through A.
  PROB["2013-aime-ii-10"] = (() => {
    const r = Math.sqrt(13), k = 22, Q = (x, y) => [118 + k * x, 140 - k * y], a = 4 + r, tilt = 0.32;
    const O = Q(0, 0), A = Q(a, 0), B = Q(r, 0), dir = [-Math.cos(tilt), Math.sin(tilt)];
    const ints = circleLineInts(O, r * k, A, add(A, [dir[0], -dir[1]]));
    const ok = ints.length === 2 && Math.abs(dist(O, ints[0]) / k - r) < 1e-9;
    const [K, Lp] = ints;
    return wrap(430, 290, [
      circ(O, r * k, DIM, 1.8), seg(O, A, FNT, 1.4), seg(A, dist(A, K) > dist(A, Lp) ? K : Lp, ACC, 1.6), poly([B, K, Lp], "none", 0, ACCS), poly([B, K, Lp], GLD, 1.4),
      ...[O, A, B, K, Lp].map(q => dot(q, DIM, 3.2)),
      txt(add(O, [0, 18]), "O"), txt(add(A, [10, 14]), "A"), txt(add(B, [8, 16]), "B"), txt(add(K, [0, -10]), "K"), txt(add(Lp, [0, -10]), "L"),
      txt(add(mid(B, A), [0, 16]), "4", DIM, 12.5), txt(add(mid(O, B), [0, 16]), "√13", DIM, 12.5),
      cap(430, 290, "The circle of radius √13 about O, the point A at distance 4 + √13, the nearest point B, and one line through A meeting the circle at K and L; triangle BKL is shaded." + MM(ok))
    ]);
  })();

  // 2015 AIME II #7: triangle ABC (12, 25, 17) and a rectangle PQRS standing on BC.
  PROB["2015-aime-ii-7"] = (() => {
    const k = 15, Q0 = (x, y) => [28 + k * x, 232 - k * y], t = 3.2;
    const B = Q0(0, 0), C = Q0(25, 0), A = Q0(9.6, 7.2), P = lineInt(Q0(0, t), Q0(25, t), A, B), Qq = lineInt(Q0(0, t), Q0(25, t), A, C);
    const S = [P[0], B[1]], R = [Qq[0], B[1]];
    const ok = Math.abs(dist(A, B) / k - 12) < 1e-9 && Math.abs(dist(A, C) / k - 17) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), poly([P, Qq, R, S], ACC, 1.8, ACCS), ...[A, B, C, P, Qq, R, S].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(P, [-10, -4]), "P", DIM, 13, "end"), txt(add(Qq, [10, -4]), "Q", DIM, 13, "start"),
      txt(add(R, [0, 18]), "R"), txt(add(S, [0, 18]), "S"), txt(add(mid(P, Qq), [0, -8]), "w", ACC, 13),
      txt(add(lerp(A, B, 0.3), [-12, 0]), "12", DIM, 12.5, "end"), txt(add(lerp(A, C, 0.3), [12, -4]), "17", DIM, 12.5, "start"), txt(add(mid(B, C), [0, 18]), "25", DIM, 12.5),
      cap(430, 270, "Triangle ABC with AB = 12, BC = 25, CA = 17 and a rectangle PQRS with P on AB, Q on AC and R, S on BC; PQ = w." + MM(ok))
    ]);
  })();

  // 2015 AIME II #11: the circumcircle, O, the line through O perpendicular to OB, and P, Q.
  PROB["2015-aime-ii-11"] = (() => {
    // R = 3 and sin A = 2/3 are what BC = 4 and BQ = 4.5 force.
    const k = 38, O = [215, 150], r = 3 * k, aBC = 2 * Math.asin(2 / 3) * 180 / Math.PI, aAB = 2 * Math.asin(5 / 6) * 180 / Math.PI;
    const B = onC(O, r, 150), C = onC(O, r, 150 - aBC), A = onC(O, r, 150 + aAB), u = perp(norm(sub(B, O)));
    const P = lineInt(O, add(O, u), A, B), Qq = lineInt(O, add(O, u), B, C);
    const ok = Math.abs(dist(A, B) / k - 5) < 1e-9 && Math.abs(dist(B, C) / k - 4) < 1e-9 && Math.abs(dist(B, Qq) / k - 4.5) < 1e-9;
    return wrap(430, 300, [
      circ(O, r, FNT, 1.5), poly([A, B, C], DIM, 2), seg(B, Qq, DIM, 1.4, "4 3"), seg(O, B, FNT, 1.4), seg(P, Qq, ACC, 1.8), rightAngle(O, B, Qq, 8),
      ...[A, B, C, O, P, Qq].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-12, 4]), "B", DIM, 13, "end"), txt(add(C, [6, 16]), "C"), txt(add(O, [-4, 16]), "O"), txt(add(P, [-10, -6]), "P", ACC, 13, "end"), txt(add(Qq, [10, 4]), "Q", ACC, 13, "start"),
      cap(430, 300, "Acute triangle ABC (AB = 5, BC = 4) in its circumcircle with center O. The line through O perpendicular to OB (blue) meets AB at P and BC extended at Q, with BQ = 4.5." + MM(ok))
    ]);
  })();

  // 2016 AIME II #7: the three squares, ABCD, IJKL inscribed in it, and EFGH inscribed in IJKL.
  PROB["2016-aime-ii-7"] = (() => {
    const O = [215, 138], S = 220, th = 25 * Math.PI / 180, q = S / (Math.cos(th) + Math.sin(th)), e = q / (Math.cos(th) + Math.sin(th));
    const sq = (h, rot) => [0, 1, 2, 3].map(i => { const t = rot + Math.PI / 4 + i * Math.PI / 2; return add(O, [h / Math.SQRT2 * Math.cos(t), h / Math.SQRT2 * Math.sin(t)]); });
    const big = sq(S, 0), mid4 = sq(q, th), small = sq(e, 0);
    const ok = mid4.every(p => Math.abs(Math.max(Math.abs(p[0] - O[0]), Math.abs(p[1] - O[1])) - S / 2) < 1e-6) && small.every(p => true);
    return wrap(430, 290, [
      poly(big, DIM, 2), poly(mid4, ACC, 1.8), poly(small, GLD, 1.8),
      cap(430, 290, "Square ABCD (gray), the square IJKL with a vertex on each side of it (blue), and the square EFGH parallel to ABCD with its vertices on the sides of IJKL (gold), all with one center." + MM(ok))
    ]);
  })();

  // 2018 AIME I #4: the isosceles triangle with AD = DE = EC.
  PROB["2018-aime-i-4"] = (() => {
    const k = 17, Q = (x, y) => [215 + k * x, 240 - k * y], x = 250 / 39;  // AD is the length the condition forces
    const A = Q(0, 8), B = Q(-6, 0), C = Q(6, 0), D = lerp(A, B, x / 10), E = lerp(A, C, (10 - x) / 10);
    const ok = Math.abs(dist(D, E) / k - x) < 1e-9 && Math.abs(dist(E, C) / k - x) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(D, E, ACC, 2), ticksOn(A, D, 1, ACC), ticksOn(D, E, 1, ACC), ticksOn(E, C, 1, ACC),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [-12, 0]), "D", DIM, 13, "end"), txt(add(E, [12, 0]), "E", DIM, 13, "start"),
      txt(add(mid(B, C), [0, 18]), "12", DIM, 12.5),
      cap(430, 270, "Triangle ABC with AB = AC = 10 and BC = 12, D on AB and E on AC with AD = DE = EC (one tick each)." + MM(ok))
    ]);
  })();

  // 2018 AIME II #7: triangle ABC and a few of the parallels that cut it into equal areas.
  PROB["2018-aime-ii-7"] = (() => {
    const k = 23, Q = (x, y) => [100 + k * x, 250 - k * y], b = 5 * Math.sqrt(3);
    const ax = (81 + 75 - 144) / (2 * b), ay = Math.sqrt(81 - ax * ax);  // A is 9 from B and 12 from C
    const B = Q(0, 0), C = Q(b, 0), A = Q(ax, ay);
    const ok = Math.abs(dist(A, B) / k - 9) < 1e-9 && Math.abs(dist(A, C) / k - 12) < 1e-9;
    const cuts = [1, 2, 3, 4, 5, 6, 7].map(j => Math.sqrt(j / 8)).map(f => [lerp(A, B, f), lerp(A, C, f)]);
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), ...cuts.map(([u, w]) => seg(u, w, ACC, 1.4)), ...[A, B, C].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"),
      txt(add(mid(A, B), [-12, 0]), "9", DIM, 12.5, "end"), txt(add(mid(A, C), [12, 0]), "12", DIM, 12.5, "start"), txt(add(mid(B, C), [0, 18]), "5√3", DIM, 12.5),
      cap(430, 290, "Triangle ABC with AB = 9, BC = 5√3 and AC = 12, cut by segments parallel to BC into regions of equal area; eight regions stand in for the problem's 2450." + MM(ok))
    ]);
  })();

  // 2019 AIME II #7: triangle ABC and the three lines parallel to its sides.
  PROB["2019-aime-ii-7"] = (() => {
    const k = 1.1, Q = (x, y) => [100 + k * x, 220 - k * y], cx = (220 * 220 + 120 * 120 - 180 * 180) / 440, cy = Math.sqrt(120 * 120 - cx * cx);
    const B = Q(0, 0), C = Q(220, 0), A = Q(cx, cy);
    const lineAt = (V, X, Y, f) => [lerp(V, X, f), lerp(V, Y, f)];  // the segment cutting off the corner at V with ratio f
    const lA = lineAt(A, B, C, 1 / 4), lB = lineAt(B, C, A, 1 / 4), lC = lineAt(C, A, B, 1 / 8);
    const ok = Math.abs(dist(...lA) / k - 55) < 1e-9 && Math.abs(dist(...lB) / k - 45) < 1e-9 && Math.abs(dist(...lC) / k - 15) < 1e-9;
    const ext = ([u, w], a, b) => seg(add(u, mul(sub(u, w), a)), add(w, mul(sub(w, u), b)), FNT, 1.2, "4 3");
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), ext(lA, 0.6, 0.6), ext(lB, 0.5, 0.5), ext(lC, 1.4, 1.4),
      ...[lA, lB, lC].map(([u, w]) => seg(u, w, ACC, 2)), ...[A, B, C].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"),
      txt(add(mid(...lA), [0, 16]), "55", ACC, 12), txt(add(mid(...lB), [14, -2]), "45", ACC, 12, "start"), txt(add(mid(...lC), [-16, 0]), "15", ACC, 12, "end"),
      cap(430, 290, "Triangle ABC (AB = 120, BC = 220, AC = 180) and the lines parallel to BC, AC and AB whose pieces inside it (blue) have lengths 55, 45 and 15. The question is about the triangle these three lines (dashed) form." + MM(ok))
    ]);
  })();

  // 2022 AIME II #7: the circles of radii 6 and 24 and their three common tangents.
  PROB["2022-aime-ii-7"] = (() => {
    const k = 3.3, Q = (x, y) => [50 + k * x, 140 - k * y];
    const X = Q(0, 0), O1 = Q(10, 0), O2 = Q(40, 0), T = Q(16, 0), tn = 3 / 4;
    const U1 = Q(16, 12), U2 = Q(16, -12);
    const ok = Math.abs(dist(O1, foot(O1, X, U1)) / k - 6) < 1e-9 && Math.abs(dist(O2, foot(O2, X, U1)) / k - 24) < 1e-9;
    return wrap(430, 290, [
      poly([X, U1, U2], "none", 0, ACCS), circ(O1, 6 * k, ACC, 1.8), circ(O2, 24 * k, ACC, 1.8),
      seg(X, Q(84, 63), DIM, 1.6), seg(X, Q(84, -63), DIM, 1.6), seg(Q(16, -30), Q(16, 30), DIM, 1.6),
      dot(O1, ACC, 3), dot(O2, ACC, 3), dot(T, DIM, 3),
      txt(add(O1, [0, 14]), "6", ACC, 12), txt(add(O2, [0, 14]), "24", ACC, 12),
      cap(430, 290, "Circles of radii 6 and 24 touching externally, with their two external common tangents and the internal one; the triangle they bound is shaded." + MM(ok && tn === 0.75))
    ]);
  })();

  // 2023 AIME II #3: the isosceles right triangle and the point P with three equal angles.
  PROB["2023-aime-ii-3"] = (() => {
    const s5 = Math.sqrt(500), k = 9.4, Q = (x, y) => [118 + k * x, 250 - k * y];  // AC² = 500 and tan θ = 1/2 are what the conditions force
    const A = Q(0, 0), B = Q(s5, 0), C = Q(0, s5), P = Q(20 / Math.sqrt(5), 10 / Math.sqrt(5));
    const ang = (X, Vv, Y) => Math.acos(((X[0] - Vv[0]) * (Y[0] - Vv[0]) + (X[1] - Vv[1]) * (Y[1] - Vv[1])) / (dist(X, Vv) * dist(Y, Vv)));
    const ok = Math.abs(ang(P, A, B) - ang(P, B, C)) < 1e-9 && Math.abs(ang(P, B, C) - ang(P, C, A)) < 1e-9 && Math.abs(dist(A, P) / k - 10) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), rightAngle(A, B, C, 10), seg(A, P, ACC, 1.8), seg(B, P, FNT, 1.5), seg(C, P, FNT, 1.5),
      angleArc(A, B, P, 30, GLD), angleArc(B, C, P, 30, GLD), angleArc(C, A, P, 30, GLD), ...[A, B, C, P].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [-10, -4]), "C"), txt(add(P, [10, -6]), "P", DIM, 13, "start"), txt(add(mid(A, P), [2, 14]), "10", ACC, 12),
      cap(430, 290, "Isosceles right triangle ABC (right angle at A) and the point P inside it with angle PAB = angle PBC = angle PCA (gold); AP = 10." + MM(ok))
    ]);
  })();

  // 2024 AIME II #5: the triangle 200, 240, 300 on the lines AB, CD, EF, and the hexagon.
  PROB["2024-aime-ii-5"] = (() => {
    const a = 200, b = 240, c = 300, s = 80, k = 0.95;  // s is the side the problem forces
    const xz = a, cosX = (a * a + b * b - c * c) / (2 * a * b);
    const X3 = [0, 0], Z3 = [a, 0], Y3 = [b * cosX, b * Math.sqrt(1 - cosX * cosX)];
    const Q = q => [110 + k * q[0], 268 - k * q[1]], [X, Y, Z] = [X3, Y3, Z3].map(Q);
    const Bp = lerp(X, Z, s / c), Cp = lerp(X, Y, s / c), Dp = lerp(Y, X, s / a), Ep = lerp(Y, Z, s / a), Fp = lerp(Z, Y, s / b), Ap = lerp(Z, X, s / b);
    const hex = [Ap, Bp, Cp, Dp, Ep, Fp], Ls = hex.map((p, i) => dist(p, hex[(i + 1) % 6]) / k);
    const ok = Ls.every(x => Math.abs(x - s) < 1e-6);
    return wrap(430, 300, [
      poly([X, Y, Z], FNT, 1.5, "none", "5 4"), poly(hex, ACC, 2, ACCS), ...hex.map(q => dot(q, ACC, 3.2)),
      ...[["A", Ap, [4, 16]], ["B", Bp, [-4, 16]], ["C", Cp, [-12, 0]], ["D", Dp, [-12, 0]], ["E", Ep, [12, 0]], ["F", Fp, [12, 0]]].map(([n, p, d]) => txt(add(p, d), n, ACC, 13)),
      txt(add(mid(X, Z), [0, 18]), "200", DIM, 12), txt(add(mid(X, Y), [-14, 0]), "240", DIM, 12, "end"), txt(add(mid(Y, Z), [14, 0]), "300", DIM, 12, "start"),
      cap(430, 300, "The convex equilateral hexagon ABCDEF with opposite sides parallel, inside the triangle (dashed) formed by extending AB, CD and EF, with sides 200, 240 and 300." + MM(ok))
    ]);
  })();

  // 2011 AIME I #4: triangle ABC, the bisectors AL and BK, and the feet M and N from C.
  PROB["2011-aime-i-4"] = (() => {
    const k = 2.05, Q = (x, y) => [80 + k * x, 250 - k * y], ax = 16336 / 240, ay = Math.sqrt(125 * 125 - ax * ax);
    const B = Q(0, 0), C = Q(120, 0), A = Q(ax, ay);
    const L = lerp(B, C, 125 / (125 + 117)), K = lerp(A, C, 125 / (125 + 120)), M = foot(C, B, K), N = foot(C, A, L);
    const ok = Math.abs(dist(A, C) / k - 117) < 1e-9 && Math.abs(dist(M, N) / k - 56) < 1e-6;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), seg(A, L, FNT, 1.5), seg(B, K, FNT, 1.5), seg(C, M, ACC, 1.5, "5 4"), seg(C, N, ACC, 1.5, "5 4"), seg(M, N, GLD, 2),
      rightAngle(M, C, K, 7), rightAngle(N, C, L, 7), ...[A, B, C, K, L, M, N].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(L, [0, 18]), "L"), txt(add(K, [10, -4]), "K", DIM, 13, "start"),
      txt(add(M, [-10, -6]), "M", DIM, 13, "end"), txt(add(N, [-4, -10]), "N", DIM, 13, "end"),
      txt(add(mid(A, B), [-14, 0]), "125", DIM, 12, "end"), txt(add(lerp(A, C, 0.25), [12, 0]), "117", DIM, 12, "start"), txt(add(lerp(B, C, 0.25), [0, 18]), "120", DIM, 12),
      cap(430, 290, "Triangle ABC with AB = 125, AC = 117, BC = 120, the bisectors AL and BK, and the feet M and N of the perpendiculars from C to BK and AL; MN is gold." + MM(ok))
    ]);
  })();

  // 2002 AIME I #13: the medians AD and CE, and CE extended to F on the circumcircle.
  PROB["2002-aime-i-13"] = (() => {
    const k = 7.2, Q = (x, y) => [130 + k * x, 204 - k * y], cx = 90 / 48, cy = Math.sqrt(630 - cx * cx);  // BC² = 1116 and CA² = 630 from the medians
    const A = Q(0, 0), B = Q(24, 0), C = Q(cx, cy), D = mid(B, C), E = mid(A, B);
    const O = lineInt(mid(A, B), add(mid(A, B), perp(sub(B, A))), mid(A, C), add(mid(A, C), perp(sub(C, A)))), R = dist(O, A);
    const F = circleLineInts(O, R, C, E).sort((u, w) => dist(w, C) - dist(u, C))[0];
    const ok = Math.abs(dist(A, D) / k - 18) < 1e-9 && Math.abs(dist(C, E) / k - 27) < 1e-9;
    return wrap(430, 290, [
      circ(O, R, FNT, 1.5), poly([A, B, C], DIM, 2), seg(A, D, ACC, 1.6), seg(C, F, ACC, 1.6), poly([A, F, B], "none", 0, ACCS),
      ...[A, B, C, D, E, F].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-12, 4]), "A", DIM, 13, "end"), txt(add(B, [12, 4]), "B", DIM, 13, "start"), txt(add(C, [0, -10]), "C"), txt(add(D, [10, -4]), "D", DIM, 13, "start"),
      txt(add(E, [8, -8]), "E", DIM, 13, "start"), txt(add(F, [0, 18]), "F"), txt(add(mid(A, E), [0, -8]), "24", DIM, 12),
      cap(430, 290, "Triangle ABC with medians AD = 18 and CE = 27 and AB = 24; CE extended meets the circumcircle at F, and triangle AFB is shaded." + MM(ok))
    ]);
  })();

  // 2003 AIME II #6: the 13-14-15 triangle and its image under the half-turn about the centroid.
  PROB["2003-aime-ii-6"] = (() => {
    const k = 13, Q = (x, y) => [124 + k * x, 210 - k * y];
    const B = Q(0, 0), C = Q(14, 0), A = Q(5, 12), G = mul(add(add(A, B), C), 1 / 3), rot = P => sub(mul(G, 2), P);
    const [A2, B2, C2] = [A, B, C].map(rot);
    const ok = Math.abs(dist(A, B) / k - 13) < 1e-9 && Math.abs(dist(A, C) / k - 15) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2, ACCS), poly([A2, B2, C2], ACC, 2, ACCS), dot(G, GLD, 3.4), ...[A, B, C, A2, B2, C2].map(q => dot(q, DIM, 3)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(A2, [0, 18]), "A′", ACC), txt(add(B2, [10, -4]), "B′", ACC, 13, "start"), txt(add(C2, [-10, -4]), "C′", ACC, 13, "end"),
      txt(add(G, [8, 4]), "G", GLD, 13, "start"),
      cap(430, 290, "Triangle ABC with AB = 13, BC = 14, AC = 15 and its image A′B′C′ (blue) under a half-turn about the centroid G." + MM(ok))
    ]);
  })();

  // 2021 Fall AMC 10B #11: the hexagon in its circle and the six arcs reflected over its sides.
  PROB["2021-fall-amc-10b-11"] = (() => {
    const O = [215, 138], r = 110, V = [0, 1, 2, 3, 4, 5].map(i => onC(O, r, 60 * i));
    const arcPts = (i, refl) => Array.from({ length: 31 }, (_, j) => {
      const P = onC(O, r, 60 * i + 2 * j), M = mid(V[i], V[(i + 1) % 6]);
      if (!refl) return P;
      const d = norm(sub(V[(i + 1) % 6], V[i])), w = sub(P, M), along = mul(d, w[0] * d[0] + w[1] * d[1]);
      return add(M, sub(mul(along, 2), w));
    });
    const ok = Math.abs(dist(V[0], V[1]) - r) < 1e-9;
    const region = [].concat(...[0, 1, 2, 3, 4, 5].map(i => arcPts(i, true)));
    return wrap(430, 290, [
      poly(region, "none", 0, ACCS), circ(O, r, FNT, 1.4, "none", "4 3"), poly(V, DIM, 2),
      ...[0, 1, 2, 3, 4, 5].map(i => pline(arcPts(i, true), ACC, 1.8)), ...V.map(q => dot(q, DIM, 3)),
      txt(add(mid(V[4], V[5]), [0, -9]), "1", DIM, 12.5),
      cap(430, 290, "A regular hexagon of side 1 in its circle (dashed). Each arc cut off by a side is reflected over that side (blue); the region the six reflected arcs bound is shaded." + MM(ok))
    ]);
  })();

  // 1992 AIME #14: triangle ABC with the cevians AA′, BB′, CC′ through O.
  PROB["1992-aime-14"] = (() => {
    const A = [150, 40], B = [60, 240], C = [380, 240], O = [190, 165];
    const A1 = lineInt(A, O, B, C), B1 = lineInt(B, O, A, C), C1 = lineInt(C, O, A, B), ok = A1[1] > 239 && B1[0] > 150;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), seg(A, A1, ACC, 1.6), seg(B, B1, ACC, 1.6), seg(C, C1, ACC, 1.6), ...[A, B, C, A1, B1, C1, O].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(A1, [0, 18]), "A′"), txt(add(B1, [10, -4]), "B′", DIM, 13, "start"),
      txt(add(C1, [-10, -4]), "C′", DIM, 13, "end"), txt(add(O, [10, 12]), "O", ACC, 13, "start"),
      cap(430, 290, "Triangle ABC with A′, B′, C′ on its sides and the cevians AA′, BB′, CC′ (blue) meeting at O." + MM(ok))
    ]);
  })();

  // 1997 AIME #6: a regular n-gon, the equilateral triangle on A₁A₂ outside it, and the point B.
  PROB["1997-aime-6"] = (() => {
    const n = 12, O = [215, 118], r = 88, V = Array.from({ length: n }, (_, i) => onC(O, r, 90 + 360 * i / n));
    const A1 = V[0], A2 = V[1], An = V[n - 1], d = sub(A2, A1), Bp = add(mid(A1, A2), mul(perp(norm(d)), -Math.sqrt(3) / 2 * dist(A1, A2)));
    const Bq = dist(Bp, O) > dist(mid(A1, A2), O) ? Bp : add(mid(A1, A2), mul(perp(norm(d)), Math.sqrt(3) / 2 * dist(A1, A2)));
    const ok = Math.abs(dist(Bq, A1) - dist(A1, A2)) < 1e-9 && dist(Bq, O) > r;
    return wrap(430, 290, [
      poly(V, DIM, 2), poly([A1, A2, Bq], ACC, 1.8, ACCS), seg(An, A1, GLD, 2.2), seg(A1, Bq, GLD, 2.2, "6 4"),
      ...[A1, A2, An, Bq].map(q => dot(q, DIM, 3.4)),
      txt(add(A1, [0, -10]), subT("A", "1")), txt(add(A2, [-12, -4]), subT("A", "2"), DIM, 13, "end"), txt(add(An, [12, -4]), subT("A", "n"), DIM, 13, "start"), txt(add(Bq, [-8, -8]), "B", ACC, 13, "end"),
      cap(430, 290, "A regular n-gon (drawn with n = 12) and the equilateral triangle A₁A₂B outside it. The question is when Aₙ, A₁, B (gold) can be consecutive vertices of another regular polygon." + MM(ok))
    ]);
  })();

  // 2019 AIME II #13: the regular octagon in a circle of area 1 and the point P.
  PROB["2019-aime-ii-13"] = (() => {
    const O = [215, 142], r = 118, V = Array.from({ length: 8 }, (_, i) => onC(O, r, 112.5 + 45 * i)), P = add(O, [-14, 22]);
    const ok = Math.abs(dist(V[0], V[1]) - 2 * r * Math.sin(Math.PI / 8)) < 1e-9;
    const reg = (i, c) => [poly([P, V[i], V[(i + 1) % 8]], c, 1.6, c === ACC ? ACCS : GLDS)];
    return wrap(430, 300, [
      circ(O, r, DIM, 1.8), poly(V, FNT, 1.4), ...reg(0, ACC), ...reg(2, ACC), ...reg(5, GLD),
      ...V.map(q => dot(q, DIM, 3)), dot(P, DIM, 3.4),
      ...V.map((q, i) => txt(add(q, mul(norm(sub(q, O)), 15)), subT("A", String(i + 1)), DIM, 12.5)), txt(add(P, [8, 14]), "P", DIM, 13, "start"),
      cap(430, 300, "The regular octagon in a circle of area 1 and a point P inside. Each region bounded by P, two adjacent vertices and the arc between them is a triangle (shaded) plus a circular segment; the two blue ones have areas 1/7 and 1/9." + MM(ok))
    ]);
  })();

  // 2024 AMC 10A #14: the equilateral triangle on ℓ and the circle in the 120° angle at its vertex.
  PROB["2024-amc-10a-14"] = (() => {
    const k = 6.6, Q = (x, y) => [150 + k * x, 228 - k * y], sd = 16 * Math.sqrt(3);
    const V = Q(0, 0), W = Q(sd, 0), Ap = Q(sd / 2, 24), O = Q(-4 * Math.sqrt(3), 12), T1 = Q(-4 * Math.sqrt(3), 0), T2 = foot(O, V, Ap);
    const ok = Math.abs(dist(O, T2) / k - 12) < 1e-9 && Math.abs(dist(Ap, T1) - dist(Ap, T1)) < 1e-9;
    const arc = Array.from({ length: 21 }, (_, i) => { const a1 = Math.atan2(T1[1] - O[1], T1[0] - O[0]), a2 = Math.atan2(T2[1] - O[1], T2[0] - O[0]);
      let d = a2 - a1; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const a = a1 + d * i / 20; return add(O, [12 * k * Math.cos(a), 12 * k * Math.sin(a)]); });
    return wrap(430, 270, [
      poly([V, ...arc], "none", 0, ACCS), seg(Q(-24, 0), Q(36, 0), DIM, 1.8), poly([V, W, Ap], DIM, 2), circ(O, 12 * k, ACC, 1.8),
      seg(Ap, Q(sd / 2, 0), FNT, 1.3, "4 3"), dot(O, ACC, 3),
      txt(add(Q(sd / 2, 12), [8, 0]), "24", DIM, 12.5, "start"), txt(add(mid(O, T1), [-8, 0]), "12", ACC, 12.5, "end"), txt(add(Q(34, 0), [0, 16]), "ℓ", DIM, 14),
      cap(430, 270, "An equilateral triangle of height 24 on line ℓ and a circle of radius 12 touching ℓ and the triangle; the region between them is shaded." + MM(ok))
    ]);
  })();

  // 1998 AIME #12: the equilateral triangle, its medial triangle DEF, and P, Q, R.
  PROB["1998-aime-12"] = (() => {
    const k = 105, Q0 = (x, y) => [110 + k * x, 250 - k * y], x = (Math.sqrt(5) - 1) / 2;
    const A = Q0(0, 0), B = Q0(2, 0), C = Q0(1, Math.sqrt(3)), D = mid(B, C), E = mid(C, A), F = mid(A, B);
    const Qq = lerp(E, F, x), Rr = lerp(F, D, x), Pp = lerp(D, E, x);
    const cr = (u, v, w) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]);
    const ok = Math.abs(cr(C, Pp, Qq)) < 1e-6 && Math.abs(cr(A, Qq, Rr)) < 1e-6 && Math.abs(cr(B, Rr, Pp)) < 1e-6;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), poly([D, E, F], FNT, 1.5), seg(C, Qq, ACC, 1.4), seg(A, Rr, ACC, 1.4), seg(B, Pp, ACC, 1.4), poly([Pp, Qq, Rr], GLD, 1.8, GLDS),
      ...[A, B, C, D, E, F, Pp, Qq, Rr].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [10, -4]), "D", DIM, 13, "start"), txt(add(E, [-10, -4]), "E", DIM, 13, "end"), txt(add(F, [0, 18]), "F"),
      txt(add(Pp, [4, -10]), "P", GLD), txt(add(Qq, [-12, 4]), "Q", GLD, 13, "end"), txt(add(Rr, [10, 10]), "R", GLD, 13, "start"),
      cap(430, 290, "Equilateral ABC with midpoints D, E, F, and P on DE, Q on EF, R on FD such that P is on CQ, Q on AR and R on BP; triangle PQR is gold." + MM(ok))
    ]);
  })();

  // 2003 AIME I #10: the isosceles triangle with the 106° apex and the point M.
  PROB["2003-aime-i-10"] = (() => {
    const r = Math.PI / 180, C = [215, 60], L = 230, A = add(C, [-L * Math.sin(53 * r), L * Math.cos(53 * r)]), B = add(C, [L * Math.sin(53 * r), L * Math.cos(53 * r)]);
    const rotv = (v, d) => [v[0] * Math.cos(d * r) - v[1] * Math.sin(d * r), v[0] * Math.sin(d * r) + v[1] * Math.cos(d * r)];
    const M = lineInt(A, add(A, rotv(sub(C, A), 7)), C, add(C, rotv(sub(A, C), -23)));
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) / r;
    const ok = Math.abs(ang(M, A, C) - 7) < 1e-6 && Math.abs(ang(M, C, A) - 23) < 1e-6 && Math.abs(ang(A, C, B) - 106) < 1e-6;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, M, ACC, 1.6), seg(C, M, ACC, 1.6), seg(B, M, FNT, 1.4, "5 4"), ...[A, B, C, M].map(q => dot(q, DIM, 3.4)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(M, [0, 18]), "M"),
      txt(add(C, [0, 30]), "106°", DIM, 11), txt(add(A, [44, -4]), "7°", ACC, 11), txt(add(C, [-11, 48]), "23°", ACC, 11),
      cap(430, 270, "Isosceles triangle ABC with AC = BC and angle ACB = 106°, and the point M with angle MAC = 7° and angle MCA = 23°." + MM(ok))
    ]);
  })();

  // 2005 AIME I #1: the ring of six circles inside the circle of radius 30.
  PROB["2005-aime-i-1"] = (() => {
    const O = [215, 140], k = 3.9, small = [0, 1, 2, 3, 4, 5].map(i => onC(O, 20 * k, 60 * i));
    const ok = Math.abs(dist(small[0], small[1]) - 20 * k) < 1e-9;
    return wrap(430, 290, [
      circ(O, 30 * k, DIM, 2, ACCS), ...small.map(c => circ(c, 10 * k, ACC, 1.8, "var(--bg, #fff)")), ...small.map(c => circ(c, 10 * k, ACC, 1.8)),
      seg(O, onC(O, 30 * k, -30), FNT, 1.3, "4 3"), txt(add(mid(O, onC(O, 30 * k, -30)), [4, -8]), "30", DIM, 12.5),
      cap(430, 290, "Six equal circles in a ring, each touching its two neighbors and the circle of radius 30; the region inside the big circle and outside the six is shaded." + MM(ok))
    ]);
  })();

  // 2007 AIME I #15: the equilateral triangle with D, E, F and the 60° angle at E.
  PROB["2007-aime-i-15"] = (() => {
    const x = (231 - 3 * Math.sqrt(989)) / 10, y = (5 * x - 66) / 3, k = 17, Q = (a, b) => [96 + k * a, 250 - k * b];  // the smaller of the two possible sides
    const A = Q(0, 0), B = Q(x, 0), C = Q(x / 2, x * Math.sqrt(3) / 2), F = lerp(A, B, 5 / x), D = lerp(C, B, 2 / x), E = lerp(A, C, y / x);
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V)));
    const ok = Math.abs(ang(D, E, F) - Math.PI / 3) < 1e-6;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), poly([D, E, F], ACC, 1.8, ACCS), angleArc(E, F, D, 18, GLD), ...[A, B, C, D, E, F].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [10, -2]), "D", DIM, 13, "start"), txt(add(E, [-10, -2]), "E", DIM, 13, "end"), txt(add(F, [0, 18]), "F"),
      txt(add(mid(A, F), [0, 18]), "5", DIM, 12.5), txt(add(mid(C, D), [10, -4]), "2", DIM, 12.5, "start"), txt(add(E, [20, -14]), "60°", GLD, 11, "start"),
      cap(430, 290, "Equilateral ABC with FA = 5, CD = 2 and E on CA so that angle DEF = 60°; triangle DEF (shaded) has area 14√3. Drawn with the smaller of the two possible sides." + MM(ok))
    ]);
  })();

  // 2010 AIME I #13: the semicircle on AB, the rectangle ABCD and the line ℓ through N, U, T.
  PROB["2010-aime-i-13"] = (() => {
    const h = Math.sqrt(13.5), k = 36, Q = (a, b) => [108 + k * a, 118 - k * b];  // in units of 42; AD = h is what the area ratio forces
    const A = Q(0, 0), B = Q(6, 0), Cc = Q(6, -h), D = Q(0, -h), O = Q(3, 0), N = Q(1.5, 1.5 * Math.sqrt(3)), U = Q(2, 0), T = Q(2 + h / (3 * Math.sqrt(3)), -h);
    const arc = Array.from({ length: 37 }, (_, i) => onC(O, 3 * k, 180 + 5 * i));
    const cr = (u, v, w) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]);
    const ok = Math.abs(dist(A, N) / k - 3) < 1e-9 && Math.abs(cr(N, U, T)) < 1e-6;
    return wrap(430, 290, [
      pline(arc, DIM, 2), poly([A, B, Cc, D], DIM, 2), seg(add(N, mul(sub(N, T), 0.15)), add(T, mul(sub(T, N), 0.1)), ACC, 1.8),
      ...[A, B, Cc, D, N, U, T].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(B, [10, 4]), "B", DIM, 13, "start"), txt(add(Cc, [10, 14]), "C"), txt(add(D, [-10, 14]), "D"),
      txt(add(N, [-10, -6]), "N", DIM, 13, "end"), txt(add(U, [8, 16]), "U"), txt(add(T, [10, 14]), "T"),
      txt(add(mid(A, U), [0, 16]), "84", DIM, 12), txt(add(mid(U, B), [0, 16]), "168", DIM, 12), txt(add(mid(A, N), [-12, 4]), "126", DIM, 12, "end"),
      cap(430, 290, "The semicircle on AB and the rectangle ABCD on the other side; line ℓ (blue) meets the semicircle at N, AB at U and CD at T, with AU = 84, AN = 126, UB = 168, and cuts the region in the ratio 1 : 2." + MM(ok))
    ]);
  })();

  // 2012 AIME I #13: three concentric circles and the largest equilateral triangle with a vertex on each.
  PROB["2012-aime-i-13"] = (() => {
    const k = 22, O = [205, 140], P = (rr, deg) => onC(O, rr * k, deg);
    const Cc = P(3, 0), B = P(4, -150), s = Math.sqrt(25 + 12 * Math.sqrt(3)) * k;
    const rot = (X, V, d) => { const a = d * Math.PI / 180, w = sub(X, V); return add(V, [w[0] * Math.cos(a) - w[1] * Math.sin(a), w[0] * Math.sin(a) + w[1] * Math.cos(a)]); };
    const cands = [rot(B, Cc, 60), rot(B, Cc, -60)], A = cands.sort((u, w) => Math.abs(dist(u, O) - 5 * k) - Math.abs(dist(w, O) - 5 * k))[0];
    const ok = Math.abs(dist(A, O) - 5 * k) < 1e-6 && Math.abs(dist(B, Cc) - s) < 1e-6;
    return wrap(430, 290, [
      ...[3, 4, 5].map(rr => circ(O, rr * k, FNT, 1.4)), poly([A, B, Cc], ACC, 2, ACCS), dot(O, DIM, 3), ...[A, B, Cc].map(q => dot(q, ACC, 3.2)),
      txt(add(O, [0, 16]), "O"), txt(add(onC(O, 3 * k, 100), [0, 0]), "3", DIM, 11), txt(add(onC(O, 4 * k, 100), [0, 0]), "4", DIM, 11), txt(add(onC(O, 5 * k, 100), [0, 0]), "5", DIM, 11),
      cap(430, 290, "Concentric circles of radii 3, 4 and 5 and an equilateral triangle with one vertex on each (blue), drawn in its largest position." + MM(ok))
    ]);
  })();

  // 2015 AIME I #4: the equilateral triangles on AB and BC and the midpoints M and N.
  PROB["2015-aime-i-4"] = (() => {
    const k = 13, Q = (a, b) => [85 + k * a, 230 - k * b], r3 = Math.sqrt(3);
    const A = Q(0, 0), B = Q(16, 0), C = Q(20, 0), D = Q(8, 8 * r3), E = Q(18, 2 * r3), M = mid(A, E), N = mid(C, D);
    const ok = Math.abs(dist(A, D) / k - 16) < 1e-9 && Math.abs(dist(B, E) / k - 4) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, D], DIM, 2), poly([B, C, E], DIM, 2), seg(A, E, FNT, 1.4), seg(C, D, FNT, 1.4), poly([B, M, N], ACC, 1.8, ACCS),
      ...[A, B, C, D, E, M, N].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [0, 18]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [0, -10]), "D"), txt(add(E, [10, -6]), "E", DIM, 13, "start"),
      txt(add(M, [0, 18]), "M", ACC), txt(add(N, [8, -8]), "N", ACC, 13, "start"), txt(add(mid(A, B), [0, 18]), "16", DIM, 12), txt(add(mid(B, C), [0, 18]), "4", DIM, 12),
      cap(430, 290, "B on AC with AB = 16 and BC = 4, equilateral triangles ABD and BCE on the same side, and M, N the midpoints of AE and CD; triangle BMN is shaded." + MM(ok))
    ]);
  })();

  // 2016 AIME II #14: the equilateral triangle with P above and Q below on the axis through its center.
  PROB["2016-aime-ii-14"] = (() => {
    const R = 200 * Math.sqrt(3), disc = Math.sqrt(900 * 900 - 4 * 120000), p = (900 + disc) / 2, q = (900 - disc) / 2;  // heights the conditions force
    const { Pj, view } = projector([215, 205], 0.2, [1, 0], [0.45, -0.3]);
    const V = { A: [R, 0, 0], B: [R * Math.cos(2 * Math.PI / 3), R * Math.sin(2 * Math.PI / 3), 0], C: [R * Math.cos(4 * Math.PI / 3), R * Math.sin(4 * Math.PI / 3), 0], P: [0, 0, p], Q: [0, 0, -q], O: [0, 0, (p - q) / 2] };
    const L3 = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1], u[2] - w[2]);
    const ok = ["A", "B", "C", "P", "Q"].every(n => Math.abs(L3(V[n], V.O) - 450) < 1e-6) && Math.abs(L3(V.A, V.B) - 600) < 1e-6;
    const P3 = n => Pj(V[n]);
    return wrap(430, 300, [
      poly(["A", "B", "C"].map(P3), DIM, 2, ACCS), seg(P3("P"), P3("Q"), FNT, 1.3, "4 3"),
      ...["A", "B", "C"].map(n => seg(P3("P"), P3(n), ACC, 1.3)), ...["A", "B", "C"].map(n => seg(P3("Q"), P3(n), GLD, 1.3)),
      ...["A", "B", "C", "P", "Q", "O"].map(n => dot(P3(n), DIM, 3)),
      txt(add(P3("A"), [12, 4]), "A", DIM, 13, "start"), txt(add(P3("B"), [-4, -10]), "B"), txt(add(P3("C"), [-12, 6]), "C", DIM, 13, "end"),
      txt(add(P3("P"), [0, -10]), "P", ACC), txt(add(P3("Q"), [0, 18]), "Q", GLD), txt(add(P3("O"), [10, -6]), "O", DIM, 13, "start"),
      cap(430, 300, "Equilateral ABC of side 600 with P above and Q below its plane, each equally far from A, B and C, the planes PAB and QAB at 120°; O is equally far from all five points." + MM(ok))
    ]);
  })();

  // 2022 AIME I #8: the circle of radius 18, its equilateral triangle, the three circles ω_A, ω_B, ω_C.
  PROB["2022-aime-i-8"] = (() => {
    const k = 5.6, O = [215, 145], V = [90, 210, 330].map(d => onC(O, 18 * k, d - 180)), Cs = [90, 210, 330].map(d => onC(O, 6 * k, d));
    const small = [90, 210, 330].map(d => onC(O, (Math.sqrt(117) - 3) * k, d));
    const ok = Math.abs(dist(small[0], Cs[1]) - 12 * k) < 1e-6 && Math.abs(dist(small[0], Cs[2]) - 12 * k) < 1e-6;
    return wrap(430, 300, [
      circ(O, 18 * k, DIM, 1.8), poly(V, DIM, 1.8), ...Cs.map(c => circ(c, 12 * k, ACC, 1.4)), poly(small, GLD, 1.8, GLDS), ...V.map(q => dot(q, DIM, 3)),
      txt(add(V[0], [0, -10]), "A"), txt(add(V[1], [-10, 12]), "B"), txt(add(V[2], [10, 12]), "C"),
      cap(430, 300, "Equilateral ABC in the circle ω of radius 18, and the three circles (blue), each touching two sides and ω. The smaller triangle on their inner meeting points is gold." + MM(ok))
    ]);
  })();

  // 2000 AIME II #6: a trapezoid whose bases differ by 100, its midline and the equal-area segment.
  PROB["2000-aime-ii-6"] = (() => {
    const b = 75, B = 175, h = 110, k = 1.65, Q = (x, y) => [70 + k * x, 238 - k * y];  // drawn with the bases the condition forces
    const A = Q(0, 0), Bp = Q(B, 0), C = Q(40 + b, h), D = Q(40, h), M1 = mid(A, D), M2 = mid(Bp, C);
    const xs = Math.sqrt((b * b + B * B) / 2), t = (B - xs) / (B - b), E1 = lerp(A, D, t), E2 = lerp(Bp, C, t);
    const ok = Math.abs(dist(E1, E2) / k - xs) < 1e-6 && Math.abs(B - b - 100) < 1e-12;
    return wrap(430, 290, [
      poly([A, Bp, C, D], DIM, 2), seg(M1, M2, ACC, 1.8, "5 4"), seg(E1, E2, GLD, 1.8),
      txt(add(mid(M1, M2), [0, -8]), "midline", ACC, 11.5), txt(add(mid(E1, E2), [0, 16]), "x", GLD, 13),
      cap(430, 290, "A trapezoid whose bases differ by 100. The midline (dashed) splits it in the ratio 2 : 3, and the segment x (gold), parallel to the bases, splits it into equal areas." + MM(ok))
    ]);
  })();

  // 2023 AMC 12B #11: one isosceles trapezoid with legs 1 and one base twice the other.
  PROB["2023-amc-12b-11"] = (() => {
    const x = 1.1, h = Math.sqrt(1 - x * x / 4), k = 120, Q = (a, b) => [215 + k * a, 210 - k * b];
    const A = Q(-x, 0), B = Q(x, 0), C = Q(x / 2, h), D = Q(-x / 2, h);
    const ok = Math.abs(dist(B, C) / k - 1) < 1e-9 && Math.abs(dist(A, B) - 2 * dist(C, D)) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C, D], ACC, 2, ACCS), txt(add(mid(B, C), [12, 0]), "1", DIM, 12.5, "start"), txt(add(mid(A, D), [-12, 0]), "1", DIM, 12.5, "end"),
      txt(add(mid(C, D), [0, -10]), "x", DIM, 13), txt(add(mid(A, B), [0, 18]), "2x", DIM, 13),
      cap(430, 270, "One isosceles trapezoid with legs 1 and bases x and 2x; the question asks which x gives the largest area." + MM(ok))
    ]);
  })();

  // 2022 AIME I #3: the isosceles trapezoid (500, 650, legs 333) and the bisector points P, Q.
  PROB["2022-aime-i-3"] = (() => {
    const k = 0.58, h = Math.sqrt(333 * 333 - 75 * 75), Q0 = (x, y) => [27 + k * x, 240 - k * y];
    const D = Q0(0, 0), C = Q0(650, 0), B = Q0(575, h), A = Q0(75, h);
    const bis = (V, X, Y) => add(V, add(norm(sub(X, V)), norm(sub(Y, V))));
    const P = lineInt(A, bis(A, B, D), D, bis(D, C, A)), Qq = lineInt(B, bis(B, A, C), C, bis(C, D, B));
    const ok = Math.abs(dist(P, Qq) / k - 242) < 1e-6;
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), seg(A, P, ACC, 1.5), seg(D, P, ACC, 1.5), seg(B, Qq, ACC, 1.5), seg(C, Qq, ACC, 1.5), seg(mid(A, D), mid(B, C), FNT, 1.2, "4 3"),
      ...[A, B, C, D, P, Qq].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-8, -8]), "A", DIM, 13, "end"), txt(add(B, [8, -8]), "B", DIM, 13, "start"), txt(add(C, [10, 14]), "C"), txt(add(D, [-10, 14]), "D"),
      txt(add(P, [0, -10]), "P", ACC), txt(add(Qq, [0, -10]), "Q", ACC),
      txt(add(mid(A, B), [0, -10]), "500", DIM, 12), txt(add(mid(D, C), [0, 18]), "650", DIM, 12), txt(add(mid(A, D), [-14, 0]), "333", DIM, 12, "end"),
      cap(430, 270, "Isosceles trapezoid with bases AB = 500 and CD = 650 and legs 333; the bisectors at A and D meet at P, those at B and C at Q." + MM(ok))
    ]);
  })();

  // 2021 AIME II #12: the quadrilateral with sides 5, 6, 9, 7 and area 30.
  PROB["2021-aime-ii-12"] = (() => {
    const her = (a, b, c) => { const s2 = (a + b + c) / 2; return Math.sqrt(Math.max(0, s2 * (s2 - a) * (s2 - b) * (s2 - c))); };
    let lo = 4, hi = 11;  // the diagonal AC that makes the area 30 (the area grows with AC on this range)
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (her(5, 6, m) + her(9, 7, m) < 30) lo = m; else hi = m; }
    const e = (lo + hi) / 2, k = 18, Q = (x, y) => [130 + k * x, 120 - k * y];
    const ax = (25 - 36 + e * e) / (2 * e), A = Q(0, 0), C = Q(e, 0), B = Q(ax, Math.sqrt(25 - ax * ax));
    const dx = (49 - 81 + e * e) / (2 * e), D = Q(dx, -Math.sqrt(49 - dx * dx));
    const ok = Math.abs(her(5, 6, e) + her(9, 7, e) - 30) < 1e-6 && Math.abs(dist(C, D) / k - 9) < 1e-6;
    return wrap(430, 290, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.4), seg(B, D, FNT, 1.4), angleArc(lineInt(A, C, B, D), C, B, 16, GLD),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)),
      txt(add(mid(A, B), [-8, -6]), "5", DIM, 12.5, "end"), txt(add(mid(B, C), [8, -6]), "6", DIM, 12.5, "start"), txt(add(mid(C, D), [10, 6]), "9", DIM, 12.5, "start"), txt(add(mid(D, A), [-10, 6]), "7", DIM, 12.5, "end"),
      cap(430, 290, "A convex quadrilateral with sides 5, 6, 9, 7 in order and area 30; θ (gold) is the acute angle between its diagonals." + MM(ok))
    ]);
  })();

  // 1984 AIME #9: the tetrahedron with edge AB = 3, faces of area 15 and 12 meeting at 30°.
  PROB["1984-aime-9"] = (() => {
    const c30 = Math.cos(Math.PI / 6), s30 = 0.5, { Pj, view } = projector([110, 250], 25, [1, 0], [0.55, -0.42]);
    const V = { A: [0, 0, 0], B: [3, 0, 0], C: [1.5, 10, 0], D: [1, 8 * c30, 8 * s30] };
    const faces = [["A", "B", "C"], ["A", "B", "D"], ["A", "C", "D"], ["B", "C", "D"]];
    const cr = (u, w) => [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], s3 = (u, w) => u.map((x, i) => x - w[i]);
    const ar = (a, b, c) => Math.hypot(...cr(s3(V[b], V[a]), s3(V[c], V[a]))) / 2;
    const ok = Math.abs(ar("A", "B", "C") - 15) < 1e-9 && Math.abs(ar("A", "B", "D") - 12) < 1e-9;
    const P = n => Pj(V[n]);
    return wrap(430, 290, [
      poly(["A", "B", "C"].map(P), "none", 0, ACCS), poly(["A", "B", "D"].map(P), "none", 0, GLDS), ...solidEdges(V, faces, view, Pj), ...["A", "B", "C", "D"].map(n => dot(P(n), DIM, 3.2)),
      txt(add(P("A"), [-10, 14]), "A"), txt(add(P("B"), [10, 14]), "B"), txt(add(P("C"), [10, -4]), "C", DIM, 13, "start"), txt(add(P("D"), [-10, -6]), "D", DIM, 13, "end"),
      txt(add(mid(P("A"), P("B")), [0, 18]), "3", DIM, 12.5),
      cap(430, 290, "Tetrahedron ABCD with AB = 3; face ABC (blue) has area 15, face ABD (gold) has area 12, and the two faces meet at 30°." + MM(ok))
    ]);
  })();

  // 1992 AIME #7: the tetrahedron with BC = 10, faces of area 120 and 80 meeting at 30°.
  PROB["1992-aime-7"] = (() => {
    const c30 = Math.cos(Math.PI / 6), { Pj, view } = projector([120, 255], 10, [1, 0], [0.55, -0.4]);
    const V = { B: [0, 0, 0], C: [10, 0, 0], A: [5, 24, 0], D: [4, 16 * c30, 8] };
    const faces = [["A", "B", "C"], ["B", "C", "D"], ["A", "B", "D"], ["A", "C", "D"]];
    const cr = (u, w) => [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], s3 = (u, w) => u.map((x, i) => x - w[i]);
    const ar = (a, b, c) => Math.hypot(...cr(s3(V[b], V[a]), s3(V[c], V[a]))) / 2;
    const ok = Math.abs(ar("A", "B", "C") - 120) < 1e-9 && Math.abs(ar("B", "C", "D") - 80) < 1e-9;
    const P = n => Pj(V[n]);
    return wrap(430, 290, [
      poly(["A", "B", "C"].map(P), "none", 0, ACCS), poly(["B", "C", "D"].map(P), "none", 0, GLDS), ...solidEdges(V, faces, view, Pj), ...["A", "B", "C", "D"].map(n => dot(P(n), DIM, 3.2)),
      txt(add(P("A"), [10, -4]), "A", DIM, 13, "start"), txt(add(P("B"), [-10, 14]), "B"), txt(add(P("C"), [10, 14]), "C"), txt(add(P("D"), [-10, -6]), "D", DIM, 13, "end"),
      txt(add(mid(P("B"), P("C")), [0, 18]), "10", DIM, 12.5),
      cap(430, 290, "Tetrahedron ABCD with BC = 10; face ABC (blue) has area 120, face BCD (gold) has area 80, and they meet at 30°." + MM(ok))
    ]);
  })();

  // 1988 AIME #7: triangle ABC and the altitude from A cutting BC into 3 and 17.
  PROB["1988-aime-7"] = (() => {
    const h = 11, k = 13, Q = (x, y) => [80 + k * x, 238 - k * y];  // h = 11 is the altitude the tangent forces
    const B = Q(0, 0), H = Q(3, 0), C = Q(20, 0), A = Q(3, h);
    const t = (3 / h + 17 / h) / (1 - 51 / (h * h)), ok = Math.abs(t - 22 / 7) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, H, ACC, 1.6, "5 4"), rightAngle(H, A, C, 8), angleArc(A, B, C, 26, GLD), ...[A, B, C, H].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"),
      txt(add(mid(B, H), [0, 18]), "3", DIM, 12.5), txt(add(mid(H, C), [0, 18]), "17", DIM, 12.5),
      cap(430, 270, "Triangle ABC with tan∠CAB = 22/7 (gold); the altitude from A (dashed) cuts BC into pieces 3 and 17." + MM(ok))
    ]);
  })();

  // 2023 AMC 12B #17: the 6-10-14 triangle with its 120° angle.
  PROB["2023-amc-12b-17"] = (() => {
    const k = 17, Q = (x, y) => [100 + k * x, 222 - k * y];  // drawn with the sides the condition forces
    const C = Q(0, 0), A = Q(10, 0), B = Q(6 * Math.cos(2 * Math.PI / 3), 6 * Math.sin(2 * Math.PI / 3));
    const ok = Math.abs(dist(A, B) / k - 14) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), angleArc(C, A, B, 22, GLD), ...[A, B, C].map(q => dot(q, DIM, 3.2)),
      txt(add(C, [0, 18]), "120°", GLD, 11.5), txt(add(mid(B, C), [-12, 0]), "6", DIM, 12.5, "end"),
      cap(430, 270, "A triangle with sides in arithmetic progression, the smallest 6, and an angle of 120°." + MM(ok))
    ]);
  })();

  // 2024 AMC 12A #20: the equilateral triangle with P on AB and Q on AC.
  PROB["2024-amc-12a-20"] = (() => {
    const k = 230, Q0 = (x, y) => [100 + k * x, 245 - k * y];
    const A = Q0(0, 0), B = Q0(1, 0), C = Q0(0.5, Math.sqrt(3) / 2), P = lerp(A, B, 0.62), Qq = lerp(A, C, 0.7);
    const ok = Math.abs(dist(A, B) - dist(B, C)) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), poly([A, P, Qq], ACC, 1.8, ACCS), ...[A, B, C, P, Qq].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(P, [0, 18]), "P"), txt(add(Qq, [-10, -4]), "Q", DIM, 13, "end"),
      cap(430, 270, "Equilateral triangle ABC with P chosen at random on AB and Q at random on AC; the question is when triangle APQ (shaded) has less than half the area." + MM(ok))
    ]);
  })();

  // 1997 AIME #15: the 10-by-11 rectangle and one equilateral triangle inside it.
  PROB["1997-aime-15"] = (() => {
    const k = 21, Q = (x, y) => [100 + k * x, 245 - k * y], s = 8.4, t = 12 * Math.PI / 180;
    const T = [Q(1.5, 1.2), Q(1.5 + s * Math.cos(t), 1.2 + s * Math.sin(t)), Q(1.5 + s * Math.cos(t + Math.PI / 3), 1.2 + s * Math.sin(t + Math.PI / 3))];
    const inside = T.every(([x, y]) => x >= 100 - 1e-9 && x <= 100 + 11 * k + 1e-9 && y <= 245 + 1e-9 && y >= 245 - 10 * k - 1e-9);
    return wrap(430, 270, [
      poly([Q(0, 0), Q(11, 0), Q(11, 10), Q(0, 10)], DIM, 2), poly(T, ACC, 1.8, ACCS),
      txt(add(Q(5.5, 0), [0, 18]), "11", DIM, 12.5), txt(add(Q(11, 5), [12, 4]), "10", DIM, 12.5, "start"),
      cap(430, 270, "The 10-by-11 rectangle and one equilateral triangle that fits inside it; the question asks for the largest such triangle." + MM(inside))
    ]);
  })();

  // 1999 AIME #14: the 13-14-15 triangle and the point P with three equal angles.
  PROB["1999-aime-14"] = (() => {
    const k = 17, Q = (x, y) => [95 + k * x, 245 - k * y], th = Math.atan(168 / 295);
    const B = Q(0, 0), C = Q(14, 0), A = Q(5, 12);
    const rotv = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
    const P = lineInt(A, add(A, rotv(sub(B, A), -th)), B, add(B, rotv(sub(C, B), -th)));
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V)));
    const ok = Math.abs(ang(P, A, B) - th) < 1e-9 && Math.abs(ang(P, B, C) - th) < 1e-9 && Math.abs(ang(P, C, A) - th) < 1e-6;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), ...[A, B, C].map(q => seg(q, P, ACC, 1.5)), angleArc(A, B, P, 30, GLD), angleArc(B, C, P, 30, GLD), angleArc(C, A, P, 30, GLD),
      ...[A, B, C, P].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(P, [6, 16]), "P", ACC, 13, "start"),
      txt(add(mid(A, B), [-12, 0]), "13", DIM, 12.5, "end"), txt(add(mid(B, C), [0, 18]), "14", DIM, 12.5), txt(add(mid(A, C), [12, 0]), "15", DIM, 12.5, "start"),
      cap(430, 270, "Triangle ABC with AB = 13, BC = 14, CA = 15 and the point P inside it with angles PAB, PBC and PCA equal (gold)." + MM(ok))
    ]);
  })();

  // 2001 AIME I #4: the triangle with angles 60° and 45° and the bisector AT = 24.
  PROB["2001-aime-i-4"] = (() => {
    const k = 8.5, Q = (x, y) => [65 + k * x, 238 - k * y], ab = 24 * Math.sin(75 * Math.PI / 180) / Math.sin(Math.PI / 4);
    const A = Q(0, 0), B = Q(ab, 0), C = Q(12, 12 * Math.sqrt(3)), T = lineInt(A, Q(Math.cos(Math.PI / 6), Math.sin(Math.PI / 6)), B, C);
    const ok = Math.abs(dist(A, T) / k - 24) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, T, ACC, 1.8), angleArc(A, B, C, 26, GLD), angleArc(B, C, A, 26, GLD), ...[A, B, C, T].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(T, [10, -4]), "T", DIM, 13, "start"),
      txt(add(mid(A, T), [0, -10]), "24", ACC, 12.5), txt(add(A, [40, -6]), "60°", GLD, 11), txt(add(B, [-40, -6]), "45°", GLD, 11),
      cap(430, 270, "Triangle ABC with angle A = 60° and angle B = 45°; the bisector of angle A (blue) meets BC at T, and AT = 24." + MM(ok))
    ]);
  })();

  // 2007 AIME I #12: the isosceles triangle and its copy rotated about A, with the common region.
  PROB["2007-aime-i-12"] = (() => {
    const k = 6.2, Q = (x, y) => [150 + k * x, 258 - k * y], r = Math.PI / 12, h = 10 * Math.tan(5 * Math.PI / 12);
    const rot = ([x, y]) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
    const A3 = [0, 0], B3 = [20, 0], C3 = [10, h], [A, B, C, B2, C2] = [A3, B3, C3, rot(B3), rot(C3)].map(q => Q(...q));
    const ok = Math.abs(C2[0] - A[0]) < 1e-9;
    const P1 = lineInt(A, B2, B, C), P2 = lineInt(B, C, B2, C2), P3 = lineInt(A, C, B2, C2);
    return wrap(430, 290, [
      poly([A, P1, P2, P3], "none", 0, ACCS), poly([A, B, C], DIM, 2), poly([A, B2, C2], ACC, 1.8), ...[A, B, C, B2, C2].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -4]), "C", DIM, 13, "start"), txt(add(B2, [10, -4]), "B′", ACC, 13, "start"), txt(add(C2, [-10, 0]), "C′", ACC, 13, "end"),
      txt(add(mid(A, B), [0, 18]), "20", DIM, 12.5),
      cap(430, 290, "Isosceles triangle ABC (AC = BC, angle A = 75°, AB = 20) and its image AB′C′ (blue) after the rotation about A that puts C′ on the y-axis; the common region is shaded." + MM(ok))
    ]);
  })();

  // 2013 AIME I #12: triangle PQR with the regular hexagon of side 1 inside it.
  PROB["2013-aime-i-12"] = (() => {
    const r3 = Math.sqrt(3), k = 66, Q0 = (x, y) => [90 + k * x, 252 - k * y], u = [0.5, r3 / 2];
    const Qv = Q0(0, 0), P = Q0(r3 + 1, 0), R = Q0((2 + r3) * u[0], (2 + r3) * u[1]);
    const H = [[2, 0], [1, 0], u, [1, r3], [2, r3], [2.5, r3 / 2]].map(q => Q0(...q));
    const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const ok = Math.abs(cr(P, R, H[5])) < 1e-6;
    return wrap(430, 290, [
      poly([P, Qv, R], DIM, 2), poly(H, ACC, 1.8, ACCS), ...H.map(q => dot(q, ACC, 3)), ...[P, Qv, R].map(q => dot(q, DIM, 3.4)),
      txt(add(P, [10, 14]), "P"), txt(add(Qv, [-10, 14]), "Q"), txt(add(R, [0, -10]), "R"),
      ...["A", "B", "C", "D", "E", "F"].map((n, i) => txt(add(H[i], i < 2 ? [0, 18] : i === 2 ? [-12, 0] : i === 5 ? [12, 0] : [0, -10]), n, ACC, 12.5, i === 2 ? "end" : i === 5 ? "start" : "middle")),
      cap(430, 290, "Triangle PQR with angle P = 75° and angle Q = 60°, and a regular hexagon of side 1 with AB on PQ, CD on QR and F on RP." + MM(ok))
    ]);
  })();

  // 2013 AIME II #5: the equilateral triangle with D and E trisecting BC.
  PROB["2013-aime-ii-5"] = (() => {
    const k = 78, Q = (x, y) => [98 + k * x, 245 - k * y];
    const B = Q(0, 0), C = Q(3, 0), A = Q(1.5, 1.5 * Math.sqrt(3)), D = Q(1, 0), E = Q(2, 0);
    const ok = Math.abs(dist(A, E) / k - Math.sqrt(7)) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, D, ACC, 1.6), seg(A, E, ACC, 1.6), angleArc(A, D, E, 40, GLD), ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [0, 18]), "D"), txt(add(E, [0, 18]), "E"),
      cap(430, 270, "Equilateral triangle ABC with D and E trisecting BC; the angle DAE is marked." + MM(ok))
    ]);
  })();

  // 2018 AIME I #13: triangle ABC (30, 32, 34), a point X on BC and the incenters of ABX and ACX.
  PROB["2018-aime-i-13"] = (() => {
    const k = 8, Q = (x, y) => [80 + k * x, 245 - k * y], A = Q(12, Math.sqrt(756)), B = Q(0, 0), C = Q(32, 0), X = Q(19, 0);
    const inc = (P1, P2, P3) => { const a = dist(P2, P3), b = dist(P1, P3), c = dist(P1, P2); return mul(add(add(mul(P1, a), mul(P2, b)), mul(P3, c)), 1 / (a + b + c)); };
    const I1 = inc(A, B, X), I2 = inc(A, C, X);
    const ok = Math.abs(dist(A, B) / k - 30) < 1e-9 && Math.abs(dist(A, C) / k - 34) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), seg(A, X, FNT, 1.5), poly([A, I1, I2], ACC, 1.8, ACCS), ...[A, B, C, X].map(q => dot(q, DIM, 3.2)), dot(I1, ACC, 3), dot(I2, ACC, 3),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(X, [0, 18]), "X"),
      txt(add(I1, [-8, 4]), subT("I", "1"), ACC, 12.5, "end"), txt(add(I2, [8, 4]), subT("I", "2"), ACC, 12.5, "start"),
      txt(add(mid(A, B), [-12, 0]), "30", DIM, 12.5, "end"), txt(add(mid(B, C), [0, 18]), "32", DIM, 12.5), txt(add(mid(A, C), [12, 0]), "34", DIM, 12.5, "start"),
      cap(430, 290, "Triangle ABC with AB = 30, BC = 32, AC = 34, a point X on BC, and the incenters I₁ and I₂ of ABX and ACX; triangle AI₁I₂ is shaded." + MM(ok))
    ]);
  })();

  // 2025 AIME II #12: the non-convex 11-gon, a fan of nine triangles at A₁.
  PROB["2025-aime-ii-12"] = (() => {
    const u = (9 * Math.sqrt(5) - 1) / 4, x = (u + Math.sqrt(u * u - 4 * 26 / 5)) / 2, y = 26 / (5 * x), th = Math.acos(12 / 13), k = 40;
    const O = [225, 150], V = [O];
    for (let i = 2; i <= 11; i++) { const r = i % 2 === 0 ? x : y, a = -(i - 2) * th; V.push(add(O, [k * r * Math.cos(a), k * r * Math.sin(a)])); }
    const per = V.reduce((t, p, i) => t + dist(p, V[(i + 1) % 11]), 0) / k, ok = Math.abs(per - 20) < 1e-6;
    return wrap(430, 300, [
      poly(V, DIM, 2, ACCS), ...V.slice(1).map(q => seg(O, q, FNT, 1.1)), ...V.map(q => dot(q, DIM, 2.8)),
      txt(add(O, [-6, 14]), subT("A", "1"), DIM, 12.5, "end"), txt(add(V[1], [10, 4]), subT("A", "2"), DIM, 12.5, "start"), txt(add(V[10], [-4, 12]), subT("A", "11"), DIM, 12.5, "end"),
      cap(430, 300, "The 11-gon: from A₁ the nine triangles AᵢA₁Aᵢ₊₁ each have area 1 and the same angle at A₁ (cos = 12/13); the perimeter is 20." + MM(ok))
    ]);
  })();

  // 2025 AIME II #14: the right triangle with BC = 38 and the points K and L.
  PROB["2025-aime-ii-14"] = (() => {
    const r3 = Math.sqrt(3), k = 7.4, Q = (x, y) => [120 + k * x, 240 - k * y];  // the shape the conditions force
    const A = Q(0, 0), B = Q(16 * r3, 0), C = Q(0, 26), K = Q(8 * r3, 2), L = Q(3 * r3, 13);
    const ok = [[A, K], [A, L], [B, K], [C, L], [K, L]].every(([p, q]) => Math.abs(dist(p, q) / k - 14) < 1e-9) && Math.abs(dist(B, C) / k - 38) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), rightAngle(A, B, C, 9), poly([B, K, L, C], ACC, 1.8, ACCS), seg(A, K, FNT, 1.4), seg(A, L, FNT, 1.4),
      ...[A, B, C, K, L].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [-10, -4]), "C"), txt(add(K, [4, -10]), "K"), txt(add(L, [10, -4]), "L", DIM, 13, "start"),
      txt(add(mid(B, C), [14, -4]), "38", DIM, 12.5, "start"),
      cap(430, 290, "Right triangle ABC (right angle at A, BC = 38) with points K and L inside such that AK = AL = BK = CL = KL = 14; quadrilateral BKLC is shaded." + MM(ok))
    ]);
  })();

  // 1999 AIME #12: the triangle with incircle of radius 21 touching AB at P (AP = 23, PB = 27).
  PROB["1999-aime-12"] = (() => {
    const a = 27 + 122.5, b = 23 + 122.5, k = 1.45, Q = (x, y) => [180 + k * x, 252 - k * y];  // the third tangent length 122.5 is what the radius forces
    const cx = (b * b - a * a + 2500) / 100, cy = Math.sqrt(b * b - cx * cx), A = Q(0, 0), B = Q(50, 0), C = Q(cx, cy), P = Q(23, 0), I = Q(23, 21);
    const ok = Math.abs(dist(C, foot(C, A, B)) / k - cy) < 1e-9 && Math.abs(dist(I, foot(I, A, C)) / k - 21) < 1e-6;
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), circ(I, 21 * k, ACC, 1.6), dot(P, ACC, 3), ...[A, B, C].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(P, [0, 18]), "P", ACC),
      txt(add(mid(A, P), [0, 18]), "23", DIM, 12), txt(add(mid(P, B), [0, 18]), "27", DIM, 12),
      cap(430, 290, "Triangle ABC whose incircle, of radius 21, touches AB at P with AP = 23 and PB = 27." + MM(ok))
    ]);
  })();

  // 2005 AIME I #15: the triangle with AB = 20 whose incircle trisects the median from C.
  PROB["2005-aime-i-15"] = (() => {
    const a = 26, b = 10, c = 20, k = 9.5, Q = (x, y) => [118 + k * x, 228 - k * y];  // a and b are the sides the condition forces
    const cx = (b * b - a * a + c * c) / (2 * c), cy = Math.sqrt(b * b - cx * cx), A = Q(0, 0), B = Q(c, 0), C = Q(cx, cy), M = Q(10, 0);
    const s2 = (a + b + c) / 2, r = Math.sqrt((s2 - a) * (s2 - b) * (s2 - c) / s2), I = Q(s2 - a, r);
    const pts = circleLineInts(I, r * k, C, M), ok = pts.length === 2 && Math.abs(dist(C, M) - 3 * Math.min(...pts.map(q => dist(C, q)))) < 1e-6;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), circ(I, r * k, ACC, 1.6), seg(C, M, GLD, 1.8), ...pts.map(q => dot(q, GLD, 3)), ticksOn(A, M, 1), ticksOn(M, B, 1),
      ...[A, B, C, M].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [-10, -4]), "C"), txt(add(mid(A, B), [30, 18]), "20", DIM, 12.5),
      cap(430, 270, "Triangle ABC with AB = 20 whose incircle cuts the median from C (gold) into three equal pieces." + MM(ok))
    ]);
  })();

  // 2007 AIME II #15: the 13-14-15 triangle with the three corner circles and ω, all of one radius.
  PROB["2007-aime-ii-15"] = (() => {
    const k = 18, Q = (x, y) => [90 + k * x, 252 - k * y], r = 260 / 129;
    const B = Q(0, 0), C = Q(14, 0), A = Q(5, 12), I = Q(6, 4), sc = (4 - r) / 4;
    const cen = [A, B, C].map(V => add(I, mul(sub(V, I), sc))), O = lineInt(mid(cen[0], cen[1]), add(mid(cen[0], cen[1]), perp(sub(cen[1], cen[0]))), mid(cen[1], cen[2]), add(mid(cen[1], cen[2]), perp(sub(cen[2], cen[1]))));
    const ok = cen.every(q => Math.abs(dist(q, O) - 2 * r * k) < 1e-6);
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), ...cen.map(q => circ(q, r * k, ACC, 1.6)), circ(O, r * k, GLD, 1.8),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"),
      txt(add(mid(A, B), [-12, 0]), "13", DIM, 12.5, "end"), txt(add(mid(B, C), [0, 18]), "14", DIM, 12.5), txt(add(mid(A, C), [12, 0]), "15", DIM, 12.5, "start"),
      cap(430, 290, "The 13-14-15 triangle with three equal circles (blue), each tangent to two sides, and a fourth circle ω of the same radius (gold) tangent to all three." + MM(ok))
    ]);
  })();

  // 2010 AIME II #12: the two isosceles triangles with bases in the ratio 8 : 7.
  PROB["2010-aime-ii-12"] = (() => {
    const k = 0.78, tri = (x0, base, leg) => { const h = Math.sqrt(leg * leg - base * base / 4); return [[x0, 238], [x0 + k * base, 238], [x0 + k * base / 2, 238 - k * h]]; };
    const T1 = tri(20, 240, 218), T2 = tri(230, 210, 233);  // the smallest triangles the conditions allow
    const ar = T => Math.abs((T[1][0] - T[0][0]) * (T[2][1] - T[0][1]) - (T[2][0] - T[0][0]) * (T[1][1] - T[0][1])) / 2;
    const ok = Math.abs(ar(T1) - ar(T2)) < 1e-6 && 240 + 2 * 218 === 210 + 2 * 233;
    return wrap(430, 270, [
      poly(T1, ACC, 2, ACCS), poly(T2, GLD, 2, GLDS),
      txt(add(mid(T1[0], T1[1]), [0, 18]), "8 parts", ACC, 12), txt(add(mid(T2[0], T2[1]), [0, 18]), "7 parts", GLD, 12),
      cap(430, 270, "Two noncongruent isosceles triangles with integer sides, the same perimeter and the same area, whose bases are in the ratio 8 : 7." + MM(ok))
    ]);
  })();

  // 2011 AIME II #10: the circle of radius 25 and the crossing chords of lengths 30 and 14.
  PROB["2011-aime-ii-10"] = (() => {
    const k = 4.6, O = [215, 140], ph = Math.acos(832 / 960), Ep = add(O, [20 * k, 0]), Fp = add(O, [24 * k * Math.cos(ph), -24 * k * Math.sin(ph)]);
    const uA = [0, 1], uC = perp(norm(sub(Fp, O)));
    const A = add(Ep, mul(uA, 15 * k)), B = add(Ep, mul(uA, -15 * k)), C = add(Fp, mul(uC, 7 * k)), D = add(Fp, mul(uC, -7 * k)), P = lineInt(A, B, C, D);
    const ok = Math.abs(dist(Ep, Fp) / k - 12) < 1e-9 && Math.abs((dist(O, P) / k) ** 2 - 4050 / 7) < 1e-6;
    return wrap(430, 290, [
      circ(O, 25 * k, DIM, 1.8), seg(A, B, ACC, 1.8), seg(C, D, GLD, 1.8), seg(O, Ep, FNT, 1.3, "4 3"), seg(O, Fp, FNT, 1.3, "4 3"),
      ...[O, A, B, C, D, P, Ep, Fp].map(q => dot(q, DIM, 3)),
      txt(add(O, [-10, 4]), "O", DIM, 13, "end"), txt(add(A, [8, 10]), "A", ACC, 13, "start"), txt(add(B, [8, -4]), "B", ACC, 13, "start"), txt(add(C, [0, -10]), "C", GLD), txt(add(D, [-8, 12]), "D", GLD), txt(add(P, [10, 4]), "P", DIM, 13, "start"),
      cap(430, 290, "A circle of radius 25 about O with chords AB = 30 (blue) and CD = 14 (gold) crossing at P; the chords' midpoints (on the dashed radii) are 12 apart." + MM(ok))
    ]);
  })();

  // 2013 AIME II #13: the isosceles triangle with D on BC, CD = 3·BD, and E the midpoint of AD.
  PROB["2013-aime-ii-13"] = (() => {
    const p = Math.sqrt(7), h = 3, k = 46, Q = (x, y) => [215 + k * x, 220 - k * y];  // the shape the conditions force
    const A = Q(-p, 0), B = Q(p, 0), C = Q(0, h), D = lerp(B, C, 0.25), E = mid(A, D);
    const ok = Math.abs(dist(C, E) / k - Math.sqrt(7)) < 1e-9 && Math.abs(dist(B, E) / k - 3) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, D, FNT, 1.5), seg(C, E, ACC, 1.8), seg(B, E, GLD, 1.8), ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [10, -2]), "D", DIM, 13, "start"), txt(add(E, [0, 18]), "E"),
      txt(add(mid(C, E), [-10, 0]), "√7", ACC, 12, "end"), txt(add(mid(B, E), [0, 16]), "3", GLD, 12),
      cap(430, 270, "Triangle ABC with AC = BC, D on BC with CD = 3·BD, and E the midpoint of AD; CE = √7 and BE = 3." + MM(ok))
    ]);
  })();

  // 2025 AIME II #1: six points on a line and the point G.
  PROB["2025-aime-ii-1"] = (() => {
    const pos = { A: 0, B: 18, C: 26, D: 40, E: 57, F: 73 }, k = 5.2, Q = (x, y) => [24 + k * x, 238 - k * y];
    const gx = 26 + (40 * 40 - 30 * 30 + 14 * 14) / 28, G = Q(gx, Math.sqrt(1600 - (gx - 26) ** 2));
    const P = n => Q(pos[n], 0);
    const ok = pos.C - pos.A === 26 && pos.D - pos.B === 22 && pos.E - pos.C === 31 && pos.F - pos.D === 33 && pos.F === 73 && Math.abs(dist(P("C"), G) / k - 40) < 1e-9 && Math.abs(dist(P("D"), G) / k - 30) < 1e-9;
    return wrap(430, 270, [
      seg(P("A"), P("F"), DIM, 2), poly([P("B"), G, P("E")], "none", 0, ACCS), seg(P("C"), G, ACC, 1.6), seg(P("D"), G, ACC, 1.6), seg(P("B"), G, FNT, 1.3, "4 3"), seg(P("E"), G, FNT, 1.3, "4 3"),
      ...Object.keys(pos).map(n => dot(P(n), DIM, 3.2)), dot(G, DIM, 3.4), ...Object.keys(pos).map(n => txt(add(P(n), [0, 18]), n)), txt(add(G, [0, -10]), "G"),
      cap(430, 270, "Points A to F on a line with AC = 26, BD = 22, CE = 31, DF = 33, AF = 73, and G off the line with CG = 40, DG = 30; triangle BGE is shaded." + MM(ok))
    ]);
  })();

  // 2018 AMC 10A #24: AB = 50, AC = 10, area 120; the midsegment DE and the bisector AG.
  PROB["2018-amc-10a-24"] = PROB["2018-amc-12a-18"] = (() => {
    const sA = 0.48, cA = Math.sqrt(1 - sA * sA), k = 7.2, Q = (x, y) => [30 + k * x, 200 - k * y];
    const A = Q(0, 0), B = Q(50, 0), C = Q(10 * cA, 10 * sA), D = mid(A, B), E = mid(A, C), G = lerp(B, C, 5 / 6), F = lineInt(A, G, D, E);
    const ok = Math.abs(0.5 * 50 * 10 * sA - 120) < 1e-9 && Math.abs(dist(A, F) - dist(F, G)) < 1e-6;
    return wrap(430, 250, [
      poly([F, D, B, G], "none", 0, ACCS), poly([A, B, C], DIM, 2), seg(D, E, FNT, 1.5), seg(A, G, ACC, 1.8), ...[A, B, C, D, E, F, G].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [0, 18]), "D"), txt(add(E, [-4, -10]), "E"), txt(add(F, [4, -10]), "F", ACC), txt(add(G, [8, -8]), "G", ACC, 13, "start"),
      cap(430, 250, "Triangle ABC with AB = 50, AC = 10 and area 120; D and E are midpoints, and the bisector of angle A meets DE at F and BC at G. Quadrilateral FDBG is shaded." + MM(ok))
    ]);
  })();

  // 2010 AIME I #15: triangle ABC (12, 13, 15) and M on AC with equal incircles in ABM and CBM.
  PROB["2010-aime-i-15"] = (() => {
    const k = 20, Q = (x, y) => [80 + k * x, 245 - k * y], bx = 200 / 30, by = Math.sqrt(144 - bx * bx);
    const A = Q(0, 0), C = Q(15, 0), B = Q(bx, by), M = Q(22 / 3, 0);
    const inc = (P1, P2, P3) => { const a = dist(P2, P3), b = dist(P1, P3), c = dist(P1, P2); return [mul(add(add(mul(P1, a), mul(P2, b)), mul(P3, c)), 1 / (a + b + c))]; };
    const [I1] = inc(A, B, M), [I2] = inc(C, B, M), r1 = 245 - I1[1], r2 = 245 - I2[1], ok = Math.abs(r1 - r2) < 1e-6 && Math.abs(dist(B, M) / k - 10) < 1e-6;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(B, M, ACC, 1.6), circ(I1, r1, GLD, 1.6), circ(I2, r2, GLD, 1.6), ...[A, B, C, M].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [0, -10]), "B"), txt(add(C, [10, 14]), "C"), txt(add(M, [0, 18]), "M", ACC),
      txt(add(mid(A, B), [-12, 0]), "12", DIM, 12.5, "end"), txt(add(mid(B, C), [12, 0]), "13", DIM, 12.5, "start"),
      cap(430, 270, "Triangle ABC with AB = 12, BC = 13, AC = 15 and M on AC chosen so that the incircles of ABM and CBM (gold) have equal radii." + MM(ok))
    ]);
  })();

  // 2020 AIME II #13: the pentagon with sides 5, 6, 6, 6, 7 around its inscribed circle.
  PROB["2020-aime-ii-13"] = (() => {
    const r = 4, t = [3, 2, 4, 2, 4], ph = t.map(x => Math.atan(x / r)), k = 21, O = [215, 145];  // r = 4 is what closes the angles
    const ang = [0]; for (let i = 1; i < 5; i++) ang.push(ang[i - 1] + ph[i - 1] + ph[i]);
    const V = ang.map((a, i) => add(O, [k * Math.hypot(t[i], r) * Math.cos(a - 1.2), k * Math.hypot(t[i], r) * Math.sin(a - 1.2)]));
    const total = ang[4] + ph[4] + ph[0], sides = V.map((p, i) => dist(p, V[(i + 1) % 5]) / k);
    const ok = Math.abs(total - 2 * Math.PI) < 1e-9 && [5, 6, 6, 6, 7].every((x, i) => Math.abs(sides[i] - x) < 1e-9);
    return wrap(430, 290, [
      poly(V, DIM, 2), circ(O, r * k, ACC, 1.6), ...V.map(q => dot(q, DIM, 3.2)),
      ...V.map((q, i) => txt(add(q, mul(norm(sub(q, O)), 15)), "ABCDE"[i], DIM, 13)),
      ...V.map((q, i) => { const Mq = mid(q, V[(i + 1) % 5]); return txt(add(Mq, mul(norm(sub(Mq, O)), 14)), String([5, 6, 6, 6, 7][i]), DIM, 12); }),
      cap(430, 290, "Convex pentagon ABCDE with AB = 5, BC = CD = DE = 6, EA = 7 and an inscribed circle (blue)." + MM(ok))
    ]);
  })();

  // 2026 AIME I #10: the 13-14-15 triangle, its rotation about the circumcenter, and the hexagon.
  PROB["2026-aime-i-10"] = (() => {
    const k = 12.5, Q = (x, y) => [150 + k * x, 188 - k * y];
    const A = Q(5, 12), B = Q(0, 0), C = Q(14, 0), A2 = Q(81 / 8, 93 / 8), B2 = Q(-43 / 40, 201 / 40), C2 = Q(81 / 8, -27 / 8), O = Q(7, 33 / 8);
    const ok = Math.abs(A2[0] - C2[0]) < 1e-9 && Math.abs(dist(O, A2) - dist(O, A)) < 1e-9;
    return wrap(430, 290, [
      poly([A, A2, C, C2, B, B2], "none", 0, ACCS), circ(O, 65 / 8 * k, FNT, 1.2, "none", "4 3"), poly([A, B, C], DIM, 2), poly([A2, B2, C2], ACC, 1.8),
      ...[A, B, C, A2, B2, C2].map(q => dot(q, DIM, 3)), dot(O, DIM, 2.6),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [-4, 16]), "C"), txt(add(A2, [10, -4]), "A′", ACC, 13, "start"), txt(add(B2, [-10, 0]), "B′", ACC, 13, "end"), txt(add(C2, [10, 10]), "C′", ACC, 13, "start"),
      cap(430, 290, "The 13-14-15 triangle ABC and its rotation A′B′C′ (blue) about the circumcenter with A′C′ ⟂ BC; the hexagon AA′CC′BB′ is shaded." + MM(ok))
    ]);
  })();

  // 2003 AIME II #7: the rhombus and the circumcircles of ABD (12.5) and ACD (25).
  PROB["2003-aime-ii-7"] = (() => {
    const k = 3.6, O = [215, 180], Q = (x, y) => [O[0] + k * x, O[1] - k * y];  // half-diagonals 20 and 10 are what the radii force
    const A = Q(-20, 0), C = Q(20, 0), B = Q(0, 10), D = Q(0, -10);
    const cc = (P1, P2, P3) => lineInt(mid(P1, P2), add(mid(P1, P2), perp(sub(P2, P1))), mid(P2, P3), add(mid(P2, P3), perp(sub(P3, P2))));
    const O1 = cc(A, B, D), O2 = cc(A, C, D), ok = Math.abs(dist(O1, A) / k - 12.5) < 1e-9 && Math.abs(dist(O2, A) / k - 25) < 1e-9;
    return wrap(430, 300, [
      circ(O1, 12.5 * k, ACC, 1.5), circ(O2, 25 * k, GLD, 1.5), poly([A, B, C, D], DIM, 2), ...[A, B, C, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(B, [0, -10]), "B"), txt(add(C, [10, 4]), "C", DIM, 13, "start"), txt(add(D, [0, 18]), "D"),
      cap(430, 300, "Rhombus ABCD with the circumcircle of ABD (radius 12.5, blue) and of ACD (radius 25, gold)." + MM(ok))
    ]);
  })();

  // 2001 AIME I #9: triangle ABC (13, 15, 17) with D, E, F on its sides (one allowed choice of p, q, r).
  PROB["2001-aime-i-9"] = (() => {
    const p = (8 / 3 - Math.sqrt(64 / 9 - 24 * (4 / 9 - 2 / 5))) / 12, q = p, r = 2 / 3 - 2 * p;
    const k = 13, Q = (x, y) => [80 + k * x, 245 - k * y], ax = (169 - 289 + 225) / 30, A = Q(ax, Math.sqrt(169 - ax * ax)), B = Q(0, 0), C = Q(15, 0);
    const D = lerp(A, B, p), E = lerp(B, C, q), F = lerp(C, A, r);
    const ok = p > 0 && r > 0 && Math.abs(p * p + q * q + r * r - 0.4) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), poly([D, E, F], ACC, 1.8, ACCS), ...[A, B, C, D, E, F].map(q2 => dot(q2, DIM, 3)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [-12, 0]), "D", DIM, 13, "end"), txt(add(E, [0, 18]), "E"), txt(add(F, [12, 0]), "F", DIM, 13, "start"),
      cap(430, 270, "Triangle ABC with AB = 13, BC = 15, CA = 17 and D, E, F on its sides with AD = p·AB, BE = q·BC, CF = r·CA; drawn with one triple satisfying p + q + r = 2/3 and p² + q² + r² = 2/5." + MM(ok))
    ]);
  })();

  // 1996 AIME #13: triangle ABC, the median AE extended to D with angle ADB = 90°.
  PROB["1996-aime-13"] = (() => {
    const k = 44, Q = (x, y) => [70 + k * x, 220 - k * y], ab = Math.sqrt(30), ac = Math.sqrt(6), bc = Math.sqrt(15);
    const cx = (ab * ab + ac * ac - bc * bc) / (2 * ab), A = Q(0, 0), B = Q(ab, 0), C = Q(cx, Math.sqrt(ac * ac - cx * cx)), E = mid(B, C), D = foot(B, A, E);
    const ok = Math.abs(dist(A, D) / dist(A, E) - 27 / 19) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, D, ACC, 1.6), seg(B, D, FNT, 1.4, "4 3"), rightAngle(D, A, B, 8), ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [8, -8]), "D", ACC, 13, "start"), txt(add(E, [-10, -6]), "E", DIM, 13, "end"),
      cap(430, 270, "Triangle ABC with AB = √30, AC = √6, BC = √15; the line AD through the midpoint E of BC, with angle ADB = 90°." + MM(ok))
    ]);
  })();

  // 1993 AIME #15: the altitude CH and the incircles of ACH and BCH touching CH at R and S.
  PROB["1993-aime-15"] = (() => {
    const c = 1995, b = 1994, a = 1993, k = 0.13, ah = (b * b - a * a + c * c) / (2 * c), h = Math.sqrt(b * b - ah * ah), Q = (x, y) => [85 + k * x, 262 - k * y];
    const A = Q(0, 0), B = Q(c, 0), C = Q(ah, h), H = Q(ah, 0);
    const r1 = (ah + h - b) / 2, r2 = (c - ah + h - a) / 2, I1 = Q(ah - r1, r1), I2 = Q(ah + r2, r2), R = Q(ah, r1), S = Q(ah, r2);
    const ok = Math.abs(Math.abs(r1 - r2) - 332 / 665) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), seg(C, H, FNT, 1.5), rightAngle(H, A, C, 7), circ(I1, r1 * k, ACC, 1.5), circ(I2, r2 * k, GLD, 1.5), dot(R, ACC, 2.6), dot(S, GLD, 2.6),
      ...[A, B, C, H].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"), txt(add(H, [0, 18]), "H"), txt(add(R, [-6, -6]), "R", ACC, 12, "end"), txt(add(S, [6, 10]), "S", GLD, 12, "start"),
      cap(430, 300, "Triangle ABC (AB = 1995, AC = 1994, BC = 1993) with the altitude CH; the incircles of ACH and BCH touch CH at R and S, which are less than a unit apart." + MM(ok))
    ]);
  })();

  // ---- Law of Sines (practice pass, 2026-10-17) ----
  PROB["1996-aime-15"] = (() => {
    const t = rad(15), k = 235, Q = (x, y) => [108 + k * x, 190 - k * y];
    const ao = Math.sin(t) / Math.sin(rad(135)), o = [ao * Math.cos(2 * t), ao * Math.sin(2 * t)];
    const A = Q(0, 0), B = Q(1, 0), O = Q(...o), C = Q(2 * o[0], 2 * o[1]), D = Q(2 * o[0] - 1, 2 * o[1]);
    const ang = (V, P, R) => { const u = sub(P, V), v = sub(R, V); return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI; };
    const ok = Math.abs(ang(B, D, C) - 30) < 1e-9 && Math.abs(ang(B, D, A) - 15) < 1e-9 && Math.abs(ang(C, A, B) / ang(O, A, B) - 7 / 9) < 1e-9;
    return wrap(430, 250, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.6), seg(B, D, FNT, 1.6),
      angleArc(B, A, D, 46, ACC), angleArc(B, D, C, 34, GLD), angleArc(A, B, C, 50, GLD),
      ...[A, B, C, D, O].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-8, 5]), "D", DIM, 13, "end"), txt(add(O, [0, 20]), "O"),
      txt(add(B, [-58, -6]), "θ", ACC, 13), txt(add(B, [-34, -26]), "2θ", GLD, 13), txt(add(A, [62, -12]), "2θ", GLD, 13),
      cap(430, 250, "Parallelogram ABCD with diagonals meeting at O: angles CAB and DBC (gold) are each twice angle DBA (blue)." + MM(ok))
    ]);
  })();

  PROB["2000-aime-i-14"] = (() => {
    const k = 82, Q = (x, y) => [215 + k * x, 275 - k * y];
    const L = 1 / (2 * Math.sin(rad(10))), h = L * Math.cos(rad(10));   // AB = AC with BC = 1 and apex 20°
    const A = Q(0, h), B = Q(-0.5, 0), C = Q(0.5, 0), P = lerp(A, C, 1 / L), Qp = lerp(A, B, (L - 1) / L);
    const ok = Math.abs(dist(P, Qp) / k - 1) < 1e-9 && Math.abs(dist(A, P) / k - 1) < 1e-9 && Math.abs(dist(Qp, B) / k - 1) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), seg(P, Qp, ACC, 2),
      ticksOn(A, P, 1, ACC), ticksOn(P, Qp, 1, ACC), ticksOn(Qp, B, 1, ACC), ticksOn(B, C, 1, ACC),
      ...[A, B, C, P, Qp].map(q => dot(q, DIM, 3)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(P, [12, 4]), "P", DIM, 13, "start"), txt(add(Qp, [-12, 4]), "Q", DIM, 13, "end"),
      cap(430, 300, "Isosceles triangle ABC with angles B and C equal, and P on AC, Q on AB with AP = PQ = QB = BC (the four marked segments)." + MM(ok))
    ]);
  })();

  PROB["2005-aime-ii-14"] = (() => {
    const k = 22, Q = (x, y) => [50 + k * x, 270 - k * y];
    const B = Q(0, 0), C = Q(15, 0), A = Q(6.6, 11.2), D = Q(9, 0), E = Q(2535 / 463, 0);
    const ang = (V, P, R) => { const u = sub(P, V), v = sub(R, V); return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))); };
    const ok = Math.abs(dist(A, B) / k - 13) < 1e-9 && Math.abs(dist(A, C) / k - 14) < 1e-9 && Math.abs(ang(A, B, E) - ang(A, C, D)) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), seg(A, D, ACC, 1.8), seg(A, E, GLD, 1.8),
      angleArc(A, B, E, 40, GLD), angleArc(A, D, C, 40, ACC),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [0, 18]), "D"), txt(add(E, [0, 18]), "E"),
      txt(add(mid(A, B), [-14, 0]), "13", DIM, 13, "end"), txt(add(mid(A, C), [14, 0]), "14", DIM, 13, "start"), txt(add(mid(D, C), [0, 18]), "6", DIM, 13),
      cap(430, 300, "Triangle ABC with AB = 13, BC = 15, CA = 14; D on BC with CD = 6, and E on BC with angle BAE (gold) equal to angle CAD (blue)." + MM(ok))
    ]);
  })();

  PROB["2011-aime-ii-13"] = (() => {
    const k = 9.5, Q = (x, y) => [158 + k * x, 240 - k * y], ap = Math.sqrt(72) + Math.sqrt(24);
    const A = Q(0, 0), B = Q(12, 0), C = Q(12, 12), D = Q(0, 12), P = Q(ap / Math.SQRT2, ap / Math.SQRT2);
    const O1 = K.circumcenterOf(A, B, P), O2 = K.circumcenterOf(C, D, P);
    const u = sub(O1, P), v = sub(O2, P), a = Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI;
    const ok = Math.abs(a - 120) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.6),
      circ(O1, dist(O1, A), ACC, 1.4, "none", "5 4"), circ(O2, dist(O2, C), GLD, 1.4, "none", "5 4"),
      seg(P, O1, ACC, 1.8), seg(P, O2, GLD, 1.8), angleArc(P, O1, O2, 18, ORG),
      ...[A, B, C, D, P].map(q => dot(q, DIM, 3)), dot(O1, ACC, 3.5), dot(O2, GLD, 3.5),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"), txt(add(P, [-4, -12]), "P", DIM, 13, "end"),
      txt(add(O1, [12, 4]), "O₁", ACC, 13, "start"), txt(add(O2, [-12, 4]), "O₂", GLD, 13, "end"), txt(add(P, [-22, 8]), "120°", ORG, 12, "end"),
      cap(430, 300, "Square ABCD of side 12 with P on the diagonal AC, nearer C; O₁ and O₂ are the circumcenters of ABP and CDP (dashed circles), and angle O₁PO₂ is 120°." + MM(ok))
    ]);
  })();

  PROB["2016-aime-ii-10"] = (() => {
    // the circle through A and B, and C on it, solved numerically so that AS = 7 and BT = 5; ok checks it
    const kk = 2.360840969484, ph = 2.335848971156, R0 = Math.hypot(6.5, kk), k = 18, Q = (x, y) => [98 + k * x, 194 - k * y];
    const Om = [6.5, kk], Cm = [6.5 + R0 * Math.cos(ph), kk + R0 * Math.sin(ph)];
    const again = X => { const d = sub(X, Cm), w = sub(Cm, Om), t = -2 * (d[0] * w[0] + d[1] * w[1]) / (d[0] * d[0] + d[1] * d[1]); return add(Cm, mul(d, t)); };
    const Sm = again([4, 0]), Tm = again([7, 0]);
    const A = Q(0, 0), B = Q(13, 0), P = Q(4, 0), Qq = Q(7, 0), C = Q(...Cm), S = Q(...Sm), T = Q(...Tm), O = Q(...Om);
    const ok = Math.abs(dist(S, A) / k - 7) < 1e-6 && Math.abs(dist(T, B) / k - 5) < 1e-6 && Math.abs(dist(S, T) / k - 35 / 8) < 1e-6;
    return wrap(430, 300, [
      circ(O, R0 * k, FNT, 1.5), poly([A, B, C], DIM, 2), seg(C, S, ACC, 1.8), seg(C, T, GLD, 1.8),
      seg(A, S, DIM, 1.5, "5 4"), seg(B, T, DIM, 1.5, "5 4"),
      ...[A, B, C, P, Qq, S, T].map(q => dot(q, DIM, 3)),
      txt(add(A, [-12, 4]), "A", DIM, 13, "end"), txt(add(B, [12, 4]), "B", DIM, 13, "start"), txt(add(C, [-6, -10]), "C"),
      txt(add(P, [-8, -8]), "P"), txt(add(Qq, [8, -8]), "Q"), txt(add(S, [-6, 18]), "S"), txt(add(T, [8, 18]), "T"),
      txt(add(mid(A, P), [0, -8]), "4", DIM, 12), txt(add(mid(P, Qq), [0, -8]), "3", DIM, 12), txt(add(mid(Qq, B), [0, -8]), "6", DIM, 12),
      txt(add(mid(A, S), [-12, 0]), "7", DIM, 12, "end"), txt(add(mid(B, T), [12, 0]), "5", DIM, 12, "start"),
      cap(430, 300, "Triangle ABC in its circle, with P and Q on AB (AP = 4, PQ = 3, QB = 6); rays CP and CQ meet the circle again at S and T, with AS = 7 and BT = 5." + MM(ok))
    ]);
  })();

  PROB["2018-aime-ii-14"] = (() => {
    const a = 33 / 5, k = 34, Qf = (x, y) => [70 + k * x, 270 - k * y];
    const ax = (49 - 64 + a * a) / (2 * a);   // A over BC, with AB = 7 and AC = 8
    const Bm = [0, 0], Cm = [a, 0], Am = [ax, Math.sqrt(49 - ax * ax)];
    const Im = K.incenterOf(Am, Bm, Cm), r = Im[1], Xm = [Im[0], 0];
    const d = sub(Xm, Am), w = sub(Am, Im), dd = d[0] * d[0] + d[1] * d[1], bq = 2 * (d[0] * w[0] + d[1] * w[1]), cq = w[0] * w[0] + w[1] * w[1] - r * r;
    const Ym = add(Am, mul(d, (-bq - Math.sqrt(bq * bq - 4 * dd * cq)) / (2 * dd)));
    const Pm = lerp(Am, Bm, 3 / 7), Qm = lerp(Am, Cm, (168 / 59) / 8);
    const A = Qf(...Am), B = Qf(...Bm), C = Qf(...Cm), I = Qf(...Im), X = Qf(...Xm), Y = Qf(...Ym), P = Qf(...Pm), Q = Qf(...Qm);
    const F = foot(I, P, Q), ok = Math.abs(dist(I, F) - r * k) < 1e-6 && dist(F, Y) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), circ(I, r * k, ACC, 1.6), seg(A, X, FNT, 1.5), seg(P, Q, GLD, 2),
      ...[A, B, C, X, P, Q].map(q => dot(q, DIM, 3)), dot(Y, GLD, 3.5),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(X, [0, 18]), "X"),
      txt(add(P, [-12, 2]), "P", DIM, 13, "end"), txt(add(Q, [12, 2]), "Q", DIM, 13, "start"), txt(add(Y, [10, -8]), "Y", GLD, 13, "start"), txt(add(I, [0, 30]), "ω", ACC, 13),
      txt(add(mid(A, P), [-12, 0]), "3", DIM, 12, "end"), txt(add(mid(P, B), [-12, 0]), "4", DIM, 12, "end"), txt(add(mid(A, C), [14, 0]), "8", DIM, 12, "start"),
      cap(430, 300, "The incircle ω of ABC touches BC at X, and AX meets ω again at Y; the tangent at Y meets AB at P and AC at Q, with AP = 3, PB = 4, AC = 8." + MM(ok))
    ]);
  })();

  PROB["2024-amc-12b-22"] = (() => {
    const t = rad(32), k = 260, Q = (x, y) => [80 + k * x, 250 - k * y];   // any triangle with B = 2A; c = AB = 1
    const bc = Math.sin(t) / Math.sin(3 * t), Cm = [1 - bc * Math.cos(2 * t), bc * Math.sin(2 * t)];
    const A = Q(0, 0), B = Q(1, 0), C = Q(...Cm);
    const ang = (V, P, R) => { const u = sub(P, V), v = sub(R, V); return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))); };
    const ok = Math.abs(ang(B, A, C) - 2 * ang(A, B, C)) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), angleArc(A, B, C, 44, ACC), angleArc(B, C, A, 34, GLD),
      ...[A, B, C].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [0, -10]), "C"),
      txt(add(A, [58, -12]), "θ", ACC, 13), txt(add(B, [-36, -24]), "2θ", GLD, 13),
      cap(430, 300, "A triangle with angle B (gold) twice angle A (blue); the sides are to be integers." + MM(ok))
    ]);
  })();

  // ---- Law of Cosines (practice pass, 2026-10-17) ----
  PROB["2024-amc-12a-19"] = (() => {
    const Dm = [0, 0], Am = [5, 0], Cm = [3 * Math.cos(rad(120)), 3 * Math.sin(rad(120))], Om = K.circumcenterOf(Am, Cm, Dm);
    const Bm = sub(mul(foot(Dm, Om, Cm), 2), Dm);   // CB = CD on the same circle: B is D reflected in line OC
    const k = 30, Q = (x, y) => [215 + k * (x - Om[0]), 148 - k * (y - Om[1])];
    const A = Q(...Am), B = Q(...Bm), C = Q(...Cm), D = Q(...Dm), O = Q(...Om), R = dist(O, D);
    const ok = Math.abs(dist(A, C) / k - 7) < 1e-9 && Math.abs(dist(A, B) / k - 8) < 1e-9 && Math.abs(dist(B, C) / k - 3) < 1e-9;
    return wrap(430, 300, [
      circ(O, R, FNT, 1.5), poly([A, B, C, D], DIM, 2), angleArc(D, A, C, 22, ORG),
      ...[A, B, C, D].map(q => dot(q, DIM, 3)),
      txt(add(away(A, O, 14), [0, 4]), "A"), txt(add(away(B, O, 14), [0, 4]), "B"), txt(add(away(C, O, 14), [0, 4]), "C"), txt(add(away(D, O, 14), [0, 4]), "D"),
      txt(add(D, [6, -28]), "120°", ORG, 12, "start"),
      txt(add(mid(D, A), [0, -8]), "5", DIM, 12), txt(add(mid(C, D), [10, 6]), "3", DIM, 12, "start"), txt(add(mid(B, C), [8, 12]), "3", DIM, 12, "start"),
      cap(430, 300, "Cyclic quadrilateral ABCD with BC = CD = 3, DA = 5, and angle CDA = 120°." + MM(ok))
    ]);
  })();

  PROB["2025-amc-12a-8"] = (() => {
    const Am = [0, 0], Bm = [9 * Math.cos(rad(-30)), 9 * Math.sin(rad(-30))], Dm = [24 * Math.cos(rad(30)), 24 * Math.sin(rad(30))];
    const Om = K.circumcenterOf(Am, Bm, Dm), k = 10.5, Q = (x, y) => [215 + k * (x - Om[0]), 148 - k * (y - Om[1])];
    const A = Q(...Am), B = Q(...Bm), D = Q(...Dm), O = K.circumcenterOf(A, B, D), R = dist(O, A);
    const Cc = (() => { const u = [1, 0], t = 2 * ((O[0] - A[0]) * u[0] + (O[1] - A[1]) * u[1]); return add(A, mul(u, t)); })();
    const aD = Math.atan2(D[1] - O[1], D[0] - O[0]), aA = Math.atan2(A[1] - O[1], A[0] - O[0]);
    let da = aA - aD; while (da > 0) da -= 2 * Math.PI;                 // arc D -> A not through B, C
    const E = onC(O, R, (aD + da / 2) * 180 / Math.PI), F = lineInt(A, Cc, B, D);
    const ang = (V, P, Rr) => { const u = sub(P, V), v = sub(Rr, V); return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI; };
    const ok = Math.abs(ang(E, B, Cc) - 30) < 1e-6 && Math.abs(ang(E, Cc, D) - 30) < 1e-6 && Math.abs(dist(B, F) / k - 63 / 11) < 1e-6;
    return wrap(430, 300, [
      circ(O, R, FNT, 1.5), poly([A, B, Cc, D, E], DIM, 2), seg(A, Cc, FNT, 1.5), seg(B, D, FNT, 1.5), seg(A, D, FNT, 1.5), seg(E, B, ACC, 1.5), seg(E, Cc, ACC, 1.5),
      angleArc(E, B, Cc, 40, ACC), angleArc(E, Cc, D, 50, GLD),
      ...[A, B, Cc, D, E, F].map(q => dot(q, DIM, 3)),
      txt(away(A, O, 14), "A"), txt(add(away(B, O, 14), [0, 6]), "B"), txt(add(away(Cc, O, 14), [0, 4]), "C"), txt(away(D, O, 14), "D"), txt(add(away(E, O, 14), [0, 4]), "E"),
      txt(add(F, [4, 18]), "F", DIM, 13, "start"),
      txt(add(mid(A, B), [-8, 14]), "9", DIM, 12, "end"), txt(add(mid(A, D), [-6, -8]), "24", DIM, 12, "end"),
      cap(430, 300, "Pentagon ABCDE in a circle with angles BEC and CED (blue and gold) both 30°; AB = 9, AD = 24, and the diagonals AC and BD cross at F." + MM(ok))
    ]);
  })();

  PROB["2026-aime-i-5"] = (() => {
    const th = Math.acos(29 / 36), k = 190, Q = (x, y) => [105 + k * x, 85 - k * y];
    const Am = [0, 0], Bm = [1, 0], rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
    const Apm = add(Bm, rot(sub(Am, Bm), th)), Bpm = add(Apm, rot(sub(Bm, Apm), -th));
    const A = Q(...Am), B = Q(...Bm), Ap = Q(...Apm), Bp = Q(...Bpm);
    const ok = Math.abs(dist(A, Bp) / k - 4 / 3) < 1e-9 && Math.abs(dist(B, Ap) / k - 1) < 1e-9 && Math.abs(dist(Ap, Bp) / k - 1) < 1e-9;
    return wrap(430, 300, [
      seg(A, B, DIM, 2), seg(B, Ap, ACC, 2), seg(Ap, Bp, GLD, 2), seg(A, Bp, FNT, 1.5, "5 4"),
      angleArc(B, A, Ap, 30, ACC), angleArc(Ap, B, Bp, 30, GLD),
      ...[A, B, Ap, Bp].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(Ap, [-10, -8]), "A′"), txt(add(Bp, [10, -8]), "B′"),
      txt(add(B, [-40, 22]), "θ", ACC, 13), txt(add(Ap, [44, -10]), "θ", GLD, 13),
      txt(add(mid(A, B), [0, 18]), "1", DIM, 12), txt(add(lerp(A, Bp, 0.78), [6, -10]), "4/3", DIM, 12, "start"),
      cap(430, 300, "A is turned counterclockwise by θ about B to A′ (blue), then B is turned clockwise by θ about A′ to B′ (gold); AB = 1 and AB′ = 4/3." + MM(ok))
    ]);
  })();

  PROB["2026-aime-i-14"] = (() => {
    // sides found numerically so that the squares add to 308 and the diagonals' squares to 800; the last two close the pentagon
    const u = [0, 1, 2, 3, 4].map(i => [Math.cos(rad(72 * i)), Math.sin(rad(72 * i))]);
    const a = [6.77422, 7.92370, 8.53810];
    const r = [0, 1, 2].reduce((s, i) => add(s, mul(u[i], a[i])), [0, 0]), det = u[3][0] * u[4][1] - u[3][1] * u[4][0];
    a.push((-r[0] * u[4][1] + r[1] * u[4][0]) / det, (-u[3][0] * r[1] + u[3][1] * r[0]) / det);
    const k = 19, V = [[0, 0]]; for (let i = 0; i < 4; i++) V.push(add(V[i], mul(u[i], a[i])));
    const cx = V.reduce((s, p) => add(s, p), [0, 0]).map(z => z / 5), P = V.map(p => [215 + k * (p[0] - cx[0]), 150 - k * (p[1] - cx[1])]);
    const s2 = a.reduce((s, x) => s + x * x, 0), d2 = [0, 1, 2, 3, 4].reduce((s, i) => s + (dist(P[i], P[(i + 2) % 5]) / k) ** 2, 0);
    const ok = Math.abs(s2 - 308) < 0.01 && Math.abs(d2 - 800) < 0.01 && Math.abs(a.reduce((s, x) => s + x, 0) ** 2 - 676 * Math.sqrt(5)) < 0.05;
    const O = mul(P.reduce((s, p) => add(s, p), [0, 0]), 1 / 5);
    return wrap(430, 300, [
      ...[0, 1, 2, 3, 4].map(i => seg(P[i], P[(i + 2) % 5], FNT, 1.4, "5 4")),
      poly(P, DIM, 2),
      ...P.map((p, i) => angleArc(p, P[(i + 4) % 5], P[(i + 1) % 5], 16, ACC)),
      ...P.map(p => dot(p, DIM, 3)),
      ...[0, 1, 2, 3, 4].map(i => txt(add(away(mid(P[i], P[(i + 1) % 5]), O, 14), [0, 5]), "a" + "₁₂₃₄₅"[i], DIM, 13)),
      cap(430, 300, "An equiangular pentagon: every angle (blue) is 108°. The squares of the sides a₁, ..., a₅ add to 308, and the squares of the five dashed diagonals add to 800." + MM(ok))
    ]);
  })();

  PROB["1989-aime-10"] = (() => {
    const A = [80, 240], B = [360, 240], C = [150, 70];
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), angleArc(A, B, C, 30, ACC), angleArc(B, C, A, 34, ACC), angleArc(C, A, B, 26, GLD),
      ...[A, B, C].map(q => dot(q, DIM, 3)),
      txt(add(A, [42, -10]), "α", ACC, 13), txt(add(B, [-44, -8]), "β", ACC, 13), txt(add(C, [6, 40]), "γ", GLD, 13),
      txt(add(mid(B, C), [12, -6]), "a", DIM, 13, "start"), txt(add(mid(A, C), [-12, -4]), "b", DIM, 13, "end"), txt(add(mid(A, B), [0, 20]), "c", DIM, 13),
      cap(430, 300, "A triangle with sides a, b, c opposite the angles α, β, γ; the condition a² + b² = 1989c² makes c tiny next to a and b, so the real γ is a very small angle, and the figure shows only the labels.")
    ]);
  })();

  PROB["2003-aime-i-12"] = (() => {
    const cA = 7 / 9, sA = Math.sqrt(1 - cA * cA), k = 1.15, Q = (x, y) => [70 + k * x, 250 - k * y];
    const Am = [0, 0], Bm = [180, 0], Dm = [170 * cA, 170 * sA];       // AD = 170, so BC = 110 by the perimeter
    const dd = Math.hypot(Dm[0] - Bm[0], Dm[1] - Bm[1]), ex = sub(Dm, Bm).map(z => z / dd), x = (110 * 110 - 180 * 180 + dd * dd) / (2 * dd), h = Math.sqrt(110 * 110 - x * x);
    const Cm = add(add(Bm, mul(ex, x)), mul([ex[1], -ex[0]], h));
    const A = Q(...Am), B = Q(...Bm), C = Q(...Cm), D = Q(...Dm);
    const ang = (V, P, R) => { const u = sub(P, V), v = sub(R, V); return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))); };
    const ok = Math.abs(dist(C, D) / k - 180) < 1e-6 && Math.abs(ang(A, B, D) - ang(C, B, D)) < 1e-9 && Math.abs((dist(A, D) + dist(B, C)) / k - 280) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2), angleArc(A, B, D, 28, ACC), angleArc(C, D, B, 28, ACC),
      ...[A, B, C, D].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [12, -4]), "C"), txt(add(D, [-10, -8]), "D"),
      txt(add(mid(A, B), [0, 18]), "180", DIM, 12), txt(add(mid(C, D), [0, -10]), "180", DIM, 12),
      cap(430, 300, "Convex quadrilateral ABCD with AB = CD = 180, equal angles at A and C (blue), AD ≠ BC, and perimeter 640." + MM(ok))
    ]);
  })();

  PROB["2004-aime-ii-11"] = (() => {
    const k = 0.3, V = [215, 40], r = 600 * k, h = 200 * Math.sqrt(7) * k, L = [215 - r, 40 + h], R = [215 + r, 40 + h];
    const P1 = lerp(V, L, 125 / 800), P2 = lerp(V, R, 375 * Math.SQRT2 / 800);
    const ok = Math.abs(dist(V, L) / k - 800) < 1e-6;
    return wrap(430, 300, [
      `<ellipse cx="215" cy="${K.r1(40 + h)}" rx="${K.r1(r)}" ry="30" fill="none" stroke="${DIM}" stroke-width="2"/>`,
      seg(V, L, DIM, 2), seg(V, R, DIM, 2), seg(V, [215, 40 + h], FNT, 1.4, "5 4"), seg([215, 40 + h], R, FNT, 1.4, "5 4"),
      dot(V, DIM, 3), dot(P1, ACC, 4), dot(P2, GLD, 4),
      txt(add(V, [0, -10]), "V"), txt(add(P1, [-10, 0]), "125", ACC, 12, "end"), txt(add(P2, [10, 4]), "375√2", GLD, 12, "start"),
      txt(add(mid([215, 40 + h], R), [0, 16]), "600", DIM, 12), txt(add(mid(V, [215, 40 + h]), [8, 0]), "200√7", DIM, 12, "start"),
      cap(430, 300, "The cone (radius 600, height 200√7). The fly starts 125 from the vertex V (blue) and ends on the exactly opposite side, 375√2 from V (gold)." + MM(ok))
    ]);
  })();

  PROB["2005-aime-i-7"] = (() => {
    const s = 9 + Math.sqrt(141), k = 15, Q = (x, y) => [60 + k * x, 250 - k * y];
    const A = Q(0, 0), B = Q(s, 0), D = Q(10 * Math.cos(rad(60)), 10 * Math.sin(rad(60))), C = Q(s + 8 * Math.cos(rad(120)), 8 * Math.sin(rad(120)));
    const ok = Math.abs(dist(C, D) / k - 12) < 1e-9;
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2), angleArc(A, B, D, 30, ACC), angleArc(B, C, A, 30, ACC),
      ...[A, B, C, D].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(A, [40, -8]), "60°", ACC, 12, "start"), txt(add(B, [-40, -8]), "60°", ACC, 12, "end"),
      txt(add(mid(A, D), [-12, 0]), "10", DIM, 12, "end"), txt(add(mid(B, C), [12, 0]), "8", DIM, 12, "start"), txt(add(mid(C, D), [0, -10]), "12", DIM, 12),
      cap(430, 300, "Quadrilateral ABCD with BC = 8, CD = 12, AD = 10 and 60° angles at A and B." + MM(ok))
    ]);
  })();

  PROB["2009-aime-i-15"] = (() => {
    const k = 17, Q = (x, y) => [95 + k * x, 200 - k * y];
    const ax = (100 - 256 + 196) / 28, Bm = [0, 0], Cm = [14, 0], Am = [ax, Math.sqrt(100 - ax * ax)], Dm = [6, 0];   // AB = 10, CA = 16; D at BD = 6
    const A = Q(...Am), B = Q(...Bm), C = Q(...Cm), D = Q(...Dm);
    const IB = K.incenterOf(A, B, D), IC = K.incenterOf(A, C, D), O1 = K.circumcenterOf(B, IB, D), O2 = K.circumcenterOf(C, IC, D);
    const P = sub(mul(foot(D, O1, O2), 2), D);                        // the second common point: D reflected in the line of centers
    const ang = (V, X, Y) => { const u = sub(X, V), v = sub(Y, V); return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI; };
    const ok = Math.abs(ang(P, B, C) - 150) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), seg(A, D, DIM, 1.6),
      circ(O1, dist(O1, B), ACC, 1.3, "none", "5 4"), circ(O2, dist(O2, C), GLD, 1.3, "none", "5 4"),
      seg(B, P, FNT, 1.4), seg(C, P, FNT, 1.4),
      ...[A, B, C, D].map(q => dot(q, DIM, 3)), dot(IB, ACC, 3.5), dot(IC, GLD, 3.5), dot(P, PUR, 3.5),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [4, 18]), "D"),
      txt(add(IB, [-8, -6]), subT("I", "B"), ACC, 12, "end"), txt(add(IC, [8, -6]), subT("I", "C"), GLD, 12, "start"), txt(add(P, [0, 18]), "P", PUR, 13),
      cap(430, 300, "Triangle ABC (AB = 10, BC = 14, CA = 16) with D inside BC; the circles through B, I<sub>B</sub>, D and through C, I<sub>C</sub>, D (dashed) meet again at P." + MM(ok))
    ]);
  })();

  PROB["2012-aime-ii-13"] = (() => {
    const s = Math.sqrt(111), k = 13.5, A = [250, 115], th = Math.acos(211 / 222) * 180 / Math.PI;
    const at = deg => onC(A, s * k, -deg);                                  // angles measured counterclockwise on screen
    const B = at(-90 - 30), C = at(-90 + 30 - 60 + 60), b0 = -120;
    const Bp = at(b0), Cp = at(b0 + 60), D1 = at(b0 + th), D2 = at(b0 - th);
    const E = [at(b0 + th + 60), at(b0 + th - 60), at(b0 - th + 60), at(b0 - th - 60)];
    const ok = Math.abs(dist(Bp, D1) / k - Math.sqrt(11)) < 1e-9 && Math.abs(E.reduce((t, e) => t + (dist(Cp, e) / k) ** 2, 0) - 677) < 1e-6;
    return wrap(430, 300, [
      poly([A, Bp, Cp], DIM, 2.2),
      poly([A, D1, E[0]], ACC, 1.3, "none"), poly([A, D1, E[1]], ACC, 1.3, "none"), poly([A, D2, E[2]], GLD, 1.3, "none"), poly([A, D2, E[3]], GLD, 1.3, "none"),
      ...[A, Bp, Cp].map(q => dot(q, DIM, 3.5)), dot(D1, ACC, 3.5), dot(D2, GLD, 3.5), ...E.slice(0, 2).map(q => dot(q, ACC, 3)), ...E.slice(2).map(q => dot(q, GLD, 3)),
      txt(add(A, [8, -8]), "A", DIM, 13, "start"), txt(away(Bp, A, 13), "B"), txt(away(Cp, A, 13), "C"),
      txt(away(D1, A, 14), subT("D", "1"), ACC), txt(away(D2, A, 14), subT("D", "2"), GLD),
      ...E.map((e, i) => txt(add(away(e, A, 14), [0, 4]), subT("E", String(i + 1)), i < 2 ? ACC : GLD)),
      cap(430, 300, "Equilateral triangle ABC of side √111 (black) and the four triangles congruent to it at A, with BD₁ = BD₂ = √11." + MM(ok))
    ]);
  })();

  PROB["2012-aime-ii-15"] = (() => {
    const k = 26, Q = (x, y) => [124 + k * x, 168 - k * y];
    const ax = (25 - 9 + 49) / 14, Bm = [0, 0], Cm = [7, 0], Am = [ax, -Math.sqrt(25 - ax * ax)];
    const A = Q(...Am), B = Q(...Bm), C = Q(...Cm), O = K.circumcenterOf(A, B, C), R = dist(O, A), D = Q(35 / 8, 0);
    const u = norm(sub(D, A)), w = sub(A, O), t = -2 * (u[0] * w[0] + u[1] * w[1]), E = add(A, mul(u, t));
    const G = mid(D, E), g = dist(D, E) / 2, Fx = sub(mul(foot(E, O, G), 2), E);   // F: E reflected in the line of centers OG
    const ok = Math.abs(dist(A, Fx) ** 2 / (k * k) - 900 / 19) < 1e-6 && Math.abs(dist(Fx, O) - R) < 1e-6;
    return wrap(430, 300, [
      circ(O, R, FNT, 1.5), circ(G, g, ACC, 1.4, "none", "5 4"), poly([A, B, C], DIM, 2), seg(A, E, DIM, 1.6), seg(A, Fx, GLD, 2),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3)), dot(Fx, GLD, 3.5),
      txt(add(A, [0, 18]), "A"), txt(add(B, [-12, 0]), "B", DIM, 13, "end"), txt(add(C, [12, 0]), "C", DIM, 13, "start"), txt(add(D, [10, 14]), "D", DIM, 13, "start"),
      txt(add(E, [-8, 22]), "E", DIM, 13, "end"), txt(away(Fx, O, 14), "F", GLD), txt(add(G, [g + 6, 0]), "γ", ACC, 13, "start"),
      cap(430, 300, "Triangle ABC (AB = 5, BC = 7, AC = 3) in its circle ω; the bisector from A meets BC at D and ω at E, and the circle γ on diameter DE (dashed) meets ω again at F." + MM(ok))
    ]);
  })();

  PROB["2018-aime-ii-12"] = (() => {
    const k = 13, Q = (x, y) => [55 + k * x, 210 - k * y];
    const Bm = [0, 0], Cm = [14, 0], Am = [6, 8];                          // the case where P is the midpoint of BD
    const dd = dist(Am, Cm), ex = sub(Am, Cm).map(z => z / dd), x = (100 - 260 + dd * dd) / (2 * dd), h = Math.sqrt(100 - x * x);
    const Dm = add(add(Cm, mul(ex, x)), mul([-ex[1], ex[0]], -h));
    const A = Q(...Am), B = Q(...Bm), C = Q(...Cm), D = Q(...Dm), P = lineInt(A, C, B, D);
    const ar = (U, V, W) => Math.abs((V[0] - U[0]) * (W[1] - U[1]) - (W[0] - U[0]) * (V[1] - U[1])) / 2;
    const ok = Math.abs(dist(A, D) / k - 2 * Math.sqrt(65)) < 1e-9 && Math.abs(ar(A, P, B) + ar(C, P, D) - ar(B, P, C) - ar(A, P, D)) < 1e-6;
    return wrap(430, 300, [
      poly([A, P, B], "none", 0, ACCS), poly([C, P, D], "none", 0, ACCS), poly([B, P, C], "none", 0, GLDS), poly([A, P, D], "none", 0, GLDS),
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.5), seg(B, D, FNT, 1.5),
      ...[A, B, C, D, P].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, -6]), "A", DIM, 13, "end"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [8, -8]), "D", DIM, 13, "start"), txt(add(P, [0, 20]), "P"),
      txt(add(mid(A, B), [-14, 4]), "10", DIM, 12, "end"), txt(add(mid(B, C), [0, 18]), "14", DIM, 12), txt(add(mid(C, D), [14, 4]), "10", DIM, 12, "start"), txt(add(mid(A, D), [0, -10]), "2√65", DIM, 12),
      cap(430, 300, "Convex quadrilateral ABCD with AB = CD = 10, BC = 14, AD = 2√65; the blue triangles APB and CPD together have the same area as the gold BPC and APD." + MM(ok))
    ]);
  })();

  // Fit points given in math coordinates (y up) into the 430 x 300 frame, leaving `m` pixels of margin;
  // returns the map Q and its scale k, so lengths can be checked in the problem's own units.
  const fitQ = (pts, m = 40, W = 430, H = 270) => {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 2 * m) / (x1 - x0), (H - 2 * m) / (y1 - y0));
    const ox = (W - k * (x1 - x0)) / 2, oy = (H - k * (y1 - y0)) / 2;
    const Q = p => [ox + k * (p[0] - x0), oy + k * (y1 - p[1])];
    Q.k = k; return Q;
  };
  const circ3 = (P1, P2, P3) => { const O = K.circumcenterOf(P1, P2, P3); return [O, dist(O, P1)]; };
  const angAt = (V, P, R) => { const u = sub(P, V), v = sub(R, V); return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))); };

  PROB["2019-aime-i-13"] = (() => {
    const cx = 27 / 8, Am = [0, 0], Bm = [4, 0], Cm = [cx, Math.sqrt(36 - cx * cx)];
    const Dm = [4 + 5 * (1 + Math.SQRT2) / 4, 0], Em = [4 + (5 + 21 * Math.SQRT2) / 4, 0];
    const [O1m, r1m] = circ3(Am, Cm, Dm), [O2m, r2m] = circ3(Em, Bm, Cm), Fm = sub(mul(foot(Cm, O1m, O2m), 2), Cm);
    const Q = fitQ([Am, Em, Cm, Fm, [O1m[0], O1m[1] - r1m], [O2m[0], O2m[1] - r2m], [O2m[0], O2m[1] + r2m]], 22), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em), F = Q(Fm), O1 = Q(O1m), O2 = Q(O2m);
    const ok = Math.abs(dist(D, F) / k - 2) < 1e-9 && Math.abs(dist(E, F) / k - 7) < 1e-9;
    return wrap(430, 300, [
      circ(O1, r1m * k, ACC, 1.3, "none", "5 4"), circ(O2, r2m * k, GLD, 1.3, "none", "5 4"),
      seg(A, C, DIM, 2), seg(B, C, DIM, 2), seg(A, E, DIM, 2), seg(C, D, FNT, 1.3), seg(C, E, FNT, 1.3), seg(D, F, DIM, 1.6), seg(E, F, DIM, 1.6),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3)), dot(F, PUR, 3.5),
      txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(B, [0, -8]), "B"), txt(add(C, [0, -10]), "C"), txt(add(D, [0, -8]), "D"), txt(add(E, [10, 4]), "E", DIM, 13, "start"), txt(add(F, [0, 18]), "F", PUR),
      cap(430, 300, "Triangle ABC (AB = 4, BC = 5, CA = 6), with D and E on ray AB beyond B; the circles through A, C, D (blue) and E, B, C (gold) meet again at F, with DF = 2 and EF = 7." + MM(ok))
    ]);
  })();

  PROB["2019-aime-ii-11"] = (() => {
    const ax = (49 - 81 + 64) / 16, Bm = [0, 0], Cm = [8, 0], Am = [ax, Math.sqrt(49 - ax * ax)];
    // the center of a circle tangent to a line at A lies on the perpendicular there, equally far from A and the other point
    const ctr = (P, dir) => { const n = [-dir[1], dir[0]], t = ((P[0] - Am[0]) ** 2 + (P[1] - Am[1]) ** 2) / (2 * ((P[0] - Am[0]) * n[0] + (P[1] - Am[1]) * n[1])); return add(Am, mul(n, t)); };
    const O1m = ctr(Bm, norm(sub(Cm, Am))), O2m = ctr(Cm, norm(sub(Bm, Am))), Km = sub(mul(foot(Am, O1m, O2m), 2), Am);
    const r1m = dist(O1m, Am), r2m = dist(O2m, Am);
    const Q = fitQ([Bm, Cm, Am, [O1m[0] - r1m, O1m[1]], [O1m[0], O1m[1] + r1m], [O2m[0] + r2m, O2m[1]], [O2m[0], O2m[1] + r2m], [O1m[0], O1m[1] - r1m], [O2m[0], O2m[1] - r2m]], 18), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), Kp = Q(Km);
    const ok = Math.abs(dist(A, Kp) / k - 4.5) < 1e-9;
    return wrap(430, 300, [
      circ(Q(O1m), r1m * k, ACC, 1.3, "none", "5 4"), circ(Q(O2m), r2m * k, GLD, 1.3, "none", "5 4"),
      poly([A, B, C], DIM, 2), seg(A, Kp, PUR, 1.8),
      ...[A, B, C].map(q => dot(q, DIM, 3)), dot(Kp, PUR, 3.5),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(Kp, [0, 18]), "K", PUR),
      txt(add(Q(O1m), [-r1m * k * 0.72, -r1m * k * 0.72]), subT("ω", "1"), ACC, 13), txt(add(Q(O2m), [r2m * k * 0.72, -r2m * k * 0.72]), subT("ω", "2"), GLD, 13),
      cap(430, 300, "Triangle ABC (AB = 7, BC = 8, CA = 9). ω₁ (blue) passes through B and touches AC at A; ω₂ (gold) passes through C and touches AB at A; they meet again at K." + MM(ok))
    ]);
  })();

  PROB["2019-aime-ii-15"] = (() => {
    const kc = 5 / Math.sqrt(56), sA = Math.sqrt(1 - kc * kc), b = Math.sqrt(1000) / kc, c = Math.sqrt(875) / kc;
    const Am = [0, 0], Bm = [c, 0], Cm = [b * kc, b * sA], Pm = [b * kc, 0], Qm = mul(Cm, c * kc / b);
    const [Om, R] = circ3(Am, Bm, Cm);
    const u = norm(sub(Qm, Pm)), w = sub(Pm, Om), pb = u[0] * w[0] + u[1] * w[1], disc = Math.sqrt(pb * pb - (w[0] * w[0] + w[1] * w[1] - R * R));
    const Xm = add(Pm, mul(u, -pb - disc)), Ym = add(Pm, mul(u, -pb + disc));
    const Q = fitQ([[Om[0] - R, Om[1]], [Om[0] + R, Om[1]], [Om[0], Om[1] - R], [Om[0], Om[1] + R]], 12), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), P = Q(Pm), Qq = Q(Qm), X = Q(Xm), Y = Q(Ym);
    const ok = Math.abs(dist(X, P) / k - 10) < 1e-6 && Math.abs(dist(P, Qq) / k - 25) < 1e-6 && Math.abs(dist(Qq, Y) / k - 15) < 1e-6;
    return wrap(430, 300, [
      circ(Q(Om), R * k, FNT, 1.5), poly([A, B, C], DIM, 2), seg(C, P, FNT, 1.3), seg(B, Qq, FNT, 1.3), seg(X, Y, ACC, 1.8),
      rightAngle(P, B, C, 7), rightAngle(Qq, C, B, 7),
      ...[A, B, C].map(q => dot(q, DIM, 3)), ...[P, Qq, X, Y].map(q => dot(q, ACC, 3)),
      txt(add(A, [-10, 6]), "A", DIM, 13, "end"), txt(add(B, [10, 6]), "B", DIM, 13, "start"), txt(add(C, [0, -10]), "C"),
      txt(add(P, [0, 18]), "P", ACC), txt(add(Qq, [-10, -4]), "Q", ACC, 13, "end"), txt(add(X, [-10, 8]), "X", ACC, 13, "end"), txt(add(Y, [10, -4]), "Y", ACC, 13, "start"),
      cap(430, 300, "Acute triangle ABC with P and Q the feet of the altitudes from C and B; line PQ meets the circumcircle at X and Y, with XP = 10, PQ = 25, QY = 15." + MM(ok))
    ]);
  })();

  PROB["2020-aime-i-13"] = (() => {
    const ax = (16 - 36 + 25) / 10, Bm = [0, 0], Cm = [5, 0], Am = [ax, Math.sqrt(16 - ax * ax)], Dm = [20 / 10, 0];   // BD = 5·4/10 = 2
    const Mm = mid(Am, Dm), dir = perp(sub(Dm, Am));
    const bis = (V, P, R) => add(V, add(norm(sub(P, V)), norm(sub(R, V))));
    const Em = lineInt(Mm, add(Mm, dir), Bm, bis(Bm, Am, Cm)), Fm = lineInt(Mm, add(Mm, dir), Cm, bis(Cm, Am, Bm));
    const Q = fitQ([Am, Bm, Cm, Em, Fm], 30), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em), F = Q(Fm), M = Q(Mm);
    const ar = Math.abs((Em[0] - Am[0]) * (Fm[1] - Am[1]) - (Fm[0] - Am[0]) * (Em[1] - Am[1])) / 2;
    const ok = Math.abs(ar - 15 * Math.sqrt(7) / 14) < 1e-9;
    return wrap(430, 300, [
      poly([A, E, F], "none", 0, GLDS), poly([A, B, C], DIM, 2), seg(A, D, DIM, 1.6), seg(E, F, ACC, 1.6), seg(B, E, FNT, 1.3), seg(C, F, FNT, 1.3),
      rightAngle(M, A, E, 7), poly([A, E, F], GLD, 1.6),
      ...[A, B, C, D].map(q => dot(q, DIM, 3)), dot(E, ACC, 3.5), dot(F, ACC, 3.5),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [0, 18]), "D"),
      txt(away(E, M, 14), "E", ACC), txt(away(F, M, 14), "F", ACC),
      cap(430, 300, "Triangle ABC (AB = 4, BC = 5, CA = 6) with the bisector AD; the perpendicular bisector of AD (blue) meets the bisectors from B and C at E and F, and triangle AEF is shaded." + MM(ok))
    ]);
  })();

  PROB["2020-aime-ii-15"] = (() => {
    const cA = 11 / 16, A0 = Math.acos(cA), dBC = Math.acos(85 / 88), Bang = (Math.PI - A0 + dBC) / 2, Cang = (Math.PI - A0 - dBC) / 2;
    const Bm = [0, 0], Cm = [22, 0], Am = lineInt(Bm, [Math.cos(Bang), Math.sin(Bang)], Cm, [22 - Math.cos(Cang), Math.sin(Cang)]);
    const Tm = [11, -Math.sqrt(256 - 121)], Xm = foot(Tm, Am, Bm), Ym = foot(Tm, Am, Cm);
    const Q = fitQ([Am, Bm, Cm, Tm, Xm, Ym], 26), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), T = Q(Tm), X = Q(Xm), Y = Q(Ym);
    const s2 = (P, R) => (dist(P, R) / k) ** 2, ok = Math.abs(s2(T, X) + s2(T, Y) + s2(X, Y) - 1143) < 1e-6 && Math.abs(s2(X, Y) - 717) < 1e-6;
    const [Om, R] = circ3(Am, Bm, Cm);
    return wrap(430, 300, [
      circ(Q(Om), R * k, FNT, 1.4), poly([A, B, C], DIM, 2), seg(T, B, ACC, 1.6), seg(T, C, ACC, 1.6),
      seg(X, B, FNT, 1.3, "4 3"), seg(Y, C, FNT, 1.3, "4 3"), seg(T, X, GLD, 1.6), seg(T, Y, GLD, 1.6), seg(X, Y, GLD, 1.6),
      rightAngle(X, T, A, 7), rightAngle(Y, T, A, 7),
      ...[A, B, C, T].map(q => dot(q, DIM, 3)), dot(X, GLD, 3), dot(Y, GLD, 3),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-12, 0]), "B", DIM, 13, "end"), txt(add(C, [12, 0]), "C", DIM, 13, "start"), txt(add(T, [0, 18]), "T"),
      txt(away(X, T, 12), "X", GLD), txt(away(Y, T, 12), "Y", GLD),
      cap(430, 300, "The tangents to the circumcircle at B and C meet at T (BT = CT = 16, BC = 22); X and Y are the feet of the perpendiculars from T to lines AB and AC." + MM(ok))
    ]);
  })();

  PROB["2021-aime-i-11"] = (() => {
    // cyclic quadrilateral with sides 4, 5, 6, 7: the diagonal AC from the cosine of angle B, using B + D = 180°
    const cB = (16 + 25 - 36 - 49) / (2 * (20 + 42)), ac = Math.sqrt(16 + 25 - 40 * cB);
    const Am = [0, 0], Cm = [ac, 0], ax = (16 - 25 + ac * ac) / (2 * ac), Bm = [ax, -Math.sqrt(16 - ax * ax)], dx = (49 - 36 + ac * ac) / (2 * ac), Dm = [dx, Math.sqrt(49 - dx * dx)];
    const A1m = foot(Am, Bm, Dm), C1m = foot(Cm, Bm, Dm), B1m = foot(Bm, Am, Cm), D1m = foot(Dm, Am, Cm);
    const [Om, R] = circ3(Am, Bm, Cm);
    const Q = fitQ([[Om[0] - R, Om[1]], [Om[0] + R, Om[1]], [Om[0], Om[1] - R], [Om[0], Om[1] + R]], 14), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), A1 = Q(A1m), B1 = Q(B1m), C1 = Q(C1m), D1 = Q(D1m);
    const per = (dist(A1, B1) + dist(B1, C1) + dist(C1, D1) + dist(D1, A1)) / k;
    const ok = Math.abs(dist(C, D) / k - 6) < 1e-9 && Math.abs(per - 242 / 59) < 1e-9;
    return wrap(430, 300, [
      circ(Q(Om), R * k, FNT, 1.4), poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.3), seg(B, D, FNT, 1.3),
      seg(A, A1, FNT, 1.1, "3 3"), seg(C, C1, FNT, 1.1, "3 3"), seg(B, B1, FNT, 1.1, "3 3"), seg(D, D1, FNT, 1.1, "3 3"),
      poly([A1, B1, C1, D1], ACC, 1.8, ACCS),
      ...[A, B, C, D].map(q => dot(q, DIM, 3)), ...[A1, B1, C1, D1].map(q => dot(q, ACC, 2.6)),
      txt(add(A, [-10, 4]), "A", DIM, 13, "end"), txt(add(B, [0, 18]), "B"), txt(add(C, [10, 4]), "C", DIM, 13, "start"), txt(add(D, [10, 4]), "D", DIM, 13, "start"),
      cap(430, 300, "Cyclic quadrilateral ABCD (AB = 4, BC = 5, CD = 6, DA = 7). The feet A₁, C₁ on BD and B₁, D₁ on AC (dotted perpendiculars) form the small blue quadrilateral A₁B₁C₁D₁." + MM(ok))
    ]);
  })();

  PROB["2021-aime-ii-5"] = (() => {
    // the two triangles with sides 4 and 10 and the same area: the angle between them θ or 180° − θ
    const th = rad(55), k = 24, Q = (x, y) => [165 + k * x, 230 - k * y];
    const Bm = [0, 0], Cm = [10, 0], A1m = [4 * Math.cos(th), 4 * Math.sin(th)], A2m = [-4 * Math.cos(th), 4 * Math.sin(th)];
    const B = Q(...Bm), C = Q(...Cm), A1 = Q(...A1m), A2 = Q(...A2m);
    const ok = Math.abs(A1m[1] - A2m[1]) < 1e-12 && Math.abs(Math.hypot(...A2m) - 4) < 1e-12;
    return wrap(430, 300, [
      poly([B, C, A1], ACC, 2, ACCS), poly([B, C, A2], GLD, 2), seg(A2, A1, FNT, 1.3, "4 4"),
      angleArc(B, C, A1, 26, ACC), angleArc(B, C, A2, 40, GLD),
      ...[B, C, A1, A2].map(q => dot(q, DIM, 3)),
      txt(add(mid(B, C), [0, 18]), "10", DIM, 12), txt(add(mid(B, A1), [12, 6]), "4", ACC, 12, "start"), txt(add(mid(B, A2), [-12, 10]), "4", GLD, 12, "end"),
      txt(add(B, [30, -6]), "θ", ACC, 13, "start"), txt(add(B, [-2, -54]), "180° − θ", GLD, 12),
      cap(430, 300, "Two sides 4 and 10 with the angle θ (blue) or 180° − θ (gold) between them: the same height over the side 10, so the same area." + MM(ok))
    ]);
  })();

  PROB["2023-aime-i-12"] = (() => {
    const k = 5.1, Q = (x, y) => [75 + k * x, 270 - k * y], h = 55 * Math.sqrt(3) / 2;
    const Am = [27.5, h], Bm = [0, 0], Cm = [55, 0], Dm = lerp(Bm, Cm, 7 / 55), Em = lerp(Cm, Am, 30 / 55), Fm = lerp(Am, Bm, 40 / 55);
    // P: the point with cot θ = 1/(5√3) from each foot; from D it lies at height d along BC's normal with DX = d cot θ
    const ct = 1 / (5 * Math.sqrt(3)), Pm = [8 + 8 / 19, 0]; Pm[1] = (Pm[0] - 7) / ct;
    const A = Q(...Am), B = Q(...Bm), C = Q(...Cm), D = Q(...Dm), E = Q(...Em), F = Q(...Fm), P = Q(...Pm);
    const ok = Math.abs(Math.tan(angAt(E, A, P)) ** 2 - 75) < 1e-6 && Math.abs(Math.tan(angAt(F, B, P)) ** 2 - 75) < 1e-6 && Math.abs(Math.tan(angAt(D, C, P)) ** 2 - 75) < 1e-6;
    return wrap(430, 300, [
      poly([A, B, C], DIM, 2), seg(P, D, ACC, 1.6), seg(P, E, ACC, 1.6), seg(F, add(F, mul(norm(sub(P, F)), 28)), ACC, 1.6),   // FP is short: the ray from F runs past P so the marker sits on it
      angleArc(D, C, P, 18, GLD), angleArc(E, A, P, 18, GLD), angleArc(F, B, P, 18, GLD),
      ...[A, B, C, D, E, F].map(q => dot(q, DIM, 3)), dot(P, ACC, 3.5),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 14]), "B"), txt(add(C, [10, 14]), "C"), txt(add(D, [0, 18]), "D"),
      txt(add(E, [12, 0]), "E", DIM, 13, "start"), txt(add(F, [-12, 0]), "F", DIM, 13, "end"), txt(add(P, [-4, -10]), "P", ACC),
      cap(430, 300, "Equilateral triangle ABC of side 55 with BD = 7, CE = 30, AF = 40; the point P makes the three gold angles AEP, BFP, CDP equal." + MM(ok))
    ]);
  })();

  PROB["2024-aime-i-10"] = (() => {
    const ax = (25 - 100 + 81) / 18, Bm = [0, 0], Cm = [9, 0], Am = [ax, Math.sqrt(25 - ax * ax)];
    const [Om, R] = circ3(Am, Bm, Cm), Dm = [4.5, -Math.sqrt((225 / 22) ** 2 - 4.5 ** 2)];
    const u = norm(sub(Dm, Am)), Pm = add(Am, mul(u, 100 / 13));
    const Q = fitQ([[Om[0] - R, Om[1]], [Om[0] + R, Om[1]], [Om[0], Om[1] + R], Dm], 16), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), P = Q(Pm);
    const ok = Math.abs(dist(Q(Om), P) / k - R) < 1e-9 && Math.abs(dist(Q(Om), B) / k - R) < 1e-9;
    return wrap(430, 300, [
      circ(Q(Om), R * k, FNT, 1.4), poly([A, B, C], DIM, 2), seg(B, D, ACC, 1.6), seg(C, D, ACC, 1.6), seg(A, D, GLD, 1.6),
      ...[A, B, C, D].map(q => dot(q, DIM, 3)), dot(P, GLD, 3.5),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-12, 0]), "B", DIM, 13, "end"), txt(add(C, [12, 0]), "C", DIM, 13, "start"), txt(add(D, [0, 18]), "D"), txt(add(P, [12, 4]), "P", GLD, 13, "start"),
      cap(430, 300, "Triangle ABC (AB = 5, BC = 9, CA = 10) in its circle; the tangents at B and C meet at D, and AD meets the circle again at P." + MM(ok))
    ]);
  })();

  // 2017 AMC 10B #19: the equilateral triangle ABC with each side extended three times its length.
  PROB["2017-amc-10b-19"] = PROB["2017-amc-12b-15"] = (() => {
    const Am = [0, 0], Bm = [1, 0], Cm = [0.5, Math.sqrt(3) / 2];
    const Bp = add(Bm, mul(sub(Bm, Am), 3)), Cp = add(Cm, mul(sub(Cm, Bm), 3)), Ap = add(Am, mul(sub(Am, Cm), 3));
    const Q = fitQ([Ap, Bp, Cp], 24);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), A1 = Q(Ap), B1 = Q(Bp), C1 = Q(Cp);
    const ok = Math.abs(dist(B, B1) - 3 * dist(A, B)) < 1e-9 && Math.abs(dist(C, C1) - 3 * dist(B, C)) < 1e-9 && Math.abs(dist(A, A1) - 3 * dist(C, A)) < 1e-9;
    return wrap(430, 270, [
      poly([A1, B1, C1], ACC, 1.8, ACCS), poly([A, B, C], GLD, 2, GLDS),
      seg(A, B1, DIM, 1.8), seg(B, C1, DIM, 1.8), seg(C, A1, DIM, 1.8),
      ...[A, B, C, A1, B1, C1].map(q => dot(q, DIM, 3.2)),
      gapLabel(A, [B, C, A1, B1], "A", DIM, 12.5, 13), gapLabel(B, [A, C, B1, C1], "B", DIM, 12.5, 13), gapLabel(C, [A, B, A1, C1], "C", DIM, 12.5, 13),
      gapLabel(A1, [B1, C1], "A′"), gapLabel(B1, [A1, C1], "B′"), gapLabel(C1, [A1, B1], "C′"),
      cap(430, 270, "Equilateral triangle ABC (gold) with BB′ = 3·AB, CC′ = 3·BC and AA′ = 3·CA, each side extended past its end; the question compares triangle A′B′C′ with ABC." + MM(ok))
    ]);
  })();

  // 1995 AIME #14: two chords of length 78 in a circle of radius 42, crossing 18 from the center.
  PROB["1995-aime-14"] = (() => {
    const k = 3, Q = (x, y) => [215 + k * x, 150 - k * y], d = 9 * Math.sqrt(3);
    const ends = sg => { const a = sg * Math.PI / 6, F = [d * Math.cos(a), d * Math.sin(a)], u = [-Math.sin(a), Math.cos(a)];
      return [add(F, mul(u, 39)), add(F, mul(u, -39))]; };
    const [e1, e2] = ends(1), [e3, e4] = ends(-1), Pm = [18, 0];
    const onLine = (p, a, b) => Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) < 1e-9;
    const ok = [e1, e2, e3, e4].every(e => Math.abs(Math.hypot(...e) - 42) < 1e-9) && onLine(Pm, e1, e2) && onLine(Pm, e3, e4);
    const O = Q(0, 0), P = Q(...Pm), R0 = Q(-42 * Math.cos(Math.PI / 4), -42 * Math.sin(Math.PI / 4));
    return wrap(430, 300, [
      circ(O, 42 * k, FNT, 1.6), seg(Q(...e1), Q(...e2), ACC, 2), seg(Q(...e3), Q(...e4), ACC, 2),
      seg(O, P, GLD, 1.8, "5 4"), seg(O, R0, DIM, 1.4),
      dot(O, DIM, 3.5), dot(P, GLD, 3.8), ...[e1, e2, e3, e4].map(e => dot(Q(...e), DIM, 3)),
      txt(add(O, [-6, 16]), "O", DIM, 13, "end"), txt(add(P, [10, 5]), "P", GLD, 13, "start"),
      txt(add(mid(O, P), [0, -8]), "18", GLD, 12.5), txt(add(mid(O, R0), [10, 2]), "42", DIM, 12.5, "start"),
      cap(430, 300, "A circle of radius 42 with two chords of length 78 (blue) crossing at P, 18 from the center O; two of the four regions are bordered by pieces of unequal length." + MM(ok))
    ]);
  })();

  // 2022 AIME I #14: the splitting lines through the midpoints M and N, drawn in the triangle
  // the conditions force (AB = 51, AC = 189, BC = 219), labelling only BC and the 30° angle.
  PROB["2022-aime-i-14"] = (() => {
    const a = 219, b = 189, c = 51, Bm = [0, 0], Cm = [a, 0], ax = (c * c - b * b + a * a) / (2 * a), Am = [ax, Math.sqrt(c * c - ax * ax)];
    const Mm = mid(Am, Bm), Nm = mid(Am, Cm), Xm = [(a + b) / 2, 0], Ym = [a - (a + c) / 2, 0];
    const Q = fitQ([Am, Bm, Cm], 26, 430, 250);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), M = Q(Mm), N = Q(Nm), X = Q(Xm), Y = Q(Ym), T = lineInt(M, X, N, Y);
    const okM = Math.abs(dist(M, B) + dist(B, X) - (dist(M, A) + dist(A, C) + dist(C, X))) < 1e-6;
    const okN = Math.abs(dist(N, C) + dist(C, Y) - (dist(N, A) + dist(A, B) + dist(B, Y))) < 1e-6;
    const u = norm(sub(X, M)), v = norm(sub(Y, N)), ang = Math.acos(Math.abs(u[0] * v[0] + u[1] * v[1])) * 180 / Math.PI;
    const ok = okM && okN && Math.abs(ang - 30) < 1e-9, bis = norm(add(norm(sub(X, T)), norm(sub(N, T))));
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(M, X, ACC, 1.8), seg(N, Y, GLD, 1.8),
      ticksOn(A, M, 1), ticksOn(M, B, 1), ticksOn(A, N, 2), ticksOn(N, C, 2),
      angleArc(T, X, N, 22, PUR),
      ...[A, B, C, M, N, X, Y].map(q => dot(q, DIM, 3)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
      gapLabel(M, [A, B, X], "M"), gapLabel(N, [A, C, Y], "N"),
      txt(add(add(T, mul(bis, 46)), [0, 4]), "30°", PUR, 11.5), txt(add(mid(B, C), [0, 18]), "219", DIM, 12.5),
      cap(430, 270, "BC = 219, M and N are the midpoints of AB and AC, and the splitting lines through them (each cuts the perimeter in half) meet at 30°." + MM(ok))
    ]);
  })();

  // 2022 AMC 10A #13: the bisector AP, the perpendicular from B, and the parallel through A,
  // drawn on a triangle with AB : AC = 2 : 3 (any such triangle; only BP and PC are given).
  PROB["2022-amc-10a-13"] = (() => {
    const ax = (16 - 36 + 25) / 10, Am = [ax, Math.sqrt(16 - ax * ax)], Bm = [0, 0], Cm = [5, 0], Pm = [2, 0];
    const u = norm(sub(Pm, Am)), Dm = lineInt(Bm, add(Bm, perp(u)), Am, add(Am, [1, 0]));
    const Q = fitQ([Am, Bm, Cm, Dm], 30), A = Q(Am), B = Q(Bm), C = Q(Cm), P = Q(Pm), D = Q(Dm), F = foot(B, A, P);
    const ok = Math.abs(dist(Am, Bm) / dist(Am, Cm) - 2 / 3) < 1e-9 && Math.abs((Dm[0] - Bm[0]) * u[0] + (Dm[1] - Bm[1]) * u[1]) < 1e-9 && Math.abs(Dm[1] - Am[1]) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, P, GLD, 1.8), seg(A, D, ACC, 1.6), seg(B, D, ACC, 1.6), rightAngle(F, A, D, 9, GLD),
      ...[A, B, C, P, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-4, -10]), "A"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
      txt(add(P, [0, 18]), "P"), txt(add(D, [10, 5]), "D", DIM, 13, "start"),
      txt(add(mid(B, P), [0, 16]), "2", DIM, 12.5), txt(add(mid(P, C), [0, 16]), "3", DIM, 12.5),
      cap(430, 270, "AP bisects angle BAC with BP = 2 and PC = 3; the line through B perpendicular to AP meets the line through A parallel to BC at D." + MM(ok))
    ]);
  })();

  // 2026 AIME II #10: the circle through A tangent to BC at the bisector foot D, drawn in the
  // triangle with the largest BC (AB = 200, AC = 225, BC = 340), labelling only AB and AC.
  PROB["2026-aime-ii-10"] = (() => {
    const c = 200, b = 225, a = 340, Bm = [0, 0], Cm = [a, 0], ax = (c * c - b * b + a * a) / (2 * a), Am = [ax, Math.sqrt(c * c - ax * ax)];
    const Dm = [160, 0], r = ((Am[0] - Dm[0]) ** 2 + Am[1] ** 2) / (2 * Am[1]), Om = [160, r];
    const Em = lerp(Am, Bm, 72 / 200), Fm = lerp(Am, Cm, 81 / 225);
    const Q = fitQ([Am, Bm, Cm, [160, 2 * r]], 28), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em), F = Q(Fm), O = Q(Om);
    const ok = [Am, Em, Fm].every(X => Math.abs(dist(X, Om) - r) < 1e-9) && Math.abs(dist(Bm, Dm) / dist(Dm, Cm) - c / b) < 1e-9;
    return wrap(430, 270, [
      circ(O, r * k, ACC, 1.6), poly([A, B, C], DIM, 2), seg(A, D, GLD, 1.8),
      ...[A, B, C, D, E, F].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
      txt(add(D, [0, 18]), "D"), gapLabel(E, [A, B, D], "E"), gapLabel(F, [A, C, D], "F"),
      txt(add(mid(A, B), [-14, -4]), "200", DIM, 12.5, "end"), txt(add(mid(A, C), [14, -4]), "225", DIM, 12.5, "start"),
      cap(430, 270, "AD bisects angle A, and the circle through A tangent to BC at D meets AB again at E and AC at F (AB = 200, AC = 225)." + MM(ok))
    ]);
  })();

  // 1992 AIME #9: the trapezoid and the circle centered on AB tangent to both legs.
  PROB["1992-aime-9"] = (() => {
    const p0 = 7729 / 146, h = Math.sqrt(4900 - p0 * p0), Am = [0, 0], Bm = [92, 0], Dm = [p0, h], Cm = [p0 + 19, h], Pm = [161 / 3, 0];
    const dl = (X, U, V) => Math.abs((V[0] - U[0]) * (X[1] - U[1]) - (V[1] - U[1]) * (X[0] - U[0])) / dist(U, V);
    const r = dl(Pm, Am, Dm), ok = Math.abs(r - dl(Pm, Bm, Cm)) < 1e-9 && Math.abs(dist(Bm, Cm) - 50) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm, [Pm[0], -r]], 30), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), P = Q(Pm);
    return wrap(430, 270, [
      circ(P, r * k, ACC, 1.5), poly([A, B, C, D], DIM, 2), dot(P, ACC, 3.5), ...[A, B, C, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 5]), "A", DIM, 13, "end"), txt(add(B, [10, 5]), "B", DIM, 13, "start"), txt(add(C, [6, -8]), "C", DIM, 13, "start"), txt(add(D, [-6, -8]), "D", DIM, 13, "end"),
      txt(add(P, [0, 16]), "P", ACC), txt(add(lerp(A, B, 0.15), [0, 16]), "92", DIM, 12.5), txt(add(mid(C, D), [0, -8]), "19", DIM, 12.5),
      txt(add(mid(A, D), [-10, 0]), "70", DIM, 12.5, "end"), txt(add(mid(B, C), [10, 0]), "50", DIM, 12.5, "start"),
      cap(430, 270, "Trapezoid ABCD with AB ∥ CD, and the circle with center P on AB tangent to the legs AD and BC." + MM(ok))
    ]);
  })();

  // 2009 AIME I #5: K the midpoint of AC, CL the bisector, P = BK ∩ CL, and M with K the midpoint of PM.
  PROB["2009-aime-i-5"] = (() => {
    const c = Math.sqrt(297900), Cm = [0, 0], Am = [450, 0], bx = (300 * 300 - c * c + 450 * 450) / 900, Bm = [bx, Math.sqrt(300 * 300 - bx * bx)];
    const Km = mid(Am, Cm), Lm = lerp(Am, Bm, 3 / 5), Pm = lineInt(Bm, Km, Cm, Lm), Mm = sub(mul(Km, 2), Pm);
    const Q = fitQ([Am, Bm, Cm, Mm], 26);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), K = Q(Km), L = Q(Lm), P = Q(Pm), M = Q(Mm);
    const ok = Math.abs(dist(Am, Mm) - 180) < 1e-6;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(C, L, GLD, 1.8), segIn(B, M, [A, B, C], ACC, 1.8), seg(A, M, DIM, 1.6),
      ticksOn(A, K, 1), ticksOn(K, C, 1), ...[A, B, C, K, L, P, M].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [10, 5]), "A", DIM, 13, "start"), txt(add(B, [0, -10]), "B"), txt(add(C, [-10, 5]), "C", DIM, 13, "end"),
      txt(add(K, [0, -8]), "K"), gapLabel(L, [A, B, C], "L"), gapLabel(P, [B, K, C, L], "P"), txt(add(M, [0, 18]), "M"),
      txt(add(mid(B, C), [-10, 0]), "300", DIM, 12.5, "end"), txt(add(mid(A, M), [12, 4]), "180", DIM, 12.5, "start"), txt(add(lerp(C, A, 0.25), [0, -8]), "450", DIM, 12.5),
      cap(430, 270, "AC = 450, BC = 300; K is the midpoint of AC, CL bisects angle C, P = BK ∩ CL, K is the midpoint of PM, and AM = 180." + MM(ok))
    ]);
  })();

  // 2009 AIME II #10: the 5-12-13 triangle, the bisector from A, and D where CB bisects angle ACD.
  PROB["2009-aime-ii-10"] = (() => {
    const Bm = [0, 0], Am = [0, 5], Cm = [12, 0], Om = [10 / 3, 0], Dm = [120 / 23, -65 / 23];
    const Q = fitQ([Am, Bm, Cm, Dm], 28), A = Q(Am), B = Q(Bm), C = Q(Cm), O = Q(Om), D = Q(Dm);
    const ang = (P, X, Y) => Math.acos(((X[0] - P[0]) * (Y[0] - P[0]) + (X[1] - P[1]) * (Y[1] - P[1])) / dist(P, X) / dist(P, Y));
    const ok = Math.abs(ang(Am, Bm, Dm) - ang(Am, Dm, Cm)) < 1e-9 && Math.abs(ang(Cm, Am, Bm) - ang(Cm, Bm, Dm)) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, D, GLD, 1.8), seg(C, D, ACC, 1.8), rightAngle(B, A, C, 10),
      angleArc(A, B, D, 28, GLD), angleArc(A, D, C, 28, GLD), angleArc(C, A, B, 30, ACC, true), angleArc(C, B, D, 30, ACC, true),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, -4]), "A", DIM, 13, "end"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"), txt(add(D, [0, 18]), "D"),
      txt(add(mid(A, B), [-10, 4]), "5", DIM, 12.5, "end"), txt(add(lerp(B, C, 0.75), [0, -8]), "12", DIM, 12.5), txt(add(mid(A, C), [8, -8]), "13", DIM, 12.5, "start"),
      cap(430, 270, "AB = 5, BC = 12, CA = 13; AD bisects angle BAC (gold) and CB bisects angle ACD (blue), which fixes the lighthouse D." + MM(ok))
    ]);
  })();

  // 2009 AIME II #15: diameter MN, A the midpoint of the upper arc, MB = 3/5, C on the lower arc.
  PROB["2009-aime-ii-15"] = (() => {
    const R = 115, O = [215, 135], M = [O[0] - R, O[1]], N = [O[0] + R, O[1]], A = [O[0], O[1] - R];
    const th = Math.acos(3 / 5), B = add(M, mul([Math.cos(th), -Math.sin(th)], 0.6 * 2 * R));
    const ph = Math.atan(Math.sqrt(3) / 2), C = add(M, mul([Math.cos(ph), Math.sin(ph)], 2 * R * Math.cos(ph)));
    const V = lineInt(A, C, M, N), W = lineInt(B, C, M, N);
    const ok = Math.abs(dist(B, O) - R) < 1e-9 && Math.abs(dist(C, O) - R) < 1e-9 && Math.abs(dist(M, B) / (2 * R) - 0.6) < 1e-9;
    return wrap(430, 290, [
      circ(O, R, FNT, 1.5), seg(M, N, DIM, 2), seg(A, C, ACC, 1.8), seg(B, C, GLD, 1.8), seg(V, W, PUR, 3.2),
      ...[M, N, A, B, C, V, W].map(q => dot(q, DIM, 3.2)),
      txt(add(M, [-10, 5]), "M", DIM, 13, "end"), txt(add(N, [10, 5]), "N", DIM, 13, "start"), txt(add(A, [0, -10]), "A"),
      gapLabel(B, [M, C, O], "B"), txt(add(C, [0, 20]), "C"), txt(add(mid(V, W), [0, -9]), "d", PUR, 13),
      cap(430, 290, "MN is a diameter of length 1, A is the midpoint of the upper arc, MB = 3/5, and C is on the lower arc; d is the piece of MN between the chords AC and BC." + MM(ok))
    ]);
  })();

  // 2010 AIME II #15: the 13-14-15 triangle, the circles (AMN) and (ADE), and ray AP to Q.
  PROB["2010-aime-ii-15"] = (() => {
    const Bm = [0, 0], Cm = [14, 0], Am = [9, 12], Mm = mid(Am, Cm), Nm = mid(Am, Bm);
    const Dm = lerp(Am, Cm, 15 / 29), Em = lerp(Am, Bm, 13 / 27);
    const [O1, r1] = circ3(Am, Mm, Nm), [O2, r2] = circ3(Am, Dm, Em);
    const f = foot(Am, O1, O2), Pm = sub(mul(f, 2), Am), Qm = lineInt(Am, Pm, Bm, Cm);
    const ok = Math.abs(dist(Bm, Qm) / dist(Qm, Cm) - 725 / 507) < 1e-9 && Math.abs(dist(Pm, O1) - r1) < 1e-9 && Math.abs(dist(Pm, O2) - r2) < 1e-9;
    const Q = fitQ([Am, Bm, Cm], 26), k = Q.k, A = Q(Am), B = Q(Bm), C = Q(Cm), M = Q(Mm), N = Q(Nm), D = Q(Dm), E = Q(Em), P = Q(Pm), Qq = Q(Qm);
    return wrap(430, 270, [
      circ(Q(O1), r1 * k, ACC, 1.4), circ(Q(O2), r2 * k, GLD, 1.4), poly([A, B, C], DIM, 2), seg(A, Qq, PUR, 1.8),
      ...[A, B, C, M, N, D, E, P, Qq].map(q => dot(q, DIM, 3)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
      txt(add(N, mul(perp(norm(sub(A, B))), 14)), "N", ACC, 12), txt(add(E, mul(perp(norm(sub(A, B))), -14)), "E", GLD, 12),
      txt(add(M, mul(perp(norm(sub(C, A))), 14)), "M", ACC, 12), txt(add(D, mul(perp(norm(sub(C, A))), -14)), "D", GLD, 12),
      gapLabel(P, [A, Qq], "P", PUR, 12), txt(add(Qq, [0, 18]), "Q", PUR),
      cap(430, 270, "AB = 15, BC = 14, CA = 13; M and N are midpoints, BD and CE bisect angles B and C, the circles AMN (blue) and ADE (gold) meet again at P, and ray AP meets BC at Q." + MM(ok))
    ]);
  })();

  // 2011 AIME II #4: AB = 20/11 AC, the bisector AD, its midpoint M, and P = BM ∩ AC.
  PROB["2011-aime-ii-4"] = (() => {
    const c = 20, b = 11, a = 24, Bm = [0, 0], Cm = [a, 0], ax = (c * c - b * b + a * a) / (2 * a), Am = [ax, Math.sqrt(c * c - ax * ax)];
    const Dm = lerp(Bm, Cm, 20 / 31), Mm = mid(Am, Dm), Pm = lineInt(Bm, Mm, Am, Cm);
    const ok = Math.abs(dist(Cm, Pm) / dist(Pm, Am) - 31 / 20) < 1e-9;
    const Q = fitQ([Am, Bm, Cm], 28), A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), M = Q(Mm), P = Q(Pm);
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, D, GLD, 1.8), seg(B, P, ACC, 1.8), ticksOn(A, M, 1), ticksOn(M, D, 1),
      ...[A, B, C, D, M, P].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"),
      txt(add(D, [0, 18]), "D"), gapLabel(M, [A, D, B, P], "M"), gapLabel(P, [A, C, B], "P"),
      cap(430, 270, "AB = (20/11)·AC, AD bisects angle A, M is the midpoint of AD, and line BM meets AC at P." + MM(ok))
    ]);
  })();

  // 2003 AIME I #7: B on AC with AB = 9, BC = 21, and D off the line with AD = CD (drawn with AD = 17, BD = 10).
  PROB["2003-aime-i-7"] = (() => {
    const Am = [0, 0], Bm = [9, 0], Cm = [30, 0], Dm = [15, 8];
    const Q = fitQ([Am, Cm, Dm], 40), A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm);
    const ok = Math.abs(dist(Am, Dm) - dist(Cm, Dm)) < 1e-9 && Math.abs(dist(Am, Dm) - 17) < 1e-9 && Math.abs(dist(Bm, Dm) - 10) < 1e-9;
    return wrap(430, 270, [
      poly([A, C, D], DIM, 2), seg(B, D, GLD, 1.8), ticksOn(A, D, 1), ticksOn(C, D, 1),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 5]), "A", DIM, 13, "end"), txt(add(B, [0, 18]), "B"), txt(add(C, [10, 5]), "C", DIM, 13, "start"), txt(add(D, [0, -10]), "D"),
      txt(add(mid(A, B), [0, 18]), "9", DIM, 12.5), txt(add(mid(B, C), [0, 18]), "21", DIM, 12.5),
      cap(430, 270, "B on AC with AB = 9 and BC = 21, and D off the line with AD = CD, both AD and BD integers (one of the possible triangles)." + MM(ok))
    ]);
  })();

  // 2023 AIME II #12: the 13-14-15 triangle, the median AM extended to P on the circumcircle.
  PROB["2023-aime-ii-12"] = (() => {
    const Bm = [0, 0], Cm = [14, 0], Am = [5, 12], Mm = [7, 0], u = norm(sub(Mm, Am)), Pm = add(Mm, mul(u, 49 / Math.sqrt(148)));
    const [Om, R] = circ3(Am, Bm, Cm);
    const ok = Math.abs(dist(Pm, Om) - R) < 1e-9 && Math.abs(dist(Am, Bm) - 13) < 1e-9 && Math.abs(dist(Am, Cm) - 15) < 1e-9;
    const Q = fitQ([[Om[0] - R, Om[1]], [Om[0] + R, Om[1]], [Om[0], Om[1] + R], [Om[0], Om[1] - R]], 18, 430, 290), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), M = Q(Mm), P = Q(Pm);
    return wrap(430, 290, [
      circ(Q(Om), R * k, FNT, 1.4), poly([A, B, C], DIM, 2), seg(A, P, GLD, 1.8), seg(B, P, ACC, 1.5), seg(C, P, ACC, 1.5), ticksOn(B, M, 1), ticksOn(M, C, 1),
      ...[A, B, C, M, P].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 0]), "B", DIM, 13, "end"), txt(add(C, [10, 0]), "C", DIM, 13, "start"),
      gapLabel(M, [A, B, C, P], "M"), txt(add(P, [12, 6]), "P", DIM, 13, "start"),
      txt(add(mid(A, B), [-10, 0]), "13", DIM, 12.5, "end"), txt(add(mid(A, C), [10, 0]), "15", DIM, 12.5, "start"),
      cap(430, 290, "AB = 13, BC = 14, CA = 15; M is the midpoint of BC and the median AM meets the circumcircle again at P. The point Q sought lies on AM." + MM(ok))
    ]);
  })();

  // 2007 AMC 12B #14: the point P in the equilateral triangle and its distances 1, 2, 3 to the sides.
  PROB["2007-amc-12b-14"] = PROB["2007-amc-10b-17"] = (() => {
    const sd = 4 * Math.sqrt(3), Am = [0, 0], Bm = [sd, 0], Cm = [sd / 2, 6], Pm = [7 / Math.sqrt(3), 1];
    const Q = fitQ([Am, Bm, Cm], 26), A = Q(Am), B = Q(Bm), C = Q(Cm), P = Q(Pm);
    const Fq = foot(P, A, B), Fr = foot(P, B, C), Fs = foot(P, C, A), k = Q.k;
    const ok = Math.abs(dist(P, Fq) / k - 1) < 1e-9 && Math.abs(dist(P, Fr) / k - 2) < 1e-9 && Math.abs(dist(P, Fs) / k - 3) < 1e-9;
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(P, Fq, ACC, 1.8), seg(P, Fr, ACC, 1.8), seg(P, Fs, ACC, 1.8),
      rightAngle(Fq, P, A, 8), rightAngle(Fr, P, B, 8), rightAngle(Fs, P, C, 8),
      ...[A, B, C, P, Fq, Fr, Fs].map(q => dot(q, DIM, 3)),
      txt(add(A, [-10, 5]), "A", DIM, 13, "end"), txt(add(B, [10, 5]), "B", DIM, 13, "start"), txt(add(C, [0, -10]), "C"),
      txt(add(P, [0, -9]), "P"), txt(add(Fq, [0, 18]), "Q"), gapLabel(Fr, [B, C, P], "R"), gapLabel(Fs, [A, C, P], "S"),
      txt(add(mid(P, Fq), [8, 4]), "1", ACC, 12, "start"), txt(add(mid(P, Fr), [0, -7]), "2", ACC, 12), txt(add(mid(P, Fs), [0, -7]), "3", ACC, 12),
      cap(430, 270, "P inside equilateral triangle ABC with PQ = 1, PR = 2 and PS = 3 perpendicular to AB, BC and CA." + MM(ok))
    ]);
  })();

  // 2016 AIME I #6: the bisector CL through the incenter I to D on the circumcircle (one triangle with LI = 2, LD = 3).
  PROB["2016-aime-i-6"] = (() => {
    const R = 5, Dm = [0, -R], Am = [-R * Math.sqrt(3) / 2, -2.5], Bm = [R * Math.sqrt(3) / 2, -2.5];
    const cy = (625 / 9 - 50) / 10, Cm = [Math.sqrt(R * R - cy * cy), cy];
    const a = dist(Bm, Cm), b = dist(Am, Cm), c = dist(Am, Bm);
    const Im = [(a * Am[0] + b * Bm[0] + c * Cm[0]) / (a + b + c), (a * Am[1] + b * Bm[1] + c * Cm[1]) / (a + b + c)];
    const Lm = lineInt(Cm, Dm, Am, Bm);
    const ok = Math.abs(dist(Lm, Im) - 2) < 1e-9 && Math.abs(dist(Lm, Dm) - 3) < 1e-9;
    const Q = fitQ([[-R, 0], [R, 0], [0, R], [0, -R]], 22, 430, 290), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), I = Q(Im), L = Q(Lm);
    return wrap(430, 290, [
      circ(Q([0, 0]), R * k, FNT, 1.4), poly([A, B, C], DIM, 2), seg(C, D, GLD, 1.8),
      ...[A, B, C, D, L].map(q => dot(q, DIM, 3.2)), dot(I, ACC, 3.6),
      txt(add(A, [-10, 0]), "A", DIM, 13, "end"), txt(add(B, [10, 0]), "B", DIM, 13, "start"), txt(add(C, [0, -10]), "C"), txt(add(D, [0, 18]), "D"),
      txt(add(I, [-10, 4]), "I", ACC, 13, "end"), txt(add(L, [-10, 14]), "L", DIM, 13, "end"),
      cap(430, 290, "I is the incenter, the bisector CL meets the circumcircle again at D, LI = 2 and LD = 3 (one triangle that fits)." + MM(ok))
    ]);
  })();

  // 2024 AIME II #10: R = 13, r = 6 and IA ⊥ OI, drawn in the triangle those conditions force.
  PROB["2024-aime-ii-10"] = (() => {
    const cA = 7 / 13, sA = Math.sqrt(1 - cA * cA), b = 4 * Math.sqrt(30) + 2 * Math.sqrt(3), c = 4 * Math.sqrt(30) - 2 * Math.sqrt(3);
    const Am = [0, 0], Bm = [c, 0], Cm = [b * cA, b * sA], a = dist(Bm, Cm);
    const [Om, R] = circ3(Am, Bm, Cm), Im = [(a * Am[0] + b * Bm[0] + c * Cm[0]) / (a + b + c), (a * Am[1] + b * Bm[1] + c * Cm[1]) / (a + b + c)];
    const ok = Math.abs(R - 13) < 1e-9 && Math.abs(Im[1] - 6) < 1e-9 && Math.abs((Om[0] - Im[0]) * (Am[0] - Im[0]) + (Om[1] - Im[1]) * (Am[1] - Im[1])) < 1e-9;
    const Q = fitQ([[Om[0] - R, Om[1]], [Om[0] + R, Om[1]], [Om[0], Om[1] + R], [Om[0], Om[1] - R]], 16, 430, 290), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), O = Q(Om), I = Q(Im);
    return wrap(430, 290, [
      circ(O, R * k, FNT, 1.4), circ(I, 6 * k, ACC, 1.3), poly([A, B, C], DIM, 2), seg(A, I, GLD, 1.8), seg(O, I, GLD, 1.8), rightAngle(I, A, O, 8, GLD),
      ...[A, B, C].map(q => dot(q, DIM, 3.2)), dot(O, DIM, 3.4), dot(I, ACC, 3.4),
      gapLabel(A, [B, C, I], "A"), gapLabel(B, [A, C], "B"), gapLabel(C, [A, B], "C"), txt(add(O, [10, 4]), "O", DIM, 13, "start"), txt(add(I, [-4, 16]), "I", ACC),
      cap(430, 290, "Circumradius 13 and inradius 6 (incircle in blue), with IA perpendicular to OI." + MM(ok))
    ]);
  })();

  // 2020 AIME I #15: the tangent at H to circle HBC meets ω at X and Y (HA = 3, HX = 2, HY = 6).
  PROB["2020-aime-i-15"] = (() => {
    const BC = 6 * Math.sqrt(55) / 5, dsc = Math.sqrt(BC * BC - 40), u = (BC + dsc) / 2, v = (BC - dsc) / 2;
    const Am = [0, 5], Bm = [-u, 0], Cm = [v, 0], Hm = [0, 2];
    const [Om, R] = circ3(Am, Bm, Cm), dirAO = norm(sub(Om, Am)), t = perp(dirAO);
    const [P1, P2] = circleLineInts(Om, R, Hm, add(Hm, t)), hx = Math.min(dist(Hm, P1), dist(Hm, P2));
    const Xm = dist(Hm, P1) < dist(Hm, P2) ? P1 : P2, Ym = Xm === P1 ? P2 : P1;
    const hOk = Math.abs((Hm[0] - Bm[0]) * (Cm[0] - Am[0]) + (Hm[1] - Bm[1]) * (Cm[1] - Am[1])) < 1e-9;
    const ok = hOk && Math.abs(hx - 2) < 1e-9 && Math.abs(dist(Hm, Ym) - 6) < 1e-9;
    const [O2, R2] = circ3(Hm, Bm, Cm);
    const Q = fitQ([[Om[0] - R, Om[1]], [Om[0] + R, Om[1]], [Om[0], Om[1] + R], [O2[0], O2[1] - R2]], 18, 430, 290), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), H = Q(Hm), X = Q(Xm), Y = Q(Ym);
    return wrap(430, 290, [
      circ(Q(Om), R * k, FNT, 1.4), circ(Q(O2), R2 * k, ACC, 1.2, "none", "5 4"), poly([A, B, C], DIM, 2), seg(A, Q([0, 0]), DIM, 1.2, "4 3"),
      seg(X, Y, GLD, 1.8), ...[A, B, C, X, Y].map(q => dot(q, DIM, 3.2)), dot(H, ACC, 3.4),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 5]), "B", DIM, 13, "end"), txt(add(C, [10, 5]), "C", DIM, 13, "start"), txt(add(H, [-9, 4]), "H", ACC, 13, "end"),
      txt(add(X, [0, -10]), "X"), gapLabel(Y, [X], "Y"),
      cap(430, 290, "ω with orthocenter H; the circle HBC (dashed blue) and its tangent at H, which meets ω at X and Y, with HA = 3, HX = 2 and HY = 6." + MM(ok))
    ]);
  })();

  // 2025 AIME I #14: the pentagon with AB = 14, BC = 7, CD = 24, DE = 13, EA = 26 and 60° at B and E.
  PROB["2025-aime-i-14"] = (() => {
    const Am = [0, 0], Bm = [14, 0], Cm = add(Bm, [-3.5, 3.5 * Math.sqrt(3)]);
    const Dm = [-117 / 14, Math.sqrt(507 - (117 / 14) ** 2)], E2 = [-143 / 7, Math.sqrt(676 - (143 / 7) ** 2)];
    const ang = (P, X, Y) => Math.acos(((X[0] - P[0]) * (Y[0] - P[0]) + (X[1] - P[1]) * (Y[1] - P[1])) / dist(P, X) / dist(P, Y)) * 180 / Math.PI;
    const ok = Math.abs(dist(Cm, Dm) - 24) < 1e-9 && Math.abs(dist(Dm, E2) - 13) < 1e-9 && Math.abs(dist(Am, E2) - 26) < 1e-9 && Math.abs(ang(E2, Dm, Am) - 60) < 1e-9 && Math.abs(ang(Bm, Am, Cm) - 60) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm, E2], 28), A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(E2);
    return wrap(430, 270, [
      poly([A, B, C, D, E], DIM, 2), angleArc(B, A, C, 16, GLD), angleArc(E, D, A, 16, GLD), ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      gapLabel(A, [B, E], "A"), gapLabel(B, [A, C], "B"), gapLabel(C, [B, D], "C"), gapLabel(D, [C, E], "D"), gapLabel(E, [D, A], "E"),
      txt(add(mid(A, B), [0, 17]), "14", DIM, 12.5), txt(add(mid(B, C), [12, 2]), "7", DIM, 12.5, "start"), txt(add(mid(C, D), [10, -4]), "24", DIM, 12.5, "start"),
      txt(add(mid(D, E), [-4, -10]), "13", DIM, 12.5, "end"), txt(add(mid(E, A), [-10, 12]), "26", DIM, 12.5, "end"),
      txt(add(B, [-26, -8]), "60°", GLD, 11), txt(add(E, [26, 0]), "60°", GLD, 11, "start"),
      cap(430, 270, "Convex pentagon ABCDE with AB = 14, BC = 7, CD = 24, DE = 13, EA = 26 and 60° angles at B and E." + MM(ok))
    ]);
  })();

  // 2022 AMC 10A #15: the cyclic quadrilateral with sides 7, 24, 20, 15.
  PROB["2022-amc-10a-15"] = (() => {
    const Am = [-12.5, 0], Cm = [12.5, 0], a1 = Math.acos(7 / 25), a2 = Math.acos(15 / 25);
    const Bm = add(Am, mul([Math.cos(a1), Math.sin(a1)], 7)), Dm = add(Am, mul([Math.cos(a2), -Math.sin(a2)], 15));
    const ok = Math.abs(dist(Bm, Cm) - 24) < 1e-9 && Math.abs(dist(Cm, Dm) - 20) < 1e-9 && Math.abs(Math.hypot(...Bm) - 12.5) < 1e-9 && Math.abs(Math.hypot(...Dm) - 12.5) < 1e-9;
    const Q = fitQ([[-12.5, 0], [12.5, 0], [0, 12.5], [0, -12.5]], 22, 430, 290), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm);
    return wrap(430, 290, [
      circ(Q([0, 0]), 12.5 * k, FNT, 1.5, GLDS), poly([A, B, C, D], DIM, 2, "var(--bg)"), ...[A, B, C, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 5]), "A", DIM, 13, "end"), gapLabel(B, [A, C], "B"), txt(add(C, [10, 5]), "C", DIM, 13, "start"), gapLabel(D, [A, C], "D"),
      txt(add(mid(A, B), [-10, -2]), "7", DIM, 12.5, "end"), txt(add(mid(B, C), [8, -8]), "24", DIM, 12.5, "start"),
      txt(add(mid(C, D), [10, 8]), "20", DIM, 12.5, "start"), txt(add(mid(D, A), [-10, 8]), "15", DIM, 12.5, "end"),
      cap(430, 290, "Quadrilateral ABCD with AB = 7, BC = 24, CD = 20, DA = 15 inscribed in a circle; the shaded part of the disc is the area asked for." + MM(ok))
    ]);
  })();

  // 2014 AIME I #10: the unit disk rolled around the radius-5 disk until it has turned 360°.
  PROB["2014-aime-i-10"] = (() => {
    const Em = [0, 0], Am = [5, 0], Cm = [6, 0], Dm = [3, 3 * Math.sqrt(3)], Bm = add(Dm, sub(Am, Cm));
    const ok = Math.abs(dist(Em, Dm) - 6) < 1e-9 && Math.abs(dist(Bm, Dm) - 1) < 1e-9 && Math.abs((Bm[1] - Dm[1]) * (Cm[0] - Am[0]) - (Bm[0] - Dm[0]) * (Cm[1] - Am[1])) < 1e-9;
    const Q = fitQ([[-5, -5], [7, 0], [3, 3 * Math.sqrt(3) + 1]], 22, 430, 290), k = Q.k;
    const E = Q(Em), A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm);
    return wrap(430, 290, [
      circ(E, 5 * k, DIM, 1.6), circ(C, k, ACC, 1.6), circ(D, k, ACC, 1.6, "none", "5 4"),
      seg(A, C, GLD, 1.8), seg(B, D, GLD, 1.8), seg(E, A, FNT, 1.2), seg(E, B, FNT, 1.2),
      ...[E, A, B, C, D].map(q => dot(q, DIM, 3)),
      txt(add(E, [-8, 16]), "E", DIM, 13, "end"), txt(add(A, [-6, 16]), "A", DIM, 13, "end"), txt(add(C, [12, 4]), "C", DIM, 13, "start"),
      txt(add(D, [12, -4]), "D", DIM, 13, "start"), txt(add(B, [-10, -6]), "B", DIM, 13, "end"),
      cap(430, 290, "The unit disk starts tangent at A with center C and rolls around the disk of radius 5 (center E) until it has turned 360°, ending with center D; the point that began at A is now at B, with BD ∥ AC." + MM(ok))
    ]);
  })();

  // 2008 AIME I #5: the cone on its side, seen from above, and the circle its base point traces about the vertex.
  PROB["2008-aime-i-5"] = (() => {
    const O = [215, 150], L = 120, ph = 2 * Math.asin(1 / 17), a0 = -0.35;
    const P = add(O, mul([Math.cos(a0), Math.sin(a0)], L)), P2 = add(O, mul([Math.cos(a0 - ph), Math.sin(a0 - ph)], L));
    const ok = Math.abs(Math.sin(ph / 2) * 17 - 1) < 1e-12 && Math.abs(dist(O, P) - L) < 1e-9;
    return wrap(430, 300, [
      circ(O, L, ACC, 1.5, "none", "5 4"), poly([O, P, P2], DIM, 2, GLDS), dot(O, DIM, 3.5), dot(P, ACC, 3.5),
      txt(add(O, [-10, 16]), "V", DIM, 13, "end"), txt(add(P, [10, 10]), "P", ACC, 13, "start"),
      cap(430, 300, "Seen from above: the cone lies on its side with vertex V fixed, and as it rolls the point P where the base meets the table traces the dashed circle about V." + MM(ok))
    ]);
  })();

  // 2015 AIME I #15: the cylinder (radius 6, height 8) cut by the plane through A, B and its center.
  PROB["2015-aime-i-15"] = (() => {
    const { Pj, view } = projector([200, 222], 14, [1, 0], [0.45, -0.35]);
    const rim = (z, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const t = a0 + (a1 - a0) * i / n; return Pj([6 * Math.cos(t), 6 * Math.sin(t), z]); });
    const vis = t => Math.cos(t) * view[0] + Math.sin(t) * view[1] > 0;
    const ts = Math.atan2(view[1], view[0]), s1 = ts + Math.PI / 2, s2 = ts - Math.PI / 2;
    const Am = [3, 3 * Math.sqrt(3), 0], Bm = [3, -3 * Math.sqrt(3), 0], Om = [0, 0, 4];
    const side = (a0, a1) => Array.from({ length: 31 }, (_, i) => { const t = a0 + (a1 - a0) * i / 30; return [6 * Math.cos(t), 6 * Math.sin(t), 4 - 8 * Math.cos(t) / 1]; });
    const cut = [Am, ...side(Math.PI / 3, 2 * Math.PI / 3), ...side(4 * Math.PI / 3, 5 * Math.PI / 3)];
    const onPlane = q => Math.abs(q[2] - (4 - 4 * q[0] / 3)) < 1e-9;
    const ok = cut.every(onPlane) && onPlane(Om) && Math.abs(Math.hypot(Am[0], Am[1]) - 6) < 1e-9 && Math.abs(Math.hypot(Am[0] - Bm[0], Am[1] - Bm[1]) - 6 * Math.sqrt(3)) < 1e-9;
    const A = Pj(Am), B = Pj(Bm), O = Pj(Om);
    return wrap(430, 290, [
      pline(rim(0, s1, s1 + Math.PI), DIM, 1.8, vis(s1 + Math.PI / 2) ? "" : "5 4"), pline(rim(0, s1 + Math.PI, s1 + 2 * Math.PI), DIM, 1.8, vis(s1 + 3 * Math.PI / 2) ? "" : "5 4"),
      pline(rim(8, 0, 2 * Math.PI, 120), DIM, 1.8),
      seg(Pj([6 * Math.cos(s1), 6 * Math.sin(s1), 0]), Pj([6 * Math.cos(s1), 6 * Math.sin(s1), 8]), DIM, 1.8),
      seg(Pj([6 * Math.cos(s2), 6 * Math.sin(s2), 0]), Pj([6 * Math.cos(s2), 6 * Math.sin(s2), 8]), DIM, 1.8),
      poly(cut.map(Pj), GLD, 1.8, GLDS), dot(A, DIM, 3.2), dot(B, DIM, 3.2), dot(O, GLD, 3.2),
      txt(add(A, [0, -9]), "A"), txt(add(B, [0, 18]), "B"), txt(add(O, [-8, -6]), "O", GLD, 13, "end"),
      cap(430, 290, "A cylinder of radius 6 and height 8; A and B on the bottom rim are 120° apart, and the plane through A, B and the center O cuts it (the cut face in gold)." + MM(ok))
    ]);
  })();

  // 2001 AIME II #6: square ABCD in its circle and square EFGH on CD reaching the circle.
  PROB["2001-aime-ii-6"] = (() => {
    const sq = 0.2, R = Math.SQRT1_2, Am = [-0.5, 0.5], Bm = [0.5, 0.5], Cm = [0.5, -0.5], Dm = [-0.5, -0.5];
    const Em = [-sq / 2, -0.5], Fm = [sq / 2, -0.5], Gm = [sq / 2, -0.5 - sq], Hm = [-sq / 2, -0.5 - sq];
    const ok = Math.abs(Math.hypot(...Gm) - R) < 1e-12 && Math.abs(Math.hypot(...Hm) - R) < 1e-12;
    const Q = fitQ([[-R, -R], [R, R]], 20, 430, 290), k = Q.k;
    const P = [Am, Bm, Cm, Dm, Em, Fm, Gm, Hm].map(Q), [A, B, C, D, E, F, G, H] = P;
    return wrap(430, 290, [
      circ(Q([0, 0]), R * k, FNT, 1.5), poly([A, B, C, D], DIM, 2), poly([E, F, G, H], ACC, 1.8, ACCS),
      ...P.map(q => dot(q, DIM, 2.8)),
      txt(add(A, [-8, -6]), "A", DIM, 13, "end"), txt(add(B, [8, -6]), "B", DIM, 13, "start"), txt(add(C, [10, 0]), "C", DIM, 13, "start"), txt(add(D, [-10, 0]), "D", DIM, 13, "end"),
      txt(add(E, [-4, -7]), "E", ACC, 11.5, "end"), txt(add(F, [4, -7]), "F", ACC, 11.5, "start"), txt(add(G, [8, 10]), "G", ACC, 11.5, "start"), txt(add(H, [-8, 10]), "H", ACC, 11.5, "end"),
      cap(430, 290, "Square ABCD inscribed in a circle, and square EFGH with E and F on CD and G and H on the circle." + MM(ok))
    ]);
  })();

  // 2016 AIME I #15: ω1, ω2 meeting at X and Y, the common tangent AB, and ω through A, B, C, D with C, Y, D collinear
  // (one configuration that fits; the given lengths fix the answer, not the shape).
  PROB["2016-aime-i-15"] = (() => {
    const r1 = 3, r2 = 5, L = 7, O1 = [0, r1], O2 = [L, r2], Am = [0, 0], Bm = [L, 0];
    const meet = (P0, a0, P1, a1) => { const d = dist(P0, P1), a = (a0 * a0 - a1 * a1 + d * d) / (2 * d), h = Math.sqrt(a0 * a0 - a * a), e = norm(sub(P1, P0));
      return [add(add(P0, mul(e, a)), mul(perp(e), h)), add(add(P0, mul(e, a)), mul(perp(e), -h))]; };
    const [U, V] = meet(O1, r1, O2, r2), Xm = U[1] < V[1] ? U : V, Ym = U[1] < V[1] ? V : U;
    const cfg = kk => { const O = [L / 2, kk], r = dist(O, Am), far = (pr, P) => pr[0][0] === undefined ? pr : (dist(pr[0], P) > dist(pr[1], P) ? pr[0] : pr[1]);
      return { O, r, D: far(meet(O, r, O1, r1), Am), C: far(meet(O, r, O2, r2), Bm) }; };
    const crossY = kk => { const { C, D } = cfg(kk); return (C[0] - Ym[0]) * (D[1] - Ym[1]) - (C[1] - Ym[1]) * (D[0] - Ym[0]); };
    let lo = 3, hi = 10; for (let i = 0; i < 80; i++) { const md = (lo + hi) / 2; if (crossY(lo) * crossY(md) <= 0) hi = md; else lo = md; }
    const { O, r, C: Cm, D: Dm } = cfg(lo);
    const ok = Math.abs(crossY(lo)) < 1e-7 && Math.abs(dist(Xm, Cm) * dist(Xm, Dm) - dist(Xm, Ym) ** 2 - L * L) < 1e-6;
    const Q = fitQ([[-r1, 0], [L + r2, 0], [L / 2, lo + r], [L / 2, lo - r], [0, 2 * r1], [L, 2 * r2]], 14, 430, 300), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), X = Q(Xm), Y = Q(Ym);
    return wrap(430, 300, [
      circ(Q(O1), r1 * k, ACC, 1.4), circ(Q(O2), r2 * k, ACC, 1.4), circ(Q(O), r * k, GLD, 1.4, "none", "5 4"),
      seg(Q([-2, 0]), Q([L + 3, 0]), DIM, 1.6), seg(C, D, DIM, 1.6), seg(X, C, PUR, 1.4), seg(X, D, PUR, 1.4), seg(X, Y, PUR, 1.4),
      ...[A, B, C, D, X, Y].map(q => dot(q, DIM, 3)),
      txt(add(A, [-6, 16]), "A", DIM, 13, "end"), txt(add(B, [6, 16]), "B", DIM, 13, "start"), gapLabel(C, [D, X], "C"), gapLabel(D, [C, X], "D"),
      gapLabel(X, [A, B, C, D, Y], "X"), gapLabel(Y, [C, D, X], "Y"),
      cap(430, 300, "ω1 and ω2 (blue) meet at X and Y and touch line AB at A and B; ω (dashed gold) through A and B meets them again at D and C, with C, Y, D collinear. XC = 67, XY = 47, XD = 37 in the problem; this drawing shows the shape only." + MM(ok))
    ]);
  })();

  // 2023 AIME II #9: ω1, ω2 through P and Q, the tangent AB, and the parallel XY through P (the trapezoid the conditions force).
  PROB["2023-aime-ii-9"] = (() => {
    const h = Math.sqrt(15), Pm = [0, -h], Xm = [-10, -h], Ym = [14, -h], Am = [-5, 0], Bm = [7, 0];
    const [O1, r1] = circ3(Am, Xm, Pm), [O2, r2] = circ3(Bm, Ym, Pm);
    const Mm = [1, 0], u = norm(sub(Pm, Mm)), Qm = add(Pm, mul(u, 5));
    const ok = Math.abs(dist(Qm, O1) - r1) < 1e-9 && Math.abs(dist(Qm, O2) - r2) < 1e-9 && Math.abs(Math.abs(O1[1]) - r1) < 1e-9 && Math.abs(Math.abs(O2[1]) - r2) < 1e-9;
    const Q = fitQ([[O1[0] - r1, 0], [O2[0] + r2, 0], [O1[0], O1[1] - r1], [O2[0], O2[1] - r2], Xm, Ym], 14, 430, 300), k = Q.k;
    const A = Q(Am), B = Q(Bm), X = Q(Xm), Y = Q(Ym), P = Q(Pm), Qq = Q(Qm);
    return wrap(430, 300, [
      circ(Q(O1), r1 * k, ACC, 1.4), circ(Q(O2), r2 * k, ACC, 1.4), poly([X, A, B, Y], GLD, 1.8, GLDS), seg(P, Qq, DIM, 1.3, "4 3"),
      ...[A, B, X, Y, P, Qq].map(q => dot(q, DIM, 3)),
      txt(add(A, [0, -9]), "A"), txt(add(B, [0, -9]), "B"), txt(add(X, [-10, 4]), "X", DIM, 13, "end"), txt(add(Y, [10, 4]), "Y", DIM, 13, "start"),
      txt(add(P, [6, 16]), "P"), gapLabel(Qq, [P], "Q"),
      cap(430, 300, "ω1 and ω2 meet at P and Q; their common tangent touches them at A and B, and the line through P parallel to AB meets them again at X and Y (PX = 10, PY = 14, PQ = 5)." + MM(ok))
    ]);
  })();

  // 1985 AIME #9: parallel chords 2, 3, 4 with central angles α, β, α + β (radius 8/√15).
  PROB["1985-aime-9"] = (() => {
    const R = 8 / Math.sqrt(15), half = c => Math.asin(c / (2 * R)), a = 2 * half(2), b = 2 * half(3), g = 2 * half(4);
    const ok = Math.abs(a + b - g) < 1e-12 && Math.abs(Math.cos(a) - 17 / 32) < 1e-12;
    const k = 52, O = [215, 145], chord = (c, y) => { const x = Math.sqrt(R * R - y * y); return [[O[0] - k * x, O[1] - k * y], [O[0] + k * x, O[1] - k * y]]; };
    const d2 = R * Math.cos(a / 2), d3 = R * Math.cos(b / 2), d4 = R * Math.cos(g / 2);
    const rows = [[chord(2, d2), "2"], [chord(3, -d3), "3"], [chord(4, -d4), "4"]];
    return wrap(430, 290, [
      circ(O, R * k, FNT, 1.5), ...rows.map(([[P, Q2]], i) => seg(P, Q2, [GLD, ACC, PUR][i], 2)), dot(O, DIM, 3.2),
      ...rows.map(([[P, Q2]], i) => [seg(O, P, FNT, 1, "4 3"), seg(O, Q2, FNT, 1, "4 3")].join("")),
      ...rows.map(([[P, Q2], lab], i) => txt(add(mid(P, Q2), [0, i === 0 ? -7 : 15]), lab, [GLD, ACC, PUR][i], 12.5)),
      gapLabel(O, rows.flatMap(([[P, Q2]]) => [P, Q2]), "O"),
      cap(430, 290, "Parallel chords of lengths 2, 3 and 4 in one circle, with central angles α, β and α + β." + MM(ok))
    ]);
  })();

  // 2023 AIME I #5: square ABCD in its circle and P on the circle (drawn where PA·PC = 56 and PB·PD = 90).
  PROB["2023-aime-i-5"] = (() => {
    const d = Math.sqrt(212), R = d / 2, x = 56 / d, y = 90 / d;
    const Pm = [y, x], Am = [-R, 0], Bm = [0, -R], Cm = [R, 0], Dm = [0, R];
    const rot = q => [(q[0] - q[1]) / Math.SQRT2, (q[0] + q[1]) / Math.SQRT2];
    const [A0, B0, C0, D0, P0] = [Am, Bm, Cm, Dm, Pm].map(rot);
    const ok = Math.abs(Math.hypot(...Pm) - R) < 1e-9 && Math.abs(dist(Pm, Am) * dist(Pm, Cm) - 56) < 1e-9 && Math.abs(dist(Pm, Bm) * dist(Pm, Dm) - 90) < 1e-9;
    const Q = fitQ([[-R, -R], [R, R]], 22, 430, 290), k = Q.k;
    const A = Q(A0), B = Q(B0), C = Q(C0), D = Q(D0), P = Q(P0);
    return wrap(430, 290, [
      circ(Q([0, 0]), R * k, FNT, 1.5), poly([A, B, C, D], DIM, 2), seg(P, A, ACC, 1.4), seg(P, C, ACC, 1.4), seg(P, B, GLD, 1.4), seg(P, D, GLD, 1.4),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)), dot(P, ACC, 3.6),
      gapLabel(A, [B, D, P], "A"), gapLabel(B, [A, C, P], "B"), gapLabel(C, [B, D, P], "C"), gapLabel(D, [A, C, P], "D"), gapLabel(P, [A, B, C, D], "P", ACC),
      cap(430, 290, "Square ABCD in its circle and P on the circle with PA·PC = 56 (blue) and PB·PD = 90 (gold)." + MM(ok))
    ]);
  })();

  // 1991 AIME #14: the hexagon in a circle with five sides 81 and AB = 31, and the diagonals from A.
  PROB["1991-aime-14"] = (() => {
    const chord = t => 2 * Math.sin(t / 2), f = t => chord(2 * Math.PI - 5 * t) / chord(t) - 31 / 81;
    let lo = 1.0, hi = 1.25; for (let i = 0; i < 80; i++) { const md = (lo + hi) / 2; if (f(lo) * f(md) <= 0) hi = md; else lo = md; }
    const t = lo, R = 81 / chord(t), a0 = Math.PI / 2 + (2 * Math.PI - 5 * t) / 2;
    const V = [0, 1, 2, 3, 4, 5].map(i => { const ang = a0 - (i === 0 ? 0 : (2 * Math.PI - 5 * t) + (i - 1) * t); return [R * Math.cos(ang), R * Math.sin(ang)]; });
    const [Am, Bm, Cm, Dm, Em, Fm] = V;
    const ok = Math.abs(dist(Am, Bm) - 31) < 1e-6 && Math.abs(dist(Am, Cm) + dist(Am, Dm) + dist(Am, Em) - 384) < 1e-6;
    const Q = fitQ([[-R, -R], [R, R]], 22, 430, 290);
    const P = V.map(Q), [A, B, C, D, E, F] = P;
    return wrap(430, 290, [
      circ(Q([0, 0]), R * Q.k, FNT, 1.5), poly(P, DIM, 2), seg(A, C, ACC, 1.5), seg(A, D, ACC, 1.5), seg(A, E, ACC, 1.5),
      ...P.map(q => dot(q, DIM, 3.2)), ...P.map((q, i) => gapLabel(q, [P[(i + 1) % 6], P[(i + 5) % 6], Q([0, 0])], "ABCDEF"[i], DIM, 13, 15)),
      txt(add(mid(A, B), mul(norm(sub(mid(A, B), Q([0, 0]))), 12)), "31", DIM, 12),
      cap(430, 290, "A hexagon in a circle with AB = 31 and the other five sides 81; the three diagonals from A are drawn in blue." + MM(ok))
    ]);
  })();

  // 2021 AIME II #14: the tangent at A, the perpendicular to GO at G, and X, Y (drawn with the angles the conditions force).
  PROB["2021-aime-ii-14"] = (() => {
    const k0 = 45 / 7, Aa = 13 * k0 * Math.PI / 180, Ba = 13 * k0 * Math.PI / 180, Ca = 2 * k0 * Math.PI / 180;
    const pt = th => [Math.cos(th), Math.sin(th)], tA = Math.PI / 2, tB = tA + 2 * Ca, tC = tB + 2 * Aa;
    const Am = pt(tA), Bm = pt(tB), Cm = pt(tC), Om = [0, 0], Gm = mul(add(add(Am, Bm), Cm), 1 / 3), Mm = mid(Bm, Cm);
    const Xm = lineInt(Am, add(Am, perp(Am)), Gm, add(Gm, perp(Gm))), Ym = lineInt(Gm, Xm, Bm, Cm);
    const ang = (V, P, R) => Math.acos(((P[0] - V[0]) * (R[0] - V[0]) + (P[1] - V[1]) * (R[1] - V[1])) / dist(V, P) / dist(V, R)) * 180 / Math.PI;
    const ok = Math.abs(ang(Om, Xm, Ym) - 17 * k0) < 1e-9 && Math.abs(ang(Bm, Am, Cm) - 13 * k0) < 1e-9;
    const Q = fitQ([[-1, -1], [1, 1], Xm, Ym], 22, 430, 290), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), O = Q(Om), G = Q(Gm), X = Q(Xm), Y = Q(Ym), M = Q(Mm);
    return wrap(430, 290, [
      circ(O, k, FNT, 1.4), poly([A, B, C], DIM, 2), segIn(B, Y, [A, B, C], DIM, 1.6), seg(A, X, ACC, 1.6), seg(X, Y, GLD, 1.6), seg(G, O, FNT, 1.3, "4 3"),
      seg(A, M, FNT, 1.2, "4 3"), seg(O, X, PUR, 1.4), seg(O, Y, PUR, 1.4),
      ...[A, B, C, X, Y].map(q => dot(q, DIM, 3)), dot(O, DIM, 3), dot(G, GLD, 3.2),
      gapLabel(A, [B, C, X], "A"), gapLabel(B, [A, C, Y], "B"), gapLabel(C, [A, B], "C"), gapLabel(O, [X, Y, G], "O"), gapLabel(G, [X, Y, O, A], "G", GLD),
      gapLabel(X, [A, Y, O], "X"), gapLabel(Y, [X, B, O], "Y"),
      cap(430, 290, "The tangent at A (blue) meets the line through the centroid G perpendicular to GO (gold) at X, and that line meets BC at Y; the angles B, C and XOY are in the ratio 13 : 2 : 17." + MM(ok))
    ]);
  })();

  // 2017 AIME I #8: Q and R with right angles over OP = 200, at angles a and b from OP (one sample choice).
  PROB["2017-aime-i-8"] = (() => {
    const a = 52 * Math.PI / 180, b = 24 * Math.PI / 180, Om = [0, 0], Pm = [200, 0];
    const Qm = mul([Math.cos(a), Math.sin(a)], 200 * Math.cos(a)), Rm = mul([Math.cos(b), Math.sin(b)], 200 * Math.cos(b));
    const right = X => Math.abs((Om[0] - X[0]) * (Pm[0] - X[0]) + (Om[1] - X[1]) * (Pm[1] - X[1])) < 1e-6;
    const ok = right(Qm) && right(Rm) && Math.abs(dist(Qm, Rm) - 200 * Math.sin(a - b)) < 1e-9;
    const Q = fitQ([[0, -100], [200, 100]], 24, 430, 290), k = Q.k;
    const O = Q(Om), P = Q(Pm), Qp = Q(Qm), R = Q(Rm), C = Q([100, 0]);
    return wrap(430, 290, [
      circ(C, 100 * k, FNT, 1.4, "none", "5 4"), seg(O, P, DIM, 2), seg(O, Qp, ACC, 1.6), seg(Qp, P, ACC, 1.6), seg(O, R, GLD, 1.6), seg(R, P, GLD, 1.6), seg(Qp, R, PUR, 2),
      rightAngle(Qp, O, P, 9, ACC), rightAngle(R, O, P, 9, GLD), angleArc(O, P, R, 40, GLD), angleArc(O, P, Qp, 56, ACC),
      ...[O, P, Qp, R].map(q => dot(q, DIM, 3.2)),
      txt(add(O, [-10, 5]), "O", DIM, 13, "end"), txt(add(P, [10, 5]), "P", DIM, 13, "start"), txt(add(Qp, [0, -10]), "Q", ACC), gapLabel(R, [O, P, Qp], "R", GLD),
      txt(add(O, [62, -14]), "a", ACC, 12.5), txt(add(O, [46, -3]), "b", GLD, 12.5), txt(add(mid(O, P), [0, 18]), "200", DIM, 12.5),
      cap(430, 290, "OP = 200, with ∠POQ = a and ∠POR = b and right angles at Q and R (one sample choice of a and b); the question is when QR ≤ 100." + MM(ok))
    ]);
  })();

  // 2025 AMC 10A #20: the silo seen from above and the line of sight tangent to it (g from the answer shape).
  PROB["2025-amc-10a-20"] = (() => {
    const g = (20 * Math.sqrt(21) - 75) / 3, Om = [0, 0], Mm = [-20, -15], Nm = [20, -g];
    const dl = Math.abs((Nm[0] - Mm[0]) * (Mm[1] - Om[1]) - (Nm[1] - Mm[1]) * (Mm[0] - Om[0])) / dist(Mm, Nm);
    const ok = Math.abs(dl - 10) < 1e-9;
    const Q = fitQ([[-22, -16], [22, 11]], 30, 430, 280), k = Q.k;
    const O = Q(Om), M = Q(Mm), N = Q(Nm), T = Q(foot(Om, Mm, Nm));
    return wrap(430, 280, [
      circ(O, 10 * k, DIM, 1.8, GLDS), seg(M, N, ACC, 1.8), seg(O, T, FNT, 1.3, "4 3"), dot(O, DIM, 3), dot(M, ACC, 3.6), dot(N, ACC, 3.6),
      seg(M, Q([-20, 0]), FNT, 1.1, "3 3"), seg(Q([-20, 0]), O, FNT, 1.1, "3 3"), seg(N, Q([20, 0]), FNT, 1.1, "3 3"), seg(Q([20, 0]), O, FNT, 1.1, "3 3"),
      txt(add(M, [8, 18]), "MacDonald", ACC, 11.5, "start"), txt(add(N, [-8, -8]), "McGregor", ACC, 11.5, "end"),
      txt(add(Q([-15, 0]), [0, -6]), "20", DIM, 11.5), txt(add(Q([15, 0]), [0, -6]), "20", DIM, 11.5), txt(add(Q([-20, -7.5]), [-6, 4]), "15", DIM, 11.5, "end"), txt(add(Q([20, -g / 2]), [6, 4]), "g", DIM, 12, "start"),
      cap(430, 280, "Seen from above: the silo of diameter 20, MacDonald 20 west and 15 south of its center, McGregor 20 east and g south, and the line of sight between them tangent to the silo." + MM(ok))
    ]);
  })();

  // 2000 AIME II #10: the quadrilateral around a circle, with tangent lengths 19, 26 at P and 37, 23 at Q.
  PROB["2000-aime-ii-10"] = (() => {
    const r = Math.sqrt(647), t = [19, 26, 37, 23], th = t.map(x => Math.atan(x / r));
    const ok = Math.abs(th.reduce((u, v) => u + v, 0) - Math.PI) < 1e-12;
    const p0 = Math.PI / 2, dirs = [p0 + th[0], p0 - th[1], p0 - 2 * th[1] - th[2], p0 - 2 * th[1] - 2 * th[2] - th[3]];
    const Vm = dirs.map((d, i) => mul([Math.cos(d), Math.sin(d)], Math.hypot(r, t[i])));
    const Pm = mul([Math.cos(p0), Math.sin(p0)], r), Qm = mul([Math.cos(p0 - 2 * th[1] - 2 * th[2]), Math.sin(p0 - 2 * th[1] - 2 * th[2])], r);
    const Q = fitQ([...Vm, [-r, -r], [r, r]], 26, 430, 290), k = Q.k;
    const [A, B, C, D] = Vm.map(Q), O = Q([0, 0]), P = Q(Pm), Qq = Q(Qm);
    return wrap(430, 290, [
      circ(O, r * k, ACC, 1.5), poly([A, B, C, D], DIM, 2), seg(O, P, FNT, 1.2, "4 3"), seg(O, Qq, FNT, 1.2, "4 3"),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)), dot(P, ACC, 3), dot(Qq, ACC, 3), dot(O, DIM, 3),
      gapLabel(A, [B, D], "A"), gapLabel(B, [A, C], "B"), gapLabel(C, [B, D], "C"), gapLabel(D, [A, C], "D"),
      txt(add(P, [0, -8]), "P", ACC), gapLabel(Qq, [C, D, O], "Q", ACC),
      txt(add(mid(A, P), [0, -8]), "19", DIM, 12), txt(add(mid(P, B), [0, -8]), "26", DIM, 12),
      txt(add(mid(C, Qq), mul(norm(sub(mid(C, Qq), O)), 12)), "37", DIM, 12), txt(add(mid(Qq, D), mul(norm(sub(mid(Qq, D), O)), 12)), "23", DIM, 12),
      cap(430, 290, "A circle inscribed in ABCD touches AB at P and CD at Q, with AP = 19, PB = 26, CQ = 37 and QD = 23." + MM(ok))
    ]);
  })();

  // 2007 AIME I #9: the 16-30-34 right triangle and the two equal circles outside it.
  PROB["2007-aime-i-9"] = (() => {
    const r = 680 / 57, Cm = [0, 0], Am = [30, 0], Bm = [0, 16];
    const u = norm(sub(Bm, Am)), T1 = add(Am, mul(u, r / 4)), T2 = add(Bm, mul(u, -3 * r / 5));
    const O1 = add(T1, mul([u[1], -u[0]], r)), O2 = add(T2, mul([u[1], -u[0]], r));
    const ok = Math.abs(O1[1] - r) < 1e-9 && Math.abs(O2[0] - r) < 1e-9 && Math.abs(dist(O1, O2) - 2 * r) < 1e-9;
    const Q = fitQ([Cm, [O1[0] + r, O1[1] + r], [O2[0] + r, O2[1] + r], [O1[0] - r, 0]], 20, 430, 290), k = Q.k;
    const C = Q(Cm), A = Q(Am), B = Q(Bm);
    return wrap(430, 290, [
      circ(Q(O1), r * k, ACC, 1.6), circ(Q(O2), r * k, ACC, 1.6), poly([A, B, C], DIM, 2),
      segIn(C, Q([O1[0] + r * 1.2, 0]), [A, B, C], DIM, 1.4), segIn(C, Q([0, O2[1] + r * 1.2]), [A, B, C], DIM, 1.4), rightAngle(C, A, B, 9),
      ...[A, B, C, Q(O1), Q(O2)].map(q => dot(q, DIM, 3)),
      txt(add(C, [-8, 14]), "C", DIM, 13, "end"), txt(add(A, [-4, 16]), "A", DIM, 13, "end"), txt(add(B, [-8, -2]), "B", DIM, 13, "end"),
      txt(add(Q(O1), [8, -6]), "O₁", ACC, 12, "start"), txt(add(Q(O2), [8, -6]), "O₂", ACC, 12, "start"),
      txt(add(mid(C, A), [0, 16]), "30", DIM, 12), txt(add(mid(C, B), [-8, 4]), "16", DIM, 12, "end"),
      cap(430, 290, "Right triangle ABC (CA = 30, CB = 16) with the legs extended; two equal circles touch the hypotenuse, the extended legs and each other." + MM(ok))
    ]);
  })();

  // 2007 AIME II #9: the 63-by-448 rectangle (drawn lying down), E and F, and the two incircles touching EF at P and Q.
  PROB["2007-aime-ii-9"] = (() => {
    const Am = [0, 63], Bm = [0, 0], Cm = [448, 0], Dm = [448, 63], Em = [84, 63], Fm = [448 - 84, 0];
    const inc = (X, Y, Z) => { const a = dist(Y, Z), b = dist(X, Z), c = dist(X, Y), s = (a + b + c) / 2;
      return [[(a * X[0] + b * Y[0] + c * Z[0]) / (2 * s), (a * X[1] + b * Y[1] + c * Z[1]) / (2 * s)], Math.sqrt((s - a) * (s - b) * (s - c) / s)]; };
    const [I1, r1] = inc(Bm, Em, Fm), [I2, r2] = inc(Dm, Em, Fm), Pm = foot(I1, Em, Fm), Qm = foot(I2, Em, Fm);
    const ok = Math.abs(dist(Pm, Qm) - 259) < 1e-6;
    const Q = fitQ([Am, Bm, Cm, Dm], 30, 430, 200), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em), F = Q(Fm), P = Q(Pm), Qq = Q(Qm);
    return wrap(430, 200, [
      poly([A, B, C, D], DIM, 2), poly([B, E, F], ACC, 1.4), poly([D, E, F], GLD, 1.4), circ(Q(I1), r1 * k, ACC, 1.3), circ(Q(I2), r2 * k, GLD, 1.3),
      ...[A, B, C, D, E, F].map(q => dot(q, DIM, 3)), dot(P, ACC, 3.2), dot(Qq, GLD, 3.2),
      txt(add(A, [-8, 4]), "A", DIM, 13, "end"), txt(add(B, [-8, 4]), "B", DIM, 13, "end"), txt(add(C, [8, 4]), "C", DIM, 13, "start"), txt(add(D, [8, 4]), "D", DIM, 13, "start"),
      txt(add(E, [0, -8]), "E"), txt(add(F, [0, 18]), "F"), txt(add(P, [-4, 16]), "P", ACC, 12), txt(add(Qq, [4, -8]), "Q", GLD, 12),
      txt(add(mid(A, E), [0, -8]), "84", DIM, 11.5), txt(add(mid(F, C), [0, 18]), "84", DIM, 11.5), txt(add(mid(A, B), [-8, 4]), "63", DIM, 11.5, "end"),
      cap(430, 200, "Rectangle ABCD with AB = 63 and BC = 448 (drawn lying down), AE = CF = 84; the incircles of BEF and DEF touch EF at P and Q." + MM(ok))
    ]);
  })();

  // 2023 AIME I #8: the rhombus, its incircle and P with distances 9, 5, 16 to DA, AB, BC (the rhombus the conditions force).
  PROB["2023-aime-i-8"] = (() => {
    const s = 125 / 4, cA = 3 / 5, sA = 4 / 5, Am = [0, 0], Bm = [s, 0], Dm = [s * cA, s * sA], Cm = add(Bm, Dm), Om = mul(Cm, 1 / 2), r = 12.5;
    const dl = (X, U, V) => Math.abs((V[0] - U[0]) * (X[1] - U[1]) - (V[1] - U[1]) * (X[0] - U[0])) / dist(U, V);
    const u1 = norm(sub(foot(Om, Dm, Am), Om)), u2 = norm(sub(foot(Om, Am, Bm), Om)), det = u1[0] * u2[1] - u1[1] * u2[0];
    const v = [(3.5 * u2[1] - 7.5 * u1[1]) / det, (7.5 * u1[0] - 3.5 * u2[0]) / det], Pm = add(Om, v);
    const ok = Math.abs(Math.hypot(...v) - r) < 1e-9 && Math.abs(dl(Pm, Dm, Am) - 9) < 1e-9 && Math.abs(dl(Pm, Am, Bm) - 5) < 1e-9 && Math.abs(dl(Pm, Bm, Cm) - 16) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm], 22, 430, 270), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), O = Q(Om), P = Q(Pm);
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), seg(B, Q(foot(Pm, Bm, Cm)), DIM, 1.3, "5 4"), circ(O, r * k, ACC, 1.5), seg(P, Q(foot(Pm, Dm, Am)), GLD, 1.4), seg(P, Q(foot(Pm, Am, Bm)), GLD, 1.4), seg(P, Q(foot(Pm, Bm, Cm)), GLD, 1.4),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)), dot(P, GLD, 3.6),
      txt(add(A, [-8, 12]), "A", DIM, 13, "end"), txt(add(B, [8, 12]), "B", DIM, 13, "start"), txt(add(C, [8, -4]), "C", DIM, 13, "start"), txt(add(D, [-8, -4]), "D", DIM, 13, "end"),
      gapLabel(P, [Q(foot(Pm, Dm, Am)), Q(foot(Pm, Am, Bm)), Q(foot(Pm, Bm, Cm))], "P", GLD),
      cap(430, 270, "Rhombus ABCD with its incircle; P on the incircle is 9, 5 and 16 from the lines DA, AB and BC (gold)." + MM(ok))
    ]);
  })();

  // 2019 AIME I #15: ω, the chord AB with AP = 5, PB = 3, the circles ω1, ω2 tangent to ω at A and B,
  // and the line PQ meeting ω at X and Y (the radius of ω chosen so that XY = 11).
  PROB["2019-aime-i-15"] = (() => {
    const build = R => { const h = Math.sqrt(R * R - 16), Am = [-4, -h], Bm = [4, -h], Pm = [1, -h];
      const O1 = mul(Am, 1.5 / 4), O2 = mul(Bm, 2.5 / 4), F = foot(Pm, O1, O2), Qm = sub(mul(F, 2), Pm);
      const [Xm, Ym] = circleLineInts([0, 0], R, Pm, Qm); return { h, Am, Bm, Pm, O1, O2, Qm, Xm, Ym }; };
    let lo = 5.6, hi = 60; for (let i = 0; i < 90; i++) { const md = (lo + hi) / 2; if (dist(build(md).Xm, build(md).Ym) < 11) lo = md; else hi = md; }
    const R = lo, c = build(R);
    const ok = Math.abs(dist(c.Xm, c.Ym) - 11) < 1e-7 && Math.abs(dist(c.O1, c.Am) - dist(c.O1, c.Pm)) < 1e-9 && Math.abs(dist(c.O1, c.Qm) - dist(c.O1, c.Am)) < 1e-9 &&
      Math.abs(dist(mid(c.Xm, c.Ym), c.Qm)) < 1e-6;
    const Q = fitQ([[-R, -R], [R, R]], 22, 430, 290), k = Q.k;
    const [A, B, P, X, Y, Qq] = [c.Am, c.Bm, c.Pm, c.Xm, c.Ym, c.Qm].map(Q);
    return wrap(430, 290, [
      circ(Q([0, 0]), R * k, DIM, 1.6), circ(Q(c.O1), dist(c.O1, c.Am) * k, ACC, 1.4), circ(Q(c.O2), dist(c.O2, c.Bm) * k, GLD, 1.4),
      seg(A, B, DIM, 1.8), seg(X, Y, PUR, 1.6), ...[A, B, P, X, Y, Qq].map(q => dot(q, DIM, 3)),
      txt(add(A, [-8, 12]), "A", DIM, 13, "end"), txt(add(B, [8, 12]), "B", DIM, 13, "start"), gapLabel(P, [A, B, X, Y], "P"),
      gapLabel(Qq, [X, Y], "Q", PUR), gapLabel(X, [Y], "X"), gapLabel(Y, [X], "Y"),
      cap(430, 290, "Chord AB of ω with AP = 5 and PB = 3; ω1 (blue) through A and P and ω2 (gold) through B and P are tangent to ω inside, meet again at Q, and line PQ meets ω at X and Y with XY = 11." + MM(ok))
    ]);
  })();

  // 2021 AIME I #13: ω1 and ω2 (radii 961 and 625) meeting at A and B, and ω outside both, cut by line AB in a 120° arc
  // (ω drawn with radius 400; any radius gives the same distance 672).
  PROB["2021-aime-i-13"] = (() => {
    const d = 672, r = 400, O1 = [0, 0], O2 = [d, 0];
    const meet = (P0, a0, P1, a1) => { const dd = dist(P0, P1), a = (a0 * a0 - a1 * a1 + dd * dd) / (2 * dd), h = Math.sqrt(a0 * a0 - a * a), e = norm(sub(P1, P0));
      return [add(add(P0, mul(e, a)), mul(perp(e), h)), add(add(P0, mul(e, a)), mul(perp(e), -h))]; };
    const [Am, Bm] = meet(O1, 961, O2, 625), [Om] = meet(O1, 961 + r, O2, 625 + r).sort((u, v) => v[1] - u[1]);
    const [Pm, Qm] = circleLineInts(Om, r, Am, Bm);
    const cen = (U, V) => Math.acos(((U[0] - Om[0]) * (V[0] - Om[0]) + (U[1] - Om[1]) * (V[1] - Om[1])) / (r * r)) * 180 / Math.PI;
    const ok = Math.abs(cen(Pm, Qm) - 120) < 1e-9;
    const Q = fitQ([[-961, -961], [d + 625, 961], [Om[0], Om[1] + r]], 16, 430, 300), k = Q.k;
    const A = Q(Am), B = Q(Bm), P = Q(Pm), Qq = Q(Qm), O = Q(Om);
    return wrap(430, 300, [
      circ(Q(O1), 961 * k, ACC, 1.4), circ(Q(O2), 625 * k, GLD, 1.4), circ(O, r * k, PUR, 1.6),
      seg(B, Q(add(Pm, mul(norm(sub(Pm, Bm)), 120))), DIM, 1.4), seg(O, P, FNT, 1.2, "4 3"), seg(O, Qq, FNT, 1.2, "4 3"),
      ...[A, B, P, Qq].map(q => dot(q, DIM, 3)), dot(Q(O1), ACC, 3), dot(Q(O2), GLD, 3), dot(O, PUR, 3),
      txt(add(A, [-9, 12]), "A", DIM, 13, "end"), gapLabel(B, [A], "B"), gapLabel(P, [O, B], "P"), txt(add(Qq, [9, -3]), "Q", DIM, 13, "start"),
      txt(add(Q(O1), [0, 16]), "ω₁", ACC, 12), txt(add(Q(O2), [0, 16]), "ω₂", GLD, 12), txt(add(O, [0, -8]), "ω", PUR, 12),
      cap(430, 300, "ω1 (radius 961) and ω2 (radius 625) meet at A and B; ω touches both from outside, and line AB cuts it in a 120° arc PQ." + MM(ok))
    ]);
  })();


  // 2001 AIME I #13: chords of d, 2d and 3d degrees as the isosceles trapezoid in the circle (d from the answer shape).
  PROB["2001-aime-i-13"] = (() => {
    const c3 = Math.sqrt(165) - 9, hd = Math.acos((c3 + 20) / 44), R = 11 / Math.sin(hd), d = 2 * hd;
    const pt = t => [R * Math.cos(t), R * Math.sin(t)], t0 = Math.PI / 2 + 1.5 * d;
    const [Pm, Qm, Sm, Tm] = [0, 1, 2, 3].map(i => pt(t0 - i * d));
    const ok = Math.abs(dist(Pm, Qm) - 22) < 1e-9 && Math.abs(dist(Pm, Sm) - dist(Pm, Tm) - 20) < 1e-9 && d < 2 * Math.PI / 3;
    const Q = fitQ([[-R, -R], [R, R]], 22, 430, 290), k = Q.k;
    const [P, Qp, S, T] = [Pm, Qm, Sm, Tm].map(Q);
    return wrap(430, 290, [
      circ(Q([0, 0]), R * k, FNT, 1.5), poly([P, Qp, S, T], DIM, 2), seg(P, S, ACC, 1.6), seg(Qp, T, ACC, 1.6), ...[P, Qp, S, T].map(q => dot(q, DIM, 3.2)),
      txt(add(mid(P, Qp), mul(norm(sub(mid(P, Qp), Q([0, 0]))), 12)), "22", DIM, 12), txt(add(mid(Qp, S), mul(norm(sub(mid(Qp, S), Q([0, 0]))), 12)), "22", DIM, 12),
      txt(add(mid(S, T), mul(norm(sub(mid(S, T), Q([0, 0]))), 12)), "22", DIM, 12),
      cap(430, 290, "Three consecutive chords of a d-degree arc (22 each), the 2d-degree chords as diagonals (blue), and the short 3d-degree chord closing the trapezoid." + MM(ok))
    ]);
  })();

  // 2017 AIME II #10: the 84-by-42 rectangle, M, N, O = CM ∩ DN, and the quadrilateral BCON.
  PROB["2017-aime-ii-10"] = (() => {
    const Am = [0, 0], Bm = [84, 0], Cm = [84, 42], Dm = [0, 42], Mm = [0, 21], Nm = [28, 0], Om = lineInt(Cm, Mm, Dm, Nm);
    const ok = Math.abs(Om[0] - 12) < 1e-9 && Math.abs(Om[1] - 24) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm], 30, 430, 250), [A, B, C, D, M, N, O] = [Am, Bm, Cm, Dm, Mm, Nm, Om].map(Q);
    return wrap(430, 250, [
      poly([A, B, C, D], DIM, 2), poly([B, C, O, N], ACC, 1.6, ACCS), seg(C, M, DIM, 1.5), seg(D, N, DIM, 1.5), ticksOn(A, M, 1), ticksOn(M, D, 1),
      ...[A, B, C, D, M, N, O].map(q => dot(q, DIM, 3)),
      txt(add(A, [-8, 12]), "A", DIM, 13, "end"), txt(add(B, [8, 12]), "B", DIM, 13, "start"), txt(add(C, [8, -4]), "C", DIM, 13, "start"), txt(add(D, [-8, -4]), "D", DIM, 13, "end"),
      txt(add(M, [-8, 4]), "M", DIM, 13, "end"), txt(add(N, [0, 18]), "N"), gapLabel(O, [C, M, D, N], "O"),
      txt(add(mid(A, B), [16, 18]), "84", DIM, 12), txt(add(mid(B, C), [10, 4]), "42", DIM, 12, "start"),
      cap(430, 250, "Rectangle ABCD (AB = 84, AD = 42), M the midpoint of AD, N with AN = AB/3, O = CM ∩ DN; BP is to bisect the area of BCON (blue)." + MM(ok))
    ]);
  })();

  // 2019 AIME I #3: the 15-20-25 triangle with the six points 5 from the vertices, and the hexagon ABCDEF.
  PROB["2019-aime-i-3"] = (() => {
    const Rm = [0, 0], Pm = [0, 15], Qm = [20, 0], at = (U, V, t) => add(U, mul(norm(sub(V, U)), t));
    const Am = at(Pm, Qm, 5), Bm = at(Qm, Pm, 5), Cm = at(Qm, Rm, 5), Dm = at(Rm, Qm, 5), Em = at(Rm, Pm, 5), Fm = at(Pm, Rm, 5);
    const ok = Math.abs(dist(Pm, Qm) - 25) < 1e-9;
    const Q = fitQ([Pm, Qm, Rm], 28, 430, 270), [P, Qq, R, A, B, C, D, E, F] = [Pm, Qm, Rm, Am, Bm, Cm, Dm, Em, Fm].map(Q);
    return wrap(430, 270, [
      poly([P, Qq, R], DIM, 2), poly([A, B, C, D, E, F], ACC, 1.6, ACCS), rightAngle(R, Qq, P, 9),
      ...[P, Qq, R, A, B, C, D, E, F].map(q => dot(q, DIM, 3)),
      txt(add(P, [-8, -4]), "P", DIM, 13, "end"), txt(add(Qq, [8, 12]), "Q", DIM, 13, "start"), txt(add(R, [-8, 12]), "R", DIM, 13, "end"),
      gapLabel(A, [P, Qq, F, B], "A", ACC, 12), gapLabel(B, [P, Qq, A, C], "B", ACC, 12), txt(add(C, [0, 16]), "C", ACC, 12), txt(add(D, [0, 16]), "D", ACC, 12),
      txt(add(E, [-8, 4]), "E", ACC, 12, "end"), txt(add(F, [-8, 4]), "F", ACC, 12, "end"),
      cap(430, 270, "Triangle PQR with PR = 15, QR = 20, PQ = 25, and PA = QB = QC = RD = RE = PF = 5; the hexagon ABCDEF is shaded." + MM(ok))
    ]);
  })();

  // 2023 AMC 12B #21: the lampshade (frustum, height 3√3, diameters 6 and 12), the bug and the honey opposite it.
  PROB["2023-amc-12b-21"] = (() => {
    const h = 3 * Math.sqrt(3), { Pj, view } = projector([215, 205], 14, [1, 0], [0.42, -0.3]);
    const rim = (r, z, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const t = a0 + (a1 - a0) * i / n; return Pj([r * Math.cos(t), r * Math.sin(t), z]); });
    const vis = t => Math.cos(t) * view[0] + Math.sin(t) * view[1] > 0;
    const ts = Math.atan2(view[1], view[0]), s1 = ts + Math.PI / 2;
    const Bug = [6 * Math.cos(ts), 6 * Math.sin(ts), 0], Hon = [-3 * Math.cos(ts), -3 * Math.sin(ts), h];
    const ok = Math.abs(Math.hypot(6 - 3, h) - 6) < 1e-12;
    return wrap(430, 270, [
      pline(rim(6, 0, s1, s1 + Math.PI), DIM, 1.8, vis(s1 + Math.PI / 2) ? "" : "5 4"), pline(rim(6, 0, s1 + Math.PI, s1 + 2 * Math.PI), DIM, 1.8, vis(s1 + 3 * Math.PI / 2) ? "" : "5 4"),
      pline(rim(3, h, 0, 2 * Math.PI, 120), DIM, 1.8),
      seg(Pj([6 * Math.cos(s1), 6 * Math.sin(s1), 0]), Pj([3 * Math.cos(s1), 3 * Math.sin(s1), h]), DIM, 1.8),
      seg(Pj([-6 * Math.cos(s1), -6 * Math.sin(s1), 0]), Pj([-3 * Math.cos(s1), -3 * Math.sin(s1), h]), DIM, 1.8),
      dot(Pj(Bug), ACC, 4), dot(Pj(Hon), GLD, 4), txt(add(Pj(Bug), [0, 18]), "bug", ACC, 12), txt(add(Pj(Hon), [0, -9]), "honey", GLD, 12),
      cap(430, 270, "The lampshade: the side of a frustum of height 3√3 with top diameter 6 and bottom diameter 12; the bug is on the bottom edge and the honey on the top edge at the far side." + MM(ok))
    ]);
  })();

  // 2026 AIME II #12: the tetrahedron with edges 10 and 18 opposite and the other four 5√10, from coordinates.
  PROB["2026-aime-ii-12"] = (() => {
    const V = { A: [5, 0, 0], B: [-5, 0, 0], C: [0, 9, 12], D: [0, -9, 12] };
    const faces = [["A", "B", "C"], ["A", "B", "D"], ["A", "C", "D"], ["B", "C", "D"]];
    const { Pj, view } = projector([215, 215], 10, [1, 0], [0.45, -0.3]);
    const ok = ["AC", "AD", "BC", "BD"].every(e => Math.abs(Math.hypot(...[0, 1, 2].map(i => V[e[0]][i] - V[e[1]][i])) - 5 * Math.sqrt(10)) < 1e-9);
    return wrap(430, 270, [
      ...solidEdges(V, faces, view, Pj),
      ...Object.keys(V).map(n => dot(Pj(V[n]), DIM, 3.2)),
      txt(add(Pj(V.A), [10, 6]), "A", DIM, 13, "start"), txt(add(Pj(V.B), [-10, 6]), "B", DIM, 13, "end"), txt(add(Pj(V.C), [8, -6]), "C", DIM, 13, "start"), txt(add(Pj(V.D), [-8, -6]), "D", DIM, 13, "end"),
      txt(add(mid(Pj(V.A), Pj(V.B)), [0, 16]), "10", DIM, 12), txt(add(mid(Pj(V.C), Pj(V.D)), [0, -8]), "18", DIM, 12),
      cap(430, 270, "The tetrahedron: AB = 10, CD = 18, and the other four edges 5√10. Its circumcenter S and incenter R lie on the axis of symmetry." + MM(ok))
    ]);
  })();


  // 2008 AIME II #13: the regular hexagon centered at 0 whose vertical sides are one unit apart.
  PROB["2008-aime-ii-13"] = (() => {
    const k = 165, Q = p => [215 + k * p[0], 118 - k * p[1]], R = 1 / Math.sqrt(3);
    const Vm = [30, 90, 150, 210, 270, 330].map(a => [R * Math.cos(rad(a)), R * Math.sin(rad(a))]);
    const ok = Math.abs(Vm[0][0] - Vm[5][0]) < 1e-12 && Math.abs((Vm[0][0] - Vm[2][0]) - 1) < 1e-12 && Math.abs(dist(Vm[0], Vm[1]) - R) < 1e-12;
    const V = Vm.map(Q), O = Q([0, 0]), L = Q([-0.5, -0.72]), Rr = Q([0.5, -0.72]);
    return wrap(430, 270, [
      seg(Q([-0.95, 0]), Q([0.95, 0]), DIM, 1), seg(Q([0, -0.64]), Q([0, 0.64]), DIM, 1),
      poly(V, ACC, 2, ACCS),
      seg(Q([-0.5, -0.29]), add(L, [0, 6]), DIM, 1, "4 3"), seg(Q([0.5, -0.29]), add(Rr, [0, 6]), DIM, 1, "4 3"), seg(L, Rr, GLD, 2), seg(add(L, [0, -5]), add(L, [0, 5]), GLD, 2), seg(add(Rr, [0, -5]), add(Rr, [0, 5]), GLD, 2),
      dot(O, DIM, 3), txt(add(O, [-6, 15]), "0", DIM, 12, "end"), txt(add(mid(L, Rr), [0, 17]), "1", GLD, 13),
      txt(add(Q([0.95, 0]), [6, 4]), "Re", DIM, 12, "start"), txt(add(Q([0, 0.64]), [8, 6]), "Im", DIM, 12, "start"),
      cap(430, 270, "The regular hexagon centered at 0, with one pair of sides parallel to the imaginary axis and opposite sides 1 apart. R is the region outside it." + MM(ok))
    ]);
  })();

  // 2009 AIME II #13: the semicircle of radius 2 cut into seven equal arcs, with the twelve chords from A and B.
  PROB["2009-aime-ii-13"] = (() => {
    const k = 92, O = [215, 222], Q = p => [O[0] + k * p[0], O[1] - k * p[1]];
    const Cm = [1, 2, 3, 4, 5, 6].map(j => [2 * Math.cos(j * Math.PI / 7), 2 * Math.sin(j * Math.PI / 7)]);
    const Am = [2, 0], Bm = [-2, 0];
    const ok = Cm.every((c, j) => Math.abs(Math.hypot(...c) - 2) < 1e-12 && Math.abs(dist(c, j ? Cm[j - 1] : Am) - 4 * Math.sin(Math.PI / 14)) < 1e-12);
    const arc = Array.from({ length: 61 }, (_, i) => Q([2 * Math.cos(Math.PI * i / 60), 2 * Math.sin(Math.PI * i / 60)]));
    const A = Q(Am), B = Q(Bm), C = Cm.map(Q);
    return wrap(430, 270, [
      pline(arc, DIM, 2), seg(A, B, DIM, 1, "4 3"),
      ...C.map(c => seg(A, c, ACC, 1.4)), ...C.map(c => seg(B, c, GLD, 1.4)),
      ...[A, B, ...C].map(q => dot(q, DIM, 3)),
      txt(add(A, [8, 5]), "A", DIM, 13, "start"), txt(add(B, [-8, 5]), "B", DIM, 13, "end"),
      ...C.map((c, j) => txt(add(c, mul(norm(sub(c, O)), 15)), subT("C", String(j + 1)), DIM, 12)),
      txt(add(mid(A, O), [0, 16]), "2", DIM, 12),
      cap(430, 270, "The semicircle of radius 2, cut into seven equal arcs by C<sub>1</sub>, ..., C<sub>6</sub>, with the six chords from A (blue) and the six from B (gold)." + MM(ok))
    ]);
  })();

  // 2016 AIME I #9: triangle ABC (AB = 40, AC = 31, sin A = 1/5) in rectangle AQRS, B on QR and C on RS.
  PROB["2016-aime-i-9"] = (() => {
    const A0 = Math.asin(0.2), t = 0.3;
    const Bm = [40 * Math.cos(t), 40 * Math.sin(t)], Cm = [31 * Math.cos(t + A0), 31 * Math.sin(t + A0)];
    const Am = [0, 0], Qm = [Bm[0], 0], Rm = [Bm[0], Cm[1]], Sm = [0, Cm[1]];
    const ok = Bm[1] <= Cm[1] && Cm[0] >= 0 && Cm[0] <= Bm[0] && Math.abs(dist(Am, Bm) - 40) < 1e-9 && Math.abs(dist(Am, Cm) - 31) < 1e-9;
    const k = 9, Q = p => [215 - k * Bm[0] / 2 + k * p[0], 200 - k * p[1]];
    const [A, Qq, R, S, B, C] = [Am, Qm, Rm, Sm, Bm, Cm].map(Q);
    return wrap(430, 270, [
      poly([A, Qq, R, S], DIM, 1.8), poly([A, B, C], ACC, 2, ACCS),
      ...[A, Qq, R, S, B, C].map(q => dot(q, DIM, 3)),
      txt(add(A, [-8, 12]), "A", DIM, 13, "end"), txt(add(Qq, [8, 12]), "Q", DIM, 13, "start"), txt(add(R, [8, -4]), "R", DIM, 13, "start"), txt(add(S, [-8, -4]), "S", DIM, 13, "end"),
      txt(add(B, [9, 4]), "B", ACC, 13, "start"), txt(add(C, [0, -9]), "C", ACC, 13),
      txt(add(mid(A, B), [8, 12]), "40", ACC, 12, "start"), txt(add(mid(A, C), [-10, 0]), "31", ACC, 12, "end"),
      cap(430, 270, "Triangle ABC with AB = 40, AC = 31 and sin A = 1/5, inside rectangle AQRS with B on QR and C on RS (one possible position)." + MM(ok))
    ]);
  })();

  // 2020 AIME I #1: AB = AC and AE = ED = DB = BC, drawn in the triangle those equalities force.
  PROB["2020-aime-i-1"] = (() => {
    const x = Math.PI / 7, L = 1 / (2 * Math.sin(x / 2));
    const Am = [0, 0], Bm = [-L * Math.sin(x / 2), -L * Math.cos(x / 2)], Cm = [L * Math.sin(x / 2), -L * Math.cos(x / 2)];
    const Em = lerp(Am, Bm, 1 / L), Dm = lerp(Am, Cm, 2 * Math.cos(x) / L);
    const ok = [dist(Am, Em), dist(Em, Dm), dist(Dm, Bm), dist(Bm, Cm)].every(d => Math.abs(d - 1) < 1e-9) && Math.abs(dist(Am, Bm) - dist(Am, Cm)) < 1e-12;
    const Q = fitQ([Am, Bm, Cm], 26, 430, 290);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em);
    return wrap(430, 290, [
      poly([A, B, C], DIM, 2), seg(E, D, GLD, 1.8), seg(D, B, GLD, 1.8),
      ticksOn(A, E, 1, ACC), ticksOn(E, D, 1, ACC), ticksOn(D, B, 1, ACC), ticksOn(B, C, 1, ACC),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [0, -10]), "A"), txt(add(B, [-10, 6]), "B", DIM, 13, "end"), txt(add(C, [10, 6]), "C", DIM, 13, "start"),
      txt(add(D, [10, 0]), "D", DIM, 13, "start"), txt(add(E, [-10, 0]), "E", DIM, 13, "end"),
      cap(430, 290, "AB = AC, and the four ticked segments AE, ED, DB, BC are equal." + MM(ok))
    ]);
  })();

  // 2022 AIME II #11: AB = 2, AD = 7, CD = 3, the bisectors at A and D meeting at the midpoint M of BC.
  PROB["2022-aime-ii-11"] = (() => {
    const xM = 3, Mm = [xM, Math.sqrt(14 - xM * xM)], al = Math.atan2(Mm[1], Mm[0]), de = Math.atan2(Mm[1], 7 - Mm[0]);
    const Am = [0, 0], Dm = [7, 0], Bm = [2 * Math.cos(2 * al), 2 * Math.sin(2 * al)], Cm = [7 - 3 * Math.cos(2 * de), 3 * Math.sin(2 * de)];
    const ok = dist(mid(Bm, Cm), Mm) < 1e-9 && Math.abs(dist(Am, Bm) - 2) < 1e-12 && Math.abs(dist(Dm, Cm) - 3) < 1e-12 && 2 * al < Math.PI / 2 && 2 * de < Math.PI / 2;
    const Q = fitQ([Am, Bm, Cm, Dm], 30, 430, 270);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), M = Q(Mm);
    return wrap(430, 270, [
      poly([A, B, C, D], DIM, 2), seg(A, M, GLD, 1.8), seg(D, M, GLD, 1.8),
      angleArc(A, D, M, 30, ACC), angleArc(A, M, B, 36, ACC), angleArc(D, M, A, 30, GRN, true), angleArc(D, C, M, 36, GRN, true),
      ticksOn(B, M, 1, DIM), ticksOn(M, C, 1, DIM),
      ...[A, B, C, D, M].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-10, 6]), "A", DIM, 13, "end"), txt(add(D, [10, 6]), "D", DIM, 13, "start"), txt(add(B, [-8, -8]), "B", DIM, 13, "end"),
      txt(add(C, [8, -8]), "C", DIM, 13, "start"), txt(add(M, [0, -12]), "M"),
      txt(add(mid(A, B), [-10, 0]), "2", ACC, 12, "end"), txt(add(mid(C, D), [10, 0]), "3", ACC, 12, "start"), txt(add(mid(A, D), [0, 18]), "7", ACC, 12),
      cap(430, 270, "AB = 2, AD = 7, CD = 3; the bisectors of the acute angles at A and D meet at the midpoint M of BC." + MM(ok))
    ]);
  })();

  // 2025 AMC 10A #6: the three middle 20° wedges of an equilateral triangle overlap in a hexagon.
  PROB["2025-amc-10a-6"] = (() => {
    const s3 = Math.sqrt(3), V = [[0, 0], [1, 0], [0.5, s3 / 2]], G = [0.5, s3 / 6];
    const deg = Math.PI / 180, base = [0, 120, 240];
    const rays = [];
    V.forEach((P, i) => [20, 40].forEach(a => { const t = (base[i] + a) * deg; rays.push([P, add(P, [Math.cos(t), Math.sin(t)])]); }));
    const side = (r, X) => (r[1][0] - r[0][0]) * (X[1] - r[0][1]) - (r[1][1] - r[0][1]) * (X[0] - r[0][0]);
    let H = [];
    rays.forEach((r, i) => rays.forEach((q, j) => { if (j <= i) return; const X = lineInt(r[0], r[1], q[0], q[1]);
      if (X && rays.every(z => side(z, X) * side(z, G) >= -1e-9) && !H.some(Y => dist(X, Y) < 1e-9)) H.push(X); }));
    H.sort((p, q) => Math.atan2(p[1] - G[1], p[0] - G[0]) - Math.atan2(q[1] - G[1], q[0] - G[0]));
    const angs = H.map((X, i) => angAt(X, H[(i + 5) % 6], H[(i + 1) % 6]) / deg);
    const ok = H.length === 6 && angs.every(a => Math.abs(a - 100) < 1e-6 || Math.abs(a - 140) < 1e-6);
    const ends = rays.map((r, k) => { const i = Math.floor(k / 2), o = [V[(i + 1) % 3], V[(i + 2) % 3]]; return lineInt(r[0], r[1], o[0], o[1]); });
    const Q = fitQ(V, 30, 430, 290);
    const P = V.map(Q);
    return wrap(430, 290, [
      poly(H.map(Q), ACC, 1.8, ACCS), poly(P, DIM, 2),
      ...rays.map((r, k) => seg(Q(r[0]), Q(ends[k]), GLD, 1.3)),
      ...P.map(q => dot(q, DIM, 3.2)),
      txt(add(P[0], [-10, 6]), "A", DIM, 13, "end"), txt(add(P[1], [10, 6]), "B", DIM, 13, "start"), txt(add(P[2], [0, -10]), "C"),
      cap(430, 290, "Each 60° angle cut into three 20° angles; the shaded hexagon is where the three middle wedges overlap." + MM(ok))
    ]);
  })();

  // 2025 AMC 10B #5: AB = 10, AC = 18, angle B = 130°, with the circumcircle and its center O.
  PROB["2025-amc-10b-5"] = (() => {
    const B0 = 130 * Math.PI / 180, sC = 10 * Math.sin(B0) / 18, Cang = Math.asin(sC), Aang = Math.PI - B0 - Cang;
    const a = 18 * Math.sin(Aang) / Math.sin(B0);
    const Bm = [0, 0], Cm = [a, 0], Am = [10 * Math.cos(B0), 10 * Math.sin(B0)];
    const [Om, R] = circ3(Am, Bm, Cm);
    const ok = Math.abs(dist(Am, Cm) - 18) < 1e-9 && Math.abs(angAt(Bm, Am, Cm) - B0) < 1e-9;
    const Q = fitQ([[Om[0] - R, Om[1] - R], [Om[0] + R, Om[1] + R]], 18, 430, 290), k = Q.k;
    const A = Q(Am), B = Q(Bm), C = Q(Cm), O = Q(Om);
    return wrap(430, 290, [
      circ(O, R * k, FNT, 1.4), poly([A, B, C], DIM, 2), seg(A, O, GLD, 1.6, "5 4"), seg(C, O, GLD, 1.6, "5 4"),
      angleArc(B, C, A, 16, ACC), txt(add(B, [8, -14]), "130°", ACC, 12, "start"),
      ...[A, B, C].map(q => dot(q, DIM, 3.2)), dot(O, GLD, 3.4),
      gapLabel(A, [B, C, O], "A"), gapLabel(B, [A, C], "B"), gapLabel(C, [A, B, O], "C"), txt(add(O, [10, 4]), "O", GLD, 13, "start"),
      txt(add(mid(A, B), [-27, -6]), "10", ACC, 12, "end"), txt(add(mid(A, C), [0, -8]), "18", ACC, 12),
      cap(430, 290, "AB = 10, AC = 18, angle B = 130°; O is the center of the circle through A, B, C." + MM(ok))
    ]);
  })();

  // 2025 AMC 10B #7: Frances 15 m south of the locked gate; the box is x east of it, with unlocked gates 9 m east of the box and 8 m west of the locked gate.
  PROB["2025-amc-10b-7"] = (() => {
    const x = 25 / 7, Fm = [0, -15], Gm = [0, 0], Xm = [x, 0], Em = [x + 9, 0], Wm = [-8, 0];
    const ok = Math.abs(dist(Fm, Em) + 9 - (dist(Fm, Wm) + 8 + x)) < 1e-9;
    const Q = fitQ([[-10, -15], [x + 11, 2]], 26, 430, 260);
    const F = Q(Fm), G = Q(Gm), X = Q(Xm), E = Q(Em), W = Q(Wm), L = Q([-10, 0]), Rr = Q([x + 11, 0]);
    return wrap(430, 260, [
      seg(L, Rr, DIM, 2.4), seg(F, G, FNT, 1.2, "3 3"),
      seg(F, E, GLD, 1.6, "6 4"), seg(E, X, GLD, 1.6, "6 4"), seg(F, W, ACC, 1.6, "6 4"), seg(W, X, ACC, 1.6, "6 4"),
      dot(F, DIM, 3.4), dot(G, DIM, 3.2), dot(E, GRN, 3.4), dot(W, GRN, 3.4), dot(X, ORG, 4),
      txt(add(F, [0, 16]), "Frances"), txt(add(G, [-21, 17]), "locked", DIM, 11), txt(add(E, [0, -10]), "unlocked", GRN, 11), txt(add(W, [0, -10]), "unlocked", GRN, 11),
      txt(add(X, [0, -10]), "box", ORG, 12), txt(add(mid(F, G), [-6, 0]), "15", DIM, 12, "end"),
      txt(add(mid(G, X), [0, -8]), "x", DIM, 12), txt(add(mid(X, E), [0, -8]), "9", DIM, 12), txt(add(mid(W, G), [0, -8]), "8", DIM, 12),
      cap(430, 260, "The fence runs east-west; the two dashed routes go through the two unlocked gates to the box." + MM(ok))
    ]);
  })();

  // 2025 AMC 10B #13: a 30-60-90 triangle with the altitude CH to the hypotenuse and the median AM to the short side BC.
  PROB["2025-amc-10b-13"] = (() => {
    const s3 = Math.sqrt(3), Cm = [0, 0], Bm = [0, 1], Am = [s3, 0], Hm = foot(Cm, Am, Bm), Mm = mid(Bm, Cm), Pm = lineInt(Cm, Hm, Am, Mm);
    const ok = Math.abs(dist(Am, Bm) - 2) < 1e-12 && Math.abs(dist(Cm, Pm) / dist(Cm, Hm) - 4 / 7) < 1e-9;
    const Q = fitQ([Am, Bm, Cm], 34, 430, 260);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), H = Q(Hm), M = Q(Mm), P = Q(Pm);
    return wrap(430, 260, [
      poly([A, B, C], DIM, 2), seg(C, H, ACC, 1.8), seg(A, M, GLD, 1.8), rightAngle(C, A, B, 10, DIM), rightAngle(H, C, B, 8, ACC),
      ticksOn(B, M, 1, GLD), ticksOn(M, C, 1, GLD), angleArc(A, B, C, 30, DIM), txt(add(A, [-40, -6]), "30°", DIM, 12, "end"),
      ...[A, B, C, H, M].map(q => dot(q, DIM, 3.2)), dot(P, ORG, 3.6),
      txt(add(A, [10, 6]), "A", DIM, 13, "start"), txt(add(B, [-8, -6]), "B", DIM, 13, "end"), txt(add(C, [-8, 14]), "C", DIM, 13, "end"),
      txt(add(H, [8, -8]), "H", ACC, 13, "start"), txt(add(M, [-10, 4]), "M", GLD, 13, "end"),
      cap(430, 260, "Right angle at C, angle A = 30°: the altitude CH to the hypotenuse and the median AM to the short side BC cross at the orange point." + MM(ok))
    ]);
  })();
  PROB["2022-amc-10a-23"] = PROB["2022-amc-12a-20"] = (() => {
    const a = 2.268809785916864, b = 0.7562699286389547, Pm = [-1.6528490062398784, -0.787776819854278];
    const Am = [-a, 0], Bm = [-b, 1], Cm = [b, 1], Dm = [a, 0];
    const ok = [Am, Bm, Cm, Dm].every((q, i) => Math.abs(dist(Pm, q) - (i + 1)) < 1e-9);
    const Q = fitQ([Am, Bm, Cm, Dm, Pm], 34, 430, 250);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), P = Q(Pm);
    const len = (X, s, o) => txt(add(mid(P, X), o), s, ACC, 13);
    return wrap(430, 250, [
      poly([A, B, C, D], DIM, 2), ...[A, B, C, D].map(X => seg(P, X, ACC, 1.5)),
      len(A, "1", [-10, 6]), len(B, "2", [-10, -2]), len(C, "3", [-4, -10]), len(D, "4", [6, 16]),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)), dot(P, ORG, 3.6),
      txt(add(A, [-4, -10]), "A", DIM, 13, "end"), txt(add(B, [-6, -8]), "B", DIM, 13, "end"), txt(add(C, [6, -8]), "C", DIM, 13, "start"),
      txt(add(D, [8, 4]), "D", DIM, 13, "start"), txt(add(P, [-8, 12]), "P", ORG, 13, "end"),
      cap(430, 250, "Isosceles trapezoid with AD ∥ BC and AB = CD; the orange point P is 1, 2, 3, 4 from A, B, C, D." + MM(ok))
    ]);
  })();
  PROB["2022-amc-10b-20"] = (() => {
    const t = 46 * Math.PI / 180, Dm = [0, 0], Cm = [1, 0], Am = [Math.cos(t), Math.sin(t)], Bm = add(Am, Cm), Em = mid(Cm, Dm), Fm = foot(Am, Bm, Em);
    const ok = Math.abs(angAt(Fm, Bm, Cm) - 113 * Math.PI / 180) < 1e-9 && Math.abs(dist(Dm, Fm) - 1) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm], 34, 430, 240);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em), F = Q(Fm);
    return wrap(430, 240, [
      poly([A, B, C, D], DIM, 2), seg(B, E, ACC, 1.6), seg(A, F, GLD, 1.6), seg(F, C, ORG, 1.4), rightAngle(F, A, B, 8, GLD),
      angleArc(D, A, C, 26, DIM), txt(add(D, [30, -8]), "46°", DIM, 12, "start"), ticksOn(C, E, 1, DIM), ticksOn(E, D, 1, DIM),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)), dot(F, ORG, 3.6),
      txt(add(A, [-8, -8]), "A", DIM, 13, "end"), txt(add(B, [8, -8]), "B", DIM, 13, "start"), txt(add(C, [8, 14]), "C", DIM, 13, "start"),
      txt(add(D, [-8, 14]), "D", DIM, 13, "end"), txt(add(E, [0, 18]), "E", DIM, 13), txt(add(F, [-10, 4]), "F", ORG, 13, "end"),
      cap(430, 240, "Rhombus ABCD with angle ADC = 46°, E the midpoint of CD, and AF perpendicular to BE; the asked angle is BFC." + MM(ok))
    ]);
  })();
  PROB["2021-fall-amc-10a-15"] = (() => {
    const r = 5 * Math.SQRT2, AO = Math.sqrt(104), c = r / AO, sn = Math.sqrt(1 - c * c);
    const Om = [0, 0], Am = [0, AO], Bm = [-r * sn, r * c], Cm = [r * sn, r * c];
    const ok = Math.abs(dist(Am, Bm) - 3 * Math.sqrt(6)) < 1e-9 && Math.abs((Bm[0] - Om[0]) * (Am[0] - Bm[0]) + (Bm[1] - Om[1]) * (Am[1] - Bm[1])) < 1e-9;
    const Q = fitQ([Am, [-r, -r], [r, r]], 24, 430, 300);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), O = Q(Om);
    return wrap(430, 300, [
      circ(O, r * Q.k, ACC, 1.8), poly([A, B, C], DIM, 2), seg(O, B, FNT, 1.4, "4 3"), seg(O, C, FNT, 1.4, "4 3"),
      rightAngle(B, A, O, 8, DIM), rightAngle(C, A, O, 8, DIM),
      ...[A, B, C].map(q => dot(q, DIM, 3.2)), dot(O, ACC, 3.2),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, -2]), "B", DIM, 13, "end"), txt(add(C, [10, -2]), "C", DIM, 13, "start"),
      txt(add(O, [0, 18]), "O", ACC, 13), txt(add(mid(A, B), [-10, -2]), "3√6", DIM, 12, "end"), txt(add(mid(O, C), [14, 10]), "5√2", ACC, 12, "start"),
      cap(430, 300, "AB = AC = 3√6, and the blue circle of radius 5√2 touches line AB at B and line AC at C." + MM(ok))
    ]);
  })();

  PROB["2021-fall-amc-10a-17"] = (() => {
    const sd = 14, P2 = [0, 1, 2, 3, 4, 5].map(i => [sd * Math.cos(Math.PI * (240 + 60 * i) / 180), sd * Math.sin(Math.PI * (240 + 60 * i) / 180)]);
    // heights are 13 + L(P) for the linear L with L(A) = -1 and L(C) = -3
    const [a, b] = P2[0], [c, d] = P2[2], det = a * d - b * c, l1 = (-1 * d + 3 * b) / det, l2 = (-3 * a + 1 * c) / det;
    const H = P2.map(q => 13 + l1 * q[0] + l2 * q[1]);
    const ok = Math.abs(H[0] - 12) < 1e-9 && Math.abs(H[1] - 9) < 1e-9 && Math.abs(H[2] - 10) < 1e-9 && Math.abs(H[4] - 17) < 1e-9;
    const { Pj } = projector([190, 236], 6.5, [1, 0], [0.5, -0.5]);
    const G = P2.map(q => Pj([q[0], q[1], 0])), T = P2.map((q, i) => Pj([q[0], q[1], H[i]])), O = Pj([0, 0, 0]);
    const out = (g, m) => { const v = sub(g, O), n = Math.hypot(...v); return add(g, [m * v[0] / n, m * v[1] / n + 4]); };
    const N = ["A", "B", "C", "D", "E", "F"];
    const hl = (i, s, dx, f, c = DIM) => txt(add(add(G[i], mul(sub(T[i], G[i]), f)), [dx, 4]), s, c, 12.5, dx < 0 ? "end" : "start");
    return wrap(430, 300, [
      poly(G, FNT, 1.6), poly(T, ACC, 1.8, ACCS), ...G.map((g, i) => seg(g, T[i], DIM, 2)),
      ...G.map(g => dot(g, DIM, 3)), ...G.map((g, i) => txt(out(g, 14), N[i], DIM, 13)),
      hl(0, "12", -7, 0.8), hl(1, "9", 6, 0.5), hl(2, "10", 6, 0.3), hl(4, "?", -7, 0.6, ORG),
      cap(430, 300, "Vertical pillars at the vertices of the regular hexagon ABCDEF on the ground, holding up the tilted flat panel (blue); the pillar at E is the one asked for." + MM(ok))
    ]);
  })();

  PROB["2021-fall-amc-10a-19"] = (() => {
    const s = 5 + Math.PI / 4, k = 17, y0 = 40, sq = (x0, y) => [[x0, y], [x0 + s * k, y], [x0 + s * k, y + s * k], [x0, y + s * k]];
    const L = 30 + 2 * k, R = 240 + 2 * k, Ly = y0 + 2 * k;
    const ok = Math.abs((8 * s + 4 * Math.PI) - 2 * (8 * s - 20 + Math.PI)) < 1e-9;
    const arc = (c, a0) => Array.from({ length: 13 }, (_, i) => add(c, [k * Math.cos(a0 + i * Math.PI / 24), k * Math.sin(a0 + i * Math.PI / 24)]));
    const S = s * k, outer = [...arc([R + S, Ly + S], 0), ...arc([R, Ly + S], Math.PI / 2), ...arc([R, Ly], Math.PI), ...arc([R + S, Ly], 3 * Math.PI / 2)];
    return wrap(430, 240, [
      poly(sq(L, Ly), DIM, 2), poly([[L + k, Ly + k], [L + S - k, Ly + k], [L + S - k, Ly + S - k], [L + k, Ly + S - k]], FNT, 1.3, "none", "4 3"), circ([L + k, Ly + S / 2], k, ACC, 1.8, ACCS),
      poly(sq(R, Ly), DIM, 2), poly(outer, FNT, 1.3, "none", "4 3"), circ([R + S + k, Ly + S / 2], k, ACC, 1.8, ACCS),
      txt([L + S / 2, Ly + S + 36], "inside", DIM, 12), txt([R + S / 2, Ly + S + 36], "outside", DIM, 12), txt([L + S / 2, Ly - 8], "s", DIM, 12),
      cap(430, 240, "A disk of radius 1 rolls around the inside of the square (left) and around the outside (right); the dashed paths are its center's." + MM(ok))
    ]);
  })();

  PROB["2021-fall-amc-10a-22"] = (() => {
    const r = (90 - 40 * Math.sqrt(3)) / 11, d = 2 * r / Math.sqrt(3);
    const ok = Math.abs((60 - 12 * d - 5 * r) / 13 - r) < 1e-9 && Math.abs(d * Math.sqrt(3) - 2 * r) < 1e-9;
    const k = 15, B = [30, 220], X = q => [B[0] + 75 + k * q[0], B[1] - k * q[1]];
    const Vt = X([0, 12]), Bl = X([-5, 0]), Br = X([5, 0]), Ce = X([d, r]);
    const T = [310, 140], cen = [90, 210, 330].map(a => add(T, [k * d * Math.cos(a * Math.PI / 180), -k * d * Math.sin(a * Math.PI / 180)]));
    return wrap(430, 266, [
      poly([Vt, Bl, Br], DIM, 2), seg(Vt, X([0, 0]), FNT, 1.2, "4 3"), circ(Ce, r * k, ACC, 1.8, ACCS), dot(Ce, ACC, 2.6),
      txt(add(mid(X([0, 0]), Br), [0, 16]), "5", DIM, 12), txt(add(mid(Vt, X([0, 0])), [-6, 0]), "12", DIM, 12, "end"),
      circ(T, 5 * k, DIM, 2), ...cen.map(c => circ(c, r * k, ACC, 1.8, ACCS)), dot(T, FNT, 2.4),
      txt([B[0] + 75, 256], "slice through the axis", DIM, 11.5), txt([T[0], 256], "seen from above", DIM, 11.5),
      cap(430, 266, "The cone of radius 5 and height 12 sliced through its axis and one sphere's center (left), and the three equal spheres seen from above (right)." + MM(ok))
    ]);
  })();
  PROB["2021-spring-amc-10a-17"] = PROB["2021-spring-amc-12a-17"] = (() => {
    // D at the origin with DB along the x-axis, then turned so that CD lies along the bottom
    const a = Math.sqrt(3040), raw = { D: [0, 0], B: [66, 0], A: [0, a], C: [33, -a / 2] }, t = -Math.atan2(-a / 2, 33);
    const rot = q => [Math.cos(t) * q[0] - Math.sin(t) * q[1], Math.sin(t) * q[0] + Math.cos(t) * q[1]];
    const Am = rot(raw.A), Bm = rot(raw.B), Cm = rot(raw.C), Dm = rot(raw.D), Om = lineInt(Am, Cm, Bm, Dm), Pm = mid(Bm, Dm);
    const ok = Math.abs(dist(Bm, Cm) - 43) < 1e-9 && Math.abs(dist(Cm, Dm) - 43) < 1e-9 && Math.abs(dist(Om, Pm) - 11) < 1e-9 && Math.abs(Am[1] - Bm[1]) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm], 34, 430, 250);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), O = Q(Om), P = Q(Pm);
    return wrap(430, 250, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.5), seg(B, D, FNT, 1.5), rightAngle(D, A, B, 9, DIM), seg(O, P, ACC, 2.4),
      ticksOn(B, P, 1, DIM), ticksOn(P, D, 1, DIM),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)), dot(O, ACC, 3.2), dot(P, ACC, 3.2),
      txt(add(A, [-8, -8]), "A", DIM, 13, "end"), txt(add(B, [8, -8]), "B", DIM, 13, "start"), txt(add(C, [8, 14]), "C", DIM, 13, "start"),
      txt(add(D, [-8, 14]), "D", DIM, 13, "end"), txt(add(O, [-4, 18]), "O", ACC, 13), txt(add(P, [6, -8]), "P", ACC, 13, "start"),
      txt(add(mid(C, D), [0, 18]), "43", DIM, 12), txt(add(mid(B, C), [12, 4]), "43", DIM, 12, "start"),
      cap(430, 250, "Trapezoid ABCD with AB ∥ CD, BC = CD = 43 and AD ⊥ BD; O is where the diagonals cross and P is the midpoint of BD, with OP = 11 (blue)." + MM(ok))
    ]);
  })();

  PROB["2021-spring-amc-10a-21"] = (() => {
    const d = 36 - 16 * Math.sqrt(3), e = (32 * Math.sqrt(3) - 36) / 3, sd = [e + d, e, e + d, e, e + d, e];
    const V = [[0, 0]];
    sd.slice(0, 5).forEach((L, i) => { const g = Math.PI * i / 3; V.push(add(V[i], [L * Math.cos(g), L * Math.sin(g)])); });
    const [Am, Bm, Cm, Dm, Em, Fm] = V, ln = (P1, P2, P3, P4, P5, P6) => [lineInt(P1, P2, P3, P4), lineInt(P3, P4, P5, P6), lineInt(P5, P6, P1, P2)];
    const T1 = ln(Am, Bm, Cm, Dm, Em, Fm), T2 = ln(Bm, Cm, Dm, Em, Fm, Am);
    const area = T => Math.abs((T[1][0] - T[0][0]) * (T[2][1] - T[0][1]) - (T[2][0] - T[0][0]) * (T[1][1] - T[0][1])) / 2;
    const ok = Math.abs(area(T1) - 192 * Math.sqrt(3)) < 1e-6 && Math.abs(area(T2) - 324 * Math.sqrt(3)) < 1e-6 && Math.abs(dist(Fm, Am) - sd[5]) < 1e-9;
    const Q = fitQ([...T1, ...T2], 30, 430, 300);
    const H = V.map(Q), N = ["A", "B", "C", "D", "E", "F"], c = Q(mid(Am, Dm));
    return wrap(430, 300, [
      poly(T1.map(Q), ACC, 1.5, "none", "5 4"), poly(T2.map(Q), GLD, 1.5, "none", "5 4"), poly(H, DIM, 2.2),
      ...H.map(q => dot(q, DIM, 3)), ...H.map((q, i) => { const v = sub(q, c), n = Math.hypot(...v); return txt(add(q, [-14 * v[0] / n, -14 * v[1] / n + 4]), N[i], DIM, 13); }),
      cap(430, 300, "The equiangular hexagon ABCDEF; lines AB, CD, EF make the blue triangle (area 192√3) and lines BC, DE, FA the gold one (area 324√3)." + MM(ok))
    ]);
  })();
  PROB["2021-spring-amc-10b-14"] = PROB["2021-spring-amc-12b-8"] = (() => {
    const dd = 6, r = Math.sqrt(19 * 19 + dd * dd / 4), ys = [dd / 2, -dd / 2, -3 * dd / 2];
    const half = ys.map(y => Math.sqrt(r * r - y * y));
    const ok = Math.abs(2 * half[0] - 38) < 1e-9 && Math.abs(2 * half[1] - 38) < 1e-9 && Math.abs(2 * half[2] - 34) < 1e-9;
    const Q = fitQ([[-r, -r], [r, r]], 22, 430, 280), O = Q([0, 0]);
    const ch = ys.map((y, i) => [Q([-half[i], y]), Q([half[i], y])]);
    return wrap(430, 280, [
      circ(O, r * Q.k, DIM, 2), ...ch.map(([P, R]) => seg(P, R, ACC, 2)), ...ch.flatMap(([P, R]) => [dot(P, ACC, 3), dot(R, ACC, 3)]),
      ...ch.map(([P, R], i) => txt(add(mid(P, R), [0, -6]), ["38", "38", "34"][i], ACC, 12.5)),
      cap(430, 280, "Three equally spaced parallel lines cut chords of lengths 38, 38 and 34 from the circle." + MM(ok))
    ]);
  })();
  PROB["2020-amc-10a-20"] = PROB["2020-amc-12a-18"] = (() => {
    const Am = [0, 0], Cm = [20, 0], Dm = [20, 30], Em = [5, 0], Bm = [2, -6];
    const ok = Math.abs((Bm[0] - Am[0]) * (Bm[0] - Cm[0]) + (Bm[1] - Am[1]) * (Bm[1] - Cm[1])) < 1e-9 && Math.abs(lineInt(Bm, Dm, Am, Cm)[0] - 5) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm], 30, 430, 300);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em);
    return wrap(430, 300, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.5), seg(B, D, FNT, 1.5), rightAngle(B, A, C, 8, DIM), rightAngle(C, A, D, 9, DIM),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)), dot(E, ACC, 3.2),
      txt(add(A, [-8, 4]), "A", DIM, 13, "end"), txt(add(B, [-4, 16]), "B", DIM, 13), txt(add(C, [10, 10]), "C", DIM, 13, "start"),
      txt(add(D, [8, 0]), "D", DIM, 13, "start"), txt(add(E, [2, -9]), "E", ACC, 13),
      txt(add(mid(A, E), [0, -6]), "5", ACC, 12), txt(add(mid(C, D), [10, 4]), "30", DIM, 12, "start"),
      cap(430, 300, "Quadrilateral ABCD with right angles at B and C, AC = 20 and CD = 30; the diagonals cross at E with AE = 5." + MM(ok))
    ]);
  })();
  PROB["2019-amc-10b-16"] = (() => {
    const Cm = [0, 0], Am = [0, 4], Bm = [8, 0], Dm = [3.2, 2.4], Em = [5, 0];
    const ok = Math.abs(dist(Cm, Dm) - 4) < 1e-9 && Math.abs(dist(Dm, Em) - 3) < 1e-9 && Math.abs(dist(Em, Bm) - 3) < 1e-9 && Math.abs((Dm[0] - Am[0]) * (Bm[1] - Am[1]) - (Dm[1] - Am[1]) * (Bm[0] - Am[0])) < 1e-9;
    const Q = fitQ([Am, Bm, Cm], 34, 430, 250);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em);
    return wrap(430, 250, [
      poly([A, B, C], DIM, 2), seg(C, D, ACC, 1.8), seg(D, E, GLD, 1.8), rightAngle(C, A, B, 9, DIM),
      ticksOn(A, C, 1, ACC), ticksOn(C, D, 1, ACC), ticksOn(D, E, 2, GLD), ticksOn(E, B, 2, GLD),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-8, 4]), "A", DIM, 13, "end"), txt(add(B, [8, 6]), "B", DIM, 13, "start"), txt(add(C, [-8, 14]), "C", DIM, 13, "end"),
      txt(add(D, [6, -8]), "D", DIM, 13, "start"), txt(add(E, [0, 18]), "E", DIM, 13),
      cap(430, 250, "Right angle at C, with AC = CD (blue ticks), DE = EB (gold ticks) and AC : DE = 4 : 3." + MM(ok))
    ]);
  })();
  PROB["2018-amc-10b-24"] = PROB["2018-amc-12b-20"] = (() => {
    const Vm = [0, 1, 2, 3, 4, 5].map(k => [Math.cos(Math.PI * k / 3), Math.sin(Math.PI * k / 3)]);
    const Xm = mid(Vm[0], Vm[1]), Ym = mid(Vm[2], Vm[3]), Zm = mid(Vm[4], Vm[5]);
    const ok = Math.abs(dist(Xm, Ym) - 1.5) < 1e-9 && Math.abs(dist(Vm[0], Vm[2]) - Math.sqrt(3)) < 1e-9;
    const Q = fitQ(Vm, 34, 430, 280);
    const V = Vm.map(Q), X = Q(Xm), Y = Q(Ym), Z = Q(Zm), c = Q([0, 0]), N = ["A", "B", "C", "D", "E", "F"];
    return wrap(430, 280, [
      poly(V, DIM, 2), poly([V[0], V[2], V[4]], ACC, 1.8, ACCS), poly([X, Y, Z], GLD, 1.8, GLDS),
      ...V.map(q => dot(q, DIM, 3)), ...[X, Y, Z].map(q => dot(q, GLD, 3)),
      ...V.map((q, i) => { const v = sub(q, c), n = Math.hypot(...v); return txt(add(q, [14 * v[0] / n, 14 * v[1] / n + 4]), N[i], DIM, 13); }),
      ...[[X, "X"], [Y, "Y"], [Z, "Z"]].map(([q, t]) => { const v = sub(q, c), n = Math.hypot(...v); return txt(add(q, [14 * v[0] / n, 14 * v[1] / n + 4]), t, GLD, 13); }),
      cap(430, 280, "Regular hexagon ABCDEF with side 1: triangle ACE (blue) and triangle XYZ on the midpoints of AB, CD, EF (gold); their overlap is the hexagon asked about." + MM(ok))
    ]);
  })();
  PROB["2017-amc-10a-21"] = PROB["2017-amc-12a-19"] = (() => {
    const x = 12 / 7, y = 60 / 37, k = 40;
    const ok = Math.abs(x / 4 + x / 3 - 1) < 1e-9 && Math.abs(y / 5 - (12 / 5 - y) / (12 / 5)) < 1e-9;
    // left: legs along the axes, square at the right angle
    const L = q => [24 + k * q[0], 200 - k * q[1]];
    const lt = [[0, 0], [4, 0], [0, 3]].map(L), ls = [[0, 0], [x, 0], [x, x], [0, x]].map(L);
    // right: hypotenuse along the bottom, apex at height 12/5 above the point 16/5 from the left end
    const R = q => [222 + k * q[0], 200 - k * q[1]], h = 12 / 5, u = 5 * (h - y) / h;
    const rt = [[0, 0], [5, 0], [16 / 5, h]].map(R), x0 = 16 / 5 - (16 / 5) * (h - y) / h;
    const rs = [[x0, 0], [x0 + y, 0], [x0 + y, y], [x0, y]].map(R);
    return wrap(430, 240, [
      poly(lt, DIM, 2), poly(ls, ACC, 1.8, ACCS), poly(rt, DIM, 2), poly(rs, GLD, 1.8, GLDS),
      txt(add(mid(lt[0], lt[1]), [0, 18]), "4", DIM, 12), txt(add(mid(lt[0], lt[2]), [-10, 4]), "3", DIM, 12, "end"), txt(add(mid(ls[1], ls[2]), [10, 4]), "x", ACC, 13, "start"),
      txt(add(mid(rt[0], rt[1]), [0, 18]), "5", DIM, 12), txt(add(mid(rs[1], rs[2]), [10, 4]), "y", GLD, 13, "start"),
      cap(430, 240, "Two 3-4-5 triangles: a square of side x at the right angle (left), and a square of side y standing on the hypotenuse (right)." + MM(ok && Math.abs(u - (5 - 5 * y / h)) < 1e-9))
    ]);
  })();

  PROB["2017-amc-10a-22"] = (() => {
    const s = 1, r = s / Math.sqrt(3), Bm = [0, 0], Cm = [s, 0], Am = [s / 2, s * Math.sqrt(3) / 2], Om = [s / 2, -r / 2];
    const ok = Math.abs(dist(Om, Bm) - r) < 1e-9 && Math.abs((Am[0] - Bm[0]) * (Om[0] - Bm[0]) + (Am[1] - Bm[1]) * (Om[1] - Bm[1])) < 1e-9;
    const Q = fitQ([Am, [s / 2 - r, Om[1] - r], [s / 2 + r, Om[1] + r]], 24, 430, 300);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), O = Q(Om);
    return wrap(430, 300, [
      circ(O, r * Q.k, ACC, 1.8), poly([A, B, C], DIM, 2), seg(O, B, FNT, 1.3, "4 3"), seg(O, C, FNT, 1.3, "4 3"),
      rightAngle(B, A, O, 8, DIM), rightAngle(C, A, O, 8, DIM), ...[A, B, C].map(q => dot(q, DIM, 3.2)), dot(O, ACC, 3),
      txt(add(A, [0, -10]), "A", DIM, 13), txt(add(B, [-10, 0]), "B", DIM, 13, "end"), txt(add(C, [10, 0]), "C", DIM, 13, "start"),
      cap(430, 300, "Equilateral triangle ABC with AB and AC tangent to the circle at B and C." + MM(ok))
    ]);
  })();
  PROB["2017-amc-10b-15"] = (() => {
    const Am = [0, 0], Bm = [3, 0], Cm = [3, 4], Dm = [0, 4], Em = foot(Bm, Am, Cm);
    const ok = Math.abs((Em[0] - Bm[0]) * 3 + (Em[1] - Bm[1]) * 4) < 1e-9 && Math.abs(Em[0] * 4 - Em[1] * 3) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm], 34, 430, 260);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em);
    return wrap(430, 260, [
      poly([A, D, E], "none", 0, ACCS), poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.5), seg(B, E, ACC, 1.8), seg(D, E, ACC, 1.4, "4 3"),
      rightAngle(E, B, C, 8, ACC), ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-8, 14]), "A", DIM, 13, "end"), txt(add(B, [8, 14]), "B", DIM, 13, "start"), txt(add(C, [8, -6]), "C", DIM, 13, "start"),
      txt(add(D, [-8, -6]), "D", DIM, 13, "end"), txt(add(E, [-10, -6]), "E", ACC, 13, "end"),
      txt(add(mid(A, B), [0, 18]), "3", DIM, 12), txt(add(mid(B, C), [12, 4]), "4", DIM, 12, "start"),
      cap(430, 260, "Rectangle ABCD with AB = 3 and BC = 4; E is the foot of the perpendicular from B to AC, and triangle ADE is shaded." + MM(ok))
    ]);
  })();

  PROB["2017-amc-10b-21"] = (() => {
    const Am = [0, 0], Bm = [6, 0], Cm = [0, 8], Dm = mid(Bm, Cm);
    const ok = Math.abs(dist(Bm, Cm) - 10) < 1e-9 && Math.abs(dist(Am, Dm) - 5) < 1e-9;
    const Q = fitQ([Am, Bm, Cm], 34, 430, 260);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm);
    return wrap(430, 260, [
      poly([A, B, C], DIM, 2), seg(A, D, ACC, 1.8), rightAngle(A, B, C, 9, DIM), ticksOn(B, D, 1, DIM), ticksOn(D, C, 1, DIM),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-8, 14]), "A", DIM, 13, "end"), txt(add(B, [8, 14]), "B", DIM, 13, "start"), txt(add(C, [-8, -4]), "C", DIM, 13, "end"),
      txt(add(D, [10, -4]), "D", ACC, 13, "start"), txt(add(mid(A, B), [0, 18]), "6", DIM, 12), txt(add(mid(A, C), [-10, 4]), "8", DIM, 12, "end"),
      cap(430, 260, "Triangle ABC with AB = 6, AC = 8, BC = 10, and D the midpoint of BC; AD splits it into triangles ADB and ADC." + MM(ok))
    ]);
  })();

  PROB["2017-amc-10b-22"] = PROB["2017-amc-12b-18"] = (() => {
    const Am = [-2, 0], Bm = [2, 0], Dm = [5, 0], Em = [5, 5], Om = [0, 0], t = 28 / 74, Cm = [-2 + 7 * t, 5 * t];
    const ok = Math.abs(dist(Om, Cm) - 2) < 1e-9 && Math.abs((Cm[0] - Am[0]) * (Cm[0] - Bm[0]) + Cm[1] * Cm[1]) < 1e-9;
    const Q = fitQ([[-2, -2], [5, 5]], 26, 430, 280);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em), O = Q(Om);
    return wrap(430, 280, [
      circ(O, 2 * Q.k, DIM, 2), seg(A, D, DIM, 2), seg(D, E, DIM, 2), seg(A, E, FNT, 1.5), poly([A, B, C], ACC, 1.8, ACCS),
      rightAngle(D, A, E, 9, DIM), ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-8, 14]), "A", DIM, 13, "end"), txt(add(B, [0, 18]), "B", DIM, 13), txt(add(C, [-6, -10]), "C", ACC, 13, "end"),
      txt(add(D, [8, 14]), "D", DIM, 13, "start"), txt(add(E, [8, 0]), "E", DIM, 13, "start"),
      txt(add(mid(B, D), [0, 18]), "3", DIM, 12), txt(add(mid(D, E), [10, 4]), "5", DIM, 12, "start"),
      cap(430, 280, "Diameter AB of a circle of radius 2 extended to D with BD = 3, ED = 5 perpendicular to AD, and C where AE meets the circle." + MM(ok))
    ]);
  })();
  PROB["2016-amc-10a-21"] = PROB["2016-amc-12a-15"] = (() => {
    const Pm = [0, 1], Qm = [2 * Math.SQRT2, 2], Rm = [2 * Math.SQRT2 + 2 * Math.sqrt(6), 3];
    const ok = Math.abs(dist(Pm, Qm) - 3) < 1e-9 && Math.abs(dist(Qm, Rm) - 5) < 1e-9;
    const Q = fitQ([[-1, 0], [Rm[0] + 3, 6]], 24, 430, 240);
    const P = Q(Pm), Qc = Q(Qm), R = Q(Rm), k = Q.k;
    return wrap(430, 240, [
      seg(Q([-1.6, 0]), Q([Rm[0] + 3.6, 0]), DIM, 2), circ(P, k, ACC, 1.8), circ(Qc, 2 * k, ACC, 1.8), circ(R, 3 * k, ACC, 1.8),
      poly([P, Qc, R], GLD, 1.6, GLDS), ...[P, Qc, R].map(q => dot(q, DIM, 3)),
      ...[[Pm, "P"], [Qm, "Q"], [Rm, "R"]].map(([m, t]) => txt(add(Q(m), [0, -8]), t, DIM, 13)),
      ...[[Pm, "P′"], [Qm, "Q′"], [Rm, "R′"]].map(([m, t]) => txt(add(Q([m[0], 0]), [0, 16]), t, DIM, 12)),
      txt(add(Q([Rm[0] + 3.4, 0]), [0, -6]), "l", DIM, 13),
      cap(430, 240, "Circles of radii 1, 2 and 3 tangent to line l at P′, Q′ and R′, the middle one tangent to the other two; triangle PQR is shaded." + MM(ok))
    ]);
  })();

  PROB["2016-amc-10a-24"] = PROB["2016-amc-12a-21"] = (() => {
    const Rr = 200 * Math.SQRT2, a = 2 * Math.asin(1 / (2 * Math.SQRT2)), ang = [0, a, 2 * a, 3 * a].map(t => t - 1.5 * a + Math.PI / 2);
    const Vm = ang.map(t => [Rr * Math.cos(t), Rr * Math.sin(t)]);
    const ok = [0, 1, 2].every(i => Math.abs(dist(Vm[i], Vm[i + 1]) - 200) < 1e-6);
    const Q = fitQ([[-Rr, -Rr], [Rr, Rr]], 22, 430, 300), V = Vm.map(Q), O = Q([0, 0]);
    return wrap(430, 300, [
      circ(O, Rr * Q.k, DIM, 2), poly(V, ACC, 2), ...V.map(q => dot(q, ACC, 3)),
      ...[0, 1, 2].map(i => txt(add(mid(V[i], V[i + 1]), [0, -8]), "200", DIM, 12)), txt(add(mid(V[3], V[0]), [0, 16]), "?", ORG, 13),
      cap(430, 300, "A quadrilateral inscribed in a circle of radius 200√2 with three sides of length 200; the fourth side is asked for." + MM(ok))
    ]);
  })();
  PROB["2016-amc-10b-23"] = (() => {
    const h = Math.sqrt(3) / 2, Hm = { A: [-0.5, -h], B: [0.5, -h], C: [1, 0], D: [0.5, h], E: [-0.5, h], F: [-1, 0] };
    const at = (P, R, y) => { const t = (y - P[1]) / (R[1] - P[1]); return [P[0] + t * (R[0] - P[0]), y]; };
    const y1 = -h / 3, y2 = h / 3, Wm = at(Hm.B, Hm.C, y1), Xm = at(Hm.C, Hm.D, y2), Ym = at(Hm.E, Hm.F, y2), Zm = at(Hm.F, Hm.A, y1);
    const ok = Math.abs(dist(Wm, Zm) - 5 / 3) < 1e-9 && Math.abs(dist(Xm, Ym) - 5 / 3) < 1e-9;
    const Q = fitQ(Object.values(Hm), 30, 430, 280), N = Object.keys(Hm), c = Q([0, 0]);
    const V = N.map(n => Q(Hm[n])), W = Q(Wm), X = Q(Xm), Y = Q(Ym), Z = Q(Zm);
    const lab = (q, t, col) => { const v = sub(q, c), n = Math.hypot(...v); return txt(add(q, [14 * v[0] / n, 14 * v[1] / n + 4]), t, col, 13); };
    return wrap(430, 280, [
      poly([W, V[2], X, Y, V[5], Z], "none", 0, ACCS), poly(V, DIM, 2), seg(Z, W, ACC, 1.8), seg(Y, X, ACC, 1.8),
      ...V.map(q => dot(q, DIM, 3)), ...[W, X, Y, Z].map(q => dot(q, ACC, 3)),
      ...V.map((q, i) => lab(q, N[i], DIM)), lab(W, "W", ACC), lab(X, "X", ACC), lab(Y, "Y", ACC), lab(Z, "Z", ACC),
      cap(430, 280, "Regular hexagon ABCDEF with lines AB, ZW, YX and ED parallel and equally spaced; hexagon WCXYFZ is shaded." + MM(ok))
    ]);
  })();
  PROB["2015-amc-10a-19"] = (() => {
    const Cm = [0, 0], Am = [5, 0], Bm = [0, 5], ray = t => { const k = 5 / (Math.cos(t) + Math.sin(t)); return [k * Math.cos(t), k * Math.sin(t)]; };
    const Dm = ray(Math.PI / 6), Em = ray(Math.PI / 3);
    const ok = Math.abs(Dm[0] + Dm[1] - 5) < 1e-9 && Math.abs(Em[0] + Em[1] - 5) < 1e-9;
    const Q = fitQ([Am, Bm, Cm], 34, 430, 260);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em);
    return wrap(430, 260, [
      poly([C, D, E], "none", 0, ACCS), poly([A, B, C], DIM, 2), seg(C, D, ACC, 1.8), seg(C, E, ACC, 1.8), rightAngle(C, A, B, 9, DIM),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [8, 14]), "A", DIM, 13, "start"), txt(add(B, [-8, -4]), "B", DIM, 13, "end"), txt(add(C, [-8, 14]), "C", DIM, 13, "end"),
      txt(add(D, [8, 0]), "D", ACC, 13, "start"), txt(add(E, [8, 0]), "E", ACC, 13, "start"),
      cap(430, 260, "Isosceles right triangle ABC with the right angle at C and area 12.5; the trisectors of angle C meet AB at D and E." + MM(ok))
    ]);
  })();
  PROB["2015-amc-10b-19"] = PROB["2015-amc-12b-19"] = (() => {
    const L = 6 * Math.SQRT2, Cm = [0, 0], Am = [L, 0], Bm = [0, L];
    // square ABXY outside (away from C), square ACWZ below AC
    const Xm = [L, L + L], Ym = [L + L, L], Wm = [0, -L], Zm = [L, -L], Mm = mid(Am, Bm);
    const ok = [Xm, Ym, Zm, Wm].every(q => Math.abs(dist(Mm, q) - Math.sqrt(180)) < 1e-9) && Math.abs(dist(Am, Bm) - 12) < 1e-9;
    const Q = fitQ([Wm, Zm, Xm, Ym, [Mm[0] - Math.sqrt(180), Mm[1]]], 18, 430, 320);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), X = Q(Xm), Y = Q(Ym), W = Q(Wm), Z = Q(Zm), M = Q(Mm);
    return wrap(430, 320, [
      circ(M, Math.sqrt(180) * Q.k, FNT, 1.4, "none", "5 4"), poly([A, B, X, Y], ACC, 1.8, ACCS), poly([A, C, W, Z], GLD, 1.8, GLDS), poly([A, B, C], DIM, 2),
      rightAngle(C, A, B, 8, DIM), ...[A, B, C, X, Y, W, Z].map(q => dot(q, DIM, 3)),
      txt(add(A, [10, 14]), "A", DIM, 13, "start"), txt(add(B, [-8, -4]), "B", DIM, 13, "end"), txt(add(C, [-8, 4]), "C", DIM, 13, "end"),
      txt(add(X, [-8, -6]), "X", ACC, 13, "end"), txt(add(Y, [8, 4]), "Y", ACC, 13, "start"), txt(add(W, [-8, 10]), "W", GLD, 13, "end"), txt(add(Z, [8, 10]), "Z", GLD, 13, "start"),
      cap(430, 320, "Right angle at C with AB = 12; squares ABXY and ACWZ stand outside the triangle, and X, Y, Z, W lie on one circle (dashed)." + MM(ok))
    ]);
  })();
  PROB["2014-amc-10b-21"] = (() => {
    const h = Math.sqrt(96), Am = [0, 0], Bm = [33, 0], Dm = [2, h], Cm = [23, h];
    const ok = Math.abs(dist(Am, Dm) - 10) < 1e-9 && Math.abs(dist(Bm, Cm) - 14) < 1e-9 && Math.abs(dist(Am, Cm) - 25) < 1e-9;
    const Q = fitQ([Am, Bm, Cm, Dm], 34, 430, 220);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm);
    return wrap(430, 220, [
      poly([A, B, C, D], DIM, 2), seg(A, C, FNT, 1.4, "4 3"), seg(B, D, FNT, 1.4, "4 3"), ...[A, B, C, D].map(q => dot(q, DIM, 3.2)),
      txt(add(A, [-8, 14]), "A", DIM, 13, "end"), txt(add(B, [8, 14]), "B", DIM, 13, "start"), txt(add(C, [8, -6]), "C", DIM, 13, "start"), txt(add(D, [-8, -6]), "D", DIM, 13, "end"),
      txt(add(mid(A, B), [0, 18]), "33", DIM, 12), txt(add(mid(C, D), [0, -8]), "21", DIM, 12), txt(add(mid(A, D), [-10, 4]), "10", DIM, 12, "end"), txt(add(mid(B, C), [10, 4]), "14", DIM, 12, "start"),
      cap(430, 220, "Trapezoid ABCD with AB = 33 parallel to CD = 21, legs 10 and 14, and acute angles at A and B; the diagonals are dashed." + MM(ok))
    ]);
  })();
  PROB["2013-amc-10b-23"] = PROB["2013-amc-12b-19"] = (() => {
    const Am = [5, 12], Bm = [0, 0], Cm = [14, 0], Dm = [5, 0], Em = foot(Dm, Am, Cm);
    const t = 3.2 / dist(Dm, Em), Fm = add(Dm, [t * (Em[0] - Dm[0]), t * (Em[1] - Dm[1])]);
    const ok = Math.abs((Am[0] - Fm[0]) * (Bm[0] - Fm[0]) + (Am[1] - Fm[1]) * (Bm[1] - Fm[1])) < 1e-6 && Math.abs(dist(Am, Bm) - 13) < 1e-9;
    const Q = fitQ([Am, Bm, Cm], 30, 430, 270);
    const A = Q(Am), B = Q(Bm), C = Q(Cm), D = Q(Dm), E = Q(Em), F = Q(Fm);
    return wrap(430, 270, [
      poly([A, B, C], DIM, 2), seg(A, D, FNT, 1.5), seg(D, E, ACC, 1.8), seg(A, F, GLD, 1.4), seg(B, F, GLD, 1.4),
      rightAngle(D, A, C, 7, DIM), rightAngle(E, D, C, 7, ACC), rightAngle(F, A, B, 7, GLD),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3)), dot(F, ORG, 3.4),
      txt(add(A, [0, -9]), "A", DIM, 13), txt(add(B, [-8, 14]), "B", DIM, 13, "end"), txt(add(C, [8, 14]), "C", DIM, 13, "start"),
      txt(add(D, [0, 18]), "D", DIM, 13), txt(add(E, [9, -2]), "E", ACC, 13, "start"), txt(add(F, [-6, -9]), "F", ORG, 13, "end"),
      cap(430, 270, "Triangle ABC with sides 13, 14, 15: AD ⊥ BC, DE ⊥ AC, and F on DE with AF ⊥ BF." + MM(ok))
    ]);
  })();
  PROB["2012-amc-10b-14"] = (() => {
    const s = 2 * Math.sqrt(3), P = [[0, 0], [s, 0], [s, s], [0, s]], T1 = [[0, 0], [s, 0], [s / 2, 3]], T2 = [[0, s], [s, s], [s / 2, s - 3]];
    const ok = Math.abs(dist(T1[0], T1[2]) - s) < 1e-9 && Math.abs(dist(T2[0], T2[2]) - s) < 1e-9;
    const Q = fitQ(P, 34, 430, 260), L = lineInt(T1[0], T1[2], T2[0], T2[2]), Rr = lineInt(T1[1], T1[2], T2[1], T2[2]);
    return wrap(430, 260, [
      poly([T1[2], L, T2[2], Rr].map(Q), "none", 0, ACCS), poly(P.map(Q), DIM, 2), poly(T1.map(Q), ACC, 1.6), poly(T2.map(Q), GLD, 1.6),
      txt(add(Q([s / 2, 0]), [0, 18]), "2√3", DIM, 12),
      cap(430, 260, "Two equilateral triangles on opposite sides of a square of side 2√3; their overlap is the shaded rhombus." + MM(ok))
    ]);
  })();

  PROB["2004-amc-10b-9"] = (() => {
    const O = [0, 0], S = [[0, 0], [10, 0], [10, 10], [0, 10]];
    const ok = Math.abs(dist(O, S[1]) - 10) < 1e-9 && dist(O, S[2]) > 10;
    const Q = fitQ([[-10, -10], [10, 10]], 34, 430, 260), r = 10 * Q.k;
    return wrap(430, 260, [
      circ(Q(O), r, GLD, 1.8, GLDS), poly(S.map(Q), ACC, 2, ACCS), dot(Q(O), DIM, 3.5),
      seg(Q(O), Q([-10, 0]), DIM, 1.4, "4 3"), txt(add(Q([-5, 0]), [0, -7]), "10", DIM, 12), txt(add(Q([5, 10]), [0, -7]), "10", DIM, 12),
      cap(430, 260, "A square of side 10 and a circle of radius 10 centered at one of its corners; a quarter of the circle lies in the square." + MM(ok))
    ]);
  })();

  PROB["2004-amc-10b-22"] = (() => {
    const C = [0, 0], B = [12, 0], A = [0, 5], I = [2, 2], O = [6, 2.5];
    const dHyp = Math.abs(5 * I[0] + 12 * I[1] - 60) / 13;
    const ok = Math.abs(dHyp - 2) < 1e-9 && Math.abs(dist(O, A) - 6.5) < 1e-9 && Math.abs(dist(O, C) - 6.5) < 1e-9 && Math.abs(dist(O, I) - Math.sqrt(65) / 2) < 1e-9;
    const Q = fitQ([[-0.5, -4], [12.5, 9]], 30, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O), 6.5 * k, FNT, 1.5), circ(Q(I), 2 * k, GLD, 1.8, GLDS), poly([A, B, C].map(Q), DIM, 2), rightAngle(Q(C), Q(B), Q(A), 10),
      seg(Q(I), Q(O), ACC, 2.2), dot(Q(I), GLD, 3.5), dot(Q(O), ACC, 3.5),
      txt(add(Q(I), [-10, 4]), "I", GLD, 12.5), txt(add(Q(O), [2, 17]), "O", ACC, 12.5),
      txt(add(Q([0, 2.5]), [-12, 4]), "5", DIM, 12), txt(add(Q([6, 0]), [0, 16]), "12", DIM, 12), txt(add(Q([9, 1.25]), [10, -8]), "13", DIM, 12),
      cap(430, 270, "The 5-12-13 triangle with its incircle (center I) and circumcircle (center O, the hypotenuse's midpoint)." + MM(ok))
    ]);
  })();

  PROB["2004-amc-10b-24"] = (() => {
    const B = [0, 0], C = [9, 0], A = [11 / 3, 8 * Math.sqrt(5) / 3];
    const [O, R] = circ3(A, B, C), D = [4.5, O[1] - R];
    const ok = Math.abs(dist(A, B) - 7) < 1e-9 && Math.abs(dist(A, C) - 8) < 1e-9 && Math.abs(angAt(A, B, D) - angAt(A, D, C)) < 1e-9 &&
      Math.abs(dist(A, D) / dist(C, D) - 5 / 3) < 1e-9;
    const Q = fitQ([[O[0] - R, O[1] - R], [O[0] + R, O[1] + R]], 22, 430, 280), k = Q.k;
    const P = [A, B, C, D].map(Q);
    return wrap(430, 280, [
      circ(Q(O), R * k, FNT, 1.5), poly([P[0], P[1], P[2]], DIM, 2), seg(P[0], P[3], ACC, 2), seg(P[1], P[3], GLD, 1.8), seg(P[2], P[3], GLD, 1.8),
      angleArc(P[0], P[1], P[3], 24, ACC), angleArc(P[0], P[3], P[2], 30, ACC),
      gapLabel(P[0], [P[1], P[2], P[3]], "A"), gapLabel(P[1], [P[0], P[2], P[3]], "B"), gapLabel(P[2], [P[0], P[1], P[3]], "C"), gapLabel(P[3], [P[0], P[1], P[2]], "D"),
      txt(add(mid(P[0], P[1]), [-12, 0]), "7", DIM, 12), txt(add(mid(P[0], P[2]), [12, 0]), "8", DIM, 12), txt(add(Q([2.4, 0]), [0, -6]), "9", DIM, 12),
      cap(430, 280, "Triangle ABC with AB = 7, AC = 8, BC = 9; the bisector of angle A meets the circumcircle again at D." + MM(ok))
    ]);
  })();

  PROB["2003-amc-10a-17"] = (() => {
    const O = [0, 0], V = [90, 210, 330].map(a => [Math.cos(rad(a)), Math.sin(rad(a))]);
    const ok = Math.abs(dist(V[0], V[1]) - Math.sqrt(3)) < 1e-9 && Math.abs(dist(V[1], V[2]) - Math.sqrt(3)) < 1e-9;
    const Q = fitQ([[-1, -1], [1, 1]], 30, 430, 260), P = V.map(Q);
    return wrap(430, 260, [
      circ(Q(O), Q.k, GLD, 1.8, GLDS), poly(P, ACC, 2, ACCS), seg(Q(O), P[1], DIM, 1.5, "4 3"), dot(Q(O), DIM, 3.5),
      txt(add(mid(Q(O), P[1]), [4, -8]), "R", DIM, 12.5), txt(add(mid(P[1], P[2]), [0, 18]), "R√3", ACC, 12.5),
      cap(430, 260, "An equilateral triangle in its circumscribed circle of radius R; each side is R√3." + MM(ok))
    ]);
  })();

  PROB["2002-amc-10a-19"] = (() => {
    const H = [0, 1, 2, 3, 4, 5].map(k => [Math.cos(rad(60 * k)), Math.sin(rad(60 * k))]);
    const sector = (c, r, a0, a1) => { const pts = [c]; for (let i = 0; i <= 48; i++) pts.push(onC(c, r, a0 + (a1 - a0) * i / 48)); return pts; };
    const S0 = sector(H[0], 2, -120, 120), S1 = sector(H[1], 1, 120, 180), S5 = sector(H[5], 1, 180, 240);
    const ok = Math.abs(dist(H[0], H[1]) - 1) < 1e-9 && Math.abs(dist(onC(H[0], 2, 120), H[1]) - 1) < 1e-9 && Math.abs(dist(onC(H[0], 2, -120), H[5]) - 1) < 1e-9;
    const Q = fitQ([[-1, -2], [3, 2]], 26, 430, 270);
    return wrap(430, 270, [
      poly(S0.map(Q), GLD, 1.6, GLDS), poly(S1.map(Q), GLD, 1.6, GLDS), poly(S5.map(Q), GLD, 1.6, GLDS),
      poly(H.map(Q), DIM, 2, "var(--bg)"), seg(Q(H[0]), Q(onC(H[0], 2, 30)), ACC, 2), dot(Q(H[0]), ACC, 4),
      txt(add(Q(onC(H[0], 1, 30)), [-4, -9]), "2", ACC, 12.5), txt(add(Q(mid(H[0], H[1])), [10, 2]), "1", DIM, 12),
      cap(430, 270, "The hexagonal doghouse (side 1) with the region a 2-yard rope from one vertex reaches: a 240° sector and two 60° sectors." + MM(ok))
    ]);
  })();

  PROB["2002-amc-10b-17"] = (() => {
    const w = 1 + Math.SQRT2, V = [[1, w], [w, 1], [w, -1], [1, -w], [-1, -w], [-w, -1], [-w, 1], [-1, w]];
    const [A, D, G] = [V[0], V[3], V[6]], area = Math.abs((D[0] - A[0]) * (G[1] - A[1]) - (D[1] - A[1]) * (G[0] - A[0])) / 2;
    const ok = V.every((P, i) => Math.abs(dist(P, V[(i + 1) % 8]) - 2) < 1e-9) && Math.abs(area - (4 + 3 * Math.SQRT2)) < 1e-9;
    const Q = fitQ([[-w, -w], [w, w]], 26, 430, 270), P = V.map(Q), names = "ABCDEFGH";
    return wrap(430, 270, [
      poly([A, D, G].map(Q), ACC, 2, ACCS), poly(P, DIM, 2),
      ...P.map((p, i) => gapLabel(p, [P[(i + 1) % 8], P[(i + 7) % 8]], names[i])),
      txt(add(mid(P[0], P[1]), [10, -6]), "2", DIM, 12),
      cap(430, 270, "Regular octagon ABCDEFGH with sides 2 and the triangle ADG." + MM(ok))
    ]);
  })();

  PROB["2002-amc-10b-22"] = (() => {
    const a = 8, b = Math.sqrt(105), O = [0, 0], X = [2 * a, 0], Y = [0, 2 * b], M = [a, 0], N = [0, b];
    const ok = Math.abs(dist(X, N) - 19) < 1e-9 && Math.abs(dist(Y, M) - 22) < 1e-9 && Math.abs(dist(X, Y) - 26) < 1e-9;
    const Q = fitQ([O, X, Y], 30, 430, 280), P = [O, X, Y, M, N].map(Q);
    return wrap(430, 280, [
      poly([P[0], P[1], P[2]], DIM, 2), rightAngle(P[0], P[1], P[2], 10), seg(P[1], P[4], ACC, 2), seg(P[2], P[3], GLD, 2),
      ticksOn(P[0], P[3], 1), ticksOn(P[3], P[1], 1), ticksOn(P[0], P[4], 2), ticksOn(P[4], P[2], 2),
      gapLabel(P[0], [P[1], P[2]], "O"), gapLabel(P[1], [P[0], P[2], P[4]], "X"), gapLabel(P[2], [P[0], P[1], P[3]], "Y"),
      gapLabel(P[3], [P[0], P[1], P[2]], "M"), gapLabel(P[4], [P[0], P[2], P[1]], "N"),
      txt(add(mid(P[1], P[4]), [10, -8]), "19", ACC, 12), txt(add(mid(P[2], P[3]), [10, 4]), "22", GLD, 12),
      cap(430, 280, "Right triangle XOY with M, N the midpoints of the legs; XN = 19 and YM = 22." + MM(ok))
    ]);
  })();

  PROB["2001-amc-10-15"] = (() => {
    const P1 = [0, 0], P2 = [30, 40], R1 = [15, 0], R2 = [45, 40], F = foot(R1, P1, P2);
    const ok = Math.abs(dist(P1, P2) - 50) < 1e-9 && Math.abs(dist(R1, R2) - 50) < 1e-9 && Math.abs(dist(R1, F) - 12) < 1e-9;
    const Q = fitQ([[-12, 0], [57, 40]], 30, 430, 260);
    return wrap(430, 260, [
      poly([P1, R1, R2, P2].map(Q), "none", 0, ACCS), seg(Q([-12, 0]), Q([57, 0]), DIM, 2), seg(Q([-12, 40]), Q([57, 40]), DIM, 2),
      seg(Q(P1), Q(P2), ACC, 2.2), seg(Q(R1), Q(R2), ACC, 2.2), seg(Q(R1), Q(F), GLD, 1.8, "4 3"), rightAngle(Q(F), Q(R1), Q(P2), 8, GLD),
      txt(add(Q([7.5, 0]), [0, 16]), "15", DIM, 12), txt(add(Q([39, 32]), [16, 0]), "50", ACC, 12), txt(add(Q([-12, 20]), [14, 4]), "40", DIM, 12),
      txt(add(Q(mid(R1, F)), [20, 8]), "d", GLD, 13),
      cap(430, 260, "Curbs 40 apart and two parallel stripes of length 50, which cut 15 off the curb; d is the distance between the stripes." + MM(ok))
    ]);
  })();

  PROB["2001-amc-10-21"] = (() => {
    const r = 30 / 11, L = [-5, 0], Rt = [5, 0], T = [0, 12], R = [[-r, 0], [r, 0], [r, 2 * r], [-r, 2 * r]];
    const onSide = (P, A, B) => Math.abs((B[0] - A[0]) * (P[1] - A[1]) - (B[1] - A[1]) * (P[0] - A[0])) < 1e-9;
    const ok = onSide(R[2], Rt, T) && onSide(R[3], L, T);
    const Q = fitQ([[-6, 0], [6, 12]], 26, 430, 280);
    return wrap(430, 280, [
      poly([L, Rt, T].map(Q), DIM, 2), poly(R.map(Q), ACC, 2, ACCS), seg(Q(T), Q([0, 0]), FNT, 1.2, "4 3"),
      txt(add(Q([2.5, 0]), [0, 16]), "5", DIM, 12), txt(add(Q([0, 7]), [-10, 0]), "12", DIM, 12), txt(add(Q([r, r]), [12, 4]), "2r", ACC, 12),
      cap(430, 280, "The cross-section through the axis: the cone is a triangle of base 10 and height 12, the cylinder a square of side 2r." + MM(ok))
    ]);
  })();

  PROB["2001-amc-10-24"] = (() => {
    const a = 1.75, b = 7, A = [0, 7], D = [0, 0], B = [a, 7], C = [b, 0];
    const ok = Math.abs(dist(B, C) - (a + b)) < 1e-9 && Math.abs(a * b - 12.25) < 1e-9;
    const Q = fitQ([[0, 0], [7, 7]], 30, 430, 270), P = [A, B, C, D].map(Q);
    return wrap(430, 270, [
      poly(P, DIM, 2), seg(P[1], Q([a, 0]), FNT, 1.4, "4 3"), rightAngle(P[0], P[1], P[3], 9), rightAngle(P[3], P[0], P[2], 9),
      gapLabel(P[0], [P[1], P[3]], "A"), gapLabel(P[1], [P[0], P[2]], "B"), gapLabel(P[2], [P[1], P[3]], "C"), gapLabel(P[3], [P[0], P[2]], "D"),
      txt(add(Q([0, 3.5]), [-12, 4]), "7", DIM, 12), txt(add(Q([a / 2, 7]), [0, -8]), "a", DIM, 12.5), txt(add(Q([3.5, 0]), [0, 16]), "b", DIM, 12.5),
      txt(add(Q(mid(B, C)), [14, -4]), "a + b", ACC, 12),
      cap(430, 270, "Right trapezoid ABCD with AD = 7 perpendicular to both bases and BC = AB + CD." + MM(ok))
    ]);
  })();

  PROB["2000-amc-10-18"] = (() => {
    const out = [];
    [[5, 5, 0], [0, 5, 90], [0, 0, 180], [5, 0, 270]].forEach(([cx, cy, a0]) => { for (let i = 0; i <= 12; i++) out.push(onC([cx, cy], 1, a0 + 90 * i / 12)); });
    const S = [[0, 0], [5, 0], [5, 5], [0, 5]], In = [[1, 1], [4, 1], [4, 4], [1, 4]];
    const ok = Math.abs(dist(out[0], [6, 5]) - 0) < 1e-9 && Math.abs(25 - 9 + 20 + Math.PI - 39.14) < 0.01;
    const Q = fitQ([[-1, -1], [6, 6]], 24, 430, 270);
    return wrap(430, 270, [
      poly(out.map(Q), GLD, 1.6, GLDS), poly(In.map(Q), FNT, 1.2, "var(--bg)", "4 3"), poly(S.map(Q), ACC, 2.2),
      txt(add(Q([2.5, 0]), [0, -8]), "5", ACC, 12), seg(Q([5, 2.5]), Q([6, 2.5]), DIM, 1.4), txt(add(Q([5.5, 2.5]), [0, -6]), "1", DIM, 12),
      cap(430, 270, "The 5 km square path (blue) and everything within 1 km of it: a band inside, rectangles outside, quarter circles at the corners." + MM(ok))
    ]);
  })();

  PROB["2000-amc-10-19"] = (() => {
    const m = 0.75, a = 2 * m, b = 1 / (2 * m), O = [0, 0], X = [1 + a, 0], Y = [0, 1 + b], P = [1, 1];
    const ok = Math.abs(P[0] / X[0] + P[1] / Y[1] - 1) < 1e-9 && Math.abs(a / 2 - m) < 1e-9 && Math.abs(b / 2 - 1 / (4 * m)) < 1e-9;
    const Q = fitQ([O, X, Y], 34, 430, 270);
    return wrap(430, 270, [
      poly([[1, 0], X, P].map(Q), "none", 0, GLDS), poly([[0, 1], P, Y].map(Q), "none", 0, ACCS), poly([O, [1, 0], P, [0, 1]].map(Q), ACC, 1.8),
      poly([O, X, Y].map(Q), DIM, 2), rightAngle(Q(O), Q(X), Q(Y), 9), dot(Q(P), DIM, 3.5),
      txt(add(Q([0.5, 0.5]), [0, 4]), "1", ACC, 13), txt(add(Q([1.45, 0.3]), [0, 4]), "m", GLD, 13), txt(add(Q([0.3, 1.2]), [0, 4]), "?", ACC, 13),
      cap(430, 270, "Lines through a point of the hypotenuse, parallel to the legs, cut off a square and two small right triangles." + MM(ok))
    ]);
  })();
  PROB["2025-amc-12b-10"] = (() => {
    const C = [0, 0], B = [1, 0], A = [0, Math.sqrt(3)], H = foot(C, A, B), M = mid(B, C), P = lineInt(C, H, A, M);
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) * 180 / Math.PI;
    const ok = Math.abs(ang(C, A, B) - 30) < 1e-9 && Math.abs(ang(A, B, C) - 60) < 1e-9 && dist(P, H) < dist(C, P);
    const Q = fitQ([A, B, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), rightAngle(Q(C), Q(B), Q(A), 10), rightAngle(Q(H), Q(A), Q(C), 9),
      seg(Q(C), Q(H), ACC, 2), seg(Q(A), Q(M), GLD, 1.8), ticksOn(Q(C), Q(M), 1, GLD), ticksOn(Q(M), Q(B), 1, GLD),
      dot(Q(P), DIM, 3.5), dot(Q(H), ACC, 3), dot(Q(M), GLD, 3),
      txt(add(Q(A), [-12, 4]), "A", DIM, 13), txt(add(Q(B), [12, 6]), "B", DIM, 13), txt(add(Q(C), [-12, 6]), "C", DIM, 13),
      txt(add(Q(H), [10, -6]), "H", ACC, 12.5), txt(add(Q(M), [0, 16]), "M", GLD, 12.5),
      txt(add(Q(mid(P, H)), [-2, -9]), "x", ACC, 13), txt(add(Q(mid(C, P)), [-10, -6]), "y", ACC, 13),
      angleArc(Q(A), Q(C), Q(B), 62, FNT), txt(add(Q(A), [11, 82]), "30°", FNT, 11.5), angleArc(Q(B), Q(A), Q(C), 24, FNT), txt(add(Q(B), [-34, -10]), "60°", FNT, 11.5),
      cap(430, 270, "The 30-60-90 triangle with the altitude CH to the hypotenuse (blue) and the median AM to the shortest side BC (gold), which cuts the altitude into x and y." + MM(ok))
    ]);
  })();

  PROB["2025-amc-12b-25"] = (() => {
    const O = [0, 0], A = [1, 0], B = [-1, Math.sqrt(3)];
    const C1 = add(A, rotv(sub(B, A), Math.PI / 3)), C2 = add(A, rotv(sub(B, A), -Math.PI / 3)), C = Math.abs(dist(O, C1) - 3) < 1e-9 ? C1 : C2;
    const ok = Math.abs(dist(O, C) - 3) < 1e-9 && Math.abs(dist(A, B) - dist(B, C)) < 1e-9 && Math.abs(dist(B, C) - dist(C, A)) < 1e-9;
    const Q = fitQ([[-3, -3], [3, 3]], 14, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O), k, FNT, 1.3), circ(Q(O), 2 * k, FNT, 1.3), circ(Q(O), 3 * k, FNT, 1.3),
      poly([A, B, C].map(Q), ACC, 2), seg(Q(O), Q(A), DIM, 1.2, "4 3"), seg(Q(O), Q(B), DIM, 1.2, "4 3"), seg(Q(O), Q(C), DIM, 1.2, "4 3"),
      dot(Q(O), DIM, 3.5), dot(Q(A), ACC, 3.5), dot(Q(B), ACC, 3.5), dot(Q(C), ACC, 3.5),
      txt(add(Q(O), [-8, 14]), "O", DIM, 12.5), txt(add(Q(A), [12, 4]), "A", ACC, 13), txt(add(Q(B), [-6, -10]), "B", ACC, 13), txt(add(Q(C), [8, 14]), "C", ACC, 13),
      txt(add(Q(mid(O, A)), [0, -6]), "1", DIM, 11.5), txt(add(Q(mid(O, B)), [8, 4]), "2", DIM, 11.5), txt(add(Q(mid(O, C)), [10, 0]), "3", DIM, 11.5),
      cap(430, 270, "Circles of radii 1, 2, 3 about O, and the equilateral triangle ABC with one vertex on each." + MM(ok))
    ]);
  })();
  // 2022 AMC 12A #12: the regular tetrahedron, the midpoint M of AB, and the triangle CMD.
  PROB["2022-amc-12a-12"] = (() => {
    const { Pj, view } = projector([100, 215], 72, [1, 0.14], [0.78, -0.3]);
    const r3 = Math.sqrt(3), V = { A: [0, 0, 0], B: [2, 0, 0], C: [1, r3, 0], D: [1, r3 / 3, Math.sqrt(8 / 3)] };
    const faces = [["A", "B", "C"], ["A", "B", "D"], ["B", "C", "D"], ["A", "C", "D"]];
    const M3 = [1, 0, 0], M = Pj(M3), d3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const ok = ["AB", "AC", "AD", "BC", "BD", "CD"].every(e => Math.abs(d3(V[e[0]], V[e[1]]) - 2) < 1e-9) && Math.abs(d3(M3, V.C) - r3) < 1e-9 && Math.abs(d3(M3, V.D) - r3) < 1e-9;
    return wrap(430, 270, [
      poly([M, Pj(V.C), Pj(V.D)], "none", 0, ACCS),
      ...solidEdges(V, faces, view, Pj),
      seg(M, Pj(V.C), ACC, 1.8, "5 4"), seg(M, Pj(V.D), ACC, 1.8), ticksOn(Pj(V.A), M, 1, DIM), ticksOn(M, Pj(V.B), 1, DIM),
      angleArc(M, Pj(V.C), Pj(V.D), 22, GLD), dot(M, ACC, 3.5),
      txt(add(Pj(V.A), [-12, 6]), "A"), txt(add(Pj(V.B), [12, 6]), "B"), txt(add(Pj(V.C), [12, -2]), "C"), txt(add(Pj(V.D), [0, -10]), "D"),
      txt(add(M, [0, 17]), "M", ACC, 13),
      cap(430, 270, "The regular tetrahedron ABCD, M the midpoint of AB, and the triangle CMD (shaded) whose angle at M is asked for." + MM(ok))
    ]);
  })();
  // 2022 AMC 12B #10: the regular hexagon of side 2 with the midpoints G and H, and GCHF.
  PROB["2022-amc-12b-10"] = (() => {
    const V = [0, 1, 2, 3, 4, 5].map(k => [2 * Math.cos(Math.PI / 3 * k + Math.PI), 2 * Math.sin(Math.PI / 3 * k + Math.PI)]);
    const [A, B, C, D, E, F] = V, G = mid(A, B), H = mid(D, E);
    const ok = V.every((v, i) => Math.abs(dist(v, V[(i + 1) % 6]) - 2) < 1e-9);
    const out = v => { const n = norm(v); return [n[0], -n[1]]; };   // screen y points down
    const Q = fitQ(V, 34, 430, 270), names = ["A", "B", "C", "D", "E", "F"];
    return wrap(430, 270, [
      poly(V.map(Q), DIM, 2), poly([G, C, H, F].map(Q), ACC, 2, ACCS),
      ticksOn(Q(A), Q(G), 1, DIM), ticksOn(Q(G), Q(B), 1, DIM), ticksOn(Q(D), Q(H), 2, DIM), ticksOn(Q(H), Q(E), 2, DIM),
      ...V.map(v => dot(Q(v), DIM, 3)), dot(Q(G), ACC, 3.5), dot(Q(H), ACC, 3.5),
      ...V.map((v, i) => txt(add(Q(v), mul(out(v), 15)), names[i])), txt(add(Q(G), mul(out(G), 15)), "G", ACC, 13), txt(add(Q(H), mul(out(H), 15)), "H", ACC, 13),
      txt(add(Q(mid(B, C)), mul(out(mid(B, C)), 12)), "2", DIM, 12),
      cap(430, 270, "The regular hexagon ABCDEF of side 2, with G and H the midpoints of AB and DE, and the quadrilateral GCHF (blue)." + MM(ok))
    ]);
  })();

  // 2022 AMC 12B #19: medians AD and BE meeting at G, with triangle AGE equilateral.
  PROB["2022-amc-12b-19"] = (() => {
    const A = [0, 0], G = [1, 0], E = [0.5, Math.sqrt(3) / 2], B = sub(G, mul(sub(E, G), 2)), C = mul(E, 2), D = mid(B, C);
    const ok = Math.abs(dist(A, G) - 1) < 1e-9 && Math.abs(dist(G, E) - 1) < 1e-9 && Math.abs(dist(A, E) - 1) < 1e-9 && dist(lineInt(A, D, B, E), G) < 1e-9;
    const Q = fitQ([A, B, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, G, E].map(Q), "none", 0, GLDS), poly([A, B, C].map(Q), DIM, 2),
      seg(Q(A), Q(D), ACC, 1.8), seg(Q(B), Q(E), ACC, 1.8), poly([A, G, E].map(Q), GLD, 1.6),
      ticksOn(Q(B), Q(D), 1, DIM), ticksOn(Q(D), Q(C), 1, DIM), ticksOn(Q(A), Q(E), 2, DIM), ticksOn(Q(E), Q(C), 2, DIM),
      dot(Q(G), ACC, 3.5), dot(Q(D), ACC, 3), dot(Q(E), ACC, 3),
      txt(add(Q(A), [-12, 4]), "A"), txt(add(Q(B), [0, 16]), "B"), txt(add(Q(C), [0, -10]), "C"),
      txt(add(Q(D), [14, 2]), "D", ACC, 13), txt(add(Q(E), [-12, -4]), "E", ACC, 13), txt(add(Q(G), [12, 10]), "G", ACC, 13),
      cap(430, 270, "Medians AD and BE meet at the centroid G, and triangle AGE (gold) is equilateral." + MM(ok))
    ]);
  })();
  // 2021 Spring AMC 12A #24: the semicircle on AB = 14 and the circle of radius 3 tangent at P.
  PROB["2021-spring-amc-12a-24"] = (() => {
    const O = [0, 0], A = [-7, 0], B = [7, 0], P = [4, 0], W = [4, 3];
    const [Q, R] = circleLineInts(W, 3, [0, 65 / 6], [65 / 8, 0]).sort((u, v) => u[0] - v[0]);
    const arc = Array.from({ length: 121 }, (_, i) => onC(O, 7, 180 * i / 120));
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) * 180 / Math.PI;
    const ok = Math.abs(dist(Q, O) - 7) < 1e-9 && Math.abs(dist(R, O) - 7) < 1e-9 && Math.abs(dist(Q, R) - 3 * Math.sqrt(3)) < 1e-9 && Math.abs(ang(Q, P, R) - 60) < 1e-6;
    const Qs = fitQ([A, B, [0, 7]], 26, 430, 270), k = Qs.k;
    return wrap(430, 270, [
      pline(arc.map(Qs), DIM, 2), seg(Qs(A), Qs(B), DIM, 2), circ(Qs(W), 3 * k, ACC, 1.8),
      poly([P, Q, R].map(Qs), GLD, 1.8, GLDS), angleArc(Qs(P), Qs(Q), Qs(R), 20, GLD),
      dot(Qs(P), DIM, 3.5), dot(Qs(Q), DIM, 3.5), dot(Qs(R), DIM, 3.5),
      txt(add(Qs(A), [-10, 4]), "A"), txt(add(Qs(B), [10, 4]), "B"), txt(add(Qs(P), [0, 16]), "P"),
      txt(add(Qs(Q), [-10, -6]), "Q"), txt(add(Qs(R), [12, -2]), "R"), txt(add(Qs(P), [-4, -26]), "60°", GLD, 11.5),
      txt(add(Qs(W), [-58, -44]), "Ω", ACC, 14), txt(add(Qs([-5, 5]), [-10, -8]), "Γ", DIM, 14), txt(add(Qs([0, 0]), [0, 16]), "14", DIM, 12),
      cap(430, 270, "The semicircle Γ on AB = 14, and the circle Ω tangent to AB at P, meeting Γ at Q and R with QR = 3√3 and ∠QPR = 60°." + MM(ok))
    ]);
  })();
  // 2021 Spring AMC 12B #11: the 13-14-15 triangle, P on AC with PC = 10, and line BP.
  PROB["2021-spring-amc-12b-11"] = (() => {
    const B = [0, 0], C = [14, 0], A = [5, 12], P = lerp(C, A, 10 / 15), far = add(B, mul(sub(P, B), 2.2));
    const ok = Math.abs(dist(A, B) - 13) < 1e-9 && Math.abs(dist(A, C) - 15) < 1e-9 && Math.abs(dist(P, C) - 10) < 1e-9;
    const Q = fitQ([A, B, C, far], 26, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), seg(Q(B), Q(P), ACC, 1.8), seg(Q(P), Q(far), ACC, 1.6, "6 4"), dot(Q(P), ACC, 3.5),
      txt(add(Q(A), [-4, -10]), "A"), txt(add(Q(B), [-12, 6]), "B"), txt(add(Q(C), [12, 6]), "C"), txt(add(Q(P), [-12, -6]), "P", ACC, 13),
      txt(add(Q(mid(A, B)), [-14, 0]), "13", DIM, 12), txt(add(Q(mid(B, C)), [0, 16]), "14", DIM, 12),
      txt(add(Q(mid(A, P)), [10, -2]), "5", DIM, 12), txt(add(Q(mid(P, C)), [12, 0]), "10", DIM, 12),
      cap(430, 270, "Triangle ABC with AB = 13, BC = 14, CA = 15, the point P on AC with PC = 10, and line BP extended past P (dashed), where D and E lie." + MM(ok))
    ]);
  })();

  // 2021 Spring AMC 12B #14: rectangle ABCD with DM perpendicular to its plane.
  PROB["2021-spring-amc-12b-14"] = (() => {
    const { Pj, view } = projector([150, 222], 21, [1, 0.12], [0.62, -0.36]);
    const p = Math.sqrt(40), q = Math.sqrt(72);
    const V = { D: [0, 0, 0], A: [p, 0, 0], B: [p, q, 0], C: [0, q, 0], M: [0, 0, 3 * 2.2] };
    const faces = [["A", "B", "C", "D"], ["M", "A", "B"], ["M", "B", "C"], ["M", "C", "D"], ["M", "D", "A"]];
    const ok = Math.abs(V.M[0]) < 1e-12 && Math.abs(V.M[1]) < 1e-12;
    return wrap(430, 270, [
      ...solidEdges(V, faces, view, Pj),
      ...["A", "B", "C", "D", "M"].map(n => txt(add(Pj(V[n]), n === "M" ? [0, -10] : n === "D" ? [-14, 6] : n === "A" ? [-4, 18] : n === "B" ? [14, 6] : [12, -4]), n)),
      cap(430, 270, "The rectangle ABCD and the segment DM perpendicular to its plane at D; MA, MC and MB are consecutive odd integers. (Heights drawn stretched.)" + MM(ok))
    ]);
  })();
  // 2020 AMC 12A #14: the regular octagon and the square ACEG on every other vertex.
  PROB["2020-amc-12a-14"] = (() => {
    const V = Array.from({ length: 8 }, (_, i) => [Math.cos(Math.PI / 2 + Math.PI / 4 * i - Math.PI / 8), Math.sin(Math.PI / 2 + Math.PI / 4 * i - Math.PI / 8)]);
    const sq = [0, 2, 4, 6].map(i => V[i]), names = "ABCDEFGH";
    const ok = V.every((v, i) => Math.abs(dist(v, V[(i + 1) % 8]) - dist(V[0], V[1])) < 1e-9) && Math.abs(dist(sq[0], sq[1]) - dist(sq[1], sq[2])) < 1e-9;
    const Q = fitQ(V, 30, 430, 270);
    return wrap(430, 270, [
      poly(V.map(Q), DIM, 2), poly(sq.map(Q), ACC, 1.8, ACCS),
      ...V.map((v, i) => txt(add(Q(v), mul(norm([v[0], -v[1]]), 15)), names[i], i % 2 ? DIM : ACC, 13)),
      cap(430, 270, "The regular octagon ABCDEFGH and the quadrilateral ACEG (blue) on every other vertex." + MM(ok))
    ]);
  })();

  // 2020 AMC 12A #24: the equilateral triangle and the point P with AP = 1, BP = √3, CP = 2.
  PROB["2020-amc-12a-24"] = (() => {
    const s7 = Math.sqrt(7), A = [0, 0], B = [s7, 0], C = [s7 / 2, s7 * Math.sqrt(3) / 2];
    const x = (1 - 3 + 7) / (2 * s7), P = [x, Math.sqrt(1 - x * x)];
    const ok = Math.abs(dist(P, A) - 1) < 1e-9 && Math.abs(dist(P, B) - Math.sqrt(3)) < 1e-9 && Math.abs(dist(P, C) - 2) < 1e-9;
    const Q = fitQ([A, B, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), seg(Q(P), Q(A), ACC, 1.6), seg(Q(P), Q(B), ACC, 1.6), seg(Q(P), Q(C), ACC, 1.6), dot(Q(P), ACC, 3.5),
      txt(add(Q(A), [-12, 6]), "A"), txt(add(Q(B), [12, 6]), "B"), txt(add(Q(C), [0, -10]), "C"), txt(add(Q(P), [-4, 16]), "P", ACC, 13),
      txt(add(Q(mid(P, A)), [-2, -9]), "1", ACC, 12), txt(add(Q(mid(P, B)), [4, -8]), "√3", ACC, 12), txt(add(Q(mid(P, C)), [-12, 0]), "2", ACC, 12),
      cap(430, 270, "The equilateral triangle ABC of side s and the point P inside it with AP = 1, BP = √3, CP = 2." + MM(ok))
    ]);
  })();

  // 2020 AMC 12B #10: the unit square, its inscribed circle, M on CD, and AM meeting the circle again at P.
  PROB["2020-amc-12b-10"] = (() => {
    const A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], O = [0.5, 0.5], r = 0.5, M = [0.5, 1];
    const t = 0.25 / (M[0] * M[0] + M[1] * M[1]), P = mul(M, t);             // second root of |tM - O| = r
    const ok = Math.abs(dist(P, O) - r) < 1e-12 && Math.abs(dist(M, O) - r) < 1e-12 && t > 0 && t < 1;
    const Q = fitQ([A, B, C, D], 34, 430, 270), k = Q.k;
    return wrap(430, 270, [
      poly([A, B, C, D].map(Q), DIM, 2), circ(Q(O), r * k, ACC, 1.8), seg(Q(A), Q(M), GLD, 1.8),
      dot(Q(M), DIM, 3.5), dot(Q(P), GLD, 4),
      txt(add(Q(A), [-12, 12]), "A"), txt(add(Q(B), [12, 12]), "B"), txt(add(Q(C), [12, -4]), "C"), txt(add(Q(D), [-12, -4]), "D"),
      txt(add(Q(M), [0, -10]), "M"), txt(add(Q(P), [-13, 2]), "P", GLD, 13), txt(add(Q(O), [r * k * 0.72, r * k * 0.82]), "ω", ACC, 14),
      cap(430, 270, "The unit square ABCD with its inscribed circle ω, which touches CD at M; the segment AM meets ω again at P." + MM(ok))
    ]);
  })();

  // 2020 AMC 12B #12: the diameter AB, E on it with BE = 2√5, and the chord CD through E at 45°.
  PROB["2020-amc-12b-12"] = (() => {
    const R = 5 * Math.sqrt(2), O = [0, 0], A = [-R, 0], B = [R, 0], E = [R - 2 * Math.sqrt(5), 0];
    const u = [-Math.SQRT1_2, Math.SQRT1_2], b = 2 * (E[0] * u[0] + E[1] * u[1]), c = E[0] * E[0] - R * R;
    const t1 = (-b + Math.sqrt(b * b - 4 * c)) / 2, t2 = (-b - Math.sqrt(b * b - 4 * c)) / 2;
    const Cp = add(E, mul(u, t1)), Dp = add(E, mul(u, t2));
    const ang = Math.acos(((A[0] - E[0]) * (Cp[0] - E[0]) + (A[1] - E[1]) * (Cp[1] - E[1])) / (dist(A, E) * dist(Cp, E))) * 180 / Math.PI;
    const ok = Math.abs(dist(Cp, O) - R) < 1e-9 && Math.abs(dist(Dp, O) - R) < 1e-9 && Math.abs(ang - 45) < 1e-9 && Math.abs(dist(B, E) - 2 * Math.sqrt(5)) < 1e-12;
    const Q = fitQ([[-R, -R], [R, R]], 24, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O), R * k, DIM, 1.8), seg(Q(A), Q(B), DIM, 1.8), seg(Q(Cp), Q(Dp), ACC, 1.8),
      angleArc(Q(E), Q(A), Q(Cp), 22, GLD), dot(Q(O), DIM, 2.5), dot(Q(E), ACC, 3.5),
      txt(add(Q(A), [-12, 5]), "A"), txt(add(Q(B), [12, 5]), "B"), txt(add(Q(Cp), [-10, -6]), "C", ACC, 13), txt(add(Q(Dp), [8, 14]), "D", ACC, 13),
      txt(add(Q(E), [6, 16]), "E", ACC, 13), txt(add(Q(O), [0, 15]), "O", DIM, 12), txt(add(Q(E), [-36, -10]), "45°", GLD, 12),
      txt(add(Q(mid(E, B)), [0, -8]), "2√5", DIM, 12),
      cap(430, 270, "The circle of radius 5√2 with diameter AB; the chord CD crosses AB at E with BE = 2√5 and ∠AEC = 45°." + MM(ok))
    ]);
  })();

  // 2019 AMC 12A #22: circles of radii 20 and 17 about O, the equilateral triangle with A on the
  // larger one and BC tangent to the smaller one, and AO crossing BC at P with BP = 3 CP. The view
  // is zoomed on the triangle (true shape and scale), so O, 17 below line BC, is off the frame.
  PROB["2019-amc-12a-22"] = (() => {
    const s3 = Math.sqrt(3), sd = 80 / Math.sqrt(13) - 34 / s3;
    const B = [0, 0], C = [sd, 0], A = [sd / 2, sd * s3 / 2], P = [3 * sd / 4, 0];
    const t = (A[1] + 17) / A[1], O = [A[0] + t * (P[0] - A[0]), -17];
    const ok = Math.abs(dist(O, A) - 20) < 1e-9 && Math.abs(dist(B, P) - 3 * dist(P, C)) < 1e-9 && dist(O, B) > 17 && dist(O, C) > 17;
    const x0 = -1.2, x1 = 4.6, y0 = -1.6, Q = fitQ([[x0, y0], [x1, 3.0]], 16, 430, 270);
    const arc = r => Array.from({ length: 41 }, (_, i) => { const x = x0 + (x1 - x0) * i / 40; return Q([x, O[1] + Math.sqrt(r * r - (x - O[0]) ** 2)]); });
    const exit = add(A, mul(sub(O, A), (y0 - A[1]) / (O[1] - A[1])));       // where AO leaves the frame
    return wrap(430, 270, [
      pline(arc(20), DIM, 1.8), pline(arc(17), FNT, 1.8),
      seg(Q([x0, 0]), Q([x1, 0]), FNT, 1.2, "4 4"), poly([A, B, C].map(Q), ACC, 2), seg(Q(A), Q(exit), GLD, 1.5, "5 4"),
      dot(Q(P), GLD, 3.5),
      txt(add(Q(A), [-4, -10]), "A", ACC, 13), txt(add(Q(B), [-12, 14]), "B", ACC, 13), txt(add(Q(C), [12, 14]), "C", ACC, 13),
      txt(add(Q(P), [-10, 15]), "P", GLD, 13), txt(add(Q(exit), [30, -6]), "to O", GLD, 12),
      txt(add(arc(20)[3], [0, -9]), "ω", DIM, 14), txt(add(arc(17)[37], [0, 16]), "γ", FNT, 14),
      cap(430, 270, "Zoomed on the triangle: A lies on ω (radius 20), line BC touches γ (radius 17), and AO, heading to the common center O far below, crosses BC at P with BP = 3CP." + MM(ok))
    ]);
  })();

  // 2019 AMC 12B #18: the square pyramid with apex E above A, and the points P, Q, R on BE, DE, CE.
  PROB["2019-amc-12b-18"] = (() => {
    const { Pj, view } = projector([235, 212], 27, [-0.62, 0.36], [1, 0.17]);
    const V = { A: [0, 0, 0], B: [3, 0, 0], C: [3, 3, 0], D: [0, 3, 0], E: [0, 0, 6] };
    const at = (X, Y, t) => [0, 1, 2].map(i => V[X][i] + (V[Y][i] - V[X][i]) * t);
    const P = at("B", "E", 1 / 3), Qp = at("D", "E", 1 / 3), R = at("C", "E", 2 / 3);
    const faces = [["A", "B", "C", "D"], ["E", "A", "B"], ["E", "B", "C"], ["E", "C", "D"], ["E", "D", "A"]];
    const ok = Math.abs(P[2] - 2) < 1e-12 && Math.abs(Qp[2] - 2) < 1e-12 && Math.abs(R[2] - 4) < 1e-12;
    return wrap(430, 270, [
      ...solidEdges(V, faces, view, Pj),
      poly([P, Qp, R].map(Pj), ACC, 1.8, ACCS), dot(Pj(P), ACC, 3.5), dot(Pj(Qp), ACC, 3.5), dot(Pj(R), ACC, 3.5),
      ...["A", "B", "C", "D", "E"].map(n => txt(add(Pj(V[n]), { A: [-4, -10], B: [-12, 10], C: [12, 12], D: [14, 4], E: [0, -10] }[n]), n)),
      txt(add(Pj(P), [-12, 4]), "P", ACC, 13), txt(add(Pj(Qp), [12, 2]), "Q", ACC, 13), txt(add(Pj(R), [12, 0]), "R", ACC, 13),
      cap(430, 270, "Base ABCD with side 3, altitude AE = 6; P and Q are a third of the way up BE and DE, and R two thirds of the way up CE." + MM(ok))
    ]);
  })();

  // 2019 AMC 12B #25: the quadrilateral with BC = 2, CD = 6 and the centroids of ABC, BCD, ACD,
  // drawn in the shape where the centroid triangle is equilateral (then ABD is equilateral too).
  PROB["2019-amc-12b-25"] = (() => {
    const C = [0, 0], th = rad(150), B = [2, 0], D = [6 * Math.cos(th), 6 * Math.sin(th)];
    const M = mid(B, D), u = norm(perp(sub(D, B))), h = dist(B, D) * Math.sqrt(3) / 2;
    const A1 = add(M, mul(u, h)), A2 = sub(M, mul(u, h)), A = dist(A1, C) > dist(A2, C) ? A1 : A2;
    const cen = (X, Y, Z) => [(X[0] + Y[0] + Z[0]) / 3, (X[1] + Y[1] + Z[1]) / 3];
    const G1 = cen(A, B, C), G2 = cen(B, C, D), G3 = cen(A, C, D);
    const ok = Math.abs(dist(G1, G2) - dist(G2, G3)) < 1e-9 && Math.abs(dist(G2, G3) - dist(G1, G3)) < 1e-9;
    const Q = fitQ([A, B, C, D], 28, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C, D].map(Q), DIM, 2), poly([G1, G2, G3].map(Q), ACC, 1.8, ACCS),
      dot(Q(G1), ACC, 3), dot(Q(G2), ACC, 3), dot(Q(G3), ACC, 3),
      txt(add(Q(A), [0, -10]), "A"), txt(add(Q(B), [12, 6]), "B"), txt(add(Q(C), [0, 16]), "C"), txt(add(Q(D), [-12, 4]), "D"),
      txt(add(Q(mid(B, C)), [4, 15]), "2", DIM, 12), txt(add(Q(mid(C, D)), [-8, 14]), "6", DIM, 12),
      cap(430, 270, "A convex quadrilateral ABCD with BC = 2 and CD = 6, and the centroids of ABC, BCD and ACD (blue) forming an equilateral triangle." + MM(ok))
    ]);
  })();

  // 2018 AMC 12A #20: the isosceles right triangle ABC, M the midpoint of BC, and the cyclic AIME.
  PROB["2018-amc-12a-20"] = (() => {
    const A = [0, 0], B = [3, 0], C = [0, 3], M = mid(B, C), ci = (3 - Math.sqrt(7)) / 2;
    const I = [0, 3 - ci], E = [3 - I[1], 0];   // the quarter turn about M carries line AC to line AB, so AE = 3 - AI
    const cr = (u, v) => u[0] * v[1] - u[1] * v[0], area = Math.abs(cr(sub(E, M), sub(I, M))) / 2;
    const dot2 = (u, v) => u[0] * v[0] + u[1] * v[1];
    const ok = Math.abs(area - 2) < 1e-9 && Math.abs(dot2(sub(E, M), sub(I, M))) < 1e-9 && dist(A, I) > dist(A, E);
    const Q = fitQ([A, B, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), poly([A, I, M, E].map(Q), ACC, 1.8, ACCS), seg(Q(E), Q(I), ACC, 1.2, "4 4"),
      rightAngle(Q(A), Q(B), Q(C), 11), dot(Q(M), ACC, 3), dot(Q(I), ACC, 3), dot(Q(E), ACC, 3),
      txt(add(Q(A), [-12, 12]), "A"), txt(add(Q(B), [12, 12]), "B"), txt(add(Q(C), [-12, -2]), "C"),
      txt(add(Q(M), [12, -4]), "M", ACC, 13), txt(add(Q(I), [-12, 5]), "I", ACC, 13), txt(add(Q(E), [0, 16]), "E", ACC, 13),
      txt(add(Q(mid(A, B)), [24, 16]), "3", DIM, 12), txt(add(Q(mid(A, C)), [-14, 24]), "3", DIM, 12),
      cap(430, 270, "The isosceles right triangle ABC with legs 3 and M the midpoint of BC; AIME is cyclic, AI > AE, and triangle EMI has area 2." + MM(ok))
    ]);
  })();

  // 2018 AMC 12A #23: triangle PAT with angles 36° at P and 56° at A, PU = AG = 1, and the midpoints M, N.
  PROB["2018-amc-12a-23"] = (() => {
    const P = [0, 0], A = [10, 0], u = [Math.cos(rad(36)), Math.sin(rad(36))], w = [Math.cos(rad(124)), Math.sin(rad(124))];
    const T = lineInt(P, add(P, u), A, add(A, w)), U = add(P, u), G = add(A, w), M = mid(P, A), N = mid(U, G);
    const ok = Math.abs(dist(P, U) - 1) < 1e-12 && Math.abs(dist(A, G) - 1) < 1e-12 && T[1] > 0;
    const Q = fitQ([P, A, T], 26, 430, 270);
    return wrap(430, 270, [
      poly([P, A, T].map(Q), DIM, 2), seg(Q(U), Q(G), FNT, 1.4), seg(Q(M), Q(N), ACC, 1.8),
      angleArc(Q(P), Q(A), Q(T), 26, GLD), angleArc(Q(A), Q(T), Q(P), 22, GLD),
      dot(Q(U), DIM, 3), dot(Q(G), DIM, 3), dot(Q(M), ACC, 3.5), dot(Q(N), ACC, 3.5),
      txt(add(Q(P), [-12, 10]), "P"), txt(add(Q(A), [12, 10]), "A"), txt(add(Q(T), [0, -10]), "T"),
      txt(add(Q(U), [-12, -2]), "U"), txt(add(Q(G), [12, -2]), "G"), txt(add(Q(M), [0, 16]), "M", ACC, 13), txt(add(Q(N), [10, -6]), "N", ACC, 13),
      txt(add(Q(P), [40, -8]), "36°", GLD, 11.5), txt(add(Q(A), [-38, -8]), "56°", GLD, 11.5), txt(add(Q(mid(P, M)), [0, 16]), "PA = 10", DIM, 12),
      cap(430, 270, "Triangle PAT with ∠P = 36°, ∠A = 56° and PA = 10; PU = AG = 1, and M, N are the midpoints of PA and UG." + MM(ok))
    ]);
  })();

  // 2018 AMC 12B #4: a chord of length 10 at distance 5 from the center.
  PROB["2018-amc-12b-4"] = (() => {
    const r = Math.sqrt(50), O = [0, 0], X = [-5, -5], Y = [5, -5], F = [0, -5];
    const ok = Math.abs(dist(O, X) - r) < 1e-12 && Math.abs(dist(X, Y) - 10) < 1e-12 && Math.abs(dist(O, F) - 5) < 1e-12;
    const Q = fitQ([[-r, -r], [r, r]], 24, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O), r * k, DIM, 1.8), seg(Q(X), Q(Y), ACC, 2), seg(Q(O), Q(F), GLD, 1.6, "5 4"), rightAngle(Q(F), Q(O), Q(Y), 10),
      dot(Q(O), DIM, 3), txt(add(Q(O), [0, -10]), "O"), txt(add(Q(mid(F, Y)), [0, -8]), "XY = 10", ACC, 12), txt(add(Q(X), [-6, 14]), "X", ACC, 12.5), txt(add(Q(Y), [6, 14]), "Y", ACC, 12.5),
      txt(add(Q(mid(O, F)), [-12, 4]), "5", GLD, 12.5),
      cap(430, 270, "A chord XY of length 10 whose distance from the center O is 5." + MM(ok))
    ]);
  })();

  // 2018 AMC 12B #12: AB = 10, the bisector of angle A meets BC at D with CD = 3. Drawn with
  // AC = 8, one value inside the answer interval; AC is the unknown, so it is not labelled.
  PROB["2018-amc-12b-12"] = (() => {
    const b = 8, a = 3 + 30 / b, c = 10;                       // BD = 30/AC by the bisector theorem
    const B = [0, 0], C = [a, 0], xA = (c * c - b * b + a * a) / (2 * a), A = [xA, Math.sqrt(c * c - xA * xA)];
    const D = [30 / b, 0];
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V)));
    const ok = Math.abs(ang(B, A, D) - ang(D, A, C)) < 1e-9 && Math.abs(dist(C, D) - 3) < 1e-9 && Math.abs(dist(A, B) - 10) < 1e-9;
    const Q = fitQ([A, B, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), seg(Q(A), Q(D), ACC, 1.8), angleArc(Q(A), Q(B), Q(D), 26, GLD), angleArc(Q(A), Q(D), Q(C), 32, GLD),
      dot(Q(D), ACC, 3.5), txt(add(Q(A), [0, -10]), "A"), txt(add(Q(B), [-12, 8]), "B"), txt(add(Q(C), [12, 8]), "C"), txt(add(Q(D), [0, 16]), "D", ACC, 13),
      txt(add(Q(mid(A, B)), [-14, 0]), "10", DIM, 12), txt(add(Q(mid(D, C)), [0, 16]), "3", DIM, 12),
      cap(430, 270, "AB = 10, and the bisector of angle A meets BC at D with CD = 3 (drawn for one possible AC)." + MM(ok))
    ]);
  })();

  // 2018 AMC 12B #21: the 5-12-13 triangle with its circumcenter O, incenter I, and the circle
  // centered at M tangent to both legs and internally to the circumcircle.
  PROB["2018-amc-12b-21"] = (() => {
    const C = [0, 0], A = [12, 0], B = [0, 5], O = mid(A, B), R = 6.5, I = [2, 2], M = [4, 4], rm = 4;
    const ok = Math.abs(dist(O, M) - (R - rm)) < 1e-12 && Math.abs(dist(A, B) - 13) < 1e-12;
    const Q = fitQ([[O[0] - R, O[1] - R], [O[0] + R, O[1] + R]], 12, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O), R * k, FNT, 1.4), circ(Q(M), rm * k, GLD, 1.6), poly([A, B, C].map(Q), DIM, 2), rightAngle(Q(C), Q(A), Q(B), 9),
      poly([M, O, I].map(Q), ACC, 1.8, ACCS), dot(Q(O), ACC, 3), dot(Q(I), ACC, 3), dot(Q(M), GLD, 3.5),
      txt(add(Q(A), [10, 12]), "A"), txt(add(Q(B), [-10, -4]), "B"), txt(add(Q(C), [-10, 12]), "C"),
      txt(add(Q(O), [10, 10]), "O", ACC, 13), txt(add(Q(I), [-11, 4]), "I", ACC, 13), txt(add(Q(M), [0, -9]), "M", GLD, 13),
      txt(add(Q(mid(C, A)), [30, 14]), "12", DIM, 12), txt(add(Q(mid(C, B)), [-12, 4]), "5", DIM, 12), txt(add(Q(mid(A, B)), [6, -8]), "13", DIM, 12),
      cap(430, 270, "The 5-12-13 triangle with circumcenter O and incenter I; the circle centered at M touches both legs and the circumcircle." + MM(ok))
    ]);
  })();

  // 2017 AMC 12A #24: the cyclic ABCD with sides 3, 2, 6, 8, the points X, Y on BD, and the
  // constructed E (on AX, YE ∥ AD), F (on CX, EF ∥ AC) and G (the second point of CX on the circle).
  PROB["2017-amc-12a-24"] = (() => {
    const bd = Math.sqrt(51), B = [0, 0], D = [bd, 0];
    const third = (P, Qq, r1, r2, up) => { const d = dist(P, Qq), x = (r1 * r1 - r2 * r2 + d * d) / (2 * d), y = Math.sqrt(r1 * r1 - x * x), u = norm(sub(Qq, P)), v = perp(u);
      return add(add(P, mul(u, x)), mul(v, up ? y : -y)); };
    const A = third(B, D, 3, 8, true), C = third(B, D, 2, 6, false);
    const X = lerp(D, B, 1 / 4), Y = lerp(B, D, 11 / 36);
    const E = lineInt(A, X, Y, add(Y, sub(D, A))), F = lineInt(C, X, E, add(E, sub(C, A)));
    const O = K.circumcenterOf(A, B, D), R = dist(O, A);
    const dC = norm(sub(X, C)), tG = -2 * ((C[0] - O[0]) * dC[0] + (C[1] - O[1]) * dC[1]), G = add(C, mul(dC, tG));
    const ok = Math.abs(dist(O, C) - R) < 1e-9 && Math.abs(dist(X, F) * dist(X, G) - 17) < 1e-9 && Math.abs(dist(B, C) - 2) < 1e-9;
    const Q = fitQ([[O[0] - R, O[1] - R], [O[0] + R, O[1] + R], E, F], 16, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O), R * k, FNT, 1.4), poly([A, B, C, D].map(Q), DIM, 2), seg(Q(B), Q(D), DIM, 1.4),
      seg(Q(A), Q(E), FNT, 1.3), seg(Q(Y), Q(E), GLD, 1.5), seg(Q(C), Q(dist(C, F) > dist(C, G) ? F : G), FNT, 1.3), seg(Q(E), Q(F), GLD, 1.5),
      ...[X, Y, E, F, G].map(P => dot(Q(P), ACC, 3)),
      txt(add(Q(A), [0, -10]), "A"), txt(add(Q(B), [-12, 4]), "B"), txt(add(Q(C), [0, 16]), "C"), txt(add(Q(D), [12, 4]), "D"),
      txt(add(Q(X), [6, 15]), "X", ACC, 12.5), txt(add(Q(Y), [-4, 15]), "Y", ACC, 12.5), txt(add(Q(E), [-12, -4]), "E", ACC, 12.5),
      txt(add(Q(F), [12, 2]), "F", ACC, 12.5), txt(add(Q(G), [8, -8]), "G", ACC, 12.5),
      cap(430, 270, "ABCD inscribed in circle O with AB = 3, BC = 2, CD = 6, DA = 8; X and Y on BD, YE ∥ AD, EF ∥ AC (gold), and G on line CX and the circle." + MM(ok))
    ]);
  })();

  // 2017 AMC 12B #14: the ice cream seen from the side, a cut through the axis: the frustum
  // (bottom diameter 2, top diameter 4, height 4) with the cone of height 4 on top.
  PROB["2017-amc-12b-14"] = (() => {
    const P = [[-1, 0], [1, 0], [2, 4], [-2, 4]], T = [0, 8];
    const ok = Math.abs(dist(P[0], P[1]) - 2) < 1e-12 && Math.abs(dist(P[2], P[3]) - 4) < 1e-12 && T[1] - P[2][1] === 4;
    const Q = fitQ([[-2, 0], [2, 8]], 22, 430, 270);
    return wrap(430, 270, [
      poly(P.map(Q), DIM, 2, ACCS), poly([P[3], P[2], T].map(Q), GLD, 2, GLDS), seg(Q([0, 0]), Q(T), FNT, 1.2, "4 4"),
      txt(add(Q([0, 0]), [0, 16]), "2", DIM, 12), txt(add(Q([1, 4]), [0, -6]), "4", DIM, 12),
      txt(add(Q([0, 2]), [16, 4]), "h = 4", DIM, 12), txt(add(Q([0, 5.6]), [16, 4]), "h = 4", GLD, 12),
      txt(add(Q([0, 2.9]), [-26, 4]), "frustum", ACC, 11), txt(add(Q([0, 4.9]), [-24, 4]), "cone", GLD, 12),
      cap(430, 270, "A cut through the axis: the frustum (diameters 2 and 4, height 4) and the cone of height 4 standing on its top." + MM(ok))
    ]);
  })();

  // 2017 AMC 12B #24: ABCD with right angles at B and C, ABC ~ BCD, and E inside with ABC ~ CEB.
  PROB["2017-amc-12b-24"] = (() => {
    const x = 2 + Math.sqrt(5), A = [0, x], B = [0, 0], C = [1, 0], D = [1, 1 / x], E = [1 / (1 + x * x), x / (1 + x * x)];
    const sh = (P, Qq, R) => Math.abs((Qq[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Qq[1] - P[1])) / 2;
    const ok = Math.abs(sh(A, E, D) / sh(C, E, B) - 17) < 1e-9 && Math.abs((E[0] - B[0]) * (E[0] - C[0]) + (E[1] - B[1]) * (E[1] - C[1])) < 1e-12;
    const Q = fitQ([A, B, C, D], 24, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C, D].map(Q), DIM, 2), poly([C, E, B].map(Q), ACC, 1.6, ACCS), poly([A, E, D].map(Q), GLD, 1.6, GLDS),
      rightAngle(Q(B), Q(A), Q(C), 9), rightAngle(Q(C), Q(B), Q(D), 9), rightAngle(Q(E), Q(B), Q(C), 7),
      txt(add(Q(A), [-12, 4]), "A"), txt(add(Q(B), [-12, 10]), "B"), txt(add(Q(C), [12, 10]), "C"), txt(add(Q(D), [12, -2]), "D"), txt(add(Q(E), [10, -6]), "E", ACC, 12.5),
      cap(430, 270, "Right angles at B and C, triangle ABC ∼ BCD, and E inside with ABC ∼ CEB (blue); the area of AED (gold) is 17 times that of CEB." + MM(ok))
    ]);
  })();

  // 2016 AMC 12A #17: the square ABCD and the centers E, F, G, H of the outward equilateral triangles.
  PROB["2016-amc-12a-17"] = (() => {
    const A = [-0.5, -0.5], B = [0.5, -0.5], C = [0.5, 0.5], D = [-0.5, 0.5], h = Math.sqrt(3) / 2;
    const apex = (P, Qq) => { const m = mid(P, Qq); return add(m, mul(norm(m), h)); };
    const cen = (P, Qq) => { const T = apex(P, Qq); return [(P[0] + Qq[0] + T[0]) / 3, (P[1] + Qq[1] + T[1]) / 3]; };
    const sides = [[A, B], [B, C], [C, D], [D, A]], Ts = sides.map(([P, Qq]) => apex(P, Qq)), Cs = sides.map(([P, Qq]) => cen(P, Qq));
    const ok = Math.abs(dist(Cs[0], Cs[1]) ** 2 - (2 + Math.sqrt(3)) / 3) < 1e-12;
    const Q = fitQ(Ts, 22, 430, 270);
    return wrap(430, 270, [
      ...sides.map(([P, Qq], i) => poly([P, Qq, Ts[i]].map(Q), FNT, 1.3)), poly([A, B, C, D].map(Q), DIM, 2), poly(Cs.map(Q), ACC, 1.8, ACCS),
      ...Cs.map(P => dot(Q(P), ACC, 3)),
      txt(add(Q(A), [-10, 12]), "A"), txt(add(Q(B), [10, 12]), "B"), txt(add(Q(C), [10, -4]), "C"), txt(add(Q(D), [-10, -4]), "D"),
      ...["E", "F", "G", "H"].map((n, i) => txt(add(Q(Cs[i]), [[0, 16], [14, 4], [0, -8], [-14, 4]][i]), n, ACC, 12.5)),
      cap(430, 270, "The square ABCD with equilateral triangles on its sides, outside; E, F, G, H are their centers." + MM(ok))
    ]);
  })();

  // 2016 AMC 12B #13: Alice looks north and Bob looks west at the same airplane; they are 10 apart.
  // G is the point on the ground below the plane, h its altitude.
  PROB["2016-amc-12b-13"] = (() => {
    const { Pj } = projector([150, 200], 15, [1, 0.12], [0.62, -0.36]);
    const h = Math.sqrt(30), a = h * Math.sqrt(3), b = h / Math.sqrt(3);         // AG = h cot 30°, BG = h cot 60°
    const G = [0, 0, 0], Al = [0, -a, 0], Bo = [b, 0, 0], X = [0, 0, h];          // north = +y, east = +x
    const ok = Math.abs(Math.hypot(a, b) - 10) < 1e-9;
    return wrap(430, 270, [
      seg(Pj(Al), Pj(Bo), DIM, 1.6, "5 4"), seg(Pj(Al), Pj(G), DIM, 1.8), seg(Pj(Bo), Pj(G), DIM, 1.8), seg(Pj(G), Pj(X), FNT, 1.4, "4 4"),
      seg(Pj(Al), Pj(X), ACC, 1.8), seg(Pj(Bo), Pj(X), GLD, 1.8), dot(Pj(X), DIM, 4),
      txt(add(Pj(Al), [-16, 6]), "Alice"), txt(add(Pj(Bo), [18, 10]), "Bob"), txt(add(Pj(G), [10, 14]), "G"), txt(add(Pj(X), [0, -10]), "plane"),
      txt(add(mid(Pj(Al), Pj(Bo)), [6, 16]), "10", DIM, 12), txt(add(Pj(Al), [34, -27]), "30°", ACC, 11), txt(add(Pj(Bo), [-22, -14]), "60°", GLD, 12),
      cap(430, 270, "Alice looks due north and Bob due west at the same plane, at elevations 30° and 60°; they stand 10 miles apart, and G is the point below the plane." + MM(ok))
    ]);
  })();

  // 2016 AMC 12B #21: the unit square, the diagonal BD, and the first triangles D Q_i P_i.
  PROB["2016-amc-12b-21"] = (() => {
    const A = [0, 1], B = [1, 1], C = [1, 0], D = [0, 0];
    const qs = [1 / 2, 1 / 3, 1 / 4], Ps = qs.map(q => [q / (1 + q), q / (1 + q)]);
    const ok = Ps.every((P, i) => Math.abs(P[0] - 1 / (i + 3)) < 1e-12);
    const Q = fitQ([A, B, C, D], 26, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C, D].map(Q), DIM, 2), seg(Q(B), Q(D), DIM, 1.4),
      ...qs.map((q, i) => poly([D, [q, 0], Ps[i]].map(Q), i ? FNT : ACC, 1.5, i ? "none" : ACCS)),
      ...qs.map((q, i) => seg(Q(A), Q([q, 0]), FNT, 1.2)),
      ...qs.map((q, i) => txt(add(Q([q, 0]), [0, 16]), "Q" + "₁₂₃"[i], ACC, 12)), ...Ps.map((P, i) => txt(add(Q(P), [[-10, -8], [16, 10], [-16, -6]][i]), "P" + "₁₂₃"[i], ACC, 11.5)),
      txt(add(Q(A), [-12, -2]), "A"), txt(add(Q(B), [12, -2]), "B"), txt(add(Q(C), [12, 12]), "C"), txt(add(Q(D), [-12, 12]), "D"),
      cap(430, 270, "The unit square: Q₁ is the midpoint of CD, P₁ is where AQ₁ meets BD, Q₂ is the foot below P₁, and so on (first triangle shaded)." + MM(ok))
    ]);
  })();

  // 2015 AMC 12B #13: ABCD inscribed in a circle with ∠BAC = 70°, ∠ADB = 40°, AD = 4, BC = 6.
  PROB["2015-amc-12b-13"] = (() => {
    const R = 3 / Math.sin(rad(70)), at = d => [R * Math.cos(rad(90 - d)), R * Math.sin(rad(90 - d))];
    const arcAD = 2 * Math.asin(4 / (2 * R)) * 180 / Math.PI;
    const A = at(0), B = at(80), C = at(220), D = at(360 - arcAD), O = [0, 0];
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) * 180 / Math.PI;
    const ok = Math.abs(ang(B, A, C) - 70) < 1e-9 && Math.abs(ang(A, D, B) - 40) < 1e-9 && Math.abs(dist(A, D) - 4) < 1e-9 && Math.abs(dist(B, C) - 6) < 1e-9;
    const Q = fitQ([[-R, -R], [R, R]], 26, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O), R * k, FNT, 1.4), poly([A, B, C, D].map(Q), DIM, 2), seg(Q(A), Q(C), ACC, 1.6), seg(Q(B), Q(D), DIM, 1.3),
      angleArc(Q(A), Q(B), Q(C), 24, GLD), angleArc(Q(D), Q(A), Q(B), 24, GLD),
      ...[["A", A], ["B", B], ["C", C], ["D", D]].map(([n, P]) => txt(add(Q(P), mul(norm([P[0], -P[1]]), 15)), n)),
      txt(add(Q(A), [12, 32]), "70°", GLD, 11.5), txt(add(Q(D), [30, 2]), "40°", GLD, 11.5),
      txt(add(Q(mid(A, D)), [-14, -2]), "4", DIM, 12), txt(add(Q(mid(B, C)), [14, 4]), "6", DIM, 12),
      cap(430, 270, "ABCD inscribed in a circle with ∠BAC = 70°, ∠ADB = 40°, AD = 4 and BC = 6." + MM(ok))
    ]);
  })();

  // 2015 AMC 12B #14: the circle of radius 2 about A and the equilateral triangle of side 4 with a vertex at A.
  PROB["2015-amc-12b-14"] = (() => {
    const A = [0, 0], B = [4, 0], C = [2, 2 * Math.sqrt(3)];
    const ok = Math.abs(dist(A, C) - 4) < 1e-12 && 2 < 2 * Math.sqrt(3);
    const Q = fitQ([[-2, -2], [4, 2 * Math.sqrt(3)]], 22, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(A), 2 * k, ACC, 1.8, ACCS), poly([A, B, C].map(Q), GLD, 2, GLDS), dot(Q(A), DIM, 3),
      txt(add(Q(A), [-12, 4]), "A"), txt(add(Q(mid(A, B)), [6, 16]), "4", DIM, 12), txt(add(Q([-1, 0]), [0, -6]), "2", ACC, 12), seg(Q(A), Q([-2, 0]), ACC, 1.2, "4 4"),
      cap(430, 270, "A circle of radius 2 centered at A and an equilateral triangle of side 4 with a vertex at A." + MM(ok))
    ]);
  })();

  // 2015 AMC 12B #16: the regular hexagon of side 6 folded up into a pyramid with lateral edges 8.
  PROB["2015-amc-12b-16"] = (() => {
    const { Pj, view } = projector([200, 196], 17, [1, 0.12], [0.62, -0.36]);
    const H = Math.sqrt(64 - 36), V = { T: [0, 0, H] };
    for (let i = 0; i < 6; i++) V["V" + i] = [6 * Math.cos(rad(60 * i)), 6 * Math.sin(rad(60 * i)), 0];
    const base = [0, 1, 2, 3, 4, 5].map(i => "V" + i), faces = [base, ...[0, 1, 2, 3, 4, 5].map(i => ["T", "V" + i, "V" + ((i + 1) % 6)])];
    const ok = Math.abs(Math.hypot(6, H) - 8) < 1e-12;
    return wrap(430, 270, [
      ...solidEdges(V, faces, view, Pj),
      txt(add(Pj(V.T), [0, -10]), "apex"), txt(add(mid(Pj(V.V5), Pj(V.V0)), [12, 12]), "6", DIM, 12), txt(add(mid(Pj(V.T), Pj(V.V0)), [12, -2]), "8", DIM, 12),
      cap(430, 270, "The pyramid on the regular hexagon of side 6, with every lateral edge 8 (the isosceles triangles folded up)." + MM(ok))
    ]);
  })();

  // 2015 AMC 12B #24: four circles through P and Q (PQ = 48); the centers lie on the perpendicular
  // bisector of PQ through its midpoint R. Signed positions: A at 57, B at 96; C at -7, D at 32.
  PROB["2015-amc-12b-24"] = (() => {
    const R = [0, 0], P = [-24, 0], Qp = [24, 0], cs = { A: 57, B: 96, C: -7, D: 32 };
    const ctr = n => [0, cs[n]], rad2 = n => Math.hypot(24, cs[n]);
    const ok = Math.abs(rad2("A") / rad2("B") - 5 / 8) < 1e-12 && Math.abs(rad2("C") / rad2("D") - 5 / 8) < 1e-12;
    const Q = fitQ([[-110, -110], [110, 200]], 10, 430, 270), k = Q.k;
    const col = { A: ACC, B: ACC, C: GLD, D: GLD };
    return wrap(430, 270, [
      ...["A", "B", "C", "D"].map(n => circ(Q(ctr(n)), rad2(n) * k, col[n], 1.3)),
      seg(Q([0, -110]), Q([0, 200]), FNT, 1.1, "4 4"), seg(Q(P), Q(Qp), DIM, 1.8),
      ...["A", "B", "C", "D"].map(n => dot(Q(ctr(n)), col[n], 3)), dot(Q(R), DIM, 3),
      ...["A", "B", "C", "D"].map(n => txt(add(Q(ctr(n)), [10, 4]), n, col[n], 12.5)),
      txt(add(Q(P), [-10, 4]), "P"), txt(add(Q(Qp), [10, 4]), "Q"), txt(add(Q(R), [-10, 14]), "R"),
      cap(430, 270, "Four circles through P and Q, PQ = 48; their centers A, B, C, D lie on the perpendicular bisector of PQ through its midpoint R." + MM(ok))
    ]);
  })();

  // 2014 AMC 12A #10: three congruent isosceles triangles on the sides of the unit equilateral triangle.
  PROB["2014-amc-12a-10"] = (() => {
    const A = [0, 0], B = [1, 0], C = [0.5, Math.sqrt(3) / 2], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const h = Math.sqrt(3) / 6, apex = (X, Y) => { const m = mid(X, Y); return add(m, mul(norm(sub(m, G)), h)); };
    const T = [apex(A, B), apex(B, C), apex(C, A)];
    const area = (X, Y, Z) => Math.abs((Y[0] - X[0]) * (Z[1] - X[1]) - (Z[0] - X[0]) * (Y[1] - X[1])) / 2;
    const ok = Math.abs(area(A, B, T[0]) * 3 - area(A, B, C)) < 1e-12;
    const Q = fitQ([A, B, C, ...T], 24, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), poly([A, B, T[0]].map(Q), ACC, 1.6, ACCS), poly([B, C, T[1]].map(Q), ACC, 1.6, ACCS), poly([C, A, T[2]].map(Q), ACC, 1.6, ACCS),
      txt(add(Q(mid(A, B)), [0, -8]), "1", DIM, 12),
      cap(430, 270, "Three congruent isosceles triangles (blue) on the sides of an equilateral triangle of side 1, together as large as it." + MM(ok))
    ]);
  })();

  // 2014 AMC 12A #12: two circles meeting at A and B, the common chord cutting a 30° arc on one and a 60° arc on the other.
  PROB["2014-amc-12a-12"] = (() => {
    const c = 1, r1 = c / (2 * Math.sin(rad(15))), r2 = c / (2 * Math.sin(rad(30)));
    const A = [0, c / 2], B = [0, -c / 2], O1 = [-Math.sqrt(r1 * r1 - c * c / 4), 0], O2 = [-Math.sqrt(r2 * r2 - c * c / 4), 0];
    const ok = Math.abs(dist(O1, A) - r1) < 1e-12 && Math.abs(dist(O2, A) - r2) < 1e-12;
    const Q = fitQ([[O1[0] - r1, -r1], [O2[0] + r2, r1]], 12, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O1), r1 * k, DIM, 1.6), circ(Q(O2), r2 * k, ACC, 1.6), seg(Q(A), Q(B), GLD, 1.8),
      seg(Q(O1), Q(A), FNT, 1.1, "4 4"), seg(Q(O1), Q(B), FNT, 1.1, "4 4"), seg(Q(O2), Q(A), FNT, 1.1, "4 4"), seg(Q(O2), Q(B), FNT, 1.1, "4 4"),
      dot(Q(A), GLD, 3), dot(Q(B), GLD, 3), txt(add(Q(A), [8, -6]), "A", GLD, 12.5), txt(add(Q(B), [8, 12]), "B", GLD, 12.5),
      txt(add(Q(O1), [-10, 4]), "30°", DIM, 11), txt(add(Q(O2), [-10, 4]), "60°", ACC, 11),
      cap(430, 270, "Two circles meeting at A and B; the minor arc AB is 30° on the larger circle and 60° on the smaller." + MM(ok))
    ]);
  })();

  // 2014 AMC 12A #20: angle BAC = 40°, AB = 10, AC = 6, with D on AB and E on AC and the path B-E-D-C
  // drawn for one choice of D and E.
  PROB["2014-amc-12a-20"] = (() => {
    const A = [0, 0], B = [10, 0], C = [6 * Math.cos(rad(40)), 6 * Math.sin(rad(40))], D = [4.2, 0], E = mul(norm(C), 3.4);
    const ok = Math.abs(dist(A, C) - 6) < 1e-12 && Math.abs(Math.atan2(C[1], C[0]) * 180 / Math.PI - 40) < 1e-9;
    const Q = fitQ([A, B, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), pline([B, E, D, C].map(Q), ACC, 1.8), angleArc(Q(A), Q(B), Q(C), 30, GLD),
      dot(Q(D), ACC, 3), dot(Q(E), ACC, 3),
      txt(add(Q(A), [-12, 6]), "A"), txt(add(Q(B), [12, 6]), "B"), txt(add(Q(C), [0, -10]), "C"),
      txt(add(Q(D), [0, 16]), "D", ACC, 12.5), txt(add(Q(E), [-12, -4]), "E", ACC, 12.5), txt(add(Q(A), [44, -10]), "40°", GLD, 11.5),
      txt(add(Q(mid(A, B)), [0, 16]), "10", DIM, 12), txt(add(Q(mid(A, C)), [-12, -4]), "6", DIM, 12),
      cap(430, 270, "∠BAC = 40°, AB = 10, AC = 6, with D on AB and E on AC; the path B–E–D–C (blue) is drawn for one choice of D and E." + MM(ok))
    ]);
  })();

  // 2014 AMC 12B #24: the cyclic pentagon with sides 3, 10, 3, 10, 14 and its five diagonals.
  PROB["2014-amc-12b-24"] = (() => {
    const sides = [3, 10, 3, 10, 14], arc = R => sides.reduce((t, x) => t + 2 * Math.asin(x / (2 * R)), 0) - 2 * Math.PI;
    let lo = 7.0001, hi = 100; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (arc(m) > 0) lo = m; else hi = m; }
    const R = (lo + hi) / 2; let t = Math.PI / 2 + Math.asin(7 / R); const P = [];
    sides.forEach(x => { P.push([R * Math.cos(t), R * Math.sin(t)]); t -= 2 * Math.asin(x / (2 * R)); });
    const [A, B, C, D, E] = P, diag = dist(A, C) + dist(B, D) + dist(C, E) + dist(A, D) + dist(B, E);
    const ok = Math.abs(diag - 385 / 6) < 1e-6 && Math.abs(dist(E, A) - 14) < 1e-6;
    const Q = fitQ([[-R, -R], [R, R]], 22, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q([0, 0]), R * k, FNT, 1.3), poly(P.map(Q), DIM, 2),
      ...[[A, C], [B, D], [C, E], [A, D], [B, E]].map(([X, Y]) => seg(Q(X), Q(Y), ACC, 1.3)),
      ...[["A", A], ["B", B], ["C", C], ["D", D], ["E", E]].map(([n, X]) => txt(add(Q(X), mul(norm([X[0], -X[1]]), 14)), n)),
      ...[[A, B, "3"], [B, C, "10"], [C, D, "3"], [D, E, "10"], [E, A, "14"]].map(([X, Y, l]) => txt(add(Q(mid(X, Y)), mul(norm([(X[0] + Y[0]) / 2, -(X[1] + Y[1]) / 2]), 12)), l, DIM, 11.5)),
      cap(430, 270, "The pentagon ABCDE inscribed in a circle with AB = CD = 3, BC = DE = 10 and AE = 14, and its five diagonals (blue)." + MM(ok))
    ]);
  })();

  // 2013 AMC 12A #23: the square of side √3 + 1, P on AC with AP = √2, and the square after the
  // quarter turn about P (dashed).
  PROB["2013-amc-12a-23"] = (() => {
    const sd = Math.sqrt(3) + 1, A = [0, 0], B = [sd, 0], C = [sd, sd], D = [0, sd], P = [1, 1];
    const turn = X => add(P, rotv(sub(X, P), Math.PI / 2)), S2 = [A, B, C, D].map(turn);
    const ok = Math.abs(dist(A, P) - Math.sqrt(2)) < 1e-12 && Math.abs(dist(P, C) - Math.sqrt(6)) < 1e-12;
    const Q = fitQ([A, B, C, D, ...S2], 22, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C, D].map(Q), DIM, 2), poly(S2.map(Q), ACC, 1.6, "none", "5 4"), seg(Q(A), Q(C), FNT, 1.2), dot(Q(P), GLD, 3.5),
      txt(add(Q(A), [-10, 12]), "A"), txt(add(Q(B), [10, 12]), "B"), txt(add(Q(C), [10, -4]), "C"), txt(add(Q(D), [-6, -8]), "D"),
      txt(add(Q(P), [12, 10]), "P", GLD, 12.5), txt(add(Q(mid(A, P)), [10, 6]), "√2", GLD, 11.5),
      cap(430, 270, "The square ABCD of side √3 + 1, the point P on AC with AP = √2, and the square after turning 90° counterclockwise about P (dashed)." + MM(ok))
    ]);
  })();

  // 2013 AMC 12B #16: an equiangular pentagon (sides not all equal) and the star formed by extending its sides.
  PROB["2013-amc-12b-16"] = (() => {
    // equiangular: side directions turn by 72°; choose sides that close: a + b w + c w^2 + d w^3 + e w^4 = 0
    const w = k => [Math.cos(rad(72 * k)), Math.sin(rad(72 * k))];
    const a = 0.24, b = 0.18, c = 0.22;
    // solve for d, e so the polygon closes
    const S = add(add(mul(w(0), a), mul(w(1), b)), mul(w(2), c));
    const det = w(3)[0] * w(4)[1] - w(3)[1] * w(4)[0];
    const d = (-S[0] * w(4)[1] + S[1] * w(4)[0]) / det, e = (-w(3)[0] * S[1] + w(3)[1] * S[0]) / det;
    const L = [a, b, c, d, e], V = [[0, 0]];
    for (let k = 0; k < 4; k++) V.push(add(V[k], mul(w(k), L[k])));
    const T = V.map((X, k) => lineInt(V[(k + 4) % 5], X, V[(k + 1) % 5], V[(k + 2) % 5]));   // tip beyond side k
    const ok = L.every(x => x > 0) && Math.abs(dist(V[4], V[0]) - e) < 1e-9;
    const Q = fitQ(T, 18, 430, 270), star = [];
    for (let k = 0; k < 5; k++) star.push(V[k], T[k]);
    return wrap(430, 270, [
      poly(star.map(Q), ACC, 1.6, ACCS), poly(V.map(Q), DIM, 2),
      cap(430, 270, "An equiangular pentagon (all angles 108°, sides not all equal) and the five-pointed star made by extending its sides (blue)." + MM(ok))
    ]);
  })();

  // 2013 AMC 12B #24: AC = 2, M the midpoint of AC, CN the bisector of angle C, X = BM ∩ CN, and
  // triangle BXN equilateral (angle C = 2γ with sin 2γ sin 60° = sin²(60° − γ)).
  PROB["2013-amc-12b-24"] = (() => {
    let lo = 0.05, hi = 1.0; const F = g => Math.sin(2 * g) * Math.sin(Math.PI / 3) - Math.sin(Math.PI / 3 - g) ** 2;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (F(lo) * F(m) <= 0) hi = m; else lo = m; }
    const g = (lo + hi) / 2, C = [0, 0], A = [2, 0], M = [1, 0];
    const BC = 2 * Math.sin(Math.PI / 3 - g) / Math.sin(2 * Math.PI / 3 - g), B = [BC * Math.cos(2 * g), BC * Math.sin(2 * g)];
    const N = lineInt(A, B, C, [Math.cos(g), Math.sin(g)]), X = lineInt(B, M, C, N);
    const ok = Math.abs(dist(B, X) - dist(X, N)) < 1e-9 && Math.abs(dist(B, N) - dist(B, X)) < 1e-9;
    const Q = fitQ([A, B, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), seg(Q(B), Q(M), FNT, 1.4), seg(Q(C), Q(N), FNT, 1.4), poly([B, X, N].map(Q), ACC, 1.8, ACCS),
      txt(add(Q(A), [12, 6]), "A"), txt(add(Q(B), [0, -10]), "B"), txt(add(Q(C), [-12, 6]), "C"), txt(add(Q(M), [0, 16]), "M"),
      txt(add(Q(N), [10, -6]), "N", ACC, 12.5), txt(add(Q(X), [-4, 16]), "X", ACC, 12.5), txt(add(Q(mid(C, M)), [0, 16]), "1", DIM, 11.5), txt(add(Q(mid(M, A)), [0, 16]), "1", DIM, 11.5),
      cap(430, 270, "AC = 2 with midpoint M; the median BM and the bisector CN meet at X, and triangle BXN (blue) is equilateral." + MM(ok))
    ]);
  })();

  // 2012 AMC 12A #16: circle C1 centered at O on circle C2; they meet at X and Y; Z on C2 outside C1.
  PROB["2012-amc-12a-16"] = (() => {
    const r = Math.sqrt(30), cz = 79 / 121, XY = 20 * r / 11, R2 = XY / (2 * Math.sqrt(1 - cz * cz));   // C2's radius from XY and angle Z
    const O2 = [0, 0], O = [0, R2];                                                                       // O on C2
    const half = Math.asin(XY / (2 * R2)), X = [R2 * Math.sin(2 * Math.asin(r / (2 * R2))), R2 * Math.cos(2 * Math.asin(r / (2 * R2)))], Y = [-X[0], X[1]];
    // Z on C2 with ZX = 13 and ZY = 7: search the lower arc
    let best = null, be = 1e9; for (let i = 0; i <= 20000; i++) { const t = Math.PI + 2 * Math.PI * i / 20000; const Z = [R2 * Math.sin(t), R2 * Math.cos(t)]; const e = Math.abs(dist(Z, X) - 13) + Math.abs(dist(Z, Y) - 7); if (e < be) { be = e; best = Z; } }
    const Z = best, ok = Math.abs(dist(O, X) - r) < 1e-9 && Math.abs(dist(Z, O) - 11) < 0.05 && be < 0.05 && half > 0;
    const Q = fitQ([[-R2, -R2], [R2, R2 + r]], 14, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O2), R2 * k, DIM, 1.5), circ(Q(O), r * k, ACC, 1.5), seg(Q(Z), Q(X), GLD, 1.4), seg(Q(Z), Q(Y), GLD, 1.4), seg(Q(Z), Q(O), GLD, 1.4),
      dot(Q(O), ACC, 3), dot(Q(X), DIM, 3), dot(Q(Y), DIM, 3), dot(Q(Z), GLD, 3),
      txt(add(Q(O), [0, -10]), "O", ACC, 12.5), txt(add(Q(X), [12, 2]), "X"), txt(add(Q(Y), [-12, 2]), "Y"), txt(add(Q(Z), [0, 16]), "Z", GLD, 12.5),
      txt(add(Q(mid(Z, X)), [10, 4]), "13", GLD, 11.5), txt(add(Q(mid(Z, Y)), [-10, 4]), "7", GLD, 11.5), txt(add(Q(mid(Z, O)), [8, 0]), "11", GLD, 11.5),
      txt(add(Q([R2 * 0.72, -R2 * 0.72]), [10, 10]), "C₂", DIM, 12), txt(add(Q([r * 0.8, R2 + r * 0.6]), [8, 0]), "C₁", ACC, 12),
      cap(430, 270, "Circle C₁ is centered at O on circle C₂; they meet at X and Y, and Z on C₂ outside C₁ has ZX = 13, ZO = 11, ZY = 7." + MM(ok))
    ]);
  })();

  // 2012 AMC 12A #18: the 25-26-27 triangle and its incenter I.
  PROB["2012-amc-12a-18"] = (() => {
    const a = 25, b = 26, c = 27, B = [0, 0], C = [a, 0], xA = (c * c - b * b + a * a) / (2 * a), A = [xA, Math.sqrt(c * c - xA * xA)];
    const I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)];
    const ok = Math.abs(dist(B, I) - 15) < 1e-9;
    const Q = fitQ([A, B, C], 30, 430, 270), k = Q.k;
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), circ(Q(I), I[1] * k, FNT, 1.3), seg(Q(B), Q(I), ACC, 1.8), dot(Q(I), ACC, 3.5),
      txt(add(Q(A), [0, -10]), "A"), txt(add(Q(B), [-12, 8]), "B"), txt(add(Q(C), [12, 8]), "C"), txt(add(Q(I), [10, -6]), "I", ACC, 12.5),
      txt(add(Q(mid(A, B)), [-14, 0]), "27", DIM, 12), txt(add(Q(mid(A, C)), [14, 0]), "26", DIM, 12), txt(add(Q(mid(B, C)), [0, 16]), "25", DIM, 12),
      cap(430, 270, "The triangle with AB = 27, AC = 26, BC = 25 and its incenter I." + MM(ok))
    ]);
  })();

  // 2012 AMC 12A #22: the cube with, on each visible face, the six segments joining midpoints of its edges.
  PROB["2012-amc-12a-22"] = (() => {
    const { Pj, view } = projector([150, 230], 110, [1, 0.12], [0.62, -0.36]);
    const V = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
    const faces = [["A", "B", "C", "D"], ["E", "F", "G", "H"], ["A", "B", "F", "E"], ["B", "C", "G", "F"], ["C", "D", "H", "G"], ["D", "A", "E", "H"]];
    const m = (X, Y) => [0, 1, 2].map(i => (V[X][i] + V[Y][i]) / 2);
    const vis = [["E", "F", "G", "H"], ["A", "B", "F", "E"], ["B", "C", "G", "F"]];   // top, front, right
    const segsOn = f => { const M = [m(f[0], f[1]), m(f[1], f[2]), m(f[2], f[3]), m(f[3], f[0])], out = [];
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) out.push(seg(Pj(M[i]), Pj(M[j]), ACC, 1.5)); return out; };
    const ok = vis.every(f => f.length === 4);
    return wrap(430, 270, [
      ...solidEdges(V, faces, view, Pj), ...vis.flatMap(segsOn),
      cap(430, 270, "The cube with, on each face, all six segments joining midpoints of its edges (shown on the three visible faces)." + MM(ok))
    ]);
  })();

  // 2011 AMC 12A #13: triangle ABC (12, 24, 18), its incenter I, and the parallel to BC through I.
  PROB["2011-amc-12a-13"] = (() => {
    const a = 24, b = 18, c = 12, B = [0, 0], C = [a, 0], xA = (c * c - b * b + a * a) / (2 * a), A = [xA, Math.sqrt(c * c - xA * xA)];
    const I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)];
    const M = lineInt(A, B, I, add(I, [1, 0])), N = lineInt(A, C, I, add(I, [1, 0]));
    const ok = Math.abs(dist(A, M) + dist(M, N) + dist(N, A) - 30) < 1e-9;
    const Q = fitQ([A, B, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), seg(Q(M), Q(N), ACC, 1.8), seg(Q(B), Q(I), FNT, 1.2, "4 4"), seg(Q(C), Q(I), FNT, 1.2, "4 4"), dot(Q(I), ACC, 3.5),
      txt(add(Q(A), [0, -10]), "A"), txt(add(Q(B), [-12, 8]), "B"), txt(add(Q(C), [12, 8]), "C"), txt(add(Q(I), [0, 16]), "I", ACC, 12.5),
      txt(add(Q(M), [-12, 0]), "M", ACC, 12.5), txt(add(Q(N), [12, 0]), "N", ACC, 12.5),
      txt(add(Q(lerp(A, B, 0.75)), [-14, 0]), "12", DIM, 12), txt(add(Q(mid(A, C)), [14, -4]), "18", DIM, 12), txt(add(Q(mid(B, C)), [0, 16]), "24", DIM, 12),
      cap(430, 270, "Triangle ABC with AB = 12, BC = 24, AC = 18; the line through the incenter I parallel to BC meets AB at M and AC at N." + MM(ok))
    ]);
  })();

  // 2011 AMC 12A #15: the cut through the apex perpendicular to two opposite base edges: the pyramid's
  // cross-section is a triangle of height 6 and the hemisphere's is a half disk of radius 2 touching both slants.
  PROB["2011-amc-12a-15"] = (() => {
    const x = 3 / Math.SQRT2, L = [-x, 0], R = [x, 0], T = [0, 6], O = [0, 0];
    const dl = Math.abs(6 * x) / Math.hypot(6, x), ok = Math.abs(dl - 2) < 1e-12;
    const Q = fitQ([L, R, T, [-2, 0], [2, 0]], 22, 430, 270), k = Q.k;
    const arc = Array.from({ length: 61 }, (_, i) => Q([2 * Math.cos(Math.PI * i / 60), 2 * Math.sin(Math.PI * i / 60)]));
    return wrap(430, 270, [
      poly([L, R, T].map(Q), DIM, 2), pline(arc, ACC, 1.8), seg(Q(O), Q(T), FNT, 1.2, "4 4"), dot(Q(O), DIM, 3),
      txt(add(Q(T), [12, 8]), "apex"), txt(add(Q(mid(O, T)), [10, 0]), "6", DIM, 12), txt(add(Q([1, 0]), [0, 14]), "2", ACC, 12),
      cap(430, 270, "A cut through the apex perpendicular to two opposite base edges: the pyramid of height 6 and the hemisphere of radius 2 touching its faces." + MM(ok))
    ]);
  })();

  // 2011 AMC 12A #17: circles of radii 1, 2, 3 mutually externally tangent, and the triangle of tangency points.
  PROB["2011-amc-12a-17"] = (() => {
    const O1 = [0, 0], O2 = [3, 0], O3 = [0, 4], r = [1, 2, 3];
    const T12 = lerp(O1, O2, 1 / 3), T13 = lerp(O1, O3, 1 / 4), T23 = lerp(O2, O3, 2 / 5);
    const area = (P, Qq, R) => Math.abs((Qq[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Qq[1] - P[1])) / 2;
    const ok = Math.abs(area(T12, T13, T23) - 1.2) < 1e-12;
    const Q = fitQ([[-3, -3], [5, 7]], 12, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q(O1), k, DIM, 1.5), circ(Q(O2), 2 * k, DIM, 1.5), circ(Q(O3), 3 * k, DIM, 1.5), poly([T12, T13, T23].map(Q), ACC, 1.8, ACCS),
      txt(Q(O1), "1", DIM, 12), txt(Q(O2), "2", DIM, 12), txt(Q(O3), "3", DIM, 12),
      cap(430, 270, "Circles of radii 1, 2 and 3, each tangent to the other two, and the triangle (blue) formed by the three points of tangency." + MM(ok))
    ]);
  })();

  // 2011 AMC 12B #20: the 13-14-15 triangle, the midpoints D, E, F, and the circumcircles of BDE and CEF,
  // which meet again at X.
  PROB["2011-amc-12b-20"] = (() => {
    const B = [0, 0], C = [14, 0], A = [5, 12], D = mid(A, B), E = mid(B, C), F = mid(A, C);
    const c1 = K.circumcenterOf(B, D, E), c2 = K.circumcenterOf(C, E, F), r1 = dist(c1, B), r2 = dist(c2, C);
    const d = sub(c2, c1), t = ((E[0] - c1[0]) * d[0] + (E[1] - c1[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]), X = sub(mul(add(c1, mul(d, t)), 2), E);   // E reflected in the line of centers
    const ok = Math.abs(dist(X, c1) - r1) < 1e-9 && Math.abs(dist(X, c2) - r2) < 1e-9 && Math.abs(dist(X, A) - dist(X, B)) < 1e-9;
    const Q = fitQ([A, B, C, [c1[0] - r1, c1[1] - r1], [c1[0] + r1, c1[1] + r1], [c2[0] - r2, c2[1] - r2], [c2[0] + r2, c2[1] + r2], [A[0], A[1] + 1.2]], 14, 430, 270), k = Q.k;
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), circ(Q(c1), r1 * k, ACC, 1.4), circ(Q(c2), r2 * k, GLD, 1.4), poly([D, E, F].map(Q), FNT, 1.2, "none", "4 4"),
      dot(Q(X), DIM, 3.5), txt(add(Q(X), [10, -4]), "X"),
      txt(add(Q(A), [0, -10]), "A"), txt(add(Q(B), [-12, 8]), "B"), txt(add(Q(C), [12, 8]), "C"),
      txt(add(Q(D), [-12, 0]), "D"), txt(add(Q(E), [0, 16]), "E"), txt(add(Q(F), [12, 0]), "F"),
      cap(430, 270, "Triangle ABC with sides 13, 14, 15, the midpoints D, E, F, and the circumcircles of BDE (blue) and CEF (gold), which meet again at X." + MM(ok))
    ]);
  })();

  // 2010 AMC 12B #22: the cyclic quadrilateral with AB = 6, BC = 7, CD = 12, DA = 14 (so BC·CD = AB·DA),
  // the one giving the largest BD.
  PROB["2010-amc-12b-22"] = (() => {
    const sides = [6, 7, 12, 14], arc = R => sides.reduce((t, x) => t + 2 * Math.asin(Math.min(1, x / (2 * R))), 0) - 2 * Math.PI;
    let lo = 7.0001, hi = 200; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (arc(m) > 0) lo = m; else hi = m; }
    const R = (lo + hi) / 2; let t = Math.PI * 0.75; const P = [];
    sides.forEach(x => { P.push([R * Math.cos(t), R * Math.sin(t)]); t -= 2 * Math.asin(x / (2 * R)); });
    const [A, B, C, D] = P, ok = Math.abs(dist(B, D) ** 2 - 212.5) < 1e-6 && Math.abs(dist(D, A) - 14) < 1e-6;
    const Q = fitQ([[-R, -R], [R, R]], 28, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q([0, 0]), R * k, FNT, 1.3), poly(P.map(Q), DIM, 2), seg(Q(B), Q(D), ACC, 1.8),
      ...[["A", A], ["B", B], ["C", C], ["D", D]].map(([n, X]) => txt(add(Q(X), mul(norm([X[0], -X[1]]), 14)), n)),
      ...[[A, B, "6"], [B, C, "7"], [C, D, "12"], [D, A, "14"]].map(([X, Y, l]) => txt(add(Q(mid(X, Y)), mul(norm([(X[0] + Y[0]) / 2, -(X[1] + Y[1]) / 2]), 12)), l, DIM, 11.5)),
      cap(430, 270, "A cyclic quadrilateral with distinct integer sides and BC·CD = AB·DA: here AB = 6, BC = 7, CD = 12, DA = 14, with the diagonal BD (blue)." + MM(ok))
    ]);
  })();

  // 2009 AMC 12A #22: the regular octahedron (side 1) and the plane through its center parallel to two
  // opposite faces, which cuts it in a regular hexagon through six edge midpoints.
  PROB["2009-amc-12a-22"] = (() => {
    const { Pj, view } = projector([215, 135], 125, [0.95, 0.38], [-0.42, 0.3]);
    const u = Math.SQRT1_2, V = { P: [u, 0, 0], N: [-u, 0, 0], Q: [0, u, 0], S: [0, -u, 0], T: [0, 0, u], B: [0, 0, -u] };
    const faces = [["P", "Q", "T"], ["Q", "N", "T"], ["N", "S", "T"], ["S", "P", "T"], ["P", "Q", "B"], ["Q", "N", "B"], ["N", "S", "B"], ["S", "P", "B"]];
    const m = (X, Y) => [0, 1, 2].map(i => (V[X][i] + V[Y][i]) / 2);
    const hex = [m("P", "S"), m("P", "B"), m("Q", "B"), m("Q", "N"), m("N", "T"), m("S", "T")];   // all on x + y + z = 0, parallel to faces PQT and NSB
    const ok = Math.abs(dist(V.P, V.Q) - 1) < 1e-12 && hex.every(h => Math.abs(h[0] + h[1] + h[2]) < 1e-12);
    return wrap(430, 270, [
      ...solidEdges(V, faces, view, Pj), poly(hex.map(Pj), ACC, 1.6, ACCS),
      cap(430, 270, "A regular octahedron of side 1 and the plane through its center parallel to two opposite faces; the cut (blue) is a regular hexagon." + MM(ok))
    ]);
  })();

  // 2009 AMC 12B #13: AB = 13, AC = 15, altitude 12 to line BC; B can be on either side of the foot D.
  PROB["2009-amc-12b-13"] = (() => {
    const D = [0, 0], A = [0, 12], C = [9, 0], B1 = [-5, 0], B2 = [5, 0];
    const ok = Math.abs(dist(A, B1) - 13) < 1e-12 && Math.abs(dist(A, C) - 15) < 1e-12 && Math.abs(dist(A, B2) - 13) < 1e-12;
    const Q = fitQ([A, B1, C], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B1, C].map(Q), DIM, 2), seg(Q(A), Q(B2), ACC, 1.6, "5 4"), seg(Q(A), Q(D), FNT, 1.4, "4 4"), rightAngle(Q(D), Q(A), Q(C), 9),
      txt(add(Q(A), [0, -10]), "A"), txt(add(Q(B1), [-12, 8]), "B"), txt(add(Q(B2), [6, 16]), "B′", ACC, 12.5), txt(add(Q(C), [12, 8]), "C"), txt(add(Q(D), [-8, 16]), "D", FNT, 12),
      txt(add(Q(mid(A, B1)), [-14, 0]), "13", DIM, 12), txt(add(Q(mid(A, C)), [14, 0]), "15", DIM, 12), txt(add(Q(mid(A, D)), [-10, 0]), "12", FNT, 12),
      cap(430, 270, "AB = 13, AC = 15 and the altitude AD = 12; B may lie on either side of D (the second position B′ dashed)." + MM(ok))
    ]);
  })();

  // 2009 AMC 12B #16: trapezoid ABCD with AD ∥ BC, BD = 1, ∠DBA = 23°, ∠BDC = 46°, BC : AD = 9 : 5.
  PROB["2009-amc-12b-16"] = (() => {
    // E = intersection of BA and CD; triangle BDE is isosceles with DE = BD = 1, CE = 9/5.
    const B = [0, 0], D = [Math.cos(rad(40)), Math.sin(rad(40))];
    const dirBA = [Math.cos(rad(63)), Math.sin(rad(63))];                      // BA turned 23° from BD
    const E = add(B, mul(dirBA, 2 * Math.cos(rad(23))));                       // BE = 2 cos 23° (isosceles BDE)
    const C = add(E, mul(norm(sub(D, E)), 9 / 5)), A = lineInt(B, E, D, add(D, sub(C, B)));
    const ang = (X, V, Y) => Math.acos(((X[0] - V[0]) * (Y[0] - V[0]) + (X[1] - V[1]) * (Y[1] - V[1])) / (dist(X, V) * dist(Y, V))) * 180 / Math.PI;
    const ok = Math.abs(ang(D, B, A) - 23) < 1e-6 && Math.abs(ang(B, D, C) - 46) < 1e-6 && Math.abs(dist(B, C) / dist(A, D) - 1.8) < 1e-6 && Math.abs(dist(C, D) - 0.8) < 1e-9;
    const Q = fitQ([A, B, C, D], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C, D].map(Q), DIM, 2), seg(Q(B), Q(D), ACC, 1.6), angleArc(Q(B), Q(D), Q(A), 30, GLD), angleArc(Q(D), Q(B), Q(C), 26, GLD),
      txt(add(Q(A), [0, -10]), "A"), txt(add(Q(B), [-12, 6]), "B"), txt(add(Q(C), [12, 6]), "C"), txt(add(Q(D), [10, -8]), "D"),
      txt(add(Q(B), [42, -26]), "23°", GLD, 11), txt(add(Q(D), [6, 30]), "46°", GLD, 11), txt(add(Q(mid(B, D)), [10, 8]), "1", ACC, 12),
      cap(430, 270, "Trapezoid ABCD with AD ∥ BC, BD = 1, ∠DBA = 23°, ∠BDC = 46° and BC : AD = 9 : 5." + MM(ok))
    ]);
  })();

  // 2008 AMC 12A #20: the 3-4-5 triangle, the bisector CD of the right angle, and the incircles of ADC and BCD.
  PROB["2008-amc-12a-20"] = (() => {
    const C = [0, 0], A = [0, 3], B = [4, 0], D = lerp(A, B, 3 / 7);
    const inc = (P, Qq, R) => { const a = dist(Qq, R), b = dist(P, R), c = dist(P, Qq), s = a + b + c; return [[(a * P[0] + b * Qq[0] + c * R[0]) / s, (a * P[1] + b * Qq[1] + c * R[1]) / s], Math.sqrt((s / 2 - a) * (s / 2 - b) * (s / 2 - c) / (s / 2))]; };
    const [Ia, ra] = inc(A, D, C), [Ib, rb] = inc(B, C, D);
    const ok = Math.abs(ra / rb - 3 * (10 - Math.SQRT2) / 28) < 1e-12;
    const Q = fitQ([A, B, C], 30, 430, 270), k = Q.k;
    return wrap(430, 270, [
      poly([A, B, C].map(Q), DIM, 2), seg(Q(C), Q(D), ACC, 1.6), rightAngle(Q(C), Q(A), Q(B), 10),
      circ(Q(Ia), ra * k, GLD, 1.5), circ(Q(Ib), rb * k, GLD, 1.5),
      txt(add(Q(A), [-10, -4]), "A"), txt(add(Q(B), [12, 6]), "B"), txt(add(Q(C), [-10, 12]), "C"), txt(add(Q(D), [8, -8]), "D", ACC, 12.5),
      txt(add(Q(mid(A, C)), [-12, 4]), "3", DIM, 12), txt(add(Q(mid(B, C)), [0, 16]), "4", DIM, 12), txt(add(Q(mid(A, B)), [12, -6]), "5", DIM, 12),
      cap(430, 270, "The 3-4-5 triangle with the bisector CD of the right angle, and the incircles of ADC and BCD (gold)." + MM(ok))
    ]);
  })();

  // 2008 AMC 12B #13: the unit square ABCD, equilateral ABE inside it, and the region R between the lines at distance 1/3 and 2/3 from AD.
  PROB["2008-amc-12b-13"] = (() => {
    const A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], E = [0.5, Math.sqrt(3) / 2];
    const ok = Math.abs(dist(A, E) - 1) < 1e-12;
    const Q = fitQ([A, B, C, D], 30, 430, 270);
    const h = x => x <= 0.5 ? Math.sqrt(3) * x : Math.sqrt(3) * (1 - x);
    const top = [[1 / 3, 1], [2 / 3, 1]], low = [[2 / 3, h(2 / 3)], [0.5, h(0.5)], [1 / 3, h(1 / 3)]];
    return wrap(430, 270, [
      poly([...top, ...low].map(Q), ACC, 1.2, ACCS), poly([A, B, C, D].map(Q), DIM, 2), poly([A, B, E].map(Q), GLD, 1.8),
      seg(Q([1 / 3, 0]), Q([1 / 3, 1]), FNT, 1.1, "4 4"), seg(Q([2 / 3, 0]), Q([2 / 3, 1]), FNT, 1.1, "4 4"),
      txt(add(Q(A), [-10, 12]), "A"), txt(add(Q(B), [10, 12]), "B"), txt(add(Q(C), [10, -4]), "C"), txt(add(Q(D), [-10, -4]), "D"), txt(add(Q(E), [0, -8]), "E", GLD, 12.5),
      txt(add(Q([1 / 3, 0]), [0, 14]), "1/3", FNT, 11), txt(add(Q([2 / 3, 0]), [0, 14]), "2/3", FNT, 11),
      cap(430, 270, "The unit square with equilateral triangle ABE inside; R (blue) lies outside the triangle, between the lines 1/3 and 2/3 from AD." + MM(ok))
    ]);
  })();

  // 2008 AMC 12B #15: the unit square with two layers of unit equilateral triangles, and the gaps left inside the convex hull.
  PROB["2008-amc-12b-15"] = (() => {
    const sq = [[0, 0], [1, 0], [1, 1], [0, 1]], h = Math.sqrt(3) / 2, tris = [], hullPts = [...sq];
    for (let i = 0; i < 4; i++) {
      const P = sq[i], R = sq[(i + 1) % 4], d = sub(R, P), n = [d[1], -d[0]], T = add(mid(P, R), mul(n, h));
      tris.push([P, R, T]); hullPts.push(T);
      const c = [(P[0] + R[0] + T[0]) / 3, (P[1] + R[1] + T[1]) / 3];
      [[P, T], [T, R]].forEach(([X, Y]) => { const dd = sub(Y, X); let nn = [dd[1], -dd[0]]; let T2 = add(mid(X, Y), mul(nn, h));
        if ((T2[0] - mid(X, Y)[0]) * (c[0] - mid(X, Y)[0]) + (T2[1] - mid(X, Y)[1]) * (c[1] - mid(X, Y)[1]) > 0) T2 = sub(mid(X, Y), mul(nn, h));
        tris.push([X, Y, T2]); hullPts.push(T2); });
    }
    const ok = tris.length === 12;
    const Q = fitQ(hullPts, 18, 430, 270);
    return wrap(430, 270, [
      poly(sq.map(Q), DIM, 1.8, ACCS), ...tris.map(t => poly(t.map(Q), DIM, 1.4, ACCS)),
      cap(430, 270, "The unit square with an equilateral triangle on each side and two more on each of those, all of side 1; S is the smallest convex polygon around it." + MM(ok))
    ]);
  })();

  // 2008 AMC 12B #18: the cut through E perpendicular to AB and CD: the slant heights 15 and 13 over the
  // base width 14 make a 13-14-15 triangle whose height is the pyramid's.
  PROB["2008-amc-12b-18"] = (() => {
    const P = [0, 0], R = [14, 0], xE = (225 - 169 + 196) / 28, E = [xE, Math.sqrt(225 - xE * xE)], F = [xE, 0];
    const ok = Math.abs(dist(E, R) - 13) < 1e-12 && Math.abs(E[1] - 12) < 1e-12;
    const Q = fitQ([P, R, E], 30, 430, 270);
    return wrap(430, 270, [
      poly([P, R, E].map(Q), DIM, 2), seg(Q(E), Q(F), ACC, 1.5, "5 4"), rightAngle(Q(F), Q(E), Q(R), 9),
      txt(add(Q(P), [-26, 4]), "on AB", DIM, 11.5), txt(add(Q(R), [28, 4]), "on CD", DIM, 11.5), txt(add(Q(E), [0, -10]), "E"),
      txt(add(Q(mid(P, E)), [-14, 0]), "15", DIM, 12), txt(add(Q(mid(R, E)), [14, 0]), "13", DIM, 12), txt(add(Q(mid(P, R)), [0, 16]), "14", DIM, 12),
      cap(430, 270, "The cut through the apex E perpendicular to AB and CD: the heights of faces ABE and CDE are 15 and 13, across the base width 14." + MM(ok))
    ]);
  })();

  // 2008 AMC 12B #25: trapezoid ABCD (AB ∥ CD, 11, 5, 19, 7) with the bisectors meeting at P (from A, D) and Q (from B, C).
  PROB["2008-amc-12b-25"] = (() => {
    const h = Math.sqrt(49 - 5.5 * 5.5), D = [0, 0], C = [19, 0], A = [5.5, h], B = [16.5, h];
    const bis = (V, X, Y) => add(V, add(norm(sub(X, V)), norm(sub(Y, V))));
    const P = lineInt(A, bis(A, B, D), D, bis(D, A, C)), Qp = lineInt(B, bis(B, A, C), C, bis(C, B, D));
    const ok = Math.abs(dist(B, C) - 5) < 1e-12 && Math.abs(P[1] - h / 2) < 1e-9 && Math.abs(Qp[1] - h / 2) < 1e-9;
    const Q = fitQ([A, B, C, D], 30, 430, 270);
    return wrap(430, 270, [
      poly([A, B, Qp, C, D, P].map(Q), ACC, 1.2, ACCS), poly([A, B, C, D].map(Q), DIM, 2),
      seg(Q(A), Q(P), GLD, 1.4), seg(Q(D), Q(P), GLD, 1.4), seg(Q(B), Q(Qp), GLD, 1.4), seg(Q(C), Q(Qp), GLD, 1.4),
      txt(add(Q(A), [-6, -8]), "A"), txt(add(Q(B), [6, -8]), "B"), txt(add(Q(C), [12, 6]), "C"), txt(add(Q(D), [-12, 6]), "D"),
      txt(add(Q(P), [12, 4]), "P", GLD, 12.5), txt(add(Q(Qp), [-12, 4]), "Q", GLD, 12.5),
      txt(add(Q(mid(A, B)), [0, -8]), "11", DIM, 12), txt(add(Q(mid(B, C)), [12, 0]), "5", DIM, 12), txt(add(Q(mid(C, D)), [0, 16]), "19", DIM, 12), txt(add(Q(mid(D, A)), [-12, 0]), "7", DIM, 12),
      cap(430, 270, "Trapezoid ABCD with AB ∥ CD; the bisectors at A and D meet at P, those at B and C at Q, and the hexagon ABQCDP is shaded." + MM(ok))
    ]);
  })();

  // 2007 AMC 12A #8: the clock face with the star polygon joining each number to the fifth one clockwise.
  PROB["2007-amc-12a-8"] = (() => {
    const pos = h => [Math.sin(rad(30 * h)), Math.cos(rad(30 * h))], star = [];
    for (let k = 0; k < 12; k++) star.push(pos((5 * k) % 12));
    const ok = star.length === 12;
    const Q = fitQ([[-1, -1], [1, 1]], 26, 430, 270), k = Q.k;
    return wrap(430, 270, [
      circ(Q([0, 0]), k, FNT, 1.3), poly(star.map(Q), ACC, 1.5),
      ...[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(h => txt(add(Q(mul(pos(h), 1.14)), [0, 4]), String(h), DIM, 11)),
      cap(430, 270, "The star polygon drawn on a clock face: each number is joined to the fifth number clockwise from it (12 to 5, 5 to 10, ...)." + MM(ok))
    ]);
  })();
  PROB["2007-amc-12b-22"] = (() => {
    const A = [0, 0], B = [4, 0], C = [2, 2 * Math.sqrt(3)];
    const Ma = mid(B, C), Mb = mid(C, A), Mc = mid(A, B);
    const R = [mid(A, Ma), mid(B, Mb), mid(C, Mc)], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const ok = R.every((r, i) => dist(r, G) * 4 - dist([A, B, C][i], G) < 1e-9) && Math.abs(dist(R[0], R[1]) - 1) < 1e-9;
    const Q = fitQ([A, B, C, [2, -0.3], [2, 3.8]], 28, 430, 290);
    return wrap(430, 290, [
      poly([A, B, C].map(Q), DIM, 2),
      ...[[A, Ma], [B, Mb], [C, Mc]].map(([p, q]) => seg(Q(p), Q(q), FNT, 1.2, "4 3")),
      poly(R.map(Q), ACC, 2, ACCS), ...R.map(r => dot(Q(r), ACC, 3)), dot(Q(Ma), DIM, 3.5),
      txt(add(Q(A), [-10, 12]), "A"), txt(add(Q(B), [10, 12]), "B"), txt(add(Q(C), [0, -8]), "C"),
      txt(add(Q(Ma), [12, -2]), "M", DIM, 12), txt(add(Q(R[1]), [14, 14]), "R", ACC, 12),
      cap(430, 290, "One particle starts at A, the other at M, the midpoint of BC. The corners of R are the midpoints of the three medians." + MM(ok))
    ]);
  })();
  PROB["2006-amc-12a-22"] = (() => {
    const r = 3 * Math.sqrt(2) + Math.sqrt(6), at = (d, t) => [d * Math.cos(rad(t)), d * Math.sin(rad(t))];
    const V = [0, 1, 2, 3, 4, 5].map(k => at(2, 60 * k)), W = at(2 * Math.sqrt(3), 30);
    const arc = []; for (let t = 15; t <= 45.01; t += 1) arc.push(at(r, t));
    const e1 = lineInt(V[5], V[0], [0, 0], arc[30]), e2 = lineInt(V[2], V[1], [0, 0], arc[0]);
    const ok = dist(e1, arc[30]) < 1e-9 && dist(e2, arc[0]) < 1e-9 && Math.abs(dist(W, V[0]) - 2) < 1e-9;
    const Q = fitQ([[-r, -r], [r, r]], 24, 430, 330), k = Q.k;
    return wrap(430, 330, [
      circ(Q([0, 0]), r * k, FNT, 1.3), poly(V.map(Q), DIM, 2),
      seg(Q(V[5]), Q(arc[30]), FNT, 1.2, "4 3"), seg(Q(V[2]), Q(arc[0]), FNT, 1.2, "4 3"),
      pline(arc.map(Q), ACC, 3.5), dot(Q(W), DIM, 3), dot(Q([0, 0]), DIM, 3),
      txt(add(Q(at(r - 0.9, 30)), [-4, 4]), "30°", ACC, 12), txt(add(Q(W), [10, 16]), "W", DIM, 12),
      cap(430, 330, "Extending two sides of the hexagon that skip one side between them: from the highlighted 30° arc beyond W, all three sides between them are in view." + MM(ok))
    ]);
  })();
  PROB["2005-amc-12b-18"] = (() => {
    const A = [2, 2], B = [7, 7], O = mid(A, B), rr = dist(A, B) / 2;
    const ok = Math.abs(rr * rr * Math.PI - 12.5 * Math.PI) < 1e-9 && Math.abs(90 - rr * rr * Math.PI - 50.73) < 0.01;
    const Q = fitQ([[-0.8, -0.8], [15, 15]], 26, 430, 330), k = Q.k;
    const strip = [[4, 0], [14, 0], [0, 14], [0, 4]];
    return wrap(430, 330, [
      poly(strip.map(Q), ACC, 1.5, ACCS),
      circ(Q(O), rr * k, DIM, 1.5, "var(--bg-card)"),
      seg(Q([0, 0]), Q([15, 0]), FNT, 1.2), seg(Q([0, 0]), Q([0, 15]), FNT, 1.2),
      seg(Q(A), Q(B), DIM, 1.5), dot(Q(A), DIM, 3.5), dot(Q(B), DIM, 3.5),
      txt(add(Q(A), [-10, 14]), "A"), txt(add(Q(B), [12, -6]), "B"),
      txt(add(Q([4, 0]), [0, 16]), "4", DIM, 11), txt(add(Q([14, 0]), [0, 16]), "14", DIM, 11),
      txt(add(Q([0, 4]), [-12, 4]), "4", DIM, 11), txt(add(Q([0, 14]), [-14, 4]), "14", DIM, 11),
      txt(Q([10.2, 1.6]), "R", ACC, 13),
      cap(430, 330, "R is the strip 4 < x + y < 14 in the first quadrant with the disk on diameter AB removed." + MM(ok))
    ]);
  })();
  PROB["2004-amc-12a-24"] = (() => {
    const A = [0, 0], B = [1, 0], h = Math.sqrt(3) / 2, T = [0.5, h], D = [0.5, -h];
    const arcPts = (c, r, t0, t1) => { const out = []; for (let i = 0; i <= 40; i++) { const t = rad(t0 + (t1 - t0) * i / 40); out.push(add(c, [r * Math.cos(t), r * Math.sin(t)])); } return out; };
    const lens = [...arcPts(A, 1, -60, 60), ...arcPts(B, 1, 120, 240)];
    const outer = [...arcPts(A, 2, -60, 60), ...arcPts(T, 1, 60, 120), ...arcPts(B, 2, 120, 240), ...arcPts(D, 1, 240, 300)];
    const ok = dist(outer[40], outer[41]) < 1e-9 && dist(outer[81], outer[82]) < 1e-9 && Math.abs(dist(T, A) - 1) < 1e-9;
    const Q = fitQ([[-1.1, -1.8], [2.1, 1.8]], 22, 430, 300);
    return wrap(430, 300, [
      poly(outer.map(Q), ACC, 2, ACCS), poly(lens.map(Q), DIM, 1.5, "var(--bg-card)"),
      circ(Q(T), Q.k, FNT, 1, "none", "3 3"),
      seg(Q(A), Q(B), DIM, 2), dot(Q(A), DIM, 3.5), dot(Q(B), DIM, 3.5), dot(Q(T), FNT, 3),
      txt(add(Q(A), [-12, 5]), "A"), txt(add(Q(B), [12, 5]), "B"), txt(add(Q([0.5, 0.42]), [0, 0]), "L", DIM, 12),
      txt(Q([0.5, 1.45]), "S", ACC, 13),
      cap(430, 300, "The centers of the covering disks fill the lens L; S is everything within 1 of L. One such disk (dashed) is centered at a corner of the lens." + MM(ok))
    ]);
  })();
  // 2021 Fall AMC 12A #11: concentric circles of radii 17 and 19, and a chord of the larger one half inside the smaller.
  PROB["2021-fall-amc-12a-11"] = (() => {
    const O = [0, 0], d = Math.sqrt(361 - 96), h = Math.sqrt(96);
    const P1 = [-h, -d], P2 = [h, -d], I1 = [-h / 2, -d], I2 = [h / 2, -d];
    const ok = Math.abs(dist(O, P1) - 19) < 1e-9 && Math.abs(dist(O, I1) - 17) < 1e-9 && Math.abs(dist(I1, I2) - dist(P1, P2) / 2) < 1e-9;
    const Q = fitQ([[-19, -19], [19, 19]], 22, 430, 300), k = Q.k;
    return wrap(430, 300, [
      circ(Q(O), 19 * k, DIM, 1.8), circ(Q(O), 17 * k, FNT, 1.5), seg(Q(P1), Q(P2), ACC, 2), seg(Q(I1), Q(I2), GLD, 3),
      dot(Q(O), DIM, 3), seg(Q(O), Q([0, 19]), DIM, 1.2, "4 3"), seg(Q(O), Q([-17 * Math.cos(rad(30)), 17 * Math.sin(rad(30))]), DIM, 1.2, "4 3"),
      txt(add(Q([0, 9.5]), [10, 0]), "19"), txt(add(Q([-7.4, 4.2]), [0, -8]), "17"), txt(add(Q(O), [0, 16]), "O"),
      cap(430, 300, "Circles of radii 17 and 19 about O; a chord of the larger circle (blue) whose middle half (gold) lies inside the smaller." + MM(ok))
    ]);
  })();

  // 2021 Fall AMC 12A #24: a trapezoid ABCD with AB = 18, angle A = 60 degrees and AB parallel to CD (one of the two that occur).
  PROB["2021-fall-amc-12a-24"] = (() => {
    const A = [0, 0], B = [18, 0], D = [8, 8 * Math.sqrt(3)], C = [20, 8 * Math.sqrt(3)];
    const ok = Math.abs(dist(A, D) - 16) < 1e-9 && Math.abs(dist(B, C) - 14) < 1e-9 && Math.abs(dist(C, D) - 12) < 1e-9 && Math.abs(D[1] - C[1]) < 1e-12;
    const Q = fitQ([A, B, C, D], 34, 430, 270);
    return wrap(430, 270, [
      poly([A, B, C, D].map(Q), DIM, 2), angleArc(Q(A), Q(B), Q(D), 22, ACC),
      txt(add(Q(A), [-12, 10]), "A"), txt(add(Q(B), [12, 10]), "B"), txt(add(Q(C), [12, -4]), "C"), txt(add(Q(D), [-12, -4]), "D"),
      txt(add(Q(mid(A, B)), [0, 18]), "18"), txt(add(Q(A), [34, -10]), "60°", ACC, 12),
      cap(430, 270, "A convex quadrilateral ABCD with AB = 18, ∠A = 60° and AB ∥ CD; the four sides form an arithmetic progression with AB longest." + MM(ok))
    ]);
  })();

  // 2021 Fall AMC 12B #8: an obtuse isosceles triangle with its height to the base.
  PROB["2021-fall-amc-12b-8"] = (() => {
    const th = rad(150), a = 1, b = 2 * Math.sin(th / 2), h = Math.cos(th / 2);
    const L = [-b / 2, 0], R = [b / 2, 0], T = [0, h], F = [0, 0];
    const ok = Math.abs(a * a - 2 * b * h) < 1e-9 && Math.abs(dist(T, L) - a) < 1e-9;
    const Q = fitQ([L, R, T, [0, -0.15]], 30, 430, 220);
    return wrap(430, 220, [
      poly([L, R, T].map(Q), DIM, 2), seg(Q(T), Q(F), ACC, 1.6, "5 4"), rightAngle(Q(F), Q(R), Q(T), 9),
      txt(add(Q(mid(T, L)), [-6, -12]), "a"), txt(add(Q(mid(T, R)), [6, -12]), "a"), txt(add(Q(mid(L, R)), [40, 18]), "b"), txt(add(Q(mid(T, F)), [9, 4]), "h", ACC),
      cap(430, 220, "An obtuse isosceles triangle with legs a, base b and height h to the base, where a² = 2bh." + MM(ok))
    ]);
  })();

  // 2021 Fall AMC 12B #9: equilateral triangle ABC of side 6, its center O, and the circle through A, O, C.
  PROB["2021-fall-amc-12b-9"] = (() => {
    const A = [0, 0], C = [6, 0], B = [3, 3 * Math.sqrt(3)], O = [3, Math.sqrt(3)];
    const K = [3, -Math.sqrt(3)], r = dist(K, A);                       // center of the circle through A, O, C
    const ok = Math.abs(dist(K, O) - r) < 1e-9 && Math.abs(dist(K, C) - r) < 1e-9 && Math.abs(dist(O, A) - dist(O, B)) < 1e-9;
    const Q = fitQ([[K[0] - r, K[1] - r], [K[0] + r, K[1] + r], B], 18, 430, 300), k = Q.k;
    return wrap(430, 300, [
      circ(Q(K), r * k, ACC, 1.8), poly([A, B, C].map(Q), DIM, 2), dot(Q(O), GLD, 4),
      txt(add(Q(A), [-12, 4]), "A"), txt(add(Q(B), [14, 2]), "B"), txt(add(Q(C), [12, 4]), "C"), txt(add(Q(O), [12, -4]), "O", GLD),
      txt(add(Q(mid(A, B)), [-14, 0]), "6"),
      cap(430, 300, "Equilateral triangle ABC of side 6 with incenter O, and the circle through A, O and C." + MM(ok))
    ]);
  })();

  // 2021 Fall AMC 12B #22: right triangle ABC (6-8-10) with the circle at O tangent to BC at B through A, and the circle at P tangent to AC at A through B.
  PROB["2021-fall-amc-12b-22"] = (() => {
    const B = [0, 0], C = [6, 0], A = [6, 8], O = [0, 25 / 4], P = [-7 / 3, 8];
    const ok = Math.abs(dist(O, B) - dist(O, A)) < 1e-9 && Math.abs(dist(P, A) - dist(P, B)) < 1e-9;
    const rO = dist(O, B), rP = dist(P, A);
    const Q = fitQ([[O[0] - rO, O[1] - rO], [O[0] + rO, O[1] + rO], [P[0] - rP, P[1] - rP], [P[0] + rP, P[1] + rP]], 16, 430, 330), k = Q.k;
    return wrap(430, 330, [
      circ(Q(O), rO * k, ACC, 1.5), circ(Q(P), rP * k, GLD, 1.5), poly([A, B, C].map(Q), DIM, 2), rightAngle(Q(C), Q(B), Q(A), 9),
      dot(Q(O), ACC, 3.5), dot(Q(P), GLD, 3.5), seg(Q(O), Q(P), DIM, 1.4, "5 4"),
      txt(add(Q(A), [10, -6]), "A"), txt(add(Q(B), [-6, 14]), "B"), txt(add(Q(C), [10, 12]), "C"), txt(add(Q(O), [12, 4]), "O", ACC), txt(add(Q(P), [-12, 4]), "P", GLD),
      txt(add(Q(mid(B, C)), [0, 14]), "6"), txt(add(Q(mid(A, C)), [10, 0]), "8"), txt(add(Q(mid(A, B)), [-10, -6]), "10"),
      cap(430, 330, "Right triangle ABC with BC = 6, AC = 8, AB = 10; the circle at O touches line BC at B and passes through A, the circle at P touches line AC at A and passes through B." + MM(ok))
    ]);
  })();

  // 2021 Fall AMC 12B #24: triangle ABC (11, 24, 20), the bisector from A meeting BC at D and the circumcircle at E, and the circle BED meeting line AB again at F.
  PROB["2021-fall-amc-12b-24"] = (() => {
    const A = [0, 0], B = [11, 0], cx = (400 - 576 + 121) / 22, C = [cx, Math.sqrt(400 - cx * cx)];
    const D = lerp(B, C, 11 / 31);
    const cc = (P1, P2, P3) => { const ax = P1[0], ay = P1[1], bx = P2[0], by = P2[1], qx = P3[0], qy = P3[1];
      const dd = 2 * (ax * (by - qy) + bx * (qy - ay) + qx * (ay - by));
      return [((ax * ax + ay * ay) * (by - qy) + (bx * bx + by * by) * (qy - ay) + (qx * qx + qy * qy) * (ay - by)) / dd,
              ((ax * ax + ay * ay) * (qx - bx) + (bx * bx + by * by) * (ax - qx) + (qx * qx + qy * qy) * (bx - ax)) / dd]; };
    const W = cc(A, B, C), R = dist(W, A), u = norm(sub(D, A)), E = add(A, mul(u, 2 * ((W[0] - A[0]) * u[0] + (W[1] - A[1]) * u[1])));
    const V = cc(B, E, D), r = dist(V, B), F = [2 * V[0] - B[0], 0];
    const ok = Math.abs(dist(B, C) - 24) < 1e-9 && Math.abs(dist(A, C) - 20) < 1e-9 && Math.abs(dist(W, E) - R) < 1e-9 && Math.abs(dist(V, F) - r) < 1e-9 && Math.abs(dist(V, D) - r) < 1e-9;
    const Q = fitQ([[W[0] - R, W[1] - R], [W[0] + R, W[1] + R], [V[0] - r, V[1] - r], [V[0] + r, V[1] + r], F], 14, 430, 330), k = Q.k;
    return wrap(430, 330, [
      circ(Q(W), R * k, FNT, 1.4), circ(Q(V), r * k, GLD, 1.4), poly([A, B, C].map(Q), DIM, 2), seg(Q(A), Q(E), ACC, 1.6), seg(Q(A), Q(F), DIM, 1.4, "5 4"),
      [A, B, C, D, E, F].map(X => dot(Q(X), DIM, 3)).join(""),
      txt(add(Q(A), [-10, 10]), "A"), txt(add(Q(B), [4, 14]), "B"), txt(add(Q(C), [-6, -10]), "C"), txt(add(Q(D), [12, -2]), "D"), txt(add(Q(E), [10, 8]), "E"), txt(add(Q(F), [8, 14]), "F"),
      txt(add(Q(mid(A, B)), [0, 14]), "11"), txt(add(Q(mid(B, C)), [14, 0]), "24"), txt(add(Q(mid(A, C)), [-12, -4]), "20"),
      cap(430, 330, "Triangle ABC with AB = 11, BC = 24, CA = 20; the bisector of ∠A meets BC at D and the circumcircle at E, and the circle through B, E, D meets line AB again at F." + MM(ok))
    ]);
  })();

  // 2024 AMC 10B #10: parallelogram ABCD, E the midpoint of AD, F where EB meets AC.
  PROB["2024-amc-10b-10"] = (() => {
    const k = 34, Q = (x, y) => [70 + k * x, 250 - k * y];
    const A = Q(0, 0), B = Q(6, 0), D = Q(2, 6), C = add(B, sub(D, A)), E = mid(A, D), F = lineInt(E, B, A, C);
    const ok = Math.abs(dist(A, F) / dist(A, C) - 1 / 3) < 1e-9 && Math.abs(dist(A, E) - dist(E, D)) < 1e-9;
    return wrap(430, 280, [
      poly([C, D, E, F], ACC, 0, ACCS), poly([C, F, B], GLD, 0, GLDS), poly([A, B, C, D], DIM, 2), seg(E, B, DIM, 1.6), seg(A, C, DIM, 1.6),
      ...[A, B, C, D, E].map(q => dot(q, DIM, 3.4)), dot(F, ACC, 3.4), ticksOn(A, E, 1), ticksOn(E, D, 1),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -6]), "C"), txt(add(D, [-10, -6]), "D"),
      txt(add(E, [-12, 4]), "E", DIM, 13, "end"), txt(add(F, [4, 20]), "F", ACC, 13),
      cap(430, 280, "Parallelogram ABCD with E the midpoint of AD; F is where EB crosses the diagonal AC, one third of the way from A. Quadrilateral CDEF is blue and triangle CFB gold." + MM(ok))
    ]);
  })();

  // 2024 AMC 10B #14 and 12B #9: the board |x| + |y| ≤ 8 and the target 18 ≤ x² + y² ≤ 32.
  PROB["2024-amc-10b-14"] = PROB["2024-amc-12b-9"] = (() => {
    const k = 14, O = [215, 142], Q = (x, y) => [O[0] + k * x, O[1] - k * y];
    const ro = Math.sqrt(32) * k, ri = Math.sqrt(18) * k, V = [Q(8, 0), Q(0, 8), Q(-8, 0), Q(0, -8)];
    const ok = Math.abs(dist(O, foot(O, V[0], V[1])) - ro) < 1e-9 && Math.abs((25 - 7) * k * k - ri * ri) < 1e-6;
    const ring = `<path d="M ${O[0] + ro} ${O[1]} a ${ro} ${ro} 0 1 0 ${-2 * ro} 0 a ${ro} ${ro} 0 1 0 ${2 * ro} 0 Z M ${O[0] + ri} ${O[1]} a ${ri} ${ri} 0 1 1 ${-2 * ri} 0 a ${ri} ${ri} 0 1 1 ${2 * ri} 0 Z" fill="${ACCS}" fill-rule="evenodd" stroke="none"/>`;
    return wrap(430, 290, [
      seg(Q(-9.5, 0), Q(9.5, 0), FNT, 1), seg(Q(0, -9.5), Q(0, 9.5), FNT, 1), ring, circ(O, ro, ACC, 1.6), circ(O, ri, ACC, 1.6), poly(V, DIM, 2),
      txt(add(V[0], [6, 16]), "8", DIM, 12, "start"), txt(add(V[1], [8, 4]), "8", DIM, 12, "start"),
      cap(430, 290, "The board |x| + |y| ≤ 8 (a square standing on a corner) and the target (blue), the ring 18 ≤ x² + y² ≤ 32. The outer circle, of radius √32, just touches the four sides." + MM(ok))
    ]);
  })();

  // 2026 AMC 10A #6: the 16-30-34 right triangle in its circle; its hypotenuse is a diameter.
  PROB["2026-amc-10a-6"] = (() => {
    const k = 8, O = [215, 145], Q = (x, y) => [O[0] + k * x, O[1] - k * y], R = 17 * k;
    const P = Q(-17, 0), Qd = Q(17, 0), vx = -17 + 256 / 34, V = Q(vx, Math.sqrt(289 - vx * vx));
    const arc = (a, b, sweep, fill) => `<path d="M ${a[0].toFixed(1)} ${a[1].toFixed(1)} A ${R} ${R} 0 0 ${sweep} ${b[0].toFixed(1)} ${b[1].toFixed(1)} Z" fill="${fill}" stroke="none"/>`;
    const ok = Math.abs(dist(P, V) / k - 16) < 1e-9 && Math.abs(dist(V, Qd) / k - 30) < 1e-9 && Math.abs(dist(O, V) - R) < 1e-9;
    return wrap(430, 290, [
      arc(Qd, P, 1, ACCS), arc(P, V, 1, GLDS), arc(V, Qd, 1, GLDS), circ(O, R, DIM, 1.6), poly([P, V, Qd], DIM, 2), rightAngle(V, P, Qd, 9),
      ...[P, V, Qd].map(q => dot(q, DIM, 3.2)), dot(O, FNT, 2.6),
      txt(add(mid(P, V), [16, 8]), "16", DIM, 12.5), txt(add(mid(V, Qd), [0, 16]), "30", DIM, 12.5), txt(add(O, [0, 16]), "34", DIM, 12.5),
      txt(add(onC(O, R - k, -152), [0, 4.5]), "A", GLD, 12.5), txt(add(onC(O, R - 26, -58), [0, 5]), "B", GLD, 14), txt(add(O, [0, 78]), "C", ACC, 14),
      cap(430, 290, "The triangle with sides 16, 30 and 34 is right, so its hypotenuse is a diameter of the circle (radius 17). The regions A and B (gold) lie between the legs and the arcs; C (blue) is the half of the circle across the diameter." + MM(ok))
    ]);
  })();

  // 2026 AMC 12A #21: P in the regular hexagon; every piece has a tenth of the area when P is in the inner hexagon.
  PROB["2026-amc-12a-21"] = (() => {
    const O = [215, 140], R = 118, H = [0, 1, 2, 3, 4, 5].map(i => onC(O, R, 90 + 60 * i)), In = H.map(q => lerp(O, q, 0.4));
    const Pp = add(O, [22, -14]), names = ["A", "B", "C", "D", "E", "F"];
    const apo = R * Math.sqrt(3) / 2, inside = [0, 1, 2, 3, 4, 5].every(i => dist(Pp, foot(Pp, H[i], H[(i + 1) % 6])) >= 0.6 * apo - 1e-9);
    const ok = Math.abs(dist(O, foot(O, In[0], In[1])) - 0.4 * apo) < 1e-9 && inside;
    return wrap(430, 285, [
      poly(H, DIM, 2), poly(In, ACC, 1.6, ACCS), ...H.map(q => seg(Pp, q, GLD, 1.4)), ...H.map(q => dot(q, DIM, 3.2)), dot(Pp, GLD, 3.6),
      ...H.map((q, i) => txt(add(onC(O, R + 16, 90 + 60 * i), [0, 5]), names[i])), txt(add(Pp, [4, 20]), "P", GLD, 13, "start"),
      cap(430, 285, "The cuts from P to the six vertices (gold). Each piece has at least a tenth of the area exactly when P is at least 0.6 of the apothem from every side, the inner hexagon (blue), scaled by 0.4 about the center." + MM(ok))
    ]);
  })();

  // 2026 AMC 12A #24: the right trapezoid (AB = 4, CD = 5) with its two corner circles tangent to each other.
  PROB["2026-amc-12a-24"] = (() => {
    const h = 39 - 12 * Math.sqrt(10), r1 = 2 * h / 3, r2 = 1 + h / 3, k = 56, Q = (x, y) => [100 + k * x, 262 - k * y];
    const A = Q(0, 0), B = Q(4, 0), C = Q(4, h + 3), D = Q(0, h), O1 = Q(r1, r1), O2 = Q(4 - r2, r2);
    const ok = Math.abs(dist(C, D) / k - 5) < 1e-9 && Math.abs(dist(O1, foot(O1, D, C)) / k - r1) < 1e-9 && Math.abs(dist(O2, foot(O2, D, C)) / k - r2) < 1e-9 && Math.abs(dist(O1, O2) / k - (r1 + r2)) < 1e-9;
    return wrap(430, 290, [
      poly([A, B, C, D], DIM, 2), circ(O1, r1 * k, ACC, 1.6), circ(O2, r2 * k, ACC, 1.6), seg(O1, O2, GLD, 1.6), rightAngle(A, B, D, 9), rightAngle(B, C, A, 9),
      ...[A, B, C, D].map(q => dot(q, DIM, 3.2)), dot(O1, ACC, 3), dot(O2, ACC, 3),
      txt(add(A, [-10, 14]), "A"), txt(add(B, [10, 14]), "B"), txt(add(C, [10, -4]), "C", DIM, 13, "start"), txt(add(D, [-10, -4]), "D", DIM, 13, "end"),
      txt(add(mid(A, B), [0, 18]), "4", DIM, 12.5), txt(add(mid(C, D), [-8, -10]), "5", DIM, 12.5),
      txt(add(O1, [-2, 22]), subT("ω", "1"), ACC, 13), txt(add(O2, [6, 30]), subT("ω", "2"), ACC, 13),
      cap(430, 290, "The trapezoid with right angles at A and B, AB = 4 and CD = 5. ω₁ sits in the corner at A and ω₂ in the corner at B, each also tangent to DC, and they touch each other; the gold segment joins their centers." + MM(ok))
    ]);
  })();

  // 2023 AMC 12B #20: the first hop OF, the circle of second landings about F, and the arc within 1 of O.
  PROB["2023-amc-12b-20"] = (() => {
    const k = 58, O = [100, 145], F = add(O, [2 * k, 0]), R = 2 * k, th = 2 * Math.asin(1 / 4) * 180 / Math.PI;
    const E1 = onC(F, R, 180 - th), E2 = onC(F, R, 180 + th);
    const ok = Math.abs(dist(O, E1) / k - 1) < 1e-9 && Math.abs(dist(O, E2) / k - 1) < 1e-9 && Math.abs(dist(O, F) / k - 2) < 1e-9;
    const arc = `<path d="M ${E1[0].toFixed(1)} ${E1[1].toFixed(1)} A ${R} ${R} 0 0 ${E1[1] < E2[1] ? 0 : 1} ${E2[0].toFixed(1)} ${E2[1].toFixed(1)}" fill="none" stroke="${ACC}" stroke-width="3.2"/>`;
    return wrap(430, 290, [
      circ(F, R, DIM, 1.6), circ(O, k, FNT, 1.3, "none", "4 3"), arc, seg(O, F, GLD, 2), seg(F, E1, FNT, 1.2), seg(F, E2, FNT, 1.2),
      dot(O, DIM, 3.4), dot(F, DIM, 3.4), dot(E1, ACC, 3), dot(E2, ACC, 3),
      txt(add(O, [-12, 5]), "O", DIM, 13, "end"), txt(add(F, [10, 16]), "F", DIM, 13, "start"), txt(add(mid(O, F), [0, -8]), "2", GLD, 12.5),
      cap(430, 290, "From the start O the first hop reaches F; the second landing is uniform on the circle of radius 2 about F, which passes through O. The blue arc, within 1 of O (inside the dashed circle), subtends 2·2arcsin(1/4) at F." + MM(ok))
    ]);
  })();

  // 2023 AMC 10B #25 and 12B #25: the regular pentagon with its five vertices folded to the center.
  PROB["2023-amc-10b-25"] = PROB["2023-amc-12b-25"] = (() => {
    const O = [215, 150], R = 128, V = [0, 1, 2, 3, 4].map(i => onC(O, R, -90 + 72 * i)), r = R / 2 / Math.cos(Math.PI / 5);
    const W = [0, 1, 2, 3, 4].map(i => onC(O, r, -90 + 36 + 72 * i)), area = P => Math.abs(P.reduce((t, p, i) => t + p[0] * P[(i + 1) % 5][1] - P[(i + 1) % 5][0] * p[1], 0)) / 2;
    const phi = (1 + Math.sqrt(5)) / 2, ok = Math.abs(area(W) / area(V) - 1 / (phi * phi)) < 1e-9 && W.every((w, i) => Math.abs(dist(w, V[i]) - dist(w, O)) < 1e-9);
    return wrap(430, 300, [
      poly(V, DIM, 1.6, "none", "5 4"), poly(W, ACC, 2, ACCS), ...V.map((v, i) => seg(W[(i + 4) % 5], W[i], ACC, 2)), ...V.map(v => seg(O, v, FNT, 1, "3 3")),
      ...V.map(v => dot(v, DIM, 3)), dot(O, DIM, 3.2), txt(add(O, [10, 16]), "O", DIM, 13, "start"),
      cap(430, 300, "The original pentagon (dashed) and the crease pentagon (blue). Folding a vertex onto the center O creases along the perpendicular bisector of the dotted segment from O to that vertex; the five creases bound the new pentagon." + MM(ok))
    ]);
  })();

  // 2022 AMC 12A #13: the points within 1 of the segment from 3 to 4i, a rectangle with two half-disc ends.
  PROB["2022-amc-12a-13"] = (() => {
    const k = 40, Q = (x, y) => [150 + k * x, 230 - k * y], A = Q(3, 0), B = Q(0, 4), u = norm(sub(B, A)), n = perp(u);
    const P1 = add(A, mul(n, k)), P2 = add(B, mul(n, k)), P3 = add(B, mul(n, -k)), P4 = add(A, mul(n, -k));
    const region = `<path d="M ${P1[0].toFixed(1)} ${P1[1].toFixed(1)} L ${P2[0].toFixed(1)} ${P2[1].toFixed(1)} A ${k} ${k} 0 0 ${0} ${P3[0].toFixed(1)} ${P3[1].toFixed(1)} L ${P4[0].toFixed(1)} ${P4[1].toFixed(1)} A ${k} ${k} 0 0 0 ${P1[0].toFixed(1)} ${P1[1].toFixed(1)} Z" fill="${ACCS}" stroke="${ACC}" stroke-width="1.6"/>`;
    const ok = Math.abs(dist(A, B) / k - 5) < 1e-9 && Math.abs(dist(P1, P4) / k - 2) < 1e-9;
    return wrap(430, 290, [
      seg(Q(-1.8, 0), Q(5, 0), FNT, 1), seg(Q(0, -1.5), Q(0, 5.6), FNT, 1), region, seg(A, B, GLD, 2.2), dot(A, DIM, 3.2), dot(B, DIM, 3.2),
      circ(add(mid(A, B), mul(n, 0)), k, FNT, 1, "none", "3 3"), dot(mid(A, B), DIM, 2.6),
      txt(add(A, [8, 16]), "3", DIM, 12.5, "start"), txt(add(B, [-10, -6]), "4i", DIM, 12.5, "end"),
      cap(430, 290, "The segment from 3 to 4i (gold, length 5) and the region R (blue): every point within 1 of it, as the dashed unit disc slides along the segment. R is a 5-by-2 rectangle with a half disc on each end." + MM(ok))
    ]);
  })();
  // 1993 AJHSME #25: the 1.5-inch square, rotated 45 degrees about a grid corner.
  PROB["1993-ajhsme-25"] = (() => {
    const k = 56, O = [215, 145], a = 1.5 / Math.sqrt(2), Q = (x, y) => add(O, [k * x, -k * y]);
    const cells = [];
    for (let x = -2; x < 2; x++) for (let y = -2; y < 2; y++) {
      const dx = x < 0 ? -x - 1 : x, dy = y < 0 ? -y - 1 : y;
      if (dx + dy < a) cells.push([x, y]);
    }
    const V = [Q(a, 0), Q(0, a), Q(-a, 0), Q(0, -a)];
    const ok = cells.length === 12 && a > 1 && Math.abs(dist(V[0], V[1]) / k - 1.5) < 1e-9;
    return wrap(430, 300, [
      ...cells.map(([x, y]) => poly([Q(x, y), Q(x + 1, y), Q(x + 1, y + 1), Q(x, y + 1)], "none", 0, GLDS)),
      ...[-2, -1, 0, 1, 2].flatMap(t => [seg(Q(t, -2), Q(t, 2), FNT, 1), seg(Q(-2, t), Q(2, t), FNT, 1)]),
      poly(V, ACC, 2, ACCS), dot(O, DIM, 3), txt([215, 280], "Card side length: 1.5 inches", DIM, 12),
      cap(430, 300, "The card is centered at the marked grid corner and turned 45°. Each gold cell meets the card in positive area." + MM(ok))
    ]);
  })();

  // 1996 AJHSME #25: normalize R to 1 and illustrate a point r = R/3 from the center.
  PROB["1996-ajhsme-25"] = (() => {
    const O = [210, 135], R = 98, r = R / 3, P = add(O, [r, 0]), B = add(O, [R, 0]);
    const ok = Math.abs(dist(O, P) - r) < 1e-9 && Math.abs(dist(P, B) - (R - r)) < 1e-9 && (R / 2) ** 2 / R ** 2 === 0.25;
    return wrap(430, 280, [
      circ(O, R, DIM, 2), circ(O, R / 2, ACC, 1.6, ACCS),
      seg(O, P, GLD, 2), seg(P, B, DIM, 1.6), dot(O, DIM, 3), dot(P, GLD, 3), dot(B, DIM, 3),
      txt(add(O, [-10, 16]), "O", DIM, 12), txt(add(P, [0, 16]), "P", GLD, 12), txt(add(B, [12, 4]), "B", DIM, 12),
      txt(add(mid(O, P), [0, -8]), "r", GLD, 12), txt(add(mid(P, B), [0, -8]), "R − r", DIM, 12),
      txt(add(O, [0, -R / 2 - 10]), "R/2", ACC, 12),
      cap(430, 280, "B is the nearest point on the boundary to P. The blue disk contains the points closer to the center O than to the outer boundary." + MM(ok))
    ]);
  })();

  // 2001 AMC 8 #11: plot the given coordinates to show the two parallel vertical sides.
  PROB["2001-amc-8-11"] = (() => {
    const vertices = [[3, 2], [3, -2], [-3, -2], [-3, 0]], k = 32;
    const Q = ([x, y]) => [210 + k * x, 140 - k * y], P = vertices.map(Q);
    const area = Math.abs(vertices.reduce((s, p, i) => s + p[0] * vertices[(i + 1) % 4][1] - p[1] * vertices[(i + 1) % 4][0], 0)) / 2;
    const ok = area === 18 && dist(P[0], P[1]) / k === 4 && dist(P[2], P[3]) / k === 2;
    return wrap(430, 280, [
      seg(Q([-4.5, 0]), Q([4.8, 0]), FNT, 1), seg(Q([0, -3]), Q([0, 3]), FNT, 1),
      poly(P, DIM, 2, ACCS), seg(P[0], P[1], ACC, 2.5), seg(P[2], P[3], ACC, 2.5),
      ...P.map(p => dot(p, DIM, 3)),
      txt(add(P[0], [10, -8]), "A (3, 2)", DIM, 12, "start"),
      txt(add(P[1], [10, 16]), "B (3, −2)", DIM, 12, "start"),
      txt(add(P[2], [-10, 16]), "C (−3, −2)", DIM, 12, "end"),
      txt(add(P[3], [-10, -8]), "D (−3, 0)", DIM, 12, "end"),
      txt(Q([5.1, -0.2]), "x", FNT, 12), txt(Q([0.25, 3.25]), "y", FNT, 12),
      cap(430, 280, "Quadrilateral ABCD at the given coordinates; the two vertical sides are blue." + MM(ok))
    ]);
  })();

  // HMMT February 2019: the official problem sheet supplies no diagrams.
  PROB["2019-hmmt-february-geometry-2"] = (() => {
    const t = 0.5, h = Math.sqrt(3) * t, k = 160, Q = (x, y) => [95 + k * x, 220 - k * y];
    const A = Q(0, 0), B = Q(3 * t, 0), C = Q(3 * t, h), D = Q(0, h), E = Q(2 * t, 0), F = Q(t, h);
    const I = lineInt(A, F, B, D), J = lineInt(C, E, B, D);
    const ok = Math.abs(dist(E, F) / k - 1) < 1e-9 && Math.abs(dist(B, D) / k - Math.sqrt(3)) < 1e-9
      && Math.abs(sub(F, A)[0] * sub(D, B)[0] + sub(F, A)[1] * sub(D, B)[1]) < 1e-8;
    return wrap(430, 280, [
      poly([E, B, F, D], "none", 0, ACCS), poly([A, B, C, D], DIM, 2),
      seg(B, F, ACC, 1.7), seg(D, E, ACC, 1.7), seg(A, F, GLD, 1.3), seg(C, E, GLD, 1.3),
      seg(B, D, FNT, 1.3, "4 3"), seg(E, F, DIM, 1.5, "3 3"),
      rightAngle(I, A, B, 7), rightAngle(J, C, B, 7),
      ...[A, B, C, D, E, F].map(p => dot(p, DIM, 2.7)),
      ...[[A, "A", -10, 17], [B, "B", 10, 17], [C, "C", 10, -9], [D, "D", -10, -9], [E, "E", 0, 18], [F, "F", 0, -10]].map(([p, n, x, y]) => txt(add(p, [x, y]), n, DIM, 12)),
      txt(add(mid(E, F), [12, 4]), "1", DIM, 12),
      cap(430, 280, "The blue cuts BF and DE give three equal areas. The gold segments AF and CE are perpendicular to diagonal BD; EF = 1." + MM(ok))
    ]);
  })();

  PROB["2019-hmmt-february-geometry-3"] = (() => {
    const k = 90, Q = (x, y) => [80 + k * x, 145 - k * y], A = Q(0, 0), B = Q(2, 0);
    const T = Q(1.5, Math.sqrt(3) / 2), U = Q(1.5, -Math.sqrt(3) / 2);
    const arc = Array.from({length: 81}, (_, i) => { const a = (120 - 3 * i) * Math.PI / 180; return Q(2 + Math.cos(a), Math.sin(a)); });
    const ok = Math.abs(dist(B, T) / k - 1) < 1e-9 && Math.abs(sub(T, A)[0] * sub(T, B)[0] + sub(T, A)[1] * sub(T, B)[1]) < 1e-8;
    return wrap(430, 290, [
      poly([A, ...arc], ACC, 1.7, ACCS),
      ...[0.5, 1, 1.5].map(x => circ(Q(x, 0), k * x / 2, FNT, 1, "none", "3 3")),
      circ(B, k, DIM, 1.5), seg(A, B, DIM, 1.2), seg(A, T, GLD, 1.8), seg(A, U, GLD, 1.8),
      seg(B, T, FNT, 1.1), seg(B, U, FNT, 1.1), rightAngle(T, A, B, 7),
      ...[A, B, T, U].map(p => dot(p, DIM, 2.8)),
      txt(add(A, [-12, 4]), "A", DIM, 12), txt(add(B, [0, 18]), "B", DIM, 12),
      txt(add(T, [-8, -12]), "T", DIM, 12), txt(add(U, [-8, 20]), "U", DIM, 12),
      txt(add(mid(A, B), [0, 18]), "2", DIM, 12),
      cap(430, 290, "The swept region is blue. Sample circles have centers X on AB and radius AX/2. Its straight boundary consists of the two tangents from A to the final unit circle." + MM(ok))
    ]);
  })();

  PROB["2019-hmmt-february-geometry-4"] = (() => {
    const k = 14, Q = (x, y) => [65 + k * x, 145 - k * y];
    const A = Q(0, 0), B = Q(0, 8), C = Q(3.5, 8), D = Q(21, 0), E = Q(21, -8), F = Q(17.5, -8), G = lineInt(A, C, B, D);
    const ar = pts => Math.abs(pts.reduce((s, p, i) => s + p[0] * pts[(i + 1) % pts.length][1] - p[1] * pts[(i + 1) % pts.length][0], 0)) / (2 * k * k);
    const ok = Math.abs(ar([A, C, D, F]) - 168) < 1e-9 && Math.abs(ar([A, G, B]) - ar([C, G, B]) - 10) < 1e-9 && Math.abs(ar([A, B, C, D, E, F]) - 196) < 1e-9;
    return wrap(430, 300, [
      poly([A, G, B], "none", 0, ACCS), poly([C, G, B], "none", 0, GLDS),
      poly([A, B, C, D, E, F], DIM, 2), seg(A, D, FNT, 1.2, "4 3"),
      seg(A, C, ACC, 1.5), seg(B, D, ACC, 1.5), seg(A, E, FNT, 1.1, "3 3"), seg(D, F, FNT, 1.1, "3 3"),
      ...[A, B, C, D, E, F, G].map(p => dot(p, DIM, 2.5)),
      ...[[A, "A", -12, 3], [B, "B", -11, -8], [C, "C", 8, -8], [D, "D", 13, 3], [E, "E", 9, 18], [F, "F", -9, 18], [G, "G", 12, 2]].map(([p, n, x, y]) => txt(add(p, [x, y]), n, DIM, 12)),
      cap(430, 300, "The smaller-area configuration. The two parallelograms share diagonal AD, BC is parallel to AD, and the blue and gold triangles differ in area by 10." + MM(ok))
    ]);
  })();

  PROB["2019-hmmt-february-geometry-5"] = (() => {
    let ok = true;
    const panel = (cx, sign) => {
      const k = 48, Q = (x, y) => [cx + k * x, 130 - k * y], O = Q(0, 0), A = Q(0, 1);
      const h = sign * Math.SQRT1_2, B = Q(-Math.SQRT1_2, h), C = Q(Math.SQRT1_2, h), D = sub(mul(foot(C, A, B), 2), C);
      ok = ok && Math.abs(dist(O, D) / k - Math.sqrt(3)) < 1e-9 && Math.abs(dist(B, C) / k - Math.sqrt(2)) < 1e-9;
      return [
        circ(O, k, FNT, 1.4), poly([A, B, C], ACC, 1.7, ACCS), seg(B, D, GLD, 1.4), seg(O, D, FNT, 1, "3 3"),
        ...[A, B, C, D, O].map(p => dot(p, DIM, 2.4)),
        ...[[A, "A", 0, -10], [B, "B", -9, 15 * sign], [C, "C", 10, 15 * sign], [D, "D", -10, 3], [O, "O", 7, 14]].map(([p, n, x, y]) => txt(add(p, [x, y]), n, DIM, 12)),
        txt([cx, 235], sign < 0 ? "(√2 + 1)/2" : "(√2 − 1)/2", ACC, 12)
      ];
    };
    const parts = [...panel(115, -1), ...panel(325, 1)];
    return wrap(440, 270, [...parts, cap(440, 270, "Both configurations satisfy the stated data. BD is tangent at B and has the same length as BC; the official answer accepts both areas." + MM(ok))]);
  })();

  PROB["2019-hmmt-february-geometry-6"] = (() => {
    const reg = Array.from({length: 6}, (_, i) => [2 * Math.cos(i * Math.PI / 3), 2 * Math.sin(i * Math.PI / 3)]);
    const capPts = [[-1, 1], [0, 1 + Math.sqrt(3)], [1, 1], [1, -1], [0, -1 - Math.sqrt(3)], [-1, -1]];
    let ok = true;
    const panel = (cx, points, R, name) => {
      const k = 24, O = [cx, 125], P = p => add(O, [k * p[0], -k * p[1]]);
      ok = ok && points.every((p, i) => Math.abs(dist(p, points[(i + 1) % 6]) - 2) < 1e-9)
        && points.every((p, i) => points.every((q, j) => i === j || dist(p, q) >= 2 - 1e-9))
        && Math.abs(Math.max(...points.map(p => Math.hypot(...p))) + 1 - R) < 1e-9;
      return [circ(O, R * k, DIM, 1.5), ...points.map(p => circ(P(p), k, ACC, 1.3, ACCS)),
        poly(points.map(P), GLD, 1.2, "none", "3 3"), dot(O, DIM, 2.4), txt([cx, 240], name, DIM, 12)];
    };
    const parts = [...panel(110, reg, 3, "r = 3"), ...panel(330, capPts, 2 + Math.sqrt(3), "R = 2 + √3")];
    return wrap(440, 275, [...parts, cap(440, 275, "Extremal unit-disk chains: a regular hexagon of centers, and a square with two opposite equilateral caps. Dashed gold edges join consecutive centers." + MM(ok))]);
  })();

  PROB["2019-hmmt-february-geometry-7"] = (() => {
    const k = 6, Q = (x, y) => [215 + k * (x - 5), 150 - k * (y - 3.75)];
    const A = Q(5, 12), B = Q(0, 0), C = Q(14, 0), H = Q(5, 3.75), R = 65 / 8;
    const centers = [[7, -33 / 8], [12, 63 / 8], [-2, 63 / 8]].map(p => Q(...p)), anti = [[9, -12], [19, 12], [-9, 12]].map(p => Q(...p));
    const ok = centers.every(o => Math.abs(dist(o, H) / k - R) < 1e-9) && anti.every(p => Math.abs(dist(p, H) / k - 2 * R) < 1e-9);
    return wrap(430, 295, [
      circ(H, 2 * R * k, DIM, 1.7), ...centers.map((o, i) => circ(o, R * k, [ACC, GLD, FNT][i], 1.2)),
      poly(anti, FNT, 1, "none", "4 3"), poly([A, B, C], DIM, 1.6), dot(H, GLD, 3.3),
      ...[[A, "A", -9, -8], [B, "B", -11, 13], [C, "C", 11, 13], [H, "H", 11, 5], [anti[0], "A′", 0, 19], [anti[1], "B′", 11, -8], [anti[2], "C′", -11, -8]].map(([p, n, x, y]) => txt(add(p, [x, y]), n, DIM, 12)),
      cap(430, 295, "ABC is the medial triangle of A′B′C′. The three circles through H have radius 65/8; the enclosing circle has center H and radius 65/4 and touches them at A′, B′, C′." + MM(ok))
    ]);
  })();

  PROB["2019-hmmt-february-geometry-8"] = (() => {
    const p = -25 / 14, q = 12 / 7, k = 60, Q = (x, y) => [260 + k * x, 145 - k * y];
    const A = Q(p, q), B = Q(-0.5, 0), C = Q(0.5, 0), O = Q(0, q), H = Q(p, -q), N = mid(O, H);
    const ok = Math.abs((dist(A, B) + dist(A, C) + dist(B, C)) / k - 6) < 1e-9 && Math.abs(N[1] - 145) < 1e-9 && dist(A, B) < dist(A, C);
    return wrap(430, 295, [
      seg(Q(-2.4, 0), Q(1.2, 0), FNT, 1), poly([A, B, C], ACC, 1.6, ACCS),
      seg(O, H, GLD, 1.4), seg(A, H, FNT, 1, "4 3"), seg(A, O, FNT, 1, "4 3"),
      ...[A, B, C, O, H, N].map(p => dot(p, DIM, 2.7)),
      ...[[A, "A", -9, -10], [B, "B", 0, -10], [C, "C", 8, 16], [O, "O", 10, 3], [H, "H", -10, 13], [N, "N", -3, 18]].map(([p, n, x, y]) => txt(add(p, [x, y]), n, DIM, 12)),
      txt(add(mid(B, C), [0, 18]), "1", ACC, 12),
      cap(430, 295, "A = (−25/14, 12/7), B = (−1/2, 0), C = (1/2, 0). The circumcenter O and orthocenter H have opposite heights, so their midpoint N lies on BC." + MM(ok))
    ]);
  })();

  PROB["2019-hmmt-february-geometry-9"] = (() => {
    const V = {A: [0, 0, 0], B: [6, 0, 0], C: [6, 6, 0], D: [0, 6, 0], E: [0, 0, 49], F: [6, 0, 49], G: [6, 6, 49], H: [0, 6, 49]};
    const faces = [["A", "B", "C", "D"], ["E", "F", "G", "H"], ["A", "B", "F", "E"], ["B", "C", "G", "F"], ["C", "D", "H", "G"], ["D", "A", "E", "H"]];
    const {Pj, view} = projector([215, 245], 4, [3.25, 1], [-3.25, 1]);
    const S = {A: V.A, P: [6, 0, 42], Q: [6, 1, 49], R: [1, 6, 49], S: [0, 6, 42]};
    const ok = Object.values(S).every(p => p[2] === 7 * (p[0] + p[1]))
      && Math.abs(Math.hypot(...v3.sub(S.P, S.Q)) - 5 * Math.sqrt(2)) < 1e-9;
    return wrap(430, 335, [
      ...solidEdges(V, faces, view, Pj, FNT, 1.2), poly(Object.values(S).map(Pj), ACC, 2, ACCS),
      ...Object.values(S).map(p => dot(Pj(p), ACC, 2.7)),
      ...[["A", -12, 2], ["B", 12, 10], ["C", 0, 18], ["D", -12, 10], ["E", 0, -12], ["F", 14, -8], ["G", 0, -10], ["H", -14, -8]].map(([n, x, y]) => txt(add(Pj(V[n]), [x, y]), n, DIM, 12)),
      ...[["P", 13, 9], ["Q", 12, -9], ["R", -12, -9], ["S", -13, 9]].map(([n, x, y]) => txt(add(Pj(S[n]), [x, y]), n, ACC, 12)),
      txt([340, 180], "49", DIM, 12), txt([260, 292], "6", DIM, 12), txt([170, 292], "6", DIM, 12),
      cap(430, 335, "The slice is z = 7(x + y), with P and S at height 42 and Q and R at height 49. Its shadow is the base square minus a corner triangle with legs 5." + MM(ok))
    ]);
  })();

  PROB["2019-hmmt-february-geometry-10"] = (() => {
    const A = [5, 12], B = [0, 0], C = [14, 0], turn = v => [v[1], -v[0]];
    const square = (p, q) => { const d = turn(sub(q, p)); return [add(q, d), add(p, d)]; };
    const [B1, A2] = square(A, B), [C1, B2] = square(B, C), [A1, C2] = square(C, A);
    const [A3, A4] = square(A1, A2), [B3, B4] = square(B1, B2), [C3, C4] = square(C1, C2);
    const [B5, A6] = square(A3, B4), [C5, B6] = square(B3, C4), [A5, C6] = square(C3, A4);
    const final = [A5, A6, B5, B6, C5, C6], k = 1.6, Q = p => [200 + k * p[0], 155 - k * p[1]];
    const ar = ps => Math.abs(ps.reduce((s, p, i) => s + p[0] * ps[(i + 1) % ps.length][1] - p[1] * ps[(i + 1) % ps.length][0], 0)) / 2;
    const ok = ar(final) === 19444 && ar([A4, A3, B4, B3, C4, C3]) === 3956 && dist(A, B) === 13 && dist(A, C) === 15;
    return wrap(430, 340, [
      ...[[A3, B4, B5, A6], [B3, C4, C5, B6], [C3, A4, A5, C6]].map(ps => poly(ps.map(Q), GLD, 1.2, GLDS)),
      ...[[A1, A2, A3, A4], [B1, B2, B3, B4], [C1, C2, C3, C4]].map(ps => poly(ps.map(Q), ACC, 1.2, ACCS)),
      ...[[A, B, B1, A2], [B, C, C1, B2], [C, A, A1, C2]].map(ps => poly(ps.map(Q), FNT, 1.1)),
      poly([A, B, C].map(Q), DIM, 1.5), poly(final.map(Q), DIM, 2),
      ...final.map((p, i) => { const pos = Q(p), offset = mul(norm(sub(pos, [215, 155])), 16); return txt(add(pos, offset), subT(["A", "A", "B", "B", "C", "C"][i], [5, 6, 5, 6, 5, 6][i]), DIM, 12); }),
      txt(add(Q(A), [0, -8]), "A", DIM, 11), txt(add(Q(B), [-10, 14]), "B", DIM, 11), txt(add(Q(C), [12, 14]), "C", DIM, 11),
      cap(430, 340, "The three square stages: gray, blue, then gold. The outer boundary is A₅A₆B₅B₆C₅C₆; all vertices are constructed by quarter-turns from the 13–14–15 triangle." + MM(ok))
    ]);
  })();

  PROB["2026-amc-10b-3"] = (() => {
    const vertices = [[0,0,0],[3,0,0],[3,2,0],[0,2,0],[0,0,1],[3,0,1],[3,2,1],[0,2,1]];
    const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
    const { Pj, view } = projector([78, 173], 74, [1, .15], [.48, -.42]);
    const [a, b, , d, e] = vertices.map(Pj);
    const sector = (u, v) => [e, ...Array.from({ length: 19 }, (_, i) => {
      const angle = i * Math.PI / 36;
      return Pj(vertices[4].map((c, axis) => c + .5 * (u[axis] * Math.cos(angle) + v[axis] * Math.sin(angle))));
    })];
    const x = [1,0,0], y = [0,1,0], down = [0,0,-1];
    const ok = Math.hypot(...v3.sub(vertices[1], vertices[0])) === 3 && Math.hypot(...v3.sub(vertices[3], vertices[0])) === 2
      && Math.hypot(...v3.sub(vertices[4], vertices[0])) === 1;
    return wrap(430, 270, [
      ...solidEdges(vertices, faces, view, Pj),
      ...[[x,y],[x,down],[y,down]].map(([u,v]) => poly(sector(u,v), ACC, 1.2, ACCS)),
      dot(e, ACC, 3.4), txt(add(e, [3, -15]), "r = ½", ACC, 12),
      txt(add(mid(a, b), [0, 17]), "3", DIM, 12),
      txt(add(mid(a, d), [0, 18]), "2", DIM, 12),
      txt(add(mid(a, e), [-15, 0]), "1", DIM, 12),
      cap(430, 270, "The blue quarter-circle boundaries show the half-unit range of one corner bee along the three adjacent faces." + MM(ok))
    ]);
  })();
  PROB["2026-amc-12b-2"] = PROB["2026-amc-10b-3"];

  PROB["2026-amc-10b-11"] = (() => {
    const a = [66, 216], b = [361, 216], c = [176, 43];
    const d = lerp(a, b, 1/3), f = lerp(b, c, 1/4), e = lerp(c, a, 1/5);
    const ok = [[a,d,b,1/3],[b,f,c,1/4],[c,e,a,1/5]].every(([u,v,w,t]) => Math.abs(dist(u,v)/dist(u,w) - t) < 1e-9);
    return wrap(430, 260, [
      poly([a,b,c], DIM, 2), poly([d,f,e], ACC, 2, ACCS),
      ...[a,b,c,d,e,f].map(pt => dot(pt, DIM, 3)),
      txt(add(a, [-10, 15]), "A", DIM, 13), txt(add(b, [11, 15]), "B", DIM, 13), txt(add(c, [0, -12]), "C", DIM, 13),
      txt(add(d, [0, 17]), "D", ACC, 13), txt(add(e, [-12, -2]), "E", ACC, 13), txt(add(f, [12, -6]), "F", ACC, 13),
      cap(430, 260, "D, F and E divide the sides as given. Their triangle is shaded." + MM(ok))
    ]);
  })();

  PROB["2026-amc-12b-8"] = (() => {
    const vertices = [[0,0,1],[1,0,0],[0,1,0],[-1,0,0],[0,-1,0],[0,0,-1]];
    const equator = [1,2,3,4];
    const faces = equator.map((n,i) => [0,n,equator[(i+1)%4]]).concat(equator.map((n,i) => [5,n,equator[(i+1)%4]]));
    const section = equator.map(i => vertices[0].map((v,j) => (v + vertices[i][j]) / 2));
    const { Pj, view } = projector([211, 151], 91, [1, .3], [-.68, .52]);
    const upper = Pj(vertices[0]), slice = Pj([0,0,.5]), lower = Pj(vertices[5]);
    const ok = faces.every(face => face.every((n,i) => Math.abs(Math.hypot(...v3.sub(vertices[n], vertices[face[(i+1)%3]])) - Math.SQRT2) < 1e-9))
      && section.every(v => v[2] === .5);
    return wrap(430, 276, [
      seg(upper, lower, FNT, 1.3, "4 4"),
      ...solidEdges(vertices, faces, view, Pj),
      poly(section.map(Pj), ACC, 2.2, ACCS), seg(upper, slice, ACC, 1.5, "4 3"),
      dot(upper, ACC, 3), dot(slice, ACC, 3), txt(add(mid(upper,slice), [8, 0]), "½", ACC, 11),
      txt(add(mid(Pj(vertices[1]),lower), [10,16]), "√2", DIM, 12),
      cap(430, 276, "The cutting plane is perpendicular to the dashed axis and intersects it half a unit from the upper vertex." + MM(ok))
    ]);
  })();

  PROB["2026-amc-12b-10"] = (() => {
    const origin = [198, 172], scale = 7.1, point = (x,y) => [origin[0] + scale*x, origin[1] - scale*y];
    const a = point(-14,0), b = point(24,0), d = point(0,0), c = point(-8,8*Math.sqrt(3)), o = point(5,0);
    const ok = Math.abs(dist(d,c) / scale - 16) < 1e-9 && Math.abs(dist(o,c) / scale - 19) < 1e-9;
    return wrap(430, 340, [
      circ(o, 19*scale, FNT, 1.5), poly([a,b,c], DIM, 2, ACCS), seg(d,c, ACC, 1.8),
      ...[a,b,c,d].map(pt => dot(pt, DIM, 3)),
      txt(add(a, [-15, 4]), "A", DIM, 13), txt(add(b, [14, 4]), "B", DIM, 13),
      txt(add(c, [-4, -13]), "C", DIM, 13), txt(add(d, [0, 20]), "D", DIM, 13),
      txt(add(mid(a,d), [0, 16]), "14", DIM, 12), txt(add(mid(d,b), [0, 16]), "24", DIM, 12),
      txt(add(mid(c,d), [16, -3]), "16", ACC, 12),
      cap(430, 340, "AB is the diameter. The blue segment joins C to D." + MM(ok))
    ]);
  })();

  PROB["2026-amc-12b-12"] = (() => {
    const p = [116, 146], q = [194, 146], radius = dist(p,q);
    const p1 = add(q, rotv(sub(p,q), rad(120)));
    const arc = Array.from({ length: 25 }, (_, i) => add(q, rotv(sub(p,q), rad(i*5))));
    const ok = Math.abs(dist(p1,q) - radius) < 1e-9 && Math.abs(dist(arc[24],p1)) < 1e-9;
    return wrap(430, 255, [
      circ(q, radius, FNT, 1.1, "none", "4 4"), pline(arc, ACC, 2.5),
      seg(p,q,DIM,1.8), seg(q,p1,ACC,1.6), dot(p,DIM,3), dot(q,DIM,3), dot(p1,ACC,3),
      txt(add(p, [-16,0]), "P", DIM, 13), txt(add(q, [0,18]), "Q", DIM, 13), txt(add(p1, [10,-11]), "P′", ACC, 13),
      txt(add(mid(p,q), [0,16]), "1 m", DIM, 12), txt(add(q, [-6,-24]), "120°", ACC, 12),
      cap(430, 255, "Polly first turns 120° clockwise about Quentin, from P to P′. Quentin then turns about P′." + MM(ok))
    ]);
  })();

  PROB["2026-amc-12b-24"] = (() => {
    const radiusSquared = t => t*(t+2)*(t+6)/(3*t+8);
    let low=2, high=4;
    for (let i=0; i<40; i++) {
      const mid=(low+high)/2;
      if (radiusSquared(mid) < 10) low=mid;
      else high=mid;
    }
    const t=(low+high)/2, r=Math.sqrt(radiusSquared(t));
    const ab=2*t+2, ac=2*t+6, bc=2*t+8;
    const cx=(ac*ac+ab*ab-bc*bc)/(2*ab), cy=Math.sqrt(ac*ac-cx*cx);
    const scale=174/cy, draw=(x,y) => [86+scale*x,221-scale*y];
    const a=draw(0,0), b=draw(ab,0), c=draw(cx,cy), incenter=draw(t,r);
    const mids=[mid(a,b),mid(b,c),mid(c,a)];
    const ok=mids.every((pt,i) => Math.abs((dist(incenter,pt)/scale)**2 - [11,14,19][i]) < 1e-9);
    return wrap(430, 265, [
      poly([a,b,c],DIM,2), circ(incenter,r*scale,ACC,1.6,ACCS),
      ...mids.map(pt => seg(incenter,pt,DIM,1.6,"4 3")), ...mids.map(pt => dot(pt,DIM,3)),
      dot(incenter,ACC,3.5), txt(add(incenter,[-13,-8]), "I", ACC, 13),
      txt(add(a,[-10,16]), "A", DIM, 13), txt(add(b,[10,16]), "B", DIM, 13), txt(add(c,[0,-13]), "C", DIM, 13),
      cap(430, 265, "The dashed segments join the incenter to the side midpoints. Their lengths are √11, √14 and √19." + MM(ok))
    ]);
  })();

  // ---- PUMaC: figures given by plain coordinates ----------------------------------------------
  // A figure from points in ordinary coordinates (y up). The points and circles of `f` are scaled
  // to the frame; every point gets a dot and its name, in the widest gap between the lines and
  // circles through it. `segs`, `right` (vertex first), `arcs` ([vertex, arm, arm, radius, text]) and
  // `lens` ([P, Q, text, side]) name points; `quiet` points have no dot or name; `far` leaves a point
  // out of the fit; `more` returns extra parts from the map from coordinates to the frame.
  function planeFig(f, W = 420, H = 280, pad = 26) {
    const xs = [], ys = [], far = f.far || [], quiet = f.quiet || [], circles = f.circles || [], segs = f.segs || [];
    Object.entries(f.pts).forEach(([n, p]) => { if (!far.includes(n)) { xs.push(p[0]); ys.push(p[1]); } });
    circles.forEach(([c, r, , , , out]) => { if (!out) { xs.push(c[0] - r, c[0] + r); ys.push(c[1] - r, c[1] + r); } });
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 2 * pad) / (x1 - x0), (H - 2 * pad) / (y1 - y0));
    const at = p => [W / 2 + k * (p[0] - (x0 + x1) / 2), H / 2 - k * (p[1] - (y0 + y1) / 2)];
    const G = {}; Object.keys(f.pts).forEach(n => { G[n] = at(f.pts[n]); });
    const lines = segs.map(s => [G[s[0]], G[s[1]]]);
    (f.polys || []).forEach(([names]) => { const v = names.split(" "); v.forEach((n, i) => lines.push([G[n], G[v[(i + 1) % v.length]]])); });
    const parts = [];
    (f.polys || []).forEach(([names, c = DIM, fill = "none", w = 2, dash = ""]) => parts.push(poly(names.split(" ").map(n => G[n]), c, w, fill, dash)));
    circles.forEach(([c, r, col = FNT, w = 1.5, fill = "none"]) => parts.push(circ(at(c), r * k, col, w, fill)));
    segs.forEach(([p, q, c = DIM, w = 2, dash = ""]) => parts.push(seg(G[p], G[q], c, w, dash)));
    (f.right || []).forEach(([v, p, q]) => parts.push(rightAngle(G[v], G[p], G[q], 9)));
    (f.arcs || []).forEach(([v, p, q, r, s]) => {
      const u = norm(add(norm(sub(G[p], G[v])), norm(sub(G[q], G[v]))));
      parts.push(angleArc(G[v], G[p], G[q], r)); if (s) parts.push(txt(add(add(G[v], mul(u, r + 14)), [0, 4]), s, ACC, 12));
    });
    if (f.more) parts.push(...f.more(at, k, G));
    const mark = f.mark || [];
    Object.keys(G).forEach(n => {
      if (quiet.includes(n) || far.includes(n)) return;
      const P = G[n], near = [];
      lines.forEach(([a, b]) => {
        const L = dist(a, b), t = ((P[0] - a[0]) * (b[0] - a[0]) + (P[1] - a[1]) * (b[1] - a[1])) / (L * L);
        const off = Math.abs((b[0] - a[0]) * (P[1] - a[1]) - (b[1] - a[1]) * (P[0] - a[0])) / L;
        if (off > 0.5 || t < -1e-6 || t > 1 + 1e-6) return;
        if (t * L > 1) near.push(a); if ((1 - t) * L > 1) near.push(b);
      });
      circles.forEach(([c, r]) => { const C = at(c), R = r * k; if (Math.abs(dist(C, P) - R) < 0.5) [-14, 14].forEach(d => near.push(onC(C, R, (Math.atan2(P[1] - C[1], P[0] - C[0]) + d / R) * 180 / Math.PI))); });
      const c = mark.includes(n) ? ACC : DIM, name = (f.names || {})[n] || n;
      parts.push(dot(P, c, 3));
      if ((f.place || {})[n]) parts.push(txt(add(P, f.place[n]), name, c, 13));
      else if (near.length) parts.push(gapLabel(P, near, name, c, 13, 13)); else parts.push(txt(add(P, [0, -9]), name, c, 13));
    });
    (f.lens || []).forEach(([p, q, s, side = 1, d = 12]) => {
      const u = perp(norm(sub(G[q], G[p]))); parts.push(txt(add(add(mid(G[p], G[q]), mul(u, side * d)), [0, 4]), s, DIM, 12));
    });
    parts.push(cap(W, H, f.cap + MM(f.ok)));
    return wrap(W, H, parts);
  }
  // A triangle from its sides: B at the origin, C at (a, 0), A above.
  const triABC = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return [[x, Math.sqrt(c * c - x * x)], [0, 0], [a, 0]]; };
  const secondHit = (O, P, Q) => { const u = norm(sub(Q, P)), t = 2 * ((O[0] - P[0]) * u[0] + (O[1] - P[1]) * u[1]); return add(P, mul(u, t)); };
  const mirror = (P, A, B) => sub(mul(foot(P, A, B), 2), P);
  const eq = (a, b) => Math.abs(a - b) < 1e-6;
  const { circumcenterOf, orthocenterOf, incenterOf } = K;

  // ==== begin: HMMT, AHSME, BMT and Duke ====
  // ---- AHSME: figures given by plain coordinates ----------------------------------------------

  PROB["1996-ahsme-11"] = (() => {
    const O = [0, 0], ends = Array.from({ length: 12 }, (_, i) => { const m = onC(O, 2, 30 * i + 10), u = perp(norm(m)); return [add(m, u), sub(m, u)]; });
    const R = Math.sqrt(5);
    return planeFig({ pts: { O, a: [R, R], b: [-R, -R] }, quiet: ["a", "b"], circles: [[O, 2, DIM, 2]],
      more: (at, k, G) => [...ends.map(([p, q]) => seg(at(p), at(q), ACC, 2)), seg(G.O, at([0, -2]), FNT, 1.5, "5 4"), txt(add(at([0, -1]), [10, 4]), "2", DIM, 12)],
      cap: "Twelve of the segments of length 2. Each touches the circle at its midpoint.", ok: eq(dist(...ends[0]), 2) });
  })();

  PROB["1996-ahsme-30"] = (() => {
    const R = 7 / Math.sqrt(3), a = 2 * Math.asin(3 / (2 * R)) * 180 / Math.PI, b = 120 - a, O = [0, 0], at0 = [0, a, 2 * a, 3 * a, 3 * a + b, 3 * a + 2 * b].map(t => onC(O, R, 180 - t + (3 * a - 180) / 2));
    const [A, B, C, D, E, F] = at0;
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D E F", DIM, ACCS]], circles: [[O, R, FNT, 1.6]], segs: [["A", "D", ACC, 1.8, "5 4"]],
      lens: [["A", "B", "3"], ["B", "C", "3"], ["C", "D", "3"], ["D", "E", "5"], ["E", "F", "5"], ["F", "A", "5"]],
      cap: "The dashed chord divides the hexagon into two trapezoids.", ok: eq(dist(A, B), 3) && eq(dist(C, D), 3) && eq(dist(D, E), 5) && eq(dist(F, A), 5) });
  })();

  PROB["1993-ahsme-13"] = (() => {
    const A = [0, 0], B = [7, 0], C = [7, 7], D = [0, 7], P = [3, 0], Q = [7, 3], R = [4, 7], S = [0, 4];
    return planeFig({ pts: { A, B, C, D, P, Q, R, S }, quiet: ["A", "B", "C", "D", "P", "Q", "R", "S"], polys: [["A B C D", DIM], ["P Q R S", ACC, ACCS]],
      more: (at, k, G) => ["P", "Q", "R", "S"].map(n => dot(G[n], ACC, 3)), cap: "The corners of the inner square lie on the sides of the outer square.", ok: eq(4 * dist(P, Q), 20) && eq(4 * dist(A, B), 28) });
  })();

  PROB["1992-ahsme-19"] = (() => {
    const s = [-1, 1], V = {}, F = [], { Pj, view } = projector([205, 138], 72, [0.95, 0.18], [-0.45, 0.42]);
    s.forEach(a => s.forEach(b => { V["x" + a + b] = [0, a, b]; V["y" + a + b] = [a, 0, b]; V["z" + a + b] = [a, b, 0]; }));
    s.forEach(a => s.forEach(b => s.forEach(c => F.push(["x" + b + c, "y" + a + c, "z" + a + b]))));
    s.forEach(a => F.push(["x-1" + a, "y1" + a, "x1" + a, "y-1" + a], ["x" + a + "-1", "z1" + a, "x" + a + "1", "z-1" + a], ["y" + a + "-1", "z" + a + "1", "y" + a + "1", "z" + a + "-1"]));
    const W = {}, cube = []; s.forEach(a => s.forEach(b => s.forEach(c => { W["" + a + b + c] = [a, b, c]; })));
    s.forEach(a => s.forEach(b => cube.push([[a, b, -1], [a, b, 1]], [[a, -1, b], [a, 1, b]], [[-1, a, b], [1, a, b]])));
    return wrap(420, 280, [...cube.map(([p, q]) => seg(Pj(p), Pj(q), FNT, 1.3)), ...solidEdges(V, F, view, Pj, ACC, 2),
      cap(420, 280, "The cube and, in blue, the solid that remains. Its corners are the midpoints of the cube's edges." + MM(Object.values(V).every(v => eq(v3.dot(v, v), 2)) && F.length === 14))]);
  })();

  PROB["1992-ahsme-30"] = (() => {
    const h = 38, A = [-46, 0], B = [46, 0], C = [9.5, h], D = [-9.5, h], M = [0, 0], T = foot(M, A, D), U = foot(M, B, C);
    return planeFig({ pts: { A, B, C, D, M, T, U }, quiet: ["M", "T", "U"], polys: [["A B C D", DIM]], segs: [["M", "T", FNT, 1.5, "5 4"], ["M", "U", FNT, 1.5, "5 4"]],
      right: [["T", "M", "A"], ["U", "M", "B"]], lens: [["A", "D", "x", -1], ["B", "C", "x"], ["A", "B", "92", 1, 14], ["D", "C", "19", -1, 10]],
      more: (at, k, G) => [`<path d="M ${at([-dist(M, T), 0]).join(",")} A ${k * dist(M, T)} ${k * dist(M, T)} 0 0 1 ${at([dist(M, T), 0]).join(",")}" fill="${ACCS}" stroke="${ACC}" stroke-width="1.8"/>`, dot(G.M, ACC, 3)],
      cap: "One possible trapezoid. The center of the circle is on AB, and only half of the circle is drawn.", ok: eq(dist(A, B), 92) && eq(dist(C, D), 19) && T[1] < h && eq(dist(M, T), dist(M, U)) }, 420, 230, 30);
  })();

  PROB["1990-ahsme-21"] = (() => {
    const V = { A: [-0.5, 0.5, 0], B: [0.5, 0.5, 0], C: [0.5, -0.5, 0], D: [-0.5, -0.5, 0], P: [0, 0, 1.05] }, F = [["A", "B", "C", "D"], ["A", "B", "P"], ["B", "C", "P"], ["C", "D", "P"], ["D", "A", "P"]];
    const { Pj, view } = projector([210, 215], 170, [1, 0.12], [-0.42, 0.36]), L = (n, d) => txt(add(Pj(V[n]), d), n, DIM, 13);
    return wrap(420, 280, [...solidEdges(V, F, view, Pj), angleArc(Pj(V.P), Pj(V.A), Pj(V.B), 30), txt(add(Pj(V.P), [-4, 50]), "2θ", ACC, 12), ...Object.keys(V).map(n => dot(Pj(V[n]), DIM, 3)),
      L("A", [-13, 6]), L("B", [10, 14]), L("C", [14, 4]), L("D", [-13, -4]), L("P", [0, -9]), txt(add(mid(Pj(V.A), Pj(V.B)), [0, 17]), "1", DIM, 12),
      cap(420, 280, "P has the same distance from A, B, C and D." + MM(["B", "C", "D"].every(n => eq(Math.hypot(...v3.sub(V.P, V[n])), Math.hypot(...v3.sub(V.P, V.A))))))]);
  })();

  PROB["1989-ahsme-19"] = (() => {
    const O = [0, 0], A = onC(O, 1, 100), B = onC(O, 1, 190), C = onC(O, 1, 310);
    return planeFig({ pts: { A, B, C, a: onC(O, 1.2, 145), b: onC(O, 1.2, 250), c: onC(O, 1.2, 25) }, quiet: ["A", "B", "C", "a", "b", "c"], polys: [["A B C", DIM, ACCS]], circles: [[O, 1, ACC, 1.8]],
      more: (at, k, G) => [["a", "3"], ["b", "4"], ["c", "5"]].map(([n, s]) => txt(add(G[n], [0, 4]), s, ACC, 13)).concat(["A", "B", "C"].map(n => dot(G[n], DIM, 3))),
      cap: "The numbers are the lengths of the three arcs.", ok: eq(90 / 3, 120 / 4) && eq(120 / 4, 150 / 5) });
  })();

  PROB["1989-ahsme-26"] = (() => {
    const s = [-1, 1], cube = {}, O = { x0: [-1, 0, 0], x1: [1, 0, 0], y0: [0, -1, 0], y1: [0, 1, 0], z0: [0, 0, -1], z1: [0, 0, 1] }, { Pj, view } = projector([205, 138], 72, [0.95, 0.2], [-0.45, 0.42]);
    s.forEach(a => s.forEach(b => s.forEach(c => { cube["" + a + b + c] = [a, b, c]; })));
    const q = (i, a) => [[-1, -1], [-1, 1], [1, 1], [1, -1]].map(p => { const v = [...p]; v.splice(i, 0, a); return v.join(""); }), CF = [0, 1, 2].flatMap(i => [q(i, -1), q(i, 1)]);
    const OF = ["x0", "x1"].flatMap(x => ["y0", "y1"].flatMap(y => ["z0", "z1"].map(z => [x, y, z])));
    return wrap(420, 280, [...solidEdges(cube, CF, view, Pj, FNT, 1.6), ...solidEdges(O, OF, view, Pj, ACC, 2), ...Object.values(O).map(p => dot(Pj(p), ACC, 3)),
      cap(420, 280, "The corners of the octahedron are the centers of the six faces." + MM(OF.length === 8 && eq(Math.hypot(...v3.sub(O.x0, O.y0)), Math.SQRT2)))]);
  })();

  PROB["1987-ahsme-27"] = (() => {
    const { Pj, view } = projector([205, 190], 140, [0.88, 0.3], [-0.62, 0.36]), V = {}; [0, 1].forEach(a => [0, 1].forEach(b => [0, 1].forEach(c => { V["" + a + b + c] = [a, b, c]; })));
    const F = [["000", "010", "110", "100"], ["001", "011", "111", "101"], ["000", "100", "101", "001"], ["010", "110", "111", "011"], ["000", "010", "011", "001"], ["100", "110", "111", "101"]];
    const cuts = [["000", "110", "111", "001", ACC, ACCS], ["000", "100", "111", "011", GLD, GLDS], ["000", "010", "111", "101", GRN, "none"]];
    const P = n => Pj(V[n]);
    return wrap(420, 300, [...cuts.map(c => poly(c.slice(0, 4).map(P), c[4], 1.6, c[5])), ...solidEdges(V, F, view, Pj),
      txt(add(P("100"), [14, 6]), "x", DIM, 13), txt(add(P("010"), [-10, 14]), "y", DIM, 13), txt(add(P("001"), [0, -9]), "z", DIM, 13),
      cap(420, 300, "The three cuts: x = y in blue, y = z in gold and z = x in green." + MM(cuts.every((c, i) => c.slice(0, 4).every(n => V[n][i] === V[n][(i + 1) % 3]))))]);
  })();

  PROB["1986-ahsme-18"] = (() => {
    const t = Math.sqrt(5) / 2, { Pj } = projector([210, 235], 52, [1, 0], [0, 0.3]), ring = f => Array.from({ length: 73 }, (_, i) => { const a = rad(5 * i), c = Math.cos(a); return Pj([c, Math.sin(a), f(c)]); });
    return wrap(420, 280, [pline(ring(() => 0), DIM, 1.8), pline(ring(() => 3.9), DIM, 1.8), seg(Pj([-1, 0, 0]), Pj([-1, 0, 3.9]), DIM, 1.8), seg(Pj([1, 0, 0]), Pj([1, 0, 3.9]), DIM, 1.8),
      poly(ring(c => 1.95 + t * c), ACC, 2, ACCS), seg(Pj([-1, 0, 1.95 - t]), Pj([1, 0, 1.95 + t]), ACC, 1.6, "5 4"), seg(Pj([0, 0, 0]), Pj([1, 0, 0]), DIM, 1.5), dot(Pj([0, 0, 0]), DIM, 2.5), txt(add(Pj([0.5, 0, 0]), [0, -5]), "1", DIM, 12),
      cap(420, 280, "The plane cuts the cylinder in the blue ellipse. The dashed segment is its major axis." + MM(eq(2 * Math.hypot(1, t), 3)))]);
  })();

  PROB["1983-ahsme-27"] = (() => {
    const r = 10 * (Math.sqrt(5) - 2), O = [0, r], P = [0, 0], T = [10, 0], K1 = mirror(P, O, T), L = add(T, mul(sub(K1, T), 1.25)), S = [13, 0], S1 = [13, 1], S2 = [15, 0], g0 = [-3.4, 0], g1 = [16, 0];
    return planeFig({ pts: { P, T, K1, L, S, S1, S2, g0, g1 }, quiet: ["P", "T", "K1", "L", "S", "S1", "S2", "g0", "g1"], circles: [[O, r, ACC, 1.8, ACCS]],
      segs: [["g0", "g1", DIM, 2], ["L", "T", GLD, 1.6], ["S", "S1", DIM, 3], ["S1", "S2", GLD, 1.6]], lens: [["P", "T", "10 m", 1, 14], ["S", "S2", "2 m", 1, 14]],
      more: (at, k, G) => [dot(G.P, DIM, 3), txt(add(G.S1, [-14, 14]), "1 m", DIM, 12)], cap: "The gold lines are parallel rays of the sun.", ok: eq(dist(O, K1), r) && eq((L[1] - T[1]) / (T[0] - L[0]), 1 / 2) }, 420, 190);
  })();

  PROB["1980-ahsme-19"] = (() => {
    const h = Math.sqrt(6), d = 30 / (2 * h), R = Math.sqrt(100 + d * d), c = [[10, d], [8, d + h], [4, d + 2 * h]], pts = { O: [0, 0] };
    c.forEach(([x, y], i) => { pts["p" + i] = [-x, y]; pts["q" + i] = [x, y]; });
    return planeFig({ pts, quiet: Object.keys(pts).filter(n => n !== "O"), circles: [[pts.O, R, FNT, 1.6]], segs: [0, 1, 2].map(i => ["p" + i, "q" + i, ACC, 2]),
      more: (at) => c.map(([x, y], i) => txt(add(at([0, y]), [0, -5]), String(2 * x), DIM, 12)).concat(c.map(([x, y], i) => txt(add(at([x, y]), [16, 5]), subT("C", i + 1), DIM, 13))),
      cap: "The three chords are parallel, and neighbors have equal distances.", ok: c.every(([x, y]) => eq(Math.hypot(x, y), R)) }, 420, 290);
  })();

  PROB["1979-ahsme-24"] = (() => {
    const B = [0, 0], C = [5, 0], A = [-2.4, 3.2], D = [21, 12];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], lens: [["A", "B", "4", 1], ["B", "C", "5", 1, 14], ["C", "D", "20", 1, 14]], cap: "The angles at B and C are obtuse.",
      ok: eq(dist(A, B), 4) && eq(dist(C, D), 20) && eq(A[0] / 4, -0.6) && eq(D[1] / 20, 0.6) }, 420, 260, 30);
  })();

  PROB["1977-ahsme-19"] = (() => {
    const A = [0, 0], B = [6, -1], C = [7, 4], D = [1.5, 5], E = lineInt(A, C, B, D), c = [[A, B, E], [B, C, E], [C, D, E], [A, D, E]].map(t => circumcenterOf(...t)), [P, Q, R, S] = c;
    return planeFig({ pts: { A, B, C, D, E, P, Q, R, S }, mark: ["P", "Q", "R", "S"], place: { P: [0, 17], S: [-11, 4], E: [3, -12] }, polys: [["A B C D", DIM]], segs: [["A", "C", FNT, 1.6], ["B", "D", FNT, 1.6]], circles: c.map(o => [o, dist(o, E), FNT, 1.1]),
      cap: "P, Q, R and S are the centers of the circles through ABE, BCE, CDE and ADE.", ok: eq(dist(P, A), dist(P, B)) && eq(dist(R, C), dist(R, D)) }, 420, 300, 14);
  })();

  PROB["1976-ahsme-3"] = (() => {
    const A = [0, 0], B = [2, 0], C = [2, 2], D = [0, 2], K1 = [1, 0], L = [2, 1], M = [1, 2], N = [0, 1];
    return planeFig({ pts: { A, B, C, D, K1, L, M, N }, quiet: ["A", "B", "C", "D", "K1", "L", "M", "N"], polys: [["A B C D", DIM]], segs: [["A", "K1", ACC, 3], ["A", "N", ACC, 3], ["A", "L", ACC, 2], ["A", "M", ACC, 2]],
      lens: [["D", "C", "2", -1, 10]], more: (at, k, G) => ["K1", "L", "M", "N"].map(n => dot(G[n], ACC, 3)).concat(dot(G.A, DIM, 4)), cap: "The blue segments join one vertex to the midpoints of the four sides.", ok: eq(dist(A, L), dist(A, M)) });
  })();

  PROB["1976-ahsme-16"] = (() => {
    const A = [0, 0], B = [6, 0], C = [3, 4], D = [9, 0], E = [17, 0], F = [13, 3], H = [13, 0];
    return planeFig({ pts: { A, B, C, D, E, F, H }, quiet: ["H"], polys: [["A B C", DIM, ACCS], ["D E F", DIM, ACCS]], segs: [["F", "H", ACC, 1.6, "5 4"]], right: [["H", "F", "E"]],
      lens: [["A", "B", "2h", 1, 14], ["F", "H", "h", 1, 10]], more: (at, k, G) => [["A", "C"], ["B", "C"], ["D", "F"], ["E", "F"]].map(([p, q]) => ticksOn(G[p], G[q], 1)),
      cap: "The four marked sides are equal, and AB is twice the altitude from F.", ok: eq(dist(A, C), dist(D, F)) && eq(dist(A, B), 2 * dist(F, H)) }, 420, 200, 32);
  })();

  PROB["1975-ahsme-4"] = (() => {
    const P = [0, 0], Q = [1, 0], R = [1, 1], S = [0, 1], U = [2, 0], V = [1, -1];
    return planeFig({ pts: { P, Q, R, S, U, V }, quiet: ["P", "Q", "R", "S", "U", "V"], polys: [["P Q R S", GLD, GLDS], ["P R U V", ACC, ACCS]], cap: "The diagonal of the gold square is a side of the blue square.", ok: eq(dist(P, R), dist(R, U)) && eq(dist(P, R), dist(P, V)) });
  })();

  PROB["1975-ahsme-24"] = (() => {
    const t = 36, B = [0, 0], C = [10, 0], c = 10 * Math.sin(rad(t)) / Math.sin(rad(3 * t)), A = onC(B, c, 2 * t), D = lerp(A, C, c / dist(A, C)), E = [2 * A[0], 0];
    return planeFig({ pts: { A, B, C, D, E }, mark: ["D", "E"], polys: [["A B C", DIM]], circles: [[A, c, ACC, 1.6]], segs: [["A", "E", FNT, 1.5]], arcs: [["B", "C", "A", 20, "2θ"], ["C", "A", "B", 34, "θ"]],
      cap: "The circle has center A and goes through B.", ok: eq(dist(A, D), c) && eq(dist(A, E), c) }, 420, 290);
  })();

  PROB["1973-ahsme-25"] = (() => {
    const O = [0, 0], x = Math.sqrt(27), a = [-6, 0], b = [6, 0], c = [x, 3], d = [-x, 3];
    return planeFig({ pts: { O, a, b, c, d }, quiet: ["a", "b", "c", "d"], circles: [[O, 6, GRN, 2]],
      more: (at, k) => [`<path d="M ${at(a).join(",")} L ${at(b).join(",")} A ${6 * k} ${6 * k} 0 0 0 ${at(c).join(",")} L ${at(d).join(",")} A ${6 * k} ${6 * k} 0 0 0 ${at(a).join(",")} Z" fill="${GLDS}" stroke="${GLD}" stroke-width="1.8"/>`,
        seg(at([2.5, 0]), at([2.5, 3]), DIM, 1.4), txt(add(at([2.5, 1.5]), [10, 4]), "3", DIM, 12)], place: { O: [0, 17] },
      cap: "The path is 3 feet wide, and one edge passes through the center O.", ok: eq(dist(O, c), 6) });
  })();

  PROB["1972-ahsme-18"] = (() => {
    const h = Math.sqrt(40), A = [0, 0], B = [12, 0], C = [9, h], D = [3, h], E = lineInt(A, C, B, D);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM]], segs: [["A", "C", ACC, 2], ["B", "D", FNT, 1.6]], cap: "AB is twice as long as DC, and AC = 11.", ok: eq(dist(A, C), 11) && eq(dist(A, B), 2 * dist(C, D)) }, 420, 260);
  })();

  PROB["1972-ahsme-28"] = (() => {
    const cells = []; for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) if ((i + j) % 2 === 0) cells.push([i, j]);
    return planeFig({ pts: { a: [-4, -4], b: [4, -4], c: [4, 4], d: [-4, 4] }, quiet: ["a", "b", "c", "d"], circles: [[[0, 0], 4, ACC, 2, ACCS]], polys: [["a b c d", DIM]],
      more: (at, k) => cells.map(([i, j]) => { const p = at([i, j + 1]); return `<rect x="${p[0]}" y="${p[1]}" width="${k}" height="${k}" fill="${FNT}" fill-opacity="0.28"/>`; }), cap: "The disc and the board have the same width and the same center.", ok: cells.length === 32 });
  })();

  PROB["1971-ahsme-15"] = (() => {
    const L = 13, a = Math.atan2(8, 0.75 * L), r = p => rotv(p, -a), A = [0, 0], T = r([0, 8]), W = r([-0.75 * L, 0]), B = r([-L, 0]), U = r([-L, 8]);
    return planeFig({ pts: { A, T, W, B, U }, quiet: ["A", "T", "W", "B", "U"], polys: [["A T W", ACC, ACCS, 1.6], ["A T U B", DIM]], lens: [["A", "T", "8", 1]],
      more: (at, k, G) => [txt(add(mid(G.A, G.W), [-50, 20]), "¾ of the bottom", DIM, 12)], cap: "Side view of the tilted aquarium. The 10-inch edges point toward the viewer.", ok: eq(T[1], W[1]) }, 420, 260, 30);
  })();

  PROB["1971-ahsme-35"] = (() => {
    const q = 3 - 2 * Math.SQRT2, c = [0, 1, 2, 3].map(i => q ** i), e = 2.25;
    return planeFig({ pts: { V: [0, 0], a: [e, 0], b: [0, e] }, quiet: ["V", "a", "b"], segs: [["V", "a", DIM, 2], ["V", "b", DIM, 2]], circles: c.map((r, i) => [[r, r], r, i ? GRN : ACC, 1.8, i ? "none" : ACCS]), right: [["V", "a", "b"]],
      cap: "The first four circles.", ok: eq(Math.SQRT2 * (1 - q), 1 + q) });
  })();

  PROB["1970-ahsme-7"] = (() => {
    const A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], X = [0.5, Math.sqrt(3) / 2];
    return planeFig({ pts: { A, B, C, D, X }, polys: [["A B C D", DIM]], mark: ["X"], place: { X: [0, 20] }, lens: [["A", "B", "s", 1, 14]],
      more: (at, k) => [`<path d="M ${at(B).join(",")} A ${k} ${k} 0 0 0 ${at(D).join(",")}" fill="none" stroke="${ACC}" stroke-width="1.8"/>`, `<path d="M ${at(A).join(",")} A ${k} ${k} 0 0 1 ${at(C).join(",")}" fill="none" stroke="${GRN}" stroke-width="1.8"/>`],
      cap: "The blue arc has its center at A, the green arc at B.", ok: eq(dist(A, X), 1) && eq(dist(B, X), 1) });
  })();

  PROB["1970-ahsme-12"] = (() => {
    const A = [0, 0], B = [4, 0], C = [4, 2], D = [0, 2], M = [2, 1], O = [1, 1];
    return planeFig({ pts: { A, B, C, D, M, O }, mark: ["M"], polys: [["A B C D", DIM]], circles: [[O, 1, ACC, 1.8, ACCS]], segs: [["A", "C", FNT, 1.6]], more: (at, k, G) => [seg(G.O, at([1, 2]), DIM, 1.5, "5 4"), txt(add(at([1, 1.5]), [9, 4]), "r", DIM, 12)],
      place: { O: [-9, 14] }, cap: "The circle touches AB, AD and CD and goes through the midpoint M of AC.", ok: eq(dist(O, M), 1) && eq(dist(A, M), dist(M, C)) }, 420, 240, 30);
  })();

  PROB["1969-ahsme-10"] = planeFig({ pts: { a: [-2.3, 1], b: [2.3, 1], c: [-2.3, -1], d: [2.3, -1] }, quiet: ["a", "b", "c", "d"], circles: [[[0, 0], 1, ACC, 2]], segs: [["a", "b", DIM, 2], ["c", "d", DIM, 2]],
    cap: "The circle and the two parallel tangents.", ok: true }, 420, 220, 30);

  PROB["1969-ahsme-15"] = (() => {
    const O = [0, 0], A = onC(O, 1, -30), B = onC(O, 1, 30), M = mid(A, B), D = foot(M, O, A);
    return planeFig({ pts: { O, A, B, M, D }, polys: [["M D A", ACC, ACCS]], circles: [[O, 1, FNT, 1.6]], place: { M: [23, 4] }, segs: [["O", "A", DIM, 1.8], ["A", "B", DIM, 1.8], ["O", "M", DIM, 1.6]], right: [["M", "O", "B"], ["D", "M", "O"]],
      cap: "The chord AB is as long as the radius.", ok: eq(dist(A, B), 1) });
  })();

  PROB["1968-ahsme-6"] = (() => {
    const A = [0, 0], B = [7, 0], D = [1.6, 3], C = [5.2, 2.6], E = lineInt(A, D, B, C);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "E", DIM, 2], ["B", "E", DIM, 2]], arcs: [["D", "C", "E", 16], ["C", "D", "E", 16]],
      more: (at, k, G) => [angleArc(G.A, G.B, G.D, 18, GRN), angleArc(G.B, G.A, G.C, 18, GRN)], cap: "S is the sum of the two blue angles, and S′ is the sum of the two green angles.", ok: E[1] > 3 }, 420, 290);
  })();

  PROB["1968-ahsme-18"] = (() => {
    const f = 68, A = [0, 0], B = [8, 0], E = onC(B, 8, f), C = onC(B, 64 / 3, f), D = lineInt(A, C, E, add(E, [1, 0])), F = add(E, [5, 0]), X = lerp(A, E, 1.35);
    return planeFig({ pts: { A, B, C, D, E, F, X }, quiet: ["X"], polys: [["A B C", DIM]], segs: [["D", "F", ACC, 1.8], ["A", "X", GRN, 1.8]], arcs: [["E", "F", "X", 26], ["E", "X", "C", 20]], lens: [["A", "B", "8", 1, 14], ["D", "E", "5", 1, 8]],
      place: { E: [12, 16], D: [-12, 2] }, cap: "Line DEF is parallel to AB. The two marked angles at E are equal.", ok: eq(dist(D, E), 5) && eq(D[1], E[1]) }, 420, 320);
  })();

  PROB["1967-ahsme-3"] = PROB["1963-ahsme-15"] = (() => {
    const A = [0, Math.sqrt(3) / 2], B = [-0.5, 0], C = [0.5, 0], r = Math.sqrt(3) / 6, O = [0, r], q = [45, 135, 225, 315].map(t => onC(O, r, t));
    return planeFig({ pts: { A, B, C, a: q[0], b: q[1], c: q[2], d: q[3] }, quiet: ["A", "B", "C", "a", "b", "c", "d"], polys: [["A B C", DIM], ["a b c d", ACC, ACCS]], circles: [[O, r, FNT, 1.6]],
      cap: "The equilateral triangle, its inscribed circle and a square inscribed in the circle.", ok: eq(dist(O, foot(O, A, B)), r) && eq(dist(q[0], q[1]), r * Math.SQRT2) });
  })();

  PROB["1967-ahsme-21"] = (() => {
    const C = [0, 0], A = [0, 3], B = [4, 0], A1 = [1.5, 0], R = [6, 0], P = [6, 1.5], Q = [8, 0], P1 = [6.75, 0];
    return planeFig({ pts: { A, B, C, A1, P, Q, R, P1 }, names: { A1: subT("A", 1), P1: subT("P", 1) }, polys: [["A B C", DIM, ACCS], ["P Q R", DIM, ACCS]], segs: [["A", "A1", ACC, 1.8], ["P", "P1", ACC, 1.8]], right: [["C", "A", "B"], ["R", "P", "Q"]],
      lens: [["A", "B", "5"], ["A", "C", "3", 1]], cap: "The blue segments bisect the angles A and P. PQ is as long as A₁B, and PR is as long as A₁C.", ok: eq(dist(A1, B) / dist(A1, C), 5 / 3) && eq(dist(P, Q), dist(A1, B)) && eq(dist(P, R), dist(A1, C)) }, 420, 220, 30);
  })();

  PROB["1967-ahsme-32"] = (() => {
    const t = Math.acos(44 / 64) * 180 / Math.PI, O = [0, 0], A = [-8, 0], C = [3, 0], B = onC(O, 4, 180 - t), D = onC(O, 6, -t);
    return planeFig({ pts: { A, B, C, D, O }, polys: [["A B C D", DIM]], segs: [["A", "C", FNT, 1.6], ["B", "D", FNT, 1.6]], lens: [["A", "O", "8"], ["O", "C", "3", 1, 8], ["B", "O", "4", 1, 10], ["O", "D", "6", 1, 10], ["A", "B", "6"]], cap: "The diagonals AC and BD meet at O.",
      ok: eq(dist(A, B), 6) }, 420, 280);
  })();

  PROB["1966-ahsme-4"] = planeFig({ pts: { a: [-1, -1], b: [1, -1], c: [1, 1], d: [-1, 1] }, quiet: ["a", "b", "c", "d"], polys: [["a b c d", DIM]], circles: [[[0, 0], Math.SQRT2, ACC, 1.8], [[0, 0], 1, GRN, 1.8]],
    more: at => [txt(add(at([0, Math.SQRT2]), [0, 17]), "I", ACC, 13), txt(add(at([0, -1]), [0, -8]), "II", GRN, 13)], cap: "Circle I goes through the corners of the square, and circle II touches its sides.", ok: true });

  PROB["1965-ahsme-2"] = (() => {
    const O = [0, 0], v = [0, 60, 120, 180, 240, 300].map(t => onC(O, 1, t)), [A, B, C, D, E, F] = v;
    return planeFig({ pts: { A, B, C, D, E, F }, quiet: ["A", "B", "C", "D", "E", "F"], polys: [["A B C D E F", DIM]], circles: [[O, 1, FNT, 1.6]], more: at => [pline(Array.from({ length: 21 }, (_, i) => at(onC(O, 1, 60 + 3 * i))), GLD, 3), seg(at(B), at(C), ACC, 3)],
      cap: "One side of the hexagon in blue and the shorter arc it cuts off in gold.", ok: eq(dist(A, B), 1) });
  })();

  PROB["1965-ahsme-25"] = (() => {
    const A = [0, 0], B = [4, 0], E = [8, 0], C = [5, 3.4], D = [0.6, 2.6];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "E", DIM, 2], ["A", "C", ACC, 1.8], ["C", "E", ACC, 1.8]], arcs: [["C", "A", "E", 20]], more: (at, k, G) => [ticksOn(G.A, G.B, 1), ticksOn(G.B, G.E, 1)],
      cap: "The quadrilateral is not special here, so the marked angle ACE is not a right angle.", ok: eq(dist(A, B), dist(B, E)) }, 420, 230);
  })();

  PROB["1965-ahsme-35"] = (() => {
    const w = Math.sqrt(5), A = [0, 0], B = [5, 0], C = [5, w], D = [0, w], O = mid(A, C), u = perp(norm(sub(C, A))), P = lineInt(O, add(O, u), A, B), Q = lineInt(O, add(O, u), C, D);
    return planeFig({ pts: { A, B, C, D, P, Q }, quiet: ["P", "Q"], polys: [["A B C D", DIM, ACCS]], segs: [["P", "Q", ACC, 2, "6 4"], ["A", "C", FNT, 1.4]], lens: [["A", "B", "5", 1, 14]], more: (at, k, G) => [txt(add(lerp(G.P, G.Q, 0.78), [18, 4]), "√6", DIM, 12)],
      cap: "Folding along the dashed crease brings C onto A.", ok: eq(dist(P, Q), Math.sqrt(6)) && eq(dist(P, A), dist(P, C)) }, 420, 230, 30);
  })();

  PROB["1964-ahsme-10"] = (() => {
    const h = Math.SQRT2, A = [0, 0], B = [Math.SQRT2, 0], C = [h / 2, h / 2], D = [h / 2, -h / 2], T = [0.35, h], H = [0.35, 0];
    return planeFig({ pts: { A, B, C, D, T, H }, quiet: ["A", "B", "C", "D", "T", "H"], polys: [["A D B C", DIM], ["A B T", ACC, ACCS]], segs: [["T", "H", ACC, 1.6, "5 4"]], right: [["H", "T", "B"]], lens: [["A", "D", "s", -1]],
      cap: "The base of the blue triangle is a diagonal of the square.", ok: eq(dist(A, D), 1) && eq(dist(A, B) * dist(T, H) / 2, 1) }, 420, 290);
  })();

  PROB["1963-ahsme-6"] = (() => {
    const B = [0, 0], A = [1, 0], D = [0, Math.sqrt(3)], C = mid(A, D);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B D", DIM, ACCS]], segs: [["B", "C", ACC, 1.8]], right: [["B", "A", "D"]], more: (at, k, G) => [ticksOn(G.A, G.B, 1), ticksOn(G.B, G.C, 1), ticksOn(G.A, G.C, 2), ticksOn(G.C, G.D, 2)],
      cap: "AC = CD and AB = BC.", ok: eq(dist(A, B), dist(B, C)) });
  })();

  PROB["1963-ahsme-22"] = (() => {
    const O = [0, 0], B = onC(O, 1, 270), A = onC(O, 1, 150), C = onC(O, 1, 342), E = onC(O, 1, 66);
    return planeFig({ pts: { A, B, C, E, O }, polys: [["A B C", DIM, ACCS]], circles: [[O, 1, FNT, 1.6]], segs: [["O", "E", ACC, 1.8], ["O", "B", ACC, 1.8], ["B", "E", ACC, 1.8]],
      more: at => { const M = mid(A, C); return [rightAngle(at(M), at(E), at(C), 9), txt(add(at(onC(O, 1, 210)), [-20, 8]), "120°", DIM, 12), txt(add(at(onC(O, 1, 306)), [14, 14]), "72°", DIM, 12)]; },
      cap: "OE is perpendicular to AC.", ok: eq((E[0] - O[0]) * (C[0] - A[0]) + (E[1] - O[1]) * (C[1] - A[1]), 0) });
  })();

  PROB["1962-ahsme-23"] = (() => {
    const A = [0, 0], B = [7, 0], C = [4.4, 4.6], D = [4.4, 0], E = foot(A, B, C);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM]], segs: [["C", "D", ACC, 1.8], ["A", "E", ACC, 1.8]], right: [["D", "C", "B"], ["E", "A", "C"]], cap: "CD and AE are altitudes.", ok: eq(dist(A, B) * dist(C, D), dist(B, C) * dist(A, E)) });
  })();

  PROB["1962-ahsme-37"] = (() => {
    const A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], E = [0.36, 0], F = [0, 0.36];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM], ["C D F E", ACC, ACCS]], lens: [["B", "C", "1", -1, 11]], more: (at, k, G) => [ticksOn(G.A, G.E, 1), ticksOn(G.A, G.F, 1)],
      cap: "One position of E and F with AE = AF, not the one with the largest area.", ok: eq(dist(A, E), dist(A, F)) });
  })();

  PROB["1961-ahsme-10"] = (() => {
    const A = [0, 6 * Math.sqrt(3)], B = [-6, 0], C = [6, 0], D = [0, 0], E = mid(A, D);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM]], segs: [["A", "D", FNT, 1.8], ["B", "E", ACC, 2]], right: [["D", "A", "C"]], lens: [["A", "B", "12", -1], ["A", "C", "12"]], cap: "D is the foot of the altitude from A, and E is the midpoint of AD.", ok: eq(dist(A, B), 12) });
  })();

  PROB["1961-ahsme-25"] = (() => {
    const b = 180 / 7, B = [0, 0], c = 1 / (2 * Math.sin(rad(b / 2))), C = onC(B, c, 0), A = onC(B, c, b), Q = onC(B, 1, b), P = [2 * Q[0], 0];
    return planeFig({ pts: { A, B, C, P, Q }, polys: [["A B C", DIM]], segs: [["A", "P", ACC, 1.8], ["P", "Q", ACC, 1.8]], more: (at, k, G) => [["A", "C"], ["A", "P"], ["P", "Q"], ["Q", "B"]].map(([p, q]) => ticksOn(G[p], G[q], 1)),
      cap: "The four marked segments are equal, and BA = BC.", ok: eq(dist(A, C), 1) && eq(dist(A, P), 1) && eq(dist(P, Q), 1) }, 420, 230);
  })();

  PROB["1960-ahsme-6"] = planeFig({ pts: { a: [-1, -1], b: [1, -1], c: [1, 1], d: [-1, 1] }, quiet: ["a", "b", "c", "d"], polys: [["a b c d", ACC, ACCS]], circles: [[[0, 0], Math.SQRT2, DIM, 2]], cap: "The circumference is 100 inches.", ok: true });

  PROB["1960-ahsme-7"] = planeFig({ pts: { O: [0, 0], T: [2, 0] }, quiet: ["T"], circles: [[[0, 0], 2, DIM, 2], [[1, 0], 1, ACC, 1.8, ACCS]], place: { O: [-12, 4] },
    more: at => [dot(at([2, 0]), DIM, 3), txt(add(at([1, 0]), [0, 4]), "I", ACC, 13), txt(add(at([-1.2, 0]), [0, 4]), "II", DIM, 13)], cap: "Circle I goes through the center O of circle II and touches circle II.", ok: true });

  PROB["1960-ahsme-35"] = (() => {
    const r = 5 / Math.PI, O = [0, 0], h = r * Math.cos(rad(36)), c = 2 * r * Math.sin(rad(36)), x = (-c + Math.sqrt(c * c + 64)) / 2, P = [-c / 2 - x, h], A = [-c / 2, h], B = [c / 2, h], d = dist(O, P);
    const T = add(P, mul(rotv(norm(sub(O, P)), -Math.asin(r / d)), Math.sqrt(d * d - r * r)));
    return planeFig({ pts: { P, A, B, T }, quiet: ["A", "B", "T"], circles: [[O, r, DIM, 2]], segs: [["P", "B", ACC, 1.8], ["P", "T", GRN, 1.8]], lens: [["P", "T", "t", -1]],
      more: at => [["A", A], ["B", B], ["T", T]].map(([, p]) => dot(at(p), DIM, 3)).concat([txt(add(at([0, r]), [0, -7]), "m", DIM, 13), txt(add(at([0, -r]), [0, -8]), "n", DIM, 13)]),
      cap: "The secant cuts the circle into arcs of lengths m and n.", ok: eq(dist(P, T) ** 2, 16) && eq(dist(O, T), r) && eq(dist(P, A) * dist(P, B), 16) }, 420, 240, 30);
  })();

  PROB["1960-ahsme-37"] = (() => {
    const A = [2.4, 4], B = [0, 0], C = [7, 0], H = [2.4, 0], P = lerp(B, A, 0.4), Q = lerp(C, A, 0.4), R = [Q[0], 0], S = [P[0], 0];
    return planeFig({ pts: { A, B, C, H, P, Q, R, S }, quiet: ["A", "B", "C", "H", "P", "Q", "R", "S"], polys: [["A B C", DIM], ["P Q R S", ACC, ACCS]], segs: [["A", "H", FNT, 1.5, "5 4"]], right: [["H", "A", "B"]], lens: [["Q", "R", "x", -1, 10]],
      more: (at, k, G) => [txt(add(lerp(G.A, G.H, 0.45), [10, 0]), "h", DIM, 13), txt(add(mid(G.B, G.C), [0, 18]), "b", DIM, 13)], cap: "One side of the rectangle lies on the base of the triangle.", ok: eq(P[1], Q[1]) }, 420, 260, 30);
  })();

  PROB["1960-ahsme-40"] = (() => {
    const C = [0, 0], A = [4, 0], B = [0, 3], P = lineInt(C, onC(C, 1, 30), A, B), Q = lineInt(C, onC(C, 1, 60), A, B);
    return planeFig({ pts: { A, B, C, P, Q }, quiet: ["P", "Q"], polys: [["A B C", DIM]], segs: [["C", "P", ACC, 1.8], ["C", "Q", ACC, 1.8]], arcs: [["C", "A", "P", 30], ["C", "P", "Q", 26], ["C", "Q", "B", 30]], lens: [["B", "C", "3", 1], ["C", "A", "4", 1, 14]],
      cap: "The two blue segments divide the right angle at C into three equal parts.", ok: eq(dist(A, B), 5) }, 420, 280);
  })();

  PROB["1959-ahsme-31"] = (() => {
    const s = 2, r = Math.sqrt(5), a = [-1, 0], b = [1, 0], c = [1, 2], d = [-1, 2];
    return planeFig({ pts: { a, b, c, d, p: [-r, 0], q: [r, r] }, quiet: ["a", "b", "c", "d", "p", "q"], polys: [["a b c d", ACC, ACCS]],
      more: (at, k) => [`<path d="M ${at([-r, 0]).join(",")} A ${r * k} ${r * k} 0 0 1 ${at([r, 0]).join(",")} Z" fill="none" stroke="${DIM}" stroke-width="2"/>`, txt(add(at([0, 1]), [0, 4]), "40", DIM, 13)], cap: "The square in the semicircle has area 40.", ok: eq(dist([0, 0], c), r) && eq(dist(a, b), s) }, 420, 230);
  })();

  PROB["1959-ahsme-36"] = (() => {
    const B = [0, 0], C = [80, 0], A = onC(B, 17, 60);
    return planeFig({ pts: { A, B, C }, quiet: ["A", "B", "C"], polys: [["A B C", DIM, ACCS]], arcs: [["B", "C", "A", 24, "60°"]], more: (at, k, G) => [txt(add(mid(G.B, G.C), [0, 18]), "80", DIM, 12)], cap: "The other two sides have the sum 90.", ok: eq(dist(A, B) + dist(A, C), 90) }, 420, 150, 32);
  })();

  PROB["1959-ahsme-41"] = planeFig({ pts: { a: [-33, 0], b: [33, 0] }, quiet: ["a", "b"], segs: [["a", "b", DIM, 2]], circles: [[[0, 4], 4, ACC, 1.8, ACCS], [[-16, 16], 16, FNT, 1.8], [[16, 16], 16, FNT, 1.8]],
    more: at => [seg(at([0, 4]), at([0, 8]), DIM, 1.4), txt(add(at([0, 6]), [9, 5]), "4", DIM, 12)], cap: "All three circles touch the line and one another.", ok: eq(Math.hypot(16, 12), 20) }, 420, 240, 20);

  PROB["1958-ahsme-16"] = (() => {
    const O = [0, 0], v = [0, 60, 120, 180, 240, 300].map(t => onC(O, 1, t)), [A, B, C, D, E, F] = v;
    return planeFig({ pts: { A, B, C, D, E, F }, quiet: ["A", "B", "C", "D", "E", "F"], polys: [["A B C D E F", DIM]], circles: [[O, Math.sqrt(3) / 2, ACC, 1.8, ACCS]], more: at => [txt(add(at(O), [0, 4]), "100π", DIM, 13)], cap: "The circle touches all six sides. Its area is 100π.", ok: eq(dist(O, mid(A, B)), Math.sqrt(3) / 2) });
  })();

  PROB["1958-ahsme-19"] = (() => {
    const C = [0, 0], B = [1, 0], A = [0, 3], H = foot(C, A, B), P = r => rotv(r, Math.PI / 2 + Math.atan2(1, 3));
    const [A2, B2, C2, H2] = [A, B, C, H].map(P);
    return planeFig({ pts: { A: A2, B: B2, C: C2, H: H2 }, quiet: ["A", "B", "C", "H"], polys: [["A B C", DIM]], segs: [["C", "H", ACC, 1.8]], right: [["C", "A", "B"], ["H", "C", "A"]],
      lens: [["B", "C", "a", -1], ["A", "C", "b", 1, 14], ["H", "B", "r", -1, 9], ["A", "H", "s", -1, 9]],
      cap: "The hypotenuse c is made of r and s, and b is three times a.", ok: eq(dist(A, C), 3 * dist(B, C)) }, 420, 200, 34);
  })();

  PROB["1958-ahsme-31"] = (() => {
    const A = [0, 8], B = [-6, 0], C = [6, 0], H = [0, 0];
    return planeFig({ pts: { A, B, C, H }, quiet: ["A", "B", "C", "H"], polys: [["A B C", DIM, ACCS]], segs: [["A", "H", ACC, 1.8, "5 4"]], right: [["H", "A", "C"]], lens: [["A", "H", "8", 1, 10]], more: (at, k, G) => [ticksOn(G.A, G.B, 1), ticksOn(G.A, G.C, 1)], cap: "The perimeter is 32.", ok: eq(dist(A, B) * 2 + dist(B, C), 32) });
  })();

  PROB["1958-ahsme-36"] = (() => {
    const [A, B, C] = triABC(80, 70, 30), H = [A[0], 0];
    return planeFig({ pts: { A, B, C, H }, quiet: ["A", "B", "C", "H"], polys: [["A B C", DIM, ACCS]], segs: [["A", "H", ACC, 1.8, "5 4"]], right: [["H", "A", "C"]], lens: [["A", "B", "30", -1, 14], ["A", "C", "70", 1, 14]], more: (at, k, G) => [txt(add(mid(G.B, G.C), [0, 18]), "80", DIM, 12)],
      cap: "The dashed altitude divides the side of length 80 into two segments.", ok: eq(dist(A, C), 70) && eq(dist(A, B), 30) }, 420, 220, 34);
  })();

  PROB["1958-ahsme-42"] = (() => {
    const O = [0, 0], A = [0, 10], B = [-9.6, 2.8], C = [9.6, 2.8], E = [Math.sqrt(64 - 51.84), 2.8], D = secondHit(O, A, E);
    return planeFig({ pts: { A, B, C, D, E, O }, polys: [["A B C", DIM]], circles: [[O, 10, FNT, 1.6]], segs: [["A", "D", ACC, 1.8]], lens: [["A", "C", "12", 1], ["A", "B", "12", -1]], more: (at, k, G) => [txt(add(mid(G.A, G.E), [-9, 8]), "8", DIM, 12)], place: { E: [12, 15] },
      cap: "AB = AC = 12 and AE = 8.", ok: eq(dist(A, C), 12) && eq(dist(A, E), 8) }, 420, 290);
  })();

  PROB["1958-ahsme-43"] = (() => {
    const C = [0, 0], A = [Math.sqrt(48), 0], B = [0, 2], D = [0, 1], E = mid(A, C);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM]], segs: [["A", "D", ACC, 1.8], ["B", "E", GRN, 1.8]], right: [["C", "A", "B"]], cap: "The medians are AD = 7 and BE = 4.", ok: eq(dist(A, D), 7) && eq(dist(B, E), 4) }, 420, 170, 34);
  })();

  PROB["1958-ahsme-48"] = (() => {
    const O = [0, 0], A = [-5, 0], B = [5, 0], C = [-1, 0], D = [1, 0], P = onC(O, 5, 52);
    return planeFig({ pts: { A, B, C, D, O, P }, circles: [[O, 5, DIM, 1.8]], segs: [["A", "B", FNT, 1.6], ["C", "P", ACC, 2], ["P", "D", ACC, 2]], place: { C: [-4, 18], O: [0, 18], D: [6, 18] }, cap: "AC = 4 and DB = 4 on the diameter AB = 10. P is one point of the circle.", ok: eq(dist(A, C), 4) && eq(dist(B, D), 4) });
  })();

  PROB["1957-ahsme-31"] = (() => {
    const x = 1 - Math.SQRT1_2, pts = { a: [0, 0], b: [1, 0], c: [1, 1], d: [0, 1], p: [x, 0], q: [1 - x, 0], r: [1, x], s: [1, 1 - x], t: [1 - x, 1], u: [x, 1], v: [0, 1 - x], w: [0, x] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["a b c d", FNT, "none", 1.6], ["p q r s t u v w", ACC, ACCS]], more: at => [txt(add(at([0.5, 0]), [0, 18]), "1", DIM, 12)], cap: "Four equal corners are cut off, and a regular octagon remains.", ok: eq(dist(pts.p, pts.q), dist(pts.q, pts.r)) });
  })();

  PROB["1956-ahsme-30"] = (() => {
    const h = Math.sqrt(6), s = 2 * Math.SQRT2, A = [0, h], B = [-s / 2, 0], C = [s / 2, 0], H = [0, 0];
    return planeFig({ pts: { A, B, C, H }, quiet: ["A", "B", "C", "H"], polys: [["A B C", DIM, ACCS]], segs: [["A", "H", ACC, 1.8, "5 4"]], right: [["H", "A", "C"]], lens: [["A", "H", "√6", 1, 13]], cap: "The triangle is equilateral.", ok: eq(dist(A, B), dist(B, C)) });
  })();

  PROB["1956-ahsme-35"] = (() => {
    const O = [0, 0], A = onC(O, 16, 30), B = onC(O, 16, 90), C = onC(O, 16, 150);
    return planeFig({ pts: { O, A, B, C }, quiet: ["A", "B", "C"], polys: [["O A B C", ACC, ACCS]], circles: [[O, 16, DIM, 1.8]], lens: [["O", "A", "16", -1, 12]], cap: "Two sides of the rhombus are radii and two are chords.", ok: eq(dist(A, B), 16) && eq(dist(B, C), 16) });
  })();

  PROB["1956-ahsme-37"] = (() => {
    const h = Math.sqrt(3) / 2, A = [-h, 0], B = [0, 0.5], C = [h, 0], D = [0, -0.5];
    return planeFig({ pts: { A, B, C, D }, quiet: ["A", "B", "C", "D"], polys: [["A B C D", DIM, ACCS]], segs: [["B", "D", ACC, 1.8]], arcs: [["A", "B", "D", 28, "60°"]], more: (at, k, G) => [txt(add(mid(G.B, G.D), [22, 4]), "3/16 in", DIM, 12)], cap: "The estate as it appears on the map.", ok: eq(dist(A, B), dist(B, D)) }, 420, 230);
  })();

  PROB["1956-ahsme-50"] = (() => {
    const C = [0, 0], B = onC(C, 1, -58), A = onC(C, 1, -122), u = rotv(sub(B, C), Math.PI / 2), D = add(C, u), E = add(B, u);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["B C D E", DIM, ACCS], ["A B C", DIM]], segs: [["A", "D", ACC, 1.8]], arcs: [["A", "B", "D", 24, "x"]], more: (at, k, G) => [ticksOn(G.C, G.A, 1), ticksOn(G.C, G.B, 1)], cap: "CA = CB, and BCDE is a square.", ok: eq(dist(C, D), 1) && eq(dist(E, D), 1) }, 420, 290);
  })();

  PROB["1955-ahsme-21"] = (() => {
    const A = [0, 0], B = [5, 0], C = [3.2, 2.4], H = [3.2, 0];
    return planeFig({ pts: { A, B, C, H }, quiet: ["A", "B", "C", "H"], polys: [["A B C", DIM, ACCS]], segs: [["C", "H", ACC, 1.8, "5 4"]], right: [["C", "A", "B"], ["H", "C", "A"]], more: (at, k, G) => [txt(add(mid(G.A, G.B), [0, 18]), "c", DIM, 13)], cap: "The triangle has area A. The dashed segment is the altitude asked for.", ok: eq(dist(A, C) ** 2 + dist(B, C) ** 2, 25) }, 420, 240, 30);
  })();

  PROB["1955-ahsme-31"] = (() => {
    const A = [0, Math.sqrt(3)], B = [-1, 0], C = [1, 0], P = lerp(A, B, Math.SQRT1_2), Q = lerp(A, C, Math.SQRT1_2), M = mid(P, B), N = mid(Q, C);
    return planeFig({ pts: { A, B, C, P, Q, M, N }, quiet: ["A", "B", "C", "P", "Q", "M", "N"], polys: [["A B C", DIM], ["P Q C B", DIM, ACCS]], segs: [["M", "N", ACC, 1.8, "5 4"]], lens: [["A", "C", "2"]], cap: "The dashed segment is the median of the trapezoid.", ok: eq((dist(P, Q) + 2) / 2 * P[1], Math.sqrt(3) / 2) });
  })();

  PROB["1955-ahsme-34"] = (() => {
    const O = [0, 0], Q = [12, 0], t = [60, -60].map(a => [onC(O, 9, a), onC(Q, 3, a)]);
    return planeFig({ pts: { O, Q }, quiet: ["O", "Q"], circles: [[O, 9, FNT, 1.8, GLDS], [Q, 3, FNT, 1.8, GLDS]],
      more: (at, k) => [`<path d="M ${at(t[0][0]).join(",")} L ${at(t[0][1]).join(",")} A ${3 * k} ${3 * k} 0 0 1 ${at(t[1][1]).join(",")} L ${at(t[1][0]).join(",")} A ${9 * k} ${9 * k} 0 1 1 ${at(t[0][0]).join(",")} Z" fill="none" stroke="${ACC}" stroke-width="2.5"/>`,
        txt(add(at(O), [0, 4]), "18 in.", DIM, 12), txt(add(at(Q), [0, 4]), "6 in.", DIM, 12)], cap: "The poles from above, with their diameters. The wire is blue.", ok: eq(t[0][0][0] * (t[0][1][0] - t[0][0][0]) + t[0][0][1] * (t[0][1][1] - t[0][0][1]), 0) }, 420, 260);
  })();

  PROB["1955-ahsme-48"] = (() => {
    const A = [2, 4.4], B = [0, 0], C = [7, 0], E = mid(B, C), F = mid(A, C), D = mid(A, B), H = add(F, sub(E, A)), G = lineInt(F, E, B, H);
    return planeFig({ pts: { A, B, C, D, E, F, G, H }, polys: [["A B C", DIM, ACCS]], segs: [["A", "E", FNT, 1.6], ["B", "F", FNT, 1.6], ["C", "D", FNT, 1.6], ["F", "H", ACC, 1.8], ["B", "H", ACC, 1.8], ["H", "E", ACC, 1.8], ["F", "G", GRN, 1.8]],
      cap: "FH is parallel to AE and has the same length. FE extended meets BH at G.", ok: eq(dist(F, H), dist(A, E)) }, 420, 300);
  })();

  PROB["1954-ahsme-26"] = (() => {
    const A = [-3, 0], C = [3, 0], B = [5, 0], P = [0, 0], Q = [4, 0], D = [6, 0], T = foot(P, D, onC(D, 1, 150)), U = foot(Q, D, T);
    return planeFig({ pts: { A, B, C, D, T, U }, quiet: ["T", "U"], circles: [[P, 3, ACC, 1.8], [Q, 1, GRN, 1.8]], segs: [["A", "D", DIM, 1.8], ["D", "T", GLD, 1.8]], place: { C: [-11, 16], B: [9, 16], D: [10, -8] }, cap: "AC and CB are diameters. The gold line touches both circles.", ok: eq(dist(P, T), 3) && eq(dist(Q, U), 1) && eq(dist(A, C), 3 * dist(C, B)) }, 420, 260);
  })();

  PROB["1954-ahsme-31"] = (() => {
    const B = [-Math.sin(rad(20)), 0], C = [Math.sin(rad(20)), 0], A = [0, Math.cos(rad(20))], O = lineInt(B, onC(B, 1, 27), C, onC(C, 1, 110 + 27));
    return planeFig({ pts: { A, B, C, O }, polys: [["A B C", DIM]], segs: [["O", "B", ACC, 1.8], ["O", "C", ACC, 1.8]], arcs: [["B", "C", "O", 24], ["C", "O", "A", 24]], more: (at, k, G) => [angleArc(G.A, G.B, G.C, 26), txt(add(G.A, [0, 44]), "40°", ACC, 12), ticksOn(G.A, G.B, 1), ticksOn(G.A, G.C, 1)], cap: "The two marked angles at B and C are equal.",
      ok: eq(dist(A, B), dist(A, C)) }, 420, 300);
  })();

  PROB["1954-ahsme-45"] = (() => {
    const A = [0, 0], C = [6, 0], B = [3, 1.9], D = [3, -1.9], p = t => [[t, 1.9 * t / 3], [t, -1.9 * t / 3]], [P, Q] = p(1.9);
    return planeFig({ pts: { A, B, C, D, P, Q }, quiet: ["P", "Q"], polys: [["A B C D", DIM]], segs: [["B", "D", FNT, 1.5, "5 4"], ["P", "Q", ACC, 2.2]], more: (at, k, G) => [seg(G.A, at([1.9, 0]), GRN, 1.6)], cap: "One of the segments in blue. The green line is its distance from A.", ok: eq(dist(A, B), dist(B, C)) }, 420, 260);
  })();

  PROB["1954-ahsme-47"] = (() => {
    const A = [-5, 0], B = [5, 0], M = [0, 0], R = [0, 3], T = [4, 0];
    return planeFig({ pts: { A, B, M, R, T }, segs: [["A", "B", DIM, 2], ["M", "R", DIM, 1.8], ["R", "T", ACC, 1.8, "5 4"]], right: [["M", "R", "B"]], mark: ["T"], lens: [["M", "R", "q", 1, 10], ["R", "T", "½p", 1, 14]], more: (at, k) => [pline(Array.from({ length: 23 }, (_, i) => at(onC(R, 5, -50 + 2 * i))), ACC, 1.6)],
      cap: "M is the midpoint of AB = p. The arc has center R and radius half of AB.", ok: eq(dist(R, T), 5) && eq(dist(A, B) / 2, 5) }, 420, 200, 30);
  })();

  PROB["1953-ahsme-15"] = (() => {
    const s = Math.SQRT1_2;
    return planeFig({ pts: { a: [-1, -1], b: [1, -1], c: [1, 1], d: [-1, 1], e: [-s, -s], f: [s, -s], g: [s, s], h: [-s, s] }, quiet: [..."abcdefgh"], polys: [["a b c d", DIM], ["e f g h", ACC, ACCS]], circles: [[[0, 0], 1, FNT, 1.8]], cap: "The original square, the circular piece and the last square.", ok: eq(Math.hypot(s, s), 1) });
  })();

  PROB["1953-ahsme-46"] = (() => {
    const A = [0, 0], B = [4, 0], C = [4, 3], D = [0, 3];
    return planeFig({ pts: { A, B, C, D }, quiet: ["A", "B", "C", "D"], polys: [["A B C D", DIM]], segs: [["A", "C", ACC, 2]], cap: "The short-cut saves half of the longer side.", ok: eq(7 - dist(A, C), 2) }, 420, 240);
  })();

  PROB["1953-ahsme-50"] = (() => {
    const [A, B, C] = triABC(14, 15, 13), I = incenterOf(A, B, C), T = [6, 0];
    return planeFig({ pts: { A, B, C, I, T }, quiet: ["A", "B", "C", "I", "T"], polys: [["A B C", DIM]], circles: [[I, 4, ACC, 1.8, ACCS]], segs: [["I", "T", DIM, 1.5]], right: [["T", "I", "C"]], more: (at, k, G) => [dot(G.I, DIM, 3), dot(G.T, DIM, 3), txt(add(mid(G.I, G.T), [9, 4]), "4", DIM, 12), txt(add(mid(G.B, G.T), [0, 18]), "6", DIM, 12), txt(add(mid(G.C, G.T), [0, 18]), "8", DIM, 12)],
      cap: "The circle touches the bottom side 6 and 8 units from its ends.", ok: eq(I[1], 4) && eq(I[0], 6) }, 420, 290, 30);
  })();

  PROB["1952-ahsme-19"] = (() => {
    const [A, B, C] = triABC(7, 6, 5), a = Math.atan2(A[1], A[0]) * 180 / Math.PI, E = lineInt(B, onC(B, 1, a / 3), A, C), D = lineInt(B, onC(B, 1, 2 * a / 3), A, C);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM]], segs: [["B", "D", ACC, 1.8], ["B", "E", ACC, 1.8]], arcs: [["B", "C", "E", 34], ["B", "E", "D", 30], ["B", "D", "A", 34]], cap: "BD and BE divide the angle at B into three equal parts.", ok: eq(dist(A, B), 5) });
  })();

  PROB["1952-ahsme-27"] = (() => {
    const O = [0, 0], [A, B, C] = [90, 210, 330].map(t => onC(O, 1, t)), h = 1 / Math.sqrt(3), P = [2.6 - h, -0.5], Q = [2.6 + h, -0.5], R = [2.6, 0.5], H = [2.6, -0.5], T = [-1, 0];
    return planeFig({ pts: { A, B, C, O, P, Q, R, H, T }, quiet: ["A", "B", "C", "O", "P", "Q", "R", "H", "T"], circles: [[O, 1, DIM, 1.8]], polys: [["A B C", ACC, ACCS], ["P Q R", GRN]], segs: [["O", "T", DIM, 1.5], ["R", "H", DIM, 1.5, "5 4"]], lens: [["R", "H", "r", 1, 9]], more: (at, k, G) => [dot(G.O, DIM, 3), txt(add(lerp(G.O, G.T, 0.3), [0, -6]), "r", DIM, 12)],
      cap: "The green triangle has the altitude r, the radius of the circle.", ok: eq(dist(P, R), dist(P, Q)) }, 420, 240);
  })();

  PROB["1952-ahsme-37"] = (() => {
    const x = Math.sqrt(48), a = [-x, 4], b = [x, 4], c = [-x, -4], d = [x, -4];
    return planeFig({ pts: { O: [0, 0], a, b, c, d }, quiet: ["O", "a", "b", "c", "d"], more: (at, k) => [`<path d="M ${at(a).join(",")} L ${at(b).join(",")} A ${8 * k} ${8 * k} 0 0 1 ${at(d).join(",")} L ${at(c).join(",")} A ${8 * k} ${8 * k} 0 0 1 ${at(a).join(",")} Z" fill="${ACCS}" stroke="${ACC}" stroke-width="2"/>`,
      seg(at([0, 4]), at([0, -4]), DIM, 1.4, "5 4"), txt(add(at([0, 0]), [10, 4]), "8", DIM, 12)], circles: [[[0, 0], 8, DIM, 1.6]], cap: "The circle has radius 8 inches, and the chords are 8 inches apart.", ok: eq(dist([0, 0], b), 8) });
  })();

  PROB["1952-ahsme-43"] = planeFig({ pts: { a: [-5, 0], b: [5, 0] }, quiet: ["a", "b"], circles: [[[0, 0], 5, FNT, 1.6]], segs: [["a", "b", DIM, 2]],
    more: (at, k) => [-4, -2, 0, 2, 4].map(x => `<path d="M ${at([x - 1, 0]).join(",")} A ${k} ${k} 0 0 1 ${at([x + 1, 0]).join(",")}" fill="none" stroke="${ACC}" stroke-width="2"/>`), cap: "The case n = 5.", ok: true });

  PROB["1951-ahsme-46"] = (() => {
    const O = [0, 0], A = [-1, 0], B = [1, 0], C = onC(O, 1, 58), D = [C[0], -C[1]], u = add(norm(sub(O, C)), norm(sub(D, C))), P = secondHit(O, C, add(C, u));
    return planeFig({ pts: { A, B, C, D, O, P }, quiet: ["P"], circles: [[O, 1, DIM, 1.8]], segs: [["A", "B", FNT, 1.6], ["C", "D", DIM, 1.8], ["C", "O", DIM, 1.8], ["C", "P", ACC, 1.8]], arcs: [["C", "O", "P", 30], ["C", "P", "D", 24]], more: at => [dot(at(P), ACC, 3.5)], place: { O: [-10, -8] },
      cap: "One position of C. The blue line bisects angle OCD.", ok: eq(dist(O, P), 1) });
  })();

  PROB["1951-ahsme-48"] = (() => {
    const r = Math.sqrt(5), s = r * Math.SQRT1_2, X = 2.9;
    return planeFig({ pts: { a: [-X - 1, 0], b: [-X + 1, 0], c: [-X + 1, 2], d: [-X - 1, 2], e: [X - s, -s], f: [X + s, -s], g: [X + s, s], h: [X - s, s] }, quiet: [..."abcdefgh"], circles: [[[X, 0], r, DIM, 1.8]], polys: [["a b c d", ACC, ACCS], ["e f g h", GRN]],
      more: (at, k) => [`<path d="M ${at([-X - r, 0]).join(",")} A ${r * k} ${r * k} 0 0 1 ${at([-X + r, 0]).join(",")} Z" fill="none" stroke="${DIM}" stroke-width="1.8"/>`], cap: "The semicircle and the circle have the same radius.", ok: eq(Math.hypot(1, 2), r) }, 420, 230, 40);
  })();

  PROB["1951-ahsme-49"] = (() => {
    const C = [0, 0], A = [6, 0], B = [0, 4], D = [0, 2], E = [3, 0];
    return planeFig({ pts: { A, B, C, D, E }, quiet: ["A", "B", "C", "D", "E"], polys: [["A B C", DIM]], segs: [["A", "D", ACC, 1.8], ["B", "E", GRN, 1.8]], right: [["C", "A", "B"]], more: (at, k, G) => [txt(add(lerp(G.A, G.D, 0.35), [4, -7]), "√40", ACC, 12), txt(add(lerp(G.B, G.E, 0.3), [10, 0]), "5", GRN, 12)], cap: "The two medians are drawn from the vertices of the acute angles.", ok: eq(dist(A, D), Math.sqrt(40)) && eq(dist(B, E), 5) }, 420, 270);
  })();

  PROB["1950-ahsme-35"] = (() => {
    const C = [0, 0], A = [24, 0], B = [0, 10], I = [4, 4];
    return planeFig({ pts: { A, B, C }, polys: [["A B C", DIM]], circles: [[I, 4, ACC, 1.8, ACCS]], right: [["C", "A", "B"]], lens: [["B", "C", "10", 1, 14], ["A", "B", "26", 1, 14]], more: (at, k, G) => [txt(add(mid(G.A, G.C), [0, 18]), "24", DIM, 12)], cap: "The inscribed circle touches the three sides.", ok: eq(dist(I, foot(I, A, B)), 4) && eq(dist(A, B), 26) }, 420, 230, 34);
  })();

  PROB["1950-ahsme-48"] = (() => {
    const A = [0, Math.sqrt(3)], B = [-1, 0], C = [1, 0], P = [-0.2, 0.5], X = foot(P, B, C), Y = foot(P, A, C), Z = foot(P, A, B);
    return planeFig({ pts: { A, B, C, P, X, Y, Z }, quiet: ["A", "B", "C", "X", "Y", "Z"], polys: [["A B C", DIM]], mark: ["P"], segs: [["P", "X", ACC, 1.8], ["P", "Y", ACC, 1.8], ["P", "Z", ACC, 1.8]], right: [["X", "P", "C"], ["Y", "P", "C"], ["Z", "P", "B"]], cap: "P is any point inside the equilateral triangle.", ok: eq(dist(A, B), 2) });
  })();
  // ---- HMMT February 2020 to 2026: figures given by plain coordinates ------------------------
  const turn = (p, t) => onC([0, 0], Math.hypot(p[0], p[1]), Math.atan2(p[1], p[0]) * 180 / Math.PI + t);
  const ring = (c, r, a = 0, b = 360) => Array.from({ length: 73 }, (_, i) => onC(c, r, a + (b - a) * i / 72));

  PROB["2020-hmmt-february-geometry-1"] = (() => {
    const [F, R, I, E, N, D] = [120, 60, 0, 300, 240, 180].map(t => onC([0, 0], 0.5, t)), A = add(I, [0, -1]), L = add(D, [0, -1]), O = [0, Math.sqrt(3) / 2];
    return planeFig({ pts: { F, R, I, E, N, D, A, L, O }, polys: [["D I A L", DIM], ["F R I E N D", DIM, ACCS], ["F O R", DIM], ["O L A", ACC, "none", 2]], lens: [["D", "I", "1", 1, 9]],
      cap: "One way to place the three polygons. Triangle OLA is blue.", ok: eq(dist(I, D), 1) && eq(dist(F, R), dist(F, O)) }, 420, 330);
  })();

  PROB["2020-hmmt-february-geometry-2"] = (() => {
    const s = 40 / 21, A = [0, 0], u = onC(A, 1, 60), B = mul(u, 5), C = [8, 0], V = mul(u, s), U = mul(u, 2 * s), W = [s, 0], X = [2 * s, 0], c = add(V, W), Z = sub(mul(c, 2), W), Y = sub(mul(c, 2), V);
    return planeFig({ pts: { A, B, C, U, V, W, X, Y, Z }, polys: [["A B C", DIM], ["U V W X Y Z", ACC, ACCS]], arcs: [["A", "C", "B", 18, "60°"]], more: at => [txt(add(at([6, 0]), [0, 17]), "8", DIM, 12), txt(add(at([1.05, 2.9]), [-14, 0]), "5", DIM, 12)],
      place: { Y: [12, 12] }, cap: "The hexagon is regular.", ok: eq(dist(Z, foot(Z, B, C)), 0) && eq(dist(Y, Z), s) }, 420, 290, 34);
  })();

  PROB["2020-hmmt-february-geometry-4"] = (() => {
    const w = (3 + Math.sqrt(5)) / 4, A = [0, 0], B = [0, 1], C = [w, 1], D = [w, 0], E = [0.5, 0], r = (1.5 - Math.sqrt(1.25)) / 2, O1 = [w - 0.5, 0.5], O2 = [r, r], T = foot(O1, B, E);
    return planeFig({ pts: { A, B, C, D, E, T }, polys: [["A B C D", DIM]], segs: [["B", "E", DIM, 2]], circles: [[O1, 0.5, ACC, 2, ACCS], [O2, r, GLD, 2, GLDS]], more: at => [txt(add(at(O1), [0, 5]), "ω₁", ACC, 13), txt(add(at(O2), [0, 5]), "ω₂", GLD, 13)],
      place: { T: [14, 3] }, cap: "Both circles touch BE at T.", ok: eq(dist(T, O1), 0.5) && eq(dist(T, foot(O2, B, E)), 0) }, 420, 290);
  })();

  PROB["2020-hmmt-february-geometry-6"] = (() => {
    const [A, B, C] = triABC(6, 7, 5), g = (P, Q, d) => add(Q, mul(norm(sub(Q, P)), d)), D = g(A, B, 7), E = g(B, C, 5), F = g(C, A, 6), O = circumcenterOf(D, E, F);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", DIM, 1.8], ["B", "E", DIM, 1.8], ["C", "F", DIM, 1.8]], circles: [[O, dist(O, D), ACC, 2]],
      lens: [["A", "B", "5", -1, 9], ["B", "C", "6", -1, 13], ["A", "C", "7", 1, 9], ["B", "D", "7", 1, 9], ["C", "E", "5", -1, 13], ["A", "F", "6", 1, 9]], cap: "Each side is extended past one vertex.", ok: eq(dist(A, B), 5) && eq(dist(O, E), dist(O, F)) }, 420, 370);
  })();

  PROB["2020-hmmt-february-geometry-7"] = (() => {
    const h = 36 / 13, O = [0, h], O1 = [-Math.sqrt(100 - (h - 2) ** 2), 2], O2 = [Math.sqrt(81 - (h + 3) ** 2), -3], X1 = lerp(O, O1, 1.2), X2 = lerp(O, O2, 4 / 3), T1 = [O1[0], 0], T2 = [O2[0], 0], q = Math.sqrt(144 - h * h), A = [-q, 0], B = [q, 0];
    return planeFig({ pts: { A, B, X1, X2, T1, T2 }, names: { X1: "X₁", X2: "X₂", T1: "T₁", T2: "T₂" }, circles: [[O, 12, DIM, 2], [O1, 2, ACC, 2, ACCS], [O2, 3, ACC, 2, ACCS]], segs: [["A", "B", DIM, 2], ["X1", "T1", GLD, 1.8], ["X2", "T2", GLD, 1.8]],
      more: at => [txt(add(at(add(O, onC([0, 0], 12, 50))), [12, -4]), "Γ", DIM, 13), txt(add(at(O1), [0, 5]), "ω₁", ACC, 12), txt(add(at(O2), [0, 5]), "ω₂", ACC, 12)],
      cap: "The radii of the circles are 2, 3 and 12, and X₂T₂ = 2 · X₁T₁.", ok: eq(2 * dist(X1, T1), dist(X2, T2)) && eq(dist(O, X1), 12) && eq(dist(O, X2), 12) }, 420, 400);
  })();

  PROB["2020-hmmt-february-geometry-8"] = (() => {
    const t = -Math.atan2(4, 3) * 180 / Math.PI, f = p => turn(p, t), O = f([6, 4.5]), A = f([0, 0]), N = f([12, 0]), A1 = f([12, 9]), V = f([6.4, 4.8]), E = f([2.8, 0]), [B, C] = circleLineInts(O, 7.5, E, V);
    return planeFig({ pts: { A, B, C, E, V, N, A1 }, names: { A1: "A′" }, polys: [["A B C", DIM, ACCS]], circles: [[O, 7.5, FNT, 1.6]], segs: [["A", "N", DIM, 1.8], ["A", "A1", DIM, 1.8], ["A1", "N", ACC, 2]],
      lens: [["E", "V", "6", eq(E[1], V[1]) && E[0] < V[0] ? 1 : -1, 12], ["V", "A1", "7", 1, 10], ["N", "A1", "9", 1, 12]], cap: "AN bisects the angle at A, and AA′ is a diameter.", ok: eq(dist(E, V), 6) && eq(dist(V, A1), 7) && eq(dist(A1, N), 9) && eq(dist(N, B), dist(N, C)) }, 420, 360);
  })();

  PROB["2020-hmmt-february-geometry-10"] = (() => {
    const n = 10, s = Math.sin(Math.PI / n), ro = (1 + s) / (1 - s), m = (ro + 1) / 2, h = (ro - 1) / 2, a = -3 * ro;   // inversion of a ring of circles about (a, 0)
    const inv = (c, r) => { const v = sub(c, [a, 0]), k = 1 / (v[0] * v[0] + v[1] * v[1] - r * r); return [mul(v, k), Math.abs(k) * r]; };
    const G = inv([0, 0], ro), S = inv([0, 0], 1), W = Array.from({ length: n }, (_, i) => inv(onC([0, 0], m, 360 * i / n), h));
    return planeFig({ pts: { O: G[0] }, circles: [[G[0], G[1], DIM, 2], [S[0], S[1], GLD, 2, GLDS], ...W.map(([c, r]) => [c, r, ACC, 1.8, ACCS])], more: (at, k) => [txt(add(at(onC(G[0], G[1], 45)), [11, -5]), "Γ", DIM, 13), txt(add(at(onC(S[0], S[1] / 2, 300)), [0, 4]), "Ω", GLD, 13)],
      cap: "The gold circle Ω with a closed chain of 10 circles, in place of 2020.", ok: W.every(([c, r], i) => eq(dist(c, W[(i + 1) % n][0]), r + W[(i + 1) % n][1]) && eq(dist(c, G[0]), G[1] - r)) }, 420, 330, 18);
  })();

  PROB["2021-hmmt-february-geometry-3"] = (() => {
    const t = Math.sqrt(772 / 625), C = [0, 0], A = [0, 7 * t], B = [12 * t, 0], D = foot(C, A, B), L = mid(A, D), M = mid(D, C), N = mid(C, A);
    return planeFig({ pts: { A, B, C, D, L, M, N }, polys: [["A B C", DIM, ACCS]], segs: [["C", "D", DIM, 1.8], ["C", "L", GLD, 2], ["B", "M", GLD, 2], ["B", "N", ACC, 2]], right: [["C", "A", "B"], ["D", "C", "B"]], lens: [["B", "M", "12", -1, 13]], more: at => [txt(add(at(lerp(C, L, 0.62)), [-9, 0]), "7", DIM, 12)],
      place: { M: [11, -7] }, cap: "L, M and N are the midpoints of AD, DC and CA.", ok: eq(dist(C, L), 7) && eq(dist(B, M), 12) }, 420, 270);
  })();

  PROB["2021-hmmt-february-geometry-4"] = (() => {
    const [E, D, C] = triABC(10, 18, 14), A = mid(E, D), B = mid(E, C), M = mid(C, D), O1 = circumcenterOf(B, M, C), O2 = circumcenterOf(D, M, A), N = mirror(M, O1, O2);
    return planeFig({ pts: { A, B, C, D, E, M, N }, mark: ["N"], polys: [["A B C D", DIM, ACCS]], place: { B: [-9, 15], N: [10, -7] }, segs: [["D", "E", DIM, 1.6], ["C", "E", DIM, 1.6], ["E", "N", ACC, 2]], circles: [[O1, dist(O1, M), GLD, 1.8], [O2, dist(O2, M), GLD, 1.8]],
      lens: [["A", "B", "5", 1, 9], ["B", "C", "9", 1, 11], ["D", "C", "10", -1, 15], ["A", "D", "7", -1, 11]], cap: "M is the midpoint of CD. The circles through B, M, C and D, M, A meet again at N.", ok: eq(dist(A, D), 7) && eq(dist(B, C), 9) && eq(dist(O1, N), dist(O1, C)) }, 420, 400);
  })();

  PROB["2021-hmmt-february-geometry-9"] = (() => {
    const a = 7.7584720196, h = 20.7781065764, A = [-a, 0], B = [a, 0], D = [0, h], C = [25, h], M = [0, 0], O = circumcenterOf(B, C, D), P = secondHit(O, C, A);
    return planeFig({ pts: { A, B, C, D, M, P }, mark: ["P"], polys: [["A B C D", DIM, ACCS]], segs: [["B", "D", DIM, 1.8], ["A", "C", DIM, 1.8], ["M", "P", ACC, 2]], circles: [[O, dist(O, B), GLD, 1.8]],
      lens: [["B", "C", "27", -1, 14], ["D", "C", "25", 1, 9], ["A", "P", "10", 1, 13]], place: { M: [0, 17] }, cap: "AD = BD, and M is the midpoint of AB.", ok: eq(dist(B, C), 27) && eq(dist(A, P), 10) && eq(dist(A, D), dist(B, D)) }, 420, 390);
  })();

  PROB["2021-hmmt-february-geometry-10"] = (() => {
    const A = [-1.3228756555, 4.023338655], B = [-2, 0], C = [2, 0], M = [0, 0], S = [-1, 0], O = circumcenterOf(A, B, C), P = secondHit(O, sub(mul(O, 2), A), M), Q = secondHit(O, A, M);
    return planeFig({ pts: { A, B, C, M, P, Q, S }, polys: [["A B C", DIM, ACCS]], segs: [["A", "P", DIM, 1.8], ["P", "M", DIM, 1.8], ["A", "Q", DIM, 1.8], ["P", "Q", GLD, 2]], circles: [[O, dist(O, A), FNT, 1.6]], right: [["P", "A", "M"]],
      lens: [["B", "S", "1", -1, 13]], cap: "M is the midpoint of BC, BS = 1 and CS = 3. One of the possible triangles.", ok: eq(dist(P, Q), 8 * Math.sqrt(7 / 37)) && eq(dist(lineInt(P, Q, B, C), S), 0) }, 420, 380);
  })();

  PROB["2022-hmmt-february-geometry-1"] = (() => {
    const A = [0, 0], u = onC(A, 1, 60), B = mul(u, 20), C = [22, 0], P = mul(u, 13), Q = [13, 0], X = foot(B, P, Q), Y = foot(C, P, Q);
    return planeFig({ pts: { A, B, C, P, Q, X, Y }, quiet: ["P", "Q"], polys: [["A B C", DIM], ["A P Q", FNT, ACCS]], segs: [["X", "Y", ACC, 2.2], ["B", "X", DIM, 1.8], ["C", "Y", DIM, 1.8]], right: [["X", "B", "P"], ["Y", "C", "Q"]], arcs: [["A", "C", "B", 18, "60°"]], more: at => [txt(add(at([4, 9.5]), [-12, 0]), "20", DIM, 12), txt(add(at([11, 0]), [-10, 17]), "22", DIM, 12)],
      cap: "The shaded triangle is equilateral. Line ℓ is blue.", ok: eq(dist(P, Q), 13) && eq(dist(B, C) ** 2, 400 + 484 - 440) }, 420, 330, 30);
  })();

  PROB["2022-hmmt-february-geometry-3"] = (() => {
    const A = [0, 0], t = 20, B = [1, 0], C = [1, 1], D = [0, 1], E = turn(B, t), F = turn(C, t), G = turn(D, t), X = lineInt(C, D, E, F);
    return planeFig({ pts: { A, B, C, D, E, F, G, X }, quiet: ["X"], polys: [["A B C D", DIM], ["A E F G", DIM], ["A E X D", ACC, ACCS]], arcs: [["A", "B", "E", 40, ""]], place: { E: [-13, 5] },
      cap: "The common part is shaded. The angle BAE is drawn larger than it is.", ok: eq(dist(E, X), dist(D, X)) }, 420, 320);
  })();

  PROB["2022-hmmt-february-geometry-4"] = (() => {
    const half = p => { const v = [[-p, 1.5], [1.5, p], [p, -1.5], [-1.5, -p]]; let s = 0; const cut = (q, k, g) => q.flatMap((a, i) => { const b = q[(i + 1) % q.length], I = g * a[1] <= g * k, J = g * b[1] <= g * k, X = lerp(a, b, (k - a[1]) / (b[1] - a[1])); return I ? (J ? [a] : [a, X]) : (J ? [X] : []); }); const w = cut(cut(v, 0.5, 1), -0.5, -1); w.forEach((a, i) => { const b = w[(i + 1) % w.length]; s += a[0] * b[1] - a[1] * b[0]; }); return Math.abs(s) / 2 / (2 * (2.25 + p * p)); };
    let lo = 0.2, hi = 0.5; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (half(m) > 0.53) lo = m; else hi = m; }
    const p = lo, A = [-p, 1.5], B = [1.5, p], C = [p, -1.5], D = [-1.5, -p], L = {}; [1.5, 0.5, -0.5, -1.5].forEach((y, i) => { L["l" + i] = [-2.4, y]; L["r" + i] = [2.4, y]; });
    return planeFig({ pts: { A, B, C, D, ...L }, quiet: Object.keys(L), polys: [["A B C D", DIM, "none", 2.2], ["l1 r1 r2 l2", FNT, ACCS, 0]], segs: [0, 1, 2, 3].map(i => ["l" + i, "r" + i, i % 3 ? ACC : FNT, 1.8]), more: at => [0, 1, 2, 3].map(i => txt(add(at(L["r" + i]), [13, 4]), "ℓ" + "₁₂₃₄"[i], DIM, 13)),
      cap: "The strip between ℓ₂ and ℓ₃ is shaded.", ok: eq(half(p), 0.53) }, 420, 290, 30);
  })();

  PROB["2022-hmmt-february-geometry-6"] = (() => {
    const b = Math.pow(17, 0.25), R = b * Math.sqrt(5) / 2, a = 2 / b, O = [0, 0], s = Math.asin(a / (2 * R)) * 360 / Math.PI, t = Math.asin(b / (2 * R)) * 360 / Math.PI, m = 90 + (t - s) / 2, P = onC(O, R, m), A = onC(O, R, m + s), B = onC(O, R, m - t), C = mul(A, -1), D = mul(B, -1);
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM, ACCS]], segs: ["A", "B", "C", "D"].map(n => ["P", n, ACC, 1.8]), circles: [[O, R, FNT, 1.6]], more: at => [txt(add(at(onC(O, R, 215)), [-11, 8]), "Γ", DIM, 13)],
      cap: "P is on the short arc AB.", ok: eq(dist(P, A) * dist(P, B), 2) && eq(dist(P, C) * dist(P, D), 18) && eq(dist(P, B) * dist(P, C), 9) }, 420, 330);
  })();

  PROB["2022-hmmt-february-geometry-7"] = (() => {
    const A = [0, 10], B = [10, 10], C = [10, 0], D = [0, 0], P = [0.846688096, 9.1533119589], [O1, O2, O3, O4] = [[A, B], [B, C], [C, D], [D, A]].map(([X, Y]) => circumcenterOf(P, X, Y));
    return planeFig({ pts: { A, B, C, D, P, O1, O2, O3, O4 }, names: { O1: "O₁", O2: "O₂", O3: "O₃", O4: "O₄" }, polys: [["A B C D", DIM], ["O1 O2 O3 O4", ACC, ACCS]], segs: ["A", "B", "C", "D"].map(n => ["P", n, FNT, 1.6]),
      cap: "The side of the square is 10, and PA + PB + PC + PD = 23√2.", ok: Math.abs([A, B, C, D].reduce((s, q) => s + dist(P, q), 0) - 23 * Math.SQRT2) < 1e-5 }, 420, 340);
  })();

  PROB["2022-hmmt-february-geometry-8"] = (() => {
    const x = Math.sqrt(10025 / 18), f = 7 * Math.sqrt(625 - x * x) / 25, A = [-24, 0], B = [24, 0], F = [x, f], H = [x, Math.sqrt(625 - x * x)], el = Array.from({ length: 121 }, (_, i) => [25 * Math.cos(i * Math.PI / 60), 7 * Math.sin(i * Math.PI / 60)]);
    return planeFig({ pts: { A, B, F, H, a: [-25, -7], b: [25, 7] }, quiet: ["a", "b"], polys: [["F A B", DIM]], more: (at, k, G) => [pline(el.map(at), ACC, 2), seg(G.F, G.H, FNT, 1.5, "4 3")], place: { F: [11, -3], B: [-6, 17], A: [6, 17] },
      cap: "F is on the ellipse with foci A and B, and H is the orthocenter of triangle FAB.", ok: eq(dist(A, F) + dist(B, F), 50) && eq((H[0] - A[0]) * (F[0] - B[0]) + H[1] * F[1], 0) }, 460, 170, 24);
  })();

  PROB["2022-hmmt-february-geometry-10"] = (() => {
    const s3 = Math.sqrt(3), A = [-Math.sqrt(61), s3], B = [1, Math.sqrt(63)], C = [Math.sqrt(61), s3], D = [1, -Math.sqrt(63)], O = [0, 0], P = [0.5080666152, 0.8799971911], c = [[A, B], [C, D], [A, D], [B, C]].map(([X, Y]) => circumcenterOf(X, Y, P)), cr = (a, b) => a[0] * b[1] - a[1] * b[0], u = i => norm(sub(c[i], P));
    return planeFig({ pts: { A, B, C, D, O, P }, circles: [[O, 8, DIM, 2], [c[0], dist(c[0], P), ACC, 1.8], [c[1], dist(c[1], P), ACC, 1.8], [c[2], dist(c[2], P), GLD, 1.8], [c[3], dist(c[3], P), GLD, 1.8]], segs: [["A", "C", DIM, 1.8], ["B", "D", DIM, 1.8]], place: { O: [-10, 13], P: [-12, 2] },
      cap: "At P the two blue circles touch, and so do the two gold ones.", ok: Math.abs(cr(u(0), u(1))) < 1e-6 && Math.abs(cr(u(2), u(3))) < 1e-6 && eq(dist(A, C) ** 2, 244) && eq(dist(O, B), 8) }, 420, 400, 22);
  })();

  PROB["2023-hmmt-february-geometry-4"] = (() => {
    const A = [0, 1], B = [1, 1], C = [1, 0], D = [0, 0], M = [1, 0.5], P = circleLineInts(C, 1, A, M).sort((a, b) => a[0] - b[0])[0], Q = add(A, norm(sub(M, A)));
    return planeFig({ pts: { A, B, C, D, M, P, Q }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "M", DIM, 2], ["B", "P", ACC, 1.8], ["D", "P", ACC, 1.8], ["B", "Q", GLD, 1.8], ["D", "Q", GLD, 1.8]],
      place: { Q: [9, -9], P: [-3, 17] }, cap: "The angles BPD and BQD are both 135°.", ok: [P, Q].every(X => { const u = norm(sub(B, X)), v = norm(sub(D, X)); return eq(u[0] * v[0] + u[1] * v[1], -Math.SQRT1_2); }) }, 420, 330);
  })();

  PROB["2023-hmmt-february-geometry-5"] = (() => {
    const [A, B, C] = triABC(14, 15, 13), Q = [-17.5, 42], S = [-17.5, -42], P = [-59.5, 0], R = [24.5, 0];
    return planeFig({ pts: { A, B, C, P, Q, R, S }, polys: [["A B C", DIM, GLDS], ["P Q R S", ACC, ACCS]], segs: [["P", "R", FNT, 1.6], ["Q", "C", DIM, 1.6], ["S", "A", DIM, 1.6]], place: { A: [9, -8], B: [-9, 17], C: [-1, 17] },
      cap: "P and R are on line BC, Q is on line CA and S on line AB.", ok: eq(dist(foot(Q, C, A), Q), 0) && eq(dist(foot(S, A, B), S), 0) && eq(dist(P, Q), dist(Q, R)) }, 420, 370, 22);
  })();

  PROB["2023-hmmt-february-geometry-6"] = (() => {
    const B = [0, 0], A = [1, 0], g = Math.PI / 180, bd = Math.sin(73 * g) / Math.sin(30 * g), D = onC(B, bd, 77), C = onC(B, bd / (2 * Math.cos(56 * g)), 133);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.8], ["B", "D", DIM, 1.8]], arcs: [["A", "B", "C", 30, "30°"], ["D", "A", "B", 44, "30°"], ["B", "A", "D", 16, "77°"], ["C", "B", "D", 20, "n°"]],
      cap: "BC = CD.", ok: eq(dist(C, B), dist(C, D)) && eq(Math.atan2(C[1], A[0] - C[0]) / g, 30) }, 420, 330);
  })();

  PROB["2023-hmmt-february-geometry-7"] = (() => {
    const O = [0, 0], G = [1, 0], A = [3, 0], E = onC(G, 2, 120), C = lerp(A, E, 1.5), u = mul(sub(E, G), 0.5), v = sub(C, E), s = (v[0] * v[0] + v[1] * v[1]) / (2 * (v[0] * u[0] + v[1] * u[1])), W = add(E, mul(u, s)), D = secondHit(O, C, add(C, perp(sub(C, W)))), B = mirror(C, O, W);
    const f = p => turn(p, 180);
    return planeFig({ pts: Object.fromEntries(Object.entries({ A, B, C, D, E }).map(([n, p]) => [n, f(p)])), polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.8], ["B", "D", ACC, 2]], circles: [[O, 3, DIM, 2], [f(G), 2, GLD, 1.8], [f(W), dist(W, E), GRN, 1.8]], more: at => [txt(add(at(f(onC(O, 3, 300))), [-8, -9]), "Γ", DIM, 13), txt(add(at(f(onC(G, 2, 300))), [-9, -3]), "γ", GLD, 14)],
      cap: "γ touches Γ at A. The green circle touches γ at E and line CD at C.", ok: eq(dist(lineInt(B, D, A, C), E), 0) && eq(dist(B, O), 3) }, 420, 370);
  })();

  PROB["2023-hmmt-february-geometry-9"] = (() => {
    const X = [-2, 0], Y = [3, 0], Z = [6, 0], G = [0, 0], A = [2.2, 3.2], p = sub(Z, A), q = sub(Y, A), d = p[0] * q[1] - p[1] * q[0], w = mul(A, -3), s = (w[0] * q[1] - w[1] * q[0]) / d, t = (p[0] * w[1] - p[1] * w[0]) / d, B = add(A, mul(p, s)), C = add(A, mul(q, t));
    return planeFig({ pts: { A, B, C, X, Y, Z, G }, mark: ["G"], polys: [["A B C", DIM, ACCS]], segs: [["B", "Z", DIM, 1.6], ["X", "Z", ACC, 2]], cap: "One possible position of G. XY = 5 and YZ = 3.", ok: eq(dist(foot(X, B, C), X), 0) && eq(dist(add(add(A, B), C), G), 0) }, 420, 330);
  })();

  PROB["2023-hmmt-february-geometry-10"] = (() => {
    const r = 11 / 12, x = Math.sqrt(4 - r * r), A = [0, 10 / 3], D = [0, 0], I = [x, r], g = Math.atan2(I[1] - A[1], I[0]), h = Math.asin(r / 3), B = [-A[1] / Math.tan(g - h), 0], C = [-A[1] / Math.tan(g + h), 0], O = circumcenterOf(A, B, C), X = sub(mul(O, 2), A);
    return planeFig({ pts: { A, B, C, D, I, X }, mark: ["I"], polys: [["A B C", DIM, ACCS]], segs: [["D", "C", DIM, 1.6], ["A", "D", FNT, 1.7], ["A", "X", FNT, 1.7], ["I", "D", ACC, 2], ["I", "A", ACC, 2], ["I", "X", ACC, 2]], circles: [[O, dist(O, A), FNT, 1.5]], right: [["D", "A", "C"]],
      lens: [["I", "D", "2", 1, 11], ["I", "A", "3", 1, 9], ["I", "X", "4", 1, 9]], cap: "I is the incenter, D the foot of the altitude, and AX a diameter.", ok: eq(dist(I, D), 2) && eq(dist(I, A), 3) && eq(dist(I, X), 4) }, 420, 380);
  })();

  // ---- HMMT February 2012 to 2026, second part: figures given by plain coordinates -----------
  const deg = Math.PI / 180;

  PROB["2024-hmmt-february-geometry-4"] = (() => {
    const s = Math.sqrt(185), A = [0, s], B = [s, s], C = [s, 0], D = [0, 0], M = [s / 2, s], u = [11 / s, -8 / s], N = lineInt(M, add(M, u), B, C), L = add(M, mul(u, -7)), R = add(N, mul(u, 5)), H = foot(A, M, N), G = foot(C, M, N);
    return planeFig({ pts: { A, B, C, D, L, R, H, G, M }, quiet: ["L", "R", "H", "G"], polys: [["A B C D", DIM, ACCS]], segs: [["L", "R", ACC, 2], ["A", "H", GLD, 2], ["C", "G", GLD, 2]], right: [["H", "A", "M"], ["G", "C", "M"]], lens: [["A", "H", "4", -1, 9], ["C", "G", "7", 1, 9]], more: at => [txt(add(at(L), [8, -9]), "ℓ", ACC, 14)],
      cap: "Line ℓ passes through the midpoint of AB.", ok: eq(dist(A, H), 4) && eq(dist(C, G), 7) }, 420, 320);
  })();

  PROB["2024-hmmt-february-geometry-8"] = (() => {
    const p = 4.703300116, q = 7.2922194598, w = 29.1564508542, T = [0, 0], f = (r, t) => onC(T, r, t), B = f(4, 150), A = f(p, 150 - w), D = f(q, 60 - w), C = f(5, 30), O1 = circumcenterOf(T, A, B), O2 = circumcenterOf(T, C, D);
    return planeFig({ pts: { A, B, C, D, T, y: [0, 9.4] }, quiet: ["y"], polys: [["A B T C D", DIM, ACCS]], segs: [["A", "T", ACC, 1.8], ["D", "T", ACC, 1.8]], circles: [[O1, dist(O1, T), GLD, 1.6], [O2, dist(O2, T), GLD, 1.6, "none", 1]], right: [["T", "A", "D"]], arcs: [["T", "B", "C", 26, ""]], lens: [["B", "T", "4", 1, 10], ["C", "T", "5", -1, 10]], place: { T: [0, 18] },
      cap: "AB = CD, and the two circles touch at T. The angle BTC is 120°.", ok: Math.abs(dist(A, B) - dist(C, D)) < 1e-6 && Math.abs(O1[0] * O2[1] - O1[1] * O2[0]) < 1e-6 }, 420, 380);
  })();

  PROB["2024-hmmt-february-geometry-9"] = (() => {
    const A = [0, 0], B = [6, 0], C = onC(A, 7, 49.6164299853), X = [C[0] - C[1] / Math.sqrt(3), 0], H = foot(B, A, C), P = lineInt(B, H, C, X);
    return planeFig({ pts: { A, B, C, X, P, H }, quiet: ["H"], polys: [["A B C", DIM, ACCS]], segs: [["C", "X", DIM, 1.8], ["B", "H", FNT, 1.6, "5 4"], ["B", "P", GLD, 2], ["C", "P", ACC, 2.2]], right: [["H", "B", "C"]], arcs: [["X", "B", "C", 20, "60°"]], lens: [["A", "C", "7", 1, 11], ["A", "B", "6", -1, 15], ["B", "P", "4", -1, 9]],
      cap: "BP is perpendicular to AC.", ok: Math.abs(dist(B, P) - 4) < 1e-6 }, 420, 330);
  })();

  PROB["2024-hmmt-february-geometry-10"] = (() => {
    const s = 3.9509183866, t = 6.1733099791, h = 7.788515623, A = [-s, h], D = [s, h], B = [-t, 0], C = [t, 0], P = [-3.0372685097, 3.8942578115];
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM, ACCS]], segs: ["A", "B", "C", "D"].map(n => ["P", n, ACC, 1.8]), lens: [["P", "A", "4", 1, 9], ["P", "B", "5", -1, 9], ["P", "C", "10", 1, 11]], place: { P: [-14, 0] },
      cap: "The point P with the three given distances.", ok: Math.abs(dist(P, A) - 4) < 1e-6 && Math.abs(dist(P, C) - 10) < 1e-6 }, 420, 320);
  })();

  PROB["2025-hmmt-february-geometry-1"] = (() => {
    const h = Math.sqrt(3) / 2, B = [0, 0], C = [45, 0], A = [22.5, 45 * h], E = [14, 0], F = [29, 0], D = [21.5, 15 * h];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS], ["D E F", GLD, GLDS]], segs: [["A", "D", ACC, 2]], lens: [["B", "E", "14", 1, 9], ["E", "F", "15", 1, 9], ["F", "C", "16", 1, 9]],
      cap: "Both triangles are equilateral.", ok: eq(dist(D, E), 15) && eq(dist(A, B), 45) }, 420, 340);
  })();

  PROB["2025-hmmt-february-geometry-2"] = (() => {
    const c = 37, V = [[10, 49], [-12, 47], [-10, 25], [12, 27]], top = 63, P = { a: [-20, 0], b: [20, 0], c: [-20, top], d: [20, top] }, S = Object.fromEntries(V.map((v, i) => ["V" + i, v])), F = Object.fromEntries(V.map((v, i) => ["F" + i, [v[0], i % 2 ? top : 0]]));
    return planeFig({ pts: { ...P, ...S, ...F }, quiet: [...Object.keys(P), ...Object.keys(F), ...Object.keys(S)], polys: [["V0 V1 V2 V3", ACC, ACCS]], segs: [["a", "b", DIM, 2.4], ["c", "d", DIM, 2.4], ...V.map((v, i) => ["V" + i, "F" + i, GLD, 3])], lens: [["V1", "F1", "16", 1, 13], ["V3", "F3", "36", 1, 13], ["V0", "F0", "49", 1, 13], ["V2", "F2", "25", 1, 13]],
      cap: "Two stalactites hang from the ceiling and two stalagmites stand on the floor.", ok: eq(dist(V[0], V[1]), dist(V[1], V[2])) && eq(dist(V[0], V[2]), dist(V[1], V[3])) && eq(c, (49 + 25) / 2) }, 420, 340);
  })();

  PROB["2025-hmmt-february-geometry-6"] = (() => {
    const [T, D, E] = triABC(8, 8, 4), A = T, B = add(A, [11, 0]), C = [19, 0], c = [[A, B, C], [B, C, D], [C, D, A], [D, A, B]].map(t => circumcenterOf(...t));
    return planeFig({ pts: { A, B, C, D, W: c[0], X: c[1], Y: c[2], Z: c[3] }, quiet: ["W", "X", "Y", "Z"], polys: [["A B C D", DIM, ACCS], ["W X Y Z", GLD, GLDS]], more: (at, k, G) => ["W", "X", "Y", "Z"].map(n => dot(G[n], GLD, 3)), lens: [["A", "B", "11", 1, 9], ["B", "C", "8", 1, 11], ["D", "C", "19", -1, 14], ["A", "D", "4", -1, 11]],
      cap: "The corners of the gold quadrilateral are the four circumcenters.", ok: eq(dist(A, D), 4) && eq(dist(B, C), 8) && eq(E[0], 8) }, 420, 330);
  })();

  PROB["2025-hmmt-february-geometry-8"] = (() => {
    const y = -0.2142107701, x = Math.sqrt(25 - y * y), s = Math.sqrt(21), A = [-2, s], B = [2, s], C = [x, y], D = [-x, y], E = [-x - 2, y], M = mid(A, E);
    return planeFig({ pts: { A, B, C, D, E, M }, polys: [["A B C D", DIM, ACCS]], segs: [["E", "C", DIM, 1.8], ["A", "E", DIM, 1.8], ["M", "D", ACC, 2]], circles: [[[0, 0], 5, FNT, 1.6]], lens: [["A", "B", "4", -1, 9], ["E", "D", "2", -1, 14]],
      cap: "The circle has radius 5, and M is the midpoint of AE.", ok: Math.abs(dist(M, [0, 0]) - 5) < 1e-6 }, 420, 330);
  })();

  PROB["2025-hmmt-february-geometry-9"] = (() => {
    const w = 38.3310501212, A = [0, 0], B = [w, 0], C = [w, 24], D = [0, 24], X = [16.0147321495, 18.9047574668], P = circumcenterOf(A, X, D), Q = circumcenterOf(B, X, C);
    return planeFig({ pts: { A, B, C, D, X }, polys: [["A B C D", DIM, ACCS]], segs: ["A", "B", "C", "D"].map(n => ["X", n, DIM, 1.8]), circles: [[P, 13, ACC, 1.8], [Q, 15, GLD, 1.8]], right: [["X", "A", "B"]], lens: [["A", "D", "24", -1, 13]], place: { X: [0, -10] },
      cap: "The circles through A, X, D and B, X, C have radii 13 and 15.", ok: Math.abs(dist(P, A) - 13) < 1e-6 && Math.abs(dist(Q, B) - 15) < 1e-6 && Math.abs((A[0] - X[0]) * (B[0] - X[0]) + X[1] * X[1]) < 1e-5 }, 420, 300, 20);
  })();

  PROB["2026-hmmt-february-combinatorics-7"] = (() => {
    const V = {}, F = [[], []], { Pj, view } = projector([210, 210], 100, [1, 0], [0, 0.34]);
    for (let i = 0; i < 10; i++) { const q = onC([0, 0], 1, 36 * i + 18); V["A" + i] = [q[0], q[1], 0]; V["B" + i] = [q[0], q[1], 1.35]; F[0].push("A" + i); F[1].push("B" + i); }
    for (let i = 0; i < 10; i++) F.push(["A" + i, "A" + (i + 1) % 10, "B" + (i + 1) % 10, "B" + i]);
    return wrap(420, 280, [...solidEdges(V, F, view, Pj), ...Object.values(V).map(v => dot(Pj(v), ACC, 3)), cap(420, 280, "The 20 vertices of the prism." + MM(Object.keys(V).length === 20))]);
  })();

  PROB["2026-hmmt-february-combinatorics-8"] = (() => {
    const pts = [], h = Math.sqrt(3) / 2; for (let r = -4; r <= 4; r++) { const n = 9 - Math.abs(r); for (let i = 0; i < n; i++) pts.push([i - (n - 1) / 2, r * h]); }
    const segs = []; pts.forEach((p, i) => pts.forEach((q, j) => { if (i < j && eq(dist(p, q), 1)) segs.push([p, q]); }));
    return planeFig({ pts: { a: [-4, -4 * h], b: [4, 4 * h] }, quiet: ["a", "b"], more: at => [...segs.map(([p, q]) => seg(at(p), at(q), FNT, 1.2)), ...pts.map(p => dot(at(p), eq(Math.hypot(...p), 0) ? GLD : DIM, eq(Math.hypot(...p), 0) ? 5 : 2.6))],
      cap: "The vertices of the lattice. The center of the hexagon is gold.", ok: pts.length === 61 && segs.length === 156 }, 420, 330, 16);
  })();

  PROB["2026-hmmt-february-geometry-1"] = (() => {
    const A = [0, 0], B = [12, 0], C = [12, 12], D = [0, 12], W = [0, 4], X = [5, 0], Y = [9, 5], Z = [4, 9];
    return planeFig({ pts: { A, B, C, D, W, X, Y, Z }, polys: [["A B C D", DIM], ["W X Y Z", DIM, GLDS], ["B C Y", ACC, ACCS]], lens: [["A", "W", "4", -1, 11], ["A", "X", "5", 1, 9]], more: at => [txt(add(at([8.5, 0]), [0, 17]), "AB = 12", DIM, 12)],
      cap: "Two squares, and the triangle BCY.", ok: eq(dist(X, Y), dist(W, X)) && eq(dist(X, Y), dist(Y, Z)) && eq(dist(W, Y), dist(X, Z)) }, 420, 340);
  })();

  PROB["2026-hmmt-february-geometry-3"] = (() => {
    const A = [0, 0], B = [0, 12], C = [16, 12], D = [16, 0], W = [0, 2], X = [5, 12], Y = [16, 10], Z = [11, 0];
    return planeFig({ pts: { A, B, C, D, W, X, Y, Z }, polys: [["A B C D", DIM], ["W X Y Z", ACC, ACCS]], lens: [["A", "B", "12", -1, 13], ["A", "D", "16", 1, 9]], cap: "The rhombus WXYZ has area 120.", ok: [[W, X], [X, Y], [Y, Z], [Z, W]].every(([p, q]) => eq(dist(p, q), dist(W, X))) && eq(dist(W, Y) * dist(X, Z), 240) }, 420, 320);
  })();

  PROB["2026-hmmt-february-geometry-7"] = (() => {
    const A = [0, 0], f = (r, t) => onC(A, r, t - 136), B = f(1, 0), P = f(0.581728062, 20), Q = f(0.6686915877, 66), C = f(1, 92);
    return planeFig({ pts: { A, B, C, P, Q }, polys: [["A B C", DIM, ACCS]], segs: [["A", "P", DIM, 1.8], ["A", "Q", DIM, 1.8], ["B", "P", ACC, 2], ["P", "Q", ACC, 2], ["Q", "C", ACC, 2], ["P", "C", FNT, 1.6, "5 4"]], place: { Q: [8, -8] }, arcs: [["A", "B", "P", 50, "20°"], ["A", "P", "Q", 30, "46°"], ["A", "Q", "C", 50, "26°"]],
      cap: "The three blue segments are equal, and AB = AC.", ok: Math.abs(dist(B, P) - dist(P, Q)) < 1e-6 && Math.abs(dist(P, Q) - dist(Q, C)) < 1e-6 }, 420, 330);
  })();

  PROB["2026-hmmt-february-geometry-8"] = (() => {
    const b = 7.0083999013, c = 7.5778818307, t = 0.499147434 / deg, A = [0, 0], r = -90, B = onC(A, b, r - t), C = onC(A, c, r + t), H = orthocenterOf(A, B, C), N = onC(A, 1, r), [o1, o2, o3] = [[A, B, H], [A, C, H], [A, B, C]].map(q => circumcenterOf(...q)), P = secondHit(o1, A, N), Q = secondHit(o2, A, N), M = secondHit(o3, A, N);
    return planeFig({ pts: { A, B, C, H, P, Q, M }, polys: [["A B C", DIM, ACCS]], segs: [["A", "M", ACC, 2]], circles: [[o1, dist(o1, A), GLD, 1.6], [o2, dist(o2, A), GLD, 1.6], [o3, dist(o3, A), FNT, 1.6]], place: { P: [11, 2], Q: [11, 5] },
      cap: "The gold circles pass through A, B, H and A, C, H. AP = 4, AQ = 5 and BC = 7.", ok: Math.abs(dist(A, P) - 4) < 1e-6 && Math.abs(dist(A, Q) - 5) < 1e-6 && Math.abs(dist(B, C) - 7) < 1e-6 }, 420, 400, 22);
  })();

  PROB["2026-hmmt-february-geometry-9"] = (() => {
    const a = 3 + Math.sqrt(11), [A, B, C] = triABC(a, 7, 5), I = incenterOf(A, B, C), r = I[1], J = sub(mul(I, 2), A), O = circumcenterOf(B, I, C), R = dist(O, I), D = dist(O, I), x = (D * D + r * r - R * R) / (2 * D), u = norm(sub(O, I)), y = Math.sqrt(r * r - x * x), E = add(add(I, mul(u, x)), mul(perp(u), y)), F = sub(add(I, mul(u, x)), mul(perp(u), y)), b2 = add(A, mul(sub(B, A), 1.5)), c2 = add(A, mul(sub(C, A), 1.2));
    return planeFig({ pts: { A, B, C, I, E, F, b2, c2 }, quiet: ["b2", "c2"], mark: ["E", "F"], polys: [["A B C", DIM, ACCS]], segs: [["A", "b2", DIM, 1.6], ["A", "c2", DIM, 1.6]], circles: [[I, r, ACC, 1.8], [J, 2 * r, GLD, 2], [O, R, FNT, 1.5]], more: at => [txt(add(at(add(J, onC([0, 0], 2 * r, 330))), [11, 4]), "Γ", GLD, 13), txt(at(add(I, [0, 0.72 * r])), "ω", ACC, 13)],
      lens: [["A", "B", "5", -1, 11], ["A", "C", "7", 1, 11]], cap: "The gray circle passes through B, I and C. The radius of Γ is twice the radius of ω.", ok: eq(dist(J, E), 2 * r) && eq(dist(J, F), 2 * r) && eq(dist(foot(J, A, B), J), 2 * r) }, 420, 400, 20);
  })();

  PROB["2026-hmmt-february-geometry-10"] = (() => {
    const [A, B, C] = triABC(Math.sqrt(580 / 3), 13, 11), G = [(A[0] + B[0] + C[0]) / 3, A[1] / 3], O = circumcenterOf(A, B, C), X = orthocenterOf(A, G, O);
    return planeFig({ pts: { A, B, C, G, O, X }, names: { X: "K" }, mark: ["X"], polys: [["A B C", DIM, ACCS], ["A G O", ACC, "none", 1.8]], segs: [["X", "C", FNT, 1.6]], lens: [["A", "B", "11", -1, 13], ["A", "C", "13", 1, 13]], cap: "K is the orthocenter of triangle AGO. It lies on BC.", ok: eq(X[1], 0) }, 420, 330);
  })();

  PROB["2018-hmmt-february-geometry-5"] = (() => {
    const t = Math.acos(1 / 3) / deg, O = [0, 0], A = [-1, 0], M = [1, 0], R = onC(O, 1, 2 * t), E = onC(O, 1, t);
    return planeFig({ pts: { M, A, R, E }, polys: [["M A R E", DIM, ACCS]], segs: [["A", "E", ACC, 1.8], ["R", "M", DIM, 1.8]], circles: [[O, 1, FNT, 1.6]], more: at => [txt(add(at(onC(O, 1, 300)), [10, 10]), "ω", DIM, 14)],
      cap: "AM is a diameter, and AE bisects the angle RAM.", ok: eq(dist(R, E), dist(E, M)) && eq(dist(A, foot(A, R, M)), dist(E, foot(E, R, M))) }, 420, 330);
  })();

  PROB["2018-hmmt-february-geometry-6"] = (() => {
    const x = 0.3, A = [0.5, Math.sqrt(3) / 2], B = [0, 0], C = [1, 0], on = (P, Q) => [lerp(P, Q, x), lerp(Q, P, x)], [A1, A2] = on(B, C), [B1, B2] = on(C, A), [C1, C2] = on(A, B);
    return planeFig({ pts: { A, B, C, A1, A2, B1, B2, C1, C2 }, names: { A1: "A₁", A2: "A₂", B1: "B₁", B2: "B₂", C1: "C₁", C2: "C₂" }, polys: [["A B C", DIM], ["A A1 A2", ACC, ACCS, 1.8], ["B B1 B2", ACC, ACCS, 1.8], ["C C1 C2", ACC, ACCS, 1.8]], lens: [["B", "A1", "x", 1, 8], ["A2", "C", "x", 1, 8]],
      cap: "The three triangles overlap in the darkest region, a hexagon.", ok: eq(dist(A1, B), x) && eq(dist(A2, C), x) }, 420, 340);
  })();

  PROB["2018-hmmt-february-geometry-7"] = (() => {
    const [C, A, B] = triABC(14, 15, 13), D = [8.2, 0], E = [3.4, 0], F = lineInt(E, [3.4, 1], A, C);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS]], segs: [["E", "F", ACC, 2]], right: [["E", "F", "B"]], lens: [["A", "C", "13", 1, 13], ["B", "C", "15", -1, 13]], more: at => [txt(add(at([11, 0]), [0, 17]), "AB = 14", DIM, 12)], cap: "E is a random point of AD.", ok: eq(dist(A, C), 13) && eq(dist(B, C), 15) }, 420, 330);
  })();

  PROB["2018-hmmt-february-geometry-8"] = (() => {
    const A = [4, 4 * Math.sqrt(3)], B = [0, 0], C = [8, 0], X = lerp(A, B, 5 / 8), Y = lerp(A, C, 3 / 8), Z = [8 * 9 / 34, 0], O = circumcenterOf(A, X, Y), P = secondHit(O, X, Z), Q = secondHit(O, Y, Z), I = lineInt(X, Q, Y, P);
    return planeFig({ pts: { A, B, C, X, Y, Z, P, Q, K: I }, polys: [["A B C", DIM, ACCS]], segs: [["A", "Z", FNT, 1.6], ["B", "Y", FNT, 1.6], ["C", "X", FNT, 1.6], ["Z", "P", DIM, 1.6], ["Z", "Y", DIM, 1.6], ["X", "K", ACC, 1.8], ["P", "K", ACC, 1.8]], circles: [[O, dist(O, A), GLD, 1.8]],
      cap: "AX = 5, AY = 3, and the side of the triangle is 8.", ok: eq(dist(A, X), 5) && eq(dist(A, Y), 3) && eq(dist(I, X) * dist(I, Q), 304) }, 420, 380);
  })();

  PROB["2018-hmmt-february-geometry-9"] = (() => {
    const O = [0, 0], a = [20, 170, 285, 65, 215, 330, 120], pts = Object.fromEntries(a.map((t, i) => ["P" + (i + 1), onC(O, 1, t)]));
    return planeFig({ pts, names: Object.fromEntries(a.map((t, i) => ["P" + (i + 1), "P" + "₁₂₃₄₅₆₇"[i]])), polys: [[Object.keys(pts).join(" "), ACC, "none", 1.8]], circles: [[O, 1, DIM, 2]], cap: "The same drawing with 7 points in place of 100.", ok: a.length === 7 }, 420, 330);
  })();

  PROB["2018-hmmt-february-geometry-10"] = (() => {
    const [A, B, C] = triABC(5, 7, 6), O = circumcenterOf(A, B, C), m = mid(B, C), v = sub(m, O), X = add(m, mul(v, 6.25 / (v[0] * v[0] + v[1] * v[1]))), Z = onC(O, dist(O, A), 188.486692176), Y = lerp(C, Z, 0.25), W = circumcenterOf(B, C, Y), k = secondHit(W, B, A);
    return planeFig({ pts: { A, B, C, X, Y, Z, K: k }, polys: [["A B C", DIM, ACCS]], segs: [["B", "X", FNT, 1.8], ["C", "X", FNT, 1.8], ["C", "Z", DIM, 1.8], ["X", "Y", DIM, 1.8], ["A", "K", ACC, 1.8]], circles: [[O, dist(O, A), DIM, 1.6], [W, dist(W, B), GLD, 1.6]], right: [["Y", "X", "Z"]], lens: [["A", "B", "6", -1, 9], ["A", "C", "7", 1, 9]],
      cap: "BC = 5. XB and XC are tangent to the circle through A, B and C, and the gold circle passes through B, C and Y.", ok: Math.abs((X[0] - Y[0]) * (Z[0] - C[0]) + (X[1] - Y[1]) * (Z[1] - C[1])) < 1e-5 && eq(dist(W, k), dist(W, B)) }, 420, 440);
  })();

  // ---- HMMT February 2012 to 2017: figures given by plain coordinates -------------------------

  PROB["2017-hmmt-february-geometry-4"] = (() => {
    const [B, A, C] = triABC(8.4, 6, 5), D0 = triABC(8.4, 7, 8)[0], D = [D0[0], -D0[1]], M = mid(A, B), P = mid(B, C), N = mid(C, D), Q = mid(D, A);
    return planeFig({ pts: { A, B, C, D, M, P, N, Q }, polys: [["A B C D", DIM, ACCS]], segs: [["M", "N", ACC, 2], ["P", "Q", GLD, 2]], more: at => [[A, B, "5"], [B, C, "6"], [C, D, "7"], [D, A, "8"]].map(([p, q, s]) => txt(add(add(at(lerp(p, q, 0.25)), mul(perp(norm(sub(at(q), at(p)))), -13)), [0, 4]), s, DIM, 12)),
      cap: "M, P, N and Q are midpoints. The lengths don't fix the shape.", ok: eq(dist(A, B), 5) && eq(dist(B, C), 6) && eq(dist(C, D), 7) && eq(dist(D, A), 8) }, 420, 330);
  })();

  PROB["2017-hmmt-february-geometry-5"] = (() => {
    const k = 0.9945426823, p = 48.6922617967, [B0, A, C] = triABC(p, 48 * k, 62 * k), B = [B0[0], B0[1]], D0 = triABC(p, 24 * k, 38 * k)[0], D = [D0[0], -D0[1]], P = lineInt(A, C, B, D), I = lineInt(A, add(A, add(norm(sub(B, A)), norm(sub(D, A)))), C, add(C, add(norm(sub(B, C)), norm(sub(D, C))))), r = dist(I, foot(I, A, B)), R = (X, Y) => dist(circumcenterOf(X, Y, P), P);
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.7], ["B", "D", DIM, 1.7]], circles: [[I, r, ACC, 1.8]], more: at => [[A, B, "R₁"], [B, C, "R₂"], [C, D, "R₃"], [D, A, "R₄"]].map(([X, Y, s]) => txt(add(at(mul(add(add(X, Y), P), 1 / 3)), [0, 5]), s, GLD, 13)),
      cap: "Each R is the circumradius of the triangle it stands in.", ok: Math.abs(R(A, B) - 31) < 1e-6 && Math.abs(R(B, C) - 24) < 1e-6 && Math.abs(R(C, D) - 12) < 1e-6 && eq(dist(I, foot(I, C, D)), r) }, 420, 330);
  })();

  PROB["2017-hmmt-february-geometry-6"] = (() => {
    const D = [25, 0], A = [0, 0], B = [9, 12], M = [12.5, 0], v = mul(sub(D, B), 1 / 20), C = add(add(B, mul(v, 16 * 16 / 20)), mul([-v[1], v[0]], 16 * 12 / 20)), F = secondHit(M, B, C), G = lineInt(A, F, M, C), E = secondHit(M, D, G);
    return planeFig({ pts: { A, B, C, D, E, F, G, M }, polys: [["A B C D", DIM, ACCS]], segs: [["B", "D", DIM, 1.7], ["C", "B", DIM, 1.6], ["A", "G", FNT, 1.6], ["M", "G", FNT, 1.6], ["E", "G", FNT, 1.6], ["D", "E", ACC, 2], ["A", "E", ACC, 2]], circles: [[M, 12.5, GLD, 1.8]], more: at => [txt(add(at(onC(M, 12.5, 300)), [10, 12]), "γ", GLD, 14)],
      cap: "AB = 15, BC = 16, CD = 12, DA = 25 and BD = 20. M is the center of γ.", ok: eq(dist(C, B), 16) && eq(dist(C, D), 12) && eq(dist(M, B), 12.5) && eq(dist(M, E), 12.5) }, 420, 360);
  })();

  PROB["2016-hmmt-february-geometry-4"] = (() => {
    const [A, B, C] = triABC(7, 8, 3), M = mid(A, B), N = mid(A, C), T = lineInt(N, add(N, perp(sub(C, A))), B, C), O1 = circumcenterOf(B, A, T), O2 = circumcenterOf(M, A, N), D = mirror(A, O1, O2);
    return planeFig({ pts: { A, B, C, D, M, N, T }, mark: ["D"], polys: [["A B C", DIM, ACCS]], segs: [["A", "T", DIM, 1.7], ["D", "C", ACC, 2]], circles: [[O1, dist(O1, A), GLD, 1.8], [O2, dist(O2, A), GRN, 1.8]], more: at => [txt(add(at([5.9, 0]), [0, 17]), "BC = 7", DIM, 12)],
      cap: "AB = 3, AC = 8, AT = TC, and M and N are midpoints.", ok: eq(dist(A, T), dist(T, C)) && eq(dist(O1, D), dist(O1, B)) && eq(dist(A, C), 8) }, 420, 340);
  })();

  PROB["2016-hmmt-february-geometry-6"] = (() => {
    const [A, B, C] = triABC(7, 8, 5), I = incenterOf(A, B, C), r = I[1], E = foot(I, A, C), F = foot(I, A, B), M = mid(B, C), N = mid(C, A), P = mid(A, B), U = lineInt(E, F, M, N), V = lineInt(E, F, M, P), O = circumcenterOf(A, B, C), X = [M[0], O[1] + dist(O, A)];
    return planeFig({ pts: { A, B, C, M, N, P, E, F, U, V, X, I }, polys: [["A B C", DIM], ["X U V", ACC, ACCS]], segs: [["F", "U", ACC, 1.8], ["M", "U", FNT, 1.6], ["P", "M", FNT, 1.6]], circles: [[O, dist(O, A), FNT, 1.5], [I, r, GLD, 1.8]], place: { E: [10, -5], F: [-12, 9], V: [4, 16], N: [13, 3], P: [-12, 3] },
      cap: "AB = 5, AC = 8 and the angle at A is 60°. X is the midpoint of the arc BAC.", ok: eq(dist(X, B), dist(X, C)) && eq(dist(E, A), dist(F, A)) && eq(dist(B, C), 7) }, 420, 400, 22);
  })();

  PROB["2016-hmmt-february-geometry-8"] = (() => {
    const O = [0, 0], r = [0.55, 0.9, 0.35, 0.8, 0.82, 0.4], pts = { O }, segs = []; r.forEach((x, i) => { pts["R" + i] = onC(O, 1, 60 * i); pts["P" + i] = onC(O, x, 60 * i); segs.push(["O", "R" + i, FNT, 1.6]); });
    const hull = r.map((_, i) => i).filter(i => { const a = pts["P" + (i + 5) % 6], b = pts["P" + (i + 1) % 6], p = pts["P" + i]; return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) < 0; });
    return planeFig({ pts, names: Object.fromEntries(r.map((_, i) => ["P" + i, "P" + "₀₁₂₃₄₅"[i]])), quiet: ["O", ...r.map((_, i) => "R" + i)], polys: [[hull.map(i => "P" + i).join(" "), ACC, ACCS]], segs, circles: [[O, 1, DIM, 1.8]],
      cap: "One choice of the six points. Here the convex hull has " + hull.length + " vertices.", ok: hull.length === 5 }, 420, 330);
  })();

  PROB["2016-hmmt-february-geometry-9"] = (() => {
    const h = 13.72, y = Math.sqrt(49 * 49 - h * h), A = [0, 0], B = [h, y], D = [h, -y], O = circumcenterOf(A, B, D), x = 73 * 73 / (2 * O[0]), C = [x, -Math.sqrt(73 * 73 - x * x)], I = incenterOf(A, B, D), J = incenterOf(C, B, D);
    const f = p => [p[1], -p[0]], q = Object.fromEntries(Object.entries({ A, B, C, D, I, J }).map(([n, p]) => [n, f(p)]));
    return planeFig({ pts: q, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.7], ["B", "D", DIM, 1.7], ["I", "J", ACC, 2]], circles: [[f(O), O[0], FNT, 1.6, "none", 1]], place: { J: [4, 16], I: [10, -5] }, lens: [["A", "B", "49", -1, 10], ["A", "D", "49", 1, 10]],
      cap: "AC = 73. I and J are the incenters of ABD and CBD, and BD bisects IJ.", ok: eq(dist(A, B), 49) && eq(dist(A, C), 73) && Math.abs((I[0] + J[0]) / 2 - h) < 1e-6 }, 420, 380);
  })();

  PROB["2016-hmmt-february-geometry-10"] = (() => {
    const a = Math.sqrt((7 + 2 * Math.sqrt(13)) / 3), [A, B, C] = triABC(a, 2, Math.sqrt(3)), I = incenterOf(A, B, C), D = [I[0], 0], H = orthocenterOf(A, B, C), O = circumcenterOf(A, B, C), c2 = (P, Q, R) => { const u = norm(sub(Q, P)), v = norm(sub(R, P)); return (1 + u[0] * v[0] + u[1] * v[1]) / 2; }, S = lerp(B, I, 1 / c2(B, A, C)), T = lerp(C, I, 1 / c2(C, A, B));
    return planeFig({ pts: { A, B, C, D, H, S, T }, names: { S: "O₁", T: "O₂" }, polys: [["A B C", DIM, ACCS]], segs: [["D", "H", ACC, 2], ["S", "T", ACC, 2]], circles: [[O, dist(O, A), DIM, 1.7], [I, I[1], FNT, 1.5], [S, S[1], GLD, 1.7], [T, T[1], GLD, 1.7]],
      cap: "AB = √3 and AC = 2. O₁ and O₂ stand for the centers of the mixtilinear circles at B and C.", ok: eq(dist(O, S) + S[1], dist(O, A)) && eq(dist(O, T) + T[1], dist(O, A)) && eq((D[0] - H[0]) * (S[0] - T[0]) + (D[1] - H[1]) * (S[1] - T[1]), 0) }, 420, 370);
  })();

  PROB["2015-hmmt-february-geometry-4"] = (() => {
    const c = 1 / 28 * ((16 + 4 - 9 - 4) * 1), ca = (3 * 3 + 2 * 2 - 4 * 4 - 2 * 2) / (2 * (3 * 2 + 4 * 2)), AC = Math.sqrt(13 - 12 * ca), D = [4, 0], A = [0, 0], g = (16 + AC * AC - 4) / (8 * AC), C = [AC * g, AC * Math.sqrt(1 - g * g)], [q] = [triABC(AC, 2, 3)[0]], u = norm(C), B = add(mul(u, q[0]), mul([-u[1], u[0]], q[1])), n = perp(sub(C, B)), B1 = lineInt(B, add(B, n), A, D), C1 = lineInt(C, add(C, n), A, D), A1 = lineInt(A, [0, 1], B, C), D1 = lineInt(D, [4, 1], B, C), O = circumcenterOf(A, B, C);
    return planeFig({ pts: { A, B, C, D, B1, C1, A1, D1 }, names: { B1: "B′", C1: "C′", A1: "A′", D1: "D′" }, polys: [["B C C1 B1", ACC, ACCS], ["D A A1 D1", GLD, GLDS], ["A B C D", DIM]], segs: [["A1", "D1", FNT, 1.5]], circles: [[O, dist(O, A), FNT, 1.5]], lens: [["A", "B", "3", 1, 10], ["C", "D", "2", 1, 10]],
      cap: "BC = 2 and DA = 4. The blue region is BCC′B′ and the gold one DAA′D′.", ok: eq(dist(A, B), 3) && eq(dist(B, C), 2) && eq(dist(C, D), 2) && eq(dist(O, D), dist(O, A)) }, 420, 330);
  })();

  PROB["2015-hmmt-february-geometry-6"] = (() => {
    const A = [0, 0], C = [1 + Math.sqrt(5), 0], D = [2 * Math.sqrt(5), 0], B = onC(A, 2, 54), M = mid(B, D);
    return planeFig({ pts: { A, B, C, D, M }, polys: [["A B C", DIM, ACCS]], segs: [["C", "D", DIM, 2], ["B", "D", DIM, 1.8], ["C", "M", ACC, 2]], arcs: [["A", "C", "B", 26, "54°"]], lens: [["A", "B", "2", 1, 10], ["A", "C", "1 + √5", 1, 13], ["C", "D", "√5 − 1", 1, 13]], cap: "M is the midpoint of BD.", ok: eq(dist(A, B), 2) }, 420, 220, 30);
  })();

  PROB["2014-hmmt-february-geometry-5"] = (() => {
    const { Pj } = projector([95, 262], 27, [1, 0.12], [0.35, -0.3]), Q = [3, 4, 8], ang = Array.from({ length: 361 }, (_, i) => i), R = ang.map(t => Pj([...onC([0, 0], 1, t), 0])), q = Pj(Q), dir = p => Math.atan2(p[1] - q[1], p[0] - q[0]), d = R.map(dir), a = R[d.indexOf(Math.max(...d))], b = R[d.indexOf(Math.min(...d))];
    return wrap(420, 290, [pline(R, ACC, 2), seg(q, a, DIM, 2), seg(q, b, DIM, 2), seg(Pj([0, 0, 0]), q, FNT, 1.5, "5 4"), dot(q, DIM, 3), dot(Pj([0, 0, 0]), DIM, 3), txt(add(q, [10, -7]), "P(3, 4, 8)", DIM, 13), txt(add(Pj([0, 0, 0]), [58, 5]), "radius 1", ACC, 12), cap(420, 290, "The slanted cone over the unit circle." + MM(eq(Math.hypot(...Q) ** 2, 89)))]);
  })();

  PROB["2014-hmmt-february-geometry-6"] = (() => {
    const B = [0, 0], C = [6, 0], A = [0, 5], m = Math.sqrt(61), g = (16 + 61 - 25) / (8 * m), u = mul(sub(C, A), 1 / m), D = add(add(A, mul(u, 4 * g)), mul([-u[1], u[0]], 4 * Math.sqrt(1 - g * g))), E = lineInt(A, C, B, D);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.8], ["B", "D", ACC, 2]], right: [["B", "A", "C"]], lens: [["A", "B", "5", 1, 10], ["B", "C", "6", 1, 10], ["C", "D", "5", 1, 12], ["D", "A", "4", 1, 10]], cap: "The diagonals meet at E.", ok: eq(dist(C, D), 5) && eq(dist(A, D), 4) }, 420, 320);
  })();

  PROB["2014-hmmt-february-geometry-10"] = (() => {
    const [A, B, C] = triABC(14, 15, 13), O = circumcenterOf(A, B, C), R = dist(O, A), M = [O[0], O[1] - R], r = 2.3553064962, W = add(A, mul(sub(O, A), r / R)), T = lerp(W, M, r / dist(W, M)), S = lineInt(A, T, B, C);
    return planeFig({ pts: { A, B, C, M, T, S, O }, polys: [["A B C", DIM, ACCS]], segs: [["A", "S", DIM, 1.8]], circles: [[O, R, FNT, 1.6], [W, r, GLD, 1.8], [M, dist(M, T), ACC, 1.8, "none", 1]], place: { T: [10, 14] }, more: at => [txt(add(at(W), [0, 5]), "ω₁", GLD, 12), txt(add(at(add(M, onC([0, 0], dist(M, T), 25))), [-13, 12]), "ω₂", ACC, 13), txt(add(at(onC(O, R, 160)), [-10, -4]), "Γ", DIM, 13)],
      cap: "ω₂ has center M, the midpoint of the short arc BC. It touches ω₁ at T.", ok: Math.abs(dist(S, B) - dist(S, C) - 4 / 15) < 1e-6 && Math.abs(dist(M, T) - 1235 / 108) < 1e-6 }, 420, 390);
  })();

  PROB["2013-hmmt-february-geometry-2"] = (() => {
    const D = [0, 0], C = [8, 0], A = [2.5, 3.6], B = [5.5, 3.6], L = dist(B, C), e = Math.sqrt(24), ac = dist(A, C), h = mul(sub(C, A), 1 / ac), c = e / ac, E = add(add(A, mul(h, e * c)), mul([-h[1], h[0]], e * Math.sqrt(1 - c * c)));
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "E", ACC, 2], ["C", "E", GLD, 2]], right: [["E", "A", "C"]], lens: [["A", "B", "3", 1, 9], ["D", "C", "8", -1, 15]], cap: "AD = BC = EC.", ok: eq(dist(C, E), L) && eq(dist(A, E), e) }, 420, 300);
  })();

  PROB["2013-hmmt-february-geometry-4"] = (() => {
    const r1 = (1 + Math.sqrt(5)) / 2, O1 = [0, 0], O2 = [r1, 0], x = (r1 * r1 + r1 * r1 - 1) / (2 * r1), A = [x, Math.sqrt(r1 * r1 - x * x)], B = [r1 + 1, 0];
    return planeFig({ pts: { O1, O2, A, B }, names: { O1: "O₁", O2: "O₂" }, segs: [["O1", "B", DIM, 1.8], ["O1", "A", ACC, 2], ["A", "B", ACC, 2]], circles: [[O1, r1, DIM, 1.8], [O2, 1, GLD, 1.8]], more: at => [txt(add(at(onC(O1, r1, 135)), [-9, -6]), "ω₁", DIM, 13), txt(add(at(onC(O2, 1, 45)), [11, -4]), "ω₂", GLD, 13)],
      cap: "One of the cases. The two blue segments are equal.", ok: eq(dist(A, B), r1) && eq(dist(O1, A), r1) && eq(dist(A, O2), 1) }, 420, 330);
  })();

  PROB["2013-hmmt-february-geometry-7"] = (() => {
    const [b, c] = [15 * deg, 35 * deg], a = Math.sin(50 * deg), B = [0, 0], C = [a, 0], A = [Math.sin(c) * Math.cos(b), Math.sin(c) * Math.sin(b)], O = circumcenterOf(A, B, C), D = lineInt(A, O, B, C), q = dist(O, D), R = dist(O, C);
    return planeFig({ pts: { A, B, C, O, D }, polys: [["A B C", DIM, ACCS]], segs: [["A", "O", DIM, 1.8], ["O", "C", GLD, 2]], circles: [[O, R, FNT, 1.6]], arcs: [["B", "C", "A", 44, ""]], more: at => [txt(add(at(B), [62, -5]), "15°", ACC, 11)], cap: "O is the center of the circle through A, B and C.", ok: eq(q * q + R * dist(D, C), R * R) }, 420, 340);
  })();

  PROB["2013-hmmt-february-geometry-8"] = (() => {
    const A = [0, 0], u = onC(A, 1, 0), v = onC(A, 1, 64), B = mul(u, 14 / 11), D = mul(v, 7 / 4), P = mul(u, -10.5), Q = mul(v, -42 / 13), C = lineInt(P, D, Q, B);
    return planeFig({ pts: { A, B, C, D, P, Q }, polys: [["A B C D", DIM, ACCS]], segs: [["P", "B", DIM, 1.6], ["P", "C", DIM, 1.6], ["Q", "C", DIM, 1.6], ["Q", "D", DIM, 1.6], ["A", "C", ACC, 1.8]], cap: "AC bisects the angle at A.", ok: eq(Math.atan2(C[1], C[0]) / deg, 32) }, 460, 260);
  })();

  PROB["2013-hmmt-february-geometry-10"] = (() => {
    const b = 12 / (3 * Math.sqrt(3) - 4), A = [0, 0], a0 = Math.atan2(b * Math.sin(60 * deg), b * Math.cos(60 * deg) - 3), B = onC(A, 3, 180 - a0 / deg + 180), C = onC(A, b, 180 - a0 / deg + 240), O = circumcenterOf(A, B, C), E = lineInt(A, add(A, add(norm(B), norm(C))), B, C), D = secondHit(O, A, E), D1 = mul(D, 2), C1 = mul(C, 2), Pt = lineInt(A, perp(O), B, C), W = circumcenterOf(A, Pt, D1), F = secondHit(W, Pt, B);
    return planeFig({ pts: { A, B, C, D, E, D1, C1, P: Pt, F }, names: { D1: "D′", C1: "C′" }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D1", DIM, 1.6], ["A", "C1", DIM, 1.6], ["A", "P", DIM, 1.6], ["P", "F", DIM, 1.6], ["F", "C1", ACC, 2]], circles: [[O, dist(O, A), DIM, 1.6], [W, dist(W, A), GLD, 1.6]],
      cap: "AD bisects the angle at A, and AP touches the circle. The gold circle passes through A, P and D′.", ok: eq(dist(A, E), 4) && eq(dist(W, F), dist(W, A)) }, 420, 420);
  })();

  // ---- HMMT February 2006 to 2012: figures given by plain coordinates -------------------------

  PROB["2012-hmmt-february-geometry-1"] = (() => {
    const A = [0, 2], B = [0, 0], C = [2, 0], D = [1, 0], E = [2 / 3, 4 / 3];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS], ["E C D", GLD, GLDS]], segs: [["D", "E", ACC, 2]], right: [["B", "A", "C"]], lens: [["A", "B", "2", 1, 10]], cap: "D is the midpoint of BC. The area of AEDB is twice the area of ECD.", ok: eq((C[0] - D[0]) * E[1] / 2, 2 / 3) && eq(dist(E, foot(E, A, C)), 0) }, 420, 310);
  })();

  PROB["2012-hmmt-february-geometry-2"] = (() => {
    const A = [0, 0], B = [0, 1], C = [2, 0], F = [1, 2], E = [0.25, 0.5], M = [0, 0.5], N = [1, 0], H = foot(A, B, C);
    return planeFig({ pts: { A, B, C, E, F, M, N, H }, quiet: ["M", "N", "H"], polys: [["A B C", DIM, ACCS]], segs: [["A", "F", DIM, 1.7], ["E", "F", ACC, 2.2], ["M", "E", GLD, 1.8], ["N", "F", GLD, 1.8]], right: [["A", "B", "C"], ["H", "B", "F"], ["N", "F", "C"], ["M", "B", "E"]], lens: [["A", "B", "1", -1, 10]], more: at => [txt(add(at([1.5, 0]), [0, 17]), "AC = 2", DIM, 12)],
      cap: "The gold lines are the perpendicular bisectors of AB and AC.", ok: eq(E[0] * F[1], E[1] * F[0]) && eq(dist(E, A), dist(E, B)) && eq(dist(F, A), dist(F, C)) }, 420, 330);
  })();

  PROB["2012-hmmt-february-geometry-3"] = (() => {
    const a = 540 / 14, t = Math.tan(a * deg), A = [0, 1 / t], B = [-1, 0], C = [1, 0], I = incenterOf(A, B, C), r = dist(B, I), D = add(B, mul(norm(sub(A, B)), r)), E = add(C, mul(norm(sub(A, C)), r));
    return planeFig({ pts: { A, B, C, I, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["D", "E", ACC, 2], ["A", "I", GLD, 1.8]], circles: [[B, r, FNT, 1.5, "none", 1], [C, r, FNT, 1.5, "none", 1]], cap: "BD = BI, CE = CI, and DE is the perpendicular bisector of AI.", ok: eq(dist(D, A), dist(D, I)) && eq(dist(E, A), dist(E, I)) }, 420, 300, 34);
  })();

  PROB["2012-hmmt-february-geometry-6"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0.5, h], B = [0, 0], C = [1, 0], X = [[0.5, h / 3], lerp(A, B, 0.44)];
    for (let i = 1; i < 6; i++) X.push(lineInt(X[i], add(X[i], perp(sub(X[i], X[i - 1]))), A, i % 2 ? C : B));
    const pts = { A, B, C, ...Object.fromEntries(X.map((p, i) => ["X" + i, p])) };
    return planeFig({ pts, names: { X0: "X₀", X1: "X₁", X2: "X₂", X3: "X₃", X4: "X₄", X5: "X₅", X6: "X₆" }, quiet: ["X5", "X6"], polys: [["A B C", DIM, ACCS]], segs: X.slice(1).map((_, i) => ["X" + i, "X" + (i + 1), ACC, 1.8]), right: [["X1", "X0", "X2"], ["X2", "X1", "X3"]], cap: "One possible sequence. Every turn is a right angle.", ok: X.every((p, i) => !i || eq(dist(p, foot(p, A, i % 2 ? B : C)), 0)) }, 420, 330);
  })();

  PROB["2012-hmmt-february-geometry-9"] = (() => {
    const O = [0, 0], O1 = onC(O, 1, 45), O2 = [2, 0], O3 = onC(O, Math.SQRT2, 225), O4 = [-2, 0], c = [O1, O2, O3, O4], hit = (P, Q) => mirror(O, P, Q), A = hit(O1, O2), B = hit(O2, O3), C = hit(O3, O4), D = hit(O4, O1);
    return planeFig({ pts: { O, O1, O2, O3, O4, A, B, C, D }, names: { O1: "O₁", O2: "O₂", O3: "O₃", O4: "O₄" }, mark: ["A", "B", "C", "D"], circles: c.map((p, i) => [p, dist(p, O), i % 2 ? GLD : DIM, 1.7]), segs: [["O1", "C", FNT, 1.4], ["O2", "O4", FNT, 1.4]], arcs: [["O", "O2", "O1", 22, "45°"]], place: { O: [-9, -8] },
      cap: "The four circles all pass through O.", ok: eq(dist(A, O1), 1) && eq(dist(C, O4), 2) && eq(dist(B, O3), Math.SQRT2) }, 420, 280);
  })();

  PROB["2011-hmmt-february-algebra-and-combinatorics-3"] = PROB["2011-hmmt-february-algebra-and-geometry-2"] = PROB["2011-hmmt-february-combinatorics-and-geometry-2"] = (() => {
    const [A, B, C] = triABC(12, 14, 7), D = [4, 0], q = Math.SQRT1_2, F = lerp(C, D, q), E = lerp(C, A, q), ar = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0])) / 2;
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS], ["A D F E", FNT, GLDS, 0]], segs: [["A", "D", ACC, 2], ["E", "F", ACC, 2]], lens: [["A", "B", "7", 1, 10]], cap: "AD bisects the angle at A and is parallel to EF. The three parts have equal areas.", ok: eq(ar(A, B, D), ar(E, F, C)) && eq(ar(A, B, C), 3 * ar(A, B, D)) && eq(dist(foot(D, A, B), D), dist(foot(D, A, C), D)) }, 420, 260);
  })();

  PROB["2011-hmmt-february-algebra-and-geometry-4"] = PROB["2011-hmmt-february-combinatorics-and-geometry-5"] = (() => {
    const s = 3.2, V = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], s, 60 * i)), m = [[0.7, 200], [0.8, 30], [0.6, 150], [0.75, 300], [0.5, 80], [0.8, 250]], W = V.map((v, i) => onC(v, ...m[i])), pts = {}; V.forEach((v, i) => { pts["V" + i] = v; pts["W" + i] = W[i]; });
    const n = k => [0, 1, 2, 3, 4, 5].map(i => k + i).join(" ");
    return planeFig({ pts, quiet: V.map((_, i) => "V" + i).concat(W.map((_, i) => "W" + i)), polys: [[n("V"), DIM, "none", 1.8], [n("W"), ACC, ACCS, 2]], circles: V.map(v => [v, 1, FNT, 1.3]), more: at => W.map(w => dot(at(w), ACC, 3)), lens: [["V1", "V2", "x", 1, 10]], cap: "A distortion of the hexagon in blue. Every vertex stays inside a circle of radius 1.", ok: W.every((w, i) => dist(w, V[i]) < 1) }, 420, 370, 12);
  })();

  PROB["2011-hmmt-february-algebra-and-combinatorics-8"] = PROB["2011-hmmt-february-algebra-and-geometry-8"] = PROB["2011-hmmt-february-combinatorics-and-geometry-7"] = (() => {
    const [B, A, F, E, D, C] = [60, 120, 180, 240, 300, 0].map(t => onC([0, 0], 1, t)), M = mid(D, E), X = lineInt(A, C, B, M), Y = lineInt(B, F, A, M), Z = lineInt(A, C, B, F);
    return planeFig({ pts: { A, B, C, D, E, F, M, X, Y, Z }, polys: [["A B C D E F", DIM], ["B X C", ACC, ACCS, 1.6], ["A Y F", ACC, ACCS, 1.6], ["A B Z", ACC, ACCS, 1.6], ["M X Z Y", GLD, GLDS, 1.6]], cap: "M is the midpoint of DE.", ok: eq(dist(A, B), 1) }, 420, 330);
  })();

  PROB["2011-hmmt-february-algebra-and-geometry-10"] = PROB["2011-hmmt-february-combinatorics-and-geometry-9"] = (() => {
    const t = (182 - Math.sqrt(33124 - 24336)) / 12, A = [0, 0], B = [13, 0], C = [13, 13], D = [0, 13], E = [13 + t, 0], F = [0, 338 / (13 + t)], X = lineInt(E, F, B, C);
    return planeFig({ pts: { A, B, C, D, E, F, X }, polys: [["A E F", ACC, ACCS], ["A B C D", DIM]], lens: [["A", "B", "13", 1, 9], ["B", "X", "6", 1, 9]], cap: "The square and the triangle AEF have equal areas.", ok: eq(X[1], 6) && eq(E[0] * F[1] / 2, 169) }, 420, 330);
  })();

  PROB["2011-hmmt-february-algebra-and-geometry-12"] = PROB["2011-hmmt-february-combinatorics-and-geometry-11"] = (() => {
    const A = [0, 0], B = onC(A, 1, 24), C = add(B, [1, 0]), D = [1 + 2 * B[0], 0], E = [C[0], -C[1]], F = [B[0], -B[1]], H = orthocenterOf(A, B, D);
    return planeFig({ pts: { A, B, C, D, E, F, H }, mark: ["H"], polys: [["A B C D E F", DIM, ACCS]], segs: [["A", "D", DIM, 1.7], ["B", "D", FNT, 1.6], ["F", "H", FNT, 1.5, "5 4"], ["A", "H", ACC, 1.8], ["D", "H", ACC, 1.8]], cap: "The angles at A and D are drawn larger than 4°.", ok: eq(dist(C, D), 1) && eq(dist(A, F), 1) && eq(dist(B, C), 1) }, 420, 340);
  })();

  PROB["2011-hmmt-february-algebra-and-geometry-18"] = PROB["2011-hmmt-february-combinatorics-and-geometry-18"] = (() => {
    const A = [3, 0], D = [3, 3], B = [2, 2], C = [1.5, 3], O = circumcenterOf(A, D, C), E = secondHit(O, D, [0, 0]), F = lineInt(A, E, [0, 0], [1, 2]);
    return planeFig({ pts: { A, B, C, D, E, F, o: [0, 0], x: [3.6, 0], p: [3.7, 3.7], q: [1.9, 3.8] }, quiet: ["o", "x", "p", "q"], segs: [["o", "x", FNT, 1.5], ["o", "p", DIM, 1.7], ["o", "q", DIM, 1.7], ["A", "C", GLD, 1.8], ["A", "D", DIM, 1.6], ["A", "F", ACC, 2]], circles: [[O, dist(O, A), FNT, 1.5]], more: at => [txt(add(at([3.7, 3.7]), [20, 4]), "y = x", DIM, 12), txt(add(at([1.9, 3.8]), [0, -8]), "y = 2x", DIM, 12)],
      cap: "AB = 2 · BC. The circle passes through A, D and C.", ok: eq(dist(A, B), 2 * dist(B, C)) && eq(dist(O, E), dist(O, A)) && eq(E[0], E[1]) }, 420, 380);
  })();

  PROB["2011-hmmt-february-algebra-and-geometry-20"] = PROB["2011-hmmt-february-combinatorics-and-geometry-20"] = (() => {
    const P = [0, 0], Q = [1, 0], A = lineInt(P, onC(P, 1, 45), Q, onC(Q, 1, 150)), c = T => [T[0], ((A[0] - T[0]) ** 2 + A[1] ** 2) / (2 * A[1])], O1 = c(P), O2 = c(Q), B = mirror(A, O1, O2), R = add(A, norm(sub(A, P))), S = add(A, norm(sub(A, Q))), O = circumcenterOf(A, S, R), far = (Z, T) => { const m = mid(A, T); return add(Z, mul(norm(sub(Z, m)), dist(Z, T))); }, C = far(O1, P), D = far(O2, Q);
    return planeFig({ pts: { P, Q, A, B, R, S, O, C, D }, segs: [["P", "Q", DIM, 1.8], ["P", "D", DIM, 1.6], ["Q", "S", DIM, 1.6], ["C", "O", ACC, 2], ["D", "O", ACC, 2]], circles: [[O1, O1[1], GLD, 1.8], [O2, O2[1], GLD, 1.8]], arcs: [["P", "Q", "A", 24, ""], ["Q", "P", "A", 30, ""]], more: at => [txt(add(at(onC(O1, O1[1], 200)), [-13, 4]), "ω₁", GLD, 13), txt(add(at(onC(O2, O2[1], 330)), [13, 4]), "ω₂", GLD, 13)],
      cap: "The angles APQ and AQP are 45° and 30°, and AR = AS = PQ.", ok: eq(dist(O2, D), O2[1]) && eq(dist(C, A), dist(C, P)) && eq(dist(O, A), dist(O, S)) }, 420, 380);
  })();

  PROB["2010-hmmt-february-combinatorics-7"] = (() => {
    const y = [1, -1, -1, 1, 1, -1, 1, -1, 1, -1], P = Object.fromEntries(y.map((v, i) => ["P" + i, [i + 1, v]]));
    return planeFig({ pts: P, quiet: Object.keys(P), polys: [["P0 P8 P9 P1", ACC, ACCS]], more: at => [...y.map((v, i) => dot(at([i + 1, v]), DIM, 3.5)), ...y.map((v, i) => circ(at([i + 1, -v]), 3, FNT, 1.2)), ...y.map((_, i) => txt(add(at([i + 1, -1]), [0, 20]), String(i + 1), DIM, 11)), txt(add(at([1, 1]), [-24, 4]), "y = 1", DIM, 11), txt(add(at([1, -1]), [-26, 4]), "y = −1", DIM, 11)],
      cap: "One outcome with its convex hull. The empty circles are the places not chosen.", ok: y.length === 10 }, 480, 170, 46);
  })();

  PROB["2010-hmmt-february-geometry-3"] = (() => {
    const ys = [0.001, 0.6, 1.2, 1.7, 1.999], hd = y => { const p = [0, y], q = [Math.sqrt(4 - y * y), 0], m = mid(p, q), a = Math.atan2(p[1] - q[1], p[0] - q[0]) / deg; return [p, q, Array.from({ length: 37 }, (_, i) => onC(m, 1, a - 5 * i))]; };
    return planeFig({ pts: { a: [0, 0], b: [2.25, 2.25] }, quiet: ["a", "b"], more: at => [seg(at([0, 0]), at([2.25, 0]), FNT, 1.5), seg(at([0, 0]), at([0, 2.25]), FNT, 1.5), ...ys.map((y, i) => { const [p, q, c] = hd(y), w = i === 2 ? ACC : DIM; return poly(c.concat([]).map(at), w, i === 2 ? 2.2 : 1.4, i === 2 ? ACCS : "none"); }), txt(add(at([0, 2]), [-12, 4]), "2", DIM, 12), txt(add(at([2, 0]), [0, 17]), "2", DIM, 12)],
      cap: "Five of the half-disks. One is shaded.", ok: ys.every(y => { const [p, q] = hd(y); return eq(dist(p, q), 2); }) }, 420, 330, 30);
  })();

  PROB["2010-hmmt-february-geometry-4"] = (() => {
    const A = [9, 12], B = [19, 12], C = [28, 0], D = [0, 0], M = mid(B, D), E = foot(C, A, M);
    return planeFig({ pts: { A, B, C, D, E }, mark: ["E"], polys: [["A E D", GLD, GLDS, 1.6], ["A E B", GLD, GLDS, 1.6], ["A B C D", DIM]], segs: [["E", "C", ACC, 2]], lens: [["A", "B", "10", -1, 9], ["B", "C", "15", -1, 13], ["A", "D", "15", 1, 13]], more: at => [txt(add(at([20, 0]), [0, -6]), "CD = 28", DIM, 12)], cap: "The two gold triangles AED and AEB have equal areas.", ok: eq(dist(A, D), 15) && eq(Math.abs(A[0] * E[1] - A[1] * E[0]), 10 * Math.abs(12 - E[1])) }, 420, 260, 26);
  })();

  PROB["2010-hmmt-february-geometry-6"] = (() => {
    const c = [[0, 0], onC([0, 0], 1, 15), onC([0, 0], 1, 75)], s = 2 + Math.cos(15 * deg), S = { a: [-1, -1], b: [s - 1, -1], c: [s - 1, s - 1], d: [-1, s - 1] };
    return planeFig({ pts: S, quiet: ["a", "b", "c", "d"], polys: [["a b c d", ACC, "none", 2.2]], circles: c.map(p => [p, 1, DIM, 1.8]), more: at => c.map(p => dot(at(p), DIM, 3)), cap: "Each circle passes through the centers of the other two.", ok: eq(dist(c[1], c[2]), 1) && eq(c[1][0] + 1, s - 1) && eq(c[2][1] + 1, s - 1) }, 420, 310, 16);
  })();

  PROB["2010-hmmt-february-geometry-7"] = (() => {
    const L = { a: [0, -1.5], b: [0, 9], c: [6, -1.5], d: [6, 9], S: [3, 0], T: [3, 6] };
    return planeFig({ pts: L, quiet: ["a", "b", "c", "d"], polys: [["a c d b", FNT, ACCS, 0]], segs: [["a", "b", DIM, 2.4], ["c", "d", DIM, 2.4]], names: { S: "(3, 0) start", T: "(3, 6) goal" }, more: at => [txt(add(at([0, 3]), [-24, 4]), "x = 0", DIM, 12), txt(add(at([6, 3]), [25, 4]), "x = 6", DIM, 12)], cap: "The hallway. It goes on without end in both directions.", ok: true }, 420, 330, 14);
  })();

  PROB["2010-hmmt-february-geometry-10"] = (() => {
    const P = [0, 0], Q = [1, 0], A = lineInt(P, onC(P, 1, 30), Q, onC(Q, 1, 165)), c = T => [T[0], ((A[0] - T[0]) ** 2 + A[1] ** 2) / (2 * A[1])], O1 = c(P), O2 = c(Q), B = mirror(A, O1, O2), X = secondHit(O1, P, add(P, sub(Q, B))), Y = secondHit(O2, Q, add(Q, sub(P, B)));
    return planeFig({ pts: { P, Q, A, B, X, Y }, segs: [["P", "Q", DIM, 2], ["P", "X", DIM, 1.6], ["Q", "B", DIM, 1.6], ["Q", "Y", DIM, 1.6], ["P", "B", DIM, 1.6], ["A", "X", ACC, 2], ["A", "Y", ACC, 2]], circles: [[O1, O1[1], GLD, 1.8], [O2, O2[1], GLD, 1.8]], place: { A: [0, -9] },
      cap: "PX is parallel to QB, and QY is parallel to PB. PQ touches both circles.", ok: eq(dist(O1, X), O1[1]) && eq(dist(O2, Y), O2[1]) && eq(dist(O1, B), O1[1]) }, 420, 420, 22);
  })();

  PROB["2009-hmmt-february-geometry-2"] = (() => {
    const { Pj, view } = projector([190, 215], 150, [0.95, 0.2], [-0.5, 0.35]), V = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
    return wrap(420, 330, [poly(["C", "F", "H"].map(n => Pj(V[n])), ACC, 2, ACCS), ...solidEdges(V, [["A", "B", "C", "D"], ["A", "B", "F", "E"], ["A", "D", "H", "E"], ["B", "C", "F"], ["D", "C", "H"], ["E", "F", "H"], ["C", "F", "H"]], view, Pj), ...["F", "H", "C"].map(n => seg(Pj(V.G), Pj(V[n]), FNT, 1.4, "3 4")), cap(420, 330, "The cube without its corner. The fresh cut is blue." + MM(true))]);
  })();

  PROB["2009-hmmt-february-geometry-3"] = (() => {
    const A = [0, 0], B = [4, 0], C = [0, 3], W = [1.6, 0], Z = [0, 1.2], Y = [0.9, 2.325], X = [2.5, 1.125], P = mid(W, Y);
    return planeFig({ pts: { A, B, C, P, W, X, Y, Z }, quiet: ["A", "B", "C", "W", "X", "Y", "Z"], mark: ["P"], polys: [["A B C", DIM], ["W X Y Z", ACC, ACCS]], lens: [["A", "B", "4", -1, 13], ["A", "C", "3", 1, 11], ["B", "C", "5", -1, 13]], cap: "One parallelogram with its corners on the sides of T. Its center P is awesome.", ok: eq(dist(B, C), 5) && eq(dist(mid(X, Z), P), 0) && eq(dist(foot(X, B, C), X), 0) }, 420, 320, 30);
  })();

  PROB["2009-hmmt-february-geometry-7"] = (() => {
    const B = [0, 0], C = [14, 0], A = [5, 12], E = [5, 0], D = [7, 0], F = foot(D, A, C);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS]], segs: [["A", "E", DIM, 1.7], ["D", "F", DIM, 1.7], ["E", "F", ACC, 2]], right: [["E", "A", "B"], ["F", "A", "D"]], lens: [["B", "E", "5", 1, 9]], cap: "D is the midpoint of BC. EC = 9.", ok: eq(dist(B, C) * A[1] / 2, 84) }, 420, 320);
  })();

  PROB["2009-hmmt-february-geometry-8"] = (() => {
    const [B, A, C] = triABC(281, 160, 231), d = triABC(281, 153, 178)[0], D = [d[0], -d[1]], M = mid(A, D);
    return planeFig({ pts: { A, B, C, D, M }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.8], ["B", "M", ACC, 2]], lens: [["A", "B", "231", -1, 16], ["B", "C", "160", -1, 16], ["C", "D", "153", -1, 16]], more: at => [txt(add(at(lerp(A, C, 0.75)), [0, -7]), "AC = 281", DIM, 12), txt(add(at(lerp(A, D, 0.3)), [-24, 12]), "AD = 178", DIM, 12)], cap: "M is the midpoint of AD.", ok: eq(dist(A, B), 231) && eq(dist(C, D), 153) && eq(dist(A, D), 178) }, 420, 370, 30);
  })();

  PROB["2008-hmmt-february-geometry-2"] = (() => {
    const h = Math.sqrt(3), A = [0, h], B = [-1, 0], C = [1, 0], r = h / 3;
    return planeFig({ pts: { A, B, C }, polys: [["A B C", DIM, ACCS]], circles: [[[0, r], r, DIM, 1.8], [[0, h - 2 * r / 3], r / 3, ACC, 2]], more: at => [txt(add(at([0, r]), [0, 5]), "Ω", DIM, 14), txt(add(at([0, h - 2 * r / 3]), [0, 5]), "ω", ACC, 14)], cap: "ω touches Ω and the sides AB and AC.", ok: eq(dist(foot([0, h - 2 * r / 3], A, B), [0, h - 2 * r / 3]), r / 3) }, 420, 320);
  })();

  PROB["2008-hmmt-february-geometry-8"] = (() => {
    const h = Math.sqrt(3), A = [0, h], B = [-1, 0], C = [1, 0], O = [0, h / 3];
    return planeFig({ pts: { A, B, C }, polys: [["A B C", DIM, ACCS]], circles: [[O, 0.5, GLD, 2]], more: at => [txt(add(at(O), [0, 5]), "Γ", GLD, 14)], lens: [["A", "B", "2", 1, 12]], cap: "Γ has radius ½ and the same center as the triangle.", ok: eq(dist(A, B), 2) }, 420, 320);
  })();

  PROB["2008-hmmt-february-geometry-9"] = (() => {
    const B = [0, 0], C = [Math.sqrt(27) + 4, 0], D = [Math.sqrt(27), 0], I = [D[0], 3], b = Math.atan2(3, D[0]) / deg, c = Math.atan2(3, 4) / deg, A = lineInt(B, onC(B, 1, 2 * b), C, onC(C, 1, 180 - 2 * c)), P = foot(A, B, I), Q = foot(A, C, I), m = mid(A, I);
    return planeFig({ pts: { A, B, C, D, I, P, Q }, polys: [["A B C", DIM, ACCS]], segs: [["B", "P", FNT, 1.6], ["C", "Q", FNT, 1.6], ["D", "P", ACC, 2], ["D", "Q", ACC, 2], ["I", "D", DIM, 1.7]], circles: [[I, 3, FNT, 1.5], [m, dist(m, A), GLD, 1.8]], right: [["D", "I", "C"]], lens: [["B", "I", "6", 1, 9], ["C", "I", "5", 1, 9], ["I", "D", "3", 1, 8]], place: { I: [13, 9] }, cap: "The gold circle has diameter AI.", ok: eq(dist(B, I), 6) && eq(dist(C, I), 5) && eq(dist(m, P), dist(m, A)) }, 420, 380);
  })();

  PROB["2008-hmmt-february-geometry-10"] = (() => {
    const [A, B, C] = triABC(4, 6, 7), s = 17 / 2, u = norm(sub(C, A)), v = norm(sub(B, A)), E = add(A, mul(u, s)), F = add(A, mul(v, s)), O = lineInt(E, add(E, perp(u)), F, add(F, perp(v))), D = foot(O, B, C), G = lineInt(O, add(O, perp(sub(D, A))), E, F);
    return planeFig({ pts: { A, B, C, D, E, F, G, O }, polys: [["A B C", DIM, ACCS]], segs: [["A", "E", DIM, 1.6], ["A", "F", DIM, 1.6], ["E", "F", FNT, 1.6], ["A", "D", FNT, 1.6], ["O", "G", GLD, 1.8], ["C", "G", DIM, 1.6], ["D", "G", ACC, 2], ["G", "E", FNT, 1.6]], circles: [[O, dist(O, D), DIM, 1.8]], cap: "ℓ is gold. The triangle is drawn with other side lengths, in the same order.", ok: eq(dist(O, E), dist(O, D)) }, 420, 420);
  })();

  // ---- HMMT February 2002 to 2007: figures given by plain coordinates -------------------------

  PROB["2007-hmmt-february-geometry-3"] = (() => {
    const h = Math.sqrt(3), M = [-1, 0], O = [1, 0], N = [0, h], B = mid(M, O), A = mid(N, O), C = mid(M, N), P = [2, 0], Q = [-2, 0], R = secondHit(N, A, P);
    return planeFig({ pts: { M, N, O, A, B, C, P, Q, R }, polys: [["P Q R", ACC, ACCS], ["A B C", GLD, GLDS]], circles: [M, N, O].map(c => [c, 1, DIM, 1.8]), cap: "Triangle ABC has side 1. The circles are centered at M, N and O.", ok: eq(dist(A, B), 1) && eq(dist(R, N), 1) }, 420, 370);
  })();

  PROB["2007-hmmt-february-geometry-5"] = (() => {
    const q = Math.pow(18 / 8, 0.25), s = (q - 1) / (q + 1), t = s / Math.sqrt(1 - s * s), r = [0, 1, 2, 3, 4].map(i => 8 * q ** i), y = r.map(x => x / s), top = y[4] + 26, bot = y[0] - 14;
    return planeFig({ pts: { a: [-bot * t, bot], b: [bot * t, bot], c: [-top * t, top], d: [top * t, top] }, quiet: ["a", "b", "c", "d"], segs: [["a", "c", DIM, 2.2], ["b", "d", DIM, 2.2]], circles: r.map((x, i) => [[0, y[i]], x, i === 2 ? ACC : FNT, 2, i === 2 ? ACCS : "none"]), more: at => [txt(add(at([0, y[0]]), [0, 4]), "8", DIM, 12), txt(add(at([0, y[4]]), [0, 4]), "18", DIM, 12)],
      cap: "The funnel cut through its axis. The radii 8 and 18 are given.", ok: r.every((x, i) => !i || eq(y[i] - y[i - 1], x + r[i - 1])) && eq(r[4], 18) }, 420, 380, 12);
  })();

  PROB["2007-hmmt-february-geometry-6"] = (() => {
    const A = [0, 0], B = [20, 0], C = [0, 15], I = [5, 5], M = [0, 5], L = secondHit(I, M, B);
    return planeFig({ pts: { A, B, C, M, L }, polys: [["A B C", DIM, ACCS]], segs: [["B", "M", DIM, 1.7], ["B", "L", ACC, 2.2]], circles: [[I, 5, GLD, 1.8]], right: [["A", "B", "C"]], lens: [["B", "C", "25", 1, 13]], more: at => [txt(add(at(I), [0, 14]), "ω", GLD, 14)], cap: "ω is the incircle and touches AC at M.", ok: eq(dist(I, foot(I, B, C)), 5) && eq(dist(B, C), 25) }, 420, 320);
  })();

  PROB["2007-hmmt-february-geometry-10"] = (() => {
    const B = [0, 0], A = [0, 2], C = [3, 0], q = triABC(Math.sqrt(13), 7, 6)[0], u = mul(sub(A, C), 1 / Math.sqrt(13)), D0 = triABC(Math.sqrt(13), 6, 7)[0], D = add(add(C, mul(u, D0[0])), mul([u[1], -u[0]], D0[1])), r = (1 + Math.sqrt(13)) / 3, I = [r, r];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], circles: [[I, r, ACC, 1.8]], right: [["B", "A", "C"]], lens: [["A", "B", "2", 1, 11], ["B", "C", "3", 1, 11], ["C", "D", "7", 1, 11], ["D", "A", "6", 1, 11]], cap: "The quadrilateral has an incircle.", ok: eq(dist(C, D), 7) && eq(dist(A, D), 6) && eq(dist(I, foot(I, C, D)), r) && eq(dist(I, foot(I, A, D)), r) }, 420, 330);
  })();

  PROB["2006-hmmt-february-geometry-1"] = (() => {
    const s = [1, 2, 3, 4, 2, 2], n = "ABCDEFGH".split(""), P = { A: [0, 0] }; s.forEach((x, i) => { P[n[i + 1]] = add(P[n[i]], onC([0, 0], x, 45 * i)); });
    P.H = lineInt(P.G, add(P.G, onC([0, 0], 1, 270)), P.A, add(P.A, onC([0, 0], 1, 315)));
    return planeFig({ pts: P, polys: [[n.join(" "), DIM, ACCS]], lens: s.map((x, i) => [n[i], n[i + 1], String(x), 1, 11]), cap: "All angles are 135°.", ok: eq(dist(P.C, P.D), 3) && P.H[1] > P.A[1] }, 420, 360);
  })();

  PROB["2006-hmmt-february-geometry-2"] = (() => {
    const k = 3 / Math.sqrt(5), B = [0, 0], A = [0, k], C = [2 * k, 0], P = lerp(A, C, 1 / 3);
    return planeFig({ pts: { A, B, C, P }, polys: [["A B C", DIM, ACCS]], segs: [["B", "P", ACC, 2]], arcs: [["B", "P", "A", 24, "45°"]], lens: [["A", "P", "1", -1, 11], ["P", "C", "2", -1, 11]], right: [], cap: "The right angle is at B.", ok: eq(P[0], P[1]) && eq(dist(A, P), 1) }, 420, 260, 30);
  })();

  PROB["2006-hmmt-february-geometry-4"] = (() => {
    const [A, B, C] = triABC(4, 3, 2), O = [1.6, 0], r = dist(O, foot(O, A, B));
    return planeFig({ pts: { A, B, C }, polys: [["A B C", DIM, ACCS]], more: at => [poly(Array.from({ length: 49 }, (_, i) => at(onC(O, r, i * 180 / 48))), GLD, 2, GLDS)], lens: [["A", "B", "2", -1, 11], ["A", "C", "3", 1, 11], ["B", "C", "4", 1, 10]], cap: "The semicircle touches AB and AC.", ok: eq(dist(O, foot(O, A, C)), r) }, 420, 280);
  })();

  PROB["2006-hmmt-february-geometry-6"] = (() => {
    const z = Math.sin(Math.PI / 8), r = 1 + z, t = 1 - z, L = r * (2 + Math.SQRT2), A = [0, 0], B = [L, 0], C = [0, L], I = [r, r], d = r / z - r - t, J = sub(B, mul(norm(sub(B, I)), r / z - r - t));
    return planeFig({ pts: { A, B, C }, quiet: ["A", "B", "C"], polys: [["A B C", DIM, ACCS]], circles: [[I, r, DIM, 1.8], [J, t, ACC, 2]], right: [["A", "B", "C"]], more: (at, k) => [seg(at(I), at([r, 0]), FNT, 1.4), seg(at(J), at([J[0], 0]), FNT, 1.4), txt(add(at([r, r / 2]), [-9, 4]), "r", DIM, 13), txt(add(at([J[0], t / 2]), [-8, 4]), "t", ACC, 13)], cap: "The circle of radius t touches the hypotenuse, a leg and the incircle.", ok: eq(J[1], t) && eq(dist(I, J), r + t) }, 420, 330);
  })();

  PROB["2006-hmmt-february-geometry-7"] = (() => {
    const r = 3 / 7, h = 6 / 7, A = [-0.5, h], B = [0.5, h], C = [3, 0], D = [-3, 0];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], circles: [[[r, r], r, ACC, 1.8], [[-r, r], r, ACC, 1.8]], lens: [["A", "B", "1", -1, 10], ["D", "C", "6", 1, 11]], more: at => [txt(add(at([r, r]), [0, 5]), "ω₁", ACC, 13), txt(add(at([-r, r]), [0, 5]), "ω₂", ACC, 13)], cap: "The circles touch each other, both bases and one leg each.", ok: eq(dist([r, r], foot([r, r], B, C)), r) }, 460, 130, 28);
  })();

  PROB["2006-hmmt-february-geometry-9"] = (() => {
    const { Pj, view } = projector([205, 243], 245, [0.95, 0.16], [-0.42, 0.34]), s3 = Math.sqrt(3), V = { A: [-0.5, -s3 / 6, 0], B: [0.5, -s3 / 6, 0], C: [0, s3 / 3, 0], D: [0, 0, Math.sqrt(2 / 3)] }, G = [0, 0, Math.sqrt(2 / 3) / 4], r = (Math.sqrt(6) - 1) / 10, R = Math.sqrt(6) / 12, k = (R - r) / R, c = Object.values(V).map(v => v.map((x, i) => G[i] + k * (x - G[i])));
    return wrap(420, 310, [...solidEdges(V, [["A", "B", "C"], ["A", "B", "D"], ["B", "C", "D"], ["C", "A", "D"]], view, Pj), ...c.map(p => pline(sphereOutline(Pj, p, r), ACC, 1.7)), cap(420, 310, "Each sphere touches three faces and the other three spheres." + MM(eq(Math.hypot(...c[0].map((x, i) => x - c[1][i])), 2 * r) && eq(c[0][2], r)))]);
  })();

  PROB["2005-hmmt-february-geometry-4"] = (() => {
    const X = [0, 0], Y = [1, 0], Z = lineInt(X, onC(X, 1, 60), Y, onC(Y, 1, 135)), P = incenterOf(X, Y, Z), r = P[1], R = 1.35 * r, on = (U, V) => circleLineInts(P, R, U, V).sort((p, q) => dist(p, U) - dist(q, U)), [A, B] = on(X, Y), [C, D] = on(Y, Z), [E, F] = on(Z, X);
    return planeFig({ pts: { X, Y, Z, A, B, C, D, E, F, P }, polys: [["X Y Z", DIM, ACCS]], circles: [[P, R, GLD, 1.8]], segs: [["X", "P", ACC, 1.8], ["Y", "P", ACC, 1.8]], arcs: [["X", "Y", "Z", 15, ""], ["Y", "Z", "X", 15, ""]], cap: "The angles at X and Y are 60° and 45°. The chords AB, CD and EF are equal.", ok: eq(dist(A, B), dist(C, D)) && eq(dist(A, B), dist(E, F)) }, 420, 340);
  })();

  PROB["2005-hmmt-february-geometry-6"] = (() => {
    const A = [2.2, 3], B = [0, 0], C = [5, 0], t = 0.62, P = lerp(A, B, t), Q = lerp(A, C, t), A1 = mirror(A, P, Q);
    return planeFig({ pts: { A, B, C, P, Q, A1 }, names: { A1: "A′" }, polys: [["P B C Q", DIM, ACCS], ["P Q A1", ACC, ACCS]], segs: [["A", "B", FNT, 1.6, "5 4"], ["A", "C", FNT, 1.6, "5 4"]], cap: "Folded along PQ, parallel to BC. The tip A lands on A′.", ok: eq(P[1], Q[1]) && eq(dist(A, P), dist(A1, P)) }, 420, 300);
  })();

  PROB["2005-hmmt-february-geometry-8"] = (() => {
    const [A, B, C] = triABC(73, 51, 26), I = incenterOf(A, B, C), k = (I[1] - 5) / I[1], [D, E, F] = [A, B, C].map(p => lerp(I, p, k));
    return planeFig({ pts: { A, B, C, D, E, F }, quiet: ["A", "B", "C", "D", "E", "F"], polys: [["A B C", DIM, GLDS], ["D E F", ACC, ACCS]], lens: [["A", "B", "26", -1, 13], ["A", "C", "51", 1, 13], ["B", "C", "73", -1, 15]], cap: "The points of the blue triangle S are more than 5 from every side.", ok: eq(dist(foot(D, A, B), D), 5) && eq(dist(foot(F, B, C), F), 5) }, 480, 190, 26);
  })();

  PROB["2005-hmmt-february-geometry-9"] = (() => {
    const O = [0, 0], A = [-1, 0], C = [1, 0], D = [0.8, 0], B = [0.8, 0.6], E = [0.8, 0.3], X = lineInt(B, add(B, perp(B)), C, E);
    return planeFig({ pts: { A, B, C, D, E, X }, circles: [[O, 1, FNT, 1.7]], segs: [["A", "C", DIM, 1.8], ["D", "B", DIM, 1.8], ["C", "X", DIM, 1.8], ["B", "X", GLD, 1.8], ["A", "X", ACC, 2]], right: [["D", "B", "A"]], cap: "AC = 2 is a diameter, CD = 1/5, and BE = ED. The gold line touches the circle at B.", ok: eq(dist(O, B), 1) && eq(dist(A, X), 3) }, 420, 400);
  })();

  PROB["2005-hmmt-february-geometry-10"] = (() => {
    const x2 = 0.4364, r2 = (1 - x2 * x2) / 2, a = 1 + 2 * r2, x1 = (2 * x2 - Math.sqrt(4 * x2 * x2 - 4 * a * (x2 * x2 - 2 * r2))) / (2 * a), r1 = (1 - x1 * x1) / 2, A = [-1, 0], B = [1, 0], P = [x1, 0], Q = [x2, 0], C = norm([x1, r1]), D = norm([x2, r2]), C1 = [C[0], -C[1]], F1 = secondHit([0, 0], C, Q), F = [F1[0], -F1[1]];
    return planeFig({ pts: { A, B, C, D, F, P, Q }, circles: [[[x1, r1], r1, GLD, 1.8], [[x2, r2], r2, GLD, 1.8]], segs: [["A", "B", DIM, 2], ["C", "Q", FNT, 1.6], ["F", "Q", FNT, 1.6], ["B", "F", DIM, 1.6], ["P", "D", ACC, 1.8], ["Q", "D", ACC, 1.8]], arcs: [["Q", "F", "B", 24, ""], ["Q", "C", "A", 24, ""]], more: at => [pline(Array.from({ length: 73 }, (_, i) => at(onC([0, 0], 1, 2.5 * i))), DIM, 2)],
      cap: "The two marked angles at Q are equal. The angle ABF is about 80°.", ok: eq(dist([x1, r1], [x2, r2]), r1 + r2) && eq(dist(F, [0, 0]), 1) }, 440, 260);
  })();

  PROB["2004-hmmt-february-geometry-3"] = (() => {
    const A = [-30, 0], B = [30, 0], C = [30, -3], D = [-30, -15];
    return planeFig({ pts: { A, B, C, D }, quiet: ["A", "B", "C", "D"], polys: [["A B C D", ACC, ACCS]], lens: [["A", "B", "60 ft", 1, 10], ["B", "C", "3 ft", 1, 17], ["A", "D", "15 ft", -1, 19]], more: at => [txt(add(at(A), [0, -10]), "west", DIM, 12), txt(add(at(B), [0, -10]), "east", DIM, 12)], cap: "The pool from the side, cut from west to east. From above it is a circle.", ok: eq(dist(A, B), 60) }, 420, 170, 44);
  })();

  PROB["2004-hmmt-february-geometry-4"] = (() => {
    const w = 1 + Math.sqrt(92), h = Math.sqrt(3) + Math.sqrt(8), A = [0, 0], B = [0, h], C = [w, h], D = [w, 0], P = [1, Math.sqrt(3)];
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM, ACCS]], segs: [["P", "A", DIM, 1.8], ["P", "B", DIM, 1.8], ["P", "C", DIM, 1.8], ["P", "D", ACC, 2]], lens: [["P", "A", "2", -1, 9], ["P", "B", "3", -1, 9], ["P", "C", "10", 1, 9]], cap: "One rectangle that fits the three lengths.", ok: eq(dist(P, A), 2) && eq(dist(P, B), 3) && eq(dist(P, C), 10) }, 420, 230);
  })();

  PROB["2004-hmmt-february-geometry-7"] = (() => {
    const A = [1.1, 2], D = [3.1, 2], B = [0, 0], C = [2 * Math.SQRT2, 0], k = 0, P = lineInt(A, C, B, D);
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM], ["A D P", ACC, ACCS], ["B C P", GLD, GLDS]], cap: "The gold triangle has twice the area of the blue one.", ok: eq(2 * dist(A, D) * (2 - P[1]), dist(B, C) * P[1]) }, 420, 290);
  })();

  PROB["2004-hmmt-february-geometry-10"] = (() => {
    const Y = [0, 0], X = [0, 3], Z = [6, 0], P = lineInt(X, Z, Y, onC(Y, 1, 60)), Q = lineInt(X, Z, Y, onC(Y, 1, 30));
    return planeFig({ pts: { X, Y, Z, P, Q }, polys: [["X Y Z", DIM, ACCS]], segs: [["Y", "P", ACC, 2], ["Y", "Q", ACC, 2]], arcs: [["Y", "P", "X", 26, "30°"], ["Y", "Q", "P", 34, ""], ["Y", "Z", "Q", 26, ""]], cap: "Not to scale: XY = 228 and YZ = 2004. The angle at Y is divided into three equal parts.", ok: eq(dist(foot(P, X, Z), P), 0) }, 420, 260);
  })();

  PROB["2003-hmmt-february-geometry-4"] = (() => {
    const a = 5, b = 4, F = [3, 0], G = [-3, 0], T = [3, 16 / 5], el = Array.from({ length: 121 }, (_, i) => [a * Math.cos(i * Math.PI / 60), b * Math.sin(i * Math.PI / 60)]);
    return planeFig({ pts: { F, G, T, p: [-5, -4], q: [5, 4] }, quiet: ["p", "q", "T"], names: { F: "John (3, 0)", G: "Brown" }, segs: [["F", "T", ACC, 2], ["T", "G", ACC, 2]], more: at => [pline(el.map(at), DIM, 2)], place: { F: [0, 19], G: [0, 19] }, cap: "The light goes up from Farmer John, bounces off the ellipse and reaches Farmer Brown.", ok: eq(dist(F, T) + dist(T, G), 10) }, 420, 300, 14);
  })();

  PROB["2003-hmmt-february-geometry-7"] = (() => {
    const [R, S, T, U, V] = [234, 306, 18, 90, 162].map(t => onC([0, 0], 1, t)), s = dist(R, S), P = [0, R[1] + s * Math.sqrt(3) / 2];
    return planeFig({ pts: { R, S, T, U, V, P }, polys: [["R S T U V", DIM, ACCS], ["P R S", GLD, GLDS]], segs: [["P", "T", ACC, 2], ["T", "V", ACC, 2]], cap: "RSTUV is regular, and PRS is equilateral.", ok: eq(dist(P, R), s) }, 420, 330);
  })();

  PROB["2003-hmmt-february-geometry-8"] = (() => {
    const h = Math.sqrt(3), A = [0, 2 * h / 3], B = [-1, -h / 3], C = [1, -h / 3], O = [0, 0], r = 2 / h;
    return planeFig({ pts: { A, B, C }, polys: [["A B C", DIM, "none"]], circles: [[O, r, DIM, 2], [A, r, ACC, 1.8, ACCS], [B, r, ACC, 1.8, ACCS], [C, r, ACC, 1.8, ACCS]], cap: "The four equal circles. ω is black, and the blue ones have centers A, B and C.", ok: eq(dist(O, A), r) && eq(dist(A, B), 2) }, 420, 370, 14);
  })();

  PROB["2003-hmmt-february-geometry-10"] = (() => {
    const M = [0, 0], A = [1, 0], T = onC(M, 1, 60), a = 180 - 60 - Math.asin(0.75 * Math.sin(60 * deg)) / deg, H = onC(M, 0.75, a), N = [0.5, 0], X = lineInt(M, T, A, H), O = lineInt(N, X, T, H);
    return planeFig({ pts: { M, A, T, H, N, O }, polys: [["M A T H", DIM, ACCS]], segs: [["M", "T", DIM, 1.7], ["A", "H", DIM, 1.7], ["N", "O", ACC, 2]], arcs: [["H", "M", "A", 22, "60°"], ["A", "T", "M", 20, ""], ["T", "M", "A", 18, ""]], cap: "MAT is equilateral, HM : MT = 3 : 4, and N is the midpoint of MA.", ok: eq(dist(H, M) / dist(M, T), 0.75) }, 420, 330);
  })();

  PROB["2002-hmmt-february-geometry-1"] = (() => {
    const O = [0, 0], H = onC(O, 5, 25);
    return planeFig({ pts: { O, H }, quiet: ["O", "H"], circles: [[O, 5, FNT, 1.6], [O, 8, FNT, 0.01], [H, 3, GLD, 2, GLDS]], more: at => [dot(at(O), DIM, 3), dot(at(H), DIM, 3), seg(at(O), at(H), DIM, 1.7), seg(at(H), at(add(H, onC([0, 0], 3, 300))), GLD, 1.7), txt(add(at(mul(H, 0.5)), [2, -8]), "5", DIM, 12), txt(add(at(add(H, onC([0, 0], 1.5, 300))), [10, 2]), "3", GLD, 12)], cap: "The man walks on the circle of radius 5. The hat is gold.", ok: eq(dist(O, H), 5) }, 420, 320, 12);
  })();

  PROB["2002-hmmt-february-geometry-2"] = (() => {
    const A = [0, 0], A2 = [0, -13], B = [9, 0], C = [33, 0], D = [21, -5];
    return planeFig({ pts: { A, A2, B, C, D, l: [-3, -13], m: [21, -13] }, quiet: ["A", "A2", "B", "C", "D", "l", "m"], segs: [["A", "A2", DIM, 2.4], ["B", "D", DIM, 2.4], ["D", "C", DIM, 2.4], ["A2", "m", FNT, 1.4, "5 4"], ["D", "m", ACC, 1.8]], more: (at, k, G) => [dot(G.A2, GLD, 6.5), dot(G.D, GLD, 6.5), dot(G.A, DIM, 3), dot(G.B, DIM, 3), dot(G.C, DIM, 3), txt(add(at([10.5, 0]), [0, 0]), "", DIM, 12)], lens: [["D", "m", "8", 1, 10]], cap: "Hands together at the left, hands apart at the right. The bead has moved up by 8 inches.", ok: eq(dist(B, D), 13) && eq(dist(D, C), 13) }, 420, 230, 26);
  })();

  PROB["2002-hmmt-february-geometry-5"] = (() => {
    const A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], P = [0.5, 0], Q = [1, 0.5], R = [0.5, 1], S = [0, 0.5], w = [lineInt(A, Q, B, R), lineInt(B, R, C, S), lineInt(C, S, D, P), lineInt(D, P, A, Q)];
    return planeFig({ pts: { A, B, C, D, P, Q, R, S, a: w[0], b: w[1], c: w[2], d: w[3] }, quiet: ["A", "B", "C", "D", "P", "Q", "R", "S", "a", "b", "c", "d"], polys: [["a b c d", ACC, ACCS], ["A B C D", DIM]], segs: [["A", "Q", DIM, 1.8], ["B", "R", DIM, 1.8], ["C", "S", DIM, 1.8], ["D", "P", DIM, 1.8]], lens: [["A", "B", "1", 1, 12]], cap: "The region bounded by the four lines is blue.", ok: eq(dist(A, P), dist(P, B)) }, 420, 310, 24);
  })();

  const threeSquares = s => { const h = Math.sqrt(3), A = [0, h], B = [-1, 0], C = [1, 0], q = (P, Q) => { const n = mul(perp(sub(Q, P)), s); return [add(Q, n), add(P, n)]; }, [D, E] = q(A, B), [F, G] = q(B, C), [H, I] = q(C, A); return { A, B, C, D, E, F, G, H, I }; };
  PROB["2002-hmmt-february-geometry-7"] = (() => {
    const p = threeSquares(1), out = dist(p.D, p.C) > 2.1;
    const q = out ? p : threeSquares(-1);
    return planeFig({ pts: q, polys: [["A B D E", ACC, ACCS], ["B C F G", ACC, ACCS], ["C A H I", ACC, ACCS], ["A B C", DIM, "none", 2.2]], lens: [["B", "C", "2", 1, -10]], cap: "The three squares lie outside the triangle.", ok: eq(dist(q.A, q.E), 2) && eq(dist(q.F, q.G), 2) }, 420, 380, 22);
  })();
  PROB["2002-hmmt-february-geometry-8"] = (() => {
    const p = threeSquares(1), q = dist(p.D, p.C) > 2.1 ? threeSquares(-1) : p;
    return planeFig({ pts: q, polys: [["A B D E", ACC, ACCS, 1.7], ["B C F G", GLD, GLDS, 1.7], ["C A H I", GRN, "none", 1.7], ["A B C", DIM, "none", 2.4]], cap: "Each of the three squares contains the triangle.", ok: eq(dist(q.A, q.E), 2) && eq(dist(q.F, q.G), 2) }, 420, 380, 24);
  })();

  PROB["2002-hmmt-february-geometry-10"] = (() => {
    const A = [6, 6 * Math.sqrt(3)], B = [0, 0], C = [12, 0], D = [8, 0], E = mid(A, C), F = lerp(A, B, 9 / 12);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS]], segs: [["D", "E", ACC, 2], ["E", "F", ACC, 2]], arcs: [["E", "D", "F", 22, ""]], lens: [["A", "F", "9", -1, 11], ["A", "E", "6", 1, 11], ["E", "C", "6", 1, 11], ["D", "C", "4", 1, 9]], cap: "ABC is equilateral.", ok: eq(dist(A, F), 9) && eq(dist(C, D), 4) && eq(dist(A, E), 6) }, 420, 320);
  })();

  // ---- HMMT November: figures given by plain coordinates --------------------------------------

  PROB["2011-hmmt-november-general-2"] = (() => {
    const B = [0, 0], C = [4, 0], A = lineInt(B, onC(B, 1, 85), C, onC(C, 1, 122)), D = mid(B, C), E = mid(C, A), F = mid(A, B), bi = (V, X, Y) => add(V, add(norm(sub(X, V)), norm(sub(Y, V)))), P = lineInt(D, bi(D, F, E), B, bi(B, F, D));
    return planeFig({ pts: { A, B, C, D, E, F, P }, polys: [["A B C", DIM, ACCS]], segs: [["D", "E", DIM, 1.6], ["D", "F", DIM, 1.6], ["D", "P", ACC, 2], ["B", "P", ACC, 2]], arcs: [["A", "B", "C", 20, "37°"], ["B", "C", "A", 16, "85°"]], cap: "D, E and F are midpoints. BP bisects the angle FBD, and DP the angle FDE.", ok: eq(Math.atan2(A[1], A[0]) / deg, 85) }, 420, 390, 24);
  })();

  PROB["2011-hmmt-november-theme-10"] = (() => {
    const O = [0, 0], M = [8, 0], Q = onC(O, 8, 38), r = [[-2.5, -2], [2.5, -2], [2.5, 2], [-2.5, 2]].map(v => add(Q, v));
    return planeFig({ pts: { O, M, a: r[0], b: r[1], c: r[2], d: r[3] }, quiet: ["a", "b", "c", "d"], circles: [[O, 8, DIM, 2, ACCS]], polys: [["a b c d", GLD, GLDS]], segs: [["O", "M", DIM, 1.8]], lens: [["a", "b", "5", 1, 9], ["b", "c", "4", 1, 10]], more: at => [dot(at(Q), GLD, 3), txt(add(at(onC(O, 8, 135)), [-9, -5]), "Ω", DIM, 14)], cap: "One of the rectangles, with its center on Ω. Its side of length 5 is parallel to OM.", ok: eq(dist(r[0], r[1]), 5) && eq(dist(Q, O), 8) }, 420, 340, 16);
  })();

  PROB["2012-hmmt-november-general-3"] = (() => {
    const A = [-10, 3], B = [10, 3], C = [10, 0], D = [-10, 0], W = [-5, 0], X = [-4, 3], Y = [4, 3], Z = [5, 0];
    return planeFig({ pts: { A, B, C, D, W, X, Y, Z }, polys: [["A B C D", DIM], ["W X Y Z", ACC, ACCS]], circles: [[[0, 0], 5, GLD, 1.7]], lens: [["B", "C", "3", 1, 12]], more: at => [dot(at([0, 0]), DIM, 3), txt(add(at([0, 3]), [0, -8]), "20", DIM, 12)], cap: "The center of the circle is the midpoint of DC.", ok: eq(dist(X, [0, 0]), 5) }, 460, 250, 26);
  })();

  PROB["2012-hmmt-november-general-6"] = (() => {
    const A = [0, 0], B = [7, 0], D = onC(A, 2, 120), C = add(B, D), k = Math.sqrt(39 / 67), ac = Math.sqrt(39), u = mul(C, 1 / ac), x = (39 + 49 * k * k - 4 * k * k) / (2 * ac), y = Math.sqrt(49 * k * k - x * x), F = add(mul(u, x), mul([u[1], -u[0]], y)), E = sub(C, F);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM], ["E C F A", ACC, ACCS]], lens: [["A", "B", "7", 1, 10], ["B", "C", "2", 1, 11]], cap: "ECFA is similar to ABCD.", ok: eq(dist(A, F), 7 * k) && eq(dist(F, C), 2 * k) && F[1] > 0 && E[1] < D[1] }, 420, 180, 28);
  })();

  PROB["2012-hmmt-november-theme-6"] = (() => {
    const A = [0, 2], B = [5, 2], C = [5, 0], D = [0, 0], X = [2, 0];
    return planeFig({ pts: { A, B, C, D, X }, polys: [["A B C D", DIM], ["A D X", ACC, ACCS]], segs: [["A", "X", ACC, 2]], arcs: [["A", "D", "X", 26, "45°"]], cap: "The cut along the angle bisector at A ends at X.", ok: eq(dist(A, D), dist(D, X)) }, 420, 210);
  })();

  PROB["2013-hmmt-november-general-5"] = (() => {
    const s = Math.SQRT2, B = [0, 0], C = [1, 0], A = [0.5, Math.sqrt(2 - 0.25)], D = mid(A, B), E = mid(A, C), F = [Math.sqrt(2 - A[1] * A[1] / 4), A[1] / 2];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS], ["B F A", ACC, "none"]], segs: [["D", "F", FNT, 1.6]], cap: "AB = AC. D and E are midpoints, and the blue triangle BFA is similar to ABC.", ok: eq(dist(B, F), dist(A, B)) && eq(dist(F, A), 1) }, 420, 340);
  })();

  PROB["2014-hmmt-november-general-1"] = (() => planeFig({ pts: { P: [0, 0], Q: [10, 0] }, quiet: ["P", "Q"], circles: [[[0, 0], 3, ACC, 2, ACCS], [[10, 0], 4, GLD, 2, GLDS]], segs: [["P", "Q", FNT, 1.6, "5 4"]],
    more: at => [dot(at([0, 0]), DIM, 3), dot(at([10, 0]), DIM, 3), txt(add(at([4.5, 0]), [0, -7]), "10", DIM, 12), seg(at([0, 0]), at(onC([0, 0], 3, 120)), ACC, 1.6), seg(at([10, 0]), at(onC([10, 0], 4, 60)), GLD, 1.6), txt(add(at(onC([0, 0], 1.5, 120)), [9, 0]), "3", ACC, 12), txt(add(at(onC([10, 0], 2, 60)), [-9, 0]), "4", GLD, 12), txt(at([0, -1.8]), "ω", ACC, 14), txt(at([10, -2.2]), "γ", GLD, 14)], cap: "The two circles.", ok: true }, 460, 240, 16))();

  PROB["2014-hmmt-november-general-4"] = (() => {
    const A = [0, 1], B = [1.6, 1], C = [1.6, 0], D = [0, 0], M = [0.8, 1], X = [0.62, 0], Y = [0.86, 0];
    return planeFig({ pts: { A, B, C, D, M, X, Y }, polys: [["A X Y B", GLD, GLDS, 1.8], ["A B C D", DIM], ["M X Y", ACC, ACCS]], cap: "M is the midpoint of AB. XY is drawn longer than it is.", ok: eq(dist(A, M), dist(M, B)) }, 420, 270);
  })();

  PROB["2015-hmmt-november-general-8"] = (() => {
    const d = { A: 5, B: 7, C: 4, D: 9 }; let lo = 1, hi = 3.99; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Object.values(d).reduce((t, x) => t + Math.asin(m / x), 0) < Math.PI) lo = m; else hi = m; }
    const r = lo, a = {}, P = {}; let t = 100; ["A", "B", "C", "D"].forEach(n => { a[n] = 90 - Math.asin(r / d[n]) / deg; t += a[n]; P[n] = onC([0, 0], d[n], t); t += a[n]; });
    return planeFig({ pts: { ...P, I: [0, 0] }, polys: [["A B C D", DIM, ACCS]], circles: [[[0, 0], r, GLD, 1.8]], segs: ["A", "B", "C", "D"].map(n => ["I", n, ACC, 1.7]), lens: [["I", "A", "5", 1, 9], ["I", "B", "7", 1, 9], ["I", "C", "4", 1, 9], ["I", "D", "9", 1, 9]], place: { I: [12, -6] }, cap: "I is the center of the inscribed circle.", ok: eq(dist([0, 0], foot([0, 0], P.A, P.B)), r) && eq(dist([0, 0], foot([0, 0], P.D, P.A)), r) }, 420, 330);
  })();

  PROB["2015-hmmt-november-theme-3"] = (() => {
    const c = [[0.5, 0.5], [1.5, 2.5], [2.5, 1.5]], r = (5 * Math.SQRT2 - 3) / 6, d = r + 0.5, O = [0.5 + d / Math.SQRT2, 0.5 + d / Math.SQRT2], L = {}; [0, 1, 2, 3].forEach(i => { L["a" + i] = [i, 0]; L["b" + i] = [i, 3]; L["c" + i] = [0, i]; L["d" + i] = [3, i]; });
    return planeFig({ pts: L, quiet: Object.keys(L), segs: [0, 1, 2, 3].flatMap(i => [["a" + i, "b" + i, FNT, 1.6], ["c" + i, "d" + i, FNT, 1.6]]), circles: [...c.map(p => [p, 0.5, DIM, 1.8]), [O, r, ACC, 2, ACCS]], more: (at, k) => [dot(at(O), ACC, 3), seg(at(O), at(onC(O, r, 0)), ACC, 1.6), txt(add(at([O[0] + r / 2, O[1]]), [0, -6]), "r", ACC, 13)], cap: "The blue circle O touches the three inscribed circles.", ok: c.every(p => eq(dist(p, O), r + 0.5)) }, 420, 320, 12);
  })();

  PROB["2016-hmmt-november-general-4"] = (() => {
    const P = { a: [0, 0], b: [10, 10], c: [12, 8], d: [4, 0] };
    return planeFig({ pts: { ...P, e: [0, 4], A: [0, 0], B: [12, 0], C: [12, 10], D: [0, 10] }, quiet: ["a", "b", "c", "d", "e", "A", "B", "C", "D"], polys: [["A B C D", DIM, ACCS, 2.4]], segs: [["a", "b", ACC, 2], ["b", "c", ACC, 2], ["c", "d", ACC, 2], ["d", "e", ACC, 2]], more: at => [...[[0, 0], [12, 0], [12, 10], [0, 10]].map(p => dot(at(p), DIM, 5)), txt(add(at([6, 0]), [0, 18]), "12", DIM, 12), txt(add(at([12, 5]), [13, 4]), "10", DIM, 12), txt(add(at([0, 0]), [-12, 14]), "(0, 0)", DIM, 11)], cap: "The first part of the path. The pockets are in the corners.", ok: true }, 420, 300, 28);
  })();

  PROB["2016-hmmt-november-general-10"] = (() => {
    const e = Math.sqrt(89), [B, A, C] = triABC(e, 5, 8), d0 = triABC(e, 17, 10)[0], D = [d0[0], -d0[1]], E = lineInt(A, C, B, D);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.7], ["B", "D", DIM, 1.7]], lens: [["A", "B", "8", 1, 10], ["B", "C", "5", 1, 10], ["C", "D", "17", 1, 13], ["D", "A", "10", 1, 13]], cap: "BE : ED = 1 : 2.", ok: eq(2 * dist(B, E), dist(E, D)) && eq(dist(A, D), 10) }, 420, 330);
  })();

  PROB["2016-hmmt-november-theme-3"] = (() => {
    const [A, B, C] = triABC(5, 6, 4), D = [2, 0], E = foot(B, A, D), F = lineInt(E, add(E, sub(C, A)), B, C);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", DIM, 1.7], ["B", "E", DIM, 1.7], ["E", "F", GLD, 1.8], ["D", "F", ACC, 2.4]], right: [["E", "A", "B"]], lens: [["A", "B", "4", -1, 11], ["A", "C", "6", 1, 11]], cap: "AD bisects the angle at A. EF is parallel to AC, and BC = 5.", ok: eq(dist(foot(D, A, B), D), dist(foot(D, A, C), D)) }, 420, 330);
  })();

  PROB["2017-hmmt-november-theme-2"] = (() => {
    const p = 3.1560911085, x = -9.3439088915, A = [-p, 0], B = [10 - p, 0], D = [x, -9], C = [x + 15, -9], O = [0, -6], X = [-3 * Math.sqrt(3), -9], Y = [3 * Math.sqrt(3), -9];
    return planeFig({ pts: { A, B, C, D, O, X, Y }, quiet: ["X", "Y"], polys: [["A B C D", DIM, ACCS]], circles: [[O, 6, GLD, 1.8]], segs: [["O", "X", ACC, 1.6], ["O", "Y", ACC, 1.6]], arcs: [["O", "X", "Y", 18, "120°"]], lens: [["A", "B", "10", 1, 10], ["D", "C", "15", 1, 13]], cap: "γ has radius 6. It touches AB, BC and DA.", ok: Math.abs(dist(O, foot(O, A, D)) - 6) < 1e-6 && Math.abs(dist(O, foot(O, B, C)) - 6) < 1e-6 && eq(dist(O, X), 6) }, 420, 320, 22);
  })();

  PROB["2018-hmmt-november-theme-1"] = (() => {
    const O = [0, 0], P = {}; "CASH".split("").forEach((n, i) => { P[n] = onC(O, 1, 45 + 90 * i); }); "MONEY".split("").forEach((n, i) => { P[n] = onC(O, 1, 90 + 72 * i); });
    return planeFig({ pts: P, mark: ["M", "O", "N", "E", "Y"], polys: [["C A S H", DIM], ["M O N E Y", ACC]], circles: [[O, 1, FNT, 1.6]], cap: "One way to place the square and the pentagon.", ok: eq(dist(P.C, P.S), 2) }, 420, 330);
  })();

  PROB["2018-hmmt-november-theme-3"] = (() => {
    const h = 7 * Math.sqrt(3) / 2, H = [0, 0], B = [2 * h, 0], O = [h, 3.5], W = [h, -3.5], c = (4 + 147 - 121) / (4 * 2 * h), A = [2 * c, 2 * Math.sqrt(1 - c * c)], D = add(A, mul(norm(sub(A, B)), 2));
    return planeFig({ pts: { H, O, W, B, A, D }, polys: [["H O W", DIM, ACCS], ["B O W", DIM, ACCS], ["D A H", GLD, GLDS]], segs: [["B", "D", ACC, 1.8]], lens: [["O", "W", "7", 1, 10], ["H", "A", "2", 1, 9]], place: { D: [-6, -8], A: [6, -8] }, cap: "The three triangles are equilateral. D, A and B are on a line.", ok: eq(dist(D, H), 2) && eq(dist(A, B), 11) }, 420, 260);
  })();

  PROB["2019-hmmt-november-general-4"] = (() => {
    const [A, B, C] = triABC(2020, 2021, 2019).map(p => mul(p, 1 / 2020)), n = 7, P = [], pol = (U, V) => { const v = [U, V]; for (let i = 2; i < n; i++) { const d = sub(v[i - 1], v[i - 2]); v.push(add(v[i - 1], rotv(d, 360 / n * deg))); } return v; };
    const Q = [pol(B, A), pol(A, C), pol(C, B)], pts = { A, B, C }, nm = []; Q.forEach((v, j) => { nm.push(v.map((q, i) => { pts["p" + j + i] = q; return "p" + j + i; })); });
    return planeFig({ pts, quiet: nm.flat(), polys: [...nm.map(v => [v.join(" "), ACC, ACCS, 1.7]), ["A B C", DIM, GLDS]], cap: "The sides are nearly equal. Here n = 7.", ok: Q.every(v => Math.abs(dist(v[0], v[1]) - dist(v[n - 1], v[0])) < 1e-9) }, 420, 420, 14);
  })();

  PROB["2019-hmmt-november-general-9"] = (() => {
    const A = [225, 120], B = [353, 120], C = [578, 0], D = [0, 0], M = [289, 0], N = [225, 0];
    return planeFig({ pts: { A, B, C, D, M, N }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "N", DIM, 1.7], ["B", "M", ACC, 2], ["B", "N", ACC, 2]], right: [["N", "A", "D"], ["B", "M", "C"]], lens: [["A", "B", "128", 1, 9], ["B", "C", "255", 1, 13], ["D", "A", "255", 1, 13]], cap: "M is the midpoint of CD.", ok: eq(dist(B, C), 255) && eq((M[0] - B[0]) * (C[0] - B[0]) + 14400, 0) }, 460, 170, 28);
  })();

  PROB["2019-hmmt-november-theme-2"] = (() => {
    const q = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) q.push([i, j]);
    return planeFig({ pts: { a: [-3.5, -3.5], b: [3.5, 3.5] }, quiet: ["a", "b"], circles: [[[0, 0], 3, GLD, 2.2, GLDS]], more: at => q.flatMap(([i, j]) => [poly([[i - 0.5, j - 0.5], [i + 0.5, j - 0.5], [i + 0.5, j + 0.5], [i - 0.5, j + 0.5]].map(at), FNT, 1), dot(at([i, j]), DIM, 2)]), cap: "The unit squares around the lattice points and the circle of radius 3.", ok: q.length === 49 }, 420, 330, 12);
  })();

  PROB["2019-hmmt-november-theme-9"] = (() => {
    const P = [0, 0], E = [25, 0], I = onC(P, 6, 42.1373300903), N = add(E, onC(P, 6, 162.1373300903));
    return planeFig({ pts: { P, I, N, E }, polys: [["P I N E", DIM, GLDS]], arcs: [["P", "E", "I", 26, ""], ["E", "P", "N", 40, ""]], lens: [["P", "I", "6", 1, 10], ["I", "N", "15", 1, 12], ["N", "E", "6", 1, 10], ["P", "E", "25", -1, 13]], cap: "The two marked angles add up to 60°.", ok: Math.abs(dist(I, N) - 15) < 1e-6 }, 460, 150, 26);
  })();

  PROB["2020-hmmt-november-general-2"] = (() => {
    const A = [0, 0], B = [5, 0], C = [4, 4], D = [0, 4], E = mid(A, B), F = mid(B, C), G = mid(C, D), H = mid(D, A);
    return planeFig({ pts: { A, B, C, D, E, F, G, H }, quiet: ["A", "B", "C", "D", "E", "F", "G", "H"], polys: [["A B C D", DIM, ACCS]], segs: [["E", "G", ACC, 2], ["F", "H", ACC, 2]], right: [["A", "B", "D"], ["D", "A", "C"]], lens: [["A", "B", "5", 1, 10], ["B", "C", "√17", 1, 15], ["D", "C", "4", -1, 9], ["A", "D", "4", -1, 11]], cap: "The blue lines join the midpoints of opposite sides.", ok: eq(dist(B, C), Math.sqrt(17)) }, 420, 300);
  })();

  PROB["2020-hmmt-november-general-9"] = (() => {
    let p = [-1, 0], d = onC([0, 0], 1, 46); const v = [p];
    for (let i = 0; i < 6; i++) { let q = secondHit([0, 0], p, add(p, d)), n; if (i === 0) n = q; if (q[1] < 0) { const s = -p[1] / d[1]; q = [p[0] + s * d[0], 0]; d = [d[0], -d[1]]; } else { const w = d[0] * q[0] + d[1] * q[1]; d = sub(d, mul(q, 2 * w)); } p = q; v.push(p); if (p[1] === 0 && i < 5) { const w = p[0] * d[0] + p[1] * d[1], s = -w + Math.sqrt(w * w + 1 - p[0] * p[0]), z = add(p, mul(d, s)); v.push(z); const u = d[0] * z[0] + d[1] * z[1]; d = sub(d, mul(z, 2 * u)); p = z; i++; } }
    const pts = Object.fromEntries(v.map((q, i) => ["v" + i, q]));
    return planeFig({ pts: { ...pts, L: [-1, 0], R: [1, 0], t: [0, 1] }, quiet: Object.keys(pts).concat(["R", "t", "L"]), segs: [["L", "R", DIM, 2.2], ...v.slice(1).map((_, i) => ["v" + i, "v" + (i + 1), ACC, 1.8])], arcs: [["L", "R", "v1", 26, "46°"]], more: at => [pline(Array.from({ length: 73 }, (_, i) => at(onC([0, 0], 1, 2.5 * i))), DIM, 2.2), dot(at([-1, 0]), DIM, 3.5), txt(add(at([-1, 0]), [0, 17]), "David", DIM, 12)], cap: "The beginning of the path of the light.", ok: v.every(q => q[1] > -1e-9 && Math.hypot(...q) < 1 + 1e-9) }, 440, 250, 26);
  })();

  PROB["2020-hmmt-november-theme-2"] = (() => {
    const G = [0, 160], g = [0, 0], S = [120, 90], s = [120, 0], X = lineInt(G, s, S, g);
    return planeFig({ pts: { G, g, S, s, X }, quiet: ["G", "g", "S", "s", "X"], segs: [["g", "G", DIM, 4], ["s", "S", DIM, 4], ["g", "s", FNT, 1.6], ["G", "s", ACC, 2], ["S", "g", GLD, 2]], lens: [["g", "G", "160", -1, 17], ["s", "S", "90", 1, 14], ["g", "s", "120", 1, 10]], more: (at, k, P) => [dot(P.X, DIM, 3.5), txt(add(P.G, [0, -9]), "Green Building", DIM, 12), txt(add(P.S, [0, -9]), "Stata Center", DIM, 12)], cap: "The two ziplines. Ben's is blue, Jerry's is gold.", ok: eq(dist(G, s), 200) && eq(dist(S, g), 150) }, 420, 330, 40);
  })();

  PROB["2020-hmmt-november-theme-3"] = (() => {
    const at = (x, y) => [210 + 40 * x, 205 - 34 * y], rows = [1, 2, 3, 4], e = 0.22;
    return wrap(420, 270, [...rows.slice().reverse().flatMap(k => { const t = 5 - k, b = 4 - k; return [`<path d="M ${at(-k, t).join(",")} L ${at(-k, b).join(",")} A ${40 * k} ${40 * k * e} 0 0 0 ${at(k, b).join(",")} L ${at(k, t).join(",")} Z" fill="${ACCS}" stroke="${ACC}" stroke-width="1.8"/>`, `<ellipse cx="${at(0, t)[0]}" cy="${at(0, t)[1]}" rx="${40 * k}" ry="${40 * k * e}" fill="var(--bg-card)" stroke="${DIM}" stroke-width="1.6"/>`]; }), cap(420, 270, "The top four levels. The walls counted as lateral surface are blue." + MM(rows.length === 4))]);
  })();

  PROB["2020-hmmt-november-theme-4"] = (() => {
    const x = 2 - Math.SQRT2, D = [0, 1], O = [0, 0], M = [1, 0], E = [1, 1], G = [1 - x, 1], N = [0, x];
    return planeFig({ pts: { D, O, M, E, G, N }, polys: [["G N O M E", ACC, ACCS]], segs: [["D", "E", DIM, 1.8], ["D", "O", DIM, 1.8]], cap: "One of the cases: EG = GN = NO, and OM = ME = 1.", ok: eq(dist(G, N), x) && eq(dist(E, G), dist(N, O)) }, 420, 310);
  })();

  PROB["2020-hmmt-november-theme-8"] = (() => {
    const rs = [4.5, 5.3, 6, 6.6, 7.2, 7.7, 8.2, 8.7, 9.1, 9.6, 10], s = { a: [-3.4, 5.4], b: [4.6, 5.4] };
    return planeFig({ pts: s, quiet: ["a", "b"], circles: rs.map((r, i) => [[0, 0], r, i === 0 || i === 10 ? DIM : FNT, i === 0 || i === 10 ? 1.8 : 1.1]), segs: [["a", "b", ACC, 2.6]], more: at => [dot(at([0, 0]), DIM, 3), txt(add(at([0, 0]), [0, -8]), "statue", DIM, 12), txt(add(at([4.8, 5.4]), [10, -6]), "10", ACC, 12)], cap: "A few of the circles and the gate, not to scale.", ok: rs.length === 11 }, 420, 340, 10);
  })();

  PROB["2021-hmmt-november-general-9"] = (() => {
    const [C, X, Y] = triABC(4, 2, 3), A = add(X, mul(norm(sub(X, C)), 6)), B = [-3, 0], D = [6, 0], E = add(Y, mul(norm(sub(Y, C)), 7)), O = circumcenterOf(A, B, D);
    return planeFig({ pts: { A, B, C, D, E, X, Y }, polys: [["A B C D E", DIM, ACCS]], segs: [["A", "C", ACC, 1.8], ["B", "D", ACC, 1.8], ["C", "E", ACC, 1.8]], circles: [[O, dist(O, A), FNT, 1.6]], lens: [["A", "X", "6", 1, 9], ["X", "Y", "4", 1, 9], ["Y", "E", "7", 1, 9]], cap: "The three blue diagonals are equal.", ok: eq(dist(O, C), dist(O, A)) && eq(dist(O, E), dist(O, A)) && eq(dist(A, C), 9) && eq(dist(C, E), 9) }, 420, 340);
  })();

  PROB["2021-hmmt-november-theme-3"] = (() => {
    const f = a => 8100 / 2 * (2 * Math.sin(a) - Math.sin(2 * a)); let lo = 0.1, hi = Math.PI / 2; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) < 2592) lo = m; else hi = m; }
    const a = lo / deg, b = 180 - 2 * a, t = [90 + b / 2, 90 + b / 2 + a, 90 + b / 2 + 2 * a, 90 + b / 2 + 2 * a + b, 90 + b / 2 + 3 * a + b, 90 + b / 2 + 4 * a + b], V = t.map(x => onC([0, 0], 90, x)), P = Object.fromEntries("ABCDEF".split("").map((n, i) => [n, V[i]]));
    return planeFig({ pts: P, polys: [["A B C D E F", DIM, ACCS], ["A B C", ACC, ACCS]], circles: [[[0, 0], 90, FNT, 1.6]], more: at => [dot(at([0, 0]), DIM, 3), seg(at([0, 0]), at(onC([0, 0], 90, t[3] + b * 0.5)), FNT, 1.4), txt(add(at(onC([0, 0], 45, t[3] + b * 0.5)), [2, 14]), "90", DIM, 12)], cap: "AB = BC = DE = EF, and CD = FA.", ok: eq(dist(P.A, P.B), dist(P.E, P.F)) && eq(dist(P.C, P.D), dist(P.F, P.A)) }, 420, 330);
  })();

  PROB["2021-hmmt-november-theme-10"] = (() => {
    const A = [0, 0], B = [3, 0], C = [3, 3], D = [0, 3], H = [3.1986183816, 3.1986183816], E = [3, -4.7989156595], v = sub(E, H), G = add(H, [-v[1], v[0]]), F = add(E, sub(G, H)), sw = p => [p[1], p[0]], I = sw(E), J = sw(G), Kk = sw(F);
    return planeFig({ pts: { A, B, C, D, E, F, G, H, I, J, K: Kk }, polys: [["A J G", GLD, GLDS], ["E H G F", ACC, ACCS], ["I H J K", ACC, ACCS], ["A B C D", DIM]], place: { C: [-9, 13], H: [10, -6], D: [10, 13], B: [-9, 13] }, cap: "The gold triangle AJG is equilateral. E and I are on the lines BC and CD.", ok: Math.abs(dist(A, G) - dist(G, J)) < 1e-6 && Math.abs(dist(E, H) - 8) < 1e-6 }, 420, 420, 18);
  })();

  PROB["2022-hmmt-november-general-3"] = (() => {
    const A = [0, 0], B = [0, 8], C = [20, 8], D = [20, 0];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], circles: [[[5, 5], 5, GLD, 1.8, GLDS], [[17, 4], 5, GLD, 1.8, GLDS]], more: at => [dot(at([5, 5]), GLD, 3), dot(at([17, 4]), GLD, 3)], lens: [["A", "B", "8", -1, 11], ["A", "D", "20", 1, 10]], cap: "Both circles have radius 5. One touches AB and AD, the other passes through C and D.", ok: eq(dist([17, 4], C), 5) }, 420, 260, 26);
  })();

  PROB["2022-hmmt-november-theme-4"] = (() => {
    const w = Math.sqrt(192), A = [0, 7], a = [0, 0], B = [w, 15], b = [w, 0], M = [w * 7 / 22, 0];
    return planeFig({ pts: { A, a, B, b, M }, quiet: ["a", "b", "M"], names: { A: "Alice", B: "Bob" }, segs: [["a", "A", DIM, 4], ["b", "B", DIM, 4], ["a", "b", FNT, 2], ["A", "B", ACC, 2], ["B", "M", GLD, 2], ["M", "A", GLD, 2]], place: { A: [0, -10], B: [0, -10] }, cap: "The blue path is 16 meters long, the gold one 26 meters. The heights are not given.", ok: eq(dist(A, B), 16) && eq(dist(A, M) + dist(M, B), 26) }, 420, 330, 28);
  })();

  PROB["2022-hmmt-november-theme-9"] = (() => {
    const B = [0, 0], C = [8, 0], A = [4, 4 * Math.sqrt(3)], D = [3, 0], P = lerp(D, A, 0.42);
    return planeFig({ pts: { A, B, C, D, P }, mark: ["P"], polys: [["A B C", DIM, ACCS]], segs: [["A", "D", DIM, 1.8], ["B", "P", ACC, 1.8], ["C", "P", ACC, 1.8]], lens: [["B", "D", "3", 1, 9], ["D", "C", "5", 1, 9]], cap: "One choice of P on AD.", ok: eq(dist(A, B), 8) }, 420, 330);
  })();

  PROB["2023-hmmt-november-general-6"] = (() => {
    const A = [0, 0], B = [5, 0], C = [5, 5], D = [0, 5], O = [Math.sqrt(5), 2], X = [2 * Math.sqrt(5), 0], Y = [0, 4], T = [Math.sqrt(5), 5];
    return planeFig({ pts: { A, B, C, D, X, Y, T }, polys: [["A B C D", DIM, ACCS]], circles: [[O, 3, GLD, 1.8]], segs: [["X", "Y", DIM, 1.8], ["A", "T", ACC, 2]], more: at => [txt(add(at(lerp(X, Y, 0.3)), [11, -5]), "6", DIM, 12)], lens: [["B", "C", "5", 1, 10]], cap: "The circle touches CD at T.", ok: eq(dist(O, A), 3) && eq(dist(X, Y), 6) }, 420, 340);
  })();

  PROB["2023-hmmt-november-theme-2"] = (() => {
    const s = Math.sqrt(72), O = [0, 0], L = [0, s], R = [s, 0], E = [s, s], k = s + 7, F = [k, 0], Q = [k, s];
    return planeFig({ pts: { F, O, L, K: Q, R, E }, polys: [["F O L K", DIM], ["L O R E", GLD, GLDS], ["R K L", ACC, ACCS]], more: at => [txt(add(at(mid(R, L)), [-9, 8]), "12", ACC, 12), txt(add(at(mid(R, Q)), [12, 8]), "11", ACC, 12)], cap: "One of the ways to place the rectangle and the square.", ok: eq(dist(R, L), 12) && eq(dist(R, Q), 11) }, 420, 270);
  })();

  PROB["2023-hmmt-november-theme-9"] = (() => {
    const p = 2.5356474906, q = 4.788476605, a = 78.2166796985, t = 0.349726776, f = v => turn(v, -120), N = [0, 0], S = f([p, 0]), P = f([2 * p, 0]), O = f([3 * p, 0]), Kk = f(onC(N, q, a)), A = f(onC(N, 2 * q, a)), W = f(onC(N, 3 * q, a)), E = lerp(O, W, t);
    return planeFig({ pts: { N, O, W, S, P, K: Kk, A, E }, polys: [["N O W", DIM], ["S P E A K", ACC, ACCS]], segs: [["E", "S", DIM, 1.6], ["E", "K", DIM, 1.6]], lens: [["E", "P", "5", 1, 9], ["E", "K", "5", 1, 9], ["E", "A", "6", 1, 9], ["E", "S", "6", 1, 9]], cap: "NS = SP = PO, and NK = KA = AW.", ok: Math.abs(dist(E, P) - 5) < 1e-6 && Math.abs(dist(E, Kk) - 5) < 1e-6 && Math.abs(dist(E, A) - 6) < 1e-6 && Math.abs(dist(E, S) - 6) < 1e-6 }, 420, 380);
  })();

  PROB["2024-hmmt-november-general-2"] = (() => {
    const P = Object.fromEntries("RANDOM".split("").map((n, i) => [n, onC([0, 0], 1, 120 - 60 * i)])), I = lerp(P.R, P.A, 0.3660254038), T = lerp(P.D, P.O, 0.6339745962), u = sub(I, P.M), v = sub(T, P.M);
    return planeFig({ pts: { ...P, I, T }, polys: [["R A N D O M", DIM], ["M I T", ACC, ACCS]], right: [["M", "I", "T"]], cap: "MI = MT.", ok: Math.abs(u[0] * v[0] + u[1] * v[1]) < 1e-8 && Math.abs(dist(P.M, I) - dist(P.M, T)) < 1e-8 }, 420, 320);
  })();

  PROB["2024-hmmt-november-general-9"] = (() => {
    const [A, B, C, D, E, F] = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], 1, 180 - 60 * i)), O = [0, 0], M = mid(B, C), N = mid(A, E), c = (p, r, q, s) => { const d = dist(p, q), x = (d * d + r * r - s * s) / (2 * d), u = norm(sub(q, p)), y = Math.sqrt(r * r - x * x); return [add(add(p, mul(u, x)), mul(perp(u), y)), sub(add(p, mul(u, x)), mul(perp(u), y))]; }, Z = c(M, 0.5, N, Math.sqrt(3) / 2), X = dist(Z[0], O) > dist(Z[1], O) ? Z[0] : Z[1];
    return planeFig({ pts: { A, B, C, D, E, F, O, X }, mark: ["X"], polys: [["A B C D E F", DIM, ACCS]], segs: [["B", "X", DIM, 1.7], ["C", "X", DIM, 1.7], ["A", "X", GLD, 1.8], ["E", "X", GLD, 1.8], ["O", "X", ACC, 2]], right: [["X", "B", "C"], ["X", "A", "E"]], cap: "One position of X with both right angles.", ok: eq(dist(X, M), 0.5) && eq(dist(X, N), Math.sqrt(3) / 2) }, 420, 320);
  })();

  PROB["2024-hmmt-november-theme-3"] = (() => {
    const [A, C, T] = [90, 210, 330].map(t => onC([0, 0], 2, t)), I = [0, 0], on = (P, Q, s) => add(mid(P, Q), mul(norm(sub(Q, P)), s)), E = on(C, A, 1), L = on(A, T, 1), Q = on(T, C, 1);
    return planeFig({ pts: { C, A, T, I, E, L, K: Q }, polys: [["C A T", DIM, ACCS], ["E L K", GLD, GLDS]], segs: [["C", "I", DIM, 1.7]], lens: [["C", "I", "2", -1, 9]], cap: "Both triangles are equilateral and have the center I.", ok: eq(dist(I, E), Math.SQRT2) && eq(dist(E, L), dist(L, Q)) }, 420, 340);
  })();

  PROB["2024-hmmt-november-theme-6"] = (() => {
    const n = ["F", "E", "L", "D", "S", "P", "A", "R"], P = Object.fromEntries(n.map((c, i) => [c, onC([0, 0], 1, 112.5 - 45 * i)])), I = [0.4782352368, -0.1980915211], an = (X, Y) => { const u = norm(sub(P[X], I)), v = norm(sub(P[Y], I)); return Math.acos(u[0] * v[0] + u[1] * v[1]) / deg; };
    return planeFig({ pts: { ...P, I }, polys: [[n.join(" "), DIM, ACCS]], segs: ["F", "L", "D", "S", "A"].map(c => ["I", c, ACC, 1.7]), arcs: [["I", "F", "L", 18, ""], ["I", "L", "D", 22, ""], ["I", "D", "S", 18, ""], ["I", "S", "A", 22, ""]], place: { I: [-11, -3] }, cap: "The four marked angles at I are equal.", ok: Math.abs(an("F", "L") - an("L", "D")) < 1e-5 && Math.abs(an("D", "S") - an("S", "A")) < 1e-5 }, 420, 330);
  })();

  PROB["2025-hmmt-november-general-1"] = (() => {
    const A = [0, 1], B = [0, 0], C = [3, 0], D = [3, 1], X = [0.5, 0], Y = [2.5, 1];
    return planeFig({ pts: { A, B, C, D, X, Y }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "X", ACC, 2], ["X", "Y", ACC, 2], ["Y", "C", ACC, 2]], right: [["X", "A", "Y"], ["Y", "X", "C"]], lens: [["A", "B", "1", 1, 10]], cap: "AX : XY : YC = 1 : 2 : 1.", ok: eq(2 * dist(A, X), dist(X, Y)) && eq(dist(A, X), dist(Y, C)) }, 420, 200, 28);
  })();

  PROB["2025-hmmt-november-general-5"] = (() => {
    const A = [-25, 0], B = [0, 0], C = [10, 0], D = [14, 0], E = [5, 5 * Math.sqrt(3)], u = sub(A, E), v = sub(D, E);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["B E C", DIM, ACCS]], segs: [["A", "D", DIM, 1.8], ["A", "E", DIM, 1.8], ["D", "E", DIM, 1.8]], arcs: [["E", "A", "D", 16, ""]], lens: [["B", "C", "10", 1, 10]], cap: "Triangle BEC is equilateral, AD = 39 and the angle AED is 120°.", ok: eq((u[0] * v[0] + u[1] * v[1]) / (dist(A, E) * dist(D, E)), -0.5) && eq(dist(A, D), 39) }, 460, 160, 26);
  })();

  PROB["2025-hmmt-november-theme-6"] = (() => {
    const n = ["S", "A", "T", "U", "R", "N"], P = Object.fromEntries(n.map((c, i) => [c, onC([0, 0], 2, 60 * i + 60)])), O = sub(mul(P.S, 2), P.T), Q = Object.fromEntries(n.map(c => ["q" + c, add(O, rotv(sub(P[c], O), 45 * deg))]));
    return planeFig({ pts: { ...P, O, ...Q }, quiet: Object.keys(Q), polys: [[n.join(" "), DIM, ACCS], [n.map(c => "q" + c).join(" "), GLD, GLDS]], segs: [["T", "O", FNT, 1.5, "5 4"]], cap: "The hexagon before (blue) and after (gold) the turn of 45° around O.", ok: eq(dist(P.S, O), dist(P.S, P.T)) && eq(dist(P.S, P.A), 2) }, 420, 400, 20);
  })();

  // ---- Duke Math Meet and HMMT February 1998 to 2001 -------------------------------------------

  PROB["2007-duke-math-meet-individual-2"] = (() => {
    const O = [0, 0], R = 5 / Math.PI, r = R / Math.sqrt(5), v = [45, 135, 225, 315].map(t => onC(O, r, t));
    return planeFig({ pts: { a: v[0], b: v[1], c: v[2], d: v[3] }, quiet: ["a", "b", "c", "d"], circles: [[O, R, DIM, 2], [O, r, ACC, 2, ACCS]], polys: [["a b c d", GLD, GLDS]], more: at => [dot(at(O), DIM, 3), txt(add(at(onC(O, R, 45)), [10, -4]), "B", DIM, 14), txt(add(at(onC(O, r, 90)), [0, -7]), "A", ACC, 14)], cap: "The square is inscribed in circle A. The circles share a center.", ok: eq(5 * r * r, R * R) && eq(2 * Math.PI * R, 10) }, 420, 320, 20);
  })();

  PROB["2007-duke-math-meet-individual-8"] = (() => {
    const [A, B, C] = triABC(36, 29, 25), D = foot(A, B, C), E = foot(B, A, C);
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], circles: [[mid(A, B), 12.5, ACC, 1.8], [mid(B, C), 18, GLD, 1.8]], segs: [["E", "D", ACC, 2]], more: at => [txt(add(at(onC(mid(A, B), 12.5, 150)), [-11, -4]), "C₁", ACC, 14), txt(add(at(onC(mid(B, C), 18, 290)), [8, 14]), "C₂", GLD, 14)], cap: "AB is a diameter of C₁, and BC is a diameter of C₂.", ok: eq(dist(B, D), 15) && eq(dist(C, D), 21) && eq(dist(E, mid(A, B)), 12.5) && eq(dist(E, mid(B, C)), 18) }, 440, 420, 24);
  })();

  PROB["2012-duke-math-meet-individual-2"] = (() => {
    const s = Math.sqrt(3), P = { a: [-1, 0], b: [-1, 7], c: [1, 0], d: [1, 7], S: [0, 0], x: [1, s], y: [-1, 3 * s], z: [0, 4 * s] };
    return planeFig({ pts: { ...P, h: [1, 0] }, quiet: ["a", "b", "c", "d", "S", "x", "y", "z", "h"], segs: [["a", "b", DIM, 2.6], ["c", "d", DIM, 2.6], ["a", "c", FNT, 1.5, "4 4"], ["S", "x", ACC, 2], ["x", "y", ACC, 2], ["y", "z", ACC, 2]], arcs: [["S", "h", "x", 18, "60°"]], more: at => [dot(at(P.S), ACC, 4), txt(add(at([0, 0]), [0, 20]), "2 m", DIM, 12)], cap: "The start of the path, seen from above. The thick lines are the bumpers.", ok: eq(Math.atan2(s, 1) / deg, 60) }, 420, 420, 28);
  })();

  PROB["2013-duke-math-meet-individual-6"] = (() => {
    const A = [0, 0], B = [1, 0], C = [0.5, Math.sqrt(3) / 2], L = (O, s) => Array.from({ length: 21 }, (_, i) => onC(O, 1, s + 3 * i));
    return planeFig({ pts: { A, B, C }, circles: [[A, 1, DIM, 1.8], [B, 1, DIM, 1.8], [C, 1, DIM, 1.8]], place: { A: [-10, 12], B: [10, 12], C: [0, -9] }, more: at => [poly([...L(A, 0), ...L(B, 120), ...L(C, 240)].map(at), ACC, 1.8, ACCS)], cap: "Each circle has radius 1 and passes through the other two centers.", ok: eq(dist(A, C), 1) && eq(dist(B, C), 1) }, 420, 380, 16);
  })();

  PROB["2017-duke-math-meet-individual-4"] = (() => {
    const p = (1 + Math.sqrt(5)) / 2, V = {}, N = [], F = [], s = [1, -1]; let n = 0; const put = v => { V["v" + n++] = v; };
    s.forEach(a => s.forEach(b => { s.forEach(c => put([a, b, c])); put([0, a / p, b * p]); put([a / p, b * p, 0]); put([a * p, 0, b / p]); N.push([0, a * p, b], [a * p, b, 0], [a, 0, b * p]); }));
    const { Pj, view } = projector([210, 172], 78, [0.95, 0.12], [-0.3, 0.3]), D3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    N.forEach(m => { const top = Math.max(...Object.values(V).map(v => D3(v, m))), f = Object.keys(V).filter(k => D3(V[k], m) > top - 1e-6), u = X(m, Math.abs(m[0]) < 0.5 ? [1, 0, 0] : [0, 1, 0]), w = X(m, u), l = Math.hypot(...m); f.sort((a, b) => Math.atan2(D3(V[a], w) / l, D3(V[a], u)) - Math.atan2(D3(V[b], w) / l, D3(V[b], u))); F.push(f); });
    return wrap(420, 340, [...solidEdges(V, F, view, Pj), cap(420, 340, "A dodecahedron: 12 faces, each a regular pentagon." + MM(n === 20 && F.length === 12 && F.every(f => f.length === 5)))]);
  })();

  PROB["2017-duke-math-meet-individual-6"] = (() => {
    const O = [0, 0], q = 2 / Math.sqrt(3), c = [90, 210, 330].map(t => onC(O, q, t));
    return planeFig({ pts: { a: c[0], b: c[1], c: c[2] }, quiet: ["a", "b", "c"], circles: [[O, 1 + q, DIM, 2], ...c.map(x => [x, 1, ACC, 2, ACCS])], more: at => [...c.map((x, i) => txt(add(at(x), [0, 5]), "C" + "₁₂₃"[i], ACC, 14)), txt(add(at(onC(O, 1 + q, 45)), [11, -3]), "C", DIM, 14)], cap: "Each small circle touches the other two and the large circle C.", ok: eq(dist(c[0], c[1]), 2) }, 420, 330, 14);
  })();

  PROB["2020-duke-math-meet-individual-2"] = (() => {
    const O = [0, 0], a = [90, 210, 330].map(t => onC(O, 2, t)), b = [67, 187, 307].map(t => onC(O, 1, t));
    return planeFig({ pts: { a: a[0], b: a[1], c: a[2], d: b[0], e: b[1], f: b[2] }, quiet: ["a", "b", "c", "d", "e", "f"], polys: [["a b c", DIM, ACCS], ["d e f", GLD, GLDS]], circles: [[O, 1, ACC, 2]], more: at => [txt(add(at(mid(a[0], a[1])), [-12, -4]), "A", DIM, 14), txt(add(at(O), [0, 5]), "B", GLD, 14), txt(add(at(onC(O, 1, 20)), [9, 2]), "O", ACC, 14)], cap: "Both triangles are equilateral.", ok: eq(dist(O, foot(O, a[0], a[1])), 1) }, 420, 330, 18);
  })();

  PROB["2020-duke-math-meet-individual-8"] = (() => {
    const A = [0, 0], C = [12, 0], x = (100 + 144 - 250) / 24, B = [x, Math.sqrt(100 - x * x)], F = [2, 0], G = [8, 0], O = circumcenterOf(A, B, C), D = secondHit(O, B, F), E = secondHit(O, B, G);
    return planeFig({ pts: { A, B, C, D, E, F, G }, polys: [["A B C", DIM, ACCS]], circles: [[O, dist(O, A), FNT, 1.8]], segs: [["B", "D", ACC, 1.8], ["B", "E", ACC, 1.8], ["D", "E", GLD, 2]], lens: [["A", "B", "10", 1, 12], ["A", "F", "2", 1, 7], ["F", "G", "6", 1, 9], ["G", "C", "4", 1, 9]], more: at => [txt(add(at(onC(O, dist(O, A), 40)), [10, -5]), "ω", DIM, 14)], cap: "DE is parallel to AC.", ok: eq(D[1], E[1]) && eq(dist(A, B), 10) }, 420, 400);
  })();

  PROB["2001-hmmt-february-geometry-1"] = (() => {
    const c = onC([0, 0], 3, 25);
    return planeFig({ pts: { a: [-1, -1], b: [1, -1], c: [1, 1], d: [-1, 1] }, quiet: ["a", "b", "c", "d"], circles: [[c, 3, ACC, 2, ACCS]], polys: [["a b c d", GLD, GLDS]], more: at => [dot(at([0, 0]), DIM, 3), dot(at(c), ACC, 3), seg(at(c), at(onC(c, 3, 60)), ACC, 1.6), txt(add(at(onC(c, 1.5, 60)), [-9, 0]), "3", ACC, 13), txt(add(at([0, -1]), [0, 16]), "2", DIM, 13)], cap: "The circle passes through the center of the square.", ok: eq(dist(c, [0, 0]), 3) }, 420, 330, 20);
  })();

  PROB["2001-hmmt-february-geometry-3"] = (() => {
    const A = [0, 0], B = [1, 0], P = { A, B, C: [1, 1], D: [0, 1] }, polys = [["A B C D", DIM, ACCS]], L = "CDEFGHIJKLMNOPQRSTUVWXYZabcdefghijk"; let i = 0, area = 1;
    for (; i < 10; i++) { const [p, q, e, f, g] = [0, 1, 2, 3, 4].map(j => L[3 * i + j]), X = P[p], Y = P[q], h = mul(sub(Y, X), 0.5), E = add(mid(X, Y), [h[1], -h[0]]), w = sub(E, Y), n = [-w[1], w[0]]; P[e] = E; P[f] = add(E, n); P[g] = add(Y, n); polys.push([`${p} ${q} ${e}`, DIM, GLDS, 1.7], [`${q} ${e} ${f} ${g}`, DIM, ACCS, 1.7]); area += Math.pow(0.5, i) * 0.75; }
    return planeFig({ pts: P, polys, quiet: Object.keys(P).filter(k => k > "H"), cap: "The first figures of the chain. It goes on without end.", ok: eq(area, 2.5 - 1.5 * Math.pow(0.5, 10)) && eq(dist(P.D, P.E), Math.SQRT1_2) }, 420, 420, 22);
  })();

  PROB["2001-hmmt-february-geometry-4"] = (() => {
    const O = [0, 0], r = Math.SQRT2, L = (s, e) => Array.from({ length: 31 }, (_, i) => onC(O, r, s + (e - s) * i / 30));
    return planeFig({ pts: { a: [-1, 1], b: [1, 1], c: [1, -1], d: [-1, -1], e: [0.55, 1], f: [0.55, -1] }, quiet: ["a", "b", "c", "d", "e", "f"], circles: [[O, r, DIM, 2]], segs: [["e", "f", FNT, 1.5, "4 4"]], more: at => [poly([...L(-45, 45), ...L(135, 225)].map(at), ACC, 2, ACCS), txt(add(at([0, 1]), [0, -6]), "x", DIM, 14), txt(add(at([0, -1]), [0, 15]), "x", DIM, 14), txt(add(at([0.55, 0]), [9, 4]), "x", DIM, 14)], cap: "The shaded part between the chords has area 2 + π.", ok: true }, 420, 320, 16);
  })();

  PROB["2001-hmmt-february-geometry-6"] = (() => {
    const P = [1, 2], O = [5, 5];
    return planeFig({ pts: { a: [0, 0], b: [10, 0], c: [10, 10], d: [0, 10], P, x: [0, 2], y: [1, 0] }, quiet: ["a", "b", "c", "d", "P", "x", "y"], polys: [["a b c d", DIM]], circles: [[O, 5, ACC, 2, ACCS]], segs: [["P", "x", GLD, 1.8], ["P", "y", GLD, 1.8]], more: at => [dot(at(P), DIM, 3.5), txt(add(at([0.5, 2]), [0, -6]), "1", DIM, 12), txt(add(at([1, 1]), [9, 4]), "2", DIM, 12)], cap: "The point is 1 and 2 units from the two closest sides.", ok: eq(dist(P, O), 5) }, 420, 370);
  })();

  PROB["2001-hmmt-february-geometry-7"] = (() => {
    const h = Math.sqrt(3) / 2, B = [-0.5, 0], C = [0.5, 0], A = [0, h], M = [0, 0], S = [h / 2, h / 2], T = [-h / 2, h / 2], X = lineInt(A, B, M, T), Y = lineInt(A, C, M, S);
    return planeFig({ pts: { A, B, C, S, T, M, X, Y }, quiet: ["S", "T", "M", "X", "Y"], polys: [["A X M Y", "none", ACCS], ["A B C", DIM], ["A S M T", GLD]], lens: [["B", "C", "1", 1, 14]], cap: "The square has opposite corners at A and at the midpoint of BC.", ok: eq(dist(A, S), dist(S, M)) && eq(dist(A, B), 1) }, 420, 350);
  })();

  PROB["2001-hmmt-february-geometry-9"] = (() => {
    const A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], F = [0, 0.25], E = [1, 0.75], G = [0.75, 1], H = [0.25, 0], X = lineInt(A, E, C, H), Y = lineInt(A, G, C, F);
    return planeFig({ pts: { A, B, C, D, E, F, G, H, X, Y }, quiet: ["X", "Y"], names: { G: "E′", H: "F′" }, polys: [["A X C Y", "none", ACCS], ["A B C D", DIM], ["A E C F", ACC], ["A G C H", GLD]], segs: [["A", "C", FNT, 1.4, "4 4"]], cap: "AF is a quarter of AD. The shaded part is in both parallelograms.", ok: eq(dist(X, Y), dist(X, mirror(X, A, C))) }, 420, 390);
  })();

  PROB["2001-hmmt-february-geometry-10"] = (() => {
    const q = Math.SQRT1_2, A = [0, 0], E = [q, q], B = [q, 0], D = [1, 0], C = [-1, -1], F = lineInt(C, D, E, B), arc = Array.from({ length: 61 }, (_, i) => onC(A, 1, 3 * i));
    return planeFig({ pts: { A, B, C, D, E, F, S: [-1, 0], T: [0, 1] }, quiet: ["S", "T"], polys: [["A B E", ACC, ACCS]], segs: [["S", "D", DIM, 2], ["E", "C", DIM, 1.8], ["C", "D", DIM, 1.8], ["B", "F", DIM, 1.8], ["D", "E", GLD, 2]], right: [["B", "A", "E"]], more: at => [pline(arc.map(at), DIM, 2)], place: { A: [-4, -9], B: [10, -6], F: [6, 16] }, cap: "A is the center of the semicircle.", ok: eq(dist(B, F), (2 - Math.SQRT2) / 4) && eq(dist(A, C), Math.SQRT2) && eq(dist(C, F), (2 * Math.sqrt(5) + Math.sqrt(10)) / 4) }, 420, 400);
  })();

  PROB["1999-hmmt-february-advanced-topics-8"] = (() => {
    const O = [0, 0], R = 1 + Math.SQRT2 + Math.sqrt(6), S = onC(O, R - 1, 15), e = [0, 30, 180, 210].map(t => onC(O, R, t));
    return planeFig({ pts: { a: e[0], b: e[1], c: e[2], d: e[3], O }, quiet: ["a", "b", "c", "d", "O"], circles: [[O, R, DIM, 2], [S, 1, ACC, 2, ACCS]], segs: [["a", "c", DIM, 1.8], ["b", "d", DIM, 1.8]], arcs: [["O", "a", "b", 34, "30°"]], more: at => [txt(add(at(S), [0, 5]), "S", ACC, 14), txt(add(at(onC(O, R, 60)), [9, -5]), "C", DIM, 14)], cap: "One way to place S. It touches both diameters and C.", ok: eq(dist(S, foot(S, O, e[0])), 1) && eq(dist(S, foot(S, O, e[1])), 1) }, 420, 370, 18);
  })();

  PROB["1999-hmmt-february-geometry-6"] = (() => {
    const O = [0, 0], c = onC(O, 4, 50), p = onC(O, 3, 160), q = onC(O, 5, 215);
    return planeFig({ pts: { O, p, q }, quiet: ["O", "p", "q"], circles: [[O, 5, DIM, 2, ACCS], [O, 3, DIM, 2, GLDS], [c, 1, ACC, 2, ACCS]], segs: [["O", "p", FNT, 1.6], ["O", "q", FNT, 1.6]], more: at => [dot(at(O), DIM, 3), txt(add(at(mul(p, 0.5)), [3, -7]), "3", DIM, 13), txt(add(at(mul(q, 0.75)), [9, 11]), "5", DIM, 13), txt(add(at(c), [0, 5]), "1", ACC, 13)], cap: "A cut through the center. The inked sphere is blue.", ok: eq(dist(O, c), 4) }, 420, 370, 14);
  })();

  PROB["1999-hmmt-february-geometry-8"] = (() => {
    const O = [0, 0], q = 2 / Math.sqrt(3), [A, B, C] = [90, 210, 330].map(t => onC(O, q, t)), sq = (P, Q) => { const n = mul(norm(mid(P, Q)), 2); return [add(Q, n), add(P, n)]; }, [K, L] = sq(A, B), [M, N] = sq(B, C), [Oo, P] = sq(C, A), a = lineInt(K, L, Oo, P), b = lineInt(K, L, M, N), c = lineInt(M, N, Oo, P);
    return planeFig({ pts: { A, B, C, K, L, M, N, O: Oo, P, X: a, Y: b, Z: c }, names: { X: "A′", Y: "B′", Z: "C′" }, polys: [["X Y Z", DIM], ["A B K L", ACC, ACCS, 1.8], ["B C M N", ACC, ACCS, 1.8], ["C A O P", ACC, ACCS, 1.8], ["A B C", GLD, GLDS]], place: { A: [0, -9], B: [-13, 3], C: [13, 3] }, lens: [["B", "C", "2", 1, 9]], cap: "Triangle A′B′C′ is made by the lines KL, MN and OP.", ok: eq(dist(K, L), 2) && eq(dist(A, B), 2) && eq(dist(a, b), 2 + 2 * (2 / Math.tan(30 * deg)) + 0) }, 440, 400);
  })();

  PROB["1999-hmmt-february-geometry-9"] = (() => {
    const { Pj, view } = projector([215, 270], 17, [0.96, 0.16], [-0.46, 0.34]), s = Math.sqrt(6), V = { a: [0, 0, 0], b: [12, 0, 0], c: [12, 12, 0], d: [0, 12, 0], e: [0, 0, 12], f: [12, 0, 12], g: [12, 12, 12], h: [0, 12, 12] }, T = { P: [2, 2, 2], Q: [6, 6, 6], R: [6 + s, 6 - s, 0], S: [6 - s, 6 + s, 0] }, k = Object.keys(T), d3 = (p, q) => Math.hypot(...p.map((x, i) => x - q[i]));
    return wrap(440, 380, [...solidEdges(V, [["a", "b", "c", "d"], ["e", "f", "g", "h"], ["a", "b", "f", "e"], ["b", "c", "g", "f"], ["c", "d", "h", "g"], ["d", "a", "e", "h"]], view, Pj), seg(Pj(V.a), Pj(V.g), FNT, 1.5, "5 4"), seg(Pj(V.b), Pj(V.d), FNT, 1.5, "5 4"), ...k.flatMap((p, i) => k.slice(i + 1).map(q => seg(Pj(T[p]), Pj(T[q]), ACC, 2))), ...k.map(p => dot(Pj(T[p]), ACC, 3.5)), cap(440, 380, "The tetrahedron is blue. The dashed lines inside are the two diagonals." + MM(k.every((p, i) => k.slice(i + 1).every(q => eq(d3(T[p], T[q]), 4 * Math.sqrt(3))))))]);
  })();

  PROB["1998-hmmt-february-geometry-8"] = (() => {
    const s = Math.sqrt(3), O = [0, 0], A = [0, -1], B = [0, 1], C = [-s / 2, -0.5], D = [-s / 2, -1.5], E = lineInt(O, D, A, [1, -1]), H = [E[0] + 3, -1], arc = Array.from({ length: 41 }, (_, i) => onC(C, 1, 250 + i));
    return planeFig({ pts: { O, A, B, C, D, E, H, p: [-1.3, -1], q: [H[0] + 0.2, -1] }, quiet: ["p", "q"], circles: [[O, 1, DIM, 1.8], [A, 1, FNT, 1.8]], segs: [["A", "B", DIM, 1.8], ["p", "q", DIM, 1.8], ["O", "D", ACC, 1.8], ["B", "H", GLD, 2]], place: { A: [10, 16], E: [-10, -6], O: [11, 2], H: [0, 17] }, more: at => [pline(arc.map(at), FNT, 1.8), txt(add(at([-1.3, -1]), [2, -7]), "l", DIM, 14)], cap: "EH = 3 on the line l, which is tangent at A.", ok: eq(dist(A, C), 1) && eq(dist(C, D), 1) && eq(dist(A, D), 1) && eq(dist(B, H), Math.sqrt(40 / 3 - 2 * s)) }, 460, 380, 20);
  })();

  PROB["1998-hmmt-february-geometry-10"] = (() => {
    const C = [0, 0], H = [16, 0], T = [8, 8 * Math.sqrt(3)], Y = [2, 0], X = lineInt(C, mirror(Y, H, T), H, T), Z = lineInt(Y, add(Y, [X[0] - Y[0], X[1]].map((v, i) => i ? v : -v)), C, T);
    return planeFig({ pts: { C, H, T, X, Y, Z }, quiet: ["X", "Y", "Z"], polys: [["C H T", DIM, ACCS, 2.4]], segs: [["C", "X", ACC, 1.8], ["X", "Y", ACC, 1.8], ["Y", "Z", ACC, 1.8]], lens: [["C", "H", "16", -1, 14]], more: at => [txt(add(at([1, 0]), [2, 15]), "2", ACC, 12)], cap: "The first bounces. The second one is 2 feet from C.", ok: eq(Math.atan2(X[1] - 0, X[0]) + Math.atan2(X[1], X[0] - 2) > 0 ? dist(X, foot(X, H, T)) : 1, 0) }, 420, 390);
  })();

  PROB["2000-hmmt-february-geometry-8"] = (() => {
    const h = Math.sqrt(15), r = h / 5, c = r / Math.sqrt(3), O = [0, 0, r], { Pj, view } = projector([210, 292], 66, [0.95, 0.14], [-0.5, 0.26]), V = { a: [-1, -1, 0], b: [1, -1, 0], c: [1, 1, 0], d: [-1, 1, 0], p: [0, 0, h] }, W = {}; "abcdefgh".split("").forEach((n, i) => { const x = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i % 4]; W[n] = [c * x[0], c * x[1], r + (i > 3 ? c : -c)]; });
    return wrap(420, 340, [...solidEdges(V, [["a", "b", "c", "d"], ["a", "b", "p"], ["b", "c", "p"], ["c", "d", "p"], ["d", "a", "p"]], view, Pj), pline(sphereOutline(Pj, O, r), ACC, 1.8), ...["ab", "bc", "cd", "da", "ef", "fg", "gh", "he", "ae", "bf", "cg", "dh"].map(e => seg(Pj(W[e[0]]), Pj(W[e[1]]), GLD, 1.5)), cap(420, 340, "The sphere touches every face. The cube has its corners on the sphere." + MM(eq((h - r) / Math.sqrt(1 + 15), r) && eq(Math.hypot(c, c, c), r)))]);
  })();

  PROB["2000-hmmt-february-geometry-10"] = (() => {
    const O = [0, 0], s = Math.sqrt(3), P = onC(O, s, 200), X = onC(O, 1, 230), Y = onC(O, s, 260);
    return planeFig({ pts: { P, X, Y, O }, quiet: ["X", "Y"], circles: [[O, s, DIM, 2], [O, 1, DIM, 2, ACCS]], segs: [["P", "O", FNT, 1.5, "4 4"], ["P", "X", ACC, 2], ["X", "Y", ACC, 2]], arcs: [["P", "X", "O", 24, "30°"]], place: { O: [8, -6] }, more: at => [txt(add(at(onC(O, 1, 50)), [10, -5]), "C₁", DIM, 14), txt(add(at(onC(O, s, 50)), [10, -5]), "C₂", DIM, 14)], cap: "A cut through the center. The start of the path is blue.", ok: eq(dist(P, X), 1) && eq(dist(P, X), dist(X, Y)) }, 420, 350, 20);
  })();

  // ---- BMT geometry ----------------------------------------------------------------------------

  PROB["2025-bmt-geometry-4"] = (() => {
    const B = [0, 0], C = [1, 0], A = [0.5, Math.sqrt(3) / 2], k = 2 - Math.sqrt(3), D = add(A, mul(sub(B, A), k)), E = add(A, mul(sub(C, A), k)), X = lineInt(B, E, C, D);
    return planeFig({ pts: { A, B, C, D, E, X }, quiet: ["X"], polys: [["A B C", DIM, ACCS]], segs: [["D", "E", GLD, 2], ["C", "D", ACC, 1.8], ["B", "E", ACC, 1.8]], right: [["X", "B", "C"]], cap: "ABC is equilateral, and DE is parallel to BC.", ok: eq((C[0] - D[0]) * (E[0] - B[0]) + (C[1] - D[1]) * (E[1] - B[1]), 0) }, 420, 390);
  })();

  PROB["2025-bmt-geometry-10"] = (() => {
    const b = 4.2044820763, c = 2.5226892458, a = 2 - Math.SQRT2, x = ((3 + Math.SQRT2) ** 2 - a * a - b * b) / (2 * b), A = [x, Math.sqrt(a * a - x * x)], B = [-b, 0], C = [c, 0], D = [0, 0], o = circumcenterOf(A, B, D), p = circumcenterOf(A, C, D), X = secondHit(o, A, incenterOf(A, B, D)), Y = secondHit(p, A, incenterOf(A, C, D));
    return planeFig({ pts: { A, B, C, D, X, Y }, polys: [["A B C", DIM, ACCS]], circles: [[o, dist(o, A), FNT, 1.6], [p, dist(p, A), FNT, 1.6]], segs: [["A", "D", DIM, 1.8], ["A", "X", ACC, 1.8], ["A", "Y", ACC, 1.8], ["X", "Y", GLD, 2]], place: { D: [0, 17] }, cap: "AX bisects angle BAD, and AY bisects angle CAD. XY is parallel to BC.", ok: Math.abs(X[1] - Y[1]) < 1e-5 && Math.abs(dist(A, C) - 1 - Math.SQRT2) < 1e-5 }, 460, 390, 24);
  })();

  PROB["2024-bmt-geometry-4"] = (() => {
    const A = [0, 0], O = [1, 0], B = [2, 0], P = [6, Math.sqrt(12)];
    return planeFig({ pts: { A, O, B, P }, circles: [[[4, 0], 4, DIM, 2], [O, 1, GLD, 2, GLDS]], segs: [["A", "B", DIM, 1.6], ["A", "P", ACC, 1.8], ["B", "P", ACC, 1.8], ["O", "P", FNT, 1.6, "4 4"]], place: { O: [0, 17], B: [12, 8] }, more: at => [txt(add(at(onC([4, 0], 4, 135)), [-12, -3]), "ω₁", DIM, 14), txt(add(at(onC(O, 1, 285)), [6, 14]), "ω₂", GLD, 14)], cap: "The circles touch at A, and AB is a diameter of ω₂.", ok: eq(dist(A, P) / dist(B, P), 2 * Math.sqrt(3 / 7)) && eq(dist(P, [4, 0]), 4) }, 420, 370, 20);
  })();

  PROB["2024-bmt-geometry-5"] = (() => {
    const x = Math.sqrt(2.75), B = [-3, 0], E = [x, 2.5], R = [3, 0], K = [x, -2.5], a = dist(B, E), b = dist(E, R), r = a * b / (a + b), c = [-3 + 6 * r / b, 0];
    return planeFig({ pts: { B, E, R, K }, polys: [["B E R K", DIM]], circles: [[[0, 0], 3, FNT, 1.9], [c, r, ACC, 1.9, ACCS]], segs: [["B", "R", FNT, 1.4, "4 4"], ["E", "K", FNT, 1.4, "4 4"]], more: at => [txt(add(at(onC([0, 0], 3, 130)), [-9, -5]), "U", DIM, 14), txt(add(at(c), [-10, -8]), "C", ACC, 14)], cap: "The kite has diagonals 5 and 6.", ok: eq(dist(c, foot(c, B, E)), r) && eq(dist(c, foot(c, E, R)), r) && eq(dist(E, [0, 0]), 3) }, 420, 360, 22);
  })();

  PROB["2023-bmt-geometry-6"] = (() => {
    const A = [-2, 0], C = [2, 0], B = [Math.sqrt(7), 3], O = [0, 2], M = [0, 0], X = mul(B, -0.25);
    return planeFig({ pts: { A, B, C, O, M, X }, polys: [["A B C", DIM, ACCS]], circles: [[O, 2 * Math.SQRT2, FNT, 1.8]], segs: [["B", "X", ACC, 2], ["O", "B", GLD, 1.8], ["O", "X", GLD, 1.8]], place: { M: [9, 15], O: [-3, -9] }, cap: "M is the midpoint of AC. O is the center of the circle.", ok: eq(dist(B, M), 4 * dist(M, X)) && eq(dist(O, X), 2 * Math.SQRT2) && eq(dist(O, B), 2 * Math.SQRT2) }, 420, 380);
  })();

  PROB["2023-bmt-geometry-8"] = (() => {
    const [X, Y, Z] = [90, 210, 330].map(t => onC([0, 0], 2, t)), o = [0.09, 0.05], r = 1.2, cut = (P, Q) => { const f = foot(o, P, Q), h = Math.sqrt(r * r - dist(o, f) ** 2), u = mul(norm(sub(Q, P)), h); return [sub(f, u), add(f, u)]; }, [A, B] = cut(X, Y), [C, D] = cut(Y, Z), [E, F] = cut(Z, X);
    return planeFig({ pts: { X, Y, Z, A, B, C, D, E, F }, polys: [["X Y Z", DIM], ["A C E", ACC, ACCS], ["B D F", GLD, GLDS]], circles: [[o, r, FNT, 1.8]], cap: "XYZ is equilateral. The six points are on one circle.", ok: eq(dist(o, F), r) && eq(dist(X, Y), dist(Y, Z)) }, 420, 390);
  })();

  PROB["2023-bmt-geometry-9"] = (() => {
    const s = 3 * Math.sqrt(5), A = [0, 9], B = [-s, 0], C = [s, 0], M = [0, 0], T = [0, -5], E = foot(C, A, B), t = (a, b, c) => { const u = sub(a, b), v = sub(c, b); return Math.acos((u[0] * v[0] + u[1] * v[1]) / dist(a, b) / dist(c, b)); };
    return planeFig({ pts: { A, B, C, M, T, E }, polys: [["A B C", DIM, ACCS]], segs: [["C", "E", ACC, 1.8], ["A", "T", ACC, 1.8], ["B", "T", GLD, 1.8], ["C", "T", GLD, 1.8]], right: [["E", "B", "C"]], place: { M: [10, 15] }, cap: "M is the midpoint of BC.", ok: eq(dist(A, E) / dist(A, C), 2 / 7) && eq(t(B, T, M), t(A, B, C)) && eq(t(T, C, A), t(B, M, T)) }, 420, 400);
  })();

  PROB["2023-bmt-geometry-10"] = (() => {
    const O = [0, 0], a = Math.asin(12 / 13) / deg, b = Math.asin(0.6) / deg, B = onC(O, 1, 270 - a), C = onC(O, 1, 270 + a), A = onC(O, 1, 270 + a + 2 * b), w = circumcenterOf(B, O, C), F = secondHit(w, O, A), E = foot(F, A, B), G = foot(F, A, C);
    return planeFig({ pts: { A, B, C, O, F, E, G }, polys: [["A B C", DIM, ACCS]], circles: [[O, 1, FNT, 1.6], [w, dist(w, O), GLD, 1.8]], segs: [["A", "F", ACC, 1.8], ["A", "E", DIM, 1.5], ["A", "G", DIM, 1.5], ["E", "F", ACC, 1.8], ["G", "F", ACC, 1.8], ["E", "G", GLD, 1.6]], right: [["E", "A", "F"], ["G", "A", "F"]], more: at => [txt(add(at(onC(w, dist(w, O), 340)), [11, 4]), "ω", GLD, 14)], cap: "O is the circumcenter of ABC, and ω goes through B, O and C.", ok: eq(dist(A, B), 126 / 65) && eq(dist(B, C), 24 / 13) && eq(dist(w, F), dist(w, O)) }, 440, 420);
  })();

  PROB["2022-bmt-geometry-6"] = (() => {
    const [B, M, T] = triABC(8, 6, 4), k = 1.8, A = add(B, mul(sub(M, B), k)), Y = add(B, mul(sub(T, B), k)), I = incenterOf(B, A, Y);
    return planeFig({ pts: { B, M, T, A, Y, I }, quiet: ["I"], polys: [["B A Y", DIM, ACCS]], circles: [[I, dist(I, foot(I, A, Y)), ACC, 1.8]], segs: [["M", "T", GLD, 2]], lens: [["B", "M", "4", 1, 10], ["B", "T", "6", -1, 10], ["M", "T", "8", -1, 10]], more: at => [dot(at(I), ACC, 3)], cap: "AY is parallel to MT. The center of the circle is on MT.", ok: eq(dist(I, foot(I, M, T)), 0) && eq(dist(A, Y), 14.4) }, 420, 320);
  })();

  PROB["2022-bmt-geometry-10"] = (() => {
    const X = [-4, 0], B = [0, 0], C = [8, 0], O = [4, 4 * Math.sqrt(3)], d = dist(X, O), t = Math.atan2(X[1] - O[1], X[0] - O[0]) / deg, u = Math.acos(8 / d) / deg, A = [onC(O, 8, t - u), onC(O, 8, t + u)].sort((p, q) => q[1] - p[1])[0], E = foot(B, A, C), F = foot(C, A, B), Y = lineInt(E, F, A, add(A, [1, 0]));
    return planeFig({ pts: { A, B, C, E, F, X, Y }, polys: [["A B C", DIM, ACCS]], circles: [[O, 8, FNT, 1.6]], segs: [["X", "C", DIM, 1.7], ["A", "X", GLD, 1.8], ["B", "E", FNT, 1.5], ["C", "F", FNT, 1.5], ["A", "F", DIM, 1.5], ["A", "Y", GLD, 1.8], ["E", "Y", ACC, 1.8], ["F", "Y", ACC, 1.8], ["X", "Y", ACC, 2]], right: [["E", "B", "C"], ["F", "C", "B"]], cap: "XA is tangent to the circle, and AY is parallel to BC.", ok: eq(dist(E, F), 4 * Math.sqrt(3)) && eq(dist(A, O), 8) && [2 * Math.sqrt(21), 2 * Math.sqrt(21) / 7].some(v => eq(v, dist(X, Y))) }, 440, 420);
  })();

  PROB["2021-bmt-geometry-8"] = (() => {
    const [A, B, C] = triABC(14, 13, 15), O = circumcenterOf(A, B, C), D = foot(A, B, C), p = circumcenterOf(A, O, B), q = circumcenterOf(A, O, C), X = secondHit(p, A, D), Y = secondHit(q, A, D), lo = Math.min(X[1], Y[1], -1) - 1;
    return planeFig({ pts: { A, B, C, O, X, Y, z: [D[0], lo] }, quiet: ["z"], polys: [["A B C", DIM, ACCS]], circles: [[p, dist(p, A), GLD, 1.7], [q, dist(q, A), ACC, 1.7]], segs: [["A", "z", DIM, 1.8]], lens: [["A", "B", "15", -1, 10], ["B", "C", "14", 1, 14], ["A", "C", "13", 1, 12]], cap: "O is the circumcenter of ABC. The vertical line is l.", ok: eq(dist(X, Y), 112 / 15) }, 420, 420, 18);
  })();

  PROB["2021-bmt-geometry-9"] = (() => {
    const C = [0, 0], P = [2, 0], D = onC(C, 3, 30), rot = (p, o, t) => add(o, rotv(sub(p, o), t * deg)), A = rot(D, P, -60), B = [60, -60].map(t => rot(C, A, t)).sort((p, q) => Math.abs(dist(p, P) - 3) - Math.abs(dist(q, P) - 3))[0], M = mid(B, C), N = mid(A, B), tr = p => rotv(p, 150 * deg), V = Object.fromEntries(Object.entries({ A, B, C, D, P, M, N }).map(([k, v]) => [k, tr(v)]));
    return planeFig({ pts: V, quiet: ["M", "N"], place: { P: [-8, -8] }, polys: [["A B C D", DIM, ACCS], ["P M N", GLD, GLDS]], segs: [["A", "C", DIM, 1.6], ["A", "P", ACC, 1.8], ["P", "D", ACC, 1.8], ["C", "P", DIM, 1.8]], arcs: [["C", "P", "D", 24, "30°"]], lens: [["C", "P", "2", 1, 10], ["C", "D", "3", -1, 10]], more: at => [dot(at(V.M), GLD, 3), dot(at(V.N), GLD, 3)], cap: "Triangles ABC and APD are equilateral. The gold dots are midpoints.", ok: eq(dist(B, P), 3) && eq(Math.abs((M[0] - P[0]) * (N[1] - P[1]) - (M[1] - P[1]) * (N[0] - P[0])) / 2, (5 * Math.sqrt(3) + 12) / 16) }, 420, 380);
  })();

  PROB["2021-bmt-geometry-10"] = (() => {
    const a = Math.sqrt(133), q = Math.sqrt(21), y = (a + q) / 2, z = (a - q) / 2, [A, B, C] = triABC(a, a + z, a + y), I = incenterOf(A, B, C), r = Math.sqrt(14), E = foot(I, C, A), F = foot(I, A, B), P = sub(mul(I, 2), E), Q = sub(mul(I, 2), F);
    return planeFig({ pts: { A, B, C, E, F, P, Q }, polys: [["A B C", DIM, ACCS]], circles: [[I, r, GLD, 1.8, GLDS]], segs: [["E", "P", ACC, 1.8], ["F", "Q", ACC, 1.8], ["E", "F", DIM, 1.6]], more: at => [txt(add(at(onC(I, r, 60)), [2, 16]), "ω", GLD, 14)], cap: "EP and FQ are diameters of the incircle ω.", ok: eq(dist(I, foot(I, B, C)), r) && eq(dist(C, A) + dist(A, B), 3 * a) }, 420, 420);
  })();

  PROB["2020-bmt-geometry-2"] = (() => {
    const A = [-1, 0], B = [1, 0], a = 0.62, b = 1 - a, p = [a - 1, 0], q = [1 - b, 0];
    return planeFig({ pts: { A, B }, circles: [[[0, 0], 1, DIM, 2], [p, a, ACC, 2, ACCS], [q, b, GLD, 2, GLDS]], segs: [["A", "B", DIM, 1.5]], more: at => [dot(at(p), ACC, 3), dot(at(q), GLD, 3), txt(add(at(p), [0, -8]), "O₁", ACC, 14), txt(add(at(q), [0, -8]), "O₂", GLD, 14), txt(add(at(onC([0, 0], 1, 50)), [10, -5]), "O", DIM, 14)], cap: "One way to choose the two inner circles.", ok: eq(dist(p, q), a + b) }, 420, 330, 24);
  })();

  PROB["2020-bmt-geometry-10"] = (() => {
    const R = [-5, 0], S = [5, 0], A = [0, 12], P = [10, 36], el = p => p[0] ** 2 / 169 + p[1] ** 2 / 144; let lo = 0, hi = 1; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (el(add(S, mul(sub(P, S), m))) < 1) lo = m; else hi = m; }
    const B = add(S, mul(sub(P, S), lo)), Q = lineInt(R, B, A, S), arc = Array.from({ length: 121 }, (_, i) => [13 * Math.cos(3 * i * deg), 12 * Math.sin(3 * i * deg)]);
    return planeFig({ pts: { R, S, A, B, P, Q, a: [-13, -12], b: [13, 12] }, quiet: ["a", "b"], polys: [["R P S Q", ACC, ACCS]], segs: [["R", "B", ACC, 1.8], ["A", "S", ACC, 1.8]], lens: [["A", "P", "26", 1, 13]], more: at => [pline(arc.map(at), DIM, 2)], place: { R: [-10, 13], S: [6, 16], Q: [14, 6] }, cap: "R and S are the foci. The axes are 26 and 24 long.", ok: eq(dist(A, P), 26) && eq(dist(R, A), 13) && eq(dist(R, B) + dist(B, S), 26) }, 420, 480, 20);
  })();

  PROB["2019-bmt-geometry-6"] = (() => {
    const B = [0, 0], A = [0, 3], E = [4, 0], D = [8, -3], C = [4, -3], P = lineInt(A, incenterOf(A, B, E), B, E), M = lineInt(A, P, C, D);
    return planeFig({ pts: { A, B, C, D, E, M, P }, polys: [["A B E", DIM, ACCS], ["B C D E", GLD, GLDS]], segs: [["A", "D", DIM, 2], ["M", "C", GLD, 1.6, "4 4"], ["A", "M", ACC, 2]], place: { B: [-11, 4], E: [9, -6], P: [9, -6] }, cap: "E is the midpoint of AD. AM bisects angle BAE.", ok: eq(dist(P, M) / 12, Math.sqrt(5) / 8) && eq(dist(A, E), dist(E, D)) }, 440, 320);
  })();

  PROB["2019-bmt-geometry-9"] = (() => {
    const { Pj, view } = projector([190, 275], 165, [0.96, 0.22], [-0.52, 0.32]), h = 1.3, e = 0.6025035164, f = 0.3845743203, V = { A: [1, 0, 0], B: [0, 0, 0], C: [0, 1, 0], D: [0, 0, h], E: [1 - e, 0, e * h], F: [0, 0, f * h], G: [0, 1 - e, e * h] }, d3 = (p, q) => Math.hypot(...V[p].map((x, i) => x - V[q][i])), off = { A: [-4, 17], B: [-4, 16], C: [-12, 5], D: [0, -9], E: [12, 0], F: [12, 8], G: [-12, 0] };
    return wrap(440, 360, [...solidEdges(V, [["A", "B", "C"], ["A", "B", "D"], ["B", "C", "D"], ["C", "A", "D"]], view, Pj), poly(["E", "F", "G"].map(n => Pj(V[n])), ACC, 2, ACCS), ...Object.keys(V).flatMap(n => [dot(Pj(V[n]), DIM, 3), txt(add(Pj(V[n]), off[n]), n, DIM, 13)]), cap(440, 360, "One example. All three angles at B are right angles, and AB = BC." + MM(Math.abs(d3("A", "E") + d3("F", "B") - d3("E", "F") - 1) < 1e-6 && Math.abs(d3("A", "C") + d3("G", "E") - d3("A", "E") - d3("C", "G")) < 1e-6))]);
  })();

  PROB["2018-bmt-geometry-2"] = (() => {
    const A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], o = [0.5, 0.5], r = Math.SQRT1_2, L = (c, q, s, e) => Array.from({ length: 41 }, (_, i) => onC(c, q, s + (e - s) * i / 40));
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM]], circles: [[o, r, DIM, 1.8], [A, 1, GLD, 1.8]], more: at => [poly([...L(o, r, -45, 135), ...L(A, 1, 90, 0)].map(at), ACC, 2, ACCS), txt(add(at(onC(o, r, 10)), [12, 3]), "m", DIM, 14), txt(add(at(onC(A, 1, 200)), [-11, 4]), "n", GLD, 14)], place: { A: [10, -7] }, cap: "The shaded part is S.", ok: eq(dist(o, B), r) && eq(dist(A, D), 1) }, 420, 380, 22);
  })();

  PROB["2018-bmt-geometry-5"] = (() => planeFig({ pts: { a: [0, 0], b: [1, 0], c: [1, 1], d: [0, 1], P: [0.38, 0.33] }, quiet: ["a", "b", "c", "d", "P"], polys: [["a b c d", DIM, ACCS]], segs: ["a", "b", "c", "d"].map(n => ["P", n, ACC, 1.8]), more: at => [dot(at([0.38, 0.33]), GLD, 4)], cap: "One random point and the four triangles it makes.", ok: true }, 420, 330))();

  PROB["2018-bmt-geometry-10"] = (() => {
    const { Pj } = projector([210, 175], 120, [1, 0.1], [-0.2, 0.32]), z = 0.4, q = Math.sqrt(1 - z * z), ring3 = Array.from({ length: 73 }, (_, i) => Pj([q * Math.cos(5 * i * deg), q * Math.sin(5 * i * deg), z])), s = 1.2;
    return wrap(420, 340, [poly([[-s, -s, z], [s, -s, z], [s, s, z], [-s, s, z]].map(Pj), FNT, 1.6), pline(sphereOutline(Pj, [0, 0, 0], 1), DIM, 2), poly(ring3, ACC, 2, ACCS), cap(420, 340, "The plane cuts the sphere in the blue disk. Not drawn to scale." + MM(eq(q * q + z * z, 1)))]);
  })();

  PROB["2013-bmt-geometry-3"] = (() => {
    const { Pj, view } = projector([205, 270], 250, [0.95, 0.16], [-0.42, 0.34]), s = Math.sqrt(3), h = Math.sqrt(2 / 3), V = { A: [0, 0, h], B: [-0.5, -s / 6, 0], C: [0.5, -s / 6, 0], D: [0, s / 3, 0] }, O = [0, 0, h / 4], d3 = (p, q) => Math.hypot(...p.map((x, i) => x - q[i])), off = { A: [0, -9], B: [-11, 5], C: [5, 16], D: [-6, 16] };
    return wrap(420, 350, [...solidEdges(V, [["A", "B", "C"], ["A", "C", "D"], ["A", "D", "B"], ["B", "C", "D"]], view, Pj), seg(Pj(O), Pj(V.A), ACC, 2), seg(Pj(O), Pj(V.B), ACC, 2), dot(Pj(O), ACC, 3.5), txt(add(Pj(O), [11, 5]), "O", ACC, 13), ...Object.keys(V).map(n => txt(add(Pj(V[n]), off[n]), n, DIM, 13)), cap(420, 350, "O is the center of the regular tetrahedron." + MM(["B", "C", "D"].every(n => eq(d3(O, V[n]), d3(O, V.A)) && eq(d3(V.A, V[n]), 1))))]);
  })();

  PROB["2013-bmt-geometry-5"] = (() => planeFig({ pts: { A: [0, 0], B: [1, 0], P: [0.4, 0.17], x: [0, -0.12], y: [1, 0.36] }, quiet: ["x", "y"], segs: [["A", "B", DIM, 2], ["A", "P", ACC, 2], ["B", "P", ACC, 2]], lens: [["A", "B", "1", -1, 13]], cap: "One point P of the region. Its angle APB is more than 120°.", ok: Math.atan2(0.17, 0.4) + Math.atan2(0.17, 0.6) < Math.PI / 3 }, 420, 250, 30))();

  PROB["2013-bmt-geometry-6"] = (() => {
    const B = [0, 0], C = [11, 0], A = [8 / 7, 4 * Math.sqrt(45) / 7], D = [11 - 16 / 3, 8 * Math.sqrt(5) / 3], X = lineInt(A, D, B, C), O = circumcenterOf(A, B, C);
    return planeFig({ pts: { A, B, C, D, X }, polys: [["X A B", GLD, GLDS], ["A B C D", DIM, ACCS]], circles: [[O, dist(O, A), FNT, 1.6]], lens: [["A", "B", "4", -1, 9], ["B", "C", "11", -1, 10], ["C", "D", "8", -1, 11], ["D", "A", "5", -1, 10]], cap: "The lines BC and DA meet at X.", ok: eq(dist(A, B), 4) && eq(dist(A, D), 5) && eq(dist(O, D), dist(O, A)) && eq(-X[0] * A[1] / 2, 6 * Math.sqrt(5)) }, 440, 330);
  })();

  PROB["2013-bmt-geometry-7"] = (() => {
    const A = [0, 0], B = [4, 0], C = [0, 3], P = [2.7, 0], Q = [0, 6 / 2.7], M = mid(P, Q), U = [M[0], 0], V = [0, M[1]];
    return planeFig({ pts: { A, B, C, P, Q, M, U, V }, quiet: ["M", "U", "V"], polys: [["A B C", DIM, ACCS], ["A P Q", ACC, ACCS]], segs: [["M", "U", GLD, 1.8], ["M", "V", GLD, 1.8]], right: [["U", "M", "A"], ["V", "M", "A"]], lens: [["M", "U", "x", 1, 9], ["V", "M", "y", 1, 9], ["B", "C", "5", -1, 13]], more: at => [dot(at(M), GLD, 3.5)], cap: "The gold dot is the midpoint of PQ. AB = 4 and CA = 3.", ok: eq(P[0] * Q[1] / 2, 3) }, 420, 340);
  })();

  PROB["2013-bmt-geometry-8"] = (() => {
    const p = 1 + Math.SQRT1_2, B = [0, 0], A = [0, 1], C = [1, 0], P = [p, p], R = [0, p], T = [2 * p, p], D = [2 * p, 0], G = [2 * p, 1 - 2 * p], E = incenterOf(A, B, C), F = incenterOf(C, D, G);
    return planeFig({ pts: { A, B, C, D, E, F, G, P, R, T }, polys: [["A B C", DIM, ACCS], ["C D G", DIM, ACCS], ["E F P", GLD, GLDS]], circles: [[P, p, ACC, 1.8]], segs: [["B", "R", DIM, 1.6], ["R", "T", DIM, 1.6], ["T", "G", DIM, 1.6]], right: [["B", "A", "C"], ["D", "C", "G"], ["T", "R", "D"]], lens: [["A", "B", "1", 1, 9]], place: { E: [1, -8], A: [-10, 5], P: [0, -9] }, cap: "P is the center of the excircle. E and F are incenters.", ok: eq(dist(P, foot(P, A, C)), p) && eq(Math.abs((F[0] - E[0]) * (P[1] - E[1]) - (F[1] - E[1]) * (P[0] - E[0])) / 2, 1 + Math.SQRT2) }, 420, 420, 20);
  })();

  // ==== end: HMMT, AHSME, BMT and Duke ====

  // ==== begin: CMIMC to UMD ====
  // ---- CMIMC 2016 ------------------------------------------------------------------------------

  // Turn a set of points so that BC lies level with A above it.
  const level = (P, b = "B", c = "C", a = "A") => { const u = norm(sub(P[c], P[b])), f = p => { const v = sub(p, P[b]); return [v[0] * u[0] + v[1] * u[1], u[0] * v[1] - u[1] * v[0]]; }, s = f(P[a])[1] < 0 ? -1 : 1; return Object.fromEntries(Object.entries(P).map(([k, p]) => [k, [f(p)[0], s * f(p)[1]]])); };

  PROB["2016-cmimc-geometry-1"] = (() => {
    const B = [0, 0], C = [80, 0], A = [40, 40 * Math.sqrt(3)], P = [50, 0];
    return planeFig({ pts: { A, B, C, P }, polys: [["A B C", DIM, ACCS]], segs: [["A", "P", ACC, 2]], lens: [["B", "P", "50", -1, 12], ["P", "C", "30", -1, 12]], cap: "ABC is equilateral.", ok: eq(dist(A, P), 70) }, 420, 370);
  })();

  PROB["2016-cmimc-geometry-2"] = (() => {
    const s = Math.sqrt(176), a = (15 - s) / 2, b = (15 + s) / 2, A = [-b, 0], B = [b, 0], C = [a, 7], D = [-a, 7];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], circles: [[mid(A, D), 7.5, ACC, 1.8], [mid(B, C), 7.5, ACC, 1.8]], place: { D: [-9, -7], C: [9, -7] }, more: at => [txt(add(at(mid(A, D)), [-10, -6]), "15", DIM, 13), txt(add(at(mid(B, C)), [10, -6]), "15", DIM, 13)], cap: "AD and BC are diameters. The bases are 7 apart.", ok: eq(dist(A, D), 15) && eq(dist(mid(A, D), mid(B, C)), 15) }, 440, 270);
  })();

  PROB["2016-cmimc-geometry-8"] = (() => {
    const B = [0, 0], C = [1, 0], A = onC(B, 1, 100), D = onC(B, dist(A, C), 20);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", GLD, 1.8], ["B", "D", GLD, 1.8]], arcs: [["B", "D", "A", 20, "80°"], ["B", "C", "D", 34, "20°"]], cap: "AB = BC and AC = BD.", ok: eq(dist(B, D), dist(A, C)) }, 420, 320);
  })();

  PROB["2016-cmimc-geometry-9"] = (() => {
    const B = [0, 0], C = [70, 0], A = [25, 60], P = [230 / 7, -20 / 7], r = 220 / 7, X = [14, -28], M = [35, 0], arc = Array.from({ length: 61 }, (_, i) => onC(M, 35, 180 + 3 * i));
    return planeFig({ pts: { A, B, C, X, e: [35, -35] }, quiet: ["e"], polys: [["A B C", DIM, ACCS]], circles: [[P, r, ACC, 1.8]], segs: [["A", "X", GLD, 2]], lens: [["A", "B", "65", -1, 12], ["A", "C", "75", 1, 13], ["B", "C", "70", 1, 9]], more: at => [pline(arc.map(at), DIM, 2), txt(add(at(onC(M, 35, 320)), [12, 6]), "Γ", DIM, 14), txt(add(at(onC(P, r, 50)), [12, -4]), "ω", ACC, 14)], cap: "ω touches AB, AC and, from inside, the semicircle at X.", ok: eq(dist(P, foot(P, A, B)), r) && eq(dist(P, foot(P, A, C)), r) && eq(dist(P, X), r) && eq(dist(M, X), 35) }, 420, 440);
  })();

  PROB["2016-cmimc-geometry-10"] = (() => {
    const [A, B, C] = triABC(16, 17, 15), I = incenterOf(A, B, C), E = foot(I, A, C), F = foot(I, A, B), O = circumcenterOf(A, B, C), N = [8, O[1] + dist(O, A)], X = [7, A[1]], k = 17;
    return planeFig({ pts: { A, B, C, E, F, X, N }, polys: [["A B C", DIM, ACCS], ["X E F", GLD, GLDS]], circles: [[O, dist(O, A), FNT, 1.6], [I, dist(I, E), ACC, 1.7]], place: { A: [-9, -8], X: [2, 17], N: [6, -9] }, more: at => [seg(at(add(N, mul(sub(X, N), 5))), at(N), ACC, 1.6), txt(add(at(onC(O, dist(O, A), 20)), [13, 0]), "Ω", DIM, 14), txt(add(at(onC(I, dist(I, E), 270)), [0, -8]), "ω", ACC, 14)], cap: "Triangle XEF is similar to ABC. The line NX meets the line BC far to the left, at P.", ok: eq(dist(X, E) / dist(X, F), 15 / 17) && eq(dist(X, E) / dist(E, F), 15 / 16) && eq(dist(E, F) / dist(X, F), 16 / 17) }, 440, 420);
  })();

  // ---- CMIMC 2017 ------------------------------------------------------------------------------

  PROB["2017-cmimc-geometry-2"] = (() => {
    const [A, B, C] = triABC(17, 11, 10), D = [100 / 17, 0], E = [17 - 121 / 17, 0], g = (P, Q, R) => { const u = sub(P, Q), v = sub(R, Q); return Math.acos((u[0] * v[0] + u[1] * v[1]) / dist(P, Q) / dist(R, Q)); };
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 1.8], ["A", "E", GLD, 1.8]], lens: [["A", "B", "10", -1, 12], ["A", "C", "11", 1, 12], ["D", "E", "4", -1, 9]], more: (at, k, G) => [angleArc(G.A, G.B, G.D, 26, ACC), angleArc(G.C, G.A, G.B, 34, ACC), angleArc(G.A, G.E, G.C, 32, GLD), angleArc(G.B, G.C, G.A, 28, GLD)], cap: "Angles with arcs of the same color are equal.", ok: eq(g(B, A, D), g(B, C, A)) && eq(g(C, A, E), g(C, B, A)) && eq(dist(D, E), 4) }, 440, 220);
  })();

  PROB["2017-cmimc-geometry-3"] = (() => {
    const [A, B, C] = triABC(120, 108, 72), D = [48, 0], E = [A[0], 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 1.8], ["A", "E", GLD, 1.8]], right: [["E", "A", "C"]], cap: "AD bisects the angle at A, and AE is an altitude.", ok: eq((120 - A[0]) - A[0], 54) && eq(dist(A, B) / dist(A, C), 48 / 72) }, 440, 280);
  })();

  PROB["2017-cmimc-geometry-9"] = (() => {
    const q = Math.sqrt(29), d = Math.acos(3 / 2 / q), e = Math.acos(7 / 2 / q), A0 = onC([0, 0], q, 90), D0 = onC([0, 0], q, 90 + 2 * e / deg), E0 = onC([0, 0], q, 90 - 2 * d / deg), H = add(add(A0, D0), E0);
    const P = level({ A: A0, D: D0, E: E0, O: H, B: mirror(A0, D0, H), C: mirror(A0, E0, H) }), F = foot(P.A, P.B, P.C), Q = secondHit(P.O, P.A, F), w = circumcenterOf(P.B, P.O, P.C), R = dist(P.O, P.A);
    return planeFig({ pts: { ...P, Q }, polys: [["A B C", DIM, ACCS]], circles: [[P.O, R, FNT, 1.7], [w, dist(w, P.O), GLD, 1.7]], segs: [["A", "E", DIM, 1.6], ["D", "E", ACC, 1.8], ["A", "Q", ACC, 2], ["O", "D", GLD, 1.8], ["O", "E", GLD, 1.8]], lens: [["O", "D", "3", 1, 9], ["O", "E", "7", 1, 9]], cap: "The lines AQ, BC and DE meet in one point.", ok: eq(dist(F, foot(F, P.D, P.E)), 0) && eq(dist(P.O, P.D), 3) && eq(dist(P.O, P.E), 7) && eq(dist(P.O, P.B), R) && eq(dist(w, P.D), dist(w, P.O)) && eq(dist(P.A, Q), 2 * q) }, 440, 440, 24);
  })();

  PROB["2017-cmimc-geometry-10"] = (() => {
    const A = [0, 12], B = [-5, 0], C = [9, 0], d = 4 * Math.sqrt(3), D = [d, 0], g1 = [(d - 5) / 3, 4], h1 = [0, 5 * d / 12], g2 = [(d + 9) / 3, 4], h2 = [0, -9 * d / 12], o2 = [(d + 9) / 2, (12 - h2[1]) / 2], u = sub(g1, h1), v = sub(g2, h2);
    return planeFig({ pts: { A, B, C, D, a: add(h1, mul(u, -4)), b: add(h1, mul(u, 7)), c: add(h2, mul(v, 0.3)), e: add(h2, mul(v, 1.7)) }, quiet: ["a", "b", "c", "e"], polys: [["A B C", DIM, ACCS]], segs: [["A", "D", DIM, 1.8], ["a", "b", ACC, 1.8], ["c", "e", GLD, 1.8]], lens: [["A", "B", "13", -1, 12], ["A", "C", "15", -1, 13]], cap: "The Euler lines of ABD (blue) and ACD (gold) are parallel. BC = 14.", ok: eq(u[1] / u[0], v[1] / v[0]) && eq(o2[0], (d + 9) / 2) }, 420, 420);
  })();

  // ---- CMIMC 2018 ------------------------------------------------------------------------------

  PROB["2018-cmimc-geometry-8"] = (() => {
    const s7 = Math.sqrt(7), rot = (p, o, t) => { const a = t * Math.PI / 180, v = sub(p, o); return add(o, [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]); };
    const A = [0, 0], D = [3, 0], B = onC(A, 2, 60), t = dist(rot(B, D, 60), A) > 3 ? 60 : -60, C = rot(B, D, t), u = [60, -60].find(x => dist(rot(B, C, x), D) < 1e-9), A1 = rot(A, C, u), F = foot(D, A, A1), E = rot(F, C, -u);
    const half = (P, Q, O) => { const m = mid(P, Q), r = dist(P, Q) / 2, a0 = Math.atan2(P[1] - m[1], P[0] - m[0]) * 180 / Math.PI, side = (Q[0] - P[0]) * (O[1] - P[1]) - (Q[1] - P[1]) * (O[0] - P[0]) > 0 ? 1 : -1; return Array.from({ length: 41 }, (_, i) => onC(m, r, a0 + side * 4.5 * i)); };
    const g1 = half(A, B, C), g2 = half(A, D, C);
    return planeFig({ pts: { A, B, C, D, E, F, p: g1[20], q: g2[20] }, quiet: ["p", "q"], polys: [["A B C D", DIM, ACCS], ["C E F", GLD, GLDS]], lens: [["B", "C", "√7", 1, 14], ["C", "D", "√7", -1, 14]], arcs: [["A", "D", "B", 20, "60°"]], more: at => [txt(add(at(mul(B, 0.7)), [-11, 0]), "2", DIM, 12), txt(add(at(mul(D, 0.75)), [0, -6]), "3", DIM, 12), pline(g1.map(at), ACC, 1.8), pline(g2.map(at), ACC, 1.8), txt(add(at(g1[12]), [-10, 4]), "γ₁", ACC, 14), txt(add(at(g2[12]), [-4, 16]), "γ₂", ACC, 14)], cap: "CEF is equilateral.", ok: eq(dist(B, C), s7) && eq(dist(E, mid(A, B)), 1) && eq(dist(F, mid(A, D)), 1.5) }, 420, 420);
  })();

  PROB["2018-cmimc-geometry-9"] = (() => {
    const X = [6, Math.sqrt(45)], A = [0, 0], B = [8, 0], Y = [-12, 0], el = (P, Q, s) => { const m = mid(P, Q), c = dist(P, Q) / 2, a = s / 2, b = Math.sqrt(a * a - c * c), u = norm(sub(Q, P)), v = [-u[1], u[0]]; return Array.from({ length: 121 }, (_, i) => add(m, add(mul(u, a * Math.cos(i * Math.PI / 60)), mul(v, b * Math.sin(i * Math.PI / 60))))); };
    const e1 = el(X, A, 15), e2 = el(X, B, 17), t1 = mid(X, [0, 15]), t2 = mid(X, [0, -15]), far = (p, k) => add(Y, mul(norm(sub(p, Y)), k)), box = [...e1, ...e2], lo = f => Math.min(...box.map(f)), hi = f => Math.max(...box.map(f));
    return planeFig({ pts: { X, "X₁": A, "X₂": B, Y, a: far(t1, 27), b: far(t2, 24), c: [lo(p => p[0]), lo(p => p[1])], d: [hi(p => p[0]), hi(p => p[1])] }, quiet: ["a", "b", "c", "d"], segs: [["Y", "a", DIM, 1.8], ["Y", "b", DIM, 1.8], ["Y", "X₂", FNT, 1.5], ["X", "X₁", FNT, 1.5], ["X", "X₂", FNT, 1.5], ["Y", "X", GLD, 1.8]], lens: [["X₁", "X₂", "8", -1, 10], ["X", "X₂", "7", 1, 9], ["X", "X₁", "9", -1, 9]], more: at => [pline(e1.map(at), ACC, 2), pline(e2.map(at), DIM, 2)], cap: "The first ellipse is blue. The tangents meet at Y.", ok: eq(dist(X, A), 9) && eq(dist(X, B), 7) }, 440, 330, 20);
  })();

  // ---- CMIMC 2019 and 2020 ---------------------------------------------------------------------

  PROB["2019-cmimc-geometry-3"] = (() => {
    const h = (3 - Math.sqrt(3)) / 2, A = [0, Math.sqrt(3)], B = [-1, 0], C = [1, 0], M = [0, 0], X = [-h, h], Y = [h, h];
    return planeFig({ pts: { A, B, C, M, X, Y }, polys: [["A B C", DIM], ["X M Y", ACC, ACCS]], right: [["M", "X", "Y"]], cap: "ABC has side 2, and M is the midpoint of BC.", ok: eq(dist(X, foot(X, A, B)), 0) && eq(dist(X, Y), 3 - Math.sqrt(3)) }, 420, 370);
  })();

  PROB["2019-cmimc-geometry-6"] = (() => {
    const A0 = [0, 0], B0 = [209, 0], C0 = onC([0, 0], 243, 60), P = level({ A: A0, B: B0, C: C0 }), O = circumcenterOf(P.A, P.B, P.C), R = dist(O, P.A), N = [O[0], O[1] + R], v = sub(P.B, P.A), X = lineInt(N, add(N, v), P.B, P.C);
    return planeFig({ pts: { ...P, N, X }, polys: [["A B C", DIM, ACCS]], circles: [[O, R, FNT, 1.7]], segs: [["N", "X", ACC, 2]], arcs: [["A", "B", "C", 20, "60°"]], lens: [["A", "B", "209", 1, 14], ["A", "C", "243", -1, 14]], cap: "N is the midpoint of the arc BAC. NX is parallel to AB.", ok: eq(dist(N, P.B), dist(N, P.C)) && eq(dist(P.B, X) / dist(X, P.C), 34 / 209) }, 420, 400);
  })();

  PROB["2019-cmimc-geometry-8"] = (() => {
    const c = [7, 7], on = (m, x) => [x, 7 + m * (x - 7)], L = { a: on(2, 2.8), b: on(2, 10.4), c: on(-5, 5.6), d: on(-5, 8.7), e: on(-1, -1), f: on(-1, 15.6), X: [16, 0], Y: [0, -2], x0: [-2, 0], x1: [18, 0], y0: [0, -3], y1: [0, 14] }, rf = (P, p, q) => mirror(P, p, q), P3 = rf(L.X, L.e, L.f), P2 = rf(P3, L.c, L.d), P1 = rf(P2, L.a, L.b);
    return planeFig({ pts: L, quiet: ["a", "b", "c", "d", "e", "f", "x0", "x1", "y0", "y1"], segs: [["x0", "x1", FNT, 1.5], ["y0", "y1", FNT, 1.5], ["a", "b", DIM, 1.8], ["c", "d", DIM, 1.8], ["e", "f", DIM, 1.8], ["X", "Y", ACC, 2]], more: at => [txt(add(at(L.b), [11, 2]), "ℓ₁", DIM, 14), txt(add(at(L.c), [-10, 6]), "ℓ₂", DIM, 14), txt(add(at(L.e), [0, -9]), "ℓ₃", DIM, 14)], cap: "The three lines and one pair X, Y.", ok: eq(P1[0], 0) && eq(P1[1], -2) }, 420, 400, 20);
  })();

  PROB["2019-cmimc-geometry-9"] = (() => {
    const p = 0.4, c = 0.8, P1 = [0, p * (c - p)], P2 = [p, 0], P3 = [c, 1], O = mid(P1, P3);
    return planeFig({ pts: { a: [0, 0], b: [1, 0], c: [1, 1], d: [0, 1], P1, P2, P3 }, names: { P1: "P₁", P2: "P₂", P3: "P₃" }, quiet: ["a", "b", "c", "d"], polys: [["a b c d", DIM], ["P1 P2 P3", ACC, ACCS]], circles: [[O, dist(O, P1), FNT, 1.6]], right: [["P2", "P1", "P3"]], more: at => [dot(at(O), GLD, 4)], cap: "One choice of the points. The gold dot is the circumcenter.", ok: eq(dist(O, P2), dist(O, P1)) }, 420, 400, 46);
  })();

  PROB["2020-cmimc-geometry-1"] = (() => {
    const k = 4 * Math.sqrt(3), P = [0, 12], Q = [12, 12], R = [12, 0], S = [0, 0], A = [12, 12 - k], B = [12 - k, 12];
    return planeFig({ pts: { P, Q, R, S, A, B }, polys: [["P Q R S", DIM, ACCS]], segs: [["P", "A", ACC, 1.8], ["R", "B", ACC, 1.8], ["A", "B", GLD, 2]], arcs: [["P", "Q", "A", 34, "30°"], ["R", "S", "B", 20, "60°"]], lens: [["S", "R", "12", -1, 14]], cap: "PQRS is a square.", ok: eq(Math.atan2(k, 12) / deg, 30) && eq(dist(A, B), 4 * Math.sqrt(6)) }, 420, 390);
  })();

  PROB["2020-cmimc-geometry-4"] = (() => {
    const t = Math.tan(36 * deg), B = [0, 0], C = [1, 0], A = [0, t], D = [(1 - t * t) / 2, 0], E = [0, (t * t - D[0] ** 2) / (2 * t)];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 1.8], ["D", "E", ACC, 1.8], ["C", "E", GLD, 1.8]], right: [["B", "A", "C"]], cap: "DA = DC and EA = ED. CE bisects the angle at C.", ok: eq(dist(D, A), dist(D, C)) && eq(dist(E, A), dist(E, D)) && eq(E[1], Math.tan(18 * deg)) }, 440, 350);
  })();

  PROB["2020-cmimc-geometry-7"] = (() => {
    const [A, B, C] = triABC(10, 12, 9), F = add(B, mul(norm(sub(A, B)), 5)), E = add(C, mul(norm(sub(A, C)), 5)), D = [5, 0], I = incenterOf(A, B, C), X = [2, 0], o = circumcenterOf(B, F, I), q = circumcenterOf(C, E, I);
    return planeFig({ pts: { A, B, C, D, E, F, I, X }, polys: [["A B C", DIM, ACCS]], circles: [[o, dist(o, I), ACC, 1.7], [q, dist(q, I), GLD, 1.7]], place: { I: [3, -10] }, cap: "BF = BD = CD = CE = 5 and AE − AF = 3.", ok: eq(dist(o, X), dist(o, I)) && eq(dist(q, X), dist(q, I)) && eq(dist(A, E) - dist(A, F), 3) }, 440, 400);
  })();

  PROB["2020-cmimc-geometry-9"] = (() => {
    const O = [0, 0], B = onC(O, 1, 220), C = onC(O, 1, 320), A = onC(O, 1, 100), md = mid(B, C), P = mul(md, 1 / (md[0] ** 2 + md[1] ** 2)), pb = (X, Y) => { const m = mid(X, Y), v = sub(Y, X); return [m, add(m, [-v[1], v[0]])]; }, M = lineInt(A, B, ...pb(A, C)), N = lineInt(A, C, ...pb(A, B));
    return planeFig({ pts: { A, B, C, M, N, P }, polys: [["A B C", DIM, ACCS], ["P M N", GLD, GLDS]], circles: [[O, 1, FNT, 1.6]], segs: [["C", "M", ACC, 1.6], ["B", "N", ACC, 1.6], ["P", "B", DIM, 1.8], ["P", "C", DIM, 1.8]], lens: [["P", "B", "5", -1, 10]], cap: "AM = MC and AN = NB. PB and PC are tangents. Not to scale.", ok: eq(dist(M, A), dist(M, C)) && eq(dist(N, A), dist(N, B)) && eq(dist(P, B) ** 2 + 1, dist(P, O) ** 2) }, 420, 460, 24);
  })();

  // ---- CMIMC 2021 and 2022 ---------------------------------------------------------------------

  const inner = (u, v) => u[0] * v[0] + u[1] * v[1];

  PROB["2021-cmimc-algebra-and-number-theory-division-1-4"] = PROB["2021-cmimc-algebra-and-number-theory-division-2-8"] = (() => {
    const par = Array.from({ length: 49 }, (_, i) => { const x = -4 + i * 0.25; return [x, x * x / 8]; });
    return planeFig({ pts: { A: [7, 3], x0: [-5, 0], x1: [9, 0], y0: [0, -1], y1: [0, 6.5] }, quiet: ["x0", "x1", "y0", "y1"], names: { A: "(7, 3)" }, segs: [["x0", "x1", FNT, 1.6], ["y0", "y1", FNT, 1.6]], more: at => [pline(par.map(at), ACC, 2), dot(at([7, 3]), GLD, 4), txt(add(at([-4, 2]), [10, -10]), "y = x²/8", ACC, 13)], cap: "Find the shortest path from (7, 3) to the parabola and then to the x-axis.", ok: eq(Math.hypot(7, 1), 5 * Math.SQRT2) }, 460, 300);
  })();

  PROB["2021-cmimc-geometry-division-1-1"] = PROB["2021-cmimc-geometry-division-2-2"] = (() => {
    const O = [0, 0], a = r => (from, to) => Array.from({ length: 21 }, (_, i) => onC(O, r, from + (to - from) * i / 20)), A = O, B = [8, 0], C = [10, 0], B1 = onC(O, 8, 20), C1 = onC(O, 10, -20);
    return planeFig({ pts: { A, B, C, B1, C1 }, names: { B1: "B′", C1: "C′" }, more: at => [poly([...a(8)(20, 0), C].map(at), ACC, 1.8, ACCS), poly([B, ...a(10)(0, -20)].map(at), ACC, 1.8, ACCS)], segs: [["A", "B1", DIM, 1.7], ["A", "C1", DIM, 1.7], ["A", "C", DIM, 1.7]], arcs: [["A", "B", "B1", 62, "20°"], ["A", "C", "C1", 74, "20°"]], place: { B: [-6, -10] }, cap: "AB = 8 and BC = 2. The two curves are arcs about A.", ok: eq(dist(A, B1), 8) && eq(dist(A, C1), 10) }, 480, 350);
  })();

  PROB["2021-cmimc-geometry-division-1-6"] = (() => {
    const X = [0, 0], q = Math.cos(35 * deg), O1 = onC(X, 42, 247.5), A = onC(X, 84 * q, 282.5), B = onC(X, 108 * q, 317.5), O2 = onC(X, 54, 352.5), P = lineInt(A, O2, B, O1), C = lineInt(X, P, A, B);
    return planeFig({ pts: { X, A, B, O1, O2, P, C }, names: { O1: "O₁", O2: "O₂" }, circles: [[O1, 42, ACC, 1.6], [O2, 54, GLD, 1.6]], segs: [["O1", "X", DIM, 1.6], ["O2", "X", DIM, 1.6], ["X", "A", DIM, 1.8], ["X", "B", DIM, 1.8], ["A", "B", DIM, 1.8], ["A", "O2", FNT, 1.6], ["B", "O1", FNT, 1.6], ["X", "C", GRN, 1.8]], arcs: [["X", "O1", "A", 26, ""], ["X", "A", "B", 32, ""], ["X", "B", "O2", 26, ""]], place: { X: [0, -12], O1: [-13, 0], P: [12, -2] }, cap: "The three marked angles at X are equal. O₁X = 42 and O₂X = 54.", ok: eq(dist(A, C) / dist(B, C), 49 / 81) && eq(dist(O1, A), 42) && eq(dist(O2, B), 54) }, 460, 420);
  })();

  PROB["2021-cmimc-geometry-division-1-7"] = (() => {
    const a = 12.5, b = Math.sqrt(84), t = 1.0318772748848795, E = [15.5 * Math.cos(t), 15.5 * Math.sin(t)], p = E[0] / a, q = E[1] / b, w = Math.atan2(q, p), d = Math.acos(1 / Math.hypot(p, q)), el = u => [a * Math.cos(u), b * Math.sin(u)], A = el(w + d), D = el(w - d), Q = mul(E, -1 / Math.hypot(p, q)), P = lineInt(E, A, Q, add(Q, sub(A, D))), M = [0, 0], B = [-8.5, 0], C = [8.5, 0];
    return planeFig({ pts: { A, B, C, D, E, M, N: mid(A, D), P, Q, G: mid(A, Q) }, polys: [["A B C D E", DIM, ACCS]], segs: [["A", "D", ACC, 1.7], ["E", "P", FNT, 1.6], ["P", "Q", ACC, 1.7], ["E", "Q", GLD, 1.7], ["P", "M", FNT, 1.6], ["A", "Q", FNT, 1.6]], right: [["E", "A", "D"]], place: { M: [11, 9], N: [12, -4], A: [-6, -10] }, cap: "M, N and G are midpoints. PQ is parallel to AD.", ok: eq(dist(A, B), 2 * dist(C, D)) && eq(dist(B, D) + dist(C, D), 25) && eq(dist(Q, B) + dist(Q, C), 25) && eq(inner(sub(A, E), sub(D, E)), 0) }, 460, 420);
  })();

  PROB["2021-cmimc-geometry-division-1-8"] = (() => {
    const a = 11.8477, b = 16.6219, c = 8.7093, x = (a * a + c * c - b * b) / (2 * a), A = [x, Math.sqrt(c * c - x * x)], B = [0, 0], C = [a, 0], ex = (u, v, w) => mul(add(add(mul(A, u), mul(B, v)), mul(C, w)), 1 / (u + v + w)), IB = ex(a, -b, c), IC = ex(a, b, -c), w = sub(IB, A), s = (inner(w, w) - IB[1] ** 2) / (2 * w[1] + 2 * IB[1]), O = [x, A[1] + s], J = lineInt(O, IC, B, C), K = lineInt(O, IB, B, C), oth = V => { const v = sub(V, A), k = 2 * inner(sub(O, A), v) / inner(v, v); return add(A, mul(v, k)); };
    return planeFig({ pts: { A, B, C, O, J, K, IB, IC, X: oth(B), Y: oth(C) }, quiet: ["IB", "IC"], more: at => [["B", IB], ["C", IC]].flatMap(([t, Z]) => [dot(at(Z), DIM, 3.4), txt(add(at(Z), [-19, -6]), "I", DIM, 14), txt(add(at(Z), [-10, -2]), t, DIM, 10)]), polys: [["A B C", DIM, ACCS]], circles: [[IB, IB[1], FNT, 1.5, "none", true], [IC, IC[1], FNT, 1.5, "none", true], [O, s, GLD, 1.8]], segs: [["K", "C", FNT, 1.5], ["K", "IB", ACC, 1.6], ["J", "O", ACC, 1.6], ["IB", "IC", DIM, 1.6], ["A", "X", DIM, 1.4], ["A", "Y", DIM, 1.4]], place: { X: [2, -11], Y: [-13, 2], O: [24, -12], A: [15, 3] }, cap: "The gold circle ω has center O and touches both excircles.", ok: Math.abs(dist(J, K) - 4) < 0.01 && Math.abs(dist(O, IC) - s - IC[1]) < 0.01 }, 600, 480);
  })();

  PROB["2021-cmimc-geometry-division-2-1"] = (() => {
    const A = [0, 0], B = [20, 0], C = [0, 21], M = [10, 10.5], r = 14.5;
    return planeFig({ pts: { A, B, C, M, X: [10, -10.5], Y: [-10, 10.5] }, polys: [["A B C", DIM, ACCS]], circles: [[A, r, ACC, 1.6], [B, r, FNT, 1.5], [C, r, FNT, 1.5]], segs: [["X", "Y", GLD, 2]], right: [["A", "B", "C"]], lens: [["A", "B", "20", 1, 10], ["A", "C", "21", 1, 12]], place: { A: [-10, -9], M: [12, -4] }, cap: "All three circles pass through M, the midpoint of BC.", ok: eq(dist(B, [10, -10.5]), r) && eq(dist(C, [-10, 10.5]), r) }, 440, 440);
  })();

  PROB["2021-cmimc-geometry-division-2-3"] = (() => {
    const k = 4, h = k * Math.sin(15 * deg) * Math.cos(15 * deg), D = [0, 0], C = [9, 0], A = [h / Math.tan(75 * deg), h], B = [A[0] + 5, h];
    return planeFig({ pts: { A, B, C, D, M1: mid(A, B), M2: mid(C, D) }, names: { M1: "M₁", M2: "M₂" }, polys: [["A B C D", DIM, ACCS]], segs: [["M1", "M2", ACC, 2]], arcs: [["C", "B", "D", 46, "15°"], ["D", "C", "A", 18, "75°"]], cap: "AB = 5 and CD = 9 are parallel.", ok: eq(Math.atan2(h, 9 - B[0]) / deg, 15) && eq(dist(mid(A, B), mid(C, D)), 2) }, 480, 210);
  })();

  PROB["2021-cmimc-geometry-division-2-4"] = (() => {
    const P = [0, 0], Q = [10, 0], R = [2, 4], S = [8, -4], e = [-1.5, 0], f = [11.5, 0];
    return planeFig({ pts: { P, Q, R, S, e, f }, quiet: ["P", "Q", "R", "S", "e", "f"], polys: [["P R Q S", DIM, ACCS]], segs: [["e", "f", ACC, 1.8]], right: [["R", "P", "Q"], ["S", "P", "Q"]], lens: [["P", "R", "2√5", 1, 16], ["R", "Q", "4√5", 1, 16]], cap: "The rectangle turns about the line through its diagonal.", ok: eq(dist(P, R), 2 * Math.sqrt(5)) && eq(dist(R, Q), 4 * Math.sqrt(5)) }, 440, 300);
  })();

  PROB["2021-cmimc-geometry-division-2-5"] = (() => {
    return planeFig({ pts: { E: [0, 0], S: [1, 0], H: [2 + Math.SQRT2, 0], x0: [-0.6, 0], x1: [4, 0], y0: [0, -0.8], y1: [0, 1.2] }, quiet: ["x0", "x1", "y0", "y1"], names: { E: "start", S: "spider", H: "home" }, segs: [["x0", "x1", FNT, 1.5], ["y0", "y1", FNT, 1.5]], place: { E: [-20, 15], S: [0, 17], H: [0, 17] }, cap: "The start is (0, 0), the spider (1, 0) and the home (2 + √2, 0).", ok: true }, 440, 240);
  })();

  PROB["2022-cmimc-geometry-division-1-1"] = PROB["2022-cmimc-geometry-division-2-2"] = (() => {
    const O = [0, 0], A = [52, 0], P = [28, 0], Q = [40, 9], B = mul(Q, 52 / 41);
    return planeFig({ pts: { O, A, P, Q, B }, circles: [[O, 52, FNT, 1.6]], segs: [["O", "A", DIM, 1.8], ["O", "B", DIM, 1.8], ["Q", "A", ACC, 1.8], ["Q", "P", ACC, 1.8]], lens: [["O", "P", "28", 1, 13], ["Q", "A", "15", 1, 13]], place: { Q: [-4, -11], O: [-10, -4], P: [0, 15], A: [12, 5] }, cap: "The circle has radius 52, and QA = QP = 15.", ok: eq(dist(Q, A), 15) && eq(dist(Q, P), 15) }, 440, 430);
  })();

  PROB["2022-cmimc-geometry-division-1-2"] = PROB["2022-cmimc-geometry-division-2-3"] = (() => {
    const c = -10 + Math.sqrt(1725), a = c + 20, B = [0, 0], C = [a, 0], A = onC(B, c, 60), D = onC(B, a, 60), E = [c, 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A E B", GLD, GLDS], ["C D B", ACC, ACCS]], segs: [["A", "C", DIM, 1.8], ["D", "E", GRN, 1.9]], arcs: [["B", "C", "A", 20, "60°"]], lens: [["D", "E", "45", 1, 13]], cap: "CDB and AEB are equilateral triangles.", ok: eq(dist(D, E), 45) && eq(3 * (a - c), 60) }, 420, 380);
  })();

  PROB["2022-cmimc-geometry-division-1-3"] = PROB["2022-cmimc-geometry-division-2-7"] = (() => {
    const O = [0, 0], A = [-3, 0], B = [0, -4], m = [-1.5, -2], w = [-0.8, -0.6], ctr = s => add(m, mul(w, s)), f = s => dist(ctr(s), O) - dist(ctr(s), A) - 1;
    let lo = 0, hi = 60; for (let i = 0; i < 80; i++) { const h = (lo + hi) / 2; if (f(lo) * f(h) <= 0) hi = h; else lo = h; }
    const Z = ctr(lo), R = dist(Z, A), P = add(O, mul(norm(sub(Z, O)), 1));
    return planeFig({ pts: { A, B, P }, circles: [[O, 1, DIM, 1.7], [A, 2, DIM, 1.7], [B, 3, DIM, 1.7], [Z, R, ACC, 1.9]], segs: [["P", "A", GLD, 1.8], ["P", "B", GLD, 1.8]], more: at => [txt(at([0, 0.3]), "Γ₁", DIM, 14), txt(at([-3.6, 0.9]), "Γ₂", DIM, 14), txt(at([1.2, -5.2]), "Γ₃", DIM, 14)], cap: "The radii of the three circles are 1, 2 and 3.", ok: eq(dist(P, A) ** 2 / dist(P, B) ** 2, 8 / 15) }, 420, 460);
  })();

  PROB["2022-cmimc-geometry-division-1-4"] = PROB["2022-cmimc-geometry-division-2-8"] = (() => {
    const s = Math.sqrt(10), A = [-s / 2, 0], B = [s / 2, 0], C = [0, s * Math.sqrt(3) / 2], E = [Math.SQRT1_2, 0], D = mid(C, E), F = add(E, sub(E, D)), O = [0, -1 / Math.sqrt(30)], R = Math.sqrt(38 / 15);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS]], circles: [[O, R, ACC, 1.8]], segs: [["C", "F", GLD, 1.9]], place: { E: [12, -7], D: [11, -5] }, more: at => [txt(add(at(onC(O, R, 215)), [-11, 8]), "Γ", DIM, 14)], cap: "ABC is equilateral with side √10, and CD = DE = EF.", ok: eq(dist(O, D), R) && eq(dist(O, F), R) && eq(dist(O, A), R) }, 420, 420);
  })();

  PROB["2022-cmimc-geometry-division-1-8"] = (() => {
    const O = [0, 0], E = [6, 0], h = Math.sqrt(7), F = [6, 2 * h], C = mid(O, F), A = [3, -h], B = [4, 0], M = mid(B, F);
    const ce = circumcenterOf(O, E, A), DD = (() => { const v = sub(E, C), k = -2 * inner(C, v) / inner(v, v); return add(C, mul(v, k)); })();
    return planeFig({ pts: { O, E, F, C, A, B, D: DD }, polys: [["A B C D", DIM, ACCS]], circles: [[O, 4, FNT, 1.6], [ce, dist(ce, O), ACC, 1.7]], segs: [["O", "E", DIM, 1.6], ["O", "F", DIM, 1.6], ["A", "F", DIM, 2], ["D", "E", DIM, 2], ["A", "E", GLD, 1.8], ["C", "E", GLD, 1.8], ["C", "F", GLD, 1.8]], more: at => [dot(at(M), ACC, 3.6)], cap: "The gold segments are 4 long. The blue circle passes through O, D, E and the midpoint of BF.", ok: eq(dist(C, E), 4) && eq(dist(A, E), 4) && eq(dist(DD, O), 4) && eq(dist(ce, DD), dist(ce, O)) && eq(dist(ce, M), dist(ce, O)) }, 460, 460);
  })();

  PROB["2022-cmimc-geometry-division-2-1"] = (() => {
    const g = [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]].map(p => mul(p, 10));
    return planeFig({ pts: { a: g[0], b: g[1], c: g[2], d: g[4], e: g[9], f: g[7] }, quiet: ["a", "b", "c", "d", "e", "f"], more: at => [poly(g.map(at), DIM, 2, ACCS)], right: [["b", "a", "c"]], lens: [["a", "b", "10", -1, 13]], cap: "Every side is 10.", ok: true }, 360, 360);
  })();

  PROB["2022-cmimc-geometry-division-2-4"] = (() => {
    const O = [0, 0], A = [-3, 0], B = [3, 0], C = [9, 0], D = onC(O, 3, Math.acos(1 / 3) / deg), U = circumcenterOf(A, D, C);
    return planeFig({ pts: { A, B, C, D, U }, circles: [[O, 3, FNT, 1.6], [U, dist(U, A), ACC, 1.6, "none", true]], polys: [["A D C", DIM, ACCS]], more: at => [dot(at(O), DIM, 3), txt(add(at(O), [0, 15]), "O", DIM, 13)], place: { B: [9, 13] }, cap: "CD touches the circle. U is the circumcenter of ADC.", ok: eq(inner(sub(D, O), sub(D, C)), 0) }, 460, 400);
  })();

  PROB["2022-cmimc-geometry-division-2-5"] = (() => {
    const t = (11 - Math.sqrt(21)) / 10, B = [0, 0], C = [1, 0], A = [0.5, Math.sqrt(3) / 2], D = [t / (1 + t), 0], M = mid(A, B), N = mid(A, C), X = lineInt(A, B, N, D), Y = lineInt(A, C, M, D);
    return planeFig({ pts: { A, B, C, D, M, N, X, Y }, polys: [["A B C", DIM, ACCS]], segs: [["X", "A", DIM, 2], ["Y", "C", DIM, 2], ["X", "N", ACC, 1.7], ["Y", "D", ACC, 1.7], ["X", "Y", GLD, 1.8]], lens: [["X", "Y", "4", 1, 13]], cap: "M and N are midpoints, and the triangle has side 1.", ok: eq(dist(X, Y), 4) }, 420, 540);
  })();

  // ---- CHMMC 2010 to 2014 ----------------------------------------------------------------------

  PROB["2010-chmmc-fall-individual-5"] = PROB["2013-chmmc-individual-9"] = (() => {
    const A = [0, 0], B = [1, 0], C = onC(A, 0.55, 40), e = onC(A, 1.25, 40), F = foot(B, A, e);
    return planeFig({ pts: { A, B, C, e }, quiet: ["e"], segs: [["A", "B", DIM, 1.8], ["A", "e", FNT, 1.5], ["A", "C", ACC, 2.4], ["B", "C", FNT, 1.6]], lens: [["A", "B", "1", -1, 12]], cap: "One walk from A to C. The distance to B always gets smaller.", ok: dist(A, C) < dist(A, F) }, 440, 340);
  })();

  PROB["2010-chmmc-fall-individual-9"] = (() => {
    const q = (Math.SQRT2 - 1) ** 2, r = [0, 1, 2, 3].map(i => 0.5 * q ** i), A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM]], circles: r.map((t, i) => [[t, t], t, i ? GLD : ACC, 1.7, i ? GLDS : ACCS]), more: at => [txt(at([0.5, 0.48]), "C₀", ACC, 14), txt(add(at([r[1], r[1]]), [0, 5]), "C₁", GLD, 13)], cap: "Each circle touches AB, AD and the circle before it.", ok: eq(Math.SQRT2 * (r[0] - r[1]), r[0] + r[1]) }, 400, 420);
  })();

  PROB["2013-chmmc-individual-3"] = (() => {
    const a = Math.SQRT2, O = [0, 0], P = [a, a], Q = [-a, a], e = [2.1, 2.1], f = [-2.1, 2.1], x0 = [-2.6, 0], x1 = [2.6, 0], y0 = [0, -2.5], y1 = [0, 2.6];
    return planeFig({ pts: { O, P, Q, e, f, x0, x1, y0, y1 }, quiet: ["e", "f", "x0", "x1", "y0", "y1", "P", "Q"], polys: [["O P Q", DIM, ACCS]], circles: [[O, 2, GLD, 1.8]], segs: [["x0", "x1", FNT, 1.4], ["y0", "y1", FNT, 1.4], ["O", "e", ACC, 2], ["O", "f", ACC, 2]], place: { O: [11, 13] }, more: at => [txt(at([1.25, 2.3]), "ay = b|x|", ACC, 13)], cap: "The triangle has its corners at the origin and where the graph meets the circle.", ok: eq(dist(O, P), 2) }, 440, 440);
  })();

  PROB["2014-chmmc-individual-5"] = (() => {
    const A = [0, 0], O = [6, 0], B = onC(A, 3 * Math.sqrt(3), 30), C = onC(A, 3 * Math.sqrt(3), -30);
    return planeFig({ pts: { A, B, C }, circles: [[O, 3, ACC, 1.9]], segs: [["A", "B", DIM, 1.9], ["A", "C", DIM, 1.9]], arcs: [["A", "C", "B", 24, "π/3"]], lens: [["A", "B", "3√3", 1, 13], ["A", "C", "3√3", -1, 13]], cap: "AB and AC touch the circle that the arc belongs to.", ok: eq(dist(O, B), 3) && eq(dist(O, foot(O, A, C)), 3) }, 440, 340);
  })();

  PROB["2014-chmmc-individual-11"] = (() => {
    const S = [1.3, 1.1, 3.2], A = [0, 0, 0], B = [3, 0, 0], C = [3.6, 2.4, 0], D = [0.6, 2.4, 0], x = 0.8, y = 1 / (3 - 1 / x), at3 = (P, t) => S.map((s, i) => s + t * (P[i] - s)), M = at3(B, x), N = at3(D, y), P = at3(C, 0.5);
    const { Pj } = projector([45, 292], 72, [1, 0.06], [0.3, -0.32]), q = { S, A, B, C, D, M, N, P }, p = Object.fromEntries(Object.entries(q).map(([k, v]) => [k, Pj(v)])), off = { S: [0, -10], A: [-12, 6], B: [6, 16], C: [13, 4], D: [-13, 4], M: [13, 6], N: [-13, 0], P: [13, -3] };
    const vv = (a, b) => a.map((t, i) => t - b[i]), det = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
    return wrap(440, 340, [poly([p.A, p.M, p.P, p.N], ACC, 1.8, ACCS), ...["SA", "SB", "SC", "AB", "BC"].map(e => seg(p[e[0]], p[e[1]], DIM, 1.8)), ...["SD", "AD", "DC"].map(e => seg(p[e[0]], p[e[1]], DIM, 1.4, "5 4")), ...Object.keys(p).flatMap(k => [dot(p[k], DIM, 3), txt(add(p[k], off[k]), k, DIM, 13)]), cap(440, 340, "P is the midpoint of SC. One plane AMPN is drawn." + MM(eq(det(vv(M, A), vv(P, A), vv(N, A)), 0)))]);
  })();

  // ---- CHMMC 2015 to 2018 ----------------------------------------------------------------------

  PROB["2015-chmmc-individual-2"] = (() => {
    const s = Math.sqrt(3), A = [0, 0], B = [s, 0], C = [1 / s, -Math.SQRT2 / s], D = [s / 2, 0.5], E = [0, 1];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["B", "E", ACC, 1.9], ["A", "D", ACC, 1.9], ["A", "E", GLD, 1.9]], right: [["C", "A", "B"]], lens: [["A", "B", "√3", -1, 12], ["B", "C", "√2", -1, 14], ["C", "A", "1", -1, 12], ["A", "D", "1", -1, 9], ["D", "B", "1", 1, 11]], cap: "E is on the line BD, with ED = EA.", ok: eq(dist(A, C), 1) && eq(dist(B, C), Math.SQRT2) && eq(dist(E, D), dist(E, A)) }, 420, 400);
  })();

  PROB["2015-chmmc-individual-11"] = (() => {
    const A = [0, 0], C = [1, 0], B = [0.5, Math.sqrt(3) / 2], M = [0.5, 0], x = (3 + Math.sqrt(21)) / 12, D = onC(A, x, 60), v = sub(D, M), rot = t => [M[0] + v[0] * Math.cos(t * deg) - v[1] * Math.sin(t * deg), M[1] + v[0] * Math.sin(t * deg) + v[1] * Math.cos(t * deg)], E = rot(120), F = rot(240);
    return planeFig({ pts: { A, B, C, D, E, F, M }, polys: [["A B C", DIM, ACCS], ["D E F", GLD, GLDS]], place: { M: [10, 13] }, cap: "Both triangles have side 1. M is the center of DEF and the midpoint of AC.", ok: eq(dist(D, E), 1) }, 420, 440);
  })();

  PROB["2015-chmmc-individual-13"] = (() => {
    const X = [0, 0], A = [-77, 0], Y = [157, 0], Z = [55, 0], L = 234 * Math.cos(Math.asin(1 / 6)), al = Math.asin(1 / 6) / deg, p = onC(A, L, al), q = onC(A, L, -al);
    return planeFig({ pts: { A, X, Y, p, q }, quiet: ["p", "q"], circles: [[X, 77, DIM, 1.8], [Y, 39, DIM, 1.8], [Z, 22, ACC, 1.9, ACCS]], segs: [["A", "Y", FNT, 1.5], ["A", "p", GLD, 1.8], ["A", "q", GLD, 1.8]], place: { A: [-12, 4], X: [0, 15], Y: [11, -6] }, more: at => [txt(at([-50, 40]), "J₁", DIM, 14), txt(at([170, 22]), "J₂", DIM, 14), txt(add(at(Z), [0, -8]), "Ω", ACC, 14)], cap: "Ω touches both tangents from A to J₂ and, from inside, J₁.", ok: eq(dist(p, Y), 39) && eq(dist(Z, foot(Z, A, p)), 22) }, 500, 330);
  })();

  PROB["2015-chmmc-individual-15"] = (() => {
    const h = [36, 40, 47, 57], ang = h.map(t => t * deg), s0 = [200]; ang.forEach((g, i) => s0.push(s0[i] + 180 - 2 * h[i]));
    const O = [0, 0], V = h.map((t, i) => onC(O, 1 / Math.sin(ang[i]), (s0[i] + s0[i + 1]) / 2)), r = ang.map(g => (1 - Math.sin(g)) / (1 + Math.sin(g))), Q = V.map((v, i) => mul(v, (1 + r[i]) * Math.sin(ang[i])));
    return planeFig({ pts: { A: V[0], B: V[1], C: V[2], D: V[3] }, polys: [["A B C D", DIM]], circles: [[O, 1, ACC, 1.9, ACCS], ...Q.map((q, i) => [q, r[i], GLD, 1.7, GLDS])], more: at => [txt(at([0, -0.05]), "Ω", ACC, 16)], cap: "One example. Each small circle touches Ω and two sides.", ok: V.every((v, i) => eq(dist(O, foot(O, v, V[(i + 1) % 4])), 1)) && Q.every((q, i) => eq(dist(q, foot(q, V[i], V[(i + 1) % 4])), r[i])) }, 440, 430);
  })();

  PROB["2016-chmmc-individual-9"] = (() => {
    const D = [0, 0], B = [1, 0], A = onC(D, 2 * Math.sin(18 * deg), 72), k = Math.sin(96 * deg) / Math.sin(54 * deg), C = onC(D, k, -30);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], segs: [["B", "D", ACC, 1.9]], arcs: [["B", "A", "D", 34, "36°"], ["C", "D", "B", 24, "54°"]], cap: "AB = DB and AD = BC.", ok: eq(dist(A, B), 1) && eq(dist(A, D), dist(B, C)) }, 440, 390);
  })();

  PROB["2017-chmmc-individual-1"] = (() => {
    const P = [0, 0], Q = [10, 0], T = [3, 0], e = onC(T, 10, 60);
    return planeFig({ pts: { P, Q, T, e }, quiet: ["P", "Q", "T", "e"], segs: [["P", "Q", DIM, 3], ["T", "e", ACC, 1.8]], lens: [["P", "Q", "10 m of fence", -1, 13], ["T", "e", "10 m leash", 1, 40]], more: at => [dot(at(T), GLD, 5), dot(at(e), ACC, 4)], cap: "The leash is tied to a point of the fence.", ok: eq(dist(T, e), 10) }, 420, 330);
  })();

  PROB["2018-chmmc-individual-1"] = (() => {
    const b = 1, a = Math.SQRT2 - 1, O = [0, 0], P = [a, b], k = (a + b) / 2, m = [k, k], c = [a, 0], x1 = [0.95, 0], y1 = [0, 1.15];
    return planeFig({ pts: { O, P, c, m, x1, y1 }, names: { P: "(a, b)" }, quiet: ["c", "m", "x1", "y1"], segs: [["O", "x1", FNT, 1.5], ["O", "y1", FNT, 1.5], ["O", "c", GLD, 2.4], ["c", "P", GLD, 2.4], ["O", "m", ACC, 2.4], ["m", "P", ACC, 2.4]], place: { O: [-10, 12], P: [-6, -11] }, cap: "Gold: the first robot. Blue: the second robot.", ok: eq(a + b, dist(O, m) + dist(m, P)) }, 380, 420);
  })();

  PROB["2018-chmmc-individual-6"] = (() => {
    const A = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], 1, 120 - 60 * i)), t = [0.35, 0.6, 0.5, 0.3, 0.7, 0.45], B = A.map((p, i) => add(p, mul(sub(A[(i + 1) % 6], p), t[i]))), pts = {}, names = {}, sb = ["₁", "₂", "₃", "₄", "₅", "₆"];
    A.forEach((p, i) => { pts["A" + i] = p; names["A" + i] = "A" + sb[i]; }); B.forEach((p, i) => { pts["B" + i] = p; names["B" + i] = "B" + sb[i]; });
    return planeFig({ pts, names, polys: [["A0 A1 A2 A3 A4 A5", DIM], ["B0 B1 B2 B3 B4 B5", ACC, ACCS]], cap: "The points Bₙ are chosen at random on the sides.", ok: eq(dist(A[0], A[1]), 1) }, 420, 420);
  })();

  PROB["2018-chmmc-individual-11"] = (() => {
    const R = 32 / 3, d = 28 / 3, h = Math.sqrt(12 * d), E = [0, 0], C = [0, 12], D = [0, -d], A = [-h, 0], B = [h, 0], O = [0, 12 - R], F = foot(E, A, D);
    return planeFig({ pts: { A, B, C, D, E, F }, circles: [[O, R, DIM, 1.8], [mid(E, D), d / 2, ACC, 1.8]], segs: [["A", "B", DIM, 1.8], ["C", "D", DIM, 1.8], ["A", "D", DIM, 1.8], ["E", "F", GLD, 2]], lens: [["E", "C", "12", -1, 13], ["E", "F", "7", 1, 9]], place: { E: [12, -8] }, cap: "ED is a diameter of the blue circle.", ok: eq(dist(E, F), 7) && eq(dist(O, A), R) }, 420, 440);
  })();

  // ---- CHMMC 2019 to 2026 ----------------------------------------------------------------------

  PROB["2019-chmmc-individual-4"] = (() => {
    const B = [0, 0], U = [2, 0], E = [1, 1], L = onC([1, 0], 1, 235), R = [3, 1];
    return planeFig({ pts: { B, L, U, E, R }, circles: [[[1, 0], 1, FNT, 1.6]], polys: [["B L U E", DIM, ACCS], ["B L U R", GLD]], segs: [["E", "L", ACC, 1.7]], right: [["E", "B", "U"]], arcs: [["L", "E", "B", 26, "45°"]], cap: "BLUR (gold) has the same area as BLUE, and EU = UR.", ok: eq(dist(E, U), dist(U, R)) }, 480, 330);
  })();

  PROB["2020-chmmc-individual-12"] = (() => {
    const t = 70, P = [0, 0], A = onC(P, 1, 235), B = onC(P, 1.2, 235 + t), nrm = V => [-V[1], V[0]], ctr = (V, W) => { const n = nrm(V), k = inner(W, W) / (2 * inner(n, W)); return mul(n, k); }, O1 = ctr(A, B), O2 = ctr(B, A), d = sub(O2, O1), Q = sub(mul(add(O1, mul(d, inner(sub(P, O1), d) / inner(d, d))), 2), P), sec = (S, O) => { const v = sub(Q, S), w = sub(Q, O); return add(Q, mul(v, -2 * inner(w, v) / inner(v, v))); }, C = sec(A, O1), D = sec(B, O2);
    return planeFig({ pts: { P, Q, A, B, C, D }, circles: [[O1, dist(O1, P), ACC, 1.7], [O2, dist(O2, P), GLD, 1.7]], segs: [["P", "A", ACC, 1.8], ["P", "B", GLD, 1.8], ["A", "C", DIM, 1.7], ["B", "D", DIM, 1.7]], polys: [["C P D", GRN, "none"]], more: at => [txt(add(at(onC(O1, dist(O1, P), 20)), [15, 0]), "Ω₁", ACC, 14), txt(add(at(onC(O2, dist(O2, P), 160)), [-15, 0]), "Ω₂", GLD, 14)], cap: "PA touches Ω₁ and PB touches Ω₂.", ok: eq(inner(O1, A), 0) && eq(inner(O2, B), 0) && eq(dist(P, C), dist(P, B)) && eq(dist(P, D), dist(P, A)) }, 460, 400);
  })();

  PROB["2021-chmmc-individual-7"] = (() => {
    const w = 5.5, d = Math.hypot(11, w), A = [0, 0], C = [d, 0], B = [d / 2, d / 2], D = [d / 2, -d / 2], X = [121 / d, 11 * w / d], Y = sub(C, X);
    return planeFig({ pts: { A, B, C, D, X, Y }, polys: [["A B C D", DIM, ACCS], ["A X C Y", GLD], ["B X C", GRN, GLDS]], segs: [["A", "C", FNT, 1.6]], place: { X: [11, -6] }, cap: "The square ABCD and the rectangle AXCY share the diagonal AC.", ok: eq(dist(A, X), 11) && eq(inner(sub(A, X), sub(C, X)), 0) }, 420, 440);
  })();

  PROB["2022-chmmc-individual-11"] = (() => {
    const b = 2 * Math.acos(5 / 6) / deg, c = 1.5 * b, O = [0, 0], A = onC(O, 1, 90), B = onC(O, 1, 90 + 2 * c), C = onC(O, 1, 90 - 2 * b), pol = (P, Q) => { const s = add(P, Q); return mul(s, 2 / inner(s, s)); }, X = pol(B, C), Y = pol(C, A), Z = pol(A, B), P = lineInt(O, X, Y, Z);
    return planeFig({ pts: { A, B, C, O, X, Y, Z, P }, circles: [[O, 1, FNT, 1.6]], polys: [["A B C", DIM, ACCS], ["X Y Z", GLD]], segs: [["P", "Z", GLD, 1.8], ["X", "P", ACC, 1.7]], place: { B: [-10, 8], X: [6, 14], C: [11, -3], O: [12, -4] }, cap: "XYZ is formed by the tangents at A, B and C. P lies on OX and on YZ.", ok: eq(dist(A, C) / dist(A, B), 15 / 16) && eq(dist(Z, P) / dist(Y, P), 63 / 32) }, 640, 330);
  })();

  PROB["2022-chmmc-individual-14"] = (() => {
    const q = Math.sqrt(7), B = [0, 0], C = [10, 0], A = [1, 3 * q], I = [7, -3 * q], F = [-7 / 8, -21 * q / 8], E = [12.25, -0.75 * q], M = [5, 0], G = mirror([7, 0], M, I), T = lineInt(E, F, M, G);
    return planeFig({ pts: { A, B, C, E, F, T, M }, polys: [["A B C", DIM, ACCS]], circles: [[I, 3 * q, ACC, 1.8]], segs: [["A", "F", DIM, 2], ["A", "E", DIM, 2], ["T", "E", GLD, 1.8], ["T", "M", GRN, 1.8], ["A", "T", FNT, 1.5]], more: at => [txt(add(at(I), [0, 0]), "Ω", ACC, 15)], cap: "M is the midpoint of BC. The red line is l.", ok: eq(dist(I, foot(I, M, T)), 3 * q) && eq(dist(I, F), 3 * q) && eq(dist(A, F), 15) }, 560, 400);
  })();

  PROB["2024-chmmc-individual-9"] = (() => {
    const B = [0, 0], C = [28, 0], A = [8, 15], H = [8, 32 / 3], X = [20, 2], Y = lineInt(B, X, H, C), Z = lineInt(C, X, H, B);
    return planeFig({ pts: { A, B, C, H, X, Y, Z }, polys: [["A B C", DIM, ACCS]], segs: [["H", "B", FNT, 1.6], ["H", "C", FNT, 1.6], ["B", "Y", ACC, 1.8], ["C", "Z", ACC, 1.8], ["Y", "Z", GLD, 1.8]], lens: [["A", "B", "17", 1, 13], ["A", "C", "25", -1, 13], ["B", "C", "28", -1, 12]], place: { X: [0, -11], H: [10, -7], Y: [2, 14], Z: [-3, 14] }, cap: "H is the orthocenter. X is 2 away from BC.", ok: eq(dist(Y, C) * 25, dist(Z, B) * 17) && eq(inner(sub(C, H), sub(A, B)), 0) }, 500, 330);
  })();

  PROB["2024-chmmc-individual-11"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0, 0], B = [1, 0], C = [0.5, h], P = [0.42, 0.24];
    return planeFig({ pts: { A, B, C, P }, polys: [["A B C", DIM, ACCS]], segs: [["P", "A", ACC, 1.8], ["P", "B", ACC, 1.8], ["P", "C", ACC, 1.8]], cap: "One position of P.", ok: eq(dist(A, C), 1) }, 380, 350);
  })();

  PROB["2024-chmmc-individual-14"] = (() => {
    const c = Math.acos(0.4), b = Math.PI / 4 + c / 2, a = Math.PI - b - c, B = [0, 0], C = [Math.sin(a), 0], A = [Math.sin(c) * Math.cos(b), Math.sin(c) * Math.sin(b)], D = foot(A, B, C), E = foot(B, C, A), F = foot(C, A, B), K = lineInt(E, F, A, D), I = lineInt(E, F, B, C), W = lineInt(A, B, E, mirror(I, A, B)), o = circumcenterOf(A, K, B);
    return planeFig({ pts: { A, B, C, D, E, F, K, I, W }, circles: [[o, dist(o, A), FNT, 1.5]], polys: [["A B C", DIM, ACCS]], segs: [["W", "B", DIM, 1.7], ["I", "C", DIM, 1.7], ["A", "D", FNT, 1.5], ["I", "E", ACC, 1.8], ["I", "W", GLD, 1.8], ["W", "E", GLD, 1.8]], cap: "The two gold lines make equal angles with the line AB. A, K, B, I lie on a circle.", ok: eq(dist(o, I), dist(o, A)) }, 460, 620);
  })();

  PROB["2025-chmmc-individual-8"] = (() => {
    const sd = 3 * Math.sqrt(3) / (2 * Math.sqrt(37)), d = Math.asin(sd), al = Math.PI / 3 - d, B = [0, 0], R2 = 2 * Math.sqrt(37 / 3), BD = R2 * Math.sin(Math.PI - Math.PI / 3 - (5 * Math.PI / 6 - 2 * d)), BC = R2 * Math.sin(5 * Math.PI / 6 - 2 * d), D = onC(B, BD, 60), C = [BC, 0], BE = 10 / Math.sqrt(3), E = onC(B, BE, d / deg), A = [-BD * Math.sin(d) / Math.sin(al), 0], o1 = circumcenterOf(A, B, D), o2 = circumcenterOf(B, C, D);
    return planeFig({ pts: { A, B, C, D, E }, circles: [[o2, dist(o2, B), ACC, 1.7], [o1, dist(o1, B), FNT, 1.6]], polys: [["A B D", DIM, ACCS]], segs: [["A", "C", DIM, 1.8], ["B", "E", GLD, 2], ["D", "C", DIM, 1.7], ["D", "E", DIM, 1.7], ["E", "C", DIM, 1.7]], arcs: [["B", "C", "D", 20]], lens: [["D", "E", "4", 1, 11], ["C", "E", "3", -1, 11]], cap: "BE touches the circle through A, B and D. Angle DBC is 60°.", ok: eq(dist(D, E), 4) && eq(dist(C, E), 3) && eq(inner(o1, E), 0) }, 520, 400);
  })();

  PROB["2025-chmmc-individual-11"] = (() => {
    const t = Math.sqrt(3) / 2, D = [0, 0], C = [1, 0], A = [0, t], B = [-t * t, 0], cm = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]], w = [1, -t], den = [4.5, -t], n2 = inner(den, den), z = cm(w, [den[0] / n2, -den[1] / n2]), P = add(A, cm(z, w)), zc = [z[0], -z[1]], Q = cm(zc, [0, t]), R = zc;
    return planeFig({ pts: { A, B, C, D, P, Q, R }, polys: [["A B C", DIM, ACCS], ["P A C", ACC], ["Q D A", GLD], ["R D C", GLD], ["P Q R", GRN]], segs: [["A", "D", DIM, 1.7]], right: [["A", "B", "C"]], cap: "The triangles PAC, QDA and RDC are similar, and PQR is equilateral.", ok: eq(dist(P, Q), dist(Q, R)) && eq(dist(P, R), dist(Q, R)) }, 520, 340);
  })();

  PROB["2026-chmmc-individual-6"] = (() => {
    const s = 5 / 6, c = Math.sqrt(1 - s * s), at2 = (p, q) => { const y = p; return [(q - (-y) * -c * 0 - y * c) / s, y]; }, V = [[-5, -7], [5, -7], [5, 7], [-5, 7]].map(([y, q]) => [(q + y * c) / s, y]), P = (() => { const u = [0, 0], n1 = [0, 1], n2 = [s, -c], d1 = [1, 0], d2 = [c, s], det = d1[0] * d2[1] - d1[1] * d2[0]; return [(5 * d2[1] - 1 * d1[1]) / det, (d1[0] * 1 - d2[0] * 5) / det]; })();
    const E = [P[0], 5], F = [P[0], -5], n2 = [s, -c], k = inner(P, n2), G = add(P, mul(n2, 7 - k)), H = add(P, mul(n2, -7 - k));
    return planeFig({ pts: { a: V[0], b: V[1], c: V[2], d: V[3], P, E, F, G, H }, quiet: ["a", "b", "c", "d", "E", "F", "G", "H"], polys: [["a b c d", DIM, ACCS]], circles: [[[0, 0], Math.sqrt(50), ACC, 1.8]], segs: [["E", "F", GLD, 1.8], ["G", "H", GLD, 1.8]], place: { P: [11, -7] }, more: at => [...[E, F, G, H].map(q => dot(at(q), GLD, 4))], cap: "One point P. The feet of its altitudes lie on a circle.", ok: [E, F, G, H].every(q => eq(inner(q, q), 50)) }, 480, 400);
  })();

  // ---- MMATHS ----------------------------------------------------------------------------------

  PROB["2014-mmaths-individual-8"] = (() => {
    const r = Math.sqrt(39) - Math.sqrt(3), O = [0, 0], A = onC(O, r, -90), C = onC(O, r, 150), B = [A[0] + 6, A[1]], D = secondHit(O, C, B);
    return planeFig({ pts: { O, A, B, C, D }, circles: [[O, r, ACC, 1.9]], polys: [["A B C", DIM, ACCS]], segs: [["O", "A", FNT, 1.6], ["O", "C", FNT, 1.6]], arcs: [["O", "C", "A", 16, "120°"]], lens: [["A", "B", "6", 1, 12], ["B", "D", "3", 1, 12]], cap: "BA touches the circle at A.", ok: eq(dist(B, D), 3) }, 460, 340);
  })();

  PROB["2015-mmaths-individual-2"] = (() => {
    const s = Math.sqrt(3), A = [0, 0], B = [s, 0], C = [s, 1], D = [0, 1], P = [s / 2, 0.5], Q = [2 / s, 0];
    return planeFig({ pts: { A, B, C, D, P, Q }, polys: [["A B C D", DIM], ["P Q B C", ACC, ACCS]], segs: [["A", "C", DIM, 1.6]], right: [["P", "Q", "A"]], lens: [["A", "B", "√3", 1, 13], ["A", "D", "1", -1, 12]], cap: "PQ is a part of the line ℓ.", ok: eq(inner(sub(Q, P), sub(C, A)), 0) }, 440, 300);
  })();

  PROB["2019-mmaths-individual-2"] = (() => {
    const H = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], 10, 60 * i)), V = H[0], R = onC(V, 20, 35);
    return planeFig({ pts: { V, R, a: H[1], b: H[2], c: H[3], d: H[4], e: H[5] }, quiet: ["a", "b", "c", "d", "e"], polys: [["V a b c d e", DIM, ACCS]], segs: [["V", "R", GLD, 2]], place: { V: [4, 15] }, lens: [["V", "R", "20", 1, 13], ["b", "a", "10", -1, 12]], cap: "The leash is fixed at V. R is one position of Rover.", ok: eq(dist(V, H[1]), 10) }, 460, 330);
  })();

  PROB["2020-mmaths-individual-7"] = (() => {
    const A = [0, 6], B = [0, 0], C = [12, 0], D = [3, 0], E = [7.5, 2.25];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 1.8], ["D", "E", GLD, 2]], right: [["B", "A", "C"], ["D", "A", "E"]], lens: [["A", "B", "6", 1, 13]], cap: "DE and EC are equal.", ok: eq(dist(D, E), dist(E, C)) && eq(inner(sub(A, D), sub(E, D)), 0) }, 480, 300);
  })();

  PROB["2020-mmaths-individual-11"] = (() => {
    const s = Math.sqrt(5), A = [0, 3 * s], B = [-2, 0], C = [6, 0], D = [0, 0], M = [2, 0], E = foot(M, A, B), F = foot(M, A, C), P = [2, 12 * s / 11];
    return planeFig({ pts: { A, B, C, D, M, E, F, P }, circles: [[[1, 1.5 * s], 3.5, FNT, 1.6]], polys: [["A B C", DIM, ACCS]], segs: [["A", "D", FNT, 1.6], ["M", "E", FNT, 1.6], ["M", "F", FNT, 1.6], ["E", "P", ACC, 1.8], ["F", "P", ACC, 1.8], ["M", "P", GLD, 2]], lens: [["A", "B", "7", 1, 12], ["A", "C", "9", -1, 12]], place: { E: [-12, 3], M: [4, 15], D: [-2, 15] }, cap: "D, E and F lie on the circle with diameter AM.", ok: eq(dist(E, [1, 1.5 * s]), 3.5) && eq(dist(F, [1, 1.5 * s]), 3.5) }, 440, 420);
  })();

  PROB["2021-mmaths-individual-3"] = (() => {
    const nm = ["A", "B", "C", "D", "E", "F"], H = nm.map((_, i) => onC([0, 0], 6, 120 - 60 * i)), sq = [["H", "G"], ["J", "I"], ["L", "K"], ["N", "M"], ["P", "O"], ["R", "Q"]], pts = {}, polys = [["A B C D E F", DIM, ACCS]];
    nm.forEach((k, i) => { pts[k] = H[i]; });
    nm.forEach((k, i) => { const p = H[i], q = H[(i + 1) % 6], m = mul(add(p, q), 0.5), u = mul(m, 6 / dist(m, [0, 0])); pts[sq[i][0]] = add(p, u); pts[sq[i][1]] = add(q, u); polys.push([`${k} ${nm[(i + 1) % 6]} ${sq[i][1]} ${sq[i][0]}`, ACC]); });
    polys.push(["H G J I L K N M P O R Q", GLD]);
    const inn = Object.fromEntries(nm.map((k, i) => [k, mul(H[i], -13 / 6)].map((v, j) => j ? [v[0], -v[1]] : v)));
    return planeFig({ pts, polys, place: inn, lens: [["A", "B", "6", -1, 12]], cap: "The dodecagon is drawn in gold.", ok: eq(dist(pts.G, pts.J), 6) && eq(dist(pts.H, pts.G), 6) }, 460, 460);
  })();

  PROB["2021-mmaths-individual-10"] = (() => {
    const B = [0, 0], C = [20, 0], x = (400 + 196 - 676) / 40, A = [x, Math.sqrt(196 - x * x)], I = mul(add(add(mul(A, 20), mul(B, 26)), mul(C, 14)), 1 / 60), O = circumcenterOf(A, B, C), R0 = dist(O, A), P = lineInt(O, I, A, B), Q = lineInt(O, I, A, C), u = mul(sub(O, I), 1 / dist(O, I)), n = [-u[1], u[0]];
    const p = inner(sub(P, O), u), q = inner(sub(Q, O), u), k = R0 * R0 * (p + q) / (p * q + R0 * R0), h = Math.sqrt(R0 * R0 - k * k), cand = [1, -1].map(s => add(O, add(mul(u, k), mul(n, s * h)))), R = cand.find(r => r[1] > 0), w = circumcenterOf(P, Q, R);
    return planeFig({ pts: { A, B, C, O, I, P, Q, R }, circles: [[O, R0, FNT, 1.7], [w, dist(w, P), ACC, 1.8]], polys: [["A B C", DIM, ACCS]], segs: [[p < q ? "P" : "Q", "O", GLD, 1.8], [p < q ? "Q" : "P", "O", GLD, 1.8], ["R", "B", FNT, 1.6], ["R", "C", FNT, 1.6]], lens: [["B", "C", "20", 1, 13]], cap: "The circle through P, Q and R touches the circumcircle at R.", ok: eq(dist(R, C), 4 * dist(R, B)) }, 480, 420);
  })();

  PROB["2021-mmaths-individual-12"] = (() => {
    const A = [0, 0, 0], B = [1, 0, 0], C = [0.5, Math.sqrt(3) / 2, 0], D = [0.5, Math.sqrt(3) / 6, Math.sqrt(2 / 3)], rf = (P, U, V, W) => P.map((v, i) => 2 * (U[i] + V[i] + W[i]) / 3 - v), X = rf(A, B, C, D), Y = rf(B, A, C, D), Z = rf(C, A, B, D);
    const { Pj } = projector([85, 275], 145, [1, 0.1], [0.42, -0.34]), q = { A, B, C, D, X, Y, Z }, p = Object.fromEntries(Object.entries(q).map(([k, v]) => [k, Pj(v)])), off = { A: [-10, 12], B: [8, 14], C: [16, 6], D: [2, -12], X: [15, -3], Y: [-14, -4], Z: [-14, 6] };
    return wrap(440, 400, [...["AB", "BC", "CA", "DA", "DB", "DC"].map(e => seg(p[e[0]], p[e[1]], FNT, 1.6)), ...["AY", "AZ", "BX", "BZ", "CX", "CY"].map(e => seg(p[e[0]], p[e[1]], DIM, 1.8)), poly([p.X, p.Y, p.Z], ACC, 2, ACCS), ...Object.keys(p).flatMap(k => [dot(p[k], DIM, 3), txt(add(p[k], off[k]), k, DIM, 13)]), cap(440, 400, "X, Y and Z are the mirror images of A, B and C." + MM(eq(Math.hypot(...X.map((v, i) => v - B[i])), 1)))]);
  })();

  PROB["2022-mmaths-individual-2"] = (() => {
    const A = [0, 3], B = [0, 0], C = [4, 0], D = [0, -3], E = [0, 6], F = [8, 0], G = [-4, 0], H = [-4, 6], I = [8, -3];
    return planeFig({ pts: { A, B, C, D, E, F, G, H, I }, polys: [["E F I D G H", ACC, ACCS], ["A B C", DIM, GLDS]], segs: [["D", "E", FNT, 1.6], ["G", "F", FNT, 1.6], ["H", "I", FNT, 1.6]], lens: [["A", "B", "3", 1, 11], ["B", "C", "4", 1, 11], ["A", "C", "5", -1, 11]], place: { A: [12, -6], B: [-10, 14], C: [6, 15] }, cap: "The hexagon and the triangle ABC in its middle.", ok: eq(dist(H, C), 2 * dist(A, C)) }, 480, 380);
  })();

  PROB["2023-mmaths-individual-4"] = (() => {
    const h = (r, a) => [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], r, a + 60 * i)), P = h(1, 0), Q = h(1, 15);
    return planeFig({ pts: { a: P[0], b: P[1], c: P[2], d: P[3], e: P[4], f: P[5], O: [0, 0] }, quiet: ["a", "b", "c", "d", "e", "f", "O"], polys: [["a b c d e f", DIM, ACCS]], far: [[0, 1], [0, -1]], more: at => [poly(Q.map(at), GLD, 2, "none")], cap: "One position of the two hexagons.", ok: eq(dist(P[0], P[1]), 1) }, 380, 390);
  })();

  PROB["2023-mmaths-individual-9"] = (() => {
    const A = [5, 9 * Math.sqrt(3)], u = onC([0, 0], 1, 240), v = onC([0, 0], 1, 300), B = add(A, mul(u, 10)), C = add(A, mul(v, 18)), D = mul(add(B, C), 0.5), E = add(A, mul(v, 5)), F = add(A, mul(u, 9));
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM], ["D E F", ACC, ACCS]], arcs: [["A", "B", "C", 20, "60°"]], place: { F: [2, -11], B: [-9, 11] }, lens: [["B", "F", "1", -1, 9], ["E", "C", "13", -1, 13]], cap: "D is the midpoint of BC.", ok: eq(dist(D, E), dist(E, F)) && eq(dist(D, F), dist(E, F)) }, 420, 440);
  })();

  PROB["2023-mmaths-individual-12"] = (() => {
    const T = d => { const B = d * deg, A = 75 * deg, C = Math.PI - A - B, c = Math.sin(C), x = c * Math.cos(B), y = c * Math.sin(B), a = Math.sin(A), D = (a + c - Math.sin(B)) / 2; return [Math.atan2(y, x) * 0 + Math.atan2(y, x - D), x, y, a, D, c]; };
    let lo = 2, hi = 100; const f = d => { const [, x, y, , D] = T(d), u = [-x, -y], w = [D - x, -y]; return Math.acos(inner(u, w) / Math.hypot(...u) / Math.hypot(...w)) / deg - 45; }; const s0 = Math.sign(f(lo)); for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s0) lo = m; else hi = m; }
    const [, x, y, a, dx] = T(lo), k = 10, A = [x * k, y * k], B = [0, 0], C = [a * k, 0], D = [dx * k, 0], I = incenterOf(A, B, C), r = I[1], E = foot(I, A, C), F = foot(I, A, B), D2 = [D[0], 2 * r], g = secondHit(I, D, A), P = sub(mul(I, 2), g);
    return planeFig({ pts: { A, B, C, D, E, F, I, P, d: D2 }, names: { d: "D′" }, place: { d: [0, 16] }, circles: [[I, r, ACC, 1.8]], polys: [["A B C", DIM, ACCS]], segs: [["A", "D", FNT, 1.6], ["P", "D", FNT, 1.6]], right: [["D", "A", "P"]], cap: "D′, E, F, I and P lie on the hyperbola.", ok: eq(dist(P, I), r) && eq(inner(sub(A, D), sub(P, D)), 0) }, 440, 420);
  })();

  PROB["2024-mmaths-individual-4"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0.5, h], B = [0, 0], C = [1, 0], M = [0.5, 0];
    return planeFig({ pts: { A, B, C, M }, polys: [["A B C", DIM, ACCS]], cap: "M is the midpoint of BC.", ok: eq(dist(A, B), 1) }, 380, 350);
  })();

  PROB["2024-mmaths-individual-8"] = (() => {
    const r = 2.5, A = [0, 0], B = [4, 0], x = 4 - Math.sqrt(50), P = [x, r], Q = [x, -r];
    return planeFig({ pts: { A, B, p: P, q: Q }, quiet: ["p", "q"], circles: [[A, 9, DIM, 1.9], [B, 5, ACC, 1.9], [P, r, GLD, 1.9], [Q, r, GLD, 1.9]], cap: "One position. The two equal circles can be larger.", ok: eq(dist(P, B), 5 + r) && dist(P, A) < 9 - r }, 400, 420);
  })();

  PROB["2024-mmaths-individual-12"] = (() => {
    const t = Math.acos((2 * Math.sqrt(3) + Math.sqrt(37)) / 10), Bb = Math.PI / 3 + t, c = 5 * Math.sin(Math.PI / 3 - t) / Math.sin(Math.PI / 3), A = [c * Math.cos(Bb), c * Math.sin(Bb)], B = [0, 0], C = [5, 0], b = mirror(B, A, C), g = mirror(C, A, B), a = lineInt(B, g, C, b), H = lineInt(A, foot(A, B, C), B, foot(B, A, C)), D = lineInt(a, H, B, C);
    return planeFig({ pts: { A, B, C, H, D, a, b, g }, names: { a: "A′", b: "B′", g: "C′" }, polys: [["A B C", DIM, ACCS]], segs: [["a", "g", FNT, 1.6], ["a", "b", FNT, 1.6], ["A", "g", FNT, 1.5], ["A", "b", FNT, 1.5], ["a", "H", GLD, 1.9]], place: { D: [-8, 13] }, cap: "B′ and C′ are the mirror images of B and C.", ok: eq(dist(a, D), 4) }, 480, 440);
  })();

  PROB["2025-mmaths-individual-3"] = (() => {
    const A = [0, 0], B = onC(A, 55, 65), D = [45, 0], C = add(B, D), E = [55, 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "E", DIM, 1.9], ["B", "E", ACC, 1.9]], arcs: [["B", "A", "E", 20, ""], ["B", "E", "C", 26, ""]], lens: [["A", "B", "55", -1, 13], ["B", "C", "45", -1, 12]], cap: "BE cuts the angle ABC in half.", ok: eq(dist(A, E), dist(A, B)) }, 460, 380);
  })();

  // ---- Girls in Math at Yale -------------------------------------------------------------------

  PROB["2019-girls-in-math-at-yale-individual-8"] = (() => {
    const B = [0, 0], A = [0, 3], C = [3.4641, 0], sq = (P, Q) => { const d = sub(Q, P), n = [d[1], -d[0]]; return [P, Q, add(Q, n), add(P, n)]; }, s1 = sq(B, A).map(p => [-p[0], p[1]]), s2 = [B, C, [3.4641, -3.4641], [0, -3.4641]], s3 = sq(C, A), mid = s => mul(add(s[0], s[2]), 0.5), rad = s => dist(s[0], s[1]) / 2, pts = { A, B, C };
    [s1, s2, s3].forEach((s, i) => { pts["p" + i] = s[2]; pts["q" + i] = s[3]; });
    return planeFig({ pts, quiet: ["p0", "q0", "p1", "q1", "p2", "q2"], polys: [["B A p0 q0", DIM], ["B C p1 q1", DIM], ["C A p2 q2", DIM], ["A B C", DIM, ACCS]], circles: [s1, s2, s3].map(s => [mid(s), rad(s), ACC, 1.8]), place: { B: [-10, 14] }, more: at => [txt(at(mid(s1)), "18", DIM, 13), txt(at(mid(s2)), "24", DIM, 13), txt(at(mid(s3)), "?", DIM, 13)], cap: "The numbers are the areas of the circles.", ok: eq(inner(sub(A, B), sub(C, B)), 0) }, 420, 420);
  })();

  PROB["2020-girls-in-math-at-yale-individual-4"] = (() => {
    const O = [0, 0], B = [-4, 0], C = [4, 0], A = onC(O, 4, 54), D = onC(O, 4, -120);
    return planeFig({ pts: { A, B, C, D }, circles: [[O, 4, ACC, 1.9]], segs: [["B", "C", DIM, 1.9], ["A", "B", DIM, 1.9], ["A", "C", DIM, 1.9], ["B", "D", DIM, 1.9], ["C", "D", DIM, 1.9]], arcs: [["B", "C", "A", 34, "27°"]], lens: [["B", "C", "8", 1, 12], ["B", "D", "4", 1, 11]], cap: "AB and CD do not cross.", ok: eq(dist(B, D), 4) }, 380, 380);
  })();

  PROB["2020-girls-in-math-at-yale-individual-8"] = (() => {
    const r = (Math.sqrt(5) - 1) / 2, h = 10, w = r * h, t = r / (1 + r), A = [0, 0], B = [w, 0], C = [w, h], D = [0, h], E = [t * w, 0], F = [0, t * h], G = [w, (1 - 2 * t) * h], H = [(1 - 2 * t) * w, h];
    return planeFig({ pts: { A, B, C, D, E, F, G, H }, polys: [["A B C D", DIM], ["A F E", ACC, ACCS], ["B E G", ACC, ACCS]], segs: [["B", "D", FNT, 1.6], ["G", "H", GLD, 1.9]], cap: "EF and GH are parallel to BD.", ok: eq(dist(A, F), dist(B, E)) && eq(dist(A, E), dist(B, G)) }, 340, 440);
  })();

  PROB["2021-girls-in-math-at-yale-individual-5"] = (() => {
    const A = [-7, 24], T = [7, 24], E = [0, 0], d = Math.atan2(24, 7) / deg, g = Math.acos(0.6) / deg, H = onC(E, 15, d - g), M = onC(E, 15, 180 - d + g);
    return planeFig({ pts: { A, T, H, E, M }, polys: [["A T H E M", DIM, ACCS]], right: [["H", "T", "E"], ["M", "E", "A"]], lens: [["A", "T", "14", -1, 12], ["T", "H", "20", -1, 13], ["H", "E", "15", -1, 13], ["E", "M", "15", -1, 13], ["M", "A", "20", -1, 13]], cap: "", ok: eq(dist(T, H), 20) && eq(dist(A, M), 20) }, 420, 380);
  })();

  PROB["2022-girls-in-math-at-yale-individual-8"] = (() => {
    const x = 0.6, s = Math.sqrt(3), B = [0, 0], A = [0, 1], C = [s, 0], D = [0, 1 - x], E = [s * (1 - x), 0], F = foot(D, A, C);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM], ["D E F", ACC, ACCS]], right: [["D", "E", "F"], ["F", "D", "A"], ["B", "A", "C"]], cap: "One position of D, E and F.", ok: eq(inner(sub(E, D), sub(F, D)), 0) }, 460, 310);
  })();

  PROB["2022-girls-in-math-at-yale-individual-12"] = (() => {
    const B = [0, 0], C = [7, 0], x = (25 + 49 - 64) / 14, A = [x, Math.sqrt(25 - x * x)], O = circumcenterOf(A, B, C), R = dist(O, A), D = onC(O, R, -118), a = dist(D, A), E = add(A, mul(sub(B, A), a / (a + dist(D, B)))), F = add(A, mul(sub(C, A), a / (a + dist(D, C)))), G = lineInt(E, F, B, C), T = secondHit(O, D, G);
    return planeFig({ pts: { A, B, C, D, E, F, G, T }, circles: [[O, R, FNT, 1.7]], polys: [["A B C", DIM, ACCS]], segs: [["D", "E", ACC, 1.7], ["D", "F", ACC, 1.7], ["G", "F", GLD, 1.8], ["G", "C", DIM, 1.7], ["G", "T", GLD, 1.8]], lens: [["A", "B", "5", 1, 11], ["A", "C", "8", -1, 11]], cap: "DE and DF cut the angles ADB and ADC in half.", ok: eq(dist(T, B), dist(T, C)) }, 520, 380);
  })();

  PROB["2023-girls-in-math-at-yale-individual-5"] = (() => {
    const D = [0, 0], C = [8, 0], A = [2, 6], B = [6, 6], F = [4, 0], E = [8, 6], G = lineInt(D, E, A, F), H = lineInt(D, E, B, F), I = lineInt(D, E, B, C);
    return planeFig({ pts: { A, B, C, D, E, F, G, H, I }, polys: [["A B C D", DIM], ["D F G", ACC, ACCS], ["C F H I", ACC, ACCS], ["A G H B", GLD, GLDS]], segs: [["B", "E", DIM, 1.8], ["E", "C", DIM, 1.8], ["D", "E", DIM, 1.8]], right: [["E", "B", "C"]], place: { H: [11, 13], I: [13, 7] }, cap: "", ok: eq(dist(A, F), dist(B, F)) }, 460, 380);
  })();

  PROB["2024-girls-in-math-at-yale-individual-4"] = (() => {
    const O = [0, 0], pts = {}, nm = "ABCDEFGHIJ".split(""); nm.forEach((k, i) => { pts[k] = onC(O, 1, 90 + 36 * i); });
    return planeFig({ pts, circles: [[O, 1, FNT, 1.8]], segs: nm.slice(1).map(k => ["A", k, ACC, 1.6]), cap: "The nine segments from A.", ok: eq(dist(pts.A, pts.F), 2) }, 380, 390);
  })();

  PROB["2024-girls-in-math-at-yale-individual-7"] = (() => {
    const B = [0, 0], C = [6, 0], A = [2.6, 5.4], M = [3, 0], E = mul(add(A, M), 0.5), D = lineInt(B, E, A, C), F = lineInt(C, E, A, B), a1 = add(A, [1, 0]), G = lineInt(B, E, A, a1), H = lineInt(C, E, A, a1);
    return planeFig({ pts: { A, B, C, M, D, E, F, G, H }, polys: [["A B C", DIM, ACCS]], segs: [["A", "M", FNT, 1.6], ["B", "G", ACC, 1.8], ["C", "H", ACC, 1.8], ["H", "G", DIM, 1.7]], place: { A: [0, -11], E: [13, 4] }, cap: "GH is a part of the line ℓ, parallel to BC.", ok: eq(G[1], A[1]) && eq(H[1], A[1]) }, 460, 350);
  })();

  PROB["2025-girls-in-math-at-yale-individual-4"] = (() => {
    const H = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], 7, 60 * i)), V = H[0], S = onC(V, 15, 35);
    return planeFig({ pts: { V, S, a: H[1], b: H[2], c: H[3], d: H[4], e: H[5] }, quiet: ["a", "b", "c", "d", "e"], polys: [["V a b c d e", DIM, ACCS]], segs: [["V", "S", GLD, 2]], place: { V: [4, 15] }, lens: [["V", "S", "15", 1, 13], ["b", "a", "7", -1, 12]], cap: "The leash is tied at V. S is one position of Sarah.", ok: eq(dist(V, H[1]), 7) }, 460, 330);
  })();

  PROB["2026-girls-in-math-at-yale-individual-6"] = (() => {
    const A = [0, 0], B = [40, 0], C = [40, 40], D = [0, 40], E = [1, 0], F = [31, 40], X = [40, 27];
    return planeFig({ pts: { A, B, C, D, E, F, X }, polys: [["A B C D", DIM, ACCS]], segs: [["E", "F", ACC, 1.8], ["E", "X", GLD, 1.8], ["F", "X", GLD, 1.8]], right: [["X", "E", "F"]], place: { A: [-10, 10], E: [6, 15] }, cap: "X is one of the four points.", ok: eq(inner(sub(E, X), sub(F, X)), 0) }, 380, 390);
  })();

  PROB["2026-girls-in-math-at-yale-individual-10"] = (() => {
    const O = [0, 0], B = [-3, -4], C = [3, -4], A = onC(O, 5, 60), M = foot(O, B, C), N = foot(O, A, C), L = foot(O, A, B);
    return planeFig({ pts: { O, A, B, C, M, N, L }, quiet: ["M", "N", "L"], circles: [[O, 5, FNT, 1.8]], polys: [["A B C", DIM, ACCS]], segs: [["O", "M", ACC, 1.8], ["O", "N", ACC, 1.8], ["O", "L", ACC, 1.8]], right: [["M", "O", "C"], ["N", "O", "C"], ["L", "O", "B"]], lens: [["B", "C", "6", 1, 12]], cap: "The three distances from O. The position of A is only an example.", ok: eq(dist(B, C), 6) }, 380, 390);
  })();

  // ---- ARML and ARML Local ---------------------------------------------------------------------

  PROB["2009-arml-individual-4"] = (() => {
    const B = [0, 0], E = [0, 1.55], N = [2.2, 0], k = 1.55 * 2.2 / 3.75, P = [k, k], R = [0, k], S = [k, 0];
    return planeFig({ pts: { B, E, N, P, R, S }, polys: [["B E N", DIM, ACCS]], segs: [["B", "P", ACC, 1.8], ["P", "R", GLD, 1.8], ["P", "S", GLD, 1.8]], right: [["B", "E", "N"], ["R", "P", "E"], ["S", "P", "N"]], lens: [["P", "R", "60", 1, 11]], cap: "BP cuts the right angle in half. Not to scale.", ok: eq(P[0] / 2.2 + P[1] / 1.55, 1) }, 420, 320);
  })();

  PROB["2010-arml-individual-3"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], P = [0.5, h], Q = [1 - h, 0.5], R = [0.5, 1 - h], S = [h, 0.5];
    return planeFig({ pts: { A, B, C, D, P, Q, R, S }, polys: [["A B C D", DIM], ["A B P", FNT], ["B C Q", FNT], ["C D R", FNT], ["D A S", FNT], ["P Q R S", ACC, ACCS]], cap: "", ok: eq(dist(B, P), 1) && eq(dist(C, Q), 1) }, 380, 380);
  })();

  PROB["2010-arml-individual-5"] = (() => {
    const s = Math.sqrt(20), t = Math.sqrt(27);
    return planeFig({ pts: { O: [0, 0], a: [4, s], b: [4, -s], c: [t, 3], d: [-t, 3] }, quiet: ["a", "b", "c", "d"], circles: [[[0, 0], 6, DIM, 1.9]], segs: [["a", "b", ACC, 1.9], ["c", "d", ACC, 1.9]], more: at => [txt(at([4.45, -2.2]), "x = 4", ACC, 12, "start"), txt(at([-3.2, 3.45]), "y = 3", ACC, 12)], cap: "The two lines cut the disk into four regions.", ok: eq(16 + s * s, 36) && eq(9 + t * t, 36) }, 400, 400);
  })();

  PROB["2010-arml-individual-8"] = (() => {
    const t = 1 / Math.sqrt(3), A = [0, 1], B = [0, 0], C = [1, 0], D = [1, 1], E = [0, t], F = [t, 0], G = lineInt(C, E, A, F), I = incenterOf(A, G, E), J = incenterOf(C, G, F);
    return planeFig({ pts: { A, B, C, D, E, F, G, I, J }, polys: [["A B C D", DIM], ["A G E", ACC, ACCS], ["C G F", ACC, ACCS]], segs: [["I", "J", GLD, 1.9]], place: { I: [11, -6], J: [6, -10], G: [12, -6] }, cap: "I and J are the incenters.", ok: eq(G[0], G[1]) }, 400, 400);
  })();

  PROB["2011-arml-individual-2"] = (() => {
    const C = [0, 0], B = [12, 0], A = [0, 5], M = [0, 2.4], T = foot(M, A, B);
    return planeFig({ pts: { A, B, C, M }, polys: [["A B C", DIM, ACCS]], circles: [[M, 2.4, ACC, 1.9]], right: [["C", "A", "B"]], lens: [["B", "C", "12", 1, 12]], cap: "AC = 5. The circle has its center M on AC.", ok: eq(dist(M, T), 2.4) }, 500, 250);
  })();

  PROB["2012-arml-individual-3"] = (() => {
    const O = [0, 0], A = [1, 0], B = onC(O, 1, 60), M = mul(add(A, B), 0.5), P = foot(M, O, A);
    return planeFig({ pts: { O, A, B, M, P }, circles: [[O, 1, FNT, 1.7]], polys: [["M A P", ACC, ACCS]], segs: [["O", "A", DIM, 1.8], ["A", "B", DIM, 1.8]], right: [["P", "M", "O"]], cap: "The chord AB has length 1.", ok: eq(dist(A, B), 1) }, 380, 380);
  })();

  PROB["2012-arml-individual-10"] = (() => {
    const g = 0.42, B = [0, 1], A = onC(B, 1, -90 - 1.5 * g / deg), C = onC(B, 1, -90 + 1.5 * g / deg), D = lineInt(B, onC(B, 1, -90 - 0.5 * g / deg), A, C), E = lineInt(B, onC(B, 1, -90 + 0.5 * g / deg), A, C);
    return planeFig({ pts: { A, B, C, D, E }, quiet: ["E"], polys: [["A B C", DIM, ACCS]], segs: [["B", "D", ACC, 1.8], ["B", "E", FNT, 1.6]], cap: "BD and the gray line cut the angle at B into three equal parts. Not to scale.", ok: eq(dist(B, D), dist(B, E)) }, 420, 340);
  })();

  PROB["2013-arml-individual-2"] = (() => {
    const pts = { a: [0, 0], b: [7, 0], c: [7, 7], d: [0, 7] };
    return planeFig({ pts, quiet: ["a", "b", "c", "d"], polys: [["a b c d", DIM, ACCS]], more: at => [...[1, 2, 3, 4, 5, 6].flatMap(i => [seg(at([i, 0]), at([i, 7]), DIM, 1.4), seg(at([0, i]), at([7, i]), DIM, 1.4)]), poly([[3, 3], [4, 3], [4, 4], [3, 4]].map(at), DIM, 1.8, "var(--bg-card)")], cap: "The bar with the missing center square.", ok: true }, 360, 360);
  })();

  PROB["2013-arml-individual-3"] = (() => {
    const H = [120, 60, 0, -60, -120, 180].map(a => onC([0, 0], 24, a)), n1 = "ABCDEF".split(""), n2 = "GHIJKL".split(""), pts = {};
    n1.forEach((k, i) => { pts[k] = H[i]; }); n2.forEach((k, i) => { pts[k] = add(H[i], [18, 0]); });
    return planeFig({ pts, polys: [["A B C D E F", DIM], ["G H I J K L", ACC], ["G B C D K L", GLD, GLDS]], cap: "The common part is the hexagon GBCDKL.", ok: eq(dist(pts.L, pts.F), 18) }, 500, 380);
  })();

  PROB["2013-arml-individual-8"] = (() => {
    const r = 1 / 3, q = 1 / Math.sqrt(3), arc = Array.from({ length: 91 }, (_, i) => onC([0, 0], 1, 2 * i));
    return planeFig({ pts: { a: [-1, 0], b: [1, 0], t: [0, 1] }, quiet: ["a", "b", "t"], circles: [[[-q, r], r, ACC, 1.8, ACCS], [[q, r], r, ACC, 1.8, ACCS], [[0, 2 * r], r, ACC, 1.8, ACCS]], segs: [["a", "b", DIM, 2]], more: at => [pline(arc.map(at), DIM, 2), dot(at([-q, r]), DIM, 3), dot(at([q, r]), DIM, 3), dot(at([0, 2 * r]), DIM, 3)], cap: "A cut through the top marble and two opposite lower marbles.", ok: eq(Math.hypot(q, r), 1 - r) }, 460, 290);
  })();

  PROB["2016-arml-individual-2"] = (() => {
    const B = [0, 0], C = [5, 0], x = (25 + 9 - 20) / 10, A = [x, Math.sqrt(9 - x * x)], hp = (5 + 3 + Math.sqrt(20)) / 2, P = [hp - 3, 0];
    return planeFig({ pts: { A, B, C, P }, polys: [["A B C", DIM], ["A B P", ACC, ACCS]], cap: "The ant walks from A over B to P and back to A. Not to scale.", ok: eq(dist(A, C), Math.sqrt(20)) }, 440, 300);
  })();

  PROB["2016-arml-individual-6"] = (() => {
    const E = [0, 0], L = [300 / 7, 0], O = [-12, 16], J = [12, 9], S = [12, 0];
    return planeFig({ pts: { L, E, O, J, S }, polys: [["L E O", DIM, ACCS]], segs: [["J", "E", ACC, 1.8], ["J", "S", ACC, 1.8]], right: [["E", "J", "O"], ["S", "J", "L"]], lens: [["J", "S", "9", 1, 11], ["E", "O", "20", 1, 13]], cap: "", ok: eq(inner(J, O), 0) }, 520, 250);
  })();

  PROB["2017-arml-individual-2"] = (() => {
    const h = Math.sqrt(17), A = [5, h], R = [9, h], M = [12, 0], L = [0, 0];
    return planeFig({ pts: { A, R, M, L }, polys: [["A R M L", DIM, ACCS]], segs: [["A", "M", ACC, 1.8]], lens: [["A", "R", "4", -1, 11], ["R", "M", "√26", -1, 15], ["M", "L", "12", -1, 13], ["L", "A", "√42", -1, 16]], cap: "", ok: eq(dist(R, M), Math.sqrt(26)) && eq(dist(L, A), Math.sqrt(42)) }, 460, 260);
  })();

  PROB["2017-arml-individual-8"] = (() => {
    const AB = 149 / 3, AC = Math.sqrt(AB * AB - 289), C = [0, 0], A = [AC, 0], B = [0, 17], E = [0, 140 / 17], F = [3, 0], w = circumcenterOf(A, B, E), r = dist(w, A);
    return planeFig({ pts: { A, B, C, E, F, n: [0, -7] }, quiet: ["n"], circles: [[w, r, FNT, 1.6, "none", true]], polys: [["A B C", DIM, ACCS]], segs: [["A", "E", ACC, 1.8], ["E", "F", GLD, 1.8]], right: [["C", "A", "B"]], lens: [["C", "F", "3", 1, 11]], place: { F: [9, 14], C: [-10, 10] }, cap: "AE cuts the angle at A in half. BC = 17.", ok: eq(dist(w, F), r) }, 520, 330, 44);
  })();

  PROB["2017-arml-individual-10"] = (() => {
    const X = -2.6, Y = 3.6, L = [-2, -1, 0, 1, 2];
    return planeFig({ pts: { a: [X, 0], b: [Y, 0], c: [0, -3.4], d: [0, 2.6] }, quiet: ["a", "b", "c", "d"], segs: [["a", "b", FNT, 1.5], ["c", "d", FNT, 1.5]], more: at => L.flatMap(n => [seg(at([n, n]), at([n + 1, n - 1]), ACC, 2.2), dot(at([n, n]), ACC, 3.5)]), cap: "A part of the graph. The left end of each piece belongs to it, the right end does not.", ok: true }, 420, 400);
  })();

  PROB["2018-arml-individual-6"] = (() => {
    const O = [0, 0], A = onC(O, 1, 90), B = onC(O, 1, 90 + 144 / 1), C = onC(O, 1, 90 - 144), R = onC(O, 1, 90 - 72), M = [0, -1], L = onC(O, 1, 90 + 108);
    return planeFig({ pts: { A, B, C, R, M, L }, circles: [[O, 1, FNT, 1.8]], polys: [["A B C", DIM, ACCS], ["A R M L", GLD]], segs: [["A", "M", ACC, 1.7], ["B", "R", ACC, 1.7], ["C", "L", ACC, 1.7]], cap: "", ok: eq(inner(sub(L, C), sub(A, B)), 0) && eq(dist(A, R), dist(R, C)) }, 400, 400);
  })();

  PROB["2019-arml-individual-1"] = (() => {
    const P = [0, 0], A = [36, 0], U = [36, 25], L = [0, 25], D = [18, 25], E = [0, 15], F = [24, 0];
    return planeFig({ pts: { P, A, U, L, D, E, F }, polys: [["P A U L", DIM], ["A U D E F", ACC, ACCS]], lens: [["P", "A", "36", 1, 26], ["A", "U", "25", 1, 14]], cap: "", ok: eq(dist(P, F), 2 * dist(F, A)) }, 460, 340, 34);
  })();

  PROB["2019-arml-individual-5"] = (() => {
    const A = [0, 0], B = [687, 0], b = 444, a = 888, x = (b * b + 687 * 687 - a * a) / (2 * 687), C = [x, Math.sqrt(b * b - x * x)], D = [229, 0];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["C", "D", ACC, 1.8]], lens: [["A", "D", "229", 1, 12]], cap: "CD cuts the angle at C in half.", ok: eq(dist(C, B), 888) }, 480, 280);
  })();

  PROB["2019-arml-individual-8"] = (() => {
    const q = 6.2, P = [0, 0], X = [3, 0], R = [3, 4], Q = [q, 0], A = add(Q, R), L = sub(Q, R), M = [-3, -4], I = [3, 0.75 * (q - 3)];
    return planeFig({ pts: { A, R, M, L, P, Q, X, I }, polys: [["A R M L", DIM, ACCS]], segs: [["P", "Q", DIM, 1.8], ["R", "X", ACC, 1.8], ["I", "A", GLD, 1.7], ["I", "L", GLD, 1.7]], lens: [["P", "X", "3", 1, 11], ["R", "P", "5", 1, 11]], cap: "RX = 4. The gold segments are equal.", ok: eq(dist(I, A), dist(I, L)) }, 480, 360);
  })();

  PROB["2010-arml-local-individual-10"] = (() => {
    const H6 = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], 1, 120 - 60 * i)), [A, B, C, D, E, F] = H6, H = lineInt(B, C, D, E), w = circumcenterOf(D, F, H);
    return planeFig({ pts: { A, B, C, D, E, F, H, n: [0, -1.45] }, quiet: ["n"], polys: [["A B C D E F", DIM, ACCS]], segs: [["B", "H", DIM, 1.6], ["E", "H", DIM, 1.6]], more: at => [pline(Array.from({ length: 61 }, (_, i) => { const a0 = Math.atan2(F[1] - w[1], F[0] - w[0]) / deg, a1 = Math.atan2(H[1] - w[1], H[0] - w[0]) / deg; return onC(w, dist(w, F), a0 - 4 + (a1 - a0 + 8) * i / 60); }).map(at), ACC, 1.9)], cap: "A part of the circle through F, D and H.", ok: eq(dist(w, H), Math.sqrt(7)) }, 440, 340);
  })();

  PROB["2011-arml-local-individual-8"] = (() => {
    const t = Math.tan(15 * deg), A = [0, 0], B = [1, 0], C = [1, 1], D = [0, 1], E = [1, t], F = [t, 1];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM], ["A E F", ACC, ACCS]], cap: "", ok: eq(dist(A, E), dist(E, F)) }, 340, 340);
  })();

  PROB["2012-arml-local-individual-2"] = (() => {
    const A = [0, 0], B = [12, 0], C = [12, 6], D = [0, 6], R = [4, 0], S = [8, 0];
    return planeFig({ pts: { A, B, C, D, R, S }, polys: [["A B C D", DIM, ACCS]], segs: [["C", "R", ACC, 1.8], ["C", "S", ACC, 1.8]], lens: [["C", "R", "10", -1, 12], ["C", "S", "2√13", -1, 20]], cap: "", ok: eq(dist(C, R), 10) }, 460, 280);
  })();

  PROB["2012-arml-local-individual-6"] = (() => {
    const a = 62, h = 1 / Math.tan(a / 2 * deg), k = 1 / Math.tan(a * deg), A = [0, h], R = [1, 0], L = [-1, 0], M = [0, -k];
    return planeFig({ pts: { A, R, M, L }, polys: [["A R M L", DIM, ACCS]], segs: [["R", "L", ACC, 1.8]], cap: "The shape of the quadrilateral. Not to scale.", ok: eq(dist(A, R), dist(A, L)) }, 360, 360);
  })();

  PROB["2012-arml-local-individual-10"] = (() => {
    const R = 16.527276958363924, an = c => 2 * Math.asin(c / 2 / R) / deg, O = [0, 0], A = onC(O, R, 200), B = onC(O, R, 200 + an(12)), C = onC(O, R, 200 + 360 - an(64 / 3) - an(8)), D = onC(O, R, 200 - an(64 / 3)), E = onC(O, R, 165);
    return planeFig({ pts: { A, B, C, D, E }, circles: [[O, R, FNT, 1.7]], polys: [["A B C D E", DIM, ACCS]], segs: [["A", "C", ACC, 1.7], ["B", "D", ACC, 1.7]], lens: [["A", "B", "12", 1, 12], ["B", "C", "32", 1, 13], ["C", "D", "8", 1, 12]], cap: "One position of E. BD cuts AC in half.", ok: Math.abs(dist(B, C) - 32) < 1e-6 && Math.abs(dist(mul(add(A, C), 0.5), foot(mul(add(A, C), 0.5), B, D))) < 1e-6 }, 420, 420);
  })();

  PROB["2013-arml-local-individual-6"] = (() => {
    const a = Math.acos(-1 / 3), b = (Math.PI - a) * 0.45, c = Math.PI - a - b, B = [0, 0], C = [Math.sin(a), 0], A = [Math.sin(c) * Math.cos(b), Math.sin(c) * Math.sin(b)], D = [Math.sin(c) ** 2 / Math.sin(a), 0], E = [Math.sin(a) - Math.sin(b) ** 2 / Math.sin(a), 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 1.8], ["A", "E", ACC, 1.8]], cap: "The case of an obtuse angle at A.", ok: eq(inner(sub(D, A), sub(E, A)) / dist(D, A) / dist(E, A), 7 / 9) }, 480, 240);
  })();

  PROB["2014-arml-local-individual-8"] = (() => {
    const E = [0, 0], A = [-13, 0], B = [13, 0], x = 13 - 100 / 26, C = [x, Math.sqrt(169 - x * x)], D = [91 / 17, 0];
    return planeFig({ pts: { A, B, C, D, E }, circles: [[E, 13, FNT, 1.8]], polys: [["A B C", DIM, ACCS]], segs: [["C", "D", ACC, 1.8]], lens: [["B", "C", "10", 1, 13], ["A", "E", "13", 1, 13]], cap: "CD cuts the angle ACB in half.", ok: eq(dist(B, C), 10) }, 380, 390);
  })();

  PROB["2014-arml-local-individual-10"] = (() => {
    const s = Math.sqrt(3), M = [0, 0], A = [3, 0], T = [3, 1], H = [0, 1], E = [1.5, 1 + 1.5 * s], U = [s / 2, 0.5];
    return planeFig({ pts: { M, A, T, H, E, U }, polys: [["M A T H", DIM], ["T H E", ACC, ACCS], ["H U M", ACC, ACCS]], segs: [["U", "A", GLD, 1.7], ["U", "E", GLD, 1.7], ["A", "E", GLD, 1.7]], cap: "One of the four possible positions.", ok: eq(dist(T, E), 3) && eq(dist(H, U), 1) }, 400, 420);
  })();

  // ---- BmMT ------------------------------------------------------------------------------------

  PROB["2025-bmmt-individual-18"] = (() => {
    const v = k => onC([0, 0], 12, 120 - 60 * k), A = v(0), B = v(1), C = v(2), D = v(3), E = v(4), F = v(5), P = add(B, mul(sub(F, B), 0.75)), Q = lineInt(C, P, F, A);
    return planeFig({ pts: { A, B, C, D, E, F, P, Q }, polys: [["A B C D E F", DIM]], segs: [["B", "F", ACC, 1.8], ["C", "Q", GLD, 1.8]], place: { P: [4, 16] }, cap: "P lies on BF with BP = 3PF.", ok: eq(dist(B, P), 3 * dist(P, F)) }, 420, 390);
  })();

  PROB["2025-bmmt-individual-online-18"] = (() => {
    const v = k => onC([0, 0], 20, 120 - 60 * k), A = v(0), B = v(1), C = v(2), D = v(3), E = v(4), F = v(5), P = add(B, mul(sub(F, B), 5 / 7)), Q = lineInt(C, P, F, A);
    return planeFig({ pts: { A, B, C, D, E, F, P, Q }, polys: [["A B C D E F", DIM]], segs: [["B", "F", ACC, 1.8], ["C", "Q", GLD, 1.8]], place: { P: [4, 16] }, cap: "P lies on BF with BP : PF = 5 : 2.", ok: eq(2 * dist(B, P), 5 * dist(P, F)) }, 420, 390);
  })();

  PROB["2025-bmmt-individual-online-11"] = (() => {
    const C = [0, 0], A = [0, 11], B = [-6, 0], D = [121 / 6, 0], O = mul(add(A, B), 0.5);
    return planeFig({ pts: { A, B, C, D }, circles: [[O, dist(O, A), DIM, 1.8]], polys: [["A C D", ACC, ACCS]], segs: [["B", "C", DIM, 1.7]], right: [["C", "A", "D"]], lens: [["A", "C", "11", 1, 12], ["B", "C", "6", -1, 13]], place: { C: [8, 16] }, cap: "AD touches the circle at A.", ok: eq(inner(sub(A, O), sub(D, A)), 0) }, 520, 340);
  })();

  PROB["2024-bmmt-individual-10"] = (() => {
    const B = [0, 0], C = [5, 0], t = Math.PI / 180, a = 55 * t, c = 85 * t, A = lineInt(B, [Math.cos(a), Math.sin(a)], C, [5 - Math.cos(c), Math.sin(c)]), E = add(A, mul(sub(C, A), dist(A, B) / 2 / Math.cos(40 * t) / dist(A, C))), D = add(A, mul(sub(B, A), dist(A, E) / dist(A, C)));
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["D", "E", ACC, 1.8], ["B", "E", GLD, 1.8]], arcs: [["D", "B", "E", 16, "125°"], ["C", "A", "B", 18, "85°"]], cap: "DE is parallel to BC, and AE = BE.", ok: eq(dist(A, E), dist(B, E)) }, 420, 420);
  })();

  PROB["2024-bmmt-individual-18"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0, 0], B = [1, 0], C = [0.5, h], O = [0.5, h / 3], r = 0.13, m = 1 / Math.sqrt(3) - 3 * r, p = mul([h, 0.5], 2 * r), q = [1 - p[0], p[1]], s = [0.5, h - 2 * r];
    return planeFig({ pts: { A, B, C }, polys: [["A B C", DIM]], circles: [[p, r, ACC, 1.8, ACCS], [q, r, ACC, 1.8, ACCS], [s, r, ACC, 1.8, ACCS], [O, m, GLD, 1.8, GLDS]], more: at => [txt(at([0.5, h / 3 - 0.02]), "Oₘ", GLD, 13)], cap: "One position. The size of the circles can change.", ok: eq(dist(O, p), r + m) }, 440, 400);
  })();

  PROB["2023-bmmt-individual-20"] = (() => {
    const R = 1 / Math.sin(Math.PI / 8), cs = [0, 1, 2, 3, 4, 5, 6, 7].map(k => onC([0, 0], R, 22.5 + 45 * k));
    return planeFig({ pts: { C: [0, 0] }, quiet: ["C"], circles: [...cs.map(c => [c, 1, DIM, 1.8]), [[0, 0], R - 1, ACC, 1.9, ACCS]], more: at => [txt(at([0, -0.08]), "C", ACC, 15)], cap: "", ok: eq(dist(cs[0], cs[1]), 2) }, 400, 400);
  })();

  PROB["2021-bmmt-individual-8"] = (() => {
    const B = [0, 0], C = [6, 0], D = [6, 6], A = [0, 6], E = [3, 0], F = lineInt(A, C, D, E);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM], ["A B E F", ACC, ACCS]], segs: [["A", "C", DIM, 1.6], ["D", "E", DIM, 1.6]], place: { F: [14, 0] }, cap: "E is the midpoint of BC. The square has area 36.", ok: eq(F[0], 4) }, 400, 400);
  })();

  PROB["2021-bmmt-individual-14"] = (() => {
    const B = [0, 0], D = [3, 0], C = [4, 0], A = [1.5, 1.5 * Math.sqrt(3)];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B D", ACC, ACCS], ["A D C", GLD, GLDS]], cap: "ABD is equilateral.", ok: eq(dist(A, D), 3) }, 440, 330);
  })();

  PROB["2018-bmmt-individual-4"] = (() => {
    const s = [[0, 0], [0, 6], [4, 0]], u = [[7, 0], [7, 9], [13, 0]];
    return planeFig({ pts: { a: s[0], b: s[1], c: s[2], d: u[0], e: u[1], f: u[2] }, quiet: ["a", "b", "c", "d", "e", "f"], polys: [["a b c", FNT, ACCS], ["d e f", FNT, GLDS]], segs: [["a", "b", ACC, 2.4], ["d", "e", GLD, 2.4]], right: [["a", "b", "c"], ["d", "e", "f"]], lens: [["a", "b", "6 ft", 1, 18], ["a", "c", "4 ft", -1, 14], ["d", "f", "6 ft", -1, 14], ["d", "e", "?", 1, 12]], cap: "Heights and shadows at the same time", ok: eq(6 / 4, 9 / 6) }, 480, 320);
  })();

  PROB["2015-bmmt-individual-11"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0, 0], B = [1, 0], C = [0.5, h], arc = (O, a) => Array.from({ length: 31 }, (_, i) => onC(O, 1, a + 2 * i)), out = [...arc(A, 0), ...arc(B, 120), ...arc(C, 240)], O = [1.9, 0.42];
    return planeFig({ pts: { A, B, C }, polys: [], circles: [[O, 0.5, DIM, 1.9]], more: at => [poly(out.map(at), ACC, 1.9, ACCS), poly([A, B, C].map(at), DIM, 1.5, "none"), dot(at(A)), dot(at(B)), dot(at(C)), seg(at([1.4, 0.42]), at([2.4, 0.42]), GLD, 1.6)], place: { A: [-10, 4], B: [10, 4], C: [0, -12] }, cap: "Each arc has its center at the opposite corner. AB equals the diameter of the circle.", ok: eq(dist(A, C), 1) }, 540, 300);
  })();

  PROB["2015-bmmt-individual-13"] = (() => {
    const q = Math.sqrt(2), A = [0, 4 * q], B = [4 * q, 4 * q], C = [4 * q, 0], D = [0, 0], P = [3.6, 4.5];
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM]], segs: [["P", "A", ACC, 1.7], ["P", "B", ACC, 1.7], ["P", "C", GLD, 1.7], ["P", "D", ACC, 1.7]], lens: [["A", "P", "5", -1, 11], ["P", "D", "7", -1, 11], ["P", "C", "?", 1, 11]], place: { P: [-10, -12] }, cap: "PB = 1. Not to scale.", ok: eq(dist(A, B), dist(B, C)) }, 380, 380);
  })();

  PROB["2014-bmmt-individual-7"] = (() => {
    const q = 2 * Math.sqrt(2), C = [0, 0], B = [0, 4], D = [4, 0], E = [4 + q, q], A = [4.6, 6.2];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D E", DIM, ACCS]], segs: [["B", "E", GLD, 1.9]], right: [["C", "B", "D"]], arcs: [["D", "C", "E", 18, "135°"]], lens: [["B", "C", "4", 1, 12], ["C", "D", "4", 1, 13], ["D", "E", "4", 1, 13]], cap: "The position of A is not given.", ok: eq(dist(D, E), 4) }, 420, 390);
  })();

  PROB["2014-bmmt-individual-9"] = (() => {
    const A = [-1, 5], B = [3, 8], C = [3, -1], D = [-1, -2];
    return planeFig({ pts: { a: A, b: B, c: C, d: D, x: [-3.4, 0], X: [5.4, 0], y: [0, -3], Y: [0, 9] }, quiet: ["a", "b", "c", "d", "x", "X", "y", "Y"], more: at => [seg(at([-3.4, 0]), at([5.4, 0]), FNT, 1.4), seg(at([0, -3]), at([0, 9]), FNT, 1.4), poly([A, B, C, D].map(at), ACC, 1.9, ACCS), ...[A, B, C, D].map(p => dot(at(p))), txt(at([-2.1, 5.2]), "(−1, 5)", DIM, 12), txt(at([4, 8.1]), "(3, 8)", DIM, 12), txt(at([4.2, -1.3]), "(3, −1)", DIM, 12), txt(at([-2.3, -2.2]), "(−1, −2)", DIM, 12)], cap: "", ok: eq(A[0], D[0]) && eq(B[0], C[0]) }, 380, 470);
  })();

  PROB["2014-bmmt-individual-14"] = (() => {
    const v = k => onC([0, 0], 6, 120 - 60 * k), A = v(0), B = v(1), C = v(2), D = v(3), E = v(4), F = v(5), O = [0, 0];
    return planeFig({ pts: { A, B, C, D, E, F, O }, polys: [["A B O D E", ACC, ACCS], ["A B C D E F", DIM]], place: { O: [14, 0] }, cap: "The pentagon ABODE is blue. AB = 6.", ok: eq(dist(A, B), 6) }, 420, 400);
  })();

  PROB["2014-bmmt-individual-17"] = (() => {
    const W = 440, H = 300, cx = 220, k = 20, y0 = 130, y1 = y0 + 3 * k * 1.5, R = 8 * k, r = 4 * k, e = 0.2;
    const el = (y, a) => `<ellipse cx="${cx}" cy="${y}" rx="${a}" ry="${a * e}" fill="none" stroke="${DIM}" stroke-width="1.8"/>`;
    return wrap(W, H, [poly([[cx - r, y0], [cx + r, y0], [cx + R, y1], [cx - R, y1]], "none", 0, ACCS), el(y0, r), el(y1, R), seg([cx - r, y0], [cx - R, y1], DIM, 1.8), seg([cx + r, y0], [cx + R, y1], DIM, 1.8), seg([cx, y0], [cx + r, y0], ACC, 1.8), seg([cx, y1], [cx + R, y1], ACC, 1.8), seg([cx, y0], [cx, y1], GLD, 1.8), txt([cx + r / 2, y0 + 11], "4", ACC, 13), txt([cx + R / 2, y1 - 7], "8", ACC, 13), txt([cx - 12, (y0 + y1) / 2 + 4], "3", GLD, 13), cap(W, H, "The frustum. The heights are stretched a little." + MM(eq(R, 2 * r)))]);
  })();

  PROB["2014-bmmt-individual-18"] = (() => {
    const A = [2, -1], B = [3, 6], C = [6, 10], D = [5, -2];
    return planeFig({ pts: { A, B, C, D, x: [0, 0], X: [8, 0], y: [0, -3], Y: [0, 11] }, quiet: ["x", "X", "y", "Y"], segs: [["x", "X", FNT, 1.4], ["y", "Y", FNT, 1.4], ["A", "C", GLD, 1.7], ["B", "D", GLD, 1.7]], polys: [["A B C D", DIM, ACCS]], cap: "The quadrilateral with its two diagonals", ok: true }, 340, 470);
  })();

  PROB["2013-bmmt-individual-11"] = (() => {
    const B = [0, 0], C = [10, 0], A = [3.6, 4.8], D = [3.6, 0];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", GLD, 1.8]], right: [["A", "B", "C"], ["D", "A", "C"]], lens: [["A", "B", "6", 1, 12], ["A", "C", "8", -1, 12]], cap: "", ok: eq(dist(A, B), 6) && eq(dist(A, C), 8) }, 480, 290);
  })();

  PROB["2013-bmmt-individual-17"] = (() => {
    const B = [0, 0], C = [4, 0], M = [2, 0], A = [1, Math.sqrt(3)];
    return planeFig({ pts: { A, B, C, M }, polys: [["A B C", DIM, ACCS]], segs: [["A", "M", GLD, 1.8]], arcs: [["C", "A", "B", 30, "30°"]], lens: [["B", "M", "2", 1, 13], ["M", "C", "2", 1, 13], ["A", "M", "2", -1, 11]], cap: "", ok: eq(dist(A, M), 2) }, 460, 270);
  })();

  PROB["2012-bmmt-individual-1"] = (() => {
    const P = [0, 9], Q = [4, 0];
    return planeFig({ pts: { p: P, q: Q, x: [-4, 0], X: [7, 0], y: [0, -2], Y: [0, 11], u: [-0.6, 10.35], w: [4.7, -1.575] }, quiet: ["p", "q", "x", "X", "y", "Y", "u", "w"], more: at => [seg(at([-4, 0]), at([7, 0]), FNT, 1.4), seg(at([0, -2]), at([0, 11]), FNT, 1.4), seg(at([-0.6, 10.35]), at([4.7, -1.575]), ACC, 2), dot(at(P)), dot(at(Q)), txt(at([-1.6, 8.7]), "(0, 9)", DIM, 13), txt(at([5.4, 0.6]), "(4, 0)", DIM, 13)], cap: "The graph of x/4 + y/9 = 1", ok: eq(10.35, 9 + 0.6 * 9 / 4) }, 380, 420);
  })();

  PROB["2012-bmmt-individual-19"] = (() => {
    const t = Math.PI / 180, D = [37 * Math.cos(110 * t), -37 * Math.sin(110 * t)], A = [0, 0], B = [13, 0], C = add(B, D), F = [D[1] / Math.tan(-55 * t), D[1]], E = [D[1] / Math.tan(-145 * t), D[1]];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM, ACCS]], segs: [["E", "F", FNT, 1.6], ["A", "E", GLD, 1.8], ["A", "F", ACC, 1.8]], lens: [["A", "B", "13", -1, 12], ["B", "C", "37", -1, 14]], place: { D: [0, 17], C: [0, 17] }, cap: "k is the line AE, and l is the line AF.", ok: true }, 520, 330);
  })();

  // ---- MBMT 2022 to 2026 ------------------------------------------------------------------------

  PROB["2026-mbmt-lower-geometry-4"] = (() => {
    const A = [0, 3], B = [3, 3], C = [3, 0], D = [0, 0], E = [3, 1], F = [2, 0];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM], ["A E F", ACC, ACCS]], lens: [["A", "D", "3", 1, 12], ["C", "E", "1", -1, 11], ["C", "F", "1", 1, 13]], cap: "", ok: eq(dist(C, E), 1) && eq(dist(C, F), 1) }, 380, 370);
  })();

  PROB["2026-mbmt-lower-geometry-5"] = (() => {
    const B = [-6.5, 0], D = [6.5, 0], x = 6.5 - 25 / 13, S = [x, Math.sqrt(42.25 - x * x)];
    return planeFig({ pts: { B, D, S }, circles: [[[0, 0], 6.5, DIM, 1.8]], polys: [], segs: [["B", "D", DIM, 1.8], ["B", "S", ACC, 1.9], ["S", "D", ACC, 1.9]], lens: [["B", "D", "13", 1, 13], ["S", "D", "5", 1, 11]], cap: "BD is a diameter.", ok: eq(dist(S, D), 5) }, 390, 400);
  })();

  PROB["2026-mbmt-lower-geometry-6"] = PROB["2026-mbmt-upper-geometry-4"] = (() => {
    const v = [0, 1, 2, 3, 4, 5].map(k => onC([0, 0], 2, 60 * k)), out = [];
    v.forEach((p, k) => { for (let i = 0; i <= 24; i++) out.push(onC(p, 1, 60 * k - 120 + 10 * i)); });
    return planeFig({ pts: { a: v[0], b: v[1], c: v[2], d: v[3], e: v[4], f: v[5], p: [3, 0], q: [-3, 0], r: [0, 2.75], s: [0, -2.75] }, quiet: ["a", "b", "c", "d", "e", "f", "p", "q", "r", "s"], more: at => [poly(out.map(at), ACC, 2, ACCS), poly(v.map(at), DIM, 1.8, "var(--bg-card)"), ...v.map(p => dot(at(p)))], cap: "The hexagon has side 2, and the circles have radius 1.", ok: eq(dist(v[0], v[1]), 2) }, 400, 400);
  })();

  PROB["2026-mbmt-lower-geometry-7"] = PROB["2026-mbmt-upper-geometry-5"] = (() => {
    const turn = (p, d) => { const t = d * Math.PI / 180; return [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)]; };
    const B = [0, 0], C = [1, 0], A = [0.5, Math.sqrt(3) / 2], D = add(C, turn([1, 0], -72)), E = add(D, turn([1, 0], -144)), F = add(E, turn([1, 0], -216));
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["B C D E F", DIM, ACCS], ["A B C", DIM, GLDS]], segs: [["A", "D", ACC, 1.8], ["A", "F", ACC, 1.8]], cap: "All sides of the triangle and the pentagon have length 1.", ok: eq(dist(F, B), 1) }, 400, 450);
  })();

  PROB["2026-mbmt-lower-geometry-8"] = PROB["2026-mbmt-upper-geometry-6"] = (() => {
    const A = [0, 0], C = [17, 0], x = (256 + 289 - 289) / 34, y = Math.sqrt(256 - x * x), B = [x, y], P = [x, -y];
    return planeFig({ pts: { A, B, C, P, x: [x, 0] }, quiet: ["x"], polys: [["P A B C", DIM, ACCS]], segs: [["A", "C", GLD, 1.8], ["P", "B", ACC, 1.8]], right: [["x", "C", "B"]], lens: [["A", "B", "16", 1, 13], ["A", "P", "16", -1, 13], ["P", "C", "17", -1, 13], ["A", "C", "17", 1, 10]], cap: "AC is perpendicular to PB.", ok: eq(dist(A, B), 16) }, 420, 480);
  })();

  PROB["2026-mbmt-upper-geometry-3"] = (() => {
    const h = 3 * Math.sqrt(3), A = [0, 3], B = [h, 0], C = [0, -3], D = [-h, 0];
    return planeFig({ pts: { a: A, b: B, c: C, d: D }, quiet: ["a", "b", "c", "d"], polys: [["a b c d", DIM, ACCS]], segs: [["a", "c", GLD, 1.8]], lens: [["a", "b", "6", 1, 12], ["a", "c", "6", -1, 11]], cap: "", ok: eq(dist(A, B), 6) }, 440, 290);
  })();

  PROB["2026-mbmt-upper-geometry-7"] = (() => {
    const A = [0, 0], B = [4, 0], C = [4, 4], D = [0, 4], M = [4, 3], r = 4 / 3, P = [r, 4 - r];
    return planeFig({ pts: { A, B, C, D, M }, polys: [["A B C D", DIM]], segs: [["A", "M", ACC, 1.8]], circles: [[P, r, GLD, 1.9, GLDS]], lens: [["A", "B", "4", 1, 13], ["C", "M", "1", 1, 12]], more: at => [txt(at([r, 4 - r - 0.08]), "ω", GLD, 16)], cap: "", ok: eq(Math.abs(3 * P[0] - 4 * P[1]) / 5, r) }, 380, 390);
  })();

  PROB["2026-mbmt-upper-geometry-8"] = (() => {
    const A = [0, 0], B = [5, 0], C = [4, 4 * Math.sqrt(3)], O = circumcenterOf(A, B, C), O1 = sub(mul(B, 2), O), O2 = sub(mul(C, 2), O), R = dist(O, A);
    return planeFig({ pts: { A, B, C, O, X: O1, Y: O2 }, names: { X: "O₁", Y: "O₂" }, circles: [[O, R, DIM, 1.8]], polys: [["A B C", ACC, ACCS]], segs: [["O", "X", FNT, 1.5], ["O", "Y", FNT, 1.5], ["X", "Y", GLD, 1.8]], place: { B: [12, 4], C: [-16, 0], X: [12, 12] }, cap: "One of the two possible positions", ok: eq(R, Math.abs((O2[0] - O1[0]) * (O[1] - O1[1]) - (O2[1] - O1[1]) * (O[0] - O1[0])) / dist(O1, O2)) }, 430, 430);
  })();

  PROB["2025-mbmt-lower-geometry-2"] = PROB["2025-mbmt-upper-geometry-1"] = (() => {
    const A = [-1, 0], W = [1, 0], T = [0, 1];
    return planeFig({ pts: { A, W, T }, circles: [[[0, 0], 1, DIM, 1.8]], polys: [["A W T", ACC, ACCS]], cap: "AW is a diameter, and TA = TW.", ok: eq(dist(T, A), dist(T, W)) }, 340, 360);
  })();

  PROB["2025-mbmt-lower-geometry-4"] = PROB["2025-mbmt-upper-geometry-3"] = (() => {
    const A = [0, 0], B = [4.6, -0.6], C = [5.4, 2.8], D = [1, 3.4];
    return planeFig({ pts: { a: A, b: B, c: C, d: D }, quiet: ["a", "b", "c", "d"], polys: [["a b c d", DIM, ACCS]], segs: [["a", "c", ACC, 1.8], ["b", "d", GLD, 1.8]], cap: "A convex quadrilateral with its two diagonals", ok: true }, 420, 330);
  })();

  PROB["2025-mbmt-lower-geometry-5"] = PROB["2025-mbmt-upper-geometry-4"] = (() => {
    const W = 400, H = 360, k = 52, o = [70, 285], P = (x, y, z) => [o[0] + k * (x + 0.45 * y), o[1] - k * (z + 0.32 * y)], a = 3, b = 2, c = 4;
    const v = (x, y, z) => P(x * a, y * b, z * c), s = (p, q, col, w, d) => seg(p, q, col, w, d);
    const L = P(0, b / 2, c / 2), R = P(a, b / 2, c / 2), F = P(a / 2, 0, c / 2), K = P(a / 2, b, c / 2), T = P(a / 2, b / 2, c), U = P(a / 2, b / 2, 0);
    const box = [[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 0, 0], [0, 0, 1]], [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 0, 1], [1, 0, 1]], [[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]], [[0, 1, 1], [0, 0, 1]]], hid = [[[0, 0, 0], [0, 1, 0]], [[0, 1, 0], [1, 1, 0]], [[0, 1, 0], [0, 1, 1]]];
    return wrap(W, H, [poly([T, L, U, R], "none", 0, ACCS), ...hid.map(([p, q]) => s(v(...p), v(...q), FNT, 1.2)), ...box.map(([p, q]) => s(v(...p), v(...q), DIM, 1.7)), ...[[L, K], [K, R], [K, T], [K, U]].map(([p, q]) => s(p, q, ACC, 1)), ...[[L, F], [F, R], [T, L], [T, R], [T, F], [U, L], [U, R], [U, F]].map(([p, q]) => s(p, q, ACC, 2)), txt(add(mul(add(v(0, 0, 0), v(1, 0, 0)), 0.5), [0, 18]), "3", DIM, 13), txt(add(mul(add(v(0, 0, 0), v(0, 0, 1)), 0.5), [-12, 4]), "4", DIM, 13), txt(add(mul(add(v(1, 0, 0), v(1, 1, 0)), 0.5), [12, 12]), "2", DIM, 13), cap(W, H, "The six corners are the centers of the faces." + MM(eq(a * b * c, 24)))]);
  })();

  PROB["2025-mbmt-lower-geometry-6"] = (() => {
    const A = [0, 1], B = [2, 1], C = [2, 0], D = [0, 0], E = [1, 1], F = [1, 0], arc = (O, a, b) => Array.from({ length: 31 }, (_, i) => onC(O, 1, a + (b - a) * i / 30));
    return planeFig({ pts: { A, B, C, D, E, F }, more: at => [poly([...arc(D, 90, 0), ...arc(F, 0, 90)].map(at), ACC, 2, ACCS), poly([A, B, C, D].map(at), DIM, 1.7, "none"), ...[A, B, C, D, E, F].map(p => dot(at(p)))], lens: [["A", "D", "1", 1, 12]], place: { D: [0, 18], F: [0, 18], C: [0, 18] }, cap: "The region is blue.", ok: eq(dist(D, F), 1) }, 460, 290);
  })();

  PROB["2025-mbmt-lower-geometry-7"] = PROB["2025-mbmt-upper-geometry-5"] = (() => {
    const O = [0, 0], P = [21, 0], K = [15, 8], L = [15, -8];
    return planeFig({ pts: { O, P, K, L }, circles: [[O, 17, DIM, 1.8], [P, 10, ACC, 1.8]], segs: [["K", "L", GLD, 1.9], ["O", "P", FNT, 1.6]], names: { K: "", L: "", O: "O", P: "(21, 0)" }, place: { P: [4, 17] }, cap: "One of the two possible positions. The gold chord has length 16.", ok: eq(dist(O, K), 17) && eq(dist(P, K), 10) }, 500, 400);
  })();

  PROB["2025-mbmt-lower-geometry-8"] = PROB["2025-mbmt-upper-geometry-6"] = (() => {
    const Y = [0, 0], O = [10, 0], N = [10, 10], G = [0, 10], A = [5, 0], B = [5, 10], C = [2.5, 5], D = [7.5, 5];
    return planeFig({ pts: { Y, O, N, G, A, B, C, D }, polys: [["Y O N G", DIM], ["A D B C", ACC, ACCS]], segs: [["Y", "B", DIM, 1.5], ["G", "A", DIM, 1.5], ["N", "A", DIM, 1.5], ["O", "B", DIM, 1.5]], circles: [[[5, 5], Math.sqrt(5), GLD, 1.9]], cap: "", ok: eq(dist(C, D), 5) }, 380, 390);
  })();

  PROB["2024-mbmt-lower-geometry-2"] = PROB["2024-mbmt-upper-geometry-1"] = (() => {
    const S = [0, 0], N = [0, 6], T = [-8, 6];
    return planeFig({ pts: { s: S, n: N, t: T }, quiet: ["s", "n", "t"], segs: [["s", "n", ACC, 2.2], ["n", "t", ACC, 2.2], ["s", "t", GLD, 2.2]], right: [["n", "s", "t"]], more: at => [dot(at(S)), dot(at(N)), dot(at(T)), txt([at(S)[0] + 24, at(S)[1] + 4], "start", DIM, 13), txt([at(T)[0] - 4, at(T)[1] - 10], "school", DIM, 13)], lens: [["s", "n", "6", -1, 12], ["n", "t", "8", -1, 12]], cap: "Betty: blue. August: gold.", ok: eq(dist(S, N), 6) }, 460, 350, 40);
  })();

  PROB["2024-mbmt-lower-geometry-6"] = PROB["2024-mbmt-upper-geometry-3"] = (() => {
    const X = [0, 0], Y = [10, 0], Z = [2.5, 2.5 * Math.sqrt(3)];
    return planeFig({ pts: { X, Y, Z }, polys: [["X Y Z", DIM, ACCS]], arcs: [["X", "Y", "Z", 24, "60°"]], lens: [["X", "Y", "10", 1, 14], ["X", "Z", "5", 1, 12]], cap: "One way to name the vertices", ok: eq(dist(X, Z), 5) }, 460, 260);
  })();

  PROB["2024-mbmt-upper-geometry-5"] = (() => {
    const P = [0, 0], Q = [1, 0], arc = (O, a, b) => Array.from({ length: 49 }, (_, i) => onC(O, 1, a + (b - a) * i / 48));
    return planeFig({ pts: { P, Q, x: [-1.02, -1], y: [2.02, 1] }, quiet: ["x", "y"], names: { P: "(0, 0)", Q: "(1, 0)" }, more: at => [poly([...arc(P, 60, 300), ...arc(Q, -120, 120)].map(at), ACC, 2, ACCS), dot(at(P)), dot(at(Q))], place: { P: [0, 18], Q: [0, 18] }, cap: "The region is blue.", ok: true }, 460, 350);
  })();

  PROB["2024-mbmt-upper-geometry-7"] = (() => {
    const O = [0, 0], R = 3, P = [-5.2, -2.2], C = onC(O, R, 20), B = secondHit(O, C, P), d = dist(O, P), t = Math.atan2(P[1], P[0]) * 180 / Math.PI, A = onC(O, R, t - Math.acos(R / d) * 180 / Math.PI);
    return planeFig({ pts: { P, A, B, C }, circles: [[O, R, DIM, 1.8]], polys: [["P A C", ACC, ACCS]], segs: [["A", "B", GLD, 1.8]], cap: "PA touches the circle at A. One position.", ok: eq(dist(P, A) ** 2, dist(P, B) * dist(P, C)) }, 460, 380);
  })();

  PROB["2024-mbmt-upper-geometry-8"] = (() => {
    const B = [0, 0], C = [7, 0], x = (25 + 49 - 36) / 14, A = [x, Math.sqrt(25 - x * x)], O = circumcenterOf(A, B, C), b = sub(mul(O, 2), B);
    return planeFig({ pts: { A, B, C, O, b }, names: { b: "B′" }, circles: [[O, dist(O, A), DIM, 1.8]], polys: [["A B C", DIM, ACCS]], segs: [["B", "b", GLD, 1.8], ["b", "C", ACC, 2]], lens: [["A", "B", "5", 1, 12], ["B", "C", "7", 1, 13], ["A", "C", "6", -1, 11]], place: { O: [2, 17] }, cap: "", ok: eq(dist(A, C), 6) && eq(dist(O, b), dist(O, A)) }, 420, 410);
  })();

  PROB["2023-mbmt-lower-geometry-5"] = (() => {
    const s = [[2, 2], [-2, 2], [-2, -2], [2, -2]];
    return planeFig({ pts: { a: s[0], b: s[1], c: s[2], d: s[3] }, quiet: ["a", "b", "c", "d"], circles: [[[0, 0], 2 * Math.sqrt(2), DIM, 1.8]], polys: [["a b c d", ACC, ACCS]], lens: [["c", "d", "4", -1, 12]], cap: "", ok: eq(dist(s[0], s[1]), 4) }, 340, 340);
  })();

  PROB["2023-mbmt-lower-geometry-6"] = PROB["2023-mbmt-upper-geometry-3"] = (() => {
    const A = [0, 0], B = [0, 20], C = [48, 20];
    return planeFig({ pts: { a: A, b: B, c: C, p: [-5, 0], q: [56, 0], r: [-5, 20], s: [56, 20] }, quiet: ["a", "b", "c", "p", "q", "r", "s"], more: at => [poly([[-5, 0], [56, 0], [56, 20], [-5, 20]].map(at), "none", 0, ACCS), seg(at([-5, 0]), at([56, 0]), DIM, 1.9), seg(at([-5, 20]), at([56, 20]), DIM, 1.9), seg(at(A), at(B), FNT, 1.6, "5 4"), seg(at(A), at(C), GLD, 2.2), dot(at(A)), dot(at(C)), seg(at([30, 5]), at([44, 5]), ACC, 2), seg(at([44, 5]), at([41.5, 6.4]), ACC, 2), seg(at([44, 5]), at([41.5, 3.6]), ACC, 2), txt(at([37, 7]), "river 12 m/s", ACC, 12)], lens: [["a", "b", "20 m", -1, 20]], cap: "The gold line is Patrick's way.", ok: true }, 520, 260);
  })();

  PROB["2023-mbmt-upper-geometry-6"] = (() => {
    const s = 3, h = s * Math.sqrt(3) / 2, X = [0, 0], Y = [3, 0], Z = [1.5, h], A = [1, 0], B = [2, 0], C = [2.5, h / 3], D = [2, 2 * h / 3], E = [1, 2 * h / 3], F = [0.5, h / 3];
    return planeFig({ pts: { x: X, y: Y, z: Z, a: A, b: B, c: C, d: D, e: E, f: F }, quiet: ["x", "y", "z", "a", "b", "c", "d", "e", "f"], polys: [["x y z", DIM], ["a b c d e f", ACC, ACCS]], circles: [[[1.5, h / 3], h / 3, GLD, 1.8]], cap: "The hexagon is blue.", ok: eq(dist(C, D), 1) }, 420, 390);
  })();

  PROB["2023-mbmt-upper-geometry-7"] = (() => {
    const B = [0, 0], C = [1 + Math.sqrt(3), 0], A = [1, 1], M = mul(add(A, C), 0.5);
    return planeFig({ pts: { A, B, C, M }, polys: [["A B C", DIM, ACCS]], segs: [["B", "M", ACC, 1.9]], arcs: [["C", "A", "B", 40, "30°"]], cap: "The angle at A is 105°, and the angle at B is 45°. M is the midpoint of AC.", ok: eq(dist(A, C), 2) }, 480, 280);
  })();

  PROB["2023-mbmt-upper-geometry-8"] = (() => {
    const O = [0, 0], A = [10, 0], B = [-2.8, 9.6], C = onC(O, 10, -70), P = circumcenterOf(A, O, C);
    return planeFig({ pts: { O, A, B, C, P }, circles: [[O, 10, DIM, 1.8], [P, dist(P, O), FNT, 1.6]], polys: [["A O C", ACC, ACCS]], segs: [["A", "B", DIM, 1.8], ["P", "B", GLD, 1.9]], place: { O: [-14, 4] }, cap: "One position of C. AB = 16.", ok: eq(dist(A, B), 16) }, 420, 420);
  })();

  PROB["2022-mbmt-lower-geometry-3"] = PROB["2022-mbmt-upper-geometry-1"] = (() => {
    const A = [0, 3], B = [5, 3], C = [5, 0], D = [0, 0], E = [1.7, 3];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM], ["E C D", ACC, ACCS]], cap: "One position of E", ok: true }, 420, 310);
  })();

  PROB["2022-mbmt-lower-geometry-5"] = (() => {
    const O = [0, 0], A = [6, 0], B = [0, 6];
    return planeFig({ pts: { O, A, B }, circles: [[O, 6, DIM, 1.8]], polys: [["A O B", ACC, ACCS]], right: [["O", "A", "B"]], lens: [["O", "A", "6", 1, 13]], place: { O: [-10, 14] }, cap: "", ok: eq(dist(O, A), dist(O, B)) }, 360, 370);
  })();

  PROB["2022-mbmt-lower-geometry-8"] = PROB["2022-mbmt-upper-geometry-4"] = (() => {
    const A = [0, 2], B = [2, 2], C = [2, 0], D = [0, 0], E = [1.35, 2];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM]], segs: [["D", "E", ACC, 1.9]], lens: [["B", "C", "2", 1, 12]], cap: "DE = BC + BE. Not to scale.", ok: eq(dist(A, B), 2) }, 360, 370);
  })();

  PROB["2022-mbmt-upper-geometry-5"] = (() => {
    const w = Math.sqrt(3), A = [0, 1], B = [w, 1], C = [w, 0], D = [0, 0], E = [w / 2, 0.5];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", GLD, 1.8], ["B", "D", GLD, 1.8]], lens: [["B", "C", "1", 1, 12]], place: { E: [0, 17] }, cap: "", ok: eq(dist(E, A), dist(E, B)) }, 440, 300);
  })();

  PROB["2022-mbmt-upper-geometry-6"] = (() => {
    const B = [-6, 0], D = [0, 0], C = [3.6, 0], A = [0, 4.8], X = [0, 1.8];
    return planeFig({ pts: { A, B, C, D, X }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 1.8], ["C", "X", GLD, 1.9]], right: [["D", "B", "A"]], lens: [["B", "D", "6", 1, 13], ["A", "C", "6", -1, 12]], place: { X: [-12, 0] }, cap: "CX cuts the angle at C in half. AX = 3.", ok: eq(dist(A, X), 3) && eq(dist(A, C), 6) }, 460, 310);
  })();

  PROB["2022-mbmt-upper-geometry-8"] = (() => {
    const B = [0, 0], A = [0, 3], C = [4, 0], D = add(A, mul(sub(C, A), 0.72)), E = [25 / 8, 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["B", "D", ACC, 1.8], ["D", "E", GLD, 1.8]], right: [["D", "B", "E"]], lens: [["A", "B", "3", 1, 12], ["B", "D", "3", 1, 11]], cap: "BC = 4 and AC = 5.", ok: eq(dist(B, D), 3) && eq(inner(sub(B, D), sub(E, D)), 0) }, 450, 350);
  })();

  // ---- MBMT 2016 to 2019 ------------------------------------------------------------------------

  PROB["2019-mbmt-lower-geometry-2"] = PROB["2019-mbmt-upper-geometry-1"] = (() => {
    const v = k => onC([0, 0], 2.5, 120 - 60 * k), A = v(0), B = v(1), C = v(2), D = v(3), E = v(4), F = v(5);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D E F", DIM, ACCS]], segs: [["A", "D", GLD, 1.9]], lens: [["A", "D", "5", 1, 12]], cap: "", ok: eq(dist(A, D), 5) }, 400, 380);
  })();

  PROB["2019-mbmt-lower-geometry-4"] = PROB["2019-mbmt-upper-geometry-3"] = (() => {
    const O = [0, 0], num = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], h = m => onC(O, 6, 90 - m / 2), sec = (r, a, b, n) => [O, ...Array.from({ length: n + 1 }, (_, i) => onC(O, r, a + (b - a) * i / n))];
    return planeFig({ pts: { O, x: [-11.6, -11.6], y: [11.6, 11.6] }, quiet: ["O", "x", "y"], circles: [[O, 11.5, FNT, 1.6]], more: at => [poly(sec(10, 0, 180, 48).map(at), ACC, 1.7, ACCS), poly(sec(6, 90 - 262.5, 90 - 277.5, 8).map(at), GLD, 1.7, GLDS), ...num.map((n, i) => txt(add(at(onC(O, 10.7, 90 - 30 * i)), [0, 4]), String(n), FNT, 12))], cap: "Blue: the minute hand. Gold: the hour hand.", ok: eq(dist(O, h(525)), 6) }, 400, 420);
  })();

  PROB["2019-mbmt-lower-geometry-6"] = (() => {
    const d = 1 / Math.sqrt(5), A = [0, 0], B = [2 * d, d], C = [d, 3 * d], D = [-d, 2 * d], L = [0, 1, 2, 3];
    const pts = { a: A, b: B, c: C, d: D }; L.forEach(k => { pts["l" + k] = [-0.85, k * d]; pts["r" + k] = [1.3, k * d]; });
    return planeFig({ pts, quiet: Object.keys(pts), segs: L.map(k => ["l" + k, "r" + k, FNT, 1.6]), polys: [["a b c d", ACC, ACCS]], lens: [["a", "b", "1", 1, 12]], cap: "The four lines are equally spaced.", ok: eq(dist(A, B), 1) && eq(dist(B, C), 1) }, 440, 330);
  })();

  PROB["2019-mbmt-lower-geometry-7"] = PROB["2019-mbmt-upper-geometry-4"] = (() => {
    const w = 2 * Math.sqrt(3), A = [0, 2], B = [0, 0], C = [w, 0], D = [w, 2], q = (O, a) => [O, ...Array.from({ length: 25 }, (_, i) => onC(O, 2, a + 90 * i / 24))];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, GLDS]], more: at => [poly(q(A, -90).map(at), ACC, 1.8, ACCS), poly(q(C, 90).map(at), ACC, 1.8, ACCS)], lens: [["A", "B", "2", -1, 12]], cap: "The two quarter circles touch each other.", ok: eq(dist(A, C), 4) }, 470, 320);
  })();

  PROB["2019-mbmt-upper-geometry-7"] = (() => {
    const D = [0, 0], A = [-3.4, 3.1], C = [6.5, -1.8], B = [-1.6, -2.7];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM], ["A D C", ACC, ACCS]], segs: [["B", "D", GLD, 1.8]], lens: [["A", "D", "6", 1, 11], ["B", "D", "4", 1, 11], ["C", "D", "16", 1, 12]], cap: "The blue triangle has area 48. Not to scale.", ok: true }, 500, 340);
  })();

  PROB["2018-mbmt-lower-geometry-3"] = (() => {
    const A = [0, 0], B = [9, 0], C = [7.2, 6], D = [2.2, 6], H = [2.2, 0];
    return planeFig({ pts: { a: A, b: B, c: C, d: D, h: H }, quiet: ["a", "b", "c", "d", "h"], polys: [["a b c d", DIM, ACCS]], segs: [["d", "h", GLD, 1.7]], right: [["h", "b", "d"]], lens: [["c", "d", "5", 1, 12], ["d", "h", "12", 1, 14], ["a", "b", "?", 1, 13]], cap: "Not to scale", ok: eq(dist(C, D), 5) }, 420, 320);
  })();

  PROB["2018-mbmt-lower-geometry-5"] = (() => {
    const T = [0, 300], b = [0, 0], W = [100, 90], w = [100, 0], X = [100 + 100 * 90 / 210, 0], g = [-15, 0], G = [185, 0];
    return planeFig({ pts: { t: T, b, W, w, X, g, G }, quiet: ["t", "b", "W", "w", "g", "G"], names: { X: "X" }, segs: [["g", "G", FNT, 1.6], ["b", "t", DIM, 3], ["w", "W", DIM, 3], ["t", "X", GLD, 1.8]], lens: [["b", "w", "50 ft", 1, 14], ["w", "X", "a", 1, 14], ["b", "t", "300 ft", -1, 24], ["w", "W", "50 ft", -1, 20]], cap: "The line of sight just clears the wall. Not to scale.", ok: true }, 400, 420);
  })();

  PROB["2018-mbmt-lower-geometry-7"] = PROB["2018-mbmt-upper-geometry-3"] = (() => {
    const x = 2.7, A = [0, 1], B = [0, 0], C = [x, 0], D = [x, 1], E = [1, 0], F = [x, 1 - x];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "F", GLD, 1.8], ["D", "F", FNT, 1.6]], lens: [["A", "B", "1", -1, 12]], place: { E: [-8, 14], C: [14, 4] }, cap: "AF cuts the angle at A in half. Not to scale.", ok: eq(dist(D, F), x) }, 400, 400);
  })();

  PROB["2018-mbmt-upper-algebra-5"] = (() => {
    const W = 10, H = 9, x = 1.7, c = [[0, 0], [W - x, 0], [W - x, H - x], [0, H - x]];
    return planeFig({ pts: { a: [0, 0], b: [W, 0], c: [W, H], d: [0, H], p: [0, x], q: [x, 0], r: [W - x, 0], s: [W, x] }, quiet: ["a", "b", "c", "d", "p", "q", "r", "s"], more: at => [poly([[0, 0], [W, 0], [W, H], [0, H]].map(at), DIM, 1.8, ACCS), ...c.map(([u, v]) => poly([[u, v], [u + x, v], [u + x, v + x], [u, v + x]].map(at), GLD, 1.6, "var(--bg-card)")), ...[[[x, x], [W - x, x]], [[x, H - x], [W - x, H - x]], [[x, x], [x, H - x]], [[W - x, x], [W - x, H - x]]].map(([u, v]) => seg(at(u), at(v), FNT, 1.4, "5 4"))], lens: [["a", "b", "10", 1, 14], ["d", "a", "9", 1, 13], ["r", "b", "x", -1, 11]], cap: "Cut out the gold squares and fold along the dashed lines.", ok: true }, 420, 420);
  })();

  PROB["2018-mbmt-upper-geometry-7"] = (() => {
    const A = [-1, 0], B = [1, 0], C = [0, Math.sqrt(3)], y = 1 / Math.sqrt(3), D = [-Math.sqrt(1 - y * y), y];
    return planeFig({ pts: { A, B, C, D }, circles: [[[0, 0], 1, DIM, 1.8]], polys: [["A B C", DIM], ["C A D", ACC, ACCS]], place: { D: [-14, -4], A: [-12, 4] }, cap: "CD touches the circle at D. The triangle has side 2.", ok: eq(dist(C, D), Math.sqrt(2)) }, 380, 430);
  })();

  PROB["2018-mbmt-upper-geometry-8"] = (() => {
    const A = [0, 0], B = [37, 0], C = [20.5, 20.5 * Math.sqrt(3)], O = circumcenterOf(A, B, C), H = sub(add(add(A, B), C), mul(O, 2)), hb = foot(B, A, C), hc = foot(C, A, B);
    return planeFig({ pts: { A, B, C, H, O, p: hb, q: hc }, quiet: ["p", "q"], polys: [["A B C", DIM, ACCS]], segs: [["B", "p", FNT, 1.5], ["C", "q", FNT, 1.5], ["O", "H", GLD, 2.2]], right: [["p", "B", "A"], ["q", "C", "A"]], arcs: [["A", "B", "C", 24, "60°"]], lens: [["A", "B", "37", 1, 13], ["A", "C", "41", 1, 14]], place: { H: [12, -8], O: [-10, 16] }, cap: "", ok: eq(dist(A, C), 41) }, 420, 420);
  })();

  PROB["2017-mbmt-lower-geometry-7"] = (() => {
    const A = [0, 0], C = [5, 0], B = [1.8, 2.4], H = [1.8, 0];
    return planeFig({ pts: { A, B, C, H }, polys: [["A B C", DIM, ACCS]], segs: [["B", "H", GLD, 1.8]], right: [["H", "B", "C"]], lens: [["A", "B", "3", 1, 12], ["B", "C", "4", 1, 12]], cap: "AC = 5.", ok: eq(dist(A, B), 3) && eq(dist(B, C), 4) }, 470, 290);
  })();

  PROB["2017-mbmt-upper-geometry-3"] = (() => {
    const t = Math.PI / 180, B = [0, 2.2], A = [-2.2 / Math.tan(33 * t), 0], C = [2.2 / Math.tan(33 * t), 0], D = [-2.2 * Math.tan(19 * t), 0], E = [2.2 * Math.tan(19 * t), 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["B", "D", ACC, 1.8], ["B", "E", GLD, 1.8]], cap: "AB = BC. BD and BE cut the angle at B into three equal parts.", ok: eq(dist(A, B), dist(C, B)) }, 480, 280);
  })();

  PROB["2016-mbmt-lower-geometry-2"] = (() => {
    const p = [[0, 0], [0, -3], [-2, -3], [-2, 4], [3, 4]];
    return planeFig({ pts: { a: p[0], b: p[1], c: p[2], d: p[3], e: p[4] }, quiet: ["a", "b", "c", "d", "e"], segs: [["a", "b", ACC, 2], ["b", "c", ACC, 2], ["c", "d", ACC, 2], ["d", "e", ACC, 2], ["a", "e", GLD, 2]], more: at => [dot(at(p[0])), dot(at(p[4])), txt(add(at(p[0]), [22, 5]), "start", DIM, 13), txt(add(at(p[4]), [18, 5]), "end", DIM, 13)], lens: [["a", "b", "3", 1, 11], ["b", "c", "2", -1, 12], ["c", "d", "7", 1, 12], ["d", "e", "5", 1, 12]], cap: "", ok: true }, 360, 430, 40);
  })();

  PROB["2016-mbmt-upper-geometry-8"] = (() => {
    const w = 9, h = 3.5, q = Math.sqrt(2 * w * h), A = [0, 0], D = [w, 0], C = [w, -h], B = [0, -h], G = [w - Math.sqrt(q * q - h * h), -h], u = mul(sub(G, D), 1 / q), n = [u[1], -u[0]], z = inner(sub(A, D), n) > 0 ? 1 : -1;
    const E = add(D, add(mul(n, z * q / 2), mul(u, q * Math.cos(Math.PI / 6)))), F = add(E, sub(G, D));
    return planeFig({ pts: { A, B, C, D, E, F, G }, polys: [["A B C D", DIM], ["D E F G", ACC, ACCS]], lens: [["C", "D", "8", 1, 13], ["B", "C", "9", 1, 13]], arcs: [["F", "E", "G", 26, "30°"]], place: { G: [4, 17], B: [-12, 0] }, cap: "A lies on EF, and G lies on BC. Not to scale.", ok: eq(dist(D, E), dist(D, G)) && eq((A[0] - E[0]) * (F[1] - E[1]) - (A[1] - E[1]) * (F[0] - E[0]), 0) }, 520, 330);
  })();

  // ---- Calgary Junior ------------------------------------------------------------------------------

  PROB["2012-calgary-junior-math-contest-4"] = (() => {
    const O = [0, 2], P = [0, 4], T = onC(O, 2, 145);
    return planeFig({ pts: { O, P, T, l: [-2.6, 0], r: [7.4, 0], a: [2.9, 2], b: [6.6, 2], c: [6.2, 2.2], d: [6.2, 1.8] }, quiet: ["O", "P", "T", "l", "r", "a", "b", "c", "d"], circles: [[O, 2, ACC, 1.9, ACCS]], segs: [["l", "r", DIM, 1.9], ["O", "T", FNT, 1.6], ["a", "b", GLD, 1.8], ["c", "b", GLD, 1.8], ["d", "b", GLD, 1.8]], lens: [["O", "T", "2", 1, 12], ["a", "b", "north", 1, 12]], more: at => [`<circle cx="${at(P)[0]}" cy="${at(P)[1]}" r="6" fill="var(--text-danger, #d9534f)"/>`], cap: "The ball before it rolls: the red dot is on top.", ok: eq(dist(O, P), 2) }, 480, 270);
  })();

  PROB["2016-calgary-junior-math-contest-9"] = (() => {
    const k = 0.42, q = ([x, y, z]) => [x + k * y, z + k * y * 0.8], v = {};
    [0, 1].forEach(x => [0, 1].forEach(y => [0, 1].forEach(z => { v["p" + x + y + z] = q([x, y, z]); })));
    const s = (a, b, c, w) => ["p" + a, "p" + b, c || DIM, w || 1.8], h = (a, b) => ["p" + a, "p" + b, FNT, 1.3, "5 4"];
    return planeFig({ pts: v, quiet: Object.keys(v), polys: [["p000 p100 p101 p001", DIM, ACCS]], segs: [s("001", "011"), s("011", "111"), s("111", "101"), s("111", "110"), s("110", "100"), h("000", "010"), h("010", "110"), h("010", "011"), s("000", "111", GLD, 2.1)], lens: [["p000", "p111", "9", 1, 12]], cap: "The long diagonal of the cube. Blue: a face.", ok: eq(3 * 27, 81) }, 400, 380);
  })();

  PROB["2019-calgary-junior-math-contest-6"] = (() => {
    const A = [0, 0], B = [3, 5], C = [3, 0], D = [5, 0], E = [5, -5];
    return planeFig({ pts: { A, B, C, D, E, l: [-1, 0], r: [6.6, 0], u: [0, 5.8], d: [0, -5.6] }, quiet: ["l", "r", "u", "d"], segs: [["l", "r", FNT, 1.3], ["d", "u", FNT, 1.3]], polys: [["A B C D E", ACC, ACCS]], names: { A: "A (0, 0)", B: "B (3, 5)", C: "C (3, 0)", D: "D (5, 0)", E: "E (5, −5)" }, place: { A: [-34, 16], B: [36, -2], C: [28, 18], D: [32, -10], E: [38, 6] }, cap: "The pentagon ABCDE before the reflection", ok: eq(dist(C, D), 2) }, 420, 480);
  })();

  PROB["2021-calgary-junior-math-contest-7"] = (() => {
    const A = [0, 0], B = [6, 0], C = [8.6, 2.2], D = [2.6, 2.2], k = 0.034, dn = (P, h) => [P[0], P[1] - k * h], a = dn(A, 60), b = dn(B, 100), c = dn(C, 130), d = dn(D, 90);
    return planeFig({ pts: { A, B, C, D, a, b, c, d, m: dn(B, 55) }, quiet: ["a", "b", "c", "d", "m"], polys: [["A B C D", ACC, ACCS]], segs: [["A", "a"], ["B", "b"], ["C", "c"], ["a", "b"], ["b", "c"], ["D", "d", FNT, 1.4, "5 4"], ["a", "d", FNT, 1.4, "5 4"], ["d", "c", FNT, 1.4, "5 4"]], lens: [["A", "a", "60", 1, 14], ["B", "m", "100", -1, 16], ["C", "c", "130", -1, 16]], place: { A: [-12, -4], B: [4, -12], C: [12, -6], D: [-6, -10] }, cap: "Blue: the surface of the water. Not to scale.", ok: true }, 500, 340);
  })();

  PROB["2025-calgary-junior-math-contest-6"] = (() => {
    const t = Math.PI / 180, B = [0, 0], A = [5 * Math.cos(52 * t), 5 * Math.sin(52 * t)], D = [2 * A[0], 0], C = [D[0] + 5, 0];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", "none", ACCS]], segs: [["B", "D"], ["A", "C"], ["A", "B", GLD, 2.2], ["A", "D", GLD, 2.2], ["D", "C", GLD, 2.2]], arcs: [["A", "B", "D", 26, "76°"]], place: { D: [0, 18], B: [-10, 14], C: [12, 14] }, cap: "The three gold segments have the same length.", ok: eq(dist(A, D), 5) }, 500, 300);
  })();

  // ---- Lehigh 2020 to 2026 -------------------------------------------------------------------------

  PROB["2026-lehigh-math-contest-10"] = (() => {
    const h = Math.SQRT1_2, A = [0, 0], B = [1, 0], C = [0, 4 / 3], D = [0, 1], E = [1 - h, h], F = [0, h], G = [1, h];
    return planeFig({ pts: { A, B, C, D, E, F, G }, polys: [["A B E G C", ACC, ACCS]], segs: [["D", "E", FNT, 1.6], ["F", "E", FNT, 1.6]], right: [["A", "B", "C"]], lens: [["A", "B", "1", 1, 13]], place: { A: [-12, 14], B: [12, 14], C: [-12, -4], D: [-13, 2], F: [-13, 6], G: [13, 2], E: [6, 18] }, cap: "The flag, with BE = AB = AD = FG", ok: eq(dist(B, E), 1) }, 380, 430);
  })();

  PROB["2026-lehigh-math-contest-15"] = (() => {
    const A = [0, 0], B = [4, 0], C = [4, 4], D = [0, 4], P = [4, 1], Q = [1, 4], X = lineInt(A, Q, D, P);
    return planeFig({ pts: { A, B, C, D, P, Q, X }, polys: [["A B C D", DIM], ["P Q X", ACC, ACCS]], segs: [["A", "Q", GLD, 1.8], ["D", "P", GLD, 1.8]], lens: [["B", "P", "1", 1, 12], ["D", "Q", "1", -1, 12], ["A", "B", "4", 1, 13]], place: { A: [-10, 14], B: [10, 14], P: [13, 4], C: [12, -4], D: [-12, -4], Q: [6, -11], X: [-13, 8] }, cap: "", ok: eq(dist(D, Q), 1) }, 400, 400);
  })();

  PROB["2025-lehigh-math-contest-3"] = (() => {
    const A = [-1, 0], B = [1, 0], C = [0, 1], arc = (a, b) => Array.from({ length: 31 }, (_, i) => onC([0, 0], 1, a + (b - a) * i / 30));
    return planeFig({ pts: { a: A, b: B, c: C }, quiet: ["a", "b", "c"], circles: [[[0, 0], 1, DIM, 1.8]], polys: [["a b c", DIM]], right: [["c", "a", "b"]], more: at => [poly(arc(90, 180).map(at), ACC, 1.7, ACCS), poly(arc(0, 90).map(at), ACC, 1.7, ACCS)], cap: "The two equal regions are blue.", ok: eq(dist(A, C), Math.SQRT2) }, 360, 380);
  })();

  PROB["2025-lehigh-math-contest-13"] = (() => {
    const sq = (x, y) => [[x - 1, y - 1], [x + 1, y - 1], [x + 1, y + 1], [x - 1, y + 1]], cap4 = k => [...Array.from({ length: 25 }, (_, i) => onC([0, 0], 2, 90 * k + 60 + 60 * i / 24))];
    return planeFig({ pts: { P: [0, 0], a: [1, 0], u: [-3, -3], v: [3, 3], w: [0, 2] }, quiet: ["a", "u", "v", "w"], segs: [["P", "w", GLD, 1.9]], more: at => [...[[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]].map(([x, y]) => poly(sq(x, y).map(at), DIM, 1.7)), poly(sq(0, 0).map(at), "none", 0, ACCS), ...[0, 1, 2, 3].map(k => poly([onC([0, 0], Math.SQRT2, 90 * k + 45), ...cap4(k), onC([0, 0], Math.SQRT2, 90 * k + 135)].map(at), ACC, 1.7, ACCS))], lens: [["P", "w", "2", 1, 11]], cap: "Four side faces unfolded around the face with the pole P", ok: eq(onC([0, 0], 2, 60)[0], 1) }, 440, 470);
  })();

  PROB["2025-lehigh-math-contest-16"] = (() => {
    const a = 7, b = 4, c = a * b / Math.pow(Math.sqrt(a) + Math.sqrt(b), 2), A = [0, a], C = [2 * Math.sqrt(a * c), c], B = [2 * Math.sqrt(a * b), b];
    return planeFig({ pts: { A, B, C, a: [0, 0], b: [B[0], 0], c: [C[0], 0], l: [-a, 0], r: [B[0] + b + 1, 0], t: [0, 2 * a] }, quiet: ["A", "B", "C", "a", "b", "c", "l", "r", "t"], circles: [[A, a, ACC, 1.8, ACCS, 1], [B, b, ACC, 1.8, ACCS, 1], [C, c, GLD, 1.8, GLDS, 1]], segs: [["l", "r"], ["A", "a", FNT, 1.6], ["B", "b", FNT, 1.6]], lens: [["A", "a", "a", 1, 12], ["B", "b", "b", -1, 12]], more: at => [txt(add(at(C), [0, 5]), "c", undefined, 13)], cap: "Not to scale", ok: eq(dist(A, C), a + c) && eq(dist(B, C), b + c) }, 480, 380);
  })();

  PROB["2025-lehigh-math-contest-23"] = (() => {
    const O = [0, 0], A = [0, 2], D = [2, 2], E = [1, 1], F = [1.45, 0.55], pt = secondHit, dir = sub(F, D), n = Math.hypot(dir[0], dir[1]), u = [dir[0] / n, dir[1] / n], t = -(D[0] * u[0] + D[1] * u[1]), M = add(D, mul(u, t)), k = Math.sqrt(4 - (M[0] ** 2 + M[1] ** 2)), B = sub(M, mul(u, k)), C = add(M, mul(u, k));
    return planeFig({ pts: { O, A, B, C, D, E, F, H: M }, circles: [[O, 2, DIM, 1.8], [E, Math.SQRT2, FNT, 1.5]], polys: [["O E F", ACC, ACCS]], segs: [["D", "C"], ["A", "B"], ["A", "C"], ["A", "D"], ["O", "D", FNT, 1.6], ["O", "A", FNT, 1.6], ["A", "F", GLD, 1.8]], right: [["A", "O", "D"], ["E", "O", "F"]], place: { O: [-12, 8], A: [-8, -12], B: [15, 2], C: [10, 14], D: [12, -8], E: [-4, -14], F: [15, 4], H: [15, 6] }, cap: "Not to scale", ok: eq(dist(A, D), 2) }, 460, 460);
  })();

  PROB["2024-lehigh-math-contest-3"] = (() => {
    const s = [[-2, -2], [2, -2], [2, 2], [-2, 2]];
    return planeFig({ pts: { a: s[0], b: s[1], c: s[2], d: s[3], e: [0, -2], f: [0, 2], g: [-2, 0], h: [2, 0] }, quiet: ["a", "b", "c", "d", "e", "f", "g", "h"], polys: [["a b c d", DIM]], segs: [["e", "f"], ["g", "h"]], circles: [[[0, 0], Math.SQRT2, ACC, 1.9, ACCS]], more: at => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(p => dot(at(p))), lens: [["a", "b", "4", 1, 13]], cap: "", ok: eq(dist([0, 0], [1, 1]), Math.SQRT2) }, 340, 360);
  })();

  PROB["2024-lehigh-math-contest-25"] = (() => {
    const B = [0, 0], C = [5, 0], x = (16 + 25 - 36) / 10, A = [x, Math.sqrt(16 - x * x)], O = circumcenterOf(A, B, C), tg = (P, Q) => { const M = mul(add(P, Q), 0.5), d = sub(M, O), k = (dist(O, P) ** 2) / (d[0] ** 2 + d[1] ** 2); return add(O, mul(d, k)); };
    const p = tg(B, C), q = tg(A, C), r = tg(A, B);
    return planeFig({ pts: { A, B, C, p, q, r }, names: { p: "A′", q: "B′", r: "C′" }, circles: [[O, dist(O, A), FNT, 1.6]], polys: [["p q r", DIM], ["A B C", ACC, ACCS]], lens: [["B", "C", "5", 1, 13], ["A", "B", "4", 1, 13], ["A", "C", "6", -1, 13]], place: { A: [0, -13], B: [-15, 8], C: [15, 8] }, cap: "", ok: eq(dist(A, C), 6) && eq(dist(q, r), 80 / 3) }, 560, 330);
  })();

  PROB["2022-lehigh-math-contest-6"] = (() => {
    const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]], r = Math.SQRT2;
    return planeFig({ pts: { a: [-r - 1, 0], b: [r + 1, 0] }, quiet: ["a", "b"], circles: [[[0, 0], r + 1, GLD, 2], ...c.map(p => [p, 1, DIM, 1.8, ACCS]), [[0, 0], r - 1, GLD, 2, GLDS]], cap: "The two gold circles touch all four circles of radius 1.", ok: eq(dist(c[0], c[1]), 2) }, 400, 440);
  })();

  PROB["2022-lehigh-math-contest-11"] = (() => {
    const A = [0, 0], B = [5, 0], E = [3.2, 2.4], F = [5, 5], D = [20 / 3, 5], C = [D[0] + 5, 5];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM, ACCS]], segs: [["F", "D"], ["B", "E", FNT, 1.7], ["B", "F", FNT, 1.7], ["E", "F", GLD, 2]], right: [["F", "B", "D"]], lens: [["A", "B", "5", 1, 13], ["A", "E", "4", -1, 12], ["B", "E", "3", 1, 12], ["B", "F", "5", 1, 12]], place: { E: [-12, -8] }, cap: "", ok: eq(dist(A, E), 4) && eq(dist(B, E), 3) }, 520, 300);
  })();

  PROB["2022-lehigh-math-contest-19"] = (() => {
    const q = ([x, y, z]) => [x + 0.42 * y, z + 0.34 * y], v = {}, n = (x, y, z) => "p" + x + y + z;
    [0, 1].forEach(x => [0, 1].forEach(y => [0, 1].forEach(z => { v[n(x, y, z)] = q([x, y, z]); })));
    const P = [[0.6, 0, 0], [1, 1, 0.4], [0.4, 1, 1], [0, 0, 0.6]].map(q), e = (a, b, h) => ["p" + a, "p" + b, h ? FNT : DIM, h ? 1.3 : 1.8].concat(h ? ["5 4"] : []);
    return planeFig({ pts: Object.assign({ a: P[0], b: P[1], c: P[2], d: P[3] }, v), quiet: Object.keys(v).concat(["a", "b", "c", "d"]), segs: [e("000", "100"), e("100", "101"), e("101", "001"), e("001", "000"), e("001", "011"), e("011", "111"), e("111", "101"), e("111", "110"), e("110", "100"), e("000", "010", 1), e("010", "110", 1), e("010", "011", 1)], polys: [["a b c d", ACC, ACCS]], more: at => P.map(p => dot(at(p))), cap: "One way to put four corners on the edges. Not the exact position.", ok: true }, 460, 420);
  })();

  PROB["2021-lehigh-math-contest-17"] = (() => {
    const B = [-1.5, 0], C = [1.5, 0], A = [0, Math.sqrt(4 - 2.25)], O = circumcenterOf(A, B, C), E = add(A, mul(sub(C, A), 2 / 5)), d = sub(E, B), D0 = add(C, d), D = secondHit(O, C, D0), P = lineInt(A, D, B, E), Z = add(B, mul(d, 1.75));
    return planeFig({ pts: { A, B, C, D, P, z: Z }, quiet: ["z"], circles: [[O, dist(O, A), FNT, 1.5]], polys: [["A B C", DIM, ACCS]], segs: [["B", "z", GLD, 1.9], ["C", "D", GLD, 1.9], ["A", "D"]], more: at => [txt(add(at(Z), [10, 4]), "ℓ", GLD, 15)], place: { A: [0, -13], B: [-13, 8], C: [14, 8], P: [-2, -13], D: [-13, 8] }, cap: "ℓ and CD are parallel.", ok: eq(dist(P, D) / dist(A, P), 1.5) }, 460, 420);
  })();

  PROB["2021-lehigh-math-contest-27"] = (() => {
    const AC = Math.sqrt(77 / 5), A = [0, 0], C = [AC, 0], bx = (16 + AC * AC - 1) / (2 * AC), dx = (9 + AC * AC - 4) / (2 * AC), B = [bx, -Math.sqrt(16 - bx * bx)], D = [dx, Math.sqrt(9 - dx * dx)], P = mul(add(B, C), 0.5), Q = mul(add(A, D), 0.5), O = circumcenterOf(A, B, C);
    return planeFig({ pts: { A, B, C, D, P, Q }, circles: [[O, dist(O, A), FNT, 1.5]], polys: [["A B C D", DIM, ACCS]], segs: [["P", "Q", GLD, 2]], lens: [["A", "B", "4", 1, 13], ["C", "D", "2", 1, 12]], place: { P: [15, 4], Q: [-6, -12] }, cap: "BC = 1 and DA = 3", ok: eq(dist(O, D), dist(O, A)) && eq(dist(P, Q) ** 2, 291 / 35) }, 460, 430);
  })();

  PROB["2021-lehigh-math-contest-30"] = (() => {
    const t = 180 / Math.PI, a = 2 * Math.asin(Math.sqrt(0.5)) * t, b = 2 * Math.asin(Math.sqrt(0.2)) * t, c = 180 - a - b, O = [0, 0], A = onC(O, 1, 200), B = onC(O, 1, 200 + 2 * c), C = onC(O, 1, 200 + 2 * c + 2 * a), sm = (P, Q, g) => { const M = mul(add(P, Q), 0.5), r = (1 - Math.cos(g / t)) / 2, m = Math.hypot(M[0], M[1]), u = m < 1e-9 ? [-(Q[1] - P[1]) / 2 * -1, (Q[0] - P[0]) / 2 * -1] : mul(M, 1 / m); return [mul(u, 1 - r), r]; };
    const x = sm(B, C, a), y = sm(C, A, b), z = sm(A, B, c);
    return planeFig({ pts: { A, B, C }, circles: [[O, 1, DIM, 1.8], [y[0], y[1], ACC, 1.7, ACCS], [z[0], z[1], ACC, 1.7, ACCS], [x[0], x[1], ACC, 1.7, ACCS]], polys: [["A B C", DIM]], cap: "Each small circle touches a side at its midpoint. Not to scale.", ok: true }, 420, 440);
  })();

  PROB["2020-lehigh-math-contest-8"] = (() => {
    const A = [-12, 0], B = [12, 0], C = [40, 0], O = [0, -9];
    return planeFig({ pts: { A, B, C, O }, circles: [[O, 15, DIM, 1.8]], segs: [["A", "C"], ["O", "B", FNT, 1.6], ["O", "C", GLD, 1.9]], lens: [["A", "B", "24", -1, 12], ["B", "C", "28", -1, 12], ["O", "B", "15", 1, 13]], cap: "", ok: eq(dist(O, B), 15) }, 540, 330);
  })();

  PROB["2020-lehigh-math-contest-15"] = (() => {
    const A = [0, 0], B = [0, 2], C = [2, 2], D = [2, 0], E = [1, 0], F = lineInt(B, E, A, C);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM], ["C D E F", ACC, ACCS]], segs: [["B", "E"], ["A", "C"]], place: { F: [-16, 0], E: [0, 18], A: [-10, 14], D: [10, 14], B: [-10, -4], C: [10, -4] }, cap: "", ok: eq(dist(A, E), dist(E, D)) }, 340, 360);
  })();

  PROB["2020-lehigh-math-contest-26"] = (() => {
    const s = Math.sqrt(29), B = [0, 0], C = [s, 0], A = [0, s], D = [s, s], P = [28 / (2 * s), 12 / (2 * s)];
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "P", GLD, 1.8], ["B", "P", GLD, 1.8], ["C", "P", GLD, 1.8]], lens: [["A", "P", "5", 1, 12], ["B", "P", "2√2", 1, 18], ["C", "P", "3", -1, 12]], place: { P: [10, -10] }, cap: "", ok: eq(dist(A, P), 5) && eq(dist(C, P), 3) }, 380, 400);
  })();

  PROB["2020-lehigh-math-contest-40"] = (() => {
    const A = [0, Math.sqrt(35) / 2], B = [-0.5, 0], C = [0.5, 0], x = Math.sqrt(7) / 2, y = (9 + 3 * x) / (4 + 2 * x), D = add(A, mul(sub(B, A), y / 3)), r = (Math.sqrt(35) - Math.sqrt(5)) / 12, I = incenterOf(A, C, D), J = incenterOf(B, C, D);
    return planeFig({ pts: { A, B, C, D }, circles: [[I, r, ACC, 1.7, ACCS], [J, r, ACC, 1.7, ACCS]], polys: [["A B C", DIM]], segs: [["C", "D"]], lens: [["B", "C", "1", 1, 13], ["A", "C", "3", -1, 13]], cap: "AB = AC = 3. The two circles are equally large.", ok: eq(dist(C, D), x) }, 300, 520);
  })();

  // ---- Lehigh 2016 to 2019 -------------------------------------------------------------------------

  PROB["2019-lehigh-math-contest-22"] = (() => {
    const A = [0, 0], D = [3, 0], B = [0.7, 1.7], C = [1.7, 1.7], P = [2, 0], X = lineInt(B, D, C, P), Q = lineInt(A, X, C, D);
    return planeFig({ pts: { A, B, C, D, P, Q }, polys: [["A B C D", DIM, ACCS]], segs: [["B", "D", FNT, 1.7], ["C", "P", FNT, 1.7], ["A", "Q", FNT, 1.7]], more: at => [dot(at(X), GLD)], lens: [["B", "C", "1", -1, 12], ["A", "P", "2", 1, 13], ["P", "D", "1", 1, 13]], place: { A: [-12, 8], D: [13, 8], P: [0, 18], Q: [13, -4] }, cap: "The three gray lines meet in the gold point.", ok: eq(dist(C, Q) / dist(Q, D), 2 / 3) }, 460, 320);
  })();

  PROB["2019-lehigh-math-contest-40"] = (() => {
    const B = [-35, 0], C = [35, 0], A = [0, 84], X = [B, [10, 60]];
    for (let i = 0; i < 6; i++) { const P = X[X.length - 2], Q = X[X.length - 1], T = [Q[0] - (Q[1] - P[1]), Q[1] + (Q[0] - P[0])]; X.push(lineInt(Q, T, A, i % 2 ? C : B)); }
    return planeFig({ pts: { A, B, C, p: X[1], q: X[2], r: X[3] }, names: { B: "B = X₀", p: "X₁", q: "X₂", r: "X₃" }, polys: [["A B C", DIM, ACCS]], more: at => [pline(X.map(at), GLD, 1.9)], right: [["p", "B", "q"], ["q", "p", "r"]], place: { B: [-6, 18], C: [10, 16], p: [16, 4], q: [-15, 0], r: [16, 2] }, cap: "", ok: eq(dist(X[0], X[1]), 75) && eq(dist(X[1], C), 65) }, 380, 440);
  })();

  PROB["2018-lehigh-math-contest-13"] = (() => {
    const P = [4, 3], A = [0, 0], y = Math.sqrt(100 - 16), D = [0, 3 + y];
    const x2 = Math.sqrt(196 - y * y), B2 = [4 + x2, 0], C2 = [4 + x2, 3 + y];
    return planeFig({ pts: { a: A, b: B2, c: C2, d: D, P }, quiet: ["a", "b", "c", "d"], polys: [["a b c d", DIM, ACCS]], segs: [["a", "P", GLD, 1.8], ["d", "P", GLD, 1.8], ["c", "P", GLD, 1.8], ["b", "P", FNT, 1.8, "5 4"]], lens: [["a", "P", "5", -1, 11], ["d", "P", "10", 1, 13], ["c", "P", "14", 1, 14], ["b", "P", "?", 1, 12]], place: { P: [0, 17] }, cap: "", ok: eq(dist(P, C2), 14) && eq(dist(P, D), 10) }, 440, 390);
  })();

  PROB["2018-lehigh-math-contest-15"] = (() => {
    const A = [-1, 0], B = [1, 0], C = [0, Math.sqrt(3)], arc = (a, b) => Array.from({ length: 41 }, (_, i) => onC([0, 0], 1, a + (b - a) * i / 40));
    return planeFig({ pts: { a: A, b: B, c: C, u: [0, 1] }, quiet: ["a", "b", "c", "u"], polys: [["a b c", DIM]], more: at => [pline(arc(0, 180).map(at), DIM, 1.8), poly([C, ...arc(60, 120)].map(at), ACC, 1.7, ACCS)], lens: [["a", "b", "2", 1, 13]], cap: "", ok: eq(dist(A, C), 2) }, 360, 350);
  })();

  PROB["2018-lehigh-math-contest-20"] = (() => {
    const O = [0, 0], P = [1, 5], U = [1, 7], L = [-5, 5], r = Math.sqrt(50);
    return planeFig({ pts: { O, P, u: U, l: L }, quiet: ["u", "l"], circles: [[O, r, DIM, 1.8, ACCS]], segs: [["P", "u", GLD, 1.9], ["l", "P", GLD, 1.9], ["O", "P", FNT, 1.7, "5 4"]], right: [["P", "u", "l"]], more: at => [dot(at(U)), dot(at(L))], lens: [["P", "u", "2", 1, 11], ["l", "P", "6", 1, 13]], place: { P: [13, 6], O: [0, 17] }, cap: "The radius is √50.", ok: eq(dist(O, U), r) && eq(dist(O, L), r) }, 380, 410);
  })();

  PROB["2018-lehigh-math-contest-32"] = (() => {
    const B = [0, 0], C = [-7, 0], x = (25 + 49 - 9) / 14, A = [-x, Math.sqrt(25 - x * x)], F = add(C, mul(sub(A, C), 3.5)), D = [6, 0];
    return planeFig({ pts: { A, B, C, D, F }, polys: [["A B C", DIM, ACCS]], segs: [["C", "D"], ["C", "F", DIM, 1.6], ["B", "F", GLD, 1.9]], arcs: [["B", "D", "F", 30, ""], ["B", "F", "A", 36, ""]], lens: [["A", "B", "5", -1, 13], ["A", "C", "3", 1, 12], ["C", "B", "7", 1, 13]], place: { A: [-12, -6], F: [0, -13], B: [0, 18], C: [-10, 14], D: [10, 14] }, cap: "The gold line cuts the angle ABD in half.", ok: eq(dist(A, B), 5) && eq(dist(A, F) / dist(C, F), 5 / 7) }, 420, 420);
  })();

  PROB["2018-lehigh-math-contest-34"] = (() => {
    const B = [0, 0], C = [7, 0], x = (64 + 49 - 81) / 14, A = [x, Math.sqrt(64 - x * x)], O = incenterOf(A, B, C), D = lineInt(A, B, O, add(O, [1, 0])), E = lineInt(A, C, O, add(O, [1, 0]));
    return planeFig({ pts: { A, B, C, D, E, O }, circles: [[O, O[1], ACC, 1.6, ACCS]], polys: [["A B C", DIM]], segs: [["D", "E", GLD, 2]], lens: [["A", "B", "8", 1, 13], ["A", "C", "9", -1, 13], ["B", "C", "7", 1, 13]], place: { O: [0, -12], D: [-13, 0], E: [13, 0], B: [-10, 12], C: [10, 12] }, cap: "", ok: eq(dist(D, E), 119 / 24) }, 380, 390);
  })();

  PROB["2018-lehigh-math-contest-35"] = (() => {
    const O = [0, 0], s = Math.SQRT1_2, A = [s, s], B = [s, -s], P = [Math.SQRT2, 0], q = 3 - 2 * Math.SQRT2, cs = [1, 2, 3].map(k => { const r = Math.pow(q, k); return [[Math.SQRT2 * (1 - r), 0], r]; });
    return planeFig({ pts: { O, A, B, P }, circles: [[O, 1, DIM, 1.8], ...cs.map(c => [c[0], c[1], ACC, 1.5, ACCS])], segs: [["P", "A"], ["P", "B"], ["O", "A", FNT, 1.5], ["O", "B", FNT, 1.5]], right: [["A", "O", "P"], ["B", "O", "P"]], place: { A: [6, -12], B: [6, 18], P: [14, 4], O: [-12, 4] }, cap: "The blue circles go on toward P.", ok: eq(dist(A, P), 1) }, 460, 400);
  })();

  PROB["2017-lehigh-math-contest-8"] = (() => {
    const A = [0, 3], B = [3, 3], C = [3, 0], D = [0, 0], E = [4, 3], F = lineInt(D, E, B, C);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C D", DIM], ["C D F", ACC, ACCS]], segs: [["A", "E"], ["D", "E"]], lens: [["B", "E", "1", -1, 12], ["D", "C", "3", 1, 13]], place: { A: [-10, -6], B: [0, -12], E: [12, -6], C: [11, 13], D: [-11, 13], F: [15, 6] }, cap: "", ok: eq(dist(B, E), 1) }, 420, 360);
  })();

  PROB["2017-lehigh-math-contest-31"] = (() => {
    const c = [[-5, 0], [5, 0], [0, 12]], O = [0, 20 / 3], R = 40 / 3;
    return planeFig({ pts: { a: c[0], b: c[1], c: c[2], u: [-R, O[1]], v: [R, O[1]] }, quiet: ["a", "b", "c", "u", "v"], circles: [[O, R, GLD, 2, "none", 1], [c[0], 5, DIM, 1.8, ACCS], [c[1], 5, DIM, 1.8, ACCS], [c[2], 8, DIM, 1.8, ACCS]], more: at => [txt(add(at(c[0]), [0, 5]), "5", undefined, 14), txt(add(at(c[1]), [0, 5]), "5", undefined, 14), txt(add(at(c[2]), [0, 5]), "8", undefined, 14)], cap: "The numbers are the radii.", ok: eq(dist(O, c[0]), R - 5) && eq(dist(O, c[2]), R - 8) }, 400, 440);
  })();

  PROB["2016-lehigh-math-contest-9"] = (() => {
    const a = 1, b = 3, h = Math.sqrt(3), par = Array.from({ length: 61 }, (_, i) => { const x = -2.15 + 4.3 * i / 60; return [x, a * x * x - b]; });
    return planeFig({ pts: { p: [-h, 0], q: [h, 0], r: [0, -3], l: [-2.8, 0], e: [2.8, 0], u: [0, 1.6], d: [0, -3.6] }, quiet: ["p", "q", "r", "l", "e", "u", "d"], polys: [["p q r", ACC, ACCS]], segs: [["l", "e", FNT, 1.3], ["d", "u", FNT, 1.3]], more: at => [pline(par.map(at), DIM, 1.9), dot(at([-h, 0])), dot(at([h, 0])), dot(at([0, -3])), txt(add(at([0, -3]), [22, 14]), "−b", undefined, 13)], cap: "The parabola y = ax² − b and the triangle", ok: eq(2 * h, dist([h, 0], [0, -3])) }, 360, 400);
  })();

  PROB["2016-lehigh-math-contest-23"] = (() => {
    const O = [0, 0], out = [], sq = (r, t) => [0, 1, 2, 3].map(k => onC(O, r, t + 90 * k));
    let r = 1;
    return planeFig({ pts: { l: [-1, 0], u: [0, 1] }, quiet: ["l", "u"], circles: [[O, 1, DIM, 1.7, ACCS]], more: at => { r = 1; const px = Math.abs(at([1, 0])[0] - at(O)[0]); for (let k = 0; k < 6; k++) { out.push(poly(sq(r, 45).map(at), DIM, 1.4, "var(--bg-card)")); r *= Math.SQRT1_2; const c = Array.from({ length: 72 }, (_, i) => onC(O, r, 5 * i)); out.push(poly(c.map(at), DIM, 1.4, ACCS)); } return px ? out : []; }, cap: "The blue regions are shaded; the pattern goes on inside.", ok: eq(dist(sq(1, 45)[0], sq(1, 45)[1]), Math.SQRT2) }, 380, 410);
  })();

  PROB["2016-lehigh-math-contest-24"] = (() => {
    const A = [0, 0], C = [3, 0], B = [0, 1], P = [3 - (10 - Math.sqrt(10)) / 3, 0];
    return planeFig({ pts: { A, B, C, P }, polys: [["A B C", DIM, ACCS]], segs: [["B", "P", GLD, 1.9]], right: [["A", "B", "C"]], arcs: [["B", "A", "P", 26, ""], ["B", "P", "C", 32, ""]], lens: [["A", "B", "1", -1, 12]], place: { A: [-10, 14], P: [4, 17], C: [12, 12] }, cap: "AC = 3", ok: eq(dist(P, C) / dist(A, P), Math.sqrt(10)) }, 460, 260);
  })();

  PROB["2016-lehigh-math-contest-31"] = (() => {
    const s = Math.sqrt(5), k = s, B = [0, 0], C = [3, 0], A = [0.8, 2.2], D = add(A, C), F = add(A, mul(C, k)), G = lineInt(B, F, C, D), E = lineInt(B, F, A, C);
    return planeFig({ pts: { A, B, C, D, E, F, G }, polys: [["A B C D", "none", ACCS]], segs: [["A", "B"], ["B", "C"], ["C", "D"], ["A", "F"], ["B", "F", GLD, 1.9], ["A", "C"]], place: { A: [-4, -12], D: [2, -12], F: [10, -8], B: [-10, 14], C: [10, 14], E: [-4, -12], G: [15, 10] }, cap: "FG = 4 and GE = 1. Not to scale.", ok: eq(dist(F, G) / dist(G, E), 4) }, 520, 260);
  })();

  PROB["2016-lehigh-math-contest-35"] = (() => {
    const A = [0, 0], B = [3, 0], C = [3, 3], D = [0, 3], P = [1, 0], Q = [2, 0], E = [0, 1.9];
    return planeFig({ pts: { A, B, C, D, P, Q, E }, polys: [["A B C D", DIM], ["P Q E", ACC, ACCS]], place: { A: [-11, 12], B: [11, 12], P: [0, 17], Q: [0, 17], E: [-13, 4], C: [11, -5], D: [-11, -5] }, cap: "One position of E. Where is the angle at E the largest?", ok: eq(dist(P, Q), 1) }, 370, 400);
  })();

  // ---- Lehigh 2012 to 2015 -------------------------------------------------------------------------

  PROB["2015-lehigh-math-contest-6"] = (() => {
    const A = [0, 0], B = [0, 36], C = [27, 0];
    return planeFig({ pts: { a: A, b: B, c: C, l: [-8, 0], r: [34, 0] }, quiet: ["a", "b", "c", "l", "r"], segs: [["l", "r", FNT, 1.6], ["a", "b", ACC, 3], ["b", "c", ACC, 3]], right: [["a", "b", "c"]], lens: [["a", "b", "36", -1, 14], ["a", "c", "27", 1, 14]], cap: "", ok: eq(dist(B, C), 45) }, 360, 340);
  })();

  PROB["2015-lehigh-math-contest-12"] = (() => {
    const g = 40 * Math.PI / 180, C = [0, 0], A = [5 * Math.cos(g), 5 * Math.sin(g)], B = [5, 0], x = 5 / (2 * Math.cos(g)), D = [x, 0];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", GLD, 1.9]], place: { A: [4, -12], B: [12, 12], C: [-12, 12], D: [0, 18] }, cap: "AC = BC and AB = AD = CD. Not to scale.", ok: eq(dist(A, C), dist(B, C)) }, 440, 330);
  })();

  PROB["2015-lehigh-math-contest-28"] = (() => {
    const x = Math.sqrt(2 / 17), m = 1.5 * x, A = [-2.5 * x, m], B = [2.5 * x, m], C = [m, -2.5 * x], D = [m, 2.5 * x];
    return planeFig({ pts: { A, B, C, D, O: [0, 0], X: [m, m] }, circles: [[[0, 0], 1, DIM, 1.8, ACCS]], segs: [["A", "B", GLD, 1.9], ["C", "D", GLD, 1.9]], right: [["X", "A", "C"]], quiet: ["X"], lens: [["A", "X", "4x", -1, 12], ["X", "D", "x", -1, 12]], place: { O: [-10, 14], A: [-13, 0], B: [13, 0], C: [6, 17], D: [6, -10] }, cap: "The radius is 1.", ok: eq(Math.hypot(...A), 1) }, 380, 410);
  })();

  PROB["2015-lehigh-math-contest-38"] = (() => {
    const A = [2.6, 4], B = [0, 0], C = [6.5, 0], M = [3.25, 0], D = add(A, mul(sub(B, A), 0.25)), E = add(A, mul(sub(B, A), 0.75)), G = lineInt(A, M, C, D), H = lineInt(A, M, C, E);
    return planeFig({ pts: { A, B, C, D, E, M, G, H }, polys: [["A B C", DIM, ACCS]], segs: [["C", "D", FNT, 1.7], ["C", "E", FNT, 1.7], ["A", "M", GLD, 2]], place: { D: [-13, 0], E: [-13, 0], G: [14, -6], H: [-12, 14], M: [0, 18], B: [-10, 14], C: [10, 14] }, cap: "DE is twice as long as AD and EB.", ok: eq(dist(A, G) / dist(A, M), 0.4) }, 460, 340);
  })();

  PROB["2014-lehigh-math-contest-20"] = (() => {
    const B = [0, 0], C = [4, 0], x = (4 + 16 - 9) / 8, A = [x, Math.sqrt(4 - x * x)], D = [1, 0], O = circumcenterOf(A, C, D);
    return planeFig({ pts: { A, B, C, D }, circles: [[O, dist(O, A), FNT, 1.6]], polys: [["A B C", DIM, ACCS]], lens: [["B", "A", "2", -1, 13], ["A", "C", "3", -1, 13], ["B", "D", "1", 1, 13]], place: { A: [-6, -12], B: [-12, 8], D: [2, 18], C: [14, 8] }, cap: "BA touches the circle.", ok: eq(dist(A, C), 3) }, 420, 400);
  })();

  PROB["2014-lehigh-math-contest-22"] = (() => {
    const a = 2 - Math.SQRT2, h = a / Math.SQRT2, k = 0.3, q = ([x, y, z]) => [x, z + k * y], el = (r, z, u, v) => Array.from({ length: 41 }, (_, i) => { const t = (u + (v - u) * i / 40) * Math.PI / 180; return q([r * Math.cos(t), r * Math.sin(t), z]); });
    const cs = [20, 110, 200, 290].map(d => [h * Math.cos(d * Math.PI / 180), h * Math.sin(d * Math.PI / 180)]), lo = cs.map(([x, y]) => q([x, y, 0])), hi = cs.map(([x, y]) => q([x, y, a]));
    return planeFig({ pts: { s: [0, 1], l: [-1, 0], r: [1, 0], d: [0, -k] }, quiet: ["s", "l", "r", "d"], segs: [["s", "l"], ["s", "r"]], more: at => [pline(el(1, 0, 180, 360).map(at), DIM, 1.8), pline(el(1, 0, 0, 180).map(at), FNT, 1.3), poly(hi.map(at), ACC, 1.6, ACCS), poly([lo[2], lo[3], hi[3], hi[2]].map(at), ACC, 1.6, ACCS), poly([lo[3], lo[0], hi[0], hi[3]].map(at), ACC, 1.6, ACCS)], cap: "The top corners of the cube lie on the cone.", ok: eq(h, 1 - a) }, 420, 330);
  })();

  PROB["2014-lehigh-math-contest-24"] = (() => {
    const A = [0, 0], B = [10, 0], C = [10, 7.4], D = [0, 7.4], W = [2.6, 1.2], X = [7.2, 1.2], Y = [7.2, 5.8], Z = [2.6, 5.8];
    return planeFig({ pts: { A, B, C, D, W, X, Y, Z }, more: at => [poly([X, B, C, Y].map(at), ACC, 1.6, ACCS), poly([A, W, Z, D].map(at), ACC, 1.6, ACCS), poly([A, B, X, W].map(at), GLD, 1.6, GLDS), poly([Z, Y, C, D].map(at), GLD, 1.6, GLDS), poly([W, X, Y, Z].map(at), DIM, 1.8)], place: { A: [-10, 14], B: [10, 14], C: [10, -4], D: [-10, -4], W: [12, -8], X: [-12, -8], Y: [-12, 17], Z: [12, 17] }, cap: "Blue: 1000 in all. Gold: 400 in all. Not to scale.", ok: true }, 460, 390);
  })();

  PROB["2014-lehigh-math-contest-30"] = (() => {
    const s = Math.sqrt(3), O = [0, 0], P = [6 * s, 4], Q = [s, 11];
    return planeFig({ pts: { O, P, Q, x: [12.5, 0], y: [0, 12.5], p: [0, 4], q: [0, 11] }, quiet: ["x", "y", "p", "q"], segs: [["O", "x", FNT, 1.4], ["O", "y", FNT, 1.4], ["p", "P", FNT, 1.3, "5 4"], ["q", "Q", FNT, 1.3, "5 4"]], polys: [["O P Q", ACC, ACCS]], names: { P: "(x₁, 4)", Q: "(x₂, 11)" }, place: { O: [-10, 14], P: [4, 20], Q: [36, -6] }, more: at => [txt(add(at([0, 4]), [-12, 5]), "4", undefined, 13), txt(add(at([0, 11]), [-13, 5]), "11", undefined, 13)], cap: "", ok: eq(dist(O, P), dist(P, Q)) }, 400, 420);
  })();

  PROB["2014-lehigh-math-contest-31"] = (() => {
    const A = [0, 0], B = [5, 0], C = [6.6, 3.2], D = [1.6, 3.2], O = mul(add(A, C), 0.5), G = mul(add(add(A, B), O), 1 / 3);
    return planeFig({ pts: { A, B, C, D, G }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", FNT, 1.6], ["B", "D", FNT, 1.6]], place: { A: [-11, 12], B: [10, 14], C: [11, -4], D: [-10, -5], G: [0, 17] }, cap: "G is the centroid of the lower triangle.", ok: eq(G[1], 3.2 / 6) }, 440, 290);
  })();

  PROB["2013-lehigh-math-contest-23"] = (() => {
    const A = [-1, 0], B = [1, 0], O = [0, 0], Q = [-0.5, 0], P = [-0.5, Math.sqrt(3) / 2], I = incenterOf(A, B, P);
    return planeFig({ pts: { A, B, O, P, Q }, circles: [[O, 1, DIM, 1.8], [I, I[1], ACC, 1.7, ACCS]], polys: [["A P B", DIM]], segs: [["P", "Q", FNT, 1.6]], right: [["Q", "P", "B"]], place: { P: [-6, -12], Q: [0, 18], O: [2, 18], A: [-14, 5], B: [14, 5] }, cap: "The radius of the large circle is 1.", ok: eq(I[1], (Math.sqrt(3) - 1) / 2) }, 380, 410);
  })();

  PROB["2013-lehigh-math-contest-25"] = (() => {
    const A = [0, 0], B = [15, 0], C = [13.6, 7], D = [1.6, 7], P = lineInt(A, C, B, D), E = lineInt(A, D, P, add(P, [1, 0])), F = lineInt(B, C, P, add(P, [1, 0]));
    return planeFig({ pts: { a: A, b: B, c: C, d: D, e: E, f: F }, quiet: ["a", "b", "c", "d", "e", "f"], polys: [["a b c d", DIM, ACCS]], segs: [["a", "c", FNT, 1.6], ["b", "d", FNT, 1.6], ["e", "f", GLD, 2.2]], lens: [["a", "b", "15", 1, 13], ["d", "c", "12", -1, 12]], cap: "How long is the gold segment?", ok: eq(dist(E, F), 40 / 3) }, 440, 290);
  })();

  PROB["2012-lehigh-math-contest-18"] = (() => {
    const O = [-6, 0], P = [15, 0], X = [0, 8], Y = [0, -8];
    return planeFig({ pts: { o: O, p: P, x: X, y: Y }, quiet: ["o", "p", "x", "y"], circles: [[O, 10, ACC, 1.8, ACCS], [P, 17, DIM, 1.8]], segs: [["x", "y", GLD, 2], ["o", "x", FNT, 1.6], ["p", "x", FNT, 1.6]], more: at => [O, P, X, Y].map(q => dot(at(q))), lens: [["o", "x", "10", -1, 12], ["p", "x", "17", -1, 13]], cap: "One of the positions. The gold chord has length 16.", ok: eq(dist(O, X), 10) && eq(dist(P, X), 17) }, 500, 390);
  })();

  PROB["2012-lehigh-math-contest-24"] = (() => {
    const R = Math.sqrt(3), cs = [[0, 0], ...[0, 1, 2, 3, 4, 5].map(k => onC([0, 0], R, 60 * k))], out = [], arc = (O, a, b) => Array.from({ length: 13 }, (_, i) => onC(O, 1, a + (b - a) * i / 12));
    const lensOf = (P, Q) => { const t = Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180 / Math.PI; return [...arc(P, t - 30, t + 30), ...arc(Q, t + 150, t + 210)]; };
    for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) if (eq(dist(cs[i], cs[j]), R)) out.push(lensOf(cs[i], cs[j]));
    return planeFig({ pts: { l: [-R - 1, 0], r: [R + 1, 0], u: [0, 2.5], d: [0, -2.5] }, quiet: ["l", "r", "u", "d"], circles: cs.map(c => [c, 1, DIM, 1.5, "none", 1]), more: at => out.map(p => poly(p.map(at), ACC, 1.5, ACCS)), cap: "The common regions are blue.", ok: out.length === 12 }, 420, 430);
  })();

  PROB["2012-lehigh-math-contest-33"] = (() => {
    const x = 1.1, h = Math.sqrt(0.39), A = [0, 0], B = [2, 0], C = [x + 1, h], D = [x, h];
    return planeFig({ pts: { a: A, b: B, c: C, d: D }, quiet: ["a", "b", "c", "d"], polys: [["a b c d", DIM, ACCS]], segs: [["a", "c", GLD, 1.8], ["b", "d", GLD, 1.8]], cap: "Long base, long leg and long diagonal are each twice the short one.", ok: eq(dist(A, D), 2 * dist(B, C)) && eq(dist(A, C), 2 * dist(B, D)) }, 480, 250);
  })();

  // ---- Lehigh 2008 to 2011 -------------------------------------------------------------------------

  PROB["2011-lehigh-math-contest-24"] = (() => {
    const A = [0, 0], B = [1, 0], C = [0.5, Math.sqrt(3) / 2], P = [0.56, 0.24], a = foot(P, A, B), b = foot(P, B, C), c = foot(P, C, A);
    return planeFig({ pts: { A, B, C, P, x: a, y: b, z: c }, quiet: ["A", "B", "C", "x", "y", "z"], polys: [["A B C", DIM, ACCS]], segs: [["P", "x", GLD, 1.9], ["P", "y", GLD, 1.9], ["P", "z", GLD, 1.9]], right: [["x", "A", "P"], ["y", "C", "P"], ["z", "A", "P"]], lens: [["A", "B", "1", 1, 13]], place: { P: [13, 13] }, cap: "S(P) is the sum of the three gold lengths.", ok: eq(dist(P, a) + dist(P, b) + dist(P, c), Math.sqrt(3) / 2) }, 380, 370);
  })();

  PROB["2010-lehigh-math-contest-11"] = (() => {
    const w = Math.SQRT2;
    return planeFig({ pts: { a: [0, 0], b: [w, 0], c: [w, 1], d: [0, 1], m: [w / 2, 0], n: [w / 2, 1] }, quiet: ["a", "b", "c", "d", "m", "n"], polys: [["a b c d", DIM], ["a m n d", ACC, ACCS]], segs: [["m", "n", GLD, 1.9, "6 4"]], cap: "Blue: the sheet after folding. It has the same shape as the whole sheet.", ok: eq(w / 1, 1 / (w / 2)) }, 420, 340);
  })();

  PROB["2010-lehigh-math-contest-18"] = (() => {
    const A = [0, 0], C = [24, 0], D = [14, 0], B = [14, Math.sqrt(429)];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["B", "D", GLD, 1.9]], right: [["D", "A", "B"]], lens: [["A", "B", "25", -1, 14], ["B", "C", "23", -1, 14]], place: { D: [0, 18], A: [-11, 12], C: [11, 12] }, cap: "AC = 24", ok: eq(dist(A, B), 25) && eq(dist(B, C), 23) }, 380, 370);
  })();

  PROB["2010-lehigh-math-contest-26"] = (() => {
    const t = Math.asin(0.6), O = [0, 0], A = [-6, 0], C = [6, 0], B = [5 * Math.cos(t), -5 * Math.sin(t)], D = mul(B, -1);
    return planeFig({ pts: { a: A, b: B, c: C, d: D, o: O }, quiet: ["a", "b", "c", "d", "o"], polys: [["a b c d", DIM, ACCS]], segs: [["a", "c", GLD, 1.8], ["b", "d", GLD, 1.8]], arcs: [["o", "b", "c", 22, "θ"]], lens: [["a", "o", "6", 1, 12], ["o", "d", "5", 1, 12]], cap: "The diagonals have lengths 12 and 10, and the area is 36.", ok: eq(dist(A, B) ** 2, 109) }, 460, 300);
  })();

  PROB["2010-lehigh-math-contest-40"] = (() => {
    const R = 5, x = Math.sqrt(R * R - 18), A = [x, 0], t = Math.acos(1.5 / x), u = [Math.cos(Math.PI - t), Math.sin(Math.PI - t)], c1 = add(A, mul(u, 6)), k = [-u[0], u[1]], c2 = add(A, mul(k, 3)), D = [x, Math.sqrt(18)], arc = Array.from({ length: 61 }, (_, i) => onC([0, 0], R, 3 * i));
    return planeFig({ pts: { A, B: c1, C: c2, D, E: [-R, 0], F: [R, 0] }, polys: [["A B C", ACC, ACCS]], segs: [["E", "F"], ["A", "D", GLD, 1.9], ["B", "E", FNT, 1.4], ["C", "F", FNT, 1.4]], more: at => [pline(arc.map(at), DIM, 1.8)], lens: [["A", "B", "6", 1, 13], ["A", "C", "3", 1, 13]], place: { A: [0, 18], E: [-4, 18], F: [4, 18], B: [-10, -8], D: [2, -12], C: [13, -4] }, cap: "", ok: eq(Math.hypot(...c1), R) && eq(Math.hypot(...c2), R) }, 480, 310);
  })();

  PROB["2009-lehigh-math-contest-8"] = (() => planeFig({ pts: { a: [0, 0], b: [2, 0], c: [3, 0] }, circles: [[[0, 0], 4, DIM, 1.8], [[2, 0], 2, ACC, 1.8, ACCS], [[3, 0], 1, ACC, 1.8, "var(--bg-card)"]], quiet: ["a", "b", "c"], more: at => [dot(at([0, 0])), dot(at([2, 0])), txt(at([-2.6, 1.2]), "A", undefined, 15), txt(at([1.3, 1]), "B", undefined, 15), txt(at([3, -0.12]), "C", undefined, 15)], cap: "The dots are the centers of A and B.", ok: eq(4 - 2, 2) }, 380, 410))();

  PROB["2009-lehigh-math-contest-19"] = (() => {
    const s = 4, h = s * Math.sqrt(3) / 2, A = [0, 0], B = [s, 0], C = [s * 1.5, h], D = [s / 2, h], O = mul(C, 0.5);
    return planeFig({ pts: { a: A, b: B, c: C, d: D }, quiet: ["a", "b", "c", "d"], circles: [[O, h / 2, ACC, 1.8, ACCS]], polys: [["a b c d", DIM]], arcs: [["a", "b", "d", 26, "60°"]], cap: "", ok: eq(dist(A, D), s) }, 460, 290);
  })();

  PROB["2009-lehigh-math-contest-27"] = (() => {
    const q = ([x, y, z]) => [x + 0.45 * y, z + 0.32 * y], f = a => a.map(q), at3 = (a, at) => f(a).map(at);
    return planeFig({ pts: { a: q([0, 0, 0]), b: q([7, 0, 0]), c: q([7, 5, 0]), d: q([7, 5, 3]), e: q([0, 5, 3]), g: q([0, 0, 3]) }, quiet: ["a", "b", "c", "d", "e", "g"], more: at => [poly(at3([[0, 0, 0], [7, 0, 0], [7, 0, 3], [0, 0, 3]], at), DIM, 1.8, ACCS), poly(at3([[7, 0, 0], [7, 5, 0], [7, 5, 3], [7, 0, 3]], at), DIM, 1.8, ACCS), poly(at3([[0, 0, 3], [7, 0, 3], [7, 5, 3], [0, 5, 3]], at), DIM, 1.8, ACCS), poly(at3([[3, 0, 1], [4, 0, 1], [4, 0, 2], [3, 0, 2]], at), GLD, 1.7, GLDS), poly(at3([[7, 2, 1], [7, 3, 1], [7, 3, 2], [7, 2, 2]], at), GLD, 1.7, GLDS), poly(at3([[3, 2, 3], [4, 2, 3], [4, 3, 3], [3, 3, 3]], at), GLD, 1.7, GLDS)], lens: [["a", "b", "7", 1, 13], ["b", "c", "5", 1, 13], ["a", "g", "3", -1, 12]], cap: "Gold: the openings of the tunnels.", ok: true }, 480, 340);
  })();

  PROB["2009-lehigh-math-contest-32"] = PROB["2009-lehigh-math-contest-33"] = (() => {
    const F = [0, 0], C = [Math.sqrt(5), 0], t = Math.atan(2), d = [-Math.cos(t), Math.sin(t)], A = d, n = [d[1], -d[0]], B = add(A, mul(n, 2)), m = P => [P[0], -P[1]];
    return planeFig({ pts: { A, B, C, D: m(B), E: m(A), F }, polys: [["A B C D E F", DIM, ACCS]], right: [["A", "F", "B"], ["B", "A", "C"], ["D", "C", "E"], ["E", "D", "F"]], lens: [["A", "B", "2", -1, 12], ["B", "C", "2", -1, 12], ["C", "D", "2", -1, 12], ["D", "E", "2", -1, 12], ["E", "F", "1", -1, 12], ["F", "A", "1", -1, 12]], place: { A: [-4, -12], B: [6, -11], C: [13, 4], D: [6, 18], E: [-6, 18], F: [15, 4] }, cap: "", ok: eq(dist(B, C), 2) && eq(dist(A, m(A)), 4 / Math.sqrt(5)) }, 440, 390);
  })();

  PROB["2008-lehigh-math-contest-12"] = (() => {
    const A = [0, 0], B = [6, 0], C = [6, 4], D = [0, 4];
    return planeFig({ pts: { A, B, C, D, p: [2, 0], q: [2, 4], r: [0, 1.6], s: [6, 1.6] }, quiet: ["p", "q", "r", "s"], polys: [["A B C D", DIM, ACCS]], segs: [["p", "q"], ["r", "s"]], place: { A: [-10, 14], B: [10, 14], C: [10, -4], D: [-10, -4] }, cap: "Three of the four areas are 1, 2 and 3. Which ones?", ok: true }, 420, 330);
  })();

  PROB["2008-lehigh-math-contest-32"] = (() => {
    const q = ([x, y, z]) => [x + 0.45 * y, z + 0.36 * y], v = { E: q([0, 0, 0]), F: q([4, 0, 0]), G: q([4, 4, 0]), H: q([0, 4, 0]), A: q([0, 0, 4]), B: q([4, 0, 4]), C: q([4, 4, 4]), D: q([0, 4, 4]), X: q([0, 1, 4]), Y: q([1, 4, 0]), Z: q([4, 0, 1]) };
    return planeFig({ pts: v, polys: [["X Y Z", ACC, ACCS]], segs: [["E", "F"], ["F", "G"], ["G", "C"], ["C", "D"], ["D", "A"], ["A", "B"], ["B", "C"], ["A", "E"], ["B", "F"], ["E", "H", FNT, 1.3, "5 4"], ["H", "G", FNT, 1.3, "5 4"], ["H", "D", FNT, 1.3, "5 4"]], place: { E: [-10, 14], F: [8, 15], G: [13, 6], H: [-11, -5], A: [-13, 2], B: [-10, -8], C: [12, -4], D: [-8, -10], X: [-10, -8], Y: [4, 17], Z: [14, 4] }, cap: "The cube has side 4.", ok: true }, 420, 420);
  })();

  PROB["2008-lehigh-math-contest-40"] = (() => {
    const A = [0, 0], B = [2, 0], C = [2, 2], D = [0, 2], E = [0, 1], F = [1, 2], G = lineInt(A, F, E, B), H = lineInt(A, F, B, D);
    return planeFig({ pts: { A, B, C, D, E, F, G, H }, polys: [["A B C D", DIM], ["D E G H", ACC, ACCS]], segs: [["A", "F"], ["E", "B"], ["B", "D"]], place: { A: [-10, 14], B: [10, 14], C: [10, -4], D: [-10, -4], E: [-13, 4], F: [0, -12], G: [13, 0], H: [15, 0] }, cap: "The square has side 2. E and F are midpoints.", ok: eq(dist(A, G), 2 / Math.sqrt(5)) }, 380, 400);
  })();

  // ---- Lehigh 2004 to 2007 -------------------------------------------------------------------------

  PROB["2007-lehigh-math-contest-21"] = (() => {
    const r = 1 - Math.SQRT2 / 2;
    return planeFig({ pts: { A: [0, 0], B: [1, 0], C: [0, 1], o: [r, r], p: [r, 0], q: [0, r] }, quiet: ["A", "B", "C", "o", "p", "q"], polys: [["A B C", DIM]], circles: [[[r, r], r, ACC, 1.8, ACCS]], segs: [["o", "p", GLD, 1.8], ["o", "q", GLD, 1.8]], lens: [["o", "p", "r", 1, 11], ["A", "B", "1", 1, 13], ["A", "C", "1", -1, 13]], right: [["A", "B", "C"]], more: at => [dot(at([r, r]))], cap: "", ok: eq((1 - r) * 2, Math.SQRT2) }, 360, 340);
  })();

  PROB["2007-lehigh-math-contest-29"] = (() => {
    const t = (Math.sqrt(5) - 1) / 2, c = Array.from({ length: 81 }, (_, i) => [1.35 * (i / 80) ** 2, Math.sqrt(1.35) * i / 80]);
    return planeFig({ pts: { O: [0, 0], A: [1, 1], B: [1, 0], C: [1 - t, t], d: [0, 1], e: [1 - t, 0], g: [1, t], x: [1.4, 0], y: [0, 1.25] }, quiet: ["d", "e", "g", "x", "y"], polys: [["O B A d", DIM, ACCS], ["e B g C", GLD, GLDS]], segs: [["O", "x"], ["O", "y"]], more: at => [pline(c.map(at), ACC, 2.1)], place: { O: [-10, 13], A: [-4, -12], B: [2, 17], C: [-10, -9] }, cap: "", ok: eq(t, Math.sqrt(1 - t)) }, 400, 380);
  })();

  PROB["2007-lehigh-math-contest-37"] = (() => {
    const h = Math.sqrt(3) / 2;
    return planeFig({ pts: { a: [0, 0], b: [1, 0], c: [0.5, h], d: [0.5, -h] }, quiet: ["a", "b", "c", "d"], circles: [[[0, 0], 1, ACC, 1.8, ACCS], [[1, 0], 1, ACC, 1.8, ACCS]], polys: [["a c b d", GLD]], segs: [["a", "b", GLD, 1.7]], more: at => [dot(at([0, 0])), dot(at([1, 0]))], lens: [["a", "b", "1", 1, 13]], cap: "", ok: eq(Math.hypot(0.5, h), 1) }, 460, 350);
  })();

  PROB["2006-lehigh-math-contest-8"] = (() => planeFig({ pts: { o: [0, 0], a: [15, 0], b: [0, 20], c: [24, 0], d: [0, 7], t: [0, 23] }, quiet: ["o", "a", "b", "c", "d", "t"], segs: [["o", "t"], ["o", "c"], ["a", "b", ACC, 2.4], ["c", "d", GLD, 2.4]], right: [["o", "a", "b"]], lens: [["o", "a", "15", 1, 13], ["a", "c", "9", 1, 13], ["d", "b", "13", 1, 14]], cap: "Blue: the ladder before. Gold: after.", ok: eq(Math.hypot(15, 20), Math.hypot(24, 7)) }, 420, 400))();

  PROB["2006-lehigh-math-contest-12"] = (() => {
    const P = onC([0, 0], 8, 38);
    return planeFig({ pts: { P, A: [P[0], 0], B: [0, P[1]], O: [0, 0], a: [8, 0], b: [0, 8], c: [-8, 0], d: [0, -8] }, quiet: ["a", "b", "c", "d"], circles: [[[0, 0], 8, DIM, 1.8]], polys: [["O A P B", "none", ACCS]], segs: [["a", "c"], ["b", "d"], ["P", "A", ACC, 1.8], ["P", "B", ACC, 1.8], ["A", "B", GLD, 2]], right: [["A", "P", "O"], ["B", "P", "O"]], lens: [["A", "B", "8", 1, 11]], place: { P: [13, -7], A: [2, 17], B: [-13, 4], O: [-11, 15] }, cap: "", ok: eq(dist([P[0], 0], [0, P[1]]), 8) }, 380, 400);
  })();

  PROB["2006-lehigh-math-contest-14"] = (() => {
    const b = 4.4;
    return planeFig({ pts: { A: [7, 4], B: [b, 2], C: [b, 0], D: [-5, -3], a: [-6.5, 2], c: [8.5, 2], d: [-6.5, 0], e: [8.5, 0] }, quiet: ["a", "c", "d", "e"], segs: [["a", "c"], ["d", "e"], ["A", "B", ACC, 2.2], ["B", "C", ACC, 2.2], ["C", "D", ACC, 2.2]], more: at => [txt(at([-5.7, 2.35]), "y = 2", undefined, 13), txt(at([-5.7, 0.35]), "y = 0", undefined, 13)], place: { A: [8, -11], B: [-10, -10], C: [10, 16], D: [-12, 8] }, cap: "One path of this kind. It is not the shortest one.", ok: Math.abs(b - 2.2) > 1 }, 480, 290);
  })();

  PROB["2006-lehigh-math-contest-16"] = (() => {
    const x = 0.5 ** (1 / 3), y = 2 * x, c = Array.from({ length: 71 }, (_, i) => 0.6 + 1.4 * i / 70), f = u => [u, 1 / (u * u)];
    return planeFig({ pts: { a: [-x, 0], b: [x, 0], c: [x, y], d: [-x, y], l: [-2.1, 0], r: [2.1, 0], t: [0, 3], o: [0, 0] }, quiet: ["a", "b", "c", "d", "l", "r", "t", "o"], polys: [["a b c d", ACC, ACCS]], segs: [["l", "r"], ["o", "t"]], more: at => [pline(c.map(u => at(f(u))), GLD, 2.1), pline(c.map(u => at([-u, 1 / (u * u)])), GLD, 2.1)], cap: "Gold: the curve y = 1/x². The square is blue.", ok: eq(1 / (x * x), y) }, 440, 390);
  })();

  PROB["2006-lehigh-math-contest-18"] = (() => {
    const C = [0, 0], A = [12, 0], B = [0, 9], m = k => [mul(A, k), mul(B, k)], [p, q] = m(2 / 3), [r, s] = m(4 / 9);
    return planeFig({ pts: { A, B, C, p, q, r, s }, quiet: ["A", "B", "C", "p", "q", "r", "s"], polys: [["p q s r", "none", ACCS], ["A B C", DIM]], segs: [["p", "q", ACC, 1.8], ["r", "s", ACC, 1.8]], right: [["C", "A", "B"]], lens: [["C", "A", "12", 1, 13], ["C", "B", "9", -1, 13], ["A", "B", "15", 1, 13]], cap: "The area of the blue trapezoid is asked for.", ok: eq(dist(A, B), 15) }, 440, 370);
  })();

  PROB["2006-lehigh-math-contest-21"] = (() => {
    const B = [0, 0], E = [6, 0], C = [1.6, -1.6], D = [4.4, -1.6], A = [3, 3 * Math.tan(55 * Math.PI / 180)];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D E", DIM, ACCS]], segs: [["B", "E", GLD, 1.9]], place: { A: [0, -12], B: [-13, 4], C: [-6, 17], D: [6, 17], E: [13, 4] }, cap: "Triangle ABE and trapezoid BCDE are isosceles.", ok: eq(dist(B, C), dist(D, E)) }, 380, 390);
  })();

  PROB["2006-lehigh-math-contest-26"] = PROB["2006-lehigh-math-contest-40"] = (() => {
    const s = (1 + Math.sqrt(5)) / 2, t = Math.PI / 180, A = [0, 0], C = [1 + s, 0], P = [1, 0], B = [s * Math.cos(36 * t), s * Math.sin(36 * t)], D = [B[0], -B[1]];
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", GLD, 1.8], ["P", "B", GLD, 1.8], ["P", "D", GLD, 1.8]], lens: [["A", "P", "1", 1, 12], ["P", "B", "1", 1, 11], ["P", "D", "1", -1, 11], ["P", "C", "s", 1, 12], ["A", "B", "s", -1, 12], ["B", "C", "s", -1, 12]], place: { P: [-3, -12], A: [-12, 4], C: [12, 4] }, cap: "", ok: eq(dist(P, B), 1) && eq(dist(B, C), s) }, 460, 360);
  })();

  PROB["2006-lehigh-math-contest-34"] = (() => {
    const r = 1, b = 62 * Math.PI / 180, w = 86 * Math.PI / 180, n = [[-Math.sin(b), Math.cos(b)], [Math.cos(w), Math.sin(w)], [Math.sin(b), Math.cos(b)]], it = (p, q) => { const d = p[0] * q[1] - p[1] * q[0]; return [(q[1] - p[1]) / d, (p[0] - q[0]) / d]; };
    const B = [-r / Math.sin(b), 0], C = [r / Math.sin(b), 0], A = it(n[0], n[1]), D = it(n[1], n[2]), arc = Array.from({ length: 61 }, (_, i) => onC([0, 0], 1, 3 * i));
    return planeFig({ pts: { A, B, C, D, O: [0, 0] }, more: at => [poly(arc.map(at), ACC, 1.8, ACCS), txt(at([-1.12, 0.62]), "4", undefined, 14), txt(at([1.06, 0.62]), "5", undefined, 14)], polys: [["A B C D", DIM]], segs: [["O", "A", GLD, 1.6], ["O", "D", GLD, 1.6]], place: { O: [0, 18], A: [-6, -10], D: [6, -10], B: [-10, 14], C: [10, 14] }, cap: "O is the midpoint of BC. Not drawn to scale.", ok: eq(dist(A, B) * dist(C, D) * 4, dist(B, C) ** 2) }, 420, 320);
  })();

  PROB["2006-lehigh-math-contest-38"] = (() => {
    const v = i => onC([0, 0], 1, 150 - 30 * i), o = { O: [0, 0] }; for (let i = 0; i < 12; i++) o["v" + i] = v(i);
    return planeFig({ pts: o, quiet: ["v0", "v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8", "v9", "v10", "v11"], polys: [["v0 v1 v2 v3 v4", "none", ACCS], ["v0 v1 v2 v3 v4 v5 v6 v7 v8 v9 v10 v11", DIM]], segs: [["v0", "v4", ACC, 1.8], ["O", "v0", GLD, 1.5], ["O", "v1", GLD, 1.5], ["O", "v2", GLD, 1.5], ["O", "v3", GLD, 1.5], ["O", "v4", GLD, 1.5]], more: at => [0, 1, 2, 3, 4].map(i => txt(at(mul(v(i), 1.13)), "A" + "₁₂₃₄₅"[i], undefined, 14)), lens: [["v0", "v1", "2", -1, 12]], place: { O: [0, 17] }, cap: "", ok: eq(dist(v(0), v(1)), dist(v(4), v(5))) }, 400, 420);
  })();

  PROB["2005-lehigh-math-contest-17"] = (() => {
    const q = ([x, y, z]) => [x + 0.45 * y, z + 0.36 * y], v = { a: q([0, 0, 0]), b: q([2, 0, 0]), c: q([2, 2, 0]), d: q([0, 2, 0]), e: q([0, 0, 2]), f: q([2, 0, 2]), g: q([2, 2, 2]), h: q([0, 2, 2]), T: q([1, 1, 2]), U: q([1, 1, 0]), L: q([0, 1, 1]), R: q([2, 1, 1]), F: q([1, 0, 1]), K: q([1, 2, 1]) }, S = [["T", "L"], ["T", "R"], ["T", "F"], ["U", "L"], ["U", "R"], ["U", "F"], ["L", "F"], ["F", "R"]];
    return planeFig({ pts: v, quiet: Object.keys(v), polys: [["T R U L", "none", ACCS]], segs: [["a", "b"], ["b", "c"], ["c", "g"], ["g", "h"], ["h", "e"], ["e", "f"], ["f", "g"], ["a", "e"], ["b", "f"], ["a", "d", FNT, 1.2, "5 4"], ["d", "c", FNT, 1.2, "5 4"], ["d", "h", FNT, 1.2, "5 4"], ...S.map(s => [...s, ACC, 1.8]), ["T", "K", ACC, 1.3, "5 4"], ["U", "K", ACC, 1.3, "5 4"], ["L", "K", ACC, 1.3, "5 4"], ["R", "K", ACC, 1.3, "5 4"]], cap: "", ok: true }, 380, 350);
  })();

  PROB["2005-lehigh-math-contest-22"] = (() => {
    const r = Math.SQRT2 - 1, c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    return planeFig({ pts: { a: c[0], b: c[1], c: c[2], d: c[3] }, quiet: ["a", "b", "c", "d"], circles: [...c.map(p => [p, 1, DIM, 1.8]), [[0, 0], r, ACC, 1.8, ACCS]], polys: [["a b c d", FNT]], segs: [["a", "c", GLD, 1.7]], cap: "The square of the centers has side 2.", ok: eq(2 + 2 * r, 2 * Math.SQRT2) }, 380, 400);
  })();

  PROB["2005-lehigh-math-contest-29"] = (() => {
    const B = [0, 0], C = [2, 0], A = [0, 1], D = [2, 1], E = [1, Math.sqrt(3)], M = mul(add(E, C), 0.5);
    return planeFig({ pts: { A, B, C, D, E, M }, polys: [["A B C D", DIM], ["B C E", ACC, ACCS]], segs: [["M", "D", GLD, 1.9]], place: { A: [-10, -6], B: [-10, 14], C: [10, 14], D: [12, -5], E: [0, -12], M: [10, -9] }, cap: "BC = 2 AB, and M is the midpoint of EC.", ok: eq(dist(C, M), dist(C, D)) }, 420, 390);
  })();

  PROB["2005-lehigh-math-contest-38"] = (() => {
    const h = Math.sqrt(3), A = [0, h], B = [-1, 0], C = [1, 0], D = [-0.5, h / 2], E = [0.5, h / 2], x = (Math.sqrt(5) - 1) / 2, F = [0.5 + x, h / 2], G = [-0.5 - x, h / 2], O = [0, h / 3], R = 2 / h;
    return planeFig({ pts: { A, B, C, D, E, F, g: G }, quiet: ["g"], circles: [[O, R, DIM, 1.8]], polys: [["A B C", ACC, ACCS]], segs: [["g", "D", FNT, 1.4, "5 4"], ["D", "F", GLD, 2]], place: { A: [0, -12], B: [-12, 8], C: [12, 8], D: [-9, -10], E: [10, -9], F: [13, 0] }, cap: "", ok: eq(dist(O, F), R) }, 380, 400);
  })();

  PROB["2004-lehigh-math-contest-22"] = (() => {
    const Q = [0.5, Math.sqrt(4 - 0.25)];
    return planeFig({ pts: { O: [0, 0], P: [8, 0], Q, l: [-2, 0] }, quiet: ["l"], circles: [[[0, 0], 2, DIM, 1.8, ACCS]], segs: [["O", "P"], ["O", "Q", GLD, 1.8], ["P", "Q", ACC, 2]], right: [["Q", "O", "P"]], lens: [["O", "Q", "2", -1, 11], ["O", "P", "8", 1, 13]], place: { O: [-9, 13], P: [11, 5], Q: [3, -12] }, cap: "", ok: eq(dist(Q, [8, 0]) ** 2, 60) }, 470, 270);
  })();

  // ---- Lehigh 1999 to 2003 -------------------------------------------------------------------------

  PROB["2003-lehigh-math-contest-22"] = (() => {
    const p = 1.4, q = Math.sqrt(4 - p * p), r = Math.sqrt(9 - q * q), s = Math.sqrt(16 - r * r);
    return planeFig({ pts: { a: [-p, 0], b: [0, q], c: [r, 0], d: [0, -s], o: [0, 0] }, quiet: ["a", "b", "c", "d", "o"], polys: [["a b c d", DIM, ACCS]], segs: [["a", "c", GLD, 1.8], ["b", "d", GLD, 1.8]], right: [["o", "c", "b"]], lens: [["a", "o", "p", 1, 11], ["b", "o", "q", 1, 11], ["o", "c", "r", 1, 11], ["o", "d", "s", 1, 11]], cap: "The diagonals cut each other into p, q, r and s.", ok: eq(Math.hypot(p, q), 2) && eq(Math.hypot(r, s), 4) }, 380, 390);
  })();

  PROB["2003-lehigh-math-contest-33"] = (() => {
    const A = [0, 0], B = [8, 0], t = Math.acos(11 / 16), C = [4 * Math.cos(t), 4 * Math.sin(t)];
    return planeFig({ pts: { A, B, C }, circles: [[A, 3, DIM, 1.7], [B, 5, DIM, 1.7], [C, 1, DIM, 1.7]], polys: [["A B C", ACC, ACCS]], place: { A: [-8, 14], B: [10, 13], C: [-2, -11] }, cap: "The radii at A and B are 3 and 5.", ok: eq(dist(B, C), 6) }, 480, 370);
  })();

  PROB["2003-lehigh-math-contest-36"] = (() => {
    const h = Math.sqrt(3), O = [0, h / 3], t = 2 * Math.PI / 3, rot = (p, k) => { const x = p[0], y = p[1] - O[1], c = Math.cos(k * t), s = Math.sin(k * t); return [x * c - y * s, O[1] + x * s + y * c]; }, q = [[-1, 0], [1, 0], [1, 2], [-1, 2]], S = [0, 1, 2].map(k => q.map(p => rot(p, k))), a = 2 * h - 1;
    return planeFig({ pts: { a: [-a, 2], b: [a, 2], c: [0, 2 - a * h] }, quiet: ["a", "b", "c"], polys: [["a b c", GLD]], more: at => [...S.map(s => poly(s.map(at), DIM, 1.6, "none")), poly([[-1, 0], [1, 0], [0, h]].map(at), ACC, 1.9, ACCS)], cap: "Blue: the given triangle. Gold: the triangle asked for.", ok: eq(O[1] - (2 - a * h), 2 * (2 - O[1])) }, 420, 400);
  })();

  PROB["2002-lehigh-math-contest-4"] = (() => planeFig({ pts: { a: [0, 0], b: [4, 0], c: [4, 4], d: [0, 4], m: [2, 0], n: [2, 4], p: [0, 2], q: [4, 2] }, quiet: ["a", "b", "c", "d", "m", "n", "p", "q"], polys: [["a b c d", DIM]], circles: [[[2, 2], Math.SQRT2, ACC, 1.8, ACCS]], segs: [["m", "n"], ["p", "q"]], more: at => [[1, 1], [3, 1], [3, 3], [1, 3]].map(p => dot(at(p))), cap: "The area of the large square is 16.", ok: eq(Math.hypot(1, 1), Math.SQRT2) }, 340, 360))();

  PROB["2002-lehigh-math-contest-11"] = (() => {
    const x = 8 / 3, A = [0, 3], B = [4, 0], C = [x, 5], D = [-x, 5];
    return planeFig({ pts: { A, B, C, D, o: [0, 0], u: [0, 6], v: [5, 0], w: [-3.2, 0] }, quiet: ["o", "u", "v", "w"], segs: [["w", "v", FNT, 1.4], ["o", "u", FNT, 1.4], ["D", "B", GLD, 1.6, "5 4"], ["D", "C", GLD, 1.6, "5 4"]], polys: [["A B C", ACC, ACCS]], place: { A: [-13, 6], B: [4, 17], C: [8, -9], D: [-6, -9] }, cap: "A = (0, 3), B = (4, 0), and C has the height 5.", ok: eq(Math.abs(4 * 2 + 3 * x) / 2, 8) }, 460, 370);
  })();

  PROB["2002-lehigh-math-contest-17"] = (() => {
    const O = [1, 0.75];
    return planeFig({ pts: { a: [0, 0], b: [2, 0], c: [2, 2], d: [0, 2], o: O, m: [1, 0], t: [1, 2] }, quiet: ["a", "b", "c", "d", "o", "m", "t"], circles: [[O, 1.25, DIM, 1.8]], polys: [["a b c d", ACC, ACCS]], segs: [["o", "a", GLD, 1.8], ["o", "t", GLD, 1.8], ["o", "m", GLD, 1.4, "5 4"]], right: [["m", "a", "o"]], lens: [["o", "a", "r", -1, 11], ["o", "t", "r", 1, 11]], more: at => [dot(at(O))], cap: "The square has side 2.", ok: eq(dist(O, [0, 0]), 1.25) }, 380, 400);
  })();

  PROB["2002-lehigh-math-contest-27"] = (() => {
    const h = Math.sqrt(3), A = [0, 0], B = [2, 0], C = [1, h], M = [1, 0], P = onC(A, 1, -60), arc = Array.from({ length: 31 }, (_, i) => onC(A, 1, -60 + 2 * i));
    return planeFig({ pts: { A, B, C, M, P }, circles: [[A, 1, DIM, 1.7]], polys: [["A B C", DIM]], segs: [["A", "P", GLD, 1.7], ["B", "P", ACC, 1.8]], right: [["P", "A", "B"]], more: at => [poly([...arc, B].map(at), ACC, 1.8, ACCS)], place: { A: [-11, -4], B: [13, 4], C: [0, -12], M: [9, -9], P: [2, 17] }, cap: "The area of the blue region is asked for.", ok: eq(dist(B, P), h) }, 400, 400);
  })();

  PROB["2002-lehigh-math-contest-35"] = (() => {
    const A = [0, 0], B = [6, 0], C = [1.3, 4.6], D = [3, 0], F = add(mul(B, 2 / 3), mul(C, 1 / 3)), E = add(mul(B, 1 / 3), mul(C, 2 / 3)), G = lineInt(A, E, C, D);
    return planeFig({ pts: { A, B, C, D, E, F, G }, polys: [["A B C", DIM, ACCS]], segs: [["A", "E", ACC, 1.8], ["C", "D", ACC, 1.8], ["D", "F", GLD, 1.8]], place: { A: [-10, 14], B: [10, 14], C: [0, -12], D: [0, 18], E: [12, -6], F: [12, -6], G: [-13, 0] }, cap: "F is the midpoint of BE. Not drawn to scale.", ok: eq(dist(G, C), dist(G, D)) }, 440, 370);
  })();

  PROB["2001-lehigh-math-contest-22"] = (() => {
    const h = Math.sqrt(40);
    return planeFig({ pts: { a: [-9, h], b: [9, h], c: [-3, h], d: [3, h], o: [0, 0], m: [0, h] }, quiet: ["a", "b", "c", "d", "o", "m"], circles: [[[0, 0], 11, DIM, 1.8], [[0, 0], 7, DIM, 1.8]], segs: [["a", "b", ACC, 2.1], ["o", "m", GLD, 1.6], ["o", "d", GLD, 1.7], ["o", "b", GLD, 1.7]], right: [["m", "o", "b"]], more: at => [dot(at([-3, h])), dot(at([3, h])), dot(at([0, 0]))], lens: [["o", "b", "11", 1, 12], ["o", "m", "h", -1, 11], ["c", "m", "k", -1, 11], ["m", "d", "k", -1, 11], ["d", "b", "2k", -1, 11], ["a", "c", "2k", -1, 11]], cap: "The radii are 7 and 11.", ok: eq(Math.hypot(9, h), 11) && eq(Math.hypot(3, h), 7) }, 400, 420);
  })();

  PROB["2001-lehigh-math-contest-25"] = (() => {
    const l = 2 - Math.SQRT2, s = Math.SQRT1_2;
    return planeFig({ pts: { a: [-1, -1], b: [1, -1], c: [1, 1], d: [-1, 1], p: [1 - l, 1], q: [1, 1 - l], o: [0, 0] }, quiet: ["a", "b", "c", "d", "p", "q", "o"], polys: [["a b c d", DIM], ["p c q", ACC, ACCS]], circles: [[[0, 0], 1, DIM, 1.8]], segs: [["o", "c", GLD, 1.6, "5 4"]], more: at => [dot(at([0, 0])), dot(at([s, s]))], cap: "", ok: eq(dist([1 - l, 1], [1, 1 - l]) / 2, Math.SQRT2 - 1) }, 340, 340);
  })();

  PROB["2001-lehigh-math-contest-34"] = (() => {
    const v = i => onC([0, 0], 1, 60 * i), h = Math.sqrt(3) / 2, y = Math.sqrt(3) - 1.5, T = [0, Math.sqrt(3)], w = Math.sqrt(3) / 2;
    return planeFig({ pts: { a: v(0), b: v(1), c: v(2), d: v(3), e: v(4), f: v(5), t: T, p: [-w, T[1] - 1.5], q: [w, T[1] - 1.5] }, quiet: ["a", "b", "c", "d", "e", "f", "t", "p", "q"], polys: [["b c p q", "none", ACCS], ["a b c d e f", DIM]], segs: [["p", "q", ACC, 2.1], ["b", "t", GLD, 1.6, "5 4"], ["c", "t", GLD, 1.6, "5 4"]], lens: [["p", "q", "s", 1, 13], ["b", "c", "1", 1, 12]], cap: "", ok: eq(y, T[1] - 1.5) && eq(w * w * 4 - 1, 2) }, 400, 440);
  })();

  PROB["2000-lehigh-math-contest-25"] = (() => {
    const R = Math.sqrt(18), T = [0, 3], P = [3, 3];
    return planeFig({ pts: { O: [0, 0], T, P }, circles: [[[0, 0], R, DIM, 1.8], [[0, 0], 3, DIM, 1.8, ACCS]], segs: [["O", "T", GLD, 1.8], ["O", "P", GLD, 1.8], ["T", "P", ACC, 2.1]], right: [["T", "O", "P"]], place: { O: [-10, 12], T: [-5, -11], P: [12, -7] }, lens: [["O", "T", "3", -1, 11]], cap: "", ok: eq(dist([0, 0], P), R) }, 380, 390);
  })();

  PROB["2000-lehigh-math-contest-30"] = (() => {
    const h = Math.sqrt(3), A = [4 * h, 0], B = [0, 0], C = [0, 4], P = [h, 0], Q = [0, 2], R = [1.5 * h, 2.5];
    return planeFig({ pts: { A, B, C, P, Q, R }, polys: [["A B C", DIM], ["P Q R", ACC, ACCS]], right: [["B", "A", "C"]], arcs: [["A", "C", "B", 34, "30°"]], lens: [["B", "Q", "2", 1, 11], ["Q", "C", "2", 1, 11]], place: { A: [10, 13], B: [-10, 14], C: [-6, -10], P: [0, 18], Q: [-12, 4], R: [8, -10] }, cap: "", ok: eq(dist(P, R), dist(P, Q)) && eq(dist(Q, R), dist(P, Q)) }, 480, 330);
  })();

  PROB["2000-lehigh-math-contest-37"] = (() => {
    const arc = (c, p) => { const r = dist(c, p), a = Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI; return Array.from({ length: 46 }, (_, i) => onC(c, r, a - 2 * i)); }, a1 = arc([2, 0], [1, 1]), a2 = arc([5, 0], [3, 1]), a3 = arc([7, 0], [6, 2]), path = [...a1, ...a2, ...a3];
    return planeFig({ pts: { a: [0, 0], b: [2, 0], c: [2, 3], d: [0, 3], x: [-0.4, 0], y: [10, 0], p: [1, 1], u: [1, 0], q: [3, 1], r: [6, 2], s: [9, 1], v: [9, 0], e: [5, 0], f: [7, 0] }, quiet: ["a", "b", "c", "d", "x", "y", "p", "u", "q", "r", "s", "v", "e", "f"], polys: [["a b c d", DIM]], more: at => [poly([[1, 0], ...path, [9, 0]].map(at), "none", 0, ACCS), pline(path.map(at), ACC, 2.1), ...[[1, 1], [3, 1], [6, 2], [9, 1]].map(p => dot(at(p), ACC))], segs: [["x", "y"], ["p", "u", GLD, 1.4], ["p", "b", GLD, 1.4], ["b", "q", GLD, 1.4], ["q", "e", GLD, 1.4], ["e", "r", GLD, 1.4], ["r", "f", GLD, 1.4], ["f", "s", GLD, 1.4], ["s", "v", GLD, 1.4]], cap: "The path of the point (1, 1), and the rectangle at the start.", ok: eq(a1[45][0], 3) && eq(a2[45][1], 2) && eq(a3[45][0], 9) }, 520, 260);
  })();

  PROB["1999-lehigh-math-contest-5"] = (() => {
    const D = [0, 0], C = [1, 0], B = [1, 1], A = [0, 1], E = [0.5, 1 + Math.sqrt(3) / 2];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM], ["A B E", ACC, ACCS]], segs: [["E", "C", GLD, 1.9], ["E", "D", GLD, 1.9]], place: { A: [-13, 2], B: [13, 2], C: [9, 14], D: [-9, 14], E: [0, -12] }, cap: "", ok: eq(dist(A, E), 1) && eq(dist(B, E), 1) }, 300, 440);
  })();

  PROB["1999-lehigh-math-contest-19"] = (() => {
    const v = [onC([0, 0], 1, 30), onC([0, 0], 1, 150), [0, -1]], arc = Array.from({ length: 61 }, (_, i) => onC([0, 0], 1, 30 + 2 * i));
    return planeFig({ pts: { a: v[0], b: v[1], c: v[2], o: [0, 0] }, quiet: ["a", "b", "c", "o"], circles: [[[0, 0], 1, DIM, 1.8]], polys: [["a b c", DIM]], more: at => [poly(arc.map(at), ACC, 1.8, ACCS), dot(at([0, 0]))], segs: [["o", "a", GLD, 1.7], ["o", "b", GLD, 1.7]], lens: [["o", "a", "1", 1, 11], ["o", "b", "1", -1, 11]], arcs: [["o", "a", "b", 20, ""]], cap: "", ok: eq(dist(v[0], v[1]), Math.sqrt(3)) }, 360, 380);
  })();

  PROB["1999-lehigh-math-contest-35"] = (() => {
    const q = 2, r = 0.5;
    return planeFig({ pts: { O: [0, 0], Q: [q, 1], R: [r, -1], a: [-1.8, 1], b: [3, 1], c: [-1.8, -1], d: [3, -1] }, quiet: ["a", "b", "c", "d"], circles: [[[0, 0], 1, DIM, 1.8, ACCS]], segs: [["a", "b"], ["c", "d"], ["Q", "R", ACC, 2.1], ["O", "Q", GLD, 1.7], ["O", "R", GLD, 1.7]], place: { O: [-11, 4], Q: [2, -12], R: [2, 18] }, cap: "Q = (x₂, 1) and R = (x₁, −1)", ok: eq((q + r) / Math.hypot(q - r, 2), 1) }, 470, 300);
  })();

  // ---- UMD Part I, 2018 to 2025 --------------------------------------------------------------------

  PROB["2025-umd-hsmc-part-i-22"] = (() => {
    const A = [0, 39], I = [7, 15], J = mul(add(mul(A, 3), mul(I, 5)), 1 / 8), r = 75 / 8;
    // tangents from A to the incircle
    const d = dist(A, I), t = Math.asin(15 / d), b = Math.atan2(I[1] - A[1], I[0] - A[0]), at0 = a => [A[0] - A[1] * Math.cos(a) / Math.sin(a), 0], B = at0(b - t), C = at0(b + t);
    return planeFig({ pts: { A, B, C, I, J }, circles: [[I, 15, DIM, 1.7], [J, r, ACC, 1.8, ACCS]], polys: [["A B C", DIM]], segs: [["A", "I", GLD, 1.7]], place: { A: [0, -12], B: [-8, 15], C: [8, 15], I: [13, 5], J: [13, 0] }, cap: "I = (7, 15). Not all lengths are given in the figure.", ok: eq(dist(J, I), r) && eq(d, 25) }, 420, 420);
  })();

  PROB["2025-umd-hsmc-part-i-24"] = (() => {
    const t = Math.PI / 180, A = [0, 0], at1 = (r, a) => [r * Math.cos(a * t), r * Math.sin(a * t)], D = [1, 0], B = at1(Math.sin(50 * t) / Math.sin(70 * t), 60), C = at1(Math.sin(65 * t) / Math.sin(35 * t), 30);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", GLD, 1.8], ["B", "D", ACC, 1.8]], arcs: [["D", "A", "B", 24, "50°"], ["C", "B", "A", 62, "25°"], ["C", "A", "D", 48, "35°"]], place: { A: [-10, 13], B: [-4, -11], C: [11, -4], D: [4, 17] }, cap: "AC halves the angle at A.", ok: eq(Math.sin(35 * t) / Math.sin(65 * t), dist(A, D) / dist(A, C)) }, 460, 340);
  })();

  PROB["2023-umd-hsmc-part-i-11"] = (() => {
    const s = 2.3, h = s / 2, k = Math.SQRT1_2, x = 2.8;
    return planeFig({ pts: { a: [-h, -h], b: [h, -h], c: [h, h], d: [-h, h], p: [x - k, -k], q: [x + k, -k], r: [x + k, k], u: [x - k, k], o: [x, 0] }, quiet: ["a", "b", "c", "d", "p", "q", "r", "u", "o"], circles: [[[x, 0], 1, ACC, 1.8, ACCS], [[0, 0], h, DIM, 1.8, "var(--bg-card)"]], polys: [["a b c d", ACC, ACCS]], more: at => [`<circle cx="${at([0, 0])[0]}" cy="${at([0, 0])[1]}" r="${at([h, 0])[0] - at([0, 0])[0]}" fill="var(--bg-card)" stroke="${DIM}" stroke-width="1.8"/>`, poly([[x - k, -k], [x + k, -k], [x + k, k], [x - k, k]].map(at), DIM, 1.8, "var(--bg-card)"), seg(at([x, 0]), at([x + k, k]), GLD, 1.7), txt(at([x + 0.25, 0.48]), "r", undefined, 14)], lens: [["a", "b", "s", 1, 13]], cap: "The two blue areas are equal.", ok: true }, 460, 300);
  })();

  PROB["2023-umd-hsmc-part-i-20"] = (() => {
    const t = Math.PI / 6, u = [Math.cos(t), Math.sin(t)], P = [0, 0], Q = [2, 0], S = mul(u, 2), R = add(Q, S), e = (p, d, k) => add(p, mul(d, k));
    return planeFig({ pts: { a: [-1.2, 0], b: [4.9, 0], c: [-0.2, 1], d: [5.4, 1], p: P, q: Q, r: R, s: S, e: e(P, u, -0.7), f: e(P, u, 3.2), g: e(Q, u, -0.7), h: e(Q, u, 3.2), m: [4.4, 0], n: [4.4, 1] }, quiet: ["a", "b", "c", "d", "p", "q", "r", "s", "e", "f", "g", "h", "m", "n"], polys: [["p q r s", ACC, ACCS]], segs: [["a", "b"], ["c", "d"], ["e", "f"], ["g", "h"], ["m", "n", GLD, 1.7, "5 4"]], lens: [["m", "n", "1", 1, 11]], arcs: [["p", "q", "s", 28, "θ"]], cap: "Two strips of width 1.", ok: eq(R[1], 1) }, 500, 260);
  })();

  PROB["2022-umd-hsmc-part-i-20"] = (() => {
    const t = Math.PI / 180, B = [0, 0], C = [10, 0], A = (() => { const b = 45 * t, c = 70 * t, x = 10 * Math.tan(c) / (Math.tan(b) + Math.tan(c)); return [x, x * Math.tan(b)]; })(), H = [A[0], 0], ab = dist(A, B), ac = dist(A, C), D = [10 * ab / (ab + ac), 0];
    return planeFig({ pts: { A, B, C, H, D }, polys: [["A B C", DIM, ACCS]], segs: [["A", "H", GLD, 1.8], ["A", "D", ACC, 1.8]], right: [["H", "C", "A"]], place: { A: [0, -12], B: [-10, 13], C: [10, 13], H: [6, 18], D: [-4, 18] }, cap: "AH is the altitude, AD the angle bisector.", ok: eq(dist(B, D) / dist(D, C), ab / ac) }, 420, 370);
  })();

  PROB["2022-umd-hsmc-part-i-22"] = (() => {
    const v = i => onC([0, 0], 1, 60 * i), h = Math.sqrt(3) / (1 + Math.sqrt(3));
    return planeFig({ pts: { a: v(0), b: v(1), c: v(2), d: v(3), e: v(4), f: v(5), p: [h, h], q: [-h, h], r: [-h, -h], s: [h, -h], o: [0, 0] }, quiet: ["a", "b", "c", "d", "e", "f", "p", "q", "r", "s", "o"], polys: [["a b c d e f", DIM], ["p q r s", ACC, ACCS]], more: at => [dot(at([0, 0]))], cap: "The hexagon has area 1.", ok: eq(h, Math.sqrt(3) * (1 - h)) }, 400, 370);
  })();

  PROB["2021-umd-hsmc-part-i-10"] = (() => planeFig({ pts: { A: [0, -1], B: [1, 0], C: [0, 1], D: [-1, 0], X: [-1, -1], Y: [1, -1], Z: [1, 1], T: [-1, 1] }, polys: [["X Y Z T", DIM], ["A B C D", ACC, ACCS]], place: { A: [0, 18], B: [13, 4], C: [0, -12], D: [-13, 4], X: [-10, 14], Y: [10, 14], Z: [10, -5], T: [-10, -5] }, cap: "One step: from ABCD to XYZT.", ok: true }, 350, 370))();

  PROB["2021-umd-hsmc-part-i-15"] = (() => {
    const s = Math.sqrt(13), u = [2 / s, 3 / s], P = u, Q = [2 - u[0], 3 - u[1]];
    return planeFig({ pts: { a: [0, 0], b: [2, 3], P, Q, l: [-1.4, 0], r: [3.4, 0], d: [0, -1.2], u: [0, 4.2] }, quiet: ["a", "b", "l", "r", "d", "u"], circles: [[[0, 0], 1, DIM, 1.8], [[2, 3], 1, DIM, 1.8]], segs: [["l", "r", FNT, 1.3], ["d", "u", FNT, 1.3], ["a", "b", FNT, 1.3, "5 4"], ["P", "Q", ACC, 2.2]], more: at => [dot(at([0, 0])), dot(at([2, 3])), txt(at([2.1, 3.32]), "(2, 3)", undefined, 13)], place: { P: [12, 6], Q: [13, 5] }, cap: "", ok: eq(dist(P, Q), s - 2) }, 370, 410);
  })();

  PROB["2021-umd-hsmc-part-i-20"] = (() => {
    const c = 8, a = 6, b = 4 + 2 * Math.sqrt(3), A = [0, 0], B = [c, 0], x = (b * b + c * c - a * a) / (2 * c), C = [x, Math.sqrt(b * b - x * x)], M = [3, 0], N = add(B, mul(sub(C, B), 4 / 6)), n = sub(C, B), y = ((N[0] - 3) * n[0] + N[1] * n[1]) / n[1], O = [3, y], P = foot(O, A, C);
    return planeFig({ pts: { A, B, C, M, N, P, O }, polys: [["A B C", DIM, ACCS]], segs: [["O", "M", GLD, 1.8], ["O", "N", GLD, 1.8], ["O", "P", GLD, 1.8]], right: [["M", "B", "O"], ["N", "C", "O"], ["P", "A", "O"]], lens: [["A", "M", "3", 1, 12], ["M", "B", "5", 1, 12], ["B", "N", "4", 1, 12], ["N", "C", "2", 1, 12], ["C", "P", "4", 1, 12]], place: { A: [-10, 14], B: [10, 14], C: [0, -12], M: [0, 18], N: [12, -4], P: [-12, -6], O: [12, 12] }, cap: "", ok: eq(dist(C, P), 4) }, 420, 390);
  })();

  PROB["2019-umd-hsmc-part-i-10"] = (() => {
    const T = onC([0, 0], 4, 50), P = [0, 4 / Math.sin(50 * Math.PI / 180)];
    return planeFig({ pts: { O: [0, 0], P, T, N: [0, 4] }, quiet: ["N"], circles: [[[0, 0], 4, DIM, 1.8, ACCS]], segs: [["O", "P"], ["O", "T", GLD, 1.8], ["P", "T", ACC, 2.1]], right: [["T", "O", "P"]], lens: [["P", "T", "d", -1, 12], ["O", "T", "4000", 1, 20], ["N", "P", "½", 1, 14]], place: { O: [-11, 12], P: [0, -11], T: [13, -4] }, cap: "The tower is drawn much too tall.", ok: eq(Math.hypot(...T), 4) }, 380, 430);
  })();

  PROB["2019-umd-hsmc-part-i-18"] = (() => planeFig({ pts: { a: [0, -20], b: [60, -20], c: [60, 0], d: [0, 0], e: [60, 100], f: [0, 100], g: [60, 120], h: [0, 120], P: [5, -10], Q: [55, 110] }, quiet: ["a", "b", "c", "d", "e", "f", "g", "h"], polys: [["d c e f", DIM, ACCS], ["a b c d", DIM], ["f e g h", DIM]], segs: [["P", "Q", ACC, 2.2]], more: at => [txt(at([44, -13]), "south wall", undefined, 13), txt(at([16, 109]), "north wall", undefined, 13), txt(at([15, 60]), "floor", undefined, 13)], place: { P: [-3, -11], Q: [3, 17] }, cap: "The walls are turned down into the plane of the floor.", ok: eq(dist([5, -10], [55, 110]), 130) }, 300, 480))();

  PROB["2019-umd-hsmc-part-i-22"] = (() => {
    const A = [0, 0], B = [1.2, 0], C = [0, 1.6], t = Math.PI / 180, lens2 = (P, Q) => { const k = dist(P, Q) / 2, a = Math.acos(k) / t, b = Math.atan2(Q[1] - P[1], Q[0] - P[0]) / t, u = []; for (let i = 0; i <= 24; i++) u.push(onC(P, 1, b - a + 2 * a * i / 24)); for (let i = 0; i <= 24; i++) u.push(onC(Q, 1, b + 180 - a + 2 * a * i / 24)); return u; };
    return planeFig({ pts: { A, B, C }, circles: [[A, 1, DIM, 1.6], [B, 1, DIM, 1.6], [C, 1, DIM, 1.6]], more: at => [poly(lens2(A, B).map(at), ACC, 1.8, ACCS), poly(lens2(A, C).map(at), ACC, 1.8, ACCS)], segs: [["A", "B", GLD, 1.6], ["A", "C", GLD, 1.6], ["B", "C", GLD, 1.6]], place: { A: [-10, 13], B: [11, 13], C: [-11, -4] }, cap: "Blue: the region R.", ok: eq(dist(B, C), 2) }, 400, 440);
  })();

  PROB["2019-umd-hsmc-part-i-24"] = (() => {
    const P = [0, 0], A = [-3, 0], C = [4.5, 0], u = [Math.cos(1.25), Math.sin(1.25)], B = mul(u, -2.6), D = mul(u, 3.6), E = circumcenterOf(A, B, P), F = circumcenterOf(B, C, P), G = circumcenterOf(C, D, P), H = circumcenterOf(D, A, P);
    return planeFig({ pts: { A, B, C, D, P, E, F, G, H }, polys: [["A B C D", DIM], ["E F G", "none", ACCS], ["E F G H", ACC]], segs: [["A", "C", GLD, 1.6], ["B", "D", GLD, 1.6], ["E", "G", ACC, 1.4, "5 4"]], place: { A: [-12, 4], B: [0, 18], C: [12, 4], D: [0, -12], P: [12, -9], E: [-10, 14], F: [10, 14], G: [11, -6], H: [-10, -8] }, cap: "E, F, G and H are the four circumcenters.", ok: eq(dist(E, F), dist(G, H)) }, 460, 400);
  })();

  PROB["2018-umd-hsmc-part-i-19"] = PROB["2005-lehigh-math-contest-17"];

  PROB["2018-umd-hsmc-part-i-20"] = (() => {
    const A = [0, 0], B = [3.2, 5.6], C = [7.2, 0], m = (P, k) => mul(P, k);
    return planeFig({ pts: { A, B, C, D: m(C, 1 / 6), E: m(C, 0.5), F: m(B, 1 / 6), G: m(B, 0.5) }, polys: [["E G B C", "none", ACCS], ["A B C", DIM]], segs: [["D", "F", ACC, 1.8], ["E", "G", ACC, 1.8]], place: { A: [-10, 13], B: [0, -12], C: [10, 13], D: [0, 18], E: [0, 18], F: [-12, -3], G: [-12, -3] }, cap: "AD : DE : EC = 1 : 2 : 3", ok: true }, 420, 370);
  })();

  // ---- UMD Part I, 2004 to 2017 --------------------------------------------------------------------

  PROB["2017-umd-hsmc-part-i-16"] = (() => {
    const t = Math.asin(0.6) * 180 / Math.PI, B = onC([0, 0], 1, 90), A = onC([0, 0], 1, 90 + 2 * t), C = onC([0, 0], 1, 90 - 2 * t);
    return planeFig({ pts: { A, B, C, O: [0, 0] }, circles: [[[0, 0], 1, DIM, 1.8]], polys: [["A B C", ACC, ACCS]], segs: [["O", "A", GLD, 1.6], ["O", "B", GLD, 1.6], ["O", "C", GLD, 1.6]], arcs: [["O", "A", "B", 20, "2θ"], ["O", "B", "C", 24, "2θ"]], lens: [["A", "B", "1.2", -1, 15], ["B", "C", "1.2", -1, 15]], place: { A: [-13, 2], B: [0, -12], C: [13, 2], O: [0, 18] }, cap: "The circle has radius 1.", ok: eq(dist(A, B), 1.2) }, 380, 390);
  })();

  PROB["2017-umd-hsmc-part-i-17"] = (() => {
    const B = [0, 0], A = [-7, 5], C = [-5, -7], D = add(A, C), P = [-7, 0], Q = [-5, 0], l = -15, r = 3;
    return planeFig({ pts: { A, B, C, D, P, Q, a: [l, 5], b: [r, 5], c: [l, 0], d: [r, 0], e: [l, -7], f: [r, -7] }, quiet: ["a", "b", "c", "d", "e", "f"], polys: [["A B C D", DIM, ACCS]], segs: [["a", "b", ACC, 1.7], ["c", "d", ACC, 1.7], ["e", "f", ACC, 1.7], ["A", "P", GLD, 1.8], ["C", "Q", GLD, 1.8]], right: [["P", "B", "A"], ["Q", "B", "C"]], lens: [["A", "P", "5", 1, 11], ["Q", "C", "7", -1, 11]], place: { A: [0, -12], B: [8, -10], C: [4, 17], D: [-12, 5], P: [-9, 15], Q: [9, -10] }, cap: "The three blue lines are parallel.", ok: eq(dist(A, B), dist(B, C)) }, 460, 340);
  })();

  PROB["2017-umd-hsmc-part-i-19"] = (() => {
    const h = Math.sqrt(3), a = [-1, 0], b = [1, 0], c = [0, h], s = 1 + h, y = -1;
    return planeFig({ pts: { A: [-s, y], B: [s, y], C: [0, y + s * h], a, b, c, p: [-1, y], q: [1, y] }, quiet: ["A", "B", "C", "a", "b", "c", "p", "q"], polys: [["A B C", DIM], ["a b c", ACC, ACCS]], circles: [[a, 1, DIM, 1.7], [b, 1, DIM, 1.7], [c, 1, DIM, 1.7]], segs: [["a", "p", GLD, 1.7], ["b", "q", GLD, 1.7]], lens: [["a", "p", "1", -1, 10]], right: [["p", "A", "a"], ["q", "B", "b"]], cap: "", ok: eq(y + s * h - h, 2) }, 430, 400);
  })();

  PROB["2017-umd-hsmc-part-i-21"] = (() => {
    const t = Math.PI / 180, B = [0, 0], C = [10, 0], A = [5, 5 * Math.tan(40 * t)], bd = 10 * Math.sin(40 * t) / Math.sin(120 * t), D = [bd * Math.cos(20 * t), bd * Math.sin(20 * t)], E = [bd, 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["B", "D", ACC, 2], ["D", "E", GLD, 1.8]], arcs: [["B", "C", "D", 46, "β"], ["B", "D", "A", 38, "β"]], place: { A: [0, -12], B: [-10, 13], C: [10, 13], D: [8, -9], E: [0, 18] }, cap: "BE = BD and EC = AD", ok: eq(10 - bd, dist(A, D)) }, 480, 280);
  })();

  PROB["2016-umd-hsmc-part-i-22"] = (() => {
    const t = Math.PI / 180, A = [0, 0], at1 = (r, a) => [r * Math.cos(a * t), r * Math.sin(a * t)], C = at1(1, 0), B = at1(1, 100), D = at1(2 * Math.cos(40 * t), 100);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D"], ["C", "D", ACC, 1.8]], arcs: [["C", "B", "A", 30, "40°"], ["B", "A", "C", 24, "40°"]], place: { A: [-8, 14], B: [-12, 4], C: [11, 13], D: [-4, -11] }, cap: "AD = BC", ok: eq(dist(A, D), dist(B, C)) }, 340, 420);
  })();

  PROB["2013-umd-hsmc-part-i-2"] = PROB["2010-lehigh-math-contest-11"];

  PROB["2013-umd-hsmc-part-i-18"] = (() => {
    const A = [0, 0], B = [6, -0.6], C = [7, 3.6], D = [1.4, 4.4], P = [3, 1];
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B C D", DIM, ACCS]], segs: [["P", "A", ACC, 1.9], ["P", "C", ACC, 1.9], ["P", "B", GLD, 1.9], ["P", "D", GLD, 1.9]], place: { A: [-10, 13], B: [10, 13], C: [11, -4], D: [-6, -10], P: [2, 18] }, cap: "Some point P. It is not the best one.", ok: true }, 420, 330);
  })();

  PROB["2011-umd-hsmc-part-i-16"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0, 0], B = [1, 0], C = [0.5, h], s = Math.sin(Math.PI / 3), n1 = [0, -1], n2 = [s, 0.5], n3 = [-s, 0.5];
    return planeFig({ pts: { A, B, C, p: add(A, n1), q: add(B, n1), r: add(B, n2), u: add(C, n2), v: add(C, n3), w: add(A, n3) }, quiet: ["p", "q", "r", "u", "v", "w"], polys: [["p q r u v w", DIM, ACCS], ["A B C", ACC]], segs: [["A", "p", GLD, 1.7], ["A", "w", GLD, 1.7], ["B", "q", GLD, 1.7], ["B", "r", GLD, 1.7], ["C", "u", GLD, 1.7], ["C", "v", GLD, 1.7]], right: [["A", "B", "p"], ["B", "C", "r"], ["C", "A", "v"]], place: { A: [-14, 5], B: [14, 5], C: [0, -14] }, cap: "The triangle ABC has area 1.", ok: eq(dist(add(A, n1), add(A, n3)), Math.sqrt(3)) }, 400, 410);
  })();

  PROB["2010-umd-hsmc-part-i-3"] = (() => planeFig({ pts: { O: [0, 0], A: [4, 0], B: [0, 3], a: [-0.8, 0], b: [5, 0], c: [0, -0.7], d: [0, 3.8] }, quiet: ["a", "b", "c", "d"], segs: [["a", "b", FNT, 1.4], ["c", "d", FNT, 1.4]], polys: [["O A B", ACC, ACCS]], place: { O: [-10, 14], A: [4, 17], B: [-13, 0] }, cap: "The line 3x + 4y = 1 and the axes.", ok: true }, 400, 320))();

  PROB["2010-umd-hsmc-part-i-19"] = (() => {
    const a = onC([0, 0], 2, 210), b = onC([0, 0], 2, 330), arc = Array.from({ length: 41 }, (_, i) => onC([0, 0], 2, 210 + 3 * i));
    return planeFig({ pts: { a, b, o: [0, 0], m: [0, -1], n: [0, -2] }, quiet: ["a", "b", "o", "m", "n"], circles: [[[0, 0], 2, DIM, 1.8]], more: at => [poly(arc.map(at), ACC, 1.8, ACCS), dot(at([0, 0]))], segs: [["o", "a", GLD, 1.7], ["o", "b", GLD, 1.7], ["o", "n", GLD, 1.4, "5 4"]], right: [["m", "o", "b"]], lens: [["o", "b", "2", 1, 11], ["m", "n", "1", 1, 10], ["o", "m", "1", 1, 10]], cap: "The cross section of the tube.", ok: eq(a[1], -1) }, 370, 390);
  })();

  PROB["2009-umd-hsmc-part-i-11"] = (() => {
    const t = Math.PI / 180, B = [0, 0], C = [10, 0], b = 48 * t, c = 62 * t, x = 10 * Math.tan(c) / (Math.tan(b) + Math.tan(c)), A = [x, x * Math.tan(b)], D = incenterOf(A, B, C);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["B", "D", GLD, 1.9], ["C", "D", GLD, 1.9]], arcs: [["A", "B", "C", 26, "70°"]], place: { A: [0, -12], B: [-10, 13], C: [10, 13], D: [0, -12] }, cap: "BD and CD halve the angles at B and C.", ok: true }, 420, 350);
  })();

  PROB["2009-umd-hsmc-part-i-18"] = PROB["2023-umd-hsmc-part-i-11"];

  PROB["2009-umd-hsmc-part-i-21"] = (() => {
    const a = (5 + Math.sqrt(5)) / 2, b = 5 - a;
    return planeFig({ pts: { o: [0, 0], a: [a, 0], b: [0, b], P: [1, 1], x: [1, 0], y: [0, 1] }, quiet: ["o", "a", "b", "x", "y"], polys: [["o a b", DIM], ["o x P y", GLD, GLDS]], right: [["o", "a", "b"]], lens: [["x", "P", "1", 1, 10], ["y", "P", "1", -1, 10]], place: { P: [9, -9] }, cap: "The ladder has length √15.", ok: eq(a * a + b * b, 15) && eq((a - 1) * (b - 1), 1) }, 460, 260);
  })();

  PROB["2008-umd-hsmc-part-i-7"] = (() => planeFig({ pts: { D: [0, 0], A: [-15, 0], B: [0, 8], C: [6, 8] }, polys: [["A B C D", DIM, ACCS]], segs: [["B", "D", GLD, 1.9]], right: [["D", "A", "B"], ["B", "C", "D"]], lens: [["A", "B", "17", -1, 13], ["C", "D", "10", -1, 13], ["B", "D", "8", 1, 11]], place: { A: [-10, 13], B: [-4, -11], C: [10, -5], D: [4, 17] }, cap: "", ok: eq(dist([-15, 0], [0, 8]), 17) }, 470, 260))();

  PROB["2007-umd-hsmc-part-i-19"] = (() => {
    const h = Math.sqrt(3);
    return planeFig({ pts: { a: [0, 0], b: [2, 0], c: [2, h], d: [0, h], m: [1, 0] }, quiet: ["a", "b", "c", "d", "m"], polys: [["a b c d", DIM], ["m c d", ACC, ACCS]], more: at => [dot(at([1, 0]))], cap: "The blue triangle T is equilateral.", ok: eq(dist([1, 0], [2, h]), 2) }, 360, 330);
  })();

  PROB["2006-umd-hsmc-part-i-8"] = (() => {
    const B = [0, 0], A = [0, 4], C = [3, 0], D = [12 * 0.8, 4 + 12 * 0.6];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", GLD, 1.9]], right: [["B", "A", "C"], ["A", "C", "D"]], lens: [["A", "B", "4", 1, 12], ["B", "C", "3", 1, 13], ["A", "D", "12", -1, 13]], place: { A: [-12, -4], B: [-9, 13], C: [8, 14], D: [10, -5] }, cap: "", ok: eq(dist(A, D), 12) }, 380, 420);
  })();

  PROB["2006-umd-hsmc-part-i-21"] = (() => {
    const A = [0, 0], B = [10, 0], x = (100 + 25 - 49) / 20, P = [x, Math.sqrt(25 - x * x)], u = [Math.cos(0.32), Math.sin(0.32)], M = foot(A, P, add(P, u)), N = foot(B, P, add(P, u)), E = add(M, sub(M, P)), F = add(N, sub(N, P));
    return planeFig({ pts: { A, B, P, E, F, M, N }, circles: [[A, 5, DIM, 1.8], [B, 7, DIM, 1.8]], segs: [["A", "B"], ["E", "F", ACC, 2], ["A", "M", GLD, 1.7], ["B", "N", GLD, 1.7]], right: [["M", "P", "A"], ["N", "P", "B"]], place: { A: [-6, 16], B: [8, 14], P: [0, -13], E: [-13, 2], F: [13, 0], M: [0, -12], N: [-4, -12] }, cap: "Some line L through P. It is not the best one.", ok: eq(dist(E, F), 2 * dist(M, N)) }, 480, 390);
  })();

  PROB["2005-umd-hsmc-part-i-15"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0, 0], B = [1, 0], C = [0.5, h], X = [2, 0], Y = sub(mul(C, 2), B), Z = mul(C, -1);
    return planeFig({ pts: { A, B, C, X, Y, Z }, polys: [["X Y Z", DIM], ["A B C", ACC, ACCS]], segs: [["A", "X", GLD, 1.8], ["B", "Y", GLD, 1.8], ["C", "Z", GLD, 1.8]], place: { A: [-12, 0], B: [6, 16], C: [12, -4], X: [12, 4], Y: [0, -12], Z: [-6, 17] }, cap: "The triangle ABC has area 1.", ok: eq(dist(X, Y), Math.sqrt(7)) }, 400, 400);
  })();

  PROB["2004-umd-hsmc-part-i-18"] = (() => {
    const v = i => onC([0, 0], 1, 22.5 + 45 * i), o = { o: [0, 0] }; for (let i = 0; i < 8; i++) o["v" + i] = v(i);
    return planeFig({ pts: o, quiet: Object.keys(o), circles: [[[0, 0], 1, DIM, 1.7]], polys: [["v0 v1 v2 v3 v4 v5 v6 v7", DIM, ACCS]], segs: [["o", "v0", GLD, 1.8], ["o", "v1", GLD, 1.8]], arcs: [["o", "v0", "v1", 26, "45°"]], lens: [["o", "v0", "1", 1, 11]], more: at => [dot(at([0, 0]))], cap: "", ok: eq(dist(v(0), v(4)), 2) }, 360, 370);
  })();

  // ---- UMD Part I, 1998 to 2003 --------------------------------------------------------------------

  PROB["2001-umd-hsmc-part-i-9"] = (() => {
    const A = [0, 0], B = [20, 0], C = [15, 8], D = [5, 8];
    return planeFig({ pts: { A, B, C, D, H: [15, 0] }, quiet: ["A", "B", "C", "D", "H"], polys: [["A B C D", DIM, ACCS]], segs: [["C", "H", GLD, 1.8, "5 4"], ["A", "C", ACC, 2]], right: [["H", "A", "C"]], lens: [["A", "B", "20", 1, 14], ["D", "C", "10", -1, 12], ["B", "C", "√89", -1, 17], ["A", "D", "√89", 1, -17]], cap: "", ok: eq(Math.hypot(5, 8) ** 2, 89) }, 460, 260);
  })();

  PROB["2001-umd-hsmc-part-i-16"] = (() => {
    const a = Math.sqrt(0.8), k = Math.SQRT1_2, x = 2.4, arc = Array.from({ length: 61 }, (_, i) => onC([0, 0], 1, 3 * i));
    return planeFig({ pts: { a: [-a / 2, 0], b: [a / 2, 0], c: [a / 2, a], d: [-a / 2, a], o: [0, 0], l: [-1, 0], r: [1, 0], p: [x - k, -k], q: [x + k, -k], s: [x + k, k], t: [x - k, k], z: [x, 0] }, quiet: ["a", "b", "c", "d", "o", "l", "r", "p", "q", "s", "t", "z"], circles: [[[x, 0], 1, DIM, 1.8]], polys: [["a b c d", ACC, ACCS], ["p q s t", ACC, ACCS]], more: at => [poly(arc.map(at), DIM, 1.8, "none"), dot(at([0, 0])), dot(at([x, 0]))], segs: [["o", "c", GLD, 1.7], ["z", "s", GLD, 1.7]], lens: [["o", "c", "1", 1, 10], ["z", "s", "1", 1, 10]], cap: "Both circles have radius 1.", ok: eq(Math.hypot(a / 2, a), 1) }, 480, 300);
  })();

  PROB["1999-umd-hsmc-part-i-23"] = (() => {
    const t = Math.PI / 180, b = 5, c = 7.5, w = 38 * t, B = [0, 0], a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(2 * w)), C = [a, 0], x = (c * c + a * a - b * b) / (2 * a), A = [x, Math.sqrt(c * c - x * x)], D = [a * c / (b + c), 0];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 2]], arcs: [["A", "B", "D", 30, "w"], ["A", "D", "C", 24, "w"]], lens: [["A", "B", "c", 1, 13], ["A", "C", "b", -1, 13]], place: { A: [0, -12], B: [-10, 13], C: [10, 13], D: [0, 18] }, cap: "", ok: eq(dist(A, D), 2 * b * c * Math.cos(w) / (b + c)) }, 440, 330);
  })();

  PROB["1999-umd-hsmc-part-i-25"] = (() => {
    const q = ([x, y, z]) => [x + 0.35 * y, z + 0.22 * y], h = Math.sqrt(3), P = q([-1, 0, 1]), Q = q([1, 0, 1]), R = q([0, h, 1]), g = [0, h / 3, 1], T = q([0, h / 3, 1 + 2 * Math.SQRT2 / h]), G = q(g), F = q([0, h / 3, 0]);
    return planeFig({ pts: { P, Q, R, T, G, F, a: q([-2, -0.6, 0]), b: q([2, -0.6, 0]), c: q([2, 2.6, 0]), d: q([-2, 2.6, 0]) }, quiet: ["P", "Q", "R", "T", "G", "F", "a", "b", "c", "d"], polys: [["a b c d", FNT, ACCS]], segs: [["P", "Q", ACC, 1.9], ["P", "T", ACC, 1.9], ["Q", "T", ACC, 1.9], ["P", "R", ACC, 1.4, "5 4"], ["Q", "R", ACC, 1.4, "5 4"], ["R", "T", ACC, 1.4, "5 4"], ["T", "G", GLD, 1.8], ["G", "F", GLD, 1.8, "5 4"]], more: at => [P, Q, R, T].map(p => dot(at(p))), lens: [["P", "T", "2", -1, 11], ["Q", "T", "2", 1, 11]], cap: "Only the centers of the four spheres, above the table.", ok: eq(Math.hypot(1, h / 3, 2 * Math.SQRT2 / h), 2) }, 420, 400);
  })();

  // ---- HMMT from the textbooks, part 1 ----------------------------------------------------------------

  PROB["2020-hmmt-february-geometry-5"] = (() => {
    const s = Math.sqrt(3), A = [0, 0], B = [2, 0], C = [3, s], D = [2, 2 * s], E = [0, 2 * s], F = [-1, s];
    return planeFig({ pts: { A, B, C, D, E, F }, circles: [[A, 3, ACC, 1.8, "none"]], polys: [["A B C D E F", DIM, "none"], ["B C D E", GLD, GLDS]], lens: [["A", "B", "2", 1, 14]], place: { A: [-11, 12], B: [12, 13], C: [15, 4], D: [10, -11], E: [-10, -11], F: [-15, 4] }, cap: "The circle has radius 3.", ok: eq(dist(E, B), 4) }, 420, 400);
  })();

  // ---- HMMT from the textbooks, part 2 ----------------------------------------------------------------

  PROB["2021-hmmt-february-geometry-2"] = (() => {
    const A = [0, 0], B = [4, 0], C = [0, 3];
    const band = n => { const o = [], arc = (P, a, b) => { for (let i = 0; i <= 24; i++) o.push(onC(P, n, a + (b - a) * i / 24)); }; const t = Math.atan2(4, 3) * 180 / Math.PI; arc(A, 180, 270); arc(B, 270, 360 + t); arc(C, t, 180); return o; };
    return planeFig({ pts: { A, B, C, l: [-2, 0], r: [6, 0], u: [0, 5], d: [0, -2] }, quiet: ["A", "B", "C", "l", "r", "u", "d"], polys: [["A B C", DIM, ACCS]], more: at => [poly(band(1).map(at), ACC, 1.8, "none"), poly(band(2).map(at), GLD, 1.8, "none"), txt(at([1.1, 1]), "X₀", undefined, 14)], lens: [["A", "B", "4", 1, 12], ["A", "C", "3", -1, 10], ["B", "C", "5", -1, 10]], cap: "The outlines of X₁ (blue) and X₂ (gold)", ok: eq(dist(B, C), 5) }, 420, 370);
  })();

  PROB["2021-hmmt-february-geometry-5"] = (() => {
    const a = 2 * Math.asin(10 / 21), h = Math.sqrt(341), A = [0, h], E = [-10, 0], F = [10, 0], bd = Math.sqrt(25 + 24 * Math.cos(a)), s = bd * 21 / 20, k = s / 21, B = add(A, mul(sub(E, A), k)), D = add(A, mul(sub(F, A), k));
    const x = (9 - 16 + bd * bd) / (2 * bd), C = [B[0] + x, B[1] - Math.sqrt(9 - x * x)], O = circumcenterOf(A, B, D);
    return planeFig({ pts: { A, E, F, B, C, D }, polys: [["A E F", DIM, "none"], ["A B C D", ACC, ACCS]], segs: [["B", "D", FNT, 1.5]], circles: [[O, dist(O, A), FNT, 1.3, "none"]], lens: [["E", "F", "20", 1, 14], ["A", "E", "21", 1, 15], ["A", "F", "21", -1, 15], ["B", "C", "3", 1, 9], ["C", "D", "4", 1, 9]], place: { A: [0, -11], B: [-13, 3], D: [13, 3], C: [2, 15], E: [-10, 12], F: [10, 12] }, cap: "", ok: eq(dist(C, D), 4) && eq(dist(O, C), dist(O, A)) }, 420, 430);
  })();

  PROB["2021-hmmt-february-geometry-6"] = (() => {
    const b = 268 / 28, A = [Math.sqrt(121 - b * b), b], q = Math.sqrt(72), B = [-q, -7], C = [q, -7], O = [0, 0], M = [0, -7], H = add(A, mul(M, 2)), N = sub(mul(H, 2), M);
    return planeFig({ pts: { A, B, C, O, M, H, N }, polys: [["A B C", DIM, ACCS]], circles: [[O, 11, FNT, 1.4, "none"]], segs: [["O", "A", GLD, 1.6], ["O", "N", GLD, 1.6], ["M", "N", ACC, 1.6, "5 4"]], lens: [["O", "A", "11", 1, 11], ["O", "N", "11", 1, 10]], place: { A: [8, -10], B: [-12, 8], C: [12, 8], O: [-11, -6], M: [0, 16], H: [-4, 15], N: [15, 4] }, cap: "OH = 7", ok: eq(dist(O, N), 11) && eq(dist(O, H), 7) }, 420, 420);
  })();

  PROB["2021-hmmt-february-geometry-7"] = (() => {
    const r = 17, at0 = b => { const B = onC([0, 0], r, b), d = sub(B, [30, 0]); return [B, [30 + d[0] - d[1], d[0] + d[1]]]; };
    let lo = 20, hi = 90; const f = b => { const c = at0(b)[1]; return Math.hypot(c[0], c[1]) - r; };
    let s = null; for (let b = 0; b < 180; b++) if (f(b) * f(b + 1) < 0 && !s) s = [b, b + 1];
    [lo, hi] = s; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; f(lo) * f(m) <= 0 ? hi = m : lo = m; }
    const [B, C] = at0(lo), O = [0, 0], A = [30, 0];
    return planeFig({ pts: { O, A, B, C }, circles: [[O, r, DIM, 1.8, "none"]], polys: [["A B C", ACC, ACCS]], segs: [["O", "A", GLD, 1.6, "5 4"]], right: [["B", "A", "C"]], more: at => [txt(at([8, -1.9]), "30", undefined, 14)], place: { O: [-10, 12], A: [13, 4], B: [10, -10], C: [-4, -11] }, cap: "One circle for which B and C exist", ok: eq(dist(O, C), r) && eq(dist(A, B), dist(B, C)) }, 460, 350);
  })();

  PROB["2022-hmmt-february-geometry-5"] = (() => {
    const h = Math.sqrt(484 - 30.25), A = [0, h], B = [-5.5, 0], C = [5.5, 0], y = (h * h - 361 + 14.875) / (2 * h), D = [Math.sqrt(14.875 - y * y), y];
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 1.8], ["B", "D", ACC, 1.8], ["C", "D", ACC, 1.8]], lens: [["A", "B", "22", 1, 15], ["A", "C", "22", -1, 15], ["B", "C", "11", 1, 14], ["A", "D", "19", 1, 11]], place: { A: [0, -11], B: [-10, 12], C: [10, 12], D: [-12, -6] }, cap: "", ok: eq(dist(A, D), 19) }, 340, 480);
  })();

  PROB["2023-hmmt-february-geometry-1"] = (() => {
    const s = Math.sqrt(3) / 2, A = [-1, 0], D = [1, 0], B = [-0.5, s], C = [0.5, s], E = [0.5, -s], F = [-0.5, -s], P = [0.12, s * 23 / 63];
    return planeFig({ pts: { A, B, C, D, E, F, P }, polys: [["A B C D E F", DIM, "none"], ["P B C", ACC, ACCS], ["P A D", GLD, GLDS]], more: at => [txt(at([0.03, 0.66]), "20", undefined, 14), txt(at([0.05, 0.07]), "23", undefined, 14)], place: { P: [13, -4] }, cap: "The areas of the two triangles are given.", ok: eq(dist(A, B), 1) }, 380, 370);
  })();

  PROB["2023-hmmt-february-geometry-2"] = (() => {
    const R = Math.sqrt(48), q = Math.sqrt(13), O = [0, 0], Z = [0, R], X = [-6, R / 2], Y = [6, R / 2], A = [-q, R / 2], B = [q, R / 2];
    return planeFig({ pts: { O, Z, X, Y, A, B }, circles: [[O, R, DIM, 1.8, "none"]], polys: [["O A Z B", ACC, ACCS]], segs: [["X", "Y", GLD, 1.8]], lens: [["O", "A", "5", -1, 11], ["A", "Z", "5", -1, 11], ["Z", "B", "5", -1, 11], ["B", "O", "5", -1, 11]], place: { X: [-13, 0], Y: [13, 0], Z: [0, -11], O: [0, 16], A: [-4, 16], B: [4, 16] }, cap: "XY = 12", ok: eq(dist(O, A), 5) && eq(dist(O, X), R) }, 380, 390);
  })();

  PROB["2023-hmmt-february-geometry-3"] = (() => {
    const A = [0, 0], B = [7, 0], C = [7, 4.4], D = [0, 4.4], E = [3.5, 2.2];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B E", GLD, GLDS], ["A D E", ACC, ACCS], ["A B C D", DIM, "none"]], segs: [["A", "C", DIM, 1.6], ["B", "D", DIM, 1.6]], place: { E: [0, -12] }, cap: "The perimeters are 10π (gold) and n (blue).", ok: eq(dist(A, E), dist(B, E)) }, 400, 290);
  })();

  PROB["2023-hmmt-february-geometry-8"] = (() => {
    const a = Math.sqrt(111), x = (25 + 111 - 49) / (2 * a), A = [x, Math.sqrt(25 - x * x)], B = [0, 0], C = [a, 0], D = [a / 3, 0], E = [2 * a / 3, 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 1.8], ["A", "E", ACC, 1.8]], arcs: [["A", "D", "E", 24, ""]], lens: [["A", "B", "5", 1, 12], ["A", "C", "7", -1, 12]], place: { A: [0, -11], B: [-10, 12], C: [10, 12], D: [0, 17], E: [0, 17] }, cap: "BD = DE = EC", ok: eq(dist(A, C), 7) }, 440, 220);
  })();

  // ---- HMMT from the textbooks, part 3 ----------------------------------------------------------------

  PROB["2024-hmmt-february-geometry-2"] = (() => {
    const A = [-8, 6], B = [-10, 0], C = [10, 0], D = [-8, 0], E = [-5, 0], F = [0, 0];
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", GLD, 1.7], ["A", "E", ACC, 1.7], ["A", "F", GRN, 1.7]], right: [["A", "B", "C"], ["D", "A", "C"]], lens: [["D", "E", "3", -1, 9], ["E", "F", "5", -1, 9]], place: { A: [0, -11], B: [-10, 13], C: [10, 13], D: [0, 17], E: [0, 17], F: [0, 17] }, cap: "", ok: eq(dist(A, F), 10) }, 480, 210);
  })();

  PROB["2024-hmmt-february-geometry-5"] = (() => {
    const A = [0, 0], B = [3, 0], C = [3, 8], D = [0, 2], k = -2 + Math.sqrt(35) / 2, O = [3, k], T = [-1 + Math.sqrt(7 / 5), 2 * Math.sqrt(7 / 5)];
    return planeFig({ pts: { A, B, C, D, T, r: [6.2, 0], d: [3, -2.3], o: O }, quiet: ["r", "d", "o"], polys: [["A B C D", DIM, ACCS]], circles: [[O, Math.hypot(3, k), ACC, 1.8, "none"]], segs: [["C", "d", FNT, 1.3, "5 4"]], more: at => [dot(at(O))], right: [["A", "B", "D"], ["B", "A", "C"]], lens: [["A", "D", "2", 1, 10], ["B", "C", "8", 1, 11], ["A", "B", "3", -1, 9]], place: { A: [-11, 10], B: [11, 12], C: [0, -11], D: [-12, 6], T: [-9, -8] }, cap: "The center lies on the line BC.", ok: eq(dist(O, T), dist(O, A)) }, 380, 470);
  })();

  PROB["2024-hmmt-february-geometry-6"] = (() => {
    const u = [16 / 65, 63 / 65], A = [0, 0], B = [18, 0], b = [8, 0], C = mul(u, 36), c = mul(u, 4), p = [13, 0], q = mul(u, 20), O = [13, (20 - 13 * u[0]) / u[1]], T = add(p, mul(sub(q, p), 5 / 21));
    return planeFig({ pts: { A, B, C, "B′": b, "C′": c, O, T, l: [-11.2, 19.3] }, quiet: ["l"], circles: [[O, dist(O, B), DIM, 1.8, "none"], [p, 5, ACC, 1.7, ACCS], [q, 16, GLD, 1.7, "none"]], polys: [["A B C", DIM, "none"]], segs: [["A", "O", GRN, 1.6, "5 4"], ["A", "T", GRN, 1.6]], place: { A: [-11, 10], B: [13, 8], C: [0, -11], "B′": [0, 17], "C′": [-15, 4], O: [12, -4], T: [12, -5] }, cap: "AB = 18, AC = 36, AT = 12", ok: eq(dist(A, T), 12) && eq(dist(O, c), dist(O, B)) && eq(dist(p, q), 21) }, 440, 470);
  })();

  PROB["2024-hmmt-february-geometry-7"] = (() => {
    const R = 45 / Math.sqrt(11), B = [0, 0], C = [15, 0], A = [7.5 - Math.sqrt(R * R - (24 - R * 5 / 6) ** 2), 24], D = [A[0], 0], E = foot(B, C, A), F = foot(C, A, B), Q = foot(A, E, F);
    return planeFig({ pts: { A, B, C, D, E, F, Q }, polys: [["A B C", DIM, "none"], ["D E F", ACC, ACCS]], segs: [["A", "D", GLD, 1.7], ["A", "Q", GRN, 1.7]], right: [["D", "A", "C"], ["Q", "A", "E"]], lens: [["B", "C", "15", 1, 14]], place: { A: [0, -11], B: [-10, 12], C: [10, 12], D: [0, 17], E: [13, 0], F: [-12, 0], Q: [12, 15] }, cap: "AD = 24, AQ = 20", ok: eq(dist(A, Q), 20) && eq(dist(A, D), 24) }, 360, 480);
  })();

  PROB["2025-hmmt-february-geometry-3"] = (() => {
    const s = Math.sqrt(10), A = [0, 0], B = [s, 0], C = [s, s], D = [0, s], P = [s - 4 / s, 2 / s];
    return planeFig({ pts: { A, B, C, D, P }, polys: [["A B P", GLD, GLDS], ["C D P", GLD, GLDS], ["B C P", ACC, ACCS], ["D A P", ACC, ACCS], ["A B C D", DIM, "none"]], more: at => [txt(at([1.75, 0.2]), "1", undefined, 14), txt(at([2.75, 1.15]), "2", undefined, 14), txt(at([0.75, 1.3]), "3", undefined, 14), txt(at([1.7, 2.3]), "4", undefined, 14)], place: { P: [0, -12] }, cap: "One of the possible orders of the areas", ok: eq(s * 2 / s / 2, 1) }, 360, 360);
  })();

  PROB["2025-hmmt-february-geometry-5"] = (() => {
    const h = 3 * Math.sqrt(3), A = [0, h], B = [-3, 0], C = [3, 0], r = 2 * Math.sqrt(3), T = [0, -h / 3], P = [2.5, Math.sqrt(23) / 2 - h / 3], X = add(T, mul(sub(P, T), Math.sqrt(23) / r)), O = [0, h / 3], m = mul(add(A, P), 0.5);
    return planeFig({ pts: { A, B, C, P, X }, circles: [[O, r, DIM, 1.7, "none"], [m, dist(m, A), ACC, 1.7, "none"]], polys: [["A B C", DIM, ACCS]], segs: [["B", "P", GLD, 1.6], ["C", "P", GLD, 1.6], ["A", "P", ACC, 1.6], ["A", "X", GRN, 1.6]], lens: [["B", "C", "6", 1, 13], ["A", "X", "5", -1, 11]], place: { A: [0, -11], B: [-12, 10], C: [10, 14], P: [-12, -4], X: [13, 2] }, cap: "The blue circle has the diameter AP.", ok: eq(dist(A, X), 5) && eq(dist(O, X), r) }, 420, 430);
  })();

  PROB["2025-hmmt-february-geometry-7"] = (() => {
    const A = [1.5, Math.sqrt(33.75)], B = [0, 0], C = [7, 0], P = add(add(mul(A, 7 / 18), mul(B, 8 / 18)), mul(C, 3 / 18));
    return planeFig({ pts: { A, B, C, P }, polys: [["A B C", DIM, "none"], ["B P C", ACC, ACCS]], segs: [["A", "P", FNT, 1.4]], arcs: [["B", "P", "A", 24, ""], ["C", "A", "P", 32, ""]], lens: [["A", "B", "6", 1, 13], ["A", "C", "8", -1, 13], ["B", "C", "7", 1, 14]], place: { A: [0, -11], B: [-10, 12], C: [10, 12], P: [12, -6] }, cap: "The two marked angles are equal. BP : PC = 1 : 2", ok: eq(dist(C, P), 2 * dist(B, P)) }, 420, 370);
  })();

  PROB["2025-hmmt-february-geometry-10"] = (() => {
    const h = [Math.sqrt(3000), Math.sqrt(1900), Math.sqrt(600)], D = Math.sqrt(95 / 24), n = [30, 19, 6].map(q => D / Math.sqrt(q)), d3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const V = {}, name = s => s.map(x => x > 0 ? "p" : "m").join(""), S = [-1, 1], X = [];
    for (const a of S) for (const b of S) for (const c of S) V[name([a, b, c])] = [a * h[0], b * h[1], c * h[2]];
    const faces = [["ppp", "pmp", "pmm", "ppm"], ["mpp", "mmp", "mmm", "mpm"], ["ppp", "mpp", "mpm", "ppm"], ["pmp", "mmp", "mmm", "pmm"], ["ppp", "pmp", "mmp", "mpp"], ["ppm", "pmm", "mmm", "mpm"]];
    for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, k = (i + 2) % 3; for (const a of S) for (const b of S) { const p = []; p[j] = a * h[j]; p[k] = b * h[k]; p[i] = (D - n[j] * p[j] - n[k] * p[k]) / n[i]; if (Math.abs(p[i]) < h[i]) X.push(p); } }
    const on = p => [0, 1, 2].map(i => Math.abs(Math.abs(p[i]) - h[i]) < 1e-6 ? Math.sign(p[i]) * (i + 1) : 0).filter(Boolean), H = [X.shift()];
    while (X.length) { const f = on(H[H.length - 1]), i = X.findIndex(p => on(p).some(q => f.includes(q))); H.push(X.splice(i, 1)[0]); }
    const { Pj, view } = projector([210, 205], 2.5, [-0.62, 0.42], [0.86, 0.3]), Q = H.map(Pj), c = Pj([0, 0, 0]), L = H.map((p, i) => Math.round(d3(p, H[(i + 1) % 6])));
    const lab = L.map((t, i) => { const m = mid(Q[i], Q[(i + 1) % 6]), u = norm(sub(m, c)); return txt(add(m, mul(u, -15)), "" + t, undefined, 14); });
    const good = [45, 66, 63, 55, 54, 77], r = [0, 1, 2, 3, 4, 5].some(k => good.every((g, i) => g === L[(i + k) % 6]) || good.every((g, i) => g === L[(k - i + 12) % 6]));
    return wrap(420, 420, [poly(Q, ACC, 2, ACCS), ...solidEdges(V, faces, view, Pj), ...lab, cap(420, 420, "The hexagon in a rectangular prism" + MM(r))]);
  })();

  PROB["2026-hmmt-february-geometry-2"] = (() => {
    const H = [0, 0], O = [20, 0], R = [27, 7], S = [26, 8], E = [0, 8];
    return planeFig({ pts: { H, O, R, S, E }, polys: [["H O R S E", DIM, ACCS]], segs: [["O", "S", ACC, 1.8]], right: [["H", "O", "E"], ["E", "H", "S"]], lens: [["H", "O", "20", 1, 14], ["S", "E", "26", 1, 12], ["O", "S", "10", -1, 12]], place: { R: [12, 6], S: [4, -11] }, cap: "", ok: eq(dist(O, S), 10) }, 480, 200);
  })();

  PROB["2026-hmmt-february-geometry-4"] = (() => {
    const r = Math.sqrt(3), A = [0, 0], B = [6, 0], C = [0, 6 * r], X = [4, 2 * r], Y = [1.5, 4.5 * r], T = [0, 7 / r];
    return planeFig({ pts: { A, B, C, X, Y, T }, polys: [["A B C", DIM, ACCS]], segs: [["T", "X", ACC, 1.7], ["T", "Y", ACC, 1.7]], right: [["A", "B", "C"]], lens: [["B", "X", "4", 1, 12], ["X", "Y", "5", 1, 12], ["Y", "C", "3", 1, 12], ["T", "X", "ℓ", -1, 10], ["T", "Y", "ℓ", 1, 9], ["A", "T", "ℓ", 1, 9]], place: { A: [-10, 12], B: [10, 12], C: [0, -11], T: [-13, 2], X: [13, -4], Y: [13, -4] }, cap: "", ok: eq(dist(T, X), 7 / r) && eq(dist(T, Y), 7 / r) }, 340, 460);
  })();

  PROB["2026-hmmt-february-geometry-6"] = (() => {
    const x = Math.sqrt(17) - 1, c = 1 + x, b = 3 + x, B = [0, 0], C = [8, 0], ax = (c * c + 64 - b * b) / 16, A = [ax, Math.sqrt(c * c - ax * ax)], M = [4, 0], P = mul(A, x / c), Q = add(C, mul(sub(A, C), x / b));
    return planeFig({ pts: { A, B, C, M, P, Q }, polys: [["A B C", DIM, ACCS]], segs: [["M", "P", ACC, 1.8], ["M", "Q", ACC, 1.8]], arcs: [["M", "P", "B", 26, ""], ["M", "C", "Q", 26, ""]], lens: [["A", "P", "1", -1, 11], ["A", "Q", "3", -1, 12], ["B", "C", "8", 1, 14]], place: { A: [0, -11], B: [-10, 12], C: [10, 12], M: [0, -13], P: [-12, -3], Q: [11, -7] }, cap: "The two marked angles are equal.", ok: eq(dist(B, P), dist(C, Q)) }, 460, 270);
  })();

  PROB["2018-hmmt-february-geometry-1"] = (() => {
    const G = [0, 0], R = [5, 0], T = [5, 12], O = [16.9, 0], M = [2.5, 6];
    return planeFig({ pts: { G, R, T, O, M }, quiet: ["M"], polys: [["G R T", DIM, ACCS]], segs: [["G", "O", FNT, 1.4], ["O", "M", ACC, 1.7, "5 4"], ["T", "O", GLD, 1.8]], right: [["M", "O", "T"]], lens: [["G", "R", "5", 1, 14], ["R", "T", "12", 1, 13], ["G", "M", "13", -1, 13]], place: { G: [-10, 12], R: [0, 17], T: [0, -11], O: [11, 12] }, cap: "", ok: eq(dist(O, T), 16.9) }, 440, 350);
  })();

  // ==== end: CMIMC to UMD ====

  PROB["2025-pumac-division-a-geometry-4"] = PROB["2025-pumac-division-b-geometry-6"] = (() => {
    const A = [0, 0], C = [3, 0], B = [2, 2], X = mirror(B, A, C), Y = mirror(C, A, B), H = orthocenterOf(A, B, C);
    const O = circumcenterOf(X, H, Y), S = lineInt(X, Y, B, C);
    return planeFig({ pts: { A, B, C, X, Y, H, O, S }, far: ["S"], mark: ["O"], polys: [["A B C", DIM, ACCS]],
      segs: [["X", "S", GRN, 1.6], ["C", "S", FNT, 1.6]], circles: [[O, dist(O, H), ACC, 1.5]], arcs: [["A", "C", "B", 14]], place: { H: [-11, 2] },
      cap: "The angle at A is 45°. X and Y are the reflections of B and C. The lines XY and CB meet at S, beyond the top of the frame.",
      ok: eq(dist(A, B), 2 * Math.SQRT2) && eq(dist(O, H), dist(O, X)) && eq(dist(O, H), dist(O, Y)) });
  })();

  PROB["2025-pumac-division-a-geometry-5"] = PROB["2025-pumac-division-b-geometry-7"] = (() => {
    const [A, B, C] = triABC(Math.sqrt(139), 13, 10), H = orthocenterOf(A, B, C);
    const touch = P => { const d = sub(H, P), r = (d[0] * d[0] + d[1] * d[1]) / (2 * d[1]); return [P[0], r]; };
    const P = touch(B), Q = touch(C), U = secondHit(P, H, C), V = secondHit(Q, H, B), N = [C[0] / 2, C[0] * Math.sqrt(3) / 2];
    return planeFig({ pts: { A, B, C, H, U, V, N }, polys: [["A B C", DIM, ACCS]], mark: ["U", "V", "N"],
      circles: [[P, P[1], ACC, 1.5], [Q, Q[1], GRN, 1.5]],
      segs: [["C", "U", FNT, 1.5], ["B", "V", FNT, 1.5], ["B", "N", GLD, 1.6, "5 4"], ["C", "N", GLD, 1.6, "5 4"], ["N", "U", ACC, 1.8], ["N", "V", ACC, 1.8]],
      cap: "Both circles pass through H. One touches BC at B, the other at C. Triangle BNC is equilateral.",
      ok: eq(dist(A, B), 10) && eq(dist(A, C), 13) && eq(dist(P, U), P[1]) && eq(dist(Q, V), Q[1]) });
  })();

  PROB["2025-pumac-division-a-geometry-6"] = PROB["2025-pumac-division-b-geometry-8"] = (() => {
    const [A, B, C] = triABC(6, 8, 7), M = mid(B, C), S = lerp(M, A, 0.25), P = circumcenterOf(A, S, B), Q = circumcenterOf(A, S, C);
    const D = secondHit(P, A, add(A, [1, 0])), E = secondHit(Q, A, add(A, [1, 0]));
    return planeFig({ pts: { A, B, C, M, S, D, E }, polys: [["A B C", DIM, ACCS]], mark: ["D", "E"],
      circles: [[P, dist(P, A), ACC, 1.5], [Q, dist(Q, A), GRN, 1.5]], segs: [["A", "M", FNT, 1.6], ["D", "E", ACC, 1.8]],
      cap: "M is the midpoint of BC and MS is a quarter of AM. The line through A is parallel to BC.",
      ok: eq(dist(A, B), 7) && eq(dist(A, C), 8) && eq(dist(P, D), dist(P, S)) && eq(dist(Q, E), dist(Q, S)) });
  })();

  PROB["2025-pumac-division-a-geometry-7"] = (() => {
    const [A, B, C] = triABC(16, 33, 28), I = incenterOf(A, B, C), U = lerp(A, B, 20 / 28), V = lerp(A, C, 20 / 33);
    const P = sub(mul(U, 2), B), Q = sub(mul(V, 2), C), O1 = circumcenterOf(B, I, P), O2 = circumcenterOf(C, I, Q), S = mirror(I, O1, O2), M = mid(B, C);
    return planeFig({ pts: { A, B, C, I, U, V, P, Q, S, M }, polys: [["A B C", DIM, ACCS]], mark: ["S", "M"],
      circles: [[O1, dist(O1, I), ACC, 1.5], [O2, dist(O2, I), GRN, 1.5]], segs: [["M", "S", ACC, 1.8]],
      cap: "AU = AV = 20. U is the midpoint of BP and V is the midpoint of CQ.",
      ok: eq(dist(A, U), 20) && eq(dist(A, V), 20) && eq(dist(O1, S), dist(O1, P)) && eq(dist(O2, S), dist(O2, Q)) }, 420, 280, 18);
  })();

  PROB["2025-pumac-division-a-geometry-8"] = (() => {
    const h = 0.67, r = h * Math.SQRT2, { Pj } = projector([210, 96], 118, [0.96, 0.2], [-0.5, 0.36]);
    const ring = (R, z) => Array.from({ length: 73 }, (_, i) => Pj([R * Math.cos(rad(5 * i)), R * Math.sin(rad(5 * i)), z]));
    const dirs = [20, 140, 260].map(a => [r * Math.cos(rad(a)), r * Math.sin(rad(a)), h]);
    const V = Pj([0, 0, -h]), T = dirs.map(d => Pj([d[0], d[1], 0])), U = dirs.map(d => Pj([d[0] * 1.62, d[1] * 1.62, h * 0.62]));
    const ok = [[0, 1], [1, 2], [2, 0]].every(([i, j]) => eq(v3.dot(dirs[i], dirs[j]), 0)) && r < 1;
    return wrap(420, 250, [
      poly([[-1.45, -1.4], [1.45, -1.4], [1.45, 1.3], [-1.45, 1.3]].map(p => Pj([p[0], p[1], 0])), FNT, 1.4),
      poly(ring(1, 0), DIM, 2, ACCS), poly(T, ACC, 1.5, ACCS),
      ...T.map((t, i) => seg(V, t, ACC, 2)), ...T.map((t, i) => seg(t, U[i], ACC, 2)), ...T.map(t => dot(t, ACC, 3)),
      seg(Pj([0, 0, 0]), Pj([1, 0, 0]), DIM, 1.4, "4 3"), dot(Pj([0, 0, 0]), DIM, 3), dot(V, GLD, 3.5),
      txt(add(V, [0, 18]), "V", GLD, 13), txt(add(Pj([1, 0, 0]), [10, 13]), "1", DIM, 12),
      cap(420, 250, "V is a corner of the cube below the ground, and the hole has radius 1. The three perpendicular edges at V pass through the hole." + MM(ok))
    ]);
  })();

  PROB["2025-pumac-division-b-geometry-1"] = (() => {
    const B = [0, 0], C = [7, 0], A = [2.4, 6], s = 42 / 13, X = lerp(B, A, s / 6), Y = lerp(C, A, s / 6), T = [X[0], 0], Z = [Y[0], 0];
    return planeFig({ pts: { A, B, C, X, Y, Z, T }, polys: [["A B C", DIM], ["X Y Z T", ACC, ACCS]],
      more: (at, k, G) => [txt([(G.B[0] + G.C[0]) / 2, G.B[1] + 32], "BC = 7", DIM, 12)],
      cap: "The square has one side on BC. The triangle has area 21.", ok: eq(Y[0] - X[0], s) && eq(X[1], s) }, 420, 280, 40);
  })();

  PROB["2025-pumac-division-b-geometry-2"] = (() => {
    const B = [0, 0], C = [1, 0], A = [0.5, Math.sqrt(3) / 2], D = mid(B, C), x = 0.5 - Math.sqrt(3) / 6, E = lerp(A, C, x), F = lerp(B, A, x);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM], ["D E F", ACC, ACCS]],
      more: (at, k, G) => [ticksOn(G.A, G.E, 1), ticksOn(G.B, G.F, 1), ticksOn(G.B, G.D, 2), ticksOn(G.D, G.C, 2)],
      cap: "AE = BF, and D is the midpoint of BC.", ok: eq(dist(A, E), dist(B, F)) });
  })();

  PROB["2023-pumac-division-a-geometry-1"] = PROB["2023-pumac-division-b-geometry-3"] = (() => {
    const O2 = [0, 0], O1 = [4, 0], O3 = [0, Math.sqrt(24)];
    const chord = (P, Q, r) => { const u = perp(norm(sub(Q, P))); return [add(P, mul(u, r)), add(P, mul(u, -r))]; };
    const [a, b] = chord(O1, O2, 3), [c, d] = chord(O1, O3, 3), [e, g] = chord(O2, O3, 5);
    return planeFig({ pts: { O1, O2, O3, a, b, c, d, e, g }, quiet: ["a", "b", "c", "d", "e", "g"], names: { O1: subT("O", 1), O2: subT("O", 2), O3: subT("O", 3) }, place: { O1: [-26, 12] },
      circles: [[O1, 3, ACC, 1.8], [O2, 5, GRN, 1.8], [O3, 7, GLD, 1.8]], polys: [["O1 O2 O3", DIM, ACCS, 1.8]],
      segs: [["a", "b", FNT, 1.6, "5 4"], ["c", "d", FNT, 1.6, "5 4"], ["e", "g", FNT, 1.6, "5 4"]],
      cap: "Circles of radii 3, 5 and 7. The dashed common chords are diameters of the circle of radius 3 (two of them) and of the circle of radius 5.",
      ok: [a, b].every(p => eq(dist(p, O2), 5)) && [c, d].every(p => eq(dist(p, O3), 7)) && [e, g].every(p => eq(dist(p, O3), 7)) }, 420, 300, 14);
  })();

  PROB["2023-pumac-division-a-geometry-2"] = PROB["2023-pumac-division-b-geometry-4"] = (() => {
    const h = Math.sqrt(3) / 2, T = [[0, 2 * h], [-0.5, -h], [0.5, -h]], G = [0, 0];
    const t = [0, 1, 2].map(j => T.map(p => rotv(p, 2 * Math.PI * j / 3)));
    const [A, B, C] = t[0], six = [];
    t.forEach(q => [[0, 1], [0, 2]].forEach(([i, j]) => six.push([q[i], q[j]])));
    const inside = p => t.every(q => K.insideTri(mul(p, 1 - 1e-9), q[0], q[1], q[2])), hits = [];
    six.forEach((l, i) => six.slice(i + 1).forEach(m => { const p = lineInt(l[0], l[1], m[0], m[1]); if (isFinite(p[0]) && inside(p)) hits.push(p); }));
    hits.sort((p, q) => Math.atan2(p[1], p[0]) - Math.atan2(q[1], q[0]));
    return planeFig({ pts: { A, B, C, G, D: t[1][0], E: t[2][0], F: t[1][1], H: t[1][2], I: t[2][1], J: t[2][2] }, quiet: ["D", "E", "F", "H", "I", "J"],
      polys: [["A B C", DIM]], more: (at) => [...[1, 2].map(j => poly(t[j].map(at), j === 1 ? GRN : GLD, 1.6)), poly(hits.map(at), ACC, 1.8, ACCS)],
      place: { G: [0, -8] }, cap: "Triangle ABC and its rotations by 120° and 240° about its centroid G. The blue region is their common part.",
      ok: eq(dist(A, B), Math.sqrt(7)) && eq(dist(B, C), 1) && hits.length === 6 }, 420, 300);
  })();

  PROB["2023-pumac-division-a-geometry-8"] = (() => {
    const [A, X, Y] = triABC(18, 14, 16), I = incenterOf(A, X, Y), r = I[1], B = lerp(A, X, 0.25), C = lerp(A, Y, 0.25);
    const D = foot(I, A, X), E = foot(I, A, Y), F = [I[0], 0], O = mid(A, I), Q0 = circumcenterOf(A, X, Y), R = dist(Q0, A), P = [9, Q0[1] - R];
    const Z = circleLineInts(O, dist(O, A), P, F).sort((p, q) => dist(p, P) - dist(q, P))[0];
    return planeFig({ pts: { A, X, Y, B, C, D, E, F, P, Z }, mark: ["P", "Z"], polys: [["A X Y", DIM]], segs: [["B", "C", DIM, 2], ["P", "Z", ACC, 1.8]],
      circles: [[I, r, GRN, 1.6], [O, dist(O, A), GLD, 1.6], [Q0, R, FNT, 1.4]],
      cap: "ω is the green circle, Ω the gold one through A, D and E, and the gray circle goes through A, X and Y. XY is parallel to BC.",
      ok: eq(dist(B, A), 4) && eq(dist(C, A), 3.5) && eq(dist(O, D), dist(O, E)) && eq(dist(P, X), dist(P, Y)) && eq(dist(I, D), r) }, 420, 320, 22);
  })();

  PROB["2022-pumac-division-a-geometry-8"] = (() => {
    const [A, B, C] = triABC(7, 8, 9), O = circumcenterOf(A, B, C), R = dist(O, A);
    const cap3 = (P, Q, T) => {
      const M = lerp(P, Q, 1 / 3), u0 = perp(norm(sub(Q, P))), u = (u0[0] * (T[0] - P[0]) + u0[1] * (T[1] - P[1])) > 0 ? mul(u0, -1) : u0;
      const w = sub(M, O), s = (R * R - w[0] * w[0] - w[1] * w[1]) / (2 * (R + w[0] * u[0] + w[1] * u[1]));
      return { M, c: add(M, mul(u, s)), s };
    };
    const a = cap3(B, C, A), b = cap3(C, A, B), c = cap3(A, B, C);
    return planeFig({ pts: { A, B, C, X: a.M, Y: b.M, Z: c.M }, polys: [["A B C", DIM, ACCS]], place: { X: [0, 16] },
      circles: [[O, R, FNT, 1.6], [a.c, a.s, ACC, 1.8], [b.c, b.s, ACC, 1.8], [c.c, c.s, ACC, 1.8]], lens: [["B", "C", "7", -1], ["C", "A", "8", -1], ["A", "B", "9", -1]],
      cap: "Each small circle touches a side and the arc behind it. X, Y and Z divide the sides BC, CA and AB in the ratio 1 : 2.",
      ok: [a, b, c].every(t => eq(dist(t.c, O) + t.s, R)) && eq(dist(B, a.M) * 2, dist(a.M, C)) }, 420, 300);
  })();

  PROB["2020-pumac-division-a-geometry-8"] = (() => {
    const R = 28, half = s => 2 * Math.asin(s / (2 * R)), d41 = half(8), d12 = half(28), d23 = half(12 * Math.sqrt(3));
    const st = Math.PI / 2 + (d41 + d12 + d23) / 2, on = a => [R * Math.cos(a), R * Math.sin(a)], O = [0, 0];
    const p = [on(st - d41), on(st - d41 - d12), on(st - d41 - d12 - d23), on(st)], X = lineInt(p[0], p[2], p[1], p[3]);
    const four = p.map((a, i) => {
      const u = norm(sub(a, X)), v = norm(sub(p[(i + 1) % 4], X)), m = norm(add(u, v)), s = Math.sqrt((1 - (u[0] * v[0] + u[1] * v[1])) / 2);
      const e = X[0] * m[0] + X[1] * m[1], A = 1 - s * s, B = 2 * (e + R * s), C = X[0] * X[0] + X[1] * X[1] - R * R;
      const t = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); return { c: add(X, mul(m, t)), r: t * s, u, v, t, s };
    });
    const P1 = secondHit(O, mul(norm(four[0].c), R), foot(four[0].c, p[0], p[2])), P3 = secondHit(O, mul(norm(four[2].c), R), foot(four[2].c, p[0], p[2]));
    const P2 = secondHit(O, mul(norm(four[1].c), R), foot(four[1].c, p[1], p[3])), P4 = secondHit(O, mul(norm(four[3].c), R), foot(four[3].c, p[1], p[3]));
    return planeFig({ pts: { A: p[0], B: p[1], C: p[2], D: p[3], X, P1, P2, P3, P4 }, mark: ["P1", "P2", "P3", "P4"],
      names: { A: subT("A", 1), B: subT("A", 2), C: subT("A", 3), D: subT("A", 4), P1: subT("P", 1), P2: subT("P", 2), P3: subT("P", 3), P4: subT("P", 4) },
      polys: [["A B C D", DIM], ["P1 P2 P3 P4", ACC, ACCS]], segs: [["A", "C", DIM, 1.6], ["B", "D", DIM, 1.6]],
      circles: [[O, R, FNT, 1.6], ...four.map(q => [q.c, q.r, GRN, 1.5])],
      cap: "The green circles touch the two diagonals and the big circle. The blue points are where the lines through their points of tangency meet.",
      ok: eq(dist(p[0], p[1]), 28) && eq(dist(p[2], p[3]), 28 * Math.sqrt(3)) && four.every(q => eq(dist(q.c, O) + q.r, R) && eq(dist(q.c, foot(q.c, p[0], p[2])), q.r)) }, 420, 320);
  })();

  PROB["2020-pumac-division-b-geometry-1"] = (() => {
    const O = [150, 60], r = 62, w = 44, t = 100, L = 95, ends = R => {
      const a = onC(O, R, 90 + t / 2), b = onC(O, R, 90 - t / 2), u = perp(norm(sub(a, O))), v = perp(norm(sub(b, O)));
      return { a, b, a0: add(a, mul(u, L)), b0: add(b, mul(v, -L)), arc: Array.from({ length: 41 }, (_, i) => onC(O, R, 90 + t / 2 - t * i / 40)) };
    };
    const i = ends(r), o = ends(r + w), sh = p => add(p, [60, 0]);
    const ok = eq(dist(o.arc[20], i.arc[20]), w) && eq(dist(i.a, o.a), w);
    return wrap(420, 200, [
      pline([o.a0, ...o.arc, o.b0].map(sh), DIM, 2.2), pline([i.a0, i.a, ...i.arc, i.b, i.b0].map(sh), DIM, 2.2),
      pline([o.a, i.a, ...i.arc, i.b, o.b].map(sh), ACC, 2.4, "6 4"),
      seg(sh(O), sh(i.a), FNT, 1.4), seg(sh(O), sh(i.b), FNT, 1.4), angleArc(sh(O), sh(i.a), sh(i.b), 20), txt(add(sh(O), [0, 38]), "θ", ACC, 13),
      txt(add(sh(o.arc[20]), [0, 17]), "outer sidewalk", DIM, 12),
      cap(420, 200, "The dashed way crosses the road before the turn, follows the inner sidewalk and crosses back." + MM(ok))
    ]);
  })();

  PROB["2019-pumac-division-a-geometry-8"] = (() => {
    const A = [0, 0], B = [10, 0], Q = [5, -Math.sqrt(11)], O = circumcenterOf(A, B, Q), R = dist(O, A), Y = [2, 0];
    const X = secondHit(O, sub(mul(O, 2), Q), Y), Z = secondHit(O, Q, Y), g = lineInt(O, X, Y, add(Y, [0, 1]));
    const P = lineInt(A, B, X, add(X, perp(sub(X, O)))), C = lineInt(A, add(A, perp(A.map((c, i) => c - O[i]))), B, add(B, perp(sub(B, O))));
    return planeFig({ pts: { A, B, X, Y, Z, Q, P, C }, far: ["C"], mark: ["Q", "Z"],
      circles: [[O, R, DIM, 1.8], [g, Math.abs(g[1]), GRN, 1.8]],
      segs: [["P", "B", DIM, 1.8], ["P", "X", DIM, 1.8], ["C", "A", FNT, 1.6], ["C", "B", FNT, 1.6], ["C", "Z", GLD, 1.6], ["Q", "Z", ACC, 2]],
      cap: "The green circle γ touches Γ at X and AB at Y. The tangents to Γ at A and B meet at C, below the frame, and the gold line CX meets Γ again at Z.",
      ok: eq(dist(A, X) * 4, dist(X, B)) && eq(dist(A, Q), 6) && eq(dist(g, X), Math.abs(g[1])) && Math.abs((Z[0] - C[0]) * (X[1] - C[1]) - (Z[1] - C[1]) * (X[0] - C[0])) < 1e-6 && eq(dist(P, X), dist(P, Y)) }, 420, 320);
  })();

  PROB["2018-pumac-division-a-geometry-1"] = PROB["2018-pumac-division-b-geometry-1"] = (() => {
    const O = [0, 0], F = [-1, 1], x = Math.sqrt(24), a1 = Math.atan2(1, x), a2 = Math.atan2(x, -1), Q = [x, 1], S = [-1, x];
    const arc = Array.from({ length: 41 }, (_, i) => { const t = a1 + (a2 - a1) * i / 40; return [5 * Math.cos(t), 5 * Math.sin(t)]; });
    return planeFig({ pts: { O, F, Q, S }, quiet: ["Q", "S"], names: { O: "Fine Hall", F: "Frist" }, place: { O: [-34, 16], F: [-22, 4] }, circles: [[O, 5, DIM, 1.8]],
      more: at => [poly([F, ...arc].map(at), ACC, 2, ACCS), seg(at(O), at([4, -3]), DIM, 1.4, "4 3"), txt(add(at([2, -1.5]), [12, -2]), "5", DIM, 12)],
      cap: "The region north and east of Frist within 5 miles of Fine Hall.", ok: arc.every(p => eq(dist(p, O), 5)) && eq(arc[0][1], 1) && eq(arc[40][0], -1) }, 420, 280, 12);
  })();

  PROB["2018-pumac-division-a-geometry-6"] = (() => {
    const R = 10, O = [0, 0], M = [0, -10], N = [0, 10], TM = Math.sqrt(100 - 50 * Math.SQRT2), b = Math.acos(TM / 20);
    const from = (ang, len) => add(M, [len * Math.sin(ang), len * Math.cos(ang)]), a = b - Math.PI / 4;
    const T = from(-b, TM), A = from(-a, 20 * Math.cos(a)), B = [-R * Math.SQRT1_2, -R * Math.SQRT1_2], C = [-B[0], B[1]];
    const I = incenterOf(A, B, C), c2 = Math.cos(Math.PI / 8) ** 2, W = add(A, mul(sub(I, A), 1 / c2)), w = dist(A, W) * Math.sin(Math.PI / 8);
    return planeFig({ pts: { A, B, C, M, T }, mark: ["T", "M"], polys: [["A B C", DIM, ACCS]], circles: [[O, R, FNT, 1.6], [W, w, GRN, 1.8]],
      segs: [["A", "M", DIM, 1.6], ["T", "M", ACC, 1.8]], arcs: [["M", "T", "A", 24]],
      cap: "The green circle touches AB, AC and the circumcircle at T. The angle TMA is 45°, and AM bisects the angle of 45° at A.",
      ok: eq(dist(W, T), w) && eq(dist(W, O) + w, R) && eq(dist(M, B), dist(M, I)) && eq(dist(T, O), R) }, 420, 300);
  })();

  PROB["2018-pumac-division-a-geometry-8"] = (() => {
    const O = [0, 0], S = [2.6, 0], t = Math.acos(1 / 2.6), E = [Math.cos(t), Math.sin(t)], d = [Math.cos(Math.PI + 0.14), Math.sin(Math.PI + 0.14)];
    const [R, B] = circleLineInts(O, 1, S, add(S, d)), u = add(norm(sub(E, S)), norm(sub(R, S))), I = lineInt(S, add(S, u), R, add(R, perp(R))), A = lineInt(S, add(S, u), E, R);
    return planeFig({ pts: { S, E, R, B, I, A }, circles: [[O, 1, DIM, 1.8]], mark: ["I", "A"], far: [],
      segs: [["S", "E", DIM, 1.8], ["S", "B", DIM, 1.8], ["E", "R", DIM, 1.6], ["S", "A", ACC, 1.8], ["R", "I", GRN, 1.6]],
      cap: "The blue line bisects the angle ESR. The green line is tangent to the circle at R.",
      ok: eq((E[0] - S[0]) * E[0] + (E[1] - S[1]) * E[1], 0) && eq((I[0] - R[0]) * R[0] + (I[1] - R[1]) * R[1], 0) });
  })();

  PROB["2018-pumac-division-b-geometry-5"] = (() => {
    // Turned a quarter: the long side AD runs along the page.
    const q = p => [p[1], -p[0]], A = q([0, 0]), B = q([30, 0]), C = q([30, 60]), D = q([0, 60]), T = q([0, 30]), S = q([15, 0]);
    const P = mirror(A, T, S), E = lineInt(A, P, B, C), F = q([10, 0]), d = dist(T, foot(T, E, F));
    return planeFig({ pts: { A, B, C, D, P, E, F }, mark: ["E", "F"], polys: [["A B C D", DIM]], circles: [[T, 30, GRN, 1.6], [S, 15, GLD, 1.6]],
      segs: [["A", "E", DIM, 1.6], ["E", "F", ACC, 1.8]], lens: [["A", "B", "30", 1, 14], ["B", "C", "60", 1, 16]],
      cap: "The circles have diameters AD and AB. EF is tangent to the circle with diameter AD.", ok: eq(d, 30) && eq(dist(P, S), 15) && eq(dist(P, T), 30) }, 420, 280, 24);
  })();

  PROB["2017-pumac-division-a-geometry-1"] = PROB["2017-pumac-division-b-geometry-3"] = (() => {
    const A = [0, 0], C = [16, 0], B = [8, 6], O = mid(B, C), D = secondHit(O, C, A);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM], ["A B D", ACC, ACCS]], circles: [[O, 5, FNT, 1.6]],
      lens: [["A", "B", "10", -1], ["B", "C", "10", 1]], cap: "BC is a diameter of the circle, and AC = 16.", ok: eq(dist(A, B), 10) && eq(dist(B, C), 10) && eq(D[1], 0) });
  })();

  PROB["2017-pumac-division-a-geometry-2"] = PROB["2017-pumac-division-b-geometry-4"] = (() => {
    const A = [0, 0], D = [17, 0], C = [0, -Math.sqrt(28 * 28 - 17 * 17)], B = sub(C, D);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", ACC, 1.8]], right: [["A", "D", "C"]],
      cap: "The diagonal AC is perpendicular to AD.", ok: eq(dist(A, B), dist(C, D)) && eq(dist(A, C) * dist(A, D), 51 * Math.sqrt(55)) });
  })();

  PROB["2017-pumac-division-a-geometry-4"] = PROB["2017-pumac-division-b-geometry-6"] = (() => {
    const B = [0, 0], C = [7, 0], A = [3.5, 7 * Math.sqrt(3) / 2], x = (9 + 49 - 25) / 14, P = [x, Math.sqrt(9 - x * x)], O = circumcenterOf(A, B, C), Q = circumcenterOf(P, B, C);
    return planeFig({ pts: { A, B, C, P, O, Q }, mark: ["O", "Q"], quiet: [], names: { Q: "O′" }, polys: [["A B C", DIM, ACCS]], segs: [["P", "B", DIM, 1.6], ["P", "C", DIM, 1.6]],
      circles: [[O, dist(O, A), FNT, 1.6], [Q, dist(Q, B), GRN, 1.6]],
      cap: "O is the circumcenter of ABC and O′ the one of PBC. ABC has side 7, PB = 3 and PC = 5.", ok: eq(dist(P, B), 3) && eq(dist(P, C), 5) }, 420, 320, 22);
  })();

  PROB["2017-pumac-division-a-geometry-6"] = PROB["2017-pumac-division-b-geometry-8"] = (() => {
    const q = p => [p[1], -p[0]], A = q([0, 0]), B = q([2, 0]), C = q([0, 4]), E = mirror(A, B, C), M = add(B, mul(norm(sub(C, E)), 2));
    const Z = secondHit(C, A, M), L = secondHit(C, E, M);
    return planeFig({ pts: { A, B, C, E, M, Z, K: L }, mark: ["Z", "K"], polys: [["A B C", DIM], ["Z E B K", ACC, ACCS]], circles: [[C, 4, FNT, 1.6], [B, 2, FNT, 1.6]],
      segs: [["A", "Z", GRN, 1.6], ["E", "K", GRN, 1.6], ["B", "M", GLD, 1.6], ["C", "E", GLD, 1.6]], right: [["A", "B", "C"]],
      cap: "The circles have centers C and B and pass through A. The gold segments BM and CE are parallel. AB = 2 and AC = 4.",
      ok: eq(dist(C, E), 4) && eq(dist(B, M), 2) && eq(dist(C, Z), 4) && eq(dist(C, L), 4) }, 420, 330, 16);
  })();

  PROB["2017-pumac-division-a-geometry-8"] = (() => {
    const [A, B, C] = triABC(5, 6, 4), I = incenterOf(A, B, C), r = I[1], O = circumcenterOf(A, B, C), R = dist(O, A), s = r / dist(I, B), u = norm(sub(I, B));
    const a = 1 - s * s, b = 2 * (s * R - (O[0] - B[0]) * u[0] - (O[1] - B[1]) * u[1]), t = -b / a, G = add(B, mul(u, t)), g = t * s;
    const X = add(O, mul(norm(sub(G, O)), R)), al = Math.asin(r / dist(I, X)), dir = sub(I, X);
    const Y = secondHit(O, X, add(X, rotv(dir, al))), Z = secondHit(O, X, add(X, rotv(dir, -al)));
    return planeFig({ pts: { A, B, C, X, Y, Z }, mark: ["X", "Y", "Z"], polys: [["A B C", DIM, ACCS]], circles: [[O, R, FNT, 1.6], [I, r, GLD, 1.6], [G, g, GRN, 1.6]],
      segs: [["X", "Y", ACC, 1.6], ["X", "Z", ACC, 1.6], ["Y", "Z", ACC, 1.8, "5 4"]],
      cap: "AB = 4, BC = 5, CA = 6. The green circle Γ touches AB, BC and the circumcircle at X. The blue lines XY and XZ touch the incircle.",
      ok: eq(dist(G, O) + g, R) && eq(dist(I, foot(I, X, Y)), r) && eq(dist(I, foot(I, X, Z)), r) && eq(G[1], g) }, 420, 320);
  })();

  PROB["2017-pumac-division-b-geometry-1"] = (() => {
    const B = [0, 0], C = [4, 0], A = [2, 2 * Math.sqrt(3)], A1 = mid(B, C), B1 = mid(C, A), C1 = mid(A, B), B2 = mid(C1, A1), C2 = mid(A1, B1), A2 = mid(B1, C1);
    return planeFig({ pts: { A, B, C, A1, B1, C1, A2, B2, C2 }, names: { A1: "A′", B1: "B′", C1: "C′", A2: "A″", B2: "B″", C2: "C″" }, place: { A2: [0, -9], B2: [-14, 2], C2: [14, 2] },
      polys: [["A B C", DIM], ["A1 B1 C1", DIM, "none", 1.6], ["B B2 C2 C", ACC, ACCS]], cap: "Midpoints of the sides of ABC, and midpoints of the sides of A′B′C′.", ok: eq(dist(B2, C2), 1) && eq(B2[1], A[1] / 4) });
  })();

  PROB["2017-pumac-division-b-geometry-2"] = (() => {
    const O = [0, 0], P = [22, 0], h = Math.sqrt(3600 - 484), A = [-60, 0], C = [60, 0], B = [22, h], D = [22, -h];
    return planeFig({ pts: { O, P, A, B, C, D }, quiet: ["A", "B", "C", "D"], circles: [[O, 60, FNT, 1.6]], polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.6], ["B", "D", DIM, 1.6]], right: [["P", "C", "B"]],
      place: { O: [0, 17], P: [-10, 17] }, cap: "A kite in a circle of radius 60 with center O. Its diagonals meet at P.", ok: eq(dist(O, B), 60) });
  })();

  PROB["2016-pumac-division-a-geometry-1"] = PROB["2016-pumac-division-b-geometry-2"] = (() => {
    const B = [-0.5, 0], C = [0.5, 0], A = [0, Math.sqrt(3) / 2], O = [0, A[1] - 2 / Math.sqrt(3)], R = 1 / Math.sqrt(3), P = mid(A, B), Q = mid(A, C), W = circumcenterOf(A, P, Q);
    return planeFig({ pts: { A, B, C, P, Q }, polys: [["A B C", DIM], ["A P Q", ACC, ACCS]], circles: [[O, R, GRN, 1.8], [W, dist(W, A), GLD, 1.8]],
      cap: "The green circle Γ touches AB at B and AC at C. The gold circle through A, P and Q touches Γ. The side of ABC is 1.",
      ok: eq(dist(O, B), R) && eq(dist(O, W), R + dist(W, A)) }, 420, 300);
  })();

  PROB["2016-pumac-division-a-geometry-6"] = PROB["2016-pumac-division-b-geometry-7"] = (() => {
    const B = [0, 0], C = [2, 0], M = [1, 0], q = (Math.sqrt(14) - Math.SQRT2) / 2, c = (5 - q * q) / 4, P = [c, Math.sqrt(1 - c * c)];
    const A = lineInt(M, add(M, [0, 1]), P, add(P, perp(sub(C, P)))), O = mid(A, C);
    return planeFig({ pts: { A, B, C, M, P }, mark: ["P"], polys: [["A B C", DIM, ACCS]], circles: [[O, dist(O, A), GRN, 1.6], [B, 1, GLD, 1.6, "none", true]],
      segs: [["B", "P", DIM, 1.6], ["C", "P", ACC, 1.8], ["A", "P", ACC, 1.8], ["A", "M", FNT, 1.6]], place: { M: [-12, 17], P: [-15, -1] },
      cap: "The green circle goes through A, C and M. The gold circle has center B and goes through M. The angle BPC is 135°.",
      ok: eq(dist(O, P), dist(O, M)) && eq(((B[0] - P[0]) * (C[0] - P[0]) + (B[1] - P[1]) * (C[1] - P[1])) / (dist(P, B) * dist(P, C)), -Math.SQRT1_2) }, 420, 280, 22);
  })();

  PROB["2016-pumac-division-a-geometry-7"] = PROB["2016-pumac-division-b-geometry-8"] = (() => {
    const B = [-21, 0], X = [0, 0], x = (100 - 289 - 441) / 42, A = [x, Math.sqrt(289 - x * x)], D = [x + Math.sqrt(576 - A[1] * A[1]), 0], O = circumcenterOf(A, B, D);
    const C = secondHit(O, A, X), Y = secondHit(O, A, add(A, [1, 0])), E = lineInt(A, Y, C, D);
    return planeFig({ pts: { A, B, C, D, X, Y, E }, mark: ["E", "Y"], polys: [["A B C D", DIM], ["D E Y", ACC, ACCS]], circles: [[O, dist(O, A), FNT, 1.6]],
      segs: [["A", "C", DIM, 1.6], ["B", "D", DIM, 1.6], ["A", "Y", GRN, 1.6], ["A", "E", GRN, 1.6], ["C", "E", DIM, 1.6]],
      cap: "The green line through A is parallel to BD. AB = 10, AD = 24, XA = 17 and XB = 21.", ok: eq(dist(A, B), 10) && eq(dist(A, X), 17) && eq(dist(A, D), 24) && eq(dist(O, C), dist(O, B)) }, 420, 320);
  })();

  PROB["2016-pumac-division-a-geometry-8"] = (() => {
    const [A, B, C] = triABC(6, 5, 4), M = mid(B, C), O = circumcenterOf(A, B, C), P = mirror(A, O, mid(A, M)), D = foot(B, A, C), E = foot(C, A, B);
    const X = lineInt(P, D, B, C), Y = lineInt(P, E, B, C);
    return planeFig({ pts: { A, B, C, M, P, D, E, X, Y }, mark: ["X", "Y"], polys: [["A B C", DIM], ["A X Y", ACC, ACCS]], circles: [[O, dist(O, A), FNT, 1.6]],
      segs: [["B", "X", DIM, 1.6], ["B", "D", FNT, 1.6], ["C", "E", FNT, 1.6], ["P", "X", GRN, 1.6], ["P", "Y", GRN, 1.6], ["P", "A", GLD, 1.6], ["P", "M", GLD, 1.6]], right: [["P", "A", "M"]],
      cap: "BD and CE are altitudes, and M is the midpoint of BC. The green lines PD and PE give X and Y. AB = 4, BC = 6, CA = 5.",
      ok: eq((A[0] - P[0]) * (M[0] - P[0]) + (A[1] - P[1]) * (M[1] - P[1]), 0) && eq(dist(O, P), dist(O, B)) }, 420, 290, 20);
  })();

  PROB["2016-pumac-division-b-geometry-5"] = (() => {
    const p = Math.sqrt(99), q = Math.sqrt(70), s = Math.sqrt(126), V = { A: [0, 0, p], F: [0, 0, -p], B: [q, 0, 0], E: [-q, 0, 0], C: [0, s, 0], D: [0, -s, 0] };
    const faces = [["A", "B", "C"], ["A", "C", "E"], ["A", "E", "D"], ["A", "D", "B"], ["F", "B", "C"], ["F", "C", "E"], ["F", "E", "D"], ["F", "D", "B"]];
    const { Pj, view } = projector([210, 138], 10.6, [-0.62, 0.36], [1, 0.17]), L = (n, d) => txt(add(Pj(V[n]), d), n, DIM, 13);
    const l3 = (a, b) => Math.hypot(...v3.sub(V[a], V[b]));
    const ok = ["AB", "AE", "EF", "BF"].every(e => eq(l3(e[0], e[1]), 13)) && ["BC", "DE", "BD", "CE"].every(e => eq(l3(e[0], e[1]), 14)) && ["CF", "CA", "AD", "FD"].every(e => eq(l3(e[0], e[1]), 15));
    return wrap(420, 280, [...solidEdges(V, faces, view, Pj), ...Object.keys(V).map(n => dot(Pj(V[n]), DIM, 3)),
      L("A", [0, -9]), L("F", [0, 18]), L("B", [17, -7]), L("E", [-14, 16]), L("C", [13, 6]), L("D", [-13, 2]),
      cap(420, 280, "Four edges have length 13 (AB, AE, EF, BF), four have 14 (BC, DE, BD, CE) and four have 15 (CF, CA, AD, FD)." + MM(ok))]);
  })();

  // ---- PUMaC 2008 to 2015 ----------------------------------------------------------------------
  PROB["2015-pumac-division-a-geometry-5"] = PROB["2015-pumac-division-b-geometry-7"] = (() => {
    const R = 49 / Math.sqrt(3), O = [0, 0], g = 180 / Math.PI, at = t => onC(O, R, t), ch = l => 2 * Math.asin(l / (2 * R)) * g;
    const P = at(250), C = at(250 + ch(35)), A = at(250 - ch(21)), B = at(250 - ch(21) - 120), D = at(250 - ch(21) - 120 + ch(39));
    return planeFig({ pts: { P, A, B, C, D }, mark: ["D"], circles: [[O, R, FNT, 1.6]], segs: [["P", "A", DIM, 1.8], ["P", "B", DIM, 1.8], ["P", "C", DIM, 1.8], ["B", "C", FNT, 1.6], ["B", "D", GRN, 1.8], ["A", "D", ACC, 1.8]],
      arcs: [["P", "B", "C", 24, "60°"]], lens: [["P", "A", "21", 1, 11], ["P", "B", "56", 1, 11], ["P", "C", "35", -1, 11], ["B", "D", "39", 1, 12]],
      cap: "The chords PA, PB and PC, and the point D with BD = 39.", ok: eq(dist(P, A), 21) && eq(dist(P, B), 56) && eq(dist(P, C), 35) && eq(dist(B, D), 39) && eq(dist(B, C), 49) }, 420, 280, 20);
  })();

  PROB["2015-pumac-division-b-number-theory-4"] = (() => {
    const O = [0, 1], at = k => onC(O, 1, -90 + 70 * k), P0 = at(0), P1 = at(1), P2 = at(2), P3 = at(3), X = [1.35, 0], Y = [-1.35, 0];
    return planeFig({ pts: { P0, P1, P2, P3, X, Y }, quiet: ["P1", "P2", "P3", "X", "Y"], names: { P0: "(0, 0)" }, place: { P0: [0, 18] }, circles: [[O, 1, FNT, 1.6]],
      segs: [["Y", "X", FNT, 1.4], ["P0", "P1", ACC, 2], ["P1", "P2", ACC, 2], ["P2", "P3", ACC, 1.6, "5 4"]], arcs: [["P0", "X", "P1", 26, "35°"]],
      cap: "The first bounces of the ball.", ok: eq(Math.atan2(P1[1], P1[0]), 35 * Math.PI / 180) && eq(dist(P1, P2), dist(P0, P1)) }, 420, 280, 28);
  })();

  PROB["2014-pumac-division-a-geometry-2"] = PROB["2014-pumac-division-b-geometry-1"] = (() => {
    const [A, B, C] = triABC(22, 14, 20), M = mid(A, C), N = lerp(A, B, 14 / 36), P = lineInt(B, M, C, N);
    return planeFig({ pts: { A, B, C, M, N, P }, polys: [["A B C", DIM], ["A M P N", ACC, ACCS]], segs: [["B", "M", DIM, 1.6], ["C", "N", DIM, 1.6]],
      lens: [["A", "B", "20", 1, 20], ["B", "C", "22", -1, 14]], cap: "BM is a median, CN is an angle bisector, and AC = 14.",
      ok: eq(dist(A, B), 20) && eq(dist(A, C), 14) && eq(dist(foot(N, A, C), N), dist(foot(N, B, C), N)) });
  })();

  PROB["2014-pumac-division-a-geometry-4"] = PROB["2014-pumac-division-b-geometry-5"] = (() => {
    const R = Math.sqrt(65) / 2, O = [0, 0], c = l => 2 * Math.asin(l / (2 * R)) * 180 / Math.PI, a = 200, t = [a, a + c(1), a + c(1) + c(4), a + c(1) + c(4) + c(8)], [A, B, C, D] = t.map(x => onC(O, R, x));
    return planeFig({ pts: { A, B, C, D }, quiet: ["A", "B", "C", "D"], polys: [["A B C D", DIM, ACCS]], circles: [[O, R, FNT, 1.6]],
      lens: [["A", "B", "1", -1, 11], ["B", "C", "4", -1, 11], ["C", "D", "8", 1, 12], ["D", "A", "7", 1, 12]], cap: "The sides are 1, 4, 8, 7 in this order.",
      ok: eq(dist(A, B), 1) && eq(dist(B, C), 4) && eq(dist(C, D), 8) && eq(dist(D, A), 7) }, 420, 280, 18);
  })();

  PROB["2014-pumac-division-a-geometry-6"] = (() => {
    const [C, A, B] = triABC(15, 34, 35), O = circumcenterOf(A, B, C), D = foot(C, A, B), R = foot(D, A, C), W = foot(D, B, C);
    const q = p => [p[1], -p[0]], f = Object.fromEntries(Object.entries({ A, B, C, O, D, R, W }).map(([n, p]) => [n, q(p)]));
    return planeFig({ pts: f, mark: ["O"], polys: [["A B C", DIM], ["C R O W", ACC, ACCS]], segs: [["C", "D", FNT, 1.6], ["D", "R", GRN, 1.6], ["D", "W", GRN, 1.6]], right: [["D", "C", "A"], ["R", "D", "C"], ["W", "D", "C"]],
      cap: "O is the circumcenter of ABC. AB = 15, BC = 34, CA = 35.", ok: eq(dist(A, B), 15) && eq(dist(B, C), 34) && eq(dist(A, C), 35) && eq(dist(O, A), dist(O, C)) }, 420, 280, 22);
  })();

  PROB["2014-pumac-division-a-geometry-7"] = (() => {
    const O = [0, 0], c = Math.cos(Math.PI / 12), m = 17 * c - Math.sqrt(289 * c * c - 240), M = [0, m], A = [-Math.sqrt(676 - m * m), m], B = [-A[0], m], C = mul([Math.sin(Math.PI / 12), c], 34), N = mid(C, O);
    return planeFig({ pts: { O, A, B, C, M, N }, polys: [["A B C", DIM, ACCS]], circles: [[O, 26, FNT, 1.6]], segs: [["O", "C", DIM, 1.6], ["O", "M", FNT, 1.6], ["M", "N", ACC, 2]], right: [["C", "A", "B"]],
      place: { M: [-10, 17] }, cap: "The radius is 26, CO = 34, and the angle COM is 15°.", ok: eq(dist(M, C), dist(M, A)) && eq(dist(O, B), 26) }, 420, 290, 18);
  })();

  PROB["2014-pumac-division-b-geometry-2"] = (() => {
    const s = Math.sqrt(3), V = { A: [-3, -s, 0], B: [3, -s, 0], C: [0, 2 * s, 0], O: [0, 0, Math.sqrt(69)] }, { Pj, view } = projector([196, 214], 21, [1, 0.12], [0.62, -0.42]);
    const F = [["A", "B", "O"], ["B", "C", "O"], ["C", "A", "O"], ["A", "B", "C"]], M = [0, -s, 0], t = 2 / 9, X = [0, 2 * s - 2 * s * t, Math.sqrt(69) * t], d3 = (a, b) => Math.hypot(...v3.sub(a, b));
    const L = (n, d) => txt(add(Pj(V[n]), d), n, DIM, 13);
    return wrap(420, 280, [...solidEdges(V, F, view, Pj), seg(Pj(M), Pj(X), ACC, 2, "5 4"), ...["A", "B", "C", "O"].map(n => dot(Pj(V[n]), DIM, 3)), dot(Pj(M), ACC, 3),
      L("A", [-12, 6]), L("B", [10, 14]), L("C", [13, 3]), L("O", [0, -9]), txt(add(Pj(M), [-2, 17]), "M", ACC, 13),
      cap(420, 280, "The base ABC has side 6, and OA = OB = OC = 9. The dashed blue line is perpendicular to OC." + MM(eq(d3(V.O, V.A), 9) && eq(d3(V.A, V.C), 6) && eq(v3.dot(v3.sub(X, M), v3.sub(V.O, V.C)), 0)))]);
  })();

  PROB["2014-pumac-division-b-geometry-7"] = (() => {
    const A = [0, 0], r = t => onC(A, 1, t), B = r(-20), C = r(20), D = r(90), P = lineInt(A, C, B, D), g = (p, v, q) => { const a = norm(sub(p, v)), b = norm(sub(q, v)); return Math.acos(a[0] * b[0] + a[1] * b[1]) * 180 / Math.PI; };
    return planeFig({ pts: { A, B, C, D, P }, mark: ["P"], polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", DIM, 1.6], ["B", "D", DIM, 1.6]],
      arcs: [["A", "C", "D", 26, "70°"], ["A", "B", "C", 38, "40°"], ["D", "B", "C", 40, "20°"], ["B", "C", "D", 26, "35°"]],
      cap: "The four given angles at A, B and D.", ok: eq(g(B, D, C), 20) && eq(g(C, B, D), 35) }, 420, 290, 26);
  })();

  PROB["2013-pumac-division-a-combinatorics-1"] = (() => {
    const O = [0, 0], V = [0, 1, 2, 3, 4].map(i => onC(O, 1, 90 + 72 * i)), T = V.map((v, i) => lineInt(V[i], V[(i + 4) % 5], V[(i + 1) % 5], V[(i + 2) % 5])), pts = {}, segs = [];
    V.forEach((v, i) => { pts["V" + i] = v; pts["T" + i] = T[i]; });
    V.forEach((v, i) => { const on = [...V, ...T].filter(p => eq(dist(foot(p, v, V[(i + 1) % 5]), p), 0)).sort((a, b) => a[0] - b[0] || a[1] - b[1]), a = on[0], b = on[on.length - 1], e = mul(norm(sub(b, a)), 0.4); pts["E" + i] = sub(a, e); pts["F" + i] = add(b, e); segs.push(["E" + i, "F" + i, FNT, 1.6]); if (on.length !== 4) segs.bad = 1; });
    return planeFig({ pts, quiet: Object.keys(pts), segs, polys: [["V0 V1 V2 V3 V4", DIM, ACCS]], more: at => [...V, ...T].map(p => dot(at(p), ACC, 4)), cap: "The five lines and their ten points.", ok: !segs.bad }, 420, 280, 12);
  })();

  PROB["2013-pumac-division-a-geometry-3"] = (() => {
    const A = [0, 6], B = [0, 0], C = add(A, mul([Math.sin(Math.PI / 3), -Math.cos(Math.PI / 3)], 6)), X = [-3, 0], Y = [15, 0], arc = Array.from({ length: 25 }, (_, i) => onC(A, 6, -90 + 2.5 * i));
    return planeFig({ pts: { A, B, C, X, Y }, quiet: ["X", "Y"], names: { Y: "l" }, segs: [["X", "Y", DIM, 1.6], ["A", "B", DIM], ["A", "C", DIM], ["B", "C", FNT, 1.6, "5 4"]], place: { B: [-10, 16], C: [13, -2], A: [0, -9] },
      lens: [["A", "B", "6", -1, 12]], right: [["B", "A", "X"]], more: at => [pline([at(A), ...arc.map(at), at(A)], ACC, 2, ACCS), txt(add(at(Y), [-6, 16]), "l", DIM, 13)],
      cap: "The shape at the start. It rolls to the right along l.", ok: eq(dist(B, C), 6) && eq(dist(arc[24], C), 0) }, 420, 200, 24);
  })();

  PROB["2013-pumac-division-a-geometry-4"] = PROB["2013-pumac-division-b-geometry-6"] = (() => {
    const O = [0, 0], pts = {}, polys = [], T = k => [0, 1, 2].map(i => onC(O, 2, 90 + 30 * k + 120 * i));
    [3, 2, 1, 0].forEach(k => { const n = T(k).map((p, i) => { pts["P" + k + i] = p; return "P" + k + i; }).join(" "); polys.push([n, k ? FNT : DIM, "none", k ? 1.5 : 2.2]); });
    const ln = a => { const p = onC(O, 1, a); return [p, add(p, [-p[1], p[0]])]; }, X = (a, b) => lineInt(...ln(a), ...ln(b));
    pts.S0 = X(240, 270); pts.S1 = X(270, 300); pts.S2 = X(240, 300); polys.push(["S0 S1 S2", ACC, ACCS, 1.6]); pts.O = O;
    return planeFig({ pts, quiet: Object.keys(pts).filter(n => n !== "O"), polys, cap: "The thick triangle is the original one. One of the smallest triangles is blue.", ok: eq(dist(pts.S0, pts.S2), dist(pts.S1, pts.S2)) && eq(dist(foot(O, pts.P00, pts.P01), O), 1) }, 420, 290, 16);
  })();

  PROB["2013-pumac-division-b-geometry-1"] = (() => {
    const a = Math.sqrt(84), b = Math.sqrt(48), c = Math.sqrt(132), [A, B, C] = [[0, 0], [c, 0], [84 / c, a * b / c]], O = mid(A, B), P = mid(A, C), Q = mid(B, C);
    return planeFig({ pts: { A, B, C, O, P, Q }, polys: [["A B C", DIM, ACCS]], circles: [[O, c / 2, FNT, 1.6], [P, a / 2, GRN, 1.6], [Q, b / 2, GLD, 1.6]],
      cap: "The circles O, P and Q have the diameters AB, AC and BC.", ok: eq(dist(O, C), c / 2) && eq(dist(P, A) ** 2 + dist(Q, B) ** 2, dist(O, A) ** 2) }, 420, 290, 16);
  })();

  PROB["2013-pumac-division-b-geometry-5"] = (() => {
    const r = Math.sqrt(82), O = [0, 0], X = onC(O, r, 90 + 53.13010235415598), Y = onC(O, r, 90 - 53.13010235415598), G = circumcenterOf(O, X, Y);
    const x = -15 / r, W = [x, Math.sqrt(225 - x * x)];
    return planeFig({ pts: { O, X, Y, Z: W }, mark: ["Z"], circles: [[O, r, DIM, 1.8], [G, dist(G, O), GRN, 1.8]], segs: [["X", "Z", ACC, 1.8], ["O", "Z", ACC, 1.8], ["Y", "Z", ACC, 1.8], ["O", "X", FNT, 1.6], ["O", "Y", FNT, 1.6]],
      lens: [["X", "Z", "11", 1, 11], ["O", "Z", "15", 1, 11], ["Y", "Z", "13", 1, 14]], cap: "The green circle Γ goes through the center O of the circle w.",
      ok: eq(dist(W, X), 11) && eq(dist(W, Y), 13) && eq(dist(G, W), dist(G, O)) }, 420, 300, 22);
  })();

  PROB["2013-pumac-division-b-geometry-7"] = (() => {
    const t = 0.7, s = Math.sqrt(1 - t * t), h = Math.sqrt(24 * t), V = { A: [3, 0, 0], B: [-3, 0, 0], C: [-4 * t, -4 * s, h], D: [4 * t, 4 * s, h] }, F = [["A", "B", "C"], ["A", "B", "D"], ["A", "C", "D"], ["B", "C", "D"]];
    const { Pj, view } = projector([200, 205], 29, [1, 0.1], [0.5, -0.38]), l = (a, b) => Math.hypot(...v3.sub(V[a], V[b])), L = (n, d) => txt(add(Pj(V[n]), d), n, DIM, 13), T = (a, b, s2, d) => txt(add(mid(Pj(V[a]), Pj(V[b])), d), s2, DIM, 12);
    return wrap(420, 280, [...solidEdges(V, F, view, Pj), ...Object.keys(V).map(n => dot(Pj(V[n]), DIM, 3)), L("A", [12, 8]), L("B", [-12, 8]), L("C", [-10, -6]), L("D", [10, -6]),
      T("A", "B", "6", [0, 18]), T("C", "D", "8", [0, -8]), T("B", "C", "5", [-12, 4]), T("D", "A", "5", [12, 4]),
      cap(420, 280, "One tetrahedron with these four edges. The edges AC and BD are free." + MM(eq(l("A", "B"), 6) && eq(l("C", "D"), 8) && eq(l("B", "C"), 5) && eq(l("D", "A"), 5)))]);
  })();

  PROB["2013-pumac-division-b-geometry-8"] = (() => {
    const T = [[[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]]]; [2, 3].forEach(n => { const [A, B, C] = T[n - 2]; T.push([lerp(A, B, 1 / n), lerp(B, C, 1 / n), lerp(C, A, 1 / n)]); });
    const pts = {}; T.forEach((t, i) => t.forEach((p, j) => { pts["ABC"[j] + (i + 1)] = p; }));
    const nm = Object.fromEntries(Object.keys(pts).map(n => [n, n[0] + "₁₂₃"[n[1] - 1]]));
    return planeFig({ pts, names: nm, polys: [["A1 B1 C1", DIM], ["A2 B2 C2", GRN, "none", 1.8], ["A3 B3 C3", ACC, ACCS, 1.8]], cap: "The first three triangles.",
      ok: eq(dist(pts.A2, pts.B2), 0.5) && eq(dist(pts.A2, pts.A3) * 2, dist(pts.A3, pts.B2)) }, 420, 290, 22);
  })();

  PROB["2012-pumac-division-a-geometry-1"] = PROB["2012-pumac-division-b-geometry-4"] = (() => {
    const A = [0, 0], B = [2 * Math.SQRT2, 1], C = [2 * Math.SQRT2, -1];
    return planeFig({ pts: { A, B, C }, quiet: ["A", "B", "C"], circles: [[A, 2, DIM, 1.8, ACCS], [B, 1, DIM, 1.8, ACCS], [C, 1, DIM, 1.8, ACCS]], more: at => [[A, "2"], [B, "1"], [C, "1"]].flatMap(([p, s], i) => { const r = i ? 1 : 2, q = onC(p, r, 180), m = mid(p, q); return [seg(at(p), at(q), FNT, 1.6), dot(at(p), DIM, 3), txt(add(at(m), [0, -6]), s, DIM, 12)]; }),
      cap: "The three circles touch each other.", ok: eq(dist(A, B), 3) && eq(dist(A, C), 3) && eq(dist(B, C), 2) }, 420, 270, 18);
  })();

  PROB["2012-pumac-division-a-geometry-2"] = PROB["2012-pumac-division-b-geometry-5"] = (() => {
    const O = [0, 0], P = [5, 0], M = [1.4, 4.8], N = [1.4, -4.8];
    return planeFig({ pts: { O, P, M, N }, circles: [[O, 5, FNT, 1.6], [P, 6, FNT, 1.6]], polys: [["M N P", ACC, ACCS]], segs: [["O", "P", DIM, 1.6], ["O", "M", DIM, 1.6]], lens: [["O", "M", "5", -1, 11], ["M", "P", "6", 1, 11]],
      place: { O: [-11, 5], M: [-4, -12], N: [-4, 20], P: [12, 5] }, cap: "The circle with center O and radius 5 passes through P.", ok: eq(dist(O, M), 5) && eq(dist(P, M), 6) && eq(dist(O, P), 5) }, 420, 290, 14);
  })();

  PROB["2012-pumac-division-a-geometry-3"] = (() => {
    const V = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], 1, 60 * i)), pts = Object.fromEntries(V.map((v, i) => ["V" + i, v]));
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["V0 V1 V2 V3 V4 V5", FNT, ACCS]], more: at => V.flatMap((v, i) => { const a = at(v), w = at(V[(i + 1) % 6]), t = lerp(a, w, 0.32), u = norm(sub(w, a)), n = perp(u);
      return [seg(a, t, ACC, 2.4), poly([add(t, mul(u, 8)), add(t, mul(n, 4.5)), sub(t, mul(n, 4.5))], ACC, 1, ACC), dot(a, ACC, 4.5)]; }),
      cap: "Each ant moves toward the next one.", ok: eq(dist(V[0], V[1]), dist(V[5], V[0])) }, 420, 280, 20);
  })();

  PROB["2012-pumac-division-a-geometry-5"] = (() => {
    const s = Math.SQRT1_2, A = [0, 0], B = [s, s], C = [s + Math.sqrt(1.5), 0], D = [2 * s, 0], P = circumcenterOf(A, B, C), Q = circumcenterOf(B, D, C), n = perp(norm(sub(Q, P))), k = n[1] < 0 ? -1 : 1, T = add(P, mul(n, k)), U = add(Q, mul(n, k));
    return planeFig({ pts: { A, B, C, D, T, U }, quiet: ["T", "U"], polys: [["A B C", DIM, ACCS]], segs: [["B", "D", DIM, 1.8], ["T", "U", GLD, 2.2]], circles: [[P, 1, FNT, 1.6], [Q, 1, GRN, 1.6]],
      lens: [["A", "B", "1", 1, 10]], place: { C: [16, 4] }, cap: "The green circle goes through B, D and C. The gold segment is the common tangent.", ok: eq(dist(B, D), 1) && eq(dist(Q, D), 1) && eq(dist(P, C), 1) && eq(Math.atan2(B[1], C[0] - B[0]), Math.PI / 6) }, 420, 320, 14);
  })();

  PROB["2012-pumac-division-a-geometry-8"] = (() => {
    const e = Math.sqrt((10 + 12) * (8 + 15) / (6 + 20)), [B, A, C] = triABC(e, 3, 2), x = (e * e + 16 - 25) / (2 * e), u = norm(sub(C, A)), n = perp(u), y = Math.sqrt(16 - x * x), D0 = add(A, add(mul(u, x), mul(n, y))), D1 = add(A, sub(mul(u, x), mul(n, y))), D = dist(D0, B) > dist(D1, B) ? D0 : D1, O = circumcenterOf(A, B, C);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], circles: [[O, dist(O, A), FNT, 1.6]], lens: [["A", "B", "2", 1, 12], ["B", "C", "3", 1, 12], ["C", "D", "5", -1, 12], ["D", "A", "4", -1, 12]],
      cap: "The quadrilateral lies in a circle.", ok: eq(dist(A, B), 2) && eq(dist(B, C), 3) && eq(dist(C, D), 5) && eq(dist(D, A), 4) && eq(dist(O, D), dist(O, A)) }, 420, 290, 20);
  })();

  PROB["2012-pumac-division-b-geometry-7"] = (() => {
    const { Pj, view } = projector([210, 126], 92, [0.8, 0.24], [0.6, -0.32]), O = [0, 0, 0], P2 = Math.PI / 180;
    const ring = f => { const out = []; let run = [], front = null; for (let i = 0; i <= 360; i += 3) { const p = f(i * P2), s = v3.dot(p, view) >= -1e-9; if (front !== null && s !== front) { run.push(Pj(p)); out.push([run, front]); run = [Pj(p)]; } else run.push(Pj(p)); front = s; } out.push([run, front]); return out; };
    const draw = (f, c) => ring(f).map(([r, s]) => pline(r, c, s ? 2.2 : 1.6, s ? "" : "4 4"));
    const f1 = t => [Math.cos(t), Math.sin(t), 0], f2 = t => [Math.cos(t), 0, Math.sin(t)], f3 = t => [0, Math.cos(t), Math.sin(t)];
    return wrap(420, 280, [pline(sphereOutline(Pj, O, 1), FNT, 1.6), ...draw(f1, ACC), ...draw(f2, GRN), ...draw(f3, GLD), dot(Pj([0, 0, 1]), DIM, 3), txt(add(Pj([0, 0, 1]), [0, -13]), "pole", DIM, 12),
      cap(420, 280, "The three tracks: the equator (blue) and two circles through the poles." + MM(eq(v3.dot(f2(1), f2(1)), 1)))]);
  })();

  PROB["2012-pumac-division-b-geometry-8"] = (() => {
    const h = 2.5 * Math.sqrt(3), D = [0, 0], C = [8, 0], A = [2.5, h], B = [5.5, h], O = circumcenterOf(A, B, C);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], circles: [[O, dist(O, A), FNT, 1.6]], lens: [["A", "B", "3", 1, 14], ["B", "C", "5", 1, 12], ["C", "D", "8", 1, 14], ["D", "A", "5", 1, 12]],
      cap: "The four side lengths in a circle.", ok: eq(dist(D, A), 5) && eq(dist(B, C), 5) && eq(dist(A, B), 3) && eq(dist(O, D), dist(O, A)) }, 420, 290, 18);
  })();

  PROB["2011-pumac-division-a-geometry-1"] = PROB["2011-pumac-division-b-geometry-2"] = (() => {
    const S = [0, 1], L = [-2 * Math.sqrt(3), 3], R = [2 * Math.sqrt(3), 3], X = [-7.2, 0], Y = [7.2, 0], T = [0, 8];
    return planeFig({ pts: { S, L, R, X, Y, T }, quiet: ["S", "L", "R", "X", "Y", "T"], segs: [["X", "Y", DIM, 1.8], ["S", "L", FNT, 1.6]], circles: [[S, 1, GLD, 2, GLDS], [L, 3, ACC, 2, ACCS]],
      more: (at, k) => [`<circle cx="${at(R)[0]}" cy="${at(R)[1]}" r="${3 * k}" fill="none" stroke="${ACC}" stroke-width="1.6" stroke-dasharray="5 4"/>`, dot(at(S), DIM, 3), dot(at(L), DIM, 3), txt(add(at(mid(S, L)), [6, -8]), "3 + 1", DIM, 12)],
      cap: "Both logs from the end. The large log rolls to the dashed place.", ok: eq(dist(S, L), 4) && eq(dist(S, R), 4) }, 420, 230, 10);
  })();

  PROB["2011-pumac-division-a-geometry-3"] = (() => {
    const g = Math.PI / 180, O = [0, 0], d = 1 / Math.sin(25 * g), P = [d * Math.sin(5 * g), d * Math.cos(5 * g)], A = [-1, 0], B = [1, 0], H = [P[0], 0], l = Math.sqrt(d * d - 1);
    const Q = add(P, mul([-Math.sin(30 * g), -Math.cos(30 * g)], l)), R = add(P, mul([Math.sin(20 * g), -Math.cos(20 * g)], l)), S = lineInt(A, R, P, H);
    return planeFig({ pts: { A, B, P, H, Q, R, S }, mark: ["S"], circles: [[O, 1, FNT, 1.6]], segs: [["A", "B", DIM, 1.8], ["P", "Q", DIM, 1.8], ["P", "R", DIM, 1.8], ["P", "H", DIM, 1.6], ["A", "R", DIM, 1.6], ["Q", "B", FNT, 1.3], ["Q", "S", ACC, 2]], right: [["H", "P", "A"]],
      arcs: [["P", "Q", "H", 30, ""], ["P", "H", "R", 44, ""]], place: { S: [12, 13] }, cap: "PQ and PR touch the circle. The angle QPH is 30° and the angle HPR is 20°.", ok: eq(dist(O, Q), 1) && eq(dist(O, R), 1) }, 420, 320, 20);
  })();

  PROB["2011-pumac-division-a-geometry-5"] = PROB["2011-pumac-division-b-geometry-7"] = (() => {
    const s = Math.sqrt(3), t = 24, A = [0, 15], B = [t, 15], C = [15 * s, 0], D = [t - 5 * s, 0], X = [-5, 15], Y = [33, 15], Z = [-5, 0], W = [33, 0];
    return planeFig({ pts: { A, B, C, D, X, Y, Z, W }, quiet: ["X", "Y", "Z", "W"], segs: [["X", "Y", FNT, 1.8], ["Z", "W", FNT, 1.8], ["A", "C", DIM, 1.6], ["B", "D", DIM, 1.6], ["A", "D", ACC, 2.2], ["B", "C", ACC, 2.2]],
      arcs: [["A", "B", "C", 34, "30°"], ["B", "A", "D", 24, "60°"]], more: at => [txt(add(at(Y), [2, -8]), "ℓ₁", DIM, 13), txt(add(at(W), [2, -8]), "ℓ₂", DIM, 13)], place: { A: [0, -9], B: [0, -9], C: [0, 18], D: [0, 18] },
      cap: "The lines are 15 apart. The sum of the blue lengths is asked for.", ok: eq(Math.atan2(15, C[0]) * 180 / Math.PI, 30) && eq(Math.atan2(15, B[0] - D[0]) * 180 / Math.PI, 60) }, 420, 260, 28);
  })();

  PROB["2011-pumac-division-a-geometry-8"] = (() => {
    const r7 = Math.sqrt(7), [A, B, C] = triABC(r7, 3, 2), x = (1 + 7 - 4) / (2 * r7), M = [x, Math.sqrt(1 - x * x)], O = lerp(B, C, 1 / 3), r = dist(O, foot(O, M, B)), I = add(A, add(norm(sub(B, A)), norm(sub(C, A)))), m = mid(A, C), P = lineInt(A, I, m, add(m, perp(sub(C, A))));
    return planeFig({ pts: { A, B, C, M, O, P }, mark: ["O", "P"], polys: [["A B C", DIM, ACCS]], segs: [["M", "B", DIM, 1.8], ["M", "C", DIM, 1.8], ["A", "P", GLD, 1.6, "5 4"], ["O", "P", ACC, 2], ["M", "O", ACC, 2]],
      more: (at, k) => [pline(Array.from({ length: 37 }, (_, i) => at(onC(O, r, 5 * i))), GRN, 1.8)], lens: [["A", "B", "2", -1, 11], ["A", "C", "3", 1, 11], ["M", "B", "1", 1, 10], ["M", "C", "2", 1, 10]], place: { O: [0, 17] },
      cap: "The green semicircle with center O touches MB and MC. The gold line bisects the angle at A.", ok: eq(dist(M, C), 2) && eq(dist(O, foot(O, M, C)), r) && eq(dist(P, A), dist(P, C)) }, 420, 300, 22);
  })();

  PROB["2011-pumac-division-b-geometry-1"] = (() => {
    const g = Math.PI / 180, B = [0, 0], C = [1, 0], c = Math.sin(50 * g) / Math.sin(70 * g), A = onC(B, c, 60), H = foot(B, A, C), D = onC(B, 1, 40);
    return planeFig({ pts: { A, B, C, H, D }, polys: [["A B C", DIM, ACCS]], segs: [["B", "D", DIM, 1.8], ["A", "D", ACC, 2]], right: [["H", "B", "C"]], arcs: [["A", "B", "C", 18, "70°"], ["C", "A", "B", 24, "50°"]], place: { H: [15, 3] },
      cap: "BH is an altitude, and BD = BC.", ok: eq(dist(B, D), dist(B, C)) && eq(dist(lineInt(B, D, A, C), H), 0) }, 420, 290, 22);
  })();

  PROB["2011-pumac-division-b-geometry-3"] = (() => {
    const A = [0, 0], D = [2, 0], B = [0.35, 1.1], C = [1.35, 1.1], M = [1, 0], P = lineInt(B, D, C, M), Q = lineInt(A, P, C, D);
    return planeFig({ pts: { A, B, C, D, M, P, Q }, mark: ["Q"], polys: [["A B C D", DIM, ACCS]], segs: [["B", "D", DIM, 1.6], ["C", "M", DIM, 1.6], ["A", "Q", ACC, 2]], lens: [["B", "C", "1", 1, 10]], place: { P: [-4, -11] },
      cap: "AD is parallel to BC, AD = 2, and M is the midpoint of AD.", ok: eq(dist(B, C), 1) && eq(dist(M, D), 1) }, 420, 260, 26);
  })();

  PROB["2010-pumac-division-a-combinatorics-6"] = (() => {
    const V = Array.from({ length: 10 }, (_, i) => onC([0, 0], 1, 36 * i)), pts = Object.fromEntries(V.map((v, i) => ["V" + i, v])), segs = [];
    for (let i = 0; i < 10; i++) for (let j = i + 2; j < 10; j++) if (j - i !== 9) segs.push(["V" + i, "V" + j, j - i === 5 ? ACC : FNT, j - i === 5 ? 1.4 : 1]);
    return planeFig({ pts, quiet: Object.keys(pts), segs, polys: [[Object.keys(pts).join(" "), DIM]], cap: "All 35 diagonals. The five diameters are blue.", ok: segs.length === 35 }, 420, 330, 12);
  })();

  PROB["2010-pumac-division-a-geometry-2"] = PROB["2010-pumac-division-b-geometry-5"] = (() => {
    const A = [0, 5], B = [0, 0], C = [12, 0], D = [12, 5], A1 = [6, 5], C1 = [12, 2.5], A2 = [9, 5], C2 = [12, 1.25 + 2.5];
    return planeFig({ pts: { A, B, C, D, A1, C1, A2, C2 }, names: { A1: "A₁", C1: "C₁", A2: "A₂", C2: "C₂" }, polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", ACC, 2], ["C", "A1", ACC, 2], ["A1", "C1", ACC, 2], ["C1", "A2", ACC, 2], ["A2", "C2", ACC, 2]],
      lens: [["A", "B", "5", -1, 12], ["B", "C", "12", -1, 14]], cap: "The first five parts of the walk.", ok: eq(dist(A, C), 13) && eq(dist(C1, D), 2.5) && eq(dist(C2, D), 1.25) }, 420, 230, 30);
  })();

  PROB["2010-pumac-division-a-geometry-3"] = (() => {
    const [A, B, C] = triABC(6, 5, 4), M = lerp(B, C, 4 / 9);
    return planeFig({ pts: { A, B, C, M }, polys: [["A B C", DIM, ACCS]], segs: [["A", "M", ACC, 2]], arcs: [["A", "B", "M", 22, ""], ["A", "M", "C", 28, ""]], lens: [["A", "B", "4", -1, 11], ["A", "C", "5", 1, 11], ["B", "C", "6", -1, 15]],
      cap: "AM bisects the angle at A.", ok: eq(dist(foot(M, A, B), M), dist(foot(M, A, C), M)) }, 420, 250, 26);
  })();

  PROB["2009-pumac-division-a-combinatorics-6"] = PROB["2009-pumac-division-b-combinatorics-7"] = (() => {
    const pts = {}, segs = [], D = [[0, 1, 1, 0], [2, 1, 3, 2], [4, 3, 5, 4], [1, 4, 2, 3], [4, 0, 5, 1], [3, 5, 4, 6]];
    for (let i = 0; i <= 6; i++) { pts["a" + i] = [i, 0]; pts["b" + i] = [i, 6]; pts["c" + i] = [0, i]; pts["d" + i] = [6, i]; segs.push(["a" + i, "b" + i, FNT, 1.3], ["c" + i, "d" + i, FNT, 1.3]); }
    D.forEach(([a, b, c, d], i) => { pts["p" + i] = [a, b]; pts["q" + i] = [c, d]; segs.push(["p" + i, "q" + i, ACC, 2.6]); });
    const ends = D.flatMap(([a, b, c, d]) => [a + "," + b, c + "," + d]);
    return planeFig({ pts, quiet: Object.keys(pts), segs, cap: "The square with six diagonals that have no common point.", ok: new Set(ends).size === 12 && D.every(([a, b, c, d]) => Math.abs(a - c) === 1 && Math.abs(b - d) === 1) }, 420, 280, 16);
  })();

  PROB["2009-pumac-division-a-geometry-2"] = PROB["2009-pumac-division-b-geometry-4"] = (() => {
    const A = [0, 0], B = [4.1, 0], C = [1.2, 1.9], D = [2.6, -0.95];
    return planeFig({ pts: { A, B, C, D }, segs: [["A", "C"], ["C", "B"], ["A", "D"], ["D", "B"], ["A", "B", DIM, 1.8, "5 4"], ["C", "D", ACC, 2.4]], more: at => [txt(add(at([3.05, 0]), [0, -8]), "41", DIM, 12)],
      cap: "The tetrahedron, not to scale. AB = 41, and the length of CD (blue) is asked for.", ok: true }, 420, 260, 28);
  })();

  PROB["2009-pumac-division-a-geometry-5"] = PROB["2009-pumac-division-b-geometry-7"] = (() => {
    // a convex polygon whose two parts above and below the x-axis have equal areas
    const lo = [[-2.4, 0], [-1.9, -1.1], [0.6, -1.35], [2.2, -0.9], [2.5, 0]], area = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
    const up = h => [[2.5, 0], [1.9, 0.62 * h], [0.3, h], [-1.7, 0.62 * h], [-2.4, 0]], h = area(lo) / area(up(1)), hi = up(h), V = [...lo.slice(0, 5), ...hi.slice(1, 4)], pts = Object.fromEntries(V.map((v, i) => ["V" + i, v]));
    Object.assign(pts, { L: [-3.2, 0], R: [3.2, 0], M: [4, -2], N: [4, 2.2], P: [4, h], O: [4, 0], Q: [4, -1.35], X: V[6], Y: [0.6, -1.35] });
    return planeFig({ pts, quiet: Object.keys(pts), polys: [[V.map((_, i) => "V" + i).join(" "), DIM, ACCS]], segs: [["L", "R", GLD, 2], ["M", "N", FNT, 1.6], ["X", "P", FNT, 1.2, "4 4"], ["Y", "Q", FNT, 1.2, "4 4"], ["O", "P", ACC, 3], ["O", "Q", GRN, 3], ["R", "O", GLD, 1.4, "4 4"]],
      more: at => [txt(add(at([-3.2, 0]), [0, -8]), "l", GLD, 13), txt(add(at([4, 2.2]), [12, 4]), "m", DIM, 13), txt(add(at([4, h / 2]), [12, 4]), "a", ACC, 13), txt(add(at([4, -0.68]), [12, 4]), "b", GRN, 13)],
      cap: "The line l halves the area. The polygon has the shadow a + b on the line m.", ok: eq(area(lo), area(hi)) }, 420, 260, 22);
  })();

  PROB["2009-pumac-division-a-geometry-6"] = PROB["2009-pumac-division-b-geometry-8"] = (() => {
    const T = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(p => { const c = Math.cos(1.15), s = Math.sin(1.15); return [c * p[0] - s * p[1], s * p[0] + c * p[1], p[2]]; }), V = {}, { Pj, view } = projector([210, 128], 74, [0.9, 0.2], [0.42, -0.3]);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) V["" + i + j] = T[i].map((x, k) => x + (T[j][k] - x) / 3);
    const faces = [0, 1, 2, 3].map(i => [0, 1, 2, 3].filter(j => j !== i).map(j => "" + i + j));
    for (let i = 0; i < 4; i++) { const [a, b, c] = [0, 1, 2, 3].filter(j => j !== i); faces.push(["" + a + b, "" + b + a, "" + b + c, "" + c + b, "" + c + a, "" + a + c]); }
    const d = (p, q) => Math.hypot(...v3.sub(V[p], V[q])), ok = faces.every(f => f.every((p, i) => eq(d(p, f[(i + 1) % f.length]), d("01", "10"))));
    return wrap(420, 280, [...solidEdges(V, faces, view, Pj), cap(420, 280, "Four triangles and four regular hexagons, all sides equal." + MM(ok))]);
  })();

  PROB["2008-pumac-division-a-combinatorics-2"] = PROB["2008-pumac-division-b-combinatorics-3"] = (() => {
    const H = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], 1, 60 * i)), pts = {}, polys = [];
    H.forEach((v, i) => { pts["H" + i] = v; });
    H.forEach((v, i) => { const w = H[(i + 1) % 6], n = mul(norm(add(v, w)), 1); pts["S" + i] = add(v, n); pts["T" + i] = add(w, n); });
    H.forEach((_, i) => { polys.push([`H${i} H${(i + 1) % 6} T${i} S${i}`, DIM, GLDS]); polys.push([`H${(i + 1) % 6} T${i} S${(i + 1) % 6}`, DIM, ACCS]); });
    polys.push(["H0 H1 H2 H3 H4 H5", DIM]);
    return planeFig({ pts, quiet: Object.keys(pts), polys, cap: "The hexagon with the first squares and triangles.", ok: eq(dist(pts.T0, pts.S1), 1) && eq(dist(pts.S0, pts.T0), 1) }, 420, 290, 14);
  })();

  PROB["2008-pumac-division-a-geometry-2"] = PROB["2008-pumac-division-b-geometry-3"] = (() => {
    const V = [[0, 0], [6.2, -0.6], [7.4, 2.9], [3.4, 5], [-0.4, 3.4]], pts = Object.fromEntries(V.map((v, i) => ["V" + i, v])), n = V.length;
    const out = V.map((v, i) => { const w = V[(i + 1) % n], u = norm(sub(w, v)); return [u[1], -u[0]]; }), path = [];
    V.forEach((v, i) => { const a = out[(i + n - 1) % n], b = out[i], s = Math.atan2(a[1], a[0]) * 180 / Math.PI; let t = Math.atan2(b[1], b[0]) * 180 / Math.PI; while (t < s) t += 360; for (let j = 0; j <= 10; j++) path.push(onC(v, 1, s + (t - s) * j / 10)); });
    path.forEach((p, i) => { pts["W" + i] = p; });
    return planeFig({ pts, quiet: Object.keys(pts), polys: [[path.map((_, i) => "W" + i).join(" "), ACC, ACCS, 1.8], [V.map((_, i) => "V" + i).join(" "), DIM, GLDS]], more: at => [txt(at([3.4, 2.2]), "P", DIM, 16), seg(at(V[1]), at(add(V[1], out[1])), DIM, 1.4, "4 3"), txt(add(at(add(V[1], mul(out[1], 0.5))), [2, -8]), "1", DIM, 12)],
      cap: "The region seen from above, for one possible polygon.", ok: path.every(p => Math.min(...V.map(v => dist(p, v))) < 1 + 1e-9) }, 420, 290, 14);
  })();

  PROB["2008-pumac-division-a-geometry-5"] = PROB["2008-pumac-division-b-geometry-8"] = (() => {
    const V = [0, 1, 2, 3, 4].map(i => onC([0, 0], 1, 90 + 72 * i)), pts = { ...Object.fromEntries(V.map((v, i) => ["V" + i, v])), C: [0, 0] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["V0 V1 V2 V3 V4", FNT, ACCS]], more: at => [dot(at([0, 0]), GLD, 4), ...V.flatMap((v, i) => { const a = at(v), w = at(V[(i + 1) % 5]), t = lerp(a, w, 0.3), u = norm(sub(w, a)), n = perp(u);
      return [seg(a, t, ACC, 2.4), poly([add(t, mul(u, 8)), add(t, mul(n, 4.5)), sub(t, mul(n, 4.5))], ACC, 1, ACC), dot(a, ACC, 4.5)]; }), txt(add(mid(at(V[2]), at(V[3])), [0, 18]), "1", DIM, 12)],
      cap: "The starting directions, for a regular pentagon.", ok: eq(dist(V[0], V[1]), dist(V[2], V[3])) }, 420, 290, 26);
  })();

  PROB["2008-pumac-division-a-geometry-7"] = PROB["2008-pumac-division-b-geometry-9"] = (() => {
    const A = [1, 0], B = [2, 1.8], C = [-2, 1.8], D = [-1, 0];
    return planeFig({ pts: { A, B, C, D, X: [-2.9, 0], Y: [2.9, 0], S: [0, -0.7], T: [0, 2.5] }, quiet: ["X", "Y", "S", "T"], names: { A: "(1, 0)", B: "(x, y)", C: "(−x, y)", D: "(−1, 0)" }, segs: [["X", "Y", FNT, 1.4], ["S", "T", FNT, 1.4]], polys: [["A B C D", ACC, ACCS]],
      place: { A: [14, 18], B: [26, -8], C: [-28, -8], D: [-18, 18] }, cap: "One of the trapezoids. Its legs are shorter than its upper base.", ok: dist(A, B) < dist(B, C) && eq(dist(A, B), dist(C, D)) }, 420, 260, 20);
  })();

  PROB["2008-pumac-division-a-geometry-9"] = (() => {
    const r = Math.sqrt(3), q = (x, t) => [x, r * Math.cos(rad(t)), r * Math.sin(rad(t))], A = q(-1, 205), B = q(1, 205), C = q(1, 85), D = q(-1, 25), V = { A, B, C, D }, { Pj, view } = projector([210, 128], 52, [0.93, 0.2], [0.45, -0.34]);
    const faces = [["A", "B", "C"], ["A", "B", "D"], ["A", "C", "D"], ["B", "C", "D"]], P = n => Pj(V[n]), d = (p, s) => Math.hypot(...v3.sub(p, s)), c = mul(["A", "B", "C", "D"].reduce((s, n) => add(s, P(n)), [0, 0]), 0.25);
    const ok = [A, B, C, D].every(p => eq(d(p, [0, 0, 0]), 2)) && eq(d(C, D), Math.sqrt(7)) && eq(v3.dot(v3.sub(C, B), v3.sub(A, B)), 0) && eq(v3.dot(v3.sub(D, A), v3.sub(B, A)), 0);
    return wrap(420, 290, [pline(sphereOutline(Pj, [0, 0, 0], 2), FNT, 1.6), ...solidEdges(V, faces, view, Pj), ...Object.keys(V).flatMap(n => [dot(P(n), DIM, 3.2), txt(add(add(P(n), mul(norm(sub(P(n), c)), 14)), [0, 4]), n, DIM, 13)]),
      txt(add(mid(P("A"), P("B")), [-2, -7]), "2", DIM, 12), txt(add(mid(P("C"), P("D")), [2, 16]), "√7", DIM, 12), cap(420, 290, "The tetrahedron in its sphere with radius 2. BC and AD are perpendicular to AB." + MM(ok))]);
  })();

  PROB["2008-pumac-division-a-geometry-10"] = PROB["2008-pumac-division-b-geometry-10"] = (() => {
    const V = {}, name = p => p.map(x => "m0p"[x + 1]).join(""), { Pj, view } = projector([210, 128], 72, [0.9, 0.22], [0.4, -0.32]), S = [-1, 1], faces = [];
    for (const a of S) for (const b of S) for (const p of [[a, b, 0], [a, 0, b], [0, a, b]]) V[name(p)] = p;
    for (const a of S) for (const b of S) for (const c of S) faces.push([[a, b, 0], [a, 0, c], [0, b, c]].map(name));
    for (const a of S) for (const k of [0, 1, 2]) faces.push([[1, 0], [0, 1], [-1, 0], [0, -1]].map(([u, v]) => { const p = [0, 0, 0]; p[k] = a; p[(k + 1) % 3] = u; p[(k + 2) % 3] = v; return name(p); }));
    const best = faces.slice(0, 8).sort((f, g) => { const m = h => v3.dot(h.reduce((s, n) => s.map((x, i) => x + V[n][i]), [0, 0, 0]), view); return m(g) - m(f); })[0], O = Pj([0, 0, 0]);
    return wrap(420, 280, [poly(best.map(n => Pj(V[n])), ACC, 1.5, ACCS), ...solidEdges(V, faces, view, Pj), ...best.map(n => seg(O, Pj(V[n]), ACC, 1.4, "4 3")), dot(O, ACC, 3.5), txt(add(O, [-10, 12]), "O", ACC, 13),
      cap(420, 280, "The solid with one triangular face (blue), seen from the origin O." + MM(faces.length === 14 && Object.keys(V).length === 12))]);
  })();

  PROB["2008-pumac-division-b-geometry-5"] = (() => {
    const s = 0.2, c = Math.sqrt(1 - s * s), P = [0, 0], Q = [5, 0], n = [-s, c], m = [-s, -c], A = mul(n, 2), B = add(Q, mul(n, 3)), D = mul(m, 2), C = add(Q, mul(m, 3)), u = t => add(A, mul(sub(B, A), t)), w = t => add(D, mul(sub(C, D), t));
    return planeFig({ pts: { A, B, C, D, P, Q, E: u(-0.45), F: u(1.4), G: w(-0.45), K: w(1.4) }, quiet: ["A", "B", "C", "D", "P", "Q", "E", "F", "G", "K"], circles: [[P, 2, FNT, 1.6], [Q, 3, FNT, 1.6]], polys: [["A B C D", ACC, ACCS]], segs: [["E", "F", DIM, 1.6], ["G", "K", DIM, 1.6], ["P", "A", FNT, 1.4, "4 3"], ["Q", "B", FNT, 1.4, "4 3"]],
      more: at => [...[A, B, C, D, P, Q].map(p => dot(at(p), DIM, 3)), txt(add(at(mid(P, A)), [11, 0]), "2", DIM, 12), txt(add(at(mid(Q, B)), [10, 4]), "3", DIM, 12)], cap: "The four points of tangency are the corners of the quadrilateral.", ok: eq(v3.dot([...sub(B, A), 0], [...n, 0]), 0) && eq(dist(P, Q), 5) }, 420, 290, 12);
  })();

  // ---- SMT 2011 to 2020 ------------------------------------------------------------------------
  PROB["2011-smt-geometry-2"] = PROB["2011-smt-general-18"] = (() => {
    const t = Math.atan(Math.sqrt(3) / 5) * 180 / Math.PI, a = 2 * t, b = 120 - a, O = [0, 0], q = [0, a, 120, 240, 240 + a].map(x => onC(O, 1, x + 200)), [A, B, C, D, E] = q;
    return planeFig({ pts: { A, B, C, D, E }, circles: [[O, 1, FNT, 1.6]], polys: [["A B C D E", DIM, ACCS]], segs: [["A", "C", ACC, 1.8], ["A", "D", ACC, 1.8]], arcs: [["A", "C", "D", 26, "60°"]],
      cap: "The angles at E, A and B are equal, and BC = 2 DE.", ok: eq(dist(B, C), 2 * dist(D, E)) && eq(dist(C, D), Math.sqrt(3)) && eq(dist(A, C), Math.sqrt(3)) }, 420, 290, 24);
  })();

  PROB["2011-smt-geometry-3"] = (() => {
    const A = [0, 0], E = [10, 0], F = [5 * Math.sqrt(3), 5], B = foot(E, A, F), D = foot(A, F, E);
    return planeFig({ pts: { A, E, F, B, D }, circles: [[[5, 0], 5, FNT, 1.6]], polys: [["A B D E", ACC, ACCS]], segs: [["A", "F", DIM, 1.8], ["E", "F", DIM, 1.8]], arcs: [["A", "E", "F", 34, "30°"]], place: { A: [-13, 5], E: [13, 5] },
      cap: "AE is a diameter with the length 10, and FA = 10.", ok: eq(dist(A, F), 10) && eq(dist(B, [5, 0]), 5) && eq(dist(D, [5, 0]), 5) }, 420, 290, 18);
  })();

  PROB["2011-smt-geometry-6"] = (() => {
    const pts = { X: [-0.5, 1.7], Y: [6.9, 1.7], Z: [-0.5, 0], W: [6.9, 0], A1: [0, 1.7], A2: [2, 1.7], A3: [4, 1.7], A4: [6, 1.7], B1: [0, 0], B2: [1, 0], B3: [2, 0], B4: [3, 0] };
    return planeFig({ pts, quiet: ["X", "Y", "Z", "W"], names: { A1: "A₁", A2: "A₂", A3: "A₃", A4: "A₄", B1: "B₁", B2: "B₂", B3: "B₃", B4: "B₄" }, segs: [["X", "Y", FNT, 1.8], ["Z", "W", FNT, 1.8], ["A1", "B1", DIM, 1.6], ["B1", "A2", DIM, 1.6], ["B2", "A2", ACC, 1.6], ["B2", "A3", ACC, 1.6], ["B3", "A3", GRN, 1.6], ["B3", "A4", GRN, 1.6]],
      arcs: [["B1", "A1", "A2", 20, ""], ["B2", "A2", "A3", 20, ""], ["B3", "A3", "A4", 20, ""]], right: [["B1", "A1", "B2"]].slice(1), place: { A1: [0, -10], A2: [0, -10], A3: [0, -10], A4: [0, -10], B1: [0, 19], B2: [0, 19], B3: [0, 19], B4: [0, 19] },
      more: at => [txt(add(at([-0.5, 1.7]), [4, -8]), "l₁", DIM, 13), txt(add(at([-0.5, 0]), [4, 18]), "l₂", DIM, 13), txt(add(at([0, 0.85]), [-9, 4]), "d", DIM, 13)], cap: "The first three angles of the sum.", ok: eq(dist(pts.A1, pts.A2), 2) && eq(dist(pts.B1, pts.B2), 1) }, 420, 190, 26);
  })();

  PROB["2011-smt-geometry-9"] = (() => {
    const O = [0, 0], R = 10, r = 1.6, th = [35, 118, 205, 300], P = th.map(t => onC(O, R - r, t)), pts = {}, segs = [], cols = [ACC, GRN, GLD, PUR];
    P.forEach((p, i) => { const q = P[(i + 1) % 4], u = norm(sub(q, p)), m = mid(p, q), n = norm(sub(O, m)), a = add(p, mul(n, r)), H = foot(O, a, add(a, u)), h = Math.sqrt(R * R - dist(O, H) ** 2); pts["A" + (i + 1)] = sub(H, mul(u, h)); pts["B" + ((i + 1) % 4 + 1)] = add(H, mul(u, h)); segs.push(["A" + (i + 1), "B" + ((i + 1) % 4 + 1), cols[i], 1.7]); });
    const sb = "₁₂₃₄", names = Object.fromEntries(Object.keys(pts).map(k => [k, k[0] + sb[k[1] - 1]])), place = Object.fromEntries(Object.entries(pts).map(([k, p]) => [k, add(mul([p[0], -p[1]], 1.5), [0, 4])]));
    return planeFig({ pts, names, place, segs, circles: [[O, R, FNT, 1.8], ...P.map(p => [p, r, DIM, 1.6, ACCS])], more: at => P.map((p, i) => txt(add(at(p), [0, 4]), "O" + sb[i], DIM, 11)),
      cap: "The four small circles and the four tangents, not to scale.", ok: Object.values(pts).every(p => eq(dist(p, O), R)) }, 420, 330, 24);
  })();

  PROB["2011-smt-general-17"] = (() => {
    const g = (1 + Math.sqrt(5)) / 2, V = {}, L = [], c = Math.cos(0.25), s = Math.sin(0.25);
    for (const a of [-1, 1]) for (const b of [-g, g]) for (const p of [[0, a, b], [a, b, 0], [b, 0, a]]) L.push(p);
    L.forEach((p, i) => { V["v" + i] = [c * p[0] - s * p[1], s * p[0] + c * p[1], p[2]]; });
    const d = (i, j) => Math.hypot(...v3.sub(L[i], L[j])), faces = []; let E = 0;
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) { if (!eq(d(i, j), 2)) continue; E++; for (let k = j + 1; k < 12; k++) if (eq(d(i, k), 2) && eq(d(j, k), 2)) faces.push(["v" + i, "v" + j, "v" + k]); }
    const { Pj, view } = projector([210, 126], 58, [0.94, 0.16], [0.34, -0.28]);
    return wrap(420, 280, [...solidEdges(V, faces, view, Pj), ...Object.values(V).map(p => dot(Pj(p), DIM, 2.6)), cap(420, 280, "An icosahedron. Five edges meet at every vertex." + MM(faces.length === 20 && E === 30))]);
  })();

  PROB["2011-smt-general-21"] = (() => {
    const arc = (c, r, a, b) => Array.from({ length: 41 }, (_, i) => onC(c, r, a + (b - a) * i / 40)), O = [0, 0], q = Math.atan(4 / 3) * 180 / Math.PI, big = arc(O, 6, 90, 360), a = arc([1, 0], 5, 0, q), b = arc([0, 1], 5, 90 - q, 90), path = [...big, ...a, ...b], pts = Object.fromEntries(path.map((p, i) => ["p" + i, p]));
    Object.assign(pts, { K: O, L: [1, 0], M: [1, 1], N: [0, 1], S: onC(O, 6, 215) });
    return planeFig({ pts, quiet: Object.keys(pts), polys: [[path.map((_, i) => "p" + i).join(" "), ACC, ACCS, 1.8], ["K L M N", DIM, FNT]], segs: [["K", "S", GLD, 2]], more: at => [dot(at(O), GLD, 4), txt(add(at(mid(O, pts.S)), [-4, -9]), "6", GLD, 13), txt(add(at([0.5, 0]), [0, 15]), "1", DIM, 12)],
      cap: "The brick seen from above, the leash and the region that the ant can reach.", ok: eq(dist(a[40], b[0]), 0) }, 420, 320, 14);
  })();

  PROB["2012-smt-geometry-2"] = PROB["2012-smt-general-21"] = (() => {
    const [T, , U] = triABC(15, 14, 13), A = [0, 0], D = [30, 0], B = T, C = add(T, U);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], lens: [["A", "B", "13", -1, 13], ["B", "C", "15", -1, 11], ["C", "D", "14", -1, 13], ["A", "D", "30", 1, 15]], cap: "BC is parallel to AD.", ok: eq(dist(A, B), 13) && eq(dist(C, D), 14) }, 420, 220, 30);
  })();

  PROB["2012-smt-geometry-3"] = (() => {
    const h = Math.sqrt(3) / 2, A = [0.5, h], B = [0, 0], C = [1, 0], Ma = mid(B, C), Mb = mid(A, C), Mc = mid(A, B);
    return planeFig({ pts: { A, B, C }, polys: [["A B C", DIM, ACCS]], circles: [[Ma, 0.5, ACC, 1.8], [Mb, 0.5, GRN, 1.8], [Mc, 0.5, GLD, 1.8]], more: at => [txt(add(at(Ma), [0, 40]), "Oa", ACC, 13), txt(add(at(Mb), [44, -8]), "Ob", GRN, 13), txt(add(at(Mc), [-44, -8]), "Oc", GLD, 13)],
      cap: "The three circles with the sides as diameters. The side is 1.", ok: eq(dist(Ma, A), h) && eq(dist(mid(A, B), foot(C, A, B)), 0) }, 420, 320, 12);
  })();

  PROB["2012-smt-geometry-4"] = (() => {
    const w = 3, h = 1.7, A = [0, h], B = [w, h], C = [w, 0], D = [0, 0], E = [w / 3, h], F = [2 * w / 3, 0], X = lineInt(D, E, A, C), Y = lineInt(E, F, A, C);
    return planeFig({ pts: { A, B, C, D, E, F, X, Y }, polys: [["A B C D", DIM], ["E X Y", ACC, ACCS]], segs: [["D", "E", DIM, 1.8], ["E", "F", DIM, 1.8], ["F", "B", DIM, 1.8], ["A", "C", ACC, 1.6]], place: { X: [-13, 10], Y: [13, -4] },
      cap: "DE = EF = FB. The area of the rectangle is 2012.", ok: eq(dist(D, E), dist(E, F)) && eq(dist(F, B), dist(E, F)) }, 420, 270, 26);
  })();

  PROB["2012-smt-geometry-5"] = (() => {
    const t = Math.SQRT1_2, c = Math.cos(1.0), s = Math.sin(1.0), V = { a: [c * t, s * t, 0], b: [-s * t, c * t, 0], c: [-c * t, -s * t, 0], d: [s * t, -c * t, 0], u: [0, 0, t], w: [0, 0, -t] }, faces = [];
    for (const p of ["u", "w"]) [["a", "b"], ["b", "c"], ["c", "d"], ["d", "a"]].forEach(([x, y]) => faces.push([p, x, y]));
    const { Pj, view } = projector([210, 128], 150, [0.95, 0.14], [0.34, -0.3]);
    return wrap(420, 280, [poly(sphereOutline(Pj, [0, 0, 0], 1 / Math.sqrt(6)), GLD, 1.6, GLDS), ...solidEdges(V, faces, view, Pj), dot(Pj([0, 0, 0]), GLD, 3), txt(add(mid(Pj(V.u), Pj(V.d)), [12, -4]), "1", DIM, 13), cap(420, 280, "The octahedron with the largest sphere inside." + MM(eq(Math.hypot(...v3.sub(V.a, V.b)), 1)))]);
  })();

  PROB["2012-smt-geometry-6"] = (() => {
    const { Pj } = projector([210, 38], 112, [0.86, 0.34], [-0.86, 0.34]), P = (x, y, z) => Pj([x, y, z]), Q = { A: P(0, 0, 0), B: P(1, 0, 0), C: P(1, 1, 0), D: P(0, 1, 0), F: P(1, 0, -1), G: P(1, 1, -1), H: P(0, 1, -1) };
    return wrap(420, 300, [poly([Q.A, Q.B, Q.C, Q.D], DIM, 1.6, ACCS), poly([Q.B, Q.F, Q.G, Q.C], DIM, 2), poly([Q.C, Q.G, Q.H, Q.D], DIM, 2),
      seg(Q.A, P(0.9, 0.35, 0), GLD, 2), dot(Q.A, GLD, 4.5), ...["B", "C", "D", "F", "G", "H"].map(n => dot(Q[n], DIM, 3)), txt(add(Q.A, [0, -10]), "A", GLD, 13), txt(add(Q.B, [13, 0]), "B", DIM, 13), txt(add(Q.C, [0, -9]), "C", DIM, 13), txt(add(Q.D, [-13, 0]), "D", DIM, 13), txt(add(Q.F, [13, 6]), "F", DIM, 13), txt(add(Q.G, [0, 18]), "G", DIM, 13), txt(add(Q.H, [-13, 6]), "H", DIM, 13),
      cap(420, 300, "The three visible faces. The string is fastened at A, where the two walls meet." + MM(eq(Q.C[0], Q.A[0])))]);
  })();

  PROB["2012-smt-geometry-8"] = (() => {
    const [A, B, C] = triABC(7, 6, 5), H = orthocenterOf(A, B, C), O = circumcenterOf(A, B, C), R = dist(O, A), Oa = circumcenterOf(H, B, C), Ob = circumcenterOf(H, A, C), Oc = circumcenterOf(H, A, B);
    return planeFig({ pts: { A, B, C, X: H, Oa, Ob, Oc }, names: { X: "X", Oa: "Oa", Ob: "Ob", Oc: "Oc" }, mark: ["X"], polys: [["A B C", DIM, ACCS]], circles: [[Oa, R, ACC, 1.5], [Ob, R, GRN, 1.5], [Oc, R, GLD, 1.5]], lens: [["B", "C", "7", -1, 12], ["A", "C", "6", 1, 11], ["A", "B", "5", -1, 11]], place: { A: [0, -12], B: [-13, 12], C: [13, 12], X: [12, 4], Oa: [0, 18], Ob: [14, -6], Oc: [-14, -6] },
      cap: "Three equal circles through X and through two corners each.", ok: eq(dist(Oa, H), R) && eq(dist(Ob, H), R) && eq(dist(Oc, A), R) }, 420, 340, 12);
  })();

  PROB["2012-smt-geometry-9"] = (() => {
    const b = 0.5, f = Math.asin(8 * Math.sin(b) / 5), g = f - b, BD = 8 * Math.sin(f + b) / Math.sin(f), B = [0, 0], D = [BD, 0], A = mul([Math.cos(b), Math.sin(b)], 8), BC = 39 / 5, C = mul([Math.cos(Math.PI - b - g), -Math.sin(Math.PI - b - g)], BC);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], segs: [["B", "D", DIM, 1.8]], arcs: [["B", "D", "A", 30, "β"], ["C", "B", "D", 30, "β"], ["D", "B", "C", 34, "γ"], ["D", "A", "B", 20, ""]], lens: [["A", "B", "8", -1, 12], ["A", "D", "5", 1, 12]], place: { D: [14, 4] },
      cap: "The angles marked β are equal, and the angle ADB is β + γ.", ok: eq(dist(A, D), 5) && eq(Math.atan2(-C[1], BD - C[0]), g) }, 420, 330, 24);
  })();

  PROB["2012-smt-geometry-10"] = (() => {
    const s3 = Math.sqrt(3), z = Math.sqrt(2 / 3), V = { A: [-0.5, s3 / 2, 0], B: [0.5, s3 / 2, 0], C: [1, 0, 0], D: [-1, 0, 0], E: [-1, 1 / s3, z], F: [1, 1 / s3, z], G: [0, -1 / s3, 2 * z] }, faces = [["A", "B", "C", "D"], ["E", "F", "G"], ["A", "D", "E"], ["B", "C", "F"], ["C", "D", "G"], ["A", "B", "F", "E"], ["D", "E", "G"], ["C", "F", "G"]];
    const { Pj, view } = projector([205, 196], 74, [0.93, 0.18], [0.5, -0.34]), d = (p, q) => Math.hypot(...v3.sub(V[p], V[q])), S = Pj([0, 0, Math.sqrt(6)]), P = n => Pj(V[n]);
    const ok = eq(d("E", "A"), 1) && eq(d("E", "D"), 1) && eq(d("G", "C"), 2) && eq(d("E", "G"), s3) && eq(d("E", "F"), 2) && eq(d("F", "C"), 1), off = { A: [-4, -9], B: [12, -5], C: [12, 8], D: [-12, 8], E: [-12, -2], F: [13, 0], G: [-14, 0] };
    return wrap(420, 300, [...solidEdges(V, faces, view, Pj), seg(S, Pj([0, 0, 0]), GLD, 1.3, "3 4"), dot(S, GLD, 5), txt(add(S, [34, 4]), "light", GLD, 13), ...Object.keys(V).flatMap(n => [dot(P(n), DIM, 3), txt(add(P(n), add(off[n], [0, 4])), n, DIM, 13)]), cap(420, 300, "The object on the glass, with the light above the middle of CD." + MM(ok))]);
  })();

  PROB["2012-smt-general-15"] = (() => {
    const B = [0, 0], C = [12, 0], A = onC(B, 12, 120), D = add(A, C);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C D", DIM, ACCS]], arcs: [["B", "C", "A", 22, "120°"]], lens: [["A", "B", "12", -1, 13], ["B", "C", "12", -1, 15]], cap: "AB = BC = 12.", ok: eq(dist(C, D), 12) }, 420, 230, 28);
  })();

  PROB["2019-smt-geometry-1"] = (() => {
    const A = [0, 1], B = [1, 1], C = [1, 0], D = [0, 0], E = [0.5, 1.5], half = Array.from({ length: 31 }, (_, i) => onC([0.5, 1], 0.5, 6 * i)), pts = { A, B, C, D, E, ...Object.fromEntries(half.map((p, i) => ["h" + i, p])) };
    return planeFig({ pts, quiet: half.map((_, i) => "h" + i), polys: [["C D E", ACC, ACCS]], segs: [["A", "B"], ["B", "C"], ["D", "A"], ...half.slice(1).map((_, i) => ["h" + i, "h" + (i + 1), DIM, 2])], place: { E: [0, -9], A: [-12, 4], B: [12, 4] }, cap: "The unit square and the semicircle on AB.", ok: eq(dist(E, [0.5, 1]), 0.5) }, 420, 290, 22);
  })();

  PROB["2019-smt-geometry-2"] = (() => {
    const pts = { P: [-1, 0], Q: [-1, 2], T: [0, 3], R: [1, 2], S: [1, 0], O: [0, 0] };
    return planeFig({ pts, quiet: ["P", "Q", "R", "S"], names: { T: "cat (0, 3)", O: "mouse (0, 0)" }, polys: [["P Q T R S", DIM, ACCS]], place: { T: [0, -10], O: [0, 19] }, more: at => [["P", "(−1, 0)", -28, 8], ["Q", "(−1, 2)", -28, 0], ["R", "(1, 2)", 25, 0], ["S", "(1, 0)", 25, 8]].flatMap(([n, s, x, y]) => [dot(at(pts[n]), DIM, 3), txt(add(at(pts[n]), [x, y]), s, DIM, 12)]),
      cap: "The house. Both run clockwise.", ok: eq(dist(pts.Q, pts.T), Math.SQRT2) }, 420, 300, 34);
  })();

  PROB["2019-smt-geometry-3"] = (() => {
    const A = [0, 0], B = onC(A, 10, 30), C = [20, 0], D = lerp(B, C, 1 / 3);
    return planeFig({ pts: { A, B, C, D }, polys: [["A B C", DIM, ACCS]], segs: [["A", "D", ACC, 2]], arcs: [["A", "D", "B", 52, ""], ["A", "C", "D", 60, ""]], lens: [["A", "B", "10", -1, 12]], cap: "AD bisects the angle at A, and CD = 2 BD.", ok: eq(dist(foot(D, A, B), D), dist(foot(D, A, C), D)) && eq(dist(C, D), 2 * dist(B, D)) }, 420, 200, 28);
  })();

  PROB["2019-smt-geometry-8"] = (() => {
    const m = (3 + Math.sqrt(13)) / 2, b = 2 / Math.sqrt(1 + m * m), B = [b, 0], D = [0, m * b], C = [m * m * b, 0], A = foot(B, C, D), far = [0.75, 1.125];
    return planeFig({ pts: { A, B, C, D, O: [0, 0], X: [6.8, 0], Y: [0, 2.4], Z: [1.5, 2.25], U: add(A, mul(norm(sub(A, B)), 0.5)) }, quiet: ["O", "X", "Y", "Z", "U"], segs: [["O", "X", FNT, 1.4], ["O", "Y", FNT, 1.4], ["O", "Z", GRN, 1.6], ["D", "C", ACC, 2], ["B", "U", ACC, 2], ["B", "D", DIM, 2]], right: [["A", "B", "C"]], more: at => [txt(add(at([1.5, 2.25]), [30, 2]), "y = 3x/2", GRN, 12), txt(add(at(lerp(A, C, 0.45)), [6, -8]), "l₂", ACC, 13), txt(add(at(mid(A, B)), [14, 4]), "l₁", ACC, 13), txt(add(at(mid(B, D)), [-9, 6]), "2", DIM, 12)], place: { B: [0, 18], C: [0, 18], D: [-12, 4], A: [14, -8] },
      cap: "The lines l₁ and l₂ are perpendicular, and BD = 2.", ok: eq(A[1] / A[0], 1.5) && eq(dist(B, D), 2) }, 420, 240, 26);
  })();

  PROB["2019-smt-general-10"] = (() => {
    const A = [0, 0], B = [21, 0], C = [21, 20], D = [0, 20], w = 1.45;
    const pts = { A, B: [B[0] * w, 0], C: [C[0] * w, C[1]], D };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", ACC, 2]], more: at => [txt(add(at(mid(pts.A, pts.C)), [-8, -8]), "29", ACC, 13), txt(at([22, 5]), "area 420", DIM, 13)], cap: "The field with its diagonal, not to scale.", ok: true }, 420, 240, 24);
  })();

  PROB["2019-smt-general-16"] = (() => {
    const s = Math.sqrt(24), V = [0, 1, 2, 3, 4, 5].map(i => onC([0, 0], s, 60 * i)), r = Math.sqrt(36 * Math.sqrt(3) / Math.PI), pts = Object.fromEntries(V.map((v, i) => ["V" + i, v]));
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["V0 V1 V2 V3 V4 V5", DIM, ACCS]], circles: [[[0, 0], r, GLD, 2]], more: at => [dot(at([0, 0]), DIM, 3), txt(add(at(mid(V[4], V[5])), [0, 16]), "side √24", DIM, 12)], cap: "The circle and the hexagon with the same center.", ok: eq(dist(V[0], V[1]), s) }, 420, 300, 30);
  })();

  PROB["2020-smt-geometry-3"] = PROB["2020-smt-general-20"] = (() => {
    const A = [0, 0], B = [4, 0], C = [4, 4], D = [0, 4], P = [4, 1], Q = [1, 4], X = lineInt(A, Q, D, P);
    return planeFig({ pts: { A, B, C, D, P, Q, X }, polys: [["A B C D", DIM], ["P Q X", ACC, ACCS]], segs: [["A", "Q", DIM, 1.8], ["D", "P", DIM, 1.8]], lens: [["B", "P", "1", 1, 10], ["D", "Q", "1", -1, 9], ["A", "B", "4", -1, 15]], place: { X: [-6, 18] }, cap: "BP = DQ = 1.", ok: eq(dist(B, P), 1) && eq(dist(D, Q), 1) }, 420, 290, 24);
  })();

  PROB["2020-smt-geometry-6"] = PROB["2020-smt-general-16"] = (() => {
    const A = [2, 3], C = [96 / 13, 207 / 13], B = [15, 3];
    return planeFig({ pts: { A, B, C, O: [0, 0], X: [17, 0], Y: [0, 17] }, quiet: ["O", "X", "Y"], polys: [["A B C", DIM, ACCS]], segs: [["O", "X", FNT, 1.4], ["O", "Y", FNT, 1.4]], lens: [["A", "B", "13", -1, 14], ["B", "C", "15", 1, 13]], names: { A: "A (2, 3)" }, place: { A: [-4, 18] }, cap: "The triangle with the lower of the two possible points B.", ok: eq(dist(B, C), 15) && eq(dist(A, B), 13) }, 420, 300, 14);
  })();

  PROB["2020-smt-geometry-8"] = (() => {
    const [A, B, C] = triABC(9, 8, 7), H = orthocenterOf(A, B, C), R = dist(circumcenterOf(A, B, C), A), P = circumcenterOf(H, B, C), Q = circumcenterOf(H, A, C), S = circumcenterOf(H, A, B);
    return planeFig({ pts: { A, B, C, H }, mark: ["H"], polys: [["A B C", DIM, GLDS]], circles: [[P, R, ACC, 1.6, ACCS], [Q, R, ACC, 1.6, ACCS], [S, R, ACC, 1.6, ACCS]], lens: [["B", "C", "9", -1, 12], ["A", "C", "8", 1, 11], ["A", "B", "7", -1, 11]], place: { A: [0, -12], B: [-13, 12], C: [13, 12], H: [12, 4] },
      cap: "The three circles through H. Their union is shaded.", ok: eq(dist(P, H), R) && eq(dist(Q, H), R) && eq(dist(S, H), R) }, 420, 340, 12);
  })();

  PROB["2020-smt-general-13"] = (() => {
    const r = 2 * Math.sqrt(3) - 3, d = 1 - r, P = [90, 210, 330].map(t => onC([0, 0], d, t)), pts = { P: P[0], Q: P[1], R: P[2] };
    return planeFig({ pts, quiet: ["P", "Q", "R"], circles: [[[0, 0], 1, FNT, 1.8], ...P.map(p => [p, r, DIM, 1.8, ACCS])], segs: [["P", "Q", ACC, 2], ["Q", "R", ACC, 2], ["R", "P", ACC, 2]], more: at => P.map(p => dot(at(p), ACC, 3)), cap: "Three equal circles in a circle of radius 1, with the triangle of their centers.", ok: eq(dist(P[0], P[1]), 2 * r) }, 420, 300, 14);
  })();

  // ---- SMT 2021 and 2022 ------------------------------------------------------------------------
  PROB["2021-smt-geometry-6"] = (() => {
    const A = [0, 0], B = [13, 0], C = [70 / 13, Math.sqrt(196 - (70 / 13) ** 2)], D = [C[0], -C[1]], E = onC(A, 14, 148), u = norm(sub(C, E)), t = 2 * ((B[0] - C[0]) * u[0] + (B[1] - C[1]) * u[1]), F = add(C, mul(u, t)), M = mid(D, E), N = mid(D, F), G = lineInt(A, M, B, N);
    return planeFig({ pts: { A, B, C, D, E, F, M, N, G }, circles: [[A, 14, FNT, 1.6], [B, 15, FNT, 1.6]], polys: [["D E F", DIM]], segs: [["A", "B", ACC, 1.8], ["G", "M", GRN, 1.6], ["G", "B", GRN, 1.6], ["B", "N", GRN, 1.6], ["A", "M", GRN, 1.6]], place: { C: [4, -10], D: [2, 18], G: [12, -4] },
      cap: "One position of E. AB = 13, and the radii are 14 and 15.", ok: eq(dist(F, B), 15) && eq(dist(C, B), 15) }, 420, 360, 12);
  })();

  PROB["2021-smt-geometry-7"] = (() => {
    const O = [0, 0], P = [0, 1, 2, 3, 4].map(i => onC(O, 1, 90 + 72 * i)), Q = P.map((_, i) => onC(O, 1, 126 + 72 * i)), r = Math.cos(Math.PI / 5), S = Array.from({ length: 10 }, (_, i) => onC(O, r / Math.cos(Math.PI / 10), 108 + 36 * i)), pts = {};
    P.forEach((p, i) => { pts["P" + i] = p; pts["Q" + i] = Q[i]; }); S.forEach((p, i) => { pts["S" + i] = p; });
    return planeFig({ pts, quiet: Object.keys(pts), polys: [[P.map((_, i) => "P" + i).join(" "), DIM], [Q.map((_, i) => "Q" + i).join(" "), FNT], [S.map((_, i) => "S" + i).join(" "), ACC, ACCS]], cap: "The same picture for n = 5. The inner polygon has 10 sides.", ok: eq(dist(S[0], S[1]), 2 * r * Math.tan(Math.PI / 10)) }, 420, 290, 14);
  })();

  PROB["2021-smt-geometry-10"] = (() => {
    const [A, B, C] = triABC(Math.sin(Math.PI / 3), Math.sin(5 * Math.PI / 12), Math.sin(Math.PI / 4)), D = foot(A, B, C), E = foot(B, A, C), F = foot(C, A, B);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM], ["A E F", GRN, "none"], ["D E F", ACC, ACCS]], segs: [["A", "D", FNT, 1.4], ["B", "E", FNT, 1.4], ["C", "F", FNT, 1.4]], more: at => [txt(add(at(mid(A, mid(E, F))), [10, 6]), "1", GRN, 14), txt(add(at(mid(C, mid(D, E))), [0, 8]), "2", GRN, 14)],
      cap: "The feet of the altitudes cut off three corners.", ok: eq(dist(A, E), dist(A, B) / 2) }, 420, 300, 24);
  })();

  PROB["2021-smt-general-3"] = (() => {
    const A = [0, 0], B = [15, 0], C = [15, 8], D = [0, 8];
    return planeFig({ pts: { A, B, C, D }, quiet: ["A", "B", "C", "D"], polys: [["A B C D", DIM, ACCS]], segs: [["A", "C", ACC, 1.8]], lens: [["A", "C", "17", 1, 12]], cap: "The area is 120.", ok: eq(dist(A, C), 17) }, 420, 230, 20);
  })();

  PROB["2021-smt-general-10"] = (() => {
    const t = 75 * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), B = [0, 0], C = [1, 0], A = [c * c, c * s], D = [0.42, 0], O = mid(A, D), r = dist(O, A), E = foot(D, A, B), F = foot(D, A, C);
    return planeFig({ pts: { A, B, C, D, E, F, O }, circles: [[O, r, FNT, 1.6]], polys: [["A B C", DIM]], segs: [["A", "D", ACC, 1.6], ["E", "F", GRN, 1.6]], mark: ["O"], place: { B: [-12, 12], C: [12, 12], E: [-13, 6], F: [12, -6], O: [2, 17], D: [4, 17] },
      cap: "O is the midpoint of AD, and it lies on EF.", ok: eq(dist(E, O), r) && eq(dist(F, O), r) && eq(dist(E, F), 2 * r) }, 460, 250, 16);
  })();

  PROB["2021-smt-general-21"] = (() => {
    const [A, B, C] = triABC(24, 18, 8);
    return planeFig({ pts: { A, B, C }, quiet: ["A", "B", "C"], circles: [[A, 1, DIM, 1.8, GLDS], [B, 7, DIM, 1.8, ACCS], [C, 17, DIM, 1.8, ACCS]], polys: [["A B C", ACC]], cap: "The spheres seen from above, with the triangle of the centers.", ok: eq(dist(A, B), 8) && eq(dist(A, C), 18) && eq(dist(B, C), 24) }, 420, 340, 12);
  })();

  PROB["2022-smt-geometry-4"] = (() => {
    const R = Math.PI / 180, a = 67.5 * R, c = 63.62014468 * R, b = Math.PI - a - c, s = Math.sqrt(225 * Math.SQRT2 / 8), B = [0, 0], C = [15, 0], k = 15 * Math.sin(c) / Math.sin(a), u = [Math.cos(b), Math.sin(b)], A = mul(u, k), Z = [s * Math.sin(c) / Math.sin(b), 0], W = mul(u, s * Math.sin(a) / Math.sin(b)), v = sub(W, Z), n = [v[1], -v[0]], X = add(W, n), Y = add(Z, n);
    return planeFig({ pts: { A, B, C, W, X, Y, Z }, polys: [["A B C", DIM], ["W X Y Z", ACC, ACCS]], more: at => [txt(add(at([11.2, 0]), [0, 17]), "BC = 15", DIM, 13)], arcs: [["A", "B", "C", 24, "67.5°"]], place: { Z: [0, 18], Y: [-9, -6], W: [-13, -4], X: [12, -4] }, cap: "One such triangle with the square.", ok: eq(dist(W, Z), s) && Math.abs((X[0] - A[0]) * (C[1] - A[1]) - (X[1] - A[1]) * (C[0] - A[0])) < 1e-5 }, 420, 340, 24);
  })();

  PROB["2022-smt-geometry-6"] = (() => {
    const [A, B, C] = triABC(5.3, 9, 10), I = incenterOf(A, B, C), M = foot(I, A, B), N = foot(I, B, C), P = foot(I, A, C);
    return planeFig({ pts: { A, B, C, M, N, P }, circles: [[I, dist(I, M), GLD, 1.8, GLDS]], polys: [["A B C", DIM]], segs: [["B", "P", ACC, 1.8], ["C", "M", GRN, 1.8]], cap: "BP and CM go to the points where the incircle touches the sides.", ok: eq(dist(B, M), dist(B, N)) && eq(dist(C, P), dist(C, N)) }, 420, 360, 24);
  })();

  PROB["2022-smt-geometry-7"] = (() => {
    const C = [0, 0], B = [15, 0], A = [-4.2, 5.6], D = foot(A, B, C), E = foot(B, A, C), F = foot(C, A, B);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM, ACCS], ["D E F", ACC]], segs: [["A", "D", FNT, 1.5], ["B", "E", FNT, 1.5], ["C", "F", FNT, 1.5], ["B", "D", DIM, 1.4], ["A", "E", DIM, 1.4]], lens: [["A", "B", "20", 1, 12], ["B", "C", "15", -1, 26], ["A", "C", "7", 1, 14]], place: { C: [3, 18], F: [4, -10], E: [2, 18], D: [-13, 6] }, cap: "The feet of the altitudes. The orthocenter H is not shown.", ok: eq(dist(A, B), 20) && eq(dist(A, C), 7) }, 440, 300, 24);
  })();

  PROB["2022-smt-geometry-8"] = (() => {
    const P = [0, 0], X = [27, 0], F = [12, 0], Y = [12, Math.sqrt(481)], A = [54, 0], B = [24, 2 * Math.sqrt(481)], o = circumcenterOf(P, X, Y), O = circumcenterOf(P, A, B), a = mid(X, Y), b = mid(A, B), r = dist(X, Y) / 2, R = dist(A, B) / 2, d = dist(a, b), w = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, f = Math.acos((r - R) / d) * 180 / Math.PI, M = onC(a, r, w - f), T = onC(b, R, w - f);
    return planeFig({ pts: { P, X, F, Y, A, B, T, M }, circles: [[o, dist(o, P), DIM, 1.8], [O, dist(O, P), DIM, 1.8], [a, r, GRN, 1.5], [b, R, GRN, 1.5]], polys: [["P A B", ACC]], segs: [["X", "Y", ACC, 1.5], ["F", "Y", FNT, 1.5], ["T", "P", GLD, 1.8]], place: { P: [-13, 5], X: [14, -5], F: [0, 18], A: [13, 8], M: [4, 18], T: [4, 18], Y: [-12, -4] },
      cap: "Γ and Ω touch at P. The green circles have the diameters XY and AB, and TM touches both.", ok: eq(dist(T, M), 18) && eq(dist(P, B), 50) }, 460, 400, 12);
  })();

  PROB["2022-smt-geometry-9"] = (() => {
    const g = (1 + Math.sqrt(5)) / 2, t = Math.PI / 5, B = [0, 0], C = [g, 0], u = [Math.cos(t), Math.sin(t)], A = mul(u, g), K = mul(u, g + g * g), L = [1, 0], X = [2.15, 0];
    return planeFig({ pts: { A, B, C, K, L, X }, quiet: ["X"], polys: [["A B C", DIM, ACCS]], segs: [["B", "K", DIM, 1.8], ["C", "K", GRN, 1.8], ["A", "L", ACC, 1.8], ["B", "X", DIM, 1.4]], lens: [["B", "L", "1", 1, 15]], arcs: [["B", "L", "A", 30, "36°"]], cap: "AL halves the angle at A, and CK halves the outer angle at C.", ok: eq(dist(A, K), g * g) && eq(dist(A, C), 1) }, 420, 330, 22);
  })();

  PROB["2022-smt-general-5"] = (() => {
    const x = 4 + 4 * Math.sqrt(5), h = Math.sqrt(64 - ((x - 8) / 2) ** 2), D = [0, 0], C = [x, 0], A = [(x - 8) / 2, h], B = [(x + 8) / 2, h], E = [-8, 0];
    return planeFig({ pts: { A, B, C, D, E }, polys: [["A B C D", DIM, ACCS]], segs: [["E", "C", DIM, 1.8], ["A", "E", ACC, 1.8]], lens: [["A", "B", "8", 1, 11], ["B", "C", "8", 1, 13], ["A", "D", "8", 1, 13], ["E", "D", "8", -1, 14]], cap: "CD and AE have the same length.", ok: eq(dist(A, E), x) && eq(dist(A, D), 8) }, 420, 220, 24);
  })();

  PROB["2022-smt-general-22"] = (() => {
    const a = 4, h = Math.sqrt(2 / 3), H = 1.0, rot = 0.35, P3 = (r, d, z) => [r * Math.cos(d * Math.PI / 180 + rot), r * Math.sin(d * Math.PI / 180 + rot), z], R = a / Math.sqrt(3), q = a / (2 * Math.sqrt(3));
    const A = P3(R, 90, 0), B = P3(R, 210, 0), C = P3(R, 330, 0), A1 = P3(R, 90, h * H), B1 = P3(R, 210, h * H), C1 = P3(R, 330, h * H), M = P3(q, 150, 0), N = P3(q, 270, 0), P = P3(q, 30, 0), Q = [0, 0, h * H];
    const { Pj } = projector([210, 150], 74, [0.96, 0.0], [0.0, -0.5]), l = (p, r, c, w, d) => seg(Pj(p), Pj(r), c, w, d), lab = (p, s, o, c = DIM) => txt(add(Pj(p), o), s, c, 13);
    return wrap(420, 270, [l(A, B, DIM, 1.7), l(B, C, DIM, 1.7), l(C, A, DIM, 1.7), l(A1, B1, FNT, 1.5), l(B1, C1, FNT, 1.5), l(C1, A1, FNT, 1.5), l(A, A1, FNT, 1.5), l(B, B1, FNT, 1.5), l(C, C1, FNT, 1.5), l(Q, M, ACC, 2), l(Q, N, ACC, 2), l(Q, P, ACC, 2), l(M, P, GRN, 2), ...[M, N, P, Q].map(p => dot(Pj(p), GLD, 3.4)),
      lab(A, "A", [-14, 6]), lab(B, "B", [-13, 10]), lab(C, "C", [13, 12]), lab(M, "M", [-12, -6], GLD), lab(N, "N", [2, 18], GLD), lab(P, "P", [13, 4], GLD), lab(Q, "Q", [0, -9], GLD), cap(420, 270, "The points where the sphere touches. The sphere is not drawn." + MM(eq(Math.hypot(...v3.sub(Q, M)), Math.SQRT2)))]);
  })();

  // ---- SMT 2023 to 2025 -------------------------------------------------------------------------
  PROB["2023-smt-geometry-2"] = (() => {
    const B = [0, 0], C = [16, 0], A = [36, 15], X = [40, 0];
    return planeFig({ pts: { A, B, C, X }, quiet: ["X"], polys: [["A B C", DIM, ACCS]], segs: [["B", "X", FNT, 1.4]], lens: [["A", "B", "39", 1, 13], ["B", "C", "16", 1, 15], ["A", "C", "25", -1, 17]], place: { C: [3, 18] }, cap: "The triangle turns about the line BC.", ok: eq(dist(A, B), 39) && eq(dist(A, C), 25) }, 420, 230, 24);
  })();

  PROB["2023-smt-geometry-3"] = (() => {
    const A = [2, 2 * Math.sqrt(3)], B = [0, 0], C = [4, 0], O = [2, 2 / Math.sqrt(3)], r = O[1], cs = [];
    for (const V of [A, B, C]) for (let i = 1; i < 5; i++) cs.push([lerp(V, O, 3 ** -i), r * 3 ** -i, ACC, 1.6, ACCS]);
    return planeFig({ pts: { A, B, C }, polys: [["A B C", DIM]], circles: [[O, r, GLD, 1.8, GLDS], ...cs], cap: "The first circle and the first four iterations. The side is 4.", ok: eq(dist(cs[0][0], O), r + r / 3) }, 420, 320, 20);
  })();

  PROB["2023-smt-geometry-8"] = (() => {
    const x = (3 + 3 * Math.sqrt(129)) / 16, c = 2 + x / 3, t = Math.acos(c / 2 / x), A = [0, 0], B = [6, 0], P = [1, 0], C = [c * Math.cos(t), c * Math.sin(t)], R = [x * Math.cos(2 * t), x * Math.sin(2 * t)], Q = [2 * Math.cos(t), 2 * Math.sin(t)], O = circumcenterOf(A, R, C);
    return planeFig({ pts: { A, B, C, P, Q, R }, circles: [[O, dist(O, A), FNT, 1.6]], polys: [["A B C", DIM, ACCS]], segs: [["B", "R", ACC, 1.8], ["A", "R", ACC, 1.8]], lens: [["P", "B", "5", 1, 16]], more: at => [txt(add(at([0.55, 0]), [0, -7]), "1", DIM, 13)], place: { Q: [-3, 18], P: [4, 18], A: [-13, 8] }, cap: "CA halves the angle BAR, and RA = RC.", ok: eq(dist(R, C), x) && eq(dist(O, P), dist(O, A)) }, 440, 270, 18);
  })();

  PROB["2023-smt-geometry-9"] = (() => {
    const g = (1 + Math.sqrt(5)) / 2, B = [0, 0], C = [1, 0], A = [0.5, Math.sqrt(g * g - 0.25)], s = (1 + 2 * g) / 2, u = norm(A), P = mul(u, s / 2), Q = [s / 2, 0], r = s * Math.tan(Math.PI / 5), I = [s, r], S = mid(P, Q), d = dist(S, I), L = Math.sqrt(d * d - r * r), w = Math.atan2(S[1] - I[1], S[0] - I[0]) * 180 / Math.PI, T = onC(I, r, w + Math.acos(r / d) * 180 / Math.PI);
    return planeFig({ pts: { A, B, C, P, Q, S, T, I, X: [s + 0.4, 0], Y: mul(u, s + 0.35) }, quiet: ["X", "Y"], circles: [[B, s / 2, GLD, 1.6], [I, r, GRN, 1.6]], polys: [["A B C", DIM, ACCS]], segs: [["B", "X", FNT, 1.4], ["B", "Y", FNT, 1.4], ["B", "I", FNT, 1.5], ["P", "Q", ACC, 1.8], ["S", "T", ACC, 2]], place: { C: [-10, 18], Q: [10, 18], B: [-13, 12], S: [-10, 2], I: [17, 4], T: [6, 17] }, cap: "The circle ω around B, and the excircle with its center I.", ok: eq(L, (7 + 3 * Math.sqrt(5)) / 16) && eq(dist(S, T), L) }, 440, 380, 12);
  })();

  PROB["2023-smt-geometry-10"] = (() => {
    const [A, B, C] = triABC(14, 15, 13), O = circumcenterOf(A, B, C), R = dist(O, A), I = incenterOf(A, B, C), [D, E, F] = [A, B, C].map(V => secondHit(O, V, I));
    return planeFig({ pts: { A, B, C, D, E, F }, circles: [[O, R, FNT, 1.6]], polys: [["A F B D C E", ACC, ACCS], ["A B C", DIM]], segs: [["A", "D", FNT, 1.4], ["B", "E", FNT, 1.4], ["C", "F", FNT, 1.4]], cap: "The angle bisectors meet the circle again at D, E and F.", ok: eq(dist(D, B), dist(D, C)) && eq(dist(D, I), dist(D, B)) }, 420, 340, 22);
  })();

  PROB["2023-smt-general-8"] = (() => {
    const pts = { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1] }, segs = [["A", "C", ACC, 1.5], ["B", "D", GRN, 1.5]];
    [1, 2, 3].forEach(k => { pts["R" + k] = [1, k / 4]; pts["L" + k] = [0, k / 4]; pts["T" + k] = [k / 4, 1]; });
    [1, 2, 3].forEach(k => segs.push(["A", "R" + k, ACC, 1.5], ["A", "T" + k, ACC, 1.5], ["B", "L" + k, GRN, 1.5], ["B", "T" + k, GRN, 1.5]));
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D", DIM]], segs, cap: "The two sets of seven lines.", ok: true }, 420, 330, 14);
  })();

  PROB["2023-smt-general-12"] = (() => {
    const R = Math.sqrt(2 + Math.sqrt(3)), pts = {}, segs = [], a = [], b = [];
    for (let i = 0; i < 12; i++) { pts["A" + i] = onC([0, 0], R, 105 - 30 * i); pts["B" + i] = onC([0, 0], 1 + Math.sqrt(3), 90 - 30 * i); a.push("A" + i); b.push("B" + i); }
    for (let i = 0; i < 12; i++) segs.push(["A" + i, "B" + i, DIM, 1.5], ["B" + i, "A" + (i + 1) % 12, DIM, 1.5]);
    return planeFig({ pts, quiet: Object.keys(pts), polys: [[b.join(" "), GRN], [a.join(" "), ACC, ACCS]], segs, more: at => [txt(add(at(pts.A0), [4, 17]), "A₁", DIM, 13), txt(add(at(pts.A1), [-4, 17]), "A₂", DIM, 13), txt(add(at(pts.B0), [0, -9]), "B₁", DIM, 13)], cap: "The equilateral triangles stand on the sides of the inner dodecagon.", ok: eq(dist(pts.A0, pts.B0), 1) && eq(dist(pts.A0, pts.A1), 1) }, 420, 340, 24);
  })();

  PROB["2023-smt-general-15"] = (() => {
    const k = 1.7, A = [0, 0], B = [2, 0], C = [2 + 2 * k, 0], X = [0.8, 1.5], Y = add(B, mul(X, k));
    return planeFig({ pts: { A, B, C, X, Y }, polys: [["A X Y C", DIM], ["A X B", ACC, ACCS], ["B Y C", GRN, "none"]], cap: "Two similar triangles on one line, not to scale.", ok: eq(dist(Y, C), k * dist(X, B)) }, 420, 260, 24);
  })();

  PROB["2024-smt-geometry-1"] = (() => {
    const s = 47, A = [0, s], B = [0, 0], C = [s, 0], D = [s, s], P = [12, 35], X = [24, 0];
    return planeFig({ pts: { A, B, C, D, P, X }, polys: [["A B C D", DIM]], segs: [["A", "C", FNT, 1.6], ["P", "B", ACC, 1.8], ["P", "X", ACC, 1.8]], lens: [["P", "B", "37", -1, 14], ["P", "X", "37", 1, 14], ["B", "X", "24", 1, 15]], place: { P: [10, -6] }, cap: "P lies on the diagonal AC.", ok: eq(dist(P, B), 37) && eq(dist(P, X), 37) }, 420, 310, 22);
  })();

  PROB["2024-smt-geometry-2"] = PROB["2024-smt-general-11"] = (() => {
    const h = 3 * Math.sqrt(3), A = [0, h], B = [-3, 0], C = [3, 0], O = [0, h / 3], r = 6 - 2 * Math.sqrt(3);
    return planeFig({ pts: { A, B, C }, circles: [[A, 6, FNT, 1.6], [B, 6, FNT, 1.6], [C, 6, FNT, 1.6], [O, r, GLD, 2, GLDS]], polys: [["A B C", ACC]], cap: "The side and the radius of the large circles are 6.", ok: eq(dist(O, A) + r, 6) }, 420, 370, 12);
  })();

  PROB["2024-smt-geometry-8"] = (() => {
    const A = [-7, 0], B = [7, 0], C = [0, 49], O = [0, 24], D = lineInt(B, O, A, C);
    return planeFig({ pts: { A, B, C, D, O }, circles: [[O, 25, FNT, 1.6]], polys: [["A B C", DIM, ACCS]], segs: [["B", "D", ACC, 1.8], ["O", "C", ACC, 1.8]], more: at => [txt(add(at([0, 0]), [0, -7]), "14", DIM, 13)], cap: "AC = 35√2.", ok: eq(dist(O, A), 25) && eq(dist(A, C), 35 * Math.SQRT2) }, 420, 370, 20);
  })();

  PROB["2024-smt-geometry-10"] = (() => {
    const q = Math.sqrt(3), E = [0, 0], B = [11, 0], C = [-5, 0], N = [16, 0], P = [8, 8 * q], D = [16, 11 / q], M = mid(N, P), A = lineInt(C, P, B, M), O = circumcenterOf(A, B, C), R = dist(O, A), m = mid(A, B), T = add(O, mul(sub(m, O), R * R / dist(m, O) ** 2));
    return planeFig({ pts: { A, B, C, D, E, M, N, P, T }, circles: [[O, R, FNT, 1.6]], polys: [["A B C", DIM, ACCS]], segs: [["C", "T", GLD, 1.6], ["A", "T", FNT, 1.6], ["B", "T", FNT, 1.6], ["D", "N", GRN, 1.6], ["D", "P", GRN, 1.6], ["D", "M", GRN, 1.6], ["N", "P", ACC, 1.8], ["E", "M", ACC, 1.6], ["E", "P", FNT, 1.6], ["C", "N", DIM, 1.6]], lens: [["C", "E", "5", 1, 24], ["E", "B", "11", 1, 15]],
      place: { P: [-12, -4], M: [10, -8], D: [12, 4], N: [6, 17], B: [0, 18], E: [0, 18], C: [-10, 14] }, cap: "TA and TB are tangents. ∠CEP = 120°.", ok: eq(dist(O, D), R) && eq(dist(E, P), 16) }, 440, 380, 16);
  })();

  PROB["2024-smt-general-5"] = (() => {
    const r = Math.SQRT2 - 1, P = [0, 0], Q = [2, 0], S = [1, 1];
    return planeFig({ pts: { P, Q, S, X: [-0.25, 0], Y: [2.3, 0], Z: [0, 1.15], W: [0, -0.15] }, quiet: ["X", "Y", "Z", "W"], names: { P: "(0, 0)", Q: "(2, 0)", S: "(1, 1)" }, polys: [["P Q S", ACC, ACCS]], circles: [[[1, r], r, GLD, 1.8, GLDS]], segs: [["X", "Y", FNT, 1.4], ["Z", "W", FNT, 1.4]], place: { P: [24, 17], Q: [0, 17], S: [0, -10] }, cap: "The region A with a circle inside.", ok: eq((1 - r) / Math.SQRT2, r) }, 420, 260, 16);
  })();

  PROB["2025-smt-geometry-1"] = (() => {
    const h = 3 * Math.sqrt(3), A = [3, h], B = [0, 0], C = [6, 0], D = lerp(A, B, 0.32), E = lerp(B, C, 0.32), F = lerp(C, A, 0.32);
    return planeFig({ pts: { A, B, C, D, E, F }, polys: [["A B C", DIM], ["D E F", ACC, ACCS], ["F A D", GLD, GLDS]], cap: "An equilateral triangle DEF in ABC. Here the two areas aren't equal yet.", ok: eq(dist(D, E), dist(E, F)) }, 420, 310, 24);
  })();

  PROB["2025-smt-geometry-3"] = PROB["2025-smt-general-16"] = (() => {
    const t = 20 * Math.PI / 180, r = Math.sin(t) / (1 + Math.sin(t)), K = mul([Math.cos(t), Math.sin(t)], 1 - r), O = [0, 0], C = [1, 0], X = onC(O, 1, 40), B = [K[0], 0], A = onC(O, 1, 20);
    return planeFig({ pts: { A, B, C, O, X }, quiet: ["X"], names: { O: "O" }, circles: [[O, 1, FNT, 1.6], [K, r, GLD, 1.8, GLDS]], segs: [["O", "C", DIM, 1.8], ["O", "X", DIM, 1.8], ["A", "B", ACC, 2]], arcs: [["O", "C", "X", 26, "40°"]], place: { O: [-12, 6], B: [0, 18], C: [12, 12], A: [12, 0] }, cap: "The small circle touches both radii and the large circle.", ok: eq(dist(K, B), r) && eq(dist(K, A), r) }, 420, 340, 14);
  })();

  PROB["2025-smt-geometry-9"] = PROB["2025-smt-general-25"] = (() => {
    const p = 7.5, A = [0, 10], B = [10, 10], C = [10, 0], D = [0, 0], E = [5, 5], P = [-p, 0], Q = foot(D, A, P), K = lineInt(B, P, A, D);
    return planeFig({ pts: { A, B, C, D, E, P, Q, K }, quiet: ["K"], polys: [["A B C D", DIM, ACCS]], segs: [["P", "C", DIM, 1.6], ["A", "P", DIM, 1.6], ["B", "P", ACC, 1.8], ["E", "Q", GRN, 1.8], ["A", "Q", DIM, 1.6]], place: { E: [6, 17] }, more: at => [dot(at(K), GLD, 4)], cap: "EQ, BP and AD meet in one point.", ok: eq(dist(E, Q), 7 * Math.SQRT2) }, 440, 280, 22);
  })();

  PROB["2025-smt-geometry-10"] = (() => {
    const a = 45, b = a / Math.SQRT2, k = a * Math.sqrt(1.5), x0 = k - b, A = [-x0, b], C = [-x0, -b], F = [x0, b], D = [x0, -b], B = [-k, 0], E = [k, 0], U = [-a * a / k, b * b / k], V = [U[0], -U[1]], Y = [-U[0], U[1]], X = [-U[0], -U[1]], W = [0, -b], Z = [0, b], G = [-b, 0], H = [b, 0], n = sub(Y, G), t = -2 * b / -n[0], Q = [Z[0] + t * n[1], -b], pts = { A, B, C, D, E, F, U, V, W, X, Y, Z, G, H, Q };
    Array.from({ length: 73 }, (_, i) => { pts["e" + i] = [a * Math.cos(i * Math.PI / 36), b * Math.sin(i * Math.PI / 36)]; });
    const es = Array.from({ length: 72 }, (_, i) => ["e" + i, "e" + (i + 1), GLD, 1.8]);
    return planeFig({ pts, quiet: Object.keys(pts).filter(q => q[0] === "e"), names: { G: "F₁", H: "F₂" }, polys: [["A B C D E F", DIM]], segs: [["A", "C", FNT, 1.4], ["D", "F", FNT, 1.4], ...es, ["G", "Y", ACC, 1.8], ["Z", "Q", ACC, 1.8]], place: { G: [-2, 17], H: [0, 17], W: [-4, 18], Q: [6, 18], Z: [0, -9], A: [-8, -8], F: [8, -8], C: [-8, 16], D: [10, 16], U: [-10, -6], V: [-10, 14], X: [10, 14], Y: [10, -6] }, cap: "The hexagon with sides of 45 and the inscribed ellipse.", ok: eq(dist(A, B), 45) && eq(dist(G, W), 45) && eq((Y[0] - G[0]) * (Q[0] - Z[0]) + (Y[1] - G[1]) * (Q[1] - Z[1]), 0) }, 460, 330, 22);
  })();

  // ---- Pascal 1998 to 2003 ----------------------------------------------------------------------
  PROB["1998-pascal-contest-25"] = PROB["1998-cayley-contest-25"] = (() => {
    const h = Math.sqrt(3) / 2, cs = [], pts = { O: [0, 0], X: [6, 0], Y: [6, 4.6], Z: [0, 4.6] };
    for (let r = 0; r < 5; r++) for (let k = 0; k < (r % 2 ? 5 : 6); k++) cs.push([[0.5 + (r % 2) / 2 + k, 0.5 + r * h], 0.5, DIM, 1.5, r === 0 && k < 2 || r === 1 && k === 0 ? ACCS : "none"]);
    Object.assign(pts, { P: cs[0][0], Q: cs[1][0], R: cs[6][0] });
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["Z", "O", FNT, 1.8], ["O", "X", FNT, 1.8]], circles: cs, polys: [["P Q R", ACC]], cap: "The lower left corner of the new packing.", ok: eq(dist(pts.P, pts.R), 1) && eq(dist(pts.Q, pts.R), 1) }, 420, 320, 12);
  })();

  // ---- Cayley 1998 to 2003 ----------------------------------------------------------------------
  PROB["2000-cayley-contest-22"] = PROB["2000-fermat-contest-19"] = (() => {
    const pts = { A: [0, 0], B: [150, 0], C: [150, 18], D: [0, 18], X: [0, 6], P: [12, 18], Q: [30, 0], R: [48, 18], S: [60, 6], M: [150, 9] };
    return planeFig({ pts, quiet: ["A", "B", "C", "D", "P", "Q", "R", "S"], polys: [["A B C D", FNT, "none", 1.8]], segs: [["X", "P", ACC, 2], ["P", "Q", ACC, 2], ["Q", "R", ACC, 2], ["R", "S", ACC, 2, "5 5"]], mark: ["X", "M"], place: { X: [-12, 4], M: [12, 4] }, lens: [["C", "B", "18", 1, 14], ["A", "B", "150", 1, 16]], cap: "The start of a possible path. The ant is to arrive at the midpoint M of the right side.", ok: eq(pts.P[0], 18 - pts.X[1]) && eq(pts.M[1], 9) }, 520, 130, 34);
  })();

  // ---- Cayley 2004 to 2008 ----------------------------------------------------------------------
  PROB["2008-cayley-contest-24"] = (() => {
    const pts = { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1], T: [0.5, 1], G: [-0.6, 0], H: [5.4, 0], P: [1.35, 0.5], Q: [2.1, 0.5], U: [1.96, 0.58], V: [1.96, 0.42] };
    return planeFig({ pts, quiet: ["A", "B", "C", "D", "T", "G", "H", "P", "Q", "U", "V"], polys: [["A B C D", ACC, ACCS, 2]], segs: [["G", "H", FNT, 1.8], ["P", "Q", GLD, 2], ["Q", "U", GLD, 2], ["Q", "V", GLD, 2]], circles: [[[0.5, 1], 0.05, GLD, 2, GLD]], lens: [["D", "A", "1", -1, 12]], cap: "The cube from the side, with the dot on top. It rolls to the right along the table.", ok: eq(dist(pts.T, pts.C), 0.5) }, 460, 170, 26);
  })();

  // ---- Cayley 2009 to 2014 ----------------------------------------------------------------------
  PROB["2014-cayley-contest-25"] = (() => {
    const pts = { O: [0, 0], Q: [4, 4], P: [0, 10], G: [-6.8, 0], H: [5.6, 0], U: [0, -1.6], V: [0, 11.4] }, c = [-1, 5], r = Math.sqrt(26);
    return planeFig({ pts, quiet: ["G", "H", "U", "V"], segs: [["G", "H", FNT, 1.6], ["U", "V", FNT, 1.6]], circles: [[c, r, ACC, 2, "none"]], mark: ["O", "P", "Q"], place: { O: [10, 14], P: [12, -8], Q: [16, -4] }, cap: "One possible position of P on the y-axis, with Q = (4, 4).", ok: eq(dist(c, pts.O), r) && eq(dist(c, pts.P), r) && eq(dist(c, pts.Q), r) }, 340, 330, 20);
  })();

  // ---- Cayley 2015 to 2019 ----------------------------------------------------------------------
  PROB["2017-cayley-contest-19"] = (() => {
    const pts = { A: [1, 1], U: [0, 0.75], V: [6.2, 2.3], S: [0, -0.25], T: [5.9, 7.125], G: [-0.6, 0], H: [7, 0], J: [0, -0.8], K: [0, 7.4], L: [5, -0.8], M: [5, 7.4] };
    return planeFig({ pts, quiet: ["U", "V", "S", "T", "G", "H", "J", "K", "L", "M"], names: { A: "(1, 1)" }, segs: [["G", "H", FNT, 1.6], ["J", "K", FNT, 1.6], ["L", "M", GLD, 2], ["U", "V", ACC, 2], ["S", "T", ACC, 2]], mark: ["A"], place: { A: [6, 20] }, cap: "The lines with slopes 1/4 and 5/4 through (1, 1), and the line x = 5.", ok: eq((pts.V[1] - 1) / 5.2, 0.25) && eq((pts.T[1] - 1) / 4.9, 1.25) }, 330, 340, 22);
  })();
  PROB["2018-cayley-contest-18"] = (() => {
    const pts = { A: [-0.8, -2.8], B: [5.4, 3.4], C: [-0.8, 2.2], D: [5.4, 8.4], J: [0, -3.4], K: [0, 8.6], L: [4, -3.4], M: [4, 8.6], G: [-1.4, 0], H: [6, 0] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["G", "H", FNT, 1.6], ["J", "K", GLD, 2], ["L", "M", GLD, 2], ["A", "B", ACC, 2], ["C", "D", ACC, 2]], cap: "The lines x = 0, x = 4, y = x - 2 and y = x + 3.", ok: eq(pts.A[1], pts.A[0] - 2) && eq(pts.D[1], pts.D[0] + 3) }, 300, 380, 20);
  })();
  PROB["2018-cayley-contest-23"] = (() => {
    const s = 2 + 2 * Math.sqrt(3), pts = { A: [0, 0], B: [s, 0], C: [s / 2, s * Math.sqrt(3) / 2] }, a = [Math.sqrt(3), 1], b = [s - Math.sqrt(3), 1], c = [s / 2, 1 + Math.sqrt(3)];
    return planeFig({ pts, quiet: ["A", "B", "C"], polys: [["A B C", ACC, "none", 2]], circles: [[a, 1, GLD, 2, "none"], [b, 1, GLD, 2, "none"], [c, 1, GLD, 2, "none"]], cap: "The container from above, with the three lower spheres.", ok: eq(dist(a, b), 2) && eq(dist(a, c), 2) }, 340, 320, 20);
  })();
  PROB["2016-cayley-contest-23"] = (() => {
    const pts = {}; "PQRSTUVW".split("").forEach((n, i) => { const t = (112.5 - 45 * i) * Math.PI / 180; pts[n] = [3 * Math.cos(t), 3 * Math.sin(t)]; });
    return planeFig({ pts, polys: [["P Q R S T U V W", ACC, "none", 2]], cap: "The regular octagon PQRSTUVW.", ok: eq(dist(pts.P, pts.Q), dist(pts.W, pts.P)) }, 320, 320, 30);
  })();

  // ---- Cayley 2020 to 2022 ----------------------------------------------------------------------
  PROB["2021-cayley-contest-25"] = (() => {
    const pts = { O: [0, 0], A: [10, 0], B: [10, 10], C: [0, 10], J: [2, 7], K: [5, 3] };
    return planeFig({ pts, quiet: ["O", "A", "B", "C"], names: { J: "J(2, 7)", K: "K(5, 3)" }, polys: [["O A B C", FNT, "none", 1.8]], segs: [["J", "K", ACC, 2.2]], mark: ["J", "K"], place: { J: [6, -8], K: [34, 6] }, cap: "J and K in the square with 0 to 10 on both axes, where L can lie.", ok: eq(dist(pts.J, pts.K), 5) }, 320, 320, 20);
  })();
  PROB["2022-cayley-contest-19"] = (() => {
    const pts = { G: [-1, 0], H: [8, 0], J: [0, -6.8], K: [0, 8.6], A: [-0.4, -6.8], B: [7.4, 8.8], L: [6.4, -1.4], M: [6.4, 8.6] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["G", "H", FNT, 1.6], ["J", "K", FNT, 1.6], ["A", "B", ACC, 2.2], ["L", "M", GLD, 2]], cap: "The line y = 2x - 6, the axes and a line x = d (not to scale).", ok: eq(pts.A[1], 2 * pts.A[0] - 6) && eq(pts.B[1], 2 * pts.B[0] - 6) }, 320, 380, 20);
  })();

  // ---- Cayley 2023 to 2026 ----------------------------------------------------------------------
  PROB["2026-cayley-contest-16"] = (() => {
    const s = 4 * Math.sqrt(2), pts = { D: [0, 0], L: [-s, s], M: [s, s], T: [s, s + 12] };
    return planeFig({ pts, quiet: ["M"], names: { D: "dock", L: "Luna", T: "Tuna" }, segs: [["D", "L", ACC, 2], ["D", "M", GLD, 2], ["M", "T", GLD, 2]], mark: ["D", "L", "T"], place: { D: [0, 20], L: [-6, -12], T: [0, -12] }, lens: [["D", "L", "8 km", 1, 16], ["D", "M", "8 km", -1, 16], ["M", "T", "90 min", -1, 22]], cap: "The ways of the two boats, with north up.", ok: eq(dist(pts.D, pts.L), 8) && eq(dist(pts.D, pts.M), 8) }, 320, 360, 40);
  })();

  // ---- Fermat 1998 to 2003 ----------------------------------------------------------------------
  PROB["2003-fermat-contest-22"] = (() => {
    const pts = { A: [-2.22, -2.37], B: [1.9, -2.49], C: [3.39, 0.83], D: [0.2, 3], E: [-3.27, 1.02] };
    return planeFig({ pts, polys: [["A B C D E", ACC, "none", 2]], segs: [["A", "C", DIM, 1.4], ["B", "D", DIM, 1.4], ["C", "E", DIM, 1.4], ["D", "A", DIM, 1.4], ["E", "B", DIM, 1.4]], cap: "Pentagon ABCDE with its five diagonals.", ok: ["ABC", "BCD", "CDE", "DEA", "EAB"].map((t) => { const [p, q, r] = [...t].map((n) => pts[n]); return Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])); }).every((v, i, all) => Math.abs(v - all[0]) < 0.1) }, 340, 300, 30);
  })();

  // ---- Fermat 2004 to 2008 ----------------------------------------------------------------------
  PROB["2005-fermat-contest-13"] = (() => {
    const pts = {}; "ABCDEF".split("").forEach((n, i) => { const t = Math.PI * i / 3; pts[n] = [3 * Math.cos(t), 3 * Math.sin(t)]; });
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D E F", ACC, "none", 2]], circles: [[[0.5, -0.4], 1.1, GLD, 2, "none"]], cap: "A regular hexagon with a circle inside it.", ok: eq(dist(pts.A, pts.B), 3) }, 320, 290, 20);
  })();
  PROB["2006-fermat-contest-15"] = (() => {
    const pts = { A: [5, 3], B: [1, -1], G: [-1.4, 0], H: [6.6, 0], J: [0, -2.2], K: [0, 4.6] };
    return planeFig({ pts, quiet: ["G", "H", "J", "K"], names: { A: "(5, 3)", B: "(1, -1)" }, segs: [["G", "H", FNT, 1.6], ["J", "K", FNT, 1.6]], mark: ["A", "B"], place: { A: [0, -12], B: [22, 16] }, cap: "The two points on the graph paper.", ok: eq(dist(pts.A, pts.B), 4 * Math.SQRT2) }, 340, 300, 20);
  })();

  // ---- Fermat 2009 to 2013 ----------------------------------------------------------------------
  PROB["2013-fermat-contest-10"] = (() => {
    const pts = { P: [0, 4], Q: [4, 4], R: [4, 0], S: [0, 0], M: [2, 4], N: [2, 0] };
    return planeFig({ pts, polys: [["P Q R S", ACC, "none", 2]], segs: [["M", "N", ACC, 2]], cap: "Square PQRS with the midpoints M and N.", ok: eq(dist(pts.P, pts.M), dist(pts.M, pts.Q)) && eq(dist(pts.S, pts.N), dist(pts.N, pts.R)) }, 300, 290, 34);
  })();

  // ---- Fermat 2014 to 2018 ----------------------------------------------------------------------
  PROB["2015-fermat-contest-5"] = (() => {
    const pts = { P: [3, -2], Q: [3, 1], R: [7, 1], G: [-1, 0], H: [8.6, 0], J: [0, -3], K: [0, 2.6] };
    return planeFig({ pts, quiet: ["G", "H", "J", "K"], names: { P: "P(3, -2)", Q: "Q(3, 1)", R: "R(7, 1)" }, segs: [["G", "H", FNT, 1.6], ["J", "K", FNT, 1.6], ["P", "Q", ACC, 2], ["Q", "R", ACC, 2]], mark: ["P", "Q", "R"], place: { P: [0, 18], Q: [0, -12], R: [0, -12] }, cap: "Three corners of the rectangle.", ok: eq(dist(pts.P, pts.Q), 3) && eq(dist(pts.Q, pts.R), 4) }, 360, 260, 22);
  })();

  // ---- Fermat 2023 to 2026 ----------------------------------------------------------------------
  PROB["2025-fermat-contest-19"] = (() => {
    const pts = { G: [-4, 0], H: [1.6, 0], J: [0, -1], K: [0, 8], L: [-4, 2], M: [1.6, 2], A: [-3.5, -0.7], B: [0.35, 7.77] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["G", "H", FNT, 1.8], ["J", "K", FNT, 1.8], ["L", "M", GLD, 2], ["A", "B", ACC, 2]], cap: "The axes, the line y = 2 and a line y = mx + 7 (not to scale).", ok: eq((pts.B[1] - pts.A[1]) / (pts.B[0] - pts.A[0]), 2.2) }, 320, 360, 20);
  })();
  PROB["2023-fermat-contest-25"] = (() => {
    const o = ([x, y, z]) => [x + 0.45 * y, z + 0.4 * y];
    const at = { A: [0, 0, 0], B: [4, 0, 0], C: [4, 0, 4], D: [0, 0, 4], E: [4, 4, 0], F: [4, 4, 4], G: [0, 4, 4], M: [2, 2, 4], N: [2.4, 0, 4], K: [2.99, 0, 1.08] };
    const pts = {}; for (const k in at) pts[k] = o(at[k]);
    const d = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]));
    return planeFig({ pts, quiet: Object.keys(pts).filter(k => k !== "M"), names: { M: "" }, polys: [["A B C D", FNT, "none", 1.8], ["B E F C", FNT, "none", 1.8], ["D C F G", FNT, "none", 1.8]], segs: [["M", "N", ACC, 2.4], ["N", "K", ACC, 2.4]], mark: ["M"], cap: "The cube with the rope tied to the centre of its top face.", ok: Math.abs(d(at.M, at.N) + d(at.N, at.K) - 5) < 0.05 }, 340, 340, 26);
  })();

  // ---- Utah State 2009 and 2010 -----------------------------------------------------------------
  PROB["2009-utah-state-math-contest-junior-38"] = (() => {
    const r = Math.sqrt(20), h = r / Math.SQRT2, pts = { O: [0, 0], A: [-5, 5], B: [5, 5], W: [-5.6, 0], E: [5.6, 0], S: [0, -5.4], N: [0, 5.6] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["W", "E", FNT, 1.6], ["S", "N", FNT, 1.6], ["O", "A", GLD, 2.2], ["O", "B", GLD, 2.2]], circles: [[[0, 0], r, ACC, 2]], cap: "The graphs of y = |x| and x² + y² = 20.", ok: eq(2 * h * h, 20) }, 330, 320, 18);
  })();
  PROB["2010-utah-state-math-contest-junior-18"] = (() => {
    const t = 1.05, pts = { A: [-1, 0], B: [1, 0], C: [Math.cos(t), Math.sin(t)] };
    return planeFig({ pts, quiet: ["A", "B", "C"], polys: [["A B C", ACC, "none", 2]], circles: [[[0, 0], 1, FNT, 2]], right: [["C", "A", "B"]], cap: "A right triangle inscribed in a circle (not to scale).", ok: eq(Math.hypot(...pts.C), 1) }, 300, 300, 24);
  })();
  PROB["2010-utah-state-math-contest-senior-11"] = (() => {
    const k = 4 * Math.SQRT2, w = 8 + 2 * k, pts = { A: [0, 0], B: [8, 0], C: [8 + k, k], D: [8 + k, 8 + k], E: [8, w], F: [0, w], G: [-k, 8 + k], H: [-k, k] };
    return planeFig({ pts, polys: [["A B C D E F G H", FNT, "none", 2], ["A B D G", ACC, "none", 2.2]], place: { A: [-4, 18], B: [4, 18], C: [14, 6], D: [14, 0], E: [6, -10], F: [-6, -10], G: [-14, 0], H: [-14, 6] }, cap: "The regular octagon ABCDEFGH with the quadrilateral ABDG.", ok: eq(Math.hypot(pts.C[0] - 8, k), 8) }, 340, 340, 34);
  })();
  PROB["2010-utah-state-math-contest-senior-23"] = (() => {
    const pts = { A: [0, 9], B: [3, 9], C: [6.75, 0], D: [0, 0] };
    return planeFig({ pts, polys: [["A B C D", ACC, "none", 2]], right: [["A", "D", "B"], ["D", "A", "C"]], lens: [["A", "D", "9", 1, 14]], cap: "The trapezoid ABCD with right angles at A and D.", ok: eq(Math.hypot(3.75, 9), 9.75) }, 300, 330, 34);
  })();

  // ---- Utah State 2011 and 2012 -----------------------------------------------------------------
  PROB["2011-utah-state-math-contest-junior-13"] = (() => {
    const pts = { A: [-2.6, 1], B: [2.6, 1], C: [-2.6, -1], D: [2.6, -1] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["A", "B", GLD, 2], ["C", "D", GLD, 2]], circles: [[[0, 0], 1, ACC, 2]], cap: "The circle between its two parallel tangent lines.", ok: true }, 340, 180, 20);
  })();
  PROB["2011-utah-state-math-contest-junior-17"] = (() => {
    const pts = { O: [0, 0], T: [0, 24], B: [7, 0], W: [0, 27], G: [18, 0], S: [0, 20], E: [Math.sqrt(625 - 400), 0] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["O", "W", FNT, 2], ["O", "G", FNT, 2], ["T", "B", ACC, 2.4], ["S", "E", ACC, 1.6, "5 5"]], lens: [["O", "B", "7", 1, 13], ["T", "S", "4", 1, 13]], cap: "The ladder before (solid) and after the slide (dashed).", ok: eq(Math.hypot(7, 24), 25) }, 280, 340, 30);
  })();
  PROB["2011-utah-state-math-contest-senior-11"] = (() => {
    const h = Math.sqrt(3) / 2, pts = { A: [0, 1], B: [-h, -0.5], C: [h, -0.5] };
    return planeFig({ pts, quiet: ["A", "B", "C"], polys: [["A B C", ACC, "none", 2]], circles: [[[0, 0], 1, FNT, 2]], cap: "The equilateral triangle and its circumscribed circle.", ok: eq(Math.hypot(h, 1.5), 2 * h) }, 280, 290, 22);
  })();
  PROB["2011-utah-state-math-contest-senior-29"] = (() => {
    const r = 30 / 11, pts = { V: [0, 12], A: [-5, 0], B: [5, 0], P: [-r, 0], Q: [r, 0], R: [r, 2 * r], S: [-r, 2 * r] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["V A B", FNT, "none", 2], ["P Q R S", ACC, "none", 2]], lens: [["A", "B", "10", 1, 14]], cap: "The cone and the cylinder cut through their common axis.", ok: eq((12 - 2 * r) / r, 12 / 5) }, 280, 340, 30);
  })();
  PROB["2012-utah-state-math-contest-senior-7"] = (() => {
    const s = Math.SQRT1_2, pts = { O: [0, 0], A: [-s, s], B: [s, s] };
    return planeFig({ pts, quiet: ["O", "A", "B"], segs: [["O", "A", FNT, 1.6], ["O", "B", FNT, 1.6], ["A", "B", ACC, 2.4]], circles: [[[0, 0], 1, ACC, 2]], cap: "A circle with a chord and the arc above it.", ok: eq(Math.hypot(s, s), 1) }, 280, 290, 22);
  })();

  // ---- Utah State 2015 and 2016 -----------------------------------------------------------------
  PROB["2015-utah-state-math-contest-junior-8"] = (() => {
    const pts = { A: [0, 0], B: [30, 0], C: [12, 6], P: [10, 0], Q: [15, 0], R: [15, 5], S: [10, 5] };
    return planeFig({ pts, quiet: ["P", "Q", "R", "S"], polys: [["A B C", FNT, "none", 2], ["P Q R S", ACC, "none", 2]], place: { A: [-10, 14], B: [10, 14], C: [0, -12] }, cap: "The triangle ABC with the square on side AB.", ok: eq(5 / 10, 6 / 12) && eq((30 - 15) / 5, 18 / 6) }, 380, 140, 30);
  })();
  PROB["2015-utah-state-math-contest-junior-25"] = (() => {
    const t = 0.42, s = 2, c = Math.cos(t), d = Math.sin(t), pts = { K: [-1, -1], L: [1, -1], M: [1, 1], N: [-1, 1], O: [0, 0], P: [s * c, s * d], Q: [s * (c - d), s * (c + d)], R: [-s * d, s * c] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["K L M N", ACC, "none", 2], ["O P Q R", GLD, "none", 2]], mark: ["O"], cap: "Two equal squares. One has a corner at the center of the other.", ok: eq(Math.hypot(s * c, s * d), 2) }, 320, 330, 24);
  })();
  PROB["2016-utah-state-math-contest-junior-28"] = (() => {
    const R = Math.SQRT1_2, r = Math.sqrt(4 / (3 * Math.sqrt(3))), h = R * Math.SQRT1_2, g = r * Math.sqrt(3) / 2, x = 1.9;
    const pts = { A: [-h, -h], B: [h, -h], C: [h, h], D: [-h, h], E: [x - g, -r / 2], F: [x + g, -r / 2], G: [x, r] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D", ACC, "none", 2], ["E F G", ACC, "none", 2]], circles: [[[0, 0], R, FNT, 1.8], [[x, 0], r, FNT, 1.8]], cap: "The square and the triangle have the same area. Each has its circumscribed circle.", ok: eq(4 * h * h, 1) && eq(3 * Math.sqrt(3) / 4 * r * r, 1) }, 400, 210, 16);
  })();
  PROB["2015-utah-state-math-contest-senior-23"] = PROB["2015-utah-state-math-contest-junior-25"];
  PROB["2016-utah-state-math-contest-senior-27"] = PROB["2016-utah-state-math-contest-junior-28"];

  // ---- Utah State 2017 and 2018 -----------------------------------------------------------------
  PROB["2017-utah-state-math-contest-junior-23"] = PROB["2017-utah-state-math-contest-senior-10"] = (() => {
    const pts = { O: [0, 0], A: [1, 0.5], B: [2, 1], C: [2, 0], D: [0, 3], X: [2.6, 0], Y: [0, 3.5] };
    return planeFig({ pts, quiet: ["X", "Y"], segs: [["O", "X", FNT, 1.6], ["O", "Y", FNT, 1.6]], names: { O: "(0, 0)", A: "(1, 0.5)", B: "(2, 1)", C: "(2, 0)", D: "(0, 3)" }, place: { O: [4, 18], A: [0, -12], B: [0, -12], C: [0, 18], D: [30, 4] }, cap: "The five points.", ok: true }, 300, 350, 34);
  })();
  PROB["2017-utah-state-math-contest-junior-40"] = (() => {
    const pts = { O: [0, 0], M: [2, 0] };
    return planeFig({ pts, names: { O: "(0, 0)", M: "(2, 0)" }, place: { O: [0, 18], M: [0, 18] }, mark: ["O", "M"], circles: [[[0, 0], 1, ACC, 2], [[2, 0], Math.sqrt(3), GLD, 2]], cap: "The two circles with the radii 1 and √3.", ok: eq(1 + 3, 4) }, 360, 290, 18);
  })();
  PROB["2017-utah-state-math-contest-senior-34"] = (() => {
    const pts = { W: [-2, 0], E: [2, 0], S: [0, -1.7], N: [0, 2] }, segs = [["W", "E", FNT, 1.5], ["S", "N", FNT, 1.5]], q = [];
    for (let k = 0; k <= 32; k++) { const x = -1.35 + 2.7 * k / 32; pts["q" + k] = [x, x * x]; q.push("q" + k); if (k) segs.push(["q" + (k - 1), "q" + k, GLD, 2.2]); }
    return planeFig({ pts, quiet: Object.keys(pts), segs, circles: [[[0, 0], Math.SQRT2, ACC, 2]], cap: "The circle x² + y² = 2 and the parabola y = x².", ok: eq(1 + 1, 2) }, 330, 320, 18);
  })();
  PROB["2018-utah-state-math-contest-junior-22"] = (() => {
    const d = 13, x = d * 6 / 15, pts = { A: [0, 0], B: [d, 0], P: [0, 10], Q: [d, 15], X: [x, 6], F: [x, 0] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["A", "B", FNT, 2], ["A", "P", ACC, 2.6], ["B", "Q", ACC, 2.6], ["P", "B", GLD, 1.8], ["Q", "A", GLD, 1.8], ["X", "F", FNT, 1.6, "5 4"]], lens: [["A", "P", "10", -1, 14], ["B", "Q", "15", 1, 14], ["F", "X", "6", 1, 11]], cap: "The two poles and the two lines (distances not to scale).", ok: eq(10 * (d - x) / d, 6) }, 320, 330, 32);
  })();

  // ---- Utah State 2019 and 2020 -----------------------------------------------------------------
  PROB["2019-utah-state-math-contest-junior-39"] = (() => {
    const t = 2.0, pts = { A: [-1, 0], B: [1, 0], C: [Math.cos(t), Math.sin(t)], O: [0, 0] };
    return planeFig({ pts, quiet: ["A", "B", "C", "O"], polys: [["A B C", ACC, "none", 2]], circles: [[[0, 0], 1, FNT, 2]], right: [["C", "A", "B"]], mark: ["O"], cap: "A right triangle inscribed in a circle of radius r.", ok: eq(Math.hypot(...pts.C), 1) }, 290, 300, 22);
  })();
  PROB["2020-utah-state-math-contest-junior-30"] = (() => {
    const pts = { A: [0, 6], B: [8, 0], C: [0, -6], D: [-8, 0] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D", ACC, "none", 2]], segs: [["A", "C", FNT, 1.7, "5 4"], ["B", "D", FNT, 1.7, "5 4"]], lens: [["A", "B", "10", 1, 14]], cap: "The rhombus with its two diagonals.", ok: eq(Math.hypot(6, 8), 10) }, 340, 290, 30);
  })();
  PROB["2020-utah-state-math-contest-junior-34"] = PROB["2020-utah-state-math-contest-junior-39"] = (() => {
    const pts = { A: [0, 0], B: [3, 0], C: [3, 3], D: [0, 3], E: [4, 0], F: [3, 0.75] };
    return planeFig({ pts, polys: [["A B C D", ACC, "none", 2]], segs: [["B", "E", ACC, 2], ["D", "E", GLD, 2]], place: { A: [-10, 14], B: [0, 18], C: [10, -8], D: [-10, -8], E: [10, 14], F: [14, -8] }, cap: "The square ABCD with AB extended to E.", ok: eq((3 - 0.75) / 3, 0.75) }, 360, 300, 34);
  })();
  PROB["2020-utah-state-math-contest-senior-12"] = (() => {
    const s = Math.sqrt(3), pts = { A: [-s, -1], B: [s, -1], O: [0, 0], L: [0, -2], M: [0, -1] };
    return planeFig({ pts, quiet: Object.keys(pts), circles: [[[0, 0], 2, FNT, 2.2]], segs: [["A", "B", ACC, 2.4], ["L", "M", GLD, 2]], mark: ["O"], lens: [["L", "M", "1 ft", -1, 18]], cap: "The end of the tank with the fuel level on day 20 (radius 2 ft).", ok: eq(s * s + 1, 4) }, 300, 310, 20);
  })();
  PROB["2020-utah-state-math-contest-senior-19"] = (() => {
    const o = ([x, y, z]) => [x + 0.45 * y, z + 0.38 * y];
    const at = { A: [0, 0, 0], B: [4, 0, 0], C: [4, 4, 0], D: [0, 4, 0], E: [0, 0, 4], F: [4, 0, 4], G: [4, 4, 4], H: [0, 4, 4], P: [2, 2, 0], Q: [2, 2, 4], R: [2, 0, 2], S: [2, 4, 2], T: [0, 2, 2], U: [4, 2, 2] };
    const pts = {}; for (const k in at) pts[k] = o(at[k]);
    const cube = [["A", "B"], ["B", "F"], ["F", "E"], ["E", "A"], ["B", "C"], ["C", "G"], ["G", "F"], ["G", "H"], ["H", "E"]].map(e => [...e, FNT, 1.8]), back = [["A", "D"], ["D", "C"], ["D", "H"]].map(e => [...e, FNT, 1.3, "4 4"]);
    const oct = [["Q", "R"], ["Q", "T"], ["Q", "U"], ["P", "R"], ["P", "T"], ["P", "U"], ["R", "T"], ["R", "U"]].map(e => [...e, ACC, 2]), hid = [["S", "Q"], ["S", "P"], ["S", "T"], ["S", "U"]].map(e => [...e, ACC, 1.4, "4 4"]);
    return planeFig({ pts, quiet: Object.keys(pts), segs: [...back, ...cube, ...hid, ...oct], cap: "The cube with the octahedron of its face centers.", ok: true }, 340, 330, 22);
  })();
  PROB["2020-utah-state-math-contest-senior-23"] = (() => {
    const pts = {}, n = []; for (let k = 0; k < 8; k++) { pts["P" + k] = [10 * Math.cos(k * Math.PI / 4), 10 * Math.sin(k * Math.PI / 4)]; n.push("P" + k); }
    return planeFig({ pts, quiet: n, polys: [[n.join(" "), ACC, "none", 2]], segs: [["P4", "P0", FNT, 1.8, "5 4"]], lens: [["P4", "P0", "20 ft", 1, 12]], cap: "The pool seen from above.", ok: eq(pts.P0[0] - pts.P4[0], 20) }, 300, 310, 20);
  })();
  PROB["2020-utah-state-math-contest-senior-25"] = (() => {
    const x = 6 * 9 / 16, pts = { A: [0, 0], B: [4, 0], C: [x, Math.sqrt(36 - x * x)], D: [1, 0] };
    return planeFig({ pts, polys: [["A B C", ACC, "none", 2]], segs: [["C", "D", GLD, 2]], place: { A: [-10, 12], B: [10, 12], C: [0, -12], D: [0, 18] }, lens: [["A", "C", "6", -1, 13], ["C", "B", "5", -1, 13], ["A", "D", "1", -1, 13], ["D", "B", "3", -1, 13]], cap: "Triangle ABC with the point D on AB.", ok: eq(Math.hypot(4 - x, pts.C[1]), 5) }, 290, 360, 34);
  })();
  PROB["2020-utah-state-math-contest-senior-32"] = (() => {
    const w = Math.sqrt(3), pts = { S: [0, 0], M: [0, 1], A: [-w, 1], B: [w, 1] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["A", "B", ACC, 3], ["S", "A", FNT, 1.7], ["S", "B", FNT, 1.7], ["S", "M", GLD, 1.8, "5 4"]], mark: ["S"], lens: [["S", "M", "9130 m", 1, 26]], cap: "The ship (point) and the width of the island (thick), seen from above.", ok: eq(2 * Math.atan(w) * 180 / Math.PI, 120) }, 380, 180, 26);
  })();

  // ---- Columbus State 2002 to 2004 --------------------------------------------------------------
  PROB["2002-columbus-state-tournament-38"] = (() => {
    const pts = { P: [-0.6, 0.8], O: [0, 0], X: [-1.9, 0], X2: [1.5, 0], Y: [0, -1.25], Y2: [0, 1.7], U: [-1.8, -0.1], V: [0.5, 1.625] };
    return planeFig({ pts, quiet: ["O", "X", "X2", "Y", "Y2", "U", "V"], names: { P: "(-3/5, 4/5)" }, place: { P: [-44, -6] }, circles: [[[0, 0], 1, ACC, 2.2]], segs: [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4], ["U", "V", GLD, 2]], mark: ["P"], cap: "The unit circle with its tangent at the given point.", ok: eq((1.625 + 0.1) / 2.3, 0.75) }, 360, 320, 20);
  })();
  PROB["2003-columbus-state-tournament-28"] = (() => {
    const w = 7, pts = { A: [0, 0], B: [72, 0], C: [72, 65], D: [0, 65], E: [w, w], F: [72 - w, w], G: [72 - w, 65 - w], H: [w, 65 - w], K: [0, 40], L: [w, 40] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D", ACC, "none", 2.2], ["E F G H", FNT, "none", 1.8]], segs: [["K", "L", GLD, 2]], lens: [["A", "B", "72 ft", 1, 14], ["B", "C", "65 ft", 1, 22], ["K", "L", "w", -1, 10]], cap: "The lawn with a strip of width w around the outside (not to scale).", ok: true }, 350, 310, 42);
  })();
  PROB["2003-columbus-state-tournament-31"] = (() => {
    const s = Math.sqrt(3), pts = { A: [0, s], B: [-1, 0], C: [1, 0], M: [0, 0], H: [0.5, s / 2], P: [0, s / 3] };
    return planeFig({ pts, names: { M: "", H: "" }, quiet: ["M", "H"], polys: [["A B C", ACC, "none", 2.2]], segs: [["A", "M", FNT, 1.8], ["B", "H", GLD, 1.8]], right: [["H", "B", "A"]], place: { A: [0, -12], B: [-12, 10], C: [12, 10], P: [12, 16] }, lens: [["A", "B", "2", 1, 14], ["A", "C", "2", -1, 14]], cap: "The bisector of angle A and the altitude from B cross in P.", ok: eq(Math.hypot(1, s), 2) }, 310, 290, 34);
  })();
  PROB["2003-columbus-state-tournament-38"] = (() => {
    const b = 1.5 * Math.SQRT2, pts = { B: [0, 0], A: [b, b], C: [b + Math.sqrt(6) / 2, 0] };
    return planeFig({ pts, polys: [["A B C", ACC, "none", 2.2]], arcs: [["B", "A", "C", 26, "45°"]], place: { A: [0, -12], B: [-12, 8], C: [12, 8] }, lens: [["A", "B", "3", 1, 14], ["A", "C", "√6", -1, 16]], cap: "Triangle ABC.", ok: eq(Math.hypot(Math.sqrt(6) / 2, b), Math.sqrt(6)) }, 340, 260, 34);
  })();

  // ---- Columbus State 2005 to 2007 --------------------------------------------------------------
  PROB["2005-columbus-state-tournament-29"] = (() => {
    const s = 3, pts = { A: [0, 0], B: [s, 0], C: [s, s], D: [0, s], T: [s / 2, s + 0.9], N: [s / 2, s], S: [s / 2, 0], K: [s / 2, -0.7], W: [s / 2 - (s / 2) * (0.9 + s + 0.7) / 0.9, -0.7] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D", ACC, "none", 2.2]], segs: [["T", "N", GRN, 1.8], ["S", "K", GRN, 1.8], ["K", "W", GRN, 1.8], ["W", "T", GLD, 1.8, "6 4"]], mark: ["T", "W"], lens: [["T", "N", "20", 1, 14], ["S", "K", "14", 1, 14], ["K", "W", "1775", 1, 14]], cap: "The city, the tree (top) and the walk south and west, in meters (not to scale).", ok: eq((s / 2) / 0.9, (pts.K[0] - pts.W[0]) / 4.6) }, 420, 260, 26);
  })();
  PROB["2005-columbus-state-tournament-33"] = (() => {
    const pts = { O: [0, 0], H: [0, 3], F: [4, 0], G: [5, 0], U: [0, 3.5] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["O", "U", FNT, 3], ["O", "G", FNT, 1.8], ["H", "F", ACC, 2.4]], mark: ["F", "G"], right: [["O", "F", "H"]], lens: [["O", "H", "h", -1, 14], ["F", "G", "1 ft", -1, 14]], cap: "The pole against the wall, and the place of its foot when it lies on the ground.", ok: eq(Math.hypot(3, 4), 5) }, 360, 250, 28);
  })();
  PROB["2006-columbus-state-tournament-33"] = (() => {
    const pts = { A: [0, 0], B: [40, 0], C: [40, 40], D: [0, 40], P: [-42.4, -42.4] };
    return planeFig({ pts, names: { A: "" }, quiet: Object.keys(pts), polys: [["A B C D", ACC, "none", 2.4]], segs: [["A", "P", GLD, 2]], mark: ["A", "P"], lens: [["B", "C", "40 ft", 1, 24], ["A", "P", "60 ft", -1, 24]], cap: "The building from above and the goat on its rope.", ok: eq(Math.round(Math.hypot(42.4, 42.4)), 60) }, 330, 300, 40);
  })();
  PROB["2007-columbus-state-tournament-23"] = (() => {
    const pts = { A: [-2, 0], B: [0, 1], C: [2, 0], D: [0, -1] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D", ACC, "none", 2.2]], segs: [["A", "C", FNT, 1.7, "5 4"], ["B", "D", FNT, 1.7, "5 4"]], lens: [["B", "C", "s", 1, 14]], cap: "The rhombus, with one diagonal twice as long as the other.", ok: eq(4, 2 * 2) }, 360, 220, 30);
  })();
  PROB["2007-columbus-state-tournament-30"] = (() => {
    const pts = { X: [-6.5, 0], X2: [6.5, 0], Y: [0, -8], Y2: [0, 8] }, segs = [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4]];
    for (const s of [1, -1]) { let last = null; for (let i = -16; i <= 16; i++) { const u = i * 0.1, k = "h" + (s > 0 ? "p" : "m") + (i + 16); pts[k] = [s * 2 * Math.cosh(u), 3 * Math.sinh(u)]; if (last) segs.push([last, k, ACC, 2.2]); last = k; } }
    pts.L1 = [-6, -2.4]; pts.L2 = [6, 2.4]; segs.push(["L1", "L2", GLD, 1.8, "6 4"]);
    return planeFig({ pts, quiet: Object.keys(pts), segs, place: {}, cap: "The graph of 9x² − 4y² = 36 with one line y = mx that meets it.", ok: eq(9 * 4, 36) }, 330, 360, 20);
  })();

  // ---- Columbus State 2008 to 2010 --------------------------------------------------------------
  PROB["2008-columbus-state-tournament-10"] = (() => {
    const pts = { A: [0, 0], B: [26, 0], C: [0, 16], D: [26, 24], P: [26 * 2 / 5, 9.6] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["A", "B", FNT, 1.8], ["A", "C", ACC, 3], ["B", "D", ACC, 3], ["A", "D", GLD, 1.8], ["B", "C", GLD, 1.8]], mark: ["P"], lens: [["A", "C", "16 ft", -1, 26], ["B", "D", "24 ft", 1, 26], ["A", "B", "13 ft", 1, 16]], cap: "The two poles and the wires (not to scale).", ok: eq(24 * 0.4, 9.6) }, 380, 290, 48);
  })();
  PROB["2008-columbus-state-tournament-39"] = (() => {
    const s = 27.98, pts = { A: [0, 0], B: [s, 0], C: [s, s], D: [0, s], X: [8.6, 5.05] };
    return planeFig({ pts, polys: [["A B C D", ACC, "none", 2.2]], segs: [["X", "A", FNT, 1.7], ["X", "B", FNT, 1.7], ["X", "C", FNT, 1.7], ["X", "D", GLD, 1.8, "5 4"]], place: { A: [-12, 12], B: [12, 12], C: [12, -8], D: [-12, -8], X: [16, 2] }, lens: [["X", "B", "20", 1, 11], ["X", "C", "30", 1, 13], ["A", "X", "10", 1, 11]], cap: "The square with the point X inside.", ok: Math.abs(Math.hypot(8.6, 5.05) - 10) < 0.05 }, 310, 310, 32);
  })();
  PROB["2009-columbus-state-tournament-24"] = (() => {
    const r = d => d * Math.PI / 180, pts = { O: [0, 0], A: [4 * Math.cos(r(60)), 4 * Math.sin(r(60))], B: [4.2 * Math.cos(r(20)), -4.2 * Math.sin(r(20))], N: [0, 2.6], E: [3, 0] };
    return planeFig({ pts, quiet: Object.keys(pts), names: { N: "N", E: "E" }, segs: [["O", "N", FNT, 1.4, "4 4"], ["O", "E", FNT, 1.4, "4 4"], ["O", "A", ACC, 2.2], ["O", "B", ACC, 2.2], ["A", "B", GLD, 1.8, "6 4"]], arcs: [["O", "N", "A", 40, "30°"], ["O", "E", "B", 52, "20°"]], cap: "The two courses from the airport. The dashed lines point north and east.", ok: eq(Math.hypot(...pts.A), 4) }, 340, 330, 30);
  })();
  PROB["2009-columbus-state-tournament-26"] = (() => {
    const c = [100, 205, 330].map(d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)]), sum = (p, q) => [p[0] + q[0], p[1] + q[1]];
    const pts = { O: [0, 0], A: sum(c[0], c[1]), B: sum(c[1], c[2]), C: sum(c[2], c[0]) };
    return planeFig({ pts, circles: c.map(p => [p, 1, ACC, 2]), place: { A: [-14, -8], B: [0, 20], C: [14, -8], O: [-13, 14] }, cap: "Three circles of radius 2 through the point O.", ok: eq(Math.hypot(pts.A[0] - c[0][0], pts.A[1] - c[0][1]), 1) }, 330, 320, 24);
  })();
  PROB["2009-columbus-state-tournament-28"] = (() => {
    const pts = { X: [-4, 0], X2: [16, 0], Y: [0, -8], Y2: [0, 12], M: [6, 2] };
    return planeFig({ pts, quiet: ["X", "X2", "Y", "Y2", "M"], circles: [[[6, 2], 8, ACC, 2.2]], segs: [["X", "X2", FNT, 1.5], ["Y", "Y2", FNT, 1.5]], cap: "The circle and the four quadrants.", ok: 40 < 64 }, 330, 330, 16);
  })();
  PROB["2010-columbus-state-tournament-5"] = (() => {
    const pts = { A: [-1, -1], B: [1, -1], C: [1, 1], D: [-1, 1] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["A B C D", ACC, "none", 2.2]], circles: [[[0, 0], Math.SQRT2, FNT, 2]], lens: [["A", "B", "π", -1, 14]], cap: "The square inscribed in the circle.", ok: eq(Math.hypot(1, 1), Math.SQRT2) }, 280, 290, 20);
  })();

  // ---- Columbus State 2011 to 2013 --------------------------------------------------------------
  PROB["2011-columbus-state-tournament-35"] = (() => {
    const pts = { B: [0, 0], C: [26, 0], M: [13, 0], A: [100 / 26, 240 / 26] };
    return planeFig({ pts, names: { M: "" }, polys: [["A B C", ACC, "none", 2.2]], segs: [["A", "M", GLD, 2]], quiet: ["M"], place: { A: [0, -12], B: [-12, 8], C: [12, 8] }, lens: [["A", "B", "10", 1, 14], ["A", "C", "24", -1, 14], ["B", "C", "26", 1, 16]], cap: "Triangle ABC with the median to BC.", ok: eq(Math.hypot(100 / 26, 240 / 26), 10) && eq(Math.hypot(26 - 100 / 26, 240 / 26), 24) }, 380, 210, 32);
  })();
  PROB["2012-columbus-state-tournament-39"] = (() => {
    const pts = { X: [-2.6, 0], X2: [4.6, 0], Y: [0, -2.5], Y2: [0, 3.6], P: [-0.6, 3.45], Q: [4.4, -0.3] };
    return planeFig({ pts, quiet: Object.keys(pts), circles: [[[0, 0], 2, ACC, 2.2]], segs: [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4], ["P", "Q", GLD, 2]], cap: "The circle x² + y² = 4 and the line 3x + 4y = 12.", ok: eq(3 * -0.6 + 4 * 3.45, 12) && eq(3 * 4.4 - 4 * 0.3, 12) }, 360, 310, 16);
  })();

  // ---- Columbus State 2014 to 2016 --------------------------------------------------------------
  PROB["2015-columbus-state-tournament-15"] = (() => {
    const k = 4 / 3, pts = { P: [-1, 0], Q: [1, 0], B: [0, 3], X: [-2.4, 0], X2: [2.4, 0], Y: [0, -0.8], Y2: [0, 3.7] };
    return planeFig({ pts, quiet: ["X", "X2", "Y", "Y2"], names: { P: "(-a, 0)", Q: "(a, 0)", B: "(0, b)" }, place: { P: [-24, 16], Q: [24, 16], B: [26, -8] }, circles: [[[0, k], 5 / 3, ACC, 2.2]], segs: [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4]], cap: "The circle through the three points.", ok: eq(Math.hypot(1, k), 5 / 3) }, 300, 300, 18);
  })();
  PROB["2015-columbus-state-tournament-22"] = (() => {
    const pts = { O: [0, 0], T: [0, 8], X: [-4, 0], X2: [11, 0], Y: [0, -3], Y2: [0, 12], U: [-4, 4], V: [4, 12] };
    return planeFig({ pts, quiet: ["X", "X2", "Y", "Y2", "U", "V"], names: { T: "(0, 8)" }, place: { O: [-12, 16], T: [-26, 0] }, circles: [[[4, 4], Math.sqrt(32), ACC, 2.2]], segs: [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4], ["U", "V", GLD, 2]], cap: "The circle through the origin with its tangent at (0, 8).", ok: eq(Math.hypot(4, 4), Math.sqrt(32)) }, 310, 320, 16);
  })();
  PROB["2015-columbus-state-tournament-43"] = (() => {
    const a = 50 * Math.PI / 180, pts = { O: [0, 0], A: [-Math.sin(a), -Math.cos(a)], B: [Math.sin(a), -Math.cos(a)] };
    return planeFig({ pts, quiet: ["A", "B", "O"], circles: [[[0, 0], 1, FNT, 2]], segs: [["O", "A", ACC, 2], ["O", "B", ACC, 2], ["A", "B", GLD, 2.2]], arcs: [["O", "A", "B", 22, "θ"]], lens: [["O", "A", "R", -1, 13], ["A", "B", "d", -1, 14]], mark: ["O"], cap: "The chord d and its central angle.", ok: eq(Math.hypot(...pts.A), 1) }, 280, 290, 20);
  })();
  PROB["2016-columbus-state-tournament-42"] = (() => {
    const pts = { X: [-4.4, 0], X2: [2.6, 0], Y: [0, -2.4], Y2: [0, 4.4], M: [-1, 1], O: [0, 0] };
    return planeFig({ pts, quiet: ["X", "X2", "Y", "Y2"], names: { M: "(-1, 1)" }, place: { M: [-26, -6], O: [12, 16] }, circles: [[[-1, 1], 2 * Math.SQRT2, ACC, 2.2]], segs: [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4]], cap: "The circle and the origin O.", ok: eq((1 + 1) ** 2 + (-1 - 1) ** 2, 8) }, 310, 310, 16);
  })();

  // ---- Columbus State 2017 to 2021 --------------------------------------------------------------
  PROB["2017-columbus-state-tournament-9"] = (() => {
    const pts = { X: [-1.2, 0], X2: [4.6, 0], Y: [0, -5], Y2: [0, 1.6], P: [-0.6, -4.8], Q: [4.05, 1.4] };
    return planeFig({ pts, quiet: Object.keys(pts), segs: [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4], ["P", "Q", ACC, 2.2]], cap: "The line x/3 − y/4 = 1 and the axes.", ok: eq(-0.6 / 3 + 4.8 / 4, 1) && eq(4.05 / 3 - 1.4 / 4, 1) }, 320, 320, 16);
  })();
  PROB["2017-columbus-state-tournament-17"] = (() => {
    const pts = { X: [-3, 0], X2: [3, 0], Y: [0, -1.6], Y2: [0, 1.6] }, ring = [];
    for (let i = 0; i < 72; i++) { const t = i * Math.PI / 36; pts["e" + i] = [Math.sqrt(5) * Math.cos(t), Math.sin(t)]; ring.push("e" + i); }
    return planeFig({ pts, quiet: Object.keys(pts), polys: [[ring.join(" "), ACC, "none", 2.2]], segs: [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4]], cap: "The ellipse x² + 5y² = 5.", ok: ring.every(k => eq(pts[k][0] ** 2 + 5 * pts[k][1] ** 2, 5)) }, 380, 220, 16);
  })();
  PROB["2020-columbus-state-tournament-8"] = (() => {
    const pts = { X: [-5, 0], X2: [5, 0], Y: [0, -4], Y2: [0, 4], P: [4, 0], Q: [0, 3], R: [-4, 0], S: [0, -3] };
    return planeFig({ pts, quiet: Object.keys(pts), polys: [["P Q R S", ACC, "none", 2.2]], segs: [["X", "X2", FNT, 1.4], ["Y", "Y2", FNT, 1.4]], cap: "The graph of |3x| + |4y| = 12.", ok: ["P", "Q", "R", "S"].every(k => eq(Math.abs(3 * pts[k][0]) + Math.abs(4 * pts[k][1]), 12)) }, 360, 300, 16);
  })();
})();
