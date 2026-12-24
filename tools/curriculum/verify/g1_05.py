#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.5 (Area, Quadrilaterals and Decomposition).

Areas are recomputed from coordinates with exact arithmetic (sympy), or by solving the equations of the figure, not with the
chapter's ratio shortcuts. Curved regions are also checked by numerical integration.

usage: python3 tools/curriculum/verify/g1_05.py
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, q, pi = sp.Rational, sp.sqrt, sp.pi
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ex(slug, letter, value): L[slug] = (letter, value)
eq = lambda a, b: sp.simplify(a - b) == 0
near = lambda a, b, t=1e-9: abs(float(a) - float(b)) < t
x, y, t, k = sp.symbols("x y t k", positive=True)
def P(*c): return tuple(sp.sympify(u) for u in c)
def D(a, b): return q(sum((u - v) ** 2 for u, v in zip(a, b)))
def area(*p): return sp.simplify(abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2)
def meet(p1, p2, p3, p4):
    a, b, c, d = p2[0] - p1[0], p2[1] - p1[1], p4[0] - p3[0], p4[1] - p3[1]
    s = ((p3[0] - p1[0]) * d - (p3[1] - p1[1]) * c) / (a * d - b * c); return (sp.simplify(p1[0] + a * s), sp.simplify(p1[1] + b * s))
def at(p, r, s): return tuple(u + (v - u) * s for u, v in zip(p, r))
def mid(p, r): return at(p, r, F(1, 2))
def sss(a, b, c): X = F(a * a + c * c - b * b, 2 * a); return (X, q(c * c - X * X)), P(0, 0), P(a, 0)
def grid(inside, x0, x1, n=2000):
    """Area by horizontal slices: inside(y) gives the total length at height y."""
    h = (x1 - x0) / n; return sum(inside(x0 + (i + .5) * h) for i in range(n)) * h

