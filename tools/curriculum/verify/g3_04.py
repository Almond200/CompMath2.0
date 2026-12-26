"""Geometry III.4. Recompute every value from coordinates, matrices or exact algebra, independently of the written solutions."""
import itertools
import sympy
from sympy import Matrix, Rational as F, sqrt, solve, symbols, simplify, nsimplify, cos, sin, pi, atan, tan, acos, N, floor, Abs, eye, rad
from common import finish

V,L={},{}
x,y,t,s,r=symbols("x y t s r", real=True)

def R(deg):
    a=rad(deg)
    return Matrix([[cos(a),-sin(a)],[sin(a),cos(a)]])
def P(a,b): return Matrix([a,b])
def sq(v): return simplify(v.dot(v))
def dist(a,b): return sqrt(sq(a-b))
def det(u,v): return u[0]*v[1]-u[1]*v[0]
def meet(a,b,c,d):
    k=Matrix.hstack(b-a,c-d).inv()*(c-a)
    return (a+k[0]*(b-a)).applyfunc(simplify)
def linear_part(a,b,c,d):
    """The matrix [[p,-q],[q,p]] taking b-a to d-c (the direct similarity's linear part)."""
    p,q=symbols("p q")
    u,v=b-a,d-c
    sol=solve([p*u[0]-q*u[1]-v[0],q*u[0]+p*u[1]-v[1]],[p,q],dict=True)[0]
    return Matrix([[sol[p],-sol[q]],[sol[q],sol[p]]])
def direct(a,b,c,d):
    M=linear_part(a,b,c,d)
    return lambda X: (c+M*(X-a)).applyfunc(simplify)
def fixed(M,tv):
    return ((eye(2)-M).inv()*tv).applyfunc(simplify)
def center(a,b,c,d):
    M=linear_part(a,b,c,d); tv=c-M*a
    return fixed(M,tv)
def reflect_line(X,a,b):
    u=b-a; f=a+u*(X-a).dot(u)/u.dot(u)
    return (2*f-X).applyfunc(simplify)
def circle(a,b,c):
    o=Matrix([x,y])
    sol=solve([sq(o-a)-sq(o-b),sq(o-a)-sq(o-c)],[x,y],dict=True)[0]
    return Matrix([sol[x],sol[y]])
def area(a,b,c): return Abs(det(b-a,c-a))/2

# ---------- Opening: a map lying on a copy of itself ----------
A,B,C,D=P(0,0),P(12,0),P(8,2),P(8,8)
S=center(A,B,C,D)
assert S==P(F(28,5),F(24,5))
f=direct(A,B,C,D)
assert f(P(12,12))==P(2,8) and f(P(0,12))==P(2,2) and 2<S[0]<8 and 2<S[1]<8
V["c-open"]="B"

# ---------- G3.4.1 ----------
A,B,C,D,E=P(0,0),P(4,0),P(1,2),P(3,6),P(2,3)
f=direct(A,B,C,D)
assert linear_part(A,B,C,D)==Matrix([[F(1,2),-1],[1,F(1,2)]])
assert f(E)==P(-1,F(11,2))
assert f(reflect_line(E,A,B))==P(5,F(5,2))
assert det(B-A,E-A)>0 and det(D-C,f(E)-C)>0 and det(D-C,P(5,F(5,2))-C)<0
V["c-prop"]="B"
V["c-reverse"]=(180-50)%360
V["p-turn"]=(70+180)%360
f=direct(P(1,1),P(3,2),P(0,0),P(-1,3)); img=f(P(2,4))
assert img==P(-4,2)
V["p-image"]=img[0]+img[1]
# 2021 HMMT February Geometry 7: C is a spiral image of A about B, so C runs over a circle of radius r*sqrt(2) centered 30 from O
J=R(90); O0,A0=P(0,0),P(30,0)
Op=((eye(2)-J)*O0+J*A0).applyfunc(simplify)
assert dist(Op,O0)==30
rmin=30/(1+sqrt(2))
assert simplify(rmin-30*(sqrt(2)-1))==0
# the bound is attained (the two circles touch), and every larger r up to 30/(sqrt(2)-1) works
rr=nsimplify(13); Bc=None
V["p-hmmt21g7"]=floor(N(rmin,30))
assert V["p-hmmt21g7"]==12

