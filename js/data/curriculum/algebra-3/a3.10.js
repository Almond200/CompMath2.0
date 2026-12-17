// A3.10 · Algebraic Synthesis: Late AIME and Beyond — see curriculum/packets/A3.10.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.10"] = {
  title: "Algebraic Synthesis: Late AIME and Beyond",
  opening: { body: String.raw`Two polynomials agree at all four vertices of the inner square in {{ref:fig:samples}}. Must their coefficient sums agree? Must their constant terms agree? Change the question before you change the degree.

{{fig:samples}}

{{item:c1}}

### What you need

Use the inverse average (A3.9.3), polynomial remainders (A3.3.4), feasible intervals (A3.4.5) and the middle-angle estimate (A3.8.2).` },
  sections: {
    "A3.10.1": { body: String.raw`__Builds on__ A3.9.3, A3.3.4.

Write $P=\sum_{k=0}^d a_k x^k$. A measurement of $P(1)$ alone gives $\sum a_k$. A measurement at $-1$ also gives the alternating sum. This suggests testing the weights of the requested expression.

:::theorem criterion | Which linear statistics are determined? | linear statistic
Samples at all $n$th roots of unity determine $\sum w_k a_k$ for every $P$ of degree at most $d$ exactly when the weights agree on indices congruent modulo $n$ within $0,\ldots,d$.
:::

__Proof.__ Adding $x^{k+n}-x^k$ whenever $k+n\le d$ preserves the samples. Hence the weights must match. Conversely A3.9.3 gives the coefficient sum in each class. Multiply it by its common weight and add. These differences account for every ambiguity. Subtract multiples of $x^k-x^{k-n}$ from highest degree downward until the difference between two candidates has degree below $n$. Its $n$ zeros force it to vanish. $\square$

{{item:e1}}

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.10.2": { body: String.raw`__Builds on__ A3.10.1, A3.6.5.

For the outer square of {{ref:fig:samples}} divide each class reading by $2^j$. Through degree seven the two equations in class $j$ now have left sides $a_j+a_{j+4}$ and $a_j+16a_{j+4}$. At general nonzero scale $c$ and order $n$ the determinant is $c^n-1$. A different radius works. A rotation by one vertex gives no new data.

{{item:e3}}

{{item:e4}}

{{item:c2}}

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.10.3": { body: String.raw`__Builds on__ A3.4.5, A3.8.3, A3.2.4.

A solver clears a denominator, counts a repeated root twice, and reports two solutions. The number matches the key. What would convince you the reasoning works?

{{item:e5}}

{{item:e6}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.10.4": { body: String.raw`__Builds on__ A3.10.2, A3.10.3, A3.5.2.

Try the next two questions without a clock. Before calculating, write two possible starts and identify which will settle existence sooner.

{{item:e7}}

{{item:e8}}

On a second reading, allow six minutes for the following three questions together. Start with whichever has the shortest complete argument. After a day, return to a missed question without the solution and change the representation.

### Practice

{{item:p7}}

{{item:p8}}

{{item:p9}}` },
    "A3.10.5": { body: String.raw`__Builds on__ A3.10.4.

### Second pass

After each solution write one sentence about what suggested your first step. Change positivity or integrality and test the same argument again.

{{item:e9}}

{{item:e10}}

{{fig:levels}}

### Practice

{{item:p10}}

{{item:p11}}` },
  },
  close: { body: String.raw`### What this chapter established

{{ref:criterion}} turns a uniqueness question into a comparison of weights. To disprove uniqueness, give two objects with exactly the same measurements and different targets.

### Choosing a first step

Try a direct evaluation before reconstruction. When counting, compute the overlap and recover the partners of every projected value.

### Where this goes next

Take the Mixed Problems without a clock. In the volume review decide anew whether to recover all the data, bound the target or construct a counterexample.

### Reference cards

[[root-transformations]] records the change of variable. [[linear-elimination]] explains how a new equation separates two unknowns.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: "How many different values can the coefficient sum have if the four readings are fixed and feasible?",
      answer: "1",
      solution: String.raw`Exactly one. The sum is the reading at $1$. Yet adding $x^4-1$ changes the constant term while leaving the readings unchanged.`
    },
    "e1": {
      kind: "example",
      problem: String.raw`Does the inner square in {{ref:fig:samples}} determine $\sum k a_k$ through degree seven?`,
      title: "One witness suffices",
      solution: String.raw`The zero polynomial and $x^4-1$ agree at every sample but give $0,4$. No interpolation is needed.`
    },
    "e2": {
      kind: "example",
      problem: String.raw`What about $\sum(-1)^k a_k$?`,
      title: "Read a single sample",
      solution: String.raw`The weights repeat every two places, hence every four. Even quicker, the requested value is $P(-1)$.`
    },
    "p1": {
      kind: "practice",
      problem: "For degree at most ten, how many independent class totals do fourth roots give?",
      answer: "4",
      solution: "Four. Each is recoverable and each can vary alone by adding a monomial of degree below four."
    },
    "p2": {
      kind: "practice",
      problem: String.raw`Find the change in $\sum k^2a_k$ on adding $x^9-x^3$.`,
      answer: "72",
      solution: String.raw`The samples of order six stay fixed but the target increases by $81-9=72$.`
    },
    "e3": {
      kind: "example",
      problem: String.raw`The two normalized totals are $7,52$. Recover the higher coefficient.`,
      title: "Separating two entries",
      solution: String.raw`Subtract to get $15a_{j+4}=45$, hence $3$. The lower coefficient is $4$.`
    },
    "e4": {
      kind: "example",
      problem: String.raw`Now a class contains three coefficients $a,b,c$ in arithmetic progression. The totals are $a+b+c=12$, $a+2b+4c=34$. Recover them.`,
      title: "Testing independence",
      solution: String.raw`The recurrence $a-2b+c=0$ fixes $b=4$. Now $a+c=8$ and $a+4c=26$, giving $a=2,c=6$. Replacing the recurrence by another copy of the first equation leaves the perturbation $(2,-3,1)$ invisible.`
    },
    "c2": {
      kind: "checkpoint",
      q: String.raw`Would replacing the outer scale two by $-1$ separate two coefficients for order four?`,
      choices: ["Yes", "No"],
      answer: "B",
      solution: "Its fourth power is one. Changed signs do not supply a second equation within the same class."
    },
    "p3": {
      kind: "practice",
      problem: String.raw`For order three, normalized totals at scales one and two are $4,18$. Find the higher of two coefficients by index.`,
      answer: "2",
      solution: String.raw`Subtract to get $7b=14$, so $b=2$.`
    },
    "p4": {
      kind: "practice",
      problem: "At order four how many different complex scales give the same samples as a set of inputs as scale one?",
      answer: "4",
      solution: String.raw`Exactly the four fourth roots, since $c^4=1$ is required and sufficient.`
    },
    "e5": {
      kind: "example",
      problem: String.raw`Audit the count for $y^2=x$, $(x-1)^2=0$.`,
      title: "A correct answer by accident",
      solution: String.raw`Counting the repeated $x$ twice accidentally gives two. The actual reason is that the only $x$ is one and its partners are $\pm1$. Replace the second equation by $x^2=0$. Now the sole partner is zero and that same reasoning gives twice the correct count.`
    },
    "e6": {
      kind: "example",
      problem: String.raw`Count angles in $[0,2\pi)$ with $\sin x/(1+\cos x)=1$.`,
      title: "Putting the pole back on the checklist",
      solution: String.raw`The parameter is $t=1$, giving $x=\pi/2$. Clearing produces $\pi$ too, where division fails. By contrast the equation $\sin x=1+\cos x$ accepts both. The inverse substitution explains the change.`
    },
    "p5": {
      kind: "practice",
      problem: String.raw`How many pairs satisfy $y^2=x-1$, $(x-1)^2=0$?`,
      answer: "1",
      solution: String.raw`At $x=1$ the partner is zero, giving one.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`Find the greatest possible $xy$ if $x+y=8$, $x\le3$ for real $x,y$.`,
      answer: "15",
      solution: String.raw`The gap $15-xy=(3-x)(5-x)$ is nonnegative. The pair $3,5$ attains $15$.`
    },
    "e7": {
      kind: "example",
      problem: String.raw`Can the permutation $(1\,2)(3\,4\,5\,6)$ be a square?`,
      title: "A short obstruction",
      solution: "Listing candidate permutations could work. Inspecting cycle lengths immediately finds a single cycle of length two and another unpaired length four. No square exists."
    },
    "e8": {
      kind: "example",
      problem: String.raw`Under $x+y=10$, $x,y\ge0$, find the largest $k$ with $xy=k$ possible.`,
      title: "Two feasible starts",
      solution: String.raw`A discriminant gives $100-4k\ge0$, but completing the square gives $25-(x-5)^2$ and the attaining pair in one line. Both give $25$.`
    },
    "p7": {
      kind: "practice",
      problem: "How many square roots does a specified transposition have on five symbols?",
      answer: "0",
      solution: "One two-cycle has no partner, so zero."
    },
    "p8": {
      kind: "practice",
      problem: String.raw`For $x>0$ find the smallest feasible $t=x+9/x$.`,
      answer: "6",
      solution: String.raw`AM–GM gives six at $x=3$.`
    },
    "p9": {
      kind: "practice",
      problem: String.raw`If $P(1)=13$ and $P(-1)=5$, find the sum of its odd coefficients.`,
      answer: "4",
      solution: "Subtract and halve for four."
    },
    "e9": {
      kind: "example",
      problem: String.raw`How many nonnegative integer triples of sum $12$ have $(a-4)(b-4)(c-4)=0$?`,
      title: "Counting the overlap",
      solution: String.raw`Choosing a fixed coordinate leaves nine choices for the other two. Any overlap forces all three to be four. Count the common triple once for $3(9-1)+1=25$. With real entries each branch would be a continuum.`
    },
    "e10": {
      kind: "example",
      problem: String.raw`For which $k$ does $(x^2+1)/x=k$ have two positive solutions?`,
      title: "Counting intersections",
      solution: String.raw`The horizontal line in {{ref:fig:levels}} meets the curve twice exactly for $k>2$. Algebraically the discriminant is positive and the roots have positive sum and product. At two the roots coincide. Dropping positivity also permits $k<-2$.`
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Count nonnegative integer triples of sum $15$ with at least one entry equal to five.`,
      answer: "31",
      solution: String.raw`Each of three branches has eleven triples and all share the center. The count is $33-2=31$.`
    },
    "p11": {
      kind: "practice",
      problem: String.raw`For positive $x,y,z$ of sum $12$, the inequalities $x-yz<y-zx<z-xy$ hold. How many integer triples work?`,
      answer: "7",
      solution: String.raw`Factoring gives $(x-y)(1+z)<0$ and $(y-z)(1+x)<0$. Thus $x<y<z$. For $x=1,2,3$ the possible $y$ are respectively $2$ through $5$, $3$ through $4$, and $4$. These give seven triples. See {{ref:fig:order}}.

{{fig:order}}`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Find $P(1)$ if the coefficients of $P$ sum to $17$.`,
      answer: "17",
      solution: String.raw`Each power is one, giving $17$.`
    },
    "r2": {
      kind: "practice",
      problem: String.raw`Find the change in the constant term on adding $3(x^4-1)$.`,
      answer: "-3",
      solution: String.raw`The change is $-3$.`
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Count the orders of $0,0,5$.`,
      answer: "3",
      solution: "Place the five in any of three positions."
    },
    "r4": {
      kind: "practice",
      problem: String.raw`For $x+1/x=5$ find the sum of the two squares of the roots.`,
      answer: "23",
      solution: String.raw`Their product is one, giving $25-2=23$.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Count real solutions to $(x^2-4)/(x-2)=4$.`,
      answer: "0",
      solution: "The simplified candidate is the excluded two. There are none."
    },
    "r6": {
      kind: "practice",
      problem: String.raw`For $P(1)=10$, $P(-1)=4$ find the even coefficient total.`,
      answer: "7",
      solution: "Half the sum gives seven."
    },
    "r7": {
      kind: "practice",
      problem: "Find the smallest degree of a nonzero polynomial vanishing at all fifth roots of unity.",
      answer: "5",
      solution: String.raw`Five roots require degree five and $x^5-1$ works.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`For $x^2+y^2=25$, $xy=-12$, find $|x+y|$.`,
      answer: "1",
      solution: String.raw`The square is one, attained at $3,-4$, giving one.`
    },
    "r9": {
      kind: "practice",
      problem: String.raw`Find the number of distinct cosines of angles $2\pi j/7$ for integer $j$.`,
      answer: "4",
      solution: "Pair opposite indices modulo seven and keep zero once, giving four."
    },
    "r10": {
      kind: "practice",
      problem: String.raw`Find the least nonnegative integer $k$ for which $x^2-kx+8=0$ has a positive root.`,
      answer: "6",
      solution: String.raw`The discriminant gives $k^2\ge32$. Six works, with roots $2,4$.`
    },
    "r11": {
      kind: "practice",
      problem: String.raw`How many ordered positive triples are permutations of the roots of $X^3-6X^2+11X-6$?`,
      answer: "6",
      solution: String.raw`The roots $1,2,3$ are distinct, giving six.`
    },
    "r12": {
      kind: "practice",
      problem: String.raw`For $a+b=11,a+9b=43$, find $a-b$.`,
      answer: "3",
      solution: String.raw`Subtraction gives $b=4$, then $a=7$ and the answer is $3$.`
    },
    "h1": {
      kind: "practice",
      problem: "For degree at most eight, samples at fourth roots and twice those roots all vanish. If the leading degree-eight coefficient is one, find the constant.",
      answer: "16",
      hints: ["How much degree remains after the known zeros?"],
      solution: String.raw`Eight distinct prescribed zeros force $(x^4-1)(x^4-16)$ by monicity, giving $16$.`
    },
    "h2": {
      kind: "practice",
      problem: String.raw`For the same two sets of zeros allow degree nine and keep the coefficient of $x^8$ equal to one. Must the constant stay fixed?`,
      proof: true,
      solution: String.raw`Yes. Multiply $(x^4-1)(x^4-16)$ by $ax+b$. The coefficient of degree eight is $b$, so $b=1$ and the constant stays $16$.`
    },
    "h3": {
      kind: "practice",
      slug: "2024-aime-ii-11",
      answer: "601",
      hints: ["What happens at the equal triple?"],
      solution: String.raw`Write $p=ab+bc+ca$ and $r=abc$. The six terms sum to $300p-3r$, so $100p-r=2000000$. Expansion now gives $(a-100)(b-100)(c-100)=0$. The steps reverse. Each fixed coordinate leaves $201$ pairs. Two fixed coordinates force the common triple. Thus $3\cdot201-2=601$.`
    },
    "h4": {
      kind: "practice",
      slug: "2025-aime-i-12",
      answer: "510",
      hints: ["Which translations turn both differences into products?"],
      solution: String.raw`Set $a=x+1,b=y+1,c=z+1$. Then $a+b+c=78$ and $(a-b)c<0,(b-c)a<0$. If both $a,c$ are positive, we obtain $0<a<b<c$. Both negative would force $a>b>c$ all negative. If $a>0>c$, take $b<c<0$ freely and recover $a$. If $a<0<c$, we require $b>c$. Take $c=1$ and let $a$ decrease without bound. Both mixed regions are unbounded. Neither $a$ nor $c$ can vanish.

In {{ref:fig:region}} the positive triangle has side $78\sqrt2$ by coordinate differences. Permutations divide its area equally among six strict orders, with boundaries of zero area. One sixth is $78^2\sqrt3/12=507\sqrt3$, giving $510$.

{{fig:region}}`
    },
    "h5": {
      kind: "practice",
      slug: "2025-pumac-division-a-algebra-5",
      answer: "1013",
      hints: ["How close are the two middle angles to a right angle?"],
      solution: String.raw`Composition gives $T_m$ with $m=2^N$. For $N=1$ the roots $1,-1/2$ have median $1/4$. For $N\ge2$ A3.8.2 interleaves the two angle families and proves that the median magnitude lies strictly between $1/(2m^2)$ and $2/m^2$. Through $N=1012$ the lower bound is at least $2^{-2025}$. At $1013$ the upper bound equals that threshold, so strictness gives the first success, $1013$. See {{ref:fig:median}}.

{{fig:median}}`
    },
    "m1": {
      kind: "practice",
      problem: String.raw`A monic quartic has the same values as $x^2$ at each fourth root of unity. Find the product of its real roots.`,
      answer: "(1-sqrt(5))/2",
      solution: String.raw`The difference is monic with four specified zeros, so the polynomial is $x^4+x^2-1$. Only one root of $u^2+u-1=0$ is positive. Its two square roots multiply to $(1-\sqrt5)/2$.`
    },
    "m2": {
      kind: "practice",
      problem: String.raw`An update replaces $u$ by $2u+1$. Find the sum of the first five outputs from $u=0$.`,
      answer: "57",
      solution: String.raw`Adding one turns each update into doubling. The outputs are $2^k-1$ for $1\le k\le5$, totaling $62-5=57$.`
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
