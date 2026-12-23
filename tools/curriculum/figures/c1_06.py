"""Figures of C1.6: bars, a histogram, spread, random points on lengths and areas, and pairs of random numbers in a square."""
import math
from geometry1 import *
keep, done = book("C1.6", "combinatorics-1")
def box(f, x0, y0, x1, y1, role="given"): polygon(f, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], role)
def arc(f, c, r, a, b, role="given", n=40):
    P = [ray(c, a + (b - a) * i / n, r) for i in range(n + 1)]
    for p, q in zip(P, P[1:]): f.seg(p, q, role)
    return P

f = Fig("books", "A bar graph. Zero books: 2 students, one book: 5 students, two books: 6 students, three books: 4 students, four books: 2 students, five books: 1 student.",
        "Books read last month by $20$ students.", (-1.1, 6.3, -1.4, 6.9), width=330)
for i, h in enumerate((2, 5, 6, 4, 2, 1)):
    f.poly([(i + .15, 0), (i + .85, 0), (i + .85, h), (i + .15, h)], "ff"); box(f, i + .15, 0, i + .85, h); put(f, (i + .5, -.45), str(i), 16); put(f, (i + .5, h + .4), str(h), 16)
f.seg((0, 0), (6, 0), "given"); put(f, (3, -1.1), "number of books", 15)
keep(f)

f = Fig("hist", "A histogram over the times from 0 to 35 minutes. From 0 to 5 the height is 6, from 5 to 10 the height is 8, from 10 to 20 the height is 7, from 20 to 35 the height is 2.",
        "Height: number of students for each $5$ minutes of the width.", (-.8, 7.4, -1.6, 9), width=360)
for a, b, h in ((0, 1, 6), (1, 2, 8), (2, 4, 7), (4, 7, 2)):
    f.poly([(a, 0), (b, 0), (b, h), (a, h)], "ff"); box(f, a, 0, b, h); put(f, ((a + b) / 2, h + .5), str(h), 16)
for x, t in ((0, "0"), (1, "5"), (2, "10"), (4, "20"), (7, "35")): put(f, (x, -.6), t, 15)
put(f, (3.5, -1.3), "minutes", 15)
keep(f)

f = Fig("dist", "Two number lines from 2 to 10. On the upper one there is one dot at 2, three dots at 6 and one dot at 10. On the lower one there are two dots at 2, one dot at 6 and two dots at 10. The mean 6 is marked with a dashed line.",
        "The same mean, median and range, but a different spread.", (1, 11, -1, 5.4), width=360)
for y, L in ((3, {2: 1, 6: 3, 10: 1}), (0, {2: 2, 6: 1, 10: 2})):
    f.seg((1.5, y), (10.5, y), "given")
    for x in range(2, 11): f.seg((x, y), (x, y - .15), "given")
    for x, k in L.items():
        put(f, (x + (.3 if x == 6 else 0), y - .55), str(x), 15)
        for i in range(k): f.dot((x, y + .4 + .55 * i))
f.seg((6, -.05), (6, 5.2), "aux")
keep(f)

f = Fig("light", "A line of 63 seconds. Green from 0 to 30, yellow from 30 to 33, red from 33 to 63. Three intervals of length 3 are marked with boxes: from 27 to 30, from 30 to 33 and from 60 to 63.",
        "Boxes: the moments to start that lead to a change of color.", (-2, 65, -7, 8), width=440)
f.seg((0, 0), (63, 0), "given")
for x in (0, 30, 33, 63): f.seg((x, -1.5), (x, 1.5), "given")
for a in (27, 30, 60): f.poly([(a, -.9), (a + 3, -.9), (a + 3, .9), (a, .9)], "ff"); polygon(f, [(a, -.9), (a + 3, -.9), (a + 3, .9), (a, .9)], "key")
for x, t in ((0, "0"), (29, "30"), (34.4, "33"), (63, "63")): put(f, (x, -4), t, 15)
for x, t in ((14, "green"), (31.5, "yellow"), (47, "red")): put(f, (x, 4.5), t, 15)
keep(f)

f = Fig("bisect", "The rectangle from (0,0) to (2,1). The dashed segment from the origin to (3,1) and its perpendicular bisector, which crosses the lower side at five thirds and the upper side at four thirds. The part on the left is shaded.",
        "The points on the left are closer to the origin.", (-.35, 3.45, -.35, 1.4), width=400)
f.poly([(0, 0), (5 / 3, 0), (4 / 3, 1), (0, 1)], "ff"); box(f, 0, 0, 2, 1)
f.seg((0, 0), (3, 1), "aux"); f.seg((1.75, -.25), (1.25, 1.25), "key")
f.dot((0, 0)); f.dot((3, 1)); put(f, (-.08, -.2), "(0,0)", 15); put(f, (3.05, 1.2), "(3,1)", 15); put(f, (1.52, -.17), "5/3", 14); put(f, (1.13, 1.17), "4/3", 14)
keep(f)

