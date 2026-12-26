// New curriculum, Number Theory II, Chapter N2.5: Valuations, Factorials and Divisibility of Expressions
// (number-theory-2/N2.5). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.5.md
// (batch plan: curriculum/batches/B21-number-theory-ii-valuations-and-residues.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_05.py (exact integers, factor by factor); the figure by figures/n2_05.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.5"] = {
  title: "Valuations, Factorials and Divisibility of Expressions",
  opening: {
    body: String.raw`{{item:open-5}}

Listing works for $30!$, but not for $1000!$, and not for $\binom{200}{100}$ or $10^{81}-1$. For all of these the question is the same: not what the number is, but how many times one prime goes into it. This chapter makes that exponent into a tool with rules of its own. It adds over products, it behaves predictably over sums, it can be read off a factorial by counting multiples, off a binomial coefficient by counting carries, and off $a^n-b^n$ by a formula with stated hypotheses. The last section asks a different question about binomial coefficients, their remainder rather than their divisibility, and finds that base $p$ digits answer it too.

### What you need

- Prime factorization and the divisibility of a product by a prime (N1.2, N1.3).
- The exponent of a prime in $n!$ by counting multiples of $p,p^2,\dots$ (N1.4.3), and writing numbers in base $p$ (N1.5.1).
- Fermat's little theorem and orders (N2.2.2, N2.2.3), and the binomial theorem (C1.4.2).`
  },
  sections: {
    "N2.5.1": {
      body: String.raw`:::definition def-val | The p-adic valuation | ; valuation
For a prime $p$ and a nonzero integer $n$, $v_p(n)$ is the largest $e\ge0$ with $p^e\mid n$. So $n=p^{v_p(n)}m$ with $p\nmid m$.
:::

For example $v_2(40)=3$, $v_5(40)=1$ and $v_3(40)=0$. The trailing zeros of $n$ in base $10$ number $\min\big(v_2(n),v_5(n)\big)$, since $10^k\mid n$ exactly when $2^k$ and $5^k$ both divide $n$.

:::theorem thm-valrules | Rules for valuations | valuation rules
For nonzero integers $a$ and $b$ and a prime $p$:
1. $v_p(ab)=v_p(a)+v_p(b)$, and $v_p\left(\frac ab\right)=v_p(a)-v_p(b)$ whenever $\frac ab$ is an integer;
2. if $a+b\ne0$, then $v_p(a+b)\ge\min\big(v_p(a),v_p(b)\big)$;
3. if $v_p(a)\ne v_p(b)$, then $v_p(a+b)=\min\big(v_p(a),v_p(b)\big)$.
:::

__Proof.__ Write $a=p^\alpha m$, $b=p^\beta n$ with $p\nmid m,n$. Then $ab=p^{\alpha+\beta}mn$, and $p\nmid mn$ because $p$ is prime (Euclid's lemma), which gives (1). For (2) and (3), say $\alpha\le\beta$; then $a+b=p^\alpha\left(m+p^{\beta-\alpha}n\right)$, so $p^\alpha\mid a+b$. If $\alpha<\beta$, the bracket is $\equiv m\not\equiv0\pmod p$, so the exponent is exactly $\alpha$. $\square$

When the valuations are equal the rule gives only a lower bound: $v_2(2+6)=3$, while $v_2(2+10)=2$. Then the cofactors have to be looked at, and that is where most of the work in a problem lies.

{{item:c-vsum}}

{{item:ex-amc17}}

{{item:ex-amc09}}

### Practice

{{item:p-amc19}}

{{item:p-ajhsme91}}

{{item:p-lehigh05}}

{{item:p-equal}}`
    },
    "N2.5.2": {
      body: String.raw`Volume I counted the factors of $p$ in $n!$ by counting multiples of $p$, $p^2$ and so on (N1.4.3). In the language of valuations the argument takes two lines, and it leads to a closed form in base $p$. To find $v_p(n!)$, add up $v_p(k)$ for $k=1,\dots,n$. A number $k$ with $v_p(k)=e$ should be counted $e$ times; count it once as a multiple of $p$, once more as a multiple of $p^2$, and so on up to $p^e$.

:::theorem thm-legendre | Legendre's formula | Legendre's formula
For a prime $p$ and $n\ge1$,
$$v_p(n!)=\left\lfloor\frac np\right\rfloor+\left\lfloor\frac n{p^2}\right\rfloor+\left\lfloor\frac n{p^3}\right\rfloor+\cdots,$$
a sum with only finitely many nonzero terms.
:::

__Proof.__ By {{ref:thm-valrules}}, $v_p(n!)=\sum_{k=1}^nv_p(k)$, and $v_p(k)$ is the number of $i\ge1$ with $p^i\mid k$. So $v_p(n!)$ counts the pairs $(k,i)$ with $p^i\mid k\le n$. For fixed $i$ there are $\left\lfloor\frac n{p^i}\right\rfloor$ such $k$. $\square$

So $v_5(1000!)=200+40+8+1=249$, and $1000!$ ends in $249$ zeros since $v_2$ is larger. The same sum has a closed form in base $p$.

:::corollary cor-digits | Legendre's formula by digits | digit form of Legendre's formula
If $s_p(n)$ is the sum of the base-$p$ digits of $n$, then $v_p(n!)=\dfrac{n-s_p(n)}{p-1}$.
:::

__Proof.__ Write $n=\sum_jd_jp^j$. Then $\left\lfloor\frac n{p^i}\right\rfloor=\sum_{j\ge i}d_jp^{j-i}$, so digit $d_j$ contributes $d_j\left(p^{j-1}+\dots+p+1\right)=d_j\frac{p^j-1}{p-1}$ to the sum. Adding over $j$ gives $\frac{n-s_p(n)}{p-1}$. $\square$

For example $1000=1111101000_2$ has digit sum $6$, so $v_2(1000!)=994$. The formula shows at once that $v_p(n!)<\frac n{p-1}$.

{{item:c-leg}}

{{item:ex-pumac08}}

### Going backward

Since $v_p(n!)$ grows with $n$ and only changes at multiples of $p$, the least $n$ with $v_p(n!)\ge k$ can be found by estimating $n\approx(p-1)k$ and adjusting.

{{item:ex-hmmt03}}

### Composite bases

To divide $n!$ by $m^k$, split $m$ into prime powers: $\left(p^a\right)^k\mid n!$ exactly when $ak\le v_p(n!)$. The largest $k$ is the minimum of $\left\lfloor\frac{v_p(n!)}a\right\rfloor$ over the prime powers $p^a$ of $m$, and usually the largest prime decides.

### Practice

{{item:p-lehigh11}}

{{item:p-smt21}}

{{item:p-pumac14}}

{{item:p-lehigh26}}

{{item:p-hmmt01}}

{{item:p-amc26}}

{{item:p-aime06}}`
    },
    "N2.5.3": {
      body: String.raw`By {{ref:thm-valrules}}, $v_p\binom nk=v_p(n!)-v_p(k!)-v_p\big((n-k)!\big)$, and {{ref:cor-digits}} turns this into digit sums:
$$v_p\binom nk=\frac{s_p(k)+s_p(n-k)-s_p(n)}{p-1}.$$
Digit sums change in a known way when numbers are added. Adding $k$ and $n-k$ in base $p$, digit by digit, each position either adds without overflow or produces a carry; a carry replaces a digit total of at least $p$ by that total minus $p$, and adds $1$ to the next position. So each carry lowers the digit sum by exactly $p-1$.

:::theorem thm-kummer | Kummer's theorem | Kummer's theorem
For a prime $p$ and $0\le k\le n$, $v_p\binom nk$ is the number of carries when $k$ and $n-k$ are added in base $p$.
:::

__Proof.__ With $c$ carries, $s_p(k)+s_p(n-k)-c(p-1)=s_p(n)$, by the paragraph above. Substitute into the digit formula. $\square$

For example $\binom{10}4$: in base $2$, $4=100_2$ and $6=110_2$; adding them carries once (in the $4$s place), so $v_2\binom{10}4=1$. Indeed $\binom{10}4=210$.

:::corollary cor-nocarry | When p does not divide a binomial coefficient | no-carry criterion
$p\nmid\binom nk$ exactly when every base-$p$ digit of $k$ is at most the corresponding digit of $n$. So row $n$ of Pascal's triangle has $\prod_j(d_j+1)$ entries not divisible by $p$, where the $d_j$ are the base-$p$ digits of $n$. In particular, row $n$ has $2^{s_2(n)}$ odd entries.
:::

__Proof.__ There is no carry exactly when the digits of $k$ and $n-k$ add to those of $n$ position by position, that is, when each digit of $k$ is at most the digit of $n$ there. Each digit of $k$ then has $d_j+1$ choices. $\square$

{{item:c-carry}}

{{item:ex-aime83}}

{{item:ex-oddrow}}

### Practice

{{item:p-columbus02}}

{{item:p-no3}}

{{item:p-pow2}}`
    },
    "N2.5.4": {
      body: String.raw`Factor first. $a^n-b^n=(a-b)\left(a^{n-1}+a^{n-2}b+\dots+b^{n-1}\right)$, and for even $n$ also $a^n-b^n=\left(a^{n/2}-b^{n/2}\right)\left(a^{n/2}+b^{n/2}\right)$. Often these factorizations alone settle the exponent, as in $13^4-11^4=(13-11)(13+11)\left(13^2+11^2\right)=2\cdot24\cdot290$, with $v_2=1+3+1=5$. When the exponent is large, a formula is needed, and it holds only under stated hypotheses.

:::lemma lem-ltestep | The two steps of lifting the exponent | ; lifting the exponent steps
Let $p$ be an odd prime and $a\ne b$ integers with $p\mid a-b$ and $p\nmid ab$.
1. If $p\nmid n$, then $v_p\left(a^n-b^n\right)=v_p(a-b)$.
2. $v_p\left(a^p-b^p\right)=v_p(a-b)+1$.
:::

__Proof.__ Let $S=a^{n-1}+a^{n-2}b+\dots+b^{n-1}$, so $a^n-b^n=(a-b)S$. Since $a\equiv b\pmod p$, each of the $n$ terms is $\equiv b^{n-1}$, so $S\equiv nb^{n-1}\pmod p$. In (1) this is nonzero, so $v_p(S)=0$.

In (2), write $a=b+t$ with $p\mid t$. Modulo $p^2$, $a^j\equiv b^j+jtb^{j-1}$ (the other terms of the binomial expansion contain $t^2$). So
$$\begin{aligned}S&=\sum_{j=0}^{p-1}a^jb^{p-1-j}\\&\equiv pb^{p-1}+tb^{p-2}\left(0+1+\dots+(p-1)\right)\\&=pb^{p-1}+tb^{p-2}\cdot\frac{p(p-1)}2\pmod{p^2}.\end{aligned}$$
Since $p$ is odd, $\frac{p-1}2$ is an integer, so the last term is a multiple of $tp$, hence of $p^2$. So $S\equiv pb^{p-1}\pmod{p^2}$, and $v_p(S)=1$. $\square$

:::theorem thm-lte | Lifting the exponent for odd primes | ; lifting the exponent
Let $p$ be an odd prime and $a\ne b$ integers with $p\mid a-b$ and $p\nmid ab$. Then for every $n\ge1$, $v_p\left(a^n-b^n\right)=v_p(a-b)+v_p(n)$.
:::

__Proof.__ Write $n=p^km$ with $p\nmid m$. Applying {{ref:lem-ltestep}} (2) $k$ times, to $a^{p^i}$ and $b^{p^i}$ (which still satisfy the hypotheses), raises the valuation by $1$ each time: $v_p\left(a^{p^k}-b^{p^k}\right)=v_p(a-b)+k$. Then part (1), with exponent $m$, changes nothing. $\square$

Each hypothesis matters. Without $p\mid a-b$ it fails ($v_5\left(3^4-1\right)=v_5(80)=1$, while the formula would give $0$); without $p\nmid ab$ it fails ($v_3\left(6^3-3^3\right)=v_3(189)=3$, not $v_3(3)+v_3(3)=2$); and for $p=2$ the step (2) fails ($v_2\left(3^2-1\right)=3$, not $2$). The even prime needs its own statement.

{{item:c-lte}}

:::theorem thm-lte2 | Lifting the exponent for p = 2 | ; lifting the exponent for 2
Let $a,b$ be odd with $a\ne\pm b$. If $n$ is odd, $v_2\left(a^n-b^n\right)=v_2(a-b)$. If $n$ is even,
$$\begin{aligned}v_2\left(a^n-b^n\right)&=v_2(a-b)+v_2(a+b)\\&\quad+v_2(n)-1.\end{aligned}$$
:::

__Proof.__ For odd $n$, $S$ is a sum of $n$ odd terms, so it is odd. For even $n=2^km$ with $m$ odd and $k\ge1$,
$$\begin{aligned}&a^{2^k}-b^{2^k}=(a-b)(a+b)\\&\qquad\cdot\left(a^2+b^2\right)\left(a^4+b^4\right)\cdots\left(a^{2^{k-1}}+b^{2^{k-1}}\right).\end{aligned}$$
An odd square is $\equiv1\pmod 8$, so every factor $a^{2^j}+b^{2^j}$ with $j\ge1$ is $\equiv2\pmod4$ and contributes exactly one $2$: that is $k-1$ more. The odd exponent $m$ then changes nothing. $\square$

{{item:ex-amc16}}

{{item:ex-nines}}

### Practice

{{item:p-chmmc18}}

{{item:p-amc14}}

{{item:p-v7}}

{{item:p-bmt20}}

{{item:p-mmaths14}}`
    },
    "N2.5.5": {
      body: String.raw`The tools of Sections N2.5.2 and N2.5.3 answer every question about the exponent of a prime in a ratio of factorials. One computation shows the whole method.

{{item:ex-ten}}

### Thresholds and comparisons

Many problems ask for the least $n$ with some divisibility, or for the largest power of a composite number. Both reduce to one prime at a time; for a composite divisor the binding prime is the one whose supply is smallest compared with the demand.

{{item:ex-aime10}}

### When a valuation is not enough

The valuations of the summands decide $v_p(a+b)$ only when they differ ({{ref:thm-valrules}}). For $v_p\left(n!+m!\right)$ with $n<m$, factor out $n!$: the remaining bracket $1+(n+1)\cdots m$ needs its own valuation, which can be large, as in {{ref:ex-amc17}}. A problem about the last nonzero digit, rather than the number of zeros, asks for a residue, not an exponent, and needs more than valuations.

{{item:c-sumq}}

### Practice

{{item:p-umd12}}

{{item:p-cayley}}

{{item:p-thresh}}`
    },
    "N2.5.6": {
      body: String.raw`Look at row $5$ of Pascal's triangle modulo $5$: $1,5,10,10,5,1\equiv1,0,0,0,0,1$. So $(1+x)^5\equiv1+x^5\pmod5$, coefficient by coefficient.

:::theorem thm-frosh | Interior binomial coefficients of a prime row | ; binomial coefficients of a prime row
For a prime $p$ and $0<k<p$, $p\mid\binom pk$. Consequently $(1+x)^p\equiv1+x^p$, and by induction $(1+x)^{p^i}\equiv1+x^{p^i}$, coefficient by coefficient modulo $p$.
:::

__Proof.__ $\binom pk=\frac{p!}{k!(p-k)!}$; the numerator has the factor $p$, and the denominator is a product of numbers below $p$. (By {{ref:thm-kummer}}: adding $k$ and $p-k$ in base $p$ carries once.) If $(1+x)^{p^i}\equiv1+x^{p^i}$, raising to the $p$th power and applying the first part with $x^{p^i}$ in place of $x$ gives the next case. $\square$

Kummer decides whether $p$ divides $\binom nk$. The next theorem gives the remainder.

:::theorem thm-lucas | Lucas's theorem | Lucas's theorem
Let $n=\sum_jn_jp^j$ and $k=\sum_jk_jp^j$ in base $p$. Then
$$\binom nk\equiv\prod_j\binom{n_j}{k_j}\pmod p,$$
where $\binom{n_j}{k_j}=0$ if $k_j>n_j$.
:::

__Proof.__ By {{ref:thm-frosh}}, $(1+x)^n=\prod_j\left((1+x)^{p^j}\right)^{n_j}\equiv\prod_j\left(1+x^{p^j}\right)^{n_j}$. On the right, expanding each factor picks a term $\binom{n_j}{k_j}x^{k_jp^j}$ with $0\le k_j\le n_j<p$, and the product has exponent $\sum_jk_jp^j$. By uniqueness of base-$p$ digits, exactly one choice of the $k_j$ gives the exponent $k$. Comparing coefficients of $x^k$ gives the theorem. $\square$

So $\binom{68}{12}\bmod5$: $68=233_5$ and $12=22_5$, giving $\binom20\binom32\binom32=9\equiv4$. The zero case is {{ref:cor-nocarry}} again; for odd entries ($p=2$) every factor is $0$ or $1$, which draws Pascal's triangle modulo $2$ ({{ref:fig:pascal2}}).

{{fig:pascal2}}

{{item:c-lucas}}

Kummer and Lucas answer different questions. Kummer gives the exact power of $p$, which a residue modulo $p$ cannot show beyond "zero or not"; Lucas gives the residue, which the power of $p$ cannot show when the power is $0$.

{{item:ex-lehigh15}}

{{item:ex-arml14}}

### Practice

{{item:p-lucas}}

{{item:p-gimy23}}

{{item:p-row50}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Valuations add over products, and over sums they give the smaller value when the two differ ({{ref:thm-valrules}}). Factorials: $v_p(n!)=\sum\left\lfloor n/p^i\right\rfloor=\frac{n-s_p(n)}{p-1}$ ({{ref:thm-legendre}}, {{ref:cor-digits}}). Binomial coefficients: $v_p\binom nk$ counts carries in base $p$ ({{ref:thm-kummer}}), and $\binom nk\bmod p$ is a product of digit binomials ({{ref:thm-lucas}}). Differences of powers: $v_p\left(a^n-b^n\right)=v_p(a-b)+v_p(n)$ for odd $p\mid a-b$, $p\nmid ab$ ({{ref:thm-lte}}), with a separate formula for $p=2$ ({{ref:thm-lte2}}).

### Signals to look for

- "Ends in how many zeros", "largest power dividing": one prime at a time, then the minimum.
- A sum of factorials or of powers: factor out the smallest, and compare valuations.
- A binomial coefficient and a prime: Kummer for the exponent, Lucas for the remainder; both need $n$ and $k$ in base $p$.
- "How many odd entries" or "not divisible by $p$" in a row: $\prod(d_j+1)$.
- $a^n-b^n$ with a large $n$: check the hypotheses, then lift the exponent; for $p=2$ use the even formula.

### Where this goes next

Chapter N2.6 turns from exponents to residues of squares. Lucas's theorem returns in Section C3.6.4, for reducing polynomials modulo a prime.

### Reference cards

- [[p-adic-valuation]] The exponent of a prime in a number, over products and sums.
- [[legendres-formula]] The exponent of $p$ in $n!$.
- [[trailing-zeros]] The number of zeros at the end of $n!$.
- [[kummers-theorem]] The exponent of $p$ in $\binom nk$, as a count of carries in base $p$.
- [[lte]] The exponent of $p$ in $a^n-b^n$.
- [[lucas-theorem]] $\binom nk$ modulo $p$, from the base-$p$ digits.`
  },
  items: {
    "c-lucas": {
      kind: "checkpoint",
      q: String.raw`Find the remainder when $\binom{13}6$ is divided by $5$.`,
      answer: "1",
      solution: String.raw`In base $5$, $13=23_5$ and $6=11_5$. So $\binom{13}6\equiv\binom21\binom31=6\equiv1\pmod5$. Check: $\binom{13}6=1716$.`
    },
    "c-lte": {
      kind: "checkpoint",
      q: String.raw`For which expression can you apply {{ref:thm-lte}} directly with $p=5$, using the bases and the exponent exactly as written?`,
      choices: [String.raw`$7^{10}-2^{10}$`, String.raw`$8^{10}-2^{10}$`, String.raw`$10^{10}-5^{10}$`, String.raw`$6^{10}+1$`],
      answer: "A",
      solution: String.raw`In (A), $5\mid7-2$ and $5\nmid7\cdot2$, so $v_5\left(7^{10}-2^{10}\right)=v_5(5)+v_5(10)=2$. In (B), $5\nmid8-2$, so the theorem does not apply as written. It does after regrouping: $8^{10}-2^{10}=64^5-4^5$, and $5\mid64-4$. In (C), $5$ divides both numbers. In (D) the sign is wrong: $6^{10}+1$ is not of the form $6^{10}-b^{10}$ for an integer $b$.`
    },
    "open-5": {
      kind: "checkpoint",
      q: String.raw`What is the largest $e$ such that $5^e$ divides $30!=1\cdot2\cdots30$?`,
      answer: "7",
      solution: String.raw`The factors divisible by $5$ are $5,10,15,20,25,30$, and $25=5^2$ contributes two fives. So $e=6+1=7$.`
    },
    "c-vsum": {
      kind: "checkpoint",
      q: String.raw`Find $v_2(48+40)$ without adding.`,
      answer: "3",
      solution: String.raw`$v_2(48)=4$ and $v_2(40)=3$ differ, so $v_2(48+40)=3$ by {{ref:thm-valrules}}. Check: $88=8\cdot11$.`
    },
    "ex-amc17": {
      kind: "example", slug: "2017-amc-8-19",
      title: "Factor out the smallest factorial",
      solution: String.raw`The three terms have the same $v_5$, so the sum rule gives only a lower bound. Factor out $98!$:
$$\begin{aligned}98!+99!+100!&=98!\,(1+99+99\cdot100)\\&=98!\cdot10{,}000=98!\cdot2^4\cdot5^4.\end{aligned}$$
$98!$ contains $19$ multiples of $5$ and $3$ multiples of $25$, so $v_5(98!)=22$, and the total is $22+4=26$. Choice (D).`
    },
    "ex-amc09": {
      kind: "example", slug: "2009-amc-10a-25",
      title: "Equal valuations need a closer look",
      solution: String.raw`$I_k=10^{k+2}+64=2^{k+2}5^{k+2}+2^6$. The two terms have $v_2$ equal to $k+2$ and $6$.
- If $k+2<6$, that is $k\le3$: $N(k)=k+2\le5$.
- If $k+2>6$, that is $k\ge5$: $N(k)=6$.
- If $k=4$, the valuations tie: $I_4=2^6\left(5^6+1\right)$, and $5^6+1=15{,}626=2\cdot7{,}813$, so $N(4)=7$.

The maximum is $7$, choice (B). It comes exactly from the case the sum rule leaves open.`
    },
    "p-ajhsme91": {
      kind: "practice", slug: "1991-ajhsme-13",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The product is $25^7\cdot8^3=5^{14}\cdot2^9$, so it ends in $\min(9,14)=9$ zeros. Choice (C).`
    },
    "p-lehigh05": {
      kind: "practice", slug: "2005-lehigh-math-contest-25",
      answer: "24", prompt: "Enter the number.",
      solution: String.raw`$v_5(100!)=20+4=24$ and $v_2(100!)>24$, so $100!$ ends in $24$ zeros; $100^{100}$ ends in $200$. For both $p=2$ and $p=5$ the two terms have unequal valuations, so by {{ref:thm-valrules}} the difference has $v_5=24$ and $v_2=v_2(100!)=97$. It ends in $24$ zeros.`
    },
    "p-amc19": {
      kind: "practice", slug: "2019-amc-10a-2",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$15!$ contains $3$ fives and many twos, so $1000\mid15!$; and $1000\mid20!$. So $1000$ divides the difference, whose hundreds digit is $0$. Choice (A).`
    },
    "p-equal": {
      kind: "practice",
      problem: String.raw`Find $v_2\left(3\cdot2^{10}+5\cdot2^{10}\right)$.`,
      answer: "13",
      solution: String.raw`The valuations tie at $10$, so factor: $2^{10}(3+5)=2^{13}$. The answer is $13$, more than the minimum.`
    },
    "c-leg": {
      kind: "checkpoint",
      q: String.raw`Compute $v_3(100!)$.`,
      answer: "48",
      solution: String.raw`$\left\lfloor\frac{100}3\right\rfloor+\left\lfloor\frac{100}9\right\rfloor+\left\lfloor\frac{100}{27}\right\rfloor+\left\lfloor\frac{100}{81}\right\rfloor=33+11+3+1=48$. By digits: $100=10201_3$, $\frac{100-4}2=48$.`
    },
    "ex-pumac08": {
      kind: "example", slug: "2008-pumac-division-a-number-theory-1",
      title: "Zeros of a large factorial",
      solution: String.raw`The zeros number $\min\big(v_2(792!),v_5(792!)\big)=v_5(792!)$, since there are far more twos. By {{ref:thm-legendre}},
$$v_5(792!)=158+31+6+1=196.$$
Check by digits: $792=11132_5$ has digit sum $8$, and $\frac{792-8}4=196$.`
    },
    "ex-hmmt03": {
      kind: "example", slug: "2003-hmmt-february-algebra-3",
      title: "The least factorial with a given number of zeros",
      solution: String.raw`We need the least $n$ with $v_5(n!)=290$ (twos are plentiful). Since $v_5(n!)=\frac{n-s_5(n)}4$, $n$ is a little more than $4\cdot290=1160$. Try $n=1160$: $232+46+9+1=288$. Each further multiple of $5$ adds at least one: $n=1165$ gives $289$ and $n=1170$ gives $290$ (neither $1165$ nor $1170$ is a multiple of $25$). Since $v_5(n!)$ only changes at multiples of $5$, the least $n$ is $1170$.`
    },
    "p-lehigh26": {
      kind: "practice", slug: "2026-lehigh-math-contest-5",
      answer: "505", prompt: "Enter the number.",
      solution: String.raw`$v_5(2026!)=405+81+16+3=505$, and $v_2$ is larger.`
    },
    "p-lehigh11": {
      kind: "practice", slug: "2011-lehigh-math-contest-14",
      answer: "4", prompt: "Enter $n$.",
      solution: String.raw`$80^n=2^{4n}5^n$. $v_2(20!)=10+5+2+1=18$ allows $4n\le18$, so $n\le4$; $v_5(20!)=4$ allows $n\le4$. So $n=4$.`
    },
    "p-smt21": {
      kind: "practice", slug: "2021-smt-general-8",
      answer: "335", prompt: "Enter $n$.",
      solution: String.raw`$v_7(2020!)=288+41+5=334$, so $7^{334}\mid2020!$ but $7^{335}\nmid2020!$. The answer is $335$.`
    },
    "p-hmmt01": {
      kind: "practice", slug: "2001-hmmt-february-algebra-3",
      answer: "32", prompt: "Enter the number.",
      solution: String.raw`$24^k=2^{3k}3^k$. $v_2(100!)=97$ allows $k\le32$, and $v_3(100!)=48$ allows $k\le48$. So $24^{32}$ is the largest power: $32$ times.`
    },
    "p-amc26": {
      kind: "practice", slug: "2026-amc-10b-18",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2025=3^4\cdot5^2$. $v_3(2026!)=675+225+75+25+8+2=1010$, allowing $4n\le1010$, $n\le252$; $v_5(2026!)=405+81+16+3=505$, allowing $2n\le505$, $n\le252$. So $2025^{252}$ divides and $2025^{253}$ does not. Choice (C).`
    },
    "p-pumac14": {
      kind: "practice", slug: "2014-pumac-division-a-number-theory-3",
      answer: "616", prompt: "Enter the number, written in base 9.",
      solution: String.raw`Zeros in base $9$ count the factors $9=3^2$: the answer is $\left\lfloor\frac{v_3(2014!)}2\right\rfloor$. By {{ref:thm-legendre}}, $v_3(2014!)=671+223+74+24+8+2=1002$, so there are $501$ zeros. In base $9$, $501=6\cdot81+1\cdot9+6=616_9$.`
    },
    "p-aime06": {
      kind: "practice", slug: "2006-aime-ii-3",
      answer: "49", prompt: "Enter $k$.",
      solution: String.raw`The odd numbers up to $199$ have product $P=\dfrac{200!}{2\cdot4\cdots200}=\dfrac{200!}{2^{100}\cdot100!}$. So $v_3(P)=v_3(200!)-v_3(100!)=(66+22+7+2)-(33+11+3+1)=97-48=49$.`
    },
    "c-carry": {
      kind: "checkpoint",
      q: String.raw`How many carries occur when $50$ and $50$ are added in base $3$, and so what is $v_3\binom{100}{50}$?`,
      answer: "4",
      solution: String.raw`$50=1212_3$. Adding: $2+2=11_3$ (carry), $1+1+1=10_3$ (carry), $2+2+1=12_3$ (carry), $1+1+1=10_3$ (carry). Four carries, giving $100=10201_3$, so $v_3\binom{100}{50}=4$.`
    },
    "ex-aime83": {
      kind: "example", slug: "1983-aime-8",
      title: "Which primes divide a central binomial coefficient",
      solution: String.raw`By {{ref:thm-valrules}}, $v_p\binom{200}{100}=v_p(200!)-2v_p(100!)$. Start from the largest two-digit primes. For $p\ge17$, $p^2>200$, so only the first term of {{ref:thm-legendre}} survives: $v_p\binom{200}{100}=\left\lfloor\frac{200}p\right\rfloor-2\left\lfloor\frac{100}p\right\rfloor$.

For $p=67,71,\dots,97$ this is $2-2\cdot1=0$. For $p=61$ it is $3-2\cdot1=1$. So the largest two-digit prime factor is $61$.

Kummer says the same: in base $61$, $100$ has digits $1,39$, and adding $39+39\ge61$ carries once.`
    },
    "ex-oddrow": {
      kind: "example",
      title: "Odd entries in a row of Pascal's triangle",
      problem: String.raw`How many of $\binom{100}0,\binom{100}1,\dots,\binom{100}{100}$ are odd?`,
      solution: String.raw`$100=1100100_2$ has three $1$s. By {{ref:cor-nocarry}}, $\binom{100}k$ is odd exactly when the binary digits of $k$ sit inside those of $100$, that is, $k$ is a sum of some of $64$, $32$ and $4$. There are $2^3=8$ such $k$.

So only $8$ of the $101$ entries are odd, while every entry of rows $1$ and $3$ is odd.`
    },
    "p-columbus02": {
      kind: "practice", slug: "2002-columbus-state-tournament-13",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The first row shown is $1$, which is $\binom00$, so the ninth row is row $8$. Since $8=1000_2$, it has $2^1=2$ odd entries (the two $1$s). Choice (a).`
    },
    "p-no3": {
      kind: "practice",
      problem: String.raw`For how many $k$ with $0\le k\le100$ is $\binom{100}k$ not divisible by $3$?`,
      answer: "12",
      solution: String.raw`$100=10201_3$, so by {{ref:cor-nocarry}} the count is $(1+1)(0+1)(2+1)(0+1)(1+1)=12$.`
    },
    "p-pow2": {
      kind: "practice",
      problem: String.raw`Find $v_2\binom{64}{24}$.`,
      answer: "3",
      solution: String.raw`In base $2$, $24=11000_2$ and $40=101000_2$. Adding $011000+101000$: no carry in the last three places; $1+1=10$ in the $8$s place (carry), then $1+0+1=10$ in the $16$s place (carry), then $0+1+1=10$ in the $32$s place (carry). Three carries, so $v_2\binom{64}{24}=3$.`
    },
    "ex-amc16": {
      kind: "example", slug: "2016-amc-8-15",
      title: "Factoring a difference of fourth powers",
      solution: String.raw`$13^4-11^4=(13-11)(13+11)\left(13^2+11^2\right)=2\cdot24\cdot290$, with $v_2=1+3+1=5$. By {{ref:thm-lte2}} directly: $v_2(2)+v_2(24)+v_2(4)-1=1+3+2-1=5$. The answer is $2^5=32$, choice (C).`
    },
    "ex-nines": {
      kind: "example",
      title: "Threes in a repunit",
      problem: String.raw`The number $999\ldots9$ has $81$ nines. Find the largest power of $3$ dividing it.`,
      solution: String.raw`The number is $10^{81}-1$. With $a=10$, $b=1$ and $p=3$: $3\mid10-1$ and $3\nmid10$, so {{ref:thm-lte}} applies:
$$v_3\left(10^{81}-1\right)=v_3(9)+v_3(81)=2+4=6.$$
So $3^6$ is the largest power. The hypothesis $p\mid a-b$ was what made $10^{81}-1$ the right form: the formula is for $a^n-b^n$, not for $a^n+b^n$ or $a^n-c$.`
    },
    "p-amc14": {
      kind: "practice", slug: "2014-amc-10b-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$4^{501}=2^{1002}$, so the number is $2^{1002}\left(5^{1002}-1\right)$. By {{ref:thm-lte2}}, $v_2\left(5^{1002}-1\right)=v_2(4)+v_2(6)+v_2(1002)-1=2+1+1-1=3$. Total $1005$: choice (D).`
    },
    "p-chmmc18": {
      kind: "practice", slug: "2018-chmmc-individual-3",
      answer: "2", prompt: "Enter $a$.",
      solution: String.raw`$3^{2^{2018}}+3=3\left(3^{2^{2018}-1}+1\right)$, and the exponent $2^{2018}-1$ is odd. An odd power of $3$ is $\equiv3\pmod8$, so the bracket is $\equiv4\pmod8$, and $a=2$.`
    },
    "p-v7": {
      kind: "practice",
      problem: String.raw`Find $v_7\left(2^{42}-1\right)$.`,
      answer: "2",
      solution: String.raw`$2^{42}-1=8^{14}-1$, and $7\mid8-1$. By {{ref:thm-lte}}, $v_7=v_7(7)+v_7(14)=1+1=2$. (Applying the theorem to $2^{42}-1^{42}$ directly is not allowed: $7\nmid2-1$.)`
    },
    "p-mmaths14": {
      kind: "practice", slug: "2014-mmaths-individual-10",
      answer: "509", prompt: "Enter $n$.",
      hints: [String.raw`For odd $a$, what is the smallest possible value of $v_2\left(a^{2^n}-1\right)$?`],
      solution: String.raw`The denominator is $4^{256}=2^{512}$. For odd $a\ne\pm1$, {{ref:thm-lte2}} gives $v_2\left(a^{2^n}-1\right)=v_2(a-1)+v_2(a+1)+n-1$. One of $a\pm1$ is $\equiv2\pmod4$ and the other is a multiple of $4$, so this is at least $1+2+n-1=n+2$, with equality for $a=3$. So some odd $a$ gives a non-integer exactly when $n+2<512$, and the largest such $n$ is $509$.`
    },
    "p-bmt20": {
      kind: "practice", slug: "2020-bmt-discrete-math-6",
      answer: "2", prompt: "Enter $k$.",
      solution: String.raw`All nonempty subsets number $2^{2020}-1$; those with maximum at most $1000$ number $2^{1000}-1$. So $N=2^{2020}-2^{1000}=2^{1000}\left(4^{510}-1\right)$. By {{ref:thm-lte}} with $3\mid4-1$, $v_3=v_3(3)+v_3(510)=1+1=2$.`
    },
    "ex-ten": {
      kind: "example",
      title: "A factorial ratio, three ways",
      problem: String.raw`Find $v_2(10!)$ and $v_2\binom{10}4$.`,
      solution: String.raw`__Legendre.__ $v_2(10!)=5+2+1=8$, $v_2(4!)=2+1=3$, $v_2(6!)=3+1=4$. So $v_2\binom{10}4=8-3-4=1$.

__Digits.__ $10=1010_2$, $4=100_2$, $6=110_2$ have digit sums $2,1,2$, so $v_2\binom{10}4=1+2-2=1$, and $v_2(10!)=10-2=8$.

__Carries.__ $100_2+110_2$ carries once (in the $4$s place).

All three agree, and the carry count needs no factorial at all. The digit form is the fastest when $n$ is large; the floor sums are the safest when a ratio has many factorials.`
    },
    "ex-aime10": {
      kind: "example", slug: "2010-aime-ii-3",
      title: "A product of differences",
      solution: String.raw`The difference $d=b-a$ takes each value $1\le d\le19$ exactly $20-d$ times. So
$$K=\prod_{d=1}^{19}d^{20-d}=1!\cdot2!\cdots19!,$$
since $d$ appears in $k!$ for the $20-d$ values $k=d,\dots,19$. Then
$$v_2(K)=\sum_{k=1}^{19}v_2(k!)=\sum_{d=1}^{19}(20-d)\,v_2(d).$$
The even $d$ contribute $18\cdot1+16\cdot2+14\cdot1+12\cdot3+10\cdot1+8\cdot2+6\cdot1+4\cdot4+2\cdot1=150$. So $n=150$.`
    },
    "c-sumq": {
      kind: "checkpoint",
      q: String.raw`Which of these can be found from $v_5(a)$ and $v_5(b)$ alone, without knowing more about $a$ and $b$?`,
      choices: [String.raw`$v_5(a+b)$ when $v_5(a)=v_5(b)$`, String.raw`$v_5(ab)$`, String.raw`The last nonzero digit of $ab$`, String.raw`$v_5(a-b)$ when $v_5(a)=v_5(b)$`],
      answer: "B",
      solution: String.raw`$v_5(ab)=v_5(a)+v_5(b)$ always. With equal valuations, $v_5(a\pm b)$ can be anything from the common value up ($5+10$ against $5+20$). A last nonzero digit is a residue, which valuations do not see.`
    },
    "p-cayley": {
      kind: "practice", slug: "2018-cayley-contest-22",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$36^x25^y=2^{2x}3^{2x}5^{2y}$. $v_2(30!)=26$, $v_3(30!)=14$, $v_5(30!)=7$. So $2x\le14$, $x\le7$, and $2y\le7$, $y\le3$. The maximum of $x+y$ is $10$: choice (A).`
    },
    "p-umd12": {
      kind: "practice", slug: "2012-umd-hsmc-part-i-22",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$18^n=2^n3^{2n}$. $v_3(100!)=48$ allows $n\le24$, and $v_2(100!)=97$ allows more. So $18^{24}$ divides and $18^{25}$ does not: $n=25$, choice (B).`
    },
    "p-thresh": {
      kind: "practice",
      problem: String.raw`Find the least $n$ such that $3^{10}\mid n!$.`,
      answer: "24",
      solution: String.raw`$v_3(n!)$ changes only at multiples of $3$. $v_3(21!)=7+2=9$, and $22!,23!$ add nothing; $v_3(24!)=8+2=10$. So $n=24$.`
    },
    "ex-lehigh15": {
      kind: "example", slug: "2015-lehigh-math-contest-31",
      title: "Odd coefficients of a binomial power",
      solution: String.raw`The coefficients are $\binom{2000}k$. In base $2$, $2000=11111010000_2$, which has six $1$s. By {{ref:thm-lucas}} with $p=2$, $\binom{2000}k\equiv\prod\binom{n_j}{k_j}$, which is $1$ when every binary digit of $k$ is at most that of $2000$ and $0$ otherwise. So the odd coefficients number $2^6=64$.`
    },
    "ex-arml14": {
      kind: "example", slug: "2014-arml-individual-9",
      title: "The last multiple of 7 in a row",
      solution: String.raw`$1000=2626_7$. By {{ref:thm-lucas}}, $7\nmid\binom{1000}k$ exactly when the base-$7$ digits of $k$ are at most $2,6,2,6$. We want the largest $k\le1000$ with some digit too large. A digit can only be too large in a position where $1000$ has a $2$, the $343$s or the $7$s place.

Any $k$ from $2600_7$ to $2626_7$ has $7$s digit at most $2$ and all other digits allowed, so it fails. Below that, the largest $k$ with $7$s digit at least $3$ is $2566_7=686+245+42+6=979$. The answer is $979$.`
    },
    "p-lucas": {
      kind: "practice",
      problem: String.raw`Find the remainder when $\binom{68}{12}$ is divided by $5$.`,
      answer: "4",
      solution: String.raw`$68=233_5$ and $12=022_5$, so $\binom{68}{12}\equiv\binom20\binom32\binom32=9\equiv4\pmod5$.`
    },
    "p-gimy23": {
      kind: "practice", slug: "2023-girls-in-math-at-yale-individual-7",
      answer: "240", prompt: "Enter the sum.",
      hints: [String.raw`Modulo $2$, what is $(f+g)^2$? How is $24$ built from powers of $2$?`],
      solution: String.raw`Modulo $2$, $(f+g)^2\equiv f^2+g^2$ (the middle term $2fg$ vanishes), so $\left(x^3+x+1\right)^{2^i}\equiv x^{3\cdot2^i}+x^{2^i}+1$. With $24=16+8$,
$$\left(x^3+x+1\right)^{24}\equiv\left(x^{48}+x^{16}+1\right)\left(x^{24}+x^8+1\right).$$
The nine products have exponents $72,56,48,40,24,16,24,8,0$; the two $x^{24}$ cancel modulo $2$. The odd coefficients sit at $72,56,48,40,16,8,0$, with exponent sum $240$.`
    },
    "p-row50": {
      kind: "practice",
      problem: String.raw`How many of $\binom{50}0,\dots,\binom{50}{50}$ are odd?`,
      answer: "8",
      solution: String.raw`$50=110010_2$ has three $1$s, so $2^3=8$.`
    },
    "r-v5": {
      kind: "practice",
      problem: String.raw`How many zeros does $1{,}000!$ end with?`,
      answer: "249",
      solution: String.raw`$200+40+8+1=249$.`
    },
    "r-base12": {
      kind: "practice",
      problem: String.raw`How many zeros does $1000!$ end with when written in base $12$?`,
      answer: "497",
      solution: String.raw`$12=2^2\cdot3$. $v_2(1000!)=1000-6=994$ (digit sum of $1000$ in base $2$ is $6$) allows $497$ factors $4$; $v_3(1000!)=333+111+37+12+4+1=498$. The answer is $\min(497,498)=497$.`
    },
    "r-c100": {
      kind: "practice",
      problem: String.raw`Find $v_2\binom{100}{50}$.`,
      answer: "3",
      solution: String.raw`$50=110010_2$ has digit sum $3$; adding $50+50$ in base $2$ carries once for each $1$, so there are $3$ carries. (In general $v_2\binom{2n}n=s_2(n)$.)`
    },
    "r-lte3": {
      kind: "practice",
      problem: String.raw`Find $v_3\left(2^{54}-1\right)$.`,
      answer: "4",
      solution: String.raw`$2^{54}-1=4^{27}-1$ with $3\mid4-1$, so $v_3=v_3(3)+v_3(27)=1+3=4$.`
    },
    "r-odd16": {
      kind: "practice",
      problem: String.raw`How many odd numbers are there in rows $0$ to $15$ of Pascal's triangle, together?`,
      answer: "81",
      solution: String.raw`Row $n$ has $2^{s_2(n)}$ odd entries ({{ref:fig:r-odd16}}). As $n$ runs over the $4$-digit binary strings, $\sum2^{s_2(n)}=\prod_{4\text{ digits}}\left(2^0+2^1\right)=3^4=81$.

{{fig:r-odd16}}`
    },
    "r-amc06": {
      kind: "practice", slug: "2006-amc-12b-22",
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`Which prime is scarcer in $a!\,b!\,c!$? How small can $\left\lfloor\frac a{5^i}\right\rfloor+\left\lfloor\frac b{5^i}\right\rfloor+\left\lfloor\frac c{5^i}\right\rfloor$ be when $a+b+c=2006$?`],
      solution: String.raw`Twos are plentiful, so $n=v_5(a!)+v_5(b!)+v_5(c!)$. By {{ref:thm-legendre}} this is a sum over $i$ of $\left\lfloor\frac a{5^i}\right\rfloor+\left\lfloor\frac b{5^i}\right\rfloor+\left\lfloor\frac c{5^i}\right\rfloor$. Each floor loses less than $1$, so this integer is greater than $\frac{2006}{5^i}-3$, and since $\frac{2006}{5^i}$ is never an integer it is at least $\left\lfloor\frac{2006}{5^i}\right\rfloor-2$. For $i=1,2,3,4$ that gives $399$, $78$, $14$ and $1$, so $n\ge492$.

The bound is reached when $a$ and $b$ lose as much as possible in every place: $a=b=624=4444_5$ and $c=758$. Then $v_5(624!)=124+24+4=152$ twice and $v_5(758!)=151+30+6+1=188$, a total of $492$. Choice (B).`
    },
    "r-amc15": {
      kind: "practice", slug: "2015-amc-10b-23",
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`$v_5\big((2n)!\big)$ is close to $2v_5(n!)$. How can it be close to $3v_5(n!)$?`],
      solution: String.raw`By {{ref:cor-digits}}, $v_5(n!)=\frac{n-s_5(n)}4$ and $v_5\big((2n)!\big)=\frac{2n-s_5(2n)}4$. The condition $3k$ becomes
$$\begin{gathered}2n-s_5(2n)=3n-3s_5(n),\\n=3s_5(n)-s_5(2n).\end{gathered}$$
So $n\le3s_5(n)$. A number below $125$ has at most three base-$5$ digits, so $s_5(n)\le12$ and $n\le36$; a larger $n$ is too big for its digit sum. Checking $n=5$ to $36$ directly, the condition holds only for $n=8,9,13,14$: $8!$ and $9!$ end in $1$ zero while $16!$ and $18!$ end in $3$, and $13!$ and $14!$ end in $2$ while $26!$ and $28!$ end in $6$. Their sum is $44$, with digit sum $8$. Choice (B).`
    },
    "r-aime06": {
      kind: "practice", slug: "2006-aime-i-4",
      answer: "124", prompt: "Enter the remainder.",
      hints: [String.raw`$N=\sum_{k=1}^{100}v_5(k!)$. In how many of these factorials does a given number $d$ appear as a factor?`],
      solution: String.raw`$N=\sum_{k=1}^{100}v_5(k!)=\sum_{d=1}^{100}(101-d)\,v_5(d)$, since $d$ is a factor of $k!$ for $k=d,\dots,100$. Over the multiples of $5$, $\sum(101-d)=96+91+\dots+1=970$; over the multiples of $25$ (counted once more), $76+51+26+1=154$. So $N=1124$, and the remainder is $124$.`
    },
    "r-lehigh15": {
      kind: "practice", slug: "2015-lehigh-math-contest-29",
      answer: "3", prompt: "Enter $n$.",
      hints: [String.raw`Which terms $\frac1i$ have the most threes in the denominator, and what is their sum?`],
      solution: String.raw`$\frac1i$ has $v_3=-v_3(i)$. The smallest, $-4$, comes from $i=81$ and $162$: $\frac1{81}+\frac1{162}=\frac3{162}=\frac1{54}$, with $v_3=-3$. The terms with $v_3(i)=3$ are $i=27,54,108,135$: $\frac1{27}\left(1+\frac12+\frac14+\frac15\right)=\frac1{27}\cdot\frac{39}{20}=\frac{13}{180}$, with $v_3=-2$. All other terms have $v_3\ge-2$. So the sum is $\frac1{54}$ plus terms with $v_3\ge-2$, and by {{ref:thm-valrules}} its valuation is exactly $-3$: $n=3$.`
    },
    "r-pumac13": {
      kind: "practice", slug: "2013-pumac-division-b-number-theory-4",
      answer: "8128", prompt: "Enter $n$.",
      hints: [String.raw`$\binom n4=\frac{n(n-1)(n-2)(n-3)}{24}$. Where can the factors $5^4$ come from?`],
      solution: String.raw`We need $v_5$ and $v_2$ of $\binom n4=\frac{n(n-1)(n-2)(n-3)}{24}$ to be at least $4$. Among four consecutive numbers at most one is a multiple of $5$, so $625$ divides one of $n,n-1,n-2,n-3$. Similarly $2^{4+3}=2^7$ must divide the product, and at most two of the four are even, one of them $\equiv2\pmod4$; so $2^6$ divides the other even one.

So some $m\in\{n,\dots,n-3\}$ is a multiple of $625$ and some $m'$ within $3$ of it is a multiple of $64$. Searching the multiples of $625$: $625\cdot13=8125$, and $8128=64\cdot127$ is $3$ away. Then $\binom{8128}4$ has $v_5=4$ and $v_2=6+1-3=4$ ($8126$ contributes one $2$). Smaller multiples of $625$ have no multiple of $64$ within $3$: $625k\equiv-15k\pmod{64}$, and for $k=1,\dots,12$ the remainders of $15k$ are $15,30,45,60,11,26,41,56,7,22,37,52$, none within $3$ of $0$ or $64$. So $n=8128$.`
    },
    "ch-aime20": {
      kind: "practice", slug: "2020-aime-i-12",
      answer: "270", prompt: "Enter the number of divisors.",
      hints: [String.raw`$149-2=147=3\cdot7^2$. Modulo $5$, when is $149^n\equiv2^n$?`],
      solution: String.raw`Treat each prime separately.

__$p=3$ and $p=7$.__ $149-2=147=3\cdot7^2$, so {{ref:thm-lte}} applies: $v_3=1+v_3(n)\ge3$ needs $9\mid n$, and $v_7=2+v_7(n)\ge7$ needs $7^5\mid n$.

__$p=5$.__ $5\nmid147$. Modulo $5$, $149\equiv4\equiv2\cdot2$, so $149^n\equiv2^n$ needs $2^n\equiv1$, that is $4\mid n$. Write $n=4m$; then $149^4-2^4=492{,}884{,}385$ has $v_5=1$, and $v_5\left(\left(149^4\right)^m-\left(2^4\right)^m\right)=1+v_5(m)\ge5$ needs $5^4\mid m$.

So $n=\operatorname{lcm}\left(9,7^5,4\cdot5^4\right)=2^2\cdot3^2\cdot5^4\cdot7^5$, with $3\cdot3\cdot5\cdot6=270$ divisors.`
    },
    "ch-pumac12": {
      kind: "practice", slug: "2012-pumac-division-a-number-theory-6",
      answer: "2012", prompt: "Enter $k$.",
      hints: [String.raw`What common factor do $p_n$ and $p_{n-1}$ share, and what is the base modulo the prime $2011$?`],
      solution: String.raw`$2011$ is prime and $2012\equiv1$. For $n\ge3$,
$$p_n-p_{n-1}=2012^{p_{n-2}}\left(2012^{p_{n-1}-p_{n-2}}-1\right),$$
and by {{ref:thm-lte}} with $a=2012$, $b=1$: $v_{2011}(p_n-p_{n-1})=1+v_{2011}(p_{n-1}-p_{n-2})$. At the start, $p_2-p_1=2012\left(2012^{2011}-1\right)$ has $v_{2011}=1+v_{2011}(2011)=2$. So $v_{2011}(p_n-p_{n-1})=n$, and $k=2012$.`
    },
    "ch-pumac08": {
      kind: "practice", slug: "2008-pumac-division-a-number-theory-3",
      answer: "2009", prompt: "Enter $n$.",
      hints: [String.raw`The bases are one less and one more than the number that appears in both exponents, and the exponents are odd. How close is each term to $1$ or $-1$, prime by prime in that number?`],
      solution: String.raw`$2009=7^2\cdot41$. With $x=2009$, $E=2009^{2008}$ and $F=2009^{2010}$ (both odd),
$$\begin{aligned}2008^F+2010^E&=(1+x)^E-(1-x)^F\\&=\left[(1+x)^E-1\right]\\&\qquad-\left[(1-x)^F-1\right].\end{aligned}$$
For $p=41$: by {{ref:thm-lte}}, the first bracket has $v_{41}=v_{41}(x)+v_{41}(E)=1+2008$ and the second $1+2010$. They differ, so the sum has $v_{41}=2009$ ({{ref:thm-valrules}}).

For $p=7$: $v_7(x)=2$, so the brackets have $v_7=2+2\cdot2008=4018$ and $2+2\cdot2010=4022$, and the sum has $v_7=4018=2\cdot2009$.

So $2009^n=7^{2n}41^n$ divides exactly when $n\le2009$: $n=2009$.`
    },
    "ch-hmmt03": {
      kind: "practice", slug: "2003-hmmt-february-algebra-9",
      answer: "990", prompt: "Enter the number.",
      hints: [String.raw`How many factors of $2$ does $\binom{2n}n$ have, and what happens when $n+n$ is added in base $2$?`],
      solution: String.raw`Adding $n+n$ in base $2$ carries once for every $1$ digit of $n$, so $v_2\binom{2n}n=s_2(n)$ by {{ref:thm-kummer}}. Then $\frac12\binom{2n}n$ is even exactly when $s_2(n)\ge2$, that is, when $n$ is not a power of $2$. There are $10$ powers of $2$ from $1$ to $512$, so the answer is $1000-10=990$.`
    },
    "ch-smt25": {
      kind: "practice", slug: "2025-smt-discrete-6",
      answer: "2024", prompt: "Enter the sum.",
      hints: [String.raw`With $n=23a+b$ and $0\le b\le22$, what are the base-$23$ digits of $n$ and of $20$?`],
      solution: String.raw`$20$ is a single digit in base $23$. With $n=23a+b$, {{ref:thm-lucas}} gives $\binom n{20}\equiv\binom a0\binom b{20}=\binom b{20}$, which is $0$ unless $b\in\{20,21,22\}$, where it is $1$, $21$ and $\binom{22}{20}=231\equiv1$. Each $a$ contributes $1+21+1=23$.

From $20$ to $2023$, the $n$ with $b\ge20$ are $23a+20,23a+21,23a+22$ for $a=0,\dots,87$ (the last is $2001+22=2023$). So the sum is $88\cdot23=2024$.`
    },
    "ch-aime92": {
      kind: "practice", slug: "1992-aime-15",
      answer: "396", prompt: "Enter the number.",
      hints: [String.raw`Where does the number of zeros of $m!$ change, and how many values does it skip when it does?`],
      solution: String.raw`Let $f(m)=v_5(m!)$, the number of zeros. It is constant between multiples of $5$ and strictly increases at each multiple of $5$, so the values it takes are $f(5),f(10),\dots$, one new value per multiple of $5$.

$f(7975)=1595+319+63+12+2=1991$ and $f(7980)>1991$, so the values from $1$ to $1991$ that occur are $f(5),\dots,f(7975)$: $1595$ values. The others, $1991-1595=396$, are not factorial tails.`
    }
  },
  review: { title: "Review Problems", items: ["r-v5", "r-base12", "r-c100", "r-lte3", "r-odd16", "r-amc06", "r-amc15", "r-aime06", "r-lehigh15", "r-pumac13"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac12", "ch-pumac08", "ch-smt25", "ch-aime92", "ch-aime20", "ch-hmmt03"] },
  marks: { hard: ["ch-aime20", "ch-hmmt03", "ch-aime92"] }
};
