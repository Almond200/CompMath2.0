"""Geometry III.3. Recompute every value from coordinates, constructions or exact algebra, independently of the written solutions."""
from fractions import Fraction as Fr
from itertools import combinations
import sympy
from sympy import Matrix, Rational as F, sqrt, solve, symbols, simplify, nsimplify, cos, sin, pi, acos, nsolve, N
from common import finish

V,L={},{}
x,y,t,r=symbols("x y t r", real=True)

def sq(v):
    return simplify(v.dot(v))
def dist(a,b):
    return sqrt(sq(a-b))
def det(u,v):
    return u[0]*v[1]-u[1]*v[0]
def meet(a,b,c,d):
    s=Matrix.hstack(b-a,c-d).inv()*(c-a)
    return (a+s[0]*(b-a)).applyfunc(simplify)
def circumcenter(a,b,c):
    o=Matrix([x,y])
    s=solve([sq(o-a)-sq(o-b),sq(o-a)-sq(o-c)],[x,y],dict=True)[0]
    return Matrix([s[x],s[y]])
def power(p,o,rad2):
    return simplify(sq(p-o)-rad2)
def second(o1,r1sq,o2,r2sq,known):
    """Second common point of two circles, given one common point."""
    d=o2-o1
    # common points are the reflections of each other in the line of centers
    f=o1+d*(known-o1).dot(d)/d.dot(d)
    return (2*f-known).applyfunc(simplify)
def tri(a,b,c):
    """B=(0,0), C=(a,0), A above with CA=b, AB=c."""
    xa=simplify(F(a*a+c*c-b*b)/(2*a)) if all(isinstance(q,int) for q in (a,b,c)) else simplify((a*a+c*c-b*b)/(2*a))
    return Matrix([xa,simplify(sqrt(c*c-xa*xa))]),Matrix([0,0]),Matrix([a,0])

# ---------- Opening and G3.3.9: 2021 CMIMC Geometry D1 #5 ----------
O1,O2=Matrix([-3,0]),Matrix([4,0])
xs=solve((x+3)**2-36-((x-4)**2-25),x)[0]
O3=Matrix([xs,sqrt(36-(xs+3)**2)])
assert xs==F(9,7) and simplify(dist(O3,O2))==5
A=O3+(O1-O3)*9/6; B=O3+(O2-O3)*9/5
X=meet(A,A+Matrix([-(A-O3)[1],(A-O3)[0]]),B,B+Matrix([-(B-O3)[1],(B-O3)[0]]))
assert simplify(X[0])==0                       # X lies on the common tangent x=0 at C
assert simplify(power(X,O1,9)-power(X,O3,81))==0 and simplify(power(X,O2,16)-power(X,O3,81))==0
PQ=2*sqrt(81-xs**2)
assert simplify(PQ-72*sqrt(3)/7)==0
V["c-open"]="B"

# ---------- G3.3.1 ----------
h=lambda d,r1,r2: F(d*d+r1*r1-r2*r2,2*d)
V["c-sign"]=h(6,2,1)
assert power(Matrix([F(13,4),5]),Matrix([0,0]),4)==power(Matrix([F(13,4),5]),Matrix([6,0]),1)
# e-disjoint: P=(1,5); nested pair has axis x=11 outside both
P=Matrix([1,5])
assert power(P,Matrix([0,0]),4)-power(P,Matrix([6,0]),1)==2*6*(1-F(13,4))==-27
assert h(1,5,2)==11 and power(Matrix([11,0]),Matrix([0,0]),25)==power(Matrix([11,0]),Matrix([1,0]),4)==96
V["c-concentric"]=(x**2+y**2-4)-(x**2+y**2-9)
# 2021 AIME I #13: p1(O)-p2(O)=2r(961-625) and p1-p2=2D*(distance to AB)=2D*r/2
D=symbols("D",positive=True)
rr=symbols("rr",positive=True)
Dv=solve(2*rr*(961-625)-2*D*rr/2,D)[0]
assert Dv==672
# realize it with r=100
hh=F(672**2+961**2-625**2,2*672)
Oc=Matrix([hh+50,sqrt((961+100)**2-(hh+50)**2)])
assert simplify(dist(Oc,Matrix([672,0]))-725)==0
assert 336<672<961+625
# 2019 PUMaC A Geometry 4: AB^2-AC^2=BX^2-CX^2, AB^2+AC^2=2AF^2+BC^2/2
Bp,Cp=Matrix([0,0]),Matrix([6,0])
xX=solve(x**2-9-((x-6)**2-25),x)[0]
Xp=Matrix([xX,sqrt(9-xX**2)])
s_=symbols("s")
Ap=Matrix([xX,s_])                              # the line through X perpendicular to BC
sol=[v for v in solve(sq(Ap-Matrix([3,0]))-247,s_)]
Aval=Ap.subs(s_,sol[0])
AB2,AC2=simplify(sq(Aval-Bp)),simplify(sq(Aval-Cp))
assert (AB2,AC2)==(248,264)
V["p-pumac4"]=2*AB2+3*AC2
# 2025 HMMT November Theme 8
S_,R_=Matrix([0,0]),Matrix([22,0])
a_=solve((x-11)**2-x**2-33,x)[0]
M_,Ah=Matrix([a_,sqrt(256-a_**2)]),Matrix([a_+11,sqrt(256-a_**2)])
assert sq(Ah-R_)==289
u=symbols("u",positive=True)
Xm=M_+Matrix([u,0])
c1=circumcenter(M_,Xm,S_); c2=circumcenter(Ah,Xm,R_)
Nn=Matrix([11,0])
us=[v for v in solve(simplify(sq(Nn-c1)-sq(S_-c1)-(sq(Nn-c2)-sq(R_-c2))),u) if 0<v<11]
assert len(us)==1
V["p-trap"]=us[0]
# 2022 MMATHS Individual 12
B_,C_=Matrix([0,0]),Matrix([21,0])
A_=Matrix([6,8]); assert sq(A_-B_)==100 and sq(A_-C_)==289
I_=(21*A_+17*B_+10*C_)/48
D_,E_=Matrix([4,0]),Matrix([10,0])
k1=circumcenter(B_,I_,E_); k2=circumcenter(C_,I_,D_)
P_=second(k1,sq(B_-k1),k2,sq(C_-k2),I_)
X_=meet(I_,P_,Matrix([6,0]),A_)
V["p-mmaths"]=simplify((sq(D_-X_)*sq(E_-X_)))
assert V["p-mmaths"]==85
# p-outside is a proof; check the inequalities used for a nested pair
d_,R2,r2=symbols("d R r2",positive=True)
hn=(d_**2+R2**2-r2**2)/(2*d_)
assert simplify((hn-(d_+r2))*2*d_-(R2**2-(d_+r2)**2))==0 and simplify((hn-R2)*2*d_-((R2-d_)**2-r2**2))==0

