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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3)
def ell(a, b, h=0.0, k=0.0): return param(lambda t: (h + a * math.cos(math.radians(t)), k + b * math.sin(math.radians(t))), 0, 360)
def par(p, x0, x1): return graph(lambda x: x * x / (4 * p), x0, x1)
g = "given"
Z = {"F": (0.0, 1.0), "P": (4.0, 4.0), "D": (4.0, -1.0), "a": (-3.0, -1.0), "b": (5.2, -1.0)}; assert near(dist(Z["P"], Z["F"]), 5)
keep(draw("c-open", "The point (4, 4) at equal distances from (0, 1) and the line y = -1, on the parabola x^2 = 4y", "The two colored segments are equal, for every point of the curve.", Z, given="ab", key="PF", key2="PD", curves=[(par(1, -3, 4.4), g)], axes=(-3.2, 5.4, -1.8, 5), right="D:Pa", ticks="PF PD", names={"F": "(0, 1)", "P": "(4, 4)", "D": ""}, hide="a b", at={"F": 140, "P": 0}))
Z = {"F": (0.0, 2.0), "V": O, "a": (-6.0, -2.0), "b": (6.0, -2.0)}
keep(draw("c-focus", "The parabola y = x^2/8 with focus (0, 2) and directrix y = -2", "The vertex is halfway between the focus and the directrix.", Z, given="ab", key="FV", curves=[(par(2, -6, 6), g)], axes=(-6.4, 6.4, -2.8, 5), names={"F": "(0, 2)", "V": ""}, hide="a b", at={"F": 30}, tags=[((4.0, -2.0), "y = −2", -90)]))
Z = {"F": (0.0, 1.0), "P": (6.0, 9.0), "D": (6.0, -1.0), "a": (-5.0, -1.0), "b": (7.4, -1.0)}; assert near(dist(Z["P"], Z["F"]), 10)
keep(draw("c-focal", "The point (6, 9) of the parabola x^2 = 4y, the focus (0, 1) and the directrix y = -1", "The focal distance is the vertical distance to the directrix.", Z, given="ab", key="PF", key2="PD", curves=[(par(1, -4.6, 6.3), g)], axes=(-5, 7.6, -2, 10), right="D:Pa", lens="PF=10; PD=10", names={"F": "F", "P": "P", "D": ""}, hide="a b", at={"F": 160, "P": 20}))
Z = {"V": O, "F": (0.0, 1.0), "A": (2.0, 1.0), "B": (-2.0, 1.0)}; assert near(math.cos(math.radians(angle_at(O, Z["A"], Z["B"]))), -.6)
keep(draw("ex-amc11", "A parabola with vertex V, focus F and the chord AB through F perpendicular to VF", "With $p=1$: $FA=FB=2$ and $FV=1$.", Z, given="AB", key="VA VB", aux="VF", curves=[(par(1, -2.7, 2.7), g)], right="F:AV", ang="V:AB", lens="AF=2p; FB=2p", at={"F": 90, "V": -90}))
Z = {"A": O, "B": (-4.0, 16.0), "C": (4.0, 16.0), "M": (0.0, 16.0)}
Z2 = {k: (p[0], p[1]) for k, p in Z.items()}
keep(draw("p-amc16", "Triangle ABC in the parabola y = x^2 with A at the origin and BC horizontal", "The base is $2t$ and the height is $t^2$.", Z2, key="ABCA", aux="AM", curves=[(graph(lambda x: x * x, -4.25, 4.25), g)], right="M:AC", lens="MC=t; AM=t²", names={"M": ""}, at={"A": -90}))
q = 1 / s; Z = {"A": (0.0, -1.0), "B": (-q, 0.0), "C": (q, 0.0)}; assert near(dist(Z["A"], Z["C"]), 2 * q)
keep(draw("p-umd12", "The parabola y = 3x^2 - 1 and the equilateral triangle on its three intercepts", "The height of the triangle is $1$.", Z, key="ABCA", curves=[(graph(lambda x: 3 * x * x - 1, -.72, .72), g)], axes=(-1, 1, -1.25, .75), names={"A": "(0, −1)", "B": "", "C": ""}, at={"A": -30}))
Z = {"A": (0.0, -2.0), "B": (2.0, 0.0), "C": (0.0, 4.0), "D": (-2.0, 0.0)}; assert near(polyarea([Z[k] for k in "ABCD"]), 12)
keep(draw("p-amc15k", "The parabolas y = x^2/2 - 2 and y = 4 - x^2 and the kite on their intercepts", "The two parabolas share their $x$-intercepts.", Z, key="ABCDA", curves=[(graph(lambda x: x * x / 2 - 2, -3, 3), g), (graph(lambda x: 4 - x * x, -2.5, 2.5), g)], axes=(-3.4, 3.4, -2.9, 4.9), names={"A": "(0, −2)", "B": "", "C": "(0, 4)", "D": ""}, at={"A": -30, "C": 30}))
Z = {"F₁": (-4.0, 0.0), "F₂": (4.0, 0.0), "P": (0.0, 3.0), "O": O}; assert near(dist(Z["P"], Z["F₁"]), 5)
keep(draw("c-ellipse", "The ellipse with foci (-4, 0) and (4, 0) and focal sum 10, with its point (0, y)", "At the top of the curve the two focal distances are equal.", Z, key="F₁-P-F₂", curves=[(ell(5, 3), g)], axes=(-6, 6, -3.8, 4), lens="F₁-P=5; P-F₂=5; O-F₂=4", names={"O": ""}, at={"P": 45, "F₁": -90, "F₂": -90}))
Z = {"O": O, "A": (5.0, 0.0), "B": (0.0, 3.0)}
keep(draw("c-area", "The ellipse with semi-axes 5 and 3", "$a=5$ and $b=3$.", Z, key="OA", key2="OB", curves=[(ell(5, 3), g)], lens="OA=5; OB=3", names={"A": "", "B": "", "O": ""}))
a = 2 * math.sqrt(1003); b = math.sqrt(1003); m = 1 / 10; q = math.sqrt(a * a - b * b); x, y = (2 * a + math.sqrt(4 * a * a - 4 * 2006)) / 2, (2 * a - math.sqrt(4 * a * a - 4 * 2006)) / 2; assert near(x * y, 2006) and near(math.hypot(x, y), 2 * q, 1e-5)
Z = {"B": (-q, 0.0), "D": (q, 0.0)}; Z["A"] = max(circle_circle(Z["B"], x, Z["D"], y), key=lambda p: p[1]); Z["C"] = mul(Z["A"], -1); assert near((Z["A"][0] / a) ** 2 + (Z["A"][1] / b) ** 2, 1)
Z = {k: mul(p, .1) for k, p in Z.items()}
keep(draw("p-amc06", "Rectangle ABCD in the ellipse through A and C with foci B and D", "$AB+AD$ is the major axis.", Z, key="BAD", given="BCD", aux="BD", curves=[(ell(a / 10, b / 10), g)], right="A:BD C:BD", at={"B": 200, "D": -20}))
Z = {"F₁": (-2.0, 0.0), "F₂": (2.0, 0.0), "P": (2.0, 2.0), "Q": (-2.0, 2.0), "R": (-2.0, -2.0), "S": (2.0, -2.0)}; assert near(dist(Z["P"], Z["F₁"]) + 2, 2 + 2 * math.sqrt(5)); a, b = 1 + math.sqrt(5), math.sqrt(2 + 2 * math.sqrt(5)); assert near(4 / a ** 2 + 4 / b ** 2, 1)
keep(draw("p-pumac12", "The square of side 4 inscribed in an ellipse with the foci on two of its sides", "The two focal distances of the corner $P$ add to $2a$.", Z, given="PQRSP", key="P-F₁", key2="P-F₂", curves=[(ell(a, b), g)], lens="P-F₂=2; P-F₁=2√5", names={"Q": "", "R": "", "S": ""}, at={"F₁": 180, "F₂": 0, "P": 45}))
Z = {"F₁": O, "F₂": (6.0, 0.0), "P": (7.2, 3.6)}; assert abs(dist(Z["P"], O) - dist(Z["P"], Z["F₂"])) < 6
keep(draw("c-empty", "Two points 6 apart with a point P joined to both", "In triangle $PF_1F_2$, the sides at $P$ differ by less than the third side, $6$.", Z, given="F₁-F₂", key="P-F₁", key2="P-F₂", lens="F₁-F₂=6"))
def hyp(a, b, x1, sg=1):
    T = math.acosh(x1 / a); return param(lambda t: (sg * a * math.cosh(t), b * math.sinh(t)), -T, T)
