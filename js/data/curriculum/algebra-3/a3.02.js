// A3.2 · Advanced Systems of Equations — see curriculum/packets/A3.2.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.2"] = {
  title: "Advanced Systems of Equations",
  opening: { body: String.raw`A lock accepts three real numbers in order. It records their sum, the sum of their three pairwise products and their product. Its record reads $7,14,8$. One possible combination is $(1,2,4)$. Before solving any equations, write down a second combination. How many can you find? How would you convince someone that your list was complete?

Now the maker adds one more measurement,
$$C=x^2y+y^2z+z^2x.$$
It treats each position in the same way, multiplying its square by the next entry and returning to the beginning after the third.

{{item:c1}}

Does the extra measurement identify the original combination? Test a rotation and an interchange separately. We shall come back to the lock twice. First we shall recover the entries. Then we shall decide exactly how much the fourth measurement tells us about their order.

Systems of equations often contain more information than a question needs. Eliminating a variable can save considerable work, provided we know what information disappears along with it.

### What you need

Use A3.1.5 on information lost in substitution and A2.13.1 on symmetric functions.` },
  sections: {
    "A3.2.1": { body: String.raw`__Builds on__ A3.1.5, A2.13.1.

A2.13.1 read symmetric expressions from coefficients. Run that argument backwards. If we were handed the three entries, the polynomial with those roots would be
$$(T-x)(T-y)(T-z)=T^3-sT^2+pT-r,$$
where $s=x+y+z$, $p=xy+yz+zx$ and $r=xyz$. Each of these coefficients is already on the lock's record. What can change when we choose a different combination?

{{item:e1}}

__Why the list is complete.__ Every solution supplies a factorization of the very same monic polynomial. Unique factorization fixes the roots including their multiplicities. Conversely every ordering of those roots works by expanding the product. This converse matters. Checking that each entry is a root would also allow $(1,1,1)$ in the opening example.

{{item:orders}}

Three different real roots give $3!=6$ orders. With one repeated pair the position of the singleton determines the order. With a triple root there is only one. A nonreal root leaves no real triple at all.

{{item:e2}}

__A preliminary test.__ We can sometimes reject a record before looking for roots. Expand the following identity:
$$2(s^2-3p)=(x-y)^2+(y-z)^2+(z-x)^2.$$
For real entries $s^2\ge3p$, and equality forces all three entries to equal $s/3$. In that case $r$ is forced too. The test can save a cubic factorization, although passing it alone proves little. For example $T^3-1$ passes with equality and has only one real root.

{{item:complete}}

### Practice

{{item:p1}}

{{item:p2}}

{{item:reconstruct}}

{{item:ages}}` },
    "A3.2.2": { body: String.raw`__Builds on__ A3.2.1.

Return to $C$. A rotation of $(x,y,z)$ merely changes the order of its three terms. A swap gives
$$D=xy^2+yz^2+zx^2.$$
These are all the possibilities, since the three rotations of a list and the three rotations of its reversal account for all six permutations.

{{item:rotate}}

Adding $C$ and $D$ collects all six terms of the form $x^2y$ with different variables. They occur in $sp$ along with three copies of $xyz$. Subtracting looks less promising until we try $x=y$. The difference vanishes. The same holds for $y=z$ and $x=z$.

:::theorem order | The two cyclic values | cyclic sum
$$\begin{aligned}C+D&=sp-3r,\\C-D&=(x-y)(y-z)(x-z).\end{aligned}$$
:::

__Proof of the second identity.__ Group by powers of $x$. The difference is
$$(y-z)x^2-(y^2-z^2)x+yz(y-z).$$
Removing $y-z$ leaves $x^2-(y+z)x+yz=(x-y)(x-z)$. Check the sign on $(1,2,4)$. We get $(-1)(-2)(-3)=-6$, agreeing with $34-40$. Reversing the order in just one factor would have exchanged the answers. $\square$

{{item:e3}}

__If the roots are awkward.__ The square $d=(C-D)^2$ is symmetric. Once we know $d$ we have both possible values $(sp-3r\pm\sqrt d)/2$. We can even compute $d$ without solving the cubic. Let $H(T)=3T^2-2sT+p$. Substitution gives $H(x)=(x-y)(x-z)$. Multiplying its three versions gives $-d$, since three pairs of differences have opposite signs.

{{item:gap}}

The orientations coincide exactly when at least two entries agree. The converse direction is useful for ruling out a proposed record.

{{item:e4}}

### Practice

{{item:p3}}

{{item:p4}}

{{item:orient}}

{{item:fractions}}` },
    "A3.2.3": { body: String.raw`__Builds on__ A3.1.4, A3.2.1.

The equations $2^x+2^y=6$ and $x+y=3$ have different appearances. One involves a sum of powers and the other tells us their product. This is a good reason to name both powers at once.

{{item:e5}}

Now keep the sum of the powers fixed at six and increase the sum of the exponents. A larger sum of exponents means a larger product. How far can it increase before the two exponents cease to exist?

{{item:power}}

__The exact image.__ Let $a>0$, $a\ne1$. The pairs $(S,P)=(a^x+a^y,a^{x+y})$ are exactly those satisfying
$$S>0,\qquad P>0,\qquad S^2\ge4P.$$
Indeed the powers are the roots of $T^2-ST+P=0$, so these inequalities are necessary. Conversely the discriminant supplies two real roots counting multiplicity. Their positive product puts them on the same side of zero, and their positive sum puts both above zero. Their logarithms to base $a$ recover the required exponents uniquely in either order. Equality gives one ordered pair. This works even when $0<a<1$. For $a=1$ every pair maps to $(2,1)$.

__A rational substitution.__ With reciprocals the restriction changes from a sign to an excluded value. Keep every original denominator visible until the return step.

{{item:recip}}

{{item:e6}}

A canceled equation may still exclude a point of every intermediate calculation. The preliminary question is whether a whole family of candidates lies outside the domain.

### Practice

{{item:p5}}

{{item:p6}}

{{item:cycle}}

{{item:base}}` },
    "A3.2.4": { body: String.raw`__Builds on__ A3.2.3, A2.14.2.

A substitution can lose solutions through division even when every original expression was a polynomial. Compare the two parts of the equation $(x-1)(y-1)=0$ in {{ref:fig:branch}}. If we keep only $y=1$, which point do we lose?

{{fig:branch}}

__Eliminate without choosing a sign.__ Fix $x$ for the moment. Suppose the first equation is $Q(y)=y^2+by+c=0$. Divide the second polynomial $G(y)$ by $Q$. Write $G=HQ+uy+v$, where $b,c,u,v$ may depend on $x$. At the roots $\alpha,\beta$ of $Q$ we only need the remainder. At least one of the two remainders must vanish. That is a condition on their product.

:::theorem resultant | Quadratic elimination | resultant
The equations $Q(y)=G(y)=0$ have a common complex root exactly when their __resultant__ $R=v^2-buv+cu^2$ vanishes.
:::

__Proof.__ The product $(u\alpha+v)(u\beta+v)$ equals $u^2\alpha\beta+uv(\alpha+\beta)+v^2$. Vieta gives $\alpha\beta=c$ and $\alpha+\beta=-b$. Hence the product is $R$. A product of complex numbers is zero exactly when at least one factor is zero. Because the remainder agrees with $G$ at both roots, this proves both implications, even when they coincide. $\square$

{{item:e7}}

__Return to real pairs.__ For real coefficients at a real zero of $R$ there are two cases.

1. If $u\ne0$, the only candidate is $-v/u$. It works since $u^2Q(-v/u)=R$.
2. If $u=0$, then $R=v^2=0$, so the entire remainder vanishes. Every root of $Q$ works over the complex numbers. Count the real ones by $b^2-4c$.

{{item:c2}}

{{item:reduce}}

One step came even earlier. Making the quadratic monic divides by its leading coefficient. Set that coefficient equal to zero separately and read the original equations afresh. The degree may fall, or the whole equation may disappear.

{{item:e8}}

### Practice

{{item:p7}}

{{item:p8}}

{{item:shared}}

{{item:param}}` },
    "A3.2.5": { body: String.raw`__Builds on__ A3.2.2, A3.2.4.

For $x^2+y^2=13$, $xy=6$ there are two sensible eliminations. Substitution $y=6/x$ is safe because the product is nonzero. It gives $x^4-13x^2+36=0$, and every permissible $x$ recovers its partner. But suppose the question asks only for the possible sums.

{{item:e9}}

__Eliminate onto the target.__ Put $S=x+y$ and $P=xy$. The equations become $S^2-2P=13$ and $P=6$. We have saved two degrees. In exchange, we must remember that the return equation $T^2-ST+P=0$ requires $S^2\ge4P$ for real entries. Neither approach is always shorter.

{{item:feasible}}

{{item:aime}}

__What if the final equation says $0=0$?__ An identity after substitution says that the second equation imposes no further condition wherever that substitution is valid. It says nothing about the points discarded in producing it. The next system changes from inconsistent to an entire family as a parameter passes through one value.

{{item:e10}}

For $k=0$ it is worth writing the answer as the set of all $(t,t^2)$ with $t\ne1$. That last qualification is the only trace left of the original denominator. A count of projected roots alone could never recover it.

### Practice

{{item:p9}}

{{item:p10}}

{{item:integral}}

{{item:complex}}` },
  },
  close: { body: String.raw`### What this chapter established

Knowing $s,p,r$ fixes the cubic and its multiset of roots. Reality, signs and order are separate questions. The opening lock accepts six orders before the extra measurement. A cyclic sum distinguishes the two orientations when all entries differ, leaving three rotations.

For a quadratic and another polynomial, division reduces the second to a linear remainder. Its product over the two roots is a test for a common complex root. Only the return to the original equations counts the distinct real pairs.


### Signals to look for

1. A sum of powers and a sum of exponents may be the sum and product of two positive numbers. Check their image before using logarithms.
2. When a swap changes the target, subtract the swapped expression and look for factors that vanish at equal entries.
3. A vanishing coefficient of the eliminated variable calls for substitution into the original equations. A repeated projected root can hide several partners or none.
4. If only a statistic is requested, compare the degree of an equation for that statistic with the cost of reconstructing a coordinate.


### Where this goes next

In A3.3 a transformation will be applied to all roots of a polynomial at once. When two roots acquire the same image, coefficients still count both. Keep the distinction between a list and a set in view.

### Reference cards

[[vietas-general]] recovers coefficients. [[antisymmetric-factorization]] explains the differences in a cyclic expression.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: String.raw`Find $C$ for the first triple.`,
      answer: "34",
      solution: String.raw`The three terms give $2+16+16=34$. Interchanging the last two entries gives $4+32+4=40$.`,
    },
    "e1": {
      kind: "example",
      problem: String.raw`Count ordered triples for $(s,p,r)=(7,14,8)$.`,
      title: "Recovering the entries",
      solution: String.raw`The cubic factors as $(T-1)(T-2)(T-4)$. Every order works by expansion, giving six.

To find the factors, a monic cubic with constant term $-8$ suggests trying $1$ first. Division leaves $T^2-6T+8$. Reading the product back also checks $p=2+8+4=14$.`,
    },
    "e2": {
      kind: "example",
      problem: String.raw`Are $s,p,r\ge0$ sufficient for nonnegative real entries?`,
      title: "A necessary reality check",
      solution: String.raw`The data $(1,1,1)$ give $(T-1)(T^2+1)$, so no. Once reality is known, the answer changes. For $T<0$ the cubic is strictly negative, ruling out every negative root.`,
    },
    "p1": {
      kind: "practice",
      problem: String.raw`Count orders for $(5,8,4)$.`,
      answer: "3",
      solution: String.raw`The cubic is $(T-1)(T-2)^2$. Choose where $1$ goes, giving three.`,
    },
    "p2": {
      kind: "practice",
      problem: String.raw`For $(3,3,1)$ find the number of distinct entries.`,
      answer: "1",
      solution: String.raw`The cubic is $(T-1)^3$, giving one.`,
    },
    "e3": {
      kind: "example",
      problem: String.raw`How many permutations of $(1,2,4)$ give $C=34$?`,
      title: "Keeping orientation",
      solution: String.raw`Each rotation gives $34$, and the three reversed rotations give $40$. This counts three without six evaluations.`,
    },
    "e4": {
      kind: "example",
      problem: String.raw`When do both orientations give $20$ if $s=5,p=8$?`,
      title: "Testing a proposed value",
      solution: String.raw`They cannot. Their sum would force $r=0$, and the remaining two entries would have sum $5$ and product $8$, impossible over the reals.

There is another way to see the obstruction. Coincidence requires a repeated entry, while $r=0$ forces some entry to vanish. Two zeros contradict $p=8$. Equal remaining entries would give $p=(5/2)^2$, also impossible.`,
    },
    "p3": {
      kind: "practice",
      problem: String.raw`For $(0,2,5)$ find $C-D$.`,
      answer: "-30",
      solution: String.raw`The signed product is $(-2)(-3)(-5)=-30$.`,
    },
    "p4": {
      kind: "practice",
      problem: String.raw`Find the larger cyclic value for entries $1,3,5$.`,
      answer: "89",
      solution: String.raw`Their total is $9\cdot23-45=162$ and the gap is $16$, giving $89$.`,
    },
    "e5": {
      kind: "example",
      problem: String.raw`Solve $2^x+2^y=6$, $x+y=3$.`,
      title: "A linear condition on exponents",
      solution: String.raw`Multiplication of powers fixes $P=8$. The roots $2,4$ give $(1,2),(2,1)$.

In detail $T^2-6T+8=(T-2)(T-4)$. Each root is a power of $2$ and logarithms are unique. The sum of their exponents is $\log_2(2\cdot4)=3$, checking both orders.`,
    },
    "e6": {
      kind: "example",
      problem: String.raw`Solve $(x^2-y^2)/(x-y)=4$, $x-y=0$.`,
      title: "The deleted line",
      solution: String.raw`The denominator excludes every candidate. Clearing first would leave the whole forbidden line because both sides of $x^2-y^2=4(x-y)$ vanish there.`,
    },
    "p5": {
      kind: "practice",
      problem: String.raw`How many pairs give $S=8,P=16$ at base $3$?`,
      answer: "1",
      solution: String.raw`Both powers must be $4$, giving one pair.`,
    },
    "p6": {
      kind: "practice",
      problem: String.raw`At base $1/2$ find $x+y$ for $S=10,P=16$.`,
      answer: "-4",
      solution: String.raw`The roots $2,8$ are feasible. The product equals $(1/2)^{-4}$, so the sum is $-4$.`,
    },
    "e7": {
      kind: "example",
      problem: "Count the intersections in {{ref:fig:branch}}.",
      title: "Counting on the exceptional line",
      solution: String.raw`At fixed $x$ we have $b=0,c=-x,u=x-1,v=1-x$. Hence $R=(x-1)^2-x(x-1)^2=(1-x)^3$. The only candidate $x=1$ kills both coefficients of the remainder. The original equation $y^2=1$ gives two points $(1,1),(1,-1)$. The projected root has multiplicity three. One point is on both parts of the second equation, which explains why simply adding counts along the two parts overcounts.`,
    },
    "e8": {
      kind: "example",
      problem: String.raw`Solve $xy^2+y=1$, $y=1$.`,
      title: "Degree loss",
      solution: String.raw`Substitution gives $x=0$, where the first equation is linear and true. Dividing by $x$ to make it monic would lose the only pair.`,
    },
    "c2": {
      kind: "checkpoint",
      q: String.raw`At a zero of $R$ with $u=v=0$, how many distinct real partners are guaranteed?`,
      choices: ["None", "One", "Two"],
      answer: "A",
      solution: String.raw`The original quadratic could be $y^2+1$. Counting two complex roots as real ones would give the last choice.`,
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Count pairs for $y^2=x$, $(x-1)y=0$.`,
      answer: "3",
      solution: String.raw`At $x=1$ there are two. Otherwise $y=x=0$, giving three in all.`,
    },
    "p8": {
      kind: "practice",
      problem: String.raw`Count real pairs for $y^2=x-2$, $(x-1)y=x-1$.`,
      answer: "1",
      solution: String.raw`At $1$ the square is negative. Else $y=1$ gives $x=3$, so one pair.`,
    },
    "e9": {
      kind: "example",
      problem: String.raw`Find all sums for $x^2+y^2=13$, $xy=6$.`,
      title: "A shorter projection",
      solution: String.raw`Eliminating $y$ gives a quartic in $x$. Instead $S^2=25$, and both signs work by $(2,3)$ and $(-2,-3)$. For $S$ the quadratic needs no exceptional division.`,
    },
    "e10": {
      kind: "example",
      problem: String.raw`For $y=x^2$, $(y-x^2)/(x-1)=k$, when are there infinitely many solutions?`,
      title: "An identity after elimination",
      solution: String.raw`Substitution after clearing gives $k(x-1)=0$. For $k\ne0$ its only candidate is forbidden. For $k=0$ the eliminant vanishes identically, and every $x\ne1$ supplies exactly one pair.`,
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Find the largest possible sum for $x^2+y^2=25$, $xy=12$.`,
      answer: "7",
      solution: String.raw`The sum squares to $49$ and $(3,4)$ works, giving $7$.`,
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Count ordered real solutions to $x+y=5$, $(x^2-y^2)/(x-y)=4$.`,
      answer: "0",
      solution: String.raw`Cancellation on the domain requires sum $4$, so none.`,
    },
    "r3": {
      kind: "practice",
      problem: String.raw`For $x+y=6,xy=7$ find $x^2+y^2$.`,
      answer: "22",
      solution: String.raw`The discriminant is $8$, so real pairs exist. The answer is $36-14=22$.`,
    },
    "r4": {
      kind: "practice",
      problem: String.raw`Count pairs with $2^x+2^y=3$ and $x+y=2$.`,
      answer: "0",
      solution: String.raw`The powers would have product $4$, exceeding $9/4$. There are none.`,
    },
    "r5": {
      kind: "practice",
      problem: String.raw`For $y^2=4$, $2y+x=0$ sum all possible $x$.`,
      answer: "0",
      solution: String.raw`The values $\pm4$ cancel.`,
    },
    "r6": {
      kind: "practice",
      problem: String.raw`For entries $1,1,2$, find the sum of $x^2y+y^2z+z^2x$ and its reversal.`,
      answer: "14",
      solution: String.raw`Both orientations give $1+2+4=7$, hence $14$.`,
    },
    "r7": {
      kind: "practice",
      problem: String.raw`Count real solutions of $xy^2+y=2$, $y=2$.`,
      answer: "1",
      solution: String.raw`Substitution gives $4x=0$, hence one pair.`,
    },
    "r8": {
      kind: "practice",
      problem: String.raw`How many distinct values can $C=x^2y+y^2z+z^2x$ take on permutations of $-1,0,1$?`,
      answer: "2",
      solution: "The difference product is nonzero, giving two.",
    },
    "r9": {
      kind: "practice",
      problem: String.raw`With $x^2+y^2=8$, $xy=-4$, find $x+y$.`,
      answer: "0",
      solution: String.raw`Its square is zero and $(2,-2)$ works.`,
    },
    "r10": {
      kind: "practice",
      problem: String.raw`Find the largest $P$ when $3^x+3^y=12$, $P=3^{x+y}$.`,
      answer: "36",
      solution: String.raw`The discriminant requires $P\le36$, attained at equal powers $6$.`,
    },
    "r12": {
      kind: "practice",
      problem: String.raw`For $x+y=7$, $xy=10$ find $|x-y|$.`,
      answer: "3",
      solution: String.raw`The roots are $2,5$, giving $3$.`,
    },
    "h1": {
      kind: "practice",
      problem: String.raw`How many ordered triples of sum $6$, pair sum $11$ and product $6$ have $x^2y+y^2z+z^2x>xy^2+yz^2+zx^2$?`,
      answer: "3",
      hints: ["What changes on reversing an order?"],
      solution: String.raw`The roots $1,2,3$ are distinct. Swapping the first two reverses the inequality, so half of six work.

Indeed the polynomial is $(T-1)(T-2)(T-3)$, and the difference product is never zero. Without this last observation the pairing argument could count ties.`,
    },
    "h2": {
      kind: "practice",
      problem: String.raw`For real $x,y$ with $y^2=x+1$, $(x-3)y=2(x-3)$, sum $y$ over distinct pairs.`,
      answer: "0",
      hints: ["Can two branches meet?"],
      solution: String.raw`Only $x=3$ is possible since $y=2$ also forces it. Both signs occur there, giving zero.`,
    },
    "h3": {
      kind: "practice",
      problem: String.raw`How many real pairs have $y^2=x^2+1$, $xy=x$?`,
      answer: "2",
      hints: ["Where does cancellation fail?"],
      solution: String.raw`For nonzero $x$, $y=1$ forces zero. At zero both signs work, giving two.`,
    },
    "h4": {
      kind: "practice",
      problem: String.raw`For $x+y=xy=5$ find $x^3+y^3$.`,
      answer: "50",
      solution: String.raw`The discriminant is $5$. Cubing the sum gives $125-75=50$.`,
    },
    "h5": {
      kind: "practice",
      problem: String.raw`How many ordered pairs satisfy $x^2+y^2=10$, $|xy|=3$?`,
      answer: "8",
      hints: ["What survives a sign change?"],
      solution: String.raw`Squares have sum $10$, product $9$, hence are $1,9$. Two orders and four sign choices give eight.

Conversely $x^2,y^2$ solve $T^2-10T+9=0$. Neither square is zero and they differ, so all sign choices give different pairs. Each pair has product of absolute value $3$.`,
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Count real pairs with $2^x+2^y=5$ and $4^x+4^y=17$.`,
      answer: "2",
      solution: String.raw`The powers multiply to $4$, so they are $1,4$ in either order. Both lift, giving two.`,
    },
    "m2": {
      kind: "practice",
      problem: String.raw`Count pairs with $x=y^2$ and $(x-4)(y-2)/(y+2)=0$.`,
      answer: "1",
      solution: String.raw`The numerator allows $y=\pm2$, but $-2$ is forbidden. Only $(4,2)$ remains.`,
    },
    orders: {
      kind: "checkpoint",
      q: String.raw`If the recovered polynomial is $(T+1)^2(T-4)$, how many ordered triples have this record?`,
      answer: "3",
      solution: String.raw`The singleton $4$ may occupy any of three positions. Interchanging the two copies of $-1$ leaves the ordered triple unchanged.`,
    },
    complete: {
      kind: "example",
      slug: "2017-lehigh-math-contest-24",
      title: "One equation hiding three",
      solution: String.raw`Add the equations. On collecting like terms the result is $a^2+b^2+c^2+6a-4b-8c+29=0$. The constant $29=9+4+16$ makes three complete squares,

$$(a+3)^2+(b-2)^2+(c-4)^2=0.$$

Thus only $(-3,2,4)$ is possible. Its three left sides are $10,37,11$, equal to the three right sides. Addition lost information, so this last check is essential.`,
    },
    ages: {
      kind: "practice",
      slug: "2006-lehigh-math-contest-22",
      answer: "23",
      solution: String.raw`Each age appears four times. The total of all ages is $(124+128+130+136+142)/4=165$. The largest four-person sum omits the youngest, whose age is $165-142=23$. Subtracting the other sums gives $41,37,35,29$, confirming the record.`,
    },
    reconstruct: {
      kind: "practice",
      problem: String.raw`A real triple has sum $6$ and sum of squares $14$. Determine every product for which exactly three different orderings occur.`,
      proof: true,
      hints: ["Which multiplicity pattern gives exactly three orders?"],
      solution: String.raw`Let $a$ be the repeated entry. Then $2a^2+(6-2a)^2=14$, or $3(a-2)^2=1$. Thus $a=2\pm1/\sqrt3$ and the other entry is $2\mp2/\sqrt3$. Each pair gives three orders since the entries differ. The products are $6\mp2/(3\sqrt3)$. Each product fixes the pair sum $11$ together with the given data and so fixes the multiset.`,
    },
    rotate: {
      kind: "checkpoint",
      q: String.raw`How many permutations of $(2,3,7)$ are obtained by repeated rotation, including the initial order?`,
      answer: "3",
      solution: String.raw`The first coordinate cycles through $2,3,7$ and then the original order returns. The other three orders require a reversal.`,
    },
    gap: {
      kind: "example",
      problem: String.raw`The three entries are the roots of $T^3-3T=0$. Find the two possible cyclic sums.`,
      title: "Find both values without extracting all the roots",
      solution: String.raw`Here $s=r=0$ and $p=-3$. The roots have squares $0,3,3$, so $H(T)=3T^2-3$ takes values $-3,6,6$. Their product gives $-d=-108$, and $C+D=0$. Therefore $C,D$ are $\pm3\sqrt3$.

Check on $(0,\sqrt3,-\sqrt3)$. Only its middle term survives and gives $-3\sqrt3$, so the reverse order supplies the positive value.`,
    },
    orient: {
      kind: "practice",
      problem: String.raw`If $x<y<z$ and $y-x=z-y$, recover the common difference given $D-C=54$. Prove the record is possible.`,
      proof: true,
      solution: String.raw`For spacing $h>0$, $C-D=(-h)(-h)(-2h)=-2h^3$. Thus $h=3$. The triple $(0,3,6)$ gives $C=54$, $D=108$, as required. A translation changes the individual values but preserves their difference.`,
    },
    fractions: {
      kind: "practice",
      slug: "2017-chmmc-individual-12",
      answer: "11",
      hints: ["What happens if you add before clearing denominators?"],
      solution: String.raw`Add the equations fraction by fraction. The first two numerators over $a+b$ sum to $c(a+b)$, so this yields $s=a+b+c=1$. In the second equation write $c=s-(a+b)$ in the first numerator and rotate. Then $bc/(a+b)=sb/(a+b)-b$, and the entire sum is $sT-s$ for the requested $T$. Hence $10=T-1$ and $T=11$.`,
    },
    power: {
      kind: "checkpoint",
      q: String.raw`What is the largest possible $2^{x+y}$ when $2^x+2^y=6$?`,
      answer: "9",
      solution: String.raw`For $u=2^x$, the product is $u(6-u)=9-(u-3)^2$. Equality is possible at $x=y=\log_2 3$.`,
    },
    recip: {
      kind: "example",
      slug: "1951-ahsme-44",
      title: "An invertible change on its domain",
      solution: String.raw`None of $x,y,z$ can vanish because the given ratios are nonzero. Invert all three equations. Adding the first two and subtracting the third gives $2/x=1/a+1/b-1/c$. Thus $x=2abc/(bc+ac-ab)$, choice (E). The new denominator cannot vanish for any actual solution, since its vanishing would give $2/x=0$.`,
    },
    cycle: {
      kind: "practice",
      slug: "2000-amc-12-20",
      answer: "B",
      hints: ["Which denominators must stay positive as you go around the cycle?"],
      solution: String.raw`Use $y=1/(4-x)$, $z=1/(1-y)=(4-x)/(3-x)$. Positivity requires $0<x<3$. Then $(4-x)/(3-x)+1/x=7/3$ gives $(2x-3)^2=0$. Thus $x=3/2$, $y=2/5$, $z=5/3$. They satisfy all three equations and their product is $1$, choice (B).`,
    },
    base: {
      kind: "practice",
      problem: String.raw`For $0<a<1$ and $x,y\ge0$, determine the possible values of $a^{x+y}$ given $a^x+a^y=3/2$.`,
      proof: true,
      solution: String.raw`The powers belong to $(0,1]$. Their sum forces the first into $[1/2,1]$, and every choice there works because both powers have nonnegative logarithms to base $a$. With first power $u$, the product is $9/16-(u-3/4)^2$. Its range is $[1/2,9/16]$. For any proposed $P$ there take $u=3/4+\sqrt{9/16-P}$ to prove attainment.`,
    },
    reduce: {
      kind: "example",
      problem: String.raw`Solve $y^2=x+1$, $y^3-xy=2$ over the reals.`,
      title: "A cubic remainder",
      solution: String.raw`At first sight eliminating $y$ requires a square root. Instead subtract $y(y^2-x-1)$ from $y^3-xy-2$. The remainder is $y-2$. Thus $u=1,v=-2$, and $R=4-(x+1)=3-x$. The only candidate $x=3$ gives $y=2$, and $8-6=2$ checks.

Once the remainder is this simple there is no need to calculate $R$. Set $y=2$ and substitute directly. Both routes work because the coefficient of $y$ never vanishes.`,
    },
    shared: {
      kind: "practice",
      problem: String.raw`For $y^2=x$ and $(x-1)(y-k)=0$, classify the number of real pairs for each real $k$.`,
      proof: true,
      solution: String.raw`The first factor yields $(1,\pm1)$ for every $k$. The second yields $(k^2,k)$. These lists overlap exactly when $k=\pm1$, and then only once. Thus the count is two at those parameters and three otherwise. The resultant $(x-1)^2(k^2-x)$ alone does not distinguish a repeated projected root from a repeated pair.`,
    },
    param: {
      kind: "practice",
      problem: String.raw`Determine all real $t$ for which $y^2=x-t$ and $xy=x$ have exactly one real ordered solution.`,
      proof: true,
      hints: ["When might the same pair occur in two cases?"],
      solution: String.raw`For $x=0$ the equation $y^2=-t$ gives two, one or zero partners according as $t<0$, $t=0$ or $t>0$. The other possibility is $(t+1,1)$. At $t=-1$ this duplicates one partner, leaving two distinct pairs. Thus exactly one pair occurs precisely for $t>0$.`,
    },
    feasible: {
      kind: "checkpoint",
      q: String.raw`How many real pairs have $x^2+y^2=5$ and $xy=3$?`,
      answer: "0",
      solution: String.raw`The sum could appear to be $\pm\sqrt{11}$, but $(x-y)^2=5-6=-1$. Equivalently the reconstruction quadratic has negative discriminant for either sum.`,
    },
    aime: {
      kind: "example",
      slug: "1991-aime-1",
      title: "The unknowns exchange roles",
      solution: String.raw`Set $S=x+y$, $P=xy$. Then $P+S=71$ and $PS=880$. Hence $P,S$ are $16,55$ in some order. Which is which?

For $S=16,P=55$ the roots of $T^2-16T+55$ are $5,11$. The opposite assignment gives $T^2-55T+16$ whose discriminant $2961$ lies strictly between $54^2$ and $55^2$. Its roots cannot be integers. Thus the answer is $16^2-110=146$.

If the problem had asked about positive real inputs, both assignments would have survived. The integrality check did the separating.`,
    },
    integral: {
      kind: "practice",
      slug: "2009-lehigh-math-contest-29",
      answer: "3",
      solution: String.raw`Let $S=x+y$, $P=xy$. Then $S^2-3P=13$ and $2P=S+17$. Thus $(S-7)(2S+11)=0$. The integer sum must be $7$ and $P=12$. The roots are $3,4$, and $x<y$ requires $x=3$.`,
    },
    complex: {
      kind: "practice",
      slug: "2021-smt-algebra-4",
      answer: "7",
      hints: ["Compare the role of the discriminant over the two number systems."],
      solution: String.raw`Write $S=x+y$. Since $2xy=S^2-31$, substitution into $154=S^3-3xyS$ gives $S^3-93S+308=0$. Testing small divisors gives the factorization $(S-4)(S-7)(S+11)$. Every root works over the complex numbers since $T^2-ST+(S^2-31)/2$ always has two complex roots counting multiplicity. Thus the largest real sum is $7$.`,
    },
    positive: {
      kind: "practice",
      slug: "2007-umd-hsmc-part-i-25",
      answer: "E",
      hints: ["Which powers would turn every term into a monomial of degree four?"],
      solution: String.raw`Put $x=u^2,y=v^2$ with $u,v>0$. The equations are $u(u^3+v^3)=336$ and $v(u^3+v^3)=112$. Dividing gives $u=3v$. Then $28v^4=112$, so $v^2=2$ and $u^2=18$. Their sum is $20$, choice (E). The common cubic would have been harder to spot with just $x,y$.`,
    },
    reverse: {
      kind: "practice",
      problem: String.raw`A triple of real numbers has sum $0$, pair sum $-7$ and $x^2y+y^2z+z^2x=7$. Find every possible product.`,
      proof: true,
      hints: ["Can the squared difference be evaluated without solving for the entries?"],
      solution: String.raw`Write $r=xyz$. By {{ref:order}}, $C-D=14+3r$. The squared difference is the negative product of $3x^2-7$, $3y^2-7$, $3z^2-7$. Since the squares have sum $14$, pair sum $49$ and product $r^2$, this gives $(14+3r)^2=1372-27r^2$.

Simplifying gives $(r+7)(3r-14)=0$. For $r=-7$ and $14/3$ the squared differences are respectively $49$ and $784$, both positive. To check existence, take the roots of $T^3-7T-r$. If two were a nonreal conjugate pair, their squared difference would be negative and the product of the other two squared differences positive, impossible. Thus all three are real. Their cyclic values have sum $-3r$ and difference of magnitude $\lvert14+3r\rvert$, so one orientation gives $7$ in each case. Both products work.`,
    },
    classify: {
      kind: "practice",
      problem: String.raw`For which real $a$ do $y^2=x+a$ and $(x-1)y=x^2-1$ have exactly four distinct real pairs?`,
      proof: true,
      hints: ["What is the largest contribution each factor can make?", "When do the lists overlap?"],
      solution: String.raw`At $x=1$ the two possible partners are distinct exactly if $a>-1$. Off that line substitute $y=x+1$ to get $x^2+x+1-a=0$. For four pairs we need two distinct roots, hence $a>3/4$, and neither may equal $1$, so $a\ne3$. These conditions suffice. At the exceptional value $3$ one of the quadratic solutions was already counted.`,
    },
  },
  review: {
    title: "Review Problems",
    items: ["r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r12", "h4", "h2", "h3"],
  },
  challenge: {
    title: "Challenge Problems",
    items: ["h1", "positive", "h5", "reverse", "classify"],
  },
  mixed: {
    title: "Mixed Problems",
    items: ["m1", "m2"],
  },
};
