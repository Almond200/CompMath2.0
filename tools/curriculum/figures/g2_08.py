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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3)
def ins(Z): return incen(Z["A"], Z["B"], Z["C"])
def tch(Z, I): return foot(I, Z["B"], Z["C"]), foot(I, Z["C"], Z["A"]), foot(I, Z["A"], Z["B"])
def div(p, q, m, n): return lerp(p, q, m / (m + n))   # pX : Xq = m : n
Z = tri(11, 12, 13.5); k = 12 / dist(Z["A"], (5.5, 0.0)); Z = {n: mul(p, k) for n, p in Z.items()}; Z["M"], Z["G"] = mid(Z["B"], Z["C"]), mul(add(add(Z["A"], Z["B"]), Z["C"]), 1 / 3); Z["N"], Z["L"] = mid(Z["C"], Z["A"]), mid(Z["A"], Z["B"]); assert near(dist(Z["A"], Z["G"]), 8) and near(dist(Z["G"], Z["M"]), 4)
keep(draw("c-open", "Triangle ABC with its medians meeting at the centroid G", "$G$ cuts the median $AM$ into parts in the ratio $2:1$.", Z, given="ABCA", key="AG", key2="GM", aux="BN CL", ticks="BM MC", hide="N L", at={"G": 30, "M": -90}))
def aas(a, B, C):
    B_, C_ = (0.0, 0.0), (float(a), 0.0); return {"A": meet(B_, deg(B), C_, add(C_, deg(180 - C))), "B": B_, "C": C_}
