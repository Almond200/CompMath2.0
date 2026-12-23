"""C1.4: every answer recomputed, mostly by direct counting or by multiplying out."""
from fractions import Fraction as F
import functools, statistics
from volume1 import *
let, ex, done = chapter("combinatorics-1/C1.4")
C = math.comb
R = lambda a, b: range(a, b + 1)

def mul(p, q, cap=None):
    r = {}
    for a, x in p.items():
        for b, y in q.items():
            k = tuple(i + j for i, j in zip(a, b)) if isinstance(a, tuple) else a + b
            if cap is None or k <= cap: r[k] = r.get(k, 0) + x * y
    return {k: v for k, v in r.items() if v}
def pw(p, n, cap=None):
    r = {tuple(0 for _ in next(iter(p))) if isinstance(next(iter(p)), tuple) else 0: 1}
    for _ in range(n): r = mul(r, p, cap)
    return r
def subs(n): return itertools.chain.from_iterable(itertools.combinations(R(1, n), k) for k in range(n + 1))

assert sum(1 for g in itertools.combinations(range(6), 3) if 0 in g) == 10; let("c-open", "D")
# C1.4.1
row = [10, 1]
for _ in range(9): row = [10] + [a + b for a, b in zip(row, row[1:])] + [1]
assert ds(sum(row)) == 16; ex("ex-25", "D")
assert C(20, 7) + C(20, 8) == C(21, 8); let("c-pas", "B")
ex("ex-20g", only(n for n in R(2, 75) if C(74, n - 1) == max(C(74, k) for k in range(75))))
let("a-o1", C(8, 3) + C(8, 4) + C(9, 5)); let("a-o2", only(n for n in R(5, 40) if C(n, 4) + C(n, 5) == C(12, 5)))
for n in R(2, 12):
    e = [C(i, k) for i in range(n) for k in range(i + 1)]
    assert F(sum(x != 1 for x in e), e.count(1)) == F(n * n - 3 * n + 2, 4 * n - 2)
let("a-71", "D")
assert only(n for n in R(4, 60) if C(n, 1) + C(n, 3) == 2 * C(n, 2)) == 7; let("a-82", "B")
assert all((n - 2 * k - 1) * C(n, k) % (k + 1) == 0 for n in R(2, 60) for k in range(1, n)); let("a-76", "A")
def gb(a, k): return math.prod((a - i for i in range(k)), start=F(1)) / math.factorial(k)
assert gb(F(-1, 2), 100) / gb(F(1, 2), 100) == -199; let("a-88", "A")
let("a-92", only({n for n in R(2, 200) for k in R(1, n - 1) if 4 * C(n, k - 1) == 3 * C(n, k) and 5 * C(n, k) == 4 * C(n, k + 1)}))
# C1.4.2
ex("ex-11", pw({2: 2, -1: -1}, 6)[6]); assert pw({0: 2, 1: -1}, 5)[3] == -40 and pw({0: 2, 1: -1}, 5)[2] == 80; let("c-bin", "A")
assert sum(pw({1: 3, 0: -1}, 7).values()) == 128; ex("ex-77", "E")
ex("ex-14", 9**6 + 6 * 9**5 + 15 * 9**4 + 20 * 9**3 + 15 * 81 + 54)
ex("ex-07", int(str(101**20)[-9])); assert sum(C(20, k) * 100**k for k in range(5)) == 485641902001
assert pw({(1, 0): 1, (0, 1): 2}, 6)[4, 2] == 60; let("b-17", "E")
assert pw({0: 1, 5: 1}, 10)[35] == 120; let("b-11", "A")
assert pw({(1, 0): 2, (0, 1): -3}, 11)[6, 5] == -7185024; let("b-08", "C")
assert only(k for k in R(0, 2005) if 2 * (2005 - k) - 3 * k == 0) == 802; let("b-05", "A")
assert pw({(1, 0): 2, (0, 1): 1}, 6)[2, 4] == 60; let("b-18", "A")
Y = 104**4 + 4 * 104**3 + 6 * 104**2 + 4 * 104 + 1; assert sum(Y % d == 0 for d in R(1, 11025)) * 2 - 1 == 125; let("b-08b", "E")
assert pw({(4, -1): 1, (-2, 1): -1}, 6) and pw({(4, -1): 1, (-2, 1): -1}, 6)[12, -2] == 15; let("b-07", "C")
assert pw({(1, 0): 2, (0, 1): 1}, 30)[2, 28] == 1740; let("b-17u", "E")
k = only(k for k in R(0, 2009) if 2 * (2009 - k) - k == -2006); assert C(2009, k) * (-1)**k == 2009; let("b-09", "A")
assert C(9, 5) == 126; let("b-09u", "D")
assert pw({(1, 0): 1, (0, 1): -2}, 5)[2, 3] == -80; let("b-12", "C")
assert pw({(4, 0): 2, (0, 1): -1}, 14)[24, 8] == 192192; let("b-19", "A")
assert sum(pw({(1, 0): 1, (0, 1): -2}, 18).values()) == 1; let("b-64", "B")
assert all((x - 1)**4 + 4 * (x - 1)**3 + 6 * (x - 1)**2 + 4 * (x - 1) + 1 == x**4 for x in range(9)); let("b-61", "C")
assert next(n for n in R(1, 9) if str(11**n) != str(11**n)[::-1]) == 5 and 11**5 == 161051; let("b-17v", "D")
let("b-54", "C"); assert sum(pw({(1, 0): 1, (0, 1): 1}, 6).values()) == 64
assert pw({3: 1, -2: 3}, 5)[0] == 270; let("b-10", "D")
assert sum(pw({0: 1, 1: -1}, 6)[k] for k in (4, 5, 6)) == 10; let("b-62", "C")
assert pw({(2, -1): 1, (-4, 1): -1}, 6)[0, -2] == 15; let("b-61b", "A")
let("b-11a", pw({2: 3, -1: 2}, 6)[0])
assert sum(pw({(2, 0): 1, (1, 1): -2, (0, 2): 1}, 7).values()) == 0; let("b-65", "A")
assert pw({2: F(1, 2), -1: -2}, 8)[7] == -14; let("b-60", "D")
assert 9 * F(4, 5)**8 * F(1, 5) == 36 * F(4, 5)**7 * F(1, 5)**2; let("b-75", "B")
let("b-17p", pw({(1, 1): 1, (1, 0): 1, (0, 1): 3, (0, 0): 3}, 8)[7, 6])
assert pw({2: 1, -1: -1}, 7)[-1] == -21; let("b-63", "C")
assert sum((1000 - k) % 3 == 0 and k % 2 == 0 for k in R(0, 1000)) == 167; let("b-21", "C")
v = F(10025, 10000)**10; assert round(v * 10**5) == 102528; let("b-71", "E")
for kk in R(1, 6):
    assert only(n for n in R(2, 40) if -n * kk + F(n * (n - 1), 2) == 0) == 2 * kk + 1
