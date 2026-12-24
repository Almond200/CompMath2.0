#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.2 (Inclusion and Exclusion): three sets with each region marked by the number
of sets that contain it. The script asserts that each marked number is the number of circles around its label.
Output: js/data/curriculum/combinatorics-2/c2.02-figures.js.

usage: python3 tools/curriculum/figures/c2_02.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.2"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.02-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

r = 1.55
C = {"A": (-0.85, 0.5), "B": (0.85, 0.5), "C": (0.0, -0.95)}
f = Fig("venn", "Three overlapping circles labeled A, B and C. Each of the seven regions carries the number of circles that contain it: 1 in the three outer regions, 2 in the three regions shared by exactly two circles, and 3 in the center",
        "Each region is marked with the number $k$ of the sets $A$, $B$, $C$ that contain it. An element in a region marked $k$ is counted $k$ times in $|A|+|B|+|C|$, $\\binom k2$ times in the pairwise intersections and $\\binom k3$ times in $|A\\cap B\\cap C|$.",
        (-2.7, 2.7, -2.75, 2.35), width=340)
for name, c in C.items(): f.circle(c, r)
def inside(p): return sum(1 for c in C.values() if dist(p, c) < r - 1e-9)
labels = [((-1.45, 0.85), 1), ((1.45, 0.85), 1), ((0.0, -1.85), 1),
          ((0.0, 1.05), 2), ((-0.78, -0.45), 2), ((0.78, -0.45), 2), ((0.0, 0.05), 3)]
for p, k in labels:
    assert inside(p) == k, (p, k)
    x, y = f.X(p); f.free(x, y + 7, str(k))
for name, p in (("A", (-2.35, 1.75)), ("B", (2.35, 1.75)), ("C", (1.55, -2.35))):
    assert inside(p) == 0
    x, y = f.X(p); f.free(x, y + 8, name, size=POINT_SIZE, italic=True)
keep(f)

# ---- Added in the diagram pass (2026-12-13): boards for the placements of C2.2.4 ----
import itertools
def rect(f, x0, y0, x1, y1, role="given", fill=None):
    if fill: f.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], fill)
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)
def cell(n, i, j):
    """The square in row i (from the top) and column j (from the left), 1-based, of an n x n board: its lower left corner."""
    return (j - 1, n - i)
def ctr(n, i, j): x, y = cell(n, i, j); return (x + 0.5, y + 0.5)

# board-diagonal (2014 CHMMC Individual 12): the 5 x 5 board without its main diagonal, one placement.
n = 5
sigma = {1: 2, 2: 1, 3: 4, 4: 5, 5: 3}
assert sorted(sigma.values()) == [1, 2, 3, 4, 5] and all(sigma[i] != i for i in sigma)
D = [1, 0]
for k in range(2, 6): D.append((k - 1) * (D[-1] + D[-2]))
assert D[5] == 44 == sum(all(p[i] != i for i in range(5)) for p in itertools.permutations(range(5)))
f = Fig("board-diagonal", "A 5 by 5 board whose five squares on the main diagonal, from the top left to the bottom right, are missing and crossed out. Five pieces stand one in each row and each column, all off the diagonal: in rows 1 to 5 they are in columns 2, 1, 4, 5 and 3",
        "The board without its diagonal and one placement of the pieces. Row $i$ holds its piece in column $\\sigma(i)$ with $\\sigma=2,1,4,5,3$, and $\\sigma(i)\\ne i$ for every $i$.",
        (-0.3, 5.3, -0.3, 5.3), width=250)
for i in range(1, n + 1):
    x, y = cell(n, i, i); f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff2")
    f.seg((x + 0.2, y + 0.2), (x + 0.8, y + 0.8), "key2"); f.seg((x + 0.2, y + 0.8), (x + 0.8, y + 0.2), "key2")
for k in range(n + 1): f.seg((k, 0), (k, n)); f.seg((0, k), (n, k))
for i, j in sigma.items(): f.dot(ctr(n, i, j), r=9)
keep(f)

# menage-board (C2.2 Challenge): the twelve forbidden squares (i, i) and (i, i+1) and the ring they form.
n = 6
ring = []
for i in range(1, n + 1): ring += [(i, i), (i, i % n + 1)]
assert len(set(ring)) == 12
for k in range(12):   # neighbors in the ring share a row or a column, and no other two do
    for l in range(k + 1, 12):
        a, b = ring[k], ring[l]
        assert (a[0] == b[0] or a[1] == b[1]) == ((l - k) % 12 in (1, 11))
import math
rk = [math.comb(12 - j, j) + (math.comb(11 - j, j - 1) if j else 0) for j in range(7)]
assert rk == [1, 12, 54, 112, 105, 36, 2] and sum((-1) ** j * rk[j] * math.factorial(6 - j) for j in range(7)) == 80
f = Fig("menage-board", "A 6 by 6 board with rows for people 1 to 6 from the top and columns for seats 1 to 6 from the left. Twelve squares are forbidden and shaded: the diagonal squares (i, i) and the squares (i, i+1) just right of them, with (6, 1) at the bottom left. A closed path in the book's color visits the twelve forbidden squares in the order (1,1), (1,2), (2,2), (2,3) and so on to (6,6), (6,1) and back to (1,1); two forbidden squares share a row or a column exactly when they are next to each other on this path",
        "The twelve forbidden squares, rows for people and columns for seats. Two of them share a row or a column exactly when they are neighbors on the ring drawn through them.",
        (-0.9, 6.3, -0.3, 6.9), width=300)
for (i, j) in ring:
    x, y = cell(n, i, j); f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff" if i == j else "ff2")
for k in range(n + 1): f.seg((k, 0), (k, n)); f.seg((0, k), (n, k))
pts = [ctr(n, i, j) for i, j in ring]
f.curve(pts + [pts[0]], "key")
for p_ in pts: f.dot(p_, r=4)
for k in range(1, n + 1):
    x, y = f.X((k - 0.5, n)); f.free(x, y - 8, str(k), size=15)
    x, y = f.X((-0.55, n - k + 0.5)); f.free(x - 8, y + 5, str(k), size=15)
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
P = {}; tg = []; key = []
P = {f"~{i}": deg(90 - 45 * i) for i in range(8)}
keep(draw("p-cmimc22", "Eight seats on a circle; two pairs of neighboring seats are joined, where the dishes are exchanged", "One placement: neighbors who are joined exchange their dishes, and the others keep theirs.", P, circ=[(O, 1, g)], key="~0-~1 ~4-~5", names={f"~{i}": str(i + 1) for i in range(8)}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c2_02.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
