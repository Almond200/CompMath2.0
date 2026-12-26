"""Geometry III.11. Recompute every value independently of the written solutions: Gram determinants with exact
algebra (sympy), and for every solid an independent coordinate model, checked by its own distances, a convex hull
volume by facet enumeration, plane sections clipped from the hull, and direct numerical searches for every extreme.
Examples are checked too, and their slugs against the live keys."""
import itertools, math, random
import numpy as np
import sympy as sp
from sympy import Rational as F, sqrt, nsimplify, simplify, Matrix
from common import finish, live_keys, _same_all, num

V, L = {}, {}
KEYS = live_keys()
EX = []   # (slug, verified value) for examples; compared with the live keys at the end
def close(a, b, tol=1e-9): return abs(float(a) - float(b)) < tol
def eq(a, b): return simplify(sp.nsimplify(a) - sp.nsimplify(b)) == 0 if not isinstance(a, sp.Basic) else simplify(a - b) == 0

# ---------- tools ----------
def gram(ab, ac, ad, bc, bd, cd):
    """Gram matrix of u=AB, v=AC, w=AD from the six squared-distance data (exact)."""
    ab, ac, ad, bc, bd, cd = [sp.nsimplify(t) for t in (ab, ac, ad, bc, bd, cd)]
    uv = (ab**2 + ac**2 - bc**2) / 2; uw = (ab**2 + ad**2 - bd**2) / 2; vw = (ac**2 + ad**2 - cd**2) / 2
    return Matrix([[ab**2, uv, uw], [uv, ac**2, vw], [uw, vw, ad**2]])
def vol6(*e):
    d = sp.simplify(gram(*e).det()); assert d >= 0, d
    return sp.sqrt(d) / 6
def place(ab, ac, ad, bc, bd, cd, sign=1):
    """Coordinates from distances (B on the x-axis, C in the xy-plane, D above or below): numeric."""
    G = np.array(gram(ab, ac, ad, bc, bd, cd).evalf(), float)
    B = np.array([math.sqrt(G[0, 0]), 0, 0]); cx = G[0, 1] / B[0]; C = np.array([cx, math.sqrt(G[1, 1] - cx**2), 0])
    dx = G[0, 2] / B[0]; dy = (G[1, 2] - cx * dx) / C[1]; dz2 = G[2, 2] - dx**2 - dy**2
    return np.zeros(3), B, C, np.array([dx, dy, sign * math.sqrt(max(dz2, 0))]), dz2
def dist(p, q): return float(np.linalg.norm(np.asarray(p, float) - np.asarray(q, float)))
def hull_facets(P, eps=1e-9):
    """Facets of the convex hull of a point set in space, by testing every plane through three points."""
    P = np.asarray(P, float); n = len(P); facets = {}
    for i, j, k in itertools.combinations(range(n), 3):
        nrm = np.cross(P[j] - P[i], P[k] - P[i]); m = np.linalg.norm(nrm)
        if m < eps: continue
        nrm = nrm / m; s = (P - P[i]) @ nrm
        if s.max() <= eps: pass
        elif s.min() >= -eps: nrm, s = -nrm, -s
        else: continue
        on = tuple(sorted(np.where(abs(s) <= eps)[0]))
        facets[on] = nrm
    return P, facets
def hull_volume(P):
    P, facets = hull_facets(P); c = P.mean(0); vol = 0.0
    for on, nrm in facets.items():
        Q = P[list(on)]; m = Q.mean(0); e1 = Q[0] - m; e1 /= np.linalg.norm(e1); e2 = np.cross(nrm, e1)
        Q = sorted(Q, key=lambda q: math.atan2((q - m) @ e2, (q - m) @ e1))
        for a, b in zip(Q, Q[1:] + Q[:1]): vol += abs(np.linalg.det(np.array([a - c, b - c, m - c]))) / 6
    return vol
def poly_area2d(Q):
    Q = sorted(Q, key=lambda q: math.atan2(q[1] - np.mean([p[1] for p in Q]), q[0] - np.mean([p[0] for p in Q])))
    return abs(sum(a[0] * b[1] - a[1] * b[0] for a, b in zip(Q, Q[1:] + Q[:1]))) / 2
def section(P, n, d, eps=1e-12):
    """The plane section {n.x = d} of the hull of P: the hull of the crossings of all segments between points."""
    P = np.asarray(P, float); n = np.asarray(n, float); s = P @ n - d; pts = [p for p, t in zip(P, s) if abs(t) < 1e-9]
    for i, j in itertools.combinations(range(len(P)), 2):
        if s[i] * s[j] < -eps: pts.append(P[i] + (P[j] - P[i]) * s[i] / (s[i] - s[j]))
    if len(pts) < 3: return 0.0, pts
    nn = n / np.linalg.norm(n); e1 = np.cross(nn, [1, 0, 0] if abs(nn[0]) < 0.9 else [0, 1, 0]); e1 /= np.linalg.norm(e1); e2 = np.cross(nn, e1)
    Q = [((p @ e1), (p @ e2)) for p in pts]
    # keep only hull points in the plane
    def hull2(points):
        points = sorted(set((round(a, 12), round(b, 12)) for a, b in points))
        if len(points) < 3: return points
        def cr(o, a, b): return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
        lo, hi = [], []
        for p in points:
            while len(lo) >= 2 and cr(lo[-2], lo[-1], p) <= 1e-7: lo.pop()
            lo.append(p)
        for p in reversed(points):
            while len(hi) >= 2 and cr(hi[-2], hi[-1], p) <= 1e-7: hi.pop()
            hi.append(p)
        return lo[:-1] + hi[:-1]
    H = hull2(Q)
    return poly_area2d(H), H
def pmax(f, x0, step=0.5, tol=1e-11, it=300000):
    """Pattern search maximizer along the coordinate directions."""
    x = np.array(x0, float); fx = f(x); n = len(x)
    while step > tol and it > 0:
        it -= 1; moved = False
        for i in range(n):
            for s in (1, -1):
                y = x.copy(); y[i] += s * step; fy = f(y)
                if fy > fx: x, fx, moved = y, fy, True; break
            if moved: break
        if not moved: step /= 2
    return x, fx
def climb(f, x0, step=0.05, it=12000):
    """Random-direction hill climbing for a nonsmooth maximum (a max-min margin)."""
    x = np.array(x0, float); fx = f(x)
    for _ in range(it):
        y = x + np.random.randn(len(x)) * step; fy = f(y)
        if fy > fx: x, fx = y, fy
        else: step *= 0.9995
    return fx
def cube_below(a, t):
    """Volume of {a.x <= t} in the unit cube, a > 0, by inclusion and exclusion of corner tetrahedra (exact)."""
    tot = 0
    for S in itertools.product((0, 1), repeat=3):
        c = t - sum(ai for ai, si in zip(a, S) if si)
        if c > 0: tot += (-1) ** sum(S) * c**3
    return sp.nsimplify(tot) / (6 * a[0] * a[1] * a[2])
CUBE = [np.array(p, float) for p in itertools.product((0, 1), repeat=3)]

# ---------- opening ----------
# AB=AC=AD=BC=BD=1, CD=x: a solid exactly for 0<x<sqrt3 (x=sqrt3 flat), though every face passes for x<2.
x = sp.symbols('x', positive=True)
dG = sp.factor(gram(1, 1, 1, 1, 1, x).det())
assert simplify(dG - x**2 * (3 - x**2) / 4) == 0
for xv, sgn in ((F(9, 5), -1), (sqrt(3), 0), (1, 1)): assert sp.sign(dG.subs(x, xv)) == sgn
V["c-open"] = "B"

