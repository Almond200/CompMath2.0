// Number Theory II: the volume review set, "Number Theory II Review"
// (curriculum/batches/B25-number-theory-ii-review.md; AUTHORING-STANDARD §15.1). Its Review Problems are not a
// twelfth chapter: each needs ideas from at least two chapters ("uses", never shown on the page), they come in
// mixed order, and only the hardest carry hints. All are archive problems no chapter places
// (curriculum/packets/N2-review.md lists them). tools/curriculum/check-matter.cjs checks the set, and
// tools/curriculum/verify/n2_review.py every answer.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["number-theory-2"] = {
  title: "Number Theory II Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and some compare a second route. Only the hardest problems have hints.`,
  order: [
    "rv-lehigh02", "rv-amc11", "rv-amc17", "rv-hmmt18", "rv-pumac09", "rv-pumac08", "rv-hmmt12",
    "rv-aime06", "rv-mmaths18", "rv-aime10", "rv-amc19", "rv-arml13", "rv-lehigh06", "rv-smt18",
    "rv-aime13", "rv-aime04", "rv-aime05", "rv-mmaths23", "rv-hmmt25", "rv-cmimc16", "rv-bmt20",
    "rv-pumac18", "rv-pumac23", "rv-pumac22", "rv-bmt23", "rv-hmmt24"
  ],
  items: {
    "rv-lehigh02": {
      kind: "review", slug: "2002-lehigh-math-contest-33", uses: ["N2.7", "N2.8"],
      answer: "1", prompt: "Enter the number of solutions.",
      solution: String.raw`Both powers are squares, $4^x=\left(2^x\right)^2$ and $9^y=\left(3^y\right)^2$, so the left side is a {{go:N2.7:thm-diff|difference of two squares}} and factors. With the unknowns in exponents, a factorization of the fixed number $55$ leaves only a few cases to check ({{go:N2.8.7|exponential equations}}).

$$\left(2^x-3^y\right)\left(2^x+3^y\right)=55.$$
The second factor is positive, so the first is too, and it is the smaller. So the pair of factors is $1\cdot55$ or $5\cdot11$. Adding the two factors gives $2\cdot2^x$: from $1\cdot55$ it is $56$, so $2^x=28$, which is not a power of $2$. From $5\cdot11$ it is $16$, so $2^x=8$ and $3^y=3$. That gives $x=3$, $y=1$, and indeed $64-9=55$. There is exactly $1$ solution.`
    },
    "rv-amc11": {
      kind: "review", slug: "2011-amc-12b-15", uses: ["N2.4", "N2.5"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A number of the form $a^n-1$ with $n$ highly composite splits into many factors, by $a^{2m}-1=\left(a^m-1\right)\left(a^m+1\right)$ and the other {{go:N2.5.4|factorizations of $a^n-b^n$}}. Once the prime factorization is known, every divisor is a product of its prime powers ({{go:N2.4:thm-multfn|the divisor count}} counts them the same way), so the two-digit ones can be listed.

$$\begin{aligned}2^{24}-1&=\left(2^{12}-1\right)\left(2^{12}+1\right)\\&=\left(2^6-1\right)\left(2^6+1\right)\left(2^{12}+1\right)\\&=63\cdot65\cdot4097,\end{aligned}$$
and $4097=17\cdot241$. So $2^{24}-1=3^2\cdot5\cdot7\cdot13\cdot17\cdot241$. The factor $241$ is too large for a two-digit divisor, and so is any product of three of the remaining primes ($3\cdot5\cdot7=105$). What is left: the primes $13$ and $17$, the product $9\cdot5=45$, $9\cdot7=63$, and the products of two of $3,5,7,13,17$ that stay below $100$:
$$15,\ 21,\ 35,\ 39,\ 51,\ 65,\ 85,\ 91.$$
That is $2+2+8=12$ divisors, choice (D).`
    },
    "rv-amc17": {
      kind: "review", slug: "2017-amc-10b-23", uses: ["N2.1", "N2.10"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`A remainder modulo $45=5\cdot9$ is a pair of remainders modulo the coprime factors $5$ and $9$, joined by the {{go:N2.1:thm-crt|Chinese remainder theorem}}. Both factors have digit tests in base $10$ ({{go:N2.10:thm-basetest|Which tests a base allows}}), so neither remainder needs the $79$-digit number itself.

Modulo $5$, only the last digit counts: $N\equiv4$. Modulo $9$, $10\equiv1$, so $N$ is congruent to the sum of its blocks, and the blocks are the numbers $1,2,\dots,44$:
$$N\equiv1+2+\cdots+44=990\equiv0\pmod9.$$
The multiples of $9$ below $45$ are $0,9,18,27,36$, and the only one that is $4$ modulo $5$ is $9$. So the remainder is $9$, choice (C).`
    },
    "rv-hmmt18": {
      kind: "review", slug: "2018-hmmt-february-algebra-and-number-theory-3", uses: ["N2.6", "N2.7", "N2.8"],
      answer: "52", prompt: "Enter the sum.",
      solution: String.raw`The floor hides a remainder: write $n^2=5q+r$ with $0\le r\le4$. A square leaves only the remainders $0$, $1$ or $4$ modulo $5$ ({{go:N2.6:thm-tables|squares modulo small numbers}}), so there are three cases, and in each $n^2-r$ is a difference of two squares that factors ({{go:N2.7:thm-diff|differences of two squares}}). The factorization of $25p$ then leaves only a few possibilities.

We need $q=5p$, so $n^2=25p+r$.

- $r=0$: $5\mid n$, and $p=\left(\frac n5\right)^2$ is not prime.
- $r=1$: $(n-1)(n+1)=25p$. The factors differ by $2$, so $5$ divides at most one of them, and that one is a multiple of $25$. The factorizations of $25p$ with a factor that is a multiple of $25$ are $25\cdot p$ and $25p\cdot1$. Only the first can have factors $2$ apart, with $p=23$ or $p=27$, and $23$ is prime: $n=24$, $\left\lfloor\frac{576}5\right\rfloor=115=5\cdot23$.
- $r=4$: $(n-2)(n+2)=25p$, with factors $4$ apart. The same argument gives $p=21$ or $p=29$, and $29$ is prime: $n=27$, $\left\lfloor\frac{729}5\right\rfloor=145=5\cdot29$.

The two primes are $23$ and $29$, with sum $52$.`
    },
    "rv-pumac09": {
      kind: "review", slug: "2009-pumac-division-a-number-theory-7", uses: ["N2.1", "N2.9"],
      answer: "595", prompt: "Enter $p_0+q_0$.",
      solution: String.raw`The largest fraction below $\frac{1257}{2009}$ with a bounded denominator is its left neighbor. By {{go:N2.9:thm-neighbors|Farey neighbors}}, a fraction $\frac pq$ with $1257q-2009p=1$ has no fraction between it and $\frac{1257}{2009}$ unless that fraction's denominator is at least $q+2009$. So finding the answer means solving one linear congruence, $1257q\equiv1\pmod{2009}$: $q$ is the {{go:N2.1:def-inverse|inverse}} of $1257$.

First, $2009=7^2\cdot41$ and $1257=3\cdot419$ are coprime, so the inverse exists. The Euclidean algorithm gives
$$\begin{aligned}1257\cdot366-2009\cdot229&=460{,}062-460{,}061\\&=1.\end{aligned}$$
So $\frac{229}{366}<\frac{1257}{2009}$, and every fraction strictly between them has denominator at least $366+2009>2009$. No element of $S$ is larger than $\frac{229}{366}$, which is in lowest terms because $229$ and $366$ satisfy an equation with right side $1$. So $p_0+q_0=229+366=595$.`
    },
    "rv-pumac08": {
      kind: "review", slug: "2008-pumac-division-a-number-theory-5", uses: ["N2.1", "N2.2", "N2.4"],
      answer: "32", prompt: "Enter the last two digits.",
      solution: String.raw`A tower of exponents modulo $100$ is reduced from the top down: an exponent only matters modulo the order of the base ({{go:N2.2:thm-orddiv|order divisibility}}), and every order modulo $100=4\cdot25$ divides $\operatorname{lcm}(2,20)=20$ ({{go:N2.4:thm-lcmexp|lcm exponent}}). For an even base, split $100$ into $4$ and $25$ and join the parts with the {{go:N2.1:thm-crt|Chinese remainder theorem}}.

- $f(17)$: modulo $20$, $17^2\equiv9$ and $17^4\equiv1$, so $17^E\equiv17^{E\bmod4}$. The exponent $17^{17}$ is $\equiv1\pmod4$, so the exponent of the bottom $17$ is $\equiv17\pmod{20}$. Then $17^{17}\equiv77\pmod{100}$, by squaring: $17^2\equiv89$, $17^4\equiv21$, $17^8\equiv41$, $17^{16}\equiv81$, $81\cdot17\equiv77$.
- $f(18)$: it is $\equiv0\pmod4$. Modulo $25$, $18^2=324\equiv-1$, so $18$ has order $4$, and the exponent $18^{18^{18}}$ is a multiple of $4$. So $f(18)\equiv1\pmod{25}$, and $f(18)\equiv76\pmod{100}$.
- $f(19)$: modulo $100$, $19^5\equiv-1$, so $19$ has order $10$. The exponent $19^{19^{19}}$ is an odd power of $19\equiv-1\pmod{10}$, so it is $\equiv9\pmod{10}$, and $f(19)\equiv19^9\equiv19^{-1}\equiv79$, since $19\cdot79=1501$.
- $f(20)\equiv0$.

The sum is $\equiv77+76+79+0=232$, so the last two digits are $32$.`
    },
    "rv-hmmt12": {
      kind: "review", slug: "2012-hmmt-november-theme-5", uses: ["N2.2", "N2.10"],
      answer: "4", prompt: "Enter the digit.",
      solution: String.raw`Adding base-$12$ digits keeps the remainder modulo $11=12-1$ ({{go:N2.10:thm-basetest|Which tests a base allows}}), so every number in the process, including the final digit, has the same remainder modulo $11$ as the tower. The final digit is a single base-$12$ digit, from $1$ to $11$, so it is that remainder (or $11$ if the remainder is $0$).

Modulo $11$, $7^{10}\equiv1$ by {{go:N2.2:thm-flt|Fermat's little theorem}}, so the exponent matters only modulo $10$. Every positive power of $6$ ends in $6$, so the exponent $6^{5^{\cdots}}$ is $\equiv6\pmod{10}$. Then
$$7^6=\left(7^2\right)^3\equiv5^3=125\equiv4\pmod{11}.$$
The digit is $4$.`
    },
    "rv-aime06": {
      kind: "review", slug: "2006-aime-i-3", uses: ["N2.8", "N2.10"],
      answer: "725", prompt: "Enter the integer.",
      solution: String.raw`Deleting the leftmost digit is a statement about place value ({{go:N2.10.3|place-value equations}}): if the number has leftmost digit $d$ and the rest is $m<10^k$, the number is $d\cdot10^k+m$. The condition becomes a product equation, and divisibility pins down $d$.

$$\begin{gathered}d\cdot10^k+m=29m,\\d\cdot10^k=28m=4\cdot7\cdot m.\end{gathered}$$
The prime $7$ divides $d\cdot10^k$ and is coprime to $10$, so $7\mid d$, and since $1\le d\le9$, $d=7$. Then $m=\frac{10^k}4=25\cdot10^{k-2}$, which needs $k\ge2$. The least choice is $k=2$, $m=25$, and the number is $725$. Check: $725=29\cdot25$.`
    },
    "rv-mmaths18": {
      kind: "review", slug: "2018-mmaths-individual-10", uses: ["N2.2", "N2.4"],
      answer: "19", prompt: "Enter the sum.",
      solution: String.raw`For $p\ne37$ the number $37^pp^{37}$ is a product of coprime prime powers, and $\sigma$ is {{go:N2.4:thm-multfn|multiplicative}}, so $S_p=\sigma\left(37^p\right)\sigma\left(p^{37}\right)$. The factor $\sigma\left(p^{37}\right)=1+p+\cdots+p^{37}$ is $\equiv1\pmod p$, so only the other factor matters, and it is a geometric sum whose exponent $p+1$ is made for {{go:N2.2:thm-flt|Fermat's little theorem}}.

$$\sigma\left(37^p\right)=1+37+\cdots+37^p=\frac{37^{p+1}-1}{36}.$$
If $p$ is not $2$, $3$ or $37$, then $p\nmid36$, so $p$ divides this exactly when $p\mid37^{p+1}-1$. By Fermat, $37^{p+1}=37^p\cdot37\equiv37^2$, so the condition is $p\mid37^2-1=2^3\cdot3^2\cdot19$, that is, $p=19$.

The three exceptions fail. For $p=2$, both factors are odd: $1+37+37^2=1{,}407$ and $2^{38}-1$. For $p=3$, $37\equiv1$ gives $\sigma\left(37^3\right)\equiv4\equiv1\pmod3$. For $p=37$, $S_{37}=\sigma\left(37^{74}\right)\equiv1\pmod{37}$. So the only prime is $19$, and the sum is $19$.`
    },
    "rv-aime10": {
      kind: "review", slug: "2010-aime-i-5", uses: ["N2.7", "N2.8"],
      answer: "501", prompt: "Enter the number of values.",
      solution: String.raw`The second equation is two {{go:N2.7:thm-diff|differences of squares}}, and their factors $a+b$ and $c+d$ appear in the first equation. Comparing the two gives an inequality that can only hold with equality, the kind of bound that turns an equation into a short list ({{go:N2.8.4|bounding the unknowns}}).

$$\begin{aligned}2010&=(a-b)(a+b)+(c-d)(c+d)\\&\ge(a+b)+(c+d)=2010,\end{aligned}$$
since $a-b\ge1$ and $c-d\ge1$. Equality forces $a-b=1$ and $c-d=1$. Then $a+b+c+d=2a+2c-2=2010$, so $a+c=1006$. The remaining conditions are $b>c$, that is, $a-1>1006-a$, so $a\ge504$, and $d\ge1$, that is, $c\ge2$, so $a\le1004$. Every $a$ from $504$ to $1004$ works, and there are $501$ of them.`
    },
    "rv-amc19": {
      kind: "review", slug: "2019-amc-10a-25", uses: ["N2.3", "N2.5"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The fraction is close to a count that is known to be an integer: splitting $n^2$ objects into $n$ unlabeled groups of $n$ can be done in $K=\frac{\left(n^2\right)!}{(n!)^{n+1}}$ ways, a whole number. Rewriting in terms of $K$ leaves a much smaller fraction, and where it is not obviously an integer, {{go:N2.5:thm-legendre|Legendre's formula}} decides.

$$\frac{\left(n^2-1\right)!}{(n!)^n}=\frac{\left(n^2\right)!}{n^2\,(n!)^n}=K\cdot\frac{n!}{n^2}=K\cdot\frac{(n-1)!}{n}.$$
So the fraction is an integer whenever $n\mid(n-1)!$, which holds for $n=1$ and for every composite $n>4$, as noted with {{go:N2.3:thm-wilson|Wilson's theorem}}.

For a prime $p$, Legendre's formula gives $v_p\left(\left(p^2-1\right)!\right)=\left\lfloor\frac{p^2-1}p\right\rfloor=p-1$, but $v_p\left((p!)^p\right)=p$, so the fraction is not an integer. For $n=4$, $v_2(15!)=7+3+1=11$ and $v_2\left((4!)^4\right)=12$, so it fails too.

From $1$ to $50$ there are $15$ primes, so the count is $50-15-1=34$, choice (D).`
    },
    "rv-arml13": {
      kind: "review", slug: "2013-arml-individual-9", uses: ["N2.6", "N2.10"],
      answer: "53", prompt: "Enter the base.",
      solution: String.raw`A base-$b$ numeral is a polynomial in $b$ (N2.10.2): $16_b=b+6$ and $97_b=9b+7$, with $b\ge10$ because of the digit $9$. The square condition says $k^2\equiv7\pmod9$, and the {{go:N2.6:thm-tables|squares modulo 9}} are $0,1,4,7$, with $7$ coming only from $k\equiv4$ or $5\pmod9$. That leaves a short list of $k$ to try.

Since $b\ge10$, $k^2\ge97$, so $k\ge10$. The candidates in order are $k=13,14,22,\dots$:

- $k=13$: $9b+7=169$, $b=18$, and $b+6=24$ is not prime.
- $k=14$: $9b+7=196$, $b=21$, and $27$ is not prime.
- $k=22$: $9b+7=484$, $b=53$, and $59$ is prime.

The smallest base is $53$.`
    },
    "rv-lehigh06": {
      kind: "review", slug: "2006-lehigh-math-contest-32", uses: ["N2.4", "N2.5"],
      answer: "990", prompt: "Enter $e$.",
      solution: String.raw`A product over all divisors pairs each divisor $d$ with $\frac Nd$, and each pair multiplies to $N$. So the product is $N^{\tau(N)/2}$, and the only work is the {{go:N2.4:thm-multfn|divisor count}}. Counting the exponent of each prime in the product ({{go:N2.5:thm-valrules|valuation rules}}) gives the same answer prime by prime.

$N=60^5=2^{10}\cdot3^5\cdot5^5$, so $\tau(N)=11\cdot6\cdot6=396$. The product of the divisors is
$$N^{396/2}=\left(60^5\right)^{198}=60^{990},$$
so $e=990$.`
    },
    "rv-smt18": {
      kind: "review", slug: "2018-smt-discrete-8", uses: ["N2.4", "N2.7"],
      answer: "1440", prompt: "Enter $n$.",
      solution: String.raw`By {{go:N2.7:thm-diff|differences of two squares}}, writing $n=a^2-b^2$ with $a>b\ge1$ is the same as factoring $n=de$ with $d<e$ of the same parity, $d=a-b$ and $e=a+b$. So the problem asks for the least $n$ with at least $12$ such factorizations, and the count is a {{go:N2.4:thm-multfn|divisor count}}.

- If $n$ is odd, every factorization has two odd factors, and there are $\left\lfloor\frac{\tau(n)}2\right\rfloor$ with $d<e$.
- If $n\equiv2\pmod4$, there are none.
- If $n=4m$, both factors must be even, $d=2d'$ and $e=2e'$ with $d'e'=m$, so there are $\left\lfloor\frac{\tau(m)}2\right\rfloor$.

So we need $\tau(n)\ge24$ for odd $n$, or $\tau(m)\ge24$ for $n=4m$. The least $m$ with $24$ divisors is $360=2^3\cdot3^2\cdot5$, giving $n=1{,}440$. The least odd number with at least $24$ divisors is $3^2\cdot5\cdot7\cdot11=3{,}465$, which is larger. So $n=1{,}440$.`
    },
    "rv-aime13": {
      kind: "review", slug: "2013-aime-ii-6", uses: ["N2.7", "N2.8"],
      answer: "282", prompt: "Enter $N$.",
      solution: String.raw`A block of $1000$ integers misses every square only if the gap around it, $(k+1)^2-k^2=2k+1$ ({{go:N2.7.1|consecutive squares}}), exceeds $1000$. That bounds $k\ge500$ from below, and from there the squares can be tracked block by block.

For $k\le499$ the gaps are at most $999$, so every block below $250{,}000$ contains a square. For $k=500+j$,
$$(500+j)^2=1000(250+j)+j^2,$$
so $(500+j)^2$ lies in block $250+j+\left\lfloor\frac{j^2}{1000}\right\rfloor$. As $j$ goes up by $1$, the block number goes up by $1$ until $\left\lfloor\frac{j^2}{1000}\right\rfloor$ jumps, which first happens from $j=31$ ($961$) to $j=32$ ($1024$). So $531^2=281{,}961$ lies in block $281$ and $532^2=283{,}024$ in block $283$, and block $282$, from $282{,}000$ to $282{,}999$, contains no square. So $N=282$.`
    },
    "rv-aime04": {
      kind: "review", slug: "2004-aime-ii-8", uses: ["N2.4", "N2.11"],
      answer: "54", prompt: "Enter the number of divisors.",
      solution: String.raw`A divisor of $2004^{2004}$ is determined by its three exponents, and its number of divisors is the product of the exponents plus one ({{go:N2.4:thm-multfn|the divisor count}}). So the question is how many ways $2004$ factors as an ordered product of three positive integers, and that splits prime by prime, as conditions on exponents do in {{go:N2.11:thm-least|Least integer with exponent conditions}}.

$2004=2^2\cdot3\cdot167$, so the divisors are $2^a3^b167^c$ with $a\le4008$ and $b,c\le2004$, and we need
$$(a+1)(b+1)(c+1)=2004=2^2\cdot3\cdot167.$$
Each factor is at most $2004$, so the bounds on $a,b,c$ never matter. An ordered factorization into three factors distributes each prime's exponent among the three factors independently: the $2^2$ in $\binom{4}{2}=6$ ways, the $3$ in $3$ ways and the $167$ in $3$ ways. So there are $6\cdot3\cdot3=54$ divisors.`
    },
    "rv-aime05": {
      kind: "review", slug: "2005-aime-i-12", uses: ["N2.4", "N2.7"],
      answer: "25", prompt: "Enter $|a-b|$.",
      solution: String.raw`Only the parity of each $\tau(k)$ matters. By the {{go:N2.4:thm-multfn|divisor count}} $\tau(k)=\prod(e_i+1)$, which is odd exactly when every exponent is even, that is, when $k$ is a perfect square (the divisors pair off as $d$ and $\frac kd$ except at $\sqrt k$). So $S(n)$ has the parity of the number of squares up to $n$, which is $\left\lfloor\sqrt n\right\rfloor$, and the counting runs between {{go:N2.7.1|consecutive squares}}.

The $n$ with $\left\lfloor\sqrt n\right\rfloor=k$ run from $k^2$ to $k^2+2k$, which is $2k+1$ numbers. Since $44^2=1936\le2005<2025=45^2$:

- $S(n)$ is odd for $k=1,3,\dots,43$: $a=\sum(2k+1)=2\cdot484+22=990$.
- $S(n)$ is even for $k=2,4,\dots,42$, which gives $2\cdot462+21=945$, and for $k=44$, the $70$ numbers from $1936$ to $2005$: $b=1015$.

So $|a-b|=25$.`
    },
    "rv-mmaths23": {
      kind: "review", slug: "2023-mmaths-individual-8", uses: ["N2.1", "N2.2", "N2.6"],
      answer: "1012", prompt: "Enter the number of pairs.",
      hints: [String.raw`Split $2024=8\cdot11\cdot23$ and count pairs modulo each factor. What are the divisors of $2023$, and what happens to the sum when $n$ is replaced by $-n$?`],
      solution: String.raw`The pairs $(m,n)$ run over all residues modulo $2024=8\cdot11\cdot23$, so by the {{go:N2.1:thm-crt|Chinese remainder theorem}} the count is the product of the counts modulo $8$, $11$ and $23$, as in {{go:N2.1:thm-mult|Counting solutions factor by factor}}. Modulo the primes, every divisor of $2023=7\cdot17^2$ is odd, so the sum $S(n)=\sum_{d\mid2023}n^d$ is an odd function of $n$, and $11$ and $23$ are $\equiv3\pmod4$, where {{go:N2.6:cor-minus1|$-1$ is not a square}}.

__Modulo $8$.__ For odd $n$, $n^2\equiv1$, so every odd power is $\equiv n$ and $S(n)\equiv6n\equiv2$ or $6$, which is not a square. For even $n$, every $n^d$ with $d\ge7$ is $\equiv0$, so $S(n)\equiv n$. Then $n\equiv0$ and $n\equiv4$ each allow two $m$ ($m^2\equiv0$: $m\equiv0,4$; $m^2\equiv4$: $m\equiv2,6$), and $n\equiv2,6$ allow none. That is $4$ pairs.

__Modulo $p=11$ or $23$.__ For each $n$, $m^2\equiv S(n)$ has $2$ solutions if $S(n)$ is a nonzero square, $1$ if $S(n)\equiv0$ and none otherwise. Pair $n$ with $-n$ for $n\not\equiv0$: $S(-n)=-S(n)$. If $S(n)\not\equiv0$, exactly one of $S(n)$ and $-S(n)$ is a square, since $-1$ is not, so the pair contributes $2$. If $S(n)\equiv0$, each contributes $1$, again $2$. With $n\equiv0$ contributing $1$, the total is $2\cdot\frac{p-1}2+1=p$.

So the number of pairs is $4\cdot11\cdot23=1012$.`
    },
    "rv-hmmt25": {
      kind: "review", slug: "2025-hmmt-february-algebra-and-number-theory-6", uses: ["N2.1", "N2.2", "N2.3"],
      answer: "1311/2017", prompt: "Enter the fraction.",
      solution: String.raw`Let $M=2025!$. A remainder modulo $M$ is found one prime power at a time. For every prime power $q^e$ exactly dividing $M$ with $q\ne2017$, both $q^{e-1}$ and $q-1$ divide $M$ and are coprime, so $\varphi\left(q^e\right)\mid M$, and {{go:N2.2:thm-euler|Euler's theorem}} gives $2017^M\equiv1\pmod{q^e}$. Only the factor $2017$ is left, and there the {{go:N2.1:thm-crt|Chinese remainder theorem}} and {{go:N2.3:thm-wilson|Wilson's theorem}} finish the job.

Let $A=\frac M{2017}$, which is coprime to $2017$. The work so far says $r\equiv0\pmod A$, and modulo $2017$, $r\equiv0-1=-1$. So $r=At$ with $0\le t<2017$ and $At\equiv-1\pmod{2017}$. Modulo $2017$, Wilson's theorem gives $2016!\equiv-1$, and $2018\cdot2019\cdots2025\equiv8!=40{,}320\equiv-20$, so
$$A=2016!\cdot2018\cdots2025\equiv(-1)(-20)=20.$$
Since $20\cdot706=14{,}120=7\cdot2017+1$, $20^{-1}\equiv706$, and $t\equiv-706\equiv1311$. Then
$$\frac r{2025!}=\frac{At}{2017A}=\frac{1311}{2017}.$$`
    },
    "rv-cmimc16": {
      kind: "review", slug: "2016-cmimc-number-theory-6", uses: ["N2.1", "N2.4", "N2.5"],
      answer: "831", prompt: "Enter the number of tasty residues.",
      solution: String.raw`Whether $a^m\equiv a$ holds modulo $2016=2^5\cdot3^2\cdot7$ is decided modulo each prime power, by the {{go:N2.1:thm-crt|Chinese remainder theorem}}. Modulo a prime power $p^e$, valuations ({{go:N2.5:thm-valrules|valuation rules}}) show which residues can return to themselves, and a common exponent ({{go:N2.4:thm-lcmexp|lcm exponent}}) makes one $m$ work for all three prime powers at once.

Modulo $p^e$, take $a$ with $0<v_p(a)<e$. Then $v_p\left(a^m\right)=m\,v_p(a)>v_p(a)$, so $v_p\left(a^m-a\right)=v_p(a)<e$, and $a^m\not\equiv a$ for every $m>1$. The residue $0$ works for every $m$, and so does every unit when $m-1$ is a multiple of $L=\operatorname{lcm}\left(\varphi(32),\varphi(9),\varphi(7)\right)=48$. So $a$ works exactly when it is $0$ or a unit modulo each of $32$, $9$ and $7$, with $m=49$ for all of them. That is $1+16=17$ choices modulo $32$, $1+6=7$ modulo $9$ and $7$ modulo $7$, so $17\cdot7\cdot7=833$ residues from $0$ to $2015$. Two of them, $0$ and $1$, are not strictly between $1$ and $2016$, so there are $831$ tasty residues.

CMIMC's published answer, $833$, counts $0$ and $1$ as well.`
    },
    "rv-bmt20": {
      kind: "review", slug: "2020-bmt-discrete-math-10", uses: ["N2.1", "N2.6"],
      answer: "54", prompt: "Enter the sum.",
      solution: String.raw`Every modulus $3^i5^j$ is odd, so $2$ and $4$ are units, and completing the square, $4\left(x^2+x\right)+1=(2x+1)^2$, turns the question into counting squares: $\psi(n)$ is the number of squares modulo $n$. That count is multiplicative by the {{go:N2.1:thm-crt|Chinese remainder theorem}}, and modulo an odd prime power it follows from {{go:N2.6:thm-sq1|square roots of 1}}.

As $x$ runs over all residues, so does $2x+1$, and $r\mapsto4r+1$ is a bijection, so $\psi(n)=s(n)$, the number of squares modulo $n$. Modulo $p^k$ with $p$ odd, $x^2\equiv y^2$ for units exactly when $\left(xy^{-1}\right)^2\equiv1$, that is, $x\equiv\pm y$, so there are $\frac{\varphi\left(p^k\right)}2$ unit squares. A square $x^2$ with $p\mid x$ is $p^2$ times a square modulo $p^{k-2}$. So for $k\ge2$
$$s\left(p^k\right)=\frac{\varphi\left(p^k\right)}2+s\left(p^{k-2}\right),$$
with $s(1)=1$ and $s(p)=\frac{p+1}2$. This gives $1,2,4,11,31$ for $3^0,\dots,3^4$, with sum $49$, and $1,3,11,53,261$ for $5^0,\dots,5^4$, with sum $329$. Since $s$ is multiplicative, the double sum is
$$49\cdot329=16{,}121=7^3\cdot47,$$
and the sum of its distinct prime factors is $7+47=54$.`
    },
    "rv-pumac18": {
      kind: "review", slug: "2018-pumac-division-a-number-theory-5", uses: ["N2.1", "N2.2", "N2.3"],
      answer: "931", prompt: "Enter the remainder.",
      solution: String.raw`Modulo $1000=8\cdot125$, the factors $2^i+5$ are periodic in $i$, and modulo $125$ one period runs through every unit: if $2$ is a {{go:N2.3:def-primroot|primitive root}}, $2^i$ takes each unit value once per $100$ steps, and adding $5$ permutes the units. So a full period multiplies to {{go:N2.3:thm-unitprod|the product of all units}}. The two parts are then joined by the {{go:N2.1:thm-crt|Chinese remainder theorem}}.

__Modulo $8$.__ The factors are $7$, $9\equiv1$, and $5$ from $i=3$ on, so the product is $\equiv7\cdot5^{1901}\equiv7\cdot5\equiv3$.

__Modulo $125$.__ $2^{10}\equiv24$, $2^{20}\equiv76$ and $2^{50}\equiv-1$, so the order of $2$, a divisor of $100$, divides neither $20$ nor $50$, and is $100$ ({{go:N2.2:thm-orddiv|order divisibility}}). Units modulo $125$ are the residues prime to $5$, and $u+5$ is prime to $5$ exactly when $u$ is. So each block of $100$ consecutive $i$ contributes the product of all units, which is $-1$ since $x^2\equiv1$ has only the solutions $\pm1$. Since $1903=19\cdot100+3$, and the last three factors are those of $i=1,2,3$,
$$\begin{aligned}\prod&\equiv(-1)^{19}\cdot7\cdot9\cdot13\\&=-819\equiv56\pmod{125}.\end{aligned}$$

The number between $0$ and $999$ that is $56$ modulo $125$ and $3$ modulo $8$ is $931$.`
    },
    "rv-pumac23": {
      kind: "review", slug: "2023-pumac-division-a-number-theory-8", uses: ["N2.2", "N2.5", "N2.6"],
      answer: "185", prompt: "Enter the sum.",
      hints: [String.raw`Write $S_n$ with the roots $\frac{1\pm\sqrt{21}}2$ of $x^2=x+5$ and expand by the binomial theorem. Modulo a prime $p$, which binomial coefficients $\binom pk$ and $\binom{p+1}k$ survive?`],
      solution: String.raw`A linear recurrence has a closed form in the roots of $x^2=x+5$, here $\frac{1\pm\sqrt{21}}2$. Expanding by the binomial theorem gives a sum of binomial coefficients, and modulo a prime almost all of $\binom pk$ and $\binom{p+1}k$ vanish ({{go:N2.5:thm-frosh|binomial coefficients of a prime row}}). What survives is a power of $21$ that {{go:N2.6:thm-euler|Euler's criterion}} reads as $\pm1$.

From $S_n=\frac{\alpha^n-\beta^n}{\alpha-\beta}$ with $\alpha,\beta=\frac{1\pm\sqrt{21}}2$,
$$2^{n-1}S_n=\sum_k\binom n{2k+1}21^k.$$
Let $p$ be a prime other than $2,3,5,7$, and $\varepsilon=21^{\frac{p-1}2}\equiv\pm1$. Modulo $p$, only $2k+1=p$ survives for $n=p$, so $2^{p-1}S_p\equiv\varepsilon$, and $S_p\equiv\varepsilon$ by {{go:N2.2:thm-flt|Fermat}}. For $n=p+1$ only $2k+1=1$ and $2k+1=p$ survive, each with coefficient $p+1\equiv1$, so $2S_{p+1}\equiv1+\varepsilon$. The recurrence gives $5S_{p-1}=S_{p+1}-S_p\equiv\frac{1-\varepsilon}2$. So $p\mid S_{p-1}$ exactly when $\varepsilon=1$, that is, when $21$ is a square modulo $p$.

The excluded primes fail: $S_1=1$, $S_2=1$, $S_4=11$ and $S_6=96$ are not multiples of $2$, $3$, $5$ and $7$. Testing $11,13,\dots$, $21$ is a square modulo $17$ ($21\equiv2^2$), $37$ ($13^2=169\equiv21$), $41$, $43$ and $47$, and not modulo $11$, $13$, $19$, $23$, $29$ or $31$. The sum is $17+37+41+43+47=185$.`
    },
    "rv-pumac22": {
      kind: "review", slug: "2022-pumac-division-a-number-theory-5", uses: ["N2.8", "N2.10"],
      answer: "71", prompt: "Enter $A+B$.",
      solution: String.raw`As in {{go:N2.10.3|place-value equations}}, write $n=D\cdot10^k+m$ with $D$ the deleted digit and $m<10^k$. Then $n=m\ell$ becomes the product equation $D\cdot10^k=m(\ell-1)$, and the question is which $g=\ell-1$ can divide some $D\cdot10^k$ with quotient $m<10^k$, that is, with $g>D$.

Write $g=t\cdot2^a5^c$ with $t$ coprime to $10$. Since $g\mid D\cdot10^k$, $t\mid D$, so $t\le9$ and $t\in\{1,3,7,9\}$. If $a=c=0$, then $g=t\le D$, which is not allowed. Otherwise $g\ge2t$, and $D=t$ with $k$ large enough works. So the sweet numbers are $\ell=g+1$ for $g=t\cdot2^a5^c$, $t\in\{1,3,7,9\}$, $(a,c)\ne(0,0)$, each $g$ arising once. Then
$$\begin{aligned}\sum\frac1{\ell-1}&=\left(1+\frac13+\frac17+\frac19\right)\\&\qquad\cdot\left(\sum_a\frac1{2^a}\sum_c\frac1{5^c}-1\right)\\&=\frac{100}{63}\left(2\cdot\frac54-1\right)=\frac{50}{21},\end{aligned}$$
and $A+B=71$.`
    },
    "rv-bmt23": {
      kind: "review", slug: "2023-bmt-discrete-math-10", uses: ["N2.2", "N2.5", "N2.6"],
      answer: "970", prompt: "Enter the remainder.",
      hints: [String.raw`Let $s_n=\alpha^n+\beta^n$ for the two roots. How does $\left\lfloor\alpha^{1000}\right\rfloor$ compare with $s_{1000}$? Then find $s_{997}$ and $s_{998}$ modulo $997$ by expanding with the binomial theorem.`],
      solution: String.raw`The floor of a power of $\alpha$ is found through its conjugate: $\beta=\frac{3-\sqrt{17}}2$ lies between $-1$ and $0$, so $s_n=\alpha^n+\beta^n$ is an integer just above $\alpha^n$ for even $n$. Modulo the prime $997$, expanding $s_p$ and $s_{p+1}$ by the binomial theorem leaves only a few terms ({{go:N2.5:thm-frosh|binomial coefficients of a prime row}}), one of them a power of $17$ that {{go:N2.6:thm-euler|Euler's criterion}} reads as $\pm1$. The recurrence then walks forward to $n=1000=p+3$.

The roots of $x^2-3x-2$ satisfy $s_n=3s_{n-1}+2s_{n-2}$, $s_0=2$, $s_1=3$, so every $s_n$ is an integer, and $0<\beta^{1000}<1$ gives $\left\lfloor\alpha^{1000}\right\rfloor=s_{1000}-1$. Let $p=997$ and $\varepsilon=17^{\frac{p-1}2}$. From
$$2^ns_n=2\sum_k\binom n{2k}3^{n-2k}17^k,$$
modulo $p$ only $k=0$ and $2k=p+1$ survive for $n=p+1$, and only $k=0$ for $n=p$. With {{go:N2.2:thm-flt|Fermat}}, $s_p\equiv3$ and $4s_{p+1}\equiv2\left(9+17\varepsilon\right)$.

Squaring repeatedly modulo $997$, $17^{2^i}$ for $i=1,\dots,8$ is $289,770,682,522,303,85,246,696$, and $498=256+128+64+32+16+2$ gives $\varepsilon\equiv696\cdot246\cdot85\cdot303\cdot522\cdot289\equiv-1$. So $s_{p+1}\equiv\frac{9-17}2=-4$, then
$$\begin{aligned}s_{p+2}&\equiv3(-4)+2\cdot3=-6,\\s_{p+3}&\equiv3(-6)+2(-4)=-26,\end{aligned}$$
and $\left\lfloor\alpha^{1000}\right\rfloor\equiv-27\equiv970\pmod{997}$.`
    },
    "rv-hmmt24": {
      kind: "review", slug: "2024-hmmt-february-algebra-and-number-theory-7", uses: ["N2.2", "N2.3", "N2.5"],
      answer: "48", prompt: "Enter $m$.",
      hints: [String.raw`The exponent of a prime $q$ in $d$ is the least exponent of $q$ in $P(n)$ over all $n$. For which primes $q$ is every residue a cube modulo $q$?`, String.raw`For $q=2$ or $q\equiv2\pmod3$, cubing permutes the residues modulo $q$, so how many of $1^3,\dots,40^3$ are $\equiv n\pmod q$? Choose $n$ so that no factor is divisible by $q^2$.`],
      solution: String.raw`The largest common divisor of all values has, for each prime $q$, the least exponent of $q$ in any value. So the work is one prime at a time: find the least $v_q\left(P(n)\right)=\sum_kv_q\left(n-k^3\right)$ ({{go:N2.5:thm-valrules|valuation rules}}). Which $k^3$ can be $\equiv n\pmod q$ depends on how cubing acts modulo $q$ ({{go:N2.3:thm-kth|counting k-th roots}}). Every condition here depends only on $n$ modulo a power of $q$, so the best residue has representatives above $2023$.

__Primes $q\equiv1\pmod3$.__ Only a third of the units are cubes, so a non-cube $n$ makes no factor divisible by $q$: exponent $0$. The same holds for every prime $q>40$ with $q\equiv2\pmod3$: cubing is then one-to-one modulo $q$, and $n\equiv c^3$ with $40<c<q$ avoids all $k\le40$.

__$q=2$.__ $n-k^3\equiv n-k\pmod2$, so for every $n$ twenty factors are even: $v_2\ge20$. For $n\equiv2\pmod4$, odd $k$ give odd factors and even $k$ give $n-k^3\equiv2\pmod4$, so $v_2=20$.

__$q=3$.__ $k^3\equiv k\pmod3$ by {{go:N2.2:thm-flt|Fermat}}, and each residue class has at least $13$ of the $k\le40$, so $v_3\ge13$. For $n\equiv3\pmod9$, only $k\equiv0\pmod3$ count (thirteen of them), and $n-k^3\equiv3\pmod9$, so $v_3=13$.

__$q=5,11,17,23,29$.__ These are $\equiv2\pmod3$, so cubing permutes the residues modulo $q$ and the units modulo $q^2$. Every residue class modulo $q$ contains at least $\left\lfloor\frac{40}q\right\rfloor$ of the $k$, which is $8,3,2,1,1$, and that bounds $v_q$ below. Equality: for $q=5$, take $n\equiv5\pmod{25}$, so only the eight multiples of $5$ count, each once. For the others take a class $c$ with exactly $\left\lfloor\frac{40}q\right\rfloor$ members and $n\equiv r^3\pmod{q^2}$ with $r\equiv c\pmod q$ and $r>40$; then no $k\le40$ has $k^3\equiv n\pmod{q^2}$.

So $d=2^{20}3^{13}5^8\,11^3\,17^2\cdot23\cdot29$, and
$$m=20+13+8+3+2+1+1=48.$$`
    }
  }
};
