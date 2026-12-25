"""Figures for geometry-3/G3.10, drawn with figlib from exact coordinates. Each figure asserts the relation it illustrates.
usage: python3 tools/curriculum/figures/g3_10.py [--check]

G3.10. Geometric optimization and inequalities: weighted centers, balanced unit vectors and the site
test, farthest-point cells and the smallest enclosing disk, its contacts, the largest disk in a polygon,
widths and containers, areas with moving vertices, symmetric extremes, and competing regimes.
Points are complex numbers drawn as pairs."""
import cmath, math
from math import sqrt, cos, sin, radians, pi, atan2, acos, degrees
from figlib import Fig, foot
from geometry3 import Gallery
def close(a, b, tol=1e-7): return abs(a - b) < tol

gallery = Gallery(10)
ERR = []
def keep(f):
    try: gallery.figs[f.name] = f.svg()
    except AssertionError as e: ERR.append(str(e))
def P(z): z = complex(z); return (z.real, z.imag)
def E(t): return cmath.exp(1j * radians(t))
def names(f, pts):
    for z, n, a_ in pts: f.point(P(z), n, at=a_)
def seg(f, a, b, role="given"): f.seg(P(a), P(b), role)
def poly(f, zs, role="given", closed=True):
    n = len(zs)
    for k in range(n if closed else n - 1): seg(f, zs[k], zs[(k + 1) % n], role)
def shade(f, zs, fill="ff"): f.poly([P(z) for z in zs], fill)
def circ(f, c, r, role="given"): f.circle(P(c), r, role)
def disk(f, c, r, fill="ff", n=120): f.poly([P(c + r * E(360 * k / n)) for k in range(n)], fill)
def arc(f, c, r, t0, t1, role="given", n=90): f.curve([P(c + r * E(t0 + (t1 - t0) * k / n)) for k in range(n + 1)], role)
def arcpts(c, r, t0, t1, n=60): return [c + r * E(t0 + (t1 - t0) * k / n) for k in range(n + 1)]
def arrow(f, a, b, role="key"): f.arrow(P(a), P(b), role)
def angle(f, v, a, b, text=None, r=26, role="key"):
    f.angle(P(v), P(a), P(b), r=r, role=role)
    if text: f.angle_label(P(v), P(a), P(b), text, r=r)
def right(f, v, a, b): f.right(P(v), P(a), P(b))
def length(f, a, b, text, side=1): f.length(P(a), P(b), text, side=side)
def ang(p, v, q): return degrees(abs(cmath.phase((p - v) / (q - v))))
def area(a, b, c): return ((b - a).conjugate() * (c - a)).imag / 2
def circum(a, b, c):
    d = 2 * (a.real * (b.imag - c.imag) + b.real * (c.imag - a.imag) + c.real * (a.imag - b.imag))
    ux = (abs(a) ** 2 * (b.imag - c.imag) + abs(b) ** 2 * (c.imag - a.imag) + abs(c) ** 2 * (a.imag - b.imag)) / d
    uy = (abs(a) ** 2 * (c.real - b.real) + abs(b) ** 2 * (a.real - c.real) + abs(c) ** 2 * (b.real - a.real)) / d
    return complex(ux, uy)
def meet(a, b, c, d):
    u, v = b - a, d - c; t = ((c - a).conjugate() * v).imag / (u.conjugate() * v).imag; return a + t * u
def fermat(pts, w=None):
    w = w or [1] * len(pts); z = sum(pts) / len(pts)
    for _ in range(3000): z = sum(wi * p / abs(p - z) for wi, p in zip(w, pts)) / sum(wi / abs(p - z) for wi, p in zip(w, pts))
    return z
def dline(z, a, b): return abs(((b - a).conjugate() * (z - a)).imag) / abs(b - a)
def unit(z): return z / abs(z)
def inside(z, poly_, tol=1e-9):
    n = len(poly_); s = [((poly_[(k + 1) % n] - poly_[k]).conjugate() * (z - poly_[k])).imag for k in range(n)]
    return all(x >= -tol for x in s) or all(x <= tol for x in s)
S2, S3 = sqrt(2), sqrt(3)

# ---------- opening ----------
A, B = 0j, 8 + 0j; xC = (25 - 16 + 64) / 16; C = complex(xC, sqrt(25 - xC * xC))
assert close(abs(C - A), 5) and close(abs(C - B), 4)
O = circum(A, B, C); R = abs(O - A); assert close(R, 160 / sqrt(1071)) and abs(C - 4) < 4
f = Fig("open", "A triangle with sides 4, 5 and 8, its circumcircle dashed, and the smaller circle on the side of length 8 as diameter, which contains the third vertex",
        "The triangle with sides $4$, $5$, $8$. Its circumcircle (dashed) passes through all three vertices; the circle on the side of length $8$ as diameter is smaller and still contains the third vertex.",
        (-1.4, 9.4, -8.2, 4.8), width=380)
circ(f, O, R, "aux"); circ(f, 4, 4, "key"); poly(f, [A, B, C])
names(f, ((A, "A", 180), (B, "B", 0), (C, "C", 90))); keep(f)

# ---------- G3.10.1 ----------
A, B, C = 0j, 6 + 0j, 2 + 5j; G = (A + B + C) / 3; c0, r0 = 7.5 + 4.5j, 1.4
N = c0 + r0 * unit(G - c0); assert close(abs(N - G), abs(c0 - G) - r0)
f = Fig("wcenter", "Triangle ABC with its centroid G, a shaded disk of admissible points, and the point N of the disk nearest to G",
        "With weights of positive total, $f(P)$ is a constant plus $w\\,PG^2$, so over the shaded admissible set it is least at the admissible point $N$ nearest to $G$.",
        (-0.8, 9.6, -0.8, 6.4), width=400)
disk(f, c0, r0); circ(f, c0, r0); poly(f, [A, B, C]); seg(f, G, N, "key")
names(f, ((A, "A", 225), (B, "B", -45), (C, "C", 90), (G, "G", 200), (N, "N", 150))); keep(f)

A, B, C = 0j, 0 + 3j, 4 + 0j; G = (A + B + C) / 3
assert close(abs(G - A) ** 2 + abs(G - B) ** 2 + abs(G - C) ** 2, 50 / 3)
f = Fig("smt14", "Right triangle with legs 3 and 4, its three medians dashed, and the centroid G joined to the vertices",
        "The sum $AX^2+BX^2+CX^2$ is least at the centroid $G$, where it equals one third of the sum of the squared sides.",
        (-0.8, 4.8, -0.8, 3.8), width=340)
poly(f, [A, B, C]); right(f, A, B, C)
for v, w in ((A, (B + C) / 2), (B, (A + C) / 2), (C, (A + B) / 2)): seg(f, v, w, "aux")
for v in (A, B, C): seg(f, G, v, "key")
length(f, A, B, "3", 1); length(f, A, C, "4", -1)
names(f, ((B, "A", 90), (A, "B", 225), (C, "C", -45), (G, "G", 60))); keep(f)

f = Fig("seg", "Two copies of segment AB from 0 to 6. Above, the weighted center G of f at minus 6, beyond A. Below, the weighted center G of g at 9, beyond B",
        "Above: for $f$ the weights total $1$ and $G=(-6,0)$; the nearest point of $AB$ is $A$. Below: for $g$ the total is $-2$ and $G=(9,0)$; the least value is at the farthest point, $A$.",
        (-7.0, 10.0, -1.2, 2.6), width=440)
for y, g_, near in ((1.8j, -6 + 1.8j, 0 + 1.8j), (0j, 9 + 0j, 0j)):
    seg(f, -6.6 + y, 9.6 + y, "aux"); seg(f, y, 6 + y, "key"); seg(f, g_, near, "key2")
assert close(2 * 0 - 36, -36) and close(0 - 3 * 36, -108)
names(f, ((1.8j, "A", 90), (6 + 1.8j, "B", 90), (-6 + 1.8j, "G", 90), (0j, "A", -90), (6 + 0j, "B", -90), (9 + 0j, "G", -90))); keep(f)

A, B, G = 0j, 6 + 0j, 2 + 0j; S0, S1, Nf = 4 + 3j, 7 + 3j, 4 + 3j
assert close(G, (2 * A + B) / 3) and close(2 * abs(Nf - A) ** 2 + abs(Nf - B) ** 2, 63)
f = Fig("feas", "Points A, B and the weighted center G on the x-axis, the segment from (4, 3) to (7, 3), the foot of G on its line outside the segment, and the nearest endpoint",
        "$G=(2,0)$. Its foot $(2,3)$ on the line $y=3$ misses the segment, so the nearest point of the segment is the endpoint $(4,3)$.",
        (-0.8, 7.8, -0.9, 3.9), width=400)
seg(f, -0.4, 7.4, "aux"); seg(f, 1.2 + 3j, 4 + 3j, "aux"); seg(f, G, 2 + 3j, "aux"); right(f, 2 + 3j, G, S0)
seg(f, S0, S1, "given"); seg(f, G, Nf, "key")
names(f, ((A, "A", -90), (B, "B", -90), (G, "G", -90), (2 + 3j, "", 0), (S1, "", 0), (Nf, "N", 90))); keep(f)

A, B, G, c0 = 0j, 3 + 0j, -3 + 0j, 1j; N = c0 + unit(G - c0)
assert close(G, 2 * A - B) and close(abs(N - G), sqrt(10) - 1) and close(-18 + abs(N - G) ** 2, -7 - 2 * sqrt(10))
f = Fig("negw", "Points A and B on the x-axis, the weighted center G = (-3, 0), the shaded unit disk centered at (0, 1), and its point N nearest to G",
        "$G=2A-B=(-3,0)$. The point $N$ of the disk nearest to $G$ is on the segment from $G$ to the center, at distance $\\sqrt{10}-1$ from $G$.",
        (-3.6, 3.6, -0.8, 2.4), width=380)
seg(f, -3.4, 3.4, "aux"); disk(f, c0, 1); circ(f, c0, 1); seg(f, G, c0, "aux"); seg(f, G, N, "key")
names(f, ((A, "A", -90), (B, "B", -90), (G, "G", -90), (c0, "", 0), (N, "N", 120))); keep(f)

C, B, A = 0j, 3 + 0j, 4j; Pp = 0.9 + 1.1j
Fa, Fb, Fc = complex(Pp.real, 0), complex(0, Pp.imag), complex(*foot(P(Pp), P(A), P(B)))
assert close(3 * Pp.imag + 4 * Pp.real + 5 * dline(Pp, A, B), 12)
f = Fig("perp", "Right triangle ABC with the right angle at C, BC = 3, AC = 4, and the perpendiculars from an inside point P to the three sides",
        "Splitting at $P$ gives $3D_a+4D_b+5D_c=12$. The sum $D_a+D_b+D_c$ is linear in $P$, so it is least at a vertex.",
        (-0.8, 3.8, -0.8, 4.6), width=300)
