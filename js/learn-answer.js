// The answer grammar of the Learn math keyboard (CONVENTIONS §14). An answer is a plain
// expression such as 3/4, 2sqrt(3), 7pi/2, -5 or a comma list such as 4, 9. It is read into a
// small tree, which gives its value (answers are compared by value) and its typeset form (the
// box shows the answer typeset as it is built, so the student never types LaTeX).
// The browser reads window.LearnAnswer; tools/curriculum/check-chapters.cjs loads the same file in Node.
(function (root) {
  "use strict";
  // What a student might reasonably type is first brought to the plain grammar: sqrt(2), sqrt 2,
  // √2, pi, π, 2**3, 2², ×, ÷, ·, the Unicode minus, square and curly brackets, LaTeX such as
  // \frac{3}{4} or \sqrt{3}, a leading "x = ", 1,000 as one thousand, and "and" or "or"
  // between the items of a list.
  const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
  function normalize(src, symbolic) {
    // A $ between two digits would join them (6$0 read as 60; audit item 167), so it is refused.
    if (/\d\s*\$+\s*\d/.test(String(src))) throw new Error("A $ stands between two digits: remove it.");
    let s = String(src).trim().replace(/\$/g, "");
    s = s.replace(/^[a-z]\s*=\s*/i, "").replace(/=\s*$/, "");
    s = s.replace(/\\left|\\right|\\[,;!:]|\\displaystyle/g, "");
    // LaTeX, innermost first, so nested fractions and roots come out right.
    for (let k = 0; k < 8; k++) {
      const t = s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "(($1)/($2))")
        .replace(/\\[dt]?frac\s*(\d)\s*(\d)/g, "($1/$2)")
        .replace(/\\[dt]?binom\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "choose($1, $2)")
        .replace(/\\sqrt\s*\[([1-9]\d*)\]\s*\{([^{}]*)\}/g, (_, degree, base) =>
          degree === "3" ? `cbrt(${base})` : `((${base})^(1/${degree}))`)
        .replace(/\\sqrt\s*\{([^{}]*)\}/g, "sqrt($1)");
      if (t === s) break;
      s = t;
    }
    s = s.replace(/\\(?:mathrm|text)\s*\{\s*i\s*\}|ⅈ/g, "i");
    s = s.replace(/\\(pi|sqrt|ln|exp|sin|cos|tan|arctan)\b/g, "$1").replace(/\\(?:cdot|times)\b/g, "*").replace(/\\div\b/g, "/").replace(/\\pm\b/g, "±");
    s = s.replace(/\batan(?=\s*\()/gi, "arctan")
      .replace(/\btan\s*\^\s*(?:[-−]1|\{[-−]1\}|\([-−]1\))\s*(?=\()/gi, "arctan");
    s = s.replace(/(?:\\)?\blog\s*_?\s*(?:\{(\d+)\}|(\d+))\s*\(([^()]*)\)/gi,
      (_, bracedBase, base, input) => `(ln(${input})/ln(${bracedBase || base}))`);
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => "^(" + [...m].map(c => SUP[c]).join("") + ")");
    s = s.replace(/\*\*/g, "^").replace(/[×·∙⋅]/g, "*").replace(/[÷∕]/g, "/").replace(/[−–—]/g, "-")
      .replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/∛/g, "cbrt").replace(/[[{]/g, "(").replace(/[\]}]/g, ")");
    if (!symbolic) s = s.toLowerCase();
    s = s.replace(/\s+(?:and|or)\s+/gi, ", ").replace(/\bsquare\s*root\s*(?:of)?\b/gi, "sqrt");
    return s;
  }

  // Tokens: numbers, pi, sqrt, cbrt, + - * / ^ ! ( ) and the comma.
  function tokens(src, groupThousands = true, allowImaginary, variable, symbolic) {
    const out = [], groups = [];
    const s = normalize(src, symbolic);
    const variableToken = variable?.toLowerCase();
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const rest = s.slice(i);
      // A scalar bracket can contain spaced thousands separators. Lists, symbolic tuples
      // and choose(n, k) still use commas to separate their entries.
      const grouped = groups.length
        ? groups.at(-1) && /^\d{1,3}(?:,\s*\d{3})+(?:\.\d*)?(?![\d.]|,\s*\d)/.exec(rest)
        : groupThousands && /^\d{1,3}(?:,\d{3})+(?:\.\d*)?(?![\d.]|,\d)/.exec(rest);
      const num = grouped || /^(\d+\.?\d*|\.\d+)/.exec(rest);
      if (num) {
        // "1 1/2" would silently read as 1 × 1/2; better to ask.
        if (out.length && out[out.length - 1].t === "num") throw new Error("Two numbers stand side by side: put a sign or a bracket between them.");
        const digits = num[0];
        const token = { t: "num", v: digits.replace(/[,\s]/g, "") };
        if (grouped) token.display = digits.replace(/,\s*/g, "{,}");
        out.push(token); i += digits.length; continue;
      }
      if (s.startsWith("pi", i)) { out.push({ t: "pi" }); i += 2; continue; }
      if (s.startsWith("sqrt", i)) { out.push({ t: "sqrt" }); i += 4; continue; }
      if (s.startsWith("cbrt", i)) { out.push({ t: "cbrt" }); i += 4; continue; }
      if (s.startsWith("choose", i)) { out.push({ t: "choose" }); i += 6; continue; }
      const fn = /^(ln|exp|arctan|sin|cos|tan|fib)/.exec(s.slice(i));
      if (fn) { out.push({ t: fn[1] }); i += fn[1].length; continue; }
      if (c === variableToken) { out.push({ t: "variable", v: variable }); i++; continue; }
      if (c === "e" && !/[\d_₀-₉]/.test(s[i + 1] || "")) { out.push({ t: "e" }); i++; continue; }
      if (allowImaginary && c === "i") { out.push({ t: "i" }); i++; continue; }
      if (symbolic) {
        if (/^inf(?:inity)?\b/i.test(s.slice(i))) throw new Error("Use infinity in an interval");
        const symbol = /^([A-Za-z\p{Script=Greek}])(?:_(?:\(([A-Za-z0-9]+)\)|(\d+|[A-Za-z]))|([₀-₉]+))?/u.exec(s.slice(i));
        if (symbol) {
          const [, letter, braced, plain, unicode] = symbol;
          const index = braced || plain || (unicode && [...unicode].map(digit => digit.charCodeAt(0) - '₀'.charCodeAt(0)).join(''));
          out.push({ t: "variable", v: index ? `${letter}_{${index}}` : letter });
          i += symbol[0].length; continue;
        }
      }
      if ("+-*/^!(),±".indexOf(c) !== -1) {
        if (c === "(") {
          const previous = out.at(-1)?.t;
          groups.push(previous !== "choose" && (!symbolic || groupThousands || unaryFunctions.includes(previous)));
        }
        if (c === ")") groups.pop();
        out.push({ t: c }); i++; continue;
      }
      throw new Error(`"${c}" is not part of an answer: use digits, + − × ÷ ^, √, π and brackets.`);
    }
    return out;
  }
  const SHOW = { "*": "×", "/": "÷", "-": "−", sqrt: "√", cbrt: "∛", pi: "π" };
  const sym = t => SHOW[t.t] || t.v || t.t;
  const functions = { ln: Math.log, exp: Math.exp, arctan: Math.atan, sin: Math.sin, cos: Math.cos, tan: Math.tan };
  const unaryFunctions = ["sqrt", "cbrt", "fib", ...Object.keys(functions)];
  const atomTokens = ["num", "variable", "pi", "e", "choose", "(", ...unaryFunctions];

  // expr := term (("+" | "-") term)*
  // term := unary (("*" | "/" | nothing) unary)*      (nothing: 2sqrt(3), 7pi, 2(3))
  // unary := "-" unary | power
  // power := atom "!"? ("^" unary)?
  // atom := number | pi | sqrt atom | cbrt atom | "(" expr ")" | choose "(" expr "," expr ")"
  function parseOne(toks, symbolic) {
    let k = 0;
    const peek = () => toks[k] && toks[k].t;
    const eat = t => {
      if (peek() !== t) throw new Error(peek() === "," ? "There is a comma inside the brackets." : "A bracket is not closed.");
      k++;
    };
    const startsAtom = () => peek() === "i" || atomTokens.includes(peek());
    function expr() {
      let a = term();
      while (peek() === "+" || peek() === "-") { const op = toks[k++].t; a = { op, a, b: term() }; }
      return a;
    }
    function term() {
      let a = unary();
      for (;;) {
        if (peek() === "*" || peek() === "/") { const op = toks[k++].t; a = { op, a, b: unary() }; }
        else if (startsAtom()) a = { op: "*", a, b: power(), implicit: true };
        else return a;
      }
    }
    function unary() {
      if (peek() === "-") { k++; return { op: "neg", a: unary() }; }
      if (peek() === "+") { k++; return unary(); }
      return power();
    }
    function power() {
      let a = atom();
      if (peek() === "!") { k++; a = { op: "!", a }; }
      if (peek() === "^") { k++; return { op: "^", a, b: unary() }; }
      return a;
    }
    function atom() {
      const t = peek();
      if (t === "num" || t === "variable") {
        const { v, display } = toks[k++];
        return display ? { op: t, v, display } : { op: t, v };
      }
      if (t === "pi" || t === "e" || t === "i") { k++; return { op: t }; }
      if (unaryFunctions.includes(t)) { k++; if (!peek()) throw new Error(`${sym({ t })} needs a number after it.`); return { op: t, a: atom() }; }
      if (t === "choose") {
        k++;
        eat("(");
        const a = expr();
        eat(",");
        const b = expr();
        eat(")");
        return { op: "choose", a, b };
      }
      if (t === "(") {
        k++;
        if (peek() === ")") throw new Error("A pair of brackets is empty.");
        const first = expr();
        if (symbolic && peek() === ",") {
          const items = [first];
          while (peek() === ",") { k++; items.push(expr()); }
          eat(")");
          return { op: "tuple", items };
        }
        eat(")");
        return { op: "()", a: first };
      }
      if (!t) throw new Error(k ? `Something is missing after "${sym(toks[k - 1])}".` : "The answer is empty.");
      throw new Error(k ? `Something is missing between "${sym(toks[k - 1])}" and "${sym(toks[k])}".` : `The answer cannot start with "${sym(toks[k])}".`);
    }
    const e = expr();
    if (k !== toks.length) throw new Error(toks[k].t === ")" ? "There is a ) with no ( before it." : `There is an extra "${sym(toks[k])}".`);
    return e;
  }

  // A list of expressions, split at the commas. An item with ± stands for two: 2±√3 is the
  // list 2+√3, 2−√3.
  function expandPm(part) {
    const i = part.findIndex(t => t.t === "±");
    if (i < 0) return [part];
    return [...expandPm([...part.slice(0, i), { t: "+" }, ...part.slice(i + 1)]), ...expandPm([...part.slice(0, i), { t: "-" }, ...part.slice(i + 1)])];
  }
  function parse(src, groupThousands, allowImaginary = false, variable, symbolic = false) {
    const toks = tokens(src, groupThousands, allowImaginary, variable, symbolic), parts = [[]];
    if (!toks.length) throw new Error("The answer is empty.");
    let depth = 0;
    for (const token of toks) {
      if (token.t === "(") depth++;
      if (token.t === ")") depth--;
      if (token.t === "," && depth === 0) parts.push([]);
      else parts[parts.length - 1].push(token);
    }
    if (parts.some(p => !p.length)) throw new Error("The list has an empty item: check the commas.");
    // Each ± doubles the answers, so the count is capped before any are built (a report,
    // 2026-10-31: sixteen ± signs made 65,536 answers and stalled the preview).
    const PM_MAX = 3, ANSWERS_MAX = 24;
    let total = 0;
    parts.forEach(p => {
      const n = p.filter(t => t.t === "±").length;
      if (n > PM_MAX) throw new Error(`An answer can have at most ${PM_MAX} ± signs.`);
      total += 2 ** n;
    });
    if (total > ANSWERS_MAX) throw new Error(`The answer stands for more than ${ANSWERS_MAX} values; list fewer.`);
    return parts.flatMap(expandPm).map(part => parseOne(part, symbolic));
  }

  function binomial(n, k) {
    if (n < 0n || n.toString(2).length > 64 || k < 0n) return null;
    if (k > n) return 0n;
    const count = k < n - k ? k : n - k;
    if (count > 2048n) return null;
    let result = 1n;
    for (let i = 1n; i <= count; i++) result = result * (n - count + i) / i;
    return result;
  }

  function fibonacci(index) {
    if (index < 0n || index > 16384n) return null;
    let a = 0n, b = 1n;
    for (const bit of index.toString(2)) {
      const even = a * (2n * b - a), odd = a * a + b * b;
      [a, b] = bit === "0" ? [even, odd] : [odd, even + odd];
    }
    return a;
  }

  function value(n, childValue = value) {
    if (Object.hasOwn(functions, n.op)) return functions[n.op](childValue(n.a));
    switch (n.op) {
      case "num": return parseFloat(n.v);
      case "pi": return Math.PI;
      case "e": return Math.E;
      case "sqrt": return Math.sqrt(childValue(n.a));
      case "cbrt": return Math.cbrt(childValue(n.a));
      case "fib": {
        const index = childValue(n.a);
        return Number.isSafeInteger(index) ? Number(fibonacci(BigInt(index)) ?? NaN) : NaN;
      }
      case "choose": {
        const a = childValue(n.a), b = childValue(n.b);
        if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) return NaN;
        return Number(binomial(BigInt(a), BigInt(b)) ?? NaN);
      }
      case "()": return childValue(n.a);
      case "neg": return -childValue(n.a);
      case "!": {
        const k = childValue(n.a);
        if (!Number.isInteger(k) || k < 0 || k > 170) return NaN;
        let result = 1;
        for (let i = 2; i <= k; i++) result *= i;
        return result;
      }
      case "+": return childValue(n.a) + childValue(n.b);
      case "-": return childValue(n.a) - childValue(n.b);
      case "*": return childValue(n.a) * childValue(n.b);
      case "/": return childValue(n.a) / childValue(n.b);
      case "^": {
        const a = childValue(n.a), b = childValue(n.b);
        return a === 0 && b === 0 ? NaN : Math.pow(a, b);
      }
    }
    return NaN;
  }

  // The typeset form. A quotient is drawn as a fraction, so its own brackets are dropped.
  const bare = n => n.op === "()" ? n.a : n;
  function tex(n) {
    if (Object.hasOwn(functions, n.op)) return "\\" + n.op + "\\left(" + tex(bare(n.a)) + "\\right)";
    switch (n.op) {
      case "num": return n.display || n.v;
      case "variable": return n.v;
      case "pi": return "\\pi";
      case "e": return "e";
      case "i": return "i";
      case "sqrt": return "\\sqrt{" + tex(bare(n.a)) + "}";
      case "cbrt": return "\\sqrt[3]{" + tex(bare(n.a)) + "}";
      case "fib": return "F_{" + tex(bare(n.a)) + "}";
      case "choose": return "\\binom{" + tex(bare(n.a)) + "}{" + tex(bare(n.b)) + "}";
      case "tuple": return "\\left(" + n.items.map(tex).join(",\\ ") + "\\right)";
      // Brackets around a single number, root or fraction are only grouping: drawn without them.
      case "()": return /^(num|pi|sqrt|cbrt|\/|\(\))$/.test(n.a.op) ? tex(n.a) : "\\left(" + tex(n.a) + "\\right)";
      case "neg": return "-" + tex(n.a);
      case "!": return tex(n.a) + "!";
      case "+": return tex(n.a) + "+" + tex(n.b);
      case "-": return tex(n.a) + "-" + tex(n.b);
      case "*": {
        // 2pi and 2sqrt(3) need no sign. Two numbers side by side do, and so does a number
        // before a fraction: 2(3/4) drawn as 2 3/4 would read as the mixed number.
        const right = tex(n.b), r = bare(n.b);
        const sign = !n.implicit ? "\\times " : /^\d|^\./.test(right) || r.op === "/" ? "\\cdot " : "";
        return tex(n.a) + sign + right;
      }
      case "/": return "\\frac{" + tex(bare(n.a)) + "}{" + tex(bare(n.b)) + "}";
      case "^": return (n.a.op === "()" ? "\\left(" + tex(n.a.a) + "\\right)" : /^(num|variable|pi)$/.test(n.a.op) ? tex(n.a) : "{" + tex(n.a) + "}") + "^{" + tex(bare(n.b)) + "}";
    }
    return "";
  }
  function toTex(src, groupThousands, allowImaginary, variable) { return parse(src, groupThousands, allowImaginary, variable).map(tex).join(",\\ "); }
  function hasVariable(node) {
    return !!node && (node.op === "variable" || hasVariable(node.a) || hasVariable(node.b) || node.items?.some(hasVariable));
  }
  // Practice can save and display symbolic work even when its answer key expects a number.
  function toSymbolicTex(src) {
    const sides = src.split("=").map(side => parse(side, false, false, undefined, true));
    if (!sides.some(side => side.some(hasVariable))) throw new Error("Expected a variable");
    if (sides.length > 1 && sides.some(side => side.length !== 1)) throw new Error("Expected an expression on each side");
    return sides.map(side => side.map(tex).join(",\\ ")).join("=");
  }

  // Close the brackets a student has opened but not yet closed, so the box can typeset an
  // answer while it is being built.
  function closeOpen(src) {
    const s = String(src);
    let depth = 0;
    for (const c of s) { if (c === "(") depth++; else if (c === ")" && depth > 0) depth--; }
    return s + ")".repeat(depth);
  }

  // Compare lists as sets, so "9, 4" matches "4, 9" and "6/8" matches "3/4".
  const readValues = (src, groupThousands) => parse(src, groupThousands).map(node => value(node));
  function values(src) { return readValues(src).sort((x, y) => x - y); }
  // The entries of a point or ordered tuple such as (2, 3sqrt(5)); null for anything else.
  function entries(src) {
    const s = String(src).trim();
    if (!s.startsWith("(") || !s.endsWith(")")) return null;
    const out = []; let depth = 0, from = 1;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === "(") depth++;
      else if (s[i] === ")") { if (!--depth && i < s.length - 1) return null; }
      if ((s[i] === "," && depth === 1) || i === s.length - 1) { out.push(s.slice(from, i)); from = i + 1; }
    }
    return depth === 0 && out.length > 1 ? out : null;
  }
  // `b` is the key. A list whose places have names ("Enter r and s") is `ordered`: 5, 4 is not 4, 5.
  function same(a, b, ordered = false) {
    if (sameValues(a, b, ordered)) return true;
    const p = entries(a), q = entries(b);
    return !!p && !!q && p.length === q.length && p.every((v, i) => sameValues(v, q[i]));
  }
  // Whole-number answers require equality, except for the rounding of arithmetic: sqrt(2)^2 - 1 comes
  // out as 1.0000000000000004. A bare decimal such as 1.0001 gets no slack. Other results have a relative tolerance.
  const worked = /[^\s\d.,−-]/;
  function sameValues(a, b, ordered) {
    // Compare decimal integer literals before Number rounds adjacent large counts together.
    const integer = /^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)$/;
    const left = String(a).trim(), right = String(b).trim();
    if (integer.test(left) && integer.test(right)) return BigInt(left.replace(/,/g, "")) === BigInt(right.replace(/,/g, ""));
    let x, y;
    try {
      y = readValues(b); x = readValues(a);
      // "161,529" may be one number or two. The key says which: a list is written with spaces ("161, 529").
      if (y.length > 1 && x.length !== y.length) x = readValues(a, false);
    } catch (e) { return false; }
    if (x.length !== y.length) return false;
    if (!ordered) [x, y].forEach(list => list.sort((p, q) => p - q));
    const slack = worked.test(left) ? 1e-12 : 0;
    return x.every((v, i) => isFinite(v) && isFinite(y[i]) &&
      Math.abs(v - y[i]) <= (Number.isInteger(y[i]) ? Math.min(1e-6, slack * Math.max(1, Math.abs(y[i]))) : 1e-9 * Math.max(1, Math.abs(v), Math.abs(y[i]))));
  }

  // Some, but not all, of the values of a list, and nothing else: 13 for the key "13, 7".
  function incomplete(a, b) {
    try {
      const rest = readValues(b), given = readValues(a, false);
      if (entries(b) || rest.length < 2 || given.length >= rest.length) return false;
      return given.every(v => {
        const i = rest.findIndex(w => isFinite(v) && Math.abs(v - w) <= 1e-9 * Math.max(1, Math.abs(w)));
        return i >= 0 && rest.splice(i, 1).length > 0;
      });
    } catch (e) { return false; }
  }

  // What a student types in a textbook's answer box, brought to the forms the key is compared in, so that the
  // books take what Practice takes: a mixed number (5 1/2), a degree mark, a percent sign, and a list in
  // brackets, with semicolons or with its unknown named again (x = 2, x = 5). `key` says what is meant: a
  // point keeps its brackets, 30° is π/6 when the key has π, and 25% is 1/4 unless the key is more than 1.
  // `percent` says whether 12% may stand for 12.
  const listBrackets = /^(?:\\?\{(.*?)\\?\}|\[(.*)\]|\((.*)\))$/s;
  const degreeMark = String.raw`\s*(?:\^\s*\{\s*\\circ\s*\}|\^\s*\\circ|[°∘◦]|\bdeg(?:rees?)?\b\.?)`;
  function tidy(src, key, percent = true) {
    let s = String(src).trim().replace(/\$/g, "");
    if (entries(key)) return s;
    const list = readsAsList(key);
    if (list) s = s.replace(/\s*;\s*/g, ", ").replace(/((?:,|\band|\bor)\s*)[a-z]\s*=/gi, "$1");
    const inside = s.match(listBrackets);
    // Only a pair of brackets around everything is dropped: (1+2), (3+4) has two pairs.
    if (inside && s.includes(",")) {
      const text = inside.slice(1).find(x => x !== undefined);
      let depth = 0;
      if ([...text].every(c => (depth += "([{".includes(c) ? 1 : ")]}".includes(c) ? -1 : 0) >= 0)) s = text.trim();
    }
    s = s.replace(/(?<![\w.^/])(\d+)\s+(\d+)\s*\/\s*(\d+)(?![\w./^]|\s+\d)/g,
      (mixed, whole, top, bottom) => +top < +bottom ? `(${whole}+${top}/${bottom})` : mixed);
    s = /pi|π/.test(key) ? s.replace(new RegExp("([\\d.]+|\\([^()]*\\))" + degreeMark, "gi"), "($1*pi/180)")
      : s.replace(new RegExp(degreeMark, "gi"), "");
    if (/%/.test(s)) {
      let most = 0; try { most = Math.max(...readValues(key).map(Math.abs)); } catch (e) { /* no number to compare */ }
      const share = s.replace(/([\d.]+|\([^()]*\))\s*\\?%/g, "($1/100)"), plain = s.replace(/\s*\\?%/g, "");
      if (most <= 1 || sameValues(share, key)) s = share;
      else if (percent) s = plain;
      else throw new Error("Enter the number without a percent sign.");
    }
    return s;
  }
  // The names a prompt gives the places of an ordered list or a point: "Enter $r$ and $s$ in that order", "the form $(x,y)$".
  function placeNames(prompt, count) {
    const point = /\(([A-Za-z](?:,\s*[A-Za-z])+)\)/.exec(prompt);
    const names = point ? point[1].split(/,\s*/) : [...prompt.slice(prompt.lastIndexOf("Enter")).matchAll(/\$([A-Za-z])\$/g)].map(m => m[1]);
    return names.length === count ? names : null;
  }
  // Values typed with their names ("s = 5, r = 4") are put in the order the item asks for. A name that is
  // missing, repeated or not the item's is refused, so 4 and 5 never count for the wrong letters.
  function byName(s, it) {
    const point = entries(it.answer);
    if (!(it.ordered || point) || !s.includes("=")) return s;
    const body = s.replace(/\$/g, "").trim(), inside = body.match(listBrackets);
    const bits = (inside ? inside.slice(1).find(x => x !== undefined) : body).split(/(?:^|[,;]|\band\b)\s*([A-Za-z])\s*=/);
    const names = placeNames(it.prompt || "", point ? point.length : parse(it.answer).length), given = new Map();
    for (let i = 1; i < bits.length; i += 2) given.set(bits[i].toLowerCase(), bits[i + 1].trim());
    if (!names || bits[0].trim() || bits.length !== 2 * names.length + 1 || !names.every(n => given.get(n.toLowerCase()))) {
      throw new Error(names ? `Name each of ${names.join(", ")} once, or enter the values alone in that order.` : "Enter the values alone, in the order asked for.");
    }
    const list = names.map(n => given.get(n.toLowerCase())).join(", ");
    return point ? `(${list})` : list;
  }
  // An answer typed for a textbook item, in the form its key is compared in; throws, with what to change, when it
  // can't be read. A sign the question has no use for is refused, not dropped: 8% and 8° are not the difference 8, and
  // 1%00 is not 100. A percent for a key above 1 needs a prompt that asks for a percentage.
  const signInNumber = new RegExp(String.raw`\d\s*(?:\$+|\\?%|${degreeMark})\s*\d`, "i"), hasDegree = new RegExp(degreeMark, "i");
  function read(src, it) {
    if (it.variable) { parse(src, true, false, it.variable); return src; }
    let s = String(src).trim();
    if (signInNumber.test(s)) throw new Error("A sign stands between two digits: remove it.");
    if (hasDegree.test(s) && !/\\circ|°|degree|pi|π/.test([it.answer, it.q, it.problem, it.prompt, it.solution].join(" "))) throw new Error("Enter the number without a degree sign.");
    s = tidy(byName(s, it), it.answer, /percent/i.test(it.prompt || ""));
    if (entries(it.answer)) {
      const typed = entries(s);
      if (!typed) throw new Error("Enter it in brackets, for example (2, 3).");
      typed.forEach(v => parse(v));
    } else parse(s);
    return s;
  }
  const readsAsList = key => { try { return parse(key).length > 1; } catch (e) { return false; } };

  // Two expressions in one variable agree when they agree at several sample points (used by the new
  // curriculum's preview for answers such as (3x+1)/(4x+1); "same" above is unchanged). Points where
  // both are undefined are skipped; at least three points must be compared. This is a numerical test of
  // equality as functions at seven fixed points, not a proof of identity; its known limits (domain
  // differences ignored, restricted-domain answers rejected, no abs(), real odd roots of negatives
  // undefined, fixed points and tolerance) are recorded in docs/history/audits/textbooks.md, "Expression answers: limits of the
  // numerical check". Authors follow curriculum/AUTHORING-STANDARD.md §11, "Answers that are expressions".
  function sameExpression(a, b, variable) {
    let pa, pb;
    try { pa = parse(a, true, false, variable); pb = parse(b, true, false, variable); } catch (e) { return false; }
    if (pa.length !== 1 || pb.length !== 1) return false;
    const at = (n, t) => { const rec = m => m.op === "variable" ? t : value(m, rec); return rec(n); };
    let compared = 0;
    for (const t of [0.37, 1.91, -2.43, 3.17, 5.71, -0.83, 7.29]) {
      const u = at(pa[0], t), w = at(pb[0], t);
      if (!isFinite(u) && !isFinite(w)) continue;
      if (!isFinite(u) || !isFinite(w) || Math.abs(u - w) > 1e-9 * Math.max(1, Math.abs(u), Math.abs(w))) return false;
      compared++;
    }
    return compared >= 3;
  }

  const api = { parse, value, values, toTex, toSymbolicTex, closeOpen, same, tidy, read, incomplete, sameExpression, entries, binomial, fibonacci };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LearnAnswer = api;
})(typeof window !== "undefined" ? window : this);
