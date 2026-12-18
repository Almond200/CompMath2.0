"""Independent computations for A3.4."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = R(36-14,2)
V["p1"] = max(k*(9-k) for k in range(10))
V["p2"] = s.limit(9-x*x,x,3,dir='-')
V["p3"] = -s.expand((x-3)**2*(x+6)).coeff(x)
V["p4"] = R(16,3)**3+4*R(8,3)**3
V["p5"] = sum(w*d for w,d in zip([6,2,1],[1,-1,0]))
V["p6"] = 7*2-5-2
assert s.discriminant(x**3-6*x*x+11*x-t,x).expand()==s.expand(4-27*(6-t)**2)
V["p7"] = s.discriminant(x**3-3*x+1,x)
V["p8"] = max(s.solve(s.discriminant(x**3-3*x+t,x),t))
V["c2"] = "AB"[int(bool(min(s.solve(x**3-x))<0))]
V["p9"] = (1*2*3-6)**2
V["p10"] = (2/(3*s.sqrt(3)))**2
V["p11"] = min(k*k+(13-k)**2 for k in range(14))
V["p12"] = min(k*k+(13-k)**2 for k in range(5))
V["p13"] = sum(a*(a-b)*(a-c) for a,b,c in [(3,2,1),(2,1,3),(1,3,2)])
V["p14"] = max(12//3,12//2)
V["r1"] = 2*4**2
V["r2"] = -2*2**3
V["r3"] = s.Poly(x**3+x+1).count_roots(-s.oo,s.oo)
V["r4"] = max(i*(7-i) for i in range(8))
V["r6"] = min(s.solve(s.discriminant(x**3-12*x+t,x),t))
V["r8"] = s.expand(x**3-(x-1)**2*(x+2)).coeff(x)
V["r10"] = min((k-2)**2 for k in range(3,6))
V["r11"] = max(3*a+2*b+c for a,b,c in permutations([1,2,4]))
V["r12"] = prod([0,2,5])
V["h1"] = 1/s.sqrt(sum(R(1,k*k) for k in [6,8,12,24]))
V["h2"] = 1/s.sqrt(sum(R(1,k*k) for k in [8,12,24]))
V["h3"] = min(a*a+b*b+(20-a-b)**2 for a in range(1,4) for b in range(1,20-a))
V["h4"] = 27*(2/(3*s.sqrt(3)))**2
V["m1"] = max(a*b*c*(12-a*b*c) for a,b,c in product(range(7),repeat=3) if a+b+c==6 and a*a+b*b+c*c==14)
V["m2"] = 3*3**3

# Contact, endpoint reconstruction, and the two counterexamples to weighting Schur.
assert s.expand(x**3-3*t*t*x+2*t**3-(x-t)**2*(x+2*t)) == 0
assert 2*10**3+(-14)**3 == -744
for u in [1/s.sqrt(3), -1/s.sqrt(3)]:
    a,b,c = 2+u,2+u,2-2*u
    assert s.expand(a+b+c) == 6 and s.expand(a*b+b*c+c*a) == 11
    assert s.simplify(27*(a*b*c-6)**2) == 4
assert [a*a*(a-b)+2*b*b*(b-a) for a,b in [(3,2),(5,4)]] == [1,-7]
assert min(a*a+b*b+(11-a-b)**2 for a in range(3) for b in range(12-a)) == 45

V["cap"] = max(a*(10-a) for a in range(4))
V["zero"] = min(s.solve(x**3-12*x+16))
V["prefix"] = sum(a*(b-c) for a,b,c in zip([7,7,1],[5,2,2],[4,3,2]))
V["median"] = max(R(2*m,5) for m in range(101))
V["middle"] = s.prod(s.solve(x*x-4*x+3))*2
V["unit"] = 5**2+9**2-6**2-8**2
V["signs"] = min(((2*k-2018)**2-2018)//2 for k in range(2019) if (2*k-2018)**2>2018)
V["eq"] = sum(u*(u-v)*(u-w)>0 for u,v,w in [(5,4,3),(4,3,5),(3,5,4)])
V["binary"] = abs(min(sum(a[i]*a[j]*2**(i+j) for i in range(10) for j in range(i)) for a in product([-1,1],repeat=10)))
V["weighted"] = min(16*j*(10-2*j) for j in range(1,5) if j<10-2*j)
V["odd"] = "ABCDE"[[-1003,-1,-2006,-2005].index(min(((k%2)**2-k)//2 for k in range(2008)))]
assert s.expand((x-s.Rational(2,3))**2*(x+s.Rational(1,3)))==x**3-x**2+R(4,27)
assert max(a*b*c+a*b+b*c+c*a for a in range(11) for b in range(11-a) for c in [10-a-b])==69
assert s.discriminant(x**3-5*x*x+4*x-t,x)==-27*t*t-140*t+144
finish("algebra-3/A3.4", V)
