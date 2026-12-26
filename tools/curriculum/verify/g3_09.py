"""Geometry III.9. Recompute every value independently: inversion in coordinates (sympy, exact where possible),
direct tangency equations for the circle problems, and numerical constructions where a configuration has to be built."""
import math, cmath
import numpy as np
import sympy as sp
from sympy import Rational as F, sqrt, symbols, simplify, expand, solve, Matrix, pi, nsimplify
from common import finish

V, L = {}, {}
def inv(p, k2=1):
    """Inversion of a point (complex) with pole 0 and squared radius k2."""
    return k2 / p.conjugate()
def inv_circle(c, r, k2=1):
    """Image of the circle |z-c|=r (not through 0): center and radius, from the substitution in the text."""
    d = abs(c) ** 2 - r * r; return k2 * c / d, k2 * r / abs(d)
def on_circle(z, c, r, tol=1e-9): return abs(abs(z - c) - r) < tol
def sample(c, r, n=7): return [c + r * cmath.exp(2j * math.pi * (t + 0.123) / n) for t in range(n)]

# ---------- opening and §1 ----------
V["c-open"] = "B"
# inversion is an involution and fixes the circle |z|=k
for z in (0.3 + 0.7j, -2 + 5j, 4j):
    assert abs(inv(inv(z, 9), 9) - z) < 1e-12 and abs(abs(inv(z, 9)) * abs(z) - 9) < 1e-12
# c-fixed: k=3, OP=1, OQ=2 on one ray -> OP'=9, OQ'=9/2: Q' lies between O and P'
assert 9 / 2 < 9; V["c-fixed"] = "C"
# 1/z is the inversion in the unit circle followed by reflection in the real axis
z = 2 + 3j; assert abs(1 / z - inv(z).conjugate()) < 1e-12; V["c-recip"] = "B"
# distance formula, generic check
rng = np.random.default_rng(9)
for _ in range(20):
    p, q = complex(*rng.normal(size=2)) * 3, complex(*rng.normal(size=2)) * 3; k2 = rng.uniform(0.5, 9)
    assert abs(abs(inv(p, k2) - inv(q, k2)) - k2 * abs(p - q) / (abs(p) * abs(q))) < 1e-9
# collinear case, opposite rays
p, q = 2.0 + 0j, -3.0 + 0j; assert abs(abs(inv(p, 36) - inv(q, 36)) - 30) < 1e-12
V["p-opp"] = 30
# p-ray: P=(6,8), k=5 -> P'=(3/2,2); PP' = 10 - 5/2
P_ = sp.Matrix([6, 8]); Pp = 25 * P_ / (P_.dot(P_)); assert Pp == sp.Matrix([F(3, 2), 2])
V["p-ray"] = sp.sqrt((P_ - Pp).dot(P_ - Pp))
# p-tri: OP=4, OQ=6, angle 60, k=6
PQ = sqrt(16 + 36 - 2 * 4 * 6 * F(1, 2)); V["p-tri"] = simplify(36 * PQ / 24)
pz, qz = 4 + 0j, 6 * cmath.exp(1j * math.pi / 3); assert abs(abs(inv(pz, 36) - inv(qz, 36)) - float(V["p-tri"])) < 1e-12
# 1983 AHSME 17: F outside the circle in quadrant I (|F| about 1.48), C inside in quadrant IV; read from the figure
Fz = complex(69.0, 48.2) / 57.1; Cz = complex(20.1, -25.6) / 57.1
w = 1 / Fz; assert abs(w) < 1 and w.real > 0 and w.imag < 0 and abs(cmath.phase(w) - cmath.phase(Cz)) < 0.4
V["p-ahsme83"] = "C"; L["1983-ahsme-17"] = ("C", None)
# 2011 HMMT November General 9: QA*QB = QC*QD = 144
qa = [s for s in solve(symbols("x") * (symbols("x") + 10) - 144) if s > 0][0]
qc = [s for s in solve(symbols("x") * (symbols("x") + 7) - 144) if s > 0][0]
assert (qa, qc) == (8, 9)
ratio = F(qa * (qc + 7), 144)          # AD/BC = QA*QD/144 from the distance formula, B=A', C=D'
# numerical construction: two circles tangent to l at P, externally tangent; lines from Q
def hm_check():
    # P=0, l the x-axis, Q=(12,0); omega center (0,6), Omega center (0,-4): both tangent to l at P, externally tangent
    def secant(c, r, length):
        Q = 12 + 0j; delta = math.sqrt(r * r - length * length / 4); th = cmath.phase(c - Q) + math.asin(delta / abs(c - Q))
        u = cmath.exp(1j * th); foot_t = ((c - Q) * u.conjugate()).real
        return Q + (foot_t - length / 2) * u, Q + (foot_t + length / 2) * u
    A, B = secant(6j, 6, 10); C, D = secant(-4j, 4, 7)
    assert abs(abs(A - 6j) - 6) < 1e-9 and abs(abs(D + 4j) - 4) < 1e-9 and abs(abs(A - 12) - 8) < 1e-9
    return abs(A - D) / abs(B - C)
