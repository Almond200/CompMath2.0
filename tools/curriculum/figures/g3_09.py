"""Figures for geometry-3/G3.9, drawn with figlib from exact coordinates. Each figure asserts the relation it illustrates.
usage: python3 tools/curriculum/figures/g3_09.py [--check]

G3.9. Inversion: the definition and distances, images of lines and circles and of their two sides,
tangencies and chains, Descartes' relation, circles mapped to themselves, orthogonal circles, Ptolemy,
and the return from the image. Points are complex numbers drawn as pairs."""
import cmath, math
from math import sqrt, cos, sin, radians, pi, atan2, acos
from figlib import Fig, add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, line_circle
from geometry3 import Gallery, cross, meet, rotate, circum
def close(a, b, tol=1e-7): return abs(a - b) < tol

gallery = Gallery(9)
def keep(f): gallery.figs[f.name] = f.svg()
def P(z): z = complex(z); return (z.real, z.imag)
def E(t): return cmath.exp(1j * radians(t))
def names(f, pts):
    for z, n, a_ in pts: f.point(P(z), n, at=a_)
def seg(f, a, b, role="given"): f.seg(P(a), P(b), role)
def circ(f, c, r, role="given"): f.circle(P(c), r, role)
def disk(f, c, r, fill="ff", n=120): f.poly([P(c + r * E(360 * k / n)) for k in range(n)], fill)
def arc(f, c, r, t0, t1, role="given", n=90): f.curve([P(c + r * E(t0 + (t1 - t0) * k / n)) for k in range(n + 1)], role)
def inv(z, k2=1, o=0): return o + k2 / (z - o).conjugate()
def icirc(c, r, k2=1, o=0):
    d = abs(c - o) ** 2 - r * r; return o + k2 * (c - o) / d, k2 * r / abs(d)
def tangent_ext(c1, r1, c2, r2): return abs(abs(c1 - c2) - (r1 + r2)) < 1e-7
def tangent_int(c1, r1, c2, r2): return abs(abs(c1 - c2) - abs(r1 - r2)) < 1e-7
def cc(c1, r1, c2, r2):
    d = abs(c2 - c1); a = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = sqrt(max(r1 * r1 - a * a, 0)); u = (c2 - c1) / d
    return c1 + a * u + 1j * h * u, c1 + a * u - 1j * h * u
def solve2(F, z0, n=60):
    z = complex(z0)
    for _ in range(n):
        fx, fy = F(z); h = 1e-7
        ax, ay = F(z + h); bx, by = F(z + 1j * h)
        J = [[(ax - fx) / h, (bx - fx) / h], [(ay - fy) / h, (by - fy) / h]]
        det = J[0][0] * J[1][1] - J[0][1] * J[1][0]
        dx = (fx * J[1][1] - fy * J[0][1]) / det; dy = (J[0][0] * fy - J[1][0] * fx) / det
        z -= complex(dx, dy)
    return z

# ---------- opening: a chain between two touching circles ----------
f = Fig("open", "Two circles touching internally at T, radii 1 and one half, with a chain of five circles in the space between them, shrinking as they climb",
        "Circles of radius $1$ and $\\tfrac12$ touch at $T$. A chain of circles fills the space between them, each touching both and its neighbors.",
        (-0.2, 2.2, -1.1, 1.1), width=360)
circ(f, 1, 1); circ(f, 0.5, 0.5)
for n in range(5):
    c_, r_ = icirc(0.75 + 0.5j * n, 0.25)
    assert tangent_int(c_, r_, 1, 1) and tangent_ext(c_, r_, 0.5, 0.5)
    circ(f, c_, r_, "key" if n == 0 else "key2")
names(f, ((0, "T", 180),)); keep(f)

# ---------- G3.9.1 ----------
k = 2.0
f = Fig("def", "The circle of inversion with center O and radius 2, a ray from O, and points P and Q on it with their images P' and Q'",
        "Inversion with pole $O$ and radius $k$. Each point $P$ goes to $P'$ on ray $OP$ with $OP\\cdot OP'=k^2$; the inside and outside are exchanged, and the circle stays in place.",
        (-2.4, 4.6, -2.4, 2.4), width=400)
circ(f, 0, k, "aux"); u = E(15); p_, q_ = 1.0 * u, 3.4 * u
pp, qp = inv(p_, k * k), inv(q_, k * k); assert close(abs(p_) * abs(pp), 4) and close(abs(q_) * abs(qp), 4)
seg(f, 0, 4.4 * u, "given")
names(f, ((0, "O", 180), (p_, "P", 105), (pp, "P′", 105), (q_, "Q", 105), (qp, "Q′", -75))); keep(f)

o_, p_, q_ = 0, 1.6 + 0j, 1.3 * E(55) * 1.3
k2 = 9.0; pp, qp = inv(p_, k2), inv(q_, k2)
assert close(abs(pp - qp), k2 * abs(p_ - q_) / (abs(p_) * abs(q_)))
f = Fig("dist", "Triangle OPQ and triangle OQ'P' sharing the angle at O, with P' and Q' the images of P and Q",
        "Triangles $OPQ$ and $OQ'P'$ share the angle at $O$, and $OP/OQ=OQ'/OP'$, so they are similar with $P'Q'=\\dfrac{k^2\\,PQ}{OP\\cdot OQ}$.",
        (-0.5, 6.2, -0.5, 6.0), width=380)
for a_, b_ in ((0, p_), (0, q_), (p_, q_)): seg(f, a_, b_, "key")
for a_, b_ in ((0, pp), (0, qp), (pp, qp)): seg(f, a_, b_, "key2")
names(f, ((0, "O", 200), (p_, "P", -90), (q_, "Q", 150), (pp, "P′", -60), (qp, "Q′", 90))); keep(f)

# ---------- G3.9.2 ----------
h, k2 = 2.0, 4.0
f = Fig("lineimg", "A vertical line at distance 2 from O, its image circle through O with diameter OH', and a point P of the line with its image P'",
        "A line at distance $h$ from $O$ becomes the circle on diameter $OH'$, where $OH'=k^2/h$. For each point $P$ of the line, $\\angle OP'H'=90^\\circ$.",
        (-2.4, 2.8, -2.6, 2.6), width=360)
circ(f, 0, 2, "aux"); seg(f, 2 - 2.5j, 2 + 2.5j, "given"); circ(f, 1, 1, "key")
H, Hp, Pq = 2 + 0j, inv(2 + 0j, k2), 2 + 1.6j; Pp = inv(Pq, k2)
assert close(Hp, 2) and close(abs(Pp - 1), 1)
seg(f, 0, Pq, "aux"); seg(f, Pp, Hp, "aux"); f.right(P(Pp), P(0), P(Hp))
names(f, ((0, "O", 180), (H, "H", -30), (Pq, "P", 0), (Pp, "P′", 120))); keep(f)

f = Fig("sides", "Two panels. Left: a pole outside a shaded disk and the shaded image disk. Right: a pole inside a shaded disk, and the shaded region outside the image circle",
        "Left: the pole is outside, and the shaded disk goes to the shaded disk. Right: the pole is inside, and the shaded disk goes to everything outside the image circle.",
        (-2.4, 12.6, -3.6, 3.6), width=460)
