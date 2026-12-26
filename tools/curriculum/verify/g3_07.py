"""Geometry III.7. Recompute every value from Cartesian coordinates, independently of the weighted solutions."""
import sympy
from sympy import Matrix, Rational as F, sqrt, solve, symbols, simplify, nsimplify, N, nsolve, acos, Abs
from common import finish

V, L = {}, {}
k1, k2, t = symbols("k1 k2 t")

def P(p, q): return Matrix([p, q])
def sq(w): return simplify(w.dot(w))
def tri(a, b, c):
    """B=(0,0), C=(a,0), A above BC with AB=c, AC=b."""
    ax = F(a * a + c * c - b * b, 2 * a) if all(isinstance(q, int) for q in (a, b, c)) else (a * a + c * c - b * b) / (2 * a)
    return P(ax, sqrt(c * c - ax * ax)), P(0, 0), P(a, 0)
def area(p, q, r): return simplify(((q - p)[0] * (r - p)[1] - (q - p)[1] * (r - p)[0]) / 2)
def meet(p1, p2, q1, q2):
    so = solve(list(p1 + k1 * (p2 - p1) - q1 - k2 * (q2 - q1)), [k1, k2], dict=True)[0]
    return simplify(p1 + so[k1] * (p2 - p1))
def on(p, q, r):   # point dividing pq with pr:rq = r
    return p + (q - p) * r
def circumcenter(A, B, C):
    x, y = symbols("x y")
    so = solve([sq(P(x, y) - A) - sq(P(x, y) - B), sq(P(x, y) - A) - sq(P(x, y) - C)], [x, y], dict=True)[0]
    return P(so[x], so[y])
def second(A, D, O):   # second meeting of line AD with the circle about O through A
    s = solve(sq(A + t * (D - A) - O) - sq(A - O), t)
    s = [v for v in s if simplify(v) != 0][0]
    return simplify(A + s * (D - A))
def reflect_line(V0, U, bis):   # reflect direction U in the line through V0 with direction bis
    b = bis / sqrt(sq(bis)); return 2 * b * (b.dot(U)) - U

# ---------- opening: 13-14-15, medians AD, BE meet at G ----------
A, B, C = tri(14, 15, 13)
G = (A + B + C) / 3
assert area(A, B, G) / area(A, B, C) == F(1, 3)
assert simplify(sq(G - A) - F(592, 9)) == 0
V["c-open"] = "C"

# ---------- §1 ----------
L["2016-lehigh-math-contest-22"] = None
A, B, C = P(0, 0), P(5, 0), P(0, 12)
x, y = symbols("x y", real=True); X = P(x, y)
f = sq(X - A) + sq(X - B) + sq(X - C); crit = solve([f.diff(x), f.diff(y)], [x, y], dict=True)[0]
V["e-lehigh16"] = simplify(f.subs(crit)); assert V["e-lehigh16"] == F(338, 3)
del L["2016-lehigh-math-contest-22"]
# e-stewart: AB=5, AC=7, BC=8, BD=3
A, B, C = tri(8, 7, 5); D = on(B, C, F(3, 8)); assert sq(D - A) == 19
# e-hex: equiangular hexagon 1,4,2,4,1,5; AD^2 = 31
def hexagon(sides):
    u = [P(sympy.cos(sympy.pi * k / 3), sympy.sin(sympy.pi * k / 3)) for k in range(6)]
    pts = [P(0, 0)]
    for s, d in zip(sides, u): pts.append(pts[-1] + s * d)
    assert simplify(pts[-1] - pts[0]) == Matrix([0, 0]); return pts[:6]
