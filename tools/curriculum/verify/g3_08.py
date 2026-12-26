"""Geometry III.8. Recompute every value independently: complex arithmetic in sympy, Cartesian checks, and brute force where a
problem quantifies over a set (an expected value, a maximum over a circle, a minimum over a square)."""
import itertools, math, cmath
import numpy as np
import sympy as sp
from sympy import I, Rational as F, sqrt, pi, exp, simplify, nsimplify, re, im, Abs, conjugate, expand, symbols, solve, cos, sin, atan
from common import finish

V, L = {}, {}
def cabs2(z): return simplify(expand(z * conjugate(z)))
def E(t): return exp(I * pi * t / 180)

# ---------- opening and §1 ----------
b, c = symbols("b c")
e, g = -I * b, I * c; assert simplify((g - e) - 2 * I * (b + c) / 2) == 0
V["c-open"] = "B"
assert simplify(2 / (1 + I) - (1 - I)) == 0; V["c-order"] = "B"
V["c-zero"] = "B"
for p0, a3 in ((0.3 + 0.2j, [2 * cmath.exp(1j * t) for t in (0.1, 2.0, 4.4)]), (-1 + 1j, [2 * cmath.exp(1j * t) for t in (1, 3, 5)])):
    S = sum(abs(p0 - a) ** 2 for a in a3)
    assert abs(S - (3 * abs(p0) ** 2 + 12 - 2 * (p0.conjugate() * sum(a3)).real)) < 1e-12
V["c-origin"] = "C"

a, b = 1 + 2 * I, 4 + 3 * I; c = expand(b + I * (b - a)); assert c == 3 + 6 * I
V["p-square"] = sqrt(cabs2(c))

lam = symbols("lam", positive=True)
# 1, omega, lambda equilateral (after dividing by omega): |omega| = 2016 with omega the apex
w = (1 + lam) / 2 + sqrt(3) / 2 * (lam - 1) * I
lv = [s for s in solve(cabs2(w) - 2016**2, lam) if s > 1][0]
assert simplify(lv - (1 + sqrt(16257021)) / 2) == 0 and sp.factorint(16257021) and all(e_ == 1 for e_ in sp.factorint(16257021).values())
V["p-cmimc16"] = sqrt(1 + 16257021 + 2); L["2016-cmimc-algebra-6"] = None

xx = symbols("xx", real=True)
o = 3 + I; assert all(cabs2(z - o) == 10 for z in (0, 6, 2 + 4 * I))
V["p-concyc"] = [s for s in solve(cabs2(xx + 4 * I - o) - 10, xx) if s != 2][0]

# 2014 AIME II 10: n = 3 * 1007^2 from the area of the equilateral triangle with circumradius 2014
n = sp.Rational(3, 4) * 3 * 2014**2 / 3   # area / sqrt(3) = (3 sqrt3 /4) R^2 / sqrt3
n = sp.Rational(3, 4) * 2014**2; assert n == 3 * 1007**2
zz = 2014 * E(17); ws = [s for s in solve(1 / (zz + symbols("w")) - 1 / zz - 1 / symbols("w"), symbols("w"))]
assert len(ws) == 2 and all(abs(complex(sp.N(abs(wv))) - 2014) < 1e-6 for wv in ws)
V["p-aime14ii"] = n % 1000

# 2014 AIME I 7: brute force the maximum of tan^2 over w on the unit circle, z = 10
ang = np.linspace(0, 2 * np.pi, 400001)
q = (np.exp(1j * ang) - 10) / 10; t2 = (q.imag / q.real) ** 2
assert abs(t2.max() - 1 / 99) < 1e-9
V["p-aime14i"] = 1 + 99

# 2023 SMT Algebra 6: the image of the line under z -> 1/z is a circle through 0 of diameter sqrt(5)/3
pts = [1 / complex(t, 2 * t + 3) for t in np.linspace(-200, 200, 4001) if abs(complex(t, 2 * t + 3)) > 0]
cen = complex(-1 / 3, -1 / 6); assert max(abs(abs(z - cen) - math.sqrt(5) / 6) for z in pts) < 1e-9
V["p-smt23"] = pi * (sqrt(5) / 6) ** 2