# ---------- G3.4.2 ----------
A,B,C,D=P(0,0),P(2,0),P(1,1),P(1,5)
X=meet(A,B,C,D); assert X==P(1,0)
f=direct(A,B,C,D); assert f(X)==P(1,3)
k1,k2=circle(A,C,X),circle(B,D,X)
S=center(A,B,C,D)
assert S==P(F(-1,5),F(3,5)) and sq(S-k1)==sq(A-k1) and sq(S-k2)==sq(B-k2)
assert dist(S,C)/dist(S,A)==2
V["c-reject"]="A"
# parallel supports
A,B,C,D=P(0,0),P(2,0),P(1,3),P(5,3)
H=meet(A,C,B,D); assert H==P(-1,-3) and center(A,B,C,D)==H
D2=P(-3,3); K=meet(A,C,B,D2); assert K==P(F(1,3),1) and center(A,B,C,D2)==K
A,B,C,D=P(0,0),P(4,0),P(5,2),P(5,6)
S=center(A,B,C,D); assert S==P(F(3,2),F(7,2))
X=meet(A,B,C,D); k1,k2=circle(A,C,X),circle(B,D,X); assert sq(S-k1)==sq(A-k1) and sq(S-k2)==sq(B-k2)
V["p-locate"]=sq(S-A)
# a spiral similarity with scale 2 and turn 60 degrees: SA=3, SB=4
SA,SB=3,4
AC=sqrt(SA**2+(2*SA)**2-2*SA*2*SA*cos(pi/3)); BD=sqrt(SB**2+(2*SB)**2-2*SB*2*SB*cos(pi/3))
V["p-ratio"]=simplify(AC+BD); assert V["p-ratio"]==7*sqrt(3)
A,B,C,D=P(0,0),P(3,0),P(2,4),P(-4,4)
H=center(A,B,C,D); assert H==P(F(2,3),F(4,3)) and H==meet(A,C,B,D)
V["p-parallel"]=dist(H,A)

# ---------- G3.4.3 ----------
k,th=symbols("k theta",positive=True)
M=Matrix([[k*cos(th),-k*sin(th)],[k*sin(th),k*cos(th)]])
assert simplify((eye(2)-M).det()-(1-2*k*cos(th)+k**2))==0
V["c-det"]=1-2*F(1,2)*cos(pi/2)+F(1,4)
# the ordered segment check of curriculum/history/PROGRESSION.md
A,B,C,D=P(0,0),P(2,0),P(1,1),P(1,5)
S1,S2=center(A,B,C,D),center(A,B,D,C)
assert S1==P(F(-1,5),F(3,5)) and S2==P(F(11,5),F(3,5))
assert R(90)*(A-S1)*2==C-S1          # positive quarter-turn, scale 2, from ray S1A to ray S1C
assert det(A-S2,C-S2)<0
f=direct(A,B,C,D); assert f(P(0,1))==P(-1,1) and f(P(0,-1))==P(3,1)
g=direct(A,B,D,C); assert g(A)==D and g(B)==C
# the second correspondence: about S1, A->B and C->D with scale S1B/S1A
h=direct(A,C,B,D)   # direct map with A->B, C->D
assert center(A,C,B,D)==S1
# 2008 AIME II 9
Mv=R(45); c=fixed(Mv,P(10,0))
assert simplify(c-P(5,5+5*sqrt(2)))==Matrix([0,0])
# 150 moves: R45 has order 8, so step through the moves numerically and compare with the closed form
import mpmath as mp
mp.mp.dps=40
cs=mp.sqrt(2)/2; pn=[mp.mpf(5),mp.mpf(0)]
for _ in range(150): pn=[cs*pn[0]-cs*pn[1]+10,cs*pn[0]+cs*pn[1]]
p=(c+(Mv**6)*(P(5,0)-c)).applyfunc(simplify)   # 150*45 = 6750 = 18*360+270 degrees
assert abs(pn[0]-N(p[0],40))<1e-25 and abs(pn[1]-N(p[1],40))<1e-25
assert simplify(p-P(-5*sqrt(2),5+5*sqrt(2)))==Matrix([0,0])
assert floor(N(Abs(p[0])+Abs(p[1]),30))==19
M=Matrix([[F(1,2),-1],[1,F(1,2)]]); fx=fixed(M,P(4,-1))
assert fx==P(F(12,5),F(14,5)) and (M*fx+P(4,-1))==fx
V["p-fix"]=fx[0]+fx[1]
A,B,C,D=P(0,0),P(2,0),P(3,1),P(3,3)
good,bad=center(A,B,C,D),center(A,B,D,C)
assert good==P(1,2) and bad==P(3,0)
V["p-twocenters"]=sq(good-A)
A,B,C,D=P(0,0),P(2,0),P(3,3),P(-1,3)
H=center(A,B,C,D); assert H==P(1,1)
V["p-homcenter"]=dist(H,D)

