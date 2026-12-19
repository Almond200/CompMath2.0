#!/usr/bin/env python3
"""Independent verification of the Geometry III Review (js/data/curriculum/geometry-3/review.js).
Each answer is recomputed from the configuration itself, mostly in coordinates and by solving the stated
conditions numerically (Newton's method or bisection), never by the written solution's shortcut; a value
found numerically is matched with the exact answer to 1e-9 before it is stored. Then common.finish
compares the file's answers and the live keys.

usage: python3 tools/curriculum/verify/g3_review.py
"""
import sys, math, itertools
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import numpy as np
import sympy as sp

V = {}
S, R_ = sp.sqrt, sp.Rational
N = np.linalg.norm

def close(x, exact, tol=1e-9):
    assert abs(x - float(exact)) <= tol * max(1, abs(float(exact))), (x, exact)
    return exact

# ---------- numeric helpers ----------
def bisect(f, a, b, it=200):
    fa = f(a)
    for _ in range(it):
        m = (a + b) / 2; fm = f(m)
        if fa * fm <= 0: b = m
        else: a, fa = m, fm
    return (a + b) / 2

def roots(f, lo, hi, n=2000):
    xs = np.linspace(lo, hi, n); v = [f(x) for x in xs]; out = []
    for i in range(n - 1):
        if np.isfinite(v[i]) and np.isfinite(v[i + 1]) and v[i] * v[i + 1] < 0: out.append(bisect(f, xs[i], xs[i + 1]))
    return out

def newton(F, x, it=60):
    x = np.array(x, float)
    for _ in range(it):
        f = F(x); J = np.zeros((len(x), len(x)))
        for j in range(len(x)):
            h = 1e-7 * max(1, abs(x[j])); e = np.zeros(len(x)); e[j] = h; J[:, j] = (F(x + e) - f) / h
        x = x - np.linalg.solve(J, f)
    return x

def circ(a, b, c):
    (ax, ay), (bx, by), (cx, cy) = a, b, c
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax*ax + ay*ay) * (by - cy) + (bx*bx + by*by) * (cy - ay) + (cx*cx + cy*cy) * (ay - by)) / d
    uy = ((ax*ax + ay*ay) * (cx - bx) + (bx*bx + by*by) * (ax - cx) + (cx*cx + cy*cy) * (bx - ax)) / d
    o = np.array([ux, uy]); return o, N(o - np.array(a))

def tri(a, b, c):
    """A above the x-axis, B=(0,0), C=(a,0)."""
    x = (c*c - b*b + a*a) / (2*a); return np.array([x, math.sqrt(c*c - x*x)]), np.array([0., 0]), np.array([a, 0.])

def meet(p1, d1, p2, d2):
    t = np.linalg.solve(np.array([d1, -d2]).T, p2 - p1); return p1 + t[0] * d1

perp = lambda v: np.array([-v[1], v[0]])
cr = lambda u, v: u[0] * v[1] - u[1] * v[0]
foot = lambda P, A, B: A + np.dot(P - A, B - A) / np.dot(B - A, B - A) * (B - A)
unit = lambda t: np.array([math.cos(t), math.sin(t)])

def line_circle(P, d, O, r):
    a = d @ d; b = 2 * (P - O) @ d; c = (P - O) @ (P - O) - r * r; D = b * b - 4 * a * c
    if D < 0: return []
    return [P + t * d for t in ((-b - math.sqrt(D)) / (2 * a), (-b + math.sqrt(D)) / (2 * a))]

def circle_circle(O1, r1, O2, r2):
    d = N(O2 - O1); a = (d*d + r1*r1 - r2*r2) / (2*d); h = math.sqrt(max(r1*r1 - a*a, 0)); u = (O2 - O1) / d
    return [O1 + a*u + h*perp(u), O1 + a*u - h*perp(u)]

def second(P, Q, O, r):
    """The second point where line PQ meets the circle (O, r), P being on it."""
    return max(line_circle(P, Q - P, O, r), key=lambda X: N(X - P))