# 1992 AIME 10: Monte Carlo-free exact area by integration on a fine grid, then the closed form
N = 2000; gx = (np.arange(N) + .5) * 40 / N; X, Y = np.meshgrid(gx, gx)
ok = (X * X + Y * Y >= 40 * X) & (X * X + Y * Y >= 40 * Y)
assert abs(ok.mean() * 1600 - (1200 - 200 * math.pi)) < 0.5
V["p-aime92"] = sp.Integer(round(1200 - 200 * math.pi))

# ---------- §2 ----------
k = symbols("k", real=True)
zx, zy = symbols("zx zy", real=True)
# |25+20i - z| = 5 and |z - (4+k)| = |z - (k+3i)|: tangency gives |73 - 8k| = 50
ks = [F(23, 8), F(123, 8)]
for kv in ks:
    line = (zx - kv - 4) ** 2 + zy**2 - (zx - kv) ** 2 - (zy - 3) ** 2
    sol = solve([line, (zx - 25) ** 2 + (zy - 20) ** 2 - 25], [zx, zy], dict=True)
    assert len(sol) == 1
V["e-aime25"] = sum(ks)
V["c-conj"] = "B"
def chordmeet(a, b, c, d): return (a * b * (c + d) - c * d * (a + b)) / (a * b - c * d)
def linemeet(a, b, c, d):
    t_ = ((c - a).conjugate() * (d - c)).imag / ((b - a).conjugate() * (d - c)).imag
    return a + t_ * (b - a)
for ts in ((0.2, 1.9, 3.5, 5.0), (0.7, 2.2, 4.1, 5.9)):
    a_, b_, c_, d_ = (cmath.exp(1j * t_) for t_ in ts)
    assert abs(chordmeet(a_, c_, b_, d_) - linemeet(a_, c_, b_, d_)) < 1e-12
# ab = cd makes the formula's denominator vanish: the chords are parallel
a_, b_ = cmath.exp(0.4j), cmath.exp(2.0j); c_ = cmath.exp(0.9j); d_ = a_ * b_ / c_
assert abs(((a_ - b_) / (c_ - d_)).imag) < 1e-12
V["c-par"] = "D"
# 2017 AIME I 10: the circumcenter of z1, z2, z3
z1, z2, z3 = 18 + 83 * I, 18 + 39 * I, 78 + 99 * I
cx, cy = symbols("cx cy", real=True); C0 = cx + I * cy
cs = solve([cabs2(z1 - C0) - cabs2(z2 - C0), cabs2(z1 - C0) - cabs2(z3 - C0)], [cx, cy], dict=True)[0]
Rr = sqrt(cabs2(z1 - (cs[cx] + I * cs[cy])))
top = cs[cx] + I * (cs[cy] + Rr)
expr = (z3 - z1) / (z2 - z1) * (top - z2) / (top - z3)
assert abs(complex(sp.N(expr)).imag) < 1e-12
V["e-aime17"] = cs[cx]
# p-meet: lines AB and CD by Cartesian coordinates
A_, B_, C_, D_ = (F(3, 5), F(4, 5)), (-F(3, 5), F(4, 5)), (1, 0), (-F(4, 5), -F(3, 5))
s_ = symbols("s_"); px = C_[0] + s_ * (D_[0] - C_[0]); py = C_[1] + s_ * (D_[1] - C_[1])
V["p-meet"] = px.subs(s_, solve(py - F(4, 5), s_)[0])
# p-tan: tangents at 1 and 3/5 + 4/5 i
t = symbols("t", real=True); T = 1 + I * t
assert simplify(re(conjugate(T - (F(3, 5) + F(4, 5) * I)) * (F(3, 5) + F(4, 5) * I))) != 0
tv = solve(re(conjugate(T - (F(3, 5) + F(4, 5) * I)) * (F(3, 5) + F(4, 5) * I)), t)[0]
V["p-tan"] = Abs(tv)

# ---------- §3 ----------
V["c-off"] = "A"
_a, _b = cmath.exp(0.7j), cmath.exp(2.9j); _z = -_a; assert abs((_z + _a + _b - _a * _b * _z.conjugate()) / 2 - _b) < 1e-12
# 2016 CMIMC Geometry 6: numerical parallelogram with the orthocenter construction
Rr = F(821, 2); ang_a = sp.atan2(350, sp.sqrt(Rr**2 - 350**2))
av, cv = sp.sqrt(Rr**2 - 350**2) + 350 * I, -sp.sqrt(Rr**2 - 350**2) + 350 * I
for beta in (-80, -95, -70):
    bv = Rr * E(beta); pv = av + bv + cv; dv = av + cv - bv
    assert abs(sp.N(sqrt(cabs2(pv - bv)) - 700)) < 1e-9 and abs(sp.N(sqrt(cabs2(pv - dv)) - 821)) < 1e-9