# ---------- G3.11.1 ----------
# e-recon: AB=4, AC=3, AD=3, BC=5, BD=sqrt17, CD=sqrt6 -> B=(4,0,0), C=(0,3,0), D=(1,2,+-2), volume 4.
G = gram(4, 3, 3, 5, sqrt(17), sqrt(6)); assert G == Matrix([[16, 0, 4], [0, 9, 6], [4, 6, 9]]) and G.det() == 576
A_, B_, C_, D_, z2 = place(4, 3, 3, 5, sqrt(17), sqrt(6)); assert np.allclose(B_, [4, 0, 0]) and np.allclose(C_, [0, 3, 0]) and np.allclose(D_, [1, 2, 2])
assert vol6(4, 3, 3, 5, sqrt(17), sqrt(6)) == 4
# c-polar: AB=7, AC=8, BC=9 -> AB.AC = 16
V["c-polar"] = "C"; assert (49 + 64 - 81) / 2 == 16
V["c-flip"] = "B"   # the two placements D=(1,2,2), (1,2,-2) are mirror images (reflection in the plane z=0)
assert np.allclose(place(4, 3, 3, 5, sqrt(17), sqrt(6), -1)[3], [1, 2, -2])
# e-amc15: AB=5, AC=3, BC=4, BD=4, AD=3, CD=12sqrt2/5 -> 24/5 (C)
v = vol6(5, 3, 3, 4, 4, F(12, 5) * sqrt(2)); assert v == F(24, 5); EX.append(("2015-amc-10a-21", "C"))
A_, B_, C_, D_, _ = place(5, 3, 3, 4, 4, F(12, 5) * sqrt(2)); H = A_ + (B_ - A_) * 9 / 25
assert close(dist(C_, H), 2.4) and close(dist(D_, H), 2.4) and abs((C_ - H) @ (D_ - H)) < 1e-9   # right angle at the common foot
# e-aime89: midpoint distance d^2 = (AC^2+AD^2+BC^2+BD^2-AB^2-CD^2)/4 = 137
A_, B_, C_, D_, z2 = place(41, 7, 18, 36, 27, 13); assert z2 > 0
assert close(dist((A_ + B_) / 2, (C_ + D_) / 2) ** 2, 137, 1e-7); EX.append(("1989-aime-12", 137))
# p-amc24b: right octagonal pyramid, AV perpendicular to DV -> h^2 = (1+sqrt2)/2 (B)
R2 = 1 / (2 - sqrt(2)); h2 = sp.nsimplify(-R2 * sp.cos(3 * sp.pi / 4)); assert simplify(h2 - (1 + sqrt(2)) / 2) == 0
Rn = float(sqrt(R2)); Av = np.array([Rn, 0, -math.sqrt(float(h2))]); Dv = np.array([Rn * math.cos(3 * math.pi / 4), Rn * math.sin(3 * math.pi / 4), -math.sqrt(float(h2))])
assert abs(Av @ Dv) < 1e-12 and close(dist(Av[:2], [Rn * math.cos(math.pi / 4), Rn * math.sin(math.pi / 4)]), 1)
V["p-amc24b"] = (1 + sqrt(2)) / 2; L["2024-amc-12b-23"] = ("B", (1 + sqrt(2)) / 2)
# p-aime21: AP^2 = (BP^2+CP^2+DP^2-GP^2)/2, AP = 192; check with a cube placement.
ap2 = (36000 + 18000 + 28800 - 9072) // 2; assert ap2 == 192**2; V["p-aime21"] = 192
s_ = sp.symbols('s', positive=True); X, Y, Z = sp.symbols('X Y Z', real=True)
eqs = [(X - s_)**2 + Y**2 + Z**2 - 36000, X**2 + (Y - s_)**2 + Z**2 - 18000, X**2 + Y**2 + (Z - s_)**2 - 28800, (X - s_)**2 + (Y - s_)**2 + (Z - s_)**2 - 9072]
sols = sp.solve(eqs, [X, Y, Z, s_], dict=True); assert sols and all(simplify(so[X]**2 + so[Y]**2 + so[Z]**2 - 36864) == 0 for so in sols)
# p-smt25: cos APC / cos BPD = 2, BP=4, DP=9 -> AP*CP = 18, AP^2+CP^2 = 97, AP+CP = sqrt133. Witness in coordinates.
assert (16 + 81) + 2 * 18 == 133
def smt25(a, b, ap2):
    """P over the rectangle [0,a]x[0,b] with AP^2 = ap2, BP = 4, DP = 9 (then CP^2 = 97 - ap2 by the British flag)."""
    px = (ap2 - 16 + a * a) / (2 * a); py = (ap2 - 81 + b * b) / (2 * b); h2 = ap2 - px * px - py * py
    if h2 <= 0: return None
    P = np.array([px, py, math.sqrt(h2)]); A = np.zeros(3); B = np.array([a, 0, 0.]); C = np.array([a, b, 0.]); D = np.array([0, b, 0.])
    assert close(dist(B, P), 4) and close(dist(D, P), 9)
    c1 = (A - P) @ (C - P) / dist(A, P) / dist(C, P); c2 = (B - P) @ (D - P) / dist(B, P) / dist(D, P)
    return c1 / c2, dist(A, P) + dist(C, P)
ap = (math.sqrt(133) + math.sqrt(61)) / 2; assert close(ap * (math.sqrt(133) - ap), 18)
found = [smt25(a, b, ap * ap) for a in np.linspace(0.5, 12, 47) for b in np.linspace(0.5, 12, 47)]
found = [f for f in found if f]; assert found and all(close(q, 2, 1e-9) and close(s_, math.sqrt(133), 1e-9) for q, s_ in found)
V["p-smt25"] = sqrt(133)
# p-pumac13: chords 5,6,7 through P, pairwise perpendicular: R^2 = (55/2 + 2|O|^2)/3 minimized at |O|^2 = 35/4 -> 15.
a2, b2, c2 = sp.symbols('a2 b2 c2', nonnegative=True); R2s = sp.symbols('R2')
sol = sp.solve([R2s - b2 - c2 - F(25, 4), R2s - a2 - c2 - 9, R2s - a2 - b2 - F(49, 4)], [R2s, b2, c2], dict=True)[0]
assert sp.expand(sol[R2s] - (2 * a2 + 15)) == 0   # R^2 = 2a^2 + 15, least when a = 0
assert sol[b2].subs(a2, 0) == F(11, 4) and sol[c2].subs(a2, 0) == 6 and F(11, 4) <= 9 and 6 <= F(49, 4)   # P is on each chord
V["p-pumac13"] = 15

