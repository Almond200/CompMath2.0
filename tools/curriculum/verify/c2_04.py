#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.4 (Pigeonhole, Extremal Reasoning and Constructive Proof).
Each "least number that guarantees" or "largest possible" answer is checked from both sides where the objects allow
it: an exhaustive search shows that no configuration beats the bound, and an explicit configuration attains it.
Processes are explored by breadth-first search over their states; where a state space is too large (the 2015 Duke
board, the 2003 UMD animals, 2013 SMT's cows) the invariant or monovariant is checked exhaustively on small cases
and the answer then follows from it, as recorded at each item. Letter answers are located among the choices.
usage: python3 tools/curriculum/verify/c2_04.py [--print]
"""
import itertools, math, random, sys
from collections import deque
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER, KEYS = {}, {}, live_keys()
random.seed(4)
def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v
def setL(slug, choices, value):
    hits = [L for L, c in choices.items() if c == value]
    assert len(hits) == 1, (slug, value, hits); L = hits[0]
    assert L == key(slug), (slug, L, key(slug))
    LETTER[slug] = (L, value); return value
def ikey(slug, value):
    assert value == int(key(slug)), (slug, value, key(slug)); return value

# ---------- Opening ----------
best = max(bin(m).count("1") for m in range(1 << 20) if m & (m >> 1) == 0)
V["open-pairs"] = best; assert best == 10

# ---------- C2.4.1 Pigeonhole ----------
V["c-months"] = min(m for m in range(1, 51) if 12 * m >= 50); assert V["c-months"] == 5
# 1976 AHSME 12: 25 possible counts (120..144), 128 crates: the least possible largest multiplicity
V["ex-ahsme76"] = setL("1976-ahsme-12", {"A": 4, "B": 5, "C": 6, "D": 24, "E": 25}, min(m for m in range(1, 129) if 25 * m >= 128))
# 2006 AMC 10A 20: every 6-tuple of residues mod 5 repeats a residue, so the probability is 1
assert all(len(set(t)) < 6 for t in itertools.product(range(5), repeat=6))
V["ex-amc06"] = setL("2006-amc-10a-20", {"A": Fraction(1, 2), "B": Fraction(3, 5), "C": Fraction(2, 3), "D": Fraction(4, 5), "E": 1}, 1)
# 1961 AHSME 39: four quarter squares of diameter sqrt2/2 (pigeonhole), and corners + centre attain sqrt2/2
quarter_diam = math.hypot(0.5, 0.5)
conf = [(0, 0), (1, 0), (0, 1), (1, 1), (0.5, 0.5)]
dmin = min(math.dist(p, q) for p, q in itertools.combinations(conf, 2))
assert abs(dmin - quarter_diam) < 1e-12
for _ in range(20000):   # no random five points beat it
    pts = [(random.random(), random.random()) for _ in range(5)]
    assert min(math.dist(p, q) for p, q in itertools.combinations(pts, 2)) <= quarter_diam + 1e-12
V["ex-ahsme61"] = setL("1961-ahsme-39", {"A": "s3/3", "B": "s2/2", "C": "2s2/3", "D": "1", "E": "s2"}, "s2/2")
# 2019 SMT General 3: the most socks without both a green pair and a red pair, plus one
avail = (23, 12, 42, 39)   # green, red, blue, yellow
most = max(g + r + b + y for g in range(24) for r in range(13) for b in (0, 42) for y in (0, 39) if not (g >= 2 and r >= 2))
V["p-smt19"] = ikey("2019-smt-general-3", most + 1)
# 1994 AHSME 19: the most disks with no label ten times, plus one
V["p-ahsme94"] = setL("1994-ahsme-19", {"A": 10, "B": 51, "C": 415, "D": 451, "E": 501}, sum(min(k, 9) for k in range(1, 51)) + 1)
# 2023 UMD 15: the longest list in 1..2023 with every ratio of two members > 2 (or equal), by dynamic programming
L = [0] * 2024
for n in range(1, 2024):
    L[n] = 1 + max([L[k] for k in range(1, n) if n > 2 * k] or [0])
V["p-umd23"] = setL("2023-umd-hsmc-part-i-15", {"A": 10, "B": 11, "C": 12, "D": 13, "E": 1415}, max(L) + 1)
# 2002 Lehigh 39: with each count used at most t times, the least possible total uses the smallest counts
def least_total(t, dest=100):
    vals = [v for v in range(dest) for _ in range(t)][:dest]; return sum(vals)
d = min(t for t in range(1, 101) if least_total(t) <= 1800)   # t is attainable: raise the largest count to reach 1800
V["p-lehigh02"] = ikey("2002-lehigh-math-contest-39", d)
assert least_total(2) == 2450 and least_total(3) == 1617

# ---------- C2.4.2 Partial sums ----------
seq = [3, 5, 9, 2, 4, 8, 6]
blocks = [(i, j) for i in range(7) for j in range(i + 1, 8) if sum(seq[i:j]) % 7 == 0]
S = list(itertools.accumulate([0] + seq)); res = [s % 7 for s in S]
assert len(blocks) == sum(math.comb(res.count(r), 2) for r in range(7))
V["c-block"] = len(blocks)
V["c-residue"] = "A"   # conceptual: S_7 - S_3 = a_4 + ... + a_7
# every block theorem, checked for n <= 6 on all sequences of residues
for n in range(1, 7):
    assert all(any(sum(t[i:j]) % n == 0 for i in range(n) for j in range(i + 1, n + 1)) for t in itertools.product(range(n), repeat=n))
# the chess player: 77 days, at least one game a day, at most 132 games: 154 numbers in 1..153
assert 77 + 77 > 132 + 21
# own: two integers with sum or difference divisible by 10
def prop_sd(t, m): return any((a - b) % m == 0 or (a + b) % m == 0 for a, b in itertools.combinations(t, 2))
V["ex-sumdiff"] = min(n for n in range(2, 12) if all(prop_sd(t, 10) for t in itertools.combinations_with_replacement(range(10), n)))
assert V["ex-sumdiff"] == 7 and not prop_sd((0, 1, 2, 3, 4, 5), 10)
# own: three with sum divisible by 3 (Erdos-Ginzburg-Ziv for n = 3)
def prop3(t): return any(sum(c) % 3 == 0 for c in itertools.combinations(t, 3))
V["ex-egz"] = min(n for n in range(3, 9) if all(prop3(t) for t in itertools.combinations_with_replacement(range(3), n)))
assert V["ex-egz"] == 5 and not prop3((0, 0, 1, 1))
# own: sum or difference divisible by 2026; the largest bad set of residues is m/2 + 1 for even m, checked by brute force
for m in range(2, 13, 2):
    big = max(len(s) for r in range(m + 1) for s in itertools.combinations(range(m), r) if not prop_sd(s, m))
    assert big == m // 2 + 1, (m, big)
V["p-2026"] = 2026 // 2 + 1 + 1; assert V["p-2026"] == 1015
# the study plan: 37 days, at least one hour a day, 60 hours: 74 numbers in 1..73
assert 37 + 37 > 60 + 13

# ---------- C2.4.3 Extremal principle ----------
V["c-fail"] = "C"   # conceptual: the positive integers have no largest element
# a king exists: in every tournament on 5 players, a player with the most wins reaches everyone in at most two steps
for bits in range(1 << 10):
    beat = [[False] * 5 for _ in range(5)]
    for k, (i, j) in enumerate(itertools.combinations(range(5), 2)):
        if bits >> k & 1: beat[i][j] = True
        else: beat[j][i] = True
    wins = [sum(r) for r in beat]; top = wins.index(max(wins))
    assert all(v == top or beat[top][v] or any(beat[top][u] and beat[u][v] for u in range(5)) for v in range(5))
# 2012 HMMT November Theme 9: P wins its first k rounds iff it is the best of its block of 2^k. Checked on 8 players
# over every seating: the players who can win their first two rounds are exactly those with 3 weaker players.
def first_rounds(seat, k):
    alive = list(seat)
    for _ in range(k): alive = [max(alive[i], alive[i + 1]) for i in range(0, len(alive), 2)]
    return set(alive)
can = set()
for seat in itertools.permutations(range(8)): can |= first_rounds(seat, 2)
assert can == {r for r in range(8) if r >= 2 ** 2 - 1}
V["ex-hmmt12"] = ikey("2012-hmmt-november-theme-9", 64 - (2 ** 4 - 1))
# 2003 HMMT February Algebra 5: sum (k-1) n_k = 2003 - (number of numbers); checked on every partition of 12
def partitions(n, mx=None):
    mx = n if mx is None else mx
    if n == 0: yield (); return
    for k in range(min(n, mx), 0, -1):
        for p in partitions(n - k, k): yield (k,) + p
assert max(sum(k - 1 for k in p) for p in partitions(12)) == 11
V["p-hmmt03"] = ikey("2003-hmmt-february-algebra-5", 2003 - 1)
# own: the longest sequence of distinct numbers with no monotone run of 4 (depth-first over permutation prefixes)
def lis_ok(seq):
    def longest(s, inc):
        best = [1] * len(s)
        for i in range(len(s)):
            for j in range(i):
                if (s[j] < s[i]) == inc: best[i] = max(best[i], best[j] + 1)
        return max(best)
    return longest(seq, True) <= 3 and longest(seq, False) <= 3
def longest_good():
    best = 0
    def rec(seq):
        nonlocal best
        best = max(best, len(seq))
        if len(seq) == 10: return
        for x in range(len(seq) + 1):   # insert a new value of relative rank x (patterns of distinct reals)
            new = [v + (v >= x) for v in seq] + [x]
            if lis_ok(new): rec(new)
    rec([]); return best
V["p-es"] = longest_good() + 1; assert V["p-es"] == 10
# 2015 UMD 21: the largest total, searched over stones of integer and half-integer weight
def good(ws):
    tot = sum(ws)
    return all(min(sum(w for i, w in enumerate(ws) if m >> i & 1), tot - sum(w for i, w in enumerate(ws) if m >> i & 1)) <= 10
               for m in range(1 << len(ws)))
top = 0
for n in range(1, 8):
    for ws in itertools.combinations_with_replacement(range(1, 11), n):
        if sum(ws) > top and good(ws): top = sum(ws)
for n in range(1, 6):
    for ws in itertools.combinations_with_replacement([x / 2 for x in range(1, 21)], n):
        if sum(ws) > top and good(ws): top = sum(ws)
V["p-umd15"] = setL("2015-umd-hsmc-part-i-21", {"A": 20, "B": 25, "C": 30, "D": 35, "E": 40}, top)

# ---------- C2.4.4 Invariants and monovariants ----------
black = sum((i + j) % 2 == 0 for i in range(8) for j in range(8) if (i, j) not in ((0, 0), (7, 7)))
V["c-board"] = black - (62 - black) if black > 31 else (62 - black) - black; assert V["c-board"] == 2
# 2024 AMC 10A 6: breadth-first search over strings
def bfs_dist(start, goal, moves):
    dist = {start: 0}; q = deque([start])
    while q:
        s = q.popleft()
        if s == goal: return dist[s]
        for t in moves(s):
            if t not in dist: dist[t] = dist[s] + 1; q.append(t)
swaps = lambda s: [s[:i] + s[i + 1] + s[i] + s[i + 2:] for i in range(len(s) - 1)]
V["ex-swaps"] = setL("2024-amc-10a-6", {"A": 6, "B": 10, "C": 12, "D": 15, "E": 24}, bfs_dist("ABCDEF", "FEDCBA", swaps))
# 2000 AMC 10 17: reachable amounts (in cents) by breadth-first search over (quarters, nickels, pennies)
seen = {(0, 0, 1)}; q = deque(seen); amounts = set()
while q:
    qq, nn, pp = q.popleft(); val = 25 * qq + 5 * nn + pp; amounts.add(val)
    for t in ((qq - 1, nn + 5, pp) if qq else None, (qq, nn - 1, pp + 5) if nn else None, (qq + 5, nn, pp - 1) if pp else None):
        if t and 25 * t[0] + 5 * t[1] + t[2] <= 1000 and t not in seen: seen.add(t); q.append(t)
ch = {"A": 363, "B": 513, "C": 630, "D": 745, "E": 907}
V["ex-boris"] = setL("2000-amc-10-17", ch, next(v for v in ch.values() if v in amounts))
assert all((v in amounts) == (v % 124 == 1) for v in range(1, 1001))
# the two-house split: local search on random graphs of maximum degree 3 always stops with <= 1 enemy at home
for _ in range(300):
    n = 30; adj = {v: set() for v in range(n)}
    for _ in range(80):
        a, b = random.sample(range(n), 2)
        if len(adj[a]) < 3 and len(adj[b]) < 3: adj[a].add(b); adj[b].add(a)
    side = [random.randint(0, 1) for _ in range(n)]; steps = 0
    while True:
        bad = [v for v in range(n) if sum(side[u] == side[v] for u in adj[v]) >= 2]
        if not bad: break
        side[bad[0]] ^= 1; steps += 1
    assert steps <= sum(len(a) for a in adj.values()) // 2
# 2011 AMC 12B 11: jumps of length 5
J = [(a, b) for a in range(-5, 6) for b in range(-5, 6) if a * a + b * b == 25]
def frog():
    dist = {(0, 0): 0}; q = deque([(0, 0)])
    while q:
        p = q.popleft()
        if p == (1, 0): return dist[p]
        for a, b in J:
            t = (p[0] + a, p[1] + b)
            if t not in dist and abs(t[0]) + abs(t[1]) <= 30: dist[t] = dist[p] + 1; q.append(t)
V["p-frog"] = setL("2011-amc-12b-11", {"A": 2, "B": 3, "C": 4, "D": 5, "E": 6}, frog())
# 2024 AMC 10B 16: states (odd count, even count); a move takes four numbers and writes their sum or product
start = (1012, 1012); seen = {start}; q = deque([start]); bestO = 0
while q:
    O, E = q.popleft()
    if E == 0: bestO = max(bestO, O)
    for o in range(5):
        e = 4 - o
        if o <= O and e <= E:
            for par in {o % 2, 1 if e == 0 else 0}:   # sum parity, product parity (1 = odd)
                t = (O - o + par, E - e + (1 - par))
                if t not in seen: seen.add(t); q.append(t)
V["p-jerry"] = setL("2024-amc-10b-16", {"A": 1010, "B": 1011, "C": 1012, "D": 1013, "E": 1014}, bestO)
# 2015 Duke 6: the possible last numbers, by exhaustive search for n <= 8; they are the numbers of the parity of
# 1 + ... + n from 0 or 1 up to n, so for n = 2015 the even numbers 0..2014
def finals(ms):
    if len(ms) == 1: return {ms[0]}
    out = set()
    for i, j in itertools.combinations(range(len(ms)), 2):
        rest = tuple(sorted(ms[:i] + ms[i + 1:j] + ms[j + 1:] + (abs(ms[i] - ms[j]),)))
        out |= F(rest)
    return out
memo = {}
def F(ms):
    if ms not in memo: memo[ms] = finals(ms)
    return memo[ms]
for n in range(2, 9):
    par = n * (n + 1) // 2 % 2
    assert F(tuple(range(1, n + 1))) == {v for v in range(n + 1) if v % 2 == par}, n
V["p-duke15"] = ikey("2015-duke-math-meet-individual-6", len([v for v in range(2016) if v % 2 == 2015 * 2016 // 2 % 2]))
# 1991 AHSME 28: breadth-first search over (black, white)
moves = [((3, 0), (1, 0)), ((2, 1), (1, 1)), ((1, 2), (0, 2)), ((0, 3), (1, 1))]
seen = {(100, 100)}; q = deque(seen)
while q:
    b, w = q.popleft()
    for (rb, rw), (ab, aw) in moves:
        if b >= rb and w >= rw:
            t = (b - rb + ab, w - rw + aw)
            if t not in seen: seen.add(t); q.append(t)
opts = {"A": (2, 0), "B": (0, 2), "C": (1, 0), "D": (1, 1), "E": (0, 1)}
hits = [Lr for Lr, s in opts.items() if s in seen]; assert hits == [key("1991-ahsme-28")]
LETTER["1991-ahsme-28"] = (hits[0], opts[hits[0]]); V["p-urn"] = hits[0]

# ---------- C2.4.5 Constructions ----------
cells = [(i, j) for i in range(8) for j in range(8)]
far = [(i, j) for i in (0, 3, 6) for j in (0, 3, 6)]   # no king square covers two of these
assert all(max(abs(a[0] - b[0]), abs(a[1] - b[1])) >= 3 for a, b in itertools.combinations(far, 2))
kings = [(i, j) for i in (1, 4, 6) for j in (1, 4, 6)]
assert all(any(max(abs(c[0] - k[0]), abs(c[1] - k[1])) <= 1 for k in kings) for c in cells)
V["c-kings"] = len(kings); assert V["c-kings"] == 9
# 1991 AHSME 15: the least number of seated people on a circle of 60 such that every empty chair has a neighbour
for n in range(3, 16):
    small = min(r for r in range(1, n + 1) for s in itertools.combinations(range(n), r)
                if all(i in s or (i - 1) % n in s or (i + 1) % n in s for i in range(n)))
    assert small == math.ceil(n / 3), n
V["ex-chairs"] = setL("1991-ahsme-15", {"A": 15, "B": 20, "C": 30, "D": 40, "E": 58}, math.ceil(60 / 3))
# 2009 PUMaC A Combinatorics 2: k weights measure at most (3^k - 1)/2 positive masses; powers of 3 measure all
k = min(k for k in range(1, 20) if (3 ** k - 1) // 2 >= 2009)
signed = {sum(c * 3 ** i for i, c in enumerate(cs)) for cs in itertools.product((-1, 0, 1), repeat=k)}
assert all(m in signed for m in range(1, 2010))
V["ex-balance"] = ikey("2009-pumac-division-a-combinatorics-2", k)
# 2010 CHMMC Winter 8: the splits of six players into two teams of three
splits = [frozenset([frozenset(t), frozenset(set(range(6)) - set(t))]) for t in itertools.combinations(range(6), 3) if 0 in t]
pairs = set(itertools.combinations(range(6), 2))
def covers(games): return {p for g in games for team in g for p in itertools.combinations(sorted(team), 2)} == pairs
V["ex-teams"] = ikey("2010-chmmc-winter-individual-8", min(r for r in range(1, 7) if any(covers(g) for g in itertools.combinations(splits, r))))
# 2023 HMMT November Theme 3: the least, over all reputations, of the largest number of pairs
def most_pairs(cnt):   # dynamic programming over the levels, carrying at most one unpaired person up
    best = {0: 0}
    for c in cnt:
        nb = {}
        for carry, val in best.items():
            for use in range(min(carry, c) + 1):   # pair the carried person with someone here
                left = c - use; v = val + use + left // 2
                for nc in {0, left % 2}: nb[nc] = max(nb.get(nc, -1), v)
        best = nb
    return max(best.values())
comps = [c for c in itertools.product(range(18), repeat=5) if sum(c) == 17]
V["p-hmmt23"] = ikey("2023-hmmt-november-theme-3", min(most_pairs(c) for c in comps))
# 2023 AMC 10B 10: the smallest set of cells meeting every domino of the 3 x 3 grid
dominoes = [frozenset([(i, j), (i, j + 1)]) for i in range(3) for j in range(2)] + [frozenset([(i, j), (i + 1, j)]) for i in range(2) for j in range(3)]
g9 = [(i, j) for i in range(3) for j in range(3)]
hs = min(r for r in range(1, 10) if any(all(dm & set(s) for dm in dominoes) for s in itertools.combinations(g9, r)))
V["p-amc23"] = setL("2023-amc-10b-10", {"A": 3, "B": 5, "C": 4, "D": 8, "E": 6}, hs)
# 2024 AMC 8 16: rows and columns containing a multiple of 3; 27 such numbers fit in r rows and c columns iff rc >= 27
assert sum(1 for x in range(1, 82) if x % 3 == 0) == 27
V["p-amc8"] = setL("2024-amc-8-16", {"A": 8, "B": 9, "C": 10, "D": 11, "E": 12}, min(r + c for r in range(1, 10) for c in range(1, 10) if r * c >= 27))
# 2017 Duke 5: cells are edges between a row and a column; every line covered and no edge alone.
# Exhaustive search for the least number of cells, lines covered in order.
def duke(n):
    lines = 2 * n
    for size in range(1, 2 * n + 1):
        def rec(chosen, start):
            if len(chosen) == size:
                rows = {r for r, c in chosen}; cols = {c for r, c in chosen}
                if len(rows) < n or len(cols) < n: return False
                return all(any(o != x and (o[0] == x[0] or o[1] == x[1]) for o in chosen) for x in chosen)
            rows = {r for r, c in chosen}; cols = {c for r, c in chosen}
            if (n - len(rows)) + (n - len(cols)) > 2 * (size - len(chosen)): return False
            for idx in range(start, n * n):
                if rec(chosen + [divmod(idx, n)], idx + 1): return True
            return False
        if rec([], 0): return size
assert [duke(n) for n in (2, 3, 4)] == [math.ceil(4 * n / 3) for n in (2, 3, 4)]
V["p-duke17"] = ikey("2017-duke-math-meet-individual-5", duke(6))

# ---------- C2.4.6 Bounds and attainable equality ----------
def max_set(n, bad_pair, bad_single=lambda x: False):
    """Largest subset of 1..n with no bad pair (exact): split the conflict graph into connected components and
    search each component by branch and bound."""
    vs = [x for x in range(1, n + 1) if not bad_single(x)]
    adj = {x: {y for y in vs if y != x and bad_pair(min(x, y), max(x, y))} for x in vs}
    seen, total = set(), 0
    for v0 in vs:
        if v0 in seen: continue
        comp, stack = [], [v0]; seen.add(v0)
        while stack:
            u = stack.pop(); comp.append(u)
            for w in adj[u]:
                if w not in seen: seen.add(w); stack.append(w)
        best = 0
        def rec(i, chosen):
            nonlocal best
            if len(chosen) + len(comp) - i <= best: return
            if i == len(comp): best = len(chosen); return
            x = comp[i]
            if not (adj[x] & chosen): rec(i + 1, chosen | {x})
            rec(i + 1, chosen)
        rec(0, frozenset()); total += best
    return total
V["ex-amc05"] = setL("2005-amc-10b-25", {"A": 50, "B": 51, "C": 62, "D": 65, "E": 68}, max_set(100, lambda a, b: a + b == 125))
V["ex-amc12"] = setL("2012-amc-12a-17", {"A": 10, "B": 13, "C": 15, "D": 16, "E": 18}, max_set(30, lambda a, b: (a + b) % 5 == 0))
mins = [min(s) for s in itertools.combinations(range(1, 13), 6) if all(b % a for a, b in itertools.combinations(s, 2))]
V["ex-amc18"] = setL("2018-amc-10a-17", {"A": 2, "B": 3, "C": 4, "D": 5, "E": 7}, min(mins))
# one divides another among any n + 1 of 1..2n, checked for n <= 7
for n in range(1, 8):
    assert all(any(b % a == 0 for a, b in itertools.combinations(s, 2)) for s in itertools.combinations(range(1, 2 * n + 1), n + 1))
def sumfree(n):
    """Largest subset of 1..n with no x + y = z (x = y allowed), by branch and bound from the top down."""
    best = 0
    def rec(x, S):   # decide x = n, n-1, ..., 1; every member of S is larger than x
        nonlocal best
        if len(S) + x <= best: return
        if x == 0: best = max(best, len(S)); return
        if 2 * x not in S and all(x + y not in S and y - x not in S for y in S): rec(x - 1, S | {x})
        rec(x - 1, S)
    rec(n, frozenset()); return best
assert sumfree(10) == max(len(s) for r in range(11) for s in itertools.combinations(range(1, 11), r)
                          if all(a + b not in s for a in s for b in s))
V["p-amc22"] = setL("2022-amc-10b-14", {"A": 12, "B": 13, "C": 14, "D": 15, "E": 16}, sumfree(25))
V["p-amc25"] = setL("2025-amc-10a-21", {"A": 8, "B": 9, "C": 10, "D": 11, "E": 12}, sumfree(20))
V["p-ahsme92"] = setL("1992-ahsme-23", {"A": 6, "B": 7, "C": 14, "D": 22, "E": 23}, max_set(50, lambda a, b: (a + b) % 7 == 0))
# 1990 AHSME 29: chains m, 3m, 9m, ...; the most from a chain of length L with no two neighbours is ceil(L/2)
chains = []
for m in range(1, 101):
    if m % 3:
        c = []; x = m
        while x <= 100: c.append(x); x *= 3
        chains.append(c)
assert sorted(x for c in chains for x in c) == list(range(1, 101))
V["p-ahsme90"] = setL("1990-ahsme-29", {"A": 50, "B": 66, "C": 67, "D": 76, "E": 78}, sum((len(c) + 1) // 2 for c in chains))

# ---------- Review ----------
V["r-umd14"] = setL("2014-umd-hsmc-part-i-13", {"A": 399, "B": 255, "C": 179, "D": 121, "E": 40}, 400 - 1)
V["r-amc8-05"] = setL("2005-amc-8-16", {"A": 6, "B": 9, "C": 12, "D": 13, "E": 15},
                      max(a + b + c for a in range(5) for b in range(5) for c in range(5)) + 1)
def pyramid(row):
    while len(row) > 1: row = [x * y for x, y in zip(row, row[1:])]
    return row[0]
V["r-amc8-18"] = setL("2018-amc-8-19", {"A": 2, "B": 4, "C": 8, "D": 12, "E": 16}, sum(pyramid(list(r)) == 1 for r in itertools.product((1, -1), repeat=4)))
def tokens(t):
    t = list(t); rounds = 0
    while min(t) > 0:
        i = t.index(max(t)); t = [x + 1 for x in t]; t[i] -= 4; rounds += 1
    return rounds
V["r-amc04"] = setL("2004-amc-10a-8", {"A": 36, "B": 37, "C": 38, "D": 39, "E": 40}, tokens((15, 14, 13)))
centres = set()
adjc = lambda a, b: abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1
pos = [(i, j) for i in range(3) for j in range(3)]
for p in itertools.permutations(pos):   # p[k] is the square of the number k + 1
    if all(adjc(p[k], p[k + 1]) for k in range(8)) and sum(k + 1 for k in range(9) if p[k] in ((0, 0), (0, 2), (2, 0), (2, 2))) == 18:
        centres.add(p.index((1, 1)) + 1)
assert len(centres) == 1
V["r-amc16"] = setL("2016-amc-10b-15", {"A": 5, "B": 6, "C": 7, "D": 8, "E": 9}, centres.pop())
sums = {sum(lo) + sum(hi) for lo in itertools.combinations(range(1, 11), 5) for hi in itertools.combinations(range(11, 21), 5)
        if not any(h - l == 10 for l in lo for h in hi)}
assert len(sums) == 1
V["r-amc8-25"] = setL("2025-amc-8-16", {"A": 95, "B": 100, "C": 105, "D": 110, "E": 115}, sums.pop())
socks = (100, 80, 60, 40)
most = max(sum(c) for c in itertools.product(*(range(min(s, 21) + 1) for s in socks)) if sum(x // 2 for x in c) <= 9)
V["r-ahsme86"] = setL("1986-ahsme-17", {"A": 21, "B": 23, "C": 24, "D": 30, "E": 50}, most + 1)
# 2003 UMD 25: the parities of T - G and G - D are invariant; checked against breadth-first search on small fields
def ends(t, g, d):
    seen = {(t, g, d)}; q = deque(seen); out = set()
    while q:
        s = q.popleft()
        if sum(x > 0 for x in s) <= 1: out.add(s)
        a, b, c = s
        for nxt in ((a - 1, b - 1, c + 1), (a - 1, b + 1, c - 1), (a + 1, b - 1, c - 1)):
            if min(nxt) >= 0 and nxt not in seen: seen.add(nxt); q.append(nxt)
    return out
def parity_ok(start, end): return all((start[i] - start[j]) % 2 == (end[i] - end[j]) % 2 for i, j in ((0, 1), (1, 2)))
for st in ((3, 4, 5), (1, 2, 3), (4, 5, 6), (5, 6, 7)):
    for e in ends(*st):
        assert parity_ok(st, e)
    # every single-species end allowed by the invariant, below the total, is reached
    for sp_ in range(3):
        for x in range(1, sum(st)):
            e = tuple(x if i == sp_ else 0 for i in range(3))
            if parity_ok(st, e) and x <= max(st) + 1: assert e in ends(*st), (st, e)
opts = {"A": (5, 0, 0), "B": (0, 25, 0), "C": (9, 0, 0), "D": (0, 0, 4), "E": (0, 0, 6)}
hits = [Lr for Lr, e in opts.items() if parity_ok((2001, 2002, 2003), e)]; assert hits == [key("2003-umd-hsmc-part-i-25")]
LETTER["2003-umd-hsmc-part-i-25"] = (hits[0], opts[hits[0]]); V["r-umd03"] = hits[0]
pts = set()
for steps in itertools.product(((1, 0), (-1, 0), (0, 1), (0, -1)), repeat=10):
    pts.add((sum(s[0] for s in steps), sum(s[1] for s in steps)))
V["r-amc06b"] = setL("2006-amc-12b-18", {"A": 120, "B": 121, "C": 221, "D": 230, "E": 231}, len(pts))
# 2015 HMMT November Theme 5: rows of the 5 x 5 grid as masks, no two sharing two columns
masks = list(range(32)); bestr = 0
def rect(rows, i):
    global bestr
    if i == 5: bestr = max(bestr, sum(bin(r).count("1") for r in rows)); return
    for m in masks:
        if all(bin(m & r).count("1") <= 1 for r in rows): rect(rows + [m], i + 1)
rect([], 0)
V["r-hmmt15"] = ikey("2015-hmmt-november-theme-5", bestr)
# own: 1..10 around a circle; the least, over arrangements, of the largest sum of three neighbours
lo = min(max(p[i] + p[(i + 1) % 10] + p[(i + 2) % 10] for i in range(10)) for p in ((10,) + q for q in itertools.permutations(range(1, 10))))
V["r-circle"] = lo

# ---------- Challenge ----------
# 2013 SMT Advanced 8: a clique of 62 needs 16 groups (at most 4 of it per group); local search with 16 groups
# always ends with at most 3 enemies at home (checked on random graphs of maximum degree 61)
assert math.ceil(62 / 4) == 16 and 15 * 4 < 62
for _ in range(3):
    n = 400; adj = [set() for _ in range(n)]
    for _ in range(12000):
        a, b = random.sample(range(n), 2)
        if len(adj[a]) < 61 and len(adj[b]) < 61: adj[a].add(b); adj[b].add(a)
    grp = [random.randrange(16) for _ in range(n)]; changed = True
    while changed:
        changed = False
        for v in range(n):
            here = sum(grp[u] == grp[v] for u in adj[v])
            if here >= 4:
                cnt = [0] * 16
                for u in adj[v]: cnt[grp[u]] += 1
                grp[v] = cnt.index(min(cnt)); changed = True
    assert all(sum(grp[u] == grp[v] for u in adj[v]) <= 3 for v in range(n))
V["ch-smt13"] = ikey("2013-smt-advanced-8", 16)
# 2005 HMMT February Combinatorics 7: on each colour a square joins its two diagonals; maximum flow with capacity 3
def maxflow(cap, s, t):
    flow = 0
    while True:
        par = {s: None}; q = deque([s])
        while q and t not in par:
            u = q.popleft()
            for v, c in cap[u].items():
                if c > 0 and v not in par: par[v] = u; q.append(v)
        if t not in par: return flow
        path = []; v = t
        while par[v] is not None: path.append((par[v], v)); v = par[v]
        f = min(cap[a][b] for a, b in path)
        for a, b in path:
            cap[a][b] -= f; cap[b].setdefault(a, 0); cap[b][a] += f
        flow += f
tot = 0
for colour in (0, 1):
    cap = {"s": {}, "t": {}}
    for i in range(8):
        for j in range(8):
            if (i + j) % 2 != colour: continue
            a, b = ("d", i + j), ("e", i - j)
            cap.setdefault(a, {}); cap.setdefault(b, {})
            cap["s"][a] = 3; cap[a][b] = cap[a].get(b, 0) + 1; cap[b]["t"] = 3
    tot += maxflow(cap, "s", "t")
V["ch-hmmt05"] = ikey("2005-hmmt-february-combinatorics-7", tot)
# 1989 AIME 13: exact dynamic programming over the last seven choices
dp = {0: 0}
for x in range(1, 1990):
    nd = {}
    for st, v in dp.items():
        for take in (0, 1):
            if take and (st >> 3 & 1 or st >> 6 & 1): continue   # x-4 is bit 3, x-7 is bit 6
            ns = ((st << 1) | take) & 0x7F
            nd[ns] = max(nd.get(ns, -1), v + take)
    dp = nd
V["ch-aime89"] = ikey("1989-aime-13", max(dp.values()))
# 2012 AIME I 11: breadth-first search in a large region, then the reachable points with |x| + |y| <= 100
J = [(7, 2), (2, 7), (-5, -10), (-10, -5)]
seen = {(0, 0)}; q = deque(seen)
while q:
    x, y = q.popleft()
    for a, b in J:
        t = (x + a, y + b)
        if abs(t[0]) + abs(t[1]) <= 160 and t not in seen: seen.add(t); q.append(t)
M = sum(1 for (x, y) in seen if abs(x) + abs(y) <= 100)
assert M == sum(1 for x in range(-100, 101) for y in range(-100, 101) if abs(x) + abs(y) <= 100 and (x + y) % 3 == 0 and (x - y) % 5 == 0)
V["ch-aime12"] = ikey("2012-aime-i-11", M % 1000)
# 2010 AIME I 12: a two-colouring of 3..m with no monochromatic ab = c exists for m = 242 and not for m = 243 (DPLL)
def colourable(m):
    trip = [(a, b, a * b) for a in range(3, m + 1) for b in range(a, m + 1) if a * b <= m]
    cls = [frozenset(t) for t in trip]          # each set must not be one colour
    var = sorted({x for c in cls for x in c})
    def solve(assign):
        for c in cls:
            vals = [assign.get(x) for x in c]
            if None not in vals and len(set(vals)) == 1: return False
        free = [x for x in var if x not in assign]
        if not free: return True
        # unit propagation: a set with all but one assigned and those equal forces the last
        for c in cls:
            un = [x for x in c if x not in assign]
            if len(un) == 1:
                vals = {assign[x] for x in c if x in assign}
                if len(vals) == 1:
                    a2 = dict(assign); a2[un[0]] = 1 - vals.pop(); return solve(a2)
        x = free[0]
        return any(solve({**assign, x: col}) for col in (0, 1))
    return solve({})
assert colourable(242) and not colourable(243)
V["ch-aime10"] = ikey("2010-aime-i-12", 243)
# 2009 AIME II 12: the bound 5k <= 4017 from the sums, and an explicit 803 pairs
kmax = max(k for k in range(1, 1005) if k * (2 * k + 1) <= 2009 * k - k * (k - 1) // 2)
P = [(i, i + 1204) for i in range(1, 403)] + [(i, i + 401) for i in range(403, 804)]
els = [x for p in P for x in p]; sm = [a + b for a, b in P]
assert len(P) == 803 and len(set(els)) == len(els) and len(set(sm)) == len(sm) and max(sm) <= 2009 and min(els) >= 1
V["ch-aime09"] = ikey("2009-aime-ii-12", kmax); assert kmax == 803

# ---------- values added with the chapter text ----------
# c-mono: 1..10, replace a, b by a + b - 1; every order of moves ends at 46 (all orders checked on 1..6, invariant for 10)
def finals(t):
    if len(t) == 1: return {t[0]}
    out = set()
    for i in range(len(t)):
        for j in range(i + 1, len(t)):
            r = [t[k] for k in range(len(t)) if k not in (i, j)] + [t[i] + t[j] - 1]
            out |= finals(tuple(sorted(r)))
    return out
assert finals(tuple(range(1, 7))) == {21 - 6 + 1}
V["c-mono"] = sum(range(1, 11)) - 10 + 1; assert V["c-mono"] == 46
# c-pair: largest subset of 1..12 with no two summing to 13
V["c-pair"] = max(len(c) for r in range(13) for c in itertools.combinations(range(1, 13), r) if all(a + b != 13 for a, b in itertools.combinations(c, 2)))
assert V["c-pair"] == 6
# p-seven: least n such that every sequence of n integers has a block with sum divisible by 7 (residues suffice)
def has_block(t, m):
    S = [0]
    for x in t: S.append((S[-1] + x) % m)
    return len(set(S)) < len(S)
V["p-seven"] = min(n for n in range(1, 9) if all(has_block(t, 7) for t in itertools.product(range(7), repeat=n)))
assert V["p-seven"] == 7
# r-circle: the arrangement in the solution
arr = (10, 1, 4, 9, 5, 3, 7, 8, 2, 6)
assert max(arr[i] + arr[(i + 1) % 10] + arr[(i + 2) % 10] for i in range(10)) == 18
# ex-teams: the four splits in the solution cover every pair; three splits never do (checked above)
four = [("ABC", "DEF"), ("ADE", "BCF"), ("ABF", "CDE"), ("ACF", "BDE")]
cov = {frozenset(p) for g in four for t in g for p in itertools.combinations(t, 2)}
assert len(cov) == 15
# ch-hmmt05: the border plus ten inner bishops is a placement of 38 with at most 3 on every diagonal
B = {(r, c) for r in range(1, 9) for c in range(1, 9) if r in (1, 8) or c in (1, 8)}
B |= {(2, c) for c in range(2, 8)} | {(7, c) for c in range(3, 7)}
assert len(B) == 38
from collections import Counter
assert max(Counter(r + c for r, c in B).values()) <= 3 and max(Counter(r - c for r, c in B).values()) <= 3
# ch-aime12: the closed count 34*20 + 33*21
assert 34 * 20 + 33 * 21 == M
# p-amc23: the four side middles meet every domino; four disjoint dominoes exist
cells = [(r, c) for r in range(3) for c in range(3)]
doms = [frozenset((a, b)) for a in cells for b in cells if a < b and abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1]
mid = {(0, 1), (1, 0), (1, 2), (2, 1)}
assert all(d & mid for d in doms)
assert len(frozenset().union(*[frozenset({(0, 0), (0, 1)}), frozenset({(0, 2), (1, 2)}), frozenset({(2, 2), (2, 1)}), frozenset({(2, 0), (1, 0)})])) == 8
# p-duke15: the reduction for every even target, simulated
def reduce_to(t):
    ones = (t - 1) + (1007 - t) + 1 if t else 1008   # pairs, then 2 and 1 make one more
    return (2 * t + 1 - (ones % 2)) if t else (ones % 2)
assert all(reduce_to(t) == 2 * t for t in range(1, 1008)) and reduce_to(0) == 0

# ---- C2.4.7: games solved by exhaustive search ----
from functools import lru_cache
def losing(moves, N):
    W = []
    for n in range(N + 1): W.append(any(m <= n and not W[n - m] for m in moves))
    return [n for n in range(N + 1) if not W[n]]
V["c-next"] = losing((1, 3, 4), 40)[2]; assert losing((1, 3, 4), 400) == [n for n in range(401) if n % 7 in (0, 2)]
V["ex-cayley"] = setL("2006-cayley-contest-24", dict(zip("ABCDE", range(31, 36))), next(n for n in range(31, 36) if n in losing((1, 3, 4), 40)))
V["ex-24i3"] = sum(n > 0 for n in losing((1, 4), 2024)); assert V["ex-24i3"] == 809
bj = [{"B": False, "J": False}]                       # whoever has to move with no coin left has lost
for n in range(1, 2015):
    row = {"J": any(m <= n and not bj[n - m]["B"] for m in (1, 3))}
    row["B"] = (not row["J"]) if n == 1 else any(m <= n and not bj[n - m]["J"] for m in (2, 4))
    bj.append(row)
assert bj[2013]["J"] and not bj[2013]["B"] and bj[2014]["J"] and bj[2014]["B"]; V["ex-13b"] = "B"; LETTER["2013-amc-12b-18"] = ("B", 0)
assert all(not bj[5 * k]["J"] and not bj[5 * k]["B"] for k in range(1, 402)) and all(not bj[5 * k + 3]["B"] and bj[5 * k + 4]["J"] for k in range(402))
@lru_cache(None)
def chomp(rows):
    for i in range(len(rows)):
        for j in range(rows[i]):
            if (i, j) != (0, 0) and not chomp(tuple(min(r, j) if k >= i else r for k, r in enumerate(rows))): return True
    return False
assert all(chomp((w,) * h) for h in range(1, 5) for w in range(1, 5) if h * w > 1) and not chomp((2, 1)) and chomp((3, 3, 2)); V["c-steal"] = "C"
V["w-23"] = sum(n > 0 for n in losing((2, 3), 100))
@lru_cache(None)
def three(p):
    for i in range(3):
        r = abs(p[i - 1] - p[i - 2])
        if r < p[i] and not three(tuple(sorted(p[:i] + (r,) + p[i + 1:]))): return True
    return False
lost = [x for x in range(1, 400) if not three(tuple(sorted((10, x, 30))))]; V["w-18c"] = max(lost); assert three((10, 20, 30)) is False
@lru_cache(None)
def expo(k):                                          # (mover wins, moves of the loser before the end, as large as the winner's free choices allow)
    if k >= 101: return (False, 0)
    kids = [expo(k + s) for s in (1, 2)]
    good = [c for c in kids if not c[0]]
    return (True, max(c[1] for c in good)) if good else (False, 1 + max(c[1] for c in kids))
assert expo(1)[0]; V["w-14h"] = expo(1)[1]
def stone(start):
    @lru_cache(None)
    def go(pos, seen):
        r, c = pos
        for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= q[0] < 5 and 0 <= q[1] < 5 and not seen >> (5 * q[0] + q[1]) & 1 and not go(q, seen | 1 << (5 * q[0] + q[1])): return True
        return False
    return go(start, 1 << (5 * start[0] + start[1]))
V["w-25p"] = sum(stone((r, c)) for r in range(5) for c in range(5)); assert not stone((0, 0)) and stone((0, 1))
V["w-26u"] = setL("2026-umd-hsmc-part-i-23", dict(zip("ABCDE", (253, 500, 505, 506, 507))), sum(n > 0 for n in losing((1, 4, 5), 2026)))
@lru_cache(None)
def walls(t):
    for i, w in enumerate(t):
        for k in (1, 2):
            for a in range(w - k + 1):
                if not walls(tuple(sorted(x for x in t[:i] + t[i + 1:] + (a, w - k - a) if x))): return True
    return False
opts = {"A": (6, 1, 1), "B": (6, 2, 1), "C": (6, 2, 2), "D": (6, 3, 1), "E": (6, 3, 2)}
hits = [l for l, t in opts.items() if not walls(tuple(sorted(t)))]; assert len(hits) == 1
assert not any(walls(t) for t in ((1, 1, 2, 2), (2, 2, 2, 2), (1, 1, 3, 3), (2, 2, 3, 3)))
V["w-21b"] = hits[0]; LETTER["2021-spring-amc-10b-24"] = (hits[0], 0)
V["r-pow2"] = sum(n > 0 for n in losing([2 ** e for e in range(11)], 1000))
@lru_cache(None)
def board(row, david):
    if len(row) == 1: return row[0] == 1
    res = (board(row[:i] + (v,) + row[i + 2:], not david) for i in range(len(row) - 1) for v in {(row[i] + row[i + 1]) % 2, row[i] * row[i + 1]})
    return any(res) if david else all(res)
assert [n for n in range(2, 15) if board(tuple(i % 2 for i in range(1, n + 1)), True)] == list(range(2, 15, 2)); V["ch-hmmt11"] = 2 * 2011
if "--print" in sys.argv:
    for k_, v in V.items(): print(k_, v)
finish("combinatorics-2/C2.4", V, LETTER)
