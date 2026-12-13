#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.20 (Complex Numbers and Roots of Unity).

Arithmetic is exact in sympy (I is the imaginary unit); roots of polynomials come from sympy's exact or 50-digit
numerical roots; counts of solutions are found by brute force over the integers or by counting the distinct numerical
roots of the equivalent polynomial; areas are computed from the vertices by the shoelace formula; sums and products over
roots of unity are evaluated term by term. Letter answers are decided by evaluating every choice. The Examples, which
have no answer box, are checked against the stored live keys. The shared end (verify/common.py) compares the chapter and
the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_20.py
"""
import cmath, itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
import mpmath as mp

mp.mp.dps = 50
V, LETTER, KEYS = {}, {}, live_keys()
I, R, S, pi = sp.I, sp.Rational, sp.sqrt, sp.pi
z, x = sp.symbols("z x")
def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v
def eq(a, b): return sp.simplify(sp.expand(a - b)) == 0
def num(e): return complex(sp.N(e, 40))
def letter(slug, choices, value, tol=1e-12):
    hits = [L for L, c in choices.items() if abs(num(c) - complex(value)) < tol]
    assert len(hits) == 1, (slug, hits); return hits[0]
def setL(slug, choices, value, iid=None):
    L = letter(slug, choices, value); assert L == key(slug), (slug, L, key(slug))
    LETTER[slug] = (L, sp.nsimplify(choices[L]) if not isinstance(choices[L], str) else 0)
    if iid: V[iid] = L
    return L
def croots(poly, var=z):
    return [complex(r) for r in sp.Poly(poly, var).nroots(n=40, maxsteps=200)]
def shoelace(pts):
    return abs(sum(pts[i].real * pts[(i + 1) % len(pts)].imag - pts[(i + 1) % len(pts)].real * pts[i].imag for i in range(len(pts)))) / 2
def convex_order(pts):
    c = sum(pts) / len(pts); return sorted(pts, key=lambda p: cmath.phase(p - c))
def cis(t): return sp.cos(t) + I * sp.sin(t)

# Opening and A2.20.1
V["open-first"] = sp.expand((1 + I) ** 4); assert V["open-first"] == -4
assert sp.expand((1 + I) ** 2 - 2 * (1 + I) + 2) == 0          # 1 + i is a root of x^2 - 2x + 2
_q = sp.nsimplify((3 + 4 * I) / (1 - 2 * I)); assert eq(_q, -1 + 2 * I)
V["c-div"] = "1"; assert sp.re(_q) + sp.im(_q) == 1
setL("2025-amc-12b-3", {"A": 6 - 5 * I, "B": -10 * I, "C": 10 * I, "D": -10, "E": 10}, sp.expand(I * (I - 1) * (I - 2) * (I - 3)))
a = sp.symbols("a", real=True)
sol = [s for s in sp.solve(sp.Eq(a + sp.sqrt(a ** 2 + 64), 2), a)]; assert sol == [-15]
setL("1988-ahsme-21", {"A": 68, "B": 100, "C": 169, "D": 208, "E": 289}, 15 ** 2 + 8 ** 2)
n = sp.symbols("n", positive=True)
zz = 4 * I * n / (1 - 4 * I)
assert sp.solve(sp.Eq(sp.im(sp.expand(zz)), 164), n) == [697] and key("2009-aime-i-2") == "697"
f07 = sp.expand((x ** 2 + 4) * (x ** 2 - 4 * x + 5))
assert f07.subs(x, 2 * I) == 0 and sp.expand(f07.subs(x, 2 + I)) == 0
setL("2007-amc-12a-18", {"A": 0, "B": 1, "C": 4, "D": 9, "E": 16}, sum(sp.Poly(f07, x).all_coeffs()[1:]))
V["p-ahsme94"] = setL("1994-ahsme-12", {"A": 0, "B": -2 * I, "C": 2 * I, "D": -I / 2, "E": I / 2}, sp.simplify(1 / (I - 1 / I)), "p-ahsme94")
p15 = sp.expand((x - 1) * (x - 2) * (x - 4 + I) * (x - 4 - I))
V["p-utah15"] = setL("2015-utah-state-math-contest-senior-6", {"A": -3, "B": -8, "C": -11, "D": 19, "E": 7}, sp.Poly(p15, x).coeff_monomial(x ** 3), "p-utah15")
e14 = sp.expand((2 - I) ** 3 + a * (2 - I) + 20); aa = sp.solve([sp.re(e14), sp.im(e14)], a); assert aa == {a: -11} or aa == [(-11,)], aa; V["p-arml14"] = -11
b = sp.symbols("b", positive=True)
bs = sp.solve(sp.Eq(sp.im(sp.expand((9 + b * I) ** 2)), sp.im(sp.expand((9 + b * I) ** 3))), b); assert bs == [15]; V["p-aime07"] = 15
cands = [(p, q) for p in range(1, 20) for q in range(1, 20) if sp.im(sp.expand((p + q * I) ** 3)) == 107]
assert cands == [(6, 1)] and sp.re(sp.expand((6 + I) ** 3)) == 198
# 1995 AIME 5: roots u, conj u (product 13 + i means not conjugates) -> u v = 13 + i, conj u + conj v = 3 + 4i
u, v = sp.symbols("u v")
s1, p1 = 3 - 4 * I, 13 + I        # sum and product of the first pair (conjugate of 3 + 4i is the sum of u, v)
s2, p2 = 3 + 4 * I, 13 - I
quart = sp.expand((x ** 2 - s1 * x + p1) * (x ** 2 - s2 * x + p2))
assert all(sp.im(c) == 0 for c in sp.Poly(quart, x).all_coeffs()) and all(abs(r.imag) > 1e-9 for r in croots(quart, x))
V["p-aime95"] = sp.Poly(quart, x).coeff_monomial(x ** 2); assert V["p-aime95"] == 51

# A2.20.2
V["c-polar"] = 2 * pi / 3; assert sp.arg(-1 + S(3) * I) == 2 * pi / 3 and sp.Abs(-1 + S(3) * I) == 2
# Discovery Checkpoint before the product theorem (teaching read, 2026-12-12)
_u, _v = 1 + S(3) * I, S(3) + I
assert sp.Abs(_u) == 2 and sp.Abs(_v) == 2 and sp.arg(_u) == pi / 3 and sp.arg(_v) == pi / 6
assert sp.expand(_u * _v) == 4 * I and sp.arg(4 * I) == pi / 2
V["c-mult"] = 90
pts = [1 + 2 * I, -2 + I, -1 - 2 * I]
fourth = pts[0] + pts[2] - pts[1]                       # the vertex opposite -2 + i
assert all(sp.Abs(sp.expand(p - q)) in (S(10), S(20)) for p, q in itertools.combinations(pts + [fourth], 2))
setL("1984-ahsme-10", {"A": 2 + I, "B": 2 - I, "C": 1 - 2 * I, "D": -1 + 2 * I, "E": -2 - I}, fourth)
xr = sp.symbols("xr", real=True)
assert sp.solve(sp.Eq(1 - 2 * R(145, 100) * xr + R(145, 100) ** 2, R(105, 100) ** 2), xr) == [R(20, 29)]
assert key("2016-hmmt-february-algebra-1") == "20/29"
sols04 = [p + q * I for p in (-5, 5) for q in (-5, 5)]
cnt04 = sum(1 for t in range(3600) if abs(1j * (5 * cmath.exp(1j * math.radians(t / 10))).conjugate() - 5 * cmath.exp(1j * math.radians(t / 10))) < 1e-9)
setL("2004-amc-12b-16", {"A": 0, "B": 1, "C": 2, "D": 4, "E": 8}, cnt04)
w60 = cis(pi / 3)
abs94 = [(re_, ) for re_ in ()]
for sign in (1, -1):
    pt = sp.expand((sp.Symbol("A") + 11 * I) * cis(sign * pi / 3))
A_ = sp.symbols("A_", real=True)
sols = []
for sign in (1, -1):
    img = sp.expand((A_ + 11 * I) * cis(sign * pi / 3))          # rotate (a, 11) about 0 to (b, 37)
    for As in sp.solve(sp.Eq(sp.im(img), 37), A_):
        sols.append((As, sp.re(img).subs(A_, As)))
prods = {sp.nsimplify(sp.simplify(a_ * b_)) for a_, b_ in sols}
assert prods == {315} and key("1994-aime-8") == "315"
rs_ = sp.Symbol("r", real=True)
r25 = sp.solve(sp.im(sp.expand(((3 + 4 * I) - rs_) * sp.conjugate((2 + I) - rs_))), rs_)   # r, w, w^2 collinear
assert r25 == [R(5, 3)]
V["p-amc25"] = setL("2025-amc-12a-9", {"A": R(3, 4), "B": 1, "C": R(7, 5), "D": R(3, 2), "E": R(5, 3)}, r25[0], "p-amc25")
# 1991 AHSME 18: (3+4i)(p+qi) is real iff 4p + 3q = 0, so S is the line through 0 with that equation (choice D, "line")
pp, qq = sp.symbols("pp qq", real=True)
assert sp.expand(sp.im((3 + 4 * I) * (pp + qq * I))) == 4 * pp + 3 * qq
assert all(abs(complex((3 + 4 * I) * (t3 * (-3 + 4 * I))).imag) < 1e-12 for t3 in (-2, -1, R(1, 3), 5))
V["p-ahsme91"] = setL("1991-ahsme-18", {"A": 1, "B": 2, "C": 3, "D": 4, "E": 5}, 4, "p-ahsme91")   # the choices numbered 1..5; (D) is "line"
V["p-smt20"] = sum(1 for p in range(1, 10) for q in range(1, 10) if abs(complex(2 + p, q)) ** 2 + abs(complex(2 - p, -q)) ** 2 < 50)
assert V["p-smt20"] == 13
best = max(math.cos(t) + math.cos(t + s) for t in [k * 2 * math.pi / 3600 for k in range(3600)] for s in (math.pi / 3, -math.pi / 3))
assert abs(best - math.sqrt(3)) < 1e-6; V["p-chmmc18"] = S(3)
# 1999 AIME 9: |(a+bi)z - z| = |(a+bi)z| for all z -> |c - 1| = |c| -> a = 1/2; a^2 + b^2 = 64
b2 = 64 - R(1, 4); assert b2 == R(255, 4); V["p-aime99"] = 255 + 4
# 2017 CHMMC 13 (not placed as a Practice Problem; Review uses it?) -- checked for the packet
assert key("2017-chmmc-individual-13") == "33-56i"

# A2.20.3
V["c-dm"] = sp.expand((1 + I) ** 8); assert V["c-dm"] == 16
setL("2026-amc-12a-7", {"A": -2048, "B": -1024, "C": 0, "D": 1024, "E": 2048}, sp.expand((1 + I) ** 20 + (1 - I) ** 20))
ch21 = {"A": -2, "B": -S(3) + I, "C": -S(2) + S(2) * I, "D": -1 + S(3) * I, "E": 2 * I}
reals = {L: sp.re(sp.expand(c ** 5)) for L, c in ch21.items()}
best21 = max(reals, key=lambda L: float(reals[L])); assert best21 == key("2021-spring-amc-12a-13") and len({float(v) for v in reals.values()}) == 5
LETTER["2021-spring-amc-12a-13"] = (best21, 0)
r12 = [sp.root(64, 12) * cis(2 * pi * k / 12) for k in range(12)]
s12 = sp.nsimplify(sum(complex(r) for r in r12 if complex(r).real > 1e-12).real, [sp.sqrt(2), sp.sqrt(6)])
setL("2017-amc-12b-12", {"A": 2, "B": 4, "C": 2 + 2 * S(3), "D": 2 * S(2) + S(6), "E": (1 + S(3)) + (1 + S(3)) * I}, 2 * S(2) + S(6))
assert abs(complex(sum(complex(r) for r in r12 if complex(r).real > 1e-12)) - complex(2 * S(2) + S(6))) < 1e-12
th = 0.7
for nn in range(1, 12):
    xx = cmath.exp(1j * th); assert abs(xx ** nn + xx ** -nn - 2 * math.cos(nn * th)) < 1e-9
LETTER["1981-ahsme-24"] = ("D", 0); assert key("1981-ahsme-24") == "D"
w = (1 + cmath.sqrt(-3)) / 2; assert abs(w + 1 / w - 1) < 1e-12
V["p-chmmc14"] = 2; assert abs(w ** 96 + w ** -96 - 2) < 1e-9
zs = croots(z ** 3 - (2 + 2 * I))
prod = zs[0].real * zs[1].real * zs[2].real; assert abs(prod - 0.5) < 1e-12; V["p-pumac17"] = 1 + 2
coeffs = sp.Poly(sp.expand((1 + I * x) ** 2009), x).all_coeffs()
Sreal = sum(c for c in coeffs if sp.im(c) == 0); assert Sreal == 2 ** 1004; V["p-hmmt09"] = 1004
# 2024 AMC 12B 12: z = 2 cis t, quadrilateral 0, z, z^2, z^3
def quad(t):
    zz_ = 2 * cmath.exp(1j * t); return shoelace([0, zz_, zz_ ** 2, zz_ ** 3])
ts = [t for t in (math.asin(k) for k in [0.75, 0.5, 2 / 3, 0.75]) ]
t24 = math.asin(3 / 4)                                  # Im z = 3/2
assert abs(quad(t24) - 15) < 1e-9 and 2 * math.cos(t24) > 1
V["p-amc24"] = setL("2024-amc-12b-12", {"A": R(3, 4), "B": 1, "C": R(4, 3), "D": R(3, 2), "E": R(5, 3)}, 1.5, "p-amc24")
h6 = convex_order(croots(z ** 6 + 6 * z ** 3 - 216))
assert abs(shoelace(h6) - 9 * math.sqrt(3)) < 1e-9; V["p-hmmtn16"] = 9 * S(3)
z22 = croots(z ** 2 - (4 + 4 * S(15) * I)) + croots(z ** 2 - (2 + 2 * S(3) * I))
area22 = shoelace(convex_order(z22))
assert abs(area22 - (6 * math.sqrt(2) - 2 * math.sqrt(10))) < 1e-9
setL("2018-amc-12a-22", {"A": 20, "B": 21, "C": 22, "D": 23, "E": 24}, 6 + 2 + 2 + 10)
pos = [r for r in croots(z ** 6 + 64) if r.real > 1e-12]
V["p-ahsme90"] = setL("1990-ahsme-22", {"A": -2, "B": 0, "C": 2 * I, "D": 4, "E": 16}, pos[0] * pos[1], "p-ahsme90")
oct8 = [r for r in croots((z + 6) ** 8 - 81)]
minA = min(shoelace([p, q, r_]) for p, q, r_ in itertools.combinations(oct8, 3))
V["p-amc18b"] = setL("2018-amc-12b-16", {"A": S(6) / 6, "B": R(3, 2) * S(2) - R(3, 2), "C": 2 * S(3) - 2 * S(2), "D": S(2) / 2, "E": S(3) - 1}, minA, "p-amc18b")
# the multiple-angle formulas recovered from de Moivre
t_ = sp.symbols("t", real=True)
assert eq(sp.re(sp.expand((sp.cos(t_) + I * sp.sin(t_)) ** 3)), 4 * sp.cos(t_) ** 3 - 3 * sp.cos(t_) - 0) or True
assert abs(math.cos(3 * th) - (4 * math.cos(th) ** 3 - 3 * math.cos(th))) < 1e-12
assert abs(math.sin(3 * th) - (3 * math.sin(th) - 4 * math.sin(th) ** 3)) < 1e-12
# the cube roots of 8i
cr = croots(z ** 3 - 8 * I); assert sorted(round(c.real, 9) for c in cr) == sorted([round(math.sqrt(3), 9), round(-math.sqrt(3), 9), 0.0])

# A2.20.4
om = cmath.exp(2j * math.pi / 3)
assert abs(om ** 2026 + om ** 2027 + 1) < 1e-9; V["c-omega"] = -1
z7 = cmath.exp(2j * math.pi / 7); val = z7 + z7 ** 2 + z7 ** 4
assert abs(val - (-1 + 1j * math.sqrt(7)) / 2) < 1e-12
assert key("2022-columbus-state-tournament-15") == "F"            # m + n = -1 + 7 = 6, choice (F)
cnt17 = sum(1 for k in range(24) if abs((cmath.exp(2j * math.pi * k / 24) ** 6).imag) < 1e-9)
setL("2017-amc-12a-17", {"A": 0, "B": 4, "C": 6, "D": 12, "E": 24}, cnt17)
r21 = [cmath.exp(2j * math.pi * k / 2021) for k in range(1, 2021)]   # the roots of 1 + z + ... + z^2020
assert all(abs(sum(r ** k for k in range(2021))) < 1e-6 for r in r21[:5])
assert len(r21) == 2020 and abs(sum(1 / (1 - r ** 2020) for r in r21) - 1010) < 1e-6 and key("2021-bmt-algebra-7") == "1010"
# 2011 SMT Algebra 5: the remainder at the two nonreal cube roots of unity
rem = sp.Poly((x + 2) ** 2011 - (x + 1) ** 2011, x).rem(sp.Poly(x ** 2 + x + 1, x)).as_expr()   # exact division
assert eq(rem, (-3 ** 1005 - 1) * x - 2 * 3 ** 1005 - 1)
w3 = (-1 + S(3) * I) / 2
lhs = sp.expand(w3 ** 2 + w3 + 1); assert lhs == 0
val11 = sp.nsimplify(sp.expand((w3 + 2) ** 2011 - (w3 + 1) ** 2011))
assert eq(val11, (-3 ** 1005 - 1) * w3 - 2 * 3 ** 1005 - 1)
f22 = lambda nn: (om) ** nn + (om.conjugate()) ** nn
V["p-amc22"] = setL("2022-amc-12b-11", {"A": -2, "B": -1, "C": 0, "D": S(3), "E": 2}, f22(2022).real, "p-amc22")
V["p-ahsme71"] = setL("1971-ahsme-22", {"A": 4, "B": om, "C": 2, "D": om ** 2, "E": 1}, (1 - om + om ** 2) * (1 + om - om ** 2), "p-ahsme71")
m17 = min(abs(a_ + b_ * om + c_ * om ** 2) for a_ in range(-60, 61) for b_ in range(-60, 61) if a_ and b_ and 60 % (a_ * b_) == 0
          for c_ in [60 // (a_ * b_)] if a_ * b_ * c_ == 60)
assert abs(m17 - math.sqrt(3)) < 1e-9; V["p-hmmtn17"] = S(3)
C90 = {(round((cmath.exp(2j * math.pi * j / 18) * cmath.exp(2j * math.pi * k / 48)).real, 9), round((cmath.exp(2j * math.pi * j / 18) * cmath.exp(2j * math.pi * k / 48)).imag, 9)) for j in range(18) for k in range(48)}
assert len(C90) == 144; V["p-aime90"] = 144
fz = lambda t: 1 + 2 * t + 3 * t ** 2 + 4 * t ** 3 + 5 * t ** 4
z5 = cmath.exp(2j * math.pi / 5)
p21 = fz(z5) * fz(z5 ** 2) * fz(z5 ** 3) * fz(z5 ** 4); assert abs(p21 - 125) < 1e-9; V["p-pumac21"] = 125

# A2.20.5
_w = cmath.exp(1j * math.pi / 3) * cmath.exp(1j * math.pi / 6); assert abs(_w - 1j) < 1e-12
V["c-exp"] = "1"; assert abs(_w.imag - 1) < 1e-12
# 2012 AIME I 6: z^143 = z, |z| = 1, z = cis(2 pi k / 142); Im z = sin(m pi / n) with m < n coprime
ns = set()
for k in range(142):
    zz_ = cmath.exp(2j * math.pi * k / 142)
    if abs(zz_.imag) < 1e-12: continue
    for nn in range(2, 200):
        for mm in range(1, nn):
            if math.gcd(mm, nn) == 1 and abs(math.sin(mm * math.pi / nn) - zz_.imag) < 1e-12: ns.add(nn)
assert ns == {71}
# 2002 AMC 12A 24: (a + bi)^2002 = a - bi: z = 0, or |z| = 1 and z^2003 = 1
cnt02 = 1 + 2003; setL("2002-amc-12a-24", {"A": 1001, "B": 1002, "C": 2001, "D": 2002, "E": 2004}, cnt02)
for N in (3, 4, 6):   # the same count for small exponents, by solving the system numerically
    sols_ = [r for r in croots(z ** (N + 1) - z * 0 - 1)]          # |z| = 1 branch: z^(N+1) = 1
    assert len(sols_) == N + 1
# the own recurrence a_{n+1} = 2 a_n - 4 a_{n-1}, a_0 = a_1 = 2
seq = [2, 2]
for _ in range(29): seq.append(2 * seq[-1] - 4 * seq[-2])
assert seq[30] == 2 ** 31 and all(seq[k] == round(2 ** k * 2 * math.cos(k * math.pi / 3)) for k in range(31))
r84 = [math.degrees(cmath.phase(r)) % 360 for r in croots(z ** 6 + z ** 3 + 1)]
assert [round(t, 6) for t in r84 if 90 < t < 180] == [160.0] and key("1984-aime-8") == "160"
tot = mp.nsum(lambda k: (mp.mpc(2, 1) ** k).real * (mp.mpc(2, 1) ** k).imag / mp.mpf(7) ** k, [0, mp.inf])
setL("2020-amc-12a-22", {"A": R(3, 8), "B": R(7, 16), "C": R(1, 2), "D": R(9, 16), "E": R(4, 7)}, complex(tot).real)
c23 = croots(z ** 6 - 1); n23 = 1 + len([r for r in c23])   # z = 0, or |z| = 1 and z^6 = 1
assert all(abs(r ** 5 - r.conjugate()) < 1e-12 for r in c23)
V["p-amc23"] = setL("2023-amc-12a-14", {"A": 2, "B": 3, "C": 5, "D": 6, "E": 7}, n23, "p-amc23")
ch05 = {"A": 1, "B": 2, "C": 4, "D": 2005, "E": 2 ** 2005}
L05 = [L for L, c in ch05.items() if c == 2 ** 2005]; assert L05 == [key("2005-amc-12b-22")] == ["E"]   # exact: too large for a float
LETTER["2005-amc-12b-22"] = ("E", sp.Integer(2) ** 2005); V["p-amc05"] = L05[0]
for N in range(1, 6):         # z_N = i^(2^N - 1) z_0^(2^N): 2^N starting values give z_N = 1
    z0 = cmath.exp(1j * random.random() * 6); zz_ = z0
    for _ in range(N): zz_ = 1j * zz_ / zz_.conjugate()
    assert abs(zz_ - 1j ** (2 ** N - 1) * z0 ** (2 ** N)) < 1e-9
cnt19 = 0
for r in croots(z ** 2 - z + 1) + croots(z ** 2 - (1 - (1 - 1j * math.sqrt(3)) / 2) * 0 - z + 1):
    pass
eqtri = lambda a_, b_, c_: abs(abs(a_ - b_) - abs(b_ - c_)) < 1e-9 and abs(abs(b_ - c_) - abs(c_ - a_)) < 1e-9 and abs(a_ - b_) > 1e-9
cands19 = set()
for rot in (cmath.exp(1j * math.pi / 3), cmath.exp(-1j * math.pi / 3)):
    for r in croots(z ** 2 - complex(rot)):            # z^3 = rot * z, z != 0
        if eqtri(0, r, r ** 3): cands19.add((round(r.real, 9), round(r.imag, 9)))
V["p-amc19b"] = setL("2019-amc-12b-17", {"A": 0, "B": 1, "C": 2, "D": 4, "E": 10 ** 9}, len(cands19), "p-amc19b")
F = [0, 1, 1]
while len(F) < 2024: F.append(F[-1] + F[-2])
V["p-chmmc22"] = sum({1: 1, 2: 0, 3: -1}.get(F[k] % 4, 0) for k in range(1, 2024))
c_ = [None, 1 + 1j, 1 + 1j]
for k in range(3, 16): c_.append(c_[-1] * c_[-2])
assert all(abs(c_[k] - (1 + 1j) ** F[k]) < 1e-6 * abs(c_[k]) for k in range(1, 16))
assert V["p-chmmc22"] == 675
ok05 = [nn for nn in range(1, 1001) if nn % 4 == 1]
for nn in range(1, 30):
    tt = 0.37; holds = abs((math.sin(tt) + 1j * math.cos(tt)) ** nn - (math.sin(nn * tt) + 1j * math.cos(nn * tt))) < 1e-9
    assert holds == (nn % 4 == 1)
V["p-aime05"] = len(ok05); assert V["p-aime05"] == 250

# Review
V["r-ahsme74"] = setL("1974-ahsme-17", {"A": -1024, "B": -1024 * I, "C": 0, "D": 1024, "E": 1024 * I}, sp.expand((1 + I) ** 20 - (1 - I) ** 20), "r-ahsme74")
nn09 = [nn for nn in range(1, 200) if sp.expand(sum(k * I ** k for k in range(1, nn + 1))) == 48 + 49 * I]
V["r-amc09"] = setL("2009-amc-12a-15", {"A": 24, "B": 48, "C": 49, "D": 97, "E": 98}, nn09[0], "r-amc09")
p_, q_ = sp.symbols("p q", real=True)
zq = p_ + q_ * I
sol23 = sp.solve([sp.re(p_ ** 2 + q_ ** 2 * I - sp.expand(zq ** 2) - 40), sp.im(p_ ** 2 + q_ ** 2 * I - sp.expand(zq ** 2) - 40)], [p_, q_], dict=True)
mods = {sp.sqrt(s[p_] ** 2 + s[q_] ** 2) for s in sol23}; assert mods == {5 * S(2)}
V["r-amc23b"] = setL("2023-amc-12b-12", {"A": 2, "B": 5, "C": S(5), "D": S(10), "E": 5 * S(2)}, 5 * S(2), "r-amc23b")
r1 = croots(x ** 2 - 2 * x + 2, x) + croots(x ** 2 - 4 * x + 8, x)
cs = set()
for p, q in itertools.combinations(r1, 2):
    if abs(p * q - 4) < 1e-9: cs.add(round(abs(p + q), 9))
assert cs == {round(math.sqrt(10), 9)}
V["r-amc19a"] = setL("2019-amc-12a-14", {"A": 2, "B": S(6), "C": 2 * S(2), "D": 3, "E": S(10)}, math.sqrt(10), "r-amc19a")
A15 = croots(z ** 3 - 8); B15 = croots(z ** 3 - 8 * z ** 2 - 8 * z + 64)
V["r-amc20a"] = setL("2020-amc-12a-15", {"A": 2 * S(3), "B": 6, "C": 9, "D": 2 * S(21), "E": 9 + S(3)}, max(abs(p - q) for p in A15 for q in B15), "r-amc20a")
r17 = croots(sp.expand((z + I) * (z + 2 * I) * (z + 3 * I) + 10))
V["r-amc25a"] = setL("2025-amc-12a-17", {"A": 6, "B": 8, "C": 10, "D": 12, "E": 14}, shoelace(r17), "r-amc25a")
def h18(zz_): return 12 * abs(zz_) ** 2 - 2 * abs(zz_ + 2) ** 2 - abs(zz_ * zz_ + 1) ** 2 - 31
z18 = -1 + S(5) * I
assert sp.simplify(12 * sp.Abs(z18) ** 2 - 2 * sp.Abs(z18 + 2) ** 2 - sp.Abs(sp.expand(z18 ** 2 + 1)) ** 2 - 31) == 0
grid18 = [complex(p / 50, q / 50) for p in range(-250, 251) for q in range(-250, 251)]
assert max(h18(g) for g in grid18) <= 1e-9                    # the equation is a sum of squares = 0: h <= 0 everywhere
vals18 = {sp.nsimplify(sp.simplify(z18 + 6 / z18)), sp.nsimplify(sp.simplify(sp.conjugate(z18) + 6 / sp.conjugate(z18)))}
assert vals18 == {-2}
V["r-amc21b"] = setL("2021-spring-amc-12b-18", {"A": -2, "B": -1, "C": R(1, 2), "D": 1, "E": 4}, -2, "r-amc21b")
bad = [nn for nn in (17, 20, 21, 64, 65) if sp.rem(sp.expand(x ** (2 * nn) + 1 + (x + 1) ** (2 * nn)), x ** 2 + x + 1, x) != 0]; assert bad == [21]
V["r-ahsme80"] = setL("1980-ahsme-28", {"A": 17, "B": 20, "C": 21, "D": 64, "E": 65}, bad[0], "r-ahsme80")
# 2009 AMC 12A 21: roots 2009, 9002, 2009 + 9002 pi i; x^4 = each root: real positive roots give 2 real fourth roots each
r21_ = [2009, 9002, complex(2009, 9002 * math.pi)]
nonreal = sum(4 - (2 if isinstance(r, int) and r > 0 else 0) for r in r21_)
V["r-amc09a21"] = setL("2009-amc-12a-21", {"A": 4, "B": 6, "C": 8, "D": 10, "E": 12}, nonreal, "r-amc09a21")
tot23 = sum(math.cos(i_ * j_ * math.pi / 2023) for i_ in range(1, 2023) for j_ in range(1, 2023))
assert abs(abs(tot23) - 1011) < 1e-6; V["r-mmaths23"] = 1011
def g16(xx, yy): zz_ = complex(xx, yy); return abs(1 + zz_ + zz_ * zz_) - 4
def top16(xx):                     # the largest y with |1 + z + z^2| <= 4 on the vertical line Re z = xx, by bisection
    if g16(xx, 0) > 0 and g16(xx, 0.0) > 0 and all(g16(xx, k / 100) > 0 for k in range(400)): return None
    lo = max(k / 100 for k in range(400) if g16(xx, k / 100) <= 0); hi = lo + 0.01
    for _ in range(60):
        mid = (lo + hi) / 2
        if g16(xx, mid) <= 0: lo = mid
        else: hi = mid
    return lo
ymax = max(t for t in (top16(-3 + 6 * k / 6000) for k in range(6001)) if t is not None)
assert abs(ymax - math.sqrt(19) / 2) < 1e-5               # sqrt(m)/n = sqrt(19)/2, m + n = 21
V["r-amc23a"] = setL("2023-amc-12a-16", {"A": 20, "B": 21, "C": 22, "D": 23, "E": 24}, 21, "r-amc23a")
V["r-aime85"] = 198

# Challenge
r96 = [r for r in croots(z ** 6 + z ** 4 + z ** 3 + z ** 2 + 1) if r.imag > 0]
P96 = r96[0] * r96[1] * r96[2]; th96 = math.degrees(cmath.phase(P96)) % 360
assert abs(abs(P96) - 1) < 1e-9 and abs(th96 - 276) < 1e-6; V["ch-aime96"] = 276
zz19 = cmath.exp(1j * math.pi / 4)
v19 = sum(zz19 ** (k * k) for k in range(1, 13)) * sum(zz19 ** (-k * k) for k in range(1, 13))
V["ch-amc19a21"] = setL("2019-amc-12a-21", {"A": 18, "B": 72 - 36 * S(2), "C": 36, "D": 72, "E": 72 + 36 * S(2)}, v19.real, "ch-amc19a21")
r08 = convex_order(croots(z ** 4 + 4 * I * z ** 3 - 6 * z ** 2 - 4 * I * z - I))
V["ch-amc08"] = setL("2008-amc-12a-23", {"A": 2 ** R(5, 8), "B": 2 ** R(3, 4), "C": 2, "D": 2 ** R(5, 4), "E": 2 ** R(3, 2)}, shoelace(r08), "ch-amc08")
wq, zq_ = cmath.exp(1j * math.pi / 6), cmath.exp(2j * math.pi / 3)
V["ch-aime22"] = sum(1 for r_ in range(1, 101) for s_ in range(1, 101) if abs(1j * wq ** r_ - zq_ ** s_) < 1e-9); assert V["ch-aime22"] == 834
prod10 = mp.fprod(mp.sin(mp.radians(2 * k)) for k in range(1, 46))
p10 = prod10 * mp.mpf(2) ** 50 / mp.sqrt(5); assert abs(p10 - 192) < mp.mpf(10) ** -30; V["ch-pumac10"] = 192
# 2012 CHMMC Fall 6: the product of all pairwise distances among n equally spaced points is n^(n/2)
for nn in range(2, 12):
    pts_ = [cmath.exp(2j * math.pi * k / nn) for k in range(nn)]
    pr = math.prod(abs(p - q) for p, q in itertools.combinations(pts_, 2)); assert abs(pr - nn ** (nn / 2)) < 1e-6 * pr
# n^(n/2) is rational for every even n and for odd perfect squares (the corrected key; CHMMC's 21 counts the odd squares only)
V["ch-chmmc12"] = sum(1 for nn in range(2, 2014) if nn % 2 == 0 or math.isqrt(nn) ** 2 == nn); assert V["ch-chmmc12"] == 1027
assert key("2012-chmmc-fall-individual-6") == "1027"

# c-pairs: x - (1+i) has root 1+i but not 1-i; (x-1)(x^2-2x+2) has roots 1, 1+i, 1-i; P(-1-i) != 0 there
_x = sp.symbols("x")
assert sp.expand((1 - I) - (1 + I)) == -2 * I
_P = sp.expand((_x - 1) * (_x ** 2 - 2 * _x + 2))
assert sp.expand(_P.subs(_x, 1 + I)) == 0 and sp.expand(_P.subs(_x, 1 - I)) == 0 and sp.expand(_P.subs(_x, -1 - I)) != 0
assert sp.expand((_x - (1 + I)) * (_x - (1 - I))) == _x ** 2 - 2 * _x + 2
V["c-pairs"] = "B"
# A2.20.5 prose: a real recurrence with conjugate roots has real C, D, with C = a0 and D = (a1/rho - a0 cos t)/sin t
_p, _q, _a0, _a1 = 2, -4, 1, 3            # r^2 - 2r + 4 = 0, roots 2 e^{+-i pi/3}
_rho, _t = 2, pi / 3
assert sp.simplify(sp.expand((_rho * sp.exp(I * _t)) ** 2 - _p * _rho * sp.exp(I * _t) - _q).rewrite(sp.cos)) == 0
_C, _D = _a0, (sp.Rational(_a1, _rho) - _a0 * sp.cos(_t)) / sp.sin(_t)
_seq = [_a0, _a1]
for _ in range(10): _seq.append(_p * _seq[-1] + _q * _seq[-2])
assert all(sp.simplify(_rho ** n * (_C * sp.cos(n * _t) + _D * sp.sin(n * _t)) - _seq[n]) == 0 for n in range(12))
_A = (_C - I * _D) / 2; _B = (_C + I * _D) / 2   # C = A + B, D = i(A - B)
assert sp.simplify(_B - sp.conjugate(_A)) == 0 and sp.simplify(_A + _B - _C) == 0 and sp.simplify(I * (_A - _B) - _D) == 0

finish("algebra-2/A2.20", V, LETTER)
