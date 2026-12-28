#!/usr/bin/env python3
"""Figures for algebra-2/A2.12 (Cauchy–Schwarz, Weighted Means and Optimization): drawn with figlib from exact
values. Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.12-figures.js.

usage: python3 tools/curriculum/figures/a2_12.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.12"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.12-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol

# The unit circle and the parallel lines 3x + 4y = c; the line c = 5 touches the circle at T = (3/5, 4/5).
T = (0.6, 0.8)
assert close(T[0] ** 2 + T[1] ** 2, 1) and close(3 * T[0] + 4 * T[1], 5)
for c in (0.0, 2.5, 5.0):   # distance |c| / 5 from the center: c = 5 is tangent, smaller c cut the circle
    assert (abs(c) / 5 < 1) == (c < 5)
line = lambda c, x: (c - 3 * x) / 4
f = Fig("tangent", "The unit circle centered at the origin O, with three parallel lines 3x + 4y = c for c = 0, 2.5 and 5. The first two cut the circle; the line 3x + 4y = 5 touches it at T = (3/5, 4/5), where the radius OT points in the direction of (3, 4)",
        "The lines $3x+4y=c$ are parallel. As $c$ grows they move away from the origin, and the last one that meets the circle, $3x+4y=5$, touches it at $T=\\left(\\frac35,\\frac45\\right)$. The radius $OT$ is perpendicular to that line and points in the direction of $(3,4)$: the equality case of Cauchy–Schwarz.",
        (-1.5, 2.1, -1.35, 1.95), width=380)
f.seg((-1.4, 0), (2.0, 0)); f.seg((0, -1.3), (0, 1.85))
f.tag((2.0, 0), "x", at=-60); f.tag((0, 1.85), "y", at=180)
f.circle((0, 0), 1)
for c in (0.0, 2.5):
    x0, x1 = (c - 4 * 1.25) / 3, (c + 4 * 1.25) / 3
    x0, x1 = max(x0, -1.4), min(x1, 1.95)
    f.seg((x0, line(c, x0)), (x1, line(c, x1)), "aux")
f.seg((-0.35, line(5, -0.35)), (1.95, line(5, 1.95)), "key")
f.seg((0, 0), T, "key2")
f.right(T, (0, 0), (1.95, line(5, 1.95)))
f.point((0, 0), "O", at=225); f.point(T, "T", at=60)
px, py = f.X((1.52, 0.8)); f.free(px, py, "3x + 4y = 5", LENGTH_SIZE)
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

# semicircle (1961 AHSME 38, 1951 AHSME 32): a right angle at C, and the top position T where AC = BC.
r = 3.0
O_, A_, B_ = (0.0, 0.0), (-r, 0.0), (r, 0.0)
C_ = (r * math.cos(math.radians(130)), r * math.sin(math.radians(130))); T_ = (0.0, r)
assert close(dot(sub(A_, C_), sub(B_, C_)), 0) and close(dist(A_, C_) ** 2 + dist(B_, C_) ** 2, 4 * r * r)
assert dist(A_, C_) + dist(B_, C_) < dist(A_, T_) + dist(B_, T_) and close((dist(A_, T_) + dist(B_, T_)) ** 2, 8 * r * r)
f = Fig("semicircle", "A semicircle on the diameter AB with center O and radius r. The point C on the arc, left of the top, forms the triangle ABC with a right angle at C. A dashed triangle ATB joins A and B to the top point T of the arc, where AT = TB",
        "The angle at $C$ is right, so $AC^2+BC^2=AB^2=4r^2$. The dashed triangle $ATB$, with $AT=TB$, is the equality case of the quadratic-mean form.",
        (-3.6, 3.6, -0.9, 3.6), width=380, crop=False)
arcp = [(r * math.cos(math.pi * k / 120), r * math.sin(math.pi * k / 120)) for k in range(121)]
f.curve(arcp); f.seg(A_, B_)
f.seg(A_, T_, "aux"); f.seg(T_, B_, "aux")
f.seg(A_, C_, "key"); f.seg(C_, B_, "key")
f.right(C_, A_, B_)
f.point(A_, "A", at=200); f.point(B_, "B", at=-20); f.point(O_, "O", at=270)
f.point(C_, "C", at=130); f.point(T_, "T", at=90)
f.length(O_, B_, "r", side=-1, italic=True)
keep(f)
# semicircle51 (1951 AHSME 32): the same semicircle, for the sum AC + BC.
f = Fig("semicircle51", "A semicircle on the diameter AB. The point C on the arc, left of the top, forms the triangle ABC with a right angle at C. A dashed triangle ATB joins A and B to the top point T of the arc, where AT = TB",
        "The angle at $C$ is right. The sum $AC+BC$ is greatest when $C$ is at the top point $T$, where the two legs are equal.",
        (-3.6, 3.6, -0.9, 3.6), width=380, crop=False)
f.curve(arcp); f.seg(A_, B_)
f.seg(A_, T_, "aux"); f.seg(T_, B_, "aux")
f.seg(A_, C_, "key"); f.seg(C_, B_, "key")
f.right(C_, A_, B_)
f.point(A_, "A", at=200); f.point(B_, "B", at=-20)
f.point(C_, "C", at=130); f.point(T_, "T", at=90)
keep(f)

# perps (2016 Duke Math Meet Individual 8): the 3-4-5 triangle split into OBC, OCA, OAB by a point O.
C2, B2, A2 = (0.0, 0.0), (3.0, 0.0), (0.0, 4.0)
O2 = (1.0, 1.15)
D2, E2, F2 = foot(O2, B2, C2), foot(O2, A2, C2), foot(O2, A2, B2)
d2, e2, f2 = dist(O2, D2), dist(O2, E2), dist(O2, F2)
assert close(3 * d2 + 4 * e2 + 5 * f2, 12)                 # twice the area 6
f = Fig("perps", "A right triangle ABC with the right angle at C, BC = 3 along the bottom, AC = 4 up the left side and AB = 5. A point O inside is joined by dashed segments to A, B and C, and the perpendiculars OD to BC, OE to AC and OF to AB, of lengths d, e and f, are drawn with right-angle marks",
        "The segments $OA$, $OB$, $OC$ (dashed) cut $ABC$ into three triangles with bases $3$, $4$, $5$ and heights $d$, $e$, $f$; their areas add up to $6$.",
        (-0.9, 3.9, -0.9, 4.6), width=330)
for p, q in ((A2, B2), (B2, C2), (C2, A2)): f.seg(p, q)
for p in (A2, B2, C2): f.seg(O2, p, "aux")
for p, nm in ((D2, "d"), (E2, "e"), (F2, "f")):
    f.seg(O2, p, "key")
f.right(D2, O2, B2); f.right(E2, O2, A2); f.right(F2, O2, A2)
f.point(A2, "A", at=100); f.point(B2, "B", at=-20); f.point(C2, "C", at=225); f.point(O2, "O", at=73)
f.point(D2, "D", at=270); f.point(E2, "E", at=180); f.point(F2, "F", at=40)
f.length(O2, D2, "d", side=1, italic=True); f.length(E2, O2, "e", side=1, italic=True); f.length(O2, F2, "f", side=-1, italic=True)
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
keep(plot("open-line", "The unit circle and the line 3x + 4y = 5, which touches it at (3/5, 4/5)", "The line $3x+4y=5$ touches the unit circle.", (-1.3, 1.9, -1.2, 1.7), (arcp(O, 1, 0, 360), "key"), (lambda x: (5 - 3 * x) / 4, "key2"), pts={(.6, .8): ("(3/5, 4/5)", 40)}, sy=1))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_12.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
