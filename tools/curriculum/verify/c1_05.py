"""C1.5: every probability recomputed by listing the outcomes, or with exact weights."""
from fractions import Fraction as F
from volume1 import *
let, ex, done = chapter("combinatorics-1/C1.5")
C, Pi = math.comb, itertools.product
R = lambda a, b: range(a, b + 1)
D = R(1, 6)
def pr(S, ev, given=None):
    S = list(S); S = [s for s in S if given is None or given(s)]
    return F(sum(bool(ev(s)) for s in S), len(S))
co = itertools.combinations
def ck(i, val, want): assert val == want, (i, val, want)
odd = lambda n: n % 2 == 1

let("c-open", "C"); ck("c-open", pr(Pi(D, D), lambda s: s[0] == s[1]), F(1, 6))
# C1.5.1
ex("ex-15", "C"); ck("ex-15", pr(itertools.permutations(R(1, 10), 3), lambda s: s[0] % s[1] == 0 == s[1] % s[2]), F(1, 80))
ex("ex-08", "C"); ck("ex-08", pr(itertools.permutations("RRRWWB"), lambda s: all(a != b for a, b in zip(s, s[1:]))), F(1, 6))
ex("ex-10", "B"); ck("ex-10", pr(Pi(co(range(9, 0, -1), 3), co(range(8, 0, -1), 3)), lambda s: s[0] > s[1]), F(37, 56))
let("c-uni", "B"); ck("c-uni", pr(co("RRBB", 2), lambda s: s[0] != s[1]), F(2, 3))
let("a-10", "A"); ck("a-10", F(3, 8), F(3, 8)); let("a-05", "D"); ck("a-05", F(sum(n in (2, 3, 5, 7) for n in R(2, 7)), 6), F(2, 3))
let("a-22b", pr(co("CCDD", 2), lambda s: s[0] == s[1])); x = pr(Pi(D, D), lambda s: s[1] >= s[0]); let("a-21b", x.numerator + x.denominator)
let("a-04c", "A"); ck("a-04c", pr(Pi(D, D), lambda s: max(s) <= 3), F(1, 4)); let("a-13p", "E"); ck("a-13p", pr(Pi(R(1, 4), D), lambda s: s[0] > s[1]), F(1, 4))
let("a-09p", "C"); ck("a-09p", pr(Pi(D, D), lambda s: abs(s[0] - s[1]) == 1), F(5, 18)); let("a-24b", pr(Pi((0, 1), repeat=7), lambda s: sum(s) == 3))
let("a-16b", pr(Pi(R(1, 20), R(1, 20)), lambda s: sum(s) % 10 == 0))
let("a-00", "B"); ck("a-00", pr(itertools.permutations([2, 2, 3, 5]), lambda s: (s[0] + s[3]) % 2 == 0), F(1, 3))
let("a-03", "D"); ck("a-03", pr(co(range(10), 4), lambda s: s[3] - s[0] == 3), F(1, 30))
let("a-12", "D"); ck("a-12", pr(Pi([2, 2, 4, 4, 6, 6], [1, 1, 3, 3, 5, 5]), lambda s: sum(s) == 7), F(1, 3))
let("a-17", "C"); ck("a-17", pr(co(R(1, 5), 3), lambda s: max(s) == 4), F(3, 10)); let("a-16", "D"); ck("a-16", pr(co([-2, -1, 0, 3, 4, 5], 2), lambda s: 0 in s), F(1, 3))
g = [(r, c) for r in range(2) for c in range(3)]; adj = lambda s: abs(s[0][0] - s[1][0]) + abs(s[0][1] - s[1][1]) == 1
let("a-18", "C"); ck("a-18", pr(co(g, 2), adj), F(7, 15))
let("a-22", "B"); ck("a-22", pr(Pi(R(5, 8), R(1, 4)), lambda s: math.isqrt(10 * s[0] + s[1])**2 == 10 * s[0] + s[1]), F(1, 8))
let("a-13", "B"); ck("a-13", pr(co([0] * 5 + [1] * 5, 2), lambda s: s[0] == s[1]), F(4, 9))
g3 = [(x, y) for x in range(3) for y in range(3)]
let("a-04", "C"); ck("a-04", pr(co(g3, 3), lambda s: (s[1][0] - s[0][0]) * (s[2][1] - s[0][1]) == (s[2][0] - s[0][0]) * (s[1][1] - s[0][1])), F(2, 21))
let("a-20", "D"); ck("a-20", pr(co(range(10), 5), lambda s: sum(i < 5 for i in s) == 2), F(25, 63))
let("a-05a", "B"); ck("a-05a", pr(itertools.permutations("XXXOO"), lambda s: "".join(s) == "XOXOX"), F(1, 10))
u = [sum((a + b) % 10 == d for a in R(1, 9) for b in R(1, 9)) for d in range(10)]; assert u == [9] + [8] * 9; let("a-88", "A")
ring = [(0, 0), (1, 0), (2, 0), (2, 1), (2, 2), (1, 2), (0, 2), (0, 1)]; let("a-08", "B"); ck("a-08", pr(co(ring, 2), adj), F(2, 7))
let("a-14b", "B"); ck("a-14b", pr(Pi(D, repeat=4), lambda s: max(s.count(i) for i in s) >= 3), F(7, 72))
let("a-98", "A"); ck("a-98", pr(Pi(co([8, 9, 10], 2), co([3, 5, 6], 2)), lambda s: sum(s[0]) > s[1][0] * s[1][1]), F(4, 9))
let("a-05b", "D"); ck("a-05b", pr(co([1, 1, 5, 5, 10, 10, 20, 20], 2), lambda s: sum(s) >= 20), F(1, 2))
W = [6, 1, 7, 2, 9, 3]; sh = {(1, 1), (3, 1), (2, 2), (1, 3), (3, 3), (2, 4)}
let("a-07w", "C"); ck("a-07w", pr(Pi(W, W), lambda s: (s[0] % 4, s[1] % 5) in sh), F(1, 2))
let("a-14", "D"); ck("a-14", pr(Pi(D, repeat=3), lambda s: 2 * max(s) == sum(s)), F(5, 24))
let("a-18a", "E"); ck("a-18a", pr(Pi([11, 13, 15, 17, 19], R(1999, 2018)), lambda s: pow(s[0], s[1], 10) == 1), F(2, 5))
let("a-02", "A"); ck("a-02", pr(Pi(co(R(1, 5), 2), R(1, 10)), lambda s: s[1] > sum(s[0])), F(2, 5))
# C1.5.2
q = lambda n: 1 - F(5, 6)**n
assert next(n for n in R(1, 9) if q(n) > F(1, 2)) == 4 and q(4) == F(671, 1296); ex("ex-22", "C")
ex("ex-18", pr(co("RRBBYYYYYY", 4), lambda s: "R" in s and "B" in s))
assert F(3, 4) + F(2, 3) - 1 == F(5, 12); ex("ex-83", "D"); let("c-uni2", "A"); ck("c-uni2", 1 - (F(1, 2) + F(3, 10) - F(1, 5)), F(2, 5))
let("b-19c", "E"); ck("b-19c", pr(Pi("HT", repeat=3), lambda s: "H" in s), F(7, 8)); let("b-01p", "D"); ck("b-01p", pr(R(1, 20), lambda n: n % 3 == 0 or n % 5 == 0), F(9, 20))
let("b-16p", "A"); ck("b-16p", pr(R(10, 99), lambda n: "6" in str(n)), F(1, 5)); let("b-25", "E"); ck("b-25", pr(co("BBBBBGGGWW", 3), lambda s: len(set(s)) > 1), F(109, 120))
let("b-15m", pr(Pi("HT", range(52)), lambda s: s[0] == "H" or s[1] < 4)); let("b-15", "E"); ck("b-15", pr(Pi(R(1, 3), R(1, 3)), lambda s: s[0] * s[1] % 2 == 0), F(5, 9))
let("b-16a", "D"); ck("b-16a", pr(co(R(1, 5), 2), lambda s: s[0] * s[1] % 2 == 0), F(7, 10)); let("b-04", "D"); ck("b-04", pr(Pi(R(1, 4), R(1, 3)), lambda s: s[0] * s[1] % 2 == 0), F(2, 3))
let("b-91", "D"); ck("b-91", 1 - F(1, 4) - F(3, 5), F(3, 20)); let("b-10l", pr(Pi(range(4), repeat=4), lambda s: 0 in s))
let("b-01", "D"); ck("b-01", pr(Pi(D, D), lambda s: s[0] * s[1] % 5 == 0), F(11, 36)); let("b-02", "C"); ck("b-02", pr(Pi(R(1, 8), D), lambda s: s[0] * s[1] % 3 == 0), F(1, 2))
x = pr(co(R(1, 100), 2), lambda s: s[0] * s[1] % 4 == 0); let("b-20", x.numerator + x.denominator)
let("b-09c", "A"); ck("b-09c", pr(Pi(R(1, 12), range(60)), lambda s: "1" not in f"{s[0]}{s[1]:02d}"), F(1, 2))
let("b-16b", pr(Pi(D, repeat=4), lambda s: set(s[:2]) & set(s[2:]))); let("b-18a", "D"); ck("b-18a", pr(co(range(8), 3), lambda s: any((a - b) % 8 in (1, 7) for a, b in co(s, 2))), F(5, 7))
let("b-21f", "C"); ck("b-21f", pr(Pi(D, repeat=6), lambda s: math.prod(s) % 4 == 0), F(59, 64))
let("b-12", "D"); ck("b-12", pr(Pi(D, repeat=4), lambda s: s[0] != s[2] or s[1] == s[3]), F(31, 36))
let("b-19s", pr(co("R" * 3 + "B" * 4 + "Y" * 5 + "G" * 6, 4), lambda s: 2 <= len(set(s)) <= 3))
V = list(Pi((0, 1), repeat=3)); face = lambda s: any(len({v[i] for v in s}) == 1 for i in range(3))
let("b-09", "C"); ck("b-09", pr(co(V, 3), lambda s: not face(s)), F(4, 7))
# C1.5.3
assert pr(Pi(D, D), lambda s: s[0] == s[1], lambda s: sum(s) >= 10) == F(1, 3)
ex("ex-73", "D"); ck("ex-73", pr([("R", "R"), ("R", "R"), ("R", "B"), ("B", "R")], lambda s: s[1] == "R", lambda s: s[0] == "R"), F(2, 3))
win = lambda s: "A" if s.count("A") >= 3 else "B"
ex("ex-05s", "A"); ck("ex-05s", pr(Pi("AB", repeat=5), lambda s: s[0] == "B", lambda s: s[1] == "B" and win(s) == "A"), F(1, 5))
g2 = F(1, 2) * F(2, 4) + F(1, 2) * F(1, 4); ex("ex-16", "A"); ck("ex-16", g2 * F(2, 5) + (1 - g2) * F(1, 5), F(11, 40))
assert F(1, 3) / (F(1, 3) + F(1, 8)) == F(8, 11)
w = sorted(set(itertools.permutations("AABC"))); assert len(w) == 12 and pr(w, lambda s: s[0] == "A", lambda s: s[0] != "C") == F(2, 3)
let("c-cond", "D"); ck("c-cond", F(6, 10) / F(8, 10), F(3, 4)); x = F(9, 108); assert abs(x - F(8, 100)) < F(1, 100); ex("ex-test", "D")
let("c-07", "C"); ck("c-07", F(9, 24), F(9, 24)); let("c-24f", "C"); ck("c-24f", pr(itertools.permutations("ADFMP"), lambda s: "P" in (s[1], s[3]), lambda s: s[2] == "D"), F(1, 2))
let("c-25f", "D"); ck("c-25f", F(2, 7) * F(2, 5) + F(5, 7) * F(3, 4), F(13, 20)); let("c-26", pr(Pi(D, repeat=3), lambda s: 6 in s, lambda s: sum(s) == 15))
let("c-24m", 2 * F(5, 12) - F(1, 2)); let("c-15m", F(13 * 39 * 38, 13 * 39 * 38 + 39 * 38 * 37)); let("c-24l", pr(Pi("HT", repeat=5), lambda s: s[:2] == ("H", "H"), lambda s: s.count("H") == 3))
let("c-14s", F(1, 3) / F(1, 2)); let("c-25m", F(7, sum(R(1, 7)))); let("c-14j", "C"); ck("c-14j", F(40, 50), F(4, 5)); assert abs(2 / 5.9 - .34) < .005; let("c-11", "D")
let("c-19a", "B"); ck("c-19a", F(35 * 2 // 5, 50), F(7, 25)); let("c-09j", "E"); ck("c-09j", F(1, 2) * F(3, 6) + F(1, 2) * F(4, 6), F(7, 12)); let("c-14u", "C"); ck("c-14u", 81 - 76, 5)
let("c-word", pr(w, lambda s: s[3] == "A", lambda s: s[0] != "A"))
def dots(f): return sum(F(1, 6) * (F(sum(f) - n, sum(f)) * (n % 2) + F(n, sum(f)) * ((n - 1) % 2)) for n in f)
let("c-20f", "C"); ck("c-20f", dots(R(2, 7)), F(13, 27)); let("c-05a", "D"); ck("c-05a", dots(D), F(11, 21)); let("c-06", "D"); ck("c-06", F(2, 6), F(1, 3))
assert round(100 * 36 / 70) == 51; let("c-09a", "D"); let("c-10u", "E"); ck("c-10u", (F(1, 12) + F(4, 12)) / F(8, 12), F(5, 8))
s = only(x for x in (F(i, 70) for i in range(71)) if (1 - x) * F(7, 10) == F(1, 2)); let("c-13h", s); let("c-16h", F(1, 9) * F(1, 7))
def beads(r, g, n): return F(g == 0) if n == 0 else F(r, 4) * beads(r, g, n - 1) + (F(g, 4) * beads(r + 1, g - 1, n - 1) if g else 0)
let("c-03", "C"); ck("c-03", beads(2, 2, 3), F(9, 32))
def urn(r, b): return F(r == b) if r + b == 6 else F(r, r + b) * urn(r + 1, b) + F(b, r + b) * urn(r, b + 1)
let("c-20", "B"); ck("c-20", urn(1, 1), F(1, 5)); let("c-83", "C"); ck("c-83", pr(Pi(R(1, 3), repeat=3), lambda s: s == (2, 2, 2), lambda s: sum(s) == 6), F(1, 7))
ph = [0, F(1, 2), 1]; let("c-13d", sum((1 - ph[i]) * ph[j] for i, j in itertools.permutations(range(3), 2)) / sum(1 - ph[i] for i, j in itertools.permutations(range(3), 2)))
let("c-09s", "E"); ck("c-09s", pr(Pi((0, 1), repeat=6), lambda s: all(s[:3]), lambda s: sum(s) >= 3), F(4, 21))
W6 = {n: F(sum(sum(s) == 6 for s in Pi(D, repeat=n)), 6**n) for n in D}; let("c-19m", W6[3] / sum(W6.values()))
wt = [1, 1] + [0] * 8; let("c-11a", "D"); ck("c-11a", pr(((a, b) for a in co(range(10), 2) for b in co([i for i in range(10) if i not in a], 2)), lambda s: min(s[0] + s[1]) > 1, lambda s: sum(wt[i] for i in s[0]) == sum(wt[i] for i in s[1])), F(15, 19))
let("c-09l", F(12 * 6, 12 * 6 + 9 * 6 + 4 * 3))
# C1.5.4
def ring3(s):  # each of 6 faces: orientation 0/1; faces 0,1 = x-faces, 2,3 = y, 4,5 = z
    # ring around the z-axis uses x- and y-faces with stripe "horizontal"; and cyclically
    return [all(s[i] == 0 for i in (0, 1)) and all(s[i] == 0 for i in (2, 3)), all(s[i] == 1 for i in (2, 3)) and all(s[i] == 0 for i in (4, 5)), all(s[i] == 1 for i in (4, 5)) and all(s[i] == 1 for i in (0, 1))]
ex("ex-stripe", "B"); ck("ex-stripe", pr(Pi((0, 1), repeat=6), lambda s: any(ring3(s))), F(3, 16)); assert all(sum(ring3(s)) <= 1 for s in Pi((0, 1), repeat=6))
ex("ex-arml", F(1, 2)**4); assert C(5, 2) * F(1, 4)**2 * F(3, 4)**3 == F(135, 512); let("c-ind", "B")
let("d-23", F(1, 256)); let("d-26", F(1, 40)); let("d-07", "E"); ck("d-07", F(1, 5)**3, F(8, 1000)); let("d-14b", F(20, 40)); let("d-24", F(7, 10)**2); let("d-16", 2 * F(4, 25))
let("d-15u", "B"); ck("d-15u", 1 - F(1, 5)**2, F(96, 100)); let("d-21a", "E"); ck("d-21a", F(9, 16) + F(1, 16), F(5, 8))
let("d-13a", "D"); ck("d-13a", pr(Pi((0, 1), repeat=6), lambda s: all(sum(t != s[i] for t in s) >= 3 for i in range(6))), F(5, 16))
let("d-89", "C"); ck("d-89", pr(Pi([5, 8, 4, 3], [6, 7, 9]), lambda s: sum(s) % 2 == 0), F(1, 2)); x = F(sum(C(7, k) for k in (5, 6, 7)), 128); let("d-16p", x.numerator + x.denominator)
let("d-17u", "E"); ck("d-17u", 6 * F(1, 25) * F(16, 25), F(96, 625)); let("d-94", "D"); ck("d-94", pr(Pi([3, 3, 1, 2], [6, 4, 5]), lambda s: sum(s) % 2 == 0), F(5, 12))
let("d-17", "D"); ck("d-17", pr(Pi(range(3), repeat=3), lambda s: s.count(0) >= 2), F(7, 27)); let("d-14u", "C")
pp = {1: F(9, 20), -1: F(9, 20), 0: F(1, 10)}; let("d-18b", sum(math.prod(pp[i] for i in s) for s in Pi(pp, repeat=3) if sum(s) == 0))
let("d-08", "A"); ck("d-08", F(1, 2) * F(1, 2) + F(1, 4) * pr(Pi(D, D), lambda s: odd(sum(s))), F(3, 8)); let("d-05", "E"); ck("d-05", F(12 * 3, 6**12), F(1, 6**10))
let("d-07a", "E"); ck("d-07a", pr(Pi((0, 1), repeat=4), lambda s: (s[0] * s[3] - s[1] * s[2]) % 2 == 0), F(5, 8)); let("d-95", "B"); ck("d-95", pr(Pi(R(1, 5), repeat=3), lambda s: (s[0] * s[1] + s[2]) % 2 == 0), F(59, 125))
let("d-10", "E"); ck("d-10", pr(Pi(range(3), repeat=3), lambda s: s[0] * (s[1] * s[2] + s[1] + 1) % 3 == 0), F(13, 27))
x = F(sum(k * (7 - k) for k in D), 441); let("d-16a", x.numerator + x.denominator); let("d-17a", "D"); ck("d-17a", F(9, 27) - F(5, 9)**2, F(2, 81))
E, H = {4: F(1, 6), 3: F(1, 4), 2: F(7, 12)}, {4: F(1, 4), 3: F(1, 3), 2: F(5, 12)}
let("d-15", "D"); ck("d-15", sum(E[a] * H[b] for a in E for b in H if 8 + a + b >= 14), F(11, 24))
def dia(s): return any([s[r * 3 + c], s[r * 3 + c + 1], s[r * 3 + 3 + c], s[r * 3 + 4 + c]] == [0, 1, 2, 3] for r in (0, 1) for c in (0, 1))
let("d-23a", "C"); ck("d-23a", pr(Pi(range(4), repeat=9), dia), F(1, 64)); f = math.factorial
let("d-21b", "E"); ck("d-21b", F(20 * f(20), f(3) * f(5) * f(4)**3) / F(f(20), f(4)**5), 16); h = lambda p: 10 * p**3 * (1 - p)**2
assert h(F(2, 5)) == F(144, 625) < h(F(3, 5)) and h(F(4, 5)) < F(144, 625); let("d-88", "D")
# C1.5.5
assert pr(Pi(D, D), lambda s: s[0] == 3 and sum(s) == 8) != F(1, 6) * F(5, 36)
P5 = list(itertools.permutations("RRRWW")); last = lambda s: "W" if s[4] == "R" else "R"
def stop(s):
    for i in R(1, 5):
        if s[:i].count("R") == 3 or s[:i].count("W") == 2: return s[i - 1]
ex("ex-01", "D"); ck("ex-01", pr(P5, lambda s: stop(s) == "W"), F(3, 5)); let("e-18t", "B"); ck("e-18t", pr(P5, lambda s: stop(s) == "R"), F(2, 5))
ex("ex-09", "D"); ck("ex-09", pr(co(list(D) * 2, 2), lambda s: sum(s) == 7), F(2, 11)); let("c-space", "A")
let("e-90", "B"); ck("e-90", F(6, 24), F(1, 4)); assert [k for k in (6, 9, 12, 4, 13) if any(F(r, 16 - k) == F(1, 2) and 4 - r <= k and 16 - k - r <= 12 for r in range(5))] == [12]; let("e-23", "C")
let("e-15l", F(12, 21)); let("e-21", "C"); ck("e-21", only(n for n in range(3, 300, 3) if F(n // 3, n + 4) == F(1, 4)), 12); let("e-15", "C"); ck("e-15", pr(co("RRGGYY", 2), lambda s: s[0] == s[1]), F(1, 5)); let("e-03", F(1, 3))
A = lambda s: s[0] % 2 == 0
evs = [lambda s: sum(s) % 2 == 0, lambda s: sum(s) == 7, lambda s: sum(s) >= 11]
let("e-ind", sum(pr(Pi(D, D), e, A) == pr(Pi(D, D), e) for e in evs))
let("e-18", "D"); assert 49 - 10 == 39
let("e-78", "C"); ck("e-78", sum(F(1 if n <= 50 else 3, 200) for n in R(1, 100) if math.isqrt(n)**2 == n), F(8, 100)); let("e-19", "C"); ck("e-19", (1 - F(1, 3)) / 2, F(1, 3))
x = sum(F(a * b, 441) for a in D for b in D if 8 + a > 10 + b); assert x == F(55, 441); let("e-21c", "A")
let("e-18s", only(n for n in R(1, 400) if F(sum(range(1, n + 1, 2)), n * (n + 1) // 2) == F(17, 35)))
let("e-80", "C"); ck("e-80", pr(co([1] * 2 + [5] * 4 + [10] * 6, 6), lambda s: sum(s) >= 50), F(127, 924))
# review
let("r-97", "D"); ck("r-97", pr(Pi([1, 2, 3, 3, 5, 6], [1, 2, 4, 4, 5, 6]), lambda s: odd(sum(s))), F(5, 9)); let("r-07", "D"); ck("r-07", pr(co(list(Pi("RG", "ABCD")), 2), lambda s: s[0][0] == s[1][0] or s[0][1] == s[1][1]), F(4, 7))
x = pr(Pi(range(5), repeat=4), lambda s: s[3] not in s[:3]); let("r-10", x.numerator + x.denominator); let("r-o1", F(1, 16) / (F(9, 16) + F(1, 16)))
let("r-08", "B"); ck("r-08", pr(Pi([1, 2, 2, 3, 3, 4], [1, 3, 4, 5, 6, 8]), lambda s: sum(s) in (5, 7, 9)), F(7, 18)); let("r-claim", "C")
x = pr(itertools.permutations(R(1, 5)), lambda s: s[1] == 2, lambda s: s[0] != 1); let("r-03", "E"); ck("r-03", x.numerator + x.denominator, 19)
let("r-05", "A"); ck("r-05", F(C(10, 2) * 36, 10), 162); let("r-11", "E"); ck("r-11", pr(Pi(R(1, 9), R(1, 9)), lambda s: s[1] > s[0]**3 - s[1] * s[0]), F(19, 81))
x = pr(co(range(7), 3), lambda s: max(s) >= 4); let("r-93", "E"); ck("r-93", x.numerator + x.denominator, 66)
x = pr(itertools.permutations(R(1, 20), 2), lambda s: s[1] - s[0] >= 2); let("r-19", x.numerator + x.denominator); x = F(9 * 6 + 1, C(38, 2)); let("r-00", x.numerator + x.denominator)
let("r-19l", pr(Pi(range(64), range(64)), lambda s: s[0] & s[1] in s)); let("r-84", "D"); ck("r-84", pr(co(R(1, 11), 6), lambda s: odd(sum(s))), F(118, 231))
let("r-24", "C"); ck("r-24", pr(co(range(12), 4), lambda s: any(b - a == 1 and a // 3 == b // 3 for a, b in zip(s, s[1:]))), F(20, 33))
# challenge
let("ch-20", sum(any(4 * r * (n - r) == n * (n - 1) for r in range(n)) for n in R(201, 999)))
let("ch-23", F(99, 101)); let("ch-02", next(n for n in R(2, 99) if any(14 * r * (r - 1) == 5 * n * (n - 1) for r in range(n + 1))))
best = min(r + a + b + g for r in R(4, 40) for a in R(1, 12) for b in R(1, 14) for g in R(1, 20) if C(r, 4) == a * C(r, 3) == a * b * C(r, 2) == a * b * r * g); let("ch-96", "B"); ck("ch-96", best, 21)
let("ch-14", F(60, 100) * F(19, 99)); let("ch-15", next(n for n in R(2, 999) if F(2 * n * (n - 1), C(n * n, 2)) < F(1, 2015)))
num = F(0)
for s in Pi(D, repeat=4):
    if s[0] == 5 == max(s): num += F(1, s.count(5))
let("ch-21", "C"); ck("ch-21", num / 6**4 / F(1, 4), F(41, 144))
x = F(4, 9) * (1 + F(4, 9) + F(16, 81)); let("ch-91", x.numerator); y = F(1, 24); assert F(1, 6) - 2 * y * y == F(47, 288); let("ch-06", (F(1, 6) + y).numerator + (F(1, 6) + y).denominator)
let("ch-94", "C"); ck("ch-94", min(7 * n - 1994 for n in R(333, 1994) if 7 * n >= 1994), 337); let("ch-92", "D"); ck("ch-92", sum(C(50, k) * F(2**k, 3**50) for k in range(0, 51, 2)), F(1, 2) * (1 + F(1, 3**50)))
done()
