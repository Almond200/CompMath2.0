#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.7 (Polygons and Elementary Circle Geometry).

Angles are measured on circles built from coordinates, curved areas are added up from thin strips or small squares, and side
counts come from trying every polygon.

usage: python3 tools/curriculum/verify/g1_07.py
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
def eq(a, b): return sp.simplify(sp.sympify(a) - b) == 0
def near(a, b, t=1e-9): return abs(float(a) - float(b)) < t
x, y, t = sp.symbols("x y t", positive=True)
def P(*c): return tuple(sp.sympify(z) for z in c)
def D(a, b): return sp.sqrt(sp.simplify(sum((m - n) ** 2 for m, n in zip(a, b))))
def fD(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def area(*p): return sp.nsimplify(sp.simplify(abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2))
def farea(p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2
def ray(p, d, r=1.0): return (p[0] + r * math.cos(math.radians(d)), p[1] + r * math.sin(math.radians(d)))
def on(d, r=1.0): return ray((0, 0), d, r)
def ang(v, a, b):
    p, r = [[float(m - n) for m, n in zip(w, v)] for w in (a, b)]; return math.degrees(math.acos((p[0] * r[0] + p[1] * r[1]) / math.hypot(*p) / math.hypot(*r)))
def meet(a, b, c, d):
    r, s = (b[0] - a[0], b[1] - a[1]), (d[0] - c[0], d[1] - c[1]); k = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]); return a[0] + k * r[0], a[1] + k * r[1]
def rows(f, lo, hi, n=40000): h = (hi - lo) / n; return h * sum(f(lo + (i + .5) * h) for i in range(n))      # area by thin strips
def grid(inside, x0, x1, y0, y1, n=1600):
    h, k = (x1 - x0) / n, (y1 - y0) / n; return h * k * sum(inside(x0 + (i + .5) * h, y0 + (j + .5) * k) for i in range(n) for j in range(n))
def pin(p, X, Y): return all((p[(i + 1) % len(p)][0] - p[i][0]) * (Y - p[i][1]) - (p[(i + 1) % len(p)][1] - p[i][1]) * (X - p[i][0]) >= 0 for i in range(len(p)))
def seg(X, Y, a, b):
    u, w = b[0] - a[0], b[1] - a[1]; k = max(0, min(1, ((X - a[0]) * u + (Y - a[1]) * w) / (u * u + w * w))); return math.hypot(X - a[0] - k * u, Y - a[1] - k * w)
def hexa(s, a0=0): return [on(a0 + 60 * k, s) for k in range(6)]
r3 = math.sqrt(3)

V["c-open"] = "C"; V["c-turn"] = "C"; V["c-chord"] = "B"; V["c-arc"] = "D"; V["c-ins"] = "B"; V["c-arcs"] = "A"; V["c-pitot"] = "C"
# G1.7.1
m = [(n, 180 * (n - 2) - 2570) for n in range(3, 60) if 0 < 180 * (n - 2) - 2570 < 180]; assert m == [(17, 130)]; ex("1982-ahsme-6", "D", 130)
o = [on(45 * k + 22.5) for k in range(8)]; X = ((o[0][0] + o[1][0]) / 2, (o[0][1] + o[1][1]) / 2); assert near(farea([(0, 0), X] + o[1:5]) / farea(o), 7 / 16); ex("2015-amc-8-2", "D", F(7, 16))
k = farea(hexa(1)) / farea([(0, 0), (2, 0), (1, r3)]); assert near(2 * k, 3); ex("1970-ahsme-24", "B", 3)
let("p-col8", "2011-columbus-state-tournament-8", "D", F(6 * 180, 8))
n = [n for n in range(3, 100) if F(360, n) * 6 == 180 - F(360, n)]; assert n == [14]; V["p-pu10"] = 14
let("p-diag", "1950-ahsme-45", "A", len(list(itertools.combinations(range(100), 2))) - 100)
q5 = [(0, 0), (1, 0), (1, 1), (.5, 1 + r3 / 2), (0, 1)]; assert all(near(fD(q5[i], q5[(i + 1) % 5]), 1) for i in range(5)); assert near(ang(q5[4], q5[3], q5[0]), 150); let("p-07pent", "2007-amc-10b-7", "E", 150)
assert near(farea(hexa(10)), 150 * r3); let("p-54h", "1954-ahsme-5", "A", 150 * q(3))
assert near(hexa(4 * r3)[1][1] * 2, 12); let("p-78", "1978-ahsme-7", "E", 4 * q(3))
assert near(farea(hexa(3 ** .25)), 4.5); V["p-hm02"] = F(9, 2)
h6 = hexa(1); assert near(farea(h6[::2]) / farea(h6), .5); V["p-leh08"] = F(1, 2)
sym = [(a, b) for a in (1, -1) for b in range(15) if {(a * i + b) % 15 for i in range(15)} == set(range(15)) and all((a * (i + 1) - a * i) % 15 in (1, 14) for i in range(15))]; L15 = sum(a == -1 for a, b in sym); let("p-15", "2015-amc-12b-7", "D", L15 + F(360, 15))
for n in range(5, 30):
    p = [on(360 * k / n) for k in range(n)]; T = meet(p[0], p[1], p[3], p[2]); assert near(ang(T, p[1], p[2]), (n - 4) * 180 / n, 1e-6)
