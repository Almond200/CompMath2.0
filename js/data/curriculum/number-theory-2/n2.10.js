// New curriculum, Number Theory II, Chapter N2.10: Periodic Decimals, Bases and Residue Structure
// (number-theory-2/N2.10). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.10.md
// (batch plan: curriculum/batches/B23-number-theory-ii-digits-and-synthesis.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_10.py (long division with exact integers and direct search); the figures by figures/n2_10.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.10"] = {
  title: "Periodic Decimals, Bases and Residue Structure",
  opening: {
    body: String.raw`{{item:open-period}}

The decimal of $\frac1{27}$ repeats after three digits, the decimal of $\frac1{13}$ after six, and the decimal of $\frac1{28}$ runs for two digits before it settles into a cycle of six. These lengths are not accidents. Long division multiplies the remainder by $10$ at every step, so the remainders are the powers of $10$ modulo the denominator, and the length of the repeating block is an order. This chapter reads the digits of a number, in any base, through residues: which divisibility tests a base allows, how carries constrain digits, why rotating a repeating block multiplies the fraction, and how the denominator decides the expansion in every base.

### What you need

- Place value, digit sums and turning a repeating decimal into a fraction (N1.5); arithmetic in other bases (N1.5.1, N1.6.3).
- Orders and the order divisibility theorem (N2.2.3); primitive roots (N2.3).
- The Chinese remainder theorem (N2.1) and the carry count (N2.5.3).`
  },
  sections: {
    "N2.10.1": {
      body: String.raw`Divide $1$ by $7$. Each step multiplies the remainder by $10$, writes down the quotient digit and keeps the new remainder:
$$\begin{aligned}10&=1\cdot7+3,&30&=4\cdot7+2,\\20&=2\cdot7+6,&60&=8\cdot7+4,\\40&=5\cdot7+5,&50&=7\cdot7+1.\end{aligned}$$
The remainder $1$ has come back, so the digits $142857$ repeat. In general, dividing $a$ by $q$, with $0<a<q$, produces remainders $r_0=a$ and $r_{k+1}=10r_k\bmod q$, and the digit $d_{k+1}=\left\lfloor\frac{10r_k}q\right\rfloor$. Two facts drive this whole section.

1. $r_k\equiv a\cdot10^k\pmod q$, by induction on $k$.
2. The digits after position $k$ are the digits of $\frac{r_k}q$, because $\frac{r_k}q$ is the fractional part of $10^k\cdot\frac aq$.

So the digits repeat once a remainder repeats. Conversely, if the digits after positions $j$ and $k$ agree, then $\frac{r_j}q=\frac{r_k}q$. The repeating pattern of the digits is exactly the cycle of the remainders.

{{item:c-long13}}

:::theorem thm-period | The period is an order | ; decimal period
Let $q>1$ be coprime to $10$, and let $0<a<q$ with $\gcd(a,q)=1$. The decimal of $\frac aq$ repeats from the first digit after the point, and its repeating block has $d=\operatorname{ord}_q(10)$ digits. If $B$ is the block, read as a whole number, then
$$\frac aq=\frac B{10^d-1}.$$
:::

__Proof.__ Since $a$ and $10$ are units modulo $q$, $r_j=r_k$ for $j<k$ exactly when $a\cdot10^j\left(10^{k-j}-1\right)\equiv0$, that is, when $10^{k-j}\equiv1\pmod q$. This happens exactly when $d\mid k-j$ (N2.2.3). So $r_0,r_1,\dots,r_{d-1}$ are distinct and $r_d=r_0$: the remainders, and with them the digits, repeat from the start with period $d$ and no shorter one. If $x=0.\overline{B}$, then $10^dx=B+x$, so $x=\frac B{10^d-1}$. $\square$

Read backward, the formula says $q\mid10^d-1$. The reduced fractions whose decimals repeat every $d$ digits are those whose denominators divide $10^d-1$. For a denominator with two coprime factors, the periods combine.

:::theorem thm-perprod | Periods of coprime factors | ; period of a product
If $m$ and $n$ are coprime, and both are coprime to $10$, then $\operatorname{ord}_{mn}(10)=\operatorname{lcm}\big(\operatorname{ord}_m(10),\operatorname{ord}_n(10)\big)$.
:::

__Proof.__ Since $m$ and $n$ are coprime, $mn\mid10^k-1$ exactly when $m\mid10^k-1$ and $n\mid10^k-1$. That holds exactly when both orders divide $k$ (N2.2.3). The least such $k$ is their lcm. $\square$

For example $\frac1{21}$ has period $\operatorname{lcm}(1,6)=6$, and indeed $\frac1{21}=0.\overline{047619}$.

__Factors of $2$ and $5$.__ The order of $10$ modulo $28$ does not exist, because $10$ is not a unit modulo $28$. Such a denominator delays the repetition.

:::theorem thm-preperiod | The delay before the repeat | ; preperiod of a decimal
Let $\frac aq$ be in lowest terms with $0<a<q$, and write $q=2^\alpha5^\beta q'$ with $q'$ coprime to $10$. The decimal of $\frac aq$ has exactly $t=\max(\alpha,\beta)$ digits before its repeating block, and the block has $\operatorname{ord}_{q'}(10)$ digits. If $q'=1$, the decimal ends after exactly $t$ digits.
:::

__Proof.__ $10^t\cdot\frac aq=\frac{N}{q'}$ with $N=a\,2^{t-\alpha}5^{t-\beta}$, and $N$ is coprime to $q'$. The digits after position $t$ are the digits of the fractional part of $\frac N{q'}$, which repeat from the start with period $\operatorname{ord}_{q'}(10)$ by {{ref:thm-period}}, or are all $0$ if $q'=1$. The delay is no shorter. If the digits after position $s$ repeated with some period $e$, then $10^s\left(10^e-1\right)\cdot\frac aq$ would be an integer, so $q\mid10^s\left(10^e-1\right)$. Since $10^e-1$ is coprime to $10$, this forces $2^\alpha5^\beta\mid10^s$, so $s\ge t$. For a decimal that ends after $s$ digits, $10^s\cdot\frac aq$ is an integer, and the same argument gives $s\ge t$. $\square$

{{ref:fig:rho}} draws the remainders of $\frac1{28}$: since $28=2^2\cdot7$, two steps lead into a cycle of $\operatorname{ord}_7(10)=6$, and $\frac1{28}=0.03\overline{571428}$.

{{fig:rho}}

__Using it.__ Remove the factors $2$ and $5$ first. The delay is the larger of their exponents, and the period is the order of $10$ modulo what is left, which {{ref:thm-perprod}} splits over coprime factors. Signals are the words "repeating decimal", "period" and "how many digits after the point".

{{item:c-pre}}

{{item:c-term}}

{{item:ex-amc13}}

{{item:ex-amc16}}

{{item:ex-amc15}}

### Practice

{{item:p-amc20}}

{{item:p-lehigh99}}

{{item:p-amc02}}

{{item:p-2023}}`
    },
    "N2.10.2": {
      body: String.raw`A base-$b$ numeral $d_kd_{k-1}\cdots d_1d_0$ stands for $n=d_kb^k+\cdots+d_1b+d_0$. Every digit test for divisibility by $m$ comes from replacing the powers $b^i$ by simpler numbers congruent to them modulo $m$.

- If $b\equiv1\pmod m$, then every $b^i\equiv1$, so $n\equiv d_k+\cdots+d_1+d_0$, the digit sum $s_b(n)$.
- If $b\equiv-1\pmod m$, then $b^i\equiv(-1)^i$, so $n\equiv d_0-d_1+d_2-\cdots$, the alternating sum from the right.
- If $b^j\equiv\pm1\pmod m$, cut the digits into blocks of $j$ from the right. Each block is a digit in base $b^j$, so the two rules above apply to the blocks.

In base $10$ these give the tests for $3$ and $9$ (digit sum) and for $11$ (alternating sum). Since $1000\equiv-1\pmod{1001}$ and $1001=7\cdot11\cdot13$, the alternating sum of three-digit blocks tests $7$, $11$ and $13$ at once.

:::theorem thm-basetest | Which tests a base allows | ; divisibility tests in base b
Let $b\ge2$ and $m\ge2$.
1. $n\equiv s_b(n)\pmod m$ for every $n$ exactly when $m\mid b-1$.
2. $n\equiv d_0-d_1+d_2-\cdots\pmod m$ for every $n$ exactly when $m\mid b+1$.
3. If $b^j\equiv1\pmod m$, then $n$ is congruent to the sum of its $j$-digit blocks. If $b^j\equiv-1$, it is congruent to their alternating sum, with $+$ on the last block.
:::

__Proof.__ The "if" parts are the substitutions above. For "only if", test $n=b$, written $10_b$. Its digit sum is $1$ and its alternating sum is $-1$, so the two congruences force $b\equiv1$ and $b\equiv-1\pmod m$. $\square$

__Where a test fails.__ In base $8$ the digit sum does not test $3$, since $3\nmid7$: $12_8=10$ has digit sum $3$. Contest rules often claim less than a congruence, only that $m\mid n$ exactly when $m$ divides some sum. To show such a rule fails, find one number it misjudges; a number with few nonzero digits, such as $b^j+1$, usually works, as in the third Example.

{{item:c-base}}

{{item:ex-amc21f}}

{{item:ex-smt12}}

{{item:ex-pumac18}}

### Practice

{{item:p-gimy22}}

{{item:p-amc24}}

{{item:p-aime25}}

{{item:p-mbmt16}}`
    },
    "N2.10.3": {
      body: String.raw`Section N2.5.3 counted the carries when two numbers are added in a prime base. The argument never used that the base is prime. In base $b$, each carry replaces a column total $c\ge b$ by $c-b$ and adds $1$ to the next column, which lowers the digit sum by $b-1$. So for all $x,y\ge0$,
$$\begin{gathered}s_b(x)+s_b(y)-s_b(x+y)\\=(b-1)\cdot(\text{number of carries}).\end{gathered}$$
{{ref:fig:carry}} shows a base-ten case.

{{fig:carry}}

Two consequences are used constantly. A digit sum never grows when numbers are added: $s_b(x+y)\le s_b(x)+s_b(y)$. And the loss is a multiple of $b-1$, which is the digit-sum congruence of {{ref:thm-basetest}} again.

__Place-value equations.__ When the same digits appear in two bases, write each numeral as a polynomial in its base and set the two equal. The digits are bounded, each less than its base, so the equation has few solutions. Reduce modulo a convenient number to tie the digits together, then use the bounds. This is quick when the coefficients are small. When they are large, compare the sizes of the place values first: a high place in one base can be worth far more than everything the other digits can make up, as in the last practice problem.

{{item:c-carry}}

{{item:ex-aime22}}

{{item:ex-mmaths19}}

{{item:ex-umd23}}

### Practice

{{item:p-umd19}}

{{item:p-amc17}}

{{item:p-ahsme68}}

{{item:p-aime20}}

{{item:p-aime18}}

{{item:p-aime01}}`
    },
    "N2.10.4": {
      body: String.raw`The formula $\frac aq=\frac B{10^d-1}$ of {{ref:thm-period}} turns any repeating block into a fraction, in any base.

:::theorem thm-block | Repeating blocks as fractions | the repeating block formula
In base $b$, let $B$ be a block of $k$ digits and $A$ a block of $j$ digits, each read as a base-$b$ whole number. Then
$$0.\overline{B}_b=\frac{B}{b^k-1},\qquad 0.A\overline{B}_b=\frac{A\left(b^k-1\right)+B}{b^j\left(b^k-1\right)}.$$
:::

__Proof.__ If $x=0.\overline B_b$, then $b^kx=B+x$. If $y=0.A\overline B_b$, then $b^jy=A+0.\overline B_b=A+\frac B{b^k-1}$. $\square$

For example $0.4\overline{81}=\frac{4\cdot99+81}{10\cdot99}=\frac{477}{990}=\frac{53}{110}$.

{{item:c-block}}

{{item:ex-aime89}}

{{item:ex-aime14}}

__Rotating the block.__ Multiplying $\frac17=0.\overline{142857}$ by $10$ moves the point one place: $\frac{10}7=1.\overline{428571}$, whose fractional part $\frac37$ has the block $142857$ rotated by one digit.

:::theorem thm-rotate | Rotation is multiplication | ; rotation of a repeating block
Let $q>1$ be coprime to $b$, let $d=\operatorname{ord}_q(b)$ and $0<a<q$, and let $B$ be the $d$-digit block of $\frac aq$ in base $b$, leading zeros kept. Moving the first digit of $B$ to the end gives the block of $\frac{a'}q$, where $a'=ba\bmod q$. As numbers, the new block is $bB\bmod\left(b^d-1\right)$.
:::

__Proof.__ $b\cdot\frac aq=d_1+0.d_2d_3\cdots$, so the digits of the fractional part $\frac{a'}q$ are those of $\frac aq$ shifted by one place. They repeat with period $d$, so the block of $\frac{a'}q$ is $d_2\cdots d_dd_1$. As numbers, $bB=d_1b^d+B'-d_1=d_1\left(b^d-1\right)+B'$, where $B'$ is the rotated block, and $0\le B'<b^d-1$ since $\frac{a'}q<1$. $\square$

So the rotations of the block of $\frac aq$ are the blocks of $\frac{ab^i\bmod q}q$. When $b$ is a primitive root modulo a prime $q$ (N2.3), the residues $ab^i$ run through every unit, and all the fractions $\frac1q,\dots,\frac{q-1}q$ share one block up to rotation. With $q=7$ and $b=10$: $k\cdot142857=k\cdot\frac{999999}7$ is the block of $\frac k7$, so the multiples $142857,285714,428571,571428,714285,857142$ are rotations of each other. {{ref:fig:seven}} shows the cycle that produces them. When the order is smaller than $q-1$ the blocks fall into several cycles: modulo $13$, where $\operatorname{ord}_{13}(10)=6$, the blocks are the rotations of $076923$ and of $153846$.

{{fig:seven}}

The signal is a number that changes in a simple way when a digit moves from one end to the other.

{{item:ex-lehigh08}}

### Practice

{{item:p-amc21s}}

{{item:p-amc22}}

{{item:p-triple}}

{{item:p-aime06}}`
    },
    "N2.10.5": {
      body: String.raw`Nothing in the theory of repeating decimals depends on the base being $10$. In base $b$ the primes that divide $b$ play the part of $2$ and $5$: they decide how many digits come before the repeating block, and the rest of the denominator decides how long the block is.

:::theorem thm-baseperiod | Expansions in base b | ; period and preperiod in base b
Let $b\ge2$, let $\frac aq$ be in lowest terms with $0<a<q$, and write $q=q_1q'$, where $q_1$ collects the prime powers of $q$ for the primes that divide $b$, and $\gcd(q',b)=1$. Then the base-$b$ expansion of $\frac aq$ has
$$t=\max_{p\mid q_1}\left\lceil\frac{v_p(q)}{v_p(b)}\right\rceil$$
digits before its repeating block ($t=0$ if $q_1=1$), and the block has $\operatorname{ord}_{q'}(b)$ digits. If $q'=1$, the expansion ends after exactly $t$ digits.
:::

__Proof.__ $q_1\mid b^s$ exactly when $s\,v_p(b)\ge v_p(q)$ for every prime $p\mid q_1$, that is, when $s\ge t$. The proofs for decimals in Section N2.10.1 then go through with $b$ in place of $10$: they used only that the base is a unit modulo $q'$, and that $b^e-1$ is coprime to every prime dividing the base. $\square$

{{item:ex-mixed}}

{{item:c-base6}}

__Recovering the denominator.__ The theorem also runs backward. A purely periodic expansion with a block of $d$ digits equals $\frac B{b^d-1}$, so its reduced denominator $q$ divides $b^d-1$. The block has exactly $d$ digits when, in addition, $q\nmid b^e-1$ for every proper divisor $e$ of $d$. It is enough to check $e=\frac dp$ for the primes $p\mid d$ (N2.2.3). So "which denominators give period $d$" is a count of divisors of $b^d-1$, with the divisors of the smaller $b^e-1$ removed.

{{item:ex-amc19}}

{{item:ex-two}}

{{item:ex-six}}

### Practice

{{item:p-pre12}}

{{item:p-smt24}}

{{item:p-ahsme66}}

{{item:p-aime17}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- The remainders of long division are $a\cdot10^k\bmod q$. For $q$ coprime to $10$ the decimal of $\frac aq$ repeats from the start with period $\operatorname{ord}_q(10)$ ({{ref:thm-period}}); periods of coprime factors combine by lcm ({{ref:thm-perprod}}); factors $2^\alpha5^\beta$ delay the repeat by $\max(\alpha,\beta)$ digits ({{ref:thm-preperiod}}).
- In base $b$, the digit sum tests exactly the divisors of $b-1$, the alternating sum exactly the divisors of $b+1$, and blocks of $j$ digits the divisors of $b^j\mp1$ ({{ref:thm-basetest}}).
- Each carry in base $b$ lowers the digit sum by $b-1$. Numerals in two bases give equations that congruences and digit bounds solve.
- A repeating block $B$ of $k$ digits is $\frac B{b^k-1}$ ({{ref:thm-block}}), and rotating the block multiplies the fraction by $b$ modulo $q$ ({{ref:thm-rotate}}).
- In base $b$ the delay comes from the primes of $b$ and the period is $\operatorname{ord}_{q'}(b)$ ({{ref:thm-baseperiod}}); the denominators with period exactly $d$ are the divisors of $b^d-1$ that divide no smaller $b^e-1$.

### Signals to look for

- "Repeating decimal", "period" or "digits after the point": remove the $2$s and $5$s, then take the order of $10$.
- $0.\overline{ab\cdots}$ in an equation: write it as the block over $10^k-1$.
- A rule "divisible by $m$ exactly when ..." in an unknown base: look for $b^j\equiv\pm1\pmod m$.
- The same digits in two bases, or digits reversed: a polynomial equation, a congruence, and the digit bounds.
- The digit sum of $n+1$ or of a sum: count carries, and use $s(n)\equiv n\pmod9$.
- A digit moved from one end to the other: multiplication by $10$ modulo the denominator, an order.
- "Base $k$" and a repeating expansion: the block over $k^d-1$.

### Where this goes next

Chapter N2.11 brings the whole volume together: counting, construction, valuations and congruences in problems that need several chapters at once. Number Theory III returns to orders and towers of powers (N3.2), to the growth of orders modulo prime powers (N3.3.3) and to harder digit, base and carry problems (N3.8).

### Reference cards

- [[repeating-decimals]] A repeating block of $k$ digits as a fraction over $10^k-1$.
- [[terminating-decimals]] Which fractions have decimals that end, and after how many digits.
- [[base-conversion]] Writing a number in base $b$.
- [[divisibility-rules]] Digit tests for the divisors of $b-1$, $b+1$ and $b^j\mp1$.
- [[digit-sum-carries]] Each carry in base $b$ lowers the digit sum by $b-1$.
- [[multiplicative-order]] The period of $\frac aq$ as the order of $10$ modulo $q$, for $q$ coprime to $10$.
- [[base10-curiosities]] Cyclic numbers such as $142857$.`
  },
  items: {
    "open-period": {
      kind: "checkpoint",
      q: String.raw`How many digits are in the repeating block of the decimal of $\frac1{27}$?`,
      answer: "3", prompt: "Enter the number.",
      solution: String.raw`Long division: the remainders are $1$, $10$, $19$ (since $100=3\cdot27+19$), and then $190=7\cdot27+1$ brings back $1$. So $\frac1{27}=0.\overline{037}$, with $3$ digits in the block. Equivalently, $27\cdot37=999$, so $\frac1{27}=\frac{37}{999}$.`
    },
    "c-long13": {
      kind: "checkpoint",
      q: String.raw`Divide $1$ by $13$. How many digits are in the repeating block of its decimal?`,
      answer: "6", prompt: "Enter the number.",
      solution: String.raw`The remainders are $1,10,9,12,3,4$, and then $40=3\cdot13+1$ brings back $1$. The digits are $0,7,6,9,2,3$, so $\frac1{13}=0.\overline{076923}$, with $6$ digits in the block. The remainders are the powers $10^k\bmod13$, and $10^6\equiv1$ is the first power of $10$ that returns to $1$.`
    },
    "c-pre": {
      kind: "checkpoint",
      q: String.raw`How many digits come before the repeating block in the decimal of $\frac1{96}$?`,
      answer: "5", prompt: "Enter the number.",
      solution: String.raw`$96=2^5\cdot3$, so by {{ref:thm-preperiod}} the delay is $\max(5,0)=5$ and the block has $\operatorname{ord}_3(10)=1$ digit: $\frac1{96}=0.01041\overline6$.`
    },
    "c-term": {
      kind: "checkpoint",
      q: String.raw`Exactly one of these fractions has a terminating decimal. Which?`,
      choices: [String.raw`$\frac7{30}$`, String.raw`$\frac{21}{150}$`, String.raw`$\frac1{24}$`, String.raw`$\frac5{12}$`],
      answer: "B",
      solution: String.raw`{{ref:thm-preperiod}} is about a fraction in lowest terms: its decimal terminates exactly when the denominator has no prime but $2$ and $5$, so that the repeating block is the single digit $0$. In lowest terms the four are $\frac7{30}$, $\frac7{50}$, $\frac1{24}$ and $\frac5{12}$. Only $50=2\cdot5^2$ has no other prime, and $\frac{21}{150}=\frac7{50}=0.14$. The tempting mistake is to judge $\frac{21}{150}$ by its denominator before reducing: $150=2\cdot3\cdot5^2$ has a factor $3$, but that $3$ cancels with the numerator.`
    },
    "ex-amc13": {
      kind: "example", slug: "2013-amc-12a-10",
      title: "A two-digit block",
      solution: String.raw`If $x=0.\overline{ab}$, then $100x=\overline{ab}+x$, so $\frac1n=\frac{10a+b}{99}$ and $n(10a+b)=99$. So $n$ divides $99$ and the block is $\frac{99}n$:

| $n$ | $1$ | $3$ | $9$ | $11$ | $33$ | $99$ |
| block | $99$ | $33$ | $11$ | $09$ | $03$ | $01$ |

The two digits differ only for $n=11$, $33$ and $99$, and $11+33+99=143$, choice (D). (For $n=1$ the decimal $0.\overline{99}$ equals $1$; its digits are equal anyway.)`
    },
    "ex-amc16": {
      kind: "example", slug: "2016-amc-12b-22",
      title: "Two periods, two orders",
      solution: String.raw`__The second condition first.__ By {{ref:thm-period}}, $\frac1{n+6}$ repeating from the start with period $4$ means $n+6$ is coprime to $10$ and $\operatorname{ord}_{n+6}(10)=4$. So $n+6$ divides $10^4-1=9999=3^2\cdot11\cdot101$ but not $10^2-1=99$ (which also covers $10^1-1=9$). A divisor of $9999$ that does not divide $99=3^2\cdot11$ is a multiple of $101$. Below $1006$ these are $101$, $303$ and $909$, so $n\in\{95,297,903\}$.

__The first condition.__ $\operatorname{ord}_n(10)=6$ requires $n\mid10^6-1=999999=3^3\cdot7\cdot11\cdot13\cdot37$. That rules out $95$, a multiple of $5$, and $903=3\cdot7\cdot43$. For $297=27\cdot11$, {{ref:thm-perprod}} gives the period $\operatorname{lcm}\big(\operatorname{ord}_{27}(10),\operatorname{ord}_{11}(10)\big)=\operatorname{lcm}(3,2)=6$, since $27\mid999$ but $27\nmid99$. And $303=3\cdot101$ has period $\operatorname{lcm}(1,4)=4$.

So $n=297$, in $[201,400]$, choice (B). Indeed $\frac1{297}=0.\overline{003367}$ and $\frac1{303}=0.\overline{0033}$.`
    },
    "ex-amc15": {
      kind: "example", slug: "2015-amc-12a-15",
      title: "A terminating decimal",
      solution: String.raw`$123456789$ is odd and does not end in $0$ or $5$, so the fraction is in lowest terms with denominator $2^{26}5^4$. By {{ref:thm-preperiod}} with $q'=1$, the decimal ends after exactly $\max(26,4)=26$ digits, choice (C). Directly: multiplying the numerator and the denominator by $5^{22}$ gives $\frac{123456789\cdot5^{22}}{10^{26}}$, and the new numerator is odd, so its last digit is not $0$ and none of the $26$ places can be dropped.`
    },
    "p-amc20": {
      kind: "practice", slug: "2020-amc-10b-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$20^{20}=2^{40}5^{20}$, so $\frac1{20^{20}}=\frac{5^{20}}{10^{40}}$: the decimal is $5^{20}$ placed so that its last digit is in the $40$th place. $5^{20}=95367431640625$ has $14$ digits and begins with $9$, so the first $40-14=26$ places are zeros. Choice (D).`
    },
    "p-lehigh99": {
      kind: "practice", slug: "1999-lehigh-math-contest-36",
      answer: "2", prompt: "Enter the digit.",
      solution: String.raw`The $36$th digit is $\left\lfloor\frac{10r_{35}}{1999}\right\rfloor$, where $r_{35}\equiv10^{35}\pmod{1999}$ is the remainder after $35$ steps. Since $2000\equiv1$, $10^4=5\cdot2000\equiv5$, so
$$10^{35}=10^3\left(10^4\right)^8\equiv1000\cdot5^8=1000\cdot390625.$$
Now $390625=195\cdot1999+820$, and $1000\cdot820=820000=410\cdot1999+410$. So $r_{35}=410$, and the digit is $\left\lfloor\frac{4100}{1999}\right\rfloor=2$.`
    },
    "p-amc02": {
      kind: "practice", slug: "2002-amc-12a-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$0.\overline{ab}=\frac{10a+b}{99}$ with $1\le10a+b\le98$. In lowest terms the denominator is $\frac{99}{\gcd(10a+b,99)}$, a divisor of $99$ other than $1$: $3$, $9$, $11$, $33$ or $99$. Each occurs, for $33$, $11$, $09$, $03$ and $01$. That makes $5$, choice (C).`
    },
    "p-2023": {
      kind: "practice",
      problem: String.raw`How many digits are in the repeating block of the decimal of $\frac1{2023}$?`,
      answer: "816", prompt: "Enter the number.",
      solution: String.raw`$2023=7\cdot17^2$, so by {{ref:thm-perprod}} the period is $\operatorname{lcm}\big(\operatorname{ord}_7(10),\operatorname{ord}_{289}(10)\big)$, and $\operatorname{ord}_7(10)=6$.

__Modulo $17$.__ $10^2\equiv-2$, $10^4\equiv4$, $10^8\equiv16\equiv-1$, so $\operatorname{ord}_{17}(10)=16$.

__Modulo $289$.__ $10^k\equiv1\pmod{289}$ implies $10^k\equiv1\pmod{17}$, so the order is a multiple of $16$; it divides $\varphi(289)=272=16\cdot17$, so it is $16$ or $272$. Square repeatedly modulo $289$: $10^4\equiv174$, $10^8\equiv174^2\equiv220$, $10^{16}\equiv220^2\equiv137\not\equiv1$. So $\operatorname{ord}_{289}(10)=272$.

The period is $\operatorname{lcm}(6,272)=816$.`
    },
    "c-base": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when $123454321_6$ is divided by $7$.`,
      answer: "1", prompt: "Enter the remainder.",
      solution: String.raw`$6\equiv-1\pmod7$, so by {{ref:thm-basetest}} part 2 the number is congruent to its alternating digit sum, from the right: $1-2+3-4+5-4+3-2+1=1$.`
    },
    "ex-amc21f": {
      kind: "example", slug: "2021-fall-amc-10a-12",
      title: "An alternating sum in base nine",
      solution: String.raw`$5\mid9+1$, so $9\equiv-1\pmod5$, and by {{ref:thm-basetest}} part 2, $N$ is congruent modulo $5$ to the alternating sum of its base-nine digits, taken from the right. The digits from the right are $2,5,0,0,0,0,6,0,0,7,2$:
$$\begin{aligned}&2-5+0-0+0-0+6-0+0-7+2\\&\quad=-2\equiv3\pmod5.\end{aligned}$$
Choice (D).`
    },
    "ex-smt12": {
      kind: "example", slug: "2012-smt-advanced-2",
      title: "A digit sum in an unknown base",
      solution: String.raw`By {{ref:thm-basetest}} part 1 with $m=x-1$, the number is congruent modulo $x-1$ to its digit sum
$$2+0+1+0+2+0+1+1+2+0+1+2=12.$$
So it is divisible by $x-1$ exactly when $x-1\mid12$. The digit $2$ requires $x\ge3$, so $x-1\in\{2,3,4,6,12\}$, $x\in\{3,4,5,7,13\}$, and the sum is $32$.`
    },
    "ex-pumac18": {
      kind: "example", slug: "2018-pumac-division-b-number-theory-4",
      title: "A test that needs only divisibility",
      solution: String.raw`__The rule in base $b^2$.__ Two-digit blocks are the digits of $n$ in base $b^2$, so the manuscript's number is the alternating sum of those digits. By {{ref:thm-basetest}} part 3, the rule is correct whenever $b^2\equiv-1\pmod{17}$.

__No other base works.__ The rule claims only "divisible exactly when divisible", so test one number. $n=b^2+1$ is $101_b$: its last two digits form the block $1$, and the next block is $1$, so the rule gives $1-1=0$, divisible by $17$. The rule is therefore wrong unless $17\mid b^2+1$.

__The bases.__ $b^2\equiv-1\pmod{17}$ has the solutions $b\equiv4$ and $b\equiv13$, since $4^2=16$ and $13^2=169=170-1$, and a quadratic has at most two roots modulo a prime (N2.6.3). The five smallest bases are $4,13,21,30,38$, with sum $106$.`
    },
    "p-mbmt16": {
      kind: "practice", slug: "2016-mbmt-upper-number-theory-8",
      answer: "56", prompt: "Enter the number.",
      solution: String.raw`The digit $6$ requires $b\ge7$. By {{ref:thm-basetest}} part 1, $x\equiv s_b(x)=2016\cdot(2+0+1+6)=18144\pmod{b-1}$, so $b-1\mid x$ exactly when $b-1\mid18144=2^5\cdot3^4\cdot7$. This number has $6\cdot5\cdot2=60$ divisors, and $b-1\ge6$ excludes $1,2,3,4$. That leaves $56$.`
    },
    "p-gimy22": {
      kind: "practice", slug: "2022-girls-in-math-at-yale-individual-7",
      answer: "857241", prompt: "Enter the number.",
      solution: String.raw`$99=9\cdot11$. The six digits are $1$ to $8$ with two left out, so their sum is $36$ minus the two missing digits; $9$ divides it exactly when the missing pair sums to $9$, making the digit sum $27$. For $11$, the alternating sum $(A+C+E)-(B+D+F)$ must be a multiple of $11$; the two parts add to $27$, an odd number, so they are $19$ and $8$.

Make $A=8$. Then $8$ is in the part summing to $19$, so $B,D,F$ sum to $8$. $B=7$ or $B=6$ would leave $1$ or $2$ for two distinct positive digits, so $B\le5$; with $B=5$, $D$ and $F$ are $1$ and $2$. The other two digits of $A,C,E$ sum to $11$ from $\{3,4,6,7\}$: only $4+7$, leaving out $3$ and $6$, a pair summing to $9$ as required. The largest arrangement is $A=8$, $B=5$, $C=7$, $D=2$, $E=4$, $F=1$: $857241=99\cdot8659$.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-10a-18",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2024_b=2b^3+2b+4$, so the condition is $b^3+b+2\equiv0\pmod8$.

__Odd $b$.__ $b^2\equiv1\pmod8$, so $b^3+b+2\equiv2b+2$, which is $0$ modulo $8$ exactly when $b\equiv3\pmod4$.

__Even $b$.__ $b^3\equiv0\pmod8$, so the condition is $b\equiv6\pmod8$.

From $5$ to $2024$: $b\equiv3\pmod4$ gives $7,11,\dots,2023$, which is $505$ values, and $b\equiv6\pmod8$ gives $6,14,\dots,2022$, which is $253$. So $K=758$, with digit sum $20$, choice (D).`
    },
    "p-aime25": {
      kind: "practice", slug: "2025-aime-i-1",
      answer: "70", prompt: "Enter the sum.",
      solution: String.raw`$17_b=b+7$ and $97_b=9b+7=9(b+7)-56$. So $b+7\mid9b+7$ exactly when $b+7\mid56$. With $b>9$, $b+7>16$, so $b+7\in\{28,56\}$ and $b\in\{21,49\}$. The sum is $70$.`
    },
    "c-carry": {
      kind: "checkpoint",
      q: String.raw`How many carries occur when $3876$ and $5249$ are added in base ten? Use digit sums rather than column addition.`,
      answer: "3", prompt: "Enter the number.",
      solution: String.raw`$3876+5249=9125$. The digit sums are $24$, $20$ and $17$, so there are $\frac{24+20-17}9=3$ carries. Column check: $6+9$, $7+4+1$ and $8+2+1$ carry, and $3+5+1=9$ does not.`
    },
    "ex-aime22": {
      kind: "example", slug: "2022-aime-i-2",
      title: "Digits shifted in base nine",
      solution: String.raw`__The equation.__ $100a+10b+c=81b+9c+a$, so $99a=71b+8c$. The digits are base-nine digits, so $a,b,c\le8$, and $a\ge1$.

__A congruence.__ Modulo $8$, $99\equiv3$ and $71\equiv-1$, so $b\equiv-3a\pmod8$.

__The bound.__ $8c=99a-71b$ lies between $0$ and $64$. For each $a$ this allows at most one $b$: $b=1,2,4,5$ for $a=1,2,3,4$, none for $a=5$, $b=8$ for $a=6$, and $b>8$ for $a\ge7$. Of these, only $a=2$, $b=2$ satisfies $b\equiv-3a\pmod8$, and then $8c=198-142=56$, $c=7$. The number is $227$. Check: $227=2\cdot81+7\cdot9+2=272_9$.`
    },
    "ex-mmaths19": {
      kind: "example", slug: "2019-mmaths-individual-6",
      title: "Three digits from three residues",
      solution: String.raw`__The zeros.__ $v_2(15!)=7+3+1=11$ (N2.5), so $8^3=2^9$ divides $15!$ but $8^4$ does not: the base-$8$ numeral ends in exactly three zeros, and $c=0$.

__The last nonzero digit.__ $\frac{15!}{8^3}=2^2\cdot(\text{odd})\equiv4\pmod8$, so $b=4$.

__The remaining digit.__ $8\equiv1\pmod7$, so by {{ref:thm-basetest}} the base-$8$ digit sum is $\equiv15!\equiv0\pmod7$: $2+3+0+1+6+7+3+5+6+a+4=37+a\equiv0$, so $a\equiv5\pmod7$, and $a=5$. The string is $540$.

__A second check.__ $8\equiv-1\pmod9$ and $9\mid15!$, so the alternating sum from the right must vanish modulo $9$: $0-0+0-4+5-6+5-3+7-6+1-0+3-2=0$.`
    },
    "ex-umd23": {
      kind: "example", slug: "2023-umd-hsmc-part-i-24",
      title: "Carries add up",
      solution: String.raw`By the carry count with $b=2$, adding $7=111_2$ to $x$ makes $s_2(x)+3-s_2(x+7)$ carries. Adding this up for $x=0,7,14,\dots,693$, the digit sums telescope:
$$100\cdot3+s_2(0)-s_2(700)=300-6=294,$$
since $700=1010111100_2$ has six $1$s. Choice (D).`
    },
    "p-umd19": {
      kind: "practice", slug: "2019-umd-hsmc-part-i-17",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$100a+10b+c=196c+14b+a$ gives $99a-195c=4b$, a number from $0$ to $36$. For $c=0$ it would need $99a\le36$, impossible with $a\ge1$. For $c=1,2,3,4,5$, the multiples $195c=195,390,585,780,975$ lie just below $99a=198,396,594,792,990$, by $3,6,9,12,15$; for $c\ge6$, $195c>891=99\cdot9$. Only $12$ is a multiple of $4$, so $c=4$, $a=8$ and $4b=12$, $b=3$. Check: $834=4\cdot196+3\cdot14+8$. Choice (B).`
    },
    "p-amc17": {
      kind: "practice", slug: "2017-amc-10a-20",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$S(m)\equiv m\pmod9$, so $S(n+1)\equiv n+1\equiv S(n)+1=1275\equiv6\pmod9$. Among the choices only $1239$ is $\equiv6$. It occurs: the number made of $1238$ ones followed by $9999$ has digit sum $1238+36=1274$, and adding $1$ gives $1237$ ones, a $2$ and four zeros, with digit sum $1239$. In carry terms, $1274+1-1239=36=9\cdot4$: four carries. Choice (D).`
    },
    "p-ahsme68": {
      kind: "practice", slug: "1968-ahsme-33",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $N=abc_7=cba_9$: $49a+7b+c=81c+9b+a$, so $48a=2b+80c$ and $b=8(3a-5c)$. Base-$7$ digits are at most $6$, so $b=0$. Then $3a=5c$ with $1\le a\le6$ forces $a=5$, $c=3$. Check: $503_7=248=305_9$. The middle digit is $0$, choice (A).`
    },
    "p-aime20": {
      kind: "practice", slug: "2020-aime-i-3",
      answer: "621", prompt: "Enter the number.",
      solution: String.raw`$121a+11b+c=512+64b+8c+a$, so $120a=512+53b+7c$, with all digits at most $7$ (base eight). The right side is at least $512$, so $a\ge5$. For $a=5$: $53b+7c=88$; $b=0$ fails, and $b=1$ gives $c=5$. So $N=5\cdot121+11+5=621$. Any solution with $a\ge6$ is at least $726$. Check: $621=1155_8$.`
    },
    "p-aime18": {
      kind: "practice", slug: "2018-aime-i-2",
      answer: "925", prompt: "Enter the number.",
      solution: String.raw`The three numerals give
$$196a+14b+c=225a+15c+b=222a+37c,$$
the last from $acac_6=216a+36c+6a+c$. The first and second give $13b=29a+14c$; the first and third give $7b=13a+18c$. Eliminating $b$: $13(13a+18c)=7(29a+14c)$, so $136c=34a$ and $a=4c$. Base-$6$ digits are at most $5$ and $a>0$, so $c=1$, $a=4$, and $b=\frac{52+18}7=10$, a valid digit in bases $14$ and $15$. So $n=196\cdot4+140+1=925$.`
    },
    "p-aime01": {
      kind: "practice", slug: "2001-aime-i-8",
      answer: "315", prompt: "Enter the number.",
      hints: [String.raw`What does a digit in place $i$ add to the base-ten reading, compared with twice what it adds to $N$?`],
      solution: String.raw`Let $N$ have base-$7$ digits $d_k\cdots d_0$. The condition $\sum d_i10^i=2\sum d_i7^i$ becomes
$$\sum d_i\left(10^i-2\cdot7^i\right)=0.$$
The coefficients are $-1,-4,2,314,5198,\dots$ for $i=0,1,2,3,4,\dots$; from $i=3$ on they are at least $314$, since $10^i-2\cdot7^i=7^i\left(\left(\frac{10}7\right)^i-2\right)$ grows once it is positive. The negative terms total at most $6\cdot1+6\cdot4=30<314$, so $d_i=0$ for $i\ge3$, and the condition is $2d_2=4d_1+d_0$. (The example $102_7$ fits: $2=0+2$.) The largest $N$ takes $d_2=6$ and then the largest $d_1$: $4d_1+d_0=12$ with $d_0\le6$ gives $d_1=3$, $d_0=0$. So $N=630_7=315$, and indeed $630=2\cdot315$.`
    },
    "c-block": {
      kind: "checkpoint",
      q: String.raw`Write $0.\overline{36}_8$ as a fraction in lowest terms, in base ten.`,
      answer: "10/21", prompt: "Enter a fraction.",
      solution: String.raw`By {{ref:thm-block}}, $36_8=30$ and $8^2-1=63$, so $0.\overline{36}_8=\frac{30}{63}=\frac{10}{21}$.`
    },
    "ex-aime89": {
      kind: "example", slug: "1989-aime-3",
      title: "One unknown digit in the block",
      solution: String.raw`By {{ref:thm-block}}, $0.\overline{d25}=\frac{100d+25}{999}$, so
$$n=\frac{810(100d+25)}{999}=\frac{30(100d+25)}{37},$$
using $810=30\cdot27$ and $999=27\cdot37$. Since $37\nmid30$, $37$ divides $100d+25$. Modulo $37$, $100\equiv26$, so $26d\equiv-25\equiv12$ and $13d\equiv6$. The inverse of $13$ is $20$, since $13\cdot20=260=7\cdot37+1$, so $d\equiv120\equiv9$. Then $100d+25=925=25\cdot37$ and $n=30\cdot25=750$. Check: $\frac{750}{810}=\frac{25}{27}=\frac{925}{999}$.`
    },
    "ex-aime14": {
      kind: "example", slug: "2014-aime-ii-4",
      title: "Two block lengths at once",
      solution: String.raw`By {{ref:thm-block}} the equation is $\frac{10a+b}{99}+\frac{100a+10b+c}{999}=\frac{33}{37}$. Multiply by $\operatorname{lcm}(99,999)=10989$, using $10989=111\cdot99=11\cdot999=297\cdot37$, and collect terms:
$$\begin{gathered}111(10a+b)+11(100a+10b+c)=9801,\\2210a+221b+11c=9801.\end{gathered}$$
Modulo $11$: $2210\equiv-1$, $221\equiv1$ and $9801=11\cdot891\equiv0$, so $b\equiv a$, and as digits $b=a$. Then $2431a+11c=9801$, that is, $221a+c=891$. With $0\le c\le9$ this forces $a=4$ and $c=891-884=7$. So $abc=447$. Check: $\frac{44}{99}+\frac{447}{999}=\frac49+\frac{149}{333}=\frac{148+149}{333}=\frac{297}{333}=\frac{33}{37}$.`
    },
    "ex-lehigh08": {
      kind: "example", slug: "2008-lehigh-math-contest-37",
      title: "Moving the last digit to the front",
      solution: String.raw`__Set up.__ Let $n$ have $k$ digits, $n=10m+6$. Then $s(n)=6\cdot10^{k-1}+m$, and $s(n)=4n$ becomes $6\cdot10^{k-1}+m=40m+24$, that is,
$$13m=2\cdot10^{k-1}-8.$$
So $10^{k-1}\equiv4\pmod{13}$. The powers of $10$ modulo $13$ are $10,9,12,3,4$ for exponents $1$ to $5$, so the least choice is $k-1=5$: $m=\frac{200000-8}{13}=15384$ and $n=153846$. Check: $4\cdot153846=615384$.

__Why it is a rotation.__ $n=2\cdot76923=2\cdot\frac{999999}{13}$ is the block of $\frac2{13}$. Moving the last digit to the front undoes one rotation, so by {{ref:thm-rotate}} it multiplies by the inverse of $10$ modulo $13$, which is $4$: the block of $\frac8{13}$ is $615384$.`
    },
    "p-amc21s": {
      kind: "practice", slug: "2021-spring-amc-10a-8",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The difference is $66\left(1.\overline{ab}-1.ab\right)=66\cdot0.00\overline{ab}=66\cdot\frac{\overline{ab}}{9900}$, by {{ref:thm-block}}. Setting this equal to $\frac12$ gives $\overline{ab}=\frac{9900}{132}=75$. Choice (E).`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-10a-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$0.\overline{abc}=\frac{100a+10b+c}{999}$ and $0.\overline a=\frac a9=\frac{111a}{999}$, so the condition is $100a+10b+c=37(a+b+c)$, that is, $7a=3b+4c$. Modulo $4$, $3b\equiv7a$, so $b\equiv a\pmod4$. Count the solutions with digits $1$ to $9$:

| $a$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
| count | $1$ | $1$ | $1$ | $2$ | $3$ | $2$ | $1$ | $1$ | $1$ |

For example $a=5$: $b\in\{1,5,9\}$ gives $c=8,5,2$; $a=7$: $b=3$ gives $c=10$, too big, and $b=7$ gives $c=7$. The total is $13$, choice (D).`
    },
    "p-triple": {
      kind: "practice",
      problem: String.raw`A positive integer has first digit $1$. Moving this $1$ from the front to the end gives three times the original number. Find the smallest such integer.`,
      answer: "142857", prompt: "Enter the number.",
      solution: String.raw`Let the number have $k$ digits, $10^{k-1}+m$. Moving the $1$ gives $10m+1=3\cdot10^{k-1}+3m$, so $7m=3\cdot10^{k-1}-1$ and $10^{k-1}\equiv5\pmod7$, since $3\cdot5\equiv1$. The powers of $10$ modulo $7$ are $3,2,6,4,5$ for exponents $1$ to $5$, so $k-1=5$, $m=\frac{299999}7=42857$, and the number is $142857$. This is the cycle of {{ref:fig:seven}}: $3\cdot142857=428571$ is a rotation, as {{ref:thm-rotate}} predicts.`
    },
    "p-aime06": {
      kind: "practice", slug: "2006-aime-i-6",
      answer: "360", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-block}} each element is $\frac{\overline{abc}}{999}$, and different triples give different numbers. There are $10\cdot9\cdot8=720$ triples of distinct digits, and each digit stands in each position in $72$ of them. So the sum of the numbers $\overline{abc}$ is $72\cdot45\cdot111=359640$, and the answer is $\frac{359640}{999}=360$.`
    },
    "ex-mixed": {
      kind: "example",
      title: "Digits before the block",
      problem: String.raw`Without dividing, say how the base-$2$ expansion of $\frac5{12}$ is built. Then find it.`,
      solution: String.raw`__The shape.__ $12=2^2\cdot3$, so $q_1=4$ and $q'=3$. Only the prime $2$ divides the base, so $t=\left\lceil\frac21\right\rceil=2$ digits come before the block. The block has $\operatorname{ord}_3(2)=2$ digits, since $2^2\equiv1\pmod3$.

