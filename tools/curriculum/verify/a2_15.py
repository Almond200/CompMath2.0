#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.15 (Introduction to Trigonometry).

Exact values are recomputed by sympy (sin, cos, tan of rational multiples of pi, simplified and compared); every
geometric configuration is rebuilt in coordinates and measured numerically to 30 digits (mpmath), so that a
value read from a figure in the chapter is checked against the figure rather than against the chapter's own
reasoning; equations in an acute angle are solved by scanning (0, 90) degrees for sign changes; letter answers
are decided by evaluating every choice. The Examples, which have no answer box, are checked against the stored
live keys. The shared end (verify/common.py) compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_15.py
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
import mpmath as mp

mp.mp.dps = 30
V, LETTER, KEYS = {}, {}, live_keys()
R, S, pi = sp.Rational, sp.sqrt, sp.pi

def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v

def same(a, b): return sp.simplify(a - b) == 0
def D(x): return mp.mpf(x) * mp.pi / 180                    # degrees to radians
def near(a, b, tol=mp.mpf(10) ** -20): return abs(mp.mpf(a) - mp.mpf(b)) < tol
def num(e): return mp.mpf(sp.N(e, 40))
def roots_acute(f, step=mp.mpf("0.01")):
    """Acute angles (degrees) where f changes sign, refined by bisection."""
    out, a = [], step
    while a + step < 90:
        b = a + step
        if f(a) == 0 or f(a) * f(b) < 0:
            out.append(mp.findroot(f, (a, b), solver="bisect"))
        a = b
    return out
def letter(slug, choices, value, tol=mp.mpf(10) ** -15):
    """The unique choice equal to value."""
    hits = [L for L, c in choices.items() if abs(num(c) - mp.mpf(value)) < tol]
    assert len(hits) == 1, (slug, hits); return hits[0]

# ---- Opening and A2.15.1 ----
V["open-ratio"] = R(3, 5) * 15                                     # 9
th = mp.atan(mp.mpf(8) / 15)                                        # the smaller angle of the 8-15-17 triangle
assert near(1 / mp.cos(th), mp.mpf(17) / 15); V["c-ratio"] = R(17, 15)
# 1983 AHSME 5: sin A = 2/3, so tan B = cot A
A_ = mp.asin(mp.mpf(2) / 3); tb = mp.tan(mp.pi / 2 - A_)
assert letter("1983-ahsme-5", {"A": R(3, 5), "B": S(5) / 3, "C": 2 / S(5), "D": S(5) / 2, "E": R(5, 3)}, tb) == "D" == key("1983-ahsme-5")
# 1972 AHSME 20: tan x = 2ab/(a^2-b^2), x acute, so sin x = 2ab/(a^2+b^2) (choice E) for several (a, b)
for a, b in ((mp.mpf(3), mp.mpf(1)), (mp.mpf(5), mp.mpf(2)), (mp.mpf("2.7"), mp.mpf("0.4"))):
    x_ = mp.atan(2 * a * b / (a * a - b * b))
    vals = {"A": a / b, "B": b / a, "C": mp.sqrt(a * a - b * b) / (2 * a), "D": mp.sqrt(a * a - b * b) / (2 * a * b), "E": 2 * a * b / (a * a + b * b)}
    assert [L for L, v in vals.items() if near(v, mp.sin(x_))] == ["E"]
assert key("1972-ahsme-20") == "E"
# 2006 Lehigh 11: legs 2 and sqrt 5, the smallest angle is opposite 2
al = mp.atan(2 / mp.sqrt(5)); assert al < mp.atan(mp.sqrt(5) / 2)
assert near(mp.cos(al), mp.sqrt(5) / 3); V["p-lehigh06"] = S(5) / 3
# own: right angle at C, cot A = 2, altitude from C is 2: C = (0,0), A = (2a, 0), B = (0, a); altitude = 2a/sqrt5
a = mp.sqrt(5); Ax, By = 2 * a, a
assert near(1 / mp.tan(mp.atan2(By, Ax)), 2) and near(Ax * By / mp.hypot(Ax, By), 2)
V["pp-alt"] = sp.nsimplify(float(mp.hypot(Ax, By))); assert V["pp-alt"] == 5

