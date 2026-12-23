#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.8 (Inequalities, Absolute Value and Bounds).

Solution sets are compared with the original inequality at many rational test points, integer questions are counted by brute force, extreme values are searched on fine exact grids or confirmed by sympy, and regions are measured from their corners.

usage: python3 tools/curriculum/verify/a1_08.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, R, q, N = sp.Rational, range, sp.sqrt, lambda e: sp.N(e, 50)
from fractions import Fraction as Q
def let(iid, slug, key, value): V[iid] = key if key in "ABCDE" else value; L[slug] = (key, value)
def ex(slug, letter, value): L[slug] = (letter, value)
def only(it): g = list(it); assert len(g) == 1, g; return g[0]
G = [Q(i, 24) for i in R(-24 * 14, 24 * 14 + 1)]  # test points -14 .. 14 in steps of 1/24
def agree(f, g, P=G):
    """f and g are the same condition at every test point; an undefined value counts as false"""
    def v(h, x):
        try: return bool(h(x))
        except ZeroDivisionError: return False
    bad = [x for x in P if v(f, x) != v(g, x)]; assert not bad, bad[:3]; return True
def allof(P, *c): return [z for z in P if all(k(*z) for k in c)]
def shoelace(p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[i][1] * p[(i + 1) % len(p)][0] for i in R(len(p)))) / Q(2)
def norm(p, f, c):
    """p are the corners of the region f <= c around its centre: f = c at the corners and the midpoints of the sides, and at no point inside"""
    assert all(f(*z) == c for z in p) and all(f((p[i][0] + p[i - 1][0]) / Q(2), (p[i][1] + p[i - 1][1]) / Q(2)) == c for i in R(len(p))); return shoelace(p)
V["c-open"] = "C"; V["c-ord"] = "B"; V["c-sign"] = "B"; V["c-abs"] = "D"; V["c-sq"] = "B"; V["c-two"] = "A"; V["c-half"] = "B"
assert agree(lambda x: 6 / x < 2, lambda x: x > 3 or x < 0) and agree(lambda x: -x < -1, lambda x: x > 1) and agree(lambda x: (x - 5) * (x - 2) <= 0, lambda x: x == 2 or (x - 5) / (x - 2) <= 0)
assert agree(lambda x: abs(x - 4) == x - 4, lambda x: x >= 4) and min(x * x + 4 * x + 9 for x in G) == 5 and min(abs(x - 2) + abs(x - 9) for x in G) == 7
# text
assert agree(lambda x: -5 <= 3 - 2 * x < 5, lambda x: -1 < x <= 4) and (lambda P: (min(P), max(P)))([x * y for x in (-2, 3) for y in (-1, 4)]) == (-8, 12)
H = [Q(i, 4) for i in R(-8, 13)]; K = [Q(i, 4) for i in R(-4, 17)]; assert {min(x * y for x in H for y in K), max(x * y for x in H for y in K)} == {-8, 12}
assert agree(lambda x: (x - 2) * (x + 3) > 0, lambda x: x < -3 or x > 2) and agree(lambda x: (x - 1) ** 2 * (x - 4) < 0, lambda x: x < 4 and x != 1) and agree(lambda x: (x + 1) / (x - 2) >= 2, lambda x: 2 < x <= 5)
for a, b, c in itertools.product((1, 2, 3), R(-7, 8), R(-6, 7)):
    D = b * b - 4 * a * c; f = lambda x: a * x * x + b * x + c
    if D > 0: r, s = (N((-b - q(D)) / (2 * a)), N((-b + q(D)) / (2 * a))); assert all((f(F(x, 4)) < 0) == bool(r < F(x, 4) < s) for x in R(-34, 35) if f(F(x, 4)) != 0)
    elif D == 0: assert all(f(Q(x, 12)) > 0 for x in R(-60, 61) if Q(x, 12) != Q(-b, 2 * a))
    else: assert all(f(Q(x, 12)) > 0 for x in R(-60, 61))
