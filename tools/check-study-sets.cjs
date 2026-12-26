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

// The value of each question in order; "prime" and "not prime" ask which answer is one.
const VALUES = {
  "trig-values": [s(30), c(36), t(60), s(15), c(120), t(15), s(18), c(45), s(75), t(150)],
  "right-triangles": [Math.hypot(5,12), Math.hypot(8,15), Math.sqrt(3), Math.hypot(7,24), Math.SQRT1_2, Math.hypot(20,21), Math.sqrt(3)/2, Math.hypot(9,40), Math.sqrt(37*37-144), Math.SQRT2],
  "squares-and-powers": [17**2, 2**10, 7**3, 23**2, 3**5, 6**3, 19**2, 9**3, 29**2, 11**3],
  "fractions-as-decimals": [3/8, 1/7, 1/11, 5/6, 1/16, 7/8, 2/9, 1/12, 1/40, 5/8],
  "primes-and-factors": ["prime", "not prime", "prime", [...Array(100).keys()].filter(isPrime).length, "prime", 1001, "not prime", "not prime", 111, 323],
  "counting-numbers": [f(6), C(6,3), C(8,4), D(4), C(8,4)/5, C(10,5), f(7), D(5), C(9,3), 8*5/2]
};
// The number an answer's LaTeX stands for.
function valueOf(tex) {
  const repeating = tex.match(/^(\d*)\.(\d*)\\overline\{?(\d+)\}?$/);
  if (repeating) {
    const [, whole, start, block] = repeating;
    return +(whole + "." + (start || "0")) + +block / (10 ** block.length - 1) / 10 ** start.length;
  }
  return eval(tex.replace(/\\sqrt(\d)/g, "Math.sqrt($1)").replace(/\\frac(\d)(\d)/g, "($1)/($2)").replace(/\\frac\{([^{}]*)\}(\d)/g, "(($1)/$2)").replace(/\\cdot/g, "*"));
}
let questions = 0;
for (const quiz of quizzes) {
  if (VALUES[quiz.id]?.length !== quiz.items.length) { fail(quiz.id, "needs one value for each question"); continue; }
  quiz.items.forEach(({ q, a }, i) => {
    questions++;
    const want = VALUES[quiz.id][i], got = a.map(valueOf);
    if (a.length !== 4 || got.some(x => !Number.isFinite(x)) || new Set(got.map(x => x.toFixed(9))).size !== 4) fail(quiz.id, q, "needs four different answers", got);
    const right = typeof want === "string" ? got.map(x => isPrime(x) === (want === "prime")) : got.map(x => Math.abs(x - want) < 1e-9);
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
  const orders = word => word.length < 2 ? [word] : [...word].flatMap((x, i) => orders(word.slice(0, i) + word.slice(i + 1)).map(rest => x + rest));
  eq(new Set(orders("aaabbc")).size, f(6) / (f(3) * f(2) * f(1)), "arrangements with repeats");
  eq(orders("abcde").filter(x => x[0] === "a").length, f(4), "around a circle");
}
// The numbers quoted in the quizzes' explanations.
for (const [a, b] of [[87, 3*29], [93, 3*31], [51, 3*17], [57, 3*19], [111, 3*37], [117, 9*13], [119, 7*17], [1023, 3*11*31], [2**10-1, 1023], [143, 144-1], [133, 7*19], [323, 18*18-1], [C(8, 3), 56], [C(10, 4), 210], [C(9, 4), 126], [f(8), 40320], [400-39, 361], [900-59, 841], [27*27, 729], [3**6, 729], [C(8, 2), 28], [24*24, 576], [14*14, 196], [s(15).toFixed(2), .26], [s(75).toFixed(2), .97], [t(15)*t(75), 1], [c(36), (1+Math.sqrt(5))/4], [c(72), (Math.sqrt(5) - 1)/4]]) eq(+a, b, "explanation");
console.log(bad ? `${bad} wrong` : `OK - ${questions} quiz questions and ${packs.reduce((n, pack) => n + pack.items.length, 0)} flashcards checked`);
process.exit(bad ? 1 : 0);