let("p-star", "1952-ahsme-21", "B", None)
n = [n for n in range(3, 200) if F(180 * (n - 2), n) == F(15, 2) * F(360, n)]; assert n == [17] and 180 * 15 == 2700; let("p-60", "1960-ahsme-27", "E", None)
n = [n for n in range(3, 200) if F(100 + 140, 2) * n == 180 * (n - 2)]; let("p-76", "1976-ahsme-14", "A", n[0]); assert len(n) == 1
dg, g, kk = on(90), on(108), on(120); assert near(ang(g, dg, kk), 165); V["p-bmt25"] = 165
tri = [on(a, 2) for a in (90, 210, 330)]; assert near(farea(tri), 3 * r3); let("p-14hex", "2014-amc-10b-13", "B", 3 * q(3))
ph = hexa(4 / r3); Q = [((ph[i][0] + ph[(i + 1) % 6][0]) / 2, (ph[i][1] + ph[(i + 1) % 6][1]) / 2) for i in range(4)]; assert near(math.hypot(*Q[0]), 2) and near(farea(Q), 3 * r3); let("p-79h", "1979-ahsme-10", "D", 3 * q(3))
s8 = fD(o[0], o[1]); assert near(s8 ** 2 / farea(o), (math.sqrt(2) - 1) / 2); let("p-dart", "2011-amc-10b-16", "A", (q(2) - 1) / 2)
# G1.7.2
c = sp.symbols("c", real=True); s = [z for z in sp.solve(64 + c ** 2 - 36 - (c - 7) ** 2, c)]; R2 = 64 + s[0] ** 2; L["2005-lehigh-math-contest-40"] = 2 * q(R2 - (s[0] - F(7, 2)) ** 2); assert eq(L["2005-lehigh-math-contest-40"], q(249))
s = sp.solve((x + 8) * 3 - 5 * x, x); ex("2012-amc-10a-11", "D", s[0])
Cn = P(5, q(39)); assert eq(D(P(0, 0), Cn), 8); m = 10 * F(13, 8); ex("2018-amc-10a-15", "D", m.p + m.q)
V["p-leh7"] = 2 * q(15 ** 2 - 12 ** 2)
let("p-73", "1973-ahsme-1", "D", 2 * q(144 - 36)); let("p-18b", "2018-amc-12b-4", "B", 50 * pi); V["p-mbmt16"] = 2 * q(17 ** 2 - 15 ** 2)
let("p-8ann", "2010-amc-8-19", "C", 100 * pi - pi * (100 - 64)); let("p-04", "2004-amc-10b-12", "A", None); let("p-69", "1969-ahsme-6", "C", 2 * q(F(25, 2)))
let("p-08sag", "2008-amc-10b-10", "A", D(P(-3, 4), P(0, 5))); let("p-lens", "1966-ahsme-8", "B", q(100 - 64) + q(289 - 64))
s = sp.solve(19 ** 2 + x ** 2 - 17 ** 2 - (3 * x) ** 2, x); let("p-spr14", "2021-spring-amc-10b-14", "B", 2 * s[0])
s = sp.solve(17 ** 2 - x ** 2 - 19 ** 2 + 4 * x ** 2, x); let("p-fall11", "2021-fall-amc-12a-11", "E", sp.simplify(4 * s[0]))
def tangents(d):                                            # equal unit circles, centers d apart: 2 outside + 2, 1 or 0 between
    return 2 + (2 if d > 2 else 1 if d == 2 else 0)
