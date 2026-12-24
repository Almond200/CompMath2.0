#!/usr/bin/env python3
"""Figures for number-theory-1/N1.8 (Elementary Diophantine Equations): the packings of 200 posters on a line, the box of muffins, a square growing from 4 to 5, the triangle of the triple formula, the integers t between two bounds, and the figures of five problems; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_08.py [--check]
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.8", "number-theory-1")
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
def box(f, x, y, w, h, s="given", fill=None):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)
def right(f, p, a, b, s=0): f.right(p, a, b)

S = [(x, y) for x in range(30) for y in range(20) if 7 * x + 11 * y == 200]; assert S == [(5, 15), (16, 8), (27, 1)]
k = .2; P = lambda x, y: (x * k, y * k)
f = Fig("pack", "Coordinate axes for the number of small boxes and the number of large boxes; a falling line contains the three marked points 5 and 15, 16 and 8, 27 and 1", "All points with $7x+11y=200$ in the first quadrant. Only three have integer coordinates.", (-.7, 6.9, -.8, 4.4), width=360)
f.arrow(P(0, 0), P(32, 0), "given"); f.arrow(P(0, 0), P(0, 20.5), "given"); f.seg(P(0, 200 / 11), P(200 / 7, 0), "aux")
for a, b in zip(S, S[1:]): f.seg(P(*a), P(a[0], b[1]), "aux"); f.seg(P(a[0], b[1]), P(*b), "aux")
put(f, P(3.6, 11.5), "7", 13); put(f, P(10.5, 6.8), "11", 13); put(f, P(14.6, 4.5), "7", 13)
for s in S: disk(f, P(*s), .09); put(f, (P(*s)[0] + .52, P(*s)[1] + .26), f"({s[0]}, {s[1]})", 13)
put(f, P(31, -2), "x"); put(f, P(-1.8, 19.8), "y"); keep(f)

assert 3 * 4 == 2 * (3 + 4 - 1)
f = Fig("muffins", "A rectangle of 4 rows and 6 columns of cells; the top row and the left column are marked, and a smaller rectangle of 3 rows and 5 columns is left", "A box with $a$ rows and $b$ columns. The marked cells are the row and the column that are eaten.", (-1.1, 5.2, -.4, 3.6), width=300)
for i in range(4):
    for j in range(6): e = i == 0 or j == 0; box(f, .8 * j, 2.4 - .8 * i, .8, .8, "given", "ff" if e else None)
polygon(f, [(0, 0), (.8, 0), (.8, 2.4), (4.8, 2.4), (4.8, 3.2), (0, 3.2)], "key")
put(f, (-.45, 1.6), "a"); put(f, (2.4, 3.45), "b"); keep(f)

assert 5**2 - 4**2 == 9 == 3**2
f = Fig("gnomon", "A square of 5 by 5 cells; the last column and the top row together have 9 marked cells, the rest is a square of 4 by 4 cells", "A square of $25$ cells. Without the $9$ marked cells it is a square of $16$ cells.", (-.4, 4.4, -.4, 4.4), width=240)
n = 0
for i in range(5):
    for j in range(5): e = i == 4 or j == 4; n += e; box(f, .8 * j, .8 * i, .8, .8, "given", "ff" if e else None)
assert n == 9; polygon(f, [(3.2, 0), (4, 0), (4, 4), (0, 4), (0, 3.2), (3.2, 3.2)], "key"); keep(f)

assert all((m * m - n * n)**2 + (2 * m * n)**2 == (m * m + n * n)**2 for m in range(9) for n in range(9))
A, B, C = (0, 0), (4.4, 0), (4.4, 2.2)
f = Fig("triple", "A right triangle with the legs 2mn and m squared minus n squared and the hypotenuse m squared plus n squared", "The sides of the triangle that belongs to $m$ and $n$.", (-.5, 6.4, -.8, 2.7), width=320)
polygon(f, [A, B, C], "key"); right(f, B, A, C); put(f, (2.2, -.4), "2mn"); put(f, (5.4, 1.1), "m² − n²"); put(f, (1.5, 1.55), "m² + n²"); keep(f)

T = [t for t in range(-9, 20) if 0 < 1 + 3 * t <= 20]; assert T == list(range(7))
f = Fig("steps", "A number line for t from minus 1 to 7; the integers 0 to 6 are marked, the lower bound minus one third has an open circle and the upper bound nineteen thirds a full one; below the integers stand the values 1, 4, 7 to 19 of x", "The integers $t$ with $-\\frac13<t\\le\\frac{19}3$, and below them $x=1+3t$.", (-1.6, 7.8, -1.6, 1), width=460)
f.arrow((-1.3, 0), (7.6, 0), "given"); f.seg((-1 / 3, .32), (19 / 3, .32), "key"); f.circle((-1 / 3, .32), .1, "key"); disk(f, (19 / 3, .32), .1); f.dot((19 / 3, .32))
for t in range(-1, 8):
    f.seg((t, -.08), (t, .08), "given")
    if t in T: disk(f, (t, 0), .1); put(f, (t, -.42), str(t), 13); put(f, (t, -1), str(1 + 3 * t), 13)
put(f, (-1.25, -.42), "t", 13); put(f, (-1.25, -1), "x", 13); keep(f)

P4 = dict(P=(3, 1), Q=(1, 3), R=(-3, -1), S=(-1, -3)); p, q, r, s = P4.values()
assert math.isclose(math.dist(p, q) * math.dist(q, r), 16) and (q[0] - p[0]) * (r[0] - q[0]) + (q[1] - p[1]) * (r[1] - q[1]) == 0
f = Fig("rect", "Coordinate axes with the rectangle P(3, 1), Q(1, 3), R(-3, -1), S(-1, -3)", "The quadrilateral $PQRS$ for $a=3$ and $b=1$.", (-4.3, 4.3, -3.9, 3.9), width=280)
f.arrow((-4, 0), (4, 0), "given"); f.arrow((0, -3.7), (0, 3.7), "given"); polygon(f, [p, q, r, s], "key")
for t, v, d in (("P", p, (.4, .3)), ("Q", q, (.35, .35)), ("R", r, (-.4, -.25)), ("S", s, (-.35, -.4))): put(f, (v[0] + d[0], v[1] + d[1]), t)
keep(f)

A, B, C, D = (0, 2), (0, 0), (6, 0), (6, 10); assert math.isclose(math.dist(A, D), 10)
k = .38; A, B, C, D, H = [(x * k, y * k) for x, y in (A, B, C, D, (6, 2))]
f = Fig("trap", "A trapezoid ABCD with right angles at B and C, AB = 2, CD and AD both x, BC = y; a dashed line through A parallel to BC cuts off a right triangle with the vertical leg x minus 2", "The quadrilateral $ABCD$ with the auxiliary line through $A$.", (-1, 4, -.7, 4.2), width=260)
polygon(f, [A, B, C, D], "given"); f.seg(A, H, "aux"); right(f, B, A, C, .2); right(f, C, B, D, .2)
for t, v in (("A", (-.3, .85)), ("B", (-.3, -.25)), ("C", (2.55, -.25)), ("D", (2.6, 3.9)), ("2", (-.3, .38)), ("y", (1.14, -.35)), ("x", (.85, 2.5)), ("x − 2", (2.95, 2.3)), ("2", (2.6, .38))): put(f, v, t)
keep(f)

r, k = 17, .15; assert 30**2 + 16**2 == (2 * r)**2; al = math.degrees(math.atan2(8, 15))
O = (0, 0); A, B, C = (-15 * k, -8 * k), (15 * k, -8 * k), (15 * k, 8 * k); assert math.isclose(math.dist(A, O), r * k)
f = Fig("circle", "A circle with the chord AB of length 30, the diameter AC and the chord BC; there is a right angle at B", "The circle with the diameter $AC$. The angle at $B$ is a right angle.", (-3.2, 3.2, -2.9, 2.9), width=250)
f.circle(O, r * k, "given"); polygon(f, [A, B, C], "key"); f.dot(O); right(f, B, A, C)
for t, v in (("A", (-2.65, -1.4)), ("B", (2.6, -1.4)), ("C", (2.6, 1.4)), ("30", (0, -1.5)), ("2r", (-.4, .3))): put(f, v, t)
keep(f)

assert 7**2 + 91**2 == 49**2 + 77**2 and 7 + 91 + 49 + 77 == 224 and 7 * 91 + 49 * 77 == 4410
B, D = (0, 0), (5.2, 0); C = (5.2 * .2 * .2, -5.2 * .2 * math.sqrt(1 - .04)); A = (5.2 * .77**2, 5.2 * .77 * math.sqrt(1 - .77**2))
assert abs((C[0] - B[0]) * (C[0] - D[0]) + C[1]**2) < 1e-9 and abs(A[0] * (A[0] - D[0]) + A[1]**2) < 1e-9
f = Fig("quad", "A quadrilateral ABCD with the diagonal BD and right angles at A and C; BC is 7, CD is x, DA is y and AB is z", "The quadrilateral with its diagonal $BD$. (The side $BC$ is drawn too long.)", (-.7, 5.9, -1.6, 3.1), width=320)
polygon(f, [A, B, C, D], "given"); f.seg(B, D, "aux"); right(f, A, B, D, .22); right(f, C, B, D, .22)
for t, v in (("A", (A[0] + .1, A[1] + .3)), ("B", (-.3, .1)), ("C", (.1, -1.32)), ("D", (5.5, 0)), ("7", (-.18, -.55)), ("x", (2.9, -.85)), ("y", (4.6, 1.5)), ("z", (1.3, 1.45))): put(f, v, t)
keep(f)

a, b, c = 2, 4, 6; assert (a + b)**2 + (a + c)**2 == (b + c)**2; k = .28
A, B, C = (0, 0), ((a + b) * k, 0), (0, (a + c) * k)
f = Fig("three", "Three circles touching each other, with the centers at the corners of a right triangle", "The three circles for $a=2$, $b=4$ and $c=6$.", (-1.9, 3.1, -1.4, 4.1), width=250)
for p, q in ((A, a), (B, b), (C, c)): f.circle(p, q * k, "given")
polygon(f, [A, B, C], "key"); right(f, A, B, C, .2); keep(f)

n = 12; R = 2.6; V = [ray((0, 0), 90 + 15 - 30 * i, R) for i in range(n)]; s = math.dist(V[0], V[1]); A1, A2, An = V[0], V[1], V[-1]
T = ((A1[0] + A2[0]) / 2, A1[1] + s * math.sqrt(3) / 2); assert math.isclose(math.dist(T, A1), s) and 150 + 60 + 150 == 360
W = [An, A1, T]; ang = 30
d = math.atan2(T[1] - A1[1], T[0] - A1[0]); L = [A1, T]  # turning left
for _ in range(10): d += math.radians(ang); L.append((L[-1][0] + s * math.cos(d), L[-1][1] + s * math.sin(d)))
assert math.dist(L[-1], An) < 1e-9
f = Fig("ngon", "A regular polygon with the vertices A1, A2 and An, an equilateral triangle outside on the side A1A2 with the third vertex B, and a second regular polygon through An, A1 and B", "The case $n=12$. The points $A_n$, $A_1$ and $B$ are neighboring vertices of a second regular polygon.", (min(x for x, _ in L) - .4, 3, -3, max(y for _, y in L) + .4), width=300)
polygon(f, L, "aux"); polygon(f, V, "given"); polygon(f, [A1, T, A2], "key")
for t, v in (("A₁", (A1[0] + .25, A1[1] - .4)), ("A₂", (A2[0] + .1, A2[1] - .42)), ("Aₙ", (An[0] + .42, An[1] - .12)), ("B", (T[0] + .35, T[1] + .15))): put(f, v, t)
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
keep(board("ex-17m", "An array with 3 rows and 4 columns; the top row and the left column are shaded, 6 of the 12 squares", "The top row and the left column have $6$ of the $12$ muffins.", dict(w=4, h=3, fill=[(x, y) for x in range(4) for y in range(3) if y == 2 or x == 0]), k=40))
keep(board("b-21a", "A pan cut into 5 by 12 pieces; the 30 pieces along the border are shaded and 30 are inside", "The $5\\times12$ pan with $30$ pieces along the perimeter and $3\\cdot10=30$ inside.", dict(w=12, h=5, fill=[(x, y) for x in range(12) for y in range(5) if x in (0, 11) or y in (0, 4)]), k=27))
keep(board("b-15h", "A 2 by 2 grid with a, b in the upper and c, d in the lower row; the products ab, cd stand at the rows and ac, bd below the columns", "The four numbers and the four products.", dict(w=2, h=2, text={(0, 1): "a", (1, 1): "b", (0, 0): "c", (1, 0): "d"}, tags={(2, 1.5): ("ab", 0), (2, .5): ("cd", 0), (.5, 0): ("ac", -90), (1.5, 0): ("bd", -90)}), k=52, pad=.9))
Q = [(1 + 3 * t, 1 + 4 * t) for t in range(5)]; assert all(17 * (i - 1) + j == 13 * (j - 1) + i for i, j in Q)
keep(board("ex-00a", "A board with 13 rows and 17 columns; the five squares with equal numbers are shaded, from the upper left to the lower right corner in steps of 3 rows and 4 columns", "The five squares: $1,56,111,166,221$.", dict(w=17, h=13, grid="aux", fill=[(j - 1, 13 - i) for i, j in Q], text={}), k=20))
assert [17 * (i - 1) + j for i, j in Q] == [1, 56, 111, 166, 221]
# ---- end of the figure pass ----
done()