poly(f, [A, B, C]); right(f, C, A, B)
for q in (Fa, Fb, Fc): seg(f, Pp, q, "key")
right(f, Fa, Pp, B); right(f, Fb, Pp, A); right(f, Fc, Pp, B)
length(f, C, B, "3", -1); length(f, C, A, "4", 1)
names(f, ((A, "A", 90), (B, "B", -45), (C, "C", 225), (Pp, "P", 45))); keep(f)

c0, a0, b0 = 0j, 15 + 0j, complex(0, sqrt(150)); g0 = (a0 + b0 + c0) / 3; a_, b_, c_ = a0 - g0, b0 - g0, c0 - g0
assert close(abs(a_) ** 2 + abs(b_) ** 2 + abs(c_) ** 2, 250) and close(abs(a_ - b_) ** 2, 375)
f = Fig("aime12", "A right triangle with vertices a, b, c in the complex plane, its centroid at the origin O",
        "The roots add to $0$, so the centroid is the origin. The squared sides add to $2h^2$, and $|a|^2+|b|^2+|c|^2$ is a third of that.",
        (-6.6, 10.8, -5.4, 9.2), width=380)
seg(f, -6.2, 10.4, "aux"); seg(f, -5j, 8.8j, "aux"); poly(f, [a_, b_, c_]); right(f, c_, a_, b_)
for v in (a_, b_, c_): seg(f, 0, v, "key")
names(f, ((a_, "a", 0), (b_, "b", 90), (c_, "c", 225), (0, "O", -45))); keep(f)

# ---------- G3.10.2 ----------
Pz = 0j; pts = [3 * E(90), 4 * E(210), 2.5 * E(330)]
assert close(sum(unit(p - Pz) for p in pts), 0)
f = Fig("balance", "Three points A, B, C and a point P, with the unit vectors from P toward them at 120 degrees to one another",
        "The unit vectors from $P$ toward $A$, $B$, $C$ add to zero, so $P$ minimizes $XA+XB+XC$.",
        (-3.8, 2.6, -2.4, 3.4), width=340)
for p in pts: seg(f, Pz, p, "aux"); arrow(f, Pz, 1.2 * unit(p - Pz), "key")
names(f, ((pts[0], "A", 90), (pts[1], "B", 210), (pts[2], "C", 330), (Pz, "P", 0))); keep(f)

K, A, C = 0j, 5 + 1j, -1 + 4j; v = unit(A - K) + unit(C - K); wK = 2.0
assert abs(v) < wK
f = Fig("site", "A site K with the unit vectors toward two other points A and C, their sum v, and a dashed circle about K of radius equal to the weight at K",
        "At the site $K$ the weighted unit vectors toward the other points add to $v$. When $|v|$ is at most the weight at $K$ (the dashed circle), $K$ is a minimizer.",
        (-2.6, 5.6, -2.4, 4.6), width=380)
circ(f, K, wK, "aux"); seg(f, K, A); seg(f, K, C)
arrow(f, K, unit(A - K), "key"); arrow(f, K, unit(C - K), "key"); arrow(f, K, v, "key2")
f.vec(P(K), P(v), "v", side=-1)
names(f, ((K, "K", 225), (A, "A", 0), (C, "C", 90))); keep(f)

B, C, A = 0j, 14 + 0j, 5 + 12j
assert close(abs(A - B), 13) and close(abs(A - C), 15) and abs(unit(A - B) + 4 * unit(C - B)) < 5
f = Fig("hmmt13", "Triangle ABC with sides 13, 14, 15, with weights 1, 5 and 4 at A, B and C; the minimizer is the vertex B",
        "With weights $1$, $5$, $4$, the weighted unit vectors from $B$ toward $A$ and $C$ add to a vector of length less than $5$, so $B$ is the minimizer: the total is $13+4\\cdot14=69$.",
        (-1.2, 15.2, -1.6, 13.4), width=380)
poly(f, [A, B, C]); seg(f, B, A, "key"); seg(f, B, C, "key")
length(f, B, A, "13", 1); length(f, B, C, "14", -1); length(f, A, C, "15", 1)
names(f, ((A, "A", 90), (B, "B", 225), (C, "C", -45))); keep(f)

A, B = 0j, 5 + 0j; C = 8 * E(60); assert close(abs(C - B), 7)
F = fermat([A, B, C]); assert all(close(ang(p, F, q), 120, 1e-6) for p, q in ((A, B), (B, C), (C, A)))
assert close(abs(F - A) + abs(F - B) + abs(F - C), sqrt(129), 1e-9)
f = Fig("fermat", "Triangle ABC with AB = 5, BC = 7, CA = 8, and the point F inside it that sees each side at 120 degrees",
        "Every angle of the triangle is less than $120^\\circ$, so the minimizer of $PA+PB+PC$ is the point $F$ that sees each side at $120^\\circ$; the least sum is $\\sqrt{129}$.",
        (-1.0, 6.4, -1.0, 7.8), width=320)
poly(f, [A, B, C])
for p in (A, B, C): seg(f, F, p, "key")
angle(f, F, A, B, "120°", r=22)
length(f, A, B, "5", -1); length(f, B, C, "7", -1); length(f, C, A, "8", -1)
names(f, ((A, "A", 225), (B, "B", -45), (C, "C", 90), (F, "F", 100))); keep(f)

C, A = 0j, 5 + 0j; B = 3 * E(120); assert close(abs(A - B), 7)
f = Fig("p120", "Triangle with sides 3, 5 and 7, whose angle opposite the side 7 is 120 degrees",
        "The angle opposite the side $7$ is $120^\\circ$, the threshold, so its vertex is the minimizer and the least sum is $3+5=8$.",
        (-2.2, 5.8, -1.0, 3.4), width=360)
poly(f, [A, B, C]); angle(f, C, A, B, "120°", r=20)
length(f, C, A, "5", -1); length(f, C, B, "3", -1); length(f, A, B, "7", 1)
names(f, ((A, "A", -45), (B, "B", 90), (C, "C", -90))); keep(f)

C, A, B = 0j, 4 + 0j, 3j; s_ = 0.5; vA, vB = 2 * s_ * unit(A - C), 3 * s_ * unit(B - C)
assert close(abs(vA + vB) / s_, sqrt(13)) and abs(vA + vB) / s_ < 4
f = Fig("psite", "Right triangle with CA = 4 and CB = 3, the weighted unit vectors 2u_A and 3u_B at C, their sum, and a dashed circle about C of radius equal to the weight 4",
        "At $C$ the vectors $2u_A$ and $3u_B$ add to a vector of length $\\sqrt{13}$, inside the dashed circle of radius $4$ (all drawn at half scale), so $C$ is the minimizer.",
        (-2.4, 4.8, -2.4, 3.8), width=340)
circ(f, C, 4 * s_, "aux"); poly(f, [A, B, C]); right(f, C, A, B)
arrow(f, C, vA, "key"); arrow(f, C, vB, "key"); arrow(f, C, vA + vB, "key2")
names(f, ((A, "A", 0), (B, "B", 90), (C, "C", 225))); keep(f)

O, A, B, C = 0j, 4 + 0j, 3j, -3 - 4j
assert close(3 * unit(A) + 4 * unit(B) + 5 * unit(C), 0) and close(3 * 4 + 4 * 3 + 5 * 5, 49)
f = Fig("weighted", "Points A = (4, 0), B = (0, 3), C = (-3, -4) joined to the origin O, with a right angle at O between OA and OB",
        "From $O$ the weighted unit vectors $3u_A$, $4u_B$, $5u_C$ cancel, so $O$ is the minimizer of $3PA+4PB+5PC$; the angle $AOB$ is right.",
        (-3.8, 4.8, -4.8, 3.8), width=340)
for p in (A, B, C): seg(f, O, p, "key")
right(f, O, A, B)
names(f, ((O, "O", 160), (A, "A", 0), (B, "B", 90), (C, "C", 225))); keep(f)

# ---------- G3.10.3 ----------
A, B, C = -2 + 0j, 2 + 0j, 1j; O = circum(A, B, C); assert close(O, -1.5j)
f = Fig("cells", "Triangle ABC with A = (-2, 0), B = (2, 0), C = (0, 1), and the three rays from the point O = (0, -3/2) that bound its farthest-point cells; the cell of C is shaded",
        "The farthest-point cells of $A=(-2,0)$, $B=(2,0)$, $C=(0,1)$. Their boundaries are pieces of the perpendicular bisectors, meeting at $O=\\left(0,-\\tfrac32\\right)$. The shaded cell, below $O$, is the cell of $C$; the cell of $A$ is on the right and that of $B$ on the left.",
        (-3.6, 3.6, -5.4, 3.0), width=360)
ends = [O + 4.2j, O + 1.9 * (1 - 2j), O + 1.9 * (-1 - 2j)]
shade(f, [O, ends[1], ends[2]])
for e_ in ends: seg(f, O, e_, "key")
def farthest(z): return max((("A", A), ("B", B), ("C", C)), key=lambda t: abs(z - t[1]))[0]
assert farthest(-4.5j) == "C" and farthest(1.5 - 0.5j) == "A" and farthest(-1.5 - 0.5j) == "B"   # one point of each cell
poly(f, [A, B, C])
names(f, ((A, "A", 180), (B, "B", 0), (C, "C", 90), (O, "O", 180))); keep(f)

Pz, Qz, r = -2 + 0j, 2 + 0j, 3.0; M = 0j; rs = sqrt(r * r - 4); X = 1j * rs
lens = arcpts(Pz, r, -degrees(atan2(rs, 2)), degrees(atan2(rs, 2))) + arcpts(Qz, r, 180 - degrees(atan2(rs, 2)), 180 + degrees(atan2(rs, 2)))
assert close(abs(X - Pz), r) and all(abs(z - M) <= rs + 1e-9 for z in lens)
f = Fig("lens", "Two circles of radius 3 with centers P and Q, 4 apart; their shaded overlap, and the smaller circle about the midpoint M of PQ that contains it",
        "Every point in both disks is within $\\sqrt{r^2-\\tfrac14PQ^2}$ of the midpoint $M$, so a smaller disk about $M$ contains the set.",
        (-5.4, 5.4, -3.4, 3.4), width=380)
shade(f, lens); circ(f, Pz, r); circ(f, Qz, r); circ(f, M, rs, "key"); seg(f, Pz, Qz, "aux")
names(f, ((Pz, "P", 180), (Qz, "Q", 0), (M, "M", -90))); keep(f)

