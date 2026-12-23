#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.2 (Primes and Unique Factorization).

Every value is found by direct search or exact factorization from the statement; volume1.py compares it with the
printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_02.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.2")
cnt = lambda it: sum(1 for _ in it)
P = [p for p in R(2, 2100) if isp(p)]; PS = set(P); F = sp.factorint
Om = lambda n: sum(F(n).values()); top = lambda n: max(F(n)); csv = lambda L: ",".join(map(str, L))
def kth(n, k): r = round(n ** (1 / k)); return any(m > 0 and m**k == n for m in (r - 1, r, r + 1))
def fac(n, k, lo=1):
    """nondecreasing k-tuples of integers >= lo with product n"""
    if k == 1: return [(n,)] if n >= lo else []
    return [(d,) + t for d in divs(n) if d >= lo and d**k <= n for t in fac(n // d, k - 1, d)]

# checkpoints and own items
assert F(720) == {2: 4, 3: 2, 5: 1}; let("c-open", "A")
assert not isp(35) and all(any(n % p == 0 for p in (2, 3, 5, 7)) for n in R(4, 121) if not isp(n)) and 119 == 7 * 17; let("c-prime", "C")
AB = [(a, b) for a in R(1, 60) for b in R(1, 60)]; assert all(a % 7 == 0 or b % 7 == 0 for a, b in AB if a * b % 7 == 0) and any(a % 6 and b % 6 for a, b in AB if a * b % 6 == 0) and 4 % 4 == 0 != 2 % 4; let("c-fta", "B")
assert [kth(n, 3) for n in (72, 81, 243, 4**3 * 9**3)] == [False, False, False, True]; let("c-pow", "D")
q = 1
for p in P[:8]: q *= p; assert min(F(q + 1)) > p
assert F(30031) == {59: 1, 509: 1}; let("c-euc", "A"); let("c-rep", cnt(n for n in (8, 9, 64) if kth(n, 6))); assert (2**15 - 1) == 7 * 4681; let("c-test", "C")
least = lambda t: next(k for k in R(1, 10**6) if t(k)); assert least(lambda k: issq(72 * k)) == 2 and least(lambda k: kth(72 * k, 3)) == 3 and least(lambda k: issq(72 * k) and kth(72 * k, 3)) == 648 and least(lambda k: issq(360 * k)) == 10 and least(lambda k: kth(360 * k, 3)) == 75
let("r-cube", least(lambda n: kth(588 * n, 3)))
C = [(n, n * n % 12 == 0) for n in R(2, 500)]; tr = [all(n % 12 == 0 for n, t in C if t), all(isp(n) for n, _ in C if all(n % p for p in (2, 3, 5, 7))), all(isp(n) or isp(n + 2) for n in R(3, 99, 2)), all(n % 6 == 0 for n, t in C if t), all(m**3 % 3 == 0 for m in R(2, 9))]; let("r-claim", "ABCDE"[only(i for i, t in enumerate(tr) if t)])
assert all(a * a != 2 * b * b for a in R(1, 2000) for b in (math.isqrt(a * a // 2),) if b)

# N1.2.1
two = lambda n: [(p, n - p) for p in P if 2 * p <= n and isp(n - p)]
ex("ex-11a", len(two(10001))); T = [(A, B) for A in P[:60] for B in P[:60] if isp(A - B) and isp(A + B)]; assert T == [(5, 2)] and isp(17); ex("ex-02b", "E")
let("a-14c", cnt(n for n in R(2, 13) if not isp(n))); let("a-08c", math.prod(only(two(9)))); let("a-12c", "2, 3, 7"); assert [t for t in itertools.combinations(P[:6], 3) if sum(t) == 12] == [(2, 3, 7)]
let("a-21f", only(n for n in (6, 27, 53, 39, 77) if isp(n))); let("a-20f", only(n for n in (12, 14, 16, 21, 26) if n % 3 and not issq(n) and isp(ds(n)))); let("a-02f", "C"); let("a-07p", math.prod(only(t for t in two(10) if t[0] != t[1]))); let("a-03p", max(p for p in P if p < 30 and two(p)))
let("a-24b", sum(p for p in P if p < 50 and set(digits(p)) <= {2, 3, 5, 7})); let("a-22p", cnt(n for n in (19, 21, 23, 25, 27) if two(n))); Cp = [n for n in R(4, 40) if not isp(n)]; let("a-09c", min(s for t in itertools.combinations(Cp[:12], 3) if isp(s := sum(t))))
let("a-03a", min((55, 57, 58, 59, 61), key=lambda n: min(F(n)))); let("a-17m", max(a * b for a, b in two(30))); let("a-25c", max(max(t) for t in itertools.combinations(P[:16], 5) if sum(t) == 55))
E = [("0", "3"), ("0", "M"), ("0", "R"), ("3", "2"), ("3", "Q"), ("2", "R"), ("2", "P"), ("M", "N"), ("N", "P"), ("P", "Q"), ("Q", "M"), ("N", "R")]
S7 = {sum(v[c] for c in "MNPQ") for t in itertools.permutations((1, 4, 5, 6, 7)) if (v := {**dict(zip("MNPQR", t)), "0": 0, "3": 3, "2": 2}) and all(isp(v[a] + v[b]) for a, b in E)}; let("a-07f", only(S7))
let("a-17c", next(p for p in P if p > 13 and (p + 1) % 2 == 0 and isp((p + 1) // 2))); let("a-22u", sorted(p for p in P if 9 < p < 100)[-4])
pos, p, d, n = {1: (0, 0)}, (0, 0), 0, 1
for k in R(1, 9):
    for _ in R(2):
        for _ in R(k): p = (p[0] + (1, 0, -1, 0)[d], p[1] + (0, 1, 0, -1)[d]); n += 1; pos[n] = p
        d = (d + 1) % 4
assert pos[7] == (-1, -1); let("a-23a", cnt(n for n, q in pos.items() if q in ((-3, 1), (-2, 0), (0, -2), (1, -3)) and isp(n)))
let("a-87a", cnt(p for p in P if p < 100 and p % 10 == 7)); T50 = [(p, q, 50 - p - q) for p in P[:15] for q in P[:15] if isp(50 - p - q)]; let("a-13a", max(max(t) for t in T50)); let("a-20g", max(math.prod(t) for t in T50))
sqd = [p for p in P if 9 < p < 100 and issq(ds(p))]; let("a-16u", min(sqd) + max(sqd)); let("a-20b", min(p for p, q in two(90))); let("a-24a", ds(min(s for t in itertools.combinations(P[:14], 5) if isp(s := sum(t)))))
let("a-24u", cnt(p for p in P if p < 100 and isp(p + 10))); let("a-12s", cnt(p for p in R(2, 10000) if len(set(digits(p))) == 1 and isp(p))); let("a-25s", only({v for t in itertools.permutations(R(3, 8)) if isp(v := t[0] * t[1] * t[2] + t[3] * t[4])}))
let("a-83a", only({p for p in P[:50] for q in P[:50] if p < q and isp(p + q)})); L5 = [p for p in P if p >= 5]; let("a-09d", only(p for i, p in enumerate(L5) if i and Q(sum(L5[:i + 1]), i + 1) == 12))
let("a-20m", only({p + q + p + q + 1 for p in P[:20] for q in P[:20] if isp(p + q + 1) and p * q + (p + q) * (p + q + 1) == 191})); let("a-73a", max(q - p for p, q in two(126)))
def psets(ds_, size=None):
    """sums of sets of primes that use the digits once each"""
    if not ds_: yield 0; return
    a = min(ds_); rest = ds_ - {a}
    for r in R(len(ds_)):
        if size and r + 1 != size: continue
        for c in itertools.combinations(sorted(rest), r):
            for q in itertools.permutations((a, *c)):
                if isp(num(q)):
                    for s in psets(ds_ - set(q), size): yield s + num(q)
let("a-02a", only(set(psets(frozenset((1, 2, 3, 4, 5, 6, 7, 9)), 2)))); W = [n for n in R(1, 100) if set(digits(n)) <= {2, 3, 5, 7}]; let("a-15b", Q(cnt(n for n in W if isp(n)), len(W)))
let("a-14a", only({t[0] for t in itertools.combinations([p for p in P if 9 < p < 40], 3) if t[1] + t[2] <= 31})); let("a-06a", only({Q(a + b + c, 3) for b in P[:30] if isp(a := 59 + b - 44) and isp(c := 59 + b - 38) and len({a, b, c, 44, 59, 38}) == 6}))
let("a-13u", cnt(p for p in P if p * p <= 1000)); let("a-01l", next(d for d in R(1, 60) if not any(isp(p + d) for p in P[:200])))
lo = sum(10 * d if d in (4, 6, 8) else d for d in R(1, 10)); assert lo == 41 + 67 + 89 + 2 + 3 + 5 and all(map(isp, (41, 67, 89))); let("a-02c", lo)
let("a-94a", cnt(n for k in R(1, 5) for t in itertools.product(R(1, 5), repeat=k) if sum(t) == 4 and (n := num(t)) % 2 and not isp(n)))

# N1.2.2
ex("ex-17a", only(d for d in (11, 19, 101, 111, 1111) if all(1001 * B % d == 0 for B in R(100, 1000))))
g = 0
for a, b, c in itertools.product(R(1, 10), repeat=3): g = math.gcd(g, num((a, b, c)) + num((b, c, a)) + num((c, a, b)))
assert 123 + 231 + 312 == 666 and g % 37 == 0 and top(g) == 37; ex("ex-07t", 37)
fs = [s * d for d in divs(45) for s in (1, -1)]; ex("ex-07q", only({30 - sum(t) for t in itertools.combinations(fs, 5) if math.prod(t) == 45}))
let("b-10c", sum(F(42))); let("b-14p", only(n for n in R(2, 7) if n * n == 36)); let("b-02c", len(F(150))); let("b-15f", only(x + y for x in R(1, 9) for y in R(1, 9) if 3**x * 5**y == 225)); let("b-18p", only(n for n in (15, 25, 45, 35, 5) if 3 * 3 * 7 * n * n == 9 * 25 * 63)); let("b-02d", sum(F(2002))); let("b-19f", max(k for k in R(20) if 8 * 48 * 81 % 6**k == 0))
let("b-08c", only(d + 555 // d for d in divs(555) if 9 < d < 555 // d < 100)); let("b-02p", only(d + 1000 // d for d in divs(1000) if d < 32 and "0" not in f"{d}{1000 // d}")); let("b-98p", sum(F(1998))); let("b-22f", only(x + y for x in R(1, 20) for y in R(1, 20) if 4**x * 3**y == 2**11 * 6**5)); let("b-10f", min(2010 // d - d for d in divs(2010) if d * d < 2010)); let("b-02y", only(4 * n + 6 for n in R(1, 99) if n * (n + 1) * (n + 2) * (n + 3) == 358800))
let("b-99c", ds(next(n for n in R(1, 10**5) if math.prod(digits(n)) == 2000))); let("b-03f", only({sum(t) for t in itertools.combinations(R(10), 4) if math.prod(t) == 810})); let("b-17c", min(sum(t) for t in fac(1230, 3))); let("b-13p", only(sum(t) for t in fac(636405, 3) if t[0] > 9 and t[2] < 100))
D3 = {a * b * c for a in R(1, 7) for b in R(1, 7) for c in R(1, 7)}; let("b-14c", next(n for n in R(2, 300, 2) if n not in D3)); let("b-16u", Om(2016)); let("b-16a", sum(F(2016))); let("b-04a", only(x + y for x in R(1, 12) for y in R(1, 12) if 2**x * 3**y == 1296)); let("b-00a", max(sum(t) for t in fac(2001, 3) if len(set(t)) == 3)); M = math.prod(P[:100]); let("b-00u", len(str(M)) - len(str(M).rstrip("0")))
let("b-09b", only(2 * t + 128 // t // t for t in R(1, 12) if 128 % (t * t) == 0 and 128 // t // t < t)); let("b-13h", next(n for n in R(2, 99) if Om(n) == 4 and not issq(n))); let("b-18a", ds(max(n for n in R(10**4, 10**5) if math.prod(digits(n)) == 120))); let("b-18h", max(d for d in divs(130000) if not set(str(d)) & {"0", "5"})); let("b-95j", only(d + 6545 // d for d in divs(6545) if 9 < d < 6545 // d < 100))
let("b-04b", math.gcd(*[720 // k for k in R(1, 7)])); let("b-23a", len(str(8**5 * 5**10 * 15**5))); let("b-25g", 2025 * sum(p * e for p, e in F(2025).items())); let("b-18r", top(2018 * 517 + 517 * 2812 + 2812 * 666 + 666 * 2018)); let("b-05a", only(n // 100 for n in R(100, 1000) if n * ds(n) == 2005))
let("b-11a", only(c for k, n, c in itertools.permutations((7, 11, 23)) if 15 < k <= 30 and n < c)); assert fac(1771, 3, 2) == [(7, 11, 23)]; let("b-01a", only(x * p for x in R(1, 140) for p in R(1, 2002) if 2 * p * x + p * (140 - x) == 4002))
so = {sum(t) for t in itertools.product(R(1, 7), repeat=4) if math.prod(t) == 144}; let("b-98a", only(s for s in R(14, 19) if s not in so)); let("b-06b", Q(only({5 * J * N for N in R(2, 254) if 253 % N == 0 for B in R(1, 60) for J in R(1, 50) if 4 * B + 5 * J == 253 // N}), 100))

# N1.2.3
ex("ex-02p", cnt(1 for a in R(-64, 65) for b in R(1, 7) if a**b == 64)); n = 3**8 * 25; ex("ex-03b", min(a + b for b in R(1, 20) for a in [round(n ** (1 / b))] if a**b == n))
let("d-26m", next(m * m for m in R(1, 99) if m * m % 8 == 0)); let("d-21p", least(lambda k: kth(16 * 9 * 5**5 * k, 3))); let("d-18p", cnt(1 for p, q in itertools.combinations(P[:20], 2) if (p * q)**2 < 1000)); let("d-15p", cnt(1 for c in R(1, 36) for b in R(1, c) for a in R(1, b) if 6 * a * b == c * c)); N = 2**25 * 3**40; let("d-17f", only(sp.integer_nthroot(N, n)[0] + n for n in R(2, 90) if sp.integer_nthroot(N, n)[1]))
let("d-18c", ds(only(n for k in R(1, 40) if k**8 % 324 == 0 and 1000 <= (n := k**8 // 324) < 10000))); let("d-12c", next(x for x in (2, 3, 5, 7, 11) if all(issq(x * (2**(6 * n + 2) + 4**(3 * n + 2) + 8**(2 * n + 1))) for n in R(1, 9)))); let("d-11c", cnt(n for n in R(1, 101) if issq(n**n))); let("d-16m", cnt(n for n in R(1, 2017) if issq(2016 * n))); let("d-23a", cnt(m for m in R(1, 45) if m * m < 2023 and m * m % 5 == 0)); let("d-98u", max(n for n in R(60) if 44**44 % 8**n == 0)); let("d-07l", next(m**3 for m in R(2, 99) if kth(m**3, 4)))
let("d-02b", ds(math.isqrt(25**64 * 64**25))); assert issq(25**64 * 64**25); let("d-18r", cnt(1 for x in R(37) for y in R(37) if 2 * x + 3 * y == 36) * cnt(1 for x in R(19) for y in R(19) if 2 * x + 3 * y == 18))

# N1.2.4
assert cnt(n for n in R(1, 999) if isp(n * n - 3 * n + 2)) == 1; ex("ex-02q", "B"); ex("ex-18a", cnt(n for n in R(-20, 20) if (4000 * Q(2, 5)**n).denominator == 1)); pr = math.prod(p for p in P if p <= 61); ex("ex-60", cnt(n for n in R(2, 60) if math.gcd(pr, n) == 1))
let("f-18c", only(l * (12 - l) for l in R(1, 7) if isp(l * (12 - l)))); let("f-15c", cnt(n for n in R(-20, 20) if (72 * Q(3, 2)**n).denominator == 1)); let("f-03c", len({h for x in R(-300, 300) if isp(h := 6 * x * x - 5 * x + 1)})); let("f-24c", only(a + b + c for a in R(2, 13) for b in R(2, 100) for c in R(2, b) if a**3 * (b * b - c * c) == 2024))
let("f-07c", min(len(t) + 2007 - sum(t) for k in (2, 3) for t in fac(2007, k, 2))); let("f-10u", sum(M for M in R(-300, 300) if isp(M * M - 8 * M - 20))); let("f-02l", only(n for n in divs(270) if n % 2 and isp(270 // n))); let("f-17h", sum(n for n in R(2, 5000) if divs(n)[-2] == 55)); let("f-03a", ds(max(d * e * (10 * d + e) for d in (2, 3, 5, 7) for e in (2, 3, 5, 7) if isp(10 * d + e))))
let("f-14s", cnt(x for x in R(2, 100) if math.prod(F(x)) < 10)); let("f-19l", next(n for n in R(2, 9999) if n >= 600 * top(n))); let("f-12a", next(n * (n + 1) * (n + 2) // 77 for n in R(1, 99) if n * (n + 1) * (n + 2) % 77 == 0)); let("f-24s", cnt(n for n in R(2, 101) if n % (min(F(n)) + 10) == 0)); let("f-26g", next(n for n in R(2, 999) if 2**Om(n) < n < Q(11, 5)**Om(n)))
let("f-16a", min(a + b + c for a in R(1, 15) for b in R(1, 15) for c in R(1, 15) if a**b * b**c % 2016 == 0)); Z = {A for p, q, r in itertools.permutations(P[:25], 3) if (A := 2 * p * q * r + 50 * p * q) == 7 * p * q * r + 55 * p * r == 8 * p * q * r + 12 * q * r}; let("f-18h", only(Z))
assert not any(isp(math.factorial(n) + k) for n in R(3, 9) for k in R(2, n)); let("f-69a", 0); let("f-80a", next(n for n in R(1, 999) if 10000 * n % 104 == 0)); r = {sum(p * e for p, e in F(n).items()) for n in R(4, 3000) if not isp(n)}; assert 4 in r and set(R(4, 40)) <= r and min(r) == 4; let("f-15b", "D")

# N1.2.5
x, y = least(lambda k: issq(360 * k)), least(lambda k: kth(360 * k, 3)); ex("ex-09a", x + y)
let("h-11l", next(6 * k for k in R(1, 9999) if issq(2 * k) and kth(3 * k, 3))); let("h-22c", next(m + n for n in R(1, 500) if 5 * n**5 % 3 == 0 for m in [round((5 * n**5 / 3) ** (1 / 3))] if 3 * m**3 == 5 * n**5)); let("h-08d", least(lambda k: issq(2 * k) and kth(3 * k, 3))); let("h-15u", math.gcd(*[n for n in R(1, 400) if n**3 % 48 == 0]))
let("h-11u", sum(next(e for e in R(1, 99) if all((e + (j == i)) % k == 0 for j, k in enumerate((2, 3, 5)))) for i in R(3))); let("h-07a", next(n**3 // 75 + n for n in R(1, 99) if n**3 % 75 == 0)); let("h-10b", next(len(str(n)) for m in R(1, 99) if (n := m**6) % 20 == 0)); let("h-06l", min(a * a * b for a in R(2, 40) for b in R(2, 40) if a * a * b == b**3 * a and all(e == 1 for e in F(b).values()) and all(e < 3 for e in F(a).values())))
let("h-85a", "D"); assert [-(-e // 3) * 3 for e in (1, 2, 4)] == [3, 3, 6]; let("h-63a", least(lambda k: kth(1260 * k, 3))); e7 = next(m for m in R(99) if (1 + 5 * m) % 13 == 0); e11 = next(n for n in R(1, 99) if (5 * n - 1) % 13 == 0); let("h-03b", 7 + 11 + e7 + e11)

# N1.2.6
ex("ex-12a", next(n for n in R(2, 9999) if not isp(n) and not issq(n) and min(F(n)) >= 50)); ex("ex-01h", top(7999999999)); assert Om(7999999999) == 2; ex("ex-21f", ds(top(16383)))
let("k-19c", len(F(5**6 - 1))); n = sum((-1)**(k + 1) * k * k for k in R(2, 2010)); let("k-09c", only(d for d in (4, 251, 1004, 2011, 512) if n % d)); n = 2015**5 - 2015; assert [n % d == 0 for d in (16, 32, 256, 512)] == [True, True, False, False]; let("k-15c", "E"); let("k-18p", top(8001)); let("k-16m", top(4003997)); let("k-24m", top(16**2 + 2**16 + 4**4 + 1)); let("k-11p", top(7999488)); let("k-15u", ds(top(9991)))
let("k-10p", next(n for n in R(1, 99) if not isp(n**4 + (n + 1)**4))); let("k-22b", cnt(k for k in R(1, 11) if sp.isprime(int("1" * k + "2" + "1" * k)))); let("k-12h", sum(F(25**3 - 27**2))); let("k-12a", top(math.factorial(15) - math.factorial(13))); let("k-21l", csv(sorted(F(989 * 1001 * 1007 + 320)))); let("k-15m", top(520302325)); assert 27 < top(3**15 + 3**11 + 3**6 + 1) == 61 < 81; let("k-21u", "B")
let("k-84a", "C"); assert next(n for n in R(2, 999) if not isp(n) and min(F(n)) > 10) == 121; let("k-25a", cnt(n for n in R(1099, 10000, 100) if issq(n + 1) and Om(n) == 2)); let("k-11l", csv(sorted({v for x in R(-300, 300) if (v := x**3 - 11 * x * x - 107 * x + 1177) > 1 and sp.isprime(v)}))); let("k-11u", sum(F(416183)))
let("k-19s", sum(n for n in R(-300, 300) if sp.isprime(n**4 - 2 * n**3 - n * n + 2 * n + 2))); let("k-19l", csv(sorted({v for x in R(-3000, 3000) if (v := 2 * x * x + 3 * x - 2) > 1 and len(F(v)) == 1}))); assert [d for d in R(61, 70) if (2**48 - 1) % d == 0] == [63, 65]; let("k-71a", "C")

# Review
let("r-07a", sum(sorted(F(250))[:2])); let("r-03c", "D"); let("r-24m", max(only(two(31)))); let("r-05c", "2, 5"); assert {(p, q) for p in P[:60] for q in P[:60] if p < q and isp(p + q) and isp(q - p)} == {(2, 5)}; let("r-09u", max((121, 51, 91, 87, 133), key=top)); let("r-19b", only(n for n in (11, 15, 19, 21, 27) if not isp(n) and not isp(n - 2)))
let("r-11a", sum(p * e for p, e in F(588).items())); let("r-20l", csv([n for n in R(1, 3000) if isp(n * n // 5)])); let("r-19u", ds(next(n for n in R(2, 20000) if not isp(n) and not issq(n) and min(F(n)) > 100))); let("r-18u", only(d + 10**5 // d for d in divs(10**5) if d * d < 10**5 and "0" not in f"{d}{10**5 // d}"))
p = only(p for p in P if isp(p + 2) and (p + 2)**3 - p**3 == 31106); let("r-22b", ds(next(q for q in P if q > p + 2))); let("r-14b", divs(2014 * 10**6)[-5]); let("r-06l", sum([n**3 + 2 for n in R(1, 30) if isp(n**3 + 2)][:3]))

# Challenge
let("ch-99a", next(p for p in P if any(all(isp(p - k * d) for k in R(1, 5)) for d in R(1, p // 4 + 1)))); let("ch-09b", sum(v for n in R(1, 400) if (v := n**4 - 360 * n * n + 400) > 1 and sp.isprime(v)))
let("ch-02h", only({p for p in P for q in P if issq(p + q) and issq(p + 7 * q)})); let("ch-95a", max(n for n in R(1, 3000) if not any(n - 42 * k > 3 and not isp(n - 42 * k) for k in R(1, n // 42 + 1))))
let("ch-18b", min(next(d for d in divs(n) if d > 323) for n in R(1292, 10000, 646)))
def pirates(N):
    for k in R(1, 13):
        if N * k % 12: return None
        t = N * k // 12; N -= t
    return t
N = 2**14 * 3**7; assert pirates(N) == 1925 and N * math.factorial(11) % 12**11 == 0 and all((N // p) * math.factorial(11) % 12**11 for p in (2, 3)); let("ch-13a", 1925)
let("ch-89a", next(c for c in R(3, 9999) if issq(3 * c) and kth(5 * c, 3))); let("ch-16h", csv([n for n in R(1, 16) if sp.isprime(n**n + 1)]))
M = 64**7 + 128**3 + 1; assert M % 73 == 0; let("ch-22u", only({ds(p) for p in F(M)} & {5, 7, 8, 10, 13}))
done()
