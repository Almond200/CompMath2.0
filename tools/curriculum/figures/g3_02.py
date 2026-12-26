"""G3.2. A common coordinate frame for metric calculations, signed areas, pedal triangles and cevian chords."""
import math
from math import sqrt, cos, sin, radians
from figlib import add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, on_circle, circle_circle, line_circle
from geometry3 import Gallery, close, cross, meet, rotate, circum

gallery=Gallery(2)
draw=gallery.draw
mid=lambda a,b: lerp(a,b,.5)
vec=lambda a,b,c: add(add(a,b),c)
avg=lambda a,b,c: mul(vec(a,b,c),1/3)
area=lambda a,b,c: abs(cross(sub(a,c),sub(b,c)))/2
tri=lambda: dict(A=A,B=B,C=C)
lcp=lambda p,u,c,r: [pt(p,u,t) for t in line_circle(p,u,c,r)]
def frame(a,b,c):
    global A,B,C,O,H,I,R,r
    B=(0,0)
    C=(a,0)
    x=(a*a+c*c-b*b)/(2*a)
    A=(x,sqrt(c*c-x*x))
    O=circum(A,B,C)
    H=sub(vec(A,B,C),mul(O,2))
    R=dist(A,O)
    I=mul(add(mul(A,a),mul(C,c)),1/(a+b+c))
    r=I[1]
    assert close(dist(O,I)**2,R*(R-2*r))

frame(14,15,13)
P=(7,3)
X,Y,Z=avg(P,B,C),avg(P,C,A),avg(P,A,B)
assert close(area(X,Y,Z),84/9)
draw('dots','Centroids inside three subtriangles','Each dot is the average of the vertices of one of the three triangles.',
     dict(**tri(),P=P,X=X,Y=Y,Z=Z), 'ABCA PA PB PC','XYZX')
D=lerp(B,C,.4)
E=lerp(C,A,.8)
P=meet(A,D,B,E)
assert close(dist(A,P)/dist(A,D),5/13)
draw('weights','Two cevians and the three areas','The three small triangles meet at $P$.',
     dict(**tri(),D=D,E=E,P=P),'ABCA','AD','BE','PC')
draw('in','The three equal distances from the incenter','The three radii are perpendicular to the sides.',
     dict(**tri(),I=I,D=foot(I,B,C),E=foot(I,C,A),F=foot(I,A,B)),
     'ABCA','ID IE IF','','IA IB IC',[(I,r,'given')],right='IDB IEC IFA')
D=foot(A,B,C)
T=sub(mul(D,2),H)
N=mid(H,O)
U=sub(mul(O,2),A)
M=mid(B,C)
assert on_circle(O,R,T) and on_circle(N,R/2,M)
draw('nine','Two circles related by a dilation','The diameter from $A$ ends at $U$. The two dashed segments are halved at $D$ and $M$.',
     dict(**tri(),O=O,H=H,T=T,D=D,N=N,U=U,M=M),'ABCA AU','','','AT HU OH',[(O,R,'given'),(N,R/2,'key')],right='ADB',prefs={'D':200,'M':310})
P=pt(O,deg(178),R)
D,E,F=foot(P,B,C),foot(P,A,C),foot(P,A,B)
assert close(area(D,E,F),0)
draw('simson','Three aligned feet from a point on the circumcircle','The feet are taken on the entire lines.',
     dict(**tri(),P=P,D=D,E=E,F=F),'ABCA','DF FE','','PD PE PF DB AE',[(O,R,'given')],right='PDC PEC PFA')

A,B,U,S=(0,0),(6,0),(8,3),(8,0)
assert close(dist(U,S),3)
draw('ratio','A distance-ratio circle and its two intercepts','The ends of the horizontal diameter are the two division points.',
     dict(A=A,B=B,U=U,S=S,L=(4,0),T=(12,0)),'AT','SU',circles=[(S,4,'given')])
A,B,C,D=(3,7),(0,0),(10,0),(15,0)
P=mid(A,D)
E=meet(B,P,C,A)
assert close(dist(C,E)/dist(E,A),2/3)
draw('negative','External division','Beyond $C$, the weight of $B$ is negative.',
     dict(**tri(),D=D,P=P,E=E),'ABCA','AD','BP','CD',ticks='AP,PD')

# An area-preserving shear separates the two intersections.
frame(10,17,9)
A=(4.5,A[1])
D=mid(B,C)
M,N=lerp(A,B,2/3),lerp(A,C,2/3)
G=avg(A,B,C)
E,F=meet(B,G,C,M),meet(C,G,B,N)
assert close(area(D,E,F),9/4)
draw('smt','Crossings below a centroid','Not to scale. The parallel through the centroid cuts both sides at the same fraction.',
     dict(**tri(),D=D,M=M,N=N,G=G,E=E,F=F),'ABCA MN BG CG CM BN','DEFD',prefs={'E':200,'F':330})
