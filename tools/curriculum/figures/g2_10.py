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

js = ("// Generated by tools/curriculum/figures/g2_10.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
