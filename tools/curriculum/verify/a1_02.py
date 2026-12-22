#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.2 (Linear Equations and Mathematical Modeling).

Equations are solved from the statement with exact arithmetic, whole-number problems by a search over all cases, stories by simulation.

usage: python3 tools/curriculum/verify/a1_02.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F = sp.Rational
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ex(slug, letter, value): L[slug] = (letter, value)
x, y, z, a, b, c, d, t, u, v, w, n, m, k, s = sp.symbols("x y z a b c d t u v w n m k s")
def one(eq, var): r = sp.solve(eq, var); assert len(r) == 1, r; return r[0]
def lin(eqs, vs): r = sp.solve(eqs, vs, dict=True); assert len(r) == 1 and all(not r[0][q].free_symbols for q in vs), r; return [r[0][q] for q in vs]
def only(it): r = list(it); assert len(r) == 1, r; return r[0]
R = range
V["c-open"] = "C"; V["c-lost"] = "B"; V["c-word"] = "B"; V["c-sys"] = "B"; V["c-int"] = "C"; V["c-feas"] = "B"; V["c-fixed"] = "C"
r = lin([2 * a + 3 * b - 8, 3 * a + 2 * b - 7], [a, b]); assert sum(r) == 3; assert set(sp.solve(x * (x - 3) - 2 * (x - 3), x)) == {2, 3}; assert 4 * 7 - 7 * 4 == 0
# text
assert one(x / 3 + x / 4 - 7, x) == 12 and lin([3 * x + 2 * y - 16, 5 * x - 4 * y - 12], [x, y]) == [4, 2] and lin([y - 2 * x + 1, 3 * x + y - 14], [x, y]) == [3, 5]
assert lin([x + y + z - 6, 2 * x - y + z - 3, x + 2 * y - z - 2], [x, y, z]) == [1, 2, 3] and lin([x + y - 6, 4 * x + 6 * y - 29], [x, y]) == [F(7, 2), F(5, 2)] and one(x + 25 - 2 * (x + 5), x) == 15
# A1.2.1
r = one(3 / (x - 3) + 5 / (2 * x - 6) - F(11, 2), x); ex("2007-cayley-contest-14", "A", 2 * r - 6); assert sp.solve(1 / (x - 3) + 1 / (x + 3) - 6 / (x ** 2 - 9), x) == []; ex("2006-columbus-state-tournament-5", "D", None); ex("1960-ahsme-14", "E", None)
assert sp.solve(3 * x - 5 + a - 3 * x - 1, x) == []
let("p-08p", "2008-pascal-contest-2", "A", 6 * one(3 * x - 9 - 12, x)); let("p-21c", "2021-cayley-contest-4", "D", one(3 * x + 4 - x - 2, x)); let("p-19p", "2019-pascal-contest-6", "B", 2 * one(4 * x + 14 - 8 * x + 48, x)); let("p-85", "1985-ahsme-1", "A", 4 * one(2 * x - 7, x) + 1)
let("p-20a", "2020-amc-10a-1", "E", one(x - F(3, 4) - F(5, 12) + F(1, 3), x)); let("p-14c", "2014-cayley-contest-10", "D", one((x - 8) / 2 + 16 - 32, x)); let("p-13c", "2013-cayley-contest-7", "C", one(4 * x - x - 12, x)); let("p-05c", "2005-cayley-contest-4", "D", one(3 / (x + 10) - 1 / (2 * x), x))
let("p-17f", "2017-fermat-contest-8", "E", one(1 / (2 * n) + 1 / (4 * n) - F(3, 12), n)); let("p-05a", "2005-amc-10a-3", "B", one(b * one(2 * x + 4, x) - 8, b)); V["p-22m"] = one(sp.simplify((n * (x + 2) - 6) / n - x), n); let("p-00f", "2000-fermat-contest-10", "B", one(sp.expand(x * (x * (x + 1) + 2) + 3 - x ** 3 - x * x - x + 6), x))
let("p-07f", "2007-fermat-contest-9", "C", 1 / (one(1 / (x + 3) - 2, x) + 5)); let("p-01a", "2001-amc-10-2", "C", None); assert one(sp.simplify(x - (1 / x) * (-x) - 2), x) == 1; let("p-76", "1976-ahsme-1", "B", one(1 - 1 / (1 - x) - 1 / (1 - x), x)); let("p-90", "1990-ahsme-1", "E", None); assert set(sp.solve(x / 8 - 8 / x, x)) == {8, -8}
let("p-52", "1952-ahsme-9", "D", None); assert sp.simplify(one(m - c * a * b / (a - b), b) - m * a / (m + c * a)) == 0; let("p-589", "1958-ahsme-9", "C", None); assert sp.simplify(one(sp.expand(x * x + b * b - (a - x) ** 2), x) - (a * a - b * b) / (2 * a)) == 0
let("p-5641", "1956-ahsme-41", "C", None); assert sp.solve(3 * (2 * x) ** 2 + 2 * x + 4 - 2 * (6 * x * x + 2 * x + 2), x) == [0]; let("p-5646", "1956-ahsme-46", "A", None); assert sp.simplify(one((1 + x) * n - (n + 1) * (1 - x), x) - 1 / (2 * n + 1)) == 0
# A1.2.2
r = one(n / 6 - 14 - 16, n); assert 6 * r + 14 == 1094; ex("1994-ahsme-5", "E", None); ex("2007-amc-10b-12", "D", sp.simplify(one(t - n - 2 * (t - 3 * n), t) / n)); ex("2011-amc-10b-6", "A", one(F(2, 3) * (F(2, 3) * x - 2) - 4 - 8, x))
let("p-07o", "2007-amc-10a-4", "A", 2 * one(n + 2 - 3 * n, n) + 2); let("p-02s", "2002-amc-10a-6", "A", (one((x - 9) / 3 - 43, x) - 3) / 9); let("p-11p", "2011-pascal-contest-15", "A", one(x / 5 - x / 6 - 3, x)); let("p-10m", "2010-amc-10a-3", "D", one(97 - x - 2 * (11 + x), x))
let("p-17k", "2017-amc-12b-1", "E", one(10 + 6 * m - 2 * (30 + 2 * m), m)); let("p-12a", "2012-amc-10b-7", "D", 3 * one(3 * n - 4 * (n - 4), n)); let("p-24g", "2024-amc-8-12", "E", one(4 * x + 10 - 90, x) + 6); let("p-21j", "2021-cayley-contest-9", "A", one(x + 12 - 8 * (x - 2), x))
r = {j if i == 28 else i for i in R(200) for j in R(200) if 2 * i + 3 * j == 100 and 28 in (i, j)}; let("p-15i", "2015-amc-10b-3", "A", r.pop()); r = one(8 * t + 40 - 96, t); let("p-22n", "2022-amc-10a-3", "E", abs(6 * r - r - 40)); let("p-08b", "2008-cayley-contest-18", "C", one(x + 2 * (x + 11) + 3 * (x - 18) - 100, x))
let("p-23z", "2023-amc-10a-2", "A", one(x / 3 + F(7, 8) - 3 * x / 4 - F(1, 8), x)); let("p-02g", "2002-amc-12a-4", "B", one(90 - x - (180 - x) / 4, x)); r = one(90 - 4 * t - 2 * (90 - 5 * t), t); let("p-16g", "2016-amc-10b-7", "C", 9 * r)
let("p-59c", "1959-ahsme-9", "C", one(n / 2 + n / 4 + n / 5 + 7 - n, n)); let("p-99w", "1999-ahsme-8", "D", one(1994 - w + 1994 - 2 * w - 3838, w) + 5); r = x
for _ in R(3): r = 2 * r - 40
let("p-16f", "2016-amc-10a-8", "C", one(r, x)); r = one(9 * (c - 2) - 6 * c - 3, c); let("p-17g", "2017-amc-8-17", "C", 6 * r + 3); let("p-07u", "2007-amc-8-20", "A", one(F(45, 100) * x + 6 - (x + 8) / 2, x) + 8)
r = [N for N in R(2, 200, 2) if (N - N // 2 - 1) % 3 == 0]; assert {20, 26, 14, 32} <= set(r); let("p-55m", "1955-ahsme-35", "B", None); let("p-20b", "2020-amc-12b-5", "C", one(8 * (2 * x / 3 + 7) - 5 * (x + 14), x)); r = one(t + t * F(3, 2) / 4 / 3 + 2 - (t * F(3, 2) - t * F(3, 2) / 4 / 3 - 2), t); let("p-14l", "2014-amc-12b-6", "D", r * F(5, 2))
let("p-59e", "1959-ahsme-29", "D", 1); assert [N for N in R(20, 3000) if F(15) + F(N - 20, 3) == F(N, 2)] == [50]; r = sp.simplify(one(k * m + 1 - s * (m + 1), m)); let("p-15d", "2015-umd-hsmc-part-i-8", "D", None); assert sp.simplify(r - (1 - s) / (s - k)) == 0
def prince(q, p): past = F(p + q, 2) - (p - q); fut = 2 * past; return p == fut - (p - q)
let("p-13r", "2013-utah-state-math-contest-junior-21", "B", only(q + 4 for q in R(1, 100) if prince(q, q + 4)))
# A1.2.3
r = lin([b - 2 * c, b - 10 - 3 * (c - 10)], [b, c]); ex("2017-amc-10b-5", "D", r[0]); r = lin([F(3, 2) * a + 800 * b - 69, F(6, 5) * a + 1100 * b - 69], [a, b]); ex("2024-amc-10a-2", "B", F(21, 5) * r[0] + 4000 * r[1]); assert sp.solve([2 * x - 3 * y - 7, 4 * x - 6 * y - 20], [x, y]) == []; ex("1954-ahsme-12", "C", None)
r = lin([3 * a + 2 * b - F(88, 10), 5 * a + 3 * b - 14], [a, b]); assert sum(r) == F(18, 5); L["2018-smt-algebra-1"] = ("3.60", None)
let("p-06f", "2006-amc-10b-3", "A", lin([x + y - 34, x - y - 14], [x, y])[1]); let("p-03g", "2003-amc-10b-2", "D", lin([14 * (x + y) - 546, x - y - 1], [x, y])[0]); let("p-81", "1981-ahsme-4", "C", lin([3 * x - 4 * y, x - y - 8], [x, y])[0]); let("p-12z", "2012-amc-8-9", "C", lin([x + y - 200, 2 * x + 4 * y - 522], [x, y])[0])
let("p-15t", "2015-amc-10a-2", "D", lin([x + y - 25, 3 * x + 4 * y - 84], [x, y])[1]); let("p-02q", "2002-amc-8-17", "C", lin([x + y - 10, 5 * x - 2 * y - 29], [x, y])[0]); let("p-90b", "1990-ajhsme-24", "C", 2 * lin([3 * x + y - 9, x - y - 1], [x, y])[1]); let("p-04u", "2004-umd-hsmc-part-i-2", "C", sum(lin([6 * x + 7 * y - 2004, 7 * x + 6 * y - 4002], [x, y])))
let("p-00c", "2000-amc-10-4", "D", None); assert lin([x + y - F(1248, 100), x + 2 * y - F(1754, 100)], [x, y])[0] == F(742, 100); r = lin([7 * x + 8 * y - 415, 5 * x + 3 * y - 177], [x, y]); let("p-07s", "2007-amc-10a-5", "B", None); assert r == [9, 44] and 16 * 9 + 440 == 584; let("p-14t", "2014-amc-12a-2", "B", None); assert F(49, 2) / 7 * 11 == F(77, 2)
let("p-14m", "2014-amc-10b-4", "B", sp.simplify(one(2 * (4 * m + 3 * b) - 2 * m - 16 * b, m) / b)); let("p-96b", "1996-ajhsme-23", "E", lin([x - 50 * y + 5, x - 45 * y - 95], [x, y])[0]); r = lin([5 * (x + 4) - 3 * (y + 4), 2 * (x + 1) - y - 1], [x, y]); V["p-11a"] = r[0] / r[1]; let("p-59y", "1959-ahsme-17", "E", sum(lin([a - b - 1, a - b / 5 - 5], [a, b])))
let("p-06p", "2006-pascal-contest-23", "C", sum(lin([x + 6 - 2 * (y - 6), y + 6 - x + 6], [x, y]))); V["p-16r"] = 3 * one(3 * x + (50 - x) / 2 - 50, x); r = sp.solve([a + b - c - 32, a + c - b - 28], [a, b]); let("p-86", "1986-ahsme-6", "C", r[a])
assert [p for p in ((6, 6), (2, 8), (4, 7), (7, 12), (6, 9)) if (p[0] - 3) * 4 == (p[1] - 4) * 2] == [(7, 12)]; let("p-20u", "2020-utah-state-math-contest-senior-14", "D", None); let("p-72", "1972-ahsme-9", "A", lin([x - y - 50, y - x / 3 - 50], [x, y])[0]); let("p-50", "1950-ahsme-30", "A", lin([y - 2 * (x - 15), x - 15 - 5 * (y - 45)], [x, y])[0])
let("p-75", "1975-ahsme-2", "D", None); assert sp.simplify(one(m * x + 3 - (2 * m - 1) * x - 4, x) + 1 / (m - 1)) == 0; let("p-06k", "2006-columbus-state-tournament-49", "C", None); assert [q for q in (3, -3) if not sp.solve([x + y - 3, x + (q * q - 8) * y - q], [x, y])] == [-3]
r = sp.solve([a * b + 6, 12 * 3 - b * b, a * 12 + 2 * b], [a, b], dict=True); assert len(r) == 2; let("p-64", "1964-ahsme-18", "C", 2); r = lin([m - F(1, 5) * (100 - s), s - F(1, 20) * (100 - m)], [m, s]); assert round(float(sum(r))) == 23; let("p-17r", "2017-amc-10a-14", "D", None)
# A1.2.4
V_ = only(1900 + q for q in R(100) if 114 - q == 2 * q); L["2014-arml-individual-1"] = (str(V_), V_); ex("2004-amc-10b-17", "B", only(9 * (p - q) for p in R(1, 10) for q in R(1, 10) if 10 * p + q + 5 == 2 * (10 * q + p + 5))); ex("1989-ahsme-17", "D", sum(3 * q - 1989 <= 0 for q in R(1, 5000)))
let("p-77", "1977-ahsme-3", "E", 5 * only(q for q in R(1, 10) if 91 * q == 273)); let("p-04a", "2004-amc-10a-6", "E", 30 - 24 // 6); let("p-04p", "2004-amc-10b-15", "A", None); assert only(5 * p + 10 * (20 - p) for p in R(21) if 10 * p + 5 * (20 - p) - 5 * p - 10 * (20 - p) == 70) == 115
let("p-18c", "2018-amc-10a-8", "C", only(20 - 2 * p - p for p in R(11) if 5 * p + 10 * (p + 3) + 25 * (20 - 2 * p) == 320)); let("p-11b", "2011-amc-10a-12", "A", only(p + 1 for p in R(40) if 4 * p % 6 == 0 and 2 * p % 3 == 0 and 4 * p + p + 1 == 61)); assert [100 * q % 171 == 0 for q in (306, 333, 342, 348, 360)] == [0, 0, 1, 0, 0]; let("p-85b", "1985-ahsme-4", "C", None)
let("p-97", "1997-umd-hsmc-part-i-6", "D", None); assert only(q for q in R(1000) if 35 * q + 440 == 40 * q - 440) == 176; let("p-96", "1996-ahsme-7", "B", only(j for p in R(1, 11) for j in R(1, p) if 495 + 45 * (2 * p + j) == 945)); V["p-06c"] = only(N for N in R(2, 31) if (N - 1) % 4 == 0 and (N - 1) % 5 == 0)
let("p-54b", "1954-ahsme-44", "E", only(q * q - q for q in R(100) if 1801 <= q * q - q <= 1850)); V["p-20s"] = sum(100 - 3 * q >= 0 for q in R(101)); let("p-03s", "2003-umd-hsmc-part-i-17", "C", only(p + q for p in R(21) for q in R(21 - p) if 8 * p - 5 * q == 13)); V["p-18a"] = only(10 * p + 2 * q + p for p in R(1, 13) for q in R(10) if 10 * p + q + 10 == 2 * (p + q + 10))
let("p-50s", "1950-ahsme-31", "C", None); assert one(2 * b + 4 - F(3, 2) * (8 + b), b) == 16; T = [(p, q) for p in R(10, 100) for q in R(10, 100) if (100 * q + p) - (100 * p + q) == 1782]
let("p-58", "1958-ahsme-45", "B", None); assert any(p > 70 for p, q in T) and any(q == 2 * p for p, q in T) and any((100 * p + q) % 5 == 0 for p, q in T) and not any(100 * q + p == 2 * (100 * p + q) for p, q in T) and any(sum(map(int, str(100 * p + q))) % 9 for p, q in T) and (75, 93) in T and (12, 30) in T and (10, 28) in T
V["p-25c"] = max(N for N in R(1, 100) if N % 4 == N % 6 == N % 8 == 0)
# A1.2.5
T = [(p, q) for p in R(40) for q in R(40) if 9 * p + 5 * q == 157]; assert T == [(3, 26), (8, 17), (13, 8)] and all(p + q != 24 for p, q in T) and one(9 * a + 5 * (24 - a) - 157, a) == F(37, 4)
S_ = {5 * p + q for p in R(21) for q in R(21 - p)}; ex("2012-utah-state-math-contest-junior-14", "E", only(q for q in (90, 91, 92, 96, 97) if q not in S_)); ex("2023-amc-10b-11", "B", sum(20 * p + 50 * q + 100 * r_ == 800 for p in R(1, 41) for q in R(1, 17) for r_ in R(1, 9)))
let("p-09b", "2009-amc-10b-1", "B", only(q for q in R(6) if (75 * q + 50 * (5 - q)) % 100 == 0)); let("p-12p", "2012-pascal-contest-12", "B", only(q for q in R(8) if 372 * q + 371 * (7 - q) == 2600)); T = [(p, q, r_) for p in R(3) for q in R(7) for r_ in R(5) if 7 * p + 2 * q + 3 * r_ == 11]; assert len(T) == 3; V["p-19b"] = max(q[2] for q in T)
V["p-shop"] = sum(5 * p + 8 * q == 100 for p in R(1, 21) for q in R(1, 13)); let("p-26", "2026-amc-10a-7", "A", sum(p + q + 31 - p - q == 31 and p + 3 * (31 - p) == 41 for p in R(1, 30) for q in R(1, 31 - p))); T = {r_ for p in R(1, 20) for q in R(1, 20) for r_ in R(1, 20) for e in R(1, 4) if p + q + r_ + e == 19 and p + 5 * q + 10 * r_ + 25 * e == 93}; let("p-13h", "2013-utah-state-math-contest-junior-18", "A", only(T))
let("p-19n", "2019-utah-state-math-contest-junior-31", "B", None); assert [q for q in R(1, 500) if q - 63 >= 0 and q - 1 >= 0 and 2 * q - 64 < q] == [63]; V["p-19l"] = max(q for p in R(46) for q in R(46 - p) if 8 * p + 5 * q == 250); let("p-23s", "2023-amc-8-14", "E", max(p + q + r_ for p in R(21) for q in R(21) for r_ in R(21) if 5 * p + 10 * q + 25 * r_ == 710))
let("p-10u", "2010-utah-state-math-contest-junior-30", "B", 201 - len({5 * p + q for p in R(41) for q in R(41 - p)}))
# A1.2.6
def pairs(p, q, r_): h = F(p + q + r_, 2); return sorted((h - p, h - q, h - r_))
ex("2012-amc-10a-8", "D", pairs(12, 17, 19)[1]); T = {(p + 2) * (q + 10) - p * q for q in (5, 10, 20, 30, 40, 60) for p in [F(65 - q, 5)]}; ex("2008-amc-10a-15", "D", only(T)); r = sp.solve([3 * a + 5 * b + c - F(47, 2), 5 * a + 9 * b + c - F(79, 2)], [a, b]); L["1998-hmmt-february-algebra-1"] = ("15", sp.simplify(2 * (r[a] + r[b] + c)))
r = sp.solve([w + x + y - 8, y + z - 10, w + x + z - 12], [w, y, z]); V["p-24s"] = sp.simplify(r[w] + r[y] + r[z] + x); let("p-98c", "1998-cayley-contest-11", "C", lin([x + y + z - 25, x + y - 19, y + z - 18], [x, y, z])[1]); let("p-08w", "2008-amc-8-13", "C", sum(pairs(122, 125, 127))); let("p-12m", "2012-amc-8-19", "C", sum(pairs(6, 8, 4)))
r = sp.solve([a + b - 42, b + c - 52, c + d - 60], [a, b, c]); let("p-22r", "2022-amc-8-16", "B", sp.simplify((r[a] + d) / 2)); r = lin([a + b - 20, b + c - 22, c + a - 2022], [a, b, c]); V["p-22d"] = (r[0] - r[1]) / (r[2] - r[0]); r = lin([x - y - 1, 2 * x - 7, y - z - 2], [x, y, z]); let("p-13a", "2013-umd-hsmc-part-i-3", "D", r[1] / r[2])
E = sp.symbols("S E T H A M"); r = sp.solve([E[0] + E[1] + E[2] - 2, E[3] + E[4] + E[2] - 7, 2 * E[2] + E[4] + E[0] + E[1] - 3, E[5] + E[4] + E[2] - 4], E[1:], dict=True)[0]; let("p-24p", "2024-pascal-contest-18", "E", sp.simplify((E[5] + E[4] + E[2] + E[3]).subs(r)))
r = lin([3 * a - 33, 2 * b + c - 55, b + 2 * c - 50], [a, b, c]); assert r[0] + 2 * r[1] == 51 and r[0] + 2 * r[2] == 41; V["p-14g"] = sum(r); r = sp.solve([c - 2 * a - 4, b + 3 * a - 5], [b, c]); let("p-02a", "2002-amc-10a-9", "B", sp.simplify((a + r[b] + r[c]) / 3)); r = sp.solve([5 * x + 6 * y + 7 * z, 6 * x + 7 * y + 8 * z - 1], [x, y]); V["p-25b"] = sp.simplify(65 * r[x] + 66 * r[y] + 67 * z)
let("p-90w", "1990-ahsme-15", "C", max(F(180 + 197 + 208 + 222, 3) - q for q in (180, 197, 208, 222))); assert sp.solve([x + 2 * y - 5, y - z - 1, x + 3 * y - z - 6], [x, y]) and not sp.solve([x + 2 * y - 5, y - z - 1, x + 3 * y - z - 7], [x, y, z]); V["p-red"] = 2 * 5 - 3; r = sp.solve([3 * a + 7 * b + c - 315, 4 * a + 10 * b + c - 420], [a, b]); let("p-73", "1973-ahsme-24", "D", None); assert sp.simplify(r[a] + r[b] + c) == 105
r = sp.solve([2 * x - 3 * y - z, x + 3 * y - 14 * z], [x, y]); let("p-64z", "1964-ahsme-19", "A", sp.simplify((r[x] ** 2 + 3 * r[x] * r[y]) / (r[y] ** 2 + z * z))); r = sp.solve([a + b + c - 1000, a - 100 + 2 * b + 2 * c - 1500], [a, b]); let("p-03i", "2003-amc-10b-12", "C", None); assert r[a] == 400; let("p-78", "1978-ahsme-5", "C", None); assert lin([a - (b + c + d) / 2, b - (a + c + d) / 3, c - (a + b + d) / 4, a + b + c + d - 60], [a, b, c, d])[3] == 13
# Review and Challenge
let("r-56", "1956-ahsme-6", "B", only({p for p in R(60) for q in R(60) if 4 * p + 2 * q == 2 * (p + q) + 14})); let("r-23", "2023-umd-hsmc-part-i-7", "B", only(q for q in [F(i, 6) for i in R(-200, 200)] if q not in (1, 2, 3) and max(1, 2, 3, q) - min(1, 2, 3, q) == 6 + q)); let("r-75", "1975-ahsme-17", "D", sum(pairs(8, 15, 9)))
let("r-55", "1955-ahsme-38", "B", only({F(3 * q - 45, 2) for q in (29, 23, 21, 17)} & {19, 21, 23, 29, 17})); assert only(p for p in itertools.combinations(R(1, 60), 4) if sorted(F(sum(p) - q, 3) + q for q in p) == [17, 21, 23, 29]) == (3, 9, 12, 21)
def game(p, q, r_): p, q, r_ = p - q - r_, 2 * q, 2 * r_; p, q, r_ = 2 * p, q - p - r_, 2 * r_; return 2 * p, 2 * q, r_ - p - q
T = {p + q + 36 for p in R(400) for q in R(200) if game(p, q, 36)[2] == 36}; let("r-98", "1998-ajhsme-25", "D", None); assert T == {252}; let("r-63", "1963-ahsme-23", "B", only(p for p in R(49) for q in R(49 - p) if game(p, q, 48 - p - q) == (16, 16, 16)))
let("r-86", "1986-ahsme-12", "B", only(q for p in R(31) for q in R(31 - p) if 5 * p + 2 * q == 93 and 30 + 4 * p - (30 - p - q) == 84)); V["r-par"] = only(q for q in (2, -2) if not sp.solve([q * x + 4 * y - 2, x + q * y - 1], [x, y])); r = lin([a + b + c - 3322, a + c - b - 2020, a - c], [a, b, c]); let("r-20", "2020-amc-8-25", "A", r[1])
let("r-68", "1968-ahsme-34", "B", only(200 + q - (200 - F(q, 2)) for q in R(2, 200, 2) if 11 * (200 + q) == 12 * (200 + q // 2))); r = lin([130 - x - y, 164 + 188 - 3 * x - 2 * y], [x, y]); V["r-09"] = 3 * r[1]
T = {tuple(lin([e1, e2], [x, y])) for e1 in (x - y + 2, 3 * x + y - 4) for e2 in (x + y - 2, 2 * x - 5 * y + 7)}; let("r-69", "1969-ahsme-18", "B", len(T)); r = one(F(1, 2) - 2 * x - F(2, 9) * (1 - x), x); V["r-11"] = r.p + r.q
def ann(p, q): e = p - q; then = F(p, 2) + e; return q == then + e
let("ch-76", "1976-ahsme-29", "B", only(p for p in R(22, 45) if ann(p, 44 - p))); X = sp.symbols("x1:6"); r = lin([sum(X) + X[i] - 6 * 2 ** i for i in R(5)], X); V["ch-86"] = 3 * r[3] + 2 * r[4]
T = [(p, q) for p in R(3, 40) for q in R(1, 4000) if (F(q, p) + (p - 2) * (F(q, p) + 8) - q) == 72]; let("ch-67", "1967-ahsme-30", "D", min(T)[0]); T = {q for q in R(200, 400) for M in (2016, 2022, 2028) if 21 * q == 3 * M}; V["ch-22"] = only(T)
let("ch-09", "2009-umd-hsmc-part-i-15", "C", only(p for p in R(1, 13) if (p + 2) * (p + 1) // 2 >= 8 and (2 * ((p + 2) * (p + 1) // 2 - 8)) % p == 0)); V["ch-08"] = only(p * p + q * q + r_ * r_ for p in R(1, 38) for q in R(1, 38) for r_ in R(1, 38) if 2 * p + 3 * q + 4 * r_ == 74 and 4 * p + 2 * q + 3 * r_ == 91)
Y = sp.symbols("a:f"); row = lambda j: Y[0] + j * Y[1] + j * (j + 1) // 2 * Y[2] + j * j * Y[3] + 2 ** (j - 1) * Y[4] + math.factorial(j) * Y[5]; r = sp.solve([row(j) - (42 if j == 5 else 0) for j in R(1, 6)], Y, dict=True)[0]; q = sp.simplify(row(6).subs(r)); assert not q.free_symbols; V["ch-12"] = q
finish("algebra-1/A1.2", V, L)