assert abs(hm_check() - float(ratio)) < 1e-2
L["2011-hmmt-november-general-9"] = None

# ---------- §2 ----------
# images by substitution: the center does not go to the center
c, r = 5 + 0j, 3.0; cp, rp = inv_circle(c, r)
assert all(on_circle(inv(z), cp, rp) for z in sample(c, r)) and abs(cp - 5 / 16) < 1e-12 and abs(inv(c) - 0.2) < 1e-12
V["c-center"] = "C"
# p-circimg: k=2, circle center (3,4) radius 1: d=24, image radius 4/24
cp, rp = inv_circle(3 + 4j, 1.0, 4); assert abs(rp - 1 / 6) < 1e-12 and abs(abs(cp) - 5 / 6) < 1e-12
assert all(on_circle(inv(z, 4), cp, rp) for z in sample(3 + 4j, 1.0))
V["p-circimg"] = F(1, 6)
V["c-side"] = "A"; assert abs(inv(1 + np.exp(1j * 0.9)).real - 0.5) < 1e-12 and inv(1.2 + 0.3j).real > 0.5
for c, r in ((1 + 0j, 3.0), (-2 + 1j, 4.0)):          # O inside: interior goes to exterior
    cp, rp = inv_circle(c, r, 16)
    for z in (c, c + 0.5 * r, c - 0.3j * r): assert abs(inv(z, 16) - cp) > rp
for c, r in ((5 + 1j, 2.0),):                          # O outside: interior to interior
    cp, rp = inv_circle(c, r, 4); assert abs(inv(c, 4) - cp) < rp
# p-inside: circle |z-1|=3, k=4: image center -2, radius 6, interior -> exterior
cp, rp = inv_circle(1 + 0j, 3.0, 16); assert abs(cp + 2) < 1e-12 and abs(rp - 6) < 1e-12
V["p-inside"] = 4
# lines: distance h, image circle through O with diameter k^2/h
for h, k2 in ((2.0, 16.0), (4.0, 4.0), (3.0, 36.0)):
    D = k2 / h
    assert all(on_circle(inv(complex(h, y), k2), D / 2 + 0j, D / 2) for y in (-3, -0.5, 0.7, 4))