c1, r1 = 3 + 0j, 1.2; i1, j1 = icirc(c1, r1, 4)
disk(f, c1, r1, "ff"); disk(f, i1, j1, "ff2"); circ(f, c1, r1); circ(f, i1, j1, "key"); circ(f, 0, 2, "aux")
assert abs(inv(c1, 4) - i1) < j1
o2 = 9 + 0j; c2, r2 = o2 + 0.5, 1.0; i2, j2 = icirc(c2, r2, 1.5, o2)
assert abs(inv(c2, 1.5, o2) - i2) > j2
x0, x1, y0, y1 = 5.4, 12.2, -3.0, 3.0
ring = [(x1, i2.imag), (x1, y1), (x0, y1), (x0, y0), (x1, y0), (x1, i2.imag)] + [P(i2 + j2 * E(-360 * t / 120)) for t in range(121)]
f.poly(ring, "ff2"); disk(f, c2, r2, "ff"); circ(f, c2, r2); circ(f, i2, j2, "key")
names(f, ((0, "O", 180), (o2, "O", -90))); keep(f)

# ---------- G3.9.3 ----------
f = Fig("contact", "Two circles touching at O from opposite sides, and their images, two parallel lines with O between them; the strip between the lines is shaded",
        "Circles touching at the pole from opposite sides become parallel lines with the pole between them. The region outside both circles becomes the shaded strip.",
        (-2.4, 3.4, -1.8, 1.8), width=380)
f.poly([(-0.5, -1.7), (1 / 3, -1.7), (1 / 3, 1.7), (-0.5, 1.7)], "ff2")
circ(f, -1, 1); circ(f, 1.5, 1.5)
assert close(inv(-2 + 0j), -0.5) and close(inv(3 + 0j), 1 / 3)
seg(f, -0.5 - 1.7j, -0.5 + 1.7j, "key"); seg(f, 1 / 3 - 1.7j, 1 / 3 + 1.7j, "key"); circ(f, 0, 1, "aux")
names(f, ((0, "O", -60),)); keep(f)

a, b = 1.0, 0.5; s = (a + b) / 2; m = (b - a) / 2; u0 = 0.9
f = Fig("desc", "The strip between the lines y = -a and y = b, with two equal circles touching both lines and each other",
        "After inversion at the contact of $C_1$ and $C_2$: the lines $y=-a$ and $y=b$, and the images of the other two curves, equal circles of radius $s=\\tfrac{a+b}2$ touching each other.",
        (-0.8, 3.8, -1.4, 0.9), width=420)
seg(f, -0.6 - 1j * a, 3.6 - 1j * a); seg(f, -0.6 + 1j * b, 3.6 + 1j * b)
c3, c4 = u0 + 1j * m, u0 + 2 * s + 1j * m
assert tangent_ext(c3, s, c4, s) and close(c3.imag + s, b) and close(c3.imag - s, -a)
circ(f, c3, s, "key"); circ(f, c4, s, "key2"); names(f, ((0, "O", 135),)); keep(f)

# ---------- G3.9.4 ----------
f = Fig("selfmap", "Two panels. Left: O outside a circle, a secant through X and Y, and a tangent touching at T. Right: O inside a circle on a chord XY",
        "Left: $OX\\cdot OY=OT^2$, so the inversion of radius $OT$ swaps $X$ and $Y$ and fixes $T$. Right: $O$ is inside and $X$, $Y$ are on opposite rays; inversion of negative power swaps them.",
        (-4.8, 11.5, -4.6, 4.6), width=460)
c, r = 5 + 0j, 2.5; circ(f, c, r); pw = 25 - r * r; circ(f, 0, sqrt(pw), "aux")
u = E(12); cq = 5 * cos(radians(12)); dq = sqrt(cq * cq - pw); X, Y = (cq - dq) * u, (cq + dq) * u
assert close(abs(X) * abs(Y), pw) and close(abs(X - c), r) and close(abs(Y - c), r)
T = c + r * cmath.exp(1j * (pi - acos(r / 5))); assert close(abs(T) ** 2, pw)
seg(f, 0, Y * 1.08, "given"); seg(f, 0, T, "key")
names(f, ((0, "O", 180), (X, "X", 100), (Y, "Y", -60), (T, "T", 90)))
c2, r2, o2 = 9 + 0j, 2.2, 8.4 + 0.5j; circ(f, c2, r2)
w = E(70); ts = sorted([(-2 * ((o2 - c2) * w.conjugate()).real + s_ * sqrt(4 * ((o2 - c2) * w.conjugate()).real ** 2 - 4 * (abs(o2 - c2) ** 2 - r2 * r2))) / 2 for s_ in (-1, 1)])
X2, Y2 = o2 + ts[0] * w, o2 + ts[1] * w; assert close(abs(X2 - c2), r2) and close(abs(Y2 - o2) * abs(X2 - o2), r2 * r2 - abs(o2 - c2) ** 2)
seg(f, X2, Y2, "key"); names(f, ((o2, "O", 0), (X2, "X", -90), (Y2, "Y", 90))); keep(f)

# ---------- G3.9.5 ----------
k = 2.0; C0 = 3.2 + 0j; r = sqrt(abs(C0) ** 2 - k * k)
X, _ = cc(0, k, C0, r); assert close((X * (X - C0).conjugate()).real, 0)
f = Fig("orth", "The circle of inversion centered at O and a circle with center C crossing it at X, with radii OX and CX perpendicular",
        "The circles cross at right angles exactly when the radii $OX$ and $CX$ are perpendicular, that is when $OC^2=k^2+r^2$.",
        (-2.4, 5.8, -2.8, 2.8), width=380)
circ(f, 0, k, "key"); circ(f, C0, r, "key2"); seg(f, 0, X, "aux"); seg(f, C0, X, "aux"); seg(f, 0, C0, "aux"); f.right(P(X), P(0), P(C0))
names(f, ((0, "O", 180), (C0, "C", -60), (X, "X", 90))); keep(f)

A = 0j; cen = 2 + 0j; R = 2.0
B, Cq, D = cen + R * E(120), cen + R * E(10), cen + R * E(-110)
k2 = 9.0; Bp, Cp, Dp = inv(B, k2), inv(Cq, k2), inv(D, k2)
assert abs(abs(Bp - Cp) + abs(Cp - Dp) - abs(Bp - Dp)) < 1e-9
f = Fig("ptol", "A circle through A, B, C, D with C on the arc BD away from A, and the images B', C', D' on one line under inversion at A",
        "Inversion at $A$ sends the circle through $A$ to a line. $C$ is on the arc $BD$ that misses $A$, so $C'$ lies between $B'$ and $D'$.",
        (-0.5, 5.6, -4.2, 4.2), width=360)
circ(f, cen, R); seg(f, Bp + (Bp - Dp) * 0.08, Dp + (Dp - Bp) * 0.08, "key")
for z in (B, Cq, D): seg(f, 0, inv(z, k2), "aux")
names(f, ((A, "A", 180), (B, "B", 150), (Cq, "C", -20), (D, "D", -150), (Bp, "B′", 60), (Cp, "C′", 0), (Dp, "D′", -60))); keep(f)

# ---------- items: §1 ----------
Q = 12 + 0j; c1, r1 = 9j, 9.0; c2, r2 = -5j, 5.0
def chord(c, r, Q, s_tot, sign):
    v = (c - Q) / abs(c - Q); u = v * cmath.exp(1j * sign * acos(s_tot / 2 / abs(c - Q)))
    b_ = 2 * ((Q - c) * u.conjugate()).real; cst = abs(Q - c) ** 2 - r * r
    t1 = (-b_ - sqrt(b_ * b_ - 4 * cst)) / 2; t2 = (-b_ + sqrt(b_ * b_ - 4 * cst)) / 2
    return Q + t1 * u, Q + t2 * u
