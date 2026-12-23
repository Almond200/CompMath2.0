#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.9 (Integrated Integer Problem Solving).

Values come from direct searches and simulations of the archive statements, not from the chapter's cases; volume1.py
compares them with the printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_09.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.9")
csv = lambda L: ",".join(map(str, L)); gcd = math.gcd; pos = lambda n: R(1, n + 1); P = math.prod; cube = lambda n: round(n ** (1 / 3)) ** 3 == n; pal = lambda n: str(n) == str(n)[::-1]; rev = lambda n: int(str(n)[::-1])
runs = lambda N, lo=1: [(a, k) for k in R(2, 2 * abs(N) + 2) for t in [2 * N - k * (k - 1)] if t % (2 * k) == 0 for a in [t // (2 * k)] if a >= lo]

# opening, N1.9.1
assert [n * n for n in R(32, 100) if digits(n * n)[0] == digits(n * n)[1] and digits(n * n)[2] == digits(n * n)[3]] == [7744]; let("c-open", "C"); assert not [n for n in R(32, 100) if n * n // 100 == n * n % 100]
ex("ex-14s", sum(issq(x + 10 * (x % 10) + x // 10) for x in R(10, 100)))
F = sp.factorint(999999995904); assert len(F) == 6 and sum(e > 1 for e in F.values()) == 2; ex("ex-22l", F[min(F)] + max(F))
low = lambda n: next(p for p in R(2, n + 1) if n % p == 0)
def end(n, k):
    for _ in R(k):
        if n < 2: return 0
        n -= low(n)
    return n
ex("ex-22h", sum(n for n in R(4000, 8200) if (n - 2 * 2022 == 2 if n % 2 == 0 else (n - low(n)) - 2 * 2021 == 2))); assert [n for n in R(2, 400) if isp(end(n, 22))] == [n for n in R(2, 400) if (n - 44 == 2 if n % 2 == 0 else n - low(n) - 42 == 2)]
let("c-first", "A"); assert [n for n in pos(44) if (s := n * (n + 1) // 2) > 99 and len(set(str(s))) == 1] == [36]
let("a-25f", min(n for n in pos(200) if issq(2025 + n))); let("a-03c", only(P(digits(n)) for n in R(10, 100) if n == 2 * ds(n))); let("a-97a", sum(n for n in R(14, 100, 7) if ds(n) == 10)); let("a-23c", only(a + b for a in R(100, 1000) if 10000 % a == 0 for b in [10000 // a] if 9 < b < 100 and "0" not in f"{a}{b}"))
let("a-07l", ds(10**55 - 55)); let("a-20c", sum(int("".join(p)) for p in itertools.permutations("12345"))); let("a-12f", ds(next(n for n in pos(9999) if P(digits(n)) == 1728))); sqs = {P(c) for c in itertools.combinations(pos(9), 6) if issq(P(c))}; assert len(sqs) == 2; let("a-13f", sum(map(math.isqrt, sqs)))
let("a-17p", sum(next(n for n in pos(999) if ds(n) == k) for k in pos(20)))
n, k = 2401, 0
while n: n -= n // low(n) if n > 1 else 1; k += 1
let("a-19h", k); best = [0, 0]
for n in R(2, 1000): best.append(max([0] + [1 + best[n - n // d] for d in (2, 3) if n % d == 0]))
let("a-24l", max(best)); let("a-17l", csv(only(list(R(a, a + k)) for k in R(2, 9) for a in pos(700) for v in [P(R(a, a + k))] if v // 10000 == 47 and v % 100 == 74 and v < 10**6))); let("a-17m", next(x for x in pos(999) if sum(x % n == 0 and x <= n * n for n in pos(x)) >= 9))
let("a-13l", max(n for n in pos(9999) if n % 10 and n * n >= 100 and issq(n * n // 100)))

# N1.9.2
ex("ex-02c", sum(6 % (k * k - k) == 0 and (k * (6 // (k * k - k)) + 7) % 5 == 0 for k in R(-9, 10) if k not in (0, 1))); ex("ex-18c", only(ds(n) for n in pos(20000) if 10 * P(digits(n)) == n * n + 6 * n - 2095))
let("c-dir", "B"); assert {n % 8 for n in R(80) if n * n % 8 == 1} == {1, 3, 5, 7}
let("b-19u", "B"); assert math.gcd(*[n for n in R(1000, 10000) if pal(n)]) == 11; let("b-15c", sum([m for m in pos(40) if m not in (5, 7, 9) and (21 + m) % 4 == 0][:3])); n = only(n for n in pos(999) if (Q(41, 42) + Q(1, n)).denominator == 1); assert n == 42; let("b-02a", "E")
let("b-13d", only({p + q + r for p in R(2, 30) for q in R(2, 12) for r in [p**q + 1] if isp(p) and isp(q) and sp.isprime(r)})); let("b-07l", next(n for n in R(999, 10**6, 999) if "9" not in str(n))); let("b-22l", next(n for n in R(99, 10**6, 99) if set(str(n)) <= set("02468")))
let("b-11u", only(x + y + math.isqrt(x * x - y * y) for x in R(10, 100) for y in [rev(x)] if 9 < y < x and issq(x * x - y * y))); let("b-11p", sum({f for x in R(-50, 200) for f in [x**3 - 7 * x * x + 16 * x - 10] if isp(f)})); let("b-91a", sum(any(isp(p) and pal(p) and n % p == 0 and isp(n // p) and pal(n // p) and 100 <= n // p < 1000 for p in R(10, 100)) for n in R(1000, 2001) if pal(n)))
exc = {4 * n * n + 4 * n + 6 for n in R(2, 700)}; assert min(exc) == 30; let("b-23p", sum(G for m in R(2, 700) for G in [3 * m * m + 2] if 3 * G - 2025 in exc) % 1000); assert all((n * n % 12 == 0) == (n % 6 == 0) for n in R(300)) and 36 % 12 == 0 != 6 % 12

# N1.9.3
assert [k for k in pos(20) if (2 + 8 * k) % 12 == 6] == list(R(2, 21, 3)) and not [k for k in pos(99) if (2 + 8 * k) % 12 == 7]
ex("ex-23p", sum((1001 * a + 110 * b) % (11 * b) == 0 for a in pos(9) for b in pos(9))); ex("ex-21s", sum(num(c) % 15 == 0 for k in pos(9) for c in itertools.combinations(pos(9), k))); let("c-dial", "D"); assert {(3 + 9 * k) % 12 for k in R(12)} == {0, 3, 6, 9}
let("c-o1", sum(n % 5 == 2 and n % 3 == 0 for n in R(10, 100))); let("c-97a", P(digits(max(num(c) for k in pos(9) for c in itertools.combinations(pos(9), k) if sum(x * x for x in c) == 50)))); let("c-26l", sum(d[2] == d[0] + d[1] and d[3] == d[1] + d[2] and d[4] == d[2] + d[3] for d in map(digits, R(10000, 100000))))
let("c-22p", len([1 for s in R(10, 32) for c in R(10, 22) if s * s % 10 == c**3 % 10])); let("c-25c", sum(m % (n - m) == 0 for N in R(2401, 2600) for m, n in [divmod(N, 100)] if n > m)); geo = [n for n in R(100, 1000) for a, b, c in [digits(n)] if b * b == a * c and len({a, b, c}) == 3]; let("c-09a", max(geo) - min(geo))
def fib(d): return [d] + [x for e in R(d[-1] + d[-2], 10) for x in fib(d + [e])]
let("c-13a", max(num(x) for a in pos(9) for b in R(10) for x in fib([a, b]))); M = [int("".join(p)) for p in itertools.permutations("2457")]; let("c-01a", only(b for a in M for b in M if a < b and b % a == 0)); let("c-09r", max(n for n in R(10, 100) if all(isp(rev(k * n)) for k in (1, 4, 5))))
let("c-05l", len([1 for m in R(10, 99) for n in R(m + 1, 100 - m) if f"{n - m:02d}"[::-1] == f"{m + n:02d}"])); bal = lambda n: any(2 * sum(c) == ds(n) for k in pos(len(str(n)) - 1) for c in itertools.combinations(digits(n), k)); a = next(a for a in pos(999) if bal(a) and bal(a + 1)); assert a == 549; let("c-16u", "E")
sub = lambda n: {int(str(n)[i:j]) for i in R(len(str(n))) for j in R(i + 1, len(str(n)) + 1)}; let("c-21p", sum(p for p in R(2, 10000) if all(map(isp, sub(p)))))

# N1.9.4
assert all(len(runs(N)) == sum(d % 2 for d in divs(N)) - 1 for N in pos(300)) and len(runs(2025)) == 14
ex("ex-73a", len(runs(100))); ex("ex-10u", only(n for n in (7, 14, 21, 28, 35) if math.factorial(n) % sum(pos(n)))); assert all((2 * math.factorial(n - 1) % (n + 1) != 0) == (n + 1 > 2 and isp(n + 1)) for n in pos(120))
let("c-gen", "B"); assert [len(runs(N)) for N in (32, 28, 45, 9)] == [0, 1, 5, 2]
let("d-02c", len(runs(75))); let("d-21c", len(runs(2021))); let("d-11u", len(runs(21))); let("d-08c", only(2 * a + k - 1 for a, k in runs(2008))); let("d-11c", only(a for a, k in runs(2011, -9999) if 1 < k - 1 < 2011)); let("d-03c", min(a for a, k in runs(2003, -9999) if k % 2 and k > 3))
let("d-75a", only({ds((10**(4 * n * n + 8) + 1)**2) for n in pos(6)})); let("d-08f", ds(1 + sum(10**k + 1 for k in pos(51)))); let("d-09c", ds(1001 * int("1" * 1111))); let("d-26u", ds((10**250 - 1)**2)); let("d-94a", ds(int("9" * 94) * int("4" * 94)))
assert not any(runs(2**k) for k in R(12)) and sum(R(-3, 5)) == 4

# N1.9.5
assert [n for n in R(12, 100, 4) if n - (10 * (n % 10) + n // 10) == 18] == [20, 64] and len(R(12, 100, 4)) == 22 and next(n for n in R(20, 9999, 20) if len(divs(n)) == 15) == 400
ex("ex-14a", only({n % 10 for n in R(10, 100) if P(digits(n)) + ds(n) == n})); ex("ex-18d", len({n for n in pos(2018) if (2019 - n) % 3 == 0 or cube(n)})); lg = sorted((2019 - n) * math.log(n) for n in pos(2018)); assert min(b - a for a, b in zip(lg, lg[1:])) > 1e-7
let("c-both", "A"); assert sum(issq(n) or cube(n) for n in pos(2000)) == 53
let("e-02f", sum(map(issq, R(100, 1000)))); let("e-09u", next(n for n in R(65, 9999) if issq(n) and cube(n)) - 64); let("e-08f", only({ds(x) + ds(1000 - x) for x in R(111, 890) if "0" not in f"{x}{1000 - x}"})); let("e-19c", min(c for a in pos(30) for b in R(a + 1, 40) for c in R(b + 1, 40) if issq(b - a) and issq(c - a) and issq(c - b)))
let("e-99c", sum(any(issq(n + e) and isp(n - e) for e in (1, -1)) for n in R(10, 100))); T = [a * b % 10 for a in pos(10) for b in pos(10)]; let("e-22m", min(T.count(d) for d in set(T))); let("e-o1", next(n for n in R(12, 9999, 12) if len(divs(n)) == 15)); let("e-19h", next(n for n in pos(999) if not any(pal(a) and pal(n - a) for a in R(n + 1))))
pw = {a**b for a in pos(60) for b in R(2, 12)}; npw = [n for n in pos(1100) if n not in pw]; assert npw[:6] == [2, 3, 5, 6, 7, 10] and npw[999] == 1042; let("e-05p", sum(d * d for d in digits(npw[999]))); let("e-24a", ds(next(b for b in R(721, 720**2 + 1) if 720**2 % b == 0))); let("e-o2", csv(n for n in R(10, 100) if n == 7 * ds(n)))

# review
let("r-79a", ds(max(n for n in R(100, 1000, 2) if pal(n)))); let("r-02a", P(digits(next(n for n in R(2003, 9999) if pal(n))))); let("r-14c", sum(issq(1275 - k) for k in pos(50))); let("r-24l", min(x for x in pos(2024) if cube(2024 - x))); let("r-90a", sum(len(divs(n)) % 2 for n in pos(49))); let("r-13c", max(n for n in R(1000, 2013) for d in [sorted(digits(n))] if d == list(R(d[0], d[0] + 4))))
let("r-18u", next(n for n in pos(999) if issq(2 * n) and cube(3 * n))); let("r-19c", max(n % ds(n) for n in R(10, 100))); let("r-14s", next(n for n in R(101, 999) if all(isp(int("".join(p))) for p in itertools.permutations(str(n))))); let("r-12c", ds(next(n for n in pos(99999) if P(digits(n)) == 2700))); let("r-12d", next(n for n in R(2016, 9999, 4) if ds(n) == 5))
let("r-21p", sum({p + 0 for n in R(2, 3000) for D in [divs(n)[:-1]] if len(D) > 2 and sum(D[:3]) == 57 for p in [D[1]]})); let("r-16h", sum({a * c for a in divs(48) for b in [48 // a] if a <= b and 240 % b == 0 for c in [240 // b] if c >= b} - {48, 240})); let("r-16l", min(Q(n, ds(n)) for n in R(100, 1000) if "0" not in str(n) and len(set(str(n))) == 3))
let("r-o1", sum(n % 6 == 0 and (issq(n) or cube(n)) for n in pos(1000))); assert all(((n * n - 1) % 24 == 0) == (gcd(n, 6) == 1) for n in R(300))

# challenge
let("h-24h", sum(set(str(P(10**e + 1 for e in c))) <= {"0", "1"} for c in itertools.combinations(pos(7), 3))); cit = [n + 1 for n in R(10000, 99999) if ds(n) % 17 == 0 == ds(n + 1) % 17]; let("h-20c", max(cit) - min(cit)); ev = set("02468"); let("h-07p", sum(set(f"{x}{3 * x}") <= ev for x in R(1000, 10000)))
zero = [n for n in R(10, 10**6) for s in [str(n)] if s.count("0") == 1 and s[0] != "0" and 9 * int(s.replace("0", "")) == n]; assert max(zero) == 70875; let("h-06u", len(str(max(zero)))); sig = lambda n: len(runs(n, -9999)); assert all(sig(n) == 2 * sum(d % 2 for d in divs(n)) - 1 for n in pos(80))
val = lambda e: sum(x * math.log(p) for x, p in zip(e, (3, 5, 7, 11))); let("h-19p", sum(min(([f - 1 for f in fs] for fs in [(1010,), (505, 2), (202, 5), (101, 10), (101, 5, 2)]), key=val))); let("h-21s", sum(x for x in R(-5000, 5001) if issq(x**4 + 6 * x**3 + 11 * x * x + 3 * x + 16)))
def sets(N, k, lo=3): return (1 if N >= lo else 0) if k == 1 else sum(sets(N // d, k - 1, d + 2) for d in divs(N) if d >= lo and d ** k < N)
let("h-23c", sum(sets(1001 * N, 5) for N in R(11, 100, 2) if N % 11)); let("h-19c", len({r * s * t for r in R(2, 10) for s in R(22, 100, 11) for t in R(202, 910, 101)})); b = 1995; let("h-95a", sum(a < b and b * b % a == 0 for a in divs(b * b)))
done()
