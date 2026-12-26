"""Figures for geometry-3/G3.7, drawn with figlib from exact coordinates. Each figure asserts the relation it illustrates.
usage: python3 tools/curriculum/figures/g3_07.py [--check]

G3.7. Affine combinations, area coordinates, circles and perpendiculars in weights, conjugate points and affine changes."""
import math
from math import sqrt, cos, sin, radians, pi, atan2
from figlib import Fig, add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, line_circle
from geometry3 import Gallery, cross, meet, rotate, circum
def close(a, b, tol=1e-7): return abs(a - b) < tol
def same(p, q, tol=1e-7): return dist(p, q) < tol

gallery = Gallery(7)
def keep(f): gallery.figs[f.name] = f.svg()
def tri(a, b, c):
    """B=(0,0), C=(a,0), A above BC with AB=c, AC=b."""
    ax = (a * a + c * c - b * b) / (2 * a); return (ax, sqrt(c * c - ax * ax)), (0.0, 0.0), (float(a), 0.0)
def W(w, *P):
    s = sum(w); return (sum(wi * p[0] for wi, p in zip(w, P)) / s, sum(wi * p[1] for wi, p in zip(w, P)) / s)
def area(p, q, r): return cross(sub(q, p), sub(r, p)) / 2
def triangle(f, A, B, C, role="given"):
    for p, q in ((A, B), (B, C), (C, A)): f.seg(p, q, role)
def names(f, pts):
    for p, n, a_ in pts: f.point(p, n, at=a_)
def second(A, D, O):
    u = unit(sub(D, A)); r = dist(A, O); ts = [t for t in line_circle(A, u, O, r) if abs(t) > 1e-9]
    return pt(A, u, ts[0])
def ell(f, c, a, b, role="given"):
    f.curve([(c[0] + a * cos(2 * pi * i / 240), c[1] + b * sin(2 * pi * i / 240)) for i in range(241)], role)
def reflect_dir(V, P, Q1, Q2):
    """The direction of line VP reflected in the bisector of angle Q1 V Q2."""
    b = unit(add(unit(sub(Q1, V)), unit(sub(Q2, V)))); u = sub(P, V)
    return sub(mul(b, 2 * dot(b, u)), u)
def isogonal(A, B, C, P):
    return meet(A, add(A, reflect_dir(A, P, B, C)), B, add(B, reflect_dir(B, P, C, A)))

# ---------- opening ----------
A, B, C = tri(14, 15, 13)
D, E = lerp(B, C, .5), lerp(C, A, .5); G = meet(A, D, B, E)
assert same(G, W((1, 1, 1), A, B, C)) and close(area(A, B, G) / area(A, B, C), 1 / 3)
sh = lambda p: (p[0] + 0.9 * p[1] + 20, 0.75 * p[1])   # an affine map of the plane
A2, B2, C2, D2, E2, G2 = map(sh, (A, B, C, D, E, G))
assert same(D2, lerp(B2, C2, .5)) and close(area(A2, B2, G2) / area(A2, B2, C2), 1 / 3)
f = Fig("open", "Triangle ABC with sides 13, 14 and 15 and its medians AD and BE meeting at G; beside it a slanted copy with the same construction",
        "Left: $AB=13$, $BC=14$, $CA=15$, with medians $AD$ and $BE$ meeting at $G$. Right: the same construction after a slanting map. In both, $[ABG]$ is a third of $[ABC]$; the length $AG$ is different.",
        (-1, 40, -2, 14), width=460)
for (a_, b_, c_, d_, e_, g_), s_ in (((A, B, C, D, E, G), ""), ((A2, B2, C2, D2, E2, G2), "′")):
    f.poly([a_, b_, g_], "ff"); triangle(f, a_, b_, c_); f.seg(a_, d_, "key"); f.seg(b_, e_, "key")
    names(f, ((a_, "A" + s_, 90), (b_, "B" + s_, -135), (c_, "C" + s_, -45), (d_, "D" + s_, -90), (e_, "E" + s_, 30), (g_, "G" + s_, 160)))
keep(f)

# ---------- G3.7.1 ----------
A, B, C = (0.0, 0.0), (6.0, 0.5), (2.0, 4.5)
Pw = W((3, 2, 1), A, B, C); Q = W((1, 1, 0), A, B)
f = Fig("combo", "Triangle ABC with the point P equal to one half A plus one third B plus one sixth C, and the arrow from A to the midpoint M of AB",
        "$P=\\tfrac12A+\\tfrac13B+\\tfrac16C$ is a point: its weights add to $1$. The arrow $M-A=-\\tfrac12A+\\tfrac12B$ is a displacement: its weights add to $0$, and it is the same arrow wherever the origin is.",
        (-0.8, 6.8, -0.8, 5.2), width=360)
triangle(f, A, B, C); f.arrow(A, Q, "key2"); f.seg(A, Pw, "aux")
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 90), (Pw, "P", 60), (Q, "M", -90)))
keep(f)

A, B, C = (0.0, 0.0), (5.0, 0.0), (0.0, 12.0); G = W((1, 1, 1), A, B, C)
f = Fig("lehigh16", "A right triangle with legs 5 and 12 and its centroid G, with a point P joined to G",
        "For every point $P$, $PA^2+PB^2+PC^2=3PG^2+GA^2+GB^2+GC^2$. The sum is least at $P=G$.",
        (-1.5, 6.5, -1.2, 13), width=300)
triangle(f, A, B, C); Pp = (2.6, 5.2); f.seg(Pp, G, "key")
for q in (A, B, C): f.seg(Pp, q, "aux")
f.right(A, B, C); names(f, ((A, "A", 225), (B, "B", -45), (C, "C", 90), (G, "G", 200), (Pp, "P", 30)))
f.length(A, B, "5", side=-1); f.length(A, C, "12", side=1)
keep(f)

A, B, C = tri(8, 7, 5); D = lerp(B, C, 3 / 8)
assert close(dist(A, D), sqrt(19))
f = Fig("stewart", "Triangle ABC with AB 5, AC 7 and BC 8, and the point D on BC with BD 3 and DC 5, joined to A",
        "$AB=5$, $AC=7$, $BC=8$ and $BD=3$. The cevian $AD$ is a difference of two points.",
        (-1, 9, -1.4, 5.4), width=360)
triangle(f, A, B, C); f.seg(A, D, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90)))
f.length(A, B, "5", side=1); f.length(C, A, "7", side=1); f.length(B, D, "3", side=-1); f.length(D, C, "5", side=-1)
keep(f)

def hexagon(sides):
    pts = [(0.0, 0.0)]
    for k, s in enumerate(sides): pts.append(pt(pts[-1], deg(60 * k), s))
    assert same(pts[-1], pts[0]); return pts[:6]
H = hexagon([1, 4, 2, 4, 1, 5]); assert close(dist(H[0], H[3]) ** 2, 31)
f = Fig("hex", "An equiangular hexagon ABCDEF with sides AB 1, BC 4, CD 2, DE 4, EF 1, FA 5, and its diagonal AD",
        "All angles are $120^\\circ$. The diagonal $AD$ is the sum of the three edge vectors $AB$, $BC$, $CD$.",
        (-4.5, 4, -0.8, 6.5), width=360)
for i in range(6): f.seg(H[i], H[(i + 1) % 6], "given")
for i in range(3): f.arrow(H[i], H[i + 1], "key")
f.seg(H[0], H[3], "key2")
names(f, zip(H, "ABCDEF", (-90, -45, 0, 60, 120, 200)))
for i, s in enumerate((1, 4, 2, 4, 1, 5)): f.length(H[i], H[(i + 1) % 6], str(s), side=-1)
keep(f)

# 1997 AHSME 25, an oblique view: the parallelogram flat, the rays drawn upward
Ab, Bb, Cb, Db = (0.0, 0.0), (6.0, 0.0), (8.0, 2.5), (2.0, 2.5); up = unit((0.35, 1.0)); k = 0.18
tops = [pt(p, up, k * h) for p, h in ((Ab, 10), (Bb, 8), (Cb, 18), (Db, 22))]
M, N = lerp(tops[0], tops[2], .5), lerp(tops[1], tops[3], .5); O = lerp(Ab, Cb, .5)
assert same(lerp(Bb, Db, .5), O) and close(dist(M, N), k * 1)
f = Fig("ahsme97", "Parallelogram ABCD seen from the side, with parallel rays of lengths 10, 8, 18 and 22 rising from its vertices, and the midpoints M and N of the segments joining their ends",
        "Both $M$ and $N$ lie on the ray through the center of $ABCD$, at heights $\\tfrac{10+18}2=14$ and $\\tfrac{8+22}2=15$.",
        (-0.8, 10.6, -0.9, 6.9), width=380)
for i in range(4): f.seg((Ab, Bb, Cb, Db)[i], (Ab, Bb, Cb, Db)[(i + 1) % 4], "given")
for p, q in zip((Ab, Bb, Cb, Db), tops): f.seg(p, q, "aux")
f.seg(tops[0], tops[2], "given"); f.seg(tops[1], tops[3], "given"); f.seg(O, N, "key")
names(f, ((Ab, "A", 200), (Bb, "B", -30), (Cb, "C", -20), (Db, "D", 160), (tops[0], "A′", 180), (tops[1], "B′", 0), (tops[2], "C′", 0), (tops[3], "D′", 160), (M, "M", 0), (N, "N", 180), (O, "O", -90)))
keep(f)

