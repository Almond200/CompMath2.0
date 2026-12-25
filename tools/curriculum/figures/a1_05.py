#!/usr/bin/env python3
"""Figures for algebra-1/A1.5 (Quadratic Equations): a rectangle around its middle, completing the square, a golden rectangle, two roots that meet, roots on an axis, a painting in its frame, an island and a drifting circle; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_05.py [--check]
"""
import sys
from math import isclose, sqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.5", "algebra-1")
def box(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]

# opening: 5+d and 5-d
d = 2; assert (5 + d) * (5 - d) == 25 - d * d == 21
f = Fig("rect", "A square with side 5 and a rectangle with sides 5 plus d and 5 minus d; the rectangle has lost a strip of height d at the top and gained a strip of width d on the right", "The square has the side $5$. The rectangle has the sides $5+d$ and $5-d$.", (-1.9, 7.5, -1.1, 5.9), width=330)
f.poly(box(0, 0, 7, 3), "ff"); polygon(f, box(0, 0, 7, 3), "key"); polygon(f, box(0, 0, 5, 5), "aux")
put(f, (3.5, -.5), "5 + d"); put(f, (-1, 1.5), "5 − d"); put(f, (2.5, 5.4), "5"); put(f, (5.4, 4), "d"); put(f, (6, 3.4), "d"); keep(f)

# A1.5.2: x^2 + 6x + 9
X = 3.4; assert isclose(X * X + 6 * X + 9, (X + 3) ** 2)
f = Fig("square", "A square with side x and two strips of width 3 at its right and top sides; together with a small square of area 9 in the corner they make a square with side x plus 3", "The parts $x^2$, $3x$ and $3x$ need the corner $9$ to become a full square.", (-1, 7, -.9, 7), width=300)
f.poly(box(0, 0, X, X), "ff"); f.poly(box(X, X, X + 3, X + 3), "ff2"); polygon(f, box(0, 0, X + 3, X + 3)); f.seg((X, 0), (X, X + 3)); f.seg((0, X), (X + 3, X))
put(f, (X / 2, X / 2), "x²"); put(f, (X + 1.5, X / 2), "3x"); put(f, (X / 2, X + 1.5), "3x"); put(f, (X + 1.5, X + 1.5), "9")
for q in (0, 1): put(f, (X / 2, -.45) if q else (-.45, X / 2), "x"); put(f, (X + 1.5, -.45) if q else (-.45, X + 1.5), "3")
keep(f)

# 2017 AMC 12B 8
t = (sqrt(5) - 1) / 2; l = 6; s = l * sqrt(t); assert isclose(s / l, l / sqrt(s * s + l * l))
f = Fig("golden", "A rectangle with the short side s, the long side l and the diagonal d", "The ratio $\\frac sl$ is the same as $\\frac ld$.", (-1, 6.8, -.9, 5.4), width=270)
f.poly(box(0, 0, l, s), "ff"); polygon(f, box(0, 0, l, s)); f.seg((0, 0), (l, s), "key"); put(f, (l / 2, -.45), "l"); put(f, (l + .4, s / 2), "s"); put(f, (2.7, s / 2 + .35), "d"); keep(f)

# A1.5.3: roots of x^2 - 4x + c
rows = [(0, 0, 4), (3, 1, 3), (4, 2, 2), (5, None, None)]
for c, r, u in rows: assert (16 - 4 * c < 0) if r is None else (r + u == 4 and r * u == c)
f = Fig("merge", "Four number lines from 0 to 4 for c = 0, 3, 4 and 5; the marked solutions are 0 and 4, then 1 and 3, then only 2, then none", "The real solutions of $x^2-4x+c=0$. They move together, meet at $2$ and disappear.", (-2.6, 5, -5.5, .9), width=330)
f.seg((2, .5), (2, -4.9), "aux")
for i, (c, r, u) in enumerate(rows):
    y = -1.5 * i; f.seg((-.6, y), (4.6, y)); put(f, (-1.7, y), f"c = {c}")
    for n in range(5): f.seg((n, y - .1), (n, y + .1))
    for v in {r, u} - {None}: f.dot((v, y))
for n in range(5): put(f, (n, -5.15), str(n))
keep(f)