assert agree(lambda x: abs(x - 3) < 2, lambda x: 1 < x < 5) and agree(lambda x: abs(x - 3) > 2, lambda x: x < 1 or x > 5) and [x for x in G if abs(x - 3) == 2 * x] == [1]
assert all(abs(a + b) <= abs(a) + abs(b) and (abs(a + b) == abs(a) + abs(b)) == (a * b >= 0) for a in R(-9, 10) for b in R(-9, 10))
g = lambda x: x * x - 6 * x + 10; P = [x for x in G if 5 <= x <= 7]; assert min(map(g, G)) == 1 and (min(map(g, P)), max(map(g, P))) == (5, 17)
assert all(4 * a * b <= (a + b) ** 2 and 2 * (a * a + b * b) >= (a + b) ** 2 for a in R(-9, 10) for b in R(-9, 10))
s = lambda x: abs(x - 1) + abs(x - 4); assert [x for x in G if s(x) == 5] == [0, 5] and agree(lambda x: s(x) == 3, lambda x: 1 <= x <= 4); s = lambda x: abs(x - 1) + abs(x - 2) + abs(x - 6); assert min(map(s, G)) == 5 and [x for x in G if s(x) == 5] == [2]
P = [(Q(i, 6), Q(j, 6)) for i in R(25) for j in R(19) if i + j <= 24]; assert max(2 * x + 3 * y for x, y in P) == 11 and [2 * x + 3 * y for x, y in ((0, 0), (4, 0), (1, 3), (0, 3), (Q(5, 2), Q(3, 2)))] == [0, 8, 11, 9, Q(19, 2)]
assert norm([(3, 0), (0, 3), (-3, 0), (0, -3)], lambda x, y: abs(x) + abs(y), 3) == 18
# A1.8.1
Z = [z for z in R(-3, 4) if z]; T = [(x, y, a, b) for x, y, a, b in itertools.product(Z, repeat=4) if x < a and y < b]
S = [all(x + y < a + b for x, y, a, b in T), all(x - y < a - b for x, y, a, b in T), all(x * y < a * b for x, y, a, b in T), all(Q(x, y) < Q(a, b) for x, y, a, b in T)]; assert S == [True, False, False, False]; ex("2014-amc-10a-7", "B", sum(S))
c = 4 * 99 - 1; b = 3 * c - 1; a = 2 * b - 1; assert (a, b, c) == (2367, 1184, 395) and 2400 - a == 33; ex("1989-ahsme-11", "A", a)
P = [(a, 3 * a - 21) for a in G if 5 * a + 3 * a - 21 > 51]; assert min(P)[0] > 9 and all(b > 6 for a, b in P) and min(P)[0] == 9 + Q(1, 24); ex("1960-ahsme-29", "A", "a>9, b>6")
v = Q(13, 2) / Q(11, 2) * 60; assert v == Q(780, 11) and Q(33, 5) / Q(27, 5) * 60 == Q(220, 3) < 75; ex("2026-amc-10a-8", "C", min(w for w in (65, 70, 75, 80, 85) if w > v))
let("p-25f", "2025-fermat-contest-3", "E", sum(1 for x in R(50) if 2 < x < 14)); let("p-18f", "2018-fermat-contest-4", "B", sum(1 for x in R(50) if Q(5, 7) < x < Q(28, 3))); let("p-05p", "2005-pascal-contest-8", "D", only(x for x in (Q(-5), Q(3, 2), Q(2), Q(3, 5), Q(8)) if x > x * x))
agree(lambda x: 2 * x - 3 > 7 - x, lambda x: x > Q(10, 3)); let("p-54a", "1954-ahsme-18", "D", "x>10/3"); let("p-01c", "2001-cayley-contest-16", "E", sum(1 for x in R(-50, 50) if Q(x - 1, 3) < Q(5, 7) < Q(x + 4, 5))); let("p-08j", "2008-calgary-junior-math-contest-2", "24", max(x for x in R(1, 200) if Q(2, 7) < Q(7, x)))
C = [all(x * x > x for x in G if x < 0), all(x > 0 for x in G if x * x > 0), all(x > 0 for x in G if x * x > x), all(x < 0 for x in G if x * x > x), all(x * x < x for x in G if x < 1)]; assert C == [True] + [False] * 4; let("p-74a", "1974-ahsme-14", "A", None)
let("p-24p", "2024-pascal-contest-16", "C", only(x for x in (Q(2), Q(1, 3), Q(3, 4), Q(-1), Q(-3, 2)) if x / 2 < x * x < x)); P = [(Q(i, 8), Q(-j, 8), 1 + Q(k, 8)) for i in R(1, 8) for j in R(1, 8) for k in R(1, 8)]
C = [all(h(*p) > 0 for p in P) for h in (lambda x, y, z: y + x * x, lambda x, y, z: y + x * z, lambda x, y, z: y + y * y, lambda x, y, z: y + 2 * y * y, lambda x, y, z: y + z)]; assert C == [False] * 4 + [True]; let("p-17a", "2017-amc-10b-3", "E", "y+z")
P = [(Q(i, 4), Q(j, 4), Q(k, 4)) for i, j, k in itertools.combinations(R(1, 14), 3)]; C = [any(h(*p) for p in P) for h in (lambda a, b, c: a + c < b, lambda a, b, c: a * b < c, lambda a, b, c: a + b < c, lambda a, b, c: a * c < b, lambda a, b, c: b / c == a)]; assert C == [False] + [True] * 4; let("p-07j", "2007-amc-8-15", "A", None)
P = [(x, y, z) for x, y, z in itertools.product(R(1, 6), R(1, 6), Z) if x > y]; C = [all(h(*p) for p in P) for h in (lambda x, y, z: x + z > y + z, lambda x, y, z: x - z > y - z, lambda x, y, z: x * z > y * z, lambda x, y, z: Q(x, z * z) > Q(y, z * z), lambda x, y, z: x * z * z > y * z * z)]; assert C == [True, True, False, True, True]; let("p-51a", "1951-ahsme-21", "C", "xz>yz")
P = [(x, y) for x in R(-9, 10) for y in R(-9, 10)]; assert all((x - y > x and x + y < y) == (x < 0 and y < 0) for x, y in P); let("p-66a", "1966-ahsme-15", "D", "x<0, y<0"); assert all(x * x > a * x > a * a for x, a in P if x < a < 0); let("p-56a", "1956-ahsme-44", "B", "x^2>ax>a^2")
let("p-10a", "2010-amc-10a-11", "D", 2 * 10); let("p-07b", "2007-amc-10b-6", "D", min(x for x in R(23) if 6 * x + 1.5 * 3 >= 100)); agree(lambda m: 150 + Q(12, 100) * m * 100 < 175 + Q(1, 10) * m * 100, lambda m: 100 * m < 1250); let("p-08o", "2008-columbus-state-tournament-9", "E", "<1250")
let("p-10f", "2010-fermat-contest-15", "D", sum(1 for p in R(1, 400) if 81 < p < 121)); let("p-17c", "2017-cayley-contest-18", "C", sum(1 for n in R(-99, 100) if n and Q(1, 7) <= Q(6, n) <= Q(1, 4))); P = [Q(p, r) for p in R(3, 11) for r in R(12, 22)]; let("p-08c", "2008-cayley-contest-17", "A", F(str(max(P) - min(P))))
let("p-98f", "1998-fermat-contest-15", "E", min(x * y - z for x in R(-2, 6) for y in R(-3, 8) for z in R(4, 9))); P = [(a, b) for a in Z for b in Z if a > b]; assert not any(all(h(a, b) for a, b in P) for h in (lambda a, b: -a > -b, lambda a, b: -a > b, lambda a, b: 1 > -Q(b, a), lambda a, b: 1 < Q(b, a))); let("p-70a", "1970-ahsme-17", "E", None)
# A1.8.2
agree(lambda x: x * x * (x * x - 1) >= 0, lambda x: x == 0 or x <= -1 or x >= 1); ex("1957-ahsme-29", "D", None); agree(lambda x: 1 / x + 2 * x >= 3, lambda x: 0 < x <= Q(1, 2) or x >= 1); ex("2016-lehigh-math-contest-21", "(0,1/2] U [1,inf)", None)
agree(lambda t: 1 / (t * t + t) + 1 / (t * t - t) <= 1, lambda t: 0 < t * t < 1 or t * t >= 3, [t for t in G if t > 0]); ex("2014-lehigh-math-contest-21", "(0,1) U [3,inf)", None)
def cnt(M): return sum(1 for x in R(1, M + 1) if x % 2 == 0 or ((M - x + 1) // 2) % 2 == 1)
assert all(cnt(M) == sum(1 for x in R(1, M + 9) if math.prod(x - e for e in R(2, M + 1, 2)) <= 0) for M in (2, 6, 10, 18)); ex("2018-fermat-contest-20", "C", cnt(2018))
let("p-19b", "2019-bmt-algebra-1", "2", sum(1 for x in R(-99, 100) if x * x - 9 * x + 18 < 0)); agree(lambda x: x * x - x - 6 < 0, lambda x: -2 < x < 3); let("p-65a", "1965-ahsme-10", "A", "-2<x<3"); agree(lambda x: 2 * x * x + x < 6, lambda x: -2 < x < Q(3, 2)); let("p-62a", "1962-ahsme-29", "A", "-2<x<3/2"); agree(lambda x: 6 * x * x + 5 * x < 4, lambda x: -Q(4, 3) < x < Q(1, 2)); let("p-71a", "1971-ahsme-8", "B", "-4/3<x<1/2")
let("p-00j", "2000-amc-8-2", "A", only(x for x in (-2, -1, 1, 2) if x < Q(1, x))); agree(lambda x: x < 1 / x, lambda x: x < -1 or 0 < x < 1); V["p-rat"] = sum(1 for x in R(-99, 100) if x != 3 and Q(x + 4, x - 3) <= 0); agree(lambda x: 6 * x + 1 > 7 - 4 * x, lambda x: x > Q(3, 5)); let("p-58a", "1958-ahsme-34", "A", "3/5<x<=2")
V["p-disc"] = sum(1 for k in R(-50, 51) if min(x * x + 2 * k * x + 36 for x in R(-60, 61)) > 0); assert V["p-disc"] == sum(1 for k in R(-50, 51) if k * k < 36); let("p-12b", "2012-amc-10b-8", "B", sum(x for x in R(-50, 50) if 1 < (x - 2) ** 2 < 25)); V["p-odd"] = sum(1 for n in R(-99, 100) if (n + 6) ** 2 * (n + 2) * (n - 1) ** 2 * (n - 5) <= 0)
P = [x * x + 5 * x + 6 for x in G if x * x - 5 * x + 6 < 0]; assert 20 < min(P) < 20.5 and 29.5 < max(P) < 30; let("p-67b", "1967-ahsme-18", "B", "20<P<30"); agree(lambda t: t < 2 * t * t, lambda t: t * t > Q(1, 4), [t for t in G if t > 0]); let("p-80a", "1980-ahsme-6", "A", "x>1/4")
agree(lambda t: (1 - (t + 1)) * (t + 3) * (t - 2) < 0, lambda t: -3 < t < 0 or t > 2); let("p-18u", "2018-utah-state-math-contest-junior-17", "D", "(-3,0) U (2,oo)"); let("p-14b", "2014-amc-10b-20", "C", sum(1 for x in R(-99, 100) if x ** 4 - 51 * x * x + 50 < 0)); agree(lambda x: 1 / x < 2 and 1 / x > -3, lambda x: x > Q(1, 2) or x < -Q(1, 3)); let("p-68a", "1968-ahsme-16", "E", "x>1/2 or x<-1/3")
agree(lambda a: all(x * x - a * x - 4 <= 0 for x in [2 + Q(i, 12) for i in R(25)]), lambda a: a >= 3); let("p-16c", "2016-columbus-state-tournament-23", "C", "[3,inf)")
# A1.8.3
def sols(f, P=G): return [x for x in P if f(x)]
W = sorted(set(G) | {Q(i, 60) for i in R(-60 * 14, 60 * 14 + 1)}); ex("1968-ahsme-9", "E", F(str(sum(sols(lambda x: abs(x + 2) == 2 * abs(x - 2), W)))))
sg = lambda v: 1 if v > 0 else -1; P = {sg(a) + sg(b) + sg(-a - b) + sg(a * b * (-a - b)) for a in Z for b in Z if a + b}; ex("2017-amc-8-21", "A", only(P)); P = [x for x in R(-400, 401) if x == abs(2 * x - abs(60 - 2 * x))]; assert P == [12, 20, 60]; ex("2010-amc-10b-13", "C", sum(P))
w = [(Q(i, 5), Q(j, 5)) for i in R(-100, 101) for j in R(-100, 101) if abs(i) + i + j == 50 and i + abs(j) - j == 60]; assert w == [(Q(32, 5), -Q(14, 5))]; ex("1988-ahsme-17", "C", F(18, 5))
let("p-21b", "2021-spring-amc-10b-1", "D", sum(1 for x in R(-50, 51) if bool(abs(x) < 3 * sp.pi))); let("p-24b", "2024-amc-10b-3", "E", sum(1 for x in R(-50, 51) if bool(abs(2 * x) <= 7 * sp.pi))); agree(lambda x: abs(2 * x - 4) <= 6, lambda x: -1 <= x <= 5); let("p-02u", "2002-umd-hsmc-part-i-3", "D", "-1<=x<=5"); agree(lambda x: abs((5 - x) / 3) < 2, lambda x: -1 < x < 11); let("p-60b", "1960-ahsme-26", "B", "-1<x<11")
let("p-04a", "2004-amc-10a-4", "D", F(str(only(sols(lambda x: abs(x - 1) == abs(x - 2)))))); assert min(abs(-3 * x) + 5 for x in G) == 5 and abs(-3 * Q(4, 3)) == 4 and math.isqrt(4) == 2 and math.isqrt(64) == 8; let("p-11a", "2011-amc-10a-7", "B", None); assert all(x - abs(x - 2) == 2 - 2 * abs(x - 2) for x in G if x < 2); let("p-00a", "2000-amc-10-9", "C", "2-2p")
agree(lambda x: 2 <= abs(x - 1) <= 5, lambda x: -4 <= x <= -1 or 3 <= x <= 6); let("p-62b", "1962-ahsme-33", "A", None); x = -2016; let("p-16b", "2016-amc-10b-3", "D", abs(abs(abs(x) - x) - abs(x)) - x); M = [x for x in G if x < 0]; assert all(abs(a - 2 - abs(a - 1)) == 3 - 2 * a and abs(a - abs(a - 1)) == 1 - 2 * a for a in M); let("p-22a", "2022-amc-10a-6", "A", "3-2a"); let("p-78a", "1978-ahsme-9", "B", "1-2x")
assert all(abs(1 - abs(1 + x)) == -2 - x for x in G if x < -2); let("p-74b", "1974-ahsme-15", "B", "-2-x"); let("p-20a", "2020-amc-10a-5", "C", sum(x for x in R(-99, 100) if abs(x * x - 12 * x + 34) == 2)); assert sp.discriminant(sp.Symbol("x") ** 2 - 12 * sp.Symbol("x") + 36) == 0; let("p-18l", "2018-lehigh-math-contest-6", "21/4", F(str(sum(sols(lambda x: abs(x + 3) == 3 * abs(x - 2))))))
let("p-20u", "2020-utah-state-math-contest-senior-27", "A", sum(1 for x in R(-99, 100) if x * x + 21 == 10 * abs(x))); P = [x for x in R(-99, 100) if x * x + abs(x) - 6 == 0]; assert P == [-2, 2]; let("p-58b", "1958-ahsme-39", "C", sum(P)); let("p-18m", "2018-pumac-division-b-algebra-1", "50", sum(x for x in R(-300, 301) if x != 25 and 1 / (1 + Q(1, abs(x - 25))) == Q(49, 50)))
assert {abs(x - abs(x)) / x for x in G if x} == {0, -2}; let("p-75b", "1975-ahsme-7", "E", None); let("p-00h", "2000-hmmt-february-algebra-1", "2", sum(1 for x in R(-99, 100) if abs(x) + 5 < 7 and abs(x - 3) > 2)); let("p-21f", "2021-fall-amc-10b-4", "C", math.prod(n for n in R(-99, 100) if abs(n - 5 - 3) == 2)); a, b = Q(43, 2), Q(3, 2); assert a - b == 20 and a + b == 23; let("p-23b", "2023-bmt-algebra-2", "43", F(str(sum({abs(i * a - j * b) for i in (1, -1) for j in (1, -1)}))))
P = sols(lambda x: abs(x * x + 2 * x - 15) == abs(x * x + 6 * x - 9)); assert P == [-6, -Q(3, 2), 2]; let("p-19g", "2019-girls-in-math-at-yale-individual-5", "2", max(P)); assert all((y - x < abs(x)) == (y < 0 or y < 2 * x) for x in R(-12, 13) for y in R(-30, 31)); let("p-79a", "1979-ahsme-13", "A", "y<0 or y<2x")
def nest(x, n):
    v = abs(x)
    for _ in R(n - 1): v = abs(v + x)
    return v
P = {n: [x for x in {Q(1, n), Q(-1), Q(-1, n), Q(1)} if nest(x, n) == 1] for n in (3, 5, 2017)}; assert all(len(p) == 2 for p in P.values()) and all(nest(-Q(k, 7), 2017) == Q(k, 7) for k in R(1, 20)); let("p-17h", "2017-hmmt-november-general-2", "-2016/2017", F(str(sum(P[2017]))))
# A1.8.4
P = [a * (21 - a) for a in R(1, 21)]; assert max(P) == 110 and F(441, 4) == F(11025, 100); V["ex-21"] = 110
ex("2004-columbus-state-tournament-48", "C", min(x * x - 4 * x + y * y + 6 * y for x in [Q(i, 20) for i in R(21)] for y in [Q(i, 20) for i in R(21)])); x, y, a, b = sp.symbols("x y a b"); assert sp.expand((x * y - 1) ** 2 + (x + y) ** 2 - (x ** 2 * y ** 2 + 1 + x ** 2 + y ** 2)) == 0; ex("2021-spring-amc-10a-9", "D", 1)
P = [t for t in [Q(i, 4) for i in R(-200, 201)] if 2 * (2022 - t * t) - (72 - t) ** 2 >= 0]; assert (min(P), max(P)) == (10, 38) and 2 * 31 ** 2 + 100 == 2022 == 2 * 17 ** 2 + 38 ** 2 and 31 * 2 + 10 == 72 == 17 * 2 + 38; ex("2022-bmt-algebra-5", "48", min(P) + max(P))
let("p-14c", "2014-columbus-state-tournament-4", "A", min((2 * x - 5) ** 2 + 18 for x in G)); let("p-16d", "2016-columbus-state-tournament-11", "C", min((2 * x - 3) ** 2 + 2 for x in R(-50, 50))); let("p-10c", "2010-cayley-contest-11", "A", max(x * (31 - x) for x in R(1, 31))); V["p-rest"] = min(x * x - 6 * x + 11 for x in G if -1 <= x <= 2); V["p-prod"] = min(a + 36 // a for a in R(1, 37) if 36 % a == 0 and a * a != 36)
assert all((a + b) ** 2 >= 4 * a * b for a in R(1, 40) for b in R(1, 40)); let("p-53a", "1953-ahsme-45", "E", "(a+b)/2>=sqrt(ab)"); w = max(R(0, 51), key=lambda t: t * (100 - 2 * t)); assert (w, 100 - 2 * w) == (25, 50); let("p-18s", "2018-utah-state-math-contest-senior-10", "D", "25x50"); let("p-18j", "2018-utah-state-math-contest-junior-30", "E", max([Q(i, 4) for i in R(25)], key=lambda d: d * (12 - 2 * d))); let("p-07u", "2007-umd-hsmc-part-i-13", "D", max([Q(i, 4) for i in R(401)], key=lambda t: t - t * t / 100))
let("p-15c", "2015-columbus-state-tournament-45", "A", max([Q(i, 10) for i in R(95, 201)], key=lambda p: (p - 2) * (420 - 12 * p))); k = max(R(-18, 21), key=lambda k: (90 + 5 * k) * (200 - 10 * k)); let("p-18h", "2018-utah-state-math-contest-senior-38", "E", 90 + 5 * k); c = sp.Symbol("c"); w = only(sp.solve(sp.diff((x - a) ** 2 + (x - b) ** 2 + (x - c) ** 2, x), x)); assert sp.simplify(w - (a + b + c) / 3) == 0; let("p-07a", "2007-columbus-state-tournament-44", "A", "(a+b+c)/3")
let("p-12s", "2012-smt-algebra-1", "10", min(sum((x - i) ** 2 for i in R(1, 6)) for x in G)); P = [(Q(i, 20), Q(j, 20)) for i in R(-60, 61) for j in R(-60, 61) if i * i + j * j <= 800]; P = [u - 1 + v + 1 for u, v in P]; assert (min(P), max(P)) == (-2, 2); let("p-02c", "2002-columbus-state-tournament-37", "E", None); let("p-21c", "2021-columbus-state-tournament-16", "A", max(n for n in R(1, 300) if 2 * (n + 2021) - n * n >= 0))
assert min(t + 1 / t for t in G if t > 0) == 2 and [t for t in G if t > 0 and t + 1 / t == 2] == [1] and 2 + 4 + 6 == 12; let("p-10d", "2010-columbus-state-tournament-33", "C", 2 ** 3); let("p-20p", "2020-pumac-division-b-algebra-2", "34", max(5 * a + 3 * b + 11 * (5 - a - b) - (5 - a - b) ** 2 for a in [Q(i, 4) for i in R(21)] for b in [Q(i, 4) for i in R(21)] if a + b <= 5)); let("p-19u", "2019-utah-state-math-contest-senior-8", "D", max(x * x + 3 * (9 - x * x) + 4 * x for x in G if x * x <= 9))
let("p-22m", "2022-mbmt-upper-algebra-7", "69", max((288 - (x * x + (4 - x) ** 2 + x * (4 - x))) / 4 for x in G)); P = []
for i in R(-60, 61):  # a = r b or b = 0: a^2+ab+b^2 = 1 with ratio r
    r = Q(i, 12); P.append((r - r * r - 1) / (r * r + r + 1))
assert min(P) == -3 and max(P) == -Q(1, 3); let("p-13c", "2013-columbus-state-tournament-39", "C", "-3<=t<=-1/3"); P = [7 * (r * r + 1) / (4 * r * r - 6 * r + 4) for r in [Q(i, 12) for i in R(-60, 61)]]; let("p-18d", "2018-columbus-state-tournament-38", "D", min(P) + max(P))
# A1.8.5
ex("1964-ahsme-27", "E", "a>1"); assert min(abs(x - 4) + abs(x - 3) for x in G) == 1; P = [abs(x - 2) + abs(x - 4) - abs(2 * x - 6) for x in G if 2 <= x <= 8]; ex("1982-ahsme-19", "B", min(P) + max(P)); f = lambda x: sum(abs(x - j) for j in R(2020)); m = min(map(f, R(2020))); assert f(1009) == f(1010) == m == 1010 ** 2 and f(1008) > m; ex("2019-columbus-state-tournament-24", "B", sum(map(int, str(math.isqrt(m)))))
agree(lambda x: abs(x - 2) + abs(x - 3) == 1, lambda x: 2 <= x <= 3); let("p-90a", "1990-ahsme-8", "E", None); let("p-57b", "1957-ahsme-14", "D", "|x-1|+|x+1|"); agree(lambda x: abs(x - 1) + abs(x + 2) < 5, lambda x: -3 < x < 2); let("p-73a", "1973-ahsme-22", "A", "-3<x<2"); assert sum(1 for x in G if abs(x + 12) + abs(x - 5) == 17) > 100 and all(sum(1 for x in G if abs(x + 12) + abs(x - 5) == r) <= 2 for r in (5, 7, 12, 18)); let("p-11u", "2011-umd-hsmc-part-i-15", "D", 17)
f = lambda x: sum(abs(x - j) for j in R(1, 5)); agree(lambda x: f(x) == 4, lambda x: 2 <= x <= 3); assert all(f(x) != f(x + Q(1, 24)) for x in G if x < 2 or x >= 3); let("p-12u", "2012-umd-hsmc-part-i-16", "B", 1); agree(lambda x: abs(x) + 2 - abs(x + 2) == 4, lambda x: x <= -2); let("p-01u", "2001-umd-hsmc-part-i-3", "A", "x<=-2"); let("p-04u", "2004-umd-hsmc-part-i-7", "C", min(abs(2 - x) + abs(x - y) + abs(y - 2004) for x in R(0, 2010, 2) for y in R(0, 2010, 2)))
P = sols(lambda x: abs(x - 1) == abs(x - 2) + abs(x - 3)); assert P == [2, 4]; let("p-05h", "2005-hmmt-february-algebra-1", "2", len(P)); f = lambda x: x + 2 * abs(x + 1) + 2 * abs(x - 1); let("p-04c", "2004-columbus-state-tournament-41", "A", only(m for m in (3, 5, 4, 0, 1) if len(sols(lambda x: f(x) == m, W)) == 1)); let("p-15l", "2015-lehigh-math-contest-16", "10", only({min(abs(x - a) + abs(x - 10) + abs(x - a - 10) for x in R(0, 25)) for a in R(1, 10)}))
h = lambda x: 3 + abs(x - 4) + 2 * abs(x - 6); m = h(3) - h(2); assert h(4) - h(3) == m; let("p-16u", "2016-utah-state-math-contest-junior-19", "B", h(2) + 5 * m); agree(lambda x: abs(x - 2) < abs(x), lambda x: x > 1); let("p-18k", "2018-utah-state-math-contest-junior-37", "C", "(1,oo)"); let("p-17k", "2017-umd-hsmc-part-i-12", "C", sum(1 for k in R(-999, 1000) if abs(k - 50) < abs(k - 200) < abs(k - 10)))
def cl(c): return sum(2 if 4 + e > 0 else 1 if 4 + e == 0 else 0 for e in {c, -c})  # (x+4)^2 = 4 + e
let("p-99l", "1999-lehigh-math-contest-25", "4", only(c for c in R(0, 30) if cl(c) == 3)); let("p-17v", "2017-utah-state-math-contest-junior-17", "E", only(a for a in (-1, 1, 0, -2, 2) if len(sols(lambda x: abs(abs(x - a) - a) == 2)) == 3))
let("p-65b", "1965-ahsme-23", "D", max(abs(F(199, 100) ** 2 - 4), F(201, 100) ** 2 - 4)); lo, hi = (F(25, 4) - 1) / 4, (F(49, 4) - 1) / 4; let("p-12c", "2012-columbus-state-tournament-46", "D", min(2 - lo, hi - 2)); assert sp.expand(3 * x + 2 + 4 - 3 * (x + 2)) == 0; let("p-74c", "1974-ahsme-27", "A", "b<=a/3")
P = sorted(sum(abs(y - 1) + abs(y + 1) for y in (10 - d, 10 + d)) for d in R(1, 60)); assert P[:9] == [40] * 9; let("p-14p", "2014-pumac-division-b-algebra-3", "494", sum(P[:12]))
# A1.8.6
P = [(0, 0), (5, 0), (Q(5, 2), 5), (0, 8)]; ex("2007-columbus-state-tournament-7", "A", max(240 * x + 160 * y for x, y in P)); assert all(6 * x + 5 * y <= 40 and 2 * x + y <= 10 for x, y in P) and max(240 * x + 160 * y for x in [Q(i, 10) for i in R(60)] for y in [Q(i, 10) for i in R(90)] if 6 * x + 5 * y <= 40 and 2 * x + y <= 10) == 1400
P = [(x, y) for x in R(9) for y in R(9) if x + y <= 6 and 3 * x + 5 * y <= 21]; w = sorted((50 * x + 80 * y, x, y) for x, y in P); assert w[-1] == (340, 2, 3) and w[-2][0] < 340 and [max(x for x, z in P if z == y) for y in R(5)] == [6, 5, 3, 2, 0] and 50 * Q(9, 2) + 80 * Q(3, 2) == 345 and 80 * Q(21, 5) == 336
ex("2008-amc-12a-14", "A", norm([(1, 0), (0, Q(3, 2)), (-1, 0), (0, -Q(3, 2))], lambda u, v: abs(3 * (u + 6) - 18) + abs(2 * (v - Q(7, 2)) + 7), 3)); ex("2007-columbus-state-tournament-33", "B", norm([(4, 0), (-4, 4), (-4, 0), (4, -4)], lambda x, y: abs(x + y) + abs(y), 4))
P = [(x, y) for x in G[::4] for y in G[::4] if y > 2 * x and y > 4 - x]; assert min(y for x, y in P) > Q(8, 3) and min(P)[0] < 0 < max(P)[0]; let("p-61a", "1961-ahsme-20", "A", "I and II"); assert sum(1 for x in R(1, 5) for y in R(1, 5) if x + y <= 5) == 10; let("p-66b", "1966-ahsme-13", "E", None)
dia = lambda p, r: [(p, 0), (0, r), (-p, 0), (0, -r)]; n1 = lambda x, y: abs(x) + abs(y); let("p-05u", "2005-umd-hsmc-part-i-2", "E", norm(dia(4, 4), n1, 4)); let("p-06u", "2006-umd-hsmc-part-i-2", "C", norm(dia(4, 6), lambda x, y: abs(3 * x) + abs(2 * y), 12)); let("p-14u", "2014-umd-hsmc-part-i-16", "D", norm(dia(10, 10), n1, 10)); let("p-05a", "2005-amc-12b-7", "D", norm(dia(4, 3), lambda x, y: abs(3 * x) + abs(4 * y), 12)); let("p-12l", "2012-lehigh-math-contest-9", "6", norm(dia(2, 2), n1, 2) - norm(dia(1, 1), n1, 1))
P = [(1, 0), (1, 2), (2, 1)]; assert P[0][1] == P[0][0] - 1 and P[2][1] == P[2][0] - 1 and all(P[i][1] == 3 - P[i][0] for i in (1, 2)); let("p-12v", "2012-utah-state-math-contest-senior-25", "B", max(-2 * x + 3 * y for x, y in P)); let("p-24s", "2024-smt-general-6", "256", norm([(8, 8), (-8, 8), (-8, -8), (8, -8)], lambda x, y: abs(x + y) + abs(x - y), 16)); assert all(abs(x + y) + abs(x - y) == 2 * max(abs(x), abs(y)) for x in R(-9, 10) for y in R(-9, 10))
V["p-pts"] = sum(1 for x in R(1, 20) for y in R(1, 20) if 2 * x + 3 * y < 18); w = max((b, p) for b in [Q(i, 4) for i in R(12)] for p in [Q(i, 4) for i in R(33)] if b + p >= 5 and 75 * b + 25 * p <= 200); let("p-09u", "2009-umd-hsmc-part-i-2", "A", F(str(w[1]))); P = sorted((3 * x + 7 * y, x, y) for x in R(9) for y in R(9) if x + y <= 6 and 2 * x + 5 * y <= 17); assert P[-1] == (24, 1, 3) and P[-2][0] < 24 and 3 * Q(13, 3) + 7 * Q(5, 3) == Q(74, 3); V["p-lp"] = P[-1][0]
let("p-09c", "2009-cayley-contest-11", "C", max(a + b for a in R(51) for b in R(51) if 3 * a + 5 * b <= 180)); let("p-23f", "2023-fermat-contest-7", "B", min(2 * j + 4 * a for j in R(20) for a in R(20) if 3 * j >= 17 and 5 * a >= 17)); let("p-18a", "2018-amc-12a-2", "C", max(14 * a + 11 * b + 2 * c for a in R(4) for b in R(5) for c in R(19) if 5 * a + 4 * b + c <= 18))
let("p-14a", "2014-arml-local-individual-1", "4", norm([(1, 0), (2, 2), (-1, 0), (-2, -2)], lambda x, y: 2 * abs(x - y) + abs(y), 2)); h = 500; let("p-25l", "2025-lehigh-math-contest-12", "750000", norm([(h, 0), (0, h), (-h, h), (-h, 0), (0, -h), (h, -h)], lambda x, y: abs(x) + abs(y) + abs(x + y), 1000))
# Review
P = list(itertools.combinations(R(1, 9), 4)); assert all(max((Q(a + b, c + d), Q(a + d, b + c), Q(b + c, a + d), Q(b + d, a + c), Q(c + d, a + b))) == Q(c + d, a + b) for a, b, c, d in P); let("r-96a", "1996-ahsme-5", "E", "(c+d)/(a+b)"); agree(lambda x: 1 <= abs(x - 2) <= 7, lambda x: -5 <= x <= 1 or 3 <= x <= 9); let("r-72a", "1972-ahsme-10", "D", None); let("r-15m", "2015-lehigh-math-contest-8", "36", math.prod(sols(lambda x: abs(x) * (abs(x) - 5) == -6)))
agree(lambda x: (1 - abs(x)) * (1 + x) > 0, lambda x: x < 1 and x != -1); let("r-76a", "1976-ahsme-7", "E", None)
def best(n): return max([n] + [k * best(n - k) for k in R(1, n)])
let("r-00u", "2000-umd-hsmc-part-i-17", "C", best(10)); P = {sg(a) + sg(b) + sg(c) + sg(a * b * c) for a, b, c in itertools.product((1, -1), repeat=3)}; assert P == {-4, 0, 4}; let("r-77a", "1977-ahsme-8", "B", None); assert all((-Q(b, a) < -Q(d, c)) == (Q(d, c) < Q(b, a)) for a, b, c, d in itertools.product(Z, repeat=4)); let("r-85a", "1985-ahsme-8", "E", "b'/a'<b/a")
assert 6 * 14 - 85 == -1 and 7 * 14 > -1; let("r-97b", "1997-ahsme-7", "D", 6); let("r-24a", "2024-amc-10b-5", "B", min(k for k in R(51) if 2500 - 2 * sum(R(99, 99 - 2 * k, -2)) < 0)); P = {4 + s * (3 + t) for s in (1, -1) for t in (1, -1)}; assert P == {8, 6, 0, 2}; let("r-20c", "2020-columbus-state-tournament-23", "D", sum(1 for v in P if v > 0)); let("r-09a", "2009-amc-10a-16", "D", sum({abs(2 * i + 3 * j + 4 * k) for i, j, k in itertools.product((1, -1), repeat=3)}))
let("r-01j", "2001-amc-8-21", "D", max(75 - a - b - 18 - d for a, b in itertools.combinations(R(1, 18), 2) for d in R(19, 40) if 75 - a - b - 18 - d > d)); let("r-63a", "1963-ahsme-19", "B", max(50 + 8 * k for k in R(200) if 10 * (49 + 7 * k) >= 9 * (50 + 8 * k))); let("r-10b", "2010-amc-12a-5", "C", min(n for n in R(51) if 50 + 10 * n + 4 * (50 - n) > 500)); P = sols(lambda x: abs(x - abs(2 * x + 1)) == 3); assert P == [-Q(4, 3), 2]; let("r-84a", "1984-ahsme-20", "C", len(P))
assert all(abs(x) + x == 0 for x in G if x <= 0) and abs(Q(1, 2)) + Q(1, 2) == 1; let("r-13l", "2013-lehigh-math-contest-10", "1+sqrt(5)", 1 + 2 * q(F(1, 4) + 1)); P = [(a, b, c, d, e) for a, b, d in itertools.product(R(1, 9), repeat=3) for c in [b + d] for e in [a + c - b] if e > 0 and b + d > a + d and c + e > b + e]; assert P and all(c > max(a, b, d, e) for a, b, c, d, e in P); let("r-24f", "2024-fermat-contest-17", "C", "c")
assert 3 > 0 and (-1) * (-1) * 1 > 0 * 0 * 2; let("r-75a", "1975-ahsme-3", "A", None); P = [e for e in R(57) for A in (e + 11, e - 11) for B in (A + 19, A - 19) for C in (B + 7, B - 7) for D in (C + 5, C - 5) if abs(D - e) == 4 and min(A, B, C, D) >= 0 and A + B + C + D + e == 56]; let("r-97c", "1997-ahsme-22", "E", only(set(P)))
# Challenge
P = [(a, b, c, d) for a, b, c, d in itertools.product(R(13), repeat=4) if b + d == a + c and a + b > c + d and d > b + c]; assert P and all(a > d > b > c for a, b, c, d in P); let("ch-87a", "1987-ahsme-17", "E", "Ann, Dick, Bill, Carol"); P = [Q(b, a) + Q(c, b) + Q(a, c) for a in R(1, 25) for b in R(a, 2 * a + 1) for c in R(b, 2 * a + 1)]; let("ch-19h", "2019-hmmt-november-general-5", "7/2", F(str(max(P))))
let("ch-71b", "1971-ahsme-27", "E", min(r for r in R(100) for b in R(60) if 3 * b <= r and 2 * b + b >= 55)); let("ch-25b", "2025-amc-10b-9", "C", sum(1 for x, y, z in itertools.product(R(-12, 13), repeat=3) if x + y + z >= 2 and -x + y + z <= 2 and x - y + z <= 2 and x + y - z <= 2)); assert 20 * F(95, 100) == 19; let("ch-88b", "1988-aime-4", "20", min(n for n in R(1, 60) if n > 19))
def f(x):
    for k in R(11): x = abs(x - k)
    return x
tri = lambda m: m * (m + 1) // 2; S = [sum(f(tri(m) + r) for r in R(m + 1)) for m in R(1, 10)]; assert S == [11, 15, 22, 25, 33, 35, 44, 45, 55] and f(55) == 0; let("ch-24h", "2024-hmmt-november-general-8", "285", sum(map(f, R(1, 56))))
def good(X): return all(X[i] + 1 / X[(i + 1) % len(X)] < 0 for i in R(len(X)))
def con(n): X = [w for j in R(1, n // 2) for w in (-Q(1, j), j + Q(1, 2))] + [-Q(1, n // 2), Q(-1)]; return X
X = con(2022); assert len(X) == 2022 and good(X); W = [Q(s * a, 4) for a in (1, 2, 3, 4, 5, 6, 8) for s in (1, -1)]
for n in (4, 6): assert max(sum(v > 0 for v in X) for X in itertools.product(W if n == 4 else W[::3], repeat=n) if good(X)) <= n // 2 - 1
assert good(con(4)); let("ch-22h", "2022-hmmt-february-algebra-and-number-theory-3", "1010", sum(v > 0 for v in X))
finish("algebra-1/A1.8", V, L)
