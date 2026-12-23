#!/usr/bin/env python3
"""Figures for number-theory-1/N1.2 (Primes and Unique Factorization): factor trees, a sieve, exponent columns, divisor pairs and a number spiral; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_02.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.2", "number-theory-1")
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
def box(f, x, y, w, h, s="given", fill=None):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)
prime = lambda n: n > 1 and all(n % d for d in range(2, int(n ** .5) + 1))

# two factor trees of 360: node = (value, x, y, children)
T1 = (360, 2.4, 4, [(36, 1.2, 3, [(4, .4, 2, [(2, 0, 1, []), (2, .8, 1, [])]), (9, 2, 2, [(3, 1.6, 1, []), (3, 2.4, 1, [])])]), (10, 3.8, 3, [(2, 3.4, 2, []), (5, 4.2, 2, [])])])
T2 = (360, 8.2, 4, [(18, 7.1, 3, [(2, 6.6, 2, []), (9, 7.5, 2, [(3, 7.1, 1, []), (3, 7.9, 1, [])])]), (20, 9.6, 3, [(4, 9, 2, [(2, 8.7, 1, []), (2, 9.4, 1, [])]), (5, 10.2, 2, [])])])
f = Fig("trees", "Two factor trees of 360. The first begins with 36 times 10, the second with 18 times 20. Both end with 2, 2, 2, 3, 3, 5", "Two ways to split $360$. The last pieces, in circles, are the same.", (-.5, 10.7, .5, 4.4), width=430)
def leaves(t): return [t[0]] if not t[3] else [x for c in t[3] for x in leaves(c)]
def draw(t):
    v, x, y, C = t; p = 1
    for c in C:
        p *= c[0]; d = math.hypot(c[1] - x, c[2] - y)
        f.seg(lerp((x, y), (c[1], c[2]), .32 / d), lerp((x, y), (c[1], c[2]), 1 - .32 / d)); draw(c)
    assert not C and prime(v) or p == v
    if not C: disk(f, (x, y), .27)
    put(f, (x, y), str(v), 13)
draw(T1); draw(T2); assert sorted(leaves(T1)) == sorted(leaves(T2)) == [2, 2, 2, 3, 3, 5]; keep(f)

# sieve with six columns
P = [n for n in range(1, 103) if prime(n)]; assert len([p for p in P if p <= 100]) == 25 and {p % 6 for p in P if p > 3} == {1, 5}
f = Fig("sieve", "The numbers 1 to 102 in rows of six; the primes are marked, and after the first row they stand only in the first and the fifth column", "The primes in rows of six numbers.", (-.1, 6.1, -17.1, .1), width=250)
for n in range(1, 103):
    c, r = (n - 1) % 6, (n - 1) // 6
    if n in P: box(f, c + .06, -r - .94, .88, .88, "key", "ff")
    put(f, (c + .5, -r - .5), str(n), 12)
keep(f)

# exponent columns
def cols(f, x0, primes, have, goal, name):
    for i, (p, a, g) in enumerate(zip(primes, have, goal)):
        x = x0 + 1.05 * i
        for j in range(g): box(f, x, .62 * j, .8, .5, "given" if j < a else "key2", "ff" if j < a else None)
        put(f, (x + .4, -.4), str(p))
    put(f, (x0 + .525 * len(primes) - .12, -1.05), name)
E = (3, 2, 1); SQ, CU = [a + a % 2 for a in E], [-(-a // 3) * 3 for a in E]; assert 2 ** (SQ[0] - 3) * 3 ** (SQ[1] - 2) * 5 ** (SQ[2] - 1) == 10 and 2 ** (CU[0] - 3) * 3 ** (CU[1] - 2) * 5 ** (CU[2] - 1) == 75
f = Fig("fill", "Columns for the primes 2, 3 and 5 of 360 with heights 3, 2 and 1; for a square they are filled up to 4, 2, 2, for a cube up to 3, 3, 3", "$360=2^3\\cdot3^2\\cdot5$. The empty boxes are the factors that are missing: $2\\cdot5$ for a square and $3\\cdot5\\cdot5$ for a cube.", (-.3, 8, -1.4, 2.6), width=360)
cols(f, 0, (2, 3, 5), E, SQ, "square"); cols(f, 4.6, (2, 3, 5), E, CU, "cube"); keep(f)
E = (3, 2); G = [("square", (4, 2), 2), ("cube", (3, 3), 3), ("both", (6, 6), 648)]
assert all(2 ** (g[0] - 3) * 3 ** (g[1] - 2) == k for _, g, k in G)
f = Fig("both", "Columns for the primes 2 and 3 of 72 with heights 3 and 2; filled up to 4 and 2 for a square, 3 and 3 for a cube, 6 and 6 for both", "$72=2^3\\cdot3^2$ and three goals. The empty boxes show the multipliers $2$, $3$ and $648$.", (-.3, 9.3, -1.4, 3.9), width=360)
for i, (n, g, _) in enumerate(G): cols(f, 3.5 * i, (2, 3), E, g, n)
keep(f)

# divisor pairs of 36
D = [d for d in range(1, 37) if 36 % d == 0]; assert D == [1, 2, 3, 4, 6, 9, 12, 18, 36]
f = Fig("pairs", "The divisors 1, 2, 3, 4, 6, 9, 12, 18, 36 in a row; arcs join 1 and 36, 2 and 18, 3 and 12, 4 and 9; the 6 in the middle is its own partner", "The divisor pairs of $36$. The middle is $\\sqrt{36}=6$.", (-.6, 8.6, -.6, 2.4), width=400)
for i, d in enumerate(D):
    if d == 6: disk(f, (i, 0), .34)
    put(f, (i, 0), str(d))
    j = D.index(36 // d)
    if i < j: w = (j - i) / 2; f.curve([((i + j) / 2 + w * math.cos(math.pi * t / 60), .4 + .45 * w * math.sin(math.pi * t / 60)) for t in range(61)], "given")
keep(f)

# 2023 AMC 8 Problem 4: the full spiral
pos, p, d, n = {1: (0, 0)}, (0, 0), 0, 1
for k in range(1, 8):
    for _ in range(2):
        for _ in range(k):
            if n == 49: break
            p = (p[0] + (1, 0, -1, 0)[d], p[1] + (0, 1, 0, -1)[d]); n += 1; pos[n] = p
        d = (d + 1) % 4
at = {v: k for k, v in pos.items()}; assert at[(-1, -1)] == 7 and at[(-1, 1)] == 5 and at[(1, 1)] == 3
SH = [(-3, 1), (-2, 0), (0, -2), (1, -3)]; assert sorted(at[s] for s in SH) == [19, 23, 39, 47] and all(s[0] + s[1] == -2 for s in SH)
f = Fig("spiral", "A square grid of 7 by 7 with the numbers 1 to 49 along a spiral from the center; the shaded squares hold 39, 19, 23 and 47", "The complete spiral.", (-3.6, 3.6, -3.6, 3.6), width=270)
for s in SH: f.poly([(s[0] - .5, s[1] - .5), (s[0] + .5, s[1] - .5), (s[0] + .5, s[1] + .5), (s[0] - .5, s[1] + .5)], "ff")
for i in range(8): f.seg((i - 3.5, -3.5), (i - 3.5, 3.5), "aux"); f.seg((-3.5, i - 3.5), (3.5, i - 3.5), "aux")
for n, p in pos.items(): put(f, p, str(n), 12)
keep(f)
done()
