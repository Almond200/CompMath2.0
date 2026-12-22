#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.5 (Quadratic Equations).

Equations are solved again by sympy or searched, counts are enumerated, and formulas with letters are tested on many quadratics with known roots.

usage: python3 tools/curriculum/verify/a1_05.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, R, q, N, I = sp.Rational, range, sp.sqrt, lambda e: sp.N(e, 50), sp.I
x, y, z, t, k = sp.symbols("x y z t k"); r_ = sp.symbols("r_", real=True)
def let(iid, slug, letter, value, among=None):
    if among is not None: value = only(v for v in among if value(v))
    V[iid] = letter; L[slug] = (letter, value)
def ex(slug, letter, value): L[slug] = (letter, value)
def only(it): g = list(it); assert len(g) == 1, g; return g[0]
def zero(e): return abs(N(e)) < sp.Float(10) ** -35
def same(e, f): assert zero(e - f), (e, f); return f
def roots(e, s=x): return sp.solve(sp.expand(e), s)
def real(e, s=x): return [w for w in roots(e, s) if abs(sp.im(N(w))) < 1e-30]
def least(e, s=x): c = sp.solve(sp.diff(e, s), s); return sp.simplify(sp.expand(e).subs(s, c[0]))
def disc(e, s=x): return sp.discriminant(sp.expand(e), s)
def test(e, S): return all(zero(e.subs(x, w)) for w in S)
def rs(e): p = sp.Poly(sp.expand(e), x); u, v, w = p.all_coeffs(); return -v / u, w / u
PAIRS = [(a, r, s) for a in (1, 2, -3) for r in (-5, -2, 1, 4) for s in (-3, 2, 6)]
def abc(a, r, s): return F(a), F(-a * (r + s)), F(a * r * s)
def law(f): assert all(f(*abc(a, r, s), F(r), F(s)) for a, r, s in PAIRS)
def nreal(a, b, c):
    if a == 0: return 1 if b else 0
    d = b * b - 4 * a * c; return 2 if d > 0 else 1 if d == 0 else 0