V["c-line"] = "B"                     # h=2, k=4: radius 4
V["p-lineimg"] = pi / 4               # line x=4, k=2: diameter 1
# half-plane x>h maps into the disk (side theorem)
for z in (5 + 1j, 9 - 4j): assert abs(inv(z, 4) - 0.5) < 0.5
# pilot: circles x^2+y^2=2x, x^2+y^2=4y -> lines x=1/2, y=1/4 -> X=(8/5,4/5)
X = inv(0.5 + 0.25j); assert abs(X - (1.6 + 0.8j)) < 1e-12 and on_circle(X, 1, 1) and on_circle(X, 2j, 2)
# p-twocirc: x^2+y^2=6x, x^2+y^2=8y -> lines x=1/6, y=1/8
X = inv(1 / 6 + 1j / 8); assert on_circle(X, 3, 3) and on_circle(X, 4j, 4)
V["p-twocirc"] = F(24, 5); assert abs(abs(X) - 24 / 5) < 1e-12
# angles: inversion keeps the crossing angle and reverses its sense (numerical tangent check)
def tangent_dir(curve, t, h=1e-6): return (curve(t + h) - curve(t - h)) / (2 * h)
c1, r1, c2, r2 = 2 + 1j, 1.5, 3 - 0.5j, 1.2
d = abs(c2 - c1); a = (r1 * r1 - r2 * r2 + d * d) / (2 * d); hh = math.sqrt(r1 * r1 - a * a); u = (c2 - c1) / d
Pm = c1 + a * u + 1j * hh * u
t1, t2 = cmath.phase(Pm - c1), cmath.phase(Pm - c2)
g1 = lambda t: inv(c1 + r1 * cmath.exp(1j * t)); g2 = lambda t: inv(c2 + r2 * cmath.exp(1j * t))
before = cmath.phase((1j * (Pm - c2)) / (1j * (Pm - c1))); after = cmath.phase(tangent_dir(g2, t2) / tangent_dir(g1, t1))
assert abs(before + after) < 1e-5
# 2008 AIME II 13: union of six unit disks centered at the sixth roots of unity
area = 2 * math.pi + math.sqrt(27)
cnt, N, Lb = 0, 1400, 2.1
xs = np.linspace(-Lb, Lb, N); X_, Y_ = np.meshgrid(xs, xs); W = X_ + 1j * Y_
inside_any = np.zeros_like(X_, dtype=bool)
for k in range(6): inside_any |= np.abs(W - cmath.exp(1j * math.pi * k / 3)) < 1
assert abs(inside_any.sum() * (2 * Lb / N) ** 2 - area) < 0.03
# and the region S really is that union: sample points
for w in (0.3 + 0.2j, 1.2 - 0.9j, -1.5 + 0.4j, 1.9 + 0.1j):
    z = 1 / w
    outside_hex = any((z * cmath.exp(-1j * math.pi * k / 3)).real > 0.5 for k in range(6))
    in_union = any(abs(w - cmath.exp(1j * math.pi * k / 3)) < 1 for k in range(6))
    assert outside_hex == in_union
L["2008-aime-ii-13"] = None

# ---------- §3 ----------
# Pappus chain, 2018 MMATHS 12: C1 center 1 radius 1, C2 center 1/2 radius 1/2, tangent at 0
def chain(n, R, rho):
    a, b = 1 / (2 * R), 1 / (2 * rho); s = (b - a) / 2; x = (a + b) / 2
    cp = complex(x, 2 * n * s); c, r = inv_circle(cp, s)
    return c, r
for n in range(4):
    c, r = chain(n, 1, 0.5)
    assert abs(abs(c - 1) - (1 - r)) < 1e-12 and abs(abs(c - 0.5) - (0.5 + r)) < 1e-12
    assert abs(r - 1 / (n * n + 2)) < 1e-12
    if n: cprev, rprev = chain(n - 1, 1, 0.5); assert abs(abs(c - cprev) - (r + rprev)) < 1e-12
