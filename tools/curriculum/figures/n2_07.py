#!/usr/bin/env python3
"""Figures for number-theory-2/N2.7 (Sums of Squares and Integer Quadratic Forms).

- gnomon: x^2 - y^2 = (x - y)(x + y) for x = 7, y = 3. The 7 by 7 square loses its 3 by 3 corner; the
  L-shaped rest is cut into a 4 by 7 and a 4 by 3 rectangle, which lie end to end as a 4 by 10 rectangle.
- circle25: the twelve lattice points on x^2 + y^2 = 25.
- chords25: 2017 AMC 10A 17, the longest and shortest chords of irrational length between those points.
- ratpt: the line of slope t = 1/2 through A = (-1, 0) meets the unit circle again at the rational
  point P = (3/5, 4/5).
- ellipse28: the twelve integer points on x^2 + xy + y^2 = 28 (2009 PUMaC Division B NT 1).
- rect30: 2023 AMC 10A 17, the rectangle with BP = 16 and CQ = 9.
Output: js/data/curriculum/number-theory-2/n2.07-figures.js.

usage: python3 tools/curriculum/figures/n2_07.py [--check]
"""
import json, math, sys
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-2/N2.7"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-2/n2.07-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# ---- gnomon ----
x, y = 7, 3
assert x * x - y * y == (x - y) * (x + y) == 40
f = Fig("gnomon", "Left: a 7 by 7 square whose top right 3 by 3 corner is dashed and removed. The rest is cut into a 4 by 7 strip on the left, shaded in the first color, and a 4 by 3 block below the corner, shaded in the second color. Right: the two pieces placed end to end form a 4 by 10 rectangle",
        "$7^2-3^2=4\\cdot10$. Removing the $3\\times3$ corner (dashed) leaves a $4\\times7$ strip and a $4\\times3$ block, which lie end to end as a $4\\times10$ rectangle: $x^2-y^2=(x-y)(x+y)$.",
        (-1.5, 22.5, -2.0, 8.5), width=440)
f.poly([(0, 0), (4, 0), (4, 7), (0, 7)], "ff"); f.poly([(4, 0), (7, 0), (7, 4), (4, 4)], "ff2")
f.seg((0, 0), (7, 0)); f.seg((7, 0), (7, 4)); f.seg((7, 4), (4, 4)); f.seg((4, 4), (4, 7)); f.seg((4, 7), (0, 7)); f.seg((0, 7), (0, 0))
f.seg((4, 0), (4, 4))
f.seg((4, 7), (7, 7), "aux"); f.seg((7, 7), (7, 4), "aux")
f.length((0, 7), (0, 0), "7", side=-1); f.length((0, 0), (4, 0), "4", side=-1)
f.length((4, 0), (7, 0), "3", side=-1); f.length((7, 4), (7, 7), "3", side=-1)
X0 = 11
f.poly([(X0, 0), (X0 + 7, 0), (X0 + 7, 4), (X0, 4)], "ff"); f.poly([(X0 + 7, 0), (X0 + 10, 0), (X0 + 10, 4), (X0 + 7, 4)], "ff2")
f.seg((X0, 0), (X0 + 10, 0)); f.seg((X0 + 10, 0), (X0 + 10, 4)); f.seg((X0 + 10, 4), (X0, 4)); f.seg((X0, 4), (X0, 0))
f.seg((X0 + 7, 0), (X0 + 7, 4))
f.length((X0, 0), (X0 + 10, 0), "10", side=-1); f.length((X0 + 10, 0), (X0 + 10, 4), "4", side=1)
keep(f)

# ---- circle25 ----
P25 = [(a, b) for a in range(-5, 6) for b in range(-5, 6) if a * a + b * b == 25]
assert len(P25) == 12
def lattice_circle(name, title, caption):
    g = Fig(name, title, caption, (-6.6, 6.6, -6.6, 6.6), width=360)
    g.seg((-6.2, 0), (6.2, 0), "aux"); g.seg((0, -6.2), (0, 6.2), "aux")
    g.circle((0, 0), 5)
    return g
f = lattice_circle("circle25", "A circle of radius 5 centered at the origin, with dashed axes. Twelve dots mark the lattice points on it: (5, 0), (4, 3), (3, 4), (0, 5) and their reflections in the axes. The point (3, 4) is labeled",
                   "The twelve lattice points on $x^2+y^2=25$: $(\\pm5,0)$, $(0,\\pm5)$, $(\\pm3,\\pm4)$ and $(\\pm4,\\pm3)$.")
for p in P25: f.dot(p, r=4)
f.tag((3, 4), "(3, 4)", toward=(0, 0))
keep(f)

# ---- chords25 ----
def d2(p, q): return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2
irr = [d2(p, q) for i, p in enumerate(P25) for q in P25[i + 1:] if math.isqrt(d2(p, q)) ** 2 != d2(p, q)]
assert max(irr) == 98 and min(irr) == 2
P, Q, R, S = (-4, -3), (3, 4), (4, -3), (3, -4)
assert d2(P, Q) == 98 and d2(R, S) == 2
f = lattice_circle("chords25", "The circle of radius 5 with its twelve lattice points. A long chord in the first color joins P at (minus 4, minus 3) to Q at (3, 4), of length 7 root 2. A short chord in the second color joins neighboring points R at (4, minus 3) and S at (3, minus 4), of length root 2",
                   "Longest and shortest irrational chords: $PQ=\\sqrt{98}=7\\sqrt2$ joins nearly opposite points, $RS=\\sqrt2$ joins neighbors.")
