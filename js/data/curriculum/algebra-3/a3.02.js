// Algebra III · curriculum/packets/A3.2.md and tools/curriculum/verify/a3_02.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.2"] = {
  title: "Advanced Systems of Equations",
  opening: {
    body: String.raw`Algebra II wrote a polynomial's coefficients in terms of its roots and back (A2.13.1), and Chapter A3.1 counted how many inputs lie above each value of a substitution. A system of equations asks the same two questions with several unknowns at once: which combination of the unknowns do the equations control, and which ordered solutions does each value of that combination give back?

Start with two triples made of the same three numbers.

{{item:c-open}}

{{item:c-open2}}

The triples $(1,2,4)$ and $(1,4,2)$ have the same sum $7$, the same sum of products $1\cdot2+2\cdot4+4\cdot1=14$ and the same product $8$. Every expression that treats the three letters alike, such as $x^2+y^2+z^2$ or $x^3+y^3+z^3$, takes the same value on both. The cyclic sum $x^2y+y^2z+z^2x$ does not: it sees the cyclic order of the three numbers, and the two cyclic orders of $1,2,4$ give $34$ and $40$.

So a system that fixes only the symmetric data of $(x,y,z)$ cannot decide a cyclic sum, and a system written in cyclic sums is not symmetric. This chapter makes both statements exact. It reconstructs ordered solutions from symmetric data (Section A3.2.1), finds the two possible values of a cyclic sum and the exceptional cases where they coincide (Section A3.2.2), treats exponential and rational systems whose substitutions have restricted ranges (Section A3.2.3), eliminates one unknown between two equations with a test that keeps track of every common root (Section A3.2.4), and finally eliminates toward the quantity the problem asks for instead of toward a coordinate (Section A3.2.5).

### What you need

- Vieta's formulas in any degree, and power sums from them (A2.13.1).
- The rules for logarithms and the change of base (A2.3.3, A2.3.4).
- The number of real preimages of a value of $x+\frac ax$ (A3.1.1).
- A homogeneous system is solved for the ratio of the unknowns first (A3.1.3).`
  },
  sections: {
    "A3.2.1": {
      body: String.raw`### From symmetric data to ordered solutions

For numbers $x$, $y$, $z$ write
$$\begin{gathered}e_1=x+y+z,\qquad e_2=xy+yz+zx,\\ e_3=xyz,\end{gathered}$$
the __elementary symmetric values__. By Vieta's formulas (A2.13.1), $x$, $y$, $z$ are the roots of $t^3-e_1t^2+e_2t-e_3$. That is the whole reason a symmetric system is solved in the $e_k$: knowing them is the same as knowing the triple up to order.

:::theorem triples | Triples from symmetric data | ; reconstruction of a triple
Let $e_1$, $e_2$, $e_3$ be given numbers and let $f(t)=t^3-e_1t^2+e_2t-e_3$.
1. The ordered triples of complex numbers with these elementary symmetric values are exactly the orderings of the roots of $f$, counted with multiplicity: $6$ triples if the roots are distinct, $3$ if exactly two are equal, $1$ if all three are equal.
2. When the $e_k$ are real, there is a real triple exactly when all three roots of $f$ are real. Otherwise $f$ has one real root and a pair of complex conjugate roots.

The same holds for two numbers with sum $s$ and product $p$: they are the roots of $t^2-st+p$, and they are real exactly when $s^2\ge4p$.
:::

__Proof.__ If $(x,y,z)$ has these values, then $(t-x)(t-y)(t-z)=f(t)$, so $x$, $y$, $z$ are the roots of $f$ in some order. Conversely, any ordering of the roots expands back to $f$, so it has these values. Two orderings give the same triple exactly when they differ by swapping equal roots, which gives the counts $6$, $3$ and $1$. For part 2, a real cubic has a real root, and dividing by it leaves a real quadratic, whose roots are real or a conjugate pair. $\square$

Part 2 matters because a system can have perfectly good symmetric values and still no real solution. A sign test on the coefficients cannot replace finding the roots.

{{item:c-real}}

The first Example hides the symmetric values behind coefficients.

{{item:e-scaled}}

{{item:e-aime83}}

In {{ref:e-aime83}} the problem allowed complex numbers, and the answer $4$ came from a pair that is not real. The next system has four unknowns and is only partly symmetric. Its last step is a choice between two candidates, and realness makes it.

{{item:e-aime21}}

### Practice

{{item:p-smt21}}

{{item:p-cmimc21}}

{{item:p-hmmt04}}

{{item:p-aime08}}

{{item:p-count}}`
    },
    "A3.2.2": {
      body: String.raw`### The two cyclic sums

For a triple $(x,y,z)$ let
$$A=x^2y+y^2z+z^2x,\qquad B=xy^2+yz^2+zx^2.$$
Swapping two of the letters exchanges $A$ and $B$, so neither is symmetric, but their sum and product are. The opening showed $A=34$ and $B=40$ for $(1,2,4)$, with $e_1=7$, $e_2=14$, $e_3=8$.

:::theorem cyclic | The two cyclic sums | cyclic-sum formulas
For any numbers $x$, $y$, $z$,
1. $A+B=e_1e_2-3e_3$;
2. $AB=e_2^3+e_1^3e_3-6e_1e_2e_3+9e_3^2$;
3. $A-B=-(x-y)(y-z)(z-x)$.

So $A$ and $B$ are the two roots of $T^2-(e_1e_2-3e_3)T+\left(e_2^3+e_1^3e_3-6e_1e_2e_3+9e_3^2\right)$, and $A=B$ exactly when two of $x$, $y$, $z$ are equal.
:::

__Proof.__ __Part 1.__ $e_1e_2=(x+y+z)(xy+yz+zx)$ contains every term of $A$ and $B$ once and the product $xyz$ three times.

__Part 2.__ Multiplying out $AB$ term by term gives nine products: $x^3y^3$, $y^3z^3$, $z^3x^3$; three of the form $x^4yz$, which add to $xyz\left(x^3+y^3+z^3\right)$; and three equal to $x^2y^2z^2$. By the power-sum identities (A2.13.1), $x^3+y^3+z^3=e_1^3-3e_1e_2+3e_3$, and applied to $xy$, $yz$, $zx$ (whose elementary symmetric values are $e_2$, $e_1e_3$, $e_3^2$), $x^3y^3+y^3z^3+z^3x^3=e_2^3-3e_1e_2e_3+3e_3^2$. Adding,
$$\begin{aligned}AB&=e_2^3-3e_1e_2e_3+3e_3^2\\&\quad+e_3\left(e_1^3-3e_1e_2+3e_3\right)+3e_3^2,\end{aligned}$$
which is the formula.

__Part 3.__ Swapping two letters exchanges $A$ and $B$, so $A-B$ changes sign. Hence $A-B$ is $0$ whenever two letters are equal. As a polynomial in $x$ it then vanishes at $x=y$ and at $x=z$, so it is divisible by $(x-y)(x-z)$, and the quotient, which vanishes at $y=z$, is divisible by $y-z$. Both have degree $3$, so the quotient is a constant, and the triple $(1,2,4)$ finds it: $34-40=-6$ while $(1-2)(2-4)(4-1)=6$.

The last statement follows from part 3. The two values exchange when two letters are swapped, so which root is $A$ depends on the order of the triple, and a numerical triple fixes it. $\square$

{{item:e-cyc}}

{{item:c-equal}}

### Subtracting equations

A cyclic system usually changes one letter at a time. Subtracting two of its equations then leaves a difference of two letters as a factor, and the system splits into branches: one where two letters are equal, and one where the other factor vanishes. The branch with equal letters is the exceptional line, and it must be solved, not divided away.

{{item:e-hmmt06}}

{{item:e-aime23}}

### Practice

{{item:p-own-cyc}}

{{item:p-lehigh13}}

{{item:p-hmmt26}}

{{item:p-aime00}}

{{item:p-cmimc18}}`
    },
    "A3.2.3": {
      body: String.raw`### Exponential variables

In Chapter A3.1 the numbers $2^x$ and $2^{-x}$ were one variable on a curve. In a system, $2^x$ and $2^y$ are two independent positive numbers, and the useful combinations are again their sum and product. The question is which pairs (sum, product) can occur.

:::theorem posimage | Positive pairs from a sum and a product | ; positive image of the sum and product
Real numbers $p,q>0$ with $p+q=s$ and $pq=m$ exist exactly when $s>0$, $m>0$ and $s^2\ge4m$; then $\{p,q\}$ is determined, and $p=q$ exactly when $s^2=4m$. If $b>0$ and $b\ne1$, each such pair gives exactly one pair $(x,y)$ with $b^x=p$ and $b^y=q$.
:::

__Proof.__ By {{ref:triples}}, $p$ and $q$ are the roots of $t^2-st+m$, which are real exactly when $s^2\ge4m$. Two real numbers are both positive exactly when their product and sum are positive. The last statement holds because $x\mapsto b^x$ is a one-to-one correspondence between the reals and the positive reals when $b>0$ and $b\ne1$ (A2.2.6). For $b=1$ the map collapses: $1^x=1$ for every $x$. $\square$

{{item:e-exp}}

{{item:c-k}}

A power of a variable that is not an integer can hide a homogeneous system. In the next Example both equations have total degree $2$ once each cube root is counted as $\frac13$, so the direction-and-scale reduction of Section A3.1.3 applies.

{{item:e-lehigh99}}

### Rational systems and forbidden lines

Clearing denominators can make a forbidden point look like a solution. The system
$$\frac{x^2-y^2}{x-y}=5,\qquad xy=k$$
becomes $x+y=5$, $xy=k$ after canceling, but the cancellation needs $x\ne y$, so every solution on the line $x=y$ must be removed.

{{item:c-rat}}

A cyclic system of rational equations often has a combination in which every term cancels in pairs, whatever the unknowns are.

### Practice

{{item:p-hmmt14n}}

{{item:p-umd23}}

{{item:p-hmmt07}}

{{item:p-cmimc16}}

{{item:p-hmmt21}}`
    },
    "A3.2.4": {
      body: String.raw`### When do two equations share a root?

Consider two equations in $x$ and $y$, the first a monic quadratic in $y$:
$$y^2+P\,y+Q=0,$$
where $P$ and $Q$ are polynomials in $x$. Using the first equation to replace $y^2$ (and higher powers of $y$) in the second equation reduces the second to the form $U\,y+V=0$, with $U$ and $V$ polynomials in $x$. For a fixed $x$, the two equations have a common root $y$ exactly when one of the two roots $y_1$, $y_2$ of the quadratic satisfies $Uy+V=0$. Multiplying over both roots and using Vieta's formulas removes $y$ altogether.

:::theorem resultant | Eliminating a variable with a quadratic | ; reduced resultant
Let $y_1$, $y_2$ be the roots of $y^2+Py+Q$ for a fixed value of $x$, and put
$$\begin{aligned}R&=V^2-P\,UV+Q\,U^2\\&=(Uy_1+V)(Uy_2+V).\end{aligned}$$
1. $R=0$ exactly when the two equations have a common (possibly complex) root $y$.
2. If $R=0$ and $U\ne0$, the common root is $y=-\frac VU$, and it is the only one; when $x$ and the coefficients are real, it is real.
3. If $U=V=0$, every root of the quadratic is common: one or two values of $y$. If $U=0$ and $V\ne0$, there is no common root.
:::

__Proof.__ Vieta's formulas give $y_1+y_2=-P$ and $y_1y_2=Q$, so the product $(Uy_1+V)(Uy_2+V)=U^2Q-UVP+V^2$. A product is $0$ exactly when a factor is, which is part 1. If $U\ne0$, the only number with $Uy+V=0$ is $-\frac VU$, which is real when $U$ and $V$ are. Part 3 is read off the reduced equation $Uy+V=0$. $\square$

The polynomial $R$ in $x$ is the __eliminant__. It catches every $x$ at which the curves meet, but it does not say how many points lie above each root: that is part 2 or part 3, and the cases must be checked one by one. The next Example shows what goes wrong otherwise.

{{item:e-stress}}

{{fig:stress}}

{{item:c-u0}}

{{item:e-smt11}}

{{fig:smt11}}

When the quadratic's leading coefficient also depends on $x$, multiply through first, and check separately the values of $x$ at which that coefficient vanishes: there the quadratic drops to a linear equation and the theorem does not apply.

### Practice

{{item:p-own-res}}

{{item:p-ahsme85}}

{{item:p-ahsme83}}`
    },
    "A3.2.5": {
      body: String.raw`### Eliminating toward the target

The natural projection of a system is onto a coordinate, but a problem rarely asks for a coordinate. When it asks for a quantity $T$ such as $xyz$ or $x+y$, adjoin the equation $T=\dots$ and eliminate everything else. The result is an equation in $T$ alone. It is often of lower degree than the eliminant for a coordinate, and its roots are exactly the candidate answers. Each candidate must still be lifted: there has to be an actual solution of the system with that value of $T$.

{{item:e-hmmt21n}}

An eliminant can also vanish identically. Then the two equations share a whole curve, and the system has infinitely many solutions, unless a condition removes the shared curve or a point of it.

{{item:e-ident}}

### Practice

{{item:p-ahsme83b}}

{{item:p-own-target}}

{{item:p-aime18}}

{{item:p-bmt20}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Symmetric systems.__ The elementary symmetric values determine a triple up to order; counting ordered solutions needs the multiplicities, and realness needs the roots themselves ({{ref:triples}}).
- __Cyclic sums.__ The two cyclic sums are the roots of a quadratic whose coefficients are symmetric; their difference is $-(x-y)(y-z)(z-x)$, so they coincide exactly when two letters are equal ({{ref:cyclic}}).
- __Positive variables.__ A sum $s$ and a product $m$ come from two positive numbers exactly when both are positive and $s^2\ge4m$ ({{ref:posimage}}); a base $b\ne1$ then gives unique exponents.
- __Elimination.__ The reduced resultant $V^2-PUV+QU^2$ detects every common root; the points above each root of the eliminant are counted separately, with $U=V=0$ as the exceptional case ({{ref:resultant}}).
- __Targets.__ Eliminating toward the requested quantity gives its candidates directly; each must lift to a solution, and an eliminant that vanishes identically means a shared curve.

### Signals to look for

Ask what the equations control: symmetric data, a cyclic difference, a common block, or a quantity that is the target itself. Eliminate toward that, keep every branch that a division would lose (the line $x=y$, the zeros of $U$), and count ordered solutions only after the candidates are lifted.

### Where this goes next

Chapter A3.3 returns to transformations of roots and asks when two different roots give the same output, the polynomial version of the collisions counted here. Chapter A3.10 revisits a proposed solution that dropped a denominator condition and repairs it.

### Reference cards

- [[vietas-general]] Coefficients from the roots of a polynomial.
- [[symmetric-polynomial-strategies]] Writing symmetric expressions in the elementary symmetric values.
- [[subtract-swapped-equations]] Subtracting two equations of a cyclic system.
- [[newtons-sums]] Power sums from the elementary symmetric values.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Compute $x^2y+y^2z+z^2x$ for $(x,y,z)=(1,2,4)$.`,
      answer: "34",
      solution: String.raw`$1\cdot2+4\cdot4+16\cdot1=34$.`
    },
    "c-open2": {
      kind: "checkpoint",
      q: String.raw`Compute $x^2y+y^2z+z^2x$ for $(x,y,z)=(1,4,2)$.`,
      answer: "40",
      solution: String.raw`$1\cdot4+16\cdot2+4\cdot1=40$. The two triples have the same sum, sum of products and product, but different cyclic orders.`
    },
    "c-real": {
      kind: "checkpoint",
      q: String.raw`Is there a triple of real numbers with $x+y+z=3$, $xy+yz+zx=3$ and $xyz=3$?`,
      choices: [String.raw`Yes, because all three symmetric values are positive.`, String.raw`No: $t^3-3t^2+3t-3=(t-1)^3-2$ has only one real root.`, String.raw`Yes: $x=y=z=1$.`, String.raw`No, because a symmetric system never has real solutions.`],
      answer: "B",
      solution: String.raw`By {{ref:triples}} the triple would consist of the roots of $(t-1)^3-2$, which are $1+\sqrt[3]2$ and two nonreal numbers. Choice (A) is the tempting one: positive symmetric values say that three real numbers would all be positive, not that three real numbers exist. The triple $(1,1,1)$ has product $1$, not $3$.`
    },
    "e-scaled": {
      kind: "example",
      slug: "1976-ahsme-30",
      answer: "E",
      solution: String.raw`__The hidden symmetric values.__ The coefficients $1,2,4$ in the first equation suggest the unknowns $u=x$, $v=2y$, $w=4z$. Then
$$\begin{gathered}u+v+w=12,\qquad uvw=8xyz=48,\\ uv+vw+wu=2(xy+4yz+2xz)=44.\end{gathered}$$

__Reconstruction.__ By {{ref:triples}}, $u$, $v$, $w$ are the roots of $t^3-12t^2+44t-48=(t-2)(t-4)(t-6)$, in some order. The roots are distinct, so there are $6$ orderings, and each gives one triple $(x,y,z)=\left(u,\frac v2,\frac w4\right)$. The answer is $6$, choice $\boxed{\text{(E)}}$.

Without the scaling, the system is not symmetric in $x$, $y$, $z$, and elimination would lead to a cubic in one variable with a careful count of the others.`
    },
    "e-aime83": {
      kind: "example",
      slug: "1983-aime-5",
      answer: "4",
      solution: String.raw`__Sum and product.__ Let $s=x+y$ and $p=xy$. Then $x^2+y^2=s^2-2p=7$ gives $p=\frac{s^2-7}2$, and
$$x^3+y^3=s^3-3ps=\frac{-s^3+21s}2=10,$$
so $s^3-21s+20=(s-1)(s-4)(s+5)=0$.

__Every root is attained.__ For each root $s$, the numbers $x$ and $y$ are the roots of $t^2-st+p$, which always exist as complex numbers. So $x+y$ can be $1$, $4$ or $-5$, and the largest real value is $\boxed4$.

__Realness.__ At $s=4$, $p=\frac92$ and $s^2-4p=-2<0$, so $x$ and $y$ are the nonreal pair $2\pm\frac i{\sqrt2}$. If the problem had asked for real $x$ and $y$, {{ref:triples}} would require $s^2\ge4p=2s^2-14$, that is $s^2\le14$, and only $s=1$ would survive.`
    },
    "e-aime21": {
      kind: "example",
      slug: "2021-aime-ii-7",
      answer: "145",
      solution: String.raw`__Using $a+b$.__ Only $a$ and $b$ are treated symmetrically, so write everything with $a+b=-3$ and $ab$. The second equation is $ab+c(a+b)=-4$, so $ab=3c-4$. The third is $ab(c+d)+cd(a+b)=(3c-4)(c+d)-3cd=14$, that is $3c^2-4c-4d=14$, so $d=\frac{3c^2-4c-14}4$. The fourth is $ab\cdot cd=(3c-4)c\,d=30$.

__A hidden variable.__ Substituting $d$, $\left(3c^2-4c\right)\left(3c^2-4c-14\right)=120$. With $w=3c^2-4c$, $w^2-14w-120=(w-20)(w+6)=0$. The value $w=-6$ gives no real $c$. The value $w=20$ gives $c=\frac{10}3$ or $c=-2$, and in both cases $d=\frac{20-14}4=\frac32$.

__Realness decides.__ For $c=\frac{10}3$, $ab=6$ while $a+b=-3$; since $9<24$, $a$ and $b$ are not real, and this candidate is rejected. For $c=-2$, $ab=-10$, so $\{a,b\}=\{2,-5\}$. Then $a^2+b^2+c^2+d^2=4+25+4+\frac94=\frac{141}4$, and $m+n=\boxed{145}$.`
    },
    "p-aime08": {
      kind: "practice",
      slug: "2008-aime-ii-7",
      answer: "753",
      solution: String.raw`The cubic has no $x^2$ term, so $r+s+t=0$ and $r+s=-t$, and similarly. The sum is $-\left(r^3+s^3+t^3\right)$. When $e_1=0$, $r^3+s^3+t^3=3rst$, and $rst=-\frac{2008}8=-251$. So the sum is $3\cdot251=\boxed{753}$.`
    },
    "p-hmmt04": {
      kind: "practice",
      slug: "2004-hmmt-february-algebra-6",
      answer: "1+sqrt(2), 1-sqrt(2)", prompt: "Enter all values, separated by commas.",
      solution: String.raw`Let $y=2-x$, so $s=x+y=2$ and $p=xy$. Then $x^4+y^4=\left(s^2-2p\right)^2-2p^2=2p^2-16p+16=34$, so $p^2-8p-9=0$ and $p=9$ or $p=-1$. Real $x$ and $y$ need $s^2\ge4p$, that is $p\le1$, so $p=-1$, and $x$ is a root of $t^2-2t-1$: $x=\boxed{1\pm\sqrt2}$. The value $p=9$ gives the nonreal roots $1\pm2\sqrt2\,i$.`
    },
    "p-cmimc21": {
      kind: "practice",
      slug: "2021-cmimc-algebra-and-number-theory-division-1-3",
      answer: "1160",
      solution: String.raw`Let $s=a+b$ and $p=ab$. The first equation is $p+s+1=2$, so $p=1-s$. The second is $(a^2+1)(b^2+1)=p^2+(s^2-2p)+1=32$; substituting $p$ gives $2s^2=32$, so $s=\pm4$.
- $s=4$, $p=-3$: $a^2+b^2=22$, $a^4+b^4=22^2-2\cdot9=466$, and $(a^4+1)(b^4+1)=81+466+1=548$.
- $s=-4$, $p=5$: $a^2+b^2=6$, $a^4+b^4=36-50=-14$, and the value is $625-14+1=612$.

Complex numbers are allowed, so both cases occur. The sum is $548+612=\boxed{1{,}160}$.`
    },
    "p-smt21": {
      kind: "practice",
      slug: "2021-smt-algebra-4",
      answer: "7",
      solution: String.raw`With $s=x+y$ and $p=xy$, the first equation gives $p=\frac{s^2-31}2$. The second is $s^3-3ps=154$, so $s^3-\frac32s\left(s^2-31\right)=154$, that is
$$\begin{aligned}0&=s^3-93s+308\\&=(s-7)\left(s^2+7s-44\right)\\&=(s-7)(s-4)(s+11).\end{aligned}$$
Each value of $s$ gives a pair of complex numbers $x$, $y$ (the roots of $t^2-st+p$), and the question allows complex $x$ and $y$, so all three values occur. The largest is $\boxed7$. By the realness test of {{ref:triples}}, the pairs with $s=7$ ($p=9$) and $s=4$ ($p=-\frac{15}2$) are real and the pair with $s=-11$ ($p=45$) is not, so the answer would be the same for real $x$ and $y$.`
    },
    "p-count": {
      kind: "practice",
      title: "Which products are possible",
      answer: "5",
      hints: [String.raw`Fix the largest of the three numbers. What does {{ref:triples}} require of the other two?`],
      problem: String.raw`For how many integers $k$ are there real numbers $x$, $y$, $z$ with $x+y+z=6$, $xy+yz+zx=9$ and $xyz=k$?`,
      solution: String.raw`__Reduce to two numbers.__ Fix $x$. Then $y+z=6-x$ and $yz=9-x(6-x)=(x-3)^2$. By {{ref:triples}}, real $y$ and $z$ exist exactly when $(6-x)^2\ge4(x-3)^2$, that is $(12-3x)\,x\ge0$, or $0\le x\le4$. So the possible values of $k=x\,yz$ are the values of $g(x)=x(x-3)^2$ for $0\le x\le4$.

__The range of $g$.__ $g\ge0$ there, with $g(0)=g(3)=0$. On $[0,3]$, AM–GM gives $g(x)=\frac12\cdot2x\,(3-x)(3-x)\le\frac12\left(\frac{2x+(3-x)+(3-x)}3\right)^3=4$, with equality at $x=1$; on $[3,4]$, $g(x)\le4\cdot1=4$. As $x$ runs from $0$ to $1$, $g$ takes every value from $0$ to $4$. So the possible $k$ are exactly $0\le k\le4$, and the integers are $0,1,2,3,4$: there are $\boxed5$.`
    },
    "e-cyc": {
      kind: "example",
      title: "Both cyclic sums without the roots",
      answer: "40",
      problem: String.raw`Numbers $x$, $y$, $z$ have $e_1=7$, $e_2=14$, $e_3=8$. Without finding them, find the two possible values of $x^2y+y^2z+z^2x$, and give the larger.`,
      solution: String.raw`By {{ref:cyclic}}, $A+B=7\cdot14-3\cdot8=74$ and
$$AB=14^3+7^3\cdot8-6\cdot7\cdot14\cdot8+9\cdot8^2=1{,}360.$$
So $A$ and $B$ are the roots of $T^2-74T+1{,}360=(T-34)(T-40)$. The cyclic sum is $34$ or $40$ depending on the cyclic order, and the larger is $\boxed{40}$. For the order $(1,2,4)$, part 3 gives $A-B=-(1-2)(2-4)(4-1)=-6$, so $A=34$, as the opening found. As a check, $(A-B)^2=74^2-4\cdot1{,}360=36$.`
    },
    "c-equal": {
      kind: "checkpoint",
      q: String.raw`When is $x^2y+y^2z+z^2x=xy^2+yz^2+zx^2$?`,
      choices: [String.raw`Never.`, String.raw`Exactly when $x+y+z=0$.`, String.raw`Exactly when two of $x$, $y$, $z$ are equal.`, String.raw`Exactly when $xyz=0$.`],
      answer: "C",
      solution: String.raw`By part 3 of {{ref:cyclic}}, $A-B=-(x-y)(y-z)(z-x)$, which is $0$ exactly when two letters are equal. Choice (B) is tempting because $e_1=0$ simplifies $A+B$, but it does not make the two sums equal: $(1,2,-3)$ gives $-1$ and $19$.`
    },
    "e-hmmt06": {
      kind: "example",
      slug: "2006-hmmt-february-algebra-2",
      solution: String.raw`__Subtract.__ The equations $x^2+y=12$ and $y^2+x=12$ differ by swapping the letters. Subtracting, $x^2-y^2-(x-y)=(x-y)(x+y-1)=0$. So every solution has $x=y$ or $x+y=1$, and both branches must be solved.

__The exceptional line.__ On $x=y$: $x^2+x-12=0$, so $(3,3)$ and $(-4,-4)$.

__The other branch.__ On $y=1-x$: $x^2+1-x=12$, so $x^2-x-11=0$ and $x=\frac{1\pm3\sqrt5}2$, with $y=1-x=\frac{1\mp3\sqrt5}2$.

There are four solutions. Dividing the difference by $x-y$ would keep only the second branch and lose the two symmetric solutions.`
    },
    "e-aime23": {
      kind: "example",
      slug: "2023-aime-ii-4",
      answer: "273",
      solution: String.raw`__Subtract in pairs.__ The first two equations give $xy-yz+4z-4x=(x-z)(y-4)=0$. Cyclically, $(y-x)(z-4)=0$ and $(z-y)(x-4)=0$.

__The branches.__
- If $y=4$: the first equation gives $x+z=15$ and the third $xz=44$, so $\{x,z\}=\{4,11\}$. The values of $x$ are $4$ and $11$.
- If $y\ne4$, then $x=z$, and $(y-x)(x-4)=0$. If $x=4$ then $z=4$ and $4y+16=60$, so $y=11$: this gives $x=4$ again. If $y=x$, all three are equal and $x^2+4x=60$, so $x=6$ or $x=-10$.

__The answer.__ $S=\{4,11,6,-10\}$, and the sum of the squares is $16+121+36+100=\boxed{273}$.`
    },
    "p-own-cyc": {
      kind: "practice",
      title: "The larger cyclic sum",
      answer: "25",
      problem: String.raw`Real numbers $x$, $y$, $z$ satisfy $x+y+z=6$, $xy+yz+zx=11$ and $xyz=6$. What is the largest possible value of $x^2y+y^2z+z^2x$?`,
      solution: String.raw`By {{ref:cyclic}}, $A+B=66-18=48$ and $AB=11^3+6^3\cdot6-6\cdot6\cdot11\cdot6+9\cdot36=575$. So $A$ and $B$ are the roots of $T^2-48T+575=(T-23)(T-25)$, and the largest value is $\boxed{25}$, attained for instance at $(1,3,2)$.`
    },
    "p-lehigh13": {
      kind: "practice",
      slug: "2013-lehigh-math-contest-37",
      answer: "-3",
      solution: String.raw`Call the common value $k$. Then each of $a$, $b$, $c$ satisfies $1+t^3=kt$, so the three distinct numbers are the three roots of $t^3-kt+1$. Their elementary symmetric values are $e_1=0$, $e_2=-k$, $e_3=-1$, and $a^3+b^3+c^3=e_1^3-3e_1e_2+3e_3=\boxed{-3}$.`
    },
    "p-hmmt26": {
      kind: "practice",
      slug: "2026-hmmt-february-algebra-and-number-theory-4",
      answer: "7/2",
      solution: String.raw`Subtracting the second equation from the first, $ab-ac+b^2-c^2=3(b-c)$, that is $(b-c)(a+b+c)=3(b-c)$, so $a+b+c=3$ since $b\ne c$. Subtracting the third from the first, $(a-c)(a+b+c)=3(a+b)-5(b+c)-1$, so $3a-3c=3a-2b-5c-1$, which gives $b+c=-\frac12$. Hence $a=3+\frac12=\boxed{\frac72}$.`
    },
    "p-aime00": {
      kind: "practice",
      slug: "2000-aime-i-7",
      answer: "5",
      hints: [String.raw`Which expression in $x$, $y$, $z$ can be computed in two ways from the three sums?`],
      solution: String.raw`Let $T=z+\frac1y$. Expanding the product of the three sums,
$$\begin{aligned}&\left(x+\tfrac1z\right)\left(y+\tfrac1x\right)\left(z+\tfrac1y\right)\\&\quad=xyz+\tfrac1{xyz}+x+y+z+\tfrac1x+\tfrac1y+\tfrac1z.\end{aligned}$$
With $xyz=1$ this is $2+5+29+T$, and it is also $5\cdot29\cdot T$. So $145T=36+T$, $T=\frac14$, and $m+n=\boxed5$.`
    },
    "p-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-algebra-5",
      answer: "-cbrt(3)/2",
      hints: [String.raw`The common value is $\frac1{a+b+c}$. Which combination of the three equations brings in $a+b+c$?`],
      solution: String.raw`Let $k=\frac1{a+b+c}$ be the common value. Multiplying each equation by its own letter, $abc+1=ak$, $abc+2=bk$, $abc+7=ck$. Adding, $3abc+10=k(a+b+c)=1$, so $abc=-3$. Then $a=-\frac2k$, $b=-\frac1k$, $c=\frac4k$, whose sum is indeed $\frac1k$, and $abc=\frac8{k^3}=-3$. So $a+b+c=\frac1k=\sqrt[3]{-\frac38}=\boxed{-\frac{\sqrt[3]3}2}$.`
    },
    "e-exp": {
      kind: "example",
      title: "Two exponential unknowns",
      answer: "2",
      problem: String.raw`How many pairs of real numbers $(x,y)$ satisfy $2^x+2^y=6$ and $2^{x+y}=8$?`,
      solution: String.raw`Let $p=2^x$ and $q=2^y$. Then $p+q=6$ and $pq=8$. Since $6^2\ge4\cdot8$, {{ref:posimage}} gives the positive pair $\{p,q\}=\{2,4\}$, and each order gives one pair of exponents: $(x,y)=(1,2)$ or $(2,1)$. There are $\boxed2$ solutions.`
    },
    "c-k": {
      kind: "checkpoint",
      q: String.raw`What is the least $k$ for which $2^x+2^y=k$ and $2^{x+y}=8$ have a real solution?`,
      answer: "4sqrt(2)",
      solution: String.raw`By {{ref:posimage}} the condition is $k^2\ge32$ with $k>0$, so the least value is $k=4\sqrt2$, where $2^x=2^y=2\sqrt2$ and $x=y=\frac32$.`
    },
    "e-lehigh99": {
      kind: "example",
      slug: "1999-lehigh-math-contest-33",
      solution: String.raw`__Hidden homogeneity.__ Let $u=\sqrt[3]x$ and $v=\sqrt[3]y$, both positive. Then $x\sqrt[3]{xy^2}=u^3\cdot uv^2=u^4v^2$, so the equations are
$$u^4\left(u^2+v^2\right)=208,\qquad v^4\left(u^2+v^2\right)=1053.$$
Both sides have degree $6$ in $u$ and $v$.

__Direction, then scale.__ Dividing, $\left(\frac uv\right)^4=\frac{208}{1053}=\frac{16}{81}$, so $\frac uv=\frac23$. With $u=2w$ and $v=3w$, the first equation is $16w^4\cdot13w^2=208$, so $w^6=1$ and $w=1$. Hence $(x,y)=(8,27)$. As a check, $64+8\sqrt[3]{8\cdot729}=64+8\cdot18=208$.

The same steps as in Section A3.1.3: a quotient fixes the direction, and one equation then fixes the scale, with the sign settled by positivity.`
    },
    "c-rat": {
      kind: "checkpoint",
      q: String.raw`For $k=\frac{25}4$, how many real solutions does the system $\dfrac{x^2-y^2}{x-y}=5$, $xy=k$ have?`,
      answer: "0",
      solution: String.raw`Canceling gives $x+y=5$ and $xy=\frac{25}4$, so $x$ and $y$ are the double root $\frac52$. That point lies on the forbidden line $x=y$, where the first equation is undefined. There is no solution.`
    },
    "p-hmmt14n": {
      kind: "practice",
      slug: "2014-hmmt-november-general-8",
      answer: "-34",
      solution: String.raw`Add the three equations, moving every fraction to the left. The fractions with denominator $a+b$ are $\frac{a^2}{a+b}$ and $-\frac{b^2}{b+a}$, which add to $\frac{a^2-b^2}{a+b}=a-b$. Likewise the denominators $b+c$ and $c+a$ give $b-c$ and $c-a$. The total is $0$, so $0=20+14+x$ and $x=\boxed{-34}$. The condition $(a+b)(b+c)(c+a)\ne0$ is what allows the cancellation.`
    },
    "p-umd23": {
      kind: "practice",
      slug: "2023-umd-hsmc-part-i-12",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`From the first equation $b=\frac1{3-a}$. Then $\frac3c=\frac13-\frac1{3-a}=\frac{-a}{3(3-a)}$, so $c=-\frac{9(3-a)}a$. Therefore $c+\frac{27}a=\frac{-27+9a+27}a=9$, choice $\boxed{\text{(D)}}$, whatever $a$ is.`
    },
    "p-hmmt07": {
      kind: "practice",
      slug: "2007-hmmt-february-algebra-3",
      answer: "1/2",
      solution: String.raw`Let $k$ be the common value: $x+4=2k$, $y+9=k(z-3)$, $x+5=k(z-5)$. Subtracting the third from the second, $y+4-x=2k=x+4$, so $y=2x$ and $\frac xy=\boxed{\frac12}$.`
    },
    "p-cmimc16": {
      kind: "practice",
      slug: "2016-cmimc-algebra-2",
      answer: "72",
      solution: String.raw`Let $t=\log_2x$ ($x>0$, $x\ne1$). Then $\log_8x=\frac t3$, $\log_{64}x=\frac t6$, and $\log_x2^m=\frac mt$. The equation is $\frac32t=\frac{1+4+7}t$, so $t^2=8$ and $t=\pm2\sqrt2$. Then $t+\frac1t=\pm\left(2\sqrt2+\frac{\sqrt2}4\right)=\pm\frac{9\sqrt2}4$, and the positive value gives $abc=9\cdot2\cdot4=\boxed{72}$.`
    },
    "p-hmmt21": {
      kind: "practice",
      slug: "2021-hmmt-february-algebra-and-number-theory-2",
      answer: "43",
      solution: String.raw`Let $t=\log_ba$, so $\log_ab=\frac1t$. Taking $\log_b$ of both sides, the left is $\log_b\left(a^{-4}\right)\cdot t=-4t^2$ and the right is $\log_a\left(ba^{-3}\right)=\frac1t-3$. So $4t^3-3t+1=(t+1)(2t-1)^2=0$. The root $t=-1$ means $a=\frac1b<1$, impossible. So $t=\frac12$ and $b=a^2$. With $2\le a$ and $a^2\le2021$, $a=2,\dots,44$: there are $\boxed{43}$ pairs.`
    },
    "e-stress": {
      kind: "example",
      title: "Counting the points above a root",
      answer: "2",
      problem: String.raw`How many pairs of real numbers $(x,y)$ satisfy $y^2=x$ and $(x-1)y=x-1$? How many if the second equation is $(x-1)y=0$?`,
      solution: String.raw`__The eliminant.__ The first equation is $y^2+0\cdot y-x=0$, so $P=0$ and $Q=-x$. The second is already $Uy+V=0$ with $U=x-1$ and $V=-(x-1)$. By {{ref:resultant}},
$$\begin{aligned}R&=V^2-PUV+QU^2=(x-1)^2-x(x-1)^2\\&=(1-x)(x-1)^2,\end{aligned}$$
whose only root is $x=1$.

__The points above it.__ At $x=1$, $U=V=0$, so by part 3 both roots of $y^2=1$ are common: the pairs $(1,1)$ and $(1,-1)$. There are $\boxed2$ solutions. Dividing the second equation by $x-1$ first would leave $y=1$ and lose $(1,-1)$. {{ref:fig:stress}} shows the parabola and the line $x=1$.

__The variant.__ With $(x-1)y=0$, $V=0$ and $R=-x(x-1)^2$. At $x=0$, $U=-1\ne0$, so part 2 gives the single point $y=0$. At $x=1$, $U=V=0$ again gives $y=\pm1$. There are $3$ solutions.`
    },
    "c-u0": {
      kind: "checkpoint",
      q: String.raw`At a root $x$ of the eliminant where $U=V=0$, how many common roots $y$ are there?`,
      choices: [String.raw`Exactly one, $y=-\frac VU$.`, String.raw`One or two: every root of the quadratic is common.`, String.raw`None.`, String.raw`Infinitely many.`],
      answer: "B",
      solution: String.raw`When $U=V=0$ the reduced second equation holds for every $y$, so the common roots are the roots of $y^2+Py+Q$: two, or one if it has a double root. Choice (A) divides by $U=0$. Choice (D) forgets that $y$ must still satisfy the quadratic.`
    },
    "e-smt11": {
      kind: "example",
      slug: "2011-smt-algebra-2",
      solution: String.raw`__Reduce the second equation.__ The circle is the monic quadratic $y^2+0\cdot y+\left(x^2-1\right)=0$. In the second curve replace $y^2$ by $1-x^2$:
$$\begin{aligned}&2x^2+2xy+\left(1-x^2\right)-2x-2y\\&\quad=(x-1)^2+2(x-1)\,y.\end{aligned}$$
So $U=2(x-1)$ and $V=(x-1)^2$.

__The eliminant.__ With $P=0$ and $Q=x^2-1$,
$$\begin{aligned}R&=V^2+QU^2=(x-1)^2\left((x-1)^2+4\left(x^2-1\right)\right)\\&=(x-1)^3(5x+3).\end{aligned}$$

__The points.__ At $x=1$, $U=V=0$: the common roots are the roots of $y^2=0$, giving the known point $(1,0)$. At $x=-\frac35$, $U\ne0$ and $y=-\frac VU=\frac{1-x}2=\frac45$. The other point is $\left(-\frac35,\frac45\right)$, which is on the circle. {{ref:fig:smt11}} shows both curves.`
    },
    "p-own-res": {
      kind: "practice",
      title: "Two points above one value",
      answer: "3",
      problem: String.raw`How many pairs of real numbers $(x,y)$ satisfy $y^2-2y=x$ and $xy=x$?`,
      solution: String.raw`Here $P=-2$, $Q=-x$, and the second equation is $Uy+V=0$ with $U=x$, $V=-x$. Then $R=x^2-2x^2-x^3=-x^2(x+1)$. At $x=0$, $U=V=0$, so both roots of $y^2-2y=0$ count: $(0,0)$ and $(0,2)$. At $x=-1$, $y=-\frac VU=1$, and indeed $1-2=-1$: the point $(-1,1)$. There are $\boxed3$ solutions.`
    },
    "p-ahsme85": {
      kind: "practice",
      slug: "1985-ahsme-19",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`__Project onto $y$.__ On the parabola $x^2=\frac yA$ with $y\ge0$. Substituting into the second equation, $y^2-\left(4+\frac1A\right)y+3=0$. Its discriminant exceeds $16-12>0$, and its roots have product $3$ and a positive sum, so both are positive.

__Lift.__ Each positive $y$ gives two values $x=\pm\sqrt{y/A}$, so there are exactly $4$ intersection points for every $A>0$: choice $\boxed{\text{(A)}}$. {{ref:fig:ahsme85}} shows the case $A=\frac12$.

{{fig:ahsme85}}`
    },
    "p-ahsme83": {
      kind: "practice",
      slug: "1983-ahsme-22",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`The graphs meet where $x^2+2bx+1=2ax+2ab$, that is $x^2+2(b-a)x+1-2ab=0$. They do not meet exactly when this has no real root: $(b-a)^2-(1-2ab)<0$, which simplifies to $a^2+b^2<1$. So $S$ is the open unit disk in {{ref:fig:ahsme83}}, with area $\pi$: choice $\boxed{\text{(B)}}$.

{{fig:ahsme83}}`
    },
    "e-hmmt21n": {
      kind: "example",
      slug: "2021-hmmt-november-general-10",
      answer: "5272",
      solution: String.raw`__The target as a variable.__ Let $p=xyz$. If $p=0$ one letter is $0$, and each case contradicts an equation ($x=0$ gives $0=1$; $y=0$ forces $z=2$ and then $0=2$; $z=0$ forces $y=2$ and $x=\frac13$, and then $0=4$). So $x$, $y$, $z$, $p$ are nonzero, and the equations read
$$\begin{gathered}x(1+y)=1-p,\qquad y(1+z)=2-p,\\ z(1+x)=4-p.\end{gathered}$$

__Each letter in terms of $p$.__ From the second equation, $y=2-p-yz=2-p-\frac px$. From the first, $y=\frac{1-p}x-1$. Equating, $3-p=\frac1x$, so $x=\frac1{3-p}$. In the same way $y=\frac2{5-p}$ and $z=\frac4{2-p}$.

__The eliminant in $p$.__ Then $p=xyz=\frac8{(3-p)(5-p)(2-p)}$, that is
$$p^4-10p^3+31p^2-30p+8=0.$$
With $w=p^2-5p$ the left side is $w^2+6w+8=(w+2)(w+4)$, so $p^2-5p+4=0$ or $p^2-5p+2=0$: $p\in\left\{1,4,\frac{5\pm\sqrt{17}}2\right\}$.

__The largest candidate.__ These steps only show which $p$ are possible, so the largest one must be tested. (The candidate $p=1$ fails: it gives $x=y=\frac12$ and $z=4$, and $x+xy+xyz=\frac74$.) Let $p=\frac{5+\sqrt{17}}2$, so $p^2=5p-2$. Then $y=\frac{2p}{5p-p^2}=p$, and $(2-p)(3-p)=p^2-5p+6=4$ gives $z=\frac4{2-p}=3-p=\frac1x$. So
$$\begin{aligned}x+xy+xyz&=\frac{1+p}{3-p}+p=\frac{1+4p-p^2}{3-p}\\&=\frac{3-p}{3-p}=1,\\y+yz+xyz&=p+p(3-p)+p=5p-p^2=2,\\z+xz+xyz&=(3-p)+1+p=4.\end{aligned}$$
It works, and the answer is $1000\cdot5+100\cdot1+10\cdot17+2=\boxed{5272}$.`
    },
    "e-ident": {
      kind: "example",
      title: "An eliminant that vanishes identically",
      problem: String.raw`For which real numbers $a$ does the system $(y-1)(y-x)=0$, $y-1+a(x-1)=0$ have infinitely many solutions? For the other values of $a$, how many solutions are there, and how many if the first equation is replaced by $\frac{(y-1)(y-x)}{x-1}=0$?`,
      solution: String.raw`__The eliminant.__ The second equation gives $y=1-a(x-1)$. Substituting into the first,
$$\begin{aligned}(y-1)(y-x)&=-a(x-1)\cdot(1-x)(1+a)\\&=a(1+a)(x-1)^2.\end{aligned}$$

__Generic $a$.__ If $a\ne0$ and $a\ne-1$, the eliminant vanishes only at $x=1$, where $y=1$: one solution, $(1,1)$.

__The identical cases.__ If $a=0$, the second equation is $y=1$, which is one of the two lines that make up the first equation; if $a=-1$, it is $y=x$, the other line. In both cases the eliminant is $0$ for every $x$, and every point of the shared line is a solution.

__A removed point.__ With the denominator $x-1$, the point $(1,1)$ is forbidden. Then for generic $a$ there is no solution at all, and for $a=0$ or $a=-1$ the solutions are the shared line without $(1,1)$. The same eliminant gives different answers once the excluded set is rechecked.`
    },
    "p-ahsme83b": {
      kind: "practice",
      slug: "1983-ahsme-13",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`The target is a sum of squares, and each square is a ratio of the given products: $x^2=\frac{(xy)(xz)}{yz}=\frac{ab}c$, and likewise $y^2=\frac{ac}b$, $z^2=\frac{bc}a$. Adding, $x^2+y^2+z^2=\frac{(ab)^2+(ac)^2+(bc)^2}{abc}$, choice $\boxed{\text{(E)}}$. No square root is needed.`
    },
    "p-own-target": {
      kind: "practice",
      title: "The largest sum",
      answer: "2",
      problem: String.raw`Real numbers $x$ and $y$ satisfy $x^2+xy+y^2=3$. What is the largest possible value of $x+y$?`,
      solution: String.raw`Let $s=x+y$ and $p=xy$. The equation is $s^2-p=3$, so $p=s^2-3$. Real $x$ and $y$ exist exactly when $s^2\ge4p=4s^2-12$, that is $s^2\le4$. The largest value is $\boxed2$, attained at $x=y=1$.`
    },
    "p-aime18": {
      kind: "practice",
      slug: "2018-aime-ii-5",
      answer: "74",
      solution: String.raw`__One square first.__ $x^2=\frac{(xy)(zx)}{yz}=\frac{(-80-320i)(-96+24i)}{60}=256+480i=(20+12i)^2$. So $x=\pm(20+12i)$; take the plus sign (the minus sign negates everything).

__The other two.__ $y=\frac{xy}x=\frac{-80-320i}{20+12i}=-10-10i$ and $z=\frac{zx}x=\frac{-96+24i}{20+12i}=-3+3i$. Then $x+y+z=7+5i$, and $a^2+b^2=49+25=\boxed{74}$.`
    },
    "p-bmt20": {
      kind: "practice",
      slug: "2020-bmt-algebra-7",
      answer: "77",
      solution: String.raw`Let $u=a-\frac1b$, $v=b-\frac1c$, $w=c-\frac1a$. Then $u+v+w=(a+b+c)-\left(\frac1a+\frac1b+\frac1c\right)=0$, so $u^3+v^3+w^3=3uvw$. Expanding the product,
$$\begin{aligned}uvw&=abc-(a+b+c)+\left(\tfrac1a+\tfrac1b+\tfrac1c\right)-\tfrac1{abc}\\&=5-\tfrac15=\tfrac{24}5.\end{aligned}$$
So the value is $\frac{72}5$, and $m+n=\boxed{77}$.`
    },
    "r-amc15": {
      kind: "practice",
      slug: "2015-amc-10a-16",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Subtracting, $y-x=(x-2)^2-(y-2)^2=(x-y)(x+y-4)$. Since $x\ne y$, $x+y-4=-1$ and $x+y=3$. Adding, $x+y+8=x^2+y^2-4(x+y)+8$, so $x^2+y^2=5(x+y)=15$: choice $\boxed{\text{(B)}}$.`
    },
    "r-amc13": {
      kind: "practice",
      slug: "2013-amc-12a-8",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The equation says $x-y=\frac2y-\frac2x=\frac{2(x-y)}{xy}$. Since $x\ne y$, $xy=2$: choice $\boxed{\text{(D)}}$.`
    },
    "r-ahsme87": {
      kind: "practice",
      slug: "1987-ahsme-15",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The second equation is $xy(x+y)+(x+y)=7(x+y)=63$, so $x+y=9$. Then $x^2+y^2=81-12=69$, choice $\boxed{\text{(D)}}$. The numbers are real, since $81\ge24$.`
    },
    "r-smt19": {
      kind: "practice",
      slug: "2019-smt-algebra-3",
      answer: "-21",
      solution: String.raw`With $s=2$ and $p=xy$, $x^4+y^4=\left(4-2p\right)^2-2p^2=2p^2-16p+16=1234$, so $p^2-8p-609=0$ and $p=29$ or $p=-21$. Real $x$ and $y$ need $4\ge4p$, so $xy=\boxed{-21}$.`
    },
    "r-hmmt10": {
      kind: "practice",
      slug: "2010-hmmt-february-algebra-1",
      answer: "(3+sqrt(17))/2",
      solution: String.raw`Let $u=y^2>0$. Then $x=u+3$ and $(u+3)^2+u^2=13$, so $u^2+3u-2=0$ and $u=\frac{-3+\sqrt{17}}2$, the positive root. Hence $x=\boxed{\frac{3+\sqrt{17}}2}$.`
    },
    "r-cmimc21b": {
      kind: "practice",
      slug: "2021-cmimc-algebra-and-number-theory-division-2-2",
      answer: "1",
      solution: String.raw`The number $b^2$ is positive and satisfies $t+t^2=1$, the same equation as $a$. That equation has one positive root, since its roots have product $-1$, so $b^2=a$. Then $a^2+b^2=a^2+a=\boxed1$.`
    },
    "r-lehigh06": {
      kind: "practice",
      slug: "2006-lehigh-math-contest-24",
      answer: "57",
      solution: String.raw`Here $e_1=0$, $e_2=-17$, $e_3=19$, and $a^3+b^3+c^3=e_1^3-3e_1e_2+3e_3=\boxed{57}$. Equivalently, each root satisfies $t^3=17t+19$, and adding gives $17\cdot0+57$.`
    },
    "r-hmmt05": {
      kind: "practice",
      slug: "2005-hmmt-february-algebra-3",
      answer: "-1/2",
      solution: String.raw`With $e_1=0$, $x^2+y^2+z^2=e_1^2-2e_2=-2e_2$, which is positive since the numbers are distinct. So the ratio is $\frac{e_2}{-2e_2}=-\frac12$ for every such triple, and the maximum is $\boxed{-\frac12}$.`
    },
    "r-amc12": {
      kind: "practice",
      slug: "2012-amc-10a-24",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`Adding the two equations, $2a^2+2b^2+2c^2-2ab-2ac-2bc=14$, that is $(a-b)^2+(b-c)^2+(c-a)^2=14$. With $d_1=a-b\ge0$ and $d_2=b-c\ge0$, $d_1^2+d_2^2+(d_1+d_2)^2=14$ forces $\{d_1,d_2\}=\{1,2\}$. If $d_1=2$, $d_2=1$, the first equation becomes $8a-13=2011$, so $a=253$; if $d_1=1$, $d_2=2$, it becomes $7a-10=2011$, which has no integer solution. So $a=253$, choice $\boxed{\text{(E)}}$.`
    },
    "r-own-cyc": {
      kind: "practice",
      title: "Cyclic sums with zero sum",
      answer: "-1",
      problem: String.raw`Real numbers $x$, $y$, $z$ satisfy $x+y+z=0$, $xy+yz+zx=-7$ and $xyz=-6$. What is the smallest possible value of $x^2y+y^2z+z^2x$?`,
      solution: String.raw`By {{ref:cyclic}}, $A+B=0-3(-6)=18$ and $AB=(-7)^3+0-0+9\cdot36=-19$. So $A$ and $B$ are the roots of $T^2-18T-19=(T-19)(T+1)$, and the smallest value is $\boxed{-1}$, attained at $(1,2,-3)$.`
    },
    "r-bmt25": {
      kind: "practice",
      slug: "2025-bmt-algebra-5",
      answer: "3cbrt(2)/2",
      solution: String.raw`__Three cubes.__ The equations say $(a+b)^3=2$, $(b+c)^3=16$, $(c+a)^3=54$, and $a+b+c$ is half the sum of the three bases. With $\omega=e^{2\pi i/3}$, the bases are $\sqrt[3]2\,\omega^i$, $2\sqrt[3]2\,\omega^j$, $3\sqrt[3]2\,\omega^k$, and every choice gives a solution $(a,b,c)$ of the linear system.

__Real sums.__ The imaginary part of $\omega^i+2\omega^j+3\omega^k$ is a multiple of $s_i+2s_j+3s_k$, where $s=0$ for $\omega^0$, $1$ for $\omega$ and $-1$ for $\omega^2$. It vanishes only for $(0,0,0)$ and $\pm(1,1,-1)$. These give the sums $6\sqrt[3]2$ and $-3\sqrt[3]2$, so $a+b+c$ is $3\sqrt[3]2$ or $-\frac32\sqrt[3]2$. The sum of the distinct real values is $\boxed{\frac32\sqrt[3]2}$.`
    },
    "r-smt18": {
      kind: "practice",
      slug: "2018-smt-algebra-9",
      answer: "18, 21, 25", prompt: "Enter all values, separated by commas.",
      solution: String.raw`__The system is a product.__ The five equations say that
$$\begin{aligned}&\left(x^3+ax^2+bx+c\right)\left(x^2+dx+e\right)\\&\quad=x^5+12x^4+57x^3+134x^2+156x+72,\end{aligned}$$
since the left side has coefficients $a+d$, $b+ad+e$, $c+bd+ae$, $cd+be$, $ce$.

__Factor.__ The right side vanishes at $x=-2$ and $x=-3$, and it equals $(x+2)^3(x+3)^2$. The monic integer quadratic factors are $(x+2)^2$, $(x+2)(x+3)$ and $(x+3)^2$, with cubic cofactors $(x+2)(x+3)^2$, $(x+2)^2(x+3)$ and $(x+2)^3$. Reading off $b$ and $d$: $21+4=25$, $16+5=21$, $12+6=18$. The values of $b+d$ are $\boxed{18,21,25}$.`
    },
    "h-hmmt25n": {
      kind: "practice",
      slug: "2025-hmmt-november-general-9",
      answer: "1/91",
      hints: [String.raw`Can the first equation be written so that $b$ and $c$ appear only in expressions that treat all three letters alike?`],
      solution: String.raw`__One cubic for all three.__ Let $S=a+b+c$ and $P=abc$. The first left side is $100a^2+10a(b+c)+bc=90a^2+10aS+\frac Pa$. Multiplying the equation by $a$,
$$90a^3+(10S-1)a^2+P-1=0.$$
The other two equations give the same cubic in $b$ and in $c$. Since $a$, $b$, $c$ are distinct, they are its three roots.

__Vieta.__ The sum of the roots is $S=-\frac{10S-1}{90}$, so $S=\frac1{100}$. The coefficient of $t$ is $0$, so $ab+bc+ca=0$. The product is $P=-\frac{P-1}{90}$, so $P=\boxed{\frac1{91}}$.`
    },
    "h-umd24": {
      kind: "practice",
      slug: "2024-umd-hsmc-part-i-23",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      hints: [String.raw`Which condition must $x$ and $y$ satisfy by themselves, whatever $z$ is?`],
      solution: String.raw`__Subtract.__ Subtracting the first equation from the second, $(y-x)(x+y-1)=n-m=:d\ge0$, and $z$ is then determined by either equation. If $d=0$ there are infinitely many triples, so $d\ge1$.

__Factor pairs.__ Write $A=y-x$ and $B=x+y-1$. Then $A+B=2y-1$ is odd, so $A$ and $B$ have opposite parity, and each ordered factorization $AB=d$ with opposite parities gives one integer triple. If $d=2^ko$ with $o$ odd, the even factor must carry all of $2^k$ (so $k\ge1$), and there are $\tau(o)$ choices for the odd factor, $2$ for which of $A$, $B$ is odd, and $2$ for the signs: $4\tau(o)$ triples.

__Exactly four.__ So $\tau(o)=1$: $d$ is $2,4,8,16$ or $32$. The pairs with $0<m<n\le50$ and $n-m=d$ number $50-d$, for a total of $48+46+42+34+18=188$, choice $\boxed{\text{(D)}}$.`
    },
    "h-cmimc17": {
      kind: "practice",
      slug: "2017-cmimc-algebra-7",
      answer: "13",
      hints: [String.raw`If $a+b+c$ were known, what would each equation say about the next one?`],
      solution: String.raw`__The sum.__ Let $S=a+b+c$. Since $a^2=a\left(S-(b+c)\right)$, $\frac{a^2}{b+c}=S\cdot\frac a{b+c}-a$. Summing, $32=9S-S$, so $S=4$. In the same way $\frac{a^3}{b+c}=S\frac{a^2}{b+c}-a^2$, so $122=4\cdot32-\left(a^2+b^2+c^2\right)$, giving $a^2+b^2+c^2=6$ and $e_2=\frac{16-6}2=5$.

__The product.__ Now $\frac a{4-a}=\frac4{4-a}-1$, so the first equation says $\sum\frac1{4-a}=3$. Over a common denominator,
$$\begin{aligned}\sum\frac1{4-a}&=\frac{\sum(4-b)(4-c)}{(4-a)(4-b)(4-c)}\\&=\frac{48-8S+e_2}{64-16S+4e_2-e_3}=\frac{21}{20-e_3}.\end{aligned}$$
So $20-e_3=7$ and $abc=\boxed{13}$.`
    },
    "h-smt23": {
      kind: "practice",
      slug: "2023-smt-algebra-9",
      answer: "5",
      hints: [String.raw`What does the second equation say once the denominators are cleared?`],
      solution: String.raw`__The sum is zero.__ Clearing denominators, the second equation is $x^3+y^3+z^3=3xyz$, that is $(x+y+z)\left(x^2+y^2+z^2-xy-yz-zx\right)=0$. The second factor is half the left side of the first equation, so it equals $12yz\ne0$. Hence $x+y+z=0$.

__The ratio.__ Then $x^2+y^2+z^2=-2e_2$, so the first equation says $2\left(-2e_2-e_2\right)=24yz$, that is $e_2=-4yz$. But $e_2=x(y+z)+yz=-x^2+yz$. So $-x^2+yz=-4yz$, $x^2=5yz$, and $\frac{x^2}{yz}=\boxed5$.`
    },
    "h-smt12": {
      kind: "practice",
      slug: "2012-smt-algebra-8",
      answer: "2, cbrt(1/2)", prompt: "Enter all values, separated by commas.",
      hints: [String.raw`Which symmetric quantities do the three equations determine?`],
      solution: String.raw`__Two equations in $e_1$, $e_2$.__ Here $A=-1$, $B=5$, $e_3=-2$. By {{ref:cyclic}}, $A+B=4=e_1e_2+6$, so $e_1e_2=-2$, and
$$\begin{aligned}AB=-5&=e_2^3-2e_1^3-6e_1e_2e_3+36\\&=e_2^3-2e_1^3+12.\end{aligned}$$
With $e_2=-\frac2{e_1}$ and $w=e_1^3$: $-\frac8w-2w=-17$, so $2w^2-17w+8=0$ and $w=8$ or $w=\frac12$.

__Both lift.__ For either value the numbers are the roots of $t^3-e_1t^2+e_2t+2$, and $(x-y)^2(y-z)^2(z-x)^2=(A-B)^2=36>0$. A real cubic with a pair of nonreal roots $u\pm iv$ would make this product negative, since one factor is $(2iv)^2=-4v^2$, so all three roots are real and distinct. Swapping two of them exchanges $A$ and $B$, so one order has $A=-1$. The values of $x+y+z$ are $\boxed{2,\sqrt[3]{1/2}}$.`
    },
    "h-aime15": {
      kind: "practice",
      slug: "2015-aime-ii-14",
      answer: "89",
      hints: [String.raw`Which two quantities are enough to write both equations and the target?`],
      solution: String.raw`__Symmetric form.__ With $s=x+y$ and $p=xy$, the equations are $p^4s=810$ and $p^3\left(x^3+y^3\right)=p^3\left(s^3-3ps\right)=945$. The target is $2\left(s^3-3ps\right)+p^3$.

__Direction first.__ Dividing, $\frac{ps}{s^3-3ps}=\frac67$, so $25ps=6s^3$ and $p=\frac{6s^2}{25}$ ($s\ne0$). Then $p^4s=\frac{6^4s^9}{25^4}=810$ gives $s^9=\frac{5^9}{2^3}$, so $s=\frac5{\sqrt[3]2}$ and $p=3\sqrt[3]2$. These are real with $s^2\ge4p$, so real $x$ and $y$ exist.

__The target.__ $s^3-3ps=\frac{125}2-45=\frac{35}2$ and $p^3=54$, so the value is $35+54=\boxed{89}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-amc13", "r-ahsme87", "r-amc15", "r-smt19", "r-hmmt10", "r-cmimc21b", "r-hmmt05", "r-own-cyc", "r-lehigh06", "r-amc12", "r-bmt25", "r-smt18"] },
  challenge: { title: "Challenge Problems", items: ["h-hmmt25n", "h-umd24", "h-cmimc17", "h-smt23", "h-aime15", "h-smt12"] },
  marks: { hard: ["h-aime15"] }
};
