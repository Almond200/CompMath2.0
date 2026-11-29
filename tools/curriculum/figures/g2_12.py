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

js = ("// Generated by tools/curriculum/figures/g2_12.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
