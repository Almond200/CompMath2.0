#!/usr/bin/env python3
"""Independent verification of every answer in geometry-2/G2.11 (Polar Coordinates and Polar Graphs).

Each value is recomputed from the problem's data: points are converted to Cartesian coordinates, curves are
sampled or solved in Cartesian form, intersections are found by a fine search over both representations, and
areas are measured on grids where a decomposition is claimed. Then the chapter's answers and the live archive
keys are compared (common.finish).

usage: python3 tools/curriculum/verify/g2_11.py
"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R, pi = sp.sqrt, sp.Rational, sp.pi
rnd = random.Random(11)
close = lambda a, b, tol=1e-9: abs(a - b) < tol
P = lambda r, t: (r * math.cos(t), r * math.sin(t))          # polar -> Cartesian, any sign of r
dist = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1])

def polar_points(f, n=200000, t0=0.0, t1=2 * math.pi):
    """Cartesian points of the polar curve r = f(t), t in [t0, t1)."""
    return [P(f(t0 + (t1 - t0) * k / n), t0 + (t1 - t0) * k / n) for k in range(n)]

def on_curve(pt, f, tol=1e-7):
    """Is pt on r = f(theta) under SOME representation (r, theta) or (-r, theta + pi), or at the pole?"""
    x, y = pt; r = math.hypot(x, y); th = math.atan2(y, x)
    if r < tol: return any(abs(f(2 * math.pi * k / 20000)) < 1e-3 for k in range(20000))
    return any(abs(f(th + 2 * math.pi * k) - r) < tol or abs(f(th + math.pi + 2 * math.pi * k) + r) < tol for k in range(-2, 3))

def common_points(f, g, n=400000):
    """Points of r = f and r = g, found by solving for theta on f's curve where the point is also on g; deduplicated."""
    found = []
    for k in range(n):
        t = 2 * math.pi * k / n; t2 = 2 * math.pi * (k + 1) / n
        # same theta, and theta vs theta + pi (negative radius)
        for h in (lambda s: f(s) - g(s), lambda s: f(s) + g(s + math.pi)):
            a, b = h(t), h(t2)
            if a == 0 or a * b < 0:
                lo, hi = t, t2
                for _ in range(60):
                    mid = (lo + hi) / 2
                    if h(lo) * h(mid) <= 0: hi = mid
                    else: lo = mid
                pt = P(f(lo), lo)
                if all(dist(pt, q) > 1e-6 for q in found): found.append(pt)
    # the pole: on both curves when each has a zero
    if any(abs(f(2 * math.pi * k / 100000)) < 1e-4 for k in range(100000)) and any(abs(g(2 * math.pi * k / 100000)) < 1e-4 for k in range(100000)):
        if all(dist((0, 0), q) > 1e-6 for q in found): found.append((0.0, 0.0))
    return found

def grid_area(inside, box, h):
    x0, x1, y0, y1 = box; cnt = 0; nx, ny = int((x1 - x0) / h), int((y1 - y0) / h)
    for i in range(nx):
        for j in range(ny):
            if inside(x0 + (i + .5) * h, y0 + (j + .5) * h): cnt += 1
    return cnt * h * h

# ---------------- opening and G2.11.1 ----------------
V["c-open"] = R(5, 2); assert close(P(5, math.radians(30))[1], 2.5)
base = P(2, math.pi / 3)
reps = {"A": (2, 7 * math.pi / 3), "B": (-2, 4 * math.pi / 3), "C": (-2, -2 * math.pi / 3), "D": (2, -math.pi / 3)}
same = {k: dist(P(*v), base) < 1e-12 for k, v in reps.items()}; assert same == {"A": True, "B": True, "C": True, "D": False}
V["c-equiv"] = "D"
th = math.atan2(-1, -math.sqrt(3)) % (2 * math.pi); assert close(th, 7 * math.pi / 6); V["c-quad"] = 7 * pi / 6
# 2003 Lehigh 24: midpoint of (8, 5pi/12) and (8, -3pi/12) is (4, pi/12)
M = tuple((a + b) / 2 for a, b in zip(P(8, 5 * math.pi / 12), P(8, -3 * math.pi / 12)))
assert close(math.hypot(*M), 4) and close(math.atan2(M[1], M[0]), math.pi / 12)
V["p-conv1"] = 2 * S(3); assert close(P(-4, 5 * math.pi / 6)[0], 2 * math.sqrt(3))
# 2002 AMC 10B 24: height above the bottom after t seconds is 20 - 20 cos(2 pi t / 60); 10 feet at t = 10
tt = next(k / 1000 for k in range(1, 60000) if 20 - 20 * math.cos(2 * math.pi * (k / 1000) / 60) >= 10)
assert close(tt, 10, 2e-3); V["p-ferris"] = "D"; LETTER["2002-amc-10b-24"] = ("D", 10)

