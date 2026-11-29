#!/usr/bin/env python3
"""Figures for geometry-2/G2.12 (Geometric Transformations and Similarity Maps), drawn with figlib from exact
coordinates. Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.12-figures.js.

usage: python3 tools/curriculum/figures/g2_12.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.12"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.12-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def rot(p, c, deg):
    t = math.radians(deg); x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x * math.cos(t) - y * math.sin(t), c[1] + x * math.sin(t) + y * math.cos(t))
def dil(p, c, k): return (c[0] + k * (p[0] - c[0]), c[1] + k * (p[1] - c[1]))
def refl(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]; t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)
    f = (a[0] + t * dx, a[1] + t * dy); return (2 * f[0] - p[0], 2 * f[1] - p[1])

# ---- dilations, positive and negative ----
O = (0.0, 0.0); T = [(1.2, 0.4), (2.2, 0.6), (1.5, 1.4)]
T2 = [dil(p, O, 2) for p in T]; Tm = [dil(p, O, -0.5) for p in T]
for a, b, c, d in ((T[0], T[1], T2[0], T2[1]), (T[0], T[1], Tm[0], Tm[1])):
    u, v = sub(b, a), sub(d, c); assert close(u[0] * v[1] - u[1] * v[0], 0)
f = Fig("dilation", "A triangle, its image under the dilation with center O and factor 2, and its image under the dilation with factor minus one half, on the other side of O",
        "Dilations with center $O$: factor $2$ (solid, larger) and factor $-\\frac12$ (through $O$, smaller and turned around). Every side of an image is parallel to the corresponding side, and lines through corresponding vertices meet at $O$.",
        (-1.4, 4.8, -1.0, 3.2), width=340)
for P_, Q_ in zip(T, T2): f.seg(Q_, Tm[T.index(P_)], "aux")
f.poly(T); f.poly(T2, "ff2")
for k in range(3):
    f.seg(T[k], T[(k + 1) % 3], "given"); f.seg(T2[k], T2[(k + 1) % 3], "key"); f.seg(Tm[k], Tm[(k + 1) % 3], "key2")
f.point(O, "O", at=200); f.point(T2[2], "", at=0); f.tag(T2[2], "×2", at=80); f.tag(Tm[0], "×(−½)", at=250)
keep(f)

# ---- the 60-degree rotation trick ----
s = math.sqrt(100 + 48 * math.sqrt(3)) / 3.2                 # scale the 8-6-10 configuration down by 3.2
A, B = (0.0, 0.0), (s, 0.0); C = rot(B, A, 60)
a, b, c = 8 / 3.2, 6 / 3.2, 10 / 3.2
x = (a * a - b * b + s * s) / (2 * s); P = (x, math.sqrt(a * a - x * x)); assert close(dist(P, C), c)
P2 = rot(P, A, 60)                                             # B -> C, P -> P'
assert close(dist(P2, C), dist(P, B)) and close(dist(P, P2), dist(A, P))
assert close(dot(sub(P, P2), sub(C, P2)), 0)                   # 6-8-10: right angle at P'
f = Fig("rotation-60", "Equilateral triangle ABC with an interior point P; the rotation about A by 60 degrees takes B to C and P to P prime, so APP prime is equilateral and CP prime equals BP",
        "The rotation about $A$ by $60^\\circ$ takes $B$ to $C$ and $P$ to $P'$. Then $APP'$ is equilateral, so $PP'=PA$, and $CP'=BP$: the three distances $PA$, $PB$, $PC$ now form the triangle $PP'C$.",
        (-1.6, 4.4, -0.8, 4.4), width=320)
f.seg(A, B, "given"); f.seg(B, C, "given"); f.seg(C, A, "given")
f.seg(A, P, "aux"); f.seg(B, P, "aux"); f.seg(C, P, "key"); f.seg(A, P2, "aux"); f.seg(P, P2, "key"); f.seg(C, P2, "key2")
f.right(P2, P, C, 9)
for X_, n, at in ((A, "A", 225), (B, "B", -45), (C, "C", 90), (P, "P", 0), (P2, "P′", 180)): f.point(X_, n, at=at)
keep(f)

# ---- reflecting the destination: the cowboy ----
Cw, Cab = (0.0, 0.0), (8.0, -7.0); Img = (8.0, 15.0); Wt = (32 / 19 * 1.0, 4.0)
xw = 8 * 4 / 15; Wt = (xw, 4.0); assert close(dist(Cw, Wt) + dist(Wt, Cab), 17) and close(dist(Cw, Img), 17)
f = Fig("reflect-path", "A cowboy at C four miles south of a stream, his cabin H, the reflection H prime of the cabin in the stream, and the shortest path C to W to H, which is straight when unfolded to H prime",
        "Reflect the cabin $H$ in the stream to $H'$. Every path $C\\to W\\to H$ has the same length as $C\\to W\\to H'$, which is shortest when it is straight: the best $W$ is on the segment $CH'$.",
        (-1.6, 10.0, -8.4, 16.0), width=280)
f.seg((-1.0, 4.0), (9.6, 4.0), "given"); f.seg(Cw, Wt, "key"); f.seg(Wt, Cab, "key"); f.seg(Wt, Img, "aux"); f.seg(Cab, Img, "aux")
for X_, n, at in ((Cw, "C", 200), (Cab, "H", -30), (Img, "H′", 30), (Wt, "W", 120)): f.point(X_, n, at=at)
keep(f)

# ---- two reflections make a rotation ----
th = 28; l1 = ((0, 0), (1, 0)); l2 = ((0, 0), (math.cos(math.radians(th)), math.sin(math.radians(th))))
Pp = (2.4, -1.1); P1 = refl(Pp, *l1); P2_ = refl(P1, *l2); assert all(close(a_, b_) for a_, b_ in zip(P2_, rot(Pp, (0, 0), 2 * th)))
f = Fig("two-reflections", "Two lines through O at angle theta; a point P, its reflection P1 in the first line and the reflection P2 of P1 in the second line; P2 is P rotated about O by twice theta",
        "Reflect $P$ in $\\ell_1$, then in $\\ell_2$. The two reflections double the angles from $O$: $P_2$ is $P$ rotated about $O$ through $2\\theta$, twice the angle between the lines.",
        (-0.8, 3.6, -1.6, 3.0), width=320)
f.seg((-0.6, 0), (3.4, 0), "given"); f.seg(O, mul(unit(l2[1]), 3.4), "given")
f.seg(Pp, P1, "aux"); f.seg(P1, P2_, "aux"); f.seg(O, Pp, "key2"); f.seg(O, P2_, "key2")
f.angle(O, (1, 0), l2[1], 1, 30, "key"); f.angle_label(O, (1, 0), l2[1], "θ", 30)
for X_, n, at in ((O, "O", 200), (Pp, "P", -30), (P1, "P₁", 0), (P2_, "P₂", 90)): f.point(X_, n, at=at)
f.tag((3.3, 0), "ℓ₁", at=-60); f.tag(mul(unit(l2[1]), 3.3), "ℓ₂", at=-30)
keep(f)

# ---- centers of similarity of two circles ----
O1, r1, O2, r2 = (0.0, 0.0), 1.0, (4.0, 0.0), 2.0
Ex = (-4.0, 0.0); In = (4 / 3, 0.0)
assert close(dist(Ex, O1) / dist(Ex, O2), r1 / r2) and close(dist(In, O1) / dist(In, O2), r1 / r2)
f = Fig("homothety-centers", "Two circles with radii 1 and 2; the external center of similarity E, where the external common tangents meet, and the internal center I, where the internal common tangents meet",
        "Two circles are images of each other under two dilations: from the external center $E$ with factor $\\frac{r_2}{r_1}$, and from the internal center $I$ with factor $-\\frac{r_2}{r_1}$. The common tangents pass through these centers.",
        (-4.6, 6.6, -2.8, 2.8), width=380)
f.circle(O1, r1, "given"); f.circle(O2, r2, "given"); f.seg((-4.4, 0), (6.4, 0), "aux")
for sg in (1, -1):
    al = math.asin(r1 / dist(Ex, O1)); u = (math.cos(sg * al), math.sin(sg * al)); f.seg(Ex, pt(Ex, u, 9.8), "key")
    be = math.asin(r1 / dist(In, O1)); v = (math.cos(math.pi - sg * be), math.sin(math.pi - sg * be)); f.seg(pt(In, v, -3.2), pt(In, v, 2.0), "key2")
for X_, n, at in ((Ex, "E", 200), (In, "I", -100), (O1, "", 0), (O2, "", 0)): f.point(X_, n, at=at)
keep(f)

# ---- folding: the crease is a perpendicular bisector ----
side = 12.0; Bt, Ct = (0.0, 0.0), (side, 0.0); At = (side / 2, side * math.sqrt(3) / 2); Dt = (9.0, 0.0)
M = mul(add(At, Dt), 0.5); u = perp(sub(Dt, At))
def hit(P_, Q_):
    den = u[0] * (Q_[1] - P_[1]) - u[1] * (Q_[0] - P_[0]); t = (u[0] * (M[1] - P_[1]) - u[1] * (M[0] - P_[0])) / den
    return lerp(P_, Q_, t)
E_, F_ = hit(At, Bt), hit(At, Ct); assert close(dist(E_, At), dist(E_, Dt)) and close(dist(F_, At), dist(F_, Dt))
assert close(dist(E_, F_), 39 * math.sqrt(39) / 35)
sc = 1 / 3
def S_(p): return mul(p, sc)
f = Fig("fold", "Equilateral triangle ABC folded so that A lands on D on BC; the crease EF is the perpendicular bisector of AD, and the folded flap EDF is the reflection of EAF in the crease",
        "Folding $A$ onto $D$ reflects the flap $EAF$ in the crease: $EF$ is the perpendicular bisector of $AD$, so $EA=ED$ and $FA=FD$.",
        (-0.6, 4.6, -0.6, 4.0), width=300)
f.poly([S_(E_), S_(Dt), S_(F_)], "ff2")
f.seg(S_(Bt), S_(Ct), "given"); f.seg(S_(Bt), S_(E_), "given"); f.seg(S_(Ct), S_(F_), "given")
f.seg(S_(E_), S_(At), "aux"); f.seg(S_(F_), S_(At), "aux"); f.seg(S_(At), S_(Dt), "aux")
f.seg(S_(E_), S_(F_), "key"); f.seg(S_(E_), S_(Dt), "key2"); f.seg(S_(F_), S_(Dt), "key2")
for X_, n, at in ((At, "A", 90), (Bt, "B", 225), (Ct, "C", -45), (Dt, "D", -90), (E_, "E", 180), (F_, "F", 0)): f.point(S_(X_), n, at=at)
keep(f)

# ---- a tube rolling over a tube ----
R_, r_ = 72.0, 24.0; sc = 1 / 24
small = (0.0, r_); start = (-96 * math.sin(math.pi / 3), R_); end = (96 * math.sin(math.pi / 3), R_)
assert close(dist(start, small), R_ + r_) and close(dist(end, small), R_ + r_)
f = Fig("tubes", "A large tube of radius 72 rolling over a small tube of radius 24: its center moves on an arc of radius 96 about the small tube's center through 120 degrees, between the two positions where it touches both the ground and the small tube",
        "While the large tube rolls over the small one, its center moves on an arc of radius $96$ about the small tube's center, through $120^\\circ$. During that time the tube turns through $\\frac{96}{72}\\cdot\\frac{2\\pi}3$.",
        (-7.6, 7.6, -0.4, 9.0), width=380)
f.seg((-7.4, 0), (7.4, 0), "given"); f.circle(mul(small, sc), r_ * sc, "given")
f.circle(mul(start, sc), R_ * sc, "aux"); f.circle(mul(end, sc), R_ * sc, "aux")
arc = [mul(add(small, (96 * math.cos(math.radians(150 - 120 * i / 60)), 96 * math.sin(math.radians(150 - 120 * i / 60)))), sc) for i in range(61)]
f.curve(arc, "key"); f.seg(mul(small, sc), mul(start, sc), "key2"); f.seg(mul(small, sc), mul(end, sc), "key2")
f.point(mul(small, sc), "", at=0); f.point(mul(start, sc), "", at=0); f.point(mul(end, sc), "", at=0)
keep(f)

# ---- Example figures added in the Geometry II review (batch 6, owner 2026-11-29) ----
# 2015 HMMT February Geometry 2: the centroid triangle is ABC under the dilation with factor -1/3
sc = 0.26
A_, B_, C_ = (5.0, 12.0), (0.0, 0.0), (14.0, 0.0); H_ = (5.0, 15 / 4)
G = lambda p, q, r: ((p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3)
GA, GB, GC = G(H_, B_, C_), G(H_, C_, A_), G(H_, A_, B_); Z = ((H_[0] + 19) / 4, (H_[1] + 12) / 4)
for X_, Y_ in ((A_, GA), (B_, GB), (C_, GC)): assert close(dist(dil(X_, Z, -1 / 3), Y_), 0)
S_ = lambda p: (p[0] * sc, p[1] * sc)
f = Fig("hmmt15", "Triangle ABC with orthocenter H, and the triangle of the centroids of HBC, HCA and HAB, which is ABC shrunk by one third and turned around about a center Z",
        "The centroids of $HBC$, $HCA$, $HAB$ (shaded triangle) are the images of $A$, $B$, $C$ under the dilation with center $Z$ and factor $-\\frac13$: each lies on the line from a vertex through $Z$ (dashed), on the other side.",
        (-0.8, 4.4, -0.8, 3.8), width=320)
f.poly([S_(GA), S_(GB), S_(GC)], "ff2")
for X_, Y_ in ((A_, B_), (B_, C_), (C_, A_)): f.seg(S_(X_), S_(Y_), "given")
for X_, Y_ in ((GA, GB), (GB, GC), (GC, GA)): f.seg(S_(X_), S_(Y_), "key2")
for X_, Y_ in ((A_, GA), (B_, GB), (C_, GC)): f.seg(S_(X_), S_(Y_), "aux")
for X_, n_, at in ((A_, "A", 90), (B_, "B", 225), (C_, "C", -45), (H_, "H", 160), (Z, "Z", 20)): f.point(S_(X_), n_, at=at)
keep(f)

# 2025 AMC 12B 25: the rotation about A through 60 degrees flattens triangle O'OB
O = (0.0, 0.0); A_ = (1.0, 0.0); B_ = (-1.0, math.sqrt(3))
cands = [rot(B_, A_, t) for t in (60, -60)]
C_ = [c for c in cands if close(dist(O, c), 3)][0]
t60 = 60 if close(dist(rot(C_, A_, 60), B_), 0) else -60
O2 = rot(O, A_, t60); assert close(dist(O2, B_), 3) and close(dist(O, O2), 1) and close(dist(O2, O) + dist(O, B_), dist(O2, B_))
f = Fig("amc25", "Three concentric circles of radii 1, 2, 3 with an equilateral triangle ABC having one vertex on each; the rotation about A through 60 degrees sends O to O prime, and O lies on segment O prime B",
        "The rotation about $A$ through $60^\\circ$ that sends $C$ to $B$ sends $O$ to $O'$. Then $AOO'$ is equilateral, $O'B=OC=3$, and $O'O+OB=1+2=3$: the triangle $O'OB$ is flat, so $\\angle AOB=120^\\circ$.",
        (-3.4, 3.4, -3.4, 3.4), width=320)
for r in (1, 2, 3): f.circle(O, r, "given")
for X_, Y_ in ((A_, B_), (B_, C_), (C_, A_)): f.seg(X_, Y_, "key")
f.seg(A_, O2, "aux"); f.seg(A_, O, "aux"); f.seg(O2, B_, "key2")
for X_, n_, at in ((A_, "A", -20), (B_, "B", 120), (C_, "C", -60), (O, "O", 230), (O2, "O′", 30)): f.point(X_, n_, at=at)
keep(f)

# 2009 Duke 5: three rivers visited in order, and the unfolded straight path
sc = 0.2; S_ = lambda p: (p[0] * sc, p[1] * sc)
start, castle = (0.0, 9.0), (8.0, 5.0); far = (12.0, 25.0)
W1 = (0.75, 10.0); W2 = (8.25, 0.0); W3 = (10.0, 7 / 3)
legs = [start, W1, W2, W3, castle]
assert close(sum(dist(legs[i], legs[i + 1]) for i in range(4)), 20) and close(dist(start, far), 20)
f = Fig("duke09", "The three rivers y equals 10, y equals 0 and x equals 10, the start at 0, 9 and the castle at 8, 5, the shortest path touching the rivers in order, and the unfolded straight segment of length 20",
        "The rivers $y=10$, $y=0$, $x=10$ (solid), the shortest path that touches them in order (heavy), and the straight segment to the castle's image after three reflections (dashed), of the same length $20$.",
        (-0.6, 3.2, -1.6, 5.6), width=300)
f.seg(S_((-1, 10)), S_((13, 10)), "given"); f.seg(S_((-1, 0)), S_((13, 0)), "given"); f.seg(S_((10, -6)), S_((10, 26)), "given")
for i in range(4): f.seg(S_(legs[i]), S_(legs[i + 1]), "key")
f.seg(S_(start), S_(far), "aux")
for X_ in ((12.0, 5.0), (12.0, -5.0)): f.dot(S_(X_), r=2.4)
f.point(S_(start), "S", at=180); f.point(S_(castle), "K", at=200); f.point(S_(far), "K′", at=0)
keep(f)

# 2020 AIME II 4: the triangle, its image and the center of the quarter turn
sc = 0.11; S_ = lambda p: (p[0] * sc, p[1] * sc)
A_, B_, C_ = (0.0, 0.0), (0.0, 12.0), (16.0, 0.0); A2, B2, C2 = (24.0, 18.0), (36.0, 18.0), (24.0, 2.0); P_ = (21.0, -3.0)
for X_, Y_ in ((A_, A2), (B_, B2), (C_, C2)): assert close(dist(rot(X_, P_, -90), Y_), 0)
f = Fig("aime20", "Triangle ABC and its image A prime B prime C prime under a clockwise quarter turn about the point 21, minus 3",
        "The clockwise quarter turn about $(21,-3)$ takes $ABC$ to $A'B'C'$. The center is equally far from $A$ and $A'$ (dashed), and $\\angle APA'=90^\\circ$.",
        (-1.0, 5.0, -1.4, 3.2), width=340)
f.poly([S_(A_), S_(B_), S_(C_)]); f.poly([S_(A2), S_(B2), S_(C2)], "ff2")
for X_, Y_ in ((A_, B_), (B_, C_), (C_, A_)): f.seg(S_(X_), S_(Y_), "given")
for X_, Y_ in ((A2, B2), (B2, C2), (C2, A2)): f.seg(S_(X_), S_(Y_), "key2")
f.seg(S_(P_), S_(A_), "aux"); f.seg(S_(P_), S_(A2), "aux"); f.right(S_(P_), S_(A_), S_(A2), 9)
for X_, n_, at in ((A_, "A", 200), (B_, "B", 120), (C_, "C", -60), (A2, "A′", 120), (B2, "B′", 30), (C2, "C′", -30), (P_, "P", -90)): f.point(S_(X_), n_, at=at)
keep(f)

# 2026 AIME I 5: two rotations that cancel to a translation
th = math.acos(29 / 36); sc = 2.2
B_ = (0.0, 0.0); A_ = (1.0, 0.0); A2 = (math.cos(th), math.sin(th)); B2 = (A2[0] - 1, A2[1])
assert close(dist(rot(A_, B_, math.degrees(th)), A2), 0) and close(dist(rot(B_, A2, -math.degrees(th)), B2), 0)
assert close(dist(A_, B2), 4 / 3)
S_ = lambda p: (p[0] * sc, p[1] * sc)
f = Fig("aime26", "Points A and B, the image A prime of A under the counterclockwise rotation about B, and the image B prime of B under the clockwise rotation about A prime; A B B prime A prime is a parallelogram",
        "The first rotation (about $B$) takes $A$ to $A'$; the second (about $A'$, the other way) takes $B$ to $B'$. Together they translate by $A'-A$, so $ABB'A'$ is a parallelogram (dashed) and $AB'$ (heavy) is its diagonal, $\\frac43$.",
        (-1.4, 2.8, -0.8, 1.8), width=320)
f.seg(S_(A_), S_(B_), "given"); f.seg(S_(B_), S_(A2), "aux"); f.seg(S_(A2), S_(B2), "aux"); f.seg(S_(B2), S_(B_), "aux"); f.seg(S_(A_), S_(A2), "aux")
f.seg(S_(A_), S_(B2), "key2")
f.angle(S_(B_), S_(A_), S_(A2), 1, 26, "key"); f.angle_label(S_(B_), S_(A_), S_(A2), "θ", 26)
f.angle(S_(A2), S_(B_), S_(B2), 1, 26, "key"); f.angle_label(S_(A2), S_(B_), S_(B2), "θ", 26)
for X_, n_, at in ((A_, "A", -30), (B_, "B", 250), (A2, "A′", 60), (B2, "B′", 150)): f.point(S_(X_), n_, at=at)
keep(f)

# Own Example: circles through P = (0, 4), tangent to the x-axis, centers on y = 2x (centers on a parabola)
sc = 0.12; S_ = lambda p: (p[0] * sc, p[1] * sc)
cs = [(8 - 4 * math.sqrt(3), 16 - 8 * math.sqrt(3)), (8 + 4 * math.sqrt(3), 16 + 8 * math.sqrt(3))]
for c in cs: assert close(dist(c, (0, 4)), c[1]) and close(c[1], 2 * c[0]) and close(c[1], c[0] ** 2 / 8 + 2)
f = Fig("tangent-circles", "The parabola of points equidistant from P and the x-axis, the line y equals 2x, and the two circles centered where they meet, each through P and tangent to the x-axis",
        "Not to scale. Centers of circles through $P$ tangent to the $x$-axis lie on the parabola $y=\\frac{x^2}8+2$ (heavy); the line $y=2x$ meets it twice, giving the two circles; the smaller one is the small circle through $P$.",
        (-4.2, 6.2, -0.8, 6.4), width=320)
f.seg(S_((-30, 0)), S_((50, 0)), "given")
f.curve([S_((x, x * x / 8 + 2)) for x in [-28 + k * 0.2 for k in range(0, 321)] if x * x / 8 + 2 < 48], "key")
f.seg(S_((-3, -6)), S_((25, 50)), "key2")
f.circle(S_(cs[0]), cs[0][1] * sc, "given"); f.circle(S_(cs[1]), cs[1][1] * sc, "given")
f.point(S_((0, 4)), "P", at=180); f.point(S_(cs[0]), "", at=0); f.point(S_(cs[1]), "", at=0)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_12.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
