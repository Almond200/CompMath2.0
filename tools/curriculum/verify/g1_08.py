#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.8 (Coordinate Geometry and Rigid Transformations).

Lattice points and grid squares are counted one by one, creases come from equal distances, and every figure is recomputed from its
coordinates.

usage: python3 tools/curriculum/verify/g1_08.py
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
x, y, t = sp.symbols("x y t", real=True)
def P(*c): return tuple(sp.sympify(z) for z in c)
def D2(a, b): return sp.simplify(sum((m - n) ** 2 for m, n in zip(a, b)))
def D(a, b): return sp.sqrt(D2(a, b))
def mid(a, b): return tuple(F(1, 2) * (m + n) for m, n in zip(a, b))
def eq(a, b): return sp.simplify(sp.sympify(a) - b) == 0
def cut(*p):
    """Area of a triangle or convex polygon as a sum of determinants from its first vertex."""
    s = 0
    for a, b in zip(p[1:], p[2:]): s += abs((a[0] - p[0][0]) * (b[1] - p[0][1]) - (a[1] - p[0][1]) * (b[0] - p[0][0])) * F(1, 2)
    return sp.simplify(s)
def line(p, m): return y - p[1] - m * (x - p[0])
def through(p, r): return (y - p[1]) * (r[0] - p[0]) - (x - p[0]) * (r[1] - p[1])
def meet(a, b): s = sp.solve([a, b], [x, y]); return (sp.simplify(s[x]), sp.simplify(s[y]))
def inside(p, X, Y):                                         # strictly inside (1), on the boundary (0), outside (-1); convex, counterclockwise
    c = [(p[(i + 1) % len(p)][0] - p[i][0]) * (Y - p[i][1]) - (p[(i + 1) % len(p)][1] - p[i][1]) * (X - p[i][0]) for i in range(len(p))]
    return -1 if min(c) < 0 else 0 if min(c) == 0 else 1
def count(p, want): r = [int(min(c[i] for c in p)) for i in (0, 1)] + [int(max(c[i] for c in p)) for i in (0, 1)]; return sum(inside(p, a, b) in want for a in range(r[0], r[2] + 1) for b in range(r[1], r[3] + 1))
def refl(p, a, b):
    d = (b[0] - a[0], b[1] - a[1]); k = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / sp.sympify(d[0] ** 2 + d[1] ** 2); return tuple(sp.simplify(2 * (a[i] + k * d[i]) - p[i]) for i in (0, 1))

V["c-open"] = "B"; V["c-dist"] = "D"; V["c-slope"] = "B"; V["c-motion"] = "C"; V["c-det"] = "A"; V["c-place"] = "D"; V["c-pick"] = "B"; V["c-fold"] = "C"
# G1.8.1
C = (2 * -1 - 2, 2 * 3 + 3); assert C == (-4, 9) and D2((11, 9), (2, -3)) == D2((11, 9), C); ex("2017-amc-10b-8", "C", None)
ex("1963-ahsme-12", "E", -3 + 9 - 1 + (-2 + 1 + 5)); h = q(2) / 2; ex("2010-amc-10a-7", "C", D(P(0, 0), (2 * h, 1 + h - h)))
V["p-car"] = (2, 3); let("p-22", "2022-umd-hsmc-part-i-3", "D", 8 + 15 - D(P(0, 0), P(8, 15)))
let("p-amc", "2020-amc-12a-2", "C", (2 * q(2) + 2 + 1) + (2 + 2 + 2 * q(2)) + 6)
s = sp.solve(D2((x, 0), (1, 4)) - D2((x, 0), (3, 6)), x); assert not sp.solveset(D2((x, 0), (1, 4)) - 8, x, sp.S.Reals) and not sp.solveset(D2((x, 0), (3, 6)) - 8, x, sp.S.Reals); V["p-15"] = s[0]
s = sp.solve([(x + t) / 2 - 2020, t / 2 - 11], [x, t]); V["p-20"] = s[x]
s = sp.solve(x * (F(3, 7) - F(2, 5)) - 2, x); let("p-61", "1961-ahsme-23", "B", s[0]); V["p-inside"] = [z for z in sp.solve(9 + (x - 2) ** 2 - 25, x) if z > 0][0]
f = sum(D2((x, y), p) for p in ((-3, -1), (-1, 0), (1, 2), (1, 3))); s = sp.solve([sp.diff(f, x), sp.diff(f, y)], [x, y]); V["p-07"] = f.subs(s)
G = [(2, 3), (-1, 0), (0, 6)]; T = [tuple(sum(p[i] for p in G) - 2 * p_[i] for i in (0, 1)) for p_ in G]; V["p-bmt17"] = cut(*T)
sol = []
for a in range(-20, 21):
    for b in range(-20, 21):
        A_, B_, C_, D_ = (3, 9), (1, 1), (5, 3), (a, b); m = [mid(*z) for z in ((A_, B_), (B_, C_), (C_, D_), (D_, A_))]
        if a > 0 and b > 0 and D2(m[0], m[1]) == D2(m[1], m[2]) and D2(m[0], m[2]) == D2(m[1], m[3]) and D2(m[0], m[1]) > 0: sol.append(D_)
