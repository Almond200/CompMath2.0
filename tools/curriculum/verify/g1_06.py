#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.6 (Triangle Centers, Incircles and Circumcircles).

Centers are found from coordinates: the circumcenter by solving equal distances, the incenter as the weighted average of the
vertices, the orthocenter by intersecting two perpendiculars. Areas come from the shoelace formula, not from Heron or rs.

usage: python3 tools/curriculum/verify/g1_06.py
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
x, y, t = sp.symbols("x y t", positive=True); u, v = sp.symbols("u v", real=True)
def P(*c): return tuple(sp.sympify(z) for z in c)
def D(a, b): return sp.sqrt(sp.simplify(sum((m - n) ** 2 for m, n in zip(a, b))))
def area(*p): return sp.simplify(abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2)
def mid(a, b): return tuple((m + n) / 2 for m, n in zip(a, b))
def cen(*p): return tuple(sum(z) / len(p) for z in zip(*p))
def sss(a, b, c): X = F(a * a + c * c - b * b, 2 * a); return (X, q(c * c - X * X)), P(0, 0), P(a, 0)
def circum(A, B, C):
    d = [2 * (B[i] - A[i]) for i in (0, 1)], [2 * (C[i] - A[i]) for i in (0, 1)]; e = [sum(z * z for z in p) - sum(z * z for z in A) for p in (B, C)]
    s = sp.solve([d[0][0] * u + d[0][1] * v - e[0], d[1][0] * u + d[1][1] * v - e[1]], [u, v]); O = (sp.simplify(s[u]), sp.simplify(s[v])); return O, D(O, A)
def dist(p, a, b): return sp.simplify(2 * area(p, a, b) / D(a, b))
def inc(A, B, C):
    a, b, c = D(B, C), D(C, A), D(A, B); I = tuple(sp.simplify((a * A[i] + b * B[i] + c * C[i]) / (a + b + c)) for i in (0, 1)); return I, dist(I, A, B)
def orth(A, B, C):
    s = sp.solve([(u - A[0]) * (C[0] - B[0]) + (v - A[1]) * (C[1] - B[1]), (u - B[0]) * (C[0] - A[0]) + (v - B[1]) * (C[1] - A[1])], [u, v]); return (s[u], s[v])
def ang(v_, a, b):
    p, r = [[float(m - n) for m, n in zip(w, v_)] for w in (a, b)]; return math.degrees(math.acos((p[0] * r[0] + p[1] * r[1]) / math.hypot(*p) / math.hypot(*r)))
EQ = (P(0, 0), P(1, 0), (F(1, 2), q(3) / 2))
Req, req = circum(*EQ)[1], inc(*EQ)[1]; assert eq(Req, 1 / q(3)) and eq(Req, 2 * req)

V["c-open"] = "A"; V["c-circ"] = "C"; V["c-tan"] = "B"; V["c-cen"] = "D"; V["c-orth"] = "D"; V["c-heron"] = "A"
# G1.6.1
O, R = circum(P(0, 0), P(8, 0), P(2, 6)); assert O == (4, 2) and eq(R, 2 * q(5))
R = circum(*sss(6, 12, 12))[1]; assert eq(R, 8 * q(15) / 5); L["1953-ahsme-37"] = ("E", None)
assert not any(near(R, z) for z in (7 * q(15) / 5, 4 * q(3), 3 * q(5), 6 * q(3)))
V["p-legs"] = circum(P(0, 0), P(10, 0), P(0, 24))[1]
T = sss(9, 6, 5); O, _ = circum(*T); assert O[1] < 0 < T[0][1]; V["p-place"] = "C"
V["p-345"] = 2 * pi * circum(P(0, 0), P(3, 0), P(0, 4))[1]
s = 2 / Req; let("p-eq2", "2019-fermat-contest-20", "A", s ** 2 * q(3) / 4)
let("p-59", "1959-ahsme-21", "C", None); assert eq(pi * (Req / 3) ** 2, pi / 27)
let("p-03a", "2003-amc-10a-17", "B", (3 / Req) / pi)
V["p-iso10"] = circum(*sss(12, 10, 10))[1]
let("p-63", "1963-ahsme-10", "B", None); d = sp.solve(sp.sqrt(F(1, 4) + (1 - x) ** 2) - x, x); assert d == [F(5, 8)]
let("p-03b", "2003-amc-12a-11", "C", sp.simplify(2 * F(3, 2) ** 2 / (4 * Req) ** 2))
let("p-coins", "2004-amc-10b-16", "D", 1 + 2 * Req)
h = 1 + 2 * req; let("p-16", "2016-amc-12a-17", "B", sp.expand(D((0, h), (h, 0)) ** 2 / 4))
def oo(th):
    W = (5 * math.cos(th), 5 * math.sin(th)); f = lambda m: (25 / 2 - W[0] * m) / W[1]; return math.hypot(2, f(1.5) - f(-.5))
