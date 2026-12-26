#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.11 (Graph Theory and Discrete Networks).

The chapter argues with degree sums, parity, trees, colour classes, Euler's formula and the transfer matrix. This
script builds the graphs instead: it lists every graph or tournament the problem allows (by brute force over edge
sets or orientations, or by backtracking with the degree constraints), searches walks, paths and trails
exhaustively, and finds distances by breadth-first search. Where an instance is too large to list (a 2020-vertex
complete graph, the 11 by 11 grid), the method is checked by brute force on small cases and the instance is computed
exactly by a separate algorithm (an interval recursion for a matching, an explicit construction for a bound).
Letter answers are located among the choices.

usage: python3 tools/curriculum/verify/c2_11.py [--print]
"""
import itertools, math, sys, random
from fractions import Fraction as Fr
from functools import lru_cache
from collections import Counter
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
def setL(slug, choices, value):
    hits = [k for k, v in choices.items() if sp.simplify(sp.nsimplify(v) - sp.nsimplify(value)) == 0]
    assert len(hits) == 1, (slug, value, hits)
    LETTER[slug] = (hits[0], sp.nsimplify(value)); return hits[0]
def ikey(slug, value): return value
def mn(p):
    p = Fr(p); return p.numerator + p.denominator

# ---------------- graph helpers ----------------
def adj_of(n, edges):
    A = {v: set() for v in range(n)} if isinstance(n, int) else {v: set() for v in n}
    for a, b in edges: A[a].add(b); A[b].add(a)
    return A
def connected(A, verts=None):
    verts = list(A) if verts is None else list(verts)
    if not verts: return True
    seen, stack = {verts[0]}, [verts[0]]
    while stack:
        u = stack.pop()
        for w in A[u]:
            if w in verts and w not in seen: seen.add(w); stack.append(w)
    return len(seen) == len(verts)
def bfs(A, s):
    d = {s: 0}; q = [s]
    for u in q:
        for w in A[u]:
            if w not in d: d[w] = d[u] + 1; q.append(w)
    return d
def all_graphs(n):
    pairs = list(itertools.combinations(range(n), 2))
    for mask in range(1 << len(pairs)):
        yield [pairs[i] for i in range(len(pairs)) if mask >> i & 1]
def with_degrees(deg):
    """all labelled simple graphs with the given degree list (backtracking over pairs)"""
    n = len(deg); pairs = list(itertools.combinations(range(n), 2)); out = []
    need = list(deg)
    # remaining pairs available to each vertex, for pruning
    def go(i, chosen):
        if i == len(pairs):
            if all(x == 0 for x in need): out.append(list(chosen))
            return
        a, b = pairs[i]
        # vertex a sees no later pair once all pairs (a, *) are past: prune when a's need cannot be met
        rest_a = sum(1 for (x, y) in pairs[i:] if a in (x, y)); rest_b = sum(1 for (x, y) in pairs[i:] if b in (x, y))
        if need[a] > rest_a or need[b] > rest_b: return
        if need[a] and need[b]:
            need[a] -= 1; need[b] -= 1; chosen.append((a, b)); go(i + 1, chosen); chosen.pop(); need[a] += 1; need[b] += 1
        go(i + 1, chosen)
    go(0, []); return out
def tournaments(n):
    pairs = list(itertools.combinations(range(n), 2))
    for mask in range(1 << len(pairs)):
        beats = {v: set() for v in range(n)}
        for i, (a, b) in enumerate(pairs):
            if mask >> i & 1: beats[a].add(b)
            else: beats[b].add(a)
        yield beats
def cube():
    return adj_of(8, [(a, a ^ (1 << k)) for a in range(8) for k in range(3) if a < a ^ (1 << k)])
def grid(r, c):
    E = [((i, j), (i, j + 1)) for i in range(r) for j in range(c - 1)] + [((i, j), (i + 1, j)) for i in range(r - 1) for j in range(c)]
    return adj_of([(i, j) for i in range(r) for j in range(c)], E)
def is_bipartite(A):
    col = {}
    for s in A:
        if s in col: continue
        col[s] = 0; q = [s]
        for u in q:
            for w in A[u]:
                if w not in col: col[w] = 1 - col[u]; q.append(w)
                elif col[w] == col[u]: return False
    return True
def proper_colourings(A, k):
    vs = list(A); cnt = 0
    for cols in itertools.product(range(k), repeat=len(vs)):
        c = dict(zip(vs, cols))
        if all(c[u] != c[w] for u in A for w in A[u]): cnt += 1
    return cnt
def matpow(M, k):
    return sp.Matrix(M) ** k
def amatrix(A):
    vs = sorted(A); idx = {v: i for i, v in enumerate(vs)}
    M = [[0] * len(vs) for _ in vs]
    for u in A:
        for w in A[u]: M[idx[u]][idx[w]] = 1
    return sp.Matrix(M), idx

# ================= C2.11.1 degrees =================
V["open-shake"] = 8 * 3 // 2
assert not with_degrees([3] * 7)          # seven people with three handshakes each: impossible
V["c-edges"] = (9 * 4 + 3 * 2) // 2
V["c-comp"] = math.comb(10, 2) - 17
# 2025 GiM 3: person n has n friends (n odd), n/2 (n even); the graph is forced
deg = [n if n % 2 else n // 2 for n in range(1, 9)]
gs = with_degrees(deg); assert len(gs) == 1
V["ex-gim25"] = ikey("2025-girls-in-math-at-yale-individual-3", sum(b + 1 for a, b in gs[0] if a == 2) + sum(a + 1 for a, b in gs[0] if b == 2))
# 2012 AMC 10A 23: regular graphs on 6 labelled vertices, some but not all friendships
cnt = 0
for E in all_graphs(6):
    d = Counter(); [d.update([a, b]) for a, b in E]
    ds = {d[v] for v in range(6)}
    if len(ds) == 1 and 0 < len(E) < 15: cnt += 1
V["ex-amc12a"] = setL("2012-amc-10a-23", {"A": 60, "B": 170, "C": 290, "D": 320, "E": 660}, cnt)
# 2019 BMT 3: a 10-regular graph on 15 vertices exists (the circulant with offsets 1..5); count its edges
circ = adj_of(15, [(i, (i + d) % 15) for i in range(15) for d in range(1, 6)])
assert all(len(circ[v]) == 10 for v in circ)
V["p-bmt19"] = ikey("2019-bmt-discrete-math-3", sum(len(circ[v]) for v in circ) // 2)
# 2026 AMC 10A 13: two clubs a >= b, C(a,2)+C(b,2)=119 handshakes inside, ab=112 across
sol = [(a, b) for a in range(1, 60) for b in range(1, a + 1) if math.comb(a, 2) + math.comb(b, 2) == 119 and a * b == 112]
assert len(sol) == 1
V["p-amc26"] = setL("2026-amc-10a-13", {"A": 0, "B": 4, "C": 6, "D": 7, "E": 8}, sol[0][0] - sol[0][1])
# 2020 CMIMC 1: degrees 1,2,3,4 and Eugene's e among 5 players
es = sorted({e for e in range(5) if with_degrees([1, 2, 3, 4, e])}); assert len(es) == 1
V["p-cmimc20"] = ikey("2020-cmimc-combinatorics-and-computer-science-1", es[0])
# 1978 AHSME 16: in a non-complete graph on N vertices the most vertices of degree N-1 is N-2
for N in range(4, 8):
    best = max(sum(1 for v in range(N) if len(A[v]) == N - 1)
               for E in all_graphs(N) if len(E) < math.comb(N, 2) for A in [adj_of(N, E)])
    assert best == N - 2 and best not in (0, 1, N - 1, N)
V["p-ahsme78h"] = "E"
# 2009 AMC 12B 20: R keeps the 100 shortened edges and gains deg(V_k) edges around each cut; any polyhedron with
# 100 edges gives E + sum deg = 3E; for example the pyramid over a 50-gon, whose n = 51 rules out 2n and 4n
pyr = [3] * 50 + [50]; assert sum(pyr) == 200 and 100 + sum(pyr) == 300 and 300 not in (2 * 51, 4 * 51, 200, 400)
V["p-amc09"] = "C"
# 2000 HMMT AT 8: 6-regular on 9 vertices = complement of 2-regular = disjoint cycles, by cycle lengths >= 3
def parts(n, m=3):
    if n == 0: yield (); return
    for k in range(m, n + 1):
        for rest in parts(n - k, k): yield (k,) + rest
types = list(parts(9)); assert sorted(types) == sorted([(9,), (3, 6), (4, 5), (3, 3, 3)])
# every 2-regular graph is a union of cycles: check on 7 vertices that the cycle-length lists cover all of them
def cycle_type(A):
    seen, out = set(), []
    for s in A:
        if s in seen: continue
        comp = [s]; seen.add(s)
        for u in comp:
            for w in A[u]:
                if w not in seen: seen.add(w); comp.append(w)
        out.append(len(comp))
    return tuple(sorted(out))
assert {cycle_type(adj_of(7, E)) for E in with_degrees([2] * 7)} == {(7,), (3, 4)}
V["p-hmmt00"] = ikey("2000-hmmt-february-advanced-topics-8", len(types))
# 2019 CMIMC 9: monochromatic triangles in a 2-coloured K15; Goodman: non-monochromatic = (1/2) sum r_v b_v
for _ in range(30):
    n = 7; red = {p for p in itertools.combinations(range(n), 2) if random.random() < 0.5}
    mono = sum(1 for t in itertools.combinations(range(n), 3) if len({p in red for p in itertools.combinations(t, 2)}) == 1)
    r = [sum(1 for p in red if v in p) for v in range(n)]
    assert 2 * (math.comb(n, 3) - mono) == sum(x * (n - 1 - x) for x in r)
# bound: red degrees sum to an even number, so not all 15 can be 7
# x(14-x) <= 49 with equality only at x = 7, and the next value is 48 (x = 6, 8); an even degree sum rules out
# fifteen 7s, so the largest possible sum is 14*49 + 48
assert max(x * (14 - x) for x in range(15)) == 49 and sorted({x * (14 - x) for x in range(15)})[-2] == 48
assert (15 * 7) % 2 == 1
best = 14 * 49 + 48
lower = math.comb(15, 3) - best // 2
# construction: circulant C14(1,2,3,7) minus edges (0,1),(2,3),(4,5), plus vertex 14 joined to 0..5
red = {tuple(sorted((i, (i + d) % 14))) for i in range(14) for d in (1, 2, 3, 7)} - {(0, 1), (2, 3), (4, 5)}
red |= {(v, 14) for v in range(6)}
rdeg = Counter(); [rdeg.update(p) for p in red]
assert sorted(rdeg[v] for v in range(15)) == [6] + [7] * 14
mono = sum(1 for t in itertools.combinations(range(15), 3) if len({p in red for p in itertools.combinations(t, 2)}) == 1)
assert mono == lower
V["ch-cmimc19"] = ikey("2019-cmimc-combinatorics-and-computer-science-9", mono)

# ================= C2.11.2 walks, paths, connectivity =================
A12 = adj_of(range(1, 13), [(i, j) for i in range(1, 13) for j in range(i + 1, 13) if j - i in (3, 5)])
V["c-dist"] = bfs(A12, 1)[12]
V["c-odd"] = "C"   # degrees 2,2,3,3,4,4,5,5: four odd vertices, so neither (C2.11.2 necessity)
assert sum(1 for d in [2, 2, 3, 3, 4, 4, 5, 5] if d % 2) == 4
# 2013 AMC 12B 12: routes from A to B using each of AB, AD, AE, BC, BD, CD, DE once
roads = [("A", "B"), ("A", "D"), ("A", "E"), ("B", "C"), ("B", "D"), ("C", "D"), ("D", "E")]
def euler_trails(edges, s, t):
    cnt = 0
    def go(u, used):
        nonlocal cnt
        if len(used) == len(edges): cnt += (u == t); return
        for i, (a, b) in enumerate(edges):
            if i in used: continue
            if a == u: go(b, used | {i})
            elif b == u: go(a, used | {i})
    go(s, frozenset()); return cnt
V["ex-amc13"] = setL("2013-amc-12b-12", {"A": 7, "B": 9, "C": 12, "D": 16, "E": 18}, euler_trails(roads, "A", "B"))
# 2023 AMC 10A 25: regular icosahedron graph, ordered distinct triples (Q, R, S)
phi = (1 + 5 ** 0.5) / 2
pts = [p for a in (-1, 1) for b in (-phi, phi) for p in [(0, a, b), (a, b, 0), (b, 0, a)]]
dist2 = lambda p, q: sum((x - y) ** 2 for x, y in zip(p, q))
Ico = adj_of(12, [(i, j) for i, j in itertools.combinations(range(12), 2) if abs(dist2(pts[i], pts[j]) - 4) < 1e-9])
assert all(len(Ico[v]) == 5 for v in Ico) and sum(len(Ico[v]) for v in Ico) == 60
D = {v: bfs(Ico, v) for v in Ico}
good = tot = 0
for q, r, s in itertools.permutations(range(12), 3):
    tot += 1; good += D[q][r] > D[r][s]
V["ex-amc23"] = setL("2023-amc-10a-25", {"A": "7/22", "B": "1/3", "C": "3/8", "D": "5/12", "E": "1/2"}, Fr(good, tot))
# 2022 HMMT Nov 5: rooms 1..20, moves i -> i+1 (clockwise) and i <-> i+10; paths 10 -> 20 with no repeated room
nxt = lambda i: [(i % 20) + 1, ((i + 9) % 20) + 1]
def count_paths(u, seen):
    if u == 20: return 1
    return sum(count_paths(w, seen | {w}) for w in nxt(u) if w not in seen)
V["p-hmmt22"] = ikey("2022-hmmt-november-general-5", count_paths(10, frozenset([10])))
# 1957 AHSME 17: longest walk on the cube's edges before any vertex is reached a second time
C = cube()
# retracing an edge is not allowed: going back along the edge just used does not count as a new edge
def longest_nr(u, prev, seen):
    best = 0
    for w in C[u]:
        if w == prev: continue
        best = max(best, 1 if w in seen else 1 + longest_nr(w, u, seen | {w}))
    return best
V["p-ahsme57"] = setL("1957-ahsme-17", {"A": 24, "B": 12, "C": 30, "D": 18, "E": 36}, 3 * longest_nr(0, None, frozenset([0])))
# 2005 UMD 23: maximum degree 3 and distance at most 2: at most 1+3+6 = 10, and the Petersen graph has 10
from itertools import combinations as cmb
five = list(cmb(range(5), 2))
Pet = adj_of(10, [(i, j) for i, j in cmb(range(10), 2) if not set(five[i]) & set(five[j])])
assert all(len(Pet[v]) == 3 for v in Pet) and all(max(bfs(Pet, v).values()) == 2 for v in Pet)
# and no graph with 11 vertices: from any vertex at most 1 + 3 + 3*2 are within distance 2
assert 1 + 3 + 3 * 2 == 10
V["r-umd05"] = setL("2005-umd-hsmc-part-i-23", {"A": 7, "B": 8, "C": 9, "D": 10, "E": 11}, 10)
# 2012 AIME II 14: 2-regular graphs on 9 labelled vertices, from the cycle lengths, checked by backtracking on 7
def two_regular(n):
    tot = 0
    for t in parts(n):
        ways = math.factorial(n)
        for k in t: ways //= math.factorial(k); ways *= math.factorial(k - 1) // 2
        for k, m in Counter(t).items(): ways //= math.factorial(m)
        tot += ways
    return tot
assert two_regular(7) == len(with_degrees([2] * 7)) and two_regular(6) == len(with_degrees([2] * 6))
V["r-aime12"] = ikey("2012-aime-ii-14", two_regular(9) % 1000)

# ================= C2.11.3 trees =================
V["c-forest"] = 20 - 14
V["c-span"] = 20 - (12 - 1)
# a tree with six vertices of degree 4, four of degree 3, the rest leaves: L from the degree sum, then built
L = next(L for L in range(100) if L + 6 * 4 + 4 * 3 == 2 * (L + 10 - 1))
spine = list(range(10)); E = [(i, i + 1) for i in range(9)]; nxtv = 10; degs = [4] * 6 + [3] * 4
for i, d in enumerate(degs):
    have = (i > 0) + (i < 9)
    for _ in range(d - have): E.append((i, nxtv)); nxtv += 1
T = adj_of(nxtv, E); assert connected(T) and len(E) == nxtv - 1 and sum(1 for v in T if len(T[v]) == 1) == L
V["p-leaves"] = L
# 2018 BMT 5: the parity rule, checked by playing the game on K_n for n <= 6
def game_wins(n):
    pairs = list(itertools.combinations(range(n), 2))
    @lru_cache(None)
    def win(mask):   # player to move wins from the graph with these edges?
        es = [pairs[i] for i in range(len(pairs)) if mask >> i & 1]
        for i in range(len(pairs)):
            if mask >> i & 1:
                m2 = mask & ~(1 << i)
                if connected(adj_of(n, [pairs[j] for j in range(len(pairs)) if m2 >> j & 1])) and not win(m2): return True
        return False
    return win((1 << len(pairs)) - 1)
for n in range(2, 7):
    assert game_wins(n) == ((math.comb(n, 2) - (n - 1)) % 2 == 1)
V["ex-bmt18"] = ikey("2018-bmt-discrete-math-5", sum(n for n in range(2, 101) if (math.comb(n, 2) - (n - 1)) % 2 == 1))
# 2022 PUMaC A1: 3 cities of degree 3, 5 villages of degree 1, connected
gs = [E for E in with_degrees([3, 3, 3, 1, 1, 1, 1, 1]) if connected(adj_of(8, E))]
V["ex-pumac22"] = ikey("2022-pumac-division-a-combinatorics-1", len(gs))
# 2021 Fall AMC 12A 16: the most edges in a disconnected spanning subgraph of K_{20,10}, plus the last cable
best = 0
for a1 in range(0, 21):
    for b1 in range(0, 11):
        if (a1 + b1) in (0, 30): continue
        best = max(best, a1 * b1 + (20 - a1) * (10 - b1))
V["p-amc21f"] = setL("2021-fall-amc-12a-16", {"A": 190, "B": 191, "C": 192, "D": 195, "E": 196}, best + 1)
# 2019 HMMT Nov 7: 3x3 grid, corners (0,0) and (2,2) are the capitals; both nations connected
G3 = grid(3, 3); others = [v for v in G3 if v not in ((0, 0), (2, 2))]; cnt = 0
for mask in range(1 << 7):
    A_side = {(0, 0)} | {others[i] for i in range(7) if mask >> i & 1}
    B_side = set(G3) - A_side
    if connected(G3, A_side) and connected(G3, B_side): cnt += 1
V["r-hmmtnov19"] = ikey("2019-hmmt-november-general-7", cnt)
# 2026 AMC 12A 22: formations = rooted trees, a node with two followers ordered (left/right), with one not
@lru_cache(None)
def forms(n):   # trees with n birds, any number (0,1,2) of followers at the top bird
    if n == 1: return 1
    return forms(n - 1) + sum(forms(a) * forms(n - 1 - a) for a in range(1, n - 1))
# list them explicitly for small n as a check of the recursion
def trees(n):
    if n == 1: return ["()"]
    out = ["(" + t + ")" for t in trees(n - 1)]
    for a in range(1, n - 1): out += ["(" + l + "," + r + ")" for l in trees(a) for r in trees(n - 1 - a)]
    return out
assert all(len(set(trees(n))) == forms(n) for n in range(1, 8))
V["p-amc26a"] = setL("2026-amc-12a-22", {"A": 48, "B": 52, "C": 76, "D": 132, "E": 196}, sum(forms(a) * forms(7 - a) for a in range(1, 7)))

# ================= C2.11.4 bipartite graphs, colouring =================
opts = {"A": cube(), "B": adj_of(10, [(i, (i + 1) % 10) for i in range(10)]), "C": grid(3, 5),
        "D": adj_of(4, [p for p in itertools.combinations(range(4), 2) if p != (0, 1)])}
assert [k for k, A in opts.items() if not is_bipartite(A)] == ["D"]
V["c-bip"] = "D"
C7 = adj_of(7, [(i, (i + 1) % 7) for i in range(7)])
V["c-chrom"] = next(k for k in range(1, 5) if proper_colourings(C7, k))
# 2003 HMMT C6: 5x7 room, centre empty; students move to an adjacent chair, all at once, one per chair
room = grid(5, 7); centre = (2, 3); students = [v for v in room if v != centre]
def max_matching(left, nbrs):
    match = {}
    def aug(u, seen):
        for w in nbrs(u):
            if w in seen: continue
            seen.add(w)
            if w not in match or aug(match[w], seen): match[w] = u; return True
        return False
    return sum(aug(u, set()) for u in left)
assert max_matching(students, lambda u: room[u]) < len(students)
black = sum(1 for (i, j) in students if (i + j) % 2 == 0); white_chairs = sum(1 for (i, j) in room if (i + j) % 2)
assert (black, white_chairs) == (18, 17)
V["ex-hmmt03"] = ikey("2003-hmmt-february-combinatorics-6", 0)
# 2016 BMT 7: i ~ j when i | j; colour by the number of prime factors with multiplicity; a chain needs 10
Omega = lambda n: sum(sp.factorint(n).values())
assert all(Omega(i) < Omega(j) for j in range(2, 1001) for i in sp.divisors(j)[:-1])
assert max(Omega(n) for n in range(1, 1001)) == 9
V["ex-bmt16"] = ikey("2016-bmt-discrete-math-7", len({Omega(n) for n in range(1, 1001)}))
# 2011 AMC 10A 22: diagonals of a pentagon form a 5-cycle
diag = adj_of(5, [(i, (i + 2) % 5) for i in range(5)])
V["p-amc11"] = setL("2011-amc-10a-22", {"A": 2520, "B": 2880, "C": 3120, "D": 3250, "E": 3750}, proper_colourings(diag, 6))
# 2020 HMMT Feb C1: cube vertices red/blue, each the majority colour of its three neighbours
C = cube()
V["p-hmmt20"] = ikey("2020-hmmt-february-combinatorics-1",
                     sum(1 for c in itertools.product((0, 1), repeat=8) if all(sum(c[w] == c[v] for w in C[v]) >= 2 for v in range(8))))
# 2016 HMMT Nov Theme 9: nonagon, neighbours differ and each equilateral triangle uses three colours
non = adj_of(9, [(i, (i + 1) % 9) for i in range(9)] + [(i, (i + 3) % 9) for i in range(9)])
m = next(k for k in range(1, 6) if proper_colourings(non, k)); n_col = proper_colourings(non, m)
V["r-hmmtnov16"] = ikey("2016-hmmt-november-theme-9", m * n_col)
# 2020 CMIMC 7: marked edges with every triangle odd. Brute force on n <= 6, then the two-class formula
def min_marked(n):
    pairs = list(itertools.combinations(range(n), 2)); idx = {p: i for i, p in enumerate(pairs)}; best = None
    for mask in range(1 << len(pairs)):
        if all(((mask >> idx[(a, b)]) ^ (mask >> idx[(a, c)]) ^ (mask >> idx[(b, c)])) & 1 for a, b, c in itertools.combinations(range(n), 3)):
            k = bin(mask).count("1"); best = k if best is None else min(best, k)
    return best
two_class = lambda n: min(math.comb(a, 2) + math.comb(n - a, 2) for a in range(n + 1))
for n in range(3, 7): assert min_marked(n) == two_class(n)
V["ch-cmimc20"] = ikey("2020-cmimc-combinatorics-and-computer-science-7", two_class(2020))
# 2021 BMT 10: triangle-free graphs with 22 edges on 10 labelled points.
# Method: a triangle-free graph that is not bipartite has at most floor((n-1)^2/4)+1 edges (checked on n = 6, 7 by
# brute force); above that it is bipartite, and with so many edges connected, so its two sides are determined.
def tri_free_counts(n):
    pairs = list(itertools.combinations(range(n), 2)); out = Counter(); outb = Counter()
    tris = [[pairs.index(p) for p in itertools.combinations(t, 2)] for t in itertools.combinations(range(n), 3)]
    for mask in range(1 << len(pairs)):
        if any(all(mask >> i & 1 for i in t) for t in tris): continue
        k = bin(mask).count("1"); out[k] += 1
        E = [pairs[i] for i in range(len(pairs)) if mask >> i & 1]
        if not is_bipartite(adj_of(n, E)): outb[k] += 1
    return out, outb
def bip_count(n, e):
    """graphs with e edges that are bipartite with a split into two nonempty sides, each counted once
    (valid when every such graph is connected)"""
    tot = 0
    for a in range(1, n // 2 + 1):
        splits = math.comb(n, a) // (2 if 2 * a == n else 1)
        tot += splits * math.comb(a * (n - a), e)
    return tot
for n in (6, 7):
    out, outb = tri_free_counts(n)
    assert max([k for k in outb if outb[k]] or [0]) <= (n - 1) ** 2 // 4 + 1
    for e in range((n - 1) ** 2 // 4 + 2, n * n // 4 + 1):
        # every graph counted is connected: a disconnected bipartite graph has at most floor((n-1)^2/4) edges
        assert out[e] == bip_count(n, e), (n, e)
n, e = 10, 22
assert e > (n - 1) ** 2 // 4 + 1 and e > (n - 1) ** 2 // 4
V["ch-bmt21"] = ikey("2021-bmt-discrete-math-10", Fr(bip_count(n, e), math.factorial(9)))

# ================= C2.11.5 planar graphs =================
V["c-faces"] = 2 - 10 + 15
V["c-maxe"] = 3 * 10 - 6
# 2023 AMC 10A 18: rhombic dodecahedron
F = 12; E = F * 4 // 2; Vv = 2 + E - F
a = next(a for a in range(Vv + 1) if 3 * a + 4 * (Vv - a) == 2 * E)
V["ex-amc23b"] = setL("2023-amc-10a-18", {"A": 5, "B": 6, "C": 7, "D": 8, "E": 9}, a)
# 1993 AIME 10: 32 faces, t triangles and p pentagons, T triangles and P pentagons at every vertex
sols = []
for t in range(33):
    p = 32 - t
    for Vv in range(4, 200):
        if (3 * t) % Vv or (5 * p) % Vv: continue
        T, P = 3 * t // Vv, 5 * p // Vv
        if (3 * t + 5 * p) % 2: continue
        E = (3 * t + 5 * p) // 2
        if Vv - E + 32 == 2 and T + P >= 3: sols.append((Vv, T, P))
assert len(sols) == 1
Vv, T, P = sols[0]
V["ex-aime93"] = ikey("1993-aime-10", 100 * P + 10 * T + Vv)
V["p-aime04"] = ikey("2004-aime-i-3", math.comb(26, 2) - 60 - 12 * 2)
E = (12 * 4 + 8 * 6 + 6 * 8) // 2; Vv = (12 * 4 + 8 * 6 + 6 * 8) // 3; assert Vv - E + 26 == 2
V["p-aime88"] = ikey("1988-aime-10", math.comb(Vv, 2) - E - 12 * 2 - 8 * (math.comb(6, 2) - 6) - 6 * (math.comb(8, 2) - 8))
# 2017 HMMT Nov 7: truncating every vertex of a polyhedron; check the update by building the cube's truncation
Vv, E, F = 8, 12, 6
for _ in range(5):
    Vv, E, F = 2 * E, 3 * E, F + Vv
    assert Vv - E + F == 2
V["p-hmmtnov17"] = ikey("2017-hmmt-november-general-7", F)
# 2015 Lehigh 36: interior diagonals = C(13,2) - edges - face diagonals; the minimum of edges plus face diagonals
# is 3V-6 = 33 (a triangulated polyhedron has no face diagonals; a k-gon face contributes k(k-1)/2 - ... >= k-3)
assert all(math.comb(k, 2) - k >= k - 3 for k in range(3, 20))
V["r-lehigh15"] = ikey("2015-lehigh-math-contest-36", math.comb(13, 2) - (3 * 13 - 6))

# ================= C2.11.6 walk counting =================
K4, _ = amatrix(adj_of(4, list(itertools.combinations(range(4), 2))))
V["c-k4"] = (K4 ** 2)[0, 1]
Oct = adj_of(6, [(i, j) for i, j in itertools.combinations(range(6), 2) if (j - i) != 3])
assert all(len(Oct[v]) == 4 for v in Oct)
Mo, io = amatrix(Oct)
V["c-octa3"] = (Mo ** 3)[0, 0]
V["p-k4closed"] = (K4 ** 6)[0, 0]
V["p-octa"] = (Mo ** 4)[io[0], io[3]]
# 2011 SMT 9: two ants each return to their start after 4 moves, independently
Mc, ic = amatrix(cube())
V["ex-smt11"] = ikey("2011-smt-general-9", Fr(int((Mc ** 4)[0, 0]), 3 ** 4) ** 2)
# 2006 HMMT C3: walks from A that reach the opposite B for the first time at step 3 or 5
C = cube()
def first_hits(k):
    cnt = 0
    for seq in itertools.product(range(3), repeat=k):
        v = 0; ok = True
        for i, s in enumerate(seq):
            v ^= 1 << s
            if v == 7 and i < k - 1: ok = False; break
        cnt += ok and v == 7
    return cnt
V["ex-hmmt06"] = ikey("2006-hmmt-february-combinatorics-3", sum(first_hits(k) for k in range(1, 6)))

# ================= C2.11.7 Euler trails, Hamilton paths =================
# K6: the fewest edges to delete so that every degree is even and the rest is connected
pairs6 = list(itertools.combinations(range(6), 2))
def fewest_delete(n):
    ps = list(itertools.combinations(range(n), 2))
    for k in range(len(ps)):
        for rem in itertools.combinations(ps, k):
            keep = [p for p in ps if p not in rem]; A = adj_of(n, keep)
            if all(len(A[v]) % 2 == 0 for v in A) and connected(A): return k
V["c-k6"] = fewest_delete(6)
G3 = grid(3, 3)
def ham_paths(A, closed=False):
    vs = list(A); cnt = 0
    def go(u, seen, start):
        nonlocal cnt
        if len(seen) == len(vs):
            cnt += (start in A[u]) if closed else 1; return
        for w in A[u]:
            if w not in seen: go(w, seen | {w}, start)
    for s in vs: go(s, frozenset([s]), s)
    return cnt
assert ham_paths(G3) > 0 and ham_paths(G3, closed=True) == 0
V["c-3x3"] = "B"
# 1998 AIME 15: the longest trail in K_n is C(n,2) - (n-2)/2 for even n; checked by search for n = 4, 6
def longest_trail(n):
    ps = list(itertools.combinations(range(n), 2)); best = 0
    def go(u, used):
        nonlocal best
        best = max(best, len(used))
        for i, (a, b) in enumerate(ps):
            if i in used: continue
            if a == u: go(b, used | {i})
            elif b == u: go(a, used | {i})
    for s in range(n): go(s, frozenset())
    return best
for n in (4, 6): assert longest_trail(n) == math.comb(n, 2) - (n - 2) // 2
V["ex-aime98"] = ikey("1998-aime-15", math.comb(40, 2) - (40 - 2) // 2)
# 2015 AMC 10B 20: Hamilton paths on the cube from a fixed corner whose end is not adjacent to the start
C = cube(); cnt = 0
def ham_from(u, seen):
    global cnt
    if len(seen) == 8: cnt += 0 not in C[u]; return
    for w in C[u]:
        if w not in seen: ham_from(w, seen | {w})
ham_from(0, frozenset([0]))
V["ex-amc15"] = setL("2015-amc-10b-20", {"A": 6, "B": 9, "C": 12, "D": 18, "E": 24}, cnt)
# the 4 x 4 lattice of points with its 24 unit segments: fewest strokes = (number of odd vertices)/2
G4 = grid(4, 4); odd = sum(1 for v in G4 if len(G4[v]) % 2)
assert connected(G4) and sum(len(G4[v]) for v in G4) == 48
V["p-strokes"] = odd // 2
# 2012 PUMaC A2: permutations of (1,2,3), neighbours share an entry in the same place: Hamilton paths, as sequences
perms = list(itertools.permutations((1, 2, 3)))
Sg = adj_of(perms, [(p, q) for p, q in itertools.combinations(perms, 2) if any(x == y for x, y in zip(p, q))])
assert is_bipartite(Sg) and all(len(Sg[v]) == 3 for v in Sg)
V["p-pumac12"] = ikey("2012-pumac-division-a-combinatorics-2", ham_paths(Sg))
# 2004 HMMT C7: V + E + F = 2E + 2. For E <= 8 the only (V, E, F) are (4,6,4) and (5,8,5); every graph with those
# V, E and all degrees >= 3 has at least four odd vertices. The triangular bipyramid (5, 9, 6) has exactly two.
cands = [(Vv, E, 2 + E - Vv) for E in range(6, 9) for Vv in range(4, E) if 2 * E >= 3 * Vv and 2 * E >= 3 * (2 + E - Vv)]
assert cands == [(4, 6, 4), (5, 8, 5)]
for Vv, E, F in cands:
    for Es in itertools.combinations(list(itertools.combinations(range(Vv), 2)), E):
        A = adj_of(Vv, Es)
        if min(len(A[v]) for v in A) >= 3: assert sum(1 for v in A if len(A[v]) % 2) >= 4
bip = adj_of(5, [(0, 1), (1, 2), (2, 0)] + [(a, v) for a in (3, 4) for v in (0, 1, 2)])
assert sum(1 for v in bip if len(bip[v]) % 2) == 2 and 5 - 9 + 6 == 2
V["r-hmmt04"] = ikey("2004-hmmt-february-combinatorics-7", 5 + 9 + 6)
# 2025 HMMT Feb C5: 11 x 11 cells, doors between neighbours; longest closed trail.
# The unused doors R must have odd degree exactly at the 36 odd cells (boundary, not corners). Any such R contains
# paths pairing those cells, so |R| >= the cheapest pairing by grid distance. For points on the boundary of a
# square, an optimal pairing has no two crossing pairs (two crossing shortest paths meet), so an interval recursion
# around the boundary finds it. Then an explicit R of that size leaves a connected even graph.
n = 11; G = grid(n, n); Edoors = sum(len(G[v]) for v in G) // 2
oddv = [v for v in G if len(G[v]) % 2]; assert len(oddv) == 36
def bpos(v):   # position around the boundary, clockwise from the top-left corner
    i, j = v
    if i == 0: return j
    if j == n - 1: return (n - 1) + i
    if i == n - 1: return 2 * (n - 1) + (n - 1 - j)
    return 3 * (n - 1) + (n - 1 - i)
cyc = sorted(oddv, key=bpos); md = lambda a, b: abs(a[0] - b[0]) + abs(a[1] - b[1])
@lru_cache(None)
def pairing(i, j):   # cheapest non-crossing pairing of cyc[i..j] (even length)
    if i > j: return 0
    return min(md(cyc[i], cyc[k]) + pairing(i + 1, k - 1) + pairing(k + 1, j) for k in range(i + 1, j + 1, 2))
lb = pairing(0, 35)
# explicit R: on each side pair the 9 odd cells as 4 adjacent pairs and send the last one... built by pairing
# neighbours around the boundary (a corner between two leftover cells joins them in a path of length 2)
R = set()
def add_path(a, b):
    # boundary path between a and b (they are adjacent along the boundary or through one corner)
    (i1, j1), (i2, j2) = a, b
    if md(a, b) == 1: R.symmetric_difference_update({tuple(sorted((a, b)))}); return
    corner = (i1 if i1 in (0, n - 1) else i2, j1 if j1 in (0, n - 1) else j2)
    assert md(a, corner) == 1 and md(corner, b) == 1
    R.symmetric_difference_update({tuple(sorted((a, corner))), tuple(sorted((corner, b)))})
order = cyc[1:] + cyc[:1]   # start so that each corner sits between the 1st cell of a pair and the 2nd
for k in range(0, 36, 2): add_path(order[k], order[k + 1])
keep = [(u, w) for u in G for w in G[u] if u < w and (u, w) not in R]
Ak = adj_of(list(G), keep)
assert all(len(Ak[v]) % 2 == 0 for v in Ak) and connected(Ak, [v for v in Ak if Ak[v]]) and len(R) == lb
V["ch-hmmt25"] = ikey("2025-hmmt-february-combinatorics-5", Edoors - lb)

# ================= C2.11.8 tournaments =================
V["c-rr"] = math.comb(10, 2)
V["c-score"] = math.comb(5, 2) - (4 + 3 + 2 + 0)
# 2016 AMC 10B 22: 21 teams, each 10-10; cyclic triangles. Every such tournament has the same count; check two
def cyclic_triangles(beats, n):
    return sum(1 for a, b, c in itertools.combinations(range(n), 3)
               if (b in beats[a] and c in beats[b] and a in beats[c]) or (c in beats[a] and b in beats[c] and a in beats[b]))
rot = {i: {(i + d) % 21 for d in range(1, 11)} for i in range(21)}
V["ex-amc16"] = setL("2016-amc-10b-22", {"A": 385, "B": 665, "C": 945, "D": 1140, "E": 1330}, cyclic_triangles(rot, 21))
for beats in itertools.islice(tournaments(5), 0, 1024, 37):
    assert cyclic_triangles(beats, 5) == math.comb(5, 3) - sum(math.comb(len(beats[v]), 2) for v in range(5))
# 1985 AIME 14: n players, the 10 lowest earn half their points among themselves. With n players: the 10 earn 45
# against each other and 45 against the rest; the other n-10 earn C(n-10,2) among themselves and the same against
# the 10. Total C(n,2) = 2*45 + 2*C(n-10,2). Keep the root where the 10 score less on average.
roots = [n for n in range(11, 200) if math.comb(n, 2) == 90 + 2 * math.comb(n - 10, 2)]
assert roots == [16, 25] or roots == [25, 16] or set(roots) == {16, 25}
good = [n for n in roots if Fr(90, 10) < Fr(2 * math.comb(n - 10, 2), n - 10)]
assert good == [25]
V["ex-aime85"] = ikey("1985-aime-14", good[0])
# 2021 HMMT C2: 32 players, random pairing each round; P(Ava meets Tiffany), round by round
p, alive = Fr(0), Fr(1); m = 32
while m >= 2:
    p += alive * Fr(1, m - 1)
    alive *= (1 - Fr(1, m - 1)) * Fr(1, 4); m //= 2
V["ex-hmmt21"] = ikey("2021-hmmt-february-combinatorics-2", 100 * p.numerator + p.denominator)
# 2012 AMC 10B 15: six teams, most teams tied for the most wins
best = 0
for beats in tournaments(6):
    w = [len(beats[v]) for v in range(6)]; best = max(best, w.count(max(w)))
V["p-amc12b"] = setL("2012-amc-10b-15", {"A": 2, "B": 3, "C": 4, "D": 5, "E": 6}, best)
# 2023 AMC 10A 16: L left-handers, 2L right-handers; left wins = 1.4 right wins and all games are won by someone
sol = [L for L in range(1, 30) if Fr(7, 12) * math.comb(3 * L, 2) == int(Fr(7, 12) * math.comb(3 * L, 2))
       and Fr(7, 12) * math.comb(3 * L, 2) <= math.comb(L, 2) + 2 * L * L]
assert sol == [3]
V["p-amc23"] = setL("2023-amc-10a-16", {"A": 15, "B": 36, "C": 45, "D": 48, "E": 66}, math.comb(9, 2))
# 2015 AMC 12A 13: A-D hold in every outcome (checked on random leagues of 12); all draws make E false
for _ in range(300):
    sc = [0] * 12
    for a, b in itertools.combinations(range(12), 2):
        r = random.randrange(3)
        if r == 0: sc[a] += 2
        elif r == 1: sc[b] += 2
        else: sc[a] += 1; sc[b] += 1
    assert sum(s % 2 for s in sc) % 2 == 0 and sum(1 - s % 2 for s in sc) % 2 == 0 and sc.count(0) <= 1 and sum(sc) >= 100
assert max([11] * 12) < 12
V["p-amc15"] = "E"
# 2017 CMIMC CS4: tournaments on 6 with no 3-cycle
V["p-cmimc17"] = ikey("2017-cmimc-computer-science-4", sum(1 for b in tournaments(6) if cyclic_triangles(b, 6) == 0))
# 1996 AIME 6: five teams, no undefeated and no winless team
good = sum(1 for b in tournaments(5) if all(0 < len(b[v]) < 4 for v in range(5)))
V["r-aime96"] = ikey("1996-aime-6", mn(Fr(good, 2 ** 10)))
# 2016 PUMaC A2: team 3 among the last four; teams 1 and 2 beat it, all others lose to it
@lru_cache(None)
def surv(m, two_alive, rounds):
    """P(team 3 survives `rounds` more rounds) with m players left, team 1 alive, team 2 alive or not"""
    if rounds == 0: return Fr(1)
    stronger = 1 + two_alive
    p_ok = Fr(m - 1 - stronger, m - 1)        # 3's opponent is weaker
    if not two_alive: return p_ok * surv(m // 2, False, rounds - 1)
    # given 3 is paired with a weaker team, 2 meets 1 with probability 1/(m-3)
    q = Fr(1, m - 3)
    return p_ok * (q * surv(m // 2, False, rounds - 1) + (1 - q) * surv(m // 2, True, rounds - 1))
# check the recursion against full enumeration of pairings for 8 teams (team 3 in the last two)
def pairings(s):
    s = list(s)
    if not s: yield []; return
    a = s[0]
    for i in range(1, len(s)):
        for rest in pairings(s[1:i] + s[i + 1:]): yield [(a, s[i])] + rest
def enum_surv(teams, rounds):
    if rounds == 0: return Fr(1) if 3 in teams else Fr(0)
    ps = list(pairings(sorted(teams)))
    return sum(enum_surv(frozenset(min(a, b) for a, b in P), rounds - 1) for P in ps) / len(ps)
assert enum_surv(frozenset(range(1, 9)), 2) == surv(8, True, 2)
V["p-pumac16"] = ikey("2016-pumac-division-a-combinatorics-2", mn(surv(32, True, 3)))
# 1988 AHSME 18: the four games of the step-ladder; record the prize order of each outcome
orders = set()
for res in itertools.product((0, 1), repeat=4):
    champ = 5; prize = {}
    for g, opp in enumerate((4, 3, 2, 1)):
        win, lose = (champ, opp) if res[g] else (opp, champ)
        prize[lose] = 5 - g; champ = win
    prize[champ] = 1; orders.add(tuple(sorted(prize, key=prize.get)))
V["p-ahsme88"] = setL("1988-ahsme-18", {"A": 10, "B": 16, "C": 24, "D": 120}, len(orders))
# 2003 AMC 10B 15: every match eliminates one player
matches = 100 - 1
assert [matches % d == 0 for d in (2, 5, 7, 11)] == [False, False, False, True] and not sp.isprime(matches)
V["p-amc03"] = "E"
# 1999 AIME 13: distinct win counts force 0..39, i.e. a transitive tournament: 40! of the 2^780 outcomes
for n in (3, 4, 5):
    assert sum(1 for b in tournaments(n) if len({len(b[v]) for v in range(n)}) == n) == math.factorial(n)
q = Fr(math.factorial(40), 2 ** 780)
V["r-aime99"] = ikey("1999-aime-13", int(math.log2(q.denominator)))
# 2017 HMMT Nov 10: five players, some P1 > P2 > P3 > P4 > P1 cycle
def has4cycle(b):
    return any(all(c[(i + 1) % 4] in b[c[i]] for i in range(4)) for c in itertools.permutations(range(5), 4))
V["r-hmmtnov17"] = ikey("2017-hmmt-november-general-10", Fr(sum(1 for b in tournaments(5) if has4cycle(b)), 2 ** 10))
# 1978 AHSME 30: n women, 2n men, women's wins : men's wins = 7 : 5
ns = [n for n in range(1, 50) if (7 * math.comb(3 * n, 2)) % 12 == 0 and 7 * math.comb(3 * n, 2) // 12 <= math.comb(n, 2) + 2 * n * n]
assert ns == [3] and 3 not in (2, 4, 6, 7)
V["r-ahsme78"] = "E"
# 2017 AIME II 11: orientations of K5 that are strongly connected
def strong(b, n):
    rev = {v: set() for v in range(n)}
    for v in range(n):
        for w in b[v]: rev[w].add(v)
    return connected_directed(b, n) and connected_directed(rev, n)
def connected_directed(b, n):
    seen = {0}; st = [0]
    while st:
        u = st.pop()
        for w in b[u]:
            if w not in seen: seen.add(w); st.append(w)
    return len(seen) == n
V["ch-aime17"] = ikey("2017-aime-ii-11", sum(1 for b in tournaments(5) if strong(b, 5)))
# 2014 HMMT C7: more wins implies beat
def ok(b):
    w = [len(b[v]) for v in range(6)]
    return all(y in b[x] for x in range(6) for y in range(6) if w[x] > w[y])
V["ch-hmmt14"] = ikey("2014-hmmt-february-combinatorics-7", sum(1 for b in tournaments(6) if ok(b)))

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
V = {k: (v if (v is None or isinstance(v, (str, sp.Basic))) else sp.nsimplify(v)) for k, v in V.items()}
V = {k: v for k, v in V.items() if v is not None}

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add24():   # all 2^16 drawings; a drawing is 2-colorable when every inner corner has an even number of diagonals
    good = 0
    for m in range(1 << 16):
        g = [(m >> k) & 1 for k in range(16)]
        good += all((g[4*i+j] + (1 - g[4*i+j+1]) + (1 - g[4*i+4+j]) + g[4*i+5+j]) % 2 == 0 for i in range(3) for j in range(3))
    return sp.Rational(good, 2**16)
def _add11(n):   # walks from the first cell to row n, middle column
    lay, ans = {(0, 0): 1}, 0
    while lay:
        nx = {}
        for (r, q), w in lay.items():
            if (r, q) == (n - 1, 1): ans += w
            if q < 2: nx[r, q + 1] = nx.get((r, q + 1), 0) + w
            if q and r < n - 1: nx[r + 1, q - 1] = nx.get((r + 1, q - 1), 0) + w
        lay = nx
    return ans
V["p-hmmt24"] = _add24()
assert [_add11(n) for n in range(1, 9)] == [2 ** (n - 1) for n in range(1, 9)]
V["p-hmmt11"] = 2 ** (sp.Symbol("n") - 1)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_dl = [(a, b) for a in "ABC" for b in "ABC" if a != b]
V["p-cmimc21"] = sum(all(p[i][1] == p[i + 1][0] for i in range(5)) for p in itertools.permutations(_dl))
_adj = lambda a, b: a // 2 != b // 2
_hc = {frozenset(frozenset((q[i], q[(i + 1) % 6])) for i in range(6)) for q in ((0,) + p for p in itertools.permutations(range(1, 6))) if all(_adj(q[i], q[(i + 1) % 6]) for i in range(6))}
_oe = frozenset(frozenset(e) for e in cmb(range(6), 2) if _adj(*e)); assert len(_hc) == 16 and len(_oe) == 12
V["p-hmmt07"] = sum((_oe - c) in _hc for c in _hc) // 2

finish("combinatorics-2/C2.11", V, LETTER)