# ---------- 2026 HMMT November General 6: solve for the apex from the two parallels ----------
p, q, k = sp.symbols("p q k", real=True)
sol = sp.solve([k * p - 2 * q, 4 * q + k * (p - 18), (p - 9) ** 2 + (q - k) ** 2 - 81 - k ** 2], [p, q, k], dict=True)
sol = [s_ for s_ in sol if s_[q] > 0 and 0 < s_[p] < 18]
assert len(sol) == 1
V["rv-hmmt26"] = sp.sqrt(81 + sol[0][k] ** 2)

# ---------- 1988 AIME 11: a line y = mx + 3 carrying z_1..z_5 with sum(z - w) = 0 ----------
w = [32 + 170j, -7 + 64j, -9 + 200j, 1 + 27j, -14 + 43j]
m_, xs = sp.symbols("m xs")
# The z_k only enter through their sum; sum z = (xs) + i(m xs + 15) must equal sum w.
sw = sum(w); sol = sp.solve([xs - sw.real, m_ * xs + 15 - sw.imag], [m_, xs], dict=True)
V["rv-aime88"] = sp.nsimplify(sol[0][m_])

# ---------- 2014 PUMaC B8: build the quadrilateral and solve for the angle FOE ----------
def pumac14(theta, phi=1.3):
    E = np.array([13., 0]); F = 14 * unit(theta); O = np.zeros(2)
    A, B = line_circle(E, unit(math.pi - phi * 0.25), O, 7.)          # a secant through E
    D = second(A, F, O, 7.); C = second(B, F, O, 7.)
    return cr(D - E, C - E) / 49 if N(D - B) > 1e-6 else 0.0           # F on line AB is the degenerate case D = B
def degenerate(theta, phi):
    E = np.array([13., 0]); F = 14 * unit(theta)
    A, B = line_circle(E, unit(math.pi - phi * 0.25), np.zeros(2), 7.)
    return abs(cr(B - A, F - A)) < 1e-4
vals = set()
for phi in (1.0, 1.3, 1.7):                                           # three different secants through E
    for t in roots(lambda t: pumac14(t, phi), 0.05, math.pi - 0.05, 4000):
        if abs(pumac14(t, phi)) < 1e-9 and not degenerate(t, phi): vals.add(round(math.cos(t), 10))   # not a sign change through a pole
vals = sorted(vals)
assert len(vals) == 1, vals
c_ = close(vals[0], R_(7, 26), 1e-8)
V["rv-pumac14"] = sum(sp.fraction(c_))

# ---------- 2011 PUMaC A6: minimize SA over the major arc ----------
O1 = np.zeros(2); O2 = np.array([5., 0])
Aa, Bb = circle_circle(O1, 6., O2, 5.)
def SA(t):
    P = O2 + 5 * unit(t)
    M = second(Aa, P, O1, 6.); Nn = second(Bb, P, O1, 6.)
    return N((M + Nn) / 2 - Aa)
tA = math.atan2(Aa[1], Aa[0] - 5); tB = math.atan2(Bb[1], Bb[0] - 5)   # the major arc is |t| < tA (x > 3.6)
lo, hi = -abs(tA) + 1e-4, abs(tA) - 1e-4
ts = np.linspace(lo, hi, 20001); vals = np.array([SA(t) for t in ts]); i = int(np.argmin(vals))
a, b = ts[max(i - 1, 0)], ts[min(i + 1, len(ts) - 1)]
for _ in range(200):                                                  # golden-section refinement
    m1, m2 = a + (b - a) * 0.382, a + (b - a) * 0.618
    if SA(m1) < SA(m2): b = m2
    else: a = m1
mn = close(SA((a + b) / 2), R_(12, 5), 1e-9)
V["rv-pumac11"] = sum(sp.fraction(mn))

