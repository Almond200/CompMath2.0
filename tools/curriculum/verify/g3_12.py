"""Geometry III.12. Recompute every value independently of the written solutions. Each archive problem gets its
own coordinate model, built from the statement alone and solved numerically (bisection, Newton from a grid, or a
direct search), and each rejected case is rebuilt to show where it fails. Exact forms are confirmed with sympy.
Examples are checked too, and their slugs against the live keys."""
import itertools, math, random
from fractions import Fraction as Fr
import numpy as np
import sympy as sp
from sympy import Rational as F, sqrt
from common import finish, live_keys, _same_all, num

V, L = {}, {}
KEYS = live_keys()
EX = []   # (slug, verified value) for examples; compared with the live keys at the end
def close(a, b, tol=1e-8): return abs(float(a) - float(b)) < tol

# ---------- tools ----------
def P(*t): return np.array(t, float)
def nrm(v): return float(np.linalg.norm(v))
def cr(u, v): return u[0] * v[1] - u[1] * v[0]
def bis(f, a, b, it=200):
    fa = f(a); assert (fa < 0) != (f(b) < 0), "no sign change"
    for _ in range(it):
        m = (a + b) / 2; fm = f(m)
        if (fa < 0) == (fm < 0): a, fa = m, fm
        else: b = m
    return (a + b) / 2
def roots(f, a, b, n=20001):
    xs = np.linspace(a, b, n); v = [f(x) for x in xs]; out = []
    for i in range(n - 1):
        if v[i] == 0: out.append(xs[i])
        elif v[i] * v[i + 1] < 0: out.append(bis(f, xs[i], xs[i + 1]))
    return out
def newton(F_, x, it=80, h=1e-7):
    x = np.array(x, float)
    for _ in range(it):
        f = np.array(F_(x)); J = np.zeros((len(f), len(x)))
        for k in range(len(x)):
            dx = np.zeros(len(x)); dx[k] = h; J[:, k] = (np.array(F_(x + dx)) - f) / h
        try: x = x - np.linalg.lstsq(J, f, rcond=None)[0]
        except Exception: return None
    return x if np.linalg.norm(F_(x)) < 1e-9 else None
def circ(A, B, C):
    d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]))
    ux = ((A @ A) * (B[1] - C[1]) + (B @ B) * (C[1] - A[1]) + (C @ C) * (A[1] - B[1])) / d
    uy = ((A @ A) * (C[0] - B[0]) + (B @ B) * (A[0] - C[0]) + (C @ C) * (B[0] - A[0])) / d
    O = P(ux, uy); return O, nrm(A - O)
def tri(a, b, c):
    """A, B, C with BC = a, CA = b, AB = c, B at the origin and C on the positive x-axis."""
    x = (c * c + a * a - b * b) / (2 * a); return P(x, math.sqrt(c * c - x * x)), P(0, 0), P(a, 0)
def inc(A, B, C):
    a, b, c = nrm(B - C), nrm(C - A), nrm(A - B); return (a * A + b * B + c * C) / (a + b + c)
def foot(X, A, B):
    d = B - A; return A + ((X - A) @ d) / (d @ d) * d
def meet(A, d, B, e):
    t = np.linalg.solve(np.array([d, -e]).T, B - A); return A + t[0] * d
def ang(X, Vx, Y):
    u, v = X - Vx, Y - Vx; return math.degrees(math.acos(np.clip(u @ v / nrm(u) / nrm(v), -1, 1)))
def second(Cn, r, X, d):
    """The other point where the line through X (on the circle) with direction d meets the circle."""
    d = d / nrm(d); return X - 2 * ((X - Cn) @ d) * d
def area(*Q): return abs(sum(cr(Q[i], Q[(i + 1) % len(Q)]) for i in range(len(Q)))) / 2
def sarea(*Q): return sum(cr(Q[i], Q[(i + 1) % len(Q)]) for i in range(len(Q))) / 2
def pedal_s(X, T):
    A, B, C = T; return sarea(foot(X, B, C), foot(X, C, A), foot(X, A, B))
def sigma(X, T):
    """4R^2 [pedal]_s / [T]_s, which G3.2.3 says equals R^2 - OX^2."""
    O, R = circ(*T); return 4 * R * R * pedal_s(X, T) / sarea(*T)

# ================= page 0 =================
# c-open: the circle through B, D (midpoint of AB) and E (midpoint of BC) has BO as a diameter.
random.seed(1)
for _ in range(20):
    A_, B_, C_ = (P(random.uniform(-5, 5), random.uniform(-5, 5)) for _ in range(3))
    if area(A_, B_, C_) < 1: continue
    O_, _ = circ(A_, B_, C_); D_, E_ = (A_ + B_) / 2, (B_ + C_) / 2; c_, r_ = circ(B_, D_, E_)
    assert close(nrm(c_ - (B_ + O_) / 2), 0, 1e-7) and close(2 * r_, nrm(B_ - O_), 1e-7)
V["c-open"] = "C"

# ================= G3.12.1 recovering a hidden constraint =================
# The two-pedal theorem: sigma_1 - sigma_2 = pow_2 - pow_1, checked at random points for random triangles.
for _ in range(20):
    T1 = [P(random.uniform(-5, 5), random.uniform(-5, 5)) for _ in range(3)]
    T2 = [P(random.uniform(-5, 5), random.uniform(-5, 5)) for _ in range(3)]
    if min(area(*T1), area(*T2)) < 1: continue
    X = P(random.uniform(-8, 8), random.uniform(-8, 8)); (O1, R1), (O2, R2) = circ(*T1), circ(*T2)
    assert close(sigma(X, T1), R1 ** 2 - nrm(X - O1) ** 2, 1e-6)
    assert close(sigma(X, T1) - sigma(X, T2), (nrm(X - O2) ** 2 - R2 ** 2) - (nrm(X - O1) ** 2 - R1 ** 2), 1e-6)
# e-midcircle (2011 AMC 12B 20): X = O, so XA + XB + XC = 3R = 195/8
A_, B_, C_ = tri(14, 15, 13); D_, E_, F_ = (A_ + B_) / 2, (B_ + C_) / 2, (A_ + C_) / 2
O1, _ = circ(B_, D_, E_); O2, _ = circ(C_, E_, F_); u = (O2 - O1) / nrm(O2 - O1)
X = O1 + 2 * ((E_ - O1) @ u) * u - (E_ - O1); O_, R_ = circ(A_, B_, C_)
assert close(nrm(X - O_), 0, 1e-9) and close(R_, 65 / 8) and close(sum(nrm(X - Q) for Q in (A_, B_, C_)), 195 / 8)
EX.append(("2011-amc-12b-20", "C"))
# e-twopedal (ours): T1 = (0,0),(8,0),(0,6), T2 = (0,0),(6,0),(0,8): equal signed pedal areas on y = x,
# equal unsigned areas also on the circle about (7/2, 7/2) of radius 7/sqrt2
T1 = [P(0, 0), P(8, 0), P(0, 6)]; T2 = [P(0, 0), P(6, 0), P(0, 8)]
assert close(circ(*T1)[1], 5) and close(circ(*T2)[1], 5) and close(area(*T1), 24) and close(area(*T2), 24)
for t in (-3, 0, 1.5, 4, 9): assert close(pedal_s(P(t, t), T1), pedal_s(P(t, t), T2), 1e-9)
for th in np.linspace(0, 2 * math.pi, 13):
    X = P(3.5, 3.5) + 7 / math.sqrt(2) * P(math.cos(th), math.sin(th))
    assert close(pedal_s(X, T1), -pedal_s(X, T2), 1e-9)
