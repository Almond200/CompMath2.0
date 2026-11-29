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

js = ("// Generated by tools/curriculum/figures/g2_09.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