for p in P25: f.dot(p, r=4)
f.seg(P, Q, "key"); f.seg(R, S, "key2")
f.tag(P, "P", toward=(0, 0)); f.tag(Q, "Q", toward=(0, 0)); f.tag(R, "R", toward=(0, 0)); f.tag(S, "S", toward=(0, 0))
keep(f)

# ---- ratpt ----
t = Fraction(1, 2)
Px, Py = (1 - t * t) / (1 + t * t), 2 * t / (1 + t * t)
assert (Px, Py) == (Fraction(3, 5), Fraction(4, 5)) and Px * Px + Py * Py == 1 and Py == t * (Px + 1)
f = Fig("ratpt", "The unit circle centered at O with dashed axes. A line of slope one half, in the first color, passes through A at (minus 1, 0) and meets the circle again at P at (3/5, 4/5)",
        "The line through $A=(-1,0)$ with slope $t=\\frac12$ meets the unit circle again at $P=\\left(\\frac35,\\frac45\\right)$. Every rational slope gives a rational point, and every rational point other than $A$ comes from a rational slope.",
        (-1.7, 1.7, -1.4, 1.5), width=340)
f.seg((-1.5, 0), (1.5, 0), "aux"); f.seg((0, -1.3), (0, 1.3), "aux")
f.circle((0, 0), 1)
f.seg((-1.35, -0.175), (1.25, 1.125), "key")
f.point((-1, 0), "A", at=150); f.point((float(Px), float(Py)), "P", at=60); f.point((0, 0), "O", at=-135)
keep(f)

# ---- ellipse28 ----
E = [(a, b) for a in range(-8, 9) for b in range(-8, 9) if a * a + a * b + b * b == 28]
assert len(E) == 12
f = Fig("ellipse28", "A tilted ellipse centered at the origin, longest along the line y = minus x, with dashed axes. Twelve dots mark its integer points, among them (4, 2), (6, minus 2) and (2, minus 6), which are labeled",
        "The ellipse $x^2+xy+y^2=28$ and its twelve integer points. The bound $|y|\\le6$ comes from $3y^2\\le112$.",
        (-7.8, 7.8, -7.8, 7.8), width=380)
f.seg((-7.4, 0), (7.4, 0), "aux"); f.seg((0, -7.4), (0, 7.4), "aux")
pts = []
for k in range(361):
    th = math.radians(k)
    u, v = math.cos(th), math.sin(th)           # (x, y) = r (u, v) with r^2 (1 + uv) = 28
    r = math.sqrt(28 / (1 + u * v)); pts.append((r * u, r * v))
f.curve(pts)
for p in E: f.dot(p, r=4)
f.tag((4, 2), "(4, 2)", toward=(0, 0)); f.tag((6, -2), "(6, −2)", toward=(0, 0)); f.tag((2, -6), "(2, −6)", toward=(0, 0))
keep(f)

# ---- rect30 ----
# AB on top: A=(0,28), B=(30,28), C=(30,0), D=(0,0); P on BC with BP = 16, Q on CD with CQ = 9.
A, B, C, D = (0, 28), (30, 28), (30, 0), (0, 0)
Pr = (30, 28 - 16); Qr = (30 - 9, 0)
def L(p, q): return math.dist(p, q)
assert L(A, B) == 30 and L(B, C) == 28 and abs(L(A, Pr) - 34) < 1e-9 and abs(L(Pr, Qr) - 15) < 1e-9 and abs(L(Qr, A) - 35) < 1e-9
f = Fig("rect30", "Rectangle ABCD with AB = 30 along the top and BC = 28 down the right side. P is on BC with BP = 16 and PC = 12; Q is on CD with CQ = 9 and QD = 21. The triangle APQ is shaded, with AP = 34, PQ = 15 and QA = 35",
        "$BP=16$, $PC=12$, $CQ=9$, $QD=21$: the right triangles $ABP$, $PCQ$, $QDA$ are $(16,30,34)$, $(9,12,15)$ and $(21,28,35)$, and triangle $APQ$ has perimeter $34+15+35=84$.",
        (-5, 35, -4, 32), width=420)
f.poly([A, Pr, Qr], "ff")
for a_, b_ in ((A, B), (B, C), (C, D), (D, A)): f.seg(a_, b_)
f.seg(A, Pr, "key"); f.seg(Pr, Qr, "key"); f.seg(Qr, A, "key")
for p, n, at in ((A, "A", 135), (B, "B", 45), (C, "C", -45), (D, "D", -135), (Pr, "P", 0), (Qr, "Q", -90)): f.point(p, n, at=at)
f.length(B, Pr, "16", side=1); f.length(Pr, C, "12", side=1); f.length(C, Qr, "9", side=1); f.length(Qr, D, "21", side=1)
f.length(A, B, "30", side=1)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
# more figures, 2026-12-25
O = (0.0, 0.0); g = "given"

pts = [(x, y) for x in range(-8, 13) for y in range(-6, 15) if (x - 2) ** 2 + (y - 4) ** 2 == 50]; assert len(pts) == 12
Z = {"p%d" % i: (float(x), float(y)) for i, (x, y) in enumerate(pts)}; Z["M"] = (2.0, 4.0)
keep(draw("p-bmt19", "The circle around (2, 4) with radius root 50 and its twelve lattice points", "The twelve points lie symmetrically around the center $(2,4)$.", Z, circ=[("M", math.sqrt(50), "key")], axes=(-6.5, 10.5, -4.5, 12.5), names={**{"p%d" % i: "" for i in range(12)}, "M": "(2, 4)"}, at={"M": 20}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/n2_07.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