Z = {"a": (-6.0, -8.0), "b": (6.0, 8.0), "c": (-6.0, 8.0), "d": (6.0, -8.0), "p": (3.0, 4.0), "q": (3.0, 0.0)}
keep(draw("c-asym", "The hyperbola x^2/9 - y^2/16 = 1 with its asymptotes", "The asymptotes rise $b=4$ over a run of $a=3$.", Z, aux="ab cd", key="pq", curves=[(hyp(3, 4, 6.3), g), (hyp(3, 4, 6.3, -1), g)], axes=(-7.4, 7.4, -9, 9), names={"p": "", "q": ""}, hide="a b c d", lens="pq!=4"))
P = (4.2, 4 * math.sqrt(4.2 ** 2 / 9 - 1)); Z = {"F₁": (-5.0, 0.0), "F₂": (5.0, 0.0), "P": P}; assert near(dist(P, Z["F₁"]), 10) and near(dist(P, Z["F₂"]), 4)
keep(draw("p-hyp", "The hyperbola with foci (-5, 0) and (5, 0) and a point P of its right branch with PF1 = 10", "On the right branch $PF_1-PF_2=2a=6$.", Z, key="P-F₁", key2="P-F₂", curves=[(hyp(3, 4, 5.4), g), (hyp(3, 4, 5.4, -1), g)], axes=(-7, 7, -6.6, 6.6), lens="P-F₁!=10; P-F₂=x", at={"P": 45, "F₁": -90, "F₂": -60}))
T = 2.2; Z = {"a": (-3.0, -2.0), "b": (2.0, 3.0), "c": (-3.0, 0.0), "d": (3.0, 0.0), "e": (2.0, -2.6), "f": (2.0, 2.6), "P": (0.0, 1.0)}
h1 = lambda sg: hyp(1, 1, 3, sg); Z = {"a": (-3.0, 0.0), "b": (3.0, 0.0), "c": (2.0, -2.8), "d": (2.0, 2.8), "e": (-2.0, -1.0), "f": (2.8 - 1, 2.8), "u": (-1.0, 0.0), "v": (1.0, 0.0), "p": (2.0, s), "q": (2.0, -s)}; Z["e"], Z["f"] = (-3.0, -1.0), (.8, 2.8); w = [(x, x + 2) for x in [-(1 + 4) / 4]][0]; assert near(w[0] ** 2 - w[1] ** 2, 1); Z["w"] = w
keep(draw("p-ahsme56", "The hyperbola x^2 - y^2 = 1 with the lines y = 0, x = 2 and y = x + 2", "The line $y=x+2$ is parallel to an asymptote and meets the curve once. The other two lines meet it twice.", Z, key="ab cd", key2="ef", curves=[(h1(1), g), (h1(-1), g)], names={k: "" for k in "uvpqw"}, hide="a b c d e f"))
G = (-1.0, -1.0); V = (1.0, 1.0); Z = {"G": G, "A": V, "B": add(G, mul(deg(45 + 120), 2 * math.sqrt(2))), "C": add(G, mul(deg(45 + 240), 2 * math.sqrt(2)))}; assert all(near(Z[k][0] * Z[k][1], 1) for k in "ABC") and near(polyarea([Z[k] for k in "ABC"]) ** 2, 108)
keep(draw("p-amc17", "The equilateral triangle on the hyperbola xy = 1 with centroid (-1, -1) and vertex (1, 1)", "The circle has center $(-1,-1)$ and passes through $(1,1)$.", Z, key="ABCA", circ=[("G", "A", "aux")], curves=[(graph(lambda x: 1 / x, .24, 4), g), (graph(lambda x: 1 / x, -4.3, -.24), g)], axes=(-4.7, 4.4, -4.7, 4.4), names={"G": "G", "A": "(1, 1)", "B": "", "C": ""}, at={"G": 225, "A": 45}))
f = math.sqrt(5); Z = {"C": (1.0, -1.0), "F₁": (1 - f, -1.0), "F₂": (1 + f, -1.0), "A": (4.0, -1.0), "B": (1.0, 1.0)}
keep(draw("ex-complete", "The ellipse centered at (1, -1) with semi-axes 3 and 2 and its foci", "Center $(1,-1)$, with the foci $\\sqrt5$ to its left and right.", Z, key="CA", key2="CB", curves=[(ell(3, 2, 1, -1), g)], axes=(-2.8, 5, -3.8, 2), lens="CB=2", names={"C": "(1, −1)", "A": "", "B": ""}, at={"C": -90, "F₁": -90, "F₂": -90}))
Z = {"C": (3.0, -1.0), "A": (7.0, -1.0), "B": (3.0, 1.0)}
keep(draw("c-semi", "The ellipse centered at (3, -1) with semi-axes 4 and 2", "The longer semi-axis is horizontal.", Z, key="CA", key2="CB", curves=[(ell(4, 2, 3, -1), g)], axes=(-1.8, 8, -3.8, 2), lens="CA=4; CB=2", names={"C": "(3, −1)", "A": "", "B": ""}, at={"C": 215}))
Z = {"C": (2.0, -3.0), "A": (0.0, -3.0), "B": (2.0, 0.0)}
keep(draw("p-utah11", "The ellipse with semi-axes 2 and 3 centered at (2, -3), touching both axes", "The position with $h=2$ and $k=-3$. The other three are its mirror images in the axes.", Z, key="CA", key2="CB", curves=[(ell(2, 3, 2, -3), g)], axes=(-1.6, 5, -6.8, 1.4), lens="CA=2; CB=3", names={"C": "(h, k)", "A": "", "B": ""}, at={"C": -45}))
xt = -4 * 2 * 5 / 25; Z = {"T": (xt, 2 * xt + 5), "a": (-3.4, -1.8), "b": (.2, 5.4), "K": (0.0, 5.0)}; assert near(xt * xt / 4 + Z["T"][1] ** 2 / 9, 1)
keep(draw("c-tangent", "The line y = 2x + 5 tangent to the ellipse x^2/4 + y^2/9 = 1", "The line touches the ellipse once, and $k$ is its $y$-intercept.", Z, key="ab", curves=[(ell(2, 3), g)], axes=(-3.7, 3, -3.6, 6), names={"T": "", "K": "(0, k)"}, hide="a b", at={"K": 0}))
m = 2.1; xt = -m * 100 / 29; Z = {"T": (xt, m * xt + 29), "K": (0.0, 29.0), "a": (-15.0, -2.5), "b": (1.5, 29 + 3.15)}; assert near(xt * xt / 100 + Z["T"][1] ** 2 / 400, 1)
keep(draw("p-bmt18", "The line through (0, 29) tangent to the ellipse x^2/100 + y^2/400 = 1", "The tangent with positive slope through $(0,29)$.", Z, key="ab", curves=[(ell(10, 20), g)], axes=(-16.5, 13, -22.5, 34), names={"T": "", "K": "(0, 29)"}, hide="a b", at={"K": 0}))
Z = {"A": (4.0, 3.0), "B": (4.0, -3.0), "C": (-5.0, 0.0)}
keep(draw("p-amc12b", "The circle x^2 + y^2 = 25 and the ellipse (x - 4)^2 + 9y^2 = 81 with their three common points", "The curves touch at $C=(-5,0)$ and cross at $(4,\\pm3)$.", Z, key="ABCA", circ=[(O, 5, "given")], curves=[(ell(9, 3, 4, 0), g)], axes=(-7, 14.4, -6.2, 6.2), names={"A": "(4, 3)", "B": "(4, −3)", "C": "C"}, at={"A": 50, "B": -50, "C": 145}))
import cmath
def conic(A, B, C, D, E, F):   # points of Ax²+Bxy+Cy²+Dx+Ey+F=0 (an ellipse), and its centre
    den = 4 * A * C - B * B; c = ((B * E - 2 * C * D) / den, (B * D - 2 * A * E) / den); k = -(A * c[0] ** 2 + B * c[0] * c[1] + C * c[1] ** 2 + D * c[0] + E * c[1] + F)
    def f(t): u = deg(t); r = math.sqrt(k / (A * u[0] ** 2 + B * u[0] * u[1] + C * u[1] ** 2)); return add(c, mul(u, r))
    return param(f, 0, 360), c
