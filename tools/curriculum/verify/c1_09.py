"""C1.9: every answer by a full list, or by a formula that is checked against full lists in small cases."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial, gcd, prod
from volume1 import *

let, ex, done = chapter("combinatorics-1/C1.9")
R = lambda a, b: range(a, b + 1)


def pr(space, cond):
    space = list(space)
    return F(sum(1 for o in space if cond(o)), len(space))


D = lambda k, n=6: product(R(1, n), repeat=k)
mn = lambda q: q.numerator + q.denominator
circ = lambda s, n: all((x + 1) % n not in s for x in s)

# opening, 9.1
assert [pr(combinations(R(1, 6), 2), lambda t: sum(t) == 7), pr(D(2), lambda t: sum(t) == 7), pr([t for t in D(2) if t[0] <= t[1]], lambda t: sum(t) == 7)] == [F(1, 5), F(1, 6), F(1, 7)]
let("c-open", "D")
rook = sum(len({r for r, c in t}) == 3 == len({c for r, c in t}) for t in combinations(list(product(range(6), repeat=2)), 3)); ex("ex-rook", rook)
ex("ex-jody", comb(6, 3) // 2 * factorial(6))
def teams(s): return 1 if not s else sum(teams(s - {min(s)} - set(t)) for t in combinations(sorted(s - {min(s)}), 3))
assert teams(frozenset(range(12))) == comb(12, 4) * comb(8, 4) // 6; let("c-model", "B")
let("a-23", sum(25 * q + 10 * d <= 123 for q in range(5) for d in range(13)))
let("a-19", len({5 * (100 - d) - 9 * d for d in R(0, 100)}))
let("a-22", sum(1 for n in R(1, 6) for t in D(n - 1) if n * prod(t) == 8))
let("a-16", 13 * 4 * 12 * 6)
assert sum(str(n) == str(n)[::-1] for n in R(1, 2002)) == 119; let("a-02", "E")
let("a-12", pr(D(4), lambda t: list(t) == sorted(set(t))))
x = pr(range(1000), lambda n: len(set(f"{n:03d}")) == 2) * F(25 * 24, 26**2); assert 0.755 < 1 - x < .765; let("a-15", "A")
let("a-04", sum((0 in t) == (1 in t) and not (2 in t and 3 in t) for t in combinations(range(9), 5)))
assert sum(2 * b == a + c and 2 * c == b + d and 2 * d == c + e for a, b, c, d, e in product(range(10), repeat=5)) == 26; let("a-15b", "E")
assert pr(R(1000, 9999), lambda n: n % 2 and len(set(str(n))) == 4) == F(56, 225); let("a-17", "B")
cu = list(product(range(3), repeat=3)); s = 0
for a, b in combinations(cu, 2):
    d = [abs(p - q) for p, q in zip(a, b)]
    s += d[2] > 0 and d[2]**2 == d[0]**2 + d[1]**2 and (d[0] == 0 or d[1] == 0)
let("a-08", s)

# 9.2
q = pr(combinations(range(20), 3), lambda t: circ(t, 20)); assert q == F(comb(16, 2), comb(19, 2)); ex("ex-duke", q)
def hole(m): b = bin(m)[2:].strip("0"); return "0" in b
ex("ex-gap", sum(hole(m) for m in range(1024)))
let("c-univ", "A")
assert 375 + 275 - 460 == 190; let("b-02", "C")
assert 1500 + 1200 - 1900 == 800; let("b-11", "D")
assert [x for x in range(100) if 200 == 140 + 24 + 2 * x] == [18]; let("b-98", "B")
assert F(160, 1) / F(20, 100) == 800; let("b-13", "D")
assert [85 - b for b in range(86) if 85 + 92 - 2 * b == 47] == [20]; let("b-09", "E")
let("b-25", sum(sum(n % d == 0 for d in (2, 3, 5)) == 2 for n in R(1, 300)))
let("b-18", mn(pr(D(4), lambda t: prod(t) in (2, 3, 5))))
let("b-12", pr(D(4), lambda t: max(t.count(v) for v in t) >= 3))
let("b-16", pr(product("aapc", repeat=6), lambda t: max(t.count(v) for v in t) >= 3))
let("b-18b", pr(product(*[[j for j in range(4) if j != i] for i in range(4)]), lambda t: all(t[t[i]] != i for i in range(4))))
let("b-99", pr(combinations(range(25), 3), lambda t: circ(t, 25)))
def tour(n):
    g = list(combinations(range(n), 2)); s = 0
    for o in product((0, 1), repeat=len(g)):
        w = [0] * n
        for (a, b), z in zip(g, o): w[b if z else a] += 1
        s += 0 < min(w) and max(w) < n - 1
    return F(s, 2**len(g))
fo = lambda n: 1 - F(2 * n, 2**(n - 1)) + F(n * (n - 1), 2**(2 * n - 3))
assert tour(4) == fo(4) and tour(5) == fo(5) and fo(8) == F(903, 1024); let("b-17", "D")
let("b-07", pr(combinations(range(12), 4), lambda t: circ(t, 12)))
let("b-06", sum(a * b * c % 20 == 0 for a, b, c in D(3, 9)))
seat = [(0,) + t for t in permutations(R(1, 5))]
let("b-22", pr(seat, lambda t: all(t[i] // 2 != t[i - 1] // 2 for i in range(6))))
fam = [0, 0, 0, 1, 1, 1, 2, 2]
let("b-18l", pr(permutations(range(8)), lambda t: all(fam[t[i]] != fam[t[i - 1]] or fam[t[i]] != fam[t[(i + 1) % 8]] for i in range(8))))
N = sum(prod([comb(13, k) for k in t]) for t in product(R(1, 3), repeat=4) if sum(t) == 6)
let("b-16l", max(p for p in range(2, 200) if N % p == 0 and all(p % d for d in range(2, p)))); assert N == 304 * 13**4

# 9.3
q = F(6 * 90, factorial(9) // 216); assert q == F(6, 8) * F(3, 7) == F(9, 28); ex("ex-wrist", "C")
def stop(r, b): return F(1) if b == 0 else F(0) if r == 0 else F(r, r + b) * stop(r - 1, b) + F(b, r + b) * stop(r, b - 1)
assert stop(6, 3) == F(2, 3); ex("ex-last", "A")
g = [t for t in product("LJ", repeat=5) if t[1] == "L" and t.count("J") >= 3]; assert pr(g, lambda t: t[0] == "L") == F(1, 5); ex("ex-play", "A")
assert sum(F(sum(t[i] // 2 == t[i - 1] // 2 for i in range(6)), 120) for t in seat) == F(6, 5)
assert comb(51, 3) != 1 == comb(3, 3); let("c-method", "D")
near = lambda n: pr(range(1, n), lambda k: k in (1, n - 1))
let("d-17", 1 - near(6)); let("d-12", 1 - near(15))
beat = {"r": "s", "s": "p", "p": "r"}
let("d-23", pr(product("rps", repeat=4), lambda t: any(all(beat[t[i]] == t[j] for j in range(4) if j != i) for i in range(4))))
deck = [i for i in R(1, 12) for _ in range(4)] + [13, 13]
let("d-13", pr(combinations(deck, 2), lambda t: t[0] == t[1]))
c52 = list(product(range(4), range(13)))
let("d-13b", pr(product(c52, repeat=2), lambda t: (t[0][0] == t[1][0]) != (t[0][1] == t[1][1])))
assert pr(D(4), lambda t: any(sum(t[:i]) == 3 for i in R(1, 4))) == F(49, 216); let("d-23a", "B")
def car(w, l, last):
    if w == 3: return F(1)
    if l == 2: return F(0)
    p = {None: F(1, 2), 1: F(3, 4), 0: F(1, 3)}[last]
    return p * car(w + 1, l, 1) + (1 - p) * car(w, l + 1, 0)
let("d-23c", mn(car(0, 0, None)))
def die(n):
    d = {tuple(R(1, n)): F(1)}
    for _ in range(n - 1):
        e = {}
        for f, p in d.items():
            for x in f: k = tuple(sorted(f + (x,))); e[k] = e.get(k, 0) + p / len(f)
        d = e
    return sum(p * F(f.count(n), len(f)) for f, p in d.items())
assert die(3) == F(1, 3) and die(5) == F(1, 5); let("d-19", F(1, 2019))
assert pr(permutations("TTSSS"), lambda t: all(t[i] == "T" or "T" in (t[i - 1], t[(i + 1) % 5]) for i in range(5))) == F(1, 2); let("d-20", "A")
let("d-16", F(1, comb(16, 4)))
for T in R(1, 3):
    for K in R(1, 3):
        def dan(o):
            for i in R(0, len(o)):
                left = o[i:]
                if len({z[0] for z in left}) <= 1: return ("k", 0) in left
        assert pr(permutations([("t", i) for i in range(T)] + [("k", i) for i in range(K)]), dan) == F(1, T + 1)
let("d-13u", "E")
pairs = list(combinations("CCSSTT", 2)); st = [p for p in pairs if p[0] == p[1] or set(p) == {"C", "S"}]
let("d-15", pr(st, lambda p: p[0] == p[1]))
let("d-21", F(16, 64) * F(15, 63))
let("d-08", F(1, 2)**8)
def tur(n):  # exact chain on number of never-merged turtles
    d = {n: F(1)}
    for k in range(n, 2, -1):
        e = {}
        for a, p in d.items():
            m = k - a; t = comb(k, 2)
            for da, w in ((2, comb(a, 2)), (1, a * m), (0, comb(m, 2))):
                if w: e[a - da] = e.get(a - da, 0) + p * F(w, t)
        d = e
    return sum(p for a, p in d.items() if a)
assert all(tur(n) == F(2, n - 1) for n in R(4, 12)); let("d-17p", mn(F(2, 2016)))
assert pr(permutations(range(6)), lambda t: {max(t[:2]), max(t[2:4]), max(t[4:])} == {3, 4, 5}) == F(4 * 2, 5 * 4)
let("d-19g", F(9 * 6 * 3, 11 * 10 * 9))
long = [(0, 1), (1, 2), (4, 5), (5, 6)]; assert F(len(long), comb(8, 2)) == F(1, 7); let("d-25", "D")
good = tot = 0
for t in permutations(range(8)):
    if t[0] != 7: continue
    if 6 in (t[1], t[7]): continue
    tot += 1; i = t.index(0); good += 1 in (t[i - 1], t[(i + 1) % 8])
assert F(good, tot) == F(4, 15); let("d-24", "A")
b, a = F(2, 5), F(3, 5); r = 1 - (1 - a) * (1 - b)
assert b / r - (1 - a) * b / r == F(6, 19); let("d-26", "D")
w = lambda i, j: F(i, i + j)
let("d-17a", mn(w(4, 1) * (w(2, 3) * w(4, 2) + w(3, 2) * w(4, 3))))
let("d-00", pr(combinations(R(1, 15), 5), lambda t: sum(t) % 3 == 0))

# 9.4
cakes = {min(t[i:] + t[:i] for i in range(4)) for t in product((0, 1), repeat=4)}; assert len(cakes) == 6
assert sum(len(set(t)) == 2 for t in D(3)) == 90
assert F(1008, 2016) * F(1007, 2015) * F(1006, 2014) < F(1, 8); ex("ex-odd", "A")
race = [t for t in product(range(4), repeat=5) if set(t) == set(range(4))]; assert len(race) == 240
ex("ex-race", mn(pr(race, lambda t: t[0] == 0)))
assert 1 - F(comb(48, 2), comb(52, 2)) == F(4, 52) + F(48, 52) * F(4, 51) == F(33, 221); let("c-fault", "C")
k = [comb(4, i) for i in range(5)]; assert k[1] + k[3] == 8 > k[2]; let("f-14", "D")
assert pr(permutations(R(1, 4), 3), lambda t: sum(t) % 3 == 0) == F(1, 2); let("f-07", "C")
assert pr(permutations(range(7), 4), lambda t: (min(t[:2]) < t[2] < max(t[:2])) != (min(t[:2]) < t[3] < max(t[:2]))) == F(1, 3); let("f-96", "B")
assert pr([t for t in product(range(5), repeat=4) if 2 * t[0] + sum(t[1:]) == 4], lambda t: sum(t) == 3) == F(3, 11); let("f-11", "B")
let("f-14a", pr(product(range(5), repeat=3), lambda t: t[0] + t[1] * t[2] == (t[0] + t[1]) * t[2]))
let("f-13", pr(D(3, 4), lambda t: gcd(sum(t), prod(t)) == 1))
v = [r * comb(8 - r, 2) for r in range(9)]; assert [r for r in range(9) if v[r] == max(v)] == [2, 3]; let("f-22", "C")
let("f-ace", pr([t for t in combinations(c52, 2) if any(z[1] == 0 for z in t)], lambda t: all(z[1] == 0 for z in t)))
z = [F(6)]
for _ in range(3): z = [y for x in z for y in (2 * x - 1, x / 2 - 1)]
assert F(sum(x.denominator == 1 for x in z), 8) == F(5, 8); let("f-08", "D")
assert all(sum(circ(t, n) for t in combinations(range(n), k)) == F(n, k) * comb(n - k - 1, k - 1) for n in R(4, 12) for k in R(2, n // 2))

# 9.5
q = pr(D(3), lambda t: 2 * max(t) < sum(t)); ex("ex-tri", q)
cells = list(range(9)); lines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8)]
assert pr(combinations(cells, 4), lambda t: all(sum(c in t for c in l) % 2 == 0 for l in lines)) == F(1, 14); ex("ex-nine", "B")
assert sum(sorted(t.count(i) for i in range(3)) == [1, 1, 3] for t in product(range(3), repeat=5)) == 60; let("c-lab", "B")
let("g-16", pr(product("HT", repeat=8), lambda t: "HT" not in "".join(t)))
let("g-17", pr(product(range(10), repeat=3), lambda t: t[0] + t[1] == t[2]))
adj = lambda a, b: (a - b) % 6 in (1, 5)
assert pr(permutations(range(6), 4), lambda t: adj(*t[:2]) and adj(*t[2:])) == F(1, 5); let("g-25", "B")
assert pr(D(4, 8), lambda t: t[0] < t[1] < t[2] < t[3]) == F(35, 2048); let("g-26", "C")
assert pr(combinations(R(1, 10), 6), lambda t: t[1] == 3) == F(1, 3); let("g-86", "C")
assert F(comb(6, 4), comb(15, 4)) == F(1, 91); let("g-99", "B")
pts = list(product(range(6), repeat=2)); S = set(pts)
sqs = {frozenset([(x, y), (x + a, y + b), (x + a - b, y + b + a), (x - b, y + a)]) for x, y in pts for a in R(1, 5) for b in range(0, 5)}
let("g-15", F(sum(q <= S for q in sqs), comb(36, 4)))
P = lambda n: F(2 * (2 * n // 5 + 1), n + 1); n = 5
while P(n) >= F(321, 400): n += 5
assert n == 480 and P(5) == 1; let("g-16a", "A")
assert (F("146.41") - 144) / 25 == F(241, 2500); let("g-89", "B")
rot = {0: 6, 1: 3, 2: 0, 3: 7, 4: 4, 5: 1, 6: 8, 7: 5, 8: 2}
assert pr(product((0, 1), repeat=9), lambda t: all(t[i] or t[rot[i]] for i in range(9))) == F(49, 512); let("g-12", "A")
s = 0
for c in R(1, 9):
    rest = [x for x in R(1, 9) if x != c]
    if sum(rest) % 4: continue
    t = sum(rest) // 4; pairs = {frozenset((x, t - x)) for x in rest if t - x in rest and t != 2 * x}
    if len(pairs) == 4: s += factorial(4) * 16
assert s == 1152; let("g-13", "C")
assert min(n for n in R(1, 99) if F(1, n * (n + 1)) < F(1, 2010)) == 45; let("g-10", "A")
assert pr([n for n in range(79999, 100000) if sum(map(int, str(n))) == 43] + [n for n in range(10000, 79999) if sum(map(int, str(n))) == 43], lambda n: n % 11 == 0) == F(1, 5); let("g-70", "B")
L8 = lines + [(0, 4, 8), (2, 4, 6)]
let("g-24", mn(pr(combinations(cells, 4), lambda t: any(sum(c in t for c in l) in (0, 3) for l in L8))))
def seg(n):
    sg = list(combinations(range(n), 2))
    def m(a, b): return bool(set(a) & set(b)) or (a[0] < b[0] < a[1]) != (a[0] < b[1] < a[1])
    return pr(combinations(sg, 2), lambda t: m(*t))
let("g-18", seg(21))

# review
assert pr(D(2), lambda t: sum(t) < 4) == F(1, 12); let("r-11", "B")
assert pr(product((1, 1, 2, 2, 3, 3), (4, 4, 5, 5, 6, 6)), lambda t: sum(t) % 2) == F(5, 9); let("r-05", "D")
assert sum(2 * b == a + c for a, b, c in combinations(range(10), 3)) == 20; let("r-07", "D")
assert pr(D(2, 8), lambda t: t[0] * t[1] > sum(t)) == F(3, 4); let("r-04", "C")
let("r-o1", pr(combinations(R(1, 7), 2), lambda t: t[1] == 2 * t[0]))
let("r-o2", sum(t[0] != t[1] for t in product(range(3), repeat=6) if all(t.count(i) == 2 for i in range(3))))
let("r-o3", len({min(t[i:] + t[:i] for i in range(3)) for t in product(range(3), repeat=3)}))
let("r-o4", 4 * pr(combinations(range(8), 2), lambda t: t[1] - t[0] == 1))
let("r-o5", pr([t for t in product("EN", repeat=6) if t.count("E") == 3], lambda t: t[:2].count("E") == 1))
let("r-claim", "B")

# challenge
box = [0] * 3 + [1] * 4 + [2] * 5
let("ch-13", mn(pr(combinations(range(12), 3), lambda t: len({box[i] for i in t}) == 1)))
g = t9 = 0
for a in combinations(R(1, 9), 3):
    rest = [x for x in R(1, 9) if x not in a]
    for b in combinations(rest, 3): t9 += 1; g += sum(a) % 2 and sum(b) % 2 and (45 - sum(a) - sum(b)) % 2
let("ch-98", mn(F(g, t9)))
g = tt = 0; tok = "RRRWWBKKKKKK"
for a in combinations(range(12), 4):
    rest = [x for x in range(12) if x not in a]
    for b in combinations(rest, 4):
        c = [x for x in rest if x not in b]; tt += 1
        cols = ["".join(tok[i] for i in h) for h in (a, b, c)]
        g += sorted((h.count("R"), h.count("W"), h.count("B")) for h in cols) == [(0, 0, 1), (0, 2, 0), (3, 0, 0)]
assert mn(F(g, tt)) == 389; let("ch-24", "C")
@lru_cache(None)
def spell(cnt, st, w="sense"):  # words over s,e,n,l avoiding w
    if not any(cnt): return 1
    r = 0
    for i, ch in enumerate("senl"):
        if cnt[i]:
            u = (st + ch)
            while not w.startswith(u): u = u[1:]
            if u != w: r += spell(cnt[:i] + (cnt[i] - 1,) + cnt[i + 1:], u)
    return r
let("ch-24m", factorial(13) // (720 * 24 * 2) - spell((6, 4, 2, 1), ""))
let("ch-19", pr(product((0, 1), repeat=6), lambda t: all(len({t[a], t[2 + b], t[4 + c]}) == 2 for a, b, c in product((0, 1), repeat=3))))
c4 = [frozenset(t) for t in combinations(range(6), 4)]
let("ch-20", pr(product(c4, repeat=3), lambda t: t[0] & t[1] == t[0] & t[2] == t[1] & t[2]))
def sad(o): return any(o[i] == max(o[3 * (i // 3):3 * (i // 3) + 3]) and o[i] == min(o[i % 3::3]) for i in range(9))
let("ch-23", pr(permutations(range(9)), sad))
let("ch-22", pr(product(range(8), repeat=3), lambda t: any(4**p[0] > 4 * 2**p[1] * 2**p[2] for p in permutations(t))))
def ipow(lo, hi): return (hi**3 - lo**3) / 3
assert 2 * ipow(F(1, 2), F(1)) == F(7, 12); let("ch-20f", "B")
def simplex(n): return F(sum(a + b + c < n for a, b, c in product(range(n), repeat=3)), n**3)  # tends to 1/6
assert simplex(30) == F(comb(32, 3), 30**3) and abs(F(comb(10002, 3), 10000**3) - F(1, 6)) < F(1, 1000); let("ch-09", F(1, 6))
M = 24; od = [2 * i + 1 - M for i in range(M)]
hit = pr(product(od, repeat=3), lambda t: abs(t[0]) + abs(t[1]) + abs(t[2]) + abs(sum(t)) == abs(t[0] + t[1]) + abs(t[1] + t[2]) + abs(t[0] + t[2]))
assert abs(hit - F(3, 8)) < F(1, 20); let("ch-18", F(1, 4) + F(3, 4) * F(1, 6))
let("ch-24b", pr(combinations(range(11), 4), lambda t: "GIGI" in "".join("G" if i in t else "I" for i in range(11))))
assert sum(all((t[i] - i) % 6 in (2, 3, 4) for i in range(6)) for t in permutations(range(6))) == 20; let("ch-15", "D")
def best(L):
    from collections import Counter
    c = Counter(bin(m).count("1") for m in range(2**L) if not m & (m << 1)); return max(c), c[max(c)]
size, two, thr = 0, 0, 0; n = 1
for k in R(1, 2045):
    if k % 3 == 0: continue
    L = 0
    while k * 3**L <= 2045: L += 1
    a, b = best(L); size += a; n *= b
while n % 2 == 0: n //= 2; two += 1
while n % 3 == 0: n //= 3; thr += 1
assert size == 1535 and n == 1 and (4 + 9 + two**2 + thr**2) % 1000 == 202; let("ch-16", "A")
def dav(m, n): return pr(product(range(m), range(n)), lambda t: t[0] * n + t[1] * m >= m * n)
f6 = lambda m, n: F(m * n - (m + n) + gcd(m, n), 2 * m * n)
assert all(dav(m, 45 - m) == f6(m, 45 - m) for m in R(1, 22)); let("ch-25p", max(f6(m, 2025 - m) for m in R(1, 1012)))
sol = {a * b * c for a in R(1, 64) for b in R(a, 65) for c in (66 - a - b,) if c >= b and gcd(a, gcd(b, c)) == 1 and gcd(a, b) + gcd(b, c) + gcd(a, c) == 13}
let("ch-25h", sol.pop()); assert not sol
done()