A, C = (0.0, 0.0), (7.0, 0.0); O = lerp(A, C, .5); B = pt(O, deg(58), 2.5); D = sub(mul(O, 2), B)
Pp = (2.2, 3.9)
f = Fig("flag", "Parallelogram ABCD with diagonals AC 7 and BD 5, and a point P outside it joined to the four vertices",
        "$ABCD$ is a parallelogram with $AC=7$ and $BD=5$; $P$ is any point.",
        (-1, 8, -2.8, 4.8), width=360)
for i in range(4): f.seg((A, B, C, D)[i], (A, B, C, D)[(i + 1) % 4], "given")
f.seg(A, C, "aux"); f.seg(B, D, "aux")
for q in (A, C): f.seg(Pp, q, "key")
for q in (B, D): f.seg(Pp, q, "key2")
names(f, ((A, "A", 180), (B, "B", 60), (C, "C", 0), (D, "D", -90), (Pp, "P", 90)))
keep(f)

A, B, C = tri(6, 5, 4); Pw = W((3, 2, 1), A, B, C)
f = Fig("cevlen", "Triangle ABC with BC 6, CA 5 and AB 4, and the point P with weights one half, one third and one sixth, joined to A",
        "$BC=6$, $CA=5$, $AB=4$ and $P=\\tfrac12A+\\tfrac13B+\\tfrac16C$.",
        (-0.8, 6.8, -0.8, 4.2), width=340)
triangle(f, A, B, C); f.seg(A, Pw, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pw, "P", -60)))
f.length(B, C, "6", side=-1); f.length(C, A, "5", side=1); f.length(A, B, "4", side=1)
keep(f)

H = hexagon([6, 2, 5, 3, 5, 2]); assert close(dist(H[2], H[5]), 8)
f = Fig("hex2", "An equiangular hexagon with sides AB 6, BC 2, CD 5, DE 3, EF 5, FA 2, and the diagonal CF of length 8",
        "Closure fixes $EF=5$ and $FA=2$. Then $F-C$ is the sum of the edge vectors $CD$, $DE$, $EF$, and $CF=8$.",
        (-3.5, 8.5, -0.8, 9.2), width=360)
for i in range(6): f.seg(H[i], H[(i + 1) % 6], "given")
for i in (2, 3, 4): f.arrow(H[i], H[i + 1], "key")
f.seg(H[2], H[5], "key2")
names(f, zip(H, "ABCDEF", (-135, -45, 0, 60, 120, 200)))
for i, s in enumerate((6, 2, 5, 3, 5, 2)): f.length(H[i], H[(i + 1) % 6], str(s), side=-1)
keep(f)

# ---------- G3.7.2 ----------
A, B, C = (1.5, 6.0), (0.0, 0.0), (8.0, 0.0)
Pq, Qq, Rq = W((2, 1, 1), A, B, C), W((1, 3, 2), A, B, C), W((1, 1, 4), A, B, C)
f = Fig("area", "Triangle ABC with three points P, Q, R inside it forming a smaller shaded triangle",
        "With weights $P=(\\tfrac12,\\tfrac14,\\tfrac14)$, $Q=(\\tfrac16,\\tfrac12,\\tfrac13)$, $R=(\\tfrac16,\\tfrac16,\\tfrac23)$, the ratio $[PQR]/[ABC]$ is the determinant of these three rows, $\\tfrac19$.",
        (-0.8, 8.8, -0.8, 6.8), width=360)
f.poly([Pq, Qq, Rq], "ff"); triangle(f, A, B, C); triangle(f, Pq, Qq, Rq, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pq, "P", 90), (Qq, "Q", 200), (Rq, "R", -30)))
assert close(area(Pq, Qq, Rq) / area(A, B, C), 1 / 9)
keep(f)

f = Fig("lines", "Triangle ABC with two lines parallel to BC, the lines where the first weight equals one quarter and one half, and the line through A and the midpoint of BC",
        "Each line parallel to $BC$ is $x=\\text{const}$. The median from $A$ is $y=z$.",
        (-0.8, 8.8, -0.8, 6.8), width=360)
triangle(f, A, B, C)
for c_ in (0.25, 0.5):
    p1, p2 = W((c_, 1 - c_, 0), A, B, C), W((c_, 0, 1 - c_), A, B, C); f.seg(p1, p2, "key")
    f.length(p1, p2, f"x = {'¼' if c_ == 0.25 else '½'}", side=1)
M = lerp(B, C, .5); f.seg(A, M, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (M, "M", -90)))
keep(f)

A, B, C = tri(15, 17, 13); p_ = 0.03
# solve q + r = 2/3 - p, q^2 + r^2 = 2/5 - p^2
S1, S2 = 2 / 3 - p_, 2 / 5 - p_ * p_; disc = 2 * S2 - S1 * S1; q_ = (S1 + sqrt(disc)) / 2; r_ = S1 - q_
assert q_ > 0 and r_ > 0 and close(p_ + q_ + r_, 2 / 3) and close(p_ * p_ + q_ * q_ + r_ * r_, 2 / 5)
D, E, Fq = lerp(A, B, p_), lerp(B, C, q_), lerp(C, A, r_)
assert close(area(D, E, Fq) / area(A, B, C), 16 / 45)
f = Fig("aime01", "Triangle ABC with sides 13, 15, 17 and points D on AB, E on BC, F on CA forming a shaded inner triangle DEF",
        "One admissible choice, $p=0.03$; the conditions force one of $p$, $q$, $r$ to be large and the other two small. Whatever $p$, $q$, $r$ are, $[DEF]$ is $\\tfrac{16}{45}$ of $[ABC]$.",
        (-1, 16, -1.2, 12.6), width=360)
f.poly([D, E, Fq], "ff"); triangle(f, A, B, C); triangle(f, D, E, Fq, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", 180), (E, "E", -90), (Fq, "F", 30)))
keep(f)

A, B, C = tri(220, 180, 120); s = 1 / 40
A, B, C = [mul(p, s) for p in (A, B, C)]
lA = (lerp(A, B, .25), lerp(A, C, .25)); lB = (lerp(B, A, .25), lerp(B, C, .25)); lC = (lerp(C, A, 1 / 8), lerp(C, B, 1 / 8))
X1, X2, X3 = meet(*lA, *lB), meet(*lB, *lC), meet(*lC, *lA)
assert close((dist(X1, X2) + dist(X2, X3) + dist(X3, X1)) / s, 715)
f = Fig("aime19", "Triangle ABC and three lines parallel to its sides, cutting off interior segments of lengths 55, 45 and 15; the three lines form a larger triangle",
        "The lines are $x=\\tfrac34$, $y=\\tfrac34$ and $z=\\tfrac78$. They bound a triangle similar to $ABC$, with ratio $\\tfrac34+\\tfrac34+\\tfrac78-1=\\tfrac{11}8$.",
        (-1.5, 7.5, -2.2, 4.6), width=400, crop=True)
triangle(f, A, B, C)
for (p1, p2) in (lA, lB, lC):
    u = unit(sub(p2, p1)); f.seg(pt(p1, u, -2.6), pt(p2, u, 2.6), "aux"); f.seg(p1, p2, "key")
triangle(f, X1, X2, X3, "key2")
names(f, ((A, "A", 80), (B, "B", 200), (C, "C", -20)))
keep(f)

A, B, C = tri(7, 5, 4); D, E, Fq = lerp(B, C, 1 / 3), lerp(C, A, 1 / 3), lerp(A, B, 1 / 3)
X, Y, Z = meet(A, D, B, E), meet(B, E, C, Fq), meet(C, Fq, A, D)
assert close(area(A, B, C) / area(X, Y, Z), 7)
f = Fig("smt11", "Triangle ABC with the cevians AD, BE, CF from points one third of the way along the sides; their three crossing points X, Y, Z bound a shaded triangle",
        "$D=(0,\\tfrac23,\\tfrac13)$, $E=(\\tfrac13,0,\\tfrac23)$, $F=(\\tfrac23,\\tfrac13,0)$. The shaded triangle $XYZ$ is $\\tfrac17$ of $ABC$.",
        (-0.6, 7.6, -0.8, 4.4), width=360)
f.poly([X, Y, Z], "ff"); triangle(f, A, B, C)
for p, q in ((A, D), (B, E), (C, Fq)): f.seg(p, q, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90), (E, "E", 30), (Fq, "F", 150), (X, "X", -60), (Y, "Y", -30), (Z, "Z", 180)))
keep(f)

A, B, C = (3.0, 4.0), (0.0, 0.0), (7.0, 0.0)
D = W((0, 2, 1), A, B, C); E = W((1, 0, 1), A, B, C); Fq = W((2, -1, 0), A, B, C)
# the line through E parallel to AD meets line AB at F = 2A - B, past A
assert close(cross(sub(Fq, E), sub(D, A)), 0, 1e-9) and close(dist(Fq, A), dist(A, B))
f = Fig("parallel", "Triangle ABC with D on BC and E the midpoint of CA; the line through E parallel to the cevian AD meets line BA extended past A at F, with FA equal to AB",
        "$D=(0:2:1)$ and $E=(1:0:1)$. The line through $E$ parallel to $AD$ meets line $AB$ at $F=(2:-1:0)$, so $A$ is the midpoint of $FB$.",
        (-1.0, 7.8, -0.8, 8.8), width=320)
