#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.4 (Divisors, Factorials and Prime Exponents).

Every value is found by direct search from the statement where the numbers allow it, else from exponent boxes listed
one by one; volume1.py compares it with the printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_04.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.4")
F = math.factorial
cnt = lambda it: sum(1 for _ in it)
D = lambda n: sp.divisors(n)
t = lambda n: int(sp.divisor_count(n))
sig = lambda n: sum(D(n))
rsum = lambda n: sum(Q(1, d) for d in D(n))
T = [0] * 30001
for d in R(1, 30001):
    for m in R(d, 30001, d): T[m] += 1
def v(p, n):
    k = 0
    while n % p == 0: n //= p; k += 1
    return k
def zeros(n): return min(v(2, n), v(5, n))
def first(f, a=1): return next(n for n in itertools.count(a) if f(n))
def pairs(n): return [(d, n // d) for d in D(n) if d * d <= n]
def triples(n): return [(a, b, n // a // b) for a in D(n) for b in D(n // a)]
prod = math.prod

let("c-open", "C"); assert t(72) == 12
ex("ex-18a", t(23232)); ex("ex-05a", cnt(d for d in D(F(3) * F(5) * F(7)) if round(d ** (1 / 3)) ** 3 == d))
let("c-tau", "B"); assert [n for n in R(1, 700) if T[n] == 5] == [16, 81, 625]
ex("ex-91", only(k for k in R(200, 205) if k % 3 in {t(n**3) % 3 for n in R(1, 300)}))
let("a-06p", t(18)); let("a-22m", t(16)); let("a-01a", only(b for a, b in pairs(24) if a + b == 11))
let("a-17p", only({sum(c) for c in itertools.combinations((1, 2, 4, 8, 16, 20), 3) if prod(c) == 80}))
let("a-22c", only({20, 22, 28, 50, 36} - {2 * a + 2 * b for a, b in pairs(24)})); let("a-01p", only(x for x in (-44, -28, -20, -8, 0) if 24 % (x - 4) == 0 and x == min(y for y in R(-60, 60) if y != 4 and 24 % (y - 4) == 0)))
let("a-05p", cnt(n for n in R(1, 20) if 14 % n == 2)); let("a-14c", t(2014)); let("a-25b", cnt(d for d in D(120) if d % 12 == 0)); let("a-18b", cnt(n for n in R(1, 101) if T[n] == 3))
let("a-20c", t(2020)); let("a-24m", t(2024)); let("a-19b", sum(d for d in D(2050) if 150 <= d <= 431)); let("a-14b", max(n for n in R(1, 200) if issq(T[n])))
def star(q, bad=()): return max(sum(map(sum, c)) for c in itertools.combinations([p for p in pairs(q) if p[0] != p[1] and not set(p) & set(bad)], 4))
let("a-09f", star(3240 // 45, [45])); let("a-20f", 36 + star(2592 // 36, [36]))
let("a-23b", first(lambda n: n > 1 and cnt(1 for a, b in pairs(n - 1) if a < b) == 3)); let("a-11c", cnt(n for n in R(1, 17) if sum(n % k == 0 for k in (2, 4, 8, 16)) % 2 == 0))
let("a-94a", cnt(N for N in R(1, 99) if 36 % (N + 2) == 0)); let("a-19j", cnt(n for n in R(1, 50) if T[n] % 2)); let("a-20u", t(5625)); let("a-10p", max(R(1, 18), key=lambda n: T[n])); assert cnt(n for n in R(1, 18) if T[n] == 6) == 1
let("a-19s", t(prod(sp.primerange(40)))); let("a-18l", t(29**4 + 4 * 29**3 + 6 * 29**2 + 4 * 29 + 1))
a = [72]
while len(a) < 20: a.append(T[a[-1]])
let("a-13a", sum(a)); let("a-97a", T[T[11] * T[20]]); let("a-20a", cnt(d for d in D(2020) if T[d] > 3)); let("a-10l", len(pairs(315))); let("a-12a", cnt((M, N) for M in R(1, 37) for N in R(1, 37) if M * N == 36))
let("a-19v", cnt(n for n in R(3, 2000) if (180 * (n - 2)) % n == 0 and (180 * (n - 2) // n) % 2 == 0)); let("a-26m", cnt(1 for a in R(53) for b in R(27) if (a + 1) * (b + 1) % 2))
semi = [p * q for p, q in itertools.combinations((2, 3, 5, 7), 2)]; let("a-26n", sum({t(a * b) for a in semi for b in semi})); let("a-20l", t(56**4 - 20**4))
let("a-22l", max(p for p in sp.primerange(30000) if t(p * p - 1) == 10)); let("a-19w", "B"); assert (2**10 - 1) % 2 and not issq(2**10 - 1) and 2**10 - 1 > 1000
let("a-23s", only({t([c**3 for c in R(1, 60) if c**3 % p == 0][1]) for p in (3, 5, 7, 11)})); let("a-23u", cnt(p for p in sp.primerange(1000) if p**4 < 10**6)); assert cnt(n for n in R(1, 30001) if T[n] == 5) == cnt(p for p in sp.primerange(20) if p**4 <= 30000)
let("a-07l", cnt(c for c in R(2, 3**6 + 1) if 9**9 % c**3 == 0)); w = D(243000000); let("a-16u", Q(cnt(d for d in w if d % 9 == 0), len(w))); let("a-03a", Q(cnt(d for d in D(60) if d < 7), t(60)))
let("a-16m", t(2**18 + 2**10 + 1)); let("a-22b", cnt(d for d in D(100000) if "0" not in str(d))); w = D(10**10); let("a-17i", ",".join(map(str, sorted(only({a, 157 - a} for a in w if a < 79 and 157 - a in w), reverse=True))))
let("a-18c", cnt(n for n in R(-2018 - 2018**2, 2018**2 + 1) if n != -2018 and n * n % (n + 2018) == 0)); let("a-74a", t(30**4) - 2); let("a-86a", t(69**5 + 5 * 69**4 + 10 * 69**3 + 10 * 69**2 + 5 * 69 + 1))
q = Q(12 * 12, 100 * 100); let("a-88a", q.numerator + q.denominator); assert Q(cnt(d for d in D(10**9) if d % 10**4 == 0), t(10**9)) == Q(6 * 6, 100)
let("a-20r", min(d for d in D(2010) if d > 11)); let("a-20q", cnt(d for d in D(20**20) if d > 2020))
c = [c for c in R(1, 90) if T[c] == 9]; assert c == [36]; let("a-18z", ds(first(lambda z: (z + 37) % z == 0, 2) + 37))
let("a-20d", sum(ds(10000 * d + 2020) for d in R(1, 2021) if (10000 * d + 2020) % d == 0)); N = 20**12; let("a-12p", cnt(d for d in D(N * N) if d < N and N % d))
def f(n): return next(d for d in reversed(D(n)[:-1]) if d % 2)
n = 20**6 * 23**4; assert Q(f(n), f(f(f(n)))) == 25; n = 20**23 * 23**20; let("a-23t", Q(f(n), f(f(f(n)))))
w = {}
for k in R(1, 11):
    for d in D(k**k): w[d] = w.get(d, 0) + 1
let("a-22h", cnt(d for d in w if w[d] > 1)); let("a-00l", len(set(D(10**50)) | set(D(20**30))))

w = D(34 * 34 * 63 * 270); let("c-sig", "A"); assert rsum(12) == Q(28, 12); q = Q(sum(d for d in w if d % 2), sum(d for d in w if d % 2 == 0)); ex("ex-21b", {Q(1, 16): "A", Q(1, 15): "B", Q(1, 14): "C", Q(1, 8): "D", Q(1, 3): "E"}[q])
ex("ex-17u", only(m for m in R(30) if 10**m == prod(D(100))))
let("b-16p", sig(75)); let("b-23c", sum(m for m in R(1, 51) if 50 % m == 0)); let("b-23f", sig(1184)); let("b-12c", sig(2012)); let("b-06c", cnt(n for n in R(2, 31) if prod(D(n)[:-1]) == n))
q = rsum(360); let("b-21m", q.numerator + q.denominator); x = 6
for _ in R(3): x = sig(x) - x
let("b-08a", x); let("b-10u", rsum(28)); let("b-12u", sig(2**20)); let("b-19u", sig(1648)); let("b-07a", sig(sig(11)))
let("b-15c", only(n for n in R(1, 1729) if prod(D(n)) == 1728)); let("b-19p", only(n for n in R(1, 8001) if T[n] < 14 and prod(D(n)) == 8000)); let("b-10c", sum(2 * a + 2 * b for a, b in pairs(2010))); let("b-16m", sum(d for d in D(2016) if d % 6 == 0))
let("b-19c", only({d for n in R(1, 2000) if T[n] == 6 for d in D(n) if prod(D(n)) == 648 * d})); let("b-24s", Q(sum(d for d in D(10000) if d % 100 == 0), sig(100))); let("b-25p", sum(2 * a + 2 * b for a, b in pairs(2025)))
let("b-24a", prod(D(42)) % 10); let("b-24b", sum(d**3 for d in D(4200)) % 100); assert all(prod(D(n))**2 == n**t(n) for n in R(1, 200)); let("b-17m", 2017**2 % 1000)
def lg(n):
    P, k = prod(D(n)), 0
    while P % n == 0 and P > 1: P //= n; k += 1
    return k if P == 1 else None
let("b-16q", cnt(n for n in D(2016) if n > 1 and (lg(n) or 0) % 2)); perf = [n for n in R(2, 500) if sig(n) == 2 * n]; let("b-18c", sum(rsum(perf[i - 1]) if i <= 3 else 2 for i in D(perf[1])))
let("b-22u", cnt(n for n in R(2, 100) if prod(D(n)) == n**3)); let("b-11r", sum(Q(32 + x, x) for x in R(1, 33) if (32 + x) % x == 0)); let("b-13l", only(n for n in R(1, 30001) if T[n] == 6 and rsum(n) == 2)); w = {sig(m) for m in R(1, 2020) if T[m] == 4}; let("b-13b", cnt(n for n in R(2010, 2020) if n in w))

ex("ex-19b", ds(only(n for n in R(1, 60) if F(n + 1) + F(n + 2) == 440 * F(n)))); ex("ex-19a", max(n for n in R(100, 1000) if F(n) % (n * (n + 1) // 2)))
let("c-leg", "D"); assert v(2, F(40)) == 38 and v(5, F(100)) == 24 and v(5, F(2010)) == 501
let("d-25p", only(n for n in R(1, 30) if F(n) == F(3) * F(5) * F(7))); let("d-00f", zeros(15**6 * 28**5 * 55**7)); let("d-10c", zeros(F(2010))); let("d-22m", zeros(sum(F(5 * k) for k in R(1, 6)))); let("d-20c", v(5, F(2020)) + v(11, F(2020)))
let("d-23f", cnt(set(R(1, 31)) & {zeros(F(n)) for n in R(1, 200)}))
def low(M, N): return any(prod(R(a, a + N)) % M == 0 for a in R(1000, 10001 - N))
assert not low(2010**2, 4); let("d-10p", first(lambda N: low(2010**2, N))); let("d-23m", v(3, F(18) + F(19) + F(20))); let("d-00l", only(n for n in R(2, 20) if F(n) == 6 * 7 * 24 * 3600)); let("d-19u", zeros(F(130)))
let("d-12p", max(n for n in R(1, 400) if str(F(n)).rstrip("0")[-1] == "1")); w = [F(4) * F(9), F(9) * F(10), F(8) * F(10), F(8) * F(9), F(8) * F(9) * F(10)]; let("d-11u", only("ABCDE"[i] for i, x in enumerate(w) if issq(x))); let("d-24a", first(lambda n: F(n) % 2024 == 0)); let("d-11s", cnt(n for n in R(1, 25) if F(n) % (n * (n + 1) // 2) == 0))
let("d-01a", "D"); assert prod(R(1, 100, 2)) == Q(F(100), 2**50 * F(50)); let("d-73a", Q(prod(R(8, 73, 8)), prod(R(2, 19, 2)))); assert F(720) // 6 == 120 * F(719); let("d-03a", 120 + 719); let("d-bin", zeros(math.comb(40, 20))); let("d-14u", zeros(prod(a + b for a in R(1, 11) for b in R(1, 11))))
assert all(math.comb(p, k) % p == 0 for p in (2, 3, 5, 7, 11, 13) for k in R(1, p)) and math.comb(4, 2) % 4

def least(k):
    best = None
    def rec(k, i, top, n):
        nonlocal best
        if best and n >= best: return
        if k == 1: best = n; return
        for e in R(min(top, k - 1), 0, -1):
            if k % (e + 1) == 0: rec(k // (e + 1), i + 1, e, n * sp.prime(i + 1)**e)
    rec(k, 0, k, 1); return best
assert all(least(k) == next(n for n in R(1, 30001) if T[n] == k) for k in R(1, 33) if k not in (17, 19, 23, 29, 31)) and least(12) == 60 and least(8) == 24
ex("ex-14s", least(6)); n = least(2021); k = min(v(2, n), v(3, n)); ex("ex-21f", n // 6**k + k); ex("ex-05b", only(k for k in R(60) if any((k + 1) * m == 60 and (k + 2) * m == 80 for m in R(1, 61)))); let("c-small", "B"); assert least(10) == 48
let("f-19m", max(n for n in R(4, 30001, 4) if T[n] < 6)); let("f-22c", 2**40 % 7); let("f-99u", min(T[n] for n in R(63, 30001, 63))); let("f-18u", least(11)); let("f-24b", sum(k for k in R(1, 64) if any((k + 1)**m == 64 for m in R(1, 7))))
let("f-20y", cnt(n for n in R(1, 20001) if t(2 * n) == 64 and t(5 * n) == 60)); let("f-11d", sum(sorted(T[2:31])[:10])); w = {n: t(512 * n) - 10 for n in R(2022, 9000, 2)}; let("f-22t", only(n for n in w if w[n] == min(w.values()))); let("f-17b", least(8)); let("f-15a", first(lambda n: T[n] == 12 and n % 15 == 0 and n % 6 == 0))
m = max(T[100:1000]); let("f-14p", only(n for n in R(100, 1000) if T[n] == m)); w = [2**a * 3**b for a in R(40) for b in R(40) if 5 * a * b == 3 * (a + 1) * (b + 1)]; let("f-20c", Q(sum(w), 36))
def cands():
    for e in ((2011,), (1005, 1), (502, 3), (502, 1, 1)):
        for pr in ([2], [503], [2, 503], [503, 2], [2, 3, 503], [2, 503, 3], [503, 2, 3], [503, 3, 2], [3, 2, 503], [3, 503, 2]):
            if len(pr) == len(e):
                M = prod(p**k for p, k in zip(pr, e))
                if M % 2012 == 0: yield M, sum(pr) + sum(e)
let("f-12p", min(cands())[1]); let("f-25s", min(a + b for a in R(1, 100, 2) for b in R(a, 100, 2) if T[a * b] == 15)); let("f-20g", first(lambda N: cnt(d for d in D(N) if d % 2 == 0) == 2 * cnt(d for d in D(N) if d % 2) and N * N % 15 == 1, 2020))
let("f-13l", first(lambda n: T[n] > 13)); let("f-21s", sum(n for n in R(1, 30001) if T[n] == 6 and D(n)[2] <= 6 and 3 * D(n)[D(n)[2] - 1] == n)); let("f-24s", cnt(n for n in R(1, 201) if sorted(sp.factorint(n).values()) == [1, 2])); let("f-05a", cnt(n for n in R(1, 2500) if T[n] == 4 and D(n)[-2] < 50))
let("f-16a", only({t(81 * n**4) for n in R(1, 3000) if t(110 * n**3) == 110})); let("f-96a", only({t(6 * n) for n in R(1, 30001) if t(2 * n) == 28 and t(3 * n) == 30}))

assert first(lambda n: F(n) % 12**5 == 0) == 12 and t(F(12)) == 792; w = [sp.factorint(d) for d in D(F(12))]; assert cnt(1 for d in w if d.get(2, 0) == 0) == cnt(1 for d in w if d.get(2, 0) == d.get(3, 0)) == 72
q = Q(cnt(d for d in D(F(12)) if issq(d)), 792); ex("ex-20a", q.numerator + q.denominator); let("c-couple", cnt(d for d in D(360) if v(2, d) >= v(3, d))); let("h-620", first(lambda n: F(n) % 6**20 == 0)); let("h-15", cnt(d for d in D(F(15)) if d % 2 and d % 7 == 0)); w = D(F(21)); let("h-17a", Q(cnt(d for d in w if d % 2), len(w)))
w = list(sp.primerange(100)); let("h-17u", max([p * q for p, q in itertools.combinations(w, 2)] + [p**3 for p in w if F(100) % p**3 == 0])); let("h-21c", cnt(d for d in D(F(12)) if d % 12 == 0 and t(d) == 12)); w = D(2010**2); q = Q(cnt(1 for a, b in itertools.combinations(w, 2) if issq(a) != issq(b)), math.comb(len(w), 2)); let("h-10a", q.numerator + q.denominator)
w = D(67 * F(9) + 27 * F(8)); assert len(w) % 2; let("h-17r", w[len(w) // 2]); let("h-18h", sum({Q(1, a) for a in D(F(15)) if F(15) % (a * a) == 0}))

assert len(triples(12)) == 18 and len({tuple(sorted(x)) for x in triples(12)}) == 4 and cnt(x for x in triples(72) if min(x) > 1) == 27
ex("ex-05l", len(triples(4000))); ex("ex-22a", cnt(x for x in triples(100) if x[0] < x[1] < x[2])); lp = lambda n: cnt(1 for a in D(n) for b in D(n) if lcm(a, b) == n); let("c-tup", "B"); assert lp(12) == 15 and all(lp(n) == t(n * n) for n in R(1, 150))
let("k-07f", only({x[2] for x in triples(42) if x[0] + x[1] == 9})); let("k-20c", only({sum(x) for x in triples(21) if len(set(x)) == 3})); let("k-22m", cnt((a, b) for a in R(30) for b in R(30) if max(a, b) == 29) * cnt((a, b) for a in R(14) for b in R(14) if max(a, b) == 13)); let("k-10c", sum(t(d) for d in D(15015)))
let("k-13a", cnt((a + 1, b + 1, c + 1) for a, b, c in triples(2012) if (a+1)*(b+1)*(c+1) - (b+1)*(c+1) - (a+1)*(c+1) - (a+1)*(b+1) + a + b + c + 3 == 2013)); let("k-13b", sum(i + 1 for i in R(2015))**3 % 2013); assert cnt(1 for b in D(33**2) for a in D(b)) == 36
w = F(25); let("k-19s", cnt(d for d in D(w) if math.gcd(d, w // d) == 1) if t(w) < 10**6 else None); w = D(30); let("k-22y", sum(math.gcd(a, b) for a in w for b in w)); w = F(20); let("k-91a", cnt(d for d in D(w) if d * d < w and math.gcd(d, w // d) == 1)); let("k-19a", len({a * b for a, b in itertools.combinations(D(100000), 2)}))
let("k-95a", cnt(x for x in triples(2310) if x[0] < x[1] < x[2])); assert cnt(x for x in triples(900) if x[0] < x[1] < x[2]) == (6**3 - 3 * 2**3) // 6; let("k-21f", (6**8 - 3 * 2**8) // 6 % 100)

let("r-96a", cnt(d for d in D(36) if d % 4 == 0)); let("r-90a", only(k for k in (10, 11, 19, 20, 25) if 99 % k == 0)); let("r-98a", min(b - a for a, b in pairs(1998))); let("r-14s", sum([n for n in R(1, 50) if T[n] == 3][:3])); con = lambda S: [n for n in R(1, S + 1) if any(sum(R(a, a + n)) == S for a in R(1, S + 1))]
let("r-18c", max(con(45))); let("r-22b", cnt(n for n in R(1, 2024) if T[n] > 2 and sum(D(n)[:3]) == 12)); let("r-14l", min(e + 1 for e in R(1, 200) if 5 * e % 6 == 0 and 7 * e % 8 == 0)); let("r-sq", cnt(d for d in D(F(10)) if d % 360 == 0 and d % 7)); let("r-zero", first(lambda n: zeros(F(n)) >= 14))
let("r-23a", sum(Q(cnt(d for d in D(n) if d % 11 == 0), 100 * T[n]) for n in R(1, 101))); let("r-16b", cnt(n for n in con(345) if n > 1)); let("r-03a", sum({a * b * (a + b) for a in R(1, 40) for b in R(1, 40) if a * b * (a + b) == 12 * (a + b)})); let("r-04a", min(prod(x + 1 for x in y) for y in triples(231))); let("r-00h", cnt(n for n in R(1, 100) if prod(D(n)) == n * n))

let("ch-24f", ds(first(lambda k: 100 < t(2024 * k) < 110) * 2024)); Om = [0] + [sum(sp.factorint(n).values()) for n in R(1, 101)]; let("ch-18p", sum(cnt(k for k in R(1, n + 1) if Om[k] >= max(Om[1:n + 1])) for n in R(1, 101))); let("ch-26h", sum(n for n in R(1, 30001) if T[n] >= 6 and D(n)[-6] == 6))
w = D(15**6); inc = [[a % b == 0 or b % a == 0 for b in w] for a in w]; let("ch-22g", cnt(c for c in itertools.combinations(R(49), 4) if not any(inc[i][j] for i, j in itertools.combinations(c, 2))))
def of(n): return 1 if n == 1 else sum(of(n // d) for d in D(n) if d > 1)
let("ch-20b", of(96)); let("ch-16a", cnt(1 for x in D(72) for y in D(72) if lcm(x, y) == 72 for z in D(300) + [600, 200, 120, 40, 24, 8] if lcm(x, z) == 600 and lcm(y, z) == 900)); k = 2**6 * 3**5 * 25 * 7**3 * 53; S = sum(Q(math.gcd(m, k // m), lcm(m, k // m)) for m in D(k)); let("ch-13p", S.numerator + S.denominator)
P = {1}  # products of n dice
for n in R(1, 13):
    P = {x * d for x in P for d in R(1, 7)}
    if len(P) == 936: let("ch-23a", n)
done()