for X in (P(0, 0), P(7, 0), P(0, 7), P(7, 7)): assert close(nrm(X - P(3.5, 3.5)), 7 / math.sqrt(2))
# c-concentric (ours): R1 = 5, R2 = 3 about one center; sigma_1 = sigma_2 nowhere, sigma_1 = -sigma_2 where
# OP^2 = (25 + 9)/2 = 17. Two triangles with one circumcenter and these radii:
Tc1 = [5 * P(math.cos(t), math.sin(t)) for t in (0.3, 2.0, 4.1)]; Tc2 = [3 * P(math.cos(t), math.sin(t)) for t in (1.0, 2.9, 5.0)]
for r in (0.0, 1.0, 3.0, 5.0, 7.0): assert not close(sigma(P(r, 0), Tc1), sigma(P(r, 0), Tc2), 1e-6)
for th in (0.0, 1.0, 2.5): X = math.sqrt(17) * P(math.cos(th), math.sin(th)); assert close(sigma(X, Tc1), -sigma(X, Tc2), 1e-8)
V["c-concentric"] = "B"
# c-far (ours): R = 3, 4 with centers 10 apart: MP^2 = (9 + 16)/2 - 100/4 < 0, so sigma_1 = -sigma_2 nowhere
assert F(9 + 16, 2) - F(100, 4) < 0; V["c-far"] = "C"
# e-perp (2024 AIME II 10): OI^2 = 13, AI^2 = R^2 - OI^2 = 156 = 2Rr; AB*AC = 3 AI^2 = 468, by a triangle
R, r = 13.0, 6.0; AI = math.sqrt(156); Aa = 2 * math.asin(r / AI)
Bs = roots(lambda Bg: 4 * R * math.sin(Aa / 2) * math.sin(Bg / 2) * math.sin((math.pi - Aa - Bg) / 2) - r, 0.01, math.pi - Aa - 0.01, 2001)
assert len(Bs) == 2   # B and C swap
Bg = Bs[0]; Cg = math.pi - Aa - Bg
O_ = P(0, 0); A_ = R * P(0, 1); B_ = R * P(math.sin(2 * Cg), math.cos(2 * Cg)); C_ = R * P(-math.sin(2 * Bg), math.cos(2 * Bg))
I_ = inc(A_, B_, C_)
assert close((A_ - I_) @ (O_ - I_), 0, 1e-7) and close(nrm(I_ - foot(I_, B_, C_)), 6, 1e-9)
assert close(nrm(A_ - B_) * nrm(A_ - C_), 468, 1e-7); EX.append(("2024-aime-ii-10", 468))
# e-median (2002 AIME I 13): a^2 = 1116, b^2 = 630; area AFB = 8 sqrt55 -> 63
a2, b2 = sp.symbols("a2 b2"); so = sp.solve([2 * b2 + 2 * 576 - a2 - 4 * 324, 2 * a2 + 2 * b2 - 576 - 4 * 729], [a2, b2])
assert so == {a2: 1116, b2: 630}
A_, B_, C_ = tri(math.sqrt(1116), math.sqrt(630), 24); E_ = (A_ + B_) / 2; O_, R_ = circ(A_, B_, C_)
assert close(nrm(A_ - (B_ + C_) / 2), 18) and close(nrm(C_ - E_), 27)
Fp = second(O_, R_, C_, E_ - C_); assert close(nrm(Fp - E_), 16 / 3) and close(area(A_, Fp, B_), 8 * math.sqrt(55))
EX.append(("2002-aime-i-13", 63))
# p-parallelogram (2025 SMT General 21): integer sides; only (AB, BC) = (7, 5) fits, AC = 2 sqrt21
fits = []
for ab in range(1, 60):
    for bc in range(1, ab):
        x = (ab * ab + bc * bc - 64) / (2 * ab); y2 = bc * bc - x * x
        if y2 <= 0: continue
        A_, B_, D_ = P(0, 0), P(ab, 0), P(x, math.sqrt(y2)); C_ = B_ + D_ - A_; Pm = (A_ + C_) / 2
        Q_ = 2 * foot(A_, B_, D_) - Pm
        if close(nrm(Pm - Q_), 3, 1e-9) and close(nrm(Q_ - D_), 1, 1e-9) and nrm(Q_ - B_) > nrm(Pm - B_): fits.append((ab, bc, nrm(A_ - C_)))
assert len(fits) == 1 and fits[0][:2] == (7, 5) and close(fits[0][2], 2 * math.sqrt(21))
V["p-parallelogram"] = 2 * sqrt(21)
# p-axis (ours): on the x-axis, equal unsigned pedal areas for T1, T2 exactly at x = 0 and x = 7
g = lambda x: abs(pedal_s(P(x, 0), T1)) - abs(pedal_s(P(x, 0), T2))
zs = roots(g, -30, 30, 60001)
assert len({round(z, 6) for z in zs}) == 2 and all(min(abs(z), abs(z - 7)) < 1e-7 for z in zs)
V["p-axis"] = 2
# p-ratio (ours): T3 = (0,0),(4,0),(0,4); 25[ped1]_s = 24[ped3]_s on the line y = -2x
T3 = [P(0, 0), P(4, 0), P(0, 4)]
for x in (-2, 0.5, 1, 3): assert close(25 * pedal_s(P(x, -2 * x), T1), 24 * pedal_s(P(x, -2 * x), T3), 1e-9)
ys = roots(lambda y: 25 * pedal_s(P(1, y), T1) - 24 * pedal_s(P(1, y), T3), -50, 50, 10001)
assert len(ys) == 1 and close(ys[0], -2); V["p-ratio"] = -2
# p-centroid (2014 HMMT Feb G8): area NAY = 600/73
A_, B_, C_ = P(0, 0), P(6, 0), P(0, 8); M_, N_ = (A_ + B_) / 2, (B_ + C_) / 2
w = P(-N_[1], N_[0]); s_ = (M_ @ M_) / (2 * (w @ M_)); Oc = s_ * w; Rc = nrm(Oc)
Y_ = second(Oc, Rc, M_, M_ - C_); assert (Y_ - C_) @ (M_ - C_) > 0 and close(nrm(Y_ - Oc), Rc)
G_ = (A_ + B_ + C_) / 3; assert close(cr(N_ - A_, G_ - A_), 0) and close(nrm(Y_ - G_) * nrm(M_ - G_), nrm(A_ - G_) ** 2)
assert close(area(N_, A_, Y_), 600 / 73); V["p-centroid"] = F(600, 73)
# p-chords (2011 AIME II 10): OP^2 = 4050/7 -> 57, with P inside both chords
cO = F(20 ** 2 + 24 ** 2 - 12 ** 2, 2 * 20 * 24); OP2 = F(144) / (1 - cO ** 2); assert OP2 == F(4050, 7)
th = math.acos(float(cO)); M1, M2 = P(20, 0), 24 * P(math.cos(th), math.sin(th))
Pp = meet(M1, P(0, 1), M2, P(-math.sin(th), math.cos(th)))
assert close(Pp @ Pp, 4050 / 7, 1e-7) and nrm(Pp - M1) < 15 and nrm(Pp - M2) < 7 and close(nrm(M1 - M2), 12)
V["p-chords"] = (4050 + 7) % 1000
# p-euler (2017 HMMT Feb G8): OI^2 = 51, AI >= 17 - sqrt51, sin(A/2) = r/AI; equality in the isosceles case
s_ = (17 + math.sqrt(51)) / 34; Aa = 2 * math.asin(s_); Bg = (math.pi - Aa) / 2
assert close(4 * 17 * s_ * math.sin(Bg / 2) ** 2, 7)
best = 0
for Bg in np.linspace(0.01, 3.1, 4001):   # sin(A/2) over all triangles with R = 17, r = 7
    for Aa in roots(lambda t: 4 * 17 * math.sin(t / 2) * math.sin(Bg / 2) * math.sin((math.pi - t - Bg) / 2) - 7, 1e-6, math.pi - Bg - 1e-6, 400):
        best = max(best, math.sin(Aa / 2))
