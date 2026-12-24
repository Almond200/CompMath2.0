#!/usr/bin/env python3
"""Figures for number-theory-1/N1.6 (Integer Parts, Rationality and Exact Number Sense): the flashes around midnight, the blocks of the square root, two squares in a square, a product in base 7, two intervals for a price; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_06.py [--check]
"""
import math, sys
from fractions import Fraction as Q
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.6", "number-theory-1")
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
def box(f, x, y, w, h, s="given", fill=None):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)

assert divmod(-10, 7) == (-2, 4) and divmod(10, 7) == (1, 3)
u = .33
f = Fig("flash", "A number line of minutes from minus 17 to 17 with flashes at minus 14, minus 7, 0, 7 and 14; an arrow of length 4 leads from minus 14 to minus 10 and one of length 3 from 7 to 10", "The flashes and the minutes $-10$ and $10$. Each arrow starts at the last flash before.", (-6.1, 6.1, -1.2, 1.7), width=460)
f.seg((-17 * u, 0), (17 * u, 0), "given")
for n in range(-16, 17): f.seg((n * u, -.08), (n * u, .08), "given")
for n in range(-14, 15, 7): disk(f, (n * u, 0), .17); put(f, (n * u, -.62), str(n).replace("-", "−"))
for a, b, t in ((-14, -10, "4"), (7, 10, "3")):
    f.seg((b * u, -.2), (b * u, .75), "aux"); f.arrow((a * u, .6), (b * u, .6), "key", 8); put(f, ((a + b) / 2 * u, 1.0), t); put(f, (b * u, -.62), str(b).replace("-", "−"))
keep(f)

f = Fig("blocks", "Four rows of numbers: 1 to 3, 4 to 8, 9 to 15 and 16 to 24; in the row with the root k the multiples of k are marked, three in each row", "The blocks with $\\lfloor\\sqrt n\\rfloor=k$ for $k=1,2,3,4$. The multiples of $k$ are marked.", (-1.9, 5.8, -2.7, .55), width=430)
for k in range(1, 5):
    row = [n for n in range(1, 25) if math.isqrt(n) == k]; assert len(row) == 2 * k + 1 and sum(n % k == 0 for n in row) == 3
    put(f, (-1.2, -.7 * (k - 1)), f"k = {k}")
    for i, n in enumerate(row):
        x, y = .6 * i, -.7 * (k - 1); box(f, x - .27, y - .27, .54, .54, "key" if n % k == 0 else "given", "ff" if n % k == 0 else None); put(f, (x, y), str(n), 11)
keep(f)

a, b = 10, 7.05; assert abs(a * a - 2 * b * b) < 1 and b < a < 2 * b
a, b = 4, 4 / math.sqrt(2)
f = Fig("paper", "A square with side a; two squares with side b lie in the lower left and the upper right corner and overlap in a square in the middle; two small squares in the other corners stay free", "The square with side $a$ and the two squares with side $b$. The dark square is covered twice.", (-.75, 4.75, -.75, 4.6), width=260)
f.poly([(0, 0), (b, 0), (b, b), (0, b)], "ff"); f.poly([(a - b, a - b), (a, a - b), (a, a), (a - b, a)], "ff"); c = a - b
f.poly([(c, c), (b, c), (b, b), (c, b)], "ff"); f.poly([(c, c), (b, c), (b, b), (c, b)], "ff")
box(f, 0, 0, a, a); box(f, 0, 0, b, b, "key"); box(f, c, c, b, b, "key")
put(f, (a / 2, 4.3), "a"); put(f, (b / 2, -.4), "b"); put(f, (4.35, c + b / 2), "b"); put(f, (-.4, a / 2), "a"); keep(f)

assert int("36", 7) * 4 == int("213", 7) == 108 and divmod(24, 7) == (3, 3) and divmod(15, 7) == (2, 1)
f = Fig("mult", "36 times 4 in base 7: in the units column 6 times 4 is 24, 3 sevens and 3; in the next column 3 times 4 plus 3 is 15, 2 sevens and 1; the result is 213", "The product $36_7\\cdot4$, column by column.", (-1.6, 9.7, -2.55, .75), width=440)
for x, t in ((1.1, "3"), (2.2, "6"), (3.1, "·"), (3.9, "4")): put(f, (x, 0), t)
f.seg((-.5, -.55), (4.3, -.55), "given")
for i, t in enumerate("213"): put(f, (1.1 * i, -1.1), t)
put(f, (7, 0), "units: 6·4 = 24 = 3·7 + 3", 11); put(f, (7, -.75), "next: 3·4 + 3 = 15 = 2·7 + 1", 11); put(f, (7, -1.5), "front digit: 2", 11); keep(f)

lo, hi = max(Q(5, 14), Q(1, 8)), min(Q(1, 2), Q(3, 8)); assert (lo, hi) == (Q(5, 14), Q(3, 8)) and Q(7) <= 20 * lo and 20 * hi == Q(15, 2)
s = 16
f = Fig("price", "Two bars above a number line from 0 to 0.5: one from 5/14 to 1/2 and one from 1/8 to 3/8; both have a filled left end and an empty right end; the common part goes from 5/14 to 3/8", "The two conditions for the price $c$ and their common part.", (-1.2, 10.3, -1.3, 2.35), width=440)
f.poly([(float(lo) * s, 0), (float(hi) * s, 0), (float(hi) * s, 1.75), (float(lo) * s, 1.75)], "ff")
f.seg((-.3, 0), (8.6, 0), "given")
for v, t in ((Q(0), "0"), (Q(1, 8), "1/8"), (Q(5, 14), "5/14"), (Q(3, 8), "3/8"), (Q(1, 2), "1/2")):
    f.seg((float(v) * s, -.1), (float(v) * s, .1), "given"); put(f, (float(v) * s + (-.28 if t == "5/14" else .28 if t == "3/8" else 0), -.6), t, 11)
for y, l, r, t in ((.7, Q(1, 8), Q(3, 8), "4c"), (1.45, Q(5, 14), Q(1, 2), "7c")):
    f.seg((float(l) * s, y), (float(r) * s - .11, y), "key"); disk(f, (float(l) * s, y), .1); f.circle((float(r) * s, y), .11, "key"); put(f, (9.4, y), t)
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
P = {}; cv = []; gv = []
for k in range(1, 5): a, b = k * k, (k + 1) ** 2; u = .22; P |= {f"~a{k}": (a, 0), f"~b{k}": (b, 0), f"~c{k}": (b, k * b * u), f"~d{k}": (a, k * a * u)}; gv.append(f"~a{k}-~b{k}-~c{k}-~d{k}-~a{k}")
keep(draw("a-24m", "Four trapezoids side by side over the intervals from 1 to 4, 4 to 9, 9 to 16 and 16 to 25; their upper sides rise with the slopes 1, 2, 3, 4", "Four trapezoids. The upward scale is compressed.", P, given=" ".join(gv), key=" ".join(f"~d{k}-~c{k}" for k in range(1, 5)), hide=" ".join(P), fill=" ".join(f"~a{k}-~b{k}-~c{k}-~d{k}" for k in range(1, 5)), tags=[((k * k, 0), str(k * k), -90) for k in range(1, 6)]))
# ---- end of the figure pass ----
done()