A_, B_ = chord(c1, r1, Q, 26, 1); C_, D_ = chord(c2, r2, Q, 25, -1)
assert close(abs(A_ - Q), 8) and close(abs(B_ - Q), 18) and close(abs(C_ - Q), 9) and close(abs(D_ - Q), 16)
assert close(abs(A_ - D_) / abs(B_ - C_), 8 / 9)
f = Fig("hmmt11", "Two circles tangent to line l at P on opposite sides, a point Q on l with two secants: one through A and B, the other through C and D, and segments AD and BC",
        "$Q$ has power $144$ with respect to both circles, so inversion at $Q$ with radius $12$ swaps $A$ with $B$ and $C$ with $D$, and sends segment $AD$ to segment $BC$.",
        (-10, 25, -13, 19), width=380)
circ(f, c1, r1); circ(f, c2, r2); seg(f, -10, 15); seg(f, Q, B_); seg(f, Q, D_)
seg(f, A_, D_, "key"); seg(f, B_, C_, "key2"); circ(f, Q, 12, "aux")
names(f, ((0, "P", 135), (Q, "Q", -45), (A_, "A", 60), (B_, "B", 150), (C_, "C", -60), (D_, "D", -150))); keep(f)

f = Fig("ray", "The circle of radius 5 centered at the origin O and the point P = (6, 8) outside it",
        "The circle of inversion has radius $5$; $P=(6,8)$.", (-5.8, 8.6, -5.8, 9.4), width=300)
circ(f, 0, 5, "aux"); seg(f, 0, 6 + 8j); names(f, ((0, "O", 225), (6 + 8j, "P", 45))); keep(f)

p_, q_ = 4 + 0j, 6 * E(60)
f = Fig("tri", "Points P and Q at distances 4 and 6 from O with a 60 degree angle at O, and the circle of inversion of radius 6",
        "$OP=4$, $OQ=6$, $\\angle POQ=60^\\circ$; the circle of inversion has radius $6$, so $Q$ is on it.", (-6.6, 6.6, -6.6, 6.6), width=320)
circ(f, 0, 6, "aux"); seg(f, 0, p_); seg(f, 0, q_); seg(f, p_, q_, "key"); f.angle(P(0), P(p_), P(q_), role="key")
assert close(abs(q_), 6)
names(f, ((0, "O", 225), (p_, "P", -60), (q_, "Q", 60))); keep(f)

f = Fig("opp", "A segment PQ through O with OP = 2 and OQ = 3, and the circle of inversion of radius 6",
        "$O$ is on segment $PQ$ with $OP=2$ and $OQ=3$; the circle of inversion has radius $6$.", (-6.6, 6.6, -6.6, 6.6), width=300)
circ(f, 0, 6, "aux"); seg(f, -2, 3, "key"); names(f, ((0, "O", 90), (-2, "P", 90), (3, "Q", 90)))
f.length(P(-2), P(0), "2", side=-1); f.length(P(0), P(3), "3", side=-1); keep(f)

# ---------- items: §2 ----------
hexr = 1 / sqrt(3); hv = [hexr * E(30 + 60 * j) for j in range(6)]
assert close(abs((hv[0] + hv[5]) / 2), 0.5)
bd = []
for j in range(6):
    c_ = E(60 * j); bd += [P(c_ + E(60 * j - 60 + 120 * t / 40)) for t in range(41)]
    assert close(abs(c_ + E(60 * j - 60)), sqrt(3)) and close(abs(c_ + E(60 * j + 60)), sqrt(3))
f = Fig("aime08", "The small hexagon whose sides are at distance one half from 0, and the shaded union of six unit disks centered at the sixth roots of unity",
        "Under $z\\mapsto1/z$ the outside of the small hexagon becomes the union of six unit disks centered at the sixth roots of unity. It is a hexagon of circumradius $\\sqrt3$ plus six caps.",
        (-2.2, 2.2, -2.2, 2.2), width=340)
f.poly(bd, "ff")
for j in range(6): circ(f, E(60 * j), 1, "aux"); seg(f, hv[j], hv[(j + 1) % 6], "key")
for j in range(6): seg(f, sqrt(3) * E(30 + 60 * j), sqrt(3) * E(90 + 60 * j), "key2")
names(f, ((0, "", 0),)); keep(f)

X = 1.6 + 0.8j; Xp = inv(X)
assert close(abs(X - 1), 1) and close(abs(X - 2j), 2) and close(Xp, 0.5 + 0.25j)
f = Fig("pilot", "The circles x^2+y^2=2x and x^2+y^2=4y through O and X, the unit circle, and the image lines x = 1/2 and y = 1/4 meeting at X'",
        "Inversion in the unit circle sends the two circles to the lines $x=\\tfrac12$ and $y=\\tfrac14$, which meet at $X'$ on ray $OX$.",
        (-2.4, 2.6, -1.4, 4.4), width=380)
circ(f, 1, 1); circ(f, 2j, 2); circ(f, 0, 1, "aux"); seg(f, 0.5 - 1.2j, 0.5 + 4.2j, "key"); seg(f, -1.2 + 0.25j, 2.4 + 0.25j, "key")
seg(f, 0, X, "key2"); names(f, ((0, "O", 225), (X, "X", 30), (Xp, "X′", -40))); keep(f)

f = Fig("circimg", "The circle of inversion of radius 2 centered at the origin O, and the circle with center (3, 4) and radius 1",
        "The circle of inversion has radius $2$; the other circle has center $(3,4)$ and radius $1$.", (-2.4, 4.4, -2.4, 5.4), width=280)
circ(f, 0, 2, "aux"); circ(f, 3 + 4j, 1); names(f, ((0, "O", 225), (3 + 4j, "", 0))); keep(f)

f = Fig("lineimgp", "The circle of inversion of radius 2 centered at O and the vertical line x = 4",
        "The circle of inversion has radius $2$; the line is $x=4$.", (-2.4, 4.6, -2.6, 2.6), width=280)
circ(f, 0, 2, "aux"); seg(f, 4 - 2.5j, 4 + 2.5j); names(f, ((0, "O", 180),)); f.length((0, -2.4), (4, -2.4), "4", side=-1); keep(f)

f = Fig("inside", "The shaded disk |z - 1| at most 3, which contains 0, and the circle of inversion of radius 4 centered at 0",
        "$D$ is the shaded disk $|z-1|\\le3$, which contains the pole $0$; the circle of inversion has radius $4$.", (-4.4, 4.4, -4.4, 4.4), width=300)
disk(f, 1, 3); circ(f, 1, 3); circ(f, 0, 4, "aux"); names(f, ((0, "O", 225),)); keep(f)

X = 0j
Xt = 24 / 5 * (inv(1 / 6 + 1j / 8) / abs(inv(1 / 6 + 1j / 8)))
assert close(abs(Xt - 3), 3) and close(abs(Xt - 4j), 4)
f = Fig("twocirc", "The circles x^2+y^2=6x and x^2+y^2=8y meeting at O and X", "The circles $x^2+y^2=6x$ and $x^2+y^2=8y$ meet at $O$ and $X$.",
        (-4.4, 6.4, -4.4, 8.4), width=300)