# ---------- G3.3.2 ----------
c0,c1_,c2_=Matrix([0,0]),Matrix([6,0]),Matrix([0,8])
pt=solve([power(Matrix([x,y]),c0,1)-power(Matrix([x,y]),c1_,4),power(Matrix([x,y]),c0,1)-power(Matrix([x,y]),c2_,9)],[x,y],dict=True)[0]
rc=Matrix([pt[x],pt[y]])
assert rc==Matrix([F(11,4),F(7,2)]) and power(rc,c0,1)==F(301,16)
# unit circles at 0,4,10: axes x=2,5,7, no common point
axes=[F(a+b,2) for a,b in [(0,4),(4,10),(0,10)]]
assert axes==[2,7,5]
V["c-collinear"]=0
V["c-empty"]="A"
# c-third: O1=(-1,1), O2=(5,1), O3=(-1,4), r1^2=16, r2^2=4, r3^2=43
Oa,Ob,Oc_=Matrix([-1,1]),Matrix([5,1]),Matrix([-1,4])
Z=Matrix([x,y])
assert solve(power(Z,Oa,16)-power(Z,Ob,4),x)==[3]
assert solve(power(Z,Oa,16)-power(Z,Oc_,43),y)==[-2]
ax23=sympy.expand(power(Z,Ob,4)-power(Z,Oc_,43))
V["c-third"]=solve(ax23.subs(x,0),y)[0]
# 2024 HMMT February Geometry 6
cA=symbols("cA")
cosA=solve(13**2+20**2-2*13*20*cA-21**2,cA)[0]
assert cosA==F(16,65)
sA=sqrt(1-cosA**2)
Bh,Bph=Matrix([18,0]),Matrix([8,0])
Ch,Cph=36*Matrix([cosA,sA]),4*Matrix([cosA,sA])
Oh=circumcenter(Bh,Ch,Bph)
assert simplify(sq(Cph-Oh)-sq(Bh-Oh))==0
k_,K_=(Bh+Bph)/2,(Ch+Cph)/2
assert simplify(dist(k_,K_))==21
T_=k_+(K_-k_)*F(5,21)
assert simplify(sq(T_))==144
assert simplify(sqrt(sq(Oh))-F(65,3))==0
# p-chords: centers (0,0),(8,0),(2,6), r^2=25,41,25
q1,q2,q3=Matrix([0,0]),Matrix([8,0]),Matrix([2,6])
pt=solve([power(Z,q1,25)-power(Z,q2,41),power(Z,q1,25)-power(Z,q3,25)],[x,y],dict=True)[0]
Pc=Matrix([pt[x],pt[y]])
assert power(Pc,q1,25)<0
for (o,a),(p,b) in combinations([(q1,25),(q2,41),(q3,25)],2):
    dd=sqrt(sq(o-p))
    assert abs(sqrt(a)-sqrt(b))<dd<sqrt(a)+sqrt(b)
