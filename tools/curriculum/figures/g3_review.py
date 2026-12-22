"""Geometry III Review: figures computed from the solved data of each problem. Rebuild with Python or compare with --check.

Each figure asserts the relation its caption states. Two problems have none: the 1988 AIME mean line (a slope
through a centroid) and the 2017 HMMT November ball (only its radius matters)."""
import json, sys
from math import sqrt, cos, sin, tan, atan2, acos, pi, radians, degrees
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403
from figlib import Fig, add, sub, mul, dot, norm, dist, perp, lerp, foot, line_circle, unit

KEY = "geometry-3/back"   # the review page belongs to the back matter
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-3/review-figures.js"
FIGS = {}
def close(a, b, tol=1e-7): return abs(a - b) < tol
def cross(u, v): return u[0] * v[1] - u[1] * v[0]
def meet(a, b, c, d):
    u, v = sub(b, a), sub(d, c); return add(a, mul(u, cross(sub(c, a), v) / cross(u, v)))
def circum(a, b, c):
    m, n = lerp(a, b, .5), lerp(b, c, .5); o = meet(m, add(m, perp(sub(b, a))), n, add(n, perp(sub(c, b)))); return o, dist(o, a)
def tri(a, b, c):
    """A, B, C with BC = a, CA = b, AB = c, B at the origin and C on the positive x-axis."""
    x = (a * a + c * c - b * b) / (2 * a); return (x, sqrt(c * c - x * x)), (0., 0.), (float(a), 0.)
def incenter(a, b, c):
    la, lb, lc = dist(b, c), dist(c, a), dist(a, b); s = la + lb + lc
    i = tuple((la * a[k] + lb * b[k] + lc * c[k]) / s for k in (0, 1)); return i, dist(i, foot(i, b, c))
def refl(p, a, b): return sub(mul(foot(p, a, b), 2), p)
def second(o, r, p, q):
    """The other point where line pq meets the circle, p being on it."""
    return refl(p, o, foot(o, p, q)) if dist(o, foot(o, p, q)) > 1e-9 else sub(mul(o, 2), p)
def line2(o, r, p, q):
    m = foot(o, p, q); h = sqrt(r * r - dist(o, m) ** 2); u = unit(sub(q, p)); return sub(m, mul(u, h)), add(m, mul(u, h))
def bis(f, a, b):
    s = f(a)
    for _ in range(200):
        m = (a + b) / 2
        if f(m) * s > 0: a = m
        else: b = m
    return (a + b) / 2

def draw(name, title, caption, P, given="", key="", key2="", aux="", circles=(), right="", ticks=(), lengths=(), angles=(),
         width=400, at=None, plain="", extra=(), curves=(), shade=()):
    """Chains of point names ("A B C A; D E"). Points named in `plain` are ends of lines and get no mark."""
    ext = list(P.values()) + list(extra)
    for o, r, _ in circles: ext += [add(o, (r, r)), sub(o, (r, r))]
    for pts, _ in curves: ext += pts
    xs, ys = zip(*ext); w = max(max(xs) - min(xs), max(ys) - min(ys)) * .07
    box = (min(xs) - w, max(xs) + w, min(ys) - w, max(ys) + w)
    f = Fig("review-" + name, title, caption, box, width=width)
    for ps, fill in shade: f.poly([P[p] for p in ps.split()], fill)
    for o, r, role in circles: f.circle(o, r, role)
    for pts, role in curves: f.curve(pts, role)
    for chains, role in ((given, "given"), (aux, "aux"), (key, "key"), (key2, "key2")):
        for ch in filter(None, (c.split() for c in chains.split(";"))):
            for a, b in zip(ch, ch[1:]): f.seg(P[a], P[b], role)
    for a, v, b in (t.split() for t in right.split(";") if t.strip()):
        assert close(dot(unit(sub(P[a], P[v])), unit(sub(P[b], P[v]))), 0), (name, a, v, b); f.right(P[v], P[a], P[b])
    for n, a, b in ticks: f.ticks(P[a], P[b], n)
    for a, b, t, side in lengths: f.length(P[a], P[b], t, side=side)
    for a, v, b, t, r in angles:
        f.angle(P[v], P[a], P[b], r=r)
        if t: f.angle_label(P[v], P[a], P[b], t, r=r)
    c = (sum(p[0] for p in P.values()) / len(P), sum(p[1] for p in P.values()) / len(P))
    for k, p in P.items():
        if k in plain.split(): continue
        f.point(p, k, toward=c, at=(at or {}).get(k))
    FIGS[f.name] = f.svg()