# ---- A2.15.2 ----
assert same(sp.tan(pi / 12), 2 - S(3)) and same(sp.sin(pi / 12), (S(6) - S(2)) / 4) and same(sp.cos(pi / 12), (S(6) + S(2)) / 4)
assert same(sp.sin(pi / 10), (S(5) - 1) / 4) and same(sp.cos(pi / 5), (S(5) + 1) / 4)
# the 15-degree construction (thm-half, figure half): C = (0,0), B = (0,1), A = (-sqrt3, 0), D = (-sqrt3 - 2, 0)
Dx = -mp.sqrt(3) - 2; assert near(mp.atan2(1, -Dx), D(15)) and near(mp.hypot(Dx, 1), mp.sqrt(6) + mp.sqrt(2))
# thm-half in general: tan(t/2) = sin t / (1 + cos t) for many acute t
for t in range(1, 90, 7): assert near(mp.tan(D(t) / 2), mp.sin(D(t)) / (1 + mp.cos(D(t))))
V["c-75"] = sp.tan(5 * pi / 12); assert same(V["c-75"], 2 + S(3))
# 2015 Lehigh 20
t15 = mp.tan(D(15)); val = (1 / t15 ** 2 - t15 ** 2) / (2 + 1 / t15 ** 2 + t15 ** 2)
assert near(val, mp.sqrt(3) / 2) and key("2015-lehigh-math-contest-20") == "sqrt(3)/2"
# 2019 UMD 16: square A(0,0) B(1,0) C(1,1) D(0,1), E = (1, t), F = (t, 1), AE = EF
tt = mp.findroot(lambda t: (1 + t * t) - 2 * (1 - t) ** 2, 0.3)
area = mp.sqrt(3) / 4 * (1 + tt * tt)
assert near(mp.atan(tt), D(15))
V["p-umd19"] = 2 * S(3) - 3; assert near(area, num(V["p-umd19"]))
LETTER["2019-umd-hsmc-part-i-16"] = (letter("u19", {"A": 2 * S(3) - 3, "B": S(3) / 2, "C": S(3) - 1, "D": 2 * S(3) - 2, "E": S(3) / 4}, area), 2 * S(3) - 3)
V["pp-sc15"] = sp.simplify(sp.sin(pi / 12) * sp.cos(pi / 12)); assert V["pp-sc15"] == R(1, 4)
V["pp-gold"] = sp.simplify(sp.cos(pi / 5) - sp.cos(2 * pi / 5)); assert V["pp-gold"] == R(1, 2)
# the golden triangle (thm-gold): x = BC with AB = AC = 1, apex 36 degrees
x = 2 * mp.sin(D(18)); assert near(x * x + x - 1, 0) and near(mp.cos(D(36)), 1 / (2 * x))