triangle(f, A, B, C); f.seg(A, Fq, "aux"); f.seg(A, D, "key"); f.seg(Fq, E, "key2")
names(f, ((A, "A", 0), (B, "B", 200), (C, "C", -20), (D, "D", -90), (E, "E", 20), (Fq, "F", 90)))
keep(f)

f = Fig("shear", "The unit square with sides along e1 and e2, and its image under the map sending (x, y) to (x + y, y): a parallelogram with sides (1,0) and (1,1)",
        "The map $(x,y)\\mapsto(x+y,y)$ keeps every area (determinant $1$) but the right angle between $\\mathbf e_1$ and $\\mathbf e_2$ becomes $45^\\circ$: the dot product goes from $0$ to $1$.",
        (-0.4, 5.4, -0.4, 1.6), width=380)
sq_ = [(0, 0), (1, 0), (1, 1), (0, 1)]; im = [(x + y + 2.6, y) for x, y in sq_]
f.poly(sq_, "ff"); f.poly(im, "ff")
for P_ in (sq_, im):
    for i in range(4): f.seg(P_[i], P_[(i + 1) % 4], "given")
f.arrow(sq_[0], sq_[1], "key"); f.arrow(sq_[0], sq_[3], "key2"); f.arrow(im[0], im[1], "key"); f.arrow(im[0], im[2], "key2")
f.right(sq_[0], sq_[1], sq_[3]); f.angle(im[0], im[1], im[2], role="key")
f.vec(sq_[0], sq_[1], "e₁", side=-1); f.vec(sq_[0], sq_[3], "e₂", side=1)
keep(f)

A, B, C = tri(9, 8, 7); n = 2
D, E, Fq = lerp(A, B, 1 / (n + 1)), lerp(B, C, 1 / (n + 1)), lerp(C, A, 1 / (n + 1))
assert close(area(D, E, Fq) / area(A, B, C), (n * n - n + 1) / (n + 1) ** 2)
f = Fig("ahsme67", "Triangle ABC with D, E, F one third of the way along AB, BC, CA, and the shaded triangle DEF",
        "The case $n=2$: $[DEF]=\\tfrac{4-2+1}{9}[ABC]=\\tfrac13[ABC]$.",
        (-0.6, 9.6, -0.8, 6.6), width=340)
f.poly([D, E, Fq], "ff"); triangle(f, A, B, C); triangle(f, D, E, Fq, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", 160), (E, "E", -90), (Fq, "F", 20)))
keep(f)

A, B, C = tri(11, 12, 10)
Ap, Cp, Bp = add(C, mul(sub(C, A), 1 / 12)), add(B, mul(sub(B, C), 1 / 11)), add(A, mul(sub(A, B), 1 / 10))
assert close(area(Ap, Bp, Cp) / area(A, B, C), 343 / 264)
f = Fig("mmaths19", "Triangle ABC with each side extended by 1 past a vertex, giving the larger triangle A′B′C′",
        "$A'=(-\\tfrac1{12},0,\\tfrac{13}{12})$, $B'=(\\tfrac{11}{10},-\\tfrac1{10},0)$, $C'=(0,\\tfrac{12}{11},-\\tfrac1{11})$: a negative weight puts a point outside.",
        (-1.6, 12.6, -1.6, 10.6), width=340)
triangle(f, A, B, C); triangle(f, Ap, Bp, Cp, "key")
names(f, ((A, "A", 0), (B, "B", 120), (C, "C", -60), (Ap, "A′", -20), (Bp, "B′", 90), (Cp, "C′", 200)))
keep(f)

A, B, C = tri(9, 7, 6)
Pq, Nq, M = lerp(A, B, 1 / 3), lerp(A, C, 3 / 4), lerp(B, C, .5); G = meet(A, M, Pq, Nq)
assert close(dist(A, G) / dist(G, M), 6 / 7)
f = Fig("lehigh14", "Triangle ABC with P on AB, N on AC and the median AM, crossing the segment PN at G",
        "$AP:PB=1:2$ and $AN:NC=3:1$. The line $PN$ meets the median at $G$ with $AG:GM=6:7$.",
        (-0.8, 9.8, -0.8, 5.8), width=340)
triangle(f, A, B, C); f.seg(A, M, "key"); f.seg(Pq, Nq, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pq, "P", 160), (Nq, "N", 20), (M, "M", -90), (G, "G", -20)))
keep(f)

A, B, C = tri(3, 4, 2); w = (1 / 3, 1 / 4, 1 / 2); M = W(w, A, B, C)
f = Fig("umd10", "Triangle ABC with sides AB 2, BC 3, CA 4, and three lines through an interior point M parallel to the sides",
        "The middle piece of $BC$ has length $\\alpha a$, where $\\alpha$ is the first weight of $M$; likewise $\\beta b$ and $\\gamma c$ on the other sides.",
        (-0.8, 3.8, -0.7, 1.9), width=360)
triangle(f, A, B, C)
for (p, q), (r1, r2), (s1, s2) in (((A, B), (B, C), (C, A)), ((B, C), (C, A), (A, B)), ((C, A), (A, B), (B, C))):
    f.seg(meet(M, add(M, sub(q, p)), r1, r2), meet(M, add(M, sub(q, p)), s1, s2), "aux")
segs = []
for (p, q), (r_, s_) in (((B, C), ((A, B), (A, C))), ((C, A), ((B, C), (B, A))), ((A, B), ((C, A), (C, B)))):
    U = meet(M, add(M, sub(r_[1], r_[0])), p, q); V_ = meet(M, add(M, sub(s_[1], s_[0])), p, q)
    assert close(dist(U, V_), 12 / 13); f.seg(U, V_, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (M, "M", 90)))
keep(f)

def bx(pts, m=0.8):
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    return (min(xs) - m, max(xs) + m, min(ys) - m, max(ys) + m)
def on(P, Q, t): return lerp(P, Q, t)

A, B, C = tri(8, 7, 5)
Bq, Aq = on(A, C, 5 / 7), on(C, B, 4 / 9); Pp = meet(B, Bq, A, Aq); Cq = meet(C, Pp, A, B)
assert close(dist(Pp, C) / dist(Cq, Pp), 6 / 5)
f = Fig("lehigh09", "Triangle ABC with B′ on AC, A′ on BC, the cevians BB′ and AA′ crossing at P, and CP extended to C′ on AB",
        "$B'=(2:0:5)$ and $A'=(0:4:5)$, so $P=(2:4:5)$ and $C'=(2:4:0)$. Then $CP:PC'=(2+4):5$.",
        bx((A, B, C)), width=340)
triangle(f, A, B, C); f.seg(B, Bq, "key"); f.seg(A, Aq, "key"); f.seg(C, Cq, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Bq, "B′", 30), (Aq, "A′", -90), (Pp, "P", 0), (Cq, "C′", 160)))
keep(f)

A, B, C, D = (0.0, 0.0), (4.0, 0.0), (1.0, 3.0), (3.0, 2.0); Xx = meet(A, D, B, C)
assert same(D, (-0.25 * A[0] + 7 / 12 * B[0] + 2 / 3 * C[0], -0.25 * A[1] + 7 / 12 * B[1] + 2 / 3 * C[1]))
assert close(dist(Xx, B) / dist(C, Xx), 8 / 7)
f = Fig("four", "Points A(0,0), B(4,0), C(1,3), D(3,2) on a grid; the line AD meets segment BC at X",
        "$A=(0,0)$, $B=(4,0)$, $C=(1,3)$, $D=(3,2)$. The line $AD$ crosses $BC$ at $X$.",
        (-0.8, 4.8, -0.8, 3.8), width=300)
for i in range(5): f.seg((i, 0), (i, 3.4), "aux")
for j in range(4): f.seg((0, j), (4.4, j), "aux")
triangle(f, A, B, C); f.seg(A, D, "key"); f.seg(Xx, D, "key")
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 90), (D, "D", 20), (Xx, "X", 60)))
keep(f)

A, B, C = tri(7, 8, 5); D = foot(A, B, C)
assert close(dist(B, D) / dist(D, C), (49 + 25 - 64) / (49 + 64 - 25))
f = Fig("foot", "Triangle ABC with the altitude AD to side BC",
        "$BD=c\\cos B$ and $DC=b\\cos C$, so $BD:DC=(a^2+c^2-b^2):(a^2+b^2-c^2)$ and $D=(0:a^2+b^2-c^2:a^2+c^2-b^2)$.",
        bx((A, B, C)), width=320)
triangle(f, A, B, C); f.seg(A, D, "key"); f.right(D, C, A)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90)))
keep(f)

A, B, C = tri(7, 8, 6); O = circum(A, B, C); R = dist(O, A); th = radians(-70); Pp = (O[0] + R * cos(th), O[1] + R * sin(th))
x_, y_, z_ = area(Pp, B, C), area(A, Pp, C), area(A, B, Pp)
assert close(49 * y_ * z_ + 64 * z_ * x_ + 36 * x_ * y_, 0, 1e-6)
f = Fig("circ", "Triangle ABC inscribed in its circumcircle, with a point P on the arc BC opposite A",
        "For $P$ on the circle, $a^2yz+b^2zx+c^2xy=0$. Here $P$ is on arc $BC$, so its first weight $x$ is negative and the other two are positive.",
        bx((O,), R + 0.6), width=300)
f.circle(O, R); triangle(f, A, B, C)
for Q in (A, B, C): f.seg(Pp, Q, "aux")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pp, "P", -90)))
keep(f)

