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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arc(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def dil(p, c, k): return add(c, mul(sub(p, c), k))
Z = {"A": O, "P": mul(deg(20), 3), "P′": mul(deg(80), 3)}; assert near(dist(Z["P"], Z["P′"]), 3)
keep(draw("c-open", "P and its image P' under the rotation about A through 60 degrees", "Triangle $APP'$ is equilateral.", Z, given="AP A-P′", key="P-P′", ang="A:P-P′=60°", lens="AP=3; A-P′=3"))
Z = {"C": (1.0, 2.0), "P": (4.0, 3.0), "Q": (-5.0, 0.0)}; assert Z["Q"] == dil(Z["P"], Z["C"], -2)
keep(draw("c-image", "The dilation about (1, 2) with factor -2, taking (4, 3) to (-5, 0)", "The image is on the other side of the center, twice as far.", Z, key="CP", key2="CQ", axes=(-6, 5, -1, 4), names={"C": "(1, 2)", "P": "(4, 3)", "Q": "(−5, 0)"}, at={"C": -50, "P": 60, "Q": -90}))
Z = {"A": O, "B": (2.0, 0.0), "M": mul(deg(65), 1.5), "D": (-2.0, 0.0)}; Z["C"] = sub(mul(Z["M"], 2), Z["B"]); assert near(dist(Z["C"], Z["D"]), 3)
keep(draw("p-ahsme50", "Triangle ABC with M on the circle of radius 3/2 about A and C on the circle of radius 3 about D", "The dilation about $B$ with factor $2$ takes $A$ to $D$ and $M$ to $C$.", Z, given="ABCA", key="AM", key2="DC", aux="DA", circ=[("A", 1.5, "key"), ("D", 3, "key2")], ticks="BM MC", at={"B": -30, "D": 200, "A": -80, "M": 20}))
P = {"A": (1.0, 1.0), "B": (2.0, 1.0), "Z": (-2.0, -5.0)}; P["A′"], P["B′"] = dil(P["A"], P["Z"], 2), dil(P["B"], P["Z"], 2); assert P["A′"] == (4.0, 7.0) and P["B′"] == (6.0, 7.0)
keep(draw("p-center12", "The segments from (1, 1) to (2, 1) and from (4, 7) to (6, 7) with the lines through matched points meeting at Z", "The lines through matched points meet at the center $Z$.", P, key="AB", key2="A′-B′", aux="Z-A′ Z-B′", names={"A": "(1, 1)", "B": "(2, 1)", "A′": "(4, 7)", "B′": "(6, 7)"}, at={"A": 160, "B": -20, "A′": 140, "B′": 40}))
Z = {"C": (1.0, 1.0), "P": (3.0, 1.0), "Q": (1.0, 3.0)}; assert near(dist(rot(Z["P"], Z["C"], 90), Z["Q"]), 0)
keep(draw("c-rot", "The point (3, 1) turned through 90 degrees about (1, 1) to (1, 3)", "A quarter turn takes the vector $(2,0)$ to $(0,2)$.", Z, key="CP", key2="CQ", curves=[(arc(Z["C"], 2, 0, 90), "aux")], axes=(-.5, 4, -.5, 3.8), right="C:PQ", names={"C": "(1, 1)", "P": "(3, 1)", "Q": "(1, 3)"}, at={"C": 215, "P": -60, "Q": 60}))
q = 35.0; Z = {"A": (0.0, q), "B": (q, q), "C": (q, 0.0), "D": O, "X": (q, q - 15), "Y": (14.0, 0.0), "X′": (-15.0, 0.0)}; assert near(dist(Z["X"], Z["Y"]), 29) and near(dist(Z["X′"], Z["Y"]), 29) and near(dist(Z["A"], Z["X"]), dist(Z["A"], Z["X′"]))
keep(draw("ex-smt19", "The square ABCD with X on BC, Y on CD, and the triangle ABX turned about A to ADX'", "Triangles $AXY$ and $AX'Y$ have equal sides.", Z, given="ABCDA", key="AX XY YA", key2="A-X′-D", lens="XY=29; YC=21; BX=15; X′-D=15", at={"Y": -90, "D": -90, "X′": -90, "X": 0}))
c = 29 ; L = math.sqrt(29.0); Z = {"C": O, "B": (L, 0.0), "A": (0.0, L)}; Z["P"] = min(circle_circle(O, 2 * r2, Z["B"], 5), key=lambda p: dist(p, Z["A"])); assert near(dist(Z["P"], Z["A"]), 3); Z["P′"] = rot(Z["P"], O, -90); assert near(dist(Z["P′"], Z["B"]), 3) and near(dist(Z["P"], Z["P′"]), 4)
keep(draw("p-lehigh10", "The isosceles right triangle ABC with P inside and P turned about C to P'", "Triangle $PP'B$ has sides $3$, $4$, $5$.", Z, given="ABCA", key="C-P-P′-C", key2="P-B-P′", aux="AP", right="P′:PB", lens="AP=3; PB+=5; P-P′=4; P′-B=3", at={"P": 80, "P′": -100}))
q2 = 5 + 2 * r2; q = math.sqrt(q2); Z = {"A": (0.0, q), "B": O, "C": (q, 0.0), "D": (q, q)}; Z["P"] = min(circle_circle(O, 2, Z["A"], 1), key=lambda p: dist(p, Z["C"])); assert near(dist(Z["P"], Z["C"]), 3); Z["P′"] = rot(Z["P"], O, -90); assert near(dist(Z["P′"], Z["C"]), 1) and near(dist(Z["P"], Z["P′"]), 2 * r2)
keep(draw("p-sq", "The square ABCD with P inside and the triangle ABP turned about B to CBP'", "The turn about $B$ takes triangle $BPA$ to triangle $BP'C$.", Z, given="ABCDA", key="B-P-P′-B", key2="P-C-P′", aux="PA", right="P′:PC", lens="PA!=1; PC=3; BP=2; P′-C=1", at={"P": 30, "P′": -110}))
Z = {"A": O, "B": (6.0, 5.0), "B′": (6.0, 4.0), "a": (-1.0, 1.0), "b": (7.4, 1.0), "c": (-1.0, 2.0), "d": (7.4, 2.0), "P": (1.5, 1.0), "Q": (1.5, 2.0)}; assert near(pdist(Z["P"], O, Z["B′"]), 0)
keep(draw("p-bridge", "The river between y = 1 and y = 2 with the shortest path from A over the bridge PQ to B", "Moving $QB$ down by $1$ gives the straight segment from $A$ to $B'$.", Z, given="ab cd", key="APQB", aux="P-B′-B", hide="a b c d", at={"P": -50, "Q": 120, "B": 90, "B′": -30}))
Z = {"A": (0.0, 3.0), "B": (4.0, 5.0), "B′": (4.0, -5.0), "P": (1.5, 0.0)}; assert near(pdist(Z["P"], Z["A"], Z["B′"]), 0)
keep(draw("c-refl", "The path from (0, 3) by the x-axis to (4, 5) and the reflection of (4, 5)", "The path $APB$ is as long as the straight segment $AB'$.", Z, key="APB", aux="P-B′ B-B′", axes=(-1, 5.2, -5.4, 5.8), names={"P": "P"}, at={"P": -130, "A": 160}))
Z = {"P": (-1.0, -2.0), "Q": (4.0, 2.0), "R": (1.0, -.4), "a": (1.0, -2.8), "b": (1.0, 2.8), "S": (1.0, 1.2)}; assert near(pdist(Z["R"], Z["P"], Z["Q"]), 0)
keep(draw("p-ahsme69", "The points P and Q on opposite sides of the line x = 1 with R on segment PQ", "Any other point $S$ of the line gives a longer path.", Z, given="ab", key="PQ", aux="PSQ", hide="a b", at={"R": -40, "S": 150}))
Z = {"A": (5.0, 5.0), "B": (2.0, 1.0), "B′": (-2.0, 1.0), "C": (0.0, 15 / 7)}; assert near(pdist(Z["C"], Z["A"], Z["B′"]), 0)
keep(draw("p-ahsme53", "The points A = (5, 5) and B = (2, 1), the reflection of B in the y-axis, and the best point C", "$C$ is where $AB'$ crosses the $y$-axis.", Z, key="ACB", aux="C-B′-B", axes=(-3, 6, -.8, 5.8), at={"C": 120, "B": -40, "B′": 200}))
Z = {"B": O, "C": (24.0, 0.0), "A": (0.0, 3.0), "D": (24.0, 4.0), "A′": (0.0, -3.0)}; Z["M"] = meet(Z["A′"], Z["D"], O, Z["C"]); assert near(angle_at(Z["M"], Z["A"], O), angle_at(Z["M"], Z["D"], Z["C"])) and near(dist(Z["A′"], Z["D"]), 25)
keep(draw("p-smt18", "The trapezoid with M on BC and the reflection A' of A in BC", "$A'$, $M$ and $D$ are on one line.", Z, given="ABCDA", key="AMD", aux="B-A′-M", right="B:CA C:DB", lens="AB=3; CD=4; BC!=24", at={"M": -80}))
P = (1.0, 7.0); Z = {"P": P, "P₁": (-1.0, 7.0), "P₂": (7.0, 1.0), "e": O, "f": (7.4, 7.4)}; Z["Q"], Z["R"] = meet(Z["P₁"], Z["P₂"], O, (0.0, 1.0)), meet(Z["P₁"], Z["P₂"], O, (1.0, 1.0)); assert near(dist(Z["P₁"], Z["P₂"]), 10)
keep(draw("p-lehigh22", "The point P = (1, 7) with its reflections in the y-axis and in y = x and the shortest closed path", "The closed path $PQRP$ is as long as the segment $P_1P_2$.", Z, key="PQRP", aux="P₁-Q R-P₂ ef", axes=(-1.8, 8, -.8, 8.4), hide="e f", at={"P": 60, "P₁": 200, "Q": -150, "R": -60, "P₂": 0}))
Z = {"X": O, "X′": (4.0, 0.0), "Y": (1.0, 2.0), "Y′": (3.0, 2.0), "O": (2.0, 4.0), "m": (2.0, -.5)}; assert near(dist(rot(O, Z["O"], 53.13010235415598), Z["X′"]), 0) and near(dist(rot(Z["Y"], Z["O"], 53.13010235415598), Z["Y′"]), 0)
keep(draw("c-recover", "The segments XY and X'Y' and the center O on the line x = 2", "The center $O$ is above both segments.", Z, key="XY", key2="X′-Y′", aux="O-X O-X′ Om", ang="O:X-X′", hide="m", at={"O": 90, "X": 200, "X′": -20, "Y": 150, "Y′": 30}, rad=34))
Z = {"O": O, "P": mul(deg(0), 3), "a": mul(deg(10), 3.8), "b": mul(deg(35), 3.8)}; Z["P′"] = refl(Z["P"], O, Z["a"]); Z["P″"] = refl(Z["P′"], O, Z["b"]); assert near(angle_at(O, Z["P"], Z["P″"]), 50)
keep(draw("c-two", "P reflected in one line to P' and then in a second line, 25 degrees away, to P''", "$P$ goes to $P'$ and then to $P''$, $50^\\circ$ from the start.", Z, given="Oa Ob", key="OP", key2="O-P″", aux="P-P′-P″", ang="O:ab=25°", hide="a b", at={"O": 180}, rad=40))
Z = {"A": (1.0, 2.0), "B": (3.0, 3.0), "A′": (3.0, 1.0), "B′": (4.0, 3.0), "P": (3.5, 4.5)}; assert near(dist(Z["P"], Z["A"]), dist(Z["P"], Z["A′"])) and near(dist(Z["P"], Z["B"]), dist(Z["P"], Z["B′"]))
keep(draw("p-amc23", "Segment AB, its image A'B' and the center of rotation P", "$PA=PA'$ and $PB=PB'$.", Z, key="AB", key2="A′-B′", aux="PA P-A′ PB P-B′", axes=(-.4, 5.2, -.5, 5.2), at={"P": 60, "A": 200, "B": 160, "B′": 0, "A′": -60}))
Z = {"P": (3.0, 1.0), "O₁": O, "O₂": (2.0, 0.0), "C": (1.0, -1.0)}; Z["P′"] = rot(Z["P"], O, 90); Z["P″"] = rot(Z["P′"], Z["O₂"], 90); assert near(dist(mid(Z["P"], Z["P″"]), Z["C"]), 0)
keep(draw("p-compose", "P turned about (0, 0) to P' and then about (2, 0) to P'', with the midpoint C of PP''", "$C=(1,-1)$ is the midpoint of $PP''$ for every starting point $P$.", Z, key="O₁-P O₁-P′", key2="O₂-P′ O₂-P″", aux="P-P″", right="O₁:P-P′ O₂:P′-P″", at={"O₁": 215, "O₂": 20, "C": -10}))
A, B = O, (1.0, 0.0); P = ((3 + s) / 2, -(1 + s) / 2); f = rot(P, A, 60); assert near(dist(rot(f, B, -90), P), 0); Z = {"A": A, "B": B, "P": P, "F": f, "H": (P[0], 0.0)}
keep(draw("p-cmimc18", "The point P, its image f(P) under the rotation about A, and the lines from A and B to P", "The rotation about $B$ brings $f(P)$ back to $P$.", Z, given="AB", key="AP AF", key2="BP BF", aux="BHP", ang="A:PF=60°", right="B:FP H:BP", names={"F": "f(P)", "H": ""}, at={"A": 180, "B": 130}))
Z = {"C": O, "P": (.8, .4), "Q": (2.0, .5), "R": (1.2, 1.5)}; Z.update({k + "′": dil(Z[k], O, -3) for k in "PQR"})
keep(draw("c-area", "A triangle and its image under a dilation with factor -3", "The image is three times as large, on the other side of the center.", Z, key="PQRP", key2="P′-Q′-R′-P′", aux="P-P′ Q-Q′ R-R′", names={k: "" for k in Z if k != "C"}, at={"C": 120}))
Z = {"A": O, "B": (12.0, 0.0), "C": (24.0, 0.0), "S": (4.0, 0.0), "T": (16.0, 0.0)}; m1 = 1 / math.sqrt(15); m2 = -.5 / math.sqrt(1 - .25 * 1); m1 = math.tan(math.asin(1 / 4)); m2 = -math.tan(math.asin(2 / 4)); X = meet(Z["S"], (5.0, m1), Z["T"], (17.0, m2)); Z["X"] = X; Z["a"], Z["b"] = (-1.0, -5 * m1), (X[0] + 2.4, m1 * (X[0] - 1.6)); Z["c"], Z["d"] = (X[0] - 1.6, m2 * (X[0] - 17.6)), (23.0, 7 * m2)
assert all(near(pdist(Z[k], Z[u], Z[v]), r) for k, r, u, v in (("A", 1, "a", "b"), ("B", 2, "a", "b"), ("B", 2, "c", "d"), ("C", 4, "c", "d")))
keep(draw("ex-aime06", "The three circles with their internal tangents t1 and t2 through S and T", "$S$ and $T$ divide the segments of centers in the ratio $1:2$.", Z, key="ab", key2="cd", aux="AC", circ=[("A", 1, g), ("B", 2, g), ("C", 4, g)], names={"A": "", "B": "", "C": "", "X": ""}, hide="a b c d", at={"S": -60, "T": 60}))
Z = {"E": (-10.0, 0.0), "O₁": O, "O₂": (30.0, 0.0)}; t = .75; Z["P"], Z["Q"] = (6.0, 12.0), (6.0, -12.0); Z["a"], Z["b"] = (22.0, 24.0), (22.0, -24.0); assert near(pdist(Z["O₁"], Z["E"], Z["P"]), 6) and near(pdist(Z["O₂"], Z["E"], Z["P"]), 24)
Z["T"] = (6.0, 0.0)
keep(draw("p-aime22", "The two tangent circles of radii 6 and 24 with their three common tangents", "The triangle has its vertex at the external center $E$ of the circles.", Z, given="Ea Eb", key="EPQE", aux="E-O₂", fill="EPQ", circ=[("O₁", 6, g), ("O₂", 24, g)], names={k: "" for k in ("P", "Q", "T", "O₁", "O₂")}, hide="a b", at={"E": 180}))
T = tri(14, 15, 13); I = incen(T["A"], T["B"], T["C"]); k = 1 - 14 / 21; Z = dict(T); Z["D"], Z["E"] = lerp(T["A"], T["B"], k), lerp(T["A"], T["C"], k); I2 = lerp(T["A"], I, k); Z["F"], Z["G"] = lerp(T["A"], Z["D"], k), lerp(T["A"], Z["E"], k); assert near(pdist(I, Z["D"], Z["E"]), 4) and near(pdist(I2, Z["D"], Z["E"]), 4 * k) and near(pdist(I2, Z["F"], Z["G"]), 4 * k)
keep(draw("p-smt23", "Triangle ABC with its incircle, the parallel tangent DE, the incircle of ADE and the parallel tangent FG", "Triangles $AFG$, $ADE$ and $ABC$ are similar, each step with the same ratio.", Z, given="ABCA", key="DE", key2="FG", circ=[(I, 4, g), (I2, 4 * k, "key")], at={"F": 160, "D": 170, "E": 10, "G": 20, "A": 90}))
Z = {"P": mul(deg(90), 6.0), "Q": mul(deg(210), 6.0), "R": mul(deg(-30), 6.0)}; k = 1 - 2 / 3; ins = {x + "′": mul(Z[x], k) for x in "PQR"}; Z.update(ins); nm = {}
cv = []; ed = [("P", "Q", 150), ("Q", "R", 270), ("R", "P", 30)]; kk = ""
for i, (u, v, a) in enumerate(ed): Z["u%d" % i], Z["v%d" % i] = add(Z[u], mul(deg(a), 2)), add(Z[v], mul(deg(a), 2)); kk += " u%d-v%d" % (i, i); cv.append((arc(Z[u], 2, a - 120, a), "key"))
keep(draw("p-umd24", "The triangle of side 6 root 3 with the band of points within 2 of its sides", "The band within $2$ of the triangle: outside it has rounded corners, and inside a smaller triangle is left.", Z, given="PQRP", key=kk.strip() + " P′-Q′-R′-P′", curves=cv, lens="QR=6√3", hide=" ".join(k for k in Z)))
Z = {"B": O, "M": (4.0, 0.0), "C": (8.0, 0.0), "A": (5.0, 2 * math.sqrt(6))}; assert near(norm(Z["A"]), 7) and near(dist(Z["A"], Z["M"]), 5) and near(dist(Z["A"], Z["C"]) ** 2, 33)
keep(draw("c-median", "Triangle ABC with A on the circle of radius 7 about B and the circle of radius 5 about M", "The circles about $B$ and $M$ cross at $A$.", Z, given="ABCA", key="AM", circ=[("M", 5, "aux")], curves=[(arc(O, 7, -10, 75), "aux")], ticks="BM MC", lens="BA=7; AM=5", at={"M": -90, "C": -45, "A": 70}))
Z = {"P": (-1.0, 0.0), "Q": (1.0, 0.0), "U": (0.0, math.sqrt(15)), "V": (0.0, s), "W": (-3.0, 0.0)}; assert near(dist(Z["P"], Z["U"]), 4) and near(dist(Z["P"], Z["V"]), 2)
Z["W"] = (3.0, 0.0)
keep(draw("p-ahsme93", "The two unit circles with three circles of radius 3 tangent to both", "One circle of each kind: touching both from outside (blue), enclosing both (orange) and enclosing one (dashed).", Z, circ=[("P", 1, g), ("Q", 1, g), ("U", 3, "key"), ("V", 3, "key2"), ("W", 3, "aux")], names={k: "" for k in Z}))
x = math.sqrt(24); Z = {"A": O, "P": (-x, -1.0), "Q": (x, -1.0), "a": (-6.0, -4.0), "b": (6.0, -4.0), "c": (-6.0, -1.0), "d": (6.0, -1.0), "e": (-6.0, -7.0), "f": (6.0, -7.0)}
keep(draw("p-count", "The circle of radius 5 about A and the two lines at distance 3 from the line l", "One of the two parallels cuts the circle twice, and the other misses it.", Z, given="ab", key="cd ef", circ=[("A", 5, "key2")], names={"P": "", "Q": ""}, hide="a b c d e f", tags=[((6.0, -4.0), "ℓ", 0)]))
Z = {"C": (2.0, 2.0), "P": (0.0, 2.0), "T": (2.0, 0.0), "a": (-.4, -.4), "b": (4.2, 4.2)}
keep(draw("p-circle", "The circle of radius 2 about (2, 2) through (0, 2), touching the x-axis", "The center is on $y=x$, at distance $2$ from both the point and the axis.", Z, key="CP CT", aux="ab", circ=[("C", 2, g)], axes=(-1, 4.6, -1, 4.8), names={"P": "(0, 2)", "T": "", "C": ""}, hide="a b", at={"P": 150}))
T = {"A": (6.0, 6 * s), "B": O, "C": (12.0, 0.0), "D": (3.0, 0.0)}; m_ = mid(T["A"], T["D"]); n = perp(sub(T["D"], T["A"])); T["E"], T["F"] = meet(m_, add(m_, n), T["A"], T["B"]), meet(m_, add(m_, n), T["A"], T["C"]); assert near(dist(T["E"], T["F"]), 39 * math.sqrt(39) / 35)
keep(draw("p-lehigh15", "The equilateral triangle ABC with A folded to D on BC and the crease EF", "The crease is the perpendicular bisector of $AD$. So $EA=ED$ and $FA=FD$.", T, given="ABCA", key="EF", aux="ED FD", lens="BD=3; DC=9", at={"E": 170, "F": 20, "D": -90}))
Z = {"A": O, "B": (8.0, 0.0), "C": (8.0, 6.0), "D": (0.0, 6.0)}; Z["B′"] = refl(Z["B"], O, Z["C"]); assert near(dist(Z["B′"], Z["D"]), 14 / 5)
keep(draw("p-smt21", "The rectangle ABCD with B folded over the diagonal AC to B'", "$B'$ is the mirror image of $B$ in $AC$.", Z, given="ABCDA AC", key="D-B′", aux="A-B′-C", right="B′:AC", lens="AB=8; BC=6", at={"B′": 90, "D": 170}))
Z = {"V": O, "C": (5.6, 0.0), "P": (5.6, -1.6), "Q": (5.6, 1.6)}; r = -math.degrees(math.atan2(-1.6, 5.6)); Z = {k: rot(p, O, r) for k, p in Z.items()}; assert near(Z["P"][1], 0)
keep(draw("p-aime08", "The cone lying on the table, seen from the side, with r, h and the slant height L", "The cone from the side. Its slant height $L$ is the radius of the circle traced on the table.", Z, given="QVP", key="VC", key2="CP", aux="CQ", right="C:VP", lens="VP=L; VC=h; CP=r", names={"C": "", "Q": ""}, at={"V": 180, "P": 0}))
a = 60; n = deg(a); Z = {"A": O, "B": (6.0, 0.0)}; Z["P"], Z["Q"], Z["P₁"], Z["Q₁"] = mul(n, 4), add(Z["B"], n), mul(deg(-60), 4), add(Z["B"], deg(-60)); assert near(dist(Z["P"], Z["Q"]), 3 * s)
keep(draw("p-belt", "Two pulleys of radii 4 and 1 with centers 6 apart and the belt around them", "Each straight part has length $3\\sqrt3$. The belt turns through $\\frac{4\\pi}3$ on the large pulley and $\\frac{2\\pi}3$ on the small one.", Z, key="PQ P₁-Q₁", aux="AP BQ AB A-P₁ B-Q₁", circ=[("A", 4, g), ("B", 1, g)], curves=[(arc(O, 4, 60, 300), "key"), (arc(Z["B"], 1, -60, 60), "key")], right="P:AQ Q:BP", lens="AP=4; AB=6", names={k: "" for k in Z}))
y = 1 / s; ts = [0, (2 - y) / 4, .5, (4 - y) / 4, 1]; fo = lambda v, L: (lambda m: m if m <= L else 2 * L - m)(v % (2 * L)); Z = {"p%d" % i: (fo(6 * t, 3), fo(y + 4 * t, 2)) for i, t in enumerate(ts)}; assert near(dist(Z["p0"], Z["p4"]), 0) and near(sum(dist(Z["p%d" % i], Z["p%d" % (i + 1)]) for i in range(4)), 2 * math.sqrt(13))
Z.update({"a": O, "b": (3.0, 0.0), "c": (3.0, 2.0), "d": (0.0, 2.0)})
keep(draw("r-lehigh16", "The path of the ball on the 2 by 3 table", "The path is a parallelogram. Unfolded, it is one straight segment.", Z, given="abcda", key="p0-p1-p2-p3-p0", lens="ab=3; bc=2", names={"p1": "", "p2": "", "p3": "", "p0": "start"}, hide="a b c d p4", at={"p0": 180}))
Z = {"C": O, "A": (2.0, 0.0), "B": (0.0, 2.0), "M": (1.0, 0.0), "M₁": (-1.0, 0.0), "M₂": (2.0, 1.0)}; Z["R"], Z["Q"] = meet(Z["M₁"], Z["M₂"], O, Z["B"]), meet(Z["M₁"], Z["M₂"], Z["A"], Z["B"]); assert near(dist(Z["M₂"], refl(Z["M"], Z["A"], Z["B"])), 0) and near(min(dist(Z["M"], Z["R"]), dist(Z["R"], Z["Q"]), dist(Z["M"], Z["Q"])), math.sqrt(10) / 4)
keep(draw("r-lehigh17", "The isosceles right triangle with the midpoint M of CA, its reflections M1 and M2, and the triangle MRQ", "The perimeter of $MRQ$ equals $M_1M_2$.", Z, given="ABCA", key="MRQM", aux="M₁-R Q-M₂ M₁-C", right="C:AB", at={"C": -90, "M": -90, "A": -45, "M₁": 200, "R": 140, "Q": 70, "M₂": 0}))
Z = {"A": O, "B": (2.0, 0.0), "C": (2.0, 1.0), "D": (0.0, 1.0)}; Z["B′"] = refl(Z["B"], O, Z["C"]); Z["E"] = meet(O, Z["B′"], Z["D"], Z["C"]); assert near(polyarea([O, Z["E"], Z["C"]]), 5 / 8)
keep(draw("r-smt23g", "The 2 by 1 rectangle with triangle ABC reflected in the diagonal AC and the overlap AEC", "The overlap $AEC$ is isosceles with $EA=EC$.", Z, given="ABCDA", key="A-B′-C-A", fill="AEC", ticks="AE EC", lens="AB=2; BC=1", at={"E": 130, "B′": 90}))
a = 22; Z = {"O": O, "p": (-.5, -.5), "q": (.5, -.5), "r": (.5, .5), "t": (-.5, .5), "u": deg(a), "v": add(deg(a), deg(a + 90)), "w": deg(a + 90)}; X = (.5, .5 * math.tan(math.radians(a))); Z["X"] = X
for k in (1, 2, 3): Z["X%d" % k] = rot(X, O, 90 * k)
keep(draw("r-lehigh08", "Two unit squares, one with a vertex at the center O of the other", "Four quarter-turn copies of the overlap fill the first square.", Z, given="pqrtp", key="OuvwO", fill="O-X-r-X1", aux="O-X2 O-X3", names={"X": "", "X1": "", "X2": "", "X3": ""}, hide="p q r t u v w X2 X3", at={"O": 225}))
Z = {"A": O, "B": (4.0, 0.0), "C": (0.0, 4.0), "Z": (10 / 3, 10 / 3), "A′": (5.0, 5.0), "B′": (3.0, 5.0), "C′": (5.0, 3.0)}; assert all(near(dist(dil(Z[k], Z["Z"], -.5), Z[k + "′"]), 0) for k in "ABC")
keep(draw("r-dil", "Triangles ABC and A'B'C' with the lines through matched points meeting at Z", "The lines $AA'$, $BB'$, $CC'$ meet at the center $Z$, which is between the triangles.", Z, given="ABCA", key="A′-B′-C′-A′", aux="A-A′ B-B′ C-C′", at={"Z": -20, "A": 225, "B": -45, "C": 135}))
Z = {"C": (2.0, 3.0), "P": (5.0, 1.0), "Q": (4.0, 6.0)}; assert near(dist(rot(Z["P"], Z["C"], 90), Z["Q"]), 0)
keep(draw("r-rot2", "The point (5, 1) turned through 90 degrees about (2, 3) to (4, 6)", "The vector $(3,-2)$ turns to $(2,3)$.", Z, key="CP", key2="CQ", axes=(-.6, 6.6, -.6, 7), right="C:PQ", names={"C": "(2, 3)", "P": "(5, 1)", "Q": "(4, 6)"}, at={"C": 180, "P": -40, "Q": 80}))
Z = {"A": (0.0, 1.0), "B": (6.0, 2.0), "B′": (6.0, -2.0), "P": (2.0, 0.0), "a": (-.6, 0.0), "b": (7.0, 0.0)}; assert near(pdist(Z["P"], Z["A"], Z["B′"]), 0)
keep(draw("r-reflect", "The ray from (0, 1) reflected at P on the mirror y = 0 to (6, 2)", "Unfolded in the mirror, the ray goes straight to $(6,-2)$.", Z, given="ab", key="APB", aux="P-B′", names={"A": "(0, 1)", "B": "(6, 2)", "B′": "(6, −2)"}, hide="a b", at={"P": -120, "A": 90}))
Z = {"a": (0.0, -.6), "b": (0.0, 3.0), "c": (3.0, -.6), "d": (3.0, 3.0), "P": (1.2, 1.2), "P′": (-1.2, 1.2), "P″": (7.2, 1.2)}
keep(draw("r-two", "P reflected in x = 0 to P' and then in x = 3 to P''", "$P$ goes to $P'$ and then to $P''$, $6$ to the right of $P$.", Z, given="ab cd", key="P-P″", aux="P-P′", hide="a b c d", at={"P": 90, "P′": 90, "P″": 90}))
Z = {"X": O, "Y": (2.0, 0.0), "Z": (2.0, 2.0), "O": (1.0, 1.0)}
keep(draw("r-fix", "The segments from (0, 0) to (2, 0) and from (2, 0) to (2, 2) with the center (1, 1)", "The center $(1,1)$ is equally far from all three points.", Z, key="XY", key2="YZ", aux="OX OY OZ", right="O:XY", names={"X": "(0, 0)", "Y": "(2, 0)", "Z": "(2, 2)", "O": "(1, 1)"}, at={"O": 130, "X": 200, "Y": -40, "Z": 50}))
Z = {"B": O, "C": (4.2, 0.0), "A": mul(deg(68), 3)}; Z["D"], Z["E"] = rot(Z["A"], O, 60), rot(Z["C"], O, -60); assert near(dist(Z["A"], Z["E"]), dist(Z["D"], Z["C"])) and near(dist(rot(Z["D"], O, -60), Z["A"]), 0) and near(dist(rot(Z["C"], O, -60), Z["E"]), 0)
keep(draw("r-proof", "Triangle ABC with equilateral triangles ABD and BCE on its sides, and the segments AE and DC", "The turn of $60^\\circ$ about $B$ takes $DC$ to $AE$.", Z, given="ABCA ADB BEC", key="DC", key2="AE", at={"B": 200}))
Z = {"O": O, "A": (3.0, 0.0)}; Bp = mul(deg(150), 4); Z["B"] = Bp; Z["O′"] = rot(O, Z["A"], -60); assert near(Z["O′"][0], 1.5) and near(dot(Z["O′"], Bp), 0); C = rot(Bp, Z["A"], 60); assert near(norm(rot(Bp, Z["A"], 60)), 5) or near(norm(rot(Bp, Z["A"], -60)), 5); Z["C"] = rot(Bp, Z["A"], 60) if near(norm(rot(Bp, Z["A"], 60)), 5) else rot(Bp, Z["A"], -60)
assert near(s / 4 * dist(Z["A"], Bp) ** 2, 9 + 25 / 4 * s) and near(dist(Z["O′"], Bp), 5)
keep(draw("ch-aime12", "The three circles with the largest equilateral triangle ABC and the point O' of the rotation about A", "Triangle $OO'B$ has sides $3$, $4$, $5$.", Z, key="ABCA", key2="O-O′-B-O", aux="OA A-O′", circ=[(O, 3, g), (O, 4, g), (O, 5, g)], right="O:O′-B", at={"O": 60, "A": 0, "B": 150, "O′": 90, "C": 210}))
Z = {"B": (-5.5, 0.0), "C": (5.5, 0.0)}; Z["A"] = (0.0, math.sqrt(22 ** 2 - 5.5 ** 2)); fd = lambda t: angle_at(Z["B"], Z["A"], add(Z["A"], mul(deg(t), 19))) + angle_at(Z["C"], Z["A"], add(Z["A"], mul(deg(t), 19))) - 90
t = bisect(fd, 270.01, 283) if fd(270.01) * fd(283) < 0 else None; assert t is not None, (fd(270), fd(280), fd(283))
Z["D"] = add(Z["A"], mul(deg(t), 19)); ap = angle_at(Z["A"], Z["B"], Z["C"]); Z["D′"] = rot(Z["D"], Z["A"], ap); assert near(dist(Z["D′"], Z["C"]), dist(Z["D"], Z["B"])) and near(dist(Z["D"], Z["D′"]), 9.5, 1e-4)
keep(draw("ch-hmmt22", "Triangle ABC with D inside and triangle ABD turned about A to ACD'", "The angle $DCD'$ is right, and triangle $ADD'$ is similar to $ABC$.", Z, given="ABCA", key="D-D′", key2="BD C-D′", aux="AD A-D′ DC", lens="AB!=22; BC!=11"))
A = deg(150); th = 30; Z = {"A": deg(165), "C": deg(-15)}; b = add(Z["A"], mul(deg(-15 + 13), 1)); u, v = deg(-15 + 13), deg(-15 - 17); Z["B"], Z["D"] = add(Z["A"], mul(u, -2 * dot(Z["A"], u))), add(Z["A"], mul(v, -2 * dot(Z["A"], v))); assert near(norm(Z["B"]), 1) and near(angle_at(Z["A"], Z["B"], Z["D"]), 30)
Z["C₁"], Z["C₂"] = refl(Z["C"], Z["A"], Z["B"]), refl(Z["C"], Z["A"], Z["D"]); Z["P"], Z["Q"] = meet(Z["C₁"], Z["C₂"], Z["A"], Z["B"]), meet(Z["C₁"], Z["C₂"], Z["A"], Z["D"]); assert near(dist(Z["C₁"], Z["C₂"]), 2)
keep(draw("ch-hmmt11", "The quadrilateral with diameter AC, the reflections of C in AB and AD, and the shortest path C1 P Q C2", "Triangle $AC_1C_2$ is equilateral with side $AC$.", Z, given="ABCDA AC", key="CPQC", aux="A-C₁-P Q-C₂-A", circ=[(O, 1, g)], at={"P": 100, "Q": -100, "C": -10, "B": 60, "D": -80}))
A, B, C, D = (0.0, 12.0), (10.0, 9.0), (8.0, 0.0), (-4.0, 7.0); E = add(D, (12.0, 8.0)); ln = lambda a, b, c, d, e, f: meet((0.0, c / b), (1.0, (c - a) / b), (0.0, f / e), (1.0, (f - d) / e)); c1, c2 = 39, -5; c3, c4 = 0 - 36, 8 - 0; V = [ln(3, 1, p, 1, -3, q) for p, q in ((c1, c3), (c1, c4), (c2, c4), (c2, c3))]; assert near(dist(V[0], V[1]), dist(V[1], V[2])) and near(polyarea(V), 193.6)
Z = {"A": A, "B": B, "C": C, "D": D, "E": E}; Z.update({"v%d" % i: v for i, v in enumerate(V)})
keep(draw("ch-aime05", "The square with A, B, C, D on its four sides, and E with DE perpendicular and equal to AC", "$DE$ is $AC$ turned through $90^\\circ$, so $E$ is on the side through $B$.", Z, given="v0-v1-v2-v3-v0", key="AC", key2="DE", hide="v0 v1 v2 v3", at={"A": 100, "B": 10, "C": -80, "D": 190, "E": 30}))
T = tri(14, 15, 13); o = circum(T["A"], T["B"], T["C"]); ph = math.degrees(math.asin(.6)); Z = dict(T); Z.update({k + "′": rot(T[k], o, -ph) for k in "ABC"}); assert near(dot(sub(Z["A′"], Z["C′"]), (1, 0)), 0) and near(polyarea([Z[k] for k in ("A", "A′", "C", "C′", "B", "B′")]), 155.7, .01); Z["O"] = o
keep(draw("ch-aime26b", "Triangle ABC, its image A'B'C' under a rotation about the circumcenter O, and the hexagon of the six points", "$A'C'$ is perpendicular to $BC$. The hexagon is drawn with dashed sides.", Z, given="ABCA", key="A′-B′-C′-A′", aux="A-A′-C-C′-B-B′-A", circ=[("O", 65 / 8, g)]))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/g2_12.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
