#!/usr/bin/env python3
"""Figures for number-theory-2/N2.8 (Advanced Diophantine Equations and Bounds).

- recip6: the hyperbola (x - 6)(y - 6) = 36 and its nine lattice points with x, y > 0, the positive
  solutions of 1/x + 1/y = 1/6.
- frob58: the numbers 0 to 39 in five columns by remainder mod 5; the sums 5x + 8y with x, y >= 0 are
  shaded. Each column is shaded from its first entry 8r down, and the last gap is 27 = 5*8 - 5 - 8.
- pell2: the branch of x^2 - 2y^2 = 1 with x > 0 and its integer points (1, 0), (3, 2), (17, 12).
- floor: 2008 AMC 10B 23, a floor of 8 by 6 with a painted 6 by 4 rectangle and a border of width 1.
- box: 2015 AMC 10B 25, an a by b by c box.
Output: js/data/curriculum/number-theory-2/n2.08-figures.js.

usage: python3 tools/curriculum/figures/n2_08.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-2/N2.8"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-2/n2.08-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def txt(f, p, text): f.free(*f.X(p), text)   # free() takes svg coordinates

# ---- recip6 ----
SOL = [(x, y) for x in range(7, 43) for y in range(7, 43) if 6 * (x + y) == x * y]
assert len(SOL) == 9 and all((x - 6) * (y - 6) == 36 for x, y in SOL)
f = Fig("recip6", "Axes with the dashed lines x = 6 and y = 6. One branch of a hyperbola comes down from near the line x = 6 at the top and flattens toward the line y = 6 on the right. Nine dots mark its lattice points, from (7, 42) through (12, 12) to (42, 7); these three are labeled",
        "The positive solutions of $\\frac1x+\\frac1y=\\frac16$ lie on $(x-6)(y-6)=36$. Each lattice point comes from a divisor $d$ of $36$: $x=6+d$, $y=6+\\frac{36}d$, nine in all.",
        (-3, 47, -3, 47), width=380)
f.seg((-1, 0), (46, 0), "aux"); f.seg((0, -1), (0, 46), "aux")
f.seg((6, -1), (6, 46), "aux"); f.seg((-1, 6), (46, 6), "aux")
f.curve([(6 + 36 / t, 6 + t) for t in [0.78 + 0.05 * k for k in range(0, 800)] if 6 + 36 / t <= 46 and 6 + t <= 46])
for p in SOL: f.dot(p, r=3.6)
f.tag((7, 42), "(7, 42)", at=0); f.tag((12, 12), "(12, 12)", at=45); f.tag((42, 7), "(42, 7)", at=90)
keep(f)

# ---- frob58 ----
REP = {5 * x + 8 * y for x in range(13) for y in range(8)}
first = {r: min(n for n in REP if n % 5 == r) for r in range(5)}
assert first == {0: 0, 1: 16, 2: 32, 3: 8, 4: 24}
assert max(n for n in range(60) if n not in REP) == 27 and sum(1 for n in range(60) if n not in REP) == 14
f = Fig("frob58", "A table of the numbers 0 to 39 in five columns headed by the remainders 0 to 4 on division by 5, each column counting down by 5. In each column the cells from the first multiple of 8 down are shaded: from 0, 16, 32, 8 and 24. The unshaded cell 27 is outlined in the first color; it is the last cell that is not shaded",
        "The amounts $5x+8y$ with $x,y\\ge0$ are shaded. Each column (a remainder mod $5$) starts at the first multiple of $8$ in it, $0,16,32,8,24$, and is full after that. The largest gap is $32-5=27$.",
        (-0.9, 5.9, -8.7, 1.7), width=330)
for r in range(5):
    txt(f, (r + 0.5, 0.3), f"≡ {r}")
    for k in range(8):
        n = 5 * k + r
        x0, y0 = r, -k - 1
        if n >= first[r]: f.poly([(x0, y0), (x0 + 1, y0), (x0 + 1, y0 + 1), (x0, y0 + 1)], "ff")
        txt(f, (r + 0.5, y0 + 0.3), str(n))
for k in range(9): f.seg((0, -k), (5, -k))
for r in range(6): f.seg((r, 0), (r, -8))
x0, y0 = 2, -6
f.seg((x0, y0), (x0 + 1, y0), "key"); f.seg((x0 + 1, y0), (x0 + 1, y0 + 1), "key")
f.seg((x0 + 1, y0 + 1), (x0, y0 + 1), "key"); f.seg((x0, y0 + 1), (x0, y0), "key")
assert 5 * 5 + 2 == 27
keep(f)

# ---- pell2 ----
PTS = [(x, y) for x in range(0, 18) for y in range(0, 13) if x * x - 2 * y * y == 1]
assert PTS == [(1, 0), (3, 2), (17, 12)]
f = Fig("pell2", "Axes with a dashed line through the origin of slope 1 over root 2. The branch of a hyperbola starts at (1, 0) on the x-axis and rises, approaching the dashed line from below. Dots mark the integer points (1, 0), (3, 2) and (17, 12), which are labeled",
        "The integer points on $x^2-2y^2=1$ with $x,y\\ge0$ up to $x=17$. They hug the line $y=x/\\sqrt2$, so $\\frac xy$ is a close approximation to $\\sqrt2$: $\\frac32$, $\\frac{17}{12}$, $\\frac{99}{70}$, and so on.",
        (-1.2, 19.5, -1.5, 14.2), width=380)
f.seg((-0.8, 0), (19, 0), "aux"); f.seg((0, -0.8), (0, 13.6), "aux")
f.seg((0, 0), (19, 19 / math.sqrt(2)), "aux")
f.curve([(math.cosh(t), math.sinh(t) / math.sqrt(2)) for t in [0.01 * k for k in range(0, 362)]])
for p in PTS: f.dot(p, r=4)
f.tag((1, 0), "(1, 0)", at=-60); f.tag((3, 2), "(3, 2)", at=-30); f.tag((17, 12), "(17, 12)", at=-30)
keep(f)

# ---- floor ----
a, b = 6, 8
assert 2 * (a - 2) * (b - 2) == a * b
f = Fig("floor", "A rectangle 8 wide and 6 tall. Inside it, a shaded rectangle 6 wide and 4 tall, leaving a border of width 1 on every side",
        "The floor is $a\\times b$ and the painted rectangle $(a-2)\\times(b-2)$. Here $a=6$, $b=8$: the painted area $24$ is half of $48$.",
        (-1.6, 9.6, -1.5, 7.4), width=360)
f.poly([(1, 1), (b - 1, 1), (b - 1, a - 1), (1, a - 1)], "ff")
for p, q in (((0, 0), (b, 0)), ((b, 0), (b, a)), ((b, a), (0, a)), ((0, a), (0, 0))): f.seg(p, q)
for p, q in (((1, 1), (b - 1, 1)), ((b - 1, 1), (b - 1, a - 1)), ((b - 1, a - 1), (1, a - 1)), ((1, a - 1), (1, 1))): f.seg(p, q, "key")
f.length((0, 0), (b, 0), "b", side=-1, italic=True); f.length((0, 0), (0, a), "a", side=1, italic=True)
f.length((b - 1, 3), (b, 3), "1", side=1)
f.length((4, a - 1), (4, a), "1", side=1)
keep(f)

# ---- box ----
f = Fig("box", "A rectangular box drawn in perspective, with the edge along the bottom front labeled c, the vertical front edge labeled b and the receding edge on the right labeled a. The hidden edges are dashed",
        "An $a\\times b\\times c$ box has volume $abc$ and surface area $2(ab+bc+ca)$.",
        (-1.2, 9.8, -1.2, 6.4), width=340)
o, X, Y, Z = (0, 0), (6, 0), (0, 3.4), (2.4, 1.8)
def add(*v): return (sum(t[0] for t in v), sum(t[1] for t in v))
P0, P1, P2, P3 = o, X, add(X, Y), Y
Q0, Q1, Q2, Q3 = add(o, Z), add(X, Z), add(X, Y, Z), add(Y, Z)
for p, q in ((P0, P1), (P1, P2), (P2, P3), (P3, P0), (P1, Q1), (Q1, Q2), (Q2, Q3), (Q3, P3), (P2, Q2)): f.seg(p, q)
for p, q in ((P0, Q0), (Q0, Q1), (Q0, Q3)): f.seg(p, q, "aux")
f.length(P0, P1, "c", side=-1, italic=True); f.length(P0, P3, "b", side=1, italic=True); f.length(P1, Q1, "a", side=-1, italic=True)
keep(f)

js = ("// Generated by tools/curriculum/figures/n2_08.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
