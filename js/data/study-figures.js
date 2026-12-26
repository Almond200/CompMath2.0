// The drawings on the Learn page's flashcards and quiz questions. A card or question in js/data/study-sets.js names
// one with `fig`. Every point is computed from the construction, and a drawing never gives the answer away: it shows no
// formula, and it doesn't mark the size that is asked for. Lines in the text color are what the question gives, and blue
// is what it is about. Every drawing has the same canvas, so that all cards look alike; sizes are pixels.
window.MATH_STUDY_FIGURES = (() => {
  const W = 260, H = 160, RAD = Math.PI / 180;
  const add = (p, q) => [p[0] + q[0], p[1] + q[1]], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], mul = (p, k) => [p[0] * k, p[1] * k];
  const len = p => Math.hypot(p[0], p[1]), unit = p => mul(p, 1 / len(p)), lerp = (p, q, t) => add(p, mul(sub(q, p), t)), n = x => +x.toFixed(1);
  const turn = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
  const on = (c, r, degrees) => [c[0] + r * Math.cos(degrees * RAD), c[1] - r * Math.sin(degrees * RAD)];   // a point of a circle; 90 is its top
  const foot = (p, q, r) => { const d = sub(r, q); return add(q, mul(d, ((p[0] - q[0]) * d[0] + (p[1] - q[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); };
  // Where the lines pq and rs meet, and where the line pq meets a circle.
  const meet = (p, q, r, s) => { const a = sub(q, p), b = sub(s, r), c = sub(r, p); return add(p, mul(a, (c[0] * b[1] - c[1] * b[0]) / (a[0] * b[1] - a[1] * b[0]))); };
  const cut = (p, q, c, r) => { const f = foot(c, p, q), u = unit(sub(q, p)), h = Math.sqrt(r * r - len(sub(f, c)) ** 2); return [add(f, mul(u, -h)), add(f, mul(u, h))]; };

  const at = p => `${n(p[0])} ${n(p[1])}`, kind = name => name ? ` class="${name}"` : "";
  const line = (p, q, name) => `<path${kind(name)} d="M${at(p)}L${at(q)}"/>`;
  const shape = (points, name) => `<path${kind(name)} d="M${points.map(at).join("L")}Z"/>`;
  const circle = (c, r, name) => `<circle${kind(name)} cx="${n(c[0])}" cy="${n(c[1])}" r="${n(r)}"/>`;
  const dots = (...points) => points.map(p => circle(p, 3, "sf-dot")).join("");
  // The mark of the angle at p between the directions to q and r, and the small square of a right angle.
  const angle = (p, q, r, size = 20, name = "sf-blue") => {
    const u = unit(sub(q, p)), v = unit(sub(r, p));
    return `<path${kind(name)} d="M${at(add(p, mul(u, size)))}A${size} ${size} 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${at(add(p, mul(v, size)))}"/>`;
  };
  const square = (p, q, r, size = 9) => { const u = mul(unit(sub(q, p)), size), v = mul(unit(sub(r, p)), size); return `<path class="sf-thin" d="M${at(add(p, u))}L${at(add(p, add(u, v)))}L${at(add(p, v))}"/>`; };
  // A letter or number beside p, `far` pixels away in the direction `way`. "d_1" gets a small 1.
  const label = (p, text, way, far = 14) => {
    const [x, y] = add(p, mul(unit(way), far)), [letter, small] = text.split("_");
    return `<text${/^\d/.test(text) ? ' class="sf-number"' : ""} x="${n(x)}" y="${n(y)}">${letter}${small ? `<tspan class="sf-small" dy="4">${small}</tspan>` : ""}</text>`;
  };
  const beside = (p, q, text, side = 1, t = .5, far = 13) => { const d = sub(q, p); return label(lerp(p, q, t), text, [d[1] * side, -d[0] * side], far); };   // beside a line
  const corners = (points, names) => { const mid = mul(points.reduce(add), 1 / points.length); return points.map((p, i) => label(p, names[i], sub(p, mid), 13)).join(""); };
  const draw = (...parts) => `<svg class="sf" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false">${parts.join("")}</svg>`;

  const figures = {};
  const A = [102, 20], B = [24, 138], C = [236, 138], abc = shape([A, B, C]), names = corners([A, B, C], "ABC");

  // ---------- Triangles ----------
  {
    const D = lerp(B, C, .4);
    figures.stewart = draw(abc, line(A, D, "sf-blue"), dots(D), names, beside(A, C, "b", 1), beside(B, A, "c", 1), beside(A, D, "d", -1, .62), beside(B, D, "m", -1), beside(D, C, "n", -1));
  }
  {
    const P = add(add(mul(A, .3), mul(B, .36)), mul(C, .34)), D = meet(A, P, B, C), E = meet(B, P, C, A), F = meet(C, P, A, B);
    figures.ceva = draw(abc, line(A, D, "sf-blue"), line(B, E, "sf-blue"), line(C, F, "sf-blue"), dots(D, E, F), names, label(D, "D", [0, 1]), label(E, "E", [1, -.8]), label(F, "F", [-1, -.6]));
  }
  {
    const A = [84, 20], B = [20, 132], C = [162, 132], F = lerp(A, B, .45), E = lerp(A, C, .7), D = meet(F, E, B, C);
    figures.menelaus = draw(shape([A, B, C]), line(C, add(D, [10, 0]), "sf-dash"), line(lerp(F, D, -.12), lerp(F, D, 1.06), "sf-blue"), dots(D, E, F), corners([A, B], "AB"), label(C, "C", [-.3, 1]), label(D, "D", [0, 1]), label(E, "E", [1, -.7]), label(F, "F", [-1, .5]));
  }
  {
    const b = len(sub(C, A)), c = len(sub(B, A)), D = lerp(B, C, c / (b + c)), half = angle(A, B, D, 20, "sf-thin") + angle(A, D, C, 24, "sf-thin");
    figures.bisector = draw(abc, half, line(A, D, "sf-blue"), dots(D), names, label(D, "D", [0, 1]));
    figures["bisector-length"] = draw(abc, half, line(A, D, "sf-blue"), dots(D), names, beside(A, C, "b", 1), beside(B, A, "c", 1), beside(B, D, "m", -1), beside(D, C, "n", -1));
  }
  {
    const [a, b, c] = [len(sub(C, B)), len(sub(C, A)), len(sub(B, A))], I = mul(add(add(mul(A, a), mul(B, b)), mul(C, c)), 1 / (a + b + c)), P = foot(I, A, B), Q = foot(I, A, C);
    figures["incircle-tangents"] = draw(abc, circle(I, len(sub(P, I))), line(A, P, "sf-blue"), line(A, Q, "sf-blue"), dots(P, Q), names);
  }
  {
    // The excircle beside BC: its center is (-aA + bB + cC) / (-a + b + c).
    const A = [26, 108], B = [104, 52], C = [116, 128], [a, b, c] = [len(sub(C, B)), len(sub(C, A)), len(sub(B, A))], J = mul(add(add(mul(A, -a), mul(B, b)), mul(C, c)), 1 / (b + c - a)), T = foot(J, B, C), r = len(sub(T, J));
    figures.excircle = draw(shape([A, B, C]), line(B, add(foot(J, A, B), mul(unit(sub(B, A)), 14)), "sf-dash"), line(C, add(foot(J, A, C), mul(unit(sub(C, A)), 14)), "sf-dash"), circle(J, r), line(J, T, "sf-blue"), dots(J), beside(B, C, "a", -1, .45, 12), beside(J, T, "r_a", 1, .5, 13));
  }
  {
    const quad = [[92, 18], [22, 104], [128, 142], [238, 58]], P = meet(quad[0], quad[2], quad[1], quad[3]);
    figures.diagonals = draw(shape(quad), line(quad[0], quad[2], "sf-blue"), line(quad[1], quad[3], "sf-blue"), angle(P, quad[2], quad[3], 17, "sf-thin"), beside(quad[0], P, "d_1", 1, .4, 14), beside(P, quad[3], "d_2", 1, .6, 13), label(P, "θ", add(unit(sub(quad[2], P)), unit(sub(quad[3], P))), 28));
  }
  {
    const O = [130, 84], sides = 7, points = [...Array(sides)].map((_, i) => on(O, 66, 270 - 180 / sides + 360 / sides * i)), M = lerp(points[0], points[1], .5);
    figures.apothem = draw(shape(points), line(O, M, "sf-blue"), square(M, O, points[1]), dots(O), beside(O, M, "a", 1, .5, 12));
  }

  // ---------- Circles ----------
  const O = [130, 80], R = 62, ring = circle(O, R);
  {
    const [A, B, C, D] = [158, 338, 232, 40].map(d => on(O, R, d)), P = meet(A, B, C, D), out = (p, name) => label(p, name, sub(p, O), 13);
    figures.chords = draw(ring, line(A, B), line(C, D), dots(A, B, C, D, P), out(A, "A"), out(B, "B"), out(C, "C"), out(D, "D"), label(P, "P", [.1, -1], 15));
    figures["angle-inside"] = draw(ring, line(A, B), line(C, D), angle(P, D, B, 22), dots(P));
  }
  {
    const c = [174, 84], r = 58, P = [18, 128], d = len(sub(c, P)), T = add(P, mul(turn(unit(sub(c, P)), -Math.asin(r / d)), Math.sqrt(d * d - r * r))), [A, B] = cut(P, [174, 104], c, r);
    figures["tangent-secant"] = draw(circle(c, r), line(P, lerp(P, T, 1.25)), line(P, lerp(P, B, 1.06)), dots(P, T, A, B), label(P, "P", [-.4, 1], 13), label(T, "T", sub(T, c), 13), label(A, "A", [-.6, 1], 14), label(B, "B", [.6, 1], 15));
    const [K, L] = cut(P, [174, 58], c, r), [M, N] = cut(P, [174, 122], c, r);
    figures["angle-outside"] = draw(circle(c, r), line(P, lerp(P, L, 1.05)), line(P, lerp(P, N, 1.05)), angle(P, L, N, 34), dots(P, K, L, M, N));
  }
  {
    const O = [130, 84], [A, B, C] = [214, 78, 338].map(d => on(O, R, d));
    figures.inscribed = draw(circle(O, R), line(A, B), line(B, C), angle(B, A, C, 24), dots(A, B, C), ...[[A, "A"], [B, "B"], [C, "C"]].map(([p, name]) => label(p, name, sub(p, O), 13)));
  }
  {
    const c = [130, 72], r = 58, A = on(c, r, 270), B = on(c, r, 34);
    figures["tangent-chord"] = draw(circle(c, r), line([28, A[1]], [232, A[1]]), line(A, B), angle(A, [232, A[1]], B, 26), dots(A, B), label(A, "A", [0, 1], 13), label(B, "B", sub(B, c), 13));
  }
  {
    const y = 140, R = 56, r = 27, P = [76, y - R], Q = [204, y - r], S = [76, y], T = [204, y];
    figures["outer-tangent"] = draw(circle(P, R), circle(Q, r), line(P, Q, "sf-dash"), line(P, S, "sf-thin"), line(Q, T, "sf-thin"), line([20, y], [246, y]), line(S, T, "sf-blue"), dots(P, Q, S, T), beside(P, S, "R", 1), beside(Q, T, "r", 1, .5, 11), beside(P, Q, "d", 1, .66, 12));
  }
  {
    const R = 48, r = 27, P = [66, 66], Q = [204, 104], u = unit(sub(Q, P)), w = turn(u, Math.acos((R + r) / len(sub(Q, P)))), S = add(P, mul(w, R)), T = add(Q, mul(w, -r));
    figures["inner-tangent"] = draw(circle(P, R), circle(Q, r), line(P, Q, "sf-dash"), line(P, S, "sf-thin"), line(Q, T, "sf-thin"), line(lerp(S, T, -.28), lerp(S, T, 1.28)), line(S, T, "sf-blue"), dots(P, Q, S, T), beside(P, S, "R", 1, .55), beside(Q, T, "r", -1, .5, 11), beside(P, Q, "d", 1, .42, 12));
  }
  {
    const [A, B] = [40, 140].map(d => on(O, R, d)), M = lerp(A, B, .5);
    figures.chord = draw(ring, line(A, B, "sf-blue"), line(O, M, "sf-dash"), line(O, A, "sf-thin"), square(M, O, B), dots(O, A, B), beside(O, M, "d", 1, .45, 11), beside(O, A, "r", -1, .55, 13));
  }
  {
    const [A, B] = [38, 142].map(d => on(O, R, d));
    figures.segment = draw(`<path class="sf-area" d="M${at(A)}A${R} ${R} 0 0 0 ${at(B)}Z"/>`, ring, line(A, B, "sf-blue"), line(O, A, "sf-thin"), line(O, B, "sf-thin"), angle(O, A, B, 13, "sf-thin"), dots(O), label(O, "θ", [0, -1], 23), beside(O, A, "r", -1, .6, 13));
  }
  {
    const q = [118, 206, 322, 48].map(d => on(O, R, d));
    figures.ptolemy = draw(ring, shape(q), line(q[0], q[2], "sf-blue"), line(q[1], q[3], "sf-blue"), dots(...q), ...q.map((p, i) => label(p, "ABCD"[i], sub(p, O), 13)));
    // Four tangents: the corner between the points of contact at x and y is r / cos((x - y) / 2) away.
    const c = [126, 84], r = 44, touch = [128, 212, 292, 398], corner = touch.map((x, i) => { const y = i ? touch[i - 1] : touch[3] - 360; return on(c, r / Math.cos((x - y) / 2 * RAD), (x + y) / 2); });
    figures.pitot = draw(circle(c, r), shape(corner), dots(...touch.map(d => on(c, r, d))), corners(corner, "ABCD"));
  }

  // ---------- Quiz questions ----------
  {
    // Two circles of radius R on a line, and the small one between them, whose radius is R / 4.
    const R = 56, y = 138, x = 130, P = [x - R, y - R], Q = [x + R, y - R], S = add(P, [-R * .8, -R * .6]), T = add(Q, [R * .8, -R * .6]);
    figures["gap-circles"] = draw(line([8, y], [252, y]), circle(P, R), circle(Q, R), circle([x, y - R / 4], R / 4, "sf-blue"), line(P, S, "sf-thin"), line(Q, T, "sf-thin"), dots(P, Q), beside(P, S, "1", 1, .5, 12), beside(Q, T, "1", 1, .5, 12));
  }
  {
    const O = [66, 146], R = 132, r = R / (1 + Math.SQRT2);
    figures["quarter-circle"] = draw(`<path d="M${at(O)}L${at([O[0] + R, O[1]])}A${R} ${R} 0 0 0 ${at([O[0], O[1] - R])}Z"/>`, circle([O[0] + r, O[1] - r], r, "sf-blue"), beside(O, [O[0], O[1] - R], "1", -1, .5, 13));
  }
  {
    // The pieces of the hypotenuse are 4 and 9, so the altitude is 6 on the same scale.
    const k = 208 / 13, A = [26, 134], B = [234, 134], F = [26 + 4 * k, 134], C = [F[0], 134 - 6 * k];
    figures.altitude = draw(shape([A, B, C]), line(C, F, "sf-blue"), square(F, C, B), square(C, A, B, 11), beside(A, F, "4", -1), beside(F, B, "9", -1));
  }
  {
    const c = [130, 86], tips = [90, 234, 18, 162, 306].map(d => on(c, 72, d));
    figures.star = draw(shape(tips), angle(tips[0], tips[1], tips[4], 22));
  }
  const grid = size => {
    const step = 128 / size, x = 66, y = 16, lines = [...Array(size + 1)].map((_, i) => line([x + i * step, y], [x + i * step, y + 128]) + line([x, y + i * step], [x + 128, y + i * step])).join("");
    return draw(lines, circle([x, y + 128], 5, "sf-spot"), circle([x + 128, y], 5, "sf-spot"));
  };
  figures["grid-3"] = grid(3); figures["grid-4"] = grid(4);
  {
    const s = 88, a = [66, 52], back = [40, -34], p = (x, y, z) => [a[0] + x * s + z * back[0], a[1] + y * s + z * back[1]];
    figures.cube = draw(line(p(0, 1, 0), p(0, 1, 1), "sf-dash"), line(p(0, 1, 1), p(1, 1, 1), "sf-dash"), line(p(0, 1, 1), p(0, 0, 1), "sf-dash"), shape([p(0, 0, 0), p(1, 0, 0), p(1, 1, 0), p(0, 1, 0)]),
      line(p(0, 0, 0), p(0, 0, 1)), line(p(0, 0, 1), p(1, 0, 1)), line(p(1, 0, 1), p(1, 0, 0)), line(p(1, 0, 1), p(1, 1, 1)), line(p(1, 1, 1), p(1, 1, 0)), circle(p(0, 1, 0), 5, "sf-spot"), circle(p(1, 0, 1), 5, "sf-spot"));
  }
  return figures;
})();