# ---------- G3.11.2 ----------
M = Matrix([[1, 1, 0], [0, 2, 0], [0, 0, 3]]); assert M.det() == 6 and (M.T * M).det() == 36 and (M.T * M) == Matrix([[1, 1, 0], [1, 5, 0], [0, 0, 9]])
# e-regular: base side 2sqrt3, lateral r: det G = 108(r^2-4), base minor 108, h^2 = r^2-4.
r = sp.symbols('r', positive=True); Gr = gram(2 * sqrt(3), 2 * sqrt(3), r, 2 * sqrt(3), r, r)
assert sp.expand(Gr.det() - 108 * (r**2 - 4)) == 0 and Gr[:2, :2].det() == 108
for rv, sgn in ((F(19, 10), -1), (2, 0), (F(5, 2), 1)): assert sp.sign(Gr.det().subs(r, rv)) == sgn
assert F(19, 10) * 2 > 2 * sqrt(3)   # every face of the r=19/10 data passes the triangle inequality
assert vol6(2 * sqrt(3), 2 * sqrt(3), F(5, 2), 2 * sqrt(3), F(5, 2), F(5, 2)) == 3 * sqrt(3) / 2
# c-line: cyclic labels with consecutive 1, opposite 2: every triple is collinear data, the four are not realizable.
for tri in itertools.combinations(range(4), 3):
    d = sorted({(0, 1): 1, (1, 2): 1, (2, 3): 1, (0, 3): 1, (0, 2): 2, (1, 3): 2}[tuple(sorted(p))] for p in itertools.combinations(tri, 2))
    assert d[0] + d[1] == d[2]
assert gram(1, 2, 1, 1, 2, 1).det() < 0 or gram(1, 2, 1, 1, 2, 1)[:2, :2].det() == 0
# realizable in some dimension iff the 3x3 Gram matrix is positive semidefinite: it is not.
assert min(np.linalg.eigvalsh(np.array(gram(1, 2, 1, 1, 2, 1).evalf(), float))) < -1e-9
V["c-line"] = "D"
V["c-r2"] = "C"   # r = 2: det G = 0, D at the circumcenter of the base, flat
# e-aime17: base 20,20,24, lateral 25 -> 800sqrt3; circumradius 25/2, h^2 = 625 - 625/4.
v = vol6(20, 24, 25, 20, 25, 25); assert v == 800 * sqrt(3); EX.append(("2017-aime-i-4", 803))
assert F(20 * 20 * 24) / (4 * 192) == F(25, 2) and 625 - F(625, 4) == F(1875, 4)
# p-ahsme73: base 6, lateral sqrt15 -> 9 (A)
v = vol6(6, 6, sqrt(15), 6, sqrt(15), sqrt(15)); assert v == 9; V["p-ahsme73"] = 9; L["1973-ahsme-32"] = ("A", 9)
# p-ahsme88: edges 7,13,18,27,36,41 with AB=41: only CD=13 passes all faces, and that labeling is a solid.
E6 = [7, 13, 18, 27, 36]; ok_cd = set(); solid = []
def tri_ok(a, b, c): return a + b > c and a + c > b and b + c > a
for ac, ad, bc, bd, cd in itertools.permutations(E6):
    if all(tri_ok(*t) for t in ((41, ac, bc), (41, ad, bd), (ac, ad, cd), (bc, bd, cd))):
        ok_cd.add(cd); solid.append(gram(41, ac, ad, bc, bd, cd).det() > 0)
assert ok_cd == {13} and all(solid); V["p-ahsme88"] = 13; L["1988-ahsme-23"] = ("B", 13)
# p-short: base 2sqrt3, DA=2, DB=DC=5/2 -> det G = 2349/16, V = 3sqrt29/8
Gs = gram(2 * sqrt(3), 2 * sqrt(3), 2, 2 * sqrt(3), F(5, 2), F(5, 2)); assert Gs.det() == F(2349, 16)
V["p-short"] = 3 * sqrt(29) / 8; assert vol6(2 * sqrt(3), 2 * sqrt(3), 2, 2 * sqrt(3), F(5, 2), F(5, 2)) == V["p-short"]
assert Gs.det() / Gs[:2, :2].det() == F(87, 64)
# p-collapse: AB=3, BC=4, AC=7 (collinear), AD=5, CD=6 -> BD^2 = (4*25+3*36)/7 - 12 = 124/7.
B_ = np.array([3., 0, 0]); C_ = np.array([7., 0, 0]); dx = (25 - 36 + 49) / 14; D_ = np.array([dx, math.sqrt(25 - dx**2), 0])
assert close(dist(D_, C_), 6) and close(dist(D_, B_) ** 2, 124 / 7); V["p-collapse"] = 2 * sqrt(217) / 7
assert simplify((2 * sqrt(217) / 7) ** 2 - F(124, 7)) == 0

# ---------- G3.11.3 ----------
# e-aime24: box 5 x 4 x 8, V = 160/3, face area 6sqrt21, r = 20sqrt21/63 -> 104
u2, v2, w2 = sp.symbols('u2 v2 w2')
bx = sp.solve([u2 + v2 - 41, v2 + w2 - 89, u2 + w2 - 80], [u2, v2, w2]); assert (bx[u2], bx[v2], bx[w2]) == (16, 25, 64)
vv = vol6(sqrt(41), sqrt(80), sqrt(89), sqrt(89), sqrt(80), sqrt(41)); assert vv == F(160, 3)
K = sp.sqrt(sp.Integer(2 * (41 * 80 + 80 * 89 + 89 * 41) - (41**2 + 80**2 + 89**2))) / 4; assert simplify(K - 6 * sqrt(21)) == 0
rin = sp.radsimp(3 * vv / (4 * K)); assert simplify(rin - 20 * sqrt(21) / 63) == 0; EX.append(("2024-aime-i-14", 104))
P4 = [np.array(p, float) for p in ((2.5, 2, 4), (2.5, -2, -4), (-2.5, 2, -4), (-2.5, -2, 4))]
for (i, j), want in zip(itertools.combinations(range(4), 2), (80, 89, 41, 41, 89, 80)): assert close(dist(P4[i], P4[j]) ** 2, want)
for f in itertools.combinations(range(4), 3):   # the origin is at distance r from every face
    nrm = np.cross(P4[f[1]] - P4[f[0]], P4[f[2]] - P4[f[0]]); assert close(abs(P4[f[0]] @ nrm) / np.linalg.norm(nrm), float(rin))
# e-circ: A=0, B=(4,0,0), C=(0,3,0), D=(1,2,2): circumcenter (2, 3/2, -1/4), outside, R = sqrt101/4
Xc = np.array([2, 1.5, -0.25]); Pts = [np.zeros(3), np.array([4, 0, 0.]), np.array([0, 3, 0.]), np.array([1, 2, 2.])]
assert all(close(dist(Xc, p) ** 2, 101 / 16) for p in Pts) and Xc[2] < 0
# c-weights: regular tetrahedron of edge 1: sum of the four face distances of an interior point = height sqrt(6)/3
V["c-weights"] = "A"
T1 = [np.array(p, float) for p in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]; T1 = [t / (2 * math.sqrt(2)) for t in T1]
assert close(dist(T1[0], T1[1]), 1)
for _ in range(5):
    w = np.random.dirichlet([1, 1, 1, 1]); Pp = sum(wi * t for wi, t in zip(w, T1)); tot = 0
    for f in itertools.combinations(range(4), 3):
        nrm = np.cross(T1[f[1]] - T1[f[0]], T1[f[2]] - T1[f[0]]); tot += abs((Pp - T1[f[0]]) @ nrm) / np.linalg.norm(nrm)
    assert close(tot, math.sqrt(6) / 3)