# ---------------- G2.11.2 lines and circles ----------------
# r cos(theta - pi/3) = 2 meets the x-axis (theta = 0) at r = 4
assert close(2 / math.cos(-math.pi / 3), 4); V["c-line"] = sp.Integer(4)
for _ in range(200):   # the line r cos(theta - phi) = d is the set of points whose projection on the unit normal is d
    phi, d, t = rnd.uniform(0, 6.3), rnd.uniform(.5, 3), rnd.uniform(-1.5, 1.5)
    th_ = phi + t; r_ = d / math.cos(th_ - phi); x, y = P(r_, th_); assert close(x * math.cos(phi) + y * math.sin(phi), d, 1e-8)
for _ in range(200):   # r = 2a cos theta + 2b sin theta is the circle about (a, b) through the pole
    a, b, t = rnd.uniform(-2, 2), rnd.uniform(-2, 2), rnd.uniform(0, 6.3)
    x, y = P(2 * a * math.cos(t) + 2 * b * math.sin(t), t); assert close(math.hypot(x - a, y - b), math.hypot(a, b), 1e-9)
# 2013 Utah senior 30: 2r = cos theta is the circle about (1/4, 0) of radius 1/4 (choice A)
assert all(close(math.hypot(x - .25, y), .25) for x, y in polar_points(lambda t: math.cos(t) / 2, 500))
# 2009 Columbus 22: r = csc(theta + pi/3) is y = -sqrt3 x + 2 (D)
for k in range(1, 50):
    t = -math.pi / 3 + math.pi * k / 50; x, y = P(1 / math.sin(t + math.pi / 3), t); assert close(y, -math.sqrt(3) * x + 2, 1e-8)
# 2017 Columbus 25: r = 6 cos theta has radius 3 (D)
assert all(close(math.hypot(x - 3, y), 3) for x, y in polar_points(lambda t: 6 * math.cos(t), 500)); V["p-columbus17"] = "D"; LETTER["2017-columbus-state-tournament-25"] = ("D", 3)
# 2012 Utah senior 24: r = 2 sin theta - cos theta satisfies x^2 + y^2 + x - 2y = 0 (c)
assert all(close(x * x + y * y + x - 2 * y, 0) for x, y in polar_points(lambda t: 2 * math.sin(t) - math.cos(t), 500))
V["p-utah12"] = "C"; LETTER["2012-utah-state-math-contest-senior-24"] = ("C", 0)
# own: r = 4 cos theta + 4 sqrt3 sin theta: highest point
ys = [y for x, y in polar_points(lambda t: 4 * math.cos(t) + 4 * math.sqrt(3) * math.sin(t), 200000)]
assert close(max(ys), 2 * math.sqrt(3) + 4, 1e-7); V["p-center"] = 2 * S(3) + 4

# ---------------- G2.11.3 graphing ----------------
def petals(f, n=200000):
    """Count petals of a rose: the number of distinct maximal arcs between zeros of r, counted as point sets."""
    arcs, cur, start = [], [], None
    ts = [2 * math.pi * k / n for k in range(n)]
    sgn = lambda v: 1 if v > 0 else -1
    # find zero crossings, then the midpoint direction of each arc as a Cartesian point (dedupe retraced arcs)
    zs = [ts[k] for k in range(n) if sgn(f(ts[k])) != sgn(f(ts[(k + 1) % n]))]
    mids = []
    for i in range(len(zs)):
        a, b = zs[i], zs[(i + 1) % len(zs)] + (2 * math.pi if i + 1 == len(zs) else 0)
        m = (a + b) / 2; pt = P(f(m), m)
        if all(dist(pt, q) > 1e-6 for q in mids): mids.append(pt)
    return len(mids)