# ---- A2.15.3 ----
s50, c50, t50 = mp.sin(D(50)), mp.cos(D(50)), mp.tan(D(50)); assert c50 < s50 < t50
V["c-order"] = "A"
# monotonicity on a grid, and the two inequalities tan > sin, sin + cos > 1
g = [D(mp.mpf(k) / 10) for k in range(1, 900)]
assert all(mp.sin(g[i]) < mp.sin(g[i + 1]) and mp.tan(g[i]) < mp.tan(g[i + 1]) and mp.cos(g[i]) > mp.cos(g[i + 1]) for i in range(len(g) - 1))
assert all(mp.tan(u) > mp.sin(u) and mp.sin(u) + mp.cos(u) > 1 for u in g)
# 2008 Lehigh 7
six = {"sin": mp.sin(D(20)), "cos": mp.cos(D(20)), "tan": mp.tan(D(20)), "1/sin": 1 / mp.sin(D(20)), "1/cos": 1 / mp.cos(D(20)), "1/tan": 1 / mp.tan(D(20))}
assert max(six, key=six.get) == "1/sin" and key("2008-lehigh-math-contest-7") == "1/sin(20°)"
# 2004 Lehigh 34
r = roots_acute(lambda t: mp.cos(D(t)) - mp.sqrt(2 + mp.sqrt(2)) / 2)
assert len(r) == 1 and near(r[0], 22.5); V["p-lehigh04"] = R(45, 2)
# own: integers m in [-20, 20] with (m-3)/(m+1) in (0, 1)
V["pp-range"] = sum(1 for m in range(-20, 21) if m != -1 and 0 < R(m - 3, m + 1) < 1); assert V["pp-range"] == 17
# own: tan t = 2 sin t on (0, 90)
r = roots_acute(lambda t: mp.tan(D(t)) - 2 * mp.sin(D(t)))
assert len(r) == 1 and near(r[0], 60); V["pp-eq"] = 60

# ---- A2.15.4 ----
V["c-tan"] = sp.nsimplify(float(mp.cos(mp.atan(2)) ** 2)); assert V["c-tan"] == R(1, 5)
# 2010 UMD 12: cos t = tan t on (0, 90)
r = roots_acute(lambda t: mp.cos(D(t)) - mp.tan(D(t))); assert len(r) == 1
assert letter("2010-umd", {"A": S(3) / 3, "B": (S(3) - 1) / 2, "C": (S(2) + 1) / 4, "D": (S(5) + 1) / 4, "E": (S(5) - 1) / 2}, mp.sin(D(r[0]))) == "E" == key("2010-umd-hsmc-part-i-12")
# own example: sec t + tan t = 3
r = roots_acute(lambda t: 1 / mp.cos(D(t)) + mp.tan(D(t)) - 3); assert len(r) == 1 and near(mp.sin(D(r[0])), mp.mpf(4) / 5)
# 2024 AMC 12B 11
mean = sum(mp.sin(D(n)) ** 2 for n in range(1, 91)) / 90
assert letter("2024-amc", {"A": R(11, 45), "B": R(22, 45), "C": R(89, 180), "D": R(1, 2), "E": R(91, 180)}, mean) == "E" == key("2024-amc-12b-11")
# 2016 UMD 3: tan x / cot x = 7
xx = mp.atan(mp.sqrt(7)); assert near(mp.tan(xx) * mp.tan(xx), 7)
V["p-umd16"] = S(R(7, 8))
LETTER["2016-umd-hsmc-part-i-3"] = (letter("u16", {"A": R(1, 7), "B": S(R(1, 7)), "C": S(R(2, 7)), "D": S(R(7, 8)), "E": S(R(1, 8))}, mp.sin(xx)), S(R(7, 8)))
# 2003 HMMT February Algebra 2 (and the identity at other angles)
for t in (20, 7, 63):
    tn, sn = mp.tan(D(t)), mp.sin(D(t)); assert near((tn ** 2 - sn ** 2) / (tn ** 2 * sn ** 2), 1)
V["p-hmmt03"] = 1
# own: tan t = 3, sin^2 + sin cos
t3 = mp.atan(3); V["pp-hom"] = R(6, 5); assert near(mp.sin(t3) ** 2 + mp.sin(t3) * mp.cos(t3), mp.mpf(6) / 5)
# 2014 UMD 10
prod = mp.fprod(mp.tan(D(10 * k)) for k in range(1, 9))
V["p-umd14"] = 1; LETTER["2014-umd-hsmc-part-i-10"] = (letter("u14", {"A": 1, "B": S(3), "C": S(8), "D": 24, "E": 36}, prod), 1)
# 2016 BMT Analysis 5
tot = sum(mp.tan(D(k)) / (1 + mp.tan(D(k))) for k in range(1, 90)); V["p-bmt16"] = R(89, 2); assert near(tot, 44.5)
# own proof: 1 < sin + cos <= sqrt 2, maximum at 45
assert max((mp.sin(u) + mp.cos(u), u) for u in g)[1] == D(45) and near(mp.sin(D(45)) + mp.cos(D(45)), mp.sqrt(2))