# ---------- 2017 HMMT November Theme 8: the region sum of squares <= 15, by calculus on the quadratic ----------
T = [sp.Matrix(v) for v in [(1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1)]]
sc = 1 / (2 * S(2))                                                   # edge 2*sqrt2 -> 1
T = [t_ * sc for t_ in T]
x, y, z = sp.symbols("x y z", real=True)
P3 = sp.Matrix([x, y, z])
f = sum(((P3 - t_).T * (P3 - t_))[0] for t_ in T)
crit = sp.solve([sp.diff(f, v) for v in (x, y, z)], [x, y, z], dict=True)[0]
fmin = f.subs(crit)
# f = fmin + 4|P - crit|^2 (the Hessian is 8I), so the region is a ball
assert sp.hessian(f, (x, y, z)) == 8 * sp.eye(3)
rad = sp.sqrt((15 - fmin) / 4)
V["rv-hmmt17n"] = sp.simplify(sp.Rational(4, 3) * sp.pi * rad ** 3)

# ---------- Our own: the largest ball in the tetrahedron with opposite edges sqrt13, sqrt40, sqrt45 ----------
Pt = [sp.Matrix(v) for v in [(0, 0, 0), (6, 3, 0), (6, 0, 2), (0, 3, 2)]]
d2 = lambda U, W: ((U - W).T * (U - W))[0]
assert sorted([d2(Pt[i], Pt[j]) for i in range(4) for j in range(i + 1, 4)]) == [13, 13, 40, 40, 45, 45]
vol = abs((Pt[1] - Pt[0]).T * (Pt[2] - Pt[0]).cross(Pt[3] - Pt[0]))[0] / 6
faces = [c_ for c_ in itertools.combinations(range(4), 3)]
area = lambda i, j, k_: ((Pt[j] - Pt[i]).cross(Pt[k_] - Pt[i])).norm() / 2
Stot = sum(area(*fc) for fc in faces)
# The largest ball: maximize r subject to distance >= r from each face plane on the inner side (a small LP,
# solved by brute force over the vertices of the feasible region: four active faces fix the center and r).
cen = sp.symbols("c1 c2 c3 rr", real=True)
eqs = []
for fc in faces:
    (i, j, k_), (o,) = fc, tuple(set(range(4)) - set(fc))
    n_ = (Pt[j] - Pt[i]).cross(Pt[k_] - Pt[i]); n_ = n_ / n_.norm()
    if (n_.T * (Pt[o] - Pt[i]))[0] < 0: n_ = -n_                     # inward normal
    eqs.append((n_.T * (sp.Matrix(cen[:3]) - Pt[i]))[0] - cen[3])
sol = sp.solve(eqs, cen, dict=True)[0]
V["rv-ball"] = sp.nsimplify(sp.simplify(sol[cen[3]]))
assert sp.simplify(V["rv-ball"] - 3 * vol / Stot) == 0

# ---------- 2021 CMIMC 1-3: solve PA = 8 for BC ----------
def cmimc(a):
    A, B, C = tri(a, 16., 10.); I = (a * A + 16 * B + 10 * C) / (a + 26)
    M, r = circ(B, I, C); P = meet(B, perp(B - M), C, perp(C - M)); return N(P - A) - 8
rs = roots(cmimc, 6.1, 25.9)
assert len(rs) == 1
V["rv-cmimc21"] = close(rs[0], 3 * S(14))

# ---------- 2025 MMATHS 12: the circle through B, C tangent to the incircle ----------
A, B, C = tri(14., 15., 13.); I = np.array([6., 4.]); rin = 4.
def tang(t):
    Oc = np.array([7., t]); return N(Oc - I) - (math.hypot(7, t) - rin)
ts_ = roots(tang, -60, 60, 24001)
KLs = []
for t in ts_:
    Oc = np.array([7., t]); Rc = math.hypot(7, t)
    if not abs(N(Oc - I) - (Rc - rin)) < 1e-9: continue
    P = Oc + Rc * (I - Oc) / N(I - Oc)
    assert abs(N(P - I) - rin) < 1e-9
    K = meet(P, perp(P - Oc), A, B - A); L = meet(P, perp(P - Oc), A, C - A)
    KLs.append(N(K - L))
