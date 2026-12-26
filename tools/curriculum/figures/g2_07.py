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

# ==== Example figures (batch 6 chapter pass) ====
def ray_pt(p, a_deg, t): return pt(p, deg(a_deg), t)

# 1967 AHSME 13: a, B and h_c are not independent: every A on the ray gives the same altitude from C.
B, C = (0.0, 0.0), (5.0, 0.0); u = deg(50)
As = [pt(B, u, t) for t in (2.2, 4.4, 6.6)]; H = foot(C, B, As[-1]); far = pt(B, u, 7.6)
assert all(close(dist(C, foot(C, B, a_)), 5 * sn(50)) for a_ in As)
f = Fig("ahsme67", "Side BC = a and a ray from B at angle B; three points A1, A2, A3 on the ray give three triangles, all with the same altitude CH from C to line AB",
        "Every point $A$ of the ray gives a triangle with the same $a$, the same angle $B$ and the same altitude $h_c=CH=a\\sin B$.",
        (-0.9, 6.2, -1.0, 6.4), width=340)
f.seg(B, C); f.seg(B, far)
for i, a_ in enumerate(As): f.seg(C, a_, "given" if i == 1 else "aux")
f.seg(C, H, "key"); f.right(H, C, B, 9); f.angle(B, C, far, 1, 24)
for i, a_ in enumerate(As): f.point(a_, f"A{'₁₂₃'[i]}", at=150)
f.point(B, "B", at=210); f.point(C, "C", at=-30); f.point(H, "H", at=60)
f.length(B, C, "a", side=-1, italic=True); f.length(C, H, "h", side=-1, italic=True)
keep(f)

# 2022 SMT Geometry 1: chords AC and BD cross at E; the four angles at E have one sine.
O, r = (0.0, 0.0), 3.0
A, B, C, D = (mul(deg(a_), r) for a_ in (165, 75, -15, 240))
E = meet(A, C, B, D)
assert 0 < dot(sub(E, A), sub(C, A)) < dot(sub(C, A), sub(C, A)) and 0 < dot(sub(E, B), sub(D, B)) < dot(sub(D, B), sub(D, B))
assert close(ang(E, A, B), ang(E, C, D)) and close(ang(E, A, D) + ang(E, A, B), 180)
f = Fig("smt22", "Two chords AC and BD of a circle crossing at E, cutting the quadrilateral into four triangles; vertical angles theta at E and the other two angles 180 degrees minus theta",
        "The angles at $E$ are $\\theta$, $180^\\circ-\\theta$, $\\theta$, $180^\\circ-\\theta$. Each of the four areas is $\\frac12$ times two segments from $E$ times $\\sin\\theta$.",
        (-3.8, 3.8, -3.6, 3.8), width=320)
f.circle(O, r, "aux"); f.poly([A, B, E], "ff"); f.poly([C, D, E], "ff"); f.poly([A, D, E], "ff2"); f.poly([B, C, E], "ff2")
f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A); f.seg(A, C, "key"); f.seg(B, D, "key")
f.angle(E, A, B, 1, 18); f.angle(E, C, D, 1, 18)
for X_, n in ((A, "A"), (B, "B"), (C, "C"), (D, "D")): f.point(X_, n, O)
f.point(E, "E", at=-100)
keep(f)

# The shared-side Example: B = 45, C = 30, AD = 2, angle ADB = 120.
s3 = math.sqrt(3)
D, B, C, A = (0.0, 0.0), (1 - s3, 0.0), (4.0, 0.0), (1.0, s3)
assert close(ang(B, A, C), 45) and close(ang(C, A, B), 30) and close(ang(D, A, B), 120) and close(ang(A, D, C), 90) and close(dist(A, D), 2)
f = Fig("shared", "Triangle ABC with angles 45 degrees at B and 30 degrees at C; the cevian AD of length 2 makes 120 degrees with DB, and angle DAC is right",
        "$AD=2$ is a side of both triangles. In $\\triangle ABD$ the angles are $45^\\circ$, $120^\\circ$, $15^\\circ$; in $\\triangle ADC$ they are $60^\\circ$, $30^\\circ$, $90^\\circ$.",
        (-1.3, 4.7, -0.9, 2.4), width=380)
f.poly([A, B, D], "ff"); f.poly([A, D, C], "ff2"); tri(A, B, C); f.seg(A, D, "key"); f.right(A, D, C, 9)
f.angle_label(B, A, C, "45°", 26); f.angle_label(C, A, B, "30°", 34); f.angle_label(D, A, B, "120°", 16)
f.point(A, "A", at=90); f.point(B, "B", at=200); f.point(C, "C", at=-20); f.point(D, "D", at=-90)
f.length(A, D, "2", side=1); f.length(B, D, "√3 − 1", side=-1); f.length(D, C, "4", side=-1)
keep(f)

# 2019 Lehigh 25: D the midpoint of BC, angles 30 and 15 at A; B = 105, C = 30.
B, C = (0.0, 0.0), (2.0, 0.0); D = (1.0, 0.0); A = mul(deg(105), 2 * sn(30) / sn(45))
assert close(ang(A, B, D), 30) and close(ang(A, D, C), 15) and close(ang(B, A, C), 105) and close(ang(C, A, B), 30)
f = Fig("lehigh19", "Triangle ABC with the median AD; angle BAD is 30 degrees, angle DAC is 15 degrees, and the triangle has angles 105 degrees at B and 30 degrees at C",
        "The median splits the $45^\\circ$ at $A$ into $30^\\circ$ (one arc) and $15^\\circ$ (two arcs). The law of sines in both halves, with the common side $AD$, gives $B=105^\\circ$.",
        (-1.0, 2.6, -0.6, 1.9), width=340)
tri(A, B, C); f.seg(A, D, "key"); f.ticks(B, D, 1); f.ticks(D, C, 1)
f.angle(A, B, D, 1, 34); f.angle(A, D, C, 2, 48)
f.angle_label(B, A, C, "105°", 20); f.angle_label(C, A, B, "30°", 34)
f.point(A, "A", at=90); f.point(B, "B", at=210); f.point(C, "C", at=-30); f.point(D, "D", at=-90)
keep(f)

