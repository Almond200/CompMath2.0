#!/usr/bin/env python3
"""Figures for number-theory-1/N1.3 (Greatest Common Divisors and Least Common Multiples): a tiled floor, shared exponents, the Euclidean algorithm with squares, primes of 6, 10, 15, and reachable totals; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_03.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.3", "number-theory-1")
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
def box(f, x, y, w, h, s="given", fill=None):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)

assert math.gcd(360, 84) == 12
f = Fig("floor", "A rectangle 360 by 84 covered by 30 times 7 equal squares with side 12; one square is marked", "The floor of $360$ cm by $84$ cm with tiles of $12$ cm.", (-3.4, 30.5, -2.6, 7.5), width=460)
for i in range(1, 30): f.seg((i, 0), (i, 7), "aux")
for j in range(1, 7): f.seg((0, j), (30, j), "aux")
box(f, 0, 6, 1, 1, "key", "ff"); box(f, 0, 0, 30, 7); put(f, (15, -1.3), "360"); put(f, (-1.8, 3.5), "84"); keep(f)

P = (2, 3, 5, 7); A, B = (3, 2, 1, 0), (2, 1, 0, 1); assert math.prod(p**min(x, y) for p, x, y in zip(P, A, B)) == 12 and math.prod(p**max(x, y) for p, x, y in zip(P, A, B)) == 2520
f = Fig("minmax", "For each of the primes 2, 3, 5, 7 two columns show the exponents in 360 and in 84; the boxes at heights that both columns reach are shaded", "The exponents of $360$ (left columns) and $84$ (right columns). The shaded boxes are in both.", (-.4, 10.4, -1.2, 2.9), width=380)
for i, (p, x, y) in enumerate(zip(P, A, B)):
    X = 2.6 * i
    f.seg((X - .15, -.12), (X + 1.95, -.12), "aux")
    for k, e in enumerate((x, y)):
        for j in range(e): box(f, X + .95 * k, .72 * j, .82, .6, "key" if j < min(x, y) else "given", "ff" if j < min(x, y) else None)
    put(f, (X + .9, -.7), str(p))
keep(f)

f = Fig("euclid", "A rectangle 360 by 84: first four squares with side 84, then three squares with side 24 in the rest, then two squares with side 12", "Squares cut from $360\\times84$: four with the side $84$, three with $24$, two with $12$.", (-12, 372, -26, 90), width=470)
x, y, w, h, roles, seen = 0, 0, 360, 84, ["given", "key2", "key"], []
while w and h:
    s = min(w, h); n = max(w, h) // s; seen.append((n, s)); r = roles[len(seen) - 1]
    for _ in range(n):
        box(f, x, y, s, s, r, "ff" if s == 12 else None)
        if s > 20: put(f, (x + s / 2, y + s / 2), str(s), 16 if s > 30 else 14)
        if w >= h: x += s; w -= s
        else: y += s; h -= s
assert seen == [(4, 84), (3, 24), (2, 12)]
box(f, 0, 0, 360, 84); keep(f)

T = {6: (0, 1.7), 10: (-1.75, -1.1), 15: (1.75, -1.1)}; E = [(6, 10, 2), (6, 15, 3), (10, 15, 5)]
assert all(math.gcd(a, b) == p for a, b, p in E) and math.gcd(6, 10, 15) == 1
f = Fig("venn", "A triangle with the numbers 6, 10 and 15 at the corners; the sides carry the common primes 2, 3 and 5", "On each side stands the common prime of the two numbers. No prime is in all three.", (-2.6, 2.6, -1.8, 2.3), width=230)
for a, b, p in E:
    A_, B_ = T[a], T[b]; d = math.dist(A_, B_); f.seg(lerp(A_, B_, .42 / d), lerp(A_, B_, 1 - .42 / d)); M = lerp(A_, B_, .5); r = math.hypot(*M) or 1; put(f, (M[0] * (1 + .36 / r), M[1] * (1 + .36 / r)), str(p))
for n, q in T.items(): disk(f, q, .42); put(f, q, str(n))
keep(f)

R = {84 * a + 30 * b for a in range(4) for b in range(8)}; assert all(n % 6 == 0 for n in R)
f = Fig("line", "The multiples of 6 from 0 to 210 on three number lines; the reachable ones 0, 30, 60, 84, 90, 114, 120, 144, 150, 168, 174, 180, 198, 204, 210 are marked", "Multiples of $6$ up to $210$. The marked ones are $84x+30y$ with $x,y\\ge0$.", (-.8, 11.9, -5.4, .6), width=440)
for row in range(3):
    y = -2.1 * row; f.seg((-.4, y), (11.5, y))
    for k in range(12):
        n = 6 * (12 * row + k)
        if n in R: disk(f, (k, y), .17); put(f, (k, y - .62), str(n), 12)
        else: f.seg((k, y - .14), (k, y + .14))
assert sorted(n for n in R if n <= 210) == [0, 30, 60, 84, 90, 114, 120, 144, 150, 168, 174, 180, 198, 204, 210]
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
keep(board("c-open", "A rectangle with 7 squares along one side and 5 along the other", "Tiles with the side $18$ cm: $126=7\\cdot18$ and $90=5\\cdot18$.", dict(w=7, h=5, tags={(3.5, 0): ("126 cm", -90), (0, 2.5): ("90 cm", 180)}), k=36, pad=2.4))
# ---- end of the figure pass ----
done()