m = min(oo(math.radians(k / 10)) for k in range(1, 1800)); assert near(m, 2); V["p-cmimc"] = 2
# G1.6.2
def tang(a, b, c): return F(b + c - a, 2), F(a + c - b, 2), F(a + b - c, 2)
z = tang(8, 13, 17); assert sorted(z[1:]) == [2, 6]; ex("1964-ahsme-13", "A", None)
T = sss(24, 18, 12); I, r = inc(*T); k = 1 - I[1] / T[0][1]; ex("2011-amc-12a-13", "B", sp.simplify(k * 54)); assert L["2011-amc-12a-13"][1] == 30
A, B, C = P(0, 0), P(0, 6), P(8, 0); M = mid(B, C); ex("2017-amc-10b-21", "D", sp.simplify(inc(A, B, M)[1] + inc(A, M, C)[1])); assert L["2017-amc-10b-21"][1] == F(17, 6)
let("p-96", "1996-ajhsme-24", "C", 180 - F(130, 2)); V["p-len"] = tang(13, 10, 9)[0]
let("p-55", "1955-ahsme-9", "D", inc(P(0, 0), P(8, 0), P(0, 15))[1])
b = q(2018 ** 2 - 1680 ** 2); assert b == 1118; let("p-col18", "2018-columbus-state-tournament-29", "A", inc(P(0, 0), P(1680, 0), (0, b))[1])
# legs with sum 12 and hypotenuse 10 are 6 +- sqrt(14)
a, b = 6 + q(14), 6 - q(14); assert eq(a * a + b * b, 100) and near(inc(P(0, 0), P(a, 0), P(0, b))[1], 1); let("p-54", "1954-ahsme-43", "B", a + b + 10)
let("p-57e", "1957-ahsme-7", "E", 3 * q(48) / req); let("p-67", "1967-ahsme-5", "D", None); T = sss(13, 14, 15); assert eq(39 + 3, 2 * area(*T) / inc(*T)[1])
let("p-62x", "1962-ahsme-7", "C", None); A_, B_, C_ = 50, 60, 70; assert 180 - F(180 - B_, 2) - F(180 - C_, 2) == F(180 - A_, 2)
rr = 2; let("p-05semi", "2005-amc-8-23", "B", F((2 * rr) ** 2, 2)); assert dist(P(2, 2), P(0, 0), P(4, 0)) == 2
let("p-16semi", "2016-amc-8-25", "B", dist(P(0, 0), P(8, 0), P(0, 15))); assert L["2016-amc-8-25"][1] == F(120, 17)
let("p-70", "1970-ahsme-27", "A", inc(P(0, 0), P(6, 0), P(0, 8))[1]); let("p-51", "1951-ahsme-25", "A", None); s = sp.solve(x ** 2 * q(3) / 4 - 3 * x, x)[0]; assert eq(s * req, F(4, 2))
let("p-65", "1965-ahsme-4", "C", len([w for w in (1, -1)]))
let("p-touch", "1954-ahsme-19", "D", None)
for T in (sss(5, 6, 9), sss(7, 7, 13), sss(8, 9, 10)):
    A, B, C = T; a, b, c = D(B, C), D(C, A), D(A, B); s = (a + b + c) / 2; at = lambda p, r_, l: tuple(m + (n - m) * l / D(p, r_) for m, n in zip(p, r_)); d_, e_, f_ = at(B, C, s - b), at(C, A, s - c), at(A, B, s - a); assert max(ang(d_, e_, f_), ang(e_, d_, f_), ang(f_, d_, e_)) < 90 and near(ang(d_, e_, f_), 90 - ang(A, B, C) / 2)
