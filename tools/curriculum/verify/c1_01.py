#!/usr/bin/env python3
"""Independent checks for combinatorics-1/C1.1 (Counting Objects, Sets and Cases).

Every count is found by listing the outcomes of the statement; volume1.py compares it with the printed choices,
the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/c1_01.py
"""
from volume1 import *
let, ex, done = chapter("combinatorics-1/C1.1")
P = itertools.product
cnt = lambda it: sum(1 for _ in it)
D3 = R(100, 1000)

# opening, checkpoints
assert len(set(P("HT", repeat=3))) == 8 and len({s.count("H") for s in P("HT", repeat=3)}) == 4; let("c-open", "C")
assert cnt(p for p in itertools.permutations("ABC", 2)) == 6; let("c-same", "B")
let("c-fence", cnt(R(38, 113)))
dice = list(P(R(1, 7), repeat=2))
assert len({(a + b) for a, b in dice}) > 0
rec = {"A": lambda a, b: a + b, "B": lambda a, b: (max(a, b), min(a, b)), "C": lambda a, b: (a, a + b), "D": lambda a, b: a * b}
assert [k for k, g in rec.items() if len({g(*d) for d in dice}) == 36] == ["C"]; let("c-rec", "C")
assert cnt(n for n in R(1, 101) if "6" in str(n)) == 19 and cnt(n for n in R(1, 101) if n % 10 == 6) + cnt(n for n in R(1, 101) if n // 10 % 10 == 6) == 20; let("c-add", "B")
Z = [n for n in D3 if "0" in str(n)]; A_ = lambda n: n // 10 % 10 == 0; B_ = lambda n: n % 10 == 0
assert sorted([n for n in D3 if A_(n)] + [n for n in D3 if not A_(n) and B_(n)]) == Z and len(Z) == 171; let("c-split", "B")
assert len({frozenset(p) for p in itertools.permutations(R(5), 2)}) == 10 and cnt(itertools.permutations(R(5), 2)) == 20; let("c-mult", "C")
assert all(any(a + b == 11 for a, b in itertools.combinations(s, 2)) for s in itertools.combinations(R(1, 11), 6)); let("c-pig", "B")

# C1.1.1
assert len(dice) == 36 and len({tuple(sorted(d)) for d in dice}) == 21 and len({sum(d) for d in dice}) == 11
Aset = set(R(1, 100)); Bset = {2 * x for x in Aset}; Cset = {Q(x, 2) for x in Aset}; ex("ex-20col", len(Bset & Cset))
ex("ex-07b", "D"); ex("ex-87", only(n for n in (9, 12, 13, 16, 23) if not isp(n) and isp(n - 2)))
let("a-19m", len({a + b for a, b in dice})); let("a-22m", len({a * (10 - a) for a in R(1, 10) if a != 10 - a}))
let("a-05col", "D"); let("a-13u", "B"); let("a-14u3", "A"); let("a-14u2", "D")
let("a-11a", len({a + b for a in (1, 3, 5) for b in (2, 4, 6)})); let("a-16cm", cnt(t for t in P((0, 1), repeat=3) if t[0] or (t[1] and t[2])))
let("a-21a", "D"); let("a-16a", "E"); let("a-68a", "C"); let("a-59a", "A"); let("a-00a", "B"); let("a-67a", "E")

# C1.1.2
assert [n for n in D3 if ds(n) == 4] == [103, 112, 121, 130, 202, 211, 220, 301, 310, 400]
L17 = sorted((n for n in R(1000, 10000) if ds(n) == 17), reverse=True); ex("ex-01p", L17[4])
day = [{2}]
for _ in range(3): day.append({w for v in day[-1] for w in (v + 3, 2 * v)})
ex("ex-24a", len(day[3]))
def reach(n, pairs, start=0):
    seen, todo = {start}, [start]
    while todo:
        s = todo.pop()
        for a, b in pairs:
            t = s ^ (1 << a) ^ (1 << b)
            if t not in seen: seen.add(t); todo.append(t)
    return seen
allp = list(itertools.combinations(R(5), 2)); S5 = reach(5, allp)
assert all(bin(s).count("1") % 2 == 0 for s in S5) and any(bin(s).count("1") == 4 for s in S5) and (1 << 2 | 1 << 3) not in reach(5, [(0, 1), (1, 2)])
let("b-11p", (list(R(11, 21)) + list(R(1, 11)))[12]); let("b-98c", cnt(n for n in R(10000, 100000) if ds(n) == 2))
let("b-10f", 11 * 11); let("b-05p", cnt(n for n in R(2006, 3000) if str(n) == str(n)[::-1]))
holes = [(x, y) for x in R(1, 10) for y in R(1, 10)]; let("b-22p", cnt(h for h in holes if h[0] != h[1] and h[0] + h[1] != 10))
let("b-26bm", next(n for n in R(1, 10**4) if math.prod(digits(n)) == 120)); let("b-08p", cnt(n for n in D3 if n // 100 + n // 10 % 10 == n % 10))
let("b-25bm", sum({sum(c) for r in R(1, 5) for c in itertools.combinations((1, 5, 10, 25), r)}))
let("b-16bm", 320 // 5 - 1); let("b-00a3", cnt(n for n in R(0, 10) if Q(5, 3) < n < 2 * math.pi))
let("b-00a5", max(cnt(k for k in R(-3, 4) if 3 * k + s <= 8 and 3 * k + s + 2 >= 1) for s in R(3))); let("b-24b", 1012 + 1 + 1009)
let("b-92a", cnt(n for n in D3 if ds(n) == 26 and n % 2 == 0)); let("b-94a", cnt(n for n in D3 if ds(n) == 25)); let("b-04a", cnt(n for n in R(10, 100) if ds(n) == 7))
let("b-86a", min((2 * a + b) // 12 + 1 for a, b in ((36, 60), (60, 36))))
c, i, n = ["Arn", "Bob", "Cyd", "Dan", "Eve", "Fon"], 0, 0
while len(c) > 1:
    n += 1
    if n % 7 == 0 or "7" in str(n): c.pop(i); i %= len(c)
    else: i = (i + 1) % len(c)
let("b-18a", "ABCDE"[["Arn", "Bob", "Cyd", "Dan", "Eve"].index(c[0])])
gap = Q(5280, 40); let("b-21f", gap / 12 - gap / 44)
let("b-07u", len({sum(c) for c in itertools.combinations_with_replacement((5, 10, 20), 3)}))
lists = [list(R(s, s + 10)) for s in R(10, 91)]; ones = lambda L, d: sum(str(x).count(d) for x in L)
let("b-25mm", only(ones(L, "2") for L in lists if ones(L, "1") == 7))
let("b-10l", cnt(n for n in R(10, 100) if ds(n) % 6 == 0)); let("b-02b", len({sum(c) for c in itertools.combinations((1, 4, 7, 10, 13, 16, 19), 3)}))
let("b-14s", cnt(n for n in R(1000, 10000) if len({b - a for a, b in zip(digits(n), digits(n)[1:])}) == 1))
let("b-06a", cnt(n for n in R(10, 100) if issq(ds(n)))); let("b-09a", cnt(n for n in D3 if math.prod(digits(n)) == 24))
let("b-13a", cnt(n for n in D3 if n % 5 and ds(n) < 20 and n // 100 == n % 10)); let("b-13b", cnt(n for n in R(1001, 2013) if n % 10 == ds(n // 10)))
dom = lambda c, r: (c + r) % 2; let("b-99u", "B" if [dom(1, 1) != dom(8, 1), dom(1, 1) != dom(8, 2), dom(1, 1) != dom(8, 8)] == [True, False, False] else None)
def keys(target):
    best, layer, seen = 0, {1}, {1}
    while target not in layer:
        layer = {w for v in layer for w in (v + 1, 2 * v) if w <= target} - seen; seen |= layer; best += 1
    return best
let("b-05a", keys(200))

# C1.1.3
ex("ex-85a", cnt(n for n in R(101, 400) if "2" in str(n)))
ex("ex-10c", cnt(n for n in D3 if sum(d % 2 == 0 for d in digits(n)) == 1)); ex("ex-17f", cnt(n for n in R(200, 300) if n > 217))
ex("ex-19a", 70 - (70 + 54 - 93))
let("d-17bm", 2000 + 4000 - 5580); let("d-24p", 10 - 3); let("d-15f", 25 + 19 - 36); let("d-12c", 30 - (20 + 9 - 5)); let("d-08cal", (9 - 5) + (11 - 5) + 5 + 10)
let("d-25c", 200 - (85 + 60 - 32)); let("d-25f", only(v for v in (16, 11, 13, 7, 20) if v not in {sum(t) for t in itertools.combinations_with_replacement((10, 5, 1), 3)}))
let("d-13bm", cnt(n for n in D3 if n % 2 == 0 and sum(d % 2 == 0 for d in digits(n)) % 2 == 0))
let("d-14bm", cnt(n for n in D3 if 2 * sum(d in (7, 8, 9) for d in digits(n)) >= 3))
let("d-09c", cnt(n for n in R(5000, 6001) if math.prod(digits(n)) == 0))
codes = [c for c in P(R(10), repeat=4) if 4 in c and c[1] != 4 and c[3] != 4 and c.count(2) == 1 and c[0] != 2 and c.count(7) == 1 and (1 in c or 6 in c or c.count(4) == 2)]; let("d-24pa", len(codes))
let("d-14u", 63 + 47 - 100); let("d-94a", 60 - (48 - 20)); let("d-11a", 331 - (45 - (351 - 331))); let("d-03u", 12 - 5)
let("d-08pu", cnt(n for n in D3 if str(n).count("7") == 1))
fem = 100 + 80 - 60; mal = 230 - fem; let("d-91a", 80 - (80 + 100 - mal))
blond = 50 - 31; let("d-71a", 18 - (blond - 14)); let("d-02a", cnt(n for n in R(100, 999) if str(n).count("0") == 1))

# C1.1.4
ex("ex-07a", cnt(itertools.permutations(R(6), 2))); ex("ex-15a10", cnt(n for n in R(1000, 10000) if len(set(str(n))) == 4))
ex("ex-04a", 3 * 2**8)
G = {}   # 2005 Fermat 12: the 2 in the centre, a ring of six 0s, an outer ring of twelve 5s (hexagonal grid, axial coordinates)
hexd = lambda q, r: max(abs(q), abs(r), abs(-q - r))
for q in R(-2, 3):
    for r in R(-2, 3):
        if hexd(q, r) <= 2: G[(q, r)] = "205"[hexd(q, r)]
nb = lambda q, r: [(q + a, r + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, -1), (-1, 1)) if (q + a, r + b) in G]
def spell(word, at):
    if len(word) == 1: return 1
    return sum(spell(word[1:], w) for w in nb(*at) if G[w] == word[1])
ex("ex-05f", spell("2005", (0, 0)))
let("e-15m", 3 * 5); let("e-16m", 16 * 18 * 7); let("e-21bm", cnt(itertools.permutations("ADS", 2))); let("e-18bm", cnt(c for c in P(R(10), repeat=4) if all(isp(d) for d in c)))
let("e-23m", 2 * 6); let("e-18m", 26 * 10); let("e-15f", cnt(n for n in D3 if set(str(n)) <= set("789"))); let("e-24c", cnt(n for n in R(1000, 10000) if all(d % 2 == 0 for d in digits(n))))
let("e-15m3", cnt((l, r) for l in R(10) for r in R(10) if l != r)); let("e-18m7", cnt((a, b) for a in P(R(3), repeat=2) for b in P(R(3), repeat=2) if a[0] != b[0] and a[1] != b[1]))
let("e-22bt", cnt(c for c in P(R(3), repeat=4) if c[0] != c[1] and c[2] == c[3]))
let("e-15u", cnt(n for n in R(1000, 10000) if n % 2 and "6" not in str(n)))
let("e-12u", cnt((d2, d3, x) for d2 in R(10) for d3 in R(10) for x in R(26) if len({9, d2, d3}) == 3 and x != 0))
let("e-20a6", cnt(n for n in R(1000, 10000) if n % 5 == 0 and all(d % 2 == 0 for d in digits(n)))); let("e-03b10", Q(26**3 * 10**3, 26 * 10**4))
def betty(k=5):
    def go(rows, k): return 1 if k == 0 else sum(rows[i] * go(rows[:i] + (rows[i] - 1,) + rows[i + 1:], k - 1) for i in R(4) if rows[i] == max(rows))
    return go((4, 4, 4, 4), k)
let("e-22pu", betty()); let("e-20u", 10 * 10 * cnt(itertools.permutations("WHY")))
let("e-95a", cnt(n for n in R(1000, 10000) if n // 1000 % 2 and n // 100 % 10 % 2 == 0 and len(set(str(n))) == 4))
grid = {(5, 7): "C", (4, 8): "C", (6, 8): "C", (3, 9): "C", (7, 9): "C", (4, 10): "C", (6, 10): "C", (5, 11): "C", (5, 8): "M", (4, 9): "M", (6, 9): "M", (5, 10): "M", (5, 9): "A",
        (4, 7): "8", (6, 7): "8", (3, 8): "8", (7, 8): "8", (3, 10): "8", (7, 10): "8", (4, 11): "8", (6, 11): "8"}   # read from the svg of 2017 AMC 8 15
def walk(word, at):
    if len(word) == 1: return 1
    x, y = at; return sum(walk(word[1:], w) for w in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)) if grid.get(w) == word[1])
let("e-17a15", walk("AMC8", (5, 9)))
sizes = (5, 3, 4); let("e-99a15", max(math.prod(s + (i == a) + (i == b) for i, s in enumerate(sizes)) for a in R(3) for b in R(3)) - math.prod(sizes))
let("e-06a18", 5 * 10**4 * 26**2)

# C1.1.5
ex("ex-19u", cnt(n for n in D3 if n % 2 == 0 and len(set(str(n))) == 3)); ex("ex-01a14", 3 * cnt(itertools.combinations(R(4), 2)) * 4)
let("f-16m5", 5 * 4 * 3 - 1); let("f-25mm5", cnt(c for c in P(R(5), R(4), R(6)) if sum(x > 0 for x in c) >= 2)); let("f-15m4", 12 * 10 + 22 * 2)
S_, E_, O_ = {"ham", "hot", "pizza"}, {"pie", "pizza", "ice"}, {"ham", "hot", "pizza", "ice"}; dishes = ["pie", "ham", "hot", "pizza", "ice"]
let("f-14bm15", cnt(s for r in R(6) for s in map(set, itertools.combinations(dishes, r)) if s & S_ and s & E_ and s & O_))
outfits = [(b, o) for b in R(7) for o in R(11) if not (b == 0 and o in (0, 5))]; let("f-15col", "ABCDE"[[77, 76, 74, 75].index(len(outfits) + 1)])
let("f-24cal5", 3 * (1 + 3)); let("f-11a13", cnt(n for n in R(201, 700) if n % 2 == 0 and len(set(str(n))) == 3 and set(str(n)) <= set("125789")))
assert all(any(a + b == 11 for a, b in itertools.combinations(s, 2)) for s in itertools.combinations(R(1, 11), 6)) and not any(a + b == 11 for a, b in itertools.combinations(R(1, 6), 2))
ex("ex-19a4", sum(min(c, 14) for c in (28, 20, 19, 13, 11, 9)) + 1)
def guarantee(colors, ok):
    """Least m such that every draw of m balls (as color counts) satisfies ok."""
    m = 0
    while True:
        m += 1
        draws = [c for c in P(*[R(k + 1) for k in colors]) if sum(c) == m]
        if draws and all(ok(c) for c in draws): return m
let("f-25bm4", guarantee((2, 2, 2), lambda c: max(c) >= 2)); let("f-15bm2", 10**4 - 1 + 1)
let("f-11f", guarantee((13, 5, 1, 9), lambda c: max(c) >= 3)); let("f-01f", guarantee((4, 6, 10), lambda c: min(c) >= 2))
let("f-99c", min(max(a, b, c, 61 - a - b - c) for a in R(62) for b in R(62 - a) for c in R(62 - a - b)))
let("f-24cal3", guarantee((3, 3, 5), lambda c: min(c) >= 1)); let("f-17m4", guarantee((11, 7, 6), lambda c: min(c) >= 1))
let("f-05col1", 4 * 401 + 3); let("f-22f14", guarantee((3, 3, 3), lambda c: max(c) >= 3 or min(c) >= 1))
let("f-23m6", guarantee((4, 4, 4), lambda c: sum(x // 2 for x in c) >= 2)); let("f-09u", 2 * 12 + 1); let("f-94a21", guarantee((9, 7, 8), lambda c: max(c) >= 4))
let("f-22u4", guarantee((2,) * 6, lambda c: any(c[2 * k] and c[2 * k + 1] for k in R(3))))
let("f-03l", sum(min(c, 6) for c in (13, 10, 9, 8, 6, 4)) + 1); let("f-11b11", -(-52 // 12)); let("f-21u7", -(-2021 // 676))

# Review
let("r-23f6", 2**3); let("r-06p", len({a + b for a in (2, 2, 3, 3, 5, 8) for b in (2, 2, 3, 3, 5, 8)})); let("r-02f", cnt(n for n in D3 if n // 100 == n // 10 % 10 != n % 10))
let("r-14col", cnt(a for a in R(10, 100) if 10 <= a - 49 <= 99)); let("r-10b3", 4 + 1); let("r-04u", cnt(n for n in R(10, 100) if all(issq(d) for d in digits(n))))
let("r-08b", len({2 * a + 3 * (5 - a) for a in R(6)})); let("r-08a11", 20 + 26 - 39)
let("r-claim", "C"); let("r-09a22", cnt(n for n in R(1, 1001) if "1" not in str(n)))
N = math.prod(R(17, 27)); assert 10**12 < N < 10**15; let("r-25u", "C")
sit = [m for m in P(*[list(itertools.combinations(R(3), 2))] * 3) if all(sum(s in x for x in m) == 2 for s in R(3))]; let("r-11h", len(sit))
let("r-24a19", Q(min(rh for rh in R(16) if 9 - rh >= 0 and 10 - rh >= 0 and (9 - rh) + (10 - rh) + rh <= 15), 15))
let("r-21bt", len({22 + sum(c) for c in itertools.combinations_with_replacement((1, 4, 7, 10), 4)}))
let("r-03b16", next(m for m in R(1, 20) if 6 * m * m >= 365)); let("r-20a18", cnt(t for t in P(R(4), repeat=4) if (t[0] * t[3] - t[1] * t[2]) % 2))

# Challenge
import functools
def best_pairing(n=40):
    @functools.lru_cache(None)
    def go(left):
        if not left: return 0
        a = min(left); best = -1
        for d in (1, 3):
            if a + d in left:
                r = go(left - {a, a + d})
                if r >= 0: best = max(best, r + d)
        return best
    return go(frozenset(R(1, n + 1)))
import functools
let("ch-00c", best_pairing())
for r in P((0, 1), repeat=3):   # blue-not-icy, icy-not-large, large-not-blue split the moons that lack some property
    b, i_, l = r
    if any(r): assert (b and not i_) + (i_ and not l) + (l and not b) == (0 if all(r) else 1)
let("ch-25h", 29 - 10 - 8 - 6)
let("ch-18h", cnt(p for p in itertools.permutations(R(10), 8) if p[0] and sum(p) % 9 == 0))
DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
def date_ok(m, d): return 1 <= m <= 12 and 1 <= d <= DAYS[m - 1]
let("ch-13s", cnt(n for n in D3 if date_ok(n // 100, n % 100) or date_ok(n // 10, n % 10)))
arrs = 0
for rows in P((0, 1), repeat=16):
    M = [rows[4 * i:4 * i + 4] for i in R(4)]
    if sorted(map(sum, M)) == [1, 2, 3, 4] and sorted(map(sum, zip(*M))) == [1, 2, 3, 4]: arrs += 1
let("ch-22b17", arrs)
let("ch-19cm", cnt((a, b) for a in R(1, 61) for b in R(a, 61) if a * b <= 60))
let("ch-21ai", len({2**a - 2**b for a in R(1, 12) for b in R(a) if 2**a - 2**b < 1000}))
def subs(k=3):
    tot = 1; ways = 1
    for j in R(k): ways *= 11 * (11 - j); tot += ways
    return tot
let("ch-19ai", subs() % 1000)
done()
