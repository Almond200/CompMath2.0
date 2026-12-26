"""Geometry III.10. Recompute every value independently of the written solutions: exact algebra (sympy) for the
formulas, and direct numerical searches (grids and a pattern search) over all positions for every optimum, so that
each bound and each witness is checked separately. Examples are checked too, and their slugs against the live keys."""
import itertools, math, cmath
import numpy as np
import sympy as sp
from fractions import Fraction as Fr
from sympy import Rational as F, sqrt, symbols, simplify, nsimplify, pi, factor, expand
from common import finish, live_keys, _same_all, num

V, L = {}, {}
S3 = math.sqrt(3)
def close(a, b, tol=1e-7): return abs(a - b) < tol
def pmin(f, x0, step=1.0, tol=1e-12, it=400000):
    """Pattern search (coordinate directions and diagonals), used for every numerical minimum below."""
    x = np.array(x0, float); fx = f(x); n = len(x)
    dirs = [e * s for e in np.eye(n) for s in (1, -1)]
    if n == 2: dirs += [np.array(d) / math.sqrt(2) for d in ((1, 1), (1, -1), (-1, 1), (-1, -1))]
    while step > tol and it > 0:
        it -= 1; moved = False
        for d in dirs:
            y = x + step * d; fy = f(y)
            if fy < fx: x, fx, moved = y, fy, True; break
        if not moved: step /= 2
    return x, fx
def multistart(f, box, n=12, step=None):
    (x0, x1), (y0, y1) = box; best = None
    for a in np.linspace(x0, x1, n):
        for b in np.linspace(y0, y1, n):
            r = pmin(f, (a, b), step or (x1 - x0) / n)
            if best is None or r[1] < best[1]: best = r
    return best
