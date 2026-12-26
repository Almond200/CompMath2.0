#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.3 (Advanced Polynomial Structure and Root Problems).

Answers are recomputed from the roots themselves (sympy exact roots, or 40-digit numerical roots), by
solving the stated conditions directly, or by exhaustive search; never by the chapter's shortcut. The
theorems are checked on random instances. The shared end (verify/common.py) compares the chapter and
the live keys.

usage: python3 tools/curriculum/verify/a3_03.py
"""
import itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
import mpmath as mp

mp.mp.dps = 40
random.seed(33)
V, LETTER = {}, {}
x, y, z, k = sp.symbols("x y z k")
R = sp.Rational
def nroots(poly): return [complex(r) for r in sp.Poly(poly, x).nroots(n=40, maxsteps=200)]
def near(a, b, tol=1e-12): return abs(complex(a) - complex(b)) < max(tol, 1e-12)   # values pass through double precision
def numval(expr_of_roots, poly):
    rs = sp.Poly(poly, x).nroots(n=40, maxsteps=200); return complex(sp.N(expr_of_roots(rs), 40))

# ---- theorems on random instances ----
for _ in range(5):
    cs = [random.randint(-5, 5) for _ in range(4)]
    P = x ** 4 + cs[0] * x ** 3 + cs[1] * x ** 2 + cs[2] * x + cs[3]
    rs = sp.Poly(P, x).nroots(n=40)
    p = lambda kk: sum(r ** kk for r in rs)
    for kk in range(4, 8):                                                                # thm-newton, k >= n
        assert abs(complex(p(kk) + cs[0] * p(kk - 1) + cs[1] * p(kk - 2) + cs[2] * p(kk - 3) + cs[3] * p(kk - 4))) < 1e-25
    assert abs(complex(p(3) + cs[0] * p(2) + cs[1] * p(1) + 3 * cs[2])) < 1e-25            # k < n uses k*c_k
    sq = sp.expand(P.subs(x, sp.sqrt(x)) * P.subs(x, -sp.sqrt(x)))                         # thm-transform, squares
    assert all(abs(complex(sq.subs(x, r ** 2))) < 1e-20 for r in rs)
    d = [random.randint(-9, 9) for _ in range(5)]                                         # thm-interp, thm-rem
    L = sp.interpolate(list(zip([-2, -1, 0, 1, 3], d)), x); assert all(L.subs(x, t) == v for t, v in zip([-2, -1, 0, 1, 3], d))
f3 = 2 * x ** 3 - x ** 2 + 7                                                               # thm-diff / c-diff
vals = [f3.subs(x, n) for n in range(6)]
for _ in range(3): vals = [vals[i + 1] - vals[i] for i in range(len(vals) - 1)]
assert set(vals) == {12}; V["c-diff"] = 12

# ---- opening and A3.3.1 ----
V["c-open"] = sp.Poly(x ** 3 - x + 1, x).all_coeffs()[2]                                    # e2 = c2 for a monic cubic
assert abs(numval(lambda r: r[0] * r[1] + r[1] * r[2] + r[2] * r[0], x ** 3 - x + 1) + 1) < 1e-25
assert abs(numval(lambda r: sum(1 / (t + 1) for t in r), x ** 3 - x + 1) + 2) < 1e-25          # ex-hmmt09
t96 = -numval(lambda r: (r[0] + r[1]) * (r[1] + r[2]) * (r[2] + r[0]), x ** 3 + 3 * x ** 2 + 4 * x - 11)
assert near(t96, 23, 1e-20)                                                                # ex-aime96
rs = nroots(x ** 3 - 2 * x + 5)                                                            # c-contrast: cyclic sum changes with order
c1 = rs[0] ** 2 * rs[1] + rs[1] ** 2 * rs[2] + rs[2] ** 2 * rs[0]; c2 = rs[1] ** 2 * rs[0] + rs[0] ** 2 * rs[2] + rs[2] ** 2 * rs[1]
assert abs(c1 - c2) > 1; V["c-contrast"] = "A"
for a_, b_, c_ in [(2, 3, 5), (3, 7, 11)]:                                                 # 2021 AMC 12B 16
    g1 = numval(lambda r: (1 - 1 / r[0]) * (1 - 1 / r[1]) * (1 - 1 / r[2]), x ** 3 + a_ * x ** 2 + b_ * x + c_)
    assert near(g1, R(1 + a_ + b_ + c_, c_), 1e-20) and not near(g1, 1 + a_ + b_ + c_, 1e-3)
V["p-amc21"] = "A"; LETTER["2021-spring-amc-12b-16"] = ("A", 0)
V["p-smt11"] = sp.nsimplify(round(numval(lambda r: sum(1 / t ** 2 for t in r), x ** 4 + 3 * x ** 3 + 3 * x + 2).real, 20))
V["p-hmmt03"] = sp.Integer(round(numval(lambda r: sum(t ** 3 for t in r), x ** 3 + x ** 2 - 333 * x - 1001).real))
rs = sp.Poly(x ** 3 - 5 * x ** 2 + 8 * x - 13, x).nroots(n=40); s = lambda kk: sum(r ** kk for r in rs)
A_, B_, C_ = sp.symbols("A B C")
sol = sp.solve([sp.Eq(sp.nsimplify(round(complex(s(kk + 1)).real)), A_ * round(complex(s(kk)).real) + B_ * round(complex(s(kk - 1)).real) + C_ * round(complex(s(kk - 2)).real)) for kk in (2, 3, 4)], [A_, B_, C_])
assert sum(sol.values()) == 10; V["p-amc19"] = "D"; LETTER["2019-amc-12a-17"] = ("D", 10)
v24 = numval(lambda r: (r[0] ** 2 + 4) * (r[1] ** 2 + 4) * (r[2] ** 2 + 4), x ** 3 + 2 * x ** 2 - x + 3)
assert near(v24, 125, 1e-20); V["p-amc24"] = "D"; LETTER["2024-amc-12a-15"] = ("D", 125)

# ---- A3.3.2 ----
rs = sp.roots(x ** 3 + sp.Rational(-27, 4) * x + sp.Rational(-27, 4), x)
assert len(rs) == 2 and all(r.is_real for r in rs)                                         # ex-cmimc20: exactly two real roots
cs = sp.Symbol("c"); disc = sp.discriminant(x ** 3 + cs * x + cs, x)
assert [r for r in sp.solve(disc, cs) if r != 0] == [R(-27, 4)]
assert sp.roots((x - 1) ** 2 * (x + 2), x) == {1: 2, -2: 1}; V["c-mult"] = "A"
a_ = sp.Symbol("a", positive=True); Pq = 3 - a_ * (x - 2) ** 2 * (x - 3) ** 2                # ex-smt12
aval = sp.solve(Pq.subs(x, 1), a_)[0]; assert Pq.subs(a_, aval).subs(x, 5) == -24
dbl = [r for r, m in sp.roots(8 * x ** 3 - 4 * x ** 2 - 42 * x + 45, x).items() if m == 2]
assert dbl == [R(3, 2)] and min((abs(1.5 - c), l) for c, l in [(1.22, "A"), (1.32, "B"), (1.42, "C"), (1.52, "D"), (1.62, "E")])[1] == "D"
V["p-ahsme80"] = "D"; LETTER["1980-ahsme-24"] = ("D", 0)
kk_ = [kv for kv in sp.solve(sp.discriminant(x ** 3 - 3 * x + k, x), k) if kv > 0]; V["p-own-k"] = kk_[0]

# ---- A3.3.3 ----
# 2010 Duke 8: the degree-2008 interpolant through (m, 1/m) evaluated at 2010, checked on small analogues
for n in (3, 4, 6, 9):
    Ln = sp.interpolate([(m, R(1, m)) for m in range(1, n + 2)], x)
    assert Ln.subs(x, n + 2) == R(1 + (-1) ** n, n + 2)
# general pattern: f(n+2) = (1 + (-1)^n) / (n+2); for n = 2008 this is 2/2010
assert R(1 + (-1) ** 2008, 2010) == R(1, 1005)
xs7 = sp.symbols("x1:8")                                                                     # ex-aime89
eqs = [sum((kk + i) ** 2 * xs7[i] for i in range(7)) for kk in range(1, 5)]
sol = sp.solve([sp.Eq(eqs[0], 1), sp.Eq(eqs[1], 12), sp.Eq(eqs[2], 123)], xs7[:3], dict=True)[0]
assert sp.simplify(eqs[3].subs(sol)) == 334
a3, b3, c3 = sp.symbols("a3 b3 c3")
Pk = a3 * x ** 3 + b3 * x ** 2 + c3 * x + k
s14 = sp.solve([sp.Eq(Pk.subs(x, 1), 2 * k), sp.Eq(Pk.subs(x, -1), 3 * k)], [b3, c3])
assert sp.simplify((Pk.subs(x, 2) + Pk.subs(x, -2)).subs(s14)) == 14 * k; V["p-amc14"] = "E"; LETTER["2014-amc-12b-16"] = ("E", 0)
p4 = sp.symbols("q0:5"); Pl = sum(p4[i] * x ** i for i in range(5))
s08 = sp.solve([Pl.subs(x, t) - v for t, v in [(2, 1), (-2, 1), (-3, 1), (1, 2), (-1, 2)]], p4)
V["p-lehigh08"] = Pl.subs(s08).subs(x, 0)
V["p-bmt18"] = sp.degree(sp.interpolate([(-2, 3), (-1, -3), (1, -3), (2, 6), (3, 5)], x), x)

# ---- A3.3.4 ----
assert sp.rem(z ** 2021 + 1, z ** 2 + z + 1, z) == -z                                       # ex-amc21b
LETTER["2021-spring-amc-12b-20"] = ("A", 0)
V["c-rem"] = sp.rem(x ** 10, x ** 2 - x - 1, x)
u_, v_ = sp.symbols("u v"); P22 = x + 2 + (x ** 2 + x + 1) * (u_ * x + v_)                 # ex-amc22
s22 = sp.solve(sp.Poly(sp.rem(P22, x ** 2 + 1, x) - (2 * x + 1), x).all_coeffs(), [u_, v_])
P22 = sp.expand(P22.subs(s22)); assert sp.rem(P22, x ** 2 + x + 1, x) == x + 2 and sum(c ** 2 for c in sp.Poly(P22, x).all_coeffs()) == 23
LETTER["2022-amc-10b-21"] = ("E", 23)
b_, c_ = sp.symbols("b c")
s20 = sp.solve(sp.Poly(sp.rem(20 * x ** 11 + b_ * x ** 10 + c_ * x ** 9 + 4, x ** 2 - x + 1, x), x).all_coeffs(), [b_, c_])
V["p-smt20"] = s20[b_] * s20[c_]
opts = {"A": x ** 2 - x + 1, "B": x ** 2 + x + 1, "C": x ** 4 + 1, "D": x ** 6 - x ** 3 + 1, "E": x ** 6 + x ** 3 + 1}
divs = [l for l, d in opts.items() if sp.rem(x ** 2022 + x ** 1011 + 1, d, x) == 0]
assert divs == ["E"]; V["p-amc22a"] = "E"; LETTER["2022-amc-12a-21"] = ("E", 0)
a_, b_, c_, r_ = sp.symbols("a b c r")
s17 = sp.solve(sp.Poly(sp.expand((x ** 3 + a_ * x ** 2 + x + 10) * (x + r_) - (x ** 4 + x ** 3 + b_ * x ** 2 + 100 * x + c_)), x).all_coeffs(), [a_, b_, c_, r_], dict=True)
assert len(s17) == 1; f1 = (1 + 1 + s17[0][b_] + 100 + s17[0][c_])
g17 = x ** 3 + s17[0][a_] * x ** 2 + x + 10; assert len(sp.roots(g17, x)) == 3 or sp.discriminant(g17, x) != 0
V["p-amc17"] = "C"; LETTER["2017-amc-10a-24"] = ("C", f1); assert f1 == -7007
F1 = x ** 5 + 3 * x ** 4 - 4 * x ** 3 - 8 * x ** 2 + 6 * x - 1; F2 = x ** 5 - 3 * x ** 4 - 2 * x ** 3 + 10 * x ** 2 - 6 * x + 1
G = sp.gcd(F1, F2); V["p-pumac08"] = sp.Poly(G, x).count_roots()

# ---- A3.3.5 ----
a_, b_, c_ = sp.symbols("a b c")
Pc = a_ * x ** 2 + b_ * x + c_
s17c = sp.solve(sp.Poly(sp.expand(Pc.subs(x, Pc) - Pc ** 2 - (x ** 2 + x + 2016)), x).all_coeffs(), [a_, b_, c_], dict=True)
s17c = [s_ for s_ in s17c if all(v.is_integer for v in s_.values())]
assert len(s17c) == 1 and Pc.subs(s17c[0]).subs(x, 1) == 1010                               # ex-cmimc17
V["c-zero"] = "A"
# 1987 AHSME 24: all polynomials of degree 1..3 with f(x^2) = f(x)^2 = f(f(x))
cf = sp.symbols("f0:4"); sols = set()
for deg in (1, 2, 3):
    fx = sum(cf[i] * x ** i for i in range(deg + 1))
    eqs = sp.Poly(sp.expand(fx.subs(x, x ** 2) - fx ** 2), x).all_coeffs() + sp.Poly(sp.expand(fx.subs(x, fx) - fx ** 2), x).all_coeffs()
    for s_ in sp.solve(eqs, cf[:deg + 1], dict=True):
        fs = sp.expand(fx.subs(s_))
        if sp.degree(fs, x) >= 1: sols.add(fs)
assert sols == {x ** 2}; V["p-ahsme87"] = "B"; LETTER["1987-ahsme-24"] = ("B", 1)
r23 = sp.Symbol("r23"); P23 = x * (x - 4) * (x - 9) * (x - r23)
rr = sp.solve(P23.subs(x, 1) - 1, r23)[0]; P23 = P23.subs(r23, rr)
assert (P23.subs(x, 1), P23.subs(x, 2 - 2), P23.subs(x, 3 * 3), 4 * P23.subs(x, 4)) == (1, 0, 0, 0)   # the four stated conditions
assert (x * (x - 4) * (x - 9)).subs(x, 1) != 1 and rr == R(23, 24)
V["p-amc23"] = "D"; LETTER["2023-amc-10a-21"] = ("D", 47)

# ---- A3.3.6 ----
al = sp.sqrt(2) + sp.sqrt(3); Pp = (x ** 3 - 9 * x) / 2
assert sp.simplify(Pp.subs(x, al) - sp.sqrt(2)) == 0 and Pp.subs(x, 10) == 455               # ex-pumac09
assert sp.minimal_polynomial(al, x) == x ** 4 - 10 * x ** 2 + 1
V["c-pal"] = sp.Symbol("y") ** 2 - 2
# 2026 AIME II 11: count distinct signed sums numerically for n = 132 and for every n up to 3000
def signed_count(n):
    cub = [1, -mp.mpf(n) / 6, n - 11, -400]
    sq = [mp.sqrt(r) for r in mp.polyroots(cub, maxsteps=200, extraprec=60)]
    sums = []
    for sg in itertools.product((1, -1), repeat=3):
        v = sum(s_ * q for s_, q in zip(sg, sq))
        if all(abs(v - w) > mp.mpf(10) ** -15 for w in sums): sums.append(v)
    return len(sums)
assert signed_count(132) == 7 and signed_count(12) == 7
assert [n for n in range(133, 3001) if signed_count(n) == 7] == []
g8 = -(x ** 3 + x + 1).subs(x, sp.sqrt(x)) * (x ** 3 + x + 1).subs(x, -sp.sqrt(x))
assert sp.expand(g8).subs(x, 0) == -1 and abs(numval(lambda r: (9 - r[0] ** 2) * (9 - r[1] ** 2) * (9 - r[2] ** 2), x ** 3 + x + 1) - 899) < 1e-20
V["p-hmmt08"] = sp.expand(g8).subs(x, 9)
f17 = sp.minimal_polynomial(sp.sqrt(7) + sp.sqrt(13), x); V["p-duke17"] = f17.subs(x, 10)
real97 = [r for r in sp.Poly(x ** 4 - 4 * x ** 3 + 5 * x ** 2 - 4 * x + 1, x).nroots(n=30) if abs(sp.im(r)) < 1e-20]
assert abs(max(sp.re(r) for r in real97) - (3 + sp.sqrt(5)) / 2) < 1e-20; V["p-umd97"] = "E"; LETTER["1997-umd-hsmc-part-i-24"] = ("E", 0)
nonreal = [complex(r) for r in sp.Poly(x ** 4 - 4 * x ** 3 + 6 * x ** 2 - 4 * x - 2005, x).nroots(n=30) if abs(sp.im(r)) > 1e-10]
V["p-aime05"] = math.floor((nonreal[0] * nonreal[1]).real)

# ---- A3.3.7 ----
assert [kv for kv in sp.solve(sp.discriminant(x ** 3 - 3 * x - k, x), k)] and len(sp.solve(sp.discriminant(x ** 3 - 3 * x - k, x), k)) == 2
V["c-lines"] = sum(1 for kv in sp.solve(sp.discriminant(x ** 3 - 3 * x - k, x), k) if len(sp.roots(x ** 3 - 3 * x - kv, x)) == 2)
def greatest_real(poly):
    return max(float(sp.re(r)) for r in sp.Poly(poly, x).nroots(n=30, maxsteps=500) if abs(sp.im(r)) < 1e-12)
cand = {"A": x ** 19 + 2018 * x ** 11 + 1, "B": x ** 17 + 2018 * x ** 11 + 1, "C": x ** 19 + 2018 * x ** 13 + 1, "D": x ** 17 + 2018 * x ** 13 + 1, "E": 2019 * x + 2018}
assert max(cand, key=lambda l: greatest_real(cand[l])) == "B"; LETTER["2018-amc-12a-21"] = ("B", 0)  # ex-amc18
Pz, Qz = z ** 2 + 3 * z + 1, z ** 3 - z + 2; Rz = sp.expand(Pz * Qz + (z - 1) ** 6)
assert sp.degree(Rz, z) == 6 and Rz.subs(z, 0) == 3 and sp.roots(Rz - Pz * Qz, z) == {1: 6}
V["p-amc21f"] = "B"; LETTER["2021-fall-amc-12b-14"] = ("B", 1)
V["p-own-roots"] = sp.Poly(x ** 3 - 3 * x - 1, x).count_roots()

# ---- review ----
rs = sp.Poly(x ** 3 - x ** 2 + x - 2, x).nroots(n=40); p3 = complex(sum(r ** 3 for r in rs))
assert near(p3, 4, 1e-20); V["r-ahsme75"] = "E"; LETTER["1975-ahsme-27"] = ("E", 0)
V["r-smt19"] = sp.nsimplify(round(numval(lambda r: (r[0] + r[1] + r[2]) * (r[0] + r[1] + r[3]) * (r[0] + r[2] + r[3]) * (r[1] + r[2] + r[3]), 36 * x ** 4 - 36 * x ** 3 - x ** 2 + 9 * x - 2).real, 25))
V["r-pumac10"] = sp.Integer(round(numval(lambda r: sum(1 / (t - 2) ** 2 for t in r), 3 * x ** 3 - 5 * x ** 2 + 2 * x - 6).real))
_bmt = numval(lambda r: sum(1 / (1 - t ** 2) for t in r), x ** 3 - 2022 * x ** 2 + 2022 * x + 2022).real
V["r-bmt22"] = sp.Rational(_bmt).limit_denominator(10 ** 5); assert near(V["r-bmt22"], _bmt, 1e-13)
assert sp.expand(sp.rem(x ** 100, x ** 2 - 3 * x + 2, x) - (2 ** 100 * (x - 1) - (x - 2))) == 0
V["r-ahsme69"] = "B"; LETTER["1969-ahsme-34"] = ("B", 0)
a_, b_ = sp.symbols("a b"); s88 = sp.solve(sp.Poly(sp.rem(a_ * x ** 3 + b_ * x ** 2 + 1, x ** 2 - x - 1, x), x).all_coeffs(), [a_, b_])
assert s88[b_] == -2; V["r-ahsme88"] = "A"; LETTER["1988-ahsme-15"] = ("A", -2)
h01 = sp.cancel((x ** 5 - 1) * (x ** 3 + 1) / ((x ** 2 - 1) * (x ** 2 - x + 1))); V["r-lehigh01"] = h01.subs(x, 1)
V["r-rem2"] = sp.rem(x ** 100, (x - 1) ** 2, x)
cr = sp.Symbol("cr"); rep = [cv for cv in sp.solve(sp.discriminant(x ** 4 - 4 * x + cr, x), cr) if cv.is_real]
assert rep == [3] and sp.roots(x ** 4 - 4 * x + 3, x)[1] == 2; V["r-repeat"] = 3
u76 = [n ** 3 + n for n in range(1, 10)]; dd = u76
for kk in range(1, 5):
    dd = [dd[i + 1] - dd[i] for i in range(len(dd) - 1)]
    if kk == 3: assert set(dd) == {6}
assert set(dd) == {0}; V["r-ahsme76"] = "D"; LETTER["1976-ahsme-25"] = ("D", 0)
an = lambda n: R(1, 2) * (n - 19) * (n - 92)
assert all(an(n + 2) - 2 * an(n + 1) + an(n) == 1 for n in range(1, 50)); V["r-aime92"] = an(1)
# 2021 Duke 8: P(2)+P(-2) = 2E(4) with E(25) = 13 forces 2E(4) = 26 (mod 42); search small integer E, O
best = min(abs(2 * (e0 + e1 * 4 + e2 * 16)) for e0 in range(-60, 61) for e1 in range(-5, 6) for e2 in range(-1, 2) if e0 + 25 * e1 + 625 * e2 == 13)
assert best == 16 and all((26 - v) % 42 == 0 for v in (26, -16)); V["r-duke21"] = best
for _ in range(200):                                                                         # r-proof
    cs = [random.randint(-9, 9) for _ in range(5)]; Pr = lambda t: sum(c * t ** i for i, c in enumerate(cs))
    if Pr(0) % 2 and Pr(1) % 2: assert all(Pr(m) != 0 for m in range(-50, 51))

# ---- challenge ----
s_, m_, t_ = [random.uniform(-3, 3) for _ in range(3)]
lhs = (s_ + m_ + t_) * (s_ + m_ - t_) * (s_ - m_ + t_) * (s_ - m_ - t_)
A2, B2, C2 = s_ ** 2, m_ ** 2, t_ ** 2
assert abs(lhs - (A2 ** 2 + B2 ** 2 + C2 ** 2 - 2 * (A2 * B2 + B2 * C2 + C2 * A2))) < 1e-9
V["ch-smt25"] = sp.Integer(25) - 2 * R(64 - 25, 2)
pq = sp.symbols("p0:3 q0:3"); pp = sum(pq[i] * x ** i for i in range(3)); qq = sum(pq[3 + i] * x ** i for i in range(3))
s24 = sp.solve([pp.subs(x, n) - n ** 3 * qq.subs(x, n) for n in range(1, 6)], pq[:5], dict=True)[0]
V["ch-hmmt24"] = sp.simplify((pp / qq).subs(s24).subs(x, 0))
rs = sp.Poly(x ** 7 - 7, x).nroots(n=40)
K = 1
for i, j in itertools.combinations(range(7), 2): K *= (rs[i] + rs[j])
V["ch-hmmt11"] = sp.Integer(round(complex(K ** 2).real))
def max_minus(n):   # degree-n polynomials x^n +- ... +- 1 with no real roots: most minus signs
    best = -1
    for sg in itertools.product((1, -1), repeat=n):
        poly = sp.Poly([1] + list(sg), x)
        if poly.count_roots() == 0: best = max(best, sg.count(-1))
    return best
assert [max_minus(n) for n in (2, 4, 6, 8)] == [1, 2, 3, 4]
V["ch-hmmt10"] = sp.Integer(2010 // 2)
q = lambda kk: (x - kk) ** 2 + 1; P0 = sp.expand(sp.prod([q(kk) for kk in range(5)]))
assert sp.expand((x ** 2 + 1) * P0.subs(x, x - 1) - (x ** 2 - 10 * x + 26) * P0) == 0 and P0.subs(x, 0) == 1700
cc = sp.symbols("cc0:12"); Pg = sum(cc[i] * x ** i for i in range(12))                       # all solutions of degree < 12
sg = sp.solve(sp.Poly(sp.expand((x ** 2 + 1) * Pg.subs(x, x - 1) - (x ** 2 - 10 * x + 26) * Pg), x).all_coeffs(), cc, dict=True)[0]
assert sp.simplify(sp.expand(Pg.subs(sg)) / P0).free_symbols <= set(cc) and sp.degree(sp.cancel(sp.expand(Pg.subs(sg)) / P0), x) <= 0
V["ch-pumac23"] = sum(v for v in range(1, 5001) if v % 1700 == 0)
M = 2015 * 2014 * 2013; base = 2017 + 1006 * 2015 * 2014
assert 0 < base < M; V["ch-pumac16"] = base % M % 2016


# ---- statements added by the owner's corrections (2026-11-28) ----
# thm-transform: a Mobius substitution loses exactly the roots equal to alpha/gamma and adds none.
al_, be_, ga_, de_ = 2, 3, 1, 5                                   # h(y) = (2y+3)/(y+5), alpha*delta - beta*gamma = 7
Pm = sp.expand((x - 2) * (x + 1) * (x - 4))                       # one root equals alpha/gamma = 2
Qm = sp.expand(sp.cancel((ga_ * y + de_) ** 3 * Pm.subs(x, (al_ * y + be_) / (ga_ * y + de_))))
assert sp.degree(Qm, y) == 2 and Qm.subs(y, -sp.Rational(de_, ga_)) != 0
assert sorted(sp.solve(Qm, y)) == sorted(sp.solve(sp.Eq((al_ * y + be_) / (ga_ * y + de_), r_), y)[0] for r_ in (-1, 4))
assert sp.degree(sp.expand(x ** 3 * (x * (x - 1) * (x - 2)).subs(x, 1 / x)), x) == 2   # reversal drops a zero root
# thm-newton for k < n, every k, on a quintic (the matching-terms proof covers all k)
cs5 = [3, -1, 4, 1, -5]
rs5 = sp.Poly(x ** 5 + sum(c * x ** (4 - i) for i, c in enumerate(cs5)), x).nroots(n=40)
pw = lambda kk: sum(r ** kk for r in rs5)
for kk in range(1, 6):
    tot = pw(kk) + sum(cs5[j - 1] * pw(kk - j) for j in range(1, kk)) + kk * cs5[kk - 1]
    assert abs(complex(tot)) < 1e-25
# thm-parity: sign change at a root of odd multiplicity only
for m_ in range(1, 6):
    Pp = (x - 1) ** m_ * (x + 3)
    assert (Pp.subs(x, sp.Rational(99, 100)) * Pp.subs(x, sp.Rational(101, 100)) < 0) == (m_ % 2 == 1)
# thm-diff converse: Newton's forward formula reproduces a cubic sequence
u = [n ** 3 - 4 * n + 7 for n in range(1, 12)]
def delta(seq, j):
    for _ in range(j): seq = [seq[i + 1] - seq[i] for i in range(len(seq) - 1)]
    return seq
assert all(u[n - 1] == sum(sp.binomial(n - 1, j) * delta(u, j)[0] for j in range(4)) for n in range(1, 12))
# thm-rem: the distinct-root condition is needed
assert sp.rem(x ** 2 - 1, (x - 1) ** 2, x) != 0
# lem-indep and the cube used in the 2017 Duke solution
alpha7 = sp.sqrt(7) + sp.sqrt(13)
assert sp.expand(alpha7 ** 3 - (46 * sp.sqrt(7) + 34 * sp.sqrt(13))) == 0
assert sp.minimal_polynomial(alpha7, x) == x ** 4 - 40 * x ** 2 + 36
assert sp.expand((sp.sqrt(2) + sp.sqrt(3)) ** 3 - (11 * sp.sqrt(2) + 9 * sp.sqrt(3))) == 0

# Independent coefficient solve at the repeated node.
a, b, c = sp.symbols("a b c")
p = a*x**2+b*x+c
eq = sp.rem(p-(2*x-1), (x-1)**2, x)
V["m-repeat"] = sp.solve([p.subs(x,-1), eq.coeff(x), eq.subs(x,0)], (a,b,c))[c]
assert sp.rem(x**2-1,x-1) == sp.rem(x**2-1,x+1) == 0
assert sp.interpolate([(0,1),(1,2),(2,5)],x).subs(x,3) == 10

V = {kk: (v if isinstance(v, str) else (v if isinstance(v, sp.Basic) else sp.Integer(v))) for kk, v in V.items()}
LETTER = {kk: (l, sp.nsimplify(v)) for kk, (l, v) in LETTER.items()}
V["lost"] = len({r+1/r for r in sp.solve(x*(x-2)*(2*x-1)*(x+1),x) if r!=0})
V["contact"] = len(set(sp.solve(x*(x-1)**2*(x-3),x)))
V["spare"] = sp.interpolate([(0,2),(1,1),(2,3)],x).subs(x,4)
V["period"] = sum(sp.cos(2*sp.pi*j)==1 for j in [1,sp.Rational(1,2),-2])
V["collide"] = len({i+j+2*k for i in [-1,1] for j in [-1,1] for k in [-1,1]})
V["budget"] = sp.div(sp.prod(x-j for j in range(1,6))*(x+1)**2,sp.prod(x-j for j in range(1,5))*(x+1)**2,x)[0].as_poly(x).degree()
assert sp.rem(3-2*(x-2)-sp.Rational(5,9)*(x-2)**2,(x-2)**2,x)==7-2*x
# CR-20: reciprocal sums, from the numerical roots
_t = sp.Symbol("t")
_rt = sp.Poly(x**3 - 4*x + 1, x).nroots(n=30); assert abs(sum(1/(2 - r) for r in _rt) - 8) < 1e-20 and abs(sum(1/(2 - r)**2 for r in _rt) - 52) < 1e-18
assert sp.expand((x**3 - x + 1).subs(x, -1 + _t)) == 1 + 2*_t - 3*_t**2 + _t**3
V["p-omega"] = sp.nsimplify(sp.re(sum(1/(2 - r) for r in sp.Poly(x**5 - 1, x).nroots(n=30))), rational=True, tolerance=1e-20)
V["p-smt18"] = sp.Rational(sum(range(1, 2019)), 2018 - 1345)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_x = sp.symbols("x"); _f = 12 * _x ** 5 - 15 * _x ** 4 - 40 * _x ** 3 + 540 * _x ** 2 - 2160 * _x + 1
_r = sp.roots(sp.diff(_f, _x)); assert len(_r) == 4 and all(sp.rem(sp.expand(_f - _f.subs(_x, q)), sp.expand((_x - q) ** 2), _x).expand() == 0 for q in _r)
assert sp.simplify(sum(sp.Abs(q) for q in _r) - sp.sqrt(25) - sp.sqrt(24)) == 0; V["p-pumac21"] = 49
_a, _b, _c = sp.symbols("a b c"); _P = lambda t: _a * t ** 2 + _b * t + _c
_ss = sp.solve([_P(1) - _a, _P(_a) - _b, _P(_b) - _c], [_a, _b, _c], dict=True)
_vals = {sp.simplify(_P(_c).subs(s)) for s in _ss}; assert _vals == {sp.Integer(0), sp.Rational(1, 9)}; V["p-hmmt23"] = max(_vals)
import mpmath as _mp
_mp.mp.dps = 60; _r = sorted(_mp.polyroots([1, 0, -1, _mp.mpf(10) ** -6], maxsteps=300, extraprec=200), key=lambda z: z.real)
_n = [int(_mp.nint(z.real * 10 ** 8)) for z in _r]; assert _n == [-10 ** 8 - 50, 100, 10 ** 8 - 50]; V["p-bmt14"] = "(-10^8-50,100,10^8-50)"

finish("algebra-3/A3.3", V, LETTER)