V["e-cmimc16"] = sqrt(cabs2(av - cv)); assert V["e-cmimc16"] == 429
# 2019 PUMaC A2: coordinates with F at the origin
tt = sqrt(F(4, 3)); BF = sqrt(F(8, 3)); FC = 5 * tt**2 / BF
Ap, Bp, Cp, Dp, Hp = sp.Matrix([0, 5 * tt]), sp.Matrix([-BF, 0]), sp.Matrix([FC, 0]), sp.Matrix([0, -tt]), sp.Matrix([0, tt])
assert simplify((Hp - Bp).dot(Cp - Ap)) == 0 and simplify((Ap - Bp).dot(Ap - Bp)) == 36 and simplify((Dp - Bp).dot(Dp - Bp)) == 4
ox, oy = symbols("ox oy"); Oc = sp.Matrix([ox, oy])
so = solve([(Oc - Ap).dot(Oc - Ap) - (Oc - Bp).dot(Oc - Bp), (Oc - Ap).dot(Oc - Ap) - (Oc - Cp).dot(Oc - Cp)], [ox, oy], dict=True)[0]
R2 = simplify((Oc - Ap).subs(so).dot((Oc - Ap).subs(so))); assert R2 == F(27, 2)
assert simplify((Oc - Dp).subs(so).dot((Oc - Dp).subs(so)) - R2) == 0
V["e-pumac19"] = 27 + 2
pp = F(1, 3); assert simplify(1 + I - 1 * I * conjugate(pp) - (1 + F(2, 3) * I)) == 0
V["e-off"] = None
av, bv, cv = 5 * I, -5, 4 - 3 * I; h = av + bv + cv
assert simplify(re(conjugate(h - av) * (cv - bv))) == 0
V["p-nine"] = sqrt(cabs2(h / 2))
av, bv, cv = 3 + 4 * I, -5, -5 * I; dv = sp.nsimplify(sp.simplify(5 * (-(bv / 5) * (cv / 5) / (av / 5)))); assert expand(dv) == -4 - 3 * I
assert cabs2(dv) == 25 and simplify(re(conjugate(dv - av) * (cv - bv))) == 0
V["p-second"] = sqrt(cabs2(av - dv))
# 2021 CHMMC 15: numerical construction, AB < AC
al = math.pi - math.asin(11 / 32); a_, b_, c_ = cmath.exp(1j * al), cmath.exp(-1j * 5 * math.pi / 6), cmath.exp(-1j * math.pi / 6)
h_ = a_ + b_ + c_; Bang = cmath.phase((a_ - b_) / (c_ - b_)); Cang = cmath.phase((b_ - c_) / (a_ - c_))
assert abs(a_ - b_) < abs(a_ - c_) and abs(math.cos(abs(Bang) - abs(Cang)) - 11 / 32) < 1e-12
cen = (b_ + c_) / 2 + (b_ - c_) * 1j * 0; # circle B, H, O, C: check concyclic by cross ratio
cr = (h_ - b_) / (0 - b_) * (0 - c_) / (h_ - c_); assert abs(cr.imag) < 1e-12
s_v = -0.5 / h_.imag if False else (-0.5) / h_.imag; Tn = s_v * h_; assert abs(Tn.imag + 0.5) < 1e-12
assert abs(abs(Tn) - 4 * math.sqrt(21) / 21) < 1e-12
V["p-chmmc21"] = 4 + 21 + 21
# 2015 PUMaC A6: tan A, B, C = 3, 1, 2 in the unit circle
A0, B0, C0_ = math.atan(3), math.pi / 4, math.atan(2)
a_, b_, c_ = cmath.exp(1j * math.pi / 2), cmath.exp(1j * (math.pi / 2 + 2 * C0_)), cmath.exp(1j * (math.pi / 2 - 2 * B0))
h_ = a_ + b_ + c_; u = (c_ - b_) / abs(c_ - b_); D_ = b_ + u * ((a_ - b_) * u.conjugate()).real
assert abs(abs(h_ - a_) - abs(D_ - h_)) < 1e-12
tg = lambda p_, q_: 2 * p_ * q_ / (p_ + q_); X_, Y_, Z_ = tg(b_, c_), tg(c_, a_), tg(a_, b_)
sides = sorted([abs(X_ - Y_), abs(Y_ - Z_), abs(Z_ - X_)]); assert abs(sides[0] + sides[2] - 2 * sides[1]) < 1e-12
area = abs(((b_ - a_).conjugate() * (c_ - a_)).imag) / 2; assert abs(area - 6 / 5) < 1e-12
V["p-pumac15"] = 6 + 5