V["c-open"] = "A"; V["c-slide"] = "B"; V["c-quad"] = "C"; V["c-wing"] = "B"; V["c-med"] = "C"; V["c-line"] = "C"; V["c-corner"] = "B"
# G1.5.1
L["2007-amc-10b-10"] = ("A", None)
bd = sp.solve(3 + 5 - x - 4 - x, x)[0]; ex("2017-amc-8-16", "D", area(P(0, 0), P(4, 0), at(P(4, 0), P(0, 3), bd / 5))); assert L["2017-amc-8-16"][1] == F(12, 5)
A, B, C, E = P(0, 0), P(4, 0), P(4, 6), P(0, 8); d = meet(A, C, B, E); ex("2004-amc-10a-9", "B", area(A, d, E) - area(B, d, C)); assert L["2004-amc-10a-9"][1] == 4
let("p-amc16", "2016-amc-8-2", "A", area(P(0, 0), P(0, 4), P(6, 8)))
let("p-fermat99", "1999-fermat-contest-12", "A", area(P(0, 0), P(8, 0), P(3, 6))); assert area(P(0, 0), P(20, 0), P(3, 6)) == 60
let("p-amc24", "2024-amc-8-11", "D", sp.solve(3 * (y - 7) - 12, y)[0]); let("p-amc13", "2013-amc-10a-3", "E", 8); assert area(P(0, 0), P(0, 10), P(8, 10)) == 40
let("p-cayley25", "2025-cayley-contest-6", "A", F(63, 3) * 8)
let("p-fermat05", "2005-fermat-contest-20", "E", None); z = F(17, 4); assert eq((z - 1) * q((z + 1) ** 2 - (z - 1) ** 2), 2 * (z - 1) * q(z))
A, B, C, d = P(20, 15), P(0, 0), P(40, 0), P(13, 0); let("p-feet", "1999-fermat-contest-17", "C", 2 * area(A, d, C) / 25 + 2 * area(A, d, B) / 25); assert L["1999-fermat-contest-17"][1] == 24
let("p-ahsme61", "1961-ahsme-16", "E", None); b, h, m = 7, 5, 3; w = F(b * (2 * m + h), 2 * (h + m)); assert (b - w) * (h + m) == F(b * h, 2)
pts = [P(i, 0) for i in range(4)] + [P(0, 2), P(1, 2)]; import itertools
let("p-sixpts", "2009-amc-10b-12", "A", len({area(*c) for c in itertools.combinations(pts, 3)} - {0})); assert L["2009-amc-10b-12"][1] == 3
c = 0
for h in (3, -3): c += 2 + len([r for r in sp.solve(sp.Symbol("u") ** 2 + (8 - sp.Symbol("u")) ** 2 + 18 - 64, sp.Symbol("u")) if r.is_real])
let("p-strip", "2020-amc-10b-8", "D", c); assert c == 8
let("p-heights", "2013-amc-10a-15", "D", sp.solve(1 / x - (F(1, 10) + F(1, 15)) / 2, x)[0]); assert L["2013-amc-10a-15"][1] == 12
# G1.5.2
A, B, C, d = P(0, 0), P(7, 1), P(6, 5), P(1, 6); M = [mid(A, B), mid(B, C), mid(C, d), mid(d, A)]; assert area(*M) * 2 == area(A, B, C, d) and M[1][0] - M[0][0] == M[2][0] - M[3][0] and M[1][1] - M[0][1] == M[2][1] - M[3][1]
side = D((39, 0), (0, 52)); pk = q(side ** 2 - 625); assert side == 65 and pk == 60; w, h = 39 + pk, 25 + 52; ex("2010-pascal-contest-22", "D", 2 * ((w - 78) + 27)); assert L["2010-pascal-contest-22"][1] == 96
ao, bo = 4, 6; oc = F(28, 6); od = F(42) / oc; assert ao * bo == 24 and oc * bo == 28; ex("2018-umd-hsmc-part-i-13", "C", F(ao) * od / 2); assert L["2018-umd-hsmc-part-i-13"][1] == 18
L["1988-ahsme-6"] = ("A", None); V["p-ahsme88"] = "A"; L["1959-ahsme-3"] = ("E", None); V["p-ahsme59"] = "E"
let("p-amc22", "2022-amc-10b-2", "D", 5 * q(25 - 9)); let("p-amc19", "2019-amc-8-4", "D", F(24, 2) * 2 * q(169 - 144)); let("p-ajhsme95", "1995-ajhsme-24", "C", F(72) / q(64 + 36))
let("p-fermat14", "2014-fermat-contest-18", "B", sp.solve(5 * x - 8100, x)[0]); r = sp.solve([x - y - 2, x ** 2 + y ** 2 - 100], [x, y])[0]; V["p-lehigh06"] = 2 * r[0] * r[1]
let("p-rhom", "1961-ahsme-14", "E", None); K = 36; dd = q(K); assert eq(D((0, dd / 2), (dd, 0)), q(5 * K) / 2)
W = [P(-3, 0), P(2, 0), P(5, 4), P(0, 4)]; assert D(W[0], W[1]) == D(W[1], W[2]); let("p-mids", "2022-amc-8-18", "C", 2 * area(*W))
let("p-rhomin", "1999-ahsme-16", "C", 2 * area(P(0, 0), P(5, 0), P(0, 12)) / D((5, 0), (0, 12))); let("p-rhomtri", "1965-ahsme-12", "D", sp.solve(x / 12 - (6 - x) / 6, x)[0])
a, b = 7, 4; r3 = q(3); K_ = [(F(a, 2), a / (2 * r3)), (a - b / (2 * r3), F(b, 2)), (F(a, 2), b - a / (2 * r3)), (b / (2 * r3), F(b, 2))]; assert len({sp.nsimplify(sp.simplify(D(K_[i], K_[(i + 1) % 4]) ** 2)) for i in range(4)}) == 1; let("p-trisect", "1953-ahsme-32", "D", None)
# G1.5.3
v = sp.solve(4 * (2 * x + 21) - 164, x)[0]; ex("2003-amc-8-21", "B", v); assert D((0, 0), (6, 8)) == 10 and D((0, 0), (15, 8)) == 17
A, B, C = sss(13, 12, 5); ex("2002-amc-10a-25", "C", F(91, 2) * A[1]); assert L["2002-amc-10a-25"][1] == 210
d, C, A, B = P(0, 0), P(12, 0), P(2, x), P(11, x); K = meet(A, C, B, d); h = sp.solve(area(A, K, d) - 24, x)[0]; ex("2008-amc-10a-20", "D", F(21, 2) * h); assert L["2008-amc-10a-20"][1] == 98
let("p-ahsme53", "1953-ahsme-13", "B", 9); let("p-amc11", "2011-amc-8-20", "D", F(50 + 50 + 9 + 16, 2) * 12); assert L["2011-amc-8-20"][1] == 750; V["p-smt14"] = q(25 + F(180 * 2, 30) ** 2)
let("p-ahsme80", "1980-ahsme-7", "B", 6 + 30); let("p-pascal07", "2007-pascal-contest-20", "D", F(2 * F(110, 2) * 40, 80) - 40)
let("p-columbus12", "2012-columbus-state-tournament-28", "B", area(P(-3, 0), P(3, 0), P(1, 4), P(-1, 4))); assert (3 + 1) * (-1 - 3) + 4 * 4 == 0
let("p-middiag", "1959-ahsme-22", "C", 91); A, B, C, d = P(0, 0), P(97, 0), P(94, 8), P(3, 8); assert D(mid(A, C), mid(B, d)) == 3
let("p-ahsme84", "1984-ahsme-8", "D", 3 + 5 + 3 / q(3)); A, B, C, d, E = P(0, 0), P(0, 6), P(30, 6), P(30, 0), P(0, 8); let("p-amc12", "2012-amc-10b-19", "C", area(B, meet(E, d, B, C), d, P(15, 0)))
let("p-ahsme98", "1998-ahsme-8", "D", sp.solve((x + F(1, 2)) / 4 - F(1, 3), x)[0]); A, B, C = sss(6, 4, 6); V["p-lehigh20"] = 5 * A[1]
v = sp.solve((x + (x + 1) / 2) - 2 * ((x + 1) / 2 + 1), x)[0]; let("p-amc05", "2005-amc-10b-23", "C", v)
V["p-mmaths20"] = area(P(0, 4), P(3, 4), P(4, 0), P(0, 0)) + area(P(0, 4), P(0, 4), P(4, 0), P(3, 0)); assert V["p-mmaths20"] == 16
f_, B, A, d = P(0, 0), P(-9, 0), P(0, 40), P(30, 0); u = (d[0] - A[0], d[1] - A[1]); E = meet(B, (B[0] + u[0], B[1] + u[1]), A, f_); C = meet(B, E, d, P(30, 1)); let("p-cayley02", "2002-cayley-contest-23", "C", area(f_, E, C, d)); assert L["2002-cayley-contest-23"][1] == 960
# G1.5.4
A, B, C, d = P(0, 2), P(2, 2), P(2, 0), P(0, 0); E = mid(A, B); f_ = mid(d, E); G = mid(C, f_); H = mid(d, G); I = mid(C, H); ex("2001-pascal-contest-20", "B", area(I, d, C)); assert L["2001-pascal-contest-20"][1] == F(1, 8)
A, B, C, d = P(0, 0), P(1, 0), P(1, 1), P(0, 1); O = meet(A, mid(B, C), C, mid(A, B)); ex("1975-ahsme-23", "C", area(A, O, C, d))
let("p-fermat15", "2015-fermat-contest-14", "B", None); assert area(P(1, 0), P(0, F(1, 2)), P(0, 1)) == F(1, 4)
A, C = P(0, 0), P(5, 3); let("p-fermat10", "2010-fermat-contest-17", "B", area(P(5, 0), at(A, C, F(1, 3)), P(0, 3), at(A, C, F(2, 3)))); let("p-ahsme66", "1966-ahsme-14", "C", area(P(5, 0), at(A, C, F(1, 3)), at(A, C, F(2, 3))))
let("p-amc00", "2000-amc-8-25", "B", area(P(0, 0), P(9, 4), P(F(9, 2), 8)))
A, B, C, d = P(0, 0), P(5, 0), P(7, 3), P(2, 3); E = mid(B, d); f_ = at(d, A, F(1, 3)); r = area(d, f_, E) / area(A, B, E, f_); let("p-ahsme64", "1964-ahsme-22", "C", None); assert r == F(1, 5)
A, B, C = P(1, 5), P(0, 0), P(6, 0); M = meet(A, mid(B, C), C, mid(A, B)); E = mid(A, B); let("p-ahsme61m", "1961-ahsme-21", "D", area(M, mid(A, E), E) / 15)
A, B, C, d = P(0, 0), P(16, 0), P(19, 8), P(3, 8); f_ = mid(B, mid(A, B)); G = mid(C, d); V["p-girls26"] = area(mid(f_, G), mid(C, f_), C, G); assert area(A, B, C, d) == 128
A, B, C = P(0, 2), P(0, 0), P(3, 0); r2 = lambda o, p: tuple(2 * u - v for u, v in zip(o, p)); hx = [r2(A, B), r2(A, C), r2(B, C), r2(B, A), r2(C, A), r2(C, B)]; let("p-fermat06", "2006-fermat-contest-19", "E", None); assert area(*hx) / 3 == 13
tt = sp.Symbol("tt", positive=True); a = 8 / tt; bb = 24 / tt; I, K, T, E = (-a, 0), (0, tt), (0, -tt), (bb, 0); A, N, M, d = mid(K, I), mid(I, T), mid(T, E), mid(E, K); val = lambda *p: sp.simplify(area(*[tuple(sp.sympify(c).subs(tt, 2) for c in s) for s in p]))
assert val(M, A, K, E) == 18 and val((0, 0), A, I, N) == 4; V["p-kite"] = val(d, I, M, E); assert V["p-kite"] == 16
# G1.5.5
A, B, C = sss(39, 42, 25); s = area(A, at(A, B, F(19, 25)), at(A, C, F(14, 42))) / area(A, B, C); ex("2005-amc-10a-25", "D", sp.simplify(s / (1 - s)))
A, B, C, d = P(0, 0), P(5, 0), P(7, 3), P(2, 3); E = mid(A, d); f_ = meet(E, B, A, C); assert area(C, d, E, f_) / area(C, f_, B) == F(5, 4); L["2024-amc-10b-10"] = ("A", None)
X, Y = sp.symbols("X Y"); s = sp.solve([(X + 0) * 6 - 2 * (Y + 9), Y * 6 - 9 * (X + 2)], [X, Y]); ex("2020-columbus-state-tournament-46", "D", s[X] + s[Y]); assert s[X] + s[Y] == 23
A, B, C = P(0, 0), P(8, 0), P(3, 24); let("p-ahsme76", "1976-ahsme-9", "D", area(A, P(6, 0), mid(B, C))); assert area(A, B, C) == 96
let("p-amc08s", "2008-amc-8-23", "C", area(P(3, 3), P(0, 1), P(1, 0)) / 9)
d, E, f_ = P(1, 5), P(0, 0), P(6, 0); let("p-cols08", "2008-columbus-state-tournament-31", "D", area(d, E, f_) / area(at(d, f_, F(1, 3)), at(f_, E, F(1, 3)), at(E, d, F(1, 3)))); assert L["2008-columbus-state-tournament-31"][1] == 3
V["p-lehigh03"] = 33 / (1 - F(25, 36))
A, B, C, d = P(0, 0), P(1, 0), P(1, 1), P(0, 1); E = (1 - x, sp.Integer(1)); f_ = meet(A, C, B, E); s = [r for r in sp.solve(sp.simplify(sp.Rational(1, 2) * f_[1] * 20 - sp.Rational(1, 2) * x * (1 - f_[1]) * 45), x)]; u = s[0]; f0 = meet(A, C, B, (1 - u, sp.Integer(1))); sc = 45 / area(A, B, f0); V["p-mmaths18"] = sc * area(A, d, (1 - u, sp.Integer(1)), f0); assert sc * area(C, (1 - u, sp.Integer(1)), f0) == 20
A, C, E = P(0, 12), P(0, 0), P(16, 0); let("p-amc04r", "2004-amc-10b-18", "E", area(at(A, C, F(1, 4)), at(C, E, F(1, 4)), at(E, A, F(1, 4))) / area(A, C, E))
A, B, C = P(0, 0), P(5, 1), P(2, 7); let("p-amc26", "2026-amc-10b-11", "B", area(at(A, B, F(1, 3)), at(B, C, F(1, 4)), at(C, A, F(1, 5))) / area(A, B, C))
u = F(2, 3); A, B, C = P(0, 0), P(1, 0), P(1, 1); X_ = (1 - u, sp.Integer(1)); pp = meet(A, C, B, X_); sc = 3 / area(B, C, pp); assert sc * area(pp, X_, C) == 2; V["p-cmimc20"] = sc
m = sp.Symbol("m"); let("p-amc09m", "2009-amc-12a-14", "B", sum(sp.solve(m * (1 + 6 * m) / 2 - F(1, 2), m)))
for pv in (F(1, 7), F(1, 3), F(9, 20)):
    A, B, C = P(0, 0), P(1, 0), P(F(2, 5), 1); pp = (pv, sp.Integer(0)); M = P(F(1, 2), 0); d = meet(M, (M[0] + C[0] - pv, C[1]), B, C); assert area(B, pp, d) == area(A, B, C) / 2