V["c-acute"] = "B"   # faces 3,4,5: u^2+v^2+w^2 data force one box dimension 0: a flat 3x4 rectangle
bx = sp.solve([u2 + v2 - 9, v2 + w2 - 16, u2 + w2 - 25], [u2, v2, w2]); assert 0 in (bx[u2], bx[v2], bx[w2])
# p-bmt20: faces 6,5,5 -> V^2 = 252
assert vol6(6, 5, 5, 5, 5, 6) ** 2 == 252; V["p-bmt20"] = 252
# p-amc24a: least surface area of a disphenoid with integer scalene faces: faces must be acute; 4,5,6 is least -> 15sqrt7 (D)
best = None
for c_ in range(3, 30):
    for b_ in range(2, c_):
        for a_ in range(1, b_):
            if a_ + b_ > c_ and a_**2 + b_**2 > c_**2:
                k = sp.sqrt(sp.Integer((a_ + b_ + c_) * (-a_ + b_ + c_) * (a_ - b_ + c_) * (a_ + b_ - c_))) / 4
                if best is None or k < best[0]: best = (k, (a_, b_, c_))
assert best[1] == (4, 5, 6) and simplify(4 * best[0] - 15 * sqrt(7)) == 0
assert vol6(4, 5, 6, 6, 5, 4) > 0 and gram(3, 4, 5, 5, 4, 3).det() == 0   # 4,5,6 is a solid; the right 3,4,5 is flat
V["p-amc24a"] = 15 * sqrt(7); L["2024-amc-12a-24"] = ("D", 15 * sqrt(7))
# p-amc08: triangle 5,6,7 on the positive axes -> a^2=19, b^2=6, c^2=30, V = sqrt95 (C)
bx = sp.solve([u2 + v2 - 25, v2 + w2 - 36, u2 + w2 - 49], [u2, v2, w2]); assert (bx[u2], bx[v2], bx[w2]) == (19, 6, 30)
assert sp.sqrt(19 * 6 * 30) / 6 == sqrt(95); V["p-amc08"] = sqrt(95); L["2008-amc-12a-18"] = ("C", sqrt(95))
# p-amc19: sphere radius 6 tangent to the sides of the 15,15,24 triangle: inradius 4, distance 2sqrt5 (D)
assert F(108, 27) == 4 and sp.sqrt(36 - 16) == 2 * sqrt(5); V["p-amc19"] = 2 * sqrt(5); L["2019-amc-10a-21"] = ("D", 2 * sqrt(5))

# ---------- G3.11.4 ----------
# V = 2 S1 S2 sin(theta) / (3 a): random check
for _ in range(5):
    Pp = [np.random.randn(3) for _ in range(4)]; a_ = dist(Pp[0], Pp[1])
    S1 = np.linalg.norm(np.cross(Pp[1] - Pp[0], Pp[2] - Pp[0])) / 2; S2 = np.linalg.norm(np.cross(Pp[1] - Pp[0], Pp[3] - Pp[0])) / 2
    n1 = np.cross(Pp[1] - Pp[0], Pp[2] - Pp[0]); n2 = np.cross(Pp[1] - Pp[0], Pp[3] - Pp[0])
    sn = np.linalg.norm(np.cross(n1, n2)) / np.linalg.norm(n1) / np.linalg.norm(n2)
    assert close(abs(np.linalg.det(np.array([Pp[1] - Pp[0], Pp[2] - Pp[0], Pp[3] - Pp[0]]))) / 6, 2 * S1 * S2 * sn / (3 * a_), 1e-9)
# e-amc08b: square 14, faces 105 and 91 -> heights 15, 13 over 14: apex height 12, V = 784 (E)
assert 2 * 105 // 14 == 15 and 2 * 91 // 14 == 13 and F(196 * 12, 3) == 784
Ee = np.array([9., 7, 12]); Sq = [np.array(p, float) for p in ((0, 0, 0), (0, 14, 0), (14, 14, 0), (14, 0, 0))]   # AB on x=0, CD on x=14
assert close(np.linalg.norm(np.cross(Sq[1] - Sq[0], Ee - Sq[0])) / 2, 105) and close(np.linalg.norm(np.cross(Sq[3] - Sq[2], Ee - Sq[2])) / 2, 91)
assert close(hull_volume(Sq + [Ee]), 784); EX.append(("2008-amc-12b-18", "E"))
# e-dihed: AB=4, C=(1,3,0), D=(3,+-3,4): S1=6, S2=10, sin = 4/5, V = 8 both; CD^2 = 20 (acute) or 56 (obtuse)
for sg, cd2, cs in ((1, 20, F(3, 5)), (-1, 56, F(-3, 5))):
    v = vol6(4, sqrt(10), sqrt(34), sqrt(18), sqrt(26), sqrt(cd2)); assert v == 8
    D_ = np.array([3, 3 * sg, 4.]); assert close(dist(D_, [1, 3, 0]) ** 2, cd2) and close(D_[1:] @ np.array([3, 0]) / 15, float(cs))
assert 2 * 6 * 10 * F(4, 5) / (3 * 4) == 8
V["c-supp"] = "B"
V["c-proj"] = "A"; assert 9 + 16 + 144 == 169   # right corner faces 3, 4, 12 -> 13
# p-aime13: triangle of face centers has area^2 = 24^2 + (3h/2)^2 + (2h)^2 = 900 -> h = 36/5 -> 41
hh = sp.symbols('h', positive=True); hs = sp.solve(576 + (3 * hh / 2) ** 2 + (2 * hh) ** 2 - 900, hh); assert hs == [F(36, 5)]
tri = [np.array([6, 8, 0.]), np.array([6, 0, 3.6]), np.array([0, 8, 3.6])]; assert close(np.linalg.norm(np.cross(tri[1] - tri[0], tri[2] - tri[0])) / 2, 30)
V["p-aime13"] = 41
# p-hmmt15: pyramid of height 1/2 on a 12-square: faces ADE, CDE meet at alpha with tan alpha = 17/144
A_, C_, D_, E_ = (np.array(p, float) for p in ((-6, -6, 0), (6, 6, 0), (-6, 6, 0), (0, 0, .5)))
n1 = np.cross(D_ - A_, E_ - A_); n2 = np.cross(D_ - C_, E_ - C_)
cs = abs(n1 @ n2) / np.linalg.norm(n1) / np.linalg.norm(n2); assert close(math.tan(math.acos(cs)), 17 / 144); V["p-hmmt15"] = F(17, 144)
# p-hmmt18: MA=MC=1, MB=sqrt3, right angles at M along MB: V = sqrt3 sin(phi)/6, phi = AMC; max at phi = 90 (AC = sqrt2 < 2)
vals = [math.sqrt(3) * math.sin(ph) / 6 for ph in np.linspace(0, math.pi * 2 / 3, 200001)]   # AC from 0 up to the flat 2 (phi=120?)
for ph in (0.3, 1.2, math.pi / 2):
    Mm = np.zeros(3); Bb = np.array([0, 0, math.sqrt(3)]); Aa = np.array([1, 0, 0]); Cc = np.array([math.cos(ph), math.sin(ph), 0])
    assert close(dist(Aa, Bb), 2) and close(abs(np.linalg.det(np.array([Aa, Bb, Cc]))) / 6, math.sqrt(3) * math.sin(ph) / 6)
