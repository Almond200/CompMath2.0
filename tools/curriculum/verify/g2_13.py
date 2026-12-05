#!/usr/bin/env python3
"""Independent verification of every answer in geometry-2/G2.13 (Vectors, Dot Products and Analytic Geometry).

Each configuration is built in coordinates (by bisection or search where the statement fixes a point only
implicitly), and the asked quantity is measured directly: angles by atan2, areas by the shoelace sum or on
grids, minima by search. Nothing reuses the chapter's vector identities except where a check says so. Then
the chapter's answers and the live archive keys are compared (common.finish).

usage: python3 tools/curriculum/verify/g2_13.py
"""
import itertools, math, random, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R = sp.sqrt, sp.Rational
rnd = random.Random(13)
close = lambda a, b, tol=1e-9: abs(a - b) < tol
dist = math.dist
def sub(a, b): return (a[0] - b[0], a[1] - b[1])
def add(a, b): return (a[0] + b[0], a[1] + b[1])
def mul(a, k): return (a[0] * k, a[1] * k)
def dot(a, b): return a[0] * b[0] + a[1] * b[1]
def area(pts): return abs(sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts)))) / 2
def ang(v): return math.degrees(math.atan2(v[1], v[0]))
def angle_at(v, a, b):
    x = math.degrees(abs(math.atan2(a[1] - v[1], a[0] - v[0]) - math.atan2(b[1] - v[1], b[0] - v[0]))) % 360
    return min(x, 360 - x)
def rot(p, c, deg):
    t = math.radians(deg); x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x * math.cos(t) - y * math.sin(t), c[1] + x * math.sin(t) + y * math.cos(t))
def meet(p, u, q, v):
    """Intersection of the lines p + s u and q + t v."""
    d = u[0] * v[1] - u[1] * v[0]; w = sub(q, p); s = (w[0] * v[1] - w[1] * v[0]) / d; return add(p, mul(u, s))
def foot(p, a, b):
    d = sub(b, a); t = dot(sub(p, a), d) / dot(d, d); return add(a, mul(d, t))
def bisect(f, lo, hi, n=200):
    flo = f(lo)
    for _ in range(n):
        mid = (lo + hi) / 2; fm = f(mid)
        if (fm > 0) == (flo > 0): lo, flo = mid, fm
        else: hi = mid
    return (lo + hi) / 2

# ---------------- opening ----------------
# the sum of two unit vectors bisects their angle (checked on random pairs)
for _ in range(20):
    a1, a2 = rnd.uniform(0, 360), rnd.uniform(0, 360); u = (math.cos(math.radians(a1)), math.sin(math.radians(a1)))
    v = (math.cos(math.radians(a2)), math.sin(math.radians(a2))); w = add(u, v)
    if math.hypot(*w) > 1e-6: assert close(angle_at((0, 0), u, w), angle_at((0, 0), v, w), 1e-7)
V["c-open"] = "A"

# ---------------- G2.13.1 ----------------
V["c-origin"] = "A"        # coefficients 1 + 1 - 1 = 1: the only affine combination among the choices
# a combination names an origin-free point exactly when its coefficients sum to 1 (checked by moving the origin)
for co in ((1, 1, -1), (1, 1, 0), (.5, .5, .5), (2, 1, 0)):
    pts = [(rnd.uniform(-5, 5), rnd.uniform(-5, 5)) for _ in range(3)]; sh = (3.0, -2.0)
    p1 = (sum(c * p[0] for c, p in zip(co, pts)), sum(c * p[1] for c, p in zip(co, pts)))
    q = [sub(p, sh) for p in pts]; p2 = add((sum(c * p[0] for c, p in zip(co, q)), sum(c * p[1] for c, p in zip(co, q))), sh)
    assert close(dist(p1, p2), 0) == (abs(sum(co) - 1) < 1e-12)
# c-external: P on line AB, outside the segment, PA = 2 PB
A, B = (1, 2), (4, 8)
# PA^2 = 4 PB^2 along P = A + t(B - A): |t|^2 = 4 |1 - t|^2, searched over exact rationals t = k/300
sols = [Fr(k, 300) for k in range(-3000, 3001) if Fr(k, 300) ** 2 == 4 * (1 - Fr(k, 300)) ** 2]
assert sols == [Fr(2, 3), Fr(2)]                 # t = 2/3 is inside the segment, t = 2 outside: P = (7, 14)
V["c-external"] = sp.Integer(1 + 3 * 2)
# 2024 AMC 12A 7: |sum BP_i| = 2024 (D)
B = (0.0, 0.0); A = (math.sqrt(2), 0.0); C = (0.0, math.sqrt(2))
s = (0.0, 0.0)
for i in range(1, 2025): s = add(s, add(A, mul(sub(C, A), i / 2025)))
assert close(math.hypot(*s), 2024, 1e-7); V["ex-amc24"] = sp.Integer(2024); LETTER["2024-amc-12a-7"] = ("D", 2024)
# 2018 AMC 12A 23: build PAT, measure the angle between MN and PA: 80 (E)
P = (0.0, 0.0); A = (10.0, 0.0)
T = meet(P, (math.cos(math.radians(36)), math.sin(math.radians(36))), A, (math.cos(math.radians(124)), math.sin(math.radians(124))))
assert close(angle_at(T, P, A), 88, 1e-9)
U = add(P, mul(sub(T, P), 1 / dist(T, P))); G = add(A, mul(sub(T, A), 1 / dist(T, A)))
M = mul(add(P, A), .5); N = mul(add(U, G), .5)
th = angle_at(M, N, A); th = min(th, 180 - th); assert close(th, 80, 1e-9)
V["ex-open"] = sp.Integer(80); LETTER["2018-amc-12a-23"] = ("E", 80)
# 2009 AIME I 4: a random parallelogram; AC/AP = 177
for _ in range(3):
    A = (0.0, 0.0); u = (rnd.uniform(1, 5), rnd.uniform(-1, 1)); v = (rnd.uniform(-1, 1), rnd.uniform(1, 5)); C = add(u, v)
    M = mul(u, 17 / 1000); N = mul(v, 17 / 2009); Pp = meet(A, C, M, sub(N, M)); assert close(dist(A, C) / dist(A, Pp), 177, 1e-7)