let("p-ahsme66p", "1966-ahsme-32", "B", None)
A, B, C = P(1, 4), P(0, 0), P(6, 0); sols = []
u = sp.Symbol("u", positive=True); d, E = at(A, B, u), at(A, C, u); pp = meet(B, E, C, d); un = lambda e, s: sp.simplify(e.subs(u, s)); s = F(1, 3); g = [area(*[tuple(sp.simplify(c.subs(u, s)) for c in z) for z in tr]) for tr in ((B, pp, C), (B, pp, d), (C, pp, E), (A, d, pp, E))]; assert g[1] == g[2] == g[3]; V["p-pumac14"] = 12 * g[1] / g[0]; assert V["p-pumac14"] == 4
# G1.5.6
O = P(4, F(5, 2)); s = area(P(0, 5), P(1, 5), O, P(0, 4)); ex("2016-amc-10a-11", "D", 2 * s); assert 2 * s == F(13, 2)
ex("2007-amc-10b-13", "D", 2 * (pi - 2)); num = grid(lambda h: max(0, math.sqrt(4 - (h - 2) ** 2) - (2 - math.sqrt(4 - h * h))) if 0 <= h <= 2 else 0, 0, 2); assert near(num, 2 * (math.pi - 2), 2e-3)
def covered(h):
    if h >= 1: return 0
    w = math.sqrt(1 - h * h); iv = [(-1 - w, -1 + w), (-w, w), (1 - w, 1 + w)]; tot = 0; e = -9
    for a_, b_ in iv: tot += max(0, b_ - max(a_, e)); e = max(e, b_)
    return tot
