"""Figures for geometry-3/G3.8, drawn with figlib from exact coordinates. Each figure asserts the relation it illustrates.
usage: python3 tools/curriculum/figures/g3_08.py [--check]

G3.8. Quotients and origins, chords and tangents of the unit circle, reflections and centers, similarities,
regular polygons, and the choice of origin. Points are computed as complex numbers and drawn as pairs."""
import cmath, math
from math import sqrt, cos, sin, radians, pi, atan2
from figlib import Fig, add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, line_circle
from geometry3 import Gallery, cross, meet, rotate, circum
def close(a, b, tol=1e-7): return abs(a - b) < tol
def same(p, q, tol=1e-7): return dist(p, q) < tol

gallery = Gallery(8)
def keep(f): gallery.figs[f.name] = f.svg()
def P(z): z = complex(z); return (z.real, z.imag)
def E(t): return cmath.exp(1j * radians(t))
def cz(p): return complex(p[0], p[1])
def cmeet(a, b, c, d): return cz(meet(P(a), P(b), P(c), P(d)))
def names(f, pts):
    for z, n, a_ in pts: f.point(z if isinstance(z, tuple) else P(z), n, at=a_)
def poly(f, zs, role="given", close_=True):
    n = len(zs)
    for k in range(n if close_ else n - 1): f.seg(P(zs[k]), P(zs[(k + 1) % n]), role)
def seg(f, a, b, role="given"): f.seg(P(a), P(b), role)
def axes(f, x0, x1, y0, y1):
    f.seg((x0, 0), (x1, 0), "aux"); f.seg((0, y0), (0, y1), "aux")
def arc(f, c, r, t0, t1, role="given", n=90):
    f.curve([P(c + r * E(t0 + (t1 - t0) * k / n)) for k in range(n + 1)], role)
def onchord(z, a, b, R=1): return abs(z + a * b * z.conjugate() / R ** 2 - (a + b)) < 1e-9
def tangents(a, b): return 2 * a * b / (a + b)
def reflect(z, a, b): return a + b - a * b * z.conjugate()          # in the chord ab of the unit circle
def ccenter(a, b, c): return cz(circum(P(a), P(b), P(c)))
W5 = cmath.exp(1j * pi / 3)

# ---------- opening: squares on AB and AC ----------
a, b, c = 0j, -1.5 - 3j, 2.5 - 3j
assert cross(P(b - a), P(c - a)) > 0
e, g = -1j * b, 1j * c; d_, f_ = b + e, c + g; m = (b + c) / 2
assert abs((g - e) - 2j * m) < 1e-12
f = Fig("open", "Triangle ABC with squares ABDE and ACFG erected outward on two sides, the median AM, and the segment EG",
        "Squares $ABDE$ and $ACFG$ stand outward on two sides of triangle $ABC$, and $M$ is the midpoint of $BC$. Compare $EG$ with $AM$.",
        (-5.5, 6.5, -4.5, 4), width=420)
poly(f, [a, b, c]); poly(f, [a, b, d_, e]); poly(f, [a, c, f_, g]); seg(f, a, m, "key"); seg(f, e, g, "key2")
names(f, ((a, "A", -90), (b, "B", -135), (c, "C", -45), (d_, "D", 180), (e, "E", 135), (f_, "F", 0), (g, "G", 60), (m, "M", -90)))
keep(f)

# ---------- G3.8.1 ----------
a, b, c = 0j, 4 + 1j, 1.5 + 3j
q = (c - a) / (b - a); assert close(abs(q), abs(c - a) / abs(b - a))
f = Fig("quot", "Rays from A to B and from A to C, with the angle theta that turns ray AB onto ray AC",
        "The quotient $\\dfrac{c-a}{b-a}$ has modulus $\\dfrac{AC}{AB}$ and argument $\\theta$, the counterclockwise turn from ray $AB$ to ray $AC$.",
        (-0.8, 4.8, -0.6, 3.6), width=320)
f.arrow(P(a), P(b), "key"); f.arrow(P(a), P(c), "key2"); f.angle(P(a), P(b), P(c), role="key"); f.angle_label(P(a), P(b), P(c), "θ", r=40)
names(f, ((a, "A", 200), (b, "B", -30), (c, "C", 90)))
keep(f)

f = Fig("origins", "Three panels: a triangle with the origin at vertex A, a segment AB with the origin at its midpoint, and three points on a circle with the origin at the center",
        "Three origins. Left: at a vertex, so a turn about $A$ is one multiplication. Middle: at the midpoint of $AB$, so $a=-m$ and $b=m$. Right: at the center, so the circle is $|z|=R$.",
        (-1, 15.5, -2.6, 2.8), width=460)
a1, b1, c1 = 0j, 3 + 0j, 1 + 2j; poly(f, [a1, b1, c1]); seg(f, a1, b1 * 1j * 0.6, "aux")
names(f, ((a1, "A", 200), (b1, "B", -30), (c1, "C", 90)))
o2 = 6.2 + 0j; a2, b2, p2 = o2 - 1.5, o2 + 1.5, o2 + 0.4 + 1.6j
seg(f, a2, b2); seg(f, p2, a2, "aux"); seg(f, p2, b2, "aux"); f.dot(P(o2))
names(f, ((a2, "A", -90), (b2, "B", -90), (p2, "P", 90)))
o3 = 12.4 + 0j; R = 2.2; f.circle(P(o3), R); f.dot(P(o3))
for z, n_, t in ((o3 + R * E(80), "A", 80), (o3 + R * E(200), "B", 200), (o3 + R * E(320), "C", 320)): f.point(P(z), n_, at=t)
for o in (o2, o3): f.tag(P(o), "O", at=-90)
keep(f)

# ---------- G3.8.2 ----------
a, b = E(110), E(-20); p = a + 0.38 * (b - a)
assert onchord(p, a, b) and not close(abs(p), 1)
tA = lambda s: a + s * 1j * a
assert all(abs(tA(s) + a * a * tA(s).conjugate() - 2 * a) < 1e-12 for s in (-.5, .5))
f = Fig("chord", "The unit circle with a chord AB, a point P on the chord inside the circle, and the tangent line at A",
        "The chord through $a$ and $b$ is $z+ab\\bar z=a+b$, and the tangent at $a$ is $z+a^2\\bar z=2a$. The point $P$ satisfies the chord equation, but $\\bar p\\ne1/p$ because $P$ is not on the circle.",
        (-1.6, 1.6, -1.4, 1.5), width=320)
f.circle((0, 0), 1); seg(f, a, b, "key"); seg(f, tA(-.6), tA(.6), "key2"); f.dot((0, 0))
names(f, ((a, "A", 120), (b, "B", -20), (p, "P", -90)))
f.tag((0, 0), "O", at=-90)
keep(f)

# ---------- G3.8.3 ----------
a, b, c = E(100), E(210), E(330); h = a + b + c; d_ = -b * c / a
F_ = cz(foot(P(a), P(b), P(c)))
assert close(abs(d_), 1) and same(P((h + d_) / 2), P(F_)) and close(cross(P(h - a), P(d_ - a)), 0)
f = Fig("orth", "Triangle ABC in the unit circle with orthocenter H equal to a plus b plus c, and the point D where the altitude from A meets the circle again",
        "With the circumcenter at $0$, $h=a+b+c$. The altitude from $A$ meets the circle again at $D=-bc/a$, the reflection of $H$ in $BC$, so $FH=FD$.",
        (-1.4, 1.4, -1.4, 1.4), width=320)
f.circle((0, 0), 1); poly(f, [a, b, c]); seg(f, a, d_, "key"); f.right(P(F_), P(c), P(a)); f.ticks(P(h), P(F_)); f.ticks(P(F_), P(d_))
f.dot((0, 0)); f.tag((0, 0), "O", at=0)
names(f, ((a, "A", 90), (b, "B", 200), (c, "C", -20), (h, "H", 160), (d_, "D", -90), (F_, "F", -60)))
keep(f)

# ---------- G3.8.4 ----------
a, b = 0j, 2.4 + 0.3j; s_ = 1.4 + 1.9j; u = 1.25 * E(75)
c, d_ = s_ + u * (a - s_), s_ + u * (b - s_)
assert abs(s_ - (a * d_ - b * c) / (a + d_ - b - c)) < 1e-12
f = Fig("spiral", "Segment AB and its image CD under a spiral similarity with center S; the triangles SAB and SCD are shaded",
        "The spiral similarity $z\\mapsto s+u(z-s)$ takes $A$ to $C$ and $B$ to $D$. Its center is $s=\\dfrac{ad-bc}{a+d-b-c}$, and triangles $SAB$ and $SCD$ are similar.",
        (-1.5, 5.5, -0.8, 4.6), width=340)
f.poly([P(s_), P(a), P(b)], "ff"); f.poly([P(s_), P(c), P(d_)], "ff2")
seg(f, a, b, "key"); seg(f, c, d_, "key2")
for z in (a, b, c, d_): seg(f, s_, z, "aux")
names(f, ((a, "A", 200), (b, "B", -30), (c, "C", 120), (d_, "D", 30), (s_, "S", -60)))
keep(f)

