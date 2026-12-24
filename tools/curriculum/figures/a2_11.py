#!/usr/bin/env python3
"""Figures for algebra-2/A2.11 (Inequality of Arithmetic and Geometric Means): drawn with figlib from exact
values. Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.11-figures.js.

usage: python3 tools/curriculum/figures/a2_11.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.11"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.11-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol

# The four means of a = 2 and b = 8 in one semicircle: diameter AB = a + b, C splits it, O is the center.
a, b = 2.0, 8.0
A, B = (0.0, 0.0), (a + b, 0.0); O = ((a + b) / 2, 0.0); C = (a, 0.0)
R = (a + b) / 2
D = (a, math.sqrt(R * R - (O[0] - a) ** 2))               # on the circle above C
t = ((C[0] - O[0]) * (D[0] - O[0]) + (C[1] - O[1]) * (D[1] - O[1])) / (R * R)
E = (O[0] + t * (D[0] - O[0]), O[1] + t * (D[1] - O[1]))     # foot of the perpendicular from C to OD
F = (O[0], R)                                                # top of the circle
dd = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1])
HM, GM, AM, QM = 2 * a * b / (a + b), math.sqrt(a * b), (a + b) / 2, math.sqrt((a * a + b * b) / 2)
assert close(dd(C, D), GM) and close(dd(O, D), AM) and close(dd(D, E), HM) and close(dd(C, F), QM) and close(dd(O, F), AM)
assert close((C[0] - E[0]) * (D[0] - O[0]) + (C[1] - E[1]) * (D[1] - O[1]), 0)
assert HM < GM < AM < QM and (HM, GM, AM) == (3.2, 4.0, 5.0)

f = Fig("means", "A semicircle on the diameter AB, split at C into AC = 2 and CB = 8, with center O. The half-chord CD above C has length 4, the radius OD has length 5, the perpendicular from C to OD meets it at E with DE = 3.2, and the segment from C to the top point F of the circle has length the square root of 34",
        "The semicircle on $AB=a+b$ with $a=2$, $b=8$. The radius $OD=OF=\\frac{a+b}2=5$, the half-chord $CD=\\sqrt{ab}=4$, the segment $DE=\\frac{2ab}{a+b}=3.2$ and $CF=\\sqrt{\\frac{a^2+b^2}2}=\\sqrt{34}$. Each is a leg of a right triangle whose hypotenuse is the next, so $DE\\le CD\\le OD\\le CF$.",
        (-0.9, 10.9, -1.4, 5.9), width=400)
f.seg(A, B)
f.curve([(O[0] + R * math.cos(math.pi * i / 120), R * math.sin(math.pi * i / 120)) for i in range(121)])
f.seg(O, D); f.seg(C, D, "key"); f.seg(C, E, "aux"); f.seg(O, F, "aux"); f.seg(C, F, "key2")
f.right(C, B, D); f.right(E, C, D)
for p, n, at in ((A, "A", 200), (B, "B", -20), (C, "C", -90), (O, "O", -90), (D, "D", 120), (E, "E", 45), (F, "F", 90)):
    f.point(p, n, at=at)
f.length(A, C, "a", side=-1, italic=True)
px, py = f.X((7.5, 0)); f.free(px, py + 24, "b", LENGTH_SIZE, italic=True)   # under CB, clear of O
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

# cube-faces (2016 AMC 10B 17): each vertex lies on one face of each pair of opposite faces.
import itertools
pairs = [(2, 7), (3, 6), (4, 5)]
total = sum(x * y * z for x, y, z in itertools.product(*pairs))
assert total == (2 + 7) * (3 + 6) * (4 + 5) == 729
O3 = lambda x, y, z: (x + 0.5 * z, y + 0.42 * z)          # oblique view: z goes back and up to the right
Vc = {v: O3(*v) for v in itertools.product((0, 3), repeat=3)}
f = Fig("cube-faces", "A cube in perspective with its front face labeled a, its top face c and its right face e; the hidden back, bottom and left faces carry b, d and f. The front top right vertex, where the faces a, c and e meet, is marked with a large dot",
        "Opposite faces carry $a,b$; $c,d$; $e,f$ (the faces $b$, $d$, $f$ are hidden). The marked vertex lies on $a$, $c$ and $e$: one face from each opposite pair. Each of the eight vertices makes a different choice.",
        (-0.6, 5.0, -0.6, 4.6), width=300)
hidden = (0, 0, 3)
for v, w in itertools.combinations(Vc, 2):
    if sum(a != b for a, b in zip(v, w)) == 1:
        f.seg(Vc[v], Vc[w], "aux" if hidden in (v, w) else "given")
f.poly([Vc[(0, 0, 0)], Vc[(3, 0, 0)], Vc[(3, 3, 0)], Vc[(0, 3, 0)]], "ff")
tx(f, O3(2.3, 2.15, 0), "a", POINT_SIZE, italic=True)
tx(f, O3(1.5, 3, 1.5), "c", POINT_SIZE, italic=True)
tx(f, O3(3, 1.5, 1.5), "e", POINT_SIZE, italic=True)
f.dot(Vc[(3, 3, 0)], r=5.5)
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
Z = bx(10, 10, 5)
keep(draw("p-gmy26", "The wire frame: a 10 by 10 square tabletop and four legs of height 5", "The cheapest frame: $4\\cdot5+4\\cdot10=60$ inches of wire.", Z, key="001-101-111-011-001 000-001 100-101 110-111 010-011", hide=" ".join(Z), lens="000-001=5; 001-101!=10; 101-111!=10"))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_11.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