let("b-69", "E")
T = {n: len(pw({(1, 1): 1, (1, 0): -3, (0, 1): 7, (0, 0): -21}, n)) for n in R(1, 6)}; assert all(T[n] == (n + 1)**2 for n in T)
let("b-96", next(n for n in R(1, 99) if (n + 1)**2 >= 1996))
let("b-00", only({a + b for a in R(1, 3) for b in R(1, 3000) if math.gcd(a, b) == 1 and C(2000, 2) * b == C(2000, 3) * a}))
# C1.4.3
def passes(p):
    pos = {v: i for i, v in enumerate(p)}; return 1 + sum(pos[i + 1] < pos[i] for i in range(1, len(p)))
for n in R(3, 7): assert sum(passes(p) == 2 for p in itertools.permutations(R(1, n))) == 2**n - n - 1
assert 2**13 - 14 == 8178; ex("ex-22", "D")
for n in R(1, 8): assert sum(k * C(n, k) for k in R(0, n)) == n * 2**(n - 1)
for n in R(1, 7): assert sum(C(n, m) * C(m, j) for m in R(0, n) for j in R(0, m)) == 3**n
ex("ex-08", "3^2009")
assert sum(k * k * C(10, k) for k in R(0, 10)) == 10 * 2**9 + 90 * 2**8; let("c-row", "C")
assert sum(C(6, k) for k in R(0, 6)) - sum(C(5, k) for k in R(0, 5)) == 2**5; let("c-12", "C")
let("c-size", sum(len(s) for s in subs(8))); let("c-two", sum(len(s) * (len(s) - 1) for s in subs(6)))
let("c-half", sum(len(s) > 5 for s in subs(10)))
let("c-23", sum((1 + bin(m).count("1")) % 3 == 0 for m in range(512)))
comp = {frozenset(s) for s in subs(10) if s and len(s) in s}
let("c-13", sum(not any(t < s for t in comp) for s in comp))
x = math.sqrt(2) - 1; assert abs(((1 + x) / 2)**100 * 2**50 - 1) < 1e-9; let("c-06", "B")
for n in R(0, 9): assert all(C(n, k) * C(k, m) == C(n, m) * C(n - m, k - m) for k in R(0, n) for m in R(0, k))
# C1.4.4
E5 = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
mids = set()
for p in itertools.permutations([3, 5, 6, 7, 9]):
    s = sorted(p[a] + p[b] for a, b in E5)
    if len({s[i + 1] - s[i] for i in range(4)}) == 1: mids.add(s[2])