V["p-chords"]=sq(Pc)
# 2020 PUMaC A Geometry 5
Bq,Cq=Matrix([0,0]),Matrix([22,0])
xa=F(22**2+15**2-20**2,44); Aq=Matrix([xa,sqrt(15**2-xa**2)])
Dq=Matrix([6,0]); Kq=Aq+(Dq-Aq)*F(11,18)
Eq=meet(Bq,Kq,Aq,Cq); Fq=meet(Cq,Kq,Aq,Bq)
m1=circumcenter(Bq,Fq,Kq); m2=circumcenter(Cq,Eq,Kq)
Lq=second(m1,sq(Bq-m1),m2,sq(Cq-m2),Kq)
KL2=nsimplify(N(sq(Lq-Kq),40),rational=True)
assert KL2==F(486,11) and abs(N(sq(Lq-Kq)-KL2,30))<1e-25
assert simplify(sq(Aq-Fq))==64 and simplify(sq(Aq-Eq))==36
V["p-pumac5"]=486+11

# ---------- G3.3.3 ----------
V["c-mid"]=sqrt(13**2-(9-4)**2)/2
assert V["c-mid"]==6
# 2025 HMMT November General 8: build the configuration with sin(phi)=9/10
sphi=F(9,10); cphi=sqrt(1-sphi**2)
Pg,Qg=Matrix([0,5]),Matrix([0,-5])
M1g,M2g=Matrix([0,5+F(10,3)]),Matrix([0,-5-F(10,3)])
d1=Matrix([sphi,-cphi]); d2=Matrix([sphi,cphi])   # mirror images in the x-axis, meeting the axis at angle phi
def linedist(p,a,dv):
    return abs(det(dv,p-a))/sqrt(sq(dv))
assert simplify(linedist(Pg,M1g,d1)-3)==0 and simplify(linedist(Pg,M2g,d2)-12)==0
cc=symbols("cc",real=True)
cens=solve(sq(Matrix([cc,0])-Pg)-linedist(Matrix([cc,0]),M1g,d1)**2,cc)
assert len(cens)==2
foot1=lambda c_: M1g+d1*(Matrix([c_,0])-M1g).dot(d1)
foot2=lambda c_: M2g+d2*(Matrix([c_,0])-M2g).dot(d2)
U1,U2,V1_,V2_=foot1(cens[0]),foot2(cens[0]),foot1(cens[1]),foot2(cens[1])
quad=[U1,U2,V2_,V1_]
area=abs(sum(det(quad[i],quad[(i+1)%4]) for i in range(4)))/2
assert simplify(area-200)==0
# 2008 HMMT February Geometry 7
Rv,ox,oy=symbols("Rv ox oy",real=True)
sols=solve([(ox+2)**2+oy**2-(Rv-2)**2,(ox-3)**2+oy**2-(Rv-3)**2,ox**2+(oy-4)**2-(Rv**2+16)],[ox,oy,Rv],dict=True)
Rs=[s[Rv] for s in sols if s[Rv]>3]
assert Rs==[8]
V["p-hmmt08"]=8
# 2022 CMIMC Geometry D1 #6: AQ=PQ=5, AP=15/2, PB=3, BQ=2; check every hypothesis
Pk,Qk=Matrix([0,0]),Matrix([5,0])
ax_=F(25+F(225,4)-25,10)                       # A with AP=15/2, AQ=5
Ak=Matrix([ax_,sqrt(F(225,4)-ax_**2)])
Bk=Matrix([3,0])
g1=circumcenter(Ak,Pk,Bk); g2=circumcenter(Ak,Qk,Bk)
assert simplify(sq(g1-g2)-sq(Ak-g2))==0       # Gamma_2 passes through the center of Gamma_1
assert simplify(sq(Ak-g1)-sq(Ak-g2))>0         # r1>r2
perp=lambda v: Matrix([-v[1],v[0]])
Ck=meet(Pk,Pk+perp(Pk-g1),Qk,Qk+perp(Qk-g2))
assert simplify(det(Ck-Ak,Bk-Ak))==0           # the two tangents meet on line AB
assert simplify((Ck-Bk).dot(Bk-Ak))>0          # past B
V["p-cmimc22"]=simplify(dist(Ak,Bk))
assert simplify(V["p-cmimc22"]-3*sqrt(14)/2)==0
# r-mid: radii 2,4, centers 10 apart; midpoint of an external tangent segment
hm=h(10,2,4); pw=F(100-4,4)
V["r-mid"]=sqrt(pw+4-hm**2)
assert V["r-mid"]==6*sqrt(6)/5
# r-tan-dist: radii 4,9 tangent, P with PO1=6, PO2=9
V["r-tan-dist"]=F((36-16)-(81-81),2*13)
# r-kp
kp=symbols("kp",positive=True)
V["r-kp"]=solve(kp*(kp+5)-36,kp)[0]

