"""C1.10: every puzzle is solved by trying all cases, not by following the text."""
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb, prod
from volume1 import *

let, ex, done = chapter("combinatorics-1/C1.10")
R = lambda a, b: range(a, b + 1)
P = permutations


def only(xs):
    xs = set(xs); assert len(xs) == 1, xs
    return xs.pop()


imp = lambda a, b: (not a) or b
TF = (True, False)

# opening, 10.1
runs = ["".join(p) for p in P("ABC")]
assert [r for r in runs if r[0] != "A" and r.index("B") < r.index("C")] == ["BAC", "BCA"]; let("c-open", "C")
p, q = (lambda r: r[0] == "A"), (lambda r: r[2] == "B")
tab = ["".join("+" if imp(f(r), g(r)) else "-" for r in runs) for f, g in ((p, q), (q, p), (lambda r: not p(r), lambda r: not q(r)), (lambda r: not q(r), lambda r: not p(r)))]
assert tab == ["-+++++", "++++-+", "++++-+", "-+++++"]
beach = [(h, s) for h, s in product(TF, repeat=2) if imp(h and s, False)]  # hot, sunny; crowded is false
assert all(not h or not s for h, s in beach) and not all(not h and not s for h, s in beach); ex("ex-beach", "B")
cards = "c 17 57 60 D 43 E 3 7 13 31 88 G H 21".split()
assert sum(c.islower() or (c.isdigit() and int(c) % 2 == 0) for c in cards) == 3; ex("ex-cards", "E")
same = lambda f, g: all(f(a, b) == g(a, b) for a, b in product(TF, repeat=2))
ride = lambda a, b: imp(a, b)
assert same(ride, lambda a, b: imp(not b, not a)) and not same(ride, lambda a, b: imp(b, a)) and not same(ride, lambda a, b: imp(not a, not b)); let("c-only", "D")
opt = [lambda a, b: imp(a, not b), lambda a, b: imp(not a, b), lambda a, b: imp(not a, not b), lambda a, b: imp(b, a), lambda a, b: imp(not b, not a)]
assert [same(ride, o) for o in opt] == [False] * 4 + [True]; let("a-10", "E")
W = [t for n in R(1, 3) for t in product(TF, repeat=n)]  # which men are good drivers
assert all((not all(t)) == any(not x for x in t) for t in W); let("a-60", "E")
g = [(t, liv, kit) for t in ("kitchen", "coffee", "bed") for liv, kit in product(TF, repeat=2) if t != "kitchen" and (liv or kit) and imp(liv, t == "coffee") and imp(kit, t == "kitchen")]
assert only(x[0] for x in g) == "coffee"; let("a-06", "B")
let("a-03", only(w + x + z for w, x, y, z in product((0, 1), repeat=4) if imp(x == 0, y == 1) and imp(y == 0, w == z) and imp(z == 0, w == 1) and y == 0))
fish = [t for t in product(R(1, 8), repeat=4) if sum(t) == 11]
st = [lambda t: 1 in t, lambda t: 3 in t, lambda t: max(t) > 3, lambda t: min(t) < 3, lambda t: sum(x > 1 for x in t) >= 2]
assert [all(f(t) for t in fish) for f in st] == [False, False, False, True, False]; let("a-10f", "D")
let("a-59", "D")
no3 = lambda t: not any(t)
assert all((not all(t)) == any(not x for x in t) for t in W) and not all(no3(t) for t in W if not all(t)); let("a-75", "D")
assert sum(c == "S" or (c.isdigit() and c != "3") for c in "S3H38") == 2; let("a-13", "B")
assert [t for t in product(TF, repeat=4) if sum(t) == 2 and all(imp(t[i], t[i + 1]) for i in range(3))] == [(False, False, True, True)]; let("a-86", "C")
kit = [t for t in product(TF, repeat=4) if not (t[1] and t[0]) and imp(t[2], t[1]) and imp(t[3], t[2])]  # green, fish, whiskers, tail
cl = [lambda t: not (t[0] and t[3]), lambda t: imp(t[3], t[0]), lambda t: not (t[1] and t[3]), lambda t: imp(t[3], not t[2]), lambda t: imp(t[0], t[3])]
assert [all(c(t) for t in kit) for c in cl] == [True] + [False] * 4; let("a-03u", "A")
sch = lambda f: [f(b, s) for b, s in product((-1, 0, 1), repeat=2)]  # one school: size and sales against Euclid
base = sch(lambda b, s: not (b > 0 and s > 0))
assert [sch(f) == base for f in (lambda b, s: imp(b < 0, s < 0), lambda b, s: imp(s > 0, not b > 0), lambda b, s: imp(b > 0, s < 0), lambda b, s: imp(s < 0, b < 0), lambda b, s: imp(b < 0, s > 0))] == [False, True, False, False, False]; let("a-22", "B")
dogs = [(g, l, e) for g, l, e in product(TF, repeat=3) if imp(g, e) and imp(not l, not e) and not (g and l)]
assert [all(not d[0] for d in dogs), all(not d[1] for d in dogs), all(d[2] for d in dogs)] == [True, False, False]; let("a-07", "A")
b0 = lambda a, b: imp(a, not b)
assert [same(b0, f) for f in (lambda a, b: a or not b, lambda a, b: imp(not b, a), lambda a, b: imp(not a, b), lambda a, b: imp(b, not a), lambda a, b: imp(b, a))] == [False, False, False, True, False]; let("a-74", "D")
pic = [(h, f) for h, f in product(TF, repeat=2) if imp(not h, not f)]
assert all(imp(f, h) for h, f in pic) and not all(imp(h, f) for h, f in pic) and not all(imp(not f, not h) for h, f in pic); let("a-65", "E")
assert [same(ride, f) for f in (lambda a, b: imp(not b, a), lambda a, b: imp(not a, b), lambda a, b: imp(not b, not a), lambda a, b: (not a) or b)] == [False, False, True, True]; let("a-76", "B")


