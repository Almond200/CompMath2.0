"""Algebra III, Chapter 4 (A3.4): figures computed from exact formulas. Rebuild with Python or compare with --check."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-3/A3.4"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-3/a3.04-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def sample(fn, a, b, n=200): return [(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)]
def axes(f, x0, x1, y0, y1):
    f.seg((x0, 0), (x1, 0)); f.seg((0, y0), (0, y1))
    f.tag((x1, 0), "x", at=-60); f.tag((0, y1), "y", at=180)

import math
# ---- the supporting line of x^3 at a = 1 ----
f = Fig("support", "The graph of y = x^3 and the line y = 3x - 2, which touches it at x = 1 and crosses it at x = -2.",
        r"The line $y=3x-2$ touches $y=x^3$ at $x=1$ and stays below it for $x\ge-2$; the gap $(x-1)^2(x+2)$ keeps its sign at the double root $1$ and changes sign at $-2$.",
        (-3.0, 2.6, -10.5, 5.5), width=320)
axes(f, -2.7, 2.4, -10, 5)
f.curve(sample(lambda q: q ** 3, -2.12, 1.68), "key")
f.seg((-2.5, -9.5), (2.2, 4.6), "key2")
for q in (-2, 1):
    assert q ** 3 == 3 * q - 2
    f.dot((q, q ** 3))
f.point((1, 1), "1", at=-30); f.point((-2, -8), "−2", at=150)
keep(f)

# ---- the band of three real roots for the opening ----
H = 2 * math.sqrt(3) / 9
g = lambda q: q ** 3 - q
assert close(g(-1 / math.sqrt(3)), H) and close(g(1 / math.sqrt(3)), -H)
f = Fig("band", "The graph of y = z^3 - z with the horizontal lines y = 2 sqrt 3 / 9 and y = -2 sqrt 3 / 9, and a line between them meeting the graph three times.",
        r"The roots of $z^3-z+(6-r)$ are where $y=z^3-z$ meets the line $y=r-6$. There are three real roots exactly when $\lvert r-6\rvert\le\frac{2\sqrt3}9$; on the dashed lines the line touches the graph at a turning point.",
        (-1.7, 1.7, -0.9, 0.9), width=360)
axes(f, -1.55, 1.6, -0.85, 0.85)
f.curve([(q, g(q)) for q, _ in sample(g, -1.45, 1.45, 400) if abs(g(q)) <= 0.82], "key")
for lev in (H, -H):
    f.seg((-1.5, lev), (1.5, lev), "key2")
f.seg((-1.5, 0.15), (1.5, 0.15), "aux")
f.dot((-1 / math.sqrt(3), H)); f.dot((1 / math.sqrt(3), -H))
keep(f)

# ---- 2011 AMC 12A 18: distance from (3, 0) to the square max(|x|, |y|) = 1 ----
f = Fig("amc11", "The square with vertices (1,1), (-1,1), (-1,-1), (1,-1), the point (3,0) and the circle centred there through (-1,1) and (-1,-1).",
        r"$x^2-6x+y^2=(x-3)^2+y^2-9$, nine less than the squared distance from $(3,0)$. The points of the square farthest from $(3,0)$ are the corners $(-1,\pm1)$, at squared distance $17$.",
        (-1.8, 7.6, -4.6, 4.6), width=340)
axes(f, -1.6, 7.4, -4.4, 4.4)
for P1, P2 in (((1, 1), (-1, 1)), ((-1, 1), (-1, -1)), ((-1, -1), (1, -1)), ((1, -1), (1, 1))):
    f.seg(P1, P2, "key")
R = math.sqrt(17)
assert close((-1 - 3) ** 2 + 1, 17)
f.curve([(3 + R * math.cos(th), R * math.sin(th)) for th in [math.pi - 1.05 + 2.1 * i / 200 for i in range(201)]], "aux")
f.dot((3, 0)); f.point((3, 0), "(3, 0)", at=-60)
f.dot((-1, 1)); f.dot((-1, -1))
keep(f)

# ---- 2010 CHMMC: the best interior point of the 10-17-21 triangle ----
B, C, A = (0.0, 0.0), (21.0, 0.0), (6.0, 8.0)
assert close(dist(A, B), 10) and close(dist(A, C), 17) and close(dist(B, C), 21)
P = (9.0, 8 / 3)
FB, FC, FA = foot(P, B, C), foot(P, C, A), foot(P, A, B)
assert close(dist(P, FB), 8 / 3) and close(dist(P, FC), 56 / 17) and close(dist(P, FA), 28 / 5)
f = Fig("chmmc10", "Triangle ABC with AB = 10, BC = 21, CA = 17 and the interior point P with its three perpendiculars to the sides.",
        r"The point $P$ with distances $x=\frac83$, $y=\frac{56}{17}$, $z=\frac{28}5$ to $BC$, $CA$, $AB$. Then $21x=17y=10z=56$, and the three triangles $PBC$, $PCA$, $PAB$ have equal areas.",
        (-1.5, 22.5, -1.8, 9.6), width=420)
f.seg(A, B, "given"); f.seg(B, C, "given"); f.seg(C, A, "given")
for Fp in (FB, FC, FA): f.seg(P, Fp, "key")
f.right(FB, P, C); f.right(FC, P, A); f.right(FA, P, B)
f.point(A, "A", at=90); f.point(B, "B", at=210); f.point(C, "C", at=-30); f.point(P, "P", toward=(9, 6))
f.dot(P)
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- lehigh16 (r-lehigh16) ----
B16, C16 = (0.0, 0.0), (8.0, 0.0); xa = (64 + 25 - 49) / 16; A16 = (xa, math.sqrt(25 - xa * xa))
assert close(dist(A16, B16), 5) and close(dist(A16, C16), 7)
G16 = tuple((A16[i] + B16[i] + C16[i]) / 3 for i in (0, 1))
ft = [foot(G16, A16, B16), foot(G16, A16, C16), foot(G16, B16, C16)]
xyz = [dist(G16, q) for q in ft]
assert close(xyz[0] * 5, xyz[1] * 7) and close(xyz[1] * 7, xyz[2] * 8) and close(xyz[0] * xyz[1] * xyz[2], 200 * math.sqrt(3) / 63)
f = Fig("lehigh16", "A triangle with sides 5, 7 and 8, a point inside it, and the three perpendiculars from the point to the sides, labelled x, y and z",
        "The distances $x,y,z$ from the point to the sides $5,7,8$. The three triangles at the point have areas $\\frac{5x}2,\\frac{7y}2,\\frac{8z}2$; at the best point, drawn here, the three areas are equal.",
        (-0.6, 8.6, -0.8, 5), width=320)
for a, b in ((A16, B16), (B16, C16), (C16, A16)): f.seg(a, b)
for t, q, (a, b), s in zip("xyz", ft, ((A16, B16), (A16, C16), (B16, C16)), (-1, 1, 1)):
    f.seg(G16, q, "key"); f.right(q, G16, b if dist(q, b) > dist(q, a) else a); f.length(G16, q, t, side=s, italic=True)
f.dot(G16)
f.length(B16, A16, "5", side=1); f.length(A16, C16, "7", side=1); f.length(B16, C16, "8", side=-1)
keep(f)

js = ("// Generated by tools/curriculum/figures/a3_04.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