# ---------- G3.8.5 ----------
v = [1, 1j, -1, -1j]; p = 0.45 + 0.6j
assert close(abs(p - v[0]) ** 2 - abs(p - v[1]) ** 2 + abs(p - v[2]) ** 2 - abs(p - v[3]) ** 2, 0)
assert close(2 * abs(p - v[0]) ** 2 - abs(p - v[1]) ** 2 - abs(p - v[3]) ** 2, -4 * p.real)
f = Fig("weights", "The square A, B, C, D at 1, i, minus 1, minus i on the unit circle, with a point P joined to all four vertices",
        "For every point $P$, $PA^2-PB^2+PC^2-PD^2=0$: the alternating weights have $W=0$ and $S=0$.",
        (-1.5, 1.5, -1.4, 1.5), width=300)
f.circle((0, 0), 1, "aux"); poly(f, v)
for k, z in enumerate(v): seg(f, p, z, "key" if k % 2 == 0 else "key2")
names(f, ((v[0], "A", 0), (v[1], "B", 90), (v[2], "C", 180), (v[3], "D", -90), (p, "P", 60)))
keep(f)

# ---------- items, G3.8.1 ----------
a, b = 1 + 0j, 2 + 2 * sqrt(3) * 1j
c = a + (b - a) * E(-60); c2 = a + (b - a) * E(60); p = (a + b + c) / 3
assert c.real > 0 and c.imag > 0 and c2.real < 0 and close(p.real * p.imag, 25 * sqrt(3) / 12)
f = Fig("aime13", "Equilateral triangle ABC with A at 1, B at 2 plus 2 root 3 i, and C in the first quadrant; its center P; the other choice of C, left of the y-axis, dashed",
        "Turning $B$ about $A$ clockwise through $60^\\circ$ gives $C=\\tfrac92+\\tfrac{\\sqrt3}2i$. The counterclockwise turn gives $C'$, outside the first quadrant.",
        (-2.4, 5.4, -0.8, 4.2), width=360)
axes(f, -2.2, 5.2, -0.6, 4); poly(f, [a, b, c], "key"); seg(f, a, c2, "aux"); seg(f, b, c2, "aux")
names(f, ((a, "A", -90), (b, "B", 90), (c, "C", 0), (c2, "C′", 180), (p, "P", -30)))
keep(f)

a, b = 1 + 2j, 4 + 3j; c = b + 1j * (b - a); d_ = a + 1j * (b - a)
assert c == 3 + 6j and d_ == 5j and close(abs(c), 3 * sqrt(5))
f = Fig("square", "Square ABCD with A at 1 plus 2i, B at 4 plus 3i, C at 3 plus 6i and D at 5i, and the segment from the origin to C",
        "$c=b+i(b-a)=3+6i$ and $d=a+i(b-a)=5i$, so $OC=3\\sqrt5$.",
        (-1, 5.5, -0.8, 6.8), width=300)
axes(f, -0.8, 5.2, -0.6, 6.6); poly(f, [a, b, c, d_]); seg(f, 0j, c, "key")
f.dot((0, 0)); f.tag((0, 0), "O", at=225)
names(f, ((a, "A", -60), (b, "B", 0), (c, "C", 60), (d_, "D", 180)))
keep(f)

lam = (1 + sqrt(33)) / 2; w = (1 + lam) / 2 + sqrt(3) / 2 * (lam - 1) * 1j
assert close(abs(w), 3) and close(abs(w - 1), lam - 1) and close(abs(w - lam), lam - 1)
f = Fig("cmimc16", "After dividing by omega: the equilateral triangle with vertices 1 and lambda on the real axis and apex omega, on the circle of radius |omega| about the origin",
        "After dividing by $\\omega$: the points $P=1$, $Q=\\lambda$ and $W=\\omega$ form an equilateral triangle, and $W$ is on the circle $|z|=|\\omega|$. Drawn with $|\\omega|=3$ instead of $2016$.",
        (-3.4, 3.6, -3.3, 3.4), width=320)
f.circle((0, 0), 3, "aux"); f.seg((-3.2, 0), (3.4, 0), "aux"); poly(f, [1, lam, w], "key")
f.dot((0, 0)); f.tag((0, 0), "O", at=-120)
names(f, ((1 + 0j, "P", -90), (lam + 0j, "Q", -60), (w, "W", 60)))
keep(f)

o = 3 + 1j; pts_ = [0j, 6 + 0j, 2 + 4j, 4 + 4j]
assert all(close(abs(z - o), sqrt(10)) for z in pts_)
q = (pts_[2] - pts_[0]) / (pts_[1] - pts_[0]) * (pts_[1] - pts_[3]) / (pts_[2] - pts_[3]); assert close(q.imag, 0)
f = Fig("concyc", "The circle through 0, 6 and 2 plus 4i, with center 3 plus i, and the fourth point 4 plus 4i on it",
        "The circle through $A=0$, $B=6$ and $C=2+4i$ has center $3+i$ and radius $\\sqrt{10}$. The point $D=4+4i$ is on it.",
        (-1, 7, -2.6, 4.6), width=300)
f.circle(P(o), sqrt(10)); axes(f, -0.8, 6.8, -2.4, 4.4); poly(f, pts_[:3], "aux"); f.dot(P(o))
names(f, ((pts_[0], "A", 200), (pts_[1], "B", -20), (pts_[2], "C", 120), (pts_[3], "D", 60)))
keep(f)

z = 2 * E(20); om = E(120); tri3 = [z, z * om, z * om * om]
assert all(close(abs(tri3[k] - tri3[(k + 1) % 3]), 2 * sqrt(3)) for k in range(3))
f = Fig("aime14ii", "An equilateral triangle with vertices z, z omega and z omega squared on the circle of radius |z| about the origin",
        "The vertices $z$, $z\\omega$, $z\\omega^2$ form an equilateral triangle centered at $0$ with circumradius $|z|$. Drawn with $|z|=2$ instead of $2014$.",
        (-2.4, 2.4, -2.4, 2.4), width=280)
f.circle((0, 0), 2, "aux"); poly(f, tri3, "key"); f.dot((0, 0)); f.tag((0, 0), "O", at=-90)
for zz in tri3: seg(f, 0j, zz, "aux")
names(f, ((tri3[0], "Z", 20), (tri3[1], "X", 140), (tri3[2], "Y", 260)))
keep(f)

cc = -1 + 0j; r = 0.1
tt = cc + r * cmath.exp(1j * (math.acos(r)))           # tangency point seen from 0
assert close(dot(P(tt), P(tt - cc)), 0)
assert close(math.tan(cmath.phase(tt)) ** 2, 1 / 99)
f = Fig("aime14i", "The small circle of radius one tenth about minus 1, the origin, and the ray from the origin tangent to the circle at T",
        "The quotient $\\frac{w-z}z$ lies on the circle of radius $\\tfrac1{10}$ about $-1$. The angle seen from $0$ is extreme along the tangent ray $OT$, where $OT$ is perpendicular to the radius from $-1$.",
        (-1.25, 0.12, -0.18, 0.2), width=420)
f.circle(P(cc), r); f.seg((-1.2, 0), (0.08, 0), "aux"); f.seg((0, 0), P(tt * 1.08), "key"); seg(f, cc, tt, "aux"); f.right(P(tt), (0, 0), P(cc))
f.dot((0, 0)); f.tag((0, 0), "O", at=-90)
f.dot(P(cc)); names(f, ((tt, "T", 90),))
keep(f)

# ---------- items, G3.8.2 ----------
k = 23 / 8; X_, Y_ = complex(k + 4, 0), complex(k, 3); o = 25 + 20j
mid = (X_ + Y_) / 2; dirn = (Y_ - X_) * 1j / abs(Y_ - X_)
T_ = cz(foot(P(o), P(mid), P(mid + dirn)))
assert close(abs(T_ - o), 5) and close(abs(T_ - X_), abs(T_ - Y_))
k2 = 123 / 8; X2, Y2 = complex(k2 + 4, 0), complex(k2, 3); mid2 = (X2 + Y2) / 2
T2 = cz(foot(P(o), P(mid2), P(mid2 + dirn))); assert close(abs(T2 - o), 5)
f = Fig("aime25", "The circle of radius 5 about 25 plus 20i, the points 4 plus k and k plus 3i, and their perpendicular bisector tangent to the circle; the second tangent bisector dashed",
        "For $k=\\tfrac{23}8$ the perpendicular bisector of $X=4+k$ and $Y=k+3i$ touches the circle at $T$. The dashed bisector is the one for $k=\\tfrac{123}8$.",
        (-1, 33, -2, 28), width=380)
f.circle(P(o), 5); f.dot(P(o)); seg(f, X_, Y_, "aux")
seg(f, T_ - 5 * dirn, T_ + 27 * dirn, "key"); seg(f, T2 - 4 * dirn, T2 + 20 * dirn, "aux")
names(f, ((X_, "X", -90), (Y_, "Y", 180), (T_, "T", 150)))
keep(f)

