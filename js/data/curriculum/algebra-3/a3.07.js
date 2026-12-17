// A3.7 · Advanced Summation, Products and Series — see curriculum/packets/A3.7.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.7"] = {
  title: "Advanced Summation, Products and Series",
  opening: { body: String.raw`Only the running totals $2,7,8$ are available. Can you weight the three original terms by $3,2,1$ without reconstructing them? The first term occurs in all three totals.

{{item:c1}}

### What you need

Partial sums (A3.4.3), finite differences (A3.3.3), geometric decay (A3.6.6) and inverse tangent (A2.19.2).` },
  sections: {
    "A3.7.1": { body: String.raw`__Builds on__ A3.4.3, A2.14.3, A2.19.2.

For $a_k=S_k-S_{k-1}$, separate the two sums and shift the second by one. Collect equal subscripts as in A3.4.3 to obtain

$$\begin{aligned}\sum_{k=m}^n w_ka_k&=w_nS_n-w_mS_{m-1}\\&+\sum_{k=m}^{n-1}(w_k-w_{k+1})S_k.\end{aligned}$$

{{item:e1}}

{{item:e2}}

For nonzero $b_j$, the product of $b_{k+1}/b_k$ from one to $n$ leaves $b_{n+1}/b_1$. Raising each factor to power $k$ leaves exponent $-1$ on each interior term, giving $b_{n+1}^n/(b_1\cdots b_n)$.

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.7.2": { body: String.raw`__Builds on__ A3.3.3, A3.7.1.

What polynomial has first difference $x$? Counting pairs gives $\binom{x+1}2-\binom x2=x$. Generally $\binom xj=x(x-1)\cdots(x-j+1)/j!$ with $\binom x0=1$. Pascal's identity for positive integer inputs extends by polynomial identity, so $\Delta\binom x{j+1}=\binom xj$. These polynomials span by subtracting leading terms in decreasing degree. Thus raising the lower index gives a polynomial __antidifference__, unique up to a constant by degree drop.

{{item:e3}}

{{item:e4}}

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.7.3": { body: String.raw`__Builds on__ A3.7.2.

Suppose $a_n=\sum_{k=0}^n\binom nk b_k$. We could recover the $b_k$ successively since the final coefficient is one. Is there a direct formula? The first recoveries are $b_0=a_0$, $b_1=a_1-a_0$, $b_2=a_2-2a_1+a_0$.

:::theorem inversion | Binomial inversion | binomial inversion
$$b_n=\sum_{k=0}^n(-1)^{n-k}\binom nk a_k.$$
:::

__Proof.__ Substitute the definition of $a_k$. In {{ref:fig:triangle}} sum by columns. Since $\binom nk\binom kj=\binom nj\binom{n-j}{k-j}$ by factorials, the coefficient of $b_j$ is $\binom nj(1-1)^{n-j}$ for $j<n$, hence zero. At $j=n$ the single term is one. $\square$

{{fig:triangle}}

{{item:e5}}

{{item:e6}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.7.4": { body: String.raw`__Builds on__ A3.6.2, A3.7.1.

Why keep a finite upper bound even for an infinite sum? Put $S_n=\sum_{k=1}^n kq^k$. Subtracting $qS_n$ leaves $q+\cdots+q^n-nq^{n+1}$. Thus for $q\ne1$,

$$(1-q)^2S_n=q-(n+1)q^{n+1}+nq^{n+2}.$$

For $0<|q|<1$, ratios of successive $n^d|q|^n$ equal $|q|(1+1/n)^d$. Expand by the binomial theorem. All terms after the constant total at most $|q|(2^d-1)/n$ for integer $d\ge0$. Eventually the ratio is at most $(1+|q|)/2<1$. Geometric decay now proves every polynomial tail vanishes. At zero this is immediate.

{{item:e7}}

{{item:e8}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.7.5": { body: String.raw`__Builds on__ A3.7.3, A2.20.4.

Can we pick out every third coefficient as cheaply as every second one? For $P(x)=\sum a_kx^k$, the half sum and half difference of $P(1),P(-1)$ give even and odd totals. For $\omega^3=1$, $\omega\ne1$, average $P(\omega^j)\omega^{-rj}$ for $j=0,1,2$. The multiplier on $a_k$ averages to one for $k\equiv r\pmod3$, zero otherwise since $1+\omega+\omega^2=0$. A3.9 extends this to any order.

{{item:e9}}

{{item:e10}}

{{item:c2}}

### Practice

{{item:p9}}

{{item:p10}}` },
    "A3.7.6": { body: String.raw`__Builds on__ A3.7.4.

### Second pass

The reciprocals of $1/2,1/5,1/8$ form an arithmetic progression. This defines a __harmonic progression__ when no term is zero. For $H_n=\sum_{j=1}^n1/j$, the difference $H_{2n}-H_n$ has $n$ terms between $1/(2n)$ and $1/(n+1)$. Cancelling only the first few terms would miss a contribution of at least half.

{{item:e11}}

{{item:e12}}

### Practice

{{item:p11}}

{{item:p12}}` },
  },
  close: { body: String.raw`### What this chapter established

A telescoping expression retains endpoints. {{ref:inversion}} cancels all but a diagonal. A geometric estimate licenses discarding a tail.

### Choosing a sum

Check for a short shift first. If a single changed datum affects many outputs, find its coefficient instead of recomputing every total.

### Where this goes next

A3.8 studies equally spaced angles and A3.9 recovers weighted coefficient classes.

### Reference cards

[[telescoping]] gives the basic cancellation. [[roots-of-unity]] explains the vanishing average.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: "Find the weighted sum.",
      answer: "17",
      solution: String.raw`Adding the totals counts each term the right number of times, giving $17$. Changing just the middle weight by one would add $7-2=5$.`
    },
    "e1": {
      kind: "example",
      problem: String.raw`Sum $k/(k+1)!$ and $k\cdot k!$ separately from one to $n$.`,
      title: "Two factorial weights",
      solution: String.raw`Write the first as $1/k!-1/(k+1)!$ and the second as $(k+1)!-k!$. Cancellation gives $1-1/(n+1)!$ and $(n+1)!-1$. The weight has become part of a difference.`
    },
    "e2": {
      kind: "example",
      problem: String.raw`Add $\arctan(2/k^2)$ from one through three.`,
      title: "A hidden shift of two",
      solution: String.raw`The tangent subtraction formula gives $\arctan(k+1)-\arctan(k-1)$ because the difference lies in $(0,\pi/2)$. The sum is $\arctan4+\arctan3-\pi/4$. Its tangent is $-9/2$ by addition, and the sum lies between zero and $\pi$. Thus it is $\pi-\arctan(9/2)$. A principal inverse alone loses $\pi$.`
    },
    "p1": {
      kind: "practice",
      problem: String.raw`Sum $k\cdot k!$ from $3$ to $6$.`,
      answer: "5034",
      solution: String.raw`The endpoints give $7!-3!=5034$.`
    },
    "p2": {
      kind: "practice",
      problem: String.raw`Compute $\prod_{k=1}^4((k+1)/k)^k$.`,
      answer: "625/24",
      solution: String.raw`The result is $5^4/4!=625/24$.`
    },
    "e3": {
      kind: "example",
      problem: String.raw`Sum $k^2$ from zero through $n-1$.`,
      title: "Reading initial differences",
      solution: String.raw`The values $0,1,4$ have initial differences $0,1,2$ of orders zero through two. Thus $k^2=\binom k1+2\binom k2$ by expansion. Raising both indices gives $\binom n2+2\binom n3$.`
    },
    "e4": {
      kind: "example",
      problem: String.raw`Solve $F(x+2)-F(x)=x$.`,
      title: "A longer step",
      solution: String.raw`Put $x=2u$. An antidifference for $2u$ is $u(u-1)$, giving $F=x(x-2)/4+C$. Substitution checks it. The nonzero step still drops degree by one.`
    },
    "p3": {
      kind: "practice",
      problem: String.raw`Sum $k^2$ for $0\le k<10$.`,
      answer: "285",
      solution: String.raw`The answer is $45+2(120)=285$.`
    },
    "p4": {
      kind: "practice",
      problem: String.raw`Sum $\binom k3$ for $2\le k\le9$.`,
      answer: "210",
      solution: String.raw`The lower boundary vanishes and $\binom{10}4=210$.`
    },
    "e5": {
      kind: "example",
      problem: String.raw`If $a_n=3^n$, recover $b_n$.`,
      title: "An endpoint matters",
      solution: String.raw`The alternating sum expands $(3-1)^n=2^n$. Starting at $k=1$ instead would lose $(-1)^na_0$.`
    },
    "e6": {
      kind: "example",
      problem: String.raw`Compare coefficients in the product of two geometric series with regrouping $\sum_{i,j\ge1}q^{ij}$ for $0<q<1$.`,
      title: "Grouping by products",
      solution: String.raw`In a product of ordinary series we group by $i+j$, a convolution. Here the coefficient of $q^m$ counts positive divisors of $m$ since $j=m/i$ (N1.4.1). Each count is at most $m$, so the discarded tail is bounded by $\sum_{m>N}mq^m$, shown to vanish in A3.7.4.`
    },
    "p5": {
      kind: "practice",
      problem: String.raw`Given $a_0,a_1,a_2=2,5,13$ respectively, find $b_2$.`,
      answer: "5",
      solution: String.raw`Inversion gives $13-10+2=5$.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`Find the coefficient of $q^{36}$ in the double series.`,
      answer: "9",
      solution: String.raw`The nine positive divisors of $36=2^2 3^2$ give nine.`
    },
    "e7": {
      kind: "example",
      problem: String.raw`Sum $k/2^k$ over $k\ge1$.`,
      title: "An infinite limit",
      solution: String.raw`The tail vanishes, leaving $q/(1-q)^2=2$. Dropping it for a finite sum would overcount.`
    },
    "e8": {
      kind: "example",
      problem: String.raw`Compare $q=1,-1$.`,
      title: "Two exceptions",
      solution: String.raw`At one the finite total is $n(n+1)/2$. At minus one successive pairs contribute one, so $S_{2m}=m$ and $S_{2m+1}=-m-1$. Neither converges.`
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Sum $k/3^k$ for $k\ge1$.`,
      answer: "3/4",
      solution: String.raw`The formula gives $(1/3)/(2/3)^2=3/4$.`
    },
    "p8": {
      kind: "practice",
      problem: String.raw`Find the tail of $k/2^k$ after $k=4$.`,
      answer: "3/8",
      solution: String.raw`Subtract $1/2+1/2+3/8+1/4$ from two to get $3/8$.`
    },
    "e9": {
      kind: "example",
      problem: String.raw`Find the odd coefficient sum in $(1+x)^8$.`,
      title: "A parity test",
      solution: String.raw`The evaluations are $256,0$, giving $128$. Symmetry alone pairs exponents of the same parity here.`
    },
    "e10": {
      kind: "example",
      problem: String.raw`Sum the coefficients with index one modulo three in $(1+x)^6$.`,
      title: "The phase chooses the class",
      solution: String.raw`Since $1+\omega=-\omega^2$, the two nontrivial evaluations are one. The phase gives $(64+\omega^2+\omega)/3=21$. Directly $6+15=21$ is quicker for this small degree.`
    },
    "c2": {
      kind: "checkpoint",
      q: "Omitting both phase factors selects which class?",
      choices: ["Zero", "One", "All"],
      answer: "A",
      solution: "Only multiples of three survive the unshifted average. The desired class one needs a shift of the exponent."
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Find the even coefficient sum of $(2+x)^4$.`,
      answer: "41",
      solution: String.raw`Half the sum of $81$ and $1$ gives $41$.`
    },
    "p10": {
      kind: "practice",
      problem: String.raw`For $(1+x)^9$ find the total at indices two modulo three.`,
      answer: "171",
      solution: String.raw`The relevant coefficients give $36+126+9=171$.`
    },
    "e11": {
      kind: "example",
      problem: String.raw`Find the product of $1-1/k^2$ from two through $n$.`,
      title: "Two boundaries",
      solution: String.raw`Factor each term into $(k-1)/k$ and $(k+1)/k$. The product is $(n+1)/(2n)$, exceeding its limit $1/2$ by exactly $1/(2n)$.`
    },
    "e12": {
      kind: "example",
      problem: String.raw`Replace $1/k^2$ by $1/k$.`,
      title: "A vanishing product",
      solution: String.raw`Only the first factor remains. The product is $1/n$ and tends to zero although each individual factor approaches one.`
    },
    "p11": {
      kind: "practice",
      problem: String.raw`Find the next harmonic term after $1/3,1/7$.`,
      answer: "1/11",
      solution: String.raw`The next reciprocal is $11$, giving $1/11$.`
    },
    "p12": {
      kind: "practice",
      problem: String.raw`Find the product of $1-1/k^2$ from $3$ through $9$.`,
      answer: "20/27",
      solution: String.raw`Divide $10/18$ by $3/4$ to get $20/27$.`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Sum $1/(k(k+1))$ from one to nine.`,
      answer: "9/10",
      solution: String.raw`Write $1/k-1/(k+1)$ to get $9/10$.`
    },
    "r2": {
      kind: "practice",
      problem: String.raw`Sum $k/(k+1)!$ from one through four.`,
      answer: "119/120",
      solution: String.raw`The endpoints give $1-1/120=119/120$.`
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Find $H_5-H_3$.`,
      answer: "9/20",
      solution: String.raw`Only $1/4+1/5=9/20$ remains.`
    },
    "r4": {
      kind: "practice",
      problem: String.raw`Find $\sum_{k=0}^6\binom k2$.`,
      answer: "35",
      solution: String.raw`Pascal gives $\binom73=35$.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Sum $(-1)^k k$ from one through $19$.`,
      answer: "-10",
      solution: String.raw`Nine pairs then $-19$ give $-10$.`
    },
    "r6": {
      kind: "practice",
      problem: String.raw`Find the coefficient of $x^6$ in $(1+x+\cdots+x^6)^2$.`,
      answer: "7",
      solution: "The first index can be zero through six, giving seven."
    },
    "r7": {
      kind: "practice",
      problem: String.raw`Sum $k/4^k$ over positive $k$.`,
      answer: "4/9",
      solution: String.raw`The infinite formula gives $4/9$.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`Find the product of $(j+2)/j$ from one through five.`,
      answer: "21",
      solution: String.raw`The endpoints give $6\cdot7/2=21$.`
    },
    "r9": {
      kind: "practice",
      problem: String.raw`Find the alternating coefficient sum of $(3+2x)^8$ starting positive.`,
      answer: "1",
      solution: String.raw`Evaluate at $-1$ for $1$.`
    },
    "r10": {
      kind: "practice",
      problem: String.raw`If $a_n=1$ for all $n$ in {{ref:inversion}}, find $b_5$.`,
      answer: "0",
      solution: "The alternating binomial sum vanishes."
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Find the coefficient of $q^{15}$ in $\sum_{i,j\ge1}q^{ij}$.`,
      answer: "4",
      solution: String.raw`The first index divides $15$, giving four possibilities.`
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Sum the odd coefficients of $(1+2x)^5$.`,
      answer: "122",
      solution: String.raw`Half the difference of $243,-1$ is $122$.`
    },
    "h1": {
      kind: "practice",
      problem: String.raw`For $a_n=4^n$ in {{ref:inversion}}, find $b_6$.`,
      answer: "729",
      solution: String.raw`The binomial expansion gives $3^6=729$.`
    },
    "h2": {
      kind: "practice",
      problem: String.raw`Find the exact sum of $k(k-1)/2^k$ over $k\ge1$.`,
      answer: "4",
      hints: ["What happens to a quadratic weight after shifting?"],
      solution: String.raw`Subtract half the shifted series from itself. The difference is $\sum_{k\ge2}2(k-1)/2^k=2$, so the sum is four. The polynomial tail estimate justifies the shift.`
    },
    "h3": {
      kind: "practice",
      problem: String.raw`A binomial transform has $a_0=0$ and $a_n=n2^{n-1}$ for positive $n$. Increase only $a_2$ by one. Find the new $b_7$.`,
      answer: "-14",
      hints: ["Which coefficient multiplies the single change?"],
      solution: String.raw`Originally $b_k=k$ by counting a subset and marking one element. Inversion adds $-\binom72=-21$ to seven, giving $-14$.`
    },
    "h4": {
      kind: "practice",
      problem: String.raw`Find the sum of coefficients of $(1+x)^{12}$ with indices divisible by three.`,
      answer: "1366",
      hints: ["Which powers coincide at a cube root of unity?"],
      solution: String.raw`Both nontrivial evaluations are one. Averaging gives $(4096+2)/3=1366$.`
    },
    "h5": {
      kind: "practice",
      slug: "2025-smt-algebra-9",
      answer: "(23-5sqrt(21))/10",
      hints: ["What relation connects three consecutive terms?"],
      solution: String.raw`Set $a_0=1$. A3.6.3 proves $a_{n+1}=5a_n-a_{n-1}$ with the correct branch and $a_n^2-a_{n-1}a_{n+1}=1$. Divide by $a_na_{n+1}$ and sum through $N$ to obtain $a_N/a_{N+1}-1/5$.

Let $r=(5+\sqrt{21})/2$. Substitution and the two initial values give $a_n=(r^{n+1}-r^{-n-1})/(r-r^{-1})$. Since $r>1$, the ratio tends to $1/r$. Subtracting $1/5$ gives $(23-5\sqrt{21})/10$.`
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Find the least $n\ge2$ for which $\prod_{k=2}^n(1-1/k^2)<51/100$.`,
      answer: "51",
      solution: String.raw`The error $1/(2n)$ must be less than $1/100$, first at $51$.`
    },
    "m2": {
      kind: "practice",
      problem: String.raw`Find $\sum_{k=1}^{10}k(1/k-1/(k+1))$.`,
      answer: "55991/27720",
      solution: String.raw`The summand is $1/(k+1)$. Summing from $2$ to $11$ gives $55991/27720$.`
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