A, B, C = tri(14, 15, 13); O = circum(A, B, C); R = dist(O, A); D = lerp(B, C, .5); X = second(A, D, O)
assert close(dist(X, D) * dist(D, A), 49) and same(X, W((-196, 394, 394), A, B, C))
f = Fig("median", "Triangle ABC with sides 13, 14, 15 in its circumcircle; the median AD extended meets the circle again at X",
        "$AB=13$, $BC=14$, $CA=15$, $D$ the midpoint of $BC$. The median meets the circle again at $X$.",
        bx((O,), R + 0.8), width=320)
f.circle(O, R); triangle(f, A, B, C); f.seg(A, D, "key"); f.seg(D, X, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", 40), (X, "X", -90)))
keep(f)

cc = sqrt(17); A, B = (0.0, 0.0), (cc, 0.0); cx = (36 - 49 + 17) / (2 * cc); C = (cx, sqrt(36 - cx * cx))
Ma, Mb = lerp(B, C, .5), lerp(A, C, .5); G = W((1, 1, 1), A, B, C)
assert close(dot(sub(Ma, A), sub(Mb, B)), 0) and close(dist(B, C), 7)
f = Fig("lehigh12", "Triangle ABC with AC 6 and BC 7; the medians from A and B meet at a right angle at the centroid G",
        "With $A$, $B$, $C$ as vectors from $G$, $A+B+C=0$. The medians are perpendicular exactly when $A\\cdot B=0$.",
        bx((A, B, C)), width=300)
triangle(f, A, B, C); f.seg(A, Ma, "key"); f.seg(B, Mb, "key"); f.right(G, Ma, Mb)
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 90), (Ma, "M", 20), (Mb, "N", 160), (G, "G", -90)))
f.length(A, C, "6", side=1); f.length(C, B, "7", side=1)
keep(f)

A, B, C = tri(6, 7, 5); O = circum(A, B, C); R = dist(O, A); G = W((1, 1, 1), A, B, C)
assert close(R * R - dist(O, G) ** 2, 110 / 9)
f = Fig("power", "Triangle ABC with sides 5, 6, 7, its circumcircle with center O, and the centroid G",
        "$AB=5$, $BC=6$, $CA=7$. The power of $G$ is $OG^2-R^2$, and the weighted power formula gives it from the side lengths alone.",
        bx((O,), R + 0.6), width=300)
f.circle(O, R); triangle(f, A, B, C); f.seg(O, G, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (O, "O", -90), (G, "G", 60)))
keep(f)

A, B, C = tri(6, 5, 4); O = circum(A, B, C); R = dist(O, A); D = on(B, C, 1 / 3); X = second(A, D, O)
assert close(dist(X, D), 8 * sqrt(11) / 11)
f = Fig("second", "Triangle ABC with BC 6, CA 5, AB 4 in its circumcircle; D on BC with BD = 2, and the line AD meets the circle again at X",
        "$BC=6$, $CA=5$, $AB=4$, $BD=2$, $DC=4$.",
        bx((O,), R + 0.6), width=300)
f.circle(O, R); triangle(f, A, B, C); f.seg(A, D, "key"); f.seg(D, X, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", 50), (X, "X", -90)))
keep(f)

Tt = meet(A, add(A, perp(sub(A, O))), B, C)
assert close(dist(Tt, B) / dist(Tt, C), 16 / 25)
f = Fig("tangent", "Triangle ABC with BC 6, CA 5, AB 4 in its circumcircle; the tangent at A meets line BC beyond B at T",
        "The tangent at $A$ meets line $CB$ extended past $B$ at $T$.",
        bx((O, Tt), R + 0.6), width=380)
f.circle(O, R); triangle(f, A, B, C); f.seg(Tt, B, "aux"); f.seg(Tt, add(A, mul(unit(sub(A, Tt)), 1.2)), "key")
names(f, ((A, "A", 90), (B, "B", -90), (C, "C", -20), (Tt, "T", 200)))
keep(f)

# ---------- G3.7.4 ----------
A, B, C = tri(9, 8, 7); Pp = W((2, 3, 4), A, B, C)
Da, Db, Dc = meet(A, Pp, B, C), meet(B, Pp, C, A), meet(C, Pp, A, B)
Ea, Eb, Ec = add(B, sub(C, Da)), add(C, sub(A, Db)), add(A, sub(B, Dc))
Q = meet(A, Ea, B, Eb); assert same(Q, W((1 / 2, 1 / 3, 1 / 4), A, B, C)) and same(meet(C, Ec, A, Ea), Q)
f = Fig("isotomic", "Triangle ABC with cevians through P; each foot is reflected in the midpoint of its side, and the new cevians meet at Q",
        "$P=(2:3:4)$. Reflecting each foot in the midpoint of its side gives cevians through $Q=(\\tfrac12:\\tfrac13:\\tfrac14)$, the isotomic conjugate.",
        bx((A, B, C)), width=360)
triangle(f, A, B, C)
for V0, D1, D2 in ((A, Da, Ea), (B, Db, Eb), (C, Dc, Ec)): f.seg(V0, D1, "key"); f.seg(V0, D2, "key2")
for s1, s2, D1, D2 in ((B, C, Da, Ea), (C, A, Db, Eb), (A, B, Dc, Ec)):
    f.ticks(s1, D1); f.ticks(D2, s2)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pp, "P", 10), (Q, "Q", 180)))
keep(f)

Pp = W((2, 3, 4), A, B, C); Q = isogonal(A, B, C, Pp)
assert same(Q, W((81 / 2, 64 / 3, 49 / 4), A, B, C))
f = Fig("isogonal", "Triangle ABC with a point P and its isogonal conjugate Q: at each vertex the lines to P and to Q make equal angles with the two sides",
        "At $A$, the angle from $AB$ to $AP$ equals the angle from $AQ$ to $AC$; the same holds at $B$ and $C$. With $P=(x:y:z)$, $Q=(a^2/x:b^2/y:c^2/z)$.",
        bx((A, B, C)), width=360)
triangle(f, A, B, C)
for V0 in (A, B, C): f.seg(V0, Pp, "key"); f.seg(V0, Q, "key2")
f.angle(A, B, Pp, r=34); f.angle(A, Q, C, r=34)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pp, "P", -60), (Q, "Q", 160)))
keep(f)

a_, b_, c_ = 9, 10, 5; A, B, C = tri(a_, b_, c_); s = (a_ + b_ + c_) / 2
Ta, Tb, Tc = on(B, C, (s - b_) / a_), on(C, A, (s - c_) / b_), on(A, B, (s - a_) / c_)
I = W((a_, b_, c_), A, B, C); r = 2 * abs(area(A, B, C)) / (2 * s)
assert all(close(dist(I, T), r) for T in (Ta, Tb, Tc))
Ge = meet(A, Ta, B, Tb); Ua, Ub, Uc = add(B, sub(C, Ta)), add(C, sub(A, Tb)), add(A, sub(B, Tc)); Na = meet(A, Ua, B, Ub)
assert same(Ge, W((1 / (s - a_), 1 / (s - b_), 1 / (s - c_)), A, B, C)) and same(Na, W((s - a_, s - b_, s - c_), A, B, C))
f = Fig("gergonne", "Triangle ABC with the points T where its incircle touches the sides; the lines from the vertices to the touch points meet at the Gergonne point, and their isotomic partners meet at the Nagel point",
        "The touch point on $BC$ has $BT=s-b$; its reflection $U$ in the midpoint has $BU=s-c$. The cevians to the $T$s meet at the Gergonne point $G_e=(\\tfrac1{s-a}:\\tfrac1{s-b}:\\tfrac1{s-c})$, those to the $U$s at the Nagel point $N=(s-a:s-b:s-c)$.",
        bx((A, B, C), 0.6), width=470)
triangle(f, A, B, C)
for V0, T, U in ((A, Ta, Ua), (B, Tb, Ub), (C, Tc, Uc)): f.seg(V0, T, "key"); f.seg(V0, U, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Ta, "T", -90), (Ua, "U", -90), (Ge, "Gₑ", -45), (Na, "N", -20)))
keep(f)

A, B, C = tri(14, 15, 13); G = W((1, 1, 1), A, B, C); K = isogonal(A, B, C, G)
M = lerp(B, C, .5); D = meet(A, K, B, C)
assert close(dist(B, D) / dist(D, C), 169 / 225) and same(K, W((196, 225, 169), A, B, C))
f = Fig("sym", "Triangle ABC with sides 13, 14, 15: the median AM and its reflection AD in the angle bisector at A, the symmedian",
        "$AB=13$, $BC=14$, $CA=15$. The median $AM$ and the symmedian $AD$ make equal angles with the sides at $A$. The three symmedians meet at $K$.",
        bx((A, B, C)), width=360)
triangle(f, A, B, C); f.seg(A, M, "key"); f.seg(A, D, "key2")
f.angle(A, B, D, r=40); f.angle(A, M, C, r=40)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (M, "M", -90), (D, "D", -90), (K, "K", 170)))
keep(f)