assert len(KLs) == 1
kl = close(KLs[0], R_(259, 55))
V["rv-mmaths25"] = sum(sp.fraction(kl))

# ---------- Our own: equal weighted pedal areas, P on the segment of centers ----------
def signed(Pa, Pb, Pc): return cr(Pb - Pa, Pc - Pa) / 2
def pedal_ratio(P, tri_):
    Aq, Bq, Cq = tri_
    D, E, F = foot(P, Bq, Cq), foot(P, Cq, Aq), foot(P, Aq, Bq)
    return signed(D, E, F) / signed(Aq, Bq, Cq)
T1 = [5 * unit(t) for t in (0.3, 2.2, 4.4)]
T2 = [np.array([10., 0]) + 3 * unit(t) for t in (1.0, 2.9, 5.1)]
g = lambda x: 100 * pedal_ratio(np.array([x, 0.]), T1) - 36 * pedal_ratio(np.array([x, 0.]), T2)
rs = roots(g, 0.01, 9.99)
assert len(rs) == 1
V["rv-pedal"] = close(rs[0], R_(29, 5))

# ---------- 2017 HMMT February Geometry 9: solve for the triangle, then the centers ----------
def centers(a, b, c):
    A, B, C = tri(a, b, c)
    out = lambda P, Q: (P + Q) / 2 + perp(Q - P) / 2 * (-1)         # center of the square on PQ outside ABC (ABC counterclockwise)
    X = out(B, C); Y = out(C, A); Z = out(A, B)
    for Q_, (P1, P2, opp) in zip((X, Y, Z), ((B, C, A), (C, A, B), (A, B, C))):
        assert cr(P2 - P1, Q_ - P1) * cr(P2 - P1, opp - P1) < 0        # the square is on the far side
    return A, B, C, X, Y, Z
def F9(v):
    A, B, C, X, Y, Z = centers(*v); return np.array([N(A - X) - 6, N(B - Y) - 7, N(C - Z) - 8])
sols = set()
for g0 in itertools.product((2., 4., 6.), repeat=3):
    try:
        s_ = newton(F9, g0)
        if np.max(abs(F9(s_))) < 1e-10:
            A, B, C, X, Y, Z = centers(*s_); sols.add(round(abs(signed(X, Y, Z)), 9))
    except Exception: pass
assert len(sols) == 1, sols
V["rv-hmmt17f"] = close(sols.pop(), 21 * S(15) / 4, 1e-8)

# ---------- 2019 SMT Geometry 10: two different acute triangles with AP = 10 ----------
pm = set()
for u in (3.0, -7.5):
    def ap(h, u=u):
        A = np.array([u, h]); B = np.array([-24., 0]); C = np.array([24., 0])
        D = foot(B, A, C); E = foot(C, A, B); P = meet(D, E - D, A, np.array([1., 0]))
        return N(P - A) - 10
    hs = [h for h in roots(ap, 0.5, 200) if True]
    for h in hs:
        A = np.array([u, h]); B = np.array([-24., 0]); C = np.array([24., 0])
        acute = all(np.dot(Q1 - P0, Q2 - P0) > 0 for P0, Q1, Q2 in ((A, B, C), (B, A, C), (C, A, B)))
        if not acute: continue
        D = foot(B, A, C); E = foot(C, A, B); P = meet(D, E - D, A, np.array([1., 0]))
        pm.add(round(N(P), 9))
assert pm == {26.0}, pm
V["rv-smt19"] = 26

# ---------- 2024 AIME II 12: points of AB covered by a second segment of the family ----------
def covers(Pt, t):            # Pt lies on the unit segment from (cos t, 0) to (0, sin t)
    return Pt[0] / math.cos(t) + Pt[1] / math.sin(t) - 1