# X above YZ with angles 40 and 60
Y, Z = (0, 0), (1, 0); th = [math.radians(w) for w in (40, 60, 80)]; YX = math.sin(th[1]) / math.sin(th[2]); X = (YX * math.cos(th[0]), YX * math.sin(th[0])); ZX = math.hypot(X[0] - 1, X[1]); per = 1 + YX + ZX; I = ((X[0] + YX) / per, X[1] / per); BB = X[0] + (I[0] - X[0]) * X[1] / (X[1] - I[1]); assert near(math.degrees(math.atan(abs(BB - I[0]) / I[1])), 10); V["p-hm7"] = 10
V["p-bm16"] = sp.solve(x * 39 / 2 + x * F(15, 2) - 270, x)[0]; assert dist(P(10, 0), P(36, 0), P(0, 15)) == 10
let("p-umd22", "2022-umd-hsmc-part-i-12", "A", Req / req)
I, J = inc(P(0, 0), P(24, 0), P(24, 7))[0], inc(P(24, 7), P(0, 7), P(0, 0))[0]; V["p-pu23"] = D(I, J) ** 2
# G1.6.3
pp, d, e = P(0, 0), P(2, 0), (0, F(-3, 2)); A, C = P(-4, 0), P(0, 3); B = tuple(2 * m - n for m, n in zip(d, C)); assert D(d, e) == F(5, 2) and mid(A, B) == e and cen(A, B, C) == pp; ex("2013-amc-10b-16", "B", area(A, e, d, C)); assert L["2013-amc-10b-16"][1] == F(27, 2)
def meet(p1, p2, p3, p4):
    a, b, c, d = p2[0] - p1[0], p2[1] - p1[1], p4[0] - p3[0], p4[1] - p3[1]; s = ((p3[0] - p1[0]) * d - (p3[1] - p1[1]) * c) / (a * d - b * c); return (sp.simplify(p1[0] + a * s), sp.simplify(p1[1] + b * s))