q, c = conic(2, 1, 3, -11, -20, 40); r1 = sorted([(280 - math.sqrt(280 ** 2 - 4 * 80 * 199)) / 160, (280 + math.sqrt(280 ** 2 - 4 * 80 * 199)) / 160]); tp = [(11 + 20 * k) / (2 * (3 * k * k + k + 2)) for k in r1]
Z = {"P": (tp[0], r1[0] * tp[0]), "Q": (tp[1], r1[1] * tp[1])}; assert all(near(2 * x * x + x * y + 3 * y * y - 11 * x - 20 * y + 40, 0) for x, y in Z.values()); Z["O"] = O; Z["a"], Z["b"] = mul(Z["P"], 1.25), mul(Z["Q"], 1.25)
keep(draw("p-amc04", "The ellipse in the first quadrant and its two tangent lines from the origin", "Every line from the origin to a point of the ellipse lies between the two tangents.", Z, key="Ob", key2="Oa", curves=[(q, g)], axes=(-.6, max(p[0] for p in q) + .8, -.6, max(p[1] for p in q) + .8), names={"P": "", "Q": ""}, hide="a b", at={"O": 225}))
Z = {"A": (4.0, 0.0), "B": (0.0, 3.0)}; r = 1
f = lambda t: 12 * math.cos(t) + 12 * math.sin(t); ts = [bisect(lambda t: f(t) - 4, 1.6, 3.2), bisect(lambda t: f(t) - 4, -1.6, 0)]; Z["P₁"], Z["P₂"] = [(4 * math.cos(t), 3 * math.sin(t)) for t in ts]; assert all(near(polyarea([Z["A"], Z["B"], Z[k]]), 4) for k in ("P₁", "P₂")); Z["a"], Z["b"] = (-4.4, (12 + 8 + 4.4 * 3 - 0) / 4 - 0), (0, 0); Z["a"], Z["b"] = lerp(Z["P₁"], Z["P₂"], -.12), lerp(Z["P₁"], Z["P₂"], 1.12); Z["c"], Z["d"] = (1.4, (20 - 4.2) / 4), (5.2, (20 - 15.6) / 4)
keep(draw("p-columbus15", "The ellipse x^2/16 + y^2/9 = 1, the chord AB, and the two parallels at distance 8/5 from it", "One parallel cuts the ellipse at $P_1$ and $P_2$, and the other misses it.", Z, key="AB", aux="ab cd", curves=[(ell(4, 3), g)], axes=(-5, 5.8, -3.8, 4.4), hide="a b c d", at={"A": -45, "B": 135, "P₁": 200, "P₂": -60}))
Z = {"P": (16.0, .5), "Q": (2.0, 4.0), "V": O}; assert near(dist(Z["P"], Z["Q"]) ** 2, 208.25) and near(dot(sub(Z["P"], Z["Q"]), (1, 4)), 0); Z["t"] = add(Z["Q"], mul(unit((1.0, 4.0)), 4)); Z["u"] = add(Z["Q"], mul(unit((1.0, 4.0)), -4))
keep(draw("p-utah17", "The parabola y = x^2 and the segment from (16, 1/2) to its nearest point (2, 4)", "The shortest segment is perpendicular to the tangent at $(2,4)$.", Z, key="PQ", aux="tu", curves=[(graph(lambda x: x * x, -2.8, 2.9), g)], axes=(-3.4, 17.4, -1.4, 9), right="Q:Pt", names={"P": "(16, 1/2)", "Q": "(2, 4)", "V": ""}, hide="t u V", at={"P": 80, "Q": 30}))
F2 = (6.0, 8.0); a = math.sqrt(34); cc = 5.0; b = 3.0; assert near(a * a - 25, b * b); u = unit(F2); q = param(lambda t: add((3.0, 4.0), add(mul(u, a * math.cos(math.radians(t))), mul(perp(u), b * math.sin(math.radians(t))))), 0, 360); assert near(min(p[1] for p in q), -1, 1e-3)
Z = {"F₁": O, "F₂": F2, "F₁′": (0.0, -2.0)}; Z["T"] = meet(Z["F₁′"], F2, (0.0, -1.0), (1.0, -1.0)); Z["a"], Z["b"] = (-3.0, -1.0), (7.5, -1.0); assert near(dist(Z["T"], O) + dist(Z["T"], F2), 2 * a)
keep(draw("p-reflect", "The ellipse with foci (0, 0) and (6, 8) tangent to y = -1, with the reflection of (0, 0) in the line", "$F_1T+TF_2=F_1'T+TF_2$, a straight segment.", Z, given="ab", key="F₁′-T-F₂", aux="F₁-T F₁-F₁′", curves=[(q, g)], hide="a b", at={"F₁": 170, "F₁′": -120, "F₂": 90, "T": -45}))
q = param(lambda t: rot((math.sqrt(2) * math.cos(math.radians(t)), 2 * math.sin(math.radians(t))), O, 45), 0, 360); assert all(near(3 * x * x + 2 * x * y + 3 * y * y, 8) for x, y in q)
Z = {"a": (-1.9, -1.9), "b": (1.9, 1.9), "c": (-1.9, 1.9), "d": (1.9, -1.9), "O": O, "e": (2.0, 0.0)}
keep(draw("c-rot", "The ellipse 3x^2 + 2xy + 3y^2 = 8 with its axes along y = x and y = -x", "The axes of the ellipse make $45^\\circ$ with the coordinate axes.", Z, key="ab", key2="cd", curves=[(q, g)], axes=(-2.7, 2.7, -2.5, 2.5), ang="O:eb=45°", names={"O": ""}, hide="a b c d e O", rad=30))
r2 = math.sqrt(2); q = param(lambda t: add((.5, .5), rot((math.cos(math.radians(t)), r2 / 2 * math.sin(math.radians(t))), O, -45)), 0, 360); assert all(near(dist(p, (0, 1)) + dist(p, (1, 0)), 2) for p in q)
Z = {"A": (0.0, 1.0), "B": (1.0, 0.0), "O": O, "C": (1.0, 1.0)}
keep(draw("p-utah12", "The ellipse with foci (0, 1) and (1, 0) and focal sum 2, through (0, 0) and (1, 1)", "The points $(0,0)$ and $(1,1)$ are the ends of the minor axis.", Z, key="OAC", key2="OBC", aux="AB", curves=[(q, g)], names={"A": "(0, 1)", "B": "(1, 0)", "O": "(0, 0)", "C": "(1, 1)"}, at={"A": 100, "B": -20, "O": 225, "C": 45}))
f = lambda u: ((u * u + 2 * u + 3) / 2, (u * u + 4 * u + 3) / 2); q = param(f, -4.4, .6); Z = {"M": f(-2)}; assert near(Z["M"][1], -.5) and near(Z["M"][0], 1.5); Z["a"], Z["b"] = (-.6, -.5), (4.5, -.5)
keep(draw("p-hmmt14b", "The tilted parabola with its lowest point (3/2, -1/2)", "The lowest point is where $u=y-x=-2$.", Z, key="ab", curves=[(q, g)], axes=(-1, 7, -1.4, 3.6), names={"M": "(3/2, −1/2)"}, hide="a b", at={"M": -60}))
y = (math.sqrt(101) - 1) / 2; x = math.sqrt(y); Z = {"P": (x, y), "Q": (5.0, 0.0), "O": O}; assert near(norm(Z["P"]), 5)
keep(draw("p-smt21", "The parabola y = x^2, the circle of radius 5 and the angle from (5, 0) to their common point", "The curve and the point $(5,0)$ meet after a turn through $\\theta$.", Z, key="OP", curves=[(graph(lambda x: x * x, -2.4, 2.4), g), (param(lambda t: mul(deg(t), 5), -8, 100), "aux")], axes=(-3, 6, -1.4, 6.2), ang="O:QP=θ", lens="OP!=5", names={"O": "", "Q": "(5, 0)", "P": "P"}, at={"Q": -60, "P": 30}))
Z = {"A": (-3.0, 0.0), "B": (3.0, 0.0), "C": (3.0, 6.0), "D": (-3.0, 6.0)}
keep(draw("r-umd00", "The square with lower side on the x-axis and upper vertices on y = 15 - x^2", "The upper right vertex is $(t,15-t^2)$.", Z, key="ABCDA", curves=[(graph(lambda x: 15 - x * x, -4.2, 4.2), g)], axes=(-5, 5, -2.8, 17), names={"A": "", "B": "(t, 0)", "C": "", "D": ""}, at={"B": -90}))
Z = {"A": (.5, 3.5), "B": (-.5, -3.5), "O": O}; f = lambda x: 4 * x * x + 7 * x - 1; assert near(f(.5), 3.5) and near(f(-.5), -3.5)
keep(draw("r-amc04b", "The parabola y = 4x^2 + 7x - 1 with points A and B whose midpoint is the origin", "$A$ and $B$ are $(\\frac12,\\frac72)$ and $(-\\frac12,-\\frac72)$.", Z, key="AB", curves=[(graph(f, -2.2, .62), g)], axes=(-2.8, 2.2, -4.7, 5), ticks="AO OB", at={"A": 0, "B": -20, "O": -30}))
a = 1.8; c_ = math.sqrt(a * a - 1); Z = {"A": (-a, a * a), "B": (a, a * a), "C": (c_, c_ * c_)}; Z["H"] = (c_, a * a); assert near(dot(sub(Z["A"], Z["C"]), sub(Z["B"], Z["C"])), 0)
keep(draw("r-amc08", "A right triangle ABC in the parabola y = x^2 with AB horizontal and the right angle at C", "A smaller triangle of the same kind. The height from $C$ to $AB$ is always $1$.", Z, key="ABCA", aux="CH", curves=[(graph(lambda x: x * x, -2.05, 2.05), g)], right="C:AB", lens="CH!=1", names={"H": ""}, at={"C": -45}))
f = lambda x: x * x - x - 6; Z = {"P": (4.0, 6.0), "Q": (1.0, -6.0), "H": (4.0, -6.0), "R": (-3.0, 6.0), "S": (0.0, -6.0), "K": (-3.0, -6.0)}
keep(draw("r-ahsme58", "The parabola y = x^2 - x - 6 with its points at heights 6 and -6", "The horizontal distance is $3$ on either side.", Z, key="QH", key2="KS", aux="PH RK", curves=[(graph(f, -3.25, 4.25), g)], lens="QH=3; KS=3", names={"H": "", "K": "", "S": "", "R": ""}, at={"P": 0, "Q": 60}))
f15 = math.sqrt(15); k = 1.5; r = math.sqrt(15 + k * k); ys = [(-2 * k + sg * math.sqrt(4 * k * k + 60)) / 30 for sg in (1, -1)]; pts = [(sg * math.sqrt(16 - 16 * y * y), y) for y in ys for sg in (1, -1)]; Z = {"F₁": (-f15, 0.0), "F₂": (f15, 0.0), "C": (0.0, k)}
for i, p in enumerate(pts): Z["~" + "abde"[i]] = p; assert near(dist(p, (0, k)), r)
keep(draw("r-amc15b", "The ellipse x^2 + 16y^2 = 16 with a circle through its foci meeting it at four points", "The center $C=(0,k)$ is on the $y$-axis. Here $k=\\frac32$.", Z, key="C-F₂", circ=[("C", r, "key2")], curves=[(ell(4, 1), g)], lens="C-F₂=r", names={k: "" for k in Z if k[0] == "~"}, at={"C": 90, "F₁": 40, "F₂": 140}))
t = 8 * s / 13; Z = {"A": (0.0, 1.0), "B": (t, 1 - s * t), "C": (-t, 1 - s * t)}; assert near(t * t + 4 * Z["B"][1] ** 2, 4)
keep(draw("r-aime01", "The equilateral triangle with vertex (0, 1) inscribed in the ellipse x^2 + 4y^2 = 4", "The sides from $(0,1)$ have slopes $\\pm\\sqrt3$.", Z, key="ABCA", curves=[(ell(2, 1), g)], axes=(-2.5, 2.5, -1.5, 1.7), names={"A": "(0, 1)", "B": "", "C": ""}, at={"A": 35}))
P = [(2 * math.cos(math.radians(a)), 3 * math.sin(math.radians(a))) for a in (70, 190, 310)]; U = [add((6.0, 0.0), mul(deg(a), 2)) for a in (70, 190, 310)]; Z = dict(zip("ABC", P)); Z.update(dict(zip(("A′", "B′", "C′"), U))); Z["O"] = O; Z["O′"] = (6.0, 0.0); assert near(polyarea(P), 9 * s / 2)
keep(draw("r-hmmt00", "A triangle in the ellipse with its centroid at the center, and its image, an equilateral triangle in a circle", "Left, the ellipse. Right, its image in a circle, drawn to twice the scale: an equilateral triangle.", Z, key="ABCA A′-B′-C′-A′", circ=[("O′", 2, "given")], curves=[(ell(2, 3), g)], at={"O": 0, "O′": 0}))
Z = {"P": (1.0, 0.0), "Q": (-1.0, 0.0)}
keep(draw("r-ahsme66", "The ellipses x^2 + 4y^2 = 1 and 4x^2 + y^2 = 4 touching at (1, 0) and (-1, 0)", "One ellipse is inside the other, and they touch at two points.", Z, curves=[(ell(1, .5), "key"), (ell(1, 2), g)], axes=(-1.7, 1.7, -2.4, 2.4), names={"P": "(1, 0)", "Q": "(−1, 0)"}, at={"P": 25, "Q": 155}))
Z = {"P": (1.0, 1.0), "a": (.1, -.8), "b": (1.9, 2.8), "V": O}
keep(draw("r-utah18", "The parabola y = x^2 with its tangent at (1, 1)", "The tangent $y=2x-1$ meets the curve only at $P$.", Z, key="ab", curves=[(graph(lambda x: x * x, -1.7, 1.75), g)], axes=(-2.2, 2.6, -1.2, 3.3), names={"V": ""}, hide="a b V", at={"P": -20}))
P = {}
for j in range(20):
    u = deg(18 * j); r = 1 / math.sqrt(u[0] ** 2 / 2 + u[1] ** 2 / 5); P["~%s" % "abcdefghijklmnopqrst"[j]] = mul(u, r)