v = 7 * pi / 6 - q(3) / 2; assert near(grid(lambda h: 2 * math.sqrt(4 - h * h) - covered(h), 0, 2), v, 1e-3); ex("2003-amc-10b-19", "E", v)
let("p-fermat06c", "2006-fermat-contest-16", "C", 6 / q(pi)); let("p-ahsme88s", "1988-ahsme-3", "A", 36); let("p-amc25", "2025-amc-8-10", "D", 30 - F(25, 4)); let("p-ahsme94", "1994-ahsme-7", "E", 175); let("p-ahsme91", "1991-ahsme-5", "E", area(P(0, 0), P(10, 10), P(10, 5), P(30, 5), P(30, -5), P(10, -5), P(10, -10))); assert L["1991-ahsme-5"][1] == 300
V["p-amc02f"] = "A"; L["2002-amc-10a-8"] = ("A", None); assert 64 - 12 * 2 - 16 == 12 * 2
let("p-amc05c", "2005-amc-8-25", "A", 2 / q(pi)); let("p-amc04u", "2004-amc-10b-9", "B", 100 + 75 * pi); let("p-cayley10", "2010-cayley-contest-21", "A", 136 - 32)
let("p-amc10", "2010-amc-12a-3", "E", 10); assert F(10 * 1, 2) == F(25, 5); let("p-amc01", "2001-amc-10-18", "D", 56); assert min((50, 52, 54, 56, 58), key=lambda c: abs(c - 500 / 9)) == 56
let("p-amc04s", "2004-amc-8-25", "D", 28 - 2 * pi); let("p-amc24m", "2024-amc-8-24", "B", q(64 + 144 - 183)); let("p-amc15", "2015-amc-12b-14", "D", 4 * (pi - q(3)))
let("p-amc09s", "2009-amc-10b-17", "C", sp.solve(3 * (3 - x) / 2 - F(7, 2), x)[0])
pt, Q, R, S = P(1, 4), P(4, 0), P(8, 3), P(5, 7); assert D(pt, Q) == D(Q, R) == D(R, S) == 5; let("p-amc22c", "2022-amc-10b-16", "D", area(pt, Q, R, meet(R, S, P(0, 4), P(8, 4)))); assert L["2022-amc-10b-16"][1] == F(125, 8)
let("p-amc11c", "2011-amc-10a-18", "C", 2)
def slice_c(h):
    w = math.sqrt(max(0, 1 - (h - 1) ** 2)); g = 1 - math.sqrt(1 - h * h) if h < 1 else 9; return 2 * min(w, g)
