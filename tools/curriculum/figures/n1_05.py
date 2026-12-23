#!/usr/bin/env python3
"""Figures for number-theory-1/N1.5 (Digits, Bases and Rational Representations): thirty dots in tens and in sevens, an addition in base 8, the remainders of 1/7, two shifts of a decimal; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_05.py [--check]
"""
import sys
from fractions import Fraction as Q
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.5", "number-theory-1")
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
def box(f, x, y, w, h, s="given", fill=None):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)

assert 3 * 10 == 4 * 7 + 2 == 30
f = Fig("groups", "Thirty dots twice: on the left three rows of ten, on the right four rows of seven and one row with two dots", "The same $30$ dots in groups of ten and in groups of seven.", (-.6, 11.8, -3.9, .7), width=440)
for x0, b in ((0, 10), (7.4, 7)):
    for g in range((30 + b - 1) // b):
        n = min(b, 30 - g * b)
        if n == b: box(f, x0 - .3, -.62 * g - .25, .6 * b, .5, "given")
        for i in range(n): disk(f, (x0 + .6 * i, -.62 * g), .15)
put(f, (2.7, -3.35), "3 tens and 0 ones"); put(f, (9.2, -3.35), "4 sevens and 2 ones"); keep(f)

a, b = [3, 6, 5], [1, 4, 7]; c = 0; r = []; cs = []
for x, y in zip(a[::-1], b[::-1]): c, d = divmod(x + y + c, 8); r.append(d); cs.append(c)
assert r == [4, 3, 5] and cs == [1, 1, 0] and int("365", 8) + int("147", 8) == int("534", 8) == 348
f = Fig("column", "An addition in base 8 in columns: 365 plus 147 is 534; a carry 1 stands above the first and the second column", "Adding in base $8$. The small numbers above are the carries.", (-1.4, 5.2, -2.6, 1.2), width=260)
for i in range(3):
    put(f, (1.1 * i, 0), str(a[i])); put(f, (1.1 * i, -.85), str(b[i])); put(f, (1.1 * i, -2.1), str(r[2 - i]))
    if i < 2: put(f, (1.1 * i, .85), str(cs[1 - i]), 11)
put(f, (-.9, -.85), "+"); f.seg((-1.2, -1.45), (2.7, -1.45), "given")
put(f, (4, .85), "carries", 11); keep(f)

rem, dig, x = [], [], 1
while x not in rem: rem.append(x); d, x = divmod(10 * x, 7); dig.append(d)
assert rem == [1, 3, 2, 6, 4, 5] and dig == [1, 4, 2, 8, 5, 7] and x == 1
f = Fig("cycle", "The remainders 1, 3, 2, 6, 4, 5 in a circle; arrows lead from each to the next, and next to the arrows stand the digits 1, 4, 2, 8, 5, 7", "Dividing $1$ by $7$: the remainders in the circles and the digits next to the arrows.", (-3, 3, -2.9, 2.9), width=270)
for i, q in enumerate(rem):
    s, e = ray((0, 0), 90 - 60 * i, 2.3), ray((0, 0), 30 - 60 * i, 2.3); f.circle(s, .42, "given"); put(f, s, str(q))
    f.arrow(lerp(s, e, .22), lerp(s, e, .78), "key"); put(f, ray((0, 0), 60 - 60 * i, 2.5), str(dig[i]), 13)
keep(f)

xx = Q(1606, 4995); T = 10000 * xx, 10 * xx; assert T[0] - T[1] == 3212 and int(T[0]) == 3215 and int(T[1]) == 3
assert str(int(xx * 10**10))[4:] == "215215"
f = Fig("shift", "Two decimals under each other with the points aligned: 3215.215215 and so on for 10000x, and 3.215215 and so on for 10x; the same digits 215 repeat behind both points", "Behind the points stands the same.", (-3.4, 7.4, -1.6, .8), width=380)
box(f, 3.52, -1.35, 3.6, 1.85, "aux", "ff")
for y, lab, w in ((0, "10000x  =", "3215"), (-.85, "10x  =", "3")):
    put(f, (-1.3, y), lab)
    for i, ch in enumerate(w[::-1]): put(f, (3 - .5 * i, y), ch)
    put(f, (3.3, y - .02), ".")
    for i, ch in enumerate("215215"): put(f, (3.82 + .48 * i, y), ch)
    put(f, (6.78, y), "…")
keep(f)
done()
