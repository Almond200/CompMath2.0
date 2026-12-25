#!/usr/bin/env python3
"""Figures for geometry-1/G1.4 (Right Triangles and Special Lengths), from exact coordinates; each asserts what it shows.

usage: python3 tools/curriculum/figures/g1_04.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("G1.4")
r2, r3 = math.sqrt(2), math.sqrt(3)
def plain(name, title, cap, box, width, P, letters, **at):
    f = Fig(name, title, cap, box, width=width); polygon(f, P); names(f, P, letters, **at); return f

# G1.4.1
a, b = 4.0, 2.4; s = a + b; c = math.hypot(a, b)
f = Fig("pyth", "A square of side a plus b with four right triangles in its corners around a tilted square of side c", "Four right triangles around a square of side $c$.", (-.9, s + .9, -.9, s + .9), width=280)
O = [(0, 0), (s, 0), (s, s), (0, s)]; I = [(a, 0), (s, a), (b, s), (0, b)]; assert all(close(dist(I[i], I[(i + 1) % 4]), c) for i in range(4)) and close(ang(I[1], I[0], I[2]), 90)
f.poly(I, "ff"); polygon(f, O); polygon(f, I, "key")
for i in range(4): f.length(O[i], I[i], "a", -1, True); f.length(I[i], O[(i + 1) % 4], "b", -1, True); m = lerp(I[i], I[(i + 1) % 4], .5); q = lerp(m, (s / 2, s / 2), .17); put(f, q, "c", italic=True)
keep(f)
for name, A, cap, ttl in (("acute", (1.6, 3.2), "$\\angle C<90^\\circ$: the distance $BH$ is $a-p$.", "the foot H between C and B"), ("obt", (-1.6, 3.2), "$\\angle C>90^\\circ$: the distance $BH$ is $a+p$.", "the foot H beyond C")):
    C, B = (0, 0), (5, 0); H = (A[0], 0)
    f = plain(name, "Triangle ABC with the altitude from A and " + ttl, cap, (-2.6, 6, -1.1, 4.1), 300, [A, B, C], "ABC", A=90, B=-60, C=-90 if name == "obt" else 200)
    f.seg(A, H, "key"); f.seg(H, C, "aux"); f.right(H, A, B, 8); f.point(H, "H", at=-90 if name == "acute" else 200); f.length(C, H, "p", 1 if name == "obt" else -1, True) if name == "acute" else put(f, (-.8, -.35), "p", italic=True); put(f, (3.4, -.4), "a − p" if name == "acute" else "a", italic=True); f.length(A, B, "c", 1, True); f.length(C, A, "b", 1 if name == "acute" else -1, True); put(f, (A[0] + (.28 if name == "acute" else -.28), 1.3), "h", italic=True); keep(f)
B, C, D = (0, 0), (2.4, 3.2), (0, 5); A = (12, 0); assert close(dist(B, C), 4) and close(dist(C, D), 3) and close(dist(B, D), 5) and close(dist(A, D), 13)
f = plain("amc17", "Quadrilateral ABCD with a dent at C and the dashed segment BD", "$AB=12$, $BC=4$, $CD=3$, $DA=13$.", (-1, 13, -1, 6), 400, [A, B, C, D], "ABCD", A=-20, B=200, C=20, D=130); f.seg(B, D, "aux"); f.right(C, B, D, 9); f.length(A, B, "12", 1); f.length(D, A, "13", 1); f.length(B, C, "4", -1); f.length(C, D, "3", -1); keep(f)
f = Fig("pole", "A pole snapped at height x; the upper part of length 5 minus x reaches the ground 1 meter from the base", "The broken part is $5-x$ long.", (-.9, 1.9, -.45, 2.8), width=170)
P = (0, 2.4); f.seg((-.5, 0), (1.5, 0)); f.seg((0, 0), P); f.seg(P, (1, 0), "key"); f.right((0, 0), P, (1, 0), 8); f.length((0, 0), P, "x", 1, True); f.length((0, 0), (1, 0), "1", -1); f.length(P, (1, 0), "5 − x", 1, True); keep(f)
a, b = math.sqrt((4 * 361 - 484) / 15), math.sqrt((4 * 484 - 361) / 15); X, Y, O = (2 * a, 0), (0, 2 * b), (0, 0); M, N = (a, 0), (0, b); assert close(dist(X, N), 19) and close(dist(Y, M), 22) and close(dist(X, Y), 26)
f = plain("amc02", "Right triangle XOY with the segments from X and Y to the midpoints of the opposite legs", "$M$ and $N$ are the midpoints of the legs.", (-3, 19, -3, 24), 250, [X, O, Y], "XOY"); f.seg(X, N, "key"); f.seg(Y, M, "key2"); f.right(O, X, Y, 9); f.point(M, "M", at=-90); f.point(N, "N", at=180); f.length(X, N, "19", 1); f.length(Y, M, "22", 1); keep(f)
P = (0, 0); A, B = ray(P, 135, 10), ray(P, 45, 8); f = plain("minn", "The airport with Minneapolis 10 miles to the northwest and St. Paul 8 miles to the northeast", "Southwest and southeast make a right angle.", (-10, 9, -2.5, 10), 330, [A, P, B], ("Minneapolis", "airport", "St. Paul"), airport=-90, Minneapolis=70, **{"St. Paul": 80}); f.right(P, A, B, 9); f.length(A, P, "10", -1); f.length(P, B, "8", -1); keep(f)
G, L_, X_, W = (0, -15), (0, 0), (25 / 7, 0), (-8, 0); E = (25 / 7 + 9, 0); assert close(dist(G, W) + dist(W, X_), dist(G, E) + 9)
f = Fig("gates", "A fence with a locked gate, a gate 8 meters to the west, the box x meters to the east and another gate 9 meters beyond the box; Frances is 15 meters south of the locked gate", "$F$ is Frances and $L$ the locked gate.", (-11, 15, -17, 2.8), width=320); f.seg((-10, 0), (14, 0)); f.seg(G, L_, "aux"); f.seg(G, W, "key"); f.seg(G, E, "key2"); f.right(L_, G, E, 8); f.point(G, "F", at=-90); f.point(L_, "L", at=90); f.point(W, "W", at=90); f.point(E, "E", at=90); f.point(X_, "box", at=90); f.length(W, L_, "8", -1); f.length(X_, E, "9", -1); put(f, (1.8, -.95), "x", italic=True); put(f, (1.5, -7), "15"); keep(f)
G, F_, B = (0, 3), (0, 0), (4, 0); K = (4 - 3.125, 0); assert close(dist(G, K), dist(K, B))
f = plain("canteen", "The girls' camp G three units from the road, the boys' camp B on the road and the canteen K between them", "$G$ and $B$ are the camps, $K$ the canteen.", (-1, 5, -.9, 3.7), 300, [G, F_, B], "GFB", F=200); f.seg(G, K, "key"); f.seg(K, B, "key"); f.right(F_, G, B, 8); f.point(K, "K", at=-90); f.length(F_, G, "300", 1); f.length(G, B, "500", 1); keep(f)
B, A, C = (0, 0), (0, 18), (21, 0); u = unit(sub(C, A)); D = add(C, mul((-u[1], u[0]), 14)); assert close(dist(A, D), 31) and close(ang(C, A, D), 90)
f = plain("aime06", "Quadrilateral ABCD with right angles at B and between AC and CD", "$AB=18$, $BC=21$, $CD=14$.", (-3, 33, -3, 21), 330, [A, B, C, D], "ABCD"); f.seg(A, C, "key"); f.right(B, A, C, 9); f.right(C, A, D, 9); f.length(A, B, "18", -1); f.length(B, C, "21", -1); f.length(C, D, "14", -1); keep(f)

# G1.4.2
f = Fig("special", "A square cut along a diagonal, and an equilateral triangle cut along an altitude", "Half a square and half an equilateral triangle.", (-.6, 7.6, -.8, 3.4), width=430)
Q = [(0, 0), (2.4, 0), (2.4, 2.4), (0, 2.4)]; polygon(f, Q); f.poly([Q[0], Q[1], Q[2]], "ff"); f.seg(Q[0], Q[2], "key"); f.length(Q[0], Q[1], "1", -1); f.length(Q[1], Q[2], "1", -1); put(f, (.95, 1.45), "√2"); f.right(Q[1], Q[0], Q[2], 8); mark(f, Q[0], Q[1], Q[2], "45°", r=20)
A, B, C = (5.6, 1.6 * r3), (4, 0), (7.2, 0); H = (5.6, 0); polygon(f, [A, B, C]); f.poly([A, B, H], "ff"); f.seg(A, H, "key"); f.right(H, A, B, 8); f.length(B, H, "1", -1); f.length(H, C, "1", -1); f.length(A, B, "2", -1); put(f, (5.95, 1.0), "√3"); mark(f, B, A, H, "60°", r=16); f.angle(A, B, H, 1, 24); keep(f)
C, A, B = (0, 0), (0, 3), (4, 0); M = lerp(A, B, .5); N = (0, 1.5); f = plain("hmed", "Right triangle ABC with M the midpoint of the hypotenuse and N the midpoint of leg AC", "$MN\\parallel BC$, so $MN\\perp AC$.", (-.8, 4.8, -.8, 3.8), 290, [A, B, C], "ABC"); f.seg(C, M, "key"); f.seg(M, N, "aux"); f.right(C, A, B, 8); f.right(N, M, A, 7); f.point(M, "M", at=50); f.point(N, "N", at=180); f.ticks(A, M, 1); f.ticks(M, B, 1); keep(f)
A, B, C, D = (0, 0), (r3, 0), (r3, 1), (0, 1); P = (1 / r3, 0); assert close(ang(D, A, P), 30) and close(ang(D, A, B), 60)
f = plain("amc00", "Rectangle ABCD with DP and DB cutting the right angle at D into three equal angles", "$AD=1$; the three angles at $D$ are equal.", (-.35, 2.1, -.3, 1.35), 330, [A, B, C, D], "ABCD"); f.poly([B, D, P], "ff"); f.seg(D, P, "key"); f.seg(D, B, "key"); f.point(P, "P", at=-90); f.angle(D, A, P, 1, 24); f.angle(D, P, B, 1, 28); f.angle(D, B, C, 1, 24); f.length(A, D, "1", 1); keep(f)
s = (4 - r2) / 7; f = Fig("amc16", "Unit square with four shaded corner squares and a tilted shaded square in the middle; the diagonal is drawn", "The diagonal is $2s\\sqrt2+s$.", (-.1, 1.1, -.1, 1.1), width=250)
polygon(f, [(0, 0), (1, 0), (1, 1), (0, 1)]); assert close(2 * s * r2 + s, r2)
for x, y in ((0, 0), (1 - s, 0), (0, 1 - s), (1 - s, 1 - s)): q = [(x, y), (x + s, y), (x + s, y + s), (x, y + s)]; f.poly(q, "ff"); polygon(f, q)
q = [ray((.5, .5), 90 * i, s / r2) for i in range(4)]; f.poly(q, "ff"); polygon(f, q); f.seg((0, 0), (1, 1), "key"); keep(f)
s = 2 - r2; A, B, C, D = (0, 1), (1, 1), (1, 0), (0, 0); P, Q, R_, S_ = (s, 1), (1, s), (1 - s, 0), (0, 1 - s); assert all(close(dist(*w), s) for w in ((A, P), (P, Q), (Q, C), (C, R_), (R_, S_), (S_, A)))
f = plain("amc22", "Unit square with an equilateral hexagon APQCRS cutting off the corners B and D", "The six blue sides have length $s$.", (-.2, 1.2, -.2, 1.2), 250, [A, B, C, D], "ABCD"); polygon(f, [A, P, Q, C, R_, S_], "key"); f.point(P, "P", at=90); f.point(Q, "Q", at=0); f.point(R_, "R", at=-90); f.point(S_, "S", at=180); keep(f)
B, D, A = (0, 0), (2, 0), (1, r3); C = (4, 0); assert close(ang(A, B, C), 90) and close(ang(A, D, C), 30)
f = plain("bmmt22", "Triangle ABC with D on BC so that ABD is equilateral", "Triangle $ABD$ is equilateral.", (-.5, 4.5, -.5, 2.2), 330, [A, B, C], "ABC"); f.poly([A, B, D], "ff"); f.seg(A, D, "key"); f.point(D, "D", at=-90); keep(f)
f = Fig("amc05", "Two unit squares on a line one unit apart, and between them a unit square turned by 45 degrees that rests on their inner upper corners", "The dashed line joins the two corners that hold the turned square.", (-.3, 3.3, -.3, 2.4), width=360)
f.seg((-.2, 0), (3.2, 0)); polygon(f, [(0, 0), (1, 0), (1, 1), (0, 1)]); polygon(f, [(2, 0), (3, 0), (3, 1), (2, 1)]); Z = (1.5, 1 + (r2 - 1) / 2); q = [ray(Z, 90 * i, r2 / 2) for i in range(4)]; assert close(Z[1] + r2 / 2, r2 + .5) and close(abs(1 - Z[0]) + abs(1 - Z[1]), r2 / 2); f.poly(q, "ff"); polygon(f, q, "key"); f.seg((1, 1), (2, 1), "aux"); f.point(q[1], "B", at=90); keep(f)
x = 1 + r3; A, B, C = (0, 0), (x * r3, 0), (x * r3, x); D = (2, 0); assert close(ang(D, C, B), 45) and close(ang(A, B, C), 30)
f = plain("lehigh08", "Right triangle ABC with 30 degrees at A and D on AB with a 45 degree angle", "$AD=2$ and $BC=x$.", (-.6, 5.5, -.6, 3.3), 330, [A, B, C], "ABC"); f.seg(D, C, "key"); f.right(B, A, C, 8); f.point(D, "D", at=-90); f.length(A, D, "2", -1); f.length(B, C, "x", -1, True); mark(f, A, B, C, "30°", r=30); mark(f, D, B, C, "45°", r=18); keep(f)

# G1.4.3
p, q = 2.0, 4.5; A, B, D = (0, 0), (p + q, 0), (p, 0); C = (p, 3.0); assert close(ang(C, A, B), 90)
f = plain("alt", "Right triangle ABC with the altitude CD to the hypotenuse, which cuts it into p and q", "The altitude cuts triangle $ABC$ into two triangles similar to it.", (-.9, 7.4, -1.1, 3.8), 380, [A, B, C], "ABC"); f.poly([A, D, C], "ff"); f.seg(C, D, "key"); f.right(C, A, B, 8); f.right(D, B, C, 8); f.point(D, "D", at=-90); f.length(A, D, "p", -1, True); f.length(D, B, "q", -1, True); f.length(C, A, "b", -1, True); f.length(C, B, "a", 1, True); put(f, (p + .3, 1.2), "h", italic=True); mark(f, A, D, C, "", 1, 18); mark(f, C, D, B, "", 1, 22); keep(f)
D, A, B, C = (0, 0), (3, 0), (3, 4), (0, 4); E = inter(B, add(B, (4, -3)), D, A); F_ = inter(B, add(B, (4, -3)), D, C); assert close(dist(E, F_), 125 / 12) and close(ang(B, D, E), 90)
f = plain("amc09", "Rectangle ABCD inside right triangle DEF with B on the hypotenuse EF and DB perpendicular to EF", "$AB=4$, $BC=3$ and $DB\\perp EF$.", (-1, 9.4, -1, 7.1), 360, [D, E, F_], "DEF"); f.seg(A, B); f.seg(B, C); f.seg(D, B, "key"); f.right(B, D, E, 8); f.right(A, D, B, 7); f.right(C, D, B, 7); f.point(A, "A", at=-90); f.point(B, "B", at=45); f.point(C, "C", at=180); keep(f)
A, B, C = sss(21, 29, 20); assert close(ang(B, A, C), 90); H = foot(B, A, C); h = dist(B, H); assert close(h, 420 / 29)
f = plain("amc18", "Right triangle ABC with legs 20 and 21 and a segment from B sweeping across the hypotenuse; the altitude BH is marked", "A segment from $B$ to the hypotenuse; $BH$ is the altitude.", (-3, 24, -3, 23), 290, [A, B, C], "ABC"); f.seg(B, H, "key"); f.right(H, B, C, 8); f.point(H, "H", at=40); f.length(B, A, "20", 1); f.length(B, C, "21", -1)
for t in (.14, .8): f.seg(B, lerp(A, C, t), "aux")
keep(f)
B, D, M, C = (0, 0), (1, 0), (13, 0), (26, 0); A = (1, 5); assert close(ang(A, B, C), 90)
f = plain("mbmt17", "Right triangle ABC with altitude AD and median AM", "$AD=5$ and $AM=13$.", (-1.6, 27.6, -2, 7), 440, [A, B, C], "ABC"); f.seg(A, D, "key"); f.seg(A, M, "key2"); f.point(D, "D", at=-60); f.point(M, "M", at=-90); f.right(D, A, M, 7); f.right(A, B, C, 7); put(f, (6.2, 1.7), "13"); put(f, (1.7, 1.6), "5"); keep(f)
B, C, E, A, D = (0, 0), (3, 0), (4, 0), (0, 3), (3, 3); H = foot(B, A, E); assert close(dist(B, H), 2.4)
f = plain("smt21", "Square ABCD with E on line BC beyond C, the segment AE and the perpendicular from B to it", "$BE$ is unknown, $BH=\\frac{12}5$.", (-.7, 4.8, -.7, 3.7), 290, [A, B, C, D], "ABCD", C=-90); f.seg(C, E); f.seg(A, E, "key"); f.seg(B, H, "key2"); f.right(H, B, E, 8); f.point(E, "E", at=-60); f.point(H, "H", at=60); f.length(B, A, "3", 1); keep(f)

# G1.4.4
C, A, B = (4, 0), (0, 0), (4, 2.6); f = plain("trig", "Right triangle ABC with the right angle at C and its sides named from the acute angle A", "The sides as seen from $\\angle A$.", (-.8, 6.2, -.9, 3.3), 340, [A, B, C], "ABC"); f.right(C, A, B, 8); mark(f, A, C, B, r=30); f.length(A, C, "adjacent", -1); put(f, (4.95, 1.3), "opposite"); f.length(A, B, "hypotenuse", 1); keep(f)
Q, P, F_, T = (0, 0), (2, 0), (3, 0), (3, r3); assert close(ang(Q, F_, T), 30) and close(ang(P, F_, T), 60)
f = Fig("elev", "A vertical tree of height h seen at 30 degrees from Q and at 60 degrees from P, 20 meters closer", "The angles of elevation are $30^\\circ$ and $60^\\circ$.", (-.5, 3.7, -.5, 2.2), width=360); f.seg((-.3, 0), (3.4, 0)); f.seg(F_, T); f.seg(Q, T, "key"); f.seg(P, T, "key2"); f.right(F_, P, T, 8); f.point(Q, "Q", at=200); f.point(P, "P", at=-90); f.point(F_, "F", at=-60); f.point(T, "T", at=60); f.length(Q, P, "20", -1); f.length(F_, T, "h", -1, True); mark(f, Q, P, T, "30°", r=30); mark(f, P, F_, T, "60°", r=17); keep(f)
f = Fig("amc16b", "A slanted view of the ground with Alice, Bob and the point F below the airplane T; the angle AFB on the ground is a right angle", "$F$ is the point of the ground below the airplane $T$.", (-1.2, 7, -1.4, 5), width=340); A, B, F_, T = (0, -.4), (5.8, .2), (2, 1.2), (2, 4.4); f.seg(A, B); f.seg(A, F_, "aux"); f.seg(B, F_, "aux"); f.seg(F_, T, "key"); f.seg(A, T); f.seg(B, T); f.right(F_, A, B, 8); f.point(A, "A", at=200); f.point(B, "B", at=-20); f.point(F_, "F", at=-90); f.point(T, "T", at=90); f.length(A, B, "10", -1); f.length(F_, T, "h", -1, True); keep(f)
A, B = (0, 0), (12, 0); C, D = ray(A, 30, 6 * r3), ray(B, 150, 6 * r3); E = inter(A, C, B, D); M = (6, 0); assert close(ang(C, A, B), 90) and close(area([A, B, E]), 12 * r3)
f = Fig("ahsme73", "Two right triangles on the same hypotenuse AB of length 12, with angles of 30 degrees at opposite ends; the common part is shaded", "The common part is triangle $ABE$.", (-1, 13, -1.2, 6.2), width=380); f.poly([A, B, E], "ff"); polygon(f, [A, B, C]); polygon(f, [A, B, D], "key2"); f.seg(E, M, "aux"); f.right(M, B, E, 7); f.point(A, "A", at=200); f.point(B, "B", at=-20); f.point(C, "C", at=60); f.point(D, "D", at=120); f.point(E, "E", at=90); f.point(M, "M", at=-90); mark(f, A, B, C, "30°", r=34); mark(f, B, D, A, "30°", r=34); keep(f)

# G1.4.5
A, H = (0, 8), (0, 0); f = plain("in", "Triangle with sides 10, 17 and base 21 and the altitude AH inside", "Base $21$: the foot is inside.", (-8, 17, -2.4, 10), 320, [A, (-6, 0), (15, 0)], "ABC"); f.seg(A, H, "key"); f.right(H, A, (15, 0), 8); f.point(H, "H", at=-90); f.length((-6, 0), A, "10", 1); f.length(A, (15, 0), "17", 1); put(f, (.9, 3.4), "h", italic=True); keep(f)
f = plain("out", "Triangle with sides 10, 17 and base 9 and the altitude AH outside", "Base $9$: the foot is outside.", (-2.5, 17, -2.4, 10), 300, [A, (6, 0), (15, 0)], "ABC", B=-90); f.seg(A, H, "key"); f.seg(H, (6, 0), "aux"); f.right(H, A, (15, 0), 8); f.point(H, "H", at=200); f.length(A, (6, 0), "10", -1); f.length(A, (15, 0), "17", 1); put(f, (-.8, 3.8), "h", italic=True); keep(f)
A, B, C, D = (0, 3.4), (5.6, 3.4), (5.6, 0), (0, 0); P = (2.1, 2.2); X, Y = (2.1, 3.4), (2.1, 0)
f = plain("flag", "Rectangle ABCD with a point P joined to the four corners and a vertical line through P", "The vertical through $P$ cuts off right triangles with legs $x$, $y$, $u$ and $v$.", (-.8, 6.4, -.9, 4.1), 340, [A, B, C, D], "ABCD"); f.seg(X, Y, "aux")
for q, r in ((A, "key"), (C, "key"), (B, "key2"), (D, "key2")): f.seg(P, q, r)
f.length(A, X, "x", 1, True); f.length(X, B, "y", 1, True); put(f, (2.3, 2.95), "u", italic=True); put(f, (2.3, 1.0), "v", italic=True); f.point(P, "P", at=205); f.right(X, P, B, 6); f.right(Y, P, C, 6); keep(f)
Q, S_, P, R_ = (0, 0), (6, 0), (3, 3 * r3), (3, -3 * r3); T = (16, 0); M = (3, 0); assert close(dist(P, T), 14) and close(dist(M, T), 13)
f = Fig("fermat10", "Rhombus PQRS made of two equilateral triangles and the point T on line QS with PT and RT equal", "$PQ=QR=RS=SP=SQ=6$, $PT=RT=14$.", (-1.5, 17.5, -6.7, 6.7), width=380); polygon(f, [P, Q, R_, S_]); f.seg(P, T); f.seg(R_, T); f.seg(Q, T, "aux"); f.seg(Q, S_); f.seg(P, R_, "key"); f.right(M, P, T, 8); f.point(P, "P", at=90); f.point(Q, "Q", at=180); f.point(R_, "R", at=-90); f.point(S_, "S", at=-45); f.point(T, "T", at=0); f.point(M, "M", at=225); f.length(P, T, "14", 1); f.length(Q, P, "6", 1); keep(f)
S_, P, Q, R_ = (0, 0), (0, 24), (-7, 0), (18, 0); assert close(dist(P, Q), 25) and close(dist(P, R_), 30)
f = plain("fermat12", "Triangle PQR with S on QR and PS perpendicular to QR", "$QS+SR=QR$, and $\\angle PSQ=90^\\circ$.", (-10, 21, -3.5, 27.5), 270, [P, Q, R_], "PQR"); f.seg(P, S_, "key"); f.right(S_, P, R_, 8); f.point(S_, "S", at=-90); f.length(Q, P, "25", 1); f.length(Q, S_, "7", -1); f.length(S_, R_, "18", -1); put(f, (2.4, 9), "24"); keep(f)
H, C, A, B = (0, 0), (0, 12), (5, 0), (3, 0); M = (4, 0); assert close(dist(C, A), 13) and close(dist(C, M), 4 * math.sqrt(10))
f = Fig("lehigh13", "Triangle ABC with the altitude from C falling outside at H; M is the midpoint of AB", "$H$ is the foot of the altitude from $C$.", (-1.6, 7, -1.6, 13.4), width=230); f.seg(H, B, "aux"); f.seg(B, A); f.seg(C, A); f.seg(C, B); f.seg(C, M, "key2"); f.seg(C, H, "key"); f.right(H, C, A, 8); f.point(H, "H", at=200); f.point(B, "B", at=-120); f.point(M, "M", at=-90); f.point(A, "A", at=-30); f.point(C, "C", at=90); f.length(C, A, "13", 1); f.length(H, C, "12", 1); keep(f)
P = (0, 0); A, B, C, D = (-2.4, 0), (0, 2.6), (4, 0), (0, -1.7); f = plain("perpd", "Quadrilateral ABCD with perpendicular diagonals crossing at P", "$AC\\perp BD$.", (-3.1, 4.7, -2.4, 3.3), 300, [A, B, C, D], "ABCD"); f.seg(A, C, "key"); f.seg(B, D, "key2"); f.right(P, B, C, 8); f.point(P, "P", at=225); keep(f)

# Review and Challenge
A, B, C, D = (0, 0), (8, 0), (8, 6), (0, 6); M = (4, 3); E = (25 / 4, 0); assert close(ang(M, A, E), 90) and close(area([A, M, E]), 75 / 8)
f = plain("amc09m", "Rectangle ABCD with diagonal AC, its midpoint M and E on AB with ME perpendicular to AC", "$AB=8$, $BC=6$, $ME\\perp AC$.", (-1, 9, -1, 7), 310, [A, B, C, D], "ABCD"); f.poly([A, M, E], "ff"); f.seg(A, C); f.seg(M, E, "key"); f.right(M, A, E, 8); f.point(M, "M", at=130); f.point(E, "E", at=-90); keep(f)
f = Fig("bead", "The string hangs straight down 13 inches, and later forms two equal slanted parts of 13 inches with the bead 5 inches below the hands", "The bead before and after.", (-14, 14, -15, 2.4), width=330); L_, R_, M, N, K = (-12, 0), (12, 0), (0, 0), (0, -5), (0, -13); assert close(dist(L_, N), 13); f.seg(L_, N, "key"); f.seg(R_, N, "key"); f.seg(L_, R_, "aux"); f.seg(M, K, "aux"); f.point(L_, "", at=90); f.point(R_, "", at=90); f.point(N, "", at=-90); f.point(K, "", at=-90); f.length(L_, N, "13", -1); put(f, (1.2, -2.6), "5"); put(f, (1.2, -9), "8"); f.right(M, N, R_, 8); keep(f)
C, A, B = (0, 0), (4, 0), (0, 8); D = lerp(A, B, .4); E = (0, 5); assert close(dist(C, D), 4) and close(dist(D, E), 3) and close(dist(E, B), 3) and close(ang(D, C, E), 90)
f = plain("amc19", "Right triangle ABC with D on the hypotenuse and E on BC, CD equal to AC and DE equal to EB", "$AC=CD$ and $DE=EB$.", (-1.2, 5.2, -1.2, 9), 230, [A, B, C], "ABC"); f.seg(C, D, "key"); f.seg(D, E, "key2"); f.right(C, A, B, 8); f.point(D, "D", at=30); f.point(E, "E", at=180); f.ticks(A, C, 1); f.ticks(C, D, 1); f.ticks(D, E, 2); f.ticks(E, B, 2); mark(f, A, C, D, "", 1, 20); mark(f, D, C, A, "", 1, 20); mark(f, B, E, D, "", 2, 22); mark(f, D, B, E, "", 2, 16); keep(f)
C, A, B = (0, 0), (1, 0), (0, r3); 
# angle BAE = angle ACD = x; angle ACB = 90, angle A = 60, AE makes 60 - x with AC
x = 30.0; E = inter(A, ray(A, 180 - (60 - x)), C, B); D = inter(C, ray(C, x), A, B); F_ = inter(A, E, C, D); assert close(ang(A, B, E), ang(C, A, D)) and close(ang(F_, C, E), 60) and close(dist(F_, E), dist(C, E))
f = plain("amc10", "Triangle ABC with AE and CD crossing at F so that triangle CFE is equilateral", "The marked angles at $A$ and $C$ are equal.", (-.3, 1.3, -.25, 2.0), 250, [A, B, C], "ABC"); f.poly([C, F_, E], "ff"); f.seg(A, E, "key"); f.seg(C, D, "key"); f.point(D, "D", at=30); f.point(E, "E", at=180); f.point(F_, "F", at=80); mark(f, A, B, E, "", 1, 30); mark(f, C, A, D, "", 1, 26); keep(f)
C, H, M, B, A = (0, r3), (0, 0), (1, 0), (3, 0), (-1, 0); assert close(ang(C, A, B), 90) and close(ang(C, H, M), 30) and close(ang(C, A, H), 30) and close(dist(A, M), dist(M, B))
f = plain("ahsme73b", "Right triangle ABC with altitude CH and median CM cutting the right angle into three equal parts", "$CH$ and $CM$ trisect the right angle.", (-1.5, 3.5, -.5, 2.2), 330, [A, B, C], "ABC"); f.poly([C, H, M], "ff"); f.seg(C, H, "key"); f.seg(C, M, "key2"); f.right(H, C, A, 8); f.point(H, "H", at=-90); f.point(M, "M", at=-90)
for u, v in ((A, H), (H, M), (M, B)): f.angle(C, u, v, 1, 26)
keep(f)
P, Q, R_ = (0, 0), (2, 0), (0, 2 * r3); M = (1, 0); L_ = foot(P, Q, R_); F_ = inter(P, L_, R_, M); K = foot(M, Q, R_); assert close(dist(P, F_), 4 * r3 / 7) and close(dist(R_, L_), 3) and close(dist(K, L_), .5)
f = plain("pascal08", "Right triangle PQR with altitude PL, median RM and the parallel to PL through M", "$MK$ is drawn parallel to $PL$.", (-.6, 2.7, -.6, 4), 250, [P, Q, R_], "PQR"); f.seg(P, L_, "key"); f.seg(R_, M, "key2"); f.seg(M, K, "aux"); f.right(L_, P, R_, 7); f.right(K, M, R_, 6); f.point(L_, "L", at=30); f.point(M, "M", at=-90); f.point(F_, "F", at=115); f.point(K, "K", at=30); keep(f)
A, B, C, D = (0, 0), (16, 0), (16, 24), (0, 24); E = (16, 12); F_ = (7, 24); G = foot(E, A, F_); assert close(ang(E, A, F_), 90) and close(dist(E, G), 12) and close(dist(G, F_), 9) and close(area([A, E, F_]), 150)
f = plain("chmmc25", "Rectangle ABCD with E on BC and F on CD, the right triangle AEF and the perpendicular EG to AF", "$EG\\perp AF$.", (-2.5, 18.5, -2.5, 26.5), 240, [A, B, C, D], "ABCD"); f.poly([A, E, F_], "ff"); polygon(f, [A, E, F_], "key"); f.seg(E, G, "aux"); f.right(E, A, F_, 8); f.right(G, E, F_, 7); f.point(E, "E", at=0); f.point(F_, "F", at=90); f.point(G, "G", at=150); f.length(F_, C, "9", 1); f.length(D, F_, "7", 1); keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"A": O, "B": (3.0, 0.0), "C": (3.0, 7.0), "D": (0.0, 7.0)}
keep(draw("c-open", "The 3 by 7 doorway with its diagonal", "The diagonal is $\\sqrt{58}\\approx7.62$ feet.", Z, given="ABCDA", key="AC", right="B:AC", lens="AB=3; BC=7; AC=√58", hide="A B C D"))
T = tri(8, 5, 6); Z = dict(T)
keep(draw("c-type", "The triangle with sides 5, 6 and 8", "The angle opposite the side $8$ is just over $90^\\circ$.", Z, given="ABCA", ang="A:BC", lens="BC=8; CA=5; AB=6", names={k: "" for k in "ABC"}))
Z = {"A": O, "B": (5.0, 0.0), "C": (0.0, 5.25)}
keep(draw("p-lehigh03", "The right triangle with base 5, third side y and hypotenuse y + 2", "The hypotenuse is $2$ longer than the third side $y$.", Z, given="ABCA", right="A:BC", lens="AB=5; CA=y; BC=y + 2", names={k: "" for k in "ABC"}))
Z = {"O": O, "A": (0.0, 24.0), "B": (7.0, 0.0), "C": (0.0, 20.0), "D": (15.0, 0.0), "a": (0.0, 27.0), "b": (19.0, 0.0)}
keep(draw("p-ladder", "The ladder before and after its top slips 4 feet", "The ladder before (blue) and after (orange).", Z, given="aOb", key="AB", key2="CD", right="O:AB", lens="AB=25; CD=25; OB=7; CA=4", names={k: "" for k in Z}, hide="a b O"))
Z = {"A": (-3.0, 0.0), "B": (3.0, 0.0), "C": mul(deg(40), 3), "D": mul(deg(-110), 3)}
keep(draw("p-ahsme52", "Right triangles ABC and ABD on the two sides of their common hypotenuse AB", "Both right triangles have the hypotenuse $AB$.", Z, given="AB", key="ACB", key2="ADB", right="C:AB D:AB", lens="BC=1; AC=b; AD=2"))
Z = {"A": O, "B": (2 * s, 0.0), "C": (0.0, 6.0)}
keep(draw("c-special", "The 30-60-90 triangle with longer leg 6", "The leg opposite $60^\\circ$ is $6$, and the hypotenuse is twice the shorter leg.", Z, given="ABCA", right="A:BC", ang="B:AC=60° C:AB=30°", lens="CA=6; AB=2√3", names={k: "" for k in "ABC"}))
Z = {"A": O, "B": (4.0, 0.0), "C": (2.0, 2 * s)}
keep(draw("p-ahsme60", "The equilateral triangle with side 4", "The triangle is equilateral.", Z, given="ABCA", ang="A:BC=60° B:CA=60°", lens="AB=4", names={k: "" for k in "ABC"}))
q = math.sqrt(4 / s); Z = {"A": O, "B": (4 / s, 0.0), "C": (2 / s, 2.0), "H": (2 / s, 0.0), **{k: p for k, p in zip("pqrt", [(3.6, 0.0), (3.6 + q, 0.0), (3.6 + q, q), (3.6, q)])}}; assert near(polyarea([Z[k] for k in "ABC"]), q * q)
Z = {k: v for k, v in Z.items()}
keep(draw("p-umd01", "An equilateral triangle of height h and a square of side s with equal areas", "The triangle and the square have the same area.", Z, given="ABCA pqrtp", key="CH", right="H:AC", fill="ABC pqrt", lens="CH=h; pq=s", names={k: "" for k in Z}, hide="p q r t"))
Z = {"B": O, "C": (2.0, 0.0), "A": (0.0, 2 * s)}; Z["D"] = mid(Z["A"], Z["C"])
keep(draw("p-hmmt14", "The right triangle ABC with D the midpoint of AC and BD = BC", "Triangle $BCD$ is equilateral.", Z, given="ABCA", key="BD", right="B:AC", ticks="AD DC BD BC"))
Z = {"A": O, "B": (3.0, 0.0), "C": (0.0, 3.0)}
keep(draw("p-ahsme53", "The isosceles right triangle with legs x", "The hypotenuse is $x\\sqrt2$.", Z, given="ABCA", right="A:BC", ticks="AB AC", lens="AB=x; CA=x; BC=x√2", names={k: "" for k in "ABC"}))
Z = {"A": (-5.0, 0.0), "B": (5.0, 0.0), "M": O, "C": mul(deg(55), 5)}; Z["H"] = (Z["C"][0], 0.0)
keep(draw("c-area", "The half circle on the hypotenuse 10 with a right triangle and its altitude", "The right angle is on the circle with diameter $10$, so the altitude is at most $5$.", Z, given="ABCA", key="MC", key2="CH", curves=[(arcp(O, 5, 0, 180), "aux")], right="C:AB H:AC", lens="AM=5; MC=5", at={"M": -90, "H": -90}))
def alt(b, a):
    c = math.hypot(a, b); C = (0.0, 0.0); return {"C": C, "A": (b, 0.0), "B": (0.0, a), "H": foot(C, (b, 0.0), (0.0, a))}
Z = alt(6.0, 2 * s); assert near(norm(Z["H"]), 3)
keep(draw("p-amc14", "The right triangle with legs 6 and 2 root 3 and the altitude CH to its hypotenuse", "The third altitude is $CH$.", Z, given="ABCA", key="CH", right="C:AB H:AC", lens="CA=6; AB=4√3"))
Z = alt(4.0, 2.0); assert near(dist(Z["B"], Z["H"]) * 4, dist(Z["A"], Z["H"]))
keep(draw("p-ahsme54", "The right triangle with legs 1 and 2 and the altitude CH", "$BH:HA=1:4$ when the legs are $1$ and $2$.", Z, given="ABCA", key="CH", right="C:AB H:AC", lens="CA=2; CB=1"))
Z = {"A": O, "H": (5.0, 0.0), "B": (6.6, 0.0)}; Z["C"] = (5.0, math.sqrt(8))
keep(draw("p-umd03", "The right triangle ABC with its altitude CH and the pieces 2003 and 25 of the hypotenuse", "Not to scale. $CH$ is the geometric mean of the two pieces.", Z, given="ABCA", key="CH", right="C:AB H:AC", lens="AH=2003; HB=25", at={"H": -120}))
Z = alt(5.0, 12.0); assert near(norm(Z["H"]), 60 / 13)
keep(draw("p-amc15", "The triangle of the line 12x + 5y = 60 with the axes and its altitude to the line", "Two altitudes are the legs, and the third is $OH$.", {"O": O, "A": Z["A"], "B": Z["B"], "H": Z["H"]}, given="AB", key="OH", key2="OA OB", axes=(-1, 7, -1, 13.5), right="H:OA", lens="OA=5; OB=12", at={"O": 225, "A": -60, "B": 160}))
Z = alt(4.0, 3.0)
keep(draw("p-ahsme56", "A right triangle with legs a and b, hypotenuse c and altitude x", "The area is $\\frac12ab$ and also $\\frac12cx$.", Z, given="ABCA", key="CH", right="C:AB H:AC", lens="CA=b; CB=a; AB=c; CH=x", names={k: "" for k in "ABCH"}))
Z = {"P": O, "Q": (1.0, 0.0), "R": (1.0, 1 / s), "T": (1.0, s)}
keep(draw("c-tan", "Two right triangles on the base 1 with angles 30 and 60 degrees", "On the base $1$ the heights are the tangents.", Z, given="PQ", key="PRQ", key2="PT RT", ang="P:QR=30°", right="Q:PT", lens="PQ=1", names={k: "" for k in Z}, rad=60))
Z = {"C": O, "A": (16.0, 0.0), "B": (0.0, 12.0)}
keep(draw("p-sin", "The right triangle ABC with AB = 20 and BC = 12", "$\\sin A=\\frac{BC}{AB}=\\frac35$.", Z, given="ABCA", key="BC", right="C:AB", ang="A:BC", lens="AB=20; BC=12; CA=16"))
Z = {"C": O, "A": (12.0, 0.0), "B": (0.0, 5.0)}
keep(draw("p-sin2", "The right triangle with legs 5 and 12 and hypotenuse 13", "$\\tan A=\\frac5{12}$.", Z, given="ABCA", right="C:AB", ang="A:BC", lens="AB=13; BC=5; CA=12"))
Z = {"C": O, "A": (5.0, 0.0), "B": (0.0, 3.2)}
keep(draw("p-ident", "The right triangle with the angle A, opposite leg a, adjacent leg b and hypotenuse c", "Opposite leg $a$, adjacent leg $b$, hypotenuse $c$.", Z, given="ABCA", right="C:AB", ang="A:BC", lens="AB=c; BC=a; CA=b", names={"B": "", "C": ""}))
T = tri(10, 12, 7); Z = dict(T); Z["H"] = (T["A"][0], 0.0); assert near(Z["H"][0], .25)
keep(draw("c-foot", "Triangle ABC with the foot H of its altitude very close to B", "The foot $H$ is $\\frac14$ from $B$.", Z, given="ABCA", key="AH", right="H:AC", lens="AB=7; BC=10; CA=12", at={"B": 210, "H": -50}))
Z = {"A": (0.0, 12.0), "H": O, "C": (9.0, 0.0), "B": (-5.0, 0.0), "B′": (5.0, 0.0)}
keep(draw("p-amc12-09", "The altitude AH = 12 with C on one side and the two positions of B", "$B$ and $B'$ are the two places at distance $13$ from $A$.", Z, given="BC AC", key="AB A-B′", aux="AH", right="H:AC", lens="AH=12; AB=13; AC=15; BH=5", at={"H": -90, "B′": -90}))
Z = {"A": (-3.0, 0.0), "B": (3.0, 0.0), "C": (0.0, 3.0), "H": O, "P": (1.6, 0.0)}
keep(draw("p-ahsme69", "The isosceles right triangle ABC with the midpoint H of AB and a point P on AB", "$CP^2=CH^2+HP^2$.", Z, given="ABCA", key="CP", aux="CH", right="H:AC C:AB", lens="AH=m; HP=d; CH=m", at={"H": -90, "P": -90}))
Z = {"M": O, "A": (-3.0, 0.0), "B": (3.0, 0.0), "C": mul(deg(65), 3)}
keep(draw("r-proof", "Triangle ABC with the median CM equal to MA and MB", "Two isosceles triangles, with base angles $\\alpha$ and $\\beta$.", Z, given="ABCA", key="CM", ticks="AM MB CM", ang="A:MC=α C:AM", ang2="B:MC=β C:MB", at={"M": -90}, rad=34))
c = (3 - s) / 4; h = math.hypot(1, c); assert near(c + h, (1 + s) / 2)
Z = {"A": O, "B": (1.0, 0.0), "C": (0.0, c), "D": (1.35, 0.0), "E": (1.35 + s / 2, 0.0), "F": (1.35, .5)}
keep(draw("r-lehigh16", "The first triangle with longer leg 1 beside the 30-60-90 triangle with hypotenuse 1", "Equal perimeters. The tangent of the marked angle is $x$.", Z, given="ABCA DEFD", right="A:BC D:EF", ang="B:AC", lens="AB=1; CA=x; EF=1; FD=½", names={k: "" for k in Z}, rad=40))
p = 1.0; q = math.sqrt(4 / 3); pp = (2 * 1 / q); p1 = 1.0
q_ = 2 / math.sqrt(s); p_ = q_ * s / 2; assert near(p_ * q_ / 2, 1)
Z = {"A": O, "B": (q_, 0.0), "C": (0.0, p_), "D": (q_ + 1.1, 0.0), "E": (q_ + 1.1 + q_ / 2, 0.0), "F": (q_ + 1.1, p_)}; assert near(dist(Z["E"], Z["F"]), q_)
keep(draw("ch-amc19a", "Two right triangles sharing the lengths p and q, once as legs and once as leg and hypotenuse", "In one triangle $p$ and $q$ are the legs. In the other $q$ is the hypotenuse.", Z, given="ABCA DEFD", right="A:BC D:EF", lens="AB=q; CA=p; FD=p; EF=q", names={k: "" for k in Z}))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
be = math.degrees(math.acos(8 / 15)); Z = {"B": O, "C": (15.0, 0.0), "P": (0.0, 8.0), "Q": mul(deg(be), 8), "A": mul(deg((90 + be) / 2), 8)}; assert near(dist(Z["P"], Z["C"]), 17) and near(dist(Z["Q"], Z["C"]) ** 2, 161) and near(angle_at(Z["Q"], Z["B"], Z["C"]), 90); del Z["A"]
keep(draw("p-acute", "Segment BC of length 15 with the circle of radius 8 about B and the two right triangles on it", "The side $8$ turns about $B$. The triangle is acute only while the end of that side is between $P$ and $Q$.", Z, given="BC", key="BPC", key2="BQC", curves=[(arcp(O, 8, 20, 120), "aux"), (arcp(O, 8, be, 90), "given")], right="B:CP Q:BC", lens="BC!=15; PB!=8", at={"P": 120, "Q": 45}))
Z = {"C": O, "A": (36.0, 0.0), "B": (0.0, 15.0)}; assert near(dist(Z["A"], Z["B"]), 39)
keep(draw("p-lehigh10", "The right triangle with legs 15 and 36 and hypotenuse 39", "The triangle $5,12,13$, three times as large.", Z, given="ABCA", right="C:AB", lens="BC!=15; CA!=36; AB!=39", hide="A B C"))
Z = {"C": O, "A": (s, 0.0), "B": (0.0, 1.0)}; assert near(angle_at(Z["A"], Z["B"], Z["C"]), 30)
keep(draw("p-utah19", "The right triangle with angles 30, 60 and 90 degrees and sides 1 and 2", "The angles are $30^\\circ$ apart.", Z, given="ABCA", right="C:AB", ang="A:BC=30° B:CA=60°", lens="BC!=1; AB!=2", hide="A B C", width=430))
Z = {"C": O, "A": (4.0, 0.0), "B": (0.0, 3.0)}
keep(draw("p-ahsme59", "The right triangle with sides 3d, 4d and 5d", "The sides grow by $d$ each time.", Z, given="ABCA", right="C:AB", lens="BC!=3d; CA!=4d; AB!=5d", hide="A B C"))
Z = {"C": O, "A": (1.0, 0.0), "B": (0.0, 1.0)}
keep(draw("r-ahsme59", "An isosceles right triangle with acute angles of 45 degrees", "Equal legs make equal acute angles.", Z, given="ABCA", right="C:AB", ang="A:BC=45° B:CA=45°", ticks="CA CB", hide="A B C"))
c_ = 90 / 7; S_, P_ = 30 - c_, 5 * c_; a_ = (S_ + math.sqrt(S_ * S_ - 4 * P_)) / 2; Z = tri(c_, a_, S_ - a_); Z = {"C": Z["A"], "A": Z["B"], "B": Z["C"]}; Z["D"] = foot(Z["C"], Z["A"], Z["B"]); assert near(dist(Z["C"], Z["D"]), 5) and near(angle_at(Z["C"], Z["A"], Z["B"]), 90)
keep(draw("r-lehigh11", "The right triangle ABC with the altitude 5 to its hypotenuse", "Twice the area is $ab$ and also $5c$.", Z, given="ABCA", key="CD", right="C:AB D:CB", lens="CD=5; BC=a; CA=b; AB=c"))
# ---- end of the figure pass ----
done()