# ---- A2.15.5 ----
V["c-iso"] = 2 * 10 * sp.sin(pi / 3); assert same(V["c-iso"], 10 * S(3))
# own example: B = 45, C = 30, BC = 2 + 2 sqrt 3; build the triangle and measure
BC = 2 + 2 * mp.sqrt(3); B_ = mp.matrix([0, 0]); C_ = mp.matrix([BC, 0])
# A is where the ray from B at 45 degrees meets the ray from C at 150 degrees
u = mp.findroot(lambda s: s * mp.sin(D(45)) - (BC - s * mp.cos(D(45))) * mp.tan(D(30)), 2)
Ay = u * mp.sin(D(45)); assert near(Ay, 2) and near(BC * Ay / 2, 2 + 2 * mp.sqrt(3))
# 2005 Lehigh 24: legs with a^2 + b^2 = 64, ab = 16
pos = sorted(z.real for z in mp.polyroots([1, 0, -64, 0, 256]) if z.real > 0)   # legs: t^4 - 64 t^2 + 256 = 0
assert len(pos) == 2 and near(pos[0] * pos[1], 16) and near(pos[0] ** 2 + pos[1] ** 2, 64)
assert near(pos[0] / pos[1], 2 - mp.sqrt(3)) and key("2005-lehigh-math-contest-24") == "2-sqrt(3)"
# 2013 Columbus 42: circles of radii a < b on the ray OA, both tangent to OB and to each other
for a, b in ((mp.mpf(1), mp.mpf(3)), (mp.mpf(2), mp.mpf(5)), (mp.mpf("0.7"), mp.mpf("4.1"))):
    th = mp.asin((b - a) / (a + b)); p, q = a / mp.sin(th), b / mp.sin(th); assert near(q - p, a + b)
    vals = {"A": (a + b) / (b - a), "B": 2 * mp.sqrt(a * b) / (a + b), "C": (2 * b - a) / mp.sqrt(a * b), "D": mp.sqrt(abs(a - b) / (a + b)), "E": (a + b) / mp.sqrt(a * b)}
    assert [L for L, v in vals.items() if near(v, mp.cos(th))] == ["B"]
assert key("2013-columbus-state-tournament-42") == "B" and key("2015-columbus-state-tournament-44") == "C"
# 2007 AMC 12B 19: rolled rhombus; circumference 6 (AD closes up), height 6 sin(theta)
th = mp.asin(mp.pi / 9); assert near(mp.pi * (3 / mp.pi) ** 2 * 6 * mp.sin(th), 6)
V["p-amc07"] = pi / 9; LETTER["2007-amc-12b-19"] = (letter("a07", {"A": pi / 9, "B": R(1, 2), "C": pi / 6, "D": pi / 4, "E": S(3) / 2}, mp.sin(th)), pi / 9)
# 1973 AHSME 15: circumradius of O, A, B with OA = OB = 6 and apex theta, against each choice
for t in (20, 45, 70, 85):
    T = D(t); A3, B3 = mp.matrix([6, 0]), mp.matrix([6 * mp.cos(T), 6 * mp.sin(T)])
    # circumcenter: on x = 3 (perpendicular bisector of OA) and on the bisector y = x tan(T/2)
    K = mp.matrix([3, 3 * mp.tan(T / 2)]); Rk = mp.norm(K)
    assert near(mp.norm(K - B3), Rk) and near(mp.norm(K - A3), Rk)
    vals = {"A": 3 * mp.cos(T), "B": 3 / mp.cos(T), "C": 3 * mp.cos(T / 2), "D": 3 / mp.cos(T / 2), "E": 3}
    assert [L for L, v in vals.items() if near(v, Rk)] == ["D"]
    assert max(mp.norm(K - mp.matrix([6 * mp.cos(f), 6 * mp.sin(f)])) for f in mp.linspace(0, T, 50)) <= Rk + mp.mpf(10) ** -20
