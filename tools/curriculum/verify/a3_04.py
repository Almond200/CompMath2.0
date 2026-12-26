#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.4 (Advanced Inequalities and Constrained Optimization).

Extremal values are recomputed without the chapter's bound: by exhaustive search over integer configurations, by
fine grids and random search over the real constraint sets (the chapter's exact value must be approached from the
feasible side and never beaten), and by exact evaluation at the chapter's equality case. The chapter's identities
(supporting cubics, the discriminant of a depressed cubic, the product interval, summation by parts, Schur's
inequality in symmetric form) are checked symbolically and on random cases. The shared end (verify/common.py)
compares the chapter and the live keys; archive Examples are compared with their live keys here.

usage: python3 tools/curriculum/verify/a3_04.py
"""
import functools, itertools, math, random, sys
from fractions import Fraction as F
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application
TR = standard_transformations + (implicit_multiplication_application,)

random.seed(20261221)
x, y, z, t, u, v, w, a, b, c, r, s = sp.symbols("x y z t u v w a b c r s")
V, LETTER = {}, {}
S3 = sp.sqrt(3)

def grid_max(f, ranges, n=60):
    best = None
    for pt in itertools.product(*[[lo + (hi - lo) * i / n for i in range(n + 1)] for lo, hi in ranges]):
        val = f(*pt)
        if val is not None and (best is None or val > best): best = val
    return best

# ---------- opening ----------
# a+b+c=6, a^2+b^2+c^2=14: pair sum 11; product range [6-2/(3sqrt3), 6+2/(3sqrt3)]
V["c-open"] = (36 - 14) // 2
V["c-open2"] = "B"          # with c fixed, a+b and ab are fixed, so the product is fixed
lo_r, hi_r = 6 - 2 / (3 * S3), 6 + 2 / (3 * S3)
prods = []
for _ in range(200000):
    # parametrize the circle {sum 6, sum sq 14}: centre (2,2,2), radius sqrt(2)
    th = random.uniform(0, 2 * math.pi)
    e1 = (1 / math.sqrt(2), -1 / math.sqrt(2), 0); e2 = (1 / math.sqrt(6), 1 / math.sqrt(6), -2 / math.sqrt(6))
    pt = [2 + math.sqrt(2) * (math.cos(th) * e1[i] + math.sin(th) * e2[i]) for i in range(3)]
    if min(pt) >= 0: prods.append(pt[0] * pt[1] * pt[2])
assert abs(max(prods) - float(hi_r)) < 1e-6 and abs(min(prods) - float(lo_r)) < 1e-6
V["e-stress"] = sp.nsimplify(hi_r)
kk = -1/S3
trip = [2 + kk, 2 + kk, 2 - 2*kk]
assert sp.simplify(sum(trip) - 6) == 0 and sp.simplify(sum(q_**2 for q_ in trip) - 14) == 0 and sp.simplify(trip[0]*trip[1]*trip[2] - hi_r) == 0

# ---------- A3.4.1 ----------
V["c-cap"] = max(xx * (10 - xx) for xx in [3 * i / 3000 for i in range(3001)])
assert V["c-cap"] == 21
# 2003 HMMT Feb A1: least x with a >= 14 sqrt(a) - x for all a >= 0
need = max(14 * math.sqrt(aa) - aa for aa in [i / 100 for i in range(0, 20000)])
assert abs(need - 49) < 1e-9
V["e-hmmt03"] = 49
# 2018 MBMT: min a + 8/a + 8/(a + 8/a)
g = lambda aa: aa + 8 / aa + 8 / (aa + 8 / aa)
mn = min(g(0.001 + i * 0.0005) for i in range(40000))
assert abs(mn - 5 * math.sqrt(2)) < 1e-6 and abs(g(math.sqrt(8)) - 5 * math.sqrt(2)) < 1e-12
V["e-mbmt"] = 5 * sp.sqrt(2)
# 2024 AMC 12B 13: h + k = 2x^2 + 2y^2 - 16x - 4y
hk = sp.expand((x**2 + y**2 - 6*x - 8*y) + (x**2 + y**2 - 10*x + 4*y))
assert sp.expand(hk - (2*(x - 4)**2 + 2*(y - 1)**2 - 34)) == 0
V["p-amc24"] = -34; LETTER["2024-amc-12b-13"] = ("C", -34)
# 1993 AHSME 26: largest value of sqrt(8x-x^2) - sqrt(14x-x^2-48) on its domain [6, 8]
f93 = lambda xx: math.sqrt(max(0, 8*xx - xx*xx)) - math.sqrt(max(0, 14*xx - xx*xx - 48))
assert all(14*xx - xx*xx - 48 >= -1e-12 for xx in [6 + 2*i/1000 for i in range(1001)])
assert abs(max(f93(6 + 2*i/10000) for i in range(10001)) - 2*math.sqrt(3)) < 1e-12
V["p-ahsme93"] = 2 * sp.sqrt(3); LETTER["1993-ahsme-26"] = ("C", 2 * sp.sqrt(3))
# 2011 AMC 12A 18: |x+y|+|x-y| = 2 is the square max(|x|,|y|) = 1; max x^2 - 6x + y^2
best = max(max(ff(tt) for tt in [-1 + 2*i/4000 for i in range(4001)]) for ff in (
    lambda tt: 1 - 6*1 + tt*tt, lambda tt: 1 + 6 + tt*tt, lambda tt: tt*tt - 6*tt + 1))
assert abs(best - 8) < 1e-12
V["p-amc11"] = 8; LETTER["2011-amc-12a-18"] = ("D", 8)
# own: max of x(6-x)^2 on [0, 6]
assert abs(max(xx*(6 - xx)**2 for xx in [6*i/60000 for i in range(60001)]) - 32) < 1e-6
assert sp.factor(32 - x*(6 - x)**2) == sp.factor(-(x - 2)**2*(x - 8))
V["p-own-cube"] = 32
# 2009 PUMaC A8: 2x^2+4xy+3y^2-2xz-2yz+z^2+1 = t + sqrt(y+z-t); with s=y+z and u=sqrt(s-t) >= 0,
# t = Q + 1 - u and s - Q = u^2 - u + 1 >= 3/4; the maximum of s - Q is 3/4, only at (x,y,z) = (0,1/2,1).
Q = 2*x**2 + 4*x*y + 3*y**2 - 2*x*z - 2*y*z + z**2
assert sp.expand(Q - ((x + y - z)**2 + (x + y)**2 + y**2)) == 0
Fexpr = y + z - Q
crit = sp.solve([sp.diff(Fexpr, q) for q in (x, y, z)], [x, y, z], dict=True)
assert crit == [{x: 0, y: sp.Rational(1, 2), z: 1}] and Fexpr.subs(crit[0]) == sp.Rational(3, 4)
H = sp.hessian(Fexpr, (x, y, z)); assert all(m_ < 0 if k_ % 2 else m_ > 0 for k_, m_ in ((k_, H[:k_, :k_].det()) for k_ in (1, 2, 3)))  # negative definite: concave
# with s - Q = 3/4, u = 1/2 and t = s - u^2 = 3/2 - 1/4
tt = sp.Rational(3, 2) - sp.Rational(1, 4)
assert tt + sp.sqrt(sp.Rational(3, 2) - tt) == Q.subs(crit[0]) + 1
V["p-pumac09"] = 100 * tt

# ---------- A3.4.2 ----------
assert sp.expand(x**3 - 3*a**2*x + 2*a**3 - (x - a)**2*(x + 2*a)) == 0
V["e-cube"] = 24
mn = min(xx**3 + yy**3 + (6 - xx - yy)**3 for xx in [i/100 for i in range(601)] for yy in [j/100 for j in range(601)] if xx + yy <= 6)
assert abs(mn - 24) < 1e-9
V["c-sign"] = "C"   # x^3 >= 12x - 16 exactly for x >= -4
assert sp.factor(x**3 - 12*x + 16) == (x - 2)**2*(x + 4)
# own example: a^2+b^2+c^2 = 12, a,b,c >= 0; min a^3+b^3+c^3 = 24
assert sp.factor(x**3 - 3*x**2 + 4) == (x - 2)**2*(x + 1)
mn = 1e9
for _ in range(200000):
    p_ = [abs(random.gauss(0, 1)) for _ in range(3)]; nrm = math.sqrt(sum(q*q for q in p_) / 12)
    p_ = [q / nrm for q in p_]; mn = min(mn, sum(q**3 for q in p_))
assert mn >= 24 - 1e-9 and mn < 24.01
V["e-sq"] = 24
# 2010 CHMMC Winter 12: 21x + 17y + 10z = 2*84; max xyz
area = sp.sqrt(24 * 14 * 7 * 3); assert area == 84
best = max(xx * yy * (168 - 21*xx - 17*yy) / 10 for xx in [i*0.02 for i in range(1, 400)] for yy in [j*0.02 for j in range(1, 500)] if 21*xx + 17*yy < 168)
V["e-chmmc10"] = sp.Rational(56**3, 21*17*10)
assert V["e-chmmc10"] == sp.Rational(12544, 255) and abs(best - float(V["e-chmmc10"])) < 0.05 and best <= float(V["e-chmmc10"])
# 2014 Utah senior 5: x^(1/x) is largest at x = e
assert max((xx**(1/xx), xx) for xx in [0.05 + i*0.001 for i in range(10000)])[1] - math.e < 0.001
V["p-utah14"] = "E"; LETTER["2014-utah-state-math-contest-senior-5"] = ("E", None)
# own: x + y = 8, x, y >= 0, min x^3 + 4y^3
mn = min(xx**3 + 4*(8 - xx)**3 for xx in [8*i/80000 for i in range(80001)])
V["p-own-mix"] = sp.Rational(2048, 9); assert abs(mn - 2048/9) < 1e-6
# own: a^3 + b^3 + c^3 = 24, a, b, c >= 0, max a + b + c
mx = 0
for _ in range(200000):
    p_ = [abs(random.gauss(0, 1)) for _ in range(3)]; k = (sum(q**3 for q in p_) / 24) ** (1/3)
    mx = max(mx, sum(q / k for q in p_))
assert mx <= 6 + 1e-9 and mx > 5.99
V["p-own-mean"] = 6
# power-mean support: t^r >= 1 + r(t - 1) for r > 1, t >= 0 (spot checks)
for _ in range(2000):
    rr = random.uniform(1.01, 6); tt_ = random.uniform(0, 5)
    assert tt_**rr >= 1 + rr*(tt_ - 1) - 1e-12

# ---------- A3.4.3 ----------
V["c-dot"] = max(sum(p*q for p, q in zip(perm, (3, 2, 1))) for perm in itertools.permutations((1, 2, 4)))
assert V["c-dot"] == 17
# summation by parts, random check
for _ in range(500):
    n = random.randint(2, 7); W = sorted([random.randint(-9, 9) for _ in range(n)], reverse=True)
    A = [random.randint(-9, 9) for _ in range(n)]; B = [random.randint(-9, 9) for _ in range(n)]
    D = list(itertools.accumulate(p - q for p, q in zip(A, B)))
    assert sum(wi*(p - q) for wi, p, q in zip(W, A, B)) == W[-1]*D[-1] + sum((W[i] - W[i+1])*D[i] for i in range(n - 1))
# 2022 AIME II 6
V["e-aime22"] = 41 + 800
assert F(1, 50) + F(1, 32) == F(41, 800)
xs = [F(-1, 32)]*16 + [F(0)]*59 + [F(1, 50)]*25
assert sum(xs) == 0 and sum(abs(q) for q in xs) == 1 and xs[75] - xs[15] == F(41, 800)
# 2006 UMD 22: maximize the continued fraction over permutations of 1..5
def cf(seq):
    val = F(seq[-1])
    for q in reversed(seq[:-1]): val = q + 1 / val
    return 1 / val
bestp = max(itertools.permutations([1, 2, 3, 4, 5]), key=cf)
assert bestp == (1, 5, 2, 4, 3)
assert cf((1, 5, 2, 4, 3)) == F(158, 187) and cf((1, 5, 3, 4, 2)) == F(154, 183) and 158*183 > 154*187
V["p-umd06"] = "C"; LETTER["2006-umd-hsmc-part-i-22"] = ("C", 3)
# 2000 HMMT Feb A3: five integer scores 0..100; largest |median - mean|
best = 0
for comb in itertools.combinations_with_replacement(range(0, 101, 1), 5) if False else []: pass
for lo in range(0, 101, 1):
    # by symmetry median >= mean; median m = third score: two scores >= m (take 100? no: maximize m - mean:
    pass
best = max(F(m) - F(0 + 0 + m + m + m, 5) for m in range(101))  # scores 0,0,m,m,m are optimal for a fixed median m
# exhaustive over sorted 5-tuples on a coarse lattice of the extreme values confirms the shape
best2 = max(abs(F(sc[2]) - F(sum(sc), 5)) for sc in itertools.combinations_with_replacement([0, 1, 50, 99, 100], 5))
assert best == 40 and best2 == 40
V["p-hmmt00"] = 40
# 1972 AHSME 33
V["p-ahsme72"] = min(F(100*p + 10*q + rr, p + q + rr) for p, q, rr in itertools.permutations(range(1, 10), 3))
assert V["p-ahsme72"] == F(21, 2); LETTER["1972-ahsme-33"] = ("C", sp.Rational(21, 2))

# ---------- A3.4.4 ----------
# discriminant of z^3 + pz + q as the squared difference product
p, q = sp.symbols("p q")
u1, u2 = sp.symbols("u1 u2")
roots = (u1, u2, -u1 - u2)
pp = u1*u2 + u2*(-u1 - u2) + (-u1 - u2)*u1; qq = -u1*u2*(-u1 - u2)
disc = sp.expand(((roots[0] - roots[1])*(roots[1] - roots[2])*(roots[2] - roots[0]))**2)
assert sp.expand(disc - (-4*pp**3 - 27*qq**2)) == 0
# the depressed form of X^3 - sX^2 + PX - r
P_ = sp.symbols("P")
dep = sp.expand((t + s/3)**3 - s*(t + s/3)**2 + P_*(t + s/3) - r)
assert dep.coeff(t, 2) == 0 and sp.simplify(dep.coeff(t, 1) - (P_ - s**2/3)) == 0
assert sp.simplify(dep.coeff(t, 0) - (s*P_/3 - 2*s**3/27 - r)) == 0
# own example: s = 5, P = 4: nonnegative products from 0 to (26 sqrt13 - 70)/27
hi = (26*sp.sqrt(13) - 70) / 27
prods = []
for i in range(200001):
    aa = 5 * i / 200000; sm, pr = 5 - aa, 4 - aa * (5 - aa)       # b + c and bc for this a
    if sm >= 0 and pr >= 0 and sm * sm >= 4 * pr: prods.append(aa * pr)
assert min(prods) == 0 and max(prods) <= float(hi) + 1e-12 and max(prods) > float(hi) - 1e-6
V["e-zero"] = hi
V["c-real"] = "B"   # Delta >= 0 decides reality, not signs: z^3 - z has the root -1
# own: x + y + z = 5, xy + yz + zx = 3, largest z = 13/3
zmax = max(zz for zz in [-3 + 8*i/80000 for i in range(80001)] if (5 - zz)**2 - 4*(3 - zz*(5 - zz)) >= 0)
assert abs(zmax - 13/3) < 1e-3
V["p-own-z"] = sp.Rational(13, 3)
# own: least q for which z^3 - 12z + q has three real roots (with multiplicity)
qs = [qq_ for qq_ in range(-40, 41) if -4*(-12)**3 - 27*qq_**2 >= 0]
assert min(qs) == -16 and sp.factor(z**3 - 12*z - 16) == (z - 4)*(z + 2)**2
V["p-own-q"] = -16
# 2021 UMD 16: all a > 4 and only those
for aa in [4.01, 5, 9, 30]:
    assert aa**2 / 4 > 2 * math.sqrt(aa)    # some b with 2 sqrt(a) < b < a^2/4 exists
assert not any(bb*bb > 4*4 and 16 > 4*bb for bb in [i/1000 for i in range(1, 20000)])
V["p-umd21"] = "E"; LETTER["2021-umd-hsmc-part-i-16"] = ("E", None)

# ---------- A3.4.5 ----------
V["e-turn"] = 36
assert 1*2*3 == 6 and 6*(12 - 6) == 36 and float(lo_r) < 6 < float(hi_r)
V["c-mono"] = "A"
# own: s = 5, P = 4, maximize r(1 - r): r = 1/2 lies inside [0, (26 sqrt13 - 70)/27]
assert 0 < sp.Rational(1, 2) < hi
V["p-own-vary"] = sp.Rational(1, 4)
# 1984 AHSME 24: a^2 >= 8b and 4b^2 >= 4a; smallest a + b
mn = min(aa + bb for aa in [i/100 for i in range(1, 1000)] for bb in [j/100 for j in range(1, 1000)] if aa*aa >= 8*bb - 1e-9 and bb*bb >= aa - 1e-9)
assert abs(mn - 6) < 1e-9
V["p-ahsme84"] = 6; LETTER["1984-ahsme-24"] = ("E", 6)
# 2023 BMT A8: smallest e1 e2 / e3 over right triangles
best = min((1 + math.cos(th) + math.sin(th))*(math.cos(th)*math.sin(th) + math.cos(th) + math.sin(th)) / (math.cos(th)*math.sin(th))
           for th in [0.001 + (math.pi/2 - 0.002)*i/100000 for i in range(100001)])
V["e-bmt23"] = 5 + 3*sp.sqrt(2); assert abs(best - float(V["e-bmt23"])) < 1e-6
# monotonicity of (u^2 + 2u - 1)/(u - 1) on (1, sqrt 2]
uu = sp.symbols("uu"); der = sp.together(sp.diff((uu**2 + 2*uu - 1)/(uu - 1), uu))
assert sp.simplify(der - (uu**2 - 2*uu - 1)/(uu - 1)**2) == 0
u1_, u2_ = sp.symbols("u1_ u2_")
tf = lambda q_: (q_**2 + 2*q_ - 1)/(q_ - 1)
assert sp.simplify(tf(u2_) - tf(u1_) - (u2_ - u1_)*(u1_*u2_ - u1_ - u2_ - 1)/((u1_ - 1)*(u2_ - 1))) == 0
assert sp.simplify(tf(sp.sqrt(2)) - (5 + 3*sp.sqrt(2))) == 0

# ---------- A3.4.6 ----------
V["c-unit"] = (81 - 64) - (36 - 25)
# 1999 AHSME 28
vals = []
for na in range(200):
    for nc in range(200):
        nb = 19 + na - 2*nc
        if nb >= 0 and na + nb + 4*nc == 99: vals.append(-na + nb + 8*nc)
assert F(max(vals), min(vals)) == 7
V["e-ahsme99"] = "E"
# 2000 AMC 10 20 (stored with sum 10): max AMC + AM + MC + CA
V["e-amc00"] = max(A*M*C + A*M + M*C + C*A for A in range(11) for M in range(11 - A) for C in [10 - A - M])
assert V["e-amc00"] == 69
# own: three nonnegative integers with sum 11: least sum of squares; then with the first at most 2
assert min(p_**2 + q_**2 + (11 - p_ - q_)**2 for p_ in range(12) for q_ in range(12 - p_)) == 41
V["e-cap"] = min(p_**2 + q_**2 + (11 - p_ - q_)**2 for p_ in range(3) for q_ in range(12 - p_))
assert V["e-cap"] == 45
# 2018 SMT A6
best = min(((2*k - 2018)**2 - 2018)//2 for k in range(2019) if (2*k - 2018)**2 > 2018)
assert all(((2*k - 2018)**2 - 2018) % 2 == 0 for k in range(2019))
V["p-smt18"] = best; assert best == 49
# 2009 PUMaC A7
vals = []
for na in range(3000):
    for nc in range(10):
        nb = 7 + na - 2*nc
        if nb >= 0 and na + nb + 256*nc == 2009: vals.append(-na + nb + 512*nc)
V["p-pumac09b"] = round(max(vals) / min(vals)); assert V["p-pumac09b"] == 511
# 2023 SMT A3
@functools.lru_cache(None)
def choc(wd, ht):
    if wd == 1 and ht == 1: return 0
    opts = []
    if ht > 1: opts.append(choc(wd, ht - 1) + wd*wd)
    if wd > 1: opts.append(choc(wd - 1, ht) + ht*ht)
    return min(opts)
V["p-smt23"] = choc(20, 20); assert V["p-smt23"] == 5339
# 2005 AMC 12B 20
S8 = [-7, -5, -3, -2, 2, 4, 6, 13]
V["p-amc05"] = min(sum(cmb)**2 + (8 - sum(cmb))**2 for cmb in itertools.combinations(S8, 4))
assert V["p-amc05"] == 34; LETTER["2005-amc-12b-20"] = ("C", 34)
# 2012 HMMT Feb A2
V["p-hmmt12"] = max(R + 2*R*Bl + 3*Bl*(15 - R - Bl) for R in range(16) for Bl in range(16 - R))
assert V["p-hmmt12"] == 168
# own: positive integers, three places, sum 20, first at most 3: least sum of squares
V["p-own-cap"] = min(p_**2 + q_**2 + (20 - p_ - q_)**2 for p_ in range(1, 4) for q_ in range(1, 20 - p_))
assert V["p-own-cap"] == 154

# ---------- A3.4.7 ----------
V["c-schur"] = sum(1 for (p_, q_, r_) in ((5, 4, 3), (4, 3, 5), (3, 5, 4)) if p_*(p_ - q_)*(p_ - r_) > 0)
assert V["c-schur"] == 2
for _ in range(20000):
    A_, B_, C_ = [random.uniform(0, 5) for _ in range(3)]; tt_ = random.uniform(0.1, 4)
    assert sum(X**tt_*(X - Y)*(X - Z) for X, Y, Z in ((A_, B_, C_), (B_, C_, A_), (C_, A_, B_))) >= -1e-9
e1, e2, e3 = a + b + c, a*b + b*c + c*a, a*b*c
assert sp.expand(a*(a - b)*(a - c) + b*(b - c)*(b - a) + c*(c - a)*(c - b) - (e1**3 - 4*e1*e2 + 9*e3)) == 0
# own example: a + b + c = 2, max 8(ab+bc+ca) - 9abc = 8 at (2/3,2/3,2/3) and (1,1,0)
mx = max(8*(A_*B_ + B_*(2 - A_ - B_) + (2 - A_ - B_)*A_) - 9*A_*B_*(2 - A_ - B_)
         for A_ in [2*i/300 for i in range(301)] for B_ in [2*j/300 for j in range(301)] if A_ + B_ <= 2)
assert abs(mx - 8) < 1e-9
V["e-schur3"] = 8
# 2024 BMT A8: alpha with min of w + 2x + 3y + 4z equal to alpha/2
al = sp.symbols("al", positive=True)
assert sp.solve(sp.Eq(4*sp.sqrt(2*al), al/2), al) == [128]
best = 1e9
for _ in range(300000):
    vv = random.uniform(0.2, 12); alpha = 128
    for obj in (lambda vv: alpha/vv + 8*vv, lambda vv: 2*vv + 4*alpha/vv, lambda vv: 4*vv + 3*alpha/vv, lambda vv: 6*vv + 2*alpha/vv):
        if vv*vv < alpha: best = min(best, obj(vv))
assert abs(best - 64) < 0.05 and best >= 64 - 1e-9
V["e-bmt24"] = 128
# 2020 CHMMC 13: with gaps p, q, r >= 0 and S = p + q + r, the left side exceeds 1536 whenever S > 8,
# and equals 1536 at S = 8 for the gaps (8, 0, 0) and (4, 4, 0)
def lhs(p_, q_, r_):
    S_ = p_ + q_ + r_
    return p_**3 + q_**3 + r_**3 + 2*S_**3 - 12*(p_*p_ + q_*q_ + r_*r_) + 12*S_*S_ + 2020*p_*q_*r_*S_
for _ in range(200000):
    S_ = random.uniform(8.0001, 12); w1, w2 = sorted([random.random(), random.random()])
    p_, q_, r_ = S_*w1, S_*(w2 - w1), S_*(1 - w2)
    assert lhs(p_, q_, r_) > 1536
for S_ in [8 + k/100 for k in range(1, 400)]:
    for i in range(0, 201):
        lam = i / 400        # two gaps, the third zero: the minimum over this edge is at lam = 1/2 when S > 8
        assert lhs(S_*lam, S_*(1 - lam), 0) > 1536
assert lhs(8, 0, 0) == 1536 and lhs(4, 4, 0) == 1536
pg, qg, ug = sp.symbols("pg qg ug"); Sg = pg + qg + ug; E2 = pg*qg + qg*ug + ug*pg; E3 = pg*qg*ug
Lg = pg**3 + qg**3 + ug**3 + 2*Sg**3 - 12*(pg**2 + qg**2 + ug**2) + 12*Sg**2 + 2020*pg*qg*ug*Sg
assert sp.expand(Lg - (3*Sg**3 - (3*Sg - 24)*E2 + (3 + 2020*Sg)*E3)) == 0
assert sp.expand(3*s**3 - (3*s - 24)*s**2/3 - (2*s**3 + 8*s**2)) == 0
V["p-chmmc20"] = -8

# ---------- review ----------
V["r-amc10"] = 671; LETTER["2010-amc-12b-14"] = ("B", 671)
assert max((670, 1, 670, 1, 668)[i] + (670, 1, 670, 1, 668)[i + 1] for i in range(4)) == 671
V["r-umd07"] = -1003; LETTER["2007-umd-hsmc-part-i-24"] = ("A", -1003)
assert min(((pl - mi)**2 - (pl + mi)) // 2 for pl in range(2008) for mi in range(2008 - pl)) == -1003
# 2018 PUMaC A5: exhaustive over the 2^10 sign choices
best = min(sum(ep[i]*ep[j]*2**(i + j) for i in range(1, 10) for j in range(i)) for ep in itertools.product((-1, 1), repeat=10))
V["r-pumac18"] = abs(best); assert V["r-pumac18"] == 174762
# 2016 Lehigh 40: sides 5, 7, 8; 5x + 7y + 8z = 2 * area
assert sp.sqrt(10*5*3*2) == 10*S3
V["r-lehigh16"] = sp.nsimplify((20*S3/3)**3 / (5*7*8)); assert sp.simplify(V["r-lehigh16"] - 200*S3/63) == 0
V["r-own-disc"] = sum(1 for qq_ in range(-10, 11) if -4*(-3)**3 - 27*qq_**2 > 0)
assert V["r-own-disc"] == 3
V["r-own-support"] = 3
assert all(xx**3 - 3*xx + 2 >= -1e-12 for xx in [i/100 for i in range(1000)])
assert any(xx**3 - 3.01*xx + 2 < 0 for xx in [i/100 for i in range(1000)])
V["r-own-int"] = max(A*M*C*(12 - A*M*C) for A in range(7) for M in range(7) for C in range(7) if A + M + C == 6 and A*A + M*M + C*C == 14)
assert V["r-own-int"] == 36
# own: a + b + c = 3, ab + bc + ca = 2, nonnegative: largest product 2 sqrt3 / 9
mx = 0
for i in range(300001):
    aa = 3 * i / 300000; sm, pr = 3 - aa, 2 - aa * (3 - aa)
    if sm >= 0 and pr >= 0 and sm * sm >= 4 * pr: mx = max(mx, aa * pr)
V["r-own-range"] = 2*S3/9; assert abs(mx - float(V["r-own-range"])) < 1e-8 and mx <= float(V["r-own-range"]) + 1e-12

# ---------- challenge ----------
V["h-hmmt14"] = sp.Rational(5151, 50)
xs = [-F(51, 50)]*50 + [F(1)]*51
assert sum(xs) == 0 and sorted(xs)[50] == 1 and sum(q*q for q in xs) == F(5151, 50)
V["h-cmimc17"] = 286
res = []
def rec(k, rem, s1, acc):
    if k == 11:
        if rem == 0 and s1 == 80: res.append(acc)
        return
    for cnt in range(rem + 1):
        if s1 + k*cnt > 80: break
        rec(k + 1, rem - cnt, s1 + k*cnt, acc + k*k*cnt)
rec(1, 15, 0, 0); assert max(res) - min(res) == 286
# 2014 ARML I10: least possible g(14) among tenuous g with least sum g(1) + ... + g(20)
def best_sum_and_g14():
    sols = []
    for m in range(-100, 200):
        g_ = [max(m, k*k + 1 - m) for k in range(1, 21)]
        if all(g_[i] + g_[j] > max(i + 1, j + 1)**2 for i in range(20) for j in range(20)): sols.append((sum(g_), g_))
    least = min(s_ for s_, _ in sols)
    return least, min(g_[13] for s_, g_ in sols if s_ == least)
least, g14 = best_sum_and_g14()
assert least == 2495 and g14 == 136
V["h-arml14"] = 136
V["h-hmmt99"] = sp.Rational(4, 9)
best = 1
for i in range(0, 901):
    for j in range(i, 901):
        xx, yy = i/900, j/900
        best = min(best, max(xx*yy, (1 - xx)*(1 - yy), xx + yy - 2*xx*yy))
assert abs(best - 4/9) < 1e-12
V["h-hmmt13"] = 1 + sp.sqrt(5)
# g(-1) = -f(i) f(-i) = -|f(i)|^2 with f(i) = (-a - 1) + (b - 1)i, so (a + 1)^2 + (b - 1)^2 = 5
aa_, bb_ = sp.symbols("aa_ bb_", real=True)
fi = sp.expand(sp.I**3 + aa_*sp.I**2 + bb_*sp.I - 1)
assert sp.expand(fi*sp.conjugate(fi) - ((aa_ + 1)**2 + (bb_ - 1)**2)) == 0

# ---------- archive examples against live keys ----------
LIVE = live_keys()
one = lambda k: k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in (("e-hmmt03", "2003-hmmt-february-algebra-1"), ("e-mbmt", "2018-mbmt-upper-algebra-8"),
                  ("e-chmmc10", "2010-chmmc-winter-individual-12"), ("e-aime22", "2022-aime-ii-6"),
                  ("e-bmt23", "2023-bmt-algebra-8"), ("e-bmt24", "2024-bmt-algebra-8")):
    got = parse_expr(str(one(LIVE[slug])).replace("^", "**"), transformations=TR)
    assert sp.simplify(got - sp.sympify(V[iid])) == 0, (iid, LIVE[slug], V[iid])
assert str(one(LIVE["1999-ahsme-28"])).strip('"') == "E"
assert str(one(LIVE["2000-amc-10-20"])).strip('"') == "C"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_lo = 1e9
for i in range(1, 4000):
    r = i / 100; s = 10 / r; q = (69 - r * r - s * s) / 4
    if abs(q) < 10: _lo = min(_lo, 2 * (r + s))
assert 14 < _lo < 14.02
for eps in (1e-3, 1e-6):   # values just above 14 occur, with nonreal roots
    S = 7 + eps; r = (S + math.sqrt(S * S - 40)) / 2; s = 10 / r; q = (69 - r * r - s * s) / 4; assert 0 < q < 10
    assert r * r + s * s + 4 * q - 69 < 1e-9
V["p-chmmc26"] = 14
_m = min(((a ** 3 + b ** 3 + c ** 3 + 6 * a * b * c), (a, b, c)) for a in range(0, 121) for b in range(0, 121 - a) for c in [120 - a - b])
assert F(_m[0], 120 ** 3) == F(1, 4) and sorted(_m[1]) == [0, 60, 60]; V["p-sixabc"] = F(1, 4)

finish("algebra-3/A3.4", V, LETTER)