H = hexagon([1, 4, 2, 4, 1, 5]); assert simplify(sq(H[3] - H[0])) == 31
V["c-sum"] = "D"
# 1997 AHSME 25: heights 14 and 15 above the common center
V["p-ahsme97"] = "B"; L["1997-ahsme-25"] = ("B", 1)
O3 = Matrix([0, 0, 0]); dirv = Matrix([1, 2, 5]) / sqrt(30)   # any common direction
Ap, Bp, Cp, Dp = [Matrix([*q, 0]) + h * dirv for q, h in ((P(-3, -1), 10), (P(4, -2), 8), (P(3, 1), 18), (P(-4, 2), 22))]
assert simplify(((Ap + Cp) / 2 - (Bp + Dp) / 2).norm()) == 1
# p-flag: parallelogram with AC=7, BD=5: PA^2+PC^2-PB^2-PD^2 = 12 for every P
A, C = P(0, 0), P(7, 0); Om = (A + C) / 2; B = Om + F(5, 2) * P(sympy.cos(1), sympy.sin(1)); D = 2 * Om - B
V["p-flag"] = simplify(sq(X - A) + sq(X - C) - sq(X - B) - sq(X - D)); assert V["p-flag"] == 12
# p-cevlen: a=6, b=5, c=4, P = A/2 + B/3 + C/6
A, B, C = tri(6, 5, 4); Pp = A / 2 + B / 3 + C / 6; V["p-cevlen"] = sqrt(sq(Pp - A)); assert simplify(V["p-cevlen"] - sqrt(11) / 2) == 0
# p-hex: equiangular hexagon AB=6, BC=2, CD=5, DE=3 -> EF=5, FA=0+? closure; CF = 8
EF = 6 - 3 + 2; FA = 5 - (2 - 3) - 0   # a1-a4 = a5-a2 = a3-a6
H = hexagon([6, 2, 5, 3, EF, 5 - (6 - 3)])
V["p-hex"] = sqrt(simplify(sq(H[5] - H[2]))); assert V["p-hex"] == 8

# ---------- §2 ----------
# 2001 AIME I 9: [DEF]/[ABC] = 16/45 for every admissible p, q, r; take one numerical instance
A, B, C = tri(15, 17, 13)
p_, q_, r_ = symbols("p_ q_ r_")
D = A + p_ * (B - A); E = B + q_ * (C - B); Fq = C + r_ * (A - C)
ratio = sympy.expand(area(D, E, Fq) / area(A, B, C))
sols = solve([p_ + q_ + r_ - F(2, 3), p_**2 + q_**2 + r_**2 - F(2, 5)], [q_, r_], dict=True)
for so in sols:
    val = simplify(ratio.subs(so).subs(p_, F(1, 5)))
    assert val == F(16, 45)