assert best <= s_ + 1e-9 and best > s_ - 1e-4
assert sp.simplify(F(7) / (17 - sqrt(51)) - (17 + sqrt(51)) / 34) == 0; V["p-euler"] = (17 + sqrt(51)) / 34
# p-bisect (2009 HMMT Feb G9): AP = 4 forces BC = 14, the only root
def ai(a):
    A_, B_, C_ = tri(a, 5, 16); return nrm(A_ - inc(A_, B_, C_)) - 4
zs = roots(ai, 11.0001, 20.9999, 20001); assert len(zs) == 1 and close(zs[0], 14); V["p-bisect"] = 14

# ================= G3.12.2 combining models =================
# e-balance (2017 AIME II 15): box p^2 = 1928, q^2 = 776, r^2 = 8; minimum 4 sqrt678 at the center
x2, y2, z2 = 1928, 776, 8
assert (x2 + y2, y2 + z2, z2 + x2) == (52 ** 2, 28 ** 2, 44 ** 2)
x, y, z = (math.sqrt(t) / 2 for t in (x2, y2, z2))
T = [P(x * a, y * b, z * c) for a, b, c in ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))]
assert sorted(round(nrm(T[i] - T[j]), 9) for i in range(4) for j in range(i + 1, 4)) == [28, 28, 44, 44, 52, 52]
f = lambda X: sum(nrm(X - Q) for Q in T)
assert close(f(np.zeros(3)), 4 * math.sqrt(678)) and nrm(sum(Q / nrm(Q) for Q in T)) < 1e-12
rng = np.random.default_rng(4); assert min(f(rng.normal(size=3) * s) for s in (0.3, 3, 10) for _ in range(3000)) > 4 * math.sqrt(678)
EX.append(("2017-aime-ii-15", 682))
# c-corner (ours): at the centroid of the corner tetrahedron the unit vectors to the vertices sum to
# (1/sqrt3 - 1/sqrt11)(-1,-1,-1)... so f falls as X moves toward the right-angle vertex O
Tc = [P(0, 0, 0), P(1, 0, 0), P(0, 1, 0), P(0, 0, 1)]; G_ = sum(Tc) / 4; fc = lambda X: sum(nrm(X - Q) for Q in Tc)
s_ = sum((Q - G_) / nrm(Q - G_) for Q in Tc)
assert np.allclose(s_, (-1 / math.sqrt(3) + 1 / math.sqrt(11)) * P(1, 1, 1))
assert fc(G_ * 0.9) < fc(G_) < fc(G_ * 1.1); V["c-corner"] = "D"
# e-torus (2024 AIME II 8): r_i - r_o = 33/4 - 33/7 = 99/28 -> 127, from a profile model
for c_, kind, want in ((math.sqrt(64 - 36), "in", 33 / 4), (math.sqrt(196 - 36), "out", 33 / 7)):
    ts = np.linspace(0, 2 * math.pi, 400001); X = 6 + 3 * np.cos(ts); Z = c_ + 3 * np.sin(ts); Rr = np.hypot(X, Z)
    i = np.argmax(Rr) if kind == "in" else np.argmin(Rr)
    assert close(Rr[i], 11, 1e-6) and close(X[i], want, 1e-4)
assert F(33, 4) - F(33, 7) == F(99, 28); EX.append(("2024-aime-ii-8", 127))
# e-wedge (2021 AIME II 10): sin^2(phi/2) = 529/1105; the foot of the 13-sphere is 312/23 from the line
k2 = 529 / 1105; ph = 2 * math.asin(math.sqrt(k2)); bisd = P(0, math.cos(ph / 2), math.sin(ph / 2))
ctr = lambda t, rho: P(t, 0, 0) + rho / math.sin(ph / 2) * bisd
c1, c2, c3 = ctr(-36, 36), ctr(36, 36), ctr(0, 13)
assert close(nrm(c1 - c2), 72) and close(nrm(c1 - c3), 49) and close(nrm(c2 - c3), 49)
assert close(c3[2], 13) and close(abs(c3 @ P(0, -math.sin(ph), math.cos(ph))), 13) and close(c3[1], 312 / 23)
EX.append(("2021-aime-ii-10", 335))
# e-tilt (ours): plane z = 3x/4. (a) the shadow lifts to a square of side 5; (b) enclosing square 10 against 8
lift = lambda Q: P(Q[0], Q[1], 0.75 * Q[0])
sq = [lift(Q) for Q in (P(0, 0), P(12 / 5, 4), P(-4 / 5, 7), P(-16 / 5, 3))]
assert all(close(nrm(sq[i] - sq[(i + 1) % 4]), 5) for i in range(4)) and close((sq[1] - sq[0]) @ (sq[3] - sq[0]), 0)
assert close(area(P(0, 0), P(12 / 5, 4), P(-4 / 5, 7), P(-16 / 5, 3)), 20)
tr = [lift(Q) for Q in (P(0, 0), P(8, 0), P(4, 6))]; ue = P(4, 0, 3) / 5; ve = P(0, 1, 0)
u_ = [Q @ ue for Q in tr]; v_ = [Q @ ve for Q in tr]
assert close(max(max(u_) - min(u_), max(v_) - min(v_)), 10)
# c-tilt: a shadow of length 4 along x lifts to 5
assert close(nrm(lift(P(4, 0)) - lift(P(0, 0))), 5); V["c-tilt"] = "D"
# c-balls (ours): balls of radii 3 and 5 touching on a table: contact points sqrt(8^2 - 2^2) = 2 sqrt15 apart
C3_, C5_ = P(0, 3), P(math.sqrt(60), 5); assert close(nrm(C3_ - C5_), 8) and close(math.sqrt(60), 2 * math.sqrt(15)); V["c-balls"] = "C"
# p-holes (2020 AIME I 6): R^2 = 160/13 -> 173
Rh = bis(lambda R: 49 + (math.sqrt(R * R - 1) - math.sqrt(R * R - 4)) ** 2 - 4 * R * R, 2, 100)
assert close(Rh ** 2, 160 / 13); Rs = sp.symbols("Rs", positive=True)
assert sp.simplify((49 + (sp.sqrt(F(160, 13) - 1) - sp.sqrt(F(160, 13) - 4)) ** 2 - 4 * F(160, 13))) == 0
V["p-holes"] = 173
# p-hexprism (2016 AIME I 4): h^2 = 108 gives a 60 degree dihedral angle
A_, B_, C_ = P(12, 0, 0), P(6, 6 * math.sqrt(3), 0), P(6, -6 * math.sqrt(3), 0); D_ = P(12, 0, math.sqrt(108))
n_ = np.cross(B_ - D_, C_ - D_); assert close(math.degrees(math.acos(abs(n_[2]) / nrm(n_))), 60); V["p-hexprism"] = 108
# p-simplex (2016 BMT Geometry 8): d = sqrt7/4
Es = np.eye(8) / math.sqrt(2); cE = Es.mean(0)
assert close(nrm(Es[0] - Es[1]), 1) and all(close(nrm(e - cE), math.sqrt(7) / 4) for e in Es); V["p-simplex"] = sqrt(7) / 4
# p-tilt (ours, reverse): shadow (0,0),(6,0),(3,5); enclosing square of the lift = 10 -> sec = 5/3, tan = 4/3
def side(tn):
    s_ = math.sqrt(1 + tn * tn); us = [0, 6 * s_, 3 * s_]; return max(max(us) - min(us), 5)
tz = bis(lambda t: side(t) - 10, 0.01, 10); assert close(tz, 4 / 3); V["p-tilt"] = F(4, 3)
# p-pyramid (1998 HMMT Feb G7): apex distances 1, 4, 7, 8 and integer base sides; only the 4 x 7 base is realised
real = []
for a in range(1, 9):
    for b in range(1, 9):
        for e, aa, rr, ll in itertools.permutations((1, 4, 7, 8)):
            if e * e + rr * rr != a * a + b * b: continue      # EY perpendicular to YR: YE^2 + YR^2 = ER^2
            xx = (e * e - aa * aa + a * a) / (2 * a); yy = (e * e - ll * ll + b * b) / (2 * b); zz = e * e - xx * xx - yy * yy
            if close((xx - a) ** 2 + (yy - b) ** 2 + zz, rr * rr):
                if zz > 1e-12: real.append((min(a, b), max(a, b)))
                else: assert zz < 0   # every other assignment puts the apex at z^2 < 0 (the 1 x 8 base at best z^2 = -49)