a, b, c, d_ = 1 + 0j, 1j, -1 + 0j, (3 - 4j) / 5
p1, p2 = cmeet(a, c, b, d_), cmeet(a, b, c, d_)
assert same(P(p1), (1 / 3, 0)) and same(P(p2), (3, -2))
f = Fig("chord2", "The unit circle with A at 1, B at i, C at minus 1 and D at three fifths minus four fifths i; lines AC and BD cross inside at P, and lines AB and CD cross outside at Q",
        "Chords $AC$ and $BD$ cross inside the circle at $P$; lines $AB$ and $CD$ cross outside it at $Q$.",
        (-1.4, 3.6, -2.5, 1.4), width=380)
f.circle((0, 0), 1); seg(f, a, c, "key"); seg(f, b, d_, "key"); seg(f, b, p2, "key2"); seg(f, c, p2, "key2")
names(f, ((a, "A", 45), (b, "B", 90), (c, "C", 180), (d_, "D", -110), (p1, "P", -100), (p2, "Q", 0)))
keep(f)

z1, z2, z3 = 18 + 83j, 18 + 39j, 78 + 99j; o = ccenter(z1, z2, z3); R = abs(o - z1)
top = o + R * 1j
assert same(P(o), (56, 61)) and close(abs(z3 - o), R)
f = Fig("aime17", "The circle through z1, z2 and z3 with center 56 plus 61i, and its highest point Z directly above the center",
        "The condition puts $z$ on the circle through $z_1$, $z_2$, $z_3$. Its highest point $Z$ is directly above the center $56+61i$.",
        (5, 105, 10, 110), width=320)
f.circle(P(o), R); seg(f, o, top, "key"); f.dot(P(o)); f.tag(P(o), "O", at=-60)
names(f, ((z1, "Z₁", 180), (z2, "Z₂", 200), (z3, "Z₃", 30), (top, "Z", 90)))
keep(f)

a, b, c, d_ = (3 + 4j) / 5, (-3 + 4j) / 5, 1 + 0j, (-4 - 3j) / 5
p = cmeet(a, b, c, d_); assert same(P(p), (17 / 5, 4 / 5))
f = Fig("meet", "The unit circle with points A, B, C, D, and the point P where line AB meets line CD outside the circle",
        "Points $A$, $B$, $C$, $D$ on the unit circle; lines $AB$ and $CD$ meet at $P$.",
        (-1.4, 3.9, -1.4, 1.4), width=380)
f.circle((0, 0), 1); seg(f, b, p, "key"); seg(f, d_, p, "key2"); f.dot((0, 0)); f.tag((0, 0), "O", at=-90)
names(f, ((a, "A", 90), (b, "B", 135), (c, "C", -60), (d_, "D", 225), (p, "P", 0)))
keep(f)

a, b = 1 + 0j, (3 + 4j) / 5; t = tangents(a, b)
assert same(P(t), (1, .5)) and close(dot(P(t - a), P(a)), 0) and close(dot(P(t - b), P(b)), 0)
f = Fig("tan", "The unit circle with A at 1 and B at three fifths plus four fifths i, and the tangents at A and B meeting at T",
        "The tangents at $A=1$ and $B=\\tfrac35+\\tfrac45i$ meet at $T$.",
        (-1.3, 1.6, -1.3, 1.3), width=300)
f.circle((0, 0), 1); seg(f, a, t, "key"); seg(f, b, t, "key"); seg(f, 0j, a, "aux"); seg(f, 0j, b, "aux")
f.right(P(a), (0, 0), P(t)); f.right(P(b), (0, 0), P(t)); f.dot((0, 0)); f.tag((0, 0), "O", at=180)
names(f, ((a, "A", -45), (b, "B", 100), (t, "T", 30)))
keep(f)

foot0 = complex(-6 / 5, 3 / 5); img = 1 / foot0; cen = img / 2; rr = abs(img) / 2
assert close(rr, sqrt(5) / 6)
for x in (-3, -1, 0, 2):
    zz = complex(x, 2 * x + 3); assert close(abs(1 / zz - cen), rr)
f = Fig("smt23", "The line y equals 2x plus 3, the foot F of the perpendicular from the origin, and the small circle through the origin that is its image under z goes to 1 over z, shaded",
        "The line $y=2x+3$ maps under $z\\mapsto1/z$ to the shaded circle through $O$. Its diameter $OF'$ lies along $OF$, where $F'=1/f$.",
        (-2.6, 0.6, -0.8, 2.6), width=320)
f.poly([P(cen + rr * E(6 * k)) for k in range(60)], "ff"); f.circle(P(cen), rr, "key")
f.seg((-1.85, -0.7), (-0.2, 2.6), "given"); seg(f, foot0, img, "aux"); f.right(P(foot0), (0, 0), (-0.2, 2.6))
f.dot((0, 0)); f.tag((0, 0), "O", at=20)
names(f, ((foot0, "F", 135), (img, "F′", -135)))
keep(f)

# 1992 AIME 10: the square minus two half disks
arc1 = [P(20j + 20 * E(90 - 90 * k / 60)) for k in range(61)]           # about 20i, from 40i down to 20+20i
arc2 = [P(20 + 20 * E(90 - 90 * k / 60)) for k in range(61)]            # about 20, from 20+20i down to 40
for x, y in arc1[1:-1] + arc2[1:-1]:
    assert x * x + y * y >= 40 * x - 1e-9 and x * x + y * y >= 40 * y - 1e-9
assert close(1200 - 200 * pi, 571.68, 0.01)
f = Fig("aime92", "The square with corners 0 and 40 plus 40i, with the half disks of radius 20 about 20 and about 20i removed; the remaining region shaded",
        "The region is the square $[0,40]^2$ outside the circles of radius $20$ about $20$ and about $20i$. Its area is $1{,}200-200\\pi$.",
        (-3, 43, -3, 43), width=320)
f.poly([(40, 40), (0, 40)] + arc1 + arc2[1:] + [(40, 0)], "ff")
poly(f, [0, 40, 40 + 40j, 40j]); f.curve([P(20j + 20 * E(t)) for t in range(-90, 91, 3)], "key"); f.curve([P(20 + 20 * E(t)) for t in range(0, 181, 3)], "key")
f.dot((0, 0)); f.tag((0, 0), "O", at=225); f.dot((20, 0)); f.dot((0, 20))
names(f, ((40 + 40j, "Q", 45),))
keep(f)

# ---------- items, G3.8.3 ----------
R = 4.105; a, c = complex(2.145, 3.5), complex(-2.145, 3.5); b = R * E(-80); p = a + b + c; d_ = a + c - b
assert close(abs(a), R, 1e-3) and close(abs(p - b), 7) and close(abs(p - d_), 2 * R)
assert close(dot(P(p - c), P(b - a)), 0) and close(dot(P(p - a), P(c - b)), 0)
f = Fig("cmimc16g", "Parallelogram ABCD with P the orthocenter of triangle ABC, the circumcircle of ABC dashed, and the segments PB and PD",
        "$P$ is the orthocenter of triangle $ABC$. With the circumcenter at $0$, $PB=|a+c|$ and $PD=2R$. Drawn at $\\tfrac1{100}$ scale.",
        (-5, 5, -5, 12), width=280)
f.circle((0, 0), R, "aux"); poly(f, [a, b, c, d_]); seg(f, c, cz(foot(P(c), P(a), P(b))), "aux"); seg(f, a, cz(foot(P(a), P(b), P(c))), "aux")
seg(f, p, b, "key"); seg(f, p, d_, "key2"); f.dot((0, 0)); f.tag((0, 0), "O", at=180)
names(f, ((a, "A", 0), (b, "B", -90), (c, "C", 180), (d_, "D", 90), (p, "P", 200)))
keep(f)

t = 2 / sqrt(3); BF = sqrt(8 / 3); FC = 5 * t * t / BF
A_, B_, C_, D_, H_, F0 = complex(0, 5 * t), complex(-BF, 0), complex(FC, 0), complex(0, -t), complex(0, t), 0j
o = ccenter(A_, B_, C_)
assert close(abs(D_ - o), abs(A_ - o)) and close(dot(P(H_ - B_), P(C_ - A_)), 0) and close(abs(A_ - B_), 6) and close(abs(D_ - B_), 2)
assert close(abs(A_ - o) ** 2, 27 / 2)
f = Fig("pumac19", "Triangle ABC with orthocenter H on the altitude AF, and D the second point of the altitude on the circumcircle, with FH equal to FD",
        "$D$ is the reflection of $H$ in $BC$, so $FH=FD$. The area ratio $5$ gives $AF=5\\,FH$.",
        (-4, 5.5, -2.4, 6.6), width=300)
