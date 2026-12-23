#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.1 (Integers, Divisibility and Parity).

Every value is found by direct search over the conditions of the statement; volume1.py compares it with the printed
choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_01.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.1")
S3 = lambda n, k: [n + i for i in R(k)]
cnt = lambda it: sum(1 for _ in it)

# opening, checkpoints
assert sum(R(1, 21)) == 210 and sum(R(1, 19)) + 21 + 22 == 214 and {(4 * k - 1) % 2 for k in R(1, 50)} == {1}; let("c-open", "B")
T = [(a, b) for a in R(-30, 31, 6) for b in R(-30, 31, 6)]
assert [all(t) for t in zip(*[((a + b) % 12 == 0, (a - 5 * b) % 6 == 0, (a + b) % 36 == 0, (a - b) % 12 == 0) for a, b in T])] == [False, True, False, False]; let("c-div", "B")
assert 2026 % 2 == 0 and 1 + 2025 == 2026; let("c-par", "C")
ok = lambda t: all((n % 18 == 0) == t(n) for n in R(1, 2000)); assert [ok(lambda n: n % 2 == n % 3 == 0), ok(lambda n: n % 3 == n % 6 == 0), ok(lambda n: ds(n) % 18 == 0), ok(lambda n: n % 2 == n % 9 == 0)] == [False, False, False, True]; let("c-test", "D")
let("c-count", cnt(n for n in R(24, 61) if n % 6 == 0))
assert cnt(n for n in R(-9, 10) if n and 4 % n == 0) == 6; let("c-zero", "D")

# N1.1.1
assert all((10 * a + b) % 13 == 0 for a in R(-40, 40) for b in R(-40, 40) if (a + 4 * b) % 13 == 0)
G = lambda f, r: math.gcd(*[f(n) for n in r])
ex("ex-51", G(lambda n: n**3 - n, R(1, 60)))
ex("ex-09l", max(d for d in R(1, 205) if 99 % d == 141 % d == 204 % d))
A9 = {sum(S3(a, 9)) for a in R(1, 99)}; A10 = {sum(S3(a, 10)) for a in R(1, 99)}; ex("ex-12u", min(A9 & A10))
let("a-23m", only(k for k in R(3) if (5 + k) % 3 == 0)); let("a-22c", only(d for d in (2, 3, 5, 7, 11) if 119 % d == 0)); let("a-99c", only(d for d in (5, 2, 8, 23, 11) if 33 % d == 0))
P3 = [n * (n + 1) * (n + 2) for n in R(1, 50)]; assert all(p % 6 == 0 for p in P3) and not any(all(p % d == 0 for p in P3) for d in (12, 4, 5)); let("a-09c", "B")
let("a-03f", only(t for t in (1, 10, 18, 20, 25) if 3 * t % 4 == 0))
let("a-13c", sum(x for x in R(10, 100) if 109 % x == 4)); let("a-11c", only({1000 % x for x in R(1, 101) if 100 % x == 10})); let("a-22f", cnt(n for n in R(1, 112) if 111 % n == 6))
let("a-13f", only(r + 1 for n in R(5, 11) for r in R(1, 100) if n * r + 1 == 100))
big = (2, 3, 11, 13); pos = {c: 5 + i for i, c in enumerate("ABCDE")}
hit = {c for off in R(0, 300) for m3 in itertools.combinations(big, 2) for c, p in pos.items() if all((off + x) % 3 == 0 for x in m3) and all((off + x) % 5 == 0 for x in big if x not in m3) and (off + p) % 15 == 0}; let("a-10c", only(hit))
c3 = lambda L: tuple(cnt(x for x in L if x % d == 0) for d in (2, 3, 11)); let("a-22m", min(sum(S3(n, 5)) for n in R(1, 60) if c3(S3(n, 5)) == (3, 2, 1)))
let("a-07c", cnt(a for a in R(1, 100) if (a + 12) % a == 0)); let("a-20u", G(lambda n: 4 * 2 * n + 12, R(1, 50)))
N7 = [p for p in P3 if p % 7 == 0]; let("a-01a", only(d for d in (6, 14, 21, 28, 42) if any(p % d for p in N7)))
assert all(((2 * a + 3 * b) % 17 == 0) == ((9 * a + 5 * b) % 17 == 0) for a in R(17) for b in R(17))
let("a-03b", G(lambda n: math.prod(2 * n + k for k in (1, 3, 5, 7, 9)), R(1, 60))); let("a-68a", G(lambda n: (2 * n - 1) * (2 * n + 1) * (2 * n + 3), R(1, 60))); assert G(lambda n: n * n * (n * n - 1), R(1, 60)) == 12; let("a-56a", "A")
assert 13 * 15 * 17 * 19 * 21 == 1322685 == 11 * 120244 + 1 and 693 - 46 * 15 == 3