def other_segments(s):
    Pt = np.array([0.5 * (1 - s), math.sqrt(3) / 2 * s])
    return [t for t in roots(lambda t: covers(Pt, t), 1e-3, math.pi / 2 - 1e-3, 3000) if abs(t - math.pi / 3) > 1e-4]
# where the count of other segments changes along AB: bisect on the root of d/dt at t = 60 degrees
def dcov(s):
    Pt = np.array([0.5 * (1 - s), math.sqrt(3) / 2 * s]); t = math.pi / 3
    return Pt[0] * math.sin(t) / math.cos(t) ** 2 - Pt[1] * math.cos(t) / math.sin(t) ** 2
s0 = bisect(dcov, 1e-3, 1 - 1e-3)
assert other_segments(s0 - 0.05) and other_segments(s0 + 0.05)
Cq = np.array([0.5 * (1 - s0), math.sqrt(3) / 2 * s0])
oc = close(Cq @ Cq, R_(7, 16))
V["rv-aime24"] = sum(sp.fraction(oc))

# ---------- 2022 PUMaC A7: direct construction ----------
A, B, C = tri(7., 6., 5.); I = (7 * A + 6 * B + 5 * C) / 18; s9 = 9
E = A + (s9 - 7) / 6 * (C - A); Fp = A + (s9 - 7) / 5 * (B - A)
O, Rr = circ(A, B, C); Ow, Rw = circ(A, E, Fp)
X = [Q for Q in circle_circle(O, Rr, Ow, Rw) if N(Q - A) > 1e-6][0]
P = meet(X, I - X, E, Fp - E)
val = close(N(X - P) * N(I - P), R_(384, 245))
V["rv-pumac22"] = sum(sp.fraction(val))

# ---------- 2022 SMT Geometry 10: trace the locus along rays and measure it ----------
s8 = math.sqrt(60); Rr8 = s8 / (2 * math.sin(math.pi / 8))
Vt = {L: Rr8 * unit(math.pi / 2 + i * math.pi / 4) for i, L in enumerate("ABCDEFGH")}
def tangency(K):
    O1, _ = circ(Vt["H"], Vt["A"], K); O2, _ = circ(Vt["D"], Vt["C"], K)
    return cr((O1 - K) / N(O1 - K), (O2 - K) / N(O2 - K))             # centers and K collinear
Xc = meet(Vt["H"], Vt["A"] - Vt["H"], Vt["D"], Vt["C"] - Vt["D"])
dists = []
for ang in np.linspace(0.1, 2 * math.pi - 0.1, 23):
    for rt in roots(lambda t: tangency(Xc + t * unit(ang)), 0.5, 120, 1200):
        K = Xc + rt * unit(ang)
        same = N(circ(Vt["H"], Vt["A"], K)[0] - circ(Vt["D"], Vt["C"], K)[0]) < 1e-6   # K on the octagon's circle: one circle twice
        if min(N(K - Vt[L]) for L in "HADC") > 1e-3 and abs(tangency(K)) < 1e-9 and not same: dists.append(rt)
rad2 = float(N(Vt["A"] - Xc) * N(Vt["H"] - Xc))
assert len(dists) >= 15 and all(abs(d_ * d_ - rad2) < 1e-6 * rad2 for d_ in dists), dists
V["rv-smt22"] = close(math.pi * float(np.mean(np.array(dists) ** 2)), (240 + 180 * S(2)) * sp.pi, 1e-8)

# ---------- 2021 HMMT February Geometry 8: search over all placements of the vertices ----------
Cs = [(np.zeros(2), 71.), (np.array([171., 0]), 100.)]
def best_for(ip, iq, ir, tp, tq):
    (Oa, ra), (Ob, rb), (Oc_, rc) = Cs[ip], Cs[iq], Cs[ir]
    P = Oa + ra * unit(tp); Q = Ob + rb * unit(tq); M = (P + Q) / 2; rr = N(P - Q) / 2; d = N(M - Oc_)
    if d > rr + rc or d < abs(rr - rc) or d == 0: return 0
    return max(abs(cr(P - Rv, Q - Rv)) / 2 for Rv in circle_circle(Oc_, rc, M, rr))   # right angle at R