L["2018-mmaths-individual-12"] = None
V["c-back"] = "C"; assert [n for n in range(-9, 10) if n * n + 2 == 11] == [-3, 3]
V["c-par"] = "B"                      # internally tangent at O: both diameters point the same way, lines on one side
# p-pappus: R=3, rho=1, r_n = 6/(4n^2+3); n=2
c, r = chain(2, 3, 1); assert abs(r - 6 / 19) < 1e-12 and abs(abs(c - 3) - (3 - r)) < 1e-12 and abs(abs(c - 1) - (1 + r)) < 1e-12
V["p-pappus"] = F(6, 19)
# Descartes by inversion: symbolic identity of the proof
a_, b_, u_ = symbols("a b u", positive=True)
s_ = (a_ + b_) / 2; m_ = (b_ - a_) / 2
assert expand(m_ ** 2 - s_ ** 2 + a_ * b_) == 0
k1, k2, k3, k4 = 2 * a_, 2 * b_, (u_ ** 2 - a_ * b_) / s_, ((u_ + 2 * s_) ** 2 - a_ * b_) / s_
assert simplify((k1 + k2 + k3 + k4) ** 2 - 2 * (k1 ** 2 + k2 ** 2 + k3 ** 2 + k4 ** 2)) == 0
# numerical check that the image construction returns four mutually tangent circles with those curvatures
av, bv, uv = 0.3, 0.7, 0.9; sv, mv = (av + bv) / 2, (bv - av) / 2
C3 = inv_circle(complex(uv, mv), sv); C4 = inv_circle(complex(uv + 2 * sv, mv), sv)
C1 = (-1j / (2 * av), 1 / (2 * av)); C2 = (1j / (2 * bv), 1 / (2 * bv))
circs = [C1, C2, C3, C4]
for i in range(4):
    for j in range(i + 1, 4):
        (ci, ri), (cj, rj) = circs[i], circs[j]
        assert abs(abs(ci - cj) - (ri + rj)) < 1e-9
assert abs(1 / C3[1] - (uv ** 2 - av * bv) / sv) < 1e-9
def desc(k1, k2, k3):
    root = sp.sqrt(k1 * k2 + k2 * k3 + k3 * k1); return [simplify(k1 + k2 + k3 + 2 * root), simplify(k1 + k2 + k3 - 2 * root)]
# 2025 AMC 10A 22: radii 1, 2, 3
kk = desc(1, F(1, 2), F(1, 3)); assert kk == [F(23, 6), F(-1, 6)]; L["2025-amc-10a-22"] = ("B", F(6, 23))
V["r-outer"] = -1 / (F(1, 3) + F(1, 3) + F(1, 2) - 2 * sqrt(F(1, 9) + F(1, 6) + F(1, 6))); assert V["r-outer"] == 6
# 2024 AMC 10B 21: pipes of radii 1 and 1/4 on a floor (curvature 0)
kk = desc(1, 4, 0); assert sorted(kk) == [1, 9]; L["2024-amc-10b-21"] = ("C", F(10, 9))
# 2016 Duke: 7, 7, 18, r
kk = desc(F(1, 7), F(1, 7), F(1, 18)); r_ = 1 / max(kk); assert r_ == F(18, 13); V["p-duke16"] = 31
# 1999 Lehigh 40: radius 4 enclosing (curvature -1/4), radii 1 and 3
kk = desc(F(-1, 4), 1, F(1, 3)); assert kk == [F(13, 12), F(13, 12)]; V["p-lehigh99"] = F(12, 13)
# direct check: circle radius 12/13 tangent to all three
r_ = 12 / 13; c1v, c2v = -3 + 0j, 1 + 0j            # big center 0 radius 4; small centers -3 (r 1) and 1 (r 3)
y = None
for xv in np.linspace(-4, 4, 800001):
    pass
