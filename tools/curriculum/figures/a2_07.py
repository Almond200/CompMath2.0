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
    """An open (hollow) endpoint: a ring in the text color; labels avoid it like a dot."""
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
f = Fig("envelope", "Three lines: y = 3x - 2 rising steeply, y = 6 - x falling, and y = x/2 + 1 rising gently. The upper envelope, the highest of the three at each x, is drawn thick in one color: it follows 6 - x down to its lowest point P = (2, 4) and then 3x - 2 up. The lower envelope, the lowest of the three, is drawn thick in a second color: it follows 3x - 2, then x/2 + 1 up to its highest point Q = (10/3, 8/3), then 6 - x down",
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

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems ----
def tx(f, p, text, size=LENGTH_SIZE, italic=False):
    """Fixed text centered at the figure point p."""
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def smp(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]
def neg(v): return (f"{v:g}").replace("-", "−")
def gaxes(f, x0, x1, y0, y1, xt=(), yt=(), S=lambda x, y: (x, y), xabove=(), yright=()):
    """Coordinate axes as arrows, with small ticks and upright tick labels: below the x-axis and left of the
    y-axis, or above (the values in xabove) and right (values in yright)."""
    f.arrow(S(x0, 0), S(x1, 0)); f.arrow(S(0, y0), S(0, y1))
    for v in xt:
        p = S(v, 0); px, py = f.X(p); q = 4 / f.s
        f.seg((p[0], p[1] - q), (p[0], p[1] + q))
        f.free(px, py - 8 if v in xabove else py + 20, neg(v), 16)
    for v in yt:
        p = S(0, v); px, py = f.X(p); q = 4 / f.s
        f.seg((p[0] - q, p[1]), (p[0] + q, p[1]))
        f.free(px + (14 if v in yright else -14), py + 5.5, neg(v), 16)

# two-vees (1999 AHSME 22): y = -|x - 4| + 7 and y = |x - 6| + 1 meet at (2, 5) and (8, 3); the four arms form a rectangle.
u1 = lambda x: -abs(x - 4) + 7; v1 = lambda x: abs(x - 6) + 1
assert all(close(u1(x), v1(x)) for x in (2, 8)) and close(u1(2), 5) and close(u1(8), 3)
C4 = [(2, 5), (4, 7), (8, 3), (6, 1)]                    # (2,5) -> (a,b) -> (8,3) -> (c,d)
for i in range(4):
    p, q, r = C4[i - 1], C4[i], C4[(i + 1) % 4]
    assert close(dot(sub(p, q), sub(r, q)), 0)          # a right angle at each corner
assert close((2 + 8) / 2, (4 + 6) / 2) and close((5 + 3) / 2, (7 + 1) / 2)
f = Fig("two-vees", "An upside-down V with vertex (a, b) = (4, 7) and a V with vertex (c, d) = (6, 1). They cross at (2, 5) and (8, 3). The four arms between the crossing points form a rectangle; its diagonals, dashed, join (2, 5) to (8, 3) and (a, b) to (c, d) and cross at their common midpoint",
        "The graphs of $y=-|x-a|+b$ and $y=|x-c|+d$. Between the two crossing points their arms, of slopes $\\pm1$, form a rectangle with corners $(2,5)$, $(a,b)$, $(8,3)$, $(c,d)$. Its diagonals (dashed) share a midpoint.",
        (-0.8, 10.6, -0.9, 8.6), width=400)
gaxes(f, -0.4, 10.4, -0.4, 8.4, xt=(2, 4, 6, 8))
f.curve([(x, u1(x)) for x in (0.5, 4, 9.6)], "key")
f.curve([(x, v1(x)) for x in (0.5, 6, 10.2)], "key2")
f.seg((2, 5), (8, 3), "aux"); f.seg((4, 7), (6, 1), "aux")
for p in C4: f.dot(p)
tx(f, (2, 3.45), "(2, 5)"); tx(f, (8, 4.55), "(8, 3)")
f.tag((4, 7), "(a, b)", at=90); f.tag((6, 1), "(c, d)", at=270)
keep(f)

# corner-line (2018 HMMT February Algebra and Number Theory 1): the line y = x + 18 through the corner (20, 38).
S7 = lambda x: abs(x - 20) + abs(x + 18)
assert close(S7(20), 38) and close(S7(20), 20 + 18)
assert [x for x in range(-60, 61) if S7(x) == x + 18] == [20]
assert all(S7(x) > x + 18 for x in smp(-60, 60, 1200) if abs(x - 20) > 1e-9)
T = lambda x, y: (x / 10, y / 10)
f = Fig("corner-line", "The graph of y = |x - 20| + |x + 18|: a line of slope -2 coming down to the corner (-18, 38), a horizontal segment at height 38 to the corner (20, 38), and a line of slope 2 rising after it. The line y = x + 18, drawn in the second color, passes through the corner (20, 38) and lies below the graph everywhere else",
        "The graph of $y=|x-20|+|x+18|$ (heavier) has slopes $-2$, $0$ and $2$. A line of slope $1$ meets it once only when it passes through the corner $(20,38)$; there it is $y=x+18$.",
        (-4.6, 4.8, -2.6, 9.0), width=420)
gaxes(f, -44, 46, -24, 88, xt=(-18, 20), S=T)
f.curve([T(x, S7(x)) for x in (-41, -18, 20, 42)], "key")
f.curve([T(x, x + 18) for x in (-40, 44)], "key2")
f.dot(T(20, 38)); f.dot(T(-18, 38))
f.tag(T(20, 38), "(20, 38)", at=150); f.tag(T(-18, 38), "(−18, 38)", at=60)
tx(f, T(-22, -19), "y = x + 18")
keep(f)

# eight-rays (2018 AMC 10A 12): ||x| - |y|| = 1 and the line x + 3y = 3.
def on_set(p): return close(abs(abs(p[0]) - abs(p[1])), 1)
sols = [(1.5, 0.5), (0, 1), (-3, 2)]
assert all(on_set(p) and close(p[0] + 3 * p[1], 3) for p in sols)
from fractions import Fraction as Fq
gl = lambda y: abs(3 - 3 * y) - abs(y)                   # |x| - |y| along the line x = 3 - 3y
cuts = [Fq(-10), Fq(0), Fq(3, 4), Fq(1), Fq(3, 2), Fq(10)]   # gl is linear between these
found = set()
for lo, hi in zip(cuts, cuts[1:]):
    s = (gl(hi) - gl(lo)) / (hi - lo)
    for target in (1, -1):
        if s != 0:
            y = lo + (target - gl(lo)) / s
            if lo <= y <= hi: found.add(y)
assert sorted(found) == [Fq(1, 2), Fq(1), Fq(2)]
f = Fig("eight-rays", "The set where the absolute value of |x| minus |y| is 1: two V shapes opening left and right with tips at (1, 0) and (-1, 0), and two opening up and down with tips at (0, 1) and (0, -1), eight rays in all, drawn heavier. The line x + 3y = 3, in the second color, falls gently from upper left to lower right and meets the set at (-3, 2), (0, 1) and (3/2, 1/2)",
        "The graph of $\\big||x|-|y|\\big|=1$ (heavier): the lines $|x|-|y|=\\pm1$, cut into eight rays. The line $x+3y=3$ meets it at the three marked points: $(-3,2)$, the tip $(0,1)$ and $\\left(\\frac32,\\frac12\\right)$.",
        (-5.4, 5.6, -4.4, 4.4), width=420)
gaxes(f, -5.2, 5.4, -4.2, 4.2, xt=(-3, 3), yt=(2, -2))
R7 = 4.6
for sx in (1, -1):
    for sy in (1, -1):
        f.seg((sx * 1, 0), (sx * min(R7, 5.1), sy * (min(R7, 5.1) - 1)), "key")   # |x| - |y| = 1
        f.seg((0, sy * 1), (sx * (3.6 - 1), sy * 3.6), "key")                       # |y| - |x| = 1
f.curve([(x, (3 - x) / 3) for x in (-5.0, 5.2)], "key2")
for p in sols: f.dot(p)
tx(f, (-3.6, 1.25), "(−3, 2)"); tx(f, (3.75, 0.8), "(3/2, 1/2)")
keep(f)

# four-squares (2023 AMC 10B 13): ||x| - 1| + ||y| - 1| <= 1 is four squares about (±1, ±1).
inside = lambda x, y: abs(abs(x) - 1) + abs(abs(y) - 1) <= 1
N = 400; h = 6 / N
area = sum(1 for i in range(N) for j in range(N) if inside(-3 + (i + 0.5) * h, -3 + (j + 0.5) * h)) * h * h
assert abs(area - 8) < 0.05
f = Fig("four-squares", "Four shaded squares, each standing on a corner, centered at (1, 1), (-1, 1), (-1, -1) and (1, -1); each has its corners one unit from its center, along the grid lines. The square in the first quadrant has corners (0, 1), (1, 0), (2, 1) and (1, 2)",
        "The region $\\big||x|-1\\big|+\\big||y|-1\\big|\\le1$: in the first quadrant the square $|x-1|+|y-1|\\le1$ (heavier), and its mirror images in the two axes.",
        (-2.8, 2.9, -2.8, 2.8), width=360)
for sx in (1, -1):
    for sy in (1, -1):
        sq = [(sx * 0, sy * 1), (sx * 1, sy * 0), (sx * 2, sy * 1), (sx * 1, sy * 2)]
        f.poly(sq, "ff")
        for i in range(4): f.seg(sq[i - 1], sq[i], "key" if sx == sy == 1 else "given")
gaxes(f, -2.6, 2.7, -2.6, 2.6, xt=(-2, -1, 1, 2), yt=(-2, 2))
f.dot((1, 1))
keep(f)

# parabola-squares (2021 Fall AMC 10A 14): y = 3 - x^2/3 against |x| + |y| = 3 and |x| + |y| = 5.
pa = lambda x: 3 - x * x / 3
x5 = (-3 + math.sqrt(105)) / 2
pts = [(0, 3), (3, 0), (-3, 0), (x5, x5 - 5), (-x5, x5 - 5)]
for x, y in pts: assert close(pa(x), y)
assert all(close(abs(x) + abs(y), 3) for x, y in pts[:3]) and all(close(abs(x) + abs(y), 5) for x, y in pts[3:])
f = Fig("parabola-squares", "Two squares standing on corners, centered at the origin: the smaller with corners on the axes at distance 3, the larger at distance 5. The downward parabola y = 3 - x squared over 3, drawn heavier, passes through the three corners (0, 3), (3, 0) and (-3, 0) of the smaller square and crosses the two lower sides of the larger square once each",
        "The squares $|x|+|y|=3$ and $|x|+|y|=5$ and the parabola $y=3-\\frac{x^2}3$ (heavier). The marked points are the common points: three on the smaller square, two on the larger.",
        (-6.0, 6.0, -6.6, 5.8), width=380)
gaxes(f, -5.8, 5.8, -6.0, 5.6, xt=(-5, 5), yt=(5, -5), xabove=(), yright=(5, -5))
for r in (3, 5):
    sq = [(r, 0), (0, r), (-r, 0), (0, -r)]
    for i in range(4): f.seg(sq[i - 1], sq[i])
f.curve([(x, pa(x)) for x in smp(-5.4, 5.4)], "key")
for p in pts: f.dot(p)
keep(f)

# hump (2021 AIME I 8): g(x) = |20|x| - x^2| and two levels c - 21, c + 21, here for c = 50.
g8 = lambda x: abs(20 * abs(x) - x * x)
def meets(v):
    return sum(1 for i in range(1, 20001) if (lambda a, b: a == 0 or a * b < 0)(g8(-26 + 52 * (i - 1) / 20000) - v, g8(-26 + 52 * i / 20000) - v))
assert meets(29) == 6 and meets(71) == 6 and meets(130) == 2 and close(g8(10), 100)
H = lambda x, y: (x / 2.6, y / 14)
f = Fig("hump", "The graph of y = |20|x| - x squared|, symmetric in the y-axis: from the origin it rises in a hump to height 100 at x = 10, falls to 0 at x = 20, then rises steeply; the mirror image is on the left. Two dashed horizontal lines, at heights 29 and 71, each meet the graph at six points, which are marked",
        "The graph of $y=\\big|20|x|-x^2\\big|$, with humps of height $100$ at $x=\\pm10$. A horizontal line strictly between $0$ and $100$ meets it $6$ times; here $y=c-21$ and $y=c+21$ for $c=50$, $12$ points in all.",
        (-10.6, 10.6, -1.2, 10.4), width=440)
gaxes(f, -27, 27, -8, 143, xt=(-20, -10, 10, 20), S=H)
f.curve([H(x, g8(x)) for x in smp(-25.6, 25.6, 800)], "key")
f.seg(H(-26, 100), H(26, 100), "aux"); tx(f, H(-4.2, 108), "100")
for v in (29, 71):
    f.seg(H(-26.5, v), H(26.5, v), "aux")
    for x0 in (10 - math.sqrt(100 - v), 10 + math.sqrt(100 - v), 10 + math.sqrt(100 + v)):
        assert close(g8(x0), v)
        f.dot(H(x0, v)); f.dot(H(-x0, v))
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
def tilings(w, h, tiles):
    out = []
    def go(done, used):
        fr = [(x, y) for x in range(w) for y in range(h) if (x, y) not in used]
        if not fr: out.append(tuple(done)); return
        x, y = fr[0]
        for a, b in tiles:
            c = {(x + i, y + j) for i in range(a) for j in range(b)}
            if x + a <= w and y + b <= h and not c & used: go(done + [(x, y, a, b)], used | c)
    go([], set()); return out
import math as _m
ff = lambda x: abs(_m.floor(x)) - abs(_m.floor(1 - x)); assert ff(.4) == ff(2.7) == ff(-1.3) == 0 and [ff(n) for n in range(-2, 4)] == [-1, -1, -1, 1, 1, 1]
rn = lambda n: (arcp((n, 0), .08, 0, 360), "given")
keep(plot("p-fall21sym", "The graph lies on the x-axis between the integers; at the integers 1, 2, 3 it jumps to 1 and at 0, -1, -2 to -1; the point (1/2, 0) is marked", "The graph is $0$ between the integers. At $1,2,3$ the value is $1$, and at $0,-1,-2$ it is $-1$. The labels are the inputs, and the center $C$ is $\\left(\\frac12,0\\right)$.", (-2.5, 3.5, -1.3, 1.3), *[([(n + .08, 0), (n + .92, 0)], "key") for n in range(-2, 3)], *[rn(n) for n in range(-2, 4)], pts={**{(n, 1): (str(n), 90) for n in (1, 2, 3)}, **{(-n, -1): (("−" if n else "") + str(n), -90) for n in (0, 1, 2)}, (.5, 0): ("C", 90)}, axes=False, sy=1))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
h3 = 3 * math.sqrt(3); PA = {"O": (0.0, 0.0), "P": (h3, 3.0), "Q": (h3, -3.0), "R": (3.0, h3), "S": (-3.0, h3)}
assert near(dist(PA["P"], PA["Q"]), 6) and near(dist(PA["P"], (0, 0)), 6) and near(dist(PA["R"], PA["S"]), 6)
keep(draw("p-arml18", "The disk of radius 6 cut by a vertical line on the right and a horizontal line at the top", "Two chords of length $6$ replace two arcs of $60^\\circ$.", PA, aux="POQ ROS", key="PQ RS", curves=((param(lambda t: mul(deg(t), 6), 60, 30), "aux"), (param(lambda t: mul(deg(t), 6), -30, 30), "aux"), (param(lambda t: mul(deg(t), 6), 60, 120), "aux"), (param(lambda t: mul(deg(t), 6), 30, 60), "key"), (param(lambda t: mul(deg(t), 6), 120, 330), "key")), names={"P": "", "Q": "", "R": "", "S": ""}, at={"O": -135}, lens="PQ!=6; RS+=6"))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/a2_07.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print("written:", ", ".join(FIGS))