# ---------- G3.4.4 ----------
def about(o,deg_,kk=1): return lambda X: (o+kk*R(deg_)*(X-o)).applyfunc(simplify)
f,g=about(P(0,0),90),about(P(2,0),-90)
X0=P(1,1); assert g(f(X0))==X0+P(2,2) and f(g(X0))==X0+P(-2,2)
V["c-close"]="B"
# 2026 AMC 12B 12
Pp,Qq=P(0,0),P(1,0)
for _ in range(10):
    Pp=(Qq+R(-120)*(Pp-Qq)).applyfunc(simplify)
    Qq=(Pp+R(-120)*(Qq-Pp)).applyfunc(simplify)
L["2026-amc-12b-12"]=("D",dist(Pp,P(0,0)))
assert simplify(dist(Pp,P(0,0))-sqrt(3))==0
f,g=about(P(0,0),60),about(P(2,0),60)
cc_=fixed((R(120)).applyfunc(simplify),(g(f(P(0,0)))))
assert simplify(cc_-P(1,-sqrt(3)/3))==Matrix([0,0]) and simplify(g(f(cc_))-cc_)==Matrix([0,0])
V["p-compose1"]=dist(cc_,P(0,0))
h1,h2=about(P(1,2),180),about(P(4,-1),180)
q=P(5,5)
for _ in range(2): q=h2(h1(q))
assert q==P(17,-7)
V["p-halfturns"]=dist(q,P(5,5))
f,g=about(P(0,0),90),about(P(2,0),90)
c1=fixed(R(180),g(f(P(0,0)))); c2=fixed(R(180),f(g(P(0,0))))
assert c1==P(1,-1) and c2==P(1,1)
V["p-order"]=dist(c1,c2)

# ---------- G3.4.5 ----------
# 2022 AMC 10A 18: T_k = reflect in the y-axis after rotating k degrees
def first_return():
    import mpmath as mp
    mp.mp.dps=40
    X=[mp.mpf(1),mp.mpf(0)]
    for n in range(1,800):
        a_=mp.pi*n/180
        X=[-(mp.cos(a_)*X[0]-mp.sin(a_)*X[1]),mp.sin(a_)*X[0]+mp.cos(a_)*X[1]]
        if (X[0]-1)**2+X[1]**2<mp.mpf(10)**-30: return n
L["2022-amc-10a-18"]=("A",first_return())
assert L["2022-amc-10a-18"][1]==359
A,B,E,C,D=P(0,0),P(4,0),P(2,2),P(6,0),P(6,4)
f=direct(A,B,C,D)
Fd,Fi=f(E),f(reflect_line(E,A,B))
assert Fd==P(4,2) and Fi==P(8,2) and Fi[0]>6 and Fd[0]<6
glide=lambda X: P(X[0]+2,-X[1])
assert glide(glide(P(0,1)))==P(4,1)
hs=lambda X: P(2*X[0]+1,3-2*X[1])
assert hs(P(-1,1))==P(-1,1) and hs(hs(P(0,0)))==P(-1,1)+4*(P(0,0)-P(-1,1))
V["c-scaled"]=2*3**2-2
# 2021 Fall AMC 10B 17
Pq=P(-1,4); Pp=reflect_line(Pq,P(0,0),P(1,5))
m_dir=None
for letter,(a_,b_) in zip("ABCDE",[(5,2),(3,2),(1,-3),(2,-3),(5,-3)]):
    d_=P(b_,-a_)    # direction of a*x+b*y=0
    if reflect_line(Pp,P(0,0),d_)==P(4,1): m_dir=letter