A, B, C = (0, 0), (2, 0), (1, math.sqrt(3)); G = (1, math.sqrt(3) / 3); mid = lambda p, q: ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
f = Fig("third", "An equilateral triangle A B C with its center. Three segments go from the center to the midpoints of the sides... The region next to C, between the midpoints of A C and B C and the center, is shaded.".replace("Three segments go from the center to the midpoints of the sides... ", "Segments join the center to the midpoints of A C, B C and A B. "),
        "The good points are the ones in the region next to $C$.", (-.3, 2.3, -.3, 2), width=280)
f.poly([C, mid(A, C), G, mid(B, C)], "ff"); polygon(f, [A, B, C], "given")
for p, q in ((A, B), (B, C), (C, A)): f.seg(G, mid(p, q), "key")
put(f, (-.14, -.1), "A", 16); put(f, (2.14, -.1), "B", 16); put(f, (1, 1.88), "C", 16)
keep(f)

f = Fig("lattice", "A unit square with four quarter circles of radius d around its corners.", "One unit square between four lattice points.", (-.2, 1.2, -.2, 1.2), width=230)
for c, a in (((0, 0), 0), ((1, 0), 90), ((1, 1), 180), ((0, 1), 270)):
    P = arc(f, c, .4, a, a + 90, "key"); f.poly([c] + P, "ff")
box(f, 0, 0, 1, 1); [f.dot(p) for p in ((0, 0), (1, 0), (1, 1), (0, 1))]; put(f, (.2, -.1), "d", 16)
keep(f)

f = Fig("semi", "A square A B C D with a half circle over the side A B inside the square. A point P inside the half circle is joined to A and B.",
        "Inside the half circle the angle at $P$ is obtuse.", (-.2, 1.2, -.2, 1.2), width=250)
P = arc(f, (.5, 0), .5, 0, 180, "key"); f.poly(P, "ff"); box(f, 0, 0, 1, 1)
f.seg((0, 0), (.62, .33), "aux"); f.seg((1, 0), (.62, .33), "aux"); f.dot((.62, .33)); put(f, (.64, .42), "P", 15)
for p, t in (((-.08, -.08), "A"), ((1.08, -.08), "B"), ((1.08, 1.08), "C"), ((-.08, 1.08), "D")): put(f, p, t, 16)
keep(f)

f = Fig("hex", "A regular hexagon with side 2. Around each corner there is a sector with radius 1 and angle 120 degrees. Neighboring sectors touch at the midpoints of the sides.",
        "Six sectors with the radius $1$.", (-2.3, 2.3, -2, 2), width=270)
H = [ray((0, 0), 60 * i, 2) for i in range(6)]
for i, c in enumerate(H):
    P = arc(f, c, 1, 60 * i + 120, 60 * i + 240, "key"); f.poly([c] + P, "ff")
polygon(f, H, "given")
keep(f)

A, B, C, D, E, F_, G = (0, 0), (0, 60), (20, 60), (20, 20), (40, 20), (40, 0), (0, 40)
f = Fig("ell", "The hexagon A B C D E F, shaped like the letter L. An arc around D goes from G on A B, 40 above A, up to the side C D. Dashed segments from D divide the shaded part into two squares, a right triangle and a sector.",
        "The shaded part is less than $20\\sqrt2$ away from $D$.", (-7, 48, -7, 67), width=270)
r = 20 * math.sqrt(2); P = arc(f, D, r, 90, 135, "key"); f.poly([(20, 0), F_, E, D] + P + [A], "ff")
polygon(f, [A, B, C, D, E, F_], "given")
for p, q in ((D, (0, 20)), (D, (20, 0)), (D, G)): f.seg(p, q, "aux")
for p, t in (((-3, -3), "A"), ((-3, 63), "B"), ((23, 63), "C"), ((24, 24), "D"), ((43, 23), "E"), ((43, -3), "F"), ((-4, 40), "G")): put(f, p, t, 16)
keep(f)

f = Fig("slices", "A square with side 60. The horizontal axis is Mia's time x and the vertical axis Ben's time y. The band between the lines y = x + 15 and y = x - 15 is shaded. Three vertical segments show the possible times for Ben for x = 0, x = 30 and x = 60.",
        "The band $|x-y|\\le15$. Bold: Ben's good times for three times of Mia.", (-12, 70, -12, 68), width=330)
f.poly([(0, 0), (15, 0), (60, 45), (60, 60), (45, 60), (0, 15)], "ff"); box(f, 0, 0, 60, 60)
f.seg((0, 15), (45, 60), "given"); f.seg((15, 0), (60, 45), "given")
for x, a, b in ((0, 0, 15), (30, 15, 45), (60, 45, 60)): f.seg((x, a), (x, b), "key"); f.dot((x, a)); f.dot((x, b))
for v in (15, 45, 60): put(f, (-5, v), str(v), 14)
for v in (15, 30, 60): put(f, (v, -5), str(v), 14)
put(f, (-4, -4), "0", 14); put(f, (45, -5), "x", 17); put(f, (-5, 30), "y", 17)
keep(f)

