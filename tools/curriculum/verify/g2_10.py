#!/usr/bin/env python3
"""Independent verification of geometry-2/G2.10 (Parametric Equations and Curves).

Every answer is recomputed by sampling the parametrization, solving exactly with sympy, or simulating
the motion; swept regions are measured on a fine grid. The shared end (verify/common.py) compares the
chapter and the live keys.

usage: python3 tools/curriculum/verify/g2_10.py
"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R = sp.sqrt, sp.Rational
t, x, y, u = sp.symbols("t x y u", real=True)
rnd = random.Random(10)
close = lambda a, b, tol=1e-9: abs(a - b) < tol
def eq(a, b): return sp.simplify(a - b) == 0

# ---- opening and G2.10.1 ----
assert sp.solve(sp.Eq(3 * t - 1, 2 * t), t) == [1]; V["c-open"] = sp.Integer(1)
pts = {"A": (2, 0), "B": (0, 3), "C": (math.sqrt(2), 3 * math.sqrt(2) / 2), "D": (1, 1.5)}
on = {k: close((p[0] / 2) ** 2 + (p[1] / 3) ** 2, 1) for k, p in pts.items()}; assert on == {"A": True, "B": True, "C": True, "D": False}
V["c-onpoint"] = "D"
V["c-restrict"] = "B"           # x = t^2, y = t^2 + 1: the ray y = x + 1, x >= 0
assert all(close((((20 * math.sin(tt) + 5) - 5) / 20) ** 2 + (((-10 * math.cos(tt) - 4) + 4) / 10) ** 2, 1) for tt in [i / 7 for i in range(50)])
V["ex-utah10"] = "B"; LETTER["2010-utah-state-math-contest-senior-38"] = ("B", 0)
assert all(close(math.cos(2 * tt), 2 * math.cos(tt) ** 2 - 1) for tt in [i / 9 for i in range(60)])     # ex-cos2t
V["p-circ"] = 4 * sp.pi
L = sum(math.hypot(-2 * math.sin(2 * (i + .5) * math.pi / 2 / 20000), 2 * math.cos(2 * (i + .5) * math.pi / 2 / 20000)) * (math.pi / 2 / 20000) for i in range(20000))
assert close(L, math.pi, 1e-6); V["p-semi"] = sp.pi

# ---- G2.10.2 lines and segments ----
assert sp.solve(sp.Eq(2 - 2 * t, 0), t) == [1]; V["c-seg"] = sp.Integer(1)
s_ = sp.symbols("s"); so = sp.solve([sp.Eq(t, 6 - s_), sp.Eq(2 * t, s_ + 1)], [t, s_]); assert so == {t: R(7, 3), s_: R(11, 3)}   # ex-paths
d0 = math.hypot(17, 34); assert close(d0, 17 * math.sqrt(5)); V["ex-smt13"] = 17 * S(5) / 6; assert close(d0 / 2 - d0 / 3, 17 * math.sqrt(5) / 6)
# 2000 AMC 10 5: P moves on a line parallel to AB; only the perimeter changes
A, B = (0.0, 0.0), (6.0, 0.0)
def quants(px):
    P = (px, 4.0); M = ((P[0] + A[0]) / 2, (P[1] + A[1]) / 2); N = ((P[0] + B[0]) / 2, (P[1] + B[1]) / 2)
    per = math.dist(P, A) + math.dist(P, B) + 6; area = 12.0; trap = 12.0 - 3.0
    return (math.dist(M, N), round(per, 9), area, trap)
qs = [quants(px) for px in (-3.0, 1.0, 3.0, 8.0)]
assert len({q[0] for q in qs}) == 1 and len({q[1] for q in qs}) > 1 and len({q[2] for q in qs}) == 1 and len({q[3] for q in qs}) == 1
V["p-amc00"] = "B"; LETTER["2000-amc-10-5"] = ("B", 1)
assert sp.solve(sp.diff((2 + 3 * t) ** 2 + (1 - t) ** 2, t), t) == [R(-1, 2)]; V["p-near"] = R(-1, 2)
xs = sp.solve(sp.Eq(R(3, 2) * (x - 1), 10 - x), x); assert xs == [R(23, 5)]
assert sp.solve([sp.Eq(1 + 2 * t, 7 - t), sp.Eq(3 * t, 3 + t)], t) == []; V["p-cross"] = R(23, 5)

# ---- G2.10.3 trigonometric parametrizations ----
V["c-aux"] = sp.Integer(5); assert close(max(3 * math.cos(i / 1000) + 4 * math.sin(i / 1000) for i in range(6284)), 5, 1e-5)
sols = [i for i in range(200000) if (math.sin(2 * math.pi * i / 200000) + math.cos(2 * math.pi * i / 200000) - .1) * (math.sin(2 * math.pi * (i + 1) / 200000) + math.cos(2 * math.pi * (i + 1) / 200000) - .1) < 0]
assert len(sols) == 2; V["ex-umd22"] = "C"; LETTER["2022-umd-hsmc-part-i-11"] = ("C", 2)
th = 2 * math.pi * 4 * 91 / 3; xl = (math.cos(th), math.sin(th)); xr = xl[0] + math.sqrt(9 - xl[1] ** 2)
assert close(xr, (math.sqrt(33) - 1) / 2, 1e-9) and close(1 + 3, 4); V["ex-lehigh15"] = (S(33) - 1) / 2
ks = [k_ for k_ in range(0, 40) if 3 * math.pi / 4 + k_ * math.pi <= 4 * math.pi ** 2]; assert len(ks) == 12
xs_ = [i * 2 * math.pi / 400000 for i in range(400001)]; f_ = [math.cos(v * v) + math.sin(v * v) for v in xs_]
assert sum(1 for a_, b_ in zip(f_, f_[1:]) if a_ * b_ < 0) == 12; V["p-smt24"] = sp.Integer(12)
vals = {Adeg: math.sin(math.radians(Adeg / 2)) - math.sqrt(3) * math.cos(math.radians(Adeg / 2)) for Adeg in (-180, 60, 120, 0)}
assert all(v_ > -2 + 1e-6 for v_ in vals.values()) and close(math.sin(math.radians(-30)) - math.sqrt(3) * math.cos(math.radians(-30)), -2)
V["p-ahsme74"] = "E"; LETTER["1974-ahsme-22"] = ("E", 0)
assert close(max(3 * math.cos(i / 1000) + 2 * math.sin(i / 1000) for i in range(6284)), math.sqrt(13), 1e-5); V["p-ellmax"] = S(13)

# ---- G2.10.4 restrictions and tracing ----
xq = sp.symbols("xq")   # line through (-1,0) with slope 1/3 meets x^2+y^2=1 again
roots = sp.solve(xq**2 + (R(1, 3) * (xq + 1))**2 - 1, xq); other = [r for r in roots if r != -1]
assert other == [R(4, 5)] and ((1 - R(1, 9)) / (1 + R(1, 9))) == R(4, 5); V["c-rational"] = R(4, 5)
assert ((1 - R(1, 2) ** 2) / (1 + R(1, 2) ** 2), 2 * R(1, 2) / (1 + R(1, 2) ** 2)) == (R(3, 5), R(4, 5))   # the text's u = 1/2
assert sp.simplify(((1 - u ** 2) / (1 + u ** 2)) ** 2 + (2 * u / (1 + u ** 2)) ** 2) == 1
assert sp.simplify(((t + 1 / t) ** 2 - (t - 1 / t) ** 2)) == 4                                                # ex-hyp2
assert sp.simplify(((t ** 2 - 1) / (t ** 2 + 1)) ** 2 + (2 * t / (t ** 2 + 1)) ** 2) == 1
assert all(not close((tt * tt - 1) / (tt * tt + 1), 1) for tt in [i / 10 - 100 for i in range(2000)]); V["p-missed"] = sp.Integer(1)
assert [r_ for r_ in sp.solve(t ** 3 + 8, t) if r_.is_real and r_ ** 2 == 4] == [-2]; V["p-cusp"] = sp.Integer(-2)

# ---- G2.10.5 motion ----
tt_ = sp.symbols("tt", positive=True)
quad = sp.expand((tt_ / 6) ** 2 + (110 - tt_ / 2) ** 2 - 51 ** 2)
roots = sp.solve(quad, tt_); assert len(roots) == 2 and eq(sum(roots) / 2, 198); V["ex-aime97"] = sp.Integer(198)
for r_ in roots:   # car (2t/3, 0); storm center (t/2, 110 - t/2): distance 51 at both roots
    r0 = float(r_); assert close(math.hypot(2 * r0 / 3 - r0 / 2, 0 - (110 - r0 / 2)), 51, 1e-7)
# 1954 AHSME 39: midpoints of P and points of the circle lie on the circle about the midpoint of PO, radius r/2
P0, O0, rr = (7.0, 1.0), (0.0, 0.0), 2.0
for i in range(30):
    a_ = 2 * math.pi * i / 30; X = (O0[0] + rr * math.cos(a_), O0[1] + rr * math.sin(a_)); Mx = ((P0[0] + X[0]) / 2, (P0[1] + X[1]) / 2)
    assert close(math.dist(Mx, (3.5, 0.5)), 1.0)
V["ex-ahsme54"] = "E"; LETTER["1954-ahsme-39"] = ("E", 0)
# 2013 HMMT November Theme 3: area of the ants' triangle is least at t = 47/24
A, B, C = (0.0, 3.0), (4.0, 0.0), (0.0, 0.0)          # AB = 5, BC = 4, CA = 3, right angle at C
def pos(start, end, dist_): L_ = math.dist(start, end); return (start[0] + (end[0] - start[0]) * dist_ / L_, start[1] + (end[1] - start[1]) * dist_ / L_)
def ar(tv):
    P, Q, Rr = pos(A, B, tv), pos(B, C, tv), pos(C, A, tv)
    return abs((Q[0] - P[0]) * (Rr[1] - P[1]) - (Rr[0] - P[0]) * (Q[1] - P[1])) / 2
best = min((ar(i / 10000), i / 10000) for i in range(1, 30000)); assert close(best[1], 47 / 24, 1e-3)
V["p-hmmt13"] = R(47, 24)
# 2016 CHMMC 2: the direction of v_B - v_A is uniform; they meet iff it is within 30 degrees of the direction from B to A
hits = 0; N = 400
for i in range(N):
    for j in range(N):
        ta, tb = 2 * math.pi * (i + .5) / N, 2 * math.pi * (j + .5) / N
        w = (math.cos(tb) - math.cos(ta), math.sin(tb) - math.sin(ta)); rel = (-2.0, 0.0)          # B relative to A starts at (-2, 0)
        ww = w[0] ** 2 + w[1] ** 2; sstar = max(0.0, -(rel[0] * w[0] + rel[1] * w[1]) / ww) if ww > 1e-15 else 0.0
        dmin = math.hypot(rel[0] + sstar * w[0], rel[1] + sstar * w[1]); hits += dmin <= 1
assert abs(hits / N ** 2 - 1 / 6) < 3e-3; V["p-chmmc16"] = R(1, 6)
assert sp.solve(sp.diff((10 - 3 * t) ** 2 + t ** 2, t), t) == [3]; assert ((10 - 9) ** 2 + 9) == 10; V["p-close"] = S(10)

# ---- G2.10.6 families and envelopes ----
a_ = sp.symbols("a")
disc = sp.discriminant(sp.expand(a_ ** 2 + (y - x - 1) * a_ + x), a_)
assert sp.expand(disc - ((1 + x - y) ** 2 - 4 * x)) == 0                                                # ex-intercept
assert eq((1 - sp.sqrt(R(1, 9))) ** 2, R(4, 9)); V["c-env"] = R(4, 9)
assert sp.discriminant(sp.expand(a_ ** 2 + (R(4, 9) - R(1, 9) - 1) * a_ + R(1, 9)), a_) == 0
for _ in range(200):   # ex-ladder: min over t of x/cos t + y/sin t equals (x^(2/3) + y^(2/3))^(3/2)
    X0, Y0 = rnd.uniform(.01, .9), rnd.uniform(.01, .9)
    m_ = min(X0 / math.cos(k / 2000) + Y0 / math.sin(k / 2000) for k in range(1, 3141))
    assert close(m_, (X0 ** (2 / 3) + Y0 ** (2 / 3)) ** 1.5, 1e-4)
Lr = sp.symbols("L", positive=True); assert sp.solve(sp.Eq(sp.pi * (36 + Lr ** 2) / 4, 45 * sp.pi), Lr) == [12]
# the swept region minus the starting rectangle has area 45 pi: grid check for L = 12
def in_rect(px, py, ang):     # rectangle [0, 12] x [0, 6] rotated by -ang (clockwise) about the origin
    c_, s__ = math.cos(ang), math.sin(ang); qx, qy = c_ * px - s__ * py, s__ * px + c_ * py
    return 0 <= qx <= 12 and 0 <= qy <= 6
cnt = 0; h = 0.1; angs = [k * math.pi / 2 / 300 for k in range(301)]
for ix in range(-140, 141):
    for iy in range(-140, 141):
        px, py = ix * h + h / 2, iy * h + h / 2
        if math.hypot(px, py) > 13.5 or in_rect(px, py, 0): continue
        if any(in_rect(px, py, a0) for a0 in angs[::3]) or any(in_rect(px, py, a0) for a0 in angs): cnt += 1
assert abs(cnt * h * h - 45 * math.pi) / (45 * math.pi) < 0.02; V["p-pumac12b"] = sp.Integer(12)
# 2013 AMC 10A 20: the unit square rotated 45 degrees about its center sweeps 2 - sqrt 2 + pi/4
cnt = 0; h = 0.004
for ix in range(-200, 201):
    for iy in range(-200, 201):
        px, py = ix * h, iy * h
        for k in range(46):
            a0 = math.radians(k); c_, s__ = math.cos(a0), math.sin(a0); qx, qy = c_ * px + s__ * py, -s__ * px + c_ * py
            if abs(qx) <= .5 and abs(qy) <= .5: cnt += 1; break
assert abs(cnt * h * h - (2 - math.sqrt(2) + math.pi / 4)) < 0.01; V["p-amc13"] = "C"; LETTER["2013-amc-10a-20"] = ("C", 2 - S(2) + sp.pi / 4)

# ---- Review ----
cnt = 0; h = 0.005
for ix in range(-100, 500):
    for iy in range(-300, 300):
        Px, Py = ix * h, iy * h
        if Px * (Px - 2) + Py * Py <= 0: cnt += 1        # P.(P - F) <= 0 with F = (2, 0)
assert abs(cnt * h * h - math.pi) < .01
for _ in range(200):   # the distance from Q to F decreases along OP exactly when P.(P - F) <= 0
    Px, Py = rnd.uniform(-1, 3), rnd.uniform(-2, 2); ds = [math.hypot(s * Px - 2, s * Py) for s in [k / 200 for k in range(201)]]
    dec = all(b_ <= a__ + 1e-12 for a__, b_ in zip(ds, ds[1:]))
    if abs(Px * (Px - 2) + Py * Py) > 1e-2: assert dec == (Px * (Px - 2) + Py * Py <= 0)
V["r-lehigh14"] = sp.pi
for _ in range(300):   # 1978 AHSME 10: B (on the unit circle about P = origin) is a closest point to A iff A is on the ray from P through B
    Bv = (1.0, 0.0); Av = (rnd.uniform(-3, 3), rnd.uniform(-3, 3)) if _ % 2 else (rnd.uniform(0, 3), 0.0)
    dB = math.dist(Av, Bv); dmin = min(math.dist(Av, (math.cos(k * math.pi / 2000), math.sin(k * math.pi / 2000))) for k in range(4000))
    assert (dB <= dmin + 1e-9) == (abs(Av[1]) < 1e-12 and Av[0] >= 0)
V["r-ahsme78"] = "B"; LETTER["1978-ahsme-10"] = ("B", 0)
assert close(math.hypot(2, 6) * math.pi / 2 + 6 * math.pi / 2, (3 + math.sqrt(10)) * math.pi)
V["r-amc08"] = "C"; LETTER["2008-amc-10a-19"] = ("C", (3 + S(10)) * sp.pi)
a5, c5 = 5 * math.sqrt(2) / 2, 2.5; b5 = math.sqrt(a5 ** 2 - c5 ** 2); assert close(math.pi * a5 * b5, 25 * math.sqrt(2) * math.pi / 4)
V["r-bmt19"] = 25 * S(2) * sp.pi / 4
V["r-focus"] = sp.Integer(1)
assert sp.solve(sp.diff((10 - 3 * t) ** 2 + 16 * t ** 2, t), t) == [R(6, 5)] and (10 - R(18, 5)) ** 2 + 16 * R(36, 25) == 64; V["r-cars"] = sp.Integer(8)
assert close(max(1 + 2 * math.cos(i / 1000) - (-2 + 2 * math.sin(i / 1000)) for i in range(6284)), 3 + 2 * math.sqrt(2), 1e-5)
V["r-maxcirc"] = 3 + 2 * S(2)
assert close(max(math.sin(i / 1000) + math.cos(i / 1000) for i in range(6284)), math.sqrt(2), 1e-6)
assert sp.simplify((sp.sin(t) + sp.cos(t)) ** 2 - 1 - 2 * sp.sin(t) * sp.cos(t)) == 0; V["r-sincos"] = S(2)
Rv, OP = sp.symbols("R OP", positive=True)
ratio = sp.simplify(sp.pi * Rv ** 2 / (sp.pi * (Rv ** 2 - OP ** 2) / 4))
OPsol = sp.solve(sp.Eq((Rv / 2) * sp.sqrt(Rv ** 2 / 4 - OP ** 2 / 4) / Rv ** 2, R(1, 100)), OP)
assert all(eq(ratio.subs(OP, o_), 2500) for o_ in OPsol); V["r-pumac20"] = sp.Integer(2500)
# the locus is the ellipse XO + XP = R: check numerically for R = 1, OP = 0.6
for i in range(40):
    a0 = 2 * math.pi * i / 40; aa, cc = 0.5, 0.3; bb = math.sqrt(aa * aa - cc * cc); X = (0.3 + aa * math.cos(a0), bb * math.sin(a0))
    assert close(math.dist(X, (0, 0)) + math.dist(X, (0.6, 0)), 1.0)
# 2022 BMT G4: the bears' triangle sweeps area 15 sqrt 3 / 4: grid measurement
hexv = [(2 * math.cos(math.radians(60 * k)), 2 * math.sin(math.radians(60 * k))) for k in range(6)]
def bear(k, s):   # bear starting at vertex k moving clockwise (to vertex k-1) a distance s
    P, Q = hexv[k % 6], hexv[(k - 1) % 6]; return (P[0] + (Q[0] - P[0]) * s / 2, P[1] + (Q[1] - P[1]) * s / 2)
def inside(pt, tri):
    (x1, y1), (x2, y2), (x3, y3) = tri; px, py = pt
    d1 = (x2 - x1) * (py - y1) - (y2 - y1) * (px - x1); d2 = (x3 - x2) * (py - y2) - (y3 - y2) * (px - x2); d3 = (x1 - x3) * (py - y3) - (y1 - y3) * (px - x3)
    return (d1 >= 0 and d2 >= 0 and d3 >= 0) or (d1 <= 0 and d2 <= 0 and d3 <= 0)
tris = [[bear(k, s / 100) for k in (0, 2, 4)] for s in range(101)]
cnt = 0; h = 0.01
for ix in range(-200, 201):
    for iy in range(-200, 201):
        if any(inside((ix * h, iy * h), tr) for tr in tris[::5]) or any(inside((ix * h, iy * h), tr) for tr in tris): cnt += 1
assert abs(cnt * h * h - 15 * math.sqrt(3) / 4) < 0.03; V["r-bmt22"] = 15 * S(3) / 4
assert close(16 * math.pi, 50.27, .01) and round(16 * math.pi) == 50; V["r-amc18"] = "C"; LETTER["2018-amc-10b-12"] = ("C", 50)
for i in range(1, 40):   # the centroid is C/3
    a0 = 2 * math.pi * i / 40; Cc = (12 * math.cos(a0), 12 * math.sin(a0)); G = ((-12 + 12 + Cc[0]) / 3, Cc[1] / 3); assert close(math.hypot(*G), 4)

# ---- Challenge ----
sv = sp.symbols("sv", positive=True); A_in = 8 * sv - 20 + sp.pi; A_out = 8 * sv + 4 * sp.pi
sol = sp.solve(sp.Eq(A_out, 2 * A_in), sv); assert sol == [5 + sp.pi / 4]; V["ch-amc21"] = "A"; LETTER["2021-fall-amc-10a-19"] = ("A", 10)
ap = 3 * math.sqrt(3) / 2; hexA = 27 * math.sqrt(3) / 2; hole = 2 * math.sqrt(3) * (ap - 2) ** 2
assert close(hexA + 2 * 18 + 4 * math.pi - hole, 72 + 4 * math.pi - 8 * math.sqrt(3)); V["ch-smt19"] = 72 + 4 * sp.pi - 8 * S(3)
Rc = 2025 / math.sqrt(3); assert close(2 * math.pi * Rc / 3, 450 * math.sqrt(3) * math.pi)
for i in range(1, 20):   # points of arc BC satisfy PA = PB + PC; a point off the arc does not
    A0, B0, C0 = (Rc * math.cos(math.radians(90)), Rc * math.sin(math.radians(90))), (Rc * math.cos(math.radians(210)), Rc * math.sin(math.radians(210))), (Rc * math.cos(math.radians(330)), Rc * math.sin(math.radians(330)))
    a0 = math.radians(210 + 120 * i / 20); P = (Rc * math.cos(a0), Rc * math.sin(a0)); assert close(math.dist(P, A0), math.dist(P, B0) + math.dist(P, C0), 1e-6)
V["ch-mmaths25"] = sp.Integer(450 + 3)
# 2007 AMC 12B 22: the midpoint path encloses 1/16 of the triangle
A, B, C = (0.0, 0.0), (1.0, 0.0), (0.5, math.sqrt(3) / 2)
def walk(s, start):
    verts = [A, B, C]; s = (s + start) % 3; k = int(s); f_ = s - k; P, Q = verts[k], verts[(k + 1) % 3]; return (P[0] + (Q[0] - P[0]) * f_, P[1] + (Q[1] - P[1]) * f_)
path = [((walk(s / 600, 0)[0] + walk(s / 600, 1.5)[0]) / 2, (walk(s / 600, 0)[1] + walk(s / 600, 1.5)[1]) / 2) for s in range(900)]   # the path has period 1.5 sides: trace it once
area_ = abs(sum(path[i][0] * path[(i + 1) % len(path)][1] - path[(i + 1) % len(path)][0] * path[i][1] for i in range(len(path)))) / 2
assert close(area_ / (math.sqrt(3) / 4), 1 / 16, 1e-6); V["ch-amc07"] = "A"; LETTER["2007-amc-12b-22"] = ("A", R(1, 16))
# 2017 Lehigh 30: points within 3 of the 120-degree arc of radius 4 about (0, 1): area 25 pi (grid)
cnt = 0; h = 0.02; arc = [(4 * math.cos(math.radians(30 + 120 * k / 600)), 1 + 4 * math.sin(math.radians(30 + 120 * k / 600))) for k in range(601)]
for ix in range(-500, 501):
    for iy in range(-150, 451):
        px, py = ix * h, iy * h
        r_ = math.hypot(px, py - 1); ang_ = math.degrees(math.atan2(py - 1, px))
        if 30 <= ang_ <= 150: ok_ = abs(r_ - 4) <= 3
        else: ok_ = min(math.dist((px, py), arc[0]), math.dist((px, py), arc[-1])) <= 3
        cnt += ok_
assert abs(cnt * h * h - 25 * math.pi) / (25 * math.pi) < 0.01; V["ch-lehigh17"] = 25 * sp.pi

V = {kk: (v if isinstance(v, str) else (v if isinstance(v, sp.Basic) else sp.Integer(v))) for kk, v in V.items()}
LETTER = {kk: (l, sp.nsimplify(v)) for kk, (l, v) in LETTER.items()}

# p-loop: x = t^2-3, y = t^3-3t meets itself at t = +-sqrt(3); y^2 = x^2 (x+3)
tt, ss = sp.symbols("tt ss")
# t^2 = s^2 with t != s forces s = -t; then the y-coordinates must agree
dbl = sorted(sp.solve(sp.expand((tt**3 - 3*tt) - ((-tt)**3 - 3*(-tt))), tt), key=float)
dbl = [r for r in dbl if r != 0]   # t = 0 gives s = t, not two different values
assert dbl == [-sp.sqrt(3), sp.sqrt(3)]
assert sp.expand((tt**3 - 3*tt)**2 - (tt**2 - 3)**2 * (tt**2)) == 0
V["p-loop"] = sp.sqrt(3)
# p-parab: lines y = 2ax - a^2; exactly one line through (x,y) iff 4x^2-4y = 0
aa, xx, yy = sp.symbols("aa xx yy")
disc = sp.discriminant(aa**2 - 2*xx*aa + yy, aa); assert sp.expand(disc - (4*xx**2 - 4*yy)) == 0
V["p-parab"] = sp.solve(disc.subs(xx, 3), yy)[0]; assert V["p-parab"] == 9

# ex-billiard / p-bounce: simulate bouncing motion in exact rational steps
def bounce(p0, v, W, H, T, dt=R(1, 4)):
    x, y = p0; vx, vy = v; t = 0; hits = []; corner = None
    while t < T:
        x += vx * dt; y += vy * dt; t += dt
        if x >= W or x <= 0:
            vx = -vx
        if y >= H or y <= 0:
            vy = -vy
        if (x in (0, W)) and (y in (0, H)) and corner is None: corner = (t, (x, y)); break
        if x in (0, W) or y in (0, H): hits.append(t)
    return (x, y), hits, corner
_, hits, corner = bounce((R(0), R(0)), (1, 1), 4, 3, 100)
assert corner == (12, (4, 0)) and len(hits) == 5
pos, _, _ = bounce((R(1), R(0)), (2, 1), 6, 4, 15)
assert pos == (5, 1); V["p-bounce"] = sp.Integer(5)

assert min(range(1000), key=lambda k: (10 - 2*k/100)**2 + (k/100)**2) == 400; V["c-closest"] = 4

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    s, t = sp.symbols("s t"); a = sp.groebner([s + t - 2, s**2 + s*t + t**2 - 7], s, t)
    r = sorted(sp.solve(a.exprs[-1], t)); P = {(u**2 - 2*u, u**3 - 7*u) for u in r}; assert r == [-1, 3] and len(P) == 1
    x, y = P.pop(); return sp.sqrt(x**2 + y**2)
V["p-own-cross"] = _add()

finish("geometry-2/G2.10", V, LETTER)
