#!/usr/bin/env node
// Checks the Learn page's quizzes and flashcards (js/data/study-sets.js) by computing them again.
//   node tools/check-study-sets.cjs
// Every quiz question: the first answer is right, the other three are wrong, and all four differ. A new question needs its
// value in VALUES below, in the same order as the data. Every flashcard: its reference card exists. The flashcards'
// formulas and the numbers quoted in the explanations are tried on examples here, so a new or changed one needs a line too.
const fs = require("fs"), path = require("path"), root = path.dirname(__dirname);
global.window = {};
require(path.join(root, "js/data/study-sets.js"));
const { quizzes, packs } = window.MATH_STUDY_SETS;
const s = d => Math.sin(d * Math.PI / 180), c = d => Math.cos(d * Math.PI / 180), t = d => Math.tan(d * Math.PI / 180);
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const f = n => n ? n * f(n - 1) : 1, C = (n, k) => f(n) / f(k) / f(n - k), D = n => n === 0 ? 1 : n === 1 ? 0 : (n - 1) * (D(n - 1) + D(n - 2));
let bad = 0;
const fail = (...what) => { bad++; console.log("WRONG", ...what); };
const eq = (a, b, label) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a)) || fail(label, a, b);

// The value of each question in order. "prime", "not prime" and a function ask which answer fits.
const sum = (from, to, term) => { let total = 0; for (let k = from; k <= to; k++) total += term(k); return total; };
const heron = (a, b, e) => { const h = (a + b + e) / 2; return Math.sqrt(h * (h - a) * (h - b) * (h - e)); };
const orders = word => word.length < 2 ? [word] : [...word].flatMap((x, i) => orders(word.slice(0, i) + word.slice(i + 1)).map(rest => x + rest));
const dice = fits => sum(1, 6, a => sum(1, 6, b => fits(a, b) ? 1 : 0)) / 36;
const coins = (n, fits) => sum(0, 2 ** n - 1, m => fits(m.toString(2).replace(/0/g, "").length) ? 1 : 0) / 2 ** n;
const triples = n => sum(0, n, a => sum(0, n - a, () => 1));
const rad = Math.PI / 180;
const VALUES = {
  "trig-values": [s(30), c(36), t(60), s(15), c(120), t(15), s(18), c(45), s(75), t(150)],
  "right-triangles": [Math.hypot(5,12), Math.hypot(8,15), Math.sqrt(3), Math.hypot(7,24), Math.SQRT1_2, Math.hypot(20,21), Math.sqrt(3)/2, Math.hypot(9,40), Math.sqrt(37*37-144), Math.SQRT2],
  "squares-and-powers": [17**2, 2**10, 7**3, 23**2, 3**5, 6**3, 19**2, 9**3, 29**2, 11**3],
  "primes-and-factors": ["prime", "not prime", "prime", [...Array(100).keys()].filter(isPrime).length, "prime", 1001, "not prime", "not prime", 111, 323],
  "counting-numbers": [f(6), C(6,3), C(8,4), D(4), C(8,4)/5, C(10,5), f(7), D(5), C(9,3), 8*5/2],
  "fractions-as-decimals": [3/8, 1/7, 1/11, 5/6, 1/16, 7/8, 2/9, 1/12, 1/40, 5/8],
  "radians": [60*rad, 135*rad, 5*Math.PI/6/rad, 36*rad, Math.sin(Math.PI/3), Math.cos(Math.PI), Math.tan(Math.PI/4), Math.PI/12/rad, Math.cos(2*Math.PI/3), Math.sin(3*Math.PI/2)],
  "exponents-and-logs": [Math.log2(64), Math.cbrt(8)**2, Math.log(1/9)/Math.log(3), 4**-0.5, Math.log(8)/Math.log(4), Math.cbrt(27)**4, Math.log10(0.001), 9**1.5, Math.log(1), Math.log2(3)*Math.log(8)/Math.log(3)],
  "polygons": [180-360/5, 180-360/8, 360/12, 180*4, 6*3/2, 10*7/2, 360/(180-144), 180-360/9, 360, 180/5],
  "divisibility": [x=>x%9===0, x=>x%11===0, x=>x%8===0, Number(7n**100n%10n), Number(2n**50n%10n), Number(3n**23n%10n), x=>![...Array(10).keys()].some(n=>n*n%10===x), 1234567%9, [1,9,25,49,81].every(n=>n%8===1)?1:NaN, 2**10%7],
  "dice-coins-and-cards": [dice((a,b)=>a+b===7), dice((a,b)=>a+b===10), coins(3,h=>h===2), coins(4,h=>h>0), dice((a,b)=>a===6||b===6), 12/52, 12/51, sum(1,2000,k=>k*(5/6)**(k-1)/6), sum(1,6,k=>k)/6, dice((a,b)=>a*b%2===1)],
  "famous-shapes": [heron(13,14,15), heron(2,2,2), heron(3,4,5)/6, 6*8*10/4/heron(6,8,10), 6*heron(1,1,1), heron(5,5,6), Math.hypot(1,1,1), (2/Math.SQRT2)**2, 2*s(54), heron(2*s(60),2*s(60),2*s(60))],
  "sums": [sum(1,20,k=>k), sum(1,100,k=>k), sum(1,10,k=>2*k-1), sum(1,10,k=>2*k), sum(1,10,k=>k*k), sum(1,5,k=>k**3), sum(0,9,k=>2**k), sum(1,60,k=>2**-k), sum(0,60,k=>3**-k), sum(1,9,k=>1/k/(k+1))],
  "counting-classics": [new Set(orders("BANANA")).size, f(4), 2**5, C(10,2), C(6,3), sum(1,8,k=>k*k), C(4,2)**2, 999-100+1, triples(5), C(8,2)*C(6,2)*C(4,2)/f(4)]
};
// The number an answer's LaTeX stands for.
function valueOf(tex) {
  const repeating = tex.match(/^(\d*)\.(\d*)\\overline\{?(\d+)\}?$/);
  if (repeating) {
    const [, whole, start, block] = repeating;
    return +(whole + "." + (start || "0")) + +block / (10 ** block.length - 1) / 10 ** start.length;
  }
  const part = String.raw`(\{[^{}]*\}|\d)`;
  return eval(tex.replace(/\^\\circ/g, "").replace(new RegExp(String.raw`\\frac${part}${part}`, "g"), (m, top, bottom) => `((${top})/(${bottom}))`)
    .replace(/[{}]/g, "").replace(/\\cdot/g, "*").replace(/(\d)\\(?=sqrt|pi)/g, "$1*\\").replace(/\\sqrt(\d)/g, "Math.sqrt($1)").replace(/\\pi/g, "Math.PI"));
}
let questions = 0;
packs.forEach(pack => { if (!pack.teaches) fail(pack.id, "has no `teaches`, which ends the sentence under its list of formulas"); });
const drawings = [...quizzes, ...packs].map(({ art }) => art.join("|"));
drawings.forEach((art, i) => { if (drawings.indexOf(art) !== i) fail([...quizzes, ...packs][i].id, "has the drawing of another set"); });
for (const quiz of quizzes) {
  if (VALUES[quiz.id]?.length !== quiz.items.length) { fail(quiz.id, "needs one value for each question"); continue; }
  quiz.items.forEach(({ q, a }, i) => {
    questions++;
    const want = VALUES[quiz.id][i], got = a.map(valueOf);
    if (a.length !== 4 || got.some(x => !Number.isFinite(x)) || new Set(got.map(x => x.toFixed(9))).size !== 4) fail(quiz.id, q, "needs four different answers", got);
    const right = typeof want === "string" ? got.map(x => isPrime(x) === (want === "prime")) : typeof want === "function" ? got.map(want) : got.map(x => Math.abs(x - want) < 1e-9);
    if (right.join() !== "true,false,false,false") fail(quiz.id, q, got, want);
  });
}
const sources = ["geometry", "algebra", "number-theory", "counting"].map(name => fs.readFileSync(path.join(root, "js/data", name + ".js"), "utf8")).join("\n");
for (const pack of packs) for (const { name, card } of pack.items) if (!sources.includes(`id: "${card}"`)) fail(pack.id, name, "no reference card", card);

