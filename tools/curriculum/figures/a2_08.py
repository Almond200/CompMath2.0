#!/usr/bin/env python3
"""Figures for algebra-2/A2.8 (Composite and Inverse Functions): function graphs drawn with figlib from
exact formulas. Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.08-figures.js.

usage: python3 tools/curriculum/figures/a2_08.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.8"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.08-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def sample(fn, a, b, n=160): return [(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)]
def axes(f, x0, x1, y0, y1, ox=0.0, oy=0.0):
    f.seg((x0, oy), (x1, oy)); f.seg((ox, y0), (ox, y1))
    f.tag((x1, oy), "x", at=-60); f.tag((ox, y1), "y", at=180)

# The restricted branch: x^2 - 4x + 1 fails the horizontal line test; the half x >= 2 passes it.
F = lambda x: x * x - 4 * x + 1
assert close(F(1), -2) and close(F(3), -2) and close(F(2), -3)
f = Fig("branch", "The parabola y = x^2 - 4x + 1 with a horizontal line meeting it twice; the half to the right of the vertex is highlighted",
        "The line $y=-2$ meets the parabola at $x=1$ and $x=3$, so the whole parabola has no inverse. The half $x\\ge2$ (solid) meets every horizontal line at most once.",
        (-1.4, 5.6, -4.2, 5.4), width=380)
axes(f, -1.2, 5.4, -3.9, 5.2)
f.curve(sample(F, -0.7, 2.0), "aux"); f.curve(sample(F, 2.0, 4.7), "key")
f.seg((-1.0, -2), (5.0, -2), "aux"); f.dot((1, -2)); f.dot((3, -2)); f.dot((2, -3))
f.tag((5.0, -2), "y = −2", at=0)
keep(f)

# A function and its inverse: 2^x and log2(x), reflected in y = x; (1, 2) and (2, 1) mirror each other.
f = Fig("reflection", "The graphs of y = 2^x and y = log base 2 of x, mirror images in the line y = x, with the points (1, 2) and (2, 1) joined",
        "$y=2^x$ and its inverse $y=\\log_2x$ are mirror images in $y=x$ (dashed). The point $P=(1,2)$ on the first matches $P'=(2,1)$ on the second.",
        (-3.4, 4.6, -3.4, 4.6), width=380)
axes(f, -3.2, 4.4, -3.2, 4.4)
f.seg((-3.0, -3.0), (4.3, 4.3), "aux")
up = sample(lambda x: 2 ** x, -3.2, 2.1)
f.curve(up, "key"); f.curve([(y, x) for x, y in up], "key2")
f.seg((1, 2), (2, 1), "aux"); f.point((1, 2), "P", at=150); f.point((2, 1), "P′", at=-30)
assert close(math.log2(2), 1)
f.tag((1.75, 3.36), "2ˣ", at=180); f.tag((3.6, 1.85), "log₂x", at=-90)
keep(f)

# Where a function meets its inverse: increasing (on y = x only) against decreasing (off the line too).
G = lambda x: x ** 3 + x - 1
assert close(G(1), 1)
f = Fig("meet", "Left: the increasing function x^3 + x - 1 and its inverse meet once, on the line y = x. Right: the decreasing function -x^3 and its inverse meet three times, twice off the line",
        "Left: $x^3+x-1$ and its inverse meet only at $(1,1)$, on $y=x$. Right: $-x^3$ and its inverse $-\\sqrt[3]x$ also meet at $(1,-1)$ and $(-1,1)$.",
        (-2.4, 8.6, -2.4, 2.4), width=520)
axes(f, -2.2, 2.2, -2.2, 2.2)
f.seg((-2.0, -2.0), (2.0, 2.0), "aux")
g = [(x, G(x)) for x in [i / 200 for i in range(-260, 281)] if -2.2 <= G(x) <= 2.2]
f.curve(g, "key"); f.curve([(y, x) for x, y in g], "key2"); f.dot((1, 1))
ox = 6.2
f.seg((ox - 2.2, 0), (ox + 2.2, 0)); f.seg((ox, -2.2), (ox, 2.2)); f.seg((ox - 2.0, -2.0), (ox + 2.0, 2.0), "aux")
h = [(x, -x ** 3) for x in [i / 200 for i in range(-260, 261)] if abs(x ** 3) <= 2.2]
f.curve([(ox + x, y) for x, y in h], "key"); f.curve([(ox + y, x) for x, y in h], "key2")
for (a, b) in ((1, -1), (-1, 1), (0, 0)):
    assert close(-a ** 3, b) and close(-(abs(b) ** (1 / 3)) * (1 if b >= 0 else -1), a)
    f.dot((ox + a, b))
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
h = lambda x: 2 + 5 / (x - 2); assert near(h(h(3)), 3)
keep(plot("r-graph-sym", "The hyperbola y = (2x+1)/(x-2) and the line y = x; the graph is symmetric about the line", "The case $k=1$. The graph is symmetric about $y=x$.", (-6, 9, -6, 9), (h, -6, 1.9, "key"), (h, 2.1, 9, "key"), (lambda x: x, "key2"), segs=[((2, -6), (2, 9), "aux"), ((-6, 2), (9, 2), "aux")], pts={(3, 7): ("(3, 7)", 0), (7, 3): ("(7, 3)", 60)}, sy=1))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_08.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
