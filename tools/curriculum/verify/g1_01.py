#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.1 (Angles, Lines and Geometric Argument).

Angle problems are recomputed by building the figure from coordinates with the given angles and measuring
the target, or by solving the equations of the angle sums; counts and extremes are searched.

usage: python3 tools/curriculum/verify/g1_01.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ray(p, a, r=1.0): return (p[0] + r * math.cos(math.radians(a)), p[1] + r * math.sin(math.radians(a)))
def ang(v, a, b):
    d = abs(math.degrees(math.atan2(a[1] - v[1], a[0] - v[0]) - math.atan2(b[1] - v[1], b[0] - v[0]))) % 360
    return min(d, 360 - d)
def inter(p1, p2, p3, p4):
    a, b, c, d = p2[0] - p1[0], p2[1] - p1[1], p4[0] - p3[0], p4[1] - p3[1]
    t = ((p3[0] - p1[0]) * d - (p3[1] - p1[1]) * c) / (a * d - b * c); return (p1[0] + a * t, p1[1] + b * t)
def tri(A, B, c=10.0): a, b = (0.0, 0.0), (c, 0.0); return a, b, inter(a, ray(a, A), b, ray(b, 180 - B))
def half(v, a, b): x, y = math.degrees(math.atan2(a[1] - v[1], a[0] - v[0])), math.degrees(math.atan2(b[1] - v[1], b[0] - v[0])); return ray(v, (x + y) / 2)
def deg(x): r = round(x, 6); assert abs(r - round(r)) < 1e-6, x; return sp.Integer(round(r))
x, y = sp.symbols("x y"); sol = lambda e, *v: sp.solve(e, v, dict=True)[0]

