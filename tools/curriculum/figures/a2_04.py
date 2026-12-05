#!/usr/bin/env python3
"""Figures for algebra-2/A2.4 (Logarithms II): drawn with figlib from exact formulas. Each figure asserts the
relation it illustrates. Output: js/data/curriculum/algebra-2/a2.04-figures.js.

usage: python3 tools/curriculum/figures/a2_04.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.4"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.04-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]

# 1. y = 2^x, y = log2 x and y = log_{1/2} x, with the mirror line y = x.
lg2 = lambda x: math.log2(x)
for u in (-2, -0.5, 0, 1, 2.2):                         # (u, 2^u) reflects to (2^u, u) on log2
    assert close(lg2(2 ** u), u)
for x in (0.3, 1, 2, 5.5):                              # log_{1/2} x = -log2 x
    assert close(math.log(x) / math.log(0.5), -lg2(x))
f = Fig("graphs", "Three curves and a dashed diagonal: the curve y = 2 to the x rising steeply, its mirror image y = log base 2 of x rising slowly to the right of the y-axis, and y = log base one half of x, the mirror image of the latter in the x-axis, falling; both logarithm curves pass through (1, 0)",
        "$y=\\log_2x$ (solid) is the reflection of $y=2^x$ (thin) in the line $y=x$ (dashed). $y=\\log_{1/2}x=-\\log_2x$ (second solid) is the reflection of $y=\\log_2x$ in the $x$-axis. Both logarithms pass through $(1,0)$; the dots $(1,2)$ and $(2,1)$ are a reflected pair.",
        (-3.2, 6.8, -3.4, 5.0), width=440)
f.arrow((-3.0, 0), (6.6, 0)); f.arrow((0, -3.2), (0, 4.8))
f.seg((-2.6, -2.6), (4.6, 4.6), "aux")
f.curve([(x, 2 ** x) for x in samples(-3.0, 2.2)])
f.curve([(x, lg2(x)) for x in samples(2 ** -3.0, 6.3)], "key")
f.curve([(x, -lg2(x)) for x in samples(2 ** -3.0, 6.3)], "key2")
f.dot((1, 0)); f.dot((2, 1)); f.dot((1, 2))
for k in (1, 2, 4):
    f.seg((k, -0.1), (k, 0.1)); text_at(f, (k, -0.55), str(k))
text_at(f, (6.5, -0.55), "x", italic=True)
f.tag((2.05, 2 ** 2.05), "2ˣ", at=180)
f.tag((6.3, lg2(6.3)), "log₂x", at=90)
f.tag((6.3, -lg2(6.3)), "log½x", at=-90)
keep(f)

# 2. 2016 AMC 12A 16: the four graphs and their five common points.
l3 = lambda x: math.log(x) / math.log(3)
CL = 2.6                                                # vertical clip
PTS = [(1, 0), (3, 1), (3, -1), (1 / 3, 1), (1 / 3, -1)]
F4 = [lambda x: l3(x), lambda x: -l3(x), lambda x: 1 / l3(x), lambda x: -1 / l3(x)]
for (px, py) in PTS:                                    # each point lies on at least two of the graphs
    on = 0
    for fn in F4:
        try: on += close(fn(px), py)
        except ZeroDivisionError: pass
    assert on >= 2
f = Fig("four", "The graphs of log base 3 of x, its negative, log base x of 3 and its negative, for positive x; the two logarithm curves cross at (1, 0), and the reciprocal curves, which have a vertical asymptote at x = 1, meet the other two at four points above and below x = 1/3 and x = 3",
        "The graphs of $\\log_3x$ and $\\log_{1/3}x=-\\log_3x$ (solid) and of $\\log_x3$ (thin) and $\\log_x\\tfrac13$ (dashed), with the scales stretched. They share five points: $(1,0)$, $(3,\\pm1)$ and $\\left(\\tfrac13,\\pm1\\right)$.",
        (-0.6, 11.6, -4.4, 4.4), width=440)
S, VS = 1.6, 1.5                                        # horizontal and vertical stretch
P = lambda x, y: (S * x, VS * y)
f.arrow((-0.4, 0), (11.2, 0)); f.arrow((0, -4.2), (0, 4.2))
lo, hi = 3 ** -CL, 6.5
f.curve([P(x, l3(x)) for x in samples(lo, hi)], "key")
f.curve([P(x, -l3(x)) for x in samples(lo, hi)], "key2")
left = [x for x in samples(0.02, 3 ** (-1 / CL), 300)]
right = [x for x in samples(3 ** (1 / CL), hi, 400)]
f.curve([P(x, 1 / l3(x)) for x in left]); f.curve([P(x, 1 / l3(x)) for x in right])
f.curve([P(x, -1 / l3(x)) for x in left], "aux"); f.curve([P(x, -1 / l3(x)) for x in right], "aux")
for (px, py) in PTS: f.dot(P(px, py))
for k in (1, 3):
    f.seg(P(k, -0.07), P(k, 0.07)); text_at(f, P(k, -0.45), str(k))
text_at(f, (11.1, -0.6), "x", italic=True)
f.tag(P(hi, l3(hi)), "log₃x", at=0); f.tag(P(hi, -l3(hi)), "−log₃x", at=0)
f.tag(P(hi, 1 / l3(hi)), "logₓ3", at=0); f.tag(P(hi, -1 / l3(hi)), "−logₓ3", at=0)
keep(f)

# 3. The arc a = -x^2 + 5x - 3 on 1 < x < 3, open at both ends, with two levels.
gq = lambda x: -x * x + 5 * x - 3
assert close(gq(1), 1) and close(gq(3), 3) and close(gq(2.5), 13 / 4)
roots = lambda a: [(5 - math.sqrt(25 - 4 * (3 + a))) / 2, (5 + math.sqrt(25 - 4 * (3 + a))) / 2]
A1, A2 = 2.0, 3.1
assert [r for r in roots(A1) if 1 < r < 3] == [roots(A1)[0]] and all(1 < r < 3 for r in roots(A2))
f = Fig("arc", "An arch of a parabola from the open point (1, 1) up to its top at (2.5, 3.25) and down to the open point (3, 3); a horizontal line at height 2 crosses it once, and a horizontal line at height 3.1 crosses it twice",
        "The arc $y=-x^2+5x-3$, $1<x<3$ (solid), open at both ends. The level $y=a$ (dashed) meets it once for $1<a\\le3$ (here $a=2$), twice for $3<a<\\tfrac{13}4$ (here $a=3.1$), and once at the top, $a=\\tfrac{13}4$.",
        (-0.4, 4.4, -0.6, 4.0), width=380)
f.arrow((-0.2, 0), (4.2, 0)); f.arrow((0, -0.3), (0, 3.9))
f.curve([(x, gq(x)) for x in samples(1.0, 3.0)], "key")
f.circle((1, 1), 0.06); f.circle((3, 3), 0.06)
f.dot((2.5, 13 / 4))
for a in (A1, A2):
    f.seg((0.0, a), (3.9, a), "aux")
    for r in roots(a):
        if 1 < r < 3: f.dot((r, a))
for k in (1, 2, 3):
    f.seg((k, -0.07), (k, 0.07)); text_at(f, (k, -0.38), str(k))
f.seg((-0.07, 1), (0.07, 1)); text_at(f, (-0.25, 1), "1")
f.seg((-0.07, 3), (0.07, 3)); text_at(f, (-0.25, 2.9), "3")
text_at(f, (4.1, A1 + 0.25), "a = 2")
text_at(f, (4.1, A2 + 0.25), "a = 3.1")
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_04.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print("written:", ", ".join(FIGS))
