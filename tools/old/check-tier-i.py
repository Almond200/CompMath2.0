"""Author checks for Tier I. No problems are placed by this script."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
import json
from math import comb, factorial, gcd, isqrt, lcm
from pathlib import Path
import re

import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'curriculum'))
from verify.common import live_keys

ROOT = Path(__file__).resolve().parents[2]
CUR = ROOT / 'curriculum'
DB = ROOT / 'js/data/problems'


def coverage():
    books = json.loads((CUR / 'data/index.json').read_text())['books']
    known = {ch['id'] for book in books for ch in book['chapters']}
    existing = set()
    for b in books:
        if not b['prefix'].endswith('1'):
            continue
        for c in b['chapters']:
            existing.update(s['id'] for s in c['sections'])
            doc = (ROOT / c['file']).read_text()
            target, = re.findall(r'\*\*Independent check for (\w2\.\d+)\.\*\*', doc)
            assert target in known and target[0] == c['id'][0]
            assert doc.count('**Design revision.**') == doc.count('**Author check.**') == 1
    assert len(existing) == 209
    sources = list((ROOT / 'js/data/curriculum').glob('*-2/??.??.js'))
    # Check explicit Volume I section references in all written Volume II chapters.
    for p in sources + list((ROOT / 'js/data/curriculum').glob('*-2/matter.js')):
        for sid in re.findall(r'\b[AGNC]1\.\d+\.\d+\b', p.read_text()):
            assert sid in existing, (p, sid)
    print(len(existing), 'Tier I sections. Checked references from', len(sources), 'Tier II chapters.')


def chapter_checks():
    assert {(a*a+b*b, a+b) for a,b in product(range(-10,11),repeat=2)
            if a-b == 3 and a*b == 10} == {(29,7),(29,-7)}
    assert {((11-y)-(7-y))/2 for y in range(10)} == {2}
    assert F(9,10)/F(6,5) == F(3,4)
    assert 51-50 == 50-7**2 and 51 > 49  # Compare rationalized denominators.
    assert {t for t in range(-10,11) if t*t-16 == 9} == {-5,5}
    assert [sum((i-2)**2 == y for i in range(6)) for y in (4,9)] == [2,1]
    assert all((i*i-9) != 6*(i-3) for i in range(-20,21) if i != 3)
    assert max(i*(21-i) for i in range(1,21)) == 110
    a = 2
    for _ in range(6):
        a = 2*a+3
    assert a == 317
    assert (3-1)*(3-2)*(3+3) == 12

    assert 3*22+10+5*22-6 == 180
    # Scalene placements after a ray reversal, then a rational exterior intersection.
    assert (6-2)**2+2**2 == 2**2+(6-2)**2 != (6+2)**2+2**2
    # A=(0,0), B=(3,0), C=(0,3), D=(2,0), E=(0,1).
    assert 4-1 == 3 and 4/2-1 == 1 and (4-3)**2+1 == (3**2+3**2)/9
    assert 5**2+12**2 == 13**2 and 9**2+12**2 == 15**2
    assert (12+18)//3 == 10 and 84//21 == 4 and (13+14-15)//2 == 6
    assert {a//2 for a in (90,360-90)} == {45,135}
    x = F(7,6)
    assert x*x+16 == (x+3)**2 and x+3 == F(25,6)
    assert 3*(3**2+3**2)**2/16 == 3*(9/2)**2  # squared area of section

    assert sum(n%4 == 0 or n%6 == 0 for n in range(12,61)) == 17
    assert next(k**6//72 for k in range(1,10) if k**6%72 == 0) == 648
    assert 3*(3*30-84) == 18 and 20%gcd(30,84)
    assert next(n for n in range(20) if factorial(n)%12**5 == 0) == 12
    assert [[b for b in range(6,20) if (3+d)*b+9 == b*b+2] for d in (2,3)] == [[],[7]]
    assert [n for n in range(-20,21) if (2*n-1)//5 == -2] == [-4,-3]
    assert pow(2,100,12) == 4
    assert sum(6*x+9*y == 90 and x>y for x,y in product(range(16),repeat=2)) == 3
    assert [n for n in range(14,100,7) if n-int(str(n)[::-1]) == 27] == [63]

    assert max(len(c) for k in range(11) for c in combinations(range(1,11),k)
               if all(11-i not in c for i in c)) == 5
    assert factorial(6)//(2**3*factorial(3)) == 15
    assert sum(i+j<=10 for i,j in product(range(5),repeat=2)) == 25
    assert sum(sum(p)==4 for p in product(range(3),repeat=4)) == 19
    assert F(3,4)/(F(1,2)+F(3,4)) == F(3,5) and F(100-64,100) == F(9,25)
    assert sum(sum(a*b for a,b in zip(w,w[1:])) for w in product((0,1),repeat=5)) == 32
    words = [''.join(w) for w in product('01',repeat=6) if '11' not in ''.join(w)]
    assert len(words) == 21 and sum('11' not in w+w for w in words) == 18
    assert (F(1,4)+F(2,4))/2 == F(3,8)
    from itertools import permutations
    assert {s for s in map(''.join,permutations('ABCD'))
            if 'AC' in s and s.index('A')<s.index('B') and s[-1]!='D'} == {'DACB','ACDB'}


def exit_checks():
    assert F(4,5)*(85-15) == 56 and F(4,5)*85-15 == 53
    for start,missing in [(-2,{2}),(0,{0,2})]:
        assert set(range(6))-{i+1 for i in range(start,5) if i!=1} == missing
    assert 3**3+5**3 == 152 and 3**2+5**2 == 34
    assert F(2,3)**6 < F(1,10) < F(2,3)**5 and 18/32 < 1 < 18/16
    assert (20+12)*4/2 == 64 and 8**2+15**2 == 17**2 and 8*15/2 == 60
    assert 6**2+8**2 == 10**2 and 8-6 == 2 and 8+6 == 14
    assert 3**2+4**2+12**2 == 13**2 < 7**2+12**2 < 14**2
    assert next(n for n in range(12,181,12) if sum(n%d==0 for d in range(1,n+1))==18)==180
    assert all(7*b+11 != b*b+2 for b in range(7,12))
    assert {x+y for x,y in product(range(1,25),repeat=2) if 8*x+14*y==196} == {17,20,23}
    assert [len(set(range(2,101,6)) & set(range(i,101,9))) for i in (5,6)] == [5,0]
    assert pow(6,50,20) == pow(6,51,20) == 16
    assert sum(sum(p)==7 for p in product((1,2,3),repeat=3)) == 6
    assert F(1,6)/(F(1,6)+F(3,8)) == F(4,13)
    assert F(sum(w.count('TH') for w in map(''.join,product('TH',repeat=6))),64) == F(5,4)
    paths = [''.join(w) for w in product('RU',repeat=7) if w.count('R')==4]
    assert sum('UU' not in w and w[:3].count('R')!=2 for w in paths)==3
    assert sum(w.count('B')==3 and 'BB' not in w+w for w in map(''.join,product('BW',repeat=8)))==16


def archive_checks():
    keys = live_keys()
    aliases = json.loads((DB/'problem-aliases.json').read_text())
    def canon(k):
        return aliases.get(k,k)
    taken = {canon(k) for p in (CUR/'packets').glob('*.md') if not p.stem.endswith('-review')  # the volume Reviews use them
             for k in re.findall(r'(?:^\| [PF]\d+ \| |Twin )\x60([a-z0-9-]+)\x60',p.read_text(),re.M)}
    ratings = json.loads((DB/'difficulty-ratings.js').read_text().split(' = ',1)[1].strip().rstrip(';'))['ratings']
    doc = (CUR/'TIER-I-ASSESSMENTS.md').read_text()
    pool = dict(re.findall(r'\x60(\d{4}-[a-z0-9-]+)\x60 \((\d+)\)', doc))
    seen = set()

    def check(k,value,options=None):
        assert canon(k) not in seen and canon(k) not in taken, k
        seen.add(canon(k))
        assert int(pool[k]) == ratings[k]['elo'], k
        # Options transcribed in source order. Squared lengths/areas where indicated.
        if options is not None:
            assert options.count(value) == 1, k
            assert 'ABCDE'[options.index(value)] == keys[k], k
        else:
            assert int(keys[k]) == value, k

    from sympy import sqrt, symbols, solve
    x = symbols('x')
    roots = solve(3/(x+4)-4/(x+3)-4/(x-3)+3/(x-4),x)
    check('2026-amc-10b-4',max(roots),[sqrt(21),3+sqrt(7),6,sqrt(37),4+sqrt(13)])
    check('2024-amc-12b-13',min(2*a*a+2*b*b-16*a-4*b for a,b in product(range(-8,9),repeat=2)),
          [-54,-46,-34,-16,16])
    check('2021-fall-amc-10a-20',sum(b*b<=4*c and c*c<=4*b for b,c in product(range(1,10),repeat=2)),[4,6,8,12,16])
    check('2026-aime-ii-1',sum(4+9*d for d in range(1,31) if 20%d==30%d==0))
    check('2025-aime-i-4',sum(12*a*a-a*b-6*b*b==0 for a,b in product(range(-100,101),repeat=2)))
    check('2026-amc-10a-9',12*F(12,9),[12,14,15,16,17])
    foot, = solve(x*sqrt(3)-(1-x/sqrt(3)),x)
    crossing, = solve(x*sqrt(3)-(1-x/sqrt(3))/2,x)
    check('2025-amc-12b-10',1-crossing/foot,[F(3,7),sqrt(3)/4,F(4,9),F(5,11),4*sqrt(3)/15])
    abscissa, = solve((x+5)**2-x*x-256+361,x)
    check('2026-amc-12b-10',19*sqrt(361-abscissa**2),[186*sqrt(2),152*sqrt(3),264,187*sqrt(2),108*sqrt(6)])
    check('2017-amc-10b-15',6*F(9,25),[1,F(42,25),F(28,15),2,F(54,25)])
    check('2009-aime-ii-3',isqrt(2*100**2))
    # Signed rises in the three crossings. Interior points exclude the retraced diagonal.
    areas = {F(900*s*s,s*s+1) for s in (1,3)}
    assert areas == {450,810}
    check('2011-aime-ii-2',max(areas))
    check('2026-amc-10a-11',sum(n for n in range(100,1000) if n!=240 and lcm(n,240) in (n,240)),
          [960,1680,2160,2280,2400])
    check('2026-amc-12b-9',min(a+b for a,b in product(range(1,102),repeat=2) if 20*a+26*b==2026),
          [71,80,83,86,88])
    divisors = [n for n in range(17,676) if 273436%n==16 and 272760%n==15]
    assert divisors == [45]
    check('2025-amc-10a-17',divisors[0]//10,[0,1,2,3,4])
    check('2015-aime-ii-1',next(n for n in range(1,2000) if 50*n%39==25*n%29==0)%1000)
    pairs = Counter(a*b for a,b in product(range(1,73),repeat=2))
    check('2019-aime-ii-3',sum(pairs[70//c]*pairs[72//e] for c,e in product(range(1,72),repeat=2)
                              if 70%c==72%e==71%(c*e)==0))
    check('2024-amc-10a-9',comb(6,2)**2*comb(4,2)**2//6,[720,1350,2700,3280,8100])
    check('2023-amc-12b-8',sum(t[0]==i for i in range(1,14) for t in combinations(range(13),i)),
          [256,136,108,144,156])
    check('2022-amc-12b-12',F(sum(max(t)>4 and sorted(t)[-2]>2 for t in product(range(1,7),repeat=4)),6**4),
          [F(2,3),F(19,27),F(59,81),F(61,81),F(7,9)])
    check('2026-amc-10b-16',sum(all({w[i],w[i-1]}!={'R','B'} for i in range(4))
                               for w in product('RBW',repeat=4)),[29,30,32,34,35])
    check('2017-aime-ii-4',sum(sum(d*3**j for j,d in enumerate(t))<=2017
                              for k in range(1,8) for t in product((1,2),repeat=k)))
    assert len(seen)==len(pool)==21
    print('20 candidates and 1 boundary control. Keys, ratings, duplicates and prior placements checked.')


if __name__ == '__main__':
    coverage()
    chapter_checks()
    exit_checks()
    archive_checks()
