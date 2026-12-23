"""C1.7: every answer, by listing outcomes or by exact recursion."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial, ceil, isclose
from volume1 import *

let, ex, done = chapter("combinatorics-1/C1.7")
R = lambda a, b: range(a, b + 1)
D = R(1, 6)


def mean(it):
    it = list(it)
    return F(sum(it), 1) / len(it)


def pr(space, cond):
    space = list(space)
    return F(sum(1 for o in space if cond(o)), len(space))


def share(*p):
    """chance of each player in repeated rounds; p = success chance on each turn"""
    q, w = F(1), []
    for x in p:
        w.append(q * x); q *= 1 - x
    return [x / sum(w) for x in w]


def binom(n, k, p):
    return comb(n, k) * p**k * (1 - p)**(n - k)


# opening, 7.1
assert mean([3, 3, 0]) == mean([12, 0, 0, 0, 0, 0]) == 2 == mean([4, 2, 2, 0]); let("c-open", "D")
ch = {1: F(1, 4), 2: F(1, 2), 3: F(1, 4)}
ex("ex-gr", sum(ch[n] * sum(__import__("math").prod(ch[c] for c in t) for t in product(ch, repeat=n) if sum(t) == 4) for n in ch))
assert [sum(max(a, b) == k for a in D for b in D) for k in D] == [1, 3, 5, 7, 9, 11]
assert pr(product((1, -1), repeat=3), lambda t: sum(t) == 1) == F(3, 8); let("c-rv", "C")
let("a-miss", (1 - F(1, 5)) / 4)
let("a-25", sum(F(1, 4) * F(1, 5 - k) for k in (2, 3, 4)))
let("a-18m", pr(product(R(1, 4), R(3, 6)), lambda t: sum(t) == 7))
let("a-18s", pr(product(R(1, 9), R(1, 11)), lambda t: t[0] >= t[1]))
let("a-22", pr(product(D, D, (4, 2), (4, 2)), lambda t: t[0] + t[1] > t[2] * t[3]))
let("a-18", "D")
assert pr(permutations(R(1, 5), 3), lambda t: t[0] + t[1] <= 4 < sum(t)) == F(1, 5)
v = F(2, 5) * pr(product(R(1, 50), repeat=2), lambda t: t[0] > t[1]) + F(3, 5) * pr(product(R(1, 50), repeat=2), lambda t: t[0] + 1 > t[1])
let("a-19", v.numerator + v.denominator)
assert pr(product((0, 1), repeat=3), lambda t: t[0] == t[1] + t[2]) == F(3, 8); let("a-00", "B")
assert pr(product((0, 1), repeat=4), lambda t: sum(t) >= 2) == F(11, 16); let("a-02", "E")

# 7.2
assert pr(product(D, D), lambda t: t[0] % 2 == 0 and t[0] == t[1]) * 60 == 5; ex("ex-06", "D")
ex("ex-13", sum(F(6 - r, 1) * (r * r - (r - 1)**2) for r in R(1, 5)) / 25)
assert mean([8] + [0] * 9) - 1 == F(-1, 5); let("c-ev", "B")
assert F(5 * 4 + 10 * 3 + 25 * 2, 10) == 10; let("b-12", "C")
assert F(5000, 10000) - 1 == F(-1, 2); let("b-08", "E")
assert round(float(F(18 - 20, 38)), 2) == -0.05; let("b-10", "A")
let("b-21", mean(x for x in D if x > mean(D)))
assert mean([-1 if c else (0 if d % 2 == 0 else 5) for c in (0, 1) for d in D]) == F(3, 4); let("b-15", "A")
let("b-fair", F(25 * 156, 100) - 30)
assert mean((1 if n == 1 else 2 if n == 2 else -1) for n in [(a == 1) + (b == 1) for a in R(1, 4) for b in R(1, 4)]) == F(-1, 16); let("b-07", "B")
r = []
for i in range(4):
    a = [F(1), F(2), F(3), F(4)]; x = a.pop(i); a = [t + x / 3 for t in a]
    for j in range(3):
        b = a[:]; y = b.pop(j); r.append(max(t + y / 2 for t in b))
let("b-19", mean(r))
g = lambda p: p * p + 2 * (1 - p)**2 + 6 * p * (1 - p) - 2
assert all(g(F(i, 300)) <= g(F(1, 3)) for i in R(0, 300)); let("b-16", g(F(1, 3)))

# 7.3
assert 64 * (1 - F(1, 8)) == 56; ex("ex-15", "D")
W = list(product("HT", repeat=4)); hh = lambda w: sum(w[i] == w[i + 1] == "H" for i in range(3))
assert mean(map(hh, W)) == F(3, 4) and pr(W, hh) == F(1, 2)
assert sorted("".join(w) for w in W if hh(w) > 1) == ["HHHH", "HHHT", "THHH"]
def sw(i, j):
    p = list(range(5))
    for k in (i, j): p[k], p[(k + 1) % 5] = p[(k + 1) % 5], p[k]
    return sum(p[k] == k for k in range(5))
assert mean(sw(i, j) for i in range(5) for j in range(5)) == F(11, 5); ex("ex-21", "D")
v = 5 * mean(abs(a - b) for a, b in combinations(R(1, 10), 2)); assert v == F(55, 3); ex("ex-96", v.numerator + v.denominator)
assert mean(sum(p[i] == i for i in range(4)) for p in permutations(range(4))) == 1; let("c-lin", "A")
let("d-24", F(6, 30) * 20)
let("d-16", F(2016, 4))
assert isclose(sum(.5**k for k in range(60)), 2); let("d-20", 2)
L = [1, 2, 3, 11, 12, 13, 14]; assert 6 * mean((a - b)**2 for a, b in combinations(L, 2)) == 392; let("d-08", "D")
v = mean(len(set(t)) for t in product(range(10), repeat=4)); let("d-15", v.numerator + v.denominator)
a16 = mean(a * b + b * c + c * a for a, b, c in product((3, 4, 5), repeat=3)); assert a16 / 4 == 12; let("d-13", 12 + 3)
v = mean(F(sum(sum(t[j] == t[i] for j in range(i)) for i in range(5)), 5) for t in product(range(3), repeat=5)); let("d-22", v)
e = F(1, 2)
for _ in range(50): e = F(1, 2) * 2 * e + F(1, 4)
let("d-22m", e)
def board(x, k):
    return F(0) if k == 0 else sum((str(y).count("1") + board(y, k - 1)) for y in (3 * x + 1, x // 3)) / F(2)
v = board(2, 4); assert v == F(11, 16); let("d-23p", v.numerator + v.denominator)
bees, st = F(1), F(0)
for _ in range(4): st += bees / 2; bees *= F(3, 2)
let("d-25m", st.numerator + st.denominator)
T = [(1, 1, 0), (1, 1, 1), (0, 1, 1)]
v = mean(sum(sum(c) % 2 for c in zip(*s)) for s in product(T, repeat=3)); let("d-20b", v.numerator + v.denominator)
let("d-25s", 4 * mean(min(d, 10 - d) for d in range(10)))
let("d-22d", 6 * mean(sum(p[i] != max(p[:i + 1]) for i in range(5)) for p in permutations(range(5))))
v = mean(1 + (i == 0) + (i == 42) + (j == 0) + (j == 42) for i in range(43) for j in range(43)); let("d-21", v.numerator + v.denominator)
v = 5 - 2 * F(comb(23, 3), comb(24, 4)); assert v == F(14, 3); let("d-23", v.numerator + v.denominator)
let("d-18", 49 * mean(abs(a - b) for a, b in combinations(R(1, 50), 2)))
seats = [(0,) + tuple(1 if i in m else 0 for i in range(9)) + (0,) for m in combinations(range(9), 5)]
let("d-25p", 2 + mean(sum(s[i] != s[i + 1] for i in range(10)) for s in seats))
z = list(combinations(range(8), 3)); ru = mean(1 + sum((i in m) != (i + 1 in m) for i in range(7)) for m in z); assert ru == 1 + F(2 * 5 * 3, 8)
let("d-16l", 1 + F(2 * 15 * 9, 24))

# 7.4
v = pr(product("HT", repeat=6), lambda t: "T" in t and t.index("T") % 2 == 0); assert v == F(21, 32); ex("ex-15f", "A")
let("c-model", "B")
assert F(comb(5, 2), 32) == F(5, 16); let("f-23", "A")
let("f-14", pr(product("HT", repeat=5), lambda t: "H" in t and t.index("H") == 3))
let("f-13", pr(product("HT", repeat=5), lambda t: all(t[i] != t[i + 1] for i in range(4))))
let("f-25", pr(product("HT", repeat=3), lambda t: "HH" in "".join(t)))
assert pr(product("HT", repeat=3), lambda t: len(set(t)) == 1)**2 == F(1, 16); let("f-18", "A")
let("f-22", (1 - F(1, 4))**4)
def die(t):
    v = list(D)
    for i in t: v[i] += 1
    return max(v) >= 7
let("f-23b", pr(product(range(6), repeat=3), die))

# 7.5
E = [F(120 * n * (6 - n), 6) for n in range(7)]; assert max(E) == 180 and E.index(180) == 3; ex("ex-10", "(3,180)")
S = {s: s * sum(a + b == s for a in D for b in R(1, 8)) for s in R(2, 14)}; ex("ex-12", max(S, key=S.get))
assert [S[s] for s in (9, 10, 11)] == [54, 50, 44]
assert mean([60] + [4] * 10 + [0] * 89) == 1; let("c-goal", "C")
assert F(1, 2) + 4 * F(1, 5) == 13 * F(1, 10); let("g-own", F(1, 2) + F(1, 5))
di = [abs(a - b) for a in D for b in D]; mo = max(set(di), key=di.count); assert mo == 1; let("g-mode", mean(di) - mo)
@lru_cache(None)
def tot(s, t): return F(s == t) if s > 12 else sum(tot(s + k, t) for k in D) / 6
assert max(R(13, 18), key=lambda t: tot(0, t)) == 13; let("g-10", "A")
assert sorted((4, 2, 3, 2, 1))[-1] == sum(x > 2 for x in D); let("g-11", "A")
assert F(1, 4) > F(1, 6); let("g-six", mean([6, 0, 0, 0]))
let("g-12", sum(binom(8, k, F(1, 2)) for k in R(4, 8)))

# 7.6
assert binom(5, 2, F(1, 6)) == F(1250, 7776) and 1 - binom(5, 0, F(1, 6)) - binom(5, 1, F(1, 6)) == F(1526, 7776)
assert pr(product(D, repeat=5), lambda t: t[4] == 6 and t.count(6) == 2) == F(500, 7776)
wait = lambda p: float(sum(k * (1 - p)**(k - 1) * p for k in R(1, 400)))
assert isclose(wait(F(1, 3)), 3); ex("ex-00", 3)
assert share(F(2, 5), F(2, 5))[1] == F(3, 8); ex("ex-09", "C")
assert F(comb(5, 2) * 5, comb(10, 3)) == F(5, 12) and sum(k * F(comb(5, k) * comb(5, 3 - k), 120) for k in range(4)) == F(3, 2)
assert F(4, 5)**2 / 5 == F(16, 125) and binom(3, 1, F(1, 5)) == F(48, 125); let("c-bern", "D")
assert binom(3, 2, F(1, 4)) == F(9, 64); let("h-18", "A")
assert round(float(binom(5, 4, F(1, 5)) + binom(5, 5, F(1, 5))), 4) == .0067; let("h-08", "A")
assert binom(3, 1, F(1, 4)) == F(27, 64); let("h-13", "A")
assert all(binom(n, 3, F(1, 6)) == comb(n, 3) * F(1, 5)**3 * F(5, 6)**n for n in R(3, 12)); let("h-13c", "D")
assert binom(5, 3, F(2, 7)) == 10 * F(2, 7)**3 * F(5, 7)**2; let("h-16", "B")
assert binom(10, 5, F(1, 5)) == F(63 * 4**6, 5**10); let("h-12", "E")
assert sum(binom(8, k, F(1, 2)) for k in R(5, 8)) == F(93, 256); let("h-15", "C")
v = F(3, 4)**6; let("h-16c", v.numerator + v.denominator)
assert isclose(wait(F(1, 5)), 5); let("h-16m", 5)
assert min(n for n in R(1, 99) if 1 - F(35, 36)**n > F(1, 2)) == 25; let("h-11", "C")
let("h-24", share(F(1, 4), F(1, 4))[1])
a, b = F(1, 20), F(1, 22); let("h-22", a * (1 - b) / (1 - (1 - a) * (1 - b)))
let("h-10d", share(F(1, 6), F(2, 6), F(3, 6))[2])
let("h-22m", share(F(1, 3), F(1, 3))[0])
let("h-10a", min(t for t in R(1, 10) if share(F(4, 10), F(t, 10))[1] >= F(1, 2)))
let("h-20", pr(combinations(range(9), 5), lambda s: sum((i in s) == (i < 5) for i in range(9)) >= 5))
let("h-24m", min(n for n in R(1, 30) if binom(n, 1, F(1, 4)) > 2 * binom(n, 1, F(1, 2))))
let("h-15m", F(1, 6) / (1 - F(5, 12))); assert isclose(sum((5 / 6)**(n - 1) / 6 * .5**(n - 1) for n in R(1, 99)), 2 / 7)

# review
let("r-16", 1 - F(3, 5)**2)
let("r-o1", mean([1, 1, 1, 1, 2, 8]))
let("r-o2", mean(sum(p[i] > p[i + 1] for i in range(4)) for p in permutations(range(5))))
let("r-19", pr(product(R(1, 4), repeat=4), lambda t: t[0] * t[1] * t[2] * t[3] % 4 == 0))
let("r-10", 1 - (1 - pr(product(D, D), lambda t: t[0] == 3 * t[1] or t[1] == 3 * t[0]))**3)
let("r-claim", "D")
assert pr(product(D, repeat=3), lambda t: sorted(t)[0] + 2 == sorted(t)[1] + 1 == sorted(t)[2]) == F(1, 9); let("r-77", "B")
let("r-o3", next(n for n in R(2, 99) if F(comb(n, 2), 9) == 5))
v = pr(product((1, -1), repeat=11), lambda t: abs(sum(t)) > abs(sum(t[:10]))); let("r-21m", v.numerator + v.denominator)
let("r-21l", pr(combinations([1, 2, 3, 4] * 4, 4), lambda t: sum(t) == 13))
assert isclose(wait(F(1, 3)) + wait(F(1, 2)), 5); let("r-o4", 5)

# challenge
def low(n, k): return mean(min(c) for c in combinations(R(1, n), k))
assert all(low(n, k) == 1 + F(n - k, k + 1) == F(n + 1, k + 1) for n in R(2, 9) for k in R(1, n)); let("ch-18", F(2019, 1001))
state = {"": F(1)}; hit = F(0)
for _ in range(8):
    nx = {}
    for s, p in state.items():
        for c in "2018":
            t = (s + c)[-4:]
            if t == "2018": hit += p / 4
            else: nx[t] = nx.get(t, 0) + p / 4
    state = nx
let("ch-18b", hit)
K = [(a, b) for a in (-2, -1, 1, 2) for b in (-2, -1, 1, 2) if abs(a) != abs(b)]
assert all(mean(sum(m[0] for m in t)**2 + sum(m[1] for m in t)**2 for t in product(K, repeat=n)) == 5 * n for n in (1, 2, 3)); let("ch-16", 5 * 2016)
cells = [(i, j) for i in range(4) for j in range(4)]
cov = [sum(1 << (4 * i + j) for i, j in cells if max(abs(i - a), abs(j - b)) <= 1) for a, b in cells]
@lru_cache(None)
def fill(m):
    if m == 65535: return F(0)
    n = [m | c for c in cov]; same = n.count(m)
    return (16 + sum(fill(x) for x in n if x != m)) / F(16 - same)
v = fill(0); assert v == F(25, 3); let("ch-21", v.numerator + v.denominator)
M = [((0, 1), 2), ((1, 0), 2), ((1, 1), 4), ((0, 0), 1)]
def ab(n):
    s = F(0)
    for t in product(M, repeat=n):
        w = F(1)
        for _, p in t: w *= F(p, 9)
        s += w * sum(m[0][0] for m in t) * sum(m[0][1] for m in t)
    return s
assert all(ab(n) == F(4, 9) * n * n for n in (1, 2, 3)); let("ch-19", F(4, 9) * 2019**2)
let("ch-15", mean(100000 * a + 10000 * b + 1000 * c + 100 * d + 10 * e + f for a, b, c in combinations(R(1, 9), 3) for d in R(1, 9) for e in R(1, d) for f in R(1, e)))
def lastset(n):
    @lru_cache(None)
    def go(col):
        if len(col) == 1: return F(bin(col[0]).count("1"))
        r = []
        for i, j in combinations(range(len(col)), 2):
            rest = [col[k] for k in range(len(col)) if k not in (i, j)]
            for x in (col[i] | col[j], col[i] & col[j]): r.append(go(tuple(sorted(rest + [x]))))
        return mean(r)
    return go(tuple(R(1, 2**n - 1)))
assert lastset(2) == F(4, 3); let("ch-17", F(8 * 2**7, 2**8 - 1))
def stop(o, k):  # o other cards, k aces and k kings
    n = o + 2 * k; r = []
    for a in combinations(range(n), k):
        rest = [i for i in range(n) if i not in a]
        for b in combinations(rest, k): r.append(max(a[0], b[0]) + 1)
    return mean(r)
form = lambda o, k: 2 * F(o + 2 * k + 1, k + 1) - F(o + 2 * k + 1, 2 * k + 1)
assert all(stop(o, k) == form(o, k) for o in (1, 2, 3) for k in (1, 2)); let("ch-22", form(44, 4))
A = comb(5, 4) * comb(5, 1) * comb(66, 22); B = comb(3, 1) * comb(5, 3) * comb(66, 23); let("ch-21c", F(B, 3) / (A + B))
assert abs(float(sum(6 * F(1, 8)**(i + d) for i in R(1, 40) for d in R(1, 40))) - 6 / 49) < 1e-12; let("ch-21b", "A")
done()