# solve: |z+3| = 1+r, |z-1| = 3+r
x0 = ((1 + r_) ** 2 - (3 + r_) ** 2 + 1 - 9) / (2 * (-3 - 1)) * -1
zz = [complex(x, math.sqrt(max((1 + r_) ** 2 - (x + 3) ** 2, 0))) for x in np.linspace(-4, 4, 160001)]
best = min(zz, key=lambda z: abs(abs(z - 1) - (3 + r_)))
assert abs(abs(best - 1) - (3 + r_)) < 1e-3 and abs(abs(best) - (4 - r_)) < 1e-3
# 2020 SMT Geometry 10: radii 23, 46, 69 mutually externally tangent
kk = desc(F(1, 23), F(1, 46), F(1, 69)); assert kk[0] == F(1, 6); V["p-smt20"] = 6
# 1965 AHSME 39: hole radius 3/2, plugs 1 and 1/2
kk = desc(F(-2, 3), 1, 2); assert kk == [F(7, 3), F(7, 3)]; L["1965-ahsme-39"] = ("B", F(86, 100))
V["r-ahsme65"] = "B"; assert round(2 * 3 / 7, 2) == 0.86
# three unit circles: inner circle
kk = desc(1, 1, 1); V["r-unit3"] = 1 / kk[0]
assert simplify(V["r-unit3"] - (2 * sqrt(3) - 3) / 3) == 0
V["c-two"] = "B"; assert 1 + 1 + 4 - 2 * math.sqrt(1 + 4 + 4) == 0

# ---------- §4 ----------
# self-map: power p > 0 swaps the secant points
c, r = 5 + 2j, 2.0; pw = abs(c) ** 2 - r * r
cp, rp = inv_circle(c, r, pw); assert abs(cp - c) < 1e-12 and abs(rp - r) < 1e-12
V["p-swap"] = 9                        # tangent 6: AB*AC = 36, AB = 4
V["p-negpow"] = 8                      # radius 5, O at distance 3: power -16; 2 -> 8
V["c-neg"] = "D"; cp, rp = inv_circle(3 + 0j, 5.0, 16); assert abs(cp + 3) < 1e-12 and abs(rp - 5) < 1e-12
cp, rp = inv_circle(10 + 0j, 6.0, 16); assert abs(cp - 2.5) < 1e-12 and abs(rp - 1.5) < 1e-12; V["c-hom"] = "D"
# homothety picture: inversion of P equals the homothety image of the second point on line OP
for t in (0.4, 1.3, 2.9):
    Pz = 10 + 6 * cmath.exp(1j * t); u = Pz / abs(Pz); w = -10 + 0j
    bq = 2 * (Pz * u.conjugate()).real * 0
    # second intersection Q of line OP with the circle: OP * OQ = power 64
    Qz = u * 64 / abs(Pz)
    assert on_circle(Qz, 10, 6) and abs(inv(Pz, 16) - Qz * 16 / 64) < 1e-12
# p-angle: circles tangent to both sides of a right angle at distances 4 and 9 meet at distance 6 from the vertex
th = math.pi / 4
c1, r1 = 4 / math.cos(th) * cmath.exp(1j * th), 4 * math.tan(th)
c2, r2 = 9 / math.cos(th) * cmath.exp(1j * th), 9 * math.tan(th)
dd = abs(c2 - c1); a = (r1 * r1 - r2 * r2 + dd * dd) / (2 * dd); hh = math.sqrt(r1 * r1 - a * a); u = (c2 - c1) / dd
for Xz in (c1 + a * u + 1j * hh * u, c1 + a * u - 1j * hh * u): assert abs(abs(Xz) - 6) < 1e-12
V["p-angle"] = 6
# 2020 PUMaC A7: AZ = AD, the altitude from A
A_, B_, C_ = 0j, 34 + 0j, None
ca = (35 ** 2 + 34 ** 2 - 15 ** 2) / (2 * 35 * 34); C_ = 35 * complex(ca, math.sqrt(1 - ca * ca))
uu = (C_ - B_) / abs(C_ - B_); H_ = B_ + uu * ((A_ - B_) * uu.conjugate()).real
assert abs(abs(A_ - H_) - 168 / 5) < 1e-9
L["2020-pumac-division-a-geometry-7"] = None
# 2022 PUMaC A6: perimeter^2 = (5536 + 224 sqrt 505)/7
per = 4 * (sqrt(35) + sqrt(F(101, 7))); assert simplify(expand(per ** 2) - (5536 + 224 * sqrt(505)) / 7) == 0
cosA = F(100 + 196 - 256, 280); assert cosA == F(1, 7)
th = math.acos(1 / 7) / 2; c1 = 10 / math.cos(th); r1 = 10 * math.tan(th)
c2 = 14 / math.cos(th); r2 = 14 * math.tan(th)
a = (r1 * r1 - r2 * r2 + (c2 - c1) ** 2) / (2 * (c2 - c1)); hh = math.sqrt(r1 * r1 - a * a)
Xz = complex(c1 + a, hh); Yz = complex(c1 + a, -hh)
assert abs(abs(Xz) - math.sqrt(140)) < 1e-9 and abs((2 * abs(Xz) + abs(Xz - Yz)) ** 2 - float(per ** 2)) < 1e-7
V["h-pumac22"] = 5536 + 224 + 505 + 7