Z = aas(8, 70, 60); Z["I"] = ins(Z); assert near(angle_at(Z["I"], Z["B"], Z["C"]), 115)
keep(draw("c-bic", "Triangle ABC with angles 50, 70, 60 degrees and its incenter I joined to B and C", "The bisectors halve the angles at $B$ and $C$.", Z, given="ABCA", key="BI CI", ang="B:CI=35° C:IB=30°", ang2="I:BC", at={"I": 90}, rad=34))
Z = aas(6, 120, 30); Z["H"] = orth(Z["A"], Z["B"], Z["C"]); Z["D"], Z["E"] = foot(Z["A"], Z["B"], Z["C"]), foot(Z["C"], Z["A"], Z["B"]); assert near(angle_at(Z["H"], Z["B"], Z["C"]), 30)
keep(draw("c-bhc", "Triangle ABC with a 120-degree angle at B and its orthocenter H outside", "The angle at $B$ is obtuse, so $H$ is outside, beyond $B$.", Z, given="ABCA", aux="AHC DB EB", key="HB", right="D:AB E:CB", ang="B:CA=120°", ang2="H:CB", names={"D": "", "E": ""}, at={"B": 150}))
Z = tri(14, 15, 13); Z["I"] = ins(Z); Z["D"], Z["E"], Z["F"] = tch(Z, Z["I"]); assert near(dist(Z["B"], Z["D"]), 6) and near(dist(Z["C"], Z["D"]), 8) and near(dist(Z["A"], Z["E"]), 7)
keep(draw("c-tangent", "The 13-14-15 triangle with its incircle and the tangent lengths 6, 7, 8", "The two tangents from each vertex are equal.", Z, given="ABCA", circ=[("I", 4, "key")], lens="BD=6; DC=8; CE=8; EA=7; AF=7; FB=6", names={k: "" for k in "DEF"}, at={"I": 0}))
Z = aas(8, 60, 50); T0 = Z; Z = {"B": (0.0, 0.0), "A": (0.0, 5.0), "C": (8.0, 0.0)}; Z["O"] = mid(Z["A"], Z["C"]); assert near(dist(orth(Z["A"], Z["B"], Z["C"]), Z["B"]), 0); Z["E"] = foot(Z["B"], Z["A"], Z["C"])
keep(draw("p-umd23", "A right triangle ABC in its circumcircle with the altitude from the right angle", "With a right angle at $B$, two of the altitudes are the legs, and all three meet at $B=H$.", Z, given="ABCA", aux="BE", circ=[("O", dist(Z["O"], Z["A"]), "given")], right="B:AC E:BC", hide="O E", names={"B": "B = H"}, at={"B": 235}))
Z = {"A": O, "B": (8.0, 0.0), "C": mul(deg(60), 15)}; I = ins(Z); a, b, c = tch(Z, I); Z["I"], Z["D"], Z["E"], Z["F"] = I, c, a, b; assert near(dist(Z["A"], Z["D"]), 5) and near(dist(Z["B"], Z["C"]), 13)
keep(draw("p-lehigh24", "Triangle ABC with its incircle touching AB at D, with AD = 5, DB = 3 and a 60-degree angle at A", "Equal tangents: $5$ from $A$, $3$ from $B$ and $x$ from $C$.", Z, given="ABCA", circ=[("I", dist(I, c), "key")], ang="A:BC=60°", lens="AD=5; DB=3; BE=3; EC=x; CF=x; FA=5", names={"E": "", "F": "", "I": ""}, at={"D": -90}, hide="I", rad=20))
Z = tri(14, 15, 13); Z["D"] = (5.0, 0.0); Z["H"] = orth(Z["A"], Z["B"], Z["C"]); Z["E"] = foot(Z["B"], Z["A"], Z["C"]); assert near(Z["H"][1], 15 / 4)
keep(draw("p-ahsme64", "The 13-14-15 triangle with altitudes AD and BE meeting at H", "Triangles $BDH$ and $ADC$ are similar, since the marked angles are both $90^\\circ-C$.", Z, given="ABCA", key="AD", aux="BE", right="D:AC E:AB", ang2="B:DH A:DC", lens="BD=5; DC=9; AB=13; CA=15", at={"D": -90, "H": 130}))
Z = tri(10, 9, 6); Z["D"] = (4.0, 0.0); assert near(angle_at(Z["A"], Z["B"], Z["D"]), angle_at(Z["A"], Z["D"], Z["C"]))
keep(draw("c-bis", "Triangle ABC with AB = 6, AC = 9, BC = 10 and the bisector AD", "$BD:DC=6:9$.", Z, given="ABCA", key="AD", ang="A:BD A:DC", lens="AB=6; AC=9; BD=x; DC=10 − x", at={"D": 60}))
Z = tri(7, 6, 5.5); Z["F"] = div(Z["A"], Z["C"], 2, 3); Z["D"] = mid(Z["B"], Z["F"]); Z["E"] = meet(Z["A"], Z["D"], Z["B"], Z["C"]); assert near(dist(Z["B"], Z["E"]) / dist(Z["E"], Z["C"]), .4)
keep(draw("p-lehigh17", "Triangle ABC with F on AC, D the midpoint of BF, and AD extended to E on BC", "Masses $3$, $5$, $2$ at $A$, $B$, $C$ balance at $D$.", Z, given="ABCA", key="AE", key2="BF", ticks="BD DF", names={"A": "A: 3", "B": "B: 5", "C": "C: 2"}, at={"E": -90, "D": 150, "F": 40}))
Z = {"A": O}; al = 48; Z["C"], Z["B"] = mul(deg(al), 1), mul(deg(-0), 3); Z = {"A": O, "B": (3.0, 0.0), "C": mul(deg(70), 1)}; Z["D"] = div(Z["B"], Z["C"], 3, 1); Z["M"] = mid(Z["A"], Z["D"]); Z["P"] = meet(Z["B"], Z["M"], Z["A"], Z["C"]); assert near(dist(O, Z["P"]), 3 / 7) and near(angle_at(O, Z["B"], Z["D"]), 35)
keep(draw("p-lehigh18", "Triangle ABC with bisector AD and the line from B through the midpoint of AD meeting AC at P", "Masses $4$, $1$, $3$ at $A$, $B$, $C$ balance at the midpoint of $AD$.", Z, given="ABCA", key="BP", key2="AD", ang="A:BD A:DC", ticks="AM MD", lens="AB=3; AC=1", names={"M": ""}, rad=30))
Z = tri(16, 11, 6); Z = {"A": Z["A"], "B": Z["B"], "C": Z["C"]}; assert near(dist(Z["A"], Z["C"]), 11); Z["D"] = div(Z["A"], Z["C"], 3, 8); assert near(angle_at(Z["B"], Z["A"], Z["D"]), angle_at(Z["B"], Z["D"], Z["C"]))
keep(draw("p-amc10", "Triangle ABC with the bisector BD cutting AC into 3 and 8", "The sides at $B$ are in the ratio $3:8$. The figure has $k=2$.", Z, given="ABCA", key="BD", ang="B:CD B:DA", lens="AD=3; DC=8; AB=3k; BC=8k", at={"D": 60}, rad=44))
Z = tri(10, 9, 6); Z["D"], Z["E"], Z["F"] = div(Z["B"], Z["C"], 6, 9), div(Z["C"], Z["A"], 10, 6), div(Z["A"], Z["B"], 9, 10); Z["I"] = ins(Z); assert near(pdist(Z["I"], Z["C"], Z["F"]), 0)
keep(draw("c-incprod", "Triangle ABC with its three angle bisectors AD, BE, CF meeting at I", "The bisectors meet at the incenter $I$.", Z, given="ABCA", key="AD BE CF", at={"D": -90, "I": 75, "F": 150, "E": 40}))
Z = tri(9, 8, 8); Z["D"], Z["E"], Z["F"] = div(Z["B"], Z["C"], 2, 1), div(Z["C"], Z["A"], 3, 1), div(Z["A"], Z["B"], 1, 6); Z["P"] = meet(Z["A"], Z["D"], Z["B"], Z["E"]); assert near(pdist(Z["P"], Z["C"], Z["F"]), 0)
keep(draw("c-ceva", "Triangle ABC with concurrent cevians AD, BE, CF", "Going around the triangle: $BD:DC=2:1$, $CE:EA=3:1$ and $AF:FB=1:6$.", Z, given="ABCA", key="AD BE CF", at={"D": -90, "P": 200, "F": 150, "E": 40}))
Z = tri(9, 7, 8); Z["D"], Z["E"], Z["F"] = mid(Z["B"], Z["C"]), mid(Z["C"], Z["A"]), mid(Z["A"], Z["B"]); Z["G"] = meet(Z["A"], Z["D"], Z["B"], Z["E"]); assert near(pdist(Z["G"], Z["C"], Z["F"]), 0)
keep(draw("c-medians", "Triangle ABC with its three medians", "Each of the three ratios around the triangle is $1$.", Z, given="ABCA", key="AD BE CF", ticks="BD DC CE*2 EA*2 AF*3 FB*3", at={"D": -90, "G": 75, "F": 150, "E": 40}))
Z = tri(8, 7, 6); Z["M"] = mid(Z["B"], Z["C"]); Z["D"] = mid(Z["A"], Z["M"]); Z["N"] = meet(Z["B"], Z["D"], Z["A"], Z["C"]); assert near(dist(Z["D"], Z["N"]) * 3, dist(Z["B"], Z["D"]))
keep(draw("p-columbus10", "Triangle ABC with median AM, its midpoint D, and BD extended to N on AC", "Masses $2$, $1$, $1$ at $A$, $B$, $C$ balance at $D$.", Z, given="ABCA AM", key="DN", key2="BD", ticks="BM MC AD*2 DM*2", names={"A": "A: 2", "B": "B: 1", "C": "C: 1"}, at={"M": -90, "D": 25, "N": 40}))
Z = {"A": (2.0, 5.0), "B": O, "C": (7.0, 0.0), "P": (3.0, 1.5)}; Z["D"], Z["E"], Z["F"] = meet(Z["A"], Z["P"], O, Z["C"]), meet(O, Z["P"], Z["A"], Z["C"]), meet(Z["C"], Z["P"], Z["A"], O)
keep(draw("p-ahsme51", "Triangle ABC cut into six triangles by the cevians through P", "The example: six triangles, with no two opposite ones equal in area or similar.", Z, given="ABCA AD BE CF", fill="AFP", fill2="DCP", at={"D": -90, "P": 200, "F": 160, "E": 40}))
Z = tri(6, 3, 6); Z["D"] = (4.0, 0.0); assert near(dist(Z["A"], Z["D"]) ** 2, 10)
keep(draw("c-bislen", "Triangle ABC with AB = 6, AC = 3, BC = 6 and the bisector AD", "$AD^2=AB\\cdot AC-BD\\cdot DC$.", Z, given="ABCA", key="AD", ang="A:BD A:DC", lens="AB=6; AC=3; BD=4; DC=2", at={"D": -90}))
Z = {"A": O, "B": mul(deg(-150), 6), "C": mul(deg(-30), 3)}; Z["D"] = (0.0, 0.0); Z["D"] = meet(O, (0.0, -1.0), Z["B"], Z["C"]); assert near(norm(Z["D"]), 2)
keep(draw("p-ahsme83", "Triangle ABC with a 120-degree angle at A cut in half by AD", "The two pieces have areas $\\frac12\\cdot6\\cdot AD\\sin60^\\circ$ and $\\frac12\\cdot3\\cdot AD\\sin60^\\circ$.", Z, given="ABCA", key="AD", ang="A:BD=60° A:DC=60°", lens="AB=6; AC=3", at={"A": 90}))
Z = {"C": O, "A": (6.0, 0.0), "B": mul(deg(135), math.sqrt(2))}; Z["M"] = mid(Z["A"], Z["B"]); assert near(dist(Z["A"], Z["B"]) ** 2, 50) and near(norm(Z["M"]) ** 2, 6.5)
keep(draw("p-lehigh09", "Triangle ABC with a 135-degree angle at C and the median CC'", "The median from the obtuse angle.", Z, given="ABCA", key="CM", ang="C:AB=135°", ticks="AM MB", lens="CB=√2; CA=6", names={"M": "C′"}, at={"C": -110, "M": 70}))
Z = tri(7, 8, 9); Z["D"], Z["E"] = mid(Z["B"], Z["C"]), mid(Z["C"], Z["A"]); Z["G"] = meet(Z["A"], Z["D"], Z["B"], Z["E"]); Z["G′"] = sub(mul(Z["D"], 2), Z["G"]); Z["P"] = meet(Z["G′"], Z["E"], Z["C"], Z["G"]); assert near(dist(Z["P"], Z["G"]), math.sqrt(145) / 9)
keep(draw("p-hmmt12", "Triangle ABC with centroid G, its reflection G' in D, and G'E meeting CG at P", "$P$ is the centroid of triangle $ACG'$, which is shaded.", Z, given="ABCA", key="CG", key2="G′E", aux="AG′C BE", fill="ACG′", ticks="AG GG′ AE*2 EC*2", at={"D": 200, "P": 20, "G": 160, "E": 40}))
Z = {"C": O, "B": (5.0, 0.0), "A": (0.0, 4.0)}; Z = {"A": O, "B": (3.0, 0.0), "C": (0.0, 4.0)}; assert near(dist(Z["B"], Z["C"]), 5); Z["P"] = ins(Z); Z["D"], Z["E"], Z["F"] = (meet(O, Z["P"], Z["B"], Z["C"]), meet(Z["B"], Z["P"], O, Z["C"]), meet(Z["C"], Z["P"], O, Z["B"])); assert near(dist(Z["P"], Z["D"]) / norm(Z["D"]), 5 / 12)
keep(draw("c-incsum", "The 3-4-5 triangle with its three bisectors meeting at P", "The lower part of each bisector is colored orange.", Z, given="ABCA", key="AP BP CP", key2="PD PE PF", right="A:BC", lens="AB=3; AC=4; BC=5", at={"P": 20, "F": -90, "E": 180, "D": 40}))
Z = tri(9, 8, 7.4); Z["O"] = (3.7, 1.9); Z["A′"], Z["B′"], Z["C′"] = (meet(Z["A"], Z["O"], Z["B"], Z["C"]), meet(Z["B"], Z["O"], Z["A"], Z["C"]), meet(Z["C"], Z["O"], Z["A"], Z["B"])); assert near(sum(dist(Z["O"], Z[k + "′"]) / dist(Z[k], Z[k + "′"]) for k in "ABC"), 1)
keep(draw("p-aime92", "Triangle ABC with concurrent cevians AA', BB', CC' through O", "For every such point, $\\frac{OA'}{AA'}+\\frac{OB'}{BB'}+\\frac{OC'}{CC'}=1$.", Z, given="ABCA", key="AO BO CO", key2="OA′ OB′ OC′", at={"A′": -90, "O": 20, "C′": 150, "B′": 40}))
Z = tri(14, 13, 15); Ea = excen(Z["A"], Z["B"], Z["C"]); Z["Iₐ"] = Ea; assert near(-Ea[1], 12); d = foot(Ea, Z["B"], Z["C"]); e, f = foot(Ea, Z["A"], Z["C"]), foot(Ea, Z["A"], Z["B"]); Z["T"], Z["E"], Z["F"] = d, e, f; Z["e"], Z["f"] = lerp(Z["A"], e, 1.12), lerp(Z["A"], f, 1.12); assert near(dist(Z["A"], e), 21)
keep(draw("c-exr", "The triangle with sides 13, 14, 15 and the excircle that touches the side 14", "The tangents from $A$ to the excircle have length $s=21$.", Z, given="ABCA", aux="Cf Be".replace("Cf", "Bf").replace("Be", "Ce"), key="I-T".replace("I-T", "Iₐ-T"), circ=[(Ea, 12, "given")], right="T:B-Iₐ", hide="e f", names={k: "" for k in "TEF"}, lens="BC!=14; AB=15; CA=13; Iₐ-T=12", at={"Iₐ": -90}))
r = 5.0; Z = {"A": O, "O": (13.0, 0.0)}; P, Q = tangents(O, Z["O"], 5); assert near(norm(P), 12)
def third(Z, l):   # B on AP with AB = l and the other tangent from B meeting AQ at C
    B = mul(unit(P), l); u = [t for t in tangents(B, Z["O"], dist(Z["O"], P)) if dist(t, P) > 1e-6][0]; return B, meet(B, u, O, Q), u