# 10.2: an assignment t (True = truth-teller) fits if every claim has the truth value of its speaker
def island(n, claims): return [t for t in product(TF, repeat=n) if all(bool(c(t)) == t[i] for i, c in claims)]


assert island(2, [(0, lambda t: not t[1]), (1, lambda t: t[0] == t[1])]) == [(True, False)]
assert island(1, [(0, lambda t: not t[0])]) == [] and len(island(2, [(0, lambda t: t[1]), (1, lambda t: t[0])])) == 2
s = island(4, [(0, lambda t: t[0] != t[3]), (1, lambda t: not t[2]), (2, lambda t: not t[1]), (3, lambda t: sum(t) >= 2)])
assert only(4 - sum(t) for t in s) == 3; ex("ex-swamp", "D")
ag = [t for t in product(TF, repeat=4) if t == (sum(t) >= 1, sum(t) >= 2, sum(t) <= 2, sum(t) <= 3)]
assert only(4 - sum(t) for t in ag) == 1; ex("ex-agnes", "B")
assert [sum((k >= 1, k >= 2, k <= 2, k <= 3)) for k in range(5)] == [2, 3, 4, 3, 2]
assert only(3 - sum(t) for t in island(3, [(i, lambda t, i=i: 3 - sum(t) == i + 1) for i in range(3)])) == 2; let("c-liar", "B")
ring = lambda n: island(n, [(i, lambda t, i=i: not t[(i + 1) % n]) for i in range(n)])
assert only(sum(t) for t in ring(4)) == 2 and all(bool(ring(n)) == (n % 2 == 0) for n in R(2, 11)); let("b-07", "C")
kn = [z for z in P(("knight", "knave", "spy")) if all(imp(z[i] == "knight", c) and imp(z[i] == "knave", not c) for i, c in enumerate((z[2] == "knave", z[0] == "knight", z[2] == "spy")))]
assert kn == [("knight", "spy", "knave")]; let("b-15", "A")
se = [z for z in P("ABCD") if z[2] == "B" and abs(z.index("B") - z.index("C")) != 1 and not (min(z.index("B"), z.index("C")) < z.index("A") < max(z.index("B"), z.index("C")))]
assert only(z[1] for z in se) == "D"; let("b-87", "D")
ds = [F(k, 10) for k in R(1, 100) if not F(k, 10) >= 6 and not F(k, 10) <= 5 and not F(k, 10) <= 4]; assert min(ds) > 5 and max(ds) < 6; let("b-18", "D")
ag3 = [z for z in P("ABC") if (z[0] == "B") + (z[0] != "A") + (z[2] != "C") == 1]; assert ag3 == [("A", "C", "B")]; let("b-04", "E")
assert all(not (h or f) == (not h and not f) for h, f in product(TF, repeat=2)); let("b-00", "B")
pm = lambda n: n > 1 and all(n % d for d in range(2, n))
assert only(n % 10 for n in R(10, 99) if pm(n) + (n % 2 == 0) + (n % 7 == 0) + ("9" in str(n)) == 3) == 8; let("b-17", "D")
assert only(t.index(True) for t in island(5, [(i, lambda t, i=i: 5 - sum(t) == i + 1) for i in range(5)])) == 3; let("b-10", "D")
ck = []
for w in range(5):
    a, b = w in (1, 2), w not in (1, 4); c = not a and not b; d = a != b; e = not d
    if a + b + c + d + e == 3: ck.append(w)
