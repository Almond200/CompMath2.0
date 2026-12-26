// The drawings on the Learn page's flashcards and quiz questions. A card or question in js/data/study-sets.js names
// one with `fig`. Every point is computed from the construction, and nothing in a drawing gives the answer away: no
// formula, no marked size that is asked for. Black lines are what the question gives, and blue is what it is about.
// The sizes are pixels: a drawing is shown at its own size, or smaller where there is less room.
window.MATH_STUDY_FIGURES = (() => {
  const add = (p, q) => [p[0] + q[0], p[1] + q[1]], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], mul = (p, k) => [p[0] * k, p[1] * k];
  const lerp = (p, q, t) => add(p, mul(sub(q, p), t)), len = p => Math.hypot(p[0], p[1]), n = x => +x.toFixed(1);
  // Where the lines pq and rs meet.
  const meet = (p, q, r, s) => {
    const a = sub(q, p), b = sub(s, r), c = sub(r, p);
    return add(p, mul(a, (c[0] * b[1] - c[1] * b[0]) / (a[0] * b[1] - a[1] * b[0])));
  };
  const line = (p, q, kind = "") => `<path class="${kind}" d="M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}"/>`;
  const shape = (...points) => `<path d="M${points.map(p => `${n(p[0])} ${n(p[1])}`).join("L")}Z"/>`;
  const circle = (c, r, kind = "") => `<circle class="${kind}" cx="${n(c[0])}" cy="${n(c[1])}" r="${n(r)}"/>`;
  const dot = p => circle(p, 3, "sf-dot");
  // A letter beside p, `far` pixels away in the direction of `way`.
  const label = (p, text, way, far = 14) => { const [x, y] = add(p, mul(way, far / len(way))); return `<text${/^\d/.test(text) ? ' class="sf-number"' : ""} x="${n(x)}" y="${n(y)}">${text}</text>`; };
  const draw = (width, height, ...parts) => `<svg class="sf" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true" focusable="false">${parts.join("")}</svg>`;

  const figures = {};
  {
    const A = [96, 20], B = [18, 144], C = [222, 144], P = add(add(mul(A, .3), mul(B, .36)), mul(C, .34));
    const D = meet(A, P, B, C), E = meet(B, P, C, A), F = meet(C, P, A, B);
    figures.ceva = draw(240, 168, shape(A, B, C), line(A, D, "sf-blue"), line(B, E, "sf-blue"), line(C, F, "sf-blue"), dot(D), dot(E), dot(F),
      label(A, "A", [0, -1], 11), label(B, "B", [-1, .5], 13), label(C, "C", [1, .5], 13), label(D, "D", [0, 1]), label(E, "E", [1, -.7]), label(F, "F", [-1, -.6]));
  }
  {
    // Two circles of radius R on a line, and the small one between them: its center is r above the line, and r = R/4.
    const R = 58, y = 126, x = 130;
    figures["gap-circles"] = draw(260, 138, line([6, y], [254, y]), circle([x - R, y - R], R), circle([x + R, y - R], R), circle([x, y - R / 4], R / 4, "sf-blue"),
      line([x - R, y - R], [x - R - R * .8, y - R - R * .6], "sf-thin"), line([x + R, y - R], [x + R + R * .8, y - R - R * .6], "sf-thin"), dot([x - R, y - R]), dot([x + R, y - R]),
      label([x - R - R * .4, y - R - R * .3], "1", [.6, -.8], 13), label([x + R + R * .4, y - R - R * .3], "1", [-.6, -.8], 13));
  }
  return figures;
})();
