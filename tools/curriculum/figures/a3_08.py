"""Algebra III, Chapter 8 (A3.8): figures computed from exact data. Rebuild with Python or compare with --check."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-3/A3.8"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-3/a3.08-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def sample(fn, a, b, n=200): return [(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)]
def axes(f, x0, x1, y0, y1):
    f.seg((x0, 0), (x1, 0)); f.seg((0, y0), (0, y1))
    f.tag((x1, 0), "x", at=-60); f.tag((0, y1), "y", at=180)

import math
from math import cos, sin, pi, tan

def T5(q): return 16 * q ** 5 - 20 * q ** 3 + 5 * q

# ---- opening: y = T5(u) on [-1, 1] with the levels 1/2 and 1 ----
assert all(close(T5(cos(a)), cos(5 * a)) for a in (0.1, 0.7, 2.3))
f = Fig("open", "The graph of y = T5(u) for u from -1 to 1, wiggling between -1 and 1, with the horizontal lines y = 1/2, crossing it five times, and y = 1, touching it at two humps and meeting it at u = 1.",
        r"$y=T_5(u)$, the polynomial with $T_5(\cos x)=\cos5x$. The level $\frac12$ crosses it at five values of $u$, each the cosine of two angles. The level $1$ touches it twice and meets it at $u=1$: three values of $u$, but only five angles.",
        (-1.35, 1.45, -1.35, 1.45), width=340)
axes(f, -1.2, 1.3, -1.2, 1.3)
f.tag((1.3, 0), "u", at=-60)
f.curve(sample(T5, -1, 1, 400), "given")
f.seg((-1.15, 0.5), (1.15, 0.5), "key"); f.seg((-1.15, 1), (1.15, 1), "key2")
for k in range(5):
    q = cos((pi / 3 + 2 * pi * k) / 5); assert close(T5(q), 0.5); f.dot((q, 0.5))
for q in (1, cos(2 * pi / 5), cos(4 * pi / 5)):
    assert close(T5(q), 1); f.dot((q, 1))
f.tag((-1.15, 0.5), "½", at=180); f.tag((-1.15, 1), "1", at=180)
keep(f)

# ---- the half-angle tangent ----
th = math.radians(70)
P = (cos(th), sin(th)); A = (-1.0, 0.0); O = (0.0, 0.0)
assert close((P[1] - A[1]) / (P[0] - A[0]), tan(th / 2))
f = Fig("half", "The unit circle with center O, the point A = (-1, 0) and a point P on the circle at angle theta; the line AP has slope tan(theta/2), and the angle at A is theta/2.",
        r"The line from $A=(-1,0)$ to the point $P$ at angle $\theta$ makes the angle $\frac\theta2$ with the axis (an inscribed angle is half the central angle), so its slope is $t=\tan\frac\theta2$.",
        (-1.45, 1.45, -1.25, 1.35), width=300)
f.circle(O, 1); f.seg((-1.35, 0), (1.35, 0), "aux")
ext = (A[0] + 2.35 * cos(th / 2), A[1] + 2.35 * sin(th / 2))
f.seg(A, ext, "key"); f.seg(O, P, "aux")
f.angle(O, (1, 0), P, r=20, role="key2"); f.angle_label(O, (1, 0), P, "θ", r=20)
f.angle(A, (0, 0), P, r=34, role="key"); f.angle_label(A, (0, 0), P, "θ/2", r=34)
f.dot(O); f.dot(A); f.dot(P)
f.point(O, "O", at=-90); f.point(A, "A", at=225); f.point(P, "P", at=60)
keep(f)

# ---- 2024 SMT Algebra 7: r^4 |sin 4 theta| = 4 ----
f = Fig("smt24", "Eight branches of the curve |xy(x+y)(x-y)| = 1, one in each 45-degree sector, each approaching the two bounding rays; dashed lines show the eight lines of symmetry through the origin.",
        r"In polar form the curve is $r^4\lvert\sin4\theta\rvert=4$, one branch in each sector between multiples of $\frac\pi4$. The eight symmetry lines are at the multiples of $\frac\pi8$: four along the empty rays, four through the middles of the branches.",
        (-2.9, 2.9, -2.9, 2.9), width=340)
RMAX = 2.7
for k in range(8):
    pts = []
    for i in range(1, 400):
        q = k * pi / 4 + (pi / 4) * i / 400
        r = (4 / abs(sin(4 * q))) ** 0.25
        if r > RMAX: continue
        X, Y = r * cos(q), r * sin(q)
        assert close(abs(X * Y * (X + Y) * (X - Y)), 1, 1e-9)
        pts.append((X, Y))
    f.curve(pts, "key")
for k in range(8):
    q = k * pi / 8
    f.seg((-2.75 * cos(q), -2.75 * sin(q)), (2.75 * cos(q), 2.75 * sin(q)), "aux")
f.dot((0, 0))
keep(f)

# ---- 2025 AMC 12B 24: around x = 1 ----
X0, SX = 0.86, 6.0
def X(x): return (x - X0) * SX
f = Fig("amc25b", "The graphs of y = sin(20 pi x) and y = log base 20 of x for x from 0.86 to 1.24; the sine oscillates between -1 and 1 and the logarithm is a nearly flat curve through (1, 0), crossing each wave.",
        r"Near $x=1$ the curve $y=\log_{20}x$ (red) is almost flat. Left of $1$ it meets only the dips of the sine, right of $1$ only the peaks, and both graphs pass through $(1,0)$.",
        (-0.2, X(1.24) + 0.4, -1.3, 1.35), width=380)
f.seg((0, 0), (X(1.24), 0), "aux")
f.curve([(X(x), sin(20 * pi * x)) for x in [X0 + (1.24 - X0) * i / 800 for i in range(801)]], "given")
f.curve([(X(x), math.log(x, 20)) for x in [X0 + (1.24 - X0) * i / 100 for i in range(101)]], "key")
g = lambda x: sin(20 * pi * x) - math.log(x, 20)
xs = [X0 + (1.24 - X0) * i / 40000 for i in range(40001)]
for a_, b_ in zip(xs, xs[1:]):
    if g(a_) == 0 or (g(a_) < 0) != (g(b_) < 0):
        lo, hi = a_, b_
        for _ in range(60):
            m = (lo + hi) / 2
            if (g(lo) < 0) != (g(m) < 0): hi = m
            else: lo = m
        f.dot((X(lo), math.log(lo, 20)))
f.tag((X(1.0), 0), "1", at=-80)
keep(f)

# ---- 2020 Lehigh 39: circle, square, circle, octagon, circle ----
f = Fig("lehigh20b", "A circle of radius 1, a square circumscribed about it, a larger circle through the square's corners, a regular octagon circumscribed about that circle, and a still larger circle through the octagon's corners.",
        r"Each polygon's apothem is the radius of the circle inside it and its circumradius is the radius of the next circle, so each step multiplies the radius by $\sec\frac\pi m$ for an $m$-gon: $\sqrt2$ for the square, $\sec\frac\pi8$ for the octagon.",
        (-1.7, 1.7, -1.7, 1.7), width=320)
r1 = 1.0; r2 = r1 / cos(pi / 4); r3 = r2 / cos(pi / 8)
assert close(r2, math.sqrt(2))
f.circle((0, 0), r1, "given")
sq = [(r2 * cos(pi / 4 + k * pi / 2), r2 * sin(pi / 4 + k * pi / 2)) for k in range(4)]
for k in range(4): f.seg(sq[k], sq[(k + 1) % 4], "key")
f.circle((0, 0), r2, "given")
oc = [(r3 * cos(pi / 8 + k * pi / 4), r3 * sin(pi / 8 + k * pi / 4)) for k in range(8)]
for k in range(8):
    mid = ((oc[k][0] + oc[(k + 1) % 8][0]) / 2, (oc[k][1] + oc[(k + 1) % 8][1]) / 2)
    assert close(math.hypot(*mid), r2)
    f.seg(oc[k], oc[(k + 1) % 8], "key2")
f.circle((0, 0), r3, "aux")
f.dot((0, 0)); f.seg((0, 0), (r1, 0), "aux"); f.length((0, 0), (r1, 0), "1", side=-1)
keep(f)

# ---- 2006 AMC 12B 24: the region in the square ----
H = pi / 2
f = Fig("amc06", "The square with corners (0,0) and (pi/2, pi/2); the region where sin^2 x - sin x sin y + sin^2 y is at most 3/4 is shaded: the square without two small corner triangles along the diagonal and one larger triangle at the far corner.",
        r"The region is $\lvert x-y\rvert\le\frac\pi3$, $x+y\le\frac{2\pi}3$: the square less two triangles with legs $\frac\pi6$ and one with legs $\frac\pi3$.",
        (-0.35, H + 0.35, -0.35, H + 0.3), width=300)
reg = [(0, 0), (pi / 3, 0), (H, pi / 6), (pi / 6, H), (0, pi / 3)]
# check the hexagon-shaped region against the inequality at sample points
for i in range(1, 60):
    for j in range(1, 60):
        x_, y_ = H * i / 60, H * j / 60
        a_, b_ = sin(x_), sin(y_)
        ins = a_ * a_ - a_ * b_ + b_ * b_ <= 0.75 + 1e-12
        if min(abs(abs(x_ - y_) - pi / 3), abs(x_ + y_ - 2 * pi / 3)) > 1e-6:
            assert ins == (abs(x_ - y_) <= pi / 3 and x_ + y_ <= 2 * pi / 3)
f.poly(reg, "ff")
for a_, b_ in ((0, 0), (H, 0)), ((H, 0), (H, H)), ((H, H), (0, H)), ((0, H), (0, 0)):
    f.seg(a_, b_)
f.seg((pi / 3, 0), (H, pi / 6), "key"); f.seg((0, pi / 3), (pi / 6, H), "key"); f.seg((H, pi / 6), (pi / 6, H), "key2")
f.tag((0, 0), "0", at=-135); f.tag((H, 0), "π/2", at=-90); f.tag((0, H), "π/2", at=180)
f.tag((pi / 3, 0), "π/3", at=-90); f.tag((0, pi / 3), "π/3", at=180)
f.tag((H, 0.05), "x", at=0); f.tag((0.05, H), "y", at=90)
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- bmt22 (r-bmt22) ----
r1 = 1.0; r2 = r1 / cos(pi / 4); r3 = r2 / cos(pi / 8)
assert close(r2, 2 ** .5) and r3 < pi / 2
f = Fig("bmt22", "Three circles with one center. A square lies between the first and the second circle, touching the first and with its corners on the second; a regular octagon lies in the same way between the second and the third",
        "The first three circles $\\omega_1,\\omega_2,\\omega_3$ with the square and the octagon between them. All the later circles stay inside the circle of radius $\\frac\\pi2$.",
        (-1.7, 1.7, -1.7, 1.7), width=270)
for r in (r1, r2, r3): f.circle((0, 0), r)
for n, r, role in ((4, r2, "key"), (8, r3, "key2")):
    Vn = [mul(deg(180 / n + 360 * k / n), r) for k in range(n)]
    for k in range(n): f.seg(Vn[k], Vn[(k + 1) % n], role)
f.dot((0, 0), 2.6); keep(f)

# ---- more practice for thin sections (2026-12-26) ----
from quick import *  # noqa: F401,F403,E402
t8 = math.degrees(math.acos(1 / 3)); T8 = mul(deg(t8), 9.0); Q8 = {"O": (0.0, 0.0), "A": (9.0, 0.0), "B": (-9.0, 0.0), "C": (27.0, 0.0), "T": T8}
Q8["P"] = foot(Q8["A"], Q8["C"], T8); Q8["D"] = foot(Q8["B"], T8, Q8["O"]); assert near(dist(Q8["B"], Q8["P"]) ** 2, 432) and near(dist(Q8["D"], T8), 12) and near(dist(Q8["B"], Q8["D"]) + dist(Q8["P"], T8), 18 * math.sin(math.radians(t8)))
keep(draw("p-aime08", "A circle with diameter AB, the tangent from C touching at T, the foot P of A on the tangent and the foot D of B on line OT", "The distance from $B$ to the tangent is $DT$, and $BD$ and $TP$ together have length $18\\sin\\theta$.", Q8, given="BC CT AP", key="BP", aux="TD BD", circ=(("O", 9.0, "given"),), right="T:OC P:AT D:BT", ang="O:AT", text=((mul(deg(22), 2.7), "θ", 13),), at={"T": 80, "O": -60, "A": -60, "D": -90}))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/a3_08.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
