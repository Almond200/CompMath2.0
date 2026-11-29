#!/usr/bin/env python3
"""Figures for geometry-2/G2.1 (Polygons), drawn with figlib from exact coordinates. Each figure asserts
the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.01-figures.js.

usage: python3 tools/curriculum/figures/g2_01.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.1"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.01-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def reg(n, r=1.0, start=90.0, c=(0.0, 0.0)): return [add(c, mul(deg(start + 360.0 * k / n), r)) for k in range(n)]
def polygon(f, pts, role="given"):
    for i in range(len(pts)): f.seg(pts[i], pts[(i + 1) % len(pts)], role)
def area(pts): return abs(sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[i][1] * pts[(i + 1) % len(pts)][0] for i in range(len(pts)))) / 2
def inter(p1, p2, p3, p4):
    d1, d2 = sub(p2, p1), sub(p4, p3); den = d1[0] * d2[1] - d1[1] * d2[0]
    t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / den
    return pt(p1, d1, t)

# The center of a regular pentagon: circumradius to a vertex, apothem to the midpoint of a side.
P5 = reg(5, 4.0, 90); O = (0.0, 0.0); M = lerp(P5[2], P5[3], .5)
R_, a_ = dist(O, P5[2]), dist(O, M); s_ = dist(P5[2], P5[3])
assert close(R_ ** 2, a_ ** 2 + (s_ / 2) ** 2)
f = Fig("center", "A regular pentagon with its center O, a circumradius OC to a vertex and the apothem OM to the midpoint of side CD, at a right angle",
        "The center $O$ is equally far from the vertices ($R=OC$) and from the sides ($a=OM$). The right triangle $OMC$ gives $R^2=a^2+\\left(\\frac s2\\right)^2$.",
        (-5.2, 5.2, -4.6, 5.2), width=360)
f.circle(O, R_, "aux"); polygon(f, P5)
for X_ in P5:
    if X_ is not P5[2]: f.seg(O, X_, "aux")
f.seg(O, P5[2], "key"); f.seg(O, M, "key2"); f.right(M, O, P5[3], 9)
for X_, n in zip(P5, "ABCDE"): f.point(X_, n, O)
f.point(O, "O", at=150); f.point(M, "M", at=-90)
f.length(O, P5[2], "R", side=-1, italic=True); f.length(O, M, "a", side=1, italic=True)
keep(f)

# The regular hexagon as six equilateral triangles, with the triangular grid through the center.
H = reg(6, 4.0, 0)
assert all(close(dist(H[i], H[(i + 1) % 6]), 4.0) for i in range(6)) and close(area(H), 1.5 * math.sqrt(3) * 16)
f = Fig("hexagon", "A regular hexagon divided into six equilateral triangles by segments from its center, and the short diagonal AC drawn",
        "Six equilateral triangles of side $s$ meet at the center, so $R=s$. The short diagonal $AC$ has length $\\sqrt3\\,s$; opposite sides are $\\sqrt3\\,s$ apart.",
        (-5.2, 5.2, -4.6, 4.8), width=360)
polygon(f, H)
for X_ in H: f.seg(O, X_, "aux")
f.seg(H[0], H[2], "key")
for X_, n in zip(H, "ABCDEF"): f.point(X_, n, O)
f.point(O, "O", at=-90)
keep(f)

# Triangles sharing an angle: D on AB, E on AC (left), and E on the extension of CA beyond A (right).
A, B, C = (0.0, 0.0), (5.2, 0.0), (1.6, 3.6)
D, E = lerp(A, B, .55), lerp(A, C, .6)
A2 = (8.4, 0.0); B2 = add(A2, (5.2, 0.0)); C2 = add(A2, (1.6, 3.6)); D2 = lerp(A2, B2, .6); E2 = lerp(A2, C2, -.55)
for (a, b, c, dd, ee) in ((A, B, C, D, E), (A2, B2, C2, D2, E2)):
    ratio = area([a, dd, ee]) / area([a, b, c]); assert close(ratio, abs(dist(a, dd) / dist(a, b)) * dist(a, ee) / dist(a, c))
f = Fig("shared", "Two triangles ABC, each with a smaller triangle ADE sharing the vertex A; on the right, E lies on the extension of CA beyond A",
        "Left: $D$ on $AB$, $E$ on $AC$. Right: $E$ on the ray opposite to $AC$, so the angle at $A$ is supplementary. In both, $\\frac{[ADE]}{[ABC]}=\\frac{AD\\cdot AE}{AB\\cdot AC}$.",
        (-0.8, 14.4, -2.8, 4.4), width=540)
for (a, b, c, dd, ee) in ((A, B, C, D, E), (A2, B2, C2, D2, E2)):
    f.poly([a, dd, ee], "ff"); polygon(f, [a, b, c]); f.seg(dd, ee, "key")
f.seg(A2, E2, "aux")
for X_, n, at in ((A, "A", 210), (B, "B", -30), (C, "C", 90), (D, "D", -90), (E, "E", 150)): f.point(X_, n, at=at)
for X_, n, at in ((A2, "A", 120), (B2, "B", -30), (C2, "C", 90), (D2, "D", -90), (E2, "E", 210)): f.point(X_, n, at=at)
keep(f)

# The dodecagon: a central hexagon, six squares on its sides and six equilateral triangles in the gaps.
s = 2.0; Hx = reg(6, s, 0)
outer = []
for i in range(6):
    a, b = Hx[i], Hx[(i + 1) % 6]; u = unit(perp(sub(b, a)))
    if dot(u, lerp(a, b, .5)) < 0: u = mul(u, -1)
    outer += [add(a, mul(u, s)), add(b, mul(u, s))]
assert all(close(dist(outer[i], outer[(i + 1) % 12]), s) for i in range(12))
assert close(area(outer), (6 + 3 * math.sqrt(3)) * s * s)
f = Fig("dodecagon", "A regular dodecagon cut into a central regular hexagon, six squares on the hexagon's sides and six equilateral triangles between the squares",
        "A regular dodecagon of side $s$: a hexagon, six squares and six equilateral triangles, all of side $s$. Its area is $(6+3\\sqrt3)s^2$.",
        (-4.6, 4.6, -4.6, 4.6), width=360)
for i in range(6):
    a, b = Hx[i], Hx[(i + 1) % 6]; f.poly([a, b, outer[2 * i + 1], outer[2 * i]], "ff")
polygon(f, outer); polygon(f, Hx, "key")
for i in range(6): f.seg(Hx[i], outer[2 * i], "aux"); f.seg(Hx[(i + 1) % 6], outer[2 * i + 1], "aux")
keep(f)

# The octagon as a square with four isosceles right corners removed.
s = 2.0; L = s * (1 + math.sqrt(2)); c = s / math.sqrt(2)
oct_ = [(c, 0), (c + s, 0), (L, c), (L, c + s), (c + s, L), (c, L), (0, c + s), (0, c)]
assert all(close(dist(oct_[i], oct_[(i + 1) % 8]), s) for i in range(8)) and close(area(oct_), 2 * (1 + math.sqrt(2)) * s * s)
f = Fig("octagon", "A regular octagon inside a square, the four corners of the square cut off as isosceles right triangles",
        "Extending alternate sides of a regular octagon of side $s$ gives a square of side $(1+\\sqrt2)s$; each corner is an isosceles right triangle with hypotenuse $s$.",
        (-0.8, 5.6, -0.8, 5.6), width=320)
sq = [(0, 0), (L, 0), (L, L), (0, L)]
for corner, i in zip(sq, (7, 1, 3, 5)): f.poly([oct_[i], corner, oct_[(i + 1) % 8]], "ff2")
polygon(f, sq, "aux"); polygon(f, oct_)
f.length(oct_[0], oct_[1], "s", side=-1, italic=True); f.length((0, 0), oct_[0], "s/√2", side=-1, italic=True)
keep(f)

# The pentagon: diagonals AC and BE cross at P; triangle ABP is similar to EAB, and EP = EA.
Q = reg(5, 4.0, 90); A_, E_, D_, C_, B_ = Q[0], Q[1], Q[2], Q[3], Q[4]       # A at the top; B, C, D, E clockwise
P = inter(A_, C_, B_, E_); s5, d5 = dist(A_, B_), dist(A_, C_)
assert close(d5 / s5, (1 + math.sqrt(5)) / 2) and close(dist(E_, P), s5) and close(dist(B_, P), s5 * s5 / d5)
f = Fig("pentagon", "A regular pentagon ABCDE with diagonals AC and BE crossing at P; triangle ABP is shaded",
        "$\\triangle ABP\\sim\\triangle EAB$ (angles $36^\\circ,36^\\circ,108^\\circ$) and $EP=EA$, which give $\\frac{BE}{AB}=\\varphi$.",
        (-5.0, 5.0, -4.4, 5.0), width=360)
f.poly([A_, B_, P], "ff"); polygon(f, [A_, B_, C_, D_, E_]); f.seg(A_, C_, "key"); f.seg(B_, E_, "key2")
for X_, n in ((A_, "A"), (B_, "B"), (C_, "C"), (D_, "D"), (E_, "E")): f.point(X_, n, O)
f.point(P, "P", at=-60)
keep(f)

# An equiangular hexagon (sides 1, 4, 2, 4, 1, 5) and the equilateral triangle from three alternate sides.
sides = [1, 4, 2, 4, 1, 5]; pts = [(0.0, 0.0)]
for i, Lh in enumerate(sides): pts.append(add(pts[-1], mul(deg(60 * i), Lh)))
assert close(pts[-1][0], 0) and close(pts[-1][1], 0)
hexe = pts[:6]
T1 = inter(hexe[0], hexe[1], hexe[2], hexe[3]); T2 = inter(hexe[2], hexe[3], hexe[4], hexe[5]); T3 = inter(hexe[4], hexe[5], hexe[0], hexe[1])
assert all(close(dist(p, q), 10) for p, q in ((T1, T2), (T2, T3), (T3, T1)))
f = Fig("equiangular", "An equiangular hexagon whose alternate sides are extended to form an equilateral triangle; the three cut-off corners are equilateral",
        "All angles $120^\\circ$, sides $1,4,2,4,1,5$. Extending sides $a_1,a_3,a_5$ gives an equilateral triangle of side $a_6+a_1+a_2=10$; the corners have sides $a_2,a_4,a_6$.",
        (-7.0, 6.0, -1.6, 9.6), width=380)
for tri in ([hexe[1], T1, hexe[2]], [hexe[3], T2, hexe[4]], [hexe[5], T3, hexe[0]]): f.poly(tri, "ff2")
polygon(f, [T1, T2, T3], "aux"); polygon(f, hexe, "key")
for X_, n in zip(hexe, "ABCDEF"): f.point(X_, n, ((T1[0] + T2[0] + T3[0]) / 3, (T1[1] + T2[1] + T3[1]) / 3))
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_01.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