O, r = 0j, 3.0; T1, T2 = r * E(60), r * E(140); others = [1 + 1.6j, -0.6 + 2.0j]
N = complex(*foot(P(O), P(T1), P(T2))); e_ = unit(N - O); Op = O + 0.8 * e_
assert all(abs(t - Op) < r for t in (T1, T2)) and all(abs(z - Op) < r for z in others) and all(abs(z - O) < r for z in others)
f = Fig("contacts", "A circle with center O whose two contact points T1 and T2 lie on one side of it, the nearest point N of segment T1T2 to O, and the moved center O' with a dashed circle of the same radius that has both contacts strictly inside",
        "The contacts lie on one side of $O$, with $N$ the nearest point of their hull. Moving the center toward $N$ puts every contact strictly inside the dashed circle of the same radius.",
        (-3.8, 3.8, -3.4, 4.4), width=340)
circ(f, O, r); circ(f, Op, r, "aux"); seg(f, T1, T2, "key"); seg(f, O, N, "key2")
for z in others: f.point(P(z), "")
names(f, ((O, "O", -90), (Op, "O′", 0), (T1, "T₁", 45), (T2, "T₂", 135), (N, "N", 75))); keep(f)

# ---------- G3.10.4 ----------
A, B, C, D = -4 + 3j, 4 + 3j, -5j, 3 - 2j
assert all(close(abs(p), 5) for p in (A, B, C)) and abs(D) < 5 and close(5 / 16 * A + 5 / 16 * B + 6 / 16 * C, 0)
f = Fig("contact", "Points A, B, C on the circle of radius 5 about the origin O, the point D inside, and triangle ABC containing O",
        "$A$, $B$, $C$ are on the circle of radius $5$ about $O$, and $O$ is inside their triangle, so the circle is the smallest; $D$ is inside it.",
        (-5.8, 5.8, -5.8, 5.8), width=340)
circ(f, 0, 5, "key"); poly(f, [A, B, C], "aux")
names(f, ((A, "A", 135), (B, "B", 45), (C, "C", -90), (D, "D", 0), (0, "O", 180))); keep(f)

ts = [90, 205, 325]; T = [E(t) for t in ts]; arcs = [(ts[(k + 1) % 3] - ts[k]) % 360 for k in range(3)]
assert inside(0, T) and max(arcs) >= 120 and close(abs(T[1] - T[2]), 2 * sin(radians(arcs[1]) / 2))
f = Fig("hmmt17", "A circle with three contact points whose triangle contains the center; the arcs between them add to 360 degrees, and the chord across the largest arc is marked",
        "The center is inside the triangle of the contacts, so each arc between them is at most $180^\\circ$. One arc is at least $120^\\circ$, and its chord is at least $\\sqrt3R$.",
        (-1.3, 1.3, -1.3, 1.3), width=300)
circ(f, 0, 1); poly(f, T, "aux"); seg(f, T[1], T[2], "key"); seg(f, 0, T[1], "aux"); seg(f, 0, T[2], "aux")
angle(f, 0, T[1], T[2], f"{arcs[1]}°", r=22)
for z in T: f.point(P(z), "")
names(f, ((0, "O", 90),)); keep(f)

shape = [0j, 2 + 0j, 2 + 1j, 1.5 + 1j, 1.5 + 2j, 0.5 + 2j, 0.5 + 1j, 1j]; c0 = 1 + 13j / 16; R = 5 * sqrt(17) / 16
assert all(abs(z - c0) <= R + 1e-12 for z in shape) and all(close(abs(z - c0), R) for z in (0, 2, 0.5 + 2j, 1.5 + 2j))
f = Fig("ahsme72", "A figure of three unit squares, two side by side and one centered on top, inside the circle through its four outer corners",
        "The circle through the four outer corners has center $\\left(1,\\tfrac{13}{16}\\right)$ and radius $\\tfrac{5\\sqrt{17}}{16}$; the contacts surround the center.",
        (-0.6, 2.6, -0.6, 2.4), width=300)
shade(f, shape); poly(f, shape); seg(f, 1, 1 + 1j); seg(f, 0.5 + 1j, 1.5 + 1j); circ(f, c0, R, "key")
f.point(P(c0), ""); keep(f)

c0, R, T = 0.5 + 2j / 3, 5 / 6, 0.5 + 1.5j
sil = [0j, 1 + 0j, 1 + 1j] + arcpts(0.5 + 1j, 0.5, 0, 180)[1:] + [1j]
assert all(abs(z - c0) <= R + 1e-9 for z in sil) and close(abs(T - c0), R) and close(abs(c0), R)
f = Fig("lehigh08", "A unit square with a semicircle of diameter 1 on top, inside the circle through the two bottom corners and the top of the semicircle",
        "The circle through the bottom corners and the top point $T$ has center $\\left(\\tfrac12,\\tfrac23\\right)$ and radius $\\tfrac56$, and the center is inside the triangle of these contacts.",
        (-0.6, 1.6, -0.4, 1.8), width=280)
shade(f, sil); poly(f, sil); circ(f, c0, R, "key"); f.point(P(c0), "")
names(f, ((T, "T", 90),)); keep(f)

c0, R = 5j / 6, 13 / 6; pts = [-2 + 0j, 2 + 0j, 3j]
assert all(close(abs(p - c0), R) for p in pts) and inside(c0, pts)
f = Fig("pilot", "The points (-2, 0), (2, 0) and (0, 3), their acute triangle, and its circumcircle with center (0, 5/6) and radius 13/6",
        "For $t=3$ the triangle is acute, so the smallest disk is the circumdisk, with center $\\left(0,\\tfrac56\\right)$ and radius $\\tfrac{13}6$.",
        (-2.8, 2.8, -1.6, 3.4), width=300)
seg(f, -2.6, 2.6, "aux"); poly(f, pts); circ(f, c0, R, "key"); f.point(P(c0), "")
names(f, ((pts[0], "", 0), (pts[1], "", 0), (pts[2], "", 0))); keep(f)

f = Fig("pmid", "Circles of radius 5 about P and Q, 6 apart, their two crossing points, and the circle of radius 4 about the midpoint M through them",
        "Both disks contain $S$, so $S$ lies in their overlap, which the circle of radius $4$ about $M$ encloses. The crossing points are on it, so no smaller radius is sure to work.",
        (-8.6, 8.6, -5.6, 5.6), width=380)
Pz, Qz = -3 + 0j, 3 + 0j; X, Y = 4j, -4j
assert close(abs(X - Pz), 5) and close(abs(X - Qz), 5) and close(abs(X), 4)
circ(f, Pz, 5); circ(f, Qz, 5); circ(f, 0, 4, "key"); seg(f, Pz, Qz, "aux")
names(f, ((Pz, "P", 180), (Qz, "Q", 0), (0, "M", -90), (X, "", 0), (Y, "", 0))); keep(f)

# ---------- G3.10.5 ----------
Kp = [0j, 7 + 0j, 8 + 3j, 4 + 6j, -1 + 4j]; r = 1.0
def shift(poly_, r):
    n = len(poly_); L_ = []
    for k in range(n):
        a_, b_ = poly_[k], poly_[(k + 1) % n]; nin = 1j * unit(b_ - a_); L_.append((a_ + r * nin, b_ + r * nin))
    return [meet(*L_[k - 1], *L_[k]) for k in range(n)]
Ks = shift(Kp, r); c0 = 3.5 + 2.5j
assert all(abs(dline(z, Kp[k], Kp[(k + 1) % 5]) - r) < 1e-9 for k in range(5) for z in (Ks[k], Ks[(k + 1) % 5]))
assert inside(c0, Ks) and all(dline(c0, Kp[k], Kp[(k + 1) % 5]) >= r for k in range(5))
f = Fig("shift", "A convex pentagon, its inward shift by 1 shaded, and a disk of radius 1 whose center is in the shaded polygon",
        "Each side moves inward by $r$. The centers of disks of radius $r$ inside $K$ form the shaded inward shift.",
        (-1.6, 8.6, -0.6, 6.6), width=400)
shade(f, Ks); poly(f, Kp); poly(f, Ks, "key"); circ(f, c0, r, "key2"); f.point(P(c0), ""); keep(f)

u = E(30); tri = [0j, 3 + 0j, 1 + 2j]; pr = [(z.conjugate() * u).real for z in tri]
w_ = max(pr) - min(pr); hi, lo = tri[pr.index(max(pr))], tri[pr.index(min(pr))]
assert close(w_, 3 * cos(radians(30)))
f = Fig("width", "A triangle, a direction u, the two support lines perpendicular to u, and the width of the triangle in that direction",
        "The width in the direction $u$ is the distance between the two support lines perpendicular to $u$. For a triangle the extreme vertices are the ends of a side.",
        (-1.6, 4.6, -1.8, 3.4), width=360)
poly(f, tri)
for z in (hi, lo): seg(f, z - 1.9j * u, z + 1.7j * u, "aux")
base = lo - 1.4j * u; seg(f, base, base + w_ * u, "key"); f.length(P(base), P(base + w_ * u), "w", side=-1, italic=True)
arrow(f, -1.2 + 2.2j, -1.2 + 2.2j + 0.9 * u, "key2"); f.vec(P(-1.2 + 2.2j), P(-1.2 + 2.2j + 0.9 * u), "u", side=1)
keep(f)

# ---------- G3.10.7 ----------
Y, Z, V1, V2 = 0j, 6 + 0j, 1 + 2j, 5 + 4j; X = V1 + 0.4 * (V2 - V1)
assert close(area(X, Y, Z), 0.6 * area(V1, Y, Z) + 0.4 * area(V2, Y, Z)) and abs(area(X, Y, Z)) <= max(abs(area(V1, Y, Z)), abs(area(V2, Y, Z)))
f = Fig("affine", "Fixed points Y and Z, a segment from V1 to V2, a point X on it, triangle XYZ, and dashed lines parallel to YZ through V1 and V2",
        "As $X$ moves along $V_1V_2$, its distance to line $YZ$ changes linearly, so the area of $XYZ$ is largest at an endpoint.",
        (-0.8, 6.8, -0.8, 4.8), width=360)
seg(f, -0.6 + 2j, 6.6 + 2j, "aux"); seg(f, -0.6 + 4j, 6.6 + 4j, "aux"); seg(f, V1, V2, "key")
poly(f, [X, Y, Z]); shade(f, [X, Y, Z])
names(f, ((Y, "Y", 225), (Z, "Z", -45), (V1, "V₁", 180), (V2, "V₂", 0), (X, "X", 120))); keep(f)

