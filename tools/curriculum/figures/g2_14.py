#!/usr/bin/env python3
"""Figures for geometry-2/G2.14 (Three-Dimensional Analytic Geometry and Advanced Solids), drawn with figlib.
Solids are computed in space and drawn by an axonometric projection (no perspective, so parallel edges stay
parallel); hidden edges are dashed. Each figure asserts the relation it illustrates. Output:
js/data/curriculum/geometry-2/g2.14-figures.js.

usage: python3 tools/curriculum/figures/g2_14.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.14"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.14-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def v3(a, b): return tuple(y - x for x, y in zip(a, b))
def add3(a, b): return tuple(x + y for x, y in zip(a, b))
def mul3(a, k): return tuple(x * k for x in a)
def dot3(a, b): return sum(x * y for x, y in zip(a, b))
def cross3(u, v): return (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
def norm3(a): return math.sqrt(dot3(a, a))
def lerp3(a, b, t): return add3(a, mul3(v3(a, b), t))
DX, DY = 0.5 * math.cos(math.radians(35)), 0.5 * math.sin(math.radians(35))
VD = (1.0, -1.0, 1.0)      # the corner minimising this is the back-left-bottom one, hidden in this view
def P(p):
    """Oblique projection: x to the right, z up, y receding up and to the right at half scale."""
    return (p[0] + DX * p[1], p[2] + DY * p[1])
def box_edges(lo, hi):
    xs, ys, zs = (lo[0], hi[0]), (lo[1], hi[1]), (lo[2], hi[2])
    V = [(x, y, z) for x in xs for y in ys for z in zs]
    E = [(a, b) for i, a in enumerate(V) for b in V[i + 1:] if sum(1 for s_, t_ in zip(a, b) if s_ != t_) == 1]
    return V, E
def cube_draw(f, V, E, center=None, role="given", hidden_role="aux"):
    """Draw a box's edges; the three edges at the vertex farthest from the viewer are hidden (dashed)."""
    back = min(V, key=lambda v: dot3(v, VD))
    for a, b in E: f.seg(P(a), P(b), hidden_role if (a == back or b == back) else role)

# ---- planes: a normal and a point ----
P0 = (0.0, 0.0, 0.0); n = (0.0, 0.0, 1.0); X = (1.6, 0.9, 0.0)
corn = [(-1.6, -1.2, 0), (2.2, -1.2, 0), (2.2, 1.6, 0), (-1.6, 1.6, 0)]
assert close(dot3(n, v3(P0, X)), 0)
f = Fig("plane-normal", "A plane through P zero, its normal vector n, and a point X of the plane with X minus P zero perpendicular to n",
        "The plane through $P_0$ with normal $\\mathbf n$: the points $X$ with $\\mathbf n\\cdot(X-P_0)=0$. In coordinates, $ax+by+cz=d$ with $\\mathbf n=(a,b,c)$.",
        (-3.28, 4.05, -1.53, 2.69), width=320)
f.poly([P(c) for c in corn])
for i in range(4): f.seg(P(corn[i]), P(corn[(i + 1) % 4]), "given")
f.arrow(P(P0), P(add3(P0, mul3(n, 1.5))), "key"); f.arrow(P(P0), P(X), "key2"); f.right(P(P0), P(X), P(add3(P0, n)), 9)
f.point(P(P0), "P₀", at=200); f.point(P(X), "X", at=-30); f.vec(P(P0), P(add3(P0, mul3(n, 1.5))), "n", side=1)
keep(f)

# ---- 2021 Fall AMC 10A 17: pillars under a solar panel ----
hexv = [(math.cos(math.radians(60 * k)), math.sin(math.radians(60 * k)), 0.0) for k in range(6)]
# height = p x + q y + r through A, B, C
A_, B_, C_ = hexv[0], hexv[1], hexv[2]
det = lambda m: m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
M3 = [[A_[0], A_[1], 1], [B_[0], B_[1], 1], [C_[0], C_[1], 1]]; d0 = det(M3)
def col(m, j, v): return [[v[i] if c == j else m[i][c] for c in range(3)] for i in range(3)]
pq = [det(col(M3, j, (12, 9, 10))) / d0 for j in range(3)]
H = lambda p: pq[0] * p[0] + pq[1] * p[1] + pq[2]
assert close(H(hexv[4]), 17) and close(H((0, 0, 0)), 13)
sc = 0.08
tops = [(p[0], p[1], H(p) * sc) for p in hexv]
PP = lambda p: (p[0] + 0.3 * p[1], 0.62 * p[1] + p[2])   # a steeper view for the hexagon, so its center stands clear
f = Fig("pillars", "A regular hexagon on the ground with vertical pillars at its vertices holding a flat tilted panel; the heights at A, B, C are 12, 9, 10 and the height at E is 17",
        "Heights scaled down. The panel is a plane, so its height is a linear function of position: across the parallelogram $OABC$, $h_O+h_B=h_A+h_C$, and $O$ is the midpoint of $BE$.",
        (-1.66, 1.66, -1.20, 2.00), width=320)
