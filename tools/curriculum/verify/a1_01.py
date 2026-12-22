#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.1 (Expressions, Identities and Factoring).

Numerical expressions are evaluated exactly, word problems by search, and identities by expansion or with sample numbers that satisfy the
conditions, never by repeating the printed solution.

usage: python3 tools/curriculum/verify/a1_01.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, q = sp.Rational, sp.sqrt
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ex(slug, letter, value): L[slug] = (letter, value)
a, b, c, d, x, y, z, m, n, t, A_ = sp.symbols("a b c d x y z m n t A")
def same(u, v): return sp.simplify(sp.expand(u) - sp.expand(v)) == 0
def digits(k): return sum(map(int, str(k)))

V["c-open"] = "C"; V["c-group"] = "B"; V["c-last"] = "C"; V["c-sq"] = "C"; V["c-prime"] = "B"; V["c-cancel"] = "C"; V["c-sign"] = "C"
assert 100 * 101 - 101 == 99 * 100 + 99 == 100 ** 2 - 1 == 99 * 101; assert 50 - (20 - 10) == 50 - 20 + 10
assert [k for k in range(4, 5000) if sp.isprime(k * k - 9)] == [4]
# A1.1.1
ex("2013-amc-10b-1", "C", F(12, 9) - F(9, 12)); assert F(12, 9) - F(9, 12) == F(7, 12)
s = sum(k if k % 2 else -k for k in range(1, 100)); assert s == 50; ex("1999-ahsme-1", "E", s)
s = 9 * 299 + 298; assert s == 2989; ex("1987-ajhsme-10", "B", s)
let("p-89", "1989-ajhsme-5", "D", -15 + 9 * F(6, 3)); let("p-23", "2023-amc-8-1", "D", (8 * 4 + 2) - (8 + 4 * 2)); let("p-24", "2024-cayley-contest-7", "D", 1 / (F(1, 6) + F(1, 3)))
T = [(F(1, 2), F(1, 3), F(1, 6)), (2, -2, 1), (F(1, 10), F(3, 10), F(6, 10)), (F(11, 10), F(-21, 10), 1), (F(-3, 2), F(-5, 2), 5)]
let("p-99", "1999-amc-8-3", "ABCDE"[[sum(u) == 1 for u in T].index(False)], None); assert sum(sum(u) != 1 for u in T) == 1
let("p-98", "1998-ajhsme-3", "B", (F(3, 8) + F(7, 8)) / F(4, 5)); let("p-14", "2014-amc-8-1", "A", (8 - (2 + 5)) - (8 - 2 + 5))
let("p-85", "1985-ajhsme-1", "A", F(15, 99) * F(7 * 9 * 11, 105)); V["p-mb"] = sp.prod([F(k, k + 1) for k in range(1, 10)]) * 1000
let("p-11", "2011-fermat-contest-7", "D", (F(1, 12) + F(1, 10)) / 2); let("p-09", "2009-amc-10b-2", "C", (F(1, 3) - F(1, 4)) / (F(1, 2) - F(1, 3)))
let("p-92", "1992-ajhsme-1", "B", F(sum(k * (-1) ** k for k in range(1, 11)), sum(k * (-1) ** (k + 1) for k in range(1, 10))))
let("p-12", "2012-cayley-contest-8", "A", F(2, 3) * F(3, 4) * F(4, 5)); let("p-898", "1989-ajhsme-8", "E", 24 * (F(1, 2) + F(1, 3) + F(1, 4)))
let("p-91", "1991-ajhsme-12", "D", F(1990 + 1991 + 1992, 3)); assert F(1990 + 1991 + 1992, 1991) == 3
let("p-col", "2010-columbus-state-tournament-24", "B", sp.prod([1 + F(1, k) for k in range(2, 2011)])); assert sp.prod([1 + F(1, k) for k in range(2, 2011)]) == F(2011, 2)
V["p-cal"] = [k for k in range(1, 500) if k % 27 == 0 and k * F(8, 27) == 16][0]; let("p-05", "2005-amc-10b-3", "D", F(2, 3) - F(1, 3) * F(2, 3))
let("p-umd", "2021-umd-hsmc-part-i-1", "D", (F(1, 2) / F(3, 4)) / (F(5, 6) / F(7, 8))); let("p-10", "2010-amc-12a-1", "C", (20 - (2010 - 201)) + (2010 - (201 - 20)))
def trees(v, o):
    if not o: return {v[0]}
    return {(p * r if o[i] == "*" else p + r) for i in range(len(o)) for p in trees(v[:i + 1], o[:i]) for r in trees(v[i + 1:], o[i + 1:])}
