#!/usr/bin/env python3
"""Figures for algebra-2/A2.21 (Matrices, Linear Systems and Linear Transformations): drawn with figlib from exact
coordinates. Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.21-figures.js.

usage: python3 tools/curriculum/figures/a2_21.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.21"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.21-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def mat(A, v): return (A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1])
def mmul(A, B): return [[sum(A[i][k] * B[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
def det(A): return A[0][0] * A[1][1] - A[0][1] * A[1][0]
def shift(p, o): return (p[0] + o[0], p[1] + o[1])
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)

# 1. The unit square and its image under A = [[2,1],[1,2]]: the grid of squares goes to a grid of parallelograms
#    spanned by the columns (2,1) and (1,2); the image of the unit square has area det A = 3.
A = [[2, 1], [1, 2]]
c1, c2 = mat(A, (1, 0)), mat(A, (0, 1))
assert c1 == (2, 1) and c2 == (1, 2) and det(A) == 3 and mat(A, (1, 1)) == (3, 3)
f = Fig("basis", "Two panels. On the left, a two by two grid of unit squares in the first quadrant, with the unit square at the origin shaded and the arrows e 1 along the x-axis and e 2 up the y-axis. On the right, the image of the same grid under the matrix: a grid of slanted parallelograms. The shaded image of the unit square has corners at the origin, (2, 1), (3, 3) and (1, 2), and the arrows A e 1 and A e 2 point to (2, 1) and (1, 2)",
        "The matrix $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ sends $\\mathbf e_1$ and $\\mathbf e_2$ to its columns $(2,1)$ and $(1,2)$, and every unit square of the grid to a parallelogram spanned by them. Each parallelogram has area $\\det A=3$.",
        (-0.6, 9.4, -0.6, 6.6), width=440)
L = (0, 0); Rt = (3.4, 0)
for i in range(3):
    f.seg(shift((i, 0), L), shift((i, 2), L), "aux"); f.seg(shift((0, i), L), shift((2, i), L), "aux")
    f.seg(shift(mat(A, (i, 0)), Rt), shift(mat(A, (i, 2)), Rt), "aux"); f.seg(shift(mat(A, (0, i)), Rt), shift(mat(A, (2, i)), Rt), "aux")
f.poly([shift(p, L) for p in [(0, 0), (1, 0), (1, 1), (0, 1)]])
f.poly([shift(p, Rt) for p in [(0, 0), c1, (3, 3), c2]])
f.arrow(L, shift((1, 0), L), "key"); f.arrow(L, shift((0, 1), L), "key2")
f.arrow(Rt, shift(c1, Rt), "key"); f.arrow(Rt, shift(c2, Rt), "key2")
f.tag(shift((1, 0), L), "e₁", at=-60); f.tag(shift((0, 1), L), "e₂", at=180)
f.tag(shift(c1, Rt), "Ae₁", at=-30); f.tag(shift(c2, Rt), "Ae₂", at=150)
keep(f)

# 2. Order matters: the unit square under SR and under RS, with S the shear and R the quarter turn.
S = [[1, 1], [0, 1]]; R = [[0, -1], [1, 0]]
SR, RS = mmul(S, R), mmul(R, S)
assert SR == [[1, -1], [1, 0]] and RS == [[0, -1], [1, 1]] and SR != RS and det(SR) == det(RS) == 1
f = Fig("order", "Two panels, each showing the dashed unit square at the origin and its image. On the left, under S R, the image is a parallelogram with corners at the origin, (1, 1), (0, 1) and (minus 1, 0): the image of e 1 points up and to the right, the image of e 2 points left. On the right, under R S, the image has corners at the origin, (0, 1), (minus 1, 2) and (minus 1, 1): the image of e 1 points straight up, the image of e 2 up and to the left",
        "Left: $SR$, the quarter turn $R$ followed by the shear $S$. Right: $RS$, the shear followed by the turn. In each panel the two arrows are the images of $\\mathbf e_1$ and $\\mathbf e_2$. They differ, so $SR\\ne RS$, although both parallelograms have area $1$.",
        (-1.6, 5.2, -0.5, 2.6), width=460)
for off, M, nm in (((0.2, 0), SR, "SR"), ((3.6, 0), RS, "RS")):
    sq = [(0, 0), (1, 0), (1, 1), (0, 1)]
    for i in range(4): f.seg(shift(sq[i], off), shift(sq[(i + 1) % 4], off), "aux")
    a, b = mat(M, (1, 0)), mat(M, (0, 1))
    f.poly([shift(p, off) for p in [(0, 0), a, (a[0] + b[0], a[1] + b[1]), b]])
    f.arrow(off, shift(a, off), "key"); f.arrow(off, shift(b, off), "key2")
    text_at(f, shift((0.15, -0.38), off), nm, size=POINT_SIZE, italic=True)
keep(f)

# 3. Reflection in the line at angle phi = 30 degrees: e1 goes to (cos 2phi, sin 2phi); the line bisects the angle
#    between e1 and its image.
phi = math.radians(30)
F = [[math.cos(2 * phi), math.sin(2 * phi)], [math.sin(2 * phi), -math.cos(2 * phi)]]
img = mat(F, (1, 0))
assert close(img[0], math.cos(2 * phi)) and close(img[1], math.sin(2 * phi))
mid = ((1 + img[0]) / 2, img[1] / 2)
assert close(mid[1] / mid[0], math.tan(phi))                      # the midpoint of e1 and its image is on the line
assert close((img[0] - 1) * math.cos(phi) + img[1] * math.sin(phi), 0)  # the segment is perpendicular to the line
f = Fig("refl", "Axes, and a line through the origin rising at 30 degrees, labelled l. The arrow e 1 points along the positive x-axis, and its mirror image in the line points at 60 degrees. A dashed segment joins the two tips and crosses the line at a right angle. Two equal arcs at the origin mark the angle phi from the x-axis to the line and from the line to the image",
        "Reflection in the line $\\ell$ at the angle $\\varphi$ sends $\\mathbf e_1$ to $(\\cos2\\varphi,\\sin2\\varphi)$: the line bisects the angle between $\\mathbf e_1$ and its image. This is the first column of $F_\\varphi$.",
        (-0.4, 1.9, -0.4, 1.35), width=330)
f.seg((-0.3, 0), (1.7, 0), "aux"); f.seg((0, -0.3), (0, 1.25), "aux")
f.seg((0, 0), (1.55 * math.cos(phi), 1.55 * math.sin(phi)), "given")
f.arrow((0, 0), (1, 0), "key"); f.arrow((0, 0), img, "key2")
f.seg((1, 0), img, "aux")
f.angle((0, 0), (1, 0), (math.cos(phi), math.sin(phi)), r=46); f.angle_label((0, 0), (1, 0), (math.cos(phi), math.sin(phi)), "φ", r=46)
f.angle((0, 0), (math.cos(phi), math.sin(phi)), img, r=46); f.angle_label((0, 0), (math.cos(phi), math.sin(phi)), img, "φ", r=46)
f.tag((1, 0), "e₁", at=-60); f.tag(img, "F e₁", at=110)
f.tag((1.55 * math.cos(phi), 1.55 * math.sin(phi)), "ℓ", at=20)
keep(f)

# 4. The graph of the walk-counting Example: a square 1-2-3-4 with the diagonal 1-3.
V = {1: (0, 0), 2: (1.8, 0), 3: (1.8, 1.8), 4: (0, 1.8)}
E = [(1, 2), (2, 3), (3, 4), (4, 1), (1, 3)]
Adj = [[1 if (i, j) in E or (j, i) in E else 0 for j in range(1, 5)] for i in range(1, 5)]
assert Adj == [[0, 1, 1, 1], [1, 0, 1, 0], [1, 1, 0, 1], [1, 0, 1, 0]]
f = Fig("graph", "Four vertices at the corners of a square, numbered 1 at the bottom left, 2 at the bottom right, 3 at the top right and 4 at the top left. Edges join 1 to 2, 2 to 3, 3 to 4 and 4 to 1, and a diagonal joins 1 to 3",
        "A graph with vertices $1,2,3,4$ and its adjacency matrix $A=\\begin{pmatrix}0&1&1&1\\\\1&0&1&0\\\\1&1&0&1\\\\1&0&1&0\\end{pmatrix}$: the entry in row $i$ and column $j$ is $1$ when $i$ and $j$ are joined.",
        (-0.5, 2.3, -0.5, 2.3), width=240)
for a, b in E: f.seg(V[a], V[b], "given")
for k, p in V.items():
    f.dot(p); f.point(p, str(k), at={1: 225, 2: -45, 3: 45, 4: 135}[k])
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_21.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
