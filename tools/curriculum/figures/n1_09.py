#!/usr/bin/env python3
"""Figures for number-theory-1/N1.9 (Integrated Integer Problem Solving): the eight locker codes with their tests, the dial with 12 numbers, two copies of a staircase, the carries in a multiplication by 3, a prism, the exponents of products as lattice points, and a prism with a cut; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_09.py [--check]
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.9", "number-theory-1")
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
def box(f, x, y, w, h, s="given", fill=None):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)

sq = {n * n for n in range(32, 100)}; C = [1100 * a + 11 * (11 - a) for a in range(2, 10)]; assert [c for c in C if c in sq] == [7744]
f = Fig("codes", "Eight boxes with the codes 2299, 3388, 4477, 5566, 6655, 7744, 8833 and 9922; below each code stands the test that excludes it, only 7744 passes and is marked", "The codes $aabb$ with $a+b=11$, and the first test that excludes each of them.", (-.2, 7.4, -.2, 2.9), width=400)
for i, c in enumerate(C):
    x, y = 1.8 * (i % 4), 1.5 * (1 - i // 4); good = c == 7744
    t = "88²" if good else f"ends in {c % 10}" if c % 10 in (2, 3, 7, 8) else f"4k + {c % 4}"; assert good or c % 10 in (2, 3, 7, 8) or c % 4 in (2, 3)
    box(f, x, y, 1.7, 1.2, "given", "ff" if good else None); put(f, (x + .85, y + .8), str(c), 16); put(f, (x + .85, y + .34), t, 14)
polygon(f, [(1.8, 0), (3.5, 0), (3.5, 1.2), (1.8, 1.2)], "key"); keep(f)

pos = [2]
for _ in range(3): pos.append((pos[-1] + 8) % 12)
assert pos == [2, 10, 6, 2]
R = 1.9; at = lambda n, r=R: ray((0, 0), 90 - 30 * n, r)
f = Fig("dial", "A dial with the numbers 0 to 11; arrows lead from 2 to 10, from 10 to 6 and from 6 back to 2", "The path of the counter. It starts at $2$, and each press moves it $8$ places clockwise.", (-2.6, 2.6, -2.6, 2.6), width=260)
f.circle((0, 0), R, "given")
for n in range(12): disk(f, at(n), .1) if n in pos else f.dot(at(n)); put(f, at(n, 2.3), str(n), 16)
for a, b in zip(pos, pos[1:]): f.arrow(lerp(at(a), at(b), .05), lerp(at(a), at(b), .95), "key")
keep(f)

a, k = 3, 4; assert 2 * sum(range(a, a + k)) == k * (2 * a + k - 1) == 36
f = Fig("stairs", "A rectangle of 4 rows and 9 columns; a staircase with the rows 3, 4, 5 and 6 is marked, and the rest is the same staircase turned around", "Two copies of $3+4+5+6$. Each row has $3+6=9$ cells.", (-.3, 5.8, -.2, 2.6), width=340)
for i in range(k):
    for j in range(2 * a + k - 1): box(f, .6 * j, 1.8 - .6 * i, .6, .6, "given", "ff" if j < a + i else None)
P = [(0, 2.4)]
for i in range(k): P += [(.6 * (a + i), 2.4 - .6 * i), (.6 * (a + i), 1.8 - .6 * i)]
polygon(f, P + [(0, 0)], "key"); keep(f)

E = "02468"; step = {(c, (3 * d + c) // 10): 0 for c in (0, 2) for d in map(int, E)}
W = {(c, e): sum((3 * d + c) // 10 == e for d in map(int, E)) for c in (0, 2) for e in (0, 2)}; assert W == {(0, 0): 2, (0, 2): 1, (2, 0): 2, (2, 2): 2}
f = Fig("carries", "Two circles for the carries 0 and 2; two loops at each circle, one arrow from 0 to 2 and two arrows from 2 to 0, labeled with the digits", "From each carry to the next one. The labels are the allowed digits.", (-2.2, 5.4, -1.6, 1.7), width=340)
A, B = (0, 0), (3.2, 0)
for p, t in ((A, "0"), (B, "2")): f.circle(p, .5, "key"); put(f, p, t, 17)
f.arrow((.47, .3), (2.73, .3), "given"); f.arrow((2.73, -.3), (.47, -.3), "given"); put(f, (1.6, .65), "8", 15); put(f, (1.6, -.68), "0, 2", 15)
for p, d, t in ((A, 180, "0, 2"), (B, 0, "6, 8")):
    m = ray(p, d, .95); L = [ray(m, d + 180 + s, .62) for s in range(52, 309, 8)]
    for u, v in zip(L, L[1:-1]): f.seg(u, v, "given")
    f.arrow(L[-2], L[-1], "given"); put(f, ray(p, d, 1.9), t, 15)
keep(f)

def prism(f, w, h, dx, dy, x0=0):
    A, B, C, D = (x0, 0), (x0 + w, 0), (x0 + w, h), (x0, h); s = lambda p: (p[0] + dx, p[1] + dy)
    polygon(f, [A, B, C, D], "given"); f.seg(D, s(D), "given"); f.seg(C, s(C), "given"); f.seg(B, s(B), "given"); f.seg(s(D), s(C), "given"); f.seg(s(C), s(B), "given")
    f.seg(A, s(A), "aux"); f.seg(s(A), s(B), "aux"); f.seg(s(A), s(D), "aux")
assert 4 * 12 == 48 and 12 * 20 == 240 and 4 * 20 == 80 and 6 * 8 == 48 and 8 * 30 == 240 and 6 * 30 == 180
f = Fig("prism", "A rectangular prism with the sides a, b and c", "The prism with $a\\le b\\le c$.", (-.5, 5, -.6, 2.5), width=270)
prism(f, 3.8, 1, .8, 1.1); put(f, (1.9, -.32), "c"); put(f, (4.5, .4), "b"); put(f, (-.3, .5), "a"); keep(f)

ex = {2: (1, 0), 3: (0, 1), 4: (2, 0), 6: (1, 1), 8: (3, 0), 9: (0, 2)}; pts = lambda k: {tuple(map(sum, zip(*(ex[d] for d in c)))) for c in itertools.combinations_with_replacement(ex, k)}
P2, P3 = pts(2), pts(3); assert len(P2) == 16 and len(P3) == 31 and [sum(p[1] == j for p in P3) for j in range(7)] == [7, 6, 6, 5, 4, 2, 1]
f = Fig("lattice", "Two coordinate grids for the exponents i and j; on the left 16 marked points for the products of two digits, on the right 31 marked points for the products of three digits", "The exponents $(i,j)$ of the products of two (left) and of three (right) of the digits $2,3,4,6,8,9$.", (-.6, 8.2, -.7, 3.7), width=470)
for x0, S, n in ((0, P2, 6), (3.6, P3, 9)):
    q = lambda i, j: (x0 + .42 * i, .42 * j)
    f.arrow(q(0, 0), q(n + .9, 0), "given"); f.arrow(q(0, 0), q(0, 7.4), "given"); put(f, q(n + .7, -.95), "i"); put(f, q(-.8, 7), "j")
    for i in range(n + 1):
        for j in range(7):
            if (i, j) in S: disk(f, q(i, j), .1)
keep(f)

a, b, c = 1.2, 2.0, 2.0**2 / 1.2; assert math.isclose(a / b, b / c); x = a * a / b
f = Fig("cut", "A rectangular prism with the sides a, b and c; a plane parallel to the face with the sides a and b cuts off a thin prism with the short side ka", "The cut keeps the sides $a$ and $b$, and the new side is $ka$.", (-.6, 5.1, -.7, 2.7), width=280)
dx, dy = .7, 1.15; prism(f, c, a, dx, dy)
V = [(x, 0), (x + dx, dy), (x + dx, a + dy), (x, a)]; f.poly(V, "ff"); polygon(f, V, "key")
put(f, (-.3, .6), "a"); put(f, (c + .65, .35), "b"); put(f, (x / 2, -.36), "ka"); put(f, (2.3, -.36), "c"); keep(f)
done()
