// What every typed answer in the books must obey, for chapters (check-chapters.cjs) and for front matter
// and volume reviews (check-matter.cjs). `LA` is js/learn-answer.js; returns what is wrong with the item.
"use strict";
module.exports = (LA, it) => {
  const out = [], key = it.answer, prompt = it.prompt || "";
  if (!key || it.choices || it.proof) return out;
  // The answer box must be able to grade it: the key compared with itself by the page's own comparison
  // (a complex number such as -1+2i cannot be, so such a question asks for a real part instead).
  if (!/^[A-E]$/.test(key) && !(it.variable ? LA.sameExpression(key, key, it.variable) : LA.same(key, key))) out.push(`the answer ${key} cannot be graded by the answer box`);
  if (it.variable || LA.entries(key)) return out;
  // "161,529" reads as one number: a list is written with spaces. A prompt that names the places needs `ordered`.
  let one = 0, list = 0; try { one = LA.parse(key).length; list = LA.parse(key, false).length; } catch (e) { /* reported above */ }
  if (one !== list && !/^\d{1,3}(,\d{3})+$/.test(key)) out.push(`the answer ${key} mixes commas inside and between numbers`);
  if (one === 1 && list > 1 && /separated by|every|all /i.test(prompt)) out.push(`the list ${key} reads as one number: put a space after each comma`);
  if (one > 1 && !it.ordered && (/Enter \$\w\$(, \$\w\$)*,? (and )?\$\w\$/.test(prompt) || /in (that|this) order|respectively|the form \$\(/i.test(prompt))) out.push(`the prompt names the places of the list, so the answer needs ordered: true`);
  if (it.ordered && one < 2) out.push(`ordered: true needs a list, but ${key} is one value`);
  return out;
};