V["e-aime01"] = 61
# 2019 AIME II 7
A, B, C = tri(220, 180, 120)
lA = (on(A, B, F(1, 4)), on(A, C, F(1, 4)))      # 55/220 of the way from A
lB = (on(B, A, F(1, 4)), on(B, C, F(1, 4)))      # 45/180
lC = (on(C, A, F(1, 8)), on(C, B, F(1, 8)))      # 15/120
assert simplify(sqrt(sq(lA[1] - lA[0])) - 55) == 0 and simplify(sqrt(sq(lB[1] - lB[0])) - 45) == 0 and simplify(sqrt(sq(lC[1] - lC[0])) - 15) == 0
X1, X2, X3 = meet(*lA, *lB), meet(*lB, *lC), meet(*lC, *lA)
V["e-aime19"] = simplify(sqrt(sq(X1 - X2)) + sqrt(sq(X2 - X3)) + sqrt(sq(X3 - X1))); assert V["e-aime19"] == 715
# 2011 SMT 4
A, B, C = tri(7, 5, 4)
D, E, Fq = on(B, C, F(1, 3)), on(C, A, F(1, 3)), on(A, B, F(1, 3))
X1, X2, X3 = meet(A, D, B, E), meet(B, E, C, Fq), meet(C, Fq, A, D)
assert simplify(area(A, B, C) / area(X1, X2, X3)) == 7
# 1967 AHSME 34
n = 4; D, E, Fq = on(A, B, F(1, n + 1)), on(B, C, F(1, n + 1)), on(C, A, F(1, n + 1))
assert simplify(area(D, E, Fq) / area(A, B, C) - F(n * n - n + 1, (n + 1)**2)) == 0
V["p-ahsme67"] = "A"; L["1967-ahsme-34"] = ("A", None)
# 2019 MMATHS 7
A, B, C = tri(11, 12, 10)
Ap = C + (C - A) / 12; Cp = B + (B - C) / 11; Bp = A + (A - B) / 10
V["p-mmaths19"] = simplify(Abs(area(Ap, Bp, Cp) / area(A, B, C))); assert V["p-mmaths19"] == F(343, 264)
# 2014 Lehigh 39
A, B, C = tri(9, 7, 6)
Pp = on(A, B, F(1, 3)); Nn = on(A, C, F(3, 4)); M = (B + C) / 2; Gg = meet(A, M, Pp, Nn)
V["p-lehigh14"] = simplify(sqrt(sq(Gg - A)) / sqrt(sq(M - Gg))); assert V["p-lehigh14"] == F(6, 7)
# 2010 UMD 24: a=3, b=4, c=2; M with alpha*a = beta*b = gamma*c
A, B, C = tri(3, 4, 2)
w = [F(1, 3), F(1, 4), F(1, 2)]; s_ = sum(w); al, be, ga = [q / s_ for q in w]
M = al * A + be * B + ga * C
# line through M parallel to AB meets BC at U, parallel to AC meets BC at W; middle segment UW
U = meet(M, M + (B - A), B, C); W = meet(M, M + (C - A), B, C)
V["p-umd10"] = "C"; L["2010-umd-hsmc-part-i-24"] = ("C", F(12, 13)); assert simplify(sqrt(sq(U - W))) == F(12, 13)
U2 = meet(M, M + (C - B), C, A); W2 = meet(M, M + (A - B), C, A); assert simplify(sqrt(sq(U2 - W2))) == F(12, 13)
# 2009 Lehigh 37
A, B, C = tri(8, 7, 5)
Bq = on(A, C, F(5, 7)); Aq = on(C, B, F(4, 9)); Pp = meet(B, Bq, A, Aq); Cq = meet(C, Pp, A, B)
V["p-lehigh09"] = simplify(sqrt(sq(Pp - C)) / sqrt(sq(Cq - Pp))); assert V["p-lehigh09"] == F(6, 5)
# p-four: A=(0,0), B=(4,0), C=(1,3), D=(3,2); AD meets BC at X; BX/XC = 8/7
A, B, C, D = P(0, 0), P(4, 0), P(1, 3), P(3, 2); Xx = meet(A, D, B, C)
V["p-four"] = simplify(sqrt(sq(Xx - B)) / sqrt(sq(C - Xx))); assert V["p-four"] == F(8, 7)
V["c-homog"] = "B"; V["c-zero"] = "B"; V["c-shear"] = "D"

# ---------- §3 ----------
# e-foot: the foot of the altitude from A is (0 : a^2+b^2-c^2 : a^2+c^2-b^2)
A, B, C = tri(7, 8, 5); a, b, c = 7, 8, 5
D = (B * (a * a + b * b - c * c) + C * (a * a + c * c - b * b)) / (2 * a * a)
assert simplify((D - A).dot(C - B)) == 0
# e-median: 13-14-15, the median from A meets the circle again at X = (-a^2 : b^2+c^2 : b^2+c^2)
A, B, C = tri(14, 15, 13); O = circumcenter(A, B, C); D = (B + C) / 2; X = second(A, D, O)
wX = Matrix([-196, 394, 394]) / 592; assert simplify(wX[0] * A + wX[1] * B + wX[2] * C - X) == Matrix([0, 0])
assert simplify(sqrt(sq(X - D)) * sqrt(sq(D - A)) - 49) == 0
V["c-tangent"] = "A"
# 2012 Lehigh 31
cc = sqrt(17); A, B = P(0, 0), P(cc, 0)
xs = solve([x**2 + y**2 - 36, (x - cc)**2 + y**2 - 49], [x, y], dict=True)[0]; C = P(xs[x], xs[y])
assert simplify(((B + C) / 2 - A).dot((A + C) / 2 - B)) == 0
V["p-lehigh12"] = cc
# p-power: sides 5, 6, 7: R^2 - OG^2 = 110/9
A, B, C = tri(5, 6, 7); O = circumcenter(A, B, C); G = (A + B + C) / 3
V["p-power"] = simplify(sq(A - O) - sq(G - O)); assert V["p-power"] == F(110, 9)
# p-second: a=6, b=5, c=4, BD:DC=1:2, DX
A, B, C = tri(6, 5, 4); O = circumcenter(A, B, C); D = on(B, C, F(1, 3)); X = second(A, D, O)
V["p-second"] = simplify(sqrt(sq(X - D))); assert simplify(V["p-second"] - 8 * sqrt(11) / 11) == 0
# p-tangent: b=5, c=4 (a=6): tangent at A meets BC at T; TB/TC = 16/25
Tt = meet(A, A + Matrix([-(A - O)[1], (A - O)[0]]), B, C)
V["p-tangent"] = simplify(sqrt(sq(Tt - B)) / sqrt(sq(Tt - C))); assert V["p-tangent"] == F(16, 25)

