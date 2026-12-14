#!/usr/bin/env python3
"""Figures for algebra-2/A2.13 (Advanced Polynomials and Symmetric Expressions): drawn with figlib from exact
formulas. Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.13-figures.js.

usage: python3 tools/curriculum/figures/a2_13.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.13"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.13-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]

# P(x) = (x + 2)(x - 1)^2(x - 3), drawn at a quarter of its height. It crosses the axis at the simple roots -2 and 3
# and touches it at the double root 1, where it is negative on both sides.
Pf = lambda x: (x + 2) * (x - 1) ** 2 * (x - 3)
assert close(Pf(-2), 0) and close(Pf(1), 0) and close(Pf(3), 0)
assert Pf(-2.1) > 0 and Pf(-1.9) < 0 and Pf(2.9) < 0 and Pf(3.1) > 0       # sign changes at the simple roots
assert Pf(0.9) < 0 and Pf(1.1) < 0                                          # no change at the double root
assert all(Pf(x) <= 0 for x in samples(-2, 3)) and Pf(-2.5) > 0 and Pf(3.5) > 0   # end behavior of x^4
VS = 0.25
P = lambda x, y: (x, VS * y)
f = Fig("mult", "The graph of y = (x + 2)(x - 1)^2(x - 3). It comes down from the upper left, crosses the x-axis at x = -2, stays below the axis while it rises to touch it at x = 1, falls again, and crosses the axis at x = 3 before rising to the upper right",
        "The graph of $P(x)=(x+2)(x-1)^2(x-3)$, drawn at a quarter of its height. At the simple roots $-2$ and $3$ it crosses the axis and $P$ changes sign; at the double root $1$ it touches the axis and $P$ is negative on both sides. Far to the left and right $P$ behaves like its leading term $x^4$ and is positive.",
        (-2.9, 3.9, -4.6, 2.4), width=400)
f.arrow((-2.7, 0), (3.75, 0)); f.arrow((0, -4.4), (0, 2.25))
f.tag((3.75, 0), "x", at=-60); f.tag((0, 2.25), "y", at=180)
f.curve([P(x, Pf(x)) for x in samples(-2.17, 3.3)], "key")
for r in (-2, 1, 3): f.dot((r, 0))
f.tag((-2, 0), "−2", at=225); f.tag((1, 0), "1", at=90); f.tag((3, 0), "3", at=135)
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

# signs (2023 AMC 10B 12): the sign of (x-1)(x-2)^2...(x-10)^10 on the eleven intervals.
def Psign(x):
    s = 1
    for k in range(1, 11): s *= (1 if x > k else -1) ** k
    return s
signs = [Psign(k + 0.5) for k in range(0, 11)]              # (-inf,1), (1,2), ..., (10,inf)
assert sum(1 for s in signs if s > 0) == 6
f = Fig("signs", "A number line with the roots 1 through 10 marked. Above each of the eleven intervals is its sign of P: from left to right minus, plus, plus, minus, minus, plus, plus, minus, minus, plus, plus. The six positive intervals are drawn heavier",
        "The sign of $P$ on each interval, read from the right: it changes across $1$, $3$, $5$, $7$, $9$ (odd multiplicity) and not across the even ones. The positive intervals are drawn heavier.",
        (-0.4, 11.6, -0.9, 0.9), width=440)
ends = [-0.2] + list(range(1, 11)) + [11.2]
for i, s in enumerate(signs):
    a, b = ends[i], ends[i + 1]
    f.seg((a, 0), (b, 0), "key" if s > 0 else "given")
    tx(f, ((a + b) / 2, 0.42), "+" if s > 0 else "−", POINT_SIZE)
f.arrow((11.0, 0), (11.4, 0))
for k in range(1, 11):
    f.dot((k, 0), r=3.4 if k % 2 else 2.6); tx(f, (k, -0.5), str(k), 16)
keep(f)

# touch-line (2010 AMC 12A 21): y = x^6 - 10x^5 + 29x^4 - 4x^3 - 76x^2 touches y = -32x - 64 at -1, 2, 4.
p6 = lambda x: x ** 6 - 10 * x ** 5 + 29 * x ** 4 - 4 * x ** 3 - 76 * x ** 2
ln = lambda x: -32 * x - 64
for x in smp(-2, 5, 70): assert close(p6(x) - ln(x), ((x + 1) * (x - 2) * (x - 4)) ** 2, 1e-6)
for x in (-1, 2, 4): assert close(p6(x), ln(x))
W6 = lambda x, y: (x, y / 45)
f = Fig("touch-line", "The graph of the sixth-degree polynomial y = x to the 6th minus 10 x to the 5th plus 29 x to the 4th minus 4 x cubed minus 76 x squared, and the falling line y = -32x - 64 below it. The graph lies above the line and touches it at three points, at x = -1, 2 and 4, rising in a hump between consecutive touching points",
        "The graph of $y=x^6-10x^5+29x^4-4x^3-76x^2$ and the line $y=-32x-64$ (heavier), vertical scale compressed. The graph touches the line at $x=-1$, $2$ and $4$ and is above it elsewhere: the difference has three double roots.",
        (-2.2, 5.4, -5.6, 1.9), width=420)
gaxes(f, -2.0, 5.2, -245, 80, xt=(-1, 2, 4), S=W6, xabove=(-1, 2, 4))
f.curve([W6(x, p6(x)) for x in smp(-1.75, 4.75, 600) if -250 <= p6(x) <= 75])
f.curve([W6(x, ln(x)) for x in (-1.9, 5.0)], "key")
for x in (-1, 2, 4): f.dot(W6(x, ln(x)))
keep(f)

# chords (2017 AMC 12B 23): f = x^2 + c(x-2)(x-3)(x-4) with c = -1/5; the chords AB, AC, BC meet it again at D, E, F.
cc = -0.2
fc = lambda x: x * x + cc * (x - 2) * (x - 3) * (x - 4)
A, B, C = (2, 4), (3, 9), (4, 16)
assert all(close(fc(p[0]), p[1]) for p in (A, B, C))
lines = {"D": (A, B), "E": (A, C), "F": (B, C)}
third = {}
for nm, (p, q) in lines.items():
    m = (q[1] - p[1]) / (q[0] - p[0]); xr = 9 - (p[0] + q[0])   # the roots of f - line add to 2 + 3 + 4 - 1/c = 14
    xr = 14 - p[0] - q[0]
    assert close(fc(xr), p[1] + m * (xr - p[0]))
    third[nm] = (xr, fc(xr))
assert close(sum(v[0] for v in third.values()), 24) and close(fc(0), 24 / 5)
K = lambda x, y: (x, y / 5)
f = Fig("chords", "The parabola y = x squared, dashed, and the graph of a cubic, drawn heavier, through the three points A = (2, 4), B = (3, 9) and C = (4, 16) of the parabola. The lines AB, AC and BC are extended to the right until they meet the cubic again at D, E and F, at x = 9, 8 and 7",
        "The cubic $f(x)=x^2+c(x-2)(x-3)(x-4)$ (heavier; here $c=-\\frac15$) and the parabola $y=x^2$ (dashed) share $A$, $B$, $C$. Each chord meets the cubic a third time, at $D$, $E$, $F$. Vertical scale compressed.",
        (-0.7, 10.4, -0.8, 9.6), width=440)
gaxes(f, -0.4, 10.2, -2, 47, xt=(2, 3, 4, 7, 8, 9), S=K)
f.curve([K(x, x * x) for x in smp(0, 6.6, 200)], "aux")
f.curve([K(x, fc(x)) for x in smp(0.3, 10.0, 400)], "key")
for nm, (p, q) in lines.items():
    f.seg(K(*p), K(*third[nm]), "key2")
for p, nm, a in ((A, "A", 300), (B, "B", 300), (C, "C", 160)): f.point(K(*p), nm, at=a)
for nm, a in (("D", 270), ("E", 90), ("F", 270)): f.point(K(*third[nm]), nm, at=a)
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_13.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