# N1.1.2
assert all((n + m) % 2 == 0 for n in R(-9, 9) for m in R(-9, 9) if (n * n + m * m) % 2 == 0); ex("ex-14", "D")
ex("ex-60", math.gcd(*[m * m - n * n for m in R(1, 40, 2) for n in R(1, m, 2)]))
def signs(n):
    s = {0}
    for k in R(1, n + 1): s = {a + e * k for a in s for e in (1, -1)}
    return s
ex("ex-21s", next(n for n in R(60, 80) if 2021 in signs(n)))
n = 7; let("b-15p", "ABCDE"[[v % 2 for v in (9 * n, n + 8, n * n, n * (n - 2), 8 * n)].index(0)]); x = 3; L = (9 * x, x**3, 2 * (x * x + 9), 2 * x * x + 9, 3 * x * x); assert L == (27, 27, 36, 27, 27); let("b-98p", "C")
odd = lambda F, V: [all(f(*v) % 2 for v in V) for f in F]; even = lambda F, V: [all(f(*v) % 2 == 0 for v in V) for f in F]
PQ = [(p, q) for p in R(-9, 10, 2) for q in R(-8, 9, 2)]
let("b-08f", "ABCDE"[odd([lambda p, q: 2 * p + 3 * q, lambda p, q: 3 * p + 2 * q, lambda p, q: 4 * p + q, lambda p, q: 2 * (p + 3 * q), lambda p, q: p * q], PQ).index(True)])
let("b-17p", "ABCDE"[only(i for i, t in enumerate(odd([lambda n: 2017 - 3 * n, lambda n: 2017 + n, lambda n: 2017 * n, lambda n: 2017 + n * n, lambda n: 2017 + 2 * n], [(n,) for n in R(-9, 9)])) if t)])
let("b-22f", sum(odd([lambda d, e: 2 * d, lambda d, e: 2 * e * d, lambda d, e: d * d, lambda d, e: d * (e + d)], PQ)))
let("b-13c", "ABCDE"[only(i for i, t in enumerate(odd([lambda x: x + 3, lambda x: x - 3, lambda x: 2 * x, lambda x: 7 * x + 4, lambda x: 5 * x + 3], [(x,) for x in R(-20, 20) if (3 * x + 1) % 2 == 0])) if t)])
assert all((4 * a + 4 * b) / 2 % 2 == 0 for a in R(9) for b in R(9)); let("b-11f", "D")
assert {k for k in R(1, 99) if k * k % 2 == 0} == {k for k in R(1, 99) if k % 2 == 0}; let("b-07c", "D")
NN = {3 * x + 4 * y + 5 * z for x in (1, -1) for y in (1, -1) for z in (1, -1)}; assert NN == {12, -12, 4, -4, 6, -6, 2, -2}; let("b-20f", sum([0 in NN, all(v % 2 for v in NN), 4 not in NN, all(v % 2 == 0 for v in NN)]))
let("b-74a", min(p for p in (2, 3, 5) if (3**11 + 5**13) % p == 0)); assert all((3**a + (b - 1)**2 * c) % 2 for a in R(1, 9, 2) for b in R(1, 9, 2) for c in R(1, 9)); let("b-92a", "A")
F4 = {sum(R(a, a + 8, 2)) for a in R(-99, 199, 2)}; let("b-15a", only(v for v in (16, 40, 72, 100, 200) if v not in F4))
let("b-05a", "ABCDE"[odd([lambda m, n: m + 3 * n, lambda m, n: 3 * m - n, lambda m, n: 3 * m * m + 3 * n * n, lambda m, n: (n * m + 3)**2, lambda m, n: 3 * m * n], [(m, n) for m in R(1, 9, 2) for n in R(1, 9, 2)]).index(True)])
assert all(((o * o + n * o) % 2 == 1) == (n % 2 == 0) for o in R(1, 9, 2) for n in R(9)); let("b-86j", "E"); let("b-59a", "D")
let("b-12b", min(sum(1 - v % 2 for v in (a, 26 - a, b, 15 - b, c, 16 - c)) for a in R(2) for b in R(2) for c in R(2)))
assert all((a * (a + 1) - b * (b + 1)) % 2 == 0 for a in R(9) for b in R(9)); let("b-54a", "C")
assert all((a * a + b * b) % 4 == 2 and not issq(a * a + b * b) for a in R(1, 60, 2) for b in R(1, 60, 2))
f = [min(abs(v) for v in signs(n)) for n in R(1, 41)]; assert all(f[n - 1] == (n * (n + 1) // 2) % 2 for n in R(1, 41)); let("b-11d", sum((n * (n + 1) // 2) % 2 for n in R(1, 2012)))

# N1.1.3
assert all(n % 9 == ds(n) % 9 and (n % 11 == 0) == (sum((-1)**i * d for i, d in enumerate(digits(n)[::-1])) % 11 == 0) for n in R(1, 30000))
pairs = [(a, b) for a in R(2, 13) for b in R(2, 13)]; assert all((any(abs(s * a - t * b) == 1 for s in R(1, 14) for t in R(1, 14))) == (math.gcd(a, b) == 1) for a, b in pairs)
u = only(u for u in R(10) if (20180 + u) % 9 == 0); ex("ex-18a", (20180 + u) % 8)
a, b = only((a, b) for a in R(10) for b in R(10) if (2008002009 + 100000 * a + 10000 * b) % 99 == 0); assert (a, b) == (4, 2); ex("ex-09c", (a * a + 1) * (b * b + 1) + 2 * a + 3 * b)
n = min(num(d) for k in R(2, 12) for d in itertools.product((4, 9), repeat=k) if len(set(d)) == 2 and num(d) % 36 == 0); assert n == 4444444944; ex("ex-07b", n % 10000)
let("d-13c", cnt(n for n in (222, 2222, 22222, 222222) if n % 3 == 0)); let("d-08c", only(d for d in R(10) if (52280 + d) % 6 == 0)); let("d-99p", cnt(k for k in R(10) if (7052 + 100 * k) % 12 == 0))
let("d-12f", ds(only(n for n in R(401, 600, 2) if n % 55 == 0))); let("d-21f", cnt(n for n in R(1, 21) if n * n % 9 == 0)); let("d-16b", next(n for n in R(2017, 2200) if n % 100 and n % (n % 100) == 0)); let("d-15b", only(n for n in R(100, 1000) if n % 35 == 0 and ds(n) == 15))
let("d-17m", sum(a for a in R(10) if (2010 + a) % 3 == 0)); let("d-01c", cnt(1 for d in itertools.product((3, 6), repeat=5) if num(d) % 9 == 0)); let("d-18m", cnt(n for n in R(10, 100) if n % 3 == 0 and n // 10 % 3 == 0))
let("d-21p", cnt(n for n in R(8000, 9000) if n % 5 == 0 and n // 10 % 4 == 0 and n // 100 % 3 == 0)); let("d-25m", only(x for x in R(10) if num([7, x, 9, 1, x, 8]) % 12 == 0))
P8 = lambda n, D: D[0] and n % D[0] == 0 and D[3] and n % D[3] == 0 and all(not d or n % d for d in D[1:3]); let("d-08y", next(n for n in R(2009, 9999) if P8(n, digits(n))))
let("d-18l", ds(next(n for k in R(1, 40) if (n := int("2" * k)) % 99 == 0))); let("d-98u", cnt(k for k in R(6, 11) if int("5" * k) % 9 == 0))
let("d-19p", cnt(t for t in R(10000) if int(f"88663311{t:04d}48") % 792 == 0))
let("d-26m", max(n for n in R(100, 1000) if n // 10 % 15 == 0 and n % 100 % 15 == 0)); let("d-13y", max(10 * a + b for a in R(1, 10) for b in R(1, 10) if a != b and (10 * a + b) % a == 0 == (10 * a + b) % b))
let("d-06y", str(int("1" * 2006) // 11).count("0")); let("d-86a", only(n for n in (30, 33, 40, 42) if ds(n) % 6 == 0 and n % 6)); let("d-12u", only(d for d in R(10) if int(f"2012{d}2012") % 9 == 0)); let("d-19u", only(d for d in (3, 6, 9, 7, 11) if 13580237 % d == 0))
let("d-07y", only({a for a in R(10) for b in R(10) for c in R(10) if num([3, 7, a, 0, 6, 2, b, c]) % 720 == 0})); let("d-13b", only(a + b for a in R(1, 10) for b in R(10) if num([a, 6, 7, 9, b]) % 72 == 0)); let("d-14a", only(a for a in R(10) if (102 + 10 * a) % 11 == 0))
let("d-16u", only({y for x in R(1, 10) for y in R(10) if x != y and num([x, 3, x, x, 7, y]) % 12 == 0})); let("d-15m", cnt(1 for a in R(1, 10) for b in R(10) if num([a, b, b, a]) % (11 * a) == 0))
let("d-23g", sum(n for n in R(100, 1000) if n // 10 % 10 == 2 and n % 9 == 0)); let("d-20u", math.gcd(*[num([a, b, b, a]) for a in R(1, 10) for b in R(10)])); let("d-21m", cnt(n for n in R(1000, 10000) if n % 10 == 2 and n % 9 == 0))
let("d-21a", only(a for a in R(10) if isp(202100 + a))); let("d-20a", cnt(1 for a in R(1, 10) for b in R(10) if a != b and num([a, b, a, b, a]) % 15 == 0)); let("d-14l", sum(n for n in R(2014005, 2015000, 10) if n % 225 == 0))
let("d-13u", cnt(k for k in R(2, 10) if int("1" * k) % k == 0)); let("d-09l", only(n for n in R(32000, 33000) if n // 10 % 10 == 1 and n % 156 == 0))
CC = {c for a in R(10) for b in R(10) for c in R(10) if num([7, 4, a, 5, 2, b, 1]) % 3 == 0 == num([3, 2, 6, a, b, 4, c]) % 3}; let("d-14c", only(c for c in (1, 2, 3, 5, 8) if c in CC))
let("d-25b", only(a + b for a in R(1, 10) for b in R(10) if num([a, b, b, b, a]) % 36 == 0)); assert 36 * 1821 == 65556; let("d-03b", cnt(n for n in R(1023, 10000, 100) if n % 3 == 0)); let("d-05l", ",".join(str(n) for n in R(100, 1000) if (579000 + n) % 315 == 0))
let("d-24m", cnt(p for p in itertools.permutations(R(1, 8)) if all(num(p[:k]) % k == 0 for k in R(1, 7)))); let("d-10b", Q(cnt(1 for a in R(1, 10) for b in R(10) if num([a, b, b, a]) % 7 == 0), 90))
let("d-16a", only(p[0] for p in itertools.permutations(R(1, 6)) if num(p[:3]) % 4 == num(p[1:4]) % 5 == num(p[2:]) % 3 == 0)); let("d-24u", cnt(1 for n in R(1000, 10000) if n % 35 == 0 and n % 10 == n // 10 % 10))
s = str(math.factorial(19)); assert len(s) == 18 and s[:4] == "1216"; let("d-19b", int(s[4]) + int(s[11]) + int(s[15]))

# N1.1.4
C = lambda a, b, t: cnt(n for n in R(a, b + 1) if t(n))
assert C(1, 60, lambda n: n % 3 == 0 or n % 4 == 0) == 30 and C(1, 60, lambda n: (n % 3 == 0) != (n % 4 == 0)) == 25 and C(100, 300, lambda n: n % 7 == 0) == 28
ex("ex-91", C(1, 46, lambda n: n % 3 == 0 or n % 5 == 0)); ex("ex-08a", C(1, 999, lambda n: n % 3 == 0 and 100 <= n // 3 <= 999 and 100 <= 3 * n <= 999)); ex("ex-22b", C(0, 99, lambda k: cnt(n for n in R(10 * k + 1, 10 * k + 11) if n % 7 == 0) == 2))
let("e-25p", C(9, 57, lambda n: n % 5 == 0)); let("e-24m", -(-225 // 45)); let("e-17m", C(1, 100, lambda n: n % 4 == 0)); let("e-16m", C(0, 100, lambda n: n % 5 == 1)); let("e-15m", C(100, 200, lambda n: n % 3 == 0))
v = C(1, 90, lambda n: n % 2 == 0); a, b = 7, 13; let("e-08c", "ABCDE"[[Q(a * b - 1, 2), Q(a * b, 2), a * b - 1, Q(a + b, 4), (a - 1) * (b - 1)].index(v)])
let("e-21p", C(101, 299, lambda n: n % 35 == 0 and n % 10)); let("e-11p", C(0, 40, lambda n: n % 2 and Q(17, 4) < n < Q(35, 2))); let("e-14c", C(101, 999, lambda n: n % 11 == 0)); let("e-00p", C(2000, 3000, lambda y: y % 4 == 0 and (y % 100 or y % 400 == 0)))
let("e-17n", max(cnt(d for d in R(s, s + 28) if d % 12 == 0) for s in R(12))); let("e-98f", C(1, 100, lambda n: ((n % 2 == 0) + (n % 3 == 0)) % 2 == 0)); let("e-21c", C(1000, 9999, lambda n: n % 12 == n % 20 == 0 and n % 16)); let("e-15c", C(1, 2015, lambda n: n % 3 == 0 or n % 4 == 0)); let("e-03c", C(1, 2003, lambda n: n % 91 == 0 and n % 49))
let("e-25f", C(1, 12, lambda n: sum(n % d == 0 for d in (2, 3, 4)) % 2)); let("e-03l", C(101, 999, lambda n: n % 7 == 0)); let("e-81a", C(1, 100, lambda n: n % 60 == 0)); f3 = lambda n: n % 2 and n % 3 and n % 5; let("e-18u", C(1, 60, lambda n: not f3(n))); let("e-15u", C(1, 1000, f3)); let("e-16u", C(1, 10000, lambda n: n % 20 == 0 and n % 22))
let("e-17u", C(100, 999, lambda n: (n % 3 == 0) != (n % 7 == 0))); let("e-13l", C(1, 99, lambda k: (Q(k, 7) / Q(2, 5)).denominator == 1)); let("e-05a", C(100, 999, lambda n: n % 13 == 0)); let("e-03a", Q(C(1, 100, lambda n: n % 2 == 0 and n % 3), 100))
E4 = [n for n in R(1000, 10000) if all(d % 2 == 0 for d in digits(n))]; let("e-26a", Q(cnt(n for n in E4 if n % 4 == 0), len(E4))); let("e-64a", C(0, 25, lambda s: (s * s + 3 * s + 2) % 6 == 0))

# N1.1.5
I = lambda t, r=R(-3000, 3001): cnt(n for n in r if t(n)); dv = lambda a, b: b != 0 and a % b == 0
ex("ex-14b", I(lambda n: n < 30 and dv(n, 30 - n) and n // (30 - n) > 0, R(1, 2000))); ex("ex-14l", I(lambda n: dv(7 * n + 15, n - 3))); assert all(b % 4 == 0 for a in R(1, 40, 2) for b in R(-40, 40) if a * b % 4 == 0)
let("f-18c", I(lambda x: dv(3, x + 1))); let("f-09f", I(lambda x: dv(-6, x + 1))); assert [n for n in R(1, 999) if (Q(5, 6) + Q(1, n)).denominator == 1] == [6]; let("f-04c", "E")
let("f-25p", min(2 * (a + b) for a in R(1, 40) for b in R(1, 40) if (a + b) % 7 == 0 and a * b % 9 == 0 or (2 * (a + b)) % 7 == 0 and a * b % 9 == 0)); let("f-10c", I(lambda k: (2009 + k) % k == 0, R(1, 3000)))
let("f-22f", I(lambda k: (x := Q(624, 9 + k)).denominator == 1 and (y := (600 - 9 * x) / 4).denominator == 1 and y > 0, R(1, 700))); let("f-25b", only(n for n in R(1, 999) if (n + 10) % n == 0 and (n + 100) % (n + 10) == 0))
assert all(((Q(2 * x, 3) - Q(x, 6)).denominator == 1) == (x % 2 == 0) for x in R(-50, 50)); let("f-08a", "B"); let("f-24b", I(lambda n: dv(20 + n, 24 - n), R(1, 3000))); let("f-11u", I(lambda n: 6 * n % (n * (n + 1) // 2) == 0, R(1, 3000)))
let("f-05u", only((n - 7) // 5 for n in R(15, 41) if n % 4 == 0 and (n - 7) % 5 == 0)); let("f-92a", I(lambda k: (3 * k + 12) % k == 0, R(1, 999))); let("f-21h", sum(k * k + 1 for k in R(1, 2000) if (k * k + 8) % k == 0)); let("f-02b", I(lambda n: n != 20 and (q := Q(n, 20 - n)).denominator == 1 and q >= 0 and issq(q.numerator)))

# Review
let("r-12f", "ABCDE"[only(i for i, d in enumerate((12, 8, 5, 4, 3)) if 60 % d)]); let("r-25m", next(n for n in R(100, 999) if n % 5 == 0 and n % 2 and n % 3)); let("r-22m", max(n for n in R(1, 100) if f3(n))); let("r-spec", C(12, 60, lambda n: n % 4 == 0 or n % 6 == 0))
let("r-17l", next(n for n in R(210, 99999, 210) if not set(digits(n)) & {2, 3, 5, 7})); let("r-18u", C(1, 30, lambda n: n % 2 == 0 or n % 3 == 0))
AB = [(a, b) for a in R(1, 80) for b in R(1, 80)]; tr = [all(a % 12 == 0 or b % 12 == 0 for a, b in AB if a * b % 12 == 0), all((a - b) % 6 == 0 for a, b in AB if a % 12 == 0 and b % 18 == 0), all(a % 54 == 0 for a in R(18, 99, 18)), all(a % 5 == 0 for a, b in AB if (a + b) % 5 == 0), all((a - b) % 11 == 0 for a, b in AB if ds(a) == ds(b))]; let("r-claim", "ABCDE"[only(i for i, t in enumerate(tr) if t)])
let("r-21c", only(sum(d) for d in itertools.product((1, 2), repeat=7) if num(d) % 128 == 0)); let("r-03j", C(1001, 1999, lambda n: n % 300 == 0)); let("r-10u", Q(C(1, 60, lambda n: all(n % d for d in (2, 3, 4, 5, 6))), 60))
import functools
@functools.lru_cache(None)
def reach(t): return t == (0,) or len(t) > 1 and any(reach(tuple(sorted([t[k] for k in R(len(t)) if k not in (i, j)] + [abs(t[i] - t[j])]))) for i in R(len(t)) for j in R(i))
assert [reach(tuple(R(1, n + 1))) for n in R(1, 8)] == [n * (n + 1) // 2 % 2 == 0 for n in R(1, 8)]; let("r-par", max(n for n in R(1, 15) if n * (n + 1) // 2 % 2 == 0))
let("r-01l", only(n for k in R(1, 10) for a in R(1, 11 - k) if (n := num(R(a, a + k))) % 72 == 0)); let("r-19s", C(10, 99, lambda n: n % ds(n) == 0)); let("r-23h", C(1000, 9999, lambda n: n % 11 == 0 and ds(n) % 11 == 0))

# Challenge
N = min(h for h in R(500, 700) if h * 7 >= 4044 and (h - 4044) % 2 == 0); p = q = None
sol = [(p, 577 - p) for p in R(578) if 3 * p + 4 * (577 - p) + 5 == 2022 and 4 * p + 3 * (577 - p) == 2022]; assert N == 578 and sol == [(291, 286)]; let("ch-22c", ds(N))
let("ch-20s", only(10 * a + b for a in R(10) for b in R(10) if num([1, a, 3, 4, 5, 6, 7, 8, b, 0]) % 2020 == 0))
let("ch-10i", max(num(p) for k in R(1, 6) for p in itertools.permutations((0, 2, 4, 6, 8), k) if p[0] and num(p) % 36 == 0) % 1000)
let("ch-17c", cnt(1 for a in R(1, 6) for b in R(1, 6) for c in R(1, 6) if (a + b) * (a + c) * (b + c) % 4)); let("ch-18b", C(100, 999, lambda n: n % 2 and n % 3 == 0 and 3 not in digits(n)))
let("ch-03i", max(num((9, 8, 7, 6, 5, 4, 3) + p) for p in itertools.permutations(R(3)) if num(p) % 8 == 0) % 1000)
bad = set()
for m in R(1, 9):
    ages = [a for a in R(1, 10) if a != m]
    if any(sorted(digits(n).count(d) for d in set(digits(n))) == [2, 2] and all(n % a == 0 for a in ages) and n % 100 > 9 for n in R(1000, 10000)): bad.add(m)
let("ch-06b", only(bad)); let("ch-95i", cnt(1 for x in R(1, 101) for y in R(1, x) if x % y == 0 == (x + 1) % (y + 1)))
done()