A, B, C = tri(7, 8, 6); O = circum(A, B, C); R = dist(O, A); th = radians(-60); Pp = (O[0] + R * cos(th), O[1] + R * sin(th))
uA, uB = unit(reflect_dir(A, Pp, B, C)), unit(reflect_dir(B, Pp, C, A))
assert close(abs(cross(uA, uB)), 0, 1e-9)
f = Fig("exc", "Triangle ABC in its circumcircle with P on arc BC; the reflections of AP and BP in the bisectors at A and B come out parallel",
        "When $P$ is on the circumcircle, the reflected lines are parallel: the isogonal conjugate is a point at infinity, and the weights $(a^2/x:b^2/y:c^2/z)$ add to $0$.",
        bx((O,), R + 1.2), width=340, crop=True)
f.circle(O, R); triangle(f, A, B, C); f.seg(A, Pp, "aux"); f.seg(B, Pp, "aux")
f.seg(pt(A, uA, -2.5), pt(A, uA, 9), "key"); f.seg(pt(B, uA, -9), pt(B, uA, 2.5), "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pp, "P", -60)))
keep(f)

Dd, Ad, Bd = (0.0, 0.0), (28.0, 0.0), (0.0, 21.0); Cd = add(Bd, sub(Dd, Ad))
u1 = reflect_dir(Ad, Cd, Bd, Dd); Pp = meet(Ad, add(Ad, u1), Bd, add(Bd, perp(sub(Dd, Cd))))
assert close(dist(Pp, Dd), 105 / 8)
Oc = lerp(Ad, Bd, .5); assert close(dist(Pp, Bd), dist(Pp, Dd)) and close(dot(sub(Pp, Bd), sub(Bd, Oc)), 0)
f = Fig("pumac18", "Parallelogram ABCD with AB 35 and BC 28, BD perpendicular to BC; the circle on diameter AB passes through D, and the tangents to it at B and D meet at P on the reflected line through A",
        "In triangle $ABD$ the line $AC$ is the median from $A$, so its reflection is the $A$-symmedian. The angle at $D$ is right, so the circle on diameter $AB$ passes through $D$, and the line through $B$ perpendicular to $CD\\parallel AB$ is its tangent at $B$. The symmedian passes through $P$, where the tangents at $B$ and $D$ meet.",
        bx((Ad, Bd, Cd, Dd, Pp), 3), width=400, crop=True)
f.circle(Oc, dist(Oc, Ad), "aux")
for p, q in ((Ad, Bd), (Bd, Cd), (Cd, Dd), (Dd, Ad)): f.seg(p, q, "given")
f.seg(Bd, Dd, "aux"); f.seg(Ad, Cd, "aux"); f.seg(Ad, Pp, "key"); f.seg(Bd, Pp, "key2"); f.seg(Dd, Pp, "key2")
names(f, ((Ad, "A", -20), (Bd, "B", 60), (Cd, "C", 120), (Dd, "D", -110), (Pp, "P", 200)))
keep(f)

A, B, C = tri(7, 8, 9); s = 12
Ta, Tb = on(B, C, (s - 8) / 7), on(C, A, (s - 9) / 8); Ua, Ub = add(B, sub(C, Ta)), add(C, sub(A, Tb))
Na = meet(A, Ua, B, Ub); D = meet(A, Na, B, C); assert close(dist(B, D), 3)
f = Fig("nagel", "Triangle ABC with BC 7, CA 8, AB 9; the cevian from A through the isotomic conjugate of the Gergonne point meets BC at D",
        "$BC=7$, $CA=8$, $AB=9$. The cevians through the isotomic conjugate $N$ of the Gergonne point; $AN$ meets $BC$ at $D$.",
        bx((A, B, C)), width=340)
triangle(f, A, B, C); f.seg(A, D, "key"); f.seg(B, Ub, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90), (Na, "N", 20)))
keep(f)

A, B, C = tri(14, 15, 13); O = circum(A, B, C); R = dist(O, A); Hh = meet(A, foot(A, B, C), B, foot(B, C, A))
assert same(isogonal(A, B, C, Hh), O) and close(area(O, B, C) / area(A, B, C), 11 / 32)
f = Fig("HO", "Triangle ABC with sides 13, 14, 15, its orthocenter H, its circumcenter O, and the shaded triangle OBC",
        "$AB=13$, $BC=14$, $CA=15$. The altitudes meet at $H$; the circumcenter $O$ is its isogonal conjugate.",
        bx((O,), R + 0.6), width=320)
f.poly([O, B, C], "ff"); f.circle(O, R, "aux"); triangle(f, A, B, C); f.seg(A, foot(A, B, C), "key"); f.seg(B, foot(B, C, A), "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Hh, "H", 160), (O, "O", -30)))
keep(f)

a_, b_, c_ = 14, 15, 13; I = W((a_, b_, c_), A, B, C)
Ia, Ib, Ic = W((-a_, b_, c_), A, B, C), W((a_, -b_, c_), A, B, C), W((a_, b_, -c_), A, B, C)
for Q in (I, Ia, Ib, Ic): assert same(isogonal(A, B, C, Q), Q)
f = Fig("fixed", "Triangle ABC with its incenter I and its three excenters; the excenters form a large triangle whose sides are the outer angle bisectors and whose altitudes pass through I",
        "$I=(a:b:c)$, and the excenters are $J=I_a=(-a:b:c)$, $K=I_b=(a:-b:c)$, $L=I_c=(a:b:-c)$. Each lies on the bisector lines at all three vertices, so its reflected cevians are its own cevians.",
        bx((Ia, Ib, Ic), 1.5), width=380)
triangle(f, Ia, Ib, Ic, "aux"); triangle(f, A, B, C)
for V0, J in ((A, Ia), (B, Ib), (C, Ic)): f.seg(V0, J, "key")
names(f, ((A, "A", 90), (B, "B", 160), (C, "C", 20), (I, "I", -60), (Ia, "J", -90), (Ib, "K", 30), (Ic, "L", 150)))
keep(f)

# ---------- G3.7.5 ----------
A, B, C = (2.0, 5.0), (0.0, 0.0), (6.0, 0.0); G = W((1, 1, 1), A, B, C)
lim = (-3.5, 9.5, -3.5, 8.5)
def inside_box(p): return lim[0] <= p[0] <= lim[1] and lim[2] <= p[1] <= lim[3]
pieces, cur = [], []
for i in range(-4000, 4001):
    u = i / 400
    if abs(3 - u * u) < 1e-3: 
        if cur: pieces.append(cur); cur = []
        continue
    q = W((1 - u * u, 1 - u, 1 + u), A, B, C)
    if inside_box(q): cur.append(q)
    elif cur: pieces.append(cur); cur = []
if cur: pieces.append(cur)
for q in (A, B, C, G):
    x_, y_, z_ = area(q, B, C), area(A, q, C), area(A, B, q); assert close(2 * y_ * z_, x_ * (y_ + z_), 1e-6)
Pp = W((1, 1.6, 0.4), A, B, C); Q = W((1, 1 / 1.6, 1 / 0.4), A, B, C)
f = Fig("locus", "Triangle ABC with the line through its centroid G parallel to BC; the isotomic conjugates of the points of that line trace a hyperbola through A, B, C and G",
        "As $Q$ runs along the line through $G$ parallel to $BC$, the point $P$ whose isotomic conjugate is $Q$ runs along the curve $2yz=x(y+z)$: a hyperbola through $A$, $B$, $C$ and $G$, with the vertices themselves left out.",
        lim, width=400, crop=True)
triangle(f, A, B, C); f.seg((lim[0], G[1]), (lim[1], G[1]), "aux")
for pc in pieces:
    if len(pc) > 2: f.curve(pc, "key")
names(f, ((A, "A", 160), (B, "B", -110), (C, "C", -70), (G, "G", -60), (Pp, "Q", -90), (Q, "P", 20)))
keep(f)

A, B, C = (0.0, 6.0), (-2.0, 0.0), (5.0, 0.0); u_, v_, w_ = 3 / 7, 5 / 21, 1 / 3
Hh = W((u_, v_, w_), A, B, C); D = meet(A, Hh, B, C); E = meet(B, Hh, C, A); Gg = meet(C, Hh, D, E)
k_ = 1 / abs(area(E, Hh, Gg))
assert close(abs(area(C, D, Gg)) * k_, 4) and close(abs(area(C, E, Gg)) * k_, 3) and close(abs(area(A, B, C)) * k_, 448 / 15)
f = Fig("bmt24", "Triangle ABC with cevians AD and BE meeting at F and the line CF meeting DE at G; the triangles EFG, CDG and CEG are shaded",
        "Drawn with $F=(\\tfrac37:\\tfrac5{21}:\\tfrac13)$ in a triangle where $AD$ and $BE$ are not altitudes: the three given areas are still $1$, $4$, $3$, and $[ABC]$ is still $\\tfrac{448}{15}$. Only the concurrence matters.",
        bx((A, B, C)), width=340)
f.poly([E, Hh, Gg], "ff"); f.poly([C, D, Gg], "ff"); f.poly([C, E, Gg], "ff")
triangle(f, A, B, C); f.seg(A, D, "key"); f.seg(B, E, "key"); f.seg(C, Hh, "key2"); f.seg(D, E, "aux")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90), (E, "E", 30), (Hh, "F", 170), (Gg, "G", 0)))
keep(f)

