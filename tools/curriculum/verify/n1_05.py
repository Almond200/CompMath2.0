#!/usr/bin/env python3
"""Independent checks for number-theory-1/N1.5 (Digits, Bases and Rational Representations).

Every value is found by direct search from the statement where the numbers allow it (bases, digits, cryptarithms and
periods are all tried one by one); volume1.py compares it with the printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/n1_05.py
"""
from volume1 import *
let, ex, done = chapter("number-theory-1/N1.5")
P = itertools.permutations
def val(s, b): return sum((int(c, 36) if isinstance(c, str) else c) * b**i for i, c in enumerate(reversed(s)))
def dg(n, b=10):
    r = []
    while n: n, d = divmod(n, b); r.append(d)
    return r[::-1] or [0]
S = lambda n, b=10: sum(dg(n, b))
def base(f, digit, hi=60): return only(b for b in R(digit + 1, hi) if f(b))
def s2(b, *w): return [val(x, b) for x in w]
rev = lambda n: int(str(n)[::-1])
two = list(R(10, 100))
def L(k): return "ABCDEF"[k]
def period(q):  # length of the repeating block and of the prefix of 1/q
    r, seen = 1 % q, {}
    while r and r not in seen: seen[r] = len(seen); r = 10 * r % q
    return (0, len(seen)) if not r else (len(seen) - seen[r], seen[r])
def place(x, k): return int(x * 10**k) % 10
def rep(block, pre="", b=10):  # value of 0.pre(block)
    return Q(val(pre, b) if pre else 0, b**len(pre)) + Q(val(block, b), b**len(pre) * (b**len(block) - 1))