assert ck == [2]; let("b-12", "C")
dg = [t for t in ((d == 1, d != 2, d == 3, d != 4) for d in range(10)) if sum(t) == 3]
assert [all(f(t) for t in dg) for f in (lambda t: t[0], lambda t: not t[0], lambda t: t[1], lambda t: t[2], lambda t: not t[3])] == [False, False, True, False, False]; let("b-99", "C")
assert island(3, [(0, lambda t: not t[2]), (1, lambda t: t[0] and t[2]), (2, lambda t: t[1])]) == [(True, False, False)]; let("b-11", "E")
ab = []
for A, B, C in ((1, 0, 0), (0, 1, 0), (0, 0, 1)):
    v = [B, (not A) and B, (not C) and A, C, (not B) and A]
    if sum(map(bool, v)) == 1: ab.append([bool(x) for x in v].index(True))
assert only(ab) == 3; let("b-04u", "D")
fa = set()
for A, B, C, D in product(R(1, 6), repeat=4):
    v = [A < B, C < D, A + C < B + C, A + C < B + D, A < B + C + D]
    if sum(v) == 4: fa.add(v.index(False))
assert only(fa) == 1; let("b-05", "B")
gu = {tuple(n % m == 0 for m in (10, 12, 15, 18, 30)) for n in R(1, 2000)}
assert [t for t in gu if sum(t) == 2] == [(False, True, False, True, False)]; let("b-06", "D")
ap = ["BC", "EF", "AB", "FD", "BE"]
assert [t for t in combinations("ABCDEF", 2) if sorted(len(set(t) & set(a)) for a in ap) == [0, 1, 1, 1, 1]] == [("B", "D")]; let("b-97", "D")
pe = [z for z in P(range(5)) if sum((z[0] not in (0, 4), z[1] not in (0, 4), z[2] == 4, z[3] == 0, z[4] != 0)) == 4]
assert only(z.index(4) for z in pe) == 4; let("b-09", "E")
hw = {T for T in R(0, 31) for L in R(0, 31 - T) for a in R(0, 31 - T - L) if T + L + a == 22 and L + a == 15 and a == 9 and T + L + a <= 31}
assert only(hw) == 7; let("b-22", "A")
assert only(4 - sum(t) for t in product(TF, repeat=4) if t == tuple(4 - sum(t) == k for k in R(1, 4))) == 3; let("b-78", "D")

