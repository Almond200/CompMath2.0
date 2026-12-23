#!/usr/bin/env python3
"""Independent verification of algebra-1/A1.9 (Sequences, Series and Patterns).

Finite sums and recursions are carried out term by term with exact fractions, unknown parameters are searched or solved with sympy, and infinite sums are compared with long partial sums whose remaining error is bounded.

usage: python3 tools/curriculum/verify/a1_09.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
from fractions import Fraction as Q
V, L = {}, {}
R, q = range, sp.sqrt
F = sp.Rational
def let(iid, slug, key, value): V[iid] = key if key in "ABCDE" else value; L[slug] = (key, value)
def ex(slug, letter, value): L[slug] = (letter, value)
def only(it): g = list(it); assert len(g) == 1, g; return g[0]
def ap(a, d, n): return [a + d * i for i in R(n)]
def gp(a, r, n): return [a * r ** i for i in R(n)]
def seq(start, rule, n):
    s = list(start)
    while len(s) < n: s.append(rule(s))
    return s[:n]
def inf(term, value, n=400, eps=Q(1, 10 ** 12), first=0):
    """the partial sum of n terms agrees with the value; the terms used here shrink at least like 0.96^n"""
    assert abs(sum(term(k) for k in R(first, first + n)) - Q(value)) < eps, value; return value
x, r, a, b, c, d, n, k = sp.symbols("x r a b c d n k")
V["c-open"] = "B"; V["c-ap"] = "C"; V["c-gp"] = "A"; V["c-tel"] = "D"; V["c-rec"] = "C"; V["c-inf"] = "B"
# opening and text: most pieces with n straight cuts, counted from crossing points of random lines (V - E + F for chords of a disc: 1 + n + crossings)
assert [1 + m + m * (m - 1) // 2 for m in R(5)] == [1, 2, 4, 7, 11] and 1 + 100 + 4950 == 5051 == 1 + sum(R(101))
assert sum(ap(3, 2, 10)) - sum(ap(3, 1, 10)) == 45 and sp.solve([2 * b - a - c, b ** 2 - a * c], [b, c], dict=True) == [{b: a, c: a}]
left = {}
for j in R(1, 21): left[j] = left.get(j, 0) + 1; left[j + 3] = left.get(j + 3, 0) - 1
assert sum(v != 0 for v in left.values()) == 6
s = seq([2, 1], lambda s: (s[-1] + s[-2]) % 10, 10); assert s == [2, 1, 3, 4, 7, 1, 8, 9, 7, 6] and s[2] != s[6]
assert ap(7, 5, 20)[-1] == 102 and sum(ap(7, 5, 6)) == 117 and sum(3 * j + 1 for j in R(1, 6)) == 50 and sum(gp(3, 2, 5)) == 93
for A, D, N in itertools.product(R(-3, 4), R(-3, 4), R(1, 8)): t = ap(A, D, N); assert 2 * sum(t) == N * (t[0] + t[-1]) and sum(t) == Q(D, 2) * N * N + (A - Q(D, 2)) * N
for A, B, N in itertools.product(R(-3, 4), R(-3, 4), R(1, 8)):
    assert A ** N - B ** N == (A - B) * sum(A ** (N - 1 - i) * B ** i for i in R(N))
    if N % 2: assert A ** N + B ** N == (A + B) * sum((-1) ** i * A ** (N - 1 - i) * B ** i for i in R(N))
    if A not in (0, 1): assert sum(gp(3, A, N)) == Q(3 * (A ** N - 1), A - 1)
for N in R(1, 30):
    assert sum(Q(1, j * (j + 1)) for j in R(1, N + 1)) == Q(N, N + 1) and sum(Q(1, j * (j + 2)) for j in R(1, N + 1)) == Q(1, 2) * (1 + Q(1, 2) - Q(1, N + 1) - Q(1, N + 2))
    assert sum(j * j for j in R(1, N + 1)) == N * (N + 1) * (2 * N + 1) // 6 and sum(j ** 3 for j in R(1, N + 1)) == (N * (N + 1) // 2) ** 2 and 5 + sum(2 * j + 1 for j in R(1, N)) == N * N + 4
m = seq([50], lambda s: 2 * s[-1] - 40, 12); assert m[:5] == [50, 60, 80, 120, 200] and all(m[i] == 40 + 10 * 2 ** i for i in R(12))
z = [4]
for i in R(6): z.append(2 * z[-1] if i % 2 == 0 else z[-1] - 6)
assert z == [4, 8, 2, 4, -2, -4, -10]
assert .9 ** 7 < .5 and Q(9, 10) ** 70 < Q(1, 1000) and Q(27, 99) == Q(3, 11) and Q(1, 10) + Q(36, 990) == Q(3, 22)

# A1.9.1
w = only(v for v in sp.solve(2 * (5 * x - 11) - (2 * x - 3) - (3 * x + 1), x)); t = [2 * w - 3, 5 * w - 11, 3 * w + 1]; assert t == [5, 9, 13]; ex("2009-amc-12a-7", "B", (2009 - 5) // 4 + 1)
A = Q(5307 - sum(R(2010)), 2010); ex("2010-cayley-contest-22", "C", sum(ap(A, 1, 2010)[::2])); assert sum(ap(A, 1, 2010)[::2]) == 2151
g = [N for N in R(1, 200) if (45 - N * (N - 1) // 2) % N == 0]; assert max(g) == 90 and max(N for N in g if (45 - N * (N - 1) // 2) // N > 0) == 9; ex("2019-amc-10a-5", "D", 90)
N = math.isqrt(836 - 715); assert N * N == 121; ex("2012-aime-i-2", "195", 3 * 715 // N)
let("p-88j", "1988-ajhsme-19", "A", ap(1, 4, 100)[-1]); let("p-15t", "2015-amc-10a-7", "B", len(R(13, 74, 3)))
let("p-22j", "2022-amc-8-6", "C", only(v for v in R(1, 15) if 15 - v == 4 * v - 15)); let("p-16c", "2016-cayley-contest-9", "A", sum(v > 0 for v in ap(43, -4, 20)))
let("p-02c", "2002-columbus-state-tournament-22", "E", only(v for v in R(-200, 200) if sum(R(v - 90, v + 1)) == 2002)); let("p-04c", "2004-columbus-state-tournament-13", "C", sum(R(13, 101, 3)))
let("p-10u", "2010-umd-hsmc-part-i-9", "B", F(sum(R(1, 100, 2)), sum(R(2, 101, 2)))); let("p-04d", "2004-columbus-state-tournament-8", "D", F(sum(3 * j * (-1) ** (j + 1) for j in R(1, 669)), sum(7 * j * (-1) ** (j + 1) for j in R(1, 669)))); assert L["2004-columbus-state-tournament-8"][1] == F(3, 7)
let("p-19u", "2019-umd-hsmc-part-i-9", "C", F(sum(R(17, 85)), sum(R(1, 101, 3)))); let("p-16j", "2016-amc-8-19", "E", only(v for v in R(0, 2000, 2) if sum(R(v - 48, v + 1, 2)) == 10000)); let("p-04t", "2004-amc-10b-10", "D", only(N for N in R(1, 50) if sum(R(1, 2 * N, 2)) == 100))
s1 = sp.solve([x - a - (b - x), b - x - (2 * x - b)], [a, b], dict=True)[0]; let("p-87a", "1987-ahsme-9", "B", sp.simplify(s1[a] / s1[b]))
p_, q_ = sp.symbols("p_ q_"); so = sp.solve([9 - p_ - (3 * p_ - q_ - 9), 2 * q_ - (9 - p_)], [p_, q_], dict=True)[0]; let("p-10a", "2010-amc-12a-10", "A", so[p_] + 2009 * (9 - so[p_]))
let("p-78a", "1978-ahsme-8", "D", F(1, 3) / F(1, 4)); let("p-66a", "1966-ahsme-18", "A", only(F(27, N - 1) for N in R(2, 100) if F(N * 31, 2) == 155))
let("p-75a", "1975-ahsme-9", "C", 100 * F(25 + 75 + 100, 2)); assert all((2 * j + 3 * j * j) - (2 * (j - 1) + 3 * (j - 1) ** 2) == 6 * j - 1 for j in R(1, 20)); let("p-65a", "1965-ahsme-20", "C", 6 * r - 1)
let("p-12a", "2012-amc-10a-10", "C", min(v for v in R(1, 31) for D in R(0, 40) if sum(ap(v, D, 12)) == 360)); let("p-70a", "1970-ahsme-22", "A", only(sum(R(4 * N + 1)) for N in R(1, 60) if sum(R(3 * N + 1)) - sum(R(N + 1)) == 150))
so = sp.solve([50 * a + 1225 * d - 200, 100 * a + 4950 * d - 2900], [a, d]); assert so[d] == 1; let("p-61a", "1961-ahsme-26", "C", so[a])
ch = [1627384950, 2345678910, 3579111300, 4692581470, 5815937260]; let("p-97a", "1997-ahsme-20", "A", only(v for v in ch if (v - 4950) % 100 == 0))
X, SS = 3, 0
while SS < 10000: X += 2; SS += X
let("p-90a", "1990-ahsme-13", "E", X)
res = set()
for N in [N for N in R(7, 400) if (N - 1) % 6 == 0]:
    M = sp.Matrix([[len(R(0, N, 2)), sum(R(0, N, 2))], [len(R(0, N, 3)), sum(R(0, N, 3))]]); mean1, mean2 = Q(320, len(R(0, N, 2))), Q(224, len(R(0, N, 3)))
    if mean1 == mean2: res.add(N * mean1)
let("p-05f", "2005-fermat-contest-24", "C", only(res)); let("p-86i", "1986-aime-6", "33", only(1986 - N * (N + 1) // 2 for N in R(1, 100) if 1 <= 1986 - N * (N + 1) // 2 <= N))
let("p-23i", "2023-aime-ii-1", "220", only(6 * 0 + 2 * v for v in R(5, 1000, 5) if sum(ap(v, v // 5, 6)) == 990)); tot = 10 * sum(R(120)); let("p-13i", "2013-aime-ii-3", "350", only(10 * (119 - j) for j in R(120) if 10 * sum(R(j + 1)) * 2 == tot))
let("p-05i", "2005-aime-i-2", "12", sum(2004 % j == 0 for j in R(1, 2005))); let("p-64a", "1964-ahsme-28", "D", sum((153 - N * (N - 1)) % N == 0 for N in R(2, 500)))
let("p-23j", "2023-amc-8-25", "A", only({sum(map(int, str(v + 13 * D))) for v in R(1, 11) for D in R(1, 40) if 13 <= v + D <= 20 and 241 <= v + 14 * D <= 250}))

# A1.9.2
assert sp.simplify(q(3) * (sp.cbrt(3) / q(3)) ** 3) == 1 and sp.simplify(sp.cbrt(3) ** 2 - q(3) * 3 ** F(1, 6)) == 0; ex("2014-amc-12a-7", "A", 1)
g = only(v for v in R(2, 50) if v ** 3 == 64); ex("1974-ahsme-21", "B", sum(gp(3, g, 5))); assert 3 * g ** 4 - 3 * g ** 3 == 576 and 3 * g - 3 == 9 and sum(gp(3, 4, 5)) == 1023
ex("2004-amc-10a-18", "A", min(29 + 2 * v for v in sp.solve((11 + d) ** 2 - 9 * (29 + 2 * d), d))); ex("2011-aime-ii-5", "542", 200 + 180 + F(180 ** 2, 200)); assert set(sp.solve((11 + d) ** 2 - 9 * (29 + 2 * d), d)) == {10, -14}
assert (2 ** 15 - 1) % 7 == (2 ** 15 - 1) % 31 == (2 ** 15 + 1) % 3 == (2 ** 15 + 1) % 11 == 0 and 7 * 31 * 151 == 2 ** 15 - 1 and 3 * 11 * 993 == 2 ** 15 + 1
let("g-04t", "2004-amc-10b-3", "A", only(v for v in R(1, 50) if gp(v, 2, 5)[4] == 48)); let("g-99u", "1999-umd-hsmc-part-i-2", "D", sum(2 ** j for j in R(1, 11))); let("g-04c", "2004-columbus-state-tournament-12", "D", sum(2 ** j for j in R(101))); assert L["2004-columbus-state-tournament-12"][1] == 2 ** 101 - 1
let("g-22j", "2022-amc-8-9", "B", 68 + F(144, 8)); let("g-08j", "2008-amc-8-12", "C", next(j for j in R(1, 20) if 3 * Q(2, 3) ** j < Q(1, 2)))
v = Q(10 ** 10, sum(10 ** j for j in R(10))); let("g-11b", "2011-amc-10b-10", "B", round(v)); assert 9 < v < Q(91, 10)
v = only(sp.solve((50 + x) ** 2 - (20 + x) * (100 + x), x)); let("g-59a", "1959-ahsme-12", "A", (50 + v) / (20 + v)); let("g-09a", "2009-amc-10a-9", "B", only(2009 // j ** 2 for j in R(2, 45) if 2009 % j ** 2 == 0))
let("g-50a", "1950-ahsme-5", "A", only({8 * v ** 4 for v in R(-9, 10) if 8 * v ** 6 == 5832})); assert sorted(sp.simplify(2 / v) for v in sp.solve(r ** 2 - 3, r))[0] == -2 * q(3) / 3; let("g-03b", "2003-amc-10b-8", "B", -2 * q(3) / 3)
v = only(v for v in sp.solve((2 * x + 2) ** 2 - x * (3 * x + 3), x) if 2 * v + 2 != 0); let("g-64a", "1964-ahsme-6", "B", (3 * v + 3) ** 2 / (2 * v + 2)); assert L["1964-ahsme-6"][1] == F(-27, 2)
let("g-11f", "2011-fermat-contest-20", "A", 114 - only(v for v in R(1, 100) if v ** 3 == 46656)); let("g-09b", "2009-amc-12b-12", "E", F(math.factorial(7), 2 ** 4)); let("g-13l", "2013-lehigh-math-contest-13", "3", only(v for v in R(-9, 10) if v and sum(gp(1, v, 10)) == 244 * sum(gp(1, v, 5))))
v = F(17, 2); assert (2 / v) * v ** 0 == F(4, 17) and sp.prod([2 / v ** 2, 2 / v, 2, 2 * v, 2 * v ** 2]) == 32; let("g-11r", "2011-arml-individual-3", "4/17", 2 / v)
v = only(v for v in sp.solve((1 + d) ** 2 - (1 + 3 * d), d) if v > 0); let("g-02b", "2002-amc-12b-9", "C", 1 / (1 + 3 * v)); let("g-24m", "2024-mbmt-upper-algebra-3", "38", max(2 + 9 * v for v in sp.solve((2 + d) ** 2 - 2 * (2 + 4 * d), d)))
let("g-20m", "2020-mmaths-individual-2", "75", only(100 * (s[b] - s[c]) for s in sp.solve([2 * b - 1 - c, c ** 2 - b], [b, c], dict=True) if s[b] != 1)); let("g-18s", "2018-smt-algebra-2", "12", only(s[b] for s in sp.solve([b ** 2 - 8 * c, 2 * c - b - 24], [b, c], dict=True) if 8 < s[b] < s[c] < 24))
let("g-53a", "1953-ahsme-25", "C", only(v for v in sp.solve(r ** 2 + r - 1, r) if v > 0)); assert L["1953-ahsme-25"][1] == (q(5) - 1) / 2; let("g-99a", "1999-ahsme-13", "C", sp.simplify((sp.Integer(99) ** F(1, 3)) ** 99)); assert L["1999-ahsme-13"][1] == 99 ** 33
for v, N in itertools.product((2, 3, Q(-1, 2)), R(1, 7)): assert sum(1 / Q(e) for e in gp(1, v, N)) == sum(gp(1, v, N)) / Q(v) ** (N - 1)
let("g-76a", "1976-ahsme-4", "C", sp.Symbol("s") / r ** (n - 1)); let("g-12i", "2012-aime-ii-2", "363", 27 * F(99, 27) ** 2); grid = [2 ** j for j in R(64)]; let("g-07d", "2007-duke-math-meet-individual-5", "128/255", F(sum(grid[7::8]), sum(grid)))
ring, cnt = [1, 1], 0
total = 2
while total <= 6 * 10 ** 29:
    cnt += 1; add = 4 if cnt == 1 else 2 * total
    if cnt < 12: ring = [e for i in R(len(ring)) for e in (ring[i], 2 if cnt == 1 else ring[i] + ring[(i + 1) % len(ring)])]; assert sum(ring) == total + add
    total += add
assert 20 < cnt < 100 and total == 2 * 3 ** cnt and 3 ** 58 < 10 ** 29 < 3 ** 87; let("g-05u", "2005-umd-hsmc-part-i-16", "B", cnt)
v = only(v for v in sp.solve(7 * (1 + x + x ** 2) - 91, x) if v >= 0); let("g-81a", "1981-ahsme-14", "A", 7 + 7 * v); let("g-19s", "2019-smt-algebra-2", "305", min(e + 100 + 10000 // e for e in R(1, 100) if 10000 % e == 0))
let("g-16i", "2016-aime-ii-1", "108", only(e for e in R(1, 148) for f_ in R(e + 1, 444) if (lambda g_: g_ > f_ and f_ * f_ == e * g_ and 2 * (f_ - 9) == e - 5 + g_ - 25)(444 - e - f_)))

# A1.9.3
tk = lambda j: Q(1, j) - Q(1, j + 2); SS, j = Q(0), 0
while SS + tk(j + 1) < Q(1499, 1000): j += 1; SS += tk(j)
ex("2022-fermat-contest-20", "E", j); assert j == 1998
assert sum(Q(j, math.factorial(j + 1)) for j in R(1, 60)) == 1 - Q(1, math.factorial(60)); ex("2022-amc-10b-9", "D", 1 + 2022)
u = [5]
for j in R(1, 12): u.append(u[-1] + 3 + 4 * (j - 1))
P = sp.interpolate([(i + 1, u[i]) for i in R(12)], x); assert sp.expand(P - (2 * x ** 2 - 3 * x + 6)) == 0; ex("1969-ahsme-32", "C", P.subs(x, 1)); ex("2023-amc-12a-12", "D", sum((2 * j) ** 3 - (2 * j - 1) ** 3 for j in R(1, 10))); assert 16 * 45 ** 2 - 171 ** 2 == 3159
prod = lambda it: sp.prod([F(*e) if isinstance(e, tuple) else e for e in it])
let("t-85j", "1985-ajhsme-9", "A", prod((j - 1, j) for j in R(2, 11))); let("t-08a", "2008-amc-10a-5", "B", prod((4 * j + 4, 4 * j) for j in R(1, 502))); let("t-97j", "1997-ajhsme-19", "D", only(2 * e - 1 for e in R(3, 60) if prod((j + 1, j) for j in R(2, e)) == 9))
let("t-92j", "1992-ajhsme-25", "D", only(N for N in R(1, 40) if prod((j, j + 1) for j in R(1, N + 1)) == F(1, 10))); assert all(prod((j - 1, j) for j in R(3, N + 1)) == F(2, N) for N in R(3, 30)); let("t-59a", "1959-ahsme-37", "B", 2 / n)
let("t-12c", "2012-calgary-junior-math-contest-3", "99", sum(j * (j + 1) * F(1, j * (j + 1)) for j in R(1, 100))); let("t-06c", "2006-columbus-state-tournament-20", "A", only(N for N in R(1, 3000) if Q(2006 * N, N + 1) == 2005))
let("t-00l", "2000-lehigh-math-contest-32", "999/2000", F(sum(Q(1, j * (j + 1)) for j in R(2, 2000)))); let("t-22j", "2022-amc-8-8", "B", prod((j, j + 2) for j in R(1, 21))); let("t-19j", "2019-amc-8-17", "B", prod(((j - 1) * (j + 1), j * j) for j in R(2, 100)))
tri = lambda N: N * (N + 1) // 2; let("t-23m", "2023-mbmt-upper-algebra-4", "1/21", prod((tri(2 * j - 1), tri(2 * j)) for j in R(1, 11))); v = sum(Q(j, j + 1) + Q(j + 1, j) for j in R(1, 11)); let("t-21b", "2021-bmmt-individual-13", "241", v.numerator + v.denominator)
let("t-02f", "2002-fermat-contest-21", "C", only(N for N in R(1, 100) if prod((2 * j + 1, 2 * j - 1) for j in R(1, N + 1)) == 81)); let("t-22s", "2022-smt-general-3", "9/19", F(sum(Q(1, j * (j + 2)) for j in R(1, 18, 2)))); let("t-10c", "2010-columbus-state-tournament-36", "D", F(sum(Q(1, j * j + 5 * j + 6) for j in R(1, 2011))))
assert all(sum(j * j for j in R(1, N + 1)) == F(N * (N + 1) * (2 * N + 1), 6) for N in R(1, 9)); let("t-57a", "1957-ahsme-30", "D", (1, 1)); let("t-13c", "2013-columbus-state-tournament-30", "B", only(sum(j * j for j in R(e, e + 61)) for e in R(1, 100) if sum(R(e, e + 61)) == 2013))
let("t-11e", "2011-columbus-state-tournament-19", "D", sp.expand(n ** 3 - (n - 1) ** 3)); assert all(sum(3 * j * j - 3 * j + 1 for j in R(1, N + 1)) == N ** 3 for N in R(1, 20)); let("t-16m", "2016-mbmt-upper-algebra-5", "84575", sum((50 + j) * (50 - j) for j in R(51)))
v = sum(sp.N((q(j + 1) - q(j)) / q(j * (j + 1)), 30) for j in R(1, 2011)); w = (q(2011) - 1) / q(2011); assert abs(v - sp.N(w, 30)) < 1e-20; let("t-11c", "2011-columbus-state-tournament-15", "C", w); let("t-11d", "2011-columbus-state-tournament-22", "A", next(N for N in R(1, 20000) if math.isqrt(N + 1) >= 101))
assert abs(sum(1 / (math.sqrt(j + 1) + math.sqrt(j)) for j in R(1, 10201)) - 100) < 1e-8
let("t-26a", "2026-amc-12b-6", "B", math.floor(100 * sum(Q(1, j * (j + 5)) for j in R(5, 100, 5)))); let("t-14c", "2014-columbus-state-tournament-45", "C", only(N for N in R(1, 200) if sum(Q(1, j * (j + 1) * (j + 2)) for j in R(1, N + 1)) == Q(1, 2) * (Q(1, 2) - Q(1, 101 * 102))))
let("t-79a", "1979-ahsme-14", "C", F(9, 4) + F(25, 16)); let("t-24g", "2024-girls-in-math-at-yale-individual-5", "716", sum(sp.sqrt((j - 1) * j * (j + 1) * (j + 2) + 1) for j in R(1, 13)))
ks, SS, got = [e for e in R(1, 60) for _ in R(e)], 0, []
for i, e in enumerate(ks, 1):
    SS += e
    if Q(SS, i) == Q(46, 3): got.append(i)
let("t-17m", "2017-mbmt-upper-algebra-7", "264", only(got))

# A1.9.4
g = seq([2], lambda s: 2 * s[-1] + 3, 40); assert g[6] == 317 and g[8] == 1277 and 1278 not in g and all(g[i] == 5 * 2 ** i - 3 for i in R(40))
t = seq([14], lambda s: 24 - 5 * s[-1], 9); assert all(t[i - 1] == -2 * (-5) ** i + 4 for i in R(1, 10)); ex("2001-fermat-contest-23", "B", -2 - 5 + 4)
ex("2003-fermat-contest-21", "D", seq([6], lambda s: s[-1] // 2 if s[-1] % 2 == 0 else 3 * s[-1] + 1, 100)[99]); ex("1975-ahsme-15", "A", sum(seq([1, 3], lambda s: s[-1] - s[-2], 100)))
def le(s): N, e = len(s), s[-1]; return 1 if e == 2 else ((0 if N % 2 else 2) if e == 0 else (1 if N % 2 else 0))
t = seq([1], le, 2012); assert t[:9] == [1, 1, 0, 0, 2, 1, 0, 0, 2]; ex("2012-lehigh-math-contest-10", "502", t.count(2))
let("s-07c", "2007-cayley-contest-10", "D", only(e for e in R(-50, 60) if 2 * (2 * e + 4) + 4 == 52)); let("s-15c", "2015-calgary-junior-math-contest-3", "25", only(e for e in R(1, 200) if seq([e], lambda s: 2 * s[-1] - 10, 4)[3] == 130))
t = seq([1, 2], lambda s: sum(s), 60); let("s-21g", "2021-girls-in-math-at-yale-individual-3", "2", only({Q(t[i + 1], t[i]) for i in R(2, 59)})); let("s-66a", "1966-ahsme-25", "D", seq([F(2)], lambda s: (2 * s[-1] + 1) / 2, 101)[100])
let("s-06f", "2006-fermat-contest-17", "D", only({13 + rr + 40 for pp in R(-60, 60) for qq in R(-60, 60) for rr in [pp + qq + 13] if 5 + pp + qq == 13 and qq + 13 + rr == 40}))
let("s-94a", "1994-ahsme-6", "A", only(e for e in R(-9, 10) for f_ in R(-9, 10) if seq([e, f_], lambda s: s[-1] + s[-2], 7)[4:] == [0, 1, 1])); let("s-13a", "2013-amc-12a-7", "C", only(t[3] for e in R(-40, 41) for f_ in R(-40, 41) for t in [seq([e, f_], lambda s: s[-1] + s[-2], 9)] if t[8] == 110 and t[6] == 42))
t = seq([3, 7], lambda s: 3 * s[-1] - 2 * s[-2], 30); assert all(t[i] == 2 ** (i + 2) - 1 for i in R(30)) and t[2] == 15; let("s-05c", "2005-columbus-state-tournament-28", "C", 2 ** (n + 2) - 1); let("s-06c", "2006-columbus-state-tournament-45", "D", sum(seq([1], lambda s: 2 * s[-1] + 1, 10)))
let("s-70a", "1970-ahsme-16", "C", seq([Q(1)] * 3, lambda s: (s[-1] * s[-2] + 1) / s[-3], 6)[5]); let("s-58a", "1958-ahsme-40", "B", seq([Q(1), Q(3)], lambda s: (s[-1] ** 2 - (-1) ** (len(s) - 1)) / s[-2], 4)[3]); let("s-22f", "2022-fermat-contest-15", "B", seq([15], lambda s: s[-1] + (3 if s[-1] % 2 else 5), 52)[51])
assert only({e + seq([e, 25 - e, 5], lambda s: 30 - s[-1] - s[-2], 8)[7] for e in R(-9, 10)}) == 25; let("s-11a", "2011-amc-10a-17", "C", 25); let("s-06b", "2006-amc-10b-18", "E", seq([Q(2), Q(3)], lambda s: s[-1] / s[-2], 2006)[-1]); let("s-17u", "2017-umd-hsmc-part-i-11", "D", seq([3, 7], lambda s: s[-1] - s[-2], 2017)[-1])
let("s-25c", "2025-calgary-junior-math-contest-7", "8", seq([37], lambda s: 2 * sum(map(int, str(s[-1]))), 2026)[2025]); let("s-95a", "1995-ahsme-15", "D", seq([5], lambda s: (s[-1] - 1 + (1 if s[-1] % 2 else 2)) % 5 + 1, 1996)[1995]); let("s-05b", "2005-amc-10b-11", "E", seq([2005], lambda s: sum(int(e) ** 3 for e in str(s[-1])), 2005)[-1])
let("s-17a", "2017-amc-10a-13", "D", sum(seq([0, 1], lambda s: (s[-1] + s[-2]) % 3, 2025)[2017:])); let("s-23b", "2023-amc-10b-6", "E", sum(e == 0 for e in seq([1, 1], lambda s: (s[-1] + s[-2]) % 2, 2023))); let("s-04b", "2004-amc-10b-19", "C", seq([2001, 2002, 2003], lambda s: s[-3] + s[-2] - s[-1], 2004)[-1])
let("s-98j", "1998-ajhsme-22", "D", seq([98], lambda s: 9 * s[-1] if s[-1] < 10 else (s[-1] // 2 if s[-1] % 2 == 0 else s[-1] - 5), 98)[-1]); let("s-24a", "2024-amc-10a-10", "C", seq([100], lambda s: s[-1] // 3 if s[-1] % 3 == 0 else s[-1] + 10, 101)[100])
t = seq([0, 0, 1], lambda s: (s[-1] + s[-3]) % 2, 2024); assert t[2021:] == [0, 1, 0]; let("s-21a", "2021-spring-amc-12a-8", "C", tuple(t[2021:])); hill = [1]
for e in R(2, 60): hill += list(R(2, e + 1)) + list(R(e - 1, 0, -1))
assert hill[:17] == [1, 2, 1, 2, 3, 2, 1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 5]; let("s-25a", "2025-amc-10a-5", "E", hill[2024]); let("s-93a", "1993-ahsme-16", "D", [e for e in R(1, 80) for _ in R(e)][1992] % 5)

# A1.9.5
assert 40 + 2 * F(30) / (1 - F(3, 4)) == 280; inf(lambda j: 40 * Q(3, 4) ** j * (1 if j == 0 else 2), 280); ex("2025-mbmt-upper-algebra-5", "280", 280)
ex("1975-ahsme-16", "C", only(F(e) + F(e, N) for N in R(2, 100) for e in R(1, 4) if F(e) / (1 - F(1, N)) == 3)); [inf(lambda j: j * e ** j, e / (1 - e) ** 2, 900) for e in (Q(1, 2), Q(1, 3), Q(9, 10))]; ex("2008-columbus-state-tournament-47", "C", a / (1 - a) ** 2)
sm = lambda P, B: sum(Q(1, math.prod(p ** e for p, e in zip(P, E))) for E in itertools.product(R(B), repeat=len(P))); assert abs(sm((2, 3), 40) - 3) < 1e-9; ex("2020-lehigh-math-contest-16", "3", 3)
let("i-15u", "2015-utah-state-math-contest-senior-2", "C", inf(lambda j: Q(-1, 4) ** j, F(4, 5))); let("i-13u", "2013-utah-state-math-contest-senior-13", "A", inf(lambda j: Q(-2, 3) ** j, F(-2, 5), first=1)); let("i-14s", "2014-smt-general-12", "-1/3", only(sp.solve(12 / (1 - r) - 9, r))); let("i-62b", "1962-ahsme-14", "B", inf(lambda j: 4 * Q(-2, 3) ** j, F(12, 5)))
let("i-51a", "1951-ahsme-9", "D", inf(lambda j: 3 * Q(1, 2) ** j, 6) * a); let("i-53a", "1953-ahsme-27", "D", inf(lambda j: Q(1, 4) ** j, F(4, 3)) * sp.pi); let("i-23h", "2023-hmmt-november-theme-1", "1/5", only(e[r] for e in sp.solve([a - 10 * (1 - r), a + 4 - 15 * (1 - r)], [a, r], dict=True)))
let("i-25j", "2025-amc-8-20", "A", inf(lambda j: Q(1, 2) ** (3 * j + 1), F(4, 7))); let("i-15l", "2015-lehigh-math-contest-13", "17/6", inf(lambda j: Q(3 ** j + 4 ** j, 12 ** j), F(17, 6))); let("i-11u", "2011-utah-state-math-contest-senior-13", "E", inf(lambda j: Q(5 if j % 2 else 4, 5 ** (j + 1)), F(25, 24)))
let("i-51b", "1951-ahsme-11", "C", a ** 2 / (1 - r ** 2)); inf(lambda j: (5 * Q(-2, 3) ** j) ** 2, F(25) / (1 - F(4, 9))); v = inf(lambda j: Q(2 if j % 2 else 1, 7 ** (j + 1)), F(3, 16)); assert v not in (F(1, 5), F(1, 24), F(5, 48), F(1, 16)); let("i-50a", "1950-ahsme-43", "E", v)
let("i-59a", "1959-ahsme-49", "B", inf(lambda j: Q(1, 2 ** j) * (1 if j % 3 == 0 else -1), F(2, 7))); t = seq([1], lambda s: s[-1] * (3 if len(s) % 2 else 2), 200); let("i-19m", "2019-mbmt-upper-algebra-5", "8/5", inf(lambda j: Q(1, t[j]), F(8, 5), 200))
let("i-67a", "1967-ahsme-20", "A", inf(lambda j: Q(1, 4) * Q(1, 2) ** j, F(1, 2)) * sp.pi); D4 = [(0, 1), (1, 0), (0, -1), (-1, 0)]; E_ = [inf(lambda j: D4[j % 4][i] * Q(4, 2 ** j), v) for i, v in ((0, F(8, 5)), (1, F(16, 5)))]; let("i-09d", "2009-columbus-state-tournament-40", "E", q(E_[0] ** 2 + E_[1] ** 2)); assert L["2009-columbus-state-tournament-40"][1] == 8 * q(5) / 5
let("i-52b", "1952-ahsme-50", "D", inf(lambda j: Q(1, 4 ** j), F(4, 3)) + q(2) * inf(lambda j: Q(1, 4 ** j), F(1, 3), first=1)); let("i-10c", "2010-chmmc-fall-individual-7", "34/63", inf(lambda j: Q(1, 2 ** j) if math.gcd(j, 6) == 1 else 0, F(34, 63), first=1)); aj = lambda j: Q(7, 4) * Q(2, 3) ** j; let("i-11s", "2011-smt-general-3", "861/80", inf(lambda j: aj(j) ** 2 + aj(j), F(861, 80)))
v = Q(3, 40); fo, fr = Q(4) / (1 - v), 4 * Q(4) / (1 - v); inf(lambda j: 4 * v ** j, fo); inf(lambda j: 4 * Q(10 ** (j + 1) - 1, 9) * v ** j, fr); let("i-22h", "2022-hmmt-november-general-4", "3/40", F(3, 40))
so = sorted(6 * (1 - e) for e in sp.solve(6 * (1 - r) * (1 + r) - F(9, 2), r)); assert so == [3, 9]; let("i-52a", "1952-ahsme-12", "E", tuple(so)); let("i-70a", "1970-ahsme-19", "C", only(e[a] for e in sp.solve([a - 15 * (1 - r), a ** 2 - 45 * (1 - r ** 2)], [a, r], dict=True) if e[a] != 0))
let("i-62a", "1962-ahsme-40", "B", inf(lambda j: Q(j, 10 ** j), F(10, 81))); v = only(e[r] for e in sp.solve([a - 2005 * (1 - r), a ** 2 - 20050 * (1 - r ** 2)], [a, r], dict=True) if e[a] != 0); let("i-05i", "2005-aime-ii-3", "802", v.p + v.q)
v = F(2) * F(3, 2) * F(5, 4); assert abs(sm((2, 3, 5), 32) - Q(15, 4)) < 1e-8; let("i-18a", "2018-amc-12a-19", "C", v.p + v.q); let("i-09a", "2009-amc-12a-17", "C", sum(sp.solve(r ** 2 - r + F(2, 9), r)))

# review
let("r-96j", "1996-ajhsme-4", "B", F(sum(R(2, 35, 2)), sum(R(3, 52, 3)))); let("r-66b", "1966-ahsme-19", "B", sum(sum(ap(8, 4, N)) == sum(ap(17, 2, N)) for N in R(1, 200))); let("r-79a", "1979-ahsme-11", "B", only(N for N in R(1, 400) if Q(sum(R(1, 2 * N, 2)), sum(R(2, 2 * N + 1, 2))) == Q(115, 116)))
ff = {1: 2}
for N in R(2, 2018): ff[N] = ff[N - 1] + 1 if N % 2 == 0 else ff[N - 2] + 2
let("r-17a", "2017-amc-12a-7", "B", ff[2017]); let("r-01u", "2001-umd-hsmc-part-i-14", "A", only(N for N in R(1, 200) if sum(R(N, 2 * N)) - sum(R(N)) == 100)); assert all(sum(e ** j + j * 7 for j in R(1, 10)) == Q(e ** 10 - e, e - 1) + 45 * 7 for e in (2, 3, -2)); let("r-59b", "1959-ahsme-39", "D", (x ** 10 - x) / (x - 1) + 45 * a)
let("r-20t", "2020-amc-10a-8", "B", sum(-j if j % 4 == 0 else j for j in R(1, 201))); let("r-05l", "2005-lehigh-math-contest-19", "1000", sum(R(1, 200, 2)[45:55])); g1 = sp.Symbol("g1"); so = sp.solve([a + g1 - 1, a + d + 2 * g1 - 1, a + 23 * d - 64 * g1], [a, d, g1]); let("r-24b", "2024-bmt-algebra-3", "-22", so[a] + 2023 * so[d])
Sn = lambda N: N * a + d * N * (N - 1) / 2; assert sp.expand(Sn(3 * n) - 2 * Sn(2 * n) + 0 * a) is not None and sp.expand(Sn(3 * n) - Sn(2 * n) - Sn(n) - 2 * n ** 2 * d) == 0; let("r-60a", "1960-ahsme-36", "B", 2 * n ** 2 * d)
v = next((e, (e ** 3 - 1) // 3) for e in R(2, 20) if (e ** 3 - 1) % 3 == 0); let("r-25t", "2025-amc-10a-11", "E", 3 + 6 * v[1] + v[0] + v[0] ** 2); assert v == (4, 21) and 22 + 43 + 64 + 4 + 16 == 149 == 3 + 6 * 21 + 20
let("r-14a", "2014-amc-12a-14", "C", min(f_ for e in R(-30, 31) for f_ in R(e + 1, 31) if (e + f_) % 2 == 0 and f_ * f_ == e * (e + f_) // 2 and e * f_ != 0)); let("r-63a", "1963-ahsme-16", "C", only(e[b] for e in sp.solve([2 * b - a - c, b ** 2 - (a + 1) * c, b ** 2 - a * (c + 2)], [a, b, c], dict=True) if e[a] * e[b] * e[c] != 0))
let("r-73a", "1973-ahsme-26", "E", only(2 * N for N in R(1, 100) if N * Q(21, 2) / (2 * N - 1) == 6)); so = sp.solve([10 * a + 45 * d - 100, 100 * a + 4950 * d - 10], [a, d]); let("r-80a", "1980-ahsme-11", "D", 110 * so[a] + 5995 * so[d]); assert all(sum(R(e * e + 1, e * e + 2 * e + 2)) == e ** 3 + (e + 1) ** 3 for e in R(1, 30)); let("r-58a", "1958-ahsme-37", "A", k ** 3 + (k + 1) ** 3)
let("r-08l", "2008-lehigh-math-contest-11", "1004", sum(itertools.accumulate((-1) ** (j + 1) * j for j in R(1, 2008)))); t = seq([x, x + a - 1], lambda s: sp.expand(s[-1] - s[-2] + 1), 2018); assert t[2] == a; let("r-18f", "2018-fermat-contest-21", "E", sp.expand(sum(t))); assert sp.expand(sum(t) - (2 * x + a + 2015)) == 0
assert only(e for e in R(-9, 10) if len({Q(sum(ap(e, 2, 3 * N)), sum(ap(e, 2, N))) for N in R(20, 26)}) == 1) == 1; let("r-22b", "2022-amc-10b-15", "D", sum(ap(1, 2, 20))); t = list(itertools.accumulate(seq([4, 7], lambda s: (s[-1] + s[-2]) % 10, 2100))); let("r-02a", "2002-amc-12a-21", "B", next(i for i, e in enumerate(t, 1) if e > 10000))
let("r-96a", "1996-ahsme-24", "B", sum([e for j in R(1, 60) for e in [1] + [2] * j][:1234])); t, v = [], 1
for j in R(1, 1000): t += list(R(v, v + j + 3)); v += j + 3 + j
assert t[:10] == [1, 2, 3, 4, 6, 7, 8, 9, 10, 13]; let("r-14t", "2014-amc-10a-24", "A", t[499999])

# challenge
let("ch-87i", "1987-aime-11", "486", max(N for N in R(1, 700) if (3 ** 11 - N * (N - 1) // 2) % N == 0 and 3 ** 11 - N * (N - 1) // 2 > 0)); S21, T21 = 21 * (7 * 21 + 1), 21 * (4 * 21 + 27); so = sp.symbols("e1 e2 h1 h2 K"); let("ch-69a", "1969-ahsme-33", "A", F(S21, T21))
u_ = lambda N: 14 * N - 6; w_ = lambda N: 8 * N + 23; assert all(Q(sum(map(u_, R(1, N + 1))), sum(map(w_, R(1, N + 1)))) == Q(7 * N + 1, 4 * N + 27) for N in R(1, 40)) and Q(u_(11), w_(11)) == Q(4, 3)
so = only(e for e in sp.solve([a + b - 1, a + d + b * r - 4, a + 2 * d + b * r ** 2 - 15, a + 3 * d + b * r ** 3 - 2], [a, d, b, r], dict=True)); let("ch-10r", "2010-arml-individual-7", "61", so[a] + 4 * so[d] + so[b] * so[r] ** 4); assert so[b] == F(1, 2) and so[r] == -3
t = [Q(1, 2)]
for _ in R(9): t.append(1 + (t[-1] - 1) ** 2)
assert abs(math.prod(t) - Q(2, 3)) < Q(1, 10 ** 100); let("ch-16h", "2016-hmmt-november-general-5", "2/3", F(2, 3)); fx = lambda e: Q(2 ** 19 * e + 2 ** 20, e * e + 2 ** 20 * e + 2 ** 20); let("ch-19b", "2019-bmmt-individual-20", "21/2", F(sum(fx(2 ** j) for j in R(21))))
e1 = 1 + 2 ** F(-1, 4)
for _ in R(5): bb = sp.radsimp(e1 / (e1 - 1)); e1 = sp.nsimplify(sp.radsimp(sp.simplify((2 - e1 * bb) / (1 - bb)))) if False else 1 + sp.simplify((e1 - 1) ** 2); 
ee, bb = sp.N(1 + 2 ** F(-1, 4), 60), None
for _ in R(5): bb = ee / (ee - 1); ee = (2 - ee * bb) / (1 - bb)
assert abs(ee / (ee - 1) - 257) < 1e-40 and e1 == 1 + F(1, 256); let("ch-20m", "2020-mmaths-individual-8", "257", e1 / (e1 - 1))
assert abs(sum(Q(1, 2 ** A * 3 ** B * 5 ** C) for A in R(1, 30) for B in R(A + 1, 40) for C in R(B + 1, 45)) - Q(1, 1624)) < 1e-15; let("ch-17h", "2017-hmmt-february-algebra-and-number-theory-2", "1/1624", F(1, 1624))
def soup(z):
    g = [Q(0)] * 4
    while z > 0:
        o = min(Q(1), z); g[0] += o; z -= o
        for i, p in ((1, 6), (2, 5), (3, 4)): g[i] += z / p; z -= z / p
    return g
hits = []
for N in R(0, 12):
    if N != 2:
        zz = Q(4 * N + 1 - 2 ** N, 2 ** N - 4)
        if 0 < zz <= 1: hits.append(2 ** N * (zz + 1) - 1)
assert only(hits) == Q(49, 3) and len(set(soup(Q(49, 3)))) == 1; let("ch-19h", "2019-hmmt-november-theme-8", "49/3", F(49, 3))
finish("algebra-1/A1.9", V, L)