V["p-ahsme73"] = "D"; assert key("1973-ahsme-15") == "D"
# own: isosceles trapezoid with legs 6, base angles 60, diagonal BD perpendicular to AD
A4 = mp.matrix([0, 0]); D4 = mp.matrix([3, 3 * mp.sqrt(3)]); B4 = mp.matrix([12, 0]); C4 = mp.matrix([9, 3 * mp.sqrt(3)])
assert near(mp.norm(D4 - A4), 6) and near(mp.norm(C4 - B4), 6) and near((D4 - A4)[0] * (D4 - B4)[0] + (D4 - A4)[1] * (D4 - B4)[1], 0)
shoe = lambda P: abs(sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P)))) / 2
V["pp-trap"] = 27 * S(3); assert near(shoe([A4, B4, C4, D4]), num(V["pp-trap"]))
# the base AB is forced by the perpendicularity: with AB = c, the condition (D - A).(D - B) = 0 has the single root c = 12
assert near(mp.findroot(lambda c: 3 * (3 - c) + 27, 5), 12)
# own: right angle at C, AC = 3, the bisector from A meets BC at D with CD = 1
def cd(a):
    AB = mp.hypot(3, a); return a * 3 / (3 + AB)          # angle bisector theorem: CD/DB = AC/AB
a = mp.findroot(lambda a: cd(a) - 1, 2); assert near(a, mp.mpf(9) / 4)
assert near(mp.tan(mp.atan2(a, 3) / 2), mp.mpf(1) / 3)
V["pp-bis"] = R(3, 4); assert near(a / 3, 0.75)

# ---- A2.15.6 ----
V["c-dep"] = 30 / sp.tan(pi / 6); assert same(V["c-dep"], 30 * S(3))
# 2006 UMD 10: H = 200 tan 15, and no other friend's number equals it
H = 200 * mp.tan(D(15))
vals = {"A": 200 * mp.cos(D(15)), "B": 200 * mp.sin(D(15)), "C": H, "D": 100 * mp.tan(D(30)), "E": 600 * mp.sin(D(5))}
assert [L for L, v in vals.items() if near(v, H)] == ["C"] and key("2006-umd-hsmc-part-i-10") == "C"
# own example: 30 and 60 degrees, 100 m apart
h = 100 / (1 / mp.tan(D(30)) - 1 / mp.tan(D(60))); assert near(h, 50 * mp.sqrt(3))
# 2018 Lehigh 10: 45 then 30 degrees after 20 more feet
h = 20 / (1 / mp.tan(D(30)) - 1 / mp.tan(D(45)))
V["p-lehigh18"] = 10 * (S(3) + 1); assert near(h, num(V["p-lehigh18"]))
# own: cliff 60 m, depressions 45 and 30
V["pp-cliff"] = 60 * S(3) - 60; assert near(60 / mp.tan(D(30)) - 60 / mp.tan(D(45)), num(V["pp-cliff"]))
# own: cloud and its reflection from 20 m
Hc = mp.findroot(lambda H: (H + 20) / mp.tan(D(60)) - (H - 20) / mp.tan(D(30)), 30); V["pp-cloud"] = 40; assert near(Hc, 40)