# ---------- §4 ----------
av, bv, cv, dv = 0, 2, 4, 2 + 4 * I; u = (dv - cv) / (bv - av); s0 = (av * dv - bv * cv) / (av + dv - bv - cv)
assert simplify(s0 + u * (av - s0) - cv) == 0 and simplify(s0 + u * (bv - s0) - dv) == 0
V["e-center"] = None
assert (0 + (3 + I) - 1 - (2 + I)) == 0; V["c-trans"] = "B"
zs = symbols("zs"); comp = E(60) * conjugate(conjugate(zs)); assert simplify(comp - E(60) * zs) == 0; V["c-compose"] = "C"
av, bv = 1, 1 + 2 * I; cand = av + (bv - av) * (4 + 3 * I) / 4
assert im((cand - av) / (bv - av)) > 0
V["p-side"] = sqrt(cabs2(cand))
# 2007 Lehigh 40: solve for the side numerically from AP = 6, BP = 8, CP = 10
def resid(s):
    x0 = (36 - 64 + s * s) / (2 * s); y0 = math.sqrt(max(36 - x0 * x0, 0)); C = s * cmath.exp(1j * math.pi / 3)
    return abs(complex(x0, y0) - C) - 10
lo, hi = 12.0, 14.0
for _ in range(200):
    mid = (lo + hi) / 2
    if resid(lo) * resid(mid) <= 0: hi = mid
    else: lo = mid
V["p-lehigh07"] = 2 * sqrt(25 + 12 * sqrt(3)); assert abs(float(V["p-lehigh07"]) - lo) < 1e-9
L["2007-lehigh-math-contest-40"] = None
zz = symbols("zz")
first = (1 + I) * conjugate(zz) + 2; second = (1 - I) * conjugate(first)
cc_ = expand(simplify(second)); uu = cc_.coeff(zz); vv = simplify(cc_ - uu * zz)
cent = vv / (1 - uu); V["p-compose"] = sqrt(cabs2(cent))
# 2025 AMC 12B 22 (an example) and 2023 PUMaC A6 (an example): checked here as well
th_ = np.linspace(0, 2 * np.pi, 200001); zc = 0.5 + 0.25 * np.exp(1j * th_)
ar = np.abs((((1 + 1j) * zc - 2 * zc).conjugate() * ((1 - 1j) * zc - 2 * zc)).imag) / 2
assert abs(ar.max() - 9 / 16) < 1e-9
u_ = sqrt(6) / 2 * E(75); assert abs(sp.N(cabs2(u_ - 1) - (1 + sqrt(3) / 2), 30)) < 1e-25
assert simplify(sqrt(1 + sqrt(3) / 2) * 25 - (25 + 25 * sqrt(3)) / 2) == 0
def circum(p_, q_, r_):
    M = np.array([[2 * (q_ - p_).real, 2 * (q_ - p_).imag], [2 * (r_ - p_).real, 2 * (r_ - p_).imag]])
    rhs = np.array([abs(q_) ** 2 - abs(p_) ** 2, abs(r_) ** 2 - abs(p_) ** 2]); sx, sy = np.linalg.solve(M, rhs); return complex(sx, sy)
Bq = 14 + 0j; ca = (14**2 + 40**2 - 30**2) / (2 * 14 * 40); Cq = 40 * complex(ca, math.sqrt(1 - ca * ca))
uq = math.sqrt(6) / 2 * cmath.exp(1j * 5 * math.pi / 12); Bp_, Cp_ = uq * Bq, uq * Cq
Dq = linemeet(Bq, Bp_, Cq, Cp_)
assert abs(abs(circum(Bq, Cq, Dq) - circum(Bp_, Cp_, Dq)) - (25 + 25 * math.sqrt(3)) / 2) < 1e-9