g_ = lambda l: dist(*third(Z, l)[:2]) - 7
l = bisect(g_, 8.6, 11.9); Z["B"], Z["C"], Z["T"] = third(Z, l); Z["P"], Z["Q"] = P, Q; assert near(l + norm(Z["C"]), 17)
keep(draw("ex-hmmt07", "The circle of radius 5 with center O, the tangents from A, and the tangent BC = 7", "Here $AO=13$ and $BC=7$. $BC$ separates $A$ from the circle, so the circle is an excircle of triangle $ABC$.", Z, given="A-P A-Q", key="BC", aux="AO OP OT", circ=[("O", 5, "given")], right="P:AO", lens="OP=5", names={"P": "", "Q": "", "T": ""}, at={"O": 0}))
Z = {"A": O, "O": (17.0, 0.0)}; P, Q = tangents(O, Z["O"], 8); assert near(norm(P), 15); Z["B"], Z["C"], Z["T"] = third(Z, 8.6); Z["P"], Z["Q"] = P, Q; assert near(norm(Z["B"]) + norm(Z["C"]) + dist(Z["B"], Z["C"]), 30)
keep(draw("p-bmt23", "The circle of radius 8 with tangents AP and AQ of length 15 and a third tangent BC", "Here $AO=17$. $BC$ is cut at its point of contact into pieces equal to $BP$ and $CQ$.", Z, given="A-P A-Q", key="BC", aux="AO OP", circ=[("O", 8, "given")], right="P:AO", ticks="BP BT CT*2 CQ*2", lens="OP=8", names={"T": ""}, at={"O": 0}))
Z = tri(14, 15, 13); H = orth(Z["A"], Z["B"], Z["C"]); Z["D"], Z["E"], Z["F"] = foot(Z["A"], Z["B"], Z["C"]), foot(Z["B"], Z["C"], Z["A"]), foot(Z["C"], Z["A"], Z["B"]); Z["H"] = H; Z["I"], Z["J"], Z["K"] = mid(Z["A"], H), mid(Z["B"], H), mid(Z["C"], H); n = circum(Z["D"], Z["E"], Z["F"]); assert all(near(dist(n, Z[k]), 65 / 16) for k in "DEFIJK") and near(polyarea([Z[k] for k in "IJK"]), 21)
keep(draw("ex-smt22g", "The 13-14-15 triangle with its altitudes and the nine-point circle meeting them at I, J, K", "$I$, $J$, $K$ are the midpoints of $AH$, $BH$, $CH$.", Z, given="ABCA", aux="AD BE CF", key="IJKI", circ=[(n, 65 / 16, "key2")], at={"D": -90, "H": 20, "F": 160, "E": 40, "I": 160, "J": 130, "K": 60}))
Z = tri(14, 15, 13); H = orth(Z["A"], Z["B"], Z["C"]); Z["H"] = H; Z["P"], Z["Q"] = circum(Z["A"], H, Z["B"]), circum(Z["A"], H, Z["C"]); assert near(dist(Z["P"], Z["Q"]), 14)
keep(draw("p-hmmt16", "Triangle ABC with orthocenter H and the circles AHB and AHC with centers P and Q", "The two circles have the same radius as the circumcircle, and $PQ$ equals $BC$.", Z, given="ABCA", key="PQ", aux="AH", circ=[("P", dist(Z["P"], H), "key2"), ("Q", dist(Z["Q"], H), "key2")], lens="BC=14", at={"H": -40, "A": 90}))
Z = {"C": O, "A": (0.0, s), "B": (1.0, 0.0)}; Z["O"], Z["I"] = mid(Z["A"], Z["B"]), ins(Z); assert near(dist(Z["O"], Z["I"]) ** 2, 2 - s)
keep(draw("p-smt13", "The 30-60-90 triangle with hypotenuse 2, its incircle with center I, and the circumcenter O", "$O$ is the midpoint of the hypotenuse.", Z, given="ABCA", key="IO", circ=[("I", (s - 1) / 2, "aux")], right="C:AB", lens="CB=1; AC=√3", at={"I": 200, "O": 30}))
def eq(h, d1, d2):   # equilateral with height h; point with distances d1 to BC and d2 to CA
    a = 2 * h / s; Z = {"A": (a / 2, h), "B": O, "C": (a, 0.0)}; y = d1; x = bisect(lambda x: pdist((x, y), Z["C"], Z["A"]) - d2, y / s, a - y / s); Z["P"] = (x, y); return Z