# A1.5.6: roots around the middle
f = Fig("axis", "A number line with the roots r and s at equal distances from the middle point minus b over 2a", "The roots have the same distance from their middle $-\\frac b{2a}$.", (-5, 5, -1.7, 1.7), width=360)
f.seg((-4.7, 0), (4.7, 0))
for v, n in ((-3, "r"), (3, "s"), (0, "−b/(2a)")): f.dot((v, 0)); put(f, (v, -.7), n)
for g in (-1, 1): f.arrow((g * .15, .55), (g * 2.95, .55), "key", 7); put(f, (g * 1.5, 1.1), "√D/(2|a|)")
keep(f)

# 1968 AHSME 24
w = 3; W, H = 18 + 2 * w, 24 + 4 * w; assert W * H == 2 * 18 * 24 and 3 * W == 2 * H
f = Fig("frame", "A painting 18 by 24 inside a frame of width x at the sides and 2x at the top and bottom", "The painting with the frame. The wood is $2x$ wide at the top and bottom and $x$ at the sides.", (-3, 31, -5, 39), width=230)
f.poly(box(0, 0, W, H), "ff2"); polygon(f, box(0, 0, W, H)); f.poly(box(w, 2 * w, w + 18, 2 * w + 24), "ff"); polygon(f, box(w, 2 * w, w + 18, 2 * w + 24))
put(f, (W / 2, H / 2 + 9), "18"); put(f, (w + 3, H / 2), "24"); put(f, (W / 2, 3), "2x"); put(f, (W / 2, H - 3), "2x"); put(f, (1.5, H / 2), "x"); put(f, (W - 1.5, H / 2), "x"); keep(f)