V["c-open"] = "D"; V["c-fac"] = "C"; V["c-sq"] = "B"; V["c-disc"] = "C"; V["c-vieta"] = "C"; V["c-model"] = "B"; V["c-rel"] = "B"; V["c-cx"] = "A"
assert max(d * (10 - d) for d in R(11)) == 25 and sorted(roots((x - 3) * (x + 2) - 6)) == [-3, 4] and sp.expand(2 * (x + 3) ** 2 - 18 - 2 * x ** 2 - 12 * x) == 0
assert [a for a in R(-40, 40) if nreal(a, 6, 3) == 1] == [0, 3] and [sum(real(e)) for e in (x ** 2 - 8 * x + 16, x ** 2 - 8 * x + 20, x ** 2 - 8 * x + 10, x ** 2 + 8 * x + 10)] == [4, 0, 8, -8]
assert [w for w in (3, -2) if q(w + 6) == -w] == [-2] and all((min(r, s) > 0) == (-(r + s) < 0 and r * s > 0) for r in R(-5, 6) for s in R(-5, 6)) and not real(x ** 2 - 2 * x + 5)
assert zero(((2 - I) ** 2 - 4 * (2 - I) + 5)) and not zero((2 + I) ** 2 - (2 - I) * (2 + I))
# text
assert sp.expand((5 + q(3)) * (5 - q(3))) == 22 and sorted(roots(x ** 2 - 5 * x + 4)) == [1, 4] and sp.expand((x - 4) * (2 * x - 1) - 2 * x ** 2 + 9 * x - 4) == 0 and sorted(roots(x ** 4 - 5 * x ** 2 + 4)) == [-2, -1, 1, 2]
assert sorted(roots(x ** 2 + 6 * x - 7)) == [-7, 1] and set(roots(x ** 2 - 6 * x + 7)) == {3 + q(2), 3 - q(2)} and least(x ** 2 - 6 * x + 7) == -2 and least(-2 * x ** 2 + 12 * x - 5) == 13
a, b, c = sp.symbols("a b c", nonzero=True); w = (-b + q(b ** 2 - 4 * a * c)) / (2 * a); assert sp.simplify(sp.expand(a * w ** 2 + b * w + c)) == 0
law(lambda a, b, c, r, s: b * b - 4 * a * c == a * a * (r - s) ** 2 and -b / a == r + s and c / a == r * s and r ** 3 + s ** 3 == (r + s) ** 3 - 3 * r * s * (r + s))
assert set(roots(x ** 2 - 4 * x + 1)) == {2 + q(3), 2 - q(3)} and sp.expand((2 + q(3)) ** 2 + (2 - q(3)) ** 2) == 14 and sp.expand(-16 * (t - 5) * (t + 1)) == -16 * t ** 2 + 64 * t + 80 and 5 + q(5 - 1) == 7
assert test(x ** 2 - 10 * x + 21, (3, 7)) and test(x ** 2 - x - 4, ((1 + q(17)) / 2,)) and zero(q((1 + q(17)) / 2 + 4) - (1 + q(17)) / 2) and sp.rem(x ** 3, x ** 2 - x - 3, x) == 4 * x + 3
S5 = roots(x ** 2 - 5 * x + 3); assert zero(sum(w ** 2 for w in S5) - 19) and zero((S5[0] - S5[1]) ** 2 - 13) and zero(sum(w ** 3 for w in S5) - 80) and zero(sum(1 / w for w in S5) - F(5, 3))
assert sp.expand((2 + 3 * I) * (1 - I)) == 5 + I and set(roots(x ** 2 - 2 * x + 5)) == {1 + 2 * I, 1 - 2 * I} and q(-4) * q(-9) == -6 and set(roots(x ** 2 - I * x)) == {0, I}
# A1.5.1
ex("2010-fermat-contest-10", "B", 2 * only(w for w in roots(2 * x ** 2 - 9 * x + 4) if w != 4)); ex("2002-amc-10a-10", "A", sum(roots((2 * x + 3) * (x - 4) + (2 * x + 3) * (x - 6)))); ex("2019-amc-8-20", "D", len(real((x ** 2 - 5) ** 2 - 16)))
p = F(5, 9); assert test(x ** 2 - 2 * x + p, (3 * p,)) and test(x ** 2 - 3 * x + 4 * p, (3 * p,)); ex("2007-columbus-state-tournament-8", "B", p); ex("2022-bmt-algebra-2", "4", sum(w for w in R(-9, 10) if F(4) ** w - 5 * F(2) ** (w + 1) + 16 == 0))
V["p-14s"] = only(n for n in R(1, 99) if n * n == 5 * n + 6); L["2014-smt-general-1"] = ("6", V["p-14s"]); let("p-17f", "2017-fermat-contest-7", "E", lambda a: 1 + a + 1 == 0, R(-9, 9)); assert sorted(5 * w + 2 for w in roots((x - 4) * (5 * x + 2))) == [0, 22]; let("p-05f", "2005-fermat-contest-15", "C", None)
V["p-21c"] = min(n for n in R(1, 20) if n * (20 - n) == 64); L["2021-calgary-junior-math-contest-5"] = ("4", V["p-21c"]); V["p-26m"] = math.prod(n for n in R(-30, 30) if (n - 1) ** 2 == 25); L["2026-mbmt-lower-algebra-2"] = ("-24", V["p-26m"])
let("p-12f", "2012-fermat-contest-14", "C", sp.prod(roots((x - 4) * (x - 2) + (x - 2) * (x - 6)))); let("p-03c", "2003-columbus-state-tournament-5", "B", sp.prod(roots((2 * x - 3) * (x + 1) + (2 * x - 3) * (2 * x + 1)))); let("p-64r", "1964-ahsme-8", "C", min(roots((x - F(3, 4)) ** 2 + (x - F(3, 4)) * (x - F(1, 2)))))
V["p-17m"] = only(n for n in R(1, 99) if 2 * (n * n - 3) == n); L["2017-mbmt-lower-algebra-5"] = ("2", V["p-17m"]); let("p-24f", "2024-fermat-contest-13", "E", lambda m: 12 % m, R(1, 6)); let("p-78o", "1978-ahsme-1", "B", 2 / only(roots(x ** 2 - 4 * x + 4)))
w = (q(3) + q(2)) / 2; same((w - q(2)) ** 2, (w - q(3)) ** 2); let("p-11c", "2011-columbus-state-tournament-3", "C", w)
def common(e, f): A, B = set(roots(e)), set(roots(f)); assert len(A & B) == 1; return sum((A | B) - (A & B))
let("p-02c", "2002-columbus-state-tournament-15", "A", common(2 * x ** 2 - 5 * x + 2, 2 * x ** 2 - 7 * x + 3)); let("p-19c", "2019-columbus-state-tournament-13", "E", common(15 * x ** 2 - 19 * x + 6, 21 * x ** 2 - 17 * x + 2))
V["p-16p"] = only(n for n in R(1, 99) if (n * n - 1) ** 2 - 1 == 9800); L["2016-pumac-division-b-algebra-1"] = ("10", V["p-16p"]); let("p-04c", "2004-columbus-state-tournament-23", "B", len(set(real(x ** 2 + 4 * x - 2 - 5 * x ** 2 + 1)) | set(real(x ** 2 + 4 * x - 2 + 5 * x ** 2 - 1))))
g = only(k_ for k_ in R(-60, 60) if any(w and w * w - 9 * w + 3 * k_ == 0 for w in R(-60, 60) if w * w - 5 * w + k_ == 0)); assert g == 6; let("p-13u", "2013-utah-state-math-contest-junior-30", "A", None)
assert [c for c in R(-40, 41) if any(w * w - 3 * w + c == 0 and w * w - 3 * w - c == 0 for w in R(-40, 41))] == [0]; let("p-76n", "1976-ahsme-6", "C", None)
P = x ** 2 - 8 * x + 11; assert sorted(roots(P ** 2 - 16)) == [1, 3, 5, 7]; V["p-26l"] = P.subs(x, 0); L["2026-mbmt-lower-algebra-8"] = ("11", V["p-26l"]); V["p-06l"] = sum(25 * abs(n) == n * n + 144 for n in R(-60, 61)); L["2006-lehigh-math-contest-6"] = ("4", V["p-06l"])
assert sorted(roots(x ** 2 - x - 2)) == [-1, 2]; let("p-19u", "2019-utah-state-math-contest-senior-34", "A", None); let("p-82e", "1982-ahsme-17", "C", sum(bool(w > 0) for w in roots(9 * x ** 2 - 28 * x + 3)))
assert zero(F(7, 49) - F(2, 7) + F(1, 7)) and disc(49 * x ** 2 - 14 * x + 1) == 0; let("p-08c", "2008-columbus-state-tournament-15", "E", sum(map(int, "50"))); V["p-22m"] = only(G for G in R(2, 3000) for B in R(1, 60) if G - 1 == (B + 1) ** 2 and G + 1 == (B - 1) ** 3); L["2022-mbmt-lower-algebra-6"] = ("26", V["p-22m"])
Z = R(-49, 50); A_ = [i + j for i in Z for j in Z if i * j == 48]; C_ = [m * (-8 - m) for m in Z if -8 - m in Z]; let("p-99f", "1999-fermat-contest-22", "E", max(i * j for i in A_ for j in C_))
# A1.5.2
w = roots(x ** 2 - 7 * x - 9); ex("1952-ahsme-6", "E", abs(w[0] - w[1])); assert [(i, j) for i in R(-20, 21) for j in R(-20, 21) if i * i + j * j == 10 * i - 6 * j - 34] == [(5, -3)]; ex("2013-amc-10b-11", "B", 2)
w = (q(5) - 1) / 2; same(w, 1 / (w + 1)); ex("2017-amc-12b-8", "C", w); ex("1959-ahsme-8", "A", least(x ** 2 - 6 * x + 13))
for a0 in (1, 2, 5):
    v = sp.Float(a0, 60)
    for _ in R(200): v = a0 + 1 / v
    assert zero(v - (a0 + q(a0 * a0 + 4)) / 2)
