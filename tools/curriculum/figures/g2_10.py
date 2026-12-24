#!/usr/bin/env python3
"""Figures for geometry-2/G2.10 (Parametric Equations and Curves), drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.10-figures.js.

usage: python3 tools/curriculum/figures/g2_10.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.10"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.10-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def sample(fn, t0, t1, n=200): return [fn(t0 + (t1 - t0) * i / n) for i in range(n + 1)]

# ---- (2 cos t, 3 sin t), point by point ----
E = lambda t: (2 * math.cos(t), 3 * math.sin(t))
f = Fig("param-ellipse", "The points (2 cos t, 3 sin t) for t = 0, pi/4, pi/2, 3pi/4 and pi plotted on the ellipse they trace, with an arrow showing the direction of increasing t",
        "The point $(2\\cos t,3\\sin t)$ at $t=0,\\frac\\pi4,\\frac\\pi2,\\frac{3\\pi}4,\\pi$. As $t$ increases the point moves counterclockwise around the ellipse $\\frac{x^2}4+\\frac{y^2}9=1$, once for each interval of length $2\\pi$.",
        (-3.2, 3.2, -3.8, 4.0), width=320)
f.curve(sample(E, 0, 2 * math.pi, 240), "aux"); f.curve(sample(E, 0, math.pi, 120), "key")
f.seg((-2.9, 0), (2.9, 0), "aux"); f.seg((0, -3.4), (0, 3.5), "aux")
for t_, lab, at in ((0, "t = 0", -30), (math.pi / 4, "π/4", 30), (math.pi / 2, "π/2", 60), (3 * math.pi / 4, "3π/4", 150), (math.pi, "π", 210)):
    assert close((E(t_)[0] / 2) ** 2 + (E(t_)[1] / 3) ** 2, 1); f.point(E(t_), "", at=0); f.tag(E(t_), lab, at=at)
tip = E(0.55); base = E(0.45); f.seg(base, tip, "key")
keep(f)

# ---- (cos t, cos 2t): an arc of a parabola, traced back and forth ----
f = Fig("cos2t", "The parabola y = 2x squared minus 1, dashed, and the arc of it with x between minus 1 and 1, solid, which the point (cos t, cos 2t) traces back and forth",
        "Eliminating $t$ from $x=\\cos t$, $y=\\cos2t$ gives $y=2x^2-1$, but the point only reaches $-1\\le x\\le1$ (solid), sweeping from $(1,1)$ to $(-1,1)$ and back as $t$ runs through $[0,2\\pi]$.",
        (-2.0, 2.0, -1.6, 3.4), width=320, crop=True)
f.curve(sample(lambda x: (x, 2 * x * x - 1), -1.55, 1.55), "aux"); f.curve(sample(lambda x: (x, 2 * x * x - 1), -1, 1), "key")
f.seg((-1.9, 0), (1.9, 0), "aux"); f.seg((0, -1.4), (0, 3.2), "aux")
for X_, n, at in (((1.0, 1.0), "t = 0", 0), ((-1.0, 1.0), "t = π", 180), ((0.0, -1.0), "t = π/2", -60)):
    assert close(X_[1], 2 * X_[0] ** 2 - 1); f.point(X_, "", at=0); f.tag(X_, n, at=at)
keep(f)

# ---- a parametric line: P(t) = P0 + t (P1 - P0) ----
P0, P1 = (0.5, 0.6), (4.5, 2.6); P = lambda t: (P0[0] + t * (P1[0] - P0[0]), P0[1] + t * (P1[1] - P0[1]))
assert close(dist(P0, P(0.5)), dist(P(0.5), P1))
f = Fig("segment", "A line through P0 and P1 with the points P(t) marked for t = minus 1/2, 0, 1/2, 1 and 3/2; the segment from P0 to P1 is solid",
        "$P(t)=P_0+t(P_1-P_0)$. The segment $P_0P_1$ is $0\\le t\\le1$ (solid); $t=\\frac12$ is its midpoint, and $t<0$ or $t>1$ gives the rest of the line. The parameter measures the fraction of the way from $P_0$ to $P_1$.",
        (-2.6, 7.6, -1.6, 4.6), width=420)
f.seg(P(-0.6), P(1.6), "aux"); f.seg(P0, P1, "key")
for t_, lab, at in ((-0.5, "t = −½", -60), (0, "P₀", -60), (0.5, "t = ½", -60), (1, "P₁", -60), (1.5, "t = 3⁄2", -60)):
    f.point(P(t_), "", at=0); f.tag(P(t_), lab, at=at)
keep(f)

# ---- the auxiliary angle as a projection ----
a, b = 3.0, 4.0; Rr = math.hypot(a, b); phi = math.atan2(b, a); t_ = math.radians(20); U = (math.cos(t_), math.sin(t_))
proj = dot((a, b), U); assert close(proj, Rr * math.cos(t_ - phi))
f = Fig("aux-angle", "The vector (3, 4) of length 5 and the unit vector (cos t, sin t); the projection of (3, 4) onto the unit vector has length 3 cos t + 4 sin t, which equals 5 cos(t minus phi)",
        "$3\\cos t+4\\sin t$ is the projection of the vector $(3,4)$ onto the unit vector at angle $t$: $5\\cos(t-\\varphi)$, where $\\varphi$ is the angle of $(3,4)$. It is largest, $5$, when the two point the same way.",
        (-1.4, 4.4, -1.2, 4.8), width=320)
f.circle((0, 0), 1, "aux"); f.seg((0, 0), (a, b), "key2"); f.seg((-1.2, 0), (4.2, 0), "aux")
W = mul(U, 4.6); f.seg((0, 0), W, "aux"); Fp = mul(U, proj); f.seg((a, b), Fp, "aux"); f.right(Fp, (a, b), (0, 0), 8); f.seg((0, 0), Fp, "key")
f.angle((0, 0), (1, 0), (a, b), 1, 34, "key2"); f.angle_label((0, 0), (1, 0), (a, b), "φ", 34)
for X_, n, at in (((a, b), "(3, 4)", 60), (U, "", 0), ((0.0, 0.0), "O", 225)): f.point(X_, n, at=at)
keep(f)

# ---- rational parametrization of the circle ----
uu = 0.5; Q = ((1 - uu * uu) / (1 + uu * uu), 2 * uu / (1 + uu * uu)); A = (-1.0, 0.0)
assert close(Q[0] ** 2 + Q[1] ** 2, 1) and close((Q[1] - A[1]) / (Q[0] - A[0]), uu)
f = Fig("rational", "The unit circle, the point A = (minus 1, 0) and a line through A with slope u meeting the circle again at Q = ((1 minus u squared)/(1 plus u squared), 2u/(1 plus u squared))",
        "The line through $A=(-1,0)$ with slope $u$ meets the circle again at $Q=\\left(\\frac{1-u^2}{1+u^2},\\frac{2u}{1+u^2}\\right)$. Every point except $A$ arises from exactly one slope; here $u=\\frac12$ and $Q=\\left(\\frac35,\\frac45\\right)$.",
        (-1.8, 2.0, -1.4, 1.6), width=320)
f.circle((0, 0), 1, "given"); f.seg((-1.7, 0), (1.7, 0), "aux"); f.seg(add(A, mul(unit((1, uu)), -0.4)), add(A, mul(unit((1, uu)), 2.6)), "key")
f.seg(Q, (Q[0], 0), "aux"); f.right((Q[0], 0), Q, (1.7, 0), 7)
for X_, n, at in ((A, "A", 200), (Q, "Q", 45), ((0.0, 0.0), "O", -90)): f.point(X_, n, at=at)
keep(f)

# ---- the envelope of x/a + y/(1-a) = 1 ----
f = Fig("envelope", "Lines with intercepts a and 1 minus a on the axes, for several values of a, and the curve square root of x plus square root of y equals 1 that touches every one of them",
        "The lines $\\frac xa+\\frac y{1-a}=1$ (intercepts adding to $1$) cover the region under the curve $\\sqrt x+\\sqrt y=1$ (solid), which touches each line at one point. A point below the curve is on two of the lines, a point on it on exactly one, a point above it on none.",
        (-0.12, 1.12, -0.12, 1.12), width=320)
f.seg((-0.05, 0), (1.08, 0), "aux"); f.seg((0, -0.05), (0, 1.08), "aux")
for k in range(1, 10):
    a_ = k / 10; f.seg((a_, 0), (0, 1 - a_), "aux")
    T = (a_ * a_, (1 - a_) ** 2); assert close(math.sqrt(T[0]) + math.sqrt(T[1]), 1) and close(T[0] / a_ + T[1] / (1 - a_), 1)
f.curve(sample(lambda s: (s * s, (1 - s) ** 2), 0, 1), "key")
keep(f)

# ---- sliding unit segments and the astroid ----
f = Fig("ladder", "Segments of length 1 with one end on each positive axis, for several positions, and the curve x to the two-thirds plus y to the two-thirds equals 1 that bounds the region they sweep",
        "Segments of length $1$ from $(\\cos t,0)$ to $(0,\\sin t)$ sweep the region under $x^{2/3}+y^{2/3}=1$ (solid). Each segment touches the curve once; the curve is not one of the segments.",
        (-0.12, 1.12, -0.12, 1.12), width=320)
f.seg((-0.05, 0), (1.08, 0), "aux"); f.seg((0, -0.05), (0, 1.08), "aux")
for k in range(1, 10):
    t_ = k * math.pi / 20; P_, Q_ = (math.cos(t_), 0.0), (0.0, math.sin(t_)); assert close(dist(P_, Q_), 1)
    f.seg(P_, Q_, "aux")
f.curve(sample(lambda s: (math.cos(s) ** 3, math.sin(s) ** 3), 0, math.pi / 2), "key")
keep(f)

# ---- Example figures added in the Geometry II review (batch 6, owner 2026-11-29) ----
def S(p_, k): return (p_[0] * k, p_[1] * k)

# Own Example: crossing paths without a collision
k = 0.5; Ap = lambda t: (t, 2 * t); Bp = lambda t: (6 - t, t + 1); X_ = (7 / 3, 14 / 3)
assert close(dist(Ap(7 / 3), X_), 0) and close(dist(Bp(11 / 3), X_), 0)
f = Fig("paths", "The path of A along y equals 2x and the path of B along x plus y equals 7, crossing at X; at the time A reaches X, B is still on its way",
        "The paths cross at $X=\\left(\\frac73,\\frac{14}3\\right)$. At $t=\\frac73$, when $A$ is at $X$, $B$ is still at $\\left(\\frac{11}3,\\frac{10}3\\right)$; it reaches $X$ only at $t=\\frac{11}3$.",
        (-0.98, 3.98, -0.98, 4.78), width=280)
f.seg(S(Ap(0), k), S(Ap(3.8), k), "given"); f.seg(S(Bp(0), k), S(Bp(5.6), k), "given")
f.arrow(S(Ap(1.0), k), S(Ap(1.6), k), "key"); f.arrow(S(Bp(1.0), k), S(Bp(1.6), k), "key2")
f.point(S(X_, k), "X", at=180); f.point(S(Bp(7 / 3), k), "B", at=0); f.point(S(Ap(0), k), "A₀", at=-90); f.point(S(Bp(0), k), "B₀", at=-90)
keep(f)

# 2022 UMD HSMC 11: the point (cos x, sin x) on the line X + Y = 0.1
k = 1.6; d0 = 0.1 / math.sqrt(2); assert d0 < 1
u = (1 / math.sqrt(2), 1 / math.sqrt(2)); v = (-u[1], u[0]); h = math.sqrt(1 - d0 * d0)
Q1, Q2 = add(mul(u, d0), mul(v, h)), add(mul(u, d0), mul(v, -h))
for q in (Q1, Q2): assert close(q[0] + q[1], 0.1) and close(q[0] ** 2 + q[1] ** 2, 1)
f = Fig("umd22", "The unit circle of points cos x, sin x, and the line X plus Y equals 0.1, which cuts it in two points",
        "As $x$ runs over $[0,2\\pi)$, $(\\cos x,\\sin x)$ goes once around the unit circle. The line $X+Y=0.1$ is $\\frac{0.1}{\\sqrt2}$ from the center, inside the circle, so it meets it twice.",
        (-3.02, 3.02, -3.02, 3.02), width=240)
f.seg(S((-1.25, 0), k), S((1.25, 0), k), "aux"); f.seg(S((0, -1.25), k), S((0, 1.25), k), "aux")
f.circle((0, 0), k, "given"); f.seg(S(add(Q1, mul(v, 0.25)), k), S(add(Q2, mul(v, -0.25)), k), "key")
f.dot(S(Q1, k)); f.dot(S(Q2, k))
keep(f)

# Own Example: the cusp of x = t^2, y = t^3
k = 1.4; pts = sample(lambda t: (t * t, t ** 3), -1.25, 1.25, 200)
for x, y in pts: assert close(y * y, x ** 3, 1e-9)
f = Fig("cusp", "The curve x equals t squared, y equals t cubed: two halves meeting at the origin in a cusp, both arriving tangent to the x-axis",
        "$x=t^2$, $y=t^3$ traces $y^2=x^3$ once, from below to above. Both halves arrive at the origin flat along the $x$-axis: a cusp.",
        (-1.59, 3.76, -4.11, 4.11), width=240)
f.seg(S((-0.2, 0), k), S((1.75, 0), k), "aux"); f.seg(S((0, -2.0), k), S((0, 2.0), k), "aux")
f.curve([S(q, k) for q in pts], "key")
f.arrow(S((1.0, -1.0), k), S((0.81, -0.729), k), "key"); f.arrow(S((0.81, 0.729), k), S((1.0, 1.0), k), "key")
keep(f)

# Own Example: x = t + 1/t, y = t - 1/t for t > 0 traces only the right branch
k = 0.45; pts = sample(lambda t: (t + 1 / t, t - 1 / t), 0.24, 4.2, 240)
for x, y in pts: assert close(x * x - y * y, 4) and x >= 2
f = Fig("hyp2", "The hyperbola x squared minus y squared equals 4 with its asymptotes; the right branch, traced from bottom to top as t increases, and the left branch, not reached for t greater than 0, dashed",
        "For $t>0$ the point stays on the right branch of $x^2-y^2=4$ (heavy), moving up as $t$ grows; the left branch (dashed) needs $t<0$.",
        (-3.02, 3.02, -3.00, 3.00), width=300)
f.seg(S((-4.4, -4.4), k), S((4.4, 4.4), k), "aux"); f.seg(S((-4.4, 4.4), k), S((4.4, -4.4), k), "aux")
f.curve([S(q, k) for q in pts], "key"); f.curve([S((-x, y), k) for x, y in pts], "aux")
f.arrow(S((2.0, -0.4), k), S((2.04, 0.0), k), "key")
f.point(S((2.0, 0.0), k), "", at=0); f.tag(S((2.0, 0.0), k), "t = 1", at=0)
keep(f)

# 1997 AIME 7: the car and the storm at the moment of closest approach (t = 198)
k = 0.016; car = lambda t: (2 * t / 3, 0.0); storm = lambda t: (t / 2, 110 - t / 2)
assert close(dist(car(198), storm(198)), math.sqrt(33 ** 2 + 11 ** 2)) and dist(car(198), storm(198)) < 51
f = Fig("aime97", "The car moving east along the x-axis and the storm's center moving southeast from 0, 110; the storm circle of radius 51 at the time of closest approach, with the car inside it",
        "At the midpoint time $t=198$ the storm's center is at $(99,11)$ and the car at $(132,0)$, inside the circle of radius $51$ (heavy). The car is inside from $t_1$ to $t_2$, symmetric about this moment.",
        (-1.12, 4.48, -1.60, 2.72), width=320)
f.seg(S((-10, 0), k), S((220, 0), k), "given"); f.seg(S(storm(0), k), S(storm(200), k), "aux")
f.circle(S(storm(198), k), 51 * k, "key"); f.seg(S(storm(198), k), S(car(198), k), "key2")
f.arrow(S((150, 0), k), S((180, 0), k), "given"); f.arrow(S(storm(20), k), S(storm(50), k), "aux")
f.point(S(storm(198), k), "", at=0); f.point(S(car(198), k), "", at=0); f.point(S((0, 0), k), "", at=0)
keep(f)

# Own Example: the billiard path in the 4 x 3 box, unfolded into a straight line through reflected copies
k = 0.22
def fold(t, L): t = t % (2 * L); return t if t <= L else 2 * L - t
real = [(fold(t, 4), fold(t, 3)) for t in [12 * i / 600 for i in range(601)]]
assert close(real[-1][0], 4) and close(real[-1][1], 0)
f = Fig("billiard", "Copies of the 4 by 3 box tiling the plane by reflection; the straight line from the corner 0, 0 to 12, 12 crosses five tile edges; in the original box, the bouncing path",
        "Reflected copies of the box (dashed) turn the bouncing path into the straight segment from $(0,0)$ to $(12,12)$ (heavy), which crosses $5$ tile edges before reaching a corner. Folded back into the box, it is the bouncing path (second color).",
        (-0.78, 3.42, -0.78, 3.42), width=300)
for x in (0, 4, 8, 12): f.seg(S((x, 0), k), S((x, 12), k), "aux")
for y in (0, 3, 6, 9, 12): f.seg(S((0, y), k), S((12, y), k), "aux")
for a_, b_ in (((0, 0), (4, 0)), ((4, 0), (4, 3)), ((4, 3), (0, 3)), ((0, 3), (0, 0))): f.seg(S(a_, k), S(b_, k), "given")
f.seg(S((0, 0), k), S((12, 12), k), "key")
segs = []
f.curve([S(q, k) for q in real], "key2")
f.point(S((0, 0), k), "", at=0); f.point(S((12, 12), k), "", at=0)
keep(f)

# 1954 AHSME 39: midpoints of segments from P to a circle lie on a circle half as large
k = 0.7; r = 1.5; P_ = (3.4, 0.8); c2 = mul(P_, .5)
for t in [i * 2 * math.pi / 12 for i in range(12)]:
    X_ = (r * math.cos(t), r * math.sin(t)); assert close(dist(mul(add(P_, X_), .5), c2), r / 2)
X0 = (r * math.cos(2.2), r * math.sin(2.2)); M0 = mul(add(P_, X0), .5)
f = Fig("ahsme54", "A circle with center O, a fixed point P outside it, a point X of the circle and the midpoint M of PX; the midpoints form a circle of half the radius centered at the midpoint of PO",
        "The map $X\\mapsto\\frac{P+X}2$ halves distances from $P$, so the midpoints $M$ fill the circle (heavy) of half the radius about the midpoint of $PO$.",
        (-1.97, 3.30, -1.97, 1.97), width=320)
f.circle((0, 0), r * k, "given"); f.circle(S(c2, k), r / 2 * k, "key")
f.seg(S(P_, k), S(X0, k), "key2"); f.seg(S(P_, k), (0, 0), "aux")
for Y_, n_, at in (((0, 0), "O", 250), (P_, "P", 0), (X0, "X", 120), (M0, "M", 90)): f.point(S(Y_, k), n_, at=at)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"
def ell(a, b, h=0.0, k=0.0, t0=0, t1=360): return param(lambda t: (h + a * math.cos(math.radians(t)), k + b * math.sin(math.radians(t))), t0, t1)
def arc(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"A": (0.0, -1.0), "P": (2.0, 2.0), "B": (3.0, 3.5), "a": (-1.0, -1.0), "b": (3.6, 3.6)}
keep(draw("c-open", "The path of the bug from (0, -1), crossing the line y = x at (2, 2)", "At time $t=1$ the bug is at $(2,2)$.", Z, key="AB", aux="ab", axes=(-1.4, 4, -1.6, 4.2), names={"A": "t = 0", "P": "t = 1", "B": ""}, hide="a b B", at={"A": 0, "P": -30}))
r2 = math.sqrt(2); Z = {"A": (2.0, 0.0), "B": (0.0, 3.0), "C": (r2, 3 / r2), "D": (1.0, 1.5), "Q": (2.0, 3.0)}; assert near(1 / 4 + 2.25 / 9, .5)
keep(draw("c-onpoint", "The ellipse x = 2 cos t, y = 3 sin t with the point (1, 3/2) inside it", "Three of the points are on the ellipse, and $(1,\\frac32)$ is inside it.", Z, aux="DQ", curves=[(ell(2, 3), g)], axes=(-2.8, 2.9, -3.6, 3.8), names={"A": "", "B": "", "C": "", "D": "(1, 3/2)", "Q": "(2, 3)"}, at={"D": 215, "Q": 40}))
Z = {"C": (5.0, -4.0), "A": (25.0, -4.0), "B": (5.0, 6.0), "S": (5.0, -14.0)}
keep(draw("ex-utah10", "The ellipse centered at (5, -4) with semi-axes 20 and 10", "The curve starts at the lowest point ($t=0$) and runs around once.", Z, key="CA", key2="CB", curves=[(ell(20, 10, 5, -4), g)], axes=(-18, 28, -17, 9), lens="CA=20; CB=10", names={"C": "(5, −4)", "A": "", "B": "", "S": "t = 0"}, at={"C": 215, "S": -90}))
Z = {"A": (0.0, 1.0), "B": (3.2, 4.2), "P": (1.0, 2.0), "a": (-2.4, -1.4)}
keep(draw("c-restrict", "The ray of the line y = x + 1 that starts at (0, 1)", "Only the solid ray is reached. The dashed part of the line would need $x<0$.", Z, key="AB", aux="Aa", axes=(-2.8, 3.8, -1.8, 4.6), names={"A": "(0, 1)", "P": "t = ±1", "B": ""}, hide="a B", at={"A": 150, "P": -30}))
Z = {"C": (3.0, -1.0), "A": (5.0, -1.0)}
keep(draw("p-circ", "The circle of radius 2 about (3, -1)", "The center is $(3,-1)$ and the radius is $2$.", Z, key="CA", circ=[("C", 2, g)], axes=(-.8, 5.8, -3.6, 1.8), lens="CA=2", names={"C": "(3, −1)", "A": ""}, at={"C": -100}))
Z = {"C": (1.0, 0.0), "A": (2.0, 0.0), "B": O, "P": add((1.0, 0.0), deg(70))}
keep(draw("p-semi", "The upper half of the unit circle about (1, 0), traveled from (2, 0) to (0, 0)", "The point runs once along the upper half circle, from $(2,0)$ at $t=0$ to $(0,0)$ at $t=\\frac\\pi2$.", Z, aux="CP", circ=[("C", 1, "aux")], curves=[(arc((1.0, 0.0), 1, 0, 180), "key")], axes=(-.5, 2.6, -1.2, 1.4), ang="C:AP=2t", names={"C": "(1, 0)", "A": "", "B": ""}, at={"C": -110}))
Z = {"A": (1.0, 2.0), "B": (5.0, 0.0), "C": (7.0, -1.0)}
keep(draw("c-seg", "The point P(t) moving from (1, 2) through (5, 0)", "In one unit of time the point goes from $(1,2)$ to $(5,0)$.", Z, key="AB", aux="BC", axes=(-.8, 7.8, -1.4, 2.8), names={"A": "t = 0", "B": "t = 1", "C": ""}, hide="C", at={"A": 60, "B": 60}))
P = (.5, 1.5); Z = {"P": P, "O": O, "a": (-2.5, 2.5), "b": (5.0, 0.0), "Q": (2.0, 1.0)}; assert near(dot(P, (3, -1)), 0)
keep(draw("p-near", "The line of motion and the perpendicular to it from the origin", "The closest point is the foot of the perpendicular from the origin.", Z, key="ab", aux="OP", axes=(-3, 5.6, -.8, 3.2), right="P:Ob", names={"P": "t = −1/2", "Q": "t = 0", "O": ""}, hide="a b", at={"P": 80, "Q": 60}))
X = (23 / 5, 27 / 5); Z = {"A": (1.0, 0.0), "B": (7.0, 3.0), "X": X, "a": (5.4, 6.6), "b": (3.4, 6.6)}; assert near(X[1], 1.5 * (X[0] - 1)) and near(sum(X), 10)
keep(draw("p-cross", "The paths of the two particles from (1, 0) and (7, 3), crossing at one point", "$A$ is at the crossing at $t=\\frac95$ and $B$ at $t=\\frac{12}5$.", Z, key="Aa", key2="Bb", axes=(-.6, 8, -.8, 7.4), names={"A": "(1, 0)", "B": "(7, 3)", "X": ""}, hide="a b", at={"A": -45, "B": -30}))
Z = {"O": O, "V": (3.0, 4.0), "P": mul(deg(15), 5), "F": None}; Z["F"] = foot(Z["P"], O, Z["V"]); assert near(norm(Z["V"]), 5)
keep(draw("c-aux", "The vector (3, 4) of length 5 and its angle with the x-axis", "$(3,4)=5(\\cos\\varphi,\\sin\\varphi)$.", {"O": O, "V": (3.0, 4.0), "H": (3.0, 0.0)}, key="OV", aux="VH", right="H:OV", given="OH", ang="O:HV=φ", lens="OV=5; OH=3; HV=4", names={"O": "", "V": "(3, 4)", "H": ""}))
Z = {"a": (-1.4, 1.4), "b": (1.4, -1.4), "P": deg(135), "Q": deg(-45), "O": O, "E": (1.0, 0.0)}
keep(draw("p-smt24", "The unit circle and the line Y = -X, meeting at 135 and 315 degrees", "The line meets the circle twice in each turn of $u$, first at $u=\\frac{3\\pi}4$.", Z, key="ab", circ=[(O, 1, g)], axes=(-1.5, 1.5, -1.5, 1.5), ang="O:EP", names={"P": "", "Q": "", "O": "", "E": ""}, hide="a b O E", rad=26))
Z = {"O": O, "V": (-s, 1.0), "W": (s, -1.0), "E": (2.0, 0.0)}
keep(draw("p-ahsme74", "The vector (-root 3, 1) of length 2 at 150 degrees and the opposite direction", "The vector $(-\\sqrt3,1)$ is at $150^\\circ$. The least value is in the opposite direction.", Z, key="OV", key2="OW", circ=[(O, 2, "aux")], axes=(-2.4, 2.4, -2.4, 2.4), ang="O:EV", names={"O": "", "V": "(−√3, 1)", "W": "minimum", "E": ""}, hide="E", at={"V": 120, "W": -30}, rad=22))
q = 1 / math.sqrt(13); P = (9 * q, 4 * q); Z = {"P": P, "a": (P[0] - 2.6, P[1] + 2.6), "b": (P[0] + 1.7, P[1] - 1.7)}; assert near(sum(P), math.sqrt(13)) and near(P[0] ** 2 / 9 + P[1] ** 2 / 4, 1)
keep(draw("p-ellmax", "The ellipse x^2/9 + y^2/4 = 1 with the line x + y = root 13 touching it", "The line $x+y=k$ with the largest $k$ touches the ellipse.", Z, key="ab", curves=[(ell(3, 2), g)], axes=(-3.6, 4.6, -2.6, 4), names={"P": ""}, hide="a b"))
Z = {"A": (-1.0, 0.0), "Q": (.8, .6), "O": O, "H": (.8, 0.0)}
keep(draw("c-rational", "The line of slope 1/3 through (-1, 0) meeting the unit circle again at Q", "$Q=(\\frac45,\\frac35)$, with a $3$–$4$–$5$ triangle below $OQ$.", Z, key="AQ", aux="OQH", circ=[(O, 1, g)], axes=(-1.5, 1.6, -1.3, 1.3), right="H:OQ", names={"A": "(−1, 0)", "O": "O", "H": ""}, at={"A": 215, "O": -90, "Q": 30}))
t = -1.0; f = lambda t: ((t * t - 1) / (t * t + 1), 2 * t / (t * t + 1)); Z = {"A": (1.0, 0.0), "P": f(.6), "Q": f(-1.7), "R": (-1.0, 0.0)}
keep(draw("p-missed", "The unit circle with lines through (1, 0) to other points of it", "Each line through $(1,0)$, except the tangent there, meets the circle in one other point.", Z, key="AP", key2="AQ", circ=[(O, 1, g)], axes=(-1.5, 1.6, -1.3, 1.3), names={"A": "(1, 0)", "P": "", "Q": "", "R": "t = 0"}, at={"A": 40, "R": 150}))
Z = {"P": (4.0, -8.0), "Q": (4.0, 8.0), "O": O}
keep(draw("p-cusp", "The curve x = t^2, y = t^3 with its points at t = 2 and t = -2", "Both points have $x=4$. The lower branch has $t<0$.", {k: (p[0], p[1] / 2) for k, p in Z.items()}, aux="PQ", curves=[(param(lambda t: (t * t, t ** 3 / 2), -2.15, 2.15), "key")], axes=(-.8, 5.4, -5.2, 5.4), names={"P": "t = −2", "Q": "t = 2", "O": ""}, at={"P": 0, "Q": 0}))
Z = {"O": O, "A": (-3.0, 0.0)}
keep(draw("p-loop", "The curve x = t^2 - 3, y = t^3 - 3t with its loop", "The curve passes through the origin at $t=-\\sqrt3$ and at $t=\\sqrt3$.", Z, curves=[(param(lambda t: (t * t - 3, t ** 3 - 3 * t), -2.15, 2.15), "key")], axes=(-3.8, 2.4, -3.8, 3.8), names={"O": "", "A": "t = 0"}, at={"A": 200}))
W, H = 6.0, 4.0
fold = lambda v, L: (lambda m: m if m <= L else 2 * L - m)(v % (2 * L))
ts = [0, 2.5, 4, 5.5, 8, 8.5, 11.5, 12, 14.5, 15]; pts = [(fold(1 + 2 * t, W), fold(t, H)) for t in ts]; assert near(pts[-1][0], 5) and near(pts[-1][1], 1)
Z = {"a": O, "b": (6.0, 0.0), "c": (6.0, 4.0), "d": (0.0, 4.0), "S": (1.0, 0.0), "E": (5.0, 1.0)}
for i, p in enumerate(pts): Z["n%d" % i] = p
keep(draw("p-bounce", "The path of the ball in the 6 by 4 box from (1, 0) to (5, 1)", "The path from $S$ at $t=0$ to $E$ at $t=15$.", Z, given="abcda", key="-".join("n%d" % i for i in range(len(pts))), lens="ab=6; bc=4", names={"S": "S", "E": "E"}, hide="a b c d " + " ".join("n%d" % i for i in range(len(pts))), at={"S": -90, "E": 100}))
Z = {"A": O, "B": (10.0, 0.0), "P": (1.0, -3.0), "e": (-2.0, -4.0)}; assert near(dot(Z["P"], (-3, -1)), 0)
keep(draw("p-close", "The path of ship B as seen from ship A, with the perpendicular to it from A", "Seen from $A$, ship $B$ moves along one line. The nearest point is reached at $t=3$.", Z, key="Be", aux="AP", right="P:AB", lens="AB=10; AP=√10", names={"P": "t = 3"}, hide="e", at={"P": -90}))
C, B, A = O, (4.0, 0.0), (0.0, 3.0); t = 1.2; Z = {"C": C, "B": B, "A": A, "P": lerp(A, B, t / 5), "Q": lerp(B, C, t / 4), "R": lerp(C, A, t / 3)}; assert near(polyarea([Z[k] for k in "PQR"]), 6 - .4 * t * (3 - t) - .3 * t * (5 - t) - .5 * t * (4 - t))
keep(draw("p-hmmt13", "The 3-4-5 triangle with the ants after t seconds and the triangle they form", "Three corner triangles surround the ants' triangle. The upper part of $AC$ is $3-t$.", Z, given="ABCA", key="PQRP", fill="PQR", right="C:AB", lens="AP=t; QB=t; RC!=t; CQ=4 − t; PB=5 − t", names={k: "" for k in "PQR"}))
Z = {"A": O, "B": (-2.0, 0.0), "P": mul(deg(120), 1), "Q": mul(deg(-120), 1), "D": add((-2.0, 0.0), deg(35))}; assert near(dot(sub(Z["P"], Z["B"]), Z["P"]), 0) and near(angle_at(Z["B"], Z["A"], Z["P"]), 30)
Z["e"], Z["f"] = add(Z["B"], mul(deg(30), 3.6)), add(Z["B"], mul(deg(-30), 3.6))
keep(draw("p-chmmc16", "The unit circle about Alice and the two tangents to it from Bob at distance 2", "Seen from Alice at $A$, Bob starts at $B$. He is seen when his path enters the circle.", {k: Z[k] for k in "ABPQef"}, key="Be Bf", aux="AP AQ AB", circ=[(O, 1, g)], right="P:AB Q:AB", ang="B:QP=60°", lens="AP+=1", names={"P": "", "Q": ""}, hide="e f", at={"A": 0}, rad=30))
u = 1 / 3; P1, P2, D = (2.0, 0.0), (0.0, 2.0), (4.0, 0.0); P1 = add(D, mul(deg(135), 1.35)); P2 = add(D, mul(deg(70), 1.2)); Z = {"A": P1, "B": P2, "M": foot(D, P1, P2)}
def tline(a): return ((a, 0.0), (0.0, 1 - a))
Z = {"A": (1 / 3, 0.0), "B": (0.0, 2 / 3), "T": (1 / 9, 4 / 9)}; assert near(pdist(Z["T"], Z["A"], Z["B"]), 0); al = [k / 10 for k in (1, 2, 5, 6, 7, 8, 9)]
W_ = dict(Z); W_.update({"p%d" % i: tline(a)[0] for i, a in enumerate(al)}); W_.update({"q%d" % i: tline(a)[1] for i, a in enumerate(al)})
keep(draw("c-env", "Lines with intercepts a and 1 - a and the curve root x + root y = 1 that they touch", "The line with $a=\\frac13$ touches the curve at $\\left(\\frac19,\\frac49\\right)$.", W_, key="AB", aux=" ".join("p%d-q%d" % (i, i) for i in range(len(al))), curves=[(param(lambda a: (a * a, (1 - a) ** 2), 0, 1), g)], axes=(-.12, 1.15, -.12, 1.15), names={"A": "", "B": "", "T": "(1/9, 4/9)"}, hide=" ".join("p%d q%d" % (i, i) for i in range(len(al))), at={"T": 40}))
W_ = {"P": (3.0, 9.0), "a": (.4, 0.0), "b": (3.4, 9.0)}; al = (-2.4, -1.6, -.8, .8, 1.6, 2.4); W_ = {}
for i, a in enumerate(al): W_["p%d" % i], W_["q%d" % i] = (a - .9, a * a - 1.8 * a), (a + .9, a * a + 1.8 * a)
W_["T"] = (1.6, 2.56)
keep(draw("p-parab", "Lines y = 2ax - a^2 touching the parabola y = x^2", "Each line touches the parabola at $(a,a^2)$.", W_, aux=" ".join("p%d-q%d" % (i, i) for i in range(6)), key="p4-q4", curves=[(graph(lambda x: x * x, -2.9, 2.9), g)], axes=(-3.5, 3.5, -1, 9), names={"T": "(a, a²)"}, hide=" ".join("p%d q%d" % (i, i) for i in range(6)), at={"T": -20}))
L, w = 12.0, 6.0; d = math.hypot(L, w); a0 = math.degrees(math.atan2(w, L)); Z = {"O": O, "A": (12.0, 0.0), "B": (12.0, 6.0), "C": (0.0, 6.0), "E": (0.0, 12.0), "F": (-6.0, 12.0), "G": (-6.0, 0.0)}; assert near(d * d, 180)
keep(draw("p-pumac12b", "The rectangle turned 90 degrees about its corner O, with the quarter disk swept by the far corner", "The far corner sweeps a quarter disk of radius $d$, shaded in part by the two rectangles.", Z, given="OABCO", key2="OEFGO", key="OB OF", fill="OAB", fill2="OFG", curves=[(arc(O, d, a0, a0 + 90), "key")], lens="OA=L; AB=6; OB=d", names={k: "" for k in "ABCEFG"}, at={"O": -90}))
c = [mul(deg(45 + 90 * i), r2 / 2) for i in range(4)]; e = [mul(deg(90 * i), r2 / 2) for i in range(4)]; Z = {"O": O}
for i in range(4): Z["~a%d" % i], Z["~b%d" % i] = c[i], mul(deg(90 + 90 * i), r2 / 2)
m = (.5, .5 * math.tan(math.radians(22.5))); K = [rot(m, O, 90 * i + 45 * 0) for i in range(4)]; Z["M"] = rot(m, O, 0); assert near(norm(sub(meet(c[0], c[3], e[0], e[1]), m)), 0) 
sq = lambda n: "-".join("~%s%d" % (n, i % 4) for i in range(5))
keep(draw("p-amc13", "A unit square and its position after a 45-degree turn, with the arcs swept by the corners", "The corners sweep the four colored arcs. Between them the region ends at the two squares' sides.", Z, given=sq("a"), aux=sq("b"), key="O-~a0 O-~b0", key2="O-M", curves=[(arc(O, r2 / 2, 45 + 90 * i, 90 + 90 * i), "key") for i in range(4)], names={k: "" for k in Z if k != "O"}, at={"O": 225}))
Z = {"O": O, "F": (2.0, 0.0), "P": add((1.0, 0.0), deg(75))}; assert near(dot(Z["P"], sub(Z["F"], Z["P"])), 0)
keep(draw("r-lehigh14", "The circle with diameter from the origin O to F = (2, 0) and a point P of it", "For $P$ on the circle, the angle $OPF$ is right, so $P$ is the point of line $OP$ nearest $F$.", Z, given="OF", key="OP", key2="PF", circ=[((1.0, 0.0), 1, g)], right="P:OF", at={"O": 180, "F": 0}))
Z = {"P": O, "B": mul(deg(25), 2), "A": mul(deg(25), 3.2), "e": mul(deg(25), 4.2), "Q": mul(deg(110), 2)}
keep(draw("r-ahsme78", "The ray from the center P through B, with a point A on it", "For $A$ on the ray, $B$ is the nearest point of the circle.", Z, key="Pe", aux="AQ", circ=[(O, 2, g)], names={"Q": ""}, hide="e", at={"P": 200, "B": -20, "A": 110}))
Z = {"P": (-2.0, 6.0), "Q": (0.0, 6.0), "R": O, "S": (-2.0, 0.0)}; cw = lambda p, c, d: rot(p, c, -d); P1, Q1, S1 = (cw(Z[k], O, 90) for k in "PQS"); P2 = cw(P1, S1, 90); Q2 = cw(Q1, S1, 90); R2 = cw(O, S1, 90); Z["P′"], Z["Q′"], Z["S′"], Z["P″"], Z["Q″"], Z["R″"] = P1, Q1, S1, P2, Q2, R2; assert near(dist(O, P1), 2 * math.sqrt(10)) and near(dist(S1, P1), 6); a1, a2 = math.degrees(math.atan2(6, -2)), math.degrees(math.atan2(P1[1], P1[0]))
keep(draw("r-amc08", "The rectangle in its three positions with the two quarter circles traveled by P", "$P$ moves about $R$ and then about $S'$.", Z, given="PQRSP", aux="R-P′-Q′ R-S′-P′ Q′-R".replace(" Q′-R", ""), key2="R-P R-P′ S′-P″".replace("R-P′", "S′-P′"), curves=[(arc(O, 2 * math.sqrt(10), a2, a1), "key"), (arc(S1, 6, -90, 0), "key")], names={"Q′": "", "Q″": "", "R″": ""}, hide="Q″ R″"))
Z = {"F": (0.0, 3.0), "G": (4.0, 0.0), "C": (2.0, 1.5)}; a = 5 * r2 / 2; el = param(lambda t: add(Z["C"], rot((a * math.cos(math.radians(t)), 2.5 * math.sin(math.radians(t))), O, math.degrees(math.atan2(-3, 4)))), 0, 360); assert all(near(dist(p, Z["F"]) + dist(p, Z["G"]), 5 * r2) for p in el); Z["B"] = add(Z["C"], mul(unit((3.0, 4.0)), 2.5))
keep(draw("r-bmt19", "The ellipse with foci 3i and 4 and focal sum 5 root 2", "The foci are $5$ apart. From the end $B$ of the minor axis both are at distance $a=\\frac{5\\sqrt2}2$.", Z, key="FBG", aux="FG CB", curves=[(el, g)], axes=(-1.8, 5.8, -2.4, 5.2), lens="CB=5/2", names={"F": "3i", "G": "4", "C": "", "B": "B"}, at={"F": 160, "G": -70, "B": 45}))
Z = {"F": (1.0, 0.0), "O": O, "P": (1.0, 2.0)}
keep(draw("r-focus", "The parabola y^2 = 4x with its focus (1, 0)", "The parabola opens to the right.", Z, key="PF", curves=[(param(lambda t: (t * t, 2 * t), -1.45, 1.45), g)], axes=(-1.2, 2.6, -3.2, 3.2), names={"F": "(1, 0)", "O": "", "P": "t = 1"}, at={"F": -45, "P": 130}))
Z = {"A": O, "B": (10.0, 0.0), "e": add((10.0, 0.0), mul((-3.0, 4.0), 1.9)), "P": add((10.0, 0.0), mul((-3.0, 4.0), 1.2))}; assert near(norm(Z["P"]), 8)
keep(draw("r-cars", "The path of car B as seen from car A, with the perpendicular to it from A", "Seen from $A$, car $B$ moves along a line with velocity $(-3,4)$. The marked triangle is $6$–$8$–$10$.", Z, key="Be", aux="AP", given="AB", right="P:AB", lens="AB=10; AP=8; PB=6", names={"P": ""}, hide="e"))
q = r2; P = (1 + q, -2 - q); Z = {"C": (1.0, -2.0), "P": P, "a": add(P, (-2.2, -2.2)), "b": add(P, (2.0, 2.0))}; assert near(P[0] - P[1], 3 + 2 * r2)
keep(draw("r-maxcirc", "The circle of radius 2 about (1, -2) with the line x - y = k touching it at the largest k", "The line $x-y=k$ with the largest $k$ touches the circle at $P$.", Z, key="ab", aux="CP", circ=[("C", 2, g)], axes=(-1.6, 4.8, -5.8, 1), right="P:Cb", lens="CP=2", names={"C": "(1, −2)"}, hide="a b", at={"C": 110, "P": -45}))
Z = {"P": (r2, .5), "Q": (-r2, .5), "V": (0.0, -.5)}
keep(draw("r-sincos", "The arc of the parabola y = (x^2 - 1)/2 between x = -root 2 and x = root 2", "The point moves back and forth on the solid arc, whose right end is $\\left(\\sqrt2,\\frac12\\right)$.", Z, curves=[(graph(lambda x: (x * x - 1) / 2, -r2, r2), "key"), (graph(lambda x: (x * x - 1) / 2, -2, -r2), "aux"), (graph(lambda x: (x * x - 1) / 2, r2, 2), "aux")], axes=(-2.3, 2.3, -.9, 1.7), names={"P": "", "Q": "", "V": ""}))
R, c = 5.0, 3.0; Z = {"O": O, "P": (3.0, 0.0), "Q": (3.0, 4.0)}; X = (1.5 + 2.5 * math.cos(math.radians(115)), 2.0 * math.sin(math.radians(115))); Z["X"] = X; rr = dist(X, Z["P"]); assert near(norm(X) + rr, R)
keep(draw("r-pumac20", "The circle C with P inside, PQ perpendicular to OP, a circle through P tangent to C, and the ellipse of centers", "The center $X$ has $OX+XP=R$. The curve $\\Gamma$ of the centers is the ellipse with foci $O$ and $P$.", Z, given="OP", key="OXP", aux="PQ", circ=[(O, R, g), ("X", rr, "aux")], curves=[(ell(2.5, 2, 1.5, 0), "key2")], right="P:OQ", at={"O": 225, "P": -45, "Q": 45, "X": 100}))
hx = {k: mul(deg(90 - 60 * i), 2) for i, k in enumerate("GOBEAR")}; md = lambda a, b: mid(hx[a], hx[b]); Z = dict(hx); Z["M"], Z["N"], Z["K"] = md("G", "O"), md("B", "E"), md("A", "R"); Z["X"] = meet(Z["M"], Z["N"], hx["G"], hx["B"]); assert near(polyarea([hx["G"], Z["M"], Z["X"]]), s / 4) and near(polyarea([hx[k] for k in "GBA"]), 3 * s)
keep(draw("r-bmt22", "The regular hexagon GOBEAR with the triangle of bears at the start and at the end", "The start $GBA$ and the end $MNK$. The part swept beyond side $GB$ is triangle $GMX$.", Z, given="GOBEARG", key="GBAG", key2="MNKM", fill="GMX", at={"X": 200}))
Z = {"A": (-12.0, 0.0), "B": (12.0, 0.0), "C": mul(deg(65), 12), "O": O, "G": mul(deg(65), 4)}
keep(draw("r-amc18", "Triangle ABC in the circle with diameter AB = 24, its centroid G, and the circle of radius 4 on which G moves", "$OG=\\frac13OC$, so $G$ moves on a circle of radius $4$.", Z, given="ABCA", aux="GC", key="OG", circ=[(O, 12, g), (O, 4, "key")], lens="AO=12; OG!=4", at={"O": -90, "G": 0}))
Z = {"O": O, "A": (2 * math.cos(math.radians(35)), 0.0), "B": (0.0, 2 * math.sin(math.radians(35)))}; Z["M"] = mid(Z["A"], Z["B"]); assert near(norm(Z["M"]), 1)
keep(draw("r-proof", "The segment AB of length 2 with its ends on the axes and its midpoint M on the unit circle", "$OM$ is half the hypotenuse $AB$.", Z, given="AB", key="OM", circ=[(O, 1, "aux")], axes=(-1.5, 2.2, -1.4, 1.6), ticks="AM MB", names={"O": "O"}, at={"A": -90, "B": 180, "M": 60, "O": 225}))
S_ = 5 + math.pi / 4; assert near(8 * S_ + 4 * math.pi, 2 * (8 * S_ - 20 + math.pi)); B = lambda a, n: {n + str(i): (sx * a, sy * a) for i, (sx, sy) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1)))}; h = S_ / 2; Z = {}; Z.update(B(h, "a")); Z.update(B(h - 2, "b")); Z["P"], Z["Q"] = (h - 1, 1 - h), (h - 1 - 1.2, h + 1)
for i, (x, y) in enumerate(((h + 2, -h), (h + 2, h), (h, h + 2), (-h, h + 2), (-h - 2, h), (-h - 2, -h), (-h, -h - 2), (h, -h - 2))): Z["c%d" % i] = (x, y)
L4 = lambda n: "-".join(n + str(i % 4) for i in range(5))
keep(draw("ch-amc21", "The square with a disk inside at a corner and a disk outside, and the borders of the two swept bands", "The disk inside cannot reach the corners. The outer band has rounded corners.", Z, given=L4("a"), aux=L4("b") + " c0-c1 c2-c3 c4-c5 c6-c7", circ=[("P", 1, "key"), ("Q", 1, "key2")], curves=[(arc((sx * h, sy * h), 2, a, a + 90), "aux") for sx, sy, a in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270))], lens="a3-a0=s", names={"P": "", "Q": ""}, hide=" ".join(k for k in Z if k not in "PQ")))
ap = 1.5 * s; V = [mul(deg(60 * i), 3) for i in range(6)]; k = (ap - 2) / ap; Z = {}; cv = []
for i, v in enumerate(V):
    Z["v%d" % i], Z["w%d" % i] = v, mul(v, k); n = deg(60 * i + 30); Z["p%d" % i], Z["q%d" % i] = add(v, mul(n, 2)), add(V[(i + 1) % 6], mul(n, 2)); cv.append((arc(v, 2, 60 * i - 30, 60 * i + 30), "key"))
H6 = lambda n: "-".join(n + str(i % 6) for i in range(7)); Z["P"] = lerp(V[4], V[5], .5)
keep(draw("ch-smt19", "The hexagon of side 3 with the outer border of the swept region, the small hexagon left inside, and the circle in one position", "Six rectangles and six sectors outside. The small hexagon inside is not reached.", Z, given=H6("v"), key=" ".join("p%d-q%d" % (i, i) for i in range(6)) + " " + H6("w"), aux=" ".join("v%d-p%d v%d-q%d" % (i, i, (i + 1) % 6, i) for i in range(6)), circ=[("P", 2, "key2")], curves=cv, lens="v1-v2!=3; v1-p1!=2", names={"P": ""}, hide=" ".join(k for k in Z if k != "P")))
Z = {"A": (0.0, 1.5), "B": (-s / 2, 0.0), "C": (s / 2, 0.0)}; o = (0.0, .5); R = 1.0; o = (0.0, .5); Z["P"] = add(o, mul(deg(-60), 1)); assert near(dist(Z["P"], Z["A"]), dist(Z["P"], Z["B"]) + dist(Z["P"], Z["C"])) and near(dist(o, Z["B"]), 1)
keep(draw("ch-mmaths25", "The equilateral triangle ABC in its circumcircle with P on the arc BC opposite A", "$PA=PB+PC$ exactly for $P$ on the colored arc.", Z, given="ABCA", key2="PA PB PC", circ=[(o, 1, "aux")], curves=[(arc(o, 1, 210, 330), "key")]))
Z = {"A": O, "B": (1.0, 0.0), "C": (.5, s / 2)}; Z["D"], Z["E"], Z["F"] = mid(Z["B"], Z["C"]), mid(Z["C"], Z["A"]), mid(Z["A"], Z["B"]); Z["P"], Z["Q"], Z["R"] = mid(Z["A"], Z["D"]), mid(Z["F"], Z["C"]), mid(Z["B"], Z["E"]); assert near(polyarea([Z[k] for k in "PQR"]) * 16, s / 4)
keep(draw("ch-amc07", "The equilateral triangle ABC with its medians and the small triangle on their midpoints", "The path joins the midpoints of the three medians.", Z, given="ABCA", aux="AD BE CF", key="PQRP", fill="PQR", names={k: "" for k in "PQR"}, at={"F": -90}))
o = (0.0, 1.0); A, B = add(o, mul(deg(150), 4)), add(o, mul(deg(30), 4)); assert near(A[1], 3) and near(A[0], -2 * s); Z = {"O": o, "A": A, "B": B, "a": (-7.2, 0.0), "b": (7.2, 0.0)}
keep(draw("ch-lehigh17", "The small circle and the large circle in its first and last positions with the border of the swept region", "The large circle's center moves on the arc $AB$ of radius $4$ about $O$.", Z, given="ab", key2="OA OB", circ=[("O", 1, g), ("A", 3, "aux"), ("B", 3, "aux")], curves=[(arc(o, 4, 30, 150), "key2"), (arc(o, 7, 30, 150), "key"), (arc(o, 1, 30, 150), "key"), (arc(A, 3, 150, 330), "key"), (arc(B, 3, -150, 30), "key")], lens="OA=4", hide="a b", at={"O": -90}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/g2_10.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
