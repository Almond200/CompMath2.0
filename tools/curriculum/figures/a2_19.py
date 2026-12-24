#!/usr/bin/env python3
"""Figures for algebra-2/A2.19 (Inverse Trigonometric Functions and Trigonometric Equations): drawn with figlib from
exact formulas. Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.19-figures.js.

usage: python3 tools/curriculum/figures/a2_19.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.19"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.19-figures.js"
FIGS = {}
PI = math.pi
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]
def xtick(f, x, label, below=True, h=0.06, off=0.36):
    f.seg((x, -h), (x, h)); text_at(f, (x, -off if below else off), label)
def ytick(f, y, label, left=True, h=0.06, off=0.36):
    f.seg((-h, y), (h, y)); text_at(f, (-off if left else off, y), label)

# 1. arcsin and arccos on [-1, 1]: reflections of the restricted sine and cosine; arcsin x + arccos x = pi/2.
for x in samples(-1, 1, 40):
    assert close(math.sin(math.asin(x)), x) and -PI / 2 <= math.asin(x) <= PI / 2 and 0 <= math.acos(x) <= PI
    assert close(math.asin(x) + math.acos(x), PI / 2)
f = Fig("arcs", "The graphs of y = arcsin x and y = arccos x for x from minus 1 to 1. The arcsin curve rises from minus pi over 2 at x = minus 1 through the origin to pi over 2 at x = 1. The arccos curve falls from pi at x = minus 1 through pi over 2 at x = 0 to 0 at x = 1. The two curves cross at x = square root of 2 over 2, at height pi over 4",
        "$y=\\arcsin x$ (solid), with range $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$, and $y=\\arccos x$ (second color), with range $[0,\\pi]$. At every $x$ the two heights add to $\\frac\\pi2$.",
        (-1.75, 1.75, -1.85, 3.45), width=300)
f.arrow((-1.6, 0), (1.65, 0)); f.arrow((0, -1.8), (0, 3.4))
f.curve([(x, math.asin(x)) for x in samples(-1, 1, 400)], "key")
f.curve([(x, math.acos(x)) for x in samples(-1, 1, 400)], "key2")
xtick(f, -1, "−1"); xtick(f, 1, "1")
ytick(f, PI, "π"); ytick(f, PI / 2, "π/2", left=False); ytick(f, -PI / 2, "−π/2", left=False)
f.seg((-1, 0), (-1, PI), "aux"); f.seg((1, 0), (1, PI / 2), "aux")
text_at(f, (0.88, 2.0), "arcsin"); text_at(f, (-1.0, 3.35), "arccos")
keep(f)

# 2. arctan: increasing, odd, horizontal asymptotes y = +-pi/2.
for t in samples(-6, 6, 60):
    assert close(math.tan(math.atan(t)), t, 1e-9) and abs(math.atan(t)) < PI / 2 and close(math.atan(-t), -math.atan(t))
assert PI / 2 - math.atan(6) < 0.17
f = Fig("atan", "The graph of y = arctan x for x from about minus 6 to 6. It rises through the origin, flattening out toward the dashed horizontal lines y = pi over 2 above and y = minus pi over 2 below, which it never reaches",
        "$y=\\arctan x$: increasing and odd, with range $\\left(-\\frac\\pi2,\\frac\\pi2\\right)$ and the horizontal asymptotes $y=\\pm\\frac\\pi2$ (dashed).",
        (-6.4, 6.4, -2.1, 2.1), width=420)
f.arrow((-6.3, 0), (6.3, 0)); f.arrow((0, -2.0), (0, 2.05))
f.curve([(x, math.atan(x)) for x in samples(-6, 6, 400)], "key")
f.seg((-6, PI / 2), (6, PI / 2), "aux"); f.seg((-6, -PI / 2), (6, -PI / 2), "aux")
text_at(f, (-0.95, PI / 2 + 0.25), "π/2"); text_at(f, (1.0, -PI / 2 - 0.27), "−π/2")
keep(f)

# 3. arcsin(sin x) and arccos(cos x): zigzags of slope +-1, period 2 pi.
def asin_sin(x): return math.asin(max(-1.0, min(1.0, math.sin(x))))
def acos_cos(x): return math.acos(max(-1.0, min(1.0, math.cos(x))))
for x in samples(-2 * PI, 2 * PI, 400):
    k = round(x / (2 * PI)); r = x - 2 * k * PI                                   # r in [-pi, pi]
    assert close(acos_cos(x), abs(r), 1e-7)
    if abs(r) <= PI / 2: assert close(asin_sin(x), r, 1e-7)
    else: assert close(asin_sin(x), (PI - r) if r > 0 else (-PI - r), 1e-7)
f = Fig("saw", "Two zigzag graphs over x from minus 2 pi to 2 pi. The graph of y = arcsin(sin x) rises with slope 1 from minus pi over 2 to pi over 2 on the interval from minus pi over 2 to pi over 2, falls with slope minus 1 to minus pi over 2 at 3 pi over 2, and repeats. The graph of y = arccos(cos x) is the absolute value of x on the interval from minus pi to pi, between 0 and pi, and repeats with period 2 pi",
        "$y=\\arcsin(\\sin x)$ (solid) and $y=\\arccos(\\cos x)$ (second color). Each equals $x$ only on its principal range, and both repeat with period $2\\pi$.",
        (-6.9, 6.9, -2.2, 3.75), width=440)
f.arrow((-6.8, 0), (6.8, 0)); f.arrow((0, -2.1), (0, 3.7))
f.curve([(x, asin_sin(x)) for x in samples(-2 * PI, 2 * PI, 1600)], "key")
f.curve([(x, acos_cos(x)) for x in samples(-2 * PI, 2 * PI, 1600)], "key2")
for x, lab in ((2 * PI, "2π"), (-2 * PI, "−2π")):
    xtick(f, x, lab)
for x, lab, at in ((-PI, "−π", (-PI - 0.45, -0.38)), (PI, "π", (PI - 0.4, -0.38))):
    f.seg((x, -0.06), (x, 0.06)); text_at(f, at, lab)
xtick(f, PI / 2, "π/2", below=True, off=0.38)
ytick(f, PI, "π", left=True); ytick(f, -PI / 2, "−π/2", left=False, off=0.48)
keep(f)

# 4. sin x = s on the unit circle: the horizontal line y = s meets the circle at the angles a = arcsin s and pi - a.
s0 = 0.6; a0 = math.asin(s0)
P1, P2 = deg(math.degrees(a0)), deg(math.degrees(PI - a0))
assert close(P1[1], s0) and close(P2[1], s0) and close(P2[0], -P1[0])
f = Fig("circle", "The unit circle with center O and the horizontal line y = s, with s between 0 and 1, meeting the circle at two points: P on the right at angle a = arcsin s from the positive x-axis, and Q on the left at angle pi minus a. The two points are mirror images in the vertical axis",
        "The line $y=s$ meets the unit circle at the angles $a=\\arcsin s$ and $\\pi-a$. Every solution of $\\sin x=s$ is one of these plus a multiple of $2\\pi$.",
        (-1.5, 1.5, -1.3, 1.45), width=320)
f.arrow((-1.4, 0), (1.42, 0)); f.arrow((0, -1.25), (0, 1.4))
f.circle((0, 0), 1, "given")
f.seg((-1.35, s0), (1.35, s0), "aux")
f.seg((0, 0), P1, "key"); f.seg((0, 0), P2, "key2")
f.angle((0, 0), (1, 0), P1, 1, 30); f.angle_label((0, 0), (1, 0), P1, "a", 30)
for X_, n, at in (((0, 0), "O", 225), (P1, "P", 45), (P2, "Q", 135)): f.point(X_, n, at=at)
text_at(f, (1.25, s0 - 0.17), "y = s")
keep(f)

# 5. The angle between two lines: inclinations alpha and beta, angle beta - alpha, tan(beta - alpha) = (m2 - m1)/(1 + m1 m2).
m1, m2 = 0.4, 2.0
al, be = math.atan(m1), math.atan(m2)
assert close(math.tan(be - al), (m2 - m1) / (1 + m1 * m2))
f = Fig("lines", "Two lines through the origin above the positive x-axis: a shallow line at inclination alpha and a steeper line at inclination beta. The angle between the lines, beta minus alpha, is marked between them",
        "Lines with slopes $m_1=\\tan\\alpha$ and $m_2=\\tan\\beta$ meet at the angle $\\beta-\\alpha$, and $\\tan(\\beta-\\alpha)=\\frac{m_2-m_1}{1+m_1m_2}$.",
        (-0.6, 2.4, -0.45, 2.35), width=300)
f.arrow((-0.5, 0), (2.35, 0)); f.arrow((0, -0.4), (0, 2.3))
L1, L2 = (2.2, 2.2 * m1), (1.1, 1.1 * m2)
f.seg((-0.4, -0.4 * m1), L1, "key"); f.seg((-0.2, -0.2 * m2), L2, "key2")
f.angle((0, 0), (1, 0), L1, 1, 46); f.angle_label((0, 0), (1, 0), L1, "α", 46)
f.angle((0, 0), L1, L2, 2, 62)
mid = (al + be) / 2; text_at(f, (1.08 * math.cos(mid), 1.08 * math.sin(mid)), "β − α")
f.angle((0, 0), (1, 0), L2, 1, 112); text_at(f, (1.25 * math.cos(0.17), 1.25 * math.sin(0.17)), "β")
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
an = lambda m: math.degrees(math.atan(m))
keep(plot("c-lines", "The lines y = 3x and y = -2x; the acute angle between them is 45 degrees", "The acute angle between the lines is above the origin.", (-2, 2, -1, 3), (lambda x: 3 * x, "key"), (lambda x: -2 * x, "key2"), (arcp(O, .8, an(3), 180 + an(-2)), "given"), tags=[(mul(deg(94), .8), "45°", 94)], sy=1, names=None))
P = {"O": O, "V": (-2, -2 * s), "W": (1, 1)}
keep(draw("ex-vector", "The vector V = (-2, -2 sqrt 3) in the third quadrant and the vector W = (1, 1)", "The two vectors from $O$.", P, given="", arrows="OV OW", axes=(-3, 2.5, -4, 2), ang="O:WV", at={"O": 135}))
keep(plot("p-slopes", "The line y = 2x and the two perpendicular lines y = -3x and y = x/3, each at 45 degrees to it", "The line $y=2x$ (black) and the two lines at $45^\\circ$ to it.", (-2, 3, -1.4, 3.2), (lambda x: 2 * x, "given"), (lambda x: -3 * x, "key"), (lambda x: x / 3, "key"), tags=[(mul(deg(41), .8), "45°", 41), (mul(deg(86), 1.0), "45°", 86)], segs=[], sy=1, names=None))
P = {"A": O, "B": mul(deg(30), 10)}; h_ = 5; q = math.sqrt(36 - 25); bx0 = P["B"][0]; P["C"] = (bx0 + q, 0); P["D"] = (bx0 - q, 0)
keep(draw("p-ssa", "AB = 10 with the angle 30 degrees at A; the circle with radius 6 around B meets the other side of the angle at two points, C and D", "Two triangles fit: the third vertex can be $C$ or $D$.", P, given="BAC", key="BC BD", curves=[(arcp(P["B"], 6, 215, 325), "aux")], lens="AB=10; B-C=6; B-D=6", ang="A:CB", rad=48, text=[(mul(deg(14), 1.75), "30°")], at={"D": -90, "C": -60, "A": 180, "B": 90}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_19.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