# ---------- G3.10.2 continued, G3.10.3 and G3.10.4 practice ----------
O, A, B = 0j, 4 + 0j, 2j; c0 = 2 + 1j
assert all(close(abs(p - c0), sqrt(5)) for p in (O, A, B))
f = Fig("pcell", "The points O, A = (4, 0), B = (0, 2), the three rays from (2, 1) that bound their farthest-point cells, and the circle of radius root 5 about (2, 1)",
        "The three cells meet at $(2,1)$, the midpoint of $AB$. Each point is at distance $\\sqrt5$ from it, the least distance to its cell.",
        (-1.6, 5.2, -3.4, 3.6), width=340)
for e_ in (c0 + 2.2j, c0 + 2.6, c0 + 1.5 * (-1 - 2j)): seg(f, c0, e_, "aux")
poly(f, [O, A, B]); circ(f, c0, sqrt(5), "key"); f.point(P(c0), "")
names(f, ((O, "O", 225), (A, "A", 0), (B, "B", 135))); keep(f)

# ---------- G3.10.5 examples and practice ----------
s3 = S3; H = [0j, 6 + 0j, 10 + 4 * s3 * 1j, 5 + 9 * s3 * 1j, -7 + 9 * s3 * 1j, -8 + 8 * s3 * 1j]
c0, r = 2 + 5 * s3 * 1j, 7 * s3 / 2
dist_sides = [dline(c0, H[k], H[(k + 1) % 6]) for k in range(6)]
assert close(dist_sides[2], r) and close(dist_sides[5], r) and min(dist_sides) >= r - 1e-9
assert [round(abs(H[(k + 1) % 6] - H[k]), 9) for k in range(6)] == [6, 8, 10, 12, 2, 16]
c1, c2 = (7 - 4) + 4 * s3 * 1j, (7 - 5.5) + 5.5 * s3 * 1j
f = Fig("aime18", "Equiangular hexagon ABCDEF with sides 6, 8, 10, 12, 2, 16, the largest circle inside it touching CD and FA, and the segment of possible centers",
        "The narrowest strip, between $CD$ and $FA$, has width $7\\sqrt3$. Every center on the highlighted segment gives a circle of that diameter inside the hexagon.",
        (-9.6, 11.6, -1.6, 17.2), width=400)
poly(f, H); seg(f, c1, c2, "key2"); circ(f, c0, r, "key"); f.point(P(c0), "")
names(f, tuple((H[k], "ABCDEF"[k], (-120, -45, 0, 60, 120, 180)[k]) for k in range(6)))
keep(f)

b = 7 - 2 * S2; r = 1 + S2 / 2; c0 = complex(6 - r, 4 - r)
assert close(6 - c0.real, r) and close(4 - c0.imag, r) and close((c0.real + c0.imag - b) / S2, r) and c0.real > r and c0.imag > r
f = Fig("clip", "The rectangle from (0, 0) to (6, 4) with the corner below the line x + y = 7 - 2 root 2 cut off, and the largest disk in the rest, touching the top, the right side and the cut",
        "The best disk touches the top, the right side and the cut, with radius $1+\\tfrac{\\sqrt2}2$; the strip $0\\le y\\le4$ alone would allow radius $2$.",
        (-0.6, 6.6, -0.6, 4.6), width=380)
reg = [complex(b, 0), 6 + 0j, 6 + 4j, complex(b - 4, 4)]
shade(f, reg); poly(f, reg); seg(f, 0, b, "aux"); seg(f, 4j, complex(b - 4, 4), "aux"); seg(f, 0, 4j, "aux")
circ(f, c0, r, "key"); f.point(P(c0), ""); keep(f)

s = 4 * S2; A, B, C = 0j, complex(s, 0), s * E(60); I = (A + B + C) / 3; rI = s / (2 * S3)
assert close(rI, 2 * sqrt(6) / 3) and close(S3 / 4 * s * s, 8 * S3) and close(pi * rI ** 2, 8 * pi / 3)
f = Fig("hmmt00", "An equilateral triangle of area 8 root 3 and its incircle, shaded",
        "The largest circle in a triangle is its incircle, of radius $\\tfrac{2K}P=\\tfrac{2\\sqrt6}3$.",
        (-0.6, 6.4, -0.6, 5.6), width=300)
disk(f, I, rI); circ(f, I, rI, "key"); poly(f, [A, B, C]); f.point(P(I), ""); keep(f)

S_, E_, A_, N_ = 2j, 2 + 2j, 2 + 0j, 0j; r = 5 - 3 * S2; c0 = complex(r, r)
assert close(abs(c0 - E_), 1 + r)
reg = [N_, A_, 2 + 1j] + arcpts(E_, 1, -90, -180)[1:] + [S_]
f = Fig("hmmt98", "Square SEAN of side 2 with a quarter circle of radius 1 about E cut out, and the largest circle in the rest, touching the two sides at N and the quarter circle",
        "The circle with center $(r,r)$ touches the two sides at $N$ and the quarter circle about $E$, where $(2-r)\\sqrt2=1+r$.",
        (-0.5, 2.5, -0.5, 2.5), width=300)
shade(f, reg); poly(f, [S_, E_, A_, N_]); arc(f, E_, 1, 180, 270, "given"); circ(f, c0, r, "key"); f.point(P(c0), "")
seg(f, c0, E_, "aux")
names(f, ((S_, "S", 135), (E_, "E", 45), (A_, "A", -45), (N_, "N", 225))); keep(f)

b = 7 - 3 * S2 / 2; c0, r = 4.5 + 2.5j, 1.5
assert close(6 - c0.real, r) and close(4 - c0.imag, r) and close((c0.real + c0.imag - b) / S2, r) and c0.real > r and c0.imag > r
f = Fig("clip8", "The rectangle from (0, 0) to (6, 4) with the corner below the line x + y = b cut off, and a disk of radius 3/2 centered at (9/2, 5/2) touching the top, the right side and the cut",
        "For $b=7-\\tfrac{3\\sqrt2}2$ the disk of radius $\\tfrac32$ about $\\left(\\tfrac92,\\tfrac52\\right)$ touches the top, the right side and the cut.",
        (-0.6, 6.6, -0.6, 4.6), width=380)
reg = [complex(b, 0), 6 + 0j, 6 + 4j, complex(b - 4, 4)]
shade(f, reg); poly(f, reg); seg(f, 0, b, "aux"); seg(f, 4j, complex(b - 4, 4), "aux"); seg(f, 0, 4j, "aux")
circ(f, c0, r, "key"); f.point(P(c0), ""); keep(f)

# ---------- G3.10.6 ----------
def rect_diag(a, b_, o=0j):
    p0 = o + b_ / S2; p1 = p0 + a * E(45); p2 = p1 + b_ * E(135); p3 = p0 + b_ * E(135); return [p0, p1, p2, p3]
R1 = rect_diag(4, 1); s1 = 5 / S2
assert all(-1e-9 <= z.real <= s1 + 1e-9 and -1e-9 <= z.imag <= s1 + 1e-9 for z in R1) and close(max(z.real for z in R1), s1)
o2 = 5 + 0j; R2 = [o2, o2 + 3, o2 + 3 + 2j, o2 + 2j]
f = Fig("two", "Left: a 4 by 1 rectangle along the diagonal of a square of side 5 over root 2. Right: a 3 by 2 rectangle flush in a square of side 3",
        "Left: the $4\\times1$ rectangle fits diagonally in a square of side $\\tfrac{5\\sqrt2}2\\approx3.54<4$. Right: for the $3\\times2$ rectangle the flush position, side $3$, beats the diagonal one, $\\tfrac5{\\sqrt2}\\approx3.54$.",
        (-0.4, 8.4, -0.4, 3.9), width=440)
poly(f, [0, s1, s1 + s1 * 1j, s1 * 1j]); shade(f, R1); poly(f, R1, "key")
poly(f, [o2, o2 + 3, o2 + 3 + 3j, o2 + 3j]); shade(f, R2); poly(f, R2, "key")
keep(f)

R3 = rect_diag(5, 2); s3_ = 7 / S2
assert all(-1e-9 <= z.real <= s3_ + 1e-9 and -1e-9 <= z.imag <= s3_ + 1e-9 for z in R3) and s3_ < 5
f = Fig("rect52", "A 5 by 2 rectangle along the diagonal of a square of side 7 root 2 over 2, slightly less than 5",
        "The diagonal position needs a square of side $\\tfrac{7\\sqrt2}2\\approx4.95$, just less than $5$.",
        (-0.4, 5.4, -0.4, 5.4), width=300)
poly(f, [0, s3_, s3_ + s3_ * 1j, s3_ * 1j]); shade(f, R3); poly(f, R3, "key")
length(f, R3[0], R3[1], "5", -1); length(f, R3[1], R3[2], "2", -1); keep(f)

phi = atan2(20 - 11 * S3, 11); t = 11 / cos(phi); V0, V1, V2 = 0j, t * E(degrees(phi)), t * E(degrees(phi) + 60)
assert close(V1.real, 11) and close(V2.imag, 10) and 0 < V2.real < 11 and 0 < V1.imag < 10 and close(t * t, 884 - 440 * S3)
f = Fig("aime97", "Rectangle ABCD with sides 11 and 10, and the largest equilateral triangle inside it, with a vertex at A and the others on BC and CD",
        "The largest equilateral triangle has a vertex at a corner and spans exactly $11$ across and $10$ up, at the angle where the two limits cross.",
        (-1.0, 12.0, -1.2, 11.0), width=380)
poly(f, [0, 11, 11 + 10j, 10j]); shade(f, [V0, V1, V2]); poly(f, [V0, V1, V2], "key")
length(f, 0, 11, "11", -1); length(f, 0, 10j, "10", 1)
names(f, ((0, "A", 225), (11, "B", -45), (11 + 10j, "C", 45), (10j, "D", 135))); keep(f)

th = atan2(1, 4); rot = E(-degrees(th)); tri = [z * rot for z in (0j, 4 + 0j, 3j)]
mx, my = min(z.real for z in tri), min(z.imag for z in tri); tri = [z - complex(mx, my) for z in tri]
sx, sy = max(z.real for z in tri), max(z.imag for z in tri); s0 = 16 / sqrt(17)
assert close(max(sx, sy), s0) and close(sx, sy)
f = Fig("p345", "A right triangle with legs 3 and 4 in the smallest square around it, turned so that both spans equal 16 over root 17",
        "At $\\tan\\theta=\\tfrac14$ both spans of the triangle equal $\\tfrac{16}{\\sqrt{17}}\\approx3.88$, the least side of a containing square.",
        (-0.4, 4.4, -0.4, 4.4), width=300)
poly(f, [0, s0, s0 + s0 * 1j, s0 * 1j]); shade(f, tri); poly(f, tri, "key")
length(f, tri[0], tri[1], "4", -1); length(f, tri[0], tri[2], "3", 1); keep(f)