A, B, C = (1.5, 4.0), (0.0, 0.0), (6.0, 0.0)
st = lambda p: (p[0] * 1.6 + 9.0, p[1] * 0.6)
D, E, Fq = on(B, C, 1 / 3), on(C, A, 1 / 3), on(A, B, 1 / 3)
A2, B2, C2, D2, E2, F2 = map(st, (A, B, C, D, E, Fq))
assert close(area(D, E, Fq) / area(A, B, C), area(D2, E2, F2) / area(A2, B2, C2))
assert not close(dist(D, E) / dist(E, Fq), dist(D2, E2) / dist(E2, F2), 1e-3)
f = Fig("stretch", "Triangle ABC with D, E, F one third of the way along BC, CA, AB and the shaded triangle DEF; beside it the same figure stretched sideways and squashed",
        "Left: $D$, $E$, $F$ at thirds of the sides. Right: the image under $(x,y)\\mapsto(1.6x,\\,0.6y)$. The area ratio $[DEF]/[ABC]=\\tfrac13$ is the same in both; the length ratio $DE/EF$ is not.",
        (-0.8, 19.6, -0.8, 4.8), width=460)
for (a_, b_, c_, d_, e_, g_), s_ in (((A, B, C, D, E, Fq), ""), ((A2, B2, C2, D2, E2, F2), "′")):
    f.poly([d_, e_, g_], "ff"); triangle(f, a_, b_, c_); triangle(f, d_, e_, g_, "key")
    names(f, ((a_, "A" + s_, 90), (b_, "B" + s_, 200), (c_, "C" + s_, -20), (d_, "D" + s_, -90), (e_, "E" + s_, 30), (g_, "F" + s_, 160)))
keep(f)

A, B, C = tri(8, 7, 3); M = lerp(B, C, .5); Pp = lerp(A, M, .4); Q = isogonal(A, B, C, Pp); D = meet(A, Q, B, C)
assert close(dist(B, D) / dist(D, C), 9 / 49)
f = Fig("locus2", "Triangle ABC with BC 8, CA 7, AB 3; the median AM and its reflection AD in the angle bisector at A",
        "A point $P$ on the median has its isogonal conjugate $Q$ on the reflected line $AD$, the symmedian, which cuts $BC$ in the ratio $c^2:b^2$.",
        bx((A, B, C)), width=340)
triangle(f, A, B, C); f.seg(A, M, "key"); f.seg(A, D, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (M, "M", -90), (D, "D", -90), (Pp, "P", 0), (Q, "Q", 180)))
keep(f)

ang = [radians(90 + 120 * k) for k in range(3)]
Tc = [(3 * cos(t), 3 * sin(t)) for t in ang]; Te = [(3 * cos(t), 2 * sin(t)) for t in ang]
assert close(abs(area(*Te)), 9 * sqrt(3) / 2)
f = Fig("ellipse", "The circle of radius 3 with an inscribed equilateral triangle, and the ellipse x²/9 + y²/4 = 1 with the image of that triangle under the vertical squash by 2/3; both triangles have their centroid at the center",
        "The map $(x,y)\\mapsto(x,\\tfrac23y)$ sends the circle $x^2+y^2=9$ to the ellipse, keeps centroids and multiplies every area by $\\tfrac23$. A triangle in the circle with its centroid at the center is equilateral, with area $\\tfrac{27\\sqrt3}{4}$; its image has area $\\tfrac{9\\sqrt3}2$.",
        (-3.6, 3.6, -3.6, 3.6), width=300)
f.circle((0, 0), 3, "aux"); ell(f, (0, 0), 3, 2); triangle(f, *Tc, "aux"); f.poly(Te, "ff"); triangle(f, *Te, "key")
keep(f)

# ---------- G3.7.6 ----------
Bq = (0.0, 0.0); A = (3.0, 0.0); C = (5 * cos(radians(120)), 5 * sin(radians(120))); s_ = 22 / 7
D, E = add(A, mul(C, s_)), add(C, mul(A, s_))
assert close(dist(D, E), 15) and close(abs(area(A, Bq, C)) / abs(area(E, Bq, D)), 49 / 435)
f = Fig("aime04", "Pentagon ABCDE with AB parallel to CE, BC parallel to AD and AC parallel to DE; triangle EBD is shaded",
        "With $B$ as origin, $AD\\parallel BC$ and $CE\\parallel AB$ give $D=A+sC$ and $E=C+sA$. Then $D-E=(s-1)(A-C)$, so $DE\\parallel AC$ comes for free and $DE=(s-1)\\cdot AC$.",
        bx((Bq, A, C, D, E), 1.5), width=360)
f.poly([E, Bq, D], "ff")
for p, q in ((A, Bq), (Bq, C), (C, D), (D, E), (E, A)): f.seg(p, q, "given")
f.seg(A, C, "aux"); f.seg(A, D, "key"); f.seg(C, E, "key2"); f.seg(Bq, D, "aux"); f.seg(Bq, E, "aux")
names(f, ((A, "A", 0), (Bq, "B", -90), (C, "C", 200), (D, "D", 30), (E, "E", 90)))
keep(f)

A, B, C = tri(14, 15, 13); I = W((14, 15, 13), A, B, C); D = meet(A, I, B, C)
assert close(dist(A, I) ** 2, 65) and close(dist(B, D), 6.5)
f = Fig("incenter", "Triangle ABC with sides 13, 14, 15, the angle bisector AD and the incenter I on it",
        "$AB=13$, $BC=14$, $CA=15$. The bisector from $A$ meets $BC$ at $D$ with $BD:DC=13:15$, and $I=(14:15:13)$ lies on it with $AI:ID=(b+c):a=28:14$.",
        bx((A, B, C)), width=320)
triangle(f, A, B, C); f.seg(A, D, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90), (I, "I", 0)))
keep(f)

A, B, C = tri(8, 7, 5); K = isogonal(A, B, C, W((1, 1, 1), A, B, C)); D = meet(A, K, B, C)
assert close(dist(B, D), 100 / 37)
f = Fig("unlabeled", "Triangle ABC with AB 5, AC 7, BC 8; the three medians reflected in the angle bisectors meet at K, and AK meets BC at D",
        "The reflected medians are the symmedians and meet at $K=(a^2:b^2:c^2)=(64:49:25)$. So $D=(0:49:25)$ and $BD=\\tfrac{25}{74}\\cdot8$.",
        bx((A, B, C)), width=320)
triangle(f, A, B, C)
for V0 in (A, B, C): f.seg(V0, meet(V0, K, *[q for q in (A, B, C) if q is not V0]), "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90), (K, "K", 170)))
keep(f)

Pp = W((1, 2, 3), A, B, C); assert close(dist(Pp, A) ** 2, 601 / 36)
f = Fig("mixed", "Triangle ABC with BC 8, CA 7, AB 5 and a point P inside, joined to the vertices; the three small triangles have areas in the ratio 1 : 2 : 3",
        "$BC=8$, $CA=7$, $AB=5$, and $[PBC]:[PCA]:[PAB]=1:2:3$.",
        bx((A, B, C)), width=320)
f.poly([Pp, B, C], "ff"); triangle(f, A, B, C)
for V0 in (A, B, C): f.seg(V0, Pp, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pp, "P", 60)))
keep(f)

# ---------- review ----------
A, B, C = (0.0, 8.0), (6.0, 0.0), (0.0, 0.0); G = W((1, 1, 1), A, B, C)
assert close(dist(C, G), 10 / 3)
f = Fig("rzero", "Right triangle ABC with the right angle at C, legs 6 and 8, hypotenuse 10, and its centroid G",
        "$BC=6$, $CA=8$, $AB=10$, right angle at $C$; $G$ is the centroid.",
        bx((A, B, C)), width=240)
triangle(f, A, B, C); f.right(C, B, A); f.seg(C, G, "key")
names(f, ((A, "A", 90), (B, "B", -20), (C, "C", 200), (G, "G", 20)))
f.length(B, C, "6", side=1); f.length(C, A, "8", side=1); f.length(A, B, "10", side=1)
keep(f)

A, B, C = tri(9, 8, 7); D, E, Fq = on(B, C, 1 / 4), on(C, A, 1 / 2), on(A, B, 2 / 3)
assert close(area(D, E, Fq) / area(A, B, C), 5 / 24)
f = Fig("rdet", "Triangle ABC with D on BC, E on CA and F on AB, and the shaded triangle DEF",
        "$BD:DC=1:3$, $CE:EA=1:1$, $AF:FB=2:1$.",
        bx((A, B, C)), width=320)
f.poly([D, E, Fq], "ff"); triangle(f, A, B, C); triangle(f, D, E, Fq, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", -90), (E, "E", 30), (Fq, "F", 160)))
keep(f)

P1, P2 = W((1, 2, 3), A, B, C), W((3, 2, 1), A, B, C); Xx = meet(P1, P2, B, C)
assert close(dist(Xx, B) / dist(C, Xx), 2)
f = Fig("rline", "Triangle ABC with two interior points P and Q; the line PQ meets side BC at X",
        "$P=(1:2:3)$ and $Q=(3:2:1)$.",
        bx((A, B, C)), width=320)
triangle(f, A, B, C); f.seg(P2, Xx, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (P1, "P", 20), (P2, "Q", 160), (Xx, "X", -90)))
keep(f)

A, B, C = tri(6, 5, 4); O = circum(A, B, C); R = dist(O, A); D = on(B, C, 16 / 41); X = second(A, D, O)
assert close(dist(X, D) / dist(D, A), 18 / 23)
f = Fig("rcircle", "Triangle ABC with BC 6, CA 5, AB 4 in its circumcircle; the symmedian AD meets the circle again at X",
        "$BC=6$, $CA=5$, $AB=4$. The $A$-symmedian meets $BC$ at $D$ and the circle again at $X$.",
        bx((O,), R + 0.6), width=300)