# ---------- §5 ----------
pz = symbols("pz")
v4 = [1, I, -1, -I]; w4 = [3, -1, -1, -1]
Sw = sum(wi * vi for wi, vi in zip(w4, v4)); assert Sw == 4 and sum(w4) == 0
V["c-predict"] = "B"
pv = 2 + I; d2 = [cabs2(pv - 5 * v) for v in v4]; assert d2 == [10, 20, 50, 40]
V["e-flag"] = None
v20 = [cmath.exp(2j * math.pi * k / 20) for k in range(20)]
tot = sum(abs(v20[i] - v20[j]) ** 2 + abs(v20[j] - v20[k]) ** 2 + abs(v20[k] - v20[i]) ** 2 for i, j, k in itertools.combinations(range(20), 3))
assert abs(tot / 1140 - 120 / 19) < 1e-9
V["e-gimy26"] = None
visited = [(8 * m) % 12 for m in range(1, 13)]; assert len(set(visited)) == 3 and all(visited.count(v) == 4 for v in set(visited))
V["c-step"] = "B"
v7 = [cmath.exp(2j * math.pi * k / 7) for k in range(7)]
assert abs(sum(abs(v7[i] - v7[j]) ** 4 for i, j in itertools.combinations(range(7), 2)) - 147) < 1e-9
L["2022-amc-12b-24"] = ("C", 147)
v6 = [cmath.exp(2j * math.pi * k / 6) for k in range(6)]
for t_ in (0.3, 1.7, 4.0):
    pv = cmath.exp(1j * t_); assert abs(sum(abs(pv - v) ** 4 for v in v6) - 36) < 1e-9
V["p-fourth"] = 36
om = exp(2 * pi * I / 5); prod = 1
for i_ in range(1, 6):
    for j_ in range(i_ + 1, 6): prod *= (om**i_ - om**j_) ** 2
pn = complex(sp.N(prod, 50)); assert abs(pn - 3125) < 1e-20; V["p-bmt25"] = sp.Integer(round(pn.real))
# 2011 AMC 12B 24: brute force the shortest closed tour through the eight zeros
r3 = math.sqrt(3); zs8 = list(np.roots([1, 0, 0, 0, 4 * r3 + 6, 0, 0, 0, -(4 * r3 + 7)]))
assert all(abs(z ** 8 + (4 * r3 + 6) * z ** 4 - (4 * r3 + 7)) < 1e-9 for z in zs8)
best = min(sum(abs(zs8[o_[i_]] - zs8[o_[(i_ + 1) % 8]]) for i_ in range(8)) for o_ in ((0,) + rest for rest in itertools.permutations(range(1, 8))))
assert abs(best - 8 * math.sqrt(2)) < 1e-9
V["p-amc11"] = "B"; L["2011-amc-12b-24"] = ("B", 8 * sqrt(2))
# 2018 HMMT November Theme 9: maximize over the turn of the pentagon (the square fixed)
sq4 = [cmath.exp(1j * math.pi * k / 2) for k in range(4)]
def prod20(phi):
    pr = 1.0
    for s4 in sq4:
        for k5 in range(5): pr *= abs(s4 - 2 * cmath.exp(1j * (phi + 2 * math.pi * k5 / 5)))
    return pr
mx = max(prod20(phi) for phi in np.linspace(0, 2 * math.pi / 5, 20001)); assert abs(mx - 1048577) < 1e-3
V["p-hmmt18"] = 2**20 + 1
# 2009 AIME II 13
z14 = [2 * cmath.exp(1j * math.pi * k / 7) for k in range(1, 7)]
n_ = 1.0
for cz_ in z14: n_ *= abs(cz_ - 2) * abs(cz_ + 2)
assert abs(n_ - 28672) < 1e-6
V["h-aime09"] = 28672 % 1000