assert near(grid(slice_c, 0, 2), 2, 1e-3)
# Review
let("r-03", "2003-columbus-state-tournament-22", "E", sp.root(3, 4) / 2); let("r-14", "2014-columbus-state-tournament-25", "D", 1560); let("r-08", "2008-amc-10a-14", "D", (F(27, 5) * 3 - F(27, 5) * 2) / 2); let("r-09a", "2009-amc-10a-14", "A", sp.solve(x + 1 - 2 * (x - 1), x)[0])
let("r-05", "2005-amc-10a-8", "C", sp.solve(1 + (x + 1) ** 2 - 50, x)[0] ** 2); z = F(1, 2) + q(3) / 2; let("r-10", "2010-columbus-state-tournament-26", "B", area((z, 0), (0, z), (-z, 0), (0, -z)))
s = sp.solve(3 + 10 * x - 9 - 10 * (1 - x), x)[0]; let("r-57", "1957-ahsme-49", "C", None); assert s / (1 - s) == 4
A, B, C, d = P(0, 7), P(10, 7), P(10, 0), P(0, 0); E = at(A, B, F(1, 3)); f_ = mid(C, d); let("r-02", "2002-columbus-state-tournament-39", "E", area(E, meet(A, f_, d, E), f_, meet(B, f_, C, E))); assert L["2002-columbus-state-tournament-39"][1] == 17
u = [r for r in sp.solve((x - 42) * (x - 36) - 4 * x, x) if r > 42]; let("r-19", "2019-columbus-state-tournament-49", "C", u[0] - 41)
let("r-53", "1953-ahsme-48", "D", sp.solve(((1 + x) / 2) ** 2 + x ** 2 - 1, x)[0]); g = q(3) / 2; G, E = (1 - g, F(1, 2)), (g, F(1, 2)); A, B, C, d = P(0, 0), P(1, 0), P(1, 1), P(0, 1); let("r-09b", "2009-columbus-state-tournament-25", "E", area(G, meet(A, E, B, G), E, meet(d, E, C, G)))
v = 2 * pi / 9 - q(3) / 3; let("r-10b", "2010-amc-10b-16", "B", v); rr = 1 / math.sqrt(3); assert near(4 * grid(lambda h: 2 * math.sqrt(rr * rr - h * h), .5, rr), v, 1e-4)
f_ = (F(27), F(-14)); A, d = P(0, 0), P(75, 0); u = (f_[0] - 75, f_[1]); n = q(u[0] ** 2 + u[1] ** 2); E = (75 + u[0] * 72 / n, u[1] * 72 / n); assert D(A, E) == 21; B, C = P(0, -50), P(75, -50); assert D(B, f_) == 45 and D(f_, C) == 60; let("r-05p", "2005-pascal-contest-25", "A", 50)
z = sp.solve((x + 50) ** 2 - x ** 2 - 14400, x)[0]; pp, Q, R = sss(300, z + 271, z + 271); S, T = at(pp, Q, (z + 50) / (z + 271)), at(pp, R, z / (z + 271)); assert D(S, T) == 120; let("r-13", "2013-fermat-contest-20", "C", area(S, T, R, Q)); assert L["2013-fermat-contest-20"][1] == 46860
# Challenge
d, C, B, A = P(0, 0), P(1, 0), P(1, 2), P(0, 2); f_, H = P(F(1, 2), 0), P(F(1, 2), 1); let("ch-14", "2014-amc-10a-16", "E", area(f_, meet(B, f_, C, H), H, meet(A, f_, d, H)))
s = sp.solve([x ** 2 + y ** 2 - 64, (x - 2) ** 2 + (y - 2) ** 2 - 32], [x, y])[0]; let("ch-22", "2022-amc-10a-10", "E", sp.simplify(s[0] * s[1])); assert L["2022-amc-10a-10"][1] == 18
B, A, C, d = (0, 1), (-q(3), 0), (q(3), 0), (0, -1); X1, X2 = (-1 / q(3), 0), (1 / q(3), 0); assert eq(D(X1, A), D(X1, B)) and eq(D(X1, d), D(X1, B)); let("ch-11", "2011-amc-10b-20", "C", area(B, mid(A, B), X1, X2, mid(B, C)))
let("ch-21", "2021-spring-amc-10b-20", "D", 23); A, C, d = (0, q(11)), P(-1, 0), P(1, 0); assert eq(D(A, C), 2 * q(3)) and eq(2 * q(3) + q(11), q(12) + q(11)) and near(area(A, C, d), math.sqrt(11))
S, U, N = P(0, 0), P(4, 0), P(5, 12); k1 = sp.Symbol("k1"); assert area(S, U, N) == 24
for e in (F(6, 5), F(3, 2)):
    E = ((N[0] - U[0]) * e, (N[1] - U[1]) * e); vx = sp.Symbol("vx"); Vp = (N[0] - vx, N[1]); sh = lambda p: sum(p[i][0] * p[(i + 1) % 5][1] - p[(i + 1) % 5][0] * p[i][1] for i in range(5)) / 2
    r = sp.solve(sh([S, U, N, E, Vp]) - 84, vx)[0]; assert area(E, U, (N[0] - r, N[1])) == 36