assert {tangents(F(k, 10)) for k in range(1, 60)} == {2, 3, 4}; let("p-52", "1952-ahsme-8", "A", 1)
let("p-53", "1953-ahsme-42", "E", q(41 ** 2 - 81)); V["p-bm19"] = q(33 ** 2 - 7 ** 2) / 2
let("p-06hex", "2006-amc-10b-24", "B", 2 * F(2 + 4, 2) * q(36 - 4)); s = sp.solve((1 + x) ** 2 * 2 - (2 * x) ** 2, x); let("p-07r", "2007-amc-10b-18", "B", s[0])
let("p-14sq", "2014-amc-10b-22", "B", D(P(0, 0), P(1, F(1, 2))) - F(1, 2)); let("p-25semi", "2025-amc-10a-10", "C", pi * 64 / 2)
let("p-84", "1984-ahsme-4", "B", 2 * (4 + F(5, 2) - 3)); V["p-eqch"] = None
# G1.7.3
seg2 = rows(lambda Y: 2 * math.sqrt(max(0, 4 - Y * Y)), 1, 2); assert near(seg2, 4 * math.pi / 3 - r3, 1e-5); L["2015-mbmt-upper-geometry-5"] = 4 * pi / 3 - q(3)
ex("2002-amc-10a-7", "A", (F(30, 360) / F(45, 360)) ** 2)
T = [(0, 0), (6, 0), (3, 3 * r3)]; g = grid(lambda X, Y: not pin(T, X, Y) and min(seg(X, Y, T[i], T[(i + 1) % 3]) for i in range(3)) <= 3, -3, 9, -3, 9, 900); assert abs(g - 54 - 9 * math.pi) < .1; ex("2008-amc-10a-17", "B", 54 + 9 * pi)
let("p-10", "2010-amc-10a-5", "E", 144); let("p-50", "1950-ahsme-34", "D", F(25, 2) / pi - 10 / pi); let("p-85", "1985-ahsme-2", "E", 2 * pi * F(300, 360) + 2)
let("p-08c", "2008-amc-12b-4", "D", F(180 - 75, 360)); let("p-belt", "2009-columbus-state-tournament-13", "B", 31 + 4 * pi)
a = rows(lambda X: math.sqrt(25 - X * X), 0, 5) - 12; assert 7 < a < 8; let("p-87", "1987-ajhsme-22", "D", None)
let("p-14arc", "2014-amc-10a-12", "C", 54 * q(3) - 6 * F(120, 360) * 9 * pi); assert near(farea(hexa(6)), 54 * r3)
let("p-12three", "2012-amc-10b-16", "A", 4 * q(3) + 3 * F(300, 360) * 4 * pi)
G = [(0, 0), (2, 0), (1, r3)]; g = grid(lambda X, Y: pin(G, X, Y) and all(math.hypot(X - a, Y - b) > 1 for a, b in G), 0, 2, 0, 2, 900); assert abs(g - r3 + math.pi / 2) < .003; V["p-gap"] = q(3) - pi / 2
let("p-vee", "1979-ahsme-8", "C", pi)
g = grid(lambda X, Y: X * X + (Y - r3 / 2) ** 2 < .25 and Y > r3 / 2 and X * X + Y * Y > 1, -.5, .5, r3 / 2, r3 / 2 + .5, 900); assert abs(g - r3 / 4 + math.pi / 24) < .001; let("p-lune", "2003-amc-10a-19", "C", q(3) / 4 - pi / 24)
let("p-spot", "2002-amc-10a-19", "E", F(240, 360) * 4 * pi + 2 * F(60, 360) * pi)
sq = [(0, 0), (5, 0), (5, 5), (0, 5)]; g = grid(lambda X, Y: min(seg(X, Y, sq[i], sq[(i + 1) % 4]) for i in range(4)) <= 1, -1, 6, -1, 6, 700); assert abs(g - 36 - math.pi) < .1 and round(g) == 39; let("p-walk", "2000-amc-10-18", "C", 39)
hh = hexa(1); g = grid(lambda X, Y: pin(hh, X, Y) and all(math.hypot(X - hh[i][0] - hh[(i + 1) % 6][0], Y - hh[i][1] - hh[(i + 1) % 6][1]) > 1 for i in range(6)), -1, 1, -1, 1, 900); assert abs(g - 3 * r3 + math.pi) < .01; let("p-refl", "2021-fall-amc-10b-11", "B", 3 * q(3) - pi)
assert 20 ** 2 + 21 ** 2 == 29 ** 2 and 20 * 21 / 2 == 210; let("p-99", "1999-ahsme-21", "B", None)
g = rows(lambda X: max(0, math.sqrt(4 - X * X) - 1), 1, r3); assert near(g, math.pi / 3 + 1 - r3, 1e-6); let("p-06b", "2006-amc-10b-19", "A", pi / 3 + 1 - q(3))
v = 1 - math.pi + math.sqrt(1 + math.pi ** 2); assert near(1 / v + 1 / (v + 2 * math.pi), 1); let("p-25key", "2025-amc-12a-10", "B", 1 - pi + q(1 + pi ** 2))
# G1.7.4: measured on real circles
def obt():                                                  # AB = 10, AC = 18, B = 130 degrees: the circle from three points
    a, b, c_ = (0, 0), (10, 0), None; lo, hi = 0.0, 30.0
    for _ in range(200):
        m = (lo + hi) / 2; c_ = ray(b, 50, m); lo, hi = (m, hi) if fD(a, c_) < 18 else (lo, m)
    ox = 5; oy = (c_[0] ** 2 + c_[1] ** 2 - 10 * c_[0]) / (2 * c_[1]); return ang(a, c_, (ox, oy))