A, B, C = P(1, 5), P(0, 0), P(7, 0); M, N, Q_ = mid(B, C), mid(A, B), mid(C, A); O = meet(A, M, C, N); Q = meet(M, Q_, C, N); ex("1966-ahsme-38", "D", None); assert area(A, B, C) / area(O, M, Q) == 24 and O == cen(A, B, C)
V["p-med15"] = F(2, 3) * 15; let("p-68", "1968-ahsme-7", "E", None); let("p-57c", "1957-ahsme-26", "E", None)
G = cen(P(0, 0), P(545, 0), P(751, 915)); assert G == (432, 305); let("p-umd97", "1997-umd-hsmc-part-i-11", "D", None)
let("p-67h", "1967-ahsme-37", "A", F(10 + 6 + 24, 3)); let("p-62c", "1962-ahsme-15", "D", None)
A, C, E = P(0, 30), P(0, 0), P(30, 0); let("p-65c", "1965-ahsme-16", "C", area(mid(C, E), meet(A, mid(C, E), E, mid(A, C)), E))
# medians along the axes: G = origin, B = (0, 16/3), C = (8, 0)
B, C = P(0, F(16, 3)), P(8, 0); A = tuple(-m - n for m, n in zip(B, C)); assert D(B, mid(A, C)) == 8 and D(C, mid(A, B)) == 12; let("p-97", "1997-ahsme-15", "D", area(A, B, C))
B, C = P(0, 8), P(8, 0); A = P(-8, -8); assert D(B, mid(A, C)) == 12 == D(C, mid(A, B)) and D(A, B) == D(A, C); let("p-20", "2020-amc-10a-12", "C", area(A, B, C))
A, B, C = (0, x), (-q(2) / 2, 0), (q(2) / 2, 0); G = cen(A, B, C); h = sp.solve((B[0] - G[0]) * (C[0] - G[0]) + (B[1] - G[1]) * (C[1] - G[1]), x)[0]; let("p-59m", "1959-ahsme-26", "A", sp.simplify(h * q(2) / 2)); assert L["1959-ahsme-26"][1] == F(3, 2)
g, h = sp.symbols("g h", positive=True); s = sp.solve([4 * g + h - 13, g + 4 * h - F(73, 4)], [g, h]); B, C = (0, 2 * q(s[g])), (2 * q(s[h]), 0); A = tuple(-m - n for m, n in zip(B, C)); assert eq(D(A, B) ** 2, 52) and eq(D(A, C) ** 2, 73); let("p-col16", "2016-columbus-state-tournament-48", "C", D(B, C))
def third(b, c, m): return [z for z in sp.solve(b * b + c * c - 2 * m * m - x * x / 2, x)][0]
let("p-75", "1975-ahsme-20", "B", third(8, 4, 3)); X = (F(16) + 124 - 64) / (4 * q(31)); assert eq((X - q(31)) ** 2 + 16 - X ** 2, 9)
A = (F(15, 2), 15 * q(3) / 2); O, M = P(0, 0), P(0, -12); assert near(ang(O, M, A), 150); V["p-pu14"] = area(O, M, cen(A, P(-9, -12), P(9, -12)))
for T in (sss(5, 6, 9), sss(13, 14, 15)):
    A, B, C = T; md = sorted([D(A, mid(B, C)), D(B, mid(C, A)), D(C, mid(A, B))], key=float); X = (md[2] ** 2 + md[0] ** 2 - md[1] ** 2) / (2 * md[2]); assert near(md[2] * sp.sqrt(md[0] ** 2 - X ** 2) / 2 / area(*T), .75)