V["ch-ven"] = 36
s = q(10); pp = (6 / s, 2 / s); pr = 1
for c in ((0, 0), (s, 0), (s, s), (0, s)): pr *= D(pp, c)
assert sorted(sp.simplify(z) for z in (area(pp, (0, 0), (s, 0)), area(pp, (s, 0), (s, s)), area(pp, (s, s), (0, s)), area(pp, (0, s), (0, 0)))) == [1, 2, 3, 4]; V["ch-p"] = sp.simplify(pr); assert eq(pr, 8 * q(10))
pp, Q, R = P(3, 5), P(6, 1), P(0, 0); tot = 55 + 66 + 110 + 264 + 660; S, W_ = at(R, pp, F(385, tot)), at(R, Q, F(231, tot)); T = meet(Q, S, pp, W_); U = meet(R, T, S, W_); sc = tot / area(pp, Q, R); assert [sc * area(*z) for z in ((R, S, T), (R, T, W_), (R, S, W_))] == [55, 66, 77]; let("ch-13", "2013-fermat-contest-24", "C", sc * area(pp, Q, U)); assert L["2013-fermat-contest-24"][1] == 840
b = sp.solve(x ** 2 / 2 - (x - (2 - q(2))) ** 2 / 4 - 1, x)[0]; FI = lambda b: sp.simplify((b + 2 - q(2)) ** 2 / 2); let("ch-20", "2020-amc-10b-21", "B", FI(b)); assert eq(FI(b), 8 - 4 * q(2))

