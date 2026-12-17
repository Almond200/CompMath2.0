// A3.6 · Advanced Recurrences and Discrete Dynamics — see curriculum/packets/A3.6.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.6"] = {
  title: "Advanced Recurrences and Discrete Dynamics",
  opening: { body: String.raw`Two sequences agree for five terms. Each follows a homogeneous linear recurrence of order at most three with constant coefficients from the start. Their rules may differ. Must the sixth terms agree?

{{item:c1}}

### What you need

Review nonhomogeneous recurrences (A2.10.3), finite differences (A3.3.3) and fixed points (A3.5.3).` },
  sections: {
    "A3.6.1": { body: String.raw`__Builds on__ A2.10.3, A2.9.2.

In $a_{n+1}=(n+1)a_n+b_n$ the inherited part grows by the same factor as a factorial. Can we make its coefficient one? For multiplier $c_n$, require $P_{n+1}=c_nP_n$ starting at $P_0=1$. Division gives

$$a_{n+1}/P_{n+1}-a_n/P_n=b_n/P_{n+1}.$$

Sum only across nonzero factors. When $c_j=0$ the equation forces $a_{j+1}=b_j$. Restart the product there.

{{item:e1}}

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.6.2": { body: String.raw`__Builds on__ A3.6.1, A3.3.3.

Let $E$ shift a sequence by one, so $(Ea)_n=a_{n+1}$. A monic polynomial $P$ of degree $d$ with $P(E)a=0$ gives the next term from the preceding $d$. Thus the first $d$ determine everything by induction.

What if the trial $r^n$ already solves the homogeneous equation? Direct subtraction gives

$$(E-r)(r^n F(n))=r^{n+1}\Delta F(n),$$

where $\Delta F(n)=F(n+1)-F(n)$. For $r\ne0$ a factor $E-r$ lowers positive polynomial degree by one. A different factor $E-s$ preserves it, multiplying the leading coefficient by $r-s$. Thus a forcing term $r^n$ times a degree $k$ polynomial requires trial degree $k+m$ when $r$ occurs $m$ times. Match the leading term and repeat on each lower power. Degrees below $m$ are free homogeneous terms.

{{item:e3}}

{{item:e4}}

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.6.3": { body: String.raw`__Builds on__ A3.5.3, A3.6.2.

The rule $a_{n+1}=(5a_n+\sqrt{21a_n^2+4})/2$ seems to forget $a_{n-1}$. Start $a_0=1,a_1=5$. The consecutive pair $u,v$ satisfies $u^2+v^2-5uv=1$. Fixing $v$, the possible neighbors are roots of $X^2-5vX+v^2-1$. One is $u$. The other is $5v-u$.

{{item:e5}}

{{item:e6}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.6.4": { body: String.raw`__Builds on__ A3.5.2, A2.21.5.

When does a repeated observation certify a period? A __state__ contains enough information to determine the next state. With $N$ states, among the first $N+1$ two coincide. All successors then agree in pairs. If the update is invertible, undo equal steps to get repetition from the start.

{{ref:fig:states}} shows addition of one modulo four.

{{fig:states}}

{{item:e7}}

{{item:e8}}

{{item:c2}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.6.5": { body: String.raw`__Builds on__ A3.6.2, A3.6.4, A2.14.3.

Observe just the sum of $2^n+n$ and $2^n-n$. Each needs a repeated root at one, but the sum merely doubles. How can cancellation be detected without a formula?

Write $F=\sum_{n\ge0}a_n z^n$ as a __formal power series__. Equality means equal coefficients. The coefficient of $z^n$ in a product is the finite sum $\sum_{j=0}^n a_j b_{n-j}$. Thus if $Q(0)=1$, $QF=P$ determines $a_n$ by subtracting known earlier terms from the coefficient of $P$. This defines division without convergence.

{{item:e9}}

:::theorem minimal | Least eventual order | reduced denominator
For a nonpolynomial series $F=P/Q$ in lowest terms with $Q(0)=1$, the least order of a homogeneous recurrence valid eventually is $\deg Q$.
:::

__Proof.__ Multiplication by $Q$ makes all coefficients beyond $\deg P$ zero, exactly the recurrence at indices $n>\deg P$ with $n\ge\deg Q$. Conversely any eventual recurrence gives a polynomial $D$ with constant term one such that $DF$ is polynomial. Thus $Q$ divides $DP$, hence $D$ by coprimality (A3.3.4). $\square$

{{item:e10}}

### Practice

{{item:p9}}

{{item:p10}}` },
    "A3.6.6": { body: String.raw`__Builds on__ A3.6.3, A3.6.5.

The rule $x\mapsto1-x$ fixes $1/2$. Starting anywhere else gives a two-cycle. A fixed point equation can suggest a limit but cannot prove one.

For $0<q<1$ write $1/q=1+d$. Then $q^n\le1/(1+nd)$ by expanding the power, so geometric errors vanish.

{{item:e11}}

{{item:e12}}

### Practice

{{item:p11}}

{{item:p12}}` },
  },
  close: { body: String.raw`### What this chapter established

The product of two recurrence polynomials controls a difference from the start only when both rules hold there. {{ref:minimal}} measures the eventual order.

### Choosing a state

Try to produce two hidden states having equal reports and different futures. Check where a normalization vanishes and where a growing term cancels.

### Where this goes next

A3.7 sums the reciprocal products from A3.6.3. A3.9 separates cyclic updates into independent components.

### Reference cards

[[linear-recurrence]] records the characteristic equation. [[matrix-power-diagonalizing]] describes repeated linear updates.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: String.raw`Begin $0,0,1$ and repeat the block. Find the sixth term.`,
      answer: "1",
      solution: String.raw`The second block also ends in $1$. Keep the first five entries for A3.6.2.`
    },
    "e1": {
      kind: "example",
      problem: String.raw`Solve $a_{n+1}=(n+1)a_n+(n+1)!$, $a_0=2$.`,
      title: "A constant increment",
      solution: String.raw`After division the increment is one. Thus $a_n=(n+2)n!$.`
    },
    "e2": {
      kind: "example",
      problem: String.raw`Solve $a_{n+1}=(n-2)a_n+3-n$ after step two.`,
      title: "A reset",
      solution: String.raw`A constant particular solution $1$ works. At $n=2$ the old value disappears and $a_3=1$, so all later terms are one. A single product starting at zero would divide by zero.`
    },
    "p1": {
      kind: "practice",
      problem: String.raw`Find $a_4$ for the first example with $a_0=1$.`,
      answer: "120",
      solution: String.raw`The normalized value is $5$, giving $120$.`
    },
    "p2": {
      kind: "practice",
      problem: String.raw`Find $a_5$ if $a_{n+1}=(n-4)a_n+n^2$.`,
      answer: "16",
      solution: String.raw`At four the multiplier vanishes. The answer is $16$.`
    },
    "e3": {
      kind: "example",
      problem: String.raw`Solve $a_{n+1}-2a_n=2^n$, $a_0=0$.`,
      title: "Resonance",
      solution: String.raw`Dividing by $2^{n+1}$ gives increment $1/2$. Thus $a_n=n2^{n-1}$, one degree beyond the forcing polynomial.`
    },
    "e4": {
      kind: "example",
      problem: "How many matching terms suffice in the opening?",
      title: "The sharp prefix",
      solution: String.raw`If the rules have polynomials $P,Q$, then $P(E)Q(E)$ kills both sequences since shifts commute. It kills their difference, with order at most six. Six initial zeros force all zeros. Five fail. Starting at $0,0,1$, compare $a_{n+3}=a_n$ with $b_{n+3}=2b_n$. Both continue $0,0$ then give $1,2$. For a shared rule its own order suffices.`
    },
    "p3": {
      kind: "practice",
      problem: String.raw`Find the order needed for $n^2 3^n$ alone.`,
      answer: "3",
      solution: "Three differences kill a quadratic, and other factors preserve degree, so three are necessary."
    },
    "p4": {
      kind: "practice",
      problem: "With two different monic rules of degree four sharing one linear factor, what order does their product divided by that factor have?",
      answer: "7",
      solution: String.raw`Both divide this polynomial, whose degree is $4+4-1=7$.`
    },
    "e5": {
      kind: "example",
      problem: "Why is the plus sign the forward step?",
      title: "A choice of root",
      solution: String.raw`For $0<u<v$, $5v-u>4v>v$. It is the larger root and restores the same relation with $v$. Induction gives growth forever and $a_{n+1}=5a_n-a_{n-1}$. The invariant alone would allow returning to $u$.`
    },
    "e6": {
      kind: "example",
      problem: String.raw`Compare $b_{n+1}=b_n/(1+b_n)$ for positive inputs.`,
      title: "No branch choice",
      solution: "Taking reciprocals gives translation, reversible on its image. Unlike the quadratic relation, it never offers a backward branch for a fixed positive input."
    },
    "p5": {
      kind: "practice",
      problem: String.raw`Find $a_3$.`,
      answer: "115",
      solution: String.raw`The next terms are $24$ and $115$.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`For $b_0=2$ find $b_5$.`,
      answer: "2/11",
      solution: String.raw`The reciprocal is $1/2+5$, giving $2/11$.`
    },
    "e7": {
      kind: "example",
      problem: "Observe only parity.",
      title: "A shorter period",
      solution: "The state period is four and the output period is two. An even state always gives an odd successor, so the output predicts itself."
    },
    "e8": {
      kind: "example",
      problem: "Instead report whether the state is zero.",
      title: "An insufficient observation",
      solution: "States one and three both report no. Only three is followed by yes. Equal reports need not give equal futures."
    },
    "c2": {
      kind: "checkpoint",
      q: "Does every finite deterministic rule repeat from the start?",
      choices: ["Yes", "No"],
      answer: "B",
      solution: String.raw`A repeated state proves eventual periodicity. Doubling modulo four sends $1$ to $2$ to $0$ and stays there. Without reversibility the first value may never return.`
    },
    "p7": {
      kind: "practice",
      problem: "Find the period of addition of six modulo fifteen.",
      answer: "5",
      solution: String.raw`The first positive $k$ with $15\mid6k$ is five.`
    },
    "p8": {
      kind: "practice",
      problem: String.raw`How many doublings from one modulo $32$ first give zero?`,
      answer: "5",
      solution: String.raw`The first power divisible by $32$ is $2^5$.`
    },
    "e9": {
      kind: "example",
      problem: String.raw`For $a_0=1,a_1=2$, $a_n=3a_{n-1}-2a_{n-2}$ find $F$.`,
      title: "Keeping initial terms",
      solution: String.raw`Subtract $3zF$ and add $2z^2F$. From degree two on nothing remains. The initial terms leave $1-z$, so cancellation gives $F=1/(1-2z)$. The actual order is one.`
    },
    "e10": {
      kind: "example",
      problem: "Add one to the initial term only.",
      title: "The starting index",
      solution: String.raw`The series becomes $(2-2z)/(1-2z)$. Doubling first works at index two. A polynomial alone has a zero tail of order zero. Given any prefix, two different polynomial continuations can agree on it before differing once. The opening induction fails because the product rule need not hold at the next index.`
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Find the least eventual order of $(1-z^2)/(1-z)^3$.`,
      answer: "2",
      solution: "One factor cancels, leaving denominator degree two."
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Find the first index from which doubling holds for $z^7+1/(1-2z)$.`,
      answer: "9",
      solution: String.raw`Multiplication by $1-2z$ leaves a last term at eight. The answer is nine.`
    },
    "e11": {
      kind: "example",
      problem: String.raw`Bound the error for $x_{n+1}=2x_n/(x_n+1)$ from $x_0=3$.`,
      title: "A contracting ratio",
      solution: String.raw`By A3.5.3, $(x_n-1)/x_n=(2/3)2^{-n}=u_n$. The denominator $1-u_n$ is at least $1/3$. Thus $|x_n-1|=u_n/(1-u_n)\le2\cdot2^{-n}$.`
    },
    "e12": {
      kind: "example",
      problem: String.raw`When does $a_n=A2^n+B(-1)^n$ converge?`,
      title: "An oscillating remainder",
      solution: String.raw`A nonzero $A$ produces unbounded magnitude since the second part is bounded. With $A=0$ the two subsequences agree only if $B=0$. Choosing $a_1=-a_0$ kills growth alone.`
    },
    "p11": {
      kind: "practice",
      problem: String.raw`Find $a_1$ to kill growth if $a_0=6$.`,
      answer: "-6",
      solution: String.raw`Only the alternating part remains, giving $-6$.`
    },
    "p12": {
      kind: "practice",
      problem: String.raw`For the first example find $x_3$.`,
      answer: "12/11",
      solution: String.raw`The ratio is $1/12$, so $x_3=12/11$.`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Find the fifth term of $1,2,4,\ldots$ under doubling.`,
      answer: "16",
      solution: String.raw`Four doublings give $16$.`
    },
    "r2": {
      kind: "practice",
      problem: String.raw`For $a_{n+1}=a_n+n$, $a_0=1$, find $a_5$.`,
      answer: "11",
      solution: String.raw`Add zero through four to one for $11$.`
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Find the period of $(-1)^n$.`,
      answer: "2",
      solution: "Consecutive signs differ and two steps agree, giving two."
    },
    "r4": {
      kind: "practice",
      problem: String.raw`What is the least eventual order for $3^n+2^n-3^n$?`,
      answer: "1",
      solution: String.raw`Only $2^n$ survives, so one.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Find the coefficient of $z^3$ in $(1+z)/(1-z)$.`,
      answer: "2",
      solution: "Each summand contributes one, giving two."
    },
    "r6": {
      kind: "practice",
      problem: String.raw`For $u=5,v=24$ find the larger neighbor in §3.`,
      answer: "115",
      solution: String.raw`It is $120-5=115$.`
    },
    "r7": {
      kind: "practice",
      problem: "Find the first return of one under multiplication by two modulo seven.",
      answer: "3",
      solution: String.raw`The residues $2,4,1$ take three steps.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`For $a_n=n2^n$ find $a_4-2a_3$.`,
      answer: "16",
      solution: String.raw`The difference is $2^4=16$.`
    },
    "r9": {
      kind: "practice",
      problem: String.raw`What is the least eventual order for $z+z^{20}$?`,
      answer: "0",
      solution: "The sequence ends, giving zero."
    },
    "r10": {
      kind: "practice",
      problem: "How many terms determine a sequence from a known monic recurrence of order five from the start, in general?",
      answer: "5",
      solution: "Five initial values suffice and can be chosen freely."
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Find the limit of $4+(-1/2)^n$.`,
      answer: "4",
      solution: "The magnitude of the error decays geometrically. The limit is four."
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Find the smallest positive period of $n^2$ modulo four.`,
      answer: "2",
      solution: "The outputs alternate zero and one, giving two."
    },
    "h1": {
      kind: "practice",
      problem: String.raw`Find the least eventual order of $2^n+n^2$.`,
      answer: "4",
      hints: ["What remains after three differences?"],
      solution: String.raw`The factors $E-2$ and $(E-1)^3$ suffice. Any annihilator must kill the exponential since polynomial growth cannot cancel it forever (apply three more differences), and must then kill the quadratic. The order is four.`
    },
    "h2": {
      kind: "practice",
      problem: String.raw`For $a_0=0$, $a_{n+1}=3a_n+3^n n$, find $a_5$.`,
      answer: "810",
      hints: ["What cancels the inherited multiplier?"],
      solution: String.raw`After scaling by $3^{n+1}$ add $n/3$ for $0\le n<5$. This gives $3^4\cdot10=810$.`
    },
    "h3": {
      kind: "practice",
      problem: String.raw`For $a_0=1,a_1=5,a_{n+1}=5a_n-a_{n-1}$ find $a_4a_2-a_3^2$.`,
      answer: "-1",
      solution: String.raw`The invariant gives $-1$ after rearrangement.`
    },
    "h4": {
      kind: "practice",
      problem: String.raw`Find the least eventual order of the coefficients of $(1-z^6)/(1-z^2)^3$.`,
      answer: "4",
      hints: ["Where can both polynomials vanish?"],
      solution: "At both signs of one the numerator has a simple zero. The reduced denominator has degree four."
    },
    "h5": {
      kind: "practice",
      problem: "Prove that no fixed prefix suffices for eventual order one even if both sequences are positive.",
      proof: true,
      solution: "Compare constant one with a sequence of ones switching permanently to two just beyond the prefix. Each eventually repeats, and neither eventually vanishes."
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Starting with $v_0=2$, $v_{n+1}=v_n/(1+v_n)$, find $1/v_{10}-1/v_2$.`,
      answer: "8",
      solution: "Reciprocals gain one per step, hence eight."
    },
    "m2": {
      kind: "practice",
      problem: String.raw`Find the least eventual order of $2^n+(-2)^n$.`,
      answer: "2",
      solution: "The two-step rule multiplies by four. Alternating zero and nonzero rules out order one, so two."
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