assert petals(lambda t: 3 * math.sin(5 * t)) == 5; V["c-petals"] = sp.Integer(5)
assert petals(lambda t: math.cos(4 * t)) == 8; V["p-petals2"] = sp.Integer(8)
assert petals(lambda t: math.cos(2 * t)) == 4 and petals(lambda t: math.cos(3 * t)) == 3
xs = [x for x, y in polar_points(lambda t: 1 + math.cos(t), 200000)]; assert close(min(xs), -.25, 1e-8); V["p-cardx"] = R(-1, 4)
# r = cos 3 theta: [0, pi] traces the whole curve (the second half retraces), and no shorter interval does
full = polar_points(lambda t: math.cos(3 * t), 3000, 0, 2 * math.pi)
half = polar_points(lambda t: math.cos(3 * t), 30000, 0, math.pi)
assert max(min(dist(p, q) for q in half[::10]) for p in full[::10]) < 2e-3
part = polar_points(lambda t: math.cos(3 * t), 30000, 0, 0.95 * math.pi)
assert max(min(dist(p, q) for q in part[::10]) for p in full[::10]) > 2e-2; V["p-once"] = pi
# r = 1 + 2 cos theta: the inner loop meets the x-axis at x = 1 (theta = pi gives r = -1), rightmost point x = 3
assert close(P(1 + 2 * math.cos(math.pi), math.pi)[0], 1) and close(max(x for x, y in polar_points(lambda t: 1 + 2 * math.cos(t), 20000)), 3, 1e-6)
# r = theta over all real theta is symmetric about the y-axis: (theta, pi - theta) reflects to a point of the other arm
sp_pts = polar_points(lambda t: t, 400, -12.0, 12.0); assert all(on_curve((-x, y), lambda t: t, 1e-7) for x, y in sp_pts if math.hypot(x, y) < 6)
# r = sin 2 theta is symmetric about the x-axis although r(-theta) = -r(theta)
pts = polar_points(lambda t: math.sin(2 * t), 4000)
assert all(on_curve((x, -y), lambda t: math.sin(2 * t), 1e-9) for x, y in pts[::40])
# 1987 AHSME 13: 600 circles with diameters evenly spaced from 2 to 10 cm: total length 36 pi metres
L = sum(math.pi * (2 + 8 * k / 599) for k in range(600)) / 100; assert close(L, 36 * math.pi, 1e-9)
V["p-roll"] = "A"; LETTER["1987-ahsme-13"] = ("A", 36 * pi)

# ---------------- G2.11.4 intersections and areas ----------------
# r = 2 and r = 4 sin theta meet at (2, pi/6), (2, 5pi/6) only
cp = common_points(lambda t: 2.0, lambda t: 4 * math.sin(t)); assert len(cp) == 2
assert all(any(dist(p, P(2, a)) < 1e-6 for p in cp) for a in (math.pi / 6, 5 * math.pi / 6))
# r = cos theta and r = sin theta: theta = pi/4 and the pole
assert len(common_points(math.cos, math.sin)) == 2
# r = 2 cos 2 theta and r = 1: eight points
assert len(common_points(lambda t: 2 * math.cos(2 * t), lambda t: 1.0)) == 8
assert len(common_points(lambda t: 1 + math.cos(t), lambda t: 1 - math.cos(t))) == 3; V["p-meet"] = sp.Integer(3)
assert len(common_points(lambda t: 2 * math.sin(3 * t), lambda t: 1.0)) == 6; V["p-rose"] = sp.Integer(6)
def shoelace(pts): return abs(sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts)))) / 2
assert close(shoelace([(0, 0), P(4, math.pi / 6), P(3, 2 * math.pi / 3)]), 6); V["c-tri"] = sp.Integer(6)
star = [P(1 if k % 2 == 0 else 3, k * math.pi / 3) for k in range(6)]; assert close(shoelace(star), 9 * math.sqrt(3) / 2); V["p-star"] = 9 * S(3) / 2
# 2011 Columbus 45: the sum of f over the vertices of a regular 503-gon about (26, 22) is 503 f(26, 22) = 2012
for _ in range(5):
    R0, ph = rnd.uniform(1, 9), rnd.uniform(0, 6.3)
    tot = sum(23 * (26 + R0 * math.cos(ph + 2 * math.pi * k / 503)) - 27 * (22 + R0 * math.sin(ph + 2 * math.pi * k / 503)) for k in range(503))
    assert close(tot, 2012, 1e-7)
