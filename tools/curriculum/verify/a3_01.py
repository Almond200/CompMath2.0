"""Independent computations for A3.1."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = R(5,2)+R(2,5)
V["c2"] = "ABC"[[6,5,4].index(2+3)]
assert [s.Poly((x*x+1)**2-a*x*(x*x+1)+9*x*x,x).sqf_part().count_roots(-s.oo,s.oo) for a in [5,6,R(25,4),R(13,2),7]]==[0,2,4,3,2]
V["p1"] = len(s.solve(x*x+3*x-4))
V["p2"] = s.Poly(4*(x*x+4)**2-41*x*(x*x+4)+100*x*x,x).sqf_part().degree()
V["p3"] = s.solve(s.sqrt(x+12)-s.sqrt(x)-2)[0]
V["p4"] = isqrt(30)
V["p5"] = len(s.solve_poly_system([x*x+y*y-9,x*y*y],x,y))
V["p6"] = sum(s.solve(x*x+9*x*x-10))
V["p7"] = len(s.solve(x*x-2*x+1))
V["p8"] = sum(s.solve(4**x-6*2**x+8,x))
V["p9"] = sum(s.solve((x*x+1)**2-3*x*(x*x+1)-10*x*x,x))
V["p10"] = sum(a*a for a in s.solve((x*x+1)**2-3*x*(x*x+1)-10*x*x,x))
V["p11"] = sum(s.solve((x*x-1)*(x*x-9)))
V["p12"] = sum((k*k-1)*(k*k-9)==-7 for k in range(-4,5))
V["r3"] = len(set(s.solve(x))- {0})
V["r4"] = len(s.solve_poly_system([x*x+y*y-2,x*x-y*y],x,y))
V["r5"] = prod(s.solve(x*x-7*x+1))
V["r6"] = s.Poly(x**4-7*x*x+1).count_roots(0,s.oo)
V["r8"] = isqrt(17)
V["r9"] = sum(a**3 for a in s.solve(x*x-2*x-1))
V["r10"] = len(s.solve((x-2)**4-5*(x-2)**2+4))
V["r12"] = len(s.solve(x**4-10*x*x+9))
V["h1"] = -sum([4,12,8,16])//2
V["h2"] = len(s.solve((x*x+4)**2-10*x*(x*x+4)+24*x*x))
V["h3"] = s.solve((2+x/2)-10,x)[0]
V["h4"] = sum(s.solve((x*x-4*x+1)**2-4*x*x))
V["h5"] = len(s.solve((s.sqrt(x+9)-s.sqrt(x))**4-5*(s.sqrt(x+9)-s.sqrt(x))**2+4,x))
V["m1"] = sum(a**4 for a in s.solve(x*x-3*x+1))
V["m2"] = sum(k*(k+1)*(k+5)*(k+6)==84 for k in range(-10,11))

# Successive inversions at the two thresholds and on each adjacent interval.
for a, expected in [(2,0), (R(5,2),1), (R(29,10),2)]:
    q = (x*x+1)**2 - a*x*(x*x+1) + x*x
    assert s.Poly(q, x).sqf_part().count_roots(-s.oo, s.oo) == expected
assert s.factor((x+1)*(x+2)*(x+4)*(x+5)-40) == x*(x+6)*(x**2+6*x+13)
assert s.expand((x+4)*(x+8)*(x+12)*(x+16) - ((x+10)**2-36)*((x+10)**2-4)) == 0
assert s.solve(s.sqrt(x+7)-s.sqrt(x)-1, x) == [9]
assert len(s.solve_poly_system([x*x+y*y-5,x*(x*x+y*y)-10],x,y)) == 2
assert len(s.solve_poly_system([x*x+y*y-5,x*x*(x*x+y*y)-20],x,y)) == 4

V["edge"] = s.Poly(2*(x*x+1)**2-13*x*(x*x+1)+18*x*x,x).sqf_part().count_roots(-s.oo,s.oo)
V["rad"] = sum(bool(s.solve(s.sqrt(x+5)-s.sqrt(x)-j,x)) for j in [-1,0,2,3])
V["cube"] = "ABCDE"[len(s.solve((x+1)*(x+2)*(2*x+3)))-2]
V["aime"] = prod(s.solve(x*x+18*x+30-2*s.sqrt(x*x+18*x+45),x))
V["sign"] = sum(a**3-3*a*b*b==11 for a,b in [(1,2),(-1,-2)])
V["ratio"] = next((a-b)*(c-d) for a,b,c,d in product(range(1,17),repeat=4) if 4*a==3*c and 4*b==3*d and s.sqrt(a*a+c*c)-s.sqrt(b*b+d*d)==15)
V["interval"] = sum(-1<k<=2 for k in [-1,0,3])
V["log"] = round(2**(sum(sign*__import__('math').log2(a)**3 for sign,a in zip([1,-1,-1,1],[3,6,12,24]))/6))
V["fixed"] = sum(len({s.simplify(f.subs(x,r)) for r in s.solve(x*x-5*x+1)})==1 for f in [x*x,x-1/x,(x-1/x)**2,x**3+x**-3])
V["geom"] = s.sqrt(R(180,20))**5
V["pair"] = s.solve(s.expand((x+1)*(x+t)-(x+4)*(x+5)).coeff(x),t)[0]
V["ap"] = s.expand(prod(x-i*s.sqrt(5) for i in [-3,-1,1,3])).coeff(x,2)
V["six"] = s.sqrt(25+8*s.sqrt(3))
V["fractions"] = next(s.simplify(1+(r-1)**2) for r in s.solve((x+1)*(x-3)/(5*(x+2)*(x-4))+(x+3)*(x-5)/(9*(x+4)*(x-6))-2*(x+5)*(x-7)/(13*(x+6)*(x-8))-R(92,585),x) if r>0)
V["radcube"] = "ABCDE"[(int((s.solve(y*(y+3)+1,y)[0]**3+9)**2)-55)//10]
assert s.expand((z-1)*(z*z-14*z+1))==s.expand((1+z)**3-2*(1-3*z)**2)
assert s.simplify(prod(x-i for i in [1,4,2,8,5,7]).subs(x,(9+V["six"])/2)+48*s.sqrt(3))==0
assert isqrt(2000*2008*2009*2017+1296)==4034036
assert s.simplify(prod(r for r in s.solve((x*x+4*x+1)**2+4*(x*x+4*x+1)+1,x) if r.is_real)-(3-s.sqrt(3)))==0
finish("algebra-3/A3.1", V)