for i in range(6): f.seg(PP(hexv[i]), PP(hexv[(i + 1) % 6]), "given")
f.poly([PP(t) for t in tops])
for i in range(6): f.seg(PP(tops[i]), PP(tops[(i + 1) % 6]), "key")
for i in range(6): f.seg(PP(hexv[i]), PP(tops[i]), "aux" if i in (3,) else "given")
O0 = (0, 0, 0); f.seg(PP(hexv[1]), PP(hexv[4]), "aux"); f.point(PP(O0), "O", at=-30)
for i, nm, at in ((0, "A", -60), (1, "B", 0), (2, "C", 20), (3, "D", 200), (4, "E", 190), (5, "F", -60)): f.point(PP(hexv[i]), nm, at=at)
keep(f)

# ---- skew lines in a room ----
L1a, L1b = (0.0, 0.0, 0.0), (2.4, 2.4, 0.0); L2a, L2b = (0.0, 2.4, 2.0), (2.4, 0.0, 2.0)
u1, u2 = v3(L1a, L1b), v3(L2a, L2b); nrm = cross3(u1, u2); assert norm3(nrm) > 0
dline = abs(dot3(v3(L1a, L2a), nrm)) / norm3(nrm); assert close(dline, 2.0)
V, E = box_edges((0, 0, 0), (2.4, 2.4, 2.0))
f = Fig("skew", "A box-shaped room; a diagonal line on the floor and the other diagonal direction on the ceiling; they are not parallel and never meet, and the shortest segment between them is vertical",
        "Skew lines: a line on the floor and a line on the ceiling in another direction. They are not parallel and do not meet. The shortest segment joining them (heavy) is perpendicular to both.",
        (-0.91, 4.29, -0.91, 3.60), width=320)
cube_draw(f, V, E, (1.2, 1.2, 1.0))
f.seg(P(L1a), P(L1b), "key2"); f.seg(P(L2a), P(L2b), "key2"); f.seg(P((1.2, 1.2, 0)), P((1.2, 1.2, 2.0)), "key")
keep(f)

# ---- the cross product ----
u = (2.0, 0.3, 0.0); w_ = (0.6, 1.6, 0.0); cw = cross3(u, w_); assert close(dot3(cw, u), 0) and close(dot3(cw, w_), 0)
f = Fig("cross", "Vectors u and v in a horizontal plane spanning a parallelogram, and their cross product u cross v pointing up, perpendicular to both, with length equal to the parallelogram's area",
        "$\\mathbf u\\times\\mathbf v$ is perpendicular to $\\mathbf u$ and $\\mathbf v$, its length is the area of their parallelogram (shaded), and its direction follows the right-hand rule: up, when $\\mathbf v$ is counterclockwise from $\\mathbf u$ seen from above.",
        (-0.91, 4.29, -0.91, 3.17), width=300)
O0 = (0, 0, 0); f.poly([P(O0), P(u), P(add3(u, w_)), P(w_)])
f.arrow(P(O0), P(u), "given"); f.arrow(P(O0), P(w_), "given"); f.seg(P(u), P(add3(u, w_)), "aux"); f.seg(P(w_), P(add3(u, w_)), "aux")
f.arrow(P(O0), P(mul3(cw, 0.75)), "key")
f.vec(P(O0), P(u), "u", side=-1); f.vec(P(O0), P(w_), "v", side=1); f.vec(P(O0), P(mul3(cw, 0.75)), "u×v", side=1)
keep(f)

