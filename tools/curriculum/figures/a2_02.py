#!/usr/bin/env python3
"""Figures for algebra-2/A2.2 (Power and Exponential Functions): graphs drawn with figlib from exact
formulas. Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.02-figures.js.

usage: python3 tools/curriculum/figures/a2_02.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.2"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.02-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def sample(fn, a, b, n=200): return [(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)]
def axes(f, x0, x1, y0, y1, ox=0.0, oy=0.0):
    f.seg((x0, oy), (x1, oy)); f.seg((ox, y0), (ox, y1))
    f.tag((x1, oy), "x", at=-60); f.tag((ox, y1), "y", at=180)
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)

# Four power functions on x > 0, all through (1, 1); right of 1 the larger exponent is higher, left of 1 lower.
f = Fig("powers", "Graphs of y = x squared, y = x, y = square root of x and y = 1/x for positive x, all passing through the point (1, 1)",
        "$y=x^2$, $y=x$, $y=\\sqrt x$ and $y=\\dfrac1x$ for $x>0$. All pass through $(1,1)$. For $x>1$ the larger exponent gives the higher graph; for $0<x<1$ the order is reversed.",
        (-0.5, 4.3, -0.5, 4.3), width=380)
axes(f, -0.3, 4.1, -0.3, 4.1)
f.curve(sample(lambda x: x * x, 0, 2.0), "key")
f.curve(sample(lambda x: x, 0, 3.9), "given")
f.curve(sample(math.sqrt, 0, 3.9, 400), "key2")
f.curve(sample(lambda x: 1 / x, 0.25, 3.9), "aux")
f.dot((1, 1))
f.tag((2.0, 4.0), "x²", at=0); f.tag((3.9, 3.9), "x", at=-45); f.tag((3.9, math.sqrt(3.9)), "√x", at=-60); f.tag((3.9, 1 / 3.9), "1/x", at=90)
for x in (0.3, 0.7, 1.5, 3.0):
    vals = [x ** 2, x, math.sqrt(x), 1 / x]
    assert vals[:3] == (sorted(vals[:3], reverse=True) if x > 1 else sorted(vals[:3]))
assert all(close(v, 1) for v in (1 ** 2, 1, math.sqrt(1), 1 / 1))
keep(f)

# Halving every 6 hours: (1/2)^(t/6) falls below 1/10 between t = 19 and t = 20. One unit across is 5 hours;
# the vertical scale is 4 units to 1.
Q = lambda t: 0.5 ** (t / 6)
assert Q(19) > 0.1 > Q(20) and 2 ** 19 < 10 ** 6 < 2 ** 20
f = Fig("decay", "The decreasing curve y = (1/2) to the power t/6 for t from 0 to 30 hours, with the horizontal line y = 1/10; the curve crosses the line between t = 19 and t = 20, and a dot marks t = 20",
        "The fraction left after $t$ hours, $\\left(\\tfrac12\\right)^{t/6}$ (solid), against the level $\\tfrac1{10}$ (dashed). The curve crosses it between $t=19$ and $t=20$; the dot marks $t=20$, the first whole hour below the level.",
        (-0.8, 6.6, -0.9, 4.6), width=420)
X = lambda t: t / 5; Y = lambda q: 4 * q
f.arrow((0, 0), (6.4, 0)); f.arrow((0, 0), (0, 4.4))
f.curve([(X(t), Y(Q(t))) for t in [30 * i / 300 for i in range(301)]], "key")
f.seg((0, Y(0.1)), (6.2, Y(0.1)), "aux")
for t in (6, 12, 18, 24, 30):
    f.seg((X(t), -0.08), (X(t), 0.08)); text_at(f, (X(t), -0.45), str(t))
text_at(f, (6.45, -0.45), "t", italic=True)
f.seg((-0.08, Y(1)), (0.08, Y(1))); text_at(f, (-0.4, Y(1)), "1")
f.seg((-0.08, Y(0.5)), (0.08, Y(0.5))); text_at(f, (-0.4, Y(0.5)), "½")
f.dot((X(20), Y(Q(20)))); f.seg((-0.08, Y(0.1)), (0.08, Y(0.1))); text_at(f, (-0.45, Y(0.1)), "0.1")
keep(f)

# Exponential graphs: 2^x and 3^x and their mirror images, all through (0, 1); right of 0 the larger base is higher.
f = Fig("exps", "Graphs of y = 2 to the x, y = 3 to the x, y = (1/2) to the x and y = (1/3) to the x, all passing through (0, 1)",
        "$y=2^x$ and $y=3^x$ (solid) and their mirror images $y=\\left(\\tfrac12\\right)^x$ and $y=\\left(\\tfrac13\\right)^x$ (dashed). All pass through $(0,1)$ and stay above the $x$-axis.",
        (-3.4, 3.0, -0.6, 4.6), width=420)
axes(f, -2.8, 2.8, -0.4, 4.4)
f.curve(sample(lambda x: 2 ** x, -2.7, 2.08), "key"); f.curve(sample(lambda x: 3 ** x, -2.7, 1.33), "key2")
f.curve(sample(lambda x: 2 ** -x, -2.08, 2.7), "aux"); f.curve(sample(lambda x: 3 ** -x, -1.33, 2.7), "aux")
f.dot((0, 1))
f.tag((2.0, 4.0), "2ˣ", at=0); f.tag((1.33, 3 ** 1.33), "3ˣ", at=80)
f.tag((-2.0, 4.0), "(1/2)ˣ", at=180); f.tag((-1.33, 3 ** 1.33), "(1/3)ˣ", at=100)
for x in (0.5, 1.0, 2.0):
    assert 3 ** x > 2 ** x and 3 ** -x < 2 ** -x and close(2 ** -x, (1 / 2) ** x)
keep(f)

# 2017 UMD 24: f(x) = 4^x / (4^x + 2) is symmetric about (1/2, 1/2): f(x) + f(1 - x) = 1.
F = lambda x: 4 ** x / (4 ** x + 2)
for x in (-1.3, 0.1, 0.25, 2.2):
    assert close(F(x) + F(1 - x), 1)
assert close(F(0.5), 0.5)
S = 3.0  # vertical scale
f = Fig("sym", "The increasing S-shaped curve y = 4^x/(4^x + 2) between the lines y = 0 and y = 1, with the points at x = −0.8 and x = 1.8 joined through the centre (1/2, 1/2)",
        "$f(x)=\\dfrac{4^x}{4^x+2}$ rises from $0$ towards $1$ (dashed). Its graph is symmetric about $\\left(\\tfrac12,\\tfrac12\\right)$: the values at $x$ and $1-x$ add up to $1$. Vertical scale tripled.",
        (-2.7, 3.7, -0.7, 3.6), width=420)
axes(f, -2.5, 3.5, -0.4, 3.4)
f.seg((-2.4, S), (3.4, S), "aux")
f.curve([(x, S * F(x)) for x in [-2.4 + 5.8 * i / 300 for i in range(301)]], "key")
a, b = (0.1 - 0.9, S * F(-0.8)), (1.8, S * F(1.8))
f.seg(a, b, "aux"); f.dot(a); f.dot(b); f.dot((0.5, S * 0.5))
assert close((a[1] + b[1]) / 2, S * 0.5) and close((a[0] + b[0]) / 2, 0.5)
f.tag((0.5, S * 0.5), "(½, ½)", at=-30); text_at(f, (-0.3, S + 0.3), "1")
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_02.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print("written:", ", ".join(FIGS))