assert near(sum(1 / norm(p) ** 2 for p in P.values()), 7); Z = dict(P); Z["O"] = O
keep(draw("r-umd21", "The ellipse with twenty points on it, 18 degrees apart as seen from the center", "The twenty rays from $O$ are $18^\\circ$ apart.", Z, aux=" ".join("O-" + k for k in P), curves=[(ell(math.sqrt(2), math.sqrt(5)), g)], names={**{k: "" for k in P}, "O": "", "~a": "A₁"}, at={"~a": 0}))
a, b = 5.0, 3.0; m = .7; k = math.sqrt(a * a * m * m + b * b); Z = {"F₁": (-4.0, 0.0), "F₂": (4.0, 0.0), "a": (-7.0, k - 4.9), "b": (2.4, k + 1.68)}; Z["P"], Z["Q"] = foot(Z["F₁"], Z["a"], Z["b"]), foot(Z["F₂"], Z["a"], Z["b"]); Z["b"] = add(Z["Q"], mul(unit((1, m)), 1)); xt = -a * a * m / k; Z["T"] = (xt, m * xt + k); assert near(dist(Z["F₁"], Z["P"]) * dist(Z["F₂"], Z["Q"]), 9)
keep(draw("r-proof", "An ellipse with a tangent line and the perpendiculars to it from the two foci", "The two colored distances have product $b^2$.", Z, given="ab", key="F₁-P", key2="F₂-Q", curves=[(ell(a, b), g)], right="P:a-F₁ Q:a-F₂".replace("a-F₁", "F₁-T").replace("a-F₂", "F₂-T"), names={"P": "", "Q": "", "T": ""}, hide="a b", at={"F₁": -90, "F₂": -90}))
al = math.degrees(math.atan(2)); sl = [2, math.tan(math.radians(al + 60)), math.tan(math.radians(al - 60))]; S_ = sum(sl) / 2; a, b, c = S_ - sl[1], S_ - sl[2], S_ - sl[0]; Z = {"A": (c, c * c), "B": (a, a * a), "C": (b, b * b)}; assert near(S_, 3 / 11) and near(dist(Z["A"], Z["B"]), dist(Z["B"], Z["C"]))
Z = {"P": Z["B"], "Q": Z["C"], "R": Z["A"]}
keep(draw("ch-amc05", "An equilateral triangle with its vertices on the parabola y = x^2 and one side of slope 2", "Each side has slope equal to the sum of the $x$-coordinates of its ends.", Z, key="PQRP", curves=[(graph(lambda x: x * x, min(a, b, c) - .2, max(a, b, c) + .15), g)], names={k: "" for k in "PQR"}))
f = lambda z: (4 * z + 1.5 * (z * z - 1), 3 * z - 2 * (z * z - 1)); assert near(f(1)[0], 4) and near(f(-1)[1], -3) and all(near(norm(f(z)), abs(3 * f(z)[0] - 4 * f(z)[1] + 25) / 5) for z in (0, .5, 2, -3))
Z = {"F": O, "P": (4.0, 3.0), "Q": (-4.0, -3.0), "a": (-9.0, -.5), "b": (3.0, 8.5)}; Z["D"] = foot(O, Z["a"], Z["b"]); assert near(norm(Z["D"]), 5)
Z["a"], Z["b"] = add(Z["D"], (-6.4, -4.8)), add(Z["D"], (6.4, 4.8))
keep(draw("ch-amc14", "The parabola with focus (0, 0) through (4, 3) and (-4, -3) and its directrix 3x - 4y = -25", "The chord through the two points is parallel to the directrix, which is $5$ from the focus.", Z, given="ab", key="PQ", aux="FD", curves=[(param(f, -1.75, 1.75), g)], right="D:Fb", lens="FD=5", names={"P": "(4, 3)", "Q": "(−4, −3)", "D": "", "F": "F"}, hide="a b", at={"P": 0, "Q": 200, "F": -70}))
h = math.sqrt(504); n = (.2, math.sqrt(.96)); d = (n[1], -n[0]); A = (0.0, h); al, be = dot(A, d), dot(A, n); q = [add(mul(d, u), mul(n, ((u - al) ** 2 + be * be - 576) / (2 * (24 + be)))) for u in [al - 21 + i * .5 for i in range(0, 77)]]; Z = {"A": A, "B": (-5.0, 0.0), "C": (15.0, 0.0), "D": O, "T": (0.0, -math.sqrt(600))}
assert near(dist(A, Z["B"]), 23) and near(dist(A, Z["C"]), 27) and all(near(dist(p, A), dot(p, n) + 24) for p in q) and near(dot(Z["T"], n), -24)
Z["a"], Z["b"] = add(Z["T"], mul(d, -16)), add(Z["T"], mul(d, 18)); Z["E"], Z["F"] = foot(Z["B"], Z["a"], Z["b"]), foot(Z["C"], Z["a"], Z["b"])
keep(draw("ch-cmimc17", "Triangle ABC with the parabola with focus A through B and C, its directrix, and T on AD", "The distances from $B$ and $C$ to the directrix are $23$ and $27$.", Z, given="ABCA ab", key="DT", key2="BE CF", aux="AD", curves=[(q, "aux")], right="D:AC E:Ba F:Cb", lens="BE=23; CF=27", names={"E": "", "F": ""}, hide="a b", at={"D": 45, "T": -90, "B": 180, "C": 0}))
p_ = 1.2; Z = {"A": O, "F": (p_, 0.0), "B": (1.8, math.sqrt(6) * p_), "C": (1.8, -math.sqrt(6) * p_), "M": (1.8, 0.0)}; assert near(dist(Z["F"], Z["B"]), 3) and near(polyarea([O, Z["B"], Z["C"]]), 54 * math.sqrt(6) / 25)
keep(draw("ch-smt25", "The parabola with vertex A and focus F, the centroid of triangle ABC, with BC perpendicular to the axis", "$BC$ is perpendicular to the axis, and $AF=2FM$.", Z, given="ABCA", key="FB", aux="AM", curves=[(param(lambda y: (y * y / (4 * p_), y), -3.4, 3.4), g)], right="M:AB", lens="FB=3; AF!=p", names={"M": "M"}, at={"A": 180, "F": -80, "M": 0, "B": 90, "C": -90}))
Z = {}; 
for k, sf in ((-2, ""), (-6, "′")):
    w = math.sqrt(1 - 4 * k); ys = ((1 - w) / 2, (1 + w) / 2); Dp, Cp = (ys[0] ** 2, ys[0]), (ys[1] ** 2, ys[1]); assert near(Dp[1], Dp[0] + k); Z["D" + sf], Z["C" + sf] = Dp, Cp; Z["A" + sf], Z["B" + sf] = foot(Dp, (0.0, 4.0), (1.0, 5.0)), foot(Cp, (0.0, 4.0), (1.0, 5.0)); assert near(dist(Dp, Cp), dist(Dp, Z["A" + sf]))