f.circle(P(o), abs(A_ - o), "aux"); poly(f, [A_, B_, C_]); seg(f, A_, D_, "key"); seg(f, B_, D_, "key2"); seg(f, B_, H_, "aux")
f.right(P(F0), P(C_), P(A_)); f.ticks(P(F0), P(H_)); f.ticks(P(F0), P(D_))
names(f, ((A_, "A", 90), (B_, "B", 200), (C_, "C", -20), (D_, "D", -90), (H_, "H", 20), (F0, "F", -45)))
keep(f)

a, b = 1 + 0j, 1j; p = 1 / 3 + 0j; q = reflect(p, a, b)
assert same(P(q), (1, 2 / 3)) and close(cross(P(b - a), P((p + q) / 2 - a)), 0) and close(dot(P(q - p), P(b - a)), 0)
f = Fig("off", "The unit circle with A at 1 and B at i, the point P at one third on chord AC, and its reflection Q in line AB",
        "$P=\\tfrac13$ is the crossing of chords $AC$ and $BD$. Its reflection in $AB$ is $Q=1+\\tfrac23i$, on the other side of $AB$ at the same distance.",
        (-1.4, 1.6, -1.4, 1.4), width=300)
f.circle((0, 0), 1); seg(f, -1, a, "given"); seg(f, b, (3 - 4j) / 5, "given"); seg(f, b - 0.3 * (a - b), a + 0.4 * (a - b), "key")
seg(f, p, q, "aux"); f.right(P((p + q) / 2), P(a), P(q)); f.ticks(P(p), P((p + q) / 2)); f.ticks(P((p + q) / 2), P(q))
names(f, ((a, "A", -30), (b, "B", 90), (-1, "C", 180), ((3 - 4j) / 5, "D", -60), (p, "P", -90), (q, "Q", 0)))
keep(f)

a, b, c = 5j, -5 + 0j, 4 - 3j; h = a + b + c; n9 = h / 2
assert close(dot(P(h - a), P(c - b)), 0) and close(abs(n9 - (b + c) / 2), 2.5) and close(abs(n9), sqrt(5) / 2)
f = Fig("nine", "Triangle with vertices (0,5), (minus 5,0) and (4,minus 3) in the circle of radius 5 about O, its orthocenter H and its nine-point circle about N",
        "The circumcenter is $O$. The orthocenter is $h=a+b+c$, and the nine-point circle, dashed, has center $N=\\tfrac12h$ and radius $\\tfrac52$.",
        (-6, 6, -6, 6), width=300)
f.circle((0, 0), 5); f.circle(P(n9), 2.5, "aux"); poly(f, [a, b, c]); seg(f, 0, h, "key")
f.dot((0, 0)); f.tag((0, 0), "O", at=-60)
names(f, ((a, "A", 90), (b, "B", 180), (c, "C", -45), (h, "H", 135), (n9, "N", 0)))
keep(f)

a, b, c = 3 + 4j, -5 + 0j, -5j
d_ = 5 * (-(b / 5) * (c / 5) / (a / 5)); F_ = cz(foot(P(a), P(b), P(c)))
assert same(P(d_), (-4, -3)) and close(abs(a - d_), 7 * sqrt(2)) and close(cross(P(d_ - a), P(F_ - a)), 0)
f = Fig("second", "Triangle with A at (3,4), B at (minus 5,0) and C at (0,minus 5) in the circle of radius 5, and the altitude from A extended to D on the circle",
        "The altitude from $A$ meets the circle again at $D=-bc/a$ (at scale $\\tfrac15$), the reflection of the orthocenter in $BC$.",
        (-6, 6, -6, 6), width=300)
f.circle((0, 0), 5); poly(f, [a, b, c]); seg(f, a, d_, "key"); f.right(P(F_), P(c), P(a))
f.dot((0, 0)); f.tag((0, 0), "O", at=60)
names(f, ((a, "A", 45), (b, "B", 180), (c, "C", -90), (d_, "D", 225), (F_, "F", -30)))
keep(f)

al = 180 - math.degrees(math.asin(11 / 32)); a, b, c = E(al), E(-150), E(-30); h = a + b + c
s_ = 1 / (2 * (1 - sin(radians(al)))); T_ = s_ * h
assert close(T_.imag, -0.5) and close(abs(T_), 4 * sqrt(21) / 21) and abs(a - b) < abs(a - c)
k4 = ccenter(b, c, h); assert close(abs(k4 - b), abs(k4)) 
f = Fig("chmmc21", "Triangle ABC in the unit circle with angle A 60 degrees, its orthocenter H, the circle through B, H, O and C dashed, and the line OH meeting BC at T",
        "Since $B$, $H$, $O$, $C$ are concyclic, $A=60^\\circ$, and with $b+c=-i$ the orthocenter is $h=a-i$. Line $OH$ meets $BC$ at $T$.",
        (-1.5, 1.5, -1.9, 1.3), width=423)
f.circle((0, 0), 1); f.circle(P(k4), abs(k4 - b), "aux"); poly(f, [a, b, c]); seg(f, 0, h, "key")
f.dot((0, 0)); f.tag((0, 0), "O", at=30)
names(f, ((a, "A", 150), (b, "B", 210), (c, "C", -30), (h, "H", 200), (T_, "T", -60)))
keep(f)

Ad, Bd, Cd = math.degrees(math.atan(3)), 45.0, math.degrees(math.atan(2)); assert close(Ad + Bd + Cd, 180)
a = E(90); b = E(90 + 2 * Cd); c = E(90 - 2 * Bd); h = a + b + c; D_ = cz(foot(P(a), P(b), P(c)))
X_, Y_, Z_ = tangents(b, c), tangents(c, a), tangents(a, b)
assert close(abs(h - a), abs(D_ - h)) and close(abs(X_ - Y_) + abs(Y_ - Z_) + abs(Z_ - X_), 3 * sorted([abs(X_ - Y_), abs(Y_ - Z_), abs(Z_ - X_)])[1])
assert close(abs(cross(P(b - a), P(c - a))) / 2, 6 / 5)
f = Fig("pumac15", "Triangle ABC in the unit circle with tan A 3, tan B 1 and tan C 2, its orthocenter H with AH equal to HD, and the triangle XYZ of tangents at A, B, C",
        "When $\\tan A=3$, $\\tan B=1$, $\\tan C=2$, the orthocenter $H$ bisects the altitude $AD$, and the tangents at $A$, $B$, $C$ form triangle $XYZ$ with sides $3$, $4$, $5$.",
        (-2.4, 1.6, -3.3, 1.4), width=320)
f.circle((0, 0), 1); poly(f, [a, b, c]); poly(f, [X_, Y_, Z_], "key2"); seg(f, a, D_, "key"); f.right(P(D_), P(c), P(a)); f.ticks(P(a), P(h)); f.ticks(P(h), P(D_))
names(f, ((a, "A", 60), (b, "B", 225), (c, "C", 0), (h, "H", 0), (D_, "D", -90), (X_, "X", -45), (Y_, "Y", 45), (Z_, "Z", 135)))
keep(f)

# ---------- items, G3.8.4 ----------
a, b, c, d_, s_ = 0j, 2 + 0j, 4 + 0j, 2 + 4j, 1 + 1j; u = (d_ - c) / (b - a)
assert abs(s_ + u * (a - s_) - c) < 1e-12 and abs(s_ + u * (b - s_) - d_) < 1e-12
f = Fig("center", "Points A at 0, B at 2, C at 4 and D at 2 plus 4i, the center S at 1 plus i, and the similar triangles SAB and SCD shaded",
        "The spiral similarity about $S$ takes $A$ to $C$ and $B$ to $D$, so triangles $SAB$ and $SCD$ are similar with the same orientation.",
        (-0.8, 4.8, -0.8, 4.6), width=300)
f.poly([P(s_), P(a), P(b)], "ff"); f.poly([P(s_), P(c), P(d_)], "ff2"); seg(f, a, b, "key"); seg(f, c, d_, "key2")
for z in (a, b, c, d_): seg(f, s_, z, "aux")
names(f, ((a, "A", 225), (b, "B", -90), (c, "C", -45), (d_, "D", 90), (s_, "S", 135)))
keep(f)

a, b = 1 + 0j, 3 + 2j; c1, c2 = a + (b - a) * (1 + 1j) / 2, a + (b - a) * (1 - 1j) / 2
assert c1 == 1 + 2j and c2 == 3 and ((c1 - a) / (b - a)).imag > 0 and ((c2 - a) / (b - a)).imag < 0
pq = [5 + 0j, 7 + 0j, 6 + 1j]
f = Fig("side", "Segment AB from 1 to 3 plus 2i with the two candidate third vertices, C to the left of ray AB and C prime to its right, beside the model triangle PQR",
        "The model triangle $PQR$, moved to the right, has $P=0$, $Q=2$, $R=1+i$. Two triangles on $AB$ match it: $ABC$ with the same orientation, to the left of ray $AB$, and the mirror image $ABC'$.",
        (-0.4, 7.6, -0.8, 2.8), width=380)
poly(f, [a, b, c1], "key"); poly(f, [a, b, c2], "aux"); poly(f, pq, "given")
names(f, ((a, "A", 225), (b, "B", 45), (c1, "C", 135), (c2, "C′", -45), (pq[0], "P", 225), (pq[1], "Q", -45), (pq[2], "R", 90)))
keep(f)

