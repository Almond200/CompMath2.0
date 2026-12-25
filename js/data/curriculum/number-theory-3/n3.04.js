// Number Theory III · curriculum/packets/N3.4.md and tools/curriculum/verify/n3_04.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.4"] = {
  title: "Arithmetic Functions, Divisor Sums and Multiplicative Structure",
  opening: {
    body: String.raw`Which divisors of $9!$ end in the digit $1$? A divisor $d=2^a3^b5^c7^e$ of $9!=2^7\cdot3^4\cdot5\cdot7$ is chosen one exponent at a time, and some conditions can be checked one exponent at a time too: $d$ is odd exactly when $a=0$, and $d$ is prime to $5$ exactly when $c=0$. The last digit is different. It depends on $3^b$ and $7^e$ together: $3^1$ ends in $3$ and $7^1$ ends in $7$, neither ends in $1$, but $3\cdot7=21$ does.

{{item:e-open}}

{{item:c-open}}

A condition that can be checked prime by prime turns a count into a product. A condition that ties two primes together, like a last digit, does not, and it has to be handled through the residues of the prime powers. This chapter sorts the questions about divisors and arithmetic functions into these two kinds, and adds the tools for the second.

Number Theory II proved that $\varphi$, $\tau$ and $\sigma$ are multiplicative, that a divisor sum of a multiplicative function is multiplicative, and that $\sum_{d\mid n}\varphi(d)=n$ (N2.4). Section 1 runs a divisor sum backwards, one prime power at a time, and counts divisors with a prescribed residue. Section 2 reverses a sum over the divisors of every integer up to a bound, which turns it into a sum of floor quotients, and splits that sum at $\sqrt N$. Section 3 counts coprime pairs by sorting all pairs by their gcd. Section 4 does the same with the Möbius function. Section 5 finds the least integer with a given number of divisors, and shows what a residue condition does to the answer.

### What you need

The chapter builds on Chapter N2.4 throughout, the residues of powers (N2.2) and the bounding of Section N2.8.4.

- A function $f$ on the positive integers is __multiplicative__ when $f(1)=1$ and $f(mn)=f(m)f(n)$ for coprime $m,n$. Then $f$ is known from its values at prime powers.
- For $n=\prod p_i^{e_i}$: $\tau(n)=\prod(e_i+1)$, $\sigma(n)=\prod\big(1+p_i+\dots+p_i^{e_i}\big)$ and $\varphi(n)=n\prod\left(1-\frac1{p_i}\right)$ (N2.4.1, N2.4.2).
- If $f$ is multiplicative, so is $F(n)=\sum_{d\mid n}f(d)$ (N2.4.2), and $\sum_{d\mid n}\varphi(d)=n$ (N2.4.4).
- $\lfloor N/d\rfloor$ is the number of multiples of $d$ in $1,\dots,N$.`
  },
  sections: {
    "N3.4.1": {
      body: String.raw`### Running a divisor sum backwards

A divisor sum $F(n)=\sum_{d\mid n}f(d)$ is a product over the primes of $n$ when $f$ is multiplicative. The reason is the product formula below. Read backwards, it recovers $f$ from $F$ one prime power at a time.

:::theorem prodform | The product formula and its inverse
Let $f$ be multiplicative and $n=\prod_{i=1}^rp_i^{e_i}$. Then
$$\sum_{d\mid n}f(d)=\prod_{i=1}^r\Big(1+f(p_i)+\dots+f\big(p_i^{e_i}\big)\Big).$$
Conversely, if $F(n)=\sum_{d\mid n}f(d)$ for all $n$, with $f$ and $F$ multiplicative, then $f(1)=1$ and
$$f\left(p^e\right)=F\left(p^e\right)-F\left(p^{e-1}\right)\qquad(e\ge1).$$
:::

__Proof.__ Expanding the product picks one term $f\left(p_i^{a_i}\right)$ from each bracket, with $0\le a_i\le e_i$, and multiplies them. Each choice of exponents gives the divisor $d=\prod p_i^{a_i}$ once, and since the prime powers are coprime, $\prod f\left(p_i^{a_i}\right)=f(d)$. So the expansion is $\sum_{d\mid n}f(d)$. For the converse, the divisors of $p^e$ are those of $p^{e-1}$ together with $p^e$ itself, so $F\left(p^e\right)-F\left(p^{e-1}\right)=f\left(p^e\right)$. $\square$

The converse is how a question of the form "find $f$ with $\sum_{d\mid n}f(d)=$ something" is answered: compute $F$ at consecutive prime powers and subtract.

{{item:e-inv}}

{{item:c-inv}}

### Divisors with a prescribed residue

The number of divisors of $n$ in a given residue class modulo $m$ is not a product in general. Choose the exponents one prime at a time, but keep track of the residue of each prime power, and multiply residues.

1. __Separable conditions.__ When the condition is a list of conditions on the individual exponents, such as "odd" or "prime to $5$" or "a perfect square", the count is a product of counts, one for each prime.
2. __Coupled conditions.__ When the condition is on the residue of the whole divisor modulo $m$, list the residue of each prime power $p^a$ modulo $m$, and count the exponent choices whose residues multiply to the target. Primes that divide $m$ are __nonunits__: their powers decide divisibility by the factors of $m$, so they are settled first, and the rest of the condition lives among the units.

{{item:c-sep}}

For example, modulo $4$ every odd prime is $\pm1$, so an odd divisor $\prod p_i^{a_i}$ is $\equiv1\pmod4$ exactly when the exponents of the primes $\equiv3\pmod4$ have an even sum. One parity bit couples all the exponents.

{{item:c-mod4}}

__Split the modulus.__ A number is $\equiv1\pmod{12}$ exactly when it is $\equiv1\pmod3$ and $\equiv1\pmod4$, since $3$ and $4$ are coprime. Each prime then contributes a sign modulo $3$ and a sign modulo $4$: modulo $12$ the primes $5,7,11$ give the pairs $(-1,1)$, $(1,-1)$ and $(-1,-1)$, so $5^a7^b11^c\equiv1\pmod{12}$ exactly when $a+c$ and $b+c$ are both even, that is, when $a,b,c$ have the same parity. The count depends on how many even and odd exponents each range offers, not only on its length.

__Residue states.__ When no such shortcut appears, count by states. Start with one way of reaching the residue $1$. For each prime in turn, multiply every state by each allowed power of the prime and add the counts that land on the same residue. Different exponent choices with the same residue still count separately, and at the end the count at the target residue is the answer. This is the state counting of Chapter C2.5, with residues as the states.

{{item:c-crt}}

{{item:e-six}}

The 2026 AIME I problem 8 (Number Theory II, N2.11) is the same count: the primes $7,11,13,17$ of $17{,}017$ are $7,11,1,5$ modulo $12$, and since $17\equiv5\equiv7\cdot11$, a divisor $7^a11^b13^c17^d$ is $\equiv7^{a+d}11^{b+d}\pmod{12}$: two parity bits decide the residue. If one of the primes divided $12$, the unit argument would fail, and a table of that prime's residues would be needed, as in {{ref:e-six}}.

{{item:e-hmmt16}}

### Practice

{{item:p-pumac15}}

{{item:p-bmt23}}

{{item:p-aime00}}

{{item:p-aime87}}

{{item:p-pumac18}}`
    },
    "N3.4.2": {
      body: String.raw`### Reversing a sum over divisors

Add up $\tau(1)+\tau(2)+\dots+\tau(N)$. Each term counts divisors, so the sum counts the pairs $(d,n)$ with $d\mid n\le N$. Count the same pairs by $d$ first: $d$ divides $\lfloor N/d\rfloor$ of the numbers up to $N$. So the sum is $\sum_{d\le N}\lfloor N/d\rfloor$. The same exchange works with a weight on each divisor.

:::theorem swap | Reversing a summatory divisor sum
For any function $g$ and $N\ge1$,
$$\sum_{n=1}^N\sum_{d\mid n}g(d)=\sum_{d=1}^Ng(d)\left\lfloor\frac Nd\right\rfloor.$$
:::

__Proof.__ Both sides add $g(d)$ once for each pair $(d,n)$ with $d\mid n$ and $n\le N$. On the left the pairs are grouped by $n$. On the right they are grouped by $d$, and $d$ has $\lfloor N/d\rfloor$ multiples up to $N$. $\square$

The theorem is used in both directions. Read left to right, it turns a sum of $\tau(n)$ or $\sigma(n)$ into floor quotients. Read right to left, it says that a sum $\sum_dg(d)\lfloor N/d\rfloor$ with a strange weight $g$ is the summatory function of $h(m)=\sum_{d\mid m}g(d)$, which is often much simpler, and by {{ref:prodform}} it is multiplicative when $g$ is.

{{item:e-sigma}}

{{item:e-pumac22}}

### The hyperbola split

The pairs $(d,n)$ with $d\mid n\le N$ are the lattice points $(a,b)=(d,n/d)$ with $ab\le N$, under the hyperbola $ab=N$ ({{ref:fig:hyper}}). Counting them by columns gives $\sum_a\lfloor N/a\rfloor$, which has $N$ terms. Most of the columns are short. Count the tall part by columns and the long part by rows.

:::theorem hyper | The hyperbola split
Let $s=\left\lfloor\sqrt N\right\rfloor$. Then
$$\sum_{n=1}^N\tau(n)=2\sum_{a=1}^s\left\lfloor\frac Na\right\rfloor-s^2.$$
More generally, for functions $f$ and $g$ with $F(x)=\sum_{a\le x}f(a)$ and $G(x)=\sum_{b\le x}g(b)$,
$$\begin{aligned}\sum_{ab\le N}f(a)g(b)&=\sum_{a\le s}f(a)\,G\!\left(\tfrac Na\right)\\&\quad+\sum_{b\le s}g(b)\,F\!\left(\tfrac Nb\right)-F(s)G(s).\end{aligned}$$
:::

__Proof.__ A lattice point with $ab\le N$ cannot have both $a>s$ and $b>s$, since then $ab\ge(s+1)^2>N$. So every point lies in the strip $a\le s$ or the strip $b\le s$. The first strip holds the points with $a\le s$ and $b\le N/a$, weighted sum $\sum_{a\le s}f(a)G(N/a)$, and the second strip is the same with the roles exchanged. The points in both strips are the $s\times s$ square, with weighted sum $F(s)G(s)$, and it has been counted twice. Take $f=g=1$ for the first formula. $\square$

{{fig:hyper}}

{{item:c-tau100}}

### Equal floor quotients

The sum $\sum_{d\le N}\lfloor N/d\rfloor$ has $N$ terms, but the quotient $\lfloor N/d\rfloor$ takes few values. For $d\le s$ the values $\lfloor N/d\rfloor$ are all different, since for $d<s$ the gap $\frac Nd-\frac N{d+1}=\frac N{d(d+1)}$ is at least $1$, and they are at least $s$. For $d>s$ the quotient is less than $\sqrt N$, so it is one of $1,\dots,s$. Each value $q$ is taken for the block of $d$ with $\frac N{q+1}<d\le\frac Nq$.

Count the values exactly. The small values $q=1,\dots,s$ all occur: the value $q$ is $\lfloor N/d\rfloor$ for $d=\lfloor N/q\rfloor$. The large values $\lfloor N/d\rfloor$, $d\le s$, are $s$ more, but the smallest of them, $\lfloor N/s\rfloor$, equals $s$ when $N<s(s+1)$. So there are $2s-1$ values when $s^2\le N<s^2+s$, and $2s$ values when $s^2+s\le N<(s+1)^2$. Compare a square with its predecessor: $N=s^2$ gives $2s-1$, and $N=s^2-1$, whose root is $s-1$ and which is at least $(s-1)^2+(s-1)$, gives $2s-2$.

The same comparison of $N$ with $N-1$ answers a different question. Every quotient $\lfloor N/d\rfloor$ exceeds $\lfloor(N-1)/d\rfloor$ by $1$ when $d\mid N$ and by $0$ otherwise, so
$$\sum_{d\le N}\left\lfloor\frac Nd\right\rfloor-\sum_{d\le N-1}\left\lfloor\frac{N-1}d\right\rfloor=\tau(N).$$
That is {{ref:swap}} again, one row at a time.

{{item:c-blocks}}

### Products of divisors

Multiplying $d$ by $n/d$ over all $\tau(n)$ divisors $d$ gives $n^{\tau(n)}$, and it counts every divisor twice, once as $d$ and once as $n/d$. So the product of the divisors is $n^{\tau(n)/2}$. A condition on a product of divisors is therefore a condition on $\tau(n)$.

### The largest odd divisor

Not every sum of a divisor function needs an exchange. Let $u(n)$ be the largest odd divisor of $n$ and $S(N)=u(1)+u(2)+\dots+u(N)$. For odd $n$, $u(n)=n$. For even $n$, $u(n)=u\left(\frac n2\right)$. So the even terms of a sum are a shorter sum of the same kind.

:::theorem oddpart | Sums of largest odd divisors
For $n\ge1$, $\;S(2n)=n^2+S(n)$. If $N$ is odd, $S(N)=N+S(N-1)$.
:::

__Proof.__ The odd numbers up to $2n$ contribute $1+3+\dots+(2n-1)=n^2$. The even numbers $2,4,\dots,2n$ contribute $u(1)+u(2)+\dots+u(n)=S(n)$. The second formula splits off the last term. $\square$

{{item:e-odd32}}

The same split works for the largest divisor that is not divisible by a given prime $p$: the numbers that $p$ does not divide contribute themselves, and the multiples of $p$ repeat the sum up to $\lfloor N/p\rfloor$.

### Practice

{{item:p-odd100}}

{{item:p-three27}}

{{item:p-lehigh25}}

{{item:p-smt20}}

{{item:p-arml19}}

{{item:p-aime87b}}

{{item:p-bmt17}}`
    },
    "N3.4.3": {
      body: String.raw`### Sorting pairs by their gcd

How many ordered pairs $(a,b)$ with $1\le a,b\le M$ are coprime? Call the number $C(M)$. For one fixed number $n$ the count of $k\le n$ prime to $n$ is $\varphi(n)$, found by inclusion–exclusion over the primes of $n$. Here there is no fixed $n$: the two coordinates range independently, and every prime up to $M$ can be a common factor. A table of prime factors cannot be multiplied either: $a$ and $b$ are not divisors of one fixed number, so their exponents at different primes are not chosen independently (with $a\le M$, a large power of $2$ in $a$ leaves room only for small powers of $3$). Sort all $M^2$ pairs by their gcd instead.

:::theorem gcdclass | Exact gcd classes
For $M\ge1$, the pairs in $[1,M]^2$ with gcd exactly $g$ are the pairs $(ga',gb')$ with $(a',b')$ coprime in $\left[1,\lfloor M/g\rfloor\right]^2$. Hence
$$M^2=\sum_{g=1}^MC\left(\left\lfloor\frac Mg\right\rfloor\right),$$
$$C(M)=M^2-\sum_{g=2}^MC\left(\left\lfloor\frac Mg\right\rfloor\right).$$
:::

__Proof.__ If $\gcd(a,b)=g$, then $a=ga'$ and $b=gb'$ with $\gcd(a',b')=1$ and $a',b'\le M/g$. Conversely each such $(a',b')$ gives a pair with gcd exactly $g$. Adding over $g$ counts each pair once. $\square$

The recurrence subtracts the larger exact gcd classes first: the class of $g$ has $C\left(\lfloor M/g\rfloor\right)$ pairs, and $\lfloor M/g\rfloor$ is small when $g$ is large. By the previous section the quotients $\lfloor M/g\rfloor$ take only about $2\sqrt M$ values, so the recurrence needs only those.

{{item:e-stress}}

{{item:c-c10}}

### One fixed denominator

For a fixed $n$ and an interval, use inclusion–exclusion over the primes of $n$. With $P(x)$ the number of $k$ with $1\le k\le x$ and $\gcd(k,n)=1$,
$$P(x)=\sum_{d\mid\operatorname{rad}(n)}(-1)^{\omega(d)}\left\lfloor\frac xd\right\rfloor,$$
where $\operatorname{rad}(n)$ is the product of the distinct primes of $n$ and $\omega(d)$ is the number of primes of $d$. The count on $[a,b]$ is $P(b)-P(a-1)$: the left endpoint belongs to the interval, so subtract the count up to $a-1$, not up to $a$.

{{item:c-int}}

### Weighted gcd classes

The same sorting works for one modulus with weights. The $k\le n$ with $\gcd(k,n)=d$ are $k=dj$ with $j\le n/d$ and $\gcd(j,n/d)=1$, and there are $\varphi(n/d)$ of them. So for any function $h$,
$$\sum_{k=1}^nh\big(\gcd(k,n)\big)=\sum_{d\mid n}h(d)\,\varphi\!\left(\frac nd\right).$$
With $h(d)=1$ this is $\sum_{d\mid n}\varphi(d)=n$ again. With $h(d)=d$ the sum $\sum_{k\le n}\gcd(k,n)=\sum_{d\mid n}d\,\varphi(n/d)$ is multiplicative in $n$, since the term $d\,\varphi(n/d)$ factors over the primes of $n$ when $d$ is chosen one prime power at a time, as in {{ref:prodform}}. At a prime power it is $\sum_{i=0}^ep^i\varphi\left(p^{e-i}\right)=(e+1)p^e-ep^{e-1}$. Sums of powers of the units of $n$ come from the full sum $\sum_{k\le n}k^j$ by the inclusion–exclusion of the previous subsection: the multiples of $d$ contribute $d^j\sum_{i\le n/d}i^j$ in place of $\lfloor n/d\rfloor$.

{{item:e-pumac21}}

### Practice

{{item:p-hmmt24}}

{{item:p-bmt19}}

{{item:p-pumacb21}}`
    },
    "N3.4.4": {
      body: String.raw`### The Möbius function

Section 5 does not use this section, but Chapter N3.8 uses Möbius inversion ({{ref:mobius}}) to count primitive words.

The recurrence of {{ref:gcdclass}} can be solved once and for all. Look for the function $\mu$ whose divisor sum is as simple as possible:
$$\sum_{d\mid n}\mu(d)=[n=1],$$
where $[n=1]$ is $1$ for $n=1$ and $0$ otherwise. The right side is multiplicative, so by {{ref:prodform}} the multiplicative solution has $\mu\left(p^e\right)=[p^e=1]-[p^{e-1}=1]$: that is $\mu(p)=-1$ and $\mu\left(p^e\right)=0$ for $e\ge2$. So $\mu(n)=(-1)^r$ when $n$ is a product of $r$ distinct primes, and $\mu(n)=0$ when a square greater than $1$ divides $n$. The divisor sum also determines $\mu$ completely, one $n$ at a time, since $\mu(n)=[n=1]-\sum_{d\mid n,\,d<n}\mu(d)$. So this is the only solution, multiplicative or not. The inclusion–exclusion sign $(-1)^{\omega(d)}$ over squarefree $d$ in the previous section is $\mu(d)$.

:::theorem mobius | Möbius inversion | = Möbius inversion
For any functions $f$ and $F$ on the positive integers,
$$\begin{gathered}F(n)=\sum_{d\mid n}f(d)\ \text{for all }n\\\iff f(n)=\sum_{d\mid n}\mu\!\left(\frac nd\right)F(d)\ \text{for all }n.\end{gathered}$$
:::

__Proof.__ Suppose the left side holds. Then
$$\sum_{d\mid n}\mu\!\left(\frac nd\right)F(d)=\sum_{d\mid n}\mu\!\left(\frac nd\right)\sum_{c\mid d}f(c).$$
Exchange the sums: $c$ runs over the divisors of $n$, and for fixed $c$, $d=ce$ runs over the multiples of $c$ dividing $n$, so $e$ runs over the divisors of $n/c$ and $n/d=(n/c)/e$. The inner sum is $\sum_{e\mid n/c}\mu\left(\frac{n/c}e\right)=[n/c=1]$, so only $c=n$ survives and the total is $f(n)$. Conversely, if $f$ is given by the right side, then $\sum_{d\mid n}f(d)=\sum_{d\mid n}\sum_{c\mid d}\mu(d/c)F(c)=\sum_{c\mid n}F(c)\sum_{e\mid n/c}\mu(e)=F(n)$. $\square$

The prime-power rule of {{ref:prodform}} is the special case in which $f$ and $F$ are multiplicative. Möbius inversion needs no such assumption, and the shortcut fails without it ({{ref:e-notmult}}).

{{item:e-notmult}}

{{item:c-mu}}

### The primitive count again

With $\mu$, the gcd classes collapse. For a pair $(a,b)$ in $[1,M]^2$ the sum $\sum_{d\mid\gcd(a,b)}\mu(d)$ is $1$ when the pair is coprime and $0$ otherwise. Add over all pairs and exchange the sums: $d$ divides both $a$ and $b$ for $\lfloor M/d\rfloor^2$ pairs. So
$$C(M)=\sum_{d=1}^M\mu(d)\left\lfloor\frac Md\right\rfloor^2.$$
This solves the recurrence of {{ref:gcdclass}} in closed form. The same indicator trick counts squarefree numbers: $n$ is squarefree exactly when $\sum_{d^2\mid n}\mu(d)=1$.

{{item:e-c6}}

### Square roots of a divisor sum

Some problems define $f$ by a divisor sum of $f$ with itself, $\sum_{d\mid n}f(d)f(n/d)=G(n)$. Such an equation determines $f(n)$ from the values at smaller divisors, once $f(1)$ is chosen: the terms $d=1$ and $d=n$ give $2f(1)f(n)$ and the others are known.

:::theorem root | The square root of the constant $1$
There is exactly one function $h$ with $h(1)=1$ and $\sum_{d\mid n}h(d)h(n/d)=1$ for every $n$. It is multiplicative, with
$$h\left(p^e\right)=\binom{2e}e\Big/4^e.$$
:::

__Proof.__ Uniqueness: $2h(n)=1-\sum_{1<d<n}h(d)h(n/d)$ fixes $h(n)$ from smaller values. Existence: let $c_e=\binom{2e}e/4^e$. For any number $t$ put $\binom te=\frac{t(t-1)\cdots(t-e+1)}{e!}$. Then $\binom{-1}e=(-1)^e$, and
$$\binom{-1/2}e=\frac{(-1)(-3)\cdots(-(2e-1))}{2^e\,e!}.$$
Multiplying the top and the bottom by $2\cdot4\cdots(2e)=2^e\,e!$ turns this into $\frac{(-1)^e(2e)!}{4^e\,e!\,e!}=(-1)^ec_e$.
Vandermonde's identity (C2.3.3), $\sum_i\binom si\binom t{e-i}=\binom{s+t}e$, holds for nonnegative integers $s,t$. For a fixed such $t$, both sides are polynomials in $s$ of degree at most $e$ that agree at infinitely many points, so they agree for every number $s$; then, for a fixed $s$, the same argument in $t$ gives every $t$. At $s=t=-\frac12$ it reads $\sum_i(-1)^ic_i\,(-1)^{e-i}c_{e-i}=(-1)^e$, that is, $\sum_{i=0}^ec_ic_{e-i}=1$ for every $e$. Define $h$ to be multiplicative with $h\left(p^e\right)=c_e$. Then $\sum_{d\mid n}h(d)h(n/d)$ is multiplicative in $n$ (the function $d\mapsto h(d)h(n/d)$ factors over the primes of $n$, as in {{ref:prodform}}), and at $p^e$ it is $\sum_ic_ic_{e-i}=1$. $\square$

{{item:e-hmmt19}}

### Practice

{{item:p-sqf}}

{{item:p-smt24}}

{{item:p-cmimc20}}`
    },
    "N3.4.5": {
      body: String.raw`### The least integer with a given number of divisors

To find the least $n$ with $\tau(n)=k$, two moves improve any candidate without changing $\tau$.

:::theorem least | The least integer with $\tau(n)=k$
Let $n=p_1^{e_1}\cdots p_r^{e_r}$ be the least integer with $\tau(n)=k$, with $e_i\ge1$ and $p_1<\dots<p_r$. Then $p_1,\dots,p_r$ are the first $r$ primes, and $e_1\ge e_2\ge\dots\ge e_r$. So $n=2^{e_1}3^{e_2}5^{e_3}\cdots$, where $(e_1+1)(e_2+1)\cdots=k$ is a factorization of $k$ into factors at least $2$, written in decreasing order.
:::

__Proof.__ __No prime is skipped.__ If a prime $q<p_i$ does not divide $n$, replace $p_i$ by $q$: the exponents, and so $\tau$, are unchanged, and $n$ decreases. __Swap.__ If $p_i<p_j$ but $e_i<e_j$, exchange the two exponents. The value of $\tau$ is unchanged, and $n$ is multiplied by $\left(p_i/p_j\right)^{e_j-e_i}<1$. Either move contradicts minimality. $\square$

So the search runs over the factorizations of $k$, which are the __multiplicative partitions__ $k=m_1m_2\cdots m_r$ with $m_1\ge m_2\ge\dots\ge2$, each giving $2^{m_1-1}3^{m_2-1}\cdots$. List them by their first factor, and stop a branch as soon as its partial product exceeds the best value found so far.

{{item:e-24}}

{{item:c-12}}

### A residue condition breaks the swap

Add a condition such as $n\equiv3\pmod4$, or "$n$ is a multiple of $75$", and the theorem can fail: skipping a prime or swapping two exponents changes the residue, so the improved candidate may break the condition. The search then runs over the factorizations again, but each assignment of exponents to primes is checked against the condition, and the primes forced by the condition are placed first.

{{item:e-res}}

{{item:e-aime90}}

### Maximizing a ratio

A ratio such as $\tau(n)/n^c$ is a product over the primes of $n$ of the factors $(e+1)/p^{ec}$. So the maximum is found one prime at a time: for each prime choose the exponent that maximizes its own factor. Only finitely many primes have a factor bigger than $1$ at any positive exponent.

{{item:e-amc21}}

### Practice

{{item:p-umd26}}

{{item:p-lehigh13}}

{{item:p-aime00ii}}

{{item:p-smt22}}

{{item:p-bmt24}}

{{item:p-arml14}}

{{item:p-hmmtn25}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- A divisor sum of a multiplicative function is a product over the primes, and it is inverted at prime powers by $f\left(p^e\right)=F\left(p^e\right)-F\left(p^{e-1}\right)$ ({{ref:prodform}}).
- A condition checked prime by prime turns a count of divisors into a product. A residue condition couples the primes; list the residues of the prime powers and count the products, settling the primes that divide the modulus first.
- $\sum_{n\le N}\sum_{d\mid n}g(d)=\sum_{d\le N}g(d)\lfloor N/d\rfloor$, in both directions ({{ref:swap}}).
- The lattice points under $ab=N$ lie in the strip $a\le s$ or the strip $b\le s$, which overlap in an $s\times s$ square ({{ref:hyper}}). A sum of largest odd divisors reduces to half its length ({{ref:oddpart}}). The quotients $\lfloor N/d\rfloor$ take $2s-1$ or $2s$ values.
- Sorting pairs by their gcd gives $M^2=\sum_gC\left(\lfloor M/g\rfloor\right)$ ({{ref:gcdclass}}), and $\sum_{k\le n}h(\gcd(k,n))=\sum_{d\mid n}h(d)\varphi(n/d)$.
- Möbius inversion recovers $f$ from $F=\sum_{d\mid n}f(d)$ with no multiplicativity assumed ({{ref:mobius}}), and $C(M)=\sum_d\mu(d)\lfloor M/d\rfloor^2$. The divisor-sum square root of $1$ is $\binom{2e}e/4^e$ at $p^e$ ({{ref:root}}).
- The least $n$ with $\tau(n)=k$ uses the first primes with weakly decreasing exponents ({{ref:least}}); a residue condition can break this.

### Signals to look for

- "Divisors of $N$ that leave remainder $r$": separable or coupled? Settle the primes dividing the modulus first.
- "Find $f$ with $\sum_{d\mid n}f(d)=\dots$": prime-power differences if everything is multiplicative, Möbius inversion if not.
- A sum $\sum_d g(d)\lfloor N/d\rfloor$, or $\sum_{n\le N}\tau(n)$ or $\sigma(n)$: reverse it.
- Coprime pairs, or a sum over pairs weighted by their gcd: sort by the gcd, or use $\sum_{d\mid\gcd}\mu(d)$.
- "Least $n$ with $k$ divisors": the factorizations of $k$, exponents decreasing on $2,3,5,\dots$, unless a residue condition intervenes.
- A ratio $\tau(n)/n^c$ or $f(n)/n$ to maximize: optimize each prime separately.

### Where this goes next

Chapter N3.5 counts solutions of quadratic congruences, which are multiplicative in the modulus. Chapter N3.8 replaces independent exponents by admissible digits, and Chapter N3.9 counts primitive lattice points and reduced fractions with the gcd classes of Section N3.4.3 and the floor blocks of Section N3.4.2.

### Reference cards

- [[multiplicative-functions]] Multiplicative functions and the product over prime powers.
- [[number-of-divisors]] The divisor-counting function.
- [[sum-of-divisors]] The divisor-sum function.
- [[product-of-divisors]] The product of the divisors.
- [[eulers-totient]] The totient and its formula.
- [[totient-divisor-sum]] The divisor sum of the totient.
- [[mobius-inversion]] The Möbius function and inversion.`
  },
  items: {
    "e-odd32": {
      kind: "example", 
      title: "Halving to the end",
      problem: String.raw`Find the sum of the largest odd divisors of $1,2,\dots,32$.`,
      solution: String.raw`Apply {{ref:oddpart}} five times:
$$\begin{aligned}S(32)&=16^2+S(16)\\&=16^2+8^2+4^2+2^2+1^2+S(1)\\&=256+64+16+4+1+1=342.\end{aligned}$$
The last $1$ is easy to lose. It is $S(1)$, the contribution of $32$ itself, whose largest odd divisor is $1$.

In general $S\left(2^k\right)=\frac{4^k-1}3+1=\frac{4^k+2}3$. For large $N$ the sum is close to $\frac{N^2}3$.`
    },
    "p-odd100": {
      kind: "practice", answer: "3344", prompt: "Enter a number.",
      title: "Up to one hundred",
      problem: String.raw`Find the sum of the largest odd divisors of $1,2,\dots,100$.`,
      solution: String.raw`By {{ref:oddpart}},
$$\begin{aligned}S(100)&=50^2+S(50),\\S(50)&=25^2+S(25),\\S(25)&=25+S(24)=25+12^2+S(12),\\S(12)&=6^2+3^2+S(3).\end{aligned}$$
And $S(3)=1+1+3=5$. So $S(12)=50$, $S(25)=219$, $S(50)=844$ and $S(100)=3{,}344$.`
    },
    "p-three27": {
      kind: "practice", answer: "274", prompt: "Enter a number.",
      title: "Without the factor three",
      problem: String.raw`For each $n$ let $t(n)$ be the largest divisor of $n$ that is not divisible by $3$. Find $t(1)+t(2)+\dots+t(27)$.`,
      solution: String.raw`Let $T(N)$ be the sum up to $N$. The numbers up to $3m$ that are not divisible by $3$ have the sum $\frac{3m(3m+1)}2-3\cdot\frac{m(m+1)}2=3m^2$. The multiples of $3$ contribute $T(m)$. So $T(3m)=3m^2+T(m)$, and
$$\begin{aligned}T(27)&=3\cdot81+3\cdot9+3\cdot1+T(1)\\&=243+27+3+1=274.\end{aligned}$$`
    },
    "r-odd63": {
      kind: "practice", answer: "1365", prompt: "Enter a number.",
      title: "A sum of odd parts",
      problem: String.raw`Every positive integer $n$ is $2^a\cdot b$ with $b$ odd in exactly one way. Find the sum of the numbers $b$ for $n=1,2,\dots,63$.`,
      solution: String.raw`The number $b$ is the largest odd divisor of $n$. The odd $n$ contribute $1+3+\dots+63=32^2$. The even $n=2m$ with $m\le31$ contribute the same sum up to $31$, and there the odd numbers give $16^2$. Continuing,
$$32^2+16^2+8^2+4^2+2^2+1^2=\frac{4^6-1}3=1{,}365.$$`
    },
    "e-open": {
      kind: "example",
      slug: "2025-hmmt-february-algebra-and-number-theory-1",
      answer: "103",
      solution: String.raw`__Separable part.__ A divisor ending in $1$ is odd and prime to $5$, so it is $3^b7^e$ with $0\le b\le4$ and $0\le e\le1$.

__Coupled part.__ Modulo $10$ the powers of $3$ are $1,3,9,7,1$ for $b=0,\dots,4$. With $e=0$ we need $3^b\equiv1$: $b=0$ or $4$, giving $1$ and $81$. With $e=1$ we need $3^b\cdot7\equiv1$, that is $3^b\equiv3$: $b=1$, giving $21$.

The total is $1+21+81=\boxed{103}$.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "8",
      q: String.raw`$12!=2^{10}\cdot3^5\cdot5^2\cdot7\cdot11$. How many divisors of $12!$ end in the digit $1$?`,
      solution: String.raw`Such a divisor is $3^b7^e11^c$ with $b\le5$ and $e,c\le1$. Since $11\equiv1\pmod{10}$, $c$ is free. Modulo $10$, $3^b\cdot7^e\equiv1$ needs $b\in\{0,4\}$ when $e=0$ and $3^b\equiv3$, $b\in\{1,5\}$, when $e=1$. That is $4$ choices of $(b,e)$, times $2$ for $c$: $\boxed{8}$.`
    },
    "e-inv": {
      kind: "example",
      title: "A divisor sum equal to $\\tau(n)^2$",
      problem: String.raw`Find the function $f$ with $\sum_{d\mid n}f(d)=\tau(n)^2$ for every $n$.`,
      solution: String.raw`__Multiplicative data.__ $F(n)=\tau(n)^2$ is multiplicative, and so is the solution $f$ (it is unique, by solving for $f(n)$ one $n$ at a time, and the multiplicative function with the differences below is a solution by {{ref:prodform}}).

__Differences.__ $f\left(p^e\right)=(e+1)^2-e^2=2e+1$.

__Recognize.__ $2e+1=\tau\left(p^{2e}\right)$, so $f(n)=\tau\left(n^2\right)$. For example, $n=12$: the divisors give $\tau(1)+\tau(4)+\tau(9)+\tau(16)+\tau(36)+\tau(144)=1+3+3+5+9+15=36=\tau(12)^2$.`
    },
    "c-inv": {
      kind: "checkpoint",
      answer: "96",
      q: String.raw`The function $f$ satisfies $\sum_{d\mid n}f(d)=n^2$ for every $n$. Find $f(12)$.`,
      solution: String.raw`$n^2$ is multiplicative, so $f\left(p^e\right)=p^{2e}-p^{2e-2}$. Then $f(12)=f(4)f(3)=(16-4)(9-1)=\boxed{96}$.`
    },
    "c-sep": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Let $n=2^4\cdot3^3\cdot5^2\cdot7$. For which condition on a divisor $d$ of $n$ is the number of such divisors a product of one count for each prime?`,
      choices: [String.raw`$d\equiv1\pmod3$`, String.raw`$d$ is a perfect cube`, String.raw`$d$ ends in the digit $1$`, String.raw`$d<\sqrt n$`],
      solution: String.raw`(B) is separable: $d=2^a3^b5^c7^e$ is a cube exactly when each exponent is a multiple of $3$, so the count is $2\cdot2\cdot1\cdot1=4$. (A) is the tempting one, since each prime has a fixed residue modulo $3$, but the residues of $2^a$, $5^c$ and $7^e$ multiply, so the condition is $3\nmid d$ and $(-1)^{a+c}\equiv1\pmod3$, which ties $a$ and $c$ together. (C) is a residue condition modulo $10$ and couples $3$ and $7$, as in the opening. (D) compares the size of the whole divisor and couples every exponent.`
    },
    "c-mod4": {
      kind: "checkpoint",
      answer: "36",
      q: String.raw`How many divisors of $3^5\cdot7^3\cdot11^2$ leave remainder $1$ on division by $4$?`,
      solution: String.raw`All three primes are $\equiv-1\pmod4$, so $3^a7^b11^c\equiv(-1)^{a+b+c}$. Of the $6\cdot4\cdot3=72$ choices, exactly half have $a+b+c$ even, since $a$ takes $3$ even and $3$ odd values whatever $b$ and $c$ are: $\boxed{36}$.`
    },
    "c-crt": {
      kind: "checkpoint",
      answer: "35",
      q: String.raw`How many divisors of $5^4\cdot7^4\cdot11^4$ are $\equiv1\pmod{12}$?`,
      solution: String.raw`The exponents $a,b,c$ must have the same parity. Each range $0,\dots,4$ has three even and two odd values, so the count is $3^3+2^3=\boxed{35}$. The parity counts of the ranges decide it, not their lengths alone.`
    },
    "e-six": {
      kind: "example",
      title: "A residue with a nonunit",
      answer: "55",
      problem: String.raw`How many divisors of $2^{20}\cdot3^{10}$ end in the digit $6$?`,
      solution: String.raw`__The nonunit.__ The prime $2$ divides $10$. A number ends in $6$ exactly when it is even and $\equiv1\pmod5$. Evenness is the separable condition $a\ge1$ for $d=2^a3^b$.

__The units.__ Modulo $5$, $3$ has order $4$ and $2\equiv3^3$. So $2^a3^b\equiv3^{3a+b}$, which is $1$ exactly when $3a+b\equiv0$, that is $b\equiv a\pmod4$.

For $1\le a\le20$ each residue of $a$ modulo $4$ occurs five times. The $b$ in $0,\dots,10$ with $b\equiv0,1,2,3\pmod4$ number $3,3,3,2$. Total $5(3+3+3+2)=\boxed{55}$.`
    },
    "e-hmmt16": {
      kind: "example",
      slug: "2016-hmmt-february-combinatorics-3",
      answer: "2520",
      solution: String.raw`__Positive pairs first.__ $720=2^4\cdot3^2\cdot5$ has $5\cdot3\cdot2=30$ divisors, so $900$ ordered pairs. The condition "$ab$ divides $720$" couples $a$ and $b$, but only prime by prime: with exponents $i$ and $j$ of $p$ in $a$ and $b$, it says $i+j\le e$ at every prime. That is separable, so it is the easier side to count.

__Count by prime.__ For exponent $e$ the pairs $(i,j)$ with $i+j\le e$ number $\binom{e+2}2$: $15$, $6$ and $3$ for $e=4,2,1$. So $15\cdot6\cdot3=270$ positive pairs have $ab\mid720$, and $900-270=630$ do not.

__Signs.__ The problem allows negative integers. The signs of $a$ and $b$ are free, so the answer is $4\cdot630=\boxed{2{,}520}$.`
    },
    "p-pumac15": {
      kind: "practice",
      slug: "2015-pumac-division-a-number-theory-6",
      answer: "864",
      solution: String.raw`__Multiplicative.__ $d(t)^3$ is multiplicative, so the sum is a product over the primes of $n$ ({{ref:prodform}}). At $p^e$ it is $\sum_{i=0}^e(i+1)^3=\left(\frac{(e+1)(e+2)}2\right)^2$, the square of a triangular number $T_{e+1}$.

__Divisibility.__ The product is divisible by $35$ exactly when some $T_{e+1}$ is a multiple of $5$ and some (possibly the same) is a multiple of $7$. With $k=e+1$: $5\mid\frac{k(k+1)}2$ first at $k=4$, and $7\mid\frac{k(k+1)}2$ first at $k=6$; both at once first at $k=14$.

__Least $n$.__ One prime with $e=13$ gives at least $2^{13}=8{,}192$. Two primes with exponents $3$ and $5$ give at least $2^5\cdot3^3=864$; exponents $3$ and $6$ give more. So $n=\boxed{864}$.`
    },
    "p-bmt23": {
      kind: "practice",
      slug: "2023-bmt-discrete-math-8",
      answer: "232",
      solution: String.raw`__Multiplicative.__ $S_0=1$ is multiplicative. If $S_{k-1}$ is, so is $d\,S_{k-1}(d)$, and so is its divisor sum $S_k$ ({{ref:prodform}}).

__Prime values.__ $S_k(p)=1+p\,S_{k-1}(p)$ with $S_0(p)=1$, so $S_k(p)=1+p+\dots+p^k=\frac{p^{k+1}-1}{p-1}$. Hence
$$S_{30}(30)=\left(2^{31}-1\right)\cdot\frac{3^{31}-1}2\cdot\frac{5^{31}-1}4.$$

__Modulo $1001=7\cdot11\cdot13$.__ Modulo $7$ and modulo $11$ the orders of $2,3,5$ divide $6$ and $10$, and $31\equiv1$ modulo both, so each factor is $\frac{p-1}{p-1}=1$, and the product is $1$. Modulo $13$: $2^{31}\equiv2^7=128\equiv11$, so the first factor is $10$; $3^{31}\equiv3$ gives $1$; $5^{31}\equiv5^3\equiv8$ gives $7\cdot4^{-1}\equiv7\cdot10\equiv5$. The product is $50\equiv11\pmod{13}$.

__Combine.__ $x\equiv1\pmod{77}$ and $x\equiv11\pmod{13}$: $x=1+77t$ with $77\equiv-1$, so $t\equiv3$ and $x=\boxed{232}$.`
    },
    "p-aime00": {
      kind: "practice",
      slug: "2000-aime-i-11",
      answer: "248",
      solution: String.raw`__The fractions.__ $1{,}000=2^3\cdot5^3$. If $a$ and $b$ are coprime, each prime divides at most one of them, so $\frac ab=2^x5^y$ with $-3\le x,y\le3$, and each such $(x,y)$ comes from exactly one pair $(a,b)$.

__Factor.__ $S=\sum_x2^x\sum_y5^y=\left(15+\tfrac78\right)\left(156+\tfrac{31}{125}\right)=\frac{127}8\cdot\frac{19{,}531}{125}=\frac{2{,}480{,}437}{1{,}000}$.

Then $S/10=248.04\ldots$, so the answer is $\boxed{248}$.`
    },
    "p-aime87": {
      kind: "practice",
      slug: "1987-aime-7",
      answer: "70",
      solution: String.raw`__Separable by prime.__ Each of $a,b,c$ divides $2000=2^4\cdot5^3$, and each lcm condition is a condition on the exponents of $2$ and, separately, of $5$. So the count is a product.

__The prime $2$.__ Exponents $(x,y,z)$ with $\max(x,y)=3$ and $\max(y,z)=\max(z,x)=4$. Since $x,y\le3$, we need $z=4$, and then $\max(x,y)=3$: $4^2-3^2=7$ pairs.

__The prime $5$.__ Every pairwise maximum is $3$, so at least two of the three exponents are $3$: $3\cdot3+1=10$ triples.

__Total.__ $7\cdot10=\boxed{70}$.`
    },
    "p-pumac18": {
      kind: "practice",
      slug: "2018-pumac-division-a-number-theory-4",
      answer: "58",
      hints: [String.raw`Fix one prime of $n$. What does the condition say about the exponents $x,y,z$ of that prime in $a,b,c$?`],
      solution: String.raw`__One prime.__ With exponents $x,y,z\in[0,e]$ of a prime $p^e\parallel n$ in $a,b,c$, the condition is $\min\big(x,\max(y,z)\big)=\max\big(x,\min(y,z)\big)$. If $x$ lies between $y$ and $z$, both sides are $x$. If $x<\min(y,z)$, the left side is $x$ and the right side is larger, and if $x>\max(y,z)$ it is the other way round. So the condition says $x$ lies between $y$ and $z$.

__Probability at $p^e$.__ With $N=e+1$ values, the triples with $y\le x\le z$ number $\binom{N+2}3$, and those with $z\le x\le y$ as many, with the $N$ constant triples counted twice. So
$$f_p=\frac{2\binom{N+2}3-N}{N^3}=\frac{N^2+3N-1}{3N^2}>\frac13,$$
and $f_p\to\frac13$ as $e\to\infty$.

__Multiply.__ The choices at different primes are independent, so $f(n)=\prod f_p>3^{-k}$ for $k$ primes. Since $3^6=729<2018$, six primes are not enough. Seven primes are: $3^{-7}<\frac1{2018}$, and large exponents bring the product as close to $3^{-7}$ as we like. The least sum is $2+3+5+7+11+13+17=\boxed{58}$.`
    },
    "e-sigma": {
      kind: "example",
      title: "A sum of divisor sums",
      answer: "87",
      problem: String.raw`Compute $\sigma(1)+\sigma(2)+\dots+\sigma(10)$.`,
      solution: String.raw`By {{ref:swap}} with $g(d)=d$, the sum is
$$\begin{aligned}\sum_{d=1}^{10}d\left\lfloor\frac{10}d\right\rfloor&=10+10+9+8+10\\&\quad+6+7+8+9+10=\boxed{87}.\end{aligned}$$
Directly: $1+3+4+7+6+12+8+15+13+18=87$. Each term $d\lfloor10/d\rfloor$ counts the divisor $d$ once for each of its multiples up to $10$.`
    },
    "e-pumac22": {
      kind: "example",
      slug: "2022-pumac-division-a-number-theory-8",
      answer: "22",
      solution: String.raw`__Reverse the sum.__ By {{ref:swap}} with $g(n)=(-1)^{\omega(n)}$, the sum is $\sum_{m\le160}h(m)$ with $h(m)=\sum_{d\mid m}(-1)^{\omega(d)}$.

__Simplify $h$.__ $g$ is multiplicative, so $h$ is ({{ref:prodform}}), and at $p^e$ it is $1+e\cdot(-1)=1-e$. So $h(m)=\prod(1-e_i)$, which is $0$ unless no exponent of $m$ equals $1$.

__The surviving terms.__ The $m\le160$ with every exponent at least $2$, and their values:
- $1$ ($1$); $4,9,25,49,121$ ($-1$ each); $8,27,125$ ($-2$ each); $16,81$ ($-3$ each); $32$ ($-4$); $64$ ($-5$); $128$ ($-6$);
- $36,100$ ($1$ each); $72,108$ ($2$ each); $144$ ($3$).

__Add.__ $1-5-6-6-4-5-6+2+4+3=-22$, so the absolute value is $\boxed{22}$.`
    },
    "c-tau100": {
      kind: "checkpoint",
      answer: "482",
      q: String.raw`Use the hyperbola split to compute $\tau(1)+\tau(2)+\dots+\tau(100)$.`,
      solution: String.raw`Here $s=10$, and $\sum_{a\le10}\lfloor100/a\rfloor=100+50+33+25+20+16+14+12+11+10=291$. So the sum is $2\cdot291-100=\boxed{482}$.`
    },
    "c-blocks": {
      kind: "checkpoint",
      answer: "62",
      q: String.raw`How many different values does $\lfloor1{,}000/d\rfloor$ take for $d=1,2,\dots,1{,}000$?`,
      solution: String.raw`$s=31$, and $s^2+s=992\le1{,}000$, so the values are $1,\dots,31$ and the $31$ different values $\lfloor1{,}000/d\rfloor$ for $d\le31$, the smallest of which is $\lfloor1{,}000/31\rfloor=32$. That is $\boxed{62}$.`
    },
    "p-lehigh25": {
      kind: "practice",
      slug: "2025-lehigh-math-contest-11",
      answer: "90",
      solution: String.raw`__The difference.__ For $d\le n-1$, $\lfloor n/d\rfloor-\lfloor(n-1)/d\rfloor$ is $1$ when $d\mid n$ and $0$ otherwise, and the extra term $d=n$ adds $1$. So $g(n)=\tau(n)$.

__Parity.__ The divisors pair off as $d$ and $n/d$, so $\tau(n)$ is odd exactly when $n$ is a square. There are $10$ squares up to $100$, so $g(n)$ is even for $\boxed{90}$ values.`
    },
    "p-smt20": {
      kind: "practice",
      slug: "2020-smt-discrete-3",
      answer: "2008",
      solution: String.raw`For each $i$, $\lceil2020/i\rceil-\lfloor2020/i\rfloor$ is $0$ when $i\mid2020$ and $1$ otherwise. So $A-B=2020-\tau(2020)$. Since $2020=2^2\cdot5\cdot101$, $\tau(2020)=12$, and the answer is $\boxed{2008}$.`
    },
    "p-arml19": {
      kind: "practice",
      slug: "2019-arml-individual-3",
      answer: "24",
      solution: String.raw`The product of the divisors is $n^{\tau(n)/2}$, so for $n>1$ the condition is $\tau(n)=8$. The candidates are $p^7$, $p^3q$ and $pqr$, the least of each being $128$, $2^3\cdot3=24$ and $30$. The answer is $\boxed{24}$.`
    },
    "p-aime87b": {
      kind: "practice",
      slug: "1987-aime-3",
      answer: "182",
      solution: String.raw`__Condition.__ The product of all divisors is $n^{\tau(n)/2}$, so the product of the proper divisors is $n^{\tau(n)/2-1}$. It equals $n>1$ exactly when $\tau(n)=4$, so $n=pq$ or $n=p^3$.

__List.__ $6,8,10,14,15,21,22,26,27,33$, with sum $\boxed{182}$.`
    },
    "p-bmt17": {
      kind: "practice",
      slug: "2017-bmt-discrete-math-10",
      answer: "-652",
      hints: [String.raw`The sum has the shape $\sum_ng(n)\lfloor64/n\rfloor$. Of which function is it the summatory function, and does that function behave differently on odd and on even numbers?`],
      solution: String.raw`__Reverse.__ By {{ref:swap}} the sum is $\sum_{m\le64}h(m)$, where $h(m)=\sum_{n\mid m}(-1)^n\varphi(n)$.

__Odd $m$.__ Every divisor is odd, so $h(m)=-\sum_{n\mid m}\varphi(n)=-m$.

__Even $m$.__ Let $o$ be the odd part of $m$. The odd divisors of $m$ are the divisors of $o$, with $\sum\varphi=o$; the even divisors carry the rest, $m-o$. So $h(m)=(m-o)-o=m-2o$.

__Add.__ The odd $m\le64$ give $-(1+3+\dots+63)=-1{,}024$. The even $m=2k$, $k\le32$, give $\sum2k-2\sum_{k\le32}o(k)=1{,}056-2\,O(32)$, where $O(x)=\sum_{k\le x}o(k)$. Splitting off the odd $k$, $O(2y)=y^2+O(y)$, so $O(32)=256+64+16+4+1+O(1)=342$. Total $-1{,}024+1{,}056-684=\boxed{-652}$.`
    },
    "e-stress": {
      kind: "example",
      title: "Coprime pairs in a square",
      answer: "23",
      problem: String.raw`How many ordered pairs $(a,b)$ with $1\le a,b\le6$ have $\gcd(a,b)=1$?`,
      solution: String.raw`__Classes from the top.__ By {{ref:gcdclass}}, the pairs with gcd exactly $g$ number $C\left(\lfloor6/g\rfloor\right)$. For $g=6,5,4$ that is $C(1)=1$ each: the pairs $(g,g)$.

__Small cases.__ $C(2)=4-C(1)=3$ and $C(3)=9-C(1)-C(1)=7$. So the classes $g=3$ and $g=2$ have $3$ and $7$ pairs.

__Subtract.__ $C(6)=36-(1+1+1+3+7)=\boxed{23}$.

Multiplying separate prime tables does not work here: a pair is coprime when neither $2$ nor $3$ nor $5$ divides both, but $a$ and $b$ are not divisors of one fixed number, so the conditions at different primes are not independent. With $a\le6$, for instance, $a$ cannot be a multiple of both $2$ and $5$.`
    },
    "c-c10": {
      kind: "checkpoint",
      answer: "63",
      q: String.raw`Compute $C(10)$, the number of coprime ordered pairs in $[1,10]^2$.`,
      solution: String.raw`The quotients $\lfloor10/g\rfloor$ for $g=2,\dots,10$ are $5,3,2,2,1,1,1,1,1$, and $C(5)=25-C(2)-C(1)-C(1)-C(1)=19$. So $C(10)=100-(19+7+3+3+5\cdot1)=\boxed{63}$.`
    },
    "c-int": {
      kind: "checkpoint",
      answer: "28",
      q: String.raw`How many integers $k$ with $100\le k\le200$ are coprime to $30$?`,
      solution: String.raw`$P(x)=x-\lfloor\frac x2\rfloor-\lfloor\frac x3\rfloor-\lfloor\frac x5\rfloor+\lfloor\frac x6\rfloor+\lfloor\frac x{10}\rfloor+\lfloor\frac x{15}\rfloor-\lfloor\frac x{30}\rfloor$. $P(200)=200-100-66-40+33+20+13-6=54$ and $P(99)=99-49-33-19+16+9+6-3=26$. The answer is $54-26=\boxed{28}$.`
    },
    "e-pumac21": {
      kind: "example",
      slug: "2021-pumac-division-a-number-theory-4",
      answer: "818",
      solution: String.raw`__Inclusion–exclusion on the full sum.__ Remove from $\sum_{k\le n}k^3$ the multiples of each prime of $n$ with signs: the multiples of $d$ contribute $d^3\sum_{j\le n/d}j^3=d^3\left(\frac{(n/d)(n/d+1)}2\right)^2$. So
$$f(n)=\sum_{d\mid\operatorname{rad}(n)}(-1)^{\omega(d)}\,\frac{n^2(n+d)^2}{4d}.$$

__Expand.__ $\frac{n^2(n+d)^2}{4d}=\frac{n^4}{4d}+\frac{n^3}2+\frac{n^2d}4$. Against the signs $(-1)^{\omega(d)}$, the middle term adds up to $0$ (when $n>1$), the first to $\frac{n^4}4\prod_p\left(1-\frac1p\right)=\frac{n^3\varphi(n)}4$, and the last to $\frac{n^2}4\prod_p(1-p)$. So
$$f(n)=\frac{n^2}4\left(n\varphi(n)+\prod_{p\mid n}(1-p)\right).$$

__At $2020=2^2\cdot5\cdot101$.__ $\varphi(2020)=800$ and $\prod(1-p)=(-1)(-4)(-100)=-400$. So
$$\begin{aligned}f(2020)&=\frac{2020^2}4\left(2020\cdot800-400\right)\\&=2020^2\cdot100\cdot4039.\end{aligned}$$
With $4039=7\cdot577$ this is $2^6\cdot5^4\cdot7\cdot101^2\cdot577$.

The sum is $2\cdot6+5\cdot4+7+101\cdot2+577=\boxed{818}$.`
    },
    "p-bmt19": {
      kind: "practice",
      slug: "2019-bmt-discrete-math-10",
      answer: "7561",
      solution: String.raw`__Inclusion–exclusion.__ With $n=pq$, the multiples of $p$ below $n$ are $pj$ for $j<q$, the multiples of $q$ are $qj$ for $j<p$, and none is a multiple of both. With $Q(m)=\sum_{j<m}j^2=\frac{(m-1)m(2m-1)}6$,
$$S(pq)=Q(pq)-p^2Q(q)-q^2Q(p).$$

__Divide by $\frac{p^2q^2}6$.__ The three terms become $\frac{(n-1)(2n-1)}n=2n-3+\frac1n$, $\frac{(q-1)(2q-1)}q=2q-3+\frac1q$ and $2p-3+\frac1p$. So
$$\frac{6S}{p^2q^2}=2pq-2p-2q+3-\frac{p+q-1}{pq}.$$

__Read off.__ $\frac{p+q-1}{pq}=\frac{157}{3{,}937}$ is in lowest terms and less than $1$, so $a=2\cdot3{,}937-2\cdot158+3=\boxed{7{,}561}$.`
    },
    "p-hmmt24": {
      kind: "practice",
      slug: "2024-hmmt-november-theme-8",
      answer: "38",
      solution: String.raw`__Name the gcds.__ Let $g=\gcd(a,z)$ and $h=\gcd(z,a-1)$. They are coprime, since $g\mid a$ and $h\mid a-1$. The condition says $\frac ag=\frac zh$, so $z=\frac ag\,h$.

__Force a square.__ Then $\gcd(a,z)=\gcd\left(\frac ag\,g,\frac ag\,h\right)=\frac ag\gcd(g,h)=\frac ag$. This must equal $g$, so $a=g^2$.

__Conversely.__ If $a=g^2$ and $h$ is any divisor of $a-1$, then $z=gh$ has $\gcd(a,z)=g$ and $\gcd(z,a-1)=h$ (as $g$ is prime to $a-1$), and the condition holds. So for a square $a$ the solutions $z$ match the divisors of $a-1$, and other $a$ have none.

The squares in $[200,300]$ are $225,256,289$, and $\tau(224)+\tau(255)+\tau(288)=12+8+18=\boxed{38}$.`
    },
    "p-pumacb21": {
      kind: "practice",
      slug: "2021-pumac-division-b-number-theory-8",
      answer: "1192",
      hints: [String.raw`What is $f$ at a prime power? Once the denominators of $f(n)=6$ are cleared, how many factors of $2$ can each side have?`],
      solution: String.raw`__A formula.__ Sorting $i$ by $\gcd(i,n)$, $\sum_{i\le n}\gcd(i,n)=\sum_{d\mid n}d\,\varphi(n/d)$, so $f(n)=\sum_{e\mid n}\varphi(e)/e$. It is multiplicative, with $f\left(p^k\right)=1+k\frac{p-1}p$. Multiply by $\operatorname{rad}(n)$:
$$\prod_{p\mid n}\big(p+k_p(p-1)\big)=6\prod_{p\mid n}p.$$

__The prime $2$.__ For odd $p$, $p+k(p-1)$ is odd. If $n$ were odd, the left side would be odd and the right side even. So $2^a\parallel n$ with $a\ge1$, contributing $a+2$ on the left, and comparing powers of $2$ gives $v_2(a+2)=2$.

__Cases.__ Divide by $4$: $\frac{a+2}4\prod_{p\text{ odd}}\left(1+k_p\frac{p-1}p\right)=3$, with $\frac{a+2}4$ odd.
- $\frac{a+2}4\ge5$ is too big, since every factor is at least $1$.
- $\frac{a+2}4=3$, $a=10$: the odd product is $1$, so there are no odd primes: $n=1{,}024$.
- $\frac{a+2}4=1$, $a=2$: the odd factors multiply to $3$. Each is at least $\frac53$ (at $p=3$), $\frac95$ (at $p=5$), $\frac{13}7,\ldots$, increasing in $k$. Two factors give at least $\frac53\cdot\frac95=3$, with equality only for $3\cdot5$; three give more. One factor: $1+k\frac{p-1}p=3$ needs $p\mid k$, $k=pj$, $j(p-1)=2$, so $p=3$, $k=3$. That gives $n=4\cdot15=60$ and $n=4\cdot27=108$.

The sum is $60+108+1{,}024=\boxed{1{,}192}$.`
    },
    "e-notmult": {
      kind: "example",
      title: "When the prime-power rule fails",
      problem: String.raw`Let $f(n)=1$ for $n=6$ and $f(n)=0$ otherwise, and let $F(n)=\sum_{d\mid n}f(d)$. What do the prime-power differences of $F$ give, and what does Möbius inversion give?`,
      solution: String.raw`__The divisor sum.__ $F(n)=1$ when $6\mid n$ and $0$ otherwise. It is not multiplicative: $F(1)=0$.

__Prime-power differences.__ $F$ vanishes at every prime power, so the differences give $0$ everywhere: the wrong answer.

__Möbius inversion.__ $\sum_{d\mid n}\mu(n/d)F(d)=\sum_{6\mid d\mid n}\mu(n/d)=\sum_{e\mid n/6}\mu\!\left(\frac{n/6}e\right)$ when $6\mid n$, which is $[n=6]$. It recovers $f$.

The shortcut of {{ref:prodform}} assumed that $F$ is a product over the primes; here $F(6)$ is not $F(2)F(3)$.`
    },
    "c-mu": {
      kind: "checkpoint",
      answer: "-8",
      q: String.raw`Compute $\sum_{d\mid30}\mu(d)\,d$.`,
      solution: String.raw`$\mu(d)d$ is multiplicative, so the sum is $(1-2)(1-3)(1-5)=\boxed{-8}$.`
    },
    "e-c6": {
      kind: "example",
      title: "The stress test by Möbius",
      answer: "23",
      problem: String.raw`Compute $C(6)$ with the Möbius function.`,
      solution: String.raw`$C(6)=\sum_{d\le6}\mu(d)\lfloor6/d\rfloor^2=36-9-4+0-1+1=\boxed{23}$, the same as in {{ref:e-stress}}. The term $d=6$ adds back the pairs $(6,6)$ that were removed twice, as multiples of $2$ and of $3$.`
    },
    "p-cmimc20": {
      kind: "practice",
      slug: "2020-cmimc-algebra-and-number-theory-8",
      answer: "82",
      hints: [String.raw`The condition is a product over divisors. What does it become under logarithms, and which theorem of this section then gives $f$?`],
      solution: String.raw`__Logarithms.__ Let $g=\log f$ and $G(n)=\sum_{d\mid n}g(d)$. Then $G(n)=0$ unless $n$ is a prime $p$, where $G(p)=c_p$ can be anything.

__Invert.__ By {{ref:mobius}}, $g(n)=\sum_{d\mid n}\mu(n/d)G(d)=\sum_{p\mid n}\mu(n/p)\,c_p$. So $f(n)\ne1$ is possible only if $n/p$ is squarefree for some prime $p\mid n$: $n>1$ squarefree, or $n=q^2m$ with $m$ squarefree and prime to $q$.

__All at once.__ Take every $c_p=1$. For squarefree $n>1$ each $\mu(n/p)=-\mu(n)$, so $g(n)=-\mu(n)\omega(n)\ne0$. For $n=q^2m$ only $p=q$ counts, and $g(n)=\mu(qm)\ne0$. So the maximum is the number of such $n\le100$.

__One square prime factor.__ There are $61$ squarefree numbers up to $100$ ({{ref:p-sqf}}), $60$ of them above $1$. With exactly one square prime factor: $4,12,20,28,44,52,60,68,76,84,92$; $9,18,45,63,90,99$; $25,50,75$; $49,98$. That is $22$. Total $\boxed{82}$.`
    },
    "p-smt24": {
      kind: "practice",
      slug: "2024-smt-discrete-9",
      answer: "128",
      solution: String.raw`__Rescale.__ Put $f(n)=\frac{n^2}8h(n)$. Since $d^2(n/d)^2=n^2$, the equation becomes $\sum_{d\mid n}h(d)h(n/d)=1$. So $h(1)=\pm1$ and $h=\pm$ the function of {{ref:root}}: $f(n)=\pm\frac{n^2}8\prod_{p^e\parallel n}\binom{2e}e\big/4^e$.

__Powers of $2$.__ Only the powers of $2$ can spoil integrality. By Kummer's theorem (N2.5), $v_2\binom{2e}e$ is the number of carries in adding $e+e$ in base $2$, which is $s_2(e)$, the number of ones in the binary form of $e$. With $2^a\parallel n$,
$$\begin{aligned}v_2(f(n))&=2a-3+\sum_{p^e\parallel n}\big(s_2(e)-2e\big)\\&=s_2(a)-3+\sum_{p\text{ odd}}\big(s_2(e_p)-2e_p\big).\end{aligned}$$

__Least $n$.__ Each odd prime lowers the valuation by at least $1$, since $s_2(e)\le e<2e$. Without odd primes we need $s_2(a)\ge3$, so $a\ge7$; with one, $s_2(a)\ge4$, so $a\ge15$ and $n\ge3\cdot2^{15}$. The least $n$ is $2^7=\boxed{128}$.`
    },
    "p-sqf": {
      kind: "practice",
      title: "Squarefree numbers",
      answer: "61",
      problem: String.raw`How many of the integers $1,2,\dots,100$ are squarefree?`,
      solution: String.raw`$n$ is squarefree exactly when $\sum_{d^2\mid n}\mu(d)=1$; otherwise the sum is $0$. Add over $n\le100$ and exchange: $d^2$ divides $\lfloor100/d^2\rfloor$ numbers. So the count is
$$\begin{aligned}\sum_{d\le10}\mu(d)\left\lfloor\frac{100}{d^2}\right\rfloor&=100-25-11-4\\&\quad+2-2+1=\boxed{61},\end{aligned}$$
from $d=1,2,3,5,6,7,10$.`
    },
    "e-24": {
      kind: "example",
      title: "Twenty-four divisors",
      answer: "360",
      problem: String.raw`Find the least positive integer with exactly $24$ divisors.`,
      solution: String.raw`__The partitions.__ $24=24=12\cdot2=8\cdot3=6\cdot4=6\cdot2\cdot2=4\cdot3\cdot2=3\cdot2\cdot2\cdot2$.

__Search with a bound.__ Take the partitions with the most factors first, since they spread the exponents: $3\cdot2\cdot2\cdot2$ gives $2^2\cdot3\cdot5\cdot7=420$, and $4\cdot3\cdot2$ gives $2^3\cdot3^2\cdot5=360$. Now the bound is $360$. A first factor $6$ leaves $4$ or $2\cdot2$, costing at least $2^5\cdot3\cdot5=480$, and a first factor $8$ or more already gives at least $2^7\cdot3=384$. Both exceed $360$, so these branches stop at once. The answer is $\boxed{360}$.`
    },
    "c-12": {
      kind: "checkpoint",
      answer: "60",
      q: String.raw`Find the least positive integer with exactly $12$ divisors.`,
      solution: String.raw`$12=12=6\cdot2=4\cdot3=3\cdot2\cdot2$ give $2^{11}$, $2^5\cdot3=96$, $2^3\cdot3^2=72$ and $2^2\cdot3\cdot5=\boxed{60}$.`
    },
    "e-res": {
      kind: "example",
      title: "Eight divisors and a residue",
      answer: "135",
      problem: String.raw`Find the least $n\equiv3\pmod4$ with exactly $8$ divisors.`,
      solution: String.raw`__Odd primes only.__ $n$ is odd. For odd $n$ the shapes are $p^7$, $p^3q$ and $pqr$.

__The residue.__ $n\equiv3\pmod4$ needs an odd total exponent on the primes $\equiv3\pmod4$. The least odd $n$ with $8$ divisors, $3\cdot5\cdot7=105$, has exponent sum $2$ there and is $\equiv1$. Among $pqr$ we need one or three primes $\equiv3$: $3\cdot5\cdot13=195$ and $3\cdot7\cdot11=231$ are the least. Among $p^3q$: $3^3\cdot5=135\equiv3$, while $3\cdot5^3=375$ is larger and $3^3\cdot7=189\equiv1$. And $3^7$ is far larger.

__Size is not enough.__ The answer is $\boxed{135}$. The plain search of {{ref:least}} stops at $105$, which the residue rejects. After that, size alone decides nothing: $3^3\cdot5$ and $3^3\cdot7$ have the same shape, and only the first has the right residue.`
    },
    "e-aime90": {
      kind: "example",
      slug: "1990-aime-5",
      answer: "432",
      solution: String.raw`__Forced primes.__ $75=3\cdot5^2$ divides $n$, so $3$ and $5$ appear, $5$ with exponent at least $2$.

__Factorizations of $75$.__ $75$, $25\cdot3$, $15\cdot5$ and $5\cdot5\cdot3$, giving exponent lists $(74)$, $(24,2)$, $(14,4)$ and $(4,4,2)$. One exponent cannot cover two primes, so $(74)$ fails. $(24,2)$ and $(14,4)$ put an exponent of at least $14$ on $3$ or $5$. The list $(4,4,2)$ needs a third prime, best $2$; its least arrangement with $5^2\mid n$ puts the $2$ on $5$ and gives $2^4\cdot3^4\cdot5^2=32{,}400$, far smaller.

So $n/75=32{,}400/75=\boxed{432}$. The plain theorem would also put the $2$ on the largest of three primes; the condition removes $(74)$ and forces the primes $3$ and $5$ in.`
    },
    "e-amc21": {
      kind: "example",
      slug: "2021-spring-amc-12a-25",
      answer: "E",
      solution: String.raw`__One prime at a time.__ $f(n)^3=\prod_{p^e\parallel n}\frac{(e+1)^3}{p^e}$, so maximize each factor $(e+1)^3/p^e$ separately.

__The factors.__
- $p=2$: $1,4,6.75,8,7.8$ for $e=0,\dots,4$, and it keeps decreasing: $e=3$.
- $p=3$: $1,\frac83,3,\frac{64}{27}$: $e=2$.
- $p=5$: $1,\frac85,\frac{27}{25}$: $e=1$.
- $p=7$: $1,\frac87,\frac{27}{49}$: $e=1$.
- $p\ge11$: $\frac8{11}<1$ and smaller beyond: $e=0$.

Each maximum is strict, so $N=2^3\cdot3^2\cdot5\cdot7=2520$ is unique, and its digit sum is $9$: $\boxed{\text{E}}$.`
    },
    "p-umd26": {
      kind: "practice",
      slug: "2026-umd-hsmc-part-i-18",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`By {{ref:least}}, list the factorizations of $100$ in decreasing order. $5\cdot5\cdot2\cdot2$ gives $2^4\cdot3^4\cdot5\cdot7=45360$, and $5\cdot5\cdot4$ gives $2^4\cdot3^4\cdot5^3=162000$. Every other factorization has a first factor of $10$ or more; the least of those is $10\cdot5\cdot2$, giving $2^9\cdot3^4\cdot5=207360$, and the rest are larger. So the least is $45360$, with five digits: $\boxed{\text{B}}$.`
    },
    "p-aime00ii": {
      kind: "practice",
      slug: "2000-aime-ii-4",
      answer: "180",
      solution: String.raw`Write $n=2^am$ with $m$ odd. The odd divisors are those of $m$, so $\tau(m)=6$, and the even divisors number $a\,\tau(m)=12$, so $a=2$. The least odd $m$ with six divisors is $3^2\cdot5=45$ (against $3^5$ and $3\cdot5^2$). So $n=4\cdot45=\boxed{180}$.`
    },
    "p-lehigh13": {
      kind: "practice",
      slug: "2013-lehigh-math-contest-35",
      answer: "14365",
      solution: String.raw`__Shapes.__ $2{,}107=7^2\cdot43$. The exponent lists $(e_i)$ come from writing $2{,}107$ as a product of factors $e_i+1$, and $\tau\left(n^2\right)=\prod(2e_i+1)$.

__Splitting helps.__ For factors $x,y\ge2$, $(2x-1)(2y-1)=4xy-2x-2y+1\ge2xy-1$, since $2xy-2x-2y+2=2(x-1)(y-1)\ge0$. So splitting a factor $e+1=xy$ never lowers the count, and the finest factorization $7\cdot7\cdot43$ wins.

So $(e_i)=(6,6,42)$ and $\tau\left(n^2\right)=13\cdot13\cdot85=\boxed{14{,}365}$.`
    },
    "p-arml14": {
      kind: "practice",
      slug: "2014-arml-individual-6",
      answer: "19133",
      solution: String.raw`__Compare the factors.__ $214=2\cdot107$ and $2014=2\cdot19\cdot53$. Write $n=2^a19^b53^c107^dm$ with $m$ prime to these. The factors of $\tau$ from $2$ and from $m$ agree, so the condition is
$$(b+1)(c+1)(d+2)=(b+2)(c+2)(d+1).$$

__$d=0$.__ $2(b+1)(c+1)=(b+2)(c+2)$ simplifies to $bc=2$: $(b,c)=(2,1)$ or $(1,2)$, giving $19^2\cdot53=19{,}133$ or $19\cdot53^2$.

__$d\ge1$.__ Then $\frac{(b+2)(c+2)}{(b+1)(c+1)}=\frac{d+2}{d+1}\le\frac32$. Each factor $\frac{b+2}{b+1}$ is at least $\frac54$ when $b\le3$, and $\left(\frac54\right)^2>\frac32$, so $b\ge4$ or $c\ge4$, and $n\ge19^4\cdot107$. That does not beat $19{,}133$.

So $n=\boxed{19{,}133}$.`
    },
    "p-smt22": {
      kind: "practice",
      slug: "2022-smt-general-20",
      answer: "44100",
      solution: String.raw`__One prime.__ With exponents $x$ in $m$ and $e$ in $n$, the condition is $2\min(x,e)=\max(x,e)$. If $x\le e$, then $x=e/2$, which needs $e$ even. If $x>e$, then $x=2e$, which needs $e\ge1$. A prime not dividing $n$ allows only $x=0$.

So each prime of $n$ allows $2$ choices if its exponent is even and $1$ if odd, and $f(n)=2^j$, where $j$ is the number of primes with even exponent. $f(n)>10$ needs $j\ge4$, and the least such $n$ is $2^2\cdot3^2\cdot5^2\cdot7^2=\boxed{44{,}100}$.`
    },
    "p-bmt24": {
      kind: "practice",
      slug: "2024-bmt-discrete-math-8",
      answer: "2160",
      solution: String.raw`__The count.__ A tuple with product $m$ is a way of writing $m$ as an ordered product of five factors, $\binom{e+4}4$ ways at $p^e$. Summing over $m\mid n$ adds a sixth factor: $f(n)=\prod_{p^e\parallel n}\binom{e+5}5$.

__One prime at a time.__ $f(n)/n=\prod\binom{e+5}5/p^e$. Going from $e$ to $e+1$ multiplies the factor by $\frac{e+6}{p(e+1)}$.
- $p=2$: the ratio is $3,\frac74,\frac43,\frac98,1,\frac{11}{12}$ for $e=0,\dots,5$, so $e=4$ and $e=5$ tie for the maximum.
- $p=3$: $2,\frac76,\frac89$: $e=2$.
- $p=5$: $\frac65,\frac7{10}$: $e=1$.
- $p\ge7$: $\frac6p<1$: $e=0$.

So $n=2^4\cdot9\cdot5=720$ or $1{,}440$, with sum $\boxed{2{,}160}$.`
    },
    "p-hmmtn25": {
      kind: "practice",
      slug: "2025-hmmt-november-general-7",
      answer: "1305",
      solution: String.raw`__Restate.__ The divisors $d\ge n/100$ correspond to $n/d\le100$. So $n$ is imbalanced exactly when $100\,s(n)<\tau(n)$, where $s(n)$ is the number of divisors at most $100$.

__Small divisors of a multiple of $2000=2^4\cdot5^3$.__ $M$ has the $13$ divisors $1,2,4,5,8,10,16,20,25,40,50,80,100$. So $\tau(M)>1300$.

__Exactly $13$.__ If $\tau(M)<1400$, then $s(M)=13$, so $M$ has no other divisor up to $100$: $32\nmid M$, no prime below $100$ other than $2$ and $5$ divides $M$, and $5^3\mid M$ already. So $M=2^4\cdot5^b\cdot R$ with the primes of $R$ above $100$, and $\tau(M)=5(b+1)\tau(R)$ is a multiple of $5$. The least multiple of $5$ above $1300$ is $1305=5\cdot9\cdot29$.

__Attained.__ $M=2^4\cdot5^8\cdot101^{28}$ has $\tau=1305$, and its divisors up to $100$ are the $13$ listed ($125>100$ and $101>100$). Since $1305>1300$, the minimum is $\boxed{1305}$.`
    },
    "r-armlloc": {
      kind: "practice",
      slug: "2009-arml-local-individual-9",
      answer: "5",
      solution: String.raw`By {{ref:least}}: $a_1=1$, $a_2=6$ ($4$ divisors), $a_3=2^2\cdot3^2=36$, $a_4=2^3\cdot3\cdot5=120$ (against $2^3\cdot3^3=216$ and $2\cdot3\cdot5\cdot7=210$), $a_5=2^4\cdot3^4=1{,}296$ (the only other shape is $2^{24}$). For $36$ divisors, $2^2\cdot3^2\cdot5\cdot7=1{,}260<1{,}296$, so $a_6\le1{,}260<a_5$. The sequence increases up to $a_5$, so the answer is $\boxed{5}$.`
    },
    "r-aime25": {
      kind: "practice",
      slug: "2025-aime-ii-7",
      answer: "237",
      solution: String.raw`__The condition.__ $2025=3^4\cdot5^2$ has $15$ divisors. A subset has lcm $2025$ exactly when it contains a divisor with $3^4$ and one with $5^2$; this rules out the empty set.

__Inclusion–exclusion.__ The subsets missing all multiples of $3^4$ are the subsets of the $12$ divisors of $675$; missing all multiples of $5^2$, of the $10$ divisors of $405$; both, of the $8$ divisors of $135$. So the good subsets number
$$2^{15}-2^{12}-2^{10}+2^8=27{,}904.$$

So the probability is $\frac{27{,}904}{32{,}768}=\frac{109}{128}$, and $109+128=\boxed{237}$.`
    },
    "r-amc16": {
      kind: "practice",
      slug: "2016-amc-12b-24",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__Divide out.__ The quadruples correspond to $(a,b,c,d)/77$ with gcd $1$ and lcm $m=n/77$. At a prime with exponent $g\ge1$ in $m$, the exponent quadruples in $[0,g]$ with minimum $0$ and maximum $g$ number, by inclusion–exclusion,
$$(g+1)^4-2g^4+(g-1)^4=2\left(6g^2+1\right),$$
which is $14,50,110,194,302$ for $g=1,\dots,5$.

__Factor $77{,}000$.__ Each factor is twice an odd number, and $77{,}000=2^3\cdot9{,}625$ with $9{,}625=5^3\cdot7\cdot11$. So $m$ has exactly three primes, and three numbers $6g^2+1$ multiply to $9{,}625$. The divisors of $9{,}625$ of that form are $7$, $25$, $55$ and $385$ ($g=1,2,3,8$), and $385$ leaves $25$, which is not a product of two of them. So the three are $7\cdot25\cdot55$, and the exponents of $m$ are $3,2,1$.

__Least $n$.__ $m=2^3\cdot3^2\cdot5=360$ and $n=77\cdot360=27{,}720$: $\boxed{\text{D}}$.`
    },
    "r-aime19ii": {
      kind: "practice",
      slug: "2019-aime-ii-9",
      answer: "472",
      solution: String.raw`__Shape.__ $n=2^a5^bm$ with $a\ge2$, $b\ge1$ and $m$ prime to $10$, and $(a+1)(b+1)\tau(m)=20$. Since $a+1\ge3$ divides $20$, $a+1\in\{4,5,10,20\}$, and $b+1\ge2$.
- $a=4$, $b=1$, $\tau(m)=2$: $n=80p<2019$ with $p\ne2,5$: $p=3,7,11,13,17,19,23$.
- $a=4$, $b=3$, $m=1$: $n=2000$.
- $a=3$, $b=4$: $5000$; $a=9$, $b=1$: $2560$. Both too big.

So $S=80(3+7+11+13+17+19+23)+2000=9440$, and $S/20=\boxed{472}$.`
    },
    "r-aime19i": {
      kind: "practice",
      slug: "2019-aime-i-9",
      answer: "540",
      solution: String.raw`__Splits of $7$.__ $\tau=1$ only at $1$, so the pair $\{\tau(n),\tau(n+1)\}$ is $\{2,5\}$ or $\{3,4\}$.

__$\{2,5\}$.__ A fourth power $p^4$ next to a prime. For odd $p$ both neighbors are even and larger than $2$. So only $16,17$: $n=16$.

__$\{3,4\}$.__ A prime square next to $q^3$ or $qr$. Odd squares have even neighbors, which must be $8$ or $2r$. Going up: $9$ ($8$ and $10$), $25$ ($26$), $49$ (no: $48,50$), $121$ ($122$), $169$ (no), $289$ (no), $361$ ($362$). And $4$ has neighbors $3,5$, no.

__Six least.__ $n=8,9,16,25,121,361$, with sum $\boxed{540}$.`
    },
    "r-aime26": {
      kind: "practice",
      slug: "2026-aime-ii-9",
      answer: "669",
      hints: [String.raw`What is $\frac1{10^k-1}$ as a decimal? Which terms of the sum put a digit in the $n$-th place after the point?`],
      solution: String.raw`__Collect.__ $\frac1{10^k-1}=\sum_{j\ge1}10^{-kj}$, and $10^{-n}$ appears once for each $k\mid n$. So $S=\sum_n\tau(n)10^{-n}$.

__Scale.__ $10^{100}S=\sum_{n\le100}\tau(n)10^{100-n}+t$, where $t=\sum_{n>100}\tau(n)10^{100-n}$. Its first terms are $\frac{\tau(101)}{10}+\frac{\tau(102)}{100}+\frac{\tau(103)}{1000}=0.282$. Since $\tau(n)\le2\sqrt n$ (each pair $d,n/d$ has a member at most $\sqrt n$), the terms from $n=104$ on add up to less than $0.01$. So $0<t<1$, and the floor is the first sum.

__Last three digits.__ Only $n=98,99,100$ matter: $100\tau(98)+10\tau(99)+\tau(100)=600+60+9=\boxed{669}$.`
    },
    "r-aime16": {
      kind: "practice",
      slug: "2016-aime-ii-11",
      answer: "749",
      hints: [String.raw`If $a$ has prime exponents $e_i$, how many divisors does $a^k$ have, and what is that number modulo $k$? Is every such $N$ reached?`],
      solution: String.raw`__$k$-nice numbers.__ $\tau\left(a^k\right)=\prod(ke_i+1)\equiv1\pmod k$. Conversely $N\equiv1\pmod k$ is $\tau\left(2^{N-1}\right)$ with $2^{N-1}=\left(2^{(N-1)/k}\right)^k$. So $N$ is $k$-nice exactly when $N\equiv1\pmod k$.

Below $1000$: $143$ numbers are $\equiv1\pmod7$, $125$ are $\equiv1\pmod8$, and $18$ are $\equiv1\pmod{56}$. So $250$ are nice, and $999-250=\boxed{749}$ are neither.`
    },
    "r-cop": {
      kind: "practice",
      title: "Coprime pairs up to twelve",
      answer: "91",
      problem: String.raw`How many ordered pairs $(a,b)$ with $1\le a,b\le12$ are coprime?`,
      solution: String.raw`The quotients $\lfloor12/g\rfloor$ for $g=2,\dots,12$ are $6,4,3,2,2,1,1,1,1,1,1$, and $C(6)=23$, $C(4)=16-C(2)-C(1)-C(1)=11$, $C(3)=7$, $C(2)=3$, $C(1)=1$. So $C(12)=144-(23+11+7+3+3+6)=\boxed{91}$. By Möbius, over the squarefree $d=1,2,3,5,6,7,10,11$: $144-36-16-4+4-1+1-1=91$.`
    },
    "r-lcm": {
      kind: "practice",
      title: "A square gcd",
      answer: "25",
      problem: String.raw`How many ordered pairs $(a,b)$ of positive integers have $\operatorname{lcm}(a,b)=10^4$ and $\gcd(a,b)$ a perfect square?`,
      solution: String.raw`Both conditions are separable by prime. At $2$ (and likewise at $5$), the exponent pair has maximum $4$ and even minimum: $(4,4)$, $(4,0)$, $(0,4)$, $(4,2)$, $(2,4)$, five pairs. The answer is $5^2=\boxed{25}$.`
    },
    "h-cmimc19": {
      kind: "practice",
      slug: "2019-cmimc-algebra-and-number-theory-7",
      answer: "11431",
      hints: [String.raw`Which terms of the sum change between $f(n-1)$ and $f(n)$, and by how much?`],
      solution: String.raw`__The difference.__ $\lfloor n/k\rfloor=\lfloor(n-1)/k\rfloor+1$ when $k\mid n$ and is equal otherwise, and $q^2-(q-1)^2=2q-1$. So
$$\begin{aligned}f(n)-f(n-1)&=\sum_{k\mid n}\varphi(k)\left(\frac{2n}k-1\right)\\&=2\sum_{k\mid n}\varphi(k)\frac nk-n.\end{aligned}$$

__Gcd classes.__ $\sum_{k\mid n}\varphi(k)\,\frac nk=\sum_{i\le n}\gcd(i,n)$, which at $p^e$ is $(e+1)p^e-ep^{e-1}$, and at a prime $2p-1$.

__At $2019=3\cdot673$.__ $(2\cdot3-1)(2\cdot673-1)=5\cdot1{,}345=6{,}725$, and the answer is $2\cdot6{,}725-2019=\boxed{11{,}431}$.`
    },
    "e-hmmt19": {
      kind: "example",
      slug: "2019-hmmt-february-algebra-and-number-theory-8",
      answer: "choose(4038,2019)^2/2^8076",
      solution: String.raw`__Identify.__ At $n=1$, $f(1)^2=1$, and $f(1)>0$, so $f(1)=1$. By {{ref:root}}, $f$ is the unique solution $h$, multiplicative with $h\left(p^e\right)=\binom{2e}e/4^e$.

__Evaluate.__ $2018^{2019}=2^{2019}\cdot1009^{2019}$, so
$$f\left(2018^{2019}\right)=\left(\frac{\binom{4038}{2019}}{4^{2019}}\right)^2=\boxed{\frac{\binom{4038}{2019}^2}{2^{8076}}}.$$
The value is about $1.58\times10^{-4}$.`
    },
    "h-duke12": {
      kind: "practice",
      slug: "2012-duke-math-meet-individual-10",
      answer: "30",
      hints: [String.raw`As a sum over the divisors, what do $d$ and $n/d$ contribute together to $\sigma(n)-\tau(n)\sqrt n$?`],
      solution: String.raw`__Pair the divisors.__ $\sigma(n)-\tau(n)\sqrt n=\sum_{d\mid n}\left(d-\sqrt n\right)$. Group $d$ with $n/d$: a pair with $d<n/d$ contributes
$$d+\frac nd-2\sqrt n=\left(\sqrt{\tfrac nd}-\sqrt d\right)^2>0,$$
and a divisor $d=\sqrt n$ contributes $0$.

__The inequality.__ It says $\sigma(n)-\tau(n)\sqrt n\le\left(\sqrt n-1\right)^2$. For $n>1$ the pair $\{1,n\}$ alone contributes exactly $\left(\sqrt n-1\right)^2$, so the inequality holds exactly when there is no other pair: every divisor other than $1$ and $n$ equals $\sqrt n$. That means $n$ is prime or the square of a prime. For $n=1$ both sides are $0$.

The values of $n$ are $1$, the $25$ primes below $100$, and $4,9,25,49$: $\boxed{30}$.`
    },
    "h-pumac25": {
      kind: "practice",
      slug: "2025-pumac-division-a-number-theory-7",
      answer: "57",
      hints: [String.raw`The left side is multiplicative. What is it at $p^e$, and what is its parity when $n>1$ is odd? For an odd prime $q$, how large can its factor $\frac{1+eq}{q^e}$ be?`],
      solution: String.raw`__Multiplicative.__ $\operatorname{rad}$ is multiplicative, so the sum is $\prod_{p^e\parallel n}(1+ep)$, and the equation is $\prod(1+ep)=\prod p^e$. $n=1$ works.

__Even.__ For $n>1$ odd, each $1+ep$ is even, so the left side is even: impossible. Let $2^a\parallel n$, $a\ge1$, with $k$ odd primes $q$. The factor at $2$ is $1+2a$, odd, so
$$\begin{gathered}a=\sum_qv_2(1+e_qq)\ge k,\\\prod_q\frac{1+e_qq}{q^{e_q}}=\frac{2^a}{2a+1}.\end{gathered}$$

__Bounds.__ $\frac{1+eq}{q^e}\le1+\frac1q$, with equality only for $e=1$, and it is at most $\frac79$ for $e\ge2$. So the right side is at most $\prod\left(1+\frac1q\right)$ over $k$ distinct odd primes. For $k\le4$ this is at most $\frac43\cdot\frac65\cdot\frac87\cdot\frac{12}{11}<2$. For $k\ge5$ the right side is at least $\frac{2^k}{2k+1}\ge\frac{32}{11}$ and grows by a factor of more than $1.6$ with each $k$, while the product grows by less than $1.1$: impossible. And $\frac{2^a}{2a+1}<2$ forces $a\le4$. The factor $2a+1$ divides $n$, so its primes are odd primes of $n$. Also, a product $\prod(1+e_qq)$ over a nonempty set of odd primes is even while $\prod q^{e_q}$ is odd, so the factors of a nonempty set of odd primes never multiply to $1$.
- $a=1$: $3\mid n$ and $k=1$: $3(1+3e)=2\cdot3^e$, that is $1+3e=2\cdot3^{e-1}$: no $e$ works.
- $a=2$: $5\mid n$, $k\le2$, product $\frac45$. The factor at $5$ is $\frac65$ ($e=1$) or at most $\frac{11}{25}$. Alone, $\frac65\ne\frac45$. With $\frac65$ a second prime needs $\frac23$, so $3(1+eq)=2q^e$, forcing $q=3$ and $1+3e=2\cdot3^{e-1}$: no. With $\frac{11}{25}$ the rest needs $\frac{20}{11}>\frac43$: no.
- $a=3$: $7\mid n$, product $\frac87$. With $e_7=1$ the factor is already $\frac87$, and the other odd primes would need product $1$, which is impossible. So $n=2^3\cdot7=56$; check $(1+6)(1+7)=56$. With $e_7\ge2$ the factor is at most $\frac{15}{49}$ and the others would need more than $3$: no.
- $a=4$: $9\mid n$, so $e_3\ge2$ and its factor is at most $\frac79$; the other primes, at least $5$, would need $\frac{16}7>\frac65\cdot\frac87\cdot\frac{12}{11}$: no.

The sum is $1+56=\boxed{57}$.`
    },
    "h-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-number-theory-9",
      answer: "65/288",
      hints: [String.raw`$\frac1{5^n+1}$ is the sum of a geometric series in $5^{-n}$. Once every term is expanded, what is the coefficient of $5^{-m}$?`],
      solution: String.raw`__Expand.__ With $x=\frac15$, $\frac1{5^n+1}=\sum_{j\ge1}(-1)^{j-1}x^{nj}$. Everything converges absolutely, so collect by $m=nj$:
$$\begin{gathered}\sum_n\frac{\varphi(n)}{5^n+1}=\sum_mc(m)x^m,\\c(m)=\sum_{n\mid m}(-1)^{m/n-1}\varphi(n).\end{gathered}$$

__The coefficients.__ For odd $m$ all signs are $+$, and $c(m)=m$. For even $m=2^ao$ with $o$ odd, $m/n$ is odd exactly when $2^a\mid n$; those $n=2^ad$ give $\sum_{d\mid o}\varphi\left(2^ad\right)=2^{a-1}o=\frac m2$, and the rest give $m-\frac m2$. So $c(m)=\frac m2-\frac m2=0$.

__A rational function.__ $\sum_{m\text{ odd}}mx^m=\frac x{(1-x)^2}-\frac{2x^2}{\left(1-x^2\right)^2}=\frac{x\left(1+x^2\right)}{\left(1-x^2\right)^2}$. At $x=\frac15$: $x\left(1+x^2\right)=\frac{26}{125}$ and $\left(1-x^2\right)^2=\frac{576}{625}$, so the sum is $\frac{26}{125}\cdot\frac{625}{576}=\frac{130}{576}=\boxed{\frac{65}{288}}$.`
    },
    "h-aime06": {
      kind: "practice",
      slug: "2006-aime-ii-13",
      answer: "15",
      hints: [String.raw`What do $j$ consecutive odd numbers starting at $2a+1$ add up to, written as a product of two factors?`],
      solution: String.raw`__Factorizations.__ The sum of $j$ consecutive odd numbers from $2a+1$ is $j(2a+1)+j(j-1)=j(j+2a)$. So the representations of $N$ match the factorizations $N=jk$ with $k\ge j$ and $k-j$ even.

__Odd $N$.__ All factors are odd, so every pair $j\le k$ counts: $\lceil\tau(N)/2\rceil=5$ means $\tau(N)\in\{9,10\}$. Below $1000$: $\tau=9$ gives $3^25^2=225$ and $3^27^2=441$; $\tau=10$ gives $3^4\cdot5=405$, $3^4\cdot7=567$ and $3^4\cdot11=891$. Five numbers.

__Even $N$.__ $j$ and $k$ must both be even, so $4\mid N$ (and $N\equiv2\pmod4$ has none). Writing $N=4M$, the count is $\lceil\tau(M)/2\rceil=5$ with $M<250$. $\tau(M)=9$: $36,100,196,225$. $\tau(M)=10$: $48,80,112,176,208$ and $2\cdot81=162$. Ten numbers.

__Total.__ $5+10=\boxed{15}$.`
    },
    "h-cmimc16": {
      kind: "practice",
      slug: "2016-cmimc-number-theory-10",
      answer: "42",
      hints: [String.raw`How is $\operatorname{lcm}(k,10)$ related to $\gcd(k,10)$, and which parts of $k$ decide that gcd?`, String.raw`Once $k$ is split into its powers of $2$ and $5$ and a part $m$ prime to $10$, the sum factors. How is $\sum1/m^2$ over $m$ prime to $10$ related to $\sum1/k^2$ over all $k$?`],
      solution: String.raw`__Split $k$.__ $\frac1{\operatorname{lcm}(k,10)^2}=\frac{\gcd(k,10)^2}{100k^2}$. With $k=2^i5^jm$, $\gcd(m,10)=1$, the gcd is $2^{\min(i,1)}5^{\min(j,1)}$, so the sum factors:
$$100f(10)=\sum_m\frac1{m^2}\cdot\sum_{i\ge0}\frac{4^{\min(i,1)}}{4^i}\cdot\sum_{j\ge0}\frac{25^{\min(j,1)}}{25^j}.$$

__Each factor.__ Every $k$ is $2^i5^jm$ in exactly one way, so $\frac{\pi^2}6=\sum_k\frac1{k^2}=\sum_i\frac1{4^i}\sum_j\frac1{25^j}\sum_m\frac1{m^2}=\frac43\cdot\frac{25}{24}\sum_m\frac1{m^2}$, and $\sum_m\frac1{m^2}=\frac{\pi^2}6\cdot\frac34\cdot\frac{24}{25}$. $\sum_i=1+4\cdot\frac13=\frac73$ and $\sum_j=1+25\cdot\frac1{24}=\frac{49}{24}$. So $100f(10)=\frac{\pi^2}6\cdot\frac{343}{100}$ and
$$f(10)=\frac{343\,\pi^2}{60{,}000}.$$

__The square.__ $m\cdot\frac{343}{60{,}000}$ must be the square of a rational. $\frac{343}{60{,}000}=\frac{7^3}{2^5\cdot3\cdot5^4}$, so $m$ must supply odd powers of $2$, $3$ and $7$: the least is $2\cdot3\cdot7=\boxed{42}$.`
    },
    "h-hmmt23": {
      kind: "practice",
      slug: "2023-hmmt-february-algebra-and-number-theory-8",
      answer: "7400",
      hints: [String.raw`What does $\left\lfloor\frac{300}{2a+3b}\right\rfloor$ count?`, String.raw`If $(a,b)$ is coprime and $k\ge1$, which pairs of positive integers are of the form $(ka,kb)$, and how often?`],
      solution: String.raw`__Count multiples.__ $\left\lfloor\frac{300}{2a+3b}\right\rfloor$ counts the $k\ge1$ with $2ka+3kb\le300$. So the sum counts triples $(a,b,k)$ with $\gcd(a,b)=1$ and $2(ka)+3(kb)\le300$.

__Gcd classes.__ $(A,B)=(ka,kb)$ runs over every pair of positive integers exactly once ({{ref:gcdclass}}). So the sum is the number of positive $(A,B)$ with $2A+3B\le300$.

__Pairs on the plane.__ For each $B$ from $1$ to $99$ there are $\left\lfloor\frac{300-3B}2\right\rfloor$ values of $A$. For $B=2t$, $t\le49$: $150-3t$, total $7{,}350-3{,}675=3{,}675$. For $B=2t-1$, $t\le50$: $151-3t$, total $7{,}550-3{,}825=3{,}725$. The answer is $\boxed{7{,}400}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-cop", "r-lcm", "r-odd63", "r-armlloc", "r-aime25", "r-amc16", "r-aime19ii", "r-aime19i", "r-aime26", "r-aime16"] },
  challenge: { title: "Challenge Problems", items: ["h-duke12", "h-cmimc19", "h-pumac25", "h-cmimc18", "h-aime06", "h-cmimc16", "h-hmmt23"] },
  marks: { hard: ["p-bmt17", "r-aime16", "h-pumac25", "h-aime06"], veryHard: ["h-hmmt23"] }
};
