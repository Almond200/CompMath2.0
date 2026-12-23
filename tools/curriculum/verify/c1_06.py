"""C1.6: lists are searched or solved exactly; regions are measured on a fine grid and compared with the exact value."""
from fractions import Fraction as F
from statistics import median, mean
import numpy as np
from volume1 import *
let, ex, done = chapter("combinatorics-1/C1.6")
R = lambda a, b: range(a, b + 1); pi, sq = math.pi, math.sqrt
def near(a, b, t=2e-3): assert abs(float(a) - float(b)) < t, (a, b)
def area(cond, x1, y1, x0=0, y0=0, n=2000):
    x, y = np.meshgrid(x0 + (np.arange(n) + .5) * (x1 - x0) / n, y0 + (np.arange(n) + .5) * (y1 - y0) / n); return float(cond(x, y).mean())
def vol(cond, n=160):
    t = (np.arange(n) + .5) / n; return float(cond(*np.meshgrid(t, t, t)).mean())

let("c-open", "B"); assert F(20 * 75 + 30 * 85, 50) == 81
books = [0] * 2 + [1] * 5 + [2] * 6 + [3] * 4 + [4] * 2 + [5]; assert len(books) == 20 and mean(books) == 2.1 and median(books) == 2
# C1.6.1
x = F(100) / (F(3, 5) + F(2, 5) * F(3, 2)); assert F(3, 2) * x == 125; ex("ex-91", "D")
assert only(m for n in R(1, 60) for m in R(0, 40) if n * m + 11 == (n + 1) * (m + 1) and n * m + 33 == (n + 3) * (m + 2)) == 7; ex("ex-23", "D")
assert sum(F(k, 20) for k in R(-2000, 2000) if median([4, 6, 8, 17, F(k, 20)]) == (35 + F(k, 20)) / 5) == -5; ex("ex-19", "A")
let("c-stat", "C"); assert F(156 - 150, 10) == F(6, 10)
assert median([1] * 2 + [2] + [3] * 2 + [4] * 2 + [5] * 6) == 4; let("a-95", "D"); assert median([3] * 7 + [4] * 3 + [5] + [6] * 4 + [7] * 4) == 4; let("a-16", "B")
assert abs(20 * 4750 - 95000) < 1; let("a-20", "D"); assert sum((1, 2, 4, 5, 6, 10)) < 41 <= 28 + 14; let("a-93", "C"); let("a-hist", 6 + 8 + 2 * 7 + 3 * 2)
assert F(11 + 34, 300) == F(15, 100); let("a-95t", "D"); assert F(440 + 1000, 4500) == F(32, 100); let("a-96", "C"); assert F(3 * 84 + 4 * 70, 7) == 76; let("a-21", "C")
assert F(48 + 30 + 10, 7) == F(88, 7); let("a-11", "C"); assert next(n for n in R(1, 99) if n % 8 == 0) == 8; let("a-87", "B"); assert F(9, 10) * 83 + F(93, 10) == 84; let("a-07", "C")
S = (96 + 117 + 120 + 132) // 3; let("a-23p", S - 96); assert only(n for n in R(2, 99) if 20 * n == 48 + 16 * (n - 1)) - 2 == 6; let("a-07d", "E")
assert only(k for k in R(0, 20) if 6 * k + 66 * (20 - k) == 900) == 7; let("a-24", "D"); L = [3, 4, 5, 6, 6, 7, 11]; assert mean(L) == median(L) == 6; let("a-12", "D")
L = [60, 100, 90, 40, 50, 200, 90]; assert mean(L) == median(L) == 90; let("a-16x", "D"); assert only(3 * m for m in R(-50, 50) if m - 10 + 5 + m + 15 == 3 * m) == 30; let("a-01", "D")
assert F(90 + 2 * 88 - 80, 2) == 93; let("a-17", "C"); let("a-17b", max(k for k in R(0, 10) if 7 * k + 10 - k <= 30)); let("a-02h", F(90, 5))
assert 2008**2 - 2007**2 == 4015; let("a-08", "B")
assert {c.count(10) for n in R(1, 9) for c in itertools.combinations_with_replacement((1, 5, 10, 25), n) if sum(c) == 20 * n and sum(c) + 25 == 21 * (n + 1)} == {0}; let("a-04", "A")
assert 20 + 32 - 46 == 6; let("a-00", "B")
assert only(m + n for m in R(1, 60) for n in R(m + 10, 90) if m + 10 < n + 1 and median([m, m + 4, m + 10, n + 1, n + 2, 2 * n]) == n and m + m + 4 + m + 10 + n + 1 + n + 2 + 2 * n == 6 * n) == 21; let("a-18", "B")
assert all(F(a + b + 2 * c, 4) > F(a + b + c, 3) for a, b, c in itertools.combinations(R(-5, 9), 3)); let("a-86", "C")
assert only(n for n in R(1, 60) for m in R(-60, 60) if n * m + 15 == (n + 1) * (m + 2) and n * m + 16 == (n + 2) * (m + 1)) == 4; let("a-02", "A")
assert 5 + next(k for k in R(1, 99) if 500 + 60 * k <= 76 * (5 + k)) == 13; let("a-04b", "D"); assert next(s for s in R(0, 99) if max(t for t in R(0, 999) if F(t, 5) < F(t + 68, 9)) + 68 + s > 180) == 29; let("a-97", "D")
D = [d for d in R(1, 28) for _ in range(12)] + [29] * 11 + [30] * 11 + [31] * 7; assert len(D) == 365 and 14.5 < sum(D) / 365 < median(D) == 16; let("a-19", "E")
k = only(k for k in R(1, 99) if (40 + 5 * k) - (32 - 3 * k) == 72); assert F(35 * k + 72 + 16, k + 2) == F(368, 10); let("a-21b", "D")
assert max(F(p + q, 2) for p in R(1, 9) for q in R(p, 9) if 49 + p + 50 * q <= 252) == F(7, 2); let("a-14", "C")
# C1.6.2
lists5 = lambda s, hi: ((a, b, c, d, s - a - b - c - d) for a in R(1, hi) for b in R(a, hi) for c in R(b, hi) for d in R(c, hi) if s - a - b - c - d >= d)
assert min(l[4] - l[0] for l in lists5(50, 25) if l[2] == 12) == 5; ex("ex-94", "C")
def mode(l): m = max(l.count(i) for i in l); s = {i for i in l if l.count(i) == m}; return min(s) if len(s) == 1 else None
ok = lambda l: mode(l) == 32 and median(l[:2] + (l[2] + 10,) + l[3:]) == l[2] + 10 and median(l[:2] + (l[2] - 8,) + l[3:]) == l[2] - 4
assert only(l[2] for l in lists5(110, 40) if l[0] == 10 and ok(l)) == 20; ex("ex-97", "E")
let("c-spread", "B"); assert 1.8 * 20 + 32 == 68 and 1.8 * 15 == 27
let("b-55", "B"); let("b-58", "B"); assert all(5 * (x + 20) - 20 == 5 * x + 80 for x in R(0, 9)); let("b-90", "A"); assert 882000 // 1000 == 882; let("b-71", "A"); let("b-own", -20 + 12)
assert sum(x < 18 or x > 58 for x in (6, 19, 33, 33, 39, 41, 41, 43, 51, 57)) == 1; let("b-17", "B"); assert max(m + 20 for m in R(1, 47)) == 67; let("b-18u", "D")
T = [65] * 2 + [70] * 2 + [75] * 4 + [80] * 5 + [85] * 2 + [90] * 3 + [95, 100]; assert len(T) == 20
def least(): return min(sum(c) for c in itertools.product(R(0, 2), R(0, 2), R(0, 4), R(0, 5), R(0, 2)) if median(sorted([v + 5 * (i < k) for v, m, k in zip((65, 70, 75, 80, 85), (2, 2, 4, 5, 2), c) for i in range(m)] + [90] * 3 + [95, 100])) == 85)
assert least() == 4; let("b-22", "C"); assert sum(b > a for a in R(0, 100) for b in R(0, 100) if 4 * a + b == 410) == 4; let("b-18a", "A")
U = [i for i in R(-3, 19) if i not in (2, 3, 4, 6, 9, 14)]; assert len({sorted((2, 3, 4, 6, 9, 14) + c)[4] for c in itertools.combinations(U, 3)}) == 7; let("b-12", "D")
assert only(s for s in R(22, 99) if s % 2 and (3 * s + 1) // 2 < 37) == 23; let("b-10", "B")
def ap(x):
    l = (10, 2, 5, 2, 4, 2, x); a = sorted((F(sum(l), 7), F(median(l)), F(2))); return a[1] - a[0] == a[2] - a[1] != 0
assert sum(x for x in (F(k, 35) for k in R(-3500, 3500)) if ap(x)) == 20; let("b-00", "E")
assert max(a + b for a in R(-30, 60) for b in R(a, 60) if (lambda l: max(l) - min(l) == 50 and mode(l) == 3 and median(l) == 8)([3, 3, 8, 11, 28, a, b])) == 60; let("b-23", "D")
assert min(l[4] for s in R(5, 45) for l in lists5(s, 15) if mode(l) and l[4] == mode(l) == l[2] + 2 and 5 * (l[2] - 2) == s) == 11; let("b-22m", "D")
assert 1 + -(-2008 // 9) == 225; let("b-18m", "D")
assert max(8 + l[0] for l in itertools.combinations_with_replacement(R(4, 18), 7) if sum(l) + l[0] + 8 == 64 and max(l) <= l[0] + 8 and (l[3] + l[4]) == 16 and mode(l + (l[0] + 8,)) == 8) == 14; let("b-02", "D")
assert len({l[3] for l in lists5(60, 40) if l[4] - l[0] == 18 and l[2] == 8 and mode(l) == 8}) == 6; let("b-95", "B")
def small(k): # smallest sum of ten numbers: 8 occurs k times, others at most k-1 times, sixth is 9
    lo = sorted([8] * k + [v for v in R(1, 7) for _ in range(k - 1)][:5 - k]); hi = [9] * (k - 1) + [v for v in R(10, 20) for _ in range(k - 1)]; return sum(lo) + sum(hi[:5])
assert 110 - min(small(k) for k in R(2, 5)) == 35; let("b-14", "E")
# C1.6.3
ts = [(i + .5) / 100 for i in range(6300)]; near(sum(any(t < c < t + 3 for c in (30, 33, 63)) for t in ts) / 6300, 1 / 7); ex("ex-07", "D")
near(area(lambda x, y: x * x + y * y < (x - 3)**2 + (y - 1)**2, 2, 1), .75); ex("ex-02", "C"); ex("ex-03", "C"); let("c-geo", "D"); near(area(lambda x, y: x * x + y * y > 25, 10, 10) - (1 - pi / 4), .75 * pi / 4)
let("d-99", "E"); assert F(35, 60) == F(7, 12); let("d-13", "D"); assert F(30, 50) == F(3, 5); assert F(sum(min((-t) % 60, (60 - t) % 60) >= 0 and min(((a - t) % 60, "A") for a in (0, 15, 30, 45)) < min(((5 + a - t) % 60, "B") for a in (0, 15, 30, 45)) for t in (i + .5 for i in range(60))), 60) == F(2, 3); let("d-06", "B")
g = np.linspace(-7, 6, 13001); near((g * g - 14 * g > 15).mean(), 6 / 13); let("d-19", "A"); a = (np.arange(3600) + .5) * pi / 1800; near((2 * np.sin(a / 2) > 1).mean(), 2 / 3); let("d-13c", "B")
near((np.hypot(np.cos(a) - 1, np.sin(a)) < 1).mean(), 1 / 3); let("d-14", "B"); s = (np.arange(40000) + .5) / 40000; lo = np.minimum(s, 1 - s)
for x in (2, 3, 5): near((1 - lo >= x * lo).mean(), 2 / (x + 1))
let("d-72", "E"); let("d-96", "A"); near(area(lambda x, y: x < y, 4, 1), 1 / 8); let("d-03", "A")
assert F(sum(sum(1 for i in range(240) if 4 < 4 + (i + .5) / 120 - on / 2 < 5) for on in range(5)), 1200) == F(7, 20); let("d-15c", "E")
near((lo < .25).mean() / (lo < 1 / 3).mean(), .75); let("d-20u", "E"); z = s * 2.5; near((np.round(z) + np.round(2.5 - z) == 3).mean(), .4); let("d-87", "B")
near(area(lambda x, y: np.hypot(x - np.round(x), y - np.round(y)) < .5, 1, 1), pi / 4); let("d-16m", "pi/4"); d = sq(.5 / pi); assert round(d, 1) == .4; let("d-20", "B")
let("d-19m", F(3, 4)); h = sq(3) / 2; tri = lambda x, y: (y < 2 * h * x) & (y < 2 * h * (1 - x)); cc = (.5, h / 3)
dv = lambda x, y: np.minimum(np.minimum(np.hypot(x, y), np.hypot(x - 1, y)), np.hypot(x - .5, y - h)); near(area(lambda x, y: tri(x, y) & (dv(x, y) < np.hypot(x - cc[0], y - cc[1])), 1, h) / area(tri, 1, h), 1 / 3); let("d-07c", "E")
let("d-11", "D"); assert F(120, 360) == F(1, 3); assert F(25 * 4, 42 * 42) == F(25, 441); let("d-10c", "A"); near(area(lambda x, y: x * (1 - x) > y * y, 1, 1), pi / 8); let("d-10d", "pi/8")
near(area(lambda x, y: abs(y + (1 - x) / 2 - .5) < .5, 2, 1), .75); let("d-15h", F(3, 4)); near(2 * pi / (6 * sq(3)), pi * sq(3) / 9); let("d-18", "pi*sqrt(3)/9")
near(area(lambda x, y: tri(x, y) & (dv(x, y) > .5), 1, h) / area(tri, 1, h), (8 * sq(3) - 4 * pi) / (8 * sq(3))); let("d-12", "B"); assert 2 * F(21, 36) * F(15, 36) == F(35, 72); let("d-07", "B")
near(area(lambda x, y: (x + y < 8) & ((x * x + y * y - 25)**2 < 49), 8, 8) * 64 / 32, 7 * pi / 64); let("d-24", "B")
near(area(lambda x, y: (abs(x) + abs(y) < 1) & (2 * x + 3 * y < 1), 1, 1, -1, -1) * 2, .7); let("d-03c", "A")
w = 2 * pi + 1; pent = lambda x, y: y > 2 - x / 2; near(area(lambda x, y: pent(x, y) & ((0 - x) * (4 - x) + (2 - y) * (0 - y) < 0), w, 4) / area(pent, w, 4), 5 / 16); let("d-01", "C")
near((5 * sq(3) - 5) / (5 * sq(3)), (3 - sq(3)) / 3); let("d-02", "C"); ell = lambda x, y: (x < 20) | (y < 20)
near(area(lambda x, y: ell(x, y) & (np.hypot(x - 20, y - 20) > 20 * sq(2)), 40, 60) / area(ell, 40, 60), (6 - pi) / 16); let("d-21", 6 + 1 + 16)
# C1.6.4
near(area(lambda x, y: abs(x - y) <= 15, 60, 60), 7 / 16); let("c-meet", "C"); near(area(lambda u, v: u * u >= 4 * v * v, 30, 10), 2 / 3); ex("ex-26", "D")
near(area(lambda a, b: np.hypot(a - b, 1) <= 2, 2, 2), (4 * sq(3) - 3) / 4); ex("ex-08", "E"); rd = lambda t: np.floor(t + .5); near(area(lambda a, b: rd(a) + rd(b) == rd(a + b), 1, 1), .75); ex("ex-04", "E")
near(area(lambda x, y: x * y > 0, 10, 10, -20, -20), 5 / 9); let("e-11", "D"); near(area(lambda x, y: abs(x - y) <= 20, 60, 60), 5 / 9); let("e-09", "D"); near(area(lambda x, y: abs(x - y) <= 12, 120, 120), .19); let("e-14u", "D")
near(area(lambda b, y: y <= b, 10, 30), 1 / 6); let("e-bus", F(1, 6)); near(area(lambda x, y: x * x + y * y < 10, 10, 10, -10, -10), pi / 40); let("e-19", "pi/40"); near(area(lambda x, y: abs(x - y) >= pi - 1, pi, pi), 1 / pi**2); let("e-14", "1/pi^2")
near(area(lambda x, y: x * x + y * y > 4, 2, 2), 1 - pi / 4); assert .21 < 1 - pi / 4 < .22; let("e-26", "B"); near(area(lambda a, b: (a < 4.5) & (4.5 < a + 1) & (b < .5) & (.5 < b + 1), 4, 4), 1 / 64); let("e-02", F(1, 64))
near(area(lambda x, y: y > x, 6, 1), 1 / 12); let("e-23", "B"); near(area(lambda x, y: (6 < 7 + y - x) & (7 + y - x < 7), 2, 2), 3 / 8); let("e-13", F(3, 8)); let("e-15", F(1, 2) + F(1, 22))
near(area(lambda a, b: 2 * rd(a) + 2 * rd(b) == rd(2 * a + 2 * b), 1, 1), 7 / 16); let("e-11c", "D"); n = 60 - 10 * sq(17); near(area(lambda x, y: abs(y + 10 - x) <= n, 60, 60), .5); let("e-21", 60 - 10 + 17)
near(area(lambda a, b: abs(a - b) < .75, 5.5, 3.5, 0, .5), 13 / 48); let("e-06", F(13, 48)); near(area(lambda x, y: (y <= x + 3) & (x <= y + 1), 8, 11, 0, 5), 1 / 3); let("e-22", 1 - F(2, 3)**5 - 5 * F(1, 3) * F(2, 3)**4)
let("e-11p", math.floor(100 * (.75 - pi / 8)))
# review
assert F(700 + 2000 + 1700 + 1350 + 2850, 100) == 86 and median([70] * 10 + [80] * 25 + [85] * 20 + [90] * 15 + [95] * 30) == 85; let("r-05", "B"); assert F(33 * 11 + 55 * 33, 88) == F(99, 4); let("r-13", "C"); assert F(10 - 10 + 20 + 20, 4) == 10; let("r-03", "A")
z = s * 12; near((abs(z - 6 * np.round(z / 6)) < 1).mean(), 1 / 3); let("r-o1", F(1, 3)); assert 1 - F(25, 36) == F(11, 36); let("r-15", "C"); let("r-claim", "B")
assert min(p + q for p in R(0, 25) for q in R(0, 75) if F(p, 25) + F(q, 75) == F(6, 5)) == 40; let("r-26", "C"); assert sum(n for n in (F(k, 4) for k in R(-400, 400)) if n not in (3, 6, 9, 10) and median([3, 6, 9, 10, n]) == (28 + n) / 5) == 26; let("r-07", "E")
assert only(k for n in R(2, 400) for k in R(1, n) if (n * (n + 1) // 2 - k) * 17 == 602 * (n - 1)) == 7; let("r-82", "B"); assert 405 - 76 - 94 - 87 - 100 == 48; let("r-19", "A"); assert F(8 * 8, 200) == F(8, 25); let("r-o2", 8)
def parts(n, m):
    if n == 0: yield ()
    for k in R(1, min(n, m)):
        for p in parts(n - k, k): yield p + (k,)
let("r-24", only(sum(i * i for i in p) for p in parts(30, 30) if mode(p) == 9 and median(p) == int(median(p)) and median(p) not in p))
found = set()
for tot in (22, 112, 202):
    for x in R(0, 80):
        for y in R(x, 80):
            z = tot - x - y
            if z >= y:
                l = sorted([10, 22, 32, 52, 62, 70, x, y, z])
                if l[8] - l[0] == 70 and l[4] % 10 == 0: found.add((x, y, z))
assert found == {(0, 50, 62), (1, 40, 71), (60, 62, 80)}; let("r-24b", "C")
# challenge
n = only(n for n in R(2, 99) if 56 * n - 68 == 55 * (n - 1)); let("ch-84", 56 * n - 68 - (n - 2)); let("ch-26", "A"); assert 3 * 3 == 9
X = [2026, 2025, 2024]
while True:
    k = len(X) + 1; v = k * (2028 - k) - sum(X)
    if v < 1 or v >= X[-1]: break
    X.append(v)
assert len(X) == 1014; let("ch-25", "B"); T_ = only(t for t in R(21, 999) if 19 + 6 * (t - 21) == 108 + 5 * (t - 8)); let("ch-93", 19 + 6 * (T_ - 21))
six = {p[5] for p in itertools.permutations([i for i in R(91, 100) if i != 95], 6) if all(sum(p[:k]) % k == 0 for k in R(1, 6)) and (sum(p) + 95) % 7 == 0}; assert six == {100}; let("ch-17", "E")
assert {k for k in R(1, 24) for a in R(0, 25 - k) if 1275 - sum(range(2 * a + 1, 2 * a + 2 * k + 1)) == 19 * (50 - 2 * k)} == {13}; let("ch-21p", "B")
V = [np.array([math.cos(t), math.sin(t)]) for t in (0, math.radians(120), math.radians(120 + 90))]  # arcs 2C=120, 2A=90, 2B=150: A, B, C
q = lambda x, y, p: np.hypot(x - p[0], y - p[1]); disk = lambda x, y: x * x + y * y < 1
near(area(lambda x, y: disk(x, y) & (q(x, y, V[0]) < q(x, y, V[1])) & (q(x, y, V[0]) < q(x, y, V[2])), 1, 1, -1, -1) / (pi / 4), 3 / 8); let("ch-16", F(3, 8))
near(area(lambda x, y: abs(x - y) <= np.minimum(np.minimum(x, 1 - x), np.minimum(y, 1 - y)), 1, 1), 1 / 3); let("ch-19", 1 + 9)
near(vol(lambda x, y, z: x + y + z <= 1), 1 / 6, 6e-3); assert F(1, 4) + F(1, 2) * F(5, 6) == F(2, 3); let("ch-22", "C"); near(3 * vol(lambda a, b, c: (a > 2 * b) & (a > 2 * c)), 1 / 4, 6e-3); let("ch-25a", "E")
near(area(lambda x, y: abs(x - y) >= .5, 1, 1), 1 / 4); near(area(lambda x, y: x * x + y * y >= .25, 1, 1), 1 - pi / 16); near(1 / 16 + .5 * (1 - pi / 16) + .25, (26 - pi) / 32); let("ch-15", "A")
assert .75 < area(lambda x, y: x * y < .5, 1, 1) < .875; let("ch-24", "D"); t = 2 * pi
near(area(lambda a, b: np.hypot(1 + np.cos(a) + np.cos(b), np.sin(a) + np.sin(b)) <= 1, t, t), 1 / 4); let("ch-10", "C")
def two(x, y):
    c = 0
    for m in (-1, 0, 1, 2):
        for n in (-1, 0, 1, 2): dx, dy = m - x, n - y; c = c + ((abs(.6 * dx - .8 * dy) < .5) & (abs(.8 * dx + .6 * dy) < .5))
    return c == 2
near(area(two, 1, 1), .16); let("ch-12", "C")
def black(x, y):
    X, Y = np.minimum(x, 8 - x), np.minimum(y, 8 - y); u, v = abs(x - 4), abs(y - 4); t = np.clip((u - v + 2) / 4, 0, 1)
    return (X + Y < 2 + sq(.5)) | (u + v < 2) | (np.hypot(u - 2 * t, v - 2 * (1 - t)) < .5)
near(area(black, 7.5, 7.5, .5, .5), (44 + 24 * sq(2) + pi) / 196); let("ch-21c", "C")
done()