assert set(real) == {(4, 7)} and close(12284 / 12544, max(e * e - ((e * e - aa * aa + 16) / 8) ** 2 - ((e * e - ll * ll + 49) / 14) ** 2
    for e, aa, rr, ll in itertools.permutations((1, 4, 7, 8)) if e * e + rr * rr == 65))
V["p-pyramid"] = 28
# p-revolve (2010 AIME I 11): triangle on the axis; V = 343 pi / (12 sqrt10) -> 365
A_, B_, Ap = P(4.5, 6.5), P(9.75, 8.25), P(8, 10)
for Q in (A_, B_): assert close(abs(8 - Q[0]) + Q[1], 10) and close(3 * Q[1] - Q[0], 15)
h_ = abs(Ap[0] - 3 * Ap[1] + 15) / math.sqrt(10); base = nrm(B_ - A_); Fh = foot(Ap, A_, B_)
assert 0 < (Fh - A_) @ (B_ - A_) / (base * base) < 1
assert close(math.pi / 3 * h_ * h_ * base, 343 * math.pi / (12 * math.sqrt(10))); V["p-revolve"] = 365

# ================= G3.12.3 recovering from a stalled approach =================
# e-antipar (2015 AIME II 11): BQ = 4.5 fixes the triangle; BP = 18/5
def model(ac):
    A_, B_, C_ = tri(4, ac, 5); O_, R_ = circ(A_, B_, C_); w = P(-(B_ - O_)[1], (B_ - O_)[0])
    return nrm(meet(O_, w, B_, C_ - B_) - B_), nrm(meet(O_, w, B_, A_ - B_) - B_), (A_, B_, C_)
acs = roots(lambda t: model(t)[0] - 4.5, 3.2, 6.3, 3001)
ok = [t for t in acs if min(ang(*model(t)[2]), ang(model(t)[2][1], model(t)[2][2], model(t)[2][0]), ang(model(t)[2][2], model(t)[2][0], model(t)[2][1])) > 0 and
      max(ang(model(t)[2][1], model(t)[2][0], model(t)[2][2]), ang(model(t)[2][0], model(t)[2][1], model(t)[2][2]), ang(model(t)[2][0], model(t)[2][2], model(t)[2][1])) < 90]
assert len(ok) == 1 and close(model(ok[0])[1], 18 / 5); EX.append(("2015-aime-ii-11", 23))
# e-mixt (2006 HMMT Feb G10): right angle at C; the circle centered (24, 24) of radius 24 touches the circumcircle
C_, A_, B_ = P(0, 0), P(56, 0), P(0, 33); O_, R_ = circ(A_, B_, C_)
assert close(R_, 65 / 2) and close(nrm(P(24, 24) - O_) + 24, R_)
rhos = roots(lambda rho: nrm(P(rho, rho) - O_) + rho - R_, 0.01, 32, 3201); assert len(rhos) == 1 and close(rhos[0], 24)
EX.append(("2006-hmmt-february-geometry-10", 24))
# e-cases (2010 HMMT Feb G9): angle D in {70, 160}. Build the tangential quadrilateral from its angles.
def quad(Aa, Bb, Cc, Dd):
    n = [0, 180 - Bb]; n += [n[-1] + 180 - Cc, n[-1] + 180 - Cc + 180 - Dd]
    N = [P(math.cos(math.radians(t)), math.sin(math.radians(t))) for t in n]
    X = lambda a, b: np.linalg.solve(np.array([a, b]), P(1, 1))
    return X(N[3], N[0]), X(N[0], N[1]), X(N[1], N[2]), X(N[2], N[3])
def case(d):
    A_, B_, C_, D_ = quad(230 - d, 70, 60, d); E_ = meet(C_, -C_, A_, B_ - A_)
    return ang(np.zeros(2), D_, E_), (E_ - A_) @ (B_ - A_) / ((B_ - A_) @ (B_ - A_))
sols = []
for d in np.linspace(50.0001, 179.9999, 26001):
    v, t = case(d)
    if abs(v - 35) < 2e-3 and -1e-6 <= t <= 1 + 1e-6: sols.append(d)
found = sorted({round(d) for d in sols}); assert found == [70, 160], found
for d in (70, 160): assert close(case(d)[0], 35, 1e-7)
assert close(case(70)[1], 0, 1e-7)   # at 70 the point E is A: the kite
assert KEYS["2010-hmmt-february-geometry-9"] in ("70, 160", ["70, 160"])
# c-lost (ours): the case D = B' (the kite) is the one a student loses; it gives 70 degrees
V["c-lost"] = "D"
# c-plain (ours): legs 3, 4: the circle tangent to both legs and internally to the circumcircle has radius 2
O_, R_ = circ(P(0, 0), P(4, 0), P(0, 3)); rp = roots(lambda t: nrm(P(t, t) - O_) + t - R_, 0.01, 2.4, 2401)
assert len(rp) == 1 and close(rp[0], 2) and close(12 * 1 / 6, 2); V["c-plain"] = "B"
# p-square (2005 AIME II 12): BF = 250 + 50 sqrt7 -> 307. E = (500 - BF, 0), F = (900 - BF, 0), O = (450, 450).
m_, n_ = sp.symbols("m n"); so = sp.solve([m_ + n_ - 400, m_ * n_ - 22500], [m_, n_])
assert any(sp.simplify(450 - s[1] - (250 + 50 * sqrt(7))) == 0 for s in so)   # m = GE, n = GF from the foot G = (450, 0)
g_ = lambda b: math.degrees(math.acos(((P(500 - b, 0) - P(450, 450)) @ (P(900 - b, 0) - P(450, 450))) / nrm(P(500 - b, 0) - P(450, 450)) / nrm(P(900 - b, 0) - P(450, 450)))) - 45
rs = roots(g_, 0.001, 499.999, 50001); assert len(rs) == 2 and any(close(t, 250 + 50 * math.sqrt(7), 1e-6) for t in rs)
assert [t for t in rs if 500 - t < t] and all(close(t, 250 + 50 * math.sqrt(7), 1e-6) for t in rs if 500 - t < t)
V["p-square"] = 307
# p-pent (2020 AIME II 13): tangent lengths 3, 2, 4, 2, 4; r = 4; area 60
tl = [3, 2, 4, 2, 4]; assert [tl[i] + tl[(i + 1) % 5] for i in range(5)] == [5, 6, 6, 6, 7]
rr = bis(lambda r: sum(math.atan(t / r) for t in tl) - math.pi, 0.1, 100); assert close(rr, 4) and close(rr * 15, 60)
V["p-pent"] = 60
# p-isoc (2013 AIME II 13): w^2 = 7, h^2 = 9 (half-base w, height h), area 3 sqrt7 -> 10
def iso(x):
    h, w = x; A_, B_, C_ = P(-w, 0), P(w, 0), P(0, h); D_ = B_ + (C_ - B_) / 4; E_ = (A_ + D_) / 2
    return [nrm(C_ - E_) - math.sqrt(7), nrm(B_ - E_) - 3]