# ---------- §6 ----------
pts = [5 * cmath.exp(1j * t_) for t_ in np.linspace(0, 2 * math.pi, 100001)]
A6, B6 = complex(-4, -3), complex(4, -3)
assert abs(max(abs(p_ - A6) ** 2 + abs(p_ - B6) ** 2 for p_ in pts) - 160) < 1e-6
V["e-pairA"] = None
x6 = math.sqrt(40); assert abs(abs(complex(x6, -3)) - 7) < 1e-12 and abs(abs(complex(x6, -3) - A6) * abs(complex(x6, -3) - B6) - 24) < 1e-9
V["e-pairB"] = None
V["c-route"] = "B"
V["p-diff"] = sp.Integer(round(max(abs(p_ - A6) ** 2 - abs(p_ - B6) ** 2 for p_ in pts))); assert V["p-diff"] == 80
# 2011 SMT Geometry 7: grid minimum over the unit square
gx = np.linspace(0, 1, 2001); GX, GY = np.meshgrid(gx, gx)
fv = math.sqrt(2) * np.hypot(GX, GY) + np.hypot(GX - 1, GY) + np.hypot(GX - 1, GY - 1)
assert abs(fv.min() - math.sqrt(5)) < 1e-6
V["p-smt11"] = sqrt(5)

# ---------- review ----------
av, bv, cv = 1 + I, 4 + 2 * I, 3 + 5 * I; qv = simplify((cv - av) / (bv - av)); assert qv == 1 + I
V["r-quot"] = sp.Integer(45)
tq = symbols("tq", real=True); V["r-perp"] = solve(re((tq + 5 * I) * conjugate(2 + 2 * I)), tq)[0]
# r-tan: tangents meet on the real axis where the tangent line at a crosses it
av = F(3, 5) + F(4, 5) * I; xt = symbols("xt", real=True); V["r-tan"] = solve(re(conjugate(xt - av) * av), xt)[0]
# r-reflect: reflect (2, 0) in the line x + y = 1 by coordinates
px_, py_ = 2, 0; dd = (px_ + py_ - 1) / 2; V["r-reflect"] = sqrt((px_ - 2 * dd) ** 2 + (py_ - 2 * dd) ** 2)
av, bv, cv = 1, I, (-4 - 3 * I) / 5; assert cabs2(cv) == 1
hx, hy = symbols("hx hy", real=True); hv = hx + I * hy
hs = solve([re(conjugate(hv - av) * (cv - bv)), re(conjugate(hv - bv) * (av - cv))], [hx, hy], dict=True)[0]
V["r-orth"] = sqrt(cabs2(hs[hx] + I * hs[hy]))
uu, vv = symbols("uu vv"); so = solve([vv - 1, uu + vv - (1 + I)], [uu, vv], dict=True)[0]
V["r-spiral"] = sqrt(cabs2(so[vv] / (1 - so[uu])))
v8 = [cmath.exp(2j * math.pi * k / 8) for k in range(8)]
assert abs(sum(abs(2 * cmath.exp(0.7j) - v) ** 2 for v in v8) - 40) < 1e-9
V["r-poly"] = sp.Integer(40)
ax_ = F(64 + 25 - 49, 16); Av = ax_ + I * sqrt(25 - ax_**2); Bv, Cv = 0, 8
Ev, Gv = Av - I * (Bv - Av), Av + I * (Cv - Av)
V["r-flank"] = sqrt(cabs2(Gv - Ev)); assert simplify(V["r-flank"] - 2 * sqrt(21)) == 0
# 2012 AIME II 6: maximize over the circle |z| = 5, b > 0, numerically
tz = np.linspace(1e-6, math.pi - 1e-6, 400001); zc = 5 * np.exp(1j * tz)
i_m = np.argmax(np.abs((1 + 2j) * zc**3 - zc**5)); z4 = zc[i_m] ** 4
assert abs(z4.real + z4.imag - 125) < 0.5
z2e = -5 * sqrt(5) * (1 + 2 * I); assert expand(z2e**2 - 125 * (-3 + 4 * I)) == 0 and expand(z2e**2).as_real_imag() == (-375, 500)
V["r-aime12"] = sp.Integer(125)
# 2019 AMC 12B 24: area of the set by a fine sample of its convex hull (it is the hull of the 8 corner sums)
omc = complex(-0.5, math.sqrt(3) / 2)
corners = [a_ + b_ * omc + c_ * omc**2 for a_ in (0, 1) for b_ in (0, 1) for c_ in (0, 1)]
hull = sorted({(round(z.real, 12), round(z.imag, 12)) for z in corners if abs(abs(z) - 1) < 1e-9}, key=lambda q: math.atan2(q[1], q[0]))
area = abs(sum(hull[i_][0] * hull[(i_ + 1) % len(hull)][1] - hull[(i_ + 1) % len(hull)][0] * hull[i_][1] for i_ in range(len(hull)))) / 2
assert len(hull) == 6 and abs(area - 1.5 * math.sqrt(3)) < 1e-9
V["r-amc19"] = "C"; L["2019-amc-12b-24"] = ("C", F(3, 2) * sqrt(3))