f = Fig("round", "The unit square divided into four small squares. Shaded are the lower left triangle under a + b = 1/2, the whole upper left and lower right small squares, and the upper right triangle above a + b = 3/2.",
        "The pairs $(a,b)$ with $A+B=C$.", (-.2, 1.2, -.2, 1.15), width=270)
for Q in ([(0, 0), (.5, 0), (0, .5)], [(.5, 0), (1, 0), (1, .5), (.5, .5)], [(0, .5), (.5, .5), (.5, 1), (0, 1)], [(1, .5), (1, 1), (.5, 1)]): f.poly(Q, "ff")
box(f, 0, 0, 1, 1); f.seg((.5, 0), (.5, 1), "given"); f.seg((0, .5), (1, .5), "given"); f.seg((.5, 0), (0, .5), "key"); f.seg((1, .5), (.5, 1), "key")
for p, t in (((.5, -.1), "1/2"), ((1, -.1), "1"), ((-.1, .5), "1/2"), ((-.1, 1), "1"), ((.75, -.1), "a"), ((-.1, .75), "b")): put(f, p, t, 15)
keep(f)

f = Fig("kite", "The unit square with its diagonal from (0,0) to (1,1). Below the diagonal the triangle with the vertices (0,0), (2/3,1/3) and (1,1) is shaded, and above it the mirrored triangle with the vertex (1/3,2/3). A small circle around a point in the lower triangle lies in the square.",
        "The good centers. The dashed circle belongs to one of them.", (-.2, 1.35, -.2, 1.2), width=300)
f.poly([(0, 0), (2 / 3, 1 / 3), (1, 1), (1 / 3, 2 / 3)], "ff"); box(f, 0, 0, 1, 1); polygon(f, [(0, 0), (2 / 3, 1 / 3), (1, 1), (1 / 3, 2 / 3)], "key"); f.seg((0, 0), (1, 1), "given")
f.circle((.5, .35), .15, "aux"); f.dot((.5, .35)); put(f, (.8, .24), "(2/3,1/3)", 14); put(f, (-.08, -.09), "0", 15); put(f, (1.08, 1.08), "(1,1)", 14)
keep(f)

th = 70; O = (0, 0); A = (1, 0); B = (1 + math.cos(math.radians(th)), math.sin(math.radians(th))); A2 = (B[0] - A[0], B[1])
f = Fig("frog", "The points O, A and B of two jumps with length 1. The circle with radius 1 around B passes through A and through a second point A prime, which has the distance 1 from O. The arc of this circle between A and A prime is bold. It lies inside the dashed circle with radius 1 around O.",
        "Bold: the good places after the third jump.", (-1.2, 2.5, -1.15, 2.05), width=320)
f.circle(O, 1, "aux"); f.circle(B, 1, "given"); arc(f, B, 1, 180, 180 + th, "key")
f.seg(O, A, "given"); f.seg(A, B, "given"); f.seg(B, A2, "aux"); f.seg(O, A2, "aux"); f.seg(O, B, "aux")
for p, t, d in ((O, "O", (-.13, -.1)), (A, "A", (.13, -.12)), (B, "B", (.13, .1)), (A2, "A'", (-.12, .13))): f.dot(p); put(f, (p[0] + d[0], p[1] + d[1]), t, 16)
keep(f)

f = Fig("coin", "The square with side 8 and inside it a dashed square with side 7. At each corner of the dashed square a triangle is shaded, and around the diamond in the middle a wider region with rounded corners is shaded.",
        "The center of the coin lies in the dashed square. Shaded: it touches black.", (-.4, 8.4, -.4, 8.4), width=320)
k = 1 + math.sqrt(.5)
for sx, sy in ((0, 0), (1, 0), (1, 1), (0, 1)):
    g = lambda x, y: ((8 - x if sx else x), (8 - y if sy else y))
    f.poly([g(.5, .5), g(.5 + k, .5), g(.5, .5 + k)], "ff"); f.seg(g(.5 + k, .5), g(.5, .5 + k), "key"); f.seg(g(2, 0), g(0, 2), "given")
P = []
for i in range(4): P += [ray(ray((4, 4), 90 * i, 2), 90 * i - 45 + 90 * j / 12, .5) for j in range(13)]
f.poly(P, "ff"); polygon(f, P, "key"); polygon(f, [ray((4, 4), 90 * i, 2) for i in range(4)], "given")
box(f, 0, 0, 8, 8); box(f, .5, .5, 7.5, 7.5, "aux")
keep(f)
done()
