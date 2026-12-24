#!/usr/bin/env python3
"""Figures for algebra-2/A2.14 (Rational Functions, Partial Fractions and Asymptotic Behavior): drawn with figlib
from exact formulas. Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.14-figures.js.

usage: python3 tools/curriculum/figures/a2_14.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.14"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.14-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]

# f(x) = (x^3 - 2x - 1)/(x^2 - x - 2) = (x + 1)(x^2 - x - 1)/((x + 1)(x - 2)) = x + 1 + 1/(x - 2) for x != -1, 2.
# A hole at (-1, -1/3), a pole at x = 2, the slant asymptote y = x + 1 (below it on the left, above it on the right),
# a local high point (1, 1) on the left branch and a low point (3, 5) on the right branch.
F = lambda x: (x ** 3 - 2 * x - 1) / (x ** 2 - x - 2)
g = lambda x: x + 1 + 1 / (x - 2)
for xv in (-3.7, -0.5, 0, 0.7, 1.9, 2.1, 3, 5.5):
    assert close(F(xv), g(xv))
assert close(g(-1), -1 / 3) and close(g(1), 1) and close(g(3), 5)
assert all(g(x) <= 1 + 1e-12 for x in samples(-4, 1.99)) and all(g(x) >= 5 - 1e-12 for x in samples(2.01, 7))
assert all(g(x) < x + 1 for x in samples(-4, 1.99)) and all(g(x) > x + 1 for x in samples(2.01, 7))
for r in ((1 + math.sqrt(5)) / 2, (1 - math.sqrt(5)) / 2): assert close(g(r), 0)
YLO, YHI = -4.0, 8.0
xl = (-3 + math.sqrt(45)) / 2            # g = -4 on the left branch
xr1, xr2 = (9 - math.sqrt(21)) / 2, (9 + math.sqrt(21)) / 2   # g = 8 on the right branch
assert close(g(xl), YLO) and close(g(xr1), YHI) and close(g(xr2), YHI)
f = Fig("sketch", "The graph of y = (x^3 - 2x - 1)/(x^2 - x - 2). A dashed vertical line x = 2 and a dashed slanting line y = x + 1 are its asymptotes. The left branch rises from the lower left just below the slanting line, has an open circle at (-1, -1/3), crosses the x-axis twice, reaches a high point at (1, 1) and falls steeply along the left of x = 2. The right branch comes down steeply on the right of x = 2, reaches a low point at (3, 5) and rises along the slanting line, above it",
        "The graph of $f(x)=\\dfrac{x^3-2x-1}{x^2-x-2}=x+1+\\dfrac1{x-2}$ ($x\\ne-1,2$). Dashed: the asymptotes $x=2$ and $y=x+1$. The open circle is the hole at $\\left(-1,-\\tfrac13\\right)$. Dots: the high point $(1,1)$ of the left branch and the low point $(3,5)$ of the right branch.",
        (-4.4, 7.4, -4.6, 8.6), width=380)
f.arrow((-4.3, 0), (7.25, 0)); f.arrow((0, -4.5), (0, 8.45))
f.tag((7.25, 0), "x", at=-60); f.tag((0, 8.45), "y", at=180)
f.seg((2, YLO - 0.3), (2, YHI + 0.3), "aux"); f.seg((-4.2, -3.2), (7.1, 8.1), "aux")
HOLE, HR = (-1, -1 / 3), 0.13
left = [(x, g(x)) for x in samples(-4.0, xl)]
f.curve([p for p in left if p[0] <= HOLE[0] - HR], "key"); f.curve([p for p in left if p[0] >= HOLE[0] + HR], "key")
f.circle(HOLE, HR, "key")
f.curve([(x, g(x)) for x in samples(xr1, xr2)], "key")
f.dot((1, 1)); f.dot((3, 5))
f.tag((2, YLO - 0.3), "x = 2", at=-90); f.tag((7.1, 8.1), "y = x + 1", at=0)
keep(f)

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems ----
def tx(f, p, text, size=LENGTH_SIZE, italic=False):
    """Fixed text centered at the figure point p."""
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def smp(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]
def neg(v): return (f"{v:g}").replace("-", "−")
def gaxes(f, x0, x1, y0, y1, xt=(), yt=(), S=lambda x, y: (x, y), xabove=(), yright=()):
    """Coordinate axes as arrows, with small ticks and upright tick labels: below the x-axis and left of the
    y-axis, or above (the values in xabove) and right (values in yright)."""
    f.arrow(S(x0, 0), S(x1, 0)); f.arrow(S(0, y0), S(0, y1))
    for v in xt:
        p = S(v, 0); px, py = f.X(p); q = 4 / f.s
        f.seg((p[0], p[1] - q), (p[0], p[1] + q))
        f.free(px, py - 8 if v in xabove else py + 20, neg(v), 16)
    for v in yt:
        p = S(0, v); px, py = f.X(p); q = 4 / f.s
        f.seg((p[0] - q, p[1]), (p[0] + q, p[1]))
        f.free(px + (14 if v in yright else -14), py + 5.5, neg(v), 16)

# solution-set (2021 SMT General 16): 1/x - |1/(x-1)| > 1/(x-2) exactly on (0, 2 - sqrt 2) and (sqrt 2, 2).
s2 = math.sqrt(2)
holds = lambda x: 1 / x - abs(1 / (x - 1)) > 1 / (x - 2)
inside = lambda x: 0 < x < 2 - s2 or s2 < x < 2
for x in smp(-3, 5, 8000):
    if min(abs(x - c) for c in (0, 1, 2, 2 - s2, s2)) > 1e-6: assert holds(x) == inside(x)
f = Fig("solution-set", "A number line with the points 0, 2 minus root 2, 1, root 2 and 2 marked. The intervals from 0 to 2 minus root 2 and from root 2 to 2 are drawn heavier, with open rings at their ends; 0, 1 and 2 are excluded from the domain",
        "The solution set on the number line: $\\left(0,2-\\sqrt2\\right)$ and $\\left(\\sqrt2,2\\right)$ (heavier), each of length $2-\\sqrt2$.",
        (-0.9, 3.1, -0.6, 0.5), width=420)
def ring(p):
    """An open (hollow) point: a ring in the text color; the line stops at it."""
    x, y = f.X(p)
    f.parts.append(f'<circle cx="{f.f(x)}" cy="{f.f(y)}" r="4.2" fill="none" stroke="currentColor" stroke-width="1.5"/>')
    f.dots.append((x, y, 4.2))
cuts = [-0.8, 0, 2 - s2, 1, s2, 2, 3.0]
g = 4.2 / f.s
for i, (a, b) in enumerate(zip(cuts, cuts[1:])):
    role = "key" if i in (1, 4) else "given"
    lo, hi = a + (g if i > 0 else 0), b - (g if i < len(cuts) - 2 else 0)
    if i == len(cuts) - 2: f.arrow((lo, 0), (hi, 0))
    else: f.seg((lo, 0), (hi, 0), role)
for c in cuts[1:-1]: ring((c, 0))
for c, t in ((0, "0"), (2 - s2, "2 − √2"), (1, "1"), (s2, "√2"), (2, "2")): tx(f, (c, -0.26), t, 16)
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
c1 = lambda x: (2 * x * x + 3 * x) / (x * x + 1)
keep(plot("c-cross", "The graph of (2x^2+3x)/(x^2+1) with the asymptote y = 2, which it crosses at x = 2/3", "The graph crosses its asymptote $y=2$ at $x=\\frac23$.", (-7, 7, -1, 3.4), (c1, "key"), segs=[((-7, 2), (7, 2), "key2")], pts={(2 / 3, 2): ("(2/3, 2)", -35)}, tags=[((-4.5, 2), "y = 2", 90)], sy=1.8))
f2 = lambda x: 2 * x + 1 + 5 / (x - 2); assert near(f2(3), 12) and near(f2(1), 2 - 3 + 3 - 4)
keep(plot("pp-asym", "The graph of (2x^2-3x+3)/(x-2) with the asymptotes x = 2 and y = 2x + 1; it passes through (3, 12)", "The asymptotes $x=2$ and $y=2x+1$, and the point $(3,12)$.", (-6, 14, -14, 30), (f2, -6, 1.95, "key"), (f2, 2.05, 14, "key"), (lambda x: 2 * x + 1, "key2"), segs=[((2, -14), (2, 24), "key2")], pts={(3, 12): None}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_14.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