# ---- Review ----
sl = sum(mp.log10(mp.tan(D(k))) for k in range(1, 90))
V["r-ahsme87"] = 0; LETTER["1987-ahsme-20"] = (letter("a87", {"A": 0, "B": sp.log(S(3) / 2, 10) / 2, "C": sp.log(2, 10) / 2, "D": 1}, sl, tol=mp.mpf(10) ** -12), 0)
pr = mp.fprod(mp.sin(D(k)) for k in range(1, 46)) * mp.fprod(1 / mp.cos(D(k)) for k in range(46, 90))
V["r-col26"] = S(2) / 2; LETTER["2013-columbus-state-tournament-26"] = (letter("c26", {"A": 1, "B": S(2) / 2, "C": S(3) / 2, "D": R(1, 2), "E": 1 / S(3)}, pr), S(2) / 2)
mins = 2025; ang_m = (mins % 60) * 6; ang_h = (mp.mpf(mins) / 60 % 12) * 30
d = abs(ang_h - ang_m) % 360; d = min(d, 360 - d); assert near(d, 22.5)
V["r-amc25"] = S(2) - 1; LETTER["2025-amc-12b-16"] = (letter("a25", {"A": 0, "B": S(2) - 1, "C": 2 - S(2), "D": S(2) / 2, "E": 3 - S(2)}, mp.tan(D(d))), S(2) - 1)
# own: isosceles, base 2, apex 30: legs 1/sin 15, area = (1/2) * base * height
height = 1 / mp.tan(D(15)); V["r-iso"] = 2 + S(3); assert near(height, num(V["r-iso"]))
# own: regular 12-gon in the unit circle
side = mp.hypot(mp.cos(D(30)) - 1, mp.sin(D(30))); V["r-dodec"] = (S(6) - S(2)) / 2; assert near(side, num(V["r-dodec"]))
r = roots_acute(lambda t: mp.sin(D(t)) - mp.cos(D(t)) - mp.mpf(1) / 5); assert len(r) == 1
V["r-diff"] = R(4, 3); assert near(mp.tan(D(r[0])), mp.mpf(4) / 3)
# own: AB = 6, B = 60, C = 45: build the triangle
A5 = mp.matrix([6 * mp.cos(D(60)), 6 * mp.sin(D(60))]); C5x = A5[0] + A5[1] / mp.tan(D(45))
assert near(mp.atan2(A5[1], C5x - A5[0]), D(45))
V["r-alt"] = 3 * S(6); assert near(mp.hypot(C5x - A5[0], A5[1]), num(V["r-alt"]))
V["r-area15"] = R(25, 2); assert near(10 * mp.sin(D(15)) * 10 * mp.cos(D(15)) / 2, 12.5)
hb = mp.findroot(lambda h: (h + 10) - h * mp.tan(D(60)), 10)      # d = h (45 degrees)
V["r-flag"] = 5 * (S(3) + 1); assert near(hb, num(V["r-flag"]))
V["r-build"] = 20 + 20 * S(3) / 3; assert near(20 + 20 / mp.tan(D(45)) * mp.tan(D(30)), num(V["r-build"]))
f = lambda t: 4 * mp.tan(D(t)) + 9 / mp.tan(D(t))
best = min(f(mp.mpf(k) / 100) for k in range(1, 9000)); tm = mp.atan(mp.mpf(3) / 2)
V["r-min"] = 12; assert near(4 * mp.tan(tm) + 9 / mp.tan(tm), 12) and best >= 12 - mp.mpf(10) ** -20

# ---- Challenge ----
# 2006 AIME II 6: B = (0,0), A = (0,1), C = (1,0), E = (e, 0) with AEF equilateral, F = (1, 1 - e)
e = mp.findroot(lambda e: (1 + e * e) - ((1 - e) ** 2 + (1 - e) ** 2), 0.3); assert near(e, 2 - mp.sqrt(3))
s = mp.findroot(lambda s: s / e + s - 1, 0.2)          # (s, s) on the line x/e + y = 1
V["ch-aime06"] = 12; assert near(s, (3 - mp.sqrt(3)) / 6) and key("2006-aime-ii-6") == "12"
# 1972 AHSME 30: fold the corner C = (6, 0) over the crease QR, Q = (6 - x, 0), R = (6, x / tan(theta)), onto the edge x = 0
def crease(theta):
    def land(xq):
        Q, Rr = mp.matrix([6 - xq, 0]), mp.matrix([6, xq / mp.tan(theta)]); C = mp.matrix([6, 0])
        u = (Rr - Q) / mp.norm(Rr - Q); w = C - Q; P = Q + 2 * (w[0] * u[0] + w[1] * u[1]) * u - w
        return P[0]
    xq = mp.findroot(land, 3.5); return mp.hypot(xq, xq / mp.tan(theta)), xq
