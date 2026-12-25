// New curriculum, Number Theory II, Chapter N2.2: Modular Powers, Orders and Periodicity
// (number-theory-2/N2.2). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.2.md
// (batch plan: curriculum/batches/B20-number-theory-ii-powers-and-units.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_02.py (direct computation over residues); the figure by figures/n2_02.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.2"] = {
  title: "Modular Powers, Orders and Periodicity",
  opening: {
    body: String.raw`{{item:open-pow}}

Try the other bases. Modulo $7$, the sixth powers of $1,2,3,4,5,6$ are all $1$: for example $2^6=64=9\cdot7+1$ and $5^6=15625=2232\cdot7+1$. Some bases get back to $1$ sooner ($2^3=8\equiv1$), but none takes longer than $6$ steps, and $6$ works for all of them.

That single fact settles questions that look hopeless. To find the remainder of $3^{100}$ on division by $7$, write $100=6\cdot16+4$; then $3^{100}=\left(3^6\right)^{16}\cdot3^4\equiv3^4=81\equiv4$. The number $3^{100}$ has $48$ digits, and we never wrote it down.

This chapter explains why powers modulo $m$ repeat, how long the repeat is, and what happens when the base shares a factor with the modulus. It starts with a fast way to compute any single power, proves Fermat's little theorem (the "$6$" above is $7-1$), introduces the order of a residue, the exact length of its cycle, and ends with periods for composite moduli, where the Chinese remainder theorem splits the work.

### What you need

- Congruence arithmetic, cycles of powers and units digits (N1.7.1, N1.7.2, N1.7.5).
- Units, inverses and cancellation modulo $m$ (N2.1.1).
- The Chinese remainder theorem for coprime moduli (N2.1.3).
- Division with remainder (N1.1) and the gcd (N1.3).`
  },
  sections: {
    "N2.2.1": {
      body: String.raw`To compute $3^{45}$ modulo $101$, multiplying by $3$ forty-four times works but is slow. Squaring is faster: each squaring doubles the exponent, so five squarings reach $3^{32}$.

:::recall | Powers respect congruence (N1.7.1)
If $a\equiv b\pmod m$, then $a^k\equiv b^k\pmod m$ for every $k\ge1$, and $a^jb^k\equiv$ the product of the reduced factors. So a power may be reduced after every multiplication.
:::

{{item:ex-sq}}

The method is called __repeated squaring__. Computing $a^n$ takes about $\log_2 n$ squarings and at most as many further multiplications, so even $a^{1000000}$ needs fewer than $40$ multiplications, each of numbers smaller than $m$.

{{item:c-sq}}

### When a small power is $\pm1$

Often the squaring chain finds something better than a value: a power that is $1$ or $-1$. Modulo $11$, $2^5=32=33-1\equiv-1$. Then every multiple-of-$5$ power is $\pm1$, and $2^{5q+r}\equiv(-1)^q\,2^r$. Before multiplying out a large power, look for a small power of the base that is near a multiple of the modulus.

### Practice

{{item:p-sq101}}

{{item:p-smt19}}

{{item:p-columbus05}}`
    },
    "N2.2.2": {
      body: String.raw`Why should every nonzero residue modulo $7$ have sixth power $1$? Multiply the six nonzero residues by $3$:
$$\begin{aligned}&3\cdot1,\ 3\cdot2,\ 3\cdot3,\ 3\cdot4,\ 3\cdot5,\ 3\cdot6\\&\qquad\equiv3,\ 6,\ 2,\ 5,\ 1,\ 4\pmod7.\end{aligned}$$
The same six residues come back, in a different order. So the two lists have the same product:
$$\begin{aligned}&3^6\cdot(1\cdot2\cdot3\cdot4\cdot5\cdot6)\\&\qquad\equiv1\cdot2\cdot3\cdot4\cdot5\cdot6\pmod7.\end{aligned}$$
The product $6!$ is coprime to $7$, so it can be canceled (N2.1.1), and $3^6\equiv1$. Nothing here used the number $3$ except that $7\nmid3$.

:::theorem thm-flt | Fermat's little theorem | Fermat's little theorem
Let $p$ be a prime. If $p\nmid a$, then $a^{p-1}\equiv1\pmod p$. For every integer $a$, $a^p\equiv a\pmod p$.
:::

__Proof.__ Suppose $p\nmid a$. The residues $a\cdot1,a\cdot2,\dots,a\cdot(p-1)$ are nonzero modulo $p$ (a prime divides a product only if it divides a factor) and pairwise different (if $ai\equiv aj$, cancel the unit $a$ to get $i\equiv j$). So they are $1,2,\dots,p-1$ in some order, and multiplying both lists gives $a^{p-1}(p-1)!\equiv(p-1)!$. Every factor of $(p-1)!$ is coprime to $p$, so cancel it: $a^{p-1}\equiv1$. Multiplying by $a$ gives $a^p\equiv a$. If $p\mid a$, both sides of $a^p\equiv a$ are $0$, so the second form holds for every integer. $\square$

The first form is the one for reducing exponents: when $p\nmid a$, exponents of $a$ may be reduced modulo $p-1$, as with $3^{100}\equiv3^4\pmod7$ in the opening. The second form needs no hypothesis, which makes it the right one for statements about all integers.

{{item:c-flt}}

{{item:c-pdiv}}

### Divisibility for every integer

{{item:ex-smt12}}

The same reasoning shows that $p\mid n^k-n$ for all $n$ exactly when $(p-1)\mid(k-1)$. Sufficiency is Fermat. For necessity the Example tested a single base; Chapter N2.3 shows why some base always fails when $(p-1)\nmid(k-1)$.

{{item:ex-smt19d}}

### Practice

{{item:p-utah19}}

{{item:p-fermat15}}

{{item:p-amc17}}

{{item:p-ahsme57}}`
    },
    "N2.2.3": {
      body: String.raw`Fermat says $a^{p-1}\equiv1$, but $1$ often comes back sooner. Modulo $7$ the powers of $2$ are $2,4,1,2,4,1,\dots$: the cycle has length $3$, a divisor of $6$. Modulo $101$ the powers of $10$ are $10,\ 100\equiv-1,\ -10,\ 1$: length $4$, a divisor of $100$.

:::definition def-order | Multiplicative order | ; order of a modulo m
Let $\gcd(a,m)=1$. The __order__ of $a$ modulo $m$, written $\operatorname{ord}_m(a)$, is the smallest positive integer $d$ with $a^d\equiv1\pmod m$.
:::

Such a $d$ exists. Among $a^1,a^2,\dots,a^{m+1}$ two powers agree, $a^i\equiv a^j$ with $i<j$, and canceling the unit $a^i$ leaves $a^{j-i}\equiv1$.

:::theorem thm-orddiv | Every return exponent is a multiple of the order | order divisibility theorem
Let $d=\operatorname{ord}_m(a)$. Then $a^n\equiv1\pmod m$ if and only if $d\mid n$. More generally, $a^i\equiv a^j\pmod m$ if and only if $i\equiv j\pmod d$.
:::

__Proof.__ Write $n=qd+r$ with $0\le r<d$. Then $a^n=\left(a^d\right)^qa^r\equiv a^r$. If $a^n\equiv1$, then $a^r\equiv1$ with $r<d$, and since $d$ is the smallest positive such exponent, $r=0$. Conversely $d\mid n$ gives $a^n\equiv1^q=1$. For the second statement, with $i<j$, cancel $a^i$: $a^i\equiv a^j$ exactly when $a^{j-i}\equiv1$. $\square$

:::corollary cor-ordp | The order divides every known period | order bound
If $p$ is prime and $p\nmid a$, then $\operatorname{ord}_p(a)\mid p-1$. More generally, $\operatorname{ord}_m(a)$ divides every $N$ with $a^N\equiv1\pmod m$.
:::

So an order is found by testing divisors of a known period, not by listing powers. It is enough to rule out the divisors $N/q$ for each prime $q\mid N$: every proper divisor of $N$ divides one of them.

{{item:ex-ord43}}

{{item:c-ord13}}

{{item:c-gcd}}

{{item:ex-amc18}}

The pattern of the Example is common: $-1$ halfway round the cycle. If $\operatorname{ord}_m(a)=2k$, then $a^k$ is a residue whose square is $1$ but which is not $1$; modulo a prime that forces $a^k\equiv-1$, because $p\mid(x-1)(x+1)$ means $x\equiv\pm1$.

### Practice

{{item:p-ordrev}}

{{item:p-pumac18}}

{{item:p-pumac08}}

{{item:p-mbmt19}}`
    },
    "N2.2.4": {
      body: String.raw`The powers of $2$ modulo $40$ do not return to $1$:
$$\begin{aligned}&2^0,2^1,2^2,\dots\\&\qquad\equiv1,\ 2,\ 4,\ 8,\ 16,\ 32,\ 24,\ 8,\\&\qquad\phantom{{}\equiv{}}16,\ 32,\ 24,\ 8,\dots\pmod{40}.\end{aligned}$$
After a tail of three terms the sequence enters a cycle of length $4$ ({{ref:fig:rho}}). The base $2$ is not a unit modulo $40$, so there is no order, and the start is lost for good: no later power is $\equiv1$.

{{fig:rho}}

The Chinese remainder theorem explains both pieces. Modulo $8$, the powers are $1,2,4,0,0,0,\dots$: they die after three steps because $8=2^3$. Modulo $5$, where $2$ is a unit, they cycle with period $\operatorname{ord}_5(2)=4$. A residue modulo $40$ is the pair (residue mod $8$, residue mod $5$), so from $n=3$ on the pair is $(0,2^n\bmod5)$, periodic with period $4$.

:::theorem thm-eventual | Powers are eventually periodic | eventual periodicity theorem
For any integers $a$ and $m\ge2$, the sequence $a^n\bmod m$ is eventually periodic. If $\gcd(a,m)=1$, it is periodic from the start, with shortest period $\operatorname{ord}_m(a)$.
:::

__Proof.__ There are only $m$ residues, so two terms agree, $a^i\equiv a^j$ with $i<j$; each term determines the next (multiply by $a$), so from $a^i$ on the sequence repeats with period $j-i$. If $a$ is a unit, multiplying by $a^{-1}$ runs the sequence backward, so the repetition reaches back to the start, and its shortest period is the order, by the {{ref:thm-orddiv}}. $\square$

For a base that is not a unit, split the modulus. Write $m=uv$ with $\gcd(u,v)=1$, where $u$ collects the prime powers of $m$ whose primes divide $a$, and $v$ the rest. Modulo $u$, the powers become $0$ once the exponent is large enough (once $a^n$ contains each prime power of $u$). Modulo $v$, $a$ is a unit and the powers cycle with period $\operatorname{ord}_v(a)$. The tail is the number of steps needed modulo $u$, and the period is the order modulo $v$.

{{item:c-period}}

{{item:ex-aime11}}

### Practice

{{item:p-lehigh11}}

{{item:p-pumac21}}

{{item:p-lehigh09}}

{{item:p-cmimc16}}`
    },
    "N2.2.5": {
      body: String.raw`For a composite modulus there is no $p-1$, but Fermat's proof did not really use primality. It used the set of residues that can be canceled. Modulo $10$, these are the units $1,3,7,9$, and multiplying them by the unit $3$ gives $3,9,21\equiv1,27\equiv7$: the same four residues again. The product argument then gives $3^4\equiv1\pmod{10}$, and likewise for $7$ and $9$.

:::theorem thm-euler | The number of units is a common exponent | Euler's theorem
Let $m\ge2$ and let $\varphi(m)$ be the number of units among $1,2,\dots,m$. If $\gcd(a,m)=1$, then $a^{\varphi(m)}\equiv1\pmod m$, and so $\operatorname{ord}_m(a)\mid\varphi(m)$.
:::

__Proof.__ Let $u_1,\dots,u_k$ be the units, $k=\varphi(m)$. The products $au_1,\dots,au_k$ are units (a product of units is a unit), and pairwise different (cancel $a$). So they are the $u_i$ in another order, and $a^k\,u_1\cdots u_k\equiv u_1\cdots u_k$. The product of units is a unit, so cancel it. For $m=p$ prime, $\varphi(p)=p-1$, and this is Fermat's theorem. $\square$

This is __Euler's theorem__. Chapter N2.4 finds a formula for $\varphi(m)$; for now count the units directly. Modulo $100$ they are the numbers not divisible by $2$ or $5$: $100-50-20+10=40$ of them, so $a^{40}\equiv1\pmod{100}$ for every $a$ coprime to $100$.

### The shortest established period

Euler's exponent is a period, but rarely the shortest. Three refinements, in increasing order of effort:

- __Split the modulus.__ Modulo $100=4\cdot25$, every unit satisfies $a^2\equiv1\pmod4$ (by Euler, $\varphi(4)=2$) and $a^{20}\equiv1\pmod{25}$ ($\varphi(25)=20$). Since $2\mid20$, $a^{20}\equiv1$ modulo both, hence modulo $100$. So every unit modulo $100$ has order dividing $20$, half of Euler's $40$.
- __Test the divisors.__ For one particular base, test the divisors of the period you have, as in the {{ref:cor-ordp}}.
- __Handle nonunits separately.__ For a base sharing a factor with $m$, work modulo the prime-power parts as in Section N2.2.4: there the powers vanish, and the period comes only from the unit part.

An exponent reduction is only as good as the period behind it: $a^n\equiv a^{n\bmod 40}\pmod{100}$ is true for units and false for $a=2$, where $2^{40}\not\equiv1$.

{{item:c-euler}}

{{item:ex-smt22}}

{{item:ex-pumac13}}

### Practice

{{item:p-pumac15}}

{{item:p-amc24}}

{{item:p-common}}

{{item:p-1003}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Repeated squaring computes any power modulo $m$ in about $2\log_2 n$ multiplications. Fermat's little theorem, proved by permuting the nonzero residues, gives $a^{p-1}\equiv1\pmod p$ for $p\nmid a$ and $a^p\equiv a$ for all $a$ ({{ref:thm-flt}}). The order of a unit is the length of its cycle, and every exponent that returns to $1$ is a multiple of it (the {{ref:thm-orddiv}}), so orders are found by testing divisors of a known period. Powers of any base are eventually periodic (the {{ref:thm-eventual}}): for a nonunit, the prime powers shared with the base give a tail and the rest gives the cycle. The number of units $\varphi(m)$ is a common exponent ({{ref:thm-euler}}), and splitting the modulus often gives a shorter one.

### Signals to look for

- A huge exponent and a small modulus: find a period (Fermat, Euler or an order) and reduce the exponent.
- A power of the base near a multiple of the modulus ($2^5=33-1$): a small power is $\pm1$.
- "For every integer $n$, $m$ divides $n^k-n$": Fermat in the form $a^p\equiv a$, prime by prime.
- "Smallest $n$ with $a^n\equiv1$" or "how many $n$ with $a^n\equiv c$": the order, by testing divisors.
- Last digits of powers of a base sharing a factor with $10^k$: split into the power of $2$ or $5$ and the unit part.
- A tower of exponents: each exponent is reduced modulo the period of the powers of the number just below it.

### Where this goes next

Chapter N2.3 uses inverse pairs to prove Wilson's theorem and studies residues whose order is as large as possible (primitive roots); Chapter N2.4 finds the formula for $\varphi(m)$ and the full Euler theorem; Chapter N2.5 sharpens the powers of a prime dividing $a^n-1$.

### Reference cards

- [[fermats-little-theorem]] $a^{p-1}\equiv1\pmod p$ for $p\nmid a$.
- [[multiplicative-order]] The length of a unit's cycle, which divides every exponent that returns to $1$.
- [[eulers-theorem]] $\varphi(m)$ as an exponent that returns every unit to $1$.
- [[last-digit-patterns]] Last digits of powers, read from their cycles.
- [[power-minus-self]] The primes that divide $n^k-n$ for every $n$.
- [[carmichael-function]] The shortest exponent that returns every unit to $1$.`
  },
  items: {
    "open-pow": {
      kind: "checkpoint",
      q: String.raw`Compute $3^1,3^2,\dots,3^6$ modulo $7$, reducing after each multiplication. What is the remainder when $3^6$ is divided by $7$?`,
      answer: "1",
      solution: String.raw`The powers are $3,\ 9\equiv2,\ 6,\ 18\equiv4,\ 12\equiv5,\ 15\equiv1$. So $3^6\equiv1\pmod7$; along the way $3$ visited every nonzero residue once.`
    },
    "ex-sq": {
      kind: "example",
      title: "A power by repeated squaring",
      problem: String.raw`Find the remainder when $3^{45}$ is divided by $101$.`,
      solution: String.raw`Write the exponent in binary: $45=32+8+4+1$. Square repeatedly, reducing modulo $101$ each time:
$$\begin{gathered}3^1=3,\quad3^2=9,\quad3^4=81\equiv-20,\\3^8\equiv400\equiv-4,\quad3^{16}\equiv16,\quad3^{32}\equiv256\equiv54.\end{gathered}$$
Negative representatives, such as $-20$ for $81$, keep the numbers small.

Now multiply the powers that $45$ uses:
$$\begin{aligned}3^{45}&=3^{32}\cdot3^8\cdot3^4\cdot3\\&\equiv54\cdot(-4)\cdot(-20)\cdot3=54\cdot240.\end{aligned}$$
Here $240=2\cdot101+38$, so this is $54\cdot38=2{,}052=20\cdot101+32$. The remainder is $32$.

Eight multiplications replaced forty-four. Nothing about $101$ was used except the reductions, which is why the method works for any modulus.`
    },
    "c-sq": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when $5^{13}$ is divided by $17$, using $13=8+4+1$.`,
      answer: "3",
      solution: String.raw`$5^2=25\equiv8$, $5^4\equiv64\equiv13\equiv-4$, $5^8\equiv16\equiv-1$. Then $5^{13}=5^8\cdot5^4\cdot5\equiv(-1)(-4)(5)=20\equiv3$.`
    },
    "p-sq101": {
      kind: "practice",
      problem: String.raw`Find the remainder when $2^{50}$ is divided by $101$.`,
      answer: "100",
      solution: String.raw`$2^{10}=1{,}024=10\cdot101+14$, so $2^{10}\equiv14$. Then $2^{20}\equiv196\equiv95\equiv-6$, $2^{40}\equiv36$, and $2^{50}=2^{40}\cdot2^{10}\equiv36\cdot14=504=5\cdot101-1$. So $2^{50}\equiv-1\equiv100$.`
    },
    "p-columbus05": {
      kind: "practice", slug: "2005-columbus-state-tournament-23",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Modulo $11$, $2^5=32\equiv-1$. Since $2005=5\cdot401$, $2^{2005}=\left(2^5\right)^{401}\equiv(-1)^{401}=-1$, and $2^{2005}+1\equiv0$. Choice (A).`
    },
    "p-smt19": {
      kind: "practice", slug: "2019-smt-general-9",
      answer: "6", prompt: "Enter the remainder.",
      solution: String.raw`$2019=288\cdot7+3$, so $2019^{2019}\equiv3^{2019}\pmod7$. Now $3^3=27\equiv-1$, and $2019=3\cdot673$, so $3^{2019}\equiv(-1)^{673}=-1\equiv6$.`
    },
    "c-flt": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when $5^{38}$ is divided by $11$.`,
      answer: "4",
      solution: String.raw`By {{ref:thm-flt}}, $5^{10}\equiv1\pmod{11}$, so $5^{38}=\left(5^{10}\right)^3\cdot5^8\equiv5^8$. Then $5^2=25\equiv3$, $5^4\equiv9$, $5^8\equiv81\equiv4$.`
    },
    "c-pdiv": {
      kind: "checkpoint",
      q: String.raw`Take $p=7$ and $a=14$. Which statement is true?`,
      choices: [String.raw`$a^6\equiv1\pmod7$ and $a^7\equiv a\pmod7$`, String.raw`$a^7\equiv a\pmod7$, but $a^6\not\equiv1\pmod7$`, String.raw`$a^6\equiv1\pmod7$, but $a^7\not\equiv a\pmod7$`, String.raw`Neither congruence holds`],
      answer: "B",
      solution: String.raw`Since $7\mid14$, both $14^7$ and $14$ are $\equiv0$, so $a^7\equiv a$; but $14^6\equiv0\not\equiv1$. The form $a^{p-1}\equiv1$ needs $p\nmid a$; the form $a^p\equiv a$ does not.`
    },
    "ex-smt12": {
      kind: "example", slug: "2012-smt-advanced-7",
      title: "The gcd of all values of a polynomial",
      solution: String.raw`The question is which primes, and which powers of them, divide $n^{13}-n$ for every integer $n$.

__Which primes divide every value.__ By {{ref:thm-flt}}, if $(p-1)\mid12$, then $n^{13}=n\cdot\left(n^{p-1}\right)^{12/(p-1)}\equiv n\pmod p$ for $p\nmid n$, and trivially for $p\mid n$. The primes with $p-1\in\{1,2,3,4,6,12\}$ are $2,3,5,7,13$, so their product $2{,}730$ divides every value.

__Nothing else divides every value.__ One value already limits the gcd: $2^{13}-2=8{,}190=3\cdot2{,}730$. So the gcd is $2{,}730$ or $8{,}190$. But $9\nmid3^{13}-3$, since $3^{13}-3=3\left(3^{12}-1\right)$ and $3\nmid3^{12}-1$. So the gcd is $2{,}730$.

The same remark shows that no square of a prime divides every value: $p^2\nmid p^{13}-p$. The signal was "for every integer $n$" together with a power of $n$ minus $n$ itself, which is the form $a^p\equiv a$ of Fermat's theorem.`
    },
    "ex-smt19d": {
      kind: "example", slug: "2019-smt-discrete-1",
      title: "A polynomial that Fermat collapses",
      solution: String.raw`The degree-$8$ polynomial looks as if it needs a table of $7$ residues. But for $7\nmid x$, Fermat gives $x^6\equiv1$, so $x^8\equiv x^2$ and
$$\begin{aligned}x^8+4x^6-x^2+3&\equiv x^2+4-x^2+3\\&=7\equiv0\pmod7.\end{aligned}$$
So every $x$ not divisible by $7$ is a solution. For $7\mid x$ the value is $\equiv3$, not a solution.

The non-solutions in $0\le x<2019$ are the multiples of $7$: $0,7,\dots,2016$, which is $2016/7+1=289$ numbers.

Reducing exponents modulo $p-1$ applies to a whole polynomial at once, as long as the case $p\mid x$ is checked by itself.`
    },
    "p-ahsme57": {
      kind: "practice", slug: "1957-ahsme-32",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`As in {{ref:ex-smt12}}, a prime divides every $n^5-n$ exactly when $(p-1)\mid4$: $p=2,3,5$. So $30$ divides every term. Since $2^5-2=30$, nothing larger can. Choice (E).`
    },
    "p-utah19": {
      kind: "practice", slug: "2019-utah-state-math-contest-junior-9",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`By Fermat, $2^{12}\equiv1\pmod{13}$, and $1000=12\cdot83+4$, so $2^{1000}\equiv2^4=16\equiv3$. Choice (b).`
    },
    "p-amc17": {
      kind: "practice", slug: "2017-amc-10b-14",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`If $5\nmid N$, then $N^{16}=\left(N^4\right)^4\equiv1\pmod5$ by Fermat. If $5\mid N$, then $N^{16}\equiv0$. Of $1,\dots,2020$, exactly $404$ are multiples of $5$, so the probability is $\dfrac{2020-404}{2020}=\dfrac45$. Choice (D).`
    },
    "p-fermat15": {
      kind: "practice", slug: "2015-fermat-contest-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Factor: $a^{2014}+a^{2015}=a^{2014}(1+a)$. Since $5$ is prime, it divides this exactly when $5\mid a$ or $5\mid a+1$. In $1\le a\le10$ that is $a=4,5,9,10$: four values. Choice (C). (Fermat says more: for $5\nmid a$, $a^{2014}\equiv a^2\not\equiv0$, but only the factorization is needed.)`
    },
    "ex-ord43": {
      kind: "example",
      title: "An order by testing divisors",
      problem: String.raw`Find the order of $2$ modulo $43$.`,
      solution: String.raw`By the {{ref:cor-ordp}}, the order divides $42=2\cdot3\cdot7$. Rather than list powers, look for one that is close to a multiple of $43$: $2^7=128=3\cdot43-1$, so $2^7\equiv-1$.

That settles it. $2^{14}=\left(2^7\right)^2\equiv1$, so the order divides $14$. It is not $7$ (that power is $-1$), nor $2$ ($2^2=4$), nor $1$. So $\operatorname{ord}_{43}(2)=14$.

A power equal to $-1$ is half an order: if $a^k\equiv-1$ (with $-1\not\equiv1$), the order divides $2k$ but not $k$.`
    },
    "c-ord13": {
      kind: "checkpoint",
      q: String.raw`Find the order of $3$ modulo $13$.`,
      answer: "3",
      solution: String.raw`$3^2=9$, $3^3=27=2\cdot13+1$. So $\operatorname{ord}_{13}(3)=3$, a divisor of $12$ as it must be.`
    },
    "c-gcd": {
      kind: "checkpoint",
      q: String.raw`A unit $a$ modulo $m$ satisfies $a^{20}\equiv1$ and $a^{12}\equiv1\pmod m$. What is the largest value its order could have?`,
      answer: "4",
      solution: String.raw`By the {{ref:thm-orddiv}}, the order divides both $20$ and $12$, hence divides $\gcd(20,12)=4$. (Indeed $a^4=a^{2\cdot12-20}\equiv1$.) The order $4$ occurs: $2$ modulo $5$.`
    },
    "ex-amc18": {
      kind: "example", slug: "2018-amc-10b-13",
      title: "Counting exponents with an order",
      solution: String.raw`The numbers are $10^n+1$ for $n=2,3,\dots,2019$. We need $10^n\equiv-1\pmod{101}$.

Modulo $101$, $10^2=100\equiv-1$, so $10^4\equiv1$ and $\operatorname{ord}_{101}(10)=4$. By the {{ref:thm-orddiv}}, $10^n$ depends only on $n\bmod4$: the residues are $1,10,-1,-10$ for $n\equiv0,1,2,3$. So $101\mid10^n+1$ exactly when $n\equiv2\pmod4$.

In $2\le n\le2019$ these are $n=2,6,\dots,2018$, which is $\dfrac{2018-2}4+1=505$ numbers. Choice (C).

A question about which exponents work becomes a question about one residue class modulo the order.`
    },
    "p-ordrev": {
      kind: "practice",
      problem: String.raw`Find the smallest prime $p$ for which the order of $2$ modulo $p$ is $10$.`,
      answer: "11",
      solution: String.raw`If $\operatorname{ord}_p(2)=10$, then $p\mid2^{10}-1=1{,}023=3\cdot11\cdot31$. Modulo $3$ the order is $2$, and modulo $31$ it is $5$ ($2^5=32\equiv1$). Modulo $11$, $2^5=32\equiv-1$, so the order divides $10$ but not $5$, and is not $2$ ($2^2=4$): it is $10$. So $p=11$.`
    },
    "p-mbmt19": {
      kind: "practice", slug: "2019-mbmt-upper-number-theory-7",
      answer: "17", prompt: "Enter the number.",
      solution: String.raw`Modulo $31$: $6^2=36\equiv5$ and $6^3\equiv30\equiv-1$, so $\operatorname{ord}(6)=6$; $5^3=125\equiv1$, so $\operatorname{ord}(5)=3$. The expression depends only on $k\bmod6$. For $k=1,\dots,6$:

$$\begin{aligned}
6^k&\equiv6,5,-1,-6,-5,1,\\
5^k&\equiv5,25,1,5,25,1,
\end{aligned}$$

so $6^k+2\cdot5^k-1\equiv15,\ 54\equiv23,\ 0,\ 3,\ 44\equiv13,\ 2$. Only $k\equiv3\pmod6$ works. In $1\le k\le100$: $k=3,9,\dots,99$, that is $17$ values.`
    },
    "p-pumac18": {
      kind: "practice", slug: "2018-pumac-division-a-number-theory-1",
      answer: "336", prompt: "Enter the number.",
      solution: String.raw`Modulo $13$, $25\equiv-1$ and $9^3=729=56\cdot13+1$, so $9$ has order $3$ and the sum depends on $n\bmod6$. For $n=1,\dots,6$: $(-1)^n\equiv-1,1,-1,1,-1,1$ and $9^n\equiv9,3,1,9,3,1$, sums $8,4,0,10,2,2$. Only $n\equiv3\pmod6$ works. In $1\le n\le2017$: $n=3,9,\dots,2013$, that is $\dfrac{2013-3}6+1=336$.`
    },
    "p-pumac08": {
      kind: "practice", slug: "2008-pumac-division-a-number-theory-7",
      answer: "50", prompt: "Enter $n$.",
      solution: String.raw`The condition is $2^{5n}\equiv2\pmod{167}$, that is $2^{5n-1}\equiv1$. The order of $2$ divides $166=2\cdot83$, and it is not $1$ or $2$, so it is $83$ or $166$. Test $2^{83}$ by repeated squaring, with $83=64+16+2+1$:
$$\begin{gathered}2^8=256\equiv89,\quad2^{16}\equiv89^2=7{,}921\equiv72,\\2^{32}\equiv72^2=5{,}184\equiv7,\quad2^{64}\equiv49,\end{gathered}$$
$$2^{83}\equiv49\cdot72\cdot4\cdot2=28{,}224=169\cdot167+1\equiv1.$$
So the order is $83$, and we need $83\mid5n-1$: $5n\equiv1\pmod{83}$. Since $5\cdot50=250=3\cdot83+1$, $n\equiv50\pmod{83}$, and the smallest positive $n$ is $50$.`
    },
    "c-period": {
      kind: "checkpoint",
      q: String.raw`The last two digits of $6^1,6^2,6^3,\dots$ are eventually periodic. What is the length of the period?`,
      answer: "5",
      solution: String.raw`Split $100=4\cdot25$. Modulo $4$, $6^n\equiv0$ for $n\ge2$. Modulo $25$, $6$ is a unit, $6^2=36\equiv11$, and $6^5=7776=311\cdot25+1$, so $\operatorname{ord}_{25}(6)=5$ (it divides $5$ and is not $1$). The period is $5$: $06,36,16,96,76,56,36,\dots$`
    },
    "ex-aime11": {
      kind: "example", slug: "2011-aime-i-11",
      title: "All the values of an eventually periodic sequence",
      solution: String.raw`Split $1000=8\cdot125$, as in the {{ref:thm-eventual}}.

__Modulo $8$__, $2^n\equiv0$ for $n\ge3$. __Modulo $125$__, $2$ is a unit. Repeated squaring gives $2^{10}=1024\equiv24$, $2^{20}\equiv576\equiv76$, $2^{40}\equiv76^2=5776\equiv26$ and $2^{50}\equiv26\cdot24=624\equiv-1$. So $2^{100}\equiv1$, and the order divides $100$ but not $50$; since also $2^{20}\not\equiv1$, it is not a divisor of $20$, and $\operatorname{ord}_{125}(2)=100$.

So the residues of $2^n$ modulo $1000$ are $1,2,4$ (the tail, which are not $\equiv0\pmod8$) followed by the cycle $2^3,2^4,\dots,2^{102}$: $100$ residues, all different because they differ modulo $125$. The set $R$ has $103$ elements.

Their sum is $S\equiv1+2+4+\dots+2^{102}=2^{103}-1\pmod{1000}$. Now $2^{103}\equiv0\equiv2^3\pmod8$ and $2^{103}=2^{100}\cdot2^3\equiv2^3\pmod{125}$, so $2^{103}\equiv8\pmod{1000}$ and $S\equiv7$.

The split did two jobs: it found where the tail ends and how long the cycle is, and it reduced $2^{103}$ without computing it.`
    },
    "p-lehigh11": {
      kind: "practice", slug: "2011-lehigh-math-contest-11",
      answer: "20", prompt: "Enter $p$.",
      solution: String.raw`Modulo $4$, $2^n\equiv0$ for $n\ge2$. Modulo $25$, the period is $\operatorname{ord}_{25}(2)$, a divisor of $\varphi(25)=20$. Since $2^{10}=1024\equiv-1\pmod{25}$, the order divides $20$ but not $10$, and $2^4=16\not\equiv1$, so it is $20$. The period of the last two digits is $20$.`
    },
    "p-lehigh09": {
      kind: "practice", slug: "2009-lehigh-math-contest-17",
      answer: "12", prompt: "Enter the remainder.",
      solution: String.raw`Split $21=3\cdot7$. Modulo $3$, $3^{2009}\equiv0$. Modulo $7$, $3^6\equiv1$ and $2009=6\cdot334+5$, so $3^{2009}\equiv3^5=243\equiv5$. The number in $0,\dots,20$ that is $\equiv0\pmod3$ and $\equiv5\pmod7$ is $12$.`
    },
    "p-pumac21": {
      kind: "practice", slug: "2021-pumac-division-a-number-theory-1",
      answer: "6", prompt: "Enter the remainder.",
      solution: String.raw`Work modulo $2$, $3$ and $5$. Modulo $2$: $0+1+1=0$. Modulo $3$: $2^{243}\equiv(-1)^{243}=-1$, $3^{25}\equiv0$, $5^8\equiv(-1)^8=1$; total $0$. Modulo $5$: $2^{243}$ with $243\equiv3\pmod4$ gives $8\equiv3$; $3^{25}$ with $25\equiv1\pmod4$ gives $3$; $5^8\equiv0$; total $6\equiv1$. The residue modulo $30$ that is even, divisible by $3$ and $\equiv1\pmod5$ is $6$.`
    },
    "p-cmimc16": {
      kind: "practice", slug: "2016-cmimc-number-theory-3",
      answer: "720", prompt: "Enter the number of pairs.",
      hints: [String.raw`Which part of $2^b-2^a$ is odd, and which part of $2016$ must that odd part carry?`],
      solution: String.raw`$2^b-2^a=2^a\left(2^{b-a}-1\right)$ and $2016=2^5\cdot63$. The second factor is odd, so we need $a\ge5$ and $63\mid2^{b-a}-1$. Modulo $63$, $2^6=64\equiv1$ and no smaller power is $1$, so the condition is $6\mid b-a$.

For $5\le a<b\le100$ with $b=a+6t$, $t\ge1$: the number of $t$ is $\left\lfloor\dfrac{100-a}6\right\rfloor$. Summing over $a=5,\dots,100$, the values $100-a=0,1,\dots,95$ give $\sum_{k=0}^{95}\lfloor k/6\rfloor=6(0+1+\dots+15)=720$.`
    },
    "c-euler": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when $3^{24}$ is divided by $100$.`,
      answer: "81",
      solution: String.raw`Modulo $4$, $3^{20}=\left(3^2\right)^{10}\equiv1$. Modulo $25$, $3^{20}\equiv1$ by {{ref:thm-euler}} with $\varphi(25)=20$. So $3^{20}\equiv1\pmod{100}$, and $3^{24}\equiv3^4=81$. (Euler's exponent $40$ alone would not reduce $24$.)`
    },
    "ex-smt22": {
      kind: "example", slug: "2022-smt-general-6",
      title: "A tower, one level at a time",
      solution: String.raw`Let $N=2022^{2022}$; we need $2022^N\equiv22^N\pmod{100}$. The base is not a unit modulo $100$, so split.

__Modulo $4$__: $22^N\equiv0$, because $N\ge2$.

__Modulo $25$__: $22$ is a unit, so its exponent may be reduced modulo $20$ ({{ref:thm-euler}}). So we need $N\bmod20$, a smaller problem of the same kind. Modulo $4$, $N=2022^{2022}\equiv0$. Modulo $5$, $N\equiv2^{2022}$, and $2^4\equiv1$, so $N\equiv2^2=4$. The residue modulo $20$ that is $\equiv0\pmod4$ and $\equiv4\pmod5$ is $4$. Then $22^N\equiv22^4\equiv(-3)^4=81\equiv6\pmod{25}$.

__Combine__: $\equiv0\pmod4$ and $\equiv6\pmod{25}$ gives $56$ (since $56=2\cdot25+6$ and $4\mid56$). The last two digits are $56$.

In a tower, each exponent is reduced modulo the period of the powers of the number just below it, and each period may need its own split.`
    },
    "ex-pumac13": {
      kind: "example", slug: "2013-pumac-division-a-number-theory-2",
      title: "From a period to the exact order",
      solution: String.raw`Since $2013\equiv13\pmod{1000}$, we need $\operatorname{ord}_{1000}(13)$. Split $1000=8\cdot125$. Every odd number satisfies $a^2\equiv1\pmod8$, and $\varphi(125)=100$, so $13^{100}\equiv1$ modulo both $8$ and $125$, hence modulo $1000$. The order divides $100$.

To show it is exactly $100$, test $100/2=50$ and $100/5=20$ modulo $125$:
$$\begin{gathered}13^2=169\equiv44,\quad13^4\equiv44^2=1936\equiv61,\\13^5\equiv61\cdot13=793\equiv43,\\13^{10}\equiv43^2=1849\equiv-26.\end{gathered}$$
Then $13^{20}\equiv26^2=676\equiv51$, not $1$. For $13^{50}=\left(13^{10}\right)^5$: $(-26)^2\equiv51$, $(-26)^4\equiv51^2=2601\equiv-24$, $(-26)^5\equiv(-24)(-26)=624\equiv-1$. Not $1$ either.

So the order is $100$, and the smallest $n$ is $100$. A period from Euler or a split is only an upper bound; its divisors still have to be tested.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-10b-18",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`If $5\nmid a$, then $a$ is a unit modulo $125$, and $\varphi(125)=125-25=100$, so $a^{100}\equiv1$. If $5\mid a$, then $5^{100}\mid a^{100}$, so $a^{100}\equiv0$. Exactly two remainders, $0$ and $1$. Choice (B).`
    },
    "p-pumac15": {
      kind: "practice", slug: "2015-pumac-division-a-number-theory-4",
      answer: "20", prompt: "Enter $n$.",
      hints: [String.raw`Modulo $29$, which exponents give the same power? Can the power $15$ be undone?`],
      solution: String.raw`Since $\gcd(15,28)=1$ and $15\cdot15=225=8\cdot28+1$, raising $n^{15}\equiv20$ to the $15$th power gives $n^{225}=n\cdot\left(n^{28}\right)^8\equiv n$, so $n\equiv20^{15}\pmod{29}$. Conversely, that $n$ works, because the map $x\mapsto x^{15}$ is undone by $x\mapsto x^{15}$.

Compute $20^{15}$: $20\equiv-9$, $(-9)^2=81\equiv23\equiv-6$, $(-9)^4\equiv36\equiv7$, $(-9)^8\equiv49\equiv20$, and $(-9)^{15}=(-9)^8(-9)^4(-9)^2(-9)\equiv20\cdot7\cdot(-6)\cdot(-9)=7{,}560\equiv20$. So $n\equiv20$, and the smallest positive $n$ is $20$.`
    },
    "p-common": {
      kind: "practice",
      problem: String.raw`Find the smallest positive integer $k$ such that $a^k\equiv1\pmod{100}$ for every integer $a$ coprime to $100$.`,
      answer: "20",
      solution: String.raw`The split in Section N2.2.5 shows $k=20$ works. It is the smallest: $k$ must be a multiple of every order, and $\operatorname{ord}_{100}(3)=20$, since $3^{20}\equiv1$ while $3^{10}=59{,}049\equiv49$ and $3^4=81$ are not $1$ (the divisors $10$ and $4$ cover every proper divisor of $20$).`
    },
    "p-1003": {
      kind: "practice",
      problem: String.raw`Find the remainder when $3^{1003}$ is divided by $100$.`,
      answer: "27",
      solution: String.raw`$3^{20}\equiv1\pmod{100}$ ({{ref:c-euler}}), and $1{,}003=20\cdot50+3$, so $3^{1003}\equiv3^3=27$. (Euler's exponent $40$ would also do: $1{,}003\equiv3\pmod{40}$.)`
    },
    "r-columbus11": {
      kind: "practice", slug: "2011-columbus-state-tournament-44",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2011$ is prime, so $k^{2011}\equiv k$ by Fermat, and $S\equiv1+2+\dots+2010=\dfrac{2010\cdot2011}2=1005\cdot2011\equiv0$. Choice (B).`
    },
    "r-lehigh18": {
      kind: "practice", slug: "2018-lehigh-math-contest-25",
      answer: "101", prompt: "Enter $n$.",
      solution: String.raw`$3^n\equiv3\pmod{1000}$ means $3^{n-1}\equiv1$. Modulo $8$, $3^2\equiv1$; modulo $125$, the order of $3$ divides $100$. Testing: $3^5=243\equiv-7$, $3^{10}\equiv49$, $3^{20}\equiv2401\equiv26$, $3^{50}=3^{40}\cdot3^{10}\equiv26^2\cdot49=676\cdot49\equiv51\cdot49=2499\equiv-1$. So neither $3^{20}$ nor $3^{50}$ is $1$, and $\operatorname{ord}_{125}(3)=100$. Then $\operatorname{ord}_{1000}(3)=100$, so $n-1=100$ and $n=101$.`
    },
    "r-14": {
      kind: "practice",
      problem: String.raw`Find the last two digits of $14^{2026}$.`,
      answer: "36",
      solution: String.raw`Modulo $4$, $14^{2026}\equiv0$. Modulo $25$, $14^2=196\equiv-4$, $14^{10}\equiv(-4)^5=-1024\equiv1$, so exponents reduce modulo $10$: $14^{2026}\equiv14^6\equiv(-4)^3=-64\equiv11$. The number in $0,\dots,99$ divisible by $4$ and $\equiv11\pmod{25}$ is $36$.`
    },
    "r-77": {
      kind: "practice",
      problem: String.raw`Find the remainder when $2^{2026}$ is divided by $77$.`,
      answer: "9",
      solution: String.raw`Modulo $7$, $2^3\equiv1$ and $2026\equiv1\pmod3$, so $2^{2026}\equiv2$. Modulo $11$, $2^{10}\equiv1$ and $2026\equiv6\pmod{10}$, so $2^{2026}\equiv64\equiv9$. The residue $9$ already satisfies both conditions ($9\equiv2\pmod7$), so by the Chinese remainder theorem the remainder is $9$.`
    },
    "r-ord7": {
      kind: "practice",
      problem: String.raw`Find the order of $7$ modulo $1{,}000$.`,
      answer: "20",
      solution: String.raw`$7^2=49$ and $7^4=2{,}401\equiv401$. Expanding $(1+400)^k$, every term after $1+400k$ contains $400^2=160{,}000\equiv0$, so $401^k\equiv1+400k\pmod{1{,}000}$. Then $7^{20}=\left(7^4\right)^5\equiv1+2{,}000\equiv1$, and the order divides $20$. It is not a divisor of $10$, since $7^{10}=7^8\cdot7^2\equiv801\cdot49=39{,}249\equiv249$, nor of $4$, since $7^4\equiv401$. So the order is $20$.`
    },
    "r-pumacb15": {
      kind: "practice", slug: "2015-pumac-division-b-number-theory-5",
      answer: "48", prompt: "Enter the number of pairs.",
      solution: String.raw`For $1\le a<p$, $p\nmid a$, so $p\mid a^{p-2}-a$ exactly when $a^{p-3}\equiv1$. Multiply by $a^2$ and use $a^{p-1}\equiv1$: this is $a^2\equiv1$, that is $a\equiv\pm1$, two values $a=1$ and $a=p-1$ for each odd prime. The $24$ primes give $48$ pairs.`
    },
    "r-pumac09": {
      kind: "practice", slug: "2009-pumac-division-a-number-theory-3",
      answer: "719", prompt: "Enter the sum.",
      solution: String.raw`Fourth powers are almost constant modulo $5$ and modulo $3$: for a prime $q\ne5$, $q^4\equiv1\pmod5$, and for $q\ne3$, $q^4\equiv1\pmod3$.

If none of $a,b,c$ is $5$, then $p\equiv1+1+1-3=0\pmod5$, and $p\ge3\cdot16-3>5$, so $p$ is not prime. If none is $3$, then $p\equiv0\pmod3$ in the same way. So the primes include $3$ and $5$. If the third is odd, $p$ is a sum of three odd numbers minus $3$, which is even and larger than $2$. So the third prime is $2$, and $p=81+625+16-3=719$, which is prime. The sum is $719$.`
    },
    "r-duke13": {
      kind: "practice", slug: "2013-duke-math-meet-individual-8",
      answer: "33/190", prompt: "Enter the probability as a fraction.",
      solution: String.raw`The elements of $S$ are $2^i+2^j$ with $0\le i<j\le19$ (with $j=20$ the sum would exceed $2^{20}$), and different pairs give different numbers (binary), so $|S|=\binom{20}2=190$.

Modulo $9$, $2^3\equiv-1$ and $\operatorname{ord}_9(2)=6$. Then $2^i+2^j=2^i\left(1+2^{j-i}\right)\equiv0$ exactly when $2^{j-i}\equiv-1$, that is $j-i\equiv3\pmod6$. The differences $3,9,15$ occur for $17,11,5$ pairs, $33$ in all. The probability is $\dfrac{33}{190}$.`
    },
    "r-umd18": {
      kind: "practice", slug: "2018-umd-hsmc-part-i-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      hints: [String.raw`What happens to $n_k+1$ from one step to the next?`],
      solution: String.raw`Let $m_k=n_k+1$. Then $m_{k+1}\equiv2n_k+2=2m_k\pmod{124}$, so $m_\ell\equiv2^\ell m_0$, and $n_\ell=n_0$ means $m_0\left(2^\ell-1\right)\equiv0\pmod{124}$.

Split $124=4\cdot31$. Modulo $4$, $2^\ell-1$ is odd, so $4\mid m_0$. Modulo $31$, either $31\mid m_0$ or $2^\ell\equiv1$. In the first case $124\mid m_0$, so $n_0=123$, which is a fixed point ($2\cdot123+1=247\equiv123$) and is excluded by $n_1\ne n_0$. So $2^\ell\equiv1\pmod{31}$, and since $\operatorname{ord}_{31}(2)=5$, $5\mid\ell$.

The value $\ell=5$ occurs: $n_0=3$ gives $3,7,15,31,63,3$. Choice (D).`
    },
    "r-bmt16": {
      kind: "practice", slug: "2016-bmt-discrete-math-5",
      answer: "21", prompt: "Enter the last two digits.",
      solution: String.raw`Modulo $100$, $9^{10}\equiv1$ (since $9^5=59049\equiv49$ and $49^2\equiv1$), so we need the exponent $E=8^{7^{\cdots}}$ modulo $10$. The powers of $8$ modulo $10$ cycle $8,4,2,6$ with period $4$, so we need $K=7^{6^{\cdots}}$ modulo $4$: $7\equiv-1$ and the exponent $6^{\cdots}$ is even, so $K\equiv1$. Then $E\equiv8^1=8\pmod{10}$, and $9^E\equiv9^8\equiv49\cdot9^3=49\cdot729\equiv49\cdot29=1421\equiv21$.`
    },
    "r-bmt13": {
      kind: "practice", slug: "2013-bmt-discrete-math-4",
      answer: "2005", prompt: "Enter the remainder.",
      solution: String.raw`$f_1(x)-2=2(x-2)$, so by induction $f_k(x)-2=2^k(x-2)$. Then $f_{2013}(2012)=2^{2013}\cdot2010+2$. Modulo the prime $2011$: $2010\equiv-1$ and $2^{2013}=2^{2010}\cdot2^3\equiv8$ by Fermat. So the value is $\equiv-8+2=-6\equiv2005$.`
    },
    "r-chmmc14": {
      kind: "practice", slug: "2014-chmmc-individual-7",
      answer: "6", prompt: "Enter the number of shuffles.",
      hints: [String.raw`With the positions numbered $0$ to $8$ from the bottom, where does the card in position $i$ go?`],
      solution: String.raw`Number positions $0$ (bottom) to $8$. The bottom pile holds positions $0$–$4$, which go to $0,2,4,6,8$; the top pile holds $5$–$8$, which go to $1,3,5,7$ ({{ref:fig:shuffle}}).

{{fig:shuffle}}

In both cases position $i$ goes to $2i\bmod9$ ($2\cdot5=10\equiv1$, and so on). After $k$ shuffles the card at $i$ is at $2^ki\bmod9$, so the deck is restored exactly when $2^k\equiv1\pmod9$, that is $6\mid k$ since $\operatorname{ord}_9(2)=6$. The answer is $6$.`
    },
    "r-pumac22": {
      kind: "practice", slug: "2022-pumac-division-a-number-theory-1",
      answer: "344", prompt: "Enter the sum.",
      hints: [String.raw`Modulo $p$, what are the two bases, and what are the exponents worth?`],
      solution: String.raw`__Primes not dividing $20\cdot22$.__ Modulo $p$ the bases are $20$ and $22$, and exponents reduce modulo $p-1$: $p^2+p+2\equiv1+1+2=4$ and $p^2-p+4\equiv1-1+4=4$. So $p$ divides the expression exactly when it divides $20^4+4\cdot22^4$. By the identity $x^4+4y^4=\left(x^2+2y^2+2xy\right)\left(x^2+2y^2-2xy\right)$,
$$20^4+4\cdot22^4=2{,}248\cdot488=\left(2^3\cdot281\right)\left(2^3\cdot61\right).$$
The odd primes here are $61$ and $281$.

__Primes dividing $20\cdot22$.__ For $p=2$ both terms are even, so $2$ works. For $p=5$ the first term is $\equiv0$ and the second is $4\cdot52^{24}\equiv4\cdot2^{24}\equiv4\not\equiv0$. For $p=11$ the second is $\equiv0$ and the first is $152^{134}\equiv9^{4}\equiv5\not\equiv0$.

The sum is $2+61+281=344$.`
    },
    "ch-lehigh25": {
      kind: "practice", slug: "2025-lehigh-math-contest-20",
      answer: "128", prompt: "Enter $k$.",
      hints: [String.raw`With $t=2^{16}$, what is $t^2$ modulo $641$? Is there a simpler form for $(t+1)^2$?`],
      solution: String.raw`Let $t=2^{16}$. Then $t^2=2^{32}\equiv-1\pmod{641}$, so $2^{64}\equiv1$ while $2^{32}\not\equiv1$: $\operatorname{ord}_{641}(2)=64$.

Now $(t+1)^2=t^2+2t+1\equiv2t=2^{17}$. So $(t+1)^{2j}\equiv2^{17j}$, which is $1$ exactly when $64\mid17j$, that is $64\mid j$. Hence $(t+1)^{128}\equiv1$, and the order of $t+1$ divides $128$. But $(t+1)^{64}\equiv2^{17\cdot32}=2^{544}=\left(2^{64}\right)^8\cdot2^{32}\equiv-1$. So the order divides $128$ and not $64$: it is $128$, and $k=128$.`
    },
    "ch-aime18": {
      kind: "practice", slug: "2018-aime-i-11",
      answer: "195", prompt: "Enter $n$.",
      hints: [String.raw`Which congruence do the last two base-$143$ digits $01$ describe, and into which prime powers does its modulus split?`],
      solution: String.raw`We need $\operatorname{ord}_{143^2}(3)=\operatorname{lcm}\left(\operatorname{ord}_{121}(3),\operatorname{ord}_{169}(3)\right)$.

Modulo $121$: $3^5=243=2\cdot121+1$, so the order divides $5$, and it is $5$.

Modulo $169$: $3^3=27$, and modulo $13$, $3^3\equiv1$, so the order modulo $169$ is a multiple of $3$ dividing $\varphi(169)=156=12\cdot13$. Write $3^3=27=1+2\cdot13$. Then $(1+26)^k\equiv1+26k\pmod{169}$, which is $1$ exactly when $13\mid2k$, i.e. $13\mid k$. So $3^{3k}\equiv1$ iff $13\mid k$, and $\operatorname{ord}_{169}(3)=39$.

So $n=\operatorname{lcm}(5,39)=195$.`
    },
    "ch-chmmc22": {
      kind: "practice", slug: "2022-chmmc-individual-9",
      answer: "68", prompt: "Enter $a+b$.",
      hints: [String.raw`Modulo a prime power dividing $6!\cdot11$, an $x$ is either a unit or a multiple of the prime. What does each kind ask of $a$ and $b$?`],
      solution: String.raw`$M=6!\cdot11=2^4\cdot3^2\cdot5\cdot11$, and we need $x^b\left(x^{a-b}-1\right)\equiv0$ modulo $16$, $9$, $5$ and $11$ for every $x$. Modulo a prime power, $x$ is either a unit or a multiple of the prime.

__Units.__ We need $x^{a-b}\equiv1$ for every unit, so $a-b$ is a multiple of every order. Modulo $16$, $3$ has order $4$ ($3^4=81\equiv1$), and every odd $x$ has $x^4\equiv1$ (since $x^2=1+8k$ gives $x^4=1+16k+64k^2$). Modulo $9$, $2$ has order $6$; modulo $5$, $2$ has order $4$; modulo $11$, $2$ has order $10$. In each case these largest orders are also common exponents (Euler: $\varphi(9)=6$, $\varphi(5)=4$, $\varphi(11)=10$). So the condition is $\operatorname{lcm}(4,6,4,10)=60\mid a-b$.

__Multiples of a prime.__ For $x=2$ modulo $16$, $2^b$ times an odd number is $\equiv0$ only if $b\ge4$. Modulo $9$, $5$, $11$ the conditions are $b\ge2,1,1$. So $b\ge4$.

The smallest choice is $b=4$, $a=64$, and it works for every $x$. The minimum of $a+b$ is $68$.`
    },
    "ch-hmmt16": {
      kind: "practice", slug: "2016-hmmt-november-general-9",
      answer: "50", prompt: "Enter the number.",
      hints: [String.raw`When is $2^x-2^y$ a multiple of $4$, and when is it a multiple of $25$?`],
      solution: String.raw`Write $a_{1000}-a_1=2^{a_{999}}-2^{a_0}$. Modulo $4$ both terms are $0$ once their exponents are $\ge2$; modulo $25$ the powers of $2$ have period $20$. So we need $a_{999}\equiv a_0=n\pmod{20}$, with $n\ge2$ (if $n=1$, $2^1\not\equiv0\pmod4$).

For $n\ge2$, every $a_k$ with $k\ge1$ is a power of $2$ with exponent at least $2$, and $a_{999}=2^{a_{998}}$ with $a_{998}$ huge. Modulo $4$, $a_{999}\equiv0$. Modulo $5$, $2^{a_{998}}$ depends on $a_{998}\bmod4$, which is $0$, so $a_{999}\equiv1\pmod5$. Hence $a_{999}\equiv16\pmod{20}$, and we need $n\equiv16\pmod{20}$: $n=16,36,\dots,996$, which is $50$ values.`
    },
    "ch-smt22d": {
      kind: "practice", slug: "2022-smt-discrete-4",
      answer: "3030", prompt: "Enter the sum.",
      hints: [String.raw`$1011=3\cdot337$, a product of two primes. What does the congruence become modulo each of them?`],
      solution: String.raw`Modulo $337$, a prime: $1011=3\cdot337$, so $y^{1011}=\left(y^{337}\right)^3\equiv y^3$ by $y^p\equiv y$. The congruence becomes $(x+1)^3\equiv x^3+1$, i.e. $3x^2+3x=3x(x+1)\equiv0$, so $x\equiv0$ or $-1\pmod{337}$.

Modulo $3$: $y^{1011}=\left(y^3\right)^{337}\equiv y^{337}\equiv y$ (by $y^3\equiv y$ repeatedly), so the congruence is $x+1\equiv x+1$, always true.

So $x$ is any residue modulo $1011$ with $x\equiv0$ or $336\pmod{337}$. In $1\le x<1011$: $337,674$ and $336,673,1010$. Their sum is $1011+2019=3030$.`
    },
    "ch-chmmc15": {
      kind: "practice", slug: "2015-chmmc-individual-14",
      answer: "240", prompt: "Enter $n$.",
      hints: [String.raw`$527=17\cdot31$. If some $a_j$ is a multiple of $17$, the product takes care of $17$. When must the sum of powers be divisible by $17$?`],
      solution: String.raw`$527=17\cdot31$. Consider $17$ first. If some $a_j$ is a multiple of $17$, the product is $\equiv0$. Otherwise every $a_j$ is a unit and the sum must be $\equiv0$.

If $16\mid n$, every unit has $a_j^n\equiv1$, and the sum is $\equiv527=31\cdot17\equiv0$. If $16\nmid n$, take $u=3$, which has order $16$ modulo $17$ ($3^8\equiv-1$), so $3^n\not\equiv1$. With $a_1=3$ and every other $a_j=1$, the sum is $3^n+526\equiv3^n-1\not\equiv0\pmod{17}$, and the product $3$ is not a multiple of $17$: the number is not divisible by $527$. So $16\mid n$.

The same argument modulo $31$, where $527\equiv0$ again and $3$ has order $30$ ($3^{15}\equiv-1$, $3^{10}\equiv25$ and $3^6\equiv16$, so no proper divisor of $30$ works), forces $30\mid n$. Conversely $n=\operatorname{lcm}(16,30)=240$ works modulo both primes. The answer is $240$.`
    }
  },
  review: { title: "Review Problems", items: ["r-columbus11", "r-14", "r-77", "r-ord7", "r-lehigh18", "r-pumacb15", "r-pumac09", "r-duke13", "r-umd18", "r-bmt16", "r-bmt13", "r-chmmc14", "r-pumac22"] },
  challenge: { title: "Challenge Problems", items: ["ch-chmmc22", "ch-hmmt16", "ch-smt22d", "ch-chmmc15", "ch-lehigh25", "ch-aime18"] },
  marks: { hard: ["ch-aime18"] }
};