Z = eq(9, 2, 3); Z["D"], Z["E"], Z["F"] = tch(Z, Z["P"]); assert near(dist(Z["P"], Z["F"]), 4)
keep(draw("c-viv", "An equilateral triangle with the perpendiculars from a point P to its sides", "The three perpendiculars add to the height $9$.", Z, given="ABCA", key="PD PE PF", right="D:PC E:PA F:PB", lens="PD=2; PE=3", names={"D": "", "E": "", "F": "", "A": "", "B": "", "C": ""}, at={"P": 100}))
a = 6; Z = {"A": (3.0, 3 * s), "B": O, "C": (6.0, 0.0), "P": (3.0, s)}; Z["D"], Z["E"], Z["F"] = tch(Z, Z["P"])
keep(draw("c-feet", "An equilateral triangle with the perpendiculars from its center to the sides", "$BD$, $CE$ and $AF$ are in color.", Z, given="ABCA", key="BD CE AF", aux="PD PE PF", right="D:PC E:PA F:PB", lens="BD=3; CE=3; AF=3", at={"D": -90, "P": 30, "E": 30, "F": 150}))
h = 6; a = 12 / s; Z = {"A": (a / 2, 6.0), "B": O, "C": (a, 0.0), "O": (a / 2, 2.0), "P": (a / 2, 0.0)}; Z["E"], Z["F"] = foot(Z["P"], Z["A"], Z["C"]), foot(Z["P"], Z["A"], Z["B"]); assert near(dist(Z["P"], Z["E"]), 3)
keep(draw("c-dir", "An equilateral triangle with its incircle touching BC at P and the perpendiculars from P to the other sides", "The distances are $0$, $3$ and $3$.", Z, given="ABCA", key="PE PF", aux="OP", circ=[("O", 2, "given")], right="E:PA F:PB", lens="PE=3; PF=3", names={"E": "", "F": ""}, at={"P": -90, "O": 90}))
ok = [r for r in [bisect(lambda r: (1 - r) ** 2 + (4 - r) ** 2 + (2 * r - 5) ** 2 - 1.5 * r * r, 3.9, 6)]]; r = ok[0]; Z = eq(3 * r, 1, 4); assert near(dist(Z["P"], (3 * r / s, r)), r); Z["D"], Z["E"], Z["F"] = tch(Z, Z["P"]); Z["O"] = (3 * r / s, r); assert near(6 * r / s, 28 * s / 3)
keep(draw("p-pumac13v", "An equilateral triangle with its incircle and a point P of the circle at distances 1 and 4 from two sides", "The third distance is $3r-5$, because the three distances add to $3r$.", Z, given="ABCA", key="PD PE PF", circ=[("O", r, "aux")], right="D:PC E:PA F:PB", lens="PD!=1; PE=4; PF!=3r − 5", names={k: "" for k in "ABCDEFO"}, at={"P": 45}))
T = tri(14, 15, 13); y = 41 / 7; x = bisect(lambda x: pdist((x, y), T["A"], T["B"]) - 2, y * 5 / 12, 9); T["P"] = (x, y); T["D"], T["E"], T["F"] = tch(T, T["P"]); assert near(dist(T["P"], T["E"]), 4)
keep(draw("p-weighted", "The 13-14-15 triangle cut from P into three triangles with heights 2, 4 and d", "The heights from $P$ to the three sides.", T, given="ABCA", aux="PA PB PC", key="PD PE PF", right="D:PC E:PA F:PB", lens="PD=d; PE=4; PF=2; BC=14; AB=13; CA=15", names={k: "" for k in "ABCDEF"}, at={"P": 60}))
Z = tri(8, 6, 4); Z["D"], Z["M"], Z["E"] = (32 / 13, 0.0), (4.0, 0.0), (3.2, 0.0); assert near(angle_at(Z["A"], Z["D"], Z["E"]), angle_at(Z["A"], Z["E"], Z["M"]))
keep(draw("c-sym", "Triangle ABC with the symmedian AD, the bisector and the median AM", "The symmedian $AD$ is the mirror image of the median $AM$ in the bisector, dashed.", Z, given="ABCA AM", key="AD", aux="AE", ang2="A:DE A:EM", lens="AB=4; AC=6", names={"E": ""}, at={"D": -90, "M": -90}, rad=40))
Z = tri(8, 7, 5); Z["O"] = circum(Z["A"], Z["B"], Z["C"]); R = dist(Z["O"], Z["A"]); m = mid(Z["B"], Z["C"]); u = unit(sub(m, Z["O"])); Z["T"] = add(Z["O"], mul(u, R * R / dist(m, Z["O"]))); Z["D"] = meet(Z["A"], Z["T"], Z["B"], Z["C"]); assert near(Z["D"][0], 100 / 37); Z["a"], Z["b"], Z["c"] = (pt(Z[k], unit(sub(Z["T"], Z[k])), l) for k, l in (("A", 11), ("B", 6.6), ("C", 6.6)))
keep(draw("p-tangent", "Triangle ABC in its circumcircle with the tangents at B and C meeting at T and AT meeting BC at D", "The three lines meet at $T$, far below the figure. $AT$ is the symmedian from $A$.", Z, given="ABCA", key="Aa", aux="Bb Cc", circ=[("O", R, "given")], lens="AB=5; AC=7", hide="O a b c T", at={"D": 45}))
Z = tri(9, 8, 7.2); Z["O"], Z["H"], Z["D"] = circum(Z["A"], Z["B"], Z["C"]), orth(Z["A"], Z["B"], Z["C"]), foot(Z["A"], Z["B"], Z["C"]); assert near(angle_at(Z["A"], Z["B"], Z["H"]), angle_at(Z["A"], Z["O"], Z["C"]))
keep(draw("p-isoproof", "An acute triangle ABC in its circumcircle with the altitude AD through H and the radius AO", "The two marked angles at $A$ are equal.", Z, given="ABCA", key="AD", key2="AO", aux="OC", circ=[("O", dist(Z["O"], Z["A"]), "aux")], right="D:AC", ang="A:BD", ang2="A:OC", at={"D": -90, "H": 180, "O": 20}, rad=36))
Z = {"C": O, "A": (3.0, 0.0), "B": (0.0, 4.0)}; Z["D"] = (12 / 7, 12 / 7); assert near(pdist(Z["D"], Z["A"], Z["B"]), 0); I1, I2 = incen(Z["A"], Z["D"], O), incen(Z["B"], Z["D"], O); r1, r2 = pdist(I1, O, Z["A"]), pdist(I2, O, Z["B"]); assert near(r1 / r2, (10 - math.sqrt(2)) * 3 / 28)
keep(draw("r-amc08", "The 3-4-5 triangle with the bisector CD of the right angle and the two inscribed circles", "The circles have radii $r_a$ and $r_b$.", Z, given="ABCA", key="CD", circ=[(I1, r1, "key2"), (I2, r2, "key2")], right="C:AB", lens="CA=3; CB=4; AD=15/7; DB=20/7", at={"D": 40}))
Z = tri(14, 15, 13); Z["D"], Z["E"] = (7.0, 0.0), (6.5, 0.0); Z["F"] = (5.0, 0.0); assert near(angle_at(Z["A"], Z["B"], Z["E"]), angle_at(Z["A"], Z["E"], Z["C"]))
keep(draw("r-amc00", "The 13-14-15 triangle with the altitude, the bisector AE and the median AD from A", "Triangle $ADE$ is the thin triangle, with height $12$.", Z, given="ABCA", key="AE", key2="AD", aux="AF", fill="ADE", right="F:AB", lens="AB=13; AC=15; AF!=12", names={"F": ""}, at={"D": -45, "E": -120}))
Z = tri(10, 17, 9); Z = {"A": O, "C": (17.0, 0.0)}; Z["B"] = max(circle_circle(O, 9, Z["C"], 10), key=lambda p: p[1]); Z["B′"] = (Z["B"][0], -Z["B"][1]); cg = lambda p: mul(add(add(O, Z["C"]), p), 1 / 3); Z["G"], Z["G′"] = cg(Z["B"]), cg(Z["B′"]); assert near(dist(Z["G"], Z["G′"]), 48 / 17)
Z["M"] = (8.5, 0.0)
keep(draw("r-lehigh22", "Triangle ABC, its reflection AB'C in AC, and the centroids G and G'", "$GG'$ is parallel to $BB'$ and one third as long.", Z, given="ABCA", aux="AB′C BMB′", key="GG′", key2="BB′", lens="AB=9; BC=10", names={"M": ""}, at={"G": 50, "G′": -40}))
b_, c_ = 9 + math.sqrt(21), 9 - math.sqrt(21); Z = tri(12, b_, c_); Z["A′"] = (Z["A"][0], -Z["A"][1]); Z["O"] = circum(Z["A"], Z["B"], Z["C"]); assert near(dist(Z["A′"], Z["O"]), 6 * s) and near(angle_at(Z["A"], Z["B"], Z["C"]), 60); Z["E"] = (6.0, 0.0); Z["D"] = (Z["A"][0], 0.0)
keep(draw("r-chmmc22", "Triangle ABC with circumcenter O and the reflection A' of A in BC", "$O$ is $2\\sqrt3$ above $BC$, and $A'$ is $\\frac{5\\sqrt3}2$ below it.", Z, given="ABCA", key="OA′", aux="AA′ OE", circ=[("O", 4 * s, "aux")], right="D:AC E:OC", lens="BE=6; EC=6", names={"D": "", "E": ""}, at={"O": 90}))
Z = {"C": O}; Z = tri(14, 15, 13); I = ins(Z); sc = 1
z = 245 / 2; Z = {"A": O, "B": (50.0, 0.0), "P": (23.0, 0.0)}; Z["C"] = max(circle_circle(O, 23 + z, Z["B"], 27 + z), key=lambda p: p[1]); Z["I"] = ins(Z); assert near(Z["I"][1], 21) and near(Z["I"][0], 23); a, b, c = tch(Z, Z["I"]); Z["Q"], Z["R"] = a, b
keep(draw("r-aime99", "Triangle ABC with its incircle of radius 21 touching AB at P", "The two tangents from $C$ have length $z$.", Z, given="ABCA", key="IP", circ=[("I", 21, "given")], right="P:IB", lens="AP=23; PB=27; IP!=21; CR=z; QC=z", names={"Q": "", "R": ""}, at={"P": -90, "I": 90}))
t = 2 * s; Z = {"A": O, "B": (3 * t, 0.0), "C": (0.0, 4 * t)}; Z["P"], Z["Q"] = (0.0, 1.5 * t), (4 / 3 * t, 0.0); assert near(polyarea([O, Z["B"], Z["P"]]), 27) and near(polyarea([O, Z["C"], Z["Q"]]), 32)
keep(draw("r-cmimc16", "Triangle ABC with the bisectors BP and CQ", "The areas compare along $AC$ and along $AB$.", Z, given="ABCA", key="BP", key2="CQ", ang="B:PA B:CP", ang2="C:AQ C:QB", at={"Q": -90, "P": 180}, rad=40))
Z = tri(15, 14, 13); Z["D"] = mid(Z["B"], Z["C"]); G = mul(add(add(Z["A"], Z["B"]), Z["C"]), 1 / 3); Z["G"], Z["G′"] = G, sub(mul(Z["D"], 2), G); assert near(polyarea([Z["B"], G, Z["G′"]]), 28)
keep(draw("r-bmt16", "Triangle ABC with centroid G and its reflection G' in the midpoint of BC", "The shaded triangle has sides $BG$, $CG$ and $AG$.", Z, given="ABCA", aux="AG CG CG′", key="BGG′B", fill="BGG′", ticks="AG GG′", at={"D": 30, "G": 40}))
Z = tri(19, 70 / 3, 17); Z["I"], Z["E"] = ins(Z), excen(Z["A"], Z["B"], Z["C"]); Z["M"] = mid(Z["I"], Z["E"]); Z["D"] = pt(Z["A"], unit(sub(Z["B"], Z["A"])), 70 / 3); R = dist(Z["M"], Z["E"]); assert near(dist(Z["M"], Z["D"]), R) and near(dist(Z["M"], Z["B"]), R) and near(dist(Z["M"], Z["C"]), R)
keep(draw("r-pumac18", "Triangle ABC with incenter I, excenter E and the circle on diameter IE meeting line AB again at D", "The circle is symmetric in line $AE$, so $D$ is the mirror image of $C$ and $AD=AC$.", Z, given="ABCA BD", aux="AI", key="IE", key2="AD AC", circ=[("M", R, "given")], ticks="AD AC", hide="M", at={"I": 70, "D": 180}))
Z = tri(14, 15, 13); G = mul(add(add(Z["A"], Z["B"]), Z["C"]), 1 / 3); Z["G"] = G; Z["P"], Z["Q"], Z["R"] = sub(add(Z["B"], Z["C"]), Z["A"]), sub(add(Z["C"], Z["A"]), Z["B"]), sub(add(Z["A"], Z["B"]), Z["C"]); assert near(polyarea([Z[k] for k in "PQR"]), 336)
keep(draw("r-umd22", "Triangle ABC inside the triangle PQR whose sides have midpoints A, B, C", "The neutral points are $G$, $P$, $Q$ and $R$.", Z, given="ABCA", key="PQRP", at={"G": 90}))
Z = tri(20, 22, 21); Z["I"] = ins(Z); k = 43 / 63; Z["D"], Z["E"] = lerp(Z["A"], Z["B"], k), lerp(Z["A"], Z["C"], k); Z["T"] = foot(Z["I"], Z["B"], Z["C"]); assert near(pdist(Z["I"], Z["D"], Z["E"]), 0) and near(dist(Z["D"], Z["E"]), 860 / 63)
keep(draw("ch-aime01", "Triangle ABC with its incircle and DE through the incenter parallel to BC", "Triangles $ADE$ and $ABC$ are similar.", Z, given="ABCA", key="DE", aux="IT", circ=[("I", dist(Z["I"], Z["T"]), "aux")], right="T:IC", lens="AB+=21; AC+=22; BC=20; IT!=r", names={"T": ""}, at={"I": 90}))
Z = {"A": (0.0, 0.0), "B": (1995.0, 0.0)}; Z["C"] = max(circle_circle(O, 1994, Z["B"], 1993), key=lambda p: p[1])
Z = tri(14, 13, 15) ; Z = {"A": O, "B": (14.0, 0.0), "C": (5.0, 12.0), "H": (5.0, 0.0)}; i1, i2 = incen(O, Z["H"], Z["C"]), incen(Z["B"], Z["H"], Z["C"]); Z["R"], Z["S"] = (5.0, i1[1]), (5.0, i2[1]); assert near(i1[1], 2) and near(i2[1], 3)
keep(draw("ch-aime93", "A triangle ABC with altitude CH and the circles inscribed in ACH and BCH touching CH at R and S", "A triangle with more unequal sides, so that $R$ and $S$ can be told apart.", Z, given="ABCA", key="CH", circ=[(i1, 2, "key2"), (i2, 3, "key2")], right="H:CB", at={"H": -90, "R": -45, "S": 150}))
n = 5.0; k = math.sqrt(39); Z = {"A": O, "B": (2 * n, 0.0), "K": (n, k), "N": (n, 0.0), "H": (1.5 * n, 0.0), "M": (1.75 * n, 1.75 * k), "C": (1.5 * n, 3.5 * k)}; Z["I"] = meet(O, Z["K"], Z["C"], Z["H"]); Z["D"] = meet(Z["B"], Z["K"], O, Z["C"]); assert near(norm(Z["I"]), 12) and near(dist(Z["K"], Z["M"]), 6) and near(dist(Z["B"], Z["K"]), 8)
keep(draw("r-pumac14", "Triangle ABC with median AM, altitude CH, and D on AC, with K on AM and BD and I on AM and CH", "Triangle $AKB$ is isosceles, so $KN$ is perpendicular to $AB$, like $CH$.", Z, given="ABCA", key="AM", key2="BD", aux="CH KN", right="H:CB N:KB", ticks="AK KB", at={"N": -90, "H": -90, "K": 150, "I": 160, "M": 20, "D": 160}))
Z = tri(5, 4, 2); Z["C′"], Z["B″"] = pt(Z["A"], unit(sub(Z["B"], Z["A"])), 7), pt(Z["A"], unit(sub(Z["C"], Z["A"])), 9); Z["M"], Z["N"] = mid(Z["C"], Z["C′"]), mid(Z["B"], Z["B″"]); assert near(polyarea([Z[k] for k in ("B", "C", "N", "M")]) / polyarea([Z[k] for k in "ABC"]), 55 / 32)
assert near(dot(sub(Z["M"], Z["B"]), sub(Z["M"], Z["C"])), 0) and near(dot(sub(Z["N"], Z["B"]), sub(Z["N"], Z["C"])), 0)
keep(draw("ch-pumac11", "Triangle ABC with C' on ray AB, B'' on ray AC and the midpoints M of CC' and N of BB''", "Reflections in the external bisectors $BM$ and $CN$.", Z, given="ABCA", key="BCNMB", aux="B-C′ C-B″ C-C′ B-B″", ticks="CM M-C′ BN*2 N-B″*2", lens="AB=2; BC=5; AC=4"))
Z = tri(14, 15, 13); G = mul(add(add(Z["A"], Z["B"]), Z["C"]), 1 / 3); gs = [refl(G, Z["B"], Z["C"]), refl(G, Z["A"], Z["C"]), refl(G, Z["A"], Z["B"])]; Z["G"] = G; Z["Gₐ"], Z["E"], Z["F"] = gs; Z["Q"] = circum(*gs); Z["X"], Z["Y"] = meet(Z["A"], Z["Q"], Z["B"], Z["C"]), (7.0, 0.0); assert near(dist(Z["X"], Z["Y"]), 196 / 197)
keep(draw("ch-bmt19", "The 13-14-15 triangle with centroid G, its reflections in the sides, their circumcenter Q, and the lines AQ and AG", "$Q=O_G$ is the center of the circle through the three reflections of $G$.", Z, given="ABCA", key="AX", key2="AY", circ=[("Q", dist(Z["Q"], gs[0]), "aux")], names={"Gₐ": "", "E": "", "F": ""}, at={"X": -120, "Y": -50, "Q": 190, "G": 20}))
# ---- the arc midpoint (2026-12-24) ----
Z = {"A": (1.6, 5.4), "B": (0.0, 0.0), "C": (6.0, 0.0)}; Z["I"] = incen(Z["A"], Z["B"], Z["C"]); Z["Iₐ"] = excen(Z["A"], Z["B"], Z["C"]); o_ = circum(Z["A"], Z["B"], Z["C"]); Z["M"] = mid(Z["I"], Z["Iₐ"])
assert near(dist(o_, Z["M"]), dist(o_, Z["A"])) and all(near(dist(Z["M"], Z[k]), dist(Z["M"], Z["I"])) for k in ("B", "C", "Iₐ"))
keep(draw("arcmid", "Triangle ABC with its circumcircle; the bisector from A passes through the incenter I, the point M on the circle and the excenter; a circle with center M passes through B, C and both centers", "The circle with center $M$ passes through $B$, $C$, $I$ and the excenter $I_A$.", Z, given="ABCA", aux="A-Iₐ B-I B-Iₐ", key="MB MC MI", circ=[(o_, dist(o_, Z["A"]), "given"), ("M", "B", "aux")], at={"I": 20, "M": 215, "Iₐ": -60, "B": 180, "C": 0, "A": 90}, width=360))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
s12 = 24 / math.sqrt(3); T12 = {"A": (s12 / 2, 12.0), "B": (0.0, 0.0), "C": (s12, 0.0), "I": (s12 / 2, 4.0)}
xP = (3 + 2 / 2) / (math.sqrt(3) / 2); T12["P"] = (xP, 2.0); T12["D"] = foot(T12["P"], T12["B"], T12["C"]); T12["E"] = foot(T12["P"], T12["C"], T12["A"]); T12["F"] = foot(T12["P"], T12["A"], T12["B"])
assert near(dist(T12["P"], T12["F"]), 3) and near(dist(T12["P"], T12["E"]), 7) and near(dist(T12["P"], T12["I"]), 2 * math.sqrt(21) / 3)
keep(draw("p-center", "An equilateral triangle with a point P at distances 2, 3 and 7 from the sides, and the center I", "The distance $\\rho$ from $P$ to the center $I$.", T12, given="ABCA", key="PI", aux="PD PE PF", right="D:PC E:PA F:PB", names={"D": "", "E": "", "F": ""}, at={"P": 200, "I": 90}, lens="PD=2; PF=3; PE=7; PI=ρ"))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/g2_08.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