# 10.3
tr = [z for z in P("ADKMS") if z[4] == "M" and z.index("A") == z.index("S") + 1 and z.index("D") < z.index("A") and abs(z.index("K") - z.index("D")) > 1]
assert tr == [("D", "S", "A", "K", "M")]; ex("ex-train", "A")
mu = [z for z in P("FGPV") if z[0] not in "FP" and z[2] not in "FG" and z[3] in "GV"]
assert sorted(mu) == [("G", "F", "P", "V"), ("V", "F", "P", "G")]
bx = [z for z in P(R(1, 4)) if z[0] < 3 and z[1] < 3 and z[2] != 4]; assert len(bx) == 2 and {z[2] for z in bx} == {3}; let("c-uniq", "B")
ol = [z for z in P("ABCDE") for i in (z.index,) if i("D") < i("B") < i("E") and i("A") < i("E") and i("B") < i("A") and i("C") < i("B")]
assert only(z[2] for z in ol) == "B"; let("d-22", "B")
nu = [z for z in P(R(11, 16)) if z[1] % 2 == 0 == z[3] % 2 and pm(z[4]) and pm(z[5]) and z[0] == 16]; assert only(z[2] for z in nu) == 15; let("d-24", "B")
assert only(z[2] for z in P((272, 1729, 1882, 65537)) if z[1] < z[2] and z[3] == 1729 and z[0] == 65537) == 1882; let("d-26", "C")
ch = [t for t in product("cs", repeat=5) if t.count("c") == 2 and t[0] == t[1] != t[3] != t[4]]; assert ch == [("s", "s", "c", "c", "s")]; let("d-98", "A")
br = {tuple("BCH"[i] for i in sorted(range(3), key=lambda i: -v[i])) for v in P(R(1, 9), 3) if v[1] > v[2] > v[0]}; assert only(br) == ("C", "H", "B"); let("d-13", "D")
rc = [h for h in R(1, 12) for r_ in (h - 6,) for t in (r_ + 1,) for j in (t + 2,) if j + 1 == 6]; assert rc == [8]; let("d-15", "B")
rr = [z for z in P("PQRST") for i in (z.index,) if i("P") < i("Q") < i("S") and i("P") < i("R") and i("P") < i("T") < i("Q")]
assert set("PQRST") - {z[2] for z in rr} == {"P", "S"}; let("d-93", "C")
nn = [z for z in P((-2, 4, 6, 9, 12)) if z.index(12) in (1, 2) and z.index(-2) in (2, 3) and z.index(6) in (1, 2, 3)]
assert only(F(z[0] + z[4], 2) for z in nn) == F(13, 2); let("d-04", "C")
jo = {j for j in (3, 7, 9, 11, 13) for m in combinations([a for a in (3, 7, 9, 11, 13) if a != j], 2) if sum(m) == 16 and all(a < 10 for a in (3, 7, 9, 11, 13) if a != j and a not in m)}
assert only(jo) == 11; let("d-13b", "D")
assert "".join(str(2 - sum(map(int, c))) for c in zip("111011", "101010", "010100")) == "000101"; let("d-23", "A")
fit = lambda like, w: (like[0] == w[0]) != (like[1] == w[1])
lk = [l for l in product("rg", "tv") if fit(l, "rt")]; assert [all(fit(l, w) for l in lk) for w in ("rv", "gv", "gt")] == [False, True, False]; let("d-17", "B")
assert sum(z.index("O") < z.index("R") and z.index("B") + 1 < z.index("Y") for z in P("ORBY")) == 3; let("d-14", "B")
ad = {z[0] for z in P(R(1, 5)) for n in ((z[1] + 2, z[2] - 1, z[4], z[3]),) if set(n) <= set(R(1, 5)) and len(set(n)) == 4 and only(set(R(1, 5)) - set(n)) in (1, 5)}
assert only(ad) == 2; let("d-16", "B")
kid = {"Ben": "ul", "Jim": "rd", "Nad": "rl", "Aus": "ud", "Tev": "ul", "Sue": "ud"}
com = lambda a, b: any(x == y for x, y in zip(kid[a], kid[b]))
sib = [t for t in combinations([k for k in kid if k != "Jim"], 2) for o in ([k for k in kid if k != "Jim" and k not in t],) if all(com(a, b) for f in (("Jim",) + t, o) for a, b in combinations(f, 2))]
assert sib == [("Aus", "Sue")]; let("d-03", "E")
sc = {}
for a in combinations(R(1, 10), 2):
    if sum(a) != 11: continue
    A = set(R(1, 10)) - set(a)
    for b in combinations(sorted(A), 2):
        if sum(b) != 4: continue
        for c in combinations(sorted(A - set(b)), 2):
            if sum(c) != 7: continue
            for d in combinations(sorted(A - set(b) - set(c)), 2):
                if sum(d) == 16: sc[a, c] = 1
assert only(sc) == ((4, 7), (2, 5)); let("d-21", "C")
wk = {}
for z in P("RRRST"):
    d = dict(zip((1, 3, 4, 5, 6), z)); d[0], d[2] = "B", "G"
    if all(not (d[i] == "R" and d[(i + 1) % 7] == "R") and not (d[(i + 1) % 7] == "T" and d[i] in "RS") for i in range(7)): wk[[i for i in d if d[i] == "S"][0]] = 1
assert only(wk) == 5; let("d-15b", "E")
dif = [("C", "B"), ("B", "A"), ("B", "D"), ("A", "D"), ("D", "G"), ("D", "F"), ("G", "F"), ("A", "E"), ("E", "B"), ("G", "E"), ("F", "C"), ("C", "G"), ("C", "E")]
bus = lambda k: any(all(z["ABCDEFG".index(a)] != z["ABCDEFG".index(b)] for a, b in dif) for z in product(range(k), repeat=7))
assert not bus(3) and bus(4); let("d-19", "B")


