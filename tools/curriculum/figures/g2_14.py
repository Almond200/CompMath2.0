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
VD = (1.0, -1.0, 1.0)      # the corner minimizing this is the back-left-bottom one, hidden in this view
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
T3 = [(0, 0, 2), (2, 2, 2), (2, 0, 0)]                 # the three neighbors of the corner (2, 0, 2)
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
f = Fig("cube-heights", "A tilted cube hanging above a floor with its lowest vertex A at height h and its three neighbors at heights 10, 11 and 12",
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
mids.sort(key=lambda p: sort_angle(dot3(v3(cen, p), ay), dot3(v3(cen, p), ax)))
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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2); Q3 = math.sqrt
def sp(view, **k): return {n.replace("_", "′"): view(tuple(float(x) for x in p)) for n, p in k.items()}
def d3(a, b): return math.dist(a, b)
def box3(view, a, b, c, pre="v"): return {"%s%d%d%d" % (pre, i, j, k): view((i * a, j * b, k * c)) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
CUBE = "v000-v100-v101-v001-v000 v100-v110-v111-v101 v111-v011-v001"; CHID = "v010-v000 v010-v110 v010-v011"
OCT = "v100-v110-v111-v101-v100 v110-v010-v011-v111 v011-v001-v101"; OHID = "v000-v100 v000-v010 v000-v001"
Z = {"A": O, "B": (.8, .6), "D": (-.6, .8), "a": (-1.0, 0.0), "b": (1.2, 0.0), "P": (.8, 0.0), "Q": (-.6, 0.0)}; Z["C"] = add(Z["B"], Z["D"])
keep(draw("c-open", "The unit square ABCD standing on its corner A with the heights of B and D", "The two right triangles at the bottom are congruent.", Z, given="ABCDA ab", key="BP", key2="DQ", right="P:AB Q:AD A:BD", lens="AB=1; AD=1; BP=0.6", hide="a b P Q", at={"A": -90}))
Z = sp(cube, a=(-2, -1.4, 0), b=(2.4, -1.4, 0), c=(2.4, 1.6, 0), d=(-2, 1.6, 0), P=(0, 0, 0), N=(0, 0, 1.3), e=(-1.7, 0, 1.7), f=(2.3, 0, 1.7))
keep(draw("c-parallel", "A plane with its normal vector n and a line above it parallel to the plane", "The line is perpendicular to $\\mathbf n$ and does not meet the plane.", Z, given="abcda", key2="ef", arrows="PN", fill="abcd", names={"P": "", "N": "n"}, hide="a b c d e f"))
Z = sp(cube, A=(0, 0, 0), B=(5, 0, 0), C=(5, 5, 0), D=(0, 5, 0), P=(1.8, 0, 2.4), F=(1.8, 0, 0)); assert near(d3((1.8, 0, 2.4), (0, 5, 0)) ** 2, 34)
keep(draw("p-ahsme96", "The square ABCD lying flat with the triangle PAB standing on its side AB", "The square lies flat, and triangle $PAB$ stands on $AB$. $F$ is the foot of the altitude from $P$.", Z, given="ABCD", key="APB", key2="PD", aux="AD PF", lens="AP=3; PB=4; AB=5"))
Z = sp(cube, X=(12, 0, 0), Y=(0, 12, 0), Z=(0, 0, 12), O=(0, 0, 0), A=(1, 2, 3), B=(3, 3, 4), P=(4, 3.5, 4.5), e=(9, 6, 7))
keep(draw("p-meet", "The plane x + y + z = 12 in the first octant and the line through A and B meeting it at P", "$A=(1,2,3)$ and $B=(3,3,4)$. The line reaches the plane at $P$.", Z, given="XYZX", key="Pe", aux="OX OY OZ AP", names={"X": "12", "Y": "12", "Z": "12"}, hide="e", at={"A": 120, "B": 100, "P": -50, "O": 200}))
q = 180 / 71; assert near(q / 5 + q / 12 + q / 9, 1); Z = sp(octant, O=(0, 0, 0), A=(5, 0, 0), B=(0, 12, 0), C=(0, 0, 9)); Z.update(box3(octant, q, q, q))
keep(draw("p-cmimc19", "The tetrahedron with three perpendicular edges 5, 12 and 9 and the cube inscribed at the right-angled corner", "The corner $G_0=(s,s,s)$ of the cube is on the slanted face.", Z, given="ABCA", key=OCT, aux="OA OB OC", names={"O": "", "A": "A₁", "B": "A₂", "C": "A₃"} | {k: "" for k in Z if k[0] == "v" and k != "v111"} | {"v111": "G₀"}, hide=" ".join(k for k in Z if k[0] == "v" and k != "v111"), at={"v111": 30}))
p, q, d = Q3(40), Q3(72), 3; assert near(d3((0, 0, d), (p, q, 0)), 11); Z = sp(octant, D=(0, 0, 0), A=(p, 0, 0), C=(0, q, 0), B=(p, q, 0), M=(0, 0, d))
keep(draw("p-amc21b", "The rectangle ABCD with DM perpendicular to its plane and the segments MA, MB and MC", "$DM$ is perpendicular to the rectangle.", Z, given="ABC", key="MA MC MB DM", aux="AD DC", lens="MA=7; MC=9; DM=3", at={"M": 100, "D": -60}))
Z = sp(octant, O=(0, 0, 0), A=(1, 0, 0), B=(0, 2, 0), C=(0, 0, 3))
keep(draw("ex-area", "The triangle with vertices A, B and C on the three axes at distances 1, 2 and 3", "The plane meets the axes at $1$, $2$ and $3$.", Z, key="ABCA", aux="OA OB OC", fill="ABC", lens="OA!=1; OB!=2; OC=3", at={"O": 40}))
Z = {"P": O, "N": (0.0, 2.0), "U": mul(deg(30), 2.6), "a": (-1.6, 0.0), "b": (2.8, 0.0)}
keep(draw("c-lineplane", "A plane seen edge-on with its normal n and a line u making 60 degrees with the normal", "The plane is seen edge-on. The line makes $60^\\circ$ with the normal and $30^\\circ$ with the plane.", Z, given="ab", arrows="PU PN", ang="P:NU=60°", ang2="P:bU=30°", names={"N": "n", "U": "u", "P": ""}, hide="a b", rad=34))
k = 12 / 34; Z = sp(octant, D=(0, 0, 0), A=(4, 0, 0), B=(0, 4, 0), C=(0, 0, 3), F=(3 * k, 3 * k, 4 * k))
keep(draw("p-ahsme96b", "The corner D of the box with the plane ABC and the perpendicular DF to it", "$DF$ is perpendicular to the plane $ABC$.", Z, given="ABCA", key="DF", aux="DA DB DC", fill="ABC", lens="DA!=4; DB!=4; DC=3", at={"F": 60, "D": 130}))
T4 = {"A": (0, 0, 2), "B": (2, 2, 2), "C": (2, 0, 0), "D": (0, 2, 0)}; m3 = lambda a, b: tuple((x + y) / 2 for x, y in zip(T4[a], T4[b])); h = 2 * r2
R4 = {"A": (0, 0, h), "B": (-2, -1.2, 0), "C": (2, -1.2, 0), "D": (1.6, 3.0, 0)}; m4 = lambda a, b: tuple((x + y) / 2 for x, y in zip(R4[a], R4[b]))
Z = sp(cube, **R4, p=m4("A", "B"), q=m4("A", "C"), r=m4("A", "D"), t=m4("B", "D"), u=m4("C", "D"))
keep(draw("p-umd13", "A tetrahedron ABCD with one plane parallel to face BCD and one plane parallel to AD and BC", "Blue: a plane parallel to a face. Orange: a plane parallel to two opposite edges. Both are halfway.", Z, given="ABCA AD CD", aux="BD", key="pqrp", key2="pqutp", fill="pqr", fill2="pqut", hide="p q r t u"))
w1, w2 = (2 / Q3(5), -1 / Q3(5), 0.0), tuple(x / Q3(105) for x in (4, 8, -5)); th = math.radians(38); w = tuple(math.cos(th) * a - math.sin(th) * b for a, b in zip(w1, w2)); kk = (1 / Q3(21), 2 / Q3(21), 4 / Q3(21)); a = Q3(21)
vw = lambda p: (sum(x * y for x, y in zip(w, p)), sum(x * y for x, y in zip(kk, p))); Z = box3(vw, a, a, a); nm = {"v%d%d%d" % (i, j, k): str(1 + i + 2 * j + 4 * k) for i in (0, 1) for j in (0, 1) for k in (0, 1)}; assert all(near(Z[k][1] + 1, int(nm[k])) for k in nm)
gx = min(p[0] for p in Z.values()) - .4, max(p[0] for p in Z.values()) + .4; Z["a"], Z["b"] = (gx[0], -1.0), (gx[1], -1.0)
nv = tuple(kk[(i + 1) % 3] * w[(i + 2) % 3] - kk[(i + 2) % 3] * w[(i + 1) % 3] for i in range(3)); back = "v" + "".join("1" if x > 0 else "0" for x in nv); E8 = [(p, p[:i] + "1" + p[i + 1:]) for p in nm for i in (1, 2, 3) if p[i] == "0"]
keep(draw("p-chmmc26", "The tilted cube above the ground with the height of each vertex", "The three edges at the lowest vertex rise $1$, $2$ and $4$.", Z, given="ab " + " ".join("-".join(e) for e in E8 if back not in e and "v000" not in e), key="v000-v100 v000-v010 v000-v001", aux=" ".join("-".join(e) for e in E8 if back in e and "v000" not in e), names=nm, hide="a b"))
Z = sp(cube, U=(0, 0, 1), V=(0, 0, -1), a=(1, 0, 0), b=(0, 1, 0), c=(-1, 0, 0), d=(0, -1, 0), p=(.5, 0, .5), q=(0, .5, .5), r=(-.5, 0, .5), t=(0, -.5, .5))
keep(draw("p-amc26b", "The regular octahedron with its square section halfway between a vertex and the center", "The section is a square with half the side of the middle square.", Z, given="Ua Uc Ud Va Vc Vd cda", key="rtp", aux="abc Ub Vb UV pqr", fill="pqrt", hide="a b c d p q r t", names={"U": "", "V": ""}))
Z = box3(cube, 3, 3, 3); Z.update(sp(cube, a=(3, 1.5, 0), b=(1.5, 3, 0), c=(0, 3, 1.5), d=(0, 1.5, 3), e=(1.5, 0, 3), f=(3, 0, 1.5)))
keep(draw("p-ahsme95", "The cube of side 3 with the hexagonal section perpendicular to a diagonal at its midpoint", "The plane $x+y+z=\\frac92$ cuts the large cube in a regular hexagon.", Z, given=CUBE, key="defa", aux=CHID + " v000-v111 abcd", fill="abcdef", hide=" ".join(Z), lens="v000-v100=3"))
Z = sp(cube, **T4, p=m3("A", "C"), q=m3("A", "D"), r=m3("B", "D"), t=m3("B", "C"))
keep(draw("p-hmmt05", "The regular tetrahedron ABCD with the square section halfway between AB and CD", "The section joins the midpoints of the other four edges.", Z, given="ABCA CDB", aux="AD", key="pqrtp", fill="pqrt", hide="p q r t"))
P4 = dict(A=(2, -2, 0), B=(2, 2, 0), C=(-2, 2, 0), D=(-2, -2, 0), E=(0, 0, 2 * r2), p=(1, -1, r2), q=(1.5, 1.5, r2 / 2), r=(0, 2, 0), t=(-2, 0, 0), u=(-1.5, -1.5, r2 / 2)); assert all(near(x - y - 2 * r2 * z + 2, 0) for x, y, z in (P4[k] for k in "pqrtu"))
Z = sp(cube, **P4)
keep(draw("p-aime07", "The square pyramid EABCD with the pentagonal section through midpoints of AE, BC and CD", "The section is a pentagon. It cuts $BE$ and $DE$ a quarter of the way up.", Z, given="DABE EA ED", aux="BCD CE", key="pqrtup", fill="pqrtu", names={k: "" for k in "pqrtu"}))
Z = sp(octant, D=(0, 0, 0), A=(6, 0, 0), B=(0, 4, 0), C=(0, 0, 2), I=(2 / 3, 2 / 3, 2 / 3))
keep(draw("ex-aime01", "The tetrahedron ABCD with the center I of the inscribed sphere joined to the vertices", "The segments from the center $I$ cut the solid into four pyramids of height $r$.", Z, given="ABCA", key="IA IB IC ID", aux="DA DB DC", lens="DA!=6; DB!=4; DC=2", at={"I": 60, "D": -60}))
Z = {"T": (0.0, 8.0), "A": (-5.0, 0.0), "B": (5.0, 0.0), "P": (-2.5, 4.0), "Q": (2.5, 4.0), "a": (-6.4, 4.0), "b": (6.4, 4.0), "M": (0.0, 4.0), "N": O}
keep(draw("p-amc08", "The cone from the side with the water line halfway up", "The water line is halfway up.", Z, given="TABT", key2="ab", aux="TN", fill="TPQ", lens="TM=4000; MN=4000", names={k: "" for k in Z}, hide="a b P Q"))
Z = {"A": (-1.0, 0.0), "B": (1.0, 0.0), "C": (2.0, 4.0), "D": (-2.0, 4.0), "T": (0.0, 8.0), "M": (0.0, 4.0), "N": O}
keep(draw("p-amc17", "The frustum with the cone on top, seen from the side", "The frustum and the cone each have height $4$.", Z, given="ABCDA", key="CTD", aux="TN", lens="NB=1; MC=2; TM=4; MN=4", names={k: "" for k in Z}))
Z = {"C": O, "A": (0.0, 24.0), "B": (10.0, 0.0), "B′": (-10.0, 0.0)}
keep(draw("p-aime85", "The right triangle with legs 24 and 10 and its mirror image in the leg 24", "Turned about the leg $AC$, the triangle sweeps out a cone.", Z, key="ABCA", aux="A-B′-C", right="C:AB", lens="AC!=24; CB=10; AB=26"))
M = (0.0, 3 * r2); Z = {"A": (-3.0, 0.0), "B": (3.0, 0.0), "M": M}; r = Q3(6) / 2; c = (0.0, 3 * r2 / 2); Z["S"] = c; Z["X"], Z["Y"] = foot(c, Z["A"], M), foot(c, Z["B"], M); assert near(dist(c, Z["X"]), r) and near(dist(Z["A"], M), 3 * s)
keep(draw("p-duke12", "The section of the regular tetrahedron through edge AB and the midpoint M of the opposite edge, with the inscribed sphere", "The section through edge $AB$ and the midpoint $M$ of the opposite edge. The sphere touches two faces along $MA$ and $MB$.", Z, given="ABMA", key="SX SY", circ=[("S", r, "key2")], right="X:SA Y:SB", lens="AB=6; SX=r", names={"X": "", "Y": ""}))
Z = {"A": (-3 * r2, 0.0), "C": (3 * r2, 0.0), "E": (0.0, 4.5), "O": (0.0, .25), "M": O}; assert near(dist(Z["O"], Z["A"]), 17 / 4) and near(dist(Z["O"], Z["E"]), 17 / 4)
keep(draw("p-aime22", "The section of the pyramid through a diagonal of its base, with the sphere", "The section through a diagonal of the base. $O$ is $\\frac14$ above the base.", Z, given="ACEA", key="OA OE OC", circ=[("O", 17 / 4, "key2")], names={"M": ""}, hide="M", at={"O": 50}))
Z = sp(cube, o=(0, 0, 0), a=(1, 1, 0), b=(0, 1, 1), c=(1, 0, 1), ab=(1, 2, 1), ac=(2, 1, 1), bc=(1, 1, 2), t=(2, 2, 2)); Z = {k.replace("ab", "p").replace("ac", "q").replace("bc", "r"): v for k, v in Z.items()}
keep(draw("ex-matrix", "The parallelepiped on the vectors a, b and c", "The image of the unit cube: the parallelepiped on $\\mathbf a$, $\\mathbf b$, $\\mathbf c$.", Z, given="aq cq cr rt qt br", aux="ap bp pt", arrows="oa ob oc", names={k: "" for k in "opqrt"}, hide="p q r t"))
Z = {"O": O, "M": (0.0, 3.0), "P": (4.0, 3.0), "Q": (-4.0, 3.0), "a": (-6.0, 3.0), "b": (6.0, 3.0)}
keep(draw("c-section", "The sphere of radius 5 and the plane z = 3 seen from the side", "Seen from the side: the plane is a line, and the circle's radius is $MP$.", Z, given="ab", key="MP", key2="OP", aux="OM", circ=[("O", 5, g)], right="M:OP", lens="OM=3; OP=5", hide="a b Q", at={"M": 120, "P": 40}))
a, b, c = Q3(32), Q3(65), Q3(72); Z = {k.replace("v000", "P").replace("v111", "O"): v for k, v in box3(cube, b, a, c).items()}
keep(draw("ex-amc26a", "The box with opposite corners P and O whose edges are the distances from O to the three planes", "The edges of the box are the distances from $O$ to the three planes, and $OP$ is its diagonal.", Z, given=CUBE.replace("v000", "P").replace("v111", "O"), aux=CHID.replace("v000", "P"), key="OP", hide=" ".join(k for k in Z if k[0] == "v"), at={"P": 220, "O": 40}))
Z = {"P": (0.0, 2.0), "O": O, "Q": (4.6, 0.0), "C": (0.0, 1.0), "a": (-1.6, 0.0), "b": (5.4, 0.0)}; Z["Q′"] = foot(O, Z["P"], Z["Q"]); assert near(dist(Z["Q′"], Z["C"]), 1)
keep(draw("p-bmt15", "The section of the sphere through its top point P and the point Q of the plane z = 0", "The section through $P$, $Q$ and the center, with $Q$ drawn too close. $OQ'\\perp PQ$.", Z, given="ab", key="P-Q′", key2="Q′-Q", aux="PO O-Q′", circ=[("C", 1, g)], right="Q′:OP", names={"C": ""}, hide="a b", at={"O": -90, "Q": -90, "P": 90, "Q′": 40}))
Z = {"A": (0.0, 10.5), "B": (0.0, 1.0), "a": (-7.0, 5.0), "b": (7.0, 5.0)}; Z["P"], Z["Q"] = (-2.0, 5.0), (2.0, 5.0)
keep(draw("p-ahsme96c", "The two balls seen from the side with the plane z = 5 through their overlap", "Seen from the side. The plane $z=5$ is the only integer level in the overlap.", Z, key="ab", circ=[("A", 6, g), ("B", 4.5, g)], names={"P": "", "Q": ""}, hide="a b P Q", tags=[((7.0, 5.0), "z = 5", 90)], at={"A": 90, "B": -90}))
d = 2 * Q3(5); Z = {"C": (0.0, 1.0), "O": O, "L": (d, 0.0), "a": (-1.6, 0.0), "b": (d + .7, 0.0)}; Z["T"] = [t for t in tangents(Z["L"], Z["C"], 1) if t[1] > .1][0]; assert near(Z["T"][1], 40 / 21); e = lerp(Z["L"], Z["T"], 1.3); Z["e"] = e
keep(draw("p-cmimc17", "The sphere standing on the xy-plane with the tangent plane at T, seen along the line where the planes meet", "Seen along the line $2x+y=10$, which is the point $L$.", Z, given="ab", key="Le", aux="CT", circ=[("C", 1, g)], right="T:CL", hide="a b e", at={"O": -90, "L": -90, "T": 60, "C": 200}))
x = Q3(560); Z = {"A": O, "B": (x, 0.0), "P": (0.0, 4.0), "Q": (x, 8.0), "H": (x, 4.0), "a": (-12.0, 0.0), "b": (x + 14, 0.0)}; assert near(dist(Z["P"], Z["Q"]), 24)
keep(draw("p-aime22b", "The spheres of radii 11 and 13 from the side with their centers above A and B", "The spheres of radii $11$ and $13$ from the side. Their centers are $24$ apart, at heights $4$ and $8$.", Z, given="ab", key="PQ", aux="PHB AP HQ", circ=[("P", 11, g), ("Q", 13, g)], right="H:PQ", lens="PQ!=24", names={"P": "", "Q": "", "H": ""}, hide="a b H", at={"A": -90, "B": -90}, width=460))
u, v, w = (3.2, 0, 0), (.6, 2.8, 0), (.5, .3, 2.4); pp = {"v%d%d%d" % (i, j, k): cube(tuple(i * a + j * b + k * c for a, b, c in zip(u, v, w))) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
keep(draw("r-cmimc16", "A parallelepiped with its four space diagonals", "The four space diagonals.", pp, given=CUBE, aux=CHID, key="v000-v111 v100-v011", key2="v010-v101 v001-v110", hide=" ".join(pp)))
Z = sp(cube, A=(0, 0, 0), B=(3, 0, 0), C=(4.4, 10, 0), D=(1.0, 8 * s / 2, 4), H=(1.0, 8 * s / 2, 0), M=(1.0, 0, 0))
keep(draw("r-aime84", "The tetrahedron with face ABC lying flat, the height DH and the altitude DM of face ABD", "$DM=8$ in face $ABD$, and $\\angle DMH=30^\\circ$ is the angle between the faces.", Z, given="ABC BD CD AD", aux="AC MH", key="DM", key2="DH", right="", lens="AB=3; DH=4", at={"M": -90}))
Z = box3(cube, 2, 2, 2)
keep(draw("r-umd98", "The regular tetrahedron on alternate vertices of a cube", "Alternate vertices of a cube are the vertices of a regular tetrahedron.", Z, given=CUBE, aux=CHID + " v000-v011", key="v000-v110-v101-v000 v110-v011-v101", hide=" ".join(Z)))
Z = {"P": (r2, Q3(12)), "O": O, "F": (r2, 0.0), "Q": (r2, -Q3(12)), "a": (-1.6, 0.0), "b": (3.4, 0.0)}
keep(draw("r-reflect", "The point (1, 2, 3) and its image on the two sides of the plane, seen edge-on", "The plane is seen edge-on. The two distances to it are $2\\sqrt3$.", Z, given="ab", key="PQ", aux="PO OQ", right="F:PO", lens="PF=2√3; FQ=2√3", names={"P": "(1, 2, 3)", "Q": "(−3, −2, −1)", "F": ""}, hide="a b", at={"O": 200, "P": 90, "Q": -90}))
Z = box3(cube, 2, 2, 2)
keep(draw("r-diag", "Two face diagonals of a cube from the same vertex and the diagonal joining their ends", "The three face diagonals form an equilateral triangle.", Z, given=CUBE, aux=CHID, key="v100-v001 v100-v111", key2="v001-v111", ang="v100:v001-v111=60°", hide=" ".join(Z), rad=34))
Z = box3(cube, 2, 2, 2); Z.update(sp(cube, X=(1, 1, 1), Y=(2, 1, 0))); assert near(d3((1, 1, 1), (2, 1, 0)) / 2, r2 / 2)
keep(draw("r-skew", "The cube with a space diagonal, an edge and their common perpendicular XY", "$X$ is the midpoint of the diagonal and $Y$ the midpoint of the edge.", Z, given=CUBE, aux=CHID, key="v000-v111", key2="XY", hide=" ".join(k for k in Z if k[0] == "v"), at={"X": 110, "Y": -30}))
Z = {"O": O, "A": (r2, 1.0), "B": (-r2, 1.0), "C": (-r2, -1.0), "D": (r2, -1.0), "a": (-3.1, 0.0), "b": (3.1, 0.0), "c": (0.0, -3.1), "d": (0.0, 3.1)}; Z["T"] = mul(unit(Z["A"]), 1 + s)
keep(draw("r-amc05", "The section through the centers of four of the spheres and the containing sphere", "The section through four of the centers. The farthest point of a small sphere is $\\sqrt3+1$ from $O$.", Z, key="OA", key2="AT", aux="ab cd", circ=[("A", 1, g), ("B", 1, g), ("C", 1, g), ("D", 1, g), ("O", 1 + s, "key")], lens="OA=√3; AT=1", names={k: "" for k in "ABCDT"}, hide="a b c d", at={"O": 225}))
Z = {"A": O, "B": (6.0, 0.0), "C": (0.0, 4.0), "G": (2.0, 4 / 3), "D": (42 / 13, 124 / 39)}; Z["F"] = mid(Z["G"], Z["D"]); assert near(dist(refl(Z["G"], Z["B"], Z["C"]), Z["D"]), 0)
keep(draw("ch-aime26a", "Triangle ABC in the plane P with its centroid G and the reflection D of G in BC", "The points of tangency in the plane $\\mathcal P$. The radii at $A$, $B$, $C$ are $1$, $2$, $3$.", Z, given="ABCA", key="GD", right="A:BC F:GB", ticks="GF FD", lens="AB=6; AC=4", names={"F": ""}))
Z = sp(cube, A=(-5, 0, 0), B=(5, 0, 0), C=(0, 9, 12), D=(0, -9, 12), S=(0, 0, 25 / 3), R=(0, 0, 75 / 16), M=(0, 0, 0), N=(0, 0, 12))
keep(draw("ch-aime26b", "The tetrahedron ABCD with S and R on the line joining the midpoints of AB and CD", "$S$ and $R$ are on the axis of symmetry $MN$.", Z, given="ABDA DC BC", aux="AC", key="MN", lens="MB=5; CN=9", at={"S": 0, "R": 0, "M": -90, "N": 120}))
a, b, c = 15.0, 5.0, 10.0; t = (a * a) / (a * a + c * c); Z = box3(cube, a, b, c); Z.update(sp(cube, X=(a * t, b * t, c * t), Y=(a, b * t, 0))); assert near(d3((a * t, b * t, c * t), (a, b * t, 0)), 30 / Q3(13))
keep(draw("ch-aime86", "The box with a space diagonal, an edge it does not meet and the common perpendicular XY", "One of the three distances: $XY$ is perpendicular to the diagonal and to the edge.", Z, given=CUBE, aux=CHID, key="v000-v111", key2="XY", hide=" ".join(k for k in Z if k[0] == "v"), at={"X": 110, "Y": -40}))
m = 100 * s; w = Q3(810000 - 480000); p, q = (900 + w) / 2, (900 - w) / 2; Z = {"M": (-m, 0.0), "Z": O, "C": (2 * m, 0.0), "P": (0.0, p), "Q": (0.0, -q), "O": (0.0, (p - q) / 2)}; assert near(angle_at(Z["M"], Z["P"], Z["Q"]), 120) and near(dist(Z["O"], Z["C"]), 450)
keep(draw("ch-aime16", "The section through P, Q, C and the midpoint M of AB, with O on the axis PQ", "The section through $P$, $Q$, $C$ and the midpoint $M$ of $AB$. $OP=OQ=OC=d$.", Z, given="MC", key="MP MQ", key2="PQ", aux="OC", circ=[("O", 450, "aux")], ang="M:PQ=120°", at={"Z": 40, "M": 215, "O": 30}))
Z = {"v%d%d%d" % (i, j, k): octant((12 * i, 12 * j, 12 * k), .5, .2) for i in (0, 1) for j in (0, 1) for k in (0, 1)}; Z = {{"v000": "B", "v100": "A", "v010": "C", "v001": "G", "v110": "D", "v011": "F"}.get(k, k): v for k, v in Z.items()}; Z.update(sp(lambda p: octant(p, .5, .2), P=(0, 7, 5), R=(60 / 7, 12, 60 / 7), h=(0, 7, 0), i=(0, 0, 5)))
keep(draw("ch-aime02", "The cube with the beam from A to P on the far face and on to R on the next face", "$P$ is on the back face $BCFG$, and the beam goes on to $R$ on the face $CDF$.", Z, given="A-D-v111-v101-A D-C-F-v111 F-G-v101", aux="A-B-C B-G hPi", key="APR", hide="v111 v101 h i", at={"P": 100, "R": -20}))
Z = {"T": (0.0, 4.0), "F₁": (3.0, 0.0), "S": (2.4, .8), "K": (-1.5, 0.0), "O": O}; Z["H"] = foot(Z["T"], Z["K"], Z["S"]); assert near(dist(Z["T"], Z["H"]), 144 / Q3(1585))
keep(draw("ch-aime06", "The section of the tripod through T and the broken leg, with the old ground and the new ground", "The section through $T$ and the broken leg $TS$. $K$ is the midpoint of $F_2F_3$, and $KS$ is the new ground.", Z, given="T-S K-F₁", key="KS", key2="TH", aux="S-F₁ TO", right="H:TS", lens="TS=4; TO!=4", at={"O": -90, "F₁": -45, "H": -60, "S": 20, "K": 200}))
# ---- end of the figure pass ----
out = ("// Generated by tools/curriculum/figures/g2_14.py; do not edit by hand.\n"
       "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
       f"window.MATH_CURRICULUM_FIGURES[{json.dumps(KEY)}] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    if not OUT.exists() or OUT.read_text() != out: print(f"{OUT.name} is stale: run {Path(__file__).name}"); sys.exit(1)
    print(f"{OUT.name}: {len(FIGS)} figures up to date")
else:
    OUT.write_text(out); print(f"wrote {OUT.name}: {len(FIGS)} figures")