# 2006 AMC 10A 15: angular speeds 5 rad/min each, in opposite directions: they pass when the angle between them
# is a multiple of 2 pi; in 30 minutes the relative angle is 300 radians: 47 passes
assert close(250 / 50, 5) and close(300 / 60, 5) and math.floor(300 / (2 * math.pi)) == 47
V["p-odell"] = "D"; LETTER["2006-amc-10a-15"] = ("D", 47)

# ---------------- G2.11.5 polar conics ----------------
for e in (0.5, 1.0, 2.0):   # r = ed/(1 + e cos theta): distance to the pole = e * distance to the line x = d
    d = 3.0
    for k in range(1, 400):
        t = -math.pi + 2 * math.pi * k / 400; den = 1 + e * math.cos(t)
        if abs(den) < 1e-3: continue
        r_ = e * d / den; x, y = P(r_, t); assert close(math.hypot(x, y), e * abs(d - x), 1e-8)
assert close(6 / 3 + 6 / 1, 8); V["c-conic"] = sp.Integer(8)            # r = 6/(2 + cos theta): r(0) = 2, r(pi) = 6
for _ in range(200):   # focal chord: 1/r(theta) + 1/r(theta + pi) = 2/(ed)
    e, d, t = rnd.uniform(.1, .9), rnd.uniform(.5, 3), rnd.uniform(0, 6.3)
    assert close(1 / (e * d / (1 + e * math.cos(t))) + 1 / (e * d / (1 + e * math.cos(t + math.pi))), 2 / (e * d), 1e-9)
xh = sp.symbols("xh", positive=True); assert sp.solve(sp.Eq(R(1, 2) + 1 / xh, R(2, 3)), xh) == [6]; V["p-harm"] = sp.Integer(6)
# 2014 HMMT November Theme 9: A1 is at distance 4 sqrt3 - 6 from A; perimeter 66 - 36 sqrt3
A, B, C = (0.0, math.sqrt(3)), (-1.0, 0.0), (1.0, 0.0)
lo, hi = 0.0, 2.0
for _ in range(80):   # point on AB at distance s from A, equidistant from A and line BC (y = 0)
    mid = (lo + hi) / 2; pt = (A[0] + (B[0] - A[0]) * mid / 2, A[1] + (B[1] - A[1]) * mid / 2)
    if mid - pt[1] < 0: lo = mid
    else: hi = mid
assert close(lo, 4 * math.sqrt(3) - 6, 1e-9)
dline = math.sqrt(3) - lo * math.cos(math.pi / 6)           # distance from line A1A2 to BC
inr = dline - math.sqrt(3) / 3                                # distance from the center to that line
assert close(6 * math.sqrt(3) * inr, 66 - 36 * math.sqrt(3), 1e-9)
# 2021 Columbus 15: focus (0,0), directrix x/3 + y/4 = 1: (3x - 4y)^2 + 24(4x + 3y) = 144 = 12^2, a/b = 2 (B)
x, y = sp.symbols("x y")
lhs = sp.expand(25 * (x ** 2 + y ** 2) - (12 - 4 * x - 3 * y) ** 2)
assert sp.expand(lhs - ((3 * x - 4 * y) ** 2 + 24 * (4 * x + 3 * y) - 144)) == 0
V["p-columbus21"] = "B"; LETTER["2021-columbus-state-tournament-15"] = ("B", 2)
# r = 4/(1 + 3 cos theta): vertices at x = 1 (theta = 0) and x = 2 (theta = pi, r = -2)
assert close(P(4 / (1 + 3), 0)[0], 1) and close(P(4 / (1 - 3), math.pi)[0], 2); V["p-hyp"] = sp.Integer(1)
# parabola r = 4/(1 - cos theta): latus rectum length 2 * r(pi/2) = 8
V["p-latus"] = sp.Integer(8); assert close(2 * 4 / (1 - math.cos(math.pi / 2)), 8)