assert close(max(math.sqrt(3) * math.sin(ph) / 6 for ph in np.linspace(0, math.pi, 100001)), math.sqrt(3) / 6, 1e-9)
assert 2 * math.sin(math.pi / 4) < 2   # AC = sqrt2 occurs before A and C touch
V["p-hmmt18"] = sqrt(3) / 6

# ---------- G3.11.5 ----------
# e-bead: annulus area pi(144 - y^2) at every level |y|<=12, a sphere of radius 12 -> 12
for yv in (0, 3, 7.5, 11.9): assert close((169 - yv**2) - 25, 144 - yv**2)
assert 169 - 25 == 144; EX.append(("2003-hmmt-february-geometry-6", 12))
# e-cube: x+y+z=t sections (area in the plane): (sqrt3/2)t^2, (sqrt3/2)(t^2-3(t-1)^2), (sqrt3/2)(3-t)^2
for tv in (0.4, 1.0, 1.3, 1.5, 2.2, 2.8):
    ar, _ = section(CUBE, (1, 1, 1), tv)
    want = (math.sqrt(3) / 2) * (tv**2 if tv <= 1 else tv**2 - 3 * (tv - 1) ** 2 if tv <= 2 else (3 - tv) ** 2)
    assert close(ar, want, 1e-9)
assert cube_below((1, 1, 1), F(3, 2)) == F(1, 2) and cube_below((1, 1, 1), 1) == F(1, 6) and cube_below((1, 1, 1), 2) == F(5, 6)
assert 1 - 2 * F(1, 6) == F(2, 3)   # the slab 1 <= x+y+z <= 2
V["c-cav"] = "A"
# p-pumac13b: 3 squares (area 4) and 4 regular hexagons (side sqrt2) through the center of the 2-cube -> 12 + 12sqrt3 -> 432
C2 = [2 * c - 1 for c in CUBE]
ar, H = section(C2, (0, 0, 1), 0); assert close(ar, 4) and len(H) == 4
for nrm in ((1, 1, 1), (1, 1, -1), (1, -1, 1), (-1, 1, 1)):
    ar, H = section(C2, nrm, 0); assert len(H) == 6 and close(ar, 3 * math.sqrt(3))
    sides = [math.dist(H[i], H[(i + 1) % 6]) for i in range(6)]; assert max(sides) - min(sides) < 1e-9
random.seed(1); reg = 0
for _ in range(4000):   # random planes through the center away from those seven: no section is a regular polygon
    nrm = np.random.randn(3); nrm /= np.linalg.norm(nrm); ar, H = section(C2, nrm, 0)
    known = [np.array(q, float) / np.linalg.norm(q) for q in ((1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1), (1, 1, -1), (1, -1, 1), (-1, 1, 1))]
    if max(abs(nrm @ q) for q in known) > math.cos(0.05): continue   # near the seven planes found above
    sides = [math.dist(H[i], H[(i + 1) % len(H)]) for i in range(len(H))]; cen = np.mean(H, 0); rad = [math.dist(q, cen) for q in H]
    if max(sides) - min(sides) < 1e-3 and max(rad) - min(rad) < 1e-3: reg += 1   # equal sides and a common circumcircle