best, arg = 0, None
grid = np.linspace(0, 2 * math.pi, 120, endpoint=False)
for ip, iq, ir in itertools.product((0, 1), repeat=3):
    for tp in grid:
        for tq in grid:
            v = best_for(ip, iq, ir, tp, tq)
            if v > best: best, arg = v, (ip, iq, ir, tp, tq)
ip, iq, ir, tp, tq = arg; step = 2 * math.pi / 120
while step > 1e-12:
    moved = False
    for dp, dq in ((step, 0), (-step, 0), (0, step), (0, -step), (step, step), (-step, -step), (step, -step), (-step, step)):
        v = best_for(ip, iq, ir, tp + dp, tq + dq)
        if v > best: best, tp, tq, moved = v, tp + dp, tq + dq, True
    if not moved: step /= 2
assert abs(best - 24200) < 1e-6, best
V["rv-hmmt21"] = 24200

# ---------- 2009 HMMT February Geometry 10: solve for the circle and the tangent point ----------
def pts09(R, e):
    al = math.acos(3.5 / R)
    Bv = R * unit(-al); Av = R * unit(math.pi + al); Ev = R * unit(e)
    D = meet(Av, perp(Av), Ev, perp(Ev)); Cc = meet(Bv, perp(Bv), Ev, perp(Ev)); P = meet(Av, Bv - Av, Ev, perp(Ev))
    return Av, Bv, Ev, D, Cc, P
F09 = lambda v: (lambda Av, Bv, Ev, D, Cc, P: np.array([N(D - Av) - 3, N(Cc - Bv) - 2]))(*pts09(*v))
bps = set()
for R0 in (3.6, 4, 5, 6, 8):
    for e0 in np.linspace(-3, 3, 25):
        try:
            Rs, e = newton(F09, (R0, e0), 50)
            if not np.max(abs(F09((Rs, e)))) < 1e-9: continue
            Av, Bv, Ev, D, Cc, P = pts09(Rs, e)
            if np.dot(P - Bv, Bv - Av) > 0:                             # P beyond B
                bps.add(round(N(P - Bv), 9))
        except Exception: pass
assert bps == {9.0}, bps
V["rv-hmmt09"] = 9

# ---------- 2010 AIME II 14: solve for angle A ----------
def aime10(al):
    """Both points P of line AB with CP = 1, ordered from A: (angle condition, AP/BP, P inside segment AB)."""
    C = np.zeros(2); A = 4 * math.cos(al) * np.array([1., 0]); B = 4 * math.sin(al) * np.array([0., 1])
    ang = lambda U, Q, W: math.acos(((U - Q) @ (W - Q)) / N(U - Q) / N(W - Q))
    out = []
    for P in sorted(line_circle(A, B - A, C, 1.), key=lambda P: N(P - A)):
        t = (P - A) @ (B - A) / 16
        out.append((ang(A, P, C) - 2 * ang(A, C, P), N(A - P) / N(B - P), 0 < t < 1))
    return out
rat = []
for k_ in range(2):
    f_ = lambda al: aime10(al)[k_][0] if aime10(al) else float("nan")
    for r in roots(f_, 0.05, math.pi / 4 - 1e-6, 4000):
        if abs(f_(r)) < 1e-9 and aime10(r)[k_][2]: rat.append(aime10(r)[k_][1])
assert len(rat) == 1, rat
close(rat[0], 3 + 2 * S(2))
V["rv-aime10"] = 3 + 2 + 2

# ---------- shared: a triangle from its circumradius and two angles, circumcenter at the origin ----------
def tri_ang(R, B, C):
    a = math.pi / 2
    return R * unit(a), R * unit(a + 2 * C), R * unit(a - 2 * B)