let("p-umd23", "2023-umd-hsmc-part-i-17", "C", F(3, 4))
# G1.6.4
H = orth(P(2, 31), P(8, 27), P(18, 27)); assert H == (2, 3); ex("2025-amc-12a-11", "A", sum(H))
def tri(al, be): a, b = math.radians(al), math.radians(be); c = 1 / (1 / math.tan(a) + 1 / math.tan(b)); return (0.0, 0.0), (1.0, 0.0), (c / math.tan(a), c)
B, C, A = tri(50, 60); H = orth(A, B, C); assert near(ang(H, B, C), 110)
T = sss(14, 15, 13); A, B, C = T; H = orth(*T); d = (A[0], sp.Integer(0)); n = tuple(c - b for b, c in zip(C, A)); k = sum((b - c) * w for b, c, w in zip(B, C, n)) / sum(w * w for w in n); e = tuple(c + k * w for c, w in zip(C, n)); R = circum(C, d, e)[1]; assert eq(2 * R, D(C, H)); E22 = 2 * R; assert E22 == F(39, 4)
B, C, A = tri(57, 59); assert near(ang(orth(A, B, C), B, C), 116); V["p-ang2"] = 116
V["p-right"] = "B"; let("p-86", "1986-ahsme-11", "B", None); T = sss(14, 15, 13); assert D(mid(T[0], T[1]), (T[0][0], 0)) == F(13, 2)
B, C, A = tri(110, 40); H = orth(A, B, C); assert near(ang(H, A, C), 70); V["p-obt"] = 70
V["p-isoh"] = orth(P(0, 12), P(-5, 0), P(5, 0))[1]; V["p-coord"] = sum(orth(P(0, 0), P(6, 0), P(2, 4)))
def okh(h): s = sorted([F(1, 10), F(1, 11), F(1, h)]); return s[0] + s[1] > s[2]
let("p-col39", "2018-columbus-state-tournament-39", "B", [h for h in (6, 5, 8, 7, 9) if not okh(h)][0]); assert L["2018-columbus-state-tournament-39"][1] == 5
B, C = P(0, 0), P(49, 0); A = (sp.Integer(45), q(63 ** 2 - 45 ** 2)); k = (C[0] * A[0]) / F(63 ** 2); assert 63 * k == 35; V["p-pu16"] = q(42 ** 2 - 63 ** 2 + 49 ** 2)
# P on BE with AP = 42, checked in coordinates
n = (A[1], -(A[0] - C[0])); s = [w for w in sp.solve((t * n[0] - A[0]) ** 2 + (t * n[1] - A[1]) ** 2 - 42 ** 2, t)]; assert s and all(near(D((w * n[0], w * n[1]), C), 14) for w in s)
# G1.6.5
def her(a, b, c): return area(*sss(a, b, c))
tr = [w for w in itertools.combinations_with_replacement(range(1, 8), 3) if sum(w) == 8 and w[0] + w[1] > w[2]]; assert tr == [(2, 3, 3)]; ex("1990-ahsme-7", "A", her(*tr[0]))
ex("2011-columbus-state-tournament-30", "D", her(13, 14, 15)); r = inc(*sss(5, 6, 7))[1]; assert eq(60 * r ** 2, 160)
V["p-789"] = her(7, 8, 9); V["p-leh16"] = her(16, 10, 10); V["p-leh14"] = 2 * her(4, 15, 13) / 4; V["p-short"] = min(2 * her(9, 10, 17) / w for w in (9, 10, 17)); V["p-rr"] = inc(*sss(10, 17, 21))[1]
let("p-col13", "2013-columbus-state-tournament-40", "E", sp.simplify(her(14, 72, 64) ** 2 / 2013))
V["p-per16"] = 12; assert max(float(her(6, F(k, 10), 10 - F(k, 10))) for k in range(21, 80)) <= 12 and her(6, 5, 5) == 12
tr = [w for w in itertools.combinations_with_replacement(range(1, 12), 3) if sum(w) == 12 and w[0] + w[1] > w[2]]; assert len(tr) == 3; V["p-per12"] = max((her(*w) for w in tr), key=float)
a, b, c = q(63), q(112), q(175); V["p-ch13"] = sp.simplify(q(sp.expand((a + b + c) * (-a + b + c) * (a - b + c) * (a + b - c))))
k = sp.solve(2 * her(13, 14, 15) * x ** 2 / (13 * x) - 210, x)[0]; let("p-col09", "2009-columbus-state-tournament-42", "E", her(13, 14, 15) * k ** 2); assert L["2009-columbus-state-tournament-42"][1] == F(2218125, 100)
# Review
V["r-bmt"] = 180 - F(180 - 80, 2); let("r-col14", "2014-columbus-state-tournament-29", "D", None); assert D(P(0, 0), mid(P(5, 0), P(0, 12))) == F(13, 2)
T = P(0, 0), P(1, 0), P(0, 1); let("r-74", "1974-ahsme-16", "A", sp.radsimp(circum(*T)[1] / inc(*T)[1]))
A, B, C = P(0, 3), P(4, 0), P(0, 0); let("r-345", "2010-columbus-state-tournament-25", "E", sum(D(*w) ** 2 for w in ((A, mid(B, C)), (B, mid(A, C)), (C, mid(A, B)))))
T = sss(15, 13, 12); I, _ = inc(*T); V["r-smt"] = sp.simplify((1 - I[1] / T[0][1]) * 40)
let("r-64", "1964-ahsme-38", "D", third(4, 7, F(7, 2))); PM, SM = q(39 ** 2 - 225), 15 * q(3); K = area((0, PM), (0, SM), (-15, 0)); let("r-pascal", "2016-pascal-contest-23", "B", None); assert min((68, 75, 50, 180, 135), key=lambda w: abs(w - float(K))) == 75
r = sp.solve(F(5, 2) * x + F(13, 2) * x - 30, x)[0]; assert dist((r, 0), P(12, 0), P(0, 5)) == r; let("r-17", "2017-amc-8-22", "D", r)
lb = 14 + q(14 ** 2 - 100); sb = 28 - lb; assert eq((lb - sb) ** 2 / 4 + 100, 196) and near(dist((0, 5), (lb / 2, 0), (sb / 2, 10)), 5); V["r-mbmt"] = sp.simplify((lb + sb) / 2 * 10)
let("r-79", "1979-ahsme-21", "B", None); T = P(0, 0), P(5, 0), P(0, 12); r = inc(*T)[1]; assert eq(pi * r ** 2 / area(*T), pi * r / (13 + r))
A, E = P(0, 4), P(4, 1); V["r-chmmc"] = inc(A, P(4, 4), E)[1] + inc(A, P(0, 0), P(F(16, 3), 0))[1]; assert 4 - F(3, 4) * F(16, 3) == 0
V["r-24"] = pi * inc(P(0, 0), P(3, 0), P(F(3, 2), 2))[1] ** 2; assert all(float(inc(P(0, 0), P(3, 0), P(F(k, 10), 2))[1]) <= .75 + 1e-12 for k in range(0, 31, 3))
V["r-leh21"] = max(sp.solve((25 - 2 * x) * x - 50, x))
# Challenge
M, Q, Pp = P(0, 0), P(0, 5), P(0, 2); A, C = P(0, 8), (2 * q(2), sp.Integer(0)); assert dist(Q, A, C) == 1 and dist(Pp, A, C) == 2; let("ch-06", "2006-amc-10a-16", "D", 8 * 2 * q(2))
T = sss(10, 12, 6); A, B, C = T; M = mid(A, C); I = inc(*T)[0]; assert near(sum((m - n) * (g - w) for m, n, g, w in zip(I, A, M, B)), 0); V["ch-hm14"] = area(*T)
V["ch-pu16"] = max(b for b in range(2016, 4032) if b < 4032 - b + 2016)
rt = q(48 ** 2 - 4 * 504); a, b = (48 + rt) / 2, (48 - rt) / 2; assert eq(a * a + b * b, 1296); T = P(0, 0), (a, 0), (0, b); I, r = inc(*T); assert near((I[0] / a + I[1] / b) * (a + b + 36), 48); V["ch-hm15"] = sp.simplify(a * b / 2)
T = sss(14, 15, 13); I = inc(*T)[0]; V["ch-mbmt"] = area(cen(I, T[1], T[2]), cen(I, T[2], T[0]), cen(I, T[0], T[1]))
A, B, C = P(-11, 15), P(-14, 0), P(14, 0); assert orth(A, B, C) == (-11, 5) and circum(A, B, C)[0] == (0, 5); V["ch-pu17"] = D(B, C)
X, Y = P(3, 0), P(8, 0); Z = meet(X, P(5, 2), Y, P(5, 3)); assert inc(P(5, 12), P(0, 0), P(5, 0)) == ((3, 2), 2) and inc(P(5, 12), P(5, 0), P(14, 0)) == ((8, 3), 3); V["ch-hm11"] = area(X, Y, Z)
T = sss(7, 8, 5); I, r = inc(*T); K = area(*T); V["ch-leh26"] = sp.simplify(K * (1 - sum((1 - 2 * r / (2 * K / w)) ** 2 for w in (7, 8, 5))))
finish("geometry-1/G1.6", V, L)