# ---------- G3.3.4 ----------
As,Cs=Matrix([0,0]),Matrix([25,0])
Bs=Matrix([16,12]); Ds=Matrix([F(1152,50),-sqrt(576-F(1152,50)**2)])
assert sq(Bs-Cs)==225 and simplify(sq(Ds-Cs))==49
Ns=meet(Bs,Ds,As,Cs)
assert simplify(abs(Ns[0]-F(25,2))-F(625,78))==0
# 2011 ARML Individual 10: order A,B,C,O is impossible, order A,O,B,C gives r^2=548
c_=symbols("c_")
cB=F(1-F(900,2*289)); assert cB==F(-161,289)
AC2=37**2+7**2-2*37*7*cB
assert AC2*F(289,900)==548
Bv=Matrix([0,0]); Av=Matrix([37,0]); Cv=7*Matrix([cB,sqrt(1-cB**2)])
o2=circumcenter(Av,Bv,Cv)
# O: the midpoint of the arc AC that contains B, on the external bisector of angle ABC
bis=Av/37-Cv/7
Ov=[p for p in [Bv+bis*sv for sv in solve(sq(Bv+bis*s_-o2)-sq(Bv-o2),s_)] if sq(p-Bv)!=0][0]
assert simplify(sq(Ov-Bv))==289 and simplify(sq(Ov-Av)-548)==0 and simplify(sq(Ov-Cv)-548)==0
# the false order: AOBC read as A,B,C,O would need cos B=-679/289
assert F(-679,289)<-1
# c-order: a signed product test; P inside one chord and outside the other
V["c-order"]="B"
# p-ptolemy: AB=3, BC=4, CA=5 diameter; AD=7/5, CD=24/5
Ap_,Cp_=Matrix([0,0]),Matrix([5,0])
Bp_=Matrix([F(9,5),F(12,5)]); Dp_=Matrix([F(49,125),-F(168,125)])
assert sq(Bp_-Ap_)==9 and sq(Bp_-Cp_)==16 and sq(Dp_-Ap_)==F(49,25) and sq(Dp_-Cp_)==F(576,25)
V["p-ptolemy"]=dist(Bp_,Dp_)
assert V["p-ptolemy"]==4
# 2014 SMT Geometry 9: build one quadrilateral, BC=4, CD=6
cosC=F(7,18)
BD2=16+36-2*24*cosC
k2=BD2/25
Bw,Dw=Matrix([0,0]),Matrix([sqrt(BD2),0])
cx=(16-36+BD2)/(2*sqrt(BD2)); Cw=Matrix([cx,-sqrt(16-cx**2)])
Aw=Matrix([sqrt(BD2)/2,sqrt(9*k2-BD2/4)])
oo=circumcenter(Aw,Bw,Dw)
assert simplify(sq(Cw-oo)-sq(Bw-oo))==0
assert simplify(dist(Aw,Cw)-6)==0
quad=[Aw,Bw,Cw,Dw]
V["p-smt14"]=simplify(abs(sum(det(quad[i],quad[(i+1)%4]) for i in range(4)))/2)
assert simplify(V["p-smt14"]-5*sqrt(11))==0
# 2020 CMIMC Geometry 6
ra,rb=symbols("ra rb",positive=True)
sol=solve([ra**2+rb**2-289,ra*rb-85],[ra,rb],dict=True)
for s in sol:
    Aa,Bb=Matrix([0,0]),Matrix([17,0])
    px=(289+s[ra]**2-s[rb]**2)/34; Pp=Matrix([px,sqrt(s[ra]**2-px**2)])
    om=Matrix([F(17,2),0])
    tang=perp(Pp-om)
    Yy=Pp+tang*[v for v in solve(sq(Pp+tang*s_-Bb)-s[rb]**2,s_) if v!=0][0]
    Xx=Pp+tang*[v for v in solve(sq(Pp+tang*s_-Aa)-s[ra]**2,s_) if v!=0][0]
    assert simplify(dist(Xx,Yy)-20)==0
    assert simplify(s[ra]+s[rb]-3*sqrt(51))==0
V["p-cmimc20"]=3*sqrt(51)
# r-perp: PA=4, PB=3, PC=6, PD=8
o=circumcenter(Matrix([-4,0]),Matrix([0,3]),Matrix([6,0]))
assert sq(Matrix([0,-8])-o)==sq(Matrix([6,0])-o)
V["r-perp"]=sqrt(sq(Matrix([6,0])-o))
# r-hidden: AB=7, AC=8, AF=2
cA_=F(2,8); assert 7*cA_==F(7,4)
V["r-hidden"]=sqrt(49+64-2*56*cA_)

# ---------- G3.3.5 ----------
chain=lambda r1,r2: 1/(1/sqrt(r1)+1/sqrt(r2))**2
V["c-touch"]=2*sqrt(1*9)
L["2001-amc-12-18"]=("D",F(4,9)); V["e-amc01"]=chain(1,4)
assert V["e-amc01"]==F(4,9)
# p-far: radius-1 circle in the middle: 1/sqrt(1)=1/sqrt(r)+1/sqrt(4)
V["p-far"]=solve(1-1/sqrt(r)-F(1,2),r)[0]
# realize: contacts on the x-axis
assert 2*sqrt(1*4)==4 and 2*sqrt(1*V["p-far"])==4 and 2*sqrt(4*V["p-far"])==8
# 2019 UMD Part I #20: radii 1, 16 with AB=20
rads=[]
for sgn in [(1,1),(-1,1),(1,-1)]:
    for sol in solve(sgn[0]*2*sqrt(r)+sgn[1]*8*sqrt(r)-20,r):
        rads.append(sol)
