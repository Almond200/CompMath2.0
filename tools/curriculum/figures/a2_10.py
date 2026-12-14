#!/usr/bin/env python3
"""Figures for algebra-2/A2.10 (Recursive Sequences): drawn with figlib from exact values.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.10-figures.js.

usage: python3 tools/curriculum/figures/a2_10.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.10"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.10-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def sample(F, x0, x1, n=160): return [(x0 + (x1 - x0) * i / n, F(x0 + (x1 - x0) * i / n)) for i in range(n + 1)]

# The cobweb of x_{n+1} = sqrt(2 + x_n) from x_1 = sqrt(2): up to the curve, across to y = x, climbing to (2, 2).
G = lambda x: math.sqrt(2 + x)
xs = [math.sqrt(2)]
for _ in range(5): xs.append(G(xs[-1]))
assert all(xs[i] < xs[i + 1] < 2 for i in range(5)) and close(G(2), 2)
assert all(G(x) > x for x in (0.1 * k for k in range(20)))   # below 2 the curve lies above the line
f = Fig("cobweb", "A close-up of the square from 1.3 to 2.1: the curve y = square root of (2 + x) and the line y = x meet at (2, 2), and a staircase from x1 = square root of 2 climbs toward the meeting point",
        "A close-up of the square $1.3\\le x,y\\le2.1$. The staircase starts at $x_1=\\sqrt2$, goes up to the curve $y=\\sqrt{2+x}$ and across to the line $y=x$; each corner on the line is the next term. Below $2$ the curve lies above the line, so the terms increase, and they never pass $2$, where the two graphs meet.",
        (1.22, 2.2, 1.2, 2.2), width=380)
lo, hi = 1.3, 2.12
f.seg((lo, lo), (hi, lo)); f.seg((lo, lo), (lo, hi))
f.tag((hi, lo), "x", at=-60); f.tag((lo, hi), "y", at=180)
f.seg((lo, lo), (hi, hi), "aux")
f.curve(sample(G, lo, hi), "key")
px, py = f.X((1.56, 2.06)); f.free(px, py, "y = √(2 + x)", LENGTH_SIZE)
px, py = f.X((1.70, 1.57)); f.free(px, py, "y = x", LENGTH_SIZE)
f.seg((xs[0], lo), (xs[0], xs[1]), "key2")
for i in range(4):
    f.seg((xs[i], xs[i + 1]), (xs[i + 1], xs[i + 1]), "key2")
    f.seg((xs[i + 1], xs[i + 1]), (xs[i + 1], xs[i + 2]), "key2")
for xv in (xs[1], xs[2]): f.seg((xv, lo), (xv, xv), "aux")
f.seg((2, lo), (2, 2), "aux")
for xv in (xs[0], xs[1], xs[2]): f.dot((xv, lo))
f.dot((2, 2))
f.tag((xs[0], lo), "x₁", at=-90); f.tag((xs[1], lo), "x₂", at=-90); f.tag((2.02, lo), "2", at=-60)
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
RN = 0.42                                                # radius of a state's circle
def node(f, p, text):
    f.circle(p, RN); x, y = f.X(p); f.free(x, y + POINT_SIZE * 0.32, text, POINT_SIZE, italic=True)
def edge(f, a, b, bend=0.0, role="key"):
    u = unit(sub(b, a)); off = mul(perp(u), bend)
    f.arrow(add(add(a, mul(u, RN + 0.06)), off), add(sub(b, mul(u, RN + 0.06)), off), role, head=9)

# bug-states (2003 AIME II 13): at the start S, or at one of the other two vertices O.
from fractions import Fraction as Fq
P = Fq(1)
for _ in range(10): P = Fq(1, 2) * (1 - P)                # S -> O with probability 1; O -> S, O -> O with 1/2 each
assert P == Fq(171, 512)
A, B = (0.0, 0.0), (3.0, 0.0)
f = Fig("bug-states", "Two circles labeled S and O. An arrow labeled 1 goes from S to O, an arrow labeled 1/2 goes from O back to S, and a loop labeled 1/2 sits on O",
        "The two states: $S$, the bug is at its starting vertex, and $O$, it is at one of the other two. From $S$ it always moves to $O$; from $O$ it moves to $S$ or to the third vertex, still in $O$, with probability $\\frac12$ each.",
        (-0.9, 3.9, -1.0, 1.7), width=300)
node(f, A, "S"); node(f, B, "O")
edge(f, A, B, bend=0.16); tx(f, (1.5, 0.42), "1")
edge(f, B, A, bend=0.16); tx(f, (1.5, -0.56), "1/2")
c = add(B, (0, RN + 0.24))
pts = [add(c, mul(deg(-40 + 260 * k / 40), 0.3)) for k in range(41)]
f.curve(pts, "key"); f.arrow(pts[-3], pts[-1], "key", head=9)
tx(f, add(B, (0, RN + 0.82)), "1/2")
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_10.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