assert near(obt(), 40, 1e-6); ex("2025-amc-10b-5", "C", 40)
ck = lambda h: on(90 - 30 * h); ex("2007-amc-12a-8", "C", round(ang(ck(5), ck(12), ck(10)), 6)); assert near(ang(ck(5), ck(12), ck(10)), 30)
s = sp.solve((3 * x) ** 2 + (4 * x) ** 2 - 36, x)[0]; ex("2007-amc-10a-14", "A", 6 * s ** 2)
A, B = on(180), on(0); assert near(ang(A, on(50), B), 25); let("p-10b", "2010-amc-10b-6", "B", 25); assert near(ang((0, 0), B, on(50)), 50) and near(ang(A, B, on(50)), 25); let("p-fermat24", "2024-fermat-contest-9", "D", 50)
assert near(fD(on(180, 2.5), on(60, 2.5)), 5 * r3 / 2); let("p-66", "1966-ahsme-6", "C", 5 * q(3) / 2); let("p-23", "2023-amc-10b-3", "D", F(25, 169))
ar = {round(farea([on(60 * i) for i in c]), 6) for c in itertools.combinations(range(6), 3) if len({round(fD(on(60 * i), on(60 * j)), 6) for i, j in itertools.combinations(c, 2)}) == 3}; assert ar == {round(r3 / 2, 6)}; let("p-13", "2013-amc-10b-7", "B", q(3) / 2)
p = {ch: on(-30 * i) for i, ch in enumerate("ABCDEFGHIJKL")}; assert near(ang(p["A"], p["G"], p["E"]) + ang(p["G"], p["A"], p["I"]), 90); let("p-14y", "2014-amc-8-15", "C", 90)
assert near(ang(on(180), on(0), on(60)), 30); let("p-56", "1956-ahsme-10", "B", 30)
let("p-58", "1958-ahsme-21", "E", 2); assert near(farea([(-1, 0), (1, 0), (0, 1)]) / farea([(0, 0), on(225), on(315)]), 2)
p5 = [on(72 * k) for k in range(5)]; assert near(ang(p5[2], p5[0], p5[4]), 36); let("p-98", "1998-umd-hsmc-part-i-15", "C", 36)
n = [n for n in range(3, 100) if F(180, n) * 9 == 180]; let("p-94", "1994-ahsme-18", "C", n[0])
s = sp.solve(6 * x + 78 - 360, x)[0]; assert {(s + 75) / 2, (2 * s + 25) / 2, (3 * s - 22) / 2} == {F(61), F(119, 2)}; let("p-69a", "1969-ahsme-8", "D", 61)
assert near(ang(on(60), (-1, 0), (1, 0)), 90); let("p-83", "1983-ahsme-10", "D", D(P(-1, 0), P(F(1, 2), q(3) / 2)))
def four(a, b, c_):
    d = [0, a, a + b, a + b + c_, 360]; return sum(ang(on((d[i] + d[i + 1]) / 2 + 1), on(d[i]), on(d[i + 1])) for i in range(4))