sols = {tuple(np.round(s, 7)) for s in (newton(iso, (h0, w0)) for h0 in np.linspace(0.3, 6, 12) for w0 in np.linspace(0.3, 6, 12)) if s is not None and s[0] > 0 and s[1] > 0}
assert len(sols) == 1; h, w = sols.pop(); assert close(h * h, 9, 1e-6) and close(w * w, 7, 1e-6) and close(h * w, 3 * math.sqrt(7), 1e-6)
V["p-isoc"] = 10
# p-incenter (2022 CMIMC Div 1 #7): BC^2 = 272/3, acute
a, b, c = sp.symbols("a b c", positive=True); s2 = (a + b + c) / 2
so = sp.solve([b + c - F(3, 2) * a, b * c * (1 - (a / (b + c)) ** 2) - 25, a * c * (s2 - b) / s2 + a * b * (s2 - c) / s2 - 64], [a, b, c], dict=True)
vals = set()
for s in so:
    av, bv, cv = (float(s[k]) for k in (a, b, c)); A_, B_, C_ = tri(av, bv, cv); I_ = inc(A_, B_, C_)
    assert close(nrm(A_ - I_), 3) and close(nrm(B_ - I_) ** 2 + nrm(C_ - I_) ** 2, 64)
    assert max(ang(B_, A_, C_), ang(A_, B_, C_), ang(A_, C_, B_)) < 90; vals.add(sp.nsimplify(s[a] ** 2))
assert vals == {F(272, 3)}; V["p-incenter"] = F(272, 3)
# p-equi (2018 CMIMC G7): BX/XC = 8/13 for the configuration with X on both segments
R6 = 6.0; tb, tc = 2 * math.asin(10 / 12), 2 * math.asin(11 / 12); ratios = set()
for sb, sc in itertools.product((1, -1), (1, -1)):
    A_ = R6 * P(0, 1); B_ = R6 * P(math.sin(sb * tb), math.cos(sb * tb)); C_ = R6 * P(math.sin(sc * tc), math.cos(sc * tc))
    D_ = R6 * P(math.sin(2 * math.pi / 3), math.cos(2 * math.pi / 3)); E_ = R6 * P(-math.sin(2 * math.pi / 3), math.cos(2 * math.pi / 3))
    t = np.linalg.solve(np.array([E_ - D_, -(C_ - B_)]).T, B_ - D_)
    if 0 <= t[0] <= 1 and 0 <= t[1] <= 1: ratios.add(round(t[1] / (1 - t[1]), 9))
assert ratios == {round(8 / 13, 9)}; V["p-equi"] = F(8, 13)
# p-trap (2021 AIME I 9): sqrt2 K = 567
def trap(x):
    a_, c_ = x; A_, B_, C_, D_ = P(-a_, 0), P(a_, 0), P(c_, -18), P(-c_, -18)
    dl = lambda X, Q, R: abs(cr(R - Q, X - Q)) / nrm(R - Q); return [dl(A_, B_, C_) - 15, dl(A_, B_, D_) - 10]
sols = {tuple(np.round(s, 7)) for s in (newton(trap, (a0, c0)) for a0 in np.linspace(0.5, 40, 15) for c0 in np.linspace(1, 60, 15)) if s is not None and 0 < s[0] < s[1]}
assert len(sols) == 1; a_, c_ = sols.pop(); assert close(math.sqrt(2) * (a_ + c_) * 18, 567, 1e-5); V["p-trap"] = 567

# ================= G3.12.4 timed mixed practice and validation =================
def bisector_max(ab, ac):
    best, m = 0, None
    for bd in range(1, ab + ac):
        if (bd * ac) % ab: continue
        cd = bd * ac // ab; bc = bd + cd
        if not (bc < ab + ac and ab < bc + ac and ac < bc + ab): continue
        ae, af = ab - Fr(bd * bd, ab), ac - Fr(cd * cd, ac)
        if ae.denominator == 1 and af.denominator == 1 and ae > 0 and af > 0 and bc > best: best = bc
    return best
# e-log (2026 AIME II 10): greatest BC = 340; the next multiple, 425, is degenerate (c-valid)
assert bisector_max(200, 225) == 340; EX.append(("2026-aime-ii-10", 340))
assert 85 * 5 == 200 + 225 and 200 - 8 * 25 == 0; V["c-valid"] = "B"; assert [m for m in range(1, 9) if 200 - 8*m*m > 0 and 225 - 9*m*m > 0 and 25 < 85*m < 425] == [1, 2, 3, 4]
# c-score (ours): a point needs a right answer and a recorded check: 5 of the 7 right answers
V["c-score"] = "C"
# p-quad (2000 AIME II 10): r^2 = 647
rq = bis(lambda r: sum(math.atan(t / r) for t in (19, 26, 37, 23)) - math.pi, 1, 200); assert close(rq * rq, 647, 1e-6)
V["p-quad"] = 647
# p-tangent (2009 AIME I 12): perimeter / AB = 8/3 -> 11
A_, B_, C_ = P(12, 0), P(0, 35), P(0, 0); D_ = foot(C_, A_, B_); rho = nrm(C_ - D_) / 2
ad, bd = nrm(A_ - D_), nrm(B_ - D_); t = rho * rho * (ad + bd) / (ad * bd - rho * rho)
# the triangle with tangent lengths ad, bd, t has inradius rho (Heron): the circle is its incircle
s_ = ad + bd + t; assert close(math.sqrt(s_ * ad * bd * t), rho * s_)
assert Fr(2 * s_ / 37).limit_denominator(100) == Fr(8, 3) and close(2 * s_ / 37, 8 / 3); V["p-tangent"] = 11
# p-rhombus (2023 AIME I 8): r = 25/2, perimeter 125
r = 12.5; best = min((abs(nrm(np.linalg.solve(np.array([P(0, -1), P(math.cos(math.radians(-270 + th)), math.sin(math.radians(-270 + th)))]), P(r - 5, r - 9))) - r), th)
           for th in np.linspace(1, 89.9999, 200000))
th = best[1]; assert best[0] < 1e-3; side = 2 * r / math.sin(math.radians(th)); assert close(4 * side, 125, 1e-2)
assert close(math.sin(math.radians(th)), 4 / 5, 1e-4); V["p-rhombus"] = 125
# p-diagonals (2021 AIME II 12): tan = 4K/|a^2 - b^2 + c^2 - d^2| = 40/7 -> 47; a quadrilateral realising it:
def qd(x):
    al, be = x   # A at origin, B = (5, 0); angles at A and B
    A_, B_ = P(0, 0), P(5, 0); D_ = 7 * P(math.cos(al), math.sin(al)); C_ = B_ + 6 * P(-math.cos(be), math.sin(be))
    return [nrm(C_ - D_) - 9, area(A_, B_, C_, D_) - 30]
qs = [s for s in (newton(qd, (a0, b0)) for a0 in np.linspace(0.2, 3, 10) for b0 in np.linspace(0.2, 3, 10)) if s is not None]
tans = set()
for al, be in qs:
    A_, B_ = P(0, 0), P(5, 0); D_ = 7 * P(math.cos(al), math.sin(al)); C_ = B_ + 6 * P(-math.cos(be), math.sin(be))
    if not all(cr(Q[1] - Q[0], Q[2] - Q[1]) > 0 for Q in ((A_, B_, C_), (B_, C_, D_), (C_, D_, A_), (D_, A_, B_))): continue
    u, v = C_ - A_, D_ - B_; tans.add(round(abs(cr(u, v) / (u @ v)), 9))
assert tans == {round(40 / 7, 9)}; V["p-diagonals"] = 47
# p-twin (2007 AIME I 9): radius 680/57 -> 737
def tw(rho):
    O1 = P((480 + 4 * rho) / 16, rho); O2 = P(rho, (480 + 18 * rho) / 30)
    return nrm(O1 - O2) - 2 * rho
