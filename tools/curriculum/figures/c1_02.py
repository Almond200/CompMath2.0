#!/usr/bin/env python3
"""Figures for combinatorics-1/C1.2 (Permutations and Combinations): a tree of orders, the ordered pairs grouped by
set, a dodecagon, lines of a grid, a cube, circles meeting in pairs, a car, the words of AABC, a tree of pairings,
ten people on a circle, segments between two parallel lines and four committees. Each figure asserts what it shows.

usage: python3 tools/curriculum/figures/c1_02.py [--check]
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("C1.2", "combinatorics-1")
def rect(f, x0, y0, x1, y1, role="given"): polygon(f, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], role)
def cell(f, x, y, w=1.0, h=1.0, fill=None, role="given"):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    rect(f, x, y, x + w, y + h, role)

# opening: the tree of orders of A, B, C
orders = list(itertools.permutations("ABC"))
assert len(orders) == 6
f = Fig("tree", "A tree with three levels: the first person in line is A, B or C; each first person has two branches for the second, and then one for the third; the six paths end at ABC, ACB, BAC, BCA, CAB, CBA",
        r"Each path from the top is one order. The first place has $3$ choices, the second $2$, the third $1$: $3\cdot2\cdot1=6$ orders.", (-0.6, 11.6, -1.2, 6.6), width=420)
top = (5.5, 6)
f.dot(top)
for i, a in enumerate("ABC"):
    p1 = (1.5 + 4 * i, 4)
    f.seg(top, p1); f.dot(p1); put(f, (p1[0] + (.45 if i == 2 else -.45), p1[1] + .3), a, 16)
    rest = [x for x in "ABC" if x != a]
    for j, b in enumerate(rest):
        p2 = (p1[0] - 1 + 2 * j, 2)
        f.seg(p1, p2); f.dot(p2); put(f, (p2[0] + (.4 if j else -.4), p2[1] + .25), b, 16)
        c = [x for x in rest if x != b][0]
        p3 = (p2[0], 0.6)
        f.seg(p2, p3); f.dot(p3)
        put(f, (p3[0], -.4), a + b + c, 15)
keep(f)

# C1.2.2: the 12 ordered pairs from {A,B,C,D}, grouped by the set they form
pairs = list(itertools.permutations("ABCD", 2))
sets = sorted({frozenset(p) for p in pairs}, key=lambda s: sorted(s))
assert len(pairs) == 12 and len(sets) == 6 and all(sum(1 for p in pairs if frozenset(p) == s) == 2 for s in sets)
f = Fig("pairs", "Six columns, one for each set of two of A, B, C, D; under each set its two orders, for example AB and BA under the set {A, B}",
        "The $12$ ordered pairs, grouped by the set they form. Every set appears exactly twice, so there are $12/2=6$ sets.", (-0.2, 12.2, -0.3, 3.5), width=430)
for i, s in enumerate(sets):
    a, b = sorted(s)
    cell(f, 2 * i, 2, 2, 1.2, "ff")
    put(f, (2 * i + 1, 2.6), "{" + a + "," + b + "}", 15)
    cell(f, 2 * i, 1, 2, 1); put(f, (2 * i + 1, 1.5), a + b, 15)
    cell(f, 2 * i, 0, 2, 1); put(f, (2 * i + 1, 0.5), b + a, 15)
keep(f)

# C1.2.2: a regular dodecagon with the 9 diagonals from one vertex
n = 12
V = [ray((0, 0), 90 + 360 * k / n, 4) for k in range(n)]
diag = [k for k in range(n) if k not in (0, 1, n - 1)]
assert len(diag) == n - 3 and n * (n - 3) // 2 == 54
f = Fig("dodec", "A regular 12-sided polygon with the 9 diagonals from its top vertex drawn",
        "From one vertex of a $12$-gon, $12-3=9$ diagonals start: every vertex except itself and its two neighbors.", (-4.8, 4.8, -4.6, 4.9), width=300)
polygon(f, V)
for k in diag: f.seg(V[0], V[k], "key")
for p in V: f.dot(p)
keep(f)

# C1.2.2: a 5 by 5 board, two vertical and two horizontal lines chosen
f = Fig("grid", "A 5 by 5 board drawn with 6 vertical and 6 horizontal lines; two vertical lines and two horizontal lines are drawn thick, and the rectangle they enclose is shaded",
        "A rectangle on the board is fixed by its left and right sides, $2$ of the $6$ vertical lines, and its top and bottom, $2$ of the $6$ horizontal lines.", (-0.5, 5.5, -0.5, 5.5), width=260)
f.poly([(1, 1), (4, 1), (4, 3), (1, 3)], "ff")
for k in range(6):
    f.seg((k, 0), (k, 5), "key" if k in (1, 4) else "given")
    f.seg((0, k), (5, k), "key2" if k in (1, 3) else "given")
assert math.comb(6, 2) ** 2 == 225
keep(f)

# C1.2.2: a cube, 8 vertices
cube = [(x + .45 * z * 2, y + .35 * z * 2) for z in (0, 1) for y in (0, 2) for x in (0, 2)]
E = [(i, j) for i, j in itertools.combinations(range(8), 2) if bin(i ^ j).count("1") == 1]
assert len(E) == 12 and math.comb(8, 2) == 28
f = Fig("cube", "A cube drawn in perspective with its 8 vertices marked",
        "A cube has $8$ vertices. Any two of them are the ends of one segment.", (-0.4, 3.4, -0.4, 3.2), width=220)
for i, j in E: f.seg(cube[i], cube[j])
for p in cube: f.dot(p)
keep(f)

# C1.2.2: three circles, each two meeting in two points
cs = [((0, 0), 2.0), ((2.2, 0), 2.0), ((1.1, 1.9), 2.0)]
pts = []
for (c1, r1), (c2, r2) in itertools.combinations(cs, 2):
    d = math.dist(c1, c2); a = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = math.sqrt(r1 * r1 - a * a)
    m = (c1[0] + a * (c2[0] - c1[0]) / d, c1[1] + a * (c2[1] - c1[1]) / d)
    for s in (1, -1): pts.append((m[0] + s * h * (c2[1] - c1[1]) / d, m[1] - s * h * (c2[0] - c1[0]) / d))
assert len({(round(x, 6), round(y, 6)) for x, y in pts}) == 6
f = Fig("circles", "Three overlapping circles of equal size; each two of them cross in two points, and the six crossing points are marked",
        "Three circles. Each pair crosses in at most $2$ points, and here all $3$ pairs do, so there are $6$ points.", (-2.4, 4.6, -2.3, 4.2), width=260)
for c, r in cs: f.circle(c, r)
for p in pts: f.dot(p)
keep(f)

# C1.2.1: the car of 2003 AMC 8 16
f = Fig("car", "Four seats seen from above: the driver's seat and the front passenger seat in the front row, two seats in the back row; the driver's seat is shaded",
        "The driver's seat is filled first, because only two people may sit there.", (-0.4, 4.4, -0.4, 4.6), width=200)
for (x, y, name) in [(0.2, 2.4, "driver"), (2.2, 2.4, "front"), (0.2, 0.2, "back"), (2.2, 0.2, "back")]:
    cell(f, x, y, 1.6, 1.6, "ff" if name == "driver" else None)
    put(f, (x + .8, y + .8), name, 14)
rect(f, -0.1, -0.1, 4.1, 4.3, "aux")
keep(f)

# C1.2.3: the twelve words of A, A, B, C grouped by the first letter
words = sorted({"".join(p) for p in itertools.permutations("AABC")})
groups = {c: [w for w in words if w[0] == c] for c in "ABC"}
assert len(words) == 12 and [len(groups[c]) for c in "ABC"] == [6, 3, 3]
f = Fig("aabc", "The twelve words made from A, A, B, C in three columns by first letter: six words start with A, three with B and three with C",
        "The $12$ words of A, A, B, C by their first letter. The groups have $6$, $3$ and $3$ words, because A can be first in twice as many words.", (-0.3, 9.3, -0.4, 7.6), width=330)
for i, c in enumerate("ABC"):
    put(f, (1.5 + 3 * i, 7.1), "first " + c, 14)
    for j, w in enumerate(groups[c]):
        cell(f, 3 * i + .3, 6 - j - .4, 2.4, .9, "ff" if c == "A" else None)
        put(f, (1.5 + 3 * i, 6 - j + .05), w, 15)
keep(f)

# C1.2.6: the pairings of six people, person 1 first
people = range(1, 7)
def pairings(s):
    if not s: return [[]]
    a = s[0]; return [[(a, b)] + r for b in s[1:] for r in pairings([x for x in s[1:] if x != b])]
M = pairings(list(people))
assert len(M) == 15 and len({frozenset(frozenset(p) for p in m) for m in M}) == 15
f = Fig("match", "A tree: person 1 is paired with one of 2, 3, 4, 5, 6; under each choice, the smallest person left is paired with one of the three others, and the last two people form the third pair; the fifteen leaves list the pairings",
        r"Pair person $1$ first ($5$ ways), then the smallest person left ($3$ ways); the last two people form the last pair. So there are $5\cdot3\cdot1=15$ pairings.", (-0.4, 15.4, -1.6, 5.4), width=480)
root = (7.5, 5); f.dot(root)
for i, b in enumerate(range(2, 7)):
    p1 = (1.5 + 3 * i, 3); f.seg(root, p1); f.dot(p1); put(f, (p1[0] + (.65 if i > 2 else -.65), p1[1] + .35), "1" + str(b), 14)
    left = [x for x in people if x not in (1, b)]
    for j, c in enumerate(left[1:]):
        p2 = (p1[0] - 1 + j, 1); f.seg(p1, p2); f.dot(p2)
        rest = [x for x in left if x not in (left[0], c)]
        put(f, (p2[0], .35), str(left[0]) + str(c), 14); put(f, (p2[0], -.35), "".join(map(str, rest)), 14)
keep(f)

# C1.2.6: ten people on a circle, each knows the two neighbors and the person opposite
n = 10
V = [ray((0, 0), 90 - 36 * k, 3) for k in range(n)]
know = {frozenset((k, (k + 1) % n)) for k in range(n)} | {frozenset((k, k + 5)) for k in range(5)}
assert len(know) == 15
f = Fig("ten", "Ten points equally spaced on a circle, numbered 1 to 10; each is joined to its two neighbors and to the point directly across",
        "Each person knows the two neighbors and the person across the circle: $10$ edges around the circle and $5$ across.", (-3.9, 3.9, -3.7, 3.9), width=270)
f.circle((0, 0), 3, "aux")
for e in know:
    a, b = sorted(e); f.seg(V[a], V[b], "key" if b - a == 5 else "given")
for k, p in enumerate(V): f.dot(p); put(f, ray((0, 0), 90 - 36 * k, 3.5), str(k + 1), 14)
keep(f)

# C1.2.5: two points on each of two parallel lines, the two crossing segments
a1, a2, b1, b2 = (1, 3), (4, 3), (0.5, 0), (5, 0)
X = inter(a1, b2, a2, b1)
assert 0 < X[1] < 3
f = Fig("cross", "Two horizontal parallel lines; points a and b on the upper line, points A and B on the lower line; the segments aB and bA cross at one point, while aA and bB do not cross",
        "Two points on each line give exactly one crossing point, of the segments $aB$ and $bA$.", (-0.6, 6.2, -0.8, 3.8), width=300)
f.seg((-0.4, 3), (6, 3), "aux"); f.seg((-0.4, 0), (6, 0), "aux")
f.seg(a1, b1); f.seg(a2, b2); f.seg(a1, b2, "key"); f.seg(a2, b1, "key")
for p, t, d in [(a1, "a", 1), (a2, "b", 1), (b1, "A", -1), (b2, "B", -1)]:
    f.dot(p); put(f, (p[0], p[1] + .4 * d), t, 15, italic=True)
f.dot(X)
keep(f)

# C1.2.5: four committees, each member is a pair of committees
K = [(0, 3), (3.2, 3), (3.2, 0), (0, 0)]
f = Fig("club", "Four committees drawn as the corners of a square, labeled 1 to 4; the six segments joining two corners, the four sides and the two diagonals, stand for the members",
        "Draw each committee as a point and each member as a segment joining the two committees the member belongs to.", (-0.8, 4.0, -0.8, 3.8), width=220)
for i, j in itertools.combinations(range(4), 2): f.seg(K[i], K[j], "key")
for k, p in enumerate(K): f.dot(p); put(f, (p[0] + (-.4 if p[0] == 0 else .4), p[1] + (.35 if p[1] else -.35)), str(k + 1), 15)
assert math.comb(4, 2) == 6
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
P = {"A": (0, 0), "B": (1.3, 0), "C": (2.5, 0), "D": (4, 0), "E": (.6, 1.5), "F": (2.9, 1.8), "G": (2.1, -1.4)}
keep(draw("ex-00p", "Four points A, B, C, D on a line and three points E, F, G off it; a triangle with two corners on the line and one corner off it is drawn", "Four of the points are on a line. A triangle has at most two corners there.", P,
          aux="AD", key="BDEB", at={"B": -120, "D": -60, "A": -100, "C": -90}))
# ---- end of the figure pass ----
done()