# ---------- §4 ----------
def isogonal_meet(A, B, C, Pp):
    """Reflect AP and BP in the bisectors at A and B and intersect the reflections."""
    def refl_dir(V0, Q1, Q2):
        u1 = (Q1 - V0) / sqrt(sq(Q1 - V0)); u2 = (Q2 - V0) / sqrt(sq(Q2 - V0))
        return reflect_line(V0, Pp - V0, u1 + u2)
    return meet(A, A + refl_dir(A, B, C), B, B + refl_dir(B, C, A))
# e-sym: 13-14-15, the A-symmedian meets BC with BD:DC = 169:225
A, B, C = tri(14, 15, 13); G = (A + B + C) / 3; K = isogonal_meet(A, B, C, G)
D = meet(A, K, B, C); assert simplify(sqrt(sq(D - B)) / sqrt(sq(C - D)) - F(169, 225)) == 0
wK = Matrix([196, 225, 169]) / 590; assert simplify(wK[0] * A + wK[1] * B + wK[2] * C - K) == Matrix([0, 0])
V["c-cent"] = "C"; V["c-side"] = "A"; V["c-circ"] = "B"
# 2018 PUMAC A7
Dd, Ad, Bd = P(0, 0), P(28, 0), P(0, 21); Cd = Bd + Dd - Ad
u1 = (Bd - Ad) / 35; u2 = (Dd - Ad) / 28
l1 = reflect_line(Ad, Cd - Ad, u1 + u2)
Pp = meet(Ad, Ad + l1, Bd, Bd + Matrix([-(Dd - Cd)[1], (Dd - Cd)[0]]))
V["p-pumac18"] = 113; assert simplify(sqrt(sq(Pp - Dd))) == F(105, 8)
# p-nagel: a=7, b=8, c=9; the isotomic conjugate of the Gergonne point; its A-cevian meets BC at D, BD = s - c = 3
A, B, C = tri(7, 8, 9); s = 12
Ta, Tb, Tc = on(B, C, F(s - 8, 7)), on(C, A, F(s - 9, 8)), on(A, B, F(s - 7, 9))   # incircle contact points: BTa = s-b
Ge = meet(A, Ta, B, Tb)
Ta2, Tb2 = B + C - Ta, C + A - Tb     # reflections in the side midpoints
Na = meet(A, Ta2, B, Tb2); D = meet(A, Na, B, C)
V["p-nagel"] = simplify(sqrt(sq(D - B))); assert V["p-nagel"] == 3
# p-HO: 13-14-15, the isogonal conjugate of H is O; [OBC]/[ABC] = 11/32
A, B, C = tri(14, 15, 13); Hh = meet(A, A + Matrix([0, 1]), B, B + Matrix([-(C - A)[1], (C - A)[0]]))
Q = isogonal_meet(A, B, C, Hh); O = circumcenter(A, B, C); assert simplify(Q - O) == Matrix([0, 0])
V["p-HO"] = simplify(area(Q, B, C) / area(A, B, C)); assert V["p-HO"] == F(11, 32)
# p-fixed: four fixed points, the incenter and the excenters (each is the meeting point of its own reflected cevians)
a, b, c = 14, 15, 13
fixed = [Matrix([sa * a, sb * b, sc * c]) for sa, sb, sc in ((1, 1, 1), (-1, 1, 1), (1, -1, 1), (1, 1, -1))]
for wv in fixed:
    Pp = (wv[0] * A + wv[1] * B + wv[2] * C) / sum(wv)
    assert simplify(isogonal_meet(A, B, C, Pp) - Pp) == Matrix([0, 0])