frame(14,15,13)
X=mul(vec(mul(A,5),mul(B,2),mul(C,6)),1/13)
Y=avg(A,B,X)
Z=avg(B,C,Y)
assert close(dist(avg(C,A,Z),X),0)
draw('cycle','Three successive averages','Each vertex of the inner triangle is the centroid of one of the larger triangles.',
     dict(**tri(),X=X,Y=Y,Z=Z),'ABCA','XYZX','','AX BX BY CY CZ AZ')
a,b,c=[pt(I,sub(q,O),r/R) for q in [A,B,C]]
assert close(dist(a,b),13*r/R)
draw('nest','A smaller copy inside the incircle','One possible orientation of the next triangle.',
     dict(**tri(),X=a,Y=b,Z=c),'ABCA','XYZX',circles=[(I,r,'given')])
frame(sqrt(84),10,8)
X=sub(mul(foot(I,A,B),2),I)
Y=sub(mul(foot(I,A,C),2),I)
assert close(dist(mid(X,Y),mid(A,I)),0)
draw('inc-ref','The two reflected incenters','The reflected points determine the perpendicular bisector of $AI$.',
     dict(**tri(),I=I,X=X,Y=Y),'ABCA AI','XY','AX AY','IX IY')
A,B,C,P=(0,0),(8,0),(0,6),(2,2)
D,E,F=foot(P,B,C),foot(P,A,C),foot(P,A,B)
assert close(area(D,E,F),4.8)
draw('pedal','The pedal triangle of an interior point','The two coordinate axes already locate two feet.',
     dict(**tri(),D=D,E=E,F=F,P=P),'ABCA','DEFD','','PD PE PF',right='PDC PEC PFA')
frame(14,15,13)
D,E=foot(A,B,C),foot(B,C,A)
assert on_circle(mid(C,H),dist(C,H)/2,E)
draw('feet','A diameter through the orthocenter','The two altitude feet see the same segment at right angles.',
     dict(**tri(),D=D,E=E,H=H),'ABCA AD BE','HC','','',[(mid(C,H),dist(C,H)/2,'aux')],right='ADC BEC')
A=(0,0)
B=(3,0)
D=mul((-7/13,sqrt(120)/13),2)
C=max(circle_circle(B,4,D,5),key=lambda p:p[1])
O=circum(A,B,C)
assert on_circle(O,dist(A,O),D)
H,I,J,K=[sub(vec(*v),mul(O,2)) for v in [(A,B,C),(B,C,D),(C,D,A),(D,A,B)]]
draw('four','A cyclic quadrilateral and four orthocenters','Compare the directions of the sides in the two quadrilaterals.',
     dict(**tri(),D=D,H=H,I=I,J=J,K=K),'ABCDA','HIJKH','BD',circles=[(O,dist(A,O),'given')])
B,C,M,P=(-5,0),(5,0),(0,0),(3,4)
assert close(dist(P,B)**2-dist(P,C)**2,60)
draw('squares','Fixed sum and difference of squared lengths','The vertical line meets the circle twice.',
     dict(B=B,C=C,M=M,P=P,Q=(3,-4)),'BC BP PC','PQ','','MP',[(M,5,'given')])
frame(6,6,6)
P=sub(mul(O,2),A)
assert close(dist(A,P),dist(B,P)+dist(C,P))
draw('arc','The antipode of the top vertex','On the allowed arc the two shorter lengths add up to the long one.',
     dict(**tri(),P=P,O=O),'ABCA','AP','BPC',circles=[(O,R,'given')])
G=(0,0)
A,B=(2,0),(1,sqrt(15))
C=mul(add(A,B),-1)
assert close(area(A,B,C),3*sqrt(15))
draw('medians','A pair of medians as directions','The centroid divides each median in the same ratio.',
     dict(**tri(),G=G,N=mid(B,C),P=mid(A,C)),'ABCA','AN','BP','CG')
B,C,P,T=(0,3),(12,2),(7.2,0),(12,-2)
assert close(dist(B,P)+dist(P,C),13)
draw('bounce','An attainable reflection','The heavy interval contains the straight crossing.',
     dict(B=B,C=C,P=P,T=T,O=(0,0),U=(8,0)),'BPC','OU','','CT PT')

frame(10,9,6)
D=lerp(B,C,4/13)
X,Y=foot(D,A,B),foot(D,A,C)
assert close(dist(X,D)/dist(Y,D),2/3)
draw('sym','Perpendiculars from a point on the base','Compare the two areas using first the slant sides and then the base.',
     dict(**tri(),D=D,X=X,Y=Y),'ABCA','AD','XD DY',right='DXA DYA')
frame(10,11,9)
D,E,F=meet(A,O,B,C),meet(B,O,A,C),meet(C,O,A,B)
assert close(1/dist(A,D)+1/dist(B,E)+1/dist(C,F),2/R)
draw('sum','Three cevians through the circumcenter','Each cevian contains one radius starting at a vertex.',
     dict(**tri(),O=O,D=D,E=E,F=F),'ABCA OD OE OF','AO BO CO',circles=[(O,R,'aux')])
frame(10,8,6)
T=foot(I,B,C)
assert close(dist(B,T)*dist(T,C),area(A,B,C))
draw('right','Contact on the hypotenuse','The two pieces of the hypotenuse start at $B$ and $C$.',
     dict(**tri(),I=I,T=T),'ABCA','IT',circles=[(I,r,'given')],right='BAC ITC',
     lengths=[('BT','a',-1),('TC','b',-1)])