# ---------- challenge ----------
bb, cc = 12 * sqrt(3) + 5, 12 * sqrt(3) - 5; aa = 13 * sqrt(3)
assert simplify(bb**2 + cc**2 - bb * cc - aa**2) == 0           # A = 60 degrees
s2 = (aa + bb + cc) / 2; Karea = sqrt(simplify(s2 * (s2 - aa) * (s2 - bb) * (s2 - cc)))
assert simplify(aa * bb * cc / (4 * Karea) - 13) == 0 and simplify(Karea / s2 - F(11, 2)) == 0
V["h-cmimc22"] = sqrt(simplify(9 * 169 - (aa**2 + bb**2 + cc**2))); assert V["h-cmimc22"] == 10
# Napoleon on the 3-4-5 triangle, by explicit coordinates
Ar, Br, Cr = sp.Matrix([0, 0]), sp.Matrix([4, 0]), sp.Matrix([0, 3])
def outward_center(Pm, Qm, Rm):
    m = (Pm + Qm) / 2; d = Qm - Pm; nrm = sp.Matrix([-d[1], d[0]]) / sqrt(d.dot(d))
    if nrm.dot(Rm - m) > 0: nrm = -nrm
    return m + nrm * sqrt(d.dot(d)) / (2 * sqrt(3))
Nc, Na, Nb = outward_center(Ar, Br, Cr), outward_center(Br, Cr, Ar), outward_center(Cr, Ar, Br)
l1, l2, l3 = [simplify((X1 - X2).dot(X1 - X2)) for X1, X2 in ((Na, Nb), (Nb, Nc), (Nc, Na))]
assert simplify(l1 - l2) == 0 and simplify(l2 - l3) == 0
V["h-napoleon"] = sqrt(l1); assert simplify(l1 - (F(25, 3) + 4 * sqrt(3))) == 0
# 2022 HMMT February A&NT 7: test k = 1..30 on random pentagons
rng = np.random.default_rng(8)
good = []
for kk in range(1, 31):
    okk = True
    for _ in range(4):
        r0, t0 = rng.uniform(.5, 1.5), rng.uniform(0, 2 * math.pi)
        zz5 = r0 * np.exp(1j * (t0 + 2 * np.pi * np.arange(5) / 5))
        lhs, rhs = np.sum(zz5.real ** kk), np.sum(zz5.imag ** kk)
        if abs(lhs - rhs) > 1e-9 * max(1, abs(lhs)): okk = False
    if okk: good.append(kk)
assert good == [1, 2, 3, 4, 6, 8]
V["h-hmmt22"] = sp.Integer(math.prod(good))
# 2012 AIME II 13
s = math.sqrt(111); w6 = cmath.exp(1j * math.pi / 3); Bc, Cc = complex(s, 0), s * w6
phi = math.acos(1 - 11 / 222); Ds = [s * cmath.exp(1j * phi), s * cmath.exp(-1j * phi)]
Es = [d * w6 for d in Ds] + [d / w6 for d in Ds]
assert all(abs(abs(d - Bc) - math.sqrt(11)) < 1e-9 for d in Ds)
V["h-aime12"] = sp.Integer(round(sum(abs(e_ - Cc) ** 2 for e_ in Es))); assert V["h-aime12"] == 677

for kx in [k_ for k_, v_ in V.items() if v_ is None]: del V[kx]
for kx in [k_ for k_, v_ in L.items() if v_ is None]: del L[kx]

# ---------------- added 2026-12-26: more practice for thin sections ----------------
import cmath as _cmp
_a = 0j; _b = 6 + 0j; _c = 8 * _cmp.exp(1j * math.pi / 6); _x = (_a + _b) / 2 - 1j * (_b - _a) / 2; _y = (_a + _c) / 2 + 1j * (_c - _a) / 2; _mm = (_b + _c) / 2
_w = (_y - _mm) / (_x - _mm); assert abs(abs(_w) - 1) < 1e-12 and abs(_w.real) < 1e-12; assert abs(abs(_x - _mm) ** 2 / 2 - 18.5) < 1e-12; V["p-squares"] = F(37, 2)

finish("geometry-3/G3.8", V, L)