# ---- 2026 HMMT November General 6 ----
A, B, C, D, E, O = (6, 6 * sqrt(6)), (0, 0), (18, 0), (7, 0), (13, 0), (9, 2 * sqrt(6)); Z = (10.5, 0)
assert close(dist(O, A), dist(O, B)) and close(dist(O, A), sqrt(105))
assert close(cross(sub(O, D), sub(A, B)), 0) and close(cross(sub(O, E), sub(A, C)), 0) and close(dist(lerp(Z, A, 1 / 3), O), 0)
draw("hmmt26", "Acute triangle ABC with circumcenter O, and D, E on BC with OD parallel to AB and OE parallel to AC",
     r"Triangle $ODE$ is triangle $ABC$ shrunk to a third about the point $Z$ of $BC$.", dict(A=A, B=B, C=C, D=D, E=E, O=O, Z=Z),
     given="A B C A", key="D O E", aux="A Z", lengths=[("B", "D", "7", -1), ("E", "C", "5", -1)], at=dict(D=-90, E=-90, Z=-90, O=60, A=90), width=360)

# ---- 2014 PUMaC B8 ----
E = (13., 0.); t = acos(7 / 26); F = (14 * cos(t), 14 * sin(t)); O = (0., 0.)
u = (cos(radians(180 - 24)), sin(radians(180 - 24))); B, A = line2(O, 7, E, add(E, u))
D, C = second(O, 7, A, F), second(O, 7, B, F); M = foot(O, E, F)
assert close(cross(unit(sub(C, D)), unit(sub(E, D))), 0) and close(dist(E, F) ** 2, 267)
c1, r1 = circum(E, B, C); assert close(dist(c1, M), r1); c2, r2 = circum(F, C, D); assert close(dist(c2, M), r2)
draw("pumac14", "Cyclic quadrilateral ABCD with AB and CD meeting at E, and DA and CB meeting at F, and the circles EBC and FCD meeting again at M on EF",
     r"The circles $EBC$ and $FCD$ meet again at $M$ on $EF$. The powers of $E$ and $F$ are $EM\cdot EF$ and $FM\cdot FE$, and they add to $EF^2$.",
     dict(A=A, B=B, C=C, D=D, E=E, F=F, O=O, M=M), given="A E D; A F B", key="E F", key2="O E; O F",
     circles=[(O, 7, "given"), (c1, r1, "aux"), (c2, r2, "aux")], lengths=[("O", "E", "13", -1), ("O", "F", "14", 1)], width=460)

# ---- our own: the largest ball in a tetrahedron in a box ----
class View:
    def __init__(self, az, el):
        a, e = radians(az), radians(el); self.e1 = (-sin(a), cos(a), 0); v = (cos(e) * cos(a), cos(e) * sin(a), sin(e)); e1 = self.e1
        self.e2 = (v[1] * e1[2] - v[2] * e1[1], v[2] * e1[0] - v[0] * e1[2], v[0] * e1[1] - v[1] * e1[0])
    def __call__(self, p): return (sum(x * y for x, y in zip(p, self.e1)), sum(x * y for x, y in zip(p, self.e2)))