circ(f, 3, 3); circ(f, 4j, 4); seg(f, 0, Xt, "aux"); names(f, ((0, "O", 225), (Xt, "X", 30))); keep(f)

# ---------- items: §3 ----------
f = Fig("mmaths", "Left: C1 and C2 touching at T with omega_0 to omega_3 between them. Right, after inversion at T: the strip between x = 1/2 and x = 1 with a stack of equal circles",
        "Left: the chain between $C_1$ and $C_2$. Right: its image, a stack of circles of radius $\\tfrac14$ in the strip $\\tfrac12<x<1$, with $\\omega_n'$ centered at $\\left(\\tfrac34,\\tfrac n2\\right)$.",
        (-0.3, 4.6, -1.2, 2.2), width=420)
circ(f, 1, 1); circ(f, 0.5, 0.5); off = 2.6
seg(f, off + 0.5 - 0.6j, off + 0.5 + 2.1j); seg(f, off + 1 - 0.6j, off + 1 + 2.1j)
for n in range(4):
    c_, r_ = icirc(0.75 + 0.5j * n, 0.25); assert close(r_, 1 / (n * n + 2))
    circ(f, c_, r_, "key"); circ(f, off + 0.75 + 0.5j * n, 0.25, "key2")
names(f, ((0, "T", 180),)); keep(f)

ys = sqrt(25 * 25 - 49); rr = 18 / 13
def Fd(z): return (abs(z - (-7)) - (7 + rr), abs(z - ys * 1j) - (18 + rr))
z4 = solve2(Fd, 3j); assert close(abs(z4 - 7), 7 + rr) and close(z4.real, 0)
f = Fig("duke", "Two circles of radius 7 side by side, a circle of radius 18 resting on both, and the small circle of radius 18/13 in the gap",
        "The circle in the gap has curvature $\\tfrac{43+48}{126}=\\tfrac{13}{18}$.", (-19, 19, -8, 43), width=280)
circ(f, -7, 7); circ(f, 7, 7); circ(f, ys * 1j, 18); circ(f, z4, rr, "key"); keep(f)

rr = 12 / 13
def Fl(z): return (abs(z) - (4 - rr), abs(z + 3) - (1 + rr))
z5 = solve2(Fl, 2j); assert close(abs(z5 - 1), 3 + rr)
f = Fig("lehigh99", "A circle of radius 4 containing circles of radii 1 and 3 along a diameter, and two circles of radius 12/13 in the gaps above and below",
        "The circles of radii $1$ and $3$ fill a diameter, and the double root $k=\\tfrac{13}{12}$ gives the two mirror-image circles in the gaps.", (-4.4, 4.4, -4.4, 4.4), width=300)
circ(f, 0, 4); circ(f, -3, 1); circ(f, 1, 3); circ(f, z5, rr, "key"); circ(f, z5.conjugate(), rr, "key"); keep(f)

f = Fig("pappus", "Circles Gamma of radius 3 and gamma of radius 1 touching at T, and a chain omega_0, omega_1, omega_2 between them",
        "$\\Gamma$ and $\\gamma$ touch at $T$; $\\omega_0$ is centered on the line of centers, and $\\omega_1$, $\\omega_2$ continue the chain.",
        (-0.4, 6.4, -3.4, 3.4), width=320)
circ(f, 3, 3); circ(f, 1, 1); seg(f, -0.2, 6.2, "aux")
for n in range(3):
    c_, r_ = icirc(1 / 3 + 1j * n / 3, 1 / 6); assert close(r_, 6 / (4 * n * n + 3)) and tangent_int(c_, r_, 3, 3)
    circ(f, c_, r_, "key" if n == 2 else "given")
names(f, ((0, "T", 180),)); f.tag(P(3 + 3 * E(-45)), "Γ", at=-45); f.tag(P(1 + E(-100)), "γ", at=-100); keep(f)

# ---------- items: §4 ----------
B, C = 0j, 15 + 0j; A = 5.2 + 33.6j; assert close(abs(A - B), 34) and close(abs(A - C), 35)
D = 5.2 + 0j; X = foot(P(D), P(A), P(B)); Y = foot(P(D), P(A), P(C)); X, Y = complex(*X), complex(*Y)
assert close(abs(X - A) * 34, abs(D - A) ** 2) and close(abs(Y - A) * 35, abs(D - A) ** 2)
O = complex(*circum(P(A), P(B), P(C))); Rr = abs(O - A)
u = (Y - X) / abs(Y - X); bb = 2 * ((X - O) * u.conjugate()).real; ct = abs(X - O) ** 2 - Rr * Rr
Z = X + (-bb + sqrt(bb * bb - 4 * ct)) / 2 * u; assert close(abs(Z - A), 33.6)
f = Fig("pumac20", "Triangle ABC with the altitude AD, the circle on diameter AD meeting AB at X and AC at Y, the circumcircle, and ray XY meeting it at Z",
        "$\\Gamma$ is the circle on diameter $AD$. Inversion at $A$ with radius $AD$ swaps $X$ with $B$ and $Y$ with $C$, so it swaps line $XY$ with the circumcircle and fixes $Z$.",
        (-16, 26, -5, 38), width=380)
for a_, b_ in ((A, B), (B, C), (C, A)): seg(f, a_, b_)
seg(f, A, D, "aux"); circ(f, (A + D) / 2, 16.8, "key"); circ(f, O, Rr); seg(f, X, Z, "key2"); seg(f, A, Z, "aux")
names(f, ((A, "A", 90), (B, "B", 200), (C, "C", -30), (D, "D", -90), (X, "X", 180), (Y, "Y", 0), (Z, "Z", 0))); keep(f)

u = E(math.degrees(acos(0.65))); B_, C_ = 4 * u, 9 * u; assert close(abs(B_ - 10), 8) and close(abs(C_ - 10), 8)
f = Fig("swap", "A point A at distance 10 from the center of a circle of radius 8, and a line through A meeting the circle at B and C",
        "$A$ is $10$ from the center of a circle of radius $8$; a line through $A$ meets it at $B$ and $C$ with $AB=4$.", (-1, 18.8, -8.8, 8.8), width=320)
circ(f, 10, 8); seg(f, 0, C_ * 1.08); seg(f, 0, 10, "aux"); f.length(P(0), P(10), "10", side=-1)
names(f, ((0, "A", 180), (B_, "B", 120), (C_, "C", 120))); keep(f)

f = Fig("negpow", "A circle of radius 5, a point O at distance 3 from its center, and the chord through O split into pieces of lengths 2 and 8",
        "$O$ is $3$ from the center of a circle of radius $5$; a chord through $O$ has one piece of length $2$.", (-5.6, 5.6, -5.6, 5.6), width=280)
circ(f, 0, 5); seg(f, -5, 5, "key"); names(f, ((3, "O", 90), (0, "", 0))); f.length((3, 0), (5, 0), "2", side=-1); keep(f)

X, Y = cc(4 + 4j, 4, 9 + 9j, 9); assert close(abs(X), 6) and close(abs(Y), 6)
f = Fig("angle", "A right angle with vertex A, a circle touching both sides at distance 4 and another touching both at distance 9, meeting at X and Y",
        "One circle touches the sides at distance $4$ from $A$, the other at distance $9$; they meet at $X$ and $Y$.", (-1, 19, -1, 19), width=320)
