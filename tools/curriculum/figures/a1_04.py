#!/usr/bin/env python3
"""Figures for algebra-1/A1.4 (Exponents, Roots and Exact Arithmetic): halving powers, distance from zero, root 8, gaps of roots, the sign of a root, a growing tree; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_04.py [--check]
"""
import sys
from math import isclose, sqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.4", "algebra-1")
def box(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
def path(f, P, k="key"):
    for p, q in zip(P, P[1:]): f.seg(p, q, k)

# A1.4.1: 2^3 ... 2^-2
f = Fig("ladder", "Six bars of heights 8, 4, 2, 1, one half and one quarter, labelled 2 to the 3, 2, 1, 0, minus 1 and minus 2; each is half as high as the one before", "One step to the right halves the value and lowers the exponent by $1$.", (-.6, 15.2, -1.5, 9.4), width=400)
for i, (e, t) in enumerate(((3, "8"), (2, "4"), (1, "2"), (0, "1"), (-1, "1/2"), (-2, "1/4"))):
    h = 2.0 ** e; assert i == 0 or h * 2 == 2.0 ** (e + 1)
    p = box(2.5 * i, 0, 2.5 * i + 1.7, h); f.poly(p, "ff" if e > 0 else "ff2"); polygon(f, p); put(f, (2.5 * i + .85, h + .6), t); put(f, (2.5 * i + .85, -.8), "2" + {3: "³", 2: "²", 1: "¹", 0: "⁰", -1: "⁻¹", -2: "⁻²"}[e])
f.seg((-.4, 0), (15, 0)); keep(f)

# A1.4.2: |x|
assert abs(-3) == abs(3) == 3 == sqrt((-3) ** 2)
f = Fig("abs", "A number line from minus 4 to 4; the points minus 3 and 3 both have the distance 3 from 0", "Both $-3$ and $3$ have the distance $3$ from $0$.", (-4.8, 4.8, -1, 1.5), width=400)
f.arrow((-4.6, 0), (4.6, 0), "given", 7)
for x in range(-4, 5): f.seg((x, -.12), (x, .12)); put(f, (x, -.55), str(x).replace("-", "−"))
for s in (-1, 1): f.seg((0, .5 ), (3 * s, .5), "key" if s > 0 else "key2"); f.seg((3 * s, .1), (3 * s, .5), "aux"); put(f, (1.5 * s, .95), "3"); f.dot((3 * s, 0))
f.seg((0, .12), (0, .5), "aux"); keep(f)

# root 8 = 2 root 2
r = sqrt(2); assert isclose((2 * r) ** 2, 8) and isclose(r * r, 2)
f = Fig("eight", "A square of area 8 cut into four squares of area 2 each; its side is the root of 8 and consists of two sides of length root 2", "Four squares with the area $2$ make a square with the area $8$, so $\\sqrt8=2\\sqrt2$.", (-1.6, 3.6, -.8, 3.3), width=280)
f.poly(box(0, 0, r, r), "ff"); polygon(f, box(0, 0, 2 * r, 2 * r)); f.seg((r, 0), (r, 2 * r)); f.seg((0, r), (2 * r, r))
for i in (0, 1):
    for j in (0, 1): put(f, (r / 2 + i * r, r / 2 + j * r), "area 2")
    put(f, (r / 2 + i * r, -.35), "√2")
put(f, (-.65, r), "√8"); f.arrow((-.65, r + .3), (-.65, 2 * r), "aux", 6); f.arrow((-.65, r - .3), (-.65, 0), "aux", 6); keep(f)

# A1.4.3: steps from root 1 to root 9
X = lambda n: 6 * (sqrt(n) - 1); assert isclose(sum(1 / (sqrt(k + 1) + sqrt(k)) for k in range(1, 9)), 2) and all(X(n + 1) - X(n) < X(n) - X(n - 1) for n in range(2, 9))
f = Fig("tele", "The square roots of 1 to 9 on a number line from 1 to 3; the steps between neighbors get shorter and together have the length 2", "Eight steps from $\\sqrt1=1$ to $\\sqrt9=3$. They get shorter, and their sum is $2$.", (-.7, 12.7, -1.4, 1.7), width=440)
f.seg((-.5, 0), (12.5, 0))
for n in range(1, 10):
    f.dot((X(n), 0)); put(f, (X(n), -.75), f"√{n}")
    if n < 9: path(f, [(X(n) + (X(n + 1) - X(n)) * t / 12, 1.9 * (X(n + 1) - X(n)) / X(2) * (t / 12) * (1 - t / 12) * 2) for t in range(13)], "key" if n % 2 else "key2")
keep(f)

# A1.4.5: y = root(2x+1) meets y = 3, not y = -3
assert sqrt(2 * 4 + 1) == 3 and (2 * -14 + 1) == -27
f = Fig("sign", "The curve of the square root of 2x+1 starts at minus one half on the x-axis and rises; it meets the horizontal line at height 3 at x = 4 and never meets the line at height minus 3", "The values $\\sqrt{2x+1}$ for $x\\ge-\\frac12$. They reach $3$ at $x=4$ and never reach $-3$.", (-2.2, 8.7, -4.2, 5.2), width=360)
f.arrow((-1.9, 0), (7.6, 0), "given", 7); f.arrow((0, -3.9), (0, 4.6), "given", 7); put(f, (7.9, 0), "x")
path(f, [(-.5 + (t / 24) ** 2 * 7.6, sqrt(2 * (t / 24) ** 2 * 7.6)) for t in range(25)])
for y, t in ((3, "3"), (-3, "−3")): f.seg((-1.6, y), (7.2, y), "aux"); put(f, (7.9, y), t)
f.dot((4, 3)); f.seg((4, 0), (4, 3), "aux"); put(f, (4, -.5), "4"); keep(f)

# 2011 Lehigh 16: diameters 2, 4, root 20
D = [2, sqrt(8), sqrt(12), 4, sqrt(20)]; assert all(isclose(b * b - a * a, 4) for a, b in zip(D, D[1:]))
f = Fig("tree", "Five circles with a common center and the diameters 2, root 8, root 12, 4 and root 20; the rings between them have equal areas and get thinner", "The cross-section in 1930, 1950, 1970, 1990 and 2010. All rings have the same area.", (-2.7, 5.8, -2.6, 2.6), width=340)
for d, t in zip(D, ("1930", "1950", "1970", "1990", "2010")): f.circle((0, 0), d / 2, "key" if t in ("1930", "1990", "2010") else "aux")
for i, (d, t) in enumerate(((2, "1930: 2 ft"), (4, "1990: 4 ft"), (sqrt(20), "2010: 2√5 ft"))):
    y = (-.6, .5, 1.5)[i]; x = sqrt(d * d / 4 - y * y); f.seg((x, y), (3, y), "aux"); f.dot((x, y)); put(f, (4.45, y), t)
f.dot((0, 0)); keep(f)
done()
