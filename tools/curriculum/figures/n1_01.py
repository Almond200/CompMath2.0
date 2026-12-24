#!/usr/bin/env python3
"""Figures for number-theory-1/N1.1 (Integers, Divisibility and Parity): sheets of a magazine, windows of three, pairs of dots, nines, groups, a block of twelve, multiples left of zero, switches; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_01.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.1", "number-theory-1")
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
T = lambda v: str(v).replace("-", "−")
def box(f, x, y, w, h, s="given"): polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)

# opening: three sheets, front and back
P = [1, 17, 43]; assert all(p % 2 for p in P) and [2 * p + 1 for p in P] == [3, 35, 87]
f = Fig("sheet", "Three loose sheets; on the front they show the page numbers 1, 17 and 43, and on the back 2, 18 and 44", "Each sheet has an odd page in front and the next page behind it.", (-.3, 13.6, -1, 3.4), width=430)
for i, p in enumerate(P):
    x = 5 * i
    f.poly([(x + .9, .8), (x + 2.7, .8), (x + 2.7, 3.2), (x + .9, 3.2)], "ff2"); box(f, x + .9, .8, 1.8, 2.4, "aux")
    f.poly([(x, 0), (x + 1.8, 0), (x + 1.8, 2.4), (x, 2.4)], "ff"); box(f, x, 0, 1.8, 2.4)
    put(f, (x + .9, 1.2), str(p)); put(f, (x + 2.25, 2.78), str(p + 1)); put(f, (x + 1.3, -.6), f"{p} + {p + 1} = {2 * p + 1}")
keep(f)

# windows of three neighbors
f = Fig("steps", "The numbers 5 to 14 in a row, the multiples of three 6, 9 and 12 marked; three brackets, each around three neighboring numbers, contain one marked number each", "Each bracket holds three neighbors and exactly one multiple of $3$.", (4.3, 14.7, -1.7, 1.0), width=420)
for k in range(5, 15):
    if k % 3 == 0: f.poly([(k - .42, -.42), (k + .42, -.42), (k + .42, .42), (k - .42, .42)], "ff"); box(f, k - .42, -.42, .84, .84, "key")
    put(f, (k, 0), str(k))
for a in (5, 8, 12):
    assert sum(k % 3 == 0 for k in range(a, a + 3)) == 1
    path(f, [(a - .4, -.7), (a - .4, -1.1), (a + 2.4, -1.1), (a + 2.4, -.7)], "key2")
keep(f)

# parity: pairs of dots
f = Fig("par", "Dots in two rows; 7 dots form three pairs and one single dot, 5 dots form two pairs and one single dot; together the 12 dots form six pairs", "The two single dots form a new pair: odd plus odd is even.", (-.8, 13.6, -1.3, 1.6), width=430)
def dots(x, n):
    for i in range(n): (disk(f, (x + .8 * (i // 2), .8 * (1 - i % 2)), .24) if n % 2 and i == n - 1 or n == 12 and i > 9 else f.dot((x + .8 * (i // 2), .8 * (1 - i % 2)), 5))
dots(0, 7); dots(4.2, 5); dots(8.6, 12); assert (7 + 5) % 2 == 0
put(f, (3.3, .4), "+"); put(f, (6.9, .4), "="); put(f, (1.2, -.8), "7"); put(f, (5, -.8), "5"); put(f, (10.6, -.8), "12"); keep(f)

# digit sum of 234
A = [2, 3, 4]; assert 234 == 2 * 99 + 3 * 9 + sum(A)
f = Fig("nines", "The number 234 as 2 hundreds, 3 tens and 4 ones; each hundred is split into 99 and 1, each ten into 9 and 1", "$234=2\\cdot99+3\\cdot9+(2+3+4)$", (-.2, 11.3, -.4, 2.9), width=420)
x = 0
for k in range(2): box(f, x, 0, 2, 2); f.poly([(x + 1.6, 0), (x + 2, 0), (x + 2, .4), (x + 1.6, .4)], "ff"); box(f, x + 1.6, 0, .4, .4, "key"); put(f, (x + .85, 1.1), "99"); x += 2.4
x += .3
for k in range(3): box(f, x, 0, .7, 2); f.poly([(x, 0), (x + .7, 0), (x + .7, .4), (x, .4)], "ff"); box(f, x, 0, .7, .4, "key"); put(f, (x + .35, 1.2), "9"); x += 1.1
x += .4
for k in range(4): f.poly([(x, 0), (x + .4, 0), (x + .4, .4), (x, .4)], "ff"); box(f, x, 0, .4, .4, "key"); x += .65
put(f, (2.2, 2.5), "2 hundreds"); put(f, (6.5, 2.5), "3 tens"); put(f, (9.75, 2.5), "4 ones"); keep(f)

# groups of five, from 10 to 17
M = [k for k in range(1, 18) if k % 5 == 0]; assert M == [5, 10, 15] and 17 // 5 - 9 // 5 == 2
f = Fig("groups", "The numbers 1 to 17 in a row, in groups of five that end at 5, 10 and 15; the numbers 16 and 17 form no full group; a bracket marks the range from 10 to 17", "Three full groups up to $17$. From $10$ to $17$ we take away only the group up to $9$, that is $\\lfloor\\frac95\\rfloor=1$.", (.2, 17.8, -1.6, 1.5), width=520)
for k in range(1, 18):
    if k in M: f.poly([(k - .45, -.45), (k + .45, -.45), (k + .45, .45), (k - .45, .45)], "ff")
    box(f, k - .45, -.45, .9, .9, "key" if k in M else "aux"); put(f, (k, 0), str(k), 12)
for g in range(3): path(f, [(5 * g + .6, .75), (5 * g + .6, 1.1), (5 * g + 5.4, 1.1), (5 * g + 5.4, .75)])
path(f, [(9.6, -.75), (9.6, -1.1), (17.4, -1.1), (17.4, -.75)], "key2"); keep(f)

# multiples of 3 and 4 up to 12
f = Fig("block", "The numbers 1 to 12 in a row; the row above marks the multiples of three 3, 6, 9, 12, the row below marks the multiples of four 4, 8, 12; only 12 is marked twice", "Multiples of $3$ above, multiples of $4$ below. Only $12$ is marked twice.", (-1.9, 12.7, -1.5, 1.5), width=500)
for k in range(1, 13):
    put(f, (k, 0), str(k)); box(f, k - .45, -.45, .9, .9, "aux")
    if k % 3 == 0: disk(f, (k, .9), .2)
    if k % 4 == 0: disk(f, (k, -.9), .2, "key2", "ff2")
assert [k for k in range(1, 13) if k % 12 == 0] == [k for k in range(1, 13) if k % 3 == 0 and k % 4 == 0] == [12]
put(f, (-.9, .9), "by 3"); put(f, (-.9, -.9), "by 4"); keep(f)

# multiples of 6 on the whole line
f = Fig("line", "A number line from −20 to 20 with the multiples of six −18, −12, −6, 0, 6, 12 and 18 marked", "The multiples of $6$ go on in both directions, and $0$ is one of them.", (-21, 21, -4, 2), width=430)
f.arrow((-20.5, 0), (20.5, 0), "given", 7)
for k in range(-20, 21):
    if k % 6: f.seg((k, -.35), (k, .35), "aux")
    else: f.dot((k, 0), 5); put(f, (k, -2.3), T(k))
keep(f)

# switches of the twelve bulbs
C = [sum(k % d == 0 for d in (2, 3, 4)) for k in range(1, 13)]; assert C == [0, 1, 1, 2, 0, 2, 0, 2, 1, 1, 0, 3] and sum(c % 2 for c in C) == 5
f = Fig("bulbs", "Twelve bulbs with the numbers 1 to 12 and below them the number of flips 0, 1, 1, 2, 0, 2, 0, 2, 1, 1, 0, 3; the bulbs with an odd number are filled", "Below each bulb is the number of flips.", (-1.6, 12.7, -1.6, .8), width=430)
for k, c in enumerate(C, 1):
    if c % 2: f.poly([ray((k, 0), 10 * j, .42) for j in range(36)], "ff")
    f.circle((k, 0), .42, "key" if c % 2 else "given"); put(f, (k, 0), str(k), 12); put(f, (k, -1.1), str(c))
put(f, (-.7, -1.1), "flips"); keep(f)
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
V = [(x, y) for x in range(-5, 6) for y in range(-5, 6) if x * x + y * y == 25]; assert len(V) == 12
keep(draw("ch-22c", "The circle with radius 5 around the origin and the 12 lattice points on it, such as (3,4), (4,3) and (5,0)", "The $12$ points after the first hop. The largest value of $x+y$ is $7$.", {f"~{i}": p for i, p in enumerate(V)}, circ=[(O, 5, "aux")], key=" ".join(f"o-~{V.index(q)}" for q in ()), names={f"~{i}": "" for i in range(12)}, axes=(-6, 6.6, -6, 6.6), tags=[((3, 4), "(3, 4)", 45), ((4, 3), "(4, 3)", 20)]))
# ---- end of the figure pass ----
done()
