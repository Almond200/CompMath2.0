// A3.4 · Advanced Inequalities and Constrained Optimization — see curriculum/packets/A3.4.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.4"] = {
  title: "Advanced Inequalities and Constrained Optimization",
  opening: { body: String.raw`Three nonnegative numbers sum to $6$ and their squares sum to $14$. The triple $1,2,3$ works. Could three different positive numbers maximize the product? Moving two numbers while fixing the third leaves their sum and product fixed. We must let all three move.

{{item:c1}}

### What you need

Equality in weighted means (A2.12.3), ordering (A2.12.4), multiplicity (A3.3.2) and real reconstruction (A3.2.1).` },
  sections: {
    "A3.4.1": { body: String.raw`__Builds on__ A2.12.5, A3.3.2.

For $x+y=10$, $x,y\ge0$, a guess of $25$ for the largest product leaves $25-x(10-x)=(x-5)^2$. Why a square? The gap is nonnegative on both sides of an interior zero. A3.3.2 forces even multiplicity unless the gap vanishes identically.

{{item:e1}}

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.4.2": { body: String.raw`__Builds on__ A3.4.1, A2.12.3.

Which line touches $x^3$ at $a>0$ and stays below it for nonnegative $x$? Write the difference as $(x-a)^2(x+b)$. The missing square term forces $b=2a$, giving

$$x^3-3a^2x+2a^3=(x-a)^2(x+2a).$$

The bound works exactly for $x\ge-2a$. See {{ref:fig:support}}.

{{fig:support}}

{{item:e3}}

{{item:e4}}

:::theorem means | Power means of positive orders | power mean
For nonnegative $x_i$ and positive weights summing to one let $M_p=(\sum w_i x_i^p)^{1/p}$. If $0<p<q$, then $M_p\le M_q$, with equality exactly for equal entries.
:::

__Proof.__ Put $r=q/p>1$. For rational $r$ weighted AM–GM on $t^r,1$ with weights $1/r,1-1/r$ gives $t^r\ge1+r(t-1)$ for $t\ge0$. For real $r$ take rational orders tending to $r$, using continuity of real powers for $t>0$ (at zero the bound is immediate). Strictness survives for $t\ne1$ by first choosing rational $1<s<r$. With $u=t^{r/s}$, the strict bound $u^s>1+s(u-1)$ and the weak bound $u\ge1+(r/s)(t-1)$ suffice.

Unless all entries vanish, set $t_i=(x_i/M_p)^p$. Their weighted average is one. Summing the supporting bounds gives $\sum w_it_i^r\ge1$, as required. $\square$

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.4.3": { body: String.raw`__Builds on__ A2.12.4, A3.4.2.

Why can $5,2,2$ beat $4,3,2$ against any decreasing weights? One unit moves from the second position to the first. For general lists put $D_j=\sum_{i\le j}(a_i-b_i)$. Replacing the difference by $D_i-D_{i-1}$ and collecting gives

$$\sum_i w_i(a_i-b_i)=w_nD_n+\sum_{i<n}(w_i-w_{i+1})D_i.$$

When totals agree and $D_i\ge0$, nonincreasing weights make the difference nonnegative. Equality requires $D_i=0$ at each strict gap, and this suffices. This is __summation by parts__.

{{item:e5}}

{{item:e6}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.4.4": { body: String.raw`__Builds on__ A3.3.2, A3.4.1, A2.13.6, A2.20.1.

Return to the triple. Its cubic is $X^3-6X^2+11X-r$ with $r$ the product. Which $r$ give three real roots? First shift a general monic real cubic to remove its square term by subtracting the mean of its roots. Call the new polynomial $z^3+pz+q$.

:::theorem disc | Cubic discriminant | discriminant of a cubic
For roots $a,b,c$, the squared product of their differences is $\Delta=-4p^3-27q^2$. All three are real exactly when $\Delta\ge0$.
:::

__Proof.__ Write $a=u,b=v,c=-u-v$. Then $p=-u^2-uv-v^2$, $q=uv(u+v)$. Multiplying $(u-v)^2(2u+v)^2(u+2v)^2$ gives $4(u^2+uv+v^2)^3-27u^2v^2(u+v)^2$.

By A2.13.6 and conjugate pairing, a nonreal pair would leave one real root. The pair's squared difference is negative, and the two other squared differences multiply to a positive fourth power of a modulus. A repeated nonreal root would require its conjugate twice too, impossible in degree three. Real roots give a nonnegative square. $\square$

{{item:e7}}

{{item:e8}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.4.5": { body: String.raw`__Builds on__ A3.4.4, A3.2.1.

Does a feasible interval justify testing only its ends? The answer depends on what we maximize.

{{item:e9}}

{{item:e10}}

{{item:c2}}

### Practice

{{item:p9}}

{{item:p10}}` },
    "A3.4.6": { body: String.raw`__Builds on__ A3.4.2, A2.7.4.

Two integer entries $2,6$ cost $40$ in squares. Moving one unit gives $3,5$ at cost $34$. Why stop at neighbors?

If $d_j=f(j+1)-f(j)$ increases strictly, summing differences on either side of $k$ gives $f(n)\ge f(k)+(n-k)d_k$ at integers. Moving one unit from $b$ to $a$ when $b>a+1$ saves $d_{b-1}-d_a>0$. Nonnegative entries of fixed sum have finitely many states. With upper caps, keep transferring to any eligible smaller entry. At termination no available increase costs less than a possible decrease saves. Any alternative must move equal numbers of units out and in, and later moves in each direction can only worsen that comparison.

{{item:e11}}

{{item:e12}}

### Practice

{{item:p11}}

{{item:p12}}` },
    "A3.4.7": { body: String.raw`__Builds on__ A3.4.5, A3.4.6, A2.11.4, A2.12.5.

A2.11.4 left a puzzle. Equality can hold at $a=b>0,c=0$ as well as at three equal entries. Which comparison sees both?

:::theorem schur | Schur’s inequality | Schur’s inequality
For $a,b,c\ge0$ and $t>0$, $\sum_{\rm cyc}a^t(a-b)(a-c)\ge0$.
:::

__Proof.__ By symmetry order $a\ge b\ge c$. The first two terms combine to $(a-b)[a^t(a-c)-b^t(b-c)]\ge0$. The last is $c^t(a-c)(b-c)\ge0$. Equality requires $a=b$ and either $b=c$ or $c=0$, and these work. $\square$

{{item:e13}}

{{item:e14}}

### Practice

{{item:p13}}

{{item:p14}}` },
  },
  close: { body: String.raw`### What this chapter established

A sharp bound needs a feasible equality case. {{ref:disc}} certifies an interval of real triples. {{ref:schur}} retains boundary equality.

### Choosing a bound

Check the residual sign after contact. Order the objective on the feasible interval before reducing to endpoints. For integers compare unit costs.

### Where this goes next

A3.5 tests compatibility around an orbit. A3.8 returns to a bound on a restricted trigonometric parameter.

### Reference cards

[[power-mean-inequality]] records the mean comparison. [[rearrangement]] summarizes the permutation case.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: "Find the sum of pairwise products.",
      answer: "11",
      solution: String.raw`Subtract the squares from the square of the sum and halve, giving $11$.`
    },
    "e1": {
      kind: "example",
      problem: String.raw`Maximize $xy$ with the additional condition $x\le3$.`,
      title: "One side only",
      solution: String.raw`Equality in AM–GM is now forbidden. The gap from $21$ factors as $(3-x)(7-x)$, nonnegative and zero at $3$. A simple factor suffices at this endpoint.`
    },
    "e2": {
      kind: "example",
      problem: "Compare three routes without the cap.",
      title: "Three equality tests",
      solution: String.raw`AM–GM gives $25$ directly. Cauchy gives $x^2+y^2\ge50$, hence $2xy\le50$. Ordering $(x,y)$ against itself and its reverse gives $x^2+y^2\ge2xy$, hence $100\ge4xy$. Each requires $x=y=5$.`
    },
    "p1": {
      kind: "practice",
      problem: String.raw`With $x+y=9$ and $x,y$ nonnegative integers, maximize $xy$.`,
      answer: "20",
      solution: String.raw`The real bound $81/4$ rounds down to $20$, attained by $4,5$.`
    },
    "p2": {
      kind: "practice",
      problem: String.raw`For $0<x<3$ find the greatest lower bound of $9-x^2$.`,
      answer: "0",
      solution: String.raw`It is positive but approaches zero since $(3-x)(3+x)<6(3-x)$. Thus zero is the infimum and there is no minimum.`
    },
    "e3": {
      kind: "example",
      problem: String.raw`For $2x+y=6$, $x,y\ge0$, minimize $2x^3+y^3$.`,
      title: "One common contact",
      solution: String.raw`The weighted average is $2$. Use contact at $2$ twice for $x$ and once for $y$. This gives $12(6)-3(16)=24$, attained with both equal to $2$.`
    },
    "e4": {
      kind: "example",
      problem: "Does the same bound work for arbitrary signs?",
      title: "Inspecting the residual",
      solution: String.raw`No. At $x=10,y=-14$ the weighted sum is still $6$ but the cost is $-744$. The residual factor for $y$ has changed sign.`
    },
    "p3": {
      kind: "practice",
      problem: String.raw`At $a=3$ find the slope of the cubic support.`,
      answer: "27",
      solution: String.raw`The coefficient is $3a^2=27$.`
    },
    "p4": {
      kind: "practice",
      problem: String.raw`For nonnegative $x+y=8$ minimize $x^3+4y^3$.`,
      answer: "2048/9",
      solution: String.raw`Use contact at $x=2y$ so the linear coefficients agree. The candidate is $(16/3,8/3)$, and summing both supports there proves the minimum $2048/9$.`
    },
    "e5": {
      kind: "example",
      problem: String.raw`Compare the opening lists against $4,4,1$.`,
      title: "Tied weights",
      solution: String.raw`Only the second gap is strict and $D_2=0$. The two totals are both $30$. Swapping entries alone cannot turn one list into the other.`
    },
    "e6": {
      kind: "example",
      problem: "Why does the decreasing permutation win?",
      title: "Two old inequalities",
      solution: String.raw`Its first $j$ terms have the largest possible sum of $j$ entries. The formula proves rearrangement. Against the constant list of the mean, the same prefix comparison proves Chebyshev since each initial average is at least the overall average.`
    },
    "p5": {
      kind: "practice",
      problem: String.raw`For the opening lists find the advantage against $6,2,1$.`,
      answer: "4",
      solution: String.raw`Only $D_1=1$ contributes, giving $4$.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`If $D_1=2,D_2=1,D_3=0$ find the advantage against $7,5,2$.`,
      answer: "7",
      solution: String.raw`The gaps contribute $2(2)+3(1)=7$.`
    },
    "e7": {
      kind: "example",
      problem: "Determine all products in the opening.",
      title: "The full interval",
      solution: String.raw`Put $X=z+2$. Then $p=-1,q=6-r$. Hence $|r-6|\le2/(3\sqrt3)$. Throughout this interval the original cubic is negative for $X<0$, so every product works. At the ends a double root $z=u$ gives $(z-u)^2(z+2u)$ with $3u^2=1$. Both signs give positive original entries.`
    },
    "e8": {
      kind: "example",
      problem: String.raw`What if the sum and pair sum are $5,4$?`,
      title: "A different boundary",
      solution: String.raw`Intersect the discriminant interval with $r\ge0$. At zero the remaining quadratic is $(X-1)(X-4)$, so zero really is an endpoint. For pair sum zero instead, $X^2(X-5)$ gives two zeros. A repeated positive pair need not give the lower limit.`
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Compute the discriminant of $z^3-3z+1$.`,
      answer: "81",
      solution: String.raw`It is $108-27=81$.`
    },
    "p8": {
      kind: "practice",
      problem: String.raw`For $z^3-3z+q$ find the largest $q$ giving all roots real.`,
      answer: "2",
      solution: String.raw`The test gives $|q|\le2$, with $2$ attained by roots $1,1,-2$.`
    },
    "e9": {
      kind: "example",
      problem: String.raw`Maximize $r^2$ in the opening.`,
      title: "An increasing target",
      solution: String.raw`As $r>0$, squaring preserves order. The upper endpoint gives $(6+2/(3\sqrt3))^2$. Its entries are $2-1/\sqrt3$ twice and $2+2/\sqrt3$ once.`
    },
    "e10": {
      kind: "example",
      problem: String.raw`Maximize $12r-r^2$ instead.`,
      title: "An interior winner",
      solution: String.raw`It is $36-(r-6)^2$. The triple $1,2,3$ attains $36$. Checking only two equal entries loses the maximum.`
    },
    "c2": {
      kind: "checkpoint",
      q: String.raw`Does $\Delta\ge0$ alone ensure nonnegative roots?`,
      choices: ["Yes", "No"],
      answer: "B",
      solution: String.raw`The sign test decides reality only. The polynomial $z^3-z$ has three real roots including $-1$.`
    },
    "p9": {
      kind: "practice",
      problem: String.raw`For the opening constraints minimize $(r-6)^2$.`,
      answer: "0",
      solution: String.raw`The square vanishes at $1,2,3$.`
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Under the same opening constraints, maximize $(r-6)^2$.`,
      answer: "4/27",
      solution: String.raw`Both feasible endpoints give $4/27$.`
    },
    "e11": {
      kind: "example",
      problem: String.raw`Minimize three integer squares at nonnegative sum $11$ with nonnegative entries.`,
      title: "A missing unit",
      solution: String.raw`Independent rounding gives $4,4,4$, too much. The balanced list $3,4,4$ costs $41$.`
    },
    "e12": {
      kind: "example",
      problem: String.raw`Cap the first entry at $2$.`,
      title: "A binding cap",
      solution: String.raw`Until it reaches $2$ a transfer improves the cost. Balance the remaining $9$ into $4,5$, for $45$.`
    },
    "p11": {
      kind: "practice",
      problem: String.raw`Minimize two integer squares at sum $13$.`,
      answer: "85",
      solution: String.raw`Neighbors $6,7$ give $85$.`
    },
    "p12": {
      kind: "practice",
      problem: String.raw`Minimize the same cost if the first integer is at most $4$.`,
      answer: "97",
      solution: String.raw`The closest allowed pair $4,9$ gives $97$.`
    },
    "e13": {
      kind: "example",
      problem: "Give the degree-three form.",
      title: "Two equality families",
      solution: String.raw`Expand at $t=1$. The result is $\sum a^3+3abc\ge\sum_{\rm cyc}a^2(b+c)$. Ordinary smoothing toward three equal entries could miss the zero case.`
    },
    "e14": {
      kind: "example",
      problem: "Can we double only the middle term?",
      title: "Broken symmetry",
      solution: String.raw`At $a=3,b=2,c=0,t=1$ the sum becomes $9-8=1$. At $a=5,b=4,c=0$ it becomes $25-32=-7$. The comparison used equal weights. A symmetric product interval also forgets which entry got the extra weight.`
    },
    "p13": {
      kind: "practice",
      problem: String.raw`Evaluate the Schur gap for $3,2,1$ at $t=1$.`,
      answer: "6",
      solution: String.raw`The terms are $6,-2,2$, giving $6$.`
    },
    "p14": {
      kind: "practice",
      problem: String.raw`Among nonnegative equality triples of sum $12$, find the largest entry possible.`,
      answer: "6",
      solution: String.raw`All equal gives $4$. A zero and two sixes give $6$.`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Minimize $x^2+y^2$ at sum $8$.`,
      answer: "32",
      solution: String.raw`Equal entries give $32$ by the square of their difference.`
    },
    "r2": {
      kind: "practice",
      problem: String.raw`At $a=2$ find the constant term of the cubic support.`,
      answer: "-16",
      solution: String.raw`It is $-2a^3=-16$.`
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Count real roots of $x^3+x+1$.`,
      answer: "1",
      solution: "The discriminant is negative, giving one."
    },
    "r4": {
      kind: "practice",
      problem: String.raw`Maximize the product of nonnegative integers of sum $7$ in a pair.`,
      answer: "12",
      solution: String.raw`Balancing gives $3,4$, hence $12$.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Compute $M_2$ for $1,7$ with equal weights.`,
      answer: "5",
      solution: String.raw`The mean square is $25$, so $5$.`
    },
    "r6": {
      kind: "practice",
      problem: String.raw`For $z^3-12z+q$ find the least $q$ for three real roots counting repeats.`,
      answer: "-16",
      solution: String.raw`The discriminant requires $q^2\le256$, so $-16$.`
    },
    "r7": {
      kind: "practice",
      problem: String.raw`Minimize the sum of three nonnegative integer cubes at sum $8$.`,
      answer: "62",
      solution: String.raw`Balancing gives $2,3,3$, hence $62$.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`Find the largest $k$ such that $x^3\ge kx-2$ for every $x\ge0$.`,
      answer: "3",
      solution: String.raw`At one $k\le3$. Contact there proves equality possible.`
    },
    "r9": {
      kind: "practice",
      problem: String.raw`How many ordered equality triples in Schur have sum $3$?`,
      answer: "4",
      solution: "The all-equal case and three placements of zero give four."
    },
    "r10": {
      kind: "practice",
      problem: String.raw`Minimize $(x-2)^2$ on $[3,5]$.`,
      answer: "1",
      solution: String.raw`The closest point is $3$, giving $1$.`
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Find the largest dot product of permutations of $1,2,4$ with $3,2,1$.`,
      answer: "17",
      solution: String.raw`Match in descending order for $12+4+1=17$.`
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Find the least product for a nonnegative triple of sum $7$ and pair sum $10$.`,
      answer: "0",
      solution: String.raw`Zero works with $2,5,0$ and is least.`
    },
    "h1": {
      kind: "practice",
      slug: "2024-smt-algebra-8",
      answer: "4sqrt(30)/5",
      hints: ["What scaling makes the same weights appear twice?"],
      solution: String.raw`Write $c_i$ for the coefficients and $S=\sum c_i^{-2}=30/576$. Put $t_i=c_i a_i\sqrt S$ and weights $w_i=c_i^{-2}/S$. The weighted mean square is one. By {{ref:means}} the weighted mean cube is at least one. The cost is this mean divided by $\sqrt S$, giving $4\sqrt{30}/5$, attained at all $t_i=1$.`
    },
    "h2": {
      kind: "practice",
      problem: String.raw`In {{ref:h1}} impose $a_1=0$. Find the minimum.`,
      answer: "24/sqrt(14)",
      hints: ["Which weights remain available?"],
      solution: String.raw`Drop the first term. The remaining reciprocal squares sum to $14/576$, giving $24/\sqrt{14}$ by the same argument, with the remaining entries proportional to the reciprocals.`
    },
    "h3": {
      kind: "practice",
      problem: String.raw`For positive integers of sum $20$ in three places with the first capped at $3$, minimize the sum of squares.`,
      answer: "154",
      hints: ["Which exchanges are still permitted?"],
      solution: String.raw`Fill the cap by exchanges. The remaining neighbors $8,9$ give $9+64+81=154$.`
    },
    "h4": {
      kind: "practice",
      problem: String.raw`For nonnegative entries of sum $6$ and pair sum $11$, maximize $27(r-6)^2$, where $r$ is the product.`,
      answer: "4",
      hints: ["Which polynomial has these entries as roots?"],
      solution: String.raw`The shifted cubic test gives $27(r-6)^2\le4$. Both endpoints were reconstructed in {{ref:e7}}.`
    },
    "h5": {
      kind: "practice",
      problem: String.raw`Prove $s^3+9r\ge4sp$ for nonnegative triples with sum $s$, pair sum $p$, product $r$.`,
      proof: true,
      solution: String.raw`The sum of cubes is $s^3-3sp+3r$ and the six mixed terms sum to $sp-3r$. Substitute in {{ref:schur}} for $t=1$ and collect.`
    },
    "m1": {
      kind: "practice",
      problem: String.raw`With the opening constraints maximize $r(12-r)$ over integer triples.`,
      answer: "36",
      solution: String.raw`Completing the square gives $36-(r-6)^2$. The feasible triple $1,2,3$ gives $36$.`
    },
    "m2": {
      kind: "practice",
      problem: String.raw`For $a,b\ge0$ and $a+2b=9$, minimize $a^3+2b^3$.`,
      answer: "81",
      solution: String.raw`The weighted mean is three. Equal inputs minimize by the power means, giving $81$.`
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