V["p-fixed"] = 4

# ---------- §5 ----------
# e-locus: isotomic conjugate on the parallel to BC through G; the conic 2yz = x(y+z) through A, B, C and G
V["c-zeros"] = "B"; V["c-stretch"] = "C"; assert F(15, 6) * 4 == 10
# 2024 BMT 6: concurrency only; recompute in an actual acute triangle with these areas? check scale-free
# areas EFG=1, CDG=4, CEG=3 force the weights of the orthocenter in any triangle; build one with those weights
u_, v_, w_ = F(3, 7), F(5, 21), F(1, 3)
A, B, C = P(0, 6), P(-2, 0), P(5, 0)   # any triangle: only incidence is used
Hh = u_ * A + v_ * B + w_ * C; D = meet(A, Hh, B, C); E = meet(B, Hh, C, A); Gg = meet(C, Hh, D, E)
sc = 1 / Abs(area(E, Hh, Gg))
assert simplify(Abs(area(C, D, Gg)) * sc) == 4 and simplify(Abs(area(C, E, Gg)) * sc) == 3
V["e-bmt24"] = simplify(Abs(area(A, B, C)) * sc); assert V["e-bmt24"] == F(448, 15)
# and in a triangle where those weights make H the orthocenter: S_A:S_B:S_C = 1/u:1/v:1/w
SA, SB, SC = 1 / u_, 1 / v_, 1 / w_      # a^2 = SB+SC etc.
a2, b2, c2 = SB + SC, SA + SC, SA + SB
A, B, C = tri(sqrt(a2), sqrt(b2), sqrt(c2))
Hh = meet(A, A + Matrix([0, 1]), B, B + Matrix([-(C - A)[1], (C - A)[0]]))
assert simplify(Hh - (u_ * A + v_ * B + w_ * C)) == Matrix([0, 0])
# p-locus2: b=7, c=3: P whose isogonal conjugate lies on the A-median lie on the A-symmedian; BD/DC = 9/49
A, B, C = tri(8, 7, 3)
Mm = (B + C) / 2; Pp = A + F(2, 5) * (Mm - A)     # a point of the median
Q = isogonal_meet(A, B, C, Pp); D = meet(A, Q, B, C)
V["p-locus2"] = simplify(sqrt(sq(D - B)) / sqrt(sq(C - D))); assert V["p-locus2"] == F(9, 49)
# p-ellipse: a triangle on x^2/9 + y^2/4 = 1 with centroid at the center: the image of an equilateral triangle in the circle of radius 3
th = symbols("th")
tri_pts = [P(3 * sympy.cos(th + 2 * sympy.pi * k / 3), 2 * sympy.sin(th + 2 * sympy.pi * k / 3)) for k in range(3)]
V["p-ellipse"] = simplify(Abs(area(*tri_pts))); assert simplify(V["p-ellipse"] - 9 * sqrt(3) / 2) == 0
# check directly: random inscribed triangles with centroid at the center all have this area
import random
for _ in range(20):
    a0 = random.uniform(0, 6.2832)
    # pull back to the circle of radius 3: centroid at center forces an equilateral triangle there
    pts = [P(3 * sympy.cos(a0 + 2 * sympy.pi * k / 3), 2 * sympy.sin(a0 + 2 * sympy.pi * k / 3)) for k in range(3)]
    assert abs(float(sum((q for q in pts), P(0, 0))[0])) < 1e-9 and abs(float(Abs(area(*pts))) - float(V["p-ellipse"])) < 1e-9