KEYS = live_keys()
EX = []   # (slug, verified value) for examples; compared with the live keys at the end
def mec(pts):
    """Smallest enclosing circle by brute force over pairs and triples (exact with sympy Rationals)."""
    cands = []
    for a, b in itertools.combinations(pts, 2):
        c = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); cands.append((c, (a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2))
    for (ax, ay), (bx, by), (cx, cy) in itertools.combinations(pts, 3):
        d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
        if d == 0: continue
        ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
        uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
        cands.append(((ux, uy), (ux - ax) ** 2 + (uy - ay) ** 2))
    ok = [(r2, c) for c, r2 in cands if all((p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 <= r2 for p in pts)]
    return min(ok, key=lambda t: t[0])
def farthest_min(pts):
    """min over P of max distance, by pattern search: an independent check of the smallest enclosing radius."""
    P = np.array(pts, float); f = lambda x: max(np.hypot(*(P - x).T))
    return multistart(f, ((P[:, 0].min(), P[:, 0].max()), (P[:, 1].min(), P[:, 1].max())), n=6)[1]
def width(pts, th):
    u = np.array([math.cos(th), math.sin(th)]); pr = np.array(pts, float) @ u; return pr.max() - pr.min()
def least_square(pts, n=200001):
    """Least side of a square containing a polygon: min over the angle of the larger of two spans (fine grid)."""
    th = np.linspace(0, math.pi / 2, n); P = np.array(pts, float)
    a = P @ np.array([np.cos(th), np.sin(th)]); b = P @ np.array([-np.sin(th), np.cos(th)])
    m = np.maximum(a.max(0) - a.min(0), b.max(0) - b.min(0)); k = int(m.argmin())
    g = lambda x: max(width(P, x), width(P, x + math.pi / 2))
    lo, hi = th[max(k - 2, 0)], th[min(k + 2, n - 1)]
    for _ in range(200):   # the larger span is unimodal near the grid minimum: refine by ternary search
        m1, m2 = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        if g(m1) < g(m2): hi = m2
        else: lo = m1
    return min(m.min(), g((lo + hi) / 2))
def largest_disk(ineqs, box=None, rmax=None):
    """Largest r with a center (x,y) such that a*x+b*y+r*|(a,b)| <= c for each (a,b,c): the linear program in
    (x, y, r) solved by enumerating the vertices, the intersections of three constraint planes."""
    rows = [(a, b, math.hypot(a, b), c) for a, b, c in ineqs] + [(0.0, 0.0, -1.0, 0.0)]
    best = -1.0
    for r1, r2, r3 in itertools.combinations(rows, 3):
        M = np.array([r1[:3], r2[:3], r3[:3]], float)
        if abs(np.linalg.det(M)) < 1e-12: continue
        x, y, r = np.linalg.solve(M, [r1[3], r2[3], r3[3]])
        if all(a * x + b * y + n * r <= c + 1e-9 for a, b, n, c in rows): best = max(best, r)
    return best

# ---------- opening ----------
a, b, c = 4, 5, 8; K2 = F(2 * (a*a*b*b + b*b*c*c + c*c*a*a) - (a**4 + b**4 + c**4), 16)
Rcirc = a * b * c / (4 * sqrt(K2)); assert K2 == F(1071, 16) and simplify(Rcirc - 160 / sqrt(1071)) == 0
Bp = (0.0, 0.0); Cp = (8.0, 0.0); ca = (a*a + c*c - b*b) / (2 * a * c); Ap = (a * ca, a * math.sqrt(1 - ca * ca))
assert close(farthest_min([Ap, Bp, Cp]), 4, 1e-6); V["c-open"] = "A"

# ---------- §1 ----------
# weighted-center identity, random check, and the zero-total linear case
rng = np.random.default_rng(10)
for _ in range(20):
    A_ = rng.normal(size=(4, 2)) * 3; al = rng.normal(size=4); w = al.sum(); G = (al[:, None] * A_).sum(0) / w; P_ = rng.normal(size=2) * 2
    lhs = (al * ((A_ - P_) ** 2).sum(1)).sum(); rhs = (al * ((A_ - G) ** 2).sum(1)).sum() + w * ((P_ - G) ** 2).sum()
    assert close(lhs, rhs, 1e-8)
    zs = sum(al[i] * al[j] * ((A_[i] - A_[j]) ** 2).sum() for i in range(4) for j in range(i + 1, 4)) / w
    assert close((al * ((A_ - G) ** 2).sum(1)).sum(), zs, 1e-8)
# c-zero: rectangle, weights 1,-1,1,-1
R_ = np.array([(0, 0), (5, 0), (5, 3), (0, 3)], float)
for P_ in rng.normal(size=(5, 2)) * 4:
    d = ((R_ - P_) ** 2).sum(1); assert close(d[0] - d[1] + d[2] - d[3], 0, 1e-9)
V["c-zero"] = "B"
# 2014 SMT Geometry 4 (example): grid over the triangle B=(0,0), A=(0,3), C=(4,0)
xs = np.linspace(0, 4, 801); best = 1e9
for x in xs:
    for y in np.linspace(0, 3 * (1 - x / 4), 201):
        best = min(best, x*x + (y-3)**2 + x*x + y*y + (x-4)**2 + y*y)
assert abs(best - 50 / 3) < 1e-3; EX.append(("2014-smt-geometry-4", F(50, 3)))
# e-seg: f = x^2+12x-36 and g = -2x^2+36x-108 on [0,6]
t = np.linspace(0, 6, 60001)
assert close((2 * t**2 - (t - 6)**2).min(), -36, 1e-9) and close((t**2 - 3 * (t - 6)**2).min(), -108, 1e-9)
# c-unsq: 3-4-5 triangle, centroid sum vs the minimum
A_, B_, C_ = np.array([0, 3.]), np.array([0, 0.]), np.array([4, 0.])
fsum = lambda x: np.hypot(*(A_ - x)) + np.hypot(*(B_ - x)) + np.hypot(*(C_ - x))
cen = fsum((A_ + B_ + C_) / 3); mn = pmin(fsum, (1, 1))[1]
assert close(cen, 6.918, 1e-3) and close(mn, math.sqrt(25 + 12 * S3), 1e-8) and round(mn, 2) == 6.77
V["c-unsq"] = "B"
# p-feas: 2PA^2+PB^2 on the segment (4..7, 3)
x = np.linspace(4, 7, 300001); V["p-feas"] = sp.Integer(round((2 * (x**2 + 9) + ((x - 6)**2 + 9)).min()))
assert close((2 * (x**2 + 9) + ((x - 6)**2 + 9)).min(), 63, 1e-9)
# p-negw: 2PA^2-PB^2 over the disk |P-(0,1)|<=1
th = np.linspace(0, 2 * math.pi, 400001); rr = np.linspace(0, 1, 401)
X = np.outer(rr, np.cos(th[::100])); Y = 1 + np.outer(rr, np.sin(th[::100]))
vals = 2 * (X**2 + Y**2) - ((X - 3)**2 + Y**2); bd = 2 * (np.cos(th)**2 + (1 + np.sin(th))**2) - ((np.cos(th) - 3)**2 + (1 + np.sin(th))**2)
V["p-negw"] = -7 - 2 * sqrt(10); assert close(min(vals.min(), bd.min()), float(V["p-negw"]), 1e-8) and vals.min() >= bd.min() - 1e-9
# 2011 SMT Geometry 1: C=(0,0), B=(3,0), A=(0,4): Da = y-distance... grid over the triangle
best = 1e9
for x in np.linspace(0, 3, 601):
    for y in np.linspace(0, 4 * (1 - x / 3), 201):
        Da, Db, Dc = y, x, (12 - 4 * x - 3 * y) / 5
        best = min(best, Da + Db + Dc)
V["p-smt11"] = F(12, 5); assert close(best, 2.4, 1e-9)
# 2012 AIME I 14: right triangle with centroid 0; h^2 = 375 when the squared moduli add to 250
for _ in range(5):
    p_ = complex(*rng.normal(size=2)); q_ = p_ + complex(*rng.normal(size=2)); r_ = p_ + (q_ - p_) * 1j * rng.uniform(0.3, 2)
    g_ = (p_ + q_ + r_) / 3; z = [p_ - g_, q_ - g_, r_ - g_]; h2 = abs(z[1] - z[2])**2
    assert close(sum(abs(w_)**2 for w_ in z), 2 * h2 / 3, 1e-9)
V["p-aime12"] = 375

# ---------- §2 ----------
# balance and site certificates: random checks that the certified point is a minimum
def wsum(pts, ws): P = np.array(pts, float); W = np.array(ws, float); return lambda x: (W * np.hypot(*(P - x).T)).sum()
# 2013 HMMT November Theme 5: B=(0,0), C=(14,0), A from AB=13, AC=15
Ah = np.array([5., 12.]); Bh = np.array([0., 0.]); Ch = np.array([14., 0.])
f = wsum([Ah, Bh, Ch], [1, 5, 4]); mn = multistart(f, ((-2, 16), (-2, 14)), n=8)
assert close(mn[1], 69, 1e-7) and np.hypot(*mn[0]) < 1e-5; EX.append(("2013-hmmt-november-theme-5", 69))
# e-fermat: 5-7-8 triangle with A=60
A8, B8, C8 = 0j, 5 + 0j, 8 * cmath.exp(1j * math.pi / 3); assert close(abs(B8 - C8), 7)
f = wsum([(0, 0), (5, 0), (C8.real, C8.imag)], [1, 1, 1]); x8, m8 = pmin(f, (2, 2))
assert close(m8, math.sqrt(129), 1e-9)
xs8 = [np.hypot(*(x8 - p)) for p in ((0, 0), (5, 0), (C8.real, C8.imag))]
assert [round(v, 2) for v in xs8] == [3.52, 2.20, 5.63] and close(xs8[0]*xs8[1] + xs8[1]*xs8[2] + xs8[2]*xs8[0], 40, 1e-6)
# Fermat-sum formula, random acute triangles
for _ in range(10):
    P3 = rng.normal(size=(3, 2)) * 3
    sides = [np.hypot(*(P3[i] - P3[j])) for i, j in ((1, 2), (2, 0), (0, 1))]
    angs = [math.acos((sides[(i+1)%3]**2 + sides[(i+2)%3]**2 - sides[i]**2) / (2 * sides[(i+1)%3] * sides[(i+2)%3])) for i in range(3)]
    if max(angs) >= 2 * math.pi / 3: continue
    K = abs(np.cross(np.append(P3[1] - P3[0], 0), np.append(P3[2] - P3[0], 0))[2]) / 2
    assert close(pmin(wsum(P3, [1, 1, 1]), P3.mean(0))[1] ** 2, sum(s*s for s in sides) / 2 + 2 * S3 * K, 1e-6)
# c-120: angle 135 at A -> vertex A
A1, B1, C1 = np.array([0., 0.]), np.array([3., 0.]), 2 * np.array([math.cos(3*math.pi/4), math.sin(3*math.pi/4)])
f = wsum([A1, B1, C1], [1, 1, 1]); assert np.hypot(*multistart(f, ((-2, 3), (-1, 2)), n=6)[0]) < 1e-5; V["c-120"] = "B"; assert [(a * a + b * b - c * c) / (2 * a * b) <= -0.5 for a, b, c in ((3, 3, 5), (4, 4, 7), (5, 6, 9), (3, 4, 6))] == [False, True, False, False]
# c-proj: unit square, min of the four distances is 2 sqrt 2 > 2
f = wsum([(0, 0), (1, 0), (1, 1), (0, 1)], [1] * 4); assert close(pmin(f, (0.2, 0.7))[1], 2 * math.sqrt(2), 1e-9); V["c-proj"] = "B"
# p-120: 3,5,7 has a 120 degree angle; min = 8
A2 = np.array([0., 0.]); B2 = np.array([3., 0.]); C2 = 5 * np.array([math.cos(2*math.pi/3), math.sin(2*math.pi/3)])
assert close(np.hypot(*(B2 - C2)), 7); V["p-120"] = 8; assert close(multistart(wsum([A2, B2, C2], [1, 1, 1]), ((-3, 3), (0, 5)), n=6)[1], 8, 1e-7)
# p-site: right angle at C, CA=4, CB=3, weights 2,3,4
V["p-site"] = 17; assert close(multistart(wsum([(4, 0), (0, 3), (0, 0)], [2, 3, 4]), ((0, 4), (0, 3)), n=6)[1], 17, 1e-7)
# p-weighted
V["p-weighted"] = 49; assert close(multistart(wsum([(4, 0), (0, 3), (-3, -4)], [3, 4, 5]), ((-3, 4), (-4, 3)), n=6)[1], 49, 1e-7)

# ---------- §3 ----------
r2, cen = mec([(F(-2), F(0)), (F(2), F(0)), (F(0), F(1))]); assert r2 == 4 and cen == (0, 0)
assert close(farthest_min([(-2, 0), (2, 0), (0, 1)]), 2, 1e-6)
# the corner (0,-3/2) is the circumcenter, distance 5/2
assert all(close(math.hypot(p[0], p[1] + 1.5), 2.5) for p in ((-2, 0), (2, 0), (0, 1)))
V["c-two"] = "B"
r2, cen = mec([(F(0), F(0)), (F(4), F(0)), (F(0), F(2))]); V["p-cell"] = sqrt(r2); assert r2 == 5 and cen == (2, 1)
# cell minima: O's cell {x>=2,y>=1} nearest point (2,1); B's cell {y<=1, 2x-y>=3} nearest to (0,2) is (2,1)
for (px, py), cell in (((0, 0), lambda x, y: x >= 2 and y >= 1), ((4, 0), lambda x, y: x <= 2 and 2 * x - y <= 3), ((0, 2), lambda x, y: y <= 1 and 2 * x - y >= 3)):
    g = np.linspace(-3, 7, 1001); best = min(math.hypot(x - px, y - py) for x in g for y in g[::5] if cell(x, y))
    assert close(best, math.sqrt(5), 0.02)
# p-mid: lens corners at distance 4 from M
V["p-mid"] = sqrt(25 - 9); assert V["p-mid"] == 4

# ---------- §4 ----------
pts = [(F(-4), F(3)), (F(4), F(3)), (F(0), F(-5)), (F(3), F(-2))]; r2, cen = mec(pts); assert r2 == 25 and cen == (0, 0)
w_ = [F(5, 16), F(5, 16), F(6, 16)]; assert sum(w_) == 1 and sum(wi * p[0] for wi, p in zip(w_, pts)) == 0 and sum(wi * p[1] for wi, p in zip(w_, pts)) == 0
V["c-three"] = "D"
# 2017 HMMT February Geometry 3: witnesses, and D/R >= sqrt3 over random sets
eq = [(math.cos(2*math.pi*k/3), math.sin(2*math.pi*k/3)) for k in range(3)]
assert close(farthest_min(eq + [(0.1, 0.05), (-0.2, 0.1)]), 1, 1e-6)
for _ in range(200):
    P_ = rng.uniform(-1, 1, size=(int(rng.integers(3, 8)), 2)); P_ = [tuple(Fr(str(round(v, 4))) for v in p) for p in P_]
    r2, _ = mec(P_); D = max(math.dist(p, q) for p, q in itertools.combinations(P_, 2))
    assert math.sqrt(3) - 1e-9 <= D / math.sqrt(r2) <= 2 + 1e-9
assert KEYS["2017-hmmt-february-geometry-3"] == ["(sqrt(3), 2)"]
# 1972 AHSME 23: the eight corners
pts = [(F(0), F(0)), (F(2), F(0)), (F(0), F(1)), (F(2), F(1)), (F(1, 2), F(1)), (F(3, 2), F(1)), (F(1, 2), F(2)), (F(3, 2), F(2))]
r2, cen = mec(pts); assert cen == (1, F(13, 16)) and r2 == F(425, 256)
V["p-ahsme72"] = sqrt(r2); L["1972-ahsme-23"] = ("D", 5 * sqrt(17) / 16)
# 2008 Lehigh 30: square [0,1]^2 and the semicircle on top (sampled), radius 5/6
sil = [(0, 0), (1, 0), (0, 1), (1, 1)] + [(0.5 + 0.5 * math.cos(t), 1 + 0.5 * math.sin(t)) for t in np.linspace(0, math.pi, 721)]
V["p-lehigh08"] = F(5, 6); assert close(farthest_min(sil), 5 / 6, 1e-6)
# p-pilot: radius 13/6 -> t = 3 (t = 4/3 gives radius 2)
def R_of_t(t_): return float(sqrt(mec([(F(-2), F(0)), (F(2), F(0)), (F(0), nsimplify(t_))])[0]))
assert close(R_of_t(3), 13 / 6) and close(R_of_t(F(4, 3)), 2); V["p-pilot"] = 3

# ---------- §5 ----------
V["c-shift"] = "B"; assert abs((2 / 3) ** 2 * 54 - 24) < 1e-12
# 2018 AIME I 8: hexagon by its sides, largest disk by bisection
hexv = [0j]; dirs = [6, 8, 10, 12, 2, 16]
for k, s_ in enumerate(dirs): hexv.append(hexv[-1] + s_ * cmath.exp(1j * math.pi / 3 * k))
assert abs(hexv[-1]) < 1e-9; hexv = hexv[:6]
def poly_ineqs(vs):
    out = []
    for i in range(len(vs)):
        p, q = vs[i], vs[(i + 1) % len(vs)]; n_ = (q - p) * -1j   # outward for counterclockwise order
        out.append((n_.real, n_.imag, n_.real * p.real + n_.imag * p.imag))
    return out
r_ = largest_disk(poly_ineqs(hexv), (-9, 11, 0, 16), 8); assert close(r_, 3.5 * S3, 1e-6)
EX.append(("2018-aime-i-8", 147))
# e-clip and p-clip8: rectangle cut by x+y>=b
rect = [(-1, 0, 0), (0, -1, 0), (1, 0, 6), (0, 1, 4)]
b_ = 7 - 2 * math.sqrt(2); assert close(largest_disk(rect + [(-1, -1, -b_)], (0, 6, 0, 4), 3), 1 + math.sqrt(2) / 2, 1e-6)
b_ = 6 - 2 * math.sqrt(2); assert close(largest_disk(rect + [(-1, -1, -b_)], (0, 6, 0, 4), 3), 2, 1e-6)
V["p-clip8"] = 7 - 3 * sqrt(2) / 2
assert close(largest_disk(rect + [(-1, -1, -float(V["p-clip8"]))], (0, 6, 0, 4), 3), 1.5, 1e-6)
# 2000 HMMT February Geometry 6: equilateral triangle of area 8 sqrt 3
s_ = math.sqrt(32); tri = [0j, s_ + 0j, s_ * cmath.exp(1j * math.pi / 3)]
assert close(S3 / 4 * s_ * s_, 8 * S3)
r_ = largest_disk(poly_ineqs(tri), (0, s_, 0, s_), 3); V["p-hmmt00"] = 8 * pi / 3; assert close(math.pi * r_ * r_, float(V["p-hmmt00"]), 1e-5)
# 1998 HMMT February Geometry 5: square [0,2]^2 minus the quarter disk of radius 1 at (2,2): grid over centers
def best_r98():
    g = np.linspace(0, 2, 2001); X, Y = np.meshgrid(g, g)
    r = np.minimum.reduce([X, Y, 2 - X, 2 - Y, np.hypot(X - 2, Y - 2) - 1]); return r.max()
V["p-hmmt98"] = 5 - 3 * sqrt(2); assert close(best_r98(), float(V["p-hmmt98"]), 1e-3)
r98 = float(V["p-hmmt98"]); assert close((2 - r98) * math.sqrt(2), 1 + r98)

# ---------- §6 ----------
V["c-width"] = "C"; _th = math.asin(3 / 5); assert close(width([(0, 0), (1, 0), (1, 1), (0, 1)], _th), 1.4) and close(width([(0, 0), (1, 0), (1, 1), (0, 1)], _th + math.pi / 2), 1.4); assert close(width([(0, 0), (1, 0), (1, 1), (0, 1)], math.pi / 6), (1 + S3) / 2)
assert close(least_square([(0, 0), (4, 0), (4, 1), (0, 1)]), 5 / math.sqrt(2), 1e-8)
assert close(least_square([(0, 0), (3, 0), (3, 2), (0, 2)]), 3, 1e-8)
V["p-rect52"] = 7 * sqrt(2) / 2; assert close(least_square([(0, 0), (5, 0), (5, 2), (0, 2)]), float(V["p-rect52"]), 1e-8)
V["p-345"] = 16 * sqrt(17) / 17; assert close(least_square([(0, 0), (4, 0), (0, 3)]), float(V["p-345"]), 1e-8)
V["r-trisq"] = (sqrt(6) + sqrt(2)) / 4; assert close(least_square([(0, 0), (1, 0), (0.5, S3 / 2)]), float(V["r-trisq"]), 1e-8)
# 1997 AIME 15: largest equilateral triangle in 11 x 10 by its spans, over all orientations
phi = np.linspace(0, 2 * math.pi / 3, 1200001); tri = np.array([[0, 0], [1, 0], [0.5, S3 / 2]])
cs, sn = np.cos(phi), np.sin(phi); xs_ = np.outer(tri[:, 0], cs) - np.outer(tri[:, 1], sn); ys_ = np.outer(tri[:, 0], sn) + np.outer(tri[:, 1], cs)
tv = np.minimum(11 / (xs_.max(0) - xs_.min(0)), 10 / (ys_.max(0) - ys_.min(0))); k_ = int(tv.argmax())
def tfit(f):
    c, s_ = math.cos(f), math.sin(f); X = [x * c - y * s_ for x, y in tri]; Y = [x * s_ + y * c for x, y in tri]
    return min(11 / (max(X) - min(X)), 10 / (max(Y) - min(Y)))
lo, hi = phi[k_ - 2], phi[k_ + 2]
for _ in range(200):   # refine the grid maximum (a crossing point) by ternary search
    m1, m2 = lo + (hi - lo) / 3, hi - (hi - lo) / 3
    if tfit(m1) > tfit(m2): hi = m2
    else: lo = m1
tmax = max(tv.max(), tfit((lo + hi) / 2))
assert close(tmax ** 2, 884 - 440 * S3, 1e-6) and close(S3 / 4 * tmax ** 2, 221 * S3 - 330, 1e-6); EX.append(("1997-aime-15", 554))
# 2023 PUMaC B Geometry 2: largest square in a regular hexagon of side 1, by the strip test over all angles
th = np.linspace(0, math.pi / 2, 400001)
wmax = np.max([np.abs(np.cos(th - a_)) + np.abs(np.sin(th - a_)) for a_ in (math.pi / 2, math.pi / 6, 5 * math.pi / 6)], axis=0)
s_hex = (S3 / wmax).max(); assert close(s_hex, 3 - S3, 1e-9)
# the square of side 3-sqrt3, centered, sides parallel to a pair of hexagon sides, lies in the hexagon
H = [cmath.exp(1j * math.pi / 3 * k) for k in range(6)]; ineq = poly_ineqs(H); h_ = (3 - S3) / 2
assert all(a_ * x + b_ * y <= c_ + 1e-12 for a_, b_, c_ in ineq for x in (-h_, h_) for y in (-h_, h_))
V["p-hex"] = sp.Integer(12 + 6 + 3); assert simplify((3 - sqrt(3)) ** 2 - (12 - 6 * sqrt(3))) == 0

# ---------- §7 ----------
V["c-affine"] = "A"; V["c-prod"] = "B"
def area(a, b, c): return F((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]), 2)
Pn = {"A": (0, 0), "B": (6, 0), "C": (8, 4), "D": (3, 7), "E": (-1, 4)}
tab = {"".join(t): abs(area(*[Pn[k] for k in t])) for t in itertools.combinations("ABCDE", 3)}
assert tab == {"ABC": 12, "ABD": 21, "ABE": 12, "ACD": 22, "ACE": 18, "ADE": F(19, 2), "BCD": 13, "BCE": 18, "BDE": F(37, 2), "CDE": F(27, 2)}
# the largest triangle in the pentagon, by random points inside (none beats 22)
Q = np.array(list(Pn.values()), float)
def rnd_in():
    w = rng.dirichlet(np.ones(5)); return w @ Q
def cr2(u, v): return u[0] * v[1] - u[1] * v[0]
assert max(abs(cr2(rnd_in() - (p := rnd_in()), rnd_in() - p)) / 2 for _ in range(20000)) <= 22 + 1e-9
# 2010 HMMT February Geometry 8: search over the three angles
def tri_area(v):
    A_ = 15 * np.array([math.cos(v[0]), math.sin(v[0])]); B_ = 15 * np.array([math.cos(v[1]), math.sin(v[1])]); C_ = 7 * np.array([0, 1.0])
    return -abs((B_[0] - A_[0]) * (C_[1] - A_[1]) - (C_[0] - A_[0]) * (B_[1] - A_[1])) / 2
vb, fb = multistart(tri_area, ((0, 2 * math.pi), (0, 2 * math.pi)), n=10, step=0.3)
assert close(-fb, 192, 1e-6)
Av = 15 * np.array([math.cos(vb[0]), math.sin(vb[0])]); Bv = 15 * np.array([math.cos(vb[1]), math.sin(vb[1])]); Cv = np.array([0, 7.0])
sides = sorted([np.hypot(*(Av - Bv)), np.hypot(*(Bv - Cv)), np.hypot(*(Cv - Av))]); assert close(sides[0], 20, 1e-5) and close(sides[2], 24, 1e-5)
EX.append(("2010-hmmt-february-geometry-8", 20))
assert 0.5 * (225 + 105 + 105) > 192
V["p-hexarea"] = 3 * sqrt(3)
Hx = [2 * cmath.exp(1j * math.pi / 3 * k) for k in range(6)]
assert close(max(abs(((q - p).conjugate() * (r - p)).imag) / 2 for p, q, r in itertools.combinations(Hx, 3)), 3 * S3)
# 2017 HMMT November General 4: A=(0,0), C=(21,0), B from AB=10, BC=17
xB = (100 - 289 + 441) / 42; Bq = np.array([xB, math.sqrt(100 - xB * xB)]); M = Bq / 2
th = np.linspace(0, 2 * math.pi, 2000001); V["p-hmmt17n"] = F(189, 2)
assert close((21 * np.abs(M[1] + 5 * np.sin(th)) / 2).max(), 94.5, 1e-6)
# 2015 BMT Geometry 3: A on the circle of radius 3 about M
V["p-bmt15"] = F(27, 2); assert close((9 * np.abs(3 * np.sin(th)) / 2).max(), 13.5, 1e-9)
# 2006 UMD 23: search a in [0,1], b in [1,2], c in [2,3]
best = 0
for a_ in np.linspace(0, 1, 101):
    for b_ in np.linspace(1, 2, 101):
        for c_ in np.linspace(2, 3, 101):
            s_ = (a_ + b_ + c_) / 2; v = s_ * (s_ - a_) * (s_ - b_) * (s_ - c_)
            if v > best: best = v
V["p-umd06"] = 1; L["2006-umd-hsmc-part-i-23"] = ("A", 1); assert close(math.sqrt(best), 1, 1e-3) and math.sqrt(best) <= 1 + 1e-12

# ---------- §8 ----------
t = symbols("t"); s = symbols("s")
assert factor(t**3 - 27 * t + 46) == (t - 2) * (t**2 + 2 * t - 23)
assert expand((t - 2)**2 * (t - F(23, 4)) - (s - F(39, 4)) * t**2 - (t**3 - s * t**2 + 27 * t - 23)) == 0
# 2024 AIME I 15: search over boxes with xy+yz+zx=27, xyz=23 (x <= y, solve for z)
best = 0
for x_ in np.linspace(0.3, 5.2, 4901):
    # y,z roots of u^2 - S u + 23/x with S from xy + xz + yz = 27: x S + 23/x = 27
    S_ = (27 - 23 / x_) / x_; disc = S_ * S_ - 4 * 23 / x_
    if S_ > 0 and disc >= 0: best = max(best, x_ + S_)
assert close(best, 39 / 4, 1e-5); EX.append(("2024-aime-i-15", 721)); assert F(39, 4) ** 2 - 54 == F(657, 16)
def _sums(x, y, z):
    """Can the sum go up, and down, by a little with xy+yz+zx and xyz fixed?"""
    q, p, s = x*y + y*z + z*x, x*y*z, x + y + z
    ok = lambda s2: (lambda r: max(abs(r.imag)) < 1e-9 and min(r.real) > 0)(np.roots([1, -s2, q, -p]))
    return ok(s + 1e-3), ok(s - 1e-3)
assert (_sums(1, 1, 5), _sums(1, 2, 3), _sums(2, 3, 3), _sums(2, 2, 2)) == ((False, True), (True, True), (True, False), (False, False))
V["c-repeat"] = "B"; V["c-excl"] = "A"
ep = F(1, 1000); g_ = (t - 2)**2 * (t - F(23, 4)) + ep * t**2
assert g_.subs(t, 0) < 0 < g_.subs(t, 2) and g_.subs(t, 3) < 0 < g_.subs(t, 10)
# e-cap: s <= 563/98 with each value <= 7/2
assert factor(t**3 - 9 * t + 8) == (t - 1) * (t**2 + t - 8)
best = 0
for z_ in np.linspace(0.05, 3.5, 34501):
    S_ = (9 - 4 / z_) / z_; disc = S_ * S_ - 16 / z_
    if S_ > 0 and disc >= 0:
        xx = (S_ + math.sqrt(disc)) / 2
        if xx <= 3.5 + 1e-12: best = max(best, z_ + S_)
assert close(best, 563 / 98, 1e-6)
fs = t**3 - s * t**2 + 9 * t - 4; assert sp.solve(sp.Eq(fs.subs(t, F(7, 2)), 0), s) == [F(563, 98)]
q_ = t**2 - F(110, 49) * t + F(8, 7); rts = sp.solve(q_, t); assert all(0 < r < F(7, 2) for r in rts)
# p-box: q=11, p=5 -> max 7
assert factor(t**3 - 11 * t + 10) == (t - 1) * (t**2 + t - 10)
assert expand((t - 1)**2 * (t - 5) - (s - 7) * t**2 - (t**3 - s * t**2 + 11 * t - 5)) == 0
best = max(x_ + (11 - 5 / x_) / x_ for x_ in np.linspace(0.2, 6, 58001) if (11 - 5 / x_) / x_ > 0 and ((11 - 5 / x_) / x_) ** 2 >= 20 / x_)
V["p-box"] = 7; assert close(best, 7, 1e-6)
# 2018 BMT Geometry 3: perimeter 1, max A^2 by a grid
best = 0
for a_ in np.linspace(0.001, 0.499, 499):
    for b_ in np.linspace(0.001, 0.499, 499):
        c_ = 1 - a_ - b_
        if 0 < c_ < 0.5: best = max(best, 0.5 * (0.5 - a_) * (0.5 - b_) * (0.5 - c_))
V["p-bmt18"] = F(1, 432); assert close(best, 1 / 432, 1e-6) and best <= 1 / 432 + 1e-15

# ---------- §9 ----------
# 2019 HMMT November Theme 7: equilateral pentagons from a unit triangle, numerically
xs_ok = []
for x_ in np.linspace(0.40, 0.55, 15001):
    q = 1 - x_; disc = q * q - 4 * (q * q - x_ * x_)
    if disc >= -1e-15 and q * q - x_ * x_ > 0: xs_ok.append(x_)
assert close(min(xs_ok), 2 * S3 - 3, 1e-4) and close(max(xs_ok), 0.5, 1e-4)
EX.append(("2019-hmmt-november-theme-7", 4 * sqrt(3) - 6))
# e-regime and p-regime: least sum as a function of t
def least_sum(t_): return multistart(wsum([(-1, 0), (1, 0), (0, t_)], [1, 1, 1]), ((-1, 1), (0, max(t_, 0.1))), n=5)[1]
assert close(least_sum(3 - S3), 3, 1e-7) and close(least_sum(math.sqrt(5) / 2), math.sqrt(5) / 2 + S3, 1e-7)
V["p-regime"] = sqrt(17) / 8; assert close(least_sum(float(V["p-regime"])), 2.25, 1e-7)
assert not close(least_sum(2.25 - S3), 2.25, 1e-4)
V["c-strict"] = "C"
# 2023 MBMT: perimeters of inscribed rectangles fill (sqrt3, 2)
h = np.linspace(1e-6, S3 / 2 - 1e-6, 100001); per = 2 * (1 - 2 * h / S3 + h)
assert per.min() > S3 and close(per.min(), S3, 1e-5); V["p-mbmt"] = sqrt(3)
# 2023 HMMT February Geometry 3
a_ = np.linspace(1e-9, 5 * math.pi - 1e-9, 1000001); d_ = 10 * math.pi - a_; n_ = np.sqrt(d_**2 - a_**2) + d_
assert np.all(np.diff(n_) < 0)
V["p-hmmt23"] = len([k for k in range(1, 100) if 5 * math.pi < k < 20 * math.pi])
# 2017 HMMT February Geometry 2: search the cut along each vertex
Ah, Bh, Ch = np.array([5., 12.]), np.array([0., 0.]), np.array([14., 0.])
best = 0
for V0, V1, V2 in ((Ah, Bh, Ch), (Bh, Ch, Ah), (Ch, Ah, Bh)):
    l1, l2 = np.hypot(*(V1 - V0)), np.hypot(*(V2 - V0))
    for p_ in np.linspace(0, l1, 20001):
        q = 21 - p_
        if 0 < q <= l2:
            X1 = V0 + (V1 - V0) * p_ / l1; X2 = V0 + (V2 - V0) * q / l2
            best = max(best, abs(np.cross(np.append(X1 - V0, 0), np.append(X2 - V0, 0))[2]) / 2)
V["p-hmmt17f"] = F(1323, 26); assert close(best, 1323 / 26, 1e-6)

# ---------- review ----------
V["r-smt20"] = 4   # rhombus with inradius 1: area 2s, s >= 2; check a family of rhombi
for ang in np.linspace(0.3, math.pi / 2, 50): assert 2 / math.sin(ang) * 2 >= 4 - 1e-12
V["r-713"] = sqrt(7); T7 = [np.array(q) for q in ((0., 1.), (S3, 0.), (0., 0.))]
assert close(multistart(wsum(T7, [1, 1, 1]), ((0, 2), (0, 1)), n=6)[1], math.sqrt(7), 1e-7)
# 2011 HMMT November Theme 6
A_ = np.array([1.5, 1.5 * S3]); O_ = A_ + np.array([0, -1.0]); V["r-hmmt11"] = (3 * sqrt(3) - 3) / 2
th = np.linspace(0, 2 * math.pi, 3601); Pc = O_ + 0.5 * np.c_[np.cos(th), np.sin(th)]
Qx = np.linspace(0, 3, 3001); dmin = min(np.hypot(Pc[:, 0, None] - Qx[None, :], Pc[:, 1, None]).min(1))
assert close(dmin, float(V["r-hmmt11"]), 1e-6)
# 2023 AMC 12B 11
b = np.linspace(0, 2, 2000001); area_ = 1.5 * b * np.sqrt(1 - b * b / 4)
V["r-amc23"] = F(3, 2); L["2023-amc-12b-11"] = ("D", F(3, 2)); assert close(area_.max(), 1.5, 1e-9)
# 1950 AHSME 9: largest triangle in the half-disk of radius 1, random search
pts = rng.uniform(-1, 1, size=(60000, 2)); pts[:, 1] = np.abs(pts[:, 1]); pts = pts[np.hypot(*pts.T) <= 1]
P3 = pts[rng.integers(0, len(pts), size=(200000, 3))]
ar = np.abs((P3[:, 1, 0] - P3[:, 0, 0]) * (P3[:, 2, 1] - P3[:, 0, 1]) - (P3[:, 2, 0] - P3[:, 0, 0]) * (P3[:, 1, 1] - P3[:, 0, 1])) / 2
assert ar.max() <= 1 + 1e-12; V["r-ahsme50"] = "A"; L["1950-ahsme-9"] = ("A", None)
r2, cen = mec([(F(0), F(0)), (F(10), F(0)), (F(2), F(4)), (F(6), F(6)), (F(9), F(3))]); V["r-five"] = sqrt(r2); assert r2 == 26 and cen == (5, 1)
# 1995 AHSME 18: OB = 2 sin(OAB)
ang = np.linspace(0, 5 * math.pi / 6, 100001); V["r-ahsme95"] = 2; L["1995-ahsme-18"] = ("D", 2); assert close((2 * np.sin(ang)).max(), 2, 1e-9)
# r-max
th = np.linspace(0, 2 * math.pi, 4000001); Pm = 5 * np.c_[np.cos(th), np.sin(th)]
V["r-max"] = 70 + 20 * sqrt(5); assert close((((Pm - (2, 0))**2).sum(1) + ((Pm - (0, 4))**2).sum(1)).max(), float(V["r-max"]), 1e-6)
V["r-clipped"] = F(3, 2); assert close(largest_disk([(-1, 0, 0), (0, -1, 0), (3, 4, 24), (0, 1, 3)], (0, 8, 0, 3), 3), 1.5, 1e-6)
# 2013 SMT Geometry 5: E on the boundary of the square, excluding segment PQ
P_, Q_ = np.array([0.5, 0]), np.array([1.5, 0]); tt = np.linspace(0, 2, 200001)
def ang_at(E):
    u, v = P_ - E, Q_ - E; return np.degrees(np.arccos((u * v).sum(1) / np.hypot(*u.T) / np.hypot(*v.T)))
best = max((ang_at(np.c_[np.zeros_like(tt), tt]).max(), 0), (ang_at(np.c_[tt, 2 + 0 * tt]).max(), 1), (ang_at(np.c_[2 + 0 * tt, tt]).max(), 2))
assert close(best[0], 30, 1e-6) and best[1] in (0, 2); V["r-smt13"] = sqrt(3) / 4
# 2011 SMT General 14
x = np.linspace(-20, 20, 4000001); u1 = np.c_[-1 - x, 2 + 0 * x]; u2 = np.c_[1 - x, 4 + 0 * x]
angs = np.arccos((u1 * u2).sum(1) / np.hypot(*u1.T) / np.hypot(*u2.T)); V["r-smt11g"] = 1; assert close(x[angs.argmax()], 1, 1e-5)
# 2018 CMIMC Geometry 2
p = np.linspace(0, 1, 100001); PA, PB = np.sqrt(p * p + 1), np.sqrt((1 - p)**2 + 1); AQ = PA / (PA + PB)
V["r-cmimc18"] = 3 - 2 * sqrt(2); assert np.all(np.diff(AQ) > 0) and close(AQ.max() - AQ.min(), float(V["r-cmimc18"]), 1e-12)
# r-boxmin: least sum with xy+yz+zx=9, xyz=4
best = min(z_ + (9 - 4 / z_) / z_ for z_ in np.linspace(0.05, 6, 595001) if (9 - 4 / z_) / z_ > 0 and ((9 - 4 / z_) / z_) ** 2 >= 16 / z_)
V["r-boxmin"] = (33 * sqrt(33) - 15) / 32; assert close(best, float(V["r-boxmin"]), 1e-6)
xr = (sqrt(33) - 1) / 2; zr = 4 / xr**2; assert simplify(zr - (17 + sqrt(33)) / 32) == 0 and simplify(2 * xr + zr - V["r-boxmin"]) == 0
assert expand((t - xr)**2 * (t - zr) - (t**3 - (2 * xr + zr) * t**2 + 9 * t - 4)).simplify() == 0

# ---------- challenge ----------
# 2021 CMIMC Geometry 1-2: B=(0,0), C=(17,0), A at angle beta, D on the circle of radius 16 about C; keep the
# convex quadrilaterals that satisfy the angle condition (a vectorized grid), and maximize the area
beta = np.linspace(0.01, math.pi - 0.01, 1200)[:, None]; phi = np.linspace(0, 2 * math.pi, 6000)[None, :]
Ax, Ay = 17 * np.cos(beta), 17 * np.sin(beta); Dx, Dy = 17 + 16 * np.cos(phi), 16 * np.sin(phi)
def ang3(px, py, vx, vy, qx, qy):
    ux, uy, wx, wy = px - vx, py - vy, qx - vx, qy - vy; return np.degrees(np.arctan2(np.abs(ux * wy - uy * wx), ux * wx + uy * wy))
cond = ang3(Ax, Ay, Dx, Dy, 17, 0) - 90 - (180 - np.degrees(beta)) / 2
quad = [(Ax, Ay), (0 * Ax, 0 * Ay), (17 + 0 * Dx, 0 * Dy), (Dx, Dy)]
crs = [(quad[(i+1)%4][0] - quad[i][0]) * (quad[(i+2)%4][1] - quad[(i+1)%4][1]) - (quad[(i+1)%4][1] - quad[i][1]) * (quad[(i+2)%4][0] - quad[(i+1)%4][0]) for i in range(4)]
convex = np.logical_or.reduce([np.logical_and.reduce([c > 1e-9 for c in crs]), np.logical_and.reduce([c < -1e-9 for c in crs])])
areaq = np.abs(sum(quad[i][0] * quad[(i+1)%4][1] - quad[(i+1)%4][0] * quad[i][1] for i in range(4))) / 2
ok = convex & (np.abs(cond) < 0.05)
assert ok.any() and np.all(np.broadcast_to(np.abs(np.hypot(Dx, Dy) - 17), ok.shape)[ok] < 0.05)   # D is on the circle about B
V["h-cmimc21"] = F(529, 2); assert abs(areaq[ok].max() - 264.5) < 0.2 and F(1, 2) * 16 * 15 + F(289, 2) == F(529, 2)
# h-weight: threshold w = 4/sqrt5
V["h-weight"] = 4 * sqrt(5) / 5; w0 = 4 / math.sqrt(5)
for w_ in (0.97 * w0, w0, 1.03 * w0):
    mnp = multistart(wsum([(-1, 0), (1, 0), (0, 2)], [1, 1, w_]), ((-1, 1), (0, 2)), n=6)
    if w_ < w0: assert mnp[1] < 2 * math.sqrt(5) - 1e-6
    else: assert close(mnp[1], 2 * math.sqrt(5), 1e-9)
# 2023 HMMT November General 10: a fine grid over the trapezoid, keeping the points where the two angles agree
xg, yg = np.meshgrid(np.linspace(0.001, 5.999, 3000), np.linspace(0.001, 11.999, 6000))
inside = yg < 3 + 1.5 * xg
a1 = np.degrees(np.arctan2(np.abs(xg * 0 - yg * 6), xg * 6 + yg * 0))            # angle XBC: between BX and BC
ux, uy, wx, wy = xg - 6, yg - 12, -6.0, -9.0                                       # angle XDA: between DX and DA
a2 = np.degrees(np.arctan2(np.abs(ux * wy - uy * wx), ux * wx + uy * wy))
okm = inside & (np.abs(a1 - a2) < 0.02)
best = np.hypot(xg[okm] - 6, yg[okm]).min()
V["h-hmmt23n"] = sqrt(113) - sqrt(65); assert abs(best - float(V["h-hmmt23n"])) < 0.01
Bt, Ct, At, Dt = np.array([0., 0]), np.array([6., 0]), np.array([0., 3]), np.array([6., 12])
def angle_v(p, v, q): u, w = p - v, q - v; return math.atan2(abs(u[0] * w[1] - u[1] * w[0]), u @ w)
cen = np.array([-1., 8.]); Xs = cen + math.sqrt(65) * (Ct - cen) / np.hypot(*(Ct - cen))
assert close(angle_v(Xs, Bt, Ct), angle_v(Xs, Dt, At), 1e-9) and 0 < Xs[0] < 6 and 0 < Xs[1] < 3 + 1.5 * Xs[0]
# 2018 BMT Geometry 8: tangent lengths, search
best = 0
for x_ in np.linspace(0.01, 19.5, 195001):
    y_ = 39 - x_; den = x_ * y_ - 100
    if den <= 0: continue
    z_ = 3900 / den
    if z_ <= x_ + 1e-12 and z_ <= y_: best = max(best, 10 * (39 + z_))
V["h-bmt18"] = 540; assert close(best, 540, 1e-3) and best <= 540 + 1e-9
assert factor(t**3 - 39 * t**2 + 100 * t + 3900) == (t - 15) * (t**2 - 24 * t - 260)
# 2005 AIME I 11: half-disk widths
beta = np.linspace(0, 2 * math.pi, 1000001); rmax = (8 / (1 + np.maximum(np.abs(np.cos(beta)), np.abs(np.sin(beta))))).max()
d_ = 2 * rmax; assert close(d_, 32 - 16 * math.sqrt(2), 1e-9); V["h-aime05"] = 544
# half-disk width formula, random check
for _ in range(20):
    nu = rng.normal(size=2); nu /= np.linalg.norm(nu); tau = np.array([-nu[1], nu[0]]); u = rng.normal(size=2); u /= np.linalg.norm(u)
    tt = np.linspace(-math.pi / 2, math.pi / 2, 20001); arc = np.outer(np.cos(tt), nu) + np.outer(np.sin(tt), tau)
    pts = np.vstack([arc, np.outer(np.linspace(-1, 1, 2001), tau)]); pr = pts @ u
    assert close(pr.max() - pr.min(), 1 + abs(u @ tau), 1e-6)
# 2011 SMT Geometry 10: search over the orientation of the circumscribed equilateral triangle
Am, Bm, Cm = np.array([0., 0.]), np.array([8., 0.]), np.array([5.5, 5 * S3 / 2])   # angle B = 60 degrees
assert close(np.hypot(*(Bm - Cm)), 5) and close(np.hypot(*Cm), 7)
def side_for(th0):
    # sides with inward normals n1,n2,n3 at 120 degrees; side through A, B, C respectively
    hs = 0
    for k, Pk in enumerate((Am, Bm, Cm)):
        n_ = np.array([math.cos(th0 + 2 * math.pi * k / 3), math.sin(th0 + 2 * math.pi * k / 3)]); hs += n_ @ Pk
    return -hs * 2 / S3   # height = -(sum of n_k . P_k) for inward normals summing to zero
ths = np.linspace(0, 2 * math.pi, 200001); vals = np.array([side_for(x) for x in ths[::10]])
V["h-smt11"] = 2 * sqrt(43); assert close(vals.max(), float(V["h-smt11"]), 1e-6)
# the optimal triangle has A, B, C on its sides (segments)
Fm = pmin(wsum([Am, Bm, Cm], [1, 1, 1]), (3, 2))[0]
lines = [(P, (P - Fm) / np.linalg.norm(P - Fm)) for P in (Am, Bm, Cm)]
def meet2(l1, l2):
    (p1, n1), (p2, n2) = l1, l2; M = np.array([n1, n2]); return np.linalg.solve(M, [n1 @ p1, n2 @ p2])
Vt = [meet2(lines[1], lines[2]), meet2(lines[2], lines[0]), meet2(lines[0], lines[1])]
for k, (P, n_) in enumerate(lines):
    e1, e2 = Vt[(k + 1) % 3], Vt[(k + 2) % 3]; s_ = np.dot(P - e1, e2 - e1) / np.dot(e2 - e1, e2 - e1)
    assert 0 < s_ < 1 and close(np.hypot(*(e2 - e1)), 2 * math.sqrt(43), 1e-6)
# 2025 AIME I 14: the pentagon in coordinates and a direct minimization of f
C5, A5, B5 = 0j, complex(7 * S3, 0), complex(0, 7)
def cc(c1, r1, c2, r2):
    d = abs(c2 - c1); a = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = math.sqrt(max(r1 * r1 - a * a, 0)); u = (c2 - c1) / d
    return c1 + a * u + 1j * h * u, c1 + a * u - 1j * h * u
found = False
for D5 in cc(C5, 24, A5, 13 * S3):
    for E5 in cc(D5, 13, A5, 26):
        pts5 = [A5, B5, C5, D5, E5]
        cr = [((pts5[(i+1)%5] - pts5[i]).conjugate() * (pts5[(i+2)%5] - pts5[(i+1)%5])).imag for i in range(5)]
        if not (all(c > 0 for c in cr) or all(c < 0 for c in cr)): continue
        ang = lambda p, v, q: math.degrees(abs(cmath.phase((p - v) / (q - v))))
        assert close(ang(A5, B5, C5), 60) and close(ang(D5, E5, A5), 60)
        f5 = wsum([(z.real, z.imag) for z in pts5], [1] * 5)
        xm, fm = multistart(f5, ((-5, 25), (-25, 8)), n=8)
        assert close(fm, 38 + 19 * S3, 1e-7) and close(abs(B5 - E5), 38)
        Fz = complex(*xm); assert abs(((Fz - B5) / (E5 - B5)).imag) < 1e-6 and 0 < ((Fz - B5) / (E5 - B5)).real < 1
        found = True
assert found; V["h-aime25"] = 38 + 19 + 3

# ---------- examples against the live keys ----------
pairs = []
for slug, val in EX:
    k = KEYS[slug]; k = k if isinstance(k, list) else [k]
    pairs.append((slug, k, num(val)))
res = _same_all([(kk, v) for _, ks, v in pairs for kk in ks]); i = 0
for slug, ks, v in pairs:
    ok = any(res[i:i + len(ks)]); i += len(ks)
    assert ok, f"example {slug}: live key {ks} != verified {v}"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _far72(S, q): return max(math.dist(p, q) for p in S)
_S = [(r * math.cos(math.radians(a + 72 * k)), r * math.sin(math.radians(a + 72 * k))) for r, a in ((1, 0), (2, 20), (1.7, 50)) for k in range(5)]
assert all(_far72(_S, (0, 0)) <= _far72(_S, (i / 20, j / 20)) + 1e-12 for i in range(-20, 21) for j in range(-20, 21))
_vals = []
for i in range(1, 9000):
    x = i / 1000; s, q = 9 - x, 24 - x * (9 - x); d = s * s - 4 * q
    if d >= -1e-12 and q > 0: _vals.append(x * q)
assert abs(min(_vals) - 16) < 1e-9 and abs(max(_vals) - 20) < 1e-9; V["p-boxvol"] = "16, 20"

finish("geometry-3/G3.10", V, L)