Hx = [E(60 * k) for k in range(6)]; h_ = (3 - S3) / 2; Sq = [complex(x, y) for x, y in ((-h_, -h_), (h_, -h_), (h_, h_), (-h_, h_))]
assert all(inside(z, Hx) for z in Sq) and close(S3 * h_ + h_, S3)
f = Fig("hex", "A regular hexagon of side 1 and the square of side 3 minus root 3 centered in it, with two sides parallel to a pair of hexagon sides and its corners on the slanted sides",
        "The square of side $3-\\sqrt3$, centered with a pair of sides parallel to two sides of the hexagon, has its four corners on the slanted sides.",
        (-1.2, 1.2, -1.1, 1.1), width=300)
poly(f, Hx); shade(f, Sq); poly(f, Sq, "key"); keep(f)

# ---------- G3.10.7 examples and practice ----------
Pn = [0j, 6 + 0j, 8 + 4j, 3 + 7j, -1 + 4j]
best = max(((i, j, k) for i in range(5) for j in range(i + 1, 5) for k in range(j + 1, 5)), key=lambda t: abs(area(*[Pn[q] for q in t])))
assert best == (0, 2, 3) and close(abs(area(Pn[0], Pn[2], Pn[3])), 22)
f = Fig("pent", "Convex pentagon ABCDE with A = (0, 0), B = (6, 0), C = (8, 4), D = (3, 7), E = (-1, 4), and the largest triangle ACD on its vertices shaded",
        "Of the ten triangles on the vertices, $ACD$ has the largest area, $22$.",
        (-1.8, 8.8, -0.8, 7.8), width=340)
shade(f, [Pn[0], Pn[2], Pn[3]]); poly(f, Pn); poly(f, [Pn[0], Pn[2], Pn[3]], "key")
names(f, tuple((Pn[k], "ABCDE"[k], (225, -45, 0, 90, 180)[k]) for k in range(5))); keep(f)

O, C, A, B = 0j, 7j, -12 - 9j, 12 - 9j
assert close(abs(A), 15) and close(abs(B), 15) and close(abs(area(A, B, C)), 192) and close(abs(A - C), 20)
assert close(((A - O).conjugate() * (C - B)).real, 0) and close(((C - O).conjugate() * (B - A)).real, 0)
f = Fig("hmmt10", "Circles of radii 15 and 7 about O, and the largest triangle ABC with A and B on the larger circle and C on the smaller; O is its orthocenter",
        "At the maximum each radius $OA$, $OB$, $OC$ is perpendicular to the opposite side, so $O$ is the orthocenter: $C=(0,7)$, $A=(-12,-9)$, $B=(12,-9)$.",
        (-16.0, 16.0, -16.0, 16.0), width=360)
circ(f, O, 15, "aux"); circ(f, O, 7, "aux"); poly(f, [A, B, C], "key")
for v_ in (A, B, C): seg(f, O, v_, "given")
right(f, complex(*foot(P(O), P(A), P(B))), A, O)
names(f, ((O, "O", 0), (A, "A", 200), (B, "B", -20), (C, "C", 90))); keep(f)

Hx2 = [2 * E(60 * k) for k in range(6)]; T3 = [Hx2[0], Hx2[2], Hx2[4]]
assert close(abs(area(*T3)), 3 * S3) and all(abs(area(Hx2[i], Hx2[j], Hx2[k])) <= 3 * S3 + 1e-9 for i in range(6) for j in range(6) for k in range(6))
f = Fig("hexarea", "A regular hexagon of side 2 and the equilateral triangle on alternate vertices, shaded",
        "The triangle on alternate vertices has area $3\\sqrt3$, half the hexagon.",
        (-2.4, 2.4, -2.2, 2.2), width=300)
shade(f, T3); poly(f, Hx2); poly(f, T3, "key"); keep(f)

A, C, B = 0j, 21 + 0j, 6 + 8j; M = (A + B) / 2; Pz = M + 5j
assert close(abs(B - A), 10) and close(abs(B - C), 17) and close(abs(Pz - M), 5) and close(abs(area(A, Pz, C)), 94.5)
f = Fig("hmmt17n", "Triangle ABC with AB = 10, BC = 17, CA = 21, the circle on diameter AB with center M, and the point P of the circle farthest from AC",
        "The circle on $AB$ has center $M$, at height $4$ above $AC$, and radius $5$, so its highest point $P$ is at height $9$.",
        (-2.6, 21.8, -1.2, 9.8), width=420)
poly(f, [A, B, C]); circ(f, M, 5, "aux"); shade(f, [A, Pz, C]); poly(f, [A, Pz, C], "key"); seg(f, M, Pz, "aux"); seg(f, Pz, M.real, "aux")
names(f, ((A, "A", 225), (B, "B", -30), (C, "C", -45), (M, "M", 200), (Pz, "P", 90))); keep(f)

B, M, C, A = -4 + 0j, 0j, 5 + 0j, 3j
assert close(abs(A - M), 3) and close(abs(area(A, B, C)), 13.5)
f = Fig("bmt15", "Segment BC with M on it, BM = 4 and MC = 5, the circle of radius 3 about M, and the point A on it directly above M",
        "$A$ is on the circle of radius $3$ about $M$, so its height above $BC$ is at most $3$, with equality when $AM\\perp BC$.",
        (-4.8, 5.8, -3.6, 3.8), width=360)
circ(f, M, 3, "aux"); poly(f, [A, B, C]); seg(f, M, A, "key"); right(f, M, C, A)
length(f, B, M, "4", -1); length(f, M, C, "5", -1); length(f, M, A, "3", 1)
names(f, ((A, "A", 90), (B, "B", 180), (C, "C", 0), (M, "M", -90))); keep(f)

C, B, A = 0j, 1 + 0j, 2j
assert close(abs(area(A, B, C)), 1) and 2 <= abs(A - B) <= 3
f = Fig("umd06", "Right triangle with legs a = 1 and b = 2 and hypotenuse root 5",
        "With $a=1$, $b=2$ and a right angle between them, $c=\\sqrt5$ is between $2$ and $3$, and the area is $1$.",
        (-0.6, 1.6, -0.6, 2.4), width=240)
poly(f, [A, B, C]); right(f, C, A, B)
length(f, C, B, "1", -1); length(f, C, A, "2", 1); length(f, A, B, "√5", 1)
names(f, ((A, "A", 90), (B, "B", -45), (C, "C", 225))); keep(f)

# ---------- G3.10.8 ----------
def pj(x, y, z): return complex(x + 0.55 * y, z + 0.32 * y)
bx, by, bz = 2.0, 2.0, 23 / 4
assert close(bx * by + by * bz + bz * bx, 27) and close(bx * by * bz, 23) and close((bx * bx + by * by + bz * bz) / 4, 657 / 64)
f = Fig("aime24", "A box with edges 2, 2 and 23/4 in perspective, with its space diagonal drawn",
        "The box $2\\times2\\times\\tfrac{23}4$ has surface area $54$ and volume $23$; its space diagonal is the diameter of the smallest sphere around it.",
        (-1.8, 3.8, -0.6, 7.2), width=260)