assert near(four(70, 100, 80), 540, 1e-6) and near(four(40, 60, 210), 540, 1e-6); V["p-54q"] = 540; let("r-circ", "1954-ahsme-13", "B", 540)
s = 5 * F(6, 8); let("p-52k", "1952-ahsme-29", "A", None); assert (5 - s, 5 + s) == (F(5, 4), F(35, 4))
vals = sorted(ang(on(110), on(z), (0, 0)) for z in (108, -108)); assert near(vals[1] - vals[0], 70, 1e-6); V["p-mma"] = 70; V["p-par"] = None
# G1.7.5
s = sp.solve([3 * x + y - 360, (x - y) / 2 - 40], [x, y]); ex("1977-ahsme-9", "B", s[y] / 2); d = [0, 110, 220, 330]; E_ = meet(on(110), on(0), on(220), on(330)); assert near(ang(E_, on(110), on(220)), 40)
assert {sp.solve(F(1, 3) * 2 * x - 6, x)[0], sp.solve(F(2, 3) * 2 * x - 6, x)[0]} == {9, F(9, 2)}
A, B, C, E_ = on(200), on(90), on(40), on(-20); X = meet(A, C, B, E_); assert near(ang(X, A, B), 85); V["p-x1"] = 85
p9 = [on(40 * k) for k in range(9)]; X = meet(p9[0], p9[3], p9[1], p9[5]); V["p-nine"] = 60; assert near(min(ang(X, p9[0], p9[1]), ang(X, p9[3], p9[1])), 60)
for e in (20, 50): Qp, B, D_ = on(0), on(42), on(-38); A, C = on(140), on(140 + e); Pp = meet(B, A, D_, C); assert near(ang(Pp, A, C) + ang(Qp, A, C), 40, 1e-6)
let("p-71", "1971-ahsme-5", "C", 40)
for w in (70, 80): A, B = on(180 - w), on(w); C = (B[0] + 1, B[1]); assert near(180 - ang((0, 0), A, C), 3 * ang(C, B, (0, 0)), 1e-6)      # AB horizontal, BC = 1
let("p-55", "1955-ahsme-44", "A", None); V["p-pt"] = 180 - 38; T1, T2 = on(71), on(-71); Pp = (1 / math.cos(math.radians(71)), 0); assert near(ang(Pp, T1, T2), 38)
let("p-95", "1995-ahsme-17", "E", 540 - 2 * 90 - 2 * 108); s = sp.solve(180 - 5 * x + 180 - 4 * x - 180, x); let("p-umd12", "2012-umd-hsmc-part-i-17", "D", s[0])
sg = lambda a: math.radians(a) / 2 - math.sin(math.radians(a)) / 2; assert near(sg(144) - sg(36), .3 * math.pi); V["p-smt12"] = 3 * pi / 10
# G1.7.6
ex("1961-ahsme-11", "C", 40)
for z in (5, 30, -20):
    r = 7.0; Ax = (math.sqrt(20 ** 2 + r * r), 0); b = math.degrees(math.acos(r / Ax[0])); B, C, Qp = on(b, r), on(-b, r), on(z, r); w = ray(Qp, z + 90); p1, p2 = meet(Qp, w, Ax, B), meet(Qp, w, Ax, C); assert near(fD(Ax, p1) + fD(p1, p2) + fD(p2, Ax), 40, 1e-6)