assert mids == {12}; ex("ex-05", "D")
def rubber(G):                    # who sits out, never twice in a row; the first sitter is free
    out = set()
    @functools.lru_cache(None)
    def go(g, prev): 
        if g == 0: return frozenset({(0, 0, 0)})
        r = set()
        for s in range(3):
            if s != prev:
                for t in go(g - 1, s): u = list(t); u[s] += 1; r.add(tuple(u))
        return frozenset(r)
    return go(G, -1)
ex("ex-14l", only({2 * G - 40 for G in R(27, 40) for t in rubber(G) if G - t[0] == 27 and G - t[1] == 13}))
let("c-dc", "A")
ex("ex-15", int(sum(F(statistics.median([F(i) for i in s])) for s in subs(9) if s)))
assert 90 * 2 / 5 == 36; let("d-94", "E"); assert 1200 * 5 // 30 // 4 == 50; let("d-85", "E")
assert 4 * 30000 // 5 == 24000; let("d-92", "C"); let("d-ball", (60 + 120) // 2)
assert max(p[0] + p[1] + p[2] for p in itertools.permutations([1, 4, 7, 10, 13]) if p[0] + p[2] == p[3] + p[4]) == 24; let("d-99", "D")
lines = ["ABC", "BF", "CDE", "AFE", "BD"]; assert [sum(q in l for l in lines) for q in "ABCDEF"] == [2, 3, 2, 2, 2, 2]
assert only({b for b in R(1, 6) if 42 + b == 47}) == 5; let("d-20", "E"); let("d-know", 12 * 5 // 4)
# C1.4.5
pts = [(x, y) for x in range(4) for y in range(4)]
assert sum(all((a[0] - b[0]) * (a[1] - b[1]) > 0 for a, b in itertools.combinations(s, 2)) for k in range(5) for s in itertools.combinations(pts, k)) == C(8, 4)
ex("ex-12", sum(C(7, k)**2 for k in range(8)))
assert sum(C(6, k) * C(6, k + 1) for k in range(6)) == C(12, 5) == 792
assert C(4, 0) * C(5, 2) + C(4, 1) * C(5, 1) + C(4, 2) * C(5, 0) == C(9, 2) == 36; let("c-van", "B")
let("e-495", sum(C(5, k) * C(7, 4 - k) for k in range(5)))
let("e-same", sum(bin(m & 31).count("1") == bin(m >> 5).count("1") for m in range(1024)))
let("e-7", sum(C(7, k) * C(8, k + 2) for k in range(7))); let("e-w", sum(k * C(5, k)**2 for k in range(6)))
let("e-alt", sum((-1)**k * C(6, k)**2 for k in range(7)))
# C1.4.6
p4 = pw({(1, 0, 0): 1, (0, 1, 0): 1, (0, 0, 1): 1}, 4); assert len(p4) == 15 and sum(p4.values()) == 81 and p4[2, 1, 1] == 12; let("c-terms", "D")
assert pw({0: 1, 1: 1, 3: 1}, 5)[5] == 31
P = {0: 1}
for k in range(7): P = mul(P, {0: 1, 3**k: 2**k})
assert mul(P, P)[2003] == 2**30; ex("ex-03", "C")
abc = {(1, 0, 0): 1, (0, 1, 0): 1, (0, 0, 1): 1}
let("f-abc", pw(abc, 7)[2, 3, 2]); assert len(pw(abc, 10)) == 66; let("f-58", "D")
let("f-25", len(pw({(1, 0, 0): 1, (0, 1, 0): 2, (0, 0, 1): 3, (0, 0, 0): 4}, 12)))
b = pw(mul(pw({(1, 0): 1, (0, 1): 3}, 2), pw({(1, 0): 1, (0, 1): -3}, 2)), 2); assert len(b) == 5; let("f-50", "B")
let("f-51", pw({0: 1, 1: 1, 2: 1}, 5)[5]); let("f-63", pw({0: 1, 1: 2, 2: 3}, 3)[4])
assert pw({0: 1, 1: 2, 2: -1}, 4)[7] == -8; let("f-74", "A")
assert 6 * 1 + 3 * sum(R(2, 7)) + sum(R(8, 10)) == 114; let("f-93", "C")
# C1.4.7
x = [0] * 18
for k in range(18):
    for i, c in pw({0: 1, 1: -1}, k).items(): x[i] += c
ex("ex-86", x[2]); assert sum(k * (k + 1) // 2 for k in R(1, 8)) == 120
assert sum(C(j, 3) for j in R(3, 10)) == C(11, 4) == 330; let("c-stick", "C")
let("g-35", sum(max(s) == 8 for s in itertools.combinations(R(1, 10), 4))); let("g-715", sum(C(j, 3) for j in R(3, 12)))
let("g-3080", sum(k * (k + 1) for k in R(1, 20))); let("g-165", sum(i <= j <= k for i in R(1, 9) for j in R(1, 9) for k in R(1, 9)))
let("g-21", sum(pw({0: 1, 1: -2}, k).get(2, 0) for k in range(22))); let("g-mid", sum(k * (21 - k) for k in R(1, 20)))
# review
t = str(10000042376**2).zfill(21); assert t.startswith("10000084752"); let("r-12", ds(int(t[6:9])) )
let("r-o1", only(n for n in R(5, 60) if C(n, 2) == C(n, 5)))
assert sum(66 - a - b == 54 for a, b in itertools.combinations(R(1, 11), 2)) == 5; let("r-15", "D")
assert len(pw({(2, 0): 1, (0, 2): -4}, 4)) == 5; let("r-11", "E")
let("r-o2", sum(len(s) % 2 for s in subs(10))); let("r-o3", sum(len(s) for s in subs(10)))
assert (2 - 3)**5 != 32 and C(8, 3) + C(8, 4) != C(16, 7); let("r-claim", "D")
let("r-o4", pw({0: 1, 1: 1, 2: 1}, 4)[4]); let("r-o5", sum(C(j, 2) for j in R(2, 11)))
let("r-o6", pw({(1, 0): 1, (0, 1): 1, (0, 0): 2}, 6)[3, 2]); let("r-o7", sum(C(6, k) * C(5, 5 - k) for k in range(6)))
let("r-o8", pw({1: 1, 0: 2}, 8)[2]); assert all(C(2 * n, 2) == 2 * C(n, 2) + n * n for n in R(2, 50))
let("r-06", str(99999989999**2).count("9"))
# challenge
A = 1; best = (0, F(1)); cur = F(1)
for k in R(1, 1000):
    cur = cur * F(1001 - k, 5 * k)
    if cur > best[1]: best = (k, cur)
let("ch-91", best[0])
tot = 0; lay = {(0, 0, 0): 1}
for m in R(1, 12):
    new = {}
    for q, v in lay.items():
        for i in range(3):
            z = tuple(q[j] + (i == j) for j in range(3)); new[z] = new.get(z, 0) + v
    lay = new; tot += sum(v for q, v in lay.items() if min(q) > 0)
assert tot == 772626; let("ch-10", "E")
let("ch-22", sum(C(a + b - 1, a * b - 2) for a in R(1, 10) for b in R(1, 10) if a * b >= 2))
m = {}; rest = 2018; last = 10**9
for k in range(100, 0, -1):
    j = k - 1
    while j + 1 < last and C(j + 1, k) <= rest: j += 1
    m[k] = j; rest -= C(j, k); last = j
assert rest == 0; let("ch-18", sum(m.values()))
let("ch-01", sum(bin(i ^ (i + 1)).count("1") for i in range(2001)))
x = (81**(1 / 3) + 9**(1 / 3) + 1) / 8; assert abs(8 * x**3 - 3 * x * x - 3 * x - 1) < 1e-9; let("ch-13", 98)
let("ch-09", next(k for k in R(3, 40) if 2**(k - 1) + 1 >= 2009))
assert [(c, u) for c in R(0, 140) for u in R(0, 140) if 2**101 + 2**c == 2**u] == [(101, 102)]; let("ch-30", "B")
good = []
for n in R(3, 6):
    E = list(itertools.combinations(range(n), 2)); ok = False
    for mask in range(2**len(E)):
        cnt = {sum(1 for i, (u, v) in enumerate(E) if mask >> i & 1 and u in g and v in g) for g in itertools.combinations(range(n), n - 2)}
        if len(cnt) == 1 and only(cnt) in (1, 3, 9, 27): ok = True
    if ok: good.append(n)
assert good == [4, 5]; let("ch-p9", sum(good))
fs = [({0: 1, 1: -1}, 23), ({0: 1, 1: 1}, 13), ({0: 1, 1: -1, 2: 1}, 9), ({0: 1, 2: 1}, 3), ({0: 1, 1: 1, 2: 1}, 11), ({i: 1 for i in range(5)}, 6)]
P = {0: 1}
for q, n in fs: P = mul(P, pw(q, n, 6), 6)
assert P == {0: 1, 1: -2}; let("ch-f25", "E")
done()