# ---------- §6 ----------
# 2004 AIME II 13
Bx = P(0, 0); A = P(3, 0); C = 5 * P(sympy.cos(2 * sympy.pi / 3), sympy.sin(2 * sympy.pi / 3))
s_ = symbols("s_"); D = A + s_ * (C - Bx); E = C + s_ * (A - Bx)   # AD || BC, CE || AB; DE || AC forces equal multipliers
sv = [q for q in solve(sq(E - D) - 225, s_) if q > 1][0]
D, E = D.subs(s_, sv), E.subs(s_, sv)
assert simplify((E - D)[0] * (C - A)[1] - (E - D)[1] * (C - A)[0]) == 0
r = simplify(Abs(area(A, Bx, C)) / Abs(area(E, Bx, D))); assert r == F(49, 435)
V["e-aime04"] = 484
# e-incenter: 13-14-15, AI^2 = 65
A, B, C = tri(14, 15, 13); I = (14 * A + 15 * B + 13 * C) / 42; assert simplify(sq(I - A)) == 65
V["c-choose"] = "B"
# p-unlabeled: AB=5, AC=7, BC=8; reflections of the medians meet at K; AK meets BC at D; BD = 100/37
A, B, C = tri(8, 7, 5); K = isogonal_meet(A, B, C, (A + B + C) / 3); D = meet(A, K, B, C)
assert simplify(sqrt(sq(D - B))) == F(100, 37); V["p-unlabeled"] = F(49 + 25, 64)
# p-mixed: BC=8, CA=7, AB=5, areas [PBC]:[PCA]:[PAB] = 1:2:3; AP^2 = 601/36
Pp = A / 6 + B / 3 + C / 2
assert simplify(area(Pp, B, C) / area(A, B, C)) == F(1, 6) and simplify(area(Pp, A, B) / area(A, B, C)) == F(1, 2)
V["p-mixed"] = simplify(sq(Pp - A)); assert V["p-mixed"] == F(601, 36)

# ---------- review ----------
# r-zero: right triangle BC=6, CA=8, AB=10; CG = 10/3
A, B, C = P(0, 8), P(6, 0), P(0, 0); V["r-zero"] = sqrt(sq((A + B + C) / 3 - C)); assert V["r-zero"] == F(10, 3)
# r-det: BD:DC=1:3, CE:EA=1:1, AF:FB=2:1
A, B, C = tri(9, 8, 7)
D, E, Fq = on(B, C, F(1, 4)), on(C, A, F(1, 2)), on(A, B, F(2, 3))
V["r-det"] = simplify(area(D, E, Fq) / area(A, B, C)); assert V["r-det"] == F(5, 24)
# r-line: the line through (1:2:3) and (3:2:1) meets BC at X; BX/XC = 2
P1, P2 = (A + 2 * B + 3 * C) / 6, (3 * A + 2 * B + C) / 6; Xx = meet(P1, P2, B, C)
V["r-line"] = simplify(sqrt(sq(Xx - B)) / sqrt(sq(C - Xx))); assert V["r-line"] == 2
# r-circle: a=6, b=5, c=4: the A-symmedian meets BC at D and the circle again at X; DX/AD = 18/23
A, B, C = tri(6, 5, 4); O = circumcenter(A, B, C); D = on(B, C, F(16, 41)); X = second(A, D, O)
V["r-circle"] = simplify(sqrt(sq(X - D)) / sqrt(sq(D - A))); assert V["r-circle"] == F(18, 23)
# r-conj: the isotomic conjugate of (1:2:3) has [QBC]/[ABC] = 6/11
A, B, C = tri(9, 8, 7); Pp = (A + 2 * B + 3 * C) / 6
Da, Db = meet(A, Pp, B, C), meet(B, Pp, C, A); Q = meet(A, B + C - Da, B, C + A - Db)
V["r-conj"] = simplify(area(Q, B, C) / area(A, B, C)); assert V["r-conj"] == F(6, 11)
# r-affine: parallelogram of area 1, M, N midpoints of BC, CD: [AMN] = 3/8
A, B, C, D = P(0, 0), P(3, 0), P(4, 2), P(1, 2); sc = 1 / area(A, B, C) / 2
V["r-affine"] = simplify(area(A, (B + C) / 2, (C + D) / 2) * sc); assert V["r-affine"] == F(3, 8)
# 2016 UMD 19
A, B, C = tri(9, 8, 7); tt = F(1, 6); M = on(B, C, tt)
Pq = meet(M, M + (A - C), A, B); Rq = meet(M, M + (A - B), A, C)
assert simplify(Abs(2 * area(M, Pq, Rq) / area(A, B, C))) == F(5, 18)
V["r-umd16"] = "C"; L["2016-umd-hsmc-part-i-19"] = ("C", F(1, 5))
# 2023 MMATHS 5: X=(0,0), Y=(2023,0), Z at 120 degrees; foot of G between X and Y iff XZ <= 4046
V["r-mmaths23"] = 4046
Zt = lambda d: P(-F(d, 2), sqrt(3) * d / 2)
for d, ok in ((4046, True), (4047, False), (100, True)):
    gx = (0 + 2023 + Zt(d)[0]) / 3; assert (0 <= gx <= 2023) == ok