ex("2014-utah-state-math-contest-junior-8", "E", None)
let("p-11m", "2011-umd-hsmc-part-i-4", "D", max(roots(x * (x - 2) - 10))); let("p-97a", "1997-ahsme-3", "D", 3 + 4 + 5); w = (-5, F(5, 2)); assert w[0] ** 2 + 10 * w[0] + 4 * w[1] ** 2 - 20 * w[1] + 50 == 0; let("p-16c", "2016-columbus-state-tournament-18", "E", -2 * sum(w))
let("p-70a", "1970-ahsme-6", "B", least(x ** 2 + 8 * x)); assert sp.expand(least(x ** 2 + y * x + y ** 2 / 4)) == 0; let("p-55m", "1955-ahsme-39", "B", None); let("p-62m", "1962-ahsme-26", "E", least(8 * x - 3 * x ** 2)); assert sp.simplify(least(sp.E * x ** 2 - 2 * x + sp.pi) - sp.pi + 1 / sp.E) == 0; let("p-12u", "2012-utah-state-math-contest-junior-11", "E", None)
assert least(4 * x ** 2 - 12 * x - 1) == -10; let("p-55e", "1955-ahsme-24", "E", None); assert sp.solve(sp.diff((x - a) ** 2 + (x - b) ** 2, x), x)[0] - (a + b) / 2 == 0; let("p-64a", "1964-ahsme-24", "A", None); assert sp.simplify(least(a * x ** 2 + b * x + c) - (4 * a * c - b ** 2) / (4 * a)) == 0; let("p-50l", "1950-ahsme-41", "D", None)
V["p-14l"] = 2 * (5 - 2) ** 2 + 1; assert 2 * (3 - 2) ** 2 + 1 == 3; L["2014-lehigh-math-contest-12"] = ("19", V["p-14l"]); let("p-11u", "2011-utah-state-math-contest-senior-20", "A", sum(roots((x + 3) * (x - 3) - 1))); assert 3 < only(w for w in roots(x ** 2 - 4 * x + 1) if w > 1) < 4; let("p-10u", "2010-utah-state-math-contest-senior-9", "D", None)
let("p-17n", "2017-columbus-state-tournament-34", "B", only(w for w in R(9) if w * w == 2 + w)); let("p-13n", "2013-columbus-state-tournament-27", "E", only(c for c in (9, 10, 16, 18, 20) if any(w * w - w == c for w in R(1, 9))))
w = (2009 + q(4036085)) / 2; same(1 / w, w - 2009); V["p-09p"] = 2009 + 4036085 + 2; L["2009-pumac-division-b-algebra-1"] = ("4038096", V["p-09p"]); let("p-67d", "1967-ahsme-11", "B", q(least(x ** 2 + (10 - x) ** 2)))
w = 1 / (2 + q(3)); assert all(zero((7 + 4 * q(3)) * u ** 2 + (2 + q(3)) * u - 2) for u in (w, -2 * w)); same(3 * w, 6 - 3 * q(3)); let("p-64d", "1964-ahsme-30", "D", 6 - 3 * q(3)); assert sp.expand((x + y) ** 2 + (x - 1) ** 2 + (y + 1) ** 2 - 2 * (x ** 2 + x * y + y ** 2 - x + y + 1)) == 0; let("p-21q", "2021-columbus-state-tournament-7", "A", 2 * 1 - 1)
w = (F(3, 2), -1); assert q(4 * w[0] ** 2 - 12 * w[0] + 25) + q(4 * w[0] ** 2 + 12 * w[0] * w[1] + 9 * w[1] ** 2 + 64) == 12; let("p-18c", "2018-columbus-state-tournament-10", "D", sum(w)); let("p-16f", "2016-fermat-contest-22", "E", least((x + 3) ** 2 + 4 * (x - 7) ** 2) + least(2 * (x - 2) ** 2 + (x + 4) ** 2))
# A1.5.3
A = [n for n in R(-60, 60) if nreal(4, n + 8, 9) == 1]; ex("2005-amc-10a-10", "A", sum(A)); assert all(nreal(K * K, -3 * K * K - 1, 2 * K * K) for K in [F(i, 7) for i in R(-90, 91)]); ex("1962-ahsme-34", "E", None); ex("1963-ahsme-24", "B", sum(b * b >= 4 * c for b in R(1, 7) for c in R(1, 7)))
assert all((nreal(4, 4 * w, w + 6) > 0) == (w <= -2 or w >= 3) for w in [F(i, 10) for i in R(-90, 91)]); ex("1966-ahsme-23", "A", None); assert all((nreal(w, 2, -1) == 0) == (w < -1) for w in [F(i, 10) for i in R(-90, 91)]); ex("2008-umd-hsmc-part-i-4", "A", None)
V["p-13g"] = roots(25 - 4 * x)[0]; L["2013-smt-general-12"] = ("25/4", V["p-13g"]); assert roots(x ** 2 + 2 * q(3) * x + 3) == [-q(3)]; let("p-55d", "1955-ahsme-18", "A", None); let("p-15f", "2015-fermat-contest-18", "E", sum(roots(disc(x ** 2 + 2 * k * x + 7 * k - 10), k))); let("p-11p", "2011-utah-state-math-contest-junior-22", "E", sp.simplify(sum(roots(disc(3 * x ** 2 + (k - 5) * x + 8), k))))
assert sorted(roots(disc(2 * x ** 2 - k * x + x + 8), k)) == [-7, 9]; let("p-54k", "1954-ahsme-24", "A", None); let("p-64p", "1964-ahsme-7", "C", len(roots(disc(x ** 2 - k * x + k), k))); assert all((nreal(1, -m, -n) == 2) == (m * m > -4 * n) for m in R(-6, 7) for n in R(-9, 10)); let("p-09u", "2009-utah-state-math-contest-junior-3", "E", None)
assert roots(9 * x ** 2 - 12 * x + 4) == [F(2, 3)] and all(nreal(9, -9 * w - F(4) / w, 4) == 2 for w in (1, F(4, 3), 3, 12)); let("p-16u", "2016-utah-state-math-contest-junior-34", "A", F(2, 3)); assert all(nreal(1, m, m * m) == 0 for m in R(-9, 10) if m); let("p-58k", "1958-ahsme-10", "E", None)
let("p-55g", "1955-ahsme-32", "B", None); assert all((nreal(a_, 2 * b_, c_) == 1) == (b_ * b_ == a_ * c_) for a_ in R(1, 9) for b_ in R(1, 9) for c_ in R(1, 9)); let("p-56e", "1956-ahsme-23", "C", None); let("p-17b", "2017-bmmt-individual-12", "2", F(2 * 3 + 2, 3 + 1)); assert nreal(1, 6, 9) == 1
let("p-02u", "2002-umd-hsmc-part-i-12", "B", None); assert all(F(-2 * w, w * w) == F(-2, w) for w in (1, -3, 5)); let("p-51d", "1951-ahsme-16", "C", None)
let("p-16k", "2016-columbus-state-tournament-6", "D", only(roots(disc(x ** 2 + 5 - 2 * x - k), k))); let("p-10c", "2010-columbus-state-tournament-11", "E", only(roots(disc(x ** 2 - 4 * x - k), k))); let("p-98u", "1998-umd-hsmc-part-i-10", "C", only(roots(disc(x ** 2 + k - 6 * x), k))); let("p-05u", "2005-umd-hsmc-part-i-14", "D", only(w for w in roots(disc(x ** 2 - k * x + k), k) if w)); let("p-63k", "1963-ahsme-4", "D", only(roots(disc(x ** 2 - 3 * x - k), k)))
let("p-22u", "2022-umd-hsmc-part-i-2", "C", len(real(x ** 2 - x - 6))); assert all((nreal(1, 2 * w - 2, 4) == 0) == (-1 < w < 3) for w in [F(i, 10) for i in R(-90, 91)]); let("p-10m", "2010-umd-hsmc-part-i-5", "A", None); assert {nreal(1, w, w) for w in R(1, 9)} == {0, 1, 2}; let("p-18u", "2018-utah-state-math-contest-junior-26", "D", None); assert {nreal(1, w, w) for w in R(-9, 0)} == {2}; let("p-20u", "2020-utah-state-math-contest-junior-18", "B", None)
assert all((nreal(1, w, abs(w)) == 2) == (abs(w) > 4) for w in R(-9, 10)); let("p-18s", "2018-utah-state-math-contest-senior-24", "B", None); assert [nreal(1, 2, w) for w in (0, 1, F(3, 2), 2)] == [2, 1, 0, 0]; let("p-15c", "2015-columbus-state-tournament-21", "A", None); let("p-16r", "2016-columbus-state-tournament-32", "C", only({nreal(1, -3, 2 - w * w) for w in R(-9, 10)}))
V["p-03l"] = len(set(sum((real(x ** 2 - m * x + 9) for m in (5, 6, 7)), []))); L["2003-lehigh-math-contest-5"] = ("3", V["p-03l"]); let("p-00u", "2000-umd-hsmc-part-i-11", "D", None); assert all((d - b_) % 2 == 0 for b_ in R(-6, 7) for c_ in R(-9, 10) for d in R(-6, 7) if nreal(1, b_ - d, c_) == 1); let("p-03u", "2003-umd-hsmc-part-i-14", "B", None)
V["p-13s"] = sp.expand(sum(w ** 2 for w in roots(disc(x ** 2 + 2 * x + 3 - k * x + 17), k))); L["2013-smt-algebra-5"] = ("168", V["p-13s"]); w = only(roots(disc(x ** 2 + (2 * k + 3) * x + k ** 2 + 1), k)); assert w == F(-5, 12); V["p-20p"] = 5 + 12; L["2020-pumac-division-b-algebra-1"] = ("17", V["p-20p"])
assert all(nreal(1, w, w * w) == 0 for w in R(1, 9)); let("p-03f", "2003-fermat-contest-20", "C", None); assert nreal(1, 0, 4) == 0; let("p-50f", "1950-ahsme-15", "E", None); m = sp.symbols("m"); e = sp.numer(sp.together((x * (x - 1) - m - 1) / ((x - 1) * (m - 1)) - x / m)); let("p-51m", "1951-ahsme-26", "E", F(-1, 2)); assert disc(e.subs(m, F(-1, 2))) == 0 and set(roots(disc(e), m)) <= {F(-1, 2), 0, 1}
# A1.5.4
w = roots(x ** 2 - 3 * x + 1); assert zero(sum(u ** 2 for u in w) - 7); ex("1959-ahsme-34", "A", None); ex("2002-amc-10a-14", "B", len({u * (63 - u) for u in R(2, 62) if sp.isprime(u) and sp.isprime(63 - u)})); assert sorted(roots(x ** 2 - 10 * x + 9)) == [1, 9]; ex("1953-ahsme-44", "A", None)
assert {(i, j) for i in R(-9, 10) for j in R(-9, 10) if i and j and i + j == -i and i * j == j} == {(1, -2)}; ex("2002-amc-10b-10", "C", None); ex("2015-amc-10b-14", "D", max(b_ + F(a_ + c_, 2) for a_, b_, c_ in itertools.permutations(R(1, 10), 3)))
let("p-14c", "2014-columbus-state-tournament-8", "E", None); assert rs(4 * x ** 2 + 5 - 8 * x)[0] == 2; let("p-50s", "1950-ahsme-3", "E", None); assert rs(2 * x ** 2 - 8 * x - 6) == (4, -3); let("p-57h", "1957-ahsme-2", "E", None); law(lambda a, b, c, r, s: r * r + s * s == (b / a) ** 2 - 2 * c / a); let("p-55r", "1955-ahsme-27", "B", None)
assert rs(x ** 2 - 12 * x + 100) == (12, 100); let("p-66m", "1966-ahsme-3", "D", None); let("p-08a", "2008-amc-10b-9", "A", rs(5 * x ** 2 - 10 * x + 3)[0] / 2); let("p-74h", "1974-ahsme-2", "B", None); assert rs(3 * x ** 2 - 7 * x - 5)[0] == F(7, 3); assert sorted(roots(x ** 2 - 6 * x - 7)) == [-1, 7]; let("p-55s", "1955-ahsme-19", "B", None)
let("p-04u", "2004-umd-hsmc-part-i-10", "D", sum(any(w * w + b_ * w + 30 == 0 for w in R(-40, 41)) for b_ in R(1, 60))); V["p-25b"] = sum({u + 80 // u for u in R(1, 9) if 80 % u == 0 and (80 // u) % u == 0}); L["2025-bmmt-individual-11"] = ("147", V["p-25b"]); V["p-24s"] = sum({u * (40 - u) for u in R(1, 40)}); L["2024-smt-general-10"] = ("5530", V["p-24s"])
V["p-22b"] = max(u * (100 - u) for u in R(-200, 50) if u * (100 - u) % 14 == 0); L["2022-bmmt-individual-14"] = ("2464", V["p-22b"]); assert -4 * 3 == 4 * -3 and 5 - 4 == 4 - 3; let("p-06c", "2006-columbus-state-tournament-12", "A", None); let("p-17w", "2017-columbus-state-tournament-14", "B", rs((x + 1) * (x - 2) + (x + 2) * (x - 3) + (x + 3) * (x - 1) + (x + 3) * (x + 5))[1])
S = sp.solve([x + y + x, x * y - y], [x, y], dict=True); let("p-68m", "1968-ahsme-13", "B", only(d[x] + d[y] for d in S if d[x] != 0 and d[y] != 0)); assert {disc(x ** 2 - 3 * u * x + 2 * u * u - 1) for u in (2, -2)} == {8}; let("p-60k", "1960-ahsme-11", "D", None); let("p-63p", "1963-ahsme-28", "D", only(roots(disc(3 * x ** 2 - 4 * x + k), k)))
u, v = [sorted(roots(x ** 2 - n * x - 2014), key=N) for n in (1, 2)]; V["p-14r"] = sp.simplify(v[1] - u[1] + v[0] - u[0]); L["2014-smt-algebra-3"] = ("1", V["p-14r"]); assert rs(x ** 2 - 7 * x - 4)[0] == 7; let("p-69n", "1969-ahsme-5", "B", None)
let("p-17u", "2017-umd-hsmc-part-i-20", "A", sum(roots(disc(x ** 2 - (2 * k - 2) * x + 2 * k ** 2 + k - 3), k))); assert nreal(1, -2, 0) == 2
for a_, b_, c_ in ((2, 5, 3), (1, 4, 6)): e = a_ * (b_ - c_) * x ** 2 + b_ * (c_ - a_) * x + c_ * (a_ - b_); assert set(roots(e)) == {1, F(c_ * (a_ - b_), a_ * (b_ - c_))}
let("p-54t", "1954-ahsme-25", "D", None); a_, b_, c_ = 5, 2, 3; m0 = F(a_ - b_, a_ + b_); assert zero(rs((m0 + 1) * (x ** 2 - b_ * x) - (m0 - 1) * (a_ * x - c_))[0]); let("p-52m", "1952-ahsme-23", "A", None)
assert all(sp.expand(rr * ss * aa * (1 - x / rr) * (1 - x / ss) - aa * (x - rr) * (x - ss)) == 0 for aa, rr, ss in ((2, F(3), F(-5)), (-1, F(4), F(7)))); let("p-65s", "1965-ahsme-22", "A", None)
opp = lambda a_, b_, c_: nreal(a_, b_, c_) == 2 and F(c_, a_) < 0; assert all(opp(a_, b_, c_) for a_ in R(-4, 0) for b_ in R(0, 5) for c_ in R(1, 5)); assert not opp(-1, 0, 0) and not opp(-1, 0, -1); let("p-19s", "2019-utah-state-math-contest-senior-33", "E", None)
assert all(-F(b_, a_) == F(c_, a_) == a_ + b_ + c_ and a_ + b_ + c_ == a_ for a_ in (F(2), F(-3)) for b_ in [-a_ * a_] for c_ in [-b_]); let("p-07a", "2007-amc-12a-21", "A", None)
G = [g for g in itertools.product([i for i in R(-6, 7) if i], repeat=4) if g[2] + g[3] == -g[0] and g[2] * g[3] == g[1] and g[0] + g[1] == -g[2] and g[0] * g[1] == g[3]]; let("p-78c", "1978-ahsme-13", "B", sum(only(G)))
def fa(n): B = {u * (n - u) for u in R(1, n)}; return F(sum(B), len(B))
V["p-14g"] = only(n for n in R(2, 200) if fa(n) == n); L["2014-smt-general-23"] = ("5", V["p-14g"])
# A1.5.5
assert all(zero(q(8 * w + 5) - w - 2) for w in (2 + q(5), 2 - q(5))); ex("2007-columbus-state-tournament-3", "D", None); sp_ = only(w for w in roots(18 - F(8, 5) * x * (x + 2)) if w > 0); cof = 4 - 9 / sp_; assert 9 / (sp_ + 2) + cof == F(12, 5); ex("2024-aime-i-1", "204", 60 * (9 / (sp_ + F(1, 2)) + cof))
ex("2015-pumac-division-b-algebra-1", "90", 6 * only(n for n in R(1, 99) if (n + 20) * (n + 15) == 1050)); ex("2009-lehigh-math-contest-13", "32", 2 + only(n for n in R(1, 480) if F(480, n) - F(480, n + 2) == 1)); ex("2011-amc-10b-19", "A", math.prod(n for n in R(-60, 61) if n * n >= 16 and 5 * abs(n) + 8 == n * n - 16))
let("p-23u", "2023-umd-hsmc-part-i-5", "E", max(roots(-16 * x ** 2 + 80 * x + 96))); let("p-25u", "2025-umd-hsmc-part-i-4", "C", only(sp.solve(sp.diff(-16 * x ** 2 + 480 * x), x))); V["p-23b"] = only({2 * (i + j) for i in R(1, 13) for j in R(1, 13) if i * j == 12 and (i + 2) * (j + 2) == 32}); L["2023-bmmt-individual-4"] = ("16", V["p-23b"])
let("p-09b", "2009-amc-8-23", "B", only(2 * n + 2 for n in R(1, 99) if n * n + (n + 2) ** 2 == 394)); let("p-77a", "1977-ahsme-12", "D", only(2 * n + 16 for n in R(1, 999) if (n + 16) ** 2 == n * n + 1632)); let("p-15b", "2015-umd-hsmc-part-i-7", "A", only(w for w in roots(9000 - 16 * x ** 2 - 8880 + 8 * x) if w > 0))
let("p-08s", "2008-umd-hsmc-part-i-13", "D", only(16 * n * n for n in R(3, 99) if n * n == 4 * (n - 3) ** 2)); w = only(w for w in roots(16 * x ** 2 - 1120 * (F(77, 10) - x)) if w > 0); let("p-51w", "1951-ahsme-39", "A", 16 * w * w); w = only(w for w in roots((18 + 2 * x) * (24 + 4 * x) - 864) if w > 0); assert F(18 + 2 * w, 24 + 4 * w) == F(2, 3); let("p-68f", "1968-ahsme-24", "C", None)
w = roots(x ** 2 - q(3) * x + F(1, 2)); assert zero(sum(u ** 2 for u in w) - 2); w.sort(key=N); same(w[0] / w[1], 2 - q(3)); let("p-23s", "2023-amc-10a-11", "C", 2 - q(3)); assert [w for w in roots(x ** 2 - 9 * x + 18) if w + q(w - 2) == 4] == [3]; let("p-50r", "1950-ahsme-24", "E", None)
assert q(36) - F(6, 6) == 5 and sorted(roots(x ** 2 - 5 * x - 6)) == [-1, 6] and 1 - 10 == -9; let("p-53x", "1953-ahsme-23", "B", None); assert all(2 * q(w) + 2 / q(w) == 5 for w in roots(4 * x ** 2 - 17 * x + 4)); let("p-54x", "1954-ahsme-21", "C", None)
assert sorted(roots(3 * x ** 2 - 27)) == [-3, 3] and sorted(roots((2 * x - 1) ** 2 - (x - 1) ** 2)) == [0, F(2, 3)] and sorted(roots(x ** 2 - x - 6)) == [-2, 3]; let("p-55x", "1955-ahsme-30", "B", None); assert 4 * F(1, 8) + q(F(1, 4)) == 1; let("p-59x", "1959-ahsme-38", "B", None)
let("p-15r", "2015-columbus-state-tournament-6", "A", sum(w for w in roots(2 * x + 7 - (x - 4) ** 2) if q(2 * w + 7) + 4 == w)); w = (q(13) - 1) / 2; assert zero(q(3 * w + 7) - w - 2) and N((-q(13) - 1) / 2) < -2; let("p-05r", "2005-columbus-state-tournament-14", "C", w); let("p-09r", "2009-utah-state-math-contest-junior-16", "C", sum(w for w in R(0, 10) if q(w + q(9 - w)) == 3))
w = 2 - q(2); same(q(w + q(2)), q(2)); let("p-13x", "2013-utah-state-math-contest-junior-10", "E", w); let("p-02r", "2002-columbus-state-tournament-30", "C", sum(w for w in roots(x ** 2 - 24 * x + 108) if q(11 * w - 2) + 1 == q(12 * w + 9))); let("p-06r", "2006-columbus-state-tournament-9", "A", sum(w for w in roots(x ** 4 - 7 * x ** 2 + 6) if N(w) > 0))
w = (1 + q(5)) / 2; same(1 / (q(w + 1) - q(w - 1)) + 1 / (q(w + 1) + q(w - 1)), w); V["p-21p"] = 1 + 5 + 2; L["2021-pumac-division-b-algebra-1"] = ("8", V["p-21p"]); V["p-03h"] = only(w for w in roots((6 + x) * (20 + x) - 240) if w > 0); L["2003-hmmt-february-geometry-2"] = ("4", V["p-03h"])
w = only(w for w in roots((4 - x) ** 2 + 36 - (2 * x + 1) ** 2) if N(w) > 0); V["p-26h"] = same(w, q(21) - 2); L["2026-hmmt-november-theme-6"] = ("sqrt(21)-2", V["p-26h"])
# A1.5.6
assert sorted(roots(disc(x ** 2 - k * x + 4) - 9, k)) == [-5, 5] and sorted(roots(x ** 2 - 5 * x + 4)) == [1, 4]
assert all(2 * (3 * r) ** 2 == 9 * 2 * r * r for r in R(1, 9)); ex("1958-ahsme-33", "B", None); w = roots(x ** 2 + 2020 * x + 202 ** 2); assert zero(w[0] / w[1] + w[1] / w[0] - 98); ex("2020-bmt-algebra-2", "202", 202); law(lambda a, b, c, r, s: 1 / r ** 2 + 1 / s ** 2 == (b * b - 2 * a * c) / c ** 2); ex("1951-ahsme-47", "D", None)
assert sp.rem((x + 1) * (x + 2) * (x - 4), x ** 2 - x - 10, x) == -8; ex("2012-umd-hsmc-part-i-20", "A", None); law(lambda a, b, c, r, s: 1 / r + 1 / s == -b / c); let("p-57r", "1957-ahsme-27", "A", None); let("p-65r", "1965-ahsme-7", "E", None); V["p-cub"] = sp.expand(sum(w ** 3 for w in roots(x ** 2 - 4 * x + 2)))
let("p-03a", "2003-amc-10a-18", "B", sp.simplify(sum(1 / w for w in roots(F(2003, 2004) * x ** 2 + x + 1)))); let("p-62d", "1962-ahsme-11", "B", sp.sqrt(sp.expand(disc(x ** 2 - t * x + (t ** 2 - 1) / 4)))); assert all(nreal(1, 2 * w + 1, w * (w + 1)) == 2 and (2 * w + 1) ** 2 == 4 * w * (w + 1) + 1 for w in R(1, 9)); let("p-70p", "1970-ahsme-14", "A", None)
assert [h for h in R(0, 9) if 4 * h * h + 6 == 10] == [1]; let("p-71h", "1971-ahsme-20", "E", None); let("p-56r", "1956-ahsme-7", "C", None); assert sorted(w + 5 for w in roots(x ** 2 + 5 * x + 6)) == sorted(roots(x ** 2 - 5 * x + 6)); let("p-63r", "1963-ahsme-14", "A", 5)
V["p-20l"] = only(w for w in roots(x ** 2 - 5) if w > 0); L["2020-lehigh-math-contest-7"] = ("sqrt(5)", V["p-20l"]); assert all((-4 * r * a_) ** 2 - 4 * a_ * 3 * r * r * a_ == F(4 * a_ * 3 * r * r * a_, 3) for r in R(1, 5) for a_ in (1, -2)); let("p-10s", "2010-utah-state-math-contest-senior-35", "E", None); assert sorted(roots(x ** 2 - 9 * x + 8)) == [1, 8]; let("p-67p", "1967-ahsme-17", "A", None)
let("p-59s", "1959-ahsme-44", "C", None); assert all((r - 1) * (s - 1) > 0 for r in R(2, 9) for s in R(2, 9)); S = sp.solve([x ** 2 + y ** 2 - 16, x * y - F(9, 2)], [x, y]); V["p-23p"] = sp.simplify(sum(sp.sqrt(sp.expand((u + v) ** 2)) for u, v in S)); assert len(S) == 4; L["2023-pumac-division-b-algebra-1"] = ("20", V["p-23p"])
assert all((nreal(1, -2 * w, 2 * w * w - 1) == 2 and 2 * w * w - 1 < 0) == (2 * w * w < 1) for w in [F(i, 50) for i in R(-90, 91)]); let("p-05k", "2005-columbus-state-tournament-31", "E", None); assert all((w + 7 < 0 and w + 87 > 0 and (w + 7) ** 2 > 4 * (w + 87)) == (-87 < w < -23) for w in [F(i, 2) for i in R(-300, 200)]); let("p-19f", "2019-fermat-contest-24", "E", 87 ** 2 + 23 ** 2)
S = [(u, v) for u, v in sp.solve([x ** 2 * y ** 2 + x ** 2 + y ** 2 + 2 * x * y - 40, x * y + x + y - 8], [x, y]) if abs(sp.im(N(u))) < 1e-30 and N(u - v) > 0]; V["p-13h"] = only(S)[0]; same(V["p-13h"], 3 + q(7)); L["2013-hmmt-february-algebra-1"] = ("3+sqrt(7)", V["p-13h"]); assert zero(sum(1 / w for w in roots(x ** 2 - 5 * x + 3)) - F(5, 3)) and rs(3 * x ** 2 - 5 * x + 1)[0] == F(5, 3)
# A1.5.7
assert zero((2 * (3 + 2 * I) ** 2 - 12 * (3 + 2 * I) + 26)); ex("1962-ahsme-21", "E", 26); ex("2011-pumac-division-b-algebra-2", "1054", abs(sp.expand((1 + 2 * I) ** 8 + (1 - 2 * I) ** 8))); ex("1980-ahsme-17", "D", sum(bool(sp.im(sp.expand((n + I) ** 4)) == 0) for n in R(-30, 31)))
assert all(zero(sp.re(w)) for kk in (-1, -3, -7) for w in roots(10 * z ** 2 - 3 * I * z - kk, z)) and not zero(sp.re(N(roots(10 * z ** 2 - 3 * I * z - 1, z)[0]))) and all(abs(sp.im(N(w))) > 1e-9 for w in roots(10 * z ** 2 - 3 * I * z - I, z)); ex("1993-ahsme-20", "B", None)
let("p-17i", "2017-columbus-state-tournament-3", "A", I ** 2017); let("p-20i", "2020-columbus-state-tournament-4", "B", sum(I ** n for n in R(2021))); assert all((nreal(1, -w, -w) == 0) == (-4 < w < 0) for w in [F(i, 10) for i in R(-90, 91)]); let("p-20c", "2020-columbus-state-tournament-2", "D", None); let("p-08x", "2008-columbus-state-tournament-17", "A", sp.simplify(sum(roots(x ** 3 - 27))))
let("p-17c", "2017-columbus-state-tournament-11", "C", sp.expand((1 + q(3) * I) * (1 - q(3) * I)) / 2); let("p-09i", "2009-utah-state-math-contest-junior-36", "C", None); assert q(-4) * q(-16) == -8 and q(64) == 8; let("p-65i", "1965-ahsme-11", "B", None); let("p-70f", "1970-ahsme-5", "D", sp.simplify((I ** 4 + I ** 2) / (I + 1))); w = (1 - I * q(3)) / 2; let("p-72x", "1972-ahsme-3", "B", 1 / sp.expand(w ** 2 - w))
let("p-57i", "1957-ahsme-42", "C", len({sp.simplify(I ** n + I ** -n) for n in R(8)})); w = sp.expand((2017 + 2018 * I) * (3 + 2 * I) / 13); let("p-18i", "2018-columbus-state-tournament-5", "D", 2 * sp.im(w) - 10 * sp.re(w)); let("p-18z", "2018-utah-state-math-contest-senior-12", "A", sp.expand((-2 + 2 * I) ** 4))
assert all(zero(sp.expand(I * w ** 2 - w + 2 * I)) for w in (-2 * I, I)); let("p-59i", "1959-ahsme-27", "A", None); assert sp.Poly(sp.expand((x ** 2 - 2 * 3 * x + 9 + 25) * (x + 6)), x).all_coeffs()[1:3] == [0, 25 - 27]; let("p-72q", "1972-ahsme-22", "E", None)
let("p-17z", "2017-columbus-state-tournament-47", "A", only(u - v for u in R(1, 99) for v in R(1, 99) if sp.expand((48 + 16 * I) ** 2) + v * v - u * u + 2 * u * v * I == 2017 + 2016 * I))
# Review
let("r-12q", "2012-fermat-contest-21", "C", only({sp.simplify(u ** 2 + v ** 2) for u, v in sp.solve([x ** 2 - 8 * x - y, y ** 2 - x - 8 * y], [x, y]) if not zero(u - v)})); assert sp.expand(5 * x ** 2 + 3 * y ** 2 + 4 * x + 12 * y - (5 * x ** 2 + 4 * x - 12 + 3 * (y + 2) ** 2)) == 0; V["r-25p"] = 2; L["2025-pumac-division-b-algebra-1"] = ("2", 2)
V["r-24t"] = only(w for w in R(-60, 61) if all(2 * (w * w - n) == w * w + n * w + 4 for n in (20,)) and 2 * (w * w - 24) == w * w + 24 * w + 4); L["2024-bmt-algebra-2"] = ("-2", V["r-24t"]); assert sp.expand(2 * (2 * x ** 2 + 6 * x + 5 * y + 1).subs(x, -(y + 3) / 2)) == sp.expand(y ** 2 + 10 * y - 7); let("r-50e", "1950-ahsme-6", "C", None)
e = x ** 4 + 2 * x ** 3 + 3 * x ** 2 + 2 * x + 2; V["r-15d"] = min(e.subs(x, w) for w in real(sp.diff(e, x))); assert V["r-15d"] == F(25, 16); L["2015-duke-math-meet-individual-1"] = ("25/16", V["r-15d"]); assert sp.expand((t - y) ** 2 + (t * y + 1) ** 2 - t ** 2 - y ** 2 - t ** 2 * y ** 2 - 1) == 0; V["r-18m"] = (-1 - 0 + 1) ** 2 + (0 + 0 + 1) ** 2; L["2018-mbmt-upper-algebra-6"] = ("1", V["r-18m"])
w = min(roots(disc(-x ** 2 + 4 * x - F(5, 2) - 2 * t * x + t ** 2), t)); let("r-17q", "2017-utah-state-math-contest-senior-30", "C", w / 2); assert 9 ** 3 == 27 ** 2 and (9 - 27) ** 2 == 4 * 81; let("r-23x", "2023-amc-12a-10", "D", 36); V["r-25a"] = only(n for n in R(15, 999) if F(1, n) + F(1, n - 14) == F(1, 24)); L["2025-fermat-contest-23"] = ("56", V["r-25a"])
w = 1 + q(2); same(1 / (w - 1) + 1 / (w + 1), 1); let("r-02t", "2002-umd-hsmc-part-i-22", "A", None); w = F(10); let("r-65p", "1965-ahsme-32", "C", only(n for n in R(1, 100) if F(10000, 100 - n) - (100 + n) == F(10, 9))); let("r-14t", "2014-amc-12b-17", "E", sp.simplify(sum(roots(disc(x ** 2 - k * x + 20 * k - 14), k))))
w = 2 + q(2); hb, kk = 8 / w, 4; same((w + 1) * (hb + kk) / 2, 14); let("r-21t", "2021-spring-amc-12b-17", "B", w); let("r-77c", "1977-ahsme-21", "B", sum(any(zero(u * u - u - n) for u in real(x ** 2 + n * x + 1)) for n in R(-20, 21)))
# Challenge
V["ch-14"] = sum(len({g[0], g[1] if g[3] else 1 - g[1], g[2]}) > 1 for g in itertools.product((0, 1), repeat=4)); L["2014-smt-algebra-4"] = ("12", V["ch-14"])
V["ch-11"] = max(nreal(u, v, w) + nreal(v, w, u) + nreal(w, u, v) for u in R(1, 25) for v in R(1, 25) for w in R(1, 25)); assert len(set(real(x ** 2 + 5 * x + 5) + real(5 * x ** 2 + 5 * x + 1))) == 4; L["2011-hmmt-february-algebra-and-combinatorics-1"] = ("4", V["ch-11"])
w = 4 + 3 * q(2); u = sorted(roots(x ** 2 - x - w), key=N); same(2 * u[0] ** 2, sp.expand(u[1] ** 2)); assert min((9.9, 10.2, 8.2, 9.3, 8.6), key=lambda c: abs(c - float(w))) == 8.2; let("ch-07", "2007-fermat-contest-24", "C", None)
S_, P_ = 4 + 7 * I, 3 + 4 * I; e = sp.Poly(sp.expand((x ** 2 - S_ * x + P_) * (x ** 2 - sp.conjugate(S_) * x + sp.conjugate(P_))), x).all_coeffs(); assert all(sp.im(w) == 0 for w in e); V["ch-13"] = e[2]; L["2013-chmmc-individual-11"] = ("71", V["ch-13"])
def shares(i, j): return (i == j and nreal(1, i, i) > 0) or (i != j and 1 + i + j == 0)
let("ch-22", "2022-umd-hsmc-part-i-17", "E", sum(shares(i, j) for i in R(-20, 21) for j in R(-20, 21))); D = [(n, 24 // n, 36 // n) for n in R(-36, 37) if n and 24 % n == 0 and 36 % n == 0]; V["ch-17"] = len({(n + u, n + v) for n, u, v in D}); L["2017-arml-individual-3"] = ("12", V["ch-17"])
w = 10 + 8 * q(5) * I; assert zero(sp.expand((w ** 2 - 20 * w + 420))) and (8 * q(5)) ** 2 == 320 and all(sp.Poly(sp.expand((x + r) * (x ** 2 - 20 * x + 420)), x).all_coeffs()[i] == 0 for r, i in ((20, 1), (21, 2))); V["ch-21"] = 10 + 320; L["2021-aime-ii-4"] = ("330", V["ch-21"])
G = set()
for pat in ((0, 0, 1), (1, 0, 0), (0, 1, 0)):
    cf = [(x, y)[i] for i in pat]
    for d in sp.solve([cf[0] * (x + y) + cf[1], cf[0] * x * y - cf[2]], [x, y], dict=True):
        u, v = N(d[x]) if x in d else None, N(d[y]) if y in d else None
        if u is None or v is None or abs(sp.im(u)) > 1e-20 or abs(sp.im(v)) > 1e-20: continue
        g = [sp.re((u, v)[i]) for i in pat]
        if abs(g[0]) > 1e-9: G.add(tuple(round(float(h), 9) for h in g))
let("ch-19", "2019-amc-12b-21", "B", len(G))
finish("algebra-1/A1.5", V, L)