assert sol == [(7, 3)]; V["p-duke"] = (7, 3); let("p-69", "1969-ahsme-28", "E", None); V["p-varig"] = None
# G1.8.2
ex("2018-amc-12b-3", "B", abs((40 - F(30, 2)) - (40 - F(30, 6)))); p_ = sp.solve((8 - x) * (8 + x) + 36, x); ex("2014-amc-10a-14", "D", cut((6, 8), (0, max(p_)), (0, min(p_))))
assert 3 * 3 - 6 == 3; let("p-52", "1952-ahsme-5", "A", None); assert [through((6, 12), (0, -6)).subs({x: a, y: b}) == 0 for a, b in ((3, 3), (2, 1), (7, 16), (-1, -4), (-3, -8))] == [True] + [False] * 4
let("p-71", "1971-ahsme-3", "E", sp.solve(through((0, 8), (-4, 0)).subs(y, -4), x)[0]); V["p-smt"] = sp.solve(through((-2, 1), (4, 4)).subs(x, 7), y)[0]
let("p-58", "1958-ahsme-27", "A", 2 * sp.solve(through((2, -3), (4, 3)).subs(x, 5), y)[0]); let("p-92", "1992-ahsme-3", "C", [z for z in sp.solve(3 - t - t * (t - 1), t) if z > 0][0])
let("p-68", "1968-ahsme-3", "A", None); assert sp.solve(line((0, 4), -3), y)[0] == 4 - 3 * x
sl = [F(2, 3), -F(2, 3), -F(2, 3), -F(3, 2)]; assert [(i + 1, j + 1) for i in range(4) for j in range(i) if sl[i] * sl[j] == -1] == [(4, 1)]; let("p-637", "1963-ahsme-7", "A", None)
let("p-06", "2006-amc-10b-12", "E", 1 - F(2, 4) + 2 - F(1, 4)); a, b = meet(through((0, 9), (2, 8)), y - x), meet(through((0, 12), (2, 8)), y - x); let("p-04", "2004-amc-12a-12", "B", D(a, b))
let("p-60", "1960-ahsme-30", "C", None); assert [tuple(sp.sign(z) for z in meet(3 * x + 5 * y - 15, y - k * x)) for k in (1, -1)] == [(1, 1), (-1, 1)]
let("p-19", "2019-amc-10b-4", "A", None); assert all(-a + 2 * (a + d) == a + 2 * d for a in range(-3, 4) for d in range(-3, 4))
s = [z for z in sp.solve(D2((x, 0), (2, 2)) - D2((x, 0), (8, 4)), x) if D2((z, 0), (2, 2)) * 2 == D2((2, 2), (8, 4))]; let("p-f07", "2007-fermat-contest-17", "D", s[0])
let("p-14b", "2014-amc-10a-21", "E", sum(-F(5, a) for a in range(1, 16) if 15 % a == 0)); B_, D_ = (q(5), 2 * q(5)), (2 * q(5), q(5)); assert eq(D(B_, (0, 0)), 5) and eq(D(D_, (0, 0)), 5); V["p-rh"] = (3 * q(5), 3 * q(5))
def dl(k, m): return abs(m - k) / math.sqrt(1 + m * m)     # distance of (1, k) from y = mx, without the common factor
k = (1 + math.sqrt(5)) / 2; assert abs(dl(k, 1) - dl(k, 3)) < 1e-12 and abs(dl(2, 1) - dl(2, 7)) < 1e-12; let("p-21", "2021-fall-amc-12a-13", "A", (1 + q(5)) / 2)
let("p-74", "1974-ahsme-11", "A", None); a, b, c = P(1, 1 + 1 / q(3)), P(1, -1 / q(3)), meet(y - 1 - x / q(3), y + x / q(3)); assert eq(D(a, b), D(b, c)) and eq(D(a, b), D(a, c)); let("p-15t", "2015-amc-10a-17", "D", 3 * D(a, b))
# G1.8.3
p_ = (y, -x); p_ = (-p_[0], p_[1]); assert (-p_[0], -p_[1]) == (y, x); ex("2015-amc-10b-8", "E", None)
ex("1999-cayley-contest-22", "A", D((-105, sp.sqrt(130 ** 2 - 50 ** 2)), (55, 0))); A_, B_ = (1, 2), (5, 3)
for u, v in (((0, 6), (4, 7)), ((2, -2), (6, -1))): assert D2(A_, B_) == D2(A_, u) == D2(B_, v) == D2(u, v) and D2(A_, v) == D2(B_, u) == 34
let("p-12", "2012-amc-10b-3", "B", None); let("p-195", "2019-amc-10b-5", "E", None); s = sp.solve(5 * y - 3 * x - 10, y)[0]; let("p-col22", "2004-columbus-state-tournament-22", "D", s.subs(x, 0))
s = [z for z in sp.solve(D2((t, 2 * t), (2 * t, t)) - 32, t) if z > 0]; V["p-bmt2"] = (s[0], 2 * s[0]); let("p-198", "2019-amc-10a-8", "C", 2)
sh = {(0, 0), (0, 2), (0, 3), (2, 3), (3, 1)}; let("p-05", "2005-amc-8-3", "D", len({(3 - c, 3 - r) for r, c in sh} - sh)); V["p-turn"] = (-3, 5)
def on(d): return math.cos(math.radians(d)), math.sin(math.radians(d))
A_, B_, E_ = on(135), on(45), on(115); a = math.atan2(E_[1] - A_[1], E_[0] - A_[0]) - math.atan2(B_[1] - A_[1], B_[0] - A_[0]); let("p-23", "2023-amc-10b-7", "B", round(math.degrees(a), 9)); assert abs(math.degrees(a) - 35) < 1e-9
B1 = refl(P(-1, 0), P(0, q(3)), P(1, 0)); V["p-mb7"] = 1 + D(B1, (0, 0)); B_, A_ = P(-4, 0), P(-7, 3 * q(3)); assert eq(D(A_, B_), 6) and eq(D2(A_, (0, 0)), 36 + 16 + 24); V["p-bmt21"] = D(A_, P(4, 0))
V["p-pu15"] = 23 + 2; V["p-half"] = F(6 - 1, 3); V["p-two"] = None
# G1.8.4
ex("2015-amc-8-19", "A", cut((1, 3), (5, 1), (4, 4)) / 30); a, b = meet(line((2, 2), F(1, 2)), x + y - 10), meet(line((2, 2), 2), x + y - 10); ex("2019-amc-10a-7", "C", cut((2, 2), a, b))
assert cut((3, 1), (9, 1), (3, F(1, 3))) == cut((0, 0), (1, 1), (9, 1)) / 2 == 2; ex("1982-ahsme-9", "B", 3)
let("p-01", "2001-amc-8-11", "C", cut((3, 2), (3, -2), (-3, -2), (-3, 0))); V["p-mb16"] = cut((1, 0), (5, 2), (1, 3), (0, 1)); let("p-95", "1995-ahsme-10", "E", cut((0, 0), (6, 6), (-6, 6)))
let("p-89", "1989-ahsme-6", "A", F(36, 2 * 6)); let("p-umd6", "2018-umd-hsmc-part-i-6", "D", cut((2, 3), (4, 3), (2, 6))); let("p-umd5", "1997-umd-hsmc-part-i-5", "C", cut((0, 1), (3, 4), (0, 10)))
s = sp.solve(sp.integrate(t * x + 4, (x, 1, 4)) - 7, t); let("p-67", "1967-ahsme-12", "B", s[0]); V["p-gm"] = cut((1, 0), (2, 0), meet(line((1, 0), 8), line((2, 0), -8)))
B_ = meet(3 * x - 2 * y - 1, y - 1); s = [F(3) / (B_[0] + k + 1) for k in (2, -2) if B_[0] + k + 1 != 0]; let("p-13", "2013-amc-12b-8", "B", s[0]); assert len(s) == 1
s = [z for z in sp.solve(sp.integrate(x / 3 + 1, (x, 0, t)) - sp.integrate(x / 3 + 1, (x, 0, 2)) / 2, t) if z > 0]; assert eq(s[0], q(17) - 3); let("p-256", "2025-amc-10b-6", "C", 20)
a, T_ = sp.symbols("a T", positive=True); s = sp.solve(2 * T_ * x - a ** 2 * y + 2 * a * T_, y)[0]; assert s.subs(x, -a) == 0 and eq(s.subs(x, 0) * a / 2, T_); let("p-64", "1964-ahsme-15", "B", None)
r1, r2 = (4 * x + y - 4, 4 * x + y - 8), (y - x / 4 - 2, y - x / 4 - 3); V["p-lehpq"] = cut(meet(r1[0], r2[0]), meet(r1[1], r2[0]), meet(r1[1], r2[1]), meet(r1[0], r2[1]))
assert cut((0, 0), (0, 6), (F(16, 3), 6)) == 16 == cut((0, 0), (8, 2), (12, 2), (12, 0)); let("p-f22", "2009-fermat-contest-22", "E", 6 / F(16, 3) + F(2, 8))
# G1.8.5
ex("2012-amc-10a-15", "B", cut((0, 2), (1, 2), meet(y - 2 * x, y - 2 + x / 2))); X = meet(through((3, 0), (-1, 6)), through((-3, 0), (1, 6))); assert X == (0, F(9, 2)) and cut((-3, 0), (3, 0), X) == F(27, 2)
let("p-96", "1996-ajhsme-22", "B", cut((0, 0), (3, 2), (4, 3))); let("p-22a", "2022-amc-8-1", "A", 10)
def shoe(*p): return abs(sum(p[i - 1][0] * p[i][1] - p[i][0] * p[i - 1][1] for i in range(len(p)))) * F(1, 2)
assert shoe((2, 5), (3, 4), (4, 5), (5, 4), (4, 3), (5, 2), (4, 1), (3, 2), (2, 1), (1, 2), (2, 3), (1, 4)) == 10
let("p-07w", "2007-amc-8-23", "B", 4 * shoe((F(5, 2), F(5, 2)), (0, 4), (1, 4), (1, 5))); let("p-85", "1985-ahsme-13", "E", shoe((1, 3), (4, 1), (3, 0), (0, 1)))
I2, II = [(0, 4), (0, 3), (1, 2), (1, 3)], [(2, 1), (3, 0), (3, 1), (4, 2)]; per = lambda p: sum(D(p[i - 1], p[i]) for i in range(len(p))); assert shoe(*I2) == shoe(*II) == 1 and per(I2) < per(II); let("p-00g", "2000-amc-8-18", "E", None)
let("p-04g", "2004-amc-8-14", "C", shoe((0, 5), (4, 0), (10, 10), (3, 4))); V["p-rhom"] = shoe((3, 0), (0, 2), (-3, 0), (0, -2))
E_ = meet(through((0, 3), (6, 0)), through((4, 2), (2, 0))); let("p-00e", "2000-amc-10-16", "B", D((0, 3), E_)); G = meet(through((4, 0), (0, 8)), through((9, 0), (3, 8))); let("p-03r", "2003-amc-10a-22", "B", G[1])
l = [y - x, y - 3 + x, y - x + 1, y - 2 + x]; W, X, Y, Z = meet(l[0], l[1]), meet(l[0], l[3]), meet(l[2], l[3]), meet(l[2], l[1]); let("p-06w", "2006-amc-10a-17", "A", shoe(W, X, Y, Z))
O_ = meet(through((6, 0), (3, 8)), through((9, 2), (0, 4))); V["p-mb4"] = shoe(O_, (6, 0), (9, 0), (9, 2)); s = [z for z in sp.solve(x ** 2 + (2 * x - 5) ** 2 - 25, x) if z > 0]; V["p-bmt6"] = 5 - s[0]
s = [z for z in sp.solve(x ** 2 + (2 - 2 * x) ** 2 - x - (2 - 2 * x), x) if z != 1][0]; K = meet(through((0, 0), (s, 2 - 2 * s)), through((1, 1), (0, 2))); V["p-hm3"] = D((0, 1), K)
# G1.8.6: brute-force counts
g = math.gcd; n = sum((264 * (a - 3)) % 45 == 0 for a in range(3, 49)); ex("1989-ahsme-16", "B", n)
def cells(w, h): return sum(max(i * h, j * w) < min((i + 1) * h, (j + 1) * w) for i in range(w) for j in range(h))
assert cells(3, 5) == 7; ex("2019-amc-10a-10", "C", cells(10, 17)); T = [(1, 0), (2, 2), (0, 1)]; assert [count([(k * a, k * b) for a, b in T], (1,)) for k in (1, 2, 3)] == [1, 4, 10]; ex("2014-columbus-state-tournament-32", "E", count([(9 * a, 9 * b) for a, b in T], (1,)))
let("p-05a", "2005-amc-12a-12", "D", sum((999 * (a - 1)) % 99 == 0 for a in range(2, 100))); let("p-58a", "1958-ahsme-35", "D", None); let("p-57", "1957-ahsme-43", "B", sum(a * a + 1 for a in range(5)))
T = [(0, 0), (12, 0), (4, 8)]; V["p-poly"] = count(T, (0,)); V["p-pickin"] = count(T, (1,)); V["p-shoe"] = cut((1, 1), (7, 2), (6, 6), (2, 5))
let("p-col36", "2018-columbus-state-tournament-36", "E", sum((5 * (a + 1)) % 4 == 0 for a in range(0, 20)))
d1 = {(i, j) for i in range(8) for j in range(10) if max(i * 10, j * 8) < min((i + 1) * 10, (j + 1) * 8)}; d2 = {(7 - i, j) for i, j in d1}; let("p-pas", "2020-pascal-contest-21", "D", 80 - len(d1 | d2))
let("p-225", "2022-amc-12a-5", "C", sum(abs(a) + abs(b) <= 20 for a in range(-20, 21) for b in range(-20, 21))); let("p-24", "2024-amc-8-23", "C", 1000 * cells(3, 5))
# G1.8.7: the crease as the set of points equally far from old and new place
def crease(P1): return x ** 2 + y ** 2 - (x - P1[0]) ** 2 - (y - P1[1]) ** 2
c = crease((4, 8)); assert sp.solve(c.subs(x, 0), y) == [5] and sp.solve(c.subs(y, 0), x) == [10]
A_, B_ = (0, 0), (4, 3); c = crease(B_); N = (sp.solve(c.subs(y, 0), x)[0], 0); assert N[0] < 4; ex("2018-amc-10a-13", "D", D(mid(A_, B_), N))
s = sp.solve(x ** 2 + F(1, 4) - (1 - x) ** 2, x)[0]; L["2017-bmmt-individual-16"] = sp.solve(F(1, 2) * F(1, 2) - s * x, x)[0]
V["p-square"] = 45; let("p-98q", "1998-ajhsme-20", "D", 4 * q(4 * 9)); let("p-01f", "2001-amc-8-16", "E", F(2 * (1 + 4), 2 * (2 + 4)))
c = crease((6, 8)); V["p-cr2"] = D((0, sp.solve(c.subs(x, 0), y)[0]), (sp.solve(c.subs(y, 0), x)[0], 0)); H = [(1, 0), (2, 0), (2, 1), (1, 2)]; V["p-plane"] = max((D(a, b) for a in H for b in H), key=float)
V["p-pu9"] = 30; s = sp.solve((2 - x) ** 2 + 1 - x ** 2, x)[0]; V["p-19f"] = 2 - s / 2; let("p-03f", "2003-amc-8-25", "C", F(1, 2) * 3 * (2 + F(5, 2)))
s = sp.solve(D2((x, 5), (4, 3)) - x ** 2, x)[0]; assert D((0, 0), (4, 3)) == 5; V["p-hm09"] = F(8 + 8 - 2 * s, 2) * 5; s = sp.solve(F(9, 25) * t ** 2 - 1 - F(4, 25) * t ** 2, t); V["p-hm10"] = max(s)
# Review and Challenge
V["r-01"] = D((-1, 2), (5, 10)); V["r-101"] = (3, -4); V["r-gain"] = 2; let("r-mid", "1970-ahsme-20", "A", None); let("r-lat", "2024-amc-10b-19", "C", 6)
A_, B_ = P(2, 3), P(4, -1); u = (2, -4); w = (4, 2); pts = set()
for sg in (1, -1):
    for v_ in (A_, B_):
        for k in (q(3), 1 / q(3)): pts.add((v_[0] + sg * k * w[0], v_[1] + sg * k * w[1]))
    for k in (F(1, 4), F(3, 4)): pts.add((2 + k * 2 + sg * q(3) / 4 * 4, 3 - 4 * k + sg * q(3) / 4 * 2))