seg(f, 0, 19); seg(f, 0, 19j); f.right((0, 0), (1, 0), (0, 1)); circ(f, 4 + 4j, 4); circ(f, 9 + 9j, 9)
names(f, ((0, "A", 225), (X, "X", -30), (Y, "Y", 120))); keep(f)

# ---------- items: §5 ----------
s4 = 23 / 520; c4 = -3 / 520 + 1j / (4 * sqrt(2))
assert close(c4.real - s4, -1 / 20) and close(c4.real + s4, 1 / 26)
assert close(1 / ((abs(c4) ** 2 - s4 * s4) / s4), 92 / 61) or close(s4 / (abs(c4) ** 2 - s4 * s4), 92 / 61)
f = Fig("hmmt14", "After inversion at P: the vertical lines x = -1/20 and x = 1/26, the horizontal line y = 1/(4 sqrt 2), and the image of omega_4 touching both vertical lines with its center on the horizontal line",
        "After inversion at $P$ with radius $1$: $\\omega_1'$ and $\\omega_2'$ are vertical lines, $\\omega_3'$ is horizontal, and $\\omega_4'$ sits between the vertical lines with its center on $\\omega_3'$.",
        (-0.09, 0.08, -0.03, 0.24), width=320)
for x_ in (-1 / 20, 1 / 26): seg(f, x_ - 0.02j, x_ + 0.23j)
seg(f, -0.08 + c4.imag * 1j, 0.07 + c4.imag * 1j, "key2"); circ(f, c4, s4, "key")
names(f, ((0, "P", -90),)); keep(f)

ap = (sqrt(21) + 1) / 2; pc = (sqrt(21) - 1) / 2; assert close(ap * pc, 5)
O = 0j; Rc = 4 / sqrt(3); B = Rc * E(90); A = Rc * E(210); C = Rc * E(330)
ang = 2 * math.degrees(math.asin(ap / (2 * Rc))); Pp = Rc * E(210 + ang)
assert close(abs(Pp - A), ap) and close(abs(Pp - C), pc) and close(abs(Pp - B), sqrt(21))
Pi = inv(Pp, 16, B); assert abs(abs(A - Pi) + abs(Pi - C) - 4) < 1e-9
f = Fig("lehigh19", "Equilateral triangle ABC in its circle, P on the minor arc AC, and P' on segment AC, the image of P under inversion at B with radius 4",
        "Inversion at $B$ with radius $4$ fixes $A$ and $C$ and sends the circle to line $AC$, so $P'$ lies on segment $AC$.", (-4.4, 4.4, -2.8, 6.6), width=320)
circ(f, O, Rc); seg(f, A, B); seg(f, B, C); seg(f, C, A, "key"); seg(f, B, Pp, "key2"); circ(f, B, 4, "aux")
names(f, ((A, "A", 200), (B, "B", 60), (C, "C", -20), (Pp, "P", -90), (Pi, "P′", 45))); keep(f)

rB = 4.0; AB = sqrt(65); tA = math.atan(8 / 17); AC = 40 / (AB * sin(tA)); rC = sqrt(AC * AC - 121)
A = 0j; B = AB + 0j; C = AC * cmath.exp(1j * tA)
assert close(abs(B - C) ** 2, rB * rB + rC * rC) and close(0.5 * AB * AC * sin(tA), 20)
TB = B + rB * cmath.exp(1j * (pi - acos(rB / AB))); TC = C + rC * cmath.exp(1j * (cmath.phase(-C) + acos(rC / AC)))
assert close(abs(TB), 7) and close(abs(TC), 11)
f = Fig("cmimc17", "Triangle ABC, the orthogonal circles centered at B and C, and the tangent segments from A of lengths 7 and 11",
        "$AB^2=7^2+r_B^2$, $AC^2=11^2+r_C^2$ and, since the circles are orthogonal, $BC^2=r_B^2+r_C^2$.", (-1, 15, -4.6, 9.2), width=320)
for a_, b_ in ((A, B), (B, C), (C, A)): seg(f, a_, b_)
circ(f, B, rB, "key"); circ(f, C, rC, "key2"); seg(f, A, TB, "aux"); seg(f, A, TC, "aux")
names(f, ((A, "A", 200), (B, "B", -60), (C, "C", 60))); keep(f)

a_ = 1.0; Pq = 1.5 + sqrt(3) / 2 * 1j; assert close(abs(Pq), sqrt(3)) and close(abs(Pq - 2), 1)
f = Fig("pumac22a1", "Circle Gamma centered at O with radius a times root 3, circle Omega centered at M = (2a, 0) with radius a through A = (3a, 0), crossing Gamma at right angles at P",
        "With $a=2022$: $\\Omega$ has center $M=(2a,0)$ and radius $a$. Triangle $OPM$ has a right angle at $P$ and $\\angle OMP=60^\\circ$, so arc $PA$ is $120^\\circ$.",
        (-2.0, 3.4, -2.0, 2.0), width=320)
circ(f, 0, sqrt(3)); circ(f, 2, 1, "key"); seg(f, 0, Pq, "aux"); seg(f, 2, Pq, "aux"); seg(f, 0, 3, "aux"); f.right(P(Pq), P(0), P(2))
names(f, ((0, "O", 180), (2, "M", -90), (3, "A", 0), (Pq, "P", 90))); keep(f)

Rh = 1 / (2 * sin(pi / 7)); V = [Rh * E(90 + 360 * j / 7) for j in range(7)]
b_, c_ = abs(V[0] - V[2]), abs(V[0] - V[3]); assert close(b_ * c_, b_ + c_)
f = Fig("heptagon", "A regular heptagon ABCDEFG with the diagonals AC and AD drawn from A",
        "A regular heptagon of side $1$, with diagonals $AC$ and $AD$.", (-1.4, 1.4, -1.4, 1.4), width=280)
for j in range(7): seg(f, V[j], V[(j + 1) % 7])
seg(f, V[0], V[2], "key"); seg(f, V[0], V[3], "key2")
names(f, tuple((V[j], "ABCDEFG"[j], 90 + 360 * j / 7) for j in range(7))); keep(f)

# ---------- items: §6 ----------
B = 0j; A = -32 + 0j; C = -20 + 0j; cw = -26 + 8 * sqrt(6) * 1j
assert tangent_ext(cw, 6, -16, 16)
oc, orr = icirc(cw, 6, 640); assert close(orr, 15 / 4) and close(oc, -65 / 4 + 5 * sqrt(6) * 1j)
f = Fig("umd26", "The image picture: the circle on AB, the lines x = -20 and x = -32, the admissible image circle above, the rejected circle on AC dashed, and the original omega",
        "Inversion at $B$ with $k^2=640$ swaps $\\ell$ and the circle on $AB$, and sends the circle on $CB$ to the line $x=-32$. The image of $\\omega$ has radius $6$; the dashed circle on $AC$ is rejected.",
        (-34, 1, -17, 28), width=340)
circ(f, -16, 16); circ(f, -10, 10); seg(f, -20 - 16j, -20 + 27j, "given"); seg(f, -32 - 16j, -32 + 27j, "given")
circ(f, cw, 6, "key"); circ(f, -26, 6, "aux"); circ(f, oc, orr, "key2")
names(f, ((A, "A", -135), (B, "B", -45), (C, "C", -45))); f.tag((-20, 26), "ℓ", at=0); keep(f)

