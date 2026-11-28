#!/usr/bin/env python3
"""Figures for geometry-2/G2.6 (Equations of Straight Lines and Circles), drawn with figlib from exact
coordinates. Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.06-figures.js.

usage: python3 tools/curriculum/figures/g2_06.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.6"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.06-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol

# Point to line: horizontal and vertical legs h, v; the distance is the altitude to the hypotenuse.
A_, B_, C_ = 1.0, 2.0, -8.0                      # x + 2y - 8 = 0
P = (6.0, 4.0); val = A_ * P[0] + B_ * P[1] + C_
H = (P[0] - val / A_, P[1]); V = (P[0], P[1] - val / B_); F = foot(P, H, V)
assert close(A_ * H[0] + B_ * H[1] + C_, 0) and close(A_ * V[0] + B_ * V[1] + C_, 0)
assert close(dist(P, F), abs(val) / math.hypot(A_, B_)) and close(dist(P, F), dist(P, H) * dist(P, V) / dist(H, V))
f = Fig("point-line", "A point P above a line, with the horizontal and vertical segments from P to the line and the perpendicular PF",
        "The horizontal and vertical segments from $P$ to the line are the legs of a right triangle; the distance $PF$ is its altitude to the hypotenuse.",
        (-1.0, 9.0, -0.6, 5.6), width=420)
f.seg((-0.4, 4.2), (8.6, -0.3)); f.seg(P, H, "aux"); f.seg(P, V, "aux"); f.seg(P, F, "key")
f.right(P, H, V, 8); f.right(F, P, V, 8)
f.point(P, "P", at=45); f.point(F, "F", at=-120); f.point(H, "", None); f.point(V, "", None)
f.length(P, H, "h", side=1, italic=True); f.length(V, P, "v", side=1, italic=True); f.length(P, F, "d", side=1, italic=True)
keep(f)

# Shortest path through a mirror line: A, its image A', B; P on the axis.
A, B = (1.0, 2.0), (3.0, 4.0); A2 = (1.0, -2.0); P = (5 / 3, 0.0)
assert close((P[1] - A2[1]) * (B[0] - A2[0]), (B[1] - A2[1]) * (P[0] - A2[0]))
f = Fig("reflect-path", "Points A and B above the x-axis, the mirror image A' of A, and the point P where segment A'B crosses the axis",
        "$AP=A'P$ for every $P$ on the axis, so $AP+PB=A'P+PB$, which is least when $P$ is on segment $A'B$.",
        (-0.4, 4.4, -2.8, 4.8), width=340)
f.seg((-0.2, 0), (4.2, 0)); f.seg(A, P, "key"); f.seg(P, B, "key"); f.seg(A2, P, "aux"); f.seg(A, A2, "aux")
f.point(A, "A", at=150); f.point(B, "B", at=45); f.point(A2, "A′", at=210); f.point(P, "P", at=-30)
keep(f)

# Midpoints of chords through P lie on the circle with diameter CP.
C, r = (0.0, 0.0), 4.0; P = (2.0, 0.8)
f = Fig("chord-midpoints", "A circle with center C, an inside point P, three chords through P with their midpoints, all on the circle with diameter CP",
        "Each midpoint $M$ has $CM\\perp$ chord, so $\\angle CMP=90^\\circ$ and $M$ is on the circle with diameter $CP$ (dashed).",
        (-4.9, 4.9, -4.9, 4.9), width=380)
f.circle(C, r); W = mul(add(C, P), 0.5); f.circle(W, dist(C, P) / 2, "aux"); f.seg(C, P)
for k, ang_ in enumerate((20, 75, 130)):
    u = deg(ang_); t1, t2 = line_circle(P, u, C, r); X, Y = pt(P, u, t1), pt(P, u, t2); M = mul(add(X, Y), .5)
    assert close(dist(M, W), dist(C, P) / 2) and close(dot(sub(M, C), u), 0)
    f.seg(X, Y); f.dot(M); f.seg(C, M, "aux")
    if k == 1: f.right(M, C, Y, 7); f.tag(M, "M", at=120)
f.point(C, "C", at=200); f.point(P, "P", at=-40)
keep(f)

# Common tangents: external (left) and internal (right), with the slid radius making a right triangle.
def tangent_fig():
    f = Fig("common-tangents", "Two pairs of circles: on the left an external common tangent, on the right an internal one, each with the right triangle formed by sliding a radius",
            "Left: external tangent, $O_1K=r_1-r_2$. Right: internal tangent, $O_1K=r_1+r_2$. In both, $O_2K=T_1T_2$ and $O_1O_2=d$.",
            (-3.4, 22.0, -4.8, 4.2), width=640)
    # external: centers (0,0) r1=3, (8,0) r2=1.4; tangent below
    O1, O2, r1, r2 = (0.0, 0.0), (8.0, 0.0), 3.0, 1.8
    d = dist(O1, O2); th = math.acos((r1 - r2) / d)
    n = (math.cos(-th), math.sin(-th)); T1, T2 = pt(O1, n, r1), pt(O2, n, r2)
    assert close(dist(T1, T2), math.sqrt(d * d - (r1 - r2) ** 2))
    K = pt(O1, n, r1 - r2)
    f.circle(O1, r1); f.circle(O2, r2); f.seg(T1, T2, "key"); f.seg(O1, T1); f.seg(O2, T2); f.seg(O1, O2, "aux"); f.seg(O2, K, "aux")
    f.right(T1, O1, T2, 7); f.right(K, O1, O2, 7)
    f.point(O1, "O₁", at=150); f.point(O2, "O₂", at=90); f.point(T1, "T₁", at=-120); f.point(T2, "T₂", at=-60); f.point(K, "K", at=180)
    # internal: centers (12.6,0) r1=2.2, (16.2,0)... use smaller pair
    Q1, Q2, s1, s2 = (14.0, 0.0), (19.8, 0.0), 2.2, 1.9
    d = dist(Q1, Q2); th = math.acos((s1 + s2) / d)
    n = (math.cos(-th), math.sin(-th)); U1, U2 = pt(Q1, n, s1), pt(Q2, mul(n, -1), s2)
    assert close(dist(U1, U2), math.sqrt(d * d - (s1 + s2) ** 2))
    L = pt(Q1, n, s1 + s2)
    f.circle(Q1, s1); f.circle(Q2, s2); f.seg(U1, U2, "key"); f.seg(Q1, U1); f.seg(Q2, U2); f.seg(Q1, Q2, "aux"); f.seg(Q2, L, "aux"); f.seg(U1, L, "aux")
    f.right(L, Q1, Q2, 7)
    f.point(Q1, "O₁", at=150); f.point(Q2, "O₂", at=-20); f.point(U1, "T₁", at=200); f.point(U2, "T₂", at=30); f.point(L, "K", at=-90)
    return f
keep(tangent_fig())

# Three circles tangent to a line: radii 4, 1 and 4/9; touching points 2*sqrt(r1 r2) apart.
O1, O2, O3 = (0.0, 4.0), (4.0, 1.0), (8 / 3, 4 / 9)
assert close(dist(O1, O2), 5) and close(dist(O1, O3), 4 + 4 / 9) and close(dist(O2, O3), 1 + 4 / 9)
f = Fig("three-circles", "Circles of radii 4 and 1 tangent to each other and to a line, and a small circle in the gap tangent to both and to the line",
        "Touching points on the line: $2\\sqrt{4\\cdot1}=4$ apart for the two large circles, split as $2\\sqrt{4r}+2\\sqrt{r}$ by the small one. Dashed: the right triangle for the external tangent of the two large circles.",
        (-4.8, 6.0, -1.2, 8.8), width=380)
f.seg((-4.6, 0), (5.8, 0)); f.circle(O1, 4); f.circle(O2, 1); f.circle(O3, 4 / 9)
K = (0.0, 1.0); f.seg(O1, O2, "aux"); f.seg(O2, K, "aux"); f.seg(O1, K, "aux"); f.right(K, O1, O2, 7)
for c_ in (O1, O2, O3): f.dot((c_[0], 0))
f.dot(O1); f.dot(O2)
f.length((0, 0), (8 / 3, 0), "4√r", side=-1); f.length((8 / 3, 0), (4, 0), "2√r", side=-1)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_06.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