zs = 0.75 + 0j; V3 = [2 * zs, (1 + 1j) * zs, (1 - 1j) * zs]
assert close(abs(4 * zs - 2), 1) and close(abs(cross(P(V3[1] - V3[0]), P(V3[2] - V3[0]))) / 2, 9 / 16)
f = Fig("amc25", "The small circle of points z with |4z minus 2| equal to 1, and the triangle with vertices 2z, (1 plus i)z and (1 minus i)z for z equal to three quarters; the model triangle 2, 1 plus i, 1 minus i dashed",
        "The triangle is the image of the dashed model triangle $2$, $1+i$, $1-i$ under $w\\mapsto zw$. Here $z=\\tfrac34$ is the point of the small circle farthest from $O$.",
        (-0.4, 2.3, -1.2, 1.2), width=320)
f.circle((0.5, 0), 0.25); poly(f, [2, 1 + 1j, 1 - 1j], "aux"); poly(f, V3, "key"); f.seg((-0.2, 0), (2.2, 0), "aux")
f.dot((0, 0)); f.tag((0, 0), "O", at=180)
names(f, ((zs, "Z", -60),))
keep(f)

ca = 0.8; b = 14 + 0j; c = 40 * complex(0.8, 0.6); u = sqrt(6) / 2 * E(75); b2, c2 = u * b, u * c
D_ = cmeet(b, b2, c, c2); O1, O2 = ccenter(0, b, c), ccenter(0, b2, c2)
assert close(abs(D_ - O1), abs(O1)) and close(abs(D_ - O2), abs(O2)) and close(abs(O1), 25)
assert close(abs(O1 - O2), (25 + 25 * sqrt(3)) / 2, 1e-6)
f = Fig("pumac23", "Triangle ABC and the turned and enlarged triangle AB prime C prime, lines BB prime and CC prime meeting at D, and the circles BCD and B prime C prime D, both through A, with centers O and O prime",
        "The spiral similarity about $A$ takes $B$, $C$ to $B'$, $C'$. Lines $BB'$ and $CC'$ meet at $D$, and both circles pass through $A$, so $O'$ is the image of $O$.",
        (-60, 50, -12, 82), width=400)
f.circle(P(O1), abs(O1), "aux"); f.circle(P(O2), abs(O2), "aux"); poly(f, [0, b, c]); poly(f, [0, b2, c2], "key2")
seg(f, b, D_, "aux"); seg(f, b2, D_, "aux"); seg(f, c, D_, "aux"); seg(f, c2, D_, "aux"); seg(f, O1, O2, "key")
names(f, ((0, "A", 225), (b, "B", -60), (c, "C", 0), (b2, "B′", 180), (c2, "C′", 120), (D_, "D", 90), (O1, "O", -30), (O2, "O′", 180)))
keep(f)

a, b = 1 + 0j, 1 + 2j; c = a + (b - a) * (4 + 3j) / 4
c2 = complex(2 - c.real, c.imag)
assert same(P(c), (-0.5, 2)) and same(P(c2), (2.5, 2)) and close(abs(c), sqrt(17) / 2)
f = Fig("pside", "Segment AB from 1 to 1 plus 2i, the vertex C at minus one half plus 2i to the left of ray AB, its mirror image C prime dashed, and the segment from the origin to C",
        "$C=-\\tfrac12+2i$ is the direct candidate, to the left of ray $AB$; the dashed $C'$ is its mirror image in $AB$. Then $OC=\\tfrac{\\sqrt{17}}2$.",
        (-1.2, 3.2, -0.8, 2.8), width=300)
axes(f, -1, 3, -0.6, 2.6); poly(f, [a, b, c], "key"); poly(f, [a, b, c2], "aux"); seg(f, 0, c, "key2"); f.right(P(b), P(a), P(c))
f.dot((0, 0)); f.tag((0, 0), "O", at=-135)
names(f, ((a, "A", -45), (b, "B", 60), (c, "C", 135), (c2, "C′", 30)))
keep(f)

s = sqrt(100 + 48 * sqrt(3)); a, b, c = 0j, complex(s, 0), s * W5
x0 = (36 - 64 + s * s) / (2 * s); p = complex(x0, sqrt(36 - x0 * x0)); p2 = W5 * p
assert close(abs(p - c), 10) and close(abs(p2 - c), 8) and close(abs(p - p2), 6) and close(dot(P(p - p2), P(c - p2)), 0)
f = Fig("lehigh07", "Equilateral triangle ABC with P inside at distances 6, 8 and 10 from A, B and C, and the point P prime obtained by turning P about A through 60 degrees",
        "Turning about $A$ through $60^\\circ$ takes $B$ to $C$ and $P$ to $P'$. Then $APP'$ is equilateral, $P'C=PB=8$, and triangle $PP'C$ is a $6$, $8$, $10$ right triangle.",
        (-3, 15, -1.5, 13.5), width=340)
poly(f, [a, b, c]); poly(f, [a, p, p2], "key2"); poly(f, [p, p2, c], "key"); seg(f, p, b, "aux"); f.right(P(p2), P(p), P(c))
names(f, ((a, "A", 225), (b, "B", -45), (c, "C", 90), (p, "P", -30), (p2, "P′", 180)))
keep(f)

# ---------- items, G3.8.5 ----------
v = [5 + 0j, 5j, -5 + 0j, -5j]; p = 2 + 1j
assert [round(abs(p - z) ** 2) for z in v] == [10, 20, 50, 40]
f = Fig("flag", "Square ABCD inscribed in a circle of radius 5 about O, a point P joined to the four vertices, and the perpendicular from P to the diagonal BD",
        "$PA=\\sqrt{10}$, $PB=2\\sqrt5$, $PC=5\\sqrt2$, and $PD=2\\sqrt{10}$. The diagonal $BD$ is the imaginary axis, and $P$ is $2$ from it.",
        (-6, 6, -6, 6), width=300)
f.circle((0, 0), 5, "aux"); poly(f, v); seg(f, v[1], v[3], "given")
for z in v: seg(f, p, z, "key2")
seg(f, p, 1j, "key"); f.right((0, 1), (0, 5), P(p)); f.dot((0, 0)); f.tag((0, 0), "O", at=200)
names(f, ((v[0], "A", 0), (v[1], "B", 90), (v[2], "C", 180), (v[3], "D", -90), (p, "P", 0)))
keep(f)

v20 = [E(18 * k) for k in range(20)]; tri_ = [v20[0], v20[7], v20[13]]
assert close(abs(sum(v20)), 0) and close(sum(abs(v20[j] - v20[k]) ** 2 for j in range(20) for k in range(j + 1, 20)), 400)
f = Fig("gimy26", "Twenty equally spaced points on the unit circle, with a triangle ABC formed by three of them",
        "Twenty equally spaced points on a unit circle. The squared lengths of all $190$ chords add to $400$, and each chord lies in $18$ of the triangles.",
        (-1.4, 1.4, -1.4, 1.4), width=280)
f.circle((0, 0), 1, "aux")
for z in v20: f.dot(P(z))
poly(f, tri_, "key"); names(f, ((tri_[0], "A", 0), (tri_[1], "B", 126), (tri_[2], "C", 234)))
keep(f)

v6 = [E(60 * k) for k in range(6)]; p = E(100)
assert close(sum(abs(p - z) ** 4 for z in v6), 36)
f = Fig("fourth", "A regular hexagon in the unit circle and a point P of the circle joined to the six vertices",
        "A regular hexagon in a unit circle, and a point $P$ of the circle joined to all six vertices.",
        (-1.4, 1.4, -1.3, 1.4), width=280)
f.circle((0, 0), 1); poly(f, v6)
for z in v6: seg(f, p, z, "key")
names(f, ((p, "P", 100),) + tuple((z, n_, 60 * k) for k, (z, n_) in enumerate(zip(v6, "ABCDEF"))))
keep(f)

r = sqrt(2 + sqrt(3)); inner = [E(90 * k) for k in range(4)]; outer = [r * E(45 + 90 * k) for k in range(4)]
octo = [z for pair in zip(inner, outer) for z in pair]
assert all(close(abs(octo[k] - octo[(k + 1) % 8]), sqrt(2)) for k in range(8))
roots = inner + outer
assert min(abs(x - y) for i, x in enumerate(roots) for y in roots[i + 1:]) > sqrt(2) - 1e-9
f = Fig("amc11", "The four fourth roots of 1 on the unit circle and four roots of modulus root of 2 plus root 3 at 45 degree angles, joined alternately into an octagon with all sides root 2",
        "The zeros are $\\pm1$, $\\pm i$ and four points of modulus $\\sqrt{2+\\sqrt3}$ on the diagonals. Joined alternately, they make an octagon with every side $\\sqrt2$.",
        (-2.2, 2.2, -2.2, 2.2), width=300)