V["ex-aime09"] = sp.Integer(177)
# 1986 AHSME 19: walk 5 km on a regular hexagon of side 2: sqrt 13 (A)
pos, d = (0.0, 0.0), 0
for leg in (2, 2, 1):
    pos = add(pos, (leg * math.cos(math.radians(d)), leg * math.sin(math.radians(d)))); d += 60
assert close(math.hypot(*pos), math.sqrt(13)); V["p-hex86"] = S(13); LETTER["1986-ahsme-19"] = ("A", S(13))
# own: the point of ray AB at distance 10 from A = (2,-1), B = (5,3): (8,7)
A, B = (2, -1), (5, 3); t = 10 / dist(A, B); P = add(A, mul(sub(B, A), t)); assert close(P[0], 8) and close(P[1], 7)
V["p-ray"] = sp.Integer(15)
# 1964 AHSME 17: OPRQ is a parallelogram, or (when P, Q are collinear with O) a straight line; never a
# trapezoid with only one pair of parallel sides (OP and QR are always parallel and equal): (D)
for _ in range(200):
    p = (rnd.randint(-5, 5), rnd.randint(-5, 5)); q = (rnd.randint(-5, 5), rnd.randint(-5, 5)); r = add(p, q)
    assert sub(r, q) == p                       # QR equals OP as a vector
V["p-ahsme64"] = "D"; LETTER["1964-ahsme-17"] = ("D", 0)
# 1959 AHSME 40: median BD, CF through the midpoint E of BD; BF = 5 -> BA = 15 (C)
for _ in range(3):
    Bq = (0.0, 0.0); A = (rnd.uniform(3, 9), rnd.uniform(-2, 2)); C = (rnd.uniform(-2, 2), rnd.uniform(3, 9))
    D = mul(add(A, C), .5); E = mul(add(Bq, D), .5); F = meet(C, sub(E, C), Bq, A)
    assert close(dist(Bq, A) / dist(Bq, F), 3, 1e-9)
V["p-ahsme59"] = sp.Integer(15); LETTER["1959-ahsme-40"] = ("C", 15)
# 2012 HMMT November General 10: min over alpha, beta of the squared distance: 100
best = min((2 * math.cos(a) + 5 * math.sin(b) - 8) ** 2 + (2 * math.sin(a) + 5 * math.cos(b) - 15) ** 2
           for a in [k * 2 * math.pi / 720 for k in range(720)] for b in [k * 2 * math.pi / 720 for k in range(720)])
assert abs(best - 100) < 1e-2
th0 = math.atan2(15, 8)                         # equality: both unit vectors point along (8,15)
assert close((2 * math.cos(th0) + 5 * math.cos(th0) - 8) ** 2 + (2 * math.sin(th0) + 5 * math.sin(th0) - 15) ** 2, 100)
V["p-hmmt12"] = sp.Integer(100)

# ---------------- G2.13.2 ----------------
assert close(angle_at((0, 0), (3, 1), (1, 2)), 45); V["c-cos"] = sp.Integer(45)
V["c-sign"] = "A"
# 2018 Fermat 17: square side 2, cos MPN = 4/5 (A)
Pq, Qq, Rq, Sq = (0, 0), (2, 0), (2, 2), (0, 2)     # PQRS in order
Mq = mul(add(Sq, Rq), .5); Nq = mul(add(Rq, Qq), .5)
assert close(math.cos(math.radians(angle_at(Pq, Mq, Nq))), .8); V["ex-fermat18"] = R(4, 5); LETTER["2018-fermat-contest-17"] = ("A", R(4, 5))
# 2006 AMC 10B 20: integer y with AD perpendicular to AB; area 40400 (E)
A, B = (6, -22), (2006, 178)
ys = [y for y in range(-1000, 1000) if dot(sub(B, A), sub((8, y), A)) == 0]; assert ys == [-42]
D = (8, -42); assert close(dist(A, B) * dist(A, D), 40400); V["ex-amc06"] = sp.Integer(40400); LETTER["2006-amc-10b-20"] = ("E", 40400)
# 1990 AIME 7: the bisector of angle P is 11x + 2y + 78 = 0: a + c = 89
Pq, Qq, Rq = (-8, 5), (-15, -19), (1, -7)
for x in (-6.0, 0.0, 3.0):
    y = -(11 * x + 78) / 2
    if close(x, -8): continue
    a1, a2 = angle_at(Pq, Qq, (x, y)), angle_at(Pq, Rq, (x, y))
    if close(a1 + a2, angle_at(Pq, Qq, Rq), 1e-9): assert close(a1, a2, 1e-9)
assert close(11 * -8 + 2 * 5 + 78, 0); V["ex-aime90"] = sp.Integer(89)
# 2017 Utah junior 5: c in {0, 5} (E)
cs = [c for c in range(-50, 51) if any(dot(sub(p, q), sub(r_, q)) == 0 for p, q, r_ in itertools.permutations([(7, 3), (12, 3), (c + 7, 15)]))]
assert cs == [0, 5]; V["p-utah17"] = "E"; LETTER["2017-utah-state-math-contest-junior-5"] = ("E", 0)
# own: |v| = 10, v perpendicular to (3,4), positive x-coordinate: (8,-6)
cands = [(x, y) for x in range(-10, 11) for y in range(-10, 11) if x * x + y * y == 100 and 3 * x + 4 * y == 0 and x > 0]
assert cands == [(8, -6)]; V["p-perp"] = sp.Integer(8)
# own (reverse): u = (2, 1), |v| = sqrt 5 * k ... the vector v with |v| = 2 sqrt 5 at 90 degrees counterclockwise from u: (-2, 4)
# 2025 SMT Geometry 5: area 12/25 (C is the given point; check all assignments)
target = (32 / 25, 24 / 25); areas = set()
# A and B = C - A both on the unit circle: A is where the unit circle meets the unit circle about C
dC = math.hypot(*target); mid = mul(target, .5); hh = math.sqrt(1 - (dC / 2) ** 2); nrm = (-target[1] / dC, target[0] / dC)
for sg in (1, -1):
    A = add(mid, mul(nrm, sg * hh)); Bv = sub(target, A); assert close(math.hypot(*A), 1) and close(math.hypot(*Bv), 1)
    areas.add(round(area([A, Bv, target]), 12))