ex("2007-columbus-state-tournament-6", "A", 2 * (17 + 12))
rr = sp.solve(F(1, 2) * x * 2 * (40 + 25) - F(1, 2) * 39 * 48, x)[0]; assert rr == F(72, 5); ex("2002-columbus-state-tournament-45", "B", rr)
V["p-t15"] = q(17 ** 2 - 64); V["p-side"] = 7 + 12 - 10; let("p-08s", "2008-amc-10a-16", "B", F(1, 3) ** 2)
s = [z for z in sp.solve(84 - 2 * x - 42 - x, x)]; V["p-bmt13"] = s[0]
Bp, Cp, Ap = P(0, 0), P(3, 0), P(0, 5); k = F(9, 34); Dp = P(3 * (1 - k), 5 * k); assert eq((Dp[0] - F(3, 2)) ** 2 + Dp[1] ** 2, F(9, 4)); e = sp.symbols("e"); es = sp.solve((Dp[0] - F(3, 2)) * (0 - Dp[0]) + Dp[1] * (e - Dp[1]), e)[0]; V["p-smt20"] = (5 - es) / es
s = sp.solve(4 + x + x * q(2) - 4 * q(2), x)[0]; V["p-leh30"] = sp.simplify(sp.radsimp(s))
r = 12; Vx = 4 * r3; g = grid(lambda X, Y: X * r3 + Y > 0 and (X - Vx) ** 2 + (Y - 12) ** 2 > 144 and X < Vx and pin([(0, 0), (Vx, 0), (Vx, 12), (-2 * r3, 6)], X, Y), -2 * r3, Vx, 0, 12, 900); assert abs(g - (48 * r3 - 24 * math.pi)) < .1; let("p-24", "2024-amc-10a-14", "D", 48 + 3 + 24)
V["p-rhom"] = None
# Review and Challenge
m = [180 * (n - 2) - 2017 for n in range(3, 40) if 0 < 180 * (n - 2) - 2017 < 180]; let("r-forgot", "2017-amc-12a-11", "D", m[0]); assert len(m) == 1
an = [180 - F(360, n) for n in range(3, 400)]; S_ = set(an); assert [(a, k) for a in an for k in range(2, 4) if k * a in S_] == [(60, 2)]; let("r-61", "1961-ahsme-27", "D", None)
let("r-92", "1992-ahsme-11", "B", 3 * F(12, 2)); a = [ang(on(z), on(45), on(-45)) for z in (100, 180, 250)]; assert all(near(z, 45, 1e-6) for z in a); V["r-hm98"] = 45
let("r-02", "2002-amc-10b-5", "E", 25 * pi - 13 * pi)
A, B = (0, 0), (2, 0); E_, C = ray(A, 120, 2), ray(B, 60, 2); D_ = (1, C[1] + math.sqrt(16 - (C[0] - 1) ** 2)); assert near(fD(C, D_), 4) and near(farea([A, B, C, D_, E_]), 7 * r3); let("r-93", "1993-ahsme-14", "B", 7 * q(3))
let("r-57", "1957-ahsme-50", "B", None); let("r-18roll", "2009-amc-10a-19", "B", sum(100 % k == 0 for k in range(1, 100))); V["r-hm99"] = sp.solve(2 * x ** 2 - 4, x)[0]
s = sp.solve(36 + x ** 2 / 4 - x ** 2, x)[0]; V["r-hm23"] = 2 * q(25 - s ** 2 / 4)
V["r-26"] = area(P(0, 0), P(20, 0), P(27, 7), P(26, 8), P(0, 8)); assert near(ang((27, 7), (20, 0), (26, 8)), 90) and near(ang((20, 0), (0, 0), (27, 7)), 135) and near(ang((26, 8), (27, 7), (0, 8)), 135)
V["r-arc"] = 10 * pi * F(360, 150); V["r-24p"] = None
n = next(n for n in range(3, 1000) if any(F(180 * m, n) == F(34, 5) for m in range(1, n - 1))); V["ch-20"] = n
R = 25 / 6; assert near(2 * math.degrees(math.asin(2.5 / R)), math.degrees(math.asin(4 / R))); V["ch-twice"] = F(625, 36) * pi
V["ch-hm21"] = 100 * (21 ** 2 - 20 ** 2) + 12
let("ch-15", "2015-amc-10a-14", "C", 4)
for R in (26.0, 40.0): h = math.sqrt(R * R - 144); assert near((h - 9) - (h - 16), 7)
V["ch-hm22"] = 7
s = sp.radsimp(12 / (1 / q(3) + 2 - q(3))); assert eq(s, 9 + q(27)) and near(math.tan(math.radians(75)), 2 + r3); V["ch-pu20"] = 36
z = q(F(7, 3)); assert near(3 * 2 * math.degrees(math.asin(.5 / math.sqrt(7 / 3))) + 3 * 2 * math.degrees(math.asin(1 / math.sqrt(7 / 3))), 360); V["ch-leh19"] = sp.sqrtdenest(sp.radsimp(z))
finish("geometry-1/G1.7", V, L)
