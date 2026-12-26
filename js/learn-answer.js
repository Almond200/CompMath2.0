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
  // A degree mark after an angle: °, ^\circ, ^{\circ}, deg or degrees.
  const degreeMark = String.raw`\s*(?:\^\s*\{\s*\\circ\s*\}|\^\s*\\circ(?![A-Za-z])|[°∘◦]|(?<![A-Za-z])deg(?:rees?)?\b\.?)`;
  const hasDegree = new RegExp(degreeMark, "i"), degreeMarks = new RegExp(degreeMark, "gi");
  // sin 60°, sin{60}° or, in its last group, sin( with the bracket still to be matched. No letter stands before the
  // name (arctan is not tan), except those of pi.
  const trigCall = new RegExp(String.raw`(?:(?<![A-Za-z])|(?<=pi))(sin|cos|tan)\s*(?:(?:(\d+(?:\s+\d+\s*/\s*\d+|\.\d*)?|\.\d+)|\{\s*(\d+\.?\d*|\.\d+)\s*\})${degreeMark}|([([{]))`, "gi");
  // Angles marked in degrees inside sin, cos and tan, for the textbooks, Practice and Arena alike. Each becomes ∡(60),
  // whose value is 60·π/180 and which is shown as 60°. No mark is left inside the call, so no later step converts or
  // drops it, and sin(60) without a mark stays in radians. A single mark at the end covers the whole argument, so
  // sin(30+15°) is sin(45°), unless there is a pi in it; otherwise each mark covers the number, name or group before it.
  function trigDegrees(src) {
    let text = String(src);
    if (!hasDegree.test(text) || !/sin|cos|tan/i.test(text)) return text;
    text = text.replace(/\\(?:left|right)(?![A-Za-z])/g, "");
    const call = new RegExp(trigCall), depthOf = c => "([{".includes(c) ? 1 : ")]}".includes(c) ? -1 : 0;
    let out = "", last = 0, match;
    while ((match = call.exec(text))) {
      const [all, name, plain, braced, bracket] = match;
      let end = match.index + all.length, arg;
      if (bracket) {
        const open = end;
        let depth = 1;
        for (; end < text.length && depth; end++) depth += depthOf(text[end]);
        if (depth) break;
        arg = angle(trigDegrees(text.slice(open, end - 1)));
      } else arg = `∡(${plain || braced})`;
      out += text.slice(last, match.index) + name + (bracket ? `(${arg})` : ` ${arg}`);
      last = call.lastIndex = end;
    }
    return out + text.slice(last);
    function angle(argument) {
      const marked = argument.replace(degreeMarks, "°"), whole = /^([^°]*[^°\s][^°]*)°\s*$/.exec(marked);
      if (whole && !/pi|π/i.test(whole[1])) return `∡(${whole[1]})`;
      const [first, ...rest] = marked.split("°");
      return rest.reduce((done, next) => {
        let i = done.trimEnd().length;
        if (/[)\]}]/.test(done[i - 1])) {
          // Back over the group, and over both groups of \frac{45}{2}, to the name before it.
          do { let depth = 0; do { depth += depthOf(done[--i]); } while (i > 0 && depth); } while (done[i] === "{" && done[i - 1] === "}");
          i -= (/\\?[A-Za-z]+\s*$/.exec(done.slice(0, i)) || [""])[0].length;
        } else i -= /(?:(?<![\w.])\d+\s+\d+\s*\/\s*\d+|[\w.π\\]*)$/.exec(done.slice(0, i))[0].length;
        return `${done.slice(0, i)}∡(${done.slice(i).trim()})${next}`;
      }, first);
    }
  }
  function normalize(src, symbolic) {
    // A $ between two digits would join them (6$0 read as 60; audit item 167), so it is refused.
    if (/\d\s*\$+\s*\d/.test(String(src))) throw new Error("A $ stands between two digits: remove it.");
    let s = trigDegrees(src).trim().replace(/\$/g, "");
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
      const fn = /^(ln|exp|arctan|sin|cos|tan|fib|∡)/.exec(s.slice(i));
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
  const SHOW = { "*": "×", "/": "÷", "-": "−", sqrt: "√", cbrt: "∛", pi: "π", "∡": "°" };
  const sym = t => SHOW[t.t] || t.v || t.t;
  const functions = { ln: Math.log, exp: Math.exp, arctan: Math.atan, sin: Math.sin, cos: Math.cos, tan: Math.tan, "∡": x => x * Math.PI / 180 };
  const unaryFunctions = ["sqrt", "cbrt", "fib", ...Object.keys(functions)];
  // Whether a value is already an angle from degrees: (30°)° would convert it twice.
  const inDegrees = n => !!n && (n.op === "∡" || (!["sin", "cos", "tan"].includes(n.op) && (inDegrees(n.a) || inDegrees(n.b))));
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
      if (unaryFunctions.includes(t)) {
        k++;
        if (!peek()) throw new Error(`${sym({ t })} needs a number after it.`);
        const a = atom();
        if (t === "∡" && inDegrees(a)) throw new Error("Write one degree sign for each angle.");
        return { op: t, a };
      }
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
        if (a === 0 && b === 0) return NaN;
        // A negative base has a real power when the exponent, in lowest terms, has an odd denominator: (-2)^(1/3) is -∛2.
        const exponent = a < 0 && !Number.isInteger(b) && !hasVariable(n.b) && exact.rational(n.b);
        return exponent && exponent[1] % 2n ? (exponent[0] % 2n ? -1 : 1) * Math.pow(-a, b) : Math.pow(a, b);
      }
    }
    return NaN;
  }

  // Exact arithmetic, for comparing answers in the textbooks, Practice and Arena. A rational value is a pair of
  // BigInts, so a term far below or above what Number can hold still counts: 1/2^2012 is not 0.
  const exact = (() => {
    function integerRoot(value, degree) {
      if (value < 0n) {
        if (degree === 2n) return null;
        const root = integerRoot(-value, degree);
        return root == null ? null : -root;
      }
      if (value < 2n) return value;
      let root = 1n << ((BigInt(value.toString(2).length) + degree - 1n) / degree);
      while (true) {
        const next = ((degree - 1n) * root + value / root ** (degree - 1n)) / degree;
        if (next >= root) return root ** degree === value ? root : null;
        root = next;
      }
    }
    function rationalRoot(numerator, denominator, degree) {
      const [a, b] = reduceFraction(numerator, denominator);
      const n = integerRoot(a, degree), d = integerRoot(b, degree);
      return n == null || d == null ? null : [n, d];
    }
    function reduceFraction(numerator, denominator) {
      if (denominator < 0n) { numerator = -numerator; denominator = -denominator; }
      if (denominator === 1n) return [numerator, denominator];
      if (numerator === 0n) return [0n, 1n];
      const magnitude = numerator < 0n ? -numerator : numerator;
      if ((denominator & (denominator - 1n)) === 0n) {
        const power = magnitude & -magnitude;
        const divisor = power < denominator ? power : denominator;
        return [numerator / divisor, denominator / divisor];
      }
      let divisor = magnitude, remainder = denominator;
      while (remainder) [divisor, remainder] = [remainder, divisor % remainder];
      return [numerator / divisor, denominator / divisor];
    }
    function ungroup(node) {
      while (node?.op === '()') node = node.a;
      return node;
    }
    function sameExpression(a, b) {
      a = ungroup(a);
      b = ungroup(b);
      if (!a || !b) return a === b;
      return a.op === b.op && a.v === b.v && sameExpression(a.a, b.a) && sameExpression(a.b, b.b);
    }
    const signOf = value => value < 0 ? -1 : value > 0 ? 1 : 0;
    const EXACT_FACTORIAL_LIMIT = 4096n, EXACT_POWER_LIMIT = 16384n, EXACT_BIT_LIMIT = 131072;
    const EAGER_REDUCTION_BITS = 16384;
    const integerValue = fraction => fraction && fraction[0] % fraction[1] === 0n ? fraction[0] / fraction[1] : null;
    // Prove that a term is defined before removing it. Integer powers can have a known
    // sign even when computing the full value would exceed the size budget.
    function knownSign(node) {
      node = ungroup(node);
      if (node.op === 'pi' || node.op === 'e') return 1;
      if (node.op === '!') {
        const input = integerValue(rational(node.a));
        return input != null && input >= 0n && input <= EXACT_FACTORIAL_LIMIT ? 1 : null;
      }
      if (node.op === 'neg' || node.op === 'sqrt' || node.op === 'cbrt') {
        const sign = knownSign(node.a);
        if (sign == null || (node.op === 'sqrt' && sign < 0)) return null;
        return node.op === 'neg' ? -sign : sign;
      }
      if (node.op === '*' || node.op === '/') {
        const a = knownSign(node.a), b = knownSign(node.b);
        return a == null || b == null || (node.op === '/' && b === 0) ? null : a * b;
      }
      if (node.op === '^') {
        const power = integerValue(rational(node.b)), base = knownSign(node.a);
        if (base != null && power != null) {
          if (power < -EXACT_POWER_LIMIT || power > EXACT_POWER_LIMIT || (base === 0 && power <= 0n)) return null;
          if (power === 0n || (base !== 0 && power % 2n === 0n)) return 1;
          return base;
        }
      }
      const fraction = rational(node);
      return fraction ? signOf(fraction[0]) : null;
    }
    function collectFactors(node, inverse, top, bottom) {
      node = ungroup(node);
      if (node.op === '*' || (node.op === '/' && (!inverse || knownSign(node.b)))) {
        collectFactors(node.a, inverse, top, bottom);
        collectFactors(node.b, node.op === '/' ? !inverse : inverse, top, bottom);
      } else (inverse ? bottom : top).push(node);
    }
    function cancelFactors(node) {
      const top = [], bottom = [];
      collectFactors(node, false, top, bottom);
      if (!bottom.length) return null;
      const remaining = top.filter(factor => {
        const index = bottom.findIndex(candidate => sameExpression(factor, candidate));
        if (index < 0 || !knownSign(factor)) return true;
        bottom.splice(index, 1);
        return false;
      });
      if (remaining.length === top.length) return null;
      const product = terms => terms.reduce((a, b) => a ? { op: '*', a, b } : b, null) || { op: 'num', v: '1' };
      const numerator = product(remaining);
      return bottom.length ? { op: '/', a: numerator, b: product(bottom) } : numerator;
    }
    function cancelPower(node) {
      const a = ungroup(node.a), b = ungroup(node.b);
      if (a.op !== '^' || b.op !== '^' || !sameExpression(a.a, b.a) || !knownSign(a.a)) return null;
      const left = integerValue(rational(a.b)), right = integerValue(rational(b.b));
      if (left == null || right == null) return null;
      if ([left, right].some(power => power < -EXACT_POWER_LIMIT || power > EXACT_POWER_LIMIT)) return null;
      const base = rational(a.a);
      return base && rationalOperation('^', base, [left - right, 1n]);
    }
    function collectTerms(node, negative = false) {
      node = ungroup(node);
      if (node.op === '+' || node.op === '-') return [
        ...collectTerms(node.a, negative), ...collectTerms(node.b, node.op === '-' ? !negative : negative)
      ];
      if (node.op === 'neg') return collectTerms(node.a, !negative);
      return [{ node, negative }];
    }
    function cancelTerms(node) {
      const terms = collectTerms(node), remaining = [];
      for (const term of terms) {
        const match = remaining.findIndex(other => other.negative !== term.negative && sameExpression(other.node, term.node));
        if (match < 0 || knownSign(term.node) == null) remaining.push(term);
        else remaining.splice(match, 1);
      }
      if (remaining.length === terms.length) return null;
      let sum = [0n, 1n];
      for (const term of remaining) {
        const value = rational(term.node);
        if (!value || !sum) return null;
        sum = rationalOperation(term.negative ? '-' : '+', sum, value);
      }
      return sum;
    }
    function piMultiple(node) {
      node = ungroup(node);
      if (node.op === 'pi') return [1n, 1n];
      if (node.op === '∡') {
        const degrees = rational(node.a);
        return degrees && rationalOperation('/', degrees, [180n, 1n]);
      }
      if (!['neg', '+', '-', '*', '/'].includes(node.op)) return null;
      const a = piMultiple(node.a);
      if (node.op === 'neg') return a && [-a[0], a[1]];
      if (node.op === '+' || node.op === '-') {
        const b = piMultiple(node.b);
        return a && b && rationalOperation(node.op, a, b);
      }
      if (a) {
        const b = rational(node.b);
        return b && rationalOperation(node.op, a, b);
      }
      if (node.op !== '*') return null;
      const b = piMultiple(node.b), scale = rational(node.a);
      return b && scale && rationalOperation('*', b, scale);
    }
    const sineHalves = { 0: 0n, 2: 1n, 6: 2n, 10: 1n, 12: 0n, 14: -1n, 18: -2n, 22: -1n };
    const integerTangents = { 0: 0n, 3: 1n, 9: -1n, 12: 0n, 15: 1n, 21: -1n };
    function rationalTrig(node) {
      const multiple = piMultiple(node.a);
      if (!multiple) return rational(node.a)?.[0] === 0n ? [node.op === 'cos' ? 1n : 0n, 1n] : null;
      if ((12n * multiple[0]) % multiple[1]) return null;
      const turns = 12n * multiple[0] / multiple[1] + (node.op === 'cos' ? 6n : 0n);
      const phase = (turns % 24n + 24n) % 24n;
      if (node.op === 'tan') {
        if (phase === 6n || phase === 18n) throw Error('Tangent is undefined at this angle');
        return integerTangents[phase] == null ? null : [integerTangents[phase], 1n];
      }
      return sineHalves[phase] == null ? null : reduceFraction(sineHalves[phase], 2n);
    }
    // Compare rational expressions without rounding, including powers beyond Number's range.
    function rational(node) {
      node = ungroup(node);
      if (node.op === 'num') {
        const [whole, decimal = ''] = node.v.split('.');
        return reduceFraction(BigInt(whole + decimal), 10n ** BigInt(decimal.length));
      }
      if (node.op === 'pi' || node.op === 'e') return null;
      if (node.op === 'ln') {
        const input = rational(node.a);
        return input && input[0] === input[1] ? [0n, 1n] : null;
      }
      if (node.op === 'exp' || node.op === 'arctan' || node.op === '∡') {
        return rational(node.a)?.[0] === 0n ? [node.op === 'exp' ? 1n : 0n, 1n] : null;
      }
      if (['sin', 'cos', 'tan'].includes(node.op)) return rationalTrig(node);
      if (node.op === '+' || node.op === '-') {
        const canceled = cancelTerms(node);
        if (canceled) return canceled;
      }
      if (node.op === '*' || node.op === '/') {
        const canceled = cancelFactors(node);
        if (canceled) return rational(canceled);
      }
      if (node.op === '/') {
        const power = cancelPower(node);
        if (power) return power;
      }
      const base = ungroup(node.a), other = ungroup(node.b);
      if (base.op === 'sqrt' || base.op === 'cbrt') {
        const degree = base.op === 'sqrt' ? 2n : 3n;
        const a = rational(base.a);
        if (a && (degree === 3n || a[0] >= 0n)) {
          if (node.op === '^' && other.op === 'num' && other.v === String(degree)) return a;
          if ((node.op === '*' || node.op === '/') && other.op === base.op) {
            const b = rational(other.a);
            if (b && (degree === 3n || b[0] >= 0n)) {
              const combined = rationalOperation(node.op, a, b);
              if (combined) return rationalRoot(...combined, degree);
            }
          }
        }
      }
      const left = rational(node.a);
      if (!left) return null;
      const [a, b] = left;
      if (node.op === 'neg') return [-a, b];
      if (node.op === 'fib') {
        if (a % b) return null;
        const value = fibonacci(a / b);
        return value == null ? null : [value, 1n];
      }
      if (node.op === 'sqrt' || node.op === 'cbrt') return rationalRoot(a, b, node.op === 'sqrt' ? 2n : 3n);
      if (node.op === '!') {
        const k = a / b;
        if (a % b || k < 0n || k > EXACT_FACTORIAL_LIMIT) return null;
        let result = 1n;
        for (let i = 2n; i <= k; i++) result *= i;
        return [result, 1n];
      }
      const right = rational(node.b);
      if (!right) return null;
      if (node.op === '^' && right[1] > 1n) {
        // 8^(2/3) and (-243)^(-3/5): a root first, when it is rational and real.
        if (right[1] > EXACT_POWER_LIMIT || (a < 0n && right[1] % 2n === 0n)) return null;
        const root = rationalRoot(a, b, right[1]);
        return root && rationalOperation('^', root, [right[0], 1n]);
      }
      return rationalOperation(node.op, left, right);
    }
    function rationalOperation(op, [a, b], [c, d]) {
      let n, denominator;
      switch (op) {
        case '+': n = a * d + b * c; denominator = b * d; break;
        case '-': n = a * d - b * c; denominator = b * d; break;
        case '*': n = a * c; denominator = b * d; break;
        case '/': n = a * d; denominator = b * c; break;
        case 'choose': {
          if (a % b || c % d) return null;
          const count = binomial(a / b, c / d);
          return count == null ? null : [count, 1n];
        }
        case '^': {
          const exponent = c / d;
          const magnitude = exponent < 0n ? -exponent : exponent;
          if (c % d || magnitude > EXACT_POWER_LIMIT || (a === 0n && exponent <= 0n) ||
            BigInt(Math.max(a.toString(2).length, b.toString(2).length)) * magnitude > BigInt(EXACT_BIT_LIMIT)) return null;
          [n, denominator] = exponent < 0n ? [b ** magnitude, a ** magnitude] : [a ** magnitude, b ** magnitude];
          break;
        }
      }
      if (!denominator) return null;
      if (denominator < 0n) { n = -n; denominator = -denominator; }
      const sizes = [n.toString(2).length, denominator.toString(2).length];
      // Large in-budget fractions can stay unreduced and compare by cross-product.
      // Avoid a GCD over two full factorial products on each input event.
      if (Math.min(...sizes) > EAGER_REDUCTION_BITS && Math.max(...sizes) <= EXACT_BIT_LIMIT) return [n, denominator];
      const reduced = reduceFraction(n, denominator);
      return reduced.some(part => part.toString(2).length > EXACT_BIT_LIMIT) ? null : reduced;
    }
    function fractionValue([numerator, denominator]) {
      if (numerator === 0n) return 0;
      const sign = numerator < 0n ? -1 : 1;
      const magnitude = numerator < 0n ? -numerator : numerator;
      const numeratorShift = Math.max(0, magnitude.toString(2).length - 53);
      const denominatorShift = Math.max(0, denominator.toString(2).length - 53);
      return sign * (Number(magnitude >> BigInt(numeratorShift)) / Number(denominator >> BigInt(denominatorShift))) *
        2 ** (numeratorShift - denominatorShift);
    }
    function evaluatedValue(fraction, value) {
      if (!fraction && !Number.isFinite(value)) throw Error('Expected a finite number');
      return { fraction, value: fraction ? fractionValue(fraction) : value };
    }
    function evaluated(node) {
      const fraction = rational(node);
      return evaluatedValue(fraction, fraction ? 0 : value(node, child => evaluated(child).value));
    }
    return { rationalRoot, reduceFraction, ungroup, sameExpression, signOf, integerValue, piMultiple, rational, rationalOperation, fractionValue, evaluatedValue, evaluated, EXACT_POWER_LIMIT };
  })();

  // The typeset form. A quotient is drawn as a fraction, so its own brackets are dropped.
  const bare = n => n.op === "()" ? n.a : n;
  function tex(n) {
    if (n.op === "∡") {
      const angle = bare(n.a);
      return "{" + (/^(num|variable|pi)$/.test(angle.op) ? tex(angle) : "\\left(" + tex(angle) + "\\right)") + "}^{\\circ}";
    }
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
  // Two rational values are compared exactly, as in Practice, so 2/3 is not 2/3 + 1/4^2013 and 5·2^98 + 1 is
  // not 5·2^98. The rounding below is only for values with a root, π or the like: a whole-number key takes the
  // rounding of arithmetic (sqrt(2)^2 - 1 comes out as 1.0000000000000004) but no bare decimal such as 1.0001,
  // and any other key has a relative tolerance.
  const worked = /[^\s\d.,−-]/;
  const amounts = (src, groupThousands) => parse(src, groupThousands).map(exact.evaluated);
  function equal(x, y, slack) {
    if (x.fraction && y.fraction) return x.fraction[0] * y.fraction[1] === y.fraction[0] * x.fraction[1];
    const v = x.value, w = y.value;
    return isFinite(v) && isFinite(w) &&
      Math.abs(v - w) <= (Number.isInteger(w) ? Math.min(1e-6, slack * Math.max(1, Math.abs(w))) : 1e-9 * Math.max(1, Math.abs(v), Math.abs(w)));
  }
  // Takes the values of x out of a copy of y, one for one; null when one of them isn't there.
  function without(y, x, slack) {
    const rest = y.slice();
    return x.every(v => { const i = rest.findIndex(w => equal(v, w, slack)); return i >= 0 && rest.splice(i, 1); }) ? rest : null;
  }
  function sameValues(a, b, ordered) {
    let x, y;
    try {
      y = amounts(b); x = amounts(a);
      // "161,529" may be one number or two. The key says which: a list is written with spaces ("161, 529").
      if (y.length > 1 && x.length !== y.length) x = amounts(a, false);
    } catch (e) { return false; }
    if (x.length !== y.length) return false;
    const slack = worked.test(String(a).trim()) ? 1e-12 : 0;
    return ordered ? x.every((v, i) => equal(v, y[i], slack)) : !!without(y, x, slack);
  }

  // Some, but not all, of the values of a list, and nothing else: 13 for the key "13, 7".
  function incomplete(a, b) {
    try {
      const all = amounts(b), given = amounts(a, false);
      return !entries(b) && all.length >= 2 && given.length < all.length && !!without(all, given, 0);
    } catch (e) { return false; }
  }

  // What a student types in a textbook's answer box, brought to the forms the key is compared in, so that the
  // books take what Practice takes: a mixed number (5 1/2), a degree mark, a percent sign, and a list in
  // brackets, with semicolons or with its unknown named again (x = 2, x = 5). `key` says what is meant: a
  // point keeps its brackets, 30° is π/6 when the key has π, and 25% is 1/4 unless the key is more than 1.
  // `percent` says that the question asks for a percentage, so 12% stands for 12 and never for 12/100.
  const listBrackets = /^(?:\\?\{(.*?)\\?\}|\[(.*)\]|\((.*)\))$/s;
  function tidy(src, key, percent = false) {
    let s = trigDegrees(src).trim().replace(/\$/g, "");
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
      : s.replace(degreeMarks, "");
    if (/%/.test(s)) {
      let most = 0; try { most = Math.max(...readValues(key).map(Math.abs)); } catch (e) { /* no number to compare */ }
      const share = s.replace(/([\d.]+|\([^()]*\))\s*\\?%/g, "($1/100)");
      if (percent) s = s.replace(/\s*\\?%/g, "");
      else if (most <= 1 || sameValues(share, key)) s = share;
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
  const signInNumber = new RegExp(String.raw`\d\s*(?:\$+|\\?%|${degreeMark})\s*\d`, "i");
  function read(src, it) {
    // 1/0, (-4)^(1/2) and 9^(9^9) can be parsed, but have no value to compare.
    const check = text => parse(text).forEach(node => {
      try { exact.evaluated(node); } catch (e) { throw new Error("It is not a real number, or it is too large to work out."); }
    });
    if (it.variable) { parse(src, true, false, it.variable); return src; }
    let s = String(src).trim();
    if (signInNumber.test(s)) throw new Error("A sign stands between two digits: remove it.");
    // Degrees inside sin, cos and tan have a meaning in any question; one that is left stands for the answer itself.
    s = trigDegrees(s);
    if (hasDegree.test(s) && !/\\circ|°|degree|pi|π/.test([it.answer, it.q, it.problem, it.prompt, it.solution].join(" "))) throw new Error("Enter the number without a degree sign.");
    s = tidy(byName(s, it), it.answer, /percent/i.test(it.prompt || ""));
    if (entries(it.answer)) {
      const typed = entries(s);
      if (!typed) throw new Error("Enter it in brackets, for example (2, 3).");
      typed.forEach(check);
    } else check(s);
    return s;
  }
  const readsAsList = key => { try { return parse(key).length > 1; } catch (e) { return false; } };

  // Two expressions in one variable agree when they agree at several sample points (used by the new
  // curriculum's preview for answers such as (3x+1)/(4x+1); "same" above is unchanged). Points where
  // both are undefined are skipped; at least three points must be compared. This is a numerical test of
  // equality as functions at seven fixed points, not a proof of identity; its known limits (domain
  // differences ignored, restricted-domain answers rejected, no abs(), fixed points and tolerance) are recorded in docs/history/audits/textbooks.md, "Expression answers: limits of the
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

  const api = { parse, value, values, toTex, toSymbolicTex, closeOpen, trigDegrees, same, tidy, read, incomplete, sameExpression, entries, binomial, fibonacci, exact };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LearnAnswer = api;
})(typeof window !== "undefined" ? window : this);