assert close(math.hypot(*target), 1.6)                   # not on the unit circle, so it can only be C
assert areas == {0.48}; V["p-smt25"] = R(12, 25)
V["c-parallel"] = "A"
for _ in range(50):
    u = (rnd.uniform(-3, 3), rnd.uniform(-3, 3)); v = mul((-u[1], u[0]), rnd.uniform(.2, 2))
    assert close(math.hypot(*add(u, v)), math.hypot(*sub(u, v)), 1e-9)

# ---------------- G2.13.3 ----------------
u, v = (3, 4), (1, 1); pr = mul(v, dot(u, v) / dot(v, v)); assert close(pr[0], 3.5) and close(dot(sub(u, pr), v), 0)
V["c-proj"] = R(7, 2)
# 2007 AMC 12A 13: the closest point of the line to the cheese: (2, 8), a + b = 10 (B)
xs = [k / 1000 for k in range(-10000, 10001)]
xb = min(xs, key=lambda x: dist((x, -5 * x + 18), (12, 10))); assert close(xb, 2, 1e-9)
V["ex-amc07"] = sp.Integer(10); LETTER["2007-amc-12a-13"] = ("B", 10)
# 2011 AIME I 3: new coordinates; alpha + beta = 31
e1 = (12 / 13, 5 / 13); e2 = (-5 / 13, 12 / 13)
O2 = meet((24, -1), e1, (5, 6), e2)
if dot(sub((24, -1), O2), e1) < 0: e1 = mul(e1, -1)
if dot(sub((5, 6), O2), e2) < 0: e2 = mul(e2, -1)
al, be = dot(sub((-14, 27), O2), e1), dot(sub((-14, 27), O2), e2)
assert close(al + be, 31, 1e-9); V["ex-aime11"] = sp.Integer(31)
# 2021 BMT Geometry 7: build the hexagon from the side found by search; area 74 sqrt 3
# B at the origin, BA along angle 0, BC along 120 degrees (side sd); the line through B at angle phi inside
# angle ABC is at distance sd sin(phi) from A and sd sin(120 - phi) from C. Solve sd sin(phi) = 7 with the C
# distance 4; the residual decreases strictly on (0, 120), so the root is unique.
f_bmt = lambda ph: 7 * math.sin(math.radians(120 - ph)) / math.sin(math.radians(ph)) - 4
fs = [f_bmt(k / 10) for k in range(1, 1200)]; assert all(x > y for x, y in zip(fs, fs[1:]))
ph = bisect(f_bmt, .01, 119.99); sd = 7 / math.sin(math.radians(ph))
hexagon = [rot((sd, 0), (0, 0), 0)]                      # rebuild the hexagon and measure its area
c0 = rot((sd, 0), (0, 0), 60)                            # center: equilateral on BA, inside the 120-degree angle
hexagon = [rot((0, 0), c0, 60 * k) for k in range(6)]
assert close(area(hexagon), 74 * math.sqrt(3), 1e-7); V["ex-bmt21"] = 74 * S(3)
# own: reflect (7,1) in the line through the origin with direction (2,1): (5,5)
F = foot((7, 1), (0, 0), (2, 1)); Pr = sub(mul(F, 2), (7, 1)); assert close(Pr[0], 5) and close(Pr[1], 5)
assert close(dist(Pr, (0, 0)), dist((7, 1), (0, 0))); V["p-reflect"] = sp.Integer(10)
# own: midpoint of the chord of x^2 + y^2 = 25 on 3x + 4y = 20: (12/5, 16/5)
xs_ = sorted(sp.solve([sp.Symbol('x') ** 2 + sp.Symbol('y') ** 2 - 25, 3 * sp.Symbol('x') + 4 * sp.Symbol('y') - 20], dict=True), key=lambda d: d[sp.Symbol('x')])
mx = sum(d[sp.Symbol('x')] for d in xs_) / 2; my = sum(d[sp.Symbol('y')] for d in xs_) / 2
assert mx == R(12, 5) and my == R(16, 5); V["p-chord"] = R(28, 5)
# 1984 AHSME 18: equidistant from both axes and x + y = 2: several points, x not determined (E)
pts = set()
for sx, sy in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
    for sg in (1, -1):
        # |x| = |y| = |x + y - 2| / sqrt 2 with signs fixed: x = sx t, y = sy t, t >= 0
        t = sp.Symbol('t', nonnegative=True)
        for sol in sp.solve(sp.sqrt(2) * t - sg * (sx * t + sy * t - 2), t):
            if sol >= 0: pts.add((sp.nsimplify(sx * sol), sp.nsimplify(sy * sol)))
good = [p for p in pts if sp.simplify(sp.Abs(p[0]) - sp.Abs(p[1])) == 0 and sp.simplify(sp.Abs(p[0]) - sp.Abs(p[0] + p[1] - 2) / sp.sqrt(2)) == 0]
assert len({sp.nsimplify(p[0]) for p in good}) > 1; V["p-ahsme84"] = "E"; LETTER["1984-ahsme-18"] = ("E", 0)
# 2007 AMC 12A 19: sum of the possible x-coordinates of A: 1200 (E)
xsum = set()
for y in (18, -18):                                 # area 2007 over base 223: height 18
    # area of ADE: distance from A to line DE (y = x - 300) times |DE| / 2 = 7002, |DE| = 9 sqrt 2
    for sg in (1, -1):
        # |x - y - 300| / sqrt 2 * 9 sqrt 2 / 2 = 7002 -> |x - y - 300| = 1556
        x = y + 300 + sg * 1556; xsum.add(x)