view = View(-48, 38); box = {(i, j, k): view((6 * i, 3 * j, 2 * k)) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
V3 = dict(A=(0, 0, 0), B=(0, 3, 2), C=(6, 0, 2), D=(6, 3, 0)); d3 = lambda p, q: sum((x - y) ** 2 for x, y in zip(V3[p], V3[q]))
assert d3("A", "B") == d3("C", "D") == 13 and d3("A", "C") == d3("B", "D") == 40 and d3("A", "D") == d3("B", "C") == 45
P = {k: view(v) for k, v in V3.items()}; P.update({f"b{i}{j}{k}": p for (i, j, k), p in box.items()})
edges = [((i, j, k), q) for (i, j, k) in box for q in ((1, j, k), (i, 1, k), (i, j, 1)) if q != (i, j, k)]
draw("ball", "Tetrahedron ABCD drawn with its six edges as the face diagonals of a 6 by 3 by 2 box",
     r"The six edges are the face diagonals of a $6\times3\times2$ box. The largest ball has its center at the center of the box.",
     P, key="A B C A; A D B; C D", aux=";".join(f"b{p[0]}{p[1]}{p[2]} b{q[0]}{q[1]}{q[2]}" for p, q in edges),
     plain=" ".join(k for k in P if k[0] == "b"), width=380)

# ---- 2011 PUMaC A6 ----
O, Q = (0., 0.), (5., 0.); A, B = (3.6, 4.8), (3.6, -4.8); P_ = add(Q, mul((cos(radians(20)), sin(radians(20))), 5))
M, N = second(O, 6, A, P_), second(O, 6, B, P_); S = lerp(M, N, .5); assert close(dist(M, N), 9.6) and close(norm(S), 3.6)
draw("pumac11", "Circles of radius 6 and 5, the second through the center O of the first, meeting at A and B, with P on the second and the chord MN of the first",
     r"As $P$ moves, the chord $MN$ keeps its length $\frac{48}5$, so its midpoint $S$ stays on the dashed circle about $O$.",
     dict(O=O, A=A, B=B, P=P_, M=M, N=N, S=S), given="P M; P N" if dist(P_, M) > dist(P_, A) else "P A; P B; P M; P N", key="M N", key2="S A", aux="O S",
     circles=[(O, 6, "given"), (Q, 5, "given"), (O, 3.6, "aux")], width=420)

# ---- 2021 CMIMC G3 ----
a = 3 * sqrt(14); A, B, C = tri(a, 16, 10); O, R = circum(A, B, C); I, r = incenter(A, B, C); N = second(O, R, A, I); P_ = sub(mul(O, 2), N)
assert close(dist(N, B), dist(N, I)) and close(dist(P_, A), 8) and close(dot(sub(P_, B), sub(N, B)), 0)
draw("cmimc21", "Triangle ABC with incenter I, the circle through B, I and C centered at N on the circumcircle, and its tangents at B and C meeting at P",
     r"The circle through $B$, $I$, $C$ has its center $N$ on the circumcircle, and the tangents at $B$ and $C$ meet at the opposite point $P$ of that circle.",
     dict(A=A, B=B, C=C, I=I, N=N, P=P_), given="A B C A", key="P B; P C", key2="P A", aux="N B; N C; A N", right="P B N; P C N",
     circles=[(O, R, "given"), (N, dist(N, B), "aux")], lengths=[("P", "A", "8", 1)], width=380)

# ---- 2025 MMATHS I12 ----
A, B, C = (5, 12), (0, 0), (14, 0); I, r = (6, 4), 4; T = (-18, 0); D = (6, 0); P_ = refl(D, T, I)
G, Rg = circum(B, C, P_); assert close(dist(G, I), Rg - r) and close(dist(T, P_), 24)
K, L = meet(T, P_, A, B), meet(T, P_, A, C); assert close(dist(K, L), 259 / 55)
draw("mmaths25", "Triangle ABC with its incircle touching BC at D, a circle through B and C touching the incircle at P, and the common tangent at P meeting AB at K, AC at L and line BC at T",
     r"The tangent at $P$ meets line $BC$ at $T$, where $TP=TD$ and $TP^2=TB\cdot TC$.", dict(A=A, B=B, C=C, D=D, I=I, P=P_, K=K, L=L, T=T),
     given="A B C A", key="T L", aux="T B; I D; I P", right="I D C; I P L", circles=[(I, r, "given"), (G, Rg, "key2")], width=460, at=dict(D=-90, K=135, L=20, P=100))

# ---- 2017 HMMT February Geometry 9 ----
i90 = perp; X, Y, Z = tri(6, 7, 8); X, Y, Z = X, Y, Z   # YZ = 6, ZX = 7, XY = 8
cc = lambda p, y, z: add(p, i90(sub(y, z)))
A, B, C = cc(X, Y, Z), cc(Y, Z, X), cc(Z, X, Y)
assert cross(sub(B, A), sub(C, A)) > 0 and close(dist(A, X), 6) and close(dist(B, Y), 7) and close(dist(C, Z), 8)
sq = {}
for n, (p, q, o) in enumerate(((B, C, X), (C, A, Y), (A, B, Z))): sq[f"s{n}"], sq[f"t{n}"] = sub(mul(o, 2), p), sub(mul(o, 2), q); assert close(dot(sub(sq[f"t{n}"], p), sub(q, p)), 0)
draw("hmmt17f", "Triangle ABC with squares outward on its sides, centers X, Y, Z, and segment AX perpendicular and equal to YZ",
     r"Segment $AX$ and side $YZ$ are equal and perpendicular, and so are the other two pairs.", dict(A=A, B=B, C=C, X=X, Y=Y, Z=Z, **sq),
     given="A B C A", aux="B t0 s0 C; C t1 s1 A; A t2 s2 B", key="A X", key2="X Y Z X", plain="s0 t0 s1 t1 s2 t2", width=400)

# ---- our own: two pedal triangles ----
O1, O2, P_ = (0., 0.), (10., 0.), (5.8, 0.); pol = lambda o, r, d: add(o, (r * cos(radians(d)), r * sin(radians(d))))
T1 = [pol(O1, 5, d) for d in (75, 200, 318)]; T2 = [pol(O2, 3, d) for d in (110, 235, 345)]
f1 = [foot(P_, T1[k], T1[(k + 1) % 3]) for k in range(3)]; f2 = [foot(P_, T2[k], T2[(k + 1) % 3]) for k in range(3)]
ar = lambda t: cross(sub(t[1], t[0]), sub(t[2], t[0])) / 2
# the feet on sides 01, 12, 20 correspond to the opposite vertices 2, 0, 1
s1, s2 = ar([f1[1], f1[2], f1[0]]) / ar(T1), ar([f2[1], f2[2], f2[0]]) / ar(T2); assert close(100 * s1, 36 * s2) and s1 < 0
P = {"O₁": O1, "O₂": O2, "P": P_}
for n, (t, g) in enumerate(((T1, f1), (T2, f2))):
    for k in range(3): P[f"v{n}{k}"] = t[k]; P[f"f{n}{k}"] = g[k]
draw("pedal", "Two circles with centers O1 and O2, a triangle inscribed in each, and the pedal triangles of a point P of the line of centers",
     r"The pedal triangles of $P$ (shaded) depend on the two triangles. Their area ratios depend only on the two circles.", P,
     given="v00 v01 v02 v00; v10 v11 v12 v10", key="f00 f01 f02 f00; f10 f11 f12 f10", aux="O₁ O₂; " + "; ".join(f"P f{n}{k}" for n in (0, 1) for k in range(3)),
     circles=[(O1, 5, "given"), (O2, 3, "given")], plain=" ".join(k for k in P if k[0] in "vf"), shade=[("f00 f01 f02", "ff"), ("f10 f11 f12", "ff")], width=460)

# ---- 2019 SMT Geometry 10 ----
B, C, M = (-24., 0.), (24., 0.), (0., 0.); y = sqrt(676 - 64); P_, A = (8., y), (18., y); D, E = foot(B, A, C), foot(C, A, B); H = meet(B, D, C, E)
assert close(cross(unit(sub(D, E)), unit(sub(P_, E))), 0) and close(dist(P_, M), 26) and close(dist(P_, A), 10)
draw("smt19", "Acute triangle ABC with altitude feet D and E, the circles with diameters BC and AH, and P where line DE meets the parallel to BC through A",
     r"Line $DE$ is the radical axis of the circles on the diameters $BC$ and $AH$, so $PA^2=PM^2-24^2$.", dict(A=A, B=B, C=C, D=D, E=E, H=H, M=M, P=P_),
     given="A B C A", aux="B D; C E", key="P D", key2="P A; P M", circles=[(M, 24, "given"), (lerp(A, H, .5), dist(A, H) / 2, "given")],
     lengths=[("P", "A", "10", 1)], width=440, at=dict(P=150, A=60, M=-90))

# ---- 2024 AIME II 12 ----
O, A, B, C = (0, 0), (.5, 0), (0, sqrt(3) / 2), (1 / 8, 3 * sqrt(3) / 8); P = dict(O=O, A=A, B=B, C=C, x=(1.08, 0), y=(0, 1.08)); aux = []
for k, d in enumerate((15, 30, 45, 75)): P[f"p{k}"], P[f"q{k}"] = (cos(radians(d)), 0), (0, sin(radians(d))); aux.append(f"p{k} q{k}")
env = [(cos(radians(d)) ** 3, sin(radians(d)) ** 3) for d in range(0, 91, 2)]; assert close(dist(env[30], C), 0)
draw("aime24", "The quarter astroid that the unit segments between the axes all touch, with segment AB touching it at C",
     r"Every unit segment of the family touches the same curve. Segment $AB$ touches it at $C$, and any other point of $AB$ lies on a second segment.",
     P, given="O x; O y", key="A B", aux=";".join(aux), key2="O C", curves=[(env, "given")], plain="x y " + " ".join(k for k in P if k[0] in "pq" and len(k) == 2), width=340,
     at=dict(O=-135, A=-90, B=180, C=30))

# ---- 2022 SMT Geometry 10 ----
s = 2.; k = (1 + sqrt(2)) * s / 2; oc = dict(A=(-s / 2, k), B=(s / 2, k), C=(k, s / 2), D=(k, -s / 2), E=(s / 2, -k), F=(-s / 2, -k), G=(-k, -s / 2), H=(-k, s / 2)); X = (k, 2 * k + s / 2)
rho = sqrt(dist(X, oc["A"]) * dist(X, oc["H"])); assert close(rho ** 2, s * s * (4 + 3 * sqrt(2))) and close(dist(X, oc["C"]) * dist(X, oc["D"]), rho ** 2)
K = add(X, mul((cos(radians(212)), sin(radians(212))), rho)); (o1, r1), (o2, r2) = circum(oc["H"], oc["A"], K), circum(oc["D"], oc["C"], K)
assert close(cross(unit(sub(o1, K)), unit(sub(o2, K))), 0) and close(dot(sub(o1, K), sub(X, K)), 0)
draw("smt22", "Regular octagon ABCDEFGH, X where lines HA and DC meet, a point K of the locus, and the two circles HAK and DCK tangent at K",
     r"Lines $HA$ and $DC$ meet at $X$, and $XK$ is the common tangent at $K$. So $K$ stays on the circle about $X$ with $XK^2=XA\cdot XH$.",
     dict(**oc, X=X, K=K), given="A B C D E F G H A", aux="A X; C X", key2="X K", circles=[(X, rho, "key"), (o1, r1, "aux"), (o2, r2, "aux")], width=440)

# ---- 2022 PUMaC A7 ----
A, B, C = tri(7, 6, 5); I, r = incenter(A, B, C); O, R = circum(A, B, C); D, E, F = foot(I, B, C), foot(I, C, A), foot(I, A, B); J = lerp(A, I, .5)
X = refl(A, O, J); P_ = meet(X, I, E, F); assert close(dist(X, J), dist(A, J)) and close(dot(sub(D, P_), sub(E, F)), 0) and close(dist(X, P_) * dist(I, P_), 384 / 245)
draw("pumac22", "Triangle ABC with its incircle touching the sides at D, E, F, the circle AEF meeting the circumcircle again at X, and line XI crossing EF at P",
     r"Inversion in the incircle takes the circle $AEF$ to line $EF$ and takes $X$ to $P$, the foot of the perpendicular from $D$ to $EF$.",
     dict(A=A, B=B, C=C, D=D, E=E, F=F, I=I, X=X, P=P_), given="A B C A", key="E F", key2="X I", aux="D P; D E; D F", right="D P E",
     circles=[(O, R, "given"), (I, r, "given"), (J, dist(A, J), "aux")], width=420)

# ---- 2021 HMMT February Geometry 8 ----
O, O2 = (0., 0.), (171., 0.); P_, R = (242., 0.), (0., 100.); Q = second(O, 100, R, add(R, perp(sub(P_, R)))); assert close(dist(Q, O), 100) and close(dist(R, P_) * dist(R, Q) / 2, 24200)
draw("hmmt21", "Externally tangent circles of radii 100 and 71, with P at the far end of the small circle, R on the large circle with OR perpendicular to OP, and right angle QRP",
     r"The largest right triangle. Its area is twice that of triangle $ORP$, which has perpendicular sides $100$ and $242$.", dict(O=O, P=P_, Q=Q, R=R),
     given="Q R P Q", key="R O P", right="Q R P; R O P", circles=[(O, 100, "given"), (O2, 71, "given")], lengths=[("O", "P", "242", -1), ("O", "R", "100", -1)], width=460)

# ---- 2009 HMMT February Geometry 10 ----
R = bis(lambda R: 2 * R * R * 5 / sqrt((R * R + 9) * (R * R + 4)) - 7, .5, 50); O, D, C, E, P_ = (0., R), (-3., 0.), (2., 0.), (0., 0.), (12., 0.)
A, B = refl(E, D, O), refl(E, C, O); assert close(dist(A, B), 7) and close(dist(P_, B), 9) and close(dist(P_, A), 16); T = meet(D, A, C, B)
draw("hmmt09", "Circle touching line DCP at E, tangents at A and B meeting the line at D and C and each other at T, and the line ABP",
     r"Line $ABP$ crosses the three side lines of triangle $TDC$, whose sides touch the circle at $A$, $B$ and $E$.",
     dict(A=A, B=B, C=C, D=D, E=E, P=P_, T=T), given="D P; A D; B C", aux="A T; B T", key="A P", circles=[(O, R, "given")],
     lengths=[("A", "D", "3", 0), ("B", "C", "2", 0)][:0], width=460, at=dict(E=-90, C=-90, D=-90, P=-90))

# ---- 2010 AIME II 14 ----
A, B, O, P_ = (-2., 0.), (2., 0.), (0., 0.), (sqrt(2), 0.); x = 5 / (2 * sqrt(2)); C = (x, sqrt(4 - x * x)); D = second(O, 2, C, P_)
assert close(dist(C, P_), 1) and close(dist(P_, D), 2); ang = lambda a, v, b: acos(dot(unit(sub(a, v)), unit(sub(b, v)))); th = ang(A, C, P_); assert close(ang(A, P_, C), 2 * th) and close(ang(D, O, P_), pi - 2 * th) or close(ang(D, O, B), pi - 2 * th)
draw("aime10", "Right triangle ABC in the circle on diameter AB with center O, and CP extended to the circle at D",
     r"The inscribed angle $ACD=\theta$ gives the central angle $AOD=2\theta$, so triangle $OPD$ is isosceles and $PD=2$.",
     dict(A=A, B=B, C=C, O=O, P=P_, D=D), given="A B C A", key="C D", key2="O D", circles=[(O, 2, "aux")], ticks=[(1, "O", "D"), (1, "P", "D")], right="A C B",
     angles=[("A", "C", "D", "θ", 26), ("A", "O", "D", "2θ", 24)], width=360, at=dict(O=90, P=100))

# ---- 2002 AIME II 15 ----
k = sqrt(68 / 117); b = 18 / k + 12; dd = sqrt(b * b - 4 * 117 / k ** 2); r1, r2 = (b - dd) * k * k / 2, (b + dd) * k * k / 2; m = 2 * k / (1 - k * k)
assert close(r1 * r2, 68, 1e-6) and close(m, 12 * sqrt(221) / 49); c1, c2, Q = (r1 / k, r1), (r2 / k, r2), (9., 6.); assert close(dist(c1, Q), r1) and close(dist(c2, Q), r2); W = 40.
draw("aime02", "Two circles through (9, 6), both tangent to the x-axis and to the line y = mx, with centers on the bisector of the angle",
     r"Both circles touch the two lines, so their centers lie on the bisector $y=kx$, and their radii are the two roots of one quadratic.",
     {"O": (0., 0.), "(9,6)": Q, "C₁": c1, "C₂": c2, "x": (W, 0.), "m": (9.6, 9.6 * m), "k": (34., 34. * k)}, given="O x; O m", aux="O k", key="C₁ C₂",
     circles=[(c1, r1, "given"), (c2, r2, "given")], plain="x m k", width=540, at={"C₁": -45, "C₂": 110, "(9,6)": 0})

# ---- 2018 CMIMC G10 ----
A, B, C = tri(16, 24 + 4 * sqrt(2), 24 - 4 * sqrt(2)); O, R = circum(A, B, C); I, r = incenter(A, B, C); s = 32; assert close(R, 17) and close(r, 4)
J = add(A, mul(sub(I, A), s / (s - 16))); J2 = (J[0], -J[1]); assert close(-J[1], 8) and close(dist(O, J2), 9); W = add(O, mul(unit(sub(J2, O)), 17))
ex = [foot(J, A, B), foot(J, A, C)]
draw("cmimc18", "Triangle ABC with its circumcircle, the excircle opposite A, and the reflection of the excircle in BC, which touches the circumcircle from inside",
     r"The excircle with center $J$ and its reflection in $BC$, with center $J'$. The reflected circle touches the circumcircle at $W$, where $OJ'=R-r_a$.",
     {"A": A, "B": B, "C": C, "O": O, "J": J, "J′": J2, "W": W, "e": ex[0], "g": ex[1]}, given="A B C A", aux="B e; C g; J J′", key="O W",
     circles=[(O, 17, "given"), (J, 8, "aux"), (J2, 8, "key")], plain="e g", width=420)

# ---- 2019 AIME II 15 ----
A, B, C = tri(sqrt(1400), sqrt(2240), sqrt(1960)); O, R = circum(A, B, C); P_, Q = foot(C, A, B), foot(B, A, C); X, Y = line2(O, R, P_, Q)
assert close(dist(X, P_), 10, 1e-6) and close(dist(P_, Q), 25) and close(dist(Q, Y), 15, 1e-6)
draw("aime19", "Acute triangle ABC with altitude feet P on AB and Q on AC, and line PQ meeting the circumcircle at X and Y",
     r"The powers of $P$ and $Q$: $AP\cdot PB=10\cdot40$ and $AQ\cdot QC=35\cdot15$.", dict(A=A, B=B, C=C, P=P_, Q=Q, X=X, Y=Y), given="A B C A", aux="B Q; C P", key="X Y",
     right="C P A; B Q A", circles=[(O, R, "given")], lengths=[("X", "P", "10", 1), ("P", "Q", "25", 1), ("Q", "Y", "15", 1)], width=400)

# ---- 2020 AIME II 15 ----
al = acos(11 / 16); de = acos(85 / 88); be, ga = (pi - al + de) / 2, (pi - al - de) / 2; Rr = 11 / sin(al); A, B, C = tri(22, 2 * Rr * sin(be), 2 * Rr * sin(ga)); O, R = circum(A, B, C)
T = (11., -sqrt(16 ** 2 - 121)); X, Y = foot(T, A, B), foot(T, A, C); assert close(dot(sub(T, B), sub(B, O)), 0) and close(dist(X, Y) ** 2, 717, 1e-6) and close(dist(T, X) ** 2 + dist(T, Y) ** 2 + 717, 1143, 1e-6)
draw("aime20b", "Acute triangle ABC with the tangents at B and C meeting at T, and the projections X and Y of T on lines AB and AC",
     r"The right angles at $X$ and $Y$ put $A$, $X$, $T$, $Y$ on the circle with diameter $AT$.", dict(A=A, B=B, C=C, T=T, X=X, Y=Y), given="A B C A; T B; T C", aux="B X; C Y; A T", key="T X; T Y; X Y",
     right="A X T; A Y T", circles=[(O, R, "given")], lengths=[("T", "B", "16", 0)][:0], width=380)

# ---- 2021 AIME II 14 ----
be, ga = radians(74), radians(44); al = pi - be - ga; A, B, C = tri(sin(al), sin(be), sin(ga)); O, R = circum(A, B, C); G = mul(add(add(A, B), C), 1 / 3); M = lerp(B, C, .5)
X = meet(A, add(A, perp(sub(A, O))), G, add(G, perp(sub(G, O)))); Y = meet(X, G, B, C); xoy = acos(dot(unit(sub(X, O)), unit(sub(Y, O)))); assert close(xoy, be - ga) or close(xoy, pi - be + ga)
for p in (A, G): assert close(dist(p, lerp(X, O, .5)), dist(X, O) / 2)
for p in (G, M): assert close(dist(p, lerp(Y, O, .5)), dist(Y, O) / 2)
draw("aime21", "Triangle ABC with circumcenter O and centroid G, the tangent at A meeting the perpendicular to GO at X, and line XG meeting BC at Y",
     r"The right angles at $A$, $G$ and $M$ give two circles, on the diameters $XO$ and $YO$. The triangle of the problem is very thin, so another acute triangle is drawn.", dict(A=A, B=B, C=C, O=O, G=G, M=M, X=X, Y=Y), given="A B C A", aux="A M; O A; O M; O G; B Y", key="X Y; X A", key2="X O; O Y",
     right="X A O; X G O; Y M O", circles=[(O, R, "given"), (lerp(X, O, .5), dist(X, O) / 2, "aux"), (lerp(Y, O, .5), dist(Y, O) / 2, "aux")], width=460)

# ---- 2018 AIME II 14 ----
A, B, C = tri(33 / 5, 8, 7); I, r = incenter(A, B, C); X, E, F = foot(I, B, C), foot(I, C, A), foot(I, A, B); Y = second(I, r, X, A); P_, Q = lerp(A, B, 3 / 7), lerp(A, C, 168 / 59 / 8)
assert close(dist(I, foot(I, P_, Q)), r) and close(dist(foot(I, P_, Q), Y), 0); Z = meet(P_, Q, B, C); assert close(cross(unit(sub(E, F)), unit(sub(Z, F))), 0)
cut = lambda p, x: lerp(p, Z, (p[0] - x) / (p[0] - Z[0]))   # the three lines are shown only as far left as x = -4.5
draw("aime18", "Triangle ABC with its incircle touching BC at X, CA at E and AB at F, line AX meeting it again at Y, the tangent PQ at Y, and lines BC, PQ and EF running left toward a common point",
     r"Lines $BC$, $PQ$ and $EF$ close in on each other to the left. They meet at $Z$, the pole of $XY$, outside the picture.",
     dict(A=A, B=B, C=C, E=E, F=F, P=P_, Q=Q, X=X, Y=Y, z=cut(B, -4.5), y=cut(P_, -4.5), x=cut(F, -4.5)), given="A B C A", aux="A X; B z", key="E x", key2="Q y",
     circles=[(I, r, "given")], plain="x y z", width=560)

# ---- 2020 AIME I 15 ----
R = 21 / (2 * sqrt(5)); A = (R, 0.); O = (0., 0.); m = (-sqrt(5) / 2, 1.); h = sqrt(R * R - 9 / 4); u = unit(perp(m)); B, C = add(m, mul(u, h)), sub(m, mul(u, h)); H = add(add(A, B), C)
N = add(B, C); X, Y = (H[0], 4.), (H[0], -4.); assert close(norm(X), R) and close(dist(H, X), 2) and close(dist(H, Y), 6) and close(dist(H, A), 3) and close(dist(N, H), R) and close(abs(cross(sub(B, A), sub(C, A))) / 2, 3 * sqrt(55))
draw("aime20", "Acute triangle ABC with circumcenter O on the horizontal line OA, orthocenter H, the circle through H, B and C, and its tangent at H, a vertical chord XY",
     r"The center $N=b+c$ of the circle through $H$, $B$, $C$ is the reflection of $O$ in $BC$. Segment $NH$ is parallel to $OA$, so the tangent $XY$ is perpendicular to $OA$.",
     dict(A=A, B=B, C=C, H=H, X=X, Y=Y, O=O, N=N), given="A B C A", key="X Y", key2="N H; O A", aux="H A", right="N H Y", circles=[(O, R, "given"), (N, R, "aux")],
     lengths=[("H", "X", "2", 0), ("H", "Y", "6", 0)][:0], width=420)

assert len(FIGS) == 22
js = ("// Generated by tools/curriculum/figures/g3_review.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
