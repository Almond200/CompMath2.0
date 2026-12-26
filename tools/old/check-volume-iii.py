"""Author diagnostics for CR-12. Run with Python 3 from the repository root."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, permutations, product
import json
from math import comb, factorial, gcd, isqrt, prod
from pathlib import Path
import re

from sympy import I, Matrix, Poly, Rational, expand, factorint, rem, sqrt, symbols
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'curriculum'))
from verify.common import live_keys

CUR = Path(__file__).resolve().parents[2] / 'curriculum'
KEYS = live_keys()
checked = set()
x = symbols('x')


def archive(slug, value):
    stored = KEYS[slug]
    if isinstance(stored, list):
        assert str(value) in stored, (slug, value, stored)
    else:
        assert int(stored) == value, (slug, value, stored)
    checked.add(slug)


def architecture():
    books = json.loads((CUR / 'data/index.json').read_text())['books']
    available = {s['id'] for b in books if b['prefix'].endswith('2')
                 for c in b['chapters'] if c['id'] != 'A2.22' for s in c['sections']}
    available -= {'A2.10.5', 'N2.1.6', 'N2.3.3', 'C2.10.4'}
    expected = set()
    for prefix, folder in [('A3', 'algebra'), ('N3', 'number-theory'), ('C3', 'combinatorics')]:
        course = next(b for b in books if b['prefix'] == prefix)
        tests = (CUR / f'history/{prefix}-STRESS-TESTS.md').read_text()
        expected.update(re.findall(r'\x60(\d{4}-[a-z0-9-]+)\x60', tests))
        rows = re.split(r'^## (\w3\.\d+)$', tests, flags=re.M)[1:]
        assert rows[::2] == [ch['id'] for ch in course['chapters']]
        prior = available.copy()
        count = 0
        for ch, case in zip(course['chapters'], rows[1::2]):
            cid = ch['id']
            assert '**Test.**' in case and '**Archive.**' in case, cid
            path, = (CUR / f'books/{folder}-3').glob(f"{prefix}.{int(cid.split('.')[1]):02}-*.md")
            doc = path.read_text()
            for label in ('Boundary and purpose', 'Opening investigation', 'Mastery and onward direction'):
                assert doc.count(f'**{label}.**') == 1, cid
            sections = doc.split('\n### ')[1:]
            assert len(sections) == len(ch['sections']), cid
            for s, section in zip(ch['sections'], sections):
                sid = s['id']
                assert section.startswith(sid + ' ' + s['title'] + '\n'), sid
                refs, = re.findall(r'^\*\*Builds on\*\* (.+)\.$', section, re.M)
                for dep in refs.split(', '):
                    assert dep in prior, (sid, dep)
                if '\nSecond pass.' not in section:
                    prior.add(sid)
                count += 1
        print(prefix, len(course['chapters']), 'chapters,', count, 'sections')
    return expected


def algebra():
    # A3.1–2. Count distinct real lifts, then check projected and actual pairs.
    for t, count in [(2, 0), (Rational(5, 2), 1), (3, 2)]:
        for sign in (-1, 1):
            p = (x*x+1)**2 + x*x - sign*t*x*(x*x+1)
            assert Poly(p, x).count_roots() == count
    assert expand((x*x+16*x+48)*(x*x+24*x+128)-((x+10)**2-36)*((x+10)**2-4)) == 0
    archive('2025-smt-algebra-4', -2*10)
    archive('2026-aime-i-6', prod(e+1 for e in factorint(2026**20).values()))
    assert {a*a*b+b*b*c+c*c*a for a,b,c in permutations([1,2,4])} == {34,40}
    for rhs, solutions in [(1, {-1,1}), (0, {-1,0,1})]:
        assert {y for y in range(-3,4) if (y*y-1)*(y-rhs) == 0} == solutions
    archive('2025-smt-algebra-5', 2*25-8**2)

    # A3.3–4. Check realizations as well as necessary conditions.
    r = 1+2*(x-1)+Rational(3,4)*(x-1)**2
    assert r.subs(x,-1) == 0 and rem(r,(x-1)**2,x) == 2*x-1
    q = x*x-15*x+85
    p = expand(x**3*q-prod(x-i for i in range(1,6)))
    assert all(q.subs(x,i) != 0 for i in range(1,6))
    archive('2024-hmmt-february-algebra-and-number-theory-4', F(p.subs(x,0),q.subs(x,0)))
    roots = (4, 2+I, 2-I)
    cubic = expand(prod(x-z*z for z in roots))
    n = -6*cubic.coeff(x,2)
    assert expand(cubic-(x**3-n*x**2/6+(n-11)*x-400)) == 0
    assert len({expand(sum(s*z for s,z in zip(signs,roots))) for signs in product([-1,1],repeat=3)}) == 7
    assert n == max(i for i in range(145) if i*i == 144*(i-11))
    archive('2026-aime-ii-11', int(n))
    for z in [-1/sqrt(3),1/sqrt(3)]:
        triple = (2+z,2+z,2-2*z)
        assert expand(prod(triple)-6+2*z/3) == 0
        assert expand(sum(t*t for t in triple)) == 14
    weights = (6,8,12,24)
    minimum = 1/sqrt(sum(Rational(1,c*c) for c in weights))
    assert sum((minimum/c)**2 for c in weights) == 1
    assert expand(2*x**3-3*x**2+1-(x-1)**2*(2*x+1)) == 0
    archive('2024-smt-algebra-8', str(minimum).replace('*',''))

    # A3.5–7. Squaring a permutation, a hidden linear recurrence and inversion.
    squares = Counter(tuple(p[i] for i in p) for p in permutations(range(4)))
    assert squares[1,0,3,2] == 2 and squares[1,0,2,3] == 0
    archive('2021-hmmt-february-combinatorics-4',
            sum(all(p[p[p[i]]] == i and (p[i]-i)%3 for i in range(9)) for p in permutations(range(9))))
    for i in range(8):
        sums = [2*(2**j) + int(j==0) for j in range(i,i+2)]
        differences = [2*j for j in range(i,i+3)]
        assert (sums[1]==2*sums[0]) == (i>0)
        assert differences[0]-2*differences[1]+differences[2] == 0
    a,b = 1,5
    total = F(0)
    for i in range(1,31):
        c = 5*b-a
        assert b*b-a*c == 1 and 2*c-5*b == isqrt(21*b*b+4)
        total += F(1,b*c)
        assert total == F(b,c)-F(1,5)
        a,b = b,c
        correction = lambda k: k+(-1)**k*comb(k,2)
        assert sum(comb(i,k)*correction(k) for k in range(i+1)) == i*2**(i-1)+(i==2)
    limit = (5-sqrt(21))/2
    assert expand(limit**2-5*limit+1) == 0 and limit < 1
    assert expand(limit-Rational(1,5)-(23-5*sqrt(21))/10) == 0
    archive('2025-smt-algebra-9','(23-5sqrt(21))/10')
    archive('2024-smt-algebra-4',sum(F(2*k+3,prod(range(k,k+4))) for k in range(1,49)))

    # A3.8–10. Use shifted coefficients instead of numerical angle sums.
    a,b = 1,x
    for i in range(2,102):
        a,b = b,expand(2*x*b-a)
        if i == 5:
            assert expand(b-1-(x-1)*(4*x*x+2*x-1)**2) == 0
    archive('2024-smt-algebra-7', sum({(j-k)%16 for k in range(0,16,2)} == set(range(0,16,2)) for j in range(16)))
    archive('2024-smt-algebra-9', F(-101*b.diff(x).subs(x,-1), b.subs(x,-1)-1))
    poly = Poly(expand(sum((1+x)**k for k in range(5))),x)
    assert poly.nth(1)**2 == 2*poly.nth(2)*poly.nth(0)
    # Bound the median for every smaller iterate, without subtracting close cosines.
    threshold = F(1,2**2025)
    assert all(F(1,2*4**n) >= threshold for n in range(2,1013))
    archive('2025-pumac-division-a-algebra-5',next(n for n in range(2,1015) if F(2,4**n)<=threshold))
    archive('2024-aime-ii-13', int(expand(((1+I)**13-1)*((1-I)**13-1)))%1000)
    for radius, rank in [(2,8),(-1,4)]:
        assert Matrix([[z**k for k in range(8)] for r in (1,radius) for z in (r,-r,I*r,-I*r)]).rank() == rank
    archive('2024-aime-ii-11',sum(a*a*(b+c)+b*b*(a+c)+c*c*(a+b)==6000000
            for a in range(301) for b in range(301-a) for c in [300-a-b]))


def number_theory():
    # N3.1–2. Direct search checks reconstruction, minimality and saturation.
    assert {F(a,b) for a in range(-3,4) for b in range(1,6) if (a-15*b)%37==0} == {F(1,5)}
    archive('2021-smt-number-theory-2',next(n for n in range(2021,2034)
            if (30*n**3+143*n**2+117*n-56)%13 == 0))
    primes = [p for p in range(2,44) if all(p%d for d in range(2,isqrt(p)+1))]
    archive('2021-smt-number-theory-10',next(n for n in range(1,1395) if
            sum(pow(n,44,p)==p-1 for p in primes)>=3))
    powers = [pow(12,i,320) for i in range(8)]
    assert len(set(powers[:7])) == 7 and powers[7] == powers[3]
    towers = [(2018,2019,2020),(2019,2020,2021),(2020,2020,2020),(2021,2020,2019),(2022,2021,2020)]
    archive('2021-smt-number-theory-8',sum(pow(a,b**c,2020) for a,b,c in towers)%2020)
    archive('2024-hmmt-february-algebra-and-number-theory-6',
            sum(n for n in range(50,101) if pow(2,factorial(n),2*n+3)!=1))

    # N3.3–5. Check CRT reconstruction by two independent unit calculations.
    assert [i for i in range(17) if comb(16,i)%9==0] == [8]
    assert next(n for n in range(1,730) if pow(10,n,729)==1)==81
    v = prod(range(300,1101,5))
    archive('2023-smt-discrete-3',len(str(v))-len(str(v).rstrip('0')))
    m = factorial(2025)
    quotient = (-pow(m//2017,-1,2017))%2017
    assert (quotient*factorial(8))%2017 == 1
    archive('2025-hmmt-february-algebra-and-number-theory-6',F(quotient,2017))
    assert sum(gcd(i,j)==1 for i,j in product(range(1,7),repeat=2)) == 23
    assert sum(6//j for j in range(1,7)) == 14
    archive('2025-hmmt-february-algebra-and-number-theory-1',
            sum(d for d in range(1,factorial(9)+1,10) if factorial(9)%d==0))
    archive('2026-aime-i-8',sum(prod(pow(p,e,12) for p,e in zip((7,11,13,17),es))%12==5
                                for es in product(range(18),repeat=4))%1000)
    for modulus,target,count in [(729,81,18),(729,27,0),(729,0,27),(32,4,8)]:
        assert sum(x*x%modulus==target for x in range(modulus)) == count
    archive('2024-aime-i-13',next(n for p in primes for n in range(1,p*p) if (n**4+1)%(p*p)==0))
    archive('2023-smt-discrete-6',prod({i*(i+1)%103 for i in range(103)}-{0})%103)

    # N3.6–7. Exhaustive box versus the seed orbit, then a two-seed norm.
    least = [min(a*7+b*11 for a,b in product(range(6),repeat=2) if (a*7+b*11)%6==r) for r in range(6)]
    assert least == [0,7,14,21,22,11] and max(least)-6 == 16
    seen = set()
    todo = [(4,4,4)]
    while todo:
        a,b,c = t = todo.pop()
        if t in seen or min(t)<1 or max(t)>200:
            continue
        seen.add(t)
        todo.extend([(b*c-a,b,c),(a,a*c//2-b,c),(a,b,a*b-c)])
    assert seen == {(a,b,c) for a,b,c in product(range(2,201,2),repeat=3) if a*a+2*b*b+c*c==a*b*c}
    archive('2022-smt-discrete-10',len(seen))
    assert {(a,b) for a,b in product(range(-7,8),repeat=2)
            if a*a-2*b*b==7 and 1<=a+b*sqrt(2)<3+2*sqrt(2)} == {(3,-1),(3,1)}

    a,b = 0,1
    for i in range(1,257):
        a,b = b,(a+b)%127
        if i == 64:
            assert (a,b)==(80,40)
        if i == 128:
            assert (a,b)==(0,126)
        if (a,b)==(0,1):
            break
    archive('2017-hmmt-february-algebra-and-number-theory-9',i)

    # N3.8–9. Direct enumeration deliberately ignores digit state reductions.
    assert Counter(n+int(str(n)[::-1]) for n in range(1000,10000))[11110] == 81
    assert all(n+int(str(n)[::-1])!=11010 for n in range(1000,10000))
    archive('2020-smt-discrete-4',next(n for n in range(2020,1000000,2020) if len(set(str(n)))==len(str(n))))
    archive('2026-aime-ii-4',sum(int(str(n),max(2,int(max(str(n)))+1))==n for n in range(1,1000)))
    assert len({F(a,b) for b in range(1,11) for a in range(1,2*b//3+1)}) == 21
    archive('2025-hmmt-february-algebra-and-number-theory-4',sum(4050//(2*j+1) for j in range(-1000,1001)))
    best = 0
    for m in range(1,1000):
        sums = Counter(a+b for a,b in combinations([d for d in range(1,m+1) if m%d==0],2))
        best = max([best]+[s for s,k in sums.items() if k>1])
    archive('2023-hmmt-february-algebra-and-number-theory-7',best)


def combinatorics():
    # C3.1–2. Sample objects directly, without using completion weights.
    matrices = [m for m in product(range(2),repeat=9)
                if [sum(m[i:i+3]) for i in (0,3,6)] == [sum(m[j::3]) for j in range(3)] == [2,1,1]]
    assert len(matrices)==5 and sum(m[0]==0 for m in matrices)==1
    pandigital = set('0123456789')
    archive('2024-hmmt-february-combinatorics-10',
            sum(set(str(2*int(''.join(p)))) == pandigital for p in permutations('0123456789') if p[0] in '1234'))
    counts = Counter(sum(i==p[i] for i in range(5)) for p in permutations(range(5))
                     if all(p[i]==i or p[p[i]]!=i for i in range(5)))
    assert [counts[i] for i in range(6)] == [24,30,20,0,0,1]
    archive('2022-hmmt-february-combinatorics-1',
            sum(min(t,16-t,51-t,19-t,92-16-51+t,35-16-19+t,63-51-19+t)>=0 for t in range(36)))
    archive('2020-hmmt-february-combinatorics-2',sum(len({i%5,i%6,i%7})==3 for i in range(1,421)))

    # C3.3–4. Check disjointness, both barriers and the parity filter.
    def path(y,north):
        return {(i-(i>north), y+(i>north)) for i in range(4)}
    assert sum(path(0,i).isdisjoint(path(1,j)) for i,j in product(range(3),repeat=2))==3
    archive('2021-cmimc-combinatorics-and-computer-science-division-1-3',
            sum(all(sum(p[i:i+k])%7 for k in range(2,7) for i in range(8-k)) for p in permutations(range(7))))
    for n,count in [(10,162),(12,486)]:
        assert sum(sum(p)==0 and all(abs(sum(p[:i]))<=2 for i in range(n))
                   for p in product([-1,1],repeat=n))==count
    dp = Counter({(0,0):1})
    for j in range(1,33):
        dp.update({(i+1,(p+j)%2):v for (i,p),v in dp.items()})
    assert dp[16,0] == (comb(32,16)+comb(16,8))//2
    archive('2021-cmimc-combinatorics-and-computer-science-division-1-7','(choose(32,16)+choose(16,8))/2')

    # C3.5–7. Separately count weighted histories, rooted words and orbits.
    assert sum(sum(a!=b for a,b in zip(w,w[1:]+w[:1]))==2 for w in product(range(2),repeat=4))==12
    archive('2023-pumac-division-b-combinatorics-1',
            sum(all(not (i&(i<<1)) for i in w) and not (w[0]&w[1])
                for w in product(range(16),repeat=2) if any(w)))
    archive('2025-smt-discrete-2',sum('ab' not in s and 'ac' not in s
            for s in map(''.join,product('abc',repeat=5))))
    for n,sums in [(7,[36,28,28,36]),(8,[72,64,56,64])]:
        assert [sum(comb(n,k) for k in range(i,n+1,4)) for i in range(4)] == sums
    totals = [0]*502
    term = 1
    for i in range(10001):
        totals[i%502] += term
        term = term*(10000-i)//(i+1)
    archive('2026-aime-i-13',sum(t%503==0 for t in totals))
    assert sum(comb(4,k-1)*comb(5,k)*96*factorial(k)*factorial(5-k) for k in range(1,6))==184320
    orders = Counter(p[1] for p in permutations(range(1,7)) if p[0]==1 and
                     len({sum(p[:i])%7 for i in range(6)})==6)
    assert [orders[i] for i in range(2,7)]==[2,5,2,5,0]
    words = list(product(range(2),repeat=6))
    def hits(w):
        return sum(w[i]*w[i-1] for i in range(len(w)))
    def orbit(w):
        return min(w[i:]+w[:i] for i in range(len(w)))
    orbits = set(map(orbit,words))
    assert [sum(w[i:]+w[:i]==w and hits(w)==0 for w in words) for i in range(6)] == [18,1,3,4,3,1]
    assert len({min(w,orbit(w[::-1])) for w in orbits if hits(w)==0})==5
    p = F(sum(any(all(w[i]*w[i-k]==0 for i in range(8)) for k in range(8))
              for w in product(range(2),repeat=8)),256)
    archive('2024-aime-i-11',p.numerator+p.denominator)

    # C3.8–9. Exact feasibility, posterior and finite population checks.
    def scores(results):
        wins = [0]*4
        for edge,side in zip(combinations(range(4),2),results):
            wins[edge[side]] += 1
        return tuple(sorted(wins))
    possible = set(map(scores,product(range(2),repeat=6)))
    assert (0,0,3,3) not in possible and (1,1,2,2) in possible
    archive('2020-cmimc-combinatorics-and-computer-science-7',
            min(comb(i,2)+comb(2020-i,2) for i in range(2021)))
    assert [F(b,a+b) for a,b in [(1,3),(1,1)]] == [F(3,4),F(1,2)]
    divisors = list(factorint(factorial(20)).items())
    archive('2020-smt-discrete-2',prod(F(e+1-factorint(2000).get(p,0),e+1) for p,e in divisors))
    ties = [n for n in range(14,60) if any(comb(r,4)*comb(n-r,3)==comb(r,5)*comb(n-r,2)
                                            for r in range(7,n-6))]
    archive('2026-aime-ii-5',sum(ties[:5]))

    # C3.10–11. Solve transient visits independently and compare sampling laws.
    visits = (Matrix.eye(2)-Matrix([[0,Rational(1,2)],[Rational(1,2),0]])).inv()
    win = visits*Matrix([0,Rational(1,2)])
    assert (visits*win)[0]/win[0] == Rational(8,3)
    assert sum(max(i,F(7,2)-1) for i in range(1,7))/6 == F(23,6)
    weights = [(i,comb(20,i)*comb(20,j)) for i in range(21) for j in range(i+1)]
    archive('2021-cmimc-combinatorics-and-computer-science-division-1-6',
            F(sum(i*w for i,w in weights),sum(w for i,w in weights)))
    assert [F(sum(hits(w)==2 for w in pool),len(pool)) for pool in (words,orbits)] == [F(15,64),F(3,14)]
    # One pack has a symmetric distribution on odd parity masks. Test the
    # return formula independently by reducing the chain to Hamming weights.
    ways = [1]+[0]*7
    for _ in range(2025):
        ways = [sum(ways[s^bit] for bit in (1,2,4)) for s in range(8)]
    size = 3**2025
    transitions = Matrix([[sum(ways[s^t] for t in range(8) if bin(t).count('1')==k)
                           for k in range(4)] for s in (0,1,3,7)])
    hitting = (size*Matrix.eye(3)-transitions[1:,1:]).inv()*Matrix([size]*3)
    archive('2025-pumac-division-a-combinatorics-4',1+(transitions[0,1:]*hitting)[0]/size)
    types = Counter(w.count(0) for w in product(range(3),repeat=7) if sum(w)%3==0 and
                    sum(w[i]*w[(i+1)%7]*w[(i+3)%7] for i in range(7))%3==0)
    assert [types[i] for i in range(8)] == [0,84,168,42,56,42,0,1]
    archive('2026-aime-ii-15',sum(types.values()))


if __name__ == '__main__':
    expected = architecture()
    algebra()
    number_theory()
    combinatorics()
    assert expected == checked, expected ^ checked
    print(len(checked), 'distinct archive keys matched. Constructed checks passed.')
