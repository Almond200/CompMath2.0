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
const partitions = (n, most) => n === 0 ? 1 : sum(1, Math.min(n, most), k => partitions(n - k, k));
const bell = n => n ? sum(0, n - 1, k => C(n - 1, k) * bell(k)) : 1, climb = n => n < 2 ? 1 : climb(n - 1) + climb(n - 2);
const largestPrime = n => [...Array(n + 1).keys()].filter(k => n % k === 0 && isPrime(k)).pop();
const rad = Math.PI / 180;
const VALUES = {
  "trig-values": [c(36), s(15), t(75), s(18), t(22.5), s(255), s(15)*c(15), c(36)*c(72), c(36)-c(72), t(20)*t(40)*t(80),
    t(165), c(15)**2-s(15)**2, s(75)+s(15), t(15)+t(75), c(20)*c(40)*c(80), s(20)*s(40)*s(80), sum(1,89,k=>s(k)**2), Array.from({length:89},(_,k)=>t(k+1)).reduce((x,y)=>x*y), (1+t(20))*(1+t(25)), t(20)+t(40)+Math.sqrt(3)*t(20)*t(40), s(15)**4+c(15)**4, 1/s(10)-Math.sqrt(3)/c(10), (Math.atan(1/2)+Math.atan(1/3))/rad],
  "right-triangles": [Math.sqrt(37*37-144), 15*20/25, Math.hypot(28,45), (8+15-17)/2, 1/s(60), Math.sqrt(4*9), Math.sqrt(65*65-33*33), Math.hypot(10,24)/2, 4*s(15)*4*c(15)/2, Math.hypot(20,21),
    Math.sqrt(85*85-36*36), (100-64)/4, sum(1,200,k=>Number.isInteger(Math.hypot(12,k))?1:0), Math.hypot(2,2), 2*3*4*c(45)/7, Math.sqrt(2*2+2*6), Math.hypot(9,40), (4+4*Math.SQRT2)/(1+Math.SQRT2), (2/Math.hypot(1,2))**2/(1/Math.hypot(1,2))**2*1, heron(21,28,35)],
  "squares-and-powers": [2**13, 7**4, 37**2, 3**7, 12**3, 48*52, 6**5, 13**3, 5**6, 11**4,
    2**16, 73**2, 65**2, 67*73, 9**4, 111**2, 98**2, 15**3, 2**20, 14**3, 101**3, 1001**2-999**2, Math.sqrt(1764)],
  "primes-and-factors": ["prime", 2021, "not prime", [...Array(361).keys()].filter(k=>k&&360%k===0).length, largestPrime(1023), "prime", 3599, [...Array(100).keys()].filter(isPrime).length, "not prime", largestPrime(999999),
    "prime", 1591, sum(1,Math.sqrt(f(10)),k=>f(10)%k?0:2), sum(1,1000,k=>1e6%(k*k)?0:1), largestPrime(10001), sum(1,360,k=>360%k===0&&k%2===0?1:0), Array.from({length:300},(_,k)=>k+1).find(n=>sum(1,n,k=>n%k?0:1)===10), sum(1,120,k=>120%k?0:k), sum(1,100,n=>sum(1,n,k=>n%k?0:1)===3?1:0), largestPrime(4095), 4087, largestPrime(629), "not prime", "not prime"],
  "counting-numbers": [C(10,4), D(5), C(8,4)/5, 20+4, C(12,6), partitions(7,7), bell(5), D(6), sum(0,1023,m=>m&(m<<1)?0:1), sum(0,80,m=>new Set([m%3,Math.floor(m/3)%3,Math.floor(m/9)%3,Math.floor(m/27)]).size===3?1:0),
    C(10,5)/2, [[3,1,1],[2,2,1]].reduce((n,g)=>n+f(5)/g.reduce((p,k)=>p*f(k),1)/2,0), sum(1,4,k=>Math.floor(1000/5**k)), f(4)*2**4, C(10,5)-C(10,4), 2**5, orders('01234').filter(x=>[...x].filter((d,i)=>+d===i).length===2).length, sum(0,2,d=>sum(0,5,n=>10*d+5*n<=25?1:0)), sum(0,1023,m=>m.toString(2).replace(/0/g,'').length%2?0:1)],
  "fractions-as-decimals": [3/7, 7/16, 5/12, 5/11, 1/13, 7/18, 1/37, 5/32, 11/15, 1/22,
    5/7, 1/27, 1/81, 7/64, 17/33, 2/13, 5/24, 11/12, 1/45, 1/101],
  "radians": [Math.sin(7*Math.PI/6), sum(0,35999,k=>(Math.sin(3*(k+.5)*2*Math.PI/36000)-.5)*(Math.sin(3*(k+1.5)*2*Math.PI/36000)-.5)<0?1:0), Math.tan(2*Math.PI/3), 1/4-1, 2.5*Math.PI/6, Math.max(...[...Array(720001).keys()].map(k=>0).slice(0,1),...[...Array(3600).keys()].map(k=>3*s(k/10)+4*c(k/10)).map(x=>Math.round(x*1e4)/1e4)), Math.round(180/Math.PI), Math.cos(11*Math.PI/6), 2*Math.PI/4, 105*rad,
    [30,150,270].filter(d=>Math.abs(s(d)-c(2*d))<1e-9).length+sum(0,3599,k=>k%300!==0&&Math.abs(s(k/10)-c(k/5))<1e-9?1:0), s(22.5)**2, 20*Math.PI*72/360, Math.PI*36*(5/(12*Math.PI)), sum(0,719,m=>{const g=x=>((x*5.5)%360+360)%360;return g(m+1)<g(m)?1:0;}), Math.tan(Math.PI-Math.asin(.6)), c(180/7)*c(360/7)*c(720/7), sum(-20000,19999,k=>{const g=x=>Math.sin(x)-x/10,h=(k+.5)/1000;return g(h)*g(h+.001)<0?1:0;}), Math.max(...Array.from({length:360},(_,d)=>s(d)*c(d))), Math.max(...Array.from({length:360},(_,d)=>s(d)+c(d)**2)), Math.asin(Math.sin(5*Math.PI/6))],
  "exponents-and-logs": [Math.log(32)/Math.log(8), 9**(Math.log(5)/Math.log(3)), 1/Math.cbrt(8)**2, [3,4,5,6,7,8].reduce((p,k)=>p*Math.log(k)/Math.log(k-1),1), Math.log(8)/Math.log(Math.SQRT2), 1/Math.log2(36)+Math.log(3)/Math.log(36), 4**2.5, -Math.log(32)/Math.log(4), Math.log(36)/Math.log(6), Math.log2(3),
    16**.75, 27**(Math.log(4)/Math.log(9)), 2**(Math.log(9)/Math.log(4)), Math.log(27)/Math.log(9)+Math.log(9)/Math.log(27), (1024+4096)/(1024-256), Math.log(8*Math.SQRT2)/Math.log(.5), 2**sum(1,50,k=>.5**k), Array.from({length:60}).reduce(x=>Math.sqrt(6+x),0), -Math.log(125)/2/Math.log(5), Math.log2(9)*Math.log(8)/Math.log(3), 2**(3**2)],
  "polygons": [360/24, 12*9/2, 72/2, 8/4/t(22.5), [...Array(50).keys()].find(n=>n>2&&n*(n-3)/2===35), 3, c(30)**2, C(6,4), 6*heron(2,2,2), 540/5,
    360/(180/6), (()=>{const u=[-.5,1-s(60)],v=[.5,1-s(60)];return Math.acos((u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v))/rad;})(), sum(3,360,n=>360%n?0:1), 12*s(30)/2, sum(0,5,i=>sum(i+1,6,j=>sum(j+1,7,k=>[j-i,k-j,i+8-k].every(d=>d>1)?1:0))), 1980/180+2, 360/15/2, 360/(180-(360-90-120))],
  "divisibility": [x=>x%11===0, Number(7n**2026n%10n), Number(3n**100n%13n), x=>x%7===0, [1,2,3,4].reduce((p,n)=>p+f(n),0)%10, [...Array(200).keys()].find(n=>n>1&&n%4===1&&n%5===1&&n%6===1), x=>x%8===0, Number(7n**100n%100n), x=>![...Array(7).keys()].some(n=>n*n%7===x), Number(BigInt('1'.repeat(20))%37n),
    sum(1,1000,n=>n%3===0||n%5===0?1:0), [...Array(10).keys()].find(a=>(50302+1010*a)%9===0), Number((2n**100n+3n**100n)%10n), x=>[...Array(100).keys()].some(n=>n*n%100===x), sum(1,6,k=>Math.floor(100/2**k)), [1,2,3,4,5,6,7,8].map(n=>n*(n+1)*(n+2)*(n+3)*(n+4)).reduce(function g(x,y){return y?g(y,x%y):x;}), [...Array(200).keys()].find(n=>n%3===2&&n%5===3&&n%7===2), 123456789%11, sum(1,100,n=>n%2&&n%5?1:0), Number(3n**27n%10n), Array.from({length:100},(_,k)=>k+1).reduce((x,k)=>x*k%101,1), x=>x%1001===0],
  "dice-coins-and-cards": [dice((a,b)=>a===6||b===6), 6/4*4, 120/216, 3/51, sum(1,6,a=>sum(1,6,b=>Math.max(a,b)))/36, coins(4,h=>h===2), 6*sum(1,6,k=>1/k), 12/51, dice((a,b)=>a*b%6===0), sum(1,6,a=>sum(1,6,b=>sum(1,6,d=>a+b+d===10?1:0)))/216,
    [...Array(200).keys()].find(n=>Array.from({length:n},(_,k)=>1-k/365).reduce((x,y)=>x*y,1)<.5), (5/6)**3, sum(0,1023,m=>sum(0,8,i=>(m>>i&3)===1?1:0))/1024, 1/sum(1,7,()=>1), dice((a,b)=>a+b===5)/(dice((a,b)=>a+b===5)+dice((a,b)=>a+b===7)), sum(0,60,k=>.5*.25**k), sum(1,49,k=>k*C(52-k,3)/C(52,4)), orders('01234').reduce((n,x)=>n+[...x].filter((d,i)=>+d===i).length,0)/120, C(4,2)/C(52,2), sum(1,6,a=>sum(1,6,b=>sum(1,6,d=>Math.max(a,b,d)===4?1:0)))/216, sum(1,6,a=>Math.max(a,3.5))/6, sum(0,511,m=>{const n=x=>x.toString(2).replace(/0/g,'').length;return n(m&31)>n(m>>5)?1:0;})/512],
  "famous-shapes": [heron(13,14,15), Math.acos((9+25-49)/30)/rad, heron(13,14,15)/21, 2*s(54), 13*14*15/4/heron(13,14,15), Math.acos((25+64-49)/80)/rad, Math.sqrt(2/3), heron(2*s(60),2*s(60),2*s(60)), Math.hypot(2,2,2)/2, heron(2,2,2)-Math.PI/2,
    2*heron(10,17,21)/21, 5/(4/3+1+3/4), heron(6,6,6)/9, 2*Math.SQRT1_2/3, 1/Math.hypot(1,1,1), 1/(1+Math.SQRT2), [...Array(1001).keys()].map(k=>k/1000).find(r=>Math.abs(Math.hypot(1,1-r)-(1+r))<1e-9), Math.hypot(1,.5), (()=>{const side=(p,q,r)=>2/3*Math.sqrt(2*q*q+2*r*r-p*p);return heron(side(3,4,5),side(4,3,5),side(5,3,4));})(), Math.min(...[...Array(1001).keys()].map(k=>Math.hypot(1,k/1000)+Math.hypot(1,1-k/1000))), 6*heron(Math.SQRT2,Math.SQRT2,Math.SQRT2)],
  "sums": [sum(1,50,k=>2*k-1), sum(1,60,k=>k/2**k), sum(1,10,k=>k**3), sum(1,10,k=>1/(2*k-1)/(2*k+1)), sum(1,9,k=>k*(k+1)), sum(1,99,k=>k%2?k:-k), sum(11,20,k=>k*k), sum(0,12,k=>2**k), sum(1,6,k=>k*f(k)), sum(1,99,k=>1/(Math.sqrt(k)+Math.sqrt(k+1))),
    sum(1,99,k=>1/k/(k+1)), sum(1,40,k=>-1*(-1/3)**k), sum(1,20,k=>k%2?k*k:-k*k), sum(1,10,k=>k*C(10,k)), sum(2,10,k=>C(k,2)), sum(0,16,k=>2+3*k), sum(1,4,k=>k/f(k+1)), sum(1,99,k=>1/k/(k+1)/(k+2))+1/2/100/101, sum(1,5,k=>10**k-1), sum(1,99,k=>2/k/(k+1))+2/100, [1,1,2,3,5,8,13,21,34,55].reduce((x,y)=>x+y)],
  "counting-classics": [f(11)/f(4)/f(4)/f(2), orders('ABCDEF').filter(x=>x[0]==='A'&&(x[1]==='B'||x[5]==='B')).length, sum(100,999,n=>{const [a,b,d]=String(n);return a<b&&b<d?1:0;}), 1+sum(1,5,k=>k), C(9,2)**2, climb(10), sum(1,8,a=>sum(1,8,b=>sum(1,8,d=>a+b+d<8?1:0))), C(8,2)*C(6,2)*C(4,2)/f(4), C(20,2)-10, C(8,4),
    sum(1,8,k=>k*k), sum(1,100,n=>sum(1,n,k=>n%k?0:1)%2), new Set(orders('AABBCC').filter(x=>!/(.)\1/.test(x))).size, C(4,2)**2, sum(0,63,a=>sum(a+1,63,b=>a%8!==b%8&&(a>>3)!==(b>>3)?1:0)), 2*12+1, sum(1000,9999,n=>String(n).includes('7')?1:0), 5*f(3), sum(1,999,n=>[...String(n)].reduce((x,y)=>x+ +y,0)===5?1:0), sum(0,10,a=>sum(0,10,b=>a+b<=10?1:0)), sum(0,1023,m=>!(m&m<<1)&&m.toString(2).replace(/0/g,'').length===3?1:0), 4*4-4+2]
};
// The number an answer's LaTeX stands for.
function valueOf(tex) {
  const repeating = tex.match(/^(\d*)\.(\d*)\\overline\{?(\d+)\}?$/);
  if (repeating) {
    const [, whole, start, block] = repeating;
    return +(whole + "." + (start || "0")) + +block / (10 ** block.length - 1) / 10 ** start.length;
  }
  // P is pi, R(2) a square root and L2(3) the logarithm of 3 with base 2.
  const plain = tex.replace(/\^\\circ/g, "").replace(/\\sqrt(?:\{(\d+)\}|(\d))/g, "R($1$2)").replace(/\\pi/g, "P").replace(/\\log_(\d)(\d)/g, "L$1($2)"), part = String.raw`(\{[^{}]*\}|\d)`;
  return new Function("R", "P", "L2", "return " + plain.replace(new RegExp(String.raw`\\frac${part}${part}`, "g"), (m, top, bottom) => `((${top})/(${bottom}))`)
    .replace(/[{}]/g, "").replace(/\\cdot/g, "*").replace(/(\d)(?=[RP(])/g, (m, digit, at, all) => all[at - 1] === "L" ? digit : digit + "*"))(Math.sqrt, Math.PI, Math.log2);
}
let questions = 0;
packs.forEach(pack => { if (!pack.teaches) fail(pack.id, "has no `teaches`, which ends the sentence under its list of formulas"); });
const drawings = [...quizzes, ...packs].map(({ art }) => String(art));
drawings.forEach((art, i) => { if (drawings.indexOf(art) !== i) fail([...quizzes, ...packs][i].id, "has the drawing of another set"); });
for (const quiz of quizzes) {
  if (VALUES[quiz.id]?.length !== quiz.items.length) { fail(quiz.id, "needs one value for each question"); continue; }
  quiz.items.forEach(({ q, a, why }, i) => {
    questions++;
    const want = VALUES[quiz.id][i], got = a.map(valueOf);
    if (a.length !== 4 || got.some(x => !Number.isFinite(x)) || new Set(got.map(x => x.toFixed(11))).size !== 4) fail(quiz.id, q, "needs four different answers", got);
    const right = typeof want === "string" ? got.map(x => isPrime(x) === (want === "prime")) : typeof want === "function" ? got.map(want) : got.map(x => Math.abs(x - want) < 1e-11 * Math.max(1, Math.abs(want)));
    if (right.join() !== "true,false,false,false") fail(quiz.id, q, got, want);
    // The editorial rules in CONVENTIONS, "Quizzes and Flashcards", as far as a program can see them.
    if (typeof want === "number" && got.every(x => Number.isInteger(x) && x >= 100) && !got.slice(1).some(x => x % 10 === got[0] % 10)) fail(quiz.id, q, "the last digit alone gives the answer away");
    const said = why.replace(/[$\s]/g, "");
    a.slice(1).filter(x => x.length > 2).forEach(x => { if (said.includes(x.replace(/\s/g, ""))) fail(quiz.id, q, "the explanation mentions the wrong answer", x); });
  });
  const place = quiz.items.map(({ a }) => { const all = a.map(valueOf); return all.filter(x => x < all[0]).length; });
  if (process.argv.includes("--places")) console.log(quiz.id, place.join(" "));
  for (const n of [0, 1, 2, 3]) if (place.filter(x => x === n).length > quiz.items.length * .6) fail(quiz.id, `the right answer is number ${n + 1} in size in more than 6 of 10 questions`);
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
{
  // The longer packs. The triangle 13-14-15 has area 84, r = 4 and R = 65/8; A is the angle across from a.
  const [a, b, e] = [13, 14, 15], R = 65 / 8, cosine = (x, y, z) => (y * y + z * z - x * x) / (2 * y * z), [A, B, G] = [cosine(a, b, e), cosine(b, a, e), cosine(e, a, b)].map(Math.acos), S = Math.sin, K = Math.cos, T = Math.tan;
  const median = (x, y, z) => Math.sqrt(2 * y * y + 2 * z * z - x * x) / 2;
  eq(84, 2 * R * R * S(A) * S(B) * S(G), "area from the angles"); eq(84, 4 / 3 * heron(median(a, b, e), median(b, a, e), median(e, a, b)), "area from the medians");
  eq(6 * heron(1, 1, 1), 3 * Math.sqrt(3) / 2, "regular hexagon"); eq(8 * .5 * .5 / t(22.5), 2 * (1 + Math.SQRT2), "regular octagon"); eq(5 * s(72) / 2, c(36) * 10 * s(36) / 2, "regular polygon");
  eq(4 * 3 / 2, 3 + 8 / 2 - 1, "Pick");   // the triangle (0,0), (4,0), (0,3): 3 points inside, 4 + 3 + 1 on the boundary
  const m = 5, n = 8, d = Math.sqrt(m * m + e * e - 2 * m * e * K(B)); eq((d * d + m * n) * a, b * b * m + e * e * n, "Stewart, once more");
  const u = a * e / (b + e), v = a - u; eq(u * u + e * e - 2 * u * e * K(B), b * e - u * v, "length of an angle bisector"); eq(4 / Math.tan(A / 2), 21 - a, "tangents to the incircle");
  // Coordinates: B (0, 0), C (13, 0) and A above side a. The line y = x/2 - 1 meets the three sides' lines for Menelaus.
  const P = [e * K(B), e * S(B)], far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), cut = ([x1, y1], [x2, y2]) => { const g = p => p[1] - p[0] / 2 + 1, z = g([x1, y1]) / (g([x1, y1]) - g([x2, y2])); return [x1 + z * (x2 - x1), y1 + z * (y2 - y1)]; };
  const Z = [0, 0], Q = [a, 0], F = cut(P, Z), X = cut(Z, Q), Y = cut(Q, P); eq(far(P, F) / far(F, Z) * far(Z, X) / far(X, Q) * far(Q, Y) / far(Y, P), 1, "Menelaus");
  const O = [a / 2, R * K(A)], H = [P[0], P[0] * (a - P[0]) / P[1]], centroid = [(P[0] + a) / 3, P[1] / 3], seen = (p, q, r) => Math.acos(((p[0] - q[0]) * (r[0] - q[0]) + (p[1] - q[1]) * (r[1] - q[1])) / far(p, q) / far(r, q));
  eq(far(O, P), R, "circumcenter of 13-14-15"); eq(seen(Z, O, Q), 2 * A, "angle at the circumcenter"); eq(seen(Z, H, Q), Math.PI - A, "angle at the orthocenter"); eq(far(H, centroid), 2 * far(centroid, O), "Euler line");
  // Trigonometry
  const x = .7, y = .4; eq(1 + T(x) ** 2, 1 / K(x) ** 2, "tangent and cosine"); eq(T(2 * x), 2 * T(x) / (1 - T(x) ** 2), "tangent of a double angle"); eq(T(x / 2), S(x) / (1 + K(x)), "tangent of a half angle"); eq(T(x / 2), (1 - K(x)) / S(x), "the other half-angle tangent");
  eq(2 * S(x) * S(y), K(x - y) - K(x + y), "product of two sines"); eq(S(x) + S(y), 2 * S((x + y) / 2) * K((x - y) / 2), "sum to product"); eq(K(x) + K(y), 2 * K((x + y) / 2) * K((x - y) / 2), "sum of cosines"); eq(S(x + y) * S(x - y), S(x) ** 2 - S(y) ** 2, "sum and difference"); eq(K(x) ** 3 - 3 * K(x) * S(x) ** 2, K(3 * x), "De Moivre");
  // Circles: four points at 0, 50, 130 and 250 degrees
  const on = [0, 50, 130, 250].map(z => [c(z), s(z)]), w = (i, j) => far(on[i], on[j]); eq(w(0, 2) * w(1, 3), w(0, 1) * w(2, 3) + w(1, 2) * w(3, 0), "Ptolemy"); eq(seen(on[3], on[0], on[1]) + seen(on[1], on[2], on[3]), Math.PI, "opposite angles");
  eq(Math.PI / 4 - .5, .5 * (Math.PI / 2 - 1), "area of a segment"); const k4 = 3 + 2 * Math.sqrt(3); eq((3 + k4) ** 2, 2 * (3 + k4 ** 2), "Descartes"); eq(far([0, 0], [1, 1 / Math.sqrt(3)]) - 1, 1 / k4, "the small circle between three");
}
{
  // Algebra, divisors, counting
  const a = 3, b = 5, x = 2.5, z = x + 1 / x; eq(a ** 5 - b ** 5, (a - b) * [0, 1, 2, 3, 4].reduce((n, i) => n + a ** (4 - i) * b ** i, 0), "difference of powers"); eq(a ** 3 + b ** 3, 8 ** 3 - 3 * 15 * 8, "cubes from sum and product");
  eq(x ** 2 + x ** -2, z * z - 2, "number and reciprocal"); eq(x ** 3 + x ** -3, z ** 3 - 3 * z, "cubes and reciprocals"); eq((4 + 9) * (25 + 49), (2 * 5 - 3 * 7) ** 2 + (2 * 7 + 3 * 5) ** 2, "product of sums of squares");
  for (const r of [1, 2, 4]) eq(2 * r ** 3 - 14 * r ** 2 + 28 * r - 16, 0, "Vieta for a cubic"); eq(1 + 2 + 4, 14 / 2, "cubic, sum"); eq(2 + 8 + 4, 28 / 2, "cubic, pairs"); eq(8, 16 / 2, "cubic, product");
  const gcd = (p, q) => q ? gcd(q, p % q) : p, upTo = n => [...Array(n)].map((_, i) => i + 1), phi = n => upTo(n).filter(i => gcd(i, n) === 1).length;
  eq(upTo(864).filter(i => 864 % (i * i) === 0).length, 3 * 2, "square divisors"); eq(gcd(3 ** 12 - 1, 3 ** 8 - 1), 3 ** 4 - 1, "gcd of powers"); eq(sum(1, 72, p => sum(1, 72, q => p * q / gcd(p, q) === 72 ? 1 : 0)), 7 * 5, "pairs with a given lcm");
  eq(upTo(60).filter(i => 60 % i === 0).reduce((n, i) => n + phi(i), 0), 60, "sum of totients"); eq(upTo(60).filter(i => gcd(i, 60) === 1).reduce((p, q) => p + q), 60 * phi(60) / 2, "sum of coprime numbers");
  eq(sum(0, 6, i => C(6, i)), 64, "row of Pascal"); eq(sum(0, 6, i => C(6, i) ** 2), C(12, 6), "squared binomials"); eq(4 * C(9, 4), 9 * C(8, 3), "committee and chair"); eq(sum(1, 3, i => sum(1, 5, j => (4 - i) * (6 - j))), C(4, 2) * C(6, 2), "rectangles");
  eq(sum(0, 511, m => !(m & m << 1) && m.toString(2).replace(/0/g, "").length === 3 ? 1 : 0), C(7, 3), "no two neighbors"); eq(orders("01234").filter(p => [...p].every((q, i) => +q !== i)).length, 4 * (9 + 2), "derangements");
  eq(upTo(120).filter(i => i % 2 === 0 || i % 3 === 0 || i % 5 === 0).length, 60 + 40 + 24 - 20 - 8 - 12 + 4, "three sets");
}
{
  // Logs, probability, solids, sequences, remainders
  const L = (b, x) => Math.log(x) / Math.log(b); eq(5 ** L(5, 7), 7, "log undone"); eq(1 / L(3, 60) + 1 / L(5, 60), L(60, 15), "sum of reciprocals"); eq(8 ** (2 / 3), Math.cbrt(64), "fractional exponent");
  eq(sum(0, 300, i => .3 * .7 ** (2 * i)), 1 / (2 - .3), "taking turns"); let fair = [0, 0, 1, 0, 0, 0, 0]; for (let i = 0; i < 2000; i++) fair = fair.map((_, j) => j === 0 || j === 6 ? fair[j] + (fair[j ? 5 : 1] / 2) : (j > 1 ? fair[j - 1] / 2 : 0) + (j < 5 ? fair[j + 1] / 2 : 0)); eq(fair[6], 2 / 6, "gambler's ruin");
  eq(sum(1, 6, i => dice((p, q) => Math.max(p, q) >= i)), 161 / 36, "expected value from the tails"); eq(sum(0, 199, i => 3 * ((i + .5) / 200) ** 3 / 200).toFixed(3), 3 / 4, "largest of several");
  // The corners (1,0,0), (-1,0,0), (0,1,0) ... form an octahedron with edge sqrt 2 and volume 4/3; (1,1,1), (1,-1,-1), ... a tetrahedron with edge 2 sqrt 2 around radius sqrt 3.
  eq(Math.SQRT2 ** 3 * Math.SQRT2 / 3, 4 / 3, "octahedron"); eq(2 * Math.SQRT2 * Math.sqrt(6) / 4, Math.sqrt(3), "sphere around a tetrahedron"); eq(3 * 8 / 24, 1, "sphere inside a cube with edge 2");
  // The plane through (2,0,0), (0,3,0) and (0,0,6) is 3x + 2y + z = 6. Its distance from the origin times its triangle's area gives the volume 2 * 3 * 6 / 6.
  const side = [Math.hypot(2, 3), Math.hypot(3, 6), Math.hypot(6, 2)]; eq(heron(...side) ** 2, 3 ** 2 + 9 ** 2 + 6 ** 2, "de Gua"); eq(heron(...side) * (6 / Math.sqrt(14)) / 3, 2 * 3 * 6 / 6, "point and plane");
  const F = [0, 1]; for (let i = 2; i < 20; i++) F.push(F[i - 1] + F[i - 2]); eq(sum(1, 9, i => F[i]), F[11] - 1, "sum of Fibonacci numbers"); eq(sum(1, 9, i => F[i] ** 2), F[9] * F[10], "squared Fibonacci numbers");
  eq(F[12], (((1 + Math.sqrt(5)) / 2) ** 12 - ((1 - Math.sqrt(5)) / 2) ** 12) / Math.sqrt(5), "Binet"); eq(sum(1, 12, i => i * (i + 1) / 2), 12 * 13 * 14 / 6, "sum of triangular numbers"); eq(sum(1, 6, i => i * f(i)), f(7) - 1, "factorials that cancel");
  let p = 1, q = 7; for (let i = 0; i < 6; i++) [p, q] = [q, 5 * q - 6 * p]; eq(p, 5 * 3 ** 6 - 4 * 2 ** 6, "linear recurrence"); eq([5, 8, 11, 14, 17].length, (17 - 5) / 3 + 1, "number of terms");
  for (let i = 1; i < 40; i += 2) eq(i * i % 8, 1, "odd squares modulo 8"); for (const i of [5, 13, 17, 29, 37, 41, 3, 7, 11, 19, 23, 31]) eq(+[...Array(7).keys()].some(j => Number.isInteger(Math.sqrt(i - j * j))), +(i % 4 === 1), "sums of two squares");
  eq(sum(0, 34, i => i % 5 === 3 && i % 7 === 2 ? 1 : 0), 1, "Chinese remainder theorem"); eq((5 ** 2 - 2 ** 2) ** 2 + 20 ** 2, 29 ** 2, "Pythagorean triples"); eq(3 * 3 ** 5 % 7, 1, "modular inverse");
}
// The numbers quoted in the quizzes' explanations.
const w3 = Math.sqrt(3), w5 = Math.sqrt(5);
for (const [a, b] of [
  // Trig values, right triangles
  [2*s(54), 2*c(36)], [s(15).toFixed(2), .26], [(w3+1)/(w3-1), 2+w3], [4*s(18)**2+2*s(18), 1], [(1-c(45))/s(45), t(22.5)], [s(255), -s(75)], [s(30)/2, s(15)*c(15)], [4*s(36)*c(36)*c(72), s(144)],
  [s(144), s(36)], [(w5+1)/4, c(36)], [(w5-1)/4, c(72)], [t(60), t(20)*t(40)*t(80)], [t(33)*t(27)*t(93), t(99)], [37*37-144, 25*49], [25*49, 35*35], [Math.hypot(15,20), 25], [784+2025, 53*53], [28*28, 784],
  [65*65-33*33, 32*98], [32*98, 56*56], [4*s(15)*c(15), 1], [400+441, 29*29],
  // Squares and powers, primes and factors
  [8*1024, 2**13], [49*49, 7**4], [40**2-3*77, 37**2], [3*729, 3**7], [9**3+10**3, 1729], [50**2-4, 48*52], [36*216, 6**5], [13*169, 1690+507], [125**2, 5**6], [10**6/64, 5**6], [45**2-4, 2021], [15**2-4, 13*17],
  [8*9*5, 360], [31*33, 1023], [60**2-1, 3599], [[...Array(10).keys()].filter(isPrime).length, 4], [20**2-9, 17*23], [999*1001, 999999], [27*37, 999], [largestPrime(1001), 13],
  // Counting numbers, fractions as decimals
  [10*9*8*7/24, 210], [Math.round(f(5)/Math.E), 44], [C(6,3)/4, 5], [C(10,5)/6, 42], [2*C(11,5), 924], [C(11,5), 462], [partitions(5,5), 7], [partitions(6,6), 11], [bell(3), 5], [bell(4), 15], [6*D(5)+1, 265], [81-48+3, 36],
  [1/2-1/16, 7/16], [1/16, .0625], [1/4+1/6, 5/12], [13*76923, 999999], [7/9/2, 7/18], [37*27, 999], [5/16, .3125], [1/3+2/5, 11/15], [1/11, 9/99],
  // Radians, exponents and logs, polygons
  [7*180/6, 210], [2*180/3, 120], [2.5*180/6, 75], [11*180/6, 330], [Math.sin(.7)*Math.cos(.7), Math.sin(1.4)/2], [105/15, 7], [Math.log2(256), 8], [3/.5, 6], [180-156, 24], [(1+Math.SQRT2)**2-1, 2+2*Math.SQRT2], [heron(2,2,2), w3], [180*3, 540],
  // Divisibility, dice, famous shapes
  [2-7+2-8, -11], [2026%4, 2], [27%13, 1], [1400-21, 1379], [1+2+6+24, 33], [136, 8*17], [7**4, 2401], [111%37, 0], [(5/6)**2, 25/36], [6/6*5/6*4/6, 5/9], [sum(1,6,k=>2*k-1), 36], [dice((a,b)=>Math.max(a,b)===4)*36, 7], [C(4,2), 6],
  [dice((a,b)=>a===6||b===6)*36, 11], [dice((a,b)=>a*b%6===0&&a!==6&&b!==6)*36, 4], [216/8, 27], [Math.hypot(5,12), 13], [Math.hypot(9,12), 15], [(13+14+15)/2, 21], [2*s(54), 1.618034], [Math.sqrt(1-1/3), Math.sqrt(6)/3], [2*s(60), w3], [Math.hypot(2,2,2), 2*w3],
  // Sums, counting classics
  [sum(1,10,k=>k), 55], [1/1/3, (1-1/3)/2], [9*10*11/3, 330], [99-49, 50], [sum(1,20,k=>k*k), 2870], [sum(1,10,k=>k*k), 385], [f(7)-1, 5039], [f(11)/f(4)/f(4)/f(2), 34650], [2*f(4), 48], [C(9,3), 84], [C(9,2), 36], [C(7,3), 35], [7*5*3, 105], [20*18/2, 180], [C(8,4), 70],
  // The longer quizzes
  [165, 180-15], [t(15), 2-w3], [t(75), 2+w3], [s(160), s(20)], [1-2/16, 7/8], [(1/2+1/3)/(1-1/6), 1], [2*s(20)/(s(20)/2), 4], [85*85-36*36, 49*121], [49*121, 77*77], [144, 6*24], [8*18, 4*36], [40+41, 81], [256**2, 64*1024], [4900+420+9, 73**2], [6*7, 42], [70**2-9, 4891], [10000-400+4, 98*98], [15*225, 3375], [14*196, 2800-56],
  [1600+160+4, 1764], [40**2-9, 1591], [2**8*3**4*25*7, f(10)], [73*137, 10001], [7*11*13, 1001], [15*4*6, 360], [63*65, 4095], [64**2-9, 4087], [27*27-100, 17*37], [21**2-4, 19*23], [26**2-9, 23*29], [C(5,2), 10], [24*16, 384], [6+4+2, 12], [27*37, 999], [7/32, .21875], [51/99, 17/33], [5/12-.41, .02/3], [1/12-.08, .01/3], [101*99, 9999],
  [1024+4096, 256*20], [2*2.5, 5], [56-8-32, 16], [1980/180, 11], [360-90-120, 150], [333+200-66, 467], [22**2, 484], [50+25+12+6+3+1, 97], [9-8+7-6+5-4+3-2+1, 5], [3**27%10, 7], [1001*257, 257257], [C(23,2), 253], [1-[...Array(23).keys()].reduce((p,k)=>p*(1-k/365),1) > .5, true], [dice((x,y)=>x+y===5)*36, 4], [48/5+1, 53/5], [4/52*3/51, 1/221], [(64-27)/216, 37/216], [(5+3.5)/2, 17/4],
  [6+15, 21], [Math.hypot(6,8), 10], [Math.hypot(8,15), 17], [4/3+1+3/4, 37/12], [6*s(60), 3*w3], [Math.hypot(1,1), Math.SQRT2], [(2+50)/2*17, 442], [C(11,3), 165], [5*2**10, 5120], [90-90+36-6, 30], [64*49/2, 1568], [8*9**3, 5832], [9000-5832, 3168], [C(7,2), 21], [C(12,2), 66], [C(8,3), 56], [2+2+4+6, 14]
]) eq(+a, b, "explanation");
console.log(bad ? `${bad} wrong` : `OK - ${questions} quiz questions and ${packs.reduce((n, pack) => n + pack.items.length, 0)} flashcards checked`);
process.exit(bad ? 1 : 0);