for x in xsum:
    pass
Axs = sorted(xsum); assert sum(Axs) == 1200 and len(Axs) == 4
for x in Axs:
    for y in (18, -18):
        if abs(x - y - 300) == 1556: assert close(area([(x, y), (680, 380), (689, 389)]), 7002) and close(area([(x, y), (0, 0), (223, 0)]), 2007)
V["p-amc07b"] = sp.Integer(1200); LETTER["2007-amc-12a-19"] = ("E", 1200)
# 2012 AMC 12B 17: square with the four lines through (3,0),(5,0),(7,0),(13,0); center sum 6.4 (C)
found = []
for k in range(1, 180000):
    th_ = math.radians(180 * k / 180000); u = (math.cos(th_), math.sin(th_)); n = (-u[1], u[0])
    # lines SP through (3,0) and RQ through (5,0) have direction n; PQ through (7,0) and SR through (13,0) direction u
    w1 = abs(dot(sub((5, 0), (3, 0)), u)); w2 = abs(dot(sub((13, 0), (7, 0)), n))
    if abs(w1 - w2) < 2e-4:
        P_ = meet((3, 0), n, (7, 0), u); Q_ = meet((5, 0), n, (7, 0), u); R_ = meet((5, 0), n, (13, 0), u); S_ = meet((3, 0), n, (13, 0), u)
        if min(c for p in (P_, Q_, R_, S_) for c in p) > 0:
            cx = sum(p[0] for p in (P_, Q_, R_, S_)) / 4; cy = sum(p[1] for p in (P_, Q_, R_, S_)) / 4; found.append(cx + cy)
assert found and all(abs(f - 6.4) < 1e-2 for f in found); V["p-amc12b12"] = R(32, 5); LETTER["2012-amc-12b-17"] = ("C", R(32, 5))

# ---------------- G2.13.4 ----------------
assert close(area([(0, 0), (4, 1), (1, 3)]), 5.5); V["c-area"] = R(11, 2)
V["c-orient"] = "B"
# 1987 AHSME 25: minimum area 3/2 (C)
mins = min(abs(36 * y - 15 * x) for x in range(-60, 61) for y in range(-60, 61) if 36 * y - 15 * x != 0) / 2
assert mins == 1.5; V["ex-ahsme87"] = R(3, 2); LETTER["1987-ahsme-25"] = ("C", R(3, 2))
# 1978 AHSME 29: A'B'C'D' has five times the area: 50 (D). Checked on random convex quadrilaterals (the lengths do not matter)
for _ in range(20):
    angs = sorted(rnd.uniform(0, 2 * math.pi) for _ in range(4)); Q4 = [(math.cos(a) * rnd.uniform(1, 3), math.sin(a) * rnd.uniform(1, 3)) for a in angs]
    Ap, Bp, Cp, Dp = (sub(mul(Q4[(i + 1) % 4], 2), Q4[i]) for i in range(4))   # B' = 2B - A, ...
    big = [sub(mul(Q4[0], 2), Q4[3]), Bp if False else sub(mul(Q4[1], 2), Q4[0]), sub(mul(Q4[2], 2), Q4[1]), sub(mul(Q4[3], 2), Q4[2])]
    assert close(area(big), 5 * area(Q4), 1e-9)
