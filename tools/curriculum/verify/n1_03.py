#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.3 (Greatest Common Divisors and Least Common Multiples).

Every value is found by direct search from the statement; volume1.py compares it with the printed choices, the
chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_03.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.3")
gcd, lcm = math.gcd, math.lcm
cnt = lambda it: sum(1 for _ in it)
F = sp.factorint; csv = lambda L: ",".join(map(str, sorted(L)))
P = [p for p in R(2, 3000) if isp(p)]
first = lambda t, lo=1, step=1: next(n for n in itertools.count(lo, step) if t(n))
frac = lambda f: {n for n in R(-5000, 5001) if f(n)}

# checkpoints and own items
let("c-open", "C"); assert gcd(90, 126) == 18 and gcd(5183, 4453) == 73
assert all(lcm(a, b) % 6 == 0 for a in R(1, 99) for b in R(1, 99) if gcd(a, b) == 6) and lcm(6, 12) == 12 and gcd(2, 2) * gcd(2, 3) != 2 * 1 * 2; let("c-gl", "B")
assert gcd(1000, 999 * 1000 + 7) == 1; let("c-euc", "A"); let("c-lem", "D"); assert 30 % 10 == 0 != 5 % 10 and 30 % 15 == 0 != 3 % 15 and all(n % 10 == 0 for n in R(1, 500) if 7 * n % 10 == 0)
assert all(gcd(a, a + b) == 1 for a in R(1, 60) for b in R(1, 60) if gcd(a, b) == 1); let("c-cop", "B")
nn = {15 * x + 21 * y for x in R(9) for y in R(9)}; let("c-comb", only(c for c, n in zip("ABCD", (20, 36, 27, 45)) if n % gcd(15, 21) == 0 and n not in nn)); assert 6 * 15 - 3 * 21 == 27
assert sum(n for n in R(-99, 99) if n != -3 and (n * n + 5) % (n + 3) == 0) == -24 and 10 * 100 - 27 * 37 == 1 and 9 * 30 - 3 * 84 == 18 and 84 * 3 - 30 * 7 == 42
let("d-inv", first(lambda x: 37 * x % 100 == 1)); let("d-63", cnt(n for n in R(1, 1001) if 63 * n % 45 == 0)); let("d-frac", only(a for a in R(1, 440) for b in [28 * a // 15] if 28 * a == 15 * b and 400 < a + b < 440))
assert all((360 * n % 84 == 0) == (n % 7 == 0) for n in R(1, 300)) and all(gcd(21 * n + 4, 14 * n + 3) == 1 for n in R(1, 2000))
let("r-15p", only({gcd(a, 1296 // a) for a in divs(1296) if lcm(a, 1296 // a) == 36})); let("r-lin", only(c for c, n in zip("ABCDE", (28, 30, 32, 40, 45)) if any((n - 66 * x) % 42 == 0 for x in R(42)))); let("r-gcd", gcd(9991, 8051)); let("r-frac", min(n for n in R(-99, 99) if n != 2 and (n * n + 1) % (n - 2) == 0)); let("r-stair", only(a for a in R(1, 31) if gcd(a, 60 - a) == 1 and lcm(a, 60 - a) == 539))

# N1.3.1
ex("ex-22a", ds(only(n for n in R(1, 999) if lcm(n, 18) == 180 and gcd(n, 45) == 15))); ex("ex-10a", max(gcd(d, 326700 // d) for d in divs(326700))); M = lcm(*R(10, 31)); ex("ex-21f", lcm(M, *R(32, 41)) // M)
let("a-22b", lcm(4, 6)); let("a-25l", 2 * lcm(4, 6)); let("a-17l", gcd(91, 78)); let("a-19l", gcd(39, 12)); let("a-15l", first(lambda n: n % 3 == n % 4 == n % 8 == 0)); let("a-15p", lcm(3, 5, 7, 9)); let("a-13u", lcm(*R(1, 11))); let("a-87a", lcm(*R(2, 8))); let("a-01a", lcm(3, 4, 6, 7)); let("a-23l", cnt(d for d in R(1, 101) if 100 % d == 160 % d == 0))
tens = lambda n: n // 10 % 10; let("a-16c", tens(lcm(20, 16, 2016))); let("a-16p", tens(first(lambda n: n % lcm(*R(10, 16)) == 0, 10**5))); let("a-25f", first(lambda n: all(n % k == 0 for k in R(12, 16)), 10**4) // 100 % 10); let("a-01c", min(set(R(3, 2000, 17)) & set(R(16, 2000, 11)) - set(R(72)))); let("a-25p", first(lambda t: 20 * t % 360 == 0 == 8 * t % 360))
let("a-21p", only(x for x in (9, 7, 10, 5, 11) if 45 % x == 63 % x == 0)); n = lcm(50, 40, 25); let("a-20c", n // 50 + n // 40 + n // 25); let("a-00f", first(lambda e: all(e % k == 0 for k in (5, 4, 3, 2))) * (Q(1, 5) + Q(2, 4) + 1 + 2 + 5)); let("a-26l", first(lambda n: all(n % k == 1 for k in (3, 4, 5)), 2)); let("a-25m", only(n for n in R(100, 1000) if all(n % k == 1 for k in (2, 3, 4, 8, 9, 11)))); let("a-16l", lcm(5, 6, 8)); g = gcd(363, 286); let("a-03p", 363 // g * (286 // g))
let("a-18l", only({b // a for a in R(1, 80) for b in R(a, 700) if lcm(a, b) == 8 * gcd(a, b)})); let("a-13c", 90 * 60 // lcm(24, 18, 15)); let("a-13s", first(lambda n: n % 210 == 0, 9001)); let("a-14u", lcm(9, 10, 11, 12)); let("a-11d", lcm(5, 8, 12)); let("a-14d", Q(lcm(10, 6), 60)); let("a-21m", gcd(*[n - ds(n) for n in R(10, 100)])); let("a-11a", ds(2 * lcm(*R(1, 7)))); let("a-14l", lcm(4004, 26026)); let("a-19u", gcd(11**2 * 13**5 * 14**2 * 17**3, 6**5 * 11**8 * 13 * 19**18)); let("a-13a", lcm(180, 594) // gcd(180, 594))
let("a-16a", min(lcm(a, c) for a in divs(12) for b in divs(12) for c in divs(15) if lcm(a, b) == 12 and lcm(b, c) == 15)); D = first(lambda d: all(d % k == 0 for k in R(1, 8))); let("a-02u", sum(D // k for k in R(1, 8))); t = first(lambda m: all(m % n == 0 for n in R(1, 8))); assert t == 420 == 7 * 60; let("a-07u", "E")
let("a-26m", cnt(n for n in R(1, 100) if lcm(*R(1, n + 1)) == lcm(*R(1, n + 2)))); let("a-14c", cnt(n for n in R(1, 101) if lcm(*R(1, n + 1)) == lcm(*R(1, n + 5)))); let("a-15b", only({a * b * c for a in divs(42) for b in divs(30) for c in divs(42) if gcd(a, b) == 2 and gcd(b, c) == 3 and lcm(a, c) == 42 and lcm(a, b) == 30}))
L = lcm(16500, 990); let("a-18b", min(a + L // a for a in divs(L) if gcd(a, L // a) == 1 and 16500 % a == 0 == 990 % (L // a))); let("a-22p", sum(list(itertools.islice((n for n in itertools.count(1) if gcd(n, 5040) == 120), 4)))); let("a-15a", sum(n for n in R(1, 99) if lcm(2 * n, n * n) == 14 * n - 24)); let("a-26a", sum(n for n in R(100, 1000) if n != 240 and lcm(2, 5, 24, 60, 240, n) in (240, n)))
let("a-98a", cnt(k for a in R(30) for b in R(16) if lcm(6**6, 8**8, k := 2**a * 3**b) == 12**12)); let("a-23h", cnt(n for n in R(1, 1001) if issq(lcm(n, 9)))); let("a-22c", cnt(n for n in R(1000, 10000) if sum(n % k == 0 for k in R(1, 11)) == 9)); let("a-11p", max(n for g in R(1, 1000) for y in R(1, 1000 // g + 1) for n in [g * y] if n < 1000 and any(gcd(m, n) == g and lcm(m, n) == 3 * m * g for m in (g, 2 * g, 3 * g))))
let("a-20m", only({Q(m + n, gcd(m, n)) for m in R(2, 200) for n in R(1, m) if lcm(m, n) == 30 * gcd(m, n) and lcm(m, n) % (m - n) == 0})); let("a-17i", csv({m + n for m in R(1, 210) for n in R(1, m + 1) if lcm(m, n) - gcd(m, n) == 103}))
T = [(gcd(a, b, c) * lcm(a, b, c), a * b * c, gcd(a, b) == gcd(b, c) == gcd(a, c) == 1) for a in R(1, 25) for b in R(1, 25) for c in R(1, 25)]; assert all(x <= y and (x == y) == z for x, y, z in T); let("a-59a", "E")
V = [a * b * c for a in divs(72) for b in divs(72) for c in divs(24) if lcm(a, b) == 72 and lcm(a, c) == 24 and lcm(b, c) == 18]; let("a-21g", min(V) + max(V)); let("a-19c", max(first(lambda k: n % k) for n in R(1, 3001)))

# N1.3.2
ex("ex-12d", gcd(212106, 106212)); ex("ex-16m", max(gcd(n * n + 2 * n, (n + 1) * (n + 3)) for n in R(1, 3000)))
let("b-54a", gcd(6432, 132) - 8)
def cf(p, q): return [] if q == 0 else [p // q] + cf(q, p % q)
let("b-14u", "A"); assert cf(5, 7) == [0, 1, 2, 2]; let("b-06c", cnt(n for n in R(2, 100) if gcd(n * n + 2, n + 1) > 1)); let("b-17c", cnt(n for n in R(0, 999) if n * n % (n + 6) == 0)); let("b-11c", cnt(n for n in R(-99, 99) if n != -1 and (n * n + 2) % (n + 1) == 0)); let("b-10c", cnt(k for k in R(1, 2011) if gcd(k * k + 4, k + 5) > 1)); let("b-08c", ds(max(d - 2007 for d in divs(2007**2 + 2008)))); let("b-17u", gcd(123432123432100, 2468642468642000015)); let("b-19u", gcd(int("1" * 100), int("1" * 8)))
let("b-20u", ds(max(n for n in R(1, 999) if len({v % n for v in (15482, 15678, 16168)}) == 1))); let("b-14h", gcd(4**8 - 1, 8**12 - 1)); N = only(n for n in R(2, 99) if len({v % n for v in (69, 90, 125)}) == 1); let("b-71a", 81 % N); d = only(n for n in R(2, 999) if len({v % n for v in (1059, 1417, 2312)}) == 1); let("b-76a", d - 1059 % d); let("b-15l", only(F(gcd(193499, 180253, 160921)))); let("b-12p", math.prod(gcd(n + (n + 1)**2, n + (n + 2)**2) for n in (2001, 2011, 2021)))
let("b-25p", sum(n for n in R(1, 2025) if gcd(n * n + 1, 2 * n + 1) > 1)); let("b-25a", sum(n for n in R(-999, 999) if (g := n**3 - 6 * n * n + 5 * n + 12) and (n**3 - 5 * n * n + 2 * n + 8) % g == 0)); let("b-09p", "D"); assert [gcd(2009, k) for k in (1016, 1004, 1002, 1008, 1032)] == [1, 1, 1, 7, 1]
lev, k = {Q(1, 2)}, 0
while Q(20, 27) not in lev: lev = {Q(x, q.denominator + q.numerator) for q in lev for x in (q.numerator, q.denominator)}; k += 1
let("b-26a", k); let("b-18p", cnt(n for n in R(1, 500) if (r := 500 % n) and 1 <= r <= 15 and 2 <= (s := n % r) <= 9 and r % s == 0))
def steps(a, b): return 1 if b == 0 else 1 + steps(b, a % b)
assert steps(7, 4) == 4; let("b-10m", first(lambda a: any(steps(a, b) == 10 for b in R(1, a)), 2)); let("b-17m", max(Q(gcd(x + 2 * y, y + 2 * z, z + 2 * x), gcd(x, y, z)) for x in R(1, 30) for y in R(1, 30) for z in R(1, 30)))

# N1.3.3 and N1.3.4
ex("ex-11c", only(n for n in (2010, 1005, 201, 335, 402) if any(3 * x == 7 * (n - x) for x in R(1, n)))); let("d-20p", only(n for n in (40, 175, 55, 160, 72) if not any(2 * a == 3 * (n - a) for a in R(1, n))))
S = [(a, b) for a in R(51) for b in R(34) if 2 * a + 3 * b == 100]; assert all(b % 2 == 0 for _, b in S) and len({(a + b) % 2 for a, b in S}) == 2 and any(isp(a) for a, _ in S); let("d-05u", "E"); let("d-13a", first(lambda e: e % 5 == 0 == e % 8) * (1 + Q(3, 5) + Q(5, 8)))
let("d-18c", only({abs(c) for a in R(-60, 61) for b in R(-60, 61) for c in R(-60, 61) if a == 2 * (b + c) and b == 3 * (a + c) and b + c and a + c and gcd(a, b, c) == 1}))
p25 = [p for p in P if p < 25]; ex("ex-14l", 1 + len(p25)); ex("ex-13b", only({sum(t) for a in divs(27000) if a > 1 for b in divs(27000 // a) if b > 1 and (c := 27000 // a // b) > 1 for t in [(a, b, c)] if gcd(a, b) == gcd(b, c) == gcd(a, c) == 1})); ex("ex-12a", only({a - b for a in R(2, 300) for b in R(1, a) if gcd(a, b) == 1 and 3 * (a**3 - b**3) == 73 * (a - b)**3}))
let("f-16c", cnt(k for k in R(1, 65) if Q(k, 64).denominator == 8)); let("f-23m", only({12000 // b for b in divs(12000) if b > 1 and gcd(b, 2000) == 1})); let("f-12c", cnt(n for n in R(1, 21) if isp(gcd(n, 20)))); let("f-16m", cnt(p for p in P if p * p <= 2016)); let("f-04c", cnt(x for x in R(1, 61) if all(gcd(7 * x + k, k + 1) == 1 for k in R(1, 301)))); let("f-23p", cnt(n for n in R(1, 100) if gcd(n * n, 2023) != gcd(n, 2023**2))); let("f-20p", cnt(k for k in R(1, 2941) if issq(gcd(205800, 35 * k))))
marks = {Q(i, 11) for i in R(11)} | {Q(i, 12) for i in R(12)}; let("f-12b", len(marks)); H = [(gcd(a, 14) == 1, gcd(b, 15) == 1, gcd(15 * a + 14 * b, 210) == 1) for a in R(1, 80) for b in R(1, 80)]
st = [all(z for x, y, z in H if x or y), all(x or y for x, y, z in H if z), all(z == (x and y) for x, y, z in H)]; assert st == [False, True, True]; let("f-23a", "E"); let("f-21a", sum({a * a + b * b + c * c for a in R(1, 22) for b in R(1, 23 - a) if (c := 23 - a - b) > 0 and gcd(a, b) + gcd(b, c) + gcd(a, c) == 9}))

# N1.3.5
ex("ex-06a", min(n for n in (5, 10, 30, 90, 210) if any((n - 300 * x) % 210 == 0 for x in R(-50, 50)))); let("h-24m", min(a + b for a in R(30) for b in R(30) if 4 * a - 2 * b == 10)); let("h-12b", min(v for x in R(200) for y in R(400) if (v := 220 * x - 125 * y) > 0)); let("h-13b", cnt(m for m in R(1, 2013) if any((m - 20 * n) % 13 == 0 for n in R(1, 14)))); pay = lambda a, b, N: {a * x + b * y for x in R(N // a + 1) for y in R(N // b + 1)}; let("h-23p", cnt(n for n in R(24, 30) if n in pay(5, 8, 60)))
let("h-18m", first(lambda k: gcd(91, k) > 1)); let("h-18u", min(a + b for a in R(20) for b in R(30) if 30 * a + 21 * b == 555)); let("h-17m", max(set(R(100)) - pay(5, 8, 100))); let("h-99u", max(set(R(100)) - pay(6, 7, 100))); pr = list(itertools.combinations((3, 8, 16, 18, 24), 2)); let("h-13d", Q(cnt(1 for a, b in pr if 6 % gcd(a, b) == 0), len(pr))); let("h-23a", min(r + l for l in R(600) for r in [(2023 + 3 * l) // 5] if 5 * r - 3 * l == 2023))
let("h-15a", only(n for n in (41, 47, 59, 61, 66) if n not in pay(13, 5, 70))); let("h-26h", min(v for a in R(1, 60) for b in R(1, 60) if (v := 102 * a + 103 * b) % 100 == 0))

# Review and Challenge
let("r-78a", 2 * lcm(*R(2, 12)) + 1 - (lcm(*R(2, 12)) + 1)); let("r-70a", max(n for n in R(1, 999) if len({v % n for v in (13511, 13903, 14589)}) == 1)); K = [2**a * 3**b for a in R(6) for b in R(6)]; let("r-19p", cnt(1 for a in K for b in K if lcm(a, b) == 6**5))
pp = {p**k for p in P for k in R(1, 12) if p**k <= 2100}
def nella(n):
    for x in R(2, n):
        if x in pp and x + 1 in pp and 2 * x > n: return True
    return False
def brute(n):
    for x in R(1, n):
        m = lcm(*[k for k in R(1, n + 1) if k not in (x, x + 1)])
        if m % x and m % (x + 1): return True
    return False
assert all(nella(n) == brute(n) for n in R(3, 90)); let("ch-17c", cnt(n for n in R(50, 2018) if nella(n)))
f = lambda n: next(m for m in itertools.count(n + 2, 2) if gcd(m, n) > 1); let("ch-16p", next(n for n in R(3, 999, 2) if f(f(n)) % 3)); med = [(a, b, c) for a in divs(2025**1) for b in divs(2025) for c in divs(2025) if gcd(lcm(a, b), lcm(a, c), lcm(b, c)) == 2025]; let("ch-25b", min(map(sum, med)))
let("ch-12l", max(n for n in R(5, 60000) if all(n % m == 0 for m in R(1, math.isqrt(n - 4) + 1)))); let("ch-20a", ds(first(lambda n: gcd(63, n + 120) == 21 and gcd(n + 63, 120) == 60, 1001)))
G = {}
A24 = R(24, 3000, 24); C = [c for c in R(36, 3000, 36) if c % 8 and gcd(c, 54) in (18, 36, 54)]; ok = {gcd(a, d) for a in A24 for d in R(54, 3000, 54) if 70 < gcd(a, d) < 100 and any(gcd(a, b) == 24 and gcd(b, c) == 36 and gcd(c, d) == 54 for b in (72, 144, 360) for c in (108, 540, 756))}; assert ok == {78}; let("ch-18a", only(p for p in (5, 7, 11, 13, 17) if 78 % p == 0))
let("ch-21s", sum({a * b * c for a in R(1, 60) for b in R(1, 60) for c in [gcd(a, b) + 3] if a == gcd(b, c) + 3 and b == gcd(a, c) + 3}))
def exps(s, L): return only({min(t) for t in itertools.product(R(10), repeat=4) if sum(t) == s and tuple(max(x, y) for x, y in itertools.combinations(t, 2)) == L})
let("ch-23a", 2**exps(6, (3, 3, 3, 1, 2, 2)) * 3**exps(9, (2, 3, 3, 3, 3, 3)) * 5**exps(7, (3, 3, 3, 2, 2, 2)))
done()
