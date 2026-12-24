#!/usr/bin/env python3
"""Figures for algebra-2/A2.18 (Trigonometric Functions, Graphs and Equations): drawn with figlib from exact formulas.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.18-figures.js.

usage: python3 tools/curriculum/figures/a2_18.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.18"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.18-figures.js"
FIGS = {}
PI = math.pi
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]
def tick(f, x, label, below=True, h=0.07):
    f.seg((x, -h), (x, h)); text_at(f, (x, -0.42 if below else 0.36), label)

# 1. Sine and cosine on [-pi/2, 2pi + pi/4]: cos x = sin(x + pi/2), so the cosine graph is the sine graph moved left by pi/2.
for x in samples(-3, 9, 60):
    assert close(math.cos(x), math.sin(x + PI / 2)) and close(math.sin(x + 2 * PI), math.sin(x))
f = Fig("sincos", "The graphs of y = sin x and y = cos x from minus pi over 2 to a little past 2 pi, both waves between minus 1 and 1. The sine curve passes through the origin, rises to 1 at pi over 2, returns to 0 at pi, falls to minus 1 at 3 pi over 2 and returns to 0 at 2 pi. The cosine curve is the same wave moved pi over 2 to the left, with value 1 at 0",
        "$y=\\sin x$ (solid) and $y=\\cos x$ (second color) on $\\left[-\\frac\\pi2,2\\pi\\right]$. Each repeats with period $2\\pi$; the cosine graph is the sine graph moved left by $\\frac\\pi2$.",
        (-1.9, 7.3, -1.75, 1.75), width=440)
f.arrow((-1.8, 0), (7.2, 0)); f.arrow((0, -1.6), (0, 1.65))
f.curve([(x, math.sin(x)) for x in samples(-PI / 2, 2 * PI + 0.3)], "key")
f.curve([(x, math.cos(x)) for x in samples(-PI / 2, 2 * PI + 0.3)], "key2")
for x, lab in ((PI / 2, "π/2"), (PI, "π"), (3 * PI / 2, "3π/2"), (2 * PI, "2π")):
    tick(f, x, lab, below=not (math.sin(x) < -0.5 or math.cos(x) < -0.5))
for yv, lab in ((1, "1"), (-1, "−1")):
    f.seg((-0.07, yv), (0.07, yv)); text_at(f, (-0.3, yv), lab)
text_at(f, (PI / 2, 1.32), "y = sin x"); text_at(f, (2 * PI - 0.2, 1.32), "y = cos x")
keep(f)

# 2. Tangent: period pi, odd, increasing on each branch, asymptotes x = pi/2 + k pi.
for x in samples(-1.4, 1.4, 30):
    assert close(math.tan(x + PI), math.tan(x), 1e-7) and close(math.tan(-x), -math.tan(x))
    assert math.tan(x + 0.01) > math.tan(x)
f = Fig("tan", "The graph of y = tan x: three branches, each rising from minus infinity to infinity between consecutive vertical dashed asymptotes at x = minus 3 pi over 2, minus pi over 2, pi over 2 and 3 pi over 2. The middle branch passes through the origin",
        "$y=\\tan x$. It has period $\\pi$, is odd, increases on each branch, and has the asymptotes $x=\\frac\\pi2+k\\pi$ (dashed).",
        (-5.2, 5.2, -3.3, 3.3), width=420)
f.arrow((-5.0, 0), (5.0, 0)); f.arrow((0, -3.1), (0, 3.15))
for k in (-1, 0, 1):
    c = k * PI; d = math.atan(2.9)
    f.curve([(c + x, math.tan(x)) for x in samples(-d, d, 200)], "key")
for a in (-1.5 * PI, -0.5 * PI, 0.5 * PI, 1.5 * PI):
    f.seg((a, -3.0), (a, 3.0), "aux")
for x, lab, at in ((-PI, "−π", (-PI - 0.4, 0.38)), (PI, "π", (PI + 0.35, -0.4))):
    f.seg((x, -0.07), (x, 0.07)); text_at(f, at, lab)
for x, lab in ((-PI / 2, "−π/2"), (PI / 2, "π/2")):
    text_at(f, (x - 0.55, -0.4) if x > 0 else (x - 0.6, -0.4), lab)
keep(f)

# 3. sin x < x < tan x for 0 < x < pi/2: triangle OAP inside sector OAP inside triangle OAT.
x0 = 0.85
O, A, P, T = (0.0, 0.0), (1.0, 0.0), (math.cos(x0), math.sin(x0)), (1.0, math.tan(x0))
assert 0.5 * math.sin(x0) < 0.5 * x0 < 0.5 * math.tan(x0)
assert close(T[1] / 1.0, math.tan(x0)) and close(P[1] / P[0], T[1] / T[0])
f = Fig("ineq", "A quarter of the unit circle with center O, the point A = (1, 0), a point P on the arc at angle x, and the point T where the ray OP meets the vertical tangent line at A. The triangle OAP lies inside the circular sector OAP, which lies inside the triangle OAT",
        "Triangle $OAP$ (area $\\frac12\\sin x$) lies inside the sector $OAP$ (area $\\frac12x$), which lies inside triangle $OAT$ (area $\\frac12\\tan x$).",
        (-0.25, 1.35, -0.25, 1.35), width=320)
f.poly([O] + [deg(math.degrees(x0) * i / 60) for i in range(61)], "ff")
f.curve([deg(90 * i / 90) for i in range(91)], "given")
f.seg(O, A, "given"); f.seg(O, T, "given"); f.seg(A, T, "key"); f.seg(P, A, "key2")
f.seg(P, (P[0], 0), "aux"); f.right((P[0], 0), O, P, 8); f.right(A, O, T, 8)
f.angle(O, A, P, 1, 30); f.angle_label(O, A, P, "x", 30)
for X_, n, at in ((O, "O", 225), (A, "A", -45), (P, "P", 120), (T, "T", 30)): f.point(X_, n, at=at)
keep(f)

# 4. The sinusoid y = 3 sin(2x - pi/3) + 1: amplitude 3, period pi, phase shift pi/6, midline y = 1, range [-2, 4].
s = lambda x: 3 * math.sin(2 * x - PI / 3) + 1
assert close(s(PI / 6), 1) and close(s(PI / 6 + PI / 4), 4) and close(s(PI / 6 + 3 * PI / 4), -2) and close(s(PI / 6 + PI), 1)
for x in samples(-1, 4, 40): assert close(s(x + PI), s(x))
VS = 0.55
Q = lambda x, y: (x, VS * y)
f = Fig("sinus", "The graph of y = 3 sin(2x minus pi over 3) plus 1 over a little more than one period. A dashed horizontal midline at height 1. The curve crosses the midline going up at x = pi over 6, reaches its maximum 4 at x = 5 pi over 12, crosses the midline at 2 pi over 3, reaches its minimum minus 2 at 11 pi over 12 and crosses the midline going up again at 7 pi over 6",
        "$y=3\\sin\\left(2x-\\frac\\pi3\\right)+1$ (vertical scale compressed): midline $y=1$ (dashed), amplitude $3$, range $[-2,4]$, period $\\pi$. One period starts at $x=\\frac\\pi6$, where $2x-\\frac\\pi3=0$.",
        (-0.6, 4.3, -1.75, 2.7), width=420)
f.arrow((-0.5, 0), (4.2, 0)); f.arrow((0, -1.5), (0, 2.6))
f.seg(Q(0.15, 1), Q(4.0, 1), "aux")
f.curve([Q(x, s(x)) for x in samples(-0.2, 3.95)], "key")
for x, yv in ((PI / 6, 1), (5 * PI / 12, 4), (11 * PI / 12, -2), (7 * PI / 6, 1)):
    f.dot(Q(x, yv))
text_at(f, (PI / 6 - 0.05, VS * 1 + 0.32), "π/6"); text_at(f, (7 * PI / 6 + 0.15, VS * 1 + 0.32), "7π/6")
for yv, lab in ((4, "4"), (1, "1"), (-2, "−2")):
    f.seg(Q(-0.07, yv), Q(0.07, yv)); text_at(f, (-0.3, VS * yv), lab)
keep(f)

# 5. Counting intersections: y = sin x against the line y = x/10 (the same picture as x/100 = sin x, scaled down).
g = lambda x: math.sin(x) - x / 10
xs = samples(-10.5, 10.5, 200000)
roots = [xs[i] for i in range(len(xs) - 1) if g(xs[i]) == 0 or g(xs[i]) * g(xs[i + 1]) < 0]
assert len(roots) == 7
f = Fig("count", "The graph of y = sin x from about minus 11 to 11 and the line y = x over 10 through the origin. The line leaves the band between minus 1 and 1 at x = plus or minus 10. Seven intersection points are marked: the origin and three on each side",
        "$y=\\sin x$ and $y=\\frac x{10}$ (vertical scale stretched): every intersection has $|x|\\le10$, and the line meets each hump of the sine wave in that range twice, or once where it starts at the origin. Seven in all.",
        (-11.5, 11.5, -4.6, 4.6), width=440)
VY = 3
f.arrow((-11.3, 0), (11.3, 0)); f.arrow((0, -4.2), (0, 4.4))
f.curve([(x, VY * math.sin(x)) for x in samples(-11, 11, 800)], "key")
f.seg((-11, -VY * 1.1), (11, VY * 1.1), "key2")
for r in roots:
    f.dot((r, VY * math.sin(r)), 2.8)
for x, lab in ((-10, "−10"), (10, "10")):
    f.seg((x, -0.07), (x, 0.07)); text_at(f, (x, 0.45 if x > 0 else -0.55), lab)
keep(f)

# 6. Cosecant: csc x = 1/sin x, with asymptotes where sin x = 0 and |csc x| >= 1.
for x in samples(0.1, 3.0, 30): assert 1 / math.sin(x) >= 1 and close(1 / math.sin(PI - x), 1 / math.sin(x))
f = Fig("recip", "The graphs of y = sin x (thin) and y = csc x over two periods. The cosecant has vertical dashed asymptotes at the zeros of sine, x = 0, pi, 2 pi and minus pi. On each interval where sine is positive the cosecant is a U-shaped curve opening upward with lowest point 1 at the top of the sine hump; where sine is negative it is an upside-down U with highest point minus 1",
        "$y=\\csc x=\\frac1{\\sin x}$ (heavy) and $y=\\sin x$ (thin): asymptotes at the zeros of $\\sin x$ (dashed), and $|\\csc x|\\ge1$, with $\\pm1$ where $\\sin x=\\pm1$.",
        (-3.6, 6.7, -3.4, 3.4), width=440)
f.arrow((-3.5, 0), (6.6, 0)); f.arrow((0, -3.25), (0, 3.3))
f.curve([(x, math.sin(x)) for x in samples(-PI, 2 * PI, 400)], "given")
for k in (-1, 0, 1):
    d = math.asin(1 / 3.0)
    f.curve([(x, 1 / math.sin(x)) for x in samples(k * PI + d, (k + 1) * PI - d, 200)], "key")
for a in (-PI, PI, 2 * PI):
    f.seg((a, -3.1), (a, 3.1), "aux")
for x, lab in ((PI / 2, "π/2"), (3 * PI / 2, "3π/2")):
    f.seg((x, -0.07), (x, 0.07)); text_at(f, (x, 0.36 if x < PI else -0.42), lab)
for yv, lab in ((1, "1"), (-1, "−1")):
    f.seg((-0.07, yv), (0.07, yv)); text_at(f, (-0.3, yv), lab)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
def tilings(w, h, tiles):
    out = []
    def go(done, used):
        fr = [(x, y) for x in range(w) for y in range(h) if (x, y) not in used]
        if not fr: out.append(tuple(done)); return
        x, y = fr[0]
        for a, b in tiles:
            c = {(x + i, y + j) for i in range(a) for j in range(b)}
            if x + a <= w and y + b <= h and not c & used: go(done + [(x, y, a, b)], used | c)
    go([], set()); return out
keep(plot("c-shift", "The graphs of sin 2x and of sin(2x - pi/3), which is moved pi/6 to the right", "The graph of $\\sin2x$ (black) moved $\\frac\\pi6$ to the right (blue).", (-.6, 3.9, -1.3, 1.5), (lambda x: math.sin(2 * x), "given"), (lambda x: math.sin(2 * x - math.pi / 3), "key"), pts={(0, 0): None, (math.pi / 6, 0): ("π/6", -60)}, sy=1))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_18.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