# 2018 MBMT 5: angle C = 45, CB = 12 sqrt 2, AB = 13: two triangles, CA = 7 or 17.
C, B = (0.0, 0.0), (12.0, 12.0); A1, A2, H = (7.0, 0.0), (17.0, 0.0), (12.0, 0.0)
assert close(dist(A1, B), 13) and close(dist(A2, B), 13) and close(ang(C, A2, B), 45)
f = Fig("mbmt18", "Angle C of 45 degrees with CB = 12 root 2; the circle of radius 13 about B meets the other side at A1 and A2, with CA1 = 7 and CA2 = 17",
        "$AB=13$ reaches the side $CA$ twice, at $CA=7$ and $CA=17$, symmetric about the foot $H$. The two areas are $6\\cdot7=42$ and $6\\cdot17=102$.",
        (-1.4, 19.0, -2.6, 13.8), width=380)
f.poly([C, A1, B], "ff"); f.poly([A1, A2, B], "ff2"); f.seg(C, A2); f.seg(C, B); f.seg(B, A1, "key"); f.seg(B, A2, "key")
f.seg(B, H, "aux"); f.right(H, B, A2, 9); f.angle_label(C, A2, B, "45°", 34)
f.point(C, "C", at=200); f.point(B, "B", at=90); f.point(A1, "A₁", at=-90); f.point(A2, "A₂", at=-30); f.point(H, "H", at=-90)
f.length(B, A1, "13", side=1); f.length(A2, B, "13", side=1); f.length(C, B, "12√2", side=1); f.length(C, A1, "7", side=-1)
keep(f)

# The 13-14-15 triangle: altitude 12 splits 14 into 5 and 9; incircle radius 4.
B, C, A, H = (0.0, 0.0), (14.0, 0.0), (5.0, 12.0), (5.0, 0.0); I = (6.0, 4.0)
assert close(dist(A, B), 13) and close(dist(A, C), 15) and all(close(d_, 4) for d_ in (dist(I, foot(I, B, C)), dist(I, foot(I, C, A)), dist(I, foot(I, A, B))))
f = Fig("heron", "The 13-14-15 triangle with the altitude 12 from the vertex between the sides 13 and 15, splitting the side 14 into 5 and 9, and the incircle of radius 4",
        "The altitude $12$ splits the $13$–$14$–$15$ triangle into the right triangles $5$–$12$–$13$ and $9$–$12$–$15$: $K=84$, and $r=\\frac{84}{21}=4$.",
        (-1.4, 15.4, -1.8, 13.4), width=380)
tri(A, B, C); f.seg(A, H, "key"); f.right(H, A, C, 9); f.circle(I, 4, "aux"); f.dot(I); f.seg(I, foot(I, B, C), "aux")
f.point(A, "A", at=90); f.point(B, "B", at=210); f.point(C, "C", at=-30); f.point(H, "H", at=-90)
f.length(B, A, "13", side=1); f.length(A, C, "15", side=1); f.length(A, H, "12", side=1)
f.length(B, H, "5", side=-1); f.length(H, C, "9", side=-1); f.length(I, foot(I, B, C), "4", side=1)
keep(f)

# 2024 AMC 12A 19: cyclic ABCD with BC = CD = 3, DA = 5, angle D = 120: AC = 7, AB = 8, BD = 39/7.
Rr = 7 / s3
def chord_deg(s_): return 2 * math.degrees(math.asin(s_ / (2 * Rr)))
a0 = 200.0; Dp = mul(deg(a0), Rr); Cp = mul(deg(a0 - chord_deg(3)), Rr); Bp = mul(deg(a0 - 2 * chord_deg(3)), Rr); Ap = mul(deg(a0 + chord_deg(5)), Rr)
assert close(dist(Ap, Bp), 8) and close(dist(Ap, Cp), 7) and close(dist(Bp, Dp), 39 / 7) and close(ang(Dp, Cp, Ap), 120)
f = Fig("amc24", "Cyclic quadrilateral ABCD with BC = CD = 3, DA = 5, AB = 8 and the angle 120 degrees at D; the diagonals AC = 7 and BD = 39/7",
        "The law of cosines at $D$ (the $120^\\circ$ angle, one arc) gives $AC=7$, the opposite angle $B=60^\\circ$ (two arcs) gives $AB=8$, and Ptolemy gives $BD=\\frac{39}7$.",
        (-4.9, 4.9, -4.7, 4.9), width=340)
f.circle((0.0, 0.0), Rr, "aux"); f.seg(Ap, Bp); f.seg(Bp, Cp); f.seg(Cp, Dp); f.seg(Dp, Ap); f.seg(Ap, Cp, "key"); f.seg(Bp, Dp, "key2")
f.angle(Dp, Cp, Ap, 1, 20); f.angle(Bp, Ap, Cp, 2, 24)
for X_, n in ((Ap, "A"), (Bp, "B"), (Cp, "C"), (Dp, "D")): f.point(X_, n, (0.0, 0.0))
f.length(Ap, Bp, "8", side=-1); f.length(Dp, Ap, "5", side=-1); f.length(Bp, Cp, "3", side=-1); f.length(Cp, Dp, "3", side=-1)
keep(f)

# 2011 AMC 12A 24: the cyclic quadrilateral with sides 14, 9, 7, 12 also has an incircle, of radius 2 sqrt 6.
sides = [14, 9, 7, 12]; sp_ = sum(sides) / 2; K4 = math.sqrt(math.prod(sp_ - x_ for x_ in sides))
a_, b_, c_, d_ = sides; Rq = math.sqrt((a_ * b_ + c_ * d_) * (a_ * c_ + b_ * d_) * (a_ * d_ + b_ * c_)) / (4 * K4)
cd = [2 * math.degrees(math.asin(x_ / (2 * Rq))) for x_ in sides]; assert close(sum(cd), 360, 1e-6)
P4 = []; t_ = 150.0
for x_ in cd: P4.append(mul(deg(t_), Rq)); t_ -= x_
A, B, C, D = P4
def bis(v, a, b): return add(v, add(unit(sub(a, v)), unit(sub(b, v))))
I = meet(A, bis(A, B, D), B, bis(B, A, C)); r4 = 2 * math.sqrt(6)
assert close(K4, 42 * math.sqrt(6)) and all(close(dist(I, foot(I, p_, q_)), r4, 1e-6) for p_, q_ in ((A, B), (B, C), (C, D), (D, A)))
f = Fig("amc11", "A quadrilateral with sides 14, 9, 7 and 12 inscribed in a circle and also circumscribed about a circle of radius 2 root 6",
        "The cyclic quadrilateral with sides $14$, $9$, $7$, $12$ has the largest area, $42\\sqrt6$, and since $14+7=9+12$ it also has an incircle, of radius $\\frac{42\\sqrt6}{21}=2\\sqrt6$.",
        (-8.6, 8.6, -8.4, 8.6), width=360)