f.circle((0, 0), 1, "aux"); f.circle((0, 0), r, "aux"); poly(f, octo, "key")
for z in roots: f.dot(P(z))
f.dot((0, 0)); f.tag((0, 0), "O", at=-60)
keep(f)

sq = [E(90 * k) for k in range(4)]; pent = [2 * E(9 + 72 * k) for k in range(5)]
prod = 1
for s_ in sq:
    for q in pent: prod *= abs(s_ - q)
assert close(prod, 2 ** 20 + 1, 1e-3)
f = Fig("hmmt18", "A square inscribed in the circle of radius 1 and a regular pentagon inscribed in the concentric circle of radius 2, turned to the position of the largest product, with the five distances from one square vertex drawn",
        "The square in the circle of radius $1$ and the pentagon in the circle of radius $2$, turned so that $\\beta^{20}=-\\alpha^{20}$. The five dashed distances are those from one vertex of the square.",
        (-2.4, 2.4, -2.4, 2.4), width=300)
f.circle((0, 0), 1, "aux"); f.circle((0, 0), 2, "aux"); poly(f, sq, "key"); poly(f, pent, "key2")
for q in pent: seg(f, sq[1], q, "aux")
f.dot((0, 0)); f.tag((0, 0), "O", at=-120)
keep(f)

# ---------- items, G3.8.6 ----------
a, b, m = -4 - 3j, 4 - 3j, -3j; p = 5j
assert close(abs(a), 5) and close(abs(b - a), 8) and close(abs(p - a) ** 2 + abs(p - b) ** 2, 160)
f = Fig("pairA", "Circle of radius 5 about O with chord AB of length 8 and midpoint M, and the point P of the circle opposite M joined to A and B",
        "$OM=3$, so $|a+b|=6$. The sum $PA^2+PB^2$ is largest at the point $P$ opposite $M$, where it is $160$.",
        (-6, 6, -6, 6), width=300)
f.circle((0, 0), 5); seg(f, a, b); seg(f, p, a, "key"); seg(f, p, b, "key"); seg(f, p, m, "aux"); f.right(P(m), P(b), (0, 0))
f.dot((0, 0)); f.tag((0, 0), "O", at=0)
names(f, ((a, "A", 225), (b, "B", -45), (m, "M", -90), (p, "P", 90)))
keep(f)

p = complex(sqrt(40), -3)
assert close(abs(p), 7) and close(abs(p - a) * abs(p - b), 24) and close(49 - 25, 24)
f = Fig("pairB", "Circle of radius 5 about O with chord AB of length 8 and midpoint M, and a point P on line AB beyond B with OP equal to 7",
        "With the origin at $M$, $a=-4$, $b=4$ and $P=x$ is real, so $PA\\cdot PB=|x^2-16|=24$. This is the power of $P$: $OP^2-25$.",
        (-6, 7.5, -6, 6), width=320)
f.circle((0, 0), 5); seg(f, a, p, "given"); seg(f, 0, p, "aux"); seg(f, 0, m, "aux"); f.right(P(m), P(b), (0, 0))
f.length((0, 0), P(p), "7", side=1)
f.dot((0, 0)); f.tag((0, 0), "O", at=90)
names(f, ((a, "A", 225), (b, "B", 240), (m, "M", -90), (p, "P", -45)))
keep(f)

p = 5 * E(130)
assert close(abs(b - a), 8) and abs(p - a) ** 2 - abs(p - b) ** 2 <= 80
f = Fig("diff", "Circle of radius 5 with chord AB of length 8, and a point P on the circle joined to A and B",
        "Chord $AB$ of length $8$ in a circle of radius $5$, and a point $P$ that moves on the circle.",
        (-6, 6, -6, 6), width=280)
f.circle((0, 0), 5); seg(f, a, b); seg(f, p, a, "key"); seg(f, p, b, "key2"); f.dot((0, 0)); f.tag((0, 0), "O", at=-60)
names(f, ((a, "A", 225), (b, "B", -45), (p, "P", 130)))
keep(f)

A_, B_, C_, D_ = 0j, 1 + 0j, 1 + 1j, 1j; Bp = -1j; p = 0.6 + 0.2j; pp = -1j * p
assert close(abs(pp - p), sqrt(2) * abs(p)) and close(abs(Bp - pp), abs(B_ - p))
assert close(cross(P(pp - Bp), P(p - Bp)), 0) and close(cross(P(C_ - Bp), P(p - Bp)), 0) and close(abs(C_ - Bp), sqrt(5))
f = Fig("smt11", "Unit square ABCD with P inside, the images B prime and P prime of B and P under a quarter turn about A, and the straight path B prime, P prime, P, C",
        "The turn about $A$ through $-90^\\circ$ takes $B$ to $B'$ and $P$ to $P'$, with $PP'=\\sqrt2\\,AP$. At the minimizing $P$, the path $B'P'PC$ is straight and has length $\\sqrt5$.",
        (-0.5, 1.5, -1.3, 1.4), width=300)
poly(f, [A_, B_, C_, D_]); seg(f, Bp, C_, "key"); seg(f, A_, p, "aux"); seg(f, A_, pp, "aux"); seg(f, A_, Bp, "aux"); f.right(P(A_), P(p), P(pp))
names(f, ((A_, "A", 180), (B_, "B", -30), (C_, "C", 45), (D_, "D", 135), (Bp, "B′", 180), (p, "P", 135), (pp, "P′", 0)))
keep(f)

# ---------- review ----------
a, b, c = 1 + 1j, 4 + 2j, 3 + 5j
assert abs((c - a) / (b - a) - (1 + 1j)) < 1e-12
f = Fig("rquot", "Points A at 1 plus i, B at 4 plus 2i and C at 3 plus 5i, with the 45 degree angle BAC marked",
        "$\\dfrac{c-a}{b-a}=1+i$, so ray $AB$ turns through $45^\\circ$ onto ray $AC$, and $AC=\\sqrt2\\,AB$.",
        (-0.5, 5, -0.5, 5.8), width=280)
axes(f, -0.3, 4.8, -0.3, 5.6); seg(f, a, b, "key"); seg(f, a, c, "key2"); seg(f, b, c, "aux"); f.angle(P(a), P(b), P(c)); f.angle_label(P(a), P(b), P(c), "45°", r=34)
names(f, ((a, "A", 225), (b, "B", -30), (c, "C", 90)))
keep(f)

a, b = (3 + 4j) / 5, (3 - 4j) / 5; t = tangents(a, b); m = (a + b) / 2
assert close(t.real, 5 / 3) and close(t.imag, 0) and close(abs(t) * abs(m), 1)
f = Fig("rtan", "The unit circle with A at three fifths plus four fifths i and B its conjugate, and the tangents at A and B meeting at T on the real axis",
        "The tangents at $A$ and $B$ meet at $T=\\tfrac53$, and $OT\\cdot OM=1$.",
        (-1.3, 2, -1.3, 1.3), width=300)
f.circle((0, 0), 1); seg(f, a, t, "key"); seg(f, b, t, "key"); seg(f, a, b, "aux"); seg(f, 0, t, "aux"); seg(f, 0, a, "aux")
f.right(P(a), (0, 0), P(t)); f.dot((0, 0)); f.tag((0, 0), "O", at=180)
names(f, ((a, "A", 90), (b, "B", -90), (t, "T", 0), (m, "M", -45)))
keep(f)

a, b, z = 1 + 0j, 1j, 2 + 0j; zr = reflect(z, a, b)
assert zr == 1 - 1j and close(cross(P(b - a), P((z + zr) / 2 - a)), 0)
f = Fig("rreflect", "The unit circle with the chord through 1 and i extended, the point Z at 2, and its reflection Z prime at 1 minus i",
        "The reflection of $Z=2$ in the chord through $A=1$ and $B=i$ is $Z'=1-i$. The midpoint of $ZZ'$ is on the chord.",
        (-1.3, 2.4, -1.4, 1.4), width=300)
f.circle((0, 0), 1); seg(f, b - 0.25 * (a - b), a + 0.75 * (a - b), "key"); seg(f, z, zr, "aux"); f.right(P((z + zr) / 2), P(a), P(z))
f.dot((0, 0)); f.tag((0, 0), "O", at=180)
names(f, ((a, "A", 60), (b, "B", 135), (z, "Z", 0), (zr, "Z′", -90)))
keep(f)

a, b, c = 1 + 0j, 1j, (-4 - 3j) / 5; h = a + b + c
assert close(abs(h), sqrt(5) / 5) and close(dot(P(h - a), P(c - b)), 0)
f = Fig("rorth", "Triangle with vertices 1, i and minus four fifths minus three fifths i on the unit circle, and its orthocenter H close to the center O",
        "With the circumcenter at $O=0$, the orthocenter is $h=a+b+c=\\tfrac15+\\tfrac25i$.",
        (-1.3, 1.3, -1.3, 1.3), width=280)
f.circle((0, 0), 1); poly(f, [a, b, c]); seg(f, 0, h, "key"); seg(f, a, h, "aux"); seg(f, b, h, "aux")
f.dot((0, 0)); f.tag((0, 0), "O", at=-90)
names(f, ((a, "A", 0), (b, "B", 90), (c, "C", 225), (h, "H", 60)))
keep(f)

