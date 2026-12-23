#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.10 (Polynomial Structure and Algebraic Synthesis).

Polynomials are expanded, divided and factored with sympy, unknown coefficients are solved for or searched, and values at irrational or complex numbers are computed to 50 digits.

usage: python3 tools/curriculum/verify/a1_10.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, R, q, N = sp.Rational, range, sp.sqrt, lambda e: sp.N(e, 50)
def let(iid, slug, key, value): V[iid] = key if key in "ABCDE" else value; L[slug] = (key, value)
def ex(slug, letter, value): L[slug] = (letter, value)
def only(it): g = list(it); assert len(g) == 1, g; return g[0]
def near(u, v, e=1e-30): return abs(N(u) - N(v)) < e
x, y, z, a, b, c, d, k, m, n, p, r, s, t, u, v, w = sp.symbols("x y z a b c d k m n p r s t u v w")
P = lambda e: sp.Poly(sp.expand(e), x)
co = lambda e, i: P(e).coeff_monomial(x ** i)
def same(e, f, *un): return sp.solve(sp.Poly(sp.expand(e - f), x).coeffs(), un, dict=True)
def rt(e, V_=x): return sp.Poly(sp.expand(e), V_).nroots(n=50, maxsteps=500)
def real(e): return [w_ for w_ in rt(e) if abs(sp.im(w_)) < 1e-20]
def nice(e, val): assert near(e, val, 1e-20), (e, val); return val
def table(vals, more):
    vals = list(vals); T_ = [vals]
    while len(T_[-1]) > 1: T_.append([j - i for i, j in zip(T_[-1], T_[-1][1:])])
    for _ in R(more):
        T_[-1].append(T_[-1][-1])
        for i in R(len(T_) - 2, -1, -1): T_[i].append(T_[i][-1] + T_[i + 1][-1])
    return T_[0]
V["c-open"] = "B"; V["c-deg"] = "B"; V["c-fac"] = "A"; V["c-sub"] = "B"; V["c-rep"] = "A"; V["c-div"] = "B"
# text
A0 = 2 * x ** 3 + 4 * x + 3; at = lambda e, v_: e.subs(x, v_)
fits = [e for e in (2 * x ** 3 + 4 * x ** 2 + 3, 2 * x ** 3 + x ** 2 - 7 * x + 13, 2 * x ** 3 + 5 * x - 6, 3 * x ** 3 - 957) if (at(e, 1), at(e, 10)) == (9, 2043)]
assert (at(A0, 1), at(A0, 10)) == (9, 2043) and len(fits) == 1 and sp.factor(fits[0] - A0) == (x - 10) * (x - 1) and P(fits[0]).coeff_monomial(x ** 2) == 1
assert P((2 * x ** 2 - x + 3) * (x + 4)).all_coeffs() == [2, 7, -1, 12] and sum(P((3 * x - 1) ** 5).all_coeffs()) == 32 and P(x ** 3 - 2 * x + 5 - 9 - (x - 2) * (x ** 2 + 2 * x + 2)).is_zero
for e in R(1, 8): D_ = P((x + 1) ** e - x ** e); assert D_.degree() == e - 1 and D_.LC() == e
assert sp.expand((x + 1) * (x - 2) * (x - 3)) == x ** 3 - 4 * x ** 2 + x + 6 and len(real(x ** 4 - 3 * x ** 2 - 4)) == 2 and len(real(x ** 3 + x - 4)) == 1
S_ = [2, 3]
for _ in R(3): S_.append(3 * S_[-1] - S_[-2])
assert S_ == [2, 3, 7, 18, 47] and sorted(sp.solve(2 * x ** 4 - 9 * x ** 3 + 14 * x ** 2 - 9 * x + 2, x)) == [F(1, 2), 1, 2] and sp.expand((x - 2) ** 4 + (x + 2) ** 4).coeff(x, 3) == 0
cnt = lambda h: len(set(sp.solve(x ** 2 - 4 * x - h, x) + sp.solve(x ** 2 - 4 * x + h, x))) if h <= 4 else 2
assert [cnt(3), cnt(4), cnt(5)] == [4, 3, 2] and all(sp.discriminant(x ** 2 - 4 * x + h, x) < 0 for h in (5,))
for e, dv, qq, rr in ((x ** 3 - 2 * x + 1, x - 1, x ** 2 + x - 1, 0), (2 * x ** 3 - 5 * x ** 2 + 4, x - 3, 2 * x ** 2 + x + 3, 13), (x ** 10, x ** 2 - 1, None, 1), (x ** 2 - 1, x ** 2 + 1, 1, -2)):
    Q_, R_ = sp.div(e, dv, x); assert sp.expand(R_ - rr) == 0 and (qq is None or sp.expand(Q_ - qq) == 0)

