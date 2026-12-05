#!/usr/bin/env python3
"""Figures for geometry-2/G2.8 (Triangle Centers, Cevians and Concurrency), drawn with figlib from exact
coordinates. Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.08-figures.js.

usage: python3 tools/curriculum/figures/g2_08.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.8"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.08-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def cross(a, b): return a[0] * b[1] - a[1] * b[0]
def area(*p): return abs(sum(cross(p[i], p[(i + 1) % len(p)]) for i in range(len(p)))) / 2
def meet(p1, p2, p3, p4):
    d1, d2 = sub(p2, p1), sub(p4, p3); t = cross(sub(p3, p1), d2) / cross(d1, d2); return add(p1, mul(d1, t))
def ang(v, a, b):
    u, w = sub(a, v), sub(b, v); return math.degrees(math.acos(max(-1, min(1, dot(u, w) / (norm(u) * norm(w))))))
def circum(A, B, C):
    ax, ay = A; bx, by = B; cx, cy = C; dd = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / dd
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / dd
    return (ux, uy)
def incenter(A, B, C):
    a, b, c = dist(B, C), dist(C, A), dist(A, B); s = a + b + c
    return ((a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s)
def excenter_A(A, B, C):
    a, b, c = dist(B, C), dist(C, A), dist(A, B); s = -a + b + c
    return ((-a * A[0] + b * B[0] + c * C[0]) / s, (-a * A[1] + b * B[1] + c * C[1]) / s)
def ortho(A, B, C): return meet(A, foot(A, B, C), B, foot(B, C, A))
def reflect(p, a, b): f_ = foot(p, a, b); return (2 * f_[0] - p[0], 2 * f_[1] - p[1])
def tri(*pts, role="given"):
    for i in range(len(pts)): f.seg(pts[i], pts[(i + 1) % len(pts)], role)

# ---- Angles at the centers: I on the left, H on the right ----
A, B, C = (2.0, 4.6), (0.0, 0.0), (6.4, 0.0); I = incenter(A, B, C)
assert close(ang(I, B, C), 90 + ang(A, B, C) / 2)
off = 8.2; A2, B2, C2 = add(A, (off, 0)), add(B, (off, 0)), add(C, (off, 0)); H = ortho(A2, B2, C2)
E2, F2 = foot(B2, C2, A2), foot(C2, A2, B2)
assert close(ang(H, B2, C2), 180 - ang(A2, B2, C2)) and close(ang(B2, E2, C2), 90 - ang(C2, A2, B2))
f = Fig("center-angles", "Two copies of triangle ABC: on the left the incenter I with the bisectors from B and C; on the right the orthocenter H with the altitudes BE and CF",
        "Left: the bisectors cut the angles at $B$ and $C$ in half, so $\\angle BIC=90^\\circ+\\frac A2$. Right: the right triangles $BEC$ and $CFB$ give $\\angle HBC=90^\\circ-C$ and $\\angle HCB=90^\\circ-B$, so $\\angle BHC=180^\\circ-A$.",
        (-0.8, 15.4, -1.4, 5.6), width=460)
tri(A, B, C); f.seg(B, I, "key"); f.seg(C, I, "key"); f.angle(B, A, I, 1, 22, "key2"); f.angle(B, I, C, 1, 22, "key2"); f.angle(C, B, I, 2, 22, "key2"); f.angle(C, I, A, 2, 22, "key2")
tri(A2, B2, C2); f.seg(B2, E2, "aux"); f.seg(C2, F2, "aux"); f.seg(B2, H, "key"); f.seg(C2, H, "key"); f.right(E2, B2, C2, 7); f.right(F2, C2, A2, 7)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (I, "I", 90)): f.point(X_, n, at=at)
for X_, n, at in ((A2, "A", 90), (B2, "B", 210), (C2, "C", -30), (H, "H", 90), (E2, "E", 30), (F2, "F", 150)): f.point(X_, n, at=at)
keep(f)

# ---- Tangent lengths from the vertices ----
A, B, C = (0.0, 0.0), (7.0, 0.0), (2.2, 4.6); I = incenter(A, B, C); r = abs(cross(sub(B, A), sub(I, A))) / dist(A, B)
a, b, c = dist(B, C), dist(C, A), dist(A, B); s = (a + b + c) / 2
D, E, F = foot(I, B, C), foot(I, C, A), foot(I, A, B)
assert close(dist(A, E), s - a) and close(dist(A, F), s - a) and close(dist(B, D), s - b) and close(dist(C, D), s - c)
f = Fig("incircle", "Triangle ABC with its incircle centered at I, touching BC at D, CA at E and AB at F; the two tangent segments from each vertex are equal",
        "The incircle touches the sides at $D$, $E$, $F$. Equal tangents: $AE=AF=s-a$, $BF=BD=s-b$, $CD=CE=s-c$.",
        (-1.0, 8.0, -1.4, 5.8), width=380)
f.circle(I, r, "aux"); tri(A, B, C)
for X_, Y_ in ((A, E), (A, F)): f.seg(X_, Y_, "key")
for X_, Y_ in ((B, F), (B, D)): f.seg(X_, Y_, "key2")
f.ticks(A, E, 1, "key"); f.ticks(A, F, 1, "key"); f.ticks(B, F, 2, "key2"); f.ticks(B, D, 2, "key2"); f.ticks(C, D, 3); f.ticks(C, E, 3)
for X_, n, at in ((A, "A", 210), (B, "B", -30), (C, "C", 90), (D, "D", 30), (E, "E", 150), (F, "F", -90), (I, "I", 60)): f.point(X_, n, at=at)
keep(f)

# ---- Internal and external bisector theorems ----
A, B, C = (2.0, 4.0), (0.0, 0.0), (8.0, 0.0); I = incenter(A, B, C); D = meet(A, I, B, C)
u = sub(I, A); Ee = meet(A, add(A, (-u[1], u[0])), B, C)
c_, b_ = dist(A, B), dist(A, C)
assert close(dist(B, D) / dist(D, C), c_ / b_) and close(dist(Ee, B) / dist(Ee, C), c_ / b_)
assert close(ang(A, B, D), ang(A, D, C)) and close(dot(sub(D, A), sub(Ee, A)), 0, 1e-9)
f = Fig("bisectors", "Triangle ABC with the internal bisector AD meeting BC at D and the external bisector at A meeting line BC extended beyond B at E",
        "The internal bisector $AD$ and the external bisector $AE$ are perpendicular. Both divide $BC$ in the ratio $AB:AC$: $\\frac{BD}{DC}=\\frac{EB}{EC}=\\frac cb$.",
        (min(Ee[0], 0) - 1.0, 9.0, -1.4, 5.0), width=440)
tri(A, B, C); f.seg(Ee, B, "aux"); f.seg(A, D, "key"); f.seg(A, Ee, "key2"); f.right(A, D, Ee, 9)
f.angle(A, B, D, 1, 26, "key"); f.angle(A, D, C, 1, 30, "key")
for X_, n, at in ((A, "A", 90), (B, "B", -90), (C, "C", -30), (D, "D", -90), (Ee, "E", -90)): f.point(X_, n, at=at)
f.length(A, B, "c", side=1, italic=True); f.length(C, A, "b", side=1, italic=True)
keep(f)

# ---- Ceva's converse ----
A, B, C = (2.4, 5.2), (0.0, 0.0), (8.0, 0.0); P = (3.3, 1.9)
D, E = meet(A, P, B, C), meet(B, P, C, A); F = meet(C, P, A, B)
assert close(dist(B, D) / dist(D, C) * dist(C, E) / dist(E, A) * dist(A, F) / dist(F, B), 1)
Fp = lerp(A, B, .62)
f = Fig("ceva", "Triangle ABC with cevians AD and BE meeting at P; the line CP meets AB at F, and a second point F prime on AB is marked",
        "If $AD$ and $BE$ meet at $P$, the line $CP$ meets $AB$ at the one point $F$ that makes Ceva's product $1$. Any other point $F'$ of $AB$ gives a different ratio $\\frac{AF'}{F'B}$.",
        (-1.0, 9.0, -1.4, 6.2), width=380)
tri(A, B, C); f.seg(A, D, "key"); f.seg(B, E, "key"); f.seg(C, F, "key2"); f.seg(C, Fp, "aux")
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (D, "D", -90), (E, "E", 30), (F, "F", 160), (Fp, "F′", 180), (P, "P", 0)): f.point(X_, n, at=at)
keep(f)

# ---- Menelaus by perpendiculars ----
A, B, C = (1.6, 4.8), (0.0, 0.0), (6.0, 0.0)
F, E = lerp(A, B, .45), lerp(C, A, .3); D = meet(F, E, B, C); L1, L2 = F, D
assert close(dist(B, D) / dist(D, C) * dist(C, E) / dist(E, A) * dist(A, F) / dist(F, B), 1)
hA, hB, hC = foot(A, L1, L2), foot(B, L1, L2), foot(C, L1, L2)
f = Fig("menelaus", "Triangle ABC cut by a line meeting AB at F and CA at E inside the sides and line BC extended beyond C at D, with perpendiculars from A, B and C to the line",
        "A line meets $AB$ at $F$, $CA$ at $E$ and line $BC$ at $D$. The perpendiculars from $A$, $B$, $C$ to it give $\\frac{BD}{DC}=\\frac{h_B}{h_C}$, $\\frac{CE}{EA}=\\frac{h_C}{h_A}$, $\\frac{AF}{FB}=\\frac{h_A}{h_B}$.",
        (-1.6, D[0] + 1.4, -1.8, 5.6), width=440)
tri(A, B, C); f.seg(C, D, "aux"); f.seg(F, D, "key")
for X_, h_ in ((A, hA), (B, hB), (C, hC)): f.seg(X_, h_, "key2"); f.right(h_, X_, D, 7)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -90), (D, "D", -60), (E, "E", 40), (F, "F", 160)): f.point(X_, n, at=at)
keep(f)

# ---- The cevian ratio sum ----
A, B, C = (2.2, 5.4), (0.0, 0.0), (8.0, 0.0); P = (3.6, 1.8)
D, E, F = meet(A, P, B, C), meet(B, P, C, A), meet(C, P, A, B)
assert close(dist(P, D) / dist(A, D), area(P, B, C) / area(A, B, C))
assert close(dist(P, D) / dist(A, D) + dist(P, E) / dist(B, E) + dist(P, F) / dist(C, F), 1)
f = Fig("ratio-sum", "Triangle ABC with an interior point P and cevians AD, BE, CF through it; triangle PBC is shaded and the perpendiculars from A and P to BC are drawn",
        "$\\frac{PD}{AD}=\\frac{[PBC]}{[ABC]}$: the two triangles share the base $BC$, and their heights are in the ratio $PD:AD$.",
        (-1.0, 9.0, -1.4, 6.4), width=380)
f.poly([P, B, C], "ff"); tri(A, B, C); f.seg(A, D, "key"); f.seg(B, E, "aux"); f.seg(C, F, "aux")
hA, hP = foot(A, B, C), foot(P, B, C); f.seg(A, hA, "key2"); f.seg(P, hP, "key2"); f.right(hA, A, C, 7); f.right(hP, P, C, 7)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (D, "D", -90), (E, "E", 30), (F, "F", 160), (P, "P", 30)): f.point(X_, n, at=at)
keep(f)

# ---- Euler line and nine-point circle ----
A, B, C = (0.8, 3.6), (0.0, 0.0), (8.0, 0.0); O = circum(A, B, C); H = ortho(A, B, C); G = ((A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3)
N = lerp(O, H, .5); R_ = dist(O, A)
assert close(dist(H, G), 2 * dist(G, O)) and close(cross(sub(H, O), sub(G, O)), 0, 1e-9)
Ma, Da = lerp(B, C, .5), foot(A, B, C)
assert close(dist(N, Ma), R_ / 2) and close(dist(N, Da), R_ / 2) and close(dist(N, lerp(A, H, .5)), R_ / 2)
f = Fig("euler", "Triangle ABC with circumcenter O, centroid G and orthocenter H on one line, and the nine-point circle centered at the midpoint N of OH through the midpoint M of BC and the foot D of the altitude from A",
        "$O$, $G$, $H$ lie on the Euler line with $HG=2GO$. The nine-point circle, center $N$ (the midpoint of $OH$) and radius $\\frac R2$, passes through the midpoint $M$ of $BC$ and the foot $D$ of the altitude from $A$.",
        (-1.0, 9.0, -1.6, 6.4), width=400)
f.circle(N, R_ / 2, "aux"); tri(A, B, C); f.seg(A, Da, "aux"); f.seg(A, Ma, "aux")
f.seg(lerp(H, O, -0.25), lerp(H, O, 1.25), "key"); f.right(Da, A, C, 7)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (O, "O", 0), (G, "G", -30), (H, "H", 160), (N, "N", 20), (Ma, "M", -90), (Da, "D", -90)): f.point(X_, n, at=at)
keep(f)

# ---- The A-excircle ----
A, B, C = (0.0, 0.0), (3.4, 0.0), (1.2, 2.6); Ia = excenter_A(A, B, C); ra = abs(cross(sub(C, B), sub(Ia, B))) / dist(B, C)
a, b, c = dist(B, C), dist(C, A), dist(A, B); s = (a + b + c) / 2; K = area(A, B, C)
X_, Y_, Z_ = foot(Ia, B, C), foot(Ia, A, C), foot(Ia, A, B)
assert close(dist(A, Y_), s) and close(dist(A, Z_), s) and close(ra, K / (s - a))
f = Fig("excircle", "Triangle ABC with its excircle opposite A, centered at I_A, tangent to BC at X and to the extensions of AC and AB at Y and Z",
        "The excircle opposite $A$ touches $BC$ at $X$ and the extensions of $AB$, $AC$ at $Z$, $Y$. The tangents from $A$ are $AY=AZ=s$, and $K=r_a(s-a)$.",
        (-0.8, max(Z_[0], Ia[0] + ra) + 1.0, min(-1.0, Ia[1] - ra - 1.0), max(Y_[1], Ia[1] + ra) + 1.0), width=420)
f.circle(Ia, ra, "aux"); f.poly([A, B, C], "ff"); tri(A, B, C); f.seg(B, Z_, "aux"); f.seg(C, Y_, "aux")
f.seg(A, Z_, "key"); f.seg(A, Y_, "key"); f.ticks(A, Z_, 1, "key"); f.ticks(A, Y_, 1, "key")
f.seg(Ia, X_, "key2"); f.right(X_, Ia, B, 7)
for P_, n, at in ((A, "A", 210), (B, "B", -90), (C, "C", 150), (X_, "X", 200), (Y_, "Y", 120), (Z_, "Z", -90), (Ia, "I", 0)): f.point(P_, n, at=at)
keep(f)

# ---- Viviani and the foot sum ----
sd = 8.0; A, B, C = (sd / 2, sd * math.sqrt(3) / 2), (0.0, 0.0), (sd, 0.0); P = (3.3, 1.6)
Dp, Ep, Fp = foot(P, B, C), foot(P, C, A), foot(P, A, B)
assert close(dist(P, Dp) + dist(P, Ep) + dist(P, Fp), sd * math.sqrt(3) / 2)
assert close(dist(B, Dp) + dist(C, Ep) + dist(A, Fp), 1.5 * sd)
f = Fig("viviani", "An equilateral triangle ABC with an interior point P and the perpendiculars PD, PE, PF to the three sides; the segments PA, PB, PC split it into three triangles",
        "The perpendiculars from $P$ have feet $D$, $E$, $F$. The three triangles $PBC$, $PCA$, $PAB$ have equal bases, so $PD+PE+PF$ is the height. Also $BD+CE+AF=\\frac32s$.",
        (-1.0, 9.0, -1.4, 8.0), width=360)
tri(A, B, C)
for X_ in (A, B, C): f.seg(P, X_, "aux")
for X_, Y_ in ((Dp, C), (Ep, A), (Fp, B)): f.seg(P, X_, "key"); f.right(X_, P, Y_, 7)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (P, "P", 200), (Dp, "D", -90), (Ep, "E", 40), (Fp, "F", 150)): f.point(X_, n, at=at)
keep(f)

# ---- The symmedian and the tangent lemma ----
A, B, C = (0.4, 6.0), (0.0, 0.0), (7.0, 0.0); O = circum(A, B, C); R_ = dist(O, A); I = incenter(A, B, C)
M = lerp(B, C, .5); Ds = meet(A, reflect(M, A, I), B, C)
tB, tC = (-(B[1] - O[1]), B[0] - O[0]), (-(C[1] - O[1]), C[0] - O[0]); T = meet(B, add(B, tB), C, add(C, tC))
b_, c_ = dist(C, A), dist(A, B)
assert close(dist(B, Ds) / dist(Ds, C), c_ * c_ / (b_ * b_)) and close(cross(sub(T, A), sub(Ds, A)), 0, 1e-7)
assert close(ang(A, B, M), ang(A, Ds, C))
f = Fig("symmedian", "Triangle ABC inscribed in a circle; the median AM, the symmedian AD (its reflection in the angle bisector) and the tangents at B and C meeting at T on line AD",
        "The symmedian $AD$ is the reflection of the median $AM$ in the bisector of angle $A$: $\\angle BAM=\\angle DAC$. It meets $BC$ with $\\frac{BD}{DC}=\\frac{c^2}{b^2}$, and it passes through $T$, where the tangents at $B$ and $C$ meet.",
        (O[0] - R_ - 1.2, O[0] + R_ + 1.2, T[1] - 1.2, O[1] + R_ + 1.2), width=380)
f.circle(O, R_, "aux"); tri(A, B, C); f.seg(A, M, "key2"); f.seg(A, T, "key"); f.seg(B, T, "aux"); f.seg(C, T, "aux")
f.angle(A, B, M, 1, 34, "key2"); f.angle(A, Ds, C, 1, 34, "key")
for X_, n, at in ((A, "A", 90), (B, "B", 180), (C, "C", 0), (M, "M", 60), (Ds, "D", 120), (T, "T", -90)): f.point(X_, n, at=at)
keep(f)

# ---- 2023 AIME I 12 (solution figure) ----
# Not to scale: with the contest's data every point crowds near B, so the figure uses BD = 12, CE = 20,
# AF = 24 in a triangle of side 55 and the angle theta that these data force (same configuration).
sd = 55.0; A, B, C = (sd / 2, sd * math.sqrt(3) / 2), (0.0, 0.0), (sd, 0.0)
D = lerp(B, C, 12 / 55); E = lerp(C, A, 20 / 55); F = lerp(A, B, 24 / 55)
cot = (1.5 * sd - (12 + 20 + 24)) / (sd * math.sqrt(3) / 2); th = math.degrees(math.atan(1 / cot))
def rot(v, deg_): c_, s_ = math.cos(math.radians(deg_)), math.sin(math.radians(deg_)); return (v[0] * c_ - v[1] * s_, v[0] * s_ + v[1] * c_)
P = None
for sgn in (1, -1):
    Q = meet(E, add(E, rot(sub(A, E), sgn * th)), F, add(F, rot(sub(B, F), sgn * th)))
    if close(ang(E, A, Q), th, 1e-6) and close(ang(F, B, Q), th, 1e-6) and close(ang(D, C, Q), th, 1e-6) and 0 < Q[1] < C[0]: P = Q
assert P is not None
Dp, Ep, Fp = foot(P, B, C), foot(P, C, A), foot(P, A, B)
assert close(dist(B, Dp) + dist(C, Ep) + dist(A, Fp), 1.5 * sd)
f = Fig("aime23", "Equilateral triangle ABC with D, E, F on its sides and the point P with equal angles AEP, BFP, CDP; the feet of the perpendiculars from P to the sides are marked",
        "Not to scale (other data, the same configuration). With $D'$, $E'$, $F'$ the feet of the perpendiculars from $P$, each shaded right triangle has angle $\\theta$ at $D$, $E$ or $F$, so $DD'=PD'\\cot\\theta$, and the same at $E$ and $F$.",
        (-6.0, 61.0, -6.0, 53.0), width=400)
tri(A, B, C)
for X_, Y_ in ((D, Dp), (E, Ep), (F, Fp)): f.poly([X_, Y_, P], "ff")
for X_ in (D, E, F): f.seg(X_, P, "key")
for X_, Y_ in ((Dp, C), (Ep, A), (Fp, B)): f.seg(P, X_, "key2"); f.right(X_, P, Y_, 6)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (D, "D", -90), (E, "E", 30), (F, "F", 150), (P, "P", 90),
                  (Dp, "D′", -90), (Ep, "E′", 30), (Fp, "F′", 150)): f.point(X_, n, at=at)
keep(f)

# ---- 2016 AIME I 6 (solution figure): D, the arc midpoint, is the center of the circle through A, B, I ----
A, B, C = (0.0, 0.0), (7.0, 0.0), (2.4, 5.2); I = incenter(A, B, C); O = circum(A, B, C); R_ = dist(O, A)
u = sub(I, C); Dd = add(C, mul(u, 2 * dot(sub(O, C), u) / dot(u, u))); L = meet(C, I, A, B)
assert close(dist(Dd, A), dist(Dd, I)) and close(dist(Dd, B), dist(Dd, I)) and close(dist(Dd, L) * dist(Dd, C), dist(Dd, I) ** 2)
f = Fig("aime16", "Triangle ABC in its circumcircle; the bisector of angle C passes through the incenter I, meets AB at L and the circle again at D; DA, DI and DB are equal",
        "The bisector from $C$ meets the circle again at the midpoint $D$ of arc $AB$. Then $DA=DI=DB$, and the triangles $DAL$ and $DCA$ are similar, so $DL\\cdot DC=DA^2=DI^2$.",
        (O[0] - R_ - 1.2, O[0] + R_ + 1.2, min(O[1] - R_, Dd[1] - dist(Dd, I)) - 1.2, O[1] + R_ + 1.2), width=360)
f.circle(O, R_, "aux"); f.circle(Dd, dist(Dd, I), "aux"); tri(A, B, C); f.seg(C, Dd, "key")
for X_ in (A, B, I): f.seg(Dd, X_, "key2")
for X_, n, at in ((A, "A", 180), (B, "B", 0), (C, "C", 90), (I, "I", 0), (L, "L", 30), (Dd, "D", -90)): f.point(X_, n, at=at)
keep(f)

# ---- 2012 AMC 12A 18 (Example): BI from a tangent length and r ----
B, C = (0.0, 0.0), (25.0, 0.0); ax_ = 678 / 50; A = (ax_, math.sqrt(729 - ax_ * ax_))
I = incenter(A, B, C); Ft = foot(I, A, B); r = dist(I, Ft)
assert close(dist(A, B), 27) and close(dist(A, C), 26) and close(dist(B, Ft), 13) and close(r * r, 56) and close(dist(B, I), 15)
f = Fig("amc12", "Triangle ABC with sides AB 27, BC 25, CA 26 and its incircle centered at I, touching AB at F; the right triangle BFI is shaded",
        "The incircle touches $AB$ at $F$. In the right triangle $BFI$, $BF=s-b=13$ and $IF=r=\\sqrt{56}$, so $BI=15$.",
        (-3.0, 28.0, -3.0, 26.0), width=360)
f.circle(I, r, "aux"); f.poly([B, Ft, I], "ff"); tri(A, B, C); f.seg(I, Ft, "key2"); f.seg(B, I, "key"); f.right(Ft, I, A, 7)
f.length(B, Ft, "13", side=1); f.length(I, B, "15", side=1)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (I, "I", -30), (Ft, "F", 150)): f.point(X_, n, at=at)
keep(f)

# ---- 2009 AIME I 5 (Example): the parallelogram APCM and the masses on CL ----
cg = -0.02; C = (0.0, 0.0); A = (450.0, 0.0); B = (300 * cg, 300 * math.sqrt(1 - cg * cg)); K = lerp(A, C, .5)
L = lerp(A, B, 3 / 5); P = meet(B, K, C, L); M = add(K, sub(K, P))
assert close(dist(A, L) / dist(L, B), 450 / 300) and close(ang(C, A, L), ang(C, L, B)) and close(dist(A, M), 180, 1e-6)
assert close(dist(C, P), 180, 1e-6) and close(dist(L, P), 72, 1e-6)
f = Fig("aime09", "Triangle ABC with K the midpoint of AC, the bisector CL from C meeting BK at P, and M on line BK beyond K with KM equal to KP; APCM is a parallelogram",
        "$K$ bisects both $AC$ and $PM$, so $APCM$ is a parallelogram and $CP=AM=180$. The masses $2$, $3$, $2$ at $A$, $B$, $C$ give $CP:PL=5:2$.",
        (-60.0, 500.0, -110.0, 340.0), width=380)
f.poly([A, P, C, M], "ff"); tri(A, B, C); f.seg(C, L, "key"); f.seg(B, M, "aux"); f.seg(A, M, "key2"); f.seg(A, P, "aux")
f.angle(C, B, L, 1, 26, "key"); f.angle(C, L, A, 1, 30, "key"); f.ticks(A, K, 1); f.ticks(K, C, 1); f.ticks(P, K, 2, "aux"); f.ticks(K, M, 2, "aux")
for X_, n, at in ((A, "A", -30), (B, "B", 90), (C, "C", 210), (K, "K", -90), (L, "L", 30), (P, "P", 160), (M, "M", -60)): f.point(X_, n, at=at)
keep(f)

# ---- Menelaus Example: where the line leaves the triangle ----
A, B, C = (1.8, 5.0), (0.0, 0.0), (6.0, 0.0); F = lerp(A, B, 1 / 3); E = lerp(A, C, 3 / 4); D = meet(F, E, B, C)
assert close(dist(B, D) / dist(D, C), 6) and close(dist(C, D), dist(B, C) / 5) and D[0] > C[0]
f = Fig("menelaus-ex", "Triangle ABC with F on AB one third of the way from A, E on AC three quarters of the way from A, and the line FE meeting line BC beyond C at D",
        "$AF:FB=1:2$ and $AE:EC=3:1$. The line $FE$ leaves the triangle through the extension of $BC$ beyond $C$, at $D$ with $BD:DC=6:1$, so $CD=\\frac15BC$.",
        (-1.0, 8.4, -1.4, 6.0), width=400)
tri(A, B, C); f.seg(C, D, "aux"); f.seg(F, D, "key"); f.ticks(A, F, 1); f.ticks(F, lerp(F, B, .5), 1); f.ticks(lerp(F, B, .5), B, 1)
for i_ in range(4): f.ticks(lerp(A, C, i_ / 4), lerp(A, C, (i_ + 1) / 4), 2)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -90), (D, "D", -90), (E, "E", 40), (F, "F", 160)): f.point(X_, n, at=at)
keep(f)

# ---- 2011 AIME II 4 (Example): Menelaus in triangle ADC ----
A = (0.0, 0.0); C = (11 * math.cos(math.radians(70)), 11 * math.sin(math.radians(70))); B = (20.0, 0.0)
D = lerp(B, C, 20 / 31); Mm = lerp(A, D, .5); P = meet(B, Mm, A, C)
assert close(ang(A, B, D), ang(A, D, C)) and close(dist(C, P) / dist(P, A), 31 / 20)
f = Fig("aime11", "Triangle ABC with AB = 20/11 AC, the bisector AD, its midpoint M, and the line BM meeting AC at P; triangle ADC is shaded",
        "The line $B$–$M$–$P$ crosses $AD$ at its midpoint, $AC$ at $P$ and the line $DC$ at $B$, outside segment $DC$: Menelaus in the shaded triangle $ADC$.",
        (-2.0, 22.0, -2.4, 12.4), width=420)
f.poly([A, D, C], "ff"); tri(A, B, C); f.seg(A, D, "key2"); f.seg(B, P, "key"); f.ticks(A, Mm, 1, "key2"); f.ticks(Mm, D, 1, "key2")
f.angle(A, B, D, 1, 34, "key2"); f.angle(A, D, C, 1, 40, "key2")
for X_, n, at in ((A, "A", 210), (B, "B", -30), (C, "C", 90), (D, "D", 40), (Mm, "M", -90), (P, "P", 150)): f.point(X_, n, at=at)
keep(f)

# ---- 2002 AMC 12B 23 (Example): a median equal to its side ----
r2 = math.sqrt(2); B, C = (0.0, 0.0), (r2, 0.0); A = (-1 / (2 * r2), math.sqrt(1 - 1 / 8)); Mm = lerp(B, C, .5)
assert close(dist(A, B), 1) and close(dist(A, C), 2) and close(dist(A, Mm), r2)
f = Fig("amc02", "Triangle ABC with AB = 1, AC = 2 and the median AM from A to the midpoint M of BC; the median and BC have the same length",
        "$AB=1$, $AC=2$, and the median $AM$ equals $BC$. The angle at $B$ is obtuse: $BC=\\sqrt2$.",
        (-0.9, 1.9, -0.4, 1.3), width=320)
tri(A, B, C); f.seg(A, Mm, "key"); f.ticks(B, Mm, 1, "key2"); f.ticks(Mm, C, 1, "key2")
f.length(A, B, "1", side=1); f.length(C, A, "2", side=1)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (Mm, "M", -90)): f.point(X_, n, at=at)
keep(f)

# ---- 2019 HMMT November Theme 3 (Example): three distances and the incircle ----
h = 7.0; sd = 2 * h / math.sqrt(3); A, B, C = (sd / 2, h), (0.0, 0.0), (sd, 0.0)
# P is 1 from BC, 4 from AB, 2 from CA: on y = 1 and the line parallel to AB at distance 4.
nAB = (math.sqrt(3) / 2, -0.5); P = ((4 + 0.5) / (math.sqrt(3) / 2), 1.0)
Dp, Ep, Fp = foot(P, B, C), foot(P, C, A), foot(P, A, B)
assert close(dist(P, Dp), 1) and close(dist(P, Fp), 4) and close(dist(P, Ep), 2)
Ic = (sd / 2, h / 3)
f = Fig("hmmt19", "An equilateral triangle with an interior point P at distances 1, 2 and 4 from the sides, and the incircle of radius 7/3",
        "The distances $1$, $2$, $4$ from $P$ add up to the height $7$. The incircle's radius is a third of the height.",
        (-1.0, sd + 1.0, -1.2, h + 0.8), width=340)
f.circle(Ic, h / 3, "aux"); tri(A, B, C)
for X_, Y_, t in ((Dp, C, "1"), (Ep, A, "2"), (Fp, B, "4")): f.seg(P, X_, "key"); f.right(X_, P, Y_, 7); f.length(P, X_, t, side=-1)
f.dot(P); f.point(P, "P", at=60)
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30)): f.point(X_, n, at=at)
keep(f)

# ---- 2020 BMT Geometry 8 (Example): the reflected medians are the symmedians ----
B, C = (0.0, 0.0), (14.0, 0.0); ax_ = (14 * 14 + 17 * 17 - 12 * 12) / 28; A = (ax_, math.sqrt(17 * 17 - ax_ * ax_))
I = incenter(A, B, C); Ma = lerp(B, C, .5); Mr = reflect(Ma, A, I); D = meet(A, Mr, B, C)
a, b, c = 14, 12, 17; Kp = ((a * a * A[0] + b * b * B[0] + c * c * C[0]) / (a * a + b * b + c * c), (a * a * A[1] + b * b * B[1] + c * c * C[1]) / (a * a + b * b + c * c))
E, F = meet(B, Kp, C, A), meet(C, Kp, A, B)
assert close(dist(B, D) / dist(D, C), c * c / (b * b)) and close(cross(sub(D, A), sub(Kp, A)), 0, 1e-9)
assert close(dist(C, E) / dist(E, A), a * a / (c * c)) and close(dist(A, F) / dist(F, B), b * b / (a * a))
assert close(area(Kp, A, B) / area(Kp, B, C), c * c / (a * a)) and close(area(Kp, C, A) / area(Kp, B, C), b * b / (a * a))
Pb = meet(A, I, B, C)
f = Fig("bmt20", "Triangle ABC with sides 17, 14, 12; from A the median AM, the bisector AP and the reflected median AD; the three reflected medians AD, BE, CF meet at K",
        "From $A$: the median $AM$, the bisector $AP$, and the reflection $AD$ of the median in the bisector, which is the symmedian. The three symmedians meet at $K$, and $[KAB]:[KBC]:[KCA]=c^2:a^2:b^2$.",
        (-1.6, 15.6, -1.6, 13.4), width=380)
tri(A, B, C); f.seg(A, Ma, "key2"); f.seg(A, Pb, "aux"); f.seg(A, D, "key"); f.seg(B, E, "key"); f.seg(C, F, "key")
f.angle(A, B, Ma, 1, 40, "key2"); f.angle(A, D, C, 1, 40, "key2")
for X_, n, at in ((A, "A", 90), (B, "B", 210), (C, "C", -30), (Ma, "M", -90), (Pb, "P", -90), (D, "D", -90), (E, "E", 30), (F, "F", 150), (Kp, "K", 0)): f.point(X_, n, at=at)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_08.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