c_, r_ = icirc(5 / 16 + 3j / 16, 3 / 16); assert close(r_, 48 / 25) and close(c_, 16 / 5 + 48j / 25) and tangent_int(c_, r_, 4, 4)
f = Fig("arb", "Left: circles Gamma of radius 4 and gamma of radius 1 touching at T, the line of centers, and omega touching all three. Right: the image, enlarged 16 times, two vertical lines and a circle touching both and the axis",
        "Left: $\\omega$ touches $\\Gamma$, $\\gamma$ and the line of centers. Right, enlarged $16$ times: the images $x=\\tfrac18$ and $x=\\tfrac12$ and the image of $\\omega$, of radius $\\tfrac3{16}$ with center $\\left(\\tfrac5{16},\\tfrac3{16}\\right)$.",
        (-0.4, 18.4, -4.4, 6.4), width=440)
circ(f, 4, 4); circ(f, 1, 1); seg(f, -0.2, 8.2, "aux"); circ(f, c_, r_, "key")
o2 = 10 + 0j; seg(f, o2, o2 + 8.2, "aux"); seg(f, o2 + 2 - 0.5j, o2 + 2 + 4.2j); seg(f, o2 + 8 - 0.5j, o2 + 8 + 4.2j); circ(f, o2 + 5 + 3j, 3, "key2")
names(f, ((0, "T", 180), (o2, "T", 180))); keep(f)

c_, r_ = icirc(1 / 3 + 1j / 6, 1 / 6); assert close(r_, 1.5)
f = Fig("ret1", "Circles of radii 3 and 1 touching internally, the line through their centers, and a circle touching both and the line",
        "Circles of radii $3$ and $1$ touch internally; the third circle touches both and the line of centers.", (-0.4, 6.4, -3.4, 3.4), width=300)
circ(f, 3, 3); circ(f, 1, 1); seg(f, -0.2, 6.2, "aux"); circ(f, c_, r_, "key"); keep(f)

c2_, r2_ = icirc(5 / 16 + 9j / 16, 3 / 16); assert close(r2_, 48 / 97)
c1_, r1_ = icirc(5 / 16 + 3j / 16, 3 / 16); assert tangent_ext(c1_, r1_, c2_, r2_)
f = Fig("ret2", "Circles Gamma and gamma touching at T, omega touching both and the line of centers, and omega_2 resting on omega",
        "$\\Gamma$ and $\\gamma$ have radii $4$ and $1$; $\\omega$ touches both and the line of centers, and $\\omega_2$ touches $\\Gamma$, $\\gamma$ and $\\omega$.", (-0.4, 8.4, -4.4, 4.4), width=320)
circ(f, 4, 4); circ(f, 1, 1); seg(f, -0.2, 8.2, "aux"); circ(f, c1_, r1_); circ(f, c2_, r2_, "key"); names(f, ((0, "T", 180),)); keep(f)

# ---------- review ----------
Qd = 5 * E(120); assert close(abs(Qd - 3), 7)
f = Fig("rdist", "Triangle OPQ with OP = 3, OQ = 5 and PQ = 7", "$OP=3$, $OQ=5$, $PQ=7$.", (-3.2, 3.6, -0.8, 5.0), width=280)
seg(f, 0, 3); seg(f, 0, Qd); seg(f, 3, Qd); names(f, ((0, "O", -90), (3, "P", -30), (Qd, "Q", 150)))
f.length((0, 0), (3, 0), "3", side=-1); f.length(P(0), P(Qd), "5", side=-1); f.length(P(3), P(Qd), "7", side=1); keep(f)

f = Fig("rline", "The circle of inversion of radius 6 centered at the pole O and a line at distance 3 from O",
        "The circle of inversion has radius $6$; the line is $3$ from the pole.", (-6.6, 6.6, -6.6, 6.6), width=280)
circ(f, 0, 6, "aux"); seg(f, 3 - 6.4j, 3 + 6.4j); seg(f, 0, 3, "aux"); f.length((0, 0), (3, 0), "3", side=1); names(f, ((0, "O", 180),)); keep(f)

f = Fig("rcirc", "The circle of inversion of radius 4 centered at the origin O and the circle with center (0, 6) and radius 2",
        "The circle of inversion has radius $4$; the other circle has center $(0,6)$ and radius $2$.", (-4.6, 4.6, -4.6, 8.6), width=260)
circ(f, 0, 4, "aux"); circ(f, 6j, 2); names(f, ((0, "O", 225), (6j, "", 0))); keep(f)

ca, cb_, cc_ = -3 + 0j, 3 + 0j, 4j; co = 0j
assert tangent_int(co, 6, ca, 3) and tangent_int(co, 6, cb_, 3) and tangent_int(co, 6, cc_, 2) and tangent_ext(ca, 3, cc_, 2)
f = Fig("router", "Two circles of radius 3 and one of radius 2 touching each other externally, and the circle of radius 6 that encloses and touches all three",
        "The two circles of radius $3$ touch at the center of the enclosing circle, and the center of the circle of radius $2$ is $4$ above it. The enclosing circle has signed curvature $-\\tfrac16$.", (-6.4, 6.4, -6.4, 6.4), width=300)
circ(f, ca, 3); circ(f, cb_, 3); circ(f, cc_, 2); circ(f, co, 6, "key"); keep(f)

X, Y = cc(0, 5, 13, 12); assert close(abs(X - Y), 120 / 13)
f = Fig("rorth", "Orthogonal circles of radii 5 and 12 and their common chord", "Orthogonal circles of radii $5$ and $12$.", (-5.6, 25.6, -12.6, 12.6), width=340)
circ(f, 0, 5); circ(f, 13, 12); seg(f, X, Y, "key"); seg(f, 0, X, "aux"); seg(f, 13, X, "aux"); f.right(P(X), P(0), P(13)); keep(f)

V5 = [E(90 + 72 * j) for j in range(5)]
f = Fig("rpent", "A regular pentagon ABCDE with one diagonal AC", "A regular pentagon with side $1$ and diagonal $AC$.", (-1.3, 1.3, -1.2, 1.3), width=260)
for j in range(5): seg(f, V5[j], V5[(j + 1) % 5])
seg(f, V5[0], V5[2], "key"); names(f, tuple((V5[j], "ABCDE"[j], 90 + 72 * j) for j in range(5))); keep(f)

cs = [2 / sqrt(3) * E(90 + 120 * j) for j in range(3)]; ri = 2 / sqrt(3) - 1
assert all(tangent_ext(cs[j], 1, cs[(j + 1) % 3], 1) and tangent_ext(cs[j], 1, 0, ri) for j in range(3))
f = Fig("runit3", "Three unit circles touching each other, with a small circle in the gap between them", "Three circles of radius $1$ touch each other; a small circle sits in the gap.",
        (-2.4, 2.4, -2.2, 2.4), width=260)
for z in cs: circ(f, z, 1)
circ(f, 0, ri, "key"); keep(f)

# ---------- challenge ----------
ds = (12.0, 16.0, 14.0, 11.0)
def tot(r): return sum(acos(r / d) for d in ds) - pi
lo, hi = 1.0, 10.9
for _ in range(80):
    mid = (lo + hi) / 2
    if tot(mid) > 0: lo = mid
    else: hi = mid
