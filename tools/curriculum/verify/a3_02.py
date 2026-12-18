"""Independent computations for A3.2."""
from itertools import combinations, permutations, product
from math import comb, gcd, factorial, prod, isqrt
import sympy as s
from common import finish

x, y, z, t = s.symbols("x y z t")
R = s.Rational
V = {}

V["c1"] = sum(a*a*b for a,b in zip([1,2,4],[2,4,1]))
V["p1"] = len(set(permutations(s.Poly(x**3-5*x*x+8*x-4).all_roots())))
V["p2"] = len(set(s.Poly(x**3-3*x*x+3*x-1).all_roots()))
V["p3"] = 4*5-25*2
V["p4"] = max(a*a*b+b*b*c+c*c*a for a,b,c in permutations([1,3,5]))
V["p5"] = len(s.solve(x*x-8*x+16))
V["p6"] = s.log(16,R(1,2))
V["c2"] = "ABC"[len(s.polys.polytools.intervals(x**2+1))]
V["p7"] = len(s.solve_poly_system([y*y-x,(x-1)*y],x,y))
V["p8"] = sum(bool(b.is_real) for a,b in s.solve_poly_system([y*y-x+2,(x-1)*(y-1)],x,y))
V["p9"] = max(a+b for a,b in s.solve_poly_system([x*x+y*y-25,x*y-12],x,y))
V["p10"] = int(5==4)
V["r3"] = sum(a*a for a in s.solve(x*x-6*x+7))
V["r4"] = s.Poly(x*x-3*x+4).count_roots(0,s.oo)
V["r5"] = sum(a for a,b in s.solve_poly_system([y*y-4,2*y+x],x,y))
V["r6"] = 4*5-3*2
V["r7"] = len(s.solve_poly_system([x*y*y+y-2,y-2],x,y))
V["r8"] = len({a*a*b+b*b*c+c*c*a for a,b,c in permutations([-1,0,1])})
V["r9"] = max(a+b for a,b in s.solve_poly_system([x*x+y*y-8,x*y+4],x,y))
V["r10"] = R(12**2,4)
V["r12"] = s.sqrt(49-40)
V["h1"] = sum((a-b)*(b-c)*(a-c)>0 for a,b,c in permutations([1,2,3]))
V["h2"] = sum(b for a,b in s.solve_poly_system([y*y-x-1,(x-3)*(y-2)],x,y))
V["h3"] = len(s.solve_poly_system([y*y-x*x-1,x*(y-1)],x,y))
V["h4"] = sum(a**3 for a in s.solve(x*x-5*x+5))
V["h5"] = len(s.solve_poly_system([x*x+y*y-10,x*x*y*y-9],x,y))
V["m1"] = len(s.solve_poly_system([x+y-5,x*x+y*y-17],x,y))
V["m2"] = sum(b!=-2 for a,b in s.solve_poly_system([x-y*y,(x-4)*(y-2)],x,y))

# Compare the signed factorization and the resultant with direct expansion.
C = x*x*y + y*y*z + z*z*x
D = C.xreplace({x:y, y:x})
assert s.expand(C-D-(x-y)*(y-z)*(x-z)) == 0
assert s.expand(C+D-(x+y+z)*(x*y+y*z+z*x)+3*x*y*z) == 0
assert s.resultant(y*y-x,(x-1)*(y-1),y).expand() == s.expand((1-x)*(x-1)**2)
assert set(s.solve_poly_system([y*y-x,(x-1)*(y-1)],x,y)) == {(1,-1),(1,1)}
assert s.solve_poly_system([x*y*y+y-1,y-1],x,y) == [(0,1)]

V["orders"] = len(set(permutations([-1,-1,4])))
V["ages"] = min(s.solve([sum(s.symbols("a:5"))-u-j for u,j in zip(s.symbols("a:5"),[124,128,130,136,142])],s.symbols("a:5")).values())
V["rotate"] = len({(a[i:]+a[:i]) for a in [(2,3,7)] for i in range(6)})
V["fractions"] = s.solve((10-9)*(z-1)-10,z)[0]
V["power"] = s.expand(x*(6-x)).subs(x,3)
V["cycle"] = "ABCDE"[[R(2,3),1,R(4,3),2,R(7,3)].index(prod(s.solve_poly_system([x*y+1-4*y,y*z+1-z,3*z*x+3-7*x],x,y,z)[0]))]
V["feasible"] = len([1 for a,b in s.solve_poly_system([x*x+y*y-5,x*y-3],x,y) if a.is_real])
V["integral"] = next(a for a,b in s.solve_poly_system([x*x+y*y-x*y-13,x+y-2*x*y+17],x,y) if a.is_integer and a<b)
V["complex"] = max(a+b for a,b in s.solve_poly_system([x*x+y*y-31,x**3+y**3-154],x,y))
V["positive"] = "ABCDE"[[s.sqrt(448),10*s.sqrt(3)+s.sqrt(7),15,4+s.sqrt(112),20].index(next(a*a+b*b for a,b in s.solve_poly_system([x**4+x*y**3-336,y**4+x**3*y-112],x,y) if a.is_positive and b.is_positive))]
assert all(p.subs({x:-3,y:2,z:4})==0 for p in [x*x+1-3*y-z,y*y+33-7*z+3*x,z*z-5-y+3*x])
assert {a*a+b*b for a in range(1,72) for b in range(1,72) if a*b+a+b==71 and a*b*(a+b)==880}=={146}
finish("algebra-3/A3.2", V)