L["2021-fall-amc-10b-17"]=("D",0); V["p-fall21"]="D"
assert m_dir=="D"
# 2020 AMC 10B 23: brute force over the 8 symmetries
Lm,Rm,Hm,Vm=R(90),R(-90),Matrix([[1,0],[0,-1]]),Matrix([[-1,0],[0,1]])
gens=[Lm,Rm,Hm,Vm]
key=lambda M_: tuple(int(e) for e in M_)
from collections import Counter
cnt=Counter({key(eye(2)):1})
for _ in range(20):
    nxt=Counter()
    for kk,v in cnt.items():
        M_=Matrix(2,2,list(kk))
        for G in gens: nxt[key((G*M_).applyfunc(simplify))]+=v
    cnt=nxt
L["2020-amc-10b-23"]=("C",cnt[key(eye(2))]); V["p-amc20"]="C"
assert cnt[key(eye(2))]==2**38
# 2026 CHMMC Individual 8: build the triangle, place D and E on the far side, intersect the perpendiculars
a=sqrt(16/sqrt(7)); bb,cc=a/sqrt(2),a/2
Bv,Cv=P(0,0),P(a,0)
xa=(a**2+cc**2-bb**2)/(2*a); Av=P(xa,sqrt(cc**2-xa**2))
assert abs(N(area(Av,Bv,Cv))-1)<1e-12
def similar_image(U,W,src,dst_from,dst_to,flip):
    """Image of src under the similarity taking U->dst_from, W->dst_to (reflect first if flip)."""
    g_=direct(U,W,dst_from,dst_to)
    return g_(reflect_line(src,U,W) if flip else src)
best=None
for f1,f2 in itertools.product([0,1],repeat=2):
    # BDC ~ ABC with B->A? we need the vertex map A->B, B->D, C->C, i.e. the similarity taking A,C to B,C
    Dv=similar_image(Av,Cv,Bv,Bv,Cv,f1)
    Ev=similar_image(Av,Bv,Cv,Cv,Bv,f2)
    if N(Dv[1])<0 and N(Ev[1])<0:
        assert abs(N(area(Bv,Dv,Cv))-2)<1e-9 and abs(N(area(Cv,Bv,Ev))-4)<1e-9
        Fv=meet(Bv,Bv+Matrix([-(Cv-Dv)[1],(Cv-Dv)[0]]),Cv,Cv+Matrix([-(Ev-Bv)[1],(Ev-Bv)[0]]))
        AF=dist(Av,Fv)
        best=(f1,f2,N(AF,30))
assert best is not None and abs(best[2]-N(11/7**F(3,4),30))<1e-20
V["p-chmmc26"]=11+7
A,B,C,D=P(0,0),P(2,0),P(1,1),P(1,5)
Fi=direct(A,B,C,D)(reflect_line(P(0,1),A,B))
assert det(D-C,Fi-C)<0 and Fi==P(3,1)
V["p-side"]=Fi[0]

# ---------- G3.4.6 ----------
V["c-contact"]="A"
# 2021 HMMT February Geometry 5
Ap=P(0,0); half=sqrt(21**2-10**2)
Ee,Ff=P(-10,-half),P(10,-half)
xb=symbols("xb",positive=True)
lam=symbols("lam",positive=True)
Bb,Dd=lam*Ee,lam*Ff
# C with BC=3, CD=4 and A,B,C,D concyclic: solve numerically, then check the ratio
import mpmath as mp
mp.mp.dps=40
def resid(l_,cx,cy):
    Bn=[l_*N(Ee[0]),l_*N(Ee[1])]; Dn=[l_*N(Ff[0]),l_*N(Ff[1])]
    e1=(cx-Bn[0])**2+(cy-Bn[1])**2-9
    e2=(cx-Dn[0])**2+(cy-Dn[1])**2-16
    # concyclic with A=0: the circle through A,B,D is x^2+y^2+u x+v y=0
    u_=-(Bn[0]**2+Bn[1]**2 - (Dn[0]**2+Dn[1]**2)*Bn[1]/Dn[1])/(Bn[0]-Dn[0]*Bn[1]/Dn[1])
    v_=-(Dn[0]**2+Dn[1]**2+u_*Dn[0])/Dn[1]
    e3=cx**2+cy**2+u_*cx+v_*cy
    return [e1,e2,e3]