rI = lo; th = [0.0]
for d in ds: th.append(th[-1] + 2 * acos(rI / d))
tp = [rI * E(math.degrees(t)) for t in th[:4]]                      # W, X, Y, Z
V4 = [ds[j] * E(math.degrees(th[j] + acos(rI / ds[j]))) for j in range(4)]   # A, B, C, D
Vp = [inv(v, rI * rI) for v in V4]
assert all(close(abs(Vp[j] - (tp[j] + tp[(j + 1) % 4]) / 2), 0, 1e-6) for j in range(4))
K = (Vp[0] + Vp[2]) / 2; assert close(K, (Vp[1] + Vp[3]) / 2, 1e-6)
M_, N_ = (V4[0] + V4[2]) / 2, (V4[1] + V4[3]) / 2; assert close(abs(M_) / abs(N_), 21 / 22, 1e-6)
f = Fig("hmmt17", "Quadrilateral ABCD around a circle centered at I, the touch points, and the images A', B', C', D' forming a parallelogram whose diagonals meet at K",
        "Inversion in $\\omega$ sends each vertex to the midpoint of its chord of contact, so $A'B'C'D'$ is the Varignon parallelogram of the touch points, with center $K$.",
        (-15, 15, -15, 15), width=360)
for j in range(4): seg(f, V4[j], V4[(j + 1) % 4]); seg(f, Vp[j], Vp[(j + 1) % 4], "key2")
circ(f, 0, rI); seg(f, Vp[0], Vp[2], "aux"); seg(f, Vp[1], Vp[3], "aux")
names(f, ((0, "I", -90),) + tuple((V4[j], "ABCD"[j], math.degrees(cmath.phase(V4[j]))) for j in range(4)) + ((K, "K", 90),)); keep(f)

ka = 1 / 341; S = 1 / 98; sb = S - ka; q = S * S / 2 - ka * ka; pr = (sb * sb - q) / 2
kb = (sb + sqrt(sb * sb - 4 * pr)) / 2; kc = sb - kb
ra_, rb_, rc_ = 1 / ka, 1 / kb, 1 / kc
xc = 0.0; xb = 2 * sqrt(rc_ * rb_); xa = xb + 2 * sqrt(rb_ * ra_)
assert rb_ < ra_ < rc_ and close(xa - xc, 2 * sqrt(ra_ * rc_), 1e-6)
Ac, Bc, Cc = complex(xa, ra_), complex(xb, rb_), complex(xc, rc_)
def F49(z): return (abs(z - Ac) - (ra_ + 49), abs(z - Bc) - (rb_ + 49))
def F49(z): return (abs(z - Ac) - (ra_ + 49), abs(z - Cc) - (rc_ + 49))
z49 = solve2(F49, complex(xb, 2 * rb_ + 49)); assert close(abs(z49 - Bc), rb_ + 49, 1e-5)
T = (ka * Ac + kb * Bc + kc * Cc) / (ka + kb + kc); assert close(T.imag, 294, 1e-6)
f = Fig("hmmt20", "Three circles resting on the line l and touching each other, the small circle of radius 49 in their gap, and the point T at height 294 above l",
        "The line $\\ell$ and the circle of radius $49$ are the two curves touching all three circles. $T$ is the weighted average of the centers with weights the curvatures.",
        (xb - 520, xa + ra_ + 40, -40, 2 * ra_ + 40), width=420, crop=True)
seg(f, complex(xb - 500, 0), complex(xa + ra_ + 30, 0)); circ(f, Ac, ra_); circ(f, Bc, rb_); circ(f, Cc, rc_); circ(f, z49, 49, "key")
seg(f, T, complex(T.real, 0), "key2")
names(f, ((Ac, "A", 90), (Bc, "B", 90), (T, "T", 0))); f.tag((xa + ra_ + 20, 0), "ℓ", at=-60); keep(f)

Rg, rg = 4.0, 1.5
f = Fig("hpappus", "Circles Gamma and gamma touching at T, a chain omega_0 to omega_3 between them starting on the line of centers, and the height h of the center of omega_3",
        "The chain starts with $\\omega_0$ centered on the line of centers; $\\omega_3$ has radius $r$ and its center is at height $h$.", (-0.4, 8.4, -4.4, 4.6), width=340)
circ(f, Rg, Rg, "given"); circ(f, rg, rg, "given"); seg(f, -0.2, 8.2, "aux")
x1, x2 = 1 / (2 * Rg), 1 / (2 * rg); sI = (x2 - x1) / 2; xm = (x1 + x2) / 2
for n in range(4):
    c_, r_ = icirc(xm + 2j * n * sI, sI)
    if n == 3: assert close(c_.imag, 6 * r_); c3_, r3_ = c_, r_
    circ(f, c_, r_, "key" if n == 3 else "given")
seg(f, c3_, complex(c3_.real, 0), "key2"); names(f, ((0, "T", 180),)); keep(f)

p0 = 3 / sqrt(13); k2s = 36 / 13
gc, gr = icirc(0j, 3, k2s, p0); Gc, Gr = icirc(0j, 1, k2s, p0)
assert close(gr, 1) and close(Gr, 9) and close(abs(gc - Gc), 2 * sqrt(13))
f = Fig("steiner", "A circle of radius 9, a circle of radius 1 inside it off center, and a closed chain of six circles between them",
        "$\\gamma$ (radius $1$) inside $\\Gamma$ (radius $9$), with a closed chain of six circles.", (-10, 26, -12, 12), width=340)
sh = -Gc; circ(f, Gc + sh, 9); circ(f, gc + sh, 1)
for j in range(6):
    c_, r_ = icirc(2 * E(60 * j + 15), 1, k2s, p0); circ(f, c_ + sh, r_, "key")
    assert tangent_int(c_, r_, Gc, 9) and tangent_ext(c_, r_, gc, 1)
keep(f)

A = 0j; cA = 1 / 7; tA = acos(cA); u_ = E(math.degrees(tA) / 2)
O1 = 5 * sqrt(7) * u_; O2 = 7 * sqrt(7) * u_
X, Y = cc(O1, 5 * sqrt(3), O2, 7 * sqrt(3)); assert close(abs(X), sqrt(140)) and close(abs(Y), sqrt(140))
B = 10 + 0j; C = 14 * E(math.degrees(tA)); assert close(abs(B - C), 16) and close(abs(O1 - B), 5 * sqrt(3))
f = Fig("pumac22", "Triangle ABC with circle omega_1 touching the rays at B and circle omega_2 touching them at C, meeting at X and Y, and the circle of radius root 140 centered at A",
        "Inversion at $A$ with radius $\\sqrt{140}$ swaps $\\omega_1$ and $\\omega_2$ and fixes $X$ and $Y$, so $AX=AY=\\sqrt{140}$.", (-12.4, 28.5, -12.4, 26.5), width=380)
