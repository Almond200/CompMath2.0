#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.21 (Matrices, Linear Systems and Linear Transformations).

Matrix arithmetic is exact in sympy. Counts over small sets of matrices or systems are found by brute force; walks by
explicit enumeration of vertex sequences as well as by matrix powers; linear systems are solved exactly by sympy
(linsolve), and the number of solutions is read from the solution set; coordinates after a sequence of maps are
computed step by step; extrema on the unit circle by a fine scan refined numerically. Letter answers are decided by
evaluating every choice. The Examples, which have no answer box, are checked against the stored live keys. The shared
end (verify/common.py) compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_21.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

V, LETTER, KEYS = {}, {}, live_keys()
M, R, S, pi, I2 = sp.Matrix, sp.Rational, sp.sqrt, sp.pi, sp.eye(2)
x, y, z, w, k, a, b = sp.symbols("x y z w k a b")
def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v
def letter(slug, choices, value):
    hits = [L for L, c in choices.items() if (sp.simplify(sp.sympify(c) - value) == 0 if not isinstance(c, (tuple, sp.MatrixBase, str)) else c == value)]
    assert len(hits) == 1, (slug, hits); return hits[0]
def setL(slug, choices, value):
    L = letter(slug, choices, value); assert L == key(slug), (slug, L, key(slug))
    c = choices[L]; LETTER[slug] = (L, c if isinstance(c, (int, sp.Basic)) and not isinstance(c, sp.MatrixBase) else 0)
    return L
def rot(deg): t = sp.rad(deg); return M([[sp.cos(t), -sp.sin(t)], [sp.sin(t), sp.cos(t)]])
def refl(deg): t = 2 * sp.rad(deg); return M([[sp.cos(t), sp.sin(t)], [sp.sin(t), -sp.cos(t)]])
def nsol(eqs, vars_):
    """'none', 'one' or 'many' for a linear system."""
    sol = sp.linsolve(eqs, vars_)
    if sol == sp.EmptySet: return "none"
    (t,) = list(sol); return "many" if any(e.free_symbols & set(vars_) for e in t) else "one"
def zero(Mx, tol=1e-25): return all(abs(sp.N(e, 40)) < tol for e in Mx)
def walks(adj, length, i, j):
    n = len(adj); cnt = 0
    for seq in itertools.product(range(n), repeat=length - 1):
        path = (i,) + seq + (j,)
        if all(adj[path[t]][path[t + 1]] for t in range(length)): cnt += 1
    return cnt

# Opening and A2.21.1
L2 = M([[2, 1], [1, 1]]); V["open-first"] = sum(L2 ** 2); assert L2 ** 2 == M([[5, 3], [3, 2]]) and V["open-first"] == 13
T = M([[3, -1], [1, 2]]); V["c-images"] = (T * M([2, 5]))[1]; assert V["c-images"] == 12
Tm = M([[2, 1], [2, 3]]); assert Tm * M([1, 1]) == M([3, 5]) and Tm * M([1, -1]) == M([1, -1])     # ex-images
A_, B_, C_, D_ = sp.symbols("A_ B_ C_ D_"); Sh = M([[1, 1], [0, 1]]); Ag = M([[A_, B_], [C_, D_]])
assert sp.solve(list(Ag * Sh - Sh * Ag), [A_, B_, C_, D_], dict=True) == [{C_: 0, A_: D_}]           # ex-comm
Rq = M([[0, -1], [1, 0]]); assert Sh * Rq == M([[1, -1], [1, 0]]) and Rq * Sh == M([[0, -1], [1, 1]])
Au = M([[2, 1], [0, 2]])
V["p-utah09"] = setL("2009-utah-state-math-contest-senior-11", {"A": M([[16, 32], [0, 16]]), "B": M([[16, 16], [0, 16]]), "C": M([[8, 4], [0, 8]]), "D": M([[8, 16], [0, 8]]), "E": M([[16, 1], [0, 16]])}, Au ** 4)
def is_lin(f):
    rnd = [(R(3, 2), -2), (-1, R(5, 3)), (2, 7), (0, -1)]
    return all(sp.simplify(sp.Matrix(f(p[0] + q[0], p[1] + q[1])) - sp.Matrix(f(*p)) - sp.Matrix(f(*q))) == sp.zeros(2, 1) for p in rnd for q in rnd) and \
           all(sp.simplify(sp.Matrix(f(c * p[0], c * p[1])) - c * sp.Matrix(f(*p))) == sp.zeros(2, 1) for p in rnd for c in (-3, R(1, 2), 5))
