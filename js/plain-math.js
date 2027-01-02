// Plain text with typed formulas, as HTML. Key ideas, follow-up questions and grading notes are written
// without LaTeX: x^2, 2^(n-1), a_{n-1} and log_2 x get raised and lowered characters here, and sqrt(2),
// pi, <= and >= their signs. An asterisk stays, since some problems define an operation with it.
(function (root) {
  "use strict";
  // What an exponent or an index can be: {...}, (...) with one more pair inside, a number or a letter.
  const SCRIPT = String.raw`[\^_](?:\{[^{}]*\}|\((?:[^()]|\([^()]*\))*\)|[-−]?(?:\d+|\p{L}))`;
  const MARKS = new RegExp(String.raw`([\p{L}\d)\]}'’°!|])((?:${SCRIPT})+)`, "gu"), MARK = new RegExp(SCRIPT, "gu");
  const escape = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const typeset = s => s.replace(MARKS, (all, base, marks) => {
    const list = marks.match(MARK);
    let out = base;
    while (list.length) {
      const mark = list.shift(), tag = mark[0] === "^" ? "sup" : "sub";
      let inner = /^[{(]/.test(mark.slice(1)) ? mark.slice(2, -1) : mark.slice(1);
      // 2^2^n is a power in the exponent; a_i^2 is an index and a power beside each other.
      while (tag === "sup" && list[0]?.[0] === "^") inner += list.shift();
      out += `<${tag}>${typeset(inner)}</${tag}>`;
    }
    return out;
  });
  // In a text with a blank to fill in ("B_Y_", "_ < _") the underscores stay.
  const html = text => {
    const t = String(text).replace(/\bsqrt(?:\s+(?=\d)|(?=\())/g, "√").replace(/\bpi\b/g, "π").replace(/<=/g, "≤").replace(/>=/g, "≥");
    return /(?:^|\s)_|__|_(?:\s|$)/.test(t) ? escape(t) : typeset(escape(t));
  };
  const api = { html };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PlainMath = api;
})(typeof window === "undefined" ? globalThis : window);
