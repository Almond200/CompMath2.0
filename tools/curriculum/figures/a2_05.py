#!/usr/bin/env python3
"""Figures for algebra-2/A2.5 (Odd, Even and Periodic Functions): drawn with figlib from exact formulas.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.05-figures.js.

usage: python3 tools/curriculum/figures/a2_05.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.5"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.05-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]

# 1. An even and an odd function, each with a point and its partner.
ev = lambda x: (x * x - 2) ** 2 / 2 - 1
od = lambda x: x ** 3 / 2 - 1.5 * x
for x in samples(-2.2, 2.2, 40):
    assert close(ev(-x), ev(x)) and close(od(-x), -od(x))
D = 3.7                                                  # half the distance between the two panels
f = Fig("parity", "Two graphs side by side. On the left, an even function: a W-shaped curve symmetric in the y-axis, with the points P = (2, 1) and P' = (-2, 1) marked and joined by a dashed horizontal segment. On the right, an odd function: an S-shaped curve symmetric about the origin, with the points Q = (2, 1) and Q' = (-2, -1) marked and joined by a dashed segment through the origin",
        "Left: an even function. With $P=(x,y)$ on the graph, so is $P'=(-x,y)$: the graph is symmetric in the $y$-axis. Right: an odd function. With $Q=(x,y)$ on the graph, so is $Q'=(-x,-y)$: the graph is symmetric about the origin. Dashed: each point joined to its partner.",
        (-D - 3.2, D + 3.2, -2.8, 3.6), width=440)
for c, fn, role in ((-D, ev, "key"), (D, od, "key2")):
    f.arrow((c - 2.5, 0), (c + 2.5, 0)); f.arrow((c, -2.3), (c, 3.2))
    xs = samples(-2.15, 2.15) if fn is ev else samples(-2.3, 2.3)
    f.curve([(c + x, fn(x)) for x in xs], role)
    p, q = (c + 2, fn(2)), (c - 2, fn(-2))
    f.seg(p, q, "aux"); f.dot(p); f.dot(q)
assert close(ev(2), 1) and close(od(2), 1) and close(od(-2), -1)
f.tag((-D + 2, 1), "P", at=60); f.tag((-D - 2, 1), "P′", at=120)
f.tag((D + 2, 1), "Q", at=0); f.tag((D - 2, -1), "Q′", at=180)
keep(f)

# 2. The centre of the cubic x^3 - 6x^2 + 9x - 1 and a symmetric pair of points.
cu = lambda x: x ** 3 - 6 * x * x + 9 * x - 1
for t in samples(-2.5, 2.5, 50):
    assert close(cu(2 + t) + cu(2 - t), 2) and close(cu(2 + t), t ** 3 - 3 * t + 1)
VS = 0.55                                                # vertical scale
P = lambda x, y: (x, VS * y)
f = Fig("cubic", "The graph of y = x cubed minus 6x squared plus 9x minus 1, rising, then falling, then rising again. Its centre C = (2, 1) is marked, and the points A and B at x = 0 and x = 4 are joined by a dashed segment whose midpoint is the centre",
        "The graph of $f(x)=x^3-6x^2+9x-1$ (vertical scale compressed) is symmetric about its centre $C=(2,1)$. The points $A$ and $B$ at $x=2-t$ and $x=2+t$ (here $t=2$) are mirror images through $C$, and $f(2-t)+f(2+t)=2$.",
        (-0.9, 4.9, -2.6, 3.8), width=400)
f.arrow((-0.7, 0), (4.7, 0)); f.arrow((0, -2.5), (0, 3.6))
f.curve([P(x, cu(x)) for x in samples(-0.25, 4.25)], "key")
A, B = P(0, cu(0)), P(4, cu(4))
f.seg(A, B, "aux"); f.dot(A); f.dot(B); f.dot(P(2, 1))
f.tag(P(2, 1), "C", at=60)
f.tag(A, "A", at=180); f.tag(B, "B", at=0)
for k in (1, 2, 3, 4):                                   # below the axis where the curve is above it, and vice versa
    f.seg((k, -0.07), (k, 0.07)); text_at(f, (k, -0.42 if VS * cu(k) > 0 else 0.25), str(k))
keep(f)

# 3. 1984 AIME 12: two axes, x = 2 and x = 7, and the forced roots.
roots = [x for x in range(-8, 19) if x % 10 in (0, 4)]
for r in roots:                                          # each reflection maps the set of roots to itself
    assert (4 - r) % 10 in (0, 4) and (14 - r) % 10 in (0, 4)
f = Fig("axes", "A number line from -7 to 17 with dots at the roots -6, 0, 4, 10 and 14, and dashed vertical lines at x = -3, 2, 7 and 12, the mirror lines; each pair of roots is placed symmetrically about one of the lines",
        "The axes $x=2$ and $x=7$ (dashed) and their images $x=-3$ and $x=12$ under the period $10$. The root $0$ reflects to $4$ in $x=2$, and $4$ reflects to $10$ in $x=7$: the roots are the numbers congruent to $0$ or $4$ modulo $10$.",
        (-7.6, 17.6, -1.6, 1.8), width=440)
f.arrow((-7.4, 0), (17.4, 0))
for a in (-3, 2, 7, 12):
    f.seg((a, -1.0), (a, 0.95), "aux")
for r in roots:
    if -7 <= r <= 17: f.dot((r, 0))
for r in (-6, 0, 4, 10, 14):
    text_at(f, (r, -0.75), str(r).replace("-", "−"))
for a in (2, 7):
    text_at(f, (a, 1.4), f"x = {a}", italic=False)
keep(f)

# 4. 2017 Utah State Senior 21: the odd function with f(x+2) = -f(x) and f(x) = 2x on [0, 1].
def zz(x):
    u = (x + 1) % 4 - 1                                  # reduce to [-1, 3)
    return 2 * u if u <= 1 else 2 * (2 - u)
for x in samples(-5, 7, 240):
    assert close(zz(x + 2), -zz(x)) and close(zz(-x), -zz(x)) and close(zz(1 + x), zz(1 - x))
    if 0 <= x <= 1: assert close(zz(x), 2 * x)
f = Fig("zigzag", "A zigzag graph made of straight segments between the points (-3, 2), (-1, -2), (1, 2), (3, -2) and (5, 2), with a dashed vertical line at x = 1 and the given piece from (0, 0) to (1, 2) drawn heavier",
        "The odd function with $f(x+2)=-f(x)$ and $f(x)=2x$ on $[0,1]$ (heavier). It has period $4$ and the axis $x=1$ (dashed); on $[1,2]$, $f(x)=2(2-x)$.",
        (-4.4, 6.4, -2.9, 3.0), width=440)
f.arrow((-4.2, 0), (6.2, 0)); f.arrow((0, -2.7), (0, 2.8))
f.seg((1, -2.4), (1, 2.5), "aux")
f.curve([(x, zz(x)) for x in [-4, -3, -1, 1, 3, 5, 6]])
f.curve([(0, 0), (1, 2)], "key")
for k in (-3, -1, 1, 3, 5):
    f.dot((k, zz(k)))
for k in (-2, 2, 4):                                     # beside the crossing, on the side away from the line
    f.seg((k, -0.1), (k, 0.1)); side = -0.4 if zz(k + 0.1) < 0 else 0.4
    text_at(f, (k + side, -0.55), str(k).replace("-", "−"))
f.tag((1, 2), "(1, 2)", at=0); f.tag((3, -2), "(3, −2)", at=0)
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_05.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print("written:", ", ".join(FIGS))