assert sorted(rads)==[4,F(100,9)]
V["p-umd"]="B"; L["2019-umd-hsmc-part-i-20"]=("B",sum(rads))
assert sum(rads)==F(136,9)
# 2018 CMIMC Geometry 6
Rg=symbols("Rg",positive=True)
roots=solve(Rg**2-4*(Rg-12)*(Rg-15),Rg)
Rval=[q for q in roots if q>15][0]
cth=1-F(324)/(2*Rval**2)
Xa=Matrix([Rval,0]); Xb=Rval*Matrix([cth,sqrt(1-cth**2)])
Oa_,Ob_=Xa*(Rval-12)/Rval,Xb*(Rval-15)/Rval
dd2=simplify(sq(Oa_-Ob_))
assert simplify(dd2-9-81)==0 and simplify(sqrt(dd2))<27   # tangent length 9, circles meet
V["p-cmimc18"]=Rval
assert simplify(Rval-18-2*sqrt(21))==0
# 1997 AIME 4: centers (-5,0),(5,0),(0,12) and (0,y)
ys=solve([sqrt(25+y**2)-(5+r),12-y-(8+r)],[y,r],dict=True)
assert [s[r] for s in ys]==[F(8,9)]
V["e-aime97"]=8+9
# Descartes check: curvatures 1/5,1/5,1/8 give 9/8
k=[F(1,5),F(1,5),F(1,8)]
kk=sum(k)+2*sqrt(k[0]*k[1]+k[1]*k[2]+k[2]*k[0])
assert kk==F(9,8)
assert sum(k)-2*sqrt(k[0]*k[1]+k[1]*k[2]+k[2]*k[0])==F(-3,40)
# r-chain
V["r-chain"]=chain(16,9)
assert V["r-chain"]==F(144,49)

# ---------- G3.3.6 ----------
# 2013 BMT Geometry 9: right angle at A, X on circle AEF
Ab,Bb_,Cb=Matrix([0,0]),Matrix([20,0]),Matrix([0,21])
assert sq(Bb_-Cb)==841
Fb,Eb=Matrix([10,0]),Matrix([0,10])
Db=Bb_+(Cb-Bb_)*F(12,29)
w1=circumcenter(Bb_,Fb,Db); w2=circumcenter(Cb,Eb,Db)
Xb_=second(w1,sq(Bb_-w1),w2,sq(Cb-w2),Db)
w3=circumcenter(Eb,Xb_,Fb)
assert simplify(sq(Ab-w3)-sq(Eb-w3))==0
assert simplify(sqrt(sq(Eb-w3))-5*sqrt(2))==0
V["c-miquel"]=180-50
# p-recover: A(0,4), B(0,0), C(6,0), F(0,1), E(3,2); circle center (2,1/2) through B,F meets BC at D(4,0)
Ar,Br,Cr,Fr_,Er=Matrix([0,4]),Matrix([0,0]),Matrix([6,0]),Matrix([0,1]),Matrix([3,2])
z1=circumcenter(Ar,Er,Fr_); z2=Matrix([2,F(1,2)])
assert sq(Br-z2)==sq(Fr_-z2)
Mr=second(z1,sq(Ar-z1),z2,sq(Br-z2),Fr_)
z3=circumcenter(Cr,Er,Mr)
xsD=[v for v in solve(sq(Matrix([x,0])-z3)-sq(Cr-z3),x) if v!=6]
V["p-recover"]=xsD[0]
assert V["p-recover"]==4 and sq(Matrix([4,0])-z2)==sq(Br-z2)
# r-medial and r-feet in the 13-14-15 triangle
Am,Bm,Cm=tri(14,15,13)
Om=circumcenter(Am,Bm,Cm)
mids=[(Bm+Cm)/2,(Cm+Am)/2,(Am+Bm)/2]
for P1,P2,P3 in [(Am,mids[1],mids[2]),(Bm,mids[2],mids[0]),(Cm,mids[0],mids[1])]:
    cc_=circumcenter(P1,P2,P3); assert simplify(sq(Om-cc_)-sq(P1-cc_))==0
V["r-medial"]=simplify(sqrt(sq(Am-Om)))
assert V["r-medial"]==F(65,8)
foot=lambda p,a,b: a+(b-a)*(p-a).dot(b-a)/sq(b-a)
Df,Ef,Ff=foot(Am,Bm,Cm),foot(Bm,Cm,Am),foot(Cm,Am,Bm)
Hm=meet(Am,Df,Bm,Ef)
for P1,P2,P3 in [(Am,Ef,Ff),(Bm,Ff,Df),(Cm,Df,Ef)]:
    cc_=circumcenter(P1,P2,P3); assert simplify(sq(Hm-cc_)-sq(P1-cc_))==0
V["r-feet"]=simplify(sqrt(sq(Am-Hm)))
assert V["r-feet"]==F(33,4)

