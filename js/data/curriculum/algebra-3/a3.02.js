// A3.2 · Advanced Systems of Equations — see curriculum/packets/A3.2.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.2"] = {
  title: "Advanced Systems of Equations",
  opening: { body: String.raw`The triples $(1,2,4)$ and $(1,4,2)$ have the same sum, pair sum and product. What about $C=x^2y+y^2z+z^2x$?

{{item:c1}}

### What you need

Use A3.1.5 on information lost in substitution and A2.13.1 on symmetric functions.` },
  sections: {
    "A3.2.1": { body: String.raw`__Builds on__ A3.1.5, A2.13.1.

Would three measurements determine three entries? Expand $(T-x)(T-y)(T-z)$. The sum $s$, pair sum $p$ and product $r$ give exactly $T^3-sT^2+pT-r$. Its roots recover the entries with repetitions. Three different real roots give six orders. With a repeated pair, choose the position of the singleton in three ways. A triple root gives one order.

{{item:e1}}

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.2.2": { body: String.raw`__Builds on__ A3.2.1.

Rotation preserves $C$. Let $D=xy^2+yz^2+zx^2$ be the reversed value. Their difference vanishes whenever two entries coincide. Each of the three corresponding linear factors divides it, and they are relatively prime in pairs. Their product already has degree three. At $(1,2,4)$ the difference is $-6$, fixing the sign.

:::theorem order | The two cyclic values | cyclic sum
$$C-D=(x-y)(y-z)(x-z).$$
Expanding $sp$ gives $C+D=sp-3r$. Thus if the squared difference is $d$, the values are $(sp-3r\pm\sqrt d)/2$.
:::

{{item:e3}}

{{item:e4}}

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.2.3": { body: String.raw`__Builds on__ A3.1.4, A3.2.1.

If $a^x+a^y=S$ and $a^{x+y}=P$, could any pair of positive totals occur? For $a>0$, $a\ne1$, the powers must be the roots of $T^2-ST+P$. Thus $S,P>0$ and $S^2\ge4P$. Conversely these conditions give two positive roots counting multiplicity. Taking logarithms recovers both exponents. Base one allows only $(S,P)=(2,1)$, then every pair works.

{{item:e5}}

{{item:e6}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.2.4": { body: String.raw`__Builds on__ A3.2.3, A2.14.2.

The intersections in {{ref:fig:branch}} solve $y^2=x$, $(x-1)y=x-1$. Dividing by $x-1$ gives $y=1$ and sends us straight to the excluded value. What survived there?

{{fig:branch}}

For fixed $x$, divide the second polynomial by $y^2+by+c$ (A2.14.2). At either root only the remainder $uy+v$ matters. For roots $\alpha,\beta$ multiply the two remainders and apply Vieta.

:::theorem resultant | Quadratic elimination | resultant
The __resultant__ here is $R=v^2-buv+cu^2$. It vanishes exactly when the equations share a complex root in $y$, since the product vanishes exactly when one factor does.
:::

For real coefficients and $u\ne0$, $y=-v/u$ is the only candidate. If $u=0$, we need $v=0$ and must solve the original quadratic, checking its discriminant. If a leading coefficient depends on $x$, test its zeros before making the quadratic monic.

{{item:e7}}

{{item:e8}}

{{item:c2}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.2.5": { body: String.raw`__Builds on__ A3.2.2, A3.2.4.

Suppose only $x+y$ is requested. Even an efficient elimination may carry two orders through every line. Can we combine them before solving?

{{item:e9}}

{{item:e10}}

### Practice

{{item:p9}}

{{item:p10}}` },
  },
  close: { body: String.raw`### What this chapter established

Symmetric data recover an unordered triple. {{ref:order}} restores the missing orientation when the entries differ.

### Choosing what to eliminate

Project onto the target first if it lowers degree. After {{ref:resultant}}, recover each real partner before counting.

### Where this goes next

A3.3 transforms whole lists of roots. Two different roots may acquire the same image.

### Reference cards

[[vietas-general]] recovers coefficients. [[antisymmetric-factorization]] explains the differences in a cyclic expression.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: String.raw`Find $C$ for the first triple.`,
      answer: "34",
      solution: String.raw`The three terms give $2+16+16=34$. Interchanging the last two entries gives $4+32+4=40$.`
    },
    "e1": {
      kind: "example",
      problem: String.raw`Count ordered triples for $(s,p,r)=(7,14,8)$.`,
      title: "Recovering the entries",
      solution: String.raw`The cubic factors as $(T-1)(T-2)(T-4)$. Every order works by expansion, giving six.`
    },
    "e2": {
      kind: "example",
      problem: String.raw`Are $s,p,r\ge0$ sufficient for nonnegative real entries?`,
      title: "A necessary reality check",
      solution: String.raw`The data $(1,1,1)$ give $(T-1)(T^2+1)$, so no. Once reality is known, the answer changes. For $T<0$ the cubic is strictly negative, ruling out every negative root.`
    },
    "p1": {
      kind: "practice",
      problem: String.raw`Count orders for $(5,8,4)$.`,
      answer: "3",
      solution: String.raw`The cubic is $(T-1)(T-2)^2$. Choose where $1$ goes, giving three.`
    },
    "p2": {
      kind: "practice",
      problem: String.raw`For $(3,3,1)$ find the number of distinct entries.`,
      answer: "1",
      solution: String.raw`The cubic is $(T-1)^3$, giving one.`
    },
    "e3": {
      kind: "example",
      problem: String.raw`How often is $34$ attained among the six opening orders?`,
      title: "Keeping orientation",
      solution: String.raw`Each rotation gives $34$, and the three reversed rotations give $40$. This counts three without six evaluations.`
    },
    "e4": {
      kind: "example",
      problem: String.raw`When do both orientations give $20$ if $s=5,p=8$?`,
      title: "Testing a proposed value",
      solution: String.raw`They cannot. Their sum would force $r=0$, and the remaining two entries would have sum $5$ and product $8$, impossible over the reals.`
    },
    "p3": {
      kind: "practice",
      problem: String.raw`For $(0,2,5)$ find $C-D$.`,
      answer: "-30",
      solution: String.raw`The signed product is $(-2)(-3)(-5)=-30$.`
    },
    "p4": {
      kind: "practice",
      problem: String.raw`Find the larger cyclic value for entries $1,3,5$.`,
      answer: "89",
      solution: String.raw`Their total is $9\cdot23-45=162$ and the gap is $16$, giving $89$.`
    },
    "e5": {
      kind: "example",
      problem: String.raw`Solve $2^x+2^y=6$, $x+y=3$.`,
      title: "A linear condition on exponents",
      solution: String.raw`Multiplication of powers fixes $P=8$. The roots $2,4$ give $(1,2),(2,1)$.`
    },
    "e6": {
      kind: "example",
      problem: String.raw`Solve $(x^2-y^2)/(x-y)=4$, $x-y=0$.`,
      title: "The deleted line",
      solution: String.raw`The denominator excludes every candidate. Clearing first would leave the whole forbidden line because both sides of $x^2-y^2=4(x-y)$ vanish there.`
    },
    "p5": {
      kind: "practice",
      problem: String.raw`How many pairs give $S=8,P=16$ at base $3$?`,
      answer: "1",
      solution: String.raw`Both powers must be $4$, giving one pair.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`At base $1/2$ find $x+y$ for $S=10,P=16$.`,
      answer: "-4",
      solution: String.raw`The roots $2,8$ are feasible. The product equals $(1/2)^{-4}$, so the sum is $-4$.`
    },
    "e7": {
      kind: "example",
      problem: "Count the intersections in {{ref:fig:branch}}.",
      title: "Counting on the exceptional line",
      solution: String.raw`Here $R=(1-x)(x-1)^2$. At $1$ both coefficients vanish, so $y=\pm1$. One projected value, even with multiplicity three, gives two points.`
    },
    "e8": {
      kind: "example",
      problem: String.raw`Solve $xy^2+y=1$, $y=1$.`,
      title: "Degree loss",
      solution: String.raw`Substitution gives $x=0$, where the first equation is linear and true. Dividing by $x$ to make it monic would lose the only pair.`
    },
    "c2": {
      kind: "checkpoint",
      q: String.raw`At a zero of $R$ with $u=v=0$, how many distinct real partners are guaranteed?`,
      choices: ["None", "One", "Two"],
      answer: "A",
      solution: String.raw`The original quadratic could be $y^2+1$. Counting two complex roots as real ones would give the last choice.`
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Count pairs for $y^2=x$, $(x-1)y=0$.`,
      answer: "3",
      solution: String.raw`At $x=1$ there are two. Otherwise $y=x=0$, giving three in all.`
    },
    "p8": {
      kind: "practice",
      problem: String.raw`Count real pairs for $y^2=x-2$, $(x-1)y=x-1$.`,
      answer: "1",
      solution: String.raw`At $1$ the square is negative. Else $y=1$ gives $x=3$, so one pair.`
    },
    "e9": {
      kind: "example",
      problem: String.raw`Find all sums for $x^2+y^2=13$, $xy=6$.`,
      title: "A shorter projection",
      solution: String.raw`Eliminating $y$ gives a quartic in $x$. Instead $S^2=25$, and both signs work by $(2,3)$ and $(-2,-3)$. For $S$ the quadratic needs no exceptional division.`
    },
    "e10": {
      kind: "example",
      problem: String.raw`For $y=x^2$, $(y-x^2)/(x-1)=k$, when are there infinitely many solutions?`,
      title: "An identity after elimination",
      solution: String.raw`Substitution after clearing gives $k(x-1)=0$. For $k\ne0$ its only candidate is forbidden. For $k=0$ the eliminant vanishes identically, and every $x\ne1$ supplies exactly one pair.`
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Find the largest possible sum for $x^2+y^2=25$, $xy=12$.`,
      answer: "7",
      solution: String.raw`The sum squares to $49$ and $(3,4)$ works, giving $7$.`
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Count ordered real solutions to $x+y=5$, $(x^2-y^2)/(x-y)=4$.`,
      answer: "0",
      solution: String.raw`Cancellation on the domain requires sum $4$, so none.`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Find $xyz$ for roots of $T^3-4T^2+5T-2$.`,
      answer: "2",
      solution: String.raw`The constant is $-xyz$, giving $2$.`
    },
    "r2": {
      kind: "practice",
      problem: String.raw`Count orders of $2,2,7$.`,
      answer: "3",
      solution: String.raw`Choose the place for $7$ in three ways.`
    },
    "r3": {
      kind: "practice",
      problem: String.raw`For $x+y=6,xy=7$ find $x^2+y^2$.`,
      answer: "22",
      solution: String.raw`The discriminant is $8$, so real pairs exist. The answer is $36-14=22$.`
    },
    "r4": {
      kind: "practice",
      problem: String.raw`Count pairs with $2^x+2^y=3$ and $x+y=2$.`,
      answer: "0",
      solution: String.raw`The powers would have product $4$, exceeding $9/4$. There are none.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`For $y^2=4$, $2y+x=0$ sum all possible $x$.`,
      answer: "0",
      solution: String.raw`The values $\pm4$ cancel.`
    },
    "r6": {
      kind: "practice",
      problem: String.raw`Find $C+D$ for entries $1,1,2$.`,
      answer: "14",
      solution: String.raw`Both orientations give $1+2+4=7$, hence $14$.`
    },
    "r7": {
      kind: "practice",
      problem: String.raw`Count real solutions of $xy^2+y=2$, $y=2$.`,
      answer: "1",
      solution: String.raw`Substitution gives $4x=0$, hence one pair.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`How many distinct values can $C$ take on permutations of $-1,0,1$?`,
      answer: "2",
      solution: "The difference product is nonzero, giving two."
    },
    "r9": {
      kind: "practice",
      problem: String.raw`With $x^2+y^2=8$, $xy=-4$, find $x+y$.`,
      answer: "0",
      solution: String.raw`Its square is zero and $(2,-2)$ works.`
    },
    "r10": {
      kind: "practice",
      problem: String.raw`Find the largest $P$ when $3^x+3^y=12$, $P=3^{x+y}$.`,
      answer: "36",
      solution: String.raw`The discriminant requires $P\le36$, attained at equal powers $6$.`
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Count pairs for $x=y^2$, $x=y$.`,
      answer: "2",
      solution: String.raw`Both $0$ and $1$ work as common coordinates, giving two.`
    },
    "r12": {
      kind: "practice",
      problem: String.raw`For $x+y=7$, $xy=10$ find $|x-y|$.`,
      answer: "3",
      solution: String.raw`The roots are $2,5$, giving $3$.`
    },
    "h1": {
      kind: "practice",
      problem: String.raw`How many ordered triples with $s=6,p=11,r=6$ have $C>D$?`,
      answer: "3",
      hints: ["What changes on reversing an order?"],
      solution: String.raw`The roots $1,2,3$ are distinct. Swapping the first two reverses the inequality, so half of six work.`
    },
    "h2": {
      kind: "practice",
      problem: String.raw`For real $x,y$ with $y^2=x+1$, $(x-3)y=2(x-3)$, sum $y$ over distinct pairs.`,
      answer: "0",
      hints: ["Can two branches meet?"],
      solution: String.raw`Only $x=3$ is possible since $y=2$ also forces it. Both signs occur there, giving zero.`
    },
    "h3": {
      kind: "practice",
      problem: String.raw`How many real pairs have $y^2=x^2+1$, $xy=x$?`,
      answer: "2",
      hints: ["Where does cancellation fail?"],
      solution: String.raw`For nonzero $x$, $y=1$ forces zero. At zero both signs work, giving two.`
    },
    "h4": {
      kind: "practice",
      problem: String.raw`For $x+y=xy=5$ find $x^3+y^3$.`,
      answer: "50",
      solution: String.raw`The discriminant is $5$. Cubing the sum gives $125-75=50$.`
    },
    "h5": {
      kind: "practice",
      problem: String.raw`How many ordered pairs satisfy $x^2+y^2=10$, $|xy|=3$?`,
      answer: "8",
      hints: ["What survives a sign change?"],
      solution: String.raw`Squares have sum $10$, product $9$, hence are $1,9$. Two orders and four sign choices give eight.`
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Count real pairs with $2^x+2^y=5$ and $4^x+4^y=17$.`,
      answer: "2",
      solution: String.raw`The powers multiply to $4$, so they are $1,4$ in either order. Both lift, giving two.`
    },
    "m2": {
      kind: "practice",
      problem: String.raw`Count pairs with $x=y^2$ and $(x-4)(y-2)/(y+2)=0$.`,
      answer: "1",
      solution: String.raw`The numerator allows $y=\pm2$, but $-2$ is forbidden. Only $(4,2)$ remains.`
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