frame(sqrt(2+sqrt(2)),1,1)
assert close(dist(A,H),dist(B,C))
draw('wide','The obtuse possibility','The orthocenter is outside the triangle.',
     dict(**tri(),H=H,O=O),'ABCA','AH BC','','BH CH OA',angles=[('BAC','135°',30)])
A,B,C,D,E=(0,0),(2,0),(2,.5),(0,.5),(.7,.5)
X,Y,Z=avg(A,B,E),avg(B,C,E),avg(A,D,E)
assert close(area(X,Y,Z),1/9)
draw('rectangle','A common moving vertex','The upper vertex of the middle triangle can slide.',
     dict(**tri(),D=D,E=E,X=X,Y=Y,Z=Z),'ABCDA AE BE','XYZX')
# 4u²+v²=36 and u²+4v²=49.
A,B=(sqrt(95/15),0),(0,sqrt(160/15))
C=mul(add(A,B),-1)
G=(0,0)
assert close(dist(A,C),6) and close(dist(B,C),7)
draw('perp','Centroid as origin','Each heavy segment follows a median.',
     dict(**tri(),G=G),'ABCA','AG','BG','CG',right='AGB')
t=sqrt(21)/6
u=sqrt(15)/6
s=6*t+sqrt(36*t*t+560)
b=(s+sqrt(s*s-12*s/t))/2
c=s-b
frame(4*sqrt(35),b,c)
Y=lerp(B,C,c/(b+c))
T=foot(Y,A,C)
assert close(dist(A,Y),6) and close(dist(Y,T),sqrt(15)) and close(dist(A,H),4)
draw('short','A bisector and an altitude','The distance to $AC$ gives a sine in the smaller triangle.',
     dict(**tri(),H=H,Y=Y,T=T),'ABCA','AY','YT AH','BH CH',right='YTA')
A,B,C,I,O,M=(12,0),(0,5),(0,0),(2,2),(6,2.5),(4,4)
assert close(dist(M,O),2.5)
draw('two-in','Two centers on a bisector','Both smaller centers are on the bisector of the right angle.',
     dict(**tri(),M=M,I=I,O=O),'ABCA','MOI','IM','CM',[(O,6.5,'given'),(M,4,'aux'),(I,2,'aux')])
M,A,T,H,S=(0,0),(3,4),(8,4),(11,0),(11,10)
assert dot(sub(S,A),sub(T,H))==0
draw('trap','Orthocenter outside a trapezoid','One altitude extends past the short base.',
     dict(M=M,A=A,T=T,H=H,S=S),'MATHM','ASH','AH','TS')
O,H=(0,0),(7,0)
M=(31/7,sqrt(49-(31/7)**2))
A=sub(H,mul(M,2))
B,C=[pt(M,unit(perp(M)),k*sqrt(72)) for k in [-1,1]]
N=sub(mul(H,2),M)
assert all(on_circle(O,11,q) for q in (A,B,C,N))
draw('cancel','A reflected midpoint on the circle','The equal radii end at $A$ and $N$.',
     dict(**tri(),H=H,O=O,M=M,N=N),'ABCA','MN','OA ON','OM AH OH',[(O,11,'given')],ticks='MH,HN')
O=(0,0)
B,C=(-sqrt(2),-sqrt(2)),(sqrt(2),-sqrt(2))
M=mid(B,C)
v=(sqrt(7/8),1/sqrt(8))
A=pt(M,v,2)
D=pt(M,v,-1)
assert on_circle(O,2,A) and on_circle(O,2,D)
draw('chord','Intersecting chords and a median','The median extends to a second point on the circle.',
     dict(**tri(),M=M,D=D,O=O),'ABCA','AD','AO OD',circles=[(O,2,'given')],ticks='BM,MC')
A,B,C=(0,0),(24,0),(0,18)
I,O,G=(6,6),mid(B,C),avg(A,B,C)
assert close(area(I,O,G),3)
draw('centers','Three centers in a right triangle','The centroid and the incenter are at the same height.',
     dict(**tri(),I=I,O=O,G=G),'ABCA','IOG','GI',right='BAC',prefs={'I':180,'G':-60})
C,B,D=(0,0),mul(deg(150),2),(6,0)
A=rotate(D,B,60)
assert cross(sub(A,B),sub(C,B))*cross(sub(A,D),sub(C,D))<0
X,Y,Z=avg(A,B,C),avg(B,C,D),avg(A,C,D)
assert close(dist(X,Y),dist(Y,Z))
draw('equal','The extremal position of the quadrilateral','Compare the triangle of averages with three original vertices.',
     dict(**tri(),D=D,X=X,Y=Y,Z=Z),'ABCDA','XYZX','','BD')
frame(14,15,13)
G=avg(A,B,C)
X,Y,Z=[sub(mul(G,2),q) for q in (A,B,C)]
assert close(area(X,Y,Z),84)
draw('union','Two triangles with a shared centroid','Three corners of each triangle lie outside the other one.',
     dict(**tri(),G=G,X=X,Y=Y,Z=Z),'ABCA','XYZX','','AX BY CZ')