a, b, d_, s_ = 0j, 1 + 0j, 1 + 1j, (1 + 1j) / 2
assert abs(s_ + 1j * (a - s_) - b) < 1e-12 and abs(s_ + 1j * (b - s_) - d_) < 1e-12
f = Fig("rspiral", "The quarter turn about S at one half plus one half i taking 0 to 1 and 1 to 1 plus i",
        "The map $z\\mapsto iz+1$ is a quarter turn about $S=\\tfrac{1+i}2$. It takes $A=0$ to $B=1$ and $B$ to $D=1+i$.",
        (-0.5, 1.5, -0.5, 1.5), width=260)
f.poly([P(s_), P(a), P(b)], "ff"); f.poly([P(s_), P(b), P(d_)], "ff2"); seg(f, a, b, "key"); seg(f, b, d_, "key2")
seg(f, s_, a, "aux"); seg(f, s_, b, "aux"); seg(f, s_, d_, "aux"); f.right(P(s_), P(a), P(b))
names(f, ((a, "A", 225), (b, "B", -45), (d_, "D", 45), (s_, "S", 135)))
keep(f)

a, b, c, d_ = 1 + 0j, 3 + 2j, 0j, -5 + 5j; X_ = cmeet(a, b, c, d_)
assert close(dot(P(b - a), P(d_ - c)), 0) and same(P(X_), (0.5, -0.5))
f = Fig("rperp", "Segment AB from 1 to 3 plus 2i and segment CD from 0 to minus 5 plus 5i, with their lines meeting at a right angle",
        "With $t=-5$, $AB$ has direction $2+2i$ and $CD$ has direction $-5+5i$; the lines meet at a right angle.",
        (-6, 4, -1.5, 6), width=300)
seg(f, X_, b, "key"); seg(f, X_, d_, "key2"); f.right(P(X_), P(b), P(d_)); f.dot(P(X_))
names(f, ((a, "A", -30), (b, "B", 0), (c, "C", 200), (d_, "D", 135)))
keep(f)

q = 1 + 2j; w = -5 * sqrt(5) * q
assert close(abs(w), 25) and close(abs(w - q), 25 + sqrt(5))
f = Fig("raime12", "The circle of radius 25 about O on which z squared moves, the point Q at 1 plus 2i, and the point W of the circle farthest from Q, on the diameter through Q",
        "$z^2$ moves on the circle $|w|=25$. The point $W$ farthest from $Q=1+2i$ is at the far end of the diameter through $Q$.",
        (-27, 27, -27, 27), width=280)
f.circle((0, 0), 25); seg(f, w, -w, "aux"); seg(f, q, w, "key"); f.dot((0, 0)); f.tag((0, 0), "O", at=0)
names(f, ((q, "Q", 135), (w, "W", 225)))
keep(f)

v8 = [E(45 * k) for k in range(8)]; p = 2 * E(20)
assert close(sum(abs(p - z) ** 2 for z in v8), 40)
f = Fig("rpoly", "A regular octagon in the unit circle about O and a point P at distance 2 from O joined to the eight vertices",
        "For every point $P$ with $OP=2$, the eight squared distances add to $8(4+1)=40$.",
        (-1.4, 2.4, -1.4, 1.6), width=300)
f.circle((0, 0), 1, "aux"); poly(f, v8)
for z in v8: seg(f, p, z, "key")
f.dot((0, 0)); f.tag((0, 0), "O", at=180); names(f, ((p, "P", 20),))
keep(f)

ax = (64 + 25 - 49) / 16; A_ = complex(ax, sqrt(25 - ax * ax)); B_, C_ = 0j, 8 + 0j
assert close(abs(A_ - C_), 7)
assert cross(P(B_ - A_), P(C_ - A_)) > 0                 # counterclockwise, as in the opening
e, g = A_ - 1j * (B_ - A_), A_ + 1j * (C_ - A_)
dd, ff_ = B_ + (e - A_), C_ + (g - A_); M_ = (B_ + C_) / 2
assert close(abs(e - g), 2 * sqrt(21)) and close(abs(e - g), 2 * abs(M_ - A_))
assert cross(P(B_ - A_), P(e - A_)) * cross(P(B_ - A_), P(C_ - A_)) < 0 and cross(P(C_ - A_), P(g - A_)) * cross(P(C_ - A_), P(B_ - A_)) < 0
f = Fig("rflank", "Triangle ABC with AB 5, AC 7 and BC 8, squares ABDE and ACFG erected outward, the median AM and the segment EG",
        "With $AB=5$, $AC=7$, $BC=8$: $AM=\\sqrt{21}$, and $EG=2AM=2\\sqrt{21}$ with $EG\\perp AM$.",
        (-6, 14, -1, 13), width=380)
poly(f, [A_, B_, C_]); poly(f, [A_, B_, dd, e]); poly(f, [A_, C_, ff_, g]); seg(f, A_, M_, "key"); seg(f, e, g, "key2")
f.length(P(B_), P(A_), "5", side=1); f.length(P(A_), P(C_), "7", side=1); f.length(P(B_), P(C_), "8", side=-1)
names(f, ((A_, "A", -90), (B_, "B", -90), (C_, "C", -90), (dd, "D", 180), (e, "E", 135), (ff_, "F", 0), (g, "G", 45), (M_, "M", -90)))
keep(f)

om = E(120); hexa = [E(60 * k) for k in range(6)]
assert all(any(abs(z - (x + y * om + w * om * om)) < 1e-9 for x in (0, 1) for y in (0, 1) for w in (0, 1)) for z in hexa)
f = Fig("ramc19", "The three unit arrows from 0 to 1, omega and omega squared, and the regular hexagon of side 1 swept out by their sums",
        "The sums $a+b\\omega+c\\omega^2$ with $0\\le a,b,c\\le1$ fill the shaded regular hexagon of side $1$.",
        (-1.3, 1.3, -1.2, 1.2), width=260)
f.poly([P(z) for z in hexa], "ff"); poly(f, hexa)
for z in (1, om, om * om): f.arrow((0, 0), P(z), "key")
f.dot((0, 0)); f.tag((0, 0), "O", at=150)
keep(f)

# ---------- challenge ----------
aa, bb, cc_ = 13 * sqrt(3), 12 * sqrt(3) + 5, 12 * sqrt(3) - 5
ax = (aa * aa + cc_ * cc_ - bb * bb) / (2 * aa); A_ = complex(ax, sqrt(cc_ * cc_ - ax * ax)); B_, C_ = 0j, complex(aa, 0)
O_ = ccenter(A_, B_, C_); H_ = A_ + B_ + C_ - 2 * O_
s = (aa + bb + cc_); I_ = (aa * A_ + bb * B_ + cc_ * C_) / s
assert close(abs(O_ - A_), 13) and close(abs(H_ - A_), 13) and close(abs(I_ - A_), 11) and close(abs(O_ - H_), 10)
f = Fig("hcmimc22", "Triangle ABC with AO equal to AH equal to 13 and AI equal to 11, its circumcenter O, orthocenter H and incenter I, and the segment OH",
        "$AO=AH=13$ forces $A=60^\\circ$, and $AI=11$ gives $r=\\tfrac{11}2$. Then $OH^2=9R^2-(a^2+b^2+c^2)=100$.",
        (-2, 25, -10, 20), width=340)
poly(f, [A_, B_, C_]); seg(f, O_, H_, "key"); seg(f, A_, O_, "aux"); seg(f, A_, H_, "aux"); seg(f, A_, I_, "aux")
names(f, ((A_, "A", 90), (B_, "B", 200), (C_, "C", -20), (O_, "O", -60), (H_, "H", 180), (I_, "I", 0)))
keep(f)

z14 = cmath.exp(1j * pi / 7); A_, B_ = 2 + 0j, -2 + 0j; Cs = [2 * z14 ** k for k in range(1, 7)]
prod = 1
for c in Cs: prod *= abs(c - A_) * abs(c - B_)
assert close(prod, 28672, 1e-6)
f = Fig("haime09", "A semicircle of radius 2 from A to B divided into seven equal arcs by C1 to C6, with the twelve chords from A and B; the lower half of the circle dashed",
        "Completing the semicircle, $A$, $B$ and the $C_k$ are vertices of a regular $14$-gon, and each chord is $2|1-\\zeta^j|$.",
        (-2.6, 2.6, -2.4, 2.6), width=320)
arc(f, 0, 2, 0, 180); arc(f, 0, 2, 180, 360, "aux"); seg(f, A_, B_)
for c in Cs: seg(f, A_, c, "key"); seg(f, B_, c, "key2")
for k in range(8, 14): f.dot(P(2 * z14 ** k))
names(f, ((A_, "A", 0), (B_, "B", 180)) + tuple((c, f"C{chr(0x2080 + k + 1)}", 180 * (k + 1) / 7) for k, c in enumerate(Cs)))
keep(f)