for t in (15, 20, 25, 30):
    L, xq = crease(D(t)); T = D(t)
    assert 3 < xq < 6
    vals = {"A": 3 / (mp.cos(T) ** 2 * mp.sin(T)), "B": 6 * mp.sin(T) / mp.cos(T), "C": 3 / (mp.cos(T) * mp.sin(T)), "D": 6 / (mp.cos(T) * mp.sin(T) ** 2)}
    assert [Lk for Lk, v in vals.items() if near(v, L, mp.mpf(10) ** -15)] == ["A"]
V["ch-ahsme72"] = "A"; assert key("1972-ahsme-30") == "A"
# 1994 AIME 10: integer right triangles with BD = 29^3; k^2 - 29^2 must be a square
ks = [k for k in range(30, 2000) if sp.sqrt(k * k - 841).is_integer]
assert ks == [421]; k = 421; AB, BC = 29 * k * k, 29 ** 2 * k; AC = sp.sqrt(AB ** 2 - BC ** 2)
assert AC.is_integer and sp.Rational(BC ** 2, AB) == 29 ** 3
cB = sp.Rational(BC, AB); V["ch-aime94"] = cB.p + cB.q; assert V["ch-aime94"] == 450
# 2012 AIME I 12: C = (0,0), B = (1,0), A = (0,a); trisectors at 60 and 30 degrees from CB meet AB at D and E
def de_over_be(a):
    def hit(phi):                                          # ray (cos phi, sin phi) t meets x + y/a = 1
        t = 1 / (mp.cos(phi) + mp.sin(phi) / a); return mp.matrix([t * mp.cos(phi), t * mp.sin(phi)])
    Dp, Ep, Bp = hit(D(60)), hit(D(30)), mp.matrix([1, 0])
    return mp.norm(Dp - Ep) / mp.norm(Ep - Bp)
a = mp.findroot(lambda a: de_over_be(a) - mp.mpf(8) / 15, 0.6)
assert near(a, 4 * mp.sqrt(3) / 11); V["ch-aime12"] = 4 + 11 + 3; assert key("2012-aime-i-12") == "18"
# own: tan 7.5 = sqrt6 - sqrt3 + sqrt2 - 2
assert near(mp.tan(D(7.5)), mp.sqrt(6) - mp.sqrt(3) + mp.sqrt(2) - 2); V["ch-75"] = 6 + 3 + 2 + 2
# own proof: (1 + 1/sin)(1 + 1/cos) >= 3 + 2 sqrt 2, equality only at 45
h = lambda u: (1 + 1 / mp.sin(u)) * (1 + 1 / mp.cos(u))
assert all(h(u) >= 3 + 2 * mp.sqrt(2) - mp.mpf(10) ** -25 for u in g) and near(h(D(45)), 3 + 2 * mp.sqrt(2))
# own proof: tan(t/2) = (1 - cos t)/sin t
assert all(near(mp.tan(u / 2), (1 - mp.cos(u)) / mp.sin(u)) for u in g[::37])

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_h = 20 + 150 * math.sqrt(1 - .2 ** 2); assert abs(_h - (20 + 60 * math.sqrt(6))) < 1e-9; V["p-fermat22"] = round(_h) - 100

finish("algebra-2/A2.15", V, LETTER)