rho = bis(tw, 0.1, 100); assert close(rho, 680 / 57)
O1 = P((480 + 4 * rho) / 16, rho); assert close((16 * O1[0] + 30 * O1[1] - 480) / 34, rho); V["p-twin"] = 737
# p-kite (2003 AIME II 11): area CDM = 527 sqrt11 / 40 -> 578
A_, B_, C_ = P(7, 0), P(0, 24), P(0, 0); M_ = (A_ + B_) / 2; u = (B_ - A_) / 25; w = P(-u[1], u[0]); hh = math.sqrt(225 - 12.5 ** 2)
D_ = [M_ + s * hh * w for s in (1, -1) if np.sign(cr(u, M_ + s * hh * w - A_)) == np.sign(cr(u, C_ - A_))][0]
assert close(nrm(A_ - D_), 15) and close(area(C_, D_, M_), 527 * math.sqrt(11) / 40); V["p-kite"] = 578
# p-arbelos (2014 AIME II 8): 3r = sqrt240 - 14 -> 254
re_ = bis(lambda r: nrm(P(math.sqrt((2 - r) ** 2 - r * r), r) - P(-2 + 3 * r, 0)) - 4 * r, 0.01, 0.6)
assert close(3 * re_, math.sqrt(240) - 14); V["p-arbelos"] = 254
# p-fourcircles (2004 AIME II 12): r = (-60 + 48 sqrt3)/23 -> 134, and the circle lies inside the trapezoid
hT = math.sqrt(24); rf = bis(lambda r: math.hypot(2, math.sqrt((3 + r) ** 2 - 9) - hT) - (2 + r), 0.01, 2)
assert close(rf, (-60 + 48 * math.sqrt(3)) / 23); yc = math.sqrt((3 + rf) ** 2 - 9); assert rf < yc < hT - rf
V["p-fourcircles"] = 134
# p-revisit (ours): AB = 196, AC = 252 -> 224
assert bisector_max(196, 252) == 224; V["p-revisit"] = 224

# ================= Review =================
# r-ahsme99 (1999 AHSME 29): R = 3r, five spheres of radius r: 5/27, closest to 0.2
Rt = 3.0; rr = 1.0; assert close(5 * rr ** 3 / Rt ** 3, 5 / 27); V["r-ahsme99"] = "C"
assert min((abs(5 / 27 - c), k) for k, c in zip("ABCDE", (0, .1, .2, .3, .4)))[1] == "C"
# r-aime26 (2026 AIME I 3): (158^2 - 42^2)/200^2 = 29/50 -> 79
assert Fr(158 ** 2 - 42 ** 2, 200 ** 2) == Fr(29, 50); V["r-aime26"] = 79
# r-smt11 (2011 SMT Geometry 8): pi/6
Bp, Dp, Gp = P(1, 0, 1), P(0, 1, 1), P(1, 1, 0); n_ = np.cross(Dp - Bp, Gp - Bp); n_ /= nrm(n_)
dd = abs((P(.5, .5, .5) - Bp) @ n_); assert close(math.pi * (0.25 - dd * dd), math.pi / 6); V["r-smt11"] = sp.pi / 6
# the circle is the incircle of BDG: its radius is the inradius of an equilateral triangle of side sqrt2
assert close(math.sqrt(0.25 - dd * dd), math.sqrt(2) / (2 * math.sqrt(3)))
# r-bmt25 (2025 BMT Geometry 9): AK^2 = 6400/319
A_, B_, C_ = tri(6, 5, 4); E_, F_ = (A_ + B_) / 2, (A_ + C_) / 2; Pf = P(A_[0], 0); H_ = (A_ + Pf) / 2
O1, _ = circ(H_, E_, B_); O2, _ = circ(H_, F_, C_); u = (O2 - O1) / nrm(O2 - O1); K_ = O1 + 2 * ((H_ - O1) @ u) * u - (H_ - O1)
assert close(nrm(A_ - K_) ** 2, 6400 / 319); V["r-bmt25"] = F(6400, 319)
# r-hmmt05 (2005 HMMT Feb G5): 2/3
s_ = bis(lambda s: 2 * (s / 2) ** 2 + (1 + s) ** 2 - 3, 0.01, 1); assert close(s_, 2 / 3); V["r-hmmt05"] = F(2, 3)
# r-aime15 (2015 AIME II 7): beta = 36/125 -> 161, from the rectangle's area at two widths
A_, B_, C_ = tri(25, 17, 12); hA = A_[1]; Ar = lambda w: w * hA * (1 - w / 25)
al_, be_ = np.linalg.solve(np.array([[5, -25], [10, -100]]), np.array([Ar(5), Ar(10)]))
assert close(be_, 36 / 125); V["r-aime15"] = 161
# r-cmimc18 (2018 CMIMC G5): |z| = sqrt3/3
def cm(x):
    a, h = x; XT0 = math.sqrt(2 * a * a + h * h); XT1 = math.sqrt(a * a + (a - 1) ** 2); XT2 = math.sqrt(2) * abs(a)
    return [XT0 - h * XT1, h * XT1 - math.sqrt(2 * h * h + 1) * XT2]
hs = {round(abs(s[1]), 8) for s in (newton(cm, (a0, h0)) for a0 in np.linspace(-3, 3, 13) for h0 in np.linspace(0.05, 5, 13)) if s is not None and abs(s[1]) > 1e-6}
assert hs == {round(1 / math.sqrt(3), 8)}; V["r-cmimc18"] = sqrt(3) / 3
# r-smt18 (2018 SMT Geometry 10): PQ = 8 sqrt6 / 9
A_, B_, C_ = tri(15, 14, 13); I_ = inc(A_, B_, C_); ri = I_[1]; assert close(ri, 4)
u = (I_ - C_) / nrm(I_ - C_); tw_ = bis(lambda t: (C_ + t * u)[1] - abs(I_[0] - (C_ + t * u)[0]), 0.01, nrm(I_ - C_) - 1e-9)
W_ = C_ + tw_ * u; rho = W_[1]; assert close(rho, 8 / 3)
dv = W_ - I_; dl = nrm(dv); aa = (ri * ri - rho * rho + dl * dl) / (2 * dl); hh = math.sqrt(ri * ri - aa * aa)
for sg in (1, -1):   # two meeting points, mirror images in line CI; both give the same length
    Q_ = I_ + aa * dv / dl + sg * hh * P(-dv[1], dv[0]) / dl; Pq = second(W_, rho, Q_, Q_ - C_)
    assert close(nrm(Pq - Q_), 8 * math.sqrt(6) / 9)
V["r-smt18"] = 8 * sqrt(6) / 9
# r-aime22 (2022 AIME I 8): sqrt351 - sqrt27 -> 378
R = 18.0; verts = [R * P(math.cos(t), math.sin(t)) for t in (math.pi / 2, math.pi / 2 + 2 * math.pi / 3, math.pi / 2 + 4 * math.pi / 3)]
cs = [(-(R / 3) * Vv / nrm(Vv), 2 * R / 3) for Vv in verts]
for (cc, rho), Vv in zip(cs, verts):   # tangent to both sides at the vertex and internally to the circle
    o = [Q for Q in verts if Q is not Vv]; assert all(close(nrm(cc - foot(cc, Vv, Q)), rho) for Q in o) and close(nrm(cc) + rho, R)
pts = []
for (c1, r1), (c2, r2) in itertools.combinations(cs, 2):
    dv = c2 - c1; dl = nrm(dv); aa = (r1 * r1 - r2 * r2 + dl * dl) / (2 * dl); hh = math.sqrt(r1 * r1 - aa * aa); m = c1 + aa * dv / dl
    w = P(-dv[1], dv[0]) / dl; pts += [m + hh * w, m - hh * w]