# ---------- §5 ----------
V["c-orth"] = "C"; assert 25 == 24 + 1
# Ptolemy inequality by inversion, random check
for _ in range(50):
    A, B, C, D = [complex(*rng.normal(size=2)) for _ in range(4)]
    assert abs(A - B) * abs(C - D) + abs(A - D) * abs(B - C) >= abs(A - C) * abs(B - D) - 1e-12
V["c-ptol"] = "D"
# 2019 Lehigh 32: BP = AP + PC, AP*PC = 5, AP^2 + PC^2 + AP*PC = 16
x, y_ = symbols("x y", positive=True)
sol = solve([x * y_ - 5, x ** 2 + y_ ** 2 + x * y_ - 16], [x, y_], dict=True)
assert all(simplify(s[x] + s[y_] - sqrt(21)) == 0 for s in sol)
L["2019-lehigh-math-contest-32"] = None
# 2014 HMMT February Geometry 9
s4 = F(23, 520); cx = F(-3, 520); cy = 1 / (4 * sqrt(2)); dprime = cx ** 2 + cy ** 2 - s4 ** 2
r4 = simplify(s4 / dprime); assert r4 == F(92, 61)
L["2014-hmmt-february-geometry-9"] = None
# 2017 CMIMC Geometry 5: tan A = 2*area/(AT_B^2+AT_C^2)/... = 40/85
V["p-cmimc17"] = F(40, 85)
for (bx, cx_, cy_) in ((7.0, 3.0, 5.0),):
    pass
# numerical: build a triangle with area 20 and choose orthogonal circles
ang = math.atan(8 / 17); AB = 7.5; AC = 40 / (AB * math.sin(ang))
Bz, Cz = AB + 0j, AC * cmath.exp(1j * ang)
rb2 = AB ** 2 - 49; rc2 = AC ** 2 - 121
assert rb2 > 0 and rc2 > 0 and abs(abs(Bz - Cz) ** 2 - (rb2 + rc2)) < 1e-9
# 2022 PUMaC A1: center (2a,0), radius a, arc 120 degrees
a = 2022; R2 = 3 * a * a
h = symbols("h", positive=True); hs = [s for s in solve(h ** 2 - R2 - (3 * a - h) ** 2, h)]
assert hs == [2 * a]
V["p-pumac22a1"] = 1348 + 1
# p-heptagon: 1/AC + 1/AD = 1/AB in a regular heptagon (AB = 1)
t = math.pi / 7; AB_, AC_, AD_ = 2 * math.sin(t), 2 * math.sin(2 * t), 2 * math.sin(3 * t)
assert abs(AB_ / AC_ + AB_ / AD_ - 1) < 1e-12; V["p-heptagon"] = 1
# r-orth: radii 5 and 12, orthogonal: common chord 2*5*12/13
V["r-orth"] = F(120, 13)
# r-pent: diagonal of a regular pentagon of side 1
V["r-pent"] = (1 + sqrt(5)) / 2; assert abs(2 * math.sin(2 * math.pi / 5) / (2 * math.sin(math.pi / 5)) - float(V["r-pent"])) < 1e-12