frame(9,8,5)
D,E=lerp(A,B,1-2*r/A[1]),lerp(A,C,1-2*r/A[1])
assert close(D[1],2*r)
draw('strip','Two parallel tangents','The strip between the two tangents has width twice the inradius.',
     dict(**tri(),D=D,E=E,I=I),'ABCA','DE',circles=[(I,r,'given')])
frame(14,15,13)
X=lerp(A,B,(9+sqrt(47/7))/26)
Y=lerp(A,C,(9-sqrt(47/7))/30)
assert close(dist(X,Y),5) and close(dist(foot(I,X,Y),I),4)
draw('cut','A cut across two sides','The cut separates $A$ from the incircle.',
     dict(**tri(),X=X,Y=Y,I=I),'ABCA','XY',circles=[(I,r,'given')])
A,B,C,D,E=(0,3),(-1.5,0),(4,0),(0,0),(1.5,0)
F,G=foot(B,A,C),foot(E,A,C)
assert close(dist(C,F)/dist(C,G)-dist(A,F)/dist(A,G),2)
draw('trisect','Two perpendicular projections','The trisectors appear with the two projections.',
     dict(**tri(),D=D,E=E,F=F,G=G),'ABCA','AD AE','BF EG',right='BFC EGC')
frame(59,97,80)
M=mid(B,C)
X,Y=[pt(I,unit(perp(sub(I,M))),k*r) for k in [1,-1]]
assert all(on_circle(M,29.5,q) for q in (X,Y))
draw('diameters','Two perpendicular sightings of the same side','The common chord passes through the incenter.',
     dict(**tri(),M=M,I=I,X=X,Y=Y),'ABCA','XY','','IM BX XC BY YC',[(I,r,'given'),(M,29.5,'aux')])
A,B,S=(0,0),(6,0),(8,0)
P,Q=(8,4),(3+45/41,36/41)
for v,k in [(P,4),(Q,-4)]:
    assert on_circle((3,k),5,v) and close(dist(v,A),2*dist(v,B))
draw('paired','Two triangles with the same radius','The positions above the base are labeled $P$ and $Q$. The two dashed circles have equal radii.',
     dict(A=A,B=B,P=P,Q=Q),'AB','APB','AQB',circles=[(S,4,'given'),((3,4),5,'aux'),((3,-4),5,'aux')])

# ---- Figures added in the seven-section revision (2026-12-17) ----
B,C,D,E=(0,0),(6,0),(4,0),(8,0)
draw('line','Two places for the same unsigned data','Both marked points are $2$ from $C$ on the line $BC$.',
     dict(B=B,C=C,D=D,E=E),'BE','','',lengths=[('BC','6',1),('DC','2',-1),('CE','2',-1)],prefs={'D':270,'E':270,'B':270,'C':270})
A,B,C=(2,5),(0,0),(7,0)
P=sub(add(A,B),C)
assert close(cross(sub(P,A),sub(C,B)),0)
draw('parallel','Weights $1,1,-1$','The line from $A$ through $P$ runs parallel to $BC$.',
     dict(A=A,B=B,C=C,P=P),'ABCA','AP','','PB',prefs={'P':180})
frame(14,15,13)
J=mul(add(add(mul(A,-14),mul(B,15)),mul(C,13)),1/14)
X,Y,Z=foot(J,B,C),foot(J,C,A),foot(J,A,B)
assert close(dist(J,X),12) and close(dist(J,Y),12) and close(dist(J,Z),12)
draw('ex','An excenter and three signed areas','The excenter $J$ is across $BC$ from $A$. Its distances to the three side lines are equal.',
     dict(A=A,B=B,C=C,J=J,X=X,Y=Y,Z=Z),'ABCA','JX JY JZ','','AY AZ JB JC JA',[(J,12,'given')],right='JXC JYC JZB')
P=(6,4)
D,E,F=foot(P,B,C),foot(P,C,A),foot(P,A,B)
draw('pedal-proof','Three triangles at $P$','The pedal triangle splits into three triangles with a common vertex $P$.',
     dict(A=A,B=B,C=C,P=P,D=D,E=E,F=F),'ABCA','DEFD','','PD PE PF',right='PDC PEC PFA')