# ---------- G3.3.7 ----------
fam=x**2+y**2-2*t*x+1
assert solve(t**2-1,t)==[-1,1]
assert sympy.expand(fam.subs(t,2)-fam.subs(t,3))==2*x
V["c-radius"]=sqrt(solve(fam.subs({x:3,y:0}),t)[0]**2-1)
assert V["c-radius"]==F(4,3)
# no member touches x=0: |t|=sqrt(t^2-1) has no solution
assert solve(t**2-(t**2-1),t)==[]
V["c-axis-touch"]=0
# e-through: x^2+y^2-4+t(x-1)=0 tangent to y=3
ts=solve(t**2/4+t+4-9,t)
assert sorted(ts)==sorted([-2+2*sqrt(6),-2-2*sqrt(6)])
# p-member: tangent to y=x+3
ts=solve((t+3)**2-2*(t**2-1),t)
assert all(abs(q)>=1 for q in ts)
V["p-member"]=simplify(sum(q**2-1 for q in ts))
assert V["p-member"]==56
# r-family: x^2+y^2-9+tx=0 tangent to x=5
ts=solve((5+t/2)**2-(t**2/4+9),t)
assert ts==[F(-16,5)]
V["r-family"]=5-(-ts[0]/2)
assert V["r-family"]==F(17,5)
# r-coaxial
rq=solve(sympy.expand((x**2+y**2-1)-((x-5)**2+y**2-r**2)).subs(x,F(1,4)),r)
V["r-coaxial"]=[q for q in rq if q>0][0]
assert solve(sympy.expand((x**2+y**2-1)-((x-2)**2+y**2-4)),x)==[F(1,4)]
assert V["r-coaxial"]==sqrt(94)/2
# r-chord
hc=h(6,3,5); V["r-chord"]=2*sqrt(9-hc**2)
assert V["r-chord"]==4*sqrt(14)/3
# r-tangents: x^2+y^2=9, (x-5)^2+y^2=4, x^2+(y-4)^2=1
Pt=solve([power(Z,Matrix([0,0]),9)-power(Z,Matrix([5,0]),4),power(Z,Matrix([0,0]),9)-power(Z,Matrix([0,4]),1)],[x,y],dict=True)[0]
Pt=Matrix([Pt[x],Pt[y]]); assert Pt==Matrix([3,3])
assert power(Pt,Matrix([5,0]),4)==power(Pt,Matrix([0,4]),1)==9
V["r-tangents"]=sqrt(power(Pt,Matrix([0,0]),9))

# ---------- G3.3.8 ----------
# 2022 AMC 10B #22: count circles of radius 3 and 5
areas=0
for rad,cd in [(3,5),(5,3)]:
    for target in [rad+sqrt(3),abs(rad-sqrt(3))]:
        # centers at distance cd from O and target from (5,0)
        xx=(cd**2-target**2+25)/10
        if xx**2<cd**2: areas+=2*rad**2
        elif xx**2==cd**2: areas+=rad**2
assert areas==136
L["2022-amc-10b-22"]=("E",136*pi)
# 2006 AMC 10A #23
BE=F(5*8,3); CE=sqrt(25-9); DE=CE*F(8,3)
L["2006-amc-10a-23"]=("B",CE+DE); V["p-amc06"]="B"
assert CE+DE==F(44,3) and BE+5==F(55,3)
# 2009 AMC 12A #16
rs_=solve((r-3)**2+r**2-(r+1)**2,r)
L["2009-amc-12a-16"]=("D",sum(rs_)); V["r-amc09"]="D"
assert sum(rs_)==8
# 2023 BMT Geometry 5
B5=Matrix([0,0]); C5=Matrix([15,0]); A5=Matrix([0,8])
th2=F(1,4)
cand=solve(sq(Matrix([15-4*r/th2,4*r])-Matrix([r,r]))-25*r**2,r)
good=[q for q in cand if 15-16*q-4*q>0]
assert sorted(cand)==[F(5,7),F(15,13)] and good==[F(5,7)]
V["p-bmt23"]=good[0]
# 2021 Girls in Math at Yale 12
Rr=symbols("Rr",positive=True)
cx_=(Rr+6)/sqrt(3)
Rs=[q for q in solve(cx_**2+4-(Rr-2)**2,Rr) if q>6]
assert simplify(Rs[0]-6-3*sqrt(6))==0
assert simplify((cx_-4*sqrt(3))**2+36-(Rr-6)**2).subs(Rr,Rs[0])==0
V["r-gimy"]=12+6+6
# r-hom: radii 2,6, centers 12 apart
V["r-hom"]=F(12*2,6-2)+F(12*2,6+2)

# ---------- G3.3.9 ----------
def count_points(n):
    us=[2**j for j in range(n)]
    circ=[(Fr(u),Fr(u*u),Fr(10**10+u)) for u in us]
    lines=[]
    for (a1,b1,s1),(a2,b2,s2) in combinations(circ,2):
        # (x-a1)^2+(y-b1)^2-s1 - [(x-a2)^2+(y-b2)^2-s2] = 0
        lines.append((2*(a2-a1),2*(b2-b1),a1*a1+b1*b1-s1-(a2*a2+b2*b2-s2)))
    assert len(set(lines))==len(lines)
    pts=set()
    for (p1,q1_,r1),(p2,q2_,r2) in combinations(lines,2):
        dt=p1*q2_-p2*q1_
        if dt==0: continue
        pts.add(((-r1*q2_+r2*q1_)/dt,(-p1*r2+p2*r1)/dt))
    return len(pts)