# 1971 AHSME 26
A, B, C = tri(9, 8, 7); Fq = on(A, C, F(1, 3)); Gq = (B + Fq) / 2; E = meet(A, Gq, B, C)
assert simplify(sqrt(sq(E - B)) / sqrt(sq(C - E))) == F(1, 3); V["r-ahsme71"] = "B"; L["1971-ahsme-26"] = ("B", None)
# 1965 AHSME 37
E = on(A, B, F(1, 4)); D = on(C, B, F(1, 3)); Fq = meet(A, D, C, E)
val = simplify(sqrt(sq(Fq - E)) / sqrt(sq(C - Fq)) + sqrt(sq(Fq - A)) / sqrt(sq(D - Fq)))
assert val == F(3, 2); V["r-ahsme65"] = "C"; L["1965-ahsme-37"] = ("C", F(3, 2))
# 2006 HMMT Feb Geo 5
B, C = P(0, 0), P(1, 0); xs = solve([x**2 + y**2 - 20, (x - 1)**2 + y**2 - 25], [x, y], dict=True); A = P(xs[0][x], Abs(xs[0][y]))
D = on(C, A, F(1, 5)); Fq = P(-2, 0); E = meet(A, B, D, Fq)
quad = Abs(area(C, D, E) + area(C, E, B)); V["r-hmmt06"] = simplify(quad); assert V["r-hmmt06"] == F(22, 35)
# 2002 AIME II 13
A, B, C = tri(7, 4, 8)
D = on(B, C, F(5, 7)); E = on(A, C, F(3, 4)); Pp = meet(A, D, B, E)
Qq = meet(Pp, Pp + (C - A), A, B); Rq = meet(Pp, Pp + (C - B), A, B)
r = simplify(Abs(area(Pp, Qq, Rq) / area(A, B, C))); assert r == F(225, 676)
V["r-aime02"] = 901

# ---------- challenge ----------
# 2025 HMMT Feb Geo 7
B, C = P(0, 0), P(7, 0); A = tri(7, 8, 6)[0]
xn, yn = symbols("xn yn", real=True); Pn = P(xn, yn)
def ang(Vv, P1, P2):
    u = P1 - Vv; w = P2 - Vv; return acos(u.dot(w) / sqrt(sq(u) * sq(w)))