__The digits.__ Divide in base $2$: double the remainder at each step, and when the result reaches $12$, write $1$ and subtract $12$; otherwise write $0$. The remainders are $5\to10\to8\to4\to8\to\cdots$ and the digits are $0,1,1,0,1,0,\dots$, so
$$\frac5{12}=0.01\overline{10}_2.$$

__Check.__ The two leading digits give $\frac14$, and the block gives $\frac14\cdot\frac{2}{2^2-1}=\frac16$. Indeed $\frac14+\frac16=\frac5{12}$.`
    },
    "c-base6": {
      kind: "checkpoint",
      q: String.raw`How many digits follow the point in the base-$6$ expansion of $\frac1{12}$?`,
      answer: "2", prompt: "Enter the number.",
      solution: String.raw`$12=2^2\cdot3$, and both primes divide $6$ once. By {{ref:thm-baseperiod}}, $t=\max(2,1)=2$ and $q'=1$, so the expansion ends after $2$ digits: $\frac1{12}=\frac3{36}=0.03_6$.`
    },
    "ex-amc19": {
      kind: "example", slug: "2019-amc-10a-18",
      title: "Finding the base from a block",
      solution: String.raw`By {{ref:thm-block}} in base $k$, $0.\overline{23}_k=\frac{2k+3}{k^2-1}$. Setting this equal to $\frac7{51}$:
$$\begin{gathered}51(2k+3)=7\left(k^2-1\right),\\7k^2-102k-160=0,\\(k-16)(7k+10)=0.\end{gathered}$$
So $k=16$, choice (D). Check: $\frac{35}{255}=\frac7{51}$. The factor $51=3\cdot17$ suggests $k+1=17$ before any algebra.`
    },
    "ex-two": {
      kind: "example",
      problem: String.raw`What is the smallest integer $q>1$ for which $\frac1q$ has a purely periodic base-$2$ expansion whose repeating block has exactly $10$ digits?`,
      title: "A period in base two",
      solution: String.raw`By {{ref:thm-baseperiod}}, $q$ is odd and $\operatorname{ord}_q(2)=10$. So $q\mid2^{10}-1=1023=3\cdot11\cdot31$, but $q\nmid2^5-1=31$ and $q\nmid2^2-1=3$, the cases $e=\frac{10}2$ and $e=\frac{10}5$. The divisors of $1023$ above $1$ are $3,11,31,33,93,341,1023$; leaving out $3$ and $31$, the smallest is $11$. Indeed $2^5=32\equiv-1\pmod{11}$, so $\operatorname{ord}_{11}(2)=10$, and $\frac1{11}=0.\overline{0001011101}_2$, the block being $\frac{1023}{11}=93$.`
    },
    "ex-six": {
      kind: "example",
      problem: String.raw`For how many integers $q>1$ is $\frac1q$ a purely repeating decimal whose shortest repeating block has exactly $6$ digits?`,
      title: "Counting denominators by period",
      solution: String.raw`__The condition.__ By {{ref:thm-period}} and {{ref:thm-preperiod}}, $q$ is coprime to $10$ and $\operatorname{ord}_q(10)=6$. So $q$ divides $10^6-1$, but neither $10^3-1$ nor $10^2-1$ (the cases $e=\frac62$ and $e=\frac63$).

__The count.__ $10^6-1=999999=3^3\cdot7\cdot11\cdot13\cdot37$ has $4\cdot2^4=64$ divisors. The divisors of $999=3^3\cdot37$ number $8$, those of $99=3^2\cdot11$ number $6$, and those of both, the divisors of $\gcd(999,99)=9$, number $3$. So $8+6-3=11$ divisors are removed, among them $q=1$, and $64-11=53$ remain.

A search through all $q$ up to $999999$, dividing $1$ by each, finds the same $53$.`
    },
    "p-pre12": {
      kind: "practice",
      problem: String.raw`How many digits come before the repeating block in the base-$12$ expansion of $\frac1{360}$?`,
      answer: "2", prompt: "Enter the number.",
      solution: String.raw`$360=2^3\cdot3^2\cdot5$ and $12=2^2\cdot3$. By {{ref:thm-baseperiod}}, $t=\max\left(\left\lceil\frac32\right\rceil,\left\lceil\frac21\right\rceil\right)=2$. (The block then has $\operatorname{ord}_5(12)=\operatorname{ord}_5(2)=4$ digits.)`
    },
    "p-smt24": {
      kind: "practice", slug: "2024-smt-general-14",
      answer: "24", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-block}}, $0.\overline4_a=\frac4{a-1}$ and $0.\overline7_b=\frac7{b-1}$, with $a\ge5$ and $b\ge8$ for the digits. Put $x=a-1\ge4$, $y=b-1\ge7$: $\frac4x+\frac7y=1$ becomes $(x-4)(y-7)=28$, with both factors positive. The factor pairs $(1,28),(2,14),(4,7),(7,4),(14,2),(28,1)$ give $x+y=40,27,22,22,27,40$. The two smallest have $(x,y)=(8,14)$, so $a=9$, $b=15$, and $(11,11)$, so $a=b=12$, which is excluded. The minimum is $9+15=24$.`
    },
    "p-ahsme66": {
      kind: "practice", slug: "1966-ahsme-39",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-block}}, $F_1=\frac{3R_1+7}{R_1^2-1}$ and $F_2=\frac{7R_1+3}{R_1^2-1}$, and in base $R_2$ the same fractions are $\frac{2R_2+5}{R_2^2-1}$ and $\frac{5R_2+2}{R_2^2-1}$. Adding and subtracting cancels a factor:
$$\begin{gathered}F_1+F_2=\frac{10}{R_1-1}=\frac7{R_2-1},\\F_2-F_1=\frac4{R_1+1}=\frac3{R_2+1}.\end{gathered}$$
So $7R_1=10R_2-3$ and $3R_1=4R_2+1$. Multiplying the second by $7$ and the first by $3$: $28R_2+7=30R_2-9$, so $R_2=8$ and $R_1=11$. The sum is $19$, choice (E).`
    },
    "p-aime17": {
      kind: "practice", slug: "2017-aime-i-5",
      answer: "321", prompt: "Enter the number.",
      hints: [String.raw`What must be true separately of the whole-number parts and of the fractional parts?`],
      solution: String.raw`Both fractional parts are less than $1$, so the integer parts agree, and then so do the fractional parts:
$$8a+b=13b,\qquad\frac c8+\frac d{64}=\frac b{12}+\frac a{144}.$$
The first gives $2a=3b$, so $(a,b)=(3,2)$ or $(6,4)$, since base-eight digits are at most $7$. Multiplying the second by $576$: $72c+9d=48b+4a$. For $(3,2)$ this is $8c+d=12$, so $c=1$, $d=4$. For $(6,4)$ it is $8c+d=24$, which needs $d=0$ or $d=8$, both excluded. So $\underline a\,\underline b\,\underline c=321$. Check: $32.14_8=26+\frac{12}{64}=26.1875$ and $22.23_{12}=26+\frac{27}{144}=26.1875$.`
    },
    "r-amc21b": {
      kind: "practice", slug: "2021-spring-amc-10b-13",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$32d_n=3n^2+2n+d=263$, and $324_n=3n^2+2n+4=11d1_6=216+36+6d+1$. Subtracting the first from the second, $4-d=253+6d-263$, so $d=2$. Then $3n^2+2n=261$ gives $n=9$. So $n+d=11$, choice (B).`
    },
    "r-amc13a": {
      kind: "practice", slug: "2013-amc-10a-19",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The base-$b$ numeral of $2013$ ends in $3$ exactly when $b>3$ and $2013\equiv3\pmod b$, that is, $b\mid2010$ and $b>3$. $2010=2\cdot3\cdot5\cdot67$ has $16$ divisors; removing $1,2,3$ leaves $13$. Choice (C).`
    },
    "r-amc12": {
      kind: "practice", slug: "2012-amc-12b-11",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The digits need $A\ge4$, $B\ge5$ and $A+B\ge10$. If $B=A+1$: $A^2+3A+2+4(A+1)+3=6(2A+1)+9$, so $A^2-5A-6=0$ and $A=6$, $B=7$. If $B=A-1$, the same steps give $A^2-5A-2=0$, with no integer root. So $A+B=13$, choice (C). Check: $132_6=56$, $43_7=31$ and $69_{13}=87$.`
    },
    "r-ahsme70": {
      kind: "practice", slug: "1970-ahsme-10",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-block}}, $F=0.4\overline{81}=\frac{4\cdot99+81}{990}=\frac{477}{990}=\frac{53}{110}$, and $110-53=57$. Choice (D).`
    },
    "r-digit": {
      kind: "practice",
      problem: String.raw`What is the $2026$th digit after the decimal point in the decimal of $\frac3{14}$?`,
      answer: "2", prompt: "Enter the digit.",
      solution: String.raw`$14=2\cdot7$, so by {{ref:thm-preperiod}} the decimal has one digit before a block of $6$: $\frac3{14}=0.2\overline{142857}$. The digits from the $2$nd on cycle through $142857$, and $2026-1=2025=6\cdot337+3$, so the $2026$th digit is the $3$rd digit of the block, $2$.`
    },
    "r-umd26": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-11",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$D(n)\equiv n\pmod9$, so every $n_k\equiv7^{7^7}\pmod9$. Since $7^3=343\equiv1\pmod9$ and $7^7\equiv1\pmod3$, $7^{7^7}\equiv7^1=7\pmod9$. The final single digit is positive and $\equiv7\pmod9$, so it is $7$. Choice (D).`
    },
    "r-aime15": {
      kind: "practice", slug: "2015-aime-ii-3",
      answer: "476", prompt: "Enter the number.",
      solution: String.raw`A digit sum of $17$ makes $m\equiv17\equiv8\pmod9$. With $m=17k$ and $17\equiv-1\pmod9$, this means $k\equiv1\pmod9$: $m=17,170,323,476,\dots$ The first three have digit sum $8$, and $476$ has digit sum $4+7+6=17$. So $m=476$.`
    },
    "r-amc20": {
      kind: "practice", slug: "2020-amc-10a-21",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $x=2^{17}$, the quotient is $\frac{x^{17}+1}{x+1}=x^{16}-x^{15}+\cdots-x+1$. Pair the terms: $x^{2j}-x^{2j-1}=2^{17(2j-1)}\left(2^{17}-1\right)$ for $j=1,\dots,8$, which in binary is seventeen $1$s followed by $17(2j-1)$ zeros. These blocks occupy separate places, above the final $+1$. So there are $8\cdot17+1=137$ ones, choice (C).`
    },
    "r-amc04": {
      kind: "practice", slug: "2004-amc-12a-25",
      answer: "E", prompt: "Enter the letter of your choice.",
      hints: [String.raw`What is $(n+1)^3-1$ divided by $n$?`],
      solution: String.raw`By {{ref:thm-block}}, $a_n=\frac{n^2+3n+3}{n^3-1}$, and $n^2+3n+3=\frac{(n+1)^3-1}n$. So
$$\begin{aligned}\prod_{n=4}^{99}a_n&=\prod_{n=4}^{99}\frac{(n+1)^3-1}{n^3-1}\cdot\prod_{n=4}^{99}\frac1n\\&=\frac{100^3-1}{4^3-1}\cdot\frac{3!}{99!}=\frac{15873\cdot6}{99!}=\frac{962}{98!},\end{aligned}$$
since $95238=99\cdot962$. And $98\nmid962=2\cdot13\cdot37$, so $98!$ is the smallest factorial. So $m=962$, choice (E).`
    },
    "r-amc13b": {
      kind: "practice", slug: "2013-amc-10b-25",
      answer: "E", prompt: "Enter the letter of your choice.",
      hints: [String.raw`Which residues of $N$ decide the last two digits of each number LeRoy adds, and of $2N$?`],
      solution: String.raw`__What matters.__ The last two digits of the base-$5$ numeral depend on $N\bmod25$, those of the base-$6$ numeral on $N\bmod36$, and those of $2N$ on $N\bmod50$. So the condition depends only on $N\bmod900$, and $100,\dots,999$ is one full set of residues: the answer is the number of residues modulo $900$ that work.

__Units digit.__ Let $i=N\bmod5$ and $j=N\bmod6$, the last digits. We need $i+j\equiv2N\pmod{10}$. Modulo $5$: $j\equiv i$. Modulo $2$: $i\equiv N$. With $0\le i\le4$ and $0\le j\le5$, either $j=i$, or $i=0$ and $j=5$; the second makes $N$ odd and $i$ even, which fails. So $N\equiv i\pmod{30}$ with $i\in\{0,1,2,3,4\}$.

__Tens digit.__ Write $N=30k+i$. The second digits are $d=\frac{N-i}5\bmod5=k\bmod5$ and $e=\frac{N-i}6\bmod6=5k\bmod6$, and the condition is $10(d+e)+2i\equiv60k+2i\pmod{100}$, that is, $d+e\equiv6k\pmod{10}$. Modulo $5$ this says $e\equiv0$, so $e\in\{0,5\}$; modulo $2$, $d+e$ is even. If $e=0$, then $k\equiv0\pmod6$ and $k\bmod5$ is even: $k\in\{0,12,24\}$ modulo $30$. If $e=5$, then $k\equiv1\pmod6$ and $k\bmod5$ is odd: $k\in\{1,13\}$.

So $5$ choices of $k$ and $5$ of $i$ give $25$, choice (E).`
    },
    "ch-pumac17": {
      kind: "practice", slug: "2017-pumac-division-a-number-theory-4",
      answer: "5394", prompt: "Enter the number.",
      hints: [String.raw`Two numbers with the same digits in a different order have the same digit sum. What does that force on $m$?`],
      solution: String.raw`__Which bases work for one $m$.__ If $m\mid b-1$, then $N\equiv s_b(N)\pmod m$ by {{ref:thm-basetest}}, so the property holds. Conversely, suppose it holds for $m$. Let $T$ be any number with digit sum $m-1$, say $m-1$ ones, and compare $N=b^2T+1$ and $N'=b^2T+b$. Both have digit sum $m$, so $m$ divides both, and hence $m\mid N'-N=b-1$.

__The least base.__ So $b_n$ is the least $b\ge2$ with $\operatorname{lcm}(1,\dots,n)\mid b-1$: $b_n=L_n+1$, where $L_n=\operatorname{lcm}(1,\dots,n)$.

__The ratio.__ From $25$ to $36$, the lcm gains the primes $29$ and $31$, one more $3$ (from $27$, as $L_{25}$ has $3^2$) and one more $2$ (from $32$, as $L_{25}$ has $2^4$). So $L_{36}=5394L_{25}$, and
$$\frac{b_{36}}{b_{25}}=\frac{5394L_{25}+1}{L_{25}+1}=5394-\frac{5393}{L_{25}+1},$$
and since $L_{25}+1$ is far larger than $5393$, the nearest integer is $5394$.`
    },
    "ch-chmmc26": {
      kind: "practice", slug: "2026-chmmc-individual-4",
      answer: "127", prompt: "Enter the number.",
      hints: [String.raw`If the binary digits of $a$ and $b$ are read in base $3$, what happens when the two are added column by column? Where can $f(a+b)$ differ from $f(a)+f(b)$?`],
      solution: String.raw`__One carry at a time.__ Write $a_i,b_i$ for the binary digits and $c_i\in\{0,1\}$ for the carry into column $i$ when $a+b$ is added in base $2$, with $c_0=0$. The digit of $a+b$ in column $i$ is $a_i+b_i+c_i-2c_{i+1}$. The function $f$ reads digits in base $3$ and is additive in the digits, so
$$\begin{aligned}f(a+b)-f(a)-f(b)&=\sum_i\left(c_i-2c_{i+1}\right)3^i\\&=\sum_{j\ge1}c_j\left(3^j-2\cdot3^{j-1}\right)\\&=\sum_{j\ge1}c_j3^{j-1}.\end{aligned}$$
So each value is a number whose base-$3$ digits are $0$s and $1$s, one digit for each carry.

__Every such number occurs.__ For any nonempty set of columns, choose $a_i=b_i=1$ in the columns that should carry out and $a_i=b_i=0$ elsewhere. A column with $1+1$ carries out whatever comes in, and a column with $0+0$ never does, so the carries are exactly the chosen ones, and $a,b>0$.

__Counting.__ $2026=2210001_3$ has seven digits, and every number with up to seven base-$3$ digits, all $0$ or $1$, is at most $1111111_3=1093$. So the values from $1$ to $2026$ are the $2^7-1=127$ nonempty choices.`
    },
    "ch-aime92": {
      kind: "practice", slug: "1992-aime-5",
      answer: "660", prompt: "Enter the number.",
      hints: [String.raw`If a numerator is a multiple of $3$, which denominators can it stand over?`],
      solution: String.raw`By {{ref:thm-block}}, $r=\frac{\overline{abc}}{999}$ with $1\le\overline{abc}\le998$. In lowest terms $r=\frac nd$ with $d\mid999=3^3\cdot37$, $d>1$, $0<n<d$ and $\gcd(n,d)=1$, and every such fraction occurs. So $n$ is a numerator exactly when some divisor $d>n$ of $999$ is coprime to $n$.

- If $\gcd(n,999)=1$, take $d=999$: these are the $\varphi(999)=648$ units.
- If $3\mid n$, the denominator must avoid the factor $3$, so $d=37$ and $n<37$: the $12$ multiples $3,6,\dots,36$.
- If $37\mid n$, the denominator must divide $27$, which is less than $n$: none.

The total is $648+12=660$.`
    },
    "ch-amc14": {
      kind: "practice", slug: "2014-amc-12a-23",
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`With $x=100$, what are the coefficients of $\frac1{(x-1)^2}$ in powers of $\frac1x$, and where do they stop fitting in two digits?`],
      solution: String.raw`__The period.__ $99^2=3^4\cdot11^2$. By lifting the exponent (N2.5.4), $v_3\left(10^k-1\right)=2+v_3(k)$, since $9\mid10-1$, which reaches $4$ exactly when $9\mid k$: $\operatorname{ord}_{81}(10)=9$. Modulo $121$, $\operatorname{ord}_{11}(10)=2$ and $v_{11}\left(100^j-1\right)=1+v_{11}(j)$, so $\operatorname{ord}_{121}(10)=22$. By {{ref:thm-perprod}}, $n=\operatorname{lcm}(9,22)=198$.

__The block.__ Let $S=\sum_{k=0}^{98}k\cdot100^{98-k}$, the two-digit groups $00,01,\dots,98$ written in a row. The identity $(x-1)^2\sum_{k=0}^{m-1}kx^{m-1-k}=x^m-mx+m-1$, with $x=100$ and $m=99$, gives $9801S=100^{99}-9802$, so
$$\frac1{9801}=\frac{S+1}{10^{198}-1}.$$
By {{ref:thm-block}} the block is $S+1$: the groups $00,01,\dots,97,99$, with $98$ skipped and replaced by $99$.

__The sum.__ The groups $00$ to $99$ have digit sum $2\cdot10\cdot45=900$; leaving out $98$ gives $900-17=883$. Choice (B).`
    },
    "ch-cmimc18": {
      kind: "practice", slug: "2018-cmimc-number-theory-7",
      answer: "33", prompt: "Enter the number.",
      hints: [String.raw`For an odd $q$, how is $\operatorname{ord}_q(16)$ related to $\operatorname{ord}_q(2)$?`],
      solution: String.raw`__The period.__ By {{ref:thm-baseperiod}}, $\pi\left(\frac1q\right)=\operatorname{ord}_{q'}(16)$, where $q'$ is the odd part of $q$, so only odd $q'\le70$ matter. Since $16=2^4$, the order of a power (N2.3.2) gives $\operatorname{ord}_{q'}(16)=\frac{\operatorname{ord}_{q'}(2)}{\gcd\left(\operatorname{ord}_{q'}(2),4\right)}$.

