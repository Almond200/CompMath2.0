#!/usr/bin/env python3
"""Figures for number-theory-1/N1.7 (Modular Arithmetic and Linear Congruences): the jumping light on seven lamps, the classes modulo 5, three lists of powers as paths, the solutions of 6x = 9 modulo 15, Alice and Bob on the circle of 12 points, and two lists on a number line; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_07.py [--check]
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.7", "number-theory-1")
O = (0, 0)
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
def box(f, x, y, w, h, s="given", fill=None):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)
def go(f, a, b, r, role="key"):  # an arrow between the edges of two small circles
    d = math.dist(a, b); f.arrow(lerp(a, b, (r + .06) / d), lerp(a, b, 1 - (r + .08) / d), role)
def at(i, n, r): return ray(O, 90 - 360 * i / n, r)

stops = [0]
for k in range(3): stops.append((stops[-1] + 2**k) % 7)
assert stops == [0, 1, 3, 0] and (2**1000 - 1) % 7 == 1
f = Fig("ring", "Seven lamps in a ring with the numbers 0 to 6; arrows lead from 0 to 1, from 1 to 3 and from 3 back to 0, with the lengths 1, 2 and 4", "The first three jumps have the lengths $1$, $2$ and $4$. Then the light is back at lamp $0$.", (-2.9, 2.9, -2.7, 2.8), width=270)
for i in range(7):
    if i in stops: disk(f, at(i, 7, 2.1), .36)
    else: f.circle(at(i, 7, 2.1), .36, "given")
    put(f, at(i, 7, 2.1), str(i))
for a, b, t, q in ((0, 1, "1", (1.12, 2.2)), (1, 3, "2", (1.05, -.25)), (3, 0, "4", (.1, -.1))): go(f, at(a, 7, 2.1), at(b, 7, 2.1), .36); put(f, q, t)
keep(f)

f = Fig("classes", "The integers from minus 10 to 14 in five columns; each column has the numbers with the same remainder on division by 5; the column with minus 7, minus 2, 3, 8 and 13 is marked", "The integers from $-10$ to $14$ in five columns. The marked class is $\\dots,-7,-2,3,8,13,\\dots$", (-.6, 5.1, -3.7, .6), width=300)
for i in range(25):
    n = i - 10; r, c = divmod(i, 5); assert n % 5 == c
    x, y = .9 * c, -.75 * r + .1; box(f, x - .4, y - .33, .8, .66, "key" if c == 3 else "given", "ff" if c == 3 else None); put(f, (x, y), str(n).replace("-", "−"), 12)
keep(f)

rows = [(3, 10, "3 modulo 10"), (6, 9, "6 modulo 9"), (2, 24, "2 modulo 24")]
f = Fig("paths", "Three paths of powers: 3 modulo 10 is the closed cycle 1, 3, 9, 7; 6 modulo 9 goes from 1 to 6 to 0 and stays at 0; 2 modulo 24 goes 1, 2, 4, 8, 16 and then back and forth between 8 and 16", "Powers of $3$ modulo $10$, of $6$ modulo $9$ and of $2$ modulo $24$. The cycles are marked.", (-.6, 9.2, -4.6, 1), width=460)
for row, (a, m, t) in enumerate(rows):
    L = [1]
    while L[-1] * a % m not in L: L.append(L[-1] * a % m)
    back = L.index(L[-1] * a % m); y = -1.8 * row; assert [L, back] == [[[1, 3, 9, 7], 0], [[1, 6, 0], 2], [[1, 2, 4, 8, 16], 3]][row]
    P = [(1.35 * i, y) for i in range(len(L))]
    for i, p in enumerate(P):
        if i >= back: disk(f, p, .36)
        else: f.circle(p, .36, "given")
        put(f, p, str(L[i]), 12)
        if i: go(f, P[i - 1], p, .36, "given")
    s, e = P[-1], P[back]
    if back == len(L) - 1: q = [(s[0] + .16, y - .4), (s[0] + .16, y - .75), (s[0] - .16, y - .75), (s[0] - .16, y - .42)]
    else: q = [(s[0], y - .4), (s[0], y - .8), (e[0], y - .8), (e[0], y - .42)]
    f.seg(q[0], q[1], "key"); f.seg(q[1], q[2], "key"); f.arrow(q[2], q[3], "key"); put(f, (7.9, y), t, 12)
keep(f)

sol = [x for x in range(15) if 6 * x % 15 == 9]; assert sol == [4, 9, 14]
f = Fig("three", "A ring with the 15 remainders 0 to 14; the points 4, 9 and 14 are marked and joined to a triangle with equal sides", "The solutions of $6x\\equiv9\\pmod{15}$ on the ring of the $15$ remainders.", (-3, 3, -2.9, 2.9), width=270)
polygon(f, [at(i, 15, 2) for i in sol], "key"); f.circle(O, 2, "given")
for i in range(15): disk(f, at(i, 15, 2), .1 if i in sol else .05, "key" if i in sol else "given"); put(f, at(i, 15, 2.45), str(i), 13 if i in sol else 11)
keep(f)

A, B = [12], [12]
for k in range(6): A.append((A[-1] + 5 - 1) % 12 + 1); B.append((B[-1] - 9 - 1) % 12 + 1)
assert A[1:] == [5, 10, 3, 8, 1, 6] and B[1:] == [3, 6, 9, 12, 3, 6] and [i for i in range(1, 7) if A[i] == B[i]] == [6]
f = Fig("meet", "Two circles with the points 1 to 12. On the left Alice goes from 12 to 5, 10, 3, 8, 1 and 6; on the right Bob goes from 12 to 3, 6, 9, 12, 3 and 6", "The turns of Alice (left) and Bob (right). After six turns both are at point $6$.", (-2.7, 8.3, -3.1, 2.6), width=460)
for cx, L, t in ((0, A, "Alice"), (5.6, B, "Bob")):
    P = {i: (cx + at(i, 12, 1.9)[0], at(i, 12, 1.9)[1]) for i in range(1, 13)}; f.circle((cx, 0), 1.9, "given")
    for i, p in P.items(): q = at(i, 12, 2.3); disk(f, p, .13 if i == 6 else .05, "key" if i == 6 else "given"); put(f, (cx + q[0], q[1]), str(i), 14)
    for s in dict.fromkeys(zip(L, L[1:])): go(f, P[s[0]], P[s[1]], .06, "key")
    put(f, (cx, -2.85), t)
keep(f)

both = [x for x in range(28) if x % 4 == 1 and x % 6 == 3]; assert both == [9, 21]
s = .36
f = Fig("lists", "A number line from 0 to 24 with the numbers 1, 5, 9, 13, 17, 21 marked above it and 3, 9, 15, 21 below it; both rows have a mark at 9 and at 21", "Above the line $x\\equiv1\\pmod4$, below it $x\\equiv3\\pmod6$. Both have marks at $9$ and $21$.", (-.6, 9.4, -1.5, 1.5), width=460)
for x in both: f.seg((x * s, -.75), (x * s, .75), "aux")
f.seg((-.3, 0), (24.6 * s, 0), "given")
for x in range(25):
    f.seg((x * s, -.07), (x * s, .07), "given")
    if x % 4 == 1: disk(f, (x * s, .65), .13); put(f, (x * s, 1.12), str(x), 12)
    if x % 6 == 3: disk(f, (x * s, -.65), .13); put(f, (x * s, -1.15), str(x), 12)
keep(f)
# Section N1.7.6: weekdays
assert (100 % 7, 99 % 7) == (2, 1)
f = Fig("week", "The seven weekdays in a ring, numbered from 0 for Monday to 6 for Sunday. One arrow leads from Monday to Tuesday, another from Monday to Wednesday.", "The weekdays as remainders. From Monday, $99$ days later is Tuesday and $100$ days later is Wednesday.", (-3.5, 3.5, -3, 3.1), width=300)
for i, d in enumerate(("Mon 0", "Tue 1", "Wed 2", "Thu 3", "Fri 4", "Sat 5", "Sun 6")):
    disk(f, at(i, 7, 1.9), .1, "key" if i < 3 else "given"); put(f, at(i, 7, 2.65), d, 14)
go(f, at(0, 7, 1.9), at(1, 7, 1.9), .1); go(f, at(0, 7, 1.9), at(2, 7, 1.9), .1)
put(f, (1.1, 1.75), "99", 13); put(f, (.55, .55), "100", 13)
keep(f)
assert 366 - 300 + 200 == 266 == 38 * 7 and 365 - 100 + 300 == 565 and 565 % 7 == 5 and (365 - 300 + 200) % 7 == 6
f = Fig("years", "A time line of three years, N minus 1, N and N plus 1. Day 100 of the first year, day 300 of the second and day 200 of the third are marked. Between the first two lie 565 days, between the last two 266 days.", "The three days on a time line. The question mark is the weekday that we look for.", (-.2, 11.2, -1.6, 2.1), width=460)
f.seg((0, 0), (11, 0))
for x in (0, 3.65, 7.31, 11): f.seg((x, -.18), (x, .18))
for x, t in ((1.8, "year N − 1"), (5.5, "year N"), (9.15, "year N + 1")): put(f, (x, -1.25), t, 14)
D = (1.0, 6.65, 9.31)
for x, n, w in zip(D, (100, 300, 200), ("?", "Tue", "Tue")): f.dot((x, 0)); put(f, (x, -.55), str(n), 13); put(f, (x, .55), w, 14)
for a, b, t in ((D[0], D[1], "565 days"), (D[1], D[2], "266 days")):
    f.seg((a + .08, 1.1), (b - .08, 1.1), "key"); f.seg((a + .08, .95), (a + .08, 1.25), "key"); f.seg((b - .08, .95), (b - .08, 1.25), "key"); put(f, ((a + b) / 2, 1.6), t, 14)
keep(f)
done()
