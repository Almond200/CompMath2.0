"""C1.8: every answer, by walking all paths or by a table that is checked against a full list."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial, dist
from volume1 import *

let, ex, done = chapter("combinatorics-1/C1.8")
R = lambda a, b: range(a, b + 1)


def pr(space, cond):
    space = list(space)
    return F(sum(1 for o in space if cond(o)), len(space))


def grid(w, h, ok=lambda p: True, bad=()):
    """shortest paths from (0,0) to (w,h); bad = closed edges"""
    n = {}
    for y in R(0, h):
        for x in R(0, w):
            if not ok((x, y)): n[x, y] = 0
            elif x == y == 0: n[x, y] = 1
            else: n[x, y] = sum(n.get(p, 0) for p in ((x - 1, y), (x, y - 1)) if (p, (x, y)) not in bad)
    return n[w, h]


def rec(n, parts):
    a = {0: 1}
    for k in R(1, n): a[k] = sum(c * a.get(k - p, 0) for p, c in parts)
    return a[n]


def walks(adj, start, n):
    v = {start: 1}
    for _ in range(n):
        w = {}
        for p, k in v.items():
            for q in adj(p): w[q] = w.get(q, 0) + k
        v = w
    return v


def simple(adj, a, b):
    def go(p, seen): return 1 if p == b else sum(go(q, seen | {q}) for q in adj(p) if q not in seen)
    return go(a, frozenset([a]))


# opening, 8.1
assert grid(4, 3) == 35 and grid(1, 1) == 2; let("c-open", "B")
assert grid(2, 1) * grid(2, 2) == 18; ex("ex-13", "E")
ex("ex-3d", factorial(9) // 6**3)
assert grid(4, 4) - grid(4, 4, lambda p: p not in ((1, 2), (2, 1))) == 60; let("c-mult", "C")
assert grid(5, 3) == factorial(8) // factorial(3) // factorial(5); let("a-05", "C")
assert grid(6, 3) == 84; let("a-02", "D")
assert grid(6, 4) == 210; let("a-19", "D")
let("a-13", pr(product((1, -1), repeat=6), lambda t: sum(t) == 0))
let("a-12", pr(product((1, -1), repeat=4), lambda t: sum(t) == 0))
box = lambda p: 0 <= p[0] <= 2 and 0 <= p[1] <= 2 and 0 <= p[2] <= 1 and (p[2] == 1 or p[0] == 2 or p[1] == 2)
def faces(p):
    # moves away from P=(0,0,1): right, front, down, on the faces top, front (y=2), right side (x=2)
    if p == (2, 2, 0): return 1
    s = 0
    for d in ((1, 0, 0), (0, 1, 0), (0, 0, -1)):
        q = tuple(a + b for a, b in zip(p, d))
        if box(q): s += faces(q)
    return s
assert faces((0, 0, 1)) == 14; let("a-16", "A")
assert pr(product((1, -1), repeat=5), lambda t: sum(t) == 1) == F(5, 16); let("a-17", "E")
let("a-11", 2**100 * comb(99, 1) // 2**99)
def area(t):
    x = s = 0
    for c in t:
        if c: x += 1
        else: s += 5 - x
    return s
assert sum(area(t) for t in product((0, 1), repeat=10) if sum(t) == 5) == 3150; let("a-25", "B")
ok = 0
for a, b, c, d in product((0, 1), repeat=4):  # a b / c d, green = 1
    if (c <= a) and (c <= d) and (a <= b) and (d <= b): ok += 1
assert ok == 6; let("a-94", "B")

# 8.2
stairs = lambda n: rec(n, ((1, 1), (2, 1)))
assert stairs(5) == 8; ex("ex-18", "E")
@lru_cache(None)
def dom(cells, shapes=(((0, 0), (0, 1)), ((0, 0), (1, 0)))):
    if not cells: return 1
    r, c = min(cells, key=lambda q: (q[1], q[0])); s = 0
    for sh in shapes:
        t = frozenset((r + a, c + b) for a, b in sh)
        if t <= cells: s += dom(cells - t, shapes)
    return s
B = lambda r, c: frozenset((i, j) for i in range(r) for j in range(c))
assert [dom(B(2, n)) for n in R(1, 7)] == [stairs(n) for n in R(1, 7)] == [1, 2, 3, 5, 8, 13, 21]
r = 2
for n in R(2, 6): r += 2 * (n - 1)
ex("ex-10", r)
assert dom(B(2, 4), (((0, 0), (0, 1)), ((0, 0), (1, 0)), ((0, 0), (0, 1), (1, 0), (1, 1)))) == 11; let("c-rec", "D")
let("b-01", stairs(7))
t = [1, 1]
while len(t) < 8: t.append(t[-1] + t[-2])
assert t[:5] == [1, 1, 2, 3, 5] and t[7] == 21; let("b-04", "A")
v = {0: 1, 2: 1, 4: 1}
for _ in range(4): v = {c: v.get(c - 1, 0) + v.get(c + 1, 0) for c in range(5) if v.get(c - 1, 0) + v.get(c + 1, 0)}
assert sum(v.values()) == 24; let("b-18", "D")
let("b-col", rec(5, ((1, 2), (2, 1))))
let("b-zero", sum(all(len(z) % 2 == 0 for z in "".join(w).split("1")) for w in product("01", repeat=8)))
@lru_cache(None)
def Sx(m, n): return n if m == 1 else 1 if n == 1 else Sx(m - 1, n) * Sx(m, n - 1)
k, x = 0, Sx(7, 7)
while x % 2 == 0: x //= 2; k += 1
let("b-11", k)
assert all(stairs(m + n) == stairs(m) * stairs(n) + stairs(m - 1) * stairs(n - 1) for m in R(2, 9) for n in R(2, 9))

# 8.3
G = {"P": "QR", "Q": "PR", "R": "PQS", "S": "R"}
assert sum(walks(G.get, "P", 3).values()) == 10 and simple(G.get, "P", "S") == 2
L = {"A": "B", "B": "AC", "C": "BDF", "D": "CE", "E": "D", "F": "CG", "G": "F"}
ex("ex-22", sum(walks(L.get, "B", 5).values()))
E3 = lambda p: {"A": "XXY", "X": "BY", "Y": "BBB", "B": ""}[p]
def routes(adj, a, b, avoid=""): return 1 if a == b else sum(routes(adj, q, b, avoid) for q in adj(a) if q not in avoid)
assert routes(E3, "A", "B") == 11 and routes(E3, "A", "B", "X") == 3; ex("ex-03", "A")
cube = lambda p: [p ^ 1, p ^ 2, p ^ 4]
def trail(p, used):
    return max([0] + [1 + trail(q, used | {frozenset((p, q))}) for q in cube(p) if frozenset((p, q)) not in used])
assert trail(0, frozenset()) * 12 == 108; ex("ex-04", "D")
assert walks(cube, 0, 2)[0] == 3; let("c-walk", "A")
g = {"A": "BDE", "B": "CEF", "C": "F", "D": "E", "E": "F", "F": ""}; assert routes(g.get, "A", "F") == 5; let("d-02", "B")
g = {"M": "TXL", "T": "UX", "L": "XV", "X": "UV", "U": "Z", "V": "Z", "Z": ""}; assert routes(g.get, "M", "Z") == 8; let("d-22", "C")
g = {"P": "ab", "a": "cd", "b": "de", "c": "f", "d": "fg", "e": "g", "f": "h", "g": "h", "h": "xy", "x": "Z", "y": "Z", "Z": ""}
assert routes(g.get, "P", "Z") == 12; let("d-04", "C")
let("d-19", walks(cube, 0, 3)[7])
sq = {(i, j): max(abs(i), abs(j)) for i in R(-2, 2) for j in R(-2, 2)}
nb = lambda p: [q for q in sq if q != p and max(abs(q[0] - p[0]), abs(q[1] - p[1])) == 1]
assert sum(1 for a in nb((0, 0)) for b in nb(a) if sq[b] == 1 for c in nb(b) if sq[c] == 2) == 88; let("d-05", "E")
g = {"M": "AB", "B": "ACN", "A": "DC", "D": "C", "C": "N", "N": ""}; assert routes(g.get, "M", "N") == 6; let("d-86", "E")
two = {str(m) for k in (17, 23) for m in range(k, 100, k)}; cur = {"3"}
for _ in range(1999): cur = {t[1] for t in two if t[0] in cur}
assert sorted(cur) == ["2", "5"]; let("d-00", "B")
pen = lambda p: [q for q in ((p[0], p[1] + 1), (p[0], p[1] - 1), (p[0] + 1, p[1])) if 0 <= q[0] <= 4 and 0 <= q[1] <= 4]
let("d-19b", simple(pen, (0, 0), (4, 4)))
W = "HCRAM"; dia = {(i, j): W[abs(i) + abs(j)] for i in R(-4, 4) for j in R(-4, 4) if abs(i) + abs(j) <= 4}
st = lambda p: [(p[0] + 1, p[1]), (p[0] - 1, p[1]), (p[0], p[1] + 1), (p[0], p[1] - 1)]
def spell(tab, p, w): return tab.get(p) == w[0] and (len(w) == 1 or sum(spell(tab, q, w[1:]) for q in st(p)))
assert sum(spell(dia, p, "MARCH") for p in dia) == 60; let("d-11", "D")
tri = lambda w: {(i, j): w[abs(i) + j] for i in R(-9, 9) for j in R(0, 9) if abs(i) + j < len(w)}
let("d-99", sum(spell(tri("TNUOC"), p, "COUNT") for p in tri("TNUOC")))
let("d-03", "D")
D = {"A": 0}; g = [("A", "X", 5), ("A", "M", 8), ("X", "M", 2), ("X", "Y", 10), ("M", "Y", 6), ("M", "C", 14), ("Y", "C", 5), ("M", "Z", 25), ("Y", "Z", 17), ("C", "Z", 10)]
for _ in range(6):
    for a, b, w in g:
        if a in D: D[b] = min(D.get(b, 999), D[a] + w)
assert [D[c] for c in "XMYCZ"] == [5, 7, 13, 18, 28]; let("d-24", "A")
rows = [R(3, 6), R(3, 5), R(3, 4), R(3, 3), R(2, 3), R(1, 3), R(0, 3)]; v = {c: 1 for c in rows[0]}
for q in rows[1:]: v = {c: sum(v.get(c + d, 0) for d in (-1, 0, 1)) for c in q}
let("d-16", sum(v.values()))
def frog(p, k):
    if 0 in p or 4 in p: return 1
    return 0 if k == 0 else sum(frog(q, k - 1) for q in st(p))
assert frog((2, 2), 4) == 52; let("d-22u", "E")

# 8.4
three = lambda w: "000" not in w and "111" not in w
cnt = lambda n: sum(three("".join(w)) for w in product("01", repeat=n))
assert [cnt(n) for n in R(1, 5)] == [2, 4, 6, 10, 16]
okw = lambda w: all(a != b and not (a in "AE" and b in "AE") for a, b in zip(w, w[1:]))
v, c = 2, 0
for n in R(2, 10):
    v, c = 2 * c, 3 * v + 2 * c
    if n <= 6: assert v + c == sum(okw(w) for w in product("ABCDE", repeat=n) if w[0] in "AE")
assert v + c == 199776; ex("ex-16", "E")
leaf = lambda p: [q for q in range(4) if q != p]
assert F(walks(leaf, 0, 4)[0], 81) == F(7, 27); ex("ex-22c", "E")
let("c-state", "B")
assert F(1, 3) * (F(1, 2) + 1 + F(1, 3)) == F(11, 18); let("f-05", "C")
let("f-three", cnt(8))
let("f-ab", sum("AB" not in "".join(w) for w in product("ABC", repeat=5)))
let("f-23", pr(permutations("BCDE"), lambda t: set(t[:2]) == {"C", "E"}))
@lru_cache(None)
def ten(a, b): return F(1) if a == 10 else F(0) if b == 2 else (ten(a + 1, b) + ten(a, b + 1)) / 2
let("f-15", ten(0, 0))
let("f-24", F(walks(cube, 0, 4)[0], 81))
star = lambda p: [(1, p[1]), (1, (p[1] + 1) % 5)] if p[0] == 0 else [(0, p[1]), (0, (p[1] - 1) % 5), (1, (p[1] + 1) % 5), (1, (p[1] - 1) % 5)]
def rnd(adj, p, n, good): return F(good(p)) if n == 0 else sum(rnd(adj, q, n - 1, good) for q in adj(p)) / len(adj(p))
assert rnd(star, (0, 0), 3, lambda p: p[0] == 0) == F(1, 4); let("f-26", "B")
p, n = F(0), 0
while p <= F(499, 1000): p = F(3, 4) * p + F(1, 4) * (1 - p); n += 1
let("f-18", n)
@lru_cache(None)
def ser(a, b): return F(1) if a == 0 else F(0) if b == 0 else (ser(a - 1, b) + ser(a, b - 1)) / 2
assert ser(2, 3) == F(11, 16); let("f-71", "A")
@lru_cache(None)
def curry(s): return F(s == 5) if s >= 5 else (F(1, 2) * curry(s + 1) + F(1, 4) * curry(s + 3)) / F(3, 4)
let("f-16", curry(0))
p = F(1)
for _ in range(9): p = F(2, 3) * p + F(1, 3) * (1 - p)
let("f-19", p)
s = F(0)
for w in product((0, 1), repeat=5):
    if sum(w) == 4:
        q, last = F(1), 1
        for x in w: q *= F(2, 3) if x == last else F(1, 3); last = x
        s += q
let("f-21a", s.numerator + s.denominator)
def bell(m):
    pl = [i for i in range(3) if m[i]]
    for ch in product(*[[j for j in range(3) if j != i] for i in pl]):
        n = list(m)
        for i, j in zip(pl, ch): n[i] -= 1; n[j] += 1
        yield tuple(n)
for m in ((1, 1, 1), (2, 1, 0), (0, 2, 1)):
    z = list(bell(m)); assert F(z.count((1, 1, 1)), len(z)) == F(1, 4) and max(max(q) for q in z) < 3
let("f-19a", "B")
@lru_cache(None)
def coins(x, y, z):
    if not (0 <= x <= y <= z <= 3): return 0
    return 1 if x + y + z == 0 else coins(x - 1, y, z) + coins(x, y - 1, z) + coins(x, y, z - 1)
assert coins(3, 3, 3) == 42 and [coins(1, 1, 2), coins(1, 1, 3), coins(1, 2, 2), coins(1, 2, 3), coins(1, 3, 3), coins(2, 2, 3)] == [3, 6, 5, 16, 21, 21]; let("f-17", "C")
assert pr(product((1, 2, -1), repeat=5), lambda t: sum(t) >= 5) == F(29, 81); let("f-19u", "D")
def fri(p, k):
    if p[0] != 1 and p[1] != 1: return F(1)
    return F(0) if k == 0 else sum(fri((a % 3, b % 3), k - 1) for a, b in st(p)) / 4
assert fri((1, 1), 4) == F(25, 32); let("f-21", "D")

# 8.5
assert grid(5, 3, lambda p: p != (1, 1)) == 26; ex("ex-06", "B")
assert rec(8, ((1, 1), (3, 1))) == 13; ex("ex-26", "D")
@lru_cache(None)
def tok(x, y): return 0 if x < 0 or y < 0 else 1 if x == y == 0 else tok(x - 1, y) + tok(x, y - 1) + tok(x, y - 2)
assert tok(2, 3) == 22 and [tok(1, y) for y in range(4)] == [1, 2, 5, 10]
assert rec(3, ((3, 1), (5, 1))) == rec(5, ((3, 1), (5, 1))) == 1 and rec(1, ((3, 1), (5, 1))) == 0; let("c-empty", "C")
let("g-25", rec(12, ((2, 1), (5, 1))))
assert grid(3, 2, lambda p: p != (1, 1)) == 4; let("g-14", "A")
let("g-21", grid(4, 4, lambda p: p != (2, 2)))
let("g-134", rec(8, ((1, 1), (3, 1), (4, 1))))
let("g-00", grid(6, 4, bad={((2, 2), (3, 2))}))
assert sum(all(sum(t[:i]) >= 0 for i in R(1, 6)) and sum(t) == 0 for t in product((1, -1), repeat=6)) == 5; let("g-04", "A")
Ed = set()
for x, y in [(0, y) for y in range(6)] + [(4, y) for y in range(6)] + [(x, 0) for x in range(5)] + [(x, 5) for x in range(5)] + [(1, 4), (3, 1)]:
    Ed |= {((x, y), (x + 1, y)), ((x, y + 1), (x + 1, y + 1)), ((x, y), (x, y + 1)), ((x + 1, y), (x + 1, y + 1))}
allp = {((x, y), q) for x in range(6) for y in range(7) for q in ((x + 1, y), (x, y + 1))}
assert grid(5, 6, bad=allp - Ed) == 102; let("g-09", "C")
v = {5: 1}
for _ in range(7): v = {c: v.get(c - 1, 0) + v.get(c + 1, 0) for c in range(8)}
assert v[6] == 28; let("g-20", "A")

# review
assert grid(7, 3) == 120; let("r-17", "D")
let("r-11", grid(3, 4))
let("r-o1", sum("NN" not in "".join(w) for w in product("EN", repeat=8) if w.count("N") == 4))
assert dom(B(2, 5)) == stairs(5) == 8; let("r-claim", "C")
def noup(cells):
    if not cells: return 1
    r, c = min(cells, key=lambda q: (q[1], q[0])); s = 0
    if (r, c + 1) in cells: s += noup(cells - {(r, c), (r, c + 1)})
    if c != 3 and (r + 1, c) in cells: s += noup(cells - {(r, c), (r + 1, c)})
    return s
let("r-o2", noup(B(2, 7)))
assert sum(spell(tri("TSETNOC"), p, "CONTEST") for p in tri("TSETNOC")) == 127; let("r-77", "E")
v = {(0, 0)}
for n in R(1, 30):
    v = {q for p in v for q in st(p)}
    assert len(v) == (n + 1)**2
let("r-08", 101**2)
assert sum(all(a != b for a, b in zip(w, w[1:])) for w in product(range(3), repeat=7)) == 192; let("r-97", "B")
def runs(w): return [len(z) for z in "".join(w).split("T") if z]
assert pr(product("HT", repeat=4), lambda w: runs(w).count(2) == 1) == F(5, 16); let("r-18", "D")
let("r-o4", walks(lambda p: [q for q in range(3) if q != p], 0, 4)[0])
assert dom(B(3, 2)) == 3; let("r-o5", dom(B(3, 4)))
let("r-o3", sum(all({a, b} != {"w", "b"} for a, b in zip(w, w[1:])) for w in product("rwb", repeat=4)))

# challenge
def walk82(x, y):
    if (x, y) == (3, 3): return F(1)
    if (x, y) == (3, 4): return F(0)
    if x == 3: return walk82(x, y + 1)
    if y == 4: return walk82(x + 1, y)
    return (walk82(x + 1, y) + walk82(x, y + 1)) / 2
assert walk82(0, 0) == F(21, 32); let("ch-82", "D")
def odd(n): return sum(sum(t[i] != t[i + 1] for i in range(2 * n - 1)) % 2 for t in product((0, 1), repeat=2 * n) if sum(t) == n)
assert all(odd(n) == 2 * comb(2 * n - 2, n - 1) for n in R(1, 6)); let("ch-18", 2 * comb(30, 15))
def kel(n):
    A = lambda p: [q for q in ((p[0] + 1, p[1], p[2]), (p[0], p[1] + 1, p[2]), (p[0], p[1], p[2] + 1), (p[0], p[1], p[2] - 1)) if all(0 <= c <= n for c in q)]
    return simple(A, (0, 0, 0), (n, n, n))
assert [kel(1), kel(2)] == [2 * 2**2, 6 * 3**4]; let("ch-25k", 20 * 4**6)
so = lambda p: [q for q in ((p[0] + 1, p[1]), (p[0], p[1] + 1), (p[0] - 1, p[1] + 1), (p[0] + 1, p[1] - 1)) if 0 <= q[0] <= 3 and 0 <= q[1] <= 3]
let("ch-25s", simple(so, (0, 0), (3, 3)))
def bug(n):
    def go(p, used):
        s = int(p == (n, 1))
        for q in ((p[0] + 1, p[1]), (p[0], 1 - p[1])) + (((p[0] + 1, 1),) if p[1] == 0 else ()):
            e = (min(p, q), max(p, q))
            if q[0] <= n and e not in used and not (p == (n, 1)): s += go(q, used | {e})
        return s
    return go((0, 0), frozenset())
assert [bug(n) for n in (1, 2, 3)] == [3, 9, 27]; let("ch-26a", 3**5)
def dig():
    s = 0
    def go(p, seen, b):
        if p == (b, 0): return 1
        return sum(go(q, seen | {q}, b) for q in ((p[0], p[1] + 1), (p[0], p[1] - 1), (p[0] + 1, p[1])) if q not in seen and 0 <= q[1] <= 4 and q[0] <= b and (q[1] > 0 or q == (b, 0)) and not (p[1] == q[1] == 0))
    return sum(go((a, 0), frozenset([(a, 0)]), b) for a in range(5) for b in range(a + 1, 5) if True)
assert dig() == 448; let("ch-26b", "C")
cal = [set(range(10)), {0, 1, 3, 4, 6, 7, 9}, set(range(10)), {0, 3, 6, 7, 9}, set(range(10))]
@lru_cache(None)
def day(r, c): return 0 if r < 0 or c < 0 or c not in cal[r] else 1 if r == c == 0 else day(r - 1, c) + day(r, c - 1) + day(r - 1, c - 1)
let("ch-98", day(4, 9))
def noncross(n):
    cr = lambda a, b, c, d: len({a, b, c, d}) == 4 and ((a < c < b) != (a < d < b)) if a < b else cr(b, a, c, d)
    return sum(all(not cr(t[i], t[i + 1], t[j], t[j + 1]) for i in range(k - 1) for j in range(i)) for k in R(2, n) for t in permutations(range(n), k))
assert all(noncross(n) == n * (3**(n - 1) - 1) // 2 for n in R(3, 6)); let("ch-21h", 8 * (3**7 - 1) // 2)
w = {0: 1}
for x in range(10, 400, 10):
    if x % 30 and x % 70 and x % 110: continue
    w[x] = sum(k for y, k in w.items() if x in {(y // m + 1) * m for m in (30, 70, 110)})
assert [w[x] for x in (70, 90, 110, 120, 140, 150, 180, 210)] == [3, 4, 10, 14, 31, 45, 45, 121]; let("ch-18s", min(x for x in w if w[x] > 100))
assert dom(B(4, 2)) * dom(B(4, 4)) == 180 and dom(B(4, 4)) == 36; let("ch-15", "A")
let("ch-18b", sum(all(t[i] != t[i - 1] for i in range(6)) for t in product(range(6), repeat=6)))
good = lambda n: sum(all(t[i] < t[i + 2] for i in range(n - 2)) and all(t[i] < t[i + 3] for i in range(n - 3)) for t in permutations(range(n)))
assert [good(n) for n in R(1, 7)] == [stairs(n) for n in R(1, 7)] and stairs(10) == 89; let("ch-09", "D")
l, new = {1: 0}, {1}
for k in R(1, 12):
    new = {y for x in new for y in ([2 * x] + ([x - 1] if x > 1 else [])) if y not in l}
    l.update({y: k for y in new})
let("ch-21b", len(l))
done()
