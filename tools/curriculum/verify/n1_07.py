#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.7 (Modular Arithmetic and Linear Congruences).

Values come from direct search, full iteration of the sequences or Python's exact powers, not from the chapter's
periods; volume1.py compares them with the printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_07.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.7")
F = math.factorial; csv = lambda L: ",".join(map(str, L)); gcd = math.gcd
first = lambda it, i=0: next(itertools.islice(it, i, None)); C = itertools.count
def seq(start, rule, n):
    s = list(start)
    while len(s) < n: s.append(rule(s))
    return s
def tower(a, e, m): return pow(a, e, m)

# opening, N1.7.1
assert (2**1000 - 1) % 7 == 1 and len(str(2**999)) == 301; let("c-open", "D"); assert (2 + 30) % 7 == 4
let("c-cong", "B"); assert [(-17 - 2) % 5, (-17 - 3) % 5, (17 + 2) % 5, (17 - 3) % 5] == [1, 0, 4, 4]; assert 1234 * 5678 % 11 == 4 and 99**101 % 100 == 99
p = 1
for k in R(1, 1000): p = p * (10**k - 1) % 1000
ex("ex-10i", p); ex("ex-00a", only({t[4] for t in itertools.permutations((71, 76, 80, 82, 91)) if all(sum(t[:i]) % i == 0 for i in R(1, 6))}))
ex("ex-03a", sum((n // 100 + n % 100) % 11 == 0 for n in R(10000, 100000)))
let("a-12a", (4 + 3) % 6); let("a-10f", only({3 * k % 7 for k in R(3, 99, 7)})); let("a-14u", "B"); assert {x for r in (1, 2) for x in R(-20, 20) if (x - r) % 2 == 0} == set(R(-20, 20))
let("a-19m", sum(k * k for k in R(2017, 2022)) % 5); let("a-96a", 1492 * 1776 * 1812 * 1996 % 5); let("a-05c", "B"); A, B = {8 * t + 7 for t in R(-50, 50)}, {4 * t + 3 for t in R(-200, 200)}; assert A < B
let("a-11c", sum(n % 4 in (2, 3) for n in R(1, 2012))); let("a-64a", "D"); assert all((x + 2 * (x // y) * y) % y == x % y for x in R(1, 60) for y in R(1, 20))
let("a-15p", sum(10**k for k in R(101)) % 9); let("a-25a", only(n for n in R(15, 20) if (85 - n) % 4 == 0)); let("a-09j", sum(n % 4 for n in R(200, 230))); let("a-15c", (1006**2015 + 1007**2015 + 2016) % 2013)
let("a-24a", (7**2024 + 7**2025 + 7**2026) % 19); let("a-25h", "A"); assert [sum(e % 7 == r for e in R(2, 51, 2)) for r in R(7)] == [3, 4, 4, 3, 4, 3, 4]
let("a-23a", "C"); assert [sum((i + j) % 3 == r for i in R(20) for j in R(20)) for r in R(3)] == [133, 134, 133]
let("a-17u", ds(max(n for n in R(1, 1000) if 13511 % n == 13903 % n == 14589 % n)))
def left(bags, a, b): return {sum(bags) - sum(x) - sum(y) for x in itertools.combinations(bags, a) for y in itertools.combinations([z for z in bags if z not in x], b) if sum(y) == 2 * sum(x)}
let("a-10u", only(left((15, 16, 18, 19, 20, 31), 2, 3) | left((15, 16, 18, 19, 20, 31), 1, 4) & {15, 16, 18, 19, 20, 31})); let("a-85a", only(left((18, 19, 21, 23, 25, 34), 2, 3)))
let("a-23m", sum(x * (x + 1) * (x + 2) for x in R(1, 40)) % 40); let("a-07a", "D"); n = "lee's sis is a mississippi miss, chriss!".count("s"); assert n == 12 and n * (n + 1) // 2 % 26 == 0
let("a-67a", "A"); let("a-69a", "E")
for P in R(1, 400):
    for D, E in itertools.product(R(1, 9), repeat=2): q, r = divmod(P, D); assert P % (D * E) == r + q % E * D
assert all(P * Q_ % D == (P % D) * (Q_ % D) % D for P in R(1, 40) for Q_ in R(1, P) for D in R(1, 20))
let("a-18s", sum(x != y and (x + y) % 5 == 0 for x in R(1, 26) for y in R(1, 26))); let("a-23b", sum(n % 11 % 5 % 2 for n in R(1, 500)))
let("a-18c", sum((x[0] * x[1] + x[1] * x[2] + x[2] * x[3] + x[3] * x[0]) % 3 != 0 for x in itertools.permutations(R(1, 5)))); let("a-03c", sum(sum(c) % 3 == 0 for c in itertools.combinations(R(10), 4)))
T = 2020 * 2021 // 2; let("a-20c", only(M for M in R(2016, 2021) if (M + 2 * T) % 5 == 0 and 0 <= (M + 2 * T) // 5 <= T))
S = {2}
for n in R(2, 2022):
    if n in S: S |= {n + 5, 3 * n}
let("a-21c", max(n for n in R(1, 2022) if n not in S))
col = lambda a: a // 2 if a % 2 == 0 else 3 * a + 1
let("a-08a", sum(a < min(x := col(a), y := col(x), col(y)) for a in R(1, 2009)))
eq = lambda L: only(m for m in R(2, 1000) if len({v % m for v in L}) == 1 and L[0] % m); m, n = eq((702, 787, 855)), eq((412, 722, 815)); let("a-17a", m + n + 702 % m + 412 % n)

# N1.7.2
let("c-start", 8 and "A"); assert 2**30 % 28 == 8 and 2**100 % 24 == 16; ex("ex-09b", sum(3**k for k in R(2010)) % 8); ex("ex-14u", seq([1, 3], lambda s: (s[-1] + s[-2]) % 10, 2014)[2013])
let("b-06c", (2**2006 + 1) % 3); let("b-07c", 2**2007 % 7); let("b-99a", 1999**2000 % 5); let("b-08c", 5**2008 % 100); let("b-03c", seq([2, 2], lambda s: (s[-1] + s[-2]) % 7, 2003)[2002]); let("b-13c", 2012**2013 % 7)
a, n = 1, 1
while a % 20: n += 1; a = 81 * a + n
let("b-25b", n); let("b-o1", 2**50 % 40); let("b-18c", 2017**2018 % 13); let("b-06u", (2**1001 - 1) % 7)
let("b-23u", seq([0], lambda s: s[-1] + (1 if s[-1] % 3 == 0 else 4), 101)[100])
let("b-10c", "A"); assert (7**8045 - 7**8044 + 7**8043 - 7**8042) % 100 == 0; let("b-17c", (3**2017 - 3**2016 + 3**2015 - 3**2014) % 100)
let("b-13s", seq([1, 1, 1], lambda s: s[-1] + 3 * s[-2] + s[-3], 2014)[2013] % 7); let("b-20s", seq([1, 1, 2], lambda s: s[-1] + 22 * s[-2] + 2020 * s[-3], 2021)[2020] % 10)
let("b-22c", (4**127 + 5**129 + 7**131) % 100); let("b-16b", (2015**2016 - 2017) // 10 % 10); let("b-20t", sum(b**e for b in (2, 5, 10) for e in (10, 11)) % 13); let("b-16l", tower(17, 17**17, 7))
let("b-03l", sum(x * x for x in seq([20, 3], lambda s: s[-1] + s[-2], 2003)) % 8)
def ways(n, k): return int(n % 8 == 0) if k == 0 else ways(n * n, k - 1) + ways(n + 1 if n % 8 == 0 else 4 * n, k - 1)
let("b-14c", ways(8, 4)); let("b-11a", 7**2011 // 10 % 10)
seen, k = set(), 0
while len(seen) < 8: k += 1; seen.add(k * (k + 1) // 2 % 8)
let("b-98a", k * (k + 1) // 2); let("b-14d", math.prod(pow(3, 2**i, 100) + 1 for i in R(21)) % 100)
let("b-20p", sum(tower(9, 2020**k, 100) for k in R(1, 2021)) % 100); let("b-18a", 2018**2018 % 6); assert all((a**3 - a) % 6 == 0 for a in R(50)); let("b-11b", 2011**2011 // 100 % 10); let("b-16m", sum(k for k in R(120) if (10**100 + 1) % (10**k + 1) == 0))

# N1.7.3
assert [x for x in R(12) if 5 * x % 12 == 3] == [3] and not [x for x in R(12) if 6 * x % 12 == 3] and [x for x in R(15) if 6 * x % 15 == 9] == [4, 9, 14]; let("c-lin", "C"); assert sum(4 * x % 12 == 8 for x in R(12)) == 4
for m in R(1, 25):
    for a in R(25):
        for b in R(m): assert sum(a * x % m == b for x in R(m)) == (gcd(a, m) if b % gcd(a, m) == 0 else 0)
Y = [(881 - 20 * x) // 11 for x in R(1, 45) if (881 - 20 * x) % 11 == 0 and 881 - 20 * x > 0]; assert len(Y) == 4; ex("ex-22c", min(Y) + max(Y)); ex("ex-09c", 3**98 % 1000)
let("c-20p", only(n for n in R(110, 115) if (n - 3) % 11 == 0)); let("c-25p", only(y for y in (18, 32, 38, 45, 55) if y % 6 == 3 and y > 3)); let("c-23c", only(n for n in (2, 5, 9, 11, 14) if (23 - n) % 3)); let("c-18m", only(5 * d for d in R(1, 10) if 4 * d % 10 == 8 and 4 * d > 9))
let("c-19m", first(3 * k for k in C(1) if 3 * k % 10 == 0)); let("c-o1", first(x for x in C(1) if 7 * x % 11 == 10)); let("c-18j", only(x for x in R(1, 16) if (127 - 8 * x) % 9 == 0 and 127 - 8 * x > 0)); let("c-05c", sum((453 - 17 * a) % 5 == 0 for a in R(27)))
let("c-11u", only(a + b for a in R(13) for b in R(8) if 8 * a + 13 * b == 100)); let("c-o2", sum(14 * x % 35 == 21 for x in R(1, 36))); let("c-o3", first(x for x in C(1) if 13 * x % 100 == 27)); let("c-o4", sum(any(8 * x % 12 == b for x in R(12)) for b in R(12)))
let("c-05a", first(k for k in C(1) if (5 * k + 9 * k) % 12 == 0)); let("c-98u", only(b for b in (2, 3, 4, 6, 10) if not any(20 * a + 30 * b + 40 * c == 800 for a in R(41) for c in R(21))))
let("c-22a", first(Q(11, 25) * (x + 50) for x in C(12, 12) if (x + 50) % 25 == 0 and 5 * x // 12 <= 11 * (x + 50) // 25 <= 5 * x // 12 + 50))
let("c-21y", only({(10 * a + b) * (10 * b + a) for a in R(10) for b in R(10) if ((10 * a + b) * (10 * b + a) + 1) % 101 == 0}))
let("c-21h", only({n for n in R(1, 400) for b in R(1, n // 6 + 1) for a in [(n - 6 * b) // 2] if a > 0 and 2 * a + 6 * b == n and (3 * a + 5 * b - 19) % (n + 1) == 0 == (4 * a + 2 * b - 25) % (n + 1)}))
pr = [p for p in R(2, 2026) if isp(p)]; from collections import Counter
best = max(((c, k) for p in pr for k, c in Counter(p * q % 2026 for q in pr if q != p).items() if k)); let("c-26y", best[1]); assert best[0] == len(pr) - 2
for m in R(2, 30):
    for a in R(1, m):
        L = [1 % m]
        while L[-1] * a % m not in L: L.append(L[-1] * a % m)
        assert (gcd(a, m) == 1) == (L[-1] * a % m == 1); assert len(L) <= m

# N1.7.4
sqs = lambda m: {x * x % m for x in R(m)}; assert (sqs(3), sqs(4), sqs(8)) == ({0, 1}, {0, 1}, {0, 1, 4})
two = lambda N: sum(issq(N - x * x) for x in R(1, math.isqrt(N) + 1) if N - x * x > 0); ex("ex-07c", two(2007)); ex("ex-14d", sum(issq(F(n)**2 + 13) for n in R(1, 60))); ex("ex-79a", 0)
assert not {(m**3 + 6 * m * m + 5 * m) % 3 for m in R(3)} & {(27 * n**3 + 9 * n * n + 9 * n + 1) % 3 for n in R(3)}; let("c-nec", "D"); assert not any(issq(21 - x * x) for x in R(5))
let("d-06j", only(99 - x * x for x in R(10) if isp(99 - x * x))); let("d-19b", sum(isp(p) and p * p % 10 == p % 10 for p in R(50))); L = [n for n in R(10, 100) if n * n % 10 == 6]; let("d-26m", L[0] + L[-1]); let("d-23m", max(n for n in R(2023) if n * n % 10 == 9))
let("d-11c", two(2011)); let("d-o1", len({(x * x + y * y) % 8 for x in R(8) for y in R(8)})); assert not any(issq(int("1" * k)) for k in R(2, 40))
let("d-23f", only({x - (13 - x * x) // 4 for x in R(-99, 100) if (13 - x * x) % 4 == 0} & {-8, 26, -16, 22, 30})); let("d-10c", two(2010)); let("d-26l", gcd(*[n**3 - n for n in R(2, 40)])); let("d-11u", gcd(*[c**4 - c * c for c in R(2, 40)]))
assert all(x % 3 == y % 3 == 0 for x in R(30) for y in R(30) if (x * x + y * y) % 3 == 0) and not any(issq(3 * n * n + 2) for n in R(999))
let("d-o2", first(n for n in C(1) if not any(issq(n - x * x - y * y) for x in R(n) for y in R(n) if x * x + y * y <= n))); let("d-o3", only(p for p in R(2, 5000) if isp(p) and isp(8 * p * p + 1))); let("d-25s", sum(n for n in R(1, 25) if (n * n - n) % 12 == 0))
let("d-99l", sum(issq(n) and ds(n) == 14 for n in R(1000, 10000))); q = {frozenset((c, d, c + d, c - d)) for c in pr[:200] for d in pr[:200] if c > d and isp(c + d) and isp(c - d)}; s = sum(only(q)); assert s == 17; let("d-10u", "E")
sets = [t for t in itertools.combinations([p for p in pr if p < 60], 3) if isp(sum(x**4 for x in t) - 243)]; assert sets == [(2, 3, 5)]; let("d-18c", min(abs(a * b - c) for a, b, c in itertools.permutations(sets[0])))
let("d-19h", only(p for p in R(2, 3000) if isp(p) and any(s[i] != "0" and isp(int(s[:i])) and isp(int(s[i:])) for s in [str(p * p - 3)] for i in R(1, len(s)))))
good = lambda t: all(isp(sum(c)) for c in itertools.combinations(t, 3)); P = [p for p in pr if p < 80]; let("d-20c", 4); assert good((5, 7, 17, 19)) and not any(good(t) for t in itertools.combinations([p for p in P if p < 60], 5))
let("d-18s", first(64 + x**3 for x in C(1) if (64 + x**3) % 37 == 0)); let("d-25u", max(k * y + y for y in R(2, 60) for k in R(1, 40) for N in [3 * (k * y)**2 + 5 * y * y] if N <= 3000 and all(N % d for d in (2, 3, 5, 7))))
trip = lambda k, B: sum(x * x + y * y + z * z == 2**k * (x + y + z) for x, y, z in itertools.product(R(-B, B + 1), repeat=3)); assert trip(0, 4) == trip(1, 6) == trip(2, 11) == trip(3, 20) == 8; let("d-18d", 8)

# N1.7.5
assert [n for n in R(1, 9) if 7**n % 10 == 3**n % 10] == [2, 4, 6, 8] and all(a**(n + 4) % 10 == a**n % 10 for a in R(10) for n in R(1, 9))
ex("ex-20c", sum((pow(3, m, 10) + pow(7, n, 10)) % 10 == 0 for m in R(1, 101) for n in R(101, 206))); assert [x for x in R(1, 28) if x % 4 == 1 and x % 6 == 3] == [9, 21]; let("c-meet", "A"); assert not [x for x in R(48) if x % 4 == 2 and x % 6 == 5]
ex("ex-16m", only(n for n in R(51, 150) if n % 9 == 2 and n % 10 == 1))
let("e-13a", 13**2012 % 10); let("e-61a", 2137**753 % 10); let("e-14c", (8**2013 + 9**2014) % 10); let("e-99c", 26 * 126 * (5**23 + 1) % 10); let("e-23a", (2022**2023 + 2023**2022) % 10); let("e-68a", sum(F(n) for n in R(1, 100)) % 10)
let("e-24b", sum(x for x in R(10, 100) if 2024 % x == 0 and pow(x, 2024, 10) == x % 10)); let("e-16a", only(N % 11 for N in R(10, 100) if N % 9 == 1 and N % 10 == 3)); let("e-12p", ds(only(N for N in R(100, 1000) if N % 10 == N % 11 == N % 12 == 7)))
let("e-21b", only({N % 15 for N in R(8, 900) if (N - 3) % 5 == 0 and ((N - 3) // 5 - 1) % 3 == 0})); let("e-17a", "D"); assert first(n for n in C(2) if n % 4 == n % 5 == n % 6 == 1) == 61; let("e-19u", first(n for n in C(1) if all(n % k == k - 1 for k in R(2, 6)))); let("e-19v", first(n for n in C(1) if all(n % k == k - 1 for k in R(2, 7)) and n % 7 == 0))
let("e-06a", sum(F(n) for n in R(7, 40)) // 10 % 10); v = math.prod(R(-2013, 0, 2)); assert v < 0 and -v % 10 == 5; let("e-15a", "C"); let("e-25a", sum(n * n % 10 for n in R(1, 2026))); let("e-83a", 3**1001 * 7**1002 * 13**1003 % 10)
let("e-22a", sum(math.prod(R(2, n + 1, 2)) for n in R(2, 60, 2)) % 10); let("e-97a", math.prod(n for n in R(2, 99, 2) if n % 10) % 10); ps, n = [], 2
while len(ps) < 2024:
    if isp(n): ps.append(n)
    n += 1
let("e-24m", math.prod(ps) % 1012); let("e-00u", sum(n * (n + 1) // 2 % 10 == 0 for n in R(1, 101)))
x, y = int("303" + "030303" * 16), int("505" + "050505" * 16); assert len(str(x)) == len(str(y)) == 99; let("e-07a", x * y // 1000 % 10 + x * y % 10); let("e-22m", max(a**(b**c) for a, b, c in itertools.permutations((2, 3, 4))) % 10)
let("e-04u", 7**(7**7) % 10); let("e-14p", tower(17, only({pow(17, 17**17 % 20 + 20, 20)}), 10)); let("e-16n", only({tower(3, 3**(3**3) if False else 3**27, 10), tower(3, 27, 10)})); let("e-11r", sum(F(n) for n in R(1, 60)) // 10 % 10)
let("e-15p", first((n for n in C(1) if pow(22, n, 10) == 2), 21)); let("e-14r", only(N for N in R(1, 100) if N**6 == 6321363049)); let("e-10c", sum(pow(n, n, 10) for n in R(1, 1235)) % 10); let("e-25b", sum(pow(n, F(min(n, 12)), 10) for n in R(1, 2026)))
let("e-11u", only(x**3 // 100 % 10 for x in R(1000, 2155) if str(x**3)[0] == "7" and x**3 % 100 == 77 and len(str(x**3)) == 10))

# review
let("r-15b", sum(9**k for k in R(2016)) % 10); let("r-94a", only({math.prod(R(n, n + 6)) % 10 for n in R(1, 40)})); let("r-09u", math.prod(R(1, 2010, 2)) % 10); let("r-12c", sum(F(n) for n in R(0, 41, 2)) % 10); let("r-13c", 2**2013 % 7); let("r-02c", 2001**2002 % 7)
let("r-o1", csv(x for x in R(10) if 4 * x % 10 == 6)); let("r-13d", (5**35 - 6**21) % 10); assert 5**35 > 6**21; let("r-19p", (5**2019 - 3**2019) % 10); seen = {(F(b) - F(a)) % 10 for a in R(1, 15) for b in R(a + 1, 16)}; let("r-21f", only(d for d in (1, 3, 5, 7, 9) if d not in seen))
assert all((3**(2 * n + 1) + 2**(n + 2)) % 7 == 0 for n in R(60)); let("r-19v", only(n for n in R(1, 28) if n % 3 == 2 and n % 5 == 4)); let("r-04a", "B"); assert first(n for n in C(3) if all(n % k == 2 for k in (3, 4, 5, 6))) == 62
f = lambda x: sum(k * x**k for k in R(1, 7)); let("r-12x", (f(6)**5 + f(10)**3 + f(15)**2) % 30); let("r-67a", "A")
claims = [lambda p, w: (w - 1) % (p - 2), lambda p, w: (w + 1) % p, lambda p, w: w % p, lambda p, w: (w + 1) % (p + 1), lambda p, w: (w - 1) % (p - 1)]; assert [all(c(p, (p - 1)**((p - 1) // 2)) == 0 for p in R(3, 60, 2)) for c in claims] == [True, False, False, False, False]

let("r-15d", (34 * 15 + 23) % 77); assert 34**2 % 77 == 1

# challenge
let("h-21a", sum(sum(x[i] * x[(i + 1) % 5] * x[(i + 2) % 5] for i in R(5)) % 3 == 0 for x in itertools.permutations(R(1, 6))))
S = {4}
for n in R(4, 2000):
    if n in S: S |= {n + 3, n * n + 2}
let("h-19y", max(n for n in R(1, 1900) if n not in S)); let("h-83a", (6**83 + 8**83) % 49)
s, t, L = 0, 1, []
for n in R(2, 60):
    s += n * t; t += n
    if s % 3 == 0: L.append(n)
let("h-21t", sum(L[:10]))
def free(m, k): return any(all(sum(c) % 4 for c in itertools.combinations(t, 4)) for t in itertools.combinations_with_replacement(R(4), k))
assert free(4, 6) and not free(4, 7); let("h-02l", 6)
let("h-14p", ds(first(n for n in C(1) if (Q(2009, 2014) + Q(2019, n)).numerator % 1004 == 0))); let("h-25f", sum(a * a % 2025 == 0 for a in seq([1, 3], lambda s: -s[-1] + s[-2], 2025)))
def has(n):
    N = n * 2**17 + 1; return any(N % d == 0 for d in R(4095, math.isqrt(N) + 1, 4096)) or any(N % e == 0 for e in R(4095, math.isqrt(N) + 1, 4096))
let("h-25c", first(n for n in C(1) if has(n)))
# N1.7.6: Python's calendar (datetime uses the same century rule)
from datetime import date, timedelta
D = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]; wd = lambda d: D[d.weekday()]; shift = lambda day, n: D[(D.index(day) + n) % 7]
assert (shift("Monday", 100), shift("Monday", 99)) == ("Wednesday", "Tuesday"); let("c-hund", "B")
def pick(slug, name):  # the printed choice with this weekday
    hit = [c for c, t in choices(statements([slug])[slug]) if t.strip().rstrip(".").lower() == name.lower()]; assert len(hit) == 1, (slug, name, hit); return hit[0]
y1 = lambda m, d, y: (date(y + 1, m, d) - date(y, m, d)).days % 7
assert [y1(1, 10, 2024), y1(2, 20, 2024), y1(3, 5, 2023), y1(3, 5, 2024)] == [2, 2, 2, 1]; let("c-leap", "D")
ex("ex-16b", pick("2016-amc-12b-5", shift("Thursday", 919))); assert wd(date(2012, 2, 7)) == "Tuesday"; ex("ex-12a", pick("2012-amc-10a-12", wd(date(1812, 2, 7))))
assert [shift("Friday", L - 90) == "Monday" for L in (365, 366)] == [False, True]
let("f-18p", pick("2018-pascal-contest-3", shift("Wednesday", 11))); let("f-08a", pick("2008-amc-8-3", shift("Friday", -12))); let("f-88a", pick("1988-ajhsme-10", shift("Thursday", 60))); let("f-02a", pick("2002-amc-8-5", shift("Saturday", 706)))
let("f-90a", "A"); assert (date(2018, 1, 1) + timedelta(seconds=F(10))) == date(2018, 2, 12) and F(10) == 42 * 86400; let("f-18a", "E")
let("f-16b", pick("2016-amc-10b-4", shift("Monday", sum(R(1, 16)) - 1)))
count = lambda s, L: [sum((s + i) % 7 == j for i in range(L)) for j in range(7)]  # a month of L days starting on weekday s
let("f-85a", pick("1985-ajhsme-20", D[only(s for s in range(7) if count(s, 31)[1] == count(s, 31)[5] == 4)])); let("f-10b", sum(count(s, 31)[0] == count(s, 31)[2] for s in range(7)))
eaten = 0; n = 0
while True:
    n += 1; eaten += Q(1, 3)
    if eaten >= 6: break
    eaten += Q(1, 4)
    if eaten >= 6: break
let("f-14a", pick("2014-amc-10a-2", shift("Monday", n - 1))); let("f-20l", first(y for y in R(2021, 2100) if y % 4 == 0 and wd(date(y, 2, 29)) == wd(date(2020, 2, 29))))
let("f-02b", pick("2002-amc-10b-8", D[only(j for j in range(7) if all(count((s + 31) % 7, 31)[j] == 5 for s in range(7) if count(s, 31)[0] == 5))]))
let("f-19a", pick("2019-amc-8-14", D[only(s for s in range(7) if all((s + 10 * k) % 7 != 6 for k in range(6)))])); assert wd(date(2004, 2, 29)) == "Sunday"; let("f-06b", pick("2006-amc-10b-16", wd(date(2020, 2, 29))))
let("f-93a", sum(d % 4 == 0 and d % 10 in (8, 9, 0) for d in R(1, 1001))); assert wd(date(2008, 5, 27)) == "Tuesday"; let("f-10a", first(y for y in R(2009, 2030) if wd(date(y, 5, 27)) == "Saturday"))
Y = [date(2021, 1, 1) + timedelta(i) for i in range(365)]; fr = [d for d in Y if d.weekday() == 4]; t13 = [d for d in Y if d.day == 13]; ff = sum(d.day == 13 for d in fr); let("f-21s", Q(ff, len(fr)) / Q(ff, len(t13)))
let("f-97u", sum((date(1997, 10, 2 * k) - date(1997, 9, k)).days % 7 == 0 for k in R(1, 16)))
ok = {D[(1 - (L1 - 100 + 300)) % 7] for L1 in (365, 366) for L2 in (365, 366) if (L2 - 300 + 200) % 7 == 0 and not L1 == L2 == 366}; let("f-00a", pick("2000-amc-10-25", only(ok)))
done()