__A period of $33$.__ $2$ is a primitive root modulo $67$: $66=2\cdot3\cdot11$, and $2^{33}\equiv-1$ (since $67\equiv3\pmod8$, $2$ is not a square), $2^{22}\equiv37$ and $2^6\equiv64$, none of them $1$. So $\operatorname{ord}_{67}(16)=\frac{66}2=33$.

__Nothing larger.__ Let $o=\operatorname{ord}_{q'}(2)$, so $o\le\varphi(q')\le68$. If $4\mid o$, the period is $\frac o4\le17$. If $o\equiv2\pmod4$, it is $\frac o2\le34$, and $34$ would need $o=68=\varphi(q')$, so $q'=69$ prime, which it is not. A period of $34$ or more therefore needs $o$ odd. Now $o$ is the lcm of the orders of $2$ modulo the prime-power parts of $q'$ ({{ref:thm-perprod}} with $2$ in place of $10$), so each of those orders is odd. Below $70$ the moduli where $2$ has odd order are $7$, $23$, $31$, $47$ and $49$, with orders $3$, $11$, $5$, $23$ and $21$, and no product of two of them is below $70$. So $o\le23$. So the maximum is $33$.`
    },
    "ch-aime03": {
      kind: "practice", slug: "2003-aime-i-14",
      answer: "127", prompt: "Enter the number.",
      hints: [String.raw`If $2,5,1$ start right after some place of the long division, what does that say about the remainder $r$ there, compared with $n$?`],
      solution: String.raw`__The remainder.__ If the digits $2,5,1$ begin right after some position, the remainder $r$ at that point satisfies $0.251\le\frac rn<0.252$, since the following digits are those of $\frac rn$. Multiply by $4$: $1.004\le\frac{4r}n<1.008$, so
$$0.004n\le4r-n<0.008n.$$
$4r-n$ is a positive integer, so it is at least $1$, and $1<0.008n$ forces $n>125$. Also $4r-n<0.008n<2$ for $n<250$, so $4r-n=1$ and $n\equiv3\pmod4$.

__The smallest $n$.__ The least $n>125$ with $n\equiv3\pmod4$ is $127$, with $r=32$: $\frac{32}{127}=0.25196\ldots$ So $m=32$, $n=127$ works, and the answer is $127$.`
    }
  },
  review: { title: "Review Problems", items: ["r-amc21b", "r-amc13a", "r-amc12", "r-ahsme70", "r-digit", "r-umd26", "r-aime15", "r-amc20", "r-amc04", "r-amc13b"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac17", "ch-chmmc26", "ch-aime92", "ch-amc14", "ch-cmimc18", "ch-aime03"] },
  marks: { hard: ["p-aime01", "r-amc13b", "ch-cmimc18"], veryHard: ["ch-aime03"] }
};