# ---------------- G2.11.6 distances and sectors ----------------
assert close(dist(P(3, math.pi / 6), P(5, 5 * math.pi / 6)), 7); V["c-dist"] = sp.Integer(7)
assert close(math.sqrt(144 + 81 - 2 * 12 * 9 * .5), 3 * math.sqrt(13))     # 1999 Lehigh 14
# 2014 AMC 10B 19: chord of the radius-2 circle meets the radius-1 circle iff the central angle is in (120, 240) degrees
hits = sum(1 for k in range(36000) if 2 * abs(math.cos(math.radians(k / 100) / 2)) < 1)
assert close(hits / 36000, 1 / 3, 1e-3)
# 2024 AMC 8 18: 3 pi + 5 pi x = pi + 5 pi (1 - x): x = 3/10 of a turn, 108 degrees (A)
xs_ = sp.symbols("xs_"); assert sp.solve(sp.Eq(3 + 5 * xs_, 1 + 5 * (1 - xs_)), xs_) == [R(3, 10)]
V["p-amc24"] = "A"; LETTER["2024-amc-8-18"] = ("A", 108)
# 2009 AMC 10B 23: during minute 10 to 11 both are in the picture (a quarter of the track centred on the line) 3/16 of the time
inpic = lambda frac: min(frac % 1, 1 - frac % 1) <= 1 / 8
cnt = sum(1 for k in range(600000) if inpic((600 + 60 * k / 600000) / 90) and inpic((600 + 60 * k / 600000) / 80))
assert close(cnt / 600000, 3 / 16, 1e-4); V["p-amc09"] = "C"; LETTER["2009-amc-10b-23"] = ("C", R(3, 16))
assert close(dist(P(4, .7), P(6, .7 + math.pi / 3)), 2 * math.sqrt(7)); V["p-near"] = 2 * S(7)

# ---------------- G2.11.7 cylindrical and spherical ----------------
sph = lambda rho, th_, ph_: (rho * math.sin(ph_) * math.cos(th_), rho * math.sin(ph_) * math.sin(th_), rho * math.cos(ph_))
assert close(sph(4, math.pi / 3, math.pi / 3)[2], 2); V["c-sph"] = sp.Integer(2)
# 2018 AMC 12B 23: angle ACB is 120 degrees (C)
Ap, Bp = sph(1, math.radians(110), math.radians(90)), sph(1, math.radians(-115), math.radians(45))
assert close(math.degrees(math.acos(sum(a * b for a, b in zip(Ap, Bp)))), 120); LETTER["2018-amc-12b-23"] = ("C", 120)
# 2018 Utah senior 7: 5 degrees of a great circle of radius 3960: 110 pi (a)
assert close(3960 * math.radians(5), 110 * math.pi); V["p-utah18"] = "A"; LETTER["2018-utah-state-math-contest-senior-7"] = ("A", 110 * pi)
cyl = lambda r_, th_, z_: (r_ * math.cos(th_), r_ * math.sin(th_), z_)
assert close(math.dist(cyl(2, 0, 1), cyl(2, math.pi / 2, 3)), 2 * math.sqrt(3)); V["p-cyl"] = 2 * S(3)
assert close(3 * math.tan(math.pi / 4), 3); V["p-cone"] = 9 * pi                  # the cone phi = pi/4 at height 3: radius 3

# ---------------- G2.11.8 signed radii and exact regions ----------------
for _ in range(300):   # the distance formula holds for signed radii (dot product)
    r1, r2, t1, t2 = rnd.uniform(-3, 3), rnd.uniform(-3, 3), rnd.uniform(0, 6.3), rnd.uniform(0, 6.3)
    assert close(dist(P(r1, t1), P(r2, t2)) ** 2, r1 * r1 + r2 * r2 - 2 * r1 * r2 * math.cos(t1 - t2), 1e-9)
