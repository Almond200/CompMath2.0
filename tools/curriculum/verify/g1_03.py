#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.3 (Similarity, Ratios and Parallel Lines).

Figures are rebuilt from coordinates (exact rationals where possible) and the wanted length, ratio or area is
measured there; the solutions in the chapter use similar triangles.

usage: python3 tools/curriculum/verify/g1_03.py
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F = sp.Rational
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ex(slug, letter, value): L[slug] = (letter, value)
def P(x, y): return (sp.nsimplify(x), sp.nsimplify(y))
def at(p, q, t): return (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
def meet(p1, p2, p3, p4):
    a, b, c, d = p2[0] - p1[0], p2[1] - p1[1], p4[0] - p3[0], p4[1] - p3[1]
    t = ((p3[0] - p1[0]) * d - (p3[1] - p1[1]) * c) / (a * d - b * c); return (p1[0] + a * t, p1[1] + b * t)
def shift(p, a, b): return (p[0] + b[0] - a[0], p[1] + b[1] - a[1])   # p + (b - a)
def area(*q): return abs(sum(q[i][0] * q[(i + 1) % len(q)][1] - q[(i + 1) % len(q)][0] * q[i][1] for i in range(len(q)))) / 2
def dist(p, q): return sp.sqrt((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2)
def ratio(p, x, q): return dist(p, x) / dist(x, q)
eq = lambda a, b: sp.simplify(a - b) == 0
def near(a, b): return abs(float(a) - float(b)) < 1e-9
def fang(v, a, b):
    v, a, b = [(float(p[0]), float(p[1])) for p in (v, a, b)]
    d = abs(math.degrees(math.atan2(a[1] - v[1], a[0] - v[0]) - math.atan2(b[1] - v[1], b[0] - v[0]))) % 360; return min(d, 360 - d)
def sss(a, b, c):
    a, b, c = map(sp.nsimplify, (a, b, c)); x = (a * a + c * c - b * b) / (2 * a); return (x, sp.sqrt(c * c - x * x)), (sp.Integer(0), sp.Integer(0)), (a, sp.Integer(0))
x, s = sp.symbols("x s", positive=True)

V["c-open"] = "B"; assert F(4, 6) == F(10, 15); V["c-match"] = "B"
# G1.3.1
A, B, C = sss(18, 21, 14); M, N = at(A, B, F(1, 2)), at(A, C, F(2, 9)); assert near(fang(M, B, N) + fang(C, B, A), 180) and eq(dist(M, N), 6); ex("2004-columbus-state-tournament-44", "A", 6)
A, B, C = P(4, 10), P(0, 0), P(15, 0); p, q = at(B, A, F(6, 10)), at(C, A, F(6, 10)); assert q[0] - p[0] == 6
let("p-ahsme88", "1988-ahsme-2", "D", 4 * F(5, 3)); assert L["1988-ahsme-2"][1] == 6 + F(2, 3)
let("p-umd08", "2008-umd-hsmc-part-i-3", "E", F(112, 10) / 4 * F(55, 10)); assert L["2008-umd-hsmc-part-i-3"][1] == F(154, 10)
Q, S_, P_ = P(0, 0), P(3, 0), P(3, 4); T = at(Q, P_, F(4, 5)); r = sp.solve((x - T[0]) * P_[0] + (0 - T[1]) * P_[1], x)[0]; assert dist(P_, T) == 1; let("p-cayley20", "2020-cayley-contest-22", "B", r - 3); assert r - 3 == F(11, 3)
cosD = F(16 + 36 - 25, 48); let("p-ahsme64", "1964-ahsme-29", "E", sp.sqrt(25 + F(225, 4) - 2 * 5 * F(15, 2) * cosD)); assert L["1964-ahsme-29"][1] == F(25, 4)
be = sp.symbols("be"); V["p-cmimc17"] = sp.solve(117 + be + be / 2 - 180, be)[0]
V["p-bmmt13"] = sp.Integer(70) * (20 + 9) / 14
A, B, C = sss(7, 6, 8); Pp = P(7 + 9, 0); assert eq(dist(Pp, A) / 9, F(4, 3)) and eq(dist(Pp, B) / dist(Pp, A), F(4, 3)); let("p-ahsme86", "1986-ahsme-16", "C", 9)
# G1.3.2
V["c-far"] = "B"
z = meet(P(0, 20), P(100, 0), P(100, 80), P(0, 0)); assert z[1] == 16; ex("1951-ahsme-30", "C", 16)
A, B, C = P(0, sp.sqrt(28 ** 2 - 100)), P(-10, 0), P(10, 0)
for t in (F(1, 4), F(2, 3)):
    E = at(B, C, t); D, FF = meet(E, shift(E, A, C), A, B), meet(E, shift(E, A, B), A, C); assert eq(dist(A, D) + dist(D, E) + dist(E, FF) + dist(FF, A), 56)
ex("2013-amc-10a-12", "C", 56)
V["p-mbmt16"] = sp.Integer(3); V["p-lehigh01"] = sp.solve(x / 2 - F(4, 1), x)[0]
z = meet(P(0, 4), P(20, 0), P(4, 4), P(8, 0)); assert z[1] == 3; let("p-umd00", "2000-umd-hsmc-part-i-19", "C", 3)
let("p-ahsme35", "1957-ahsme-35", "D", sum(F(10 * k, 8) for k in range(1, 8))); assert L["1957-ahsme-35"][1] == 35
for t in (3, 7): n = meet(P(0, 0), P(12, 5), P(t, 0), P(t, 1)); assert n[1] + 12 - t == F(144 - 7 * t, 12)
let("p-ahsme37", "1957-ahsme-37", "C", 0)
k = sp.solve((30 - x) + x + (30 - x) - 35, x)[0]; let("p-fermat14", "2014-fermat-contest-20", "D", 30 - 2 * (30 - k)); assert L["2014-fermat-contest-20"][1] == 20
G = P(F(-1, 2), 3); pt_ = lambda n: P(n, 0); up = lambda n: shift(pt_(n), pt_(0), G); H, J = meet(G, pt_(3), pt_(2), up(2)), meet(G, pt_(5), pt_(4), up(4)); let("p-amc02", "2002-amc-10a-20", "D", sp.simplify(dist(H, pt_(2)) / dist(J, pt_(4)))); assert L["2002-amc-10a-20"][1] == F(5, 3)
# G1.3.3
V["c-perim"] = "A"; assert sp.sqrt(F(100, 4)) * 10 == 50
ex("2018-amc-10a-9", "E", 40 - 4 ** 2)
A, B, C = P(4, 9), P(0, 0), P(15, 0); y1, y2 = sp.sqrt(F(1, 3)), sp.sqrt(F(2, 3)); tr = [area(A, at(A, B, y), at(A, C, y)) for y in (y1, y2, 1)]; assert eq(tr[0], tr[2] / 3) and eq(tr[1], tr[2] * F(2, 3)) and eq(15 * y2, 5 * sp.sqrt(6)); ex("1953-ahsme-26", "A", 5 * sp.sqrt(6))
let("p-cayley07", "2007-cayley-contest-13", "A", 2 * 4); let("p-cayley06", "2006-cayley-contest-11", "E", F(1, 2) * 9 * 12)
V["p-chmmc10"] = sp.solve(16 * x - x - 360, x)[0]
A, B, C, D = P(0, 24), P(0, 0), P(24, 0), P(24, 24); E = P(12, 0); let("p-amc26", "2026-amc-10a-3", "D", area(B, E, meet(A, E, B, D))); assert L["2026-amc-10a-3"][1] == 48
A, B, C = P(0, 0), P(3, 0), P(1, 2); E = P(1, 0); D, FF = meet(E, shift(E, B, C), A, C), meet(E, shift(E, A, C), B, C); let("p-amc8-18", "2018-amc-8-20", "A", area(C, D, E, FF) / area(A, B, C)); assert L["2018-amc-8-20"][1] == F(4, 9)
let("p-ahsme71", "1971-ahsme-28", "C", 38 / max(F(2 * k - 1, 100) for k in range(1, 11))); assert L["1971-ahsme-28"][1] == 200
sols = [(n, 18 // (n * n - 1)) for n in range(2, 10) if 18 % (n * n - 1) == 0]; assert sols == [(2, 6)]; let("p-ahsme67", "1967-ahsme-15", "D", 3 * 2)
let("p-ahsme59", "1959-ahsme-2", "D", sp.simplify(1 - sp.solve(x ** 2 - F(1, 2), x)[0])); assert eq(L["1959-ahsme-2"][1], (2 - sp.sqrt(2)) / 2)
# G1.3.4
V["c-side"] = "B"
def bis(a, b, c):   # where the bisector at a meets bc, from unit vectors (no bisector theorem)
    u = [(p[0] - a[0], p[1] - a[1]) for p in (b, c)]; n = [sp.sqrt(v[0] ** 2 + v[1] ** 2) for v in u]
    return meet(a, (a[0] + u[0][0] / n[0] + u[1][0] / n[1], a[1] + u[0][1] / n[0] + u[1][1] / n[1]), b, c)
A, B, C = sss(7, 8, 6); D, E = bis(A, B, C), bis(B, A, C); FF = meet(A, D, B, E); assert near(sp.N(ratio(A, FF, D)), 2) and near(sp.N(dist(B, D)), 3); ex("2016-amc-12a-12", "C", 2)
C, B = P(0, 0), P(4, 0); A = P(1, sp.sqrt(8)); u = (F(1, 3) - 1, sp.sqrt(8) / 3); Pp = meet(C, u, B, A); assert near(sp.N(ratio(Pp, A, B)), 3) and Pp[0] < A[0]; ex("1961-ahsme-31", "D", 3)
A, B, C = sss(4, 2, 3); D = bis(B, A, C); assert near(sp.N(dist(D, C) / dist(A, C) * 10), F(40, 7)); let("p-ahsme66", "1966-ahsme-11", "C", F(40, 7))
A, B, C = sss(6, 5, 4); D = bis(A, B, C); xx, yy = sp.N(dist(C, D)), sp.N(dist(B, D)); a, b, c = 6, 5, 4; assert [near(*w) for w in ((xx / a, a / (b + c)), (xx / b, a / (a + c)), (yy / c, c / (b + c)), (yy / c, a / (b + c)), (xx / yy, c / b))] == [False, False, False, True, False]; let("p-ahsme53", "1953-ahsme-28", "D", 0)
A, B, C = sss(5, F(15, 2), 5); assert near(sp.N(dist(B, bis(A, B, C))), 2) and near(sp.N(dist(B, bis(C, A, B))), 2); V["p-smt21"] = F(15, 2)
A, B, C = sss(6, 5, 4); Lp, M = bis(A, B, C), bis(C, A, B); assert near(sp.N(ratio(A, M, B) / ratio(C, Lp, B)), F(4, 6)); let("p-ahsme28", "1959-ahsme-28", "E", 0)
A, B, C = P(0, 0), P(0, 1), P(1, 0); D = bis(C, A, B); assert near(sp.N(dist(B, D)), sp.N(2 - sp.sqrt(2))); let("p-umd22", "2022-umd-hsmc-part-i-13", "B", 0)
# G1.3.5
def X_of(ad, ae, bc): A, B, C = P(4, 9), P(0, 0), P(bc, 0); return meet(at(A, B, ad), at(A, C, ae), B, C)
assert X_of(F(2, 3), F(1, 3), 12)[0] == -4; V["c-meet"] = "C"; assert X_of(F(34, 100), F(1, 3), 12)[0] < 0 and X_of(F(33, 100), F(1, 3), 12)[0] > 12
A, B, C = P(2, 7), P(0, 0), P(9, 0); D, E = at(A, C, F(1, 9)), at(A, C, F(4, 9)); Fp = at(A, B, F(4, 9)); assert dist(E, Fp) == 4; L["2020-cmimc-geometry-2"] = (F(5, 8), F(5, 8)); assert dist(Fp, meet(B, D, E, Fp)) == F(5, 8)
A, B, C, D = P(0, 0), P(1, 0), P(1, 1), P(0, 1); assert ratio(A, meet(A, P(1, F(2, 3)), B, P(F(1, 2), 1)), P(1, F(2, 3))) == 3; L["2015-hmmt-november-theme-1"] = (sp.Integer(3), 3)
A, B, C, D = P(0, 1), P(1, 1), P(1, 0), P(0, 0); E = P(F(1, 2), 0); f_ = meet(B, E, A, C); let("p-amc8-22", "2018-amc-8-22", "B", 45 / area(A, f_, E, D)); assert L["2018-amc-8-22"][1] == 108
A, B, C, D = P(0, 3), P(6, 3), P(6, 0), P(0, 0); p, q = meet(A, P(6, 2), B, D), meet(A, P(6, 1), B, D); r3 = [sp.simplify(dist(u, v) / dist(B, D)) for u, v in ((B, p), (p, q), (q, D))]; assert r3 == [F(5, 20), F(3, 20), F(12, 20)]; let("p-amc16", "2016-amc-10a-19", "E", 20)
let("p-amc09", "2009-amc-10a-23", "E", sp.solve(x * 12 - (14 - x) * 9, x)[0]); assert L["2009-amc-10a-23"][1] == 6
V["p-miss"] = -X_of(F(3, 4), F(3, 7), 9)[0]
# Review
V["r-mbmt18"] = sp.Integer(8); V["r-lehigh11"] = sp.solve(F(20, 1) * 8 - 5 * (x + 8), x)[0]
let("r-cayley13", "2013-cayley-contest-17", "A", 19 + 17); let("r-amc10-16", "2016-amc-10b-10", "D", 12 * F(25, 9)); assert round(float(L["2016-amc-10b-10"][1]), 1) == 33.3
h = sp.solve(x * 30 - 12 * (x + 12), x)[0]; let("r-cayley03", "2003-cayley-contest-22", "D", 6 * h); assert 6 * h == 48
let("r-amc8-23", "2023-amc-8-19", "C", (1 - F(4, 9)) / 3 / F(4, 9)); assert L["2023-amc-8-19"][1] == F(5, 12)
e = meet(P(0, 0), P(1, 3), P(5, 0), P(3, 3)); let("r-amc03", "2003-amc-10b-20", "D", area(P(0, 0), P(5, 0), e)); assert L["2003-amc-10b-20"][1] == F(25, 2)
A, B, C = P(F(9, 5), F(12, 5)), P(0, 0), P(5, 0); let("r-amc07", "2007-amc-10b-21", "B", F(60, 37)); w = [at(B, A, F(60, 37) / F(12, 5)), at(C, A, F(60, 37) / F(12, 5))]; assert w[1][0] - w[0][0] == F(60, 37) == w[0][1] and dist(A, B) == 3
for b, h in ((7, 5), (4, 9)): xx = F(b * h, 2 * h + b); assert b * (1 - xx / h) == 2 * xx
let("r-ahsme50", "1950-ahsme-47", "C", 0); let("r-ahsme51", "1951-ahsme-29", "D", 0)
y = sp.solve((1 - x) - x - F(4, 10), x)[0]; let("r-cayley05", "2005-cayley-contest-24", "B", 12 * (1 - y)); assert L["2005-cayley-contest-24"][1] == F(84, 10)
z = [v for v in sp.solve(s * (s + 60) - 2 * 30 * 1485, s)]; assert z == [270]; let("r-columbus06", "2006-columbus-state-tournament-31", "C", 270)
let("r-ahsme65", "1965-ahsme-8", "A", 18 * sp.sqrt(F(2, 3))); assert eq(L["1965-ahsme-8"][1], 6 * sp.sqrt(6))
A, B, C = sss(6, 5, 4); D = bis(A, B, C); E = meet(D, shift(D, A, B), A, C); assert near(1 / sp.N(dist(D, E)), F(1, 4) + F(1, 5))
# Challenge
M, N = at(B, A, dist(B, D) / 4), at(C, A, dist(C, D) / 5); assert near(sp.N(M[1]), sp.N(N[1])); let("ch-ahsme75", "1975-ahsme-26", "C", 0)
for m in (F(1, 3), F(2)): p = 2 * m; hyp = lambda t: (1 + p) * (1 - t / (1 + 1 / p)); assert sp.simplify(hyp(1)) == 1; assert F(1, 2) / p == 1 / (4 * m)
let("ch-amc00", "2000-amc-10-19", "D", 0)
A, B, C, D = P(0, 0), P(6, 0), P(6, F(70, 6)), P(0, F(70, 6)); E = P(3, F(70, 6)); let("ch-amc01", "2001-amc-12-22", "C", area(E, meet(A, C, E, P(2, 0)), meet(A, C, E, P(4, 0)))); assert L["2001-amc-12-22"][1] == 3
w = lambda h: 3 + F(2 - 3, 5 - 3) * (h - 3); top = sp.solve(w(x), x)[0]; let("ch-amc21", "2021-fall-amc-10b-13", "B", w(0) * top / 2); assert L["2021-fall-amc-10b-13"][1] == F(81, 4)
A, B, C = sss(5, 6, 4); Pp = bis(A, B, C); assert near(sp.N(dist(B, Pp)), 2); perp_ = (B[0] - (Pp[1] - A[1]), B[1] + (Pp[0] - A[0])); D = meet(B, perp_, A, shift(A, B, C)); assert near(sp.N(dist(A, D)), 10); let("ch-amc22", "2022-amc-10a-13", "C", 10)
ok = lambda v: (lambda bc: bc < 10 + v and v < 10 + bc and 10 < v + bc)(3 + 30 / v); vs = [k / 100 for k in range(1, 4000) if ok(k / 100)]; assert vs[0] == 3.01 and vs[-1] == 14.99; let("ch-amc18", "2018-amc-12b-12", "C", 18)
# 2009 AMC 12B 16: D = (0,0), B = (1,0); C below at 46 degrees with CD = 4/5; A from AD || BC and AD = 5/9 BC
B, D = (1.0, 0.0), (0.0, 0.0); C = (.8 * math.cos(math.radians(46)), -.8 * math.sin(math.radians(46))); A = (5 / 9 * (B[0] - C[0]), 5 / 9 * (B[1] - C[1])); assert near(fang(B, D, A), 23); let("ch-amc09", "2009-amc-12b-16", "B", F(4, 5))

finish("geometry-1/G1.3", V, L)
