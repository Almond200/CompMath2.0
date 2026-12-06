#!/usr/bin/env python3
"""Figures for algebra-2/A2.7 (Special Functions): drawn with figlib from exact formulas.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.07-figures.js.

usage: python3 tools/curriculum/figures/a2_07.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.7"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.07-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]
R_OPEN = 3.6
def odot(f, p):
    """An open (hollow) endpoint: a ring in the text colour; labels avoid it like a dot."""
    x, y = f.X(p)
    f.parts.append(f'<circle cx="{f.f(x)}" cy="{f.f(y)}" r="{R_OPEN}" fill="none" stroke="currentColor" stroke-width="1.5"/>')
    f.dots.append((x, y, R_OPEN))
def step(f, a, b, y, role="key"):
    """The piece y on [a, b): a closed dot at a, an open ring at b, the segment stopping at the ring."""
    gap = R_OPEN / f.s
    f.seg((a, y), (b - gap, y), role); f.dot((a, y)); odot(f, (b, y))

# 1. A piecewise function made of two parabolas: f(x) = x^2 - 4x (x >= 0), -x^2 - 4x (x < 0).
def fp(x): return x * x - 4 * x if x >= 0 else -x * x - 4 * x
def count(k):
    sols = set()
    for r in ((4 + math.sqrt(16 + 4 * k)) / 2, (4 - math.sqrt(16 + 4 * k)) / 2) if 16 + 4 * k >= 0 else ():
        if r >= 0: sols.add(round(r, 9))
    for r in ((-4 + math.sqrt(16 - 4 * k)) / 2, (-4 - math.sqrt(16 - 4 * k)) / 2) if 16 - 4 * k >= 0 else ():
        if r < 0: sols.add(round(r, 9))
    return len(sols)
assert count(4) == count(-4) == 2 and count(2) == count(0) == count(-3) == 3 and count(5) == count(-5) == 1
assert all(close(fp(-x), -fp(x)) for x in samples(0, 5, 50))
VS = 0.5
P = lambda x, y: (x, VS * y)
f = Fig("pieces", "The graph of a function made of two parabola pieces joined at the origin: for x less than 0 an arc rising from the lower left to a peak at (-2, 4) and falling to the origin; for x at least 0 an arc falling from the origin to a low point at (2, -4) and rising to the upper right. Dashed horizontal lines at heights 4, 2 and -4: the top and bottom lines touch the graph once at a turning point and cross it once more, the middle one crosses it three times",
        "The graph of $f$: $-x^2-4x$ for $x<0$ and $x^2-4x$ for $x\\ge0$. A horizontal line $y=k$ meets it three times for $-4<k<4$ (the line $y=2$), twice for $k=\\pm4$, and once otherwise.",
        (-6.4, 6.4, -4.6, 4.6), width=420)
f.arrow((-6.0, 0), (6.1, 0)); f.arrow((0, -4.2), (0, 4.4))
for k in (4, 2, -4):
    f.seg(P(-5.9, k), P(5.9, k), "aux")
f.curve([P(x, fp(x)) for x in samples(-5.25, 0, 200)], "key")
f.curve([P(x, fp(x)) for x in samples(0, 5.25, 200)], "key")
f.dot(P(-2, 4)); f.dot(P(2, -4))
xs2 = [2 + math.sqrt(6), -2 + math.sqrt(2), -2 - math.sqrt(2)]
assert all(close(fp(x), 2) for x in xs2)
for x in xs2: f.dot(P(x, 2))
f.tag(P(-2, 4), "(−2, 4)", at=90); f.tag(P(2, -4), "(2, −4)", at=270)
text_at(f, (5.9, 0.45 * VS * 2 + 0.95), "y = 2")
keep(f)

# 2. y = ||x - 1| - 4| and the line y = 4: three common points.
def gn(x): return abs(abs(x - 1) - 4)
sol4 = [x for x in (-7, 1, 9)]
assert all(close(gn(x), 4) for x in sol4)
f = Fig("nested", "The graph of y equals the absolute value of (the absolute value of x minus 1) minus 4: a W shape touching the x-axis at -3 and 5 with a middle peak at (1, 4), rising steeply on both outer sides. A dashed horizontal line at height 4 touches the peak and crosses the two outer arms at x = -7 and x = 9",
        "The graph of $y=\\big||x-1|-4\\big|$. Reflecting the part of $y=|x-1|-4$ below the axis gives the middle peak $(1,4)$. The line $y=4$ meets the graph at $-7$, $1$ and $9$; a lower line meets it four times, a higher one twice.",
        (-9.6, 11.6, -1.6, 7.2), width=420)
VS2 = 0.6
Q = lambda x, y: (x, VS2 * y)
f.arrow((-9.2, 0), (11.2, 0)); f.arrow((0, -0.9), (0, 6.4))
f.seg(Q(-9.0, 4), Q(11.0, 4), "aux")
f.curve([Q(x, gn(x)) for x in samples(-8.4, 10.4, 400)], "key")
for x in sol4: f.dot(Q(x, 4))
f.dot(Q(-3, 0)); f.dot(Q(5, 0))
f.tag(Q(-7, 4), "−7", at=135); f.tag(Q(1, 4), "(1, 4)", at=90); f.tag(Q(9, 4), "9", at=45)
f.tag(Q(-3, 0), "−3", at=270); f.tag(Q(5, 0), "5", at=270)
keep(f)

# 3. The staircase y = floor(x) on [-2, 3).
assert all(math.floor(x) == k for k in range(-2, 3) for x in samples(k, k + 0.999, 20))
f = Fig("stairs", "The graph of the floor function from x = -2 to x = 3: five horizontal steps of length 1 at heights -2, -1, 0, 1 and 2. Each step has a filled dot at its left end and an open ring at its right end, where the graph jumps up by 1",
        "The staircase $y=\\lfloor x\\rfloor$. On $[k,k+1)$ the value is $k$: the filled dot at the left end of each step belongs to the graph, the open ring at the right end does not. The graph jumps by $1$ at every integer.",
        (-2.8, 3.8, -2.8, 3.0), width=340)
f.arrow((-2.6, 0), (3.6, 0)); f.arrow((0, -2.6), (0, 2.8))
for k in range(-2, 3): step(f, k, k + 1, k)
text_at(f, (3.45, -0.4), "x", italic=True)
f.tag((2, 2), "(2, 2)", at=90); f.tag((-2, -2), "(−2, −2)", at=90)
keep(f)

# 4. The sawtooth y = {x} and the parabola y = x^2/16: seven crossings, all with |x| < 4.
def frac(x): return x - math.floor(x)
roots = []
for n in range(-6, 6):
    # (n + t)^2 = 16 t, t in [0, 1)
    a, b, c = 1, 2 * n - 16, n * n
    D = b * b - 4 * a * c
    if D < 0: continue
    for t in ((-b - math.sqrt(D)) / 2, (-b + math.sqrt(D)) / 2):
        if -1e-12 <= t < 1 - 1e-12: roots.append(n + t)
roots = sorted(set(round(r, 12) for r in roots))
assert len(roots) == 7 and all(abs(r) < 4 for r in roots) and all(close(r * r / 16, frac(r), 1e-9) for r in roots)
VS3 = 2.4
S = lambda x, y: (x, VS3 * y)
f = Fig("sawtooth", "The sawtooth graph of the fractional part of x from x = -5 to x = 5: rising segments of slope 1 from height 0 to just below height 1 on each unit interval, each with a filled dot at its left end and an open ring at its right end. A parabola y = x squared over 16 passes through the origin and rises on both sides, reaching height 1 at x = -4 and x = 4. Seven crossing points are marked, all between -4 and 4",
        "The sawtooth $y=\\{x\\}$ and the parabola $y=\\frac{x^2}{16}$. Each tooth on $[n,n+1)$ rises from $0$ to just below $1$; while the parabola is below $1$, that is, for $|x|<4$, a tooth meets it at most once. The seven crossings solve $x^2=16\\{x\\}$; at $x=\\pm4$ the parabola reaches height $1$, which the teeth never reach.",
        (-5.6, 5.6, -0.7, 3.6), width=440)
f.arrow((-5.4, 0), (5.5, 0)); f.arrow((0, -0.5), (0, 3.4))
gap = R_OPEN / f.s
for n in range(-5, 5):
    f.seg(S(n, 0), (n + 1 - gap / math.sqrt(1 + VS3 * VS3), VS3 * (1 - gap / math.sqrt(1 + VS3 * VS3))), "given")
    f.dot(S(n, 0)) if n != 0 else None
    odot(f, S(n + 1, 1))
f.seg(S(-5.3, 1), S(5.3, 1), "aux")
f.curve([S(x, x * x / 16) for x in samples(-5.2, 5.2, 300)], "key")
for r in roots:
    if abs(r) > 1e-9: f.dot(S(r, r * r / 16))
f.dot(S(0, 0))
f.tag(S(4, 1), "x = 4", at=315); f.tag(S(-4, 1), "x = −4", at=225)
keep(f)

# 5. Upper and lower envelopes of three lines.
L1 = lambda x: 3 * x - 2; L2 = lambda x: 6 - x; L3 = lambda x: x / 2 + 1
up = lambda x: max(L1(x), L2(x), L3(x)); lo = lambda x: min(L1(x), L2(x), L3(x))
xs = samples(-1, 5, 6000)
assert abs(min(up(x) for x in xs) - 4) < 1e-6 and abs(up(2) - 4) < 1e-12
assert abs(max(lo(x) for x in xs) - 8 / 3) < 1e-3 and abs(lo(10 / 3) - 8 / 3) < 1e-12
VS4 = 0.5
E = lambda x, y: (x, VS4 * y)
f = Fig("envelope", "Three lines: y = 3x - 2 rising steeply, y = 6 - x falling, and y = x/2 + 1 rising gently. The upper envelope, the highest of the three at each x, is drawn thick in one colour: it follows 6 - x down to its lowest point P = (2, 4) and then 3x - 2 up. The lower envelope, the lowest of the three, is drawn thick in a second colour: it follows 3x - 2, then x/2 + 1 up to its highest point Q = (10/3, 8/3), then 6 - x down",
        "The three lines $y=3x-2$, $y=6-x$ and $y=\\frac x2+1$. Their maximum (upper envelope) falls along $6-x$ and rises along $3x-2$, so it is least where those two cross, at $P=(2,4)$. Their minimum (lower envelope) is greatest where $\\frac x2+1$ meets $6-x$, at $Q=\\left(\\frac{10}3,\\frac83\\right)$.",
        (-1.0, 5.6, -3.6, 8.4), width=400)
f.arrow((-0.8, 0), (5.4, 0)); f.arrow((0, -1.7), (0, 4.0))

f.seg(E(-0.1, L1(-0.1)), E(10 / 3, L1(10 / 3)), "given")
f.seg(E(-0.6, L2(-0.6)), E(5.2, L2(5.2)), "given")
f.seg(E(-0.6, L3(-0.6)), E(5.2, L3(5.2)), "given")
f.curve([E(x, up(x)) for x in samples(-0.6, 2, 40)] + [E(x, up(x)) for x in samples(2, 3.1, 20)], "key")
f.curve([E(x, lo(x)) for x in samples(0.1, 6 / 5, 20)] + [E(x, lo(x)) for x in samples(6 / 5, 10 / 3, 20)] + [E(x, lo(x)) for x in samples(10 / 3, 5.2, 20)], "key2")
f.dot(E(2, 4)); f.dot(E(10 / 3, 8 / 3)); f.dot(E(6 / 5, 8 / 5))
f.tag(E(2, 4), "P", at=270); f.tag(E(10 / 3, 8 / 3), "Q", at=270)
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_07.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print("written:", ", ".join(FIGS))