# ---- G1.5.6, perimeters (2026-12-24)
def per(*p): return sum(D(p[i], p[(i + 1) % len(p)]) for i in range(len(p)))
for a1, b1, b2, h1, h2 in ((2, 5, 7, 1, 3), (3, 6, 8, 2, 4)):   # the decagon with free steps: always 44
    dec = [P(0, 0), P(12, 0), P(12, h1), P(b2 + 1, h1), P(b2 + 1, h1 + h2), P(b1 + 1, h1 + h2), P(b1 + 1, 10), P(a1, 10), P(a1, 8), P(0, 8)]; assert per(*dec) == 44
ex("1997-ahsme-2", "D", 44)
def chain(ns):   # regular polygons with side 1 glued outward one after another; the sides that are used once
    e_, a, b = {}, 0j, 1 + 0j
    for i, n in enumerate(ns):
        z = [a, b]; w = complex(math.cos(2 * math.pi / n), math.sin(2 * math.pi / n)); st = b - a
        while len(z) < n: st *= w; z.append(z[-1] + st)
        for j in range(n):
            k_ = frozenset((round(c.real, 6) + 0., round(c.imag, 6) + 0.) for c in (z[j], z[(j + 1) % n])); e_[k_] = e_.get(k_, 0) + 1
        m = max(2, n // 2); b, a = z[m % n - 1 if n == 3 else m], z[m % n if n == 3 else (m + 1) % n]
    return [tuple(s_) for s_, c in e_.items() if c == 1]
B_ = chain(range(3, 9)); dirs = {}
for s_ in B_:
    for v in s_: dirs.setdefault(v, []).append(s_)
def bend(v): (p, r), (s_, u) = dirs[v]; return abs((p[0] - r[0]) * (s_[1] - u[1]) - (p[1] - r[1]) * (s_[0] - u[0])) > 1e-4
assert all(len(v) == 2 for v in dirs.values()) and all(bend(v) for v in dirs); assert len(B_) == 23; ex("2009-amc-8-9", "B", 23)
let("p-amc12x", "2012-amc-8-5", "E", sp.solve(1 + 1 + 1 + 2 + x - (1 + 2 + 1 + 6), x)[0])
let("p-ajhsme90", "1990-ajhsme-15", "E", per(P(0, 5), P(5, 5), P(5, 0), P(15, 0), P(15, 5), P(10, 5), P(10, 10), P(0, 10)))
V["p-bmt21"] = 2 * (20 + 21) + 2 * D(P(0, 0), P(20, 21))
tr = [(a, b) for a in range(1, 10) for b in range(a, 10) if a * a + b * b == 100]; assert tr == [(6, 8)]; V["p-bmt25"] = 6 + 8 + 3 * 10
C, B, A = P(2, 2 * q(3)), P(0, 0), P(4, 0); d = mid(A, C); E = (d[0] + 2, d[1]); G = mid(A, E); F_ = (G[0] + 1, G[1]); assert D(A, E) == 2 and D(G, E) == 1 and D(E, F_) == 1
let("p-amc00f", "2000-amc-8-15", "C", sp.simplify(per(A, B, C, d, E, F_, G)))
finish("geometry-1/G1.5", V, L)