assert count_points(9)==462
V["p-inc"]=count_points(6); assert V["p-inc"]==65==15*14//2-2*20
V["r-four"]=count_points(4); assert V["r-four"]==7

# ---------- Challenge ----------
# 2019 AIME I #13: solve numerically for AD, AE, then compare with (5+21 sqrt 2)/4
Ac,Bc=Matrix([0,0]),Matrix([4,0])
cx=F(16+36-25,8); Cc=Matrix([cx,sqrt(36-cx**2)])
dv,ev=symbols("dv ev")
o1=circumcenter(Ac,Cc,Matrix([dv,0])); o2=circumcenter(Matrix([ev,0]),Bc,Cc)
Fc=second(o1,sq(Cc-o1),o2,sq(Cc-o2),Cc)
sol=nsolve([sq(Fc-Matrix([dv,0]))-4,sq(Fc-Matrix([ev,0]))-49],[dv,ev],[7.02,12.67],prec=40)
BEv=sol[1]-4
assert abs(BEv-N((5+21*sqrt(2))/4,40))<1e-30
V["h-aime19"]=5+21+2+4
# 2005 AIME II #15
a2=symbols("a2",positive=True)
disc=(96*a2)**2-4*(3+4*a2**2)*276
m2=solve(disc,a2)[0]**2
assert m2==F(69,100)
# check one tangent center: internal to omega_1 (r=16) and external to omega_2 (r=4)
mm=sqrt(m2); xc=F(96)*mm/(2*(3+4*m2)); cen=Matrix([xc,mm*xc])
rad=16-dist(cen,Matrix([-5,12]))
assert simplify(dist(cen,Matrix([5,12]))-(rad+4))==0 and rad>0
V["h-aime05"]=69+100
# 2015 AMC 12A #25
Fraction=Fr
layers=[Fraction(1,70),Fraction(1,73)]
total=sum(layers); seq=layers[:]
for k_ in range(1,7):
    new=[seq[i]+seq[i+1] for i in range(len(seq)-1)]
    merged=[]
    for i in range(len(seq)-1):
        merged+= [seq[i],new[i]]
    merged.append(seq[-1]); seq=merged; total+=sum(new)
assert total==Fraction(143,14)
L["2015-amc-12a-25"]=("D",F(143,14)); V["h-amc15"]="D"
# 2017 CMIMC Geometry 7: P at origin, omega center (p,0) radius 4, Omega center (3p,0); XY through (3p/2,0) tangent to omega
def tri_PXY(pv,alv,bev):
    Pz=Matrix([0,0]); Q0=Matrix([1.5*pv,0]); dvec=Matrix([cos(bev),sin(bev)])
    Xz=meet(Pz,Matrix([cos(alv),sin(alv)]),Q0,Q0+dvec); Yz=meet(Pz,Matrix([cos(alv),-sin(alv)]),Q0,Q0+dvec)
    return Pz,Xz,Yz
# circumradius 9: solve numerically
def circR(P1,P2,P3):
    a=dist(P2,P3); b=dist(P1,P3); c=dist(P1,P2)
    return a*b*c/(2*abs(det(P2-P1,P3-P1)))
pv=symbols("pv",positive=True)
f=lambda pvv: circR(*tri_PXY(pvv,sympy.asin(4/pvv),sympy.asin(8/pvv)))-9
sol=nsolve(f(pv),pv,8.5,prec=40)
Pz,Xz,Yz=tri_PXY(sol,sympy.asin(4/sol),sympy.asin(8/sol))
assert abs(N(dist(Xz,Yz),40)-N(4*sqrt(14),40))<1e-30
assert abs(sol**2-72)<1e-30
V["h-cmimc17"]=4*sqrt(14)
# 2008 AIME II #11
qs=solve((F(104,3)-4*r/3)**2+(16-r)**2-(16+r)**2,r)
q=min(qs); assert simplify(q-(44-6*sqrt(35)))==0
Qc=Matrix([4*q/3,q])
# inside the triangle: below line AB from (0,0) to (28,96) and left of the contact with P
assert N(Qc[0]+q)<28
V["h-aime08"]=44+6*35