# G1.1.1
V["c-open"] = "B"; V["c-name"] = "C"
assert sum({abs(b - c) for b in (5, -5) for c in (3, -3)}) == 10 and min(abs(24 + s * 20) for s in (1, -1)) == 4; L["2012-amc-10a-4"] = ("C", 4)
let("p-turn", "1987-ajhsme-4", "C", 125); assert 500 // 4 == 125
V["p-supp"] = sp.Integer(180 - (90 - 35))
let("p-protractor", "1988-ajhsme-5", "C", 160 - 90 - 20)
let("p-fan", "2020-fermat-contest-7", "B", 180 // 5)
AB, AC = sp.Integer(1), sp.Integer(5); assert AB / ((AC - AB) / 2) == sp.Rational(1, 2); let("p-ratio", "2023-fermat-contest-10", "B", 0)
V["p-four"] = sp.Integer(max(abs(a - d) for b in (4, -4) for a in (6, -6) for d in (b + 12, b - 12)))
# G1.1.2
let("p-three", "2020-pascal-contest-9", "C", 360 // 6)
s = sol([2 * x + 70 - 180, y - x], x, y); assert s[y] == 55; L["1998-cayley-contest-7"] = ("D", 55)
V["c-prove"] = "C"
P, Q, R = ray((0, 0), 40, 4), (0, 0), ray((0, 0), -25, 5); assert deg(ang(P, Q, (-9, P[1]))) == 40 and deg(ang(R, Q, (-9, R[1]))) == 25 and deg(ang(Q, P, R)) == 65
let("p-line", "2008-pascal-contest-6", "A", 180 - 64 - (180 - 136)); assert L["2008-pascal-contest-6"][1] == 72
let("p-cross", "2014-cayley-contest-3", "C", 180 - 40 - 60)
U, Vv, Rr = tri(180 - 120, 180 - 112); assert deg(ang(Rr, U, Vv)) == 52; let("p-cut", "2010-pascal-contest-17", "A", 52)
A, C, B = tri(60, 32); E = inter(B, ray(B, math.degrees(math.atan2(C[1] - B[1], C[0] - B[0])) - 25), A, C); assert deg(ang(B, E, C)) == 25
u = (E[0] - B[0], E[1] - B[1]); V["p-pumac"] = min(deg(ang(A, (A[0] + k * u[0], A[1] + k * u[1]), B)) for k in (1, -1))
# G1.1.3
V["c-marks"] = "C"
for bc in (1, 4, 7): a, b, c, d = 0, 10 - bc, 10, 10 - bc + 12; assert (c + d) / 2 - (a + b) / 2 == 11
for t in (20, 64, 130): assert abs(ang((0, 0), ray((0, 0), t / 2), ray((0, 0), (t + 180) / 2)) - 90) < 1e-9
def incen(A, B): a, b, c = tri(A, B); return ang(inter(a, half(a, b, c), b, half(b, c, a)), a, b)
assert deg(incen(25, 35)) == 150 and deg(incen(10, 50)) == 150; L["2018-pascal-contest-18"] = ("E", 150)
let("p-ahsme86", "1986-ahsme-3", "D", 90 - sp.Rational(90 - 20, 2)); assert L["1986-ahsme-3"][1] == 55
let("p-pascal21", "2021-pascal-contest-12", "E", 90 - sp.Rational(90 - 54, 2)); assert L["2021-pascal-contest-12"][1] == 72
let("p-columbus", "2002-columbus-state-tournament-17", "E", deg(incen(60, 48))); assert L["2002-columbus-state-tournament-17"][1] == 126
for q in (60, 75):   # triangle QRW with 38 at W: exterior bisectors at Q and R, extended below QR, meet at U
    q_, r_, w_ = tri(q, 180 - 38 - q); assert abs(ang(inter(q_, ray(q_, -(180 - q) / 2), r_, ray(r_, 180 + (38 + q) / 2)), q_, r_) - 71) < 1e-6
let("p-pascal16", "2016-pascal-contest-20", "A", 71)
# G1.1.4
V["c-converse"] = "C"; let("p-exist", "1991-ahsme-4", "C", 0)
for (A_, B_, zy) in ((70, 50, (25, 18)), (40, 60, (12, 33))):
    a, b, c = tri(A_, B_); yy, zz = zy; d = inter(a, ray(a, A_ - yy), b, ray(b, 180 - B_ + zz)); assert abs(ang(d, a, b) - yy - zz - ang(c, a, b)) < 1e-6   # x = w - y - z
let("p-boomerang", "1987-ahsme-6", "A", 0)
def rel(xx, yy, ww, bb, aa): z = 180 - xx - yy; m = 180 - z; n = 180 - m - ww; c = 180 - n; assert c + bb + aa == 180; return [xx + z == aa + bb, yy + z == aa + bb, m + xx == ww + n, xx + z + n == ww + c + m, xx + yy + n == aa + bb + m]
assert rel(40, 20, 50, 40, 30) == [False] * 4 + [True] and rel(50, 25, 45, 25, 35)[4]; let("p-relations", "1958-ahsme-29", "E", 0)
# G1.1.5
assert sol([(4 * x + 15) + (6 * x - 5) - 180], x)[x] == 17; V["c-free"] = "C"
s = sol([x + y - 80, 2 * x + y - 100], x, y); assert (s[x], s[y]) == (20, 60); L["2004-fermat-contest-13"] = ("E", 20)
assert 180 - 80 - (180 - 40 - 70) == 30; L["1999-amc-8-21"] = ("B", 30)
let("p-fermat10", "2010-fermat-contest-7", "D", sol([3 * x + x + 14 - 110], x)[x])
let("p-fermat05", "2005-fermat-contest-7", "B", sol([3 * x + 57 - 180], x)[x])
let("p-ajhsme97", "1997-ajhsme-12", "D", sp.Rational(180 - 70 - 40, 2))
s = sol([x + y - 108, y - x - 30], x, y); let("p-amc11", "2011-amc-10b-7", "B", max(s[x], s[y], 72)); assert L["2011-amc-10b-7"][1] == 72
let("p-ahsme94", "1994-ahsme-9", "D", sol([90 - x - 4 * (90 - 4 * x)], x)[x]); assert L["1994-ahsme-9"][1] == 18
s = sol([59 + 3 * y + 40 - 180, x + 59 + 2 * y - 180], x, y); let("p-pascal03", "2003-pascal-contest-17", "A", s[x]); assert s[x] == 67
# Review
let("r-amc17", "2017-amc-8-6", "D", 72); let("r-fermat09", "2009-fermat-contest-3", "C", 180 - 30 - 55)
let("r-fermat01", "2001-fermat-contest-5", "D", 2 * sp.Rational(180, 9)); let("r-ajhsme94", "1994-ajhsme-7", "B", 180 - 30 - (60 + 40))
P, Q, R = ray((0, 0), 35, 4), (0, 0), ray((0, 0), -35, 4.4); m = ray(R, 200); assert deg(ang(R, Q, m)) == 55; V["r-bend"] = deg(ang((0, 0), (1, 0), (R[0] - m[0], R[1] - m[1])))
let("r-fermat15", "2015-fermat-contest-6", "E", 180 - (90 - 68) - 55); let("r-cayley12", "2012-cayley-contest-14", "B", 50 - 30)
V["r-mbmt22"] = sp.Integer(max(c - a for a in range(1, 60) for b in range(a + 1, 90) for c in [180 - a - b] if c > b))
V["r-lehigh17"] = sp.Integer(90 + (90 - 20) // 2)
for ap in (70, 80):   # triangle APN with 55 at A; M on AN, Q on ray AP, the line QM crosses PN at R with angle PRM = 125
    a, n, p = tri(55, 180 - 55 - ap); r = (p[0] + .5 * (n[0] - p[0]), p[1] + .5 * (n[1] - p[1])); base = math.degrees(math.atan2(p[1] - r[1], p[0] - r[0]))
    m = inter(r, ray(r, base + 125), a, n); q = inter(m, r, a, p); assert abs(ang(r, p, m) - 125) < 1e-6 and abs(ang(q, a, m) + ang(n, a, p) - 70) < 1e-6
let("r-fermat03", "2003-fermat-contest-14", "A", 70)
let("r-pascal23", "2023-pascal-contest-18", "D", 180 + 100)
let("r-ajhsme95", "1995-ajhsme-13", "E", 360 - 180 - 40 - 45)
V["r-arml10"] = sp.Integer(180 - (90 - 41) - (180 - 36 - (180 - 107)))
# Challenge
a, b, c = tri(42, 65); h = (c[0], 0); assert abs((ang(c, a, h) - ang(c, h, b)) - (65 - 42)) < 1e-6; let("ch-ahsme61", "1961-ahsme-8", "B", 0)
for al in (50, 62, 70):   # directions of the legs of the path, measured at the bends
    pts, d = [(0.0, 0.0)], 180 + al
    for t, sg in ((113, 1), (100, -1), (122, 1)): pts.append(ray(pts[-1], d)); d = d + sg * (180 - t)
    pts.append(ray(pts[-1], d)); w = ang(pts[-1], pts[-2], (pts[-1][0] - 1, pts[-1][1])); assert [round(ang(pts[i], pts[i - 1], pts[i + 1])) for i in (1, 2, 3)] == [113, 100, 122]; assert abs(al + w - 135) < 1e-6
V["ch-chmmc"] = sp.Integer(135)
a, c, b = tri(74, 53); d = inter(a, half(a, b, c), b, c); e = (b[0], 0.0); X = inter(a, d, b, e); assert deg(ang(b, X, a)) == 16 and deg(ang(X, b, d)) == deg(ang(c, b, a)); V["ch-hmmt"] = deg(ang(c, b, a))
for (p, q) in ((40, 70), (35, 80)):   # d chosen so that the line from D is perpendicular to the bisector of R
    r = 180 - p - q; m = 90 - sp.Rational(r, 2); assert m == sp.Rational(p + q, 2)
let("ch-ahsme54", "1954-ahsme-37", "B", 0)
pt = {"A": (0, 0), "B": (1, 1.5), "C": (3.4, 1.6), "D": (3.9, -.1), "E": (3.2, -.9), "F": (.9, -.8)}; nb = {"A": "CD", "B": "FD", "C": "AE", "D": "AB", "E": "CF", "F": "EB"}
assert abs(sum(ang(pt[k], pt[v[0]], pt[v[1]]) for k, v in nb.items()) - 360) < 1e-6; let("ch-ahsme72", "1972-ahsme-21", "C", 4)
O, H = (0.0, 4.0), (4 * math.tan(math.radians(50)), 0.0); B = (6.0, 0.0); q = inter(H, ray(H, 40), B, ray(B, 105)); inn = math.degrees(math.atan2(H[1] - q[1], H[0] - q[0])); r = inter(q, ray(q, 210 - inn), (0, 0), (0, 1)); g = ang(r, q, (0, 99)); V["ch-lehigh11"] = deg(min(g, 180 - g))
V["ch-lehigh12"] = sp.Integer(sum(1 for t in range(1, 200) if 76 - t > 26 + t and 76 - t > 0))
finish("geometry-1/G1.1", V, L)