# 10.4: a small solver for letter squares
def latin(n, given, sym, box=0, diag=False):
    out, g = [], {}
    def ok(r, c, v):
        for (a, b), w in g.items():
            if w == v and (a == r or b == c or (box and a // box == r // box and b // box == c // box) or (diag and ((a == b and r == c) or (a + b == n - 1 == r + c)))): return False
        return True
    def go(k):
        if k == n * n: out.append(dict(g)); return
        r, c = divmod(k, n)
        for v in ([given[r, c]] if (r, c) in given else sym):
            if ok(r, c, v): g[r, c] = v; go(k + 1); del g[r, c]
    go(0); return out


rd = lambda rows: {(r, c): v for r, w in enumerate(rows) for c, v in enumerate(w) if v != "."}
S = latin(5, rd(("A...E", "..CA.", "E.BC.", ".....", "B..D.")), "ABCDE"); assert only(g[3, 1] for g in S) == "B"; ex("ex-latin", "B")
S = latin(4, rd(("T...", ".A..", "..L.", "...C")), "TALC", 2)
assert sorted("".join(g[r, c] for r in range(4) for c in range(4)) for g in S) == sorted(("TLCACATLACLTLTAC", "TCALLACTCTLAALTC")); ex("ex-talc", len(S))
LN = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
mg = [z for z in P(R(1, 9)) if all(z[a] + z[b] + z[c] == 15 for a, b, c in LN)]
assert len(mg) == 8 and (6, 1, 8, 7, 5, 3, 2, 9, 4) in mg and {z[4] for z in mg} == {5}
let("c-branch", "C")
dd = {z for z in P("112233") if z[5] in "13" and [[i for i in range(6) if z[i] == str(d)] for d in (1, 2, 3)] and all((lambda q: q[1] - q[0] == d + 1)([i for i in range(6) if z[i] == str(d)]) for d in (1, 2, 3))}
assert only("".join(z) for z in dd) == "231213"; let("f-00", "E")
cy = []
def circ(z):
    if len(z) == 12:
        if abs(z[-1] - z[0]) <= 2: cy.append(tuple(z))
        return
    for v in R(1, 12):
        if v not in z and abs(v - z[-1]) <= 2: circ(z + [v])
circ([3]); assert only(z[5] + z[7] for z in cy if z[3] == 4) == 20; let("f-16", "D")
assert {z[0] for z in P(R(1, 7)) if z[1] + z[2] == z[3] + z[4] == z[5] + z[6]} == {1, 4, 7}; let("f-11", "C")
kp = {prod(set(R(n, n + 5)) - set(a) - set(b)) for n in R(1, 40) for a in combinations(R(n, n + 5), 2) if prod(a) == 20 for b in combinations(sorted(set(R(n, n + 5)) - set(a)), 2) if prod(b) == 24}
let("f-24h", only(kp))
S = latin(4, {(0, 0): 1, (0, 2): 2, (1, 0): 2, (1, 1): 3, (2, 3): 4}, R(1, 4)); assert only(g[3, 3] for g in S) == 2; let("f-07", "B")
rw = [z for z in ((6, a, 8, b, c, 7, d, 5) for a, b, c, d in product(R(1, 9), repeat=4)) if all(abs(x - y) in (3, 5) for x, y in zip(z, z[1:]))]; let("f-26h", only(sum(z) for z in rw))
fr = [z for z in P(R(1, 9)) if prod(z[:3]) == 56 and prod(z[3:6]) == 135 and prod(z[6:]) == 48 and prod(z[::3]) == 21 and prod(z[1::3]) == 108 and prod(z[2::3]) == 160]
assert only(z[7] for z in fr) == 6; let("f-24f", "C")
D3 = [z for z in product(R(1, 3), repeat=7) if len({z[0], z[1], z[2]}) == len({z[1], z[3], z[4]}) == len({z[2], z[5], z[6]}) == 3]; assert max(sum(z[3:]) for z in D3) == 9; let("f-18", "B")
sx = {z[4] for z in P(R(2, 6)) for a, b, c, d, x in (z,) if all(abs(u - v) != 1 for u, v in ((1, b), (a, b), (a, c), (b, d), (c, d), (c, x)))}; assert sx == {4}; let("f-17", "A")
assert sum(R(-10, 14)) == 50; let("f-20", "C")
assert max(z[0] + z[1] + z[2] for z in P(R(10, 15)) if z[0] + z[1] + z[2] == z[2] + z[3] + z[4] == z[4] + z[5] + z[0]) == 39; let("f-85", "D")
dt = {sum(set(a) | set(b)) for a in combinations(R(1, 9), 3) if sum(a) == 23 for b in combinations(R(1, 9), 4) if sum(b) == 12 and len(set(a) & set(b)) == 1}; assert only(dt) == 29; let("f-96", "B")
assert len(latin(3, {(0, 0): "A"}, "ABC")) == 4; let("f-08", "C")
tp = [z for z in P(R(1, 6)) for t, a, b, c, d, e in (z,) if (t + a, a + b, b + c, c + d, d + e, e + t) == (9, 10, 8, 5, 4, 6)]; assert tp == [(5, 4, 6, 2, 3, 1)]; let("f-26", "D")
xs = [x for x in R(-50, 50) for a in (14 - x,) for b in (13 - a,) for c in (3 - b,) if x + c + 8 == 12 and x > max(a, b, c)]; assert min(xs) == 8; let("f-22", "D")
yz = set()
for x in R(-60, 90):
    m = 3 * x; y, z = m - 18 - x, m - 46; v, w = m - 43, m - 25 - x
    if v + 24 + w == m and v + 18 + 25 == m and 24 + x + z == m and w + y + 21 == m and v + x + 21 == m: yz.add(y + z)
assert only(yz) == 46; let("f-01", "D")
st_ = []
def pile(z, red, blue):
    if not red and not blue: st_.append(z); return
    if len(z) % 2 == 0:
        for r_ in red:
            if not z or z[-1] % r_ == 0: pile(z + (r_,), red - {r_}, blue)
    else:
        for b in blue:
            if b % z[-1] == 0: pile(z + (b,), red, blue - {b})
pile((), frozenset(R(1, 5)), frozenset(R(3, 6))); assert only(sum(z[3:6]) for z in st_) == 12; let("f-03", "E")
kk = set()
for a, b, c in combinations(R(1, 18), 3):
    v = sorted(y - x for x, y in combinations((0, a, b, c, 19), 2))
    if v[:5] == [2, 4, 5, 7, 8] and v[6:] == [13, 15, 17, 19]: kk.add(v[5])
assert only(kk) == 12; let("f-01p", "E")
sl = (4, 4, 4, 5, 5, 6, 6, 6, 6, 7, 8, 9)  # doubled values
need = (10, 12, 14, 16, 18); res = set(); seen = set()
def cups(i, left, at, two, three):
    if (i, left, at, two, three) in seen: return
    seen.add((i, left, at, two, three))
    if i == 12:
        if not any(left) and two and three: res.add(at)
        return
    for k in range(5):
        if left[k] >= sl[i]: cups(i + 1, left[:k] + (left[k] - sl[i],) + left[k + 1:], k if sl[i] == 7 else at, two or (k == 4 and sl[i] == 4), three or (k == 1 and sl[i] == 6))
cups(0, need, None, False, False); assert only(res) == 3; let("f-15", "D")
xx = [x for x in R(-500, 500) for S_ in (x + 115,) for g in (S_ - x - 1,) if 3 * (S_ - 96 - g) == S_]; let("f-96a", only(xx))
ww = set()
for z in R(-20, 30):
    for a, b in combinations(R(1, 8), 2):
        if sorted((a, b, 9, b - a, 9 - a, 9 - b)) == [1, 3, 4, 5, 6, 9] and 4 * z + a + b + 9 == 44: ww.add(z + 9)
assert sum(ww) == 31; let("f-11b", "B")

# review
assert all(z.index("M") == 0 for z in P("MBCFJ") for i in (z.index,) if i("J") < i("F") and i("B") < i("F") and i("M") < i("B") and i("M") < i("C") and i("M") < i("J") < i("B")); let("r-99", "E")
let("r-17", "B"); let("r-53", "C")
assert [c for c in ("P", "Q", "3", "4", "6") if c in "AEIOU" or (c.isdigit() and int(c) % 2)] == ["3"]; let("r-85", "A")
assert sorted({"P": 0, "N": 11, "O": 3, "M": 5, "L": 9}.items(), key=lambda t: t[1])[3][0] == "L"; let("r-26", "A")
let("r-o1", sum(z.index("B") == z.index("A") + 1 and z.index("C") < z.index("D") and z[4] == "E" for z in P("ABCDE")))
let("r-claim", "B")
let("r-o2", only(sum(t) for t in product(TF, repeat=3) if t[0] == (sum(t) == 0) and t[1] == (sum(t) == 1)))
ph = [z for z in combinations(range(10), 3) for a in (sum(z),) if a == 9 for d in ((8, 6, 4), (6, 4, 2), (4, 2, 0)) for g in ((9, 7, 5, 3), (7, 5, 3, 1)) if len(set(z) | set(d) | set(g)) == 10]; assert only(max(z) for z in ph) == 8; let("r-01", "E")
assert prod(2**k for k in range(9)) == 4096**3; let("r-01l", 4096)
def typed(order):
    pile_, nxt = [], 1
    for x in order:
        while nxt <= x: pile_.append(nxt); nxt += 1
        if pile_.pop() != x: return False
    return True
assert [typed(z) for z in ((1, 2, 3, 4, 5), (2, 4, 3, 5, 1), (3, 2, 4, 1, 5), (4, 5, 2, 3, 1), (5, 4, 3, 2, 1))] == [True, True, True, False, True]; let("r-87", "D")
hh = {F(sum(t), 5) for t in ((a, 11, c, d, e) for a, c, d, e in product((11, 22, 44, 88, 176), repeat=4)) if all(x == 2 * y or y == 2 * x for x, y in zip(t, t[1:])) and sum(t) % 5 == 1}; assert only(hh) == F(121, 5); let("r-20", "B")

# challenge
N = R(1, 40)
al = [a for a in N if a not in (1, 40)]
bo = [b for b in N if len({a > b for a in al if a != b}) == 1 and pm(b)]
assert only(a + b for b in bo for a in al if a != b and round((100 * b + a)**.5)**2 == 100 * b + a) == 27; let("ch-21", "A")
let("ch-22", sum(sum(t[i] == t[i + 1] for i in range(6)) == 3 for t in product(TF, repeat=7)))
sex = dict(W="f", B="m", S="m", D="f"); wo = set()
for tw in ("WB", "SD"):
    for w in tw:
        t = tw.replace(w, "")
        for b in "WBSD":
            if b == w or sex[b] == sex[t]: continue
            age = {w, t, b}
            if "W" in age and age & {"S", "D"}: continue
            wo.add(w)
assert only(wo) == "S"; let("ch-75", "B")
fruit = lambda p: (1 <= p <= 40) == (p == 1) and ((not 1 <= p <= 40) and 60 <= p <= 99) == (p == 99)
let("ch-18", sum(fruit(p) for p in R(1, 99)))
T3 = [t for t in combinations(R(1, 13), 3) if sum(t) == 13]
for i in (0, 2, 1): T3 = [t for t in T3 if sum(u[i] == t[i] for u in T3) > 1]
assert only(t[1] for t in T3) == 4; let("ch-98", "C")
let("ch-26", len(latin(4, {}, R(1, 4), 2, True)))
m = 0; free = [(r, c) for r in range(3) for c in range(6) if (r, c) not in ((1, 1), (1, 3), (1, 5))]
near = lambda q: sum(1 << i for i, (r, c) in enumerate(free) if abs(r - 1) <= 1 and abs(c - q) <= 1)
A, B_, C_ = near(1), near(3), near(5)
let("ch-12", sum((x & A).bit_count() == 2 and (x & B_).bit_count() == 1 and (x & C_).bit_count() == 2 for x in range(1 << len(free))))
def sums(n): 
    d = {(0, 0)}
    for _ in range(n - 1): d = {(v + e, s_ + v + e) for v, s_ in d for e in (1, -1)}
    return {s_ for v, s_ in d if abs(v) == 1}
let("ch-25", min(n for n in R(2, 14) if 24 in sums(n)))
gm = list(combinations(range(5), 2)); dr = set()
for o in product((0, 1, 2), repeat=10):
    pt = [0] * 5; w = [0] * 5; l = [0] * 5; d = [0] * 5
    for (a, b), z in zip(gm, o):
        if z == 1: pt[a] += 1; pt[b] += 1; d[a] += 1; d[b] += 1
        else:
            i, j = (a, b) if z == 0 else (b, a); pt[i] += 2; w[i] += 1; l[j] += 1
    if pt[0] > pt[1] > pt[2] > pt[3] > pt[4] and d[0] == 0 and l[1] == 0 and w[3] == 0: dr.add(o.count(1))
assert only(dr) == 5; let("ch-12u", "D")
fm = {(sum(t[i - 1] or t[(i + 1) % 5] for i in range(5)), sum(not t[i - 1] or not t[(i + 1) % 5] for i in range(5))) for t in product(TF, repeat=5)}
assert len(fm) == 8; let("ch-89", "B")
maa = list(combinations(range(4), 2)); assert len(maa) == 6 and all(sum(p_ in m_ for m_ in maa) == 3 for p_ in range(4)) and all(sum(not set(m_) & set(k_) for k_ in maa) == 1 for m_ in maa); let("ch-67", "E")
pod = [("A", "B"), ("A", "C"), ("A", "F"), ("A", "G"), ("B", "C"), ("B", "F"), ("C", "F"), ("C", "D"), ("C", "E"), ("D", "E"), ("E", "F"), ("F", "G")]
assert only(g["C"] + g["E"] + g["F"] for z in P(R(1, 7)) for g in (dict(zip("ABCDEFG", z)),) if all(abs(g[a] - g[b]) > 1 for a, b in pod)) == 12; let("ch-25a", "A")
gs = set(); q_ = 1000
for c in R(1, 1000):
    if any(1000 % (50 * c) for _ in (0,)) or 1000 % (2 * c): continue
    b, f_, = 1000 // (50 * c), 1000 // (2 * c)
    for g in R(1, 20):
        if 10 * c * g == 1000 and 1000 % (50 * g) == 0 and 1000 % (2 * g) == 0: gs.add(g)
assert sum(gs) == 35; let("ch-04", "C")
def alter(k):
    for cs in combinations(range(9), k):
        for v in product((1, 2, 4, 5, 11, 27)[:6], repeat=k):
            z = [0] * 9
            for c, x in zip(cs, v): z[c] = x
            if len({sum(z[3 * i:3 * i + 3]) for i in range(3)} | {sum(z[i::3]) for i in range(3)}) == 6: return True
    return False
assert not any(alter(k) for k in (1, 2, 3)) and alter(4); let("ch-97", "D")
def lined(n): return any(all(4 * 160 - 38 * sum(t[i:i + 4]) > 600 for i in range(n - 3)) and all(7 * 160 - 38 * sum(t[i:i + 7]) < 1050 for i in range(n - 6)) for t in product((0, 1), repeat=n))
assert lined(9) and not lined(10); let("ch-18p", "D")
gg = [("51545", 2), ("21531", 1), ("71794", 0), ("59135", 1), ("58342", 2), ("37348", 2), ("71744", 1)]
assert sum(n for n in range(10000, 100000) if all(sum(a == b for a, b in zip(str(n), g)) == k for g, k in gg)) == 526758; let("ch-17", "E")
cnt = [1, 2, 2, 2, 2]; tot = 0
for z in product(range(5), repeat=8):
    a, b, c, d, e, f_, g, h = z
    if (a + b + c) % 5 or (d + e) % 5 or (f_ + g + h) % 5 or (a + d + f_) % 5 or (b + g) % 5 or (c + e + h) % 5 or (a + h) % 5 or (c + f_) % 5: continue
    tot += prod(cnt[x] for x in z)
assert tot == 3073; let("ch-22f", tot % 100)
# C1.10.5: every game is searched from its end
from functools import lru_cache
def wins(moves, n, last_loses=False):  # marks of 0..n: True if the player to move can force a win
    W = [last_loses]
    for s in R(1, n): W.append(any(m <= s and not W[s - m] for m in moves))
    return W
first = lambda moves, n, **k: [m for m in moves if not wins(moves, n, **k)[n - m]]
assert first(R(1, 3), 10) == [2] and first(R(1, 4), 24) == [4]; let("c-24", "C")
for k in R(1, 7): assert [s for s in R(0, 60) if not wins(R(1, k), 60)[s]] == list(R(0, 60))[::k + 1]
G = [None] * 2008; G[2007] = False
for m in range(2006, 1, -1): G[m] = any(G[j] is False for j in R(m + 1, min(2 * m, 2007)))
ex("ex-cal07", max(m for m in R(2, 2006) if not G[m]))
@lru_cache(None)
def line(t):  # 2020 AMC 10B 16 on a grid of half units: gaps (lengths) that are still open, a move at a point more than 1 from all others
    return any(not line(tuple(sorted(x for x in t[:i] + t[i + 1:] + (p - 3, g - p - 3) if x >= 0))) for i, g in enumerate(t) for p in R(0, g))
assert all(line((2 * n,)) for n in R(5, 11)); ex("ex-20b", "A")
def domino(h, w):
    cells = [(1 << (r * w + c)) for r in range(h) for c in range(w)]
    D = [cells[r * w + c] | cells[r * w + c + 1] for r in range(h) for c in range(w - 1)] + [cells[r * w + c] | cells[r * w + w + c] for r in range(h - 1) for c in range(w)]
    turn = {d: sum(1 << (h * w - 1 - b) for b in range(h * w) if d >> b & 1) for d in D}
    @lru_cache(None)
    def win(s): return any(not s & d and not win(s | d) for d in D)
    return win(0), any(d & turn[d] for d in D)
assert domino(2, 4)[1] is False and not domino(2, 4)[0] and not domino(4, 4)[0] and domino(1, 6)[0] and domino(1, 6)[1] and domino(5, 6 - 2)[1] and domino(8, 8 - 7)[1] and not any(domino(h, w)[1] for h, w in ((2, 2), (4, 4), (2, 4))); let("c-board", "A")
let("g-50", only(first(R(1, 6), 50))); let("g-hund", only(first(R(1, 10), 100))); let("g-last", only(first(R(1, 3), 30, last_loses=True)))
@lru_cache(None)
def two(a, b): return any(not two(a - m, b) for m in R(1, a)) or any(not two(a, b - m) for m in R(1, b))
let("g-piles", only(m for m in R(1, 19) if not two(12, 19 - m))); let("g-bar", 4 * 6 - 1)
let("g-12l", next(g for g in R(1, 20) if 2**g - 1 >= 1000)); let("r-rook", only(m for m in R(1, 7) if not two(8 - 3, 7 - m)))
done()