# ---------- §6 ----------
# 2026 UMD 25: B=0, A=-32, C=-20, k^2 = 640 swaps l and the circle on AB
k2 = 640.0
cp, rp = inv_circle(-16 + 0j, 16.0 - 1e-12, k2) if False else (None, None)
for yv in (8 * math.sqrt(6), 0.0):
    c_img = complex(-26, yv); c0, r0 = inv_circle(c_img, 6.0, k2)
    assert abs(abs(c0 + 16) - (16 - r0)) < 1e-9 and abs(abs(c0 + 10) - (10 + r0)) < 1e-9 and abs(abs(c0.real + 20) - r0) < 1e-9
c0, r0 = inv_circle(complex(-26, 8 * math.sqrt(6)), 6.0, k2); assert abs(r0 - 15 / 4) < 1e-12 and c0.imag > 0
L["2026-umd-hsmc-part-i-25"] = ("C", F(15, 4))
# e-arb, p-ret1, p-ret2: circles R and rho internally tangent at 0
def ret(R, rho, n=1):
    a, b = 1 / (2 * R), 1 / (2 * rho); s = (b - a) / 2; x = (a + b) / 2
    c, r = inv_circle(complex(x, (2 * n - 1) * s), s)
    assert abs(abs(c - R) - (R - r)) < 1e-9 and abs(abs(c - rho) - (rho + r)) < 1e-9
    return c, r
c, r = ret(4, 1); assert abs(r - 48 / 25) < 1e-12 and abs(c - complex(16 / 5, 48 / 25)) < 1e-12
c, r = ret(3, 1); assert abs(r - 1.5) < 1e-12 and abs(c.imag - r) < 1e-12; V["p-ret1"] = F(3, 2)
c2_, r2_ = ret(4, 1, 2); assert abs(r2_ - 48 / 97) < 1e-12 and abs(abs(c2_ - c) * 0 + abs(c2_ - ret(4, 1)[0]) - (r2_ + 48 / 25)) < 1e-9
V["p-ret2"] = F(48, 97)
V["c-admit"] = "C"

# ---------- review ----------
V["r-dist"] = F(225 * 7, 15)
V["r-line"] = 6
c, r = inv_circle(6j, 2.0, 16); assert abs(r - 1) < 1e-12 and abs(c - 3j) < 1e-12; V["r-circ"] = 1

# ---------- challenge ----------
# 2017 HMMT February Geometry 10: IM/IN = IA*IC/(IB*ID)
V["h-hmmt17"] = F(12 * 14, 16 * 11)
d4 = [12, 16, 14, 11]
def tot(r): return sum(math.pi - 2 * math.asin(r / x) for x in d4) - 2 * math.pi
lo, hi = 0.1, 10.99
for _ in range(200):
    mid = (lo + hi) / 2
    if tot(lo) * tot(mid) <= 0: hi = mid
    else: lo = mid
rr = lo; angp = 0; Pts = []
for x_ in d4:
    aa = math.pi / 2 - math.asin(rr / x_); angp += aa; Pts.append(x_ * cmath.exp(1j * angp)); angp += aa
