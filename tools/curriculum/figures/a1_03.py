#!/usr/bin/env python3
"""Figures for algebra-1/A1.3 (Proportionality, Rates and Quantitative Models): variation, work, gaps, levers, percent and journeys; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_03.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.3", "algebra-1")
def box(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
def axes(f, x, y, tx, ty, ox=0, oy=0, up=1): f.arrow((ox, oy), (x, oy), "given", 7); f.arrow((ox, oy), (ox, y), "given", 7); put(f, (x - up * .1, oy + (.6 if up else -.75)), tx); put(f, (ox, y + .55), ty)
def path(f, P, k="key"):
    for p, q in zip(P, P[1:]): f.seg(p, q, k)

# A1.3.1: y = 2x and xy = 12
assert 2 * 3 == 6 and 2 * 6 == 12 == 3 * 4 == 6 * 2
f = Fig("var", "The line y = 2x through the origin with the points (1, 2), (3, 6) and (5, 10), and the curve xy = 12 with the points (2, 6), (3, 4), (4, 3) and (6, 2)",
        "Fixed quotient $\\frac yx=2$ and fixed product $xy=12$.", (-1.2, 13.2, -1.6, 13.4), width=340)
axes(f, 12.6, 12.2, "x", "y"); f.seg((0, 0), (6, 12), "key"); path(f, [(12 / 12 + i * .25, 12 / (1 + i * .25)) for i in range(45)], "key2")
for x in (1, 3, 5): f.dot((x, 2 * x))
for x in (2, 3, 4, 6): f.dot((x, 12 / x))
put(f, (7.3, 11.4), "y = 2x"); put(f, (10, 2.3), "xy = 12"); keep(f)

# A1.3.2: 1/6 + 1/3 = 1/2
f = Fig("work", "A bar for one fence cut into six equal parts. In the first hour Ann paints one part and Ben two parts, in the second hour the same", "Each hour Ann paints $\\frac16$ and Ben $\\frac13$: the fence is done in $2$ hours.", (-.3, 12.3, -1.5, 3), width=420)
assert 1 + 2 == 3 and 2 * 3 == 6
for i, t in enumerate(("Ann", "Ben", "Ben") * 2): p = box(2 * i, 0, 2 * i + 2, 1.7); f.poly(p, "ff" if t == "Ann" else "ff2"); polygon(f, p); put(f, (2 * i + 1, .85), t)
f.seg((6, -.5), (6, 2.6), "aux"); put(f, (3, 2.3), "first hour"); put(f, (9, 2.3), "second hour"); keep(f)

# gap closure: 5t = 15(t - 1) at t = 1.5
assert 5 * 1.5 == 15 * .5 == 7.5
f = Fig("gap", "Distance and time: Mia's line rises by 5 kilometers per hour from time 0, her brother's line by 15 from time 1; they meet at time 1.5 and distance 7.5; the gap at time 1 is 5",
        "The gap of $5$ km at $t=1$ is closed at $t=1\\frac12$.", (-1.7, 10.6, -1.7, 10.4), width=340)
X = 4.5; axes(f, 9.9, 9.4, "hours", "km"); f.seg((0, 0), (1.8 * X, 9), "key"); f.seg((X, 0), (1.6 * X, 9), "key2"); f.seg((X, 0), (X, 5), "aux"); f.dot((1.5 * X, 7.5)); f.dot((X, 0)); f.dot((X, 5))
put(f, (X - 1.15, 1.2), "gap 5"); put(f, (X, -.8), "1"); f.seg((-.15, 7.5), (1.5 * X, 7.5), "aux"); put(f, (-.8, 7.5), "7.5"); put(f, (2, 3.6), "Mia"); put(f, (6.9, 3.2), "brother"); keep(f)

# A1.3.3: 2 L at 10, 3 L at 30, balance at 22
assert 2 * 10 + 3 * 30 == 5 * 22 and 2 * 12 == 3 * 8
f = Fig("lever", "A lever from 10 percent to 30 percent with 2 liters at the left end and 3 liters at the right end; it balances at 22 percent, 12 from the left and 8 from the right", "$2\\cdot12=3\\cdot8$.", (7, 33, -5, 5), width=420)
f.seg((10, 0), (30, 0)); polygon(f, [(22, 0), (20.8, -2), (23.2, -2)])
for x, n in ((10, 2), (30, 3)):
    p = box(x - 1.6, .1, x + 1.6, .1 + 1.2 * n); f.poly(p, "ff"); polygon(f, p); put(f, (x, .1 + .6 * n), f"{n} L"); put(f, (x, -1), f"{x}%")
put(f, (22, -3.1), "22%"); put(f, (16, 1), "12"); put(f, (26, 1), "8"); keep(f)

# A1.3.4: 49.5 <= v < 50.5
f = Fig("round", "A number line from 49 to 51; the numbers from 49.5 to 50.5 are marked, with a filled dot at 49.5 and an open circle at 50.5", "All these speeds are rounded to $50$.", (-.5, 10.5, -1.4, 1.3), width=400)
f.seg((0, 0), (10, 0)); f.seg((2.5, 0), (7.35, 0), "key"); f.dot((2.5, 0)); f.circle((7.5, 0), .15, "key")
for x, t in ((0, "49"), (2.5, "49.5"), (5, "50"), (7.5, "50.5"), (10, "51")):
    if x in (0, 5, 10): f.seg((x, -.2), (x, .2))
    put(f, (x, -.8), t)
keep(f)

# A1.3.5
assert 100 * 120 // 100 == 120 and 120 * 80 // 100 == 96
f = Fig("pct", "Three bars of heights 100, 120 and 96; the step up is 20 percent of 100, the step down is 20 percent of 120", "$20\\%$ of $100$ is less than $20\\%$ of $120$.", (-.5, 14.5, -1.4, 13.6), width=320)
for x, h in ((0, 100), (5, 120), (10, 96)): p = box(x, 0, x + 3, h / 10); f.poly(p, "ff"); polygon(f, p); put(f, (x + 1.5, 1), str(h))
f.seg((3, 10), (8, 10), "aux"); f.seg((8, 12), (13, 12), "aux"); f.arrow((3.9, 10), (3.9, 12), "key", 7); f.arrow((11.5, 12), (11.5, 9.6), "key2", 7); put(f, (1.9, 11.2), "+20"); put(f, (12.7, 10.8), "−24"); f.seg((0, 0), (13, 0)); keep(f)

G = [100 * 1.1 ** n for n in range(11)]; assert round(G[2]) == 121 and round(G[3]) == 133 and round(G[5]) == 161 and round(G[10]) == 259
f = Fig("grow", "Ten years: the amounts 100, 110, 120 up to 200 lie on a line, the amounts multiplied by 1.1 each year lie on a curve that ends at 259", "Equal differences and equal factors.", (-1.6, 12.6, -1.5, 12), width=340)
H = lambda v: (v - 80) / 18
axes(f, 11.6, 11, "year", "dollars"); path(f, [(n, H(100 + 10 * n)) for n in range(11)], "key"); path(f, [(n, H(G[n])) for n in range(11)], "key2")
for n in range(11): f.dot((n, H(100 + 10 * n))); f.dot((n, H(G[n])))
put(f, (11, H(200)), "200"); put(f, (11, H(259)), "259"); put(f, (-1, H(100)), "100"); put(f, (10, -.75), "10"); keep(f)

# A1.3.6: 60 km at 20, 60 km at 60
assert 120 / 4 == 30
f = Fig("legs", "Distance and time: a line from (0, 0) to (3 hours, 60 km), then a steeper line to (4 hours, 120 km); a dashed line joins the start and the end", "The dashed line has the average speed: $120$ km in $4$ h.", (-1.9, 11.8, -1.6, 9.6), width=340)
T = 2.1; axes(f, 10.6, 8.7, "hours", "km"); path(f, [(0, 0), (3 * T, 4), (4 * T, 8)]); f.seg((0, 0), (4 * T, 8), "aux")
for x, y in ((3, 4), (4, 8)): f.dot((x * T, y)); f.seg((x * T, 0), (x * T, y), "aux"); put(f, (x * T, -.8), str(x)); put(f, (-1, y), str(15 * y)); f.seg((-.12, y), (.12, y))
put(f, (5, 1.2), "20 km/h"); put(f, (4.2, 5.9), "average"); keep(f)

f = Fig("river", "Two rows of arrows. Downstream the arrow for the boat, b, and the arrow for the current, c, are added; upstream the current points against the boat", "Downstream $b+c$, upstream $b-c$.", (-.6, 13.2, -3.7, 2.2), width=400)
assert 6 + 2.5 == 8.5 and 6 - 2.5 == 3.5
f.arrow((0, 1), (6, 1), "key", 9); f.arrow((6, 1), (8.5, 1), "key2", 9); f.arrow((0, .2), (8.5, .2), "given", 9); put(f, (3, 1.6), "b", italic=True); put(f, (7.25, 1.6), "c", italic=True); put(f, (11.1, .6), "downstream")
f.arrow((0, -1.9), (6, -1.9), "key", 9); f.arrow((6, -2.5), (3.5, -2.5), "key2", 9); f.arrow((0, -2.7), (3.5, -2.7), "given", 9); put(f, (3, -1.3), "b", italic=True); put(f, (4.9, -3.1), "c", italic=True); put(f, (10.3, -2.3), "upstream"); keep(f)

# 1951 AHSME 50: w = 25, times 3 (drop), 5 (pick up), 8
t1, t2 = 75 / 25, 25 / 5; assert t1 + (75 - 25) / 25 == t2 == 5 and t2 + 75 / 25 == 8 == t1 + 25 / 5
f = Fig("relay", "Distance and time for the three travelers: the car drives to mile 75 in 3 hours, back to mile 25 at 5 hours and to mile 100 at 8 hours; Dick walks from 0 to mile 25 in 5 hours; Harry walks from mile 75 to 100 between hours 3 and 8",
        "The car turns twice. Dick and Harry each walk $25$ miles.", (-1.6, 10.2, -1.6, 12), width=340)
axes(f, 9.4, 11.2, "hours", "miles"); path(f, [(0, 0), (3, 7.5), (5, 2.5), (8, 10)], "key"); f.seg((0, 0), (5, 2.5), "key2"); f.seg((3, 7.5), (8, 10), "key2")
for x, y in ((3, 7.5), (5, 2.5), (8, 10)): f.dot((x, y)); f.seg((x, 0), (x, y), "aux"); put(f, (x, -.8), str(x))
for y, t in ((2.5, "25"), (7.5, "75"), (10, "100")): f.seg((-.12, y), (.12, y)); put(f, (-.9, y), t)
put(f, (1.8, 1.9), "Dick"); put(f, (4.6, 9.2), "Harry"); put(f, (.9, 4.6), "car"); keep(f)

# 2008 AMC 10B 25: lead of the truck
lead, L, P = 200, [], []
def truck(t): k, r = divmod(t, 50); return 200 + 200 * k + 10 * min(r, 20)
P = [(t, truck(t) - 5 * t) for t in range(0, 351, 10)]; Z = [t for t, d in P if d == 0]; assert Z == [200, 240, 260, 280, 320] and P[2] == (20, 300) and P[-1][1] < 0
f = Fig("truck", "The lead of the truck over Michael against time: a zigzag line that starts at 200 feet, rises by 100 in 20 seconds and falls by 150 in 30 seconds, again and again; it meets the zero line five times, at 200, 240, 260, 280 and 320 seconds",
        "The lead is $0$ five times.", (-1.9, 12.8, -4.8, 7.2), width=400)
Q = [(t / 38, d / 50) for t, d in P]; axes(f, 11.6, 6.4, "seconds", "lead"); f.seg((0, 0), (0, -3.6), "given"); path(f, Q)
for t in Z: f.dot((t / 38, 0))
for d in (200, 100, -100): f.seg((-.12, d / 50), (.12, d / 50)); put(f, (-.95, d / 50), str(d).replace("-", "−"))
f.seg((200 / 38, -.15), (200 / 38, .15)); put(f, (200 / 38 - .4, -.8), "200"); put(f, (320 / 38 + .5, .8), "320"); keep(f)
done()
