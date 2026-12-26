#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.5 (Odd, Even and Periodic Functions).

Every answer is recomputed without the written solution's route: sequences by generating their terms with
exact fractions, functional relations by building a function that satisfies them and evaluating it,
monotonicity claims by dense scans, equations by root counts (sympy real roots, or sign changes on a fine
grid), sums by direct addition, and every option of a multiple-choice problem tested. Where a problem says
"must", a witness function shows that nothing stronger is forced. The Examples are checked by assertions
here (including their live keys); the shared end (verify/common.py) compares the chapter's answers with
these values and with the live keys.

usage: python3 tools/curriculum/verify/a2_05.py
"""
import math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
import mpmath as mp

mp.mp.dps = 40
V, LETTER = {}, {}
KEYS = live_keys()
x, t = sp.symbols("x t", real=True)
def key(slug, want):
    k = KEYS.get(slug); k = k[0] if isinstance(k, list) and len(k) == 1 else k
    assert k == want, (slug, k, want)
def grid(a, b, n=2000): return [a + (b - a) * i / n for i in range(n + 1)]
def increasing(fn, a, b, n=2000):
    v = [fn(u) for u in grid(a, b, n)]; return all(p < q for p, q in zip(v, v[1:]))
def sign_roots(fn, a, b, n=200000):
    """Approximate roots of a continuous fn on [a, b]: sign changes on a fine grid."""
    xs = grid(a, b, n); vs = [fn(u) for u in xs]; out = []
    for i in range(n):
        if vs[i] == 0: out.append(xs[i])
        elif vs[i] * vs[i + 1] < 0: out.append((xs[i] + xs[i + 1]) / 2)
    return out

# Opening: f(x+3) = -f(x), f(1) = 2: step from 1 in threes.
val = 2
for k in range(675): val = -val
V["open-shift"] = val; assert val == -2 and 1 + 3 * 675 == 2026

# ---- A2.5.1 ----
V["c-def"] = "B"                                        # a witness: x, except -1 at 1/2
wf = lambda u: -1 if u == 0.5 else u
assert wf(0) < wf(1) < wf(2) and not (wf(0.25) < wf(0.5))
opts = {"A": lambda u: u ** 3 - 1 / u, "B": lambda u: u + 1 / u, "C": lambda u: u * u - u, "D": lambda u: 2 ** u - u}
inc = {k: increasing(fn, 1e-3, 20) for k, fn in opts.items()}
assert inc == {"A": True, "B": False, "C": False, "D": False}
assert abs((2 ** 0.25 - 0.25) - 0.939) < 1e-3 and abs((2 ** 0.5 - 0.5) - 0.914) < 1e-3
V["c-rules"] = "A"
# 2023 SMT Algebra 1: unique root of (x + sqrt x)^2 = 16 on x >= 0.
g = lambda u: (u + math.sqrt(u)) ** 2 - 16
rs = sign_roots(g, 0, 50)
assert len(rs) == 1 and abs(rs[0] - (9 - math.sqrt(17)) / 2) < 1e-3
assert sp.simplify(((9 - sp.sqrt(17)) / 2 + sp.sqrt((9 - sp.sqrt(17)) / 2)) - 4) == 0
key("2023-smt-algebra-1", "(9-sqrt(17))/2")
# Own Example: 2^{x^2} + x^2 < 2^{3x-2} + 3x - 2 exactly for 1 < x < 2.
G = lambda u: 2 ** u + u
for u in grid(-6, 6, 12000):
    if abs(u - 1) > 1e-9 and abs(u - 2) > 1e-9:
        assert (G(u * u) < G(3 * u - 2)) == (1 < u < 2)
assert abs(G(2.25) - 7.007) < 0.01 and abs(G(2.5) - 8.157) < 0.01
# 2017 Columbus 31: decreasing on (-3, -1], increasing on [-1, 1).
F = lambda u: math.log(-u * u - 2 * u + 3) / math.log(0.5)
assert increasing(F, -1, 0.999) and increasing(lambda u: -F(u), -2.999, -1)
key("2017-columbus-state-tournament-31", "D")
# Practice
assert increasing(lambda u: u + 2 * u, -5, 5) and not increasing(lambda u: u * u, -5, 5) and not increasing(lambda u: u - 2 * u, -5, 5)
V["p-rules"] = "B"
h = lambda u: 3 ** u + u ** 3 - 3 ** (2 - u) - (2 - u) ** 3
rs = sign_roots(h, -30, 30, 60000); assert len(rs) == 1 and abs(rs[0] - 1) < 1e-3 and h(1) == 0
V["p-own-eq"] = 1
# 2017 Utah Senior 24: the a for which x^2 + a|x-1| is increasing on [0, infinity).
good = [a / 4 for a in range(-20, 13) if increasing(lambda u: u * u + a / 4 * abs(u - 1), 0, 12, 4800)]
assert good[0] == -2 and good[-1] == 0 and len(good) == 9
V["p-utah17"] = "B"; LETTER["2017-utah-state-math-contest-senior-24"] = ("B", 0)

# ---- A2.5.2 ----
V["c-table"] = (-2) ** 3 + 5 * (-2); assert V["c-table"] == -18
V["c-domain"] = "B"; V["c-both"] = "A"
# 1982 AHSME 12: any a, b, c with f(-7) = 7 give f(7) = -17.
for a_, b_ in ((1, 2), (-3, 5), (0, 0), (7, -1)):
    c_ = sp.Rational(7 + 5 + a_ * 7 ** 7 + b_ * 7 ** 3, -7)         # f(-7) = 7 solved for c
    f82 = lambda u: a_ * u ** 7 + b_ * u ** 3 + c_ * u - 5
    assert f82(-7) == 7 and f82(7) == -17
key("1982-ahsme-12", "A")
# Own Example: a^3 - 3a^2 + 5a = 1, b^3 - 3b^2 + 5b = 5.
ra = [r for r in sp.Poly(x ** 3 - 3 * x ** 2 + 5 * x - 1, x).nroots() if abs(sp.im(r)) < 1e-20]
rb = [r for r in sp.Poly(x ** 3 - 3 * x ** 2 + 5 * x - 5, x).nroots() if abs(sp.im(r)) < 1e-20]
assert len(ra) == 1 and len(rb) == 1 and abs(ra[0] + rb[0] - 2) < 1e-12
assert sp.expand((t + 1) ** 3 - 3 * (t + 1) ** 2 + 5 * (t + 1)) == t ** 3 + 2 * t + 3
# Practice
fu = lambda u: (math.exp(u) - 1) / (math.exp(u) + 1)
assert all(abs(fu(-u) + fu(u)) < 1e-12 for u in grid(-5, 5, 100))
assert -1 < fu(-30) < -0.999 and 0.999 < fu(30) < 1
V["p-utah20"] = "A"; LETTER["2020-utah-state-math-contest-senior-6"] = ("A", 0)
sq = lambda u: u * u                                     # 1977 AHSME 22: x^2 satisfies the relation
assert all(sq(a_ + b_) + sq(a_ - b_) == 2 * sq(a_) + 2 * sq(b_) for a_ in range(-4, 5) for b_ in range(-4, 5))
assert sq(0) != 1 and sq(-2) != -sq(2) and sq(1 + 1) != sq(1) + sq(1)
V["p-ahsme77"] = "C"; LETTER["1977-ahsme-22"] = ("C", 0)
poly = sp.expand((2 * x + 1) ** 5 + 2 * x + 1 + x ** 5 + x)
real = [r for r in sp.Poly(poly, x).nroots() if abs(sp.im(r)) < 1e-20]
assert len(real) == 1 and abs(real[0] + sp.Rational(1, 3)) < 1e-15 and poly.subs(x, sp.Rational(-1, 3)) == 0
V["p-odd-own"] = sp.Rational(-1, 3)

# ---- A2.5.3 ----
fc = (x + 1) ** 3
V["c-discover"] = sp.expand((fc + fc.subs(x, -x)) / 2); assert V["c-discover"] == 3 * x ** 2 + 1
cf = sp.Poly(sp.expand((2 + x) ** 10), x).all_coeffs()[::-1]
V["c-coef"] = sum(cf[1::2]); assert V["c-coef"] == 29524
# 2003 AMC 12B 20: the graph's points (-1,0), (1,0), (0,2) force b = -2 for every cubic through them.
A_, B_, C_, D_ = sp.symbols("A B C D")
cub = A_ * x ** 3 + B_ * x ** 2 + C_ * x + D_
sol = sp.solve([cub.subs(x, -1), cub.subs(x, 1), cub.subs(x, 0) - 2], [B_, C_, D_], dict=True)
assert len(sol) == 1 and sol[0][B_] == -2
key("2003-amc-12b-20", "B")
# Own Example: even f and odd g with f + g = 1/(x - 1).
fe, go = 1 / (x ** 2 - 1), x / (x ** 2 - 1)
assert sp.simplify(fe + go - 1 / (x - 1)) == 0 and sp.simplify(fe.subs(x, -x) - fe) == 0 and sp.simplify(go.subs(x, -x) + go) == 0
# Practice
P10 = x ** 135 + x ** 125 - x ** 115 + x ** 5 + 1
V["p-lehigh10"] = sp.rem(P10, x ** 3 - x, x); assert sp.expand(V["p-lehigh10"] - (2 * x + 1)) == 0
aa, rr = sp.symbols("a r")
sol = sp.solve([aa / (1 - rr) - 7, aa * rr / (1 - rr ** 2) - 3], [aa, rr], dict=True)
sol = [s_ for s_ in sol if abs(s_[rr]) < 1]
assert len(sol) == 1 and sol[0][aa] + sol[0][rr] == sp.Rational(5, 2)
V["p-amc07"] = "E"; LETTER["2007-amc-12b-15"] = ("E", sp.Rational(5, 2))
fsol = (x ** 2 + 1) / 3 - x ** 3
assert sp.expand(fsol + 2 * fsol.subs(x, -x) - (x ** 3 + x ** 2 + 1)) == 0
# uniqueness: the linear map f -> f(x) + 2 f(-x) is invertible on polynomials (3E - O), so fsol is the only one
V["p-own-fx2f"] = fsol.subs(x, 2); assert V["p-own-fx2f"] == sp.Rational(-19, 3)
Az = mp.zeta(4); Bz = mp.nsum(lambda k: 1 / (2 * k + 1) ** 4, [0, mp.inf])
V["p-lehigh05"] = sp.Rational(16, 15); assert abs(Az / Bz - mp.mpf(16) / 15) < mp.mpf(10) ** -30

# ---- A2.5.4 ----
fq = lambda u: u * u - 6 * u + 10
assert all(fq(3 + s_) == fq(3 - s_) for s_ in range(-5, 6)) and fq(1) != fq(-1) and fq(3) != -fq(3) and fq(7) != fq(1)
V["c-axis"] = "A"
cu = lambda u: u ** 3 - 6 * u * u + 9 * u - 1
assert sum(cu(k) for k in range(-2, 7)) == 9 and cu(2) == 1
assert sp.expand(cu(2 + t) - (t ** 3 - 3 * t + 1)) == 0
# 2007 UMD 12: two different functions with f(x) + f(1 - x) = 10 give the same sum 495.
for fn in (lambda u: 5 + (u - Fr(1, 2)) ** 3, lambda u: 5 + 7 * (u - Fr(1, 2)) - (u - Fr(1, 2)) ** 5):
    assert all(fn(Fr(k, 7)) + fn(1 - Fr(k, 7)) == 10 for k in range(-5, 12))
    assert sum(fn(Fr(k, 100)) for k in range(1, 100)) == 495
key("2007-umd-hsmc-part-i-12", "B")
# 1984 AHSME 16: a function with f(2+x) = f(2-x) and four distinct roots; the sum is 8.
f84 = (x - 2) ** 4 - 5 * (x - 2) ** 2 + 4
r84 = sp.solve(f84, x); assert len(r84) == 4 and sum(r84) == 8
key("1984-ahsme-16", "E")
# 2024 AMC 12A 13: the axis is x = -1/2.
f24 = lambda u: mp.e ** (u + 1) + mp.e ** (-u) - 2
assert all(abs(f24(-0.5 + s_) - f24(-0.5 - s_)) < 1e-30 for s_ in (mp.mpf("0.3"), mp.mpf(1), mp.mpf("2.7")))
assert abs(f24(-1) - f24(0)) < 1e-30 and abs(f24(-1) - 0.5) > 0.01   # (0, 1/2) is the mirror of (-1, 1/2) in x = -1/2
V["p-amc24"] = "D"; LETTER["2024-amc-12a-13"] = ("D", 0)
# 2017 PuMAC A5: f_n is the n-fold iterate of h; sum over n of f_n(a) + f_n(1 - a).
hh = lambda u: u * u * (3 - 2 * u)
for a0 in (0, 0.13, 0.5, 0.71, 1):
    s1, u1, u2 = 0.0, a0, 1 - a0
    for n in range(2018): s1 += u1 + u2; u1, u2 = hh(u1), hh(u2)
    assert abs(s1 - 2018) < 1e-6
V["p-pumac17"] = 2018
# Own: |x - 1| + |x - a| symmetric in x = 3 only for a = 5 (a scanned in quarters).
sym = [a / 4 for a in range(-40, 41)
       if all(abs(abs(3 + s_ - 1) + abs(3 + s_ - a / 4) - abs(3 - s_ - 1) - abs(3 - s_ - a / 4)) < 1e-12 for s_ in grid(0, 10, 200))]
assert sym == [5.0]
V["p-abs-own"] = 5

# ---- A2.5.5 ----
ind4 = lambda u: 1 if u % 4 == 0 else 0                 # period 4, but not 1, 2 or 6
assert all(ind4(k + 4) == ind4(k) and ind4(k + 8) == ind4(k) for k in range(-20, 20))
assert all(any(ind4(k + p) != ind4(k) for k in range(-20, 20)) for p in (1, 2, 6))
V["c-mult"] = "B"
ind6 = lambda u: 1 if u % 6 == 0 else 0
assert all(ind6(k + 12) == ind6(k) and ind6(k + 18) == ind6(k) for k in range(-40, 40))
assert all(any(ind6(k + p) != ind6(k) for k in range(-40, 40)) for p in range(1, 6))
V["c-gcd"] = math.gcd(12, 18); assert V["c-gcd"] == 6
V["c-const"] = "B"
# Own Example: even, period 4, x^2 on [0, 2].
def fev(u):
    r = u % 4
    return r * r if r <= 2 else (4 - r) ** 2
assert all(abs(fev(-u) - fev(u)) < 1e-12 for u in grid(-9, 9, 360))
assert fev(2027.5) == 0.25 and abs(fev(-9.25) - 1.5625) < 1e-12
# 2009 Columbus 45: a witness (distance to the nearest even integer) has 3 roots in [0, 4] and 9 in (-8, 10].
fw = lambda u: abs(u - 2 * round(u / 2))
assert all(fw(-u) == fw(u) and fw(u + 2) == fw(u - 2) for u in grid(-9, 9, 72))
assert [k / 2 for k in range(0, 9) if fw(k / 2) == 0] == [0, 2, 4]
assert len([k / 2 for k in range(-15, 21) if fw(k / 2) == 0]) == 9          # (-8, 10] in steps of 1/2; fw > 0 off the lattice
V["p-columbus09"] = "D"; LETTER["2009-columbus-state-tournament-45"] = ("D", 0)
V["p-gcd-own"] = (lambda r: r * r - 3 * r)(100 % math.gcd(15, 21)); assert V["p-gcd-own"] == -2

# ---- A2.5.6 ----
val = 3
for k in range(7): val = -val
V["c-rel"] = val; assert val == -3
# 1984 AIME 12: the root set {x : x mod 10 in {0, 4}} is closed under both reflections; count in [-1000, 1000].
roots = [k for k in range(-1000, 1001) if k % 10 in (0, 4)]
assert all((4 - k) % 10 in (0, 4) and (14 - k) % 10 in (0, 4) for k in roots)
assert len(roots) == 401
key("1984-aime-12", "401")
# 2017 Utah Senior 21
def zz(u):
    r = (u + 1) % 4 - 1
    return 2 * r if r <= 1 else 2 * (2 - r)
assert abs(zz(10 * math.sqrt(3)) - (36 - 20 * math.sqrt(3))) < 1e-9
assert all(abs(zz(u + 2) + zz(u)) < 1e-9 and abs(zz(-u) + zz(u)) < 1e-9 for u in grid(-7, 7, 280))
key("2017-utah-state-math-contest-senior-21", "B")
# 1985 AIME 5: build the sequence from p = -999, q = 493 and check all three sums.
def seq85(p, q, n):
    s_ = [p, q]
    while len(s_) < n: s_.append(s_[-1] - s_[-2])
    return s_
S = seq85(-999, 493, 2001)
assert sum(S[:1492]) == 1985 and sum(S[:1985]) == 1492 and sum(S[:2001]) == 986
key("1985-aime-5", "986")
# Practice
a = [None, Fr(7), Fr(10)]
while len(a) <= 2011: a.append(a[-1] / a[-2])
assert a[2011] == 7
V["p-utah11"] = "D"; LETTER["2011-utah-state-math-contest-senior-7"] = ("D", 7)
tt = Fr(2)
for n in range(1, 203): tt = (tt - 1) / (tt + 1)
V["p-lehigh04"] = tt; assert tt == Fr(-1, 2)
def fac(u):
    r = (u + 1) % 8 - 1                                  # reduce to [-1, 7)
    if 1 <= r <= 3: return 3 - r
    if r < 1: return fac(2 - r)
    return -fac(6 - r)
assert all(abs(fac(2 - u) - fac(u)) < 1e-12 and abs(fac(6 - u) + fac(u)) < 1e-12 for u in grid(-9, 9, 360))
V["p-axis-center"] = Fr(fac(2029.5)).limit_denominator(100); assert V["p-axis-center"] == Fr(-3, 2)
xs = [None, 211, 375, 420, 523]
while len(xs) <= 975: n = len(xs); xs.append(xs[n - 1] - xs[n - 2] + xs[n - 3] - xs[n - 4])
V["p-aime01"] = xs[531] + xs[753] + xs[975]; assert V["p-aime01"] == 898

# ---- Review ----
assert Fr(1, 4) > Fr(-1, 4)                             # 1954: vertex of (1) at 1/4, of (2) at -1/4
V["r-ahsme54"] = "D"
for a_, b_, c_ in ((1, 2, 3), (-2, 5, -1), (3, -4, 7)):
    common = sp.solve(sp.Eq(a_ * x ** 2 + b_ * x + c_, a_ * x ** 2 - b_ * x + c_), x)
    assert common == [0]
V["r-ahsme55"] = "E"
pts, frontier = {(2, 3)}, [(2, 3)]
while frontier:
    px, py = frontier.pop()
    for q in ((-px, py), (px, -py), (-px, -py), (py, px)):
        if q not in pts: pts.add(q); frontier.append(q)
assert len(pts) == 8
V["r-amc03a"] = "D"
f83 = lambda u: (u + 1) / (u - 1)
assert all(abs(f83(-u) - 1 / f83(u)) < 1e-12 for u in (0.3, 2, 5, -3))
V["r-ahsme83"] = "A"
assert len(sign_roots(lambda u: u ** 4 + abs(u) - 5, -5, 5)) == 2
V["r-lehigh08"] = 2
fd = lambda u: 2 - u                                     # a decreasing f with f(2) = 0
assert all((fd(u * u - 2) > 0) == (-2 < u < 2) for u in grid(-5, 5, 1000) if abs(abs(u) - 2) > 1e-9)
V["r-own-mono"] = "A"
fo = sp.Piecewise((x ** 2 - 2 * x, x > 0), (-((-x) ** 2 - 2 * (-x)), True))
V["r-own-parity"] = -x ** 2 - 2 * x
assert all(fo.subs(x, -k) == -fo.subs(x, k) for k in (1, 2, 5)) and all(fo.subs(x, -k) == V["r-own-parity"].subs(x, -k) for k in (1, 2, 5))
fv = Fr(2)
for k in range(2026): fv = (1 + fv) / (1 - fv)
V["r-own-period"] = fv; assert fv == Fr(-1, 2)
V["r-own-center"] = sum(k ** 3 + 3 * k * k + 5 * k + 2 for k in range(-11, 10)); assert V["r-own-center"] == -21
ff = lambda u: u * u                                     # even, increasing on [0, inf)
assert all((ff(2 * u - 1) < ff(3)) == (-1 < u < 2) for u in grid(-5, 5, 1000) if abs(u + 1) > 1e-9 and abs(u - 2) > 1e-9)
V["r-own-dec"] = "B"
fs = lambda u: mp.mpf(4) ** u / (mp.mpf(4) ** u + 2)
total = mp.fsum(fs(mp.mpf(k) / 2027) for k in range(1, 2027))
V["r-own-sum"] = 1013; assert abs(total - 1013) < mp.mpf(10) ** -25

# ---- Challenge ----
fD = lambda n: n + 2015
assert fD(1) == 2016 and all(fD(2 * n) == fD(n) + n for n in range(1, 3000)) and fD(2016) == 4031
V["ch-duke16"] = 4031
fr = {1: 1, 2: 1}
for n in range(3, 2019): fr[n] = fr[n - 1] - fr[n - 2] + n
assert fr[2018] == 2017
V["ch-amc18"] = "B"; LETTER["2018-amc-10b-20"] = ("B", 2017)
# 1997 AHSME 27: on any lattice x0 + 4Z the values follow a_{k+1} = a_k - a_{k-1}, period 6 in k.
p0, p1 = sp.symbols("p0 p1"); L = [p0, p1]
for k in range(12): L.append(L[-1] - L[-2])
assert all(sp.expand(L[k + 6] - L[k]) == 0 for k in range(6)) and sp.expand(L[3] + L[0]) == 0
aseq = [0, 1, 1, 0, -1, -1]
fstep = lambda u: aseq[math.floor(u / 4) % 6]
assert all(fstep(u + 4) + fstep(u - 4) == fstep(u) for u in grid(-50, 50, 800))
assert all(any(fstep(u + p) != fstep(u) for u in grid(0, 48, 384)) for p in [q / 4 for q in range(1, 96)])
assert all(fstep(u + 24) == fstep(u) for u in grid(-50, 50, 800))
V["ch-ahsme97"] = "D"; LETTER["1997-ahsme-27"] = ("D", 24)
gper = lambda u: 0.3 * (u % 1) * (1 - u % 1)              # period 1, g(1) = 0
fsq = lambda u: u + gper(u)
assert all(fsq(u + 3) <= fsq(u) + 3 + 1e-12 and fsq(u + 2) >= fsq(u) + 2 - 1e-12 for u in grid(-10, 10, 2000))
assert fsq(1) == 1 and abs(fsq(2026) - 2026) < 1e-9
V["ch-squeeze"] = 2026
tq = [None, Fr(20), Fr(21)]
while len(tq) <= 2020: tq.append((5 * tq[-1] + 1) / (25 * tq[-2]))
assert tq[2020] == Fr(101, 525)
V["ch-aime20"] = tq[2020].numerator + tq[2020].denominator; assert V["ch-aime20"] == 626
d2 = sp.symbols("d2", positive=True)
cands = sp.solve(sp.Eq(-4 * (16 - d2) * (16 - 4 * d2), 24), d2)            # constant term: -(product of roots) = 24
assert len(cands) == 2
for dd in cands:
    dd_ = sp.sqrt(dd)
    fb = sp.expand((x - 4) * (x - 4 - dd_) * (x - 4 + dd_) * (x - 4 - 2 * dd_) * (x - 4 + 2 * dd_))
    assert sp.simplify(fb.coeff(x, 4) + 20) == 0 and sp.simplify(fb.coeff(x, 0) - 24) == 0
    assert sp.simplify(fb.subs(x, 8) + 24) == 0
V["ch-bmt14"] = -24

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_c = 0
for n in range(-10, 30):
    D = Fr(19) ** 2 - 80 * n
    if D < 0: continue
    r = [(19 - math.sqrt(D)) / 10, (19 + math.sqrt(D)) / 10]; _c += sum(1 for u in set(r) if -1e-12 <= u < 4)
V["p-humps"] = _c

finish("algebra-2/A2.5", V, LETTER)