# the lens inside r = 2 and r = 4 sin theta: 8 pi/3 - 2 sqrt3
lens = grid_area(lambda x, y: x * x + y * y <= 4 and x * x + (y - 2) ** 2 <= 4, (-2, 2, 0, 2), .002)
assert abs(lens - (8 * math.pi / 3 - 2 * math.sqrt(3))) < 2e-3
# 2016 AMC 10B 21: x^2 + y^2 = |x| + |y| encloses pi + 2 (B)
a16 = grid_area(lambda x, y: x * x + y * y <= abs(x) + abs(y), (-1.3, 1.3, -1.3, 1.3), .002); assert abs(a16 - (math.pi + 2)) < 3e-3
# 1994 AHSME 17: circle of radius 2 with |y| <= sqrt 2: 2 pi + 4 (D)
a94 = grid_area(lambda x, y: x * x + y * y <= 4 and abs(y) <= math.sqrt(2) and abs(x) <= 4, (-2, 2, -2, 2), .002); assert abs(a94 - (2 * math.pi + 4)) < 3e-3
V["p-ahsme94"] = "D"; LETTER["1994-ahsme-17"] = ("D", 2 * pi + 4)
# 2004 AMC 10B 25: unit circle about the origin, circles of radius 2 about (0, sqrt3) and (0, -sqrt3) (tangent at A, B = (+-1, 0)?)
# the small circle's diameter AB lies on the x-axis: A = (-1, 0), B = (1, 0); each big circle is internally tangent at one of them,
# so its center is on the line through the tangency point and the small center: (1, 0) for the one tangent at A, (-1, 0) for B.
a04 = grid_area(lambda x, y: x * x + y * y > 1 and (x - 1) ** 2 + y * y <= 4 and (x + 1) ** 2 + y * y <= 4, (-2, 2, -2, 2), .002)
assert abs(a04 - (5 * math.pi / 3 - 2 * math.sqrt(3))) < 3e-3; V["p-amc04b"] = "B"; LETTER["2004-amc-10b-25"] = ("B", 5 * pi / 3 - 2 * S(3))
# 2021 Spring AMC 10A 19: x^2 + y^2 = 3|x - y| + 3|x + y| encloses 36 + 18 pi: m + n = 54 (E)
a21 = grid_area(lambda x, y: x * x + y * y <= 3 * abs(x - y) + 3 * abs(x + y), (-6.2, 6.2, -6.2, 6.2), .01); assert abs(a21 - (36 + 18 * math.pi)) < .05
V["p-amc21"] = "E"; LETTER["2021-spring-amc-10a-19"] = ("E", 54)
lens2 = grid_area(lambda x, y: (x - 1) ** 2 + y * y <= 1 and x * x + (y - 1) ** 2 <= 1, (0, 1, 0, 1), .001); assert abs(lens2 - (math.pi / 2 - 1)) < 2e-3
V["p-lens2"] = pi / 2 - 1

# ---------------- Review ----------------
assert close(math.atan2(-3 * math.sqrt(3), -3) % (2 * math.pi), 4 * math.pi / 3); V["r-conv"] = 4 * pi / 3
for k in range(1, 50):   # r = 4/(cos theta + sqrt3 sin theta) is a line at distance 2 from the pole
    t = -math.pi / 6 + math.pi * k / 50; x, y = P(4 / (math.cos(t) + math.sqrt(3) * math.sin(t)), t); assert close(x + math.sqrt(3) * y, 4, 1e-8)
V["r-line"] = sp.Integer(2); assert close(4 / math.hypot(1, math.sqrt(3)), 2)
# symmetry about the y-axis: only r = 1 + sin theta among the choices
curves = {"A": lambda t: 1 + math.cos(t), "B": lambda t: 1 + math.sin(t), "C": lambda t: math.cos(t) + math.sin(t), "D": lambda t: 2 - math.cos(t)}
symm = {}
for k_, f in curves.items():
    pts = polar_points(f, 400, 0.01, 6.0); symm[k_] = all(on_curve((-x, y), f, 1e-7) for x, y in pts)