A_, B_, C_ = 0j, 4 + 0j, 3j                                # legs 4 and 3, counterclockwise
wb = E(-120)
def ncen(x, y): return (y - wb * x) / (1 - wb)            # center of the outward equilateral triangle on xy
nc, na, nb = ncen(A_, B_), ncen(B_, C_), ncen(C_, A_)
for x, y, n_ in ((A_, B_, nc), (B_, C_, na), (C_, A_, nb)):
    assert close(abs(n_ - x), abs(y - x) / sqrt(3)) and cross(P(y - x), P(n_ - x)) < 0
side = sqrt(25 / 3 + 4 * sqrt(3))
assert all(close(abs(u_ - w_), side) for u_, w_ in ((na, nb), (nb, nc), (nc, na)))
apex = lambda x, y: x + (y - x) * E(-60)
f = Fig("hnapoleon", "A right triangle with legs 3 and 4, equilateral triangles erected outward on its three sides, and the equilateral triangle joining their centers",
        "The centers $K$, $N$, $L$ of the outward equilateral triangles on $AB$, $BC$, $CA$ (called $N_c$, $N_a$, $N_b$ in the solution) form an equilateral triangle with side $\\sqrt{\\tfrac{25}3+4\\sqrt3}$.",
        (-4.5, 7.5, -4.5, 6.5), width=420)
poly(f, [A_, B_, C_])
for x, y in ((A_, B_), (B_, C_), (C_, A_)): poly(f, [x, apex(x, y), y], "aux")
poly(f, [na, nb, nc], "key"); f.right(P(A_), P(B_), P(C_))
names(f, ((A_, "A", 135), (B_, "B", -20), (C_, "C", 160), (na, "N", 30), (nb, "L", 200), (nc, "K", -90)))
keep(f)

s = sqrt(111); om = W5; B_, C_ = complex(s, 0), s * om
phi = math.acos(1 - 11 / (2 * 111)); Ds = [s * E(math.degrees(phi)), s * E(-math.degrees(phi))]
Es = [Ds[0] * om, Ds[0] / om, Ds[1] * om, Ds[1] / om]
assert all(close(abs(d - B_), sqrt(11)) for d in Ds) and close(sum(abs(e - C_) ** 2 for e in Es), 677)
f = Fig("haime12", "Equilateral triangle ABC with side root 111, the two points D1 and D2 at distance root 11 from B, and the four points E1 to E4 that complete congruent triangles AD E",
        "$D_1$ and $D_2$ are mirror images in $AB$. Each $E_k$ is $D_j$ turned about $A$ through $\\pm60^\\circ$; the dashed segments are the four lengths $CE_k$.",
        (-8, 12, -12, 12), width=340)
poly(f, [0, B_, C_])
for k, e in enumerate(Es): seg(f, 0, e, "aux"); seg(f, Ds[k // 2], e, "aux"); seg(f, C_, e, "key")
names(f, ((0, "A", 180), (B_, "B", -20), (C_, "C", 90), (Ds[0], "D₁", 0), (Ds[1], "D₂", 0)) + tuple((e, f"E{chr(0x2081 + k)}", math.degrees(cmath.phase(e))) for k, e in enumerate(Es)))
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"A": O, "B": (2.0, 0.0), "C": (1.0, 1.0)}
keep(draw("c-order", "A = 0, B = 2 and C = 1 + i with the angle of 45 degrees at A", "From ray $AB$ to ray $AC$ the turn is $45^\\circ$, and back it is $-45^\\circ$.", Z, given="AB", key="AC", ang="A:BC=45°", lens="AC=√2; AB=2", at={"A": 200}))
p = mul(deg(75), 1); Z = {"O": O, "A": deg(160), "B": deg(40)}; Z["P"] = lerp(Z["A"], Z["B"], .35)
keep(draw("c-conj", "The unit circle with the chord AB and the point P strictly inside it", "$|a|=|b|=1$, but $|p|<1$.", Z, given="AB", key="OP", aux="OA OB", circ=[("O", 1, g)]))
Z = {"A": deg(150), "B": deg(60), "C": deg(-5)}; Z["D"] = deg(215); u1 = sub(Z["B"], Z["A"]); u2 = sub(Z["C"], Z["D"]); assert near(u1[0] * u2[1] - u1[1] * u2[0], 0)
keep(draw("c-par", "Two parallel chords AB and CD of the unit circle", "$AB\\parallel CD$ exactly when $ab=cd$.", Z, given="AB", key="CD", circ=[(O, 1, g)]))
Z = {"O": O, "A": deg(160), "B": deg(50), "T": deg(-20)}
keep(draw("c-off", "The unit circle with a, b and -a, and the right angle at B", "$A$ and $-a$ are the ends of a diameter, so the angle at $B$ is right.", Z, given="AB", key="BT", aux="AT", circ=[("O", 1, g)], right="B:AT", names={"T": "−a"}))
Z = {"A": O, "B": (1.0, 0.0), "C": (2.0, 1.0), "D": (3.0, 1.0)}
keep(draw("c-trans", "A = 0, B = 1, C = 2 + i and D = 3 + i with the parallel segments AB and CD", "$\\overrightarrow{AB}=\\overrightarrow{CD}$, so the map is a translation.", Z, given="AB CD", aux="AC BD", at={"A": -90, "B": -90}))
Z = {"O": O, "P": mul(deg(50), 2), "Q": mul(deg(10), 2), "R": mul(deg(-10), 2), "a": mul(deg(30), 2.6), "b": (2.6, 0.0)}
keep(draw("c-compose", "A point P reflected in the line at 30 degrees to Q and then in the real axis to R", "From $P$ to $Q$ to $R$: a turn of $60^\\circ$ clockwise.", Z, given="Oa Ob", key="OP OR", aux="PQR", ang="O:PR=60°", hide="a b", at={"Q": 0, "R": -60, "O": 180}))
V = ngon(12, 2, 0); Z = {"p%d" % i: v for i, v in enumerate(V)}
keep(draw("c-step", "The regular 12-gon with the triangle of the token's three vertices", "The token goes around the triangle $0,8,4$ four times.", Z, given="-".join("p%d" % i for i in range(12)) + "-p0", key="p0-p8-p4-p0", names={"p%d" % i: str(i) for i in range(12)}))
Z = {"A": (-2.0, 0.0), "B": (2.0, 0.0), "O": O, "H": (1.5, 0.0), "a": (1.5, 2.2), "b": (1.5, -1.6), "P": (1.5, 1.4)}; assert near(dist(Z["P"], Z["A"]) ** 2 - dist(Z["P"], Z["B"]) ** 2, 12)
keep(draw("c-route", "A and B with the origin O at their midpoint and the locus perpendicular to AB", "Drawn with $AB=4$. The locus is a line perpendicular to $AB$.", Z, given="AB", key="ab", aux="PA PB", right="H:Aa", names={"H": ""}, hide="a b"))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
Z = {"A": O, "B": (1.5, .5), "C": (5.0, 2.2)}; Z["D"] = add(Z["C"], mul(sub(Z["B"], Z["A"]), -2)); assert near(dist(Z["C"], Z["D"]), 2 * dist(Z["A"], Z["B"]))
keep(draw("c-zero", "The arrow from A to B and the arrow from C to D, twice as long and opposite", "$\\overrightarrow{CD}=-2\\,\\overrightarrow{AB}$.", Z, arrows="AB CD", at={"A": 200, "B": 0, "C": 0, "D": 160}))
Z = cyc("ABC", (100, 215, 330), 3.0); Z["O"] = O; Z["P"] = (4.4, 2.0)
keep(draw("c-origin", "A, B, C on a circle with center O and a point P with its three distances", "With the origin at $O$ all three radii are $R$.", Z, given="ABCA", key="PA PB PC", aux="OA OB OC", circ=[("O", 3, g)], lens="OA!=R", at={"O": -90, "P": 30}))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
bc = math.sqrt(100 - 96 * math.cos(math.radians(30))); W8 = tri(bc, 8, 6)
def sqr(p, q): v = perp(sub(q, p)); return add(q, v), add(p, v)
W8["D"], W8["E"] = sqr(W8["B"], W8["A"]); W8["F"], W8["G"] = sqr(W8["A"], W8["C"]); W8["X"] = mid(W8["B"], W8["D"]); W8["Y"] = mid(W8["A"], W8["F"]); W8["M"] = mid(W8["B"], W8["C"])
assert near(dist(W8["M"], W8["X"]) ** 2, 37) and near(dot(sub(W8["X"], W8["M"]), sub(W8["Y"], W8["M"])), 0)
keep(draw("p-squares", "Triangle ABC with outward squares on AB and AC, their centers X and Y and the midpoint M of BC", "$MX$ and $MY$ are equal and perpendicular.", W8, given="ABCA ADEB AGFC", key="MX MY", aux="XY", right="M:XY", hide="DEFG", at={"M": -90, "X": 180, "Y": 40}, width=400))
# ---- end of the added practice ----
gallery.write()
