#!/usr/bin/env python3
"""Figures for geometry-2/G2.13 (Vectors, Dot Products and Analytic Geometry), drawn with figlib from exact
coordinates. Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.13-figures.js.

usage: python3 tools/curriculum/figures/g2_13.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.13"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.13-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def det(u, v): return u[0] * v[1] - u[1] * v[0]
def meet(p, u, q, v):
    d = det(u, v); w = sub(q, p); s = det(w, v) / d; return pt(p, u, s)

# ---- adding vectors: the triangle and the parallelogram ----
O = (0.0, 0.0); u = (3.0, 0.8); v = (1.0, 2.2); w = add(u, v)
assert close(dist(O, w) ** 2, dot(u, u) + dot(v, v) + 2 * dot(u, v))
f = Fig("vector-add", "Vectors u and v placed head to tail, their sum u plus v from the start of u to the end of v, and the same sum as the diagonal of the parallelogram on u and v",
        "Adding vectors. Following $\\mathbf u$ and then $\\mathbf v$ is the single displacement $\\mathbf u+\\mathbf v$. Starting with $\\mathbf v$ instead (dashed) ends at the same point: the sum is the diagonal of the parallelogram, and $\\mathbf u+\\mathbf v=\\mathbf v+\\mathbf u$.",
        (-0.8, 4.8, -0.8, 3.6), width=330)
f.arrow(v, w, "aux"); f.arrow(O, v, "aux")
f.arrow(O, u, "given"); f.arrow(u, w, "given"); f.arrow(O, w, "key")
f.vec(O, u, "u", side=-1); f.vec(u, w, "v", side=-1); f.vec(O, w, "u+v", side=1)
keep(f)

# ---- points of a line: P = A + t(B - A) ----
A = (0.0, 0.0); B = (2.0, 0.8); d = sub(B, A)
pts = [(t, pt(A, d, t)) for t in (-0.5, 0, 0.5, 1, 2)]
f = Fig("line-param", "The line through A and B with the points A plus t times B minus A marked for t equal to minus one half, 0, one half, 1 and 2",
        "The points $A+t(B-A)$ of line $AB$. The segment is $0\\le t\\le1$; beyond $B$ the parameter is greater than $1$, and behind $A$ it is negative. The point with $t=2$ divides $AB$ externally: it is twice as far from $A$ as from $B$.",
        (-1.6, 4.6, -1.2, 2.4), width=360)
f.seg(pt(A, d, -0.75), pt(A, d, 2.25), "given"); f.seg(A, B, "key")
for t, p in pts:
    if t == 0: f.point(p, "A", at=110)
    elif t == 1: f.point(p, "B", at=110)
    else: f.dot(p)
for t, txt in ((-0.5, "t = −½"), (0, "t = 0"), (0.5, "t = ½"), (1, "t = 1"), (2, "t = 2")):
    f.tag(pt(A, d, t), txt, at=-70)
keep(f)

# ---- the opening: two unit vectors and their sum (2018 AMC 12A 23), drawn with PU = AG enlarged ----
P = (0.0, 0.0); A_ = (10.0, 0.0)
T = meet(P, deg(36), A_, deg(124)); L = 2.6                  # not to scale: PU = AG = 2.6 instead of 1
U = pt(P, deg(36), L); G = pt(A_, deg(124), L); M = lerp(P, A_, .5); N = lerp(U, G, .5)
e1, e2 = mul(deg(36), L), mul(deg(124), L)
assert close(dist(sub(N, M), mul(add(e1, e2), .5)), 0)        # N - M is half the sum
th = math.degrees(math.atan2(N[1] - M[1], N[0] - M[0])); assert close(th, 80, 1e-9)
f = Fig("unit-sum", "Triangle PAT with U on TP and G on TA at equal distances from P and A; the midpoints M of PA and N of UG; copies of the vectors PU and AG drawn from M form a rhombus whose diagonal lies along MN",
        "Not to scale ($PU=AG$ drawn larger). $N-M=\\tfrac12\\big((U-P)+(G-A)\\big)$. Copied to $M$ (dashed), the two equal vectors span a rhombus, so their sum, and with it $MN$, bisects the angle between the directions of $PT$ and $AT$.",
        (-1.0, 11.0, -0.9, 7.8), width=420)
f.seg(P, A_, "given"); f.seg(P, T, "given"); f.seg(A_, T, "given")
f.arrow(P, U, "key"); f.arrow(A_, G, "key2")
f.arrow(M, add(M, e1), "aux"); f.arrow(M, add(M, e2), "aux"); f.seg(add(M, e1), add(M, add(e1, e2)), "aux"); f.seg(add(M, e2), add(M, add(e1, e2)), "aux")
f.seg(M, N, "key"); f.seg(U, G, "given")
for X_, n_, at in ((P, "P", 200), (A_, "A", -20), (T, "T", 90), (U, "U", 150), (G, "G", 20), (M, "M", -90), (N, "N", 60)): f.point(X_, n_, at=at)
keep(f)

# ---- two directions: 2009 AIME I 4 with readable ratios ----
A = (0.0, 0.0); ub = (5.0, 0.0); vd = (1.4, 3.0); B = ub; D = vd; C = add(ub, vd)
a, b = 0.35, 0.45; Mq = mul(ub, a); Nq = mul(vd, b)
Pq = meet(A, C, Mq, sub(Nq, Mq)); s = dist(A, Pq) / dist(A, C); assert close(1 / s, 1 / a + 1 / b)
f = Fig("two-directions", "Parallelogram ABCD with M on AB and N on AD; the diagonal AC meets MN at P",
        "Not to scale. With $\\mathbf u=\\overrightarrow{AB}$ and $\\mathbf v=\\overrightarrow{AD}$, the point $P$ is a multiple of $\\mathbf u+\\mathbf v$ (on $AC$) and a weighted average of $M$ and $N$ (on $MN$). Comparing the coefficients of $\\mathbf u$ and $\\mathbf v$ locates it.",
        (-0.8, 7.2, -0.8, 3.8), width=380)
f.seg(B, C, "given"); f.seg(C, D, "given"); f.seg(A, C, "given"); f.seg(Mq, Nq, "key2")
f.arrow(A, B, "key"); f.arrow(A, D, "key")
for X_, n_, at in ((A, "A", 225), (B, "B", -45), (C, "C", 45), (D, "D", 135), (Mq, "M", -90), (Nq, "N", 180), (Pq, "P", -15)): f.point(X_, n_, at=at)
f.vec(A, lerp(A, B, 0.8), "u", side=-1); f.vec(A, lerp(A, D, 0.75), "v", side=1)
keep(f)

# ---- the dot product from the law of cosines ----
O = (0.0, 0.0); u = (4.2, 0.6); v = (1.3, 2.9)
c = dot(u, v) / (math.hypot(*u) * math.hypot(*v)); assert close(dist(u, v) ** 2, dot(u, u) + dot(v, v) - 2 * math.hypot(*u) * math.hypot(*v) * c)
f = Fig("dot-cos", "Vectors u and v from O with the angle theta between them, and the third side of the triangle, which is u minus v",
        "The triangle with sides $\\mathbf u$, $\\mathbf v$ and $\\mathbf u-\\mathbf v$. The law of cosines in this triangle, compared with the coordinate expansion of $|\\mathbf u-\\mathbf v|^2$, gives $\\mathbf u\\cdot\\mathbf v=|\\mathbf u|\\,|\\mathbf v|\\cos\\theta$.",
        (-0.8, 5.2, -0.8, 3.6), width=330)
f.arrow(O, u, "given"); f.arrow(O, v, "given"); f.arrow(v, u, "key")
f.angle(O, u, v, 1, 30, "key"); f.angle_label(O, u, v, "θ", 30)
f.point(O, "O", at=225); f.vec(O, u, "u", side=-1); f.vec(O, v, "v", side=1); f.vec(v, u, "u−v", side=1)
keep(f)

# ---- projection: u = p + w ----
O = (0.0, 0.0); vdir = (4.6, 1.15); u = (2.6, 2.7)
p = mul(vdir, dot(u, vdir) / dot(vdir, vdir)); wv = sub(u, p); assert close(dot(wv, vdir), 0)
f = Fig("projection", "A vector u split into a part p along the vector v and a part w perpendicular to v",
        "Splitting $\\mathbf u$ along $\\mathbf v$. The part $\\mathbf p$ is a multiple of $\\mathbf v$, and the rest $\\mathbf w=\\mathbf u-\\mathbf p$ is perpendicular to $\\mathbf v$; requiring $\\mathbf w\\cdot\\mathbf v=0$ finds the multiple.",
        (-0.8, 5.4, -0.8, 3.4), width=330)
f.arrow(O, vdir, "given"); f.arrow(O, u, "given"); f.arrow(O, p, "key"); f.arrow(p, u, "key2")
f.right(p, u, O, 10); f.point(O, "O", at=200)
f.vec(O, u, "u", side=1); f.vec(p, vdir, "v", side=-1); f.vec(O, p, "p", side=-1); f.vec(p, u, "w", side=-1)
keep(f)

# ---- foot of the perpendicular and reflection ----
A = (0.0, 0.0); dd = (2.0, 1.0); P = (3.0, 3.6)
F = pt(A, dd, dot(sub(P, A), dd) / dot(dd, dd)); P2 = sub(mul(F, 2), P)
assert close(dot(sub(P, F), dd), 0) and close(dist(P2, F), dist(P, F))
f = Fig("foot-reflect", "A line through A with direction d, a point P, the foot F of the perpendicular from P, and the reflection P prime of P in the line",
        "The foot $F$ is $A$ plus the projection of $\\overrightarrow{AP}$ on the direction $\\mathbf d$. Then $PF$ is the distance from $P$ to the line, and the reflection of $P$ is $P'=2F-P$.",
        (-1.2, 6.0, -1.6, 4.4), width=330)
f.seg(pt(A, dd, -0.5), pt(A, dd, 2.6), "given"); f.arrow(A, pt(A, dd, 0.9), "key2"); f.seg(A, P, "aux"); f.seg(P, P2, "key")
f.right(F, P, A, 10)
for X_, n_, at in ((A, "A", 250), (P, "P", 90), (F, "F", -45), (P2, "P′", -60)): f.point(X_, n_, at=at)
f.vec(A, pt(A, dd, 0.9), "d", side=1)
keep(f)

# ---- 2021 BMT Geometry 7: the hexagon and the line through B ----
sd = math.sqrt(148 / 3); sc = 0.45                     # drawn at scale 0.45
phi = math.degrees(math.asin(7 / sd)); assert close(sd * math.sin(math.radians(120 - phi)), 4, 1e-9)
B = (0.0, 0.0); A = (sd * sc, 0.0); c0 = (sd * sc * .5, sd * sc * math.sqrt(3) / 2)
H = [B] + [None] * 5
def rotp(p_, c_, dg):
    t_ = math.radians(dg); x_, y_ = p_[0] - c_[0], p_[1] - c_[1]
    return (c_[0] + x_ * math.cos(t_) - y_ * math.sin(t_), c_[1] + x_ * math.sin(t_) + y_ * math.cos(t_))
hexa = [rotp(B, c0, 60 * k) for k in range(6)]           # B, A, F, E, D, C going counterclockwise about the center
Bq, Aq, Fq, Eq, Dq, Cq = hexa
assert close(dist(Aq, A), 0) and close(math.degrees(math.atan2(Cq[1], Cq[0])), 120)
ld = deg(phi); FA = foot(Aq, B, ld); FC = foot(Cq, B, ld)
assert close(dist(Aq, FA) / sc, 7, 1e-9) and close(dist(Cq, FC) / sc, 4, 1e-9)
f = Fig("hexagon-line", "Regular hexagon ABCDEF and a line through B inside the hexagon; the perpendiculars from A and C to the line, of lengths 7 and 4",
        "The distances from $A$ and $C$ to a line through $B$ are the components of $\\overrightarrow{BA}$ and $\\overrightarrow{BC}$ along a unit vector perpendicular to the line. The two vectors have the same length and make $120^\\circ$.",
        (-3.0, 5.8, -1.0, 6.8), width=340)
for i in range(6): f.seg(hexa[i], hexa[(i + 1) % 6], "given")
f.seg(pt(B, ld, -0.6), pt(B, ld, 5.6), "key"); f.seg(Aq, FA, "key2"); f.seg(Cq, FC, "key2")
f.right(FA, Aq, B, 9); f.right(FC, Cq, B, 9)
for X_, n_, at in ((Aq, "A", -30), (Bq, "B", 230), (Cq, "C", 180), (Dq, "D", 150), (Eq, "E", 60), (Fq, "F", 0)): f.point(X_, n_, at=at)
f.length(Aq, FA, "7", side=1); f.length(Cq, FC, "4", side=-1)
keep(f)

# ---- the determinant as twice the signed area ----
O = (0.0, 0.0); u = (4.0, 0.9); v = (1.2, 2.8); up = (-u[1], u[0])
h = dot(up, v) / math.hypot(*u); Fv = foot(v, O, u); assert close(dist(v, Fv), h) and close(det(u, v), dot(up, v))
f = Fig("det-area", "Triangle with sides u and v from O; the vector u rotated a quarter turn counterclockwise; the height from the tip of v to the line of u",
        "Rotating $\\mathbf u=(a,b)$ a quarter turn counterclockwise gives $\\mathbf u^\\perp=(-b,a)$, of the same length. Its dot product with $\\mathbf v$ is $|\\mathbf u|$ times the height of $\\mathbf v$ above the line of $\\mathbf u$: twice the shaded area, positive because $\\mathbf v$ is counterclockwise from $\\mathbf u$.",
        (-1.6, 5.0, -0.8, 4.4), width=330)
f.poly([O, u, v]); f.arrow(O, u, "given"); f.arrow(O, v, "given"); f.arrow(O, up, "aux"); f.seg(v, Fv, "key"); f.seg(u, v, "given")
f.right(Fv, v, O, 9); f.point(O, "O", at=225)
f.vec(O, u, "u", side=-1); f.vec(O, v, "v", side=1); f.vec(O, up, "u⊥", side=1)
keep(f)

# ---- 1978 AHSME 29: the extended quadrilateral (a generic convex quadrilateral) ----
Q = [(0.0, 0.0), (2.6, -0.3), (3.1, 2.0), (0.6, 2.4)]           # A, B, C, D
Ap, Bp, Cp, Dp = (sub(mul(Q[i], 2), Q[(i - 1) % 4]) for i in range(4))  # A' = 2A - D, B' = 2B - A, ...
def shoe(ps): return abs(sum(det(ps[i], ps[(i + 1) % len(ps)]) for i in range(len(ps)))) / 2
assert close(shoe([Ap, Bp, Cp, Dp]), 5 * shoe(Q))
f = Fig("extended-quad", "Convex quadrilateral ABCD with each side extended past its end by its own length to A prime, B prime, C prime, D prime, and the larger quadrilateral A prime B prime C prime D prime",
        "Each side is extended by its own length: $B'=2B-A$, $C'=2C-B$, $D'=2D-C$, $A'=2A-D$. Whatever the shape, the outer quadrilateral has five times the area.",
        (-3.0, 6.4, -3.0, 5.2), width=360)
f.poly(Q); f.poly([Ap, Bp, Cp, Dp], "ff2")
for i in range(4): f.seg(Q[i], Q[(i + 1) % 4], "key")
for X_, Y_ in ((Q[0], Bp), (Q[1], Cp), (Q[2], Dp), (Q[3], Ap)): f.seg(X_, Y_, "aux")
for X_, Y_ in ((Ap, Bp), (Bp, Cp), (Cp, Dp), (Dp, Ap)): f.seg(X_, Y_, "given")
for X_, n_, at in ((Q[0], "A", 200), (Q[1], "B", -60), (Q[2], "C", 20), (Q[3], "D", 120), (Ap, "A′", 250), (Bp, "B′", -20), (Cp, "C′", 60), (Dp, "D′", 150)): f.point(X_, n_, at=at)
keep(f)

# ---- 1961 AHSME 36: perpendicular medians, origin at the centroid ----
a2, b2 = 4.0, 5.0                                         # |A|^2 = 4 * 5.4 ... scaled: |A| = 2, |B| = sqrt(5) * ... computed below
# choose A on the x-axis and B on the y-axis with the given sides: |A|^2 + 4|B|^2 = 49, 4|A|^2 + |B|^2 = 36
A2 = (4 * 36 - 49) / 15; B2 = (4 * 49 - 36) / 15
sc = 0.55; Aq = (math.sqrt(A2) * sc, 0.0); Bq = (0.0, math.sqrt(B2) * sc); Cq = mul(add(Aq, Bq), -1); G = (0.0, 0.0)
assert close(dist(Bq, Cq) / sc, 7) and close(dist(Aq, Cq) / sc, 6) and close((dist(Aq, Bq) / sc) ** 2, 17)
Dm = lerp(Bq, Cq, .5); Em = lerp(Aq, Cq, .5)
f = Fig("origin-g", "Triangle ABC with its centroid G as origin; the medians AD and BE are perpendicular at G",
        "With the centroid $G$ as origin, $A+B+C=\\mathbf 0$. The median from $A$ runs along $A$ itself and the median from $B$ along $B$, so perpendicular medians mean $A\\cdot B=0$.",
        (-3.4, 2.6, -3.4, 2.4), width=300)
for X_, Y_ in ((Aq, Bq), (Bq, Cq), (Cq, Aq)): f.seg(X_, Y_, "given")
f.seg(Aq, Dm, "key"); f.seg(Bq, Em, "key2"); f.right(G, Aq, Bq, 9)
for X_, n_, at in ((Aq, "A", -20), (Bq, "B", 80), (Cq, "C", 225), (G, "G", 45), (Dm, "D", 170), (Em, "E", -80)): f.point(X_, n_, at=at)
keep(f)

# ---- 2024 AMC 12A 7: the sum pairs off to 2024 BM (drawn with 8 points instead of 2024) ----
B = (0.0, 0.0); A = (0.0, 3.2); C = (3.2, 0.0); Mm = lerp(A, C, .5); n8 = 8
P8 = [lerp(A, C, i / (n8 + 1)) for i in range(1, n8 + 1)]
for i in range(n8 // 2): assert close(dist(lerp(P8[i], P8[n8 - 1 - i], .5), Mm), 0)
f = Fig("amc24", "Right isosceles triangle ABC with the right angle at B and equally spaced points on the hypotenuse AC; two points symmetric about the midpoint M are joined to B, and their vectors add to twice BM",
        "Drawn with $8$ points instead of $2024$. Points symmetric about the midpoint $M$ of $AC$ have vectors from $B$ that add to $2\\,\\overrightarrow{BM}$ (one pair shown), so the whole sum is the number of points times $\\overrightarrow{BM}$.",
        (-0.8, 4.2, -0.8, 4.0), width=300)
f.seg(A, B, "given"); f.seg(B, C, "given"); f.seg(A, C, "given")
for q in P8: f.dot(q)
f.arrow(B, P8[1], "key2"); f.arrow(B, P8[n8 - 2], "key2"); f.arrow(B, Mm, "key")
for X_, n_, at in ((A, "A", 135), (B, "B", 225), (C, "C", -45), (Mm, "M", 45)): f.point(X_, n_, at=at)
keep(f)

# ---- 2006 AMC 10B 20: the rectangle (scaled; the right angle at A fixes D) ----
sc = 1 / 500; A = (6 * sc, -22 * sc); B = (2006 * sc, 178 * sc); ADv = (2.0, -20.0)
assert close(dot(sub((2006.0, 178.0), (6.0, -22.0)), ADv), 0)
Dd = add(A, mul(ADv, 0.09)); Cc = add(B, sub(Dd, A))
f = Fig("amc06", "Rectangle ABCD with A and B given by coordinates; D lies on the line through A perpendicular to AB",
        "Not to scale ($AD$ drawn longer). The unknown $y$ is fixed by one condition, $\\overrightarrow{AB}\\cdot\\overrightarrow{AD}=0$; then the area is $|\\overrightarrow{AB}|\\cdot|\\overrightarrow{AD}|$.",
        (-0.6, 4.6, -2.4, 0.8), width=330)
f.arrow(A, B, "key"); f.arrow(A, Dd, "key2"); f.seg(B, Cc, "given"); f.seg(Cc, Dd, "given"); f.right(A, B, Dd, 10)
for X_, n_, at in ((A, "A", 150), (B, "B", 45), (Cc, "C", -45), (Dd, "D", 225)): f.point(X_, n_, at=at)
keep(f)

# ---- 1990 AIME 7: unit vectors, the bisector and the median ----
P = (-8.0, 5.0); Q = (-15.0, -19.0); R = (1.0, -7.0); sc = 0.16
Ps, Qs, Rs = mul(P, sc), mul(Q, sc), mul(R, sc)
eq = mul(sub(Q, P), 1 / 25); er = mul(sub(R, P), 1 / 15); bis = add(eq, er)
Dq = mul(add(mul(Q, 3), mul(R, 5)), 1 / 8); Mq = lerp(Q, R, .5)
assert close(det(sub(Dq, P), bis), 0)
L1 = 1.1
f = Fig("aime90", "Triangle PQR; unit vectors from P along PQ and PR, their sum along the bisector PD, and the median PM to the midpoint of QR for comparison",
        "Scaled down. The unit vectors along $PQ$ and $PR$ (heavy, drawn from $P$) add to a vector along the bisector $PD$. The median $PM$ (dashed) is a different line, because $PQ\\ne PR$.",
        (-3.0, 0.8, -3.6, 1.4), width=300)
f.seg(Ps, Qs, "given"); f.seg(Ps, Rs, "given"); f.seg(Qs, Rs, "given"); f.seg(Ps, mul(Dq, sc), "key"); f.seg(Ps, mul(Mq, sc), "aux")
f.arrow(Ps, add(Ps, mul(eq, L1)), "key2"); f.arrow(Ps, add(Ps, mul(er, L1)), "key2")
for X_, n_, at in ((Ps, "P", 90), (Qs, "Q", 225), (Rs, "R", -30), (mul(Dq, sc), "D", -90), (mul(Mq, sc), "M", -90)): f.point(X_, n_, at=at)
keep(f)

# ---- 2007 AMC 12A 13: the mouse, the line and the cheese ----
sc = 0.25; Cz = (12.0, 10.0); A = (4.0, -2.0); dd = (1.0, -5.0)
F = pt(A, dd, dot(sub(Cz, A), dd) / dot(dd, dd)); assert close(F[0], 2) and close(F[1], 8)
f = Fig("amc07", "The line y equals minus 5x plus 18 with the mouse's start A, the cheese C, and the foot F of the perpendicular from C to the line",
        "The mouse runs up the line from $A$. Its distance to the cheese $C$ shrinks until the foot $F$ of the perpendicular and grows after it, since $CX^2=CF^2+FX^2$.",
        (-0.8, 4.0, -1.0, 3.6), width=300)
f.seg(mul(pt(A, dd, 0.5), sc), mul(pt(A, dd, -3.1), sc), "given"); f.seg(mul(Cz, sc), mul(F, sc), "key"); f.right(mul(F, sc), mul(Cz, sc), mul(A, sc), 9)
f.arrow(mul(A, sc), mul(pt(A, dd, -0.8), sc), "key2")
for X_, n_, at in ((mul(A, sc), "A", 0), (mul(Cz, sc), "C", 0), (mul(F, sc), "F", 180)): f.point(X_, n_, at=at)
keep(f)

# ---- 2011 AIME I 3: the new axes ----
sc = 0.11; e1 = (12 / 13, 5 / 13); e2 = (-5 / 13, 12 / 13); A = (24.0, -1.0); B = (5.0, 6.0); P = (-14.0, 27.0)
O2 = meet(A, e1, B, e2); al = dot(sub(P, O2), e1); be = dot(sub(P, O2), e2); assert close(al + be, 31)
Fa = pt(O2, e1, al); Fb = pt(O2, e2, be)
f = Fig("aime11", "The perpendicular lines L and M meeting at O prime, with A on L and B on M; the point P and the feet of its perpendiculars on the two new axes",
        "The new coordinates of $P$ are the projections of $\\overrightarrow{O'P}$ on unit vectors along $L$ and $M$ (dashed: the feet). Here the first is negative and the second positive.",
        (-2.6, 3.6, -1.0, 4.4), width=320)
f.seg(mul(pt(O2, e1, -16), sc), mul(pt(O2, e1, 18), sc), "given"); f.seg(mul(pt(O2, e2, -6), sc), mul(pt(O2, e2, 40), sc), "given")
f.seg(mul(P, sc), mul(Fa, sc), "aux"); f.seg(mul(P, sc), mul(Fb, sc), "aux"); f.arrow(mul(O2, sc), mul(P, sc), "key")
for X_, n_, at in ((mul(O2, sc), "O′", -60), (mul(A, sc), "A", -90), (mul(B, sc), "B", 0), (mul(P, sc), "P", 90)): f.point(X_, n_, at=at)
f.tag(mul(pt(O2, e1, 17), sc), "L", at=-60); f.tag(mul(pt(O2, e2, 39), sc), "M", at=0)
keep(f)

# ---- 1987 AHSME 25: drawn in the affine coordinates (x, 12y - 5x), where AB is horizontal ----
sx, sw = 0.1, 0.55; S_ = lambda p: (p[0] * sx, (12 * p[1] - 5 * p[0]) * sw)
A = (0.0, 0.0); B = (36.0, 15.0); Cm = (7.0, 3.0); assert det(B, Cm) == 3 and 12 * 3 - 5 * 7 == 1
f = Fig("ahsme87", "Lattice points drawn on horizontal levels where 12y minus 5x is constant; the segment AB on level 0, and the lattice point C at 7, 3 on level 1, one of the nearest levels",
        "Not to scale: drawn with $12y-5x$ as the height, which keeps lines and parallels. Every lattice point lies on a level $12y-5x=k$; the nearest levels to $AB$ are $k=\\pm1$ (dashed), and $C=(7,3)$ on level $1$ gives $[ABC]=\\frac32$.",
        (-0.8, 4.4, -2.4, 2.4), width=340)
for k in (-2, -1, 1, 2):
    for gx in range(-2, 40):
        if (5 * gx + k) % 12 == 0 and 0 <= gx <= 37: f.dot(S_((gx, (5 * gx + k) // 12)), r=2.2)
for k in (1, -1): f.seg((-0.3, k * sw), (3.9, k * sw), "aux")
f.poly([S_(A), S_(B), S_(Cm)]); f.seg(S_(A), S_(B), "given"); f.seg(S_(A), S_(Cm), "key"); f.seg(S_(B), S_(Cm), "key")
for X_, n_, at in ((A, "A", 200), (B, "B", -20), (Cm, "C", 90)): f.point(S_(X_), n_, at=at)
keep(f)

# ---- 2010 ARML 9: two points on xy = 120 and their parallelogram ----
sc = 0.18; A = (10.0, 12.0); B = (12.0, 10.0); X = add(A, B); assert abs(det(A, B)) == 44
f = Fig("arml10", "The hyperbola xy equals 120 with the points A at 10, 12 and B at 12, 10, and the parallelogram A O B X",
        "$A=(10,12)$ and $B=(12,10)$ on $xy=120$ give the parallelogram $AOBX$ of area $|\\det(A,B)|=44$, the smallest possible.",
        (-0.8, 5.0, -0.8, 5.0), width=300)
f.curve([mul((x, 120 / x), sc) for x in [6 + k * 0.1 for k in range(0, 161)]], "given")
f.poly([(0, 0), mul(A, sc), mul(X, sc), mul(B, sc)]); f.arrow((0, 0), mul(A, sc), "key"); f.arrow((0, 0), mul(B, sc), "key2")
f.seg(mul(A, sc), mul(X, sc), "aux"); f.seg(mul(B, sc), mul(X, sc), "aux")
for X_, n_, at in (((0, 0), "O", 225), (mul(A, sc), "A", 135), (mul(B, sc), "B", -45), (mul(X, sc), "X", 45)): f.point(X_, n_, at=at)
keep(f)

# ---- the 13-14-15 triangle: O and H ----
sc = 0.25; B = (0.0, 0.0); C = (14.0, 0.0); A = (5.0, 12.0); O = (7.0, 33 / 8); H = (5.0, 15 / 4)
assert close(dot(sub(H, B), sub(A, C)), 0) and close(dist(O, H) ** 2, 265 / 64)
f = Fig("oh", "The 13-14-15 triangle with its circumcenter O, its orthocenter H on the altitude from A, and the segment OH",
        "The $13$–$14$–$15$ triangle with its circumcenter $O$ and orthocenter $H$ (dashed: two altitudes). $OH^2=9R^2-(a^2+b^2+c^2)=\\frac{265}{64}$.",
        (-0.8, 4.4, -0.8, 3.8), width=320)
for X_, Y_ in ((A, B), (B, C), (C, A)): f.seg(mul(X_, sc), mul(Y_, sc), "given")
f.seg(mul(A, sc), mul((5.0, 0.0), sc), "aux"); f.seg(mul(B, sc), mul(foot(B, A, C), sc), "aux"); f.seg(mul(O, sc), mul(H, sc), "key")
for X_, n_, at in ((mul(A, sc), "A", 90), (mul(B, sc), "B", 225), (mul(C, sc), "C", -45), (mul(O, sc), "O", 0), (mul(H, sc), "H", 180)): f.point(X_, n_, at=at)
keep(f)

# ---- 2018 AMC 12B 13: centroids as a dilation of the midpoint square ----
sc = 0.1; Sq = [(0.0, 0.0), (30.0, 0.0), (30.0, 30.0), (0.0, 30.0)]
x = (144 - 676 + 900) / 60; P = (x, math.sqrt(144 - x * x))
Mid = [lerp(Sq[i], Sq[(i + 1) % 4], .5) for i in range(4)]; Gs = [lerp(P, m, 2 / 3) for m in Mid]
for i in range(4): assert close(dist(Gs[i], mul(add(add(Sq[i], Sq[(i + 1) % 4]), P), 1 / 3)), 0)
f = Fig("amc18", "Square ABCD with an interior point P; the midpoints of the sides form a square, and the four centroids form that square shrunk by two thirds about P",
        "The centroid of $ABP$ is the point $\\frac23$ of the way from $P$ to the midpoint of $AB$. So the four centroids (shaded) form the midpoint square (dashed) shrunk by $\\frac23$ about $P$.",
        (-0.8, 3.8, -0.8, 3.8), width=300)
for i in range(4): f.seg(mul(Sq[i], sc), mul(Sq[(i + 1) % 4], sc), "given")
for i in range(4): f.seg(mul(Mid[i], sc), mul(Mid[(i + 1) % 4], sc), "aux"); f.seg(mul(P, sc), mul(Mid[i], sc), "aux")
f.poly([mul(g, sc) for g in Gs])
for i in range(4): f.seg(mul(Gs[i], sc), mul(Gs[(i + 1) % 4], sc), "key")
for X_, n_, at in ((Sq[0], "A", 225), (Sq[1], "B", -45), (Sq[2], "C", 45), (Sq[3], "D", 135)): f.point(mul(X_, sc), n_, at=at)
f.point(mul(P, sc), "P", at=-100)
keep(f)

out = ("// Generated by tools/curriculum/figures/g2_13.py; do not edit by hand.\n"
       "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
       f"window.MATH_CURRICULUM_FIGURES[{json.dumps(KEY)}] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    if not OUT.exists() or OUT.read_text() != out: print(f"{OUT.name} is stale: run {Path(__file__).name}"); sys.exit(1)
    print(f"{OUT.name}: {len(FIGS)} figures up to date")
else:
    OUT.write_text(out); print(f"wrote {OUT.name}: {len(FIGS)} figures")