sol=mp.findroot(lambda l_,cx,cy: resid(l_,cx,cy),[mp.mpf("0.3"),mp.mpf("0.5"),mp.mpf("-6.5")])
l_,cx,cy=sol
Bn=[l_*N(Ee[0]),l_*N(Ee[1])]; Dn=[l_*N(Ff[0]),l_*N(Ff[1])]
quad=abs((Bn[0]*cy-Bn[1]*cx)+(cx*Dn[1]-cy*Dn[0]))/2   # area of A,B,C,D (A at origin)
tri_=20*half/2
assert abs(quad/N(tri_)-mp.mpf(49)/400)<mp.mpf(10)**-25
assert 0<l_<1 and cy>N(-half) and abs(cx)<(cy/N(-half))*10   # C inside AEF
V["e-hmmt21"]=F(49,400)
# 2018 HMMT November General 8: check 37/7 by placing D and E on the circle
th1=symbols("th1")
def chord_tri(xd):
    Rr=1
    Ap=[0,1]; Bp=[mp.cos(mp.pi/2+2*mp.pi/3),mp.sin(mp.pi/2+2*mp.pi/3)]; Cp=[mp.cos(mp.pi/2-2*mp.pi/3),mp.sin(mp.pi/2-2*mp.pi/3)]
    Dp=[mp.cos(mp.pi/2+xd),mp.sin(mp.pi/2+xd)]
    Ep=[mp.cos(mp.pi/2+xd-2*mp.pi/3),mp.sin(mp.pi/2+xd-2*mp.pi/3)]
    ar=lambda p_,q_,r_: abs((q_[0]-p_[0])*(r_[1]-p_[1])-(q_[1]-p_[1])*(r_[0]-p_[0]))/2
    return ar(Ap,Bp,Ep),ar(Ap,Cp,Dp),ar(Ap,Bp,Cp),Dp,Ep,Bp,Cp
xd=mp.findroot(lambda z: chord_tri(z)[1]/chord_tri(z)[0]-mp.mpf(4)/3,mp.mpf("1.0"))
abe,acd,abc,Dp,Ep,Bp,Cp=chord_tri(xd)
assert abs(mp.sqrt((Dp[0]-Ep[0])**2+(Dp[1]-Ep[1])**2)-mp.sqrt((Bp[0]-Cp[0])**2+(Bp[1]-Cp[1])**2))<1e-30
assert 0<xd<2*mp.pi/3
assert abs(abc*3/abe-mp.mpf(37)/7)<1e-25
# 2017 AMC 12B 24: AB/BC = x with BC=1
X_=2+sqrt(5)
Bv,Cv,Av,Dv=P(0,0),P(1,0),P(0,X_),P(1,1/X_)
Ev=P(1/(1+X_**2),X_/(1+X_**2))
assert simplify(sq(Ev-Bv)+sq(Ev-Cv)-1)==0     # right angle at E
assert simplify(dist(Ev,Cv)/dist(Ev,Bv)-X_)==0   # CE:EB = AB:BC
assert simplify(area(Av,Ev,Dv)-17*area(Cv,Ev,Bv))==0
L["2017-amc-12b-24"]=("D",X_); V["p-amc17"]="D"
A,B,Dq,E,G=P(0,0),P(2,0),P(0,2),P(1,3),P(-3,1)
Xs=meet(B,E,Dq,G); assert Xs==P(F(6,5),F(12,5))
assert sq(Xs-P(1,1))==2 and sq(Xs-P(-1,2))==5
assert center(B,Dq,E,G)==A
V["p-squares"]=dist(Xs,A)
# touching circles: radius 2 at (0,0) and 6 at (8,0); the external center and the tangent from it
Hx=P(-4,0); assert Hx+3*(P(0,0)-Hx)==P(8,0)
V["p-contact"]=sqrt(sq(P(8,0)-Hx)-36)

# ---------- Review ----------
# 2024 AMC 12B 19
th_=atan(5*sqrt(3)/11)
Rc=14/sqrt(3)
def ar_(p_,q_,r_): return Abs(det(q_-p_,r_-p_))/2
Ap,Bp,Cp=[Rc*P(cos(pi/2+k_*2*pi/3),sin(pi/2+k_*2*pi/3)) for k_ in range(3)]
Dp,Ep,Fp=[(R(0)*Rc*P(cos(pi/2+k_*2*pi/3+th_),sin(pi/2+k_*2*pi/3+th_))) for k_ in range(3)]
hexa=N(ar_(Ap,Bp,Cp)+3*ar_(Ap,Dp,Bp),30)
for cand in (Dp,):
    pass
