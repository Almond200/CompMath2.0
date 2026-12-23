"""Shared start of the Number Theory I and Combinatorics & Probability I verification scripts (n1_NN.py, c1_NN.py).

    from volume1 import *;  let, ex, done = chapter("number-theory-1/N1.1")

- let("item", value) records the independently computed answer of an answered item. For a contest problem with
  printed choices the value is compared with every choice of the archive statement, and the letter that it gives
  is what the chapter's answer and the live key must be. Give a letter ("C") only when the choices are words; a
  tuple or list is compared with the numbers in the choice, in order.
- ex("item", value) does the same for an Example, which has no answer field, against the live key.
- done() checks everything with common.finish.
"""
import itertools, json, math, re, subprocess, sys
from fractions import Fraction as Q
from pathlib import Path
import sympy as sp
import common

R = range
ROOT = common.ROOT

def only(it):
    g = list(it); assert len(g) == 1, g[:9]; return g[0]
def digits(n, b=10):
    out = []
    while n: out.append(n % b); n //= b
    return out[::-1] or [0]
def ds(n, b=10): return sum(digits(n, b))
def lcm(*a): return math.lcm(*a)
def num(d, b=10):
    v = 0
    for x in d: v = v * b + x
    return v
def isp(n): return n > 1 and all(n % p for p in R(2, math.isqrt(n) + 1))
def divs(n): return [d for d in R(1, n + 1) if n % d == 0] if n < 4000 else sp.divisors(n)
def issq(n): return n >= 0 and math.isqrt(n) ** 2 == n

def tex(s):
    """The value of a printed choice, or None when it isn't a number."""
    s = re.sub(r"\\(text|textrm|mathrm|textbf|mbox)\s*\{[^{}]*\}", " ", s)
    s = s.replace("$", " ").replace("{,}", "").replace("\\,", " ").replace("\\ ", " ").replace("\\!", "").replace("\\%", "").replace("\\$", "").replace("\\qquad", " ").replace("\\quad", " ").replace("\\displaystyle", "").replace("^\\circ", "").replace("^{\\circ}", "")
    s = re.sub(r"\\[dt]frac", r"\\frac", s).replace("\\left", "").replace("\\right", "")
    s = re.sub(r"(?<=\d),\s?(?=\d{3}(?!\d))", "", s).strip().rstrip(".;,")
    s = re.sub(r"(?<=\d) (?=\d{3}(?!\d))", "", s)
    grp = r"(\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}|\\sqrt\{[^{}]*\}|\\pi|\d|[a-z])"
    s = re.sub(r"(\d)\s*(?=\\frac)", r"\1+", s) if re.match(r"^\s*-?\d+\s*\\frac", s) else s
    for _ in range(4): s = re.sub(r"\\frac\s*" + grp + r"\s*" + grp, r"((\1)/(\2))", s)
    s = re.sub(r"\\sqrt\s*\[(\d+)\]\s*" + grp, r"((\2)**(Rational(1,\1)))", s)
    for _ in range(3): s = re.sub(r"\\sqrt\s*" + grp, r"sqrt(\1)", s)
    s = s.replace("{", "(").replace("}", ")").replace("^", "**").replace("\\cdot", "*").replace("\\times", "*").replace("\\pi", "pi").replace("\\ldots", "...")
    s = re.sub(r"(?<=[\d)])\s*(?=\(|sqrt|pi)", "*", s)
    if "\\" in s or not re.fullmatch(r"[\d\s+\-*/().,a-zA-Z]+", s) or re.search(r"[a-zA-Z]{2,}", re.sub(r"sqrt|pi|Rational", "", s)): 
        m = re.fullmatch(r"\s*(-?\d+(?:\.\d+)?)\s*[a-zA-Z .]+", s); s = m[1] if m else None
    if not s: return None
    try: return sp.nsimplify(sp.sympify(s, rational=True))
    except Exception: return None

