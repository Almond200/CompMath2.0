// A3.7 · Advanced Summation, Products and Series — see curriculum/packets/A3.7.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.7"] = {
  title: "Advanced Summation, Products and Series",
  opening: { body: String.raw`A scoreboard has lost the scores of three rounds. It still shows the running totals $2,7,8$. The first round counts three times, the second twice and the last once. Can you calculate the weighted score without recovering any of the individual scores?

{{item:c1}}

Now the middle round should count four times. One way is to recover all the scores and begin again. How many entries on the scoreboard do we actually need to read to correct our answer?

The original calculation worked because of the pattern in the weights. Adding all the running totals gave the first score three appearances, the second two and the last one. A different set of weights will tell us how many copies of each running total to take, including when to subtract a copy.

In A2.14 we telescoped differences that were visible after partial fractions. Here a weight can prevent cancellation, create it, or leave a small term whose size matters. Keep track of the last index even when the eventual question is about an infinite sum.

### What you need

Partial sums (A3.4.3), finite differences (A3.3.3), geometric decay (A3.6.6) and inverse tangent (A2.19.2).` },
  sections: {
    "A3.7.1": { body: String.raw`Let $S_k=a_1+\cdots+a_k$ and $S_0=0$. Change just the middle weight in the opening from $2$ to $4$. The correction is $2a_2=2(S_2-S_1)=10$. Only the neighboring totals matter. In the general sum, each interior total receives a contribution from two neighboring weights.

{{item:first}}

__Summation by parts with a starting index.__ Replace $a_k$ by $S_k-S_{k-1}$. In the second sum set $j=k-1$, so its range is $m-1$ through $n-1$. The last term of the first sum and first term of the second are unpaired. The common indices give
$$\begin{aligned}\sum_{k=m}^n w_ka_k&=w_nS_n-w_mS_{m-1}\\&+\sum_{k=m}^{n-1}(w_k-w_{k+1})S_k.\end{aligned}$$
At $m=1$ the initial boundary vanishes. At $m=n$ the interior sum is empty, leaving exactly $w_ma_m$. These are useful checks on both signs.

__A longer gap.__ In $\sum_{k=m}^n w_k(b_k-b_{k+d})$ with $d>0$, extend $w_j$ by zero outside $[m,n]$. The coefficient of $b_j$ is $w_j-w_{j-d}$ for $m\le j\le n+d$. For constant weights only the first and last blocks survive. If the blocks overlap, their common terms cancel as well.

{{item:e1}}

{{item:gap}}

__Finding a difference of angles.__ A2.19.2 gives $\tan(A-B)=(u-v)/(1+uv)$ when $u=\tan A$, $v=\tan B$. To make the numerator $2$ try $u=k+1$, $v=k-1$. Their product is exactly $k^2-1$. Both angles are in $[0,\pi/2)$ and the first is larger. Therefore their difference is in the principal range, proving
$$\arctan(2/k^2)=\arctan(k+1)-\arctan(k-1).$$

{{item:e2}}

__Products.__ For nonzero $b_j$, the product of $b_{k+1}/b_k$ from $1$ to $n$ leaves $b_{n+1}/b_1$. Raise each factor to the power $k$ instead. An interior $b_j$ occurs with exponent $j-1$ above and $j$ below. Hence
$$\prod_{k=1}^n\left(\frac{b_{k+1}}{b_k}\right)^k=\frac{b_{n+1}^n}{b_1\cdots b_n}.$$
The weights changed perfect cancellation into a whole product of surviving factors.

### Practice

{{item:p1}}

{{item:p2}}

{{item:squares}}

{{item:angles}}` },
    "A3.7.2": { body: String.raw`What polynomial has first difference $x$? Counting pairs gives $\binom{x+1}2-\binom x2=x$. Generally $\binom xj=x(x-1)\cdots(x-j+1)/j!$ with $\binom x0=1$. Pascal's identity for positive integer inputs extends by polynomial identity, so $\Delta\binom x{j+1}=\binom xj$. These polynomials span by subtracting leading terms in decreasing degree. Thus raising the lower index gives a polynomial __antidifference__, unique up to a constant by degree drop.

__Read the coefficients directly.__ Write $P(x)=\sum_{j=0}^d c_j\binom xj$. Taking $i$ forward differences lowers each surviving index by $i$. At $x=0$ only the term originally indexed by $i$ survives, since $\binom00=1$ and $\binom0k=0$ for positive $k$. Thus $c_i=\Delta^iP(0)$. The left edge of a difference table gives every coefficient.

{{item:diff}}

{{item:e3}}

{{item:e4}}

__Where do the endpoints go?__ If $\Delta F(k)=P(k)$ then summing from $k=L$ through $U$ gives $F(U+1)-F(L)$. A polynomial solution is unique up to a constant because any two differ by a polynomial with zero first difference. For a step $h\ne0$, a leading term $cx^d$ gives difference $cdh x^{d-1}$ plus lower powers. This proves the same uniqueness for every nonzero step. Arbitrary functions could differ by a periodic term, as in A3.5.4.

### Practice

{{item:p3}}

{{item:cubes}}

{{item:p4}}` },
    "A3.7.3": { body: String.raw`Suppose $a_n=\sum_{k=0}^n\binom nk b_k$. We could recover the $b_k$ successively since the final coefficient is one. Is there a direct formula? The first recoveries are $b_0=a_0$, $b_1=a_1-a_0$, $b_2=a_2-2a_1+a_0$.

The alternating signs suggest a high difference. For small $n$ direct recursion is efficient. To find one late term we would prefer to bypass all the intermediate recoveries. Here is what has to cancel if that shortcut is to work.

:::theorem inversion | Binomial inversion | binomial inversion
$$b_n=\sum_{k=0}^n(-1)^{n-k}\binom nk a_k.$$
:::

__Proof.__ Substitute the definition of $a_k$. In {{ref:fig:triangle}} sum by columns. Since $\binom nk\binom kj=\binom nj\binom{n-j}{k-j}$ by factorials, the coefficient of $b_j$ is $\binom nj(1-1)^{n-j}$ for $j<n$, hence zero. At $j=n$ the single term is one. $\square$

{{fig:triangle}}

For a closer look at the diagonal, hold $j$ fixed. The choices are exactly $j\le k\le n$. The sign of a term is $(-1)^{n-k}$. Factoring out $\binom nj$ leaves the alternating binomial sum of order $n-j$. When $j=n$ the sum consists of a single positive term. This is why the last entry survives with coefficient one.

{{item:missing}}

{{item:e5}}

__Which diagonal?__ In a finite product $(\sum u_iq^i)(\sum v_jq^j)$ the coefficient of $q^n$ is $\sum_{i=0}^n u_i v_{n-i}$, the __convolution__ of the two lists. In a double sum, inspect the exponent before grouping. An exponent $ij$ leads to a different index set from $i+j$.

{{item:e6}}

### Practice

{{item:p5}}

{{item:recover}}

{{item:p6}}` },
    "A3.7.4": { body: String.raw`Why keep a finite upper bound even for an infinite sum? Put $S_n=\sum_{k=1}^n kq^k$. Subtracting $qS_n$ leaves $q+\cdots+q^n-nq^{n+1}$. Thus for $q\ne1$,

$$(1-q)^2S_n=q-(n+1)q^{n+1}+nq^{n+2}.$$

For $0<|q|<1$, ratios of successive $n^d|q|^n$ equal $|q|(1+1/n)^d$. Expand by the binomial theorem. All terms after the constant total at most $|q|(2^d-1)/n$ for integer $d\ge0$. Eventually the ratio is at most $(1+|q|)/2<1$. Geometric decay now proves every polynomial tail vanishes. At zero this is immediate.

__An actual error bound.__ In the preceding argument take $N$ large enough that $(2^d-1)\lvert q\rvert/N\le(1-\lvert q\rvert)/2$. Put $\rho=(1+\lvert q\rvert)/2$. For $n\ge N$ the absolute sum from $n$ onwards is bounded by the geometric series with first term $n^d\lvert q\rvert^n$ and ratio $\rho$. This bound is $n^d\lvert q\rvert^n/(1-\rho)$ and tends to zero. It justifies taking the limit of the finite formula as well as regrouping absolutely convergent tails.

{{item:tail}}

{{item:e7}}

{{item:e8}}

{{item:second}}

A polynomial weight of degree two required a linear weight after subtraction. The same reasoning works for higher powers. Multiplying by $1-q$ replaces consecutive coefficients by their first differences, so one degree disappears at each step.

### Practice

{{item:p7}}

{{item:geometric}}

{{item:p8}}` },
    "A3.7.5": { body: String.raw`In the row of coefficients of $(1+x)^7$, pairing the first and last entries matches an even index with an odd one. In $(1+x)^8$ the same pairing matches even with even. Does that mean the even and odd totals are different?

{{item:e9}}

__Make the unwanted terms cancel.__ For $P(x)=\sum a_kx^k$, evaluation at $1$ gives the sum of both classes. Evaluation at $-1$ gives their difference. Thus $(P(1)+P(-1))/2$ selects even indices and the half difference selects odd ones. This method uses no symmetry of the coefficients.

{{item:parity}}

For three classes use a nonreal cube root of unity $\omega$. The numbers $1,\omega,\omega^2$ sum to zero, and their powers repeat every three steps. In $P(1)+P(\omega)+P(\omega^2)$ the multiplier on $a_k$ is $1+\omega^k+\omega^{2k}$. Only multiples of three survive, each three times.

To keep indices congruent to $r$, we want that multiplier with $k-r$ in place of $k$. The powers depending on $r$ can be taken outside their evaluations. Thus the desired sum is
$$\frac{P(1)+\omega^{-r}P(\omega)+\omega^{-2r}P(\omega^2)}3.$$
This also explains the minus sign. A positive exponent would select $k\equiv-r$ instead. A3.9 proves the general version.

{{item:e10}}

{{item:c2}}

### Practice

{{item:p9}}

{{item:p10}}

{{item:residue}}` },
    "A3.7.6": { body: String.raw`A __harmonic progression__ is a sequence of nonzero terms whose reciprocals are in arithmetic progression. For example $1/2,1/5,1/8$ has reciprocal difference three. Solving for the middle term of $a,b,c$ gives $2/b=1/a+1/c$, hence $b=2ac/(a+c)$ provided $a+c\ne0$. If $a=-c$ no finite middle term works.

{{item:harmonic}}

__Small terms and long blocks.__ Write $H_n=1+1/2+\cdots+1/n$. In $H_{2n}-H_n$ each of the $n$ remaining terms lies between $1/(2n)$ and $1/(n+1)$. Thus
$$\frac12\le H_{2n}-H_n\le\frac n{n+1}.$$
Although each added term tends to zero, the whole block never does. Summing over $n=1,2,4,\ldots,2^{m-1}$ gives $H_{2^m}\ge1+m/2$. This proves divergence without estimating any logarithms.

__A product of near ones.__ Define an infinite product here by the limit of its finite partial products, allowing a zero limit. The question is about all factors together. Keep both ends of each telescoping chain until they have been multiplied.

{{item:e11}}

{{item:e12}}

One can also trap the error without knowing the exact product. For $0\le u_i\le1$, multiplying the inequality for the first $m-1$ factors by $1-u_m$ proves by induction that $\prod(1-u_i)\ge1-\sum u_i$. For $u_k=1/k^2$ beyond $n$, the sum through any $N$ is at most $\sum_{k=n+1}^N1/[k(k-1)]=1/n-1/N$. Thus the remaining factors decrease the current product by at most a fraction $1/n$ of its value.

### Practice

{{item:p11}}

{{item:p12}}

{{item:bound}}` },
  },
  close: { body: String.raw`### What this chapter established

The coefficients left after a shift are differences of weights. Writing the two index ranges before collecting terms gives the missing boundary contributions automatically. A difference table reverses this operation on polynomials. Alternating binomial coefficients reverse a triangular sum by canceling everything except its diagonal.

Infinite sums require control of the discarded part. A geometric comparison handles every fixed polynomial weight when the ratio has magnitude below one. A block of harmonic terms can remain large even though every term tends to zero.


### Signals to look for

1. Compare neighboring denominators and their difference. For factorials, first move the index into the factorial itself.
2. Before combining inverse tangents, locate the sum in an interval that distinguishes angles differing by $\pi$.
3. In a double sum write the allowed indices for one fixed output. A sum of indices suggests convolution, a product suggests divisors.
4. Check the discarded tail before taking a limit. For a coefficient class decide which powers should have multiplier one and which should vanish.


### Where this goes next

A3.8 returns to inverse angles and the correct interval for a recovered solution. In A3.9 the phase factors in a three-class sum become a general tool for extracting coefficients.

### Reference cards

[[telescoping]] gives the basic cancellation. [[roots-of-unity]] explains the vanishing average.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: "Find the weighted sum.",
      answer: "17",
      solution: String.raw`Adding the totals counts each term the right number of times, giving $17$. Changing just the middle weight by one would add $7-2=5$.`,
    },
    "e1": {
      kind: "example",
      problem: String.raw`Sum $k/(k+1)!$ and $k\cdot k!$ separately from one to $n$.`,
      title: "Two factorial weights",
      solution: String.raw`Write the first as $1/k!-1/(k+1)!$ and the second as $(k+1)!-k!$. Cancellation gives $1-1/(n+1)!$ and $(n+1)!-1$. The weight has become part of a difference.

To find the first decomposition, notice that $1/k!$ becomes $(k+1)/(k+1)!$ over the given denominator. Subtracting one copy of $1/(k+1)!$ leaves exactly the numerator $k$. In the second problem write $k=(k+1)-1$ before multiplying by $k!$. For $n=1$ both formulas agree with their single summands.`,
    },
    "e2": {
      kind: "example",
      problem: String.raw`Add $\arctan(2/k^2)$ from one through three.`,
      title: "A hidden shift of two",
      solution: String.raw`The first three differences are $\arctan2-0$, $\arctan3-\pi/4$ and $\arctan4-\arctan2$. Thus the answer is $\arctan3+\arctan4-\pi/4$.

The first two angles add to a number between $\pi/2$ and $\pi$ with tangent $(3+4)/(1-12)=-7/11$. Subtracting $\pi/4$ gives tangent $(-7/11-1)/(1-7/11)=-9/2$. The result is positive and below $\pi$, so the angle is $\pi-\arctan(9/2)$. A principal inverse tangent applied to $-9/2$ alone would return a negative number.`,
    },
    "p1": {
      kind: "practice",
      problem: String.raw`Sum $k\cdot k!$ from $3$ to $6$.`,
      answer: "5034",
      solution: String.raw`The endpoints give $7!-3!=5034$.`,
    },
    "p2": {
      kind: "practice",
      problem: String.raw`Compute $\prod_{k=1}^4((k+1)/k)^k$.`,
      answer: "625/24",
      solution: String.raw`The result is $5^4/4!=625/24$.`,
    },
    "e3": {
      kind: "example",
      problem: String.raw`Sum $k^2$ from zero through $n-1$.`,
      title: "Reading initial differences",
      solution: String.raw`The values $0,1,4$ have initial differences $0,1,2$ of orders zero through two. Thus $k^2=\binom k1+2\binom k2$ by expansion. Raising both indices gives $\binom n2+2\binom n3$.

Taking $n=3$ gives $0+1+4=5$, agreeing with $3+2$. Using $n-1$ in the final binomial coefficients would forget the last term, since a forward difference shifts the upper endpoint once.`,
    },
    "e4": {
      kind: "example",
      problem: String.raw`Find all polynomial solutions of $F(x+2)-F(x)=x$.`,
      title: "A longer step",
      solution: String.raw`Put $x=2u$. An antidifference for $2u$ is $u(u-1)$, giving $F=x(x-2)/4+C$. Substitution checks it. The nonzero step still drops degree by one.`,
    },
    "p3": {
      kind: "practice",
      problem: String.raw`Sum $k^2$ for $0\le k<10$.`,
      answer: "285",
      solution: String.raw`The answer is $45+2(120)=285$.`,
    },
    "p4": {
      kind: "practice",
      problem: String.raw`Sum $\binom k3$ for $2\le k\le9$.`,
      answer: "210",
      solution: String.raw`The lower boundary vanishes and $\binom{10}4=210$.`,
    },
    "e5": {
      kind: "example",
      problem: String.raw`If $a_n=3^n$, recover $b_n$.`,
      title: "An endpoint matters",
      solution: String.raw`The alternating sum expands $(3-1)^n=2^n$. Starting at $k=1$ instead would lose $(-1)^na_0$.

Direct recovery starts $1,3-1,9-1-2\cdot2$, or $1,2,4$. The pattern suggests powers of two, but the alternating expansion proves the pattern for all $n$. Conversely $\sum\binom nk2^k=3^n$ verifies the original relation.`,
    },
    "e6": {
      kind: "example",
      problem: String.raw`Compare coefficients in the product of two geometric series with regrouping $\sum_{i,j\ge1}q^{ij}$ for $0<q<1$.`,
      title: "Grouping by products",
      solution: String.raw`In a product of ordinary series we group by $i+j$, a convolution. Here the coefficient of $q^m$ counts positive divisors of $m$ since $j=m/i$ (N1.4.1). Each count is at most $m$, so the discarded tail is bounded by $\sum_{m>N}mq^m$, shown to vanish in A3.7.4.`,
    },
    "p5": {
      kind: "practice",
      problem: String.raw`Given $a_0=2$, $a_1=5$ and $a_2=13$ in {{ref:inversion}}, find $b_2$.`,
      answer: "5",
      solution: String.raw`Inversion gives $13-10+2=5$.`,
    },
    "p6": {
      kind: "practice",
      problem: String.raw`Find the coefficient of $q^{36}$ in the double series.`,
      answer: "9",
      solution: String.raw`The nine positive divisors of $36=2^2 3^2$ give nine.`,
    },
    "e7": {
      kind: "example",
      problem: String.raw`Sum $k/2^k$ over $k\ge1$.`,
      title: "An infinite limit",
      solution: String.raw`The tail vanishes, leaving $q/(1-q)^2=2$. Dropping it for a finite sum would overcount.`,
    },
    "e8": {
      kind: "example",
      problem: String.raw`Compare $q=1,-1$.`,
      title: "Two exceptions",
      solution: String.raw`At one the finite total is $n(n+1)/2$. At minus one successive pairs contribute one, so $S_{2m}=m$ and $S_{2m+1}=-m-1$. Neither converges.`,
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Sum $k/3^k$ for $k\ge1$.`,
      answer: "3/4",
      solution: String.raw`The formula gives $(1/3)/(2/3)^2=3/4$.`,
    },
    "p8": {
      kind: "practice",
      problem: String.raw`Find the least $n$ such that the tail of $\sum_{k\ge1}k/2^k$ after $n$ terms is below $1/20$.`,
      answer: "8",
      solution: String.raw`The error is $(n+2)/2^n$ by the finite formula. At seven it is $9/128>1/20$, and at eight $10/256<1/20$. Every term is positive so the error decreases, proving minimality.`,
    },
    "e9": {
      kind: "example",
      problem: String.raw`Find the odd coefficient sum in $(1+x)^8$.`,
      title: "A parity test",
      solution: String.raw`The evaluations are $256,0$, giving $128$. Symmetry alone pairs exponents of the same parity here.`,
    },
    "e10": {
      kind: "example",
      problem: String.raw`Sum the coefficients with index one modulo three in $(1+x)^6$.`,
      title: "The phase chooses the class",
      solution: String.raw`Since $1+\omega=-\omega^2$, the two nontrivial evaluations are one. The phase gives $(64+\omega^2+\omega)/3=21$. Directly $6+15=21$ is quicker for this small degree.`,
    },
    "c2": {
      kind: "checkpoint",
      q: "Omitting both phase factors selects which class?",
      choices: ["Zero", "One", "All"],
      answer: "A",
      solution: "Only multiples of three survive the unshifted average. The desired class one needs a shift of the exponent.",
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Find the even coefficient sum of $(2+x)^4$.`,
      answer: "41",
      solution: String.raw`Half the sum of $81$ and $1$ gives $41$.`,
    },
    "p10": {
      kind: "practice",
      problem: String.raw`For $(1+x)^9$ find the total at indices two modulo three.`,
      answer: "171",
      solution: String.raw`The relevant coefficients give $36+126+9=171$.`,
    },
    "e11": {
      kind: "example",
      problem: String.raw`Find the product of $1-1/k^2$ from two through $n$.`,
      title: "Two boundaries",
      solution: String.raw`Factor each term into $(k-1)/k$ and $(k+1)/k$. The product is $(n+1)/(2n)$, exceeding its limit $1/2$ by exactly $1/(2n)$.`,
    },
    "e12": {
      kind: "example",
      problem: String.raw`Replace $1/k^2$ by $1/k$.`,
      title: "A vanishing product",
      solution: String.raw`Only the first factor remains. The product is $1/n$ and tends to zero although each individual factor approaches one.`,
    },
    "p11": {
      kind: "practice",
      problem: String.raw`Find the next harmonic term after $1/3,1/7$.`,
      answer: "1/11",
      solution: String.raw`The next reciprocal is $11$, giving $1/11$.`,
    },
    "p12": {
      kind: "practice",
      problem: String.raw`Find the product of $1-1/k^2$ from $3$ through $9$.`,
      answer: "20/27",
      solution: String.raw`Divide $10/18$ by $3/4$ to get $20/27$.`,
    },
    "r2": {
      kind: "practice",
      problem: String.raw`Sum $k/(k+1)!$ from one through four.`,
      answer: "119/120",
      solution: String.raw`The endpoints give $1-1/120=119/120$.`,
    },
    "r4": {
      kind: "practice",
      problem: String.raw`Find $\sum_{k=0}^6\binom k2$.`,
      answer: "35",
      solution: String.raw`Pascal gives $\binom73=35$.`,
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Sum $(-1)^k k$ from one through $19$.`,
      answer: "-10",
      solution: String.raw`Nine pairs then $-19$ give $-10$.`,
    },
    "r6": {
      kind: "practice",
      problem: String.raw`Find the coefficient of $x^6$ in $(1+x+\cdots+x^6)^2$.`,
      answer: "7",
      solution: "The first index can be zero through six, giving seven.",
    },
    "r7": {
      kind: "practice",
      problem: String.raw`Sum $k/4^k$ over positive $k$.`,
      answer: "4/9",
      solution: String.raw`The infinite formula gives $4/9$.`,
    },
    "r8": {
      kind: "practice",
      problem: String.raw`Find the product of $(j+2)/j$ from one through five.`,
      answer: "21",
      solution: String.raw`The endpoints give $6\cdot7/2=21$.`,
    },
    "r9": {
      kind: "practice",
      problem: String.raw`Find the alternating coefficient sum of $(3+2x)^8$ starting positive.`,
      answer: "1",
      solution: String.raw`Evaluate at $-1$ for $1$.`,
    },
    "r10": {
      kind: "practice",
      problem: String.raw`If $a_n=1$ for all $n$ in {{ref:inversion}}, find $b_5$.`,
      answer: "0",
      solution: "The alternating binomial sum vanishes.",
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Find the coefficient of $q^{15}$ in $\sum_{i,j\ge1}q^{ij}$.`,
      answer: "4",
      solution: String.raw`The first index divides $15$, giving four possibilities.`,
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Sum the odd coefficients of $(1+2x)^5$.`,
      answer: "122",
      solution: String.raw`Half the difference of $243,-1$ is $122$.`,
    },
    "h1": {
      kind: "practice",
      problem: String.raw`For $a_n=4^n$ in {{ref:inversion}}, find $b_6$.`,
      answer: "729",
      solution: String.raw`The binomial expansion gives $3^6=729$.`,
    },
    "h2": {
      kind: "practice",
      problem: String.raw`Find the exact sum of $k(k-1)/2^k$ over $k\ge1$.`,
      answer: "4",
      hints: ["What happens to a quadratic weight after shifting?"],
      solution: String.raw`Subtract half the shifted series from itself. The difference is $\sum_{k\ge2}2(k-1)/2^k=2$, so the sum is four. The polynomial tail estimate justifies the shift.

For a direct finite check, put $B_N=\sum_{k=1}^N k(k-1)/2^k$. Then $B_N-B_N/2=\sum_{k=2}^N 2(k-1)/2^k-N(N-1)/2^{N+1}$. The last term tends to zero and the sum tends to $2$. Thus $B_N$ tends to $4$.`,
    },
    "h3": {
      kind: "practice",
      problem: String.raw`A binomial transform has $a_0=0$ and $a_n=n2^{n-1}$ for positive $n$. Increase only $a_2$ by one. Find the new $b_7$.`,
      answer: "-14",
      hints: ["Which coefficient multiplies the single change?"],
      solution: String.raw`Originally $b_k=k$ by counting a subset and marking one element. Inversion adds $-\binom72=-21$ to seven, giving $-14$.

To justify the unperturbed transform, there are $n$ choices for the marked member and $2^{n-1}$ choices for the others. Counting by the subset size gives $\sum_k k\binom nk$. The change in a single observation is therefore enough to compute the correction without reconstructing any earlier terms.`,
    },
    "h4": {
      kind: "practice",
      problem: String.raw`Find the sum of coefficients of $(1+x)^{12}$ with indices divisible by three.`,
      answer: "1366",
      hints: ["Which powers coincide at a cube root of unity?"],
      solution: String.raw`Both nontrivial evaluations are one. Averaging gives $(4096+2)/3=1366$.`,
    },
    "h5": {
      kind: "practice",
      slug: "2025-smt-algebra-9",
      answer: "(23-5sqrt(21))/10",
      hints: ["What relation connects three consecutive terms?"],
      solution: String.raw`Set $a_0=1$. A3.6.3 proves $a_{n+1}=5a_n-a_{n-1}$ with the correct branch and $a_n^2-a_{n-1}a_{n+1}=1$. Divide by $a_na_{n+1}$ and sum through $N$ to obtain $a_N/a_{N+1}-1/5$.

Let $r=(5+\sqrt{21})/2$. Substitution and the two initial values give $a_n=(r^{n+1}-r^{-n-1})/(r-r^{-1})$. Since $r>1$, the ratio tends to $1/r$. Subtracting $1/5$ gives $(23-5\sqrt{21})/10$.`,
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Find the least $n\ge2$ for which $\prod_{k=2}^n(1-1/k^2)<51/100$.`,
      answer: "51",
      solution: String.raw`The error $1/(2n)$ must be less than $1/100$, first at $51$.`,
    },
    "m2": {
      kind: "practice",
      problem: String.raw`Find $\sum_{k=1}^{10}k(1/k-1/(k+1))$.`,
      answer: "55991/27720",
      solution: String.raw`The summand is $1/(k+1)$. Summing from $2$ to $11$ gives $55991/27720$.`,
    },
    first: {
      kind: "checkpoint",
      q: String.raw`The running totals are $S_1=2,S_2=7,S_3=8$. Find $4a_2+3a_3$.`,
      answer: "23",
      solution: String.raw`This is $4(7-2)+3(8-7)=23$. Collecting totals gives $3S_3+S_2-4S_1$. Dropping the lower boundary would give $31$ because a first round that should count zero times would be counted four times.`,
    },
    gap: {
      kind: "example",
      slug: "2000-hmmt-february-advanced-topics-3",
      title: "Two boundary terms survive",
      solution: String.raw`The factors differ by two, so $1/[k(k+2)]=(1/k-1/(k+2))/2$. Through $N$ the sum is

$$\frac12\left(1+\frac12-\frac1{N+1}-\frac1{N+2}\right).$$

Both final terms tend to zero, giving $3/4$. Keeping just the very first and very last terms would have treated the gap as one and lost $1/4$ in the limit.`,
    },
    squares: {
      kind: "practice",
      slug: "2002-hmmt-february-algebra-8",
      answer: "224/225",
      solution: String.raw`The numerator $2k+1$ is the difference $(k+1)^2-k^2$. Each term is therefore $1/k^2-1/(k+1)^2$. The last numerator $29$ occurs at $k=14$, leaving $1-1/225=224/225$.`,
    },
    angles: {
      kind: "practice",
      problem: String.raw`Find the limit of $\sum_{k=1}^N\arctan(2/k^2)$. Explain why it exceeds $\pi/2$ although every term is acute.`,
      proof: true,
      hints: ["Which two angles at the upper boundary have no partners?"],
      solution: String.raw`Summing the angle differences leaves $\arctan N+\arctan(N+1)-\pi/4$. Both large angles approach $\pi/2$, since their complements are inverse tangents of reciprocals tending to zero. The limit is $3\pi/4$. Already the third partial sum has negative tangent and lies in $(0,\pi)$.`,
    },
    diff: {
      kind: "checkpoint",
      q: String.raw`For $P(x)=x^3$, what coefficient multiplies $\binom x2$ in its binomial expansion?`,
      answer: "6",
      solution: String.raw`The second difference at zero is $8-2\cdot1+0=6$. It is a coincidence that the third difference also equals $6$. The coefficient of $\binom x1$ is $1$.`,
    },
    cubes: {
      kind: "practice",
      problem: String.raw`Use forward differences to prove $\sum_{k=0}^{n-1}k^3=\binom n2^2$.`,
      proof: true,
      solution: String.raw`The successive rows beginning at $0,1,8,27$ are $1,7,19$, then $6,12$, then $6$. Thus the sum is $\binom n2+6\binom n3+6\binom n4$. To check the simplification, the difference of consecutive squares of the proposed answer is $(n(n+1)/2)^2-(n(n-1)/2)^2=n^3$, and both expressions start at zero.`,
    },
    missing: {
      kind: "checkpoint",
      q: String.raw`In the inverse sum for $b_3$, what contribution would be lost by starting at $k=1$ if $a_0=2$?`,
      answer: "-2",
      solution: String.raw`The $k=0$ term is $(-1)^3\binom30a_0=-2$. Omitting it makes the computed value two too large.`,
    },
    divisor: {
      kind: "practice",
      slug: "2011-pumac-division-a-number-theory-5",
      answer: "36",
      hints: ["What does the number of divisors count in an ordered pair?", "Can two finite square ranges enclose the required range of indices?"],
      solution: String.raw`Pair the positive integers $i,j$ by their product. Each $n$ has $d(n)$ such ordered pairs. For finite $N$ the sum over $ij\le N$ lies between the sums on the squares $i,j\le\lfloor\sqrt N\rfloor$ and $i,j\le N$, since every term $1/(ij)^2$ is positive. Both bounds tend to $(\pi^2/6)^2$. Thus $p(x)=x^4/36$ by the stated uniqueness, and $p(6)=36$.`,
    },
    tail: {
      kind: "checkpoint",
      q: String.raw`What part of $\sum_{k\ge1}k/2^k$ remains after the first four terms?`,
      answer: "3/8",
      solution: String.raw`At $q=1/2$ the finite formula simplifies to $S_n=2-(n+2)/2^n$. The discarded quantity at $n=4$ is $6/16=3/8$.`,
    },
    second: {
      kind: "example",
      slug: "2015-lehigh-math-contest-24",
      title: "A second difference of weights",
      solution: String.raw`Put $q=1/3$ and $A=\sum_{n\ge1}n^2q^{n-1}$. Subtracting $qA$ leaves the coefficient $n^2-(n-1)^2=2n-1$ at $q^{n-1}$. The tail bound above justifies both sums. Thus

$$(1-q)A=\frac2{(1-q)^2}-\frac1{1-q}.$$

Hence $A=(1+q)/(1-q)^3=9/2$. The first three terms already add to $10/3$, a check on the size.`,
    },
    geometric: {
      kind: "practice",
      slug: "2016-aime-i-1",
      answer: "336",
      solution: String.raw`Since $\lvert a\rvert<1$, the two series sum to $12/(1-a)$ and $12/(1+a)$. Their sum is $24/(1-a^2)$ and their product $144/(1-a^2)$. The sum is therefore one sixth of the product, or $336$. Either sign of $a$ gives the same result.`,
    },
    parity: {
      kind: "checkpoint",
      q: String.raw`The sum of all coefficients of $P$ is $18$ and $P(-1)=8$. Find the sum at odd indices.`,
      answer: "5",
      solution: String.raw`Subtracting the second evaluation from the first counts odd coefficients twice. Thus the sum is $(18-8)/2=5$.`,
    },
    residue: {
      kind: "practice",
      problem: String.raw`Show that the three residue totals of $(1+x+x^2)^n$ are equal for every positive integer $n$. What happens for $n=0$?`,
      proof: true,
      solution: String.raw`At $\omega$ and $\omega^2$ the polynomial vanishes for $n>0$. At one it is $3^n$, so every total is $3^{n-1}$. At $n=0$ the polynomial is identically one, including at both nonreal cube roots. The totals become $1,0,0$.`,
    },
    harmonic: {
      kind: "checkpoint",
      q: String.raw`The first and third terms of a harmonic progression are $2$ and $6$. Find the middle term.`,
      answer: "3",
      solution: String.raw`The middle reciprocal is $(1/2+1/6)/2=1/3$. Thus the middle term is $3$. The arithmetic mean $4$ belongs to a different progression.`,
    },
    bound: {
      kind: "practice",
      problem: String.raw`For integers $N>n\ge2$ prove $0<1-\prod_{k=n+1}^N(1-1/k^2)<1/n$. Then find its limit for fixed $n$ as $N$ increases.`,
      proof: true,
      solution: String.raw`The two chains give $n(N+1)/[(n+1)N]$. Subtracting from one leaves $(N-n)/[(n+1)N]$, positive and strictly below $1/(n+1)$. It approaches $1/(n+1)$ as $N$ increases. The general estimate by a sum was enough for the bound but did not identify the limit.`,
    },
    weighted: {
      kind: "practice",
      problem: String.raw`Find a closed form for $\prod_{k=2}^n(1-1/k^2)^k$ and its limit. Why does the unweighted product have a different limit?`,
      proof: true,
      hints: ["Count the exponent on each interior integer first.", "How can the binomial theorem give a uniform bound?"],
      solution: String.raw`Separate $(k-1)^k(k+1)^k/k^{2k}$. At interior $j$ the exponent is $(j-1)+(j+1)-2j=0$. At $2$ the missing $k=1$ term leaves exponent $-1$, and at $n,n+1$ the exponents are $-n-1,n$. Thus the product is $(1+1/n)^n/(2n)$, also correct at $n=2$ by substitution. Its numerator is at most $\sum_{j=0}^n1/j!<3$ by the binomial theorem and $j!\ge2^{j-1}$ for $j\ge1$. The limit is zero. Without the weights there is no residual factor $1/n$ outside the bounded power.`,
    },
    recover: {
      kind: "practice",
      problem: String.raw`For $a_n=\sum_{j=0}^n\binom nj b_j$, suppose $a_j=0$ except at $j=3$, where $a_3=1$. Find $b_n$ and check by substituting it back.`,
      proof: true,
      solution: String.raw`Inversion gives zero for $n<3$ and $(-1)^{n-3}\binom n3$ otherwise. Substitution leaves $\binom n3\sum_{k=3}^n(-1)^{k-3}\binom{n-3}{k-3}$. This equals one for $n=3$ and vanishes for $n>3$, as required.`,
    },
  },
  review: {
    title: "Review Problems",
    items: ["r2", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12", "h1", "h4", "m1", "m2"],
  },
  challenge: {
    title: "Challenge Problems",
    items: ["h2", "h3", "divisor", "weighted", "h5"],
  },
};