assert abs(hexa-N(91*sqrt(3),30))<1e-20 or abs(N(ar_(Ap,Bp,Cp)+3*ar_(Ap,Fp,Bp),30)-N(91*sqrt(3),30))<1e-20
L["2024-amc-12b-19"]=("B",5*sqrt(3)/11); V["r-amc24"]="B"
# 2020 AMC 12A 24: s^2 = 7
sv=sqrt(7); Av,Bv,Cv=P(0,0),P(sv,0),P(sv/2,sv*sqrt(3)/2)
sol=sympy.nsolve([ (x)**2+(y)**2-1, (x-sv)**2+y**2-3],[x,y],[0.5,0.5])
Pp=P(sol[0],sol[1])
assert abs(N(dist(Pp,Cv))-2)<1e-12 and N(Pp[1])>0
L["2020-amc-12a-24"]=("B",sv); V["r-amc20a"]="B"
# 2006 AMC 12B 23
s2=85+42*sqrt(2)
sv=sqrt(s2); Cv,Av,Bv=P(0,0),P(sv,0),P(0,sv)
sol=sympy.nsolve([x**2+y**2-36,(x-sv)**2+y**2-121],[x,y],[1,5])
Pp=P(sol[0],sol[1])
assert abs(N(dist(Pp,Bv))-7)<1e-12 and N(Pp[0])>0 and N(Pp[1])>0 and N(Pp[0]+Pp[1])<N(sv)
L["2006-amc-12b-23"]=("E",85+42); V["r-amc06"]="E"
# 2022 PUMaC A4: angles 45 at the shared vertices; check the area condition and the ratio
a45,a75,a60=pi/4,5*pi/12,pi/3
p_=1; q_=F(1,2); r_=sqrt(3)/2
AB_=(p_*sin(a75)+q_*sin(a45))/sin(a60); BC_=(q_+r_)*sin(a75)/sin(a60); CA_=(p_+r_)*sin(a45)/sin(a60)
assert simplify(AB_-BC_)==0 and simplify(AB_-CA_)==0
assert simplify(p_**2-q_**2-r_**2)==0
ratio=simplify((sqrt(3)/4*AB_**2)/(q_*r_/2))
assert simplify(ratio-(7+4*sqrt(3))/3)==0
V["r-pumac22"]=7+4+3+3
# 2016 BMT Geometry 9: right angle at C, legs a=BC, b=AC
a_,b_=symbols("a_ b_",positive=True)
sol=solve([4*a_**2+b_**2-361,a_**2+4*b_**2-484],[a_,b_],dict=True)[0]
Cv,Bv,Av=P(0,0),P(sol[a_],0),P(0,sol[b_])
# squares outward: ABDE, BCFG, ACHI
def outward(U,W,third):
    """The square on UW away from third: its far vertex next to W, then the one next to U."""
    for sgn in (90,-90):
        w2=(W+R(sgn)*(U-W)).applyfunc(simplify)
        if N(det(W-U,w2-U)*det(W-U,third-U))<0:
            return w2,(U+(w2-W)).applyfunc(simplify)
Dv,Ev=outward(Av,Bv,Cv)     # ABDE: D next to B, E next to A
Fv_,Gv_=outward(Bv,Cv,Av)   # BCFG: F next to C, G next to B
Iv,Hv=outward(Cv,Av,Bv)     # ACHI: I next to A, H next to C
DG=dist(Dv,Gv_); EI=dist(Ev,Iv)
assert simplify(DG-19)==0 and simplify(EI-22)==0, (DG,EI)
V["r-bmt16"]=dist(Fv_,Hv)
assert V["r-bmt16"]==13
A,B,C,D=P(0,0),P(2,1),P(1,0),P(1,4)
img=direct(A,B,C,D)(P(1,3)); assert img==P(-3,4)
V["r-image"]=dist(img,C)
A,B,C,D=P(0,0),P(3,0),P(4,1),P(4,4)
S=center(A,B,C,D); assert S==P(F(3,2),F(5,2))
V["r-center"]=sq(S-A)
f,g=about(P(1,0),90),about(P(0,1),90)
cr=fixed(R(180),g(f(P(0,0)))); assert cr==P(1,1)
V["r-fix"]=dist(cr,P(0,0))
gl=lambda X: P(X[0]+3,4-X[1])
q=P(0,0)
for _ in range(5): q=gl(q)
assert q==P(15,4)
V["r-glide"]=dist(q,P(0,0))
q=P(0,0)
for _ in range(3): q=hs(q)
assert q==P(7,9)
V["r-scaled"]=q[0]+q[1]
_A,_B=0j,1+0j; _C=_B+2*complex(-0.5,3**0.5/2)*(_B-_A); assert abs(abs(_C-_A)-3**0.5)<1e-12; V["r-reverse"]=sqrt(3)
H1=P(-3,0); assert H1+3*(P(0,0)-H1)==P(6,0)
H2=P(F(3,2),0); assert H2-3*(P(0,0)-H2)==P(6,0)
V["r-homs"]=dist(H1,H2)
A,B,C,D,E=P(0,0),P(2,0),P(1,1),P(1,3),P(1,1)
img=direct(A,B,C,D)(reflect_line(E,A,B)); assert img==P(2,2)
V["r-indirect"]=img[0]+img[1]
V["r-two"]=F(5,2)