f.circle((0.0, 0.0), Rq, "aux"); f.poly([A, B, C, D]); f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A)
f.circle(I, r4, "key"); f.dot(I); Tq = foot(I, A, B); f.seg(I, Tq, "key"); f.right(Tq, I, A, 8)
for X_, n in ((A, "A"), (B, "B"), (C, "C"), (D, "D")): f.point(X_, n, (0.0, 0.0))
f.length(A, B, "14", side=-1); f.length(B, C, "9", side=-1); f.length(C, D, "7", side=-1); f.length(D, A, "12", side=-1)
f.length(I, Tq, "2√6", side=1)
keep(f)

# Trigonometric Ceva for the altitudes: at A the altitude splits angle A into 90 - B and 90 - C.
A, B, C = (3.0, 3 * math.tan(math.radians(50))), (0.0, 0.0), (6.0, 0.0)
Da, Eb, Fc = foot(A, B, C), foot(B, C, A), foot(C, A, B); Hh = meet(A, Da, B, Eb)
assert close(ang(A, B, Da), 90 - ang(B, A, C)) and close(ang(A, Da, C), 90 - ang(C, A, B)) and close(dot(sub(Hh, C), sub(A, B)), 0)
assert max(ang(A, B, C), ang(B, A, C), ang(C, A, B)) < 90
f = Fig("altitudes", "An acute triangle ABC with its three altitudes meeting at H; at A the altitude splits angle A into 90 degrees minus B and 90 degrees minus C",
        "In the right triangle $ABD$ the angle at $A$ (two arcs) is $90^\\circ-B$; likewise $\\angle DAC=90^\\circ-C$, and the same happens at $B$ and $C$. The sines in trigonometric Ceva become cosines, which cancel.",
        (-0.9, 6.9, -1.0, 4.5), width=360)
tri(A, B, C); f.seg(A, Da, "key"); f.seg(B, Eb, "aux"); f.seg(C, Fc, "aux"); f.right(Da, A, C, 8)
f.poly([A, B, Da], "ff"); f.angle(B, Da, A, 1, 24); f.angle(A, B, Da, 2, 40)
f.point(A, "A", at=90); f.point(B, "B", at=210); f.point(C, "C", at=-30); f.point(Da, "D", at=-90); f.point(Hh, "H", at=200)
keep(f)

# 2009 PUMaC A G8: angles 10, 40 at A, 20 at B, 30 at C around M; the answer angle MBC = 60.
A, B = (0.0, 0.0), (6.0, 0.0)
M = meet(A, ray_pt(A, 10, 1), B, ray_pt(B, 160, 1)); C = meet(A, ray_pt(A, 50, 1), B, ray_pt(B, 100, 1))
assert close(ang(C, A, M), 30, 1e-6) and close(ang(B, M, C), 60, 1e-6) and close(ang(A, M, C), 40, 1e-6)
f = Fig("pumac09", "Triangle ABC with an interior point M; the given angles are MAB = 10, MAC = 40, MBA = 20 and MCA = 30 degrees, and x = angle MBC is unknown",
        "Given: $\\angle MAB=10^\\circ$ (one arc), $\\angle MAC=40^\\circ$, $\\angle MBA=20^\\circ$ (two arcs), $\\angle MCA=30^\\circ$; $x=\\angle MBC$ and $\\angle MCB=80^\\circ-x$ are not. Angle chasing gives only their sum.",
        (-0.9, 7.0, -0.9, 6.8), width=360)