lin = {"A": lambda u, v: (u + 1, v), "B": lambda u, v: (u * v, v), "C": lambda u, v: (2 * u - v, 3 * v), "D": lambda u, v: (u, sp.Abs(v))}
hits = [L for L, f in lin.items() if is_lin(f)]; assert hits == ["C"]; V["p-lin"] = "C"
al, be = sp.symbols("al be"); sl = sp.solve([al + 2 * be - 5, 2 * al + 3 * be - 9], [al, be]); assert sl == {al: 3, be: 1}
img = 3 * M([4, 1]) + M([7, 1]); V["p-recover"] = sum(img); assert V["p-recover"] == 23
Tr = M([[4, 7], [1, 1]]) * M([[1, 2], [2, 3]]).inv(); assert Tr * M([5, 9]) == M([19, 4])
V["p-nilp"] = sum(1 for t in itertools.product([-1, 0, 1], repeat=4) if M(2, 2, list(t)) ** 2 == sp.zeros(2)); assert V["p-nilp"] == 9

# A2.21.2
V["c-det"] = abs(M([[3, 1], [1, 2]]).det()); assert V["c-det"] == 5
p_, q_, r_, s_ = sp.symbols("p_ q_ r_ s_")
Ag2 = M([[a, b], [k, w]]); u_, v_ = M([p_, r_]), M([q_, s_])
assert sp.expand(M.hstack(Ag2 * u_, Ag2 * v_).det() - Ag2.det() * M.hstack(u_, v_).det()) == 0     # thm-area
assert M([[3, 0], [0, 2]]).det() == 6                                                              # ex-ellipse: 6 pi
# 2009 AMC 12B 22: ordered triples (a, b, m) of positive integers with a b m = 10^6
cnt = sum(1 for d1 in sp.divisors(10 ** 6) for d2 in sp.divisors(10 ** 6 // d1)); assert cnt == 784
for (aa, bb, kk) in [(1, 1, 10 ** 6 + 1), (8, 125, 1001), (1000, 1000, 2)]:
    B, D = M([aa, aa]), M([bb, kk * bb]); assert abs(M.hstack(B, D).det()) == 10 ** 6
setL("2009-amc-12b-22", {"A": 49, "B": 720, "C": 784, "D": 2009, "E": 2048}, cnt)
xs = sp.solve(sp.Eq(M([[2 * x, 1], [x, x]]).det(), 3), x); assert sorted(xs) == [-1, R(3, 2)]
V["p-ahsme50"] = setL("1950-ahsme-38", {"A": 1, "B": 2, "C": 0, "D": sp.oo, "E": -1}, len(xs))
V["p-hmmt17"] = sum(1 for aa, bb, cc, dd in itertools.product([1, 2, 3], repeat=4) if aa * dd != bb * cc); assert V["p-hmmt17"] == 66
ap = sp.symbols("ap", positive=True)
sols = sp.solve(sp.Eq(sp.Abs(ap ** 2 - 2) * R(1, 2), R(3, 2)), ap); assert sols == [S(5)]; V["p-area"] = S(5)
A3, B3 = M([[3, 0], [0, 1]]), M([[2, 1], [0, -1]]); assert A3.det() == 3 and B3.det() == -2
V["p-detprod"] = (2 * A3 * B3 ** 2).det(); assert V["p-detprod"] == 48

# A2.21.3
Ai = M([[2, 1], [5, 3]]).inv(); V["c-inv"] = Ai[1, 0]; assert V["c-inv"] == -5
p, n = sp.symbols("p n", positive=True, integer=True)
won = [(pp, nn) for pp in sp.primerange(2, 200) for nn in range(1, 200) if 36 * nn - 12 * pp == 0 and nsol([36 * x + pp * y - 9, 12 * x + nn * y - 8], [x, y]) == "none"]
assert won == [(3, 1)]; setL("2014-umd-hsmc-part-i-6", {"A": 3, "B": 5, "C": 7, "D": 11, "E": 13}, won[0][0])
bad = [s0 for s0 in sp.solve(M([[k, k - 1], [k + 1, -k]]).det(), k) if nsol([s0 * x + (s0 - 1) * y - 1, (s0 + 1) * x - s0 * y - 1], [x, y]) == "none"]
assert sorted(bad) == sorted([S(2) / 2, -S(2) / 2])
setL("1957-ahsme-41", {"A": "1", "B": "0", "C": "-1", "D": "pm sqrt2/2", "E": "pm sqrt2"}, "pm sqrt2/2")
Ar = M([[2, 1], [1, 1]]); orig = [Ar.inv() * M(p0) for p0 in ([0, 0], [3, 2], [1, 1])]
assert orig == [M([0, 0]), M([1, 1]), M([0, 1])]                                                  # ex-recover
aval = [s0 for s0 in sp.solve(M([[3, 2], [k, -8]]).det(), k) if nsol([3 * x + 2 * y - 8, s0 * x - 8 * y - 9], [x, y]) == "none"]
assert aval == [-12]; V["p-umd06"] = setL("2006-umd-hsmc-part-i-3", {"A": 0, "B": 1, "C": 3, "D": -8, "E": -12}, aval[0])
# 1987 AHSME 11: the solution is in Quadrant I exactly for -1 < c < 3/2 (tested on a grid of c)
ok_c = []
for cc in [R(t, 20) for t in range(-60, 61)]:
    sol = sp.linsolve([x - y - 2, cc * x + y - 3], [x, y])
    if sol != sp.EmptySet:
        (xx, yy), = list(sol)
        if xx > 0 and yy > 0: ok_c.append(cc)
assert min(ok_c) == R(-19, 20) and max(ok_c) == R(29, 20) and all(-1 < cc < R(3, 2) for cc in ok_c)
assert len(ok_c) == sum(1 for t in range(-60, 61) if -1 < R(t, 20) < R(3, 2))
V["p-ahsme87"] = setL("1987-ahsme-11", {"A": "c=-1", "B": "c>-1", "C": "c<3/2", "D": "0<c<3/2", "E": "-1<c<3/2"}, "-1<c<3/2")
kinf = [s0 for s0 in sp.solve(k ** 2 - 16, k) if nsol([s0 * x + 2 * y - 3, 8 * x + s0 * y - 6], [x, y]) == "many"]
assert kinf == [4]; V["p-kinf"] = 4
kv = sp.solve(list(M([[3, k], [-4, -3]]) ** 2 - I2), k); assert kv in ([(2,)], {k: 2}, [{k: 2}]), kv; V["p-invol"] = 2

# A2.21.4
for deg_ in (0, 17, 30, 45, 123): assert zero(refl(deg_) - rot(deg_) * refl(0) * rot(-deg_))
for al_, be_ in ((20, 50), (50, 20), (10, 100)): assert zero(refl(al_) * refl(be_) - rot(2 * (al_ - be_)))
for al_, be_ in ((20, 50), (100, 35)): assert zero(rot(al_) * rot(be_) - rot(al_ + be_))
phi = sp.atan(2); Fp = M([[sp.cos(2 * phi), sp.sin(2 * phi)], [sp.sin(2 * phi), -sp.cos(2 * phi)]])
im5 = sp.simplify(Fp * M([5, 0])); assert im5 == M([-3, 4]); V["c-refl"] = im5[1]
# 2024 AMC 10A 13: maps as functions of a point; count commuting pairs
P_ = M([x, y])
maps = {"T": lambda v: v + M([2, 0]), "R": lambda v: rot(90) * v, "F": lambda v: refl(0) * v, "D": lambda v: 2 * v}
comm = [(u1, u2) for u1, u2 in itertools.combinations(maps, 2) if sp.simplify(maps[u1](maps[u2](P_)) - maps[u2](maps[u1](P_))) == sp.zeros(2, 1)]
assert sorted(comm) == sorted([("T", "F"), ("R", "D"), ("F", "D")])
setL("2024-amc-10a-13", {"A": 1, "B": 2, "C": 3, "D": 4, "E": 5}, len(comm))
Qp = M([1, 5]); fwd = lambda v: (lambda u: M([-u[1], -u[0]]))(Qp + rot(90) * (v - Qp))
sol21 = sp.solve(list(fwd(M([a, b])) - M([-6, 3])), [a, b]); assert sol21 == {a: 2, b: 9}
setL("2021-spring-amc-10b-9", {"A": 1, "B": 3, "C": 5, "D": 7, "E": 9}, sol21[b] - sol21[a])
five = [rot(90), rot(180), rot(270), refl(0), refl(90)]
Tri = [M([0, 0]), M([4, 0]), M([0, 3])]
back = sum(1 for s3 in itertools.product(five, repeat=3) if [s3[2] * s3[1] * s3[0] * v for v in Tri] == Tri)
assert back == 12 and sum(1 for s3 in itertools.product(five, repeat=3) if s3[2] * s3[1] * s3[0] == I2) == 12
setL("2020-amc-10a-23", {"A": 12, "B": 15, "C": 17, "D": 20, "E": 25}, back)
comp16 = rot(90) * refl(0); assert comp16 == refl(45) and comp16 * comp16 == I2
tri16 = [M([0, 2]), M([-3, 2]), M([-3, 0])]
cands16 = {"A": rot(90), "B": rot(-90), "C": refl(0), "D": refl(45), "E": refl(90)}
hits = [L for L, Mc in cands16.items() if [Mc * comp16 * v for v in tri16] == tri16]; assert hits == ["D"]
V["p-amc16"] = setL("2016-amc-10a-16", {L: L for L in "ABCDE"}, "D")
B04 = rot(-90) * M([-3, 2]); C04 = M([B04[1], B04[0]]); assert B04 == M([2, 3]) and C04 == M([3, 2])
V["p-amc04"] = setL("2004-amc-12b-9", {"A": (-3, -2), "B": (-2, -3), "C": (2, -3), "D": (2, 3), "E": (3, 2)}, (int(C04[0]), int(C04[1])))
Q22 = M([3, 1]); im22 = Q22 + rot(270) * (M([-1, -2]) - Q22); assert im22 == M([0, 5])
V["p-amc22"] = setL("2022-amc-12b-5", {"A": (-3, -4), "B": (0, 5), "C": (2, -1), "D": (4, 3), "E": (6, -3)}, (int(im22[0]), int(im22[1])))
V["p-tworefl"] = 60; assert zero(refl(50) * refl(20) - rot(60))
assert zero(refl(20) * refl(50) - rot(-60))

# A2.21.5
V["c-pow"] = (M([[1, 2], [0, 1]]) ** 10)[0, 1]; assert V["c-pow"] == 20
Q = M([[1, 1], [1, 0]]); F = [sp.fibonacci(i) for i in range(40)]
for nn in range(1, 25): assert Q ** nn == M([[F[nn + 1], F[nn]], [F[nn], F[nn - 1]]]) and F[nn + 1] * F[nn - 1] - F[nn] ** 2 == (-1) ** nn
for mm, nn in itertools.product(range(1, 12), repeat=2): assert F[mm + nn] == F[mm + 1] * F[nn] + F[mm] * F[nn - 1]
ta, tb, tc, td = sp.symbols("ta tb tc td"); Ag3 = M([[ta, tb], [tc, td]])
assert sp.expand(Ag3 ** 2 - (ta + td) * Ag3 + Ag3.det() * I2) == sp.zeros(2)                    # thm-ch
Bm = M([[3, -2], [1, 0]]); assert Bm ** 10 == M([[2047, -2046], [1023, -1022]]) == 1023 * Bm - 1022 * I2   # ex-ch
# 2008 AMC 12A 25: step (a,b) -> (sqrt3 a - b, sqrt3 b + a); find (a1, b1) from (a100, b100) = (2, 4)
Mst = M([[S(3), -1], [1, S(3)]]); assert sp.simplify(Mst - 2 * rot(30)) == sp.zeros(2)
start = sp.simplify(2 ** -99 * rot(-2970) * M([2, 4])); assert sp.simplify(Mst ** 99 * start - M([2, 4])) == sp.zeros(2, 1)
setL("2008-amc-12a-25", {"A": -R(1, 2 ** 97), "B": -R(1, 2 ** 99), "C": 0, "D": R(1, 2 ** 98), "E": R(1, 2 ** 96)}, sp.simplify(start[0] + start[1]))
G = [[0, 1, 1, 1], [1, 0, 1, 0], [1, 1, 0, 1], [1, 0, 1, 0]]; Gm = M(G)
assert Gm ** 2 == M([[3, 1, 2, 1], [1, 2, 1, 2], [2, 1, 3, 1], [1, 2, 1, 2]])
assert (Gm ** 4)[0, 0] == walks(G, 4, 0, 0) == 15 and (Gm ** 4)[1, 3] == walks(G, 4, 1, 3) == 10        # ex-walk
Fb = [sp.fibonacci(i) for i in range(2018)]
setL("2015-columbus-state-tournament-46", {"A": 1, "B": -1, "C": Fb[2015], "D": Fb[2015] ** 2, "E": Fb[2015] * Fb[2016]}, Fb[2016] * Fb[2014] - Fb[2015] ** 2)
V["p-col15"] = "B"
assert (F[9], F[10], F[11]) == (34, 55, 89); V["p-fib"] = F[11] * F[10] + F[10] * F[9]; assert V["p-fib"] == F[20] == 6765
K3 = [[0, 1, 1], [1, 0, 1], [1, 1, 0]]; V["p-k3"] = walks(K3, 6, 0, 0); assert V["p-k3"] == (M(K3) ** 6)[0, 0] == 22
assert M(K3) ** 6 == 21 * M(K3) + 22 * sp.eye(3)
A22 = M([[2, 1], [1, 2]]); V["p-pow2"] = (A22 ** 5)[0, 0]; assert V["p-pow2"] == 122 == (3 ** 5 + 1) // 2

# A2.21.6
Ar6 = M([[1, 2, 3], [2, 4, 6], [1, 0, 1]]); assert Ar6.rank() == 2
sol6 = sp.linsolve([x + 2 * y + 3 * z - 1, 2 * x + 4 * y + 6 * z - 2, x + z], [x, y, z]); assert len(list(sol6)[0].free_symbols) == 1
V["c-rank"] = 3 - Ar6.rank()
m_ = sp.symbols("m_")
for kk, mm, want in [(4, 0, "one"), (5, 3, "many"), (5, 2, "none"), (7, 3, "one")]:
    assert nsol([x + y + z - 1, x + 2 * y + 3 * z - 2, x + 3 * y + kk * z - mm], [x, y, z]) == want      # ex-param
t_ = sp.symbols("t_")
assert all(e.subs({x: t_, y: 1 - 2 * t_, z: t_}).expand() == 0 for e in [x + y + z - 1, x + 2 * y + 3 * z - 2, x + 3 * y + 5 * z - 3])
nbad = [nn for nn in [R(t, 4) for t in range(-12, 13)] if nsol([nn * x + y - 1, nn * y + z - 1, x + nn * z - 1], [x, y, z]) == "none"]
assert nbad == [-1]; setL("1973-ahsme-10", {"A": "-1", "B": "0", "C": "1", "D": "0 or 1", "E": "1/2"}, "-1")
sol02 = sp.solve([2 * x + y + z + w - 1, x + 3 * y + z + w - 2, x + y + 4 * z + w - 3, x + y + z + 5 * w - 25], [x, y, z, w])
assert sol02[w] == R(11, 2) and key("2002-hmmt-february-algebra-7") == "11/2"
c1_, c2_ = sp.symbols("c1_ c2_"); mult = sp.solve(list(c1_ * M([1, 2, 3]) + c2_ * M([2, 3, 1]) - M([1, 1, -2])), [c1_, c2_])
assert mult == {c1_: -1, c2_: 1}; V["p-target"] = -14 + 11
for tt in (0, 1, R(7, 3)):            # the target is the same on the whole line of solutions
    (sx, sy, sz), = list(sp.linsolve([x + 2 * y + 3 * z - 14, 2 * x + 3 * y + z - 11, z - tt], [x, y, z])); assert sx + sy - 2 * sz == -3
ainf = [aa for aa in range(-10, 11) if nsol([x + y + z - 2, x - y + 2 * z - 1, 2 * x + aa * z - 3], [x, y, z]) == "many"]
assert ainf == [3]; V["p-infa"] = 3
fam = [nn for nn in range(1, 20) if any(0 < Mm < 32 and 0 < Cc < 48 for Mm, Cc in [(96 - 16 * nn, 24 * nn - 96)])]
assert fam == [5]; V["p-amc00"] = setL("2000-amc-10-22", {"A": 3, "B": 4, "C": 5, "D": 6, "E": 7}, fam[0])

# A2.21.7
V["c-det3"] = M([[1, 2, 3], [0, 4, 5], [0, 0, 6]]).det(); assert V["c-det3"] == 24
sy = sp.symbols("a1:4 b1:4 c1:4"); Mg = M([[sy[0], sy[3], sy[6]], [sy[1], sy[4], sy[7]], [sy[2], sy[5], sy[8]]])
assert sp.expand(Mg.det() - M(sy[0:3]).dot(M(sy[3:6]).cross(M(sy[6:9])))) == 0 and sp.expand(Mg.det() - Mg.T.det()) == 0
ra, rb, rc = sp.symbols("ra rb rc"); r1, r2, r3 = M([[ra, 2, 3]]), M([[5, rb, 7]]), M([[1, 4, rc]])
A6 = M.vstack(r1, r2, r3); B6 = M.hstack(4 * r3.T, 2 * r1.T, -r2.T)
assert sp.expand(B6.det() + 8 * A6.det()) == 0
setL("2006-columbus-state-tournament-50", {"A": -2, "B": R(1, 2), "C": -8, "D": -16, "E": 8}, -8 * 2)
detU = M([[x, 5, 12], [0, 1, x], [2, 0, x]]).det(); assert sp.expand(detU - (x ** 2 + 10 * x - 24)) == 0
setL("2009-utah-state-math-contest-senior-18", {"A": -4, "B": -6, "C": -8, "D": -9, "E": -10}, sum(sp.solve(detU, x)))
th = sp.symbols("th"); X_, Y_ = sp.symbols("X_ Y_")
xx, yy = X_ * sp.cos(th) + Y_ * sp.sin(th), -X_ * sp.sin(th) + Y_ * sp.cos(th)
assert sp.simplify(sp.expand(xx ** 2 - yy ** 2) - ((X_ ** 2 - Y_ ** 2) * sp.cos(2 * th) + 2 * X_ * Y_ * sp.sin(2 * th))) == 0
for tv in (pi / 4, 3 * pi / 4):
    av = 1; bv = av / (2 * sp.sin(2 * tv)); assert sp.simplify(av / (bv * sp.tan(tv))) == 2
assert key("2024-smt-algebra-6") == "2"
B53 = M.vstack(r2 + r3, r1 + r3, r1 + r2); assert sp.expand(B53.det() - 2 * A6.det()) == 0
V["p-col53"] = setL("2006-columbus-state-tournament-53", {"A": 0, "B": -12, "C": 12, "D": -6, "E": 6}, 2 * 6)
dk = sp.factor(M([[1, k, 1], [k, 1, 1], [1, 1, k]]).det()); assert sp.expand(dk + (k - 1) ** 2 * (k + 2)) == 0
V["p-homog"] = sum(set(sp.solve(dk, k))); assert V["p-homog"] == -1
best = max(math.cos(t) ** 2 + 4 * math.cos(t) * math.sin(t) - math.sin(t) ** 2 for t in [2 * math.pi * i / 200000 for i in range(200000)])
assert abs(best - math.sqrt(5)) < 1e-8; V["p-lehigh17"] = S(5)
assert sorted(M([[1, 2], [2, -1]]).eigenvals()) == sorted([S(5), -S(5)])

# Review
V["r-amc19"] = setL("2019-amc-12b-3", {"A": "reflect y", "B": "rot 90", "C": "translate", "D": "reflect x", "E": "rot 180"},
                    [nm for nm, Mc in {"reflect y": refl(90), "rot 90": rot(90), "reflect x": refl(0), "rot 180": rot(180)}.items()
                     if Mc * M([-2, 1]) == M([2, -1]) and Mc * M([-1, 4]) == M([1, -4])][0])
assert M([-2, 1]) + M([3, -5]) != M([2, -1])
A08 = M([5, 5 * sp.tan(pi / 6)]); im08 = rot(90) * A08
V["r-amc08b"] = setL("2008-amc-10b-14", {"A": -R(10, 3) * S(3), "B": -R(5, 3) * S(3), "C": S(3), "D": R(5, 3) * S(3), "E": R(10, 3) * S(3)}, sp.simplify(im08[0]))
assert im08[1] == 5
assert nsol([2 * x - 3 * y - 8, 6 * y - 4 * x - 9], [x, y]) == "none"
V["r-ahsme50"] = setL("1950-ahsme-14", {"A": "4,0", "B": "0,3/2", "C": "0,0", "D": "none", "E": "infinite"}, "none")
ar14 = set()
for aa in range(-10, 11):
    for bb in range(-10, 11):
        for pp in range(-10, 11):
            if (aa, bb) != (0, 0) and sorted([pp, pp + bb, pp + bb + aa, pp + aa]) == [0, 1, 4, 5]: ar14.add(aa * aa + bb * bb)
assert ar14 == {17}; V["r-amc14"] = setL("2014-amc-10a-18", {"A": 16, "B": 17, "C": 25, "D": 26, "E": 27}, 17)
ar18 = set()
for aa in range(-40, 41):
    for bb in range(-40, 41):
        for pp in range(-40, 41):
            xs4 = [pp, pp + aa, pp + aa - bb, pp - bb]
            if (aa, bb) != (0, 0) and any(sorted(xs4[i] for i in c) == [0, 2, 18] for c in itertools.combinations(range(4), 3)): ar18.add(aa * aa + bb * bb)
assert sorted(ar18) == [260, 328, 580]; V["r-hmmt18"] = sum(ar18)
uu, vv = sp.symbols("uu vv"); s07 = sp.solve([300 * uu + 200 * vv - 100, 240 * uu + 300 * vv - 120], [uu, vv]); assert s07 == {uu: R(1, 7), vv: R(2, 7)}
V["r-aime07"] = sp.solve(150 * s07[uu] + k * s07[vv] - 150, k)[0]; assert V["r-aime07"] == 450
Ad = M([[2, 0], [0, 1]]); V["r-detinv"] = (3 * Ad.inv()).det(); assert V["r-detinv"] == R(9, 2)
V["r-rot"] = sp.simplify((rot(60) ** (2026 % 6))[0, 0]); assert V["r-rot"] == -R(1, 2) and sp.simplify(rot(60) ** 6 - I2) == sp.zeros(2)
K4 = [[0 if i == j else 1 for j in range(4)] for i in range(4)]; V["r-k4"] = walks(K4, 3, 0, 1); assert V["r-k4"] == 7 == (M(K4) ** 3)[0, 1]
assert (F[15], F[16]) == (610, 987); V["r-fib2"] = F[30] // F[15]; assert F[30] % F[15] == 0 and V["r-fib2"] == 1364 == F[16] + F[14]
Xr, Yr = (x - y) / S(2), (x + y) / S(2)
assert sp.expand(5 * Xr ** 2 + 6 * Xr * Yr + 5 * Yr ** 2 - (8 * x ** 2 + 2 * y ** 2)) == 0    # turned coordinates
V["r-ellipse"] = pi * 1 * 2
inside = sum(1 for i in range(-300, 301) for j in range(-300, 301) if 5 * (i / 100) ** 2 + 6 * (i / 100) * (j / 100) + 5 * (j / 100) ** 2 <= 8) / 10 ** 4
assert abs(inside - 2 * math.pi) < 0.01
V["r-vdm"] = M([[1, 1, 1], [1, 2, 4], [1, 3, 9]]).det(); assert V["r-vdm"] == 2
# rp-invol and rp-center: spot checks of the statements
for t in itertools.product(range(-3, 4), repeat=4):
    Am = M(2, 2, list(t))
    if Am ** 2 == I2 and Am not in (I2, -I2): assert Am.trace() == 0 and Am.det() == -1
cen = sp.solve(list(Ag * M([[1, 0], [0, 0]]) - M([[1, 0], [0, 0]]) * Ag) + list(Ag * M([[0, 1], [0, 0]]) - M([[0, 1], [0, 0]]) * Ag), [A_, B_, C_, D_], dict=True)
assert cen == [{B_: 0, C_: 0, A_: D_}]

# Challenge
sing = sum(1 for t in itertools.product([0, 1], repeat=9) if M(3, 3, list(t)).det() == 0); assert sing == 338 == 512 - 174
V["ch-amc22"] = setL("2022-amc-10b-18", {"A": 302, "B": 338, "C": 340, "D": 343, "E": 344}, sing)
def Dn(nn): return M(nn, nn, lambda i, j: 10 if i == j else (3 if abs(i - j) == 1 else 0)).det()
for nn in range(1, 9): assert Dn(nn) == (9 ** (nn + 1) - 1) // 8
tot = sp.summation(1 / (9 ** (sp.Symbol("n", integer=True, positive=True) + 1)), (sp.Symbol("n", integer=True, positive=True), 1, sp.oo))
assert tot == R(1, 72); V["ch-aime11"] = 1 + 72
# 2020 PUMaC A Algebra 1: f(x) = (x + a)/(x + b) with f(f(f(x))) = x; maximum a
fx = lambda t, aa, bb: (t + aa) / (t + bb)
for bb in (R(-1, 2), 0, 1, R(3, 2)):
    aa = -bb ** 2 - bb - 1; assert sp.simplify(fx(fx(fx(x, aa, bb), aa, bb), aa, bb) - x) == 0
assert sp.maximum(-b ** 2 - b - 1, b) == R(-3, 4)
Mp = M([[1, a], [1, b]]); M3 = sp.expand(Mp ** 3)
assert sp.expand(M3 - ((Mp.trace() ** 2 - Mp.det()) * Mp - Mp.trace() * Mp.det() * I2)) == sp.zeros(2)
V["ch-pumac20"] = 3 + 4; assert key("2020-pumac-division-b-algebra-3") == "7"
Mb = rot(60) / 2; P = (I2 - Mb).inv() * M([5, 0]); op2 = sp.nsimplify(sp.simplify(P.dot(P))); assert op2 == R(100, 3)
partial = sum((complex(0.5 * math.cos(math.pi / 3), 0.5 * math.sin(math.pi / 3)) ** kk * 5 for kk in range(200)), 0)
assert abs(abs(partial) ** 2 - 100 / 3) < 1e-9; V["ch-aime20"] = 100 + 3
Mpell = M([[1, 2], [1, 1]]); an, bn = 1, 0
for nn in range(30):
    assert Mpell ** nn == M([[an, 2 * bn], [bn, an]]) and an ** 2 - 2 * bn ** 2 == (-1) ** nn
    an, bn = an + 2 * bn, an + bn

# c-square: (A+B)^2 = A^2+AB+BA+B^2 always; (A), (B), (D) fail for the shear S, quarter turn R and N
_S, _R, _N = M([[1, 1], [0, 1]]), M([[0, -1], [1, 0]]), M([[0, 1], [0, 0]])
assert _S * _R == M([[1, -1], [1, 0]]) and _R * _S == M([[0, -1], [1, 1]])
assert (_S + _R) ** 2 - (_S ** 2 + 2 * _S * _R + _R ** 2) == _R * _S - _S * _R == M([[-1, 0], [0, 1]])
assert (_S + _R) ** 2 == _S ** 2 + _S * _R + _R * _S + _R ** 2 and (_S * _R) ** 2 != _S ** 2 * _R ** 2
assert _N * _N == sp.zeros(2, 2) and _N != sp.zeros(2, 2)
_a = sp.Matrix(2, 2, sp.symbols("a0:4")); _b = sp.Matrix(2, 2, sp.symbols("b0:4"))
assert sp.expand((_a + _b) ** 2 - (_a ** 2 + _a * _b + _b * _a + _b ** 2)) == sp.zeros(2, 2)
V["c-square"] = "C"

finish("algebra-2/A2.21", V, LETTER)
