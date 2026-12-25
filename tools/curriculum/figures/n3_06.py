#!/usr/bin/env python3
"""Figures for number-theory-3/N3.6 (Advanced Diophantine Equations and Integer Bounds):
band  - the twelve positive solutions of 7x + 12y = 1000 on their line, two of them in the class x = 3 (mod 5);
conic - the line of slope 1/2 through (-1, 0) meeting X^2 + XY + Y^2 = 1 again at (3/7, 5/7), and the missed point (-1, 1);
jump  - the hyperbola x^2 + y^2 + 1 = 3xy and the descent (5, 13) -> (5, 2) -> (1, 2) -> (1, 1) by the other root.
Each figure asserts what it shows. Output: js/data/curriculum/number-theory-3/n3.06-figures.js.

usage: python3 tools/curriculum/figures/n3_06.py [--check]
"""
import json, math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-3/N3.6"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-3/n3.06-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# ---- band: 7x + 12y = 1000, positive solutions, the class x = 3 (mod 5) ----
sols = [(x, (1000 - 7 * x) // 12) for x in range(1, 143) if (1000 - 7 * x) > 0 and (1000 - 7 * x) % 12 == 0]
assert sols == [(4 + 12 * t, 81 - 7 * t) for t in range(12)]
pick = [p for p in sols if p[0] % 5 == 3]
assert pick == [(28, 67), (88, 32)]
assert not [p for p in sols if p[0] % 5 == 3 and p[1] % 5 == 3]
f = Fig("band", "The line 7x + 12y = 1000 in the first quadrant, from about (0, 83) to about (143, 0), with twelve dots on it at the positive integer solutions, from (4, 81) down to (136, 4). Moving along the line from one dot to the next adds 12 to x and subtracts 7 from y. Two dots, (28, 67) and (88, 32), are ringed: the solutions with x congruent to 3 modulo 5",
        "The positive solutions of $7x+12y=1{,}000$ are $(4+12t,\\,81-7t)$ for $0\\le t\\le11$. The ringed ones, $t=2$ and $t=7$, have $x\\equiv3\\pmod5$.",
        (-8, 150, -8, 92), width=460)
f.arrow((0, 0), (150, 0)); f.arrow((0, 0), (0, 92))
f.seg((0, 1000 / 12), (1000 / 7, 0), "aux")
for p in sols: f.dot(p, 3.2)
for p in pick: f.circle(p, 3.2, "key")
X, Y = f.X((150, -5.5)); f.free(X, Y + 5, "x", size=14, italic=True)
X, Y = f.X((-5, 92)); f.free(X, Y + 5, "y", size=14, italic=True)
for p in pick + [sols[0], sols[-1]]: f.tag(p, f"({p[0]}, {p[1]})", at=55)
keep(f)

# ---- conic: X^2 + XY + Y^2 = 1, the line of slope 1/2 through (-1, 0) ----
def on(P): return P[0] ** 2 + P[0] * P[1] + P[1] ** 2
t = Fr(1, 2)
Xq = (1 - t * t) / (1 + t + t * t); Yq = t * (2 + t) / (1 + t + t * t)
assert (Xq, Yq) == (Fr(3, 7), Fr(5, 7)) and on((Xq, Yq)) == 1
assert on((-1, 0)) == 1 and on((-1, 1)) == 1
ell = []
for k in range(0, 721):
    th = math.radians(k / 2)
    r = 1 / math.sqrt(1 + math.sin(th) * math.cos(th))
    ell.append((r * math.cos(th), r * math.sin(th)))
assert all(abs(on(p) - 1) < 1e-9 for p in ell)
A = (-1.0, 0.0); Q = (3 / 7, 5 / 7); M = (-1.0, 1.0)
f = Fig("conic", "The ellipse X squared plus X Y plus Y squared equals 1, tilted along the line Y = -X, through the points (1, 0), (0, 1), (-1, 0), (0, -1), (-1, 1) and (1, -1). A line through (-1, 0) with slope one half crosses the ellipse again at (3/7, 5/7). The point (-1, 1) is marked as the one point reached only by the vertical line X = -1, drawn dashed",
        "The line of slope $\\frac12$ through $(-1,0)$ meets $X^2+XY+Y^2=1$ again at $\\left(\\frac37,\\frac57\\right)$: the triangle $3,5,7$. Every rational slope gives a rational point; the point $(-1,1)$ lies only on the vertical line.",
        (-2.0, 2.0, -1.7, 1.7), width=440)
f.arrow((-1.6, 0), (1.6, 0)); f.arrow((0, -1.4), (0, 1.45))
f.curve(ell)
f.seg(A, (1.0, 1.0), "key")
f.seg(A, (-1.0, 1.35), "aux")
f.point(A, "(−1, 0)", at=245)
f.point(Q, "(3/7, 5/7)", at=-100)
f.point(M, "(−1, 1)", at=150)
X, Y = f.X((1.6, -0.14)); f.free(X, Y + 5, "X", size=14, italic=True)
X, Y = f.X((0.12, 1.45)); f.free(X, Y + 5, "Y", size=14, italic=True)
keep(f)

# ---- jump: x^2 + y^2 + 1 = 3xy and the descent by the other root ----
def F(x, y): return x * x + y * y + 1 - 3 * x * y
path = [(5, 13), (5, 2), (1, 2), (1, 1)]
assert all(F(*p) == 0 for p in path)
assert path[1] == (5, 3 * 5 - 13) and path[2] == (3 * 2 - 5, 2) and path[3] == (1, 3 * 1 - 2)
x0 = 2 / math.sqrt(5)
up, lo = [], []
for k in range(0, 801):
    x = x0 + k * (14 - x0) / 800
    d = math.sqrt(max(5 * x * x - 4, 0))
    yu, yl = (3 * x + d) / 2, (3 * x - d) / 2
    if yu <= 14.2: up.append((x, yu))
    lo.append((x, yl))
assert all(abs(F(*p)) < 1e-6 for p in up + lo)
f = Fig("jump", "The curve x squared plus y squared plus 1 equals 3 x y in the first quadrant: two arms, one steep and one shallow, joined near (0.9, 1.3). A staircase of arrows runs from (5, 13) straight down to (5, 2), then left to (1, 2), then down to (1, 1). Each arrow replaces one coordinate by the other root of the quadratic in that coordinate",
        "The descent on $x^2+y^2+1=3xy$: from $(5,13)$, replace $13$ by $3\\cdot5-13=2$, then $5$ by $3\\cdot2-5=1$, then $2$ by $3\\cdot1-2=1$. Each step moves to the other branch and lowers the larger entry, until the seed $(1,1)$.",
        (-1.2, 15, -1.2, 15), width=500)
f.arrow((0, 0), (15, 0)); f.arrow((0, 0), (0, 15))
f.curve(list(reversed(lo)) + up)
for a, b in zip(path, path[1:]): f.arrow(a, b, "key")
f.point((5, 13), "(5, 13)", at=0)
f.point((5, 2), "(5, 2)", at=-30)
f.point((1, 2), "(1, 2)", at=100)
f.point((1, 1), "(1, 1)", at=-60)
X, Y = f.X((15, -0.8)); f.free(X, Y + 5, "x", size=14, italic=True)
X, Y = f.X((-0.7, 15)); f.free(X, Y + 5, "y", size=14, italic=True)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
# more figures, 2026-12-25
O = (0.0, 0.0); g = "given"

Z = {}; L = []; ks = []; x = 0.0
for n, (a, b, c) in {"p": (3, 5, 7), "q": (8, 7, 13), "r": (16, 5, 19)}.items():
    assert a * a + a * b + b * b == c * c; k = 6.0 / c; x += b * k / 2; Z[n + "A"] = (x, 0.0); Z[n + "B"] = (x + a * k, 0.0); Z[n + "C"] = add(Z[n + "A"], mul(deg(120), b * k)); x += a * k + 1.6; assert near(dist(Z[n + "B"], Z[n + "C"]), 6.0)
    L += ["%sA-%sB!=%d" % (n, n, a), "%sC-%sA!=%d" % (n, n, b), "%sB-%sC!=%d" % (n, n, c)]; ks.append("%sA-%sB-%sC-%sA" % ((n,) * 4))
keep(draw("e-120", "The triangles 3, 5, 7 and 7, 8, 13 and 5, 16, 19, each with an angle of 120 degrees", "The three triangles, not to the same scale. The marked angles are $120^\\circ$.", Z, given=" ".join(ks), ang=" ".join("%sA:%sB-%sC" % ((n,) * 3) for n in "pqr"), lens="; ".join(L), hide=" ".join(Z), width=460))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/n3_06.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
