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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
det = lambda a, b: a[0] * b[1] - a[1] * b[0]
cen = lambda *p: (sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p))
Z = {"O": O, "A": mul(deg(5), 3), "B": mul(deg(65), 3)}; Z["C"] = add(Z["A"], Z["B"])
keep(draw("c-open", "Two equal vectors OA and OB and their sum OC, the diagonal of a rhombus", "Two equal vectors and their sum: $OACB$ is a rhombus.", Z, key2="OC", aux="AC BC", arrows="OA OB", ticks="OA OB", ang="O:AC O:CB", rad=34))
Z = {"C": O, "A": (3.4, .5), "B": (1.0, 2.2)}; Z["D"] = add(Z["A"], Z["B"])
keep(draw("c-origin", "The parallelogram CADB on the sides CA and CB", "$D=A+B-C$ is the fourth vertex of the parallelogram with sides $CA$ and $CB$.", Z, given="ADB", arrows="CA CB", aux="CD"))
Z = {"A": (1.0, 2.0), "B": (4.0, 8.0), "Q": (3.0, 6.0), "P": (7.0, 14.0)}; assert near(dist(Z["P"], Z["A"]), 2 * dist(Z["P"], Z["B"])) and near(dist(Z["Q"], Z["A"]), 2 * dist(Z["Q"], Z["B"]))
Z = {k: (p[1], 0.0) for k, p in Z.items()}
keep(draw("c-external", "The line AB with the inside point Q and the outside point P, each twice as far from A as from B", "Both $Q$ and $P$ are twice as far from $A$ as from $B$. $P$ is the one outside the segment.", Z, given="AP", key="AB", lens="AQ=2; QB=1; BP=3", at={k: -90 for k in Z}))
Z = {"P₀": O, "P₁": (2.0, 0.0), "P₂": (3.0, s), "R": (2.0, 2 * s), "S": (0.0, 2 * s), "T": (-1.0, s)}; Z["Q"] = mid(Z["P₂"], Z["R"]); assert near(dist(O, Z["Q"]), math.sqrt(13))
keep(draw("p-hex86", "The hexagonal park with the walk of 5 km from one corner to Q and the segment back", "The walk is $2+2+1$ km. The displacement is the dashed segment.", Z, given="P₀-P₁-P₂-R-S-T-P₀", key="P₀-P₁-P₂-Q", aux="P₀-Q", lens="P₀-P₁=2; P₁-P₂=2; P₂-Q=1", names={"P₀": "start", "P₁": "", "P₂": "", "R": "", "S": "", "T": "", "Q": "Q"}, at={"P₀": 200, "Q": 20}))
Z = {"A": (2.0, -1.0), "B": (5.0, 3.0), "P": (8.0, 7.0), "e": (8.9, 8.2)}
keep(draw("p-ray", "The ray from A through B with the point P at distance 10", "$\\overrightarrow{AB}$ has length $5$, so $AP=2\\,AB$.", Z, given="Ae", key="AB", key2="BP", lens="AB=5; BP=5", hide="e", at={"A": -45, "B": -45, "P": -45}))
Z = {"O": O, "P": (3.0, .6), "Q": (1.0, 2.0)}; Z["R"] = add(Z["P"], Z["Q"])
keep(draw("p-ahsme64", "The parallelogram OPRQ with R = P + Q", "$\\overrightarrow{QR}=\\overrightarrow{OP}$ and $\\overrightarrow{PR}=\\overrightarrow{OQ}$.", Z, given="PR QR", arrows="OP OQ", aux="OR"))
Z = {"B": O, "A": (3.0, 5.0), "C": (6.0, 0.0)}; Z["D"] = mid(Z["A"], Z["C"]); Z["E"] = mid(O, Z["D"]); Z["F"] = meet(Z["C"], Z["E"], O, Z["A"]); assert near(dist(O, Z["F"]) * 3, norm(Z["A"]))
keep(draw("p-ahsme59", "Triangle ABC with the median BD, its midpoint E, and F on AB and line CE", "$F$ is on line $CE$ and on $AB$, with $BF=\\frac13BA$.", Z, given="ABCA", key="BD", key2="CF", ticks="BE ED AD*2 DC*2", lens="BF=5"))
Z = {"O": O, "W": (8.0, 15.0)}; Z["U"], Z["V"] = mul(unit(Z["W"]), 2), mul(unit(Z["W"]), 7); assert near(dist(Z["V"], Z["W"]), 10)
Z["X"], Z["Y"] = mul(deg(150), 2), add(mul(deg(150), 2), mul(deg(100), 5))
keep(draw("p-hmmt12", "The vectors u and v laid end to end from O, once along OW and once in other directions", "$W=(8,15)$. The end of $\\mathbf u+\\mathbf v$ is at most $7$ from $O$, so at least $10$ from $W$.", Z, given="OV", key="VW", aux="OXYW", circ=[("O", 7, "aux")], lens="OU!=2; UV!=5; VW!=10", names={k: "" for k in "UVXY"}, at={"O": -60, "W": 60}))
Z = {"O": O, "U": (3.0, 1.0), "V": (1.0, 2.0)}; assert near(angle_at(O, Z["U"], Z["V"]), 45)
keep(draw("c-cos", "The vectors u = (3, 1) and v = (1, 2) from O with the segment joining their ends", "The third side of the triangle is $\\mathbf u-\\mathbf v$.", Z, key2="UV", arrows="OU OV", ang="O:UV", axes=(-.4, 3.7, -.4, 2.7), lens="OU!=√10; OV=√5; UV=√5", names={"U": "u", "V": "v"}, at={"O": 225}))
Z = {"O": O, "U": (3.0, 0.0), "V": mul(deg(125), 2.2)}
keep(draw("c-sign", "Two vectors u and v with an obtuse angle between them", "$\\mathbf u\\cdot\\mathbf v<0$: the angle is obtuse.", Z, arrows="OU OV", ang="O:UV", names={"U": "u", "V": "v"}, at={"O": -100}))
Z = {"O": O, "U": (3.4, 0.0), "V": (0.0, 2.0), "W": (3.4, 2.0)}
keep(draw("c-parallel", "Perpendicular vectors u and v with the diagonals u + v and u - v of their rectangle", "The diagonals $\\mathbf u+\\mathbf v$ (orange) and $\\mathbf u-\\mathbf v$ (dashed) are equal when the parallelogram is a rectangle.", Z, given="UWV", key2="OW", aux="UV", arrows="OU OV", right="O:UV", names={"U": "u", "V": "v", "W": ""}))
Z = {"A": (7.0, 3.0), "B": (12.0, 3.0), "C₁": (7.0, 15.0), "C₂": (12.0, 15.0)}
keep(draw("p-utah17", "The segment from (7, 3) to (12, 3) with the two right triangles", "The right angle is at $(7,3)$ or at $(12,3)$.", Z, given="AB", key="A-C₁-B", key2="B-C₂-A", right="A:B-C₁ B:A-C₂", names={"A": "(7, 3)", "B": "(12, 3)", "C₁": "c = 0", "C₂": "c = 5"}, at={"A": 220, "B": -40, "C₁": 100, "C₂": 80}))
Z = {"O": O, "N": (3.0, 4.0), "V": (8.0, -6.0), "W": (-8.0, 6.0)}
keep(draw("p-perp", "The vector (3, 4) and the two perpendicular vectors of length 10", "Two vectors of length $10$ are perpendicular to $(3,4)$.", Z, key2="ON", arrows="OV OW", right="O:NV", names={"N": "(3, 4)", "V": "(8, −6)", "W": "(−8, 6)"}, at={"O": 200}))
Z = {"O": O, "A": (1.0, 0.0), "B": (7 / 25, 24 / 25), "C": (32 / 25, 24 / 25)}; assert near(norm(Z["B"]), 1) and near(polyarea([Z["A"], Z["C"], Z["B"]]), 12 / 25)
keep(draw("p-smt25", "The rhombus OACB with unit sides and its half, triangle ABC", "$OACB$ is a rhombus with side $1$ and diagonal $OC=\\frac85$.", Z, given="OACBO", key="ABCA", aux="OC", fill="ABC", lens="OA=1; OB=1"))
Z = {"O": O, "U": (3.0, 4.0), "F": (3.5, 3.5), "V": (1.0, 1.0), "e": (4.6, 4.6)}
keep(draw("c-proj", "The vector (3, 4) with its projection on the line of direction (1, 1)", "The foot of the perpendicular is $\\left(\\frac72,\\frac72\\right)$.", Z, given="Oe", key="OF", key2="OU", aux="UF", right="F:OU", names={"U": "(3, 4)", "V": "(1, 1)", "F": ""}, hide="e", at={"O": 225, "U": 110, "V": -45}))
Z = {"O": O, "P": (7.0, 1.0), "F": (6.0, 3.0), "Q": (5.0, 5.0), "e": (8.0, 4.0)}; assert near(dist(refl(Z["P"], O, Z["F"]), Z["Q"]), 0)
keep(draw("p-reflect", "The point (7, 1) reflected in the line of direction (2, 1) to (5, 5)", "The foot $(6,3)$ is the midpoint of the point and its image.", Z, given="Oe", key="PQ", aux="PO OQ", right="F:PO", ticks="PF FQ", names={"P": "(7, 1)", "F": "(6, 3)", "Q": "(5, 5)"}, hide="e", at={"O": 200, "F": -15, "P": -20, "Q": 90}))
M = (12 / 5, 16 / 5); Z = {"O": O, "M": M, "A": add(M, mul(unit((4.0, -3.0)), 3)), "B": add(M, mul(unit((4.0, -3.0)), -3))}; assert near(norm(Z["A"]), 5) and near(norm(Z["B"]), 5)
keep(draw("p-chord", "The circle of radius 5 with the chord on 3x + 4y = 20 and its midpoint M", "$OM$ is perpendicular to the chord, in the direction $(3,4)$.", Z, key="AB", key2="OM", circ=[("O", 5, g)], right="M:OA", lens="OM=4", names={"A": "", "B": ""}, at={"O": 225, "M": 50}))
a, b = 2 + r2, 2 - r2; Z = {"P": (a, a), "Q": (b, b), "R": (r2, -r2), "S": (-r2, r2), "a": (4.4, -2.4), "b": (-2.4, 4.4)}; assert all(near(pdist(Z[k], Z["a"], Z["b"]), abs(Z[k][0])) for k in "PQRS")
keep(draw("p-ahsme84", "The line x + y = 2 with the four points equally far from it and from both axes", "Four points are equally far from the three lines.", Z, given="ab", key=" ", circ=[("P", a, "key"), ("Q", b, "key"), ("R", r2, "key"), ("S", r2, "key")], axes=(-3.2, 7.4, -3.2, 7.4), names={k: "" for k in "PQRS"}, hide="a b"))
f = lambda y, d: (1.0 + d + y, y); Z = {"A₁": f(1.0, 4), "A₂": f(-1.0, 4), "A₃": f(1.0, -4), "A₄": f(-1.0, -4), "C": (1.0, 0.0), "a": (-5.4, 1.0), "b": (7.4, 1.0), "c": (-5.4, -1.0), "d": (7.4, -1.0), "e": f(-1.8, 4), "f": f(1.8, 4), "g": f(-1.8, -4), "h": f(1.8, -4)}
keep(draw("p-amc07b", "The lines y = 18 and y = -18 cut by two parallels to DE at four points", "Not to scale. The four positions of $A$ form a parallelogram with center $(300,0)$.", Z, given="ab cd", key="ef gh", aux="A₁-A₄ A₂-A₃", names={"C": "(300, 0)"}, hide="a b c d e f g h", at={"C": 90, "A₁": 140, "A₃": 140, "A₂": -40, "A₄": -40}))
u, v = (.1, .3), (.3, -.1); Q = {"P": meet((3.0, 0.0), (3.1, .3), (7.0, 0.0), (7.3, -.1)), "Q": meet((5.0, 0.0), (5.1, .3), (7.0, 0.0), (7.3, -.1)), "R": meet((5.0, 0.0), (5.1, .3), (13.0, 0.0), (13.3, -.1)), "S": meet((3.0, 0.0), (3.1, .3), (13.0, 0.0), (13.3, -.1))}
assert near(dist(Q["P"], Q["Q"]), dist(Q["Q"], Q["R"])) and near(dist(mid(Q["P"], Q["R"]), (4.6, 1.8)), 0); Z = dict(Q); Z.update({"a": (3.0, 0.0), "b": (5.0, 0.0), "c": (7.0, 0.0), "d": (13.0, 0.0), "M": (4.6, 1.8), "x": (13.6, 0.0), "o": (2.0, 0.0)})
keep(draw("p-amc12b12", "The square PQRS with its side lines through (3, 0), (5, 0), (7, 0) and (13, 0)", "The lines of the sides reach the axis at $3$, $5$, $7$ and $13$.", Z, given="ox", key="PQRSP", aux="aP bQ cQ dR", names={"a": "3", "b": "5", "c": "7", "d": "13", "M": ""}, hide="x o", at={k: -90 for k in "abcd"} | {"P": 180, "Q": 0, "R": 60, "S": 120}))
Z = {"O": O, "A": (4.0, 1.0), "B": (1.0, 3.0), "p": (4.0, 0.0), "q": (4.0, 3.0), "r": (0.0, 3.0)}
keep(draw("c-area", "The triangle with vertices (0, 0), (4, 1) and (1, 3) in its 4 by 3 box", "$A=(4,1)$ and $B=(1,3)$. The box has area $12$. The corner triangles have areas $2$, $3$ and $\\frac32$.", Z, given="OpqrO", key="OABO", fill="OAB", lens="Op=4; rO=3", hide="p q r", at={"O": 225, "A": 0, "B": 90}))
Z = {"A": O, "B": (1.2, 2.4), "C": (3.6, .8)}; assert det(Z["B"], Z["C"]) < 0
keep(draw("c-orient", "Vectors from A to B and to C, with C clockwise from B", "$A\\to B\\to C$ runs clockwise.", Z, given="BC", arrows="AB AC", ang="A:BC"))
Z = {"O": O, "P₁": (2.0, -1.0), "P₂": (3.0, 2.0), "P₃": (-1.0, 3.0), "P₄": (-2.0, -1.0)}
keep(draw("c-fan", "The quadrilateral P1P2P3P4 cut into four triangles from the origin", "Four triangles with a vertex at $O$.", Z, given="P₁-P₂-P₃-P₄-P₁", key="O-P₁ O-P₂ O-P₃ O-P₄", at={"O": 135}))
Z = {"A": O, "B": (1.0, -1.0), "C": (3.0, 7.0)}
keep(draw("p-mbmt19", "The triangle with vertices (0, 0), (1, -1) and (3, 7)", "$A=(0,0)$, $B=(1,-1)$, $C=(3,7)$.", Z, key="ABCA", lens="AB=√2; BC=2√17; CA=√58"))
Z = {"P": (0.0, 3.0), "Q": (2.0, 0.0), "R": (3.4, 2.6), "O": O}
keep(draw("p-ahsme57", "Triangle PQR with P on the y-axis, Q on the x-axis and R beyond PQ from the origin", "$O$ and $R$ are on opposite sides of $PQ$.", Z, key="PQRP", axes=(-.6, 4.4, -.6, 3.8), names={"P": "(0, a)", "Q": "(b, 0)", "R": "(c, d)"}, at={"P": 180, "Q": -90, "R": 20, "O": 225}))
Z = {"A": O, "B": (1.0, 2.0), "C": (3.0, 3.0), "D": (4.0, 0.0), "X": (27 / 8, 15 / 8)}; assert near(pdist(Z["X"], Z["C"], Z["D"]), 0) and near(polyarea([O, Z["X"], Z["D"]]), polyarea([O, Z["B"], Z["C"], Z["D"]]) / 2)
keep(draw("p-amc13", "The quadrilateral ABCD cut by the segment AX into two equal areas", "Triangle $AXD$ has half the area of $ABCD$.", Z, given="ABCDA", key="AX", fill="AXD"))
Z = {"B": (12.0, 19.0), "C": (23.0, 20.0), "M": (17.5, 19.5), "A": (15.0, 32.0), "A′": (20.0, 7.0)}; assert near(polyarea([Z["A"], Z["B"], Z["C"]]), 70) and near(polyarea([Z["A′"], Z["B"], Z["C"]]), 70)
keep(draw("p-aime05", "Segment BC with its midpoint M and the two positions of A on the line of slope -5 through M", "$A$ is above $BC$ for the larger $p+q$. The other position is $A'$.", Z, given="BC", key="AM AB AC", aux="M-A′-B A′-C", ticks="BM MC", at={"B": 180, "C": 0, "M": -140, "A": 90, "A′": -90}))
L = math.log; Z = {"P": (1.0, 0.0), "Q": (2.0, L(2)), "R": (3.0, L(3)), "S": (4.0, L(4)), "q": (2.0, 0.0), "r": (3.0, 0.0), "s": (4.0, 0.0)}
keep(draw("p-amc20", "Four points of y = ln x with consecutive integer x-coordinates and their quadrilateral", "Drawn for $n=1$. The three trapezoids under the short sides, minus the one under the long side.", Z, key="PQRSP", aux="Qq Rr Ss", fill="PQRS", curves=[(graph(math.log, .75, 4.6), "key2")], axes=(-.3, 4.9, -.5, 1.9), names={"P": "n", "Q": "", "R": "", "S": "", "q": "", "r": "", "s": "n + 3"}, at={"P": -90, "q": -90, "r": -90, "s": -90}))
Z = {"O": O, "A": mul(deg(-90 - math.degrees(math.asin(.6))), 5), "B": mul(deg(-90 + math.degrees(math.asin(.6))), 5), "C": mul(deg(70), 5)}; assert near(dot(Z["A"], Z["B"]), 7)
keep(draw("c-circ", "Triangle ABC with its circumcenter O and AB = 6", "$OA=OB=5$ and $AB=6$.", Z, given="ABCA", key="OA OB", circ=[("O", 5, g)], lens="OA=5; OB=5; AB=6", at={"O": 90}))
Z = {"A": O, "B": (6.0, 0.0), "C": (0.0, 3.0), "G": (2.0, 1.0), "P": (5.0, 5.0)}
keep(draw("c-sumsq", "Triangle ABC with its centroid G and the point P = (5, 5)", "The two points $G$ and $P$, with $PG=5$.", Z, given="ABCA", key="GP", aux="PA PB PC", lens="GP=5", at={"G": -60}))
Z = {"B": O, "A": (0.0, 3.0), "C": (4.6, 0.0)}; Z["G"] = cen(Z["A"], O, Z["C"])
keep(draw("p-smt20", "The right triangle ABC with its centroid G joined to the vertices", "$G$ is the centroid, and the right angle is at $B$.", Z, given="ABCA", key="AG BG CG", right="B:AC", at={"G": 60}))
T = ngon(3, 1.0, 90); Z = {"A": T[0], "B": T[1], "C": T[2], "G": O, "P": mul(deg(20), 1.5)}
keep(draw("p-ahsme76", "The equilateral triangle ABC with center G and a circle about G through P", "The sum depends only on $PG$, so the locus is a circle about $G$.", Z, given="ABCA", key="GP", aux="PA PB PC", circ=[("G", 1.5, "key2")], at={"G": 200, "P": 20}))
Z = {"A": (3.0, 9.0), "B": (1.0, 1.0), "C": (5.0, 3.0), "D": (7.0, 3.0)}; Z.update({"p": mid(Z["A"], Z["B"]), "q": mid(Z["B"], Z["C"]), "r": mid(Z["C"], Z["D"]), "t": mid(Z["D"], Z["A"])}); assert near(dist(Z["p"], Z["q"]), dist(Z["q"], Z["r"])) and near(dot(sub(Z["q"], Z["p"]), sub(Z["r"], Z["q"])), 0)
keep(draw("p-amc01", "The quadrilateral ABCD with the square of the midpoints of its sides", "$AC$ and $BD$ are equal and perpendicular.", Z, given="ABCDA", key="pqrtp", aux="AC BD", names={k: "" for k in "pqrt"}, at={"C": -75, "D": 0}))
A, E = O, (1.0, 0.0); G = rot(E, A, -60); Bv = lambda p: sub(p, G); C = add(G, sub(mul(Bv(E), 2), Bv(A))); B = add(G, mul(Bv(E), -2)); Z = {"A": A, "E": E, "G": G, "B": B, "C": C, "D": mid(B, C)}; assert near(pdist(G, A, Z["D"]), 0) and near(dist(mid(A, C), E), 0)
keep(draw("p-amc22", "Triangle ABC with medians AD and BE meeting at G and the equilateral triangle AGE", "Triangle $AGE$ is equilateral.", Z, given="ABCA", key="AD BE", fill="AGE", ticks="AG GE EA", at={"G": -10}))
Z = {"A": O, "B": (4.4, -.4), "C": (3.8, 2.6), "D": (.8, 3.2)}; Z.update({"K": mid(Z["A"], Z["B"]), "L": mid(Z["B"], Z["C"]), "M": mid(Z["C"], Z["D"]), "N": mid(Z["D"], Z["A"]), "p": mid(Z["A"], Z["C"]), "q": mid(Z["B"], Z["D"])}); Z["X"] = mid(Z["K"], Z["M"]); assert near(dist(Z["X"], mid(Z["p"], Z["q"])), 0) and near(dist(Z["X"], mid(Z["L"], Z["N"])), 0)
keep(draw("p-proof", "The quadrilateral ABCD with the three segments joining midpoints, all through one point", "The three segments have the same midpoint.", Z, given="ABCDA", key="KM LN", key2="pq", aux="AC BD", names={k: "" for k in "KLMNpqX"}))
Z = {"A": (1.0, 1.0), "B": (2.0, 4.0), "C": (-5.0, 1.0), "D": (-4.0, 4.0)}; assert near(polyarea([Z[k] for k in "ABDC"]), 18)
keep(draw("r-smt14", "The parallelogram on the vectors AB and AC", "One of the three parallelograms: two copies of triangle $ABC$.", Z, given="BDC", aux="BC", arrows="AB AC", fill="ABC", names={"A": "A", "D": ""}))
Z = {"U": (-4.0, 5.0), "V": (5.0, -1.0), "S": (-1.0, 3.0), "T": (2.0, 1.0), "X": (3.0, 4.0)}
keep(draw("r-ahsme70", "The segment from (-4, 5) to (5, -1) with its trisection points joined to (3, 4)", "$S$ and $T$ are the trisection points.", Z, given="UV", key="XS", key2="XT", ticks="US ST TV", names={"U": "(−4, 5)", "V": "(5, −1)", "X": "(3, 4)"}, at={"U": 110, "V": -60, "S": -130, "T": -130, "X": 50}))
Z = {"A": O, "B": (12.0, 0.0), "C": (8.0, 10.0), "M": (6.0, 0.0), "N": (10.0, 5.0), "K": (6.0, 3.4)}; assert near(polyarea([Z[k] for k in "MBNK"]), 109 / 5) and near(dist(Z["K"], Z["B"]), dist(Z["K"], Z["C"]))
keep(draw("r-aime17", "Triangle ABC with the region of points closest to B, bounded by two perpendicular bisectors", "$K$ is the circumcenter. The shaded region is closest to $B$.", Z, given="ABCA", key="MKN", fill="MBNK", right="M:BK N:BK", ticks="AM MB BN*2 NC*2", names={"M": "", "N": ""}, at={"K": 120}))
Z = {"P": (6.0, 5.0), "Q": (8.0, -3.0), "R": (9.0, 1.0), "P′": (10.0, 5.0), "R′": (7.0, 1.0), "K": (8.0, 7 / 3), "u": (8.0, -3.8), "v": (8.0, 5.6)}; assert near(pdist(Z["K"], Z["P"], Z["R"]), 0)
keep(draw("r-amc13b", "The triangle PQR and its reflection in the line x = 8, which meet along the overlap QRKR'", "The overlap is $QRKR'$, two copies of triangle $QRK$.", Z, key="PQRP", key2="P′-Q-R′-P′", aux="uv", fill="Q-R-K-R′", hide="u v", at={"K": 125, "Q": -40, "R": -10, "R′": 190}))
h = 2 / 3; bb, d = (3.0, 0.0), (5 * math.sqrt(1 - h * h), 5 * h); Z = {"A": O, "B": bb, "C": add(bb, d), "D": d, "E": (2.0, 0.0), "F": add(bb, mul(d, .4)), "G": mul(d, .4), "H": add(mul(bb, .5), d)}; assert near(polyarea([Z[k] for k in "EFHG"]), 5) and near(det(sub(Z["F"], Z["E"]), sub(Z["H"], Z["G"])), 0)
keep(draw("r-ahsme92", "The parallelogram ABCD with E, F, G and H, where GH is parallel to EF", "$GH\\parallel EF$, and $EFHG$ is a trapezoid.", Z, given="ABCDA", key="EFHGE", fill="EFHG", lens="AE=2; AG=2; BF=2"))
Z = {"A": (1.0, 0.0), "B": (0.0, 1.0), "C": O, "P": (1.0, 1.0), "Q": (-1.0, 1.0), "R": (1.0, -1.0)}
keep(draw("r-bmt15", "Triangle ABC inside triangle PQR, whose side midpoints are A, B and C", "$A$, $B$, $C$ are the midpoints of the sides of $PQR$.", Z, given="ABCA", key="PQRP", at={"C": 225, "A": 0, "B": 90}))
Z = {"P": (4.0, 16.0), "Q": (24.0, 26.0), "S": (7.0, 10.0)}; Z["R"] = add(Z["Q"], (3.0, -6.0))
keep(draw("r-utah10", "The rectangle PQRS with P = (4, 16), Q = (24, 26) and S = (7, 10)", "The right angle at $P$ fixes $S$.", Z, given="QRS", key="PQ", key2="PS", right="P:QS", lens="PQ=10√5; PS=3√5", names={"P": "(4, 16)", "Q": "(24, 26)", "S": "(7, 10)", "R": ""}, at={"P": 130, "Q": 80, "S": -110}))
l2 = math.log2; Z = {"A": (0.0, 1.0), "B": (l2(3), 2.0), "C": (l2(7), 3.0)}
keep(draw("r-amc24b", "The triangle with vertices A = (0, 1), B = (log base 2 of 3, 2) and C = (log base 2 of 7, 3)", "The vertices are at heights $1$, $2$ and $3$.", Z, key="ABCA", fill="ABC", axes=(-.4, 3.3, -.4, 3.6), at={"A": 200, "B": 110, "C": 50}))
Z = {"O": O, "B": (-s / 2, -.5), "C": (s / 2, -.5), "M": (0.0, -.5), "A": (math.sqrt(15) / 4, .25)}; Z["G"], Z["D"] = cen(Z["A"], Z["B"], Z["C"]), (Z["A"][0], -.5); assert near(dist(Z["A"], Z["G"]), math.sqrt(6) / 3) and near(angle_at(Z["A"], Z["B"], Z["C"]), 60)
keep(draw("r-chmmc19", "Triangle ABC with its circumcenter O, the midpoint M of BC, the centroid G and the altitude AD", "$OM\\perp BC$ with $OM=\\frac12$, and $AD\\perp BC$.", Z, given="ABCA CD", key="AD", aux="OM AM", circ=[("O", 1, g)], right="D:AM M:OB", at={"O": 90, "G": 110, "M": -90, "D": -60, "C": -90}))
Z = {"O": O, "P": mul(deg(20), 2), "Q": mul(deg(80), 3), "x": (3.2, 0.0)}; assert near(dist(Z["P"], Z["Q"]) ** 2, 7)
keep(draw("r-polar", "The points (2, 20 degrees) and (3, 80 degrees) with the segment joining them", "The angle between the two vectors is $60^\\circ$.", Z, key="OP OQ", key2="PQ", aux="Ox", ang="O:PQ=60°", lens="OP!=2; OQ=3", hide="x"))
Z = {"O": O, "U": (3.4, .3), "V": (1.0, 2.0)}; Z["W"] = add(Z["U"], Z["V"])
keep(draw("r-proof", "The parallelogram on u and v with its diagonals u + v and u - v", "The diagonals are $\\mathbf u+\\mathbf v$ and $\\mathbf u-\\mathbf v$.", Z, given="UWV", key2="OW UV", arrows="OU OV", names={"U": "u", "V": "v", "W": "", "O": ""}))
Z = {"O": O, "P": (15.0, 34.0), "Q": (33.0, 16.0), "a": (0.0, 49.0), "b": (49.0, 0.0)}
keep(draw("ch-aime09b", "Triangle OPQ with P and Q on the segment from (0, 2009) to (49, 0)", "The $x$-axis is stretched $41$ times. All the triangles have the same height from $O$.", Z, given="ab", key="OPQO", fill="OPQ", axes=(-4, 55, -4, 55), names={"a": "(0, 2009)", "b": "(49, 0)"}, at={"a": 0, "b": 60, "O": 225}))
Z = {"B": O, "A": (-16.0, 0.0), "C": (4.0, 0.0), "D": (-8.0, 8 * s), "E": (2.0, 2 * s)}; Z["M"], Z["N"] = mid(Z["A"], Z["E"]), mid(Z["C"], Z["D"]); assert near(dist(Z["M"], Z["N"]), dist(O, Z["M"])) and near(norm(Z["M"]), dist(O, Z["N"]))
keep(draw("ch-aime15", "Equilateral triangles ABD and BCE with the midpoints M of AE and N of CD", "The turn of $60^\\circ$ about $B$ takes $AE$ to $DC$, so $BMN$ is equilateral.", Z, given="ABDA BCEB", key="BMNB", aux="AE CD", fill="BMN", lens="AB=16; BC=4", at={"B": -90, "M": 100, "N": 40}))
u = (2000 + math.sqrt(4e6 - 8 * 5 * (800 / 3) ** 2)) / 4; a = math.sqrt(u); b = -(800 / 3) / a; Z = {"G": O, "A": (a, a), "B": (b, 2 * b)}; Z["C"] = (-a - b, -a - 2 * b); assert near(dist(Z["A"], Z["B"]), 60) and near(polyarea([Z[k] for k in "ABC"]), 400) and near(angle_at(Z["C"], Z["A"], Z["B"]), 90)
Z["p"], Z["q"] = mid(Z["B"], Z["C"]), mid(Z["A"], Z["C"])
keep(draw("ch-aime86", "The right triangle ABC with the medians through A and B meeting at the centroid G", "The medians have slopes $1$ and $2$ and meet at $G=(-1,2)$.", Z, given="ABCA", key="Ap", key2="Bq", right="C:AB", lens="AB=60", names={"p": "", "q": ""}, at={"G": -50}))
T = tri(20, 26, 16); A, B, C = T["A"], T["B"], T["C"]; Z = dict(T); q = lambda a, b: rot(sub(b, a), O, -90)
Z["D"], Z["E"] = add(C, q(C, A)), add(A, q(C, A)); Z["F"], Z["G"] = add(B, q(A, B)), add(A, q(A, B)); Z["H"], Z["I"] = add(C, q(B, C)), add(B, q(B, C)); Z["J"], Z["K"], Z["L"] = mid(Z["E"], Z["H"]), mid(Z["D"], Z["G"]), mid(A, C); assert near(polyarea([Z[k] for k in "JKL"]), 5 * math.sqrt(1023) / 4)
keep(draw("ch-smt13", "Triangle ABC with outward squares on its sides and the triangle JKL of midpoints", "$LJ=8$ and $LK=10$, perpendicular to $AB$ and $BC$.", Z, given="ABCA ACDEA ABFGA BCHIB", key="JKLJ", aux="EH DG", fill="JKL"))
A, B, C = O, (4.0, 0.0), (2.0, 2 * s); w = add(mul(B, 4), C); e = mul(rot(w, O, -90), 1 / norm(w)); Z = {"A": A, "B": B, "C": C, "D": add(A, e), "E": add(B, mul(e, 2)), "F": add(C, mul(e, -3))}; assert near(polyarea([Z[k] for k in "DEF"]), 4 * s + 2 * math.sqrt(21))
keep(draw("ch-hmmt26", "The equilateral triangle ABC with the largest triangle DEF having the same centroid", "The three displacements are parallel, with lengths $1$, $2$ and $3$.", Z, given="ABCA", key="DEFD", key2="AD BE CF", lens="AD=1; BE=2; CF=3"))
U = [deg(72 * k) for k in range(5)]; s0, s1, s2 = 4.0, 2.6, 3.4; R = mul(add(add(mul(U[0], s0), mul(U[1], s1)), mul(U[2], s2)), -1); D_ = det(U[3], U[4]); s3, s4 = det(R, U[4]) / D_, det(U[3], R) / D_; assert min(s3, s4) > 0
V = [O]
for k, l in enumerate((s0, s1, s2, s3)): V.append(add(V[-1], mul(U[k], l)))
assert near(dist(V[4], O), s4); Z = dict(zip("ABCDE", V)); assert near(angle_at(V[1], V[0], V[2]), 108)
keep(draw("ch-aime26", "An equiangular pentagon ABCDE with its five diagonals", "Each diagonal closes a triangle with two consecutive sides and a $108^\\circ$ angle.", Z, given="ABCDEA", key="AC", aux="BD CE DA EB", ang="B:AC=108°", fill="ABC"))
# ---- end of the figure pass ----
out = ("// Generated by tools/curriculum/figures/g2_13.py; do not edit by hand.\n"
       "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
       f"window.MATH_CURRICULUM_FIGURES[{json.dumps(KEY)}] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    if not OUT.exists() or OUT.read_text() != out: print(f"{OUT.name} is stale: run {Path(__file__).name}"); sys.exit(1)
    print(f"{OUT.name}: {len(FIGS)} figures up to date")
else:
    OUT.write_text(out); print(f"wrote {OUT.name}: {len(FIGS)} figures")
