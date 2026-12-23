#!/usr/bin/env python3
"""Independent verification of the Combinatorics & Probability I Review (js/data/curriculum/combinatorics-1/review.js).

The stated conditions are searched directly, not by the written route; the letters are the printed choices equal to
the computed value. common.finish compares the results with the file and with the live answer keys.

usage: python3 tools/curriculum/verify/c1_review.py
"""
import math, sys
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, permutations, product
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
V, R = {}, range


def let(i, value, choices):
    """The letter of the one printed choice equal to the computed value."""
    hits = [c for c, v in zip("ABCDE", choices) if v == value]; assert len(hits) == 1, (i, value, hits); V[i] = hits[0]


issq = lambda n: math.isqrt(n)**2 == n
D6 = R(1, 7)
let("rv-rolls", Q(sum(a >= b for a in D6 for b in D6), 36), (Q(1, 6), Q(5, 12), Q(1, 2), Q(7, 12), Q(5, 6)))
let("rv-digits", sum(n % 5 == 0 and 3 <= n // 100 % 10 < n // 10 % 10 <= 6 for n in R(4000, 6000)), (10, 18, 24, 36, 48))
balls = [c for c, n in enumerate((6, 5, 4, 3, 2, 1)) for _ in R(n)]
sel = [len({balls[i] for i in t}) for t in combinations(R(21), 6)]; V["rv-colors"] = sel.count(6) // sel.count(1); assert sel.count(6) % sel.count(1) == 0
V["rv-cookies"] = sum(sum(t) == 8 for t in product(R(1, 5), repeat=3))
let("rv-tile", Q(sum(issq(n * d) for n in R(1, 11) for d in D6), 60), (Q(1, 10), Q(1, 6), Q(11, 60), Q(1, 5), Q(7, 30)))
w = [(r <= 2, m) for r in D6 for m in (("rrrb" if r <= 2 else "rbb") * 12)[:12]]; V["rv-bags"] = Q(sum(b and m == "b" for b, m in w), sum(m == "b" for b, m in w))
H = [(a, b, c, d) for a, b, c, d in permutations(R(1, 5)) for bird, cat, dog, fish in permutations(R(1, 5)) if c == dog + 1 and b == fish and cat == 1 != a and abs(a - b) != 1]; assert len(H) == 1; V["rv-houses"] = H[0][0]
let("rv-powers", len({sum(t) for t in combinations((-8, -5, -2, 1, 4, 7, 10), 3)}), (35, 21, 20, 15, 13))
n = [n for n in R(1, 500) if 72 * n + 340 == 74 * (n + 4)]; assert n == [22]; V["rv-class"] = Q(sum(i >= 22 and j >= 22 for i, j in combinations(R(26), 2)), math.comb(26, 2))
let("rv-subsets", sum(len(t) == t[0] for k in R(1, 14) for t in combinations(R(13), k)), (256, 136, 108, 144, 156))


def draft(pick, left, want):  # left people in all, want of them still wanted; Schwartz has picks 4, 8 and 10
    if want == 0: return Q(1)
    if pick in (4, 8, 10): return draft(pick + 1, left - 1, want - 1)
    return Q(left - want, left) * draft(pick + 1, left - 1, want) if pick < 10 else Q(0)


V["rv-draft"] = draft(1, 12, 3)
let("rv-dice", Q(sum(max(t) > 4 and sum(x > 2 for x in t) >= 2 for t in product(D6, repeat=4)), 6**4), (Q(2, 3), Q(19, 27), Q(59, 81), Q(61, 81), Q(7, 9)))
let("rv-squares", sum(all({t[i], t[(i + 1) % 4]} != {"r", "b"} for i in R(4)) for t in product("rwb", repeat=4)), (29, 30, 32, 34, 35))
P = R(16); V["rv-hats"] = Q(sum(d != l != h and d & l == d and l & h == l for d in P for l in P for h in P), 16**3)
V["rv-tosses"] = sum(Q(1, 8) * Q(5, 6)**sum(t) for t in product((0, 1), repeat=3))


def seats():
    seen, now = set(), {frozenset()}
    for _ in R(5):
        nxt = set()
        for s in now:
            free = [d for d in R(5) if d not in s]; k = lambda d: (d - 1 in s) + (d + 1 in s); m = min(map(k, free))
            nxt |= {s | {d} for d in free if k(d) == m}
        seen |= nxt; now = nxt
    return len(seen)


let("rv-desks", seats(), (14, 17, 20, 22, 24))
C = [sum((i in t) != (i + 1 in t) for i in R(7)) for t in combinations(R(8), 4)]; V["rv-cards"] = Q(sum(C), len(C))
sq = list(product(R(8), repeat=2)); V["rv-queens"] = Q(sum(a[0] == b[0] or a[1] == b[1] or abs(a[0] - b[0]) == abs(a[1] - b[1]) for a, b in combinations(sq, 2)), 2016)
pr = [t for t in permutations(R(6)) if t[0] < t[1] and t[2] < t[3] and t[4] < t[5]]; X = lambda a, b, c, d: (a < c < b) != (a < d < b)
q = Q(sum(X(*t[:4]) and X(*t[2:]) and X(*t[:2], *t[4:]) for t in pr), len(pr)); V["rv-chords"] = 100 * q.numerator + q.denominator


def walk(x, y, up):
    if (x, y) == (3, 1) or x > 5 or y > 3: return 0
    return 1 if (x, y) == (5, 3) else walk(x + 1, y, 0) + (0 if up else walk(x, y + 1, 1))


V["rv-robot"] = walk(0, 0, 0)
for n in R(1, 11):
    L = [t[0] + t[-1] for k in R(1, n + 1) for t in combinations(R(1, n + 1), k)]; assert sum(L) == (n + 1) * len(L)
let("rv-triples", sum(x * y > z and z * x > y and y * z > x for x, y, z in permutations(R(9), 3)), (36, 84, 186, 336, 486))
tot = 0
for a in combinations(R(1, 10), 3):  # rows as sets: 3!^3 orders inside the rows, all orders of the rows
    rest = [x for x in R(1, 10) if x not in a]
    for b in combinations(rest, 3): s = (sum(a), sum(b), 45 - sum(a) - sum(b)); tot += 6**3 * (min(s) + max(s))
assert tot == 30 * math.factorial(9); V["rv-tables"] = "30*9!"


@lru_cache(None)
def cubes(mask): return 1 if mask == 255 else sum(cubes(mask | 1 << i) for i in R(8) if not mask >> i & 1 and (mask == 0 or any(mask >> (i ^ e) & 1 for e in (1, 2, 4))))


V["rv-cube"] = cubes(0)
g = lambda n: [tuple(t.count(i) for i in R(3)) for t in product(R(3), repeat=n)]; good = 0
for a in g(4):
    for b in g(3):
        for c in g(2): m = sorted(a + b + c + (1,)); good += m[-1] > m[-2] and max(a) == m[-1]
let("rv-buckets", Q(good, 3**9), [Q(k, 243) for k in (97, 89, 93, 95, 91)])


def once(p):
    """Is there a way to sort p with at most one swap that moves 4? (Search over positions and the crossing number.)"""
    i = p.index(4); ok = lambda left: sorted(left) == [1, 2, 3]
    return ok(p[:i]) or any(ok(p[:i] + (x,)) for x in p[i + 1:]) or any(ok([y for y in p[:i] if y != x]) for x in p[:i])


# the same by brute force over all states (ordering, swaps of 4 so far) for the smaller case 1..5 with 3 in the middle
def brute(n, c):
    goal = tuple(R(1, n + 1)); seen = {(goal, 0)}; todo = [(goal, 0)]
    while todo:
        p, k = todo.pop()
        for i in R(n - 1):
            q = list(p); q[i], q[i + 1] = q[i + 1], q[i]; j = k + (c in (p[i], p[i + 1])); s = (tuple(q), j)
            if j <= 1 and s not in seen: seen.add(s); todo.append(s)
    return len({p for p, k in seen})


V["rv-four"] = sum(once(p) for p in permutations(R(1, 8))); assert brute(7, 4) == V["rv-four"]
S = lambda a, b, s: sum(1 <= s - x <= b for x in R(1, a + 1))
let("rv-faces", min(a + b for a in R(6, 40) for b in R(a, 40) if 4 * S(a, b, 7) == 3 * S(a, b, 10) and 12 * S(a, b, 12) == a * b), (16, 17, 18, 19, 20))
V["rv-lines"] = len({frozenset((a, a + p, a + q, a + p + q)) for a in R(1, 11) for p in R(1, 10) for q in R(1, 10) if p != q and a + p + q <= 10})


def rooks():
    """Row by row: a row holds one rook, or two; a column that already has a rook in it can take one more, if both are alone in their rows."""
    best = {}
    def go(r, col, n):  # col: 0 empty, 1 one rook that may still get a partner, 2 full
        if r == 6: best[n] = best.get(n, 0) + 1; return
        go(r + 1, col, n)
        for c in R(6):
            if col[c] < 2: go(r + 1, col[:c] + (col[c] + 1,) + col[c + 1:], n + 1)
        for c, d in combinations(R(6), 2):
            if col[c] == col[d] == 0: go(r + 1, tuple(2 if i in (c, d) else x for i, x in enumerate(col)), n + 2)
    go(0, (0,) * 6, 0); return best[max(best)] if max(best) == 8 else 0


V["rv-rooks"] = rooks()
N = 200; mid = [Q(2 * i + 1, 2 * N) for i in R(N)]  # midpoint rule; the exact values follow from the limit
near = sum(1 - x * y for x in mid for y in mid) / N**2; opp = sum(abs(1 - x - y) for x in mid for y in mid) / N**2
val = Q(2, 3) * near + Q(1, 3) * opp; f = val.limit_denominator(50); assert abs(val - f) < Q(1, 10**4); V["rv-cookie"] = f
finish("combinatorics-1/review", V, {"rv-mirror"})