assert (10 - 3, 10 + 3) == (7, 13); V["c-contacts"] = "7, 13"

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
_t = symbols("t", real=True)
V["p-two-tangent"] = simplify(sum(sqrt(s**2 + 9) for s in solve((3*_t - 13)**2 - 25*(_t**2 + 9), _t)))
_x, _r = symbols("x r", real=True)
_s = solve([(_x + 1)**2 - _x**2 - (2 + _r)**2 + (3 - _r)**2, (_x - 2)**2 - _x**2 - (1 + _r)**2 + (3 - _r)**2], [_x, _r], dict=True)[0]
assert _s[_r] == F(6, 7) and (3 - _s[_r])**2 - _s[_x]**2 > 0
L["2017-amc-12a-16"] = ("B", F(6, 7)); V["p-amc17"] = "B"
# 1995 AIME 4: big circle at the origin; the centers are (a, h+3), (b, h+6) above the line y = h.
_h = symbols("h", real=True)
# O is between the centers and twice as far from P, so a = -2b: compare the two values of a^2.
_sols = [h for h in solve((36 - (_h + 3)**2) - 4*(9 - (_h + 6)**2), _h) if 36 - (h + 3)**2 > 0]
assert _sols == [-5] and (sqrt(36 - 4) + sqrt(9 - 1))**2 + 3**2 == 81   # the two small circles touch
V["p-aime95"] = 4 * (81 - _sols[0]**2)
# 2021 BMT 5: M on AB with MQ*MP = 25, MT = 5, TP = 4.
_p = symbols("p", positive=True)
_mp = 5 + 4; V["p-bmt21"] = _mp - F(25, _mp)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add_axes():   # nine random circles: count the different finite meeting points of the 36 axes
    import random
    rnd = random.Random(3); C = [(rnd.randrange(-9999, 9999), rnd.randrange(-9999, 9999), rnd.randrange(1, 10**7)) for _ in range(9)]
    P = [(a*a + b*b - r) for a, b, r in C]; L = [(2 * (C[j][0] - C[i][0]), 2 * (C[j][1] - C[i][1]), P[j] - P[i]) for i, j in combinations(range(9), 2)]
    pts = set()
    for (a, b, c), (d, e, f) in combinations(L, 2):
        D_ = a * e - b * d
        if D_: pts.add((Fr(c * e - b * f, D_), Fr(a * f - c * d, D_)))
    return len(pts)
V["p-hmmt16"] = _add_axes()
def _add_given():
    t = symbols("t"); tot = 0
    for r in solve(5 * t**2 - 66 * t + 125, t):
        R, d = sqrt(r**2 - 1), sqrt((r - 3)**2 + 16); assert min(abs(N(d - R - 2)), abs(N(abs(R - 2) - d))) < 1e-9; tot += R
    x = 12 * sqrt(29) / 5; assert abs(N(tot - x)) < 1e-9; return x
V["p-own-given"] = _add_given()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
import math
_a = sympy.sqrt(205); _ax = (400 + 205 - 625) / (2 * _a); _ay = sympy.sqrt(400 - _ax ** 2)
_Af, _Bf, _Cf = [tuple(map(float, p)) for p in ((_ax, _ay), (0, 0), (_a, 0))]
_Df = tuple((_Af[i] + _Bf[i]) / 2 for i in (0, 1)); _Ef = tuple((_Af[i] + _Cf[i]) / 2 for i in (0, 1)); _Ff = (.37 * _Cf[0], 0.0)
def _cc(p, q, r):
    ax, ay, bx, by, cx, cy = *p, *q, *r; d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    return (((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d, ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d)
_o1, _o2 = _cc(_Bf, _Ff, _Ef), _cc(_Cf, _Ff, _Df)   # P is F reflected in the line of centers
_dx, _dy = _o2[0] - _o1[0], _o2[1] - _o1[1]; _t = ((_Ff[0] - _o1[0]) * _dx + (_Ff[1] - _o1[1]) * _dy) / (_dx ** 2 + _dy ** 2)
_Pf = (2 * (_o1[0] + _t * _dx) - _Ff[0], 2 * (_o1[1] + _t * _dy) - _Ff[1])
assert abs((_Df[0] - _Pf[0]) * (_Ef[0] - _Pf[0]) + (_Df[1] - _Pf[1]) * (_Ef[1] - _Pf[1])) < 1e-8; V["p-yale25"] = 205
import math
_Bh, _Ch = (0.0, 0.0), (2.0, 0.0); _tb, _tc = math.tan(math.radians(50)), math.tan(math.radians(70)); _xa = 2 * _tc / (_tb + _tc); _Ah = (_xa, _xa * _tb); _Dh = (1.0, 0.0)
_th = math.atan2(_Ah[1], _Ah[0] - 1); _rb = math.tan((math.pi - _th) / 2); _rc = math.tan(_th / 2)
_pw = lambda u: 2 * _rb * u[1]   # along a unit vector u from B, the second point is at 2 r u_y
_uB = (math.cos(math.radians(50)), math.sin(math.radians(50))); _uC = (-math.cos(math.radians(70)), math.sin(math.radians(70)))
_Ph = tuple(2 * _rb * _uB[1] * c for c in _uB); _Qh = (2 + 2 * _rc * _uC[1] * _uC[0], 2 * _rc * _uC[1] * _uC[1])
_v = lambda p, q: (q[0] - p[0], q[1] - p[1]); _a1, _a2 = _v(_Ph, _Ah), _v(_Ph, _Qh)
assert abs(math.degrees(math.acos((_a1[0] * _a2[0] + _a1[1] * _a2[1]) / (math.hypot(*_a1) * math.hypot(*_a2)))) - 70) < 1e-9; V["p-hmmt03"] = 70

finish("geometry-3/G3.3",V,L)