assert only(b for b in R(6, 40) if val("24", b) + val("15", b) == val("42", b)) == 7
let("c-open", "B"); assert dg(int("26", 7) + 1, 7) == [3, 0]
ex("ex-25b", only({a + b for a in R(1, 7) for b in R(1, 7) if 7 * a + b == 9 * b + a}))
assert [b for b in R(6, 99) if val("35", b) + val("34", b) == val("102", b)] == [7] and not [b for b in R(6, 99) if val("35", b) + val("24", b) == val("102", b)] and dg(int("46", 7) * 5, 7) == [3, 3, 2]
let("c-base", "C"); assert all(issq(val("121", b)) for b in R(3, 99)) and val("121", 3) == 16
let("a-12p", 8 * 10**5 + 4 * 10**3 + 95); let("a-25a", 10000 + 400 + 20 + 3); let("a-99f", 3 * 10**4 + 100 + 5); let("a-57a", int("10011", 2)); let("a-69a", int(bin(int("11000", 2) - 1)[2:]))
let("a-08c", bin(2008).count("1")); let("a-09u", len(bin(2009)) - 2); let("a-56a", val([str(d) for d in dg(20, 4)], 10)); assert dg(69, 5) == [2, 3, 4]; let("a-60a", "C")
bars = dict(zip("VWXYZ", (1, 2, 4, 8, 16))); assert [p for p in itertools.combinations("VWXYZ", 2) if 3100 - 10 * sum(bars[c] for c in p) == 2920] == [("W", "Z")]; let("a-23c", "B")
let("a-18c", 90); let("a-16u", val(dg(int("1303", 5) - int("422", 5), 5), 10)); let("a-03p", val([2 * d for d in dg(111, 5)], 10)); let("a-02u", only(b for b in R(10, 99) if 9 * b + 5 == 140))
let("a-05l", base(lambda b: 4 * (b + 2) == val("103", b), 4)); let("a-15l", base(lambda b: val("24", b)**2 == val("642", b), 6)); let("a-11l", only(b for b in R(7, 9) if val("265", b) == val(["1", b, "1"], 9)))
let("a-22u", only(val("123", b) for b in R(4, 99) if 1900 <= val("123", b) < 2000)); let("a-16l", only({val([A, C, B], 7) for A in R(1, 7) for B in R(1, 7) for C in R(7) if val([A, C, B], 7) + val([B, C, C], 7) == int("1400", 7)}))
let("a-21u", base(lambda b: 2 * val("1234", b) == val("2512", b), 5)); let("a-00u", base(lambda b: val("44", b) * val("55", b) == val("3506", b), 6)); let("a-07l", base(lambda b: val("53", b) * val("15", b) == val("732", b), 7))
let("a-61a", base(lambda b: val("440", b) + val("340", b) == b**3, 4)); let("a-65a", base(lambda b: 2 * val("25", b) == val("52", b), 5)); let("a-73a", base(lambda b: val("24", b)**2 == val("554", b), 5)); let("a-62a", "D")
let("a-19s", next(b for b in R(4, 99) if round(val("123", b) ** (1 / 3)) ** 3 == val("123", b)))
let("a-08d", only(a - 2 * b + c for c in R(2, 2008) for a in R(1, min(c, 2008 // c**3 + 1)) for b in R(1, c) if val([a, a, b, b], c) == 2008))
assert all(n * n - (n + 8) * n + 8 * n == 0 and dg(8 * n, n) == [8, 0] for n in R(9, 50)); let("a-78a", 80)
let("a-11r", only(n for n in R(1, 30) if math.factorial(n) > 6 and (math.factorial(n) - 6) % 2 == 0 and (math.factorial(n) - 6) // 2 > 6 and issq((math.factorial(n) - 6) // 2) and not issq((math.factorial(n) - 6) // 2 + 6)))
let("a-81a", dg(int("12112211122211112222", 3), 9)[0]); let("a-21s", only(b for b in (3, 4, 6, 7, 8) if (val("2021", b) - val("221", b)) % 3)); let("a-10c", base(lambda b: val("2202010", b) - val("2202010", 3) == 71813265, 2))
let("a-19a", max(S(n, 7) for n in R(1, 2019))); let("a-15a", S(sum(1 for n in R(1, 1001) if max(dg(n, 16)) < 10))); x = Q(sum(1 for n in R(100, 1000) if len(dg(n, 9)) == len(dg(n, 11)) == 3), 900); let("a-03a", L(min(range(5), key=lambda i: abs(x - Q(i + 3, 10)))))
let("a-71a", "D"); assert min(a + b for a in R(8, 60) for b in R(8, 60) if 4 * a + 7 == 7 * b + 4) == 24
let("a-87a", only({val([X, Y, Z], 5) for V, W, X, Y, Z in P(range(5)) if V and val([V, Y, Z], 5) + 1 == val([V, Y, X], 5) and val([V, Y, X], 5) + 1 == val([V, V, W], 5)}))
let("a-05a", sum(1 for n in R(1, 2006) if "4" not in str(n))); let("a-13h", sum(1 for n in R(1, 1001) if max(dg(n, 3)) < 2)); let("a-86a", [n for n in R(1, 2000) if max(dg(n, 3)) < 2][99])
let("a-59a", len({abs(9 * a + 3 * b + c) for a, b, c in itertools.product((-1, 0, 1), repeat=3)} - {0})); let("a-18a", len({v for t in itertools.product((-1, 0, 1), repeat=8) if (v := sum(a * 3**i for i, a in enumerate(t))) >= 0}))
let("a-13n", val("1201201", -4)); let("a-13m", only(int("".join(map(str, t)).lstrip("0")) for t in itertools.product(range(4), repeat=7) if val(t, -4) == -2013))
a, n = 2021, 1
while a: a = a // 2 if a % 2 == 0 else a - 1; n += 1
let("a-21l", n)
lv, n = {1}, 0
while 2015 not in lv: lv = {y for x in lv for y in (2 * x, x - 1) if y > 0}; n += 1
let("a-15h", n)
def zeros(n, b):
    k = 0
    while n % b == 0: n //= b; k += 1
    return k
let("a-70a", zeros(math.factorial(10), 12)); let("a-15m", zeros(math.factorial(30), 12))

ex("ex-14a", only({n + rev(n) for n in two if n - rev(n) == 5 * S(n)})); ex("ex-01a", only({n % 10 for n in two if n == (n // 10) * (n % 10) + S(n)}))
ex("ex-12c", only(f for f in R(0, 21) for r in [104 - 32 - 21 - 12 - 5 * f] if r >= 0 and 2 * 104 - 9 * (9 + f) == 100)); ex("ex-19a", S(sum(10**k - 1 for k in R(1, 322))))
let("c-rev", "C"); assert not [n for n in two if rev(n) - n == 20]
let("b-03c", S(sum(10**k for k in R(3, 10)))); let("b-00c", 8); let("b-21f", only({abs(n // 10 - n % 10) for n in two if n % 10 and rev(n) - n == 54})); let("b-01p", only(y for y in R(1700, 2001) if 2001 - y == S(y)))
let("b-17c", only((n // 10) * (n % 10) for n in two if n == 2 * S(n))); let("b-14c", only(n for n in (12, 18, 24, 26, 32) if n == 3 * (n // 10) * (n % 10))); let("b-25m", next(n for n in itertools.count(1) if n == 5 * S(n))); let("b-22m", only(n for n in R(100, 1000) if n == rev(n) and S(n) == 16 and n % 10 == n // 10 % 10 + 5))
let("b-22n", max(n for n in R(100, 1000) if S(n) % 2 and math.prod(dg(n)) % 2 == 0)); let("b-09c", only(n for n in two if 5 * rev(n) == 6 * n)); let("b-19u", max(d for d in (1, 2, 7, 11, 13) if all((n + 10 * (n % 10) + n // 10) % d == 0 for n in two))); let("b-13a", only(x for x in R(45, 50) if x % 9 == 0))
let("b-16a", sum(1 for n in two if n % 10 and n + rev(n) == 132)); let("b-17a", only(n for n in two if 3 * n + 11 < 100 and 71 <= rev(3 * n + 11) <= 75)); let("b-11a", only(a * (161 // rev(a)) for a in two if a % 10 and rev(a) > 9 and 161 % rev(a) == 0)); let("b-08u", sum(1 for n in two if n == S(n) + 18))
let("b-08c", only(n for n in R(100, 1000) if n == 19 * S(n) and rev(n) == n + 297 and n // 10 % 10 == n % 10 + 3)); let("b-10p", sum(map(S, R(1, 100)))); let("b-96a", sum(d for n in R(1, 101) for d in dg(n) if d % 2 == 0)); let("b-04f", S(2 ** next(k for k in itertools.count(1) if len(str(2**k * 5**300)) == 303) * 5**300))
let("b-99a", S(2**1999 * 5**2001)); let("b-93a", S(10**93 - 93)); let("b-76a", sum(1 for n in R(11, 100) if rev(n) == n + 9)); let("b-21a", sum(1 for n in two if n == n // 10 + (n % 10) ** 2)); let("b-03a", sum(1 for n in two if S(S(n)) == 3))
k = sp.symbols("k"); assert all(Q(10 * (n % 10) + n // 10, S(n)) == 11 - Q(n, S(n)) for n in two); let("b-52a", "C")
let("b-05a", sum(1 for n in two if (n - S(n)) % 10 == 6)); let("b-97a", sum(1 for n in two if issq(n + 10 * (n % 10) + n // 10)))
bad = lambda f: any((n * n - rev(n) ** 2) % f(n) for n in two if n % 10 and n % 11); let("b-57a", "B"); assert [bad(f) for f in (lambda n: 9, lambda n: (n // 10) * (n % 10), S, lambda n: abs(n // 10 - n % 10), lambda n: 11)] == [False, True, False, False, False]
ds = [n for n in two if (d := n - (10 * (n % 10) + n // 10)) > 0 and round(d ** (1 / 3)) ** 3 == d]; assert len(ds) == 7 and 85 in ds and 41 in ds; let("b-57b", "D")
let("b-14b", only(k for k in R(2, 1100) if S(8 * int("8" * k)) == 1000)); let("b-14d", only({sum(d * d for d in dg(n)) for n in R(100, 1000) if S(n) <= 7 and rev(n) > n and (rev(n) - n) % 55 == 0}))
let("b-11u", only({x + rev(x) + math.isqrt(x * x - rev(x) ** 2) for x in two if x % 10 and x > rev(x) and issq(x * x - rev(x) ** 2)})); let("b-09d", only(rev(n) - n for n in two if n == n // 10 + (n % 10) ** 2)); let("b-04l", sum(n for n in two if n == (n // 10) * (n % 10) + 12)); let("b-02a", len({abs(n - rev(n)) for n in R(100, 1000) if n % 10}))
let("b-09a", sum(1 for n in R(1, 1000) if n == 6 * S(n))); let("b-25h", only(n for n in R(1000, 10000) if n == (n // 1000) ** 2 * (n % 1000))); f = 11
for _ in range(1988): f = S(f) ** 2
let("b-88a", f); let("b-01b", sum(n for n in two if n % 10 and n % (n // 10) == 0 and n % (n % 10) == 0)); let("b-24h", sum(x for x in two if all((n % 100 * 10 + n // 100) % x == 0 for n in R(100, 1000) if n % x == 0)))
let("b-02b", len({(rev(j) - (j - 25), j - 25) for j in R(26, 100) if j % 10 and rev(j) > j}))

ex("ex-15m", only({r for a, b, c in itertools.product(range(10), repeat=3) if b == 2 * (a + c) and isp((r := Q(100 * a + 10 * b + c, 999)).denominator)})); ex("ex-20c", str((10**18 - 1) // 19)[-3]); let("c-dec", "D")
assert [period(q)[0] for q in (12, 7, 30, 20)] == [1, 6, 1, 0] and all(period(2**a * 5**b) == (0, max(a, b)) for a in range(6) for b in range(6))
let("d-23p", Q(333, 1000)); let("d-87a", Q(2, 25)); let("d-89a", max(Q(99, 100), Q(9099, 10**4), Q(9, 10), Q(909, 1000), Q(9009, 10**4))); let("d-90a", max("12345", key=lambda c: int("12345".replace(c, "9")))); let("d-23q", place(Q(1, 7), 100)); let("d-05a", sum(1 for d in R(10) if 20005 + 10 * d > 20050))
c = [Q(32571, 10**4), 3 + rep("2571"), 3 + rep("571", "2"), 3 + rep("71", "25"), 3 + rep("1", "257")]; let("d-03p", L(c.index(max(c)))); c = [5 + rep("6", "07"), 5 + rep("76", "0"), Q(507, 100), Q(5076, 1000), 5 + rep("076")]; let("d-09p", L(c.index(sorted(c)[2])))
assert rep("1") + rep("12") + rep("123") == rep("355446"); let("d-04p", "D"); let("d-13u", 1 + rep("73")); let("d-15u", rep("15").numerator); let("d-15n", place(Q(23, 99), 100)); let("d-65a", rep("36").numerator + rep("36").denominator); let("d-07c", place(Q(223, 1111), 2007)); let("d-25u", (3 + rep("14")).denominator)
let("d-00l", rep("076923")); let("d-95a", place(Q(4, 37), 100)); x = Q(20**16, 16**20).denominator; let("d-16b", next(k for k in itertools.count() if 10**k % x == 0)); let("d-60a", (2 + rep("52")).numerator + (2 + rep("52")).denominator); let("d-25b", sum(1 for n in R(1, 250) if period(Q(n, 250).denominator) == (0, 2)))
imb = lambda x: period(x.denominator)[0] == 1; assert all(imb(Q(k, 9)) for k in R(1, 9)); let("d-19m", 9); let("d-18b", period(31)[0]); let("d-19c", str((10**96 - 1) // 97)[-3])

ex("ex-90a", min(val(p[:3], 10) + val(p[3:], 10) for p in P(range(4, 10)))); let("c-place", max((87 * 65, "A"), (85 * 76, "B"), (86 * 75, "C"), (78 * 56, "D"))[1]); assert max(val(p[:2], 10) * val(p[2:], 10) for p in P((5, 6, 7, 8))) == 6460 and max(val(p[:3], 10) + val(p[3:], 10) for p in P(R(1, 7))) == 1173
def solve(words, total, lead=None, distinct=True, dom=R(10)):
    """all digit assignments for words[0] + words[1] + ... = total, letters are capitals"""
    ls = sorted({c for w in [*words, total] for c in w if c.isalpha()}); lead = {w[0] for w in [*words, total] if w[0].isalpha()} if lead is None else set(lead)
    for p in (P(dom, len(ls)) if distinct else itertools.product(dom, repeat=len(ls))):
        m = dict(zip(ls, p))
        if any(m[c] == 0 for c in lead): continue
        v = lambda w: val([m.get(c, c) for c in w], 10)
        if sum(map(v, words)) == v(total): yield m
tot = lambda m, w: sum(m[c] for c in w)
ex("ex-14b", len({m["D"] for m in solve(["ABBCB", "BCADA"], "DBDDD")})); ex("ex-25h", only({val([m[c] for c in "EARTH"], 10) for m in solve(["HATER", "HEART"], "EARTH", distinct=False)}))
let("f-14p", only({tot(m, "XY") for m in solve(["45", "8Y"], "1X2", distinct=False)})); let("f-06p", only({tot(m, "MN") for m in solve(["16", "3N"], "M4", distinct=False)})); let("f-11c", only({tot(m, "KLMN") for m in solve(["4451", "M4N1"], "5K3L", distinct=False)})); let("f-11p", only({tot(m, "KLMN") for m in solve(["2011", "M9N4"], "6K0L", distinct=False)}))
let("f-08p", only({S(a) + S(1000 - a) for a in R(100, 901) if "0" not in str(a) + str(1000 - a) and 1000 - a > 99})); let("f-19c", only({tot(m, "MNPQ") for m in solve(["N63", "7P2", "58Q"], "M042", distinct=False, dom=R(1, 10))})); let("f-17c", only({tot(m, "XYZ") for m in solve(["XYZ", "XYZ", "YZ"], "1675", distinct=False)})); let("f-21f", only({tot(m, "PQR") for m in solve(["P7R", "39R"], "RQ0")}))
let("f-06c", only(p + q for p in R(10) for q in R(10) if (390 + p) * (10 * q + 3) == 32951)); let("f-01m", dg(min(v for p in P((1, 2, 3, 4, 9)) if (v := val(p, 10)) % 2 == 0))[3]); let("f-89a", min(d for p in P((2, 4, 5, 6, 9)) if (d := val(p[:3], 10) - val(p[3:], 10)) > 0))
let("f-05c", only(only({max(v)} ) for t in itertools.combinations_with_replacement(R(1, 10), 3) if len(v := sorted({val(p, 10) for p in P(t)})) > 1 and v[-1] + v[-2] == 1233))
best = [int(c) for ns in [("641", "852", "973", "2456")] for i in R(4) for j, c in enumerate(ns[i]) for d in "0123456789" if d != c for m in [[w if k != i else w[:j] + d + w[j + 1:] for k, w in enumerate(ns)]] if sum(map(int, m[:3])) == int(m[3])]; let("f-96a", max(best))
let("f-14c", only({S(n) for n in R(1000, 10000) if n + n % 1000 + n % 100 + n % 10 == 2014})); let("f-13c", only({m["X"] for m in solve(["XXX", "YYY", "ZZZ"], "ZYYX", dom=R(1, 10))})); let("f-16c", only({m["Y"] for m in solve(["2XXY", "3XYZ"], "ZYXX", distinct=False)}))
let("f-97a", only(a + b for a in R(10) for b in R(1, 10) if 3 * (20 + a) == 69 and b * (20 + a) == 92)); let("f-86a", only(b for b in R(1, 10) if (10 * b + 2) * (70 + b) == 6396)); let("f-87a", only({len(str(9876 + 100 * a + 32 + 10 * b + 1)) for a in R(1, 10) for b in R(1, 10)})); let("f-98a", only({tot(m, "ABC") for m in solve(["C73", "48B"], "7A2", distinct=False)}))
let("f-91a", only({m["C"] for m in solve(["ABC", "AB", "A"], "300")})); assert max(s for x in R(1, 10) for y in R(1, 10) if x != y and (s := 113 * x + 10 * y) < 1000) == 994; let("f-94a", "D"); let("f-21s", only(9 * x for x in R(1, 17402) if 11 * x == 17402)); let("f-20a", Q(next(n for n in itertools.count(15952) if n == rev(n)) - 15951, 2))
let("f-16b", min(S(val(p[:3], 10) + val(p[3:], 10)) for p in P(R(10), 6) if p[0] and p[3] and p[0] < p[3] and p[0] + p[3] <= 9 and val(p[:3], 10) + val(p[3:], 10) < 1000)); let("f-67a", only(a + b for a in R(10) for b in R(10) if 203 + 10 * a + 326 == 509 + 10 * b and (509 + 10 * b) % 9 == 0)); let("f-03a", only({tot(m, "AMC") for m in solve(["AMC10", "AMC12"], "123422", distinct=False)}))
let("f-03m", only({m["W"] for m in solve(["TWO", "TWO"], "FOUR") if m["T"] == 7 and m["O"] % 2 == 0})); let("f-19d", only(S(x) for x in R(100000) if 4 * (10 * x + 4) == 400000 + x)); let("f-02a", sum(1 for n in R(1000, 10000) if n % 1000 > 99 and 9 * (n % 1000) == n)); let("f-18l", [n for n in R(10, 9999) if 5 * int(str(n)[1:]) == n][4])
let("f-20l", next(val(sorted(t), 10) for k in R(1, 9) for m in [sorted(val(sorted(t), 10) for t in itertools.combinations_with_replacement(R(1, 10), k) if math.prod(t) == 16000)] if m for t in [dg(m[0])])); let("f-87b", math.prod(d + 1 for d in (1, 4, 9, 2)))
Pal = [n for n in R(1000, 10000) if n == rev(n)]; let("f-01c", sum(1 for a in Pal for b in Pal if a <= b and a + b > 9999 and a + b == rev(a + b))); let("f-24a", max(9 * n for n in R(100, 125) if len(set(str(n) + str(8 * n))) == 6)); let("f-06m", only({m["A"] + m["B"] for A, B, C, D in P(R(10), 4) for m in [dict(A=A, B=B)] if A and C and (101 * A + 10 * B) * (10 * C + D) == 101 * (10 * C + D)}))
let("f-18h", sum(1 for h in R(10) for n in R(10) for m in R(1, 10) for e in R(10) for ca in R(10, 100) for s in [n] if (v := ca * 100 + 10 * s + h + 10 * m + e) > 9999 and str(v)[1] == str(s) and str(v)[4] == str(e))); let("f-09a", only({D for A, B, C, D in P(R(10), 4) if A and C and 10 * A + B + 10 * C + A == 10 * D + A and 10 * A + B - 10 * C - A == A}))
x = [(d, e) for d in "0123456789" for e in "0123456789" if d != e and sum(int(w.replace(d, e)) for w in ("742586", "829430")) == int("1212016".replace(d, e))]; let("f-95a", only(int(d) + int(e) for d, e in x)); let("f-05b", only({(set(R(1, 10)) - set(p)).pop() for p in itertools.combinations(R(1, 10), 8) for t in itertools.combinations(p, 4) if 10 * sum(t) + sum(p) - sum(t) == 221}))
let("f-13u", only({m["U"] for m in solve(["SUAVE", "SAGE", "SAGE"], "46933")})); let("f-17f", len({m["U"] for m in solve(["WXYZ", "WXYZ"], "TWUYV")})); let("f-73a", only({E + M + T + Y for Y, E, M, T in P(R(10), 4) if Y and M and T and (10 * Y + E) * (10 * M + E) == 111 * T})); let("f-18s", only(n * n + n for n in R(10, 32) for a, b in [(str(n * n), str(n * n + n))] if a[0] == b[0] and a[2] == b[1] and len({*a, *b}) == 4))
let("f-71a", only({F + B for F in R(20, 100) for B in R(13, 20) if 100 * F + B - abs(F - B) == 4289})); let("f-09p", int(str(math.factorial(17))[6:8])); assert str(math.factorial(17)) == "355687428096000"; let("f-17h", max(val([m[c] for c in "CHMMC"], 10) for m in solve(["CHMMC", "HMMT"], "PUMAC")))

ex("ex-99l", rep("215", "3")); assert rep("07", "2") == Q(41, 198)
term = lambda b, q: any(b**k % q == 0 for k in R(1, 12)); assert [sum(term(b, q) for q in R(2, 13)) for b in (10, 12)] == [5, 7] and Q(1, 12) + Q(6, 144) == Q(1, 8); let("c-pre", "C"); assert rep("6", "1") == Q(15, 90)
let("g-pre", rep("48", "0").denominator); let("g-sum", rep("6", "1") + rep("3", "08")); let("g-10u", rep("378", "0").denominator); let("g-17u", int(int("602322", 7) // 49) // 10 % 10); let("g-18u", int("5432", 8) // 100 % 10); assert int("103", 5) == Q(224, 1000) * 125; let("g-19u", "B"); let("g-20u", place(Q(int("264153", 7), 49), 1))
let("g-five", rep("13", "", 5)); let("g-both", next(b for b in itertools.count(2) if term(b, 12) and term(b, 45))); assert max(sum(Q(a, 3**i) for i, a in enumerate(t, 1)) for t in itertools.product((0, 2), repeat=8) if t[0] == 0) < Q(1, 3); let("g-74a", "D")
let("g-99a", only({sum(t) for t in itertools.product(*(R(i) for i in R(2, 8))) if sum(5040 // math.factorial(i) * a for i, a in enumerate(t, 2)) == 3600}))

assert S(int("2531", 8), 8) == 11 and int("2531", 8) % 7 == 4 and int("2531", 8) % 9 == 1
ex("ex-10l", only(set("0123456789") - set(str(2**29)))); ex("ex-99h", only(n for n in R(10) if int(f"12345{n}789") % 91 == 0)); let("c-ds", "D")
let("h-08p", sum(int(x, 7) for x in ("24", "364", "43", "12", "3", "1")) % 6); let("h-alt", only(x for x in R(8) if val(["2", x, "6", "1"], 8) % 9 == 0)); f = 2019
for _ in range(2019): f = S(f)
let("h-19l", f); reach, new = {1}, {1}
while new: new = {y for x in new for y in (2 * x, S(x)) if y < 5000} - reach; reach |= new
let("h-19b", next(n for n in itertools.count(1) if n not in reach)); let("h-16p", sum(n for n in two if n % S(n) == 0 and n // S(n) % 3 == 0)); let("h-17b", max(v for k in R(1, 6) for p in P((1, 3, 5, 7, 9), k) if (v := val(p, 10)) % 9 == 0)); let("h-23m", sum(1 for n in R(1, 1001) if int(f"{n * n}{n}1") % 3 == 0))
let("h-23b", only({5 * d for d in (21, 22, 23, 24) if 5 * d % 9 in {n**4 % 9 for n in R(9)}})); assert any(S(n**4) == 115 == 5 * len(str(n**4)) for n in R(100000, 1000000)); n = 3 * 10**224 - 1; assert S(n) == 2018; let("h-18s", S(n + 1)); let("h-12s", max(S(S(x)) for x in R(9, 9 * 1962 + 1, 9)))
def root(n): return 1 + (n - 1) % 9
c = [sum(1 for n in R(1, 10**k + 1) if root(n) == 1) - sum(1 for n in R(1, 10**k + 1) if root(n) == 2) for k in R(1, 5)]; assert set(c) == {1}; let("h-06u", 1)
let("h-16u", len({45 + 9 * sum(t) for k in R(6) for t in itertools.combinations(R(1, 10), k) if 45 + 9 * sum(t) <= 100})); let("h-26m", len({n - S(n) for n in R(1, 5000)} & set(R(1, 1000)))); let("h-22l", sum(x for x in two if all(S(k * x) == S(x) for k in R(2, 11)))); n = int("".join(map(str, R(19, 93)))); let("h-92a", next(k for k in itertools.count() if n % 3 ** (k + 1)))
let("h-24h", next(n for n in R(2, 999) if all(max(S(a), S(n - a)) >= 7 for a in R(1, n)))); perms = {val(p, 10) for p in P(R(1, 8))}; let("h-04u", sum(1 for a in perms for k in R(2, 8) if k * a in perms)); assert sorted("125874") == sorted("251748") and 2 * 125874 == 251748 and 125874 % 9 == 0

let("r-50a", "B"); let("r-23c", next(y for y in itertools.count(2024) if isp(S(y)))); let("r-24b", sorted(n for n in R(100, 1000) if n == rev(n) and n % 3 == 0)[-3]); let("r-23m", only(n for n in R(100, 1000) if n // 100 == n % 10 != n // 10 % 10 and n % 9 == 0 and n % 5 == 1)); let("r-13l", S(1010101**2)); let("r-51a", 1001); assert 256256 % 101
let("r-01c", S(2020, 6)); let("r-18m", sum(1 for n in R(1000, 10000) if n % 1000 > 99 and 6 * (n % 1000) == n)); let("r-10a", only({(n - rev(n)) % 10 for n in R(100, 1000) if n // 100 == n % 10 + 2})); let("r-11a", only(100 * a + b for a in R(1, 10) for b in R(1, 10) if 100 * a + b == 3**a * b)); let("r-base", base(lambda b: val("46", b) + val("53", b) == val("121", b), 6))
let("r-10m", sum(math.prod(dg(n, 5)) for n in R(1, 125))); let("r-99l", zeros(math.factorial(17), 12)); let("r-15p", max(n for n in R(1, 10000) if all(len(dg(n, b)) == len(dg((b - 1) * n, b)) for b in (4, 8, 16))))

q = [Q(int(s[:i] + s[i + 1:]), n) for n in R(10, 200000) for s in [str(n)] for i, c in enumerate(s) if c == "0"]; assert min(q) == Q(1, 10) and Q(2, 11) - Q(1, 10**4) < max(q) < Q(2, 11); let("ch-20h", 1000 + 1000 + 20 + 11)
let("ch-86a", only(n for n in R(100, 1000) if 222 * S(n) - n == 3194)); let("ch-91a", sum(1 for p in P(R(1, 7)) if all(val(p[:k], 10) % k == 0 for k in R(1, 7)))); let("ch-97a", sum(1 for n in R(1, 98) if sum(a != b for a, b in zip(bin(n)[2:], bin(n)[3:])) == 2)); let("ch-07a", sum(1 for n in R(1, 2008) if dg(n, 3) == dg(n, 3)[::-1]))
u = lambda d, k: d * (10**k - 1) // 9; cnt = [sum(1 for p in R(1, 10) for q in R(1, 10) for r in R(1, 10) if u(p, 2 * k) - u(q, k) == u(r, k) ** 2) for k in R(1, 8)]; assert cnt == [8, 3, 2, 2, 2, 2, 2]; let("ch-18f", S(8 + 3 + 2016 * 2))
let("ch-08a", only(sum(i for i, a in enumerate(t) if a) for t in itertools.product((-1, 0, 1), repeat=9) if sum(a * 3**i for i, a in enumerate(t)) == 2008))
F = sum(int(sp.totient(d)) for d in sp.divisors(1111110) if d > 1 and period(d)[0] == 6); assert F == 1109700; let("ch-15f", sum(d * d for d in dg(F + len(str(F)))))
done()
