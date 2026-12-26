// New curriculum, Number Theory II, Chapter N2.3: Wilson's Theorem, Residue Products and Primitive Roots
// (number-theory-2/N2.3). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.3.md
// (batch plan: curriculum/batches/B20-number-theory-ii-powers-and-units.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_03.py (direct computation over residues); the figure by figures/n2_03.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.3"] = {
  title: "Wilson's Theorem, Residue Products and Primitive Roots",
  opening: {
    body: String.raw`{{item:open-wil}}

The same thing happens for every prime tried: $4!=24\equiv-1\pmod5$, $6!=720=103\cdot7-1$, and $10!\equiv-1\pmod{11}$. For composite numbers it fails at once: $5!=120\equiv0\pmod6$.

The reason is a pairing. Modulo $11$, every nonzero residue has an inverse, and the inverses match the residues off in pairs: $2\cdot6$, $3\cdot4$, $5\cdot9$, $7\cdot8$, each $\equiv1$ ({{ref:fig:pairs}}). In the product $10!$ every pair contributes $1$, and only $1$ and $10$, which are their own inverses, are left over. Their product is $-1$.

{{fig:pairs}}

Chapter N2.2 looked at the powers of one residue at a time. This chapter looks at all the units modulo $p$ together: their product (Wilson's theorem), how the powers of different residues sit inside one another (orders of powers), and the fact that modulo a prime one residue's powers reach every unit (a primitive root). With a primitive root, multiplication becomes addition of exponents, and questions such as "how many solutions does $x^k\equiv a$ have?" become linear congruences.

### What you need

- Inverses and linear congruences modulo $m$; the CRT; counting solutions prime power by prime power (N2.1).
- Fermat's little theorem, orders and the divisibility theorem for orders (N2.2.2, N2.2.3).
- Geometric series (A1.9).`
  },
  sections: {
    "N2.3.1": {
      body: String.raw`The pairing in the opening needs one fact: which residues are their own inverses.

:::lemma lem-selfinv | Self-inverse residues modulo a prime | ; self-inverse residues
If $p$ is prime, then $x^2\equiv1\pmod p$ exactly when $x\equiv1$ or $x\equiv-1\pmod p$.
:::

__Proof.__ $x^2\equiv1$ means $p\mid(x-1)(x+1)$, and a prime dividing a product divides a factor. $\square$

:::theorem thm-wilson | Wilson's theorem | Wilson's theorem
If $p$ is prime, then $(p-1)!\equiv-1\pmod p$. Conversely, if $n>1$ and $(n-1)!\equiv-1\pmod n$, then $n$ is prime.
:::

__Proof.__ For $p=2$, $1!\equiv-1\pmod 2$. For odd $p$, each of $1,2,\dots,p-1$ has a unique inverse among them (N2.1.1). By {{ref:lem-selfinv}} only $1$ and $p-1$ are their own inverses, so $2,3,\dots,p-2$ split into pairs $\{x,x^{-1}\}$ with product $1$. Hence $(p-1)!\equiv1\cdot(p-1)\equiv-1$.

For the converse, suppose $n$ is composite, with a divisor $d$, $1<d<n$. Then $d$ is one of the factors of $(n-1)!$, so $d\mid(n-1)!$. If also $n\mid(n-1)!+1$, then $d\mid(n-1)!+1$, and $d$ would divide $1$. $\square$

In fact $(n-1)!\equiv0\pmod n$ for every composite $n>4$; the one exception is $3!\equiv2\pmod4$.

{{item:c-wil12}}

### Factorials near $p$

Wilson's theorem is most useful through the factorials just below $p-1$. The top factors of $(p-1)!$ are $p-1\equiv-1$, $p-2\equiv-2$, and so on, so dividing them off is easy:

{{item:ex-bmt20}}

Doing this for all the top factors at once: $(p-1)!=k!\cdot(k+1)(k+2)\cdots(p-1)$, and the $p-1-k$ factors after $k!$ are $\equiv-(p-1-k),\dots,-2,-1$, whose product is $(-1)^{p-1-k}(p-1-k)!$. For odd $p$ the sign is $(-1)^k$, so $-1\equiv(p-1)!\equiv(-1)^k\,k!\,(p-1-k)!$. This proves:

:::corollary cor-factpair | Factorials from both ends | factorial pairing identity
If $p$ is an odd prime and $0\le k\le p-1$, then $k!\,(p-1-k)!\equiv(-1)^{k+1}\pmod p$. In particular, with $h=\frac{p-1}2$, $(h!)^2\equiv(-1)^{h+1}\pmod p$.
:::

{{item:ex-mbmt23}}

### Practice

{{item:p-mbmt16}}

{{item:p-utah18}}

{{item:p-15fact}}

{{item:p-conv}}`
    },
    "N2.3.2": {
      body: String.raw`Inside the powers of one residue, the orders follow a simple rule. Modulo $13$ the powers of $2$ are
$$\begin{aligned}&2^0,2^1,\dots,2^{11}\\&\qquad\equiv1,\ 2,\ 4,\ 8,\ 3,\ 6,\ 12,\ 11,\ 9,\ 5,\ 10,\ 7,\end{aligned}$$
so $2$ has order $12$. Its square $4$ runs through every second term and returns after $6$ steps; $2^3=8$ returns after $4$; $2^8=9$ after $3$, because $8\cdot3=24$ is the first multiple of $8$ that $12$ divides.

:::theorem thm-ordpow | Order of a power | ; order of a power
If $\operatorname{ord}_m(a)=d$, then $\operatorname{ord}_m\!\left(a^k\right)=\dfrac d{\gcd(d,k)}$ for every $k\ge1$.
:::

__Proof.__ By the order divisibility theorem (N2.2.3), $\left(a^k\right)^j=a^{kj}\equiv1$ exactly when $d\mid kj$. Write $g=\gcd(d,k)$; then $d\mid kj$ exactly when $\frac dg\mid\frac kg\,j$, and since $\frac dg$ and $\frac kg$ are coprime, exactly when $\frac dg\mid j$. The smallest such $j$ is $\frac dg$. $\square$

In particular $a^k$ has the same order $d$ as $a$ exactly when $\gcd(k,d)=1$, and every order that occurs among the powers of $a$ is a divisor of $d$.

{{item:c-ordpow}}

### Prime divisors of $a^n\pm1$

Orders control which primes can divide $a^n-1$ or $a^n+1$. If a prime $q\nmid a$ divides $a^n-1$, then $\operatorname{ord}_q(a)\mid n$, and also $\operatorname{ord}_q(a)\mid q-1$ by Fermat.

:::corollary cor-primediv | Primes dividing a^(2^k) + 1 | ; prime divisors of a power plus one
Let $q$ be an odd prime with $q\mid a^{2^k}+1$. Then $\operatorname{ord}_q(a)=2^{k+1}$, and so $q\equiv1\pmod{2^{k+1}}$.
:::

__Proof.__ From $a^{2^k}\equiv-1$, squaring gives $a^{2^{k+1}}\equiv1$, so the order divides $2^{k+1}$. If it divided $2^k$, then $a^{2^k}\equiv1$, and $-1\equiv1$ would force $q=2$. So the order is exactly $2^{k+1}$, which divides $q-1$. $\square$

{{item:ex-aime19}}

The same reasoning applies to any exponent: a prime $q$ with $\operatorname{ord}_q(a)=n$ satisfies $q\equiv1\pmod n$. Decimal periods are an instance: the repeating block of $\frac1q$ (for a prime $q\ne2,5$) has length $\operatorname{ord}_q(10)$, because $\frac1q=\frac{N}{10^d-1}$ with $N$ a whole number exactly when $q\mid10^d-1$. Chapter N2.10 develops this.

{{item:c-dec}}

{{item:ex-pumac16}}

### Practice

{{item:p-pumac10}}

{{item:p-ordpow}}

{{item:p-ordcount}}`
    },
    "N2.3.3": {
      body: String.raw`Modulo $7$ the powers of $3$ are $3,2,6,4,5,1$: every unit appears. Modulo $13$ the powers of $2$ above also reach all $12$ units. A residue whose powers reach every unit is the most useful residue there is, because every unit can then be written as a power of it.

Later chapters use such a residue: Section N2.4.3 counts the residues of each order modulo a prime, Section N2.6.3 finds which primes divide $n^2+n+1$, and Section N2.10.4 explains the rotations of a repeating decimal block. Each of them needs only the definition and {{ref:thm-primroot}}.

:::definition def-primroot | Primitive root | ; primitive root
Let $p$ be prime. A __primitive root__ modulo $p$ is an integer $g$ with $\operatorname{ord}_p(g)=p-1$. Then $g^0,g^1,\dots,g^{p-2}$ are the $p-1$ units modulo $p$, each once.
:::

The powers are all different because $g^i\equiv g^j$ forces $i\equiv j\pmod{p-1}$ (N2.2.3), and there are $p-1$ of them. Not every modulus has such an element. Modulo $8$ the units are $1,3,5,7$, and each squares to $1$; no unit has order $4$. For primes, the answer is always yes.

:::theorem thm-primroot | Every prime has a primitive root | ; existence of primitive roots
For every prime $p$ there is a primitive root modulo $p$. If $g$ is one, the primitive roots are exactly the $g^k$ with $1\le k\le p-1$ and $\gcd(k,p-1)=1$.
:::

The existence is a theorem of algebra whose proof is outside this curriculum; we use it as a stated result. The second sentence follows from {{ref:thm-ordpow}}: $g^k$ has order $\frac{p-1}{\gcd(p-1,k)}$, which is $p-1$ exactly when $\gcd(k,p-1)=1$. So modulo $13$ there are four primitive roots, $2^1,2^5,2^7,2^{11}\equiv2,6,11,7$, and Chapter N2.4 names the count $\varphi(p-1)$.

### Testing a candidate

To check that $g$ is a primitive root, one does not need all $p-2$ powers.

:::theorem thm-prtest | Testing for a primitive root | primitive root test
Let $p$ be prime and $p\nmid g$. Then $g$ is a primitive root modulo $p$ if and only if $g^{(p-1)/q}\not\equiv1\pmod p$ for every prime $q$ dividing $p-1$.
:::

__Proof.__ If $g$ is a primitive root, no exponent below $p-1$ gives $1$. Conversely, if $\operatorname{ord}_p(g)=d<p-1$, then $d$ is a proper divisor of $p-1$, so $\frac{p-1}d$ has a prime factor $q$, and $d\mid\frac{p-1}q$; then $g^{(p-1)/q}\equiv1$. $\square$

{{item:ex-pr23}}

{{item:c-pr17}}

{{item:c-mod15}}

A primitive root also finishes a question left open in Section N2.2.2. If $(p-1)\nmid(k-1)$, then $g^{k-1}\not\equiv1$, so $p\nmid g^k-g$: a prime divides $n^k-n$ for every $n$ only when $(p-1)\mid(k-1)$.

### Practice

{{item:p-count37}}

{{item:p-pr41}}

{{item:p-own-prodroots}}`
    },
    "N2.3.4": {
      body: String.raw`Fix a primitive root $g$ modulo $p$. Every unit $a$ is $g^t$ for exactly one $t$ in $0\le t\le p-2$; this $t$ is the __index__ (or discrete logarithm) of $a$, written $\operatorname{ind}_g a$. Modulo $13$ with $g=2$, the table of powers in Section N2.3.2 read backward gives the indices:
$$\begin{gathered}\begin{array}{c|cccccc}a&1&2&3&4&5&6\\\hline\operatorname{ind}_2a&0&1&4&2&9&5\end{array}\\[8pt]\begin{array}{c|cccccc}a&7&8&9&10&11&12\\\hline\operatorname{ind}_2a&11&3&8&10&7&6\end{array}\end{gathered}$$

Since $g^sg^t=g^{s+t}$ and exponents of $g$ matter only modulo $p-1$,
$$\begin{gathered}\operatorname{ind}(ab)\equiv\operatorname{ind}a+\operatorname{ind}b\pmod{p-1},\\\operatorname{ind}\left(a^k\right)\equiv k\,\operatorname{ind}a\pmod{p-1}.\end{gathered}$$
Multiplication modulo $p$ becomes addition modulo $p-1$, as logarithms turn products into sums. The likeness stops there: an index is a whole number defined only modulo $p-1$, it depends on the choice of $g$, and it does not grow with $a$ (in the table, $\operatorname{ind}12=6$ but $\operatorname{ind}5=9$). For small $p$ a table finds it; for primes with hundreds of digits no fast method is known, which is why modern cryptography relies on it.

{{item:c-index}}

### Solving $x^k\equiv a$

Write $x=g^t$ and $a=g^s$. Then $x^k\equiv a$ becomes the linear congruence $kt\equiv s\pmod{p-1}$, which Section N2.1.2 solves completely.

:::theorem thm-kth | Solutions of x^k ≡ a modulo a prime | ; counting k-th roots
Let $p$ be prime, $p\nmid a$, and $e=\gcd(k,p-1)$. The congruence $x^k\equiv a\pmod p$ has exactly $e$ solutions if $e\mid\operatorname{ind}_ga$, and none otherwise. In particular $x^k\equiv1$ has exactly $e$ solutions, there are $\frac{p-1}e$ nonzero $k$-th powers modulo $p$, and if $\gcd(k,p-1)=1$ every residue has exactly one $k$-th root.
:::

__Proof.__ A solution is a unit, $x=g^t$, so the solutions correspond to the solutions $t$ modulo $p-1$ of $kt\equiv\operatorname{ind}a$, which number $e$ or $0$ (N2.1.2). For $a=1$ the index is $0$ and $e\mid0$. The nonzero $k$-th powers are the $a$ with $e\mid\operatorname{ind}a$: one index in every $e$. The residue $x\equiv0$ is a solution only of $x^k\equiv0$, and is counted separately. $\square$

{{item:ex-x3}}

{{item:ex-smt21}}

### Power sums

A primitive root also evaluates sums of powers over all residues.

:::theorem thm-powersum | Sums of k-th powers modulo p | ; power sums
Let $p$ be prime and $k\ge1$. Then
$$\begin{aligned}&1^k+2^k+\dots+(p-1)^k\\&\qquad\equiv\begin{cases}-1&\text{if }(p-1)\mid k,\\0&\text{otherwise}\end{cases}\pmod p.\end{aligned}$$
:::

__Proof.__ If $(p-1)\mid k$, each term is $1$ by Fermat and there are $p-1\equiv-1$ of them. Otherwise take a primitive root $g$; then $g^k\not\equiv1$. Multiplying the residues $1,\dots,p-1$ by $g$ only reorders them, so the sum $S$ satisfies $g^kS\equiv S$, that is $\left(g^k-1\right)S\equiv0$, and canceling the unit $g^k-1$ gives $S\equiv0$. $\square$

### Practice

{{item:p-x5}}

{{item:p-x6}}

{{item:p-cubes}}

{{item:p-smt18}}`
    },
    "N2.3.5": {
      body: String.raw`Wilson's theorem is the product of all units modulo a prime. For a composite modulus the same pairing works, but more residues can be their own inverses. Modulo $8$ every unit is: $1\cdot3\cdot5\cdot7=105\equiv1$, not $-1$. Modulo $9$ the units are $1,2,4,5,7,8$, and only $1$ and $8$ square to $1$; the product is $\equiv-1$.

:::theorem thm-unitprod | The product of all units | ; product of the units
Let $m>2$ and let $s$ be the number of solutions of $x^2\equiv1\pmod m$. The product of all units modulo $m$ is $\equiv-1$ if $s=2$ and $\equiv1$ if $s>2$.
:::

__Proof.__ Units that are not their own inverses pair off with product $1$, as in Wilson's theorem, so the product of all units is the product of the $s$ solutions of $x^2\equiv1$. These pair off as $\{x,-x\}$: $-x$ is also a solution, and $x\not\equiv-x$, since $2x\equiv0$ would make $x\equiv\frac m2$ (or $0$), which is not a unit for $m>2$. Each pair has product $-x^2\equiv-1$, so the product is $(-1)^{s/2}$. The number $s$ is the product of the counts for the prime powers of $m$ (N2.1.6): $2$ for each odd prime power, $1,2,4$ for $2,4,2^j$ ($j\ge3$). So $s$ is a power of $2$, and if $s>2$ then $\frac s2$ is even. $\square$

So the product is $-1$ exactly when $s=2$, that is for $m=4$, $p^j$ and $2p^j$ ($p$ an odd prime); for every other $m>2$ it is $1$.

{{item:c-prod15}}

### Choosing the tool

The results of this chapter and the last answer different questions:

- __A huge exponent:__ reduce it by Fermat, Euler or an order (N2.2).
- __A factorial or a product of consecutive numbers near $p$:__ Wilson's theorem, dividing off the top factors as $-1,-2,\dots$.
- __A product of all units, or of all residues of some kind:__ pair each with its inverse, and find the self-inverse ones.
- __Which primes divide $a^n\pm1$:__ the order of $a$ modulo $q$ divides $n$ (or $2n$ but not $n$) and $q-1$.
- __How many solutions $x^k\equiv a$ has, or a sum over all residues:__ a primitive root turns it into a linear congruence or a geometric series.

Often two are needed, as when Wilson's theorem modulo the prime part of a modulus is combined with the CRT.

{{item:ex-smt19}}

### Practice

{{item:p-prod98}}

{{item:p-prod1000}}

{{item:p-own-which}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Modulo a prime only $\pm1$ are their own inverses ({{ref:lem-selfinv}}), so pairing inverses gives Wilson's theorem, $(p-1)!\equiv-1$, which also characterizes the primes ({{ref:thm-wilson}}); dividing off the top factors gives $k!(p-1-k)!\equiv(-1)^{k+1}$ ({{ref:cor-factpair}}). The order of a power is $\frac d{\gcd(d,k)}$ ({{ref:thm-ordpow}}), and an odd prime dividing $a^{2^k}+1$ is $\equiv1\pmod{2^{k+1}}$ ({{ref:cor-primediv}}). Every prime has a primitive root ({{ref:thm-primroot}}), recognized by testing $g^{(p-1)/q}$ ({{ref:thm-prtest}}). Indices turn $x^k\equiv a$ into a linear congruence with $\gcd(k,p-1)$ solutions or none ({{ref:thm-kth}}), and power sums are $-1$ or $0$ ({{ref:thm-powersum}}). The product of all units modulo $m$ is $-1$ exactly when $x^2\equiv1$ has two solutions ({{ref:thm-unitprod}}).

### Signals to look for

- $(p-1)!$, or a factorial a little below $p$: Wilson, and divide off $-1,-2,\dots$.
- A product over all units, or a product of factorials: pair each factor with its inverse or its partner $p-1-k$.
- "Smallest prime factor of $a^{2^k}+1$": candidates are $\equiv1\pmod{2^{k+1}}$.
- "How many solutions" or "how many $k$-th powers" modulo $p$: $\gcd(k,p-1)$.
- A sum of $x^k$ over all residues, or over primitive roots: a primitive root and a geometric series.

### Where this goes next

Chapter N2.4 counts the units, $\varphi(m)$, and names the number of primitive roots $\varphi(p-1)$; Chapter N2.6 studies the case $k=2$ of {{ref:thm-kth}}, the quadratic residues, through Euler's criterion; Chapter N2.10 uses the order of $10$ for decimal periods.

### Reference cards

- [[wilsons-theorem]] $(p-1)!\equiv-1\pmod p$, by pairing each residue with its inverse.
- [[multiplicative-order]] The order of a power, $\frac d{\gcd(d,k)}$.
- [[primitive-roots]] A residue whose powers run through every unit modulo a prime.
- [[fermats-little-theorem]] The exponent $p-1$, which every order modulo $p$ divides.`
  },
  items: {
    "c-index": {
      kind: "checkpoint",
      q: String.raw`Use the table modulo $13$. What is the index of $7\cdot11$, as a number from $0$ to $11$?`,
      answer: "6",
      solution: String.raw`Add the indices: $11+7=18\equiv6\pmod{12}$. In the table, $6$ is the index of $12$, and indeed $77=5\cdot13+12$.`
    },
    "open-wil": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when $10!=3{,}628{,}800$ is divided by $11$.`,
      answer: "10",
      solution: String.raw`$3{,}628{,}800=329{,}890\cdot11+10$. So $10!\equiv10\equiv-1\pmod{11}$.`
    },
    "c-wil12": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when $12!$ is divided by $13$.`,
      answer: "12",
      solution: String.raw`$13$ is prime, so $12!\equiv-1\equiv12$ by Wilson's theorem.`
    },
    "ex-bmt20": {
      kind: "example", slug: "2020-bmt-discrete-math-3",
      title: "A factorial two below p",
      solution: String.raw`$101$ is prime, so $100!\equiv-1\pmod{101}$. The two factors above $98!$ are $99\equiv-2$ and $100\equiv-1$:
$$\begin{aligned}-1\equiv100!&=98!\cdot99\cdot100\\&\equiv98!\cdot(-2)(-1)=2\cdot98!.\end{aligned}$$
So $98!\equiv-2^{-1}$. The inverse of $2$ is $51$ ($2\cdot51=102$), so $98!\equiv-51\equiv50$.

A factorial just below $p-1$ is Wilson's theorem with a few factors divided off, each read as a small negative number.`
    },
    "ex-mbmt23": {
      kind: "example", slug: "2023-mbmt-upper-number-theory-8",
      title: "Pairing factorials from both ends",
      solution: String.raw`The product $\prod_{k=1}^{40}(k!)^2$ has two copies of each factorial. Match the factorials of one copy with those of the other from opposite ends: $k!$ with $(40-k)!$.

Precisely, $\prod_{k=1}^{40}k!=40!\cdot\prod_{k=1}^{39}k!$, and the second product is also $\prod_{k=1}^{39}(40-k)!$. So
$$\begin{aligned}\prod_{k=1}^{40}(k!)^2&=(40!)^2\prod_{k=1}^{39}k!\,(40-k)!\\&\equiv(-1)^2\prod_{k=1}^{39}(-1)^{k+1}\pmod{41},\end{aligned}$$
using Wilson for $40!$ and the {{ref:cor-factpair}} with $p=41$.

The exponent is $\sum_{k=1}^{39}(k+1)=2+3+\dots+40=819$, which is odd. So the product is $\equiv-1\equiv40$, and $x=40$.`
    },
    "p-mbmt16": {
      kind: "practice", slug: "2016-mbmt-lower-number-theory-1",
      answer: "6", prompt: "Enter the remainder.",
      solution: String.raw`$7$ is prime, so $6!\equiv-1\equiv6$. (Check: $720=102\cdot7+6$.)`
    },
    "p-utah18": {
      kind: "practice", slug: "2018-utah-state-math-contest-senior-17",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$19$ is prime, so $18!\equiv-1\equiv18\pmod{19}$. Choice (e).`
    },
    "p-15fact": {
      kind: "practice",
      problem: String.raw`Find the remainder when $15!$ is divided by $17$.`,
      answer: "1",
      solution: String.raw`$16!\equiv-1\pmod{17}$ and $16\equiv-1$, so $15!\cdot(-1)\equiv-1$ and $15!\equiv1$. (This is the {{ref:cor-factpair}} with $k=15$: $15!\cdot1!\equiv1$.)`
    },
    "p-conv": {
      kind: "practice",
      problem: String.raw`How many integers $n$ with $2\le n\le30$ divide $(n-1)!+1$?`,
      answer: "10",
      solution: String.raw`By both halves of {{ref:thm-wilson}}, $n\mid(n-1)!+1$ exactly when $n$ is prime. The primes up to $30$ are $2,3,5,7,11,13,17,19,23,29$: ten of them.`
    },
    "c-ordpow": {
      kind: "checkpoint",
      q: String.raw`Modulo a prime $p$, the residue $a$ has order $12$. What is the order of $a^8$?`,
      answer: "3",
      solution: String.raw`By {{ref:thm-ordpow}}, $\dfrac{12}{\gcd(12,8)}=\dfrac{12}4=3$ ({{ref:fig:c-ordpow}}). Directly: $\left(a^8\right)^3=a^{24}\equiv1$, while $a^8$ and $a^{16}$ are not $1$ because $12\nmid8,16$.

{{fig:c-ordpow}}`
    },
    "ex-aime19": {
      kind: "example", slug: "2019-aime-i-14",
      title: "The candidates for a prime divisor",
      solution: String.raw`Let $p$ be an odd prime with $p\mid2019^8+1$. By {{ref:cor-primediv}} with $k=3$, $\operatorname{ord}_p(2019)=16$, so $p\equiv1\pmod{16}$. The candidates in increasing order are $17,97,113,\dots$.

__$p=17$__: $2019=118\cdot17+13$, so $2019\equiv13\equiv-4$, and $(-4)^8=4^8=\left(4^4\right)^2=256^2\equiv1^2=1$, since $256=15\cdot17+1$. Then $2019^8+1\equiv2\not\equiv0$.

__$p=97$__: $2019=20\cdot97+79$, so $2019\equiv79\equiv-18$. Square repeatedly: $18^2=324\equiv33$, $33^2=1089\equiv22$, $22^2=484\equiv-1$. So $2019^8\equiv18^8\equiv-1$, and $97\mid2019^8+1$.

The least odd prime factor is $97$. Without the order argument one would test every prime up to $97$; with it, only two.`
    },
    "c-dec": {
      kind: "checkpoint",
      q: String.raw`How many digits are in the repeating block of the decimal for $\dfrac1{41}$?`,
      answer: "5",
      solution: String.raw`The length is $\operatorname{ord}_{41}(10)$, a divisor of $40$. $10^2=100\equiv18$, $10^4\equiv324\equiv-4$, $10^5\equiv-40\equiv1$. So the order is $5$ (it divides $5$ and is not $1$): $\frac1{41}=0.\overline{02439}$.`
    },
    "ex-pumac16": {
      kind: "example", slug: "2016-pumac-division-a-number-theory-6",
      title: "Orders that divide a prime exponent",
      solution: String.raw`Let $q$ be a prime dividing $2016^{239}-1$. Then $q\nmid2016$, and $\operatorname{ord}_q(2016)$ divides the prime $239$, so it is $1$ or $239$.

__Order $1$__ means $q\mid2016-1=2015=5\cdot13\cdot31$. These three primes divide $2016^{239}-1$.

__Order $239$__ means $239\mid q-1$, and with $q$ odd, $q\equiv1\pmod{478}$. The smallest candidate is $479$, which is prime. Does it divide? $2016=4\cdot479+100$, so $2016\equiv100=10^2$, and $100^{239}=10^{478}\equiv1\pmod{479}$ by Fermat. Yes.

So the four smallest prime divisors are $5,13,31,479$, with sum $528$. Writing $2016$ as a square modulo $479$ turned the exponent $239$ into $478=479-1$.`
    },
    "p-pumac10": {
      kind: "practice", slug: "2010-pumac-division-b-algebra-2",
      answer: "19", prompt: "Enter $q$.",
      solution: String.raw`$n^2+n+1$ is odd, so $q\ne2$. If $q=3$, $n=1$ works. For $q>3$, $q\mid n^2+n+1$ gives $n^3-1=(n-1)\left(n^2+n+1\right)\equiv0$ with $n\not\equiv1$ (else $q\mid3$), so $\operatorname{ord}_q(n)=3$ and $3\mid q-1$. That rules out $5,11,17$. The primes $\equiv1\pmod3$ do work: $q=7$ with $n=2$, $q=13$ with $n=3$, $q=19$ with $n=7$ ($57=3\cdot19$). So the primes in order are $3,7,13,19,\dots$ and the fourth is $19$.`
    },
    "p-ordpow": {
      kind: "practice",
      problem: String.raw`Modulo a prime $p$, the residue $a$ has order $30$. What is the order of $a^{12}$?`,
      answer: "5",
      solution: String.raw`$\dfrac{30}{\gcd(30,12)}=\dfrac{30}6=5$, by {{ref:thm-ordpow}}.`
    },
    "p-ordcount": {
      kind: "practice",
      problem: String.raw`Modulo a prime $p$, the residue $a$ has order $30$. How many of $a,a^2,a^3,\dots,a^{30}$ also have order $30$?`,
      answer: "8",
      solution: String.raw`$a^k$ has order $30$ exactly when $\gcd(k,30)=1$. Among $1,\dots,30$ these are the $k$ not divisible by $2$, $3$ or $5$: $1,7,11,13,17,19,23,29$, which is $8$.`
    },
    "ex-pr23": {
      kind: "example",
      title: "The smallest primitive root",
      problem: String.raw`Find the smallest positive primitive root modulo $23$.`,
      solution: String.raw`Here $p-1=22=2\cdot11$, so by {{ref:thm-prtest}} a candidate $g$ needs $g^{11}\not\equiv1$ and $g^2\not\equiv1$. The second only fails for $g\equiv\pm1$.

__$g=2$__: $2^{11}=2{,}048=89\cdot23+1$. So $2^{11}\equiv1$, and $2$ is not a primitive root (its order is $11$).

__$g=3$__: $3^3=27\equiv4$, $3^9\equiv64\equiv-5$, $3^{11}\equiv-5\cdot9=-45\equiv1$. Not a primitive root.

__$g=4=2^2$__: its order divides that of $2$, so not.

__$g=5$__: $5^2=25\equiv2$, so $5^{11}=5\cdot\left(5^2\right)^5\equiv5\cdot2^5=160=7\cdot23-1\equiv-1$. Not $1$, so $5$ is a primitive root.

Two tests per candidate replaced listing up to $21$ powers. Since $5^{11}\equiv-1$, the test also showed something typical: a primitive root's power $g^{(p-1)/2}$ is always $-1$.`
    },
    "c-pr17": {
      kind: "checkpoint",
      q: String.raw`Modulo $17$, $3^8\equiv16$. What does this show?`,
      choices: [String.raw`$3$ is a primitive root modulo $17$`, String.raw`$3$ has order $8$ modulo $17$`, String.raw`$3$ has order $16$, but that is not enough to call it a primitive root`, String.raw`Nothing, since other powers must be tested too`],
      answer: "A",
      solution: String.raw`$16=2^4$ has only the prime factor $2$, so {{ref:thm-prtest}} needs one test, $3^{8}\not\equiv1$. Since $3^8\equiv-1$, the order of $3$ is $16=p-1$: $3$ is a primitive root.`
    },
    "c-mod15": {
      kind: "checkpoint",
      q: String.raw`What is the largest order of a unit modulo $15$?`,
      answer: "4",
      solution: String.raw`Let $a$ be a unit modulo $15$. Then $a^4\equiv1$ modulo $3$ (since $a^2\equiv1$) and modulo $5$, so $a^4\equiv1\pmod{15}$ and every order divides $4$. The order $4$ occurs: $2^2=4\not\equiv1$. There are $8$ units but none of order $8$, so there is no primitive root modulo $15$.`
    },
    "p-count37": {
      kind: "practice",
      problem: String.raw`How many primitive roots are there modulo $37$, among $1,2,\dots,36$?`,
      answer: "12",
      solution: String.raw`By {{ref:thm-primroot}}, if $g$ is one, the primitive roots are $g^k$ with $1\le k\le36$ and $\gcd(k,36)=1$. These $k$ are the numbers up to $36$ not divisible by $2$ or $3$: $36-18-12+6=12$.`
    },
    "p-own-prodroots": {
      kind: "practice",
      title: "The product of all primitive roots",
      answer: "1",
      problem: String.raw`Multiply together all the primitive roots of $101$ among $1,2,\dots,100$. What is the remainder when the product is divided by $101$?`,
      solution: String.raw`Pair each primitive root with its inverse. If $g$ is a primitive root, then so is $g^{-1}$: its powers are the same units in the opposite order.

No primitive root is its own inverse, since $g^2\equiv1$ would make the order at most $2$, and the order is $100$. So the primitive roots fall into pairs with product $1$, and the whole product is $\equiv1$.`
    },
    "p-pr41": {
      kind: "practice",
      problem: String.raw`Find the smallest positive primitive root modulo $41$.`,
      answer: "6",
      solution: String.raw`$40=2^3\cdot5$, so test $g^{20}$ and $g^8$. $2^{10}=1{,}024\equiv-1$, so $2^{20}\equiv1$: not $2$, nor $4=2^2$. $3^4=81\equiv-1$, so $3^8\equiv1$: not $3$. For $5$: $5^4=625\equiv10$, $5^8\equiv100\equiv18$, $5^{16}\equiv324\equiv-4$, $5^{20}\equiv-4\cdot10=-40\equiv1$: not $5$. For $6$: $6^2\equiv-5$, $6^4\equiv25$, $6^8\equiv625\equiv10\not\equiv1$, $6^{16}\equiv100\equiv18$, $6^{20}\equiv18\cdot25=450\equiv-1\not\equiv1$. So $6$ is the smallest primitive root.`
    },
    "ex-x3": {
      kind: "example",
      title: "Solving a cubic congruence with indices",
      problem: String.raw`Solve $x^3\equiv5\pmod{13}$.`,
      solution: String.raw`From the table, $\operatorname{ind}_25=9$. Writing $x=2^t$, the congruence becomes $3t\equiv9\pmod{12}$. Here $\gcd(3,12)=3$ divides $9$, so there are three solutions ({{ref:thm-kth}}): divide by $3$ to get $t\equiv3\pmod4$, that is $t=3,7,11$.

From the table again, $2^3=8$, $2^7\equiv11$, $2^{11}\equiv7$. So $x\equiv7,8,11\pmod{13}$. Check one: $8^3=512=39\cdot13+5$.

If the right side had been $2$ (index $1$), then $3t\equiv1\pmod{12}$ would have no solution: $2$ is not a cube modulo $13$. Of the $12$ units, only the $4$ with index divisible by $3$ are cubes.`
    },
    "ex-smt21": {
      kind: "example", slug: "2021-smt-number-theory-2",
      title: "Counting roots before finding them",
      solution: String.raw`Reduce the coefficients modulo $13$: $30\equiv4$, $143=11\cdot13\equiv0$, $117=9\cdot13\equiv0$, $-56\equiv-56+65=9$. The condition is $4n^3+9\equiv0$, that is $4n^3\equiv-9\equiv4$, and canceling the unit $4$: $n^3\equiv1\pmod{13}$.

By {{ref:thm-kth}} this has $\gcd(3,12)=3$ solutions. One is $n=1$, and $3^3=27\equiv1$ gives another; its square $9$ is the third. So $n\equiv1,3,9\pmod{13}$.

Since $2021=155\cdot13+6$, the next integers are $2021\equiv6$, $2022\equiv7$, $2023\equiv8$, $2024\equiv9$. The answer is $n=2024$.

Knowing there are exactly three cube roots of $1$ meant the search could stop at three.`
    },
    "p-x5": {
      kind: "practice",
      problem: String.raw`Find the residue $x$, $0\le x\le12$, with $x^5\equiv3\pmod{13}$.`,
      answer: "9",
      solution: String.raw`$\gcd(5,12)=1$, so there is exactly one solution. Since $5\cdot5=25\equiv1\pmod{12}$, raising to the $5$th power undoes it: $x\equiv\left(x^5\right)^5\equiv3^5=243\equiv9$. Check: $9^2=81\equiv3$, $9^4\equiv9$, $9^5\equiv81\equiv3$.`
    },
    "p-x6": {
      kind: "practice",
      problem: String.raw`How many integers $x$ with $0\le x\le30$ satisfy $x^6\equiv1\pmod{31}$?`,
      answer: "6",
      solution: String.raw`$31$ is prime and $\gcd(6,30)=6$, so there are $6$ solutions by {{ref:thm-kth}} ($x=0$ is not one).`
    },
    "p-cubes": {
      kind: "practice",
      problem: String.raw`How many different remainders can $x^3$ leave on division by $31$, as $x$ runs over all integers?`,
      answer: "11",
      solution: String.raw`The nonzero cubes number $\dfrac{30}{\gcd(3,30)}=10$, and $0$ is a cube too: $11$ remainders.`
    },
    "p-smt18": {
      kind: "practice", slug: "2018-smt-discrete-9",
      answer: "16", prompt: "Enter the remainder.",
      solution: String.raw`Swap the sums: $S=\sum_k\sum_{n=1}^{1008}n^k$. By {{ref:thm-powersum}} with $p=1009$, the inner sum is $-1$ when $1008\mid k$ and $0$ otherwise. The multiples of $1008$ up to $2018102$ are $1008\cdot1,\dots,1008\cdot2002$ (since $1008\cdot2002=2018016$ and $1008\cdot2003>2018102$). So $S\equiv-2002\equiv-2002+2\cdot1009=16$.`
    },
    "c-prod15": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when the product of all units modulo $15$ is divided by $15$.`,
      answer: "1",
      solution: String.raw`Modulo $15$, $x^2\equiv1$ has $2\cdot2=4$ solutions ($1,4,11,14$), so the product is $1$ by {{ref:thm-unitprod}}. Directly: $1\cdot2\cdot4\cdot7\cdot8\cdot11\cdot13\cdot14$, where $2\cdot8\equiv1$, $7\cdot13\equiv1$, and $4\cdot11\cdot14\equiv4\cdot(-4)(-1)=16\equiv1$.`
    },
    "ex-smt19": {
      kind: "example", slug: "2019-smt-discrete-7",
      title: "Wilson modulo one part, the CRT for the rest",
      solution: String.raw`$S=\frac{100\cdot101}2=5{,}050=2\cdot5^2\cdot101$, and $N=\frac{100!}{4!}=5\cdot6\cdots100$ is an integer. Split the modulus.

__Modulo $2$ and $25$__: $N$ contains the factors $6$ and $5\cdot10$, so $N\equiv0\pmod{50}$.

__Modulo $101$__: Wilson gives $100!\equiv-1$, so $N\equiv-\left(4!\right)^{-1}=-24^{-1}$. Since $24\cdot80=1{,}920=19\cdot101+1$, $24^{-1}\equiv80$ and $N\equiv-80\equiv21$.

__Combine__: $N\equiv0\pmod{50}$ and $N\equiv21\pmod{101}$. Write $N=50t$; then $50t\equiv21\pmod{101}$. Here $50\equiv-51$, and $2\cdot50=100\equiv-1$, so $50^{-1}\equiv-2$ and $t\equiv-42\equiv59$. So $N\equiv50\cdot59=2{,}950\pmod{5{,}050}$.

The factorial was large compared with the small prime powers, which it swallows, and Wilson handled the one large prime.`
    },
    "p-prod98": {
      kind: "practice",
      problem: String.raw`Find the remainder when the product of all integers from $1$ to $97$ that are coprime to $98$ is divided by $98$.`,
      answer: "97",
      solution: String.raw`$98=2\cdot7^2$, so $x^2\equiv1\pmod{98}$ has $1\cdot2=2$ solutions. By {{ref:thm-unitprod}} the product is $\equiv-1\equiv97$.`
    },
    "p-own-which": {
      kind: "practice",
      title: "Which moduli give $-1$?",
      answer: "48",
      problem: String.raw`For how many integers $m$ with $3\le m\le100$ is the product of all the units modulo $m$ congruent to $-1$ modulo $m$?`,
      solution: String.raw`By {{ref:thm-unitprod}} and the remark after it, the values are $m=4$, $m=p^j$ and $m=2p^j$ with an odd prime $p$.

__$p^j\le100$.__ There are $24$ odd primes below $100$. The higher powers are $9,27,81,25,49$. That makes $29$.

__$2p^j\le100$.__ Now $p^j\le50$. There are $14$ odd primes below $50$, and the higher powers are $9,27,25,49$. That makes $18$.

With $m=4$ the total is $29+18+1=48$.`
    },
    "p-prod1000": {
      kind: "practice",
      problem: String.raw`Find the remainder when the product of all odd integers from $1$ to $999$ that are not multiples of $5$ is divided by $1{,}000$.`,
      answer: "1",
      solution: String.raw`These are the units modulo $1{,}000=8\cdot125$. The congruence $x^2\equiv1$ has $4$ solutions modulo $8$ and $2$ modulo $125$, so $8$ modulo $1{,}000$. Since $8>2$, the product is $\equiv1$ by {{ref:thm-unitprod}}.`
    },
    "r-wil97": {
      kind: "practice",
      problem: String.raw`Find the remainder when $97!$ is divided by $101$.`,
      answer: "17",
      solution: String.raw`$-1\equiv100!=97!\cdot98\cdot99\cdot100\equiv97!\cdot(-3)(-2)(-1)=-6\cdot97!$, so $97!\equiv6^{-1}$. Since $6\cdot17=102$, $97!\equiv17$.`
    },
    "r-n25": {
      kind: "practice",
      problem: String.raw`Find the remainder when $24!$ is divided by $25$.`,
      answer: "0",
      solution: String.raw`$25$ is composite: the factors $5$ and $10$ of $24!$ give $25\mid24!$. So the remainder is $0$, not $-1$, as the converse in {{ref:thm-wilson}} predicts.`
    },
    "r-bmt21": {
      kind: "practice", slug: "2021-bmt-discrete-math-9",
      answer: "5", prompt: "Enter the remainder.",
      hints: [String.raw`Over the denominator $p!$, what is the numerator of $\dfrac1{\binom pk}$, and what is it modulo $p$?`],
      solution: String.raw`$\dfrac1{\binom pk}=\dfrac{k!\,(p-k)!}{p!}$, so $a=\sum_{k=1}^{10}k!\,(p-k)!$. Modulo $p$, write $k!\,(p-k)!=k\cdot(k-1)!\,(p-1-(k-1))!\equiv k\cdot(-1)^{k}$, by the {{ref:cor-factpair}} with $k-1$ in place of $k$. So $a\equiv\sum_{k=1}^{10}(-1)^kk=-1+2-3+\dots+10=5$.`
    },
    "r-pumac15": {
      kind: "practice", slug: "2015-pumac-division-a-number-theory-5",
      answer: "27", prompt: "Enter the number of pairs.",
      hints: [String.raw`For $a\ne1$, when is the sum a multiple of $p$? How does $(p-2)!$ compare with $p-1$?`],
      solution: String.raw`Let $E=(p-2)!$. For $a=1$ the sum is $E$, and $E\equiv1\pmod p$ by Wilson ($(p-1)!=E\cdot(p-1)\equiv-E$), so it is not divisible: every prime contributes $a=1$.

For $a\ne1$, the sum is $a\cdot\frac{a^E-1}{a-1}$, divisible by $p$ exactly when $a^E\equiv1$. If $(p-1)\mid E$, this holds by Fermat. For $p\ge7$, $2$ and $\frac{p-1}2\ge3$ are different numbers, both at most $p-2$, so their product $p-1$ divides $(p-2)!$. So for $p\ge7$ only $a=1$ gives a non-multiple.

For $p=3$: $E=1$, the sum is $a$, not divisible for $a=1,2$: $2$ pairs. For $p=5$: $E=6$, and $a^6\equiv a^2\pmod5$ equals $1$ only for $a=4$: so $a=1,2,3$ give $3$ pairs.

There are $22$ primes from $7$ to $97$. Total: $22+2+3=27$.`
    },
    "r-ord97": {
      kind: "practice",
      problem: String.raw`Find the order of $2$ modulo $97$.`,
      answer: "48",
      solution: String.raw`$2^7=128\equiv31$, $2^8\equiv62$, $2^{16}\equiv62^2=3{,}844\equiv61$, $2^{24}\equiv61\cdot62=3{,}782\equiv-1$. So $2^{48}\equiv1$, the order divides $48$, and it does not divide $24$ ($2^{24}\equiv-1$) or $16$ ($2^{16}\equiv61$). Every proper divisor of $48$ divides $24$ or $16$, so the order is $48$.`
    },
    "r-pr29": {
      kind: "practice",
      problem: String.raw`Find the smallest positive primitive root modulo $29$.`,
      answer: "2",
      solution: String.raw`$28=2^2\cdot7$: test $2^{14}$ and $2^4$. $2^4=16\not\equiv1$, and $2^7=128\equiv12$, $2^{14}\equiv144\equiv-1\not\equiv1$. So $2$ is a primitive root.`
    },
    "r-x10": {
      kind: "practice",
      problem: String.raw`How many residues $x$ modulo $101$ satisfy $x^{10}\equiv1$?`,
      answer: "10",
      solution: String.raw`$\gcd(10,100)=10$ solutions, by {{ref:thm-kth}}.`
    },
    "r-ps": {
      kind: "practice",
      problem: String.raw`Find the remainder when $1^{150}+2^{150}+\dots+100^{150}$ is divided by $101$.`,
      answer: "0",
      solution: String.raw`$101$ is prime and $100\nmid150$, so the sum is $\equiv0$ by {{ref:thm-powersum}}. (With a primitive root $g$, $g^{150}\not\equiv1$ and the sum is a geometric series that vanishes.)`
    },
    "r-prodpr": {
      kind: "practice",
      problem: String.raw`Find the remainder when the product of all the primitive roots modulo $13$ (among $1,\dots,12$) is divided by $13$.`,
      answer: "1",
      solution: String.raw`The primitive roots are $2^k$ with $\gcd(k,12)=1$: $k=1,5,7,11$. Their product is $2^{1+5+7+11}=2^{24}\equiv1$. (In general $g^k$ and $g^{p-1-k}$ are inverse primitive roots, so for $p>3$ they pair off.) The roots are $2,6,11,7$, and $2\cdot7=14\equiv1$, $6\cdot11=66\equiv1$.`
    },
    "r-prod45": {
      kind: "practice",
      problem: String.raw`Find the remainder when the product of all units modulo $45$ is divided by $45$.`,
      answer: "1",
      solution: String.raw`$45=9\cdot5$; $x^2\equiv1$ has $2$ solutions modulo $9$ and $2$ modulo $5$, so $4$ modulo $45$. The product is $1$ by {{ref:thm-unitprod}}.`
    },
    "ch-hmmt20f7": {
      kind: "practice", slug: "2020-hmmt-february-algebra-and-number-theory-7",
      answer: "90", prompt: "Enter the sum.",
      hints: [String.raw`Can a prime at most $n$ divide $2n-3$? If $2n-3$ is a prime $p$, how is $n!$ related to $\left(\frac{p-1}2\right)!$?`],
      solution: String.raw`__Small cases.__ $n=1$ gives $2n-3=-1$ and $n=2$ gives $1$, both of which divide everything.

__The divisor is a prime above $n$.__ For $n\ge3$, let $q=2n-3\ge3$. Any prime factor $r\le n$ of $q$ divides $n!$, hence divides $15\,n!^2$ and not $15\,n!^2+1$. A composite $q$ has a prime factor $\le\sqrt q<n$. So $q=p$ is a prime with $p>n$, $n=\frac{p+3}2$.

__Compute modulo $p$.__ Let $h=\frac{p-1}2=n-2$. Then $n!=h!\cdot\frac{p+1}2\cdot\frac{p+3}2\equiv h!\cdot\frac12\cdot\frac32=\frac34h!$, and $(h!)^2\equiv(-1)^{h+1}$ by the {{ref:cor-factpair}}. So
$$\begin{aligned}15\,n!^2+1&\equiv\frac{135}{16}(-1)^{h+1}+1\\&=\frac{135(-1)^{h+1}+16}{16}.\end{aligned}$$
If $h$ is odd, $p\mid151$, so $p=151$, which is $\equiv3\pmod4$ (so $h=75$ is odd): $n=77$. If $h$ is even, $p\mid119=7\cdot17$; $p=17$ has $h=8$, even: $n=10$; $p=7$ has $h=3$, odd, so it fails.

The values are $n=1,2,10,77$, with sum $90$.`
    },
    "ch-smt21nt7": {
      kind: "practice", slug: "2021-smt-number-theory-7",
      answer: "3", prompt: "Enter the remainder.",
      hints: [String.raw`How far is each $\frac{k}{k+1}$ from $1$? After multiplying through by $30!$, which terms are not multiples of $17$?`],
      solution: String.raw`$\sum_{k=1}^{29}\frac k{k+1}=29-\sum_{j=2}^{30}\frac1j$, so the left side is $30-\sum_{j=2}^{30}\frac1j=31-\sum_{j=1}^{30}\frac1j$, and $a=31\cdot30!-\sum_{j=1}^{30}\frac{30!}j$.

Modulo $17$: $30!\equiv0$, and $\frac{30!}j$ still contains the factor $17$ unless $j=17$. So $a\equiv-\frac{30!}{17}$. Now $\frac{30!}{17}=16!\cdot(18\cdot19\cdots30)$ and $18,\dots,30\equiv1,\dots,13$, so $\frac{30!}{17}\equiv16!\cdot13!\equiv-13!$ by Wilson. Hence $a\equiv13!$.

Finally $16!=13!\cdot14\cdot15\cdot16\equiv13!\cdot(-3)(-2)(-1)=-6\cdot13!$, so $-1\equiv-6\cdot13!$ and $13!\equiv6^{-1}\equiv3$ (as $6\cdot3=18\equiv1$). The remainder is $3$.`
    },
    "ch-hmmt24f6": {
      kind: "practice", slug: "2024-hmmt-february-algebra-and-number-theory-6",
      answer: "222", prompt: "Enter the sum.",
      hints: [String.raw`With $q=2n+3$, the condition is about $\operatorname{ord}_q(2)$. Which numbers fail to divide $n!$, and when can the order be one of them?`],
      solution: String.raw`Let $q=2n+3$, odd, $103\le q\le203$. We need $\operatorname{ord}_q(2)\nmid n!$.

__$q$ composite.__ The order of $2$ modulo $q$ is the lcm of its orders modulo the prime powers $r^e$ of $q$, and each divides $\varphi\!\left(r^e\right)=r^{e-1}(r-1)$. If $q$ has two prime factors, each $r^e\le\frac q3<n$, so each order is at most $n$ and divides $n!$, and so does their lcm. If $q=r^e$ with $e\ge2$, then $r^{e-1}$ and $r-1$ are coprime and both less than $n$, so their product divides $n!$. Either way $q\mid2^{n!}-1$.

__$q$ prime.__ The order divides $q-1=2(n+1)$. If $n+1$ is composite, $n+1=uv$ with $2\le u\le v\le\frac{n+1}2$, and $2(n+1)\mid n!$ ($2(n+1)=2u\cdot v$, where $2u$ and $v$ are different numbers up to $n$ unless $v=2u$, and then $2(n+1)=2\cdot u\cdot2u$ with $u>2$). If $n+1=r$ is prime, the order is $1,2,r$ or $2r$; it is not $1$ or $2$ since $q>3$, so $r\mid\operatorname{ord}_q(2)$, and $r=n+1\nmid n!$.

So the $n$ that work are those with $n+1$ and $2n+3$ both prime. For $51\le n+1\le101$: $n+1=53,83,89$ give $107,167,179$, all prime; the other primes $59,61,67,71,73,79,97,101$ give $119=7\cdot17$, $123$, $135$, $143$, $147$, $159$, $195$, $203=7\cdot29$. The sum is $52+82+88=222$.`
    },
    "ch-smt21nt10": {
      kind: "practice", slug: "2021-smt-number-theory-10",
      answer: "161", prompt: "Enter $n$.",
      hints: [String.raw`If an odd prime $q$ divides $n^{44}+1$, what can $\operatorname{ord}_q(n)$ be?`],
      solution: String.raw`__Which primes.__ If an odd prime $q\mid n^{44}+1$, then $n^{88}\equiv1$ and $n^{44}\equiv-1$, so $\operatorname{ord}_q(n)$ divides $88$ but not $44$: $8\mid\operatorname{ord}_q(n)$, hence $8\mid q-1$. The primes below $44$ with $8\mid q-1$ are $17$ and $41$, so the only primes below $44$ that can divide $n^{44}+1$ are $2$, $17$ and $41$. Three of them must, so $n$ is odd and $17$ and $41$ both divide $n^{44}+1$. Since $\gcd(88,16)=\gcd(88,40)=8$, the order is exactly $8$ in both cases: $n^4\equiv-1$ modulo $17$ and modulo $41$.

__The residues.__ Modulo $17$, $2^4=16\equiv-1$, and the solutions of $n^4\equiv-1$ are $2$ times the four fourth roots of $1$ ($\pm1,\pm4$): $n\equiv2,8,9,15$. Modulo $41$, $3^4=81\equiv-1$ and the fourth roots of $1$ are $\pm1,\pm9$: $n\equiv3,14,27,38$.

__The search.__ The odd $n<161$ in the classes $3,14,27,38\pmod{41}$ are $3,27,55,79,85,109,137$, with remainders $3,10,4,11,0,7,1$ modulo $17$, none of them $2,8,9,15$. And $161=3\cdot41+38\equiv38\pmod{41}$, $161=9\cdot17+8\equiv8\pmod{17}$, odd. So $n=161$.`
    },
    "ch-pumac15a7": {
      kind: "practice", slug: "2015-pumac-division-a-number-theory-7",
      answer: "1847", prompt: "Enter the number.",
      hints: [String.raw`For a primitive root $g$, which powers $g^j$ are primitive roots? How could the condition on $j$ be removed from the sum?`],
      solution: String.raw`Let $g$ be a primitive root modulo $73$. The primitive roots are $g^j$ with $1\le j\le72$, $\gcd(j,72)=1$, so with $\zeta=g^k$,
$$\begin{gathered}f(k)\equiv\sum_{\gcd(j,72)=1}\zeta^j\\=T(1)-T(2)-T(3)+T(6),\\T(m)=\sum_{1\le j\le72,\ m\mid j}\zeta^j,\end{gathered}$$
by inclusion and exclusion over the prime factors $2,3$ of $72$.

Each $T(m)$ is a geometric series in $\zeta^m$ with $\frac{72}m$ terms and $\left(\zeta^m\right)^{72/m}=\zeta^{72}\equiv1$, so $T(m)\equiv\frac{72}m$ if $\zeta^m\equiv1$ and $T(m)\equiv0$ otherwise. Let $d=\operatorname{ord}(\zeta)=\frac{72}{\gcd(72,k)}$. Then:
- $d=1$: $f\equiv72-36-24+12=24$; $d=2$: $f\equiv-36+12=-24$; $d=3$: $f\equiv-24+12=-12$; $d=6$: $f\equiv12$;
- $d\nmid6$: every $T(m)$ is $0$, and $f\equiv0$.

None of $\pm24,\pm12$ is $\equiv0\pmod{73}$. So $73\mid f(k)$ exactly when $d\nmid6$, that is when $\gcd(72,k)$ is not a multiple of $12$, that is when $12\nmid k$. Among $1\le k\le2014$, $167$ are multiples of $12$, so the answer is $2014-167=1847$.`
    },
    "ch-chmmc22": {
      kind: "practice", slug: "2022-chmmc-individual-12",
      answer: "1649", prompt: "Enter the remainder.",
      hints: [String.raw`$2022=2\cdot3\cdot337$. Modulo $337$, how often does each residue occur among $1,\dots,2021$, and what is $\sum x^k$ over the nonzero residues?`],
      solution: String.raw`Split $2022=2\cdot3\cdot337$.

__Modulo $337$__ (prime): among $1,\dots,2021$, each nonzero residue occurs $6$ times ($2021=6\cdot337-1$), and the residue $0$ contributes nothing for $k\ge1$. So the sum is $\equiv6\sum_{k=1}^{2021}\sum_{x=1}^{336}x^k$. By {{ref:thm-powersum}} the inner sum is $-1$ for $336\mid k$ and $0$ otherwise; there are $6$ such $k$ ($336\cdot6=2016$). Total $\equiv-36\equiv301$.

__Modulo $3$__: the residues $1$ and $2$ each occur $674$ times, and $1^k+2^k\equiv1+(-1)^k$, which is $2$ for even $k$ ($1010$ of them) and $0$ for odd $k$. Total $\equiv674\cdot1010\cdot2\equiv2\cdot2\cdot2\equiv2$.

__Modulo $2$__: the $1011$ odd $a$ give $a^k\equiv1$ for each of $2021$ values of $k$: total $\equiv1$.

So the remainder is $\equiv5\pmod6$ and $\equiv301\pmod{337}$. Among $301,638,975,1312,1649,\dots$ the first that is $\equiv5\pmod 6$ is $1649$.`
    }
  },
  review: { title: "Review Problems", items: ["r-wil97", "r-n25", "r-bmt21", "r-pumac15", "r-ord97", "r-pr29", "r-x10", "r-ps", "r-prodpr", "r-prod45"] },
  challenge: { title: "Challenge Problems", items: ["ch-chmmc22", "ch-pumac15a7", "ch-smt21nt7", "ch-hmmt24f6", "ch-smt21nt10", "ch-hmmt20f7"] },
  marks: { hard: ["ch-smt21nt7", "ch-hmmt24f6"], veryHard: ["ch-smt21nt10", "ch-hmmt20f7"] }
};
