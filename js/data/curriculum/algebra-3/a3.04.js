// A3.4 · Advanced Inequalities and Constrained Optimization — see curriculum/packets/A3.4.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.4"] = {
  title: "Advanced Inequalities and Constrained Optimization",
  opening: { body: String.raw`Three nonnegative numbers add to $6$ and their squares add to $14$. How large can their product be?

The triple $1,2,3$ gives $6$. AM–GM gives an upper bound of $8$. To attain it we would need $2,2,2$, whose squares add to $12$. Even a perfectly correct inequality can leave us with a poor estimate.

Try improving the product by moving the two smaller entries closer together. If the third entry stays fixed, we have prescribed the sum and the sum of squares of the other two.

{{item:c1}}

It follows that their product is fixed too. Those two entries can only exchange places. A successful change must move all three at once. In A3.2 we could recover the three entries once we knew the product. This time we shall turn that calculation around. Which products give a cubic with three nonnegative real roots?

Keep a second problem in mind. If the product is $r$, what is the largest possible $r(12-r)$ under exactly the same constraints? The two questions have surprisingly different equality cases.

### What you need

Equality in weighted means (A2.12.3), ordering (A2.12.4), multiplicity (A3.3.2) and real reconstruction (A3.2.1).` },
  sections: {
    "A3.4.1": { body: String.raw`__Builds on__ A2.12.5, A3.3.2.

For $x+y=10$, $x,y\ge0$, a guess of $25$ for the largest product leaves $25-x(10-x)=(x-5)^2$. Why a square? The gap is nonnegative on both sides of an interior zero. A3.3.2 forces even multiplicity unless the gap vanishes identically.

__Find the bound from the contact.__ Pretend we do not know the maximum $M$. At an interior maximum $a$, the quadratic $M-x(10-x)$ must have a double root. It is monic, so it must be $(x-a)^2$. Comparing coefficients forces $2a=10$ and $M=a^2=25$. Now read the identity in reverse. The square is nonnegative everywhere and vanishes at a permitted point. These checks turn the guess into a proof.

{{item:cap}}

{{item:e1}}

At $3$ the gap has a simple root because we use only one side of it. A candidate can also be missing altogether. For $0<x<3$ the same $21$ is the least upper bound, since $21-xy=(3-x)(7-x)$ can be made smaller than any positive number by choosing $3-x$ sufficiently small.

{{item:e2}}

A choice of method begins with the equality conditions. When two estimates are to be added, write down what would make each exact. If their requirements conflict, one estimate may have to be weakened at one point to get a better sum.

{{item:absolute}}

### Practice

{{item:p1}}

{{item:p2}}

{{item:support}}` },
    "A3.4.2": { body: String.raw`__Builds on__ A3.4.1, A2.12.3.

Which line touches $x^3$ at $a>0$ and stays below it for nonnegative $x$? Write the difference as $(x-a)^2(x+b)$. The missing square term forces $b=2a$, giving

$$x^3-3a^2x+2a^3=(x-a)^2(x+2a).$$

The bound works exactly for $x\ge-2a$. See {{ref:fig:support}}.

{{fig:support}}

__Where did the line come from?__ To make $x^3-(mx+k)$ vanish twice at $a$, divide $x^3$ by $(x-a)^2$. The quotient is $x+2a$ and the remainder is $3a^2x-2a^3$. No other line has the required double contact. Its value can now be added over several variables because it is linear in the measured quantity.

{{item:zero}}

{{item:e3}}

{{item:e4}}

__From a cube to any power.__ A2.12.3 compares an order with twice that order. Repeating the argument takes us from $2$ to $4$ to $8$, but it skips $3$. To compare orders $2$ and $3$ directly, notice that $x^3=(x^2)^{3/2}$. The natural variable for a supporting line is $x^2$. We can also place the contact at $1$ by changing units.

:::theorem means | Power means of positive orders | power mean
For nonnegative $x_i$ and positive weights summing to one let $M_p=(\sum w_i x_i^p)^{1/p}$. If $0<p<q$, then $M_p\le M_q$, with equality exactly for equal entries.
:::

__Proof.__ Put $r=q/p>1$. For rational $r$ weighted AM–GM on $t^r,1$ with weights $1/r,1-1/r$ gives $t^r\ge1+r(t-1)$ for $t\ge0$. For real $r$ take rational orders tending to $r$, using continuity of real powers for $t>0$ (at zero the bound is immediate). Strictness survives for $t\ne1$ by first choosing rational $1<s<r$. With $u=t^{r/s}$, the strict bound $u^s>1+s(u-1)$ and the weak bound $u\ge1+(r/s)(t-1)$ suffice.

Unless all entries vanish, set $t_i=(x_i/M_p)^p$. Their weighted average is one. Summing the supporting bounds gives $\sum w_it_i^r\ge1$, as required. $\square$

__Read the last step explicitly.__ The weighted sum of $1+r(t_i-1)$ is $1+r(1-1)=1$. The left side sums to $(M_q/M_p)^q$. Since each weight is positive, equality requires every $t_i=1$. Zero entries cause no difficulty unless all vanish, in which case both means are zero without division.

{{item:meansuse}}

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.4.3": { body: String.raw`__Builds on__ A2.12.4, A3.4.2.

An interchange proves rearrangement by comparing two orders of the same list. But $(5,2,2)$ and $(4,3,2)$ have different entries. Which earns the larger total against weights $w_1\ge w_2\ge w_3$? Subtracting gives $w_1-w_2$. The first list moved one unit to a position of at least equal weight.

{{item:prefix}}

__A running balance.__ Let $D_0=0$ and $D_j=\sum_{i=1}^j(a_i-b_i)$. Then $a_i-b_i=D_i-D_{i-1}$. For three terms the weighted sum of the differences becomes
$$w_1D_1+w_2(D_2-D_1)+w_3(D_3-D_2).$$
Each balance except the last appears twice. Collecting its two coefficients gives the general identity called __summation by parts__.

:::theorem parts | Comparing initial sums | summation by parts
$$\begin{aligned}\sum_{i=1}^n w_i(a_i-b_i)&=w_nD_n\\&+\sum_{i=1}^{n-1}(w_i-w_{i+1})D_i.\end{aligned}$$
For equal totals and nonincreasing weights, nonnegative initial balances imply that the first list earns at least as much. Equality requires and suffices that $D_i=0$ at every strict drop in weight.
:::

Indeed $D_n=0$ and each remaining term is nonnegative. Only the places with a positive coefficient matter for equality.

{{item:e5}}

{{item:e6}}

Is the initial-sum condition necessary if we want to win against __every__ decreasing list of weights? A single failed balance $D_k<0$ suggests a witness. Give the first $k$ places weight one and all remaining places zero. The difference is exactly $D_k$. If the weights must strictly decrease, add sufficiently small decreasing perturbations. The negative difference persists.

### Practice

{{item:p5}}

{{item:p6}}

{{item:median}}

{{item:order}}` },
    "A3.4.4": { body: String.raw`__Builds on__ A3.3.2, A3.4.1, A2.13.6, A2.20.1.

Return to the triple. Its cubic is $X^3-6X^2+11X-r$ with $r$ the product. Which $r$ give three real roots? First shift a general monic real cubic to remove its square term by subtracting the mean of its roots. Call the new polynomial $z^3+pz+q$.

:::theorem disc | Cubic discriminant | discriminant of a cubic
For roots $a,b,c$, the squared product of their differences is $\Delta=-4p^3-27q^2$. All three are real exactly when $\Delta\ge0$.
:::

__Proof.__ Write $a=u,b=v,c=-u-v$. Then $p=-u^2-uv-v^2$, $q=uv(u+v)$. Multiplying $(u-v)^2(2u+v)^2(u+2v)^2$ gives $4(u^2+uv+v^2)^3-27u^2v^2(u+v)^2$.

By A2.13.6 and conjugate pairing, a nonreal pair would leave one real root. The pair's squared difference is negative, and the two other squared differences multiply to a positive fourth power of a modulus. A repeated nonreal root would require its conjugate twice too, impossible in degree three. Real roots give a nonnegative square. $\square$

__Put the constant term back.__ With sum $s$ and pair sum $P$ fixed, write $X=z+s/3$ in $X^3-sX^2+PX-r$. The coefficient of $z^2$ vanishes. Collecting the others gives
$$p=P-s^2/3,\qquad q=sP/3-2s^3/27-r.$$
Thus $p$ is fixed, and $q$ moves by exactly the negative of the change in product. For $p>0$ no real triple works. Otherwise put $h=\sqrt{-p/3}$ and $m=sP/3-2s^3/27$. Then $\Delta\ge0$ becomes $27(m-r)^2\le108h^6$, or
$$m-2h^3\le r\le m+2h^3.$$

{{item:middle}}

To require nonnegative entries, first require $s,P\ge0$ and intersect this interval with $r\ge0$. For every surviving product the cubic is strictly negative at every negative input. Thus all three real roots are nonnegative, and expanding their factors checks all three constraints. This proves that the entire interval works, including its endpoints. When zero survives, factor out $X$ and check $X^2-sX+P$ directly.

{{item:e7}}

{{item:e8}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.4.5": { body: String.raw`__Builds on__ A3.4.4, A3.2.1.

Does a feasible interval justify testing only its ends? The answer depends on what we maximize.

For the opening constraints we have already proved that every product between $6-2/(3\sqrt3)$ and $6+2/(3\sqrt3)$ occurs. The endpoint argument needs one more ingredient. If $F(r_2)-F(r_1)$ always has the same sign for $r_2>r_1$ in this interval, we know which end to test. Factoring that difference often settles the matter.

{{item:e9}}

For $F(r)=12r-r^2$ the corresponding difference is $(r_2-r_1)(12-r_1-r_2)$. Its sign reverses. What product separates the increasing and decreasing parts?

{{item:e10}}

__How far does the failure extend?__ Replace $12$ by $2k$. Completing the square gives $k^2-(r-k)^2$. On a closed interval $[L,U]$ the closest point to $k$ is $L$ when $k<L$, $k$ when $L\le k\le U$ and $U$ when $k>U$. Each case supplies a product. We must still exhibit a triple or invoke the full converse in A3.4.4.

{{item:c2}}

The sign test there used the original cubic. After centering, a negative root merely represents an entry below the mean. For instance the centered roots $-1,0,1$ represent the positive entries $1,2,3$ when the mean is two.

### Practice

{{item:p9}}

{{item:p10}}

{{item:vary}}` },
    "A3.4.6": { body: String.raw`__Builds on__ A3.4.2, A2.7.4.

Two integer entries $2,6$ cost $40$ in squares. Moving one unit gives $3,5$ at cost $34$, and another gives $4,4$ at cost $32$. How can we tell when to stop if the cost is more complicated or some entries have caps?

{{item:unit}}

__The discrete supporting line.__ Put $d_j=f(j+1)-f(j)$ and assume these differences increase strictly. For an integer $n>k$, adding $d_k,\ldots,d_{n-1}$ gives at least $(n-k)d_k$. For $n<k$, the terms in $f(k)-f(n)$ are all below $d_k$. Thus in either direction
$$f(n)\ge f(k)+(n-k)d_k.$$
Equality holds at $k,k+1$ only. If $N$ units go into $m$ positions, write $N=mk+r$ with $0\le r<m$. Adding the bounds gives $mf(k)+rd_k$, attained by taking $r$ copies of $k+1$ and the rest $k$.

{{item:e11}}

__When some positions are full.__ Moving a unit from $b$ to $a$ saves $d_{b-1}-d_a$. Make the transfer whenever $b>a+1$ and $a$ can increase. The cost strictly decreases among finitely many allocations, so the process stops.

Why is the final allocation globally best? Compare it with any competitor. Every unit removed saves at most the original last increment at its position. Every unit added costs at least the original next increment at its destination. At termination no permitted first addition is cheaper than any such removal. Pair the same number of removals and additions. The competitor saves nothing.

{{item:e12}}

{{item:balanced}}

### Practice

{{item:p11}}

{{item:p12}}

{{item:signs}}` },
    "A3.4.7": { body: String.raw`__Builds on__ A3.4.5, A3.4.6, A2.11.4, A2.12.5.

A2.11.4 left a puzzle. Equality can hold at $a=b>0,c=0$ as well as at three equal entries. Which comparison sees both?

The three cyclic terms look alike until the variables are ordered. With $a\ge b\ge c$, the middle term has one negative difference. To pay for it, compare it with the first term. Their common factor $a-b$ leaves two products whose factors are ordered in the same direction.

{{item:eq}}

:::theorem schur | Schur’s inequality | Schur’s inequality
For $a,b,c\ge0$ and $t>0$, $\sum_{\rm cyc}a^t(a-b)(a-c)\ge0$.
:::

__Proof.__ By symmetry order $a\ge b\ge c$. The first two terms combine to $(a-b)[a^t(a-c)-b^t(b-c)]\ge0$. The last is $c^t(a-c)(b-c)\ge0$. Equality requires $a=b$ and either $b=c$ or $c=0$, and these work. $\square$

{{item:e13}}

{{item:e14}}

__Return to the product interval.__ At $t=1$ write $s=a+b+c$, $P=ab+bc+ca$, $r=abc$. The mixed terms sum to $sP-3r$. The cubes sum to $s^3-3sP+3r$. Thus the gap becomes $s^3-4sP+9r$. For fixed $s,P$ it increases with $r$. We have a second proof available by checking the least product.

If that product is zero, the gap reduces to $(a+b)(a-b)^2$ after relabeling. Otherwise it is an endpoint where two entries agree. Substituting $a=b$ directly leaves $c(c-a)^2$. This route recovers both equality families too. It is longer than the ordering proof for this inequality, but it tells us why the reduction to a boundary or a repeated pair is valid here.

### Practice

{{item:p13}}

{{item:p14}}` },
  },
  close: { body: String.raw`### What this chapter established

A candidate equality case suggests a factor, a support or an arrangement. A proof must still show the sign on the full domain and give an admissible equality case. At a missing endpoint we may have a sharp bound without attainment.

A fixed sum and pair sum make the coefficient of the linear term in the centered cubic constant. Varying the product changes only its constant term. {{ref:disc}} gives the exact interval of reality. Intersect it with the sign constraints before optimizing.


### Signals to look for

1. A double factor is appropriate at an interior contact. Test endpoints separately.
2. For a weighted sum choose contacts that make the linear terms add to a known quantity. Scaling the lower mean to one gives {{ref:means}}.
3. For decreasing weights compute the initial balances at strict drops. For integer allocations compare successive increments.
4. Before trying two equal variables, prove the objective moves in one direction with the product or split at its turning points. For {{ref:schur}} the zero boundary matters as much as the equal triple.


### Where this goes next

A3.5 asks whether local equations around a cycle can hold together. The same distinction between a forced candidate and an actual solution returns. In A3.8 an interval for an angle will restrict a polynomial optimization.

### Reference cards

[[power-mean-inequality]] records the mean comparison. [[rearrangement]] summarizes the permutation case.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: "Find the sum of pairwise products.",
      answer: "11",
      solution: String.raw`Subtract the squares from the square of the sum and halve, giving $11$.`,
    },
    "e1": {
      kind: "example",
      problem: String.raw`Maximize $xy$ with the additional condition $x\le3$.`,
      title: "One side only",
      solution: String.raw`Equality in AM–GM is now forbidden. The gap from $21$ factors as $(3-x)(7-x)$, nonnegative and zero at $3$. A simple factor suffices at this endpoint.`,
    },
    "e2": {
      kind: "example",
      problem: "Compare three routes without the cap.",
      title: "Three equality tests",
      solution: String.raw`AM–GM gives $25$ directly. Cauchy gives $x^2+y^2\ge50$, hence $2xy\le50$. Ordering $(x,y)$ against itself and its reverse gives $x^2+y^2\ge2xy$, hence $100\ge4xy$. Each requires $x=y=5$.`,
    },
    "p1": {
      kind: "practice",
      problem: String.raw`With $x+y=9$ and $x,y$ nonnegative integers, maximize $xy$.`,
      answer: "20",
      solution: String.raw`The real bound $81/4$ rounds down to $20$, attained by $4,5$.`,
    },
    "p2": {
      kind: "practice",
      problem: String.raw`For $0<x<3$ find the greatest lower bound of $9-x^2$.`,
      answer: "0",
      solution: String.raw`It is positive but approaches zero since $(3-x)(3+x)<6(3-x)$. Thus zero is the infimum and there is no minimum.`,
    },
    "e3": {
      kind: "example",
      problem: String.raw`For $2x+y=6$, $x,y\ge0$, minimize $2x^3+y^3$.`,
      title: "One common contact",
      solution: String.raw`The weighted average is $2$. Use contact at $2$ twice for $x$ and once for $y$. This gives $12(6)-3(16)=24$, attained with both equal to $2$.

Indeed $x^3\ge12x-16$ and $y^3\ge12y-16$. The multipliers $2,1$ match those of the constraint, so all dependence on the unknowns disappears. Both residual factors are strictly positive on the domain, which also proves uniqueness.`,
    },
    "e4": {
      kind: "example",
      problem: "Does the same bound work for arbitrary signs?",
      title: "Inspecting the residual",
      solution: String.raw`No. At $x=10,y=-14$ the weighted sum is still $6$ but the cost is $-744$. The residual factor for $y$ has changed sign.`,
    },
    "p3": {
      kind: "practice",
      problem: String.raw`At $a=3$ find the slope of the cubic support.`,
      answer: "27",
      solution: String.raw`The coefficient is $3a^2=27$.`,
    },
    "p4": {
      kind: "practice",
      problem: String.raw`For nonnegative $x,y$ with $x+y=8$ minimize $x^3+4y^3$.`,
      answer: "2048/9",
      solution: String.raw`A lower support at $a$ for $x^3$ has slope $3a^2$. The corresponding slope at $b$ for $4y^3$ is $12b^2$. To make the linear part depend only on $x+y$ require $a=2b$. Together with $a+b=8$ this gives $(a,b)=(16/3,8/3)$. The excess over $a^3+4b^3$ is then $(x-a)^2(x+2a)+4(y-b)^2(y+2b)$ because the linear terms cancel. Both terms are nonnegative, so the attained minimum is $2048/9$.`,
      hints: ["Which slopes make the unknown linear terms cancel?"],
    },
    "e5": {
      kind: "example",
      problem: String.raw`Compare the lists $5,2,2$ and $4,3,2$ against $4,4,1$.`,
      title: "Tied weights",
      solution: String.raw`Only the second gap is strict and $D_2=0$. The two totals are both $30$. Swapping entries alone cannot turn one list into the other.`,
    },
    "e6": {
      kind: "example",
      problem: "Why does the decreasing permutation win?",
      title: "Two old inequalities",
      solution: String.raw`Its first $j$ terms have the largest possible sum of $j$ entries. The formula proves rearrangement. Against the constant list of the mean, the same prefix comparison proves Chebyshev since each initial average is at least the overall average.`,
    },
    "p5": {
      kind: "practice",
      problem: String.raw`For the lists $5,2,2$ and $4,3,2$ find the advantage against $6,2,1$.`,
      answer: "4",
      solution: String.raw`Only $D_1=1$ contributes, giving $4$.`,
    },
    "p6": {
      kind: "practice",
      problem: String.raw`If $D_1=2,D_2=1,D_3=0$ find the advantage against $7,5,2$.`,
      answer: "7",
      solution: String.raw`The gaps contribute $2(2)+3(1)=7$.`,
    },
    "e7": {
      kind: "example",
      problem: "Determine all products in the opening.",
      title: "The full interval",
      solution: String.raw`Put $X=z+2$. Then $p=-1,q=6-r$. Hence $|r-6|\le2/(3\sqrt3)$. Throughout this interval the original cubic is negative for $X<0$, so every product works. At the ends a double root $z=u$ gives $(z-u)^2(z+2u)$ with $3u^2=1$. Both signs give positive original entries.

More explicitly the centered equation is $z^3-z+6-r=0$, so $\Delta=4-27(6-r)^2$. For $u=\pm1/\sqrt3$, the triple $(2+u,2+u,2-2u)$ has product $6-2u^3$. Thus the smaller repeated entry gives the larger product. The maximum is strictly below the opening AM–GM bound.`,
    },
    "e8": {
      kind: "example",
      problem: String.raw`What if the sum and pair sum are $5,4$?`,
      title: "A different boundary",
      solution: String.raw`Intersect the discriminant interval with $r\ge0$. At zero the remaining quadratic is $(X-1)(X-4)$, so zero really is an endpoint. For pair sum zero instead, $X^2(X-5)$ gives two zeros. A repeated positive pair need not give the lower limit.

Here $p=-13/3$, $m=-70/27$. Thus the upper product is $(-70+26\sqrt{13})/27$ and the lower algebraic endpoint is negative. At the upper end the repeated entry is $(5-\sqrt{13})/3$, and the remaining entry is $(5+2\sqrt{13})/3$. Both are positive.`,
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Compute the discriminant of $z^3-3z+1$.`,
      answer: "81",
      solution: String.raw`It is $108-27=81$.`,
    },
    "p8": {
      kind: "practice",
      problem: String.raw`For $z^3-3z+q$ find the largest $q$ giving all roots real.`,
      answer: "2",
      solution: String.raw`The test gives $|q|\le2$, with $2$ attained by roots $1,1,-2$.`,
    },
    "e9": {
      kind: "example",
      problem: String.raw`Maximize $r^2$ in the opening.`,
      title: "An increasing target",
      solution: String.raw`As $r>0$, squaring preserves order. The upper endpoint gives $(6+2/(3\sqrt3))^2$. Its entries are $2-1/\sqrt3$ twice and $2+2/\sqrt3$ once.`,
    },
    "e10": {
      kind: "example",
      problem: String.raw`Maximize $12r-r^2$ instead.`,
      title: "An interior winner",
      solution: String.raw`It is $36-(r-6)^2$. The triple $1,2,3$ attains $36$. Checking only two equal entries loses the maximum.`,
    },
    "c2": {
      kind: "checkpoint",
      q: String.raw`Does $\Delta\ge0$ alone ensure nonnegative roots?`,
      choices: ["Yes", "No"],
      answer: "B",
      solution: String.raw`The sign test decides reality only. The polynomial $z^3-z$ has three real roots including $-1$.`,
    },
    "p9": {
      kind: "practice",
      problem: String.raw`For nonnegative triples of sum $6$ and pair sum $11$, minimize $(r-6)^2$ where $r$ is the product.`,
      answer: "0",
      solution: String.raw`The square vanishes at $1,2,3$.`,
    },
    "p10": {
      kind: "practice",
      problem: String.raw`For nonnegative triples of sum $6$ and pair sum $11$, maximize $(r-6)^2$ where $r$ is the product.`,
      answer: "4/27",
      solution: String.raw`Both feasible endpoints give $4/27$.`,
    },
    "e11": {
      kind: "example",
      problem: String.raw`Minimize the sum of squares of three nonnegative integers with sum $11$.`,
      title: "A missing unit",
      solution: String.raw`Independent rounding gives $4,4,4$, too much. The balanced list $3,4,4$ costs $41$.`,
    },
    "e12": {
      kind: "example",
      problem: String.raw`Cap the first entry at $2$.`,
      title: "A binding cap",
      solution: String.raw`Until it reaches $2$ a transfer improves the cost. Balance the remaining $9$ into $4,5$, for $45$.`,
    },
    "p11": {
      kind: "practice",
      problem: String.raw`Minimize $a^2+b^2$ for integers with $a+b=13$.`,
      answer: "85",
      solution: String.raw`Neighbors $6,7$ give $85$.`,
    },
    "p12": {
      kind: "practice",
      problem: String.raw`Minimize $a^2+b^2$ for integers with $a+b=13$ and $a\le4$.`,
      answer: "97",
      solution: String.raw`The closest allowed pair $4,9$ gives $97$.`,
    },
    "e13": {
      kind: "example",
      problem: "Give the degree-three form.",
      title: "Two equality families",
      solution: String.raw`Expand at $t=1$. The result is $\sum a^3+3abc\ge\sum_{\rm cyc}a^2(b+c)$. Ordinary smoothing toward three equal entries could miss the zero case.

If $a=b$ and $c=0$, every term in the factored sum vanishes separately. A proof requiring equality of all positive-weight arguments in a single three-variable AM–GM step would discard this possibility.`,
    },
    "e14": {
      kind: "example",
      problem: "Can we double only the middle term?",
      title: "Broken symmetry",
      solution: String.raw`At $a=3,b=2,c=0,t=1$ the sum becomes $9-8=1$. At $a=5,b=4,c=0$ it becomes $25-32=-7$. The comparison used equal weights. A symmetric product interval also forgets which entry got the extra weight.`,
    },
    "p13": {
      kind: "practice",
      problem: String.raw`Evaluate the Schur gap for $3,2,1$ at $t=1$.`,
      answer: "6",
      solution: String.raw`The terms are $6,-2,2$, giving $6$.`,
    },
    "p14": {
      kind: "practice",
      problem: String.raw`Among nonnegative equality triples of sum $12$, find the largest entry possible.`,
      answer: "6",
      solution: String.raw`All equal gives $4$. A zero and two sixes give $6$.`,
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Minimize $x^2+y^2$ at sum $8$.`,
      answer: "32",
      solution: String.raw`Equal entries give $32$ by the square of their difference.`,
    },
    "r2": {
      kind: "practice",
      problem: String.raw`At $a=2$ find the constant term of the cubic support.`,
      answer: "-16",
      solution: String.raw`It is $-2a^3=-16$.`,
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Count real roots of $x^3+x+1$.`,
      answer: "1",
      solution: "The discriminant is negative, giving one.",
    },
    "r4": {
      kind: "practice",
      problem: String.raw`Maximize the product of nonnegative integers of sum $7$ in a pair.`,
      answer: "12",
      solution: String.raw`Balancing gives $3,4$, hence $12$.`,
    },
    "r6": {
      kind: "practice",
      problem: String.raw`For $z^3-12z+q$ find the least $q$ for three real roots counting repeats.`,
      answer: "-16",
      solution: String.raw`The discriminant requires $q^2\le256$, so $-16$.`,
    },
    "r8": {
      kind: "practice",
      problem: String.raw`Find the largest $k$ such that $x^3\ge kx-2$ for every $x\ge0$.`,
      answer: "3",
      solution: String.raw`At one $k\le3$. Contact there proves equality possible.`,
    },
    "r10": {
      kind: "practice",
      problem: String.raw`Minimize $(x-2)^2$ on $[3,5]$.`,
      answer: "1",
      solution: String.raw`The closest point is $3$, giving $1$.`,
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Find the largest dot product of permutations of $1,2,4$ with $3,2,1$.`,
      answer: "17",
      solution: String.raw`Match in descending order for $12+4+1=17$.`,
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Find the least product for a nonnegative triple of sum $7$ and pair sum $10$.`,
      answer: "0",
      solution: String.raw`Zero works with $2,5,0$ and is least.`,
    },
    "h1": {
      kind: "practice",
      slug: "2024-smt-algebra-8",
      answer: "4sqrt(30)/5",
      hints: ["What scaling makes the same weights appear twice?"],
      solution: String.raw`Write $c_i$ for the coefficients and $S=\sum c_i^{-2}=30/576$. Put $t_i=c_i a_i\sqrt S$ and weights $w_i=c_i^{-2}/S$. The weighted mean square is one. By {{ref:means}} the weighted mean cube is at least one. The cost is this mean divided by $\sqrt S$, giving $4\sqrt{30}/5$, attained at all $t_i=1$.

To discover the weights, ask for $w_it_i^2=a_i^2$ and for the cubic contribution to be a common multiple of $c_i a_i^3$. Dividing these requirements forces $t_i$ proportional to $c_i a_i$. Normalizing the weights to have sum one then forces the factor $\sqrt S$. The equality inputs are $(4,3,2,1)/\sqrt{30}$, whose squares sum to one.`,
    },
    "h2": {
      kind: "practice",
      problem: String.raw`In {{ref:h1}} impose $a_1=0$. Find the minimum.`,
      answer: "24/sqrt(14)",
      hints: ["Which weights remain available?"],
      solution: String.raw`Drop the first term. The remaining reciprocal squares sum to $14/576$, giving $24/\sqrt{14}$ by the same argument, with the remaining entries proportional to the reciprocals.

The equality vector is now $(0,3,2,1)/\sqrt{14}$. Keeping the old weights would have required a positive first coordinate, which is why the normalization has to change.`,
    },
    "h3": {
      kind: "practice",
      problem: String.raw`For positive integers of sum $20$ in three places with the first capped at $3$, minimize the sum of squares.`,
      answer: "154",
      hints: ["Which exchanges are still permitted?"],
      solution: String.raw`Fill the cap by exchanges. The remaining neighbors $8,9$ give $9+64+81=154$.`,
    },
    "h4": {
      kind: "practice",
      problem: String.raw`For nonnegative entries of sum $6$ and pair sum $11$, maximize $27(r-6)^2$, where $r$ is the product.`,
      answer: "4",
      hints: ["Which polynomial has these entries as roots?"],
      solution: String.raw`The shifted cubic test gives $27(r-6)^2\le4$. Both endpoints were reconstructed in {{ref:e7}}.`,
    },
    "h5": {
      kind: "practice",
      problem: String.raw`Prove $s^3+9r\ge4sp$ for nonnegative triples with sum $s$, pair sum $p$, product $r$.`,
      proof: true,
      solution: String.raw`The sum of cubes is $s^3-3sp+3r$ and the six mixed terms sum to $sp-3r$. Substitute in {{ref:schur}} for $t=1$ and collect.

If two equal positive variables and a zero occur, both sides agree. If all variables are positive, the ordering argument forces all three equal. These conditions cover the all-zero triple as well.`,
    },
    "m1": {
      kind: "practice",
      problem: String.raw`For nonnegative integers $a,b,c$ of sum six and square sum fourteen, put $r=abc$. Maximize $r(12-r)$.`,
      answer: "36",
      solution: String.raw`Completing the square gives $36-(r-6)^2$. The feasible triple $1,2,3$ gives $36$.`,
    },
    "m2": {
      kind: "practice",
      problem: String.raw`For $a,b\ge0$ and $a+2b=9$, minimize $a^3+2b^3$.`,
      answer: "81",
      solution: String.raw`The weighted mean is three. Equal inputs minimize by the power means, giving $81$.`,
    },
    cap: {
      kind: "checkpoint",
      q: String.raw`For $x+y=10$ with $0\le x\le3$, what is the largest product?`,
      answer: "21",
      solution: String.raw`The distance from $5$ is least at $3$, so $25-(x-5)^2$ reaches $25-4=21$. The unrestricted equality case violates the cap.`,
    },
    absolute: {
      kind: "example",
      slug: "2011-amc-12a-18",
      title: "Where all three estimates agree",
      solution: String.raw`For $u=\lvert x\rvert$ and $v=\lvert y\rvert$ the two absolute values in some order are $u+v$ and $\lvert u-v\rvert$. Their sum is $2\max(u,v)$. Thus both magnitudes are at most one and at least one equals one.

We get $x^2\le1$, $-6x\le6$, $y^2\le1$. All three are sharp simultaneously at $x=-1,y=1$ or $-1$, so the maximum is $8$, choice (D). Checking the original constraint at these points finishes the argument.`,
    },
    support: {
      kind: "practice",
      problem: String.raw`For $0\le x\le1$ prove $x^2(1-x)\le4/27$ by finding the point of double contact. Account for both endpoints.`,
      proof: true,
      solution: String.raw`The endpoints give zero. To discover a candidate write $M-x^2+x^3=(x-a)^2(x+b)$. Matching terms gives $b-2a=-1$ and $a(a-2b)=0$. An interior $a$ forces $b=1/3,a=2/3$. Now $4/27-x^2(1-x)=(x-2/3)^2(x+1/3)$ is nonnegative on the whole interval, with equality precisely at $2/3$.`,
    },
    zero: {
      kind: "checkpoint",
      q: String.raw`The support to $x^3$ at $2$ agrees with the cubic at one further input. Which one?`,
      answer: "-4",
      solution: String.raw`The excess is $(x-2)^2(x+4)$, so the second input is $-4$. The sign of the excess changes there.`,
    },
    meansuse: {
      kind: "example",
      problem: String.raw`If $a,b,c\ge0$ and $a^2+b^2+c^2=12$, minimize $a^3+b^3+c^3$.`,
      title: "A constraint on squares",
      solution: String.raw`The known mean is $M_2=2$, so $M_3\ge2$ gives a lower bound of $3\cdot2^3=24$, attained at $(2,2,2)$.

To see the support directly, $x^3-3x^2+4=(x-2)^2(x+1)$ is nonnegative for $x\ge0$. Summing gives $3\cdot12-12=24$. This time the supporting expression is linear in $x^2$, the quantity whose sum is known.`,
    },
    prefix: {
      kind: "checkpoint",
      q: String.raw`What is the advantage of $(5,2,2)$ over $(4,3,2)$ against weights $(7,7,1)$?`,
      answer: "0",
      solution: String.raw`The unit moved between equally rewarded positions. Both totals are $51$, so the advantage is zero.`,
    },
    median: {
      kind: "practice",
      slug: "2000-hmmt-february-algebra-3",
      answer: "40",
      solution: String.raw`Order the scores and fix the median $m$. The sum is at least $3m$ since three scores are at least $m$. The median exceeds the mean by at most $2m/5\le40$, attained at $0,0,100,100,100$. Replacing each score by $100$ minus itself reverses the difference, covering the other order.`,
    },
    order: {
      kind: "practice",
      problem: String.raw`Two decreasing lists have total $12$ each. One begins $6,3$ and the other begins $5,5$, with one entry left in each. Can each win under some strictly decreasing positive weights?`,
      proof: true,
      solution: String.raw`The lists are $(6,3,3)$ and $(5,5,2)$. The initial balances are $1,-1,0$. By {{ref:parts}} the difference is $(w_1-w_2)-(w_2-w_3)$. Thus $(4,2,1)$ favors the first and $(4,3,1)$ the second. Ordering each list did not order their initial sums.`,
    },
    middle: {
      kind: "checkpoint",
      q: String.raw`For the opening data $s=6,P=11$, find the product for which the centered cubic has constant term zero.`,
      answer: "6",
      solution: String.raw`One original entry must be the mean $2$. The other two have sum $4$ and product $11-8=3$, so the product is $6$.`,
    },
    vary: {
      kind: "practice",
      problem: String.raw`For nonnegative triples of sum $5$, pair sum $4$ and product $r$, determine the maximum of $r(1-r)$ and explain whether a repeated entry is required.`,
      proof: true,
      solution: String.raw`The expression is $1/4-(r-1/2)^2$. By {{ref:e8}} the product $1/2$ lies strictly between the endpoints, since $26\sqrt{13}>83.5$. Hence $1/4$ is attained and all three entries there are distinct. A repeated root would make the discriminant vanish.`,
    },
    unit: {
      kind: "checkpoint",
      q: String.raw`How much does the sum of squares decrease on moving one unit from $9$ to $5$?`,
      answer: "6",
      solution: String.raw`The removal saves $81-64=17$, and the addition costs $36-25=11$. The net saving is $6$.`,
    },
    balanced: {
      kind: "example",
      slug: "2000-amc-10-20",
      title: "A disguised product",
      solution: String.raw`Add the fixed $A+M+C+1=11$ to obtain $(A+1)(M+1)(C+1)$. The new positive integers add to $13$. If two entries $a<b$ differ by at least two, replacing them by $a+1,b-1$ increases their product by $b-a-1$. The third factor is positive, so a maximizing triple must be balanced.

The factors are $4,4,5$ in some order. Subtracting $11$ gives $69$, choice (C). The entries $3,3,4$ check that the bound is attained.`,
    },
    signs: {
      kind: "practice",
      slug: "2018-smt-algebra-6",
      answer: "49",
      hints: ["Which sums are possible before squaring?"],
      solution: String.raw`For $S=\sum a_i$ the pair sum is $(S^2-2018)/2$. Now $S$ is even, so its least possible magnitude above $\sqrt{2018}$ is $46$. It occurs with $1032$ plus signs and $986$ minus signs. Thus the smallest positive value is $(2116-2018)/2=49$.`,
    },
    eq: {
      kind: "checkpoint",
      q: String.raw`For $a=5,b=4,c=3$ how many of the three terms in Schur's sum are strictly positive?`,
      answer: "2",
      solution: "The extreme entries give products of like signs. Only the middle entry gives opposite signs. This identifies the term requiring compensation.",
    },
    binary: {
      kind: "practice",
      slug: "2018-pumac-division-a-algebra-5",
      answer: "174762",
      hints: ["What values nearest zero can a signed sum of the powers attain?"],
      solution: String.raw`Put $S=\sum_{k=0}^9\epsilon_k2^k$. Squaring gives $2m=S^2-\sum_{k=0}^9 4^k$ at a minimizing assignment. The sum $S$ is odd, so $S^2\ge1$. Taking the largest term positive and every other term negative gives $512-511=1$. Thus the minimum is $(1-(4^{10}-1)/3)/2=-174762$, and its magnitude is $174762$.`,
    },
    weighted: {
      kind: "practice",
      slug: "2024-bmt-algebra-8",
      answer: "128",
      hints: ["Which equalities follow by subtracting the constraints?", "Which position receives the exceptional value?"],
      solution: String.raw`Subtract the equalities in pairs. For example $(w-z)(x-y)=0$. By symmetry suppose a pair agrees, say $x=y$. Then $wx+xz=wz+x^2$ gives $(w-x)(x-z)=0$. Hence three entries coincide. We can use symmetry for these constraints, but must restore the weights for the objective.

Write the repeated value as $u$ and the exceptional one as $v=\alpha/u-u$. If its weight is $j$ the cost is $(10-2j)u+j\alpha/u$. AM–GM bounds this below by $2\sqrt{j(10-2j)\alpha}$. For $j=1,2,3,4$ the products are $8,12,12,8$. The universal bound $2\sqrt{8\alpha}$ is attained with $j=1$, $u=\sqrt{\alpha/8}$ and $v=7u$. Equating it to $\alpha/2$ yields $\alpha=128$.`,
    },
    odd: {
      kind: "practice",
      slug: "2007-umd-hsmc-part-i-24",
      answer: "A",
      solution: String.raw`Twice the sum is $(\sum x_i)^2-\sum x_i^2\ge-2007$. The sum itself is integral and so at least $-1003$. Taking $1003$ ones, $1003$ negative ones and one zero attains the bound, choice (A).`,
    },
  },
  review: {
    title: "Review Problems",
    items: ["r1", "r2", "r4", "odd", "r6", "r8", "h3", "r10", "r11", "h4", "r12", "r3"],
  },
  challenge: {
    title: "Challenge Problems",
    items: ["binary", "h5", "h1", "h2", "weighted"],
  },
  mixed: {
    title: "Mixed Problems",
    items: ["m1", "m2"],
  },
};