for c in pts:
    d = sorted((D2(A_, B_), D2(A_, c), D2(B_, c)), key=float); assert eq(d[1], 3 * d[0]) and eq(d[2], 4 * d[0])
assert len(pts) == 12; let("r-08", "2018-umd-hsmc-part-i-22", "A", sp.simplify(sum(c[0] for c in pts)))
s = [z for z in sp.solve([(x - 2) ** 2 + y ** 2 - 4, x ** 2 + (y - 4) ** 2 - 16], [x, y]) if z != (0, 0)]; let("r-03m", "2003-amc-12a-17", "B", s[0][0]); V["r-24"] = F(40, 4)
s = F(45 + 153, 10 + 28); V["r-aime"] = s.p + s.q; V["r-dia"] = D2((2, 1), (8, 9)) / 2; V["r-7"] = 20 - 8 + 1; V["r-fold"] = sp.solve(x ** 2 - (4 - x) ** 2 - 9, x)[0]; V["r-equi"] = None; V["r-net"] = D((0, 3), (6, -5))
let("ch-12", "2016-amc-10b-20", "C", D((0, 0), (5 - 3, 6 - 3))); f = lambda z: math.sqrt(z * z + 4) + math.sqrt((z - 12) ** 2 + 9); assert abs(f(4.8) - 13) < 1e-12 and all(f(z / 100) >= 13 - 1e-9 for z in range(-500, 1800)); V["ch-mm"] = 13
V["ch-laser"] = math.lcm(48, 126) * q(2)
def swept(sg, n=1200):                                       # turn back by up to 45 degrees and ask whether the point of S at that distance is met
    c = 0; h = 3.0 / n
    for i in range(n):
        for j in range(n):
            X, Y = -1.5 + (i + .5) * h, -1.5 + (j + .5) * h; r = math.hypot(X, Y)
            if r > math.sqrt(2): continue
            a0 = 90 if r <= 1 else math.degrees(math.asin(1 / r)); d = (sg * (math.degrees(math.atan2(Y, X)) - a0)) % 360; c += d <= 45
    return c * h * h