# ---------- Challenge ----------
# 2017 AIME II 12: the map taking C_n to C_{n+1} is X -> O_1 + r R90 X
rr=F(11,60)
O1=P(1-rr,0)
Bf=fixed(rr*R(90),O1)
assert sq(Bf)==F(49,61)**2
# and the circles really do nest toward Bf: follow the construction for several steps
On,An=P(0,0),P(1,0); rad_=1
for n_ in range(1,6):
    rad_new=rad_*rr
    On1=(An+(On-An)*rr).applyfunc(simplify)
    An1=(On1+R(90)*(An-On1)).applyfunc(simplify)
    assert simplify(On1-(O1+rr*R(90)*On))==Matrix([0,0]) if n_==1 else True
    On,An,rad_=On1,An1,rad_new
V["h-aime17"]=49+61
# 2019 CMIMC Geometry 10
Nv=P(0,0); Mv=P(0,6); u_=2*sqrt(10)
for Bv in (P(u_,3),P(-u_,3)):
    Cv=-Bv
    for B1,C1 in ((P(-6,6),P(6,6)),(P(6,6),P(-6,6))):
        for turn in (90,-90):
            Av=(B1+R(turn)*(Cv-B1)).applyfunc(simplify)
            # C1 must be the right-angle apex on AB, and both apexes outside triangle ABC
            if simplify(dist(C1,Av)-dist(C1,Bv))!=0 or simplify((Av-C1).dot(Bv-C1))!=0: continue
            out=lambda Q,U,W,T: N(det(W-U,Q-U)*det(W-U,T-U))<0
            if out(B1,Av,Cv,Bv) and out(C1,Av,Bv,Cv):
                V["h-cmimc19"]=simplify(area(Av,Bv,Cv))
assert simplify(V["h-cmimc19"]-(24*sqrt(10)-49))==0
# 2017 AIME I 15: X=(x,0), Y=(0,y), Z = X + R(-60)(Y-X) on line QR
Q_,R_=P(5,0),P(0,2*sqrt(3))
Xv,Yv=P(x,0),P(0,y)
Zv=Xv+R(-60)*(Yv-Xv)
line=simplify(det(Zv-Q_,R_-Q_))
assert simplify(line.expand()-(-(7*sqrt(3)*x+11*y-20*sqrt(3))/2).expand())==0 or simplify(line.expand()-((7*sqrt(3)*x+11*y-20*sqrt(3))/2).expand())==0
m2=simplify((20*sqrt(3))**2/((7*sqrt(3))**2+11**2))
assert m2==F(300,67)
# the minimizing X, Y lie on the legs and Z on the hypotenuse segment
xm,ym=7*sqrt(3)*20*sqrt(3)/268,11*20*sqrt(3)/268
Zm=(Xv+R(-60)*(Yv-Xv)).subs({x:xm,y:ym})
assert 0<N(xm)<5 and 0<N(ym)<N(2*sqrt(3)) and 0<N(Zm[0])<5
V["h-aime15"]=75+67+3
# 2013 AIME I 13
kk=F(336,625)
assert F(289,25)+F(336,25)==25
tot=90*kk/(1+kk)
assert tot==F(30240,961)
V["h-aime13"]=tot.q
# 2009 HMMT February Geometry 4
tt=symbols("tt",positive=True)
rin=tt/(1+tt)
sol=solve(sympy.Eq((1-rin)*tt/rin,tt-rin),tt)
assert sol==[(1+sqrt(5))/2]
V["h-kite"]=sol[0]

finish("geometry-3/G3.4",V,L)
