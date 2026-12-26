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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def pol(f, a, b): return param(lambda t: mul(deg(t), f(math.radians(t))), a, b)   # r = f(theta), theta in degrees
def arc(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
cos, sin, pi = math.cos, math.sin, math.pi
Z = {"O": O, "P": mul(deg(30), 5)}; Z["H"] = (Z["P"][0], 0.0); assert near(Z["P"][1], 2.5)
keep(draw("c-open", "The ship 5 km from the station in the direction 30 degrees north of east", "The ship is $P$ and the station is $O$. The colored leg points north.", Z, given="OPHO", key="HP", right="H:OP", ang="O:HP=30°", lens="OP=5", names={"H": ""}, rad=34))
Z = {"O": O, "P": mul(deg(60), 2), "Q": mul(deg(-60), 2), "a": mul(deg(240), 1.4), "e": (2.0, 0.0)}
keep(draw("c-equiv", "The point (2, pi/3) and its reflection (2, -pi/3) in the polar axis", "The dashed ray faces $\\frac{4\\pi}3$. Going backwards along it by $2$ leads to $P$.", Z, key="OP", key2="OQ", aux="Oa Oe", circ=[(O, 2, "aux")], names={"P": "P", "Q": "(2, −π/3)", "O": ""}, hide="a e", at={"P": 45, "Q": -45}))
Z = {"O": O, "P": (-s, -1.0), "Q": (s, 1.0), "H": (-s, 0.0)}
keep(draw("c-quad", "The points (-root 3, -1) and (root 3, 1) on one line through the origin", "Both points are on the line through $O$ with slope $\\frac1{\\sqrt3}$. They face opposite ways.", Z, key="OP", aux="OQ PH", axes=(-2.5, 2.5, -1.7, 1.7), right="H:OP", names={"O": "", "P": "(−√3, −1)", "Q": "(√3, 1)", "H": ""}, at={"P": -60, "Q": 60}))
Z = {"O": O, "P": mul(deg(-30), 4), "a": mul(deg(150), 2.4), "H": (2 * s, 0.0)}; assert near(Z["P"][0], 2 * s)
keep(draw("p-conv1", "The point (-4, 5pi/6), which lies in the fourth quadrant", "The dashed ray faces $\\frac{5\\pi}6$. The radius $-4$ goes the other way.", Z, key="OP", aux="Oa PH", axes=(-2.8, 4.4, -2.7, 1.8), right="H:OP", lens="OP!=4", names={"O": "", "P": "P", "H": ""}, hide="a", at={"P": -30}))
Z = {"O": O, "B": (0.0, -20.0), "P": mul(deg(-30), 20), "H": (0.0, -10.0)}; assert near(Z["P"][1], -10)
keep(draw("p-ferris", "The Ferris wheel with its bottom point and the rider 10 feet above it", "The rider at $P$ is $10$ feet above the bottom $B$.", Z, given="OB", key="OP", aux="HP", circ=[(O, 20, g)], right="H:OP", ang="O:BP=60°", lens="OP=20; OH=10; HB=10", names={"H": ""}, at={"O": 90, "B": -90}, rad=20))
N = mul(deg(60), 2); Z = {"O": O, "N": N, "P": (4.0, 0.0), "a": add(N, mul(deg(150), 1.6))}; assert near(dot(sub(Z["P"], N), N), 0)
keep(draw("c-line", "The line at distance 2 from the pole in the direction pi/3, crossing the polar axis at P", "Triangle $ONP$ is a $30^\\circ$–$60^\\circ$–$90^\\circ$ triangle.", Z, given="OP", key="aP", key2="ON", right="N:OP", ang="O:PN=60°", lens="ON=2", names={"N": ""}, hide="a", at={"O": 200, "P": -20}))
Z = {"O": O, "A": (6.0, 0.0), "C": (3.0, 0.0), "P": mul(deg(40), 6 * cos(math.radians(40)))}
keep(draw("p-columbus17", "The circle r = 6 cos(theta) with diameter OA = 6 and a point P of it", "In the right triangle $OPA$, $OP=6\\cos\\theta$.", Z, given="OA", key="OP", aux="PA", circ=[("C", 3, g)], right="P:OA", ang="O:AP=θ", lens="OP=r", hide="C", at={"O": 180, "A": 0}, rad=34))
Z = {"C": (-.5, 1.0), "O": O}; R = math.sqrt(1.25)
keep(draw("p-utah12", "The circle x^2 + y^2 + x - 2y = 0 through the pole with center (-1/2, 1)", "The curve is a circle with center $(-\\frac12,1)$ through the pole.", Z, aux="CO", circ=[("C", R, "key")], axes=(-2.1, 1.2, -.6, 2.6), names={"C": "(−1/2, 1)", "O": ""}, at={"C": 60}))
Z = {"C": (2.0, 2 * s), "O": O, "T": (2.0, 2 * s + 4)}
keep(draw("p-center", "The circle of radius 4 through the pole with center (2, 2 root 3)", "The highest point is $4$ above the center.", Z, key="CT", aux="OC", circ=[("C", 4, g)], axes=(-2.8, 7, -1.4, 8.6), lens="CT=4; OC!=4", names={"C": "(2, 2√3)", "O": "", "T": ""}, at={"C": -20}))
Z5 = {"O": O}
keep(draw("c-petals", "The rose r = 3 sin(5 theta) with five petals", "The five petals of $r=3\\sin5\\theta$.", Z5, curves=[(pol(lambda t: 3 * sin(5 * t), 0, 180), "key")], axes=(-3.6, 3.6, -3.4, 3.6), names={"O": ""}))
def pol2(f, a, b, n=480): return [mul(deg(a + (b - a) * i / n), f(math.radians(a + (b - a) * i / n))) for i in range(n + 1)]
keep(draw("p-petals2", "The rose r = cos(4 theta) with eight petals", "The eight petals of $r=\\cos4\\theta$.", Z5, curves=[(pol2(lambda t: cos(4 * t), 0, 360), "key")], axes=(-1.25, 1.25, -1.25, 1.25), names={"O": ""}))
P = mul(deg(120), .5); Z = {"P": P, "Q": (P[0], -P[1]), "O": O}; assert near(P[0], -.25)
keep(draw("p-cardx", "The cardioid r = 1 + cos(theta) with its two leftmost points", "The leftmost points are at $\\theta=\\pm\\frac{2\\pi}3$. The cusp is at the origin.", Z, aux="PQ", curves=[(pol2(lambda t: 1 + cos(t), 0, 360), "key")], axes=(-.8, 2.4, -1.6, 1.6), names={"P": "", "Q": "", "O": ""}))
keep(draw("p-once", "The three-petal rose r = cos(3 theta) with the part traced for theta from 0 to pi/3 in color", "The colored part is traced for $0\\le\\theta\\le\\frac\\pi3$. It is one third of the rose.", Z5, curves=[(pol2(lambda t: cos(3 * t), 60, 180), g), (pol2(lambda t: cos(3 * t), 0, 60), "key")], axes=(-1, 1.3, -1.15, 1.15), names={"O": ""}))
Z = {"O": O, "A": (1.0, 0.0), "B": (5.0, 0.0), "M": (0.0, 3.0)}
keep(draw("p-roll", "The roll seen from the side: the tube of radius 1 cm, the outer circle of radius 5 cm and the average circle", "The layers average to a circle of diameter $6$ cm (dashed).", Z, key="OM", key2="AB", circ=[(O, 1, g), (O, 5, g), (O, 3, "aux")], lens="OM+=3; AB=4", names={k: "" for k in "OABM"}))
Z = {"O": O, "A": mul(deg(30), 4), "B": mul(deg(120), 3)}; Z["e"] = (3.0, 0.0)
keep(draw("c-tri", "The triangle with vertices at the pole, (4, pi/6) and (3, 2pi/3)", "The two directions are $90^\\circ$ apart.", Z, given="AB", key="OA OB", aux="Oe", right="O:AB", ang="O:eA=30°", lens="OA!=4; OB=3", names={"A": "", "B": "", "O": "O"}, hide="e", at={"O": 225}, rad=34))
c = (2.6, 2.2); V = [add(c, mul(deg(20 + 72 * k), 1.4)) for k in range(5)]; Z = {"C": c}; Z.update({"P" + "₁₂₃₄₅"[k]: V[k] for k in range(5)}); assert near(norm(sub(mul((sum(v[0] for v in V), sum(v[1] for v in V)), .2), c)), 0)
keep(draw("ex-columbus11", "A regular polygon centered at C with the vectors from C to its vertices", "A pentagon in place of the $503$-gon. The vectors from $C$ to the vertices add to zero.", Z, given="P₁-P₂-P₃-P₄-P₅-P₁", arrows=" ".join("C-P" + "₁₂₃₄₅"[k] for k in range(5)), axes=(-.4, 4.6, -.4, 4.2), at={"C": 128}))
Z = {"A": (0.0, 1.0), "B": (0.0, -1.0), "O": O}
keep(draw("p-meet", "The cardioids r = 1 + cos(theta) and r = 1 - cos(theta) with their three common points", "The three common points are the pole and two points on the vertical axis.", Z, curves=[(pol2(lambda t: 1 + cos(t), 0, 360), "key"), (pol2(lambda t: 1 - cos(t), 0, 360), "key2")], names={k: "" for k in "ABO"}))
pts = [a for a in (10, 50, 130, 170, 250, 290)]; assert all(near(abs(2 * sin(math.radians(3 * a))), 1) for a in pts); Z = {"p%d" % i: deg(a) for i, a in enumerate(pts)}; assert all(near(2 * sin(math.radians(3 * a)), 1) for a in pts)
keep(draw("p-rose", "The rose r = 2 sin(3 theta) and the circle r = 1 with their six common points", "Each of the three petals crosses the circle twice.", Z, circ=[(O, 1, g)], curves=[(pol2(lambda t: 2 * sin(3 * t), 0, 180), "key")], names={k: "" for k in Z}))
V = [mul(deg(60 * k), 1 + 2 * (k % 2)) for k in range(6)]; Z = {"v%d" % k: V[k] for k in range(6)}; Z["O"] = O; assert near(polyarea(V), 4.5 * s)
keep(draw("p-star", "The hexagon with vertices at distances 1 and 3 from the pole in turn", "Six triangles meet at the pole, each with sides $1$ and $3$ and a $60^\\circ$ angle.", Z, key="v0-v1-v2-v3-v4-v5-v0", aux=" ".join("O-v%d" % k for k in range(6)), fill="O-v0-v1", lens="O-v0!=1; O-v1=3", names={k: "" for k in Z}))
Z = {"O": O, "A": mul(deg(100), 50), "B": mul(deg(-40), 60), "S": (60.0, 0.0), "T": (50.0, 0.0)}; Z["A"] = mul(deg(-55), 50); Z["B"] = mul(deg(55), 60)
keep(draw("p-odell", "The two lanes with the runners' angles from the common starting line", "The angle at $O$ grows by $5$ radians per minute in each direction.", Z, given="OS", key="OA", key2="OB", circ=[(O, 50, "key"), (O, 60, "key2")], ang="O:AS", ang2="O:SB", lens="OA!=50; OB=60", names={"A": "", "B": "", "S": "", "T": ""}, at={"O": 180}))
el = pol2(lambda t: 3 / (1 + .5 * cos(t)), 0, 360); Z = {"O": O, "A": (2.0, 0.0), "B": (-6.0, 0.0)}
keep(draw("c-conic", "The ellipse r = 6/(2 + cos(theta)) with its focus at the pole and its major axis", "The vertices are $2$ and $6$ from the focus $O$.", Z, key="OA", key2="OB", curves=[(el, g)], lens="OA=2; OB=6", names={"A": "", "B": ""}, at={"O": -90}))
f = lambda t: 4 / (1 + 3 * cos(t)); l0 = math.degrees(math.acos(-1 / 3)); a = 100; b1 = pol2(f, -a, a); b2 = pol2(f, 123, 237); Z = {"O": O, "A": (1.0, 0.0), "B": (2.0, 0.0)}; assert near(f(pi), -2)
keep(draw("p-hyp", "The hyperbola r = 4/(1 + 3 cos(theta)) with a focus at the pole and its vertices (1, 0) and (2, 0)", "Both vertices are on the same side of the focus $O$.", Z, key="AB", curves=[(b1, g), (b2, g)], axes=(-4.5, 7, -8.6, 8.6), names={"A": "", "B": ""}, at={"O": 225}))
# a chord with pieces 2 and 6: p = 3, e cos = 1/2
e = .7; th = math.degrees(math.acos(.5 / e)); el = pol2(lambda t: 3 / (1 + e * cos(t)), 0, 360); Z = {"F": O, "A": mul(deg(th), 2), "B": mul(deg(th + 180), 6), "C": (0.0, 3.0), "D": (0.0, -3.0)}; assert near(3 / (1 - e * cos(math.radians(th))), 6)
keep(draw("p-harm", "An ellipse with semi-latus rectum 3 and a focal chord with pieces 2 and x", "The dashed chord is the latus rectum, $3$ on each side of $F$.", Z, key="FA", key2="FB", aux="CD", curves=[(el, g)], lens="FA=2; FB=x; FC!=3", names={k: "" for k in "ABCD"}, at={"F": -35}))
Z = {"F": O, "A": (0.0, 4.0), "B": (0.0, -4.0), "V": (-2.0, 0.0), "a": (-4.0, -4.6), "b": (-4.0, 4.6), "D": (-4.0, 4.0)}; f = lambda y: ((y * y - 16) / 8 + 0, y); assert near(f(4)[0], 0) and near(f(0)[0], -2)
keep(draw("p-latus", "The parabola with focus at the pole, its directrix x = -4 and the chord AB perpendicular to the axis", "$A$ is $4$ from the focus and $4$ from the directrix.", Z, given="ab", key="AB", aux="AD", curves=[(param(f, -5.2, 5.2), g)], lens="FA=4; FB=4; AD=4", names={"V": "", "D": ""}, hide="a b", at={"F": 0, "A": 60, "B": -60}))
Z = {"O": O, "A": mul(deg(30), 3), "B": mul(deg(150), 5)}; assert near(dist(Z["A"], Z["B"]), 7)
keep(draw("c-dist", "The points (3, pi/6) and (5, 5pi/6) with the pole", "The angle at the pole is $\\frac{5\\pi}6-\\frac\\pi6=\\frac{2\\pi}3$.", Z, given="OA OB", key="AB", ang="O:AB=2π/3", lens="OA!=3; OB=5", names={"A": "", "B": ""}, at={"O": -90}))
Z = {"O": O, "A": mul(deg(60), 12), "B": (9.0, 0.0)}; assert near(dist(Z["A"], Z["B"]) ** 2, 117)
keep(draw("ex-lehigh99", "The hands of length 12 and 9 with a 60-degree angle between them", "$d$ is the third side of a triangle.", Z, given="OA OB", key="AB", ang="O:BA=60°", lens="OA=12; OB=9; AB=d", names={k: "" for k in "OAB"}))
Z = {"O": O, "S": (1.0, 0.0), "A": deg(45), "B": deg(-45)}
keep(draw("p-amc09", "The circular track with the quarter in the picture, centered on the starting line", "The picture shows $\\frac18$ of the track on each side of the starting line $S$.", Z, aux="OA OB OS", circ=[(O, 1, g)], curves=[(arc(O, 1, -45, 45), "key")], ang="O:SA O:BS", names={"A": "", "B": ""}, at={"O": 180, "S": 0}))
Z = {"O": O, "A": mul(deg(15), 4), "B": mul(deg(75), 6)}; assert near(dist(Z["A"], Z["B"]), 2 * math.sqrt(7))
keep(draw("p-near", "Points at distances 4 and 6 from the pole, pi/3 apart", "Turning the triangle about $O$ does not change it.", Z, given="OA OB", key="AB", ang="O:AB=π/3", lens="OA!=4; OB=6", names={"A": "", "B": ""}, at={"O": 225}))
Z = {"O": O, "P": mul(deg(30), 4), "H": (0.0, 2.0), "z": (0.0, 3.6), "f": (2 * s, 0.0)}; assert near(Z["P"][1], 2)
keep(draw("c-sph", "The vertical plane through the z-axis and the point, with rho = 4 and phi = pi/3 from the z-axis", "The plane through the $z$-axis and $P$. The angle $\\varphi$ is measured from the $z$-axis.", Z, key="OP", key2="OH", aux="HP Oz Of", right="H:OP", ang="O:PH=π/3", lens="OP!=4", names={"H": ""}, hide="z f", tags=[((0.0, 3.6), "z", 180)], at={"O": 225}))
Z = {"C": O, "M": mul(deg(35), 1), "N": mul(deg(30), 1), "e": (1.0, 0.0), "n": (0.0, 1.0)}
keep(draw("p-utah18", "The meridian circle through both cities with their latitudes 30 and 35 degrees", "Memphis is $M$ and New Orleans is $N$, $5^\\circ$ apart on one great circle.", Z, key="CM", key2="CN", aux="Ce Cn", curves=[(arc(O, 1, -8, 98), g)], names={"C": ""}, hide="e n", at={"M": 65, "N": -15}))
pr = lambda x, y, z: add(add(mul((1.0, 0.0), y), mul((-.5, -.42), x)), (0.0, z))
A, B = pr(2, 0, 1), pr(0, 2, 3); Z = {"O": O, "A": A, "B": B, "A₀": pr(2, 0, 0), "B₀": pr(0, 2, 0), "C": pr(0, 2, 1), "x": pr(3, 0, 0), "y": pr(0, 2.7, 0), "z": (0.0, 3.2)}
keep(draw("p-cyl", "The points (2, 0, 1) and (0, 2, 3) with their shadows in the horizontal plane", "The shadows are $2\\sqrt2$ apart and the heights differ by $2$.", Z, key="AB", key2="ACB", given="O-A₀-B₀-O", aux="A-A₀ C-B₀ Ox Oy Oz", lens="CB=2; AC!=2√2", names={"A₀": "", "B₀": "", "C": "", "O": ""}, hide="x y z", at={"A": 160, "B": 60}))
Z = {"O": O, "H": (0.0, 3.0), "P": (3.0, 3.0), "Q": (-3.0, 3.0)}
keep(draw("p-cone", "The cone phi = pi/4 cut by the plane z = 3", "The radius of the circle equals its height above the vertex.", Z, given="OP OQ", key="HP", aux="OH", curves=[(param(lambda t: (3 * cos(math.radians(t)), 3 + .8 * sin(math.radians(t))), 0, 360), g)], ang="O:PH=45°", lens="HP=3; OH=3", names={"H": "", "P": "", "Q": ""}, at={"O": -90}))
Z = {"A": (1.0, 0.0), "B": (0.0, 1.0), "O": O, "P": (1.0, 1.0)}
keep(draw("p-lens2", "The circles r = 2 cos(theta) and r = 2 sin(theta) meeting at the pole and at (1, 1)", "The common chord $OP$ is seen at a right angle from each center.", Z, key="OP", aux="OAPBO", circ=[("A", 1, g), ("B", 1, g)], right="A:OP B:OP", names={"A": "", "B": ""}, at={"O": 225, "P": 45}))
Z = {"O": O, "A": (r2, r2), "B": (-r2, r2), "a": (-4.0, -r2), "b": (4.0, -r2), "c": (4.0, r2), "d": (-4.0, r2)}
keep(draw("p-ahsme94", "The 8 by 2 root 2 rectangle and the circle of radius 2 with the same center", "Each cap beyond a long side is seen at a right angle from $O$.", Z, given="abcda", key="OA OB", circ=[(O, 2, "key2")], right="O:AB", lens="OA!=2; bc=2√2; ab=8", names={"A": "", "B": ""}, hide="a b c d", at={"O": -90}))
Z = {"a": (3.0, 3.0), "b": (-3.0, 3.0), "c": (-3.0, -3.0), "d": (3.0, -3.0), "O": O, "M": (3.0, 0.0)}
keep(draw("p-amc21", "The region made of a square of side 6 and four half disks of radius 3", "A square of side $6$ and a half disk of radius $3$ on each side.", Z, aux="abcda", key="OM", curves=[(arc(mul(deg(90 * k), 3), 3, 90 * k - 90, 90 * k + 90), "key") for k in range(4)], axes=(-7, 7, -7, 7), lens="OM=3", names={"O": "", "M": ""}, hide="a b c d"))
Z = {"O": O, "P": (-3.0, -3 * s), "H": (-3.0, 0.0)}; assert near(norm(Z["P"]), 6)
keep(draw("r-conv", "The point (-3, -3 root 3) in the third quadrant with its reference triangle", "The point is $60^\\circ$ below the negative $x$-axis.", Z, key="OP", aux="PH", axes=(-4.2, 2.4, -6, 1.6), right="H:OP", ang="O:PH=60°", lens="OP=6; OH=3", names={"O": "", "P": "P", "H": ""}))
N = mul(deg(60), 2); Z = {"O": O, "N": N, "a": (-1.0, 5 / s), "b": (4.6, -.6 / s)}; assert near(pdist(O, Z["a"], Z["b"]), 2)
keep(draw("r-line", "The line at distance 2 from the pole in the direction pi/3", "The nearest point of the line is in the direction $\\frac\\pi3$.", Z, key="ab", key2="ON", axes=(-1.4, 5, -.8, 3.4), right="N:Oa", lens="ON=2", names={"O": "", "N": ""}, hide="a b"))
keep(draw("r-sym", "The cardioid r = 1 + sin(theta), pointing up", "The cardioid $r=1+\\sin\\theta$.", Z5, curves=[(pol2(lambda t: 1 + sin(t), 0, 360), "key")], axes=(-1.7, 1.7, -.7, 2.4), names={"O": ""}))
P = [mul(deg(30), .5), mul(deg(150), .5), (0.0, 1.0), O]; Z = dict(zip("PQRO", P))
keep(draw("r-meet", "The circle r = sin(theta) and the rose r = cos(2 theta) with their four common points", "The circle and the four-petal rose share the pole, the top point and two more.", Z, curves=[(pol2(lambda t: cos(2 * t), 0, 360), "key"), (pol2(lambda t: sin(t), 0, 180), "key2")], names={k: "" for k in "PQRO"}))
Z = {"O": O, "P": mul(deg(15), 2), "Q": mul(deg(75), 4), "S": mul(deg(135), 2)}; assert near(polyarea([Z[k] for k in "PQS"]), 3 * s)
keep(draw("r-tri", "The triangle PQS with the pole O below side PS", "Triangles $OPQ$ and $OQS$ cover triangle $PQS$ and also triangle $OPS$, which is subtracted.", Z, key="PQSP", aux="OP OQ OS", fill2="OPS", ang="O:PQ=60° O:QS=60°", lens="OP!=2; OS=2", at={"O": -90}, rad=20))
el = pol2(lambda t: 3 / (1 - .5 * cos(t)), 0, 360); th = math.degrees(math.acos(.5)); Z = {"O": O, "A": mul(deg(th), 4), "B": mul(deg(th + 180), 12 / 5)}; assert near(1 / 4 + 5 / 12, 2 / 3) and near(3 / (1 + .5 * .5), 12 / 5)
keep(draw("p-chord", "The ellipse r = 6/(2 - cos(theta)) with a chord through the pole, one piece of length 4", "The two pieces lie in opposite directions from the focus $O$.", Z, key="OA", key2="OB", curves=[(el, g)], lens="OA=4; OB=x", names={"A": "", "B": ""}, at={"O": -20}))
el = pol2(lambda t: 5 / (1 - 2 / 3 * cos(t)), 0, 360); Z = {"O": O, "A": (15.0, 0.0), "B": (-3.0, 0.0)}
keep(draw("r-conic", "The ellipse r = 15/(3 - 2 cos(theta)) with its focus at the pole and its major axis", "The vertices are $15$ and $3$ from the focus $O$.", Z, key="OA", key2="OB", curves=[(el, g)], lens="OA=15; OB=3", names={"A": "", "B": ""}, at={"O": -90}))
Z = {"O": O, "A": (2 * s, 2.0), "B": (-2 * s, 2.0), "H": (0.0, 2.0), "z": (0.0, 3.4)}; assert near(norm(Z["A"]), 4)
keep(draw("r-sph", "The two points in the vertical plane through the z-axis, each 4 from O and 60 degrees from the axis", "Both points are $4$ from $O$ and at $\\frac\\pi3$ to the $z$-axis, on opposite sides.", Z, given="OA OB", key="AB", aux="Oz", right="H:OA", ang="O:AH=60° O:HB=60°", lens="OA!=4; OB=4", names={"A": "", "B": "", "H": ""}, hide="z", tags=[((0.0, 3.4), "z", 180)], at={"O": -90}, rad=22))
Z = {"C": (1.0, -1.0), "O": O}
keep(draw("r-columbus17", "The circle r = 2 cos(theta) - 2 sin(theta) through the pole with center (1, -1)", "The circle with center $(1,-1)$ passes through the pole.", Z, aux="CO", circ=[("C", r2, "key")], axes=(-1, 3, -3, 1), names={"C": "(1, −1)", "O": ""}, at={"C": -45}))
Z = {"O": O, "S": (25.0, 0.0), "A": mul(deg(-20 / 25 * 180 / pi), 25)}
keep(draw("r-cayley16", "The circular track when Louise starts at S and Alain has driven 20 km clockwise to A", "When Louise starts at $S$, the arc from $S$ to $A$ is $20$ km. The rest of the track is the first gap to close.", Z, aux="OS OA", circ=[(O, 25, g)], curves=[(arc(O, 25, 0, 360 - 20 / 25 * 180 / pi), "key")], lens="OS=25", at={"O": 180, "S": 0, "A": -30}))
Z = {"O": O}
keep(draw("r-aime03", "Concentric circles of radii 1 to 6 with a radius", "The first six circles. Each colored ring lies between radii $k-1$ and $k$ with $k$ even.", {"O": O, "A": (6.0, 0.0)}, circ=[(O, r, g) for r in range(1, 7)] + [(O, 2 * k - .5, "key") for k in (1, 2, 3)], aux="OA", names={"O": "", "A": ""}))
fib = [1, 1, 2, 3, 5, 8, 13, 21]
# squares placed around: (x, y, side), then the quarter circle in each
sqs = []; x0 = y0 = 0.0; x1 = y1 = 1.0; sqs.append((0.0, 0.0, 1)); arcs = []
dirs = ["R", "U", "L", "D"]
for i, n in enumerate(fib[1:]):
    d = dirs[i % 4]
    if d == "R": sqs.append((x1, y0, n)); x1 += n
    elif d == "U": sqs.append((x1 - n, y1, n)); y1 += n
    elif d == "L": sqs.append((x0 - n, y1 - n, n)); x0 -= n
    else: sqs.append((x0, y0 - n, n)); y0 -= n
assert near((x1 - x0) * (y1 - y0), 714) and sum(n * n for _, _, n in sqs) == 714
cs = []; Z = {}
for i, (x, y, n) in enumerate(sqs):   # the arc's centre is the corner nearest the earlier squares, turning left all the way
    k = (i - 1) % 4; c_, a = {0: ((x, y + n), 270), 1: ((x, y), 0), 2: ((x + n, y), 90), 3: ((x + n, y + n), 180)}[k]; cs.append((arc(c_, n, a, a + 90), "key"))
    for j, p in enumerate(((x, y), (x + n, y), (x + n, y + n), (x, y + n))): Z["q%d_%d" % (i, j)] = p
for u, v in zip(cs, cs[1:]): assert near(dist(u[0][-1], v[0][0]), 0), "spiral"
keep(draw("r-chmmc15", "The 34 by 21 rectangle tiled by Fibonacci squares with the spiral of quarter circles", "The squares have sides $1,1,2,3,5,8,13,21$.", Z, given=" ".join("-".join("q%d_%d" % (i, j % 4) for j in range(5)) for i in range(8)), curves=cs, hide=" ".join(Z), lens="q7_0-q7_1=21"))
p_ = 1.0; m = 1.1; ys = [(4 / m + sg * math.sqrt(16 / m ** 2 + 16)) / 2 for sg in (1, -1)]; A, B = [(y * y / 4, y) for y in ys]; M = mid(A, B); Z = {"A": A, "B": B, "F": (1.0, 0.0), "M": M, "T": (-1.0, M[1]), "P": (-1.0, A[1]), "Q": (-1.0, B[1]), "a": (-1.0, B[1] - 1.2), "b": (-1.0, A[1] + .8)}; assert near(pdist(Z["F"], A, B), 0) and near(dist(M, Z["T"]), dist(A, B) / 2)
keep(draw("r-proof", "The parabola with a focal chord AB, the circle on diameter AB, and the distances to the directrix", "The distance from $M$ to the directrix is the average of $AF$ and $BF$.", Z, given="ab", key="AB", key2="MT", aux="AP BQ", circ=[("M", dist(A, M), "aux")], curves=[(param(lambda y: (y * y / 4, y), B[1] - .5, A[1] + .35), g)], right="T:Ma P:Ab Q:Ba", names={"P": "", "Q": "", "T": ""}, hide="a b", at={"F": -40, "M": 120}))
V = [mul(deg(a), .5) for a in (30, 60, 120, 150, 210, 240, 300, 330)]; Z = {"v%d" % i: v for i, v in enumerate(V)}; Z["O"] = O; assert near(polyarea(V), (1 + s) / 4)
keep(draw("ch-octagon", "The rose r = cos(2 theta) and the circle r = 1/2 with the octagon on their eight common points", "The central angles are $30^\\circ$ and $60^\\circ$ in turn.", Z, key="-".join("v%d" % (i % 8) for i in range(9)), aux="v0-O-v1", circ=[(O, .5, "aux")], curves=[(pol2(lambda t: cos(2 * t), 0, 360), g)], names={k: "" for k in Z}))
A = (2.0, 2 * r2); B = (.5, -r2); Z = {"O": O, "F": (1.0, 0.0), "A": A, "B": B}; assert near(dist(A, Z["F"]), 3) and near(dist(B, Z["F"]), 1.5) and near(polyarea([O, A, B]), 1.5 * r2)
keep(draw("ch-focal", "The parabola y^2 = 4x with the focal chord AB and the triangle OAB", "The pieces are $AF=3$ and $BF=\\frac32$.", Z, key="AB", aux="OA OB OF", fill="OAB", curves=[(param(lambda y: (y * y / 4, y), -2.6, 3.2), g)], lens="FA!=3; FB!=3/2", at={"O": 180, "F": -20}))
Z = {"O": O, "A": mul(deg(70), 2), "B": mul(deg(-50), 2), "C": mul(deg(120), 2), "D": mul(deg(220), 2), "T": deg(10)}; assert near(pdist(O, Z["A"], Z["B"]), 1)
keep(draw("ch-hmmt20c8", "The two circles with a quadrilateral one of whose sides touches the inner circle", "A side whose arc is one third of the circle just touches $\\Gamma_1$.", Z, given="ACDB", key="AB", aux="OA OB OT", circ=[(O, 1, g), (O, 2, g)], right="T:OA", ang="O:BA=120°", names={"T": ""}, at={"O": 180}, rad=18))
W_ = [O]; dr = [(1, 0), (0, 1), (-1, 0), (0, -1)]; k = 0; n = 1
while len(W_) < 12:
    W_.append(add(W_[-1], mul(dr[k % 4], float(n)))); k += 1; n = k // 2 + 1
Z = {"w%d" % i: p for i, p in enumerate(W_)}; Z["O"] = O; Z["E"] = W_[-1]
keep(draw("ch-amc15", "The start of the ant's square spiral", "The first sides have lengths $1,1,2,2,3,3,4,4,\\dots$.", Z, key="-".join("w%d" % i for i in range(12)), lens="w4-w5=3; w5-w6=3; w6-w7=4; w7-w8=4", names={"O": "", "E": ""}, hide=" ".join("w%d" % i for i in range(12)) + " E"))
hx = [mul(deg(120 - 60 * i + 60), 2) for i in range(6)]; Z = {k: hx[i] for i, k in enumerate("ABCDEF")}; A = Z["A"]
X = [q for q in line_circle(Z["B"], unit(sub(Z["C"], Z["B"])), A, 3)]; t = max(X); Z["P"] = pt(Z["B"], unit(sub(Z["C"], Z["B"])), t); Q_ = [pt(Z["B"], unit(sub(Z["E"], Z["B"])), u) for u in line_circle(Z["B"], unit(sub(Z["E"], Z["B"])), A, 3)]; Z["Q"] = [q for q in Q_ if dist(q, Z["B"]) < 4 and dot(sub(q, Z["B"]), sub(Z["E"], Z["B"])) > 0][0]
assert near(dist(A, Z["P"]), 3) and near(dist(A, Z["Q"]), 3)
keep(draw("ch-hmmt20g5", "The regular hexagon of side 2 with the circle of radius 3 about A and the quadrilateral BCDE", "The circle crosses the sides $BC$ and $BE$ of the quadrilateral.", Z, given="ABCDEFA", key="BCDEB", aux="AP AQ", circ=[("A", 3, "key2")], names={"P": "", "Q": ""}, lens="AP=3"))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
N11 = {"O": (0.0, 0.0), "P": mul(deg(15), 6.0), "Q": mul(deg(135), 4.0), "X": (6.5, 0.0), "R": mul(deg(-45), 3.0)}; assert near(dist(N11["P"], N11["Q"]) ** 2, 76)
keep(draw("p-names", "The points P and Q with the pole O; the ray at angle -pi/4 is opposite to the ray OQ", "$Q$ lies opposite the ray at the angle $-\\frac\\pi4$.", N11, given="OP OQ", key="PQ", aux="OX OR", ang="O:PQ", hide="XR", at={"O": -110, "P": 10, "Q": 160}, lens="OP=6; OQ=4"))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/g2_11.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