# ---------- 2018 CMIMC Geometry 10: R = 17, r = 4 and the reflected excircle tangent to the circumcircle ----------
def G10(v):
    B, C = v; A = math.pi - B - C
    Av, Bv, Cv = tri_ang(17., B, C); a, b, c = N(Bv - Cv), N(Av - Cv), N(Av - Bv)
    Ja = (-a * Av + b * Bv + c * Cv) / (-a + b + c); s_ = (a + b + c) / 2
    Kq = math.sqrt(s_ * (s_ - a) * (s_ - b) * (s_ - c)); ra, r = Kq / (s_ - a), Kq / s_
    Jr = 2 * foot(Ja, Bv, Cv) - Ja
    return np.array([r - 4, N(Jr) - (17 - ra)])
areas = set()
for B0 in np.linspace(0.2, 2.8, 14):
    for C0 in np.linspace(0.2, 2.8, 14):
        if B0 + C0 >= math.pi - 0.05: continue
        try:
            Bs, Cs_ = newton(G10, (B0, C0), 60)
            if Bs > 0 and Cs_ > 0 and Bs + Cs_ < math.pi and np.max(abs(G10((Bs, Cs_)))) < 1e-9:
                Av, Bv, Cv = tri_ang(17., Bs, Cs_); areas.add(round(abs(cr(Bv - Av, Cv - Av)) / 2, 8))
        except Exception: pass
assert areas == {128.0}, areas
V["rv-cmimc18"] = 128

# ---------- 2002 AIME II 15: circles tangent to both lines through (9, 6), product of radii 68 ----------
def radii(m):
    r = sp.symbols("r", positive=True)
    th_ = sp.atan(m) / 2; cx = r / sp.tan(th_)                         # center (r cot(phi/2), r)
    return [sp.N(v_, 30) for v_ in sp.solve((9 - cx) ** 2 + (6 - r) ** 2 - r ** 2, r)]
def prod(m):
    rr = radii(m); return float(rr[0] * rr[1]) - 68 if len(rr) == 2 else float("nan")
mm = bisect(prod, 1.0, 20.0, 80)
close(mm, 12 * S(221) / 49, 1e-9)
V["rv-aime02"] = 12 + 221 + 49

# ---------- 2019 AIME II 15: solve for the triangle from XP, PQ, QY ----------
def F15(v):
    a, b, c = v; A, B, C = tri(a, b, c)
    P = foot(C, A, B); Q = foot(B, A, C); O, Rr = circ(A, B, C)
    ends = line_circle(P, Q - P, O, Rr)
    Xp = min(ends, key=lambda E_: N(E_ - P)); Yq = min(ends, key=lambda E_: N(E_ - Q))
    return np.array([N(Xp - P) - 10, N(P - Q) - 25, N(Yq - Q) - 15])
prods = set()
for g0 in itertools.product((40., 55., 70.), repeat=3):
    try:
        a, b, c = newton(F15, g0)
        if np.max(abs(F15((a, b, c)))) < 1e-9 and a * a < b * b + c * c and b * b < a * a + c * c and c * c < a * a + b * b:
            prods.add(round(b * c, 7))
    except Exception: pass
assert len(prods) == 1, prods
close(prods.pop(), 560 * S(14), 1e-9)
V["rv-aime19"] = 560 + 14

# ---------- 2020 AIME II 15: move A on the circle until the sum is 1143 ----------
Bv, Cv = np.array([-11., 0]), np.array([11., 0]); Tq = np.array([0., -math.sqrt(256 - 121)])
O = np.array([0., 121 / math.sqrt(135)]); Rr = N(Bv - O)                 # OB perpendicular to TB
def aime20b(t):
    A = O + Rr * unit(t); X = foot(Tq, A, Bv); Y = foot(Tq, A, Cv)
    return N(Tq - X) ** 2 + N(Tq - Y) ** 2 + N(X - Y) ** 2 - 1143, N(X - Y) ** 2, A
