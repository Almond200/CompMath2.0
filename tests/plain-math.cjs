// Typed formulas in key ideas, follow-ups and grading notes (js/plain-math.js).
const assert = require("node:assert/strict");
const { html } = require("../js/plain-math.js");
const cases = [
  ["x^2 + 2^(n-1)", "x<sup>2</sup> + 2<sup>n-1</sup>"],
  ["a_{n-1} and log_2 x", "a<sub>n-1</sub> and log<sub>2</sub> x"],
  ["2^2^n", "2<sup>2<sup>n</sup></sup>"],
  ["a_i^2", "a<sub>i</sub><sup>2</sup>"],
  ["sqrt(3) <= pi", "√(3) ≤ π"],
  ["Fill in B_Y_ here", "Fill in B_Y_ here"],
  ["a < b & c", "a &lt; b &amp; c"],
  ["Find 3 * 4.", "Find 3 * 4."],
];
for (const [text, want] of cases) assert.equal(html(text), want, text);
console.log(`PASS: ${cases.length} typed formulas`);