seg(f, 0, 25); seg(f, 0, 25 * E(math.degrees(tA))); seg(f, B, C)
circ(f, O1, 5 * sqrt(3), "key"); circ(f, O2, 7 * sqrt(3), "key2"); circ(f, 0, sqrt(140), "aux"); seg(f, X, Y)
names(f, ((A, "A", 225), (B, "B", -90), (C, "C", 150), (X, "X", -30), (Y, "Y", 150))); keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"O": O, "P": (1.0, 0.0), "Q": (2.0, 0.0), "Q′": (4.5, 0.0), "P′": (9.0, 0.0)}
keep(draw("c-fixed", "The ray from O with P, Q inside the circle of radius 3 and their images", "$P$ is nearer to $O$ than $Q$, and $P'$ is farther than $Q'$.", Z, key="O-P′", circ=[("O", 3, "aux")], at={k: -90 for k in Z}))
Z = {"O": O, "C": (5.0, 0.0), "D": (5 / 16, 0.0)}
keep(draw("c-center", "The unit circle about O, the circle with center (5, 0) and radius 3 and its small image", "The image (blue) has center $\\left(\\frac5{16},0\\right)$ and radius $\\frac3{16}$.", Z, aux="OC", circ=[("O", 1, "aux"), ("C", 3, g), ("D", 3 / 16, "key")], names={"D": "", "C": ""}, at={"O": 180}))
Z = {"O": O, "a": (2.0, 5.2), "b": (2.0, -5.2), "H": (2.0, 0.0), "T": (8.0, 0.0), "C": (4.0, 0.0)}
keep(draw("c-line", "The line at distance 2 from O and its image, the circle through O with diameter 8", "The nearest point of the line goes to the far end of the diameter, $8$ from $O$.", Z, given="ab", aux="OT", circ=[("O", 4, "aux"), ("C", 4, "key")], right="H:Ta", lens="OH=2", names={"C": "", "H": "", "T": ""}, hide="a b", at={"O": 180}))
Z = {"O": O, "M": (1.0, 0.0), "T": (2.0, 0.0), "a": (.5, 1.4), "b": (.5, -1.4), "H": (.5, 0.0)}
keep(draw("c-side", "The circle about 1 through O with its image, the line at 1/2", "The circle goes to the line. Its center $1$ stays, so the inside goes to the right of the line.", Z, aux="OT", key="ab", circ=[("O", 1, "aux"), ("M", 1, g)], names={"M": "1", "T": "2", "H": ""}, hide="a b", at={"O": 180, "M": -50, "T": 0}))
Z = {"O": O, "a": (1.0, 2.6), "b": (1.0, -2.6), "c": (2.0, 2.6), "d": (2.0, -2.6)}
keep(draw("c-par", "Two circles touching at O from one side and their images, two parallel lines", "The larger circle gives the nearer line.", Z, key="ab", key2="cd", circ=[((1.0, 0.0), 1, "key2"), ((2.0, 0.0), 2, "key")], hide="a b c d", at={"O": 180}))
Z = {"P": (-1.0, 1.0), "Q": (1.0, 1.0), "R": (0.0, .25), "S": (0.0, 7 / 12), "a": (-2.2, 0.0), "b": (2.2, 0.0)}; assert near(dist(Z["P"], Z["R"]), 1.25) and near(dist(Z["P"], Z["S"]), 13 / 12)
keep(draw("c-two", "Two unit circles, the circle of radius 1/4 between them, the small circle of radius 1/12 and the line touching all three", "The small circle and the line each touch the three circles.", Z, key="ab", circ=[("P", 1, g), ("Q", 1, g), ("R", .25, g), ("S", 1 / 12, "key")], hide="P Q R S a b"))
Z = {"O": O, "C": (3.0, 0.0), "D": (-3.0, 0.0)}
keep(draw("c-neg", "The circle with center (3, 0) and radius 5 around O and its image with center (-3, 0)", "$O$ is inside, and the image (blue) is the half-turn of the circle.", Z, aux="DC", circ=[("O", 4, "aux"), ("C", 5, g), ("D", 5, "key")], names={"C": "3", "D": "−3"}, at={"O": -90, "C": -60, "D": -120}))
Z = {"O": O, "C": (10.0, 0.0), "D": (2.5, 0.0)}; Z["T"] = [t for t in tangents(O, Z["C"], 6) if t[1] > 0][0]
keep(draw("c-hom", "The circle with center (10, 0) and radius 6 and its image with a common tangent from O", "The image (blue) is the circle shrunk to a quarter toward $O$.", Z, given="OC", aux="OT", circ=[("O", 4, "aux"), ("C", 6, g), ("D", 1.5, "key")], names={"D": "", "C": "", "T": ""}, at={"O": 180}))
R = math.sqrt(24); X = (.2, R / 5); assert near(dist(X, O), 1) and near(dist(X, (5.0, 0.0)), R)
Z = {"O": O, "C": (5.0, 0.0), "X": X}
keep(draw("c-orth", "The unit circle and the circle with center (5, 0) that crosses it at right angles", "The radii to the crossing point $X$ are perpendicular.", Z, given="OC", key="OX", key2="XC", circ=[("O", 1, "aux"), ("C", R, g)], right="X:OC", names={"C": ""}, at={"O": 200, "X": 100}))
Z = {"A": mul(deg(160), 2), "C": mul(deg(85), 2), "B": mul(deg(10), 2), "D": mul(deg(250), 2)}
keep(draw("c-ptol", "Four points on a circle in the order A, C, B, D with the diagonals AB and CD", "In the order $A,C,B,D$ the diagonals are $AB$ and $CD$.", Z, given="ACBDA", key="AB CD", circ=[(O, 2, g)]))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
z_ = (1.5, .9); m_ = z_[0] ** 2 + z_[1] ** 2; Z = {"O": O, "z": z_, "w": mul(z_, 1 / m_), "v": (z_[0] / m_, -z_[1] / m_)}; assert near(dist(O, Z["z"]) * dist(O, Z["w"]), 1)
keep(draw("c-recip", "The unit circle with z, its inverse and the reflection of the inverse in the real axis", "Inversion takes $z$ to $1/\\bar z$. The reflection in the real axis takes that to $1/z$.", Z, aux="Oz Ov", key="wv", circ=[("O", 1, g)], axes=(-1.4, 2.1, -1.3, 1.4), names={"O": "", "w": "1/z\u0304", "v": "1/z"}, at={"w": 100, "v": -40, "z": 20}))
Z = {"B": O, "A": (-32.0, 0.0), "C": (-20.0, 0.0), "l": (-20.0, 17.0), "m": (-20.0, -17.0), "P": (-16.25, 12.25 * 0)}; y_ = math.sqrt(150); Z["P"] = (-16.25, y_); Z["Q"] = (-16.25, -y_)
assert near(dist(Z["P"], (-16, 0)), 16 - 3.75) and near(dist(Z["P"], (-10, 0)), 10 + 3.75) and near(-16.25 + 20, 3.75)
keep(draw("c-admit", "The full circles on AB and CB with the line through C and the two circles of radius 15/4, mirror images in AB", "The two circles that touch the line and both full circles, inside the larger one.", Z, given="AB lm", circ=[((-16.0, 0.0), 16, g), ((-10.0, 0.0), 10, g), ("P", 3.75, "key"), ("Q", 3.75, "key")], hide="l m P Q", at={"A": 180, "B": 0, "C": 215}, tags=[((-20.0, 17.0), "\u2113", 60)]))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
Z9 = {"T": (0.0, 0.0), "P": (0.0, 4.0), "S": (0.0, -3.4), "U": (0.0, 5.6)}; assert near(dist((-1, 8 / 3), Z9["P"]), 5 / 3) and near(dist((3, 0), Z9["P"]), 5)
keep(draw("p-tworeturns", "Two circles touching at T, the point P on their common tangent, a small circle touching both from outside and a large one containing both", "The two circles through $P$ have radii $\\frac53$ and $5$.", Z9, aux="SU", circ=(((-1.0, 0.0), 1.0, "given"), ((4.0, 0.0), 4.0, "given"), ((-1.0, 8 / 3), 5 / 3, "key"), ((3.0, 0.0), 5.0, "key2")), hide="SU", at={"T": -45, "P": 30}))
# ---- end of the added practice ----
gallery.write()
