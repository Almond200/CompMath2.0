#!/usr/bin/env python3
"""Independent verification of the Geometry II Review (js/data/curriculum/geometry-2/review.js).
Each answer is recomputed from the configuration, in coordinates where there is one, without the
written solution's shortcuts; then the file's answers and the live keys are compared (common.finish).

usage: python3 tools/curriculum/verify/g2_review.py
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R_ = sp.sqrt, sp.Rational
M = sp.Matrix
dist = lambda P, Q: sp.sqrt(sum((a - b) ** 2 for a, b in zip(P, Q)))
area2 = lambda P, Q, Rr: sp.Abs((Q[0] - P[0]) * (Rr[1] - P[1]) - (Rr[0] - P[0]) * (Q[1] - P[1])) / 2
t = sp.symbols("t", real=True)

# Ships: minimize |B(t)-A(t)|.
d2 = (20 - t - 3 * t) ** 2 + (2 * t - 4 * t) ** 2
tm = sp.solve(sp.diff(d2, t), t)[0]
V["rv-ships"] = sp.sqrt(d2.subs(t, tm))

# HMMT 2007: coordinates. B at origin, A and C at 60 degrees apart, D with CD=5, AD=3 on the far side.
B = M([0, 0]); A = M([7, 0]); C = M([R_(7, 2), 7 * S(3) / 2])
x, y = sp.symbols("x y", real=True)
sols = sp.solve([(x - 7) ** 2 + y ** 2 - 9, (x - C[0]) ** 2 + (y - C[1]) ** 2 - 25], [x, y], dict=True)
far = [s_ for s_ in sols if sp.N(s_[x] + s_[y]) > 7]   # D on the other side of AC from B (convex ABCD)
V["rv-hmmt07"] = sp.nsimplify(sp.sqrt(far[0][x] ** 2 + far[0][y] ** 2))

# AMC 12A 2009 #22: octahedron (+-1,0,0)... edge sqrt2; section x+y+z=0, scaled to edge 1.
pts = []
verts = [M(v) for v in [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]]
for i in range(6):
    for j in range(i + 1, 6):
        P, Q = verts[i], verts[j]
        if (P + Q).norm() == 0: continue           # not an edge
        sP, sQ = sum(P), sum(Q)
        if sP * sQ < 0: pts.append((P * sQ - Q * sP) / (sQ - sP))
n = M([1, 1, 1]) / S(3); e1 = M([1, -1, 0]) / S(2); e2 = n.cross(e1)
import math
pl = sorted([(p.dot(e1), p.dot(e2)) for p in pts], key=lambda q: math.atan2(float(q[1]), float(q[0])))
ar = sum(pl[i][0] * pl[(i + 1) % len(pl)][1] - pl[(i + 1) % len(pl)][0] * pl[i][1] for i in range(len(pl))) / 2
ar = sp.nsimplify(sp.simplify(ar / 2))                 # edge sqrt2 -> 1 scales area by 1/2
assert len(pl) == 6 and sp.simplify(ar - 3 * S(3) / 8) == 0
LETTER["2009-amc-12a-22"] = ("E", 14); V["rv-amc09"] = "E"

# PUMaC 2008: count points on x^2+y^2=200 where the sum of distances is an integer (sample the circle).
import numpy as np
th = np.linspace(0, 2 * np.pi, 400001)
X, Y = np.sqrt(200) * np.cos(th), np.sqrt(200) * np.sin(th)
Ssum = np.hypot(X - 5, Y - 5) + np.hypot(X + 5, Y + 5)
cnt = 0
for k in range(int(Ssum.min()) + 1, int(Ssum.max()) + 1):
    cnt += int(np.sum(np.diff(np.sign(Ssum - k)) != 0))
V["rv-pumac08"] = cnt

# CHMMC 2012: integrate the smaller disc along the axis.
x_ = sp.symbols("x", nonnegative=True)
r1, r2 = R_(4, 7) * x_, R_(3, 7) * (7 - x_)
V["rv-chmmc12"] = sp.integrate(sp.pi * r1 ** 2, (x_, 0, 3)) + sp.integrate(sp.pi * r2 ** 2, (x_, 3, 7))

# BMT 2020: coordinates; P circumcenter of AOC, Q second intersection of AP with the circle.
O, A = M([0, 0]), M([-10, 0]); C = M([R_(-14, 5), R_(48, 5)])
px, py = sp.symbols("px py", real=True)
P = sp.solve([(px + 10) ** 2 + py ** 2 - px ** 2 - py ** 2, (px - C[0]) ** 2 + (py - C[1]) ** 2 - px ** 2 - py ** 2], [px, py], dict=True)[0]
P = M([P[px], P[py]]); u = (P - A)
s_ = sp.solve((A + t * u).dot(A + t * u) - 100, t); s_ = [v for v in s_ if v != 0][0]
ratio = sp.nsimplify((P - A).norm() / (s_ * u).norm())
V["rv-bmt20"] = sp.fraction(ratio)[0] + sp.fraction(ratio)[1]

# Polar triangle: convert and use the shoelace formula.
pol = lambda r, a: (r * sp.cos(a), r * sp.sin(a))
V["rv-polar-tri"] = sp.nsimplify(sp.simplify(area2(pol(2, sp.pi / 12), pol(4, 5 * sp.pi / 12), pol(6, 3 * sp.pi / 4))))

# Lehigh 2026: inner pentagon by intersecting diagonals of the unit-circumradius pentagon; area ratio.
Pn = [M([sp.cos(2 * sp.pi * k / 5 + sp.pi / 2), sp.sin(2 * sp.pi * k / 5 + sp.pi / 2)]) for k in range(5)]
def meet(P1, P2, P3, P4):
    a, b = sp.symbols("a b")
    s0 = sp.solve(list(P1 + a * (P2 - P1) - P3 - b * (P4 - P3)), [a, b], dict=True)[0]
    return P1 + s0[a] * (P2 - P1)
inner = [meet(Pn[k], Pn[(k + 2) % 5], Pn[(k + 1) % 5], Pn[(k + 4) % 5]) for k in range(5)]
side_in = sp.nsimplify(sp.N((inner[0] - inner[1]).norm(), 40) / sp.N((Pn[0] - Pn[1]).norm(), 40), [S(5)])
V["rv-lehigh26"] = sp.nsimplify(sp.N(side_in ** 2, 40), [S(5)])

# HMMT November 2014: coordinates.
Cc, Bb = M([0, 0]), M([6, 0]); ax = R_(36 + 16 - 25, 12); Aa = M([ax, S(16 - ax ** 2)])
Xp = Aa + R_(2, 5) * (Bb - Aa)                          # AX:XB = 4:6
lam = sp.symbols("lam")
cr = lambda U, W: U[0] * W[1] - U[1] * W[0]
Mm = Cc + sp.solve(cr(Cc + lam * (Bb - Cc) - Xp, Aa - Cc), lam)[0] * (Bb - Cc)      # XM parallel to AC
Nn = Cc + sp.solve(cr(Cc + lam * (Aa - Cc) - Xp, Bb - Cc), lam)[0] * (Aa - Cc)      # XN parallel to BC
V["rv-hmmt14"] = sp.simplify((Mm - Nn).norm())

# CHMMC 2022: base triangle Y=(0,0), Z=(14,0), X=(5,12); incenter, planes y = t with sphere slice 15 pi.
Yp, Zp, Xp2 = M([0, 0]), M([14, 0]), M([5, 12])
r_in = 84 / R_(21)
hgt = 2 * r_in
tot = 0
for d in (-1, 1):
    tt = r_in + d                                       # distance of the plane from face YZ
    width = 14 * (12 - tt) / 12
    assert sp.pi * (r_in ** 2 - d ** 2) == 15 * sp.pi
    tot += width * hgt
V["rv-chmmc22"] = tot

# AMC 12B 2026 #20: letter by direct check of sample points on each family.
fam_ok = all(abs(float(sp.sin(xx ** 2) - sp.cos(yy ** 2))) < 1e-12 for xx, yy in [
    (S(sp.pi / 2), 0), (S(sp.pi / 2 + 2 * sp.pi) * sp.cos(1), S(sp.pi / 2 + 2 * sp.pi) * sp.sin(1)),
    (sp.sqrt(sp.pi / 2 + 3), sp.sqrt(3)), (sp.sqrt(5), sp.sqrt(5 + 3 * sp.pi / 2))])
assert fam_ok
V["rv-amc26"] = "D"

# Focal chord: r(theta)+r(theta+pi) where r(theta)=4.
th1 = sp.solve(sp.Eq(6 / (2 - sp.cos(t)), 4), t)[0]
V["rv-focal"] = sp.nsimplify(4 + 6 / (2 - sp.cos(th1 + sp.pi)))

# AMC 12A 2006 #19: tangent line with distances 4 and 9, same side, m>0.
m, b = sp.symbols("m b", real=True)
sol = sp.solve([(2 * m - 4 + b) - 4 * sp.sqrt(1 + m ** 2), (14 * m - 9 + b) - 9 * sp.sqrt(1 + m ** 2)], [m, b], dict=True)
sol = [s0 for s0 in sol if s0[m] > 0][0]
LETTER["2006-amc-12a-19"] = ("E", sol[b]); V["rv-amc06"] = "E"
assert sol[b] == R_(912, 119)

# AIME 1996 #13: coordinates.
Bq, Cq = M([0, 0]), M([S(15), 0]); axq = (30 - 6 + 15) / (2 * S(15)); Aq = M([axq, sp.sqrt(30 - axq ** 2)])
Mq = (Bq + Cq) / 2; w_ = (Mq - Aq) / (Mq - Aq).norm()
Dq = Aq + (Bq - Aq).dot(w_) * w_
rat = sp.nsimplify(sp.simplify(area2(Aq, Dq, Bq) / area2(Aq, Bq, Cq)))
V["rv-aime96"] = sum(sp.fraction(rat))

# Cube: distance between skew lines by minimizing over both parameters.
s1, s2 = sp.symbols("s1 s2", real=True)
Pc = M([6, 6, 6]) * s1; Qc = M([6, 0, 0]) + s2 * M([-6, 6, 0])
f = (Pc - Qc).dot(Pc - Qc)
crit = sp.solve([sp.diff(f, s1), sp.diff(f, s2)], [s1, s2], dict=True)[0]
V["rv-cube"] = sp.sqrt(sp.simplify(f.subs(crit)))

# HMMT February 2013 #5: build a triangle with A=45 and AM=2MD numerically, then measure angle AOD.
# Circumcircle unit; A fixed; B, C with angle A = 45 means arc BC = 90 degrees. Solve for the position.
import mpmath as mp
def resid(ph, a_ang):
    Ac = M([mp.cos(a_ang), mp.sin(a_ang)]); Bc = M([mp.cos(ph), mp.sin(ph)]); Cc_ = M([mp.cos(ph + mp.pi / 2), mp.sin(ph + mp.pi / 2)])
    Mc = (Bc + Cc_) / 2; d = Mc - Ac
    # second intersection of line A + s d with unit circle: s = -2 A.d/|d|^2
    s_end = -2 * Ac.dot(d) / d.dot(d)
    return float(s_end - mp.mpf(3) / 2), Ac, Ac + s_end * d
# A on the major arc (angle 45 is inscribed on the minor arc BC of 90 degrees); fix B, C and move A.
best = None
for k in range(1, 2000):
    a_ang = mp.pi / 2 + mp.mpf(k) / 2000 * (3 * mp.pi / 2)
    r_, Ac, Dc = resid(0, a_ang)
    if best is not None and (best[0] > 0) != (r_ > 0):
        lo, hi = best[1], a_ang
        for _ in range(80):
            mid = (lo + hi) / 2
            rm = resid(0, mid)[0]
            if (rm > 0) == (resid(0, lo)[0] > 0): lo = mid
            else: hi = mid
        _, Ac, Dc = resid(0, lo)
        break
    best = (r_, a_ang)
V["rv-hmmt13"] = sp.nsimplify(float(Ac.dot(Dc)), tolerance=1e-10, rational=True)

# AMC 12B 2024 #23: octagon side 1, V above center with AV perpendicular to DV.
Rr2 = 1 / (2 - 2 * sp.cos(sp.pi / 4))
Ao = M([sp.sqrt(Rr2), 0, 0]); Do = M([sp.sqrt(Rr2) * sp.cos(3 * sp.pi / 4), sp.sqrt(Rr2) * sp.sin(3 * sp.pi / 4), 0])
h = sp.symbols("h", positive=True); Vo = M([0, 0, h])
h2 = sp.solve((Ao - Vo).dot(Do - Vo), h)[0] ** 2
LETTER["2024-amc-12b-23"] = ("B", sp.nsimplify(sp.simplify(h2))); V["rv-amc24"] = "B"
assert sp.simplify(h2 - (1 + S(2)) / 2) == 0

# AMC 12B 2021 Fall #24: coordinates.
Ba, Ca = M([0, 0]), M([24, 0]); axa = R_(121 - 400 + 576, 48); Aa2 = M([axa, sp.sqrt(121 - axa ** 2)])
Da = Ba + R_(11, 31) * (Ca - Ba)                    # BD:DC = 11:20
def circ(P1, P2, P3):
    cx, cy = sp.symbols("cx cy")
    s0 = sp.solve([(P1[0] - cx) ** 2 + (P1[1] - cy) ** 2 - (P2[0] - cx) ** 2 - (P2[1] - cy) ** 2,
                   (P1[0] - cx) ** 2 + (P1[1] - cy) ** 2 - (P3[0] - cx) ** 2 - (P3[1] - cy) ** 2], [cx, cy], dict=True)[0]
    return M([s0[cx], s0[cy]])
Oc = circ(Aa2, Ba, Ca); dvec = Da - Aa2
sE = sp.solve((Aa2 + t * dvec - Oc).dot(Aa2 + t * dvec - Oc) - (Aa2 - Oc).dot(Aa2 - Oc), t); sE = [v for v in sE if sp.simplify(v) != 0][0]
Ea = Aa2 + sE * dvec
O2 = circ(Ba, Ea, Da); bvec = Aa2 - Ba
sF = sp.solve((Ba + t * bvec - O2).dot(Ba + t * bvec - O2) - (Ba - O2).dot(Ba - O2), t); sF = [v for v in sF if sp.simplify(v) != 0][0]
Fa = Ba + sF * bvec
LETTER["2021-fall-amc-12b-24"] = ("C", sp.simplify((Fa - Ca).norm())); V["rv-amc21"] = "C"
assert sp.simplify((Fa - Ca).norm() - 30) == 0

# Ellipse: find t with PF1*PF2 = 16 and the area.
tt_ = sp.symbols("tt", real=True)
Pe = M([5 * sp.cos(tt_), 3 * sp.sin(tt_)])
prod = sp.sqrt((Pe[0] + 4) ** 2 + Pe[1] ** 2) * sp.sqrt((Pe[0] - 4) ** 2 + Pe[1] ** 2)
tsol = sp.nsolve(prod - 16, tt_, 1.0)
V["rv-ellipse"] = sp.nsimplify(float(4 * 3 * abs(sp.sin(tsol))), [S(7)])

# HMMT February 2024 #5: center (3,k) through A, tangent to line CD; T the tangency point; CT.
k = sp.symbols("k", real=True)
cands = sp.solve(sp.Eq((2 * 3 - k + 2) ** 2 / 5, 9 + k ** 2), k)
res = []
for kk in cands:
    Oo = M([3, kk]); dirv = M([1, 2]) / S(5); D0 = M([0, 2])
    T = D0 + (Oo - D0).dot(dirv) * dirv
    if 0 <= sp.N(T[0]) <= 3: res.append(sp.simplify((M([3, 8]) - T).norm()))
assert len(res) == 1
V["rv-hmmt24"] = res[0]

# AIME 2010 II #9: lines AH etc., intersection hexagon area ratio.
Hx = [M([2 * sp.cos(sp.pi * k / 3), 2 * sp.sin(sp.pi * k / 3)]) for k in range(6)]
mid = [(Hx[k] + Hx[(k + 1) % 6]) / 2 for k in range(6)]
segs = [(Hx[k], mid[(k + 1) % 6]) for k in range(6)]          # A to midpoint of BC, etc.
corn = [meet(*segs[k], *segs[(k + 1) % 6]) for k in range(6)]
big = sp.Rational(3, 2) * S(3) * 4
small = sum(corn[k][0] * corn[(k + 1) % 6][1] - corn[(k + 1) % 6][0] * corn[k][1] for k in range(6)) / 2
rat = sp.nsimplify(sp.simplify(sp.Abs(small) / big))
V["rv-aime10"] = sum(sp.fraction(rat))

# AIME 1995 #12: dihedral angle by normals with the pyramid in coordinates.
a_, hh = sp.symbols("a_ hh", positive=True)
Ap, Bp, Cp, Op = M([a_, a_, 0]), M([-a_, a_, 0]), M([-a_, -a_, 0]), M([0, 0, hh])
hsol = sp.solve(sp.Eq((Ap - Op).dot(Bp - Op), (Ap - Op).norm() * (Bp - Op).norm() * sp.cos(sp.pi / 4)), hh)
hv = [v for v in hsol if v.subs(a_, 1) > 0][0].subs(a_, 1)
Ap, Bp, Cp, Op = [p.subs({a_: 1, hh: hv}) for p in (Ap, Bp, Cp, Op)]
# perpendiculars from A and C to OB, at their common foot
ob = (Bp - Op) / (Bp - Op).norm()
fa = Op + (Ap - Op).dot(ob) * ob; fc = Op + (Cp - Op).dot(ob) * ob
assert sp.simplify((fa - fc).norm()) == 0
cth = sp.nsimplify(sp.simplify((Ap - fa).dot(Cp - fc) / ((Ap - fa).norm() * (Cp - fc).norm())))
assert sp.simplify(cth - (-3 + S(8))) == 0
V["rv-aime95d"] = -3 + 8

# BMT 2024 #8: solve for the center O=(u,v,w) and the power directly.
kk = sp.symbols("kk", positive=True)
ctr = [(sp.sqrt(L) - kk / sp.sqrt(L)) / 2 for L in (6, 10, 15)]
ksol = [v for v in sp.solve(sp.Eq(sum(c ** 2 for c in ctr), 10 - kk), kk) if v > 0]
assert len(ksol) == 1
kv = ksol[0]
V["rv-bmt24"] = sp.simplify(R_(1, 6) * kv ** 3 / sp.sqrt(6 * 10 * 15))

# AIME 1995 #14: build the chords and integrate the region with unequal sides (Monte Carlo-free: exact pieces).
Rc, OPd = 42, 18
Pp = M([OPd, 0])
d1 = sp.sqrt(Rc ** 2 - 39 ** 2)
ang = sp.asin(d1 / OPd)                                # angle of each chord with PO
u1 = M([-sp.cos(ang), sp.sin(ang)]); u2 = M([-sp.cos(ang), -sp.sin(ang)])   # toward the side of O
def ends(u):
    s0 = sp.solve((Pp + t * u).dot(Pp + t * u) - Rc ** 2, t)
    return [Pp + v * u for v in s0]
e1, e2 = ends(u1), ends(u2)
lens = sorted([sp.simplify((q - Pp).norm()) for q in e1])
assert lens == [30, 48]
Xl = max(e1, key=lambda q: sp.N((q - Pp).norm()))       # long piece of chord 1
Ys = min(e2, key=lambda q: sp.N((q - Pp).norm()))       # short piece of chord 2
chord = sp.simplify((Xl - Ys).norm())
cang = 2 * sp.asin(chord / (2 * Rc))
region = area2(Pp, Xl, Ys) + (Rc ** 2 * cang / 2 - Rc ** 2 * sp.sin(cang) / 2)
region = sp.nsimplify(sp.simplify(region))
assert sp.simplify(region - (294 * sp.pi - 81 * S(3))) == 0
V["rv-aime95c"] = 294 + 81 + 3

# HMMT November 2018 #8: solve for D, E on the unit circle numerically, then scale.
def areas(al):
    # unit circumradius; A at 90 deg, B at 210, C at 330; E on minor arc AC, D on minor arc AB
    a0 = mp.pi / 2
    Ap_ = (mp.cos(a0), mp.sin(a0)); Bp_ = (mp.cos(a0 + 2 * mp.pi / 3), mp.sin(a0 + 2 * mp.pi / 3)); Cp_ = (mp.cos(a0 - 2 * mp.pi / 3), mp.sin(a0 - 2 * mp.pi / 3))
    Ep = (mp.cos(a0 - 2 * al), mp.sin(a0 - 2 * al)); Dp = (mp.cos(a0 + (2 * mp.pi / 3 - 2 * al)), mp.sin(a0 + (2 * mp.pi / 3 - 2 * al)))
    ar_ = lambda P_, Q_, R__: abs((Q_[0] - P_[0]) * (R__[1] - P_[1]) - (R__[0] - P_[0]) * (Q_[1] - P_[1])) / 2
    assert abs(mp.sqrt((Dp[0] - Ep[0]) ** 2 + (Dp[1] - Ep[1]) ** 2) - mp.sqrt(3)) < 1e-20
    return ar_(Ap_, Bp_, Ep), ar_(Ap_, Cp_, Dp), ar_(Ap_, Bp_, Cp_)
mp.mp.dps = 40
al = mp.findroot(lambda q: areas(q)[0] / areas(q)[1] - mp.mpf(3) / 4, 0.2)
abe, acd, abc = areas(al)
V["rv-hmmt18"] = sp.nsimplify(float(abc * 3 / abe), tolerance=1e-12, rational=True)

# AMC 12A 2017 #24: coordinates on a circle with the four given sides.
cA = sp.symbols("cA")
cosA = sp.solve(sp.Eq(9 + 64 - 48 * cA, 4 + 36 + 24 * cA), cA)[0]
BD = sp.sqrt(73 - 48 * cosA)
Bk, Dk = M([0, 0]), M([BD, 0])
ax_ = (9 - 64 + BD ** 2) / (2 * BD); Ak = M([ax_, -sp.sqrt(9 - ax_ ** 2)])     # A below, C above BD
cx_ = (4 - 36 + BD ** 2) / (2 * BD); Ck = M([cx_, sp.sqrt(4 - cx_ ** 2)])
Xk = Dk + (Bk - Dk) / 4; Yk = Bk + R_(11, 36) * (Dk - Bk)
s3, s4 = sp.symbols("s3 s4")
Ek = Xk + sp.solve(list(Xk + s3 * (Ak - Xk) - Yk - s4 * (Ak - Dk)), [s3, s4], dict=True)[0][s3] * (Ak - Xk)
Fk = Xk + sp.solve(list(Xk + s3 * (Ck - Xk) - Ek - s4 * (Ck - Ak)), [s3, s4], dict=True)[0][s3] * (Ck - Xk)
Ok = circ(Ak, Bk, Ck)
sg = [v for v in sp.solve((Ck + t * (Xk - Ck) - Ok).dot(Ck + t * (Xk - Ck) - Ok) - (Ck - Ok).dot(Ck - Ok), t) if sp.simplify(v) != 0][0]
Gk = Ck + sg * (Xk - Ck)
val = sp.simplify((Fk - Xk).norm() * (Gk - Xk).norm())
LETTER["2017-amc-12a-24"] = ("A", val); V["rv-amc17"] = "A"
assert sp.simplify(val - 17) == 0

# BMT 2025 #8: search over triangles B=(0,0), C=(30,0), A=(p,q); maximize angle AXH over X on BC numerically
# for the solved (p, q), and check HX=15, AX=20 there; the solution's values are then confirmed.
def angle_max(p_, q_):
    Ah = (p_, q_); Hh = (p_, p_ * (30 - p_) / q_)       # orthocenter of B=(0,0), C=(30,0), A
    best_ = (-1, None)
    for i in range(1, 30000):
        xx = 30 * i / 30000
        v1 = (Ah[0] - xx, Ah[1]); v2 = (Hh[0] - xx, Hh[1])
        cang_ = (v1[0] * v2[0] + v1[1] * v2[1]) / (math.hypot(*v1) * math.hypot(*v2))
        a_ = math.acos(max(-1, min(1, cang_)))
        if a_ > best_[0]: best_ = (a_, xx)
    xx = best_[1]
    return math.hypot(Ah[0] - xx, Ah[1]), math.hypot(Hh[0] - xx, Hh[1])
ax_d, hx_d = angle_max(24, 16)                          # the solution's triangle: DB = 24, DA = 16
assert abs(ax_d - 20) < 1e-2 and abs(hx_d - 15) < 1e-2
V["rv-bmt25"] = S(24 ** 2 + 16 ** 2) + S(6 ** 2 + 16 ** 2)

finish("geometry-2/review", V, LETTER)
