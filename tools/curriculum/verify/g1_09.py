#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.9 (Solid Geometry and Integrated Foundations).

Nets are folded by rolling a cube, solids of unit cubes are counted cube by cube, sections come from coordinates, and volumes
are integrated from slices.

usage: python3 tools/curriculum/verify/g1_09.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, q, pi = sp.Rational, sp.sqrt, sp.pi
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ex(slug, letter, value): L[slug] = (letter, value)
x, y, z, t = sp.symbols("x y z t", positive=True)
def P(*c): return tuple(sp.sympify(k) for k in c)
def D2(a, b): return sp.simplify(sum((sp.sympify(m) - n) ** 2 for m, n in zip(a, b)))
def D(a, b): return sp.sqrt(D2(a, b))
def mid(a, b, k=F(1, 2)): return tuple(sp.simplify(m + (n - m) * k) for m, n in zip(a, b))
def eq(a, b): return sp.simplify(sp.sympify(a) - b) == 0
def sub(a, b): return tuple(m - n for m, n in zip(a, b))
def cross(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
def dot(a, b): return sum(m * n for m, n in zip(a, b))
def tri(a, b, c): n = cross(sub(b, a), sub(c, a)); return sp.sqrt(sp.simplify(dot(n, n))) / 2
def tet(a, b, c, d): return abs(sp.simplify(dot(cross(sub(b, a), sub(c, a)), sub(d, a)))) / 6
def poly(*p): return sp.simplify(sum(tri(p[0], b, c) for b, c in zip(p[1:], p[2:])))
def solid(area, a, b): return sp.simplify(sp.integrate(area, (t, a, b)))        # volume from slices at height t
def ball(r): return solid(pi * (r ** 2 - (t - r) ** 2), 0, 2 * r)
def cone(r, h): return solid(pi * (sp.sympify(r) * t / h) ** 2, 0, h)
def pyr(B, h): return solid(B * (t / h) ** 2, 0, h)
def side(r, h): return sp.simplify(pi * r * sp.sqrt(sp.sympify(r) ** 2 + sp.sympify(h) ** 2))
def box(a, b, c): return 2 * (a * b + b * c + c * a)
def one(sol, ok=lambda s: s > 0): r = [s for s in sol if s.is_real and ok(s)]; assert len(r) == 1, sol; return r[0]
def fold(net):
    """Roll a cube over the net: which face lands on every square? Faces 0 to 5, opposite faces add up to 5."""
    start = min(net); out = {start: (0, 1, 2)}; todo = [start]                    # (bottom, north side, east side)
    while todo:
        c = todo.pop(); b, n, e = out[c]
        for d, st in (((0, 1), (n, 5 - b, e)), ((0, -1), (5 - n, b, e)), ((1, 0), (e, n, 5 - b)), ((-1, 0), (5 - e, n, b))):
            k = (c[0] + d[0], c[1] + d[1])
            if k in net and k not in out: out[k] = st; todo.append(k)
    assert len(out) == len(net); return {k: s[0] for k, s in out.items()}
def cube(n, m=None, h=None): return set(itertools.product(range(n), range(m or n), range(h or n)))
N6 = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
def exposed(cells, ground=False): return sum(tuple(m + n for m, n in zip(c, d)) not in cells and not (ground and d[2] == -1 and c[2] == 0) for c in cells for d in N6)
def shown(cells): return {c: sum(tuple(m + n for m, n in zip(c, d)) not in cells for d in N6) for c in cells}

V["c-open"] = "C"; V["c-parts"] = "B"; V["c-scale"] = "C"; V["c-diag"] = "B"; V["c-sec"] = "D"; V["c-dim"] = "B"; V["c-net"] = "C"; V["c-stack"] = "A"
assert min(3, 1 + q(2), q(5), key=float) == q(5) and 40 * 27 == 1080 and 2 * 9 == 18
assert exposed({(i, 0, 0) for i in range(4)}) == 18 and exposed({(i, j, 0) for i in (0, 1) for j in (0, 1)}) == 16
fd = fold({(0, 0), (1, 0), (2, 0), (3, 0), (1, 1), (2, -1)}); assert fd[(1, 1)] + fd[(2, -1)] == 5
# G1.9.1
net = dict(zip("xABCDE", [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (3, 2)])); fd = fold(set(net.values())); assert len(set(fd.values())) == 6
ex("1995-ahsme-6", [k for k in "ABCDE" if fd[net[k]] + fd[net["x"]] == 5][0], None)
s = sp.solve([x * y - 120, x * z - 96, y * z - 80], [x, y, z], dict=True)[0]; ex("2005-umd-hsmc-part-i-7", "A", s[z]); assert s[x] * s[y] * s[z] == 960
ex("2004-amc-10a-11", "C", 100 * (1 - 1 / F(5, 4) ** 2)); ex("2022-amc-8-24", "C", F(1, 2) * 8 * (14 - 8) * 8)
c = list(itertools.product((0, 1), repeat=3)); E = [p for p in itertools.combinations(c, 2) if sum(a != b for a, b in zip(*p)) == 1]
let("p-sum", "2003-amc-8-1", "E", len(E) + len(c) + 6)
g = [k for k in (10, 11) if all(a + b != 2 * k + 5 for a, b in itertools.combinations((11, 14, 15), 2))]; assert g == [11]; let("p-num", "1990-ajhsme-11", "E", sum(range(11, 17)))
let("p-wood", "2019-cayley-contest-17", "D", 5 * 12 + (5 + 12 + math.hypot(5, 12)) * 3)
s = sp.solve([x * y - 24, x * z - 48, y * z - 72], [x, y, z], dict=True)[0]; let("p-xyz", "2018-amc-10b-4", "B", sum(s.values()))
let("p-cube8", "2008-amc-12a-8", "C", q(F(12, 6)) ** 3); let("p-ratio", "2016-amc-10a-5", "D", [v for v in (48, 56, 64, 96, 144) if any(12 * k ** 3 == v for k in range(1, 9))][0])
let("p-aqua", "2007-amc-10a-3", "D", F(40 * 20 * 10, 100 * 40)); let("p-net18", "2025-amc-8-8", "A", q(F(18, 6)) ** 3); let("p-corner", "2003-amc-10a-3", "D", F(100 * 8 * 27, 15 * 10 * 8))
V["p-aqua6"] = "A"; assert set("RWGBAP") - set("BGWP") - {"R"} == {"A"}; L["2019-amc-8-12"] = ("A", None)
base = [(0, 0), (1, 0), (2, 0), (0, -1)]; nine = [(0, -2), (1, -1), (2, -1), (3, 0), (2, 1), (1, 1), (0, 1), (-1, 0), (-1, -1)]
def good(cells, extra):                                       # the extra square must not repeat a face; it is joined along every edge it can be, one at a time
    r = []
    for d in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        n = (extra[0] + d[0], extra[1] + d[1])
        if n in cells:
            fd = fold(set(cells)); st = {k: v for k, v in fd.items()}; tree = fold_from(cells, n, d); r.append(tree not in st.values())
    return any(r)
def fold_from(cells, n, d):                                   # face of a square glued to n on the side opposite to d
    full = {}; start = min(cells); full[start] = (0, 1, 2); todo = [start]
    while todo:
        c = todo.pop(); b, nn, e = full[c]
        for s_, st in (((0, 1), (nn, 5 - b, e)), ((0, -1), (5 - nn, b, e)), ((1, 0), (e, nn, 5 - b)), ((-1, 0), (5 - e, nn, b))):
            k = (c[0] + s_[0], c[1] + s_[1])
            if k in cells and k not in full: full[k] = st; todo.append(k)
    b, nn, e = full[n]; return {(0, -1): nn, (0, 1): 5 - nn, (-1, 0): e, (1, 0): 5 - e}[d]
w = [good(base, p) for p in nine]; assert w == [False] * 3 + [True] * 6; let("p-nine", "2003-amc-10a-10", "E", sum(w))
let("p-ten", "2015-amc-10a-9", "D", None); assert F(11, 10) ** 2 == F(121, 100)
let("p-film", "1991-ahsme-8", "C", sp.solve(pi * x ** 2 / 10 - 216, x)[0])
s = sp.solve([2 * pi * x ** 2 + 2 * pi * x * y - 300, 8 * pi * x ** 2 + 4 * pi * x * y - 900], [x, y], dict=True)[0]; let("p-can", "2022-fermat-contest-17", "A", sp.simplify((2 * pi * x ** 2 + 4 * pi * x * y).subs(s)))
n = [k for k in range(2, 50) if k ** 3 - (k + 1) * (k - 1) * k == 5]; let("p-dim", "2009-amc-10a-11", "D", n[0] ** 3)
fort = {c for c in cube(12, 10, 5) if c[0] in (0, 11) or c[1] in (0, 9) or c[2] == 0}; let("p-fort", "2013-amc-8-18", "B", len(fort))
let("p-lid", "2026-umd-hsmc-part-i-10", "B", sum(1 for c in cube(20, 30, 10) if c[0] in (0, 19) or c[1] in (0, 29) or c[2] == 0))
V["p-glue"] = 15 + 5 + 5; let("p-slice", "1990-ajhsme-18", "C", 12 + 8 * 3)
s = {a * b * c for a in range(2, 13) for b in range(2, 13) for c in range(2, 13) if b * (a + c) == 25}; assert len(s) == 1; let("p-two25", "2024-umd-hsmc-part-i-7", "C", s.pop())
let("p-bottle", "2001-fermat-contest-22", "A", sp.solve((x - 20) - 9 * (x - 28), x)[0])
strip = {(0, 0): 1, (1, 0): 2, (2, 0): 32, (3, 0): 16, (2, 1): 4, (2, -1): 8}; fd = fold(set(strip)); op = [a + b for (i, a), (j, b) in itertools.combinations(strip.items(), 2) if fd[i] + fd[j] == 5]; assert sorted(op) == [12, 18, 33]
let("p-thirteen", "2008-amc-12a-11", "C", 63 - 1 + 2 * (63 - min(op))); let("p-sheet", "1957-ahsme-6", "A", None); assert eq(sp.expand(x * (14 - 2 * x) * (10 - 2 * x)), 140 * x - 48 * x ** 2 + 4 * x ** 3)
# G1.9.2
assert cone(x, y) == pi * x ** 2 * y / 3 and ball(x) == F(4, 3) * pi * x ** 3 and eq(pyr(x ** 2, x) * 3, x ** 3)
V["ex-pyr"] = None; assert pyr(36, 4) == 48 and 36 + 4 * F(1, 2) * 6 * q(9 + 16) == 96
ex("2019-columbus-state-tournament-19", "C", [v for v in (4, 5, 6, 7, 8) if any(len({p[0] + p[1], p[2] + p[3], p[4] + p[5]}) == 1 for p in itertools.permutations((2, 5, 10, 11, 14, v)))][0])
r = F(3, 4) * 4; ex("2020-amc-10b-10", "C", cone(r, q(16 - r ** 2))); ex("2003-amc-10b-17", "B", None); assert sp.solve(F(3, 4) * ball(1) - cone(1, y), y) == [3]
let("p-u24", "2018-utah-state-math-contest-junior-24", "A", pyr(2, 6)); let("p-goofy", "2025-umd-hsmc-part-i-1", "D", sp.solve(ball(x) - pi * x ** 2, x)[0])
V["p-coin"] = one(sp.solve(ball(x) - pi * 9 / 2, x)); V["p-bowl"] = one(sp.solve(ball(x) / 2 - pi * 9 * 16, x))
let("p-pour", "2021-spring-amc-10b-10", "A", cone(12, 18) / (pi * 24 ** 2)); let("p-half", "1954-ahsme-27", "D", None); assert sp.solve(cone(1, y) - ball(1) / 2, y) == [2]
let("p-amc98", "1998-ahsme-18", "A", None); a, m, c = cone(1, 2), 2 * pi, ball(1); assert [eq(a - m + c, 0), eq(a + m, c), eq(2 * a, m + c), eq(a ** 2 - m ** 2 + c ** 2, 0), eq(2 * a + 2 * m, 3 * c)] == [True] + [False] * 4
V["p-cor6"] = tet((0, 0, 0), (6, 0, 0), (0, 6, 0), (0, 0, 6))
let("p-santa", "2020-utah-state-math-contest-junior-20", "C", None); assert abs(side(5, 12).evalf() - 204) < .3
let("p-252", "2001-amc-10-17", "C", None); assert F(252, 360) * 10 == 7
V["p-filter"] = 60; assert eq(D2((0, q(3)), (1, 0)), 4)          # slant 2, base 2
V["p-hem"] = side(1, 2 * q(2)) + 2 * pi
A, B, C, E_ = (0, 0, 0), (2, 0, 0), (0, 3, 0), (0, 0, 4); assert [D2(B, C), D2(B, E_), D2(C, E_)] == [13, 20, 25]; let("p-abcd", "2021-spring-amc-10a-13", "C", tet(A, B, C, E_))
a = q(1440); h = sp.solve(F(1, 2) * a * sp.sqrt(x ** 2 + a ** 2 / 4) - 840, x); let("p-1440", "2003-cayley-contest-23", "B", h[0])
h = sp.solve(x ** 2 + F(1, 2) - 1, x)[0]; let("p-eight", "2014-umd-hsmc-part-i-12", "C", pyr(1, h))
cen = [(F(3, 2), F(5, 2), 0), (F(3, 2), F(5, 2), 4), (0, F(5, 2), 2), (3, F(5, 2), 2), (F(3, 2), 0, 2), (F(3, 2), 5, 2)]; mm = (F(3, 2), F(5, 2), 2)
let("p-octa", "2015-amc-10b-17", "B", sum(tet(mm, a, b, c) for a in cen[:2] for b in cen[2:4] for c in cen[4:]))
let("p-tube", "2017-amc-10a-11", "D", sp.solve(ball(3) + 9 * pi * x - 216 * pi, x)[0]); let("p-bees", "2026-amc-10b-3", "C", 6 - ball(F(1, 2)))
a = one(sp.solve(6 * x ** 2 - 4 * pi, x)); V["p-lehigh"] = sp.simplify(ball(1) / a ** 3)
V["p-bucket"] = sp.simplify(81 * 12 * pi + solid(pi * (15 - 6 * t / 4) ** 2, 0, 4))
B, C, H, E_, M = (3, 0, 0), (3, 1, 0), (0, 1, 2), (0, 0, 2), (3, F(1, 2), 2); let("p-wedge", "2018-amc-10b-10", "E", tet(M, B, C, H) + tet(M, B, H, E_)); V["p-insph"] = None
# G1.9.3
ex("1996-ahsme-23", "B", F(140, 4) ** 2 - 21 ** 2); d = q(F(24, 6)); ex("2007-amc-10a-21", "C", 6 * (d / q(3)) ** 2)
foot = lambda a, b: one(sp.solve(x ** 2 + (a - b) ** 2 - (a + b) ** 2, x)); L["2022-pumac-division-b-geometry-2"] = int(sp.floor(foot(6, 8) + foot(8, 10) + foot(10, 6)))
V["p-dist"] = D((0, 0, 0), (3, 4, 12))
s = [sum(k * k for k in b) for b in ((25, 37, 4), (28, 35, 1), (23, 35, 16), (7, 19, 40), (21, 7, 39))]; assert s == [2010] * 4 + [2011]; let("p-longest", "2010-columbus-state-tournament-16", "ABCDE"[s.index(max(s))], None)
let("p-pq", "1981-ahsme-9", "A", None); assert F(6, 3) == 2; let("p-volume", "2003-umd-hsmc-part-i-9", "E", one(sp.solve(q(3) - x ** 2, x)))
let("p-mid", "2001-fermat-contest-13", "A", tri((0, 0, 2), (1, 2, 0), (2, 0, 2))); let("p-perp", "2012-columbus-state-tournament-3", "D", D((0, 0, 4), (4, 4, 0)))
let("p-seven", "2014-cayley-contest-21", "B", D((0, 0, 0), (4, 1, 3))); V["p-22"] = D((0, 0, 0), (2, 10, 22)) / q(3)
let("p-great", "2019-utah-state-math-contest-junior-22", "A", None); assert round(math.sqrt(219 ** 2 - 2 * 115 ** 2)) == 147
V["p-hm05"] = one(sp.solve(x ** 3 + 36 * x - 12 * x ** 2, x)) * q(3)
vs = list(itertools.product((0, 1), repeat=3)); let("p-eq", "2024-amc-8-20", "D", sum(len({D2(vs[0], a), D2(vs[0], b), D2(a, b)}) == 1 for a, b in itertools.combinations(vs[1:], 2)))
s = sp.solve([x + y - 64, y + z - 100, z + x - 144], [x, y, z]); let("p-faces", "2003-fermat-contest-23", "C", q(s[x] * s[y] * s[z]))
V["p-far"] = D((-2, -10, 5), (12, 8, -16)) + 19 + 87
V["p-angles"] = len({sp.nsimplify(F(D2(a, b) + D2(c, b) - D2(a, c), 2) / (D(a, b) * D(c, b))) for a, b, c in itertools.permutations(vs, 3)})
E3 = [2, 1, F(1, 4)]; assert sum(E3) * 4 == 13 and box(*E3) == F(11, 2) and E3[0] * E3[2] == F(1, 2); let("p-box13", "2023-amc-10b-17", "D", D((0, 0, 0), E3))
let("p-ball", "2009-pascal-contest-24", "B", None); r = D((10, 10, 10), (20, 20, 20)) - 10; assert min((7.0, 7.3, 7.6, 7.9, 8.2), key=lambda k: abs(k - float(r))) == 7.3
V["p-27"] = D((F(3, 2),) * 3, (F(1, 2),) * 3) - F(1, 2)
a, b = [0, 0, 0], [0, 0, 0]; k = 0
while True:
    da, db = [(0, 1, 0), (1, 0, 0), (0, 0, 1)][k % 3], [(0, -1, 0), (-1, 0, 0)][k % 2]; a2, b2 = [m + n for m, n in zip(a, da)], [m + n for m, n in zip(b, db)]
    if D2(a, b) < 100 <= D2(a2, b2): break
    a, b, k = a2, b2, k + 1
assert k == 7 and da == (1, 0, 0) and db == (-1, 0, 0) and D2(a, b) == 78 and D2(a2, b2) == 102; let("p-beesfly", "2013-amc-12b-11", "A", None)
h = sp.symbols("h", real=True); s = sp.solve([h ** 2 + z ** 2 - 3600, (80 - h) ** 2 + 3600 + z ** 2 - 6400], [h, z], dict=True)[0]; V["p-fold"] = s[h]; V["p-2dd"] = None
# G1.9.4
V["ex-three"] = V["ex-pent"] = None; assert tri((2, 0, 0), (0, 2, 0), (0, 0, 4)) == 6
pl = [(3, 0, 0), (6, 3 * 0, 2), (6, 6, 6), (0, 6, 2), (0, 3, 0)]; n = cross(sub(pl[4], pl[0]), sub(pl[2], pl[0])); assert all(dot(n, sub(p, pl[0])) == 0 for p in pl)
assert eq(sum(D(a, b) for a, b in zip(pl, pl[1:] + pl[:1])), 3 * q(2) + 6 * q(13))
hx = [(2, 0, 0), (4, 2, 0), (4, 4, 2), (2, 4, 4), (0, 2, 4), (0, 0, 2)]; assert len({D2(a, b) for a, b in zip(hx, hx[1:] + hx[:1])}) == 1 and len({D2(p, (2, 2, 2)) for p in hx}) == 1
ex("2005-fermat-contest-23", "A", None); assert round(float(48 + poly(*hx))) == 69 and eq(poly(*hx), 12 * q(3))
sh = sum(abs(dot(k, (1, 1, 1))) / q(3) * 64 for k in ((1, 0, 0), (0, 1, 0), (0, 0, 1))); assert eq(sh, 64 * q(3)) and eq(2 * tri((8, 0, 0), (0, 8, 0), (0, 0, 8)), sh) and eq(poly(*hx) * 4, 48 * q(3)); L["2022-cayley-contest-24"] = 67
ex("2001-amc-10-21", "B", sp.solve((12 - 2 * x) * 5 - 12 * x, x)[0])
let("p-max", "2015-utah-state-math-contest-junior-12", "D", 6); let("p-shade", "2015-utah-state-math-contest-junior-5", "B", 3 * D((5, 0), (0, 4)))
pls = set()
for tr in itertools.combinations(vs, 3):
    n = cross(sub(tr[1], tr[0]), sub(tr[2], tr[0])); pls.add(frozenset(v for v in vs if dot(n, sub(v, tr[0])) == 0))
let("p-planes", "2010-utah-state-math-contest-junior-14", "D", len(pls))
let("p-tank", "1955-ahsme-36", "E", None); assert all(eq(2 * sp.sqrt(9 - (3 - d) ** 2), 4) for d in (3 - q(5), 3 + q(5)))
let("p-water", "2008-amc-10b-19", "E", 9 * sp.simplify(F(1, 3) * 16 * pi - 4 * q(3)))
assert abs(sum(2 * math.sqrt(16 - (4 - (i + .5) / 50000 * 2) ** 2) * 2 / 50000 for i in range(50000)) - float(F(16, 3) * pi - 4 * q(3))) < 1e-4
V["p-oneball"] = cone(3, 4) / ball(F(12, 8))
let("p-scoop", "2008-columbus-state-tournament-46", "D", 2 * q(3) * F(1, 2)); V["p-smt"] = sp.simplify(F(50) / q(125))
h = 6 + q(36 - 9); v = sp.expand(cone(3, h) / pi); V["p-insc"] = 9 + 3 + 18; assert eq(v, 9 * q(3) + 18)
A, B, C, E_ = P(0, 0, 0), P(1, 0, 0), P(0, 2, 0), P(0, 0, 3); let("p-mids", "2012-amc-10a-21", "C", poly(mid(B, E_), mid(A, B), mid(A, C), mid(E_, C)))
V["p-dist3"] = sp.simplify(3 * tet((0, 0, 0), (1, 0, 0), (0, 1, 0), (0, 0, 1)) / tri((1, 0, 0), (0, 1, 0), (0, 0, 1)))
k = 2 * q(2); O6 = dict(A=(-k, 0, 0), C=(k, 0, 0), B=(0, 0, k), E=(0, 0, -k), D=(0, -k, 0), F=(0, k, 0)); assert D(O6["A"], O6["B"]) == 4
let("p-octmn", "2019-columbus-state-tournament-35", "C", D(mid(O6["A"], O6["B"]), mid(O6["D"], O6["E"])))
up, lo = [(k, 0, 0), (0, k, 0), (0, 0, k)], [(-k, 0, 0), (0, -k, 0), (0, 0, -k)]; m6 = [mid(up[0], lo[1]), mid(up[0], lo[2]), mid(up[1], lo[2]), mid(up[1], lo[0]), mid(up[2], lo[0]), mid(up[2], lo[1])]
assert all(D(a, b) == 2 for a, b in zip(m6, m6[1:] + m6[:1])) and all(sum(p) == 0 for p in m6); let("p-octhex", "2021-columbus-state-tournament-21", "D", poly(*m6))
B, C, E_, Dd = P(3, 0, 0), P(3, 3, 0), P(0, 0, 6), P(0, 3, 0); let("p-pqr", "2019-amc-12b-18", "C", tri(mid(B, E_, F(1, 3)), mid(Dd, E_, F(1, 3)), mid(C, E_, F(2, 3))))
s = sp.solve((2 - x) / 2 - x * q(2) / 2, x)[0]; V["p-cubecone"] = sp.radsimp(sp.expand(sp.radsimp(s) ** 3 / cone(1, 2)))
A, B, C, h = P(0, 0, 0), P(3, 5, 0), P(10, 0, 0), 7; M = mid(A, B, F(5, 9)); A1 = P(0, 0, h); n = cross(sub(C, A1), sub(M, A1)); V["p-prismn"] = sp.solve(dot(n, (x - B[0], -B[1], h)), x)[0]
# G1.9.5
ex("2021-spring-amc-10a-12", "E", None); V0 = 3 * pi; rise = lambda r: (sp.cbrt((V0 + ball(1)) / V0) - 1) * V0 / cone(r, 1); assert eq(rise(3) / rise(6), 4)
ex("2025-amc-10b-19", "D", 35 * solid((1 + t) ** 2, 1, 2) / solid((1 + t) ** 2, 0, 1)); V["ex-silo"] = None; h = sp.solve(45 * pi + cone(3, x) - 57 * pi, x)[0]; assert h == 4 and eq(9 * pi + 30 * pi + side(3, h), 54 * pi)
let("p-cats", "2019-amc-8-9", "B", None); assert F(9 * 12, 36 * 6) == F(1, 2); V["p-sv"] = F(150 ** 3, 125 ** 2); V["p-248"] = box(2, 4, 8) - box(4, 4, 4)
let("p-melt", "2009-utah-state-math-contest-junior-1", "E", 100 * (1 / F(4, 5) ** 2 - 1)); V["p-yule"] = 2 * 8 * F(5, 2) ** 2; V["p-kiss"] = cone(2, 4) - cone(1, 2)
V["p-lamp"] = pi * (7 * F(24 + 48, 24)) ** 2; let("p-thirdslice", "2015-utah-state-math-contest-junior-26", "B", F(2, 3) ** 3 - F(1, 3) ** 3)
h = q(1 - F(1, 3)) / 2; r = sp.nsimplify(h ** 2); V["p-tetra8"] = r.p + r.q; V["p-drain"] = F(100 ** 2) / (pi * 100 ** 2)
let("p-23", "1960-ahsme-23", "C", None); assert sp.solve(3 * (8 + x) ** 2 - 64 * (3 + x), x) == [F(16, 3)]
s = (pi * 9 + side(3, 4) - side(F(3, 2), 2)) / (pi * 9 + side(3, 4)); let("p-paint", "2021-fermat-contest-22", "A", s.p + s.q)
let("p-water2", "2024-fermat-contest-20", "B", F(1, 2) - solid(pi * (F(1, 2) * (1 - t)) ** 2, 0, F(1, 2)) / pi)
s = sp.solve([x ** 3 - 6 * y ** 2, 6 * x ** 2 - 6 * y], [x, y], dict=True)[0]; V["p-bmt4"] = 6 * s[x] ** 2 / s[y] ** 3
T = [P(1, 1, 1), P(1, -1, -1), P(-1, 1, -1), P(-1, -1, 1)]; ce = [tuple(sum(p[i] for p in T if p != o) / 3 for i in range(3)) for o in T]; let("p-dual", "2006-columbus-state-tournament-54", "A", tet(*T) / tet(*ce))
cc = [tuple(F(s_) for s_ in sg) for sg in itertools.product((1, -1), repeat=3)]; ff = [p for p in cc if p[0] == 1]; assert tuple(sum(p[i] for p in ff) / 4 for i in range(3)) == (1, 0, 0); let("p-oct27", "2016-utah-state-math-contest-junior-39", "E", F(3, 1) ** 3)
V["p-mmaths"] = 2 * pyr(1, q(2) / 2) / 27
# G1.9.6
def across(a, b, c): return sorted((D((0, 0), (e, a + b + c - e)) for e in (a, b, c)), key=float)
V["ex-345"] = None; assert across(3, 4, 5) == [q(74), q(80), q(90)]; assert 5 * F(4, 7) < 5
s = q(4 + 5); ang = F(2) / s * 2 * pi / 2; L["2019-bmmt-individual-19"] = sp.simplify(2 * s * sp.sin(ang / 2)); assert L["2019-bmmt-individual-19"] == 3 * q(3)
ex("2001-amc-12-15", "B", D((F(1, 4), q(3) / 4), (F(5, 4), q(3) / 4)))
pat = dict(A="##..|.##.|..##", B="#...|####|#...", C=".#..|####|..#.", D=".#..|##..|.###", E="...#|####|..#.")
def cells(s): return {(i, -j) for j, r in enumerate(s.split("|")) for i, ch in enumerate(r) if ch == "#"}
bad = [k for k, s in pat.items() if len(set(fold(cells(s)).values())) < 6]; assert bad == ["D"]; let("p-pattern", "1992-ajhsme-20", "D", None)
base = [(0, 1), (0, 0), (0, -1), (1, 0)]; let("p-top", "1986-ajhsme-21", "E", sum(good(base, p) for p in ((0, 2), (-1, 1), (1, 1), (-1, 0), (2, 0), (-1, -1), (1, -1), (0, -2))))
let("p-jun", "2023-amc-8-17", "A", 1)
let("p-helix", "2020-utah-state-math-contest-senior-7", "D", D((0, 0), (2 * pi, 2 * pi))); let("p-tower", "2013-pascal-contest-22", "A", None); assert abs(math.hypot(20 * math.pi, 25) + 5 - 72.6) < .05
let("p-stairs", "2014-columbus-state-tournament-15", "D", D((0, 0), (3, 4))); assert q(2) + q(1 + 16) > 5
V["p-oct2"] = 2 * q(4 - 1); let("p-stripe", "2004-amc-10a-19", "C", 3 * 80)
let("p-cone50", "2015-columbus-state-tournament-50", "A", None); assert eq(1 + 1 - 2 * sp.cos(3 * pi / 4), 2 + q(2)) and eq((1 + q(2) / 2) ** 2 + F(1, 2), 2 + q(2))
s = [D((6, 0), (9, 24)), D((0, 18), (15, 0))]; let("p-cube37", "2013-columbus-state-tournament-37", "A", min(s, key=float)); assert s[0] == q(585)
let("p-wrap", "2018-amc-10b-15", "A", None); assert eq((2 * (x + y)) ** 2 / 2, 2 * (x + y) ** 2)
s = [D((0, 0), (4 * pi * k, 4)) + D((0, 0), (4 * pi * (2 - k), 2)) for k in range(3)]; V["p-wind"] = min(s, key=float); assert [round(float(k), 1) for k in s] == [29.2, 25.9, 27.4]
r = F(5 * 60, 360); s = (1 - r ** 2) / r ** 2; V["p-fan"] = s.p + s.q
# G1.9.7
stack = lambda m: {(i, j, k) for (i, j), n in m.items() for k in range(n)}
sc = {(i, j, k) for k, n in enumerate((3, 2, 1)) for i in range(n) for j in range(n)}; assert len(sc) == 14; ex("1989-ajhsme-23", "C", exposed(sc, True))
fr, sd = {(0, 0), (0, 1), (1, 0)}, {(0, 0), (1, 0), (1, 1)}; b = None
for n in range(1, 6):
    for co in itertools.combinations(sorted(cube(2)), n):
        S = set(co)
        if {(c[0], c[2]) for c in S} == fr and {(c[1], c[2]) for c in S} == sd and all(any(tuple(m + k for m, k in zip(c, d)) in S for d in N6) for c in S): b = b or n
ex("2003-amc-8-15", "B", b); ex("2005-amc-10a-11", "B", [n for n in range(2, 9) if 4 * exposed(cube(n)) == 6 * n ** 3][0])
let("p-row", "2019-pascal-contest-10", "C", exposed({(i, 0, 0) for i in range(60)}, True)); assert exposed({(i, 0, 0) for i in range(3)}, True) == 11
let("p-sevenc", "2008-amc-8-16", "D", None); assert exposed({(0, 0, 0), *N6}) == 30
S = {(0, 0, 0), (1, 0, 0), (1, 0, 1), (1, 0, 2), (2, 0, 1), (1, 1, 0)}; let("p-sixc", "2002-amc-8-22", "C", 36 - 2 * 5); assert exposed(S) == 26
let("p-ontop", "2000-amc-8-22", "C", None); assert abs(F(100 * (exposed(cube(2) | {(0, 0, 2)}) - 24), 24) - 17) < 1
let("p-notch", "1997-ajhsme-21", "D", exposed({c for c in cube(3) if not all(k in (0, 2) for k in c)}))
let("p-map", "1999-amc-8-20", "B", None); assert [max(a, b) for a, b in zip((2, 2, 4), (1, 3, 1))] == [2, 3, 4]
let("p-cut3", "1991-ajhsme-24", "E", 27 - 8 + 1); sh_ = shown(cube(6, 6, 3)); let("p-663", "2012-pascal-contest-18", "A", sum(v == 0 for v in sh_.values())); let("p-1000", "1973-ahsme-2", "C", sum(v > 0 for v in shown(cube(10)).values()))
ck = cube(4); let("p-cake", "2020-amc-8-9", "D", sum(sum(tuple(m + k for m, k in zip(c, d)) not in ck and d != (0, 0, -1) for d in N6) == 2 for c in ck))
for n in (2, 3, 5): r = list(shown(cube(n)).values()); assert [r.count(k) for k in (3, 2, 1, 0)] == [8, 12 * (n - 2), 6 * (n - 2) ** 2, (n - 2) ** 3]
let("p-n20", "1985-ahsme-20", "D", [n for n in range(3, 20) if 6 * (n - 2) ** 2 == (n - 2) ** 3][0]); V["p-roll"] = F(exposed(cube(5)), 6 * 125)
let("p-oranges", "2004-amc-10a-7", "C", sum((5 - k) * (8 - k) for k in range(5))); r = sorted(shown(cube(3)).values()); let("p-white", "2014-amc-8-19", "A", F(sum(r[:6]), 54)); V["p-red10"] = sum(r[:10])
S = {(i, j, 0) for i in range(4) for j in range(3) if i in (0, 3) or j in (0, 2)} | {(i, j, 1) for i in (0, 3) for j in (0, 2)}; assert len(S) == 14; let("p-ring", "2003-amc-8-13", "B", sum(v == 4 for v in shown(S).values()))
let("p-dice", "2002-amc-10a-18", "D", sum({0: 0, 1: 1, 2: 3, 3: 6}[v] for v in r))
S = set(); hgt = 0
for n in range(7, 0, -1): S |= {(i, j, hgt + k) for i, j, k in cube(n)}; hgt += n
let("p-towerc", "2020-amc-10a-10", "B", exposed(S))
h = [F(1, 17), F(1, 3), F(1, 2)]; h.append(1 - sum(h)); let("p-long", "2009-amc-8-25", "E", 8 + 2 * sum(h) + h[0] + h[-1] + sum(abs(a - b) for a, b in zip(h, h[1:])))
let("p-tunnel", "2020-pascal-contest-20", "E", exposed({c for c in cube(5) if sum(k == 2 for k in c) < 2})); let("p-see", "1990-ahsme-10", "D", sum(max(c) == 10 for c in cube(11)))
# Review and Challenge
let("r-diag", "1997-ajhsme-17", "E", 28 - 12); let("r-areas", "1951-ahsme-6", "D", None); S = cube(9, 1, 3); let("r-notch", "1991-ajhsme-15", "C", None); assert exposed(S) == exposed(S - {(4, 0, 2)})
let("r-green", "2012-amc-8-21", "D", 100 - F(300, 6)); let("r-arch", "2012-columbus-state-tournament-31", "A", None); assert [sp.simplify(k / cone(1, 2)) for k in (2 * pi, ball(1))] == [3, 2]
let("r-3r3", "2018-columbus-state-tournament-37", "E", q(3) ** 3); V["r-iris"] = one(sp.solve(F(2, 3) * ball(x) / 2 - cone(x, 12), x))
V["r-path"] = across(2, 3, 6)[0]; V["r-half"] = poly(P(0, 0, 0), P(4, 0, 0), P(4, 4, 2), P(0, 4, 2)); V["r-tetra"] = None; assert tet((0, 0, 0), (1, 1, 0), (1, 0, 1), (0, 1, 1)) == F(1, 3)
s = sorted(sp.solve(2 * (x - 5) ** 2 + (x - 10) ** 2 - x ** 2, x)); V["r-room"] = f"{s[0]},{s[1]}"
let("r-42", "2019-amc-12b-11", "D", sum(sp.Matrix([sub(a[1], a[0]), sub(b[1], b[0]), sub(b[0], a[0])]).det() == 0 for a, b in itertools.combinations(E, 2)))
S = {c for c in cube(3) if not all(k in (0, 2) for k in c)}; ed = 0                      # lattice unit edges where the solid has an edge, merged where nothing changes
seg = set()
for ax in range(3):
    o1, o2 = [k for k in range(3) if k != ax]
    for p in itertools.product(range(-1, 4), repeat=3):
        def at(a, b):
            c = list(p); c[o1] += a; c[o2] += b; return tuple(c) in S
        f4 = [at(-1, -1), at(0, -1), at(0, 0), at(-1, 0)]
        if sum(f4) in (1, 3) or f4 in ([True, False, True, False], [False, True, False, True]): seg.add((ax, p, tuple(f4)))
starts = [s for s in seg if (s[0], tuple(v - (i == s[0]) for i, v in enumerate(s[1])), s[2]) not in seg]; let("r-84", "2013-amc-10a-14", "D", len(starts))
s = [(a, b, c) for a in range(3, 20) for b in range(a + 1, 25) for c in range(b + 1, 30) if sorted((2 * (a - 1), b - 2, c - 2)) == [a, b, c]]; assert len(s) == 1; let("ch-wood", "2026-amc-12a-14", "C", sum(s[0]))
R = 8 * x * x / (2 * q(2) * x); let("ch-spheres", "2013-cayley-contest-24", "B", one(sp.solve(cone(R, 8 * x) - ball(x) - ball(2 * x) - 2016 * pi, x)))
s = one(sp.solve(200 * 200 * x / (2 * tri((200, 0, 0), (0, 200, 0), (0, 0, x))) - 100, x)); let("ch-cube200", "2020-cayley-contest-24", "D", None); assert s == 100 * q(2) and min((53, 55, 57, 59, 61), key=lambda k: abs(k - 200 + float(s))) == 59
ar = 4 * sp.integrate(sp.sqrt(4 - x ** 2) - 1, (x, 0, 1)) * 2 + 4; assert eq(ar, F(8, 3) * pi + 4 * q(3) - 4); V["ch-leash"] = 8 + 3 + 4 + 3 - 4
u = solid((1 - t) ** 2 / 2, 0, F(1, 2)); assert u / (F(1, 2) - u) == F(7, 17); let("ch-half", "2000-fermat-contest-25", "D", None)
pts = [p for p in itertools.product((0, F(1, 2), 1), repeat=3) if 0 in p or 1 in p]; V["ch-tetra"] = max(tet((0, 0, 0), (F(1, 2), F(1, 2), 0), a, b) for a, b in itertools.combinations(pts, 2))
d = 100 / q(3); s = sp.solve((120 * d - 50 * x) / 130 - x, x)[0]; let("ch-cones", "2006-fermat-contest-25", "D", None); assert min((38.9, 38.7, 38.1, 38.5, 38.3), key=lambda k: abs(k - float(s))) == 38.5

# ---- G1.9.3, regular solids (2026-12-24)
c4 = [P(0, 0, 0), P(1, 1, 0), P(1, 0, 1), P(0, 1, 1)]; assert all(D2(a, b) == 2 for a, b in itertools.combinations(c4, 2))
assert eq(tet(*c4) / q(2) ** 3, q(2) / 12) and eq(3 * tet(*c4) / tri(*c4[1:]) / q(2), q(F(2, 3)))
ex("1980-ahsme-16", "B", sp.simplify(6 / (4 * tri(*c4[:3]))))
H = F(1, 2); up, dn, ring = P(H, H, 1), P(H, H, 0), [P(0, H, H), P(H, 0, H), P(1, H, H), P(H, 1, H)]
ov = sum(tet(up, dn, ring[i], ring[i - 1]) for i in range(4)); assert D2(up, ring[0]) == H and eq(ov / q(H) ** 3, q(2) / 3)
let("p-cols07", "2007-columbus-state-tournament-26", "C", sp.simplify(3 * tet(*c4) / tri(*c4[1:]) * q(2))); let("p-amc06o", "2006-amc-10a-24", "B", ov)
from fractions import Fraction as Fq   # the common part of the two tetrahedra, tested at a grid of points
def inn(p, T):
    def f(i, j, k): n = cross(sub(T[j], T[i]), sub(T[k], T[i])); return dot(n, sub(p, T[i])) * dot(n, sub(T[6 - i - j - k], T[i])) >= 0
    return all(f(*w) for w in itertools.combinations(range(4), 3))
t4 = [tuple(int(v) for v in p) for p in c4]; o4 = [tuple(1 - v for v in p) for p in t4]
for p in itertools.product([Fq(2 * k + 1, 21) for k in range(10)], repeat=3): assert (inn(p, t4) and inn(p, o4)) == (sum(abs(v - Fq(1, 2)) for v in p) <= Fq(1, 2))
let("p-amc11t", "2011-amc-10a-24", "D", ov)
finish("geometry-1/G1.9", V, L)