small = sorted(pts, key=nrm)[:3]; assert close(nrm(small[0] - small[1]), math.sqrt(351) - math.sqrt(27)); V["r-aime22"] = 378
# r-aime25 (2025 AIME II 5): arcs DE = 72, HJ = 24, FG = 72 -> 336
Bv, Av = P(math.sin(math.radians(36)), 0), P(0, 0); Cv = math.sin(math.radians(60)) * P(math.cos(math.radians(84)), math.sin(math.radians(84)))
D_, E_, F_ = (Bv + Cv) / 2, (Av + Cv) / 2, (Av + Bv) / 2; N_, rn = circ(D_, E_, F_)
G_ = second(N_, rn, D_, Bv - D_); H_ = second(N_, rn, E_, Av - E_); J_ = second(N_, rn, F_, Av - F_)
arc = lambda X, Y: math.degrees(math.acos(np.clip((X - N_) @ (Y - N_) / rn / rn, -1, 1)))
assert close(arc(D_, E_), 72, 1e-7) and close(arc(H_, J_), 24, 1e-7) and close(arc(F_, G_), 72, 1e-7)
assert close(arc(G_, D_), 48, 1e-7) and close(arc(E_, H_), 96, 1e-7) and close(arc(J_, F_), 48, 1e-7)
V["r-aime25"] = 336
# r-aime03 (2003 AIME I 10): angle CMB = 83
Cv, Av = P(0, 0), P(1, 0); Bv = P(math.cos(math.radians(106)), math.sin(math.radians(106)))
M_ = meet(Cv, P(math.cos(math.radians(23)), math.sin(math.radians(23))), Av, P(-math.cos(math.radians(7)), math.sin(math.radians(7))))
assert close(ang(Cv, M_, Bv), 83, 1e-7); V["r-aime03"] = 83
# r-aime01 (2001 AIME II 13): CD = 64/5 -> 69; the numeric root CD = 4 has C on BD
def qa(x):
    be, g = x; B_, D_ = P(0, 0), P(10, 0); A_ = 8 * P(math.cos(be), math.sin(be)); C_ = 6 * P(math.cos(g), math.sin(g))
    return [ang(B_, A_, D_) - ang(A_, D_, C_), ang(A_, B_, D_) - ang(B_, C_, D_)]
cds = set()
for b0, g0 in itertools.product(np.linspace(0.1, 3.0, 12), np.linspace(-3.0, -0.1, 12)):
    s = newton(qa, (b0, g0))
    if s is None: continue
    C_ = 6 * P(math.cos(s[1]), math.sin(s[1])); cds.add((round(nrm(C_ - P(10, 0)), 7), abs(C_[1]) < 1e-6))
proper = {cd for cd, onBD in cds if not onBD}; assert proper == {round(64 / 5, 7)}, cds; V["r-aime01"] = 69
# r-aime13 (2013 AIME I 12): area (9 + 5 sqrt3)/4 -> 21, with F on RP (E on RP puts F outside)
Q_ = P(0, 0); u, v = P(1, 0), P(0.5, math.sqrt(3) / 2); B_, A_, C_, D_ = u, 2 * u, v, 2 * v; cen = (A_ + D_) / 2; E_, F_ = 2 * cen - B_, 2 * cen - C_
wd = P(math.cos(math.radians(105)), math.sin(math.radians(105))); good = []
def inside(X, T):
    s = [cr(T[(i + 1) % 3] - T[i], X - T[i]) for i in range(3)]; return all(t >= -1e-9 for t in s) or all(t <= 1e-9 for t in s)
for Vx in (E_, F_):
    Pp = Vx - Vx[1] / wd[1] * wd; Rr = np.linalg.solve(np.array([v, -wd]).T, Pp)[0] * v
    if all(inside(X, (Q_, Pp, Rr)) for X in (A_, B_, C_, D_, E_, F_)): good.append(area(Q_, Pp, Rr))
assert len(good) == 1 and close(good[0], (9 + 5 * math.sqrt(3)) / 4); V["r-aime13"] = 21
# r-aime08 (2008 AIME I 10): AD = 20 sqrt7 is forced; EF = 25 sqrt7 -> 32
Lmax = math.sqrt(2800); assert close(Lmax, 20 * math.sqrt(7))
for L_ in np.linspace(1, 120, 2000):   # the diagonal condition L^2 - L l + l^2 = 2100 with 0 < l < L needs L <= 20 sqrt7
    disc = L_ * L_ - 4 * (L_ * L_ - 2100)
    if disc >= 0 and any(0 < l < L_ for l in ((L_ + math.sqrt(disc)) / 2, (L_ - math.sqrt(disc)) / 2)): assert L_ <= Lmax + 1e-9
L_ = Lmax; l_ = L_ / 2; Ff = P(L_ - l_ / 2, 0); xE = (L_ * L_ + 700 - 6300) / (2 * L_); assert close(700 - xE * xE, 0, 1e-7)
assert close(abs(xE - Ff[0]), 25 * math.sqrt(7)); V["r-aime08"] = 32

# ================= Challenge =================
# h-bmt14 (2014 BMT Geometry 4): order 4, 3, 5 gives 9 + 2 sqrt6 + 4 sqrt3; a search over placements finds nothing shorter
rad = [3, 4, 5]; lim = [3, 2, 1]
def length(order, ps):
    z = {}; a, b, c = order
    def gap(i, j):
        d2 = (rad[i] + rad[j]) ** 2 - float(np.sum((ps[i] - ps[j]) ** 2)); return math.sqrt(d2) if d2 > 0 else 0
    z[a] = rad[a]; z[b] = max(rad[b], z[a] + gap(a, b)); z[c] = max(rad[c], z[a] + gap(a, c), z[b] + gap(b, c))
    return max(z[i] + rad[i] for i in range(3))
target = 9 + 2 * math.sqrt(6) + 4 * math.sqrt(3)
assert close(length((1, 0, 2), [P(-3, 0), P(2, 0), P(1, 0)]), target)
random.seed(3); best = 1e9
for order in itertools.permutations(range(3)):
    for _ in range(150):
        th = [random.uniform(0, 2 * math.pi) for _ in range(3)]; pos = lambda t: [lim[i] * P(math.cos(t[i]), math.sin(t[i])) for i in range(3)]
        Lc, step = length(order, pos(th)), 0.4
        while step > 1e-7:
            imp = False
            for k in range(3):
                for sg in (step, -step):
                    t2 = th[:]; t2[k] += sg; L2 = length(order, pos(t2))
                    if L2 < Lc - 1e-12: Lc, th, imp = L2, t2, True
            if not imp: step /= 2
        best = min(best, Lc)
assert close(best, target, 1e-6); V["h-bmt14"] = 9 + 2 * sqrt(6) + 4 * sqrt(3)
# (an off-wall sphere only lengthens the gaps, so the wall positions above cover the minimum)
# h-hmmt17 (2017 HMMT Feb G7): circumradius of AQR = sqrt170
def hm(d, sd, sg):
    yc = -d + sd * 7; q2 = 100 - yc * yc
    if q2 < 0: return None
    W_ = P(sg * math.sqrt(q2), yc); Q_ = P(W_[0], -d); hw = math.sqrt(289 - d * d); A_, B_ = P(-hw, -d), P(hw, -d); Pt = W_ / nrm(W_) * 17
    return W_, Q_, A_, B_, Pt
found = set()
for sd, sg in itertools.product((1, -1), (1, -1)):
    def fq(d):
        m = hm(d, sd, sg)
        if m is None: return float("nan")
        return nrm(m[2] - m[1]) / nrm(m[3] - m[1]) - 3
    ds = [d for d in np.linspace(-16.99, 16.99, 20001)]
    vals = [fq(d) for d in ds]
    for i in range(len(ds) - 1):
        if vals[i] == vals[i] and vals[i + 1] == vals[i + 1] and vals[i] * vals[i + 1] < 0:
            d = bis(fq, ds[i], ds[i + 1]); W_, Q_, A_, B_, Pt = hm(d, sd, sg)
            if not (A_[0] < Q_[0] < B_[0]): continue
            Rq = second(np.zeros(2), 17, Pt, Q_ - Pt); found.add(round(circ(A_, Q_, Rq)[1], 8))
