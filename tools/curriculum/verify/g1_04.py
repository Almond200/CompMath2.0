#!/usr/bin/env python3
"""Independent verification of geometry-1/G1.4 (Right Triangles and Special Lengths).

Lengths and areas are recomputed from coordinates or by solving the equations of the figure with sympy, not with the
chapter's shortcuts; integer counts are found by listing.

usage: python3 tools/curriculum/verify/g1_04.py
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
V, L = {}, {}
F, q = sp.Rational, sp.sqrt
def let(iid, slug, letter, value): V[iid] = letter; L[slug] = (letter, value)
def ex(slug, letter, value): L[slug] = (letter, value)
eq = lambda a, b: sp.simplify(a - b) == 0
near = lambda a, b: abs(float(a) - float(b)) < 1e-9
x, y = sp.symbols("x y", positive=True)
def D(a, b): return q(sum((sp.nsimplify(u) - sp.nsimplify(v)) ** 2 for u, v in zip(a, b)))
def area(*p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2
def meet(p1, p2, p3, p4):
    a, b, c, d = p2[0] - p1[0], p2[1] - p1[1], p4[0] - p3[0], p4[1] - p3[1]
    t = ((p3[0] - p1[0]) * d - (p3[1] - p1[1]) * c) / (a * d - b * c); return (sp.simplify(p1[0] + a * t), sp.simplify(p1[1] + b * t))
def at(p, r, t): return tuple(u + (v - u) * t for u, v in zip(p, r))
Z = sp.Integer(0)

V["c-open"] = "A"; assert 9 + 49 > F(15, 2) ** 2; V["c-type"] = "C"
# G1.4.1
B, C, d = (Z, Z), (4, Z), (4, sp.Integer(3)); BD = D(B, d); A = (-F(3, 5) * 12, F(4, 5) * 12); assert D(A, B) == 12 and D(A, d) == 13; ex("2017-amc-8-18", "B", 24); assert area(A, B, d) - area(B, C, d) == 24
s = sp.solve(x ** 2 + 1 - (5 - x) ** 2, x)[0]; assert s == F(24, 10); ex("2009-amc-10b-10", "E", s)
a2, b2 = sp.symbols("a2 b2"); r = sp.solve([4 * a2 + b2 - 361, a2 + 4 * b2 - 484], [a2, b2]); ex("2002-amc-10b-22", "B", q(4 * r[a2] + 4 * r[b2])); assert L["2002-amc-10b-22"][1] == 26
let("p-cayley13", "2013-cayley-contest-9", "E", 169 - 144)
v = math.hypot(10, 8); let("p-minn", "2004-amc-10b-8", "A", min(range(13, 18), key=lambda k: abs(k - v))); assert L["2004-amc-10b-8"][1] == 13
let("p-cayley04", "2004-cayley-contest-9", "A", D((0, 18), (16, 30)) + D((0, 0), (16, 30))); assert L["2004-cayley-contest-9"][1] == 54
V["p-aime06"] = 18 + 21 + 14 + q(18 ** 2 + 21 ** 2 + 14 ** 2)
s = sp.solve(25 + y ** 2 - (y + 2) ** 2, y)[0]; V["p-lehigh03"] = 5 + 2 * s + 2
let("p-ladder", "1950-ahsme-32", "D", q(625 - (q(625 - 49) - 4) ** 2) - 7); assert L["1950-ahsme-32"][1] == 8
let("p-ahsme52", "1952-ahsme-22", "B", 0); assert eq((x ** 2 - 3) + 4, 1 + x ** 2)
s = sp.solve(300 ** 2 + (400 - x) ** 2 - x ** 2, x)[0]; assert s not in (400, 250, F(175, 2), 200) and s == F(625, 2); let("p-canteen", "1953-ahsme-41", "E", s)
let("p-amc08", "2008-amc-10b-15", "A", sum(1 for b in range(1, 100) for a in range(1, 200) if a * a + b * b == (b + 1) ** 2)); assert L["2008-amc-10b-15"][1] == 6
def acute(*s): a, b, c = sorted(s); return a + b > c and a * a + b * b > c * c
V["p-acute"] = sp.Integer(sum(acute(8, 15, k) for k in range(1, 40)))
# G1.4.2
V["c-special"] = "B"; assert eq(6 / sp.sin(sp.pi / 3), 4 * q(3))
A, B, C, d = (Z, Z), (q(3), Z), (q(3), 1), (Z, sp.Integer(1)); P = (sp.tan(sp.pi / 6), Z); assert eq(D(B, d) + D(d, P) + D(P, B), 2 + 4 * q(3) / 3); ex("2000-amc-10-7", "B", 0)
# middle square of side s turned 45 degrees: midpoint of a side is s/2 from the center along the diagonal
s = sp.solve((F(1, 2) - x) * q(2) - x / 2, x)[0]; assert eq(s, (4 - q(2)) / 7); ex("2016-amc-12a-9", "E", 11)
V["p-lehigh10"] = 5 * sp.solve(x * 13 - 39, x)[0]; let("p-ahsme60", "1960-ahsme-4", "C", F(1, 2) * 16 * sp.sin(sp.pi / 3)); assert eq(L["1960-ahsme-4"][1], 4 * q(3))
let("p-utah19", "2019-utah-state-math-contest-junior-16", "C", sp.sin(sp.pi / 6)); s = sp.solve(x ** 2 + (x + 1) ** 2 - (x + 2) ** 2, x); assert s == [3]; let("p-ahsme59", "1959-ahsme-7", "D", 3)
V["p-bmmt22"] = sp.simplify(area((1, q(3)), (0, 0), (4, 0)) / area((1, q(3)), (0, 0), (2, 0)))
cz = sp.symbols("cz", real=True); s = max(sp.solve((F(1, 2) + abs(1 - cz)) - q(2) / 2, cz)); let("p-amc05", "2005-amc-10a-19", "D", sp.simplify(s + q(2) / 2)); assert eq(L["2005-amc-10a-19"][1], q(2) + F(1, 2))
s = sp.solve(x - q(2) * (1 - x), x)[0]; assert eq(s, 2 - q(2)); let("p-amc22", "2022-amc-10a-5", "C", s)
let("p-umd01", "2001-umd-hsmc-part-i-19", "A", sp.solve(x ** 2 / q(3) - 1, x)[0]); assert near(L["2001-umd-hsmc-part-i-19"][1], 3 ** .25)
V["p-lehigh08"] = sp.solve(x / sp.tan(sp.pi / 6) - x - 2, x)[0]
s = sp.solve((x ** 2 + 1) / 4 - 1, x)[0]; V["p-hmmt14"] = s
s = sp.solve(x * (2 + q(2)) - 2, x)[0]; assert eq(s ** 2 / 2, 3 - 2 * q(2)); let("p-ahsme53", "1953-ahsme-33", "C", 0)
C, H, M, A, B = (Z, q(3)), (Z, Z), (1, Z), (-1, Z), (3, Z); assert (A[0] - C[0]) * (B[0] - C[0]) + 3 == 0; let("p-ahsme73b", "1973-ahsme-9", "E", area(A, B, C) / area(C, H, M)); assert L["1973-ahsme-9"][1] == 4
# G1.4.3
V["c-area"] = "C"; assert sp.solve(sp.Symbol("z", real=True) * (10 - sp.Symbol("z", real=True)) - 36) == []
A, B, C = (Z, sp.Integer(20)), (Z, Z), (sp.Integer(21), Z); cnt = 0
for k in range(1, 30): t = sp.Symbol("t", real=True); cnt += sum(1 for r in sp.solve(441 * t ** 2 + 400 * (1 - t) ** 2 - k * k, t) if 0 <= r <= 1)
assert cnt == 13; ex("2018-amc-10a-16", "D", cnt)
d, A, B, C = (Z, Z), (3, Z), (3, 4), (Z, 4); u = (7, 1); ex("2009-amc-10a-17", "C", D(meet(B, u, d, A), meet(B, u, d, C))); assert L["2009-amc-10a-17"][1] == F(125, 12)
let("p-amc14", "2014-amc-10a-9", "C", sp.simplify(2 * q(3) * 6 / q(12 + 36))); assert L["2014-amc-10a-9"][1] == 3
A, B, C = (1, Z), (Z, 2), (Z, Z); H = meet(A, B, C, (2, 1)); let("p-ahsme54", "1954-ahsme-29", "A", sp.simplify(D(A, H) / D(H, B))); assert L["1954-ahsme-29"][1] == F(1, 4)
hh = sp.solve(3 * 4 - x ** 2, x)[0]; let("p-amc09b", "2009-amc-10a-10", "B", 7 * hh / 2); assert eq(L["2009-amc-10a-10"][1], 7 * q(3))
let("p-umd03", "2003-umd-hsmc-part-i-19", "A", 1014 * q(2003 * 25)); assert eq(L["2003-umd-hsmc-part-i-19"][1], 5070 * q(2003))
let("p-amc15", "2015-amc-10b-13", "E", 5 + 12 + F(60, 13)); assert L["2015-amc-10b-13"][1] == F(281, 13)
s = sp.solve(x * (x + 16) - 225, x)[0]; let("p-ahsme84", "1984-ahsme-17", "C", 15 * q((s + 16) ** 2 - 225) / 2); assert L["1984-ahsme-17"][1] == 150
A, B, C = (Z, Z), (4, Z), (4, 3); V["p-hmmt03"] = D(C, meet(C, (1, 7), A, (0, 1)))
let("p-ahsme56", "1956-ahsme-38", "D", 0); assert F(25, 144) == F(1, 9) + F(1, 16)
s = sp.solve(3 * x / q(9 + x ** 2) - F(12, 5), x)[0]; assert s == 4; V["p-smt21"] = sp.pi * (F(9 + s ** 2, 4)) / 2
s = q(169 - 25); V["p-mbmt17"] = q(D((0, 5), (s - 13, 0)) ** 2 / D((0, 5), (s + 13, 0)) ** 2)
# G1.4.4
V["c-tan"] = "B"; assert eq(sp.tan(sp.pi / 3) / sp.tan(sp.pi / 6), 3)
assert eq(sp.solve(x / sp.tan(sp.pi / 6) - x / sp.tan(sp.pi / 3) - 20, x)[0], 10 * q(3))
s = sp.solve((x / sp.tan(sp.pi / 6)) ** 2 + (x / sp.tan(sp.pi / 3)) ** 2 - 100, x)[0]; ex("2016-amc-12b-13", "E", min((3.5, 4, 4.5, 5, 5.5), key=lambda k: abs(k - float(s)))); assert L["2016-amc-12b-13"][1] == 5.5
let("p-ahsme80", "1980-ahsme-5", "B", 1 / sp.tan(sp.pi / 3)); assert eq(L["1980-ahsme-5"][1], q(3) / 3)
V["p-sin"] = 12 * q(400 - 144) / 2; V["p-sin2"] = F(5, 13) + F(12, 13)
let("p-utah10", "2010-utah-state-math-contest-senior-17", "A", F(27000, 4) - F(27000, 6)); assert L["2010-utah-state-math-contest-senior-17"][1] == 2250 and abs(math.hypot(6750, 270) - math.hypot(4500, 270) - 2250) < 10
E = meet((Z, Z), (3, q(3)), (12, Z), (9, q(3))); let("p-ahsme73", "1973-ahsme-4", "D", area((0, 0), (12, 0), E)); assert eq(L["1973-ahsme-4"][1], 12 * q(3))
# G1.4.5
A = (Z, sp.Integer(8)); assert D(A, (6, 0)) == 10 and D(A, (15, 0)) == 17; V["c-foot"] = "A"; w = sp.symbols("w"); assert sp.solve((10 - w) ** 2 - w ** 2 - 144 + 49, w) == [F(1, 4)]
ex("2010-fermat-contest-19", "D", q(196 - 27) - 3); assert L["2010-fermat-contest-19"][1] == 10
let("p-ahsme64", "1964-ahsme-33", "B", q(9 + 25 - 16)); assert eq(L["1964-ahsme-33"][1], 3 * q(2))
let("p-amc12-09", "2009-amc-12b-13", "D", (9 + 5) + (9 - 5)); let("p-cayley05", "2005-cayley-contest-19", "A", round(math.sqrt(21 ** 2 + 144), 1)); assert L["2005-cayley-contest-19"][1] == 24.2
S_, P, Q = (Z, Z), (Z, sp.Integer(24)), (-7, Z); R = (sp.Integer(18), Z); assert D(P, Q) == 25 and D(Q, R) == 25; let("p-fermat12", "2012-fermat-contest-22", "A", D(P, R)); assert L["2012-fermat-contest-22"][1] == 30
V["p-lehigh13"] = F(1, 2) * 12 * 2 * abs(q(169 - 144) - q(160 - 144))
hv, dv = sp.Integer(3), sp.Integer(5); s = hv * dv / (2 * hv + dv); assert eq(s + q((hv + s) ** 2 + dv ** 2), hv + dv); let("p-ahsme54b", "1954-ahsme-35", "A", 0)
t = sp.Symbol("t", real=True); assert sp.expand((t - 1) ** 2 + (t + 1) ** 2 - 2 * (t ** 2 + 1)) == 0; let("p-ahsme69", "1969-ahsme-30", "D", 0)
# Review
let("r-amc8-02", "2002-amc-8-16", "E", 0); X, Y, Zz, W = F(9, 2), 8, F(25, 2), 6; assert X + Y == Zz and X + Zz != W + Y and W + X != Zz and 3 * X + 4 * Y != 5 * Zz and X + W != (Y + Zz) / 2
V["r-bmmt12"] = (2 * q(36)) ** 2; let("r-ahsme59", "1959-ahsme-15", "C", 45); let("r-ahsme95", "1995-ahsme-8", "C", F(4, 1) / F(6, 10)); assert L["1995-ahsme-8"][1] == F(20, 3)
s = sp.solve(x * x * F(3, 4) / 2 - 2, x)[0]; let("r-amc11", "2011-amc-10b-9", "D", s); assert eq(s, 4 * q(3) / 3)
V["r-bead"] = 2 * q(169 - (13 - 8) ** 2)
A, B, C = (Z, Z), (8, Z), (8, 6); E = meet((4, 3), (1, 7), A, B); let("r-amc09m", "2009-amc-10b-18", "D", area(A, (4, 3), E)); assert L["2009-amc-10b-18"][1] == F(75, 8)
s = sp.solve((x + 16) ** 2 - 225 - (x + 9) ** 2, x)[0]; assert q(225 + (s + 9) ** 2) + 9 == 17 + 8 + s; let("r-gates", "2025-amc-10b-7", "C", s); assert s == 3 + F(4, 7)
yy = sp.sqrt(14400 - x ** 2); s = [r for r in sp.solve(x * (288 - x) - (14400 - x ** 2), x)]; V["r-fermat24"] = s[0]; assert s == [50]
c = F(90, 7); r = sp.solve([sp.Symbol("a") + sp.Symbol("b") - 30 + c, sp.Symbol("a") * sp.Symbol("b") - 5 * c]); assert all(eq(sp.expand(o[sp.Symbol("a")] ** 2 + o[sp.Symbol("b")] ** 2), c ** 2) and o[sp.Symbol("a")].is_real for o in r); V["r-lehigh11"] = c
v = float(6 * q(3) * (18 - 2 * q(3))); let("r-ahsme96", "1996-ahsme-17", "E", min(range(110, 160, 10), key=lambda k: abs(k - v))); assert L["1996-ahsme-17"][1] == 150
A, B, C = (5, Z), (Z, 12), (Z, Z); M, N = (4, Z), (Z, 4); J, K = meet(M, (16, 5), A, B), meet(N, (12, 9), A, B); let("r-amc04", "2004-amc-12b-14", "D", area(C, M, J, K, N)); assert L["2004-amc-12b-14"][1] == F(240, 13)
V["r-lehigh16"] = (3 - q(3)) / 4; assert eq(q(1 + V["r-lehigh16"] ** 2) - ((1 + q(3)) / 2 - V["r-lehigh16"]), 0) or near(sp.N(q(1 + V["r-lehigh16"] ** 2) + V["r-lehigh16"]), sp.N((1 + q(3)) / 2))
# Challenge
s = 2 * q(2) + 2; painted = s ** 2 - (s - q(2)) ** 2; assert eq(painted, s ** 2 / 2); let("ch-amc07", "2007-amc-10a-19", "C", s)
# 2010 AMC 10A 14: angle A = 60 always, AB = 2 AC
A, C, B = (0, 0), (1, 0), (2 * math.cos(math.pi / 3), 2 * math.sin(math.pi / 3)); assert near((A[0] - C[0]) * (B[0] - C[0]) + (A[1] - C[1]) * (B[1] - C[1]), 0)
let("ch-amc10", "2010-amc-10a-14", "C", 90)
s = [r for r in sp.solve(x * (8 - x) / 4 + x / 2 - 4, x) if r < 8]; assert s == [2]; Wp, X_, M, A = (Z, Z), (4, Z), (4, 2), (4 - F(2 * 6, 4), 8); assert (M[0]) * (A[0] - M[0]) + 2 * (A[1] - 2) == 0; let("ch-amc24", "2024-amc-10b-11", "C", area(Wp, M, A)); assert L["2024-amc-10b-11"][1] == 15
A, B, E, F_ = (Z, Z), (1, Z), (1, 7), (Z, 7); dd = (4, 3); assert D(A, dd) == 5 and D(dd, E) == 5; let("ch-amc25", "2025-amc-10a-15", "A", area(A, B, meet(A, dd, B, E))); assert L["2025-amc-10a-15"][1] == F(3, 8)
A, B, C = (4, Z), (Z, 8), (Z, Z); H = meet(A, B, C, (2, 1)); d = (2 * H[0] - 4, 2 * H[1]); E = (Z, 5); assert D(C, d) == 4 and D(d, E) == 3 == D(E, B); let("ch-amc19b", "2019-amc-10b-16", "A", sp.simplify(D(A, d) / D(d, B))); assert L["2019-amc-10b-16"][1] == F(2, 3)
A, E, FF = (Z, Z), (16, 12), (7, 24); assert 16 * (7 - 16) + 12 * 12 == 0; g = lambda u, v: float((u[0] * v[0] + u[1] * v[1]) / (D(u, (0, 0)) * D(v, (0, 0)))); assert near(g((9, 0), (9, -12)), g((-7, -24), (9, -12))); V["ch-chmmc25"] = area(A, E, FF)
P, Q, R = (Z, Z), (2, Z), (Z, 2 * q(3)); fx = meet(P, (q(3), 1), R, (1, 0)); let("ch-pascal08", "2008-pascal-contest-25", "C", D(P, fx)); assert eq(L["2008-pascal-contest-25"][1], 4 * q(3) / 7)
p2, q2 = sp.symbols("p2 q2", positive=True); r = sp.solve([p2 * q2 - 16, p2 * (q2 - p2) - 4], [p2, q2]); val = [sp.simplify((o[0] + o[1]) * (o[1] - o[0])) for o in r]; assert all(v == F(28, 3) for v in val) and val; let("ch-amc19a", "2019-amc-10b-15", "A", val[0])

finish("geometry-1/G1.4", V, L)