f.circle(O, R); triangle(f, A, B, C); f.seg(A, D, "key"); f.seg(D, X, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", 50), (X, "X", -90)))
keep(f)

A, B, C = tri(9, 8, 7); Pp = W((1, 2, 3), A, B, C); Q = W((1, 1 / 2, 1 / 3), A, B, C)
assert close(area(Q, B, C) / area(A, B, C), 6 / 11)
f = Fig("rconj", "Triangle ABC with a point P and its isotomic conjugate Q; triangle QBC is shaded",
        "$P=(1:2:3)$ and $Q$ is its isotomic conjugate.",
        bx((A, B, C)), width=320)
f.poly([Q, B, C], "ff"); triangle(f, A, B, C)
for V0 in (A, B, C): f.seg(V0, Pp, "key"); f.seg(V0, Q, "key2")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pp, "P", -20), (Q, "Q", 160)))
keep(f)

A, B, C, D = (0.0, 0.0), (3.0, 0.0), (4.0, 2.0), (1.0, 2.0); M, N = lerp(B, C, .5), lerp(C, D, .5)
assert close(area(A, M, N) / (2 * area(A, B, C)), 3 / 8)
f = Fig("raffine", "Parallelogram ABCD with M the midpoint of BC and N the midpoint of CD; triangle AMN is shaded",
        "$ABCD$ is a parallelogram of area $1$, with $M$ and $N$ the midpoints of $BC$ and $CD$.",
        bx((A, B, C, D)), width=300)
f.poly([A, M, N], "ff")
for p, q in ((A, B), (B, C), (C, D), (D, A)): f.seg(p, q)
triangle(f, A, M, N, "key")
names(f, ((A, "A", 200), (B, "B", -20), (C, "C", 20), (D, "D", 160), (M, "M", 0), (N, "N", 90)))
keep(f)

A, B, C = tri(9, 8, 7); M = on(B, C, 1 / 6); Pq = meet(M, add(M, sub(A, C)), A, B); Rq = meet(M, add(M, sub(A, B)), A, C)
assert close(abs(2 * area(M, Pq, Rq) / area(A, B, C)), 5 / 18)
f = Fig("umd16", "Triangle ABC with M on BC, and the parallelogram APMR cut off by lines through M parallel to AC and AB",
        "With $M=(0:1-t:t)$ the parallelogram $APMR$ has area $2t(1-t)[ABC]$; $2t(1-t)=\\tfrac5{18}$ gives $t=\\tfrac16$, so $BM:MC=1:5$.",
        bx((A, B, C)), width=320)
f.poly([A, Pq, M, Rq], "ff"); triangle(f, A, B, C); f.seg(M, Pq, "key"); f.seg(M, Rq, "key")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (M, "M", -90), (Pq, "P", 160), (Rq, "R", 20)))
keep(f)

X0, Y0 = (0.0, 0.0), (2.0, 0.0); Z0 = (-2.0, 2 * sqrt(3)); G = W((1, 1, 1), X0, Y0, Z0)
assert close(G[0], 0)
f = Fig("mmaths23", "Triangle XYZ with the angle at X equal to 120 degrees and XZ twice XY: the centroid G sits exactly above X",
        "The foot of $G$ on $XY$ is at $\\tfrac13(X+Y+Z)$ projected: $\\tfrac13\\bigl(0+2023-\\tfrac12XZ\\bigr)$. It stays at or right of $X$ exactly when $XZ\\le2\\cdot2023$; the picture shows the boundary case.",
        bx((X0, Y0, Z0)), width=260)
triangle(f, X0, Y0, Z0); f.seg(G, X0, "key"); f.angle(X0, Y0, Z0, r=22)
names(f, ((X0, "X", -90), (Y0, "Y", -20), (Z0, "Z", 90), (G, "G", 0)))
keep(f)

B, C = (0.0, 0.0), (1.0, 0.0); ax = (20 - 25 + 1) / 2; A = (ax, sqrt(20 - ax * ax)); D = on(C, A, 1 / 5); Fq = (-2.0, 0.0); E = meet(A, B, D, Fq)
assert close(abs(area(C, D, E) + area(C, E, B)), 22 / 35)
f = Fig("hmmt06", "Triangle ABC with AB 2√5, BC 1, CA 5; D on CA with CD 1, F on line CB with BF 2 and CF 3, and E where DF meets AB; quadrilateral CDEB is shaded",
        "$F$ is on line $BC$ beyond $B$, since $BF+BC=CF$. The line $FD$ meets $AB$ at $E=(1:6:0)$, and $[CDEB]=[ABC]-[ADE]$.",
        bx((A, B, C, Fq)), width=300)
f.poly([C, D, E, B], "ff"); triangle(f, A, B, C); f.seg(Fq, B, "aux"); f.seg(Fq, D, "key")
names(f, ((A, "A", 90), (B, "B", -90), (C, "C", -20), (D, "D", 0), (E, "E", 180), (Fq, "F", -90)))
keep(f)

A, B, C = tri(7, 4, 8); D = on(B, C, 5 / 7); E = on(A, C, 3 / 4); Pp = meet(A, D, B, E)
Qq = meet(Pp, add(Pp, sub(C, A)), A, B); Rq = meet(Pp, add(Pp, sub(C, B)), A, B)
assert close(abs(area(Pp, Qq, Rq) / area(A, B, C)), 225 / 676)
f = Fig("aime02", "Triangle ABC with cevians AD and BE meeting at P, and the small triangle PQR on AB with PQ parallel to CA and PR parallel to CB",
        "$PQR$ is the image of $CAB$ under the homothety at the point where line $CP$ meets $AB$, with ratio equal to the $C$-weight of $P$.",
        bx((A, B, C)), width=340)
f.poly([Pp, Qq, Rq], "ff"); triangle(f, A, B, C); f.seg(A, D, "aux"); f.seg(B, E, "aux"); triangle(f, Pp, Qq, Rq, "key")
names(f, ((A, "A", 160), (B, "B", -20), (C, "C", 90), (D, "D", 20), (E, "E", 160), (Pp, "P", 90), (Qq, "Q", -90), (Rq, "R", -90)))
keep(f)

# ---------- challenge ----------
B, C = (0.0, 0.0), (7.0, 0.0); A = tri(7, 8, 6)[0]; Pp = W((7 / 18, 4 / 9, 1 / 6), A, B, C)
E, Fq = meet(B, Pp, C, A), meet(C, Pp, A, B)
assert close(dist(B, Pp) / dist(Pp, C), 0.5)
def angle_at(V0, P1, P2): return math.acos(dot(unit(sub(P1, V0)), unit(sub(P2, V0))))
assert close(angle_at(B, A, Pp), angle_at(C, A, Pp))
f = Fig("hmmt25", "Triangle ABC with AB 6, AC 8, BC 7 and a point P inside with angle ABP equal to angle ACP; BP meets AC at E and CP meets AB at F",
        "Equal angles at $B$ and $C$ make $BFEC$ cyclic, so triangles $PFB$ and $PEC$ are similar with ratio $BP:PC=1:2$.",
        bx((A, B, C)), width=320)
triangle(f, A, B, C); f.seg(B, E, "key"); f.seg(C, Fq, "key"); f.seg(Fq, E, "aux")
f.angle(B, A, Pp, r=30); f.angle(C, Pp, A, r=30)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (Pp, "P", -90), (E, "E", 20), (Fq, "F", 160)))
keep(f)

# a regular tetrahedron drawn in oblique projection
pr = lambda p: (p[0] + 0.35 * p[1], 0.3 * p[1] + p[2])
B3, C3, D3 = (0.0, 0.0, 0.0), (6.0, 0.0, 0.0), (3.0, 3 * sqrt(3), 0.0); A3 = (3.0, sqrt(3), 2 * sqrt(6))
def comb(ws, ps): s = sum(ws); return tuple(sum(w * p[i] for w, p in zip(ws, ps)) / s for i in range(3))
X3 = comb((1, 2, 4), (B3, C3, D3)); Y3 = comb((2, 1), (A3, X3)); M3 = comb((1, 1), (B3, D3)); Z3 = comb((7, 4), (A3, M3))
# Y, Z and the line BC are coplanar: the plane through B, C and Y contains Z
def det3(u, v, w): return u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0])
d3 = lambda p, q: tuple(a - b for a, b in zip(p, q))
assert close(det3(d3(C3, B3), d3(Y3, B3), d3(Z3, B3)), 0, 1e-9)
Ap, Bp, Cp, Dp, Xp, Yp, Mp, Zp = map(pr, (A3, B3, C3, D3, X3, Y3, M3, Z3))
f = Fig("hmmt15", "A regular tetrahedron ABCD with X in face BCD, Y on AX, M the midpoint of BD and Z on AM, with the line YZ meeting line BC",
        "$X=\\tfrac17(B+2C+4D)$ and $Y=\\tfrac23A+\\tfrac13X$. Writing $Z=(1-t)A+tM$, the condition that $YZ$ meets $BC$ says $Y$, $Z$, $B$, $C$ are coplanar: the $A$- and $D$-coefficients of $Y$ and $Z$ must be proportional.",
        bx((Ap, Bp, Cp, Dp)), width=320)