# A1.10.1
ex("1983-ahsme-6", "C", P(sp.expand(x ** 5 * (x + 1 / x) * (1 + 2 / x + 3 / x ** 3))).degree()); so = same((x ** 2 + a * x + 1) * (x ** 4 + b * x ** 3 + c * x ** 2 + d * x + 1), x ** 6 + 4 * x ** 5 + 6 * x ** 4 + 6 * x ** 3 + 4 * x ** 2 + 2 * x + 1, a, b, c, d); ex("1999-lehigh-math-contest-20", "1", only(e[a] for e in so))
C_ = P((x ** 2 - 5 * x + 7) * (4 * x - 5) * (2 * x + 1)).all_coeffs(); ex("2018-lehigh-math-contest-26", "-68", 80 * C_[0] + 28 * C_[1] + 8 * C_[2] + 4 * C_[3]); fx = k * x ** 3 + p * x ** 2 + u * x; so = only(same(fx - fx.subs(x, x - 2), (2 * x - 1) ** 2, k, p, u)); ex("2004-fermat-contest-24", "B", so[p] + so[u])
let("d-80a", "1980-ahsme-2", "D", P((x ** 2 + 1) ** 4 * (x ** 3 + 1) ** 3).degree()); so = only(same((x + a) * (x + 8), x ** 2 + b * x + 24, a, b)); let("d-13f", "2013-fermat-contest-7", "D", so[a] + so[b]); let("d-88a", "1988-ahsme-5", "E", only(same((x + 2) * (x + b), x ** 2 + c * x + 6, b, c))[c])
let("d-12l", "2012-lehigh-math-contest-6", "2", only(same((x ** 3 + 2 * x ** 2 - 3 * x - 2) * (x ** 4 + 3 * x ** 3 + a * x ** 2 - 6 * x + 1), x ** 7 + 5 * x ** 6 + 5 * x ** 5 - 13 * x ** 4 - 23 * x ** 3 + 16 * x ** 2 + 9 * x - 2, a))[a]); let("d-16m", "2016-mbmt-lower-algebra-6", "169", sum(P((4 * x ** 2 + 10 * x - 1) ** 2).all_coeffs()))
let("d-16c", "2016-columbus-state-tournament-13", "D", sum(math.comb(2016, i) * (-2) ** i for i in R(2017))); let("d-22l", "2022-lehigh-math-contest-1", "1", (1 - 1 - 1) ** 2022); assert sum(P((x ** 2 - x - 1) ** 6).all_coeffs()) == 1; let("d-10p", "2010-pumac-division-a-algebra-1", "16", sum(P((63 * x - 61) ** 4).all_coeffs()))
e = (x - 3 * x ** 2) ** 3; let("d-15c", "2016-columbus-state-tournament-15", "C", co(e, 0) + co(e, 1) - co(e, 2)); let("d-20f", "2020-fermat-contest-19", "B", sum(sp.solve(co((3 + 2 * x + x ** 2) * (1 + m * x + m ** 2 * x ** 2), 2) - 1, m)))
let("d-02a", "2002-amc-10b-13", "D", only(set(sp.solve(8 * x - 12, x)) & set(sp.solve(2 * x - 3, x)))); let("d-03c", "2003-columbus-state-tournament-16", "D", only(set(sp.solve(4 * x ** 2 - 1, x)) & set(sp.solve(4 * x ** 2 - 4 * x + 1, x)))); so = only(same((n * x - 1) * (x ** 2 + m * x + 2), x ** 3 + k * x ** 2 - x - 2, k, m, n)); let("d-17c", "2017-columbus-state-tournament-18", "D", so[m] - so[k])
let("d-98u", "1998-umd-hsmc-part-i-23", "B", sp.interpolate([(0, 3), (1, 5), (2, 8)], x).subs(x, 5)); I_ = sp.interpolate([(1, 1), (2, 1), (3, 7), (4, 25)], x); let("d-15u", "2015-utah-state-math-contest-senior-37", "D", I_.subs(x, 6) - I_.subs(x, 5)); let("d-23m", "2023-mbmt-upper-algebra-7", "-2", table([2, 0, 2, 3], 1)[-1]); assert table([1, 1, 7, 25], 2) == [1, 1, 7, 25, 61, 121]
let("d-18f", "2018-fermat-contest-23", "B", sum({b_ for a_ in R(-60, 60) for b_ in R(-60, 60) for c_ in [-(a_ + 6) - b_] if b_ * c_ == 6 * a_ + 3})); fs = sum((-x) ** i for i in R(11)); let("d-12u", "2012-umd-hsmc-part-i-21", "D", sum(sp.Poly(sp.expand(fs.subs(x, y + 1)), y).all_coeffs()))
let("d-15h", "2015-hmmt-february-algebra-1", "254", only({sum(e_ * 6 ** i for i, e_ in enumerate(T_)) for T_ in itertools.product(R(5), repeat=5) if sum(T_) == 4 and sum(e_ * 5 ** i for i, e_ in enumerate(T_)) == 152})); let("d-17h", "2017-hmmt-february-algebra-and-number-theory-1", "86", only(sum(e_ * 2 ** i for i, e_ in enumerate(T_)) for T_ in itertools.product(R(3), repeat=8) if sum(e_ * 3 ** (i // 2) for i, e_ in enumerate(T_) if i % 2 == 0) == 20 and sum(e_ * 3 ** (i // 2) for i, e_ in enumerate(T_) if i % 2) == 17))
Pc = lambda e_: e_ ** 3 - 6 * e_ ** 2 - 5 * e_ + 4; so = sp.solve(sp.Poly(sp.expand(Pc(y - n) + Pc(y + n) - z * Pc(y)), n).coeffs(), [y, z], dict=True); let("d-20c", "2020-chmmc-individual-4", "-22", only(Pc(e_[y]) for e_ in so))

# A1.10.2
k0 = only(sp.solve(at(3 * x ** 3 - 9 * x ** 2 + k * x - 12, 3), k)); assert k0 == 4 and [sp.rem(3 * x ** 3 - 9 * x ** 2 + k0 * x - 12, e_, x) == 0 for e_ in (3 * x ** 2 - x + 4, 3 * x ** 2 - 4, 3 * x ** 2 + 4, 3 * x - 4, 3 * x + 4)] == [False, False, True, False, False]; ex("1961-ahsme-22", "C", 3 * x ** 2 + 4)
so = sp.solve([1 + 1 + a + b - 4, 8 + 4 + 2 * a + b - 6], [a, b]); ex("2025-amc-10a-7", "E", so[b] - so[a]); li = sp.interpolate([(20, 20 ** 3 + 20 + 2014), (14, 14 ** 3 + 14 + 2014)], x); ex("2014-bmmt-individual-16", "-34", only(e_ for e_ in sp.solve(x ** 3 + x + 2014 - li, x) if e_ not in (20, 14)))
so = sp.solve([sum(cf * v_ ** i for cf, i in ((a, 4), (b, 3), (c, 2), (d, 1))) - 1 for v_ in (-5, -2, 2, 5)], [a, b, c, d]); ex("2012-bmmt-individual-20", "-71", (a * 10 ** 4 + b * 1000 + c * 100 + d * 10).subs(so)); ex("2010-amc-10a-21", "A", min(i + j + 2010 // (i * j) for i in sp.divisors(2010) for j in sp.divisors(2010 // i)))
let("f-02c", "2002-columbus-state-tournament-28", "C", sp.rem(x ** 3 - 2 * x ** 2 + 3 * x - 4, x + 1, x)); let("f-09u", "2009-utah-state-math-contest-senior-17", "B", sp.rem(13 * x ** 10 - 6 * x ** 7 + 12 * x ** 3 - 3 * x - 5, x + 1, x)); let("f-60a", "1960-ahsme-1", "E", only(sp.solve(8 + 2 * k + 10, k))); let("f-74a", "1974-ahsme-4", "D", sp.rem(x ** 51 + 51, x + 1, x)); let("f-50a", "1950-ahsme-20", "D", sp.rem(x ** 13 + 1, x - 1, x))
v_ = only(sp.solve(sp.rem(4 * x ** 2 - 6 * x + m, x - 3, x), m)); let("f-53a", "1953-ahsme-36", "C", only(e_ for e_ in (12, 20, 36, 48, 64) if e_ % abs(v_) == 0)); let("f-65a", "1965-ahsme-27", "A", only(sp.solve(sp.rem(y ** 2 + m * y + 2, y - 1, y) - sp.rem(y ** 2 + m * y + 2, y + 1, y), m))); let("f-09v", "2009-utah-state-math-contest-junior-34", "C", only(e_ for e_ in (x + 2, x - 3, x + 4, x - 5, x + 6) if sp.rem(x ** 3 - 2 * x ** 2 - 9 * x + 60, e_, x) == 0))
so = sp.solve([a - 2 + c + 5, 64 * a - 8 + c - 52], [a, c]); let("f-98c", "1998-cayley-contest-21", "A", only(e_ for e_ in (2, F(5, 2), 3, F(7, 2), 4) if (a * e_ ** 3 - 2 * e_ + c).subs(so) == 0)); so = sp.solve([-16 + 2 * a + k, 2 - a + k], [a, k]); let("f-70a", "1970-ahsme-11", "E", abs(2 * so[a] - 3 * so[k]))
let("f-03a", "2003-amc-10a-5", "B", sp.prod([e_ - 1 for e_ in sp.solve(2 * x ** 2 + 3 * x - 5, x)])); let("f-18a", "2018-amc-12a-5", "E", sum(5 * e_ - e_ ** 2 for e_ in sp.solve(x ** 2 - 3 * x + 2, x))); let("f-02l", "2002-lehigh-math-contest-12", "5", nice(only(real(x ** 3 + 8 * x ** 2 + 12 * x - 385)), 5)); assert sorted(sp.solve(x ** 3 + 6 * x ** 2 + 11 * x + 6, x)) == [-3, -2, -1]; let("f-54a", "1954-ahsme-20", "B", 0)
let("f-11u", "2011-utah-state-math-contest-senior-26", "E", len(real(x ** 5 - x ** 4 + 7 * x ** 3 - 7 * x ** 2 + 12 * x - 12))); let("f-14b", "2014-bmt-analysis-2", "(7-sqrt(17))/2", nice(min(real(x ** 3 - 9 * x ** 2 + 22 * x - 16)), (7 - q(17)) / 2)); let("f-13l", "2013-lehigh-math-contest-6", "sqrt(2)", nice(only(e_ for e_ in real(x ** 3 + x ** 2 - 2 * x - 2) if e_ > 0), q(2)))
let("f-09p", "2009-pumac-division-b-algebra-3", "7", only(set(sp.solve(x ** 3 + 41 * x ** 2 - 49 * x - 2009, x)) & set(sp.solve(x ** 3 + 5 * x ** 2 - 49 * x - 245, x)) & {e_ for e_ in R(-60, 60) if e_ ** 3 + 39 * e_ ** 2 - 117 * e_ - 1435 == 0})); let("f-07c", "2007-columbus-state-tournament-34", "D", max(e_ for e_ in sp.solve(x ** 4 - 2 * x ** 3 - 3 * x ** 2 + 2 * x + 2, x) if not e_.is_rational))
let("f-03c", "2003-columbus-state-tournament-19", "D", sum(sp.solve(sp.quo(6 * x ** 3 - 25 * x ** 2 + 32 * x - 12, x - 2, x), x))); let("f-54b", "1954-ahsme-41", "B", nice(sum(rt(4 * x ** 3 - 8 * x ** 2 - 63 * x - 9)), 2)); let("f-16m", "2016-mbmt-lower-algebra-7", "19", sum(e_ ** 2 for e_ in sp.solve(x ** 3 - x ** 2 - 9 * x + 9, x))); let("f-99u", "1999-umd-hsmc-part-i-19", "A", nice(sum(1 / e_ for e_ in rt(x ** 3 - 7 * x ** 2 + 8 * x + 2)), -4)); let("f-20c", "2020-columbus-state-tournament-9", "E", nice(sum(1 / e_ for e_ in rt(3 * x ** 3 - 4 * x ** 2 + 9 * x - 6)), F(3, 2)))
let("f-16c", "2016-columbus-state-tournament-26", "B", only(e_ for e_ in R(1, 6) if any(near(i + j, 2, 1e-15) for i, j in itertools.combinations(rt(x ** 3 - 3 * x + e_), 2)))); apr = lambda A_, B_, C_: only(e_ for e_ in sp.solve([3 * u + A_, 3 * u ** 2 - v - B_, u * (u ** 2 - v) + C_], [u, v] + [w_ for w_ in (a, k) if w_ in sp.sympify(B_ + C_).free_symbols], dict=True)); let("f-04c", "2004-columbus-state-tournament-28", "B", apr(-12, 44, a)[a])
let("f-10r", "2010-arml-local-individual-6", "5/2", (lambda T_: max(T_) - min(T_))(sp.solve(64 * x ** 3 - 96 * x ** 2 - 52 * x + 42, x))); let("f-15c", "2015-columbus-state-tournament-2", "C", only({-(i + j + 2015 // (i * j)) for i in sp.divisors(2015) for j in sp.divisors(2015 // i) if i * j + (i + j) * (2015 // (i * j)) == 623})); fq = x ** 3 + 1729 * x ** 2 + 1728 * x + 1727; let("f-16n", "2016-mbmt-upper-algebra-3", "-1735", -co(fq.subs(x, x + 2), 2))
let("f-99v", "1999-umd-hsmc-part-i-24", "E", sp.interpolate([(0, 0), (1, 0), (2, 0), (-1, 0), (-2, 12)], x).subs(x, 3)); let("f-10u", "2010-utah-state-math-contest-senior-39", "B", sp.solve([-8 * a + 4 * b - 2 * c + 4, 8 * a + 4 * b + 2 * c + 4], [b, c], dict=True)[0][b]); assert len(set(real(sp.prod([x - i for i in R(5)])))) == 5; let("f-15d", "2015-columbus-state-tournament-3", "B", 5)
so = sp.solve([2 * a + b + c, b * -1 + c], [b, c]); let("f-09c", "2009-columbus-state-tournament-15", "B", only(e_ for e_, mu in sp.roots((a * x ** 3 + a * x ** 2 + b * x + c).subs(so).subs(a, 1), x).items() if mu == 2)); so = sp.solve([v_ ** 4 + a * v_ ** 2 + b * v_ + c for v_ in (2, -3, 5)], [a, b, c]); let("f-98h", "1998-hmmt-february-algebra-7", "79", sum(so.values()))
got = set()
for tt in R(-2000, 2000): got.add(sp.Integer(6 * (3 - tt) + 2009))
let("f-08u", "2008-umd-hsmc-part-i-19", "B", min(e_ for e_ in got if e_ > 0))

# A1.10.3
hq = x ** 4 + 2 * x ** 3 - 4 * x ** 2 - 5 * x + 4; assert len(real(hq)) == 4 and near(sum(e_ ** 2 for e_ in rt(hq)), 12, 1e-20) and all(near(hq.subs(x, e_), 0) for e_ in ((-1 + q(5)) / 2, (-1 - q(5)) / 2, (-1 + q(17)) / 2, (-1 - q(17)) / 2)) and not any(hq.subs(x, e_) == 0 for e_ in (1, -1, 2, -2, 4, -4))
so = [e_ for e_ in sp.solve([x * y + 1 - 4 * y, y * z + 1 - z, z * x + 1 - F(7, 3) * x], [x, y, z], dict=True)]; ex("2000-amc-12-20", "B", only({e_[x] * e_[y] * e_[z] for e_ in so if min(e_.values()) > 0})); assert (F(3, 2), F(2, 5), F(5, 3)) in {(e_[x], e_[y], e_[z]) for e_ in so}
g = (q(5) + 1) / 2; assert near(g + 1 / g, q(5)); ex("2021-spring-amc-10b-15", "B", nice(g ** 11 - 7 * g ** 7 + g ** 3, 0)); X_ = lambda s_: (s_ + q(s_ ** 2 - 4)) / 2; ch = lambda e_, i: e_ ** i + e_ ** -i; X1, X2 = X_(5), X_(7); assert near(ch(X1, 1) + ch(X2, 1), 12) and near(ch(X1, 2) + ch(X2, 2), 70); ex("2018-chmmc-individual-2", "432", nice(ch(X1, 3) + ch(X2, 3), 432))
let("y-11c", "2011-columbus-state-tournament-14", "D", nice(ch(X_(4), 3), 52)); let("y-52a", "1952-ahsme-26", "C", nice(ch(N((q(3) + sp.I) / 2), 3), 0)); let("y-21l", "2021-lehigh-math-contest-5", "18", nice(ch(X_(3), 3), 18)); let("y-13l", "2013-lehigh-math-contest-18", "194", nice(ch(2 + q(3), 4), 194)); let("y-10c", "2010-chmmc-winter-individual-5", "2207", nice(ch((3 - q(5)) / 2, 8), 2207)); let("y-18b", "2018-bmmt-individual-18", "21sqrt(5)", nice(g ** 8 - g ** -8, 21 * q(5))); assert near(g - 1 / g, 1)
T2 = lambda A_, B_: rt(x ** 2 - A_ * x + B_); let("y-66a", "1966-ahsme-10", "E", nice(sum(e_ ** 3 for e_ in T2(1, 1)), -2)); let("y-17l", "2017-lehigh-math-contest-19", "-8", nice(sum(e_ ** 4 for e_ in T2(2, 6)), -8)); pr = only(sp.solve(8 - 6 * p - 4, p)); let("y-25m", "2025-mbmt-upper-algebra-6", "8/3", nice(sum(e_ ** 2 for e_ in T2(2, pr)), F(8, 3))); assert near(sum(e_ ** 3 for e_ in T2(2, pr)), 4)
i, j = T2(5, 2); let("y-06a", "2006-amc-10b-14", "D", nice((i + 1 / j) * (j + 1 / i), F(9, 2))); so = sp.solve([a * b + 1 - 4 * b, 1 + a * b - F(16, 15) * a], [a, b], dict=True); assert len(so) == 2; let("y-16h", "2016-hmmt-november-general-1", "1", sp.prod([sp.simplify(e_[a] * e_[b]) for e_ in so])); so = sp.solve([x + y - 1, x ** 2 + y ** 2 - F(9, 10)], [x, y], dict=True)[0]; let("y-13i", "2013-aime-i-3", "18", sp.simplify((x / y + y / x).subs(so)))
assert sp.expand((x - y) ** 3 - (x ** 3 - y ** 3) - (3 * x * y ** 2 - 3 * y * x ** 2)) == 0; let("y-18u", "2018-utah-state-math-contest-junior-39", "A", -7 + 6); let("y-26a", "2026-amc-10b-14", "E", nice(sum(e_ ** 3 for e_ in T2(7, 4)), 259)); let("y-09c", "2009-columbus-state-tournament-46", "D", sum(i * j for i in R(1, 101) for j in R(i + 1, 101)))
let("y-16u", "2016-utah-state-math-contest-junior-4", "B", nice(sp.prod(real(x ** 4 + 2 * x ** 2 - 35)), -5)); let("y-19u", "2019-utah-state-math-contest-junior-1", "B", nice(sp.prod(real(x ** 4 - 10 * x ** 2 - 24)), -12)); let("y-10u", "2010-umd-hsmc-part-i-8", "C", len(sp.solve(x ** 4 - 2 * x ** 2 + 1, x))); let("y-14u", "2014-utah-state-math-contest-junior-25", "D", only(e_ for e_ in (-3, 3, -1, 7, 5) if (e_ - 4) ** 2 == 9)); let("y-17u", "2017-utah-state-math-contest-junior-26", "B", sum(e_ + 3 for e_ in sp.solve(x ** 2 + 4 * x, x)))
W = real(x ** 4 - 4 * x ** 3 + 5 * x ** 2 - 4 * x + 1); let("y-22l", "2022-lehigh-math-contest-5", "4", nice(sum(W) + sp.prod(W), 4)); so = sp.solve([x ** 2 * (1 + y ** 2 + y ** 4) - 525, x * (1 + y + y ** 2) - 35], [x, y], dict=True); let("y-00c", "2000-cayley-contest-25", "E", sum({e_[y] for e_ in so if e_[y].is_real})); i, j = rt(x ** 2 + 5 * x + 3); assert near(-(i ** 3 + j ** 3), 125 - 45, 1e-20); let("y-77a", "1977-ahsme-23", "B", m ** 3 - 3 * m * n)
let("y-20u", "2020-utah-state-math-contest-senior-18", "A", nice(sp.cbrt(2 + q(5)) - sp.cbrt(q(5) - 2), 1)); E_ = lambda v_: ((v_ + 1 / v_) ** 4 - v_ ** 4 - v_ ** -4) / ((v_ + 1 / v_) ** 3 - v_ ** 3 - v_ ** -3); v_ = E_(F(1)); assert all(E_(F(i, 20)) >= v_ for i in R(1, 200)); let("y-18c", "2018-columbus-state-tournament-33", "D", v_)
xx = q(10 + q(19)) / 3; assert near(3 / xx, q(10 - q(19))); let("y-11d", "2011-columbus-state-tournament-46", "B", nice(3 * xx ** 2 + 9 / (3 * xx ** 2), F(20, 3)))

# A1.10.4
li = sp.interpolate([(6, 36 + F(1, 3)), (7, 49 + F(2, 7))], x); ex("2026-hmmt-february-algebra-and-number-theory-1", "-1/21", only(e_ for e_ in sp.solve(x ** 3 + 2 - x * li, x) if e_ not in (6, 7))); assert sorted(sp.solve(sp.discriminant(x ** 3 - 3 * x - k, x), k)) == [-2, 2] and len(sp.solve(x ** 3 - 3 * x - 2, x)) == 2
ex("2017-fermat-contest-23", "A", only({F(a_ + b_, c_) for c_ in R(1, 600) for b_ in R(1, 68) if (68 - b_) * c_ > 0 for a_ in [(68 - b_) * c_] if F(b_, c_) + a_ == 101})); assert F(60, 12) + 96 == 101 and F(96, 12) + 60 == 68
assert sp.expand((1 + u) * (1 - u) - 1 - z ** 2) == -u ** 2 - z ** 2; ex("2008-umd-hsmc-part-i-9", "B", 1)
let("m-09c", "2009-cayley-contest-22", "E", only({e_[c] for e_ in sp.solve([a + b - 3, a * c + b - 18, b * c + a - 6], [a, b, c], dict=True)})); so = only(e_ for e_ in sp.solve([x * y - F(1, 9), x * y + x - F(7, 9), x * y + y - F(5, 18)], [x, y], dict=True) if min(e_.values()) > 0); let("m-11c", "2011-cayley-contest-21", "E", (so[x] + 1) * (so[y] + 1)); so = sp.solve(1 / a + 1 / b - 1 / (a + b), a); let("m-13c", "2013-columbus-state-tournament-8", "A", only({sp.simplify(e_ / b + b / e_) for e_ in so}))
yy = (m ** 2 + 4) * x ** 2 + (m - 2) ** 2 * x - 4 * m + 2; pts = [(e_, yy.subs(x, e_)) for e_ in [-1]]; assert sp.expand(yy.subs(x, -1)) == 2 and len(sp.solve([yy.subs(m, 0) - yy.subs(m, 1), yy.subs(m, 0) - yy.subs(m, 3)], [x])) == 1; let("m-10c", "2010-columbus-state-tournament-50", "D", 1 + 4); let("m-17c", "2017-columbus-state-tournament-6", "B", sum(bool(e_ >= -1e-25) for e_ in real((x ** 2 + 4 * x - 2) ** 2 - (5 * x ** 2 + 2) ** 2)))
let("m-78a", "1978-ahsme-6", "E", sum(e_[x].is_real and e_[y].is_real for e_ in sp.solve([x - x ** 2 - y ** 2, y - 2 * x * y], [x, y], dict=True))); let("m-25m", "2025-mmaths-individual-2", "2", len(sp.solve([x + y - 1, x ** 2 + y ** 2 - 1], [x, y], dict=True))); let("m-72a", "1972-ahsme-11", "A", only({e_[y] for e_ in sp.solve([x ** 2 + y ** 2 - 16, x ** 2 - 3 * y + 12], [x, y], dict=True) if e_[x].is_real}))
let("m-13d", "2013-columbus-state-tournament-17", "B", len({tuple(e_[i] for i in (x, y, z)) for e_ in sp.solve([x + y * z - 2, y + x * z - 2, z + x * y - 2], [x, y, z], dict=True)})); W = real(x ** 6 - 3 * x ** 5 - 6 * x ** 3 - x + 8); assert W and all(e_ > 0 for e_ in W); let("m-75a", "1975-ahsme-13", "D", len(W))
bad = 0
for a_, b_ in itertools.product(R(1, 40), R(1, 40)):
    if a_ < b_:
        Dd = F(a_ + b_, 3) ** 2 - F(4 * a_ * b_, 3)
        if Dd >= 0 and N((F(a_ + b_, 3) + q(Dd)) / 2) < a_: bad += 1
let("m-63a", "1963-ahsme-32", "A", bad); let("m-07l", "2007-lehigh-math-contest-13", "6", only({e_[c] for e_ in sp.solve([a + b + c - 14, a * b - 14, c ** 2 - a ** 2 - b ** 2], [a, b, c], dict=True)}))
let("m-09f", "2009-fermat-contest-23", "D", only({a_ + b_ + c_ + d_ for a_, b_, c_ in itertools.product(R(1, 44), repeat=3) if (38 - a_ * b_) > 0 and (38 - a_ * b_) % c_ == 0 for d_ in [(38 - a_ * b_) // c_] if a_ * c_ + b_ * d_ == 34 and a_ * d_ + b_ * c_ == 43}))
let("m-02a", "2002-amc-12b-19", "D", only({sp.simplify(e_[a] * e_[b] * e_[c]) for e_ in sp.solve([a * (b + c) - 152, b * (c + a) - 162, c * (a + b) - 170], [a, b, c], dict=True) if min(N(w_) for w_ in e_.values()) > 0}))
# 2000 AMC 12 #22: a quartic read from the graph (values about 4, 5, 4 at -1, 0, 1, zeros about 2 and 3.7)
P0, real2 = 5.0, 2 * 3.7; vals = {"A": 4.0, "B": P0, "C": P0 / real2, "D": 4.0, "E": 5.7}; assert min(vals, key=vals.get) == "C" and sorted(vals.values())[1] - vals["C"] > 3; let("m-00a", "2000-amc-12-22", "C", "about 0.7")

# A1.10.5
ex("2004-columbus-state-tournament-29", "D", sp.rem(x ** 4 - 5 * x ** 3 + 14 * x ** 2 - 15 * x + 10, x ** 2 - 2 * x + 1, x)); mod2 = lambda va, vb, A_, B_: sp.expand(sp.interpolate([(A_, va), (B_, vb)], x)); ex("2009-duke-math-meet-individual-4", "-x", mod2(1, 2, -1, -2))
so = sp.solve(sp.Poly(sp.rem(x ** 4 + 4 * x ** 3 + 6 * p * x ** 2 + 4 * u * x + r, x ** 3 + 3 * x ** 2 + 9 * x + 3, x), x).coeffs(), [p, u, r], dict=True)[0]; ex("1965-ahsme-19", "C", (so[p] + so[u]) * so[r]); B_ = (x - 1) * (x - 2) * (x + c); assert B_.subs({x: 3, c: only(sp.solve(B_.subs(x, 0) - 6, c))}) == 12 and [sp.expand((k * (x - 1) * (x - 2) * (x + 3 / k)).subs(x, 3)).subs(k, i) for i in (1, 2)] == [12, 18]
so = sp.solve(sp.Poly(sp.rem(x ** 4 - 2 * x ** 3 + a * x ** 2 + b * x + 1, x ** 2 - 3 * x + 1, x), x).coeffs(), [a, b], dict=True)[0]; assert near((((3 - q(5)) / 2) ** 2 - 3 * (3 - q(5)) / 2 + 1), 0); ex("2014-columbus-state-tournament-39", "D", so[a] + so[b])
let("v-82a", "1982-ahsme-1", "E", sp.rem(x ** 3 - 2, x ** 2 - 2, x)); let("v-04c", "2004-columbus-state-tournament-20", "E", sum(P(sp.quo(12 * x ** 3 - 40 * x ** 2 + 27 * x - 5, 3 * x - 1, x)).all_coeffs())); let("v-19c", "2019-columbus-state-tournament-6", "B", sp.rem(x ** 4 - 4 * x ** 3 + 6 * x ** 2 - 3 * x, x ** 2 - 2 * x + 1, x)); let("v-76a", "1976-ahsme-19", "B", mod2(3, 5, 1, 3))
so = sp.solve(sp.Poly(sp.rem(x ** 4 + p * x ** 2 + u, x ** 2 + 2 * x + 5, x), x).coeffs(), [p, u], dict=True)[0]; let("v-60a", "1960-ahsme-31", "D", (so[p], so[u])); so = sp.solve(sp.Poly(sp.rem(a * x ** 3 + b * x + c, x ** 2 + d * x + 1, x), x).coeffs(), [b, c], dict=True)[0]; let("v-13u", "2013-umd-hsmc-part-i-17", "B", sp.expand((a ** 2 - c ** 2 - a * b).subs(so)) == 0); assert V["v-13u"] == "B" and L["2013-umd-hsmc-part-i-17"][1]
let("v-25m", "2025-mbmt-upper-algebra-7", "101", sp.rem(sp.quo(x ** 101 + 1, x + 1, x), x + 1, x)); let("v-12c", "2012-columbus-state-tournament-8", "B", only(sp.solve((5 ** 2 + 1) * u - 5 - 1 - 20, u))); let("v-18b", "2018-bmt-algebra-2", "6", only(e_ for e_ in sp.solve(sp.discriminant(8 * x ** 3 + 12 * x ** 2 + k * x + 1, x), k) if len(sp.roots(8 * x ** 3 + 12 * x ** 2 + e_ * x + 1, x)) == 1))
rm = P(sp.rem(x ** 8, x ** 3 - x - 2, x)).all_coeffs(); let("v-19d", "2019-columbus-state-tournament-10", "C", rm[0] + rm[1] - rm[2]); let("v-79a", "1979-ahsme-25", "B", sp.rem(sp.quo(x ** 8, x + F(1, 2), x), x + F(1, 2), x))
let("v-09h", "2009-hmmt-february-algebra-4", "-6", only(a_ + b_ + c_ for a_ in R(-30, 31) for b_ in [a_ - 1] for c_ in [b_ - 1] if sp.expand((x + 1) * (x + b_) * (x + c_)) == x ** 3 - 4 * x ** 2 + x + 6))

# review
let("r-25f", "2025-fermat-contest-13", "B", only(same((x + 2) * (x + t), x ** 2 + b * x + 12, t, b))[b]); so = sp.solve([v_ ** 4 + a * v_ ** 2 + b * v_ + c for v_ in (1, 2, 3)], [a, b, c]); let("r-66a", "1966-ahsme-30", "D", so[a] + so[c]); i = rt(x ** 3 + 7 * x ** 2 + 4 * x - 2009); assert near(sum(e_ ** 2 for e_ in i), 49 - 8, 1e-20); let("r-09c", "2009-columbus-state-tournament-12", "A", k ** 2 - 2 * a)
e = (x - 1) ** 5 + (x - 2) ** 4 + (x - 3) ** 3 + (x - 4) ** 2 + (x - 5); let("r-04c", "2004-columbus-state-tournament-25", "D", nice(sum(rt(e)), 4)); let("r-19c", "2019-columbus-state-tournament-15", "B", nice(sp.prod(rt(sum((x - i) ** 5 for i in R(1, 6)))), 885)); let("r-99f", "1999-fermat-contest-18", "B", sum(F(i, j) - F(j, i) == F(i + j, i * j) for i in R(1, 10) for j in R(1, 10)))
let("r-02u", "2002-umd-hsmc-part-i-17", "D", len({tuple(e_.get(i, i) for i in (x, y, z)) for e_ in sp.solve([x * y - z, x * z - y, y * z - x], [x, y, z], dict=True)})); i, j = rt(3 * x ** 2 + 7 * x + 5); assert near(-(i ** 2 + j ** 2), F(2 * 3 * 5 - 49, 9), 1e-20); let("r-58a", "1958-ahsme-41", "C", (2 * a * c - b ** 2) / a ** 2)
let("r-20l", "2020-lehigh-math-contest-13", "1.7", nice(sp.prod([e_ + 1 for e_ in rt(20 * x ** 4 + 13 * x ** 3 + 11 * x ** 2 + 16)]), F(17, 10))); so = [e_ for e_ in sp.solve([a + b + c - a, a * b + b * c + c * a - b, a * b * c - c], [a, b, c], dict=True) if len(e_) == 3 and e_[a] * e_[b] * e_[c] != 0]; let("r-97u", "1997-umd-hsmc-part-i-20", "E", only({((2 - a) * (2 - b) * (2 - c)).subs(e_) for e_ in so}))
let("r-21c", "2021-columbus-state-tournament-9", "B", sum(map(int, str(only(sp.solve(12 ** 3 - 36 * 144 + 12 * a - 1428, a)))))); xx = q(3 + q(5)) - q(3 - q(5)); let("r-16c", "2016-columbus-state-tournament-29", "E", nice((xx ** 3 + 2 * xx ** 2 - 2 * xx - 5), -1) ** 2016); let("r-18c", "2018-columbus-state-tournament-9", "E", F(-1, 2)); assert sp.expand((x + F(1, 2)) ** 2 + (y + F(1, 2)) ** 2 - F(1, 2) - (x ** 2 + y ** 2 + x + y)) == 0
let("r-13s", "2013-smt-algebra-6", "(1+sqrt(13))/2", nice(max(real(x ** 4 - x ** 3 - 5 * x ** 2 + 2 * x + 6)), (1 + q(13)) / 2)); let("r-09u", "2009-umd-hsmc-part-i-22", "C", round(only(e_ for e_ in real(x ** 3 - 4 * x - 5) if 2 < e_ < 3) ** 2)); assert sp.expand((x ** 3 + x ** 2 - r ** 2 * x - 2020).subs(x, r)) == r ** 2 - 2020; let("r-20h", "2020-hmmt-february-algebra-and-number-theory-1", "-4038", 1 + 1 - 2020 - 2020)
bb = F(2); aa = 9 * bb; assert near(aa ** 2 + bb * q(aa * bb), 336) and near(bb ** 2 + aa * q(aa * bb), 112); let("r-07u", "2007-umd-hsmc-part-i-25", "E", aa + bb)
so = sp.solve([27 * 3 + 9 * b + 3 * c + d, 8 * 2 + 4 * b + 2 * c + d, 1 + b + c + d], [b, c, d]); let("r-22u", "2022-umd-hsmc-part-i-9", "E", only(e_ for e_ in sp.solve((b * x ** 2 + c * x + d).subs(so), x) if e_ > 0)); let("r-26m", "2026-mbmt-upper-algebra-7", "194", sum(i * i + j * j for i in R(14) for j in R(i, 14) if i * i + j * j + i * i * j * j == 169))
sx = only(T_ for T_ in itertools.combinations_with_replacement(R(1, 11), 6) if sum(T_) == 10 and math.prod(T_) == 16); let("r-21a", "2021-spring-amc-12a-12", "A", co(sp.prod([x - i for i in sx]), 3))
prs = {(-(i + j + l_), i * j + i * l_ + j * l_) for i, j, l_ in itertools.combinations(R(-6, 7), 3) if i * j * l_ == -6}; assert len(prs) == 5; let("r-24a", "2024-amc-12b-17", "C", F(sum(abs(i) <= 10 and abs(j) <= 10 and i != j for i, j in prs), 21 * 20))

# challenge
fT = 59 * x + (x - 1) * (x - 2) * (x - 3) * (x - t); T_ = sp.expand(fT.subs(x, 9) + fT.subs(x, -5)); let("ch-25f", "2025-fermat-contest-24", "17", sum(map(int, str(T_))))
Pm = x ** 3 + a * x ** 2 + b * x + 100; so = sp.solve(sp.Poly(sp.expand(sp.rem(Pm, x ** 2 - 5 * x + 6, x) - 2 * sp.rem(Pm, x ** 2 - 5 * x + 4, x)), x).coeffs(), [a, b], dict=True)[0]; let("ch-13l", "2013-lehigh-math-contest-29", "110", Pm.subs(so).subs(x, 5))
got = []
for a_ in R(-200, 200):
    if a_ not in (20, 22):
        so = sp.solve([20 * (400 + 20 * b + c) - 22 * (484 + 22 * b + c), a_ * (a_ ** 2 + a_ * b + c) - 20 * (400 + 20 * b + c)], [b, c], dict=True)[0]
        if so[c] > 0: got.append(so[c])
let("ch-22g", "2022-girls-in-math-at-yale-individual-9", "20", min(got)); u_, v_ = 3 + q(5), 3 - q(5); let("ch-26a", "2026-amc-10a-24", "D", 21 * sum(sp.expand(u_ ** 3 - v_ ** 3 + a_ * (u_ ** 2 - v_ ** 2) + b_ * (u_ - v_)) == 0 for a_ in R(-10, 11) for b_ in R(-10, 11)))
got = set()
for i in R(-400, 401):
    if i not in (0, 3, -3) and 18 * i % (i * i - 9) == 0:
        j = 18 * i // (i * i - 9); A_, B_ = -(2 * i + j), i * i + 2 * i * j
        if A_ and B_: got.add(abs(A_ * B_)); assert sp.expand((x - i) ** 2 * (x - j)) == x ** 3 + A_ * x ** 2 + B_ * x + 9 * A_
let("ch-13p", "2013-pumac-division-b-algebra-6", "1344", only(got))
so = {b: F(17, 15), m: F(13, 15), t: F(-7, 15)}; E3 = [2 * b + m + t - 2 * (b * b + b * m + m * t + b * t), b + 2 * m + t - 3 * (m * m + b * m + m * t + b * t), b + m + 2 * t - 4 * (t * t + b * m + m * t + b * t)]; assert all(e_.subs(so) == 0 for e_ in E3)
al = [e_ for e_ in sp.solve(E3, [b, m, t], dict=True) if len(e_) == 3 and all(w_ != 0 for w_ in e_.values())]; let("ch-24b", "2024-bmt-algebra-6", "3", only({2 * e_[b] + 3 * e_[m] + 4 * e_[t] for e_ in al}))
G = x * (x + 1) * (2 * x + 1) / 6; li = F(1, 2) - 3 * (x - F(1, 2)); assert li.subs(x, 24) == -70 and G.subs(x, 24) == 4900; bx = only(e_ for e_ in sp.solve(G - li ** 2, x) if e_ not in (F(1, 2), 24)); let("ch-20p", "2020-pumac-division-b-algebra-4", "101", 100 * bx ** 2 + li.subs(x, bx) ** 2); assert sum(i * i for i in R(25)) == 70 ** 2
let("ch-16b", "2016-bmt-analysis-7", "-434", co(sp.prod([(1 + (-1) ** i * i * x) for i in R(1, 12)]) ** 2, 2))
finish("algebra-1/A1.10", V, L)