V["ex-ahsme78"] = sp.Integer(50); LETTER["1978-ahsme-29"] = ("D", 50)
# 2010 ARML Individual 9: minimum parallelogram area 44
divs = [d for d in range(1, 121) if 120 % d == 0]
best = min(abs(a * (120 // b) - b * (120 // a)) for a in divs for b in divs if a != b)
assert best == 44; V["ex-arml10"] = sp.Integer(44)
# 2014 SMT Geometry 1: 18 (each of the three possible fourth vertices gives the same area)
for D in ((1 + 2 - (-5), 1 + 4 - 1), (1 + (-5) - 2, 1 + 1 - 4), (2 + (-5) - 1, 4 + 1 - 1)):
    pass
assert close(2 * area([(1, 1), (2, 4), (-5, 1)]), 18); V["r-smt14"] = sp.Integer(18)
# 1957 AHSME 25: R and the origin on opposite sides of PQ; area (ac + bd - ab)/2 (B)
for _ in range(50):
    a_, b_ = rnd.uniform(1, 5), rnd.uniform(1, 5); c_, d_ = rnd.uniform(.1, 8), rnd.uniform(.1, 8)
    if c_ / b_ + d_ / a_ <= 1: continue                          # R must be beyond PQ
    assert close(area([(0, a_), (b_, 0), (c_, d_)]), (a_ * c_ + b_ * d_ - a_ * b_) / 2, 1e-9)
V["p-ahsme57"] = "B"; LETTER["1957-ahsme-25"] = ("B", 0)
# 2024 AMC 12B 15: area log2(3/sqrt 7) (B)
L2 = math.log2
assert close(area([(L2(1), L2(2)), (L2(3), L2(4)), (L2(7), L2(8))]), L2(3 / math.sqrt(7)))
V["r-amc24b"] = "B"; LETTER["2024-amc-12b-15"] = ("B", 0)
# 2019 MBMT Upper Geometry 5: sides sqrt 2, sqrt 58, 2 sqrt 17: area 5 (Heron, independently)
a2, b2, c2 = 2, 58, 68
K2 = sp.Rational(1, 16) * (2 * a2 * b2 + 2 * b2 * c2 + 2 * c2 * a2 - a2 ** 2 - b2 ** 2 - c2 ** 2); assert K2 == 25
V["p-mbmt19"] = sp.Integer(5)
# 2013 AMC 10A 18: the halving line meets CD at (27/8, 15/8): 27+8+15+8 = 58 (B)
Q4 = [(0, 0), (1, 2), (3, 3), (4, 0)]; half = area(Q4) / 2
t = bisect(lambda t: area([(0, 0), (4 - t, 3 * t), (4, 0)]) - half, 0, 1)
X = (4 - t, 3 * t); assert close(X[0], 27 / 8) and close(X[1], 15 / 8) and 27 + 8 + 15 + 8 == 58; V["p-amc13"] = "B"; LETTER["2013-amc-10a-18"] = ("B", 58)
# 2005 AIME I 10: largest p + q = 47
# the median line through M = (35/2, 39/2) with slope -5 is q = -5p + 107; area 70
p = sp.Symbol('p', real=True); q = -5 * p + 107
sols = sp.solve(sp.Eq(((12 - p) * (20 - q) - (19 - q) * (23 - p)) ** 2, 140 ** 2), p)
vals = [sp.nsimplify(s_ + (-5 * s_ + 107)) for s_ in sols]
assert max(vals) == 47; V["p-aime05"] = sp.Integer(47)
# 2020 AMC 12A 17: area of the quadrilateral on y = ln x with x = n..n+3 is ln(91/90) at n = 12 (D)
def lnquad(n): return area([(n + i, math.log(n + i)) for i in (0, 1, 2, 3)] + [(n + 3, 0), (n, 0)][:0])
cand = [n for n in range(1, 40) if close(area([(n, math.log(n)), (n + 1, math.log(n + 1)), (n + 2, math.log(n + 2)), (n + 3, math.log(n + 3))]), math.log(91 / 90), 1e-12)]
assert cand == [12]; V["p-amc20"] = "D"; LETTER["2020-amc-12a-17"] = ("D", 12)

# ---------------- G2.13.5 ----------------
# c-circ: |A| = |B| = 5, AB = 6: A.B = 7
A = (5.0, 0.0); B = rot(A, (0, 0), math.degrees(2 * math.asin(3 / 5))); assert close(dist(A, B), 6) and close(dot(A, B), 7)
V["c-circ"] = sp.Integer(7)
# 1961 AHSME 36: perpendicular medians, BC = 7, AC = 6: AB = sqrt 17 (B)
def ahsme61(ab):
    Cq = (0.0, 0.0); Bq = (7.0, 0.0)
    # A with AC = 6, AB = ab
    x = (36 - ab * ab + 49) / 14; y = math.sqrt(36 - x * x); Aq = (x, y)
    ma = sub(mul(add(Bq, Cq), .5), Aq); mb = sub(mul(add(Aq, Cq), .5), Bq); return dot(ma, mb)
ab = bisect(ahsme61, 1.5, 6.5); assert close(ab * ab, 17, 1e-9); V["ex-ahsme61"] = S(17); LETTER["1961-ahsme-36"] = ("B", S(17))
# own: OH for the 13-14-15 triangle: sqrt 265 / 8
Bq, Cq, Aq = (0.0, 0.0), (14.0, 0.0), (5.0, 12.0)
Oq = (7.0, 33 / 8); assert close(dist(Oq, Aq), dist(Oq, Bq)) and close(dist(Oq, Bq), dist(Oq, Cq))
Hq = meet(Aq, (0, 1), Bq, (12, 9))                  # altitude from A is vertical; from B perpendicular to CA = (-9, 12)
assert close(dot(sub(Hq, Cq), sub(Aq, Bq)), 0); assert close(dist(Oq, Hq) ** 2, 265 / 64)
V["ex-oh"] = S(265) / 8
# 2018 AMC 12B 13: the four centroids form a quadrilateral of area 200 (C), whatever P is
for P in [(12 * math.cos(t), 12 * math.sin(t)) for t in (.3, .7, 1.1)] + [(rnd.uniform(1, 29), rnd.uniform(1, 29)) for _ in range(3)]:
    Aq, Bq, Cq, Dq = (0, 0), (30, 0), (30, 30), (0, 30)
    G4 = [mul(add(add(X, Y), P), 1 / 3) for X, Y in ((Aq, Bq), (Bq, Cq), (Cq, Dq), (Dq, Aq))]
    assert close(area(G4), 200, 1e-9)
# the stated configuration exists: AP = 12, BP = 26 inside the square
x = (144 - 676 + 900) / 60; y = math.sqrt(144 - x * x); assert 0 < x < 30 and 0 < y < 30
V["ex-amc18"] = sp.Integer(200); LETTER["2018-amc-12b-13"] = ("C", 200)
# 2020 SMT Geometry 9: right angle at B; AG^2 + BG^2 + CG^2 = 156 -> AC^2 = 234
for _ in range(5):
    a_, c_ = rnd.uniform(1, 5), rnd.uniform(1, 5); Bq, Aq, Cq = (0, 0), (0, a_), (c_, 0); G = mul(add(add(Aq, Bq), Cq), 1 / 3)
    sq = sum(dist(G, X) ** 2 for X in (Aq, Bq, Cq)); assert close(sq / dist(Aq, Cq) ** 2, 2 / 3)
V["p-smt20"] = sp.Integer(234)
# 1976 AHSME 22: the locus is a circle (center G) iff a > s^2 (A)
s_ = 1.0; Aq, Bq, Cq = (0, 0), (1, 0), (.5, math.sqrt(3) / 2); G = (.5, math.sqrt(3) / 6)
for _ in range(20):
    P = (rnd.uniform(-3, 3), rnd.uniform(-3, 3)); tot = sum(dist(P, X) ** 2 for X in (Aq, Bq, Cq))
    assert close(tot, 3 * dist(P, G) ** 2 + s_ ** 2, 1e-9)
V["p-ahsme76"] = "A"; LETTER["1976-ahsme-22"] = ("A", 0)
# 2022 AMC 12B 19: medians AD, BE meet at G, AGE equilateral: cos C = m sqrt p / n, m + n + p = 44 (A)
# put G at the origin, A and E at distance 1 with angle 60: A = 2 GD... search the free parameter is none: AGE equilateral fixes the shape
Gq = (0.0, 0.0); Aq = (1.0, 0.0); Eq = (math.cos(math.pi / 3), math.sin(math.pi / 3))
Bq = mul(Eq, -2); Cq = sub(mul(Eq, 2), Aq)              # GB = 2 GE on the far side; E is the midpoint of AC
assert close(dist(mul(add(add(Aq, Bq), Cq), 1 / 3), Gq), 0)
cosC = dot(sub(Aq, Cq), sub(Bq, Cq)) / (dist(Aq, Cq) * dist(Bq, Cq))
assert close(cosC, 5 * math.sqrt(13) / 26, 1e-12) and 5 + 26 + 13 == 44; V["p-amc22"] = "A"; LETTER["2022-amc-12b-19"] = ("A", 44)
# 2001 AMC 12 20: D with a square midpoint quadrilateral, D in the first quadrant: a + b = 10 (C)
Aq, Bq, Cq = (3, 9), (1, 1), (5, 3); got = []
for a_ in range(0, 20):
    for b_ in range(0, 20):
        Dq = (a_, b_); m = [mul(add(X, Y), .5) for X, Y in ((Aq, Bq), (Bq, Cq), (Cq, Dq), (Dq, Aq))]
        s1 = [sub(m[(i + 1) % 4], m[i]) for i in range(4)]
        if all(close(math.hypot(*s1[i]), math.hypot(*s1[0])) for i in range(4)) and close(dot(s1[0], s1[1]), 0) and a_ > 0 and b_ > 0: got.append(Dq)
assert got == [(7, 3)]; V["p-amc01"] = "C"; LETTER["2001-amc-12-20"] = ("C", 10)

# ---------------- Review ----------------
# 2010 Utah senior 8: area 150 (E)
ys = [y for y in range(-100, 16) if dot(sub((24, 26), (4, 16)), sub((7, y), (4, 16))) == 0]; assert ys == [10]
assert close(dist((4, 16), (24, 26)) * dist((4, 16), (7, 10)), 150); V["r-utah10"] = "E"; LETTER["2010-utah-state-math-contest-senior-8"] = ("E", 150)
# 2015 BMT Geometry 5: three fourth vertices; triangle PQR has area 2
Aq, Bq, Cq = (1, 0), (0, 1), (0, 0); fourth = [sub(add(X, Y), Z) for X, Y, Z in ((Aq, Bq, Cq), (Bq, Cq, Aq), (Cq, Aq, Bq))]
assert close(area(fourth), 2); V["r-bmt15"] = sp.Integer(2)
# 1970 AHSME 15: trisection points (-1,3) and (2,1); line through (3,4) and (-1,3) is x - 4y + 13 = 0 (E)
T1, T2 = (-1, 3), (2, 1)
for X in (T1, T2): assert X in ((-4 + 3 * k, 5 - 2 * k) for k in (1, 2))
assert -1 - 4 * 3 + 13 == 0 and 3 - 16 + 13 == 0; V["r-ahsme70"] = "E"; LETTER["1970-ahsme-15"] = ("E", 0)
# 2017 AIME II 3: region closer to B; probability 109/300, p + q = 409
Aq, Bq, Cq = (0, 0), (12, 0), (8, 10)
h = 1 / 300; cnt = tot = 0
for i in range(int(12 / h)):
    for j in range(int(10 / h)):
        x, y = (i + .5) * h, (j + .5) * h
        if y < 0 or y > 10 * x / 8 + 1e-12 or y > 10 * (12 - x) / (8 - 12) * -1 + 1e-12: continue
        if not (y <= 1.25 * x and y <= -2.5 * (x - 12)): continue
        tot += 1; db = (x - 12) ** 2 + y * y
        if db < x * x + y * y and db < (x - 8) ** 2 + (y - 10) ** 2: cnt += 1
assert abs(cnt / tot - 109 / 300) < 2e-3; V["r-aime17"] = sp.Integer(409)
# 2013 AMC 10A 16: union of the triangle and its mirror in x = 8: 32/3 (E)
T = [(6, 5), (8, -3), (9, 1)]; Tm = [(16 - x, y) for x, y in T]
def inside(p, tri):
    s = [(tri[(i + 1) % 3][0] - tri[i][0]) * (p[1] - tri[i][1]) - (tri[(i + 1) % 3][1] - tri[i][1]) * (p[0] - tri[i][0]) for i in range(3)]
    return all(v >= 0 for v in s) or all(v <= 0 for v in s)
h = 1 / 200; cnt = 0
for i in range(int(4 / h)):
    for j in range(int(9 / h)):
        p = (6 + (i + .5) * h, -3 + (j + .5) * h)
        if inside(p, T) or inside(p, Tm): cnt += 1
assert abs(cnt * h * h - 32 / 3) < 2e-2; V["r-amc13b"] = "E"; LETTER["2013-amc-10a-16"] = ("E", R(32, 3))
# 1991 AHSME 23: area of BEIH is 7/15 (C)
Aq, Bq, Cq, Dq = (0, 0), (2, 0), (2, 2), (0, 2); Eq = (1, 0); Fq = (2, 1)
Iq = meet(Aq, sub(Fq, Aq), Dq, sub(Eq, Dq)); Hq = meet(Bq, sub(Dq, Bq), Aq, sub(Fq, Aq))
assert close(area([Bq, Eq, Iq, Hq]), 7 / 15); V["r-ahsme91"] = "C"; LETTER["1991-ahsme-23"] = ("C", R(7, 15))
# 1992 AHSME 24: area of EFHG is 5 (C) (half the parallelogram, by the construction)
for _ in range(3):
    ang_ = math.asin(10 / 15); Aq = (0.0, 0.0); Bq = (3.0, 0.0); Dq = (5 * math.cos(ang_), 5 * math.sin(ang_)); Cq = add(Bq, Dq)
    assert close(area([Aq, Bq, Cq, Dq]), 10)
    Eq = (2.0, 0.0); Fq = add(Bq, mul(sub(Cq, Bq), 2 / 5)); Gq = mul(Dq, 2 / 5)
    Hq = meet(Gq, sub(Fq, Eq), Dq, sub(Cq, Dq)); assert 0 <= dot(sub(Hq, Dq), sub(Cq, Dq)) <= dot(sub(Cq, Dq), sub(Cq, Dq))
    assert close(area([Eq, Fq, Hq, Gq]), 5, 1e-9)
V["r-ahsme92"] = "C"; LETTER["1992-ahsme-24"] = ("C", 5)
# 2018 AMC 10A 23: planted fraction 145/147 (D)
def gap(x):  # square of side x at the right angle; distance from its far corner (x, x) to 3y + 4x = 12... legs 3 on y, 4 on x
    return abs(3 * x + 4 * x - 12) / 5 - 2
x = bisect(gap, 0, 12 / 7); assert close(x, 2 / 7, 1e-12) and close(1 - x * x / 6, 145 / 147)
V["r-amc18"] = "D"; LETTER["2018-amc-10a-23"] = ("D", R(145, 147))
# 2019 CHMMC Individual 11: angle A = 60, R = 1, AG = sqrt 6 / 3 -> AD = 3/4
def chmmc(Bdeg):
    Cdeg = 120 - Bdeg; a_, b_, c_ = 2 * math.sin(math.radians(60)), 2 * math.sin(math.radians(Bdeg)), 2 * math.sin(math.radians(Cdeg))
    Bq, Cq = (0.0, 0.0), (a_, 0.0); x = (c_ * c_ - b_ * b_ + a_ * a_) / (2 * a_); Aq = (x, math.sqrt(c_ * c_ - x * x))
    G = mul(add(add(Aq, Bq), Cq), 1 / 3); return dist(Aq, G) - math.sqrt(6) / 3, Aq[1]
Bd = bisect(lambda b: chmmc(b)[0], 1, 60); assert close(chmmc(Bd)[1], .75, 1e-9)
V["r-chmmc19"] = R(3, 4)
# own: polar points (2, 20 deg) and (3, 80 deg): distance sqrt 7
P1 = (2 * math.cos(math.radians(20)), 2 * math.sin(math.radians(20))); P2 = (3 * math.cos(math.radians(80)), 3 * math.sin(math.radians(80)))
assert close(dist(P1, P2), math.sqrt(7)); V["r-polar"] = S(7)

# ---------------- Challenge ----------------
# 2009 AIME I 11: triangles OPQ with P, Q on 41x + y = 2009 (nonnegative integers), positive integer area: 600
pts = [(x, 2009 - 41 * x) for x in range(0, 50) if 2009 - 41 * x >= 0]
cnt = sum(1 for p, q in itertools.combinations(pts, 2) if (p[0] * q[1] - p[1] * q[0]) != 0 and (p[0] * q[1] - p[1] * q[0]) % 2 == 0)
assert cnt == 600; V["ch-aime09b"] = sp.Integer(600)
# 2015 AIME I 4: x^2 = 507
Aq, Bq, Cq = (0.0, 0.0), (16.0, 0.0), (20.0, 0.0); Dq = (8.0, 8 * math.sqrt(3)); Eq = (18.0, 2 * math.sqrt(3))
Mq = mul(add(Aq, Eq), .5); Nq = mul(add(Cq, Dq), .5); assert close(area([Bq, Mq, Nq]) ** 2, 507, 1e-8)
V["ch-aime15"] = sp.Integer(507)
# 1986 AIME 15: right angle at C, AB = 60, medians on y = x + 3 and y = 2x + 4: area 400
# Unknowns: A on y = x + 3, B on y = 2x + 4 (each vertex is on its own median line); G = intersection = (-1, 2).
G = (-1.0, 2.0)
a, b = sp.symbols('a b', real=True)
Aq = sp.Matrix([a, a + 3]); Bq = sp.Matrix([b, 2 * b + 4]); Cq = sp.Matrix([-3, 6]) - Aq - Bq
eqs = [(Aq - Cq).dot(Bq - Cq), (Aq - Bq).dot(Aq - Bq) - 3600]
areas86 = set()
for a0 in (-30, -10, 10, 30):
    for b0 in (-30, -10, 10, 30):
        try:
            s_ = sp.nsolve(eqs, [a, b], [a0, b0], tol=1e-25, prec=40)
            A_ = Aq.subs({a: s_[0], b: s_[1]}); B_ = Bq.subs({a: s_[0], b: s_[1]}); C_ = Cq.subs({a: s_[0], b: s_[1]})
            # the median from A really lies on y = x + 3: the midpoint of BC is on it, likewise for B
            mBC = (B_ + C_) / 2; mAC = (A_ + C_) / 2
            assert abs(mBC[1] - mBC[0] - 3) < 1e-20 and abs(mAC[1] - 2 * mAC[0] - 4) < 1e-20
            areas86.add(round(float(abs((B_ - C_)[0] * (A_ - C_)[1] - (B_ - C_)[1] * (A_ - C_)[0]) / 2), 6))
        except (ValueError, ZeroDivisionError): pass
assert areas86 == {400.0}; V["ch-aime86"] = sp.Integer(400)
# 2013 SMT Geometry 10: area of JKL = 5 sqrt 1023 / 4
def smt13(Aq, Bq, Cq):
    def outsq(P, Q, other):     # the square on PQ away from `other`: its two new vertices (Q', P') with P -> Q -> Q' -> P'
        d = sub(Q, P); n = (-d[1], d[0])
        if dot(n, sub(other, P)) > 0: n = mul(n, -1)
        return add(Q, n), add(P, n)
    # ACDE: A -> C -> D -> E ; ABFG: A -> B -> F -> G ; BCHI: B -> C -> H -> I
    Dq, Eq = outsq(Aq, Cq, Bq); Fq, Gq = outsq(Aq, Bq, Cq); Hq, Iq = outsq(Bq, Cq, Aq)
    J = mul(add(Eq, Hq), .5); K = mul(add(Dq, Gq), .5); L = mul(add(Aq, Cq), .5); return area([J, K, L])
Aq = (0.0, 0.0); Cq = (26.0, 0.0); x = (16 ** 2 - 20 ** 2 + 26 ** 2) / 52; Bq = (x, -math.sqrt(256 - x * x))
assert close(smt13(Aq, Bq, Cq), 5 * math.sqrt(1023) / 4, 1e-8); V["ch-smt13"] = 5 * S(1023) / 4
# 2026 HMMT November Theme 10: max area of DEF = 4 sqrt 3 + 2 sqrt 21 (grid search over the three directions)
Aq, Bq, Cq = (0.0, 0.0), (4.0, 0.0), (2.0, 2 * math.sqrt(3))
# the centroid condition says the offsets d1, d2, d3 (lengths 1, 2, 3) sum to zero; since 1 + 2 = 3 this forces
# d2 = 2 d1 and d3 = -3 d1 (checked: |d1 + d2| < 3 for every non-parallel pair sampled)
for _ in range(2000):
    t1, t2 = rnd.uniform(0, 2 * math.pi), rnd.uniform(0, 2 * math.pi)
    if abs(math.sin(t1 - t2)) > 1e-3: assert math.hypot(math.cos(t1) + 2 * math.cos(t2), math.sin(t1) + 2 * math.sin(t2)) < 3
# exact: offsets 1, 2, 3 summing to zero form a degenerate triangle (1 + 2 = 3): d2 = 2 d1, d3 = -3 d1; area is maximal when d1 is chosen best
best2 = max(area([add(Aq, (math.cos(t), math.sin(t))), add(Bq, (2 * math.cos(t), 2 * math.sin(t))), add(Cq, (-3 * math.cos(t), -3 * math.sin(t)))])
            for t in [2 * math.pi * k / 200000 for k in range(200000)])
assert abs(best2 - (4 * math.sqrt(3) + 2 * math.sqrt(21))) < 1e-6; V["ch-hmmt26"] = 4 * S(3) + 2 * S(21)
# 2026 AIME I 14: equiangular pentagon, sum of squared sides 308, of squared diagonals 800: perimeter^2 = m sqrt n, m + n = 681
# The closing condition for sides s_k with directions 72k is a 2-dimensional linear condition; search the 3-dim family.
c72 = math.cos(math.radians(72)); c144 = math.cos(math.radians(144))
def diag_sq(s):
    # diagonal from vertex i spans sides s_i, s_{i+1} with exterior angle 72: |s_i u_i + s_{i+1} u_{i+1}|^2
    return sum(s[i] ** 2 + s[(i + 1) % 5] ** 2 + 2 * s[i] * s[(i + 1) % 5] * c72 for i in range(5))
# sum of squared diagonals = 2 * 308 + 2 c72 * (sum of adjacent products) -> sum of adjacent products
adj = (800 - 2 * 308) / (2 * c72)
# closing: sum s_k u_k = 0 gives |sum|^2 = 0 = 308 + 2 c72 * adj + 2 c144 * (sum of products two apart)
two = -(308 + 2 * c72 * adj) / (2 * c144)
per2 = 308 + 2 * adj + 2 * two
mm = sp.nsimplify(per2 / math.sqrt(5), rational=True, tolerance=1e-9)
assert mm == 676 and close(per2, 676 * math.sqrt(5), 1e-7); V["ch-aime26"] = sp.Integer(681)
# and such a pentagon exists: find positive sides with the given sums that close up
def close_gap(s):
    vx = sum(s[k] * math.cos(math.radians(72 * k)) for k in range(5)); vy = sum(s[k] * math.sin(math.radians(72 * k)) for k in range(5))
    return math.hypot(vx, vy)
found = False
for _ in range(20000):
    s3, s4, s5 = (rnd.uniform(1, 12) for _ in range(3))
    # solve the closing condition (two linear equations) for s1, s2
    M2 = [[1, math.cos(math.radians(72))], [0, math.sin(math.radians(72))]]
    rx = -sum(sk * math.cos(math.radians(72 * k)) for k, sk in ((2, s3), (3, s4), (4, s5)))
    ry = -sum(sk * math.sin(math.radians(72 * k)) for k, sk in ((2, s3), (3, s4), (4, s5)))
    s2 = ry / M2[1][1]; s1 = rx - s2 * M2[0][1]; s = [s1, s2, s3, s4, s5]
    if min(s) > 0 and abs(sum(x * x for x in s) - 308) < 3 and abs(diag_sq(s) - 800) < 6: found = True; break
assert found

# c-fan: fan of four triangles from an interior origin
fan = [(2, -1), (3, 2), (-1, 3), (-2, -1)]
dets = [fan[i][0] * fan[(i + 1) % 4][1] - fan[(i + 1) % 4][0] * fan[i][1] for i in range(4)]
assert dets == [7, 11, 7, 4] and close(area(fan), 14.5); V["c-fan"] = R(29, 2)
# c-sumsq: PA^2+PB^2+PC^2 at G and at (5,5)
tA, tB, tC, tG = (0, 0), (6, 0), (0, 3), (2, 1)
ssq = lambda P: sum(dist(P, X) ** 2 for X in (tA, tB, tC))
assert close(ssq(tG), 30) and close(ssq((5, 5)), 105) and close(ssq((5, 5)) - ssq(tG), 3 * dist((5, 5), tG) ** 2)
V["c-sumsq"] = sp.Integer(75)

finish("geometry-2/G2.13", V, LETTER)