for p, q in ((Ap, Bp), (Ap, Cp), (Bp, Cp), (Cp, Dp), (Ap, Dp)): f.seg(p, q)
f.seg(Bp, Dp, "aux"); f.seg(Ap, Xp, "aux"); f.seg(Ap, Mp, "aux"); f.seg(Yp, Zp, "key")
names(f, ((Ap, "A", 90), (Bp, "B", 200), (Cp, "C", -20), (Dp, "D", 30), (Xp, "X", -60), (Yp, "Y", 0), (Mp, "M", 180), (Zp, "Z", 160)))
keep(f)

A, B, C = tri(507, 780, 360); sc_ = 1 / 60
A, B, C = (A[0] * sc_, A[1] * sc_), (0.0, 0.0), (507 * sc_, 0.0)
M = lerp(A, C, .5); D = on(A, C, 360 / 867); Fq = meet(D, add(D, perp(sub(D, B))), B, C); E = meet(D, Fq, B, M)
assert close(dist(E, D) / dist(Fq, E), 49 / 240)
f = Fig("aime03", "Triangle ABC with AB 360, BC 507, CA 780; the bisector BD, the median BM, and the segment DF perpendicular to BD meeting BM at E",
        "With $D$ on the bisector, the perpendicular to $BD$ at $D$ cuts $BA$ and $BC$ at equal distances from $B$. Weights along $DF$ then give $DE:EF$.",
        bx((A, B, C)), width=380)
triangle(f, A, B, C); f.seg(B, D, "key"); f.seg(B, M, "key2"); f.seg(D, Fq, "key"); f.right(D, B, Fq)
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -20), (D, "D", 60), (M, "M", 30), (Fq, "F", -90), (E, "E", -40)))
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"B": O, "A": (2.0, .6), "P": (6.0, 1.8)}
keep(draw("c-sum", "The point P = 3A - 2B on line AB beyond A", "$P=3A-2B$, with $AP=2AB$.", Z, given="BA", key="AP", at={k: 100 for k in "ABP"}))
T = {"A": (1.6, 4.2), "B": O, "C": (5.0, 0.0)}; Q = circum(T["A"], T["B"], T["C"]); u = perp(sub(T["A"], Q)); Z = dict(T); Z["T"] = meet(T["A"], add(T["A"], u), T["B"], T["C"]); Z["e"] = add(T["A"], mul(unit(sub(T["A"], Z["T"])), 1.6))
keep(draw("c-tangent", "Triangle ABC with the tangent to its circumcircle at A meeting line BC at T outside the segment", "The tangent meets line $BC$ outside the segment.", Z, given="ABCA", key="Te", aux="TB" if Z["T"][0] < 0 else "TC", circ=[(Q, dist(Q, T["A"]), g)], hide="e"))
T = {"A": (2.0, 5.0), "B": O, "C": (7.0, 0.0)}; Z = {**T, "D": lerp(T["B"], T["C"], 1 / 3), "E": lerp(T["C"], T["A"], 1 / 3), "F": lerp(T["A"], T["B"], 1 / 3)}; assert near(polyarea([Z[k] for k in "DEF"]) / polyarea([Z[k] for k in "ABC"]), 1 / 3)
keep(draw("e-stretch", "Triangle ABC with D, E, F at a third of the sides", "$DEF$ has a third of the area.", Z, given="ABCA", key="DEFD", fill="DEF"))
T = tri(14, 15, 13); I = incen(T["A"], T["B"], T["C"]); Z = {**T, "I": I, "F": foot(I, T["A"], T["B"])}; assert near(dist(Z["F"], T["A"]), 7) and near(dist(T["A"], I) ** 2, 65)
keep(draw("e-incenter", "The 13-14-15 triangle with its incircle and the right triangle AFI", "$AF=7$ and $IF=4$ give $AI=\\sqrt{65}$.", Z, given="ABCA", key="AIF", circ=[("I", 4, g)], right="F:IA", lens="AF=7; IF=4"))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
T = tri(7.6, 4.4, 7); I_ = incen(T["A"], T["B"], T["C"]); Z = dict(T); a, b, c = 7.6, 4.4, 7
Z["K"] = mul(add(add(mul(T["A"], a * a), mul(T["B"], b * b)), mul(T["C"], c * c)), 1 / (a * a + b * b + c * c)); Z["G"] = mul(add(add(T["A"], T["B"]), T["C"]), 1 / 3)
for k, (p, q) in {"A": "BC", "B": "CA", "C": "AB"}.items():
    assert near(angle_at(T[k], T[p], Z["K"]), angle_at(T[k], T[q], Z["G"])); Z["m" + k] = meet(T[k], Z["G"], T[p], T[q]); Z["s" + k] = meet(T[k], Z["K"], T[p], T[q])
keep(draw("c-cent", "Triangle ABC with its three medians through G and the three reflected lines through K", "The medians (blue) meet at the centroid. Their reflections in the bisectors (orange) meet at $(a^2:b^2:c^2)$.", Z, given="ABCA", key="A-mA B-mB C-mC", key2="A-sA B-sB C-sC", hide="mA mB mC sA sB sC", names={"K": "", "G": ""}, width=430))
T = tri(6, 4.6, 5.6); Z = dict(T); Z["P"] = lerp(T["B"], T["C"], .6); Z["I"] = incen(T["A"], T["B"], T["C"]); Z["u"] = meet(T["B"], Z["I"], T["A"], T["C"]); Z["v"] = meet(T["C"], Z["I"], T["A"], T["B"])
keep(draw("c-side", "Triangle ABC with P on BC and the bisectors at B and C", "Reflected in the bisectors (dashed), the line $BC$ becomes $BA$ and $CA$.", Z, key="BC", given="BAC", aux="Bu Cv", ang="B:Cu B:uA", ang2="C:Bv*2 C:vA*2", hide="I u v", at={"P": -90}, rad=24))
T = tri(7, 6, 8); ce = circum(T["A"], T["B"], T["C"]); R_ = dist(ce, T["A"]); P = add(ce, mul(deg(235), R_)); Z = dict(T); Z["P"] = P; ds = []
for k in "ABC":
    I_ = incen(T["A"], T["B"], T["C"]); w_ = unit(sub(refl(P, T[k], I_), T[k])); ds.append(w_); Z["u" + k] = add(T[k], mul(w_, 2.6 if k != "A" else 7)); Z["v" + k] = add(T[k], mul(w_, -1.6))
    if w_[1] > 0: Z["u" + k], Z["v" + k] = add(T[k], mul(w_, 1.6)), add(T[k], mul(w_, -2.6))
assert all(abs(ds[0][0] * d[1] - ds[0][1] * d[0]) < 1e-9 for d in ds)
keep(draw("c-circ", "A point P on the circumcircle of ABC with its three cevians and their reflections, which are parallel", "For $P$ on the circumcircle the three reflected lines (orange) are parallel.", Z, given="ABCA", key="PA PB PC", key2="uA-vA uB-vB uC-vC", circ=[(ce, R_, "aux")], hide="uA uB uC vA vB vC", at={"A": 60, "B": 160, "C": 20}))
T = tri(8, 7, 5); E_ = tri(7, 7, 7); Z = {**cp_("p", T), **cp_("q", E_, 1.0, 10.0)}
for n in "pq":
    P = mul(add(add(Z[n + "A"], mul(Z[n + "B"], 2)), mul(Z[n + "C"], 3)), 1 / 6); Z[n + "P"] = P; Z[n + "D"] = meet(Z[n + "A"], P, Z[n + "B"], Z[n + "C"]); t_ = lambda *k: polyarea([Z[n + q] for q in k]); assert near(t_("P", "C", "A"), 2 * t_("P", "B", "C")) and near(t_("P", "A", "B"), 3 * t_("P", "B", "C")) and near(dist(Z[n + "B"], Z[n + "D"]) * 2, dist(Z[n + "D"], Z[n + "C"]) * 3)
keep(draw("c-choose", "Triangle ABC with sides 8, 7, 5 and an equilateral triangle, each with the point P with weights 1, 2, 3", "In both triangles $AP$ divides $BC$ in the ratio $3:2$.", Z, given=cl_("p", "ABCA") + " " + cl_("q", "ABCA"), key="pA-pD qA-qD", aux="pB-pP-pC qB-qP-qC", lens=ol_("p", "AB=5 BC=8 CA=7"), names={n + k: ("" if k == "D" else k) for n in "pq" for k in "ABCPD"}, at={"pP": 62, "qP": 165, "pA": 90, "qA": 90, "pB": 200, "qB": 200, "pC": -20, "qC": -20}, width=460))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
P76 = tri(14, 15, 13); P76["I"] = incen(P76["A"], P76["B"], P76["C"]); P76["G"] = mul(add(add(P76["A"], P76["B"]), P76["C"]), 1 / 3); assert near(P76["I"][1], 4) and near(P76["G"][1], 4)
P76["U"] = lerp(P76["B"], P76["A"], 1 / 3); P76["V"] = lerp(P76["C"], P76["A"], 1 / 3)
keep(draw("p-parallel", "The triangle with sides 13, 14 and 15; the incenter and the centroid lie on a line parallel to BC", "$I$ and $G$ are both at height $4$.", P76, given="ABCA", key="UV", circ=(("I", 4.0, "aux"),), names={"U": "", "V": ""}, at={"I": 160, "G": 60}, lens="BC=14; CA=15; AB=13"))
# ---- end of the added practice ----
gallery.write()
