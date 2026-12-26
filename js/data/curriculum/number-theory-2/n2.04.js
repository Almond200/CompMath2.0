// New curriculum, Number Theory II, Chapter N2.4: Euler's Totient Function and Arithmetic Functions
// (number-theory-2/N2.4). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.4.md
// (batch plan: curriculum/batches/B20-number-theory-ii-powers-and-units.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_04.py (direct counting and search); the figure by figures/n2_04.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.4"] = {
  title: "Euler's Totient Function and Arithmetic Functions",
  opening: {
    body: String.raw`{{item:open-36}}

Counting them one by one works, but there is a faster way. A number shares a factor with $36=2^2\cdot3^2$ exactly when it is divisible by $2$ or by $3$. Half of $1,\dots,36$ are odd, and two thirds of those are not multiples of $3$, so $36\cdot\frac12\cdot\frac23=12$. Only the primes of $36$ matter, not their exponents.

Chapter N2.2 showed that the number of units modulo $m$ is an exponent that sends every unit to $1$ (Euler's theorem), and counted the units by hand for the few moduli it needed. This chapter finds the count for every $m$, which is the totient $\varphi(m)$, and studies the functions that behave like it: the number of divisors $\tau$, the sum of divisors $\sigma$, and others built from divisor sums. Their common property is that they split over coprime factors, and the reason in every case is the CRT.

### What you need

- The CRT and counting solutions factor by factor (N2.1.3, N2.1.6).
- Euler's theorem, orders and their divisibility theorem (N2.2.3, N2.2.5); primitive roots and the order of a power (N2.3.2, N2.3.3).
- The divisor count and divisor sum formulas (N1.4.1, N1.4.2), and inclusion and exclusion for several sets (C2.2.3; Combinatorics I does two sets, C1.3.4).`
  },
  sections: {
    "N2.4.1": {
      body: String.raw`:::definition def-phi | Euler's totient function | ; totient
For a positive integer $n$, $\varphi(n)$ is the number of integers $k$ with $1\le k\le n$ and $\gcd(k,n)=1$. So $\varphi(1)=1$, and for $n\ge2$, $\varphi(n)$ is the number of units modulo $n$.
:::

For a prime, every $k$ from $1$ to $p-1$ counts, so $\varphi(p)=p-1$. For a prime power $p^e$, the numbers sharing a factor with $p^e$ are the multiples of $p$, and there are $p^{e-1}$ of them up to $p^e$, so $\varphi\left(p^e\right)=p^e-p^{e-1}$. For a general $n$ the multiples of different primes overlap, and inclusion and exclusion sorts out the overlaps.

{{refresh:C2.2.3|Count the numbers from $1$ to $30$ divisible by $2$, $3$ or $5$. After subtracting the pairwise overlaps, how many times have you counted $30$?|Three counts and three subtractions leave zero copies of $30$. Add it back once. The union has $15+10+6-5-3-2+1=22$ members, leaving $8$ numbers coprime to $30$.}}

:::theorem thm-phiformula | The totient formula | the totient formula
If the distinct primes dividing $n$ are $p_1,\dots,p_r$, then
$$\varphi(n)=n\left(1-\frac1{p_1}\right)\left(1-\frac1{p_2}\right)\cdots\left(1-\frac1{p_r}\right).$$
In particular $\varphi\left(p^e\right)=p^{e-1}(p-1)$.
:::

__Proof.__ Let $A_i$ be the multiples of $p_i$ among $1,\dots,n$. Then $k$ fails to be coprime to $n$ exactly when it lies in some $A_i$. A set of the primes, say $p_{i_1},\dots,p_{i_s}$, has product $q$ dividing $n$, and the numbers in all the corresponding $A_i$ are the multiples of $q$, of which there are $\frac nq$. By inclusion and exclusion,
$$\begin{aligned}\varphi(n)&=n-\sum_i\frac n{p_i}+\sum_{i<j}\frac n{p_ip_j}-\cdots\\&=n\prod_{i=1}^r\left(1-\frac1{p_i}\right),\end{aligned}$$
since expanding the product gives exactly these terms with these signs. $\square$

The formula reads as a probability: a random $k$ avoids each prime independently, with chance $1-\frac1p$ for $p$. The exponents of $n$ do not appear except through the factor $n$ in front.

{{item:c-phi84}}

{{item:ex-smt21g6}}

### Coprime numbers in other intervals

Whether $k$ is coprime to $n$ depends only on $k\bmod n$. So any $n$ consecutive integers contain exactly $\varphi(n)$ numbers coprime to $n$, and a long interval is a number of full blocks plus a short remainder counted directly. Counting can also run through a symmetry, as here:

{{item:ex-pumac14}}

### Practice

{{item:p-mbmt24}}

{{item:p-phi1001}}

{{item:p-red72}}

{{item:p-int1000}}

{{item:p-phipk}}`
    },
    "N2.4.2": {
      body: String.raw`Chapter N1.4 counted and summed divisors from the prime factorization.

:::recall | Divisor count and divisor sum (N1.4.1, N1.4.2)
If $n=p_1^{e_1}\cdots p_r^{e_r}$, then $n$ has $\tau(n)=(e_1+1)\cdots(e_r+1)$ divisors, and their sum is $\sigma(n)=\prod_i\left(1+p_i+\dots+p_i^{e_i}\right)=\prod_i\dfrac{p_i^{e_i+1}-1}{p_i-1}$.
:::

All three formulas, for $\varphi$, $\tau$ and $\sigma$, are products of one factor per prime. That shape has a name.

:::definition def-multfn | Multiplicative function | ; multiplicative
A function $f$ on the positive integers with $f(1)=1$ is __multiplicative__ if $f(mn)=f(m)f(n)$ whenever $\gcd(m,n)=1$. It is __completely multiplicative__ if this holds for all $m,n$.
:::

A multiplicative function is fixed by its values on prime powers: $f\left(p_1^{e_1}\cdots p_r^{e_r}\right)=f\left(p_1^{e_1}\right)\cdots f\left(p_r^{e_r}\right)$.

:::theorem thm-multfn | φ, τ and σ are multiplicative | ; multiplicativity of φ, τ and σ
The functions $\varphi$, $\tau$ and $\sigma$ are multiplicative. None of them is completely multiplicative.
:::

__Proof.__ Let $\gcd(m,n)=1$. Every divisor $d$ of $mn$ can be written in exactly one way as $d=d_1d_2$ with $d_1\mid m$ and $d_2\mid n$, namely $d_1=\gcd(d,m)$ and $d_2=\gcd(d,n)$; conversely every such product divides $mn$. So the divisors of $mn$ correspond to pairs of divisors, which gives $\tau(mn)=\tau(m)\tau(n)$, and
$$\sigma(mn)=\sum_{d_1\mid m}\sum_{d_2\mid n}d_1d_2=\sigma(m)\sigma(n).$$
For $\varphi$, use the CRT (N2.1.3): residues $x$ modulo $mn$ correspond to pairs $(x\bmod m,\ x\bmod n)$, and $x$ is coprime to $mn$ exactly when both parts are units. So the units modulo $mn$ correspond to pairs of units, and $\varphi(mn)=\varphi(m)\varphi(n)$. $\square$

For coprimality that is not there, $\varphi(4)=2\ne\varphi(2)^2$, $\tau(4)=3\ne\tau(2)^2$ and $\sigma(4)=7\ne\sigma(2)^2$.

This is a second proof of {{ref:thm-phiformula}}: multiply the prime power values $p^{e-1}(p-1)=p^e\left(1-\frac1p\right)$.

{{item:c-mult}}

### Summing over divisors

The divisor correspondence in the proof does more. If $f$ is multiplicative, the sum $\sum_{d\mid mn}f(d)=\sum_{d_1\mid m}\sum_{d_2\mid n}f(d_1)f(d_2)$ also splits.

:::theorem thm-divsumfn | Divisor sums of multiplicative functions | divisor sum of a multiplicative function
If $f$ is multiplicative, then so is $F(n)=\sum_{d\mid n}f(d)$, and $F\left(p^e\right)=f(1)+f(p)+\dots+f\left(p^e\right)$.
:::

With $f(d)=1$ this gives $\tau$, and with $f(d)=d$ it gives $\sigma$. Problems about a sum over all divisors usually reduce to one prime at a time.

{{item:ex-pumac11}}

{{item:ex-pumac19}}

### When is σ(n) odd?

Compute a few divisor sums and look only at their parity.
$$\begin{array}{c|cccccccccc}n&1&2&3&4&5&6&7&8&9&10\\\hline\sigma(n)&1&3&4&7&6&12&8&15&13&18\end{array}$$
The sum is odd for $n=1,2,4,8,9$. All of these are squares or doubled squares.

:::theorem thm-sigmaodd | Odd divisor sums | ; parity of σ
$\sigma(n)$ is odd exactly when $n$ is a square or twice a square.
:::

__Proof.__ A product is odd exactly when every factor is odd, so look at one prime power at a time. For $p=2$ the factor $1+2+\dots+2^e$ is always odd. For an odd prime $p$ the factor $1+p+\dots+p^e$ is a sum of $e+1$ odd numbers, and it is odd exactly when $e$ is even. So $\sigma(n)$ is odd exactly when every odd prime has an even exponent in $n$, while the exponent of $2$ is free. If that exponent is even, $n$ is a square. If it is odd, $n$ is twice a square. $\square$

{{item:ex-sigmaodd}}

### Practice

{{item:p-amc21}}

{{item:p-hmmt02}}

{{item:p-pumac10s}}

{{item:p-proper}}

{{item:p-smt21}}

{{item:p-pumac22}}`
    },
    "N2.4.3": {
      body: String.raw`Euler's theorem was proved in Section N2.2.5 by multiplying the units by $a$, which permutes them.

:::recall | Euler's theorem (N2.2.5)
If $m\ge2$ and $\gcd(a,m)=1$, then $a^{\varphi(m)}\equiv1\pmod m$, and so $\operatorname{ord}_m(a)\mid\varphi(m)$.
:::

With {{ref:thm-phiformula}} the exponent is now available for every modulus: $a^{48}\equiv1\pmod{105}$, since $\varphi(105)=2\cdot4\cdot6$. Like Fermat's exponent, it needs $\gcd(a,m)=1$: $2^{\varphi(12)}=2^4=16\equiv4\pmod{12}$.

### A shorter common exponent

The CRT splits Euler's theorem as it split $\varphi$. A unit modulo $mn$ is a unit modulo each prime power part, and there each prime power part has its own Euler exponent.

:::theorem thm-lcmexp | A common exponent from the prime power parts | ; lcm exponent
Let $n=q_1\cdots q_r$ with the $q_i$ powers of distinct primes, and let $L=\operatorname{lcm}\big(\varphi(q_1),\dots,\varphi(q_r)\big)$. Then $a^L\equiv1\pmod n$ for every $a$ coprime to $n$, and every order modulo $n$ divides $L$.
:::

__Proof.__ For each $i$, $\varphi(q_i)\mid L$, so $a^L\equiv1\pmod{q_i}$ by Euler's theorem. The $q_i$ are pairwise coprime, so their product $n$ divides $a^L-1$. The order divides $L$ by the order divisibility theorem (N2.2.3). $\square$

$L$ divides $\varphi(n)=\varphi(q_1)\cdots\varphi(q_r)$ and is usually much smaller, because every $\varphi(q_i)$ with $q_i$ odd is even. It is still a period, not always the shortest: for $n=8$ it gives $4$, while every unit modulo $8$ has order $2$ (N2.3.3).

{{item:c-lcm72}}

{{item:ex-ord63}}

### How many residues have each order

Modulo a prime, a primitive root settles exactly how the units are spread over the possible orders.

:::theorem thm-ordcount | Units of each order modulo a prime
Let $p$ be prime and $d\mid p-1$. Exactly $\varphi(d)$ residues modulo $p$ have order $d$. In particular there are $\varphi(p-1)$ primitive roots.
:::

__Proof.__ Let $g$ be a primitive root, which exists by the primitive root theorem (N2.3.3). The units are $g^k$, $1\le k\le p-1$, and $g^k$ has order $\frac{p-1}{\gcd(k,p-1)}$ (N2.3.2). This is $d$ exactly when $\gcd(k,p-1)=\frac{p-1}d$, that is, $k=\frac{p-1}d\,j$ with $1\le j\le d$ and $\gcd(j,d)=1$. There are $\varphi(d)$ such $j$. $\square$

Modulo $13$: one residue of order $1$, one of order $2$, and $2,2,2,4$ of orders $3,4,6,12$. These add to $12$, a first glimpse of {{ref:thm-gauss}} in the next section.

{{item:c-ord17}}

### Orders and greatest common divisors

{{item:ex-pumac13g}}

### Practice

{{item:p-7pow}}

{{item:p-pr61}}

{{item:p-ord6}}

{{item:p-smt24}}`
    },
    "N2.4.4": {
      body: String.raw`Write the fractions $\frac1{12},\frac2{12},\dots,\frac{12}{12}$ in lowest terms. Their denominators are divisors of $12$, and the fractions with denominator $d$ are $\frac jd$ with $\gcd(j,d)=1$: exactly $\varphi(d)$ of them ({{ref:fig:gcdsplit}}).

{{fig:gcdsplit}}

:::theorem thm-gauss | The divisor sum of φ | ; sum of φ over divisors
For every positive integer $n$, $\displaystyle\sum_{d\mid n}\varphi(d)=n$.
:::

__Proof.__ Sort $k=1,\dots,n$ by $g=\gcd(k,n)$. The $k$ with $\gcd(k,n)=g$ are $k=gj$ with $1\le j\le\frac ng$ and $\gcd\left(j,\frac ng\right)=1$, so there are $\varphi\left(\frac ng\right)$ of them. Every $k$ is counted once, so $n=\sum_{g\mid n}\varphi\left(\frac ng\right)$, and as $g$ runs over the divisors of $n$, so does $\frac ng$. $\square$

The sorting by gcd is the useful part. Any sum over $k=1,\dots,n$ that depends only on $\gcd(k,n)$ becomes a sum over divisors weighted by $\varphi$.

{{item:c-phisum}}

### Sums of the units

The units modulo $n$ come in pairs $k$ and $n-k$, since $\gcd(n-k,n)=\gcd(k,n)$.

:::theorem thm-unitsum | Sum of the numbers coprime to n | ; sum of the units
For $n\ge2$, the integers $k$ with $1\le k\le n$ and $\gcd(k,n)=1$ add up to $\dfrac{n\,\varphi(n)}2$. For $n\ge3$, $\varphi(n)$ is even.
:::

__Proof.__ For $n\ge3$ no unit equals its partner, since $k=n-k$ gives $k=\frac n2$, which shares the factor $\frac n2>1$ with $n$. So the $\varphi(n)$ units form $\frac{\varphi(n)}2$ pairs, each with sum $n$; this also shows $\varphi(n)$ is even. For $n=2$ the only unit is $1=\frac{2\cdot1}2$. $\square$

### Inverse questions

To find all $n$ with a given $\varphi(n)$, run the formula backward. If $p^e\,\|\,n$, then $\varphi(n)$ contains the factor $p^{e-1}(p-1)$. So every prime $p$ of $n$ has $p-1$ dividing $\varphi(n)$, and if $p^2\mid n$ then also $p\mid\varphi(n)$. That leaves a short list of primes and exponents to try.

{{item:ex-inv8}}

{{item:ex-cmimc18}}

### Practice

{{item:p-bmmt22}}

{{item:p-columbus22}}

{{item:p-mbmt26}}

{{item:p-inv12}}`
    },
    "N2.4.5": {
      body: String.raw`One modulus, $60=2^2\cdot3\cdot5$, shows the two sides of the totient together.

__As a count.__ Among $1,\dots,60$, let $A_2$, $A_3$, $A_5$ be the multiples of $2$, $3$ and $5$, with $30$, $20$ and $12$ elements. The pairwise intersections are the multiples of $6$, $10$ and $15$, with $10$, $6$ and $4$ elements, and all three meet in the $2$ multiples of $30$. So
$$\begin{aligned}\varphi(60)&=60-(30+20+12)+(10+6+4)-2\\&=16=60\cdot\tfrac12\cdot\tfrac23\cdot\tfrac45.\end{aligned}$$
The units are $1,7,11,13,17,19,23,29$ and their partners $60-k$.

__As fractions.__ The fractions $\frac k{60}$ with $0<k<60$ that are already in lowest terms are exactly the $16$ with $k$ a unit; by {{ref:thm-unitsum}} they add up to $\frac1{60}\cdot\frac{60\cdot16}2=8$. All the others reduce to a smaller denominator $d\mid60$, which is {{ref:thm-gauss}} again.

__As an exponent.__ Euler gives $a^{16}\equiv1\pmod{60}$ for every unit. {{ref:thm-lcmexp}} improves this to $a^4\equiv1$, since $\operatorname{lcm}\big(\varphi(4),\varphi(3),\varphi(5)\big)=\operatorname{lcm}(2,2,4)=4$. So $7^{100}\equiv\left(7^4\right)^{25}\equiv1\pmod{60}$, and directly $7^2=49$, $7^4\equiv49^2=2{,}401=40\cdot60+1$.

Two different numbers are in play and should not be confused. The count of units is $\varphi(60)=16$; the order of one unit is a divisor of $4$ here: $7$ has order $4$, $11$ has order $2$ ($121=2\cdot60+1$), and $1$ has order $1$. No unit modulo $60$ has order $16$.

{{item:c-units}}

{{item:ex-smt11}}

### Practice

{{item:p-columbus21}}

{{item:p-frac60}}

{{item:p-chmmc10}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

$\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right)$, by inclusion and exclusion ({{ref:thm-phiformula}}). The functions $\varphi$, $\tau$ and $\sigma$ are multiplicative because divisors and units of $mn$ split into pairs ({{ref:thm-multfn}}), and divisor sums of multiplicative functions are multiplicative ({{ref:thm-divsumfn}}). $\sigma(n)$ is odd exactly for squares and doubled squares ({{ref:thm-sigmaodd}}). Euler's exponent can be lowered to $\operatorname{lcm}\varphi(q_i)$ over the prime power parts ({{ref:thm-lcmexp}}), and modulo a prime exactly $\varphi(d)$ residues have order $d$ ({{ref:thm-ordcount}}). Sorting by gcd gives $\sum_{d\mid n}\varphi(d)=n$ ({{ref:thm-gauss}}), and pairing $k$ with $n-k$ gives the sum $\frac{n\varphi(n)}2$ of the units ({{ref:thm-unitsum}}).

### Signals to look for

- "How many numbers coprime to", or fractions in lowest terms with a fixed denominator: $\varphi$, and for an interval, full blocks plus a remainder.
- A sum of the numbers coprime to $n$: pair $k$ with $n-k$.
- A sum over all divisors, or a function given prime by prime: compute it on prime powers and multiply.
- The parity of a divisor sum: squares and doubled squares.
- A huge exponent modulo a composite number: the lcm of the prime power parts' $\varphi$, not $\varphi(n)$ itself.
- "Find all $n$ with $\varphi(n)=\dots$": each prime $p$ of $n$ has $p-1\mid\varphi(n)$.
- A sum over $k\le n$ that depends only on $\gcd(k,n)$: sort by the gcd and weight by $\varphi$.

### Where this goes next

Chapter N2.5 follows single prime exponents, $v_p$, through factorials and expressions such as $a^n-b^n$; Chapter N2.10 uses the order of $10$ modulo $n$, which divides the exponent of {{ref:thm-lcmexp}}, for decimal periods.

### Reference cards

- [[eulers-totient]] $\varphi(n)$, found from the distinct primes of $n$.
- [[eulers-theorem]] Euler's exponent, and how splitting the modulus lowers it.
- [[multiplicative-functions]] $\varphi$, $\tau$ and $\sigma$, which split over coprime factors.
- [[sigma-parity]] When $\sigma(n)$ is odd.
- [[coprime-residue-sum]] The units modulo $n$ add up to $\frac{n\varphi(n)}2$.
- [[totient-divisor-sum]] $\sum_{d\mid n}\varphi(d)=n$, by sorting $1,\dots,n$ by their gcd with $n$.`
  },
  items: {
    "ex-sigmaodd": {
      kind: "example", 
      title: "Counting odd divisor sums",
      problem: String.raw`For how many of the integers $n=1,2,\dots,1{,}000$ is $\sigma(n)$ odd?`,
      solution: String.raw`By {{ref:thm-sigmaodd}} count the squares and the doubled squares up to $1{,}000$. There are $31$ squares, since $31^2=961$ and $32^2=1{,}024$. A doubled square $2k^2\le1{,}000$ needs $k^2\le500$, so $k\le22$.

No number is of both kinds, since the exponent of $2$ is even in a square and odd in a doubled square. The count is $31+22=53$.`
    },
    "p-proper": {
      kind: "practice", answer: "521", prompt: "Enter a number.",
      title: "Proper divisors",
      problem: String.raw`The proper divisors of $n$ are its positive divisors other than $n$ itself. For how many of the integers $n=1,2,\dots,1{,}000$ is the sum of the proper divisors odd? (For $n=1$ the sum is $0$.)`,
      solution: String.raw`The sum is $\sigma(n)-n$, which is odd exactly when $\sigma(n)$ and $n$ have different parity.

- $n$ even and $\sigma(n)$ odd: $n$ is an even square or twice a square. There are $15$ even squares up to $1{,}000$ and $22$ doubled squares, together $37$.
- $n$ odd and $\sigma(n)$ even: $n$ is odd and not a square. There are $500$ odd numbers, and $16$ of them are squares, $1^2,3^2,\dots,31^2$. That leaves $484$.

The total is $37+484=521$.`
    },
    "ch-bmt25": {
      kind: "practice", slug: "2025-bmt-discrete-math-8", answer: "13328", prompt: "Enter a number.",
      hints: [String.raw`Even divisors do not affect whether $h(k)$ is odd. Which odd divisors count?`],
      solution: String.raw`__Reduce to odd divisors.__ Only the parity of $h(k)$ matters, and even divisors do not change it. So $h(k)$ is odd exactly when the number of odd divisors $y$ of $k$ with $\sigma(y)$ even is odd. An odd $y$ has $\sigma(y)$ odd exactly when it is a square ({{ref:thm-sigmaodd}}).

__Count them.__ We have $N=2^{55}\cdot3^4\cdot5^{27}\cdot101^5$. Let $3^a5^b101^c$ be the odd part of $k$. It has $P=(a+1)(b+1)(c+1)$ divisors, and
$$Q=\left(\left\lfloor\tfrac a2\right\rfloor+1\right)\left(\left\lfloor\tfrac b2\right\rfloor+1\right)\left(\left\lfloor\tfrac c2\right\rfloor+1\right)$$
of them are squares. We need $P-Q$ odd, so exactly one of $P$ and $Q$ is odd.

- $P$ is odd when $a,b,c$ are all even: $3\cdot14\cdot3=126$ triples with $a\le4$, $b\le27$, $c\le5$.
- $Q$ is odd when each exponent leaves remainder $0$ or $1$ on division by $4$: $a\in\{0,1,4\}$, $14$ values of $b$, $c\in\{0,1,4,5\}$. That gives $3\cdot14\cdot4=168$ triples.
- Both are odd when all exponents are multiples of $4$: $2\cdot7\cdot2=28$ triples.

So $126+168-2\cdot28=238$ triples work. The exponent of $2$ is free, with $56$ values. The answer is $56\cdot238=13{,}328$.`
    },
    "open-36": {
      kind: "checkpoint",
      q: String.raw`How many of the integers $1,2,\dots,36$ have no common factor with $36$ other than $1$?`,
      answer: "12",
      solution: String.raw`They are the numbers divisible by neither $2$ nor $3$: $1,5,7,11,13,17,19,23,25,29,31,35$. There are $12$.`
    },
    "c-phi84": {
      kind: "checkpoint",
      q: String.raw`Compute $\varphi(84)$.`,
      answer: "24",
      solution: String.raw`$84=2^2\cdot3\cdot7$, so $\varphi(84)=84\cdot\frac12\cdot\frac23\cdot\frac67=24$.`
    },
    "ex-smt21g6": {
      kind: "example", slug: "2021-smt-general-6",
      title: "A totient of two primes",
      solution: String.raw`$2021=43\cdot47$. The number $2021$ itself is not coprime to $2021$, so the count below $2021$ is $\varphi(2021)$. By {{ref:thm-phiformula}},
$$\begin{aligned}\varphi(2021)&=2021\left(1-\frac1{43}\right)\left(1-\frac1{47}\right)\\&=42\cdot46=1932.\end{aligned}$$
Directly: up to $2021$ there are $47$ multiples of $43$ and $43$ multiples of $47$, and they overlap only in $2021$, so $2021-47-43+1=1932$ numbers are coprime to $2021$.`
    },
    "ex-pumac14": {
      kind: "example", slug: "2014-pumac-division-b-number-theory-4",
      title: "Half of the units, by symmetry",
      solution: String.raw`The fractions are $\frac k{2015-k}$ for $k=1,\dots,1007$. By the Euclidean algorithm, $\gcd(k,2015-k)=\gcd(k,2015)$, so the fraction is in lowest terms exactly when $k$ is coprime to $2015$.

$2015=5\cdot13\cdot31$, so $\varphi(2015)=4\cdot12\cdot30=1440$ numbers from $1$ to $2014$ are coprime to $2015$. The map $k\mapsto2015-k$ pairs each one at most $1007$ with one at least $1008$, and both are coprime or neither. So exactly half lie in $1\le k\le1007$: the answer is $720$.

The symmetry $k\leftrightarrow n-k$ will return in Section N2.4.4 as the sum of the units.`
    },
    "p-mbmt24": {
      kind: "practice", slug: "2024-mbmt-lower-number-theory-4",
      answer: "22", prompt: "Enter the number.",
      solution: String.raw`$23$ is prime, so every one of $1,\dots,22$ is coprime to it: $\varphi(23)=22$.`
    },
    "p-phi1001": {
      kind: "practice",
      problem: String.raw`How many positive integers less than $1{,}001$ are coprime to $1{,}001$?`,
      answer: "720",
      solution: String.raw`$1{,}001=7\cdot11\cdot13$, and $1{,}001$ itself is not coprime to $1{,}001$, so the count is $\varphi(1{,}001)=6\cdot10\cdot12=720$.`
    },
    "p-red72": {
      kind: "practice",
      problem: String.raw`How many of the fractions $\frac1{72},\frac2{72},\dots,\frac{71}{72}$ are already in lowest terms?`,
      answer: "24",
      solution: String.raw`$\frac k{72}$ is in lowest terms exactly when $\gcd(k,72)=1$. With $72=2^3\cdot3^2$, there are $\varphi(72)=72\cdot\frac12\cdot\frac23=24$.`
    },
    "p-int1000": {
      kind: "practice",
      problem: String.raw`How many integers from $1$ to $1{,}000$ are coprime to $30$?`,
      answer: "266",
      solution: String.raw`Each block of $30$ consecutive integers contains $\varphi(30)=8$. Now $1{,}000=33\cdot30+10$: the $33$ full blocks give $264$, and among $991,\dots,1{,}000$ (the same residues as $1,\dots,10$) the coprime ones are $\equiv1,7$. Total $266$.`
    },
    "p-phipk": {
      kind: "practice",
      problem: String.raw`Compute $\varphi(243)$.`,
      answer: "162",
      solution: String.raw`$243=3^5$, so $\varphi(243)=3^5-3^4=243-81=162$.`
    },
    "c-mult": {
      kind: "checkpoint",
      q: String.raw`Suppose $\gcd(m,n)=1$, $\varphi(m)=12$ and $\varphi(n)=10$. What is $\varphi(mn)$?`,
      answer: "120",
      solution: String.raw`$\varphi$ is multiplicative ({{ref:thm-multfn}}), so $\varphi(mn)=12\cdot10=120$. (For example $m=13$, $n=11$.)`
    },
    "ex-pumac11": {
      kind: "example", slug: "2011-pumac-division-a-number-theory-1",
      title: "Reading a number off its divisor sum",
      solution: String.raw`Write $n=2^a3^b$. By {{ref:thm-multfn}},
$$\begin{gathered}\sigma(n)=\left(2^{a+1}-1\right)\cdot\frac{3^{b+1}-1}2=1815,\quad\text{so}\\\left(2^{a+1}-1\right)\left(3^{b+1}-1\right)=3630=2\cdot3\cdot5\cdot11^2.\end{gathered}$$
The second factor is one of $2,8,26,80,242,728,\dots$, and must divide $3630$: only $2$ (with $b=0$) and $242=2\cdot11^2$ (with $b=4$) do. With $2$, the first factor would be $1815$, but $1816$ is not a power of $2$. With $242$, the first factor is $15=2^4-1$, so $a=3$.

So $n=2^3\cdot3^4=648$. Splitting $\sigma$ prime by prime turned one equation into a factorization with very few options.`
    },
    "ex-pumac19": {
      kind: "example", slug: "2019-pumac-division-a-number-theory-2",
      title: "A divisor sum that detects squares",
      solution: String.raw`The function $f$ is $(-1)$ to the number of prime factors counted with multiplicity, so $f(mn)=f(m)f(n)$ for all $m,n$; in particular it is multiplicative. By {{ref:thm-divsumfn}}, $F(i)=\sum_{d\mid i}f(d)$ is multiplicative, with
$$F\left(p^e\right)=1-1+1-\dots+(-1)^e=\begin{cases}1&e\text{ even},\\0&e\text{ odd}.\end{cases}$$
So $F(i)=1$ when every exponent of $i$ is even, that is, when $i$ is a perfect square, and $F(i)=0$ otherwise.

The double sum counts the squares up to $2019$. Since $44^2=1936$ and $45^2=2025$, the answer is $44$.`
    },
    "p-amc21": {
      kind: "practice", slug: "2021-fall-amc-12b-12",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f(n)=\frac{\sigma(n)}n$ is multiplicative, being a quotient of two multiplicative functions. With $768=2^8\cdot3$ and $384=2^7\cdot3$, the factor for $3$ is $\frac43$ in both, and
$$\begin{aligned}f(768)-f(384)&=\frac43\left(\frac{2^9-1}{2^8}-\frac{2^8-1}{2^7}\right)\\&=\frac43\cdot\frac{511-510}{256}=\frac1{192}.\end{aligned}$$
Choice (B).`
    },
    "p-hmmt02": {
      kind: "practice", slug: "2002-hmmt-february-algebra-6",
      answer: "2184", prompt: "Enter the sum.",
      solution: String.raw`The even divisors of $1000$ are $2d$ with $d\mid500$. So their sum is $2\sigma(500)=2\sigma\left(2^2\right)\sigma\left(5^3\right)=2\cdot7\cdot156=2184$.`
    },
    "p-pumac10s": {
      kind: "practice", slug: "2010-pumac-division-a-number-theory-2",
      answer: "12", prompt: "Enter $n$.",
      solution: String.raw`$\sigma(n)$ is a product of values $\sigma\left(p^e\right)=1+p+\dots+p^e$, one for each prime power of $n$, and each value is at least $3$. The values up to $28$ are $3,7,15$ (from $2,4,8$), $4,13$ (from $3,9$) and $p+1$ for the primes $5$ to $23$: $6,8,12,14,18,20,24$.

The divisors of $28$ that are at least $3$ are $4,7,14,28$. Now $28$ is not a value, and $14=\sigma(13)$ would leave the factor $2$, which is not one. That leaves $28=4\cdot7=\sigma(3)\,\sigma\left(2^2\right)$, so $n=12$ is the only such $n$, and so the largest.`
    },
    "p-smt21": {
      kind: "practice", slug: "2021-smt-number-theory-4",
      answer: "91", prompt: "Enter the sum.",
      solution: String.raw`With $4$ divisors, $n=p^3$ or $n=pq$. If $n=p^3$, then $p^2\mid\varphi(n)=1932=2^2\cdot3\cdot7\cdot23$ forces $p=2$, but $\varphi(8)=4$. So $n=pq$, and
$$\begin{gathered}\sigma(n)=(p+1)(q+1)=pq+p+q+1=2112,\\\varphi(n)=(p-1)(q-1)=pq-p-q+1=1932.\end{gathered}$$
Subtracting, $p+q=90$, and then $pq=2021=43\cdot47$. The proper divisors sum to $1+43+47=91$.`
    },
    "p-pumac22": {
      kind: "practice", slug: "2022-pumac-division-a-number-theory-2",
      answer: "202", prompt: "Enter the sum.",
      hints: [String.raw`$186=2\cdot3\cdot31$. Which prime powers $p^e$ have $\sigma\left(p^e\right)$ dividing $186$?`],
      solution: String.raw`$\sigma(n)$ is the product of $\sigma\left(p^e\right)$ over the prime powers of $n$, and each factor is at least $3$. The divisors of $186=2\cdot3\cdot31$ that are values $\sigma\left(p^e\right)$ are $3=\sigma(2)$, $6=\sigma(5)$, $31=\sigma\left(2^4\right)=\sigma\left(5^2\right)$ and $62=\sigma(61)$. The others, $2$, $93$ and $186$, are not values: $92$ and $185$ are not prime, and no sum $1+p+\dots+p^e$ with $e\ge2$ equals $93$ or $186$.

So $186=3\cdot62$, giving $n=2\cdot61=122$, or $186=6\cdot31$ with different primes, giving $n=5\cdot2^4=80$ (the choice $5\cdot5^2$ repeats a prime). The sum is $80+122=202$.`
    },
    "c-lcm72": {
      kind: "checkpoint",
      q: String.raw`Euler's theorem gives $a^{24}\equiv1\pmod{72}$ for every unit $a$. What exponent does {{ref:thm-lcmexp}} give instead?`,
      answer: "12",
      solution: String.raw`$72=8\cdot9$, and $\operatorname{lcm}\big(\varphi(8),\varphi(9)\big)=\operatorname{lcm}(4,6)=12$. (In fact every unit modulo $72$ has order dividing $6$, since units modulo $8$ have order at most $2$.)`
    },
    "ex-ord63": {
      kind: "example",
      title: "A period much shorter than φ",
      problem: String.raw`Find the remainder when $2^{1000}$ is divided by $63$.`,
      solution: String.raw`Euler's theorem gives a period $\varphi(63)=36$. {{ref:thm-lcmexp}} does better: $63=9\cdot7$, $\varphi(9)=\varphi(7)=6$, so every unit satisfies $a^6\equiv1\pmod{63}$.

Indeed $2^6=64\equiv1$. Since $1{,}000=6\cdot166+4$, $2^{1000}\equiv2^4=16$.

With $36$ one would reduce $1{,}000$ to $28$ and still have to compute $2^{28}$; the lcm brings the exponent down to $4$.`
    },
    "c-ord17": {
      kind: "checkpoint",
      q: String.raw`How many residues modulo $17$ have order exactly $8$?`,
      answer: "4",
      solution: String.raw`By {{ref:thm-ordcount}}, $\varphi(8)=4$. They are $2,8,15,9$, the odd powers $2^1,2^3,2^5,2^7$: since $2^4\equiv-1$, the order of $2$ is $8$.`
    },
    "ex-pumac13g": {
      kind: "example", slug: "2013-pumac-division-a-number-theory-4",
      title: "The gcd of two huge powers",
      solution: String.raw`__The gcd of $a^m-1$ and $a^n-1$.__ For an integer $a\ge2$, $\gcd\left(a^m-1,a^n-1\right)=a^{\gcd(m,n)}-1$. Write $g=\gcd(m,n)$. Since $g\mid m$, $a^g-1$ divides $a^m-1$, and likewise $a^n-1$. Conversely, let $q^k$ be a prime power dividing both. Then $q\nmid a$, and $\operatorname{ord}_{q^k}(a)$ divides $m$ and $n$, hence $g$, so $q^k\mid a^g-1$. Every prime power of the gcd divides $a^g-1$.

__The problem.__ $2^{30^{10}}-2=2\left(2^{A}-1\right)$ with $A=30^{10}-1$, and similarly with $B=30^{45}-1$. The lemma with $a=30$ gives $\gcd(A,B)=30^{\gcd(10,45)}-1=30^5-1$, and then with $a=2$,
$$d=2\left(2^{30^5-1}-1\right).$$
__Modulo $2013=3\cdot11\cdot61$__: {{ref:thm-lcmexp}} gives $a^{L}\equiv1$ for units with $L=\operatorname{lcm}(2,10,60)=60$. Since $60\mid30^2$, the exponent $30^5-1\equiv-1\pmod{60}$, and $2^{30^5-1}\equiv2^{-1}\equiv1007$. So $d\equiv2(1007-1)=2012$.

The exponent $\varphi(2013)=1200$ would also work here, since $30^5$ is a multiple of $1200$; the lcm made it easy to see.`
    },
    "p-7pow": {
      kind: "practice",
      problem: String.raw`Find the remainder when $7^{2026}$ is divided by $72$.`,
      answer: "25",
      solution: String.raw`By {{ref:thm-lcmexp}}, $7^{12}\equiv1\pmod{72}$, and here even $7^6\equiv1$: $7^2=49$, $7^4\equiv49^2=2{,}401=33\cdot72+25$, and $7^6\equiv25\cdot49=1{,}225=17\cdot72+1$. Since $2026=6\cdot337+4$, $7^{2026}\equiv7^4\equiv25$.`
    },
    "p-pr61": {
      kind: "practice",
      problem: String.raw`How many primitive roots are there modulo $61$, among $1,\dots,60$?`,
      answer: "16",
      solution: String.raw`$\varphi(60)=60\cdot\frac12\cdot\frac23\cdot\frac45=16$, by {{ref:thm-ordcount}}.`
    },
    "p-ord6": {
      kind: "practice",
      problem: String.raw`How many residues modulo $31$ have order exactly $6$?`,
      answer: "2",
      solution: String.raw`$6\mid30$, so by {{ref:thm-ordcount}} there are $\varphi(6)=2$.`
    },
    "p-smt24": {
      kind: "practice", slug: "2024-smt-general-21",
      answer: "84", prompt: "Enter the number.",
      solution: String.raw`The conditions say $2024^2\equiv1$ but $2024\not\equiv1\pmod n$: $n\mid2024^2-1$ and $n\nmid2023$. (Then $2024$ is a unit modulo $n$ of order $2$, and the powers alternate.) Now $2024^2-1=2023\cdot2025=7\cdot17^2\cdot3^4\cdot5^2$, which has $2\cdot3\cdot5\cdot3=90$ divisors, of which $\tau(2023)=6$ divide $2023$. The answer is $84$.`
    },
    "c-phisum": {
      kind: "checkpoint",
      q: String.raw`Compute $\varphi(1)+\varphi(2)+\varphi(3)+\varphi(4)+\varphi(6)+\varphi(9)+\varphi(12)+\varphi(18)+\varphi(36)$.`,
      answer: "36",
      solution: String.raw`These are the divisors of $36$, so the sum is $36$ by {{ref:thm-gauss}}. Directly: $1+1+2+2+2+6+4+6+12=36$.`
    },
    "ex-inv8": {
      kind: "example",
      title: "All n with a given totient",
      problem: String.raw`Find every positive integer $n$ with $\varphi(n)=8$.`,
      solution: String.raw`__Which primes.__ A prime $p\mid n$ contributes the factor $p-1$, so $p-1\mid8$: $p\in\{2,3,5\}$ ($9$ is not prime). A square $p^2\mid n$ contributes the factor $p$, so $p\mid8$: only $2$ can be repeated.

So $n=2^a3^b5^c$ with $b,c\in\{0,1\}$, and $\varphi(n)=\varphi\left(2^a\right)\cdot2^b\cdot4^c=8$.
- $b=c=1$: $\varphi\left(2^a\right)=1$, so $a\in\{0,1\}$: $n=15,30$.
- $b=0$, $c=1$: $\varphi\left(2^a\right)=2$, so $a=2$: $n=20$.
- $b=1$, $c=0$: $\varphi\left(2^a\right)=4$, so $a=3$: $n=24$.
- $b=c=0$: $\varphi\left(2^a\right)=8$, so $a=4$: $n=16$.

The answer is $n\in\{15,16,20,24,30\}$. The cases that fail early are the useful part: the list of possible primes is short because $\varphi(n)$ has few divisors.`
    },
    "ex-cmimc18": {
      kind: "example", slug: "2018-cmimc-number-theory-6",
      title: "When φ(n) divides n",
      solution: String.raw`By {{ref:thm-phiformula}}, $\dfrac n{\varphi(n)}=\prod_{p\mid n}\dfrac p{p-1}$. Suppose $n>1$ and this is an integer.

If $n$ has $k$ odd prime factors, the denominator $\prod(p-1)$ is divisible by $2^k$, while the numerator $\prod p$ has at most one factor $2$. So $k\le1$, and if $k=1$ then $2\mid n$ too. If $n$ is odd, $k\ge1$ makes the quotient a fraction with odd numerator and even denominator, so $n$ is even. With $2$ and one odd prime $p$: $\frac{2p}{p-1}$ is an integer only if $p-1\mid2$, so $p=3$.

So $n=2^a$ or $n=2^a3^b$ with $a,b\ge1$, and these all work ($\frac n{\varphi(n)}=2$ or $3$). Below $100$: $2,4,8,16,32,64$ (sum $126$), and $6,12,24,48,96,18,36,72,54$ (sum $366$). The total is $492$.`
    },
    "p-bmmt22": {
      kind: "practice", slug: "2022-bmmt-individual-18",
      answer: "5940", prompt: "Enter the sum.",
      solution: String.raw`$198=2\cdot3^2\cdot11$, $\varphi(198)=1\cdot6\cdot10=60$, so by {{ref:thm-unitsum}} the sum is $\frac{198\cdot60}2=5{,}940$.`
    },
    "p-mbmt26": {
      kind: "practice", slug: "2026-mbmt-upper-number-theory-8",
      answer: "384", prompt: "Enter the number.",
      hints: [String.raw`How many $i$ have a given value of $\gcd(i,n)$? And what is $f(p)$ for a prime $p$?`],
      solution: String.raw`Sort $i=1,\dots,n$ by $g=\gcd(i,n)$: as in the proof of {{ref:thm-gauss}}, $g$ occurs $\varphi\left(\frac ng\right)$ times, so $f(n)=\sum_{g\mid n}g\,\varphi\left(\frac ng\right)$. This is multiplicative (split $g$ over coprime factors as in {{ref:thm-multfn}}), and $f(p)=p+(p-1)=2p-1$.

For $k=2\cdot3\cdot5\cdot7\cdot11\cdot13\cdot17\cdot19$,
$$\begin{aligned}f(k)&=3\cdot5\cdot9\cdot13\cdot21\cdot25\cdot33\cdot37\\&=3^5\cdot5^3\cdot7\cdot11\cdot13\cdot37,\end{aligned}$$
which has $6\cdot4\cdot2\cdot2\cdot2\cdot2=384$ divisors.`
    },
    "p-columbus22": {
      kind: "practice", slug: "2022-columbus-state-tournament-2",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The sum of the units is $\frac{2022\,\varphi(2022)}2$, so $N=\frac{\varphi(2022)}2$. With $2022=2\cdot3\cdot337$, $\varphi(2022)=1\cdot2\cdot336=672$ and $N=336$, whose digits sum to $12$. Choice (D).`
    },
    "p-inv12": {
      kind: "practice",
      problem: String.raw`How many positive integers $n$ satisfy $\varphi(n)=12$?`,
      answer: "6",
      solution: String.raw`Primes of $n$ satisfy $p-1\mid12$: $p\in\{2,3,5,7,13\}$, and only $2$ and $3$ can be repeated. If $13\mid n$: $\varphi(n/13)=1$, $n=13,26$. If $7\mid n$: $\varphi(n/7)=2$, $n/7\in\{3,4,6\}$, $n=21,28,42$. If $5\mid n$: $\varphi(n/5)=3$, impossible (odd). Otherwise $n=2^a3^b$. Powers of $2$ have totient a power of $2$, and $\varphi\left(2^a3^b\right)=2^a3^{b-1}$ for $a,b\ge1$, which is $12$ only for $a=2$, $b=2$; $\varphi\left(3^b\right)=2\cdot3^{b-1}$ is never $12$. That gives $n=36$. So $n\in\{13,21,26,28,36,42\}$: $6$ values.`
    },
    "c-units": {
      kind: "checkpoint",
      q: String.raw`There are $\varphi(84)=24$ units modulo $84$. Which statement about them is true?`,
      choices: [String.raw`$a^{24}\equiv1$ for every unit, and some unit has order $24$`, String.raw`$a^6\equiv1$ for every unit`, String.raw`$a^2\equiv1$ for every unit`, String.raw`$a^{12}\equiv1$ for every unit, but not $a^6$`],
      answer: "B",
      solution: String.raw`$84=4\cdot3\cdot7$, so {{ref:thm-lcmexp}} gives the exponent $\operatorname{lcm}(2,2,6)=6$, and (D) fails. Every order divides $6$, so (A) fails: the count of units is not the order of any one of them. And $5$ has order $6$ already modulo $7$, so (C) fails.`
    },
    "ex-smt11": {
      kind: "example", slug: "2011-smt-general-5",
      title: "Coprime pairs in a square",
      solution: String.raw`Count the ordered pairs $(a,b)$ with $1\le a,b\le10$ and $\gcd(a,b)=1$ by the larger entry. The only pair with $a=b$ is $(1,1)$, since $\gcd(a,a)=a$. For a larger entry $n$ from $2$ to $10$, the smaller entry is a number below $n$ coprime to $n$: $\varphi(n)$ choices, and the larger entry can be first or second. So the count is
$$\begin{aligned}&1+2\big(\varphi(2)+\dots+\varphi(10)\big)\\&\qquad=1+2(1+2+2+4+2+6+4+6+4)\\&\qquad=1+2\cdot31=63.\end{aligned}$$
Each totient counts a row of fractions $\frac an$ in lowest terms, so this is the totient as a count of fractions again, summed over the denominators.`
    },
    "p-columbus21": {
      kind: "practice", slug: "2021-columbus-state-tournament-24",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The fractions are $\frac k{2021}$ with $\gcd(k,2021)=1$, $1\le k\le2020$ ($0$ and $1$ have denominator $1$). Their sum is $\frac1{2021}\cdot\frac{2021\,\varphi(2021)}2=\frac{1932}2=966$. Choice (B).`
    },
    "p-chmmc10": {
      kind: "practice", slug: "2010-chmmc-winter-individual-11",
      answer: "5, 8, 10, 12", prompt: "List the numbers in increasing order, separated by commas.",
      solution: String.raw`For $n=1$ there are no such integers, and the sum $0$ is not $2$. For $n\ge2$ the sum is $\frac{n\,\varphi(n)}2$ by {{ref:thm-unitsum}}. It equals $2n$ exactly when $\varphi(n)=4$, so the question about a sum has become an equation for the totient.

A prime $p$ dividing $n$ makes $p-1$ a divisor of $\varphi(n)=4$, so only $2$, $3$ and $5$ can occur.

- If $5\mid n$, then $\varphi(5)=4$ is already used up. ($25\mid n$ would give $20\mid\varphi(n)$.) So $n=5m$ with $5\nmid m$ and $\varphi(m)=1$: $m=1$ or $2$, and $n=5$ or $10$.
- If $5\nmid n$ and $3\mid n$, then $9\nmid n$, since $\varphi(9)=6$. So $n=3m$ with $\varphi(m)=2$ and $m$ a power of $2$: $m=4$ and $n=12$.
- If $n$ is a power of $2$, then $\frac n2=4$ and $n=8$.

The numbers are $\boxed{5,\ 8,\ 10,\ 12}$. For $n=12$, for instance, $1+5+7+11=24$.`
    },
    "p-frac60": {
      kind: "practice",
      problem: String.raw`Find the sum of all fractions $\frac k{60}$ with $0<k<60$ that are in lowest terms as written.`,
      answer: "8",
      solution: String.raw`They are the $\varphi(60)=16$ fractions with $k$ a unit, and they pair as $\frac k{60}+\frac{60-k}{60}=1$: the sum is $8$.`
    },
    "r-phi1000": {
      kind: "practice",
      problem: String.raw`Compute $\varphi(1{,}000)$.`,
      answer: "400",
      solution: String.raw`$1{,}000\cdot\frac12\cdot\frac45=400$.`
    },
    "r-sigma360": {
      kind: "practice",
      problem: String.raw`Compute the sum of the positive divisors of $360$.`,
      answer: "1170",
      solution: String.raw`$360=2^3\cdot3^2\cdot5$, so $\sigma(360)=15\cdot13\cdot6=1{,}170$.`
    },
    "r-80": {
      kind: "practice",
      problem: String.raw`Find the remainder when $3^{2026}$ is divided by $80$.`,
      answer: "9",
      solution: String.raw`$80=16\cdot5$ and $\operatorname{lcm}\big(\varphi(16),\varphi(5)\big)=\operatorname{lcm}(8,4)=8$, so $3^8\equiv1\pmod{80}$. (Directly: $3^4=81\equiv1$.) Since $2026\equiv2\pmod8$, $3^{2026}\equiv9$.`
    },
    "r-ord10": {
      kind: "practice",
      problem: String.raw`How many residues modulo $41$ have order exactly $10$?`,
      answer: "4",
      solution: String.raw`$10\mid40$, so there are $\varphi(10)=4$, by {{ref:thm-ordcount}}.`
    },
    "r-sumunits100": {
      kind: "practice",
      problem: String.raw`Find the sum of all positive integers less than $100$ that are coprime to $100$.`,
      answer: "2000",
      solution: String.raw`$\varphi(100)=40$, and the sum is $\frac{100\cdot40}2=2000$.`
    },
    "r-inv24": {
      kind: "practice",
      problem: String.raw`Find the largest positive integer $n$ with $\varphi(n)=24$.`,
      answer: "90",
      solution: String.raw`Primes of $n$ satisfy $p-1\mid24$, so $p\in\{2,3,5,7,13\}$, and only $2$ and $3$ can be repeated. Take the largest prime first.
- $13\mid n$: $\varphi(n/13)=2$, so $n/13\in\{3,4,6\}$ and $n\in\{39,52,78\}$.
- $7\mid n$, $13\nmid n$: $\varphi(n/7)=4$ with $n/7$ built from $2,3,5$, so $n/7\in\{5,8,10,12\}$ and $n\in\{35,56,70,84\}$.
- $5$ the largest: $\varphi(n/5)=6$ with $n/5$ built from $2,3$, so $n/5\in\{9,18\}$ and $n\in\{45,90\}$.
- $n=2^a3^b$: $\varphi=2^a3^{b-1}=24$ gives $n=72$.

The largest is $90$, with $\varphi(90)=1\cdot6\cdot4=24$.`
    },
    "r-half": {
      kind: "practice",
      problem: String.raw`How many positive integers $n\le1{,}000$ satisfy $\varphi(n)=\dfrac n2$?`,
      answer: "9",
      solution: String.raw`The condition is $\prod_{p\mid n}\frac p{p-1}=2$. If $n$ is odd, the product has an odd numerator and an even denominator, so it is not $2$. If $n$ is even, the factor for $2$ is already $2$ and each odd prime would multiply it by more than $1$. So $n=2^a$, $a\ge1$: $2,4,\dots,512$, which is $9$ values.`
    },
    "r-hmmt23": {
      kind: "practice", slug: "2023-hmmt-november-general-8",
      answer: "3480", prompt: "Enter the sum.",
      hints: [String.raw`Both $a$ and $b$ are products of one factor per prime of $d$. What does that make their sums over all divisors?`],
      solution: String.raw`$8!=2^7\cdot3^2\cdot5\cdot7$. For $d=\prod p^{e_p}$, $a=\prod p^{\lfloor e_p/2\rfloor}$ and $b=\prod p^{e_p\bmod2}$. As $d$ runs over the divisors, the exponents run independently, so each sum over $d$ is a product over primes:
$$\begin{aligned}\sum a&=(1+1+2+2+4+4+8+8)\\&\qquad\cdot(1+1+3)(1+1)(1+1)\\&=30\cdot5\cdot2\cdot2=600,\end{aligned}$$
$$\begin{aligned}\sum b&=(4\cdot1+4\cdot2)(1+3+1)(1+5)(1+7)\\&=12\cdot5\cdot6\cdot8=2{,}880.\end{aligned}$$
The total is $600+2{,}880=3{,}480$.`
    },
    "r-hmmt21": {
      kind: "practice", slug: "2021-hmmt-february-algebra-and-number-theory-5",
      answer: "1024", prompt: "Enter $S/n$.",
      hints: [String.raw`Since $n$ is squarefree, each prime of $n$ goes into $x$, into $y$, or into neither. What does one prime contribute?`],
      solution: String.raw`$n$ is a product of distinct primes, and $xy\mid n$ means each prime $p\mid n$ divides $x$, or $y$, or neither (not both). The term $\varphi(x)y$ is a product of one factor per prime: $p-1$ if $p\mid x$, $p$ if $p\mid y$, $1$ otherwise. So
$$S=\prod_{p\mid n}\big((p-1)+p+1\big)=\prod_{p\mid n}2p=2^{10}n,$$
and $\frac Sn=1{,}024$.`
    },
    "r-lehigh21": {
      kind: "practice", slug: "2021-lehigh-math-contest-25",
      answer: "41", prompt: "Enter the number.",
      solution: String.raw`By {{ref:ex-cmimc18}}, $\varphi(n)\mid n$ exactly for $n=1$, $n=2^a$ and $n=2^a3^b$ with $a,b\ge1$. Below $2021$: $n=1$; the $10$ powers $2,\dots,1024$; and for $b=1,2,3,4,5,6$ the exponent $a$ runs up to $9,7,6,4,3,1$ (from $2^a<\frac{2021}{3^b}$), which is $30$ more. The total is $1+10+30=41$.`
    },
    "r-amc23": {
      kind: "practice", slug: "2023-amc-12a-22",
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`What does the equation give at $n=p$ and $n=p^2$? Could $f$ be multiplicative?`],
      solution: String.raw`On prime powers: $n=1$ gives $f(1)=1$; $n=p$ gives $f(p)+p=1$, $f(p)=1-p$; and for $n=p^k$, if $f\left(p^j\right)=1-p$ for $1\le j<k$, then
$$\begin{gathered}f\left(p^k\right)+\sum_{j=1}^{k-1}p^j(1-p)+p^k=1,\quad\text{so}\\f\left(p^k\right)=1-p^k-\left(p-p^k\right)=1-p.\end{gathered}$$
Let $g$ be the multiplicative function with $g\left(p^k\right)=1-p$. The sum $\sum_{d\mid n}d\,g(n/d)$ is multiplicative in $n$ (split $d$ and $n/d$ over coprime parts, as in {{ref:thm-multfn}}) and equals $1$ on prime powers by the computation above, so it is $1$ for all $n$. The equation determines $f$ one $n$ at a time, so $f=g$.

$2023=7\cdot17^2$, so $f(2023)=(1-7)(1-17)=96$. Choice (B).`
    },
    "ch-pumac10": {
      kind: "practice", slug: "2010-pumac-division-a-number-theory-4",
      answer: "1", prompt: "Enter $n$.",
      hints: [String.raw`Which prime of $n$ appears in $n\varphi(n)$ with the most factors, and how many does it bring?`],
      solution: String.raw`Let $n>1$ and let $p$ be its largest prime, $p^e\,\|\,n$. In $\varphi(n)=\prod q^{f-1}(q-1)$, the factor $p^{e-1}$ is the only source of $p$: for the other primes $q<p$ of $n$, $q-1<p$. So $p$ appears in $n\varphi(n)$ with exponent $e+(e-1)=2e-1$, which is odd, and $n\varphi(n)$ is not a square.

For $n=1$, $n\varphi(n)=1$ is a square. So $n=1$ is the only, and largest, such integer.`
    },
    "ch-pumac25": {
      kind: "practice", slug: "2025-pumac-division-a-number-theory-2",
      answer: "23", prompt: "Enter the number.",
      hints: [String.raw`Every odd prime power contributes an even factor to $\varphi(N)$. How many odd prime powers can $N$ have?`],
      solution: String.raw`For odd $N$, each prime power $p^e\,\|\,N$ contributes $p^{e-1}(p-1)$, which is even. Two different primes would make $4\mid\varphi(N)$. So $N=p^e$, with $e\ge2$ since $N$ is composite, and $4\nmid p^{e-1}(p-1)$ means $p\equiv3\pmod4$.

Count $p^e\le10^4$ with $e\ge2$ and $p\equiv3\pmod4$:
- $p=3$: $3^2,\dots,3^8$, that is $7$;
- $p=7$: $49,\ 343,\ 2{,}401$; $p=11$: $121,\ 1{,}331$; $p=19$: $361,\ 6{,}859$; $p=23$: $529$; that is $8$;
- $p=31,43,47,59,67,71,79,83$: only $p^2$ (all below $10^4$, and $103^2>10^4$); that is $8$.

The total is $7+8+8=23$.`
    },
    "ch-hmmt17": {
      kind: "practice", slug: "2017-hmmt-february-algebra-and-number-theory-5",
      answer: "49140", prompt: "Enter the sum.",
      hints: [String.raw`How does the symmetry in $a$, $b$ and $c$ simplify the sum? Since $2{,}310$ is a product of distinct primes, what choices make up a triple $(a,b,c)$?`],
      solution: String.raw`By symmetry among $a,b,c$, the sum is $3\sum_{abc=2310}a$. Now $2{,}310=2\cdot3\cdot5\cdot7\cdot11$, and a triple is a choice, for each prime, of which of $a,b,c$ it goes into. The value of $a$ is the product of the primes sent to $a$. So
$$\begin{aligned}\sum a=\prod_{p}(p+1+1)&=4\cdot5\cdot7\cdot9\cdot13\\&=16{,}380,\end{aligned}$$
each factor being $p$ (sent to $a$) plus $1$ (sent to $b$) plus $1$ (sent to $c$). The answer is $3\cdot16{,}380=49{,}140$.`
    },
    "ch-chmmc21": {
      kind: "practice", slug: "2021-chmmc-individual-12",
      answer: "2311", prompt: "Enter $N$.",
      hints: [String.raw`Which $n$ have $\varphi(n)$ small compared with $n$? How small can $\frac{\varphi(n)}n$ be when $n$ has $r$ distinct primes?`],
      solution: String.raw`The condition is $\varphi(n)\ge484$. Since $\varphi(2{,}310)=1\cdot2\cdot4\cdot6\cdot10=480$, $N>2{,}310$. We show $\varphi(n)\ge484$ for all $n\ge2{,}311$.

Let $n$ have $r$ distinct primes $p_1<\dots<p_r$. Since $p_i$ is at least the $i$-th prime, $\frac{\varphi(n)}n=\prod\left(1-\frac1{p_i}\right)$ is at least the same product over the first $r$ primes.
- $r\le4$: $\varphi(n)\ge\frac12\cdot\frac23\cdot\frac45\cdot\frac67\,n=\frac8{35}n\ge\frac{8\cdot2{,}311}{35}>528$.
- $r=5$ and the primes are $2,3,5,7,11$: $n$ is a multiple of $2{,}310$ above it, so $n\ge4{,}620$ and $\varphi(n)=\frac{16}{77}n\ge960$.
- $r=5$ otherwise: then $p_5\ge13$, so $\varphi(n)\ge\frac8{35}\cdot\frac{12}{13}\,n\ge\frac{96\cdot2{,}311}{455}>487$.
- $r\ge6$: $\varphi(n)\ge\prod(p_i-1)\ge1\cdot2\cdot4\cdot6\cdot10\cdot12=5{,}760$.

So $N=2{,}311$.`
    },
    "ch-pumac16": {
      kind: "practice", slug: "2016-pumac-division-a-number-theory-7",
      answer: "30576", prompt: "Enter the number.",
      hints: [String.raw`On which two remainders of $n$ does $n^n\bmod2017$ depend? For a base of a given order, which exponents give $1$?`],
      solution: String.raw`Let $p=2017$. The endpoint $p^2$ fails, and the $p(p-1)$ consecutive integers from $p$ to $p^2-1$ run once through every pair $(r,s)=(n\bmod p,\ n\bmod(p-1))$, by the CRT (the moduli $p$ and $p-1$ are coprime). By Fermat, $n^n\equiv r^s\pmod p$, so we count pairs with $r\ne0$ and $r^s\equiv1$.

For $r$ of order $d$, $r^s\equiv1$ exactly when $d\mid s$: $\frac{p-1}d$ values of $s$. By {{ref:thm-ordcount}} there are $\varphi(d)$ such $r$. So the count is
$$\sum_{d\mid2016}\varphi(d)\cdot\frac{2016}d.$$
As a function of $n$, $h(n)=\sum_{d\mid n}\varphi(d)\frac nd$ is multiplicative: for coprime $m,n$, write $d=d_1d_2$ as in the proof of {{ref:thm-multfn}}, and both factors split. For $q^e$ it is $\sum_{j=0}^e\varphi\left(q^j\right)q^{e-j}=q^e+e\left(q^e-q^{e-1}\right)$. With $2016=2^5\cdot3^2\cdot7$: $32+5\cdot16=112$, $9+2\cdot6=21$, $7+6=13$. The answer is $112\cdot21\cdot13=30{,}576$.`
    },
    "ch-chmmc12s": {
      kind: "practice", slug: "2012-chmmc-spring-individual-15",
      answer: "520", prompt: "Enter the number.",
      hints: [String.raw`Is there a unit modulo $125$ whose powers give every unit? For a fixed $b$, how many units satisfy $a^b\equiv1$?`],
      solution: String.raw`$a$ must be a unit modulo $125$; among $1,\dots,125$ there are $\varphi(125)=100$, one per unit residue.

__$2$ has order $100$.__ It divides $\varphi(125)=100$; $2^{10}=1{,}024\equiv24$, $2^{20}\equiv576\equiv76$, $2^{40}\equiv76^2\equiv26$, $2^{50}\equiv26\cdot24=624\equiv-1$. So the order divides neither $50$ nor $20$, and it is $100$. Hence the units are $2^t$, $0\le t\le99$.

__Counting.__ For fixed $b$, $\left(2^t\right)^b\equiv1$ exactly when $100\mid tb$, that is, when $\frac{100}{\gcd(b,100)}\mid t$: $\gcd(b,100)$ values of $t$. So the answer is $\sum_{b=1}^{100}\gcd(b,100)$. Sorting $b$ by $g=\gcd(b,100)$ as in {{ref:thm-gauss}}, $g$ occurs $\varphi\left(\frac{100}g\right)$ times, so the sum is $\sum_{g\mid100}g\,\varphi\left(\frac{100}g\right)$. This splits over $4\cdot25$: $4+2\cdot2=8$ and $25+2\cdot20=65$ (a prime power $q^e$ gives $q^e$ from $g=q^e$ and $q^e-q^{e-1}$ from each of the $e$ smaller $g$), and $8\cdot65=520$.`
    }
  },
  review: { title: "Review Problems", items: ["r-phi1000", "r-sigma360", "r-80", "r-ord10", "r-sumunits100", "r-inv24", "r-half", "r-hmmt23", "r-hmmt21", "r-lehigh21", "r-amc23"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac10", "ch-pumac25", "ch-chmmc12s", "ch-chmmc21", "ch-pumac16", "ch-bmt25", "ch-hmmt17"] },
  marks: { hard: ["ch-bmt25", "ch-hmmt17"] }
};
