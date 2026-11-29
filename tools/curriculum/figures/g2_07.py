#!/usr/bin/env python3
"""Figures for geometry-2/G2.7 (Law of Sines and Law of Cosines), drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.07-figures.js.

usage: python3 tools/curriculum/figures/g2_07.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.7"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.07-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def area(*p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[i][1] * p[(i + 1) % len(p)][0] for i in range(len(p)))) / 2
def ang(v, a, b):
    u, w = sub(a, v), sub(b, v); return math.degrees(math.acos(max(-1, min(1, dot(u, w) / (norm(u) * norm(w))))))
def circum(A, B, C):
    ax, ay = A; bx, by = B; cx, cy = C; d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    return (ux, uy)
def tri(*pts, role="given"):
    for i in range(len(pts)): f.seg(pts[i], pts[(i + 1) % len(pts)], role)
def sn(t): return math.sin(math.radians(t))

# ---- The sine area formula: the height from C is b sin A, for acute and for obtuse A ----
A, B, C = (0.0, 0.0), (6.0, 0.0), (2.0, 3.4); H = foot(C, A, B)
A2 = (9.6, 0.0); B2 = add(A2, (4.6, 0.0)); C2 = add(A2, (-1.8, 3.4)); H2 = foot(C2, A2, B2)
for (a, b, c, h) in ((A, B, C, H), (A2, B2, C2, H2)):
    assert close(dist(c, h), dist(a, c) * sn(ang(a, b, c)))
assert ang(A2, B2, C2) > 90
f = Fig("sine-area", "Two triangles ABC with the altitude CH: on the left H lies on side AB; on the right the angle at A is obtuse and H lies on the extension of BA beyond A",
        "The height from $C$ is $CH=b\\sin A$. Left: $A$ acute. Right: $A$ obtuse, $H$ outside the triangle, and $CH=b\\sin(180^\\circ-A)=b\\sin A$.",
        (-1.2, 15.2, -1.4, 4.4), width=460)
for (a, b, c, h, nm) in ((A, B, C, H, ""), (A2, B2, C2, H2, "")):
    f.poly([a, b, c], "ff"); tri(a, b, c); f.seg(c, h, "key"); f.right(h, c, b if h is H else a, 9)
f.seg(H2, A2, "aux")
f.angle(A, B, C, 1, 22); f.angle(A2, B2, C2, 1, 18)
for X_, n, at in ((A, "A", 210), (B, "B", -30), (C, "C", 90), (H, "H", -90)): f.point(X_, n, at=at)
for X_, n, at in ((A2, "A", -60), (B2, "B", -30), (C2, "C", 90), (H2, "H", 210)): f.point(X_, n, at=at)
f.length(A, C, "b", side=1, italic=True); f.length(C2, A2, "b", side=-1, italic=True)
keep(f)

# ---- The extended law: the diameter BD makes angle BDC equal to A and angle BCD right ----
O = (0.0, 0.0); Rr = 3.0
A, B, C = mul(deg(110), Rr), mul(deg(215), Rr), mul(deg(-35), Rr); D = mul(B, -1)
assert close(ang(D, B, C), ang(A, B, C)) and close(ang(C, B, D), 90) and close(dist(B, C), 2 * Rr * sn(ang(A, B, C)))
f = Fig("extended", "Triangle ABC inscribed in a circle with center O; the diameter BD is drawn and triangle BCD has a right angle at C",
        "The diameter $BD$ makes $\\angle BDC=\\angle BAC$ (the same arc $BC$) and $\\angle BCD=90^\\circ$, so $a=BC=2R\\sin A$.",
        (-4.2, 4.2, -4.0, 4.0), width=340)
f.circle(O, Rr, "aux"); tri(A, B, C); f.seg(B, D, "key2"); f.seg(C, D, "key2"); f.seg(B, C, "key")
f.right(C, B, D, 10); f.angle(A, B, C, 1, 22); f.angle(D, B, C, 1, 22)
for X_, n in ((A, "A"), (B, "B"), (C, "C"), (D, "D")): f.point(X_, n, O)
f.point(O, "O", at=60); f.length(O, B, "R", side=1, italic=True)
keep(f)

# ---- The law of cosines by coordinates ----
Aa = 62.0; b, c = 4.4, 6.0
A, B = (0.0, 0.0), (c, 0.0); C = mul(deg(Aa), b); H = (C[0], 0.0)
a = dist(B, C); assert close(a * a, b * b + c * c - 2 * b * c * math.cos(math.radians(Aa)))
f = Fig("cosines", "Triangle ABC with A at the origin and AB along the x-axis; the foot H of the perpendicular from C splits AB into b cos A and c minus b cos A",
        "With $A$ at the origin and $B=(c,0)$, the vertex $C$ is $(b\\cos A,\\,b\\sin A)$. The right triangle $CHB$ gives $a^2=(c-b\\cos A)^2+(b\\sin A)^2$.",
        (-1.0, 7.0, -1.4, 4.6), width=380)
f.poly([C, H, B], "ff"); tri(A, B, C); f.seg(C, H, "aux"); f.seg(B, C, "key"); f.right(H, C, B, 9); f.angle(A, B, C, 1, 22)
for X_, n, at in ((A, "A", 210), (B, "B", -30), (C, "C", 90), (H, "H", -90)): f.point(X_, n, at=at)
f.length(A, C, "b", side=1, italic=True); f.length(C, B, "a", side=1, italic=True); f.length(A, B, "c", side=-1, italic=True)
keep(f)

# ---- SSA: the circle of radius a about C meets the ray from A twice ----
Aa = 34.0; b, a = 6.0, 4.0
A = (0.0, 0.0); C = mul(deg(Aa), b); h = C[1]; assert h < a < b
xs = [C[0] - math.sqrt(a * a - h * h), C[0] + math.sqrt(a * a - h * h)]; B1, B2 = (xs[0], 0.0), (xs[1], 0.0)
assert all(close(dist(C, X_), a) for X_ in (B1, B2)) and xs[0] > 0
f = Fig("ssa", "Angle A with C on one ray at distance b; the circle of radius a about C meets the other ray at two points B prime and B, giving two triangles",
        "Given $A$, $b=AC$ and $a$, the vertex $B$ is where the circle of radius $a$ about $C$ meets the ray. Here $b\\sin A<a<b$: two triangles, $ABC$ and $AB'C$. Triangle $CB'B$ is isosceles, so the angles at $B$ and $B'$ in the two triangles are supplementary.",
        (-0.8, 10.2, -1.4, 8.0), width=400)
f.circle(C, a, "aux"); f.seg(A, (10.0, 0.0)); f.seg(A, C); f.seg(C, B1, "key"); f.seg(C, B2, "key2"); f.seg(C, (C[0], 0.0), "aux")
f.right((C[0], 0.0), C, B2, 8); f.angle(A, B2, C, 1, 24)
for X_, n, at in ((A, "A", 200), (C, "C", 90), (B1, "B′", -110), (B2, "B", -70)): f.point(X_, n, at=at)
f.length(A, C, "b", side=1, italic=True); f.length(C, B1, "a", side=-1, italic=True); f.length(C, B2, "a", side=1, italic=True)
keep(f)

# ---- Stewart by cosines: the angles at D are supplementary ----
B, C = (0.0, 0.0), (7.0, 0.0); A = (2.4, 4.0); D = (4.4, 0.0)
m_, n_, d_ = dist(B, D), dist(D, C), dist(A, D); bb, cc, aa = dist(C, A), dist(A, B), dist(B, C)
assert close(bb * bb * m_ + cc * cc * n_, aa * (d_ * d_ + m_ * n_)) and close(ang(D, A, B) + ang(D, A, C), 180)
f = Fig("stewart", "Triangle ABC with a cevian AD; D divides BC into m and n, and the two angles at D are supplementary",
        "The cevian $AD=d$ splits $BC$ into $BD=m$ and $DC=n$. The angles $\\angle ADB$ and $\\angle ADC$ are supplementary, so their cosines are opposite.",
        (-1.0, 8.0, -1.4, 5.0), width=380)
tri(A, B, C); f.seg(A, D, "key"); f.angle(D, A, B, 1, 20, "key"); f.angle(D, A, C, 2, 18, "key2")
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (D, "D", -90)): f.point(X_, n, at=at)
f.length(B, D, "m", side=-1, italic=True); f.length(D, C, "n", side=-1, italic=True); f.length(A, D, "d", side=-1, italic=True)
f.length(A, B, "c", side=1, italic=True); f.length(C, A, "b", side=1, italic=True)
keep(f)

# ---- Bretschneider: two triangles on the diagonal BD ----
A, B, C, D = (0.0, 0.0), (6.4, 0.0), (7.4, 4.0), (1.4, 4.6)
a, b_, c, d = dist(A, B), dist(B, C), dist(C, D), dist(D, A); s = (a + b_ + c + d) / 2
K = area(A, B, C, D); al, ga = ang(A, B, D), ang(C, B, D)
assert close(K * K, (s - a) * (s - b_) * (s - c) * (s - d) - a * b_ * c * d * math.cos(math.radians((al + ga) / 2)) ** 2)
f = Fig("bretschneider", "A convex quadrilateral ABCD with sides a, b, c, d and the diagonal BD splitting it into triangles ABD and CBD",
        "The diagonal $BD$ splits $ABCD$ into $\\triangle ABD$ (sides $a$, $d$, angle $A$) and $\\triangle CBD$ (sides $b$, $c$, angle $C$). Both give $BD^2$ by the law of cosines.",
        (-1.0, 8.6, -1.4, 5.8), width=380)
f.poly([A, B, D], "ff"); f.poly([C, B, D], "ff2"); tri(A, B, C, D); f.seg(B, D, "aux")
f.angle(A, B, D, 1, 22, "key"); f.angle(C, B, D, 1, 22, "key2")
for X_, n, at in ((A, "A", 210), (B, "B", -30), (C, "C", 30), (D, "D", 135)): f.point(X_, n, at=at)
f.length(A, B, "a", side=-1, italic=True); f.length(B, C, "b", side=-1, italic=True); f.length(C, D, "c", side=-1, italic=True); f.length(D, A, "d", side=-1, italic=True)
keep(f)

# ---- Trigonometric Ceva ----
A, B, C = (2.2, 5.2), (0.0, 0.0), (7.6, 0.0); M = (3.4, 1.9)
def meet(p, q, r, s_):
    d1, d2 = sub(q, p), sub(s_, r); den = d1[0] * d2[1] - d1[1] * d2[0]
    t = ((r[0] - p[0]) * d2[1] - (r[1] - p[1]) * d2[0]) / den; return pt(p, d1, t)
Dp, Ep, Fp = meet(A, M, B, C), meet(B, M, C, A), meet(C, M, A, B)
assert close(dist(B, Dp) / dist(Dp, C) * dist(C, Ep) / dist(Ep, A) * dist(A, Fp) / dist(Fp, B), 1)
assert close(sn(ang(A, B, M)) / sn(ang(A, M, C)) * sn(ang(B, C, M)) / sn(ang(B, M, A)) * sn(ang(C, A, M)) / sn(ang(C, M, B)), 1)
assert close(dist(B, Dp) / dist(Dp, C), area(A, B, M) / area(A, C, M))
f = Fig("ceva", "Triangle ABC with an interior point M; the lines AM, BM and CM meet the opposite sides at D, E and F; each vertex angle is split in two",
        "The cevians through $M$ split each angle of $\\triangle ABC$ in two. $\\frac{BD}{DC}=\\frac{[ABM]}{[ACM]}$, and the sine area formula turns each area into sines of the angles at $A$.",
        (-1.0, 8.6, -1.4, 6.2), width=380)
f.poly([A, B, M], "ff"); f.poly([A, C, M], "ff2"); tri(A, B, C); f.seg(A, Dp, "key"); f.seg(B, Ep, "aux"); f.seg(C, Fp, "aux")
f.angle(A, B, M, 1, 30, "key"); f.angle(A, M, C, 2, 30, "key2")
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (M, "M", 0), (Dp, "D", -90), (Ep, "E", 30), (Fp, "F", 150)): f.point(X_, n, at=at)
keep(f)

# ---- Example: 2008 HMMT February Geometry 4 (solution figure) ----
B, D, C = (0.0, 0.0), (14.0, 0.0), (18.0, 0.0); A = (9.0, 12.0); Mq = (9.0, 0.0)
assert close(dist(A, D), 13) and close(dist(A, B), dist(A, C)) and close(area(A, B, C), 108)
assert close(dist(circum(A, D, B), B), dist(circum(A, D, C), C))
f = Fig("hmmt08", "Triangle ABC with D on BC, DB = 14, DC = 4, DA = 13; the altitude AM from A meets BC at its midpoint M, with MD = 5 and AM = 12",
        "Equal circles force $\\sin B=\\sin C$, so $AB=AC$ and the foot $M$ of the altitude is the midpoint of $BC$: $BM=9$, $MD=5$, $AM=12$.",
        (-1.2, 19.4, -2.6, 13.4), width=420)
tri(A, B, C); f.seg(A, D); f.seg(A, Mq, "key"); f.right(Mq, A, C, 9)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (D, "D", -90), (Mq, "M", -90)): f.point(X_, n, at=at)
f.length(Mq, D, "5", side=-1); f.length(D, C, "4", side=-1); f.length(A, D, "13", side=-1); f.length(A, Mq, "12", side=1); f.length(B, Mq, "9", side=-1)
keep(f)

# ---- Challenge: 2005 AIME I 7 (solution figure) ----
x = 9 + math.sqrt(141)
A, B = (0.0, 0.0), (x, 0.0); E = (x / 2, x * math.sqrt(3) / 2); D = mul(deg(60), 10.0); C = add(B, mul(deg(120), 8.0))
assert close(dist(C, D), 12) and close(dist(A, E), x) and close(dist(B, E), x)
f = Fig("aime05", "Quadrilateral ABCD with angles of 60 degrees at A and B; the lines AD and BC meet at E, forming an equilateral triangle ABE",
        "Extending $AD$ and $BC$ to meet at $E$ gives an equilateral triangle $ABE$; then $DE=AB-10$, $CE=AB-8$ and $\\angle E=60^\\circ$.",
        (-1.5, 22.5, -2.0, 20.0), width=380)
f.poly([D, C, E], "ff"); tri(A, B, C, D); f.seg(D, E, "aux"); f.seg(C, E, "aux"); f.seg(C, D, "key")
for X_, n, at in ((A, "A", 210), (B, "B", -30), (C, "C", 0), (D, "D", 180), (E, "E", 90)): f.point(X_, n, at=at)
f.length(A, D, "10", side=1); f.length(C, B, "8", side=1); f.length(D, C, "12", side=-1)
keep(f)

# ---- Challenge: 2012 CHMMC Fall 12 (solution figure) ----
# P inside with PA = x, PB = y, PC = z and 120 degrees between each pair; then AB = 3, BC = 4, CA = 5
def solve_xyz():
    import itertools
    xv, yv, zv = 1.0, 2.0, 3.0
    for _ in range(200):
        F = [xv * xv + yv * yv + xv * yv - 9, yv * yv + zv * zv + yv * zv - 16, xv * xv + zv * zv + xv * zv - 25]
        J = [[2 * xv + yv, 2 * yv + xv, 0], [0, 2 * yv + zv, 2 * zv + yv], [2 * xv + zv, 0, 2 * zv + xv]]
        det = lambda m: m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
        Dt = det(J); sol = []
        for k in range(3):
            Mk = [row[:] for row in J]
            for i in range(3): Mk[i][k] = F[i]
            sol.append(det(Mk) / Dt)
        xv, yv, zv = xv - sol[0], yv - sol[1], zv - sol[2]
    return xv, yv, zv
xv, yv, zv = solve_xyz(); Pp = (0.0, 0.0)
A, B, C = mul(deg(90), xv), mul(deg(210), yv), mul(deg(330), zv)
assert close(dist(A, B), 3) and close(dist(B, C), 4) and close(dist(C, A), 5)
f = Fig("chmmc", "A point P inside a 3-4-5 right triangle ABC with PA = x, PB = y, PC = z and angles of 120 degrees between PA, PB and PC",
        "With $\\angle APB=\\angle BPC=\\angle CPA=120^\\circ$, the law of cosines turns the three equations into $AB=3$, $BC=4$, $CA=5$.",
        (min(B[0], A[0]) - .8, C[0] + .8, C[1] - .8, A[1] + .8), width=360)
f.poly([A, B, C], "ff"); tri(A, B, C); f.seg(Pp, A, "key"); f.seg(Pp, B, "key"); f.seg(Pp, C, "key")
f.angle(Pp, A, B, 1, 16, "key2")
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (Pp, "P", -90)): f.point(X_, n, at=at)
f.length(Pp, A, "x", side=1, italic=True); f.length(Pp, B, "y", side=-1, italic=True); f.length(Pp, C, "z", side=1, italic=True)
f.length(A, B, "3", side=-1); f.length(B, C, "4", side=-1); f.length(C, A, "5", side=-1)
keep(f)

# ---- Challenge: 2017 HMMT November General 9 (solution figure) ----
O = (0.0, 0.0); Ap = (3.0, 0.0); Cp = (0.0, 10.0)
# the minimum: B at distance 7 on segment AC
t = 0.5; L_ = dist(Ap, Cp)
for _ in range(200):
    Bp = lerp(Ap, Cp, t); t += (7 - dist(O, Bp)) / L_ * 0.5
Bp = lerp(Ap, Cp, t); assert close(dist(O, Bp), 7, 1e-9)
th = math.degrees(math.atan2(Bp[1], Bp[0])); xq = math.cos(math.radians(th))
assert close(dist(Ap, Bp), math.sqrt(58 - 42 * xq)) and close(dist(Bp, Cp), math.sqrt(149 - 140 * math.sqrt(1 - xq * xq))) and close(L_, math.sqrt(109))
f = Fig("hmmt17", "Points A and C on perpendicular rays from O at distances 3 and 10, and B at distance 7 from O on segment AC, making angle theta with OA",
        "$OA=3$, $OB=7$, $OC=10$, $\\angle AOB=\\theta$ with $\\cos\\theta=x$ and $\\angle BOC=90^\\circ-\\theta$. The two roots are $AB$ and $BC$, and $AB+BC\\ge AC$.",
        (-1.6, 8.0, -1.6, 11.0), width=320)
f.seg(O, (5.0, 0.0), "aux"); f.seg(O, (0.0, 10.8), "aux"); f.seg(O, Bp); f.seg(Ap, Bp, "key"); f.seg(Bp, Cp, "key"); f.seg(Ap, Cp, "key2")
f.right(O, Ap, Cp, 10); f.angle(O, Ap, Bp, 1, 26)
for X_, n, at in ((O, "O", 225), (Ap, "A", -60), (Bp, "B", 30), (Cp, "C", 180)): f.point(X_, n, at=at)
f.length(O, Ap, "3", side=-1); f.length(O, Bp, "7", side=-1); f.length(O, Cp, "10", side=1); f.angle_label(O, Ap, Bp, "θ", 26)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_07.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