# 2026 HMMT November Theme 6
t = sqrt(21) - 2; R = 2 * t; assert isclose((4 - t) ** 2 + 36, (R + 1) ** 2)
P, I = (t, 0), (4, 6); u = ((I[0] - t) / (R + 1), 6 / (R + 1)); T = (t + R * u[0], R * u[1])
f = Fig("island", "A small circle of radius 1 around the point (4, 6) and a large circle of radius 2t around the point (t, 0), touching it", "At the time $t$ every point inside the large circle can be reached. The circles just touch.", (-4, 9.4, -5.8, 7.8), width=330)
f.circle(P, R); f.circle(I, 1, "key"); f.seg(P, T, "key2"); f.seg(T, I, "key"); f.dot((0, 0)); f.dot(P); f.dot(I); f.seg((0, 0), P, "aux")
put(f, (-.6, -.6), "(0, 0)"); put(f, (t + .75, -.6), "(t, 0)"); put(f, (6.3, 6.3), "(4, 6)"); put(f, (t + R / 2 * u[0] + .6, R / 2 * u[1] - .1), "2t"); keep(f)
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
sq_ = lambda x: x * x
keep(plot("p-98u", "The parabola y = x^2 + 9 and the line y = 6x, which touches it at (3, 18)", "The line touches the parabola at $(3,18)$.", (-2, 6, -6, 34), (lambda x: x * x + 9, "key"), (lambda x: 6 * x, "given"), pts={(3, 18): ("(3, 18)", -20)}))
keep(plot("p-05u", "The parabola y = x^2 and the line y = 4x - 4, which touches it at (2, 4)", "The line $y=4x-4$ touches the parabola at $(2,4)$. It passes through $(1,0)$.", (-2.5, 4, -3, 9), (sq_, "key"), (lambda x: 4 * x - 4, "given"), pts={(2, 4): ("(2, 4)", -20), (1, 0): ("(1, 0)", -40)}))
keep(plot("p-22u", "The parabola y = x^2 and the line y = x + 6 meet at (-2, 4) and (3, 9)", "The common points are $(-2,4)$ and $(3,9)$.", (-4, 4.5, -1, 14), (sq_, "key"), (lambda x: x + 6, "key2"), pts={(-2, 4): ("(−2, 4)", 200), (3, 9): ("(3, 9)", -20)}))
b1, b2 = 2 + math.sqrt(80), 2 - math.sqrt(80); u = math.sqrt(20); assert near(b1 * u - 17, u * u + 2 * u + 3) and near(-b2 * u - 17, u * u - 2 * u + 3)
keep(plot("p-13s", "The parabola y = x^2 + 2x + 3 and the two lines through (0, -17) that touch it", "All lines $y=bx-17$ pass through $(0,-17)$. Two of them touch the parabola.", (-8, 6.5, -20, 42), (lambda x: x * x + 2 * x + 3, "key"), (lambda x: b1 * x - 17, "given"), (lambda x: b2 * x - 17, "given"), pts={(0, -17): ("(0, −17)", 0), (u, b1 * u - 17): None, (-u, -b2 * u - 17): None}))
p2 = lambda x: -x * x + 4 * x - 2.5
keep(plot("r-17q", "The parabolas y = x^2 and y = -x^2 + 4x - 5/2 with their two common tangent lines, y = x - 1/4 and y = 3x - 9/4", "The two common tangent lines. The one with the smaller slope meets the $x$-axis at $\\frac14$.", (-1.6, 3.2, -2, 4), (sq_, "key"), (p2, "key2"), (lambda x: x - .25, "given"), (lambda x: 3 * x - 2.25, "given"), pts={(.5, .25): None, (1.5, 1.25): None, (1.5, 2.25): None, (.5, -.75): None, (.25, 0): ("1/4", 100)}))
for t in (.5, 1.5): assert near((2 * t - 4) ** 2, 4 * (2.5 - t * t))
r_, s_ = 40 - math.sqrt(1544), 40 + math.sqrt(1544)
keep(plot("r-14t", "The parabola y = x^2 with the point Q = (20, 14) below it on the right; a line through Q that meets the parabola and one that does not", "A flat line through $Q$ with a small slope meets the parabola only if the slope is at most $r$ (red). With a slope between $r$ and $s$ it misses it (orange).", (-10, 26, -30, 90), (sq_, "given"), (lambda x: 14 + r_ * (x - 20), "key"), (lambda x: 14 + 4 * (x - 20), "key2"), pts={(20, 14): ("Q", -20), (r_ / 2, r_ * r_ / 4): None}))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
g = "given"
Z = {"A": (0.0, 0.0), "B": (5.0, 0.0), "C": (5.0, 5.0), "D": (0.0, 5.0), "a": (8.0, 0.0), "b": (16.0, 0.0), "c": (16.0, 2.0), "d": (8.0, 2.0)}
keep(draw("p-67d", "The square with side 5 and the rectangle 8 by 2, each with a diagonal", "Both have the perimeter $20$. The square has the shorter diagonal.", Z, given="ABCDA abcda", key="AC ac", lens="AB!=5; BC!=5; ab!=8; bc!=2", hide="A B C D a b c d"))
keep(plot("p-51d", "A parabola that touches the x-axis at its vertex", "Drawn for $y=(x-2)^2$: the only zero is at the vertex.", (-1, 5, -1, 8), (lambda x: (x - 2) ** 2, "key"), pts={(2, 0): None}))
keep(plot("p-10m", "The parabola y = x squared for a = 0 above the line y = 2x - 4", "Drawn for $a=0$: the parabola $y=x^2$ stays above the line.", (-3, 4, -6, 10), (lambda x: x * x, "key"), (lambda x: 2 * x - 4, "key2")))
keep(plot("p-23u", "The height of the arrow over the time, from 96 feet to the ground at t = 6", "The height over the time. The arrow starts at $96$ feet.", (0, 6.6, 0, 210), (lambda t: -16 * t * t + 80 * t + 96, 0, 6, "key"), pts={(0, 96): ("96", 180), (6, 0): ("6", -90)}, names=("t", "h")))
keep(plot("p-25u", "The height of the bomb over the time with the highest point at t = 15", "The height over the time. The highest point is at $t=15$.", (0, 32, 0, 3900), (lambda t: -16 * t * t + 480 * t, 0, 30, "key"), segs=(((15, 0), (15, 3600), "aux"),), pts={(15, 3600): ("(15, 3600)", 60)}, xt={15: "15", 30: "30"}, names=("t", "h")))
Z = {"A": (0.0, 0.0), "B": (6.0, 0.0), "C": (6.0, 2.0), "D": (0.0, 2.0), "P": (8.0, 0.0), "Q": (8.0, 4.0), "R": (0.0, 4.0), "u": (6.0, 4.0), "v": (8.0, 2.0)}; assert 6 * 2 == 12 and 8 * 4 == 32
keep(draw("p-23b", "The rectangle 6 by 2 inside the rectangle 8 by 4", "The old area $ab$, two strips $2a$ and $2b$ and a square with the area $4$.", Z, given="ABCDA", key="BPQRD", aux="Cu Cv", fill="ABCD", lens="AB!=a; DA!=b; BP!=2; RD!=2", hide=" ".join(Z)))
# ---- end of the figure pass ----
done()
