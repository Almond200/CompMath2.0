#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.3 (Proportionality, Rates and Quantitative Models).

Models are rebuilt from the statement and solved exactly; journeys and mixtures are simulated step by step where possible.

usage: python3 tools/curriculum/verify/a1_03.py
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F = sp.Rational; R = range
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ex(slug, letter, value): L[slug] = (letter, value)
x, y, z, a, b, c, d, t, u, v, w, n, m, k, s, h, p, q, r = sp.symbols("x y z a b c d t u v w n m k s h p q r", positive=True)
def one(eq, var): g = [i for i in sp.solve(eq, var)]; assert len(g) == 1, g; return g[0]
def lin(eqs, vs): g = [i for i in sp.solve(eqs, vs, dict=True) if all(i[q_] > 0 for q_ in vs)]; assert len(g) == 1, g; return [g[0][q_] for q_ in vs]
def only(it): g = list(it); assert len(g) == 1, g; return g[0]
def eqv(e, f): assert sp.simplify(e - f) == 0, (e, f)
V["c-open"] = "B"; V["c-inv"] = "C"; V["c-rate"] = "C"; V["c-mix"] = "B"; V["c-err"] = "C"; V["c-pts"] = "B"; V["c-avg"] = "D"
assert F(60, 1) / (F(30, 10) + F(30, 30)) == 15 and F(21, 2) * F(41, 2) - 200 == F(61, 4) and F(24, 10) == F(4 * 6, 10) and F(5, 20) == F(1, 4)
# text
assert 72 * F(1000, 3600) == 20 and (F(2, 10) + F(9, 10)) / 5 == F(22, 100) and one((2 * k + 4) / (3 * k) - F(4, 5), k) == 10 and one(F(6, 10) / (4 + x) - F(1, 10), x) == 2 and F(1400 + 2400, 50) == 76
T = [(2, 12), (3, 11), (6, 8)]; assert len({i * j for i, j in T}) == 3 and {i + j for i, j in T} == {14}; assert F(5, 4) * F(4, 5) == 1 and F(30, 1) / F(5, 4) == 24
# A1.3.1
ex("1950-ahsme-19", "C", None); eqv(one((m + r) * x - m * d, x), m * d / (m + r)); ex("1951-ahsme-28", "C", one(F(1, 256) * 9 * v * v - 36, v)); ex("1954-ahsme-28", "B", F(3 * 4 * 9 - 3 * 14, 4 * 3 * 14 - 7 * 4 * 9))
let("p-22j", "2022-cayley-contest-11", "C", F(250) * F(180, 750)); let("p-99s", "1999-fermat-contest-4", "A", F(36, 3) / 4); let("p-50a", "1950-ahsme-1", "C", F(64 * 2, 12)); let("p-08m", "2008-amc-8-7", "E", 45 * F(3, 5) + 60 / F(3, 5)); let("p-99f", "1999-amc-8-22", "D", F(2 * 4, 3))
let("p-23f", "2023-amc-8-5", "B", 250 / F(30, 180)); let("p-22u", "2022-umd-hsmc-part-i-1", "A", one((100 + n) * 20 - 2200, n)); let("p-51y", "1951-ahsme-17", "D", None)
E = [F(3 + 4, 4) == F(7, 4), F(4, 4 - 3) == 4, F(3 + 8, 3) == F(11, 3), F(3, 8) == F(3, 8), F(3 - 4, 4) == F(1, 4)]; let("p-52x", "1952-ahsme-20", "ABCDE"[E.index(False)], None); assert sum(E) == 4
let("p-57p", "1957-ahsme-8", "A", one(30 - 20 * a + 10, a)); let("p-92w", "1992-ahsme-7", "B", None); assert F(4, 3) / (F(3, 2) * F(1, 6)) == F(16, 3); let("p-19c", "2019-amc-10b-1", "D", F(3, 4) / F(5, 6)); V["p-19h"] = one((9 + m) / (99 + m) - 2 * F(9, 99), m)
let("p-09r", "2009-amc-8-15", "D", 5 * min(F(5, 2), F(2) / F(1, 4), F(7, 4))); let("p-16t", "2016-amc-8-12", "B", F(3, 4) / (F(3, 4) + F(2, 3))); let("p-98c", "1998-ajhsme-14", "E", 15 * F(8, 10) / F(3, 10)); let("p-08s", "2008-amc-10b-6", "C", F(9, 10) - F(4, 5))
let("p-04r", "2004-amc-8-20", "D", 6 * 4 * F(3, 4) / F(2, 3)); let("p-84s", "1984-ahsme-6", "B", None); assert 1 + F(1, 3) + F(1, 27) == F(37, 27); let("p-11w", "2011-umd-hsmc-part-i-5", "E", one(n / 9 - (n - 1) / 10 - 1, n)); let("p-04m", "2004-amc-10b-14", "C", F(2, 6))
g = one((2 * k - 10) / (F(3, 2) * k) - F(13, 10), k); V["p-17z"] = 2 * g - 10 + F(3, 2) * g; V["p-01c"] = 48 * 10
let("p-76c", "1976-ahsme-13", "A", None); eqv(one((x + 3) * d * (x + 1) / (x * (x + 2)) - (x + 5), d), x * (x + 2) * (x + 5) / ((x + 1) * (x + 3))); X, Y, Z = 2, 1, F(2, 3); assert (Y * Z, Z * X, X * Y) == (F(2, 3), F(4, 3), 2); let("p-72y", "1972-ahsme-7", "E", None); assert F(X, 1) / (Y * Z) / (F(Y, 1) / (Z * X)) == 4
assert (5 * 4 - 6 + 8, F(4, 2), F(6, 3), F(8, 4)) == (22, 2, 2, 2)
# A1.3.2
g = lin([a + b + c - 1, a + c - F(2, 3), b + c - F(1, 2)], [a, b, c]); ex("1973-ahsme-14", "C", 1 / (g[0] + g[1])); ex("2005-amc-10a-7", "B", one(k + F(8, 5) * k - 13, k)); ex("2009-amc-10a-20", "D", 5 + 15 / F(1, 4))
A, B, C = F(1, 15), F(1, 10), F(2, 15); g = F(3, 2); g2 = (F(1, 2) - g * A) / (A + B); g3 = F(1, 2) / (A + B + C); ex("2014-aime-ii-1", "334", (g + g2 + g3) * 60); g = lin([v * t - (v + 2) * (t - 1), v * t - (v + 9) * (t - 2)], [v, t]); dd = g[0] * g[1]; ex("2026-aime-i-1", "277", dd.p + dd.q)
let("p-12c", "2012-amc-10a-1", "D", 300 // 20 + 300 // 30); g = 8 * 60 + 30 + 3 * 160; let("p-08d", "2008-amc-10a-1", "D", None); assert g == 16 * 60 + 30; let("p-16b", "2016-amc-8-4", "B", 24 - 14); V["p-20l"] = 1 / (F(1, 72) - F(1, 180)); let("p-04p", "2004-amc-8-12", "B", (1 - F(8, 24) - F(1, 3)) * 24)
let("p-18b", "2018-amc-8-17", "A", F(10560, 6) / F(5, 2)); let("p-06c", "2006-amc-8-13", "D", None); assert 9 + F(62 - 6, 28) == 11; let("p-16l", "2016-amc-8-16", "D", one(x - x / F(5, 4) - 1, x)); let("p-89c", "1989-ajhsme-10", "D", 360 - 7 * 30); let("p-51c", "1951-ahsme-12", "C", None); assert 90 - F(9, 4) * 30 == F(45, 2)
V["p-23c"] = one(m + (90 - m) / 2 - 60, m); let("p-01u", "2001-umd-hsmc-part-i-18", "B", None); assert (1 - F(135, 180)) / F(1, 4) == 1; V["p-14s"] = 1 / (F(1, 20) - F(1, 2) / 20); let("p-97t", "1997-umd-hsmc-part-i-21", "A", F(150, 3) * F(36, 10) - 80)
let("p-64r", "1964-ahsme-26", "C", None); assert 10 - 6 * F(10, 8) == F(5, 2); let("p-96m", "1996-ahsme-13", "D", None); eqv(one(d / m - (d - h), d), h * m / (m - 1)); let("p-56c", "1956-ahsme-19", "D", None); assert one(1 - t / 4 - 2 * (1 - t / 3), t) == F(12, 5); let("p-50b", "1950-ahsme-28", "B", one(48 / v - 72 / (v + 4), v))
let("p-24d", "2024-amc-10a-8", "A", None); assert 105 - (450 - 105 * F(10, 3)) / F(5, 4) == 25; let("p-52p", "1952-ahsme-25", "D", None); assert round(8 * one(8 * t - 360 * (t - 30), t)) == 245
g = one(330 + t / 2 - 6 * t - 27, t); assert 30 < g < 60; e = abs(330 + (g + 20) / 2 - 6 * (g + 20)); V["p-23n"] = min(e, 360 - e); let("p-62c", "1962-ahsme-35", "B", one(6 * t - 180 - t / 2 - 110, t) - one(180 + t / 2 - 6 * t - 110, t))
let("p-95b", "1995-ajhsme-25", "D", sum(1 for i in R(-41, 41, 2) if -5 < F(i, 2) < 5)); let("p-54w", "1954-ahsme-30", "B", 1 / lin([a + b - F(1, 2), b + c - F(1, 4), a + c - F(5, 12)], [a, b, c])[0])
S = sp.symbols("S", positive=True); g = lin([100 + S - n / 2, 100 * (S + 150) - S * (100 + n - 150)], [S, n]); let("p-04b", "2004-amc-10a-17", "C", g[1]); let("p-52c", "1952-ahsme-48", "A", None); g = sp.solve([x - y - k / r, x + y - k / t], [x, y], dict=True)[0]; eqv(g[x] / g[y], (r + t) / (r - t)); let("p-62m", "1962-ahsme-24", "A", one(1 / (x + 6) + 1 / (x + 1) + 1 / (2 * x) - 1 / x, x))
# A1.3.3
ex("1983-ahsme-9", "D", None); assert F(11 * 34 + 10 * 32, 21) == 33 + F(1, 21); ex("2004-umd-hsmc-part-i-9", "B", 1 / F(2, 100)); ex("2018-lehigh-math-contest-7", "2", one(F(4, 10) * (6 - x) + x - F(6, 10) * 6, x)); g = lin([F(45, 100) * 4 + x * k / 100 - (4 + x) / 2, F(48, 100) * 5 + (1 - x) * k / 100 - (6 - x) / 2], [x, k]); ex("2011-aime-i-1", "85", g[1] + g[0].p + g[0].q)
let("p-11o", "2011-pascal-contest-6", "A", F(45 * 100, 60)); let("p-04o", "2004-amc-8-16", "C", F(440, 1200)); let("p-06t", "2006-cayley-contest-10", "B", F(20 * 80 + 8 * 90 + 200, 30)); let("p-88w", "1988-ajhsme-18", "C", F(900 + 480, 10)); let("p-73d", "1973-ahsme-12", "D", None); assert one((35 * x + 50) / (x + 1) - 40, x) == 2
V["p-16h"] = one((72 * 180 + 160 * n) / (72 + n) - 168, n); V["p-13e"] = F(75 + 162 + 255, 6); let("p-00b", "2000-umd-hsmc-part-i-15", "B", 2 / F(2, 10)); let("p-97j", "1997-ajhsme-13", "A", None); assert round(100 * F(13 + 7 + 6, 84)) == 31; let("p-99m", "1999-amc-8-16", "B", 75 * F(6, 10) - 7 - 12 - 21)
let("p-10g", "2010-amc-8-15", "C", 30 / F(25, 100) * F(35, 100)); let("p-98t", "1998-ahsme-9", "D", F(20 * 60 + 35 * 20 + 35 * 40, 100)); G = sorted([70] * 10 + [80] * 35 + [90] * 30 + [100] * 25); let("p-14q", "2014-amc-10a-5", "C", F(G[49] + G[50], 2) - F(sum(G), 100)); let("p-02j", "2002-amc-8-24", "B", F(8, 3) / (F(8, 3) + 4) * 100)
let("p-13f", "2013-amc-10a-10", "E", 60 * F(2, 3) + 40 * F(3, 4)); g = one(F(3, 10) * y + F(8, 10) - F(7, 10) * y - F(2, 10), y); V["p-03y"] = 100 * F(7, 10) * g / (F(7, 10) * g + F(2, 10)); W = F(16)
for _ in R(4): W -= W / 4
let("p-58r", "1958-ahsme-28", "B", W / 16); let("p-21k", "2021-fall-amc-10b-9", "C", one(F(2, 7) * x + F(5, 7) * x / 2 - F(1, 6), x)); let("p-21s", "2021-fall-amc-10a-10", "B", None); K = [50, 20, 20, 5, 5]; assert F(sum(K), 5) - F(sum(i * i for i in K), 100) == F(-27, 2)
let("p-79j", "1979-ahsme-15", "E", None); eqv((p / (p + 1) + q / (q + 1)) / (1 / (p + 1) + 1 / (q + 1)), (p + q + 2 * p * q) / (p + q + 2)); g = lin([a - (w + 1) / 5, a + 1 - (w + 2) / 3], [a, w]); let("p-73a", "1973-ahsme-33", "C", 100 * g[0] / g[1]); g = one(F(6, 10) * n - F(58, 100) * (n + 20), n); V["p-08a"] = F(4, 10) * g + 20
g = [i for i in R(1, 320) if F((320 - i) ** 2, 320 * 320) == F(49, 64)]; g = only(g); e = F(320 - g, g); let("p-12s", "2012-fermat-contest-23", "A", g + e.p + e.q); M = F(0); day = 0
while True:
    day += 1; M += F(1, 4)
    if M > F(3, 4): break
    M *= F(3, 4)
let("p-09m", "2009-amc-10b-14", "ABCDE"[day - 2], None); assert day == 5; eqv((m * p + n * q) / (m + n) - p, n * (q - p) / (m + n))
# A1.3.4
assert 75 * F(11, 4) <= 230 < 85 * F(11, 4) and 85 * F(8, 3) < 230 and F(230, 80) * 60 == 172 + F(1, 2); ex("2003-amc-10b-5", "C", None); assert F(90 * 150, 2) / 5000 == F(135, 100); ex("2015-amc-12a-5", "D", None); ex("1995-ahsme-16", "E", round((60000 / F(9, 10) - 45000) / 1000) * 1000)
let("p-16m", "2016-pascal-contest-7", "A", None); assert F(2) + F(3, 100) + F(5, 1000) == F(2035, 1000); let("p-86h", "1986-ajhsme-5", "D", None); assert 12 * 60 + 1000 == 24 * 60 + 4 * 60 + 40; let("p-87a", "1987-ajhsme-14", "B", None); assert 10000 * 3600 == 36 * 10 ** 6
let("p-88e", "1988-ajhsme-7", "B", min((100, 200, 300, 400, 500), key=lambda i: abs(i - 2.46 * 8.163 * 9.999))); let("p-11s", "2011-amc-10a-2", "E", -(-500 // 35)); let("p-01s", "2001-amc-8-5", "C", round(2 * 10880 / 5280) / 2); let("p-93p", "1993-ajhsme-8", "D", None); assert 60 * 2 * 2 == 240; let("p-23j", "2023-amc-10b-4", "C", F(65, 100) * 2500)
V["p-00d"] = round(100 / 1.45); let("p-14g", "2014-umd-hsmc-part-i-2", "C", min((100000, 200000, 300000, 10 ** 6, 2 * 10 ** 6), key=lambda i: abs(i - 365 * 864))); let("p-21w", "2021-umd-hsmc-part-i-2", "A", None); assert 5 * 10 ** 6 < 2774 * 2112 == 5858688 < 6 * 10 ** 6; let("p-95j", "1995-ahsme-7", "C", min((8, 25, 50, 75, 100), key=lambda i: abs(i - 16 * math.pi)))
let("p-84d", "1984-ahsme-7", "C", F(90 * 75 * 16, 6000)); let("p-11t", "2011-amc-10b-3", "A", F(15, 10) * F(25, 10)); V["p-bus"] = 4 * (F(181, 2) - F(179, 2)); let("p-08w", "2008-amc-10b-12", "A", min(R(2500, 5000, 500), key=lambda i: abs(i - 4450000 / 1800))); let("p-51e", "1951-ahsme-7", "B", None); assert F(2, 1000) == F(2, 100) / 10 == F(2, 10) / 100
V["p-13c"] = F(6 * 60 + 36, 1440) * 1000; let("p-53r", "1953-ahsme-31", "A", None); assert 20 <= F(3600, 176) < 21; let("p-70t", "1970-ahsme-21", "B", F(round(100 * (15 * F(450, 440) - 15)), 100)); let("p-65y", "1965-ahsme-18", "B", None); eqv((1 / (1 + y) - (1 - y)) / (1 / (1 + y)), y * y)
g = 8400 * F(1440) / (1440 - F(5, 2)) - 8400; assert g == 14 + F(14, 23); let("p-64w", "1964-ahsme-40", "A", None); g = 480 * F(69) / F(720, 11) - 480; let("p-71c", "1971-ahsme-34", "B", g * F(6, 60)); assert F(101, 99) < F(1021, 1000) and F(99, 101) > F(979, 1000)
# A1.3.5
P0 = lambda *pp: math.prod([1 + F(i, 100) for i in pp], start=F(1))
assert P0(20, -20) == F(96, 100); g = (one(F(8, 10) * x + 7 - 71, x), one(F(8, 10) * (x + 7) - 71, x)); assert g == (80, F(327, 4)); ex("2009-amc-10b-8", "B", round(100 * (1 - 1 / P0(20, -20, 25)))); ex("2008-amc-10a-8", "A", one(F(75, 100) * p - (F(85, 100) * p - 90) - 15, p)); ex("2017-amc-10b-12", "A", None); assert F(12, 15) == F(8, 10)
ex("1986-ahsme-20", "E", None); eqv(100 * (1 - 1 / (1 + p / 100)), 100 * p / (100 + p)); let("p-05t", "2005-amc-12a-1", "D", 20 - 10); let("p-14m", "2014-cayley-contest-7", "E", 100 * P0(20, 50)); let("p-26s", "2026-amc-8-4", "E", 100 * P0(-20, 50)); let("p-03b", "2003-fermat-contest-5", "D", 220 / P0(-20)); let("p-07s", "2007-amc-10a-1", "C", 100 * P0(-30) - 80 * P0(-25))
let("p-19a", "2019-amc-12a-2", "D", 100 * 3 / F(3, 2)); let("p-18s", "2018-amc-10a-2", "A", None); assert P0(50) / P0(25) == P0(20); let("p-93b", "1993-ahsme-5", "A", None); assert F(8 + 4, 200) == F(6, 100); let("p-94c", "1994-ajhsme-9", "A", (100 * P0(-20) - 5) * P0(8)); let("p-69i", "1969-ahsme-2", "A", None); assert P0(15) / P0(-15) == F(23, 17); let("p-54d", "1954-ahsme-11", "A", F(3, 4) * F(2, 3))
let("p-55h", "1955-ahsme-26", "E", None); assert 11000 - 11000 * P0(-10) == 1100; let("p-08c", "2008-amc-10a-12", "C", None); assert 1 + 1 / P0(25) + P0(60) == F(34, 10); let("p-97s", "1997-ajhsme-16", "E", None); assert P0(-25, 25) < P0(20, -20) < 1; let("p-97b", "1997-ajhsme-18", "B", None); assert 1 - F(4, 5) / F(5, 4) == F(36, 100); let("p-68e", "1968-ahsme-8", "B", round(100 * (1 - F(1, 36))))
let("p-83c", "1983-ahsme-7", "B", one((p - 10) / 10 - (p - 20) / 5, p)); let("p-07i", "2007-columbus-state-tournament-17", "D", 100 * F(8 - 2 * 3, 8)); g = one(x + F(6, 10) * x + F(72, 100) * x - F(232, 10), x); let("p-06m", "2006-amc-12a-7", "B", math.floor(F(72, 100) * g) + 1); let("p-13b", "2013-amc-10b-10", "C", one(2 * F(3, 2) * x / 2 + 3 * F(4, 10) * x - 54, x))
let("p-55d", "1955-ahsme-22", "D", 10000 * (P0(-20, -20, -10) - P0(-40, -5, -5))); let("p-14d", "2014-amc-10b-11", "C", only(i for i in R(1, 100) if all(P0(-i) < j for j in (P0(-15, -15), P0(-10, -10, -10), P0(-25, -5))) and not all(P0(-i + 1) < j for j in (P0(-15, -15), P0(-10, -10, -10), P0(-25, -5)))))
let("p-52m", "1952-ahsme-17", "C", one(80 - F(8, 10) * F(8, 10) * m, m)); let("p-50m", "1950-ahsme-36", "A", one(75 - F(75, 100) * F(8, 10) * m, m)); let("p-19s", "2019-amc-8-22", "E", 100 * one(1 - x * x - F(84, 100), x)); let("p-10c", "2010-columbus-state-tournament-12", "D", None); g = one((1 + x / 100) * (1 - y / 100) - 1, y); eqv((x - g) / (x * g), F(1, 100))
let("p-53d", "1953-ahsme-43", "C", None); eqv(one((1 + p) * (1 - d) - 1, d), p / (1 + p)); let("p-52i", "1952-ahsme-34", "E", None); eqv(1 / ((1 + p / 100) * (1 - p / 100)), 10000 / (10000 - p * p)); let("p-15s", "2015-amc-12b-5", "B", next(i for i in R(1, 99) if F(1 + i, 3 + i) >= F(95, 100))); let("p-03g", "2003-umd-hsmc-part-i-7", "C", next(i for i in R(2, 99) if any(F(i - j, i) > F(93, 100) for j in R(1, i))))
# A1.3.6
hm = lambda i, j: F(2 * i * j, i + j)
ex("1952-ahsme-10", "B", None); assert hm(10, 20) == F(40, 3); g = one((b + c) * t - c * t - ((b - c) * x + c * x), x); eqv(g, t); ex("2011-amc-12a-12", "D", F(9, 2)); g = sp.solve([n - 40 - 40 * k, n - 20 - 50 * k], [n, k]); ex("2001-lehigh-math-contest-13", "120", g[n]); g = [one(F(1, 2) + t / 4 - i, t) for i in (2, 1)]; ex("1955-ahsme-41", "A", 80 / (g[0] - g[1]))
g = one((300 - 4 * w) / 25 - (100 - w) / 25 - w / 5, w); ex("1951-ahsme-50", "D", (100 - g) / 25 + g / 5); let("p-56j", "1956-ahsme-22", "B", F(300, 3) / 50); let("p-85w", "1985-ajhsme-13", "B", F(3, 4) * 4 + 5); let("p-15c", "2015-columbus-state-tournament-16", "B", hm(30, 60)); let("p-57a", "1957-ahsme-20", "A", None); assert hm(50, 45) == 47 + F(7, 19)
let("p-13t", "2013-amc-8-11", "D", 60 * (F(2, 5) + F(2, 3) + F(2, 4) - F(6, 4))); let("p-14w", "2014-amc-8-17", "B", F(1, 2) / (F(1, 3) - F(1, 4))); let("p-15f", "2015-amc-8-17", "D", one(v / 3 - (v + 18) / 5, v) / 3); let("p-19q", "2019-amc-8-16", "D", one((15 + d) / (F(1, 2) + d / 55) - 50, d)); let("p-25h", "2025-umd-hsmc-part-i-6", "E", None); assert sp.solve(2 * 6 * v / (6 + v) - 12, v) == []
let("p-17s", "2017-amc-10b-7", "C", None); assert round(float(one(d / 17 + d / 5 - F(44, 60), d)), 1) == 2.8; let("p-54b", "1954-ahsme-36", "C", hm(20, 10) / 15); let("p-10h", "2010-utah-state-math-contest-senior-40", "A", 4 * F(7, 2)); assert hm(3, 6) == 4
g = sp.solve([(s + c) * 40 - 1, (s - c) * 45 - 1], [s, c]); e = 1 / (F(1, 15) + 2 * g[c]); assert e == F(144, 10); ex("2006-hmmt-february-algebra-1", "14:24", None); let("p-71b", "1971-ahsme-18", "D", None); g = one(4 / (b + 3) + 4 / (b - 3) - 1, b); assert F(g + 3, g - 3) == 2
V["p-99j"] = 60 - 20 // 2; V["p-16a"] = one(3 * 400 - d - 300, d); V["p-13a"] = one(F(1, 2) * x + F(30, 10) * x + F(8, 5) * x - F(17, 4), x) * 3 * 60; g = F(3, 2) / 100 * 10; V["p-16s"] = g; g = one(20 * t - (F(7, 3) - 16 * t), t); let("p-91j", "1991-ahsme-11", "B", 20 * g)
def pos(t_, sp3): # distance after t_ minutes on three 5-mile parts
    D = F(0)
    for i in sp3:
        e_ = F(5 * 60, i)
        if t_ <= e_: return D + t_ * F(i, 60)
        D += 5; t_ -= e_
lo, hi = F(0), F(30)
for _ in R(60):
    mid = (lo + hi) / 2
    if pos(mid, (25, 40, 20)) + pos(mid, (20, 40, 25)) < 15: lo = mid
    else: hi = mid
let("p-25m", "2025-amc-8-19", "D", F(round(100 * pos(hi, (25, 40, 20))), 100)); g = one(7 * p - 3 * (90 - p), p); V["p-21b"] = 90 - 2 * g; g = lin([a + b + c / 4 - F(7, 2), a / 4 + b + c - F(9, 2), b - a - F(1, 6)], [a, b, c]); V["p-15b"] = sum(g)
g = sp.solve([n - 27 - F(27, 2) * k, n - 18 - 18 * k], [n, k]); let("p-65e", "1965-ahsme-28", "B", g[n]); g = sp.solve([n - 150 + 50 * k, n - 75 - 75 * k], [n, k]); V["p-87e"] = g[n]; g = lin([(v + F(1, 2)) * F(4, 5) * t - v * t, (v - F(1, 2)) * (t + F(5, 2)) - v * t], [v, t]); let("p-72m", "1972-ahsme-24", "B", g[0] * g[1])
# Review
V["r-price"] = 100 * (1 - F(9, 10) / F(6, 5)); G = [i for i in R(101, 2000) if F(15, 100) * i >= max(30, F(25, 100) * (i - 100))]; let("r-10", "2010-amc-10b-11", "A", max(G) - min(G)); let("r-61", "1961-ahsme-37", "C", one((d - 28) * d - (d - 20) * (d - 10), d)); let("r-98", "1998-ahsme-21", "C", None); eqv(h - (h + d) * (h - d) / h, d * d / h)
let("r-72", "1972-ahsme-15", "C", one(n / 9 + n / 10 - 10 - n / 5, n)); g = [one(F(1, 2) + t / 3 - i, t) for i in (F(7, 2), 3)]; let("r-54", "1954-ahsme-48", "C", (1 + g[0]) * 90 / (g[0] - g[1])); V["r-90"] = 60 / F(3, 42); g = sp.solve([37 * a + 23 * b - 29 * (a + b), 37 * a + 41 - F(79, 2) * (a + 1)], [a, b]); e = (37 * g[a] + 23 * g[b] + 41) / (g[a] + g[b] + 1); let("r-88", "1988-ahsme-25", "E", e); assert F(23 * g[b] + 41, g[b] + 1) == 33
pos3 = [6 * t, 10 * (t - 2), 8 * (t - 4)]; G = [pos3[i].subs(t, j) for i in R(3) for j in sp.solve(3 * pos3[i] - sum(pos3), t) if j >= 4]; V["r-07"] = only(G); let("r-90x", "1990-ahsme-24", "D", F(3 * 76 + 4 * 90, 7)); assert F(2 * 71 + 3 * 76, 5) == 74 and F(8 * 81 + 4 * 90, 12) == 84 and F(2 * 71 + 8 * 81, 10) == 79
V["r-20"] = only(i for i in sp.solve(2 / v - 1 / (v - 12) - F(1, 72), v) if i > 40); g = lin([15 / (b - c) - 15 / (b + c) - 5, 15 / (2 * b - c) - 15 / (2 * b + c) - 1], [b, c]); let("r-66", "1966-ahsme-27", "A", g[1])
def truck(t_): kk, rr = divmod(t_, 50); return 200 + 200 * kk + 10 * min(rr, 20)
let("r-08", "2008-amc-10b-25", "B", sum(1 for i in R(0, 2000) if truck(i) == 5 * i)); assert all((truck(i) - 5 * i) % 5 == 0 for i in R(2000))
u_ = F(4, 5); g = sp.solve([(8 - u_) * (p + h) - F(1, 2), (F(62, 10) - u_) * h - F(24, 100)], [p, h]); assert (F(112, 10) - u_) * g[p] == F(26, 100); let("r-12", "2012-amc-10a-19", "D", 60 * u_)
A_, H_, S_, M_ = sp.symbols("A_ H_ S_ M_"); g = sp.solve(A_ + H_ * y - S_ - M_ * y, y)[0]; let("r-87", "1987-ahsme-18", "D", None); eqv(A_ + H_ * g, (A_ * M_ - S_ * H_) / (M_ - H_))
# Challenge
V["ch-18"] = one(2 * (1800 - x) / 5 - x / 2, x); g = one(r / 3 - (245 - 120), r); V["ch-08"] = g + 245; N = [256, 261, 265, 271, 279, 282, 286]; G = []
import itertools
for I in itertools.product((1, 2, 3, 4), repeat=7):
    if sum(I) == 19: G.append(max(abs(100 * i - j) for i, j in zip(I, N)))
V["ch-85"] = min(G); g = next(i for i in R(1, 9999) if 50 * i % 39 == 0 and 25 * i % 29 == 0); V["ch-15"] = g % 1000
G = set()
for A3 in R(7, 141, 7):
    for C3 in R(1, 30):
        cm = 44 * (A3 + C3) - 40 * A3; e = F(50 * A3 * 3 // 7 + cm, A3 * 3 // 7 + C3) if A3 * 3 % 7 == 0 else F(0)
        if e.q == 1: G.add(e.p)
let("ch-13", "2013-amc-12a-16", "E", max(G)); g = lin([u - 20 - w - 20, u + 20 - 10 * (w - 20)], [u, w]); e = (g[1] + 20) / 60; V["ch-14"] = e.p + e.q; g = 4 - 1 - F(1000, 900) - F(1000, 800); V["ch-04"] = next(i for i in R(1, 5000) if F(1000, 800 + i) <= g)
finish("algebra-1/A1.3", V, L)
