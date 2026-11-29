#!/usr/bin/env python3
"""Figures for geometry-2/G2.11 (Polar Coordinates and Polar Graphs), drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.11-figures.js.

usage: python3 tools/curriculum/figures/g2_11.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.11"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.11-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def P(r, t): return (r * math.cos(t), r * math.sin(t))
def polar(fn, t0, t1, n=360, shift=(0.0, 0.0)): return [add(P(fn(t0 + (t1 - t0) * i / n), t0 + (t1 - t0) * i / n), shift) for i in range(n + 1)]
O = (0.0, 0.0)

# ---- a point and its representations ----
Pp = P(2, math.pi / 3); Q = P(-2, 4 * math.pi / 3); assert close(dist(Pp, Q), 0)
f = Fig("polar-point", "The pole O, the polar axis, the point P with polar coordinates (2, pi/3), and the ray at angle 4 pi/3 along which the representation (minus 2, 4 pi/3) is measured backwards",
        "The point $P=(2,\\frac\\pi3)$: turn $\\frac\\pi3$ from the polar axis and go out $2$. The same point is $(-2,\\frac{4\\pi}3)$: face the direction $\\frac{4\\pi}3$ (dashed) and go $2$ backwards.",
        (-2.4, 2.8, -2.2, 2.4), width=320)
f.seg((-2.2, 0), (2.6, 0), "aux"); f.seg(O, Pp, "key"); f.seg(O, P(1.9, 4 * math.pi / 3), "aux")
f.angle(O, (1, 0), Pp, 1, 26, "key"); f.angle_label(O, (1, 0), Pp, "π/3", 26)
f.point(O, "O", at=250); f.point(Pp, "P", at=45); f.tag((2.45, 0), "polar axis", at=-90)
keep(f)

# ---- a line: r cos(theta - phi) = d ----
phi, d = math.radians(35), 1.6; N = P(d, phi); u = perp(unit(N)); th = math.radians(70)
Pl = P(d / math.cos(th - phi), th); assert close(dot(Pl, unit(N)), d)
f = Fig("polar-line", "A line at distance d from the pole O with foot of the perpendicular N at angle phi; a point P of the line at angle theta; the right angle at N",
        "The foot $N$ of the perpendicular from $O$ is at distance $d$ in the direction $\\varphi$. For any point $P=(r,\\theta)$ of the line, the right triangle $ONP$ gives $r\\cos(\\theta-\\varphi)=d$.",
        (-0.8, 3.0, -1.2, 3.6), width=320)
f.seg((-0.6, 0), (2.8, 0), "aux"); f.seg(pt(N, u, -1.6), pt(N, u, 2.0), "given"); f.seg(O, N, "key2"); f.seg(O, Pl, "key")
f.right(N, O, Pl, 9); f.angle(O, (1, 0), N, 1, 24, "key2"); f.angle_label(O, (1, 0), N, "φ", 24)
f.point(O, "O", at=225); f.point(N, "N", at=-40); f.point(Pl, "P", at=20); f.length(O, N, "d", side=-1); f.length(O, Pl, "r", side=1)
keep(f)

# ---- a circle through the pole: r = 2a cos theta ----
a = 1.2; A = (2 * a, 0.0); th = math.radians(38); Pc = P(2 * a * math.cos(th), th)
assert close(dist(Pc, (a, 0)), a) and close(dot(sub(O, Pc), sub(A, Pc)), 0)
f = Fig("polar-circle", "The circle with diameter OA, where A = (2a, 0); a point P on it at angle theta; the right angle at P",
        "The circle with diameter $OA$, $A=(2a,0)$. The angle at $P$ is a right angle, so $OP=OA\\cos\\theta$: $r=2a\\cos\\theta$.",
        (-0.6, 3.0, -1.5, 1.6), width=320)
f.circle((a, 0), a, "given"); f.seg((-0.4, 0), (2.8, 0), "aux"); f.seg(O, Pc, "key"); f.seg(Pc, A, "given")
f.right(Pc, O, A, 9); f.angle(O, A, Pc, 1, 28, "key"); f.angle_label(O, A, Pc, "θ", 28)
f.point(O, "O", at=200); f.point(A, "A", at=-30); f.point(Pc, "P", at=80); f.length(O, Pc, "r", side=1)
keep(f)

# ---- roses ----
f = Fig("roses", "Two roses: r = cos 2 theta with four petals on the left and r = cos 3 theta with three petals on the right",
        "Left, $r=\\cos2\\theta$: four petals. Right, $r=\\cos3\\theta$: three petals, the whole curve traced once for $0\\le\\theta\\le\\pi$. Solid arcs have $r\\ge0$ and dashed arcs $r<0$; on the right the arcs with $r<0$ retrace the solid petals.",
        (-1.3, 3.9, -1.25, 1.25), width=380)
for fn, sh in ((lambda t: math.cos(2 * t), (0.0, 0.0)), (lambda t: math.cos(3 * t), (2.6, 0.0))):
    n = 720; ts = [2 * math.pi * i / n for i in range(n + 1)]
    run, sign = [], None
    for t in ts:
        s_ = fn(t) >= 0
        if sign is None or s_ == sign: run.append(add(P(fn(t), t), sh))
        else:
            f.curve(run, "key" if sign else "aux"); run = [run[-1], add(P(fn(t), t), sh)]
        sign = s_
    f.curve(run, "key" if sign else "aux")
    f.dot(sh)
keep(f)

# ---- limacons ----
f = Fig("limacons", "Left: the cardioid r = 1 + cos theta, with its cusp at the pole. Right: the limacon r = 1 + 2 cos theta, whose inner loop is traced while r is negative",
        "Left, the cardioid $r=1+\\cos\\theta$, with a cusp at the pole. Right, $r=1+2\\cos\\theta$: for $\\frac{2\\pi}3<\\theta<\\frac{4\\pi}3$ the radius is negative and the point traces the inner loop (dashed).",
        (-0.6, 6.4, -2.0, 2.0), width=400)
f.curve(polar(lambda t: 1 + math.cos(t), 0, 2 * math.pi, 360, (0.4, 0.0)), "key"); f.dot((0.4, 0.0))
sh = (3.3, 0.0)
f.curve(polar(lambda t: 1 + 2 * math.cos(t), -2 * math.pi / 3, 2 * math.pi / 3, 240, sh), "key")
f.curve(polar(lambda t: 1 + 2 * math.cos(t), 2 * math.pi / 3, 4 * math.pi / 3, 120, sh), "aux"); f.dot(sh)
assert close(add(P(1 + 2 * math.cos(math.pi), math.pi), sh)[0], sh[0] + 1)
keep(f)

# ---- r = 2 and r = 4 sin theta ----
X1, X2 = P(2, math.pi / 6), P(2, 5 * math.pi / 6); assert close(dist(X1, (0, 2)), 2) and close(dist(X2, (0, 2)), 2)
f = Fig("polar-meet", "The circle r = 2 about the pole and the circle r = 4 sin theta about (0, 2), meeting at the points (2, pi/6) and (2, 5 pi/6); the shared lens is shaded",
        "$r=2$ and $r=4\\sin\\theta$ meet at $X=(2,\\frac\\pi6)$ and $Y=(2,\\frac{5\\pi}6)$. The pole is on the second circle but not on the first. The shaded lens is the region inside both (Section G2.11.8).",
        (-3.8, 3.8, -2.4, 4.4), width=360)
lens = [P(2, math.pi / 6 + (2 * math.pi / 3) * i / 60) for i in range(61)] + [add((0, 2), P(2, math.radians(210) + math.radians(120) * i / 60)) for i in range(61)]
f.poly(lens); f.circle(O, 2, "given"); f.circle((0, 2), 2, "key"); f.seg((-2.4, 0), (2.4, 0), "aux")
f.point(O, "O", at=-60); f.point(X1, "X", at=0); f.point(X2, "Y", at=180)
keep(f)

# ---- polar conics ----
d = 1.5
f = Fig("polar-conics", "Three conics with a focus at the pole and the same directrix x = d: an ellipse (e = 1/2), a parabola (e = 1) and both branches of a hyperbola (e = 2)",
        "$r=\\frac{ed}{1+e\\cos\\theta}$ with the directrix $x=d$ (dashed line): an ellipse for $e=\\frac12$, a parabola for $e=1$, a hyperbola for $e=2$, whose far branch comes from negative $r$.",
        (-4.6, 5.4, -3.6, 3.6), width=400, crop=True)
f.seg((d, -3.4), (d, 3.4), "aux"); f.seg((-4.4, 0), (5.2, 0), "aux")
f.curve(polar(lambda t: 0.5 * d / (1 + 0.5 * math.cos(t)), 0, 2 * math.pi, 360), "key")
par = [P(d / (1 + math.cos(t)), t) for t in [math.radians(-148 + 296 * i / 300) for i in range(301)]]
f.curve(par, "key2")
hy1 = [P(2 * d / (1 + 2 * math.cos(t)), t) for t in [math.radians(-112 + 224 * i / 300) for i in range(301)]]
f.curve([p for p in hy1 if abs(p[1]) < 3.4], "given")
hy2 = [P(2 * d / (1 + 2 * math.cos(t)), t) for t in [math.radians(124 + 112 * i / 300) for i in range(301)]]
f.curve([p for p in hy2 if abs(p[1]) < 3.4 and p[0] < 5.2], "given")
for e in (0.5, 1, 2):
    for t in (0.3, 1.0, 1.7):
        if abs(1 + e * math.cos(t)) > .05:
            q = P(e * d / (1 + e * math.cos(t)), t); assert close(norm(q), e * abs(d - q[0]))
f.point(O, "F", at=200); f.tag((d, 3.2), "x = d", at=0)
f.tag(P(0.5 * d / (1 + 0.5 * math.cos(2.2)), 2.2), "e = ½", at=120); f.tag(P(d / (1 + math.cos(-2.2)), -2.2), "e = 1", at=-120)
yy = [p for p in hy2 if p[1] > 0]; hp = min(yy, key=lambda p: abs(p[1] - 2.4)); f.tag(hp, "e = 2", at=0)
keep(f)

# ---- spherical coordinates (oblique projection) ----
def prj(x, y, z): return (x - 0.45 * y, z - 0.3 * y) if False else (y - 0.5 * x * 0.8, z - 0.5 * x * 0.45)
rho, the, ph = 2.6, math.radians(40), math.radians(50)
X3 = (rho * math.sin(ph) * math.cos(the), rho * math.sin(ph) * math.sin(the), rho * math.cos(ph))
assert close(math.sqrt(sum(c * c for c in X3)), rho)
Ft = (X3[0], X3[1], 0.0)
f = Fig("spherical", "Axes x, y, z; a point P at distance rho from the origin, its angle phi from the positive z-axis and its shadow in the xy-plane at angle theta from the x-axis",
        "Spherical coordinates: $\\rho=OP$, $\\varphi$ the angle from the positive $z$-axis, $\\theta$ the polar angle of the shadow $P'$ in the $xy$-plane. Then $OP'=\\rho\\sin\\varphi$ and the height is $\\rho\\cos\\varphi$.",
        (-2.4, 3.2, -1.8, 3.2), width=320)
Oo = prj(0, 0, 0)
f.seg(Oo, prj(3.0, 0, 0), "aux"); f.seg(Oo, prj(0, 3.0, 0), "aux"); f.seg(Oo, prj(0, 0, 3.0), "aux")
f.seg(Oo, prj(*X3), "key"); f.seg(Oo, prj(*Ft), "key2"); f.seg(prj(*Ft), prj(*X3), "given")
f.angle(Oo, prj(0, 0, 1), prj(*X3), 1, 26, "key"); f.angle_label(Oo, prj(0, 0, 1), prj(*X3), "φ", 26)
f.angle(Oo, prj(1, 0, 0), prj(*Ft), 1, 22, "key2"); f.angle_label(Oo, prj(1, 0, 0), prj(*Ft), "θ", 22)
f.point(Oo, "O", at=180); f.point(prj(*X3), "P", at=40); f.point(prj(*Ft), "P′", at=-40)
f.tag(prj(3.0, 0, 0), "x", at=-120); f.tag(prj(0, 3.0, 0), "y", at=0); f.tag(prj(0, 0, 3.0), "z", at=90)
keep(f)

# ---- x^2 + y^2 = |x| + |y| ----
f = Fig("amc16", "The curve x squared plus y squared equals |x| plus |y|: four semicircles on the sides of the square with vertices (1,0), (0,1), (-1,0), (0,-1)",
        "In the first quadrant $x^2+y^2=x+y$ is the circle with diameter from $(1,0)$ to $(0,1)$, so the region is the square $|x|+|y|\\le1$ with a half-disk on each side.",
        (-1.7, 1.7, -1.7, 1.7), width=300)
sq = [(1, 0), (0, 1), (-1, 0), (0, -1)]
for k in range(4):
    c = mul(add(sq[k], sq[(k + 1) % 4]), 0.5); base_ = math.atan2(c[1], c[0])
    f.curve([add(c, P(math.sqrt(2) / 2, base_ - math.pi / 2 + math.pi * i / 60)) for i in range(61)], "key")
    for i in range(0, 61, 15):
        q = add(c, P(math.sqrt(2) / 2, base_ - math.pi / 2 + math.pi * i / 60)); assert close(q[0] ** 2 + q[1] ** 2, abs(q[0]) + abs(q[1]))
f.poly(sq); f.seg((-1.6, 0), (1.6, 0), "aux"); f.seg((0, -1.6), (0, 1.6), "aux")
for k in range(4): f.seg(sq[k], sq[(k + 1) % 4], "given")
keep(f)

# ---- Example figures added in the Geometry II review (batch 6, owner 2026-11-29) ----
# 2003 Lehigh 24: the isosceles triangle at the pole and its bisector
sc = 0.3
Pq, Qq = P(8 * sc, 5 * math.pi / 12), P(8 * sc, -3 * math.pi / 12); Mq = mul(add(Pq, Qq), .5)
assert close(math.atan2(Mq[1], Mq[0]), math.pi / 12) and close(dist(O, Mq), 4 * sc)
f = Fig("lehigh03", "The pole O and the points P at distance 8 in the direction 5 pi over 12 and Q at distance 8 in the direction minus 3 pi over 12; the midpoint M of PQ lies on the bisector of angle POQ at distance 4",
        "$OP=OQ=8$, so the midpoint $M$ of $PQ$ is on the bisector of $\\angle POQ$ (dashed), in the direction $\\frac\\pi{12}$, and the right triangle $OMP$ has the angle $\\frac\\pi3$ at $O$: $OM=4$.",
        (-0.8, 3.2, -2.2, 2.8), width=300)
f.seg((-0.4, 0), (3.0, 0), "aux"); f.seg(O, Pq, "given"); f.seg(O, Qq, "given"); f.seg(Pq, Qq, "given"); f.seg(O, Mq, "key")
f.right(Mq, O, Pq, 8)
for X_, n_, at in ((O, "O", 200), (Pq, "P", 90), (Qq, "Q", -90), (Mq, "M", 0)): f.point(X_, n_, at=at)
keep(f)

# 2009 Columbus 22: r = csc(theta + pi/3) is the line at distance 1 from the pole, closest point in the direction pi/6
F1 = P(1, math.pi / 6); dirl = (-math.sin(math.pi / 6), math.cos(math.pi / 6))
Y2 = (0.0, 2.0); assert close(dot(sub(Y2, F1), F1), 0)
f = Fig("columbus09", "The line r cos(theta minus pi over 6) equals 1: its closest point F to the pole is at distance 1 in the direction pi over 6, the line is perpendicular to OF, and it crosses the y-axis at 2",
        "$r\\cos\\left(\\theta-\\frac\\pi6\\right)=1$ is the line perpendicular to $OF$, where $F$ is at distance $1$ in the direction $\\frac\\pi6$. Its slope is $-\\sqrt3$ and it meets the $y$-axis at $2$.",
        (-0.8, 2.2, -0.6, 2.6), width=280)
f.seg((-0.5, 0), (2.0, 0), "aux"); f.seg((0, -0.4), (0, 2.4), "aux")
f.seg(pt(F1, dirl, -1.2), pt(F1, dirl, 1.6), "key"); f.seg(O, F1, "key2"); f.right(F1, O, Y2, 8)
f.angle(O, (1, 0), F1, 1, 26, "key2"); f.angle_label(O, (1, 0), F1, "π/6", 26)
f.point(O, "O", at=225); f.point(F1, "F", at=-30); f.point(Y2, "", at=0); f.length(O, F1, "1", side=1); f.tag(Y2, "2", at=180)
keep(f)

# r = sin 2 theta is symmetric about the x-axis: a point named (r, t) and its mirror image named (-r, pi - t)
sc = 1.8
rose = polar(lambda t: sc * math.sin(2 * t), 0, 2 * math.pi, 720)
t0 = math.radians(25); X0 = P(sc * math.sin(2 * t0), t0); X1 = (X0[0], -X0[1])
t1 = math.pi - t0; r0 = sc * math.sin(2 * t0)
assert close(dist(P(-r0, t1), X1), 0) and close(sc * math.sin(2 * t1), -r0)   # X' is (-r, pi - t) and satisfies the equation
f = Fig("symm-rose", "The four-petal rose r equals sin 2 theta, a point X on it and its reflection X prime in the x-axis, which is also on the rose",
        "The rose $r=\\sin2\\theta$ and a point $X$ with $\\theta=25^\\circ$. Its mirror image $X'$ in the $x$-axis has the name $(-r,\\pi-\\theta)$, which satisfies the equation, so the rose is symmetric about the $x$-axis.",
        (-2.2, 2.2, -2.2, 2.2), width=280)
f.seg((-2.0, 0), (2.0, 0), "aux"); f.seg((0, -2.0), (0, 2.0), "aux")
f.curve(rose, "key"); f.seg(X0, X1, "key2")
f.point(X0, "X", at=60); f.point(X1, "X′", at=-60)
keep(f)

# The rose r = 2 cos 2 theta and the unit circle: eight common points
sc = 1.2
rose = polar(lambda t: 2 * sc * math.cos(2 * t), 0, 2 * math.pi, 720)
pts = [P(1 * sc, a) for a in (math.pi / 6, -math.pi / 6, 5 * math.pi / 6, 7 * math.pi / 6, math.pi / 3, 2 * math.pi / 3, 4 * math.pi / 3, 5 * math.pi / 3)]
for q in pts:
    a = math.atan2(q[1], q[0]); r1 = 2 * sc * math.cos(2 * a); r2 = 2 * sc * math.cos(2 * (a + math.pi))
    assert close(abs(r1), sc) or close(abs(2 * sc * math.cos(2 * (a - math.pi))), sc)
f = Fig("rose-meet", "The four-petal rose r equals 2 cos 2 theta and the unit circle, meeting in eight points, two on each petal",
        "The rose $r=2\\cos2\\theta$ and the circle $r=1$ meet in $8$ points. The four on the left and right petals solve $2\\cos2\\theta=1$; the four on the upper and lower petals are drawn with $r=-1$ and solve $2\\cos2\\theta=-1$.",
        (-2.8, 2.8, -2.8, 2.8), width=280)
f.circle(O, sc, "given"); f.curve(rose, "key")
for q in pts: f.dot(q)
f.point(O, "O", at=-45)
keep(f)

# 2014 HMMT November Theme 9: one parabola and the three lines
s3 = math.sqrt(3); A_ = (0.0, s3); B_ = (-1.0, 0.0); C_ = (1.0, 0.0); G_ = (0.0, s3 / 3); sc = 1.3
d1 = 4 * s3 - 6
A1 = pt(A_, unit(sub(B_, A_)), d1); A2 = pt(A_, unit(sub(C_, A_)), d1)
assert close(dist(A1, A_), A1[1]) and close(dist(A2, A_), A2[1])            # on the parabola: focus A, directrix BC (y = 0)
par = [(x, (x * x + s3 * s3) / (2 * s3)) for x in [-1.05 + 2.1 * k / 200 for k in range(201)]]   # points equidistant from A and the x-axis
for q in par: assert close(dist(q, A_), q[1])
def rotG(p, deg): return add(G_, rot_(sub(p, G_), deg))
def rot_(v, deg):
    t = math.radians(deg); return (v[0] * math.cos(t) - v[1] * math.sin(t), v[0] * math.sin(t) + v[1] * math.cos(t))
lines = [(A1, A2), (rotG(A1, 120), rotG(A2, 120)), (rotG(A1, 240), rotG(A2, 240))]
S_ = lambda p: (p[0] * sc, p[1] * sc)
f = Fig("hmmt14", "Equilateral triangle ABC of side 2; the parabola with focus A and directrix BC meets AB and AC at A1 and A2; the three lines A1A2, B1B2, C1C2 bound a small upside-down equilateral triangle",
        "The parabola with focus $A$ and directrix $BC$ (heavy) meets the sides at $A_1$, $A_2$, where $AA_1=\\frac{\\sqrt3}{1+\\cos30^\\circ}$. The three lines like $A_1A_2$ (dashed) bound the small shaded triangle.",
        (-1.6, 1.6, -0.4, 2.2), width=300)
inner = []
def meet_(p1, p2, q1, q2):
    u = sub(p2, p1); v = sub(q2, q1); d = u[0] * v[1] - u[1] * v[0]; w = sub(q1, p1); s_ = (w[0] * v[1] - w[1] * v[0]) / d; return pt(p1, u, s_)
for i in range(3): inner.append(meet_(*lines[i], *lines[(i + 1) % 3]))
f.poly([S_(q) for q in inner])
for X_, Y_ in ((A_, B_), (B_, C_), (C_, A_)): f.seg(S_(X_), S_(Y_), "given")
f.curve([S_(q) for q in par if q[1] <= s3 + 0.05], "key")
for p1, p2 in lines: f.seg(S_(pt(p1, unit(sub(p2, p1)), -0.15)), S_(pt(p2, unit(sub(p1, p2)), -0.15)), "aux")
for X_, n_, at in ((A_, "A", 90), (B_, "B", 210), (C_, "C", -30), (A1, "A₁", 180), (A2, "A₂", 0)): f.point(S_(X_), n_, at=at)
keep(f)

# 2014 AMC 10B 19: the threshold chord, tangent to the inner circle, subtends 2 pi / 3
sc = 1.0
Pa = P(2 * sc, math.pi / 2 + math.pi / 3); Pb = P(2 * sc, math.pi / 2 - math.pi / 3); M_ = mul(add(Pa, Pb), .5)
assert close(dist(O, M_), 1 * sc)
f = Fig("amc14", "Concentric circles of radii 1 and 2; a chord of the outer circle tangent to the inner circle subtends an angle of 120 degrees at the center",
        "A chord of the outer circle is at distance $2\\cos\\frac\\alpha2$ from the center. It just touches the inner circle when $\\alpha=120^\\circ$ (shown); chords subtending more cut through it.",
        (-2.4, 2.4, -2.4, 2.4), width=260)
f.circle(O, 2 * sc, "given"); f.circle(O, sc, "given"); f.seg(Pa, Pb, "key"); f.seg(O, Pa, "key2"); f.seg(O, Pb, "key2"); f.seg(M_, (0.0, 2 * sc), "aux")
f.right(M_, O, Pb, 8); f.angle(O, Pa, Pb, 1, 34, "key2"); f.angle_label(O, Pa, Pb, "α", 34)
f.point(O, "O", at=-90)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_11.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
