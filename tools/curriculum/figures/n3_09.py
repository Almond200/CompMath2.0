#!/usr/bin/env python3
"""Figures for number-theory-3/N3.9 (Advanced Integer Extremes, Floors and Mixed Number Theory):
layers  - the lattice points with 1 <= x <= 8 and 1 <= y <= 3x/4 under the line y = 3x/4, with the
          two points on the line, (4, 3) and (8, 6), ringed;
squares - the unit squares under 9x + 223y = 2007 in the first quadrant, row by row (the horizontal
          axis is compressed tenfold), with the count of each row;
grid    - the 300 points of {1..30}^2 on or below y = 2x/3, inside the outline of the full grid.
Each figure asserts what it shows. Output: js/data/curriculum/number-theory-3/n3.09-figures.js.

usage: python3 tools/curriculum/figures/n3_09.py [--check]
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-3/N3.9"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-3/n3.09-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# ---- layers: points under y = 3x/4 ----
pts = [(x, y) for x in range(1, 9) for y in range(1, 7) if 4 * y <= 3 * x]
on = [(x, y) for x, y in pts if 4 * y == 3 * x]
assert len(pts) == 24 and on == [(4, 3), (8, 6)]
assert sum(3 * x // 4 for x in range(1, 9)) == 24 == sum(8 - (-(-4 * y // 3)) + 1 for y in range(1, 7))
f = Fig("layers", "Axes with x from 0 to 8 and y from 0 to 6, and the line y equals three quarters x from the origin. Dots mark the 24 lattice points with x from 1 to 8 and y at least 1 on or below the line: none in column 1, then 1, 2, 3, 3, 4, 5 and 6 dots in columns 2 to 8. The two dots on the line, (4, 3) and (8, 6), are ringed in orange",
        "The $24$ lattice points with $1\\le x\\le8$ and $1\\le y\\le\\frac{3x}4$. Column $x$ holds $\\left\\lfloor\\frac{3x}4\\right\\rfloor$ of them, and row $y$ holds $9-\\left\\lceil\\frac{4y}3\\right\\rceil$. The line, in the book's colour, passes through the two points ringed in orange, which a strict inequality would remove.",
        (-0.8, 9.0, -1.0, 7.0), width=380)
f.seg((0, 0), (8.6, 0)); f.seg((0, 0), (0, 6.6))
f.seg((0, 0), (8.6, 8.6 * 0.75), "key")
for x, y in pts: f.dot((x, y), 3.2)
for p in on: f.circle(p, 0.3, "key2")
for x in range(1, 9):
    X, Y = f.X((x, -0.45)); f.free(X, Y + 6, str(x), size=15)
for y in range(1, 7):
    X, Y = f.X((-0.45, y)); f.free(X, Y + 5, str(y), size=15)
keep(f)

# ---- squares: under 9x + 223y = 2007 ----
rows = [(2007 - 223 * (y + 1)) // 9 for y in range(9)]
brute = [sum(1 for x in range(224) if 9 * (x + 1) + 223 * (y + 1) <= 2007) for y in range(9)]
assert rows == brute == [198, 173, 148, 123, 99, 74, 49, 24, 0] and sum(rows) == 888
S, T = 0.1, 2.0                                                       # compress x tenfold, stretch y twice
f = Fig("squares", "A sketch with the horizontal axis compressed tenfold. The line 9x plus 223y equals 2007 runs from (0, 9) down to (223, 0). Under it, eight shaded rows of unit squares, from the bottom: 198, 173, 148, 123, 99, 74, 49 and 24 squares, each row ending just short of the line; the ninth row has none",
        "The unit squares under $9x+223y=2007$, row by row, with the horizontal axis compressed tenfold. Row $y$ (from $0$) holds $\\left\\lfloor\\frac{2007-223(y+1)}9\\right\\rfloor$ squares, the largest $x+1$ whose corner $(x+1,y+1)$ is on or below the line. The rows add to $888$.",
        (-1.5, 25.0, -1.6, 19.5), width=440)
f.seg((0, 0), (24.0, 0)); f.seg((0, 0), (0, 19.0))
f.seg((0, 9 * T), (223 * S, 0), "key")
for y, n in enumerate(rows):
    if n == 0: continue
    f.poly([(0, y * T), (n * S, y * T), (n * S, (y + 1) * T), (0, (y + 1) * T)], "ff")
    f.seg((n * S, y * T), (n * S, (y + 1) * T), "aux"); f.seg((0, (y + 1) * T), (n * S, (y + 1) * T), "aux")
    X, Y = f.X((n * S / 2, (y + 0.5) * T)); f.free(X, Y + 5, str(n), size=14)
for v, t in ((9, "9"), (0, "0")):
    X, Y = f.X((-0.7, v * T)); f.free(X, Y + 5, t, size=14)
X, Y = f.X((223 * S, -0.8)); f.free(X, Y + 5, "223", size=14)
keep(f)

# ---- grid: 300 points on or below y = 2x/3 ----
below = [(x, y) for x in range(1, 31) for y in range(1, 31) if 3 * y <= 2 * x]
assert len(below) == 300 and sum(1 for x, y in below if 3 * y == 2 * x) == 10
f = Fig("grid", "A dashed square outline around the 30 by 30 grid of points from (1, 1) to (30, 30), and the line y equals two thirds x from the lower left, reaching height 20 at the right side. The 300 lattice points of the grid on or below the line are drawn as small dots, filling the triangle under the line",
        "The $300$ points of $\\{1,\\dots,30\\}^2$ on or below $y=\\frac{2x}3$ (the line in the book's colour); the dashed square outlines the whole grid. Ten of the points lie on the line.",
        (-1.5, 32.0, -1.5, 32.0), width=340)
f.seg((0.5, 0.5), (30.5, 0.5), "aux"); f.seg((30.5, 0.5), (30.5, 30.5), "aux"); f.seg((30.5, 30.5), (0.5, 30.5), "aux"); f.seg((0.5, 30.5), (0.5, 0.5), "aux")
f.seg((0.75, 0.5), (30.75, 20.5), "key")
for p in below: f.dot(p, 1.7)
for v in (1, 30):
    X, Y = f.X((v, -0.6)); f.free(X, Y + 5, str(v), size=14)
    X, Y = f.X((-0.7, v)); f.free(X, Y + 5, str(v), size=14)
keep(f)

js = ("// Generated by tools/curriculum/figures/n3_09.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