// The flashcards' formulas, each tried on one example.
{
  const a = 7, b = 8, e = 11, half = (a + b + e) / 2, area = Math.sqrt(half * (half - a) * (half - b) * (half - e));
  const angle = Math.acos((a * a + b * b - e * e) / (2 * a * b)), R = e / 2 / Math.sin(angle);
  eq(area, a * b * Math.sin(angle) / 2, "sine area");
  eq(area, a * b * e / 4 / R, "area from the circumradius");
  // The triangle in coordinates: side e on the x-axis from (0, 0), and the incenter and an excenter from it.
  const x = (e * e + b * b - a * a) / (2 * e), y = Math.sqrt(b * b - x * x);
  eq(area, Math.abs(e * y - x * 0) / 2, "shoelace");
  eq(area, e * y / (a + b + e) * half, "area from the inradius");
  eq(area, Math.abs(e * y / (-a + b + e)) * (half - a), "area from an exradius");
  eq(Math.sqrt(3) / 4 * 25, .5 * 5 * 5 * s(60), "equilateral triangle");
  const points = [0, 50, 130, 250].map(d => [c(d), s(d)]), side = (i, j) => Math.hypot(points[i][0] - points[j][0], points[i][1] - points[j][1]);
  const sides = [side(0, 1), side(1, 2), side(2, 3), side(3, 0)], h = sides.reduce((p, q) => p + q) / 2;
  const twice = points.reduce((sum, p, i) => { const q = points[(i + 1) % 4]; return sum + p[0] * q[1] - q[0] * p[1]; }, 0);
  eq(Math.abs(twice) / 2, Math.sqrt(sides.reduce((p, q) => p * (h - q), 1)), "Brahmagupta");
}
{
  const a = 3, b = 5, k = -7, r = 2, q = -9;   // r and q are the roots of 4x^2 + 28x - 72
  eq(a ** 3 + b ** 3, (a + b) * (a * a - a * b + b * b), "sum of two cubes");
  eq(a ** 3 - b ** 3, (a - b) * (a * a + a * b + b * b), "difference of two cubes");
  eq((a + b + k) ** 2, a * a + b * b + k * k + 2 * (a * b + b * k + k * a), "square of a sum");
  eq(a ** 3 + b ** 3 + k ** 3 - 3 * a * b * k, (a + b + k) * (a * a + b * b + k * k - a * b - b * k - k * a), "three cubes");
  eq(a ** 4 + 4 * b ** 4, (a * a + 2 * a * b + 2 * b * b) * (a * a - 2 * a * b + 2 * b * b), "Sophie Germain");
  for (const z of [r, q]) eq(4 * z * z + 28 * z - 72, 0, "Vieta's roots");
  eq(r + q, -28 / 4, "Vieta, sum"); eq(r * q, -72 / 4, "Vieta, product");
  let squares = 0, cubes = 0;
  for (let i = 1; i <= 9; i++) { squares += i * i; cubes += i ** 3; }
  eq(squares, 9 * 10 * 19 / 6, "sum of the first squares"); eq(cubes, (9 * 10 / 2) ** 2, "sum of the first cubes");
}
{
  const upTo = n => [...Array(n)].map((_, i) => i + 1), divisors = n => upTo(n).filter(i => n % i === 0), gcd = (x, y) => y ? gcd(y, x % y) : x;
  eq(divisors(2 ** 3 * 3 ** 2 * 5).length, 4 * 3 * 2, "number of divisors");
  eq(divisors(72).reduce((x, y) => x + y), (2 ** 4 - 1) / 1 * (3 ** 3 - 1) / 2, "sum of divisors");
  eq(divisors(72).reduce((x, y) => x * y), 72 ** (divisors(72).length / 2), "product of divisors");
  eq(upTo(360).filter(i => gcd(i, 360) === 1).length, 360 * (1 / 2) * (2 / 3) * (4 / 5), "totient");
  eq(gcd(12, 18) * upTo(216).find(i => i % 12 === 0 && i % 18 === 0), 12 * 18, "gcd times lcm");
  eq(3 ** 6 % 7, 1, "Fermat"); eq(f(6) % 7, 6, "Wilson");
  eq(upTo(60).reduce((sum, i) => { while (i % 5 === 0) { sum++; i /= 5; } return sum; }, 0), 12 + 2, "Legendre");
}
{
  let all = 0, positive = 0;
  for (let a = 0; a <= 7; a++) for (let b = 0; a + b <= 7; b++) { all++; if (a && b && 7 - a - b) positive++; }
  eq(all, C(9, 2), "stars and bars"); eq(positive, C(6, 2), "stars and bars, at least one each");
  eq(C(6, 2) + C(6, 3), C(7, 3), "Pascal");
  eq([2, 3, 4, 5, 6, 7, 8].reduce((sum, i) => sum + C(i, 2), 0), C(9, 3), "hockey stick");
  eq([0, 1, 2, 3].reduce((sum, i) => sum + C(4, i) * C(5, 3 - i), 0), C(9, 3), "Vandermonde");
  eq(new Set(orders("aaabbc")).size, f(6) / (f(3) * f(2) * f(1)), "arrangements with repeats");
  eq(orders("abcde").filter(x => x[0] === "a").length, f(4), "around a circle");
}
{
  const a = .7, b = .4, S = Math.sin, K = Math.cos, T = Math.tan;
  eq(S(a + b), S(a) * K(b) + K(a) * S(b), "sine of a sum"); eq(K(a + b), K(a) * K(b) - S(a) * S(b), "cosine of a sum");
  eq(S(a - b), S(a) * K(b) - K(a) * S(b), "sine of a difference"); eq(K(a - b), K(a) * K(b) + S(a) * S(b), "cosine of a difference");
  eq(T(a + b), (T(a) + T(b)) / (1 - T(a) * T(b)), "tangent of a sum"); eq(T(a - b), (T(a) - T(b)) / (1 + T(a) * T(b)), "tangent of a difference");
  eq(S(2 * a), 2 * S(a) * K(a), "sine of a double angle");
  for (const x of [2 * K(a) ** 2 - 1, K(a) ** 2 - S(a) ** 2, 1 - 2 * S(a) ** 2]) eq(K(2 * a), x, "cosine of a double angle");
  eq(S(a / 2) ** 2, (1 - K(a)) / 2, "half angle"); eq(K(a / 2) ** 2, (1 + K(a)) / 2, "half angle, cosine");
  eq(S(3 * a), 3 * S(a) - 4 * S(a) ** 3, "triple angle"); eq(K(3 * a), 4 * K(a) ** 3 - 3 * K(a), "triple angle, cosine");
  eq(2 * S(a) * K(b), S(a + b) + S(a - b), "product to sum");
}
{
  // A circle of radius 5 around (0, 0). A line through P at angle t meets it at the distances x with x^2 + 2x(P . u) + P^2 - 25 = 0.
  const R = 5, meet = (px, t) => { const m = px * c(t), root = Math.sqrt(m * m - px * px + R * R); return [-m - root, -m + root]; };
  const at = (px, t, x) => Math.atan2(x * s(t), px + x * c(t)) / rad, turn = x => ((x % 360) + 360) % 360;
  const [a, b] = meet(3, 20), [p, q] = meet(3, 75);
  eq(a * b, p * q, "power of a point"); eq(Math.abs(a * b), R * R - 9, "power of a point, inside");
  const [near, far] = meet(-13, 10), [near2, far2] = meet(-13, -15);
  eq(near * far, 13 * 13 - R * R, "tangent and secant");
  eq(55, (turn(at(3, 75, q) - at(3, 20, b)) + turn(at(3, 75, p) - at(3, 20, a))) / 2, "angle inside a circle");
  eq(25, (turn(at(-13, 10, far) - at(-13, -15, far2)) - turn(at(-13, -15, near2) - at(-13, 10, near))) / 2, "angle outside a circle");
  const on = t => [R * c(t), R * s(t)], [A, B, C3] = [on(20), on(200), on(110)], v = (m, n) => [m[0] - n[0], m[1] - n[1]];
  const angle = (m, n, k) => { const u = v(m, n), w = v(k, n); return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) / rad; };
  eq(angle(A, B, C3), 90 / 2, "inscribed angle");
  eq(2 * R * s(40), 2 * Math.sqrt(R * R - (R * c(40)) ** 2), "length of a chord");
  // Circles of radius 5 at (0, 0) and 2 at (10, 0): the outer tangent touches both at the same angle t with cos t = 3/10, the inner one at cos t = 7/10.
  const outer = Math.acos(.3) / rad, inner = Math.acos(.7) / rad;
  eq(Math.hypot(5 * c(outer) - 10 - 2 * c(outer), 3 * s(outer)), Math.sqrt(100 - 3 * 3), "common outer tangent");
  eq(Math.hypot(5 * c(inner) - 10 + 2 * c(inner), 7 * s(inner)), Math.sqrt(100 - 7 * 7), "common inner tangent");
  eq(Math.PI * 9 * 80 / 360, 9 * 80 * rad / 2, "sector");
}
{
  const L = (b, x) => Math.log(x) / Math.log(b), b = 3, x = 7, y = 5;
  eq(L(b, x * y), L(b, x) + L(b, y), "log of a product"); eq(L(b, x / y), L(b, x) - L(b, y), "log of a quotient"); eq(L(b, x ** 4), 4 * L(b, x), "log of a power");
  eq(L(b, x), Math.log2(x) / Math.log2(b), "change of base"); eq(L(b, x) * L(x, b), 1, "base and number swapped"); eq(L(b, x) * L(x, y), L(b, y), "chain of logs");
  eq(L(b ** 2, x ** 5), 5 / 2 * L(b, x), "powers in both places"); eq(2 ** L(b, x), x ** L(b, 2), "exponent and log swapped");
}
{
  eq(coins(5, h => h > 0), 1 - 1 / 32, "at least once"); eq(dice((a, b) => a === 6 || b === 6), 1 / 6 + 1 / 6 - 1 / 36, "one or the other");
  // Two dice: A is "the sum is 8", B is "the first is even".
  const A = dice((a, b) => a + b === 8), B = dice(a => a % 2 === 0), both = dice((a, b) => a + b === 8 && a % 2 === 0);
  const given = (top, whole) => { let n = 0, m = 0; for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) if (whole(a, b)) { m++; if (top(a, b)) n++; } return n / m; };
  const AgivenB = given((a, b) => a + b === 8, a => a % 2 === 0), BgivenA = given(a => a % 2 === 0, (a, b) => a + b === 8);
  eq(AgivenB, both / B, "conditional probability"); eq(AgivenB, BgivenA * A / B, "Bayes");
  eq(coins(6, h => h === 2), C(6, 2) * .5 ** 2 * .5 ** 4, "exactly k successes");
  eq(sum(1, 6, a => sum(1, 6, b => Math.max(a, b) + a)) / 36, sum(1, 6, a => sum(1, 6, b => Math.max(a, b))) / 36 + 3.5, "linearity");
  eq(sum(1, 3000, k => k * .2 * .8 ** (k - 1)), 1 / .2, "waiting for a success");
}
{
  // The triangle A (1, 7), B (0, 0), C (9, 0) in coordinates.
  const A = [1, 7], B = [0, 0], Q = [9, 0], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), a = d(B, Q), b = d(A, Q), e = d(A, B);
  const cosA = (b * b + e * e - a * a) / (2 * b * e), angleA = Math.acos(((B[0] - 1) * (Q[0] - 1) + 49) / (b * e)), R = a * b * e / 4 / (a * 7 / 2), r = a * 7 / (a + b + e);
  eq(a / Math.sin(angleA), 2 * R, "law of sines"); eq(Math.cos(angleA), cosA, "law of cosines");
  const I = [(a * 1 + e * 9) / (a + b + e), a * 7 / (a + b + e)], x = 1 + (I[0] - 1) * 7 / (7 - I[1]), D = [x, 0];
  eq(d(B, D) / d(D, Q), e / b, "angle bisector theorem");
  eq(b * b * 4 + e * e * 5, a * (d(A, [4, 0]) ** 2 + 4 * 5), "Stewart");
  // The cevians through (3, 2): D on BC, E on CA and F on AB.
  const hit = (p, u, q, w) => { const k = u[0] - p[0], l = u[1] - p[1], m = w[0] - q[0], n = w[1] - q[1], z = ((q[0] - p[0]) * n - (q[1] - p[1]) * m) / (k * n - l * m); return [p[0] + z * k, p[1] + z * l]; };
  const P = [3, 2], X = hit(A, P, B, Q), Y = hit(B, P, Q, A), Z = hit(Q, P, A, B);
  eq(d(A, Z) / d(Z, B) * d(B, X) / d(X, Q) * d(Q, Y) / d(Y, A), 1, "Ceva");
  const G = [10 / 3, 7 / 3]; eq(d(A, G) / d(G, [4.5, 0]), 2, "centroid");
  const O = [4.5, (1 + 49 - 9) / 14]; eq(d(O, A), R, "circumcenter"); eq(d(O, I) ** 2, R * (R - 2 * r), "Euler's distance");
  const BIC = Math.acos(((B[0] - I[0]) * (Q[0] - I[0]) + I[1] ** 2) / d(B, I) / d(Q, I)); eq(BIC, Math.PI / 2 + angleA / 2, "angle at the incenter");
}
{
  // Volumes and surfaces as sums of many thin slices.
  const slices = (from, to, area) => { const n = 20000, w = (to - from) / n; return sum(0, n - 1, k => area(from + (k + .5) * w) * w); }, near = (a, b, label) => Math.abs(a - b) < 1e-4 * b || fail(label, a, b);
  near(slices(0, 6, z => 10 * (1 - z / 6) ** 2), 10 * 6 / 3, "pyramid and cone"); near(slices(-3, 3, z => Math.PI * (9 - z * z)), 4 / 3 * Math.PI * 27, "volume of a sphere");
  near(slices(-3, 3, () => 2 * Math.PI * 3), 4 * Math.PI * 9, "surface of a sphere"); near(slices(0, 5, l => 2 * Math.PI * 3 * l / 5), Math.PI * 3 * 5, "side of a cone");
  near(slices(0, 6, z => (4 - z / 3) ** 2), 6 / 3 * (16 + 4 + Math.sqrt(16 * 4)), "frustum"); eq(Math.hypot(2, 3, 6), 7, "diagonal of a box");
  // The corners (1,1,1), (1,-1,-1), (-1,1,-1), (-1,-1,1) of a cube form a regular tetrahedron with edge 2 sqrt 2 and volume 8/3.
  eq((2 * Math.SQRT2) ** 3 * Math.SQRT2 / 12, 8 / 3, "regular tetrahedron"); eq(2 * Math.SQRT2 * Math.sqrt(6) / 3, 4 / Math.sqrt(3), "height of a tetrahedron");
  for (const [V, E, F] of [[4, 6, 4], [8, 12, 6], [6, 12, 8], [20, 30, 12], [12, 30, 20]]) eq(V - E + F, 2, "Euler's polyhedron formula");
}
{
  const a = 5, d = 3, n = 8, r = .6, terms = [...Array(n)].map((_, i) => a + i * d), powers = [...Array(n)].map((_, i) => a * r ** i), add = list => list.reduce((x, y) => x + y);
  eq(terms[n - 1], a + (n - 1) * d, "arithmetic term"); eq(add(terms), n * (a + terms[n - 1]) / 2, "arithmetic sum");
  eq(powers[n - 1], a * r ** (n - 1), "geometric term"); eq(add(powers), a * (1 - r ** n) / (1 - r), "finite geometric sum"); eq(sum(0, 200, k => a * r ** k), a / (1 - r), "infinite geometric sum");
  eq(sum(1, 30, k => k), C(31, 2), "triangular numbers"); eq(sum(1, 30, k => 2 * k - 1), 900, "sum of odd numbers"); eq(sum(1, 300, k => k * r ** k), r / (1 - r) ** 2, "growing coefficients");
}
{
  const range = [...Array(41)].map((_, i) => i - 20), gcd = (x, y) => y ? gcd(y, x % y) : x;
  eq(7 ** 4 % 10, 1, "Euler's theorem");   // phi(10) = 4
  eq(Math.min(...range.flatMap(x => range.map(y => 12 * x + 18 * y)).filter(v => v > 0)), gcd(12, 18), "Bezout");
  const no = [...Array(100).keys()].filter(v => !range.some(x => x >= 0 && v - 6 * x >= 0 && (v - 6 * x) % 11 === 0));
  eq(Math.max(...no), 6 * 11 - 6 - 11, "Chicken McNugget"); eq(no.length, 5 * 10 / 2, "Chicken McNugget, how many");
  const digits = [...String(918273645)].map(Number).reverse(); eq(918273645 % 9, digits.reduce((x, y) => x + y) % 9, "digits and 9");
  eq(((digits.reduce((x, y, i) => x + (i % 2 ? -y : y), 0) - 918273645) % 11 + 11) % 11, 0, "digits and 11");
  eq([...Array(100)].filter((_, i) => (i + 1) % 7 === 0).length, Math.floor(100 / 7), "counting multiples");
  const v3 = m => { let n = 0; while (m % 3n === 0n) { m /= 3n; n++; } return n; }; eq(v3(7n ** 18n - 4n ** 18n), 1 + 2, "lifting the exponent");
  for (const n of [1, 7, 8, 63, 64, 1000]) eq(n.toString(8).length, Math.floor(Math.log(n) / Math.log(8) + 1e-12) + 1, "number of digits");
}
// The numbers quoted in the quizzes' explanations.
for (const [a, b] of [[87, 3*29], [93, 3*31], [51, 3*17], [57, 3*19], [111, 3*37], [117, 9*13], [119, 7*17], [1023, 3*11*31], [2**10-1, 1023], [143, 144-1], [133, 7*19], [323, 18*18-1], [C(8, 3), 56], [C(10, 4), 210], [C(9, 4), 126], [f(8), 40320], [400-39, 361], [900-59, 841], [27*27, 729], [3**6, 729], [C(8, 2), 28], [24*24, 576], [14*14, 196], [s(15).toFixed(2), .26], [s(75).toFixed(2), .97], [t(15)*t(75), 1], [c(36), (1+Math.sqrt(5))/4], [c(72), (Math.sqrt(5) - 1)/4], [2+8+5+3, 18], [2-7+2-8, -11], [136, 8*17], [1+2+3+4+5+6+7, 28], [28%9, 1], [heron(13, 14, 15)*2/14, 12], [heron(5, 5, 6)*2/6, 4], [(6+8-10)/2, 2], [2*s(60), Math.sqrt(3)], [sum(1, 9, k => k*k), 285], [C(7, 2), 21], [C(4, 2), 6], [sum(1, 3, k => k*k), 14], [C(8, 2)*C(6, 2)*C(4, 2), 2520], [7*5*3, 105], [180-108, 72]]) eq(+a, b, "explanation");
console.log(bad ? `${bad} wrong` : `OK - ${questions} quiz questions and ${packs.reduce((n, pack) => n + pack.items.length, 0)} flashcards checked`);
process.exit(bad ? 1 : 0);