def choices(text):
    """[(letter, text)] of the printed choices, read from the end of the statement."""
    t = re.sub(r"\\(?:textbf|mathbf|mathrm|text)\s*\{\s*\(([A-Fa-f])\)\s*\}", r"(\1)", text)
    t = re.sub(r"\{?\\(?:bf|rm)\s*\(([A-F])\)\s*\}?", r"(\1)", t)
    best = []
    for case in ("ABCDEF", "abcdef"):
        pos, start = [], [m.start() for m in re.finditer(r"\(" + case[0] + r"\)", t)]
        if not start: continue
        p = start[-1]; pos = [p]
        for c in case[1:]:
            q = t.find(f"({c})", pos[-1] + 3)
            if q < 0: break
            pos.append(q)
        if len(pos) >= 3 and len(pos) > len(best): best = [(case[i].upper(), t[a + 3:b].strip()) for i, (a, b) in enumerate(zip(pos, pos[1:] + [len(t)]))]
    return best

def statements(slugs):
    js = r"""global.window=global;const fs=require('fs'),path=require('path');const walk=d=>fs.readdirSync(d).flatMap(n=>{const p=path.join(d,n);return fs.statSync(p).isDirectory()?walk(p):[p]});
for(const p of walk('js/data/problems/statements'))if(p.endsWith('.js'))try{require(path.resolve(p))}catch(e){}
const o={};for(const s of JSON.parse(process.argv[1]))o[s]=(MATH_STATEMENTS[s]||{}).s||'';process.stdout.write(JSON.stringify(o))"""
    return json.loads(subprocess.run(["node", "-e", js, json.dumps(slugs)], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

def chapter(key):
    items, live = common._items(key), common.live_keys(); V, bad = {}, []
    st = statements(sorted({i["slug"] for i in items.values() if i["slug"]}))
    def letter(iid, value):
        ch = choices(st.get(items[iid]["slug"], "")); assert ch, f"{iid}: no printed choices"
        if isinstance(value, (tuple, list)): hit = [c for c, t in ch if [int(x) for x in re.findall(r"-?\d+", t.replace("{,}", ""))] == [int(v) for v in value]]
        else:
            v = sp.nsimplify(value) if not isinstance(value, Q) else sp.Rational(value.numerator, value.denominator)
            hit = [c for c, t in ch if (w := tex(t)) is not None and (w - v == 0 or sp.simplify(w - v) == 0)]
        if len(hit) != 1: bad.append(f"{iid} ({items[iid]['slug']}): the value {value} fits the choices {hit} of {ch}"); return None
        return hit[0]
    def resolve(iid, value):
        if iid not in items: bad.append(f"{iid}: not in the chapter"); return value
        if isinstance(value, bool): raise AssertionError(iid + ": a truth value")
        slug = items[iid]["slug"]; k = live.get(slug); k = k[0] if isinstance(k, list) and len(k) == 1 else k
        if slug and isinstance(k, str) and re.fullmatch(r"[A-F]", k) and not (isinstance(value, str) and re.fullmatch(r"[A-F]", value)):
            return letter(iid, value)
        return sp.Rational(value.numerator, value.denominator) if isinstance(value, Q) else value
    def let(iid, value): assert iid not in V, iid; V[iid] = resolve(iid, value)
    def ex(iid, value):
        w, slug = resolve(iid, value), items.get(iid, {}).get("slug"); k = live.get(slug)
        k = k if isinstance(k, list) else [k]
        if w is None: done.examples.add(iid); return
        if not any(x == w or common._same_all([(str(x), common.num(w))])[0] for x in k): bad.append(f"{iid} ({slug}): live key {k} != {w}")
        done.examples.add(iid)
    def done():
        for i, it in items.items():
            if it["kind"] == "example" and it["slug"] and i not in done.examples: bad.append(f"{i}: the example's answer isn't checked")
        for b in bad: print("ERROR:", b)
        if bad: 
            try: common.finish(key, V)
            finally: sys.exit(1)
        common.finish(key, V)
    done.examples = set()
    return let, ex, done