assert found == {round(math.sqrt(170), 8)}; V["h-hmmt17"] = sqrt(170)
# h-bmt24 (2024 BMT Geometry 10): area AEF = 343 sqrt2 / 16; every triangle meeting the data gives it
def bm(Bd, Cd):
    def rot(v, t): return P(v[0] * math.cos(t) - v[1] * math.sin(t), v[0] * math.sin(t) + v[1] * math.cos(t))
    nD = P(0, -1); nE, nF = rot(nD, math.pi - Cd), rot(nD, -(math.pi - Bd)); X = lambda a, b: np.linalg.solve(np.array([a, b]), P(1, 1))
    B_, C_, A_ = X(nD, nF), X(nD, nE), X(nE, nF); E_, F_, D_ = nE, nF, nD
    Pp = meet(E_, F_ - E_, B_, C_ - B_); Qp = meet(E_, F_ - E_, A_, D_ - A_); Oa, ra = circ(A_, E_, F_); Rp = second(Oa, ra, A_, Pp - A_)
    return nrm(Qp - E_), nrm(Qp - F_), nrm(Qp - Rp), area(A_, E_, F_)
def bf2(x):
    qe, qf, qr, _ = bm(math.radians(x[0]), math.radians(x[1])); return [qf / qe - 4 / 3, qr / qe - 8 / 3]
areas = set()
for Bd in np.linspace(10, 160, 16):
    for Cd in np.linspace(10, 160, 16):
        if Bd + Cd >= 175 or abs(Bd - Cd) < 1: continue
        try: s = newton(bf2, (Bd, Cd), it=40, h=1e-6)
        except Exception: s = None
        if s is None or not (0 < s[0] and 0 < s[1] and s[0] + s[1] < 180): continue
        qe, qf, qr, ar = bm(math.radians(s[0]), math.radians(s[1])); k = 3 / qe; areas.add(round(ar * k * k, 7))
assert areas == {round(343 * math.sqrt(2) / 16, 7)}, areas; V["h-bmt24"] = 343 * sqrt(2) / 16
# h-conic (2020 CMIMC G8): e = (2 + sqrt13)/9; the other root of 81e^4 - 34e^2 + 1 = 0 has y0^2 < 0
e = sp.symbols("e", positive=True); assert set(sp.solve(81 * e ** 4 - 34 * e ** 2 + 1, e)) == {(2 + sqrt(13)) / 9, (sqrt(13) - 2) / 9}
for ev, good_ in (((2 + math.sqrt(13)) / 9, True), ((math.sqrt(13) - 2) / 9, False)):
    c_ = ev; b2_ = 1 - c_ * c_; x0 = -1 / (3 * c_); y02 = 8 * c_ * (x0 + c_)   # a = 1, F1 = (-c, 0), F2 = (c, 0)
    assert (y02 > 0) == good_
    if good_:
        assert close(x0 ** 2 + y02 / b2_, 1)                         # (x0, y0) is on both curves
        assert close(1 / x0, -3 * c_)                                # the pole of the chord x = x0 is on x = 1/x0
V["h-conic"] = (2 + sqrt(13)) / 9
# h-hmmt11 (2011 HMMT Feb, twin pair): BD = 4 cos(A/2) with A <= 60: minimum 2 sqrt3
best = 1e9
for Rr in np.linspace(1.0001, 30, 30000):
    th = 2 * math.asin(1 / Rr); C_ = P(0, -Rr); B_ = Rr * P(math.sin(th), -math.cos(th)); D_ = Rr * P(-math.sin(th), -math.cos(th))
    y = (16 - 2 * Rr * Rr) / (2 * Rr); x2_ = Rr * Rr - y * y
    if x2_ < 0 or y <= -Rr * math.cos(th): continue
    A_ = P(math.sqrt(x2_), y); I_ = inc(A_, B_, D_); assert close(nrm(A_ - I_), 2, 1e-6)
    best = min(best, nrm(B_ - D_))
assert close(best, 2 * math.sqrt(3), 1e-3) and best >= 2 * math.sqrt(3) - 1e-9; V["h-hmmt11"] = 2 * sqrt(3)
# h-hmmt23 (2023 HMMT Feb G8): BC = sqrt111, the only root with angle A obtuse
def h23(t):
    A_, B_, C_ = P(0, 0), P(5, 0), 7 * P(math.cos(t), math.sin(t)); D_, E_ = B_ + (C_ - B_) / 3, B_ + 2 * (C_ - B_) / 3
    return ang(B_, A_, C_) + ang(D_, A_, E_) - 180
ts = roots(h23, math.pi / 2 + 1e-6, math.pi - 1e-6, 20001); assert len(ts) == 1
assert close(nrm(P(5, 0) - 7 * P(math.cos(ts[0]), math.sin(ts[0]))), math.sqrt(111)); V["h-hmmt23"] = sqrt(111)
# h-hmmt25 (2025 HMMT Feb G10): distance sqrt(95/24), by the derivation and by a box-and-plane model
dx2, dy2, dz2 = sp.symbols("dx2 dy2 dz2"); so = sp.solve([dy2 + dz2 - 25, dz2 + dx2 - 36, dx2 + dy2 - 49], [dx2, dy2, dz2])
assert so == {dx2: 30, dy2: 19, dz2: 6} and 1 / (F(1, 30) + F(1, 19) + F(1, 6)) == F(95, 24)
Sd = [45, 66, 63, 55, 54, 77]; hb = [math.sqrt(600), math.sqrt(1900), math.sqrt(3000)]
VB = np.array([[x, y, z] for x in (-hb[0], hb[0]) for y in (-hb[1], hb[1]) for z in (-hb[2], hb[2])])
EB = [(i, j) for i, j in itertools.combinations(range(8), 2) if np.sum(np.abs(VB[i] - VB[j]) > 1e-9) == 1]
def hexsides(n, d):
    s = VB @ n - d; pts = [VB[i] + (VB[j] - VB[i]) * s[i] / (s[i] - s[j]) for i, j in EB if s[i] * s[j] < 0]
    if len(pts) != 6: return None
    m = np.mean(pts, 0); e1 = (pts[0] - m) / nrm(pts[0] - m); e2 = np.cross(n, e1)
    pts = sorted(pts, key=lambda p: math.atan2((p - m) @ e2, (p - m) @ e1)); return [nrm(pts[k] - pts[(k + 1) % 6]) for k in range(6)]
def hres(x):
    t, p_, d = x; n = P(math.sin(t) * math.cos(p_), math.sin(t) * math.sin(p_), math.cos(t)); Ls = hexsides(n, d)
    if Ls is None: return None
    return min((np.array(Lr[k:] + Lr[:k]) - Sd for k in range(6) for Lr in (Ls, Ls[::-1])), key=np.linalg.norm)
random.seed(2); dists = set()
for _ in range(300):
    x = P(random.uniform(0.1, 1.5), random.uniform(0.1, 1.5), random.uniform(-5, 5))
    for _ in range(40):
        r_ = hres(x)
        if r_ is None: break
        J = np.zeros((6, 3)); bad = False
        for k in range(3):
            dx = np.zeros(3); dx[k] = 1e-7; r2 = hres(x + dx)
            if r2 is None: bad = True; break
            J[:, k] = (r2 - r_) / 1e-7
        if bad: break
        x = x + np.linalg.lstsq(J, -r_, rcond=None)[0]
    r_ = hres(x)
    if r_ is not None and nrm(r_) < 1e-9: dists.add(round(abs(x[2]), 9))
    if len(dists) and _ > 40: break
assert dists == {round(math.sqrt(95 / 24), 9)}, dists; V["h-hmmt25"] = sqrt(F(95, 24))

# ---------- examples against the live keys ----------
pairs = []
for slug, val in [e for e in EX if isinstance(e[1], str)]:
    k = KEYS[slug]; assert (k if isinstance(k, str) else k[0]) == val, f"example {slug}: live key {k} != {val}"
for slug, val in [e for e in EX if not isinstance(e[1], str)]:
    k = KEYS[slug]; k = k if isinstance(k, list) else [k]
    pairs.append((slug, k, num(val)))
res = _same_all([(kk, v) for _, ks, v in pairs for kk in ks]); i = 0
for slug, ks, v in pairs:
    ok = any(res[i:i + len(ks)]); i += len(ks)
    assert ok, f"example {slug}: live key {ks} != verified {v}"

finish("geometry-3/G3.12", V, L)