assert symm == {"A": False, "B": True, "C": False, "D": False}; V["r-sym"] = "B"
nm = common_points(math.sin, lambda t: math.cos(2 * t)); V["r-meet"] = sp.Integer(len(nm)); assert len(nm) == 4
tri = [P(2, math.pi / 12), P(4, 5 * math.pi / 12), P(2, 3 * math.pi / 4)]; assert close(shoelace(tri), 3 * math.sqrt(3)); V["r-tri"] = 3 * S(3)
assert close(15 / (3 - 2) + 15 / (3 + 2), 18); V["r-conic"] = sp.Integer(18)
# the focal chord of r = 6/(2 - cos theta) with one piece 4 (from the book Review)
tf = sp.symbols("tf", real=True); th1 = sp.solve(sp.Eq(6 / (2 - sp.cos(tf)), 4), tf)[0]
V["p-chord"] = sp.nsimplify(4 + 6 / (2 - sp.cos(th1 + sp.pi))); assert V["p-chord"] == sp.Rational(32, 5)
assert close(math.dist(sph(4, 0, math.pi / 3), sph(4, math.pi, math.pi / 3)), 4 * math.sqrt(3)); V["r-sph"] = 4 * S(3)
# 2017 Columbus 40: the circle r = 2 cos theta - 2 sin theta passes through the pole: minimum of x^2 + y^2 is 0 (C)
assert min(x * x + y * y for x, y in polar_points(lambda t: 2 * math.cos(t) - 2 * math.sin(t), 100000)) < 1e-9
V["r-columbus17"] = "C"; LETTER["2017-columbus-state-tournament-40"] = ("C", 0)
# 2016 Cayley 22: Louise drives (10 pi - 1)/9 hours before the fourth meeting (C)
circ = 50 * math.pi; tL = sp.symbols("tL", positive=True)
sol = sp.solve(sp.Eq(80 * (tL + R(1, 4)) + 100 * tL, 4 * 50 * pi), tL); assert len(sol) == 1 and sp.simplify(sol[0] - (10 * pi - 1) / 9) == 0
V["r-cayley16"] = "C"; LETTER["2016-cayley-contest-22"] = ("C", (10 * pi - 1) / 9)
# 2003 AIME I 2: green annuli k = 2, 4, ..., 100: area 5050 pi out of 10000 pi: 101/200, m + n = 301
green = sum(k * k - (k - 1) ** 2 for k in range(2, 101, 2)); assert sp.Rational(green, 10000) == R(101, 200); V["r-aime03"] = sp.Integer(301)
# 2015 CHMMC 5: area 714 = 21 * 34; quarter circles of radii 1, 1, 2, 3, 5, 8, 13, 21: 27 pi
fib = [1, 1]; [fib.append(fib[-1] + fib[-2]) for _ in range(8)]; assert 21 * 34 == 714
assert sum(fib[:8]) == 54; V["r-chmmc15"] = 27 * pi

# ---------------- Challenge ----------------
# eight points of r = cos 2 theta and r = 1/2 form an octagon of area (1 + sqrt3)/4
oc = common_points(lambda t: math.cos(2 * t), lambda t: .5); assert len(oc) == 8
oc.sort(key=lambda p: math.atan2(p[1], p[0])); assert close(shoelace(oc), (1 + math.sqrt(3)) / 4); V["ch-octagon"] = (1 + S(3)) / 4
# parabola y^2 = 4x, focal chord AB with AF = 3: area of OAB is 3 sqrt2 / 2
F = (1.0, 0.0); xa = 2.0; ya = math.sqrt(4 * xa); assert close(dist((xa, ya), F), 3)
m_ = ya / (xa - 1); xs2 = [r_ for r_ in sp.solve(sp.Eq((m_ * (sp.Symbol("u") - 1)) ** 2, 4 * sp.Symbol("u")), sp.Symbol("u"))]
xb = float(min(xs2, key=lambda v: abs(float(v) - 0.5))); yb = m_ * (xb - 1)
assert close(xb + 1, 1.5, 1e-9) and close(shoelace([(0, 0), (xa, ya), (xb, yb)]), 3 * math.sqrt(2) / 2, 1e-9); V["ch-focal"] = 3 * S(2) / 2
# 2020 HMMT February Combinatorics 8: 22/27 (simulation plus the gap formula)
p_all = 1 - 4 * R(2, 3) ** 3 + 6 * R(1, 3) ** 3; p_big = 4 * R(1, 3) ** 3; assert 1 - p_all - p_big == R(22, 27)
hit = 0; N = 200000; rr = random.Random(5)
for _ in range(N):
    a = sorted(rr.random() for _ in range(4)); gaps = [a[1] - a[0], a[2] - a[1], a[3] - a[2], 1 - a[3] + a[0]]
    hit += any(1 / 3 < g < 2 / 3 for g in gaps)
