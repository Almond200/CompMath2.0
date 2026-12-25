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
f = Fig("refl", "Axes, and a line through the origin rising at 30 degrees, labeled l. The arrow e 1 points along the positive x-axis, and its mirror image in the line points at 60 degrees. A dashed segment joins the two tips and crosses the line at a right angle. Two equal arcs at the origin mark the angle phi from the x-axis to the line and from the line to the image",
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
def lin(M): return lambda p: (M[0] * p[0] + M[1] * p[1], M[2] * p[0] + M[3] * p[1])
P = {"O": O, "~a": (3, 1), "~b": (1, 2), "~c": (4, 3), "~e": (1, 0), "~f": (1, 1), "~g": (0, 1)}
keep(draw("c-det", "The unit square and its image, the parallelogram spanned by the columns (3,1) and (1,2)", "The unit square and its image, spanned by the columns $(3,1)$ and $(1,2)$.", P, given="O-~e-~f-~g-O", key="O-~a-~c-~b-O", fill="O-~a-~c-~b", names={"~a": "(3, 1)", "~b": "(1, 2)", "~c": "", "~e": "", "~f": "", "~g": ""}, hide="~e ~f ~g", axes=(-.7, 4.6, -.6, 3.4), at={"O": -135, "~a": -45, "~b": 120}))
keep(draw("c-images", "Two steps of (3,1) and five steps of (-1,2) lead from the origin to T(2,5) = (1,12)", "$2(3,1)+5(-1,2)=(1,12)$.", {"O": O, "~p": (6, 2), "R": (1, 12), **{f"~{k}": (6 - k, 2 + 2 * k) for k in range(1, 5)}, "~m": (3, 1)}, key="O-~p", key2="~p-R", names={"R": "(1, 12)", "~m": "(3, 1)", "~p": "(6, 2)", **{f"~{k}": "" for k in range(1, 5)}}, axes=(-1, 7, -1, 13), at={"O": -135, "R": 180, "~m": -60, "~p": 0}))
el = lambda a, b, r=0: [rot((a * math.cos(t * math.pi / 60), b * math.sin(t * math.pi / 60)), O, r) for t in range(121)]
keep(plot("ex-ellipse", "The unit circle and the ellipse with semi-axes 3 and 2", "The map stretches the unit circle to the ellipse (red).", (-3.6, 3.8, -2.5, 2.7), (el(1, 1), "given"), (el(3, 2), "key"), pts={(3, 0): ("3", -45), (0, 2): ("2", 45)}, sy=1))
P = {"A": O, "B": (3, 3), "D": (1, 3), "C": (4, 6)}
keep(draw("ex-amc09", "Parallelogram ABCD with B on the line y = x and D on the line y = kx", "The parallelogram for $k=3$, $B=(3,3)$ and $D=(1,3)$, with the lines $y=x$ and $y=3x$.", {**P, "~x": (6, 6), "~k": (2.1, 6.3)}, given="ABCDA", aux="A-~x A-~k", hide="~x ~k", names={"~x": "y = x", "~k": "y = kx"}, axes=(-.6, 6.6, -.6, 6.8), at={"A": -135, "~x": 0, "~k": 90}, fill="ABCD"))
r5 = math.sqrt(5); M = lin((r5, 2, 1, r5)); a, b = M((1, 0)), M((0, 1)); assert near(polyarea([O, a, b]), 1.5)
keep(draw("p-area", "The triangle (0,0), (1,0), (0,1) and its image with the vertices (0,0), (a,1) and (2,a)", "The triangle and its image (red) for $a=\\sqrt5$.", {"O": O, "~a": a, "~b": b, "~e": (1, 0), "~f": (0, 1)}, given="O-~e-~f-O", key="O-~a-~b-O", fill="O-~a-~b", names={"~a": "(a, 1)", "~b": "(2, a)", "~e": "", "~f": ""}, hide="~e ~f", axes=(-.5, 2.9, -.4, 2.7), at={"O": -135}))
keep(draw("ex-recover", "The triangle (0,0), (1,1), (0,1) and its image (0,0), (3,2), (1,1)", "The original triangle and its image (red).", {"O": O, "~p": (1, 1), "~q": (0, 1), "~r": (3, 2)}, given="O-~p-~q-O", key="O-~r-~p-O", names={"~p": "(1, 1)", "~q": "(0, 1)", "~r": "(3, 2)"}, axes=(-.5, 3.4, -.4, 2.5), at={"O": -135, "~p": 90, "~q": 180, "~r": 90}))
T3 = ((0, 0), (4, 0), (0, 3)); f = {"O": O}
for n, m in (("T", lambda p: p), ("Q", lambda p: rot(p, O, 90)), ("H", lambda p: rot(p, O, 180)), ("K", lambda p: rot(p, O, 270)), ("X", lambda p: (p[0], -p[1])), ("Y", lambda p: (-p[0], p[1]))): f[n] = [m(p) for p in T3]
f1 = {f"~{n}{i}": p for n in "TQHK" for i, p in enumerate(f[n]) if i}
keep(draw("ex-amc20", "The triangle T with vertices (0,0), (4,0), (0,3) and its images under the turns through 90, 180 and 270 degrees", "The triangle $T$ (shaded) and its images under the turns through $90^\\circ$, $180^\\circ$ and $270^\\circ$.", {"O": O, **f1}, given="O-~T1-~T2-O", key=" ".join(f"O-~{n}1-~{n}2-O" for n in "QHK"), fill="O-~T1-~T2", names={**{k: "" for k in f1}, "O": ""}, hide=" ".join(f1), axes=(-4.8, 4.8, -4.8, 4.8)))
A, B, C = (0, 2), (-3, 2), (-3, 0); fl = lambda p: (p[0], -p[1]); r9 = lambda p: rot(p, O, 90)
P = {"A": A, "B": B, "C": C, "~A": fl(A), "~B": fl(B), "~C": fl(C), "~a": r9(fl(A)), "~b": r9(fl(B)), "~c": r9(fl(C)), "~l": (-3.4, -3.4), "~m": (3, 3)}; assert near(P["~b"][0], 2) and near(P["~b"][1], -3)
keep(draw("p-amc16", "Triangle ABC, its reflection A'B'C in the x-axis and the turned triangle A''B''C''; ABC and A''B''C'' are symmetric in y = x", "The last triangle (red) is the reflection of $ABC$ in the line $y=x$ (orange).", P, given="ABCA", aux="~A-~B-~C-~A", key="~a-~b-~c-~a", key2="~l-~m", names={"~A": "A′", "~B": "B′", "~C": "", "~a": "A″", "~b": "B″", "~c": "C″", "~l": "", "~m": ""}, at={"~A": -135}, hide="~l ~m ~C", axes=(-3.8, 3.5, -3.8, 3.4)))
P = {"A": (-2, 1), "B": (-1, 4), "~a": (2, -1), "~b": (1, -4), "O": O}
keep(draw("r-amc19", "The segment AB and its image A'B' under the half turn about the origin", "The half turn about $O$ sends $A$ to $A'$ and $B$ to $B'$.", P, given="AB", key="~a-~b", aux="A-~a B-~b", names={"~a": "A′", "~b": "B′"}, axes=(-3, 3, -4.7, 4.7), at={"O": 20, "B": 180, "~b": 0}))
A = (5, 5 / s); P = {"O": O, "A": A, "B": (5, 0), "~a": rot(A, O, 90)}
keep(draw("r-amc08b", "Triangle OAB with the right angle at B and 30 degrees at O, and the image A' of A under a quarter turn", "The quarter turn about $O$ sends $A$ to $A'$.", P, given="OABO", key="O-~a", names={"~a": "A′"}, right="B:OA O:A-~a", ang="O:BA=30°", lens="OB=5", axes=(-3.6, 5.9, -.9, 5.8), at={"O": -135}, rad=44))
sq = [(1, 0), (5, 1), (4, 5), (0, 4)]
keep(plot("r-amc14", "A square with vertices at the heights 0, 1, 4 and 5; one side goes 4 across and 1 up", "One such square. A side goes $4$ across and $1$ up.", (-.8, 6.4, -.8, 5.8), (sq + sq[:1], "key"), segs=[((0, k), (6, k), "aux") for k in (1, 4, 5)], pts={(1, 0): ("0", -120), (5, 1): ("1", -40), (4, 5): ("5", 60), (0, 4): ("4", 150)}, sy=1, names=None))
P = {"~a": (2, 17), "~b": (0, -17), "~c": (18, -1), "~d": (-16, 1)}
assert near(dot(sub(P["~a"], P["~b"]), sub(P["~c"], P["~d"])), 0) and near(dist(P["~a"], P["~b"]), dist(P["~c"], P["~d"])) and near(polyarea([P["~a"], P["~c"], P["~b"], P["~d"]]), (2 ** 2 + 34 ** 2) / 2)
keep(draw("r-hmmt18", "The square for the fourth coordinate -16: the diagonals go from x = 0 to x = 2 and from x = -16 to x = 18", "The case with the fourth vertex at $x=-16$. The labels are the $x$-coordinates.", P, given="~a-~c-~b-~d-~a", aux="~a-~b ~c-~d", names={"~a": "2", "~b": "0", "~c": "18", "~d": "−16"}, box=(-24, 26, -23, 23)))
el2 = el(1, 2, 45); assert all(near(5 * x * x + 6 * x * y + 5 * y * y, 8) for x, y in el2)
q1, q2_ = rot((1, 0), O, 45), rot((0, 2), O, 45)
keep(plot("r-ellipse", "The ellipse 5x^2 + 6xy + 5y^2 = 8 with the semi-axes 1 and 2, turned through 45 degrees", "The semi-axes $1$ and $2$ are turned through $45^\\circ$.", (-2.1, 2.3, -2, 2.1), (el2, "key"), segs=[(O, q1, "key2"), (O, q2_, "key2")], tags=[(mul(q1, .5), "1", -45), (mul(q2_, .5), "2", 45)], sy=1))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
g = "given"
O = (0.0, 0.0); cn = lambda p: "(%s, %s)" % tuple(("%g" % v).replace("-", "−") for v in p)
def cr(p, a, c=O): return add(c, rot(sub(p, c), O, a)) if 0 else rot(p, c, a)
T_ = lambda p: (2 * p[0] + p[1], 2 * p[0] + 3 * p[1]); assert T_((1, 1)) == (3, 5) and T_((1, -1)) == (1, -1)
Z = {"O": O, "u": (1.0, 1.0), "v": (1.0, -1.0), "e": (1.0, 0.0), "a": (7.0, 0.0), "b": (10.0, 5.0), "c": (8.0, -1.0), "d": (9.0, 2.0)}
keep(draw("ex-images", "The vectors (1,1) and (1,-1) with e1 halfway between their tips, and the images (3,5) and (1,-1) with T(e1) halfway", "$\\mathbf e_1$ is halfway between the tips of the given vectors, and $T(\\mathbf e_1)=(2,2)$ is halfway between the tips of their images.", Z, arrows="Ou Ov ab ac Oe ad", aux="uv bc", names={"O": "", "a": "", "u": "(1, 1)", "v": "(1, −1)", "e": "", "b": "(3, 5)", "c": "(1, −1)", "d": "(2, 2)"}, at={"u": 90, "v": -90, "b": 90, "c": -90, "d": 0}, nodot="O u v e a b c d"))
P = (5.0, 0.0); Q = refl(P, O, (1.0, 2.0)); assert near(Q[0], -3) and near(Q[1], 4)
Z = {"P": P, "Q": Q, "u": (-1.0, -2.0), "v": (2.6, 5.2), "M": mid(P, Q)}
keep(draw("c-refl", "The point (5, 0) and its reflection (-3, 4) in the line y = 2x", "The segment to the image is perpendicular to the line $y=2x$.", Z, given="uv", key="PQ", right="M:Pv", axes=(-4, 6, -2, 5.6), names={"P": "(5, 0)", "Q": "(−3, 4)"}, hide="u v M", at={"P": -90, "Q": 120}))
c_ = (1.0, 5.0); P = (2.0, 9.0); P1 = rot(P, c_, 90); P2 = (-P1[1], -P1[0]); assert near(dist(P1, (-3, 6)), 0) and near(dist(P2, (-6, 3)), 0)
Z = {"P": P, "Q": c_, "P₁": P1, "P₂": P2, "u": (-7.0, 7.0), "v": (1.0, -1.0)}
keep(draw("ex-amc21", "P at (2, 9), its image after the quarter turn about (1, 5) and the reflection of that in y = -x", "$P=(2,9)$ turns about $Q=(1,5)$ to $(-3,6)$, and the reflection in $y=-x$ takes that to $(-6,3)$.", Z, given="uv", key="P-Q-P₁", key2="P₁-P₂", right="Q:P-P₁", axes=(-7.5, 3.5, -1.5, 10), hide="u v", at={"P": 60, "Q": -40, "P₁": 90, "P₂": 200}))
A = (-3.0, 2.0); B = rot(A, O, -90); C = (B[1], B[0]); assert near(dist(B, (2, 3)), 0) and near(dist(C, (3, 2)), 0)
Z = {"A": A, "O": O, "B": B, "C": C, "u": (-1.0, -1.0), "v": (3.6, 3.6)}
keep(draw("p-amc04", "A at (-3, 2), B at (2, 3) after the clockwise quarter turn and C at (3, 2) after the reflection in y = x", "$A=(-3,2)$, $B=(2,3)$ and $C=(3,2)$.", Z, aux="uv", key="AOB", key2="BC", right="O:AB", axes=(-3.8, 4.2, -1.2, 4.2), names={"O": ""}, hide="u v", at={"A": 120, "B": 100, "C": -20}))
c_ = (3.0, 1.0); A = (-1.0, -2.0); B = rot(A, c_, 270); assert near(dist(B, (0, 5)), 0)
Z = {"A": A, "Q": c_, "B": B}; t0 = math.degrees(math.atan2(-3, -4)); r5 = 5.0
keep(draw("p-amc22", "The point (-1, -2) turned about Q = (3, 1) to (0, 5)", "The turn by $270^\\circ$ about $Q=(3,1)$ ends where a clockwise quarter turn ends.", Z, key="AQB", right="Q:AB", curves=[(param(lambda t: add(c_, mul(deg(t0 + t), 1.4)), 0, 270), "key2")], axes=(-2.5, 6, -3, 6), names={"A": "(−1, −2)", "B": "(0, 5)"}, at={"A": -90, "B": 150, "Q": -45}))
P = mul(deg(5), 4); P1 = mul(deg(35), 4); P2 = mul(deg(65), 4); assert near(dist(refl(P, O, deg(20)), P1), 0) and near(dist(refl(P1, O, deg(50)), P2), 0)
Z = {"O": O, "P": P, "P₁": P1, "P₂": P2, "a": mul(deg(20), 5), "b": mul(deg(50), 5)}
keep(draw("p-tworefl", "A point P reflected in the lines at 20 and at 50 degrees", "$P$ is reflected in the first line to $P_1$ and then in the second line to $P_2$. Together this is a turn by $60^\\circ$.", Z, given="Oa Ob", aux="OP O-P₂", key="P-P₁-P₂", ang="O:P-P₂=60°", hide="a b", at={"O": 200, "P": 0, "P₁": 35, "P₂": 90}, tags=[(mul(deg(20), 5), "20°", 20), (mul(deg(50), 5), "50°", 50)], rad=40))
W = [O]
for n in range(8): W.append(add(W[-1], mul(deg(60 * n), 5 / 2 ** n)))
E_ = (5 * .75 / .75, 5 * (math.sqrt(3) / 4) / .75); assert near(dot(E_, E_), 100 / 3); Z = {"q%d" % i: p for i, p in enumerate(W)}; Z.update({"O": O, "P": E_})
keep(draw("ch-aime20", "The spiral path of the bug from O with steps 5, 5/2, 5/4 and so on, closing in on P", "The first eight days. The path closes in on $P$.", Z, key="-".join("q%d" % i for i in range(9)), aux="OP", lens="q0-q1!=5; q1-q2!=5/2; q2-q3!=5/4", hide=" ".join("q%d" % i for i in range(9)), at={"O": 200, "P": 150}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_21.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