tri(A, B, C); f.seg(A, M, "aux"); f.seg(B, M, "aux"); f.seg(C, M, "aux")
f.angle(A, B, M, 1, 60); f.angle_label(A, M, C, "40°", 44); f.angle(B, M, A, 2, 44)
f.angle_label(B, C, M, "x", 34); f.angle_label(C, A, M, "30°", 96)
f.point(A, "A", at=210); f.point(B, "B", at=-30); f.point(C, "C", at=90); f.point(M, "M", at=-80)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0)
def sas(c, A, b): return {"A": O, "B": (float(c), 0.0), "C": mul(deg(A), b)}   # AB = c on the axis, angle A, AC = b
def acute(a, b, c): return math.degrees(math.acos((b * b + c * c - a * a) / (2 * b * c)))   # angle opposite a
Z = sas(10, 150, 7); Z["H"] = foot(Z["C"], O, Z["B"]); assert near(dist(Z["C"], Z["H"]), 3.5)
keep(draw("c-open", "A triangle with sides 7 and 10 around a 150-degree angle and the altitude to the extended side", "The altitude makes a $30^\\circ$–$60^\\circ$–$90^\\circ$ triangle with hypotenuse $7$.", Z, given="ABCA", key="CH", aux="AH", right="H:CA", ang="A:BC=150°", lens="AC!=7; AB=10", names={"A": "", "B": "", "C": "", "H": ""}))
h = 5.0; Z = {"A": O, "C": mul(deg(30), 10)}; Z["C"] = (Z["C"][0], Z["C"][1]); Z["H"] = (Z["C"][0], 0.0); x = math.sqrt(49 - 25); Z["B₁"], Z["B₂"] = (Z["H"][0] - x, 0.0), (Z["H"][0] + x, 0.0); Z["e"] = (15.5, 0.0); assert near(Z["C"][1], h) and Z["B₁"][0] > 0
keep(draw("p-ssa", "The ray from A at 30 degrees to AC = 10 and the circle about C with radius a cutting the ray twice", "Both $B_1$ and $B_2$ are at distance $a$ from $C$. Here $a=7$.", Z, given="Ae AC", key="C-B₁", key2="C-B₂", aux="CH", right="H:AC", ang="A:eC=30°", circ=[("C", 7, "aux")], lens="AC=10", hide="e", at={"B₁": -90, "B₂": -60, "H": -90, "A": 200, "C": 90}, rad=34))
Z = sas(8, 30, 6); Z["H"] = foot(Z["C"], Z["A"], Z["B"]); assert near(dist(Z["C"], Z["H"]), 3)
keep(draw("c-sinarea", "A triangle with sides 6 and 8 around a 30-degree angle", "The altitude to the side $8$ is $6\\sin30^\\circ=3$.", Z, given="ABCA", key="CH", right="H:CA", ang="A:BC=30°", lens="AC=6; AB=8; CH!=3", names={"A": "", "B": "", "C": "", "H": ""}, rad=34))
Z = {"A": O, "B": (8.0, 0.0), "C": mul(deg(30), 6), "D": mul(deg(150), 6)}; assert near(polyarea([O, Z["B"], Z["C"]]), 12) and near(polyarea([O, Z["B"], Z["D"]]), 12)
Z["h"], Z["k"] = foot(Z["C"], O, Z["B"]), foot(Z["D"], O, Z["B"])
keep(draw("c-sinamb", "Two triangles on the same side 8, one with a 30-degree angle and one with a 150-degree angle beside a side 6", "Equal heights over the same base $8$.", Z, given="AB", key="ACB", key2="ADB", aux="Ch Dk kA", lens="AB=8; AC+=6; AD=6", names={k: "" for k in "ABCD"}, hide="h k"))
s = math.sqrt(3); Z = {"O": O, "C": mul(deg(210), 4), "W": mul(deg(-30), 4), "I": (9.0, 0.0), "P": add((9.0, 0.0), mul(deg(240), 4)), "G": add((9.0, 0.0), mul(deg(-60), 4))}; assert near(polyarea([Z[k] for k in "COW"]), polyarea([Z[k] for k in "PIG"]))
keep(draw("p-armlloc14", "Isosceles triangles COW and PIG with legs 2014 and apex angles 120 and 60 degrees", "Four equal legs, and apex angles that add to $180^\\circ$.", Z, given="COWC PIGP", ticks="OC OW IP IG", ang="O:CW=2θ I:PG=θ", at={"O": 90, "I": 90, "C": 200, "W": -60, "P": 225, "G": -45}))
c_ = math.sqrt(1 - 4 / 9); Z = {"B": (-5.0, 0.0), "C": (5.0, 0.0), "M": O, "A": (9 * c_, 6.0)}; assert near(norm(Z["A"]), 9) and near(polyarea([Z[k] for k in "ABC"]), 30)
keep(draw("p-amc12", "A triangle with side BC = 10 and the median AM = 9 making the acute angle theta with it", "The median cuts the triangle into two triangles of area $15$.", Z, given="ABCA", key="AM", fill="AMC", ang="M:CA=θ", ticks="BM MC", lens="BM=5; MC=5; AM+=9"))
Z = {"C": O, "A": (0.0, 5.0), "B": (5.0, 0.0)}; Z["D"] = meet(O, deg(60), Z["A"], Z["B"]); Z["E"] = meet(O, deg(30), Z["A"], Z["B"]); assert near(polyarea([O, Z["D"], Z["E"]]), (50 - 25 * s) / 2)
keep(draw("p-amc15", "The isosceles right triangle ABC with the trisectors of the right angle meeting AB at D and E", "The three angles at $C$ are $30^\\circ$ each.", Z, given="ABCA", key="CD CE", fill="CDE", ang="C:EB C:DE C:AD", lens="CA=5; CB=5", at={"D": 60, "E": 40}))
Z = {"A": O, "B": (6 * math.sin(math.radians(105)) / .5, 0.0), "C": mul(deg(30), 6 * math.sqrt(2))}; assert near(dist(Z["B"], Z["C"]), 6)
keep(draw("c-los", "Triangle ABC with angles 30 degrees at A and 45 degrees at B and BC = 6", "The side $6$ is opposite the $30^\\circ$ angle.", Z, given="ABCA", key="CA", ang="A:BC=30° B:CA=45°", lens="BC=6; CA=b", rad=34))
Z = {"A": O, "B": (4.0, 0.0), "C": mul(deg(30), 4 * math.cos(math.radians(30)))}; assert near(dist(Z["B"], Z["C"]), 2)
keep(draw("p-umd00", "The 30-60-90 triangle ABC with the right angle at C", "The angles $30^\\circ$, $60^\\circ$, $90^\\circ$ have ratio $1:2:3$.", Z, given="ABCA", right="C:AB", ang="A:BC=30° B:CA=60°", key="AB", key2="BC", rad=30))
hh = 21.0; Z = {"C": (0.0, 21.0), "H": O, "A": (-28.0, 0.0), "B": (20.0, 0.0)}; assert near(dist(Z["A"], Z["C"]), 35) and near(dist(Z["B"], Z["C"]), 29)
keep(draw("p-lehigh08", "Triangle ABC with the altitude from C, cut into right triangles 21-28-35 and 20-21-29", "With the altitude $21$, the two right triangles have hypotenuses $35$ and $29$.", Z, given="ABCA", aux="CH", right="H:CB", lens="AH=28; HB=20; CH+=21; AC=35; CB=29", at={"H": -90}))
Z = sas(2, 105, math.sqrt(2)); Z["D"] = meet(O, deg(15), Z["B"], Z["C"]); assert near(dist(Z["B"], Z["D"]), s - 1)
keep(draw("p-smt21", "Triangle ABC with angle A = 105 degrees and D on BC with angle CAD a right angle", "$AD$ cuts the $105^\\circ$ angle into $15^\\circ$ and $90^\\circ$.", Z, given="ABCA", key="AD", key2="BD", right="A:CD", ang="A:BD=15°", lens="AB=2; AC=√2", rad=52))
R = 5.0; Z = cyc("ABC", (100, 210, 330), R); assert near(dist(Z["B"], Z["C"]), 5 * s); Z["O"] = O
keep(draw("c-2R", "A triangle with a side 5 root 3 opposite a 60-degree angle in its circumcircle", "The central angle over the side is $120^\\circ$.", Z, given="ABCA", key="OB OC", circ=[(O, R, "aux")], ang="A:BC=60°", ang2="O:BC=120°", lens="BC=5√3", rad=40))
Z = cyc("ABC", (200, 240, 300), 12); Z["O"] = O; assert near(dist(Z["B"], Z["C"]), 12); Z = cyc("ABC", (110, 240, 300), 12); Z["O"] = O; assert near(angle_at(Z["A"], Z["B"], Z["C"]), 30)
keep(draw("p-ahsme53", "A side of 12 opposite a 30-degree angle, with the equilateral triangle it makes with the center", "The central angle over the side is $60^\\circ$, so triangle $OBC$ is equilateral.", Z, given="ABCA", key="OB OC", circ=[(O, 12, "aux")], ang="A:BC=30°", lens="BC=12", rad=34))
r = 9 / (4 * math.sqrt(2)); Z = {"A": (0.0, 2 * math.sqrt(2)), "B": (-1.0, 0.0), "C": (1.0, 0.0), "H": O}; Z["O"] = circum(Z["A"], Z["B"], Z["C"]); assert near(dist(Z["O"], Z["A"]), r)
keep(draw("p-amc07", "The isosceles triangle with sides 3, 3, 2 in its circumcircle with the altitude to the base", "The altitude to the base is $2\\sqrt2$, and the center $O$ is on it.", Z, given="ABCA", key="AH", circ=[("O", r, "given")], right="H:AC", lens="AB=3; AC=3; HC=1", at={"H": 230, "O": 180}))
Z = tri(40, 25, 39); Z["O"] = circum(Z["A"], Z["B"], Z["C"]); assert near(dist(Z["O"], Z["A"]), 125 / 6); Z["O"] = Z["O"]; Z["D"] = sub(mul(Z["O"], 2), Z["B"])
keep(draw("p-ahsme59", "The triangle with sides 25, 39, 40 in its circumcircle with a diameter", "The diameter $BD$ of the circumcircle.", Z, given="ABCA", key="BD", circ=[("O", 125 / 6, "given")], lens="BC=40; CA!=25; AB!=39", at={"O": -45}))
Z = sas(8, 60, 5); Z["H"] = foot(Z["C"], O, Z["B"]); assert near(dist(Z["B"], Z["C"]), 7)
keep(draw("c-drop", "Triangle ABC with AB = 8, AC = 5, angle A = 60 degrees and the altitude CH", "Two right triangles share the leg $CH$.", Z, given="ABCA", key="CH", key2="BC", right="H:CB", ang="A:BC=60°", lens="AC=5; AH=5/2; HB=11/2"))
Z = sas(7, 60, 5); keep(draw("c-loc", "A triangle with sides 5 and 7 around a 60-degree angle", "The third side is opposite the $60^\\circ$ angle.", Z, given="ABCA", key="BC", ang="A:BC=60°", lens="AC=5; AB=7; BC=x", names={k: "" for k in "ABC"}))
Z = {"A": O, "B": (4.0, 0.0), "C": mul(deg(acute(7, 4, 5)), 5)}; assert near(dist(Z["B"], Z["C"]), 7); Z["r"] = (0.0, 5.0)
keep(draw("c-obtuse", "The triangle with sides 4, 5, 7 beside the perpendicular at the vertex between 4 and 5", "The side $5$ leans back past the perpendicular, so the angle is more than $90^\\circ$.", Z, given="ABCA", aux="Ar", ang="A:BC", lens="AB=4; AC=5; BC=7", names={k: "" for k in "ABC"}, hide="r"))
Z = {"A": O}; a_ = (None); f_ = lambda a: a * a - (20 - a) ** 2 - (21 - a) ** 2 - (20 - a) * (21 - a); a_ = bisect(f_, 10, 20); Z = sas(21 - a_, 120, 20 - a_); assert near(dist(Z["B"], Z["C"]), a_) and near(a_, 13)
keep(draw("ex-lehigh09", "Triangle ABC with angle A = 120 degrees and sides a, 20 - a and 21 - a", "The other two sides are written in terms of $a=BC$.", Z, given="ABCA", key="BC", ang="A:BC=120°", lens="BC=a; AB=21 − a; AC=20 − a"))
Z = sas(10, 120, 6); assert near(dist(Z["B"], Z["C"]), 14)
keep(draw("p-amc23", "The triangle with sides 6, 10, 14 and a 120-degree angle", "The longest side is opposite the $120^\\circ$ angle.", Z, given="ABCA", ang="A:BC=120°", lens="AC=6; AB=6 + d; BC=6 + 2d", names={"A": "A", "B": "B", "C": "C"}, at={"A": 220}))
Z = tri(12, 17, 13); Z["H"] = foot(Z["A"], Z["B"], Z["C"]); u, v = dist(Z["H"], Z["C"]), Z["H"][0]; assert near(u - v, 10) and v > 0
keep(draw("p-arml14", "Triangle ABC with the altitude from A to BC", "The altitude cuts $a$ into $c\\cos B$ and $b\\cos C$.", Z, given="ABCA", aux="AH", key="BH", key2="HC", right="H:CA", lens="AB=13; AC=17", at={"H": -90}))
x = math.sqrt(11); Z = {"A": O, "C": mul(deg(30), 10)}; f0 = 5 * s; Z["B₁"], Z["B₂"] = (f0 - x, 0.0), (f0 + x, 0.0); Z["e"] = (14.5, 0.0); assert near(dist(Z["C"], Z["B₁"]), 6) and near(dist(Z["C"], Z["B₂"]), 6)
keep(draw("c-ssa", "The two triangles with angle A = 30 degrees, AC = 10 and BC = 6", "The circle about $C$ with radius $6$ meets the ray twice.", Z, given="Ae AC", key="C-B₁", key2="C-B₂", ang="A:eC=30°", circ=[("C", 6, "aux")], lens="AC=10; C-B₁!=6; C-B₂=6", hide="e", at={"B₁": -90, "B₂": -60, "A": 200, "C": 90}, rad=34))
q = math.sqrt(349); r1 = (17 + math.sqrt(289 + 444)) / 2; Z = {"A": O, "B": (20.0, 0.0), "C": mul(deg(60), 17)}; assert near(dist(Z["B"], Z["C"]), q) and near(r1 * r1 - 17 * r1 + 289, 400)
D = (26.0, 0.0); Z["D"] = D; Z["E"] = add(D, (17.0, 0.0)); Z["F"] = add(D, mul(deg(60), r1)); assert near(dist(Z["E"], Z["F"]), 20)
keep(draw("p-hmmt18", "The two triangles with sides 20 and 17 and a 60-degree angle", "The $60^\\circ$ angle is between the two sides on the left and opposite the side $20$ on the right.", Z, given="ABCA DEFD", ang="A:BC=60° D:EF=60°", lens="AB=20; AC=17; DE=17; EF=20", names={k: "" for k in "ABCDEF"}, rad=22))
x = math.sqrt(6); Z = {"A": O, "C": mul(deg(60), 10), "B₁": (5 - x, 0.0), "B₂": (5 + x, 0.0), "e": (11.0, 0.0)}; assert near(dist(Z["C"], Z["B₁"]), 9) and near(dist(Z["C"], Z["B₂"]), 9)
keep(draw("p-lehigh04", "The two triangles with s1 = 10, s2 = 9 and a 60-degree angle between s1 and s3", "The two values of $x$ are $AB_1$ and $AB_2$, and they differ by $B_1B_2$.", Z, given="Ae AC", key="C-B₁", key2="C-B₂", ang="A:eC=60°", lens="AC=10; C-B₁!=9; C-B₂=9", hide="e", at={"B₁": -90, "B₂": -90}))
Z = tri(6, 5, 5); Z["H"] = (3.0, 0.0); assert near(Z["A"][1], 4)
keep(draw("c-heron", "The isosceles triangle with sides 5, 5, 6 and its altitude", "The altitude cuts it into two $3$–$4$–$5$ triangles.", Z, given="ABCA", key="AH", right="H:CA", lens="AB=5; AC=5; BH=3; HC=3", names={k: "" for k in "ABCH"}))
s15 = math.sqrt(15); Z = {"A": (0.0, s15), "B": (-1.0, 0.0), "C": (1.0, 0.0), "H": O}; Z["O"] = circum(Z["A"], Z["B"], Z["C"]); assert near(dist(Z["O"], Z["A"]), 8 / s15)
keep(draw("p-utah10", "The isosceles triangle with sides 4, 4, 2 in its circumcircle", "The altitude to the side $2$ is $\\sqrt{15}$.", Z, given="ABCA", key="AH", circ=[("O", 8 / s15, "given")], right="H:AC", lens="AB=4; AC=4; HC=1", at={"H": 230, "O": 180}))
t = acute(13, 8, 9); Z = {"A": O, "B": (9.0, 0.0), "C": mul(deg(t), 8), "D": mul(deg(180 - t), 8)}; y = dist(Z["B"], Z["D"]); assert near(y * y, 121) and near(y + 13, 24)
keep(draw("p-amc25", "Two triangles with sides 8 and 9 and supplementary angles between them", "The two angles between $8$ and $9$ are supplementary, so the heights are equal.", Z, given="AB", key="ACB", key2="ADB", lens="AB=9; AC=8; AD!=8", names={k: "" for k in "ABCD"}))
Z = {"A": O, "B": (7.0, 0.0), "D": mul(deg(acute(8, 7, 5)), 5)}; Z["C"] = add(Z["B"], Z["D"]); assert near(dist(Z["B"], Z["D"]), 8) and near(norm(Z["C"]), 2 * math.sqrt(21))
keep(draw("c-para", "The parallelogram with sides 5 and 7 and both diagonals, one of them 8", "One diagonal is $8$, and $q$ is the other.", Z, given="ABCDA", key="AC", key2="BD", lens="AB=7; AD=5", names={k: "" for k in "ABCD"}))
AB = 24 * math.sin(math.radians(105)) / math.sin(math.radians(45)); Z = sas(AB, 60, 24); Z["T"] = mul(deg(30), 24); assert near(pdist(Z["T"], Z["B"], Z["C"]), 0) and near(angle_at(Z["B"], O, Z["C"]), 45)
keep(draw("p-aime01", "Triangle ABC with angles 60 and 45 degrees at A and B and the bisector AT = 24", "Triangle $ATC$ has two angles of $75^\\circ$, so $AC=AT$.", Z, given="ABCA", key="AT", ang="A:BT=30° A:TC=30° B:CA=45°", ang2="T:CA C:AT", ticks="AC AT", lens="AT!=24", rad=30))
Z = {"A": (80.0, 0.0), "B": O, "H": (17.5, 0.0)}; Z["C"] = (17.5, math.sqrt(45 ** 2 - 17.5 ** 2)); assert near(dist(Z["A"], Z["C"]), 75); b2 = acute(75, 80, 45) / 2; Z["P"] = (17.5, 17.5 * math.tan(math.radians(b2))); assert near(norm(Z["P"]), 21)
keep(draw("p-amc25b", "Triangle ABC with the bisector of angle B and the altitude from C meeting at P", "$BP$ is the hypotenuse of right triangle $BHP$.", Z, given="ABCA", aux="CH", key="BP", right="H:AC", ang="B:HP B:PC", lens="BC=45; CA=75; AB=80", at={"H": -90, "P": 30}, rad=36))
a_, b_ = 28, 50; h = 1 / (1 / math.tan(math.radians(a_)) - 1 / math.tan(math.radians(b_))); d = h / math.tan(math.radians(b_)); Z = {"P": O, "Q": (1.0, 0.0), "F": (1 + d, 0.0), "T": (1 + d, h)}; assert near(angle_at(O, Z["F"], Z["T"]), a_)
keep(draw("p-umd10", "The mountain of height h seen at angles alpha and beta from two points one mile apart", "Two right triangles share the height $h$.", Z, given="PFT", key="PT", key2="QT", right="F:PT", ang="P:FT=α Q:FT=β", lens="PQ=1; QF=d; FT=h", names={k: "" for k in "PQFT"}, rad=30))
Z = {"A": (0.0, 0.0), "C": (0.0, 48.0), "B": (0.0, 0.0)}; Z = {"C": O, "A": (0.0, 48.0), "B": (16 * s, 0.0)}; assert near(dist(Z["A"], Z["B"]), 32 * s) and near(angle_at(Z["B"], Z["A"], O), 60); Z["O"] = mid(Z["A"], Z["B"])
keep(draw("p-amc23b", "Abdul at A, Chiang at C and Bharat at B on the arc from which AC is seen at 60 degrees", "Every such point $B$ is on one circle through $A$ and $C$, and $AB$ is longest as a diameter.", Z, given="AC", key="AB", aux="BC", circ=[("O", 16 * s, "aux")], right="C:AB", ang="B:CA=60°", lens="AC=48", hide="O"))
A75 = sas(6, 75, 4); Z = A75; Z["D"] = meet(O, deg(30), Z["B"], Z["C"]); assert near(dist(Z["B"], Z["D"]) / dist(Z["D"], Z["C"]), 3 * math.sqrt(2) / 4)
keep(draw("c-ratio", "Triangle ABC with AB = 6, AC = 4 and AD making 30 degrees with AB and 45 degrees with AC", "$AD$ makes different angles with the two sides.", Z, given="ABCA", key="AD", ang="A:BD=30°", ang2="A:DC=45°", lens="AB=6; AC=4", rad=30))
R = 2 * s; Z = cyc("BC", (210, 330), R); Z = {"B": (-3.0, 0.0), "C": (3.0, 0.0)}; o = (0.0, -math.sqrt(R * R - 9)); Z["O"] = o; Z["A"] = add(o, mul(deg(100), R)); assert near(angle_at(Z["A"], Z["B"], Z["C"]), 120)
keep(draw("c-chord", "BC = 6 with A on the arc from which it is seen at 120 degrees", "$A$ stays on the short arc over $BC$, so $AB$ is shorter than $BC$.", Z, given="ABCA", key="AB", circ=[("O", R, "aux")], ang="A:BC=120°", lens="BC!=6", hide="O"))
Z = {"B": (-3.0, 0.0), "C": (3.0, 0.0), "A": (0.0, 3 * s)}; o = (0.0, s); Z["O"] = o; Z["P"] = add(o, mul(deg(35), 2 * s)); assert near(angle_at(Z["P"], Z["B"], Z["C"]), 60); Z["M"] = O
keep(draw("p-maxarea", "BC = 6 with the arc of points from which it is seen at 60 degrees, the top point A and another point P", "The highest point of the arc makes the triangle equilateral.", Z, given="BC", key="BAC", aux="BPC", circ=[("O", 2 * s, "aux")], ang="A:BC=60°", lens="BC=6", hide="O M", rad=40))
Z = {"A": O, "B": (9.0, 0.0), "C": (0.0, 8.0), "D": mul(deg(50), 8), "E": mul(deg(130), 8)}
keep(draw("c-maxarea", "A side 8 turning about one end of a side 9, with the perpendicular position in color", "The height over the side $9$ is greatest when the two sides are perpendicular.", Z, given="AB", key="ACB", aux="AD AE", curves=[(param(lambda t: mul(deg(t), 8), 15, 165), "aux")], right="A:BC", lens="AB=9; AC=8", names={k: "" for k in "ABCDE"}))
C_ = math.sin(math.radians(48)); Z = {"A": O, "C": (10.0, 0.0)}; AP = 10 * C_ / math.sin(math.radians(102)); Z["P"] = mul(deg(30), AP); Z["B"] = meet(O, deg(48), Z["C"], add(Z["C"], deg(180 - 54))); assert near(dist(Z["B"], Z["C"]), AP) and near(angle_at(Z["C"], O, Z["P"]), 48)
keep(draw("p-pumac13", "Triangle ABC with P inside, AP = BC, and the marked angles 18, 30 and 48 degrees", "$AC$ is a side of both triangles $APC$ and $ABC$.", Z, given="ABCA CP", key="AP BC", ang="A:CP=30° A:PB=18° C:PA=48°", ticks="AP BC", rad=44))
Z = {"A": O, "B": (8 * math.sin(math.radians(105)) / math.sin(math.radians(45)), 0.0), "C": mul(deg(30), 8)}; assert near(angle_at(Z["B"], O, Z["C"]), 45)
keep(draw("r-ahsme72", "A triangle with angles 30 and 45 degrees and the side 8 opposite the 45-degree angle", "Each side is opposite the angle at the other end of the base.", Z, given="ABCA", key="BC", ang="A:BC=30° B:CA=45°", lens="AC=8; BC=x", names={k: "" for k in "ABC"}, rad=34))
Z = {"A": O, "B": (4.0, 0.0), "C": mul(deg(acute(5, 6, 4)), 6)}; assert near(dist(Z["B"], Z["C"]), 5)
keep(draw("r-umd16", "Triangle ABC with AB = 4, BC = 5 and AC = 6", "Angle $BAC$ is between the sides $4$ and $6$.", Z, given="ABCA", ang="A:BC", lens="AB=4; BC=5; AC=6"))
Z = {"C": O, "A": (0.0, 2.0), "B": (3.0, 0.0)}; keep(draw("r-smt13", "The right triangle with legs 2 and 3", "The area is $3$ only when the two sides are perpendicular.", Z, given="ABCA", key="AB", right="C:AB", lens="CA=2; CB=3; AB=√13", names={k: "" for k in "ABC"}))
Z = {"T": O, "S₁": (s, 0.0), "S₂": (2 * s, 0.0), "F": mul(deg(30), 3)}; Z["F"] = mul(deg(-30), 3); assert near(dist(Z["F"], Z["S₁"]), s) and near(dist(Z["F"], Z["S₂"]), s)
keep(draw("r-ahsme80", "The turning point with a 30-degree angle between the two legs of the walk, and the two possible starting points", "Both starting points $S_1$ and $S_2$ are $\\sqrt3$ miles from the finish $F$.", Z, given="T-S₂ TF", key="F-S₁", key2="F-S₂", ang="T:F-S₂=30°", lens="TF=3; F-S₁=√3; F-S₂=√3", at={"S₁": 90, "S₂": 60, "T": 180, "F": -90}, rad=34))
Z = {"A": (-3.0, 0.0), "C": (3.0, 0.0), "B": (0.0, 3 * s), "O": (0.0, s), "K": (0.0, -s)}; assert near(dist(Z["K"], Z["O"]), dist(Z["K"], Z["A"]))
keep(draw("r-amc21", "The equilateral triangle ABC with its center O and the circle through A, O and C", "Angle $AOC$ is $120^\\circ$, opposite the side $6$.", Z, given="ABCA", key="AO OC", circ=[("K", 2 * s, "key2")], ang="O:AC", lens="AC=6", hide="K", at={"O": 90}))
Z = {"C": O, "A": (12.0, 0.0), "B": (0.0, 5.0), "I": (2.0, 2.0), "O": (6.0, 2.5)}; assert near(incen(Z["A"], Z["B"], O)[0], 2)
keep(draw("r-amc04", "The 5-12-13 triangle with its incircle, incenter I and circumcenter O", "$O$ is the midpoint of the hypotenuse, and $I$ is $2$ from each side.", Z, given="CABC", key="IO", circ=[("I", 2, "aux")], right="C:AB", lens="CA=12; CB=5", at={"O": 60, "I": 180}))
Z = {"C": O, "A": (10.0, 0.0), "B": (0.0, 7.5)}; Z["O"] = mid(Z["A"], Z["B"])
keep(draw("r-ahsme68", "The right triangle with legs 7.5 and 10 in its circumcircle", "The hypotenuse is a diameter.", Z, given="ABCA", key="OC", circ=[("O", 6.25, "given")], right="C:AB", lens="CA=10; CB=15/2", names={k: "" for k in "ABC"}, at={"O": 60}))
Z = sas(math.sqrt(3), 75, math.sqrt(2)); Z = {"A": O, "C": Z["B"], "B": Z["C"]}; Z["D"] = meet(O, deg(45), Z["B"], Z["C"]); assert near(norm(Z["D"]), math.sqrt(6) / 2)
keep(draw("r-hmmt13", "Triangle ABC with AB = root 2, AC = root 3 and D on BC with angles 30 and 45 degrees at A", "$AD$ cuts the triangle into two whose areas add to the whole.", Z, given="ABCA", key="AD", ang="A:DB=30° A:CD=45°", lens="AB=√2; AC=√3", rad=38))
Z = {"B": O, "D": (1 + s, 0.0), "A": mul(deg(45), math.sqrt(2))}; Z["C"] = add(Z["D"], mul(deg(210), 2)); assert near(dist(Z["A"], Z["C"]), 2) and near(dist(Z["A"], Z["D"]), 2)
keep(draw("r-smt18", "Quadrilateral ABCD with its diagonals, a 45-degree angle at B and 30-degree angles at D", "Triangle $ACD$ has two sides of $2$ around a $60^\\circ$ angle.", Z, given="ABCDA", aux="BD", key="AC", ang="B:DA=45° D:AB=30° D:BC=30°", lens="AB=√2; CD=2", rad=36))
Z = {"B": O, "C": (7.0, 0.0), "A": (2.6, 4.2), "H": (2.6, 0.0), "P": (11.0, 0.0), "Q": (15.0, 0.0), "R": (9.2, 4.2), "K": (9.2, 0.0)}
keep(draw("r-proof", "A triangle whose altitude from A meets BC inside, and one whose altitude meets its extension", "On the left $a=BH+HC$. On the right angle $B$ is obtuse, and $a=HC-HB$.", Z, given="ABCA RPQR", key="AH RK", aux="KP", right="H:CA K:QR", names={"P": "B", "Q": "C", "R": "A", "K": "H"}, lens="AB=c; AC!=b", at={"H": -90, "K": -90, "B": -90, "C": -90, "P": -90, "Q": -90}))
Z = {"A": (-20.0, 0.0), "C": (20.0, 0.0), "B": (0.0, 10.0), "D": (0.0, -10.0), "O": O}; R1 = circum(Z["A"], Z["B"], Z["D"]); assert near(dist(R1, Z["A"]), 12.5) and near(dist(circum(Z["A"], Z["C"], Z["D"]), Z["A"]), 25)
keep(draw("ch-aime03", "Rhombus ABCD with its perpendicular diagonals and the side AD", "The side $AD$ is in both triangles. The marked angles at $B$ and $C$ are opposite it.", Z, given="ABCDA AC BD", key="AD", right="O:AB", ang="B:DA=β", ang2="C:AD", at={"O": 45}))
t1 = acute(10, 4, math.sqrt(84)); Z = {"A": O, "B": (10.0, 0.0), "P": mul(deg(66.42), 4), "Q": mul(deg(180 - 66.42), 4)}; w = math.degrees(math.acos(.4)); Z["P"], Z["Q"] = mul(deg(w), 4), mul(deg(180 - w), 4); assert near(angle_at(Z["P"], O, Z["B"]), 90)
keep(draw("ch-aime21", "The side 4 in two positions of equal height over the side 10", "The position in which the acute angle at the common vertex just makes a right angle opposite $10$.", Z, given="AB", key="APB", key2="AQB", right="P:AB", lens="AB=10; AP!=4; AQ=4", names={k: "" for k in "ABPQ"}))
bd = math.sqrt(425 / 2); Z = {"B": O, "D": (bd, 0.0)}; Z["A"] = max(circle_circle(O, 14, Z["D"], 6), key=lambda p: p[1]); Z["C"] = min(circle_circle(O, 12, Z["D"], 7), key=lambda p: p[1]); Z["O"] = circum(Z["A"], O, Z["D"]); assert near(dist(Z["O"], Z["C"]), dist(Z["O"], O))
keep(draw("ch-amc10", "The cyclic quadrilateral with sides 14, 12, 7, 6 and the diagonal BD", "The best quadrilateral, with $BC\\cdot CD=AB\\cdot DA=84$. The angles at $A$ and $C$ are supplementary.", Z, given="ABCDA", key="BD", circ=[("O", dist(Z["O"], O), "aux")], ang="A:BD", ang2="C:BD", lens="AB=14; BC=12; CD=7; DA=6", hide="O"))
Z = tri(13, 15, 14); Z["O"] = circum(Z["A"], Z["B"], Z["C"]); Z["B′"] = sub(mul(Z["O"], 2), Z["B"]); Z["M"] = mid(Z["A"], Z["B"]); Z["X"] = meet(Z["A"], Z["O"], Z["M"], Z["B′"]); assert near(dist(Z["A"], Z["X"]), 65 / 12)
keep(draw("ch-hmmt14", "Triangle ABC in its circle with the diameter BB', the midpoint M of AB, and X on AO and MB'", "In triangle $ABB'$ (shaded), $AO$ and $B'M$ are medians.", Z, given="ABCA", aux="BB′ AB′", key="AO", key2="MB′", fill="ABB′", circ=[("O", 65 / 8, "given")], ticks="AM MB BO*2 OB′*2", at={"O": -60, "X": 60, "M": 180}))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
S10 = {"A": (0.0, 0.0), "B": (23.1, 0.0), "C": mul(deg(60), 13.5), "D": mul(deg(60), 9.6)}; assert near(dist(S10["B"], S10["C"]), 20.1, 1e-3) and near(dist(S10["B"], S10["D"]), 20.1, 1e-3)
keep(draw("p-columbus10", "The angle of 60 degrees at A with two possible positions of C on its other ray", "Both $C$ and $C'$ are at the distance $2010$ from $B$.", S10, given="AB AC", key="BC", key2="BD", ang="A:BC=60°", names={"D": "C′"}, at={"D": 170, "C": 90}, lens="AB=2310; BC=2010"))
Q92 = {"B": (0.0, 0.0), "A": (3.0, 0.0), "C": mul(deg(120), 4.0)}; Q92["D"] = (3.0, (16 - 3 * Q92["C"][0]) / Q92["C"][1]); assert near(dist(Q92["C"], Q92["D"]), 10 / math.sqrt(3))
keep(draw("p-ahsme92", "Triangle ABC with the perpendiculars at A and C meeting at D, on the circle with diameter BD", "The circle with diameter $BD$ passes through $A$ and $C$.", Q92, given="ABC AD CD", key="BD", aux="AC", circ=((mid(Q92["B"], Q92["D"]), dist(Q92["B"], Q92["D"]) / 2, "aux"),), right="A:BD C:BD", ang="B:AC", text=((mul(deg(92), 1.2), "120°", 13),), at={"B": -100, "A": -60, "C": 180, "D": 40}, lens="AB=3; BC=4"))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/g2_07.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