assert abs(hit / N - 22 / 27) < 5e-3; V["ch-hmmt20c8"] = R(22, 27)
# 2015 AMC 10B 24: p_2015 = (13, -22) (D)
pos, dirn, seen = (0, 0), 0, {(0, 0)}; DIRS = [(1, 0), (0, 1), (-1, 0), (0, -1)]
pos = (1, 0); seen.add(pos)
for n in range(1, 2015):
    left = (dirn + 1) % 4; cand = (pos[0] + DIRS[left][0], pos[1] + DIRS[left][1])
    if cand not in seen: dirn = left; pos = cand
    else: pos = (pos[0] + DIRS[dirn][0], pos[1] + DIRS[dirn][1])
    seen.add(pos)
assert pos == (13, -22); V["ch-amc15"] = "D"; LETTER["2015-amc-10b-24"] = ("D", 0)
# 2020 HMMT February Geometry 5: inside BCDE, outside the circle of radius 3 about A: 4 sqrt3 - 3 pi / 2
hexv = [P(2, math.pi * k / 3) for k in range(6)]; Av, Bv, Cv, Dv, Ev = hexv[0], hexv[1], hexv[2], hexv[3], hexv[4]
def in_poly(x, y, poly):
    s = [((poly[(i + 1) % len(poly)][0] - poly[i][0]) * (y - poly[i][1]) - (poly[(i + 1) % len(poly)][1] - poly[i][1]) * (x - poly[i][0])) for i in range(len(poly))]
    return all(v >= 0 for v in s) or all(v <= 0 for v in s)
a20 = grid_area(lambda x, y: in_poly(x, y, [Bv, Cv, Dv, Ev]) and dist((x, y), Av) > 3, (-2, 2, -2, 2), .002)
assert abs(a20 - (4 * math.sqrt(3) - 3 * math.pi / 2)) < 3e-3; V["ch-hmmt20g5"] = 4 * S(3) - 3 * pi / 2
Pp_ = (2 - math.sqrt(6), math.sqrt(3)); Qq_ = ((1 - math.sqrt(6)) / 2, math.sqrt(3) * (1 - math.sqrt(6)) / 2)   # circle meets BC and EB
assert close(dist(Pp_, Av), 3) and close(dist(Qq_, Av), 3) and close(dist(Pp_, Qq_), 3)
assert close(dist(Bv, Pp_), math.sqrt(6) - 1) and close(dist(Bv, Qq_), math.sqrt(6) + 1)
for a_, b_ in ((Cv, Dv), (Dv, Ev)):   # lines CD and DE are 2 sqrt3 from A
    assert close(abs((b_[0] - a_[0]) * (Av[1] - a_[1]) - (b_[1] - a_[1]) * (Av[0] - a_[0])) / dist(a_, b_), 2 * math.sqrt(3))

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_p = (6 * math.cos(math.pi / 12), 6 * math.sin(math.pi / 12)); _q = (-4 * math.cos(-math.pi / 4), -4 * math.sin(-math.pi / 4)); V["p-names"] = 2 * sp.sqrt(19); assert abs(math.dist(_p, _q) - float(V["p-names"])) < 1e-12

finish("geometry-2/G2.11", V, LETTER)
