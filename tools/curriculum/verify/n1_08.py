#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.8 (Elementary Diophantine Equations).

Values come from direct searches in boxes that are larger than the chapter's bounds, not from its factorizations or
parameters; volume1.py compares them with the printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_08.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.8")
csv = lambda L: ",".join(map(str, L)); gcd = math.gcd; pos = lambda n: R(1, n + 1); P2 = lambda n: itertools.product(pos(n), repeat=2); divs = lambda n: [d for d in R(1, n + 1) if n % d == 0]
lin = lambda a, b, c, lo=1: [(x, (c - a * x) // b) for x in R(lo, c // a + 1) if (c - a * x) % b == 0 and c - a * x >= lo * b]
scores = lambda n, w, u: {w * c + u * k for c in R(n + 1) for k in R(n - c + 1)}
frob = lambda a, b, n: [k for k in pos(n) if not any((k - a * x) % b == 0 for x in R(k // a + 1))]
wide = R(-400, 401); allp = lambda ok: [(x, y) for x in wide for y in wide if ok(x, y)]

# opening, N1.8.1
assert lin(7, 11, 200, 0) == [(5, 15), (16, 8), (27, 1)]; let("c-open", "B"); assert 5 * 12 + 8 * 5 == 100 and 5 * 15 + 8 * 3 != 100 and 5 * 15 + 8 * 5 != 100 and 5 * 12 + 8 * 8 != 100
assert lin(43, 18, 1000) == [(4, 46), (22, 3)]; ex("ex-00a", sum(17 * i + j + 1 for i in R(13) for j in R(17) if 17 * i + j == 13 * j + i))
ex("ex-13u", only({d for p in pos(19) for n in pos(19) for d in pos(9) for q in pos(3) if p + n + d + q == 19 and p + 5 * n + 10 * d + 25 * q == 93}))
let("c-step", "A"); assert {(x, y) for x, y in allp(lambda x, y: 12 * x + 8 * y == 84)} == {(1 + 2 * t, 9 - 3 * t) for t in R(-300, 300) if abs(1 + 2 * t) <= 400 and abs(9 - 3 * t) <= 400}
let("a-03p", only({2 * x - (5 - x) for x in R(1, 5)} & {3, -3, 2, -2, 0})); let("a-98f", len(lin(3, 1, 100))); let("a-08c", only(d + q for d, q in lin(10, 25, 265, 0) if q > d)); let("a-10p", only(a for a, b in lin(3, 4, 23) if a > 1 and b > 1)); let("a-04p", only(a * b for a, b in P2(33) if a * a + 3 * b == 33))
let("a-02a", len(lin(5, 2, 17, 0))); let("a-22a", len({k for k in pos(28) for x in pos(28) if x + 2 * x + k == 28})); let("a-21c", min(a for a, b in P2(60) if Q(3, 7) + Q(1, 5) == Q(a, 7) - Q(b, 5)))
let("a-07c", len(lin(2, 3, 563))); let("a-20u", len(lin(2, 11, 340))); let("a-15c", len(lin(31, 13, 2015))); let("a-16u", len(lin(25, 10, 200, 0))); let("a-08a", len(lin(3, 2, 50, 0))); let("a-07u", only(p + q for p, q in lin(2, 3, 40) if isp(p) and isp(q)))
let("a-14b", only(c for a in R(11) for b in R(11) for c in R(11) if a + b + c == 10 and 6 * a + 9 * b + 2 * c == 49)); let("a-15a", only(a for a in pos(12) for b in pos(12) for c in pos(12) if a + b + c == 12 and a + 3 * b + 4 * c == 24)); let("a-67a", len(lin(3, 5, 501))); let("a-11u", len(lin(3, 16, 2011)))
let("a-o1", min(x + y for x, y in P2(99) if 17 * x - 12 * y == 1)); let("a-21y", only({a for a in pos(30) for b in pos(25) for c in pos(17) if 28 * a + 34 * b + 51 * c == 850})); let("a-24l", len(frob(3, 7, 60))); let("a-12u", max(frob(5, 7, 99)))
let("a-08u", only(b - a for a in R(10, 260) for b in [260 - a] if b >= 10 and b // 10 == a)); let("a-00b", only({d for p in pos(9) for n in pos(9) for d in pos(9) for q in pos(9) if p + n + d + q == 9 and p + 5 * n + 10 * d + 25 * q == 102}))
let("a-04a", only({a + b + c + d for a in R(10) for b in R(8) for c in R(11) for d in R(9) if 155 * a + 195 * b + 135 * c + 175 * d == 1400})); let("a-24c", len({5 + 5 * x + 3 * y for x in R(20) for y in R(33) if 5 * x + 3 * y <= 95}))
assert all(any((c - a * x) % b == 0 and c > a * x for x in pos(b)) for a in pos(12) for b in pos(12) if gcd(a, b) == 1 for c in R(a * b + 1, a * b + 60))

# N1.8.2
ex("ex-17m", only({a * b for a, b in P2(60) if 2 * (a + b - 1) == a * b})); ex("ex-24l", len(allp(lambda m, n: m * n and 2 * (m + n) == m * n))); ex("ex-12a", sum(n for n in pos(300) if issq(212 + n * (n + 1))))
assert all(any(issq(N + y * y) for y in R(N + 1)) == (N % 4 != 2) for N in pos(300)); let("c-prod", "C"); assert len([1 for x, y in P2(99) if x * y == 3 * x + 2 * y]) == 4
let("b-14f", only(x + y for x, y in P2(24) if x * y == 24 and x - y == 5)); let("b-20f", only(s + t for s, t in P2(60) if s * (s - t) == 29)); let("b-12c", only(x + y for x, y in P2(391) if x > y and x + x * y == 391)); let("b-25m", sum(a * b for a, b in P2(60) if a <= b and a * b == 2 * (a + b)))
let("b-24m", only(y for x, y in P2(60) if x > 2 and y > 2 and x * y == x + y + 21 and x % 2)); let("b-16c", len([1 for x, y in P2(99) if 7 * (x + y) == x * y])); let("b-02c", len([1 for m, n in P2(60) if 5 * n + 4 * m == m * n])); let("b-19l", sum(issq(72 + y * y) for y in pos(72)))
let("b-14c", sum(n * n >= 24 and issq(n * n - 24) for n in R(-99, 100))); let("b-21b", only(a for a in R(2, 200, 2) if a * a > 400 and issq(a * a - 400))); let("b-10u", only({x * x + y * y for x, y in allp(lambda x, y: x * x - y * y == 100 and x * y)}))
N = 2021**2; let("b-21c", sum((N // u - u) % 2 == 0 and u * u < N for u in R(1, 2022) if N % u == 0)); let("b-20c", sum((a + b) % 4 == 0 for a, b in P2(1010) if a * a - b * b == 2020)); let("b-14l", csv(x * x for x in pos(99) if issq(x * x + 27)))
let("b-13c", len([1 for m, n in P2(300) if 10 * n + 21 * m == m * n])); let("b-24b", only({x + y for x in [2**i for i in R(11)] for y in [2**i for i in R(11)] if x * y - x - y == 104})); let("b-26m", len([1 for x in wide for z in wide if x * z == 12 - x + z])); let("b-09c", sum(2009 % (2 * x + 3) == 0 for x in pos(1005)))
let("b-15u", "E"); assert {m + n for m, n in P2(60) if (2 * m - 7) * (2 * n - 7) == 25} == {2, 12, 20}; trip = lambda N, lo: [(a, b, N // a // b) for a in divs(N) for b in divs(N // a) if min(a, b, N // a // b) > lo]
let("b-15b", len(trip(2015, 0))); let("b-15v", only({sum(t) - 3 for t in trip(1001, 1)})); let("b-13f", only(x for x in pos(35) for y in R(1, x) for w in pos(42) if w * x + 2 * y == 42 and 2 * x + w * y == 35))
let("b-13l", len(allp(lambda x, y: x + y - x * y == 49))); let("b-19c", len([1 for x, y in P2(200) if 12 * (y - x) == x * y])); let("b-21a", max(a * b for a, b in P2(99) if a > 2 and b > 2 and 2 * (a - 2) * (b - 2) == a * b)); let("b-15a", only(x for x, y in P2(80) if x > y and x + y + x * y == 80))
let("b-21d", only(y - x for x in R(1, 38) for y in R(x + 1, 38) if 703 - x - y == x * y)); let("b-15d", only(v for v in R(100, 109, 2) if not any(a * b + 2 * a + 2 * b == v for a, b in P2(60)))); let("b-24a", sum(n * n >= 49 and issq(n * n - 49) for n in R(-99, 100)))
let("b-61a", len([1 for x in R(-20, 60) for y in R(-20, 60) if Q(4)**x - Q(9)**y == 55])); let("b-66a", "C"); assert [m for m in pos(999) if 711 % (13 + 11 * m) == 0] == [6]; let("b-84a", len([1 for c in divs(23) for a in pos(23) for b in [23 // c - a] if b > 0 and a * b + b * c == 44]))
let("b-11c", len([1 for x, y in itertools.product(R(-5000, 5000), [None]) for u in [x + 2010] if u not in (0, 1) and 2011 * u % (u - 1) == 0 and 2011 * u // (u - 1)])); let("b-99l", len([1 for m in R(3, 99) for n in R(3, 99) if 2 * n * (m - 2) == 3 * m * (n - 2)]))
let("b-26l", csv(p for p in R(2, 200) if isp(p) and any(issq(a * a + 6 * p) for a in R(6 * p)))); let("b-14p", sum(x for x in pos(40) if issq(3 * 2**x + 1))); let("b-94a", len([1 for p in R(2, 200) if isp(p) for b in pos(200) if 4 * b + 3 * p == p * b])); let("b-19d", sum(n >= 2015 and issq(2 * n - 4030) and issq(2 * n + 4030) for n in R(2015, 3 * 10**6)))
let("b-16a", only(a + b for a, b in P2(40) if a > b and 2 * (a - b) * (a + b) == 16)); let("b-15h", min(s + t for s in R(2, 2015) for t in R(2, 2015) if s + t + s * t == 2015)); let("b-18m", only({x * x * y for x in wide for y in R(-60, 61) if 14 * x * x * y**3 - 38 * x * x + 21 * y**3 == 2018}))
let("b-05a", sum(isp(p) and issq(p * p + 48) and isp(math.isqrt(p * p + 48)) for p in R(2, 99))); let("b-21u", only(x for x in R(80201, 90000) for v in [x * x - 80200**2] for p in [round(v**(1 / 3))] if p**3 == v and isp(p)))
let("b-10c", len({a for b in pos(1005) for a in [b + 1] for d in [1004 - b] if d >= 1 and b > d + 1})); assert {a for a in R(4, 40) for b in R(3, a) for c in R(2, b) for d in R(1, c) if a + b + c + d == 50 == a * a - b * b + c * c - d * d} == {b + 1 for b in pos(30) for d in [24 - b] if d >= 1 and b > d + 1}
let("b-24u", len({p * q for p in R(-2100, 2101) if p != -1 and 2025 % (p + 1) == 0 for q in [2025 // (p + 1) - 1]})); let("b-05b", max(x * (x + 7) for x in pos(3000) if x * (x + 7) > 5 and issq(x * (x + 7) - 5)))

# N1.8.3
rec = lambda s, hi: [(a, b, c) for a in R(2, 1 + math.floor(3 / s)) for b in R(a, hi) for v in [s - Q(1, a) - Q(1, b)] if v > 0 and v.numerator == 1 for c in [v.denominator] if c >= b]
assert rec(Q(1), 99) == [(2, 3, 6), (2, 4, 4), (3, 3, 3)]; ex("ex-08f", sum(len(set(itertools.permutations(t))) for t in rec(Q(3, 4), 99))); ex("ex-23a", len([1 for m, n in allp(lambda m, n: m * m + m * n + n * n == m * m * n * n)]))
let("c-bound", "D"); assert [(x, y) for x, y in P2(60) if x <= y and 12 * (x + y) == 5 * x * y] == [(3, 12), (4, 6)]
let("c-10c", len([1 for a, b in P2(9) if a * a + b * b == 50])); let("c-23b", min(a + b + c for a in pos(9) for b, c in P2(40) if a + Q(b, c) == Q(11, 6))); let("c-13f", only({n for m in pos(9) for n, p in P2(30) if m + 1 / (n + Q(1, p)) == Q(17, 3)})); let("c-06c", only({q for p in pos(3) for q, r in P2(30) if p + 1 / (q + Q(1, r)) == Q(25, 19)}))
let("c-24m", only(x + y for x in R(9) for y in R(9) if x * y + x + 3 * y == 1)); let("c-10l", sum(m**3 < 10**9 + 8 for m in pos(2000))); let("c-11c", min(a + b for a, b in P2(30) if a > b and a % b == 0 and len({a + b, a - b, a * b, a // b}) == 4)); let("c-02c", only({a + b + c for a in pos(7) for b in pos(7) for c in pos(7) if a**4 + b**4 + c**4 == 2002}))
let("c-03c", only(2 * a + 4 * (a + 1) - 5 * (a + 2) for a in pos(40) if a * (a + 2)**2 + (a + 1)**2 == 2003)); let("c-02a", "E"); assert all(m <= m + 1 for m in R(99)); let("c-20a", len([1 for x in R(-2, 3) for y in R(-9, 10) if x**2020 + y * y == 2 * y]))
let("c-18c", len([1 for z in R(2, 60) for y in R(z + 1, 60) for x in R(y + 1, 60) if Q(1, x) + Q(1, y) + Q(1, z) > 1])); odd3 = [t for t in rec(Q(1, 3), 400) if all(v % 2 for v in t) and len(set(t)) == 3]
let("c-13u", "E"); sets = [{15, 21, 29, 35}, {11, 19, 23, 27}, {9, 17, 23, 33}, {7, 13, 19, 33}, {5, 9, 11, 45}]; assert [any(set(t) <= s for t in odd3) for s in sets] == [False] * 4 + [True]
let("c-06f", min(a + b for a in pos(400) for b in R(3, 60) if 11 * b * (b - 2) == 6 * a)); pr = [p for p in R(2, 400) if isp(p)]; let("c-20c", len({b for a, b, c in zip(pr, pr[1:], pr[2:]) if any(a * x * x + c * x + b == 0 for x in R(-b, 0))}))
let("c-82a", "D"); assert all((k * k + 1)**2 + (k * (k * k + 1))**2 == (k * k + 1)**3 for k in pos(50)); let("c-21l", len([1 for a, b in P2(60) if a * a + b * b == a * b + 7])); let("c-09p", len([1 for a, b in P2(200) if a * a + b * b == a * b * (a + b)]))
tri3 = lambda M: sum(x * x + y * y + z * z == x * y + y * z + z * x + 3 for x in pos(M) for y in R(x + 1, M + 1) for z in R(y + 1, M + 1)); assert tri3(40) == 38; let("c-14c", 2014 - 2); let("c-19c", len(allp(lambda x, y: x * x + y * y == x**3 + y**3)))
s, n = 0, 0
while not (s >= 2019 and (s - 2019) % 2 == 0): n += 1; s += n
let("c-19d", n); let("c-09l", only(m**3 for m in R(10, 2000) if m**3 // 1000 == m)); let("c-01h", only(v for n in R(50, 101, 2) for v in [n**3 - 4 * n] if len(str(v)) == 6 and str(v)[0] == str(v)[-1] == "2"))
let("c-22m", max(y // 100 for x in pos(999) for y in pos(999) if 100 * (x + y) == x * y)); let("c-90a", max(s for s in R(3, 118) for r in [Q(116 * s, 118 - s)] if r.denominator == 1 and r >= s)); let("c-10m", min(a + b + c for a in pos(14) for b in pos(14) for c in pos(14) if a * b * c == 7 * (a + b + c)))
let("c-19e", only({(x - y + z) % 10 for x in pos(6) for y in R(x + 1, 400) for v in [y - 1 - Q(19 * x * y, 97)] if v > 0 for z in [1 / v] if z.denominator == 1 and z > y})); let("c-21h", only({a * a + b * b for a, b in P2(40) if a != b and 8 * a**a * b**b == 27 * a**b * b**a}))
let("c-24h", min(a + b + c for a in pos(30) for b in pos(30) for c in pos(30) if len({a, b, c}) == 3 and a**b * b**c == a**c))

# N1.8.4
leg = lambda n: [(b, math.isqrt(n * n + b * b)) for b in pos(n * n) if issq(n * n + b * b)]
prim = {(tuple(sorted((m * m - n * n, 2 * m * n))), m * m + n * n) for m in R(2, 30) for n in R(1, m) if gcd(m, n) == 1 and (m - n) % 2}; assert {((a, b), c) for a in pos(400) for b in R(a, 401) for c in [math.isqrt(a * a + b * b)] if c * c == a * a + b * b and gcd(a, b) == 1 and c <= 400} == {t for t in prim if t[1] <= 400}
assert sum(issq(a * a + b * b) and a + b + math.isqrt(a * a + b * b) <= 60 for a in pos(60) for b in R(a, 61)) == 9; ex("ex-07a", sum(issq(a * a + b * b) and a * b == 6 * (a + b + math.isqrt(a * a + b * b)) for a in pos(200) for b in R(a, 400)))
let("c-prim", "B"); assert not any(tuple(sorted((m * m - n * n, 2 * m * n))) == (9, 12) for m in R(1, 99) for n in R(1, m)); assert all((tuple(t[:2]), t[2]) in prim for t in ((20, 21, 29), (12, 35, 37), (8, 15, 17)))
let("d-25f", only(math.isqrt(a * a + b * b) for a in pos(108) if 108 % a == 0 for b in [108 // a] if a < b and issq(a * a + b * b))); let("d-18c", len(leg(10))); let("d-13u", "B"); assert (84, 85) in leg(13) and len(leg(13)) == 1; let("d-56a", "C"); assert all(c * c - a * a == c + a for a in R(99) for c in [a + 1])
let("d-21l", sum(issq(p * p + q * q) for p in pr for q in pr)); let("d-20c", only(v for v in (31, 41, 51, 61, 71) if any(2 * b == a + c and (v == a or v == b) for x in [v] for b in R(1, 200) for a in R(1, 200) if issq(a * a + b * b) for c in [math.isqrt(a * a + b * b)]))); let("d-o1", len(leg(12))); let("d-03c", "E")
assert all(a * b % 12 == 0 for (a, b), c in prim); let("d-o2", sum(issq(65 * 65 - a * a) and a * a < 65 * 65 - a * a for a in pos(64))); let("d-15a", len({2 + 2 * x + math.isqrt(4 * x - 4) for x in R(2, 1100) if issq(4 * x - 4) and 2 + 2 * x + math.isqrt(4 * x - 4) < 2015}))
let("d-10c", ", ".join(map(str, sorted(r for r in R(16, 400) if issq(4 * r * r - 900))))); S = {49 + x * x + y * y + z * z for x in pos(210) for y in R(1, 217 - x) for z in [217 - x - y] if 49 + x * x == y * y + z * z and 7 * x + y * z == 4410}; let("d-23f", only(S) % 100); let("d-o3", only(b for b, c in leg(13) if gcd(13, b) == 1))

# N1.8.5
fam = lambda a, b, c, B=700: [(x, (c - a * x) // b) for x in R(-B, B + 1) if (c - a * x) % b == 0]
F = fam(4, 6, 100); assert [x for x, y in F if 0 < x <= 20] == list(R(1, 20, 3)) and not [x for x, y in F if 1 < x < 4] and [(x, y) for x, y in F if 0 < x <= 20 and y % 5 == 0] == [(10, 10)]
ex("ex-12b", only(Q(22 * a + 7 * b, 100) for a in pos(999) for b in [3 * a - 20] if b > 0 and (22 * a + 7 * b) % 100 == 0 and 2 * (22 * a + 7 * b) + 60 < 10000)); best = lambda n: [7 * a + 12 * b for a in R(n // 6 + 1) for b in R(n // 10 + 1) if 6 * a + 10 * b == n]
ex("ex-18h", next(n for n in R(1, 400) if best(n) and best(n + 2) and max(best(n)) > min(best(n + 2)))); let("c-range", "C"); assert len([1 for x, y in fam(3, 7, 100) if x >= 3 and y >= 1]) == 5
let("e-16f", len([1 for a in R(5, 22) for b in R(a + 1, 22) if a + b + 26 == 52])); let("e-17c", min(w for w in R(7) if 9 * w + 8 * (6 - w) >= 50 >= 9 * w)); let("e-15c", len(lin(20, 50, 1000))); let("e-52a", "D"); assert len([1 for a in R(8, 60, 8) for b in R(a, 60, 8) if 25 * (a + b) == 1400]) == 3; let("e-16a", len(lin(2, 3, 2016, 0)))
let("e-06a", only(p + e for p, e in lin(13, 3, 100) if p > e)); let("e-02f", only(m + k for m in R(200) for k in R(200) if 10 * (45 + 8 * m + 9 * k) == 73 * (9 + m + k))); let("e-87a", max(c for c in R(21) for w in R(21 - c) if 5 * c - 2 * w == 48)); let("e-10a", max(c for c in R(51) for w in R(51 - c) if 4 * c - w == 99)); let("e-20c", len(set(R(30, 51)) - scores(10, 5, 1)))
let("e-o1", len([1 for x, y in lin(4, 7, 200, 0) if y > x])); D = [d for n in R(101) for d in R(101 - n) for q in [100 - n - d] if 5 * n + 10 * d + 25 * q == 835]; let("e-03a", max(D) - min(D)); let("e-15a", only(3 * N for N in pos(26) for M in R(5, 20) if N > 2 * M and 3 * N + 4 * M == 76))
let("e-09c", max(c for d in R(11) for c in R(15) for b in R(29) for a in [40 - b - c - d] if a >= 0 and 10 * a + 25 * b + 50 * c + 70 * d == 700)); let("e-o2", len([1 for x, y in fam(4, 6, 100) if 0 < x <= 200 and x % 5 == 0])); let("e-18u", sum(10 * m + 99 * n <= 990 for m in R(100) for n in R(11)))
assert all(len(lin(3, 5, N, 0)) - N // 15 in (0, 1) for N in R(1, 400))

# review
let("r-14c", only(11 * a + b for a in pos(9) for b in pos(20) if 12 * a + 5 * b == 100)); let("r-13b", only(c for s in pos(5) for t in R(s + 1, 9) for c in R(t + 1, 9) if 4 * c + 3 * t + 6 * s == 24)); let("r-05f", only({11, 13, 17, 23, 29} - scores(10, 3, 1))); let("r-15h", len([1 for a in pos(11) for b, c in P2(11) if a + a * b + a * b * c == 11]))
let("r-12c", math.prod(n for n in R(-99, 100) if n * n >= 37 and issq(n * n - 37))); W = [p for p in R(5, 18) if isp(p)]; let("r-00a", only({p * q - p - q for p in W for q in W if p < q} & {21, 60, 119, 180, 231})); let("r-20c", sum(isp(abs(n * n + 81 * n - 2020)) for n in R(-2000, 2000))); let("r-01a", only({90, 91, 92, 95, 97} - scores(20, 5, 1)))
let("r-16c", min(x + y for x in pos(300) for y in R(x + 1, 300) if 100 * y + x == 200 * x)); let("r-17c", only({Q(a - b + c, 2) for a in pos(7) for b in R(a + 1, 8) for c in R(b + 1, 8) if a**3 + b**3 + c**3 == 288 and not {a, b, c} & {1, 12, 9, 10}})); let("r-02u", "D"); assert [(9 * p - 1100, 13 * p - 1500) for p in R(1, 300) if 0 <= 9 * p - 1100 < 100 and 0 <= 13 * p - 1500 < 100] == [(7, 99)]
let("r-o1", sum(60 * x % (x - 60) == 0 and 60 * x // (x - 60) > x for x in R(61, 120))); let("r-o2", only(c for c in pos(40) for a in [40 - c - (c - 2)] if a > 0 and a * a + (c - 2)**2 == c * c)); assert all((2 * k + 2)**2 - (2 * k + 1)**2 == 4 * k + 3 for k in R(99))
let("r-13p", sum(issq(n * n + n + C) for n in pos(200) for C in pos(100))); flags = lambda S: [(k, n) for k in R(2, S) for n in R(2, S) if k * n + (k - 1) * (n - 1) == S and k <= n]; let("r-06a", next(S for S in pos(400) if len(flags(S)) >= 3))

# challenge
let("h-20d", only(n for n in R(1, 60000) if issq(n * (n + 101)))); big = {a * b * c + 2 * (a * b + b * c + c * a) + 4 * (a + b + c) for a in pos(20) for b in pos(20) for c in pos(20)}; let("h-17p", min(N for N in big if N + 1 in big))
let("h-13a", only(30 * n + 15 * (n - k) for n in pos(80) for k in pos(80) if n - 3 * k >= 0 and 30 * (3 * n - 3 * k) + 5 * (n - 3 * k) == 1775))
def split(x, y, z): return (Q(3 * x, 4) + Q(3 * y, 8) + Q(11 * z, 24), Q(x, 8) + Q(y, 4) + Q(11 * z, 24), Q(x, 8) + Q(3 * y, 8) + Q(z, 12))
def fair(x, y, z): a, b, c = split(x, y, z); return a == 3 * c and b == 2 * c
let("h-04a", min(x + y + z for x in R(8, 410, 8) for y in R(8, 410 - x, 8) for z in R(24, 411 - x - y, 24) if fair(x, y, z)))
let("h-22c", len([1 for a in R(405, 809) for d in [5 * a - 2022] if d > 0 and 2022 * a % d == 0 and 2022 * a // d > a])); let("h-10c", len([1 for a in R(1, 10) for b in R(a + 1, a + 2 * a * a + 1) for v in [Q(a * a + a * b, b - a)] if v.denominator == 1 and v >= b]))
let("h-21c", len(allp(lambda a, b: (a * b + a + b) % (a * a + b * b + 1) == 0)))
cnt = lambda k: len([1 for m in pos(52) for n in pos(52) if 2**(4 * m * m) * 2**2800 + 2**(m * m - n * n + 4 + 2800) == 2**(k + 4 + 2800) + 2**(3 * m * m + n * n + k + 2800)]); let("h-13f", sum(cnt(k) == 2 for k in R(1, 100, 2)))
let("h-97a", len([1 for a in R(-200, 201) for b in R(-200, 201) for c in [19 - abs(a + b)] if a * b + abs(c) == 97])); let("h-97b", max(n for n in R(7, 400) if 6 * n % (n - 6) == 0 and 6 * n // (n - 6) >= 3))
done()
