#!/usr/bin/env python3
"""Figures for number-theory-3/N3.5 (Quadratic Residues and Modular Solvability): the lattice-point
proof of quadratic reciprocity for p = 5, q = 7. The rectangle 1 <= x <= 2, 1 <= y <= 3 holds 6 points;
the diagonal from the origin to (p/2, q/2) passes through none of them and splits them into
sum floor(7x/5) = 3 below and sum floor(5y/7) = 3 above. The figure asserts what it shows.
Output: js/data/curriculum/number-theory-3/n3.05-figures.js.

usage: python3 tools/curriculum/figures/n3_05.py [--check]
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-3/N3.5"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-3/n3.05-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# ---- recip: lattice points in the (p-1)/2 by (q-1)/2 rectangle, split by the diagonal y = qx/p ----
p, q = 5, 7
hp, hq = (p - 1) // 2, (q - 1) // 2
pts = [(x, y) for x in range(1, hp + 1) for y in range(1, hq + 1)]
assert len(pts) == hp * hq == 6
assert not any(p * y == q * x for x, y in pts)                       # nothing on the diagonal
below = [(x, y) for x, y in pts if p * y < q * x]
above = [(x, y) for x, y in pts if p * y > q * x]
assert len(below) == sum(q * x // p for x in range(1, hp + 1)) == 3
assert len(above) == sum(p * y // q for y in range(1, hq + 1)) == 3
assert all(q * x // p <= hq for x in range(1, hp + 1))                # each column's floor stays in the rectangle
leg = lambda a, m: 1 if pow(a, (m - 1) // 2, m) == 1 else -1
assert leg(q, p) == (-1) ** len(below) and leg(p, q) == (-1) ** len(above)   # (7/5) = (5/7) = -1
X0, Y0 = p / 2, q / 2
f = Fig("recip", "A rectangle in the first quadrant from the origin to the corner (5/2, 7/2), with the 6 lattice points whose coordinates run from 1 to 2 and from 1 to 3. The diagonal from the origin to the corner passes through no lattice point. The triangle below the diagonal is shaded in one colour and holds 3 points; the triangle above it is shaded in another colour and holds 3 points",
        "Reciprocity for $p=5$, $q=7$. The $2\\cdot3=6$ lattice points of the rectangle avoid the diagonal $5y=7x$. Below it, column $x$ holds $\\lfloor 7x/5\\rfloor$ points: $1+2=3$, so $\\left(\\frac75\\right)=(-1)^3=-1$. Above it, row $y$ holds $\\lfloor 5y/7\\rfloor$ points: $0+1+2=3$, so $\\left(\\frac57\\right)=-1$. The product is $(-1)^{3+3}=1$, as $5\\equiv1\\pmod4$.",
        (-0.9, 3.6, -0.9, 4.6), width=340)
f.poly([(0, 0), (X0, 0), (X0, Y0)])
f.poly([(0, 0), (X0, Y0), (0, Y0)], "ff2")
f.arrow((0, 0), (3.3, 0)); f.arrow((0, 0), (0, 4.3))
f.seg((X0, 0), (X0, Y0)); f.seg((0, Y0), (X0, Y0))
f.seg((0, 0), (X0, Y0), "key")
for pt_ in pts: f.dot(pt_, 3.2)
X, Y = f.X((3.3, -0.4)); f.free(X, Y + 5, "x", size=14, italic=True)
X, Y = f.X((-0.35, 4.3)); f.free(X, Y + 5, "y", size=14, italic=True)
for k in range(1, hp + 1):
    X, Y = f.X((k, -0.4)); f.free(X, Y + 5, str(k), size=12)
for k in range(1, hq + 1):
    X, Y = f.X((-0.35, k)); f.free(X, Y + 5, str(k), size=12)
X, Y = f.X((X0, Y0 + 0.3)); f.free(X, Y + 5, "(5/2, 7/2)", size=12)
keep(f)

# ---- squaring: the units modulo 17 as a tree, each node under its square (2017 HMMT Feb A&NT 10) ----
M = 17
sgn = lambda v: v if v <= M // 2 else v - M                              # signed residue
parent = {sgn(x): sgn(x * x % M) for x in range(1, M)}
levels = [[1], [-1], [4, -4], [2, -2, 8, -8], [6, -6, 7, -7, 5, -5, 3, -3]]
assert sorted(v for L in levels for v in L) == sorted(parent)           # every unit appears once
for j in range(1, len(levels)):
    for v in levels[j]: assert parent[v] in levels[j - 1]              # each node sits under its square
for j in range(len(levels) - 1):
    for v in levels[j]:
        kids = [w for w in parent if parent[w] == v and w != v]
        assert len(kids) == (1 if j == 0 else 2) and all(w in levels[j + 1] for w in kids)  # its other square roots, one level down
QR = {x * x % M for x in range(1, M)}
assert {v % M for v in levels[4]} == set(range(1, M)) - QR             # the leaves are the non-residues
assert parent[1] == 1 and 0 * 0 % M == 0                                # 1 and 0 are fixed
ypos = [6.0, 4.5, 3.0, 1.5, 0.0]
xpos = {}
for i, v in enumerate(levels[4]): xpos[v] = float(i)
for j in (3, 2, 1, 0):
    for v in levels[j]:
        kids = [w for w in levels[j + 1] if parent[w] == v]
        xpos[v] = sum(xpos[w] for w in kids) / len(kids)
lab = lambda v: str(v) if v > 0 else "\u2212" + str(-v)
f = Fig("squaring", "A tree of the 16 units modulo 17. The root 1 is at the top, with the single child minus 1 below it. Below minus 1 are 4 and minus 4. Below 4 are 2 and minus 2; below minus 4 are 8 and minus 8. On the bottom row, 2 has children 6 and minus 6, minus 2 has 7 and minus 7, 8 has 5 and minus 5, and minus 8 has 3 and minus 3. Levels 0 to 4 are labelled on the right",
        r"Squaring modulo $17$: each unit sits under its square, so a node's children are its square roots other than itself. The root $1$ is fixed, and so is $0$, which is not drawn. The eight leaves on level $4$ are the non-residues, which have no square roots.",
        (-0.6, 9.4, -0.6, 6.6), width=480)
for j in range(1, len(levels)):
    for v in levels[j]:
        a, b = (xpos[v], ypos[j]), (xpos[parent[v]], ypos[j - 1])
        f.seg((a[0], a[1] + 0.35), (b[0] + (a[0] - b[0]) * 0.2, b[1] - 0.3), "key")
for j, L in enumerate(levels):
    for v in L:
        X, Y = f.X((xpos[v], ypos[j])); f.free(X, Y + 6, lab(v), size=16)
    X, Y = f.X((8.6, ypos[j])); f.free(X, Y + 5, f"level {j}", size=13)
keep(f)

js = ("// Generated by tools/curriculum/figures/n3_05.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