xy = set()
for t in roots(lambda t: aime20b(t)[0], 1e-4, 2 * math.pi - 1e-4, 20000):
    _, v, A = aime20b(t)
    acute = all(np.dot(Q1 - P0, Q2 - P0) > 0 for P0, Q1, Q2 in ((A, Bv, Cv), (Bv, A, Cv), (Cv, A, Bv)))
    if acute and abs(N(A - Bv) - N(A - Cv)) > 1e-6: xy.add(round(v, 8))
assert xy == {717.0}, xy
V["rv-aime20b"] = 717

# ---------- 2021 AIME II 14: angles 13t, 2t and the angle XOY ----------
def aime21(t):
    Bd, Cd = 13 * t, 2 * t
    Bv, Cv = np.zeros(2), np.array([1., 0])
    A = meet(Bv, unit(math.radians(Bd)), Cv, np.array([-math.cos(math.radians(Cd)), math.sin(math.radians(Cd))]))
    O, _ = circ(A, Bv, Cv); G = (A + Bv + Cv) / 3
    X = meet(A, perp(A - O), G, perp(G - O)); Y = meet(X, G - X, Bv, Cv - Bv)
    u, v = X - O, Y - O
    return math.degrees(math.acos(u @ v / N(u) / N(v))) - 17 * t
acute_ts = [t for t in roots(aime21, 0.2, 90 / 13 - 1e-6, 4000) if 180 - 15 * t < 90]
assert len(acute_ts) == 1, acute_ts
close(180 - 15 * acute_ts[0], R_(585, 7))
V["rv-aime21"] = 585 + 7

# ---------- 2018 AIME II 14: solve AP = 3 for BC, then measure AQ ----------
def aime18(a):
    A, B, C = tri(a, 8., 7.); s_ = (a + 15) / 2
    I = (a * A + 8 * B + 7 * C) / (a + 15); r = I[1]; X = np.array([s_ - 8, 0.])
    Y = [Q for Q in line_circle(A, X - A, I, r) if N(Q - X) > 1e-9][0]
    t = perp(Y - I); P = meet(Y, t, A, B - A); Q = meet(Y, t, A, C - A)
    return N(P - A) - 3, N(Q - A), (P - A) @ (B - A) > 0 and (Q - A) @ (C - A) > 0
aqs = [aime18(a)[1] for a in roots(lambda a: aime18(a)[0], 1.01, 14.99) if aime18(a)[2]]
assert len(aqs) == 1, aqs
aq = close(aqs[0], R_(168, 59))
V["rv-aime18"] = sum(sp.fraction(aq))

# ---------- 2020 AIME I 15: solve for R, B, C from HA, HX, HY ----------
def F20(v):
    R, B, C = v; A, Bv, Cv = tri_ang(R, B, C); H = A + Bv + Cv
    Oh, _ = circ(H, Bv, Cv)                                            # the circle HBC
    ends = line_circle(H, perp(H - Oh), np.zeros(2), R)
    d = sorted(N(E_ - H) for E_ in ends)
    return np.array([N(A - H) - 3, d[0] - 2, d[1] - 6])
areas = set()
for g0 in ((4, 1.0, 1.1), (3.5, 0.9, 1.2), (4.5, 1.2, 0.8), (5, 0.8, 0.9)):
    try:
        R, B, C = newton(F20, g0)
        if np.max(abs(F20((R, B, C)))) < 1e-9 and max(B, C, math.pi - B - C) < math.pi / 2:
            A, Bv, Cv = tri_ang(R, B, C); areas.add(round(abs(cr(Bv - A, Cv - A)) / 2, 9))
    except Exception: pass
assert len(areas) == 1, areas
close(areas.pop(), 3 * S(55), 1e-8)
V["rv-aime20"] = 3 + 55

finish("geometry-3/review", V)