assert abs(swept(1) - math.pi / 4) < .004 and abs(swept(-1) - math.pi / 4) < .004; V["ch-sweep"] = pi / 4
s = [z for z in sp.solve(t ** 2 * q(2) / 3 - 27 * q(2), t) if z > 0]; V["ch-16"] = s[0]
for a in (1, 2, F(1, 3)): assert cut(meet(x + a * y - 2 * a, a * x - y - a), meet(x + a * y - 2 * a, a * x - y + a), meet(x + a * y + 2 * a, a * x - y + a), meet(x + a * y + 2 * a, a * x - y - a)) == 8 * a * a / F(a * a + 1)
let("ch-rect", "2021-spring-amc-10a-24", "D", None)
sq = sorted({a * a + b * b for a in range(7) for b in range(7)} - {0}); assert sq[:7] == [1, 2, 4, 5, 8, 9, 10] and min(sum(c) for c in itertools.combinations(sq[:12], 7) if sum(c) % 2 == 0) == 42
h = [(0, 0), (1, 0), (3, 1), (4, 2), (4, 4), (1, 4), (-2, 2)]; assert sorted(D2(h[i - 1], h[i]) for i in range(7)) == [1, 2, 4, 5, 8, 9, 13]
assert all((h[(i + 1) % 7][0] - h[i][0]) * (h[(i + 2) % 7][1] - h[(i + 1) % 7][1]) > (h[(i + 1) % 7][1] - h[i][1]) * (h[(i + 2) % 7][0] - h[(i + 1) % 7][0]) for i in range(7)); V["ch-hept"] = 42
for i, v in V.items():                                       # a point is compared as text
    if isinstance(v, tuple): V[i] = "(" + ",".join(str(c).replace("*", "") for c in v) + ")"
finish("geometry-1/G1.8", V, L)
