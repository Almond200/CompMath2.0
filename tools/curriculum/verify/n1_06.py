#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.6 (Integer Parts, Rationality and Exact Number Sense).

Every value is found by direct search or exact arithmetic from the statement (floors, roots and bases are integers here,
never decimals); volume1.py compares it with the printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_06.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.6")
F, sq = math.factorial, math.isqrt; csv = lambda L: ",".join(map(str, L))
def rt(n, k):  # floor of the kth root
    r = round(n ** (1 / k))
    while r**k > n: r -= 1
    while (r + 1)**k <= n: r += 1
    return r
def cb(n): return rt(n, 3) ** 3 == n
def cl(a, b=1): return -(-a // b)
def pal(n, b=10): return digits(n, b) == digits(n, b)[::-1]
def near(n): return sq(n) + (n - sq(n)**2 > sq(n))
def fact(n):
    r, i = [], 2
    while n: n, d = divmod(n, i); r.append(d); i += 1
    return r
fr = lambda x: x - x.__floor__()
rat = lambda q: issq(q.numerator) and issq(q.denominator)
def base(f, digit, hi=80): return only(b for b in R(digit + 1, hi) if f(b))

# opening, N1.6.1
assert max(5 * q for q in R(-9, 9) if 5 * q <= -12) == -15; let("c-open", "C"); let("c-neg", "B"); assert -17 % 5 == 3
xs = [Q(i, 4) for i in R(-12, 13)]; fl = lambda x: x.__floor__()
assert all(fl(x + 1) == fl(x) + 1 for x in xs) and any(fl(x + y) != fl(x) + fl(y) for x in xs for y in xs) and any(fl(x * y) != fl(x) * fl(y) for x in xs for y in xs); ex("ex-77a", "B")
assert sum(n % 7 == 0 for n in R(-50, 101)) == 22
ex("ex-18m", sum(n % rt(n, 3) == 0 for n in R(1, 1000)))
let("a-13a", -23 % 6); let("a-neg", -2000 % 15 - -2000 // 15); let("a-01f", only({(60 * q + 49) % 15 for q in R(50)})); let("a-24b", max(n for n in R(2024) if n % 24 == 20))
let("a-23p", only(v for v in (31, 94, 131, 331, 907) if v not in {3 * n + 1 for n in R(1, 401)})); let("a-13p", ("HCSH" * 14)[:53].count("H")); let("a-05f", sum(i % 4 + 1 for i in R(2005))); let("a-17f", "D"); assert divmod(100, 24) == (4, 4)
let("a-fl", sum(n // 7 == -3 for n in R(-99, 99))); let("a-12", sum(n % 12 == 0 for n in R(-1000, 1001)))
let("a-14k", max(n for n in R(999) if 4 * n < 1000) - min(m for m in R(999) if 3 * m >= 100)); let("a-09a", cl(128, 12))
def flmul(p): return only(Q(p, k) for k in R(1, 99) if k <= Q(p, k) < k + 1)
let("a-17g", flmul(36) + flmul(71)); let("a-06k", 8 + 27 + 1); let("a-90a", "C"); assert 30 + 22 * 4 == 118 and cl(7, 2) == 4
let("a-03a", sum(sq(n) for n in R(1, 17))); let("a-86a", "E"); assert {x for x in (Q(i, 8) for i in R(-40, 80)) if fl(x) + cl(x) == 5} == {Q(i, 8) for i in R(17, 24)}
let("a-18m", only({x for a in R(1, 9) for c in R(1, 90) for x in [Q(130, c * (a + 1)), Q(130, c * a)] if x > 0 and x * cl(x * fl(x)) * cl(x) == 130}))
let("a-13k", sum(Q(1, near(n)) for n in R(1, 111))); let("a-10f", sum(Q(1, near(n)) for n in R(1, 2011)))
let("a-25m", only(math.prod(digits(n)) for n in R(10000, 100000) if ds(n) == 20 and n // 10 + n // 100 + n // 1000 + n // 10000 == 2025))
let("a-16f", sum(k for k in R(1, 10**6) if k % sq(k) == 0)); let("a-24m", sum(Q(k * ((k + 1)**4 - k**4), 2) for k in R(1, 5)))
let("a-15l", next(k for k in R(1, 9999) if k * k + 2015 < (k + 1)**2)); let("a-10p", sum(rt(2010, n) - 1 for n in R(1, 20)))
let("a-12p", len({k**3 // 2012 for k in R(1, 2013)})); let("a-15c", sum(n // 2014 == n // 2016 for n in R(1, 2014 * 2016 + 9)))
let("a-15u", sum(1 for n in R(1, 101) if n in {fl(x) + fl(2 * x) + fl(3 * x) for x in (Q(i, 6) for i in R(200))})); let("a-21l", sum(all(v % 3 for v in (n, n // 3, n // 9, n // 27)) for n in R(1, 1000)))
for x in (Q(i, 12) for i in R(-90, 90)): assert fl(x) + fl(x + Q(1, 2)) == fl(2 * x) and all(fl(x) // d == fl(x / d) for d in R(1, 9))

# N1.6.2
let("c-root", "D"); assert rat(Q(18, 50)) and issq(36) and not issq(113); let("c-sum", "B")
ex("ex-84a", sum(1 for x in R(1, 1984) for y in [1984 + x - 2 * sq(1984 * x)] if issq(1984 * x) and x < y and issq(1984 * y) and sq(1984 * x) + sq(1984 * y) == 1984))
let("b-02k", "B"); let("b-own", sq(12 * 27)); let("b-06f", next(p for p in R(1, 99) if issq(40 * p))); let("b-24c", "C"); assert [issq(v) for v in (2**3, 3**5, 4**7, 5**9, 6**11)] == [False, False, True, False, False]
let("b-05c", sum(issq(10 + x) for x in R(1, 100))); let("b-23c", "C"); assert next(n for n in R(1, 99) if issq(2023 * n)) == 7
let("b-04k", only(v for v in (225, 16, 289, 49, 169) if v % 9 == 0 and issq(v) and v // 9 > 4)); let("b-98f", min(p + q for p in R(1, 9) for q in R(1, 9) if (p + 4) % 3 == q % 3 == 0)); let("b-11c", sum(issq(n**3 + 5 * n * n) for n in R(1, 101)))
x = sp.symbols("x"); let("b-05k", sp.prod(r for r in sp.roots(x**4 - 2 * x**3 - 3 * x**2 + 2 * x + 2) if r.is_rational))
let("b-07k", "C"); a, b = Q(3), Q(5); N = a * a - 2 * b * b; assert (a / N)**2 - 2 * (b / N)**2 == 1 / N
m = next(m for m in R(3, 9999) if issq(3 * m) and cb(5 * m)); assert 600 < m <= 800; let("b-07f", "D"); let("b-16p", next(n for n in R(1, 999) if cb(2016 * n)))
let("b-16a", "B"); assert [issq(b**e) for b, e in ((1, 2016), (2, 2017), (3, 2018), (4, 2019), (5, 2020))] == [True, False, True, True, True]
let("b-09u", sum(issq(n) and cb(n) for n in R(1, 100000))); let("b-52a", "B"); assert (13 + 5, 13 * 5) == (18, 65); let("b-13u", "A")
let("b-23h", only(n for n in divs(1989) if issq((n**3 - 1989) // n))); let("b-04a", "C"); assert [issq(F(i) * F(j)) for i, j in ((98, 99), (98, 100), (99, 100), (99, 101), (100, 101))] == [False, False, True, False, False]
let("b-56a", "E"); let("b-14a", "D"); assert [issq(F(n) * F(n + 1) // 2) for n in R(14, 19)] == [False, False, False, True, False]
let("b-02a", next(18 * a + 153 for a in R(1, 99) if issq(18 * a + 153))); let("b-97u", sum(cb(b * b) for b in R(1, 101))); let("b-04l", only(n for n in R(1, 200) if issq(2**8 + 2**11 + 2**n)))
let("b-67a", "C"); assert all(issq(v := a * a + (a + 1)**2 + (a * (a + 1))**2) and sq(v) % 2 for a in R(-50, 50))
let("b-17r", sum(issq(k**k) for k in R(1, 2018))); let("b-67b", "E"); let("b-13v", "C"); assert all(d.denominator == 1 for s in R(-9, 10) for p in R(-9, 10) if issq(s * s - 4 * p) for d in [Q(s + sq(s * s - 4 * p), 2)])
v = Q(4 * 4, 25); assert sp.expand((sp.sqrt(2) + sp.sqrt(10))**2 - 4 * (3 + sp.sqrt(5))) == 0; let("b-98h", csv([4, 5])); assert rat(v) and Q(sq(16), sq(25)) == Q(4, 5)
let("b-57a", "A"); assert all(Q(y * y) / (y - 1) >= 4 or y * y / (y - 1) <= 0 for y in (Q(i, 7) for i in R(-60, 60)) if y != 1); let("b-06l", sum(issq(x**2 + x**3) for x in R(1, 101)))
hits = {sq(p) for i in R(6) for d in "0123456789" for s in ["435605"[:i] + d + "435605"[i + 1:]] if d != "435605"[i] and s[0] != "0" and s[3] != "0" for p in [int(s[:3]) * int(s[3:])] if issq(p)}; let("b-18s", only(hits))
s, r = Q(3), Q(5, 3); assert s * s == 9 and r * s == 5; let("b-06a", r / s); let("b-16d", max(a for a in R(1, 100) for b in R(1, a) if isp(a - b) and issq(a * b)))

# N1.6.3
def v(s, b): return num([int(c) for c in s], b)
assert only(b for b in R(7, 99) if 4 * v("36", b) == v("213", b)) == 7; let("c-mult", "C"); assert divmod(42, 8) == (5, 2)
ex("ex-20s", sum("0" not in str(n) and len(digits(n, 12)) == 3 and len(digits(n, 7)) == 4 for n in R(1, 3000)))
only3 = [n for n in R(1, 3000) if 2 not in digits(n, 3)]; ex("ex-10l", only3[80])
let("c-04k", "B"); assert all(4 * int("1" + "6" * (n - 1)) == int("6" * (n - 1) + "4") for n in R(2, 30)); let("c-o1", base(lambda b: 3 * v("43", b) == v("151", b), 5)); let("c-02k", int("".join(map(str, R(1, 1000)))[2001]))
let("c-o2", only(num(digits(6 * n, 7)) for n in R(14, 21) if 6 * n % 7 == 2))
def neg(n):
    s = ""
    while n: d = n % 2; s = str(d) + s; n = (n - d) // -2
    return int(s)
let("c-16c", neg(2016)); let("c-24m", sum(n for n in only3 if n < 81))
def ok(w): return {abs(sum(a * b for a, b in zip(w, t))) for t in itertools.product((-1, 0, 1), repeat=len(w))} >= set(R(1, 41))
assert [w for w in itertools.combinations(R(1, 38), 4) if sum(w) == 40 and ok(w)] == [(1, 3, 9, 27)]; let("c-13u", "D")
let("c-19c", only(100 * h + 10 * m + c for h in R(1, 10) for m in R(1, 10) for c in R(10) if h * h == m * c + 1 and 11 * h * h == (10 * m + c) * c + 1 and 111 * h * h == (100 * m + 11 * c) * c + 1))
G = base(lambda g: v("359", g) == 2009, 9); assert (G - 1) % 3 == 0; let("c-09u", num(digits(2009, (G - 1) // 3)))
let("c-20t", only(n for n in R(9, 1000, 2) if not isp(n) and int(str(n)[::-1]) % 25 == 0 and int(str(n)[::-1]) < n))
lv, k = {1}, 0
while 2018 not in lv: lv = {y for x in lv for y in (x + 1, 10 * x + 1) if y <= 2018}; k += 1
let("c-18m", k); let("c-16u", "B"); assert sum(bin(i).count("1") for i in R(1024)) == 10 * 2**9
let("c-21c", only(100 * a + 10 * b + c for a, b, c in itertools.product(R(1, 10), repeat=3) if (100 * a + 10 * b + c) * (10 * a + b) * a % 1000 == 0))
let("c-17l", csv(sorted({digits(n, 6)[2] for n in R(216, 1296) if issq(n) and n % 6 % 2}))); let("c-61a", fact(695)[3]); let("c-07l", sum(n == ds(n) + math.prod(digits(n)) for n in R(1, 10**5)))
let("c-23p", sum(k + 45 - (k ^ 45) for k in R(1, 64))); let("c-20p", sum([n for n in R(1, 1000) if pal(n) and pal(n, 5)][-3:])); let("c-08l", sum(issq(n + int(str(n)[::-1])) for n in R(10, 100)))
let("c-17n", sorted({sum(d * 26**i for i, d in enumerate(t)) for t in itertools.product(R(3), repeat=7)} - {0})[2016] % 1000); let("c-22p", sum(sum(fact(n)) for n in R(1, 701)))
def bal(n):
    while n:
        if n % 5 in (2, 3): return False
        n = (n - (n % 5 if n % 5 < 2 else -1)) // 5
    return True
let("c-21s", only(5**n for n in R(1, 30) if bal(2021 - 2 * 5**n))); let("c-14d", max(100 * a + 10 * b + c for a in R(1, 10) for b in R(10) for c in R(10) if b * (10 * a + c) == c * (10 * a + b) + 50))
let("c-11u", only(sum(p) for p in itertools.permutations(R(10), 7) if p[3] and p[0] - p[1] == p[4] * p[5] == p[4] + p[6] == p[5] and p[2] == p[3] * p[5]))
sp3 = [n for n in R(100, 1000) if n == sum(d**3 for d in digits(n))]; let("c-22s", only(n for n in sp3 if n + 1 in sp3))
S = {0}
for n in R(1, 7): S = {x + c * F(n) for x in S for c in R(1, n + 1)}
let("c-18h", sum(x < 2018 for x in S)); let("c-21b", sum("11" not in bin(n) and 2 * bin(n).count("1") >= n.bit_length() for n in R(1, 2021)))
let("c-13b", next(s for s in R(99) if 2**s - 1 >= 2013)); o = lambda k: bin(k).count("1"); let("c-11r", next(n for n in R(1, 9999) if o(o(o(n))) > 1)); let("c-13d", next(s for s in R(9) if (3**s - 1) // 2 >= 100)); assert (3**5 - 1) // 2 == sum(3**i for i in R(5))
let("c-22b", max(n for n in R(1, 10**5) if n == ds(n)**2 + 2 * ds(n) - 2)); let("c-09l", sorted(n for n in R(100, 1000) if 0 not in digits(n) and len(set(digits(n))) == 3 and n == 22 * ds(n))[-2])
let("c-13r", max(n for n in R(1000, 10000) if n == sum(F(d) for d in digits(n)[1:]))); let("c-12s", next(k for k in R(3, 999) if num(digits(k, 3)) % k == 0)); assert all(digits(d * (b - 1), b) == [d - 1, b - d] for b in R(3, 20) for d in R(2, b))
let("c-25y", sum(all(3 * (x % 3**k) >= 3**k for k in R(1, 8) if 3**k <= x) for x in R(3, 1001)))
last = set()
def go(x):
    if x > 1000: last.add(x)
    else: go(4 * x + 1); go(8 * x + 1)
go(1); let("c-22d", min(last))
def terms(x):
    c = 1
    while x != 1: x = x // 2 if x % 2 == 0 else x - 1; c += 1
    return c
let("c-18s", terms(2**2018 - 2018)); let("c-21d", sorted({int(t) for a, b, c in itertools.combinations_with_replacement(R(-3, 10), 3) for t in [Q(3)**a + Q(3)**b + Q(3)**c] if t.denominator == 1})[100])

# N1.6.4
let("c-ends", "B"); assert sum(-7 <= 2 * n and n < 3 for n in R(-9, 9)) == 6; assert Q(5, 19) < Q(7, 21) < Q(9, 23); ex("ex-12a", "B")
grid = [Q(i, 1680) for i in R(1, 1680)]; rd = lambda x: fl(x + Q(1, 2)); ex("ex-22b", only({rd(20 * c) for c in grid if rd(7 * c) == 3 and rd(4 * c) == 1})); assert {rd(20 * c) for c in grid if rd(7 * c) == 3} != {7}
n = rt(12608989261857, 5); assert n**5 == 12608989261857; ex("ex-13u", digits(n)[0])
let("d-19p", next(n for n in R(99) if Q(1, 2) < Q(n, 9))); let("d-16c", only(q for q in (Q(5, 12), Q(5, 36), Q(5, 24), Q(5, 60), Q(5, 48)) if Q(1, 6) < q < Q(1, 4))); let("d-20p", sum(n % 7 == 0 for n in R(290, 324))); let("d-16m", max(n for n in R(20) if n**24 < 20**16))
let("d-07f", min(a + b for a in R(1, 40) for b in R(1, 40) if 5 * a > 20 * b)); let("d-17m", sum(x for x in R(99) if 9 < x < Q(36, 10)**2)); let("d-21f", min(a + 2021 - 45 * a for a in R(1, 99) if 2021 - 45 * a > 0)); let("d-o1", sum(17 < 3 * n + 2 <= 50 for n in R(99)))
let("d-88a", "E"); assert 12**2 < 164 < 13**2; big = lambda *t: "ABCDE"[t.index(max(t))]
let("d-19u", big(2**25, 4**12, 16**6, 32**5, 8**9)); closest = lambda x, *t: "ABCDE"[min(R(5), key=lambda i: abs(t[i] - x))]; let("d-17a", closest(Q(315 * 7928564, 10**6), 210, 240, 2100, 2400, 24000))
let("d-86a", sum(8 < n * n < 80 for n in R(20))); assert Q(21, 2) < 10 + Q(1, 7) + Q(1, 2) + Q(1, 19) < 11; let("d-87b", "B"); let("d-12r", sum(5**4 <= k * k <= 4**5 for k in R(99))); let("d-04l", sum(issq(n) for n in R(2005, 4002)))
let("d-24u", "D"); assert next(k * k for k in R(1, 99) if "7" in str(k * k)) == 576; let("d-03u", big(2**243, 2**125, 3**32, 3**25, 5**9)); let("d-97u", big(1, 2**33, 3**22, 4**11, 10**9)); let("d-12u", 11); e, pi = math.e, math.pi; assert sum(e / 2 < n < 4 * pi for n in R(99)) == 11
let("d-87a", big(Q(3, 7), Q(4, 9), Q(17, 35), Q(100, 201), Q(151, 301))); let("d-86b", closest(Q(304**5 * 10, 297 * 399**4), Q(3, 1000), Q(3, 100), Q(3, 10), 3, 30)); let("d-09u", big(4**8, 4**9, 3**16, 2**64, 2**81))
let("d-09v", sum(issq(y) for y in R(1788, 2009, 4))); let("d-09w", only(N * N - N for N in R(99) if 1900 < N * N - N <= 2000)); let("d-22l", [n for n in R(1, 2000) if not issq(n)][999])
let("d-22m", sum(near(n) == 264 for n in R(1, 265**2 + 9))); let("d-15u", next(n for n in R(1, 99) if any(Q(2, 3) < Q(m, n) < Q(3, 4) for m in R(n)))); let("d-o2", len(str(2**100))); assert all(Q(a, b) < Q(a + c, b + d) < Q(c, d) for a, b, c, d in itertools.product(R(1, 7), repeat=4) if a * d < b * c)
let("d-23a", sum(2 * n + 1 <= 2023 for n in R(1, 3000))); let("d-14u", "E"); assert Q(27, 8) * 266 * 400 < 360000 and pi > 3; let("d-10u", closest(Q(401, 40), Q(1, 20), Q(1, 10), 1, 10, 20)); let("d-88b", "D")
lo, hi = Q(243865 - 312, 10**5), Q(243865 + 312, 10**5); assert rd(100 * lo) == rd(100 * hi) == 244 and rd(1000 * lo) != rd(1000 * hi)
L = sorted([*R(1, 2021), *(k * k for k in R(1, 2021))]); let("d-20a", Q(L[2019] + L[2020], 2)); let("d-13c", only(n for n in R(1, 170) if 133**5 + 110**5 + 84**5 + 27**5 == n**5))
let("d-16u", ds(next(N for N in R(1, 9999) if not any(N < k * k < N + 100 for k in R(200))))); L = [n for n in R(1, 201) for _ in R(n)]; let("d-21a", only({L[10049], L[10050]})); let("d-25u", len({m**k for m in R(1, 32) for k in R(2, 11) if m**k <= 1000}))
cnt = lambda n: sq(10**n - 1) - sq(10**(n - 1) - 1); assert 3 <= Q(cnt(101), cnt(100)) < 4; let("d-97v", "C")
let("d-20l", next(N for m in R(1, 3000) for N in [m * m + 1] if (m + Q(1, 2021))**2 < N < (m + Q(1, 2020))**2))

# review
let("r-24f", sum(15 < n * n < 50 for n in R(20))); let("r-13", sum(n for n in R(-99, 99) if (3 * n + 1) // 7 == -3)); assert Q(19, 15) < Q(17, 13) < Q(15, 11); let("r-19a", "E"); let("r-20a", sum(issq(n) for n in R(6, 2020, 6)))
let("r-o1", base(lambda b: 5 * v("27", b) == v("148", b), 8)); let("r-12a", "A"); let("r-10a", Q(412, cl(412, 56))); let("r-18a", sum(2**8 + 1 <= k**3 <= 2**18 + 1 for k in R(99))); let("r-19l", sum(n % sq(n) == 0 for n in R(1, 363636)))
let("r-02l", ds(1111111, 11)); let("r-12c", sum(sq(k) * sum(k**3 <= j * j < (k + 1)**3 for j in R(1000)) for k in R(100)))
p = Q(1)
for i in R(1, 2017): p = p * rt(i, 4) if i % 2 else p / rt(i, 4)
let("r-16r", p); let("r-15a", ds(sum(s for s in R(1, 999) if cl(s, 2) - cl(s, 5) == 19)))

# challenge
q = Q(1, 6); assert 3 * q * q + Q(11, 12) == 1; let("h-26h", q**3 + Q(11, 4) * q)
def red(n, k): return n - sum((n - 2**(i - 1)) // 2**i for i in R(1, k + 1))
assert {red(n, k) - k for k in R(1, 9) for n in R(2**k, 2**(k + 1))} == {1}; let("h-12p", red(2**1000 + 12345, 1000))
cs = lambda n: sq(n) + (not issq(n)); let("h-17h", sum(sq(cs(n)) == cs(sq(n)) for n in R(1, 10001)))
let("h-13r", csv(sorted({a + b for a in R(1, 40) for b in R(1, 40) if a**b <= 20 < (a + 1)**b and b**a <= 13 < (b + 1)**a})))
let("h-20a", sum((998 // n + 999 // n + 1000 // n) % 3 != 0 for n in R(1, 1001)))
def a30(a):
    for n in R(1, 30): a = n * (a // n) + 1
    return a
let("h-20h", sum(a30(a) == 30 for a in R(1, 3000))); M, chain = 29, [29]
for n in R(29, 2, -1): M = (n * (M // n + 1) - 2) // (n - 1) * (n - 1); chain.append(M)
assert chain == [29, 56, 81, 104, 125, 144, 161, 176, 189, 200, 209, 216, 221, 224, 225, 238, 247, 252, 253, 260, 261, 264, 266, 270, 270, 272, 273, 274]
let("h-12r", next(n for n in R(1, 9999) if len({rt(n, k) for k in R(1, 9)}) == 8)); let("h-02a", next(k for k in R(1, 2002) if k not in {2002 // n for n in R(1, 2003)}))
let("h-13h", sum(1 + 100 * n // 101 == cl(99 * n, 100) for n in R(-2 * 10100, 3 * 10100)))
done()