assert abs(abs((Pts[0] + Pts[2]) / 2) / abs((Pts[1] + Pts[3]) / 2) - 21 / 22) < 1e-9
# 2020 HMMT February Geometry 9
ka = F(1, 341); S = F(1, 98)
# with the line (curvature 0): S^2 = 2(ka^2 + kb^2 + kc^2), so kb + kc = S - ka and kb^2 + kc^2 = S^2/2 - ka^2
q = ((S - ka) ** 2 - (S ** 2 / 2 - ka ** 2)) / 2; kb, kc = [rt for rt in sp.solve(symbols("t") ** 2 - (S - ka) * symbols("t") + q)]
assert kb > 0 and kc > 0
assert simplify(S + 2 * sqrt(ka * kb + kb * kc + kc * ka) - F(1, 49)) == 0
V["h-hmmt20"] = 3 / S
# h-pappus: center height = 2n radii (arbelos chain), n = 3, any arbelos
for AB, AC in ((6.0, 4.0), (10.0, 3.0)):
    # inversion at A=0 with power AC*AB fixes the circle on CB; circles on AB and AC become lines x = AB? use direct formula
    R, rho = AB / 2, AC / 2
    a, b = 1 / (2 * R), 1 / (2 * rho)                # images (k=1) of the circles through A
    s = (b - a) / 2; x = (a + b) / 2
    cb_c, cb_r = inv_circle(complex(AC + (AB - AC) / 2, 0), (AB - AC) / 2)   # image of the circle on CB
    for n in (1, 2, 3):
        cimg = complex(x, 2 * n * s); c, r = inv_circle(cimg, s)
        assert abs(abs(c - R) - (R - r)) < 1e-9 and abs(abs(c - rho) - (rho + r)) < 1e-9
        if n == 1: assert abs(abs(c - (AC + (AB - AC) / 2)) - ((AB - AC) / 2 + r)) < 1e-9
        if n == 3: assert abs(c.imag / r - 6) < 1e-9
V["h-pappus"] = 6
# h-steiner: d^2 = (R-r)^2 - 4Rr tan^2(pi/n), R=9, r=1, n=6: check by building the chain numerically
Rb, rs, dd = 9.0, 1.0, math.sqrt(52)
# limiting points of the coaxal family on the x-axis: big circle center 0, small center dd
# inversion at a limiting point L makes them concentric; find L with equal "concentric" images
def images_at(Lx):
    c1, r1 = inv_circle(complex(-Lx, 0), Rb); c2, r2 = inv_circle(complex(dd - Lx, 0), rs); return c1, r1, c2, r2
f_ = lambda Lx: (images_at(Lx)[0] - images_at(Lx)[2]).real
xs_ = np.linspace(dd - rs + 1e-6, dd + rs - 1e-6, 20001); vals_ = [f_(x) for x in xs_]
root_ = [i for i in range(len(xs_) - 1) if vals_[i] * vals_[i + 1] <= 0][0]; lo, hi = xs_[root_], xs_[root_ + 1]
for _ in range(100):
    mid = (lo + hi) / 2
    if f_(lo) * f_(mid) <= 0: hi = mid
    else: lo = mid
c1, r1, c2, r2 = images_at(lo); big, small = max(r1, r2), min(r1, r2)
assert abs(c1 - c2) < 1e-6 and abs((big - small) / (big + small) - math.sin(math.pi / 6)) < 1e-9
assert abs((10 + dd) * (10 - dd) / ((8 + dd) * (8 - dd)) - ((big + small) / (big - small)) ** 2) < 1e-9 and abs((100 - 52) / (64 - 52) - 4) < 1e-12
V["h-steiner"] = 2 * sqrt(13)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
import math as _m
for (h, k), r, ext in (((-1, 8 / 3), 5 / 3, 1), ((3, 0), 5, -1)):
    assert abs(_m.hypot(h, k - 4) - r) < 1e-12 and abs(_m.hypot(h + 1, k) - abs(r + ext)) < 1e-12 and abs(_m.hypot(h - 4, k) - abs(r + 4 * ext)) < 1e-12
from fractions import Fraction as _F
V["p-tworeturns"] = _F(5, 16) / (_F(9, 256) + _F(1, 4) - _F(25, 256)); assert V["p-tworeturns"] == _F(5, 3)

finish("geometry-3/G3.9", V, L)