Z["a"], Z["b"] = (-4.2, -.2), (7.2, 11.2)
keep(draw("ch-smt13", "The parabola y^2 = x and the line y = x + 4 with the two squares ABCD", "The two squares, with areas $18$ and $50$. Both have $AB$ on the line.", Z, given="ab", key="ABCDA", key2="A′-B′-C′-D′-A′", curves=[(param(lambda y: (y * y, y), -2.4, 3.2), g)], names={"A′": "", "B′": "", "C′": "", "D′": ""}, hide="a b"))
ts = [(-9 + sg * math.sqrt(93)) / 2 for sg in (1, -1)]; P = [(math.sqrt(20 / (1 + t + t * t)), t * math.sqrt(20 / (1 + t + t * t))) for t in ts]; assert all(near(2 * x * x - x * y + y * y, 25) for x, y in P)
Z = {"P": P[0], "Q": P[1], "R": mul(P[0], -1), "S": mul(P[1], -1)}; sl = lambda a, b: (a[1] - b[1]) / (a[0] - b[0]); assert near(sl(Z["P"], Z["S"]), (1 - math.sqrt(7)) / 2) or near(sl(Z["P"], Z["S"]), (1 + math.sqrt(7)) / 2)
one, two = ("PQ RS", "QR SP") if near(sl(Z["P"], Z["Q"]), (1 + math.sqrt(7)) / 2) else ("QR SP", "PQ RS")
keep(draw("ch-hmmt25", "The two ellipses centered at the origin with the parallelogram on their four common points", "The blue sides have slope $\\frac{1+\\sqrt7}2$.", Z, key=one, key2=two, curves=[(conic(1, 1, 1, 0, 0, -20)[0], g), (conic(2, -1, 1, 0, 0, -25)[0], g)], axes=(-6, 6, -6, 6), names={k: "" for k in "PQRS"}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/g2_09.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
