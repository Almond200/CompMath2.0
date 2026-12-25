#!/usr/bin/env python3
"""Figures for combinatorics-1/C1.3 (Restricted Arrangements and Distributions): the 24 orders of four friends, gaps,
a round table, bracelets, ten numbered chairs, stars and bars, two bad sets, a grid with a point, a 3 by 3 grid, a table
as a 2 by 5 board and nine rooks with a pawn. Each figure asserts what it shows.

usage: python3 tools/curriculum/figures/c1_03.py [--check]
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("C1.3", "combinatorics-1")
def rect(f, x0, y0, x1, y1, role="given"): polygon(f, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], role)
def cell(f, x, y, w=1.0, h=1.0, fill=None, role="given"):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    rect(f, x, y, x + w, y + h, role)
def disk(f, p, r, role="given", fill=None):
    if fill: f.poly([ray(p, 10 * j, r) for j in range(36)], fill)
    f.circle(p, r, role)

# opening: the 24 orders, those with A and B side by side shaded
O = ["".join(p) for p in itertools.permutations("ABCD")]
good = [w for w in O if abs(w.index("A") - w.index("B")) == 1]
assert len(O) == 24 and len(good) == 12
f = Fig("rows", "All 24 orders of A, B, C, D in four columns of six; the 12 orders with A next to B are shaded",
        "All $24$ orders of Ana, Ben, Cal and Dan. In the shaded ones A and B are neighbors.", (-0.2, 9.4, -0.2, 6.2), width=400)
for i, w in enumerate(O):
    c, r = divmod(i, 6); x, y = 2.4 * c, 5 - r
    cell(f, x, y + .06, 2.0, .86, "ff" if w in good else None); put(f, (x + 1, y + .49), w, 15)
keep(f)

# C1.3.1: five objects and their six gaps
f = Fig("gaps", "Five circles in a row; short arrows point to the six gaps in front of, between and behind them, numbered 1 to 6",
        "Five objects make $6$ gaps, with both ends. Each new object goes into its own gap.", (-1.4, 10.4, -1.7, 1.0), width=420)
for i in range(5): disk(f, (1 + 1.75 * i, 0), .42, "given", "ff")
for i in range(6):
    x = .125 + 1.75 * i; f.arrow((x, -1.0), (x, -.15), "key"); put(f, (x, -1.35), str(i + 1), 14)
keep(f)

# C1.3.2: one table, six rows
names = "ABCDEF"
rows = [names[i:] + names[:i] for i in range(6)]; assert len(set(rows)) == 6
f = Fig("ring", "A round table with A, B, C, D, E, F clockwise; beside it the six rows ABCDEF, BCDEFA, CDEFAB, DEFABC, EFABCD, FABCDE",
        "One seating around the table, and the six rows we get by starting at each person and reading clockwise.", (-2.6, 6.6, -2.4, 2.4), width=400)
f.circle((0, 0), 1.35, "given")
for i, a in enumerate(names):
    p = ray((0, 0), 90 - 60 * i, 1.9); disk(f, p, .34, "given", "ff" if i == 0 else None); put(f, p, a, 14)
for i, w in enumerate(rows): put(f, (4.9, 1.9 - .76 * i), " ".join(w), 15)
keep(f)

# the four bracelets with two red and seven purple beads
def canon(s): return min(min(t[i:] + t[:i] for i in range(9)) for t in (s, s[::-1]))
B = {canon("".join("R" if i in c else "P" for i in range(9))) for c in itertools.combinations(range(9), 2)}
assert len(B) == 4
f = Fig("beads", "Four rings of nine beads; the two red beads have 0, 1, 2 and 3 other beads between them on the shorter side",
        "The four bracelets. The two shaded beads are red. They split the other seven as $0+7$, $1+6$, $2+5$ and $3+4$.", (-1.5, 11.1, -1.9, 1.5), width=430)
for k in range(4):
    c = (3.2 * k, 0)
    for i in range(9): disk(f, ray(c, 90 - 40 * i, 1.0), .24, "given", "ff" if i in (0, k + 1) else None)
    put(f, (c[0], -1.65), f"{k} + {7 - k}", 14)
keep(f)

# ten numbered chairs: the man on chair 1
f = Fig("ten", "Ten chairs around a table numbered 1 to 10 clockwise; chair 1 is marked M; dashed lines lead to the chairs 2, 10 and 6, solid lines to the chairs 4 and 8",
        "A man sits on chair $1$. His wife cannot sit on $2$, $10$ or $6$ (dashed). Chairs $4$ and $8$ remain.", (-3.3, 3.3, -3.2, 3.3), width=290)
T = [ray((0, 0), 90 - 36 * i, 2.5) for i in range(10)]
f.circle((0, 0), 1.9, "aux")
for j in (1, 9, 5): f.seg(T[0], T[j], "aux")
for j in (3, 7): f.seg(T[0], T[j], "key")
for i, p in enumerate(T): f.dot(p); put(f, ray((0, 0), 90 - 36 * i, 2.95), str(i + 1), 15)
keep(f)

# C1.3.3: 2 + 0 + 3 and 1 + 3 + 1 as stars and bars
def bars(f, y, parts):
    x = 0
    for k, n in enumerate(parts):
        for _ in range(n): f.dot((x + .5, y)); x += 1
        if k < len(parts) - 1: f.seg((x + .5, y - .5), (x + .5, y + .5), "key"); x += 1
    put(f, (x + 1.9, y), "(" + ", ".join(map(str, parts)) + ")", 15)
D = [p for p in itertools.product(range(6), repeat=3) if sum(p) == 5]; assert len(D) == 21 == math.comb(7, 2)
f = Fig("bars", "Three rows of five stars and two bars: two stars, bar, three stars, bar, no star; one star, bar, three stars, bar, one star; no star, bar, bar, five stars, next to the lists (2, 3, 0), (1, 3, 1), (0, 0, 5)",
        "Three of the $21$ rows of $5$ stars (dots) and $2$ bars, with the lists they stand for.", (-0.2, 10.6, -0.8, 4.0), width=390)
for y, p in ((3.2, (2, 3, 0)), (1.6, (1, 3, 1)), (0, (0, 0, 5))): assert p in D; bars(f, y, p)
keep(f)

# C1.3.4: two bad sets, the numbers from 1 to 30
A = {n for n in range(1, 31) if n % 2 == 0}; F5 = {n for n in range(1, 31) if n % 5 == 0}
assert (len(A), len(F5), len(A & F5), 30 - len(A | F5)) == (15, 6, 3, 12)
f = Fig("twice", "A rectangle with two overlapping circles, the multiples of 2 and the multiples of 5; the pieces hold 12, 3 and 3 numbers, and 12 numbers lie outside",
        "The numbers from $1$ to $30$. The $3$ numbers in the shaded part belong to both circles, so they are taken away twice.", (-4.6, 4.6, -3.0, 3.0), width=380)
rect(f, -4.4, -2.8, 4.4, 2.8)
h = math.sqrt(3); a1 = [ray((-1, 0), t, 2) for t in range(-60, 61, 10)]; a2 = [ray((1, 0), t, 2) for t in range(120, 241, 10)]
f.poly(a1 + a2, "ff"); f.circle((-1, 0), 2, "key"); f.circle((1, 0), 2, "key2")
put(f, (-2, 0), "12", 17); put(f, (0, 0), "3", 17); put(f, (2, 0), "3", 17); put(f, (3.7, -2.2), "12", 17)
put(f, (-2.9, 2.25), "multiples of 2", 14); put(f, (2.9, 2.25), "multiples of 5", 14)
keep(f)

# the grid of 2018 BMT Discrete 3
f = Fig("hole", "A 9 by 9 grid of points with the point (4,4) marked; a rectangle with corners (2,1) and (7,6) has the point in its interior",
        "A rectangle has $(4,4)$ inside when its left side is on one of the $4$ lines to the left, its right side on one of the $4$ to the right, and so on.", (-0.6, 8.6, -0.6, 8.6), width=280)
f.poly([(2, 1), (7, 1), (7, 6), (2, 6)], "ff"); rect(f, 2, 1, 7, 6, "key")
f.seg((4, -.4), (4, 8.4), "aux"); f.seg((-.4, 4), (8.4, 4), "aux")
for x in range(9):
    for y in range(9): f.circle((x, y), .05, "given")
f.dot((4, 4))
keep(f)

# C1.3.5: a 3 by 3 grid with corners marked
f = Fig("nine", "A 3 by 3 grid; the corner cells are marked c, the cells in the middle of the sides s, and the center cell m; the corner cells are shaded",
        "The four corners (c), the four side cells (s) and the center (m).", (-0.2, 3.2, -0.2, 3.2), width=190)
for x in range(3):
    for y in range(3):
        k = (x != 1) + (y != 1); cell(f, x, y, fill="ff" if k == 2 else None); put(f, (x + .5, y + .5), "msc"[k], 17)
keep(f)

# the table of five couples as a board
def tilings(free):
    if not free: return 1
    x, y = min(free); return sum(tilings(free - {(x, y), q}) for q in ((x + 1, y), (x, y + 1)) if q in free)
assert tilings({(x, y) for x in range(5) for y in range(2)}) == 8
f = Fig("long", "A board with two rows and five columns; one upright domino, then a pair of lying dominoes, then a second pair of lying dominoes",
        "One of the $8$ ways to cover the ten seats: an upright domino and two pairs of lying ones.", (-0.2, 5.2, -0.2, 2.2), width=300)
for x in range(5):
    for y in range(2): cell(f, x, y, role="aux")
for x, y, w, h_ in ((0, 0, 1, 2), (1, 0, 2, 1), (1, 1, 2, 1), (3, 0, 2, 1), (3, 1, 2, 1)):
    f.poly([(x + .12, y + .12), (x + w - .12, y + .12), (x + w - .12, y + h_ - .12), (x + .12, y + h_ - .12)], "ff"); rect(f, x + .12, y + .12, x + w - .12, y + h_ - .12, "key")
keep(f)

# nine rooks and a pawn on column 3, row 4
pawn = (3, 4); R9 = [(1, 4), (6, 4), (3, 2), (3, 7), (2, 1), (4, 3), (5, 5), (7, 6), (8, 8)]
def clash(p, q):
    if p[0] == q[0]: return not (p[0] == pawn[0] and (p[1] - pawn[1]) * (q[1] - pawn[1]) < 0)
    if p[1] == q[1]: return not (p[1] == pawn[1] and (p[0] - pawn[0]) * (q[0] - pawn[0]) < 0)
    return False
assert len(set(R9)) == 9 and not any(clash(p, q) for p, q in itertools.combinations(R9, 2))
f = Fig("rook", "An 8 by 8 board with a pawn on column 3, row 4; the row and the column of the pawn are shaded; two rooks stand in that row, two in that column, and five on other squares",
        "Nine rooks (R) that do not attack each other. The pawn (P) separates the two rooks in its row and the two in its column.", (-0.2, 8.2, -0.2, 8.2), width=290)
for x in range(1, 9):
    for y in range(1, 9): cell(f, x - 1, y - 1, fill="ff" if x == 3 or y == 4 else None)
for x, y in R9: put(f, (x - .5, y - .5), "R", 16)
put(f, (2.5, 3.5), "P", 16)
keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def ring(name, title, cap, rs, r=1, gap=1.2, text=(), w=None):
    P, giv, circ, tg = {}, "", [], []
    for i, lab in enumerate(rs):
        c = (i * (2 * r + gap), 0.0); circ.append((c, r, g))
        for k, x in enumerate(lab): P[f"~{i}{k}"] = add(c, mul(deg(90 - 360 * k / len(lab)), r)); tg.append((P[f"~{i}{k}"], str(x), 90 - 360 * k / len(lab)))
    return draw(name, title, cap, P, circ=circ, names={k: "" for k in P}, tags=tg, text=text, width=w)
from itertools import permutations
def sums(q): n = len(q); return {sum(q[(i + j) % n] for j in range(l)) for i in range(n) for l in range(1, n + 1)}
bad = {min(min(p[i:] + p[:i] for i in range(5)), min(p[::-1][i:] + p[::-1][:i] for i in range(5))) for p in permutations(range(1, 6)) if sums(p) != set(range(1, 16))}
bad = sorted(bad); assert len(bad) == 2
keep(draw("b-14", "Two circles with the numbers 1 to 5 in the two bad orders", "The two bad arrangements.", {f"~{i}{k}": add((3.4 * i, 0), deg(90 - 72 * k)) for i in range(2) for k in range(5)},
          circ=[((3.4 * i, 0.0), 1, g) for i in range(2)], names={f"~{i}{k}": "" for i in range(2) for k in range(5)}, tags=[(add((3.4 * i, 0), deg(90 - 72 * k)), str(bad[i][k]), 90 - 72 * k) for i in range(2) for k in range(5)],
          text=[((3.4 * i, 0), "no " + " or ".join(str(v) for v in range(1, 9) if v not in sums(bad[i]))) for i in range(2)]))
def hexes(n, d=3.2, k=6): return {f"~{i}{j}": add((d * i, 0), deg(90 - 360 * j / k)) for i in range(n) for j in range(k)}
P = hexes(2); H = " ".join("-".join(f"~{i}{j}" for j in (0, 1, 2, 3, 4, 5, 0)) for i in range(2))
keep(draw("b-15", "Two regular hexagons; in the first two opposite vertices are left out, in the second three vertices, every second one", "Vertices that are not in $S$ are marked with a ring. No two of them are neighbors.", P, given=H,
          names={k: "" for k in P}, circ=[(P[k], .16, "key") for k in ("~00", "~03", "~10", "~12", "~14")]))
P = {f"~{j}": deg(90 - 60 * j) for j in range(6)}; lab = [6, 1, 4, 2, 5, 3]
assert all(lab[j] > max(lab[j - 1], lab[(j + 1) % 6]) for j in (0, 2, 4))
keep(draw("b-22", "A regular hexagon with 6, 1, 4, 2, 5, 3 around it; the numbers 6, 4 and 5 at every second vertex are ringed", "One arrangement. The three peaks are ringed.", P, given="-".join(f"~{j}" for j in (0, 1, 2, 3, 4, 5, 0)),
          names={k: "" for k in P}, circ=[(P[f"~{j}"], .13, "key") for j in (0, 2, 4)], tags=[(add(P[f"~{j}"], mul(deg(90 - 60 * j), .12 * (j % 2 == 0))), str(lab[j]), 90 - 60 * j) for j in range(6)]))
keep(board("d-19", "A grid with two rows and three columns; the upper middle piece M and its three neighbors, left, right and below, are shaded", "The middle piece $M$ and its three neighbors.", dict(w=3, h=2, fill=[(1, 1)], fill2=[(0, 1), (2, 1), (1, 0)], text={(1, 1): "_M"}), k=52))
P = {f"~{j}": deg(90 - 40 * j) for j in range(9)}
keep(draw("ch-11", "A regular nonagon with vertices 1 to 9. The triangle through vertices 1, 4, 7 is drawn, and the triangle through 2, 5, 8", "Vertices three apart have equal remainders.", P, given="-".join(f"~{j}" for j in list(range(9)) + [0]),
          key="~0-~3-~6-~0", key2="~1-~4-~7-~1", names={f"~{j}": str(j + 1) for j in range(9)}))
# ---- end of the figure pass ----
done()
