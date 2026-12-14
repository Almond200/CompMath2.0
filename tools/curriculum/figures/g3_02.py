"""G3.2. A common coordinate frame for metric calculations and barycentric constructions."""
from math import sqrt, cos, sin, radians
from figlib import add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, on_circle, circle_circle
from geometry3 import Gallery, close, cross, meet, rotate, circum

gallery=Gallery(2)
draw=gallery.draw
mid=lambda a,b: lerp(a,b,.5)
vec=lambda a,b,c: add(add(a,b),c)
avg=lambda a,b,c: mul(vec(a,b,c),1/3)
area=lambda a,b,c: abs(cross(sub(a,c),sub(b,c)))/2
tri=lambda: dict(A=A,B=B,C=C)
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
assert dist(U,S)==3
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

frame(14,15,13)
# delta y=-17/14, inward normal to AB is (12,-5)/13
P=(3,4)
Q=add(P,((-13-5*17/14)/12,-17/14))
height=lambda p,a,b: cross(unit(sub(b,a)),sub(p,a))
assert close(height(Q,C,A)-height(P,C,A),2)
assert close(height(Q,A,B)-height(P,A,B),-1)
draw('heights','Projection changes across a side','The motion crosses the line through $A$ and $B$.',
     dict(**tri(),P=P,Q=Q,X=foot(P,A,B),Y=foot(Q,A,B)),'ABCA','PQ','','PX QY',right='PXA QYA')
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
assert area(I,O,G)==3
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
gallery.write()