corners = {(i, j, k): pj(i * bx, j * by, k * bz) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
for a_ in corners:
    for d_ in range(3):
        b_ = list(a_);
        if b_[d_] == 1: continue
        b_[d_] = 1; b_ = tuple(b_)
        hidden = (a_[0] == 0 and a_[1] == 1 and a_[2] == 0) or (b_[0] == 0 and b_[1] == 1 and b_[2] == 0)
        seg(f, corners[a_], corners[b_], "aux" if hidden else "given")
seg(f, corners[(0, 0, 0)], corners[(1, 1, 1)], "key")
length(f, corners[(0, 0, 0)], corners[(1, 0, 0)], "2", -1); length(f, corners[(1, 0, 0)], corners[(1, 1, 0)], "2", -1)
length(f, corners[(0, 0, 0)], corners[(0, 0, 1)], "23/4", 1); keep(f)

def heron(a, b, c): s_ = (a + b + c) / 2; return sqrt(s_ * (s_ - a) * (s_ - b) * (s_ - c))
a1, b1, c1 = 0.4, 0.35, 0.25; xq = (a1 * a1 + c1 * c1 - b1 * b1) / (2 * a1); T1 = [0j, complex(a1, 0), complex(xq, sqrt(c1 * c1 - xq * xq))]
o2 = 0.62 + 0j; T2 = [o2, o2 + 1 / 3, o2 + E(60) / 3]
assert close(abs(T1[2] - T1[1]), b1) and close(a1 + b1 + c1, 1) and close(abs(area(*T1)), heron(a1, b1, c1))
assert abs(area(*T1)) < abs(area(*T2)) and close(abs(area(*T2)) ** 2, 1 / 432)
f = Fig("perim", "Two triangles of perimeter 1: a scalene one with sides 0.4, 0.35 and 0.25, and the equilateral triangle of side 1/3, shaded, which has the larger area",
        "Two triangles of perimeter $1$. The equilateral one, of side $\\tfrac13$, has the larger area, $\\tfrac{\\sqrt3}{36}$, whose square is $\\tfrac1{432}$.",
        (-0.06, 1.0, -0.06, 0.36), width=380)
poly(f, T1); shade(f, T2); poly(f, T2, "key")
length(f, T1[0], T1[1], "0.4", -1); length(f, T1[1], T1[2], "0.35", -1); length(f, T1[2], T1[0], "0.25", -1); length(f, T2[0], T2[1], "1/3", -1)
keep(f)

# ---------- G3.10.9 ----------
x = 2 * S3 - 3; q = 1 - x; p = q / 2; A, B, C = 0j, 1 + 0j, E(60)
P1, P2, P3, P5 = complex(p, 0), complex(1 - p, 0), B + q * E(120), A + q * E(60)
pent = [P1, P2, P3, C, P5]
assert all(close(abs(pent[(k + 1) % 5] - pent[k]), x) for k in range(5))
f = Fig("hmmt19", "An equilateral triangle with two corners cut off by equal cuts, leaving an equilateral pentagon",
        "At the left end of the interval the two cuts are equal, the double root; the pentagon then has side $2\\sqrt3-3$.",
        (-0.15, 1.15, -0.15, 1.0), width=320)
poly(f, [A, B, C], "aux"); shade(f, pent); poly(f, pent, "key")
names(f, ((A, "A", 225), (B, "B", -45), (C, "C", 90))); keep(f)

t = 3 - S3; A, B, C = -1 + 0j, 1 + 0j, complex(0, t); F = complex(0, 1 / S3)
assert all(close(ang(p, F, q), 120) for p, q in ((A, B), (B, C), (C, A))) and close(abs(F - A) + abs(F - B) + abs(F - C), 3)
C0 = complex(0, 1 / S3); assert close(ang(A, C0, B), 120)
f = Fig("regime", "Points A = (-1, 0), B = (1, 0), C = (0, t) with t = 3 - root 3, and the point F = (0, 1 over root 3) seeing each side at 120 degrees",
        "For $t>\\tfrac1{\\sqrt3}$ the minimizer is $F=\\left(0,\\tfrac1{\\sqrt3}\\right)$, and the least value is $t+\\sqrt3$. At $t=\\tfrac1{\\sqrt3}$ the point $C$ reaches $F$ and the regimes meet.",
        (-1.4, 1.4, -0.4, 1.6), width=320)
poly(f, [A, B, C])
for v_ in (A, B, C): seg(f, F, v_, "key")
angle(f, F, A, B, "120°", r=22)
names(f, ((A, "A", 180), (B, "B", 0), (C, "C", 90), (F, "F", 0))); keep(f)

h = 0.32; A, B, C = 0j, 1 + 0j, E(60); w_ = 1 - 2 * h / S3
Rc = [complex(h / S3, 0), complex(1 - h / S3, 0), complex(1 - h / S3, h), complex(h / S3, h)]
assert close(abs(Rc[3] - A), 2 * h / S3) and close(ang(Rc[3], A, B), 60) and close(Rc[2].real - Rc[3].real, w_)
f = Fig("mbmt", "An equilateral triangle of side 1 with a rectangle inscribed in it, two vertices on the base and one on each other side",
        "A rectangle of height $h$ has top side $1-\\tfrac{2h}{\\sqrt3}$; its perimeter decreases toward $\\sqrt3$ as $h$ grows.",
        (-0.1, 1.1, -0.15, 0.95), width=300)
shade(f, Rc); poly(f, [A, B, C]); poly(f, Rc, "key"); length(f, Rc[1], Rc[2], "h", 1); keep(f)

a = 10.0; d = 10 * pi - a; b_ = sqrt(d * d - a * a); A, B, C, D = 0j, complex(a, 0), complex(a, b_), complex(0, b_); Ez = (A + C) / 2
assert close(abs(A - B) + abs(A - Ez) + abs(B - Ez), 10 * pi) and 5 * pi < b_ + d < 20 * pi
f = Fig("hmmt23", "Rectangle ABCD with diagonals meeting at E, and triangle ABE shaded",
        "$AE=BE=DE$ is half the diagonal, so triangle $ABE$ has perimeter $a+d$ and triangle $ADE$ has perimeter $b+d$.",
        (-1.6, 11.6, -1.6, 20.6), width=240)
shade(f, [A, B, Ez]); poly(f, [A, B, C, D]); seg(f, A, C, "aux"); seg(f, B, D, "aux"); poly(f, [A, B, Ez], "key")
names(f, ((A, "A", 225), (B, "B", -45), (C, "C", 45), (D, "D", 135), (Ez, "E", 0))); keep(f)

B, C, A = 0j, 14 + 0j, 5 + 12j; X1, X2 = B + 10.5 * unit(A - B), B + 10.5 + 0j
assert close(abs(X1 - B) + abs(X2 - B), 21) and close(abs(area(B, X1, X2)), 1323 / 26)
f = Fig("hmmt17f", "Triangle ABC with sides 13, 14, 15 and a cut near B, with both pieces of the sides at B of length 21/2, leaving a shaded triangle",
        "Equal perimeters mean the two sides of the cut triangle add to $21$. The largest area is at $B$, where the sine is largest, with both sides $\\tfrac{21}2$.",
        (-1.2, 15.2, -1.6, 13.2), width=380)
shade(f, [B, X1, X2]); poly(f, [A, B, C]); seg(f, X1, X2, "key")
names(f, ((A, "A", 90), (B, "B", 225), (C, "C", -45))); keep(f)

# ---------- review ----------
sq = [complex(x, y) for x, y in ((1, 1), (-1, 1), (-1, -1), (1, -1))]; rh = [2 + 0j, 2j / S3, -2 + 0j, -2j / S3]
assert all(close(dline(0, sq[k], sq[(k + 1) % 4]), 1) for k in range(4)) and all(close(dline(0, rh[k], rh[(k + 1) % 4]), 1) for k in range(4))
f = Fig("smt20", "A unit circle with a circumscribed square of side 2 and, dashed, a circumscribed rhombus with a 60 degree angle",
        "Every rhombus around the circle has height $2$ and side at least $2$; the square attains area $4$, while the dashed rhombus has area $\\tfrac8{\\sqrt3}$.",
        (-2.3, 2.3, -1.4, 1.4), width=340)
circ(f, 0, 1); poly(f, rh, "aux"); poly(f, sq, "key"); keep(f)

A, B, C = 1j, S3 + 0j, 0j; A1 = E(150); assert close(abs(B - A1), math.sqrt(7))
def _fermat(pts):
    z = sum(pts) / 3
    for _ in range(4000): z = sum(p / abs(z - p) for p in pts) / sum(1 / abs(z - p) for p in pts)
    return z
Pz = _fermat([A, B, C]); P1 = Pz * E(60); assert close(sum(abs(Pz - p) for p in (A, B, C)), math.sqrt(7)) and close(abs(A1 - A * E(60)), 0)
f = Fig("r713", "Right triangle ABC with CA = 1 and CB = root 3, the minimizing point P, and triangle APC turned by 60 degrees about C to A'P'C",
        "Turning $APC$ by $60^\\circ$ about $C$ puts the three lengths end to end on segment $BA'$.",
        (-1.2, 2.0, -0.35, 1.3), width=360)
poly(f, [A, B, C]); seg(f, B, A1, "key"); seg(f, C, A1, "aux"); seg(f, C, Pz, "aux"); seg(f, C, P1, "aux"); seg(f, A, Pz, "aux"); right(f, C, A, B)
names(f, ((A, "A", 90), (B, "B", 0), (C, "C", -90), (A1, "A'", 180), (Pz, "P", 60), (P1, "P'", 110))); keep(f)

A, B, C = complex(0, 1.5 * S3), -1.5 + 0j, 1.5 + 0j; O = A - 1j; Q = 0j; Pz = O - 0.5j
assert close(dline(O, A, B), 0.5) and close(dline(O, A, C), 0.5) and close(abs(Pz - Q), (3 * S3 - 3) / 2)
f = Fig("hmmt11", "Equilateral triangle ABC of side 3, the circle omega of diameter 1 touching AB and AC, its center O on the altitude, and the shortest segment PQ from the circle to BC",
        "The center $O$ of $\\omega$ is $1$ from $A$ on the altitude. The shortest segment runs down the altitude, from $P$ on $\\omega$ to the midpoint $Q$ of $BC$.",
        (-1.9, 1.9, -0.5, 3.0), width=300)
poly(f, [A, B, C]); circ(f, O, 0.5); seg(f, O, Pz, "aux"); seg(f, Pz, Q, "key"); right(f, Q, Pz, C)
f.tag(P(O + 0.5 * E(200)), "ω", at=200)
names(f, ((A, "A", 90), (B, "B", 225), (C, "C", -45), (O, "O", 0), (Pz, "P", 0), (Q, "Q", -90))); keep(f)

b = S2; h = sqrt(1 - b * b / 4); T = [complex(-b, 0), complex(b, 0), complex(b / 2, h), complex(-b / 2, h)]
assert close(abs(T[2] - T[1]), 1) and close(1.5 * b * h, 1.5)
f = Fig("amc23", "An isosceles trapezoid with legs 1, short base b on top and long base 2b below",
        "The legs of length $1$ each span $\\tfrac b2$ across, so the height is $\\sqrt{1-\\tfrac{b^2}4}$; the area is largest at $b=\\sqrt2$.",
        (-1.8, 1.8, -0.6, 1.2), width=320)
poly(f, T); seg(f, T[3], complex(-b / 2, 0), "aux")
length(f, T[1], T[2], "1", 1); length(f, T[3], T[0], "1", 1); length(f, T[2], T[3], "b", 1); length(f, T[0], T[1], "2b", -1)
keep(f)

tri = [-1 + 0j, 1 + 0j, 1j]
assert all(abs(z) <= 1 + 1e-12 for z in tri) and close(abs(area(*tri)), 1)
f = Fig("ahsme50", "A half-disk of radius r inside the dashed rectangle of width 2r and height r, and the triangle on the diameter and the top of the arc",
        "The half-disk lies in the dashed rectangle, whose largest inscribed triangles have area $r^2$; the shaded triangle in the half-disk attains it.",
        (-1.3, 1.3, -0.3, 1.3), width=300)
poly(f, [-1, 1, 1 + 1j, -1 + 1j], "aux"); arc(f, 0, 1, 0, 180); seg(f, -1, 1); shade(f, tri); poly(f, tri, "key"); keep(f)

pts = [0j, 10 + 0j, 2 + 4j, 6 + 6j, 9 + 3j]; c0 = 5 + 1j
assert close(circum(pts[0], pts[1], pts[3]), c0) and all(abs(z - c0) <= sqrt(26) + 1e-12 for z in pts) and inside(c0, [pts[0], pts[1], pts[3]])
assert abs(pts[3] - 5) > 5
f = Fig("five", "Five points, the circle through (0, 0), (10, 0) and (6, 6) with center (5, 1), and, dashed, the circle on (0, 0) and (10, 0) as diameter, which misses (6, 6)",
        "The circle on the farthest pair (dashed) misses $(6,6)$. The circle through $(0,0)$, $(10,0)$, $(6,6)$ has center $(5,1)$ inside their triangle and contains the other two points.",
        (-1.4, 11.4, -5.4, 6.6), width=380)
circ(f, 5, 5, "aux"); circ(f, c0, sqrt(26), "key"); poly(f, [pts[0], pts[1], pts[3]], "aux")
for z in pts: f.point(P(z), "")
f.point(P(c0), ""); keep(f)

O, B = 0j, 2 + 0j; A = S3 * E(30)
assert close(abs(A - B), 1) and close(ang(O, A, B), 90) and close(ang(A, O, B), 30)
f = Fig("ahsme95", "Rays from O at 30 degrees, A on one and B on the other with AB = 1 and a right angle at A, so OB = 2; the dashed circle on diameter OB passes through A",
        "$OB=2\\sin\\angle OAB$, which is largest when $\\angle OAB=90^\\circ$; then $A$ is on the circle with diameter $OB$.",
        (-0.4, 2.8, -1.2, 1.6), width=320)
seg(f, O, 2.6); seg(f, O, 2.6 * E(30)); seg(f, A, B, "key"); circ(f, 1, 1, "aux"); right(f, A, O, B)
angle(f, O, B, A, "30°", r=34)
names(f, ((O, "O", 180), (A, "A", 90), (B, "B", -60))); keep(f)

A, B = 2 + 0j, 4j; G = (A + B) / 2; Pz = -5 * unit(G)
assert close(abs(Pz), 5) and close(abs(Pz - A) ** 2 + abs(Pz - B) ** 2, 70 + 20 * sqrt(5))
f = Fig("rmax", "The circle of radius 5 about the origin O, points A = (2, 0) and B = (0, 4) with midpoint G, and the point P of the circle farthest from G",
        "$PA^2+PB^2=10+2PG^2$, largest at the point $P$ of the circle farthest from $G$, on line $GO$ beyond $O$.",
        (-5.8, 5.8, -5.8, 5.8), width=320)
circ(f, 0, 5); seg(f, A, B, "aux"); seg(f, G, Pz, "key")
names(f, ((0, "O", 0), (A, "A", 0), (B, "B", 90), (G, "G", 45), (Pz, "P", 225))); keep(f)

reg = [0j, 8 + 0j, 4 + 3j, 3j]; c0, r = 2 + 1.5j, 1.5; ca, cb = 1.5 + 1.5j, 3.5 + 1.5j
assert all(dline(z, 8, 4 + 3j) >= r - 1e-12 and z.real >= r for z in (ca, cb)) and close(dline(cb, 8, 4 + 3j), r)
assert close(dline(2 + 2j, 8, 6j), 2) and close(dline(2 + 2j, 0, 8), 2) and 2 + 2 > 3   # the incircle of the larger triangle crosses y = 3
f = Fig("clipped", "The region x at least 0, y at least 0, 3x + 4y at most 24, y at most 3, a disk of radius 3/2 in it, the segment of possible centers, and the dashed incircle of the larger triangle crossing y = 3",
        "The strip $0\\le y\\le3$ gives $r\\le\\tfrac32$, and every center on the highlighted segment works. The dashed incircle of the triangle crosses $y=3$.",
        (-0.6, 8.6, -0.6, 6.6), width=380)
shade(f, reg); poly(f, reg); seg(f, 3j, 6j, "aux"); seg(f, 4 + 3j, 6j, "aux"); circ(f, 2 + 2j, 2, "aux")
circ(f, c0, r, "key"); seg(f, ca, cb, "key2"); keep(f)

A, B, C, D = 0j, 2 + 0j, 2 + 2j, 2j; Pz, Qz = 0.5 + 0j, 1.5 + 0j; Ez = complex(0, S3 / 2); c0 = complex(1, S3 / 2)
assert close(abs(Pz - c0), 1) and close(abs(Qz - c0), 1) and close(ang(Pz, Ez, Qz), 30) and close(abs(area(Pz, Ez, Qz)), S3 / 4)
f = Fig("smt13", "Square ABCD of side 2, points P and Q on AB with AP = BQ = 1/2, the circle through P and Q touching AD at E, and triangle PEQ shaded",
        "The circle through $P$ and $Q$ touching $AD$ has radius $1$, so $E$ sees $PQ$ at $30^\\circ$, more than any other point of the boundary.",
        (-0.5, 2.5, -0.5, 2.5), width=300)
poly(f, [A, B, C, D]); circ(f, c0, 1, "aux"); shade(f, [Pz, Ez, Qz]); poly(f, [Pz, Ez, Qz], "key")
names(f, ((A, "A", 225), (B, "B", -45), (C, "C", 45), (D, "D", 135), (Pz, "P", -90), (Qz, "Q", -90), (Ez, "E", 180))); keep(f)

s0 = cos(radians(15)); tri = [0j, E(15), E(75)]
assert close(max(z.real for z in tri), s0) and close(max(z.imag for z in tri), s0) and close(s0, (sqrt(6) + S2) / 4)
f = Fig("trisq", "An equilateral triangle of side 1 in the smallest square around it, with one vertex at a corner and the side from it at 15 degrees",
        "At $\\varphi=15^\\circ$ both spans equal $\\cos15^\\circ=\\tfrac{\\sqrt6+\\sqrt2}4$.",
        (-0.2, 1.2, -0.2, 1.2), width=280)
poly(f, [0, s0, s0 + s0 * 1j, s0 * 1j]); shade(f, tri); poly(f, tri, "key"); angle(f, 0, 1, tri[1], "15°", r=40); keep(f)

M, N, Pz = -1 + 2j, 1 + 4j, 1 + 0j; c1, c2 = 1 + 2j, -7 + 10j
assert close(abs(M - c1), 2) and close(abs(N - c1), 2) and close(abs(M - c2), 10) and close(abs(N - c2), 10) and close(ang(M, Pz, N), 45)
f = Fig("smt11g", "Points M = (-1, 2) and N = (1, 4), the x-axis, the circle through M and N touching it at P = (1, 0), and, dashed, the larger circle through M and N touching it at (-7, 0)",
        "The small circle through $M$ and $N$ touches the axis at $P=(1,0)$, where the angle is $45^\\circ$; the dashed circle touches it at $(-7,0)$, where the angle is about $8.1^\\circ$.",
        (-9.6, 3.8, -1.2, 6.4), width=400, crop=True)
seg(f, -9.4, 3.6, "given"); circ(f, c1, 2, "key"); circ(f, c2, 10, "aux"); seg(f, -3, N, "aux")
seg(f, Pz, M, "key2"); seg(f, Pz, N, "key2")
names(f, ((M, "M", 180), (N, "N", 90), (Pz, "P", -60), (-7 + 0j, "", 0), (-3 + 0j, "", 0))); keep(f)

A, B, C, D = 0j, 1 + 0j, 1 + 1j, 1j; p = 0.3; Pz = complex(p, 1)
AQ = abs(Pz - A) / (abs(Pz - A) + abs(Pz - B)); Q = complex(AQ, 0)
assert close(ang(A, Pz, Q), ang(Q, Pz, B)) and close((2 - S2) - (S2 - 1), 3 - 2 * S2)
f = Fig("cmimc18", "Square ABCD of side 1, a point P on CD, the bisector of angle APB meeting AB at Q, and the segment of possible positions of Q on AB",
        "As $P$ moves from $D$ to $C$, $Q$ moves from $AQ=\\sqrt2-1$ to $AQ=2-\\sqrt2$ along the highlighted segment.",
        (-0.3, 1.3, -0.4, 1.3), width=300)
poly(f, [A, B, C, D]); seg(f, Pz, A); seg(f, Pz, B); seg(f, Pz, Q, "key"); seg(f, complex(S2 - 1, 0), complex(2 - S2, 0), "key2")
angle(f, Pz, A, Q, r=30); angle(f, Pz, Q, B, r=34)
names(f, ((A, "A", 225), (B, "B", -45), (C, "C", 45), (D, "D", 135), (Pz, "P", 90), (Q, "Q", -90))); keep(f)

# ---------- challenge ----------
B = 0j; th = acos(161 / 289); A, D, C = 17 * E(180), 17 * E(90), 17 * E(90 - degrees(th))
cr4 = [(([A, B, C, D][(i + 1) % 4] - [A, B, C, D][i]).conjugate() * ([A, B, C, D][(i + 2) % 4] - [A, B, C, D][(i + 1) % 4])).imag for i in range(4)]
assert close(abs(C - D), 16) and close(ang(A, B, D), 90) and (all(c > 0 for c in cr4) or all(c < 0 for c in cr4))
assert close(ang(A, D, C), 90 + ang(B, A, C)) and close(abs(area(A, B, D)) + abs(area(B, C, D)), 529 / 2)
f = Fig("cmimc21", "Convex quadrilateral ABCD with AB = BC = BD = 17, CD = 16 and a right angle ABD, with D on the circle of radius 17 about B",
        "$D$ is on the circle about $B$ through $A$ and $C$. Triangle $BCD$ is fixed, of area $120$, and triangle $BAD$ is largest when $\\angle ABD=90^\\circ$.",
        (-18.6, 18.6, -2.6, 18.6), width=400, crop=True)
arc(f, B, 17, -8, 188, "aux"); shade(f, [A, B, C, D]); poly(f, [A, B, C, D], "key"); seg(f, B, D, "given"); right(f, B, A, D)
length(f, C, D, "16", 1)
names(f, ((A, "A", 180), (B, "B", -90), (C, "C", 0), (D, "D", 90))); keep(f)

A, B, C = -1 + 0j, 1 + 0j, 2j; uA, uB = unit(A - C), unit(B - C)
assert close(abs(uA + uB), 4 / sqrt(5))
f = Fig("hweight", "Points A = (-1, 0), B = (1, 0), C = (0, 2), the unit vectors from C toward A and B, their sum of length 4 over root 5, and a dashed circle of that radius about C",
        "The unit vectors from $C$ toward $A$ and $B$ add to a vector of length $\\tfrac4{\\sqrt5}$ (the dashed circle). The site $C$ is a minimizer exactly when $w$ is at least this length.",
        (-1.8, 1.8, -0.6, 4.4), width=300)
poly(f, [A, B, C], "aux"); circ(f, C, 4 / sqrt(5), "aux"); arrow(f, C, C + uA, "key"); arrow(f, C, C + uB, "key"); arrow(f, C, C + uA + uB, "key2")
names(f, ((A, "A", 180), (B, "B", 0), (C, "C", 90))); keep(f)

B, C, A, D, Pq = 0j, 6 + 0j, 3j, 6 + 12j, -2 + 0j; c0, R = -1 + 8j, sqrt(65)
X = c0 + R * unit(C - c0)
assert all(close(abs(z - c0), R) for z in (B, D, Pq)) and close(abs(X - C), sqrt(113) - sqrt(65)) and inside(X, [B, C, D, A])
assert close(degrees(abs(cmath.phase((X - B) / (C - B)))), degrees(abs(cmath.phase((X - D) / (A - D)))), 1e-7)
f = Fig("hmmt23n", "Trapezoid ABCD with right angles at B and C, lines AD and BC meeting at P, the circle through B, P and D, and the point X of it nearest to C",
        "The condition puts $X$ on the circle through $B$, $P$, $D$, with center $(-1,8)$ and radius $\\sqrt{65}$. The nearest point to $C$ is on the segment from the center to $C$.",
        (-9.6, 7.8, -1.6, 16.6), width=380)
circ(f, c0, R, "aux"); seg(f, Pq, B, "aux"); seg(f, Pq, A, "aux"); poly(f, [B, C, D, A]); seg(f, c0, X, "aux"); seg(f, C, X, "key")
f.point(P(c0), "")
names(f, ((A, "A", 160), (B, "B", -90), (C, "C", -45), (D, "D", 45), (Pq, "P", -120), (X, "X", 135))); keep(f)

B, C, A = -15 + 0j, 15 + 0j, 36j; I, r = 10j, 10.0
assert close(abs(A - B), 39) and all(close(dline(I, p, q), r) for p, q in ((A, B), (B, C), (C, A)))
f = Fig("bmt18", "Isosceles triangle with sides 39, 39 and 30, height 36, and its incircle of radius 10",
        "The best triangle has sides $39$, $39$, $30$: its inradius is $\\tfrac{540}{54}=10$ and its area is $540$.",
        (-17.0, 17.0, -2.6, 38.0), width=300)
poly(f, [A, B, C]); circ(f, I, r, "key"); f.point(P(I), "")
length(f, A, B, "39", 1); length(f, C, A, "39", 1); length(f, B, C, "30", -1); keep(f)

r = 16 - 8 * S2; c0 = complex(r / S2, r / S2)
hd = arcpts(c0, r, -45, 135)
assert all(-1e-9 <= z.real <= 8 + 1e-9 and -1e-9 <= z.imag <= 8 + 1e-9 for z in hd) and close(max(z.real for z in hd), 8) and close(min(z.real for z in hd), 0)
f = Fig("aime05", "A square of side 8 and the largest half-disk inside it, with its diameter at 45 degrees to the sides",
        "With its diameter at $45^\\circ$, the half-disk's widths along both sides are $r\\left(1+\\tfrac1{\\sqrt2}\\right)=8$.",
        (-0.6, 8.6, -0.6, 8.6), width=300)
poly(f, [0, 8, 8 + 8j, 8j]); shade(f, hd); f.curve([P(z) for z in hd], "key"); seg(f, hd[0], hd[-1], "key"); f.point(P(c0), "")
keep(f)

A, B = 0j, 8 + 0j; C = complex(5.5, 5 * S3 / 2); F = fermat([A, B, C])
assert close(abs(C - B), 5) and close(abs(C - A), 7) and close(abs(F - A) + abs(F - B) + abs(F - C), sqrt(129), 1e-9)
def ln(Q): return (Q, Q + 1j * (Q - F))
Pv, Qv, Rv = meet(*ln(B), *ln(C)), meet(*ln(C), *ln(A)), meet(*ln(A), *ln(B))
assert all(close(abs(x_ - y_), 2 * sqrt(43), 1e-9) for x_, y_ in ((Pv, Qv), (Qv, Rv), (Rv, Pv)))
f = Fig("smt11", "Triangle ABC with BC = 5, AC = 7, AB = 8, its point F seeing each side at 120 degrees, and the equilateral triangle PQR whose sides pass through A, B, C perpendicular to FA, FB, FC",
        "The lines through $A$, $B$, $C$ perpendicular to $FA$, $FB$, $FC$ form the largest equilateral triangle $PQR$, of side $2\\sqrt{43}$.",
        (-6.0, 14.0, -7.0, 10.0), width=380)
poly(f, [Pv, Qv, Rv], "key"); poly(f, [A, B, C])
for v_ in (A, B, C): seg(f, F, v_, "aux")
right(f, A, F, Qv); right(f, B, F, Rv); right(f, C, F, Pv)
names(f, ((A, "A", 225), (B, "B", -45), (C, "C", 90), (F, "F", 120), (Pv, "P", 0), (Qv, "Q", 135), (Rv, "R", -90))); keep(f)

C5, A5, B5 = 0j, complex(7 * S3, 0), 7j
def cc(c1, r1, c2, r2):
    d = abs(c2 - c1); a = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = sqrt(max(r1 * r1 - a * a, 0)); u = (c2 - c1) / d
    return c1 + a * u + 1j * h * u, c1 + a * u - 1j * h * u
cfg = None
for D5 in cc(C5, 24, A5, 13 * S3):
    for E5 in cc(D5, 13, A5, 26):
        pts5 = [A5, B5, C5, D5, E5]
        cr = [((pts5[(i + 1) % 5] - pts5[i]).conjugate() * (pts5[(i + 2) % 5] - pts5[(i + 1) % 5])).imag for i in range(5)]
        if all(c > 0 for c in cr) or all(c < 0 for c in cr): cfg = (D5, E5)
D5, E5 = cfg; F = fermat([A5, C5, D5])
assert close(ang(A5, B5, C5), 60) and close(ang(D5, E5, A5), 60) and close(abs(E5 - B5), 38) and close(abs(F - A5) + abs(F - C5) + abs(F - D5), 19 * S3, 1e-9)
assert close(abs(F - B5) + abs(F - E5), 38, 1e-9)
f = Fig("aime25", "Convex pentagon ABCDE with AB = 14, BC = 7, CD = 24, DE = 13, EA = 26 and 60 degree angles at B and E, the point F of triangle ACD seeing its sides at 120 degrees, lying on segment BE",
        "$F$ minimizes $AX+CX+DX$, and it lies on segment $BE$, because $\\angle AFB=\\angle AFE=90^\\circ$. So $f(F)=BE+19\\sqrt3=38+19\\sqrt3$.",
        (min(z.real for z in (A5, B5, C5, D5, E5)) - 3, max(z.real for z in (A5, B5, C5, D5, E5)) + 3,
         min(z.imag for z in (A5, B5, C5, D5, E5)) - 3, max(z.imag for z in (A5, B5, C5, D5, E5)) + 3), width=380)
poly(f, [A5, B5, C5, D5, E5]); poly(f, [A5, C5, D5], "aux"); seg(f, B5, E5, "key")
for v_ in (A5, C5, D5): seg(f, F, v_, "key2")
right(f, F, A5, B5)
cen = sum((A5, B5, C5, D5, E5)) / 5
names(f, tuple((z, n, degrees(cmath.phase(z - cen))) for z, n in ((A5, "A"), (B5, "B"), (C5, "C"), (D5, "D"), (E5, "E"))) + ((F, "F", 200),)); keep(f)

assert not ERR, "\n".join(ERR)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
T = tri(8, 5, 4); Z = {**T, "M": (4.0, 0.0)}; assert dist(T["A"], Z["M"]) < 4
keep(draw("c-open", "The triangle with sides 4, 5, 8 in the circle on its longest side as diameter", "The third vertex is inside the circle.", Z, given="ABCA", circ=[("M", 4, "key")], lens="AB=4; AC=5; MC=4", names={k: "" for k in "ABCM"}))
Z = {"A": O, "B": (5.0, 0.0), "C": (5.0, 3.0), "D": (0.0, 3.0), "P": (1.7, 1.9)}
keep(draw("c-zero", "The rectangle ABCD with a point P joined to the vertices", "$PA^2+PC^2=PB^2+PD^2$.", Z, given="ABCDA", key="PA PC", key2="PB PD"))
Z = {"A": O, "B": (4.0, 0.0), "M": (2.0, 0.0), "a": (2.0, 2.6), "b": (2.0, -2.6), "c": (5.4, 2.6), "d": (5.4, -2.6)}
keep(draw("c-two", "Two points A and B with the perpendicular bisector and the disk on AB as diameter", "The cell of $A$ is shaded. Its point nearest to $A$ is the midpoint.", Z, given="AB", key="ab", fill="abdc", circ=[("M", 2, "aux")], right="M:Aa", ticks="AM MB", names={"M": ""}, hide="a b c d"))
T = tri(12, 15, 9); I = incen(T["A"], T["B"], T["C"]); h = lambda p: add(I, mul(sub(p, I), 2 / 3)); Z = {**T, "I": I, "p": h(T["A"]), "q": h(T["B"]), "r": h(T["C"])}; assert near(pdist(I, T["B"], T["C"]), 3) and near(polyarea([Z[k] for k in "pqr"]), 24)
keep(draw("c-shift", "The triangle with sides 9, 12, 15 with the smaller triangle of the possible centers", "One such triangle. The centers fill the blue triangle, with area $24$.", Z, given="ABCA", key="pqrp", fill="pqr", circ=[("q", 1, "aux")], lens="BC=12; CA=15; AB=9", names={k: "" for k in "ABCI"}, hide="p q r"))
th = math.degrees(math.asin(.6)); q = [O, deg(th), add(deg(th), deg(th + 90)), deg(th + 90)]; x0, x1 = min(p[0] for p in q), max(p[0] for p in q); y1 = max(p[1] for p in q); assert near(x1 - x0, 1.4) and near(y1, 1.4)
Z = {**dict(zip("ABCD", q)), "a": (x0, 0.0), "b": (x1, 0.0), "c": (x1, y1), "d": (x0, y1)}
keep(draw("c-width", "A tilted unit square between two pairs of parallel lines, each pair 7/5 apart", "The tilted square has the width $\\frac75$ in both directions.", Z, given="ABCDA", aux="abcda", lens="ab!=7/5; AB=1", hide=" ".join(Z)))
Z = {"B": O, "C": (4.0, 0.0), "P": (1.0, 3.0), "Q": (4.6, -1.0), "X": (2.8, 1.0)}
keep(draw("c-affine", "Points P above and Q below line BC with X halfway between them", "$X$ is halfway: $[XBC]=\\frac12(3-1)=1$.", Z, given="BC", key="PQ", aux="PB PC", fill="XBC", ticks="PX XQ", at={"B": 180, "C": 60}))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
Z = {"C": O, "A": (4.0, 0.0), "B": (0.0, 3.0), "G": (4 / 3, 1.0)}; us = [unit(sub(Z[k], Z["G"])) for k in "ABC"]; su = add(add(us[0], us[1]), us[2]); assert dist(su, O) > .1
for k, u in zip("abc", us): Z[k] = add(Z["G"], mul(u, .8))
keep(draw("c-unsq", "The 3-4-5 triangle with its centroid G and unit vectors from G toward the vertices", "The arrows are unit vectors. Together they give $%s0.2$ in length, not $0$." % "\\approx" if near(round(dist(su, O), 1), .2) else "The arrows are unit vectors. They do not add to $0$.", Z, given="ABCA", aux="GA GB GC", arrows="Ga Gb Gc", lens="BC=3; CA=4; AB=5", hide="a b c", at={"G": 80}))
Z = {"A": O, "B": (1.0, 0.0), "C": (1.0, 1.0), "D": (0.0, 1.0), "P": (.36, .56), "u": (.36, 0.0), "v": (.36, 1.0)}
keep(draw("c-proj", "The unit square with a point P inside and the vertical line through P", "$PA$ and $PB$ are at least as long as the way straight down, and $PC$ and $PD$ as the way straight up.", Z, given="ABCDA", key="PA PB PC PD", aux="uv", hide="u v", at={"P": 0}, lens="AB!=1"))
# ---- end of the figure pass ----
gallery.write()