H=sub(add(add(A,B),C),mul(O,2))
D,E,F=foot(A,B,C),foot(B,C,A),foot(C,A,B)
assert close(area(D,E,F),16632/845)
draw('orthic','The orthic triangle','The feet of the three altitudes of an acute triangle.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F,H=H),'ABCA','DEFD','','AD BE CF',right='ADB BEC CFA',prefs={'H':0})
A,B,C,P,O=(0,0),(8,0),(0,6),(9,8),(4,3)
D,E,F=foot(P,B,C),foot(P,A,C),foot(P,A,B)
assert close(area(D,E,F),6) and close(dist(O,P)**2,50)
draw('outside','Feet from a point outside the circle','Two of the feet lie on extensions of the sides.',
     dict(A=A,B=B,C=C,P=P,D=D,E=E,F=F,O=O),'ABCA','DEFD','','PD PE PF CE BF',[(O,5,'given')],right='PDB PEA PFA')
frame(14,15,13)
H=sub(add(add(A,B),C),mul(O,2))
D,E,F=[sub(mul(foot(H,u,v),2),H) for u,v in [(B,C),(C,A),(A,B)]]
assert all(on_circle(O,R,q) for q in (D,E,F))
assert close(area(A,E,C)+area(C,D,B)+area(B,F,A)+area(A,B,C),2*area(A,B,C))
draw('hexagon','Altitudes extended to the circle','Each extended altitude ends at the reflection of $H$ in a side.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F,H=H),'ABCA','AECDBFA','','AD BE CF HD',[(O,R,'given')])
A,B,L,T,S,P=(0,0),(6,0),(4,0),(12,0),(8,0),(8,4)
assert close(dist(P,A),2*dist(P,B))
assert close(dot(sub(L,P),sub(T,P)),0)
draw('apol','Two bisectors at $P$','The internal and external bisectors at $P$ meet line $AB$ at the two division points.',
     dict(A=A,B=B,L=L,T=T,S=S,P=P),'AT PA PB','PL','PT',circles=[(S,4,'aux')],right='LPT')
A,B,C,O=(0,0),(8,0),(0,6),(4,3)
draw('locus2','Two circles of equal pedal area','Every point on either dashed circle has a pedal triangle of area $3$. The solid circle gives area $0$.',
     dict(A=A,B=B,C=C,O=O),'ABCA',circles=[(O,5,'given'),(O,5/sqrt(2),'aux'),(O,5*sqrt(1.5),'aux')])
pts=[(4+s*sqrt(89)/2,0) for s in (-1,1)]+[(4+s*sqrt(39)/2,0) for s in (-1,1)]
for q in pts:
    assert close(dist(O,q)**2,25*(1+.25)) or close(dist(O,q)**2,25*(1-.25))
W,X,Y,Z=sorted(pts)
draw('online','Four points on one line','Two of the points come from the inner circle and two from the outer circle.',
     dict(A=A,B=B,C=C,O=O,W=W,X=X,Y=Y,Z=Z),'ABCA WZ',circles=[(O,5*sqrt(.75),'aux'),(O,5*sqrt(1.25),'aux')],prefs={'W':270,'X':270,'Y':270,'Z':270,'A':90,'B':90})
frame(14,15,13)
E,F,M=foot(B,C,A),foot(C,A,B),mid(B,C)
assert close(dist(E,F),14*33/65)
draw('scale','A smaller copy at $A$','The feet $E$ and $F$ lie on the circle with diameter $BC$.',
     dict(A=A,B=B,C=C,E=E,F=F,M=M),'ABCA','EF','','BE CF',[(M,7,'aux')],right='BEC CFB')
frame(9,6,5)
H=sub(add(add(A,B),C),mul(O,2))
D,E,F=foot(A,B,C),foot(B,C,A),foot(C,A,B)
assert close(dist(E,F)+dist(F,D)+dist(D,E),322/27)
draw('obtuse','Feet of an obtuse triangle','The feet $E$ and $F$ lie on the extensions of the sides beyond $A$.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F),'ABCA','DEFD','','AD BE CF AE AF',right='ADB BEC CFB')
frame(7,6,5)
E,F=foot(B,C,A),foot(C,A,B)
draw('ef','Two feet on the long sides','Only the two feet from $B$ and $C$ are drawn.',
     dict(A=A,B=B,C=C,E=E,F=F),'ABCA','EF','','BE CF',right='BEC CFB',lengths=[('AB','5',1),('CA','6',1),('BC','7',1)])
frame(7,5,3)
H=sub(add(add(A,B),C),mul(O,2))
D,E,F=foot(A,B,C),foot(B,C,A),foot(C,A,B)
assert close(dist(E,F)+dist(F,D)+dist(D,E),143/14)
draw('obtuse2','A triangle with a $120^\\circ$ angle','The three feet of the altitudes are taken on the full side lines.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F),'ABCA','DEFD','','AD BE CF AE AF',right='ADB BEC CFB',lengths=[('BC','7',-1),('CA','5',1),('AB','3',1)])
s11=sqrt(11)
xA=(15+sqrt(225-4*(576-1800/s11)))/2
A,B,C=(xA,24),(0,0),(15,0)
D,E,F=foot(A,B,C),foot(B,C,A),foot(C,A,B)
Q=foot(A,E,F)
assert close(dist(A,Q),20) and close(dist(E,F)+dist(F,D)+dist(D,E),8*s11)
draw('hmmt','Two altitudes from $A$','The altitude of $AEF$ from $A$ is $\\cos A$ times the altitude $AD$.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F,Q=Q),'ABCA','DEFD','AQ','AD BE CF',right='ADB AQE',prefs={'Q':160})
frame(14,15,13)
D=lerp(B,C,5/14)
M=max(lcp(A,unit(sub(D,A)),O,R),key=lambda p:-p[1])
assert close(dist(A,D)*dist(D,M),5*9)
draw('power','A cevian extended to the circle','The chord $AM$ crosses the chord $BC$ at $D$.',
     dict(A=A,B=B,C=C,D=D,M=M),'ABCA','AM',circles=[(O,R,'given')])
D=lerp(B,C,13/28)
M=max(lcp(A,unit(sub(D,A)),O,R),key=lambda p:-p[1])
assert close(dist(M,B),dist(M,C)) and close(dist(M,B)**2,dist(M,D)*dist(M,A))
draw('midarc','The bisector meets the circle at an arc midpoint','Triangles $MDB$ and $MBA$ share the angle at $M$.',
     dict(A=A,B=B,C=C,D=D,M=M),'ABCA','AM','MB','MC',[(O,R,'given')])
frame(6,5,4)
D=lerp(B,C,4/9)
M=max(lcp(A,unit(sub(D,A)),O,R),key=lambda p:-p[1])
N=mid(D,M)
u=unit(perp(sub(M,D)))
X,Y=lcp(N,u,M,dist(M,B))
assert close(dist(A,X)*dist(A,Y),36)
draw('pumac','The circle about the arc midpoint','The perpendicular bisector of $DM$ meets the circle centered at $M$ at $X$ and $Y$.',
     dict(A=A,B=B,C=C,D=D,M=M,X=X,Y=Y),'ABCA AM','AX AY','XY','MB',[(O,R,'given'),(M,dist(M,B),'aux')])
frame(8,9,6)
D=lerp(B,C,2/8)
E=lerp(B,C,32/56)
ang=lambda p,v,q: abs(math.atan2(cross(sub(p,v),sub(q,v)),dot(sub(p,v),sub(q,v))))
assert abs(ang(B,A,D)-ang(E,A,C))<1e-9
draw('iso','Isogonal lines at $A$','The two marked angles are equal.',
     dict(A=A,B=B,C=C,D=D,E=E),'ABCA','AD AE',angles=[('BAD','',28),('EAC','',28)],lengths=[('AB','6',1),('CA','9',1),('BD','2',-1)])
frame(9,7.5,6)
D=lerp(B,C,4/9)
M=max(lcp(A,unit(sub(D,A)),O,R),key=lambda p:-p[1])
assert close(dist(M,D),4) and close(dist(M,B),6)
draw('shapes','A bisector carried to the circle','One of the possible shapes is drawn.',
     dict(A=A,B=B,C=C,D=D,M=M),'ABCA','AM','MB',circles=[(O,R,'given')],lengths=[('DM','4',1),('MB','6',-1)])
frame(14,15,13)
H=sub(add(add(A,B),C),mul(O,2))
F=foot(A,B,C)
D=sub(mul(F,2),H)
E=sub(mul(D,2),A)
assert on_circle(O,R,D) and close(area(B,D,C)+area(B,E,C)-2*area(B,D,C)+0,area(B,E,C)-area(B,D,C))
draw('altfoot','The altitude extended past the circle','The foot $F$ is the midpoint of $HD$.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F,H=H),'ABCA','BECDB','','AE',[(O,R,'given')],right='AFB')
frame(7,8,5)
E,F,M=foot(B,C,A),foot(C,A,B),mid(B,C)
assert on_circle(M,3.5,E) and on_circle(M,3.5,F)
draw('mef','Two feet on a circle about $M$','$M$ is the center of the circle with diameter $BC$.',
     dict(A=A,B=B,C=C,E=E,F=F,M=M),'ABCA','MEFM','','BE CF',[(M,3.5,'aux')],right='BEC CFB')
b,c=36+sqrt(217),36-sqrt(217)
frame(56,b,c)
M=mid(B,C)
N=(28,-sqrt(R*R-28**2)+O[1]) if False else None
Nc=max(lcp(O,(0,-1),O,R),key=lambda p:-p[1])
P,Q=sorted(lcp(A,unit(sub(M,A)),Nc,dist(Nc,B)),key=lambda p:dist(A,p))
assert close(dist(A,P),13) and close(dist(A,Q),83) and on_circle(Nc,dist(Nc,B),I)
draw('bmt','The circle through $B$, $I$ and $C$','Its center $N$ is the midpoint of arc $BC$. The line $AM$ is the median.',
     dict(A=A,B=B,C=C,I=I,M=M,P=P,Q=Q,N=Nc),'ABCA','AQ','','AI IN NB',[(Nc,dist(Nc,B),'aux')])
frame(9,10,5)
T=meet(B,add(B,perp(sub(B,O))),C,add(C,perp(sub(C,O))))
P=max(lcp(A,unit(sub(T,A)),O,R),key=lambda p:-p[1])
K=meet(A,T,B,C)
assert close(dist(A,P),100/13)
draw('aime','The tangents at $B$ and $C$','The line from $A$ to the tangent point $D$ is the symmedian. It crosses $BC$ at $K$.',
     dict(A=A,B=B,C=C,D=T,P=P,K=K),'ABCA','AD','','BD CD',[(O,R,'given')])

# == Figures added in the volume review (2026-12-22) ==
# The orthic triangle of 13, 14, 15 (e-perimeter)
Ao,Bo,Co=(5,12),(0,0),(14,0)
Do,Eo,Fo=foot(Ao,Bo,Co),foot(Bo,Ao,Co),foot(Co,Ao,Bo)
assert close(dist(Do,Eo)+dist(Eo,Fo)+dist(Fo,Do),1344/65)
gallery.draw('perimeter','The orthic triangle of the 13, 14, 15 triangle','$D$, $E$, $F$ are the feet of the altitudes of the triangle with sides $13$, $14$, $15$. The perimeter of $DEF$ is $\\frac{1{,}344}{65}$.',
     dict(A=Ao,B=Bo,C=Co,D=Do,E=Eo,F=Fo),'ABCA','DEFD','','AD BE CF',width=330,prefs={'D':-90})

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"D": (-3.0, 0.0), "B": O, "C": (6.0, 0.0)}
keep(draw("c-weight", "The number line with D = -3, B = 0 and C = 6", "$[BD]=-3$ and $[DC]=9$ point in opposite directions.", Z, given="DC", key="DB", lens="DB=3; BC=6", at={k: -90 for k in "DBC"}))
T = {"A": (1.6, 3.0), "B": O, "C": (3.4, 0.0)}; Z = dict(T); Z["P"] = add(T["A"], mul(sub(T["B"], T["C"]), 1.5))
keep(draw("c-pair", "Triangle ABC with P on the parallel to BC through A", "$P-A=\\frac32(B-C)$, so $AP$ is parallel to $BC$.", Z, given="ABCA", key="AP"))
T = tri(15, 13, 12); Z = {**T, "I": incen(T["A"], T["B"], T["C"])}; rr = pdist(Z["I"], T["B"], T["C"])
keep(draw("c-in", "The triangle with sides 15, 13, 12 cut into three triangles from its incenter", "Three triangles with the same height $r$.", Z, given="ABCA", key="IA IB IC", fill="IBC", circ=[("I", rr, "aux")], lens="BC=15; CA=13; AB=12"))
def iso(u, k): h = math.sqrt(1 - u * u); T = {"A": (0.0, k * h), "B": (-k * u, 0.0), "C": (k * u, 0.0)}; I = incen(T["A"], T["B"], T["C"]); Q = circum(T["A"], T["B"], T["C"]); return {**T, "I": I, "O": Q}, dist(Q, T["A"]), I[1]
q = 3 / (3 + math.sqrt(34)); u = (1 + math.sqrt(1 - 2 * q)) / 2; Z, R, r = iso(u, (3 + math.sqrt(34)) * 2 * math.sqrt(1 - u * u)); assert near(r, 3) and near(dist(Z["O"], Z["I"]), 5)
keep(draw("e-center", "The isosceles triangle with inradius 3 and OI = 5 in its two circles", "An isosceles triangle with $r=3$ and $OI=5$.", Z, given="ABCA", key="OI", circ=[("O", R, "aux"), ("I", r, "key2")], lens="OI=5"))
Z, R, r = iso(.6, 8); assert near(R, 5) and near(r, 2.4) and near(dist(Z["O"], Z["I"]), 1)
keep(draw("p-radii", "The isosceles triangle with inradius 12/5 and circumradius 5", "The isosceles triangle with $r=\\frac{12}5$ and $R=5$.", Z, given="ABCA", key="OI", circ=[("O", R, "aux"), ("I", r, "key2")], names={"O": "O", "I": "I"}, at={"O": -20, "I": 20}))
T = {"A": (1.7, 4.4), "B": O, "C": (5.6, 0.0)}; H = orth(T["A"], T["B"], T["C"]); Q = circum(T["A"], T["B"], T["C"]); R = dist(Q, T["A"]); Z = {**T, "H": H, "O": Q, "N": mid(H, Q), "X": mid(H, T["A"])}
keep(draw("c-half", "The circumcircle and its half-size copy from H centered at the midpoint of OH", "$O$ goes to the midpoint $N$ of $OH$.", Z, given="ABCA", key="HO", circ=[("O", R, g), ("N", R / 2, "key")], aux="HA", names={"X": ""}))
Z = {**T, "O": Q, "D": mid(T["B"], T["C"]), "E": mid(T["C"], T["A"]), "F": mid(T["A"], T["B"])}
keep(draw("c-quarter", "Triangle ABC with the medial triangle as the pedal triangle of O", "The feet from $O$ are the midpoints of the sides.", Z, given="ABCA", key="DEFD", aux="OD OE OF", right="D:OC E:OA F:OB", fill="DEF"))
Z = {"A": O, "X": (4.0, 0.0), "B": (6.0, 0.0), "Y": (12.0, 0.0)}
keep(draw("c-line", "The number line with A = 0, B = 6 and the two points 4 and 12", "$PA=2PB$ at $4$ and at $12$.", Z, given="AY", key="XB BY", lens="AX=4; XB=2; BY=6", names={"X": "4", "Y": "12"}, at={k: -90 for k in "AXBY"}))
Z = {"B": (-5.0, 0.0), "C": (5.0, 0.0), "M": O, "P": (0.0, 4.0), "Q": mul(deg(35), 4)}
keep(draw("p-median", "The circle of radius 4 about the midpoint M of BC with its top point P", "$P$ is on the circle of radius $4$ about $M$. The top point is farthest from $BC$.", Z, given="BC", key="MP", aux="QM BQ CQ", circ=[("M", 4, "key")], lens="MP=4; BM=5; MC=5", names={"Q": ""}))
d, v = math.sqrt(7), 3.0; Z = {"B": (-math.sqrt(27), 0.0), "C": (math.sqrt(27), 0.0), "D": (d, 0.0), "M": (0.0, -v)}; Z["A"] = add(Z["M"], mul(sub(Z["D"], Z["M"]), 9 / 4)); Q = circum(Z["B"], Z["C"], Z["M"]); assert near(dist(Q, Z["A"]), dist(Q, Z["B"])) and near(dist(Z["M"], Z["B"]), 6) and near(dist(Z["M"], Z["D"]), 4)
keep(draw("c-arc", "Triangle ABC with the bisector AD meeting the circumcircle at M", "$MB=6$, $MD=4$ and $MA=9$.", Z, given="ABCA", key="AM", key2="MB", circ=[(Q, dist(Q, Z["A"]), g)], lens="MB=6; MD=4"))
T = tri(7, 8, 6); Q = circum(T["A"], T["B"], T["C"]); Z = {**T, "D": (3.0, 0.0)}; Z["M"] = second(Z["D"], T["A"], Q); assert near(dist(Z["M"], Z["D"]), 2) and near(dist(Z["M"], T["A"]), 8)
keep(draw("e-bisector", "Triangle ABC with sides 6, 8, 7 and the bisector AD meeting the circumcircle at M", "$BD=3$, $DC=4$ and $DM=2$ give $AD=6$.", Z, given="ABCA", key="AM", circ=[(Q, dist(Q, T["A"]), g)], lens="BD=3; DC=4; DM=2; AD=6"))
T = {"A": (4.6, 4.0), "B": (3.0, 0.0), "C": (6.0, 0.0)}; Z = dict(T); Z["P"] = mul(add(add(mul(T["A"], 3), mul(T["B"], 4)), mul(T["C"], -2)), .2); Z["D"] = sub(mul(T["B"], 2), T["C"]); assert near(pdist(Z["P"], Z["A"], Z["D"]), 0)
keep(draw("r-sign", "Triangle ABC with P outside and the line AP meeting BC beyond B at D", "$D$ is beyond $B$, and $DC$ is twice as long as $BD$.", Z, given="ABCA", key="AD", aux="DB", ticks="DB BC"))
k = 4 / (2 * math.sqrt(16 * 1 * 11 * 4) / 15); T = tri(15 * k, 5 * k, 12 * k); Z = {**T, "D": foot(T["A"], T["B"], T["C"]), "E": foot(T["B"], T["C"], T["A"]), "F": foot(T["C"], T["A"], T["B"])}; assert near(dist(T["B"], Z["E"]), 12) and near(dist(T["C"], Z["F"]), 5)
keep(draw("r-alt", "The triangle with altitudes 4, 12 and 5", "The triangle with altitudes $4$, $12$ and $5$. Two feet are outside.", Z, given="ABCA", key="AD BE CF", aux="AE AF", right="D:AC E:BA F:CA", lens="AD=4; BE=12; CF=5", names={"D": "", "E": "", "F": ""}))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
T = {"A": (2.0, 5.0), "B": O, "C": (6.0, 0.0)}; Z = dict(T); Z["E"] = foot(T["B"], T["A"], T["C"]); Z["F"] = foot(T["C"], T["A"], T["B"]); ca = math.cos(math.radians(angle_at(T["A"], T["B"], T["C"]))); assert near(dist(Z["E"], Z["F"]), 6 * ca) and near(dist(Z["A"], Z["E"]), dist(T["A"], T["B"]) * ca)
keep(draw("c-scale", "An acute triangle ABC with the feet E and F of two altitudes and triangle AEF", "Triangle $AEF$ is similar to $ABC$, with the ratio $\\cos A$.", Z, given="ABCA", key="EF", aux="BE CF", fill="AEF", right="E:BC F:CB"))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
C16 = {"A": (0.0, 12.0), "B": (0.0, 0.0), "C": (16.0, 0.0), "O": (8.0, 6.0), "I": (4.0, 4.0)}; C16["J"] = excen(C16["A"], C16["B"], C16["C"]); assert near(dist(C16["O"], C16["J"]) ** 2, 340)
keep(draw("p-twocenters", "The triangle with sides 12, 16 and 20, its incircle, its excircle opposite A and the three centers", "The incenter $I$, the excenter $J$ and the circumcenter $O$.", C16, given="ABCA", key="OI OJ", aux="", circ=(("I", 4.0, "aux"), ("J", 12.0, "aux")), at={"O": 40, "I": 200, "J": -60, "A": 150, "B": 200, "C": 20}))
# ---- end of the added practice ----
gallery.write()