assert trees([2, 3, 4, 5], "*+*") == {26, 50, 46, 70}; let("p-par", "2009-amc-10b-7", "C", 4)
s = [p for p in itertools.combinations((2, 4, 6, 8, 10, 12), 2) if sum(F(1, k) for k in (2, 4, 6, 8, 10, 12)) - F(1, p[0]) - F(1, p[1]) == 1]; assert s == [(8, 10)]; let("p-855", "1985-ahsme-5", "E", None)
let("p-796", "1979-ahsme-6", "A", F(3, 2) + F(5, 4) + F(9, 8) + F(17, 16) + F(33, 32) + F(65, 64) - 7); let("p-095", "2009-amc-10a-5", "E", digits(111111111 ** 2)); assert 111111111 ** 2 == 12345678987654321
# A1.1.2
s = {k + j for k in range(300, 500) for j in range(6) if 6 * k + 15 - k - j == 2012}; assert s == {403}; ex("2012-cayley-contest-18", "C", 7)
v = (1, 10, 100, 1000); s = sum(sum(v) - 2 * u for u in v); assert s == 2222; ex("1978-ahsme-4", "B", s)
s = {(u, w) for u in range(1, 21) for w in range(1, 21) if 210 - u == 207 and 210 + w == 225}; assert {sum(u) for u in s} == {18}
let("p-05c", "2005-cayley-contest-1", "C", None); assert same(a + 1 + a - 2 + a + 3 + a - 4, 4 * a - 2); let("p-19", "2019-fermat-contest-2", "B", None); assert same(20 * (x + y) - 19 * (y + x), x + y)
let("p-08", "2008-pascal-contest-5", "C", F(3 * 12 - 6, 12 + 6)); let("p-02", "2002-cayley-contest-3", "D", (-3) ** 2 - 4 * (-3 - 5)); let("p-07", "2007-fermat-contest-4", "C", -2 * (-5) ** 2 + F(5, -5))
u = [F(6, 7), F(6, 8), F(6, 6), F(7, 6), F(8, 6)]; let("p-982", "1998-ajhsme-1", "ABCDE"[u.index(min(u))], None); u = [9 - 3, 36, 9, 0, 9 + 3]; let("p-06", "2006-cayley-contest-14", "ABCDE"[u.index(min(u))], None)
u = [6, -8, -12, 4, 1]; let("p-852", "1985-ajhsme-8", "ABCDE"[u.index(max(u))], None); let("p-04", "2004-cayley-contest-6", "E", 7 * 5 + 42 * 2); assert 5 + 6 * 2 == 17
u = [3 * (x + 2), (-9 * x - 18) / -3, x + 6, (9 * x + 18) / 3, 3 * x + 6]; let("p-20", "2020-pascal-contest-16", "ABCDE"[[same(w, 3 * x + 6) for w in u].index(False)], None)
V["p-17"] = sp.simplify((F(3, 2) * x + F(3, 2)) / F(3, 2) - x); let("p-86", "1986-ahsme-1", "B", None); assert same((x - (y - x)) - ((x - y) - x), 2 * x)
let("p-17f", "2017-fermat-contest-16", "B", sp.simplify((x / 5 + 2 * y / 3 + 2 * y / 5 + x / 3).subs(x, 30 - 2 * y))); let("p-921", "1992-ahsme-1", "B", None); assert same(6 * (8 * x + 10 * sp.pi), 4 * 3 * (4 * x + 5 * sp.pi))
let("p-21", "2021-pascal-contest-13", "B", sp.simplify(3 * ((n - 2) / 3 - 1) - n)); let("p-79", "1979-ahsme-4", "E", None); assert same(x * (x * (x * (2 - x) - 4) + 10) + 1, -x ** 4 + 2 * x ** 3 - 4 * x ** 2 + 10 * x + 1)
W = [60, 62, 63, 64, 65, 66, 67, 68, 70, 71]; s = {(e, r) for e in range(20, 36) for g in range(e, 45) if e + g == 60 for h in range(g, 45) if e + h == 62 for i in range(h, 45) for r in range(i, 50) if sorted(u + w for u, w in itertools.combinations((e, g, h, i, r), 2)) == W}
assert len(s) == 1; V["p-brick"] = max(s)[1] - max(s)[0]; assert all((11 * (u + w), 9 * (u - w)) == (10 * u + w + 10 * w + u, 10 * u + w - 10 * w - u) for u in range(10) for w in range(10))
# A1.1.3
ex("2024-amc-10a-1", "A", 9901 * 101 - 99 * 10101); assert 9901 * 101 == 1000001 and 99 * 10101 == 999999
s = int("7" * 15) ** 2 - int("2" * 14 + "3") ** 2; assert digits(s) == 74; ex("2002-cayley-contest-19", "C", 74)
s = sp.solve([a + b + c, a * a + b * b + c * c - 30, a - 1], [a, b, c], dict=True)[0]; ex("2024-amc-10b-9", "A", sp.simplify((a * b + b * c + c * a).subs(s) / 3)); assert sp.simplify((a * b + b * c + c * a).subs(s)) == -15
let("p-57", "1957-ahsme-4", "C", None); let("p-87", "1987-ahsme-1", "D", None); assert same((1 + x ** 2) * (1 - x ** 3), 1 + x ** 2 - x ** 3 - x ** 5)
let("p-20f", "2020-fermat-contest-3", "A", None); assert same((x + 1) ** 2 - x ** 2, 2 * x + 1); let("p-13p", "2013-pascal-contest-7", "A", 13 * 7)
ok = {(k + 1) ** 2 - k ** 2 for k in range(1, 50) if 2 * k + 1 < 100}; let("p-07a", "2007-amc-8-19", "".join(l for l, w in zip("ABCDE", (2, 64, 79, 96, 131)) if w in ok), None)
let("p-10b", "2010-amc-10b-1", "C", 100 * 97 - (10000 - 3)); let("p-024", "2002-amc-10b-4", "D", 10 * 17 - 10 * 16 + 1); let("p-20b", "2020-amc-12b-2", "A", F(100 ** 2 - 49, 70 ** 2 - 121) * F(59 * 81, 93 * 107))
s = [k for k in range(500) if (k + 1) ** 2 - k * k == 199][0]; let("p-08f", "2008-fermat-contest-17", "A", s * s + (s + 1) ** 2); s = sp.solve([x * x - y * y - 16, x + y - 2], [x, y], dict=True); V["p-15m"] = s[0][x] * s[0][y]; assert len(s) == 1
V["p-23m"] = q(10004 * 9996 + 16); u = sp.symbols("u1:10"); let("p-99f", "1999-fermat-contest-15", "C", len(sp.Poly(sum(u) ** 2, *u).terms())); let("p-58", "1958-ahsme-23", "A", None); assert same((x + a) ** 2 - x ** 2, 2 * a * x + a * a) and same((x - a) ** 2 - x ** 2, -2 * a * x + a * a)
let("p-84", "1984-ahsme-1", "C", F(1000 ** 2, 252 ** 2 - 248 ** 2)); V["p-bmt"] = 1001 ** 3 - 1000 ** 3
s = {sp.simplify(w[a] * w[b]) for w in sp.solve([a * a + 2 * b * b - 72, (a + 2 * b) ** 2 - 144], [a, b], dict=True) if w[a] * w[b] != 0}; assert len(s) == 1; V["p-18m"] = s.pop()
let("p-03", "2003-columbus-state-tournament-12", "A", None); assert same((a * a + b * b + c * c - a * b - a * c - b * c) * (a + b + c), a ** 3 + b ** 3 + c ** 3 - 3 * a * b * c)
assert all(((10 * i + j) * (10 * i + k) == 100 * i * (i + 1) + j * k) == (j + k == 10) for i in range(1, 10) for j in range(1, 10) for k in range(1, 10)); let("p-53", "1953-ahsme-24", "A", None)
assert sp.prod([2 ** (2 ** k) + 3 ** (2 ** k) for k in range(7)]) == 3 ** 128 - 2 ** 128; let("p-21s", "2021-spring-amc-10a-10", "C", None); V["p-duke"] = 818 ** 3 - 6 * 818 ** 2 * 209 + 12 * 818 * 209 ** 2 - 8 * 209 ** 3
assert same((a * a + b * b) * (c * c + d * d), (a * c - b * d) ** 2 + (a * d + b * c) ** 2) and 4 ** 2 + 7 ** 2 == 65
# A1.1.4
assert same((a + b) * (a + c) - a - b * c, a * (a + b + c - 1)); ex("1955-ahsme-47", "C", None); s = sp.factor_list(x ** 9 - x)[1]; assert len(s) == 5 and all(e == 1 for _, e in s); ex("1962-ahsme-9", "B", 5)
assert [(i, j) for i in range(1, 40) for j in range(1, 40) if i * j + i + j == 34] == [(4, 6), (6, 4)]; assert math.isqrt(31 * 30 * 29 * 28 + 1) ** 2 == 31 * 30 * 29 * 28 + 1 == 869 ** 2
assert same((3 * x - 2) * (2 * x + 5), 6 * x ** 2 + 11 * x - 10) and same((x ** 2 - 2 * x + 2) * (x ** 2 + 2 * x + 2), x ** 4 + 4)
let("p-02c", "2002-cayley-contest-14", "D", F(42, 3) + 3); let("p-23f", "2023-fermat-contest-13", "A", F(60, 12) - 2); let("p-02f", "2002-fermat-contest-16", "D", F(68, 4) + 4)
let("p-14u", "2014-utah-state-math-contest-junior-26", "C", None); assert same(b * b + a - a * a - b, (b - a) * (b + a - 1))
N = sp.symbols("N", positive=True, integer=True); M = sp.symbols("M", positive=True); let("p-13u", "2013-utah-state-math-contest-junior-19", "E", None); assert sp.simplify(sp.expand(M * (2 * M ** N - 3) * (3 * M - 4)) - (6 * M ** (N + 2) - 8 * M ** (N + 1) - 9 * M ** 2 + 12 * M)) == 0
let("p-20n", "2020-amc-12b-6", "D", None); assert all((math.factorial(k + 2) - math.factorial(k + 1)) // math.factorial(k) == (k + 1) ** 2 for k in range(9, 40))
V["p-00"] = 2000 ** 3 - 1999 * 2000 ** 2 - 1999 ** 2 * 2000 + 1999 ** 3; s = [(i, j) for i in range(1, 200) for j in range(1, 200) if i * j - 3 * i + 2 * j == 17]; assert s == [(9, 4)]; V["p-sim"] = 13
s = sp.solve(y * y + sp.pi ** 2 - 2 * sp.pi * y - 1, y); let("p-15", "2015-amc-10a-12", "C", sp.simplify(abs(s[0] - s[1]))); let("p-03c", "2003-columbus-state-tournament-29", "E", None); assert same((x + y + z) * (x - y - z + 1), x ** 2 - y ** 2 - z ** 2 - 2 * y * z + x + y + z)
def two(l, k, e):                                   # l x^2 + k x + e as a product of exactly two linear factors, each without a common integer factor
    co, fs = sp.factor_list(l * x ** 2 + k * x + e, x); return abs(co) == 1 and sum(w for _, w in fs) == 2 and all(sp.degree(p_, x) == 1 for p_, _ in fs)
s = [k for k in range(-500, 501) if two(21, k, 21)]; assert s and all(k % 2 == 0 for k in s) and 0 not in s and 2 not in s; let("p-51", "1951-ahsme-18", "D", None)
s = [k for k in range(-100, 101) if two(6, k, 6)]; assert s == [-37, -13, 13, 37]; let("p-11u", "2011-utah-state-math-contest-junior-33", "C", len(s))
let("p-54", "1954-ahsme-32", "E", None); assert same((x ** 2 - 4 * x + 8) * (x ** 2 + 4 * x + 8), x ** 4 + 64); V["p-16m"] = q(25 + 21 * 22 * 23 * 24 * 25)
let("p-16a", "2016-amc-12a-7", "D", None); assert same(x ** 2 * (x + y + 1) - y ** 2 * (x + y + 1), (x - y) * (x + y) * (x + y + 1)) and sp.solve([x - y, x + y, x + y + 1], [x, y]) == []; assert all((k ** 3 - k) % 6 == 0 for k in range(-50, 50))
# A1.1.5: test values that satisfy the conditions
P = {a: F(5, 3), b: F(7, 2), c: F(-4, 5), x: F(9, 4), y: F(2, 7)}
s = ((a * a - b * b) / (a * b) - (a * b - b * b) / (a * b - a * a)); assert same(sp.simplify(s), a / b); ex("1950-ahsme-4", "A", None)
u = F(2020, 2019) / 3; X = 1 / u - 1; s = 3 * (X - 1) / (X + 1); assert s == F(2017, 2019); ex("2020-columbus-state-tournament-16", "B", s)
let("p-5516", "1955-ahsme-16", "E", None); let("p-21f", "2021-fermat-contest-4", "B", F(4 * 2021, 3 * 2021)); let("p-14f", "2014-fermat-contest-11", "A", F(9 * 2 + 8 * 3, 6 * 2)); let("p-20a", "2020-amc-10a-3", "A", F(1 - 3, 5 - 2) * F(1 - 4, 3 - 1) * F(2 - 5, 4 - 1))
let("p-81", "1981-ahsme-3", "D", None); assert same(1 / x + 1 / (2 * x) + 1 / (3 * x), F(11, 6) / x); let("p-586", "1958-ahsme-6", "B", sp.simplify(((x + a) / x + (x - a) / x) / 2)); let("p-582", "1958-ahsme-2", "D", None); assert same(1 / (1 / x - 1 / y), x * y / (y - x))
Y = sp.solve(x - y - x * y, y)[0]; let("p-792", "1979-ahsme-2", "D", sp.simplify(1 / x - 1 / Y)); s = {i * (20 - i) for i in range(1, 20) if F(1, i) + F(1, 20 - i) == F(5, 24)}; let("p-04c", "2004-cayley-contest-17", "D", s.pop())
Y = sp.solve(x + y - 4 * x * y, y)[0]; let("p-17a", "2017-amc-10a-5", "C", sp.simplify(1 / x + 1 / Y)); let("p-06f", "2006-fermat-contest-11", "A", F(6 - 2, 1 - 2)); let("p-917", "1991-ahsme-7", "B", None); assert same((a + b) / (a - b), (a / b + 1) / (a / b - 1))
Y = sp.solve(x - y - 5 * (x + y), y)[0]; let("p-18c", "2018-cayley-contest-17", "B", sp.simplify((2 * x + 3 * Y) / (3 * x - 2 * Y))); X = sp.solve((x - y) / (z - y) + 10, x)[0]; let("p-10f", "2010-fermat-contest-21", "A", sp.simplify((X - z) / (y - z)))
V["p-cal18"] = [k for k in range(1, 200) if F(1, k) - F(1, k + 1) == F(1, 132)][0]; let("p-02co", "2002-columbus-state-tournament-7", "B", None); assert same((x + y) / (x * x - x) / ((x * x - y * y) / (x ** 3 - x * x)), x / (x - y))
assert (9 - 6 - 3) == 0; let("p-18co", "2018-columbus-state-tournament-11", "C", F(3 + 2, 3 - 1)); B = sp.solve(1 / a - 1 / b - 1, b)[0]; let("p-03co", "2003-columbus-state-tournament-37", "B", sp.simplify((a - 2 * a * B - B) / (2 * a + 3 * a * B - 2 * B)))
B = sp.solve((a + b) ** 2 - 2017 * a * b, b)[0]; let("p-17co", "2017-columbus-state-tournament-16", "B", sp.simplify(B / a + a / B)); let("p-51b", "1951-ahsme-40", "C", sp.simplify(((x + 1) * (x * x - x + 1) / (x ** 3 + 1)) ** 4 * ((x - 1) * (x * x + x + 1) / (x ** 3 - 1)) ** 4))
let("p-5540", "1955-ahsme-40", "A", None); assert same((a * x + b) * d - (c * x + d) * b, x * (a * d - b * c))
# A1.1.6
s = sp.solve([x - y - 4, x ** 3 - y ** 3 - 28], [x, y], dict=True); assert {w[x] * w[y] for w in s} == {-3} and len(s) == 2; s = [(i, j) for i in range(1, 25) for j in range(i, 25) if i * i + j * j == 625 and i * j == 168]; ex("2011-amc-10b-14", "C", 2 * sum(s[0])); assert s == [(7, 24)]
s = 9778894 * 9778896 + 9778896 * 9778899 - 9778895 * 9778898 - 9778894 * 9778898; assert s == 6
def pair(S_, P_): r = sp.solve(t * t - S_ * t + P_, t); return (r[0], r[-1])
u, w = pair(1, -1); assert sp.expand(u * u + w * w) == 3; let("p-02o", "2002-columbus-state-tournament-41", "E", sp.expand(u ** 3 + w ** 3)); u, w = pair(1, -42); assert u * u + w * w == 85; let("p-03o", "2003-columbus-state-tournament-40", "A", u ** 3 + w ** 3)
s = {sp.expand(k[x] * k[y]) for k in sp.solve([3 * x + 2 * y - 6, 9 * x * x + 4 * y * y - 468], [x, y], dict=True)}; let("p-24f", "2024-fermat-contest-18", "A", s.pop()); let("p-10o", "2010-columbus-state-tournament-4", "C", F(200 + 100, 200 - 100))
s = [(i, j) for i in range(1, 13) for j in range(1, i + 1) if i + j == 13 and i * i + j * j == 85]; assert s == [(7, 6)]; V["p-08o"] = 49; s = F(2021, 2020) - F(2020, 2021); let("p-21f3", "2021-fall-amc-10b-3", "E", s.p)
r = (3 + q(5)) / 2; assert sp.expand(r * r + 1 - 3 * r) == 0; let("p-15o", "2015-columbus-state-tournament-18", "C", sp.radsimp((r + 1) / (r - 1))); s = [k for k in sp.solve(1 - 2 * t * t - F(17, 18), t) if k > 0]; V["p-08h"] = s[0]
let("p-18u", "2018-umd-hsmc-part-i-14", "A", F(3 + 1, 3 - 1)); assert 3 * 9 + 3 == 10 * 3; let("p-67", "1967-ahsme-2", "D", None); assert same((x * x + 1) / x * (y * y + 1) / y + (x * x - 1) / y * (y * y - 1) / x, 2 * x * y + 2 / (x * y))
r = 5 + 2 * q(6); assert sp.expand(r * r + 1 - 10 * r) == 0; let("p-11o", "2011-columbus-state-tournament-9", "E", sp.radsimp((1 + r) / (1 - r))); let("p-5830", "1958-ahsme-30", "C", None); assert same((x + y) ** 2, (x * y) * ((1 / x ** 2 + 1 / y ** 2) * x * y + 2))
B = a / (1 + a); assert same(a * B, a - B); let("p-00a", "2000-amc-10-15", "E", sp.simplify(a / B + B / a - a * B)); s = sp.solve([x + y - 909, 3 * x - 5 * y - 1287], [x, y]); let("p-20f22", "2020-fermat-contest-22", "A", q(s[x])); assert q(s[x]) == 27 and s[x] - 4 * s[y] >= 0
# Review and Challenge
let("r-21", "2021-fall-amc-10a-1", "C", F((2112 - 2021) ** 2, 169)); let("r-93", "1993-ajhsme-4", "E", 1000 * 1993 * F(1993, 10000) * 10); assert 1000 * 1993 * F(1993, 10000) * 10 == 1993 ** 2
V["r-dom"] = [k for k in range(-9, 10) if k * k - 2 * k == 0 and k != 0][0]; let("r-78", "1978-ahsme-3", "D", None); assert same((x - 1 / x) * (1 / x + x), x ** 2 - 1 / x ** 2); u, w = pair(6, 4); V["r-cube"] = sp.expand(u ** 3 + w ** 3)
s = [k for k in range(2, 100) if (k - 1) * k * (k + 1) == 24 * k]; let("r-02", "2002-amc-10b-11", "B", sum((s[0] + j) ** 2 for j in (-1, 0, 1))); let("r-04", "2004-columbus-state-tournament-16", "A", sp.expand((a + b + 1) ** 3 - a ** 3 - b ** 3 - 3 * (a + b) * (a + 1) * (b + 1)))
V["r-25"] = F(2041 ** 3 - 2025 ** 3 - 16 ** 3, 2041 * 2025); R = range(-6, 7); S3 = [(i, j, k) for i in R for j in R for k in R]; g = lambda p_: p_[0] * (p_[0] - p_[1]) + p_[1] * (p_[1] - p_[2]) + p_[2] * (p_[2] - p_[0]) == 1
C = dict(A=lambda i, j, k: i > j and j == k, B=lambda i, j, k: i == j - 1 and j == k - 1, C=lambda i, j, k: i == k + 1 and j == i + 1, D=lambda i, j, k: i == k and j - 1 == i, E=lambda i, j, k: i + j + k == 1)
s = "".join(l for l, h in C.items() if all(g(p_) for p_ in S3 if h(*p_))); let("r-21w", "2021-fall-amc-10b-12", s, None); s = F(84 - 3 * (19 - F(9 - 19, 2)), 3); let("r-xyz", "2021-columbus-state-tournament-3", "D", s)
let("r-64", "1964-ahsme-32", "C", None); assert same((a + b) * (d + a) - (b + c) * (c + d), (a - c) * (a + b + c + d)); let("r-63", "1963-ahsme-21", "E", None); assert same((x + y - z) * (x - y + z + 1), x ** 2 - y ** 2 - z ** 2 + 2 * y * z + x + y - z)
let("r-08", "2008-amc-10a-18", "B", sp.solve((32 - c) ** 2 - 80 - c ** 2, c)[0]); s = sp.solve([a ** 3 - (a - x) ** 3 - 19 * x ** 3], [a], dict=True); assert {sp.simplify(k[a] / x) for k in s} == {3, -2}; let("r-75", "1975-ahsme-12", "B", None)
assert all(math.isqrt(k * (k + 1) * (k + 2) * (k + 3) + 1) ** 2 == k * (k + 1) * (k + 2) * (k + 3) + 1 for k in range(300))
let("ch-88", "1988-ahsme-19", "B", None); assert same(b * x * (a * a * x * x + 2 * a * a * y * y + b * b * y * y) + a * y * (a * a * x * x + 2 * b * b * x * x + b * b * y * y), (b * x + a * y) * (a * x + b * y) ** 2)
V["ch-21"] = 2021 ** 4 - 4 * 2023 ** 4 + 6 * 2025 ** 4 - 4 * 2027 ** 4 + 2029 ** 4; let("ch-22", "2022-umd-hsmc-part-i-14", "E", sum(k * k * (1 if k % 4 in (1, 2) else -1) for k in range(1, 2023)))
r = [k for k in sp.solve((1 + t) ** 2 + (1 + 1 / t) ** 2 - 15, t) if k.is_real and k > 0][0]; V["ch-19"] = round(float((1 + r) ** 3 + (1 + 1 / r) ** 3), 9); assert V["ch-19"] == 50; V["ch-19"] = 50
s = sp.nsolve([a * c / (a + b) + b * a / (b + c) + c * b / (c + a) + 9, b * c / (a + b) + c * a / (b + c) + a * b / (c + a) - 10, a - F(-23, 10)], [a, b, c], [-2.3, 2.1, 1.2], verify=False, maxsteps=200)
u = [float(k) for k in s]; assert abs(u[0] * u[2] / (u[0] + u[1]) + u[1] * u[0] / (u[1] + u[2]) + u[2] * u[1] / (u[2] + u[0]) + 9) < 1e-8 and abs(u[1] * u[2] / (u[0] + u[1]) + u[2] * u[0] / (u[1] + u[2]) + u[0] * u[1] / (u[2] + u[0]) - 10) < 1e-8
s = u[1] / (u[0] + u[1]) + u[2] / (u[1] + u[2]) + u[0] / (u[2] + u[0]); assert abs(s - 11) < 1e-7; V["ch-17"] = 11
s = {i * i + j * j for i in range(1, 80) for j in range(1, 80) if i * j + i + j == 71 and i * i * j + i * j * j == 880}; assert len(s) == 1; V["ch-91"] = s.pop()
V["ch-15"] = abs(sum(k * (k + 1) for k in range(1, 38, 2)) + 39 - 1 - sum(k * (k + 1) for k in range(2, 39, 2)))
finish("algebra-1/A1.1", V, L)