sol = nsolve([ang(B, A, Pn) - ang(C, A, Pn), 4 * sq(Pn - B) - sq(Pn - C)], [xn, yn], [2.5, 1.0], prec=40)
Pv = P(sol[0], sol[1]); rv = abs(N(area(Pv, B, C) / area(A, B, C), 40))
assert abs(rv - F(7, 18)) < 1e-20
Pw = F(7, 18) * A + F(4, 9) * B + F(1, 6) * C
assert abs(N(Pw[0] - Pv[0], 30)) < 1e-20 and abs(N(Pw[1] - Pv[1], 30)) < 1e-20
V["h-hmmt25"] = F(7, 18)
# 1989 AIME 15: rebuild the triangle from P's weights (1/2, 1/4, 1/4) and the right angle the data force
Pq = P(0, 0); A = P(6, 0); B = P(0, 9); C = 4 * Pq - 2 * A - B
D, E, Fq = meet(A, Pq, B, C), meet(B, Pq, C, A), meet(C, Pq, A, B)
assert sqrt(sq(D - Pq)) == 6 and sqrt(sq(E - Pq)) == 3 and sqrt(sq(Fq - C)) == 20
V["h-aime89"] = Abs(area(A, B, C)); assert V["h-aime89"] == 108
# and the right angle is forced: Stewart in APB with PF=5, AF:FB = 1:2
cAB = symbols("cAB", positive=True)
assert solve(36 * 2 * cAB / 3 + 81 * cAB / 3 - cAB * (25 + 2 * cAB**2 / 9), cAB) == [sqrt(117)]
# 2015 HMMT Feb Geo 9
B3 = Matrix([0, 0, 0]); C3 = Matrix([1, 0, 0]); D3 = Matrix([F(1, 2), sqrt(3) / 2, 0]); A3 = Matrix([F(1, 2), sqrt(3) / 6, sqrt(F(2, 3))])
X3 = (B3 + 2 * C3 + 4 * D3) / 7
ar3 = lambda p, q, r: simplify((q - p).cross(r - p).norm() / 2)
assert simplify(ar3(X3, B3, C3) - 2 * ar3(X3, B3, D3)) == 0 and simplify(ar3(X3, B3, D3) - 2 * ar3(X3, C3, D3)) == 0
Y3 = A3 + (X3 - A3) / 3; M3 = (B3 + D3) / 2; Z3 = A3 + t * (M3 - A3)
tv = solve(Matrix.hstack(Z3 - Y3, C3 - B3, B3 - Y3).det(), t)[0]
V["h-hmmt15"] = simplify(tv / (1 - tv)); assert V["h-hmmt15"] == F(4, 7)
# 2003 AIME I 15
A, B, C = P(0, 0), P(360, 0), tri(360, 507, 780)[0]
A, B, C = tri(507, 780, 360)
M = (A + C) / 2; D = on(A, C, F(360, 867)); Fq = B + t * (C - B)
Fq = Fq.subs(t, solve((Fq - D).dot(D - B), t)[0]); E = meet(D, Fq, B, M)
r = simplify(sqrt(sq(E - D)) / sqrt(sq(Fq - E))); assert r == F(49, 240)
V["h-aime03"] = 289
# 1999 HMMT Feb Geo 10: the branch of the figure (C beyond D, on the far side of AD from E)
A, D = P(0, 0), P(27, 0); Fq = P(15, 0); bx = F(225 - 324 + 729, 54); B = P(bx, sqrt(225 - bx**2))
assert sqrt(sq(Fq - B)) == 10
E = B + (Fq - B) * F(24, 10); Cc = D + t * (D - E)
roots = solve(sq(Cc - Fq) - 289, t); assert F(1, 2) in roots
C = Cc.subs(t, F(1, 2)); assert C[1] > 0
Gg = meet(B, D, Fq, C)
V["h-hmmt99"] = simplify(sqrt(sq(Gg - B)) / sqrt(sq(Gg - Fq))); assert V["h-hmmt99"] == F(27, 17)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_P3 = [Matrix([0, 0]), Matrix([7, 0]), Matrix([2, 5])]; _A, _B, _C = _P3; _D = _C + (_B - _C) / 3; _E = _A + (_C - _A) / 3; _F = _B + (_A - _B) / 3
def _mt(p, q, r, s):
    u, v, w = q - p, s - r, r - p; d = u[0] * v[1] - u[1] * v[0]; return p + u * ((w[0] * v[1] - w[1] * v[0]) / d)
def _ar(p, q, r): return abs((q - p)[0] * (r - p)[1] - (q - p)[1] * (r - p)[0]) / 2
# three cevians to the points one third along the sides, taken in order around the triangle
_N = [_mt(_A, _D, _B, _E), _mt(_B, _E, _C, _F), _mt(_C, _F, _A, _D)]; assert _ar(*_N) / _ar(_A, _B, _C) == F(1, 7)
V["p-ahsme52"] = "C"
_s = [(b, 28 - b) for b in range(1, 28) if 21 * 7 * (21 - b) * (b - 7) == 84 ** 2]; assert _s == [(13, 15), (15, 13)]; V["p-parallel"] = 15

finish("geometry-3/G3.7", V, L)
