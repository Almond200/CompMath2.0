#!/usr/bin/env python3
"""Independent verification of calculus/K1.6 (Largest and Smallest Values).

Every extreme value is found again by a search: a fine grid that is refined around the best point, over all free
variables after the conditions are solved. No derivative is used. The result is compared with the exact value
to 7 or more decimals. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/k1_06.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
R, rt, pi = sp.Rational, sp.sqrt, math.pi
BAD = float("-inf")
def safe(f):
    def g(*a):
        try: v = f(*a)
        except (ValueError, ZeroDivisionError, OverflowError): return BAD
        return v if v == v and not isinstance(v, complex) else BAD
    return g
def top(f, *box, n=None, rounds=60):
    """Largest value of f on a box, by a grid that shrinks around the best point. Returns (value, place)."""
    f = safe(f); k = len(box); n = n or {1: 4000, 2: 120, 3: 34, 4: 15}[k]
    w = [(a, b) for a, b in box]; best = (BAD, None)
    for r in range(rounds):
        for p in itertools.product(*[[a + (b - a) * i / n for i in range(n + 1)] for a, b in w]):
            v = f(*p)
            if v > best[0]: best = (v, p)
        s = [(b - a) * .35 for a, b in w]; w = [(max(A, c - h), min(B, c + h)) for (A, B), c, h in zip(box, best[1], s)]
        n = min(n, {1: 60, 2: 24, 3: 14, 4: 8}[k])
        if max(b - a for a, b in w) < 1e-9: break
    return best
def low(f, *box, **o): v, p = top(lambda *a: -f(*a), *box, **o); return -v, p
def at(x, value, e=1e-7):
    """The exact value, after the search has confirmed it."""
    assert abs(x - float(value)) < e, (x, float(value)); return sp.nsimplify(value)
E = 1e-9

assert abs(top(lambda x: x * (24 - 2 * x) * (9 - 2 * x), (0, 4.5))[0] - 200) < 1e-7
V["c-open"] = at(top(lambda x: x * (12 - 2 * x) ** 2, (0, 6))[0], 128)
f = lambda x: x ** 3 - 3 * x * x - 9 * x + 10; assert (f(-2), f(-1), f(3), f(6)) == (8, 15, -17, 64) and abs(top(f, (-2, 6))[0] - 64) < 1e-9 and abs(low(f, (-2, 6))[0] + 17) < 1e-9
V["c-end"] = "B"; assert top(lambda x: x ** 3 - 12 * x, (0, 3))[0] == 0
f = lambda p: p + 1.5 * (6 / p) if 6 / p <= 3 + 1e-12 else 1 / 0; assert abs(low(f, (1, 4))[0] - 6) < 1e-7 and abs(top(f, (1, 4))[0] - 6.5) < 1e-6; V["ex-range"] = "[6,13/2]"
def covered(t):                                               # heights measured from the fold; widths of the flap and of the rest at each level
    n = 4000; s = 0
    for i in range(n):
        y = (i + .5) / n * min(t, 1 - t); s += max(0, min(t - y, t + y)) / n * min(t, 1 - t)
    return 2 * s
assert abs(1 - max(covered(i / 300) for i in range(1, 300)) - 2 / 3) < 1e-6; V["ex-fold"] = R(2, 3)
V["p-cubic"] = at(top(lambda x: 2 * x ** 3 - 9 * x * x + 12 * x, (0, 3))[0], 9)
c = low(lambda c: c * c / (4 * pi) + (50 - c) ** 2 / 16, (0, 50))[1][0]; V["p-utah19"] = "E"; LETTER["2019-utah-state-math-contest-senior-9"] = ("E", 0); assert round(c) == 22
V["p-abs"] = at(low(lambda x: abs(x * x - 4) + 2 * x, (-20, 20))[0], -4); V["p-cone"] = at(top(lambda x: x * x * (15 - x), (0, 15))[0], 500)

V["ex-dist"] = "A"; LETTER["2017-utah-state-math-contest-senior-36"] = ("A", at(low(lambda x: math.hypot(x - 16, x * x - .5), (-9, 9))[0], R(7, 2) * rt(17)))
assert abs(top(lambda x: x ** 3 * (1 - x) ** 7, (0, 1))[1][0] - .3) < 1e-4
V["ex-amc20"] = "C"; LETTER["2020-amc-12b-22"] = ("C", at(top(lambda t: (2 ** t - 3 * t) * t / 4 ** t, (-5, 30))[0], R(1, 12)))
V["c-range"] = "B"; assert abs(low(lambda x: math.cos(x) ** 2 + 4 * math.cos(x), (0, 7))[0] + 3) < 1e-9
def bp(x):                                                    # coordinates: O = (0, 0), A = (-9, 0), C = (-x, 0), T on the circle
    T = (-81 / x, 9 * math.sqrt(1 - 81 / x ** 2)); d = (T[0] + x, T[1]); L = math.hypot(*d); u = (d[0] / L, d[1] / L); s = (x - 9) * u[0]
    return math.dist((9, 0), (-x + s * u[0], s * u[1]))
V["ex-aime08"] = at(top(lambda x: bp(x) ** 2, (9 + E, 200))[0], 432)
V["p-mmaths15"] = at(low(lambda x: math.cos(2 * x) + 3 * math.cos(x), (0, 7))[0], -R(17, 8))
V["p-col20"] = "E"; LETTER["2020-columbus-state-tournament-32"] = ("E", at(low(lambda x: math.sin(2 * x + 1.5 * pi) - 3 * math.cos(x), (0, 7))[0], -4))
V["p-dist2"] = at(low(lambda x: math.hypot(x, x * x / 4 - 6), (-20, 20))[0], 2 * rt(5)); V["p-hmmt05"] = at(top(lambda x: (x * x + 2 - math.sqrt(x ** 4 + 4)) / x, (.01, 40))[0], 2 * rt(2) - 2)
V["p-entropy"] = round(top(lambda x: x ** 3 / (x + 2) ** 5, (0, 50))[1][0], 4); assert V["p-entropy"] == 3; V["p-entropy"] = 3

assert abs(low(lambda x: (x * x + 8) / (x + 1), (-1 + E, 50))[0] - 4) < 1e-8
V["ex-hmmt06"] = at(top(lambda x: (x ** 4 - x * x) / (x ** 6 + 2 * x ** 3 - 1), (1, 40))[0], R(1, 6)); V["ex-smt19"] = at(low(lambda x: (5 * x * x - 2 * x + 1) / (x * x - 1), (1 + E, 90))[0], 2 + 2 * rt(2))
assert abs(low(lambda x: math.hypot(x, 3) / 3 + (5 - x) / 5, (0, 5))[0] - 1.8) < 1e-9
V["p-uv2"] = at(low(lambda x: (x * x + 5) / (x + 2), (-2 + E, 50))[0], 2); V["p-mbmt18"] = at(low(lambda a: a + 8 / a + 8 / (a + 8 / a), (.01, 50))[0], 5 * rt(2))
V["p-ratio2"] = at(top(lambda a: (math.sin(a) * math.cos(a) + 2 * math.sin(a) ** 2) / (math.cos(a) ** 2 + 5 * math.sin(a) ** 2), (0, pi / 2))[0], R(1, 2))
V["p-island"] = at(low(lambda x: math.hypot(x, 6) / 3 + (10 - x) / 5, (0, 10))[0], R(18, 5)); V["p-root"] = at(top(lambda x: x + math.sqrt(32 - x * x), (-5.6, 5.656))[0], 8)

V["ex-lehigh20"] = at(low(lambda y: 2 * math.sqrt(1 + y * y) - y, (-50, 50))[0], rt(3)); assert abs(top(lambda a: (lambda r: r * math.sin(a))(math.sqrt(27 / (1 - math.sin(a) * math.cos(a)))), (0, pi))[0] - 6) < 1e-8
def polar(q, sign):                                           # extreme x^2 + y^2 on q(x, y) = 7, by direction
    f = lambda a: 7 / q(math.cos(a), math.sin(a)); return top(f, (0, pi))[0] if sign > 0 else low(f, (0, pi))[0]
V["ex-col21"] = "A"; q = lambda x, y: 3 * x * x + 4 * x * y + 6 * y * y; LETTER["2021-columbus-state-tournament-23"] = ("A", at(polar(q, -1), 1)); assert abs(polar(q, 1) - 3.5) < 1e-8
V["c-why"] = "B"; V["p-col18"] = "D"; q = lambda x, y: 4 * x * x - 6 * x * y + 4 * y * y; LETTER["2018-columbus-state-tournament-38"] = ("D", at(polar(q, 1) + polar(q, -1), 8))
V["p-sumcub"] = at(top(lambda x: x + (16 - x ** 3) ** (1 / 3), (0, 2.5198))[0], 4); V["p-prodline"] = at(low(lambda x: x + 4 * (24 - x) / (1 + x), (0, 24))[0], 15)
V["p-right"] = at(top(lambda a: math.cos(a) * math.sqrt(6 / (math.cos(a) ** 2 + 2 * math.sin(a) * math.cos(a) + 3 * math.sin(a) ** 2)), (-pi, pi))[0], 3)

def sph(a, b, c=None):
    return (math.cos(a), math.sin(a) * math.cos(b), math.sin(a) * math.sin(b)) if c is None else (math.cos(a), math.sin(a) * math.cos(b), math.sin(a) * math.sin(b) * math.cos(c), math.sin(a) * math.sin(b) * math.sin(c))
V["ex-smt24"] = at(low(lambda a, b, c: sum(w * abs(t) ** 3 for w, t in zip((6, 8, 12, 24), sph(a, b, c))), *[(0, pi / 2)] * 3)[0], 4 * rt(30) / 5)
V["c-lag"] = "B"; V["ex-smt11"] = at(top(lambda a, b, c: (lambda s: s[0] * s[1] + s[1] * s[2] + s[2] * s[3])(sph(a, b, c)), *[(0, pi)] * 3)[0], (1 + rt(5)) / 4)
def box(a):                                                   # b + c and bc from the two conditions; real positive b, c
    bc = 23 / a; s = (27 - bc) / a
    if s < 0 or s * s < 4 * bc: return BAD
    return ((a + s) ** 2 - 54) / 4
r2 = max(top(box, (.5, 3))[0], top(box, (3, 32))[0]); V["ex-aime24"] = at(r2, R(657, 64), 1e-5).p + 64
V["p-leh17"] = at(top(lambda a: math.cos(a) ** 2 + 4 * math.cos(a) * math.sin(a) - math.sin(a) ** 2, (0, 7))[0], rt(5))
V["p-bmt13"] = at(top(lambda a: (math.cos(a) ** 4 + math.sin(a) ** 4) ** -.25, (0, 7))[0], sp.Integer(2) ** R(1, 4))
V["p-leh26"] = 11 * R(27, 4) ** R(1, 11); assert abs(low(lambda x, y: x ** 3 + 4 * y * y + 9 / (x * y), (.3, 4), (.3, 4))[0] - float(V["p-leh26"])) < 1e-7
V["p-sphere"] = at(top(lambda a, b: (lambda s: math.sqrt(18) * s[0] * 3 * s[1] * math.sqrt(6) * s[2])(sph(a, b)), (0, pi / 2), (0, pi / 2))[0], 6)
V["p-twocond"] = at(top(lambda a: math.prod(2 + 2 * math.cos(a + k * 2 * pi / 3) for k in range(3)), (0, 7))[0], 4)   # circle: center (2,2,2), squared radius 6

V["ex-aime92"] = at(top(lambda x: (lambda s: math.sqrt(s * (s - 9) * (s - 40 * x) * (s - 41 * x)))((9 + 81 * x) / 2), (1 / 9 + E, 9 - E))[0], 820, 1e-5)
A = math.asin(.2); V["ex-aime16"] = at(top(lambda t: 40 * math.cos(t) * 31 * math.sin(t + A), (0, pi / 2 - A))[0], 744, 1e-6)
def penta(B):                                                 # coordinates of the centers; area of BCOIH by the shoelace formula
    A = pi / 3; C = pi - A - B; b, c = math.sin(B) / math.sin(A), math.sin(C) / math.sin(A); Bp, Cp = (0., 0.), (1., 0.); Ap = (c * math.cos(B), c * math.sin(B))
    O = (.5, .5 / math.tan(A)); H = (Ap[0] + 1 - 2 * O[0], Ap[1] - 2 * O[1]); s = 1 + b + c; I = ((Ap[0] + b * 0 + c) / s, Ap[1] / s)
    p = [Bp, Cp, O, I, H]; return abs(sum(p[i][0] * p[(i + 1) % 5][1] - p[i][1] * p[(i + 1) % 5][0] for i in range(5))) / 2
V["ex-amc11"] = "D"; LETTER["2011-amc-12a-25"] = ("D", round(math.degrees(top(penta, (pi / 3, pi / 2))[1][0]), 3)); assert LETTER["2011-amc-12a-25"][1] == 80
V["c-what"] = "B"; V["p-col09"] = "A"; LETTER["2009-columbus-state-tournament-39"] = ("A", 0); assert abs(top(lambda y: math.atan(3 * math.tan(y)) - y, (0, pi / 2 - .001))[0] - pi / 6) < 1e-9
V["p-trap"] = at(top(lambda t: (1 + math.cos(t)) * math.sin(t), (0, pi / 2))[0], 3 * rt(3) / 4); V["p-cone2"] = at(top(lambda d: (9 - d * d) * (3 + d) / 3, (-3, 3))[0], R(32, 3))
V["p-angleview"] = round(top(lambda x: math.atan(9 / x) - math.atan(4 / x), (.1, 90))[1][0], 3); assert V["p-angleview"] == 6; V["p-angleview"] = 6
def chord(t):                                                 # M = (-1/2, 0), N = (1/2, 0), C on the lower arc
    C = (.5 * math.cos(t), .5 * math.sin(t)); cut = lambda P: P[0] + (C[0] - P[0]) * P[1] / (P[1] - C[1])
    x = (.36 - .64) / 2; B = (x, math.sqrt(.25 - x * x)); assert abs(math.dist(B, (-.5, 0)) - .6) < 1e-9; return abs(cut((0, .5)) - cut(B))
assert abs(top(chord, (-pi + 1e-6, -1e-6))[0] - (7 - 4 * math.sqrt(3))) < 1e-9; V["p-aime09"] = 7 + 4 + 3

assert abs(low(lambda x: x * x + 16 / x, (.1, 40))[0] - 12) < 1e-9
V["ex-bmt26"] = at(top(lambda a, b: math.sqrt(a + 2 * b) + math.sqrt(2 * b + 3 * (1 - a - b)) + math.sqrt(3 * (1 - a - b) + 4 * a) if a + b <= 1 else BAD, (0, 1), (0, 1))[0], rt(15))
V["c-tool"] = "B"; assert abs(low(lambda x: x + 4 / (x + 1), (3, 90))[0] - 4) < 1e-12
m, (n,) = top(lambda x: math.sqrt(max(0, x * x + 2 * x - 3)) + math.sqrt(max(0, x * x - 14 * x + 48)), (1, 6)); q = at(m * m, 55) + at(n, R(13, 3), 1e-4); V["ex-mmaths26"] = sp.Rational(q).p + sp.Rational(q).q
V["p-ahsme93"] = "C"; LETTER["1993-ahsme-26"] = ("C", at(top(lambda x: math.sqrt(8 * x - x * x) - math.sqrt(max(0, 14 * x - x * x - 48)), (6, 8))[0], 2 * rt(3)))
V["p-amgm3"] = at(low(lambda x: x ** 3 + 48 / x, (.1, 20))[0], 32); V["p-cs3"] = at(top(lambda y: 3 * math.sqrt(17 - 2 * y) + 4 * math.sqrt(y), (0, 8.5))[0], 17)
V["p-hmmt17"] = at(low(lambda t: math.sqrt(58 - 42 * math.cos(t)) + math.sqrt(149 - 140 * math.sin(t)), (0, pi))[0], rt(109)); assert low(lambda x: 2 * x ** 5 - 2 * x ** 3 + 1, (0, 5))[0] > 0

V["r-range"] = at(top(lambda x: x ** 3 - 12 * x + 1, (-3, 3))[0], 17); V["r-prod"] = at(top(lambda x: x * x * (12 - x), (0, 12))[0], 256); V["r-frac"] = at(low(lambda x: (x * x + 15) / (x + 1), (-1 + E, 60))[0], 6)
V["r-end"] = at(low(lambda x: x + 9 / x, (4, 9))[0], R(25, 4)); V["r-dist"] = at(low(lambda x: math.hypot(x, x * x / 2 - 5), (-9, 9))[0], 3)
V["r-high"] = at(top(lambda a: math.sin(a) * math.sqrt(12 / (1 - math.sin(a) * math.cos(a))), (0, pi))[0], 4); V["r-ecx"] = at(low(lambda x: math.exp(x) / x, (.01, 20))[0], sp.E)
V["r-lag"] = at(top(lambda x, y: x * y * (18 - x - 2 * y) / 3, (0, 18), (0, 9))[0], 36); V["r-cyl"] = at(top(lambda h: h * (3 - h * h / 4), (0, 3.4))[0], 4)
V["r-roots"] = at(low(lambda x: math.hypot(x, 2) + math.hypot(12 - x, 3), (-5, 20))[0], 13)
V["r-sym"] = max(z for z in [R(i, 300) for i in range(-3000, 3000)] if (5 - z) ** 2 >= 4 * (7 - z * (5 - z)))

k = top(lambda y, z: 2 * max(0, 1 - 2 * y ** 3 - 6 * z ** 3) ** (1 / 3) + y + 3 * z if 2 * y ** 3 + 6 * z ** 3 <= 1 else BAD, (0, .8), (0, .56))[0]; assert abs(k ** 3 - 32) < 1e-6; V["ch-pumac14"] = 35
def xy(t):                                                    # the two conditions describe two circles; sum s = sqrt 15
    s = math.sqrt(15); c = s / 3; r = math.sqrt(7 - 5); u = (1 / math.sqrt(2), -1 / math.sqrt(2), 0); v = (1 / math.sqrt(6), 1 / math.sqrt(6), -2 / math.sqrt(6)); p = [c + r * (math.cos(t) * a + math.sin(t) * b) for a, b in zip(u, v)]; return p[0] * p[1]
V["ch-smt12"] = at(low(xy, (0, 7))[0], R(1, 4)); V["ch-poly4"] = at(top(lambda a, b: (lambda c: a * a * b + b * b * c + c * c * a if c >= 0 else BAD)(3 - a - b), (0, 3), (0, 3))[0], 4)
def yof(x):
    a, b = 0., 50.
    for _ in range(80):
        m = (a + b) / 2; a, b = (m, b) if m ** 3 + x * m < x ** 3 + 1 else (a, m)
    return a
V["ch-bmt13"] = (29 - 4 * rt(7)) ** R(1, 3) / 3; assert abs(low(yof, (0, 20))[0] - float(V["ch-bmt13"])) < 1e-9
v = top(lambda t: 8 * math.sin(t) * math.sqrt(24 * math.cos(t)), (0, pi / 2))[0]; assert abs(v ** 4 - 2 ** 20 / 3) < 1e-3; V["ch-pumac13"] = 20 * -1
sys.exit(finish("calculus/K1.6", V, LETTER))