# ---- the parallelepiped and its height ----
a_, b_, c_ = (2.2, 0.0, 0.0), (0.5, 1.6, 0.0), (0.7, 0.5, 1.6)
nb = cross3(a_, b_); hgt = dot3(c_, nb) / norm3(nb); assert close(abs(dot3(c_, nb)), norm3(nb) * abs(hgt))
Vs = [add3(add3(mul3(a_, i), mul3(b_, j)), mul3(c_, k)) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
f = Fig("box-volume", "A parallelepiped on the vectors v and w as base and u as the slanted edge; the height is the component of u along the base's normal",
        "The box on $\\mathbf u$, $\\mathbf v$, $\\mathbf w$: base area $|\\mathbf v\\times\\mathbf w|$, height the component of $\\mathbf u$ along $\\mathbf v\\times\\mathbf w$ (dashed). Their product is $|\\mathbf u\\cdot(\\mathbf v\\times\\mathbf w)|$.",
        (-1.07, 5.33, -1.07, 3.27), width=320)
edges = [(p, q) for i, p in enumerate(Vs) for q in Vs[i + 1:] if any(close(norm3(v3(p, q)), norm3(e)) and close(abs(dot3(v3(p, q), e)), norm3(e) ** 2) for e in (a_, b_, c_))]
back = min(Vs, key=lambda v: dot3(v, VD))
for p, q in edges: f.seg(P(p), P(q), "aux" if back in (p, q) else "given")
f.poly([P((0, 0, 0)), P(a_), P(add3(a_, b_)), P(b_)])
foot = (c_[0], c_[1], 0.0); f.seg(P(c_), P(foot), "aux"); f.right(P(foot), P(c_), P((0, 0, 0)), 8)
f.arrow(P((0, 0, 0)), P(a_), "key2"); f.arrow(P((0, 0, 0)), P(b_), "key2"); f.arrow(P((0, 0, 0)), P(c_), "key")
f.vec(P((0, 0, 0)), P(a_), "v", side=-1); f.vec(P((0, 0, 0)), P(b_), "w", side=1); f.vec(P((0, 0, 0)), P(c_), "u", side=1)
keep(f)

# ---- 2002 AIME II 2: three face diagonals cut off a corner ----
V, E = box_edges((0, 0, 0), (2, 2, 2))
T3 = [(0, 0, 2), (2, 2, 2), (2, 0, 0)]                 # the three neighbours of the corner (2, 0, 2)
assert close(norm3(v3(T3[0], T3[1])), norm3(v3(T3[1], T3[2]))) and close(norm3(v3(T3[0], T3[2])), norm3(v3(T3[0], T3[1])))
f = Fig("cube-triangle", "A cube with three face diagonals forming an equilateral triangle that cuts off one corner",
        "Three vertices of a cube pairwise joined by face diagonals form an equilateral triangle cutting off a corner. Edges or space diagonals cannot form such a triangle.",
        (-0.81, 3.63, -0.81, 3.38), width=280)
cube_draw(f, V, E, (1, 1, 1)); f.poly([P(t) for t in T3])
for i in range(3): f.seg(P(T3[i]), P(T3[(i + 1) % 3]), "key")
keep(f)

# ---- de Gua: the right-corner tetrahedron ----
A0 = (0, 0, 0); Bb = (2.4, 0, 0); Cc = (0, 2.0, 0); Dd = (0, 0, 1.8)
nb = cross3(v3(Bb, Cc), v3(Bb, Dd)); assert close(dot3(nb, nb), (2.0 * 1.8) ** 2 + (2.4 * 1.8) ** 2 + (2.4 * 2.0) ** 2)
f = Fig("degua", "A tetrahedron with three mutually perpendicular edges AB, AC, AD at A, and the slanted face BCD shaded",
        "Three right faces at $A$ and the slanted face $BCD$. The coordinates of $\\overrightarrow{BC}\\times\\overrightarrow{BD}$ are twice the areas of the right faces, so $[BCD]^2=x^2+y^2+z^2$.",
        (-0.73, 3.13, -0.73, 2.53), width=300)
f.poly([P(Bb), P(Cc), P(Dd)], "ff2")
f.seg(P(A0), P(Bb), "aux"); f.seg(P(A0), P(Cc), "aux"); f.seg(P(A0), P(Dd), "aux")
for p, q in ((Bb, Cc), (Cc, Dd), (Dd, Bb)): f.seg(P(p), P(q), "key")
for X_, nm, at in ((A0, "A", 250), (Bb, "B", 200), (Cc, "C", -20), (Dd, "D", 90)): f.point(P(X_), nm, at=at)
keep(f)

# ---- 2011 AIME I 13: the hanging cube ----
h = (33 - math.sqrt(294)) / 3; c = [(10 - h) / 10, (11 - h) / 10, (12 - h) / 10]; assert close(sum(x * x for x in c), 1)
k = tuple(c)
# an orthonormal frame f1, f2, f3 with k . f_i = c_i: take f_i = rows of an orthogonal matrix whose third column is k
def frame(k):
    a = (1.0, 0.0, 0.0); u1 = v3(mul3(k, dot3(a, k)), a); u1 = mul3(u1, 1 / norm3(u1)); u2 = cross3(k, u1)
    # the standard basis expressed in the frame (u1, u2, k): e_j = (e_j.u1) u1 + (e_j.u2) u2 + (e_j.k) k
    return u1, u2
u1, u2 = frame(k)
fs = [(dot3(e, u1), dot3(e, u2), dot3(e, k)) for e in ((1, 0, 0), (0, 1, 0), (0, 0, 1))]   # f_i in (horizontal, horizontal, vertical) coords
TURN = math.radians(160)                    # turn the whole cube about the vertical so the drop lines separate in the view
fs = [(f_[0] * math.cos(TURN) - f_[1] * math.sin(TURN), f_[0] * math.sin(TURN) + f_[1] * math.cos(TURN), f_[2]) for f_ in fs]
for i in range(3):
    for j in range(3): assert close(dot3(fs[i], fs[j]), 1.0 if i == j else 0.0)
for i in range(3): assert close(fs[i][2], c[i])
s10 = 0.2
def lift(q): return q
verts = {}
for m in range(8):
    eps = [(m >> i) & 1 for i in range(3)]
    raw = add3((0.0, 0.0, h * s10), add3(add3(mul3(fs[0], 10 * s10 * eps[0]), mul3(fs[1], 10 * s10 * eps[1])), mul3(fs[2], 10 * s10 * eps[2])))
    verts[m] = lift(raw)
for i in range(3): assert close(verts[1 << i][2] / s10, (10, 11, 12)[i])
f = Fig("cube-heights", "A tilted cube hanging above a floor with its lowest vertex A at height h and its three neighbours at heights 10, 11 and 12",
        "The three edges from $A$ (heavy) are perpendicular, so the components of the upward unit vector along them, $\\frac{10-h}{10}$, $\\frac{11-h}{10}$, $\\frac{12-h}{10}$, have squares adding to $1$.",
        (-4.91, 4.40, -2.15, 5.92), width=340)
xs_ = [v[0] for v in verts.values()]; ys_ = [v[1] for v in verts.values()]
floor = [(min(xs_) - 0.8, min(ys_) - 0.8, 0), (max(xs_) + 0.8, min(ys_) - 0.8, 0), (max(xs_) + 0.8, max(ys_) + 0.8, 0), (min(xs_) - 0.8, max(ys_) + 0.8, 0)]
f.poly([P(q) for q in floor])
for i in range(4): f.seg(P(floor[i]), P(floor[(i + 1) % 4]), "given")
for m in range(8):
    for i in range(3):
        if not (m >> i) & 1:
            n2 = m | (1 << i)
            if m == 0: f.arrow(P(verts[m]), P(verts[n2]), "key")
            else: f.seg(P(verts[m]), P(verts[n2]), "given")
for q, lab, sd in ((verts[0], "h", 1),) + tuple((verts[1 << i], ("10", "11", "12")[i], -1) for i in range(3)):
    base_ = (q[0], q[1], 0.0); f.seg(P(q), P(base_), "aux"); f.dot(P(base_), r=2.2)
    f.length(P(q), P(base_), lab, side=sd, italic=(lab == "h"))
f.point(P(verts[0]), "A", at=-90)
keep(f)

# ---- 1992 AIME 7: the dihedral angle ----
Bq, Cq = (0.0, 0.0, 0.0), (3.4, 0.0, 0.0); Aq = (3.0, 3.8, 0.0); Fq = (1.0, 0.0, 0.0)
th = math.radians(30); Dq = (1.0, 3.0 * math.cos(th), 3.0 * math.sin(th))
Hq = (1.0, Dq[1], 0.0)
assert close(norm3(v3(Fq, Dq)), 3.0) and close(Dq[2], 3.0 * math.sin(th))
f = Fig("dihedral", "Faces ABC and BCD meeting along BC at a 30 degree angle; D's perpendicular DF to BC lies in face BCD, and D's height above plane ABC is DF times sin 30",
        "Scaled down. In face $BCD$ the segment $DF\\perp BC$ has length $16$. It makes the dihedral angle $30^\\circ$ with face $ABC$, so $D$ is $16\\sin30^\\circ=8$ above that face (dashed).",
        (-1.12, 5.68, -1.12, 3.37), width=320)
for p, q in ((Aq, Bq), (Bq, Cq), (Cq, Aq), (Bq, Dq), (Cq, Dq)): f.seg(P(p), P(q), "given")
f.seg(P(Aq), P(Dq), "aux"); f.seg(P(Fq), P(Dq), "key"); f.seg(P(Dq), P(Hq), "key2"); f.seg(P(Fq), P(Hq), "aux")
f.right(P(Hq), P(Dq), P(Fq), 7)
for X_, nm, at in ((Aq, "A", 30), (Bq, "B", 200), (Cq, "C", -20), (Dq, "D", 90), (Fq, "F", -90)): f.point(P(X_), nm, at=at)
keep(f)

# ---- 1979 AHSME 23: a regular tetrahedron in a cube ----
V, E = box_edges((0, 0, 0), (2, 2, 2))
T = [(0, 0, 0), (2, 2, 0), (2, 0, 2), (0, 2, 2)]
for i in range(4):
    for j in range(i + 1, 4): assert close(norm3(v3(T[i], T[j])), 2 * math.sqrt(2))
f = Fig("tet-cube", "A cube with a regular tetrahedron whose edges are face diagonals; the opposite edges AB on the bottom face and CD on the top face, and the vertical segment joining their midpoints",
        "Alternate vertices of a cube form a regular tetrahedron. Opposite edges $AB$ and $CD$ are perpendicular diagonals of the bottom and top faces, so the common perpendicular (heavy) joins their midpoints vertically.",
        (-0.81, 3.63, -0.81, 3.38), width=290)
cube_draw(f, V, E, (1, 1, 1), role="aux", hidden_role="aux")
for i in range(4):
    for j in range(i + 1, 4): f.seg(P(T[i]), P(T[j]), "key2" if (i, j) in ((0, 1), (2, 3)) else "given")
f.seg(P((1, 1, 0)), P((1, 1, 2)), "key")
for X_, nm, at in ((T[0], "A", 250), (T[1], "B", -20), (T[2], "C", 160), (T[3], "D", 20)): f.point(P(X_), nm, at=at)
keep(f)

# ---- a regular hexagonal section of the unit cube ----
V, E = box_edges((0, 0, 0), (1, 1, 1))
mids = [mul3(add3(a, b), .5) for a, b in E if (sum(a) - 1.5) * (sum(b) - 1.5) < 0]
assert len(mids) == 6
cen = (0.5, 0.5, 0.5); ax = v3(cen, mids[0]); ay = cross3((1 / math.sqrt(3),) * 3, ax)
mids.sort(key=lambda p: math.atan2(dot3(v3(cen, p), ay), dot3(v3(cen, p), ax)))
for i in range(6): assert close(norm3(v3(mids[i], mids[(i + 1) % 6])), math.sqrt(2) / 2)
sc = 2.0
f = Fig("hex-section", "A unit cube cut by the plane x plus y plus z equals three halves; the cross-section is a regular hexagon through the midpoints of six edges",
        "The plane $x+y+z=\\frac32$ cuts the six edges whose ends have coordinate sums $1$ and $2$, at their midpoints: a regular hexagon.",
        (-0.81, 3.63, -0.81, 3.38), width=280)
sym = lambda p: (1 - p[0], p[1], 1 - p[2])          # a symmetry of the cube; only the drawing is turned
cube_draw(f, [mul3(sym(p), sc) for p in V], [(mul3(sym(a), sc), mul3(sym(b), sc)) for a, b in E])
f.poly([P(mul3(sym(p), sc)) for p in mids])
for i in range(6): f.seg(P(mul3(sym(mids[i]), sc)), P(mul3(sym(mids[(i + 1) % 6]), sc)), "key")
keep(f)

# ---- 2013 SMT Geometry 4: a square section of a regular tetrahedron ----
sc = 2.0; T = [mul3(p, sc) for p in ((0, 0, 0), (1, 1, 0), (1, 0, 1), (0, 1, 1))]
A_, B_, C_, D_ = T
K = lerp3(A_, B_, .5); L = lerp3(A_, C_, .5); N = lerp3(C_, D_, .5); Mm = lerp3(B_, D_, .5)
assert close(dot3(v3(K, L), v3(K, Mm)), 0) and close(norm3(v3(K, L)), norm3(v3(K, Mm)))
f = Fig("tet-section", "A regular tetrahedron ABCD cut by the plane through the midpoints of AB, AC, CD and BD; the section is a square",
        "The plane through the midpoints $K$, $L$, $N$ of $AB$, $AC$, $CD$ also passes through the midpoint $M$ of $BD$. Its sides are parallel to $BC$ and $AD$, which are perpendicular: a square.",
        (-0.81, 3.63, -0.81, 3.38), width=290)
for i in range(4):
    for j in range(i + 1, 4): f.seg(P(T[i]), P(T[j]), "given")
f.poly([P(K), P(L), P(N), P(Mm)])
for p, q in ((K, L), (L, N), (N, Mm), (Mm, K)): f.seg(P(p), P(q), "key")
for X_, nm, at in ((A_, "A", 250), (B_, "B", -20), (C_, "C", 160), (D_, "D", 30), (K, "K", -90), (L, "L", 200), (N, "N", 90), (Mm, "M", -30)): f.point(P(X_), nm, at=at)
keep(f)

# ---- 2004 AIME II 11: the unrolled cone ----
sc = 1 / 250; R8 = 800 * sc; ang = 3 * math.pi / 2
S1 = (125 * sc, 0.0); S2 = (375 * math.sqrt(2) * sc * math.cos(3 * math.pi / 4), 375 * math.sqrt(2) * sc * math.sin(3 * math.pi / 4))
assert close(dist(S1, S2) / sc, 625, 1e-6)
arc = [(R8 * math.cos(-3 * math.pi / 8 + ang * i / 90), R8 * math.sin(-3 * math.pi / 8 + ang * i / 90)) for i in range(91)]
f = Fig("cone-net", "The lateral surface of the cone unrolled into a sector of radius 800 and angle three halves pi, with the fly's start 125 from the apex and its end 375 root 2 from the apex on a ray three quarters pi away",
        "Scaled down. The cone unrolls into a sector of angle $\\frac{3\\pi}2$. The two points are on rays $\\frac{3\\pi}4$ apart (half the sector), and the shortest crawl is the straight segment between them.",
        (-4.65, 4.65, -4.41, 4.65), width=300)
f.curve(arc, "given"); f.seg((0, 0), arc[0], "given"); f.seg((0, 0), arc[-1], "given")
f.seg((0, 0), (R8 * 1.0, 0.0), "aux"); f.seg((0, 0), (R8 * math.cos(3 * math.pi / 4), R8 * math.sin(3 * math.pi / 4)), "aux")
f.seg(S1, S2, "key"); f.point((0, 0), "V", at=-120); f.point(S1, "", at=0); f.point(S2, "", at=0)
f.angle((0, 0), (1, 0), S2, 1, 22, "key2"); f.angle_label((0, 0), (1, 0), S2, "3π/4", 22)
keep(f)

# ---- 2023 AMC 12B 21: the lampshade ----
sc = 0.25; Ro, Ri = 12 * sc, 6 * sc
Bp = (Ro, 0.0); Hp = (0.0, Ri); ta = math.acos(Ri / Ro); Tp = (Ri * math.cos(ta), Ri * math.sin(ta))
assert close(dot((Tp[0] - Bp[0], Tp[1] - Bp[1]), Tp), 0)
outer = [(Ro * math.cos(math.pi * i / 90), Ro * math.sin(math.pi * i / 90)) for i in range(91)]
inner = [(Ri * math.cos(math.pi * i / 90), Ri * math.sin(math.pi * i / 90)) for i in range(91)]
path_arc = [(Ri * math.cos(ta + (math.pi / 2 - ta) * i / 30), Ri * math.sin(ta + (math.pi / 2 - ta) * i / 30)) for i in range(31)]
f = Fig("lampshade", "The frustum unrolled into a half annulus with radii 6 and 12; the straight segment from the bug to the honey passes through the hole, and the real shortest path goes straight to the inner arc, tangent to it, then along it",
        "Scaled down. The straight segment from the bug $B$ to the honey $H$ (dashed) crosses the hole, off the lampshade. The shortest path runs tangent to the inner arc, then along it (heavy): $6\\sqrt3+\\pi$.",
        (-4.38, 4.38, -1.38, 4.38), width=320)
f.curve(outer, "given"); f.curve(inner, "given"); f.seg((-Ro, 0), (-Ri, 0), "given"); f.seg((Ri, 0), (Ro, 0), "given")
f.seg(Bp, Hp, "aux"); f.seg(Bp, Tp, "key"); f.curve(path_arc, "key")
f.point(Bp, "B", at=-30); f.point(Hp, "H", at=100)
keep(f)

# ---- the frustum as a difference of cones ----
Hc, Rc, k = 3.2, 1.8, 0.5
apex = (0.0, Hc); base = [(-Rc, 0.0), (Rc, 0.0)]; topc = [(-Rc * k, Hc * (1 - k)), (Rc * k, Hc * (1 - k))]
assert close(topc[1][0] / Rc, k)
f = Fig("frustum", "Cross-section of a cone cut by a plane parallel to its base: the frustum below the cut is the large cone minus the small cone on top, which is similar with ratio k",
        "A frustum is a large cone or pyramid minus a similar small one. With ratio $k$, the small one has height $kH$ and base area $k^2$ times the large one's.",
        (-2.75, 2.75, -0.95, 4.15), width=260)
f.poly([base[0], base[1], topc[1], topc[0]])
f.seg(base[0], base[1], "given"); f.seg(topc[0], topc[1], "key"); f.seg(base[0], topc[0], "given"); f.seg(base[1], topc[1], "given")
f.seg(topc[0], apex, "aux"); f.seg(topc[1], apex, "aux"); f.seg(apex, (0, 0), "aux")
f.point(apex, "", at=90); f.length((0, Hc * (1 - k)), (0, 0), "h", side=1, italic=True)
keep(f)

# ---- 2000 AIME I 8: liquid in a cone, point down and point up ----
sc = 0.25; Hh, Rr = 12 * sc, 5 * sc; d1 = 9 * sc
left = [(-Rr - 1.6, Hh), (Rr - 1.6, Hh), (-1.6, 0.0)]; liq = [(-Rr * 0.75 - 1.6, d1), (Rr * 0.75 - 1.6, d1), (-1.6, 0.0)]
up = 12 - 12 * (37 / 64) ** (1 / 3); right = [(-Rr + 1.6, 0.0), (Rr + 1.6, 0.0), (1.6, Hh)]
lv = up * sc; wid = Rr * (1 - lv / Hh)
assert close((37 / 64), ((12 - up) / 12) ** 3)
f = Fig("cone-liquid", "The cone held point down with liquid 9 deep, and point up with the same liquid; in the second the empty part is a small cone at the top",
        "Point down, the liquid is a cone similar to the container. Point up, the empty part at the top is a cone similar to it, with $1-\\frac{27}{64}$ of the volume.",
        (-4.18, 4.18, -1.33, 4.33), width=330)
f.poly(liq)
for i in range(3): f.seg(left[i], left[(i + 1) % 3], "given")
f.seg(liq[0], liq[1], "key")
f.poly([right[0], right[1], (1.6 + wid, lv), (1.6 - wid, lv)])
for i in range(3): f.seg(right[i], right[(i + 1) % 3], "given")
f.seg((1.6 - wid, lv), (1.6 + wid, lv), "key")
keep(f)

# ---- 2012 AIME I 8: the cube cut through D, M, N ----
lab = dict(A=(0, 0, 0), B=(1, 0, 0), C=(1, 1, 0), D=(0, 1, 0), E=(0, 0, 1), F=(1, 0, 1), G=(1, 1, 1), H=(0, 1, 1))
sc = 2.0; L_ = {k_: mul3(v, sc) for k_, v in lab.items()}
Mq = lerp3(L_["A"], L_["B"], .5); Nq = lerp3(L_["C"], L_["G"], .5); Pq = lerp3(L_["B"], L_["F"], .25)
nrm = cross3(v3(L_["D"], Mq), v3(L_["D"], Nq)); c0 = dot3(nrm, L_["D"])
for q in (Mq, Nq, Pq): assert close(dot3(nrm, q), c0)
V = list(L_.values()); E = [(a, b) for i, a in enumerate(V) for b in V[i + 1:] if close(norm3(v3(a, b)), sc)]
f = Fig("cube-cut", "Cube ABCDEFGH cut by the plane through D, the midpoint M of AB and the midpoint N of CG; the plane also meets BF at P; the small piece has triangular faces MBP and DCN in parallel faces of the cube",
        "The small piece (shaded faces) lies between the parallel faces $ABFE$ and $DCGH$. Its faces there are the similar triangles $MBP$ and $DCN$, so it is a frustum of a triangular pyramid.",
        (-0.81, 3.63, -0.81, 3.38), width=380)
cube_draw(f, V, E, (1, 1, 1))
f.poly([P(Mq), P(L_["B"]), P(Pq)]); f.poly([P(L_["D"]), P(L_["C"]), P(Nq)], "ff2")
for p, q in ((L_["D"], Mq), (Mq, Pq), (Pq, Nq), (Nq, L_["D"])): f.seg(P(p), P(q), "key")
for k_, at in (("A", 200), ("B", -90), ("C", -45), ("D", 160), ("E", 180), ("F", -10), ("G", 20), ("H", 120)): f.point(P(L_[k_]), k_, at=at)
f.point(P(Mq), "M", at=-90); f.point(P(Nq), "N", at=0); f.point(P(Pq), "P", at=0)
keep(f)

# ---- 2004 AMC 12B 19: the sphere in the frustum, cut through the axis ----
sc = 0.12; Rb, rt, hh = 18 * sc, 2 * sc, 12 * sc
tr = [(-Rb, 0), (Rb, 0), (rt, hh), (-rt, hh)]
cc = (0.0, hh / 2); rr = hh / 2
L1, L2 = tr[1], tr[2]; dl = abs((L2[0] - L1[0]) * (cc[1] - L1[1]) - (L2[1] - L1[1]) * (cc[0] - L1[0])) / dist(L1, L2)
assert close(dl, rr)
f = Fig("frustum-sphere", "Cross-section of the frustum through its axis: an isosceles trapezoid with parallel sides 36 and 4 and slant sides 20, with the inscribed circle of radius 6",
        "Scaled down. Through the axis, the frustum is a trapezoid with an inscribed circle. Equal tangents make each slanted side $18+2=20$, and the height $\\sqrt{20^2-16^2}=12$ is the diameter.",
        (-3.24, 3.24, -1.08, 2.52), width=320)
for i in range(4): f.seg(tr[i], tr[(i + 1) % 4], "given")
f.circle(cc, rr, "key"); f.seg(cc, (0.0, 0.0), "aux"); f.point(cc, "", at=0)
f.length(tr[1], tr[2], "20", side=1)
keep(f)

# ---- a plane section of a sphere ----
Cs = (0.0, 0.0); Rs = 2.0; dd = 1.2; rho = math.sqrt(Rs * Rs - dd * dd)
Xs = (rho, dd); Fs = (0.0, dd); assert close(dist(Cs, Xs), Rs)
f = Fig("sphere-section", "Cross-section of a sphere of radius R with center C and a plane at distance d; the foot F and a point X of the section circle form a right triangle",
        "A plane at distance $d$ from the center: $CX^2=d^2+FX^2$, so the section is the circle with center $F$ and radius $\\sqrt{R^2-d^2}$.",
        (-3.56, 3.56, -3.16, 3.16), width=280)
f.circle(Cs, Rs, "given"); f.seg((-2.4, dd), (2.4, dd), "key"); f.seg(Cs, Fs, "aux"); f.seg(Cs, Xs, "key2"); f.seg(Fs, Xs, "key2")
f.right(Fs, Cs, Xs, 9)
f.point(Cs, "C", at=-90); f.point(Fs, "F", at=150); f.point(Xs, "X", at=60)
f.length(Cs, Fs, "d", side=1, italic=True); f.length(Cs, Xs, "R", side=-1, italic=True)
keep(f)

# ---- 1987 AHSME 22: the ball in the ice ----
sc = 0.12; Rb = 13 * sc; cy = (13 - 8) * sc
Cb = (0.0, cy); rim = (12 * sc, 0.0); assert close(dist(Cb, rim), Rb)
f = Fig("ball-ice", "Cross-section of the ball in the ice: the ice surface cuts the circle in a chord of length 24; the ball reaches 8 below it; the center is R minus 8 above the ice",
        "Scaled down. The rim is a section of radius $12$; the center is $R-8$ above the ice, and $12^2+(R-8)^2=R^2$.",
        (-3.02, 3.02, -1.98, 3.18), width=260)
f.circle(Cb, Rb, "given"); f.seg((-2.0, 0.0), (2.0, 0.0), "key"); f.seg(Cb, (0.0, 0.0), "aux"); f.seg(Cb, rim, "key2"); f.seg((0.0, 0.0), (0.0, -8 * sc), "aux")
f.right((0.0, 0.0), Cb, rim, 8); f.point(Cb, "", at=90)
f.length((0.0, 0.0), rim, "12", side=-1); f.length((0.0, 0.0), (0.0, -8 * sc), "8", side=1)
keep(f)

# ---- two spheres: the plane where they meet ----
sc = 0.42; C1 = (0.0, 0.0); C2 = (6 * sc, 0.0); X = (4 * sc, 3 * sc)
assert close(dist(C1, X), 5 * sc) and close(dist(C2, X), math.sqrt(13) * sc)
f = Fig("two-spheres", "Cross-section of two spheres with centers 6 apart and radii 5 and root 13; they meet in a circle in the plane x equals 4, of radius 3",
        "Through the line of centers: the spheres meet in a circle (seen edge-on, heavy) in the plane $x=4$, perpendicular to the line of centers, with radius $3$.",
        (-3.50, 5.44, -3.50, 3.50), width=320)
f.circle(C1, 5 * sc, "given"); f.circle(C2, math.sqrt(13) * sc, "given"); f.seg(C1, C2, "aux")
f.seg((4 * sc, -3 * sc), (4 * sc, 3 * sc), "key"); f.seg(C1, X, "key2"); f.seg(C2, X, "key2")
f.point(C1, "", at=-90); f.point(C2, "", at=-90); f.point(X, "", at=90)
f.length(C1, X, "5", side=1); f.length((4 * sc, 0), X, "3", side=-1)
keep(f)

out = ("// Generated by tools/curriculum/figures/g2_14.py; do not edit by hand.\n"
       "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
       f"window.MATH_CURRICULUM_FIGURES[{json.dumps(KEY)}] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    if not OUT.exists() or OUT.read_text() != out: print(f"{OUT.name} is stale: run {Path(__file__).name}"); sys.exit(1)
    print(f"{OUT.name}: {len(FIGS)} figures up to date")
else:
    OUT.write_text(out); print(f"wrote {OUT.name}: {len(FIGS)} figures")