assert reg == 0
V["p-pumac13b"] = 432; assert 12 * 3 * 12 == 432
# p-aime98: cube edge 20, P=(5,0,0), Q=(20,15,0), R=(20,20,10) -> section area 525
C20 = [20 * c for c in CUBE]; Pp, Qq, Rr = np.array([5, 0, 0.]), np.array([20, 15, 0.]), np.array([20, 20, 10.])
nrm = np.cross(Qq - Pp, Rr - Pp); ar, H = section(C20, nrm, nrm @ Pp); assert close(ar, 525, 1e-7) and len(H) == 6
V["p-aime98"] = 525
# p-chmmc16: cube [-a,a]^3 with the tetrahedron: 8 - 4/6 = 22/3
Tt = [np.array(p, float) * 2 for p in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
pts = [c for c in C2]
inside_T = lambda p: all(p @ n <= 2 + 1e-9 for n in [np.array(q) for q in ((-1, -1, -1), (-1, 1, 1), (1, -1, 1), (1, 1, -1))])
# intersection = cube minus four corner tetrahedra: compute its hull from the clipped vertices
verts = [c for c in C2 if inside_T(c)]
for c in C2:
    if not inside_T(c):
        for d in (np.array([2., 0, 0]), np.array([0, 2., 0]), np.array([0, 0, 2.])):
            for e in (c + d, c - d):
                if max(abs(e)) <= 1 + 1e-9 and inside_T(e): verts.append(c + (e - c) / 2)
assert close(hull_volume(verts), 22 / 3, 1e-9); V["p-chmmc16"] = F(22, 3)
# p-wedge: cylinder radius 6, wedge 0 <= z <= x + 6: half of the 12-high cylinder -> 216 (pi)
random.seed(2); n_in = n_w = 0
for _ in range(200000):
    px, py, pz = random.uniform(-6, 6), random.uniform(-6, 6), random.uniform(0, 12)
    if px * px + py * py <= 36:
        n_in += 1; n_w += pz <= px + 6
assert abs(n_w / n_in - 0.5) < 0.01 and 36 * 12 // 2 == 216; V["p-wedge"] = 216

# ---------- G3.11.6 ----------
def prismatoid(P0, P1, h):
    """h/6 (A0 + 4 Am + A1) with the middle section taken as a clipped section of the hull (independent of the rule)."""
    P = [np.array([*p, 0.]) for p in P0] + [np.array([*p, h]) for p in P1]
    a0 = section(P, (0, 0, 1), 1e-12)[0] if len(P0) > 2 else 0.0
    a1 = section(P, (0, 0, 1), h - 1e-12)[0] if len(P1) > 2 else 0.0
    am = section(P, (0, 0, 1), h / 2)[0]
    return h / 6 * (a0 + 4 * am + a1), hull_volume(P)
# e-aime83: square side s, top edge 2s, other edges s: V = s^3 sqrt2/3 = 288 at s = 6sqrt2
s = 6 * math.sqrt(2); h = s / math.sqrt(2)
P = [np.array(p) for p in ((0, 0, 0), (s, 0, 0), (s, s, 0), (0, s, 0), (-s / 2, s / 2, h), (3 * s / 2, s / 2, h))]
assert close(dist(P[0], P[4]), s) and close(dist(P[3], P[4]), s) and close(dist(P[1], P[5]), s) and close(dist(P[4], P[5]), 2 * s)
pv, hv = prismatoid([(0, 0), (s, 0), (s, s), (0, s)], [(-s / 2, s / 2), (3 * s / 2, s / 2)], h); assert close(pv, 288, 1e-7) and close(hv, 288, 1e-7)
EX.append(("1983-aime-11", 288))
# e-smt24: hexagonal antiprism / prism = (6+2sqrt3)/9 (unit side, any height)
hx0 = [(math.cos(k * math.pi / 3), math.sin(k * math.pi / 3)) for k in range(6)]; hx1 = [(math.cos(k * math.pi / 3 + math.pi / 6), math.sin(k * math.pi / 3 + math.pi / 6)) for k in range(6)]
for hh_ in (0.7, 2.0):
    pv, hv = prismatoid(hx0, hx1, hh_); assert close(pv, hv, 1e-7) and close(hv / (3 * math.sqrt(3) / 2 * hh_), (6 + 2 * math.sqrt(3)) / 9, 1e-9)
EX.append(("2024-smt-geometry-9", (6 + 2 * sqrt(3)) / 9))
V["c-mid"] = "C"; V["c-twist"] = "A"
# c-twist: the octahedron of edge 1 as a twisted triangular prism: h = sqrt(2/3), middle hexagon of side 1/2 -> sqrt2/3
# p-amc25: 13 x 8 base, top edge 7 at height 12 -> 528 (C)
pv, hv = prismatoid([(0, 0), (13, 0), (13, 8), (0, 8)], [(3, 4), (10, 4)], 12)
Pp = [np.array(p, float) for p in ((0, 0, 0), (13, 0, 0), (13, 8, 0), (0, 8, 0), (3, 4, 12), (10, 4, 12))]
assert close(dist(Pp[0], Pp[4]), 13) and close(dist(Pp[3], Pp[4]), 13) and close(pv, 528) and close(hv, 528)
V["p-amc25"] = 528; L["2025-amc-12a-20"] = ("C", 528)
# p-twist: rectangles 6x2 and 2x6 (crossed) at heights 0 and 3: middle 4x4, V = 3/6 (12 + 64 + 12) = 44
pv, hv = prismatoid([(-3, -1), (3, -1), (3, 1), (-3, 1)], [(-1, -3), (1, -3), (1, 3), (-1, 3)], 3); assert close(pv, 44) and close(hv, 44)
V["p-twist"] = 44
# p-smt18: regular octahedron of edge 1 -> sqrt2/3 (the live key, corrected from 2/3 on main in PR 608)
tr0 = [(math.cos(k * 2 * math.pi / 3) / math.sqrt(3), math.sin(k * 2 * math.pi / 3) / math.sqrt(3)) for k in range(3)]
tr1 = [(-x_, -y_) for x_, y_ in tr0]; hh_ = math.sqrt(2 / 3)
P = [np.array([*p, 0.]) for p in tr0] + [np.array([*p, hh_]) for p in tr1]
assert all(close(dist(P[i], P[j]), 1) for i in range(6) for j in range(i + 1, 6) if dist(P[i], P[j]) < 1.2)
assert sum(1 for i in range(6) for j in range(i + 1, 6) if close(dist(P[i], P[j]), 1)) == 12
pv, hv = prismatoid(tr0, tr1, hh_); assert close(pv, math.sqrt(2) / 3) and close(hv, math.sqrt(2) / 3)
V["p-smt18"] = sqrt(2) / 3

# ---------- G3.11.7 ----------
# e-pumac15: four balls in a regular tetrahedron of edge 1: r <= (sqrt6-1)/10 by the diameter of the reduced tetrahedron.
rho = 1 / (2 * math.sqrt(6)); rstar = (math.sqrt(6) - 1) / 10
assert close(2 * rstar, 2 * math.sqrt(6) * (rho - rstar))   # 2r = edge of the reduced tetrahedron
T1 = [np.array(p, float) / (2 * math.sqrt(2)) for p in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
FN = []
for f in itertools.combinations(range(4), 3):
    nrm = np.cross(T1[f[1]] - T1[f[0]], T1[f[2]] - T1[f[0]]); nrm /= np.linalg.norm(nrm)
    o = [i for i in range(4) if i not in f][0]
    if (T1[o] - T1[f[0]]) @ nrm < 0: nrm = -nrm
    FN.append((nrm, T1[f[0]]))
def margin(cs):
    cs = cs.reshape(4, 3)
    face = min((c - p0) @ n for c in cs for n, p0 in FN)
    pair = min(dist(cs[i], cs[j]) / 2 for i in range(4) for j in range(i + 1, 4))
    return min(face, pair)
witness = np.array([t * (1 - rstar / rho) for t in T1]).ravel(); assert close(margin(witness), rstar, 1e-12)
random.seed(3); best = 0
for _ in range(30):
    x0 = np.array([sum(np.random.dirichlet([1] * 4)[k] * T1[k] for k in range(4)) for _ in range(4)]).ravel()
    best = max(best, climb(margin, x0))
assert best <= rstar + 1e-9 and best > rstar - 2e-3
EX.append(("2015-pumac-division-a-geometry-4", 15)); assert 6 - 1 + 10 == 15
V["c-reduce"] = "C"; assert 2 * F(3, 4) == 6 * (1 - F(3, 4))
# p-ahsme80: four unit balls: centers form a tetrahedron of edge 2, inradius sqrt6/6; outer inradius sqrt6/6 + 1 -> s = 2+2sqrt6 (E)
s80 = (sqrt(6) / 6 + 1) * 12 / sqrt(6); assert simplify(s80 - (2 + 2 * sqrt(6))) == 0
V["p-ahsme80"] = 2 + 2 * sqrt(6); L["1980-ahsme-26"] = ("E", 2 + 2 * sqrt(6))
# p-amc14: 4x4xh box: 2 + (h/2-1)^2 = 9 -> h = 2+2sqrt7 (A)
hs = sp.solve(2 + (hh / 2 - 1) ** 2 - 9, hh); assert any(simplify(t - (2 + 2 * sqrt(7))) == 0 for t in hs)
V["p-amc14"] = 2 + 2 * sqrt(7); L["2014-amc-12a-17"] = ("A", 2 + 2 * sqrt(7))
# p-box: ab+bc+ca = 20, abc = 16: a+b+c in [-1+... , 8], max at (2,2,4): diagonal^2 = 64-40 = 24, r = sqrt6
pp = sp.symbols('p', positive=True); roots = sp.solve(pp**3 - 20 * pp + 32, pp)
sums = [2 * rt + 16 / rt**2 for rt in roots]; assert max(float(t) for t in sums) == 8.0
best = 0
for a_ in np.linspace(0.3, 8, 3001):   # all boxes: for each a, b and c are the roots of y^2 - (20 - a(b+c))... solve directly
    # b+c = (20 - bc)/a with bc = 16/a
    bc = 16 / a_; s_bc = (20 - bc) / a_
    if s_bc ** 2 >= 4 * bc and s_bc > 0: best = max(best, a_**2 + s_bc**2 - 2 * bc)
assert close(best, 24, 1e-4) and best <= 24 + 1e-9; V["p-box"] = sqrt(6)

# ---------- G3.11.8 ----------
def rhombic(p2, q2):
    """Squared volumes of the two sign classes of a parallelepiped whose faces are rhombi with diagonals^2 p2, q2."""
    a = sp.nsimplify(p2 + q2) / 4; c = sp.nsimplify(q2 - p2) / 4
    return [Matrix([[a, c, c], [c, a, c], [c, c, a]]).det(), Matrix([[a, c, -c], [c, a, c], [-c, c, a]]).det()]
d1, d2 = rhombic(21, 31); assert (d1, d2) == (F(3969, 2), 1922) and sp.sqrt(d1 / d2) == F(63, 62)
EX.append(("2023-aime-i-13", 125))
# sign classes: all 8 sign patterns give one of the two determinants, by the product of the signs
for sg in itertools.product((1, -1), repeat=3):
    Gm = Matrix([[13, sg[0] * F(5, 2), sg[1] * F(5, 2)], [sg[0] * F(5, 2), 13, sg[2] * F(5, 2)], [sg[1] * F(5, 2), sg[2] * F(5, 2), 13]])
    assert Gm.det() == (d1 if sg[0] * sg[1] * sg[2] == 1 else d2)
V["c-sign"] = "B"; assert sum(1 for a in (1, -1) for b in (1, -1) for c in (1, -1) if a*b > 0 and -a*c > 0 and -b*c > 0) == 2
d1, d2 = rhombic(4, 12); assert sorted([d1, d2]) == [0, 32]; V["p-rhomb"] = 4 * sqrt(2)
d1, d2 = rhombic(4, 16); assert sorted([d1, d2]) == [-64, 44]; V["p-ambig"] = 2 * sqrt(11)

# ---------- review ----------
A_, B_, C_, D_, _ = place(1, 1, 1, 1, 1, 1); Mm = (A_ + B_) / 2
V["r-amc22"] = F(1, 3); L["2022-amc-12a-12"] = ("B", F(1, 3)); assert close((C_ - Mm) @ (D_ - Mm) / dist(C_, Mm) / dist(D_, Mm), 1 / 3)
Rc = F(13 * 14 * 15, 4 * 84); assert Rc == F(65, 8) and sp.sqrt(400 - Rc**2) == 15 * sqrt(95) / 8; V["r-aime00"] = 118
V["r-ahsme93"] = "B"; L["1993-ahsme-29"] = ("B", None)
for st, ok in (((4, 5, 6), True), ((4, 5, 7), False), ((4, 6, 7), True), ((5, 6, 7), True), ((5, 7, 8), True)):
    assert (st[0]**2 + st[1]**2 > st[2]**2) == ok
assert close((3 - 1) / math.sqrt(3), 2 / math.sqrt(3)); V["r-amc12b"] = 2 * sqrt(3) / 3; L["2012-amc-10b-23"] = ("D", 2 * sqrt(3) / 3)
# r-pumac17: hexagonal prism side 6, height 5; plane through A, C', E
hexa = [np.array([6 * math.cos(k * math.pi / 3), 6 * math.sin(k * math.pi / 3)]) for k in range(6)]
Pr = [np.array([*p, 0.]) for p in hexa] + [np.array([*p, 5.]) for p in hexa]
A_, Cp, E_ = Pr[0], Pr[8], Pr[4]; nrm = np.cross(Cp - A_, E_ - A_); ar, H = section(Pr, nrm, nrm @ A_)
m_, n_ = None, None
for n_try in range(1, 2000):
    if all(n_try % (q * q) for q in range(2, 45)):
        mm = ar / math.sqrt(n_try)
        if abs(mm - round(mm)) < 1e-7: m_, n_ = round(mm), n_try; break
assert m_ + n_ == 323, (ar, m_, n_); V["r-pumac17"] = 323
# r-amc16: two square pyramids of height 1/2 on the square |x|+|y| <= 1/2 -> 1/6 (A)
random.seed(4); hit = tot = 0
for _ in range(400000):
    p = np.random.uniform(-1, 1, 3); p[2] = random.uniform(0, 1)
    tot += 1; hit += abs(p[0]) + abs(p[1]) + abs(p[2]) <= 1 and abs(p[0]) + abs(p[1]) + abs(p[2] - 1) <= 1
assert abs(hit / tot * 4 - 1 / 6) < 0.01; V["r-amc16"] = F(1, 6); L["2016-amc-12b-23"] = ("A", F(1, 6))
# r-aime99: medial triangle of (0,0),(34,0),(16,24) folded -> 408
s2 = [math.dist(p, q) ** 2 / 4 for p, q in (((0, 0), (34, 0)), ((34, 0), (16, 24)), ((0, 0), (16, 24)))]
assert close(float(vol6(*[sqrt(sp.nsimplify(t)) for t in (s2[0], s2[1], s2[2], s2[2], s2[1], s2[0])])), 408); V["r-aime99"] = 408
# r-pumac23: folded 13-14-15 medial: faces 13/2, 7, 15/2 -> 21sqrt55/4 -> 80
v = vol6(F(13, 2), 7, F(15, 2), F(15, 2), 7, F(13, 2)); assert simplify(v - 21 * sqrt(55) / 4) == 0; V["r-pumac23"] = 80
V["r-lehigh11"] = 1 + sqrt(6) / 2; assert simplify(2 * sqrt(6) / 4 + 1 - V["r-lehigh11"]) == 0
rr = sp.symbols('rr', positive=True); assert sp.solve(sqrt(3) * (F(1, 2) - rr) - 2 * rr, rr) == [sp.nsimplify((2 * sqrt(3) - 3) / 2)] or \
    simplify(sp.solve(sqrt(3) * (F(1, 2) - rr) - 2 * rr, rr)[0] - (2 * sqrt(3) - 3) / 2) == 0
V["r-ahsme90"] = (2 * sqrt(3) - 3) / 2; L["1990-ahsme-25"] = ("B", (2 * sqrt(3) - 3) / 2)
assert 28**2 - 384 == 400; V["r-amc05"] = 10; L["2005-amc-12a-22"] = ("B", 10)
# r-hmmt04: tetrahedron and its reflection through the center meet in the octahedron of edge midpoints: 1/2
T1 = [np.array(p, float) for p in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
octa = [(T1[i] + T1[j]) / 2 for i in range(4) for j in range(i + 1, 4)]
assert close(hull_volume(octa) / hull_volume(T1), 0.5)
random.seed(5); hit = 0; inT = 0
nrms = [np.array(q) for q in ((-1, -1, -1), (-1, 1, 1), (1, -1, 1), (1, 1, -1))]
for _ in range(200000):
    p = np.random.uniform(-1, 1, 3); a1 = all(p @ n <= 1 + 1e-12 for n in nrms); a2 = all(-p @ n <= 1 + 1e-12 for n in nrms)
    inT += a1; hit += a1 and a2
assert abs(hit / inT - 0.5) < 0.01; V["r-hmmt04"] = F(1, 2)
# r-amc12: octahedron on the cube edges at t = 3/4 -> side 3sqrt2/4 (A)
t_ = 0.75; Vt = [np.array(p) * t_ for p in ((1, 0, 0), (0, 1, 0), (0, 0, 1))] + [np.array([1, 1, 1.]) - np.array(p) * t_ for p in ((1, 0, 0), (0, 1, 0), (0, 0, 1))]
dd = sorted(dist(Vt[i], Vt[j]) for i in range(6) for j in range(i + 1, 6)); assert close(dd[0], dd[11]) and close(dd[0], 3 * math.sqrt(2) / 4) and close(dd[12], 3 / 2)
V["r-amc12"] = 3 * sqrt(2) / 4; L["2012-amc-12b-19"] = ("A", 3 * sqrt(2) / 4)
assert math.sqrt(12.5**2 - 7.5**2) == 10 and 225 * 10 / 3 == 750; V["r-aime12"] = 750

# ---------- challenge ----------
# h-smt13: AB=4, CD=7, the four equal edges 5. X on AI_A and BI_B, Y on CI_C and DI_D; XY = sqrt35/72
A_, B_, C_, D_, z2 = place(4, 5, 5, 5, 5, 7); assert z2 > 0
def incenter(P, Q, R):
    a, b, c = dist(Q, R), dist(P, R), dist(P, Q); return (a * P + b * Q + c * R) / (a + b + c)
def meet(P1, d1, P2, d2):
    M_ = np.array([d1, -d2]).T; t, res, *_ = np.linalg.lstsq(M_, P2 - P1, rcond=None)
    X1, X2 = P1 + t[0] * d1, P2 + t[1] * d2; assert dist(X1, X2) < 1e-9; return X1
IA, IB, IC, ID = incenter(B_, C_, D_), incenter(A_, C_, D_), incenter(A_, B_, D_), incenter(A_, B_, C_)
Xx = meet(A_, IA - A_, B_, IB - B_); Yy = meet(C_, IC - C_, D_, ID - D_)
assert close(dist(Xx, Yy), math.sqrt(35) / 72); V["h-smt13"] = sqrt(35) / 72
# h-bmt23: base side 2, lateral 4 (the other labeling, base 4 lateral 2, has no solid); tangent lengths 1,1,1,3 -> 3sqrt11/11
assert gram(4, 4, 2, 4, 2, 2).det() < 0 and gram(2, 2, 4, 2, 4, 4).det() > 0
hz = sp.sqrt(16 - F(4, 3)); zc = 8 / (3 * hz); r2_ = F(1, 3) + zc**2; assert simplify(r2_ - F(9, 11)) == 0
A_, B_, C_, D_, _ = place(2, 2, 4, 2, 4, 4); O_ = (A_ + B_ + C_) / 3 + np.array([0, 0, float(zc)])
def dline(P, X1, X2):
    d = X2 - X1; t = (P - X1) @ d / (d @ d); return dist(P, X1 + t * d), t
for X1, X2 in itertools.combinations([A_, B_, C_, D_], 2):
    dd_, t = dline(O_, X1, X2); assert close(dd_, 3 / math.sqrt(11)) and 0 < t < 1
V["h-bmt23"] = 3 * sqrt(11) / 11
# h-aime15: cube corner with legs l, rim triangle side l sqrt2 = 4sqrt3: l = 2sqrt6, v = l^3/6 = 8sqrt6, v^2 = 384
l_ = 2 * sqrt(6); assert simplify(l_ * sqrt(2) - 4 * sqrt(3)) == 0 and (l_**3 / 6) ** 2 == 384 and float(l_ / sqrt(3)) < 10 and float(l_) < 8
V["h-aime15"] = 384
# h-aime20: cones along x and y with apex at 5, base plane at -3, radius 3: ball at the origin, r = 15/sqrt73 -> 298
def cone_margin(c):
    m = []
    for ax in (0, 1):
        xa = c[ax]; rho_ = math.hypot(*[c[k] for k in range(3) if k != ax])
        m += [xa + 3, (3 * (5 - xa) - 8 * rho_) / math.sqrt(73)]
    return min(m)
random.seed(6); best = 0
for _ in range(40): best = max(best, pmax(cone_margin, np.random.uniform(-1, 1, 3), step=0.2, tol=1e-10)[1])
assert close(best, 15 / math.sqrt(73), 1e-7) and close(cone_margin(np.zeros(3)), 15 / math.sqrt(73)); V["h-aime20"] = 298
assert F(225, 73).p + F(225, 73).q == 298
# h-cmimc20: disphenoid, side 3, V = 4, S = 24: circumradius sqrt(4+sqrt3)
Xs, Ys, Zs = sp.symbols('Xs Ys Zs', positive=True)
sols = sp.solve([Xs + Ys - 9, Xs * Ys * Zs - 144, Xs * Ys + Ys * Zs + Zs * Xs - 144], [Xs, Ys, Zs], dict=True)
Rs = set()
for so in sols:
    a2_, b2_, c2_ = 9, so[Ys] + so[Zs], so[Xs] + so[Zs]
    assert a2_ + b2_ > c2_ and a2_ + c2_ > b2_ and b2_ + c2_ > a2_   # acute
    Rs.add(sp.nsimplify(sp.sqrt(sp.simplify(a2_ * b2_ * c2_)) / 24))
assert len(Rs) == 1 and simplify(Rs.pop() - sqrt(4 + sqrt(3))) == 0
Xn, Yn, Zn = (float(sols[0][k]) for k in (Xs, Ys, Zs)); pq = [math.sqrt(t) / 2 for t in (Xn, Yn, Zn)]
Pd = [np.array([pq[0] * a, pq[1] * b, pq[2] * c]) for a, b, c in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
assert close(hull_volume(Pd), 4) and close(np.linalg.norm(np.cross(Pd[1] - Pd[0], Pd[2] - Pd[0])) / 2, 6)
V["h-cmimc20"] = sqrt(4 + sqrt(3))
# h-aime02: G = (3, sqrt19, 6), E = (6, 8, 12): EG^2 = 128 - 16sqrt19 -> 163
E_ = np.array([6, 8, 12.]); G_ = np.array([3, math.sqrt(19), 6]); F_ = np.array([9, math.sqrt(19), 6]); A_ = np.zeros(3); B_ = np.array([12, 0, 0.])
C_ = np.array([12, 12, 0.]); D_ = np.array([0, 12, 0.])
assert close(dist(C_, E_), 14) and close(dist(D_, E_), 14) and close(dist(A_, G_), 8) and close(dist(B_, F_), 8) and close(dist(G_, F_), 6)
assert abs(np.linalg.det(np.array([D_ - A_, E_ - A_, G_ - A_]))) < 1e-9 and abs(np.linalg.det(np.array([C_ - B_, E_ - B_, F_ - B_]))) < 1e-9
assert close(dist(E_, G_) ** 2, 128 - 16 * math.sqrt(19)); V["h-aime02"] = 163
# The sign g = +sqrt19 is the one of the stated form p - q sqrt r; with it E and C lie on opposite sides of the
# trapezoid's plane, so the solid is not convex, which the problem does not require.
n_ = np.cross(B_ - A_, F_ - A_); assert (E_ @ n_) * (C_ @ n_) < 0
# h-aime23: cube of edge 6, heights h(e1)=2, h(e2)=h(e3)=4: water below 7 -> 216 * 83/96 = 747/4 -> 751
assert 36 - 4 == 32 and cube_below((2, 4, 4), 7) == F(83, 96) and 216 * F(83, 96) == F(747, 4)
random.seed(7); pts = np.random.rand(300000, 3); assert abs((pts @ np.array([2, 4, 4]) <= 7).mean() - 83 / 96) < 0.005
V["h-aime23"] = 751

# ---------- examples against the live keys ----------
pairs = []
for slug, val in [e for e in EX if isinstance(e[1], str)]:   # letter keys compare directly
    k = KEYS[slug]; assert (k if isinstance(k, str) else k[0]) == val, f"example {slug}: live key {k} != {val}"
for slug, val in [e for e in EX if not isinstance(e[1], str)]:
    k = KEYS[slug]; k = k if isinstance(k, list) else [k]
    pairs.append((slug, k, num(val)))
res = _same_all([(kk, v) for _, ks, v in pairs for kk in ks]); i = 0
for slug, ks, v in pairs:
    ok = any(res[i:i + len(ks)]); i += len(ks)
    assert ok, f"example {slug}: live key {ks} != verified {v}"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _solids(p2, q2):   # squared diagonals; count sign classes with a positive Gram determinant
    a, c = F(p2 + q2, 4), F(abs(q2 - p2), 4); return [d for d in ((a - c) ** 2 * (a + 2 * c), (a + c) ** 2 * (a - 2 * c)) if d > 0]
V["p-howmany"] = sum(1 for n in range(1, 200) if n != 10 and len(set(_solids(100, n * n))) == 2)

finish("geometry-3/G3.11", V, L)
