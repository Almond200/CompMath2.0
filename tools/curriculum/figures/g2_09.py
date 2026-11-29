#!/usr/bin/env python3
"""Figures for geometry-2/G2.9 (Conic Sections and Algebraic Loci), drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.09-figures.js.

usage: python3 tools/curriculum/figures/g2_09.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.9"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.09-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def sample(fn, t0, t1, n=200): return [fn(t0 + (t1 - t0) * i / n) for i in range(n + 1)]

# ---- The parabola: focus, directrix, equal distances, latus rectum ----
p = 1.0; F = (0.0, p); P = (2.6, 2.6 ** 2 / (4 * p)); Dp = (P[0], -p)
assert close(dist(P, F), dist(P, Dp))
L1, L2 = (-2 * p, p), (2 * p, p); assert close(L1[1], L1[0] ** 2 / (4 * p))
f = Fig("parabola", "The parabola x squared equals 4py with focus F at height p and directrix y equals minus p; a point P on it is equally far from F and from the directrix; the chord through F perpendicular to the axis has length 4p",
        "Every point $P$ of $x^2=4py$ is as far from the focus $F=(0,p)$ as from the directrix $y=-p$: $PF=PD$. The vertex $V$ is halfway between. The chord through $F$ parallel to the directrix has length $4p$.",
        (-4.2, 4.2, -1.8, 3.6), width=380, crop=True)
f.curve(sample(lambda u: (u, u * u / (4 * p)), -3.6, 3.6), "given"); f.seg((-4.0, -p), (4.0, -p), "aux")
f.seg(P, F, "key"); f.seg(P, Dp, "key2"); f.right(Dp, P, (4.0, -p), 8); f.seg(L1, L2, "aux")
for X_, n, at in ((F, "F", 200), (P, "P", 0), (Dp, "D", -90), ((0.0, 0.0), "V", -60), (L1, "", 0), (L2, "", 0)): f.point(X_, n, at=at)
f.tag((-3.6, -p), "y = −p", at=90)
keep(f)

# ---- The ellipse: foci, focal radii, and the a-b-c triangle ----
a, b = 4.0, 2.4; c = math.sqrt(a * a - b * b); F1, F2 = (-c, 0.0), (c, 0.0); th = math.radians(32)
P = (a * math.cos(th), b * math.sin(th)); B0 = (0.0, b)
assert close(dist(P, F1) + dist(P, F2), 2 * a) and close(dist(B0, F2), a)
f = Fig("ellipse", "An ellipse with foci F1 and F2 on the x-axis, a point P on it joined to both foci, and the right triangle formed by the center O, the focus F2 and the top vertex B with sides b, c and hypotenuse a",
        "$PF_1+PF_2=2a$ for every point of the ellipse. At the top vertex $B$ both distances are $a$, so the right triangle $OF_2B$ gives $b^2+c^2=a^2$.",
        (-4.8, 4.8, -3.0, 3.2), width=400)
f.curve(sample(lambda u: (a * math.cos(u), b * math.sin(u)), 0, 2 * math.pi, 240), "given"); f.seg((-4.6, 0), (4.6, 0), "aux")
f.seg(P, F1, "key"); f.seg(P, F2, "key"); f.seg((0, 0), B0, "key2"); f.seg(B0, F2, "key2"); f.right((0, 0), B0, F2, 8)
for X_, n, at in ((F1, "F₁", -90), (F2, "F₂", -90), (P, "P", 45), ((0.0, 0.0), "O", -120), (B0, "B", 90)): f.point(X_, n, at=at)
f.length((0, 0), B0, "b", side=1, italic=True); f.length((0, 0), F2, "c", side=-1, italic=True); f.length(B0, F2, "a", side=1, italic=True)
keep(f)

# ---- The hyperbola with its asymptotes ----
a, b = 1.2, 1.6; c = math.sqrt(a * a + b * b); F1, F2 = (-c, 0.0), (c, 0.0); u0 = 0.8
P = (a * math.cosh(u0), b * math.sinh(u0)); assert close(dist(P, F1) - dist(P, F2), 2 * a)
f = Fig("hyperbola", "A hyperbola with two branches, foci F1 and F2, its asymptotes through the center, and a point P on the right branch joined to both foci",
        "$|PF_1-PF_2|=2a$ on both branches; here $P$ is on the right branch, nearer $F_2$. The asymptotes $y=\\pm\\frac bax$ are dashed; far from the center the branches approach them.",
        (-4.6, 4.6, -3.4, 3.4), width=400, crop=True)
for sgn in (1, -1): f.curve(sample(lambda u: (sgn * a * math.cosh(u), b * math.sinh(u)), -1.75, 1.75), "given")
f.seg((-4.4, -4.4 * b / a), (4.4, 4.4 * b / a), "aux"); f.seg((-4.4, 4.4 * b / a), (4.4, -4.4 * b / a), "aux")
f.seg(P, F1, "key"); f.seg(P, F2, "key2")
for X_, n, at in ((F1, "F₁", -90), (F2, "F₂", -90), (P, "P", 0), ((a, 0.0), "", 0), ((-a, 0.0), "", 0)): f.point(X_, n, at=at)
keep(f)

# ---- The ellipse as a stretched circle ----
a, b = 4.0, 2.2; th = math.radians(130); Pc = (a * math.cos(th), a * math.sin(th)); Pe = (a * math.cos(th), b * math.sin(th))
assert close(Pe[1] / Pc[1], b / a)
f = Fig("stretch", "A circle of radius a and the ellipse with semi-axes a and b inside it; each point of the circle moves straight down toward the x-axis by the factor b over a",
        "Shrinking every height of the circle $x^2+y^2=a^2$ by the factor $\\frac ba$ gives the ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$. Areas shrink by the same factor, so the ellipse has area $\\pi ab$.",
        (-4.8, 4.8, -4.6, 4.6), width=380)
f.circle((0, 0), a, "aux"); f.curve(sample(lambda u: (a * math.cos(u), b * math.sin(u)), 0, 2 * math.pi, 240), "key")
f.seg((-4.6, 0), (4.6, 0), "aux"); f.seg(Pc, (Pc[0], 0), "key2")
for X_, n, at in ((Pc, "Q", 120), (Pe, "P", 200), ((Pc[0], 0.0), "", 0)): f.point(X_, n, at=at)
keep(f)

# ---- Lines through a point meeting an ellipse in 0, 1 or 2 points ----
a, b = 3.0, 2.0; A0 = (0.0, 3.4)
def meets(mm):
    A2 = 1 / a ** 2 + mm * mm / b ** 2; B2 = 2 * mm * A0[1] / b ** 2; C2 = A0[1] ** 2 / b ** 2 - 1; return B2 * B2 - 4 * A2 * C2
mt = math.sqrt((A0[1] ** 2 - b * b) / (a * a)); assert close(meets(mt), 0, 1e-9) and meets(mt + .3) > 0 and meets(mt - .3) < 0
f = Fig("tangency", "An ellipse and three lines through a point above it: one misses the ellipse, one touches it once, one cuts it twice",
        "Substituting $y=mx+k$ into the ellipse gives a quadratic in $x$. A negative discriminant means the line misses, zero means it touches (tangent), positive means it cuts twice.",
        (-4.6, 7.2, -3.6, 4.2), width=420)
f.curve(sample(lambda u: (a * math.cos(u), b * math.sin(u)), 0, 2 * math.pi, 240), "given")
for mm, role in ((mt - .45, "aux"), (mt, "key"), (mt + .7, "key2")):
    xe = 6.8 / math.hypot(1, mm); f.seg(A0, (xe, A0[1] - mm * xe), role)
f.point(A0, "A", at=90)
keep(f)

# ---- The reflective property: reflect one focus in the tangent ----
a, b = 4.0, 2.4; c = math.sqrt(a * a - b * b); F1, F2 = (-c, 0.0), (c, 0.0); th = math.radians(62)
P = (a * math.cos(th), b * math.sin(th)); T = unit((-a * math.sin(th), b * math.cos(th)))
def refl(Q, A_, u_):
    w = sub(Q, A_); proj = mul(u_, dot(w, u_)); return add(A_, sub(mul(proj, 2), w))
F1r = refl(F1, P, T)
assert close(dist(F1r, F2), 2 * a) and close(cross_ := (F1r[0] - P[0]) * (F2[1] - P[1]) - (F1r[1] - P[1]) * (F2[0] - P[0]), 0, 1e-9)
f = Fig("reflect", "An ellipse with foci F1 and F2, the tangent line at P, and the reflection F1 prime of F1 in the tangent; F1 prime, P and F2 lie on one line",
        "Reflect $F_1$ in the tangent at $P$ to get $F_1'$. Every other point $Q$ of the tangent is outside the ellipse, so $QF_1+QF_2>2a=PF_1+PF_2$: $P$ is where the tangent is nearest to a straight path, and $F_1'$, $P$, $F_2$ are collinear. Hence $PF_1$ and $PF_2$ make equal angles with the tangent.",
        (min(-a, F1r[0], (add(P, mul(T, -4.2)))[0], (add(P, mul(T, 3.6)))[0]) - 0.8, max(a, F1r[0], (add(P, mul(T, -4.2)))[0], (add(P, mul(T, 3.6)))[0]) + 0.8,
         -b - 0.8, max(F1r[1], (add(P, mul(T, -4.2)))[1], (add(P, mul(T, 3.6)))[1]) + 0.8), width=400)
f.curve(sample(lambda u: (a * math.cos(u), b * math.sin(u)), 0, 2 * math.pi, 240), "given")
f.seg(add(P, mul(T, -4.2)), add(P, mul(T, 3.6)), "aux"); f.seg(F1, P, "key"); f.seg(P, F2, "key"); f.seg(F1r, P, "key2"); f.seg(F1, F1r, "aux")
f.angle(P, F1, add(P, mul(T, 2)), 1, 20, "key"); f.angle(P, F2, add(P, mul(T, -2)), 1, 20, "key")
for X_, n, at in ((F1, "F₁", -90), (F2, "F₂", -90), (P, "P", 60), (F1r, "F₁′", 90)): f.point(X_, n, at=at)
keep(f)

# ---- 2014 HMMT November Theme 7 (solution figure): a focal chord and its trapezoid ----
p = 49 / 20; mm = math.sqrt(100 / 49 - 1)
xs = sorted([(4 * p * mm + s * math.sqrt(16 * p * p * mm * mm + 16 * p * p)) / 2 for s in (-1, 1)])
A, B = (xs[1], xs[1] ** 2 / (4 * p)), (xs[0], xs[0] ** 2 / (4 * p)); Fc = (0.0, p); D, C = (A[0], -p), (B[0], -p)
assert close(dist(A, B), 20) and close(abs(A[0] - B[0]), 14) and close(dist(A, Fc), A[1] + p)
f = Fig("hmmt14", "A parabola with focus F and directrix; a chord AB through F, and the feet D and C of the perpendiculars from A and B to the directrix forming the right trapezoid ABCD",
        "Each endpoint of the focal chord is as far from $F$ as from the directrix: $AD=AF$ and $BC=BF$. So the parallel sides of $ABCD$ add up to $AB$.",
        (-6.6, 12.8, -4.2, 22.4), width=360, crop=True)
f.curve(sample(lambda u: (u, u * u / (4 * p)), -5.0, 12.6), "given"); f.seg((-6.4, -p), (12.6, -p), "aux")
f.poly([A, B, C, D], "ff"); f.seg(A, B, "key"); f.seg(A, D, "key2"); f.seg(B, C, "key2"); f.seg(D, C, "key")
for X_, n, at in ((A, "A", 0), (B, "B", 180), (C, "C", -90), (D, "D", -90), (Fc, "F", 150)): f.point(X_, n, at=at)
keep(f)

# ---- Example figures added in the Geometry II review (batch 6, owner 2026-11-29) ----
def S(p_, k): return (p_[0] * k, p_[1] * k)

# 2021 Spring AMC 12A 20: AF = 20 (height plus p) and AV = 21; the larger root drawn
k = 0.11; p_ = (40 + math.sqrt(1108)) / 6; yA = 20 - p_; xA = math.sqrt(4 * p_ * yA)
A_ = (xA, yA); V_ = (0.0, 0.0); F_ = (0.0, p_); Dd = (xA, -p_)
assert close(dist(A_, F_), 20) and close(dist(A_, V_), 21) and close(dist(A_, Dd), 20)
f = Fig("amc21", "The parabola with vertex V and focus F, a point A on it at distance 20 from F and 21 from V, and the vertical segment from A to the directrix",
        "One of the two solutions. $AF$ equals the distance from $A$ to the directrix (dashed): the height of $A$ plus $FV$. That gives $y+p=20$; with $AV=21$, a quadratic in $p=FV$.",
        (-3.0, 3.0, -1.8, 1.6), width=320)
f.curve([S((x, x * x / (4 * p_)), k) for x in [-23 + 46 * i / 200 for i in range(201)]], "given")
f.seg(S((-24, -p_), k), S((24, -p_), k), "aux"); f.seg(S(A_, k), S(Dd, k), "aux")
f.seg(S(A_, k), S(F_, k), "key"); f.seg(S(A_, k), S(V_, k), "key2")
for X_, n_, at in ((V_, "V", -90), (F_, "F", 150), (A_, "A", 0)): f.point(S(X_, k), n_, at=at)
f.length(S(A_, k), S(F_, k), "20", side=-1); f.length(S(A_, k), S(V_, k), "21", side=1)
keep(f)

# 2019 AMC 10B 10: the ellipse CA + CB = 40 never reaches height 20
k = 0.09; a_, c_ = 20.0, 5.0; b_ = math.sqrt(a_ * a_ - c_ * c_); assert b_ < 20
f = Fig("amc19", "The ellipse of points C with CA plus CB equal to 40, foci A and B 10 apart, and the line at height 20 above AB, which the ellipse never reaches",
        "The points with $CA+CB=40$ form an ellipse whose highest points are $b=\\sqrt{375}\\approx19.4$ above $AB$. The height $20$ (dashed) is out of reach: no triangle.",
        (-2.2, 2.2, -2.0, 2.2), width=300)
f.curve([S((a_ * math.cos(t), b_ * math.sin(t)), k) for t in [2 * math.pi * i / 240 for i in range(241)]], "key")
f.seg(S((-22, 20), k), S((22, 20), k), "aux"); f.seg(S((-c_, 0), k), S((c_, 0), k), "given")
f.point(S((-c_, 0), k), "A", at=-90); f.point(S((c_, 0), k), "B", at=-90); f.point(S((0, b_), k), "", at=0)
keep(f)

# 2017 BMT Geometry 7: the equilateral triangle in the circle, stretched by 4/3
k = 0.5; tri = [(3 * math.cos(math.radians(a)), 3 * math.sin(math.radians(a))) for a in (90, 210, 330)]
st = [(x, y * 4 / 3) for x, y in tri]
for x, y in st: assert close(x * x / 9 + y * y / 16, 1)
f = Fig("bmt17", "The circle of radius 3 with an inscribed equilateral triangle, and the ellipse with semi-axes 3 and 4 obtained by stretching heights by four thirds, with the stretched triangle inscribed in it",
        "Stretching heights by $\\frac43$ sends the circle to the ellipse and the equilateral triangle (light) to an inscribed triangle of the ellipse (heavy), multiplying its area by $\\frac43$.",
        (-2.0, 2.0, -2.4, 2.4), width=260)
f.curve([S((3 * math.cos(t), 3 * math.sin(t)), k) for t in [2 * math.pi * i / 200 for i in range(201)]], "aux")
f.curve([S((3 * math.cos(t), 4 * math.sin(t)), k) for t in [2 * math.pi * i / 200 for i in range(201)]], "given")
f.poly([S(q, k) for q in st])
for i in range(3): f.seg(S(tri[i], k), S(tri[(i + 1) % 3], k), "key2"); f.seg(S(st[i], k), S(st[(i + 1) % 3], k), "key")
keep(f)

# Own Example: the hyperbola with foci (+-5, 0) through (5, 16/3)
k = 0.28; P_ = (5.0, 16 / 3); F1, F2 = (-5.0, 0.0), (5.0, 0.0)
assert close(dist(P_, F1) - dist(P_, F2), 6) and close(25 / 9 - (16 / 3) ** 2 / 16, 1)
br = lambda sg: [S((sg * 3 * math.cosh(t), 4 * math.sinh(t)), k) for t in [-1.25 + 2.5 * i / 120 for i in range(121)]]
f = Fig("hyp", "The hyperbola with foci F1 at minus 5, 0 and F2 at 5, 0 through the point P at 5, 16 thirds; the focal distances 34 thirds and 16 thirds differ by 6",
        "$PF_1=\\frac{34}3$ and $PF_2=\\frac{16}3$ differ by $2a=6$; with $c=5$, $b^2=16$. The hyperbola is $\\frac{x^2}9-\\frac{y^2}{16}=1$.",
        (-2.4, 2.4, -2.0, 2.0), width=300)
f.curve(br(1), "given"); f.curve(br(-1), "given")
f.seg(S(P_, k), S(F1, k), "key"); f.seg(S(P_, k), S(F2, k), "key2")
for X_, n_, at in ((F1, "F₁", -90), (F2, "F₂", -60), (P_, "P", 0)): f.point(S(X_, k), n_, at=at)
keep(f)

# 2024 AIME I 9: a rhombus with diagonals through the origin, vertices on the hyperbola
k = 0.09; th = math.radians(44.5)
r1 = 1 / math.sqrt(math.cos(th) ** 2 / 20 - math.sin(th) ** 2 / 24); r2 = 1 / math.sqrt(math.sin(th) ** 2 / 20 - math.cos(th) ** 2 / 24)
Av = (r1 * math.cos(th), r1 * math.sin(th)); Bv = (-r2 * math.sin(th), r2 * math.cos(th))
for q in (Av, Bv): assert close(q[0] ** 2 / 20 - q[1] ** 2 / 24, 1, 1e-9)
assert close(1 / r1 ** 2 + 1 / r2 ** 2, 1 / 120)
Cv, Dv = mul(Av, -1), mul(Bv, -1)
br = lambda sg: [S((sg * math.sqrt(20) * math.cosh(t), math.sqrt(24) * math.sinh(t)), k) for t in [-2.3 + 4.6 * i / 160 for i in range(161)]]
f = Fig("aime24", "The hyperbola x squared over 20 minus y squared over 24 equals 1 with its asymptotes, and a rhombus ABCD with all four vertices on it and diagonals meeting at the origin",
        "A rhombus with its vertices on the hyperbola and its diagonals through the origin. Its diagonals are perpendicular, and one of them must lie close to an asymptote (dashed), which is why $BD^2$ can approach but never reach $480$.",
        (-2.4, 2.4, -2.4, 2.4), width=300, crop=True)
f.curve(br(1), "given"); f.curve(br(-1), "given")
m_ = math.sqrt(24 / 20); f.seg(S((-25, -25 * m_), k), S((25, 25 * m_), k), "aux"); f.seg(S((-25, 25 * m_), k), S((25, -25 * m_), k), "aux")
f.poly([S(q, k) for q in (Av, Bv, Cv, Dv)])
for X_, Y_ in ((Av, Bv), (Bv, Cv), (Cv, Dv), (Dv, Av)): f.seg(S(X_, k), S(Y_, k), "key")
f.seg(S(Av, k), S(Cv, k), "key2"); f.seg(S(Bv, k), S(Dv, k), "key2")
for X_, n_, at in ((Av, "A", 0), (Bv, "B", 90), (Cv, "C", 180), (Dv, "D", -90)): f.point(S(X_, k), n_, at=at)
keep(f)

# 2022 AMC 12B 8: the quartic is a circle and a hyperbola
k = 1.0
for x, y in ((0, 1), (0.6, 0.8), (1.2, math.sqrt(1 + 1.44))): assert close(y ** 4 + 1, x ** 4 + 2 * y ** 2)
f = Fig("amc22", "The curve y to the fourth plus 1 equals x to the fourth plus 2 y squared: the unit circle together with the hyperbola y squared minus x squared equals 1, touching it at 0, 1 and 0, minus 1",
        "$(y^2-1)^2=(x^2)^2$ splits into the circle $x^2+y^2=1$ and the hyperbola $y^2-x^2=1$; they meet at $(0,\\pm1)$.",
        (-2.2, 2.2, -2.2, 2.2), width=260)
f.seg((-2.0, 0), (2.0, 0), "aux"); f.seg((0, -2.0), (0, 2.0), "aux")
f.curve([(math.cos(t), math.sin(t)) for t in [2 * math.pi * i / 200 for i in range(201)]], "key")
for sg in (1, -1): f.curve([(math.sinh(t), sg * math.cosh(t)) for t in [-1.35 + 2.7 * i / 100 for i in range(101)]], "key2")
keep(f)

# 2018 AMC 10A 21: with a = 1 the circle and the parabola meet in exactly 3 points
k = 1.1; a_ = 1.0
pts = [(0.0, -a_), (math.sqrt(2 * a_ - 1), a_ - 1), (-math.sqrt(2 * a_ - 1), a_ - 1)]
for x, y in pts: assert close(x * x + y * y, a_ * a_) and close(y, x * x - a_)
f = Fig("amc18", "The circle x squared plus y squared equals 1 and the parabola y equals x squared minus 1, meeting at three points: 0, minus 1 and plus or minus 1, 0",
        "With $a=1$: the elimination gives the heights $y=-a$ and $y=a-1$. The first gives one point (the vertex), the second two, since $x^2=2a-1>0$: three points in all.",
        (-1.8, 1.8, -1.6, 1.8), width=260)
f.seg(S((-1.6, 0), k), S((1.6, 0), k), "aux"); f.seg(S((0, -1.4), k), S((0, 1.6), k), "aux")
f.curve([S((math.cos(t), math.sin(t)), k) for t in [2 * math.pi * i / 200 for i in range(201)]], "given")
f.curve([S((x, x * x - 1), k) for x in [-1.6 + 3.2 * i / 160 for i in range(161)]], "key")
for q in pts: f.dot(S(q, k))
keep(f)

# 2026 AIME II 6: circles centered on the axis, tangent to the parabola
k = 0.045; Pc = (4.0, 39.0)
Qs = [(4 + math.sqrt(80), 38.0), (4 - math.sqrt(80), 38.0)]
for q in Qs: assert close(q[1], 0.5 * (q[0] - 4) ** 2 - 2) and close(dist(q, Pc), 9)
assert close(dot(sub(Qs[0], Pc), (1, math.sqrt(80))), 0)      # the radius is perpendicular to the tangent direction (1, u)
f = Fig("aime26", "The parabola y equals one half (x minus 4) squared minus 2, the point P at 4, 39 on its axis, and the two circles centered at P tangent to the parabola: radius 41 at the vertex and radius 9 at two symmetric points",
        "Circles centered at $P$ on the axis: one tangent at the vertex ($r=41$) and one tangent at the two points where the radius is perpendicular to the tangent line ($r=9$).",
        (-2.0, 2.4, -0.4, 3.8), width=280, crop=True)
f.curve([S((x, 0.5 * (x - 4) ** 2 - 2), k) for x in [4 - 14 + 28 * i / 200 for i in range(201)]], "given")
f.circle(S(Pc, k), 41 * k, "aux"); f.circle(S(Pc, k), 9 * k, "key")
for q in Qs: f.seg(S(Pc, k), S(q, k), "key2"); f.dot(S(q, k))
f.point(S(Pc, k), "P", at=90); f.point(S((4.0, -2.0), k), "", at=0)
keep(f)

# 1985 AIME 11: reflect a focus in the tangent x-axis
k = 0.045; F1, F2 = (9.0, 20.0), (49.0, 55.0); R1 = (9.0, -20.0)
Pt = (9 + 40 * 20 / 75, 0.0); assert close(dist(F1, Pt) + dist(Pt, F2), dist(R1, F2)) and close(dist(R1, F2), 85)
cen = mul(add(F1, F2), .5); a_ = 42.5; c_ = dist(F1, F2) / 2; b_ = math.sqrt(a_ * a_ - c_ * c_); ph = math.atan2(35, 40)
ell = [add(cen, (a_ * math.cos(t) * math.cos(ph) - b_ * math.sin(t) * math.sin(ph), a_ * math.cos(t) * math.sin(ph) + b_ * math.sin(t) * math.cos(ph))) for t in [2 * math.pi * i / 240 for i in range(241)]]
assert abs(min(q[1] for q in ell)) < 1e-2
f = Fig("aime85", "An ellipse with foci at 9, 20 and 49, 55 tangent to the x-axis at P; the reflection of the first focus in the x-axis, at 9, minus 20, lies on the line through P and the other focus",
        "Reflect $F_1$ in the tangent line (the $x$-axis) to $F_1'$. The tangent point $P$ is on segment $F_1'F_2$, and $F_1'F_2=PF_1+PF_2=2a=85$.",
        (-0.6, 4.6, -1.4, 4.4), width=300)
f.curve([S(q, k) for q in ell], "given"); f.seg(S((-2, 0), k), S((95, 0), k), "given")
f.seg(S(R1, k), S(F2, k), "key"); f.seg(S(F1, k), S(Pt, k), "key2"); f.seg(S(F1, k), S(R1, k), "aux")
for X_, n_, at in ((F1, "F₁", 180), (F2, "F₂", 0), (R1, "F₁′", 180), (Pt, "P", -60)): f.point(S(X_, k), n_, at=at)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_09.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
