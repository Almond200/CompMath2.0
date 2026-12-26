// Number Theory III: the volume review set, "Number Theory III Review"
// (AUTHORING-STANDARD §15.1). Its Review Problems are not a tenth chapter: each needs ideas from at least two
// chapters ("uses", never shown on the page), they come in mixed order, and only the hardest carry hints.
// Twenty-four are archive problems no chapter places (curriculum/packets/N3-review.md lists them); one, rv-balanced,
// is our own, because no unplaced archive problem needs Chapter N3.7. tools/curriculum/check-matter.cjs checks the
// set, and tools/curriculum/verify/n3_review.py every answer.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["number-theory-3"] = {
  title: "Number Theory III Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and some compare a second route. Only the hardest problems have hints.`,
  order: [
    "rv-pumac20", "rv-amc25", "rv-duke08", "rv-chmmc22", "rv-cmimc17g", "rv-cmimc17s", "rv-smt14",
    "rv-cmimc21s", "rv-aime20", "rv-aime17", "rv-pumac08", "rv-balanced", "rv-smt13", "rv-aime99",
    "rv-cmimc18", "rv-aime23", "rv-cmimc21f", "rv-arml16", "rv-amc26", "rv-amc21", "rv-aime02",
    "rv-smt24", "rv-cmimc20", "rv-aime19", "rv-cmimc19"
  ],
  items: {
    "rv-pumac20": {
      kind: "review", slug: "2020-pumac-division-a-number-theory-4", uses: ["N3.1", "N3.3"],
      answer: "706", prompt: "Enter the number of pairs.",
      solution: String.raw`A gcd equal to exactly $2$ is a statement about the power of $2$ in each number, so the work is done with $2$-adic valuations ({{go:N3.3:tie|terms tied at the minimum}}). First, though, $f(x,y)$ has a simple shape.

__$f$ is a prime power.__ Let $d=f(x,y)$ divide $x$ but not $y$. If $d=uv$ with $u,v>1$ coprime, then $u$ and $v$ are smaller than $d$ and divide $x$, so by the minimality of $d$ they also divide $y$; being coprime, $uv=d$ divides $y$, which is false. So $d=p^k$.

__Only $f=4$ works.__ Let $g=\gcd(x,y)$. We need $\gcd\left(p^k,g\right)=2$, so $p=2$ and $2\mid g$. Then $k=1$ is impossible, since $2$ divides both numbers. With $k\ge2$, $\gcd\left(2^k,g\right)=2$ says $v_2(g)=1$: one of $x,y$ has $v_2=1$, and $2^k$ divides the other. Then $4$ already divides exactly one of them, so $f=4$. That requires $2$ and $3$ to divide both or neither: here $2$ divides both, and $3$ must divide both or neither.

__The count.__ So one number is $2\bmod4$, the other $0\bmod4$, and $3$ divides both or neither: a condition modulo $12$ ({{go:N3.1:merge|merging classes}}). Of the $25$ numbers up to $100$ that are $2\bmod4$, $8$ are multiples of $3$ (those $\equiv6\pmod{12}$); of the $25$ multiples of $4$, $8$ are multiples of $3$ (those of $12$). The pairs number
$$2\left(8\cdot8+17\cdot17\right)=2\cdot353=706,$$
the factor $2$ for the order.`
    },
    "rv-amc25": {
      kind: "review", slug: "2025-amc-12b-23", uses: ["N3.1", "N3.4"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The modulus $z$ is the unknown, so the condition has to be turned into a divisibility statement about $z$ ({{go:N3.1.3|unknown moduli}}); the answer is then a divisor sum.

__The condition forces $z\mid2024$.__ The remainders of $2025x$ for $x=0,1,\dots,z-1$ are $z$ numbers in $\{0,1,\dots,z-1\}$, strictly increasing. The only such list is $0,1,\dots,z-1$ itself, so the remainder of $2025\cdot1$ is $1$: $z\mid2024$. Conversely, if $z\mid2024$ then $2025x\equiv x$, and the remainder of $2025x$ is $x$, which increases.

__The sum.__ So $S$ is the set of divisors of $2024=2^3\cdot11\cdot23$ other than $1$, and by the {{go:N3.4:prodform|product formula}}
$$\sigma(2024)-1=15\cdot12\cdot24-1=4319.$$
The answer is (E).`
    },
    "rv-duke08": {
      kind: "review", slug: "2008-duke-math-meet-individual-8", uses: ["N3.1", "N3.2"],
      answer: "24", prompt: "Enter the two-digit ending.",
      solution: String.raw`The weighted binomial sum has a closed form; what is left is a large power of $2$ modulo $100$. Since $100=4\cdot25$ and the power of $2$ is invisible modulo $25$, split the modulus ({{go:N3.1.1|informative moduli}}) and reduce the exponent by the order ({{go:N3.2:exact|exact orders}}).

__The sum.__ $k\binom nk=n\binom{n-1}{k-1}$, so
$$\sum_{k=1}^{n}k\binom nk=n\,2^{n-1}=2008\cdot2^{2007}.$$

__Modulo $4$ and $25$.__ Modulo $4$ the value is $0$. Modulo $25$, $2^{10}=1024\equiv-1$, so $2$ has order $20$ and $2^{2007}\equiv2^{7}=128\equiv3$. With $2008\equiv8$, the value is $8\cdot3=24\pmod{25}$. The residue $24$ is also $0$ modulo $4$, so the last two digits are $24$.`
    },
    "rv-chmmc22": {
      kind: "review", slug: "2022-chmmc-individual-15", uses: ["N3.1", "N3.4"],
      answer: "65460", prompt: "Enter $S_{396}$.",
      solution: String.raw`A double sum over a divisor $d$ and a unit $m$: fix $d$ first and ask how the units modulo $n$ fall modulo $d$. The Chinese remainder theorem answers that evenly, as in {{go:N3.2:crtprod|the product of the units}}, and what remains is a sum over divisors ({{go:N3.4:prodform|the product formula}}).

__One divisor.__ For $d\mid n$, the units modulo $n$ reduce onto the units modulo $d$, each unit modulo $d$ being hit $\frac{\varphi(n)}{\varphi(d)}$ times. For $d\ge2$ the units modulo $d$ pair off as $u$ and $d-u$, so they add up to $\frac{d\varphi(d)}2$; for $d=1$ every remainder is $0$. So $d$ contributes
$$\frac{\varphi(n)}{\varphi(d)}\cdot\frac{d\,\varphi(d)}2=\frac{\varphi(n)}2\,d.$$

__All divisors.__ $S_n=\frac{\varphi(n)}2\left(\sigma(n)-1\right)$. For $396=2^2\cdot3^2\cdot11$, $\varphi=2\cdot6\cdot10=120$ and $\sigma=7\cdot13\cdot12=1{,}092$, so
$$S_{396}=60\cdot1{,}091=65{,}460.$$`
    },
    "rv-cmimc17g": {
      kind: "review", slug: "2017-cmimc-number-theory-5", uses: ["N3.3", "N3.4"],
      answer: "1152", prompt: "Enter $f(2017)-f(2016)$.",
      solution: String.raw`A gcd of fractions is easiest to understand one prime at a time, with valuations that may be negative ({{go:N3.3.1|valuation algebra}}). Then the condition turns into one about integers, and the difference of two counts is a totient.

__The gcd prime by prime.__ For a prime $p$, write $v_p\left(\frac ab\right)=v_p(a)-v_p(b)$. In lowest terms at most one of $v_p(a)$, $v_p(b)$ is nonzero, and
$$\begin{aligned}&v_p\!\left(\frac{\gcd(ad,bc)}{bd}\right)\\&\quad=\min\!\left(v_p(ad),v_p(bc)\right)-v_p(bd)\\&\quad=\min\!\left(v_p\!\left(\tfrac ab\right),v_p\!\left(\tfrac cd\right)\right).\end{aligned}$$
So the gcd of two fractions takes the smaller exponent of each prime, exactly as for integers, and $\gcd(Km,Kn)=K\gcd(m,n)$.

__An integer count.__ So $\gcd(m,n)=\frac1K$ exactly when $\gcd(Km,Kn)=1$. Here every prime $p$ has $\min\left(v_p(Km),v_p(Kn)\right)=0$, so both exponents are at least $0$: $x=Km$ and $y=Kn$ are integers, coprime, with $1\le x,y\le K-1$. Conversely every such pair gives $m=\frac xK$, $n=\frac yK$. So $f(K)$ counts the coprime ordered pairs in $\{1,\dots,K-1\}^2$.

__The difference.__ The pairs counted by $f(2017)$ and not by $f(2016)$ have a coordinate equal to $2016$. Both coordinates equal to $2016$ is not coprime, so
$$\begin{aligned}f(2017)-f(2016)&=2\varphi(2016)\\&=2\cdot576=1152,\end{aligned}$$
with $\varphi\left(2^5\cdot3^2\cdot7\right)=16\cdot6\cdot6$ ({{go:N3.4:prodform|the product formula}}).`
    },
    "rv-cmimc17s": {
      kind: "review", slug: "2017-cmimc-number-theory-6", uses: ["N3.2", "N3.8"],
      answer: "987546", prompt: "Enter $N$.",
      solution: String.raw`A swap of two digits changes the number by a product of a digit difference and a difference of place values ({{go:N3.8.1|positional constraints}}). Divisibility of that product by $7$ is decided by the order of $10$ modulo $7$ ({{go:N3.2:exact|exact orders}}).

__What a swap does.__ Let digits $a$ and $b$ sit at places $10^i$ and $10^j$, $i>j$. Swapping them changes $N$ by
$$(a-b)\left(10^j-10^i\right)=-(a-b)\,10^j\left(10^{i-j}-1\right).$$
Since $7\mid N$, the new number is a multiple of $7$ exactly when $7$ divides this. The order of $10$ modulo $7$ is $6$, so that happens exactly when $7\mid a-b$ or $6\mid i-j$.

__The constraints.__ So $N$ qualifies exactly when its digits are distinct, no two differ by $7$ (the pairs $\{0,7\}$, $\{1,8\}$, $\{2,9\}$), and no two places are $6$ apart, that is, $N$ has at most $6$ digits.

__The largest.__ A six-digit candidate above $987546$ must begin $987$, and then $0,1,2$ are excluded, so its last three digits come from $3,4,5,6$. In decreasing order, $987654$, $987653$, $987645$, $987643$, $987635$, $987634$, $987564$, $987563$ leave remainders $3,2,1,6,5,4,4,3$ modulo $7$, and $987546=7\cdot141078$. Its digits meet the constraints, so $N=987546$.`
    },
    "rv-smt14": {
      kind: "review", slug: "2014-smt-advanced-8", uses: ["N3.3", "N3.9"],
      answer: "1007, 671", ordered: true, prompt: "Write $a_{2014}=2^x3^y$. Enter $x$ and $y$ in that order, separated by a comma.",
      solution: String.raw`The smallest number divisible by each of several numbers is their lcm, and an lcm is computed one prime at a time: its exponent is a maximum of exponents ({{go:N3.3.1|valuation algebra}}). Each exponent sequence then solves a small optimization over splittings of $n$ ({{go:N3.9.3|discrete optimization}}).

__The recursion.__ For $n\ge4$, $a_n=\operatorname{lcm}_{1\le i\le n-1}\left(a_ia_{n-i}\right)$, the term $i=0$ being automatic. So for each prime $p$, $e_n=v_p(a_n)$ satisfies
$$e_n=\max_{1\le i\le n-1}\left(e_i+e_{n-i}\right).$$
The starting values $1,1,2,6$ involve only $2$ and $3$, so every other prime has $e_n=0$ throughout.

__The prime $2$.__ The start is $0,0,1,1$, which is $\left\lfloor\frac n2\right\rfloor$. If $e_k=\left\lfloor\frac k2\right\rfloor$ for $k<n$, every term is at most $\left\lfloor\frac i2\right\rfloor+\left\lfloor\frac{n-i}2\right\rfloor\le\left\lfloor\frac n2\right\rfloor$, and $i=2$ attains it. So $v_2\left(a_{2014}\right)=1007$.

__The prime $3$.__ The start $0,0,0,1$ is $\left\lfloor\frac n3\right\rfloor$, and the same argument with $i=3$ gives $v_3\left(a_{2014}\right)=671$.

So $a_{2014}=2^{1007}\cdot3^{671}$: the best splitting of $2014$ into blocks collects as many $2$s, or as many $3$s, as possible.`
    },
    "rv-cmimc21s": {
      kind: "review", slug: "2021-cmimc-algebra-and-number-theory-division-2-7", uses: ["N3.3", "N3.4"],
      answer: "1481", prompt: "Enter the number of integers.",
      solution: String.raw`$\sigma$ is multiplicative, and $n$, $2n$, $3n$ differ only at the primes $2$ and $3$. So after the {{go:N3.4:prodform|product formula}} everything cancels except the factors at $2$ and $3$, and the condition depends only on $v_2(n)$ and $v_3(n)$ ({{go:N3.3.1|valuations}}).

__Reduction.__ Write $n=2^a3^bm$ with $\gcd(m,6)=1$, and let $A=\sigma\left(2^a\right)=2^{a+1}-1$ and $B=\sigma\left(3^b\right)=\frac{3^{b+1}-1}2$. Then $\sigma\left(2^{a+1}\right)=2A+1$ and $\sigma\left(3^{b+1}\right)=3B+1$, and after dividing by $\sigma(m)$ the condition reads
$$A(3B+1)\ge B\left(A+2A+1\right),$$
that is, $A\ge B$, or $2^{a+2}-2\ge3^{b+1}-1$. Since $2^{a+2}\ne3^{b+1}$, this is $2^{a+2}>3^{b+1}$.

__The count.__
- $b=0$: always. These are the $2021-673=1348$ non-multiples of $3$.
- $b=1$: $a\ge2$, so $n=12k$ with $3\nmid k$, $k\le168$: $168-56=112$.
- $b=2$: $a\ge3$, so $n=72k$, $3\nmid k$, $k\le28$: $28-9=19$.
- $b=3$: $a\ge5$, so $n=864k$, $k\le2$: $2$.
- $b\ge4$: $a\ge6$ and $81\cdot64>2021$: none.

The total is $1348+112+19+2=1481$.`
    },
    "rv-aime20": {
      kind: "review", slug: "2020-aime-ii-5", uses: ["N3.8", "N3.9"],
      answer: "151", prompt: "Enter the remainder.",
      solution: String.raw`The question asks for the least $n$ whose digit sums reach a threshold, so work backward from the threshold: the least number with a given base-$b$ digit sum puts the largest digits at the bottom ({{go:N3.8.3|digit sums}}, {{go:N3.9.3|extremal integers}}).

__The threshold.__ The base-sixteen numeral of $g(n)$ needs a letter exactly when $g(n)\ge10$. A base-eight numeral with digit sum at least $10$ has at least two digits, and if its leading digit is $1$ or $2$ the sum is at most $9$. So $f(n)\ge3\cdot8+7=31$, and $f(n)=31=37_8$ gives digit sum $10$.

__The least $n$.__ So we need the least $n$ whose base-four digit sum is $31$ or more. Ten base-four digits sum to at most $30$, so $n$ has at least eleven, and among eleven-digit numerals with sum $31$ the least is $1$ followed by ten $3$s:
$$N=2\cdot4^{10}-1=2097151.$$
The remainder modulo $1000$ is $151$.`
    },
    "rv-aime17": {
      kind: "review", slug: "2017-aime-i-13", uses: ["N3.6", "N3.9"],
      answer: "59", prompt: "Enter the remainder.",
      solution: String.raw`A statement for every $n$ fails only where the gap between consecutive cubes is wide compared with $n$. The gap ratio $\left(\frac{k+1}k\right)^3$ shrinks with $k$, so only a few small $k$ can fail, and the bound leaves a finite check ({{go:N3.6.4|bounding and finite search}}, {{go:N3.9.3|extremes}}).

__When $n$ fails.__ Let $k^3\le n<(k+1)^3$. The first cube above $n$ is $(k+1)^3$, so $n$ fails exactly when $(k+1)^3>mn$. The failing $n$ in this block are those with
$$k^3\le n<\frac{(k+1)^3}m,$$
and $Q(m)$ is one more than the largest failing $n$.

__Large $m$.__ For $k\ge1$, $(k+1)^3\le8k^3\le8n$, so nothing fails when $m\ge8$: $Q(m)=1$ for $m=8,\dots,2017$, a total of $2010$.

__Small $m$.__
- $m=4,5,6,7$: only $k=1$, $n=1$ fails, since $\frac{27}8<4$. So $Q(m)=2$.
- $m=3$: $n=1,2$ ($k=1$) and $n=8$ ($k=2$, $8<9$); $\frac{64}{27}<3$. So $Q(3)=9$.
- $m=2$: $\left(\frac{k+1}k\right)^3>2$ for $k\le3$ only, and the largest failing $n$ is $31<\frac{64}2$. So $Q(2)=32$.

The sum is $2010+4\cdot2+9+32=2059$, remainder $59$.`
    },
    "rv-pumac08": {
      kind: "review", slug: "2008-pumac-division-a-number-theory-10", uses: ["N3.6", "N3.9"],
      answer: "9", prompt: "Enter $n$.",
      solution: String.raw`A least $n$ needs a lower bound and a construction ({{go:N3.9.4|existence and construction}}). Parity gives the first restriction, and then the sizes of the largest possible reciprocals force the smallest denominators one at a time, a finite search pruned by bounds ({{go:N3.6.4|bounding and finite search}}).

__$n$ is odd.__ Multiply by the odd number $L=a_1a_2\cdots a_n$: each $\frac L{a_i}$ is odd, and their sum is $L$, so $n$ is odd. And $n\ne1$, since $a_1\ne1$.

__$n\ne3,5$.__ The reciprocals of the five smallest candidates, $\frac13+\frac15+\frac17+\frac19+\frac1{11}$, add up to less than $0.88$.

__$n\ne7$.__ Suppose seven work, in increasing order. Without $3$, the largest possible sum is $\frac15+\frac17+\cdots+\frac1{17}<0.75$, so $a_1=3$. Repeating with what is left:
- without $5$: $\frac17+\cdots+\frac1{17}<0.55<\frac23$, so $a_2=5$, leaving $\frac7{15}$;
- without $7$: $\frac19+\cdots+\frac1{17}<0.41$, so $a_3=7$, leaving $\frac{34}{105}$;
- without $9$: $\frac1{11}+\cdots+\frac1{17}<0.30$, so $a_4=9$, leaving $\frac{67}{315}$;
- without $11$: $\frac1{13}+\frac1{15}+\frac1{17}<0.21$, so $a_5=11$, leaving $\frac{422}{3465}$.

The last two satisfy $\frac1{a_6}+\frac1{a_7}=\frac{422}{3465}$ with $13\le a_6<\frac{2\cdot3465}{422}<17$, so $a_6=13$ or $15$. Then $\frac1{a_7}$ is $\frac{2021}{45{,}045}$ or $\frac{191}{3465}$, neither a unit fraction.

__$n=9$ works.__ Continuing from $\frac{422}{3465}$ with $15$, $35$, $45$: $422-231-99-77=15$, and $\frac{15}{3465}=\frac1{231}$. So
$$\begin{gathered}\tfrac13+\tfrac15+\tfrac17+\tfrac19+\tfrac1{11}\\+\tfrac1{15}+\tfrac1{35}+\tfrac1{45}+\tfrac1{231}=1,\end{gathered}$$
and the least $n$ is $9$.`
    },
    "rv-balanced": {
      kind: "review", uses: ["N3.7", "N3.2", "N3.9"],
      problem: String.raw`Call a positive integer $n$ balanced if $1+2+\cdots+n$ is a perfect square. How many balanced integers less than $10^{100}$ are multiples of $7$?`,
      answer: "43", prompt: "Enter the number of integers.",
      solution: String.raw`A triangular number that is a square is a quadratic equation in two unknowns, and completing the square turns it into a Pell equation ({{go:N3.7:fund|the fundamental unit}}). Its solutions form a chain with a linear recurrence ({{go:N3.7:trace|the trace recurrence}}), and a recurrence is periodic modulo $7$ ({{go:N3.2.3|cycles of sequences}}).

__The Pell equation.__ $\frac{n(n+1)}2=m^2$ is $4n^2+4n+1=8m^2+1$, that is,
$$(2n+1)^2-8m^2=1.$$
The fundamental solution of $x^2-8y^2=1$ is $3+\sqrt8$, so the positive solutions are $x_k+m_k\sqrt8=\left(3+\sqrt8\right)^k$, $k\ge1$. Every such $x$ is odd ($x^2=1+8m^2$), so each $k$ gives one balanced $n_k=\frac{x_k-1}2$: $1,8,49,288,\dots$

__Modulo $7$.__ The trace of $3+\sqrt8$ is $6$, so $x_{k+1}=6x_k-x_{k-1}$, with $x_0=1$, $x_1=3$. Modulo $7$ the terms run $1,3,3,1,3,3,\dots$, with period $3$. Now $7\mid n_k$ exactly when $2n_k+1=x_k\equiv1\pmod7$, that is, when $3\mid k$.

__The bound.__ $x_k=\frac{\left(3+\sqrt8\right)^k+\left(3-\sqrt8\right)^k}2$, and $n<10^{100}$ means $x_k<2\cdot10^{100}+1$, so essentially $\left(3+\sqrt8\right)^k<4\cdot10^{100}$. With $\log_{10}\left(3+\sqrt8\right)\approx0.76555$,
$$\begin{aligned}131\cdot0.76555&\approx100.29,\\132\cdot0.76555&\approx101.05,\end{aligned}$$
and $\log_{10}\left(4\cdot10^{100}\right)\approx100.60$ lies between them. So $k=1,\dots,131$, and the multiples of $3$ among them number $43$.`
    },
    "rv-smt13": {
      kind: "review", slug: "2013-smt-advanced-10", uses: ["N3.1", "N3.3", "N3.4"],
      answer: "652", prompt: "Enter the number of integers $b$.",
      solution: String.raw`"$\frac Nk$ is a perfect $k$th power" is a congruence on every exponent of $N$: $v_p(N)\equiv v_p(k)\pmod k$ ({{go:N3.3.1|valuation algebra}}). Three such conditions on one exponent are a system of congruences with moduli $17$, $18$, $b$ that need not be coprime ({{go:N3.1:merge|merging two sets of classes}}).

__The exponents.__ For each prime $p$, $e=v_p(N)$ needs $e\equiv v_p(17)\pmod{17}$ and $e\equiv v_p(18)\pmod{18}$, which combine to one class modulo $306$:
- $p=2$: $e\equiv0\pmod{17}$, $e\equiv1\pmod{18}$, so $e\equiv289$;
- $p=3$: $e\equiv0$, $e\equiv2$, so $e\equiv272$;
- $p=17$: $e\equiv1$, $e\equiv0$, so $e\equiv18$;
- any other $p$: $e\equiv0$.

Adding $e\equiv v_p(b)\pmod b$ is possible exactly when the two classes agree modulo $g=\gcd(306,b)$; a large enough $e$ then also makes every quotient an integer.

__Which $g$.__
- $g=1$: no condition. These are the $b$ coprime to $2\cdot3\cdot17$.
- $g=2$: $v_2(b)$ odd, $v_3(b)=v_{17}(b)=0$, every other exponent even: $b=2t^2$ with $\gcd(t,51)=1$.
- $g$ odd, other than $1$ ($3,9,17,51,153$): $b$ is odd, so $v_2(b)=0$ must be $\equiv289\pmod g$. That fails whenever $3\mid g$, since $289\equiv1\pmod3$. For $g=17$ the conditions $v_{17}(b)\equiv1$ and $v_p(b)\equiv0$ for the other primes leave $b=17^{1+17j}c^{17}$, and only $17$ itself is at most $2013$.
- $g=34,102,306$: $v_2(b)\equiv289$ modulo $34$, $102$ or $306$ forces $v_2(b)\ge17$.
- $g=6,18$: $v_3(b)\equiv272\equiv2\pmod6$ forces $9\mid b$, so $g=18$, and then $b=2^{1+18i}3^{2+18j}c^{18}$, of which only $18$ is at most $2013$.

__The count.__ Inclusion and exclusion ({{go:N3.4.3|counting coprime integers}}) gives the integers up to $2013$ coprime to $102$:
$$\begin{aligned}2013&-1006-671-118\\&+335+59+39-19=632.\end{aligned}$$
And $2t^2\le2013$ means $t\le31$, of which $21$ are not multiples of $3$ and $20$ are also not $17$. The total is $632+20=652$.`
    },
    "rv-aime99": {
      kind: "review", slug: "1999-aime-7", uses: ["N3.3", "N3.4"],
      answer: "650", prompt: "Enter the number of switches.",
      solution: String.raw`A switch moves once for every label it divides, so the count is a number of multiples, a divisor-count product ({{go:N3.4.1|prime-power tables}}). Divisibility by $4$ of a product is a statement about its $2$-adic valuation ({{go:N3.3.1|valuation algebra}}).

__The moves.__ The switch labeled $2^x3^y5^z$ moves at each step whose label it divides, that is, $(10-x)(10-y)(10-z)$ times. It ends at $A$ exactly when this number is a multiple of $4$. So count the triples $(u,v,w)\in\{1,\dots,10\}^3$ with $4\mid uvw$.

__The complement.__ $v_2(uvw)\le1$ means all three are odd ($5^3=125$ ways) or exactly one is $2\bmod4$, that is, $2$, $6$ or $10$, and the other two are odd ($3\cdot3\cdot5^2=225$ ways). So
$$1000-125-225=650$$
switches end at $A$.`
    },
    "rv-cmimc18": {
      kind: "review", slug: "2018-cmimc-number-theory-8", uses: ["N3.1", "N3.6"],
      answer: "19", prompt: "Enter $r$.",
      solution: String.raw`The quotient of a cubic by a linear expression is about the size of $r^2$, so $r$ is pinned to a short range ({{go:N3.6.4|bounding and finite search}}); a congruence modulo $3=\gcd(3,249)$ then narrows the choice of $p,q$ ({{go:N3.1.1|informative moduli}}).

__The size of $r$.__ $r^3<p^3+q^3+r^3=249(p+q+r)<747r$, so $r^2<747$ and $r\le23$. And $p^3+q^3+r^3<r^2(p+q+r)$, so $r^2>249$ and $r\ge17$.

__A congruence.__ $t^3\equiv t\pmod3$ and $3\mid249$, so $3\mid p+q+r$.

__The search.__ Let $h(t)=t^3-249t$; the equation is $h(p)+h(q)=-h(r)$. For the small primes, $h$ takes the values
$$\begin{aligned}&h(2)=-490,\ h(3)=-720,\ h(5)=-1{,}120,\\&h(7)=-1{,}400,\ h(11)=-1{,}408,\\&h(13)=-1{,}040,\ h(17)=680,\ h(19)=2{,}128.\end{aligned}$$
- $r=17$: $-h(17)=-680$, but any two of the values for $p,q\le13$ sum to less than $-1{,}200$.
- $r=23$: $-h(23)=-6{,}440$, below every sum of two.
- $r=19$: $-h(19)=-2{,}128=-720-1{,}408$, so $(p,q)=(3,11)$, and $3+11+19=33$ is a multiple of $3$, as it must be.

So $r=19$: $\frac{27+1{,}331+6{,}859}{33}=\frac{8{,}217}{33}=249$.`
    },
    "rv-aime23": {
      kind: "review", slug: "2023-aime-ii-5", uses: ["N3.1", "N3.6"],
      answer: "719", prompt: "Enter $p+q$.",
      solution: String.raw`Reducing $55r$ to lowest terms depends on how much of $55$ the denominator absorbs, an unknown divisor that splits the problem into four cases ({{go:N3.1.3|unknown divisors}}). Each case is a linear equation solved with coprimality ({{go:N3.6.2|divisor classification}}).

Let $r=\frac ab$ in lowest terms and $g=\gcd(55,b)$. Then $55r=\frac{(55/g)a}{b/g}$, and this is in lowest terms. The condition is
$$a+b=\frac{55}g\,a+\frac bg.$$
- $g=1$: $54a=0$; $g=55$: $54b=0$. Neither is possible.
- $g=5$: $a+b=11a+\frac b5$, so $2b=25a$. With $\gcd(a,b)=1$, $a=2$, $b=25$, and indeed $\gcd(55,25)=5$.
- $g=11$: $a+b=5a+\frac b{11}$, so $5b=22a$: $a=5$, $b=22$, and $\gcd(55,22)=11$.

So $S=\left\{\frac2{25},\frac5{22}\right\}$, with sum $\frac{44+125}{550}=\frac{169}{550}$, in lowest terms. The answer is $169+550=719$.`
    },
    "rv-cmimc21f": {
      kind: "review", slug: "2021-cmimc-algebra-and-number-theory-division-1-6", uses: ["N3.1", "N3.9"],
      answer: "7800", prompt: "Enter the remainder.",
      solution: String.raw`$22499=149\cdot151$, the product of the two bases, so the remainder of the numerator modulo $22499$ comes from Fermat's theorem and the Chinese remainder theorem ({{go:N3.1:recon|reconstruction}}). Removing that remainder turns the floor into an exact quotient ({{go:N3.9.1|floors}}), which can be reduced modulo $10^4$ because $22499$ is a unit there.

__The remainder.__ Let $X=149^{151}+151^{149}$. Modulo $149$, $X\equiv151^{149}\equiv151\equiv2$; modulo $151$, $X\equiv149^{151}\equiv149\equiv-2$. The residue $R=2+149k$ needs $149k\equiv-4$, that is, $-2k\equiv-4\pmod{151}$, so $k=2$ and $R=300$. Hence
$$\left\lfloor\frac X{22499}\right\rfloor=\frac{X-300}{22499}.$$

__Modulo $10^4$.__ Since $150^4\equiv0$, $150^2\equiv2500$ and $150^3\equiv5000$, the binomial theorem gives
$$\begin{aligned}151^{149}&\equiv1+2350+5000=7351,\\149^{151}&\equiv-\left(1-2650+2500-5000\right)\equiv5149,\end{aligned}$$
using $\binom{149}2\cdot2500\equiv5000$, $\binom{149}3$ even, $\binom{151}2\cdot2500\equiv2500$ and $\binom{151}3$ odd. So $X\equiv2500$ and $X-300\equiv2200$.

__The division.__ $22499\equiv2499=-(1-2500)$, and $(1-2500)(1+2500)\equiv1$, so $22499^{-1}\equiv-2501\equiv7499$. The quotient is
$$2200\cdot7499\equiv7800\pmod{10^4}.$$`
    },
    "rv-arml16": {
      kind: "review", slug: "2016-arml-individual-10", uses: ["N3.2", "N3.3"],
      answer: "1321", prompt: "Enter the prime.",
      solution: String.raw`Rewritten in powers of $2$, the number is $x^2-x+1$ with $x=2^{10}$, a factor of $2^{30}+1$. The primes of such a factor are controlled by the order of $2$ ({{go:N3.2:exact|exact orders}}, {{go:N3.3.4|prime divisors of powers}}), and that leaves only a few candidates.

__The number.__ $13^4-172^2=169^2-172^2=-3\cdot341=-1{,}023$, so the number is
$$2^{20}-2^{10}+1=x^2-x+1=\frac{x^3+1}{x+1}.$$

__Which primes.__ Let $q$ divide it. Then $q\mid x^3+1=2^{30}+1$, so $2^{30}\equiv-1$ and the order $d$ of $2$ modulo $q$ divides $60$ but not $30$: $d\in\{4,12,20,60\}$. The primes of order $4$ or $20$ divide $2^{20}-1=3\cdot5^2\cdot11\cdot31\cdot41$, and they are $5$ and $41$. Both divide $x+1=1{,}025$, and at $x\equiv-1$ the value is $3$, not $0$. The order $12$ means $q\mid2^{12}-1=3^2\cdot5\cdot7\cdot13$, and only $13$ has that order. The order $60$ means $q\equiv1\pmod{60}$.

__The factorization.__ $x=1{,}024\equiv-3\pmod{13}$ gives $9+3+1=13$, so $13$ divides it: $1{,}047{,}553=13\cdot80{,}581$. The cofactor's primes are $\equiv1\pmod{60}$, and $61$ works: $80{,}581=61\cdot1{,}321$, with $1{,}321=22\cdot60+1$ prime (no prime up to $36$ divides it). The largest prime divisor is $1{,}321$.`
    },
    "rv-amc26": {
      kind: "review", slug: "2026-amc-12b-25", uses: ["N3.2", "N3.4"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A tower is its base raised to the value of a shorter tower, so towers are counted recursively over the exponents $E$ with $N=a^E$ ({{go:N3.2.2|power towers}}). For a power of $2$ those exponents are the divisors of the exponent, and the count is a sum over divisors ({{go:N3.4.2|weighted divisor sums}}).

__The recursion.__ A tower with value $N$ is $N$ itself or $a^{(\text{tower})}$ whose upper part has a value $E\ge2$ with $a^E=N$. So
$$f(N)=1+\sum_{a^E=N,\ E\ge2}f(E).$$
For $N=2^k$, $a=2^{k/E}$ with $E\mid k$. So $g(k)=f\left(2^k\right)$ satisfies $g(k)=1+\sum_{E\mid k,\,E\ge2}f(E)$.

__Small values.__ Below $16$ the only perfect powers are $4$, $8$, $9$, each with $f=2$; all other $f(E)=1$. Then
$$\begin{aligned}&g(1),\dots,g(7)=1,2,2,4,2,4,2,\\&g(8),\dots,g(13)=6,4,4,2,7,2,\end{aligned}$$
for example $g(12)=1+f(2)+f(3)+f(4)+f(6)+f(12)=7$.

__The answer.__ $8192=2^{13}$, whose divisors $E\ge2$ are $2^i$, $1\le i\le13$, and $f\left(2^i\right)=g(i)$. So
$$f\left(2^{8192}\right)=1+\sum_{i=1}^{13}g(i)=1+42=43,$$
choice (D).`
    },
    "rv-amc21": {
      kind: "review", slug: "2021-fall-amc-12b-25", uses: ["N3.1", "N3.9"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Comparing $R(n)$ with $R(n+1)$ is a question about how each remainder steps: up by $1$, or back to $0$ when the divisor divides $n+1$ ({{go:N3.1.3|congruences with unknown divisors}}). That turns the equation into a condition on which of $2,\dots,10$ divide $n+1$, and the constraints between those divisors leave a short search ({{go:N3.9.4|integer existence}}).

__The step.__ For each $k$, the remainder of $n+1$ is one more than that of $n$, unless $k\mid n+1$, when it drops from $k-1$ to $0$, a change of $-(k-1)$. So
$$R(n+1)-R(n)=9-\sum_{\substack{2\le k\le10\\k\mid n+1}}k.$$

__The condition.__ So the divisors of $m=n+1$ among $2,\dots,10$ must add up to $9$. The sets with sum $9$ are $\{9\}$, $\{2,7\}$, $\{3,6\}$, $\{4,5\}$, $\{2,3,4\}$. A set containing $9$ must contain $3$, one containing $6$ or $4$ must contain $2$, and one containing $2$ and $3$ must contain $6$. Only $\{2,7\}$ survives: $14\mid m$, while $3$, $4$, $5$ do not divide $m$.

__The count.__ With $11\le m\le100$, the multiples of $14$ are $14,28,42,56,70,84,98$; removing the multiples of $4$, $3$ or $5$ leaves $14$ and $98$. So $n=13$ and $n=97$: two values, choice (C).`
    },
    "rv-aime02": {
      kind: "review", slug: "2002-aime-i-9", uses: ["N3.1", "N3.9"],
      answer: "757", prompt: "Enter the sum.",
      solution: String.raw`Each painter paints one residue class, so the question is when three classes, with moduli $h$, $t$, $u$, split the positive integers exactly ({{go:N3.1:merge|merging sets of classes}}). Following the first few pickets, each of which must have exactly one painter, forces the moduli ({{go:N3.9.4|existence and construction}}).

__$h\ge3$.__ If $h=1$ Harold paints picket $2$; if $h=2$ he paints picket $3$.

__$h=3$.__ Harold paints $1,4,7,\dots$. Picket $5$ needs Tanya ($t=3$) or Ulysses ($u=2$), and $u=2$ would paint $7$. So $t=3$, Tanya paints $2,5,8,\dots$, and the multiples of $3$ are left, so $u=3$: $333$.

__$h=4$.__ Harold paints $1,5,9,\dots$. Picket $4$ needs $t=2$ ($u=1$ would paint $5$), so Tanya paints all even pickets, and the class $3\bmod4$ is left: $u=4$, giving $424$.

__$h\ge5$.__ Pickets $4$ and $5$ are not Harold's. Picket $4$ forces $t=2$, since $u=1$ would paint every picket from $3$ on, and then picket $5$ forces $u=2$, so Tanya and Ulysses between them paint every picket from $2$ on, including Harold's picket $h+1$.

The paintable integers are $333$ and $424$, with sum $757$.`
    },
    "rv-smt24": {
      kind: "review", slug: "2024-smt-discrete-8", uses: ["N3.2", "N3.3"],
      answer: "248", prompt: "The number is a power of $257$. Enter the exponent.",
      hints: [String.raw`What is $\sum_{k=0}^{256}k^m$ modulo $257$, for each exponent $m$?`],
      solution: String.raw`A sum over all residues of a power has a closed form from a primitive root ({{go:N3.2.4|primitive roots}}). Then the condition is linear in the coefficients, and which coefficients appear is decided by $2$-adic valuations, since $256=2^8$ ({{go:N3.3.1|valuation algebra}}).

__Power sums.__ Let $p=257$ and $g$ a primitive root. For $m\ge1$, $\sum_{k=0}^{p-1}k^m=\sum_{s=0}^{p-2}g^{sm}$, a geometric series that is $0$ unless $g^m\equiv1$, that is, unless $256\mid m$, when it is $p-1\equiv-1$. For $m=0$ each of the $p$ terms is $1$, so the sum is $0$.

__The conditions.__ With $P(x)=\sum_{i=0}^{256}c_ix^i$,
$$\sum_{k=0}^{256}P\!\left(k^j\right)\equiv-\sum_{\substack{1\le i\le256\\256\mid ij}}c_i\pmod{257}.$$
Now $256\mid ij$ exactly when $v_2(i)\ge8-v_2(j)$. So as $j$ varies the conditions are
$$T_s=\sum_{2^s\mid i}c_i\equiv0,\qquad s=0,1,\dots,8,$$
the sums over $i\le256$ divisible by $2^s$.

__The count.__ $T_8=c_{256}$, and $T_s$ is the first of these sums to contain $c_{2^s}$. So the nine conditions fix $c_{256}$, $c_{128},\dots,c_1$ in turn, whatever the other $248$ coefficients are. There are $257^{248}$ cool polynomials.`
    },
    "rv-cmimc20": {
      kind: "review", slug: "2020-cmimc-algebra-and-number-theory-9", uses: ["N3.5", "N3.6"],
      answer: "30024", prompt: "Enter the number of pairs.",
      hints: [String.raw`Which classical identity has the shape $a^3+b^3+c^3-3abc$?`],
      solution: String.raw`The expression is $a^3+b^3+c^3-3abc$ with $c=1$, which factors, and the quadratic factor is the form $s^2-st+t^2$ of {{go:N3.6:eis|triangles with a 120° angle}}. Counting its zeros modulo $p$ needs to know whether $-3$ is a square ({{go:N3.5:recip|quadratic reciprocity}}).

__The factors.__ $x^3+y^3+1-3xy=(x+y+1)\left(x^2+y^2+1-xy-x-y\right)$. With $x=s+1$, $y=t+1$ the second factor is $s^2-st+t^2$. As $x$ and $y$ run over $1,\dots,p$, so do $s$ and $t$ over all residues.

__$A$: $x+y+1\equiv0$.__ One $y$ for each $x$: $p$ pairs.

__$B$: $s^2-st+t^2\equiv0$.__ Multiply by $4$: $(2s-t)^2\equiv-3t^2$. If $t\equiv0$ then $s\equiv0$. Since $p=10009\equiv1\pmod3$, $-3$ is a nonzero square modulo $p$, so each $t\not\equiv0$ gives two values of $s$. So $|B|=1+2(p-1)=2p-1$.

__$A\cap B$.__ Here $s+t=-3$, and $s^2-st+t^2=(s+t)^2-3st=9-3st$, so $st\equiv3$. Then $s$ and $t$ are the roots of $z^2+3z+3$, whose discriminant $-3$ is a nonzero square: two ordered pairs.

So the count is $p+(2p-1)-2=3p-3=30024$.`
    },
    "rv-aime19": {
      kind: "review", slug: "2019-aime-ii-12", uses: ["N3.4", "N3.6"],
      answer: "47", prompt: "Enter the number of sequences.",
      hints: [String.raw`Every term is a multiple of the first. Once the first term is removed, what is left?`],
      solution: String.raw`Every term is a multiple of the first, so dividing by it leaves a shorter progressive sequence with a smaller sum: a recursion over divisors ({{go:N3.4.2|divisor sums}}) that descends quickly to small cases ({{go:N3.6.4|descent and finite search}}).

__The recursion.__ Let $G(k)$ count the progressive sequences with sum $k$ and first term at least $2$. If the first term is $d$, then $d\mid k$, and dividing the rest by $d$ leaves a sequence with sum $\frac kd-1$ and first term at least $2$, or nothing if $d=k$. So
$$G(k)=\sum_{\substack{d\mid k\\d\ge2}}\left([d=k]+G\!\left(\tfrac kd-1\right)\right),$$
with $G(0)=G(1)=0$. The sequences with sum $360$ number $G(360)$ plus those that start with $1$, which number $G(359)=1$, since $359$ is prime.

__Small values.__ $G(q)=1$ for a prime $q$. Also
$$\begin{aligned}&G(4)=G(2)=G(3)=G(5)=G(7)=1,\\&G(6)=G(8)=G(9)=G(10)=2,\\&G(14)=G(16)=3,\ G(12)=G(21)=4.\end{aligned}$$
From these, $G(119)=1+G(16)+G(6)=6$, $G(44)=1+G(21)+G(10)+G(3)+G(1)=8$, $G(39)=1+G(12)+G(2)=6$ and $G(35)=1+G(6)+G(4)=4$.

__The total.__ The divisors $d\ge2$ of $360$ give $\frac{360}d-1$ equal to
$$\begin{aligned}&179,119,89,71,59,44,39,35,29,23,\\&19,17,14,11,9,8,7,5,4,3,2,1,0,\end{aligned}$$
with $G$ values $1,6,1,1,1,8,6,4,1,1,1,1,3,1,2,2,1,1,1,1,1,0,0$, which add up to $45$. With the $1$ for $d=360$, $G(360)=46$, and the answer is $46+1=47$.`
    },
    "rv-cmimc19": {
      kind: "review", slug: "2019-cmimc-algebra-and-number-theory-10", uses: ["N3.1", "N3.2", "N3.3"],
      answer: "19", prompt: "Enter the number of integers.",
      hints: [String.raw`What does the constant term say about the product of the units?`, String.raw`For $n=2m$ with $m$ odd, what does the identity say modulo $2$?`],
      solution: String.raw`An identity between polynomials modulo $n$ holds exactly when it holds modulo each prime power of $n$, coefficient by coefficient ({{go:N3.1:merge|the Chinese remainder theorem}}). The constant term is the product of the units ({{go:N3.2:crtprod|products of units}}), and the other coefficients are binomial coefficients whose valuations are counted by borrows ({{go:N3.3:borrow|counting by borrows}}).

Let $f_n(x)=\prod_k(x-k)$ over the units $k$ modulo $n$, so the question is when $f_n\equiv x^{\varphi(n)}-1\pmod n$.

__The constant term.__ For $n\ge3$, $\varphi(n)$ is even, so $f_n(0)$ is the product of the units, and it must be $\equiv-1$. That happens only for $n=4$, $p^a$ and $2p^a$ with $p$ an odd prime (N3.2.5). Otherwise the product is $\equiv1\not\equiv-1$.

__Primes and $4$.__ For a prime $p$, the $p-1$ units are the roots of $x^{p-1}-1$ modulo $p$, so $x^{p-1}-1\equiv f_p$; and $n=2$ works too. For $n=4$, $(x-1)(x-3)=x^2-4x+3\equiv x^2-1$.

__$n=2p^a$.__ Every unit is odd, so modulo $2$, $f_n\equiv(x+1)^{\varphi(n)}$. This is $x^{\varphi(n)}+1$ only if $\binom{\varphi(n)}j$ is even for $0<j<\varphi(n)$. If $\varphi(n)$ is not a power of $2$, take $j$ its lowest binary digit: $j+(\varphi(n)-j)$ has no carries, so that coefficient is odd. So $p^{a-1}(p-1)$ is a power of $2$: $a=1$ and $p=2^e+1$. Conversely, for such $p$ the units modulo $2p$ fall once into each nonzero class modulo $p$, so $f_{2p}\equiv f_p\pmod p$, and $(x+1)^{2^e}\equiv x^{2^e}+1\pmod2$. Below $25$ these primes are $3$, $5$, $17$, so $n=6,10,34$.

__$n=p^a$, $a\ge2$, $p$ odd.__ Work modulo $p^2$. Each unit $r+pt$ modulo $p^2$ ($1\le r\le p-1$, $0\le t\le p-1$) is hit $p^{a-2}$ times by the units modulo $p^a$. For fixed $r$, with $y=x-r$,
$$\begin{aligned}\prod_{t=0}^{p-1}(y-pt)&\equiv y^p-p\cdot\tfrac{p(p-1)}2\,y^{p-1}\\&\equiv y^p\pmod{p^2}.\end{aligned}$$
So $f_n\equiv g(x)^{p^{a-1}}$ with $g=\prod_r(x-r)=x^{p-1}-1+p\,h(x)$, and since $(G+ph)^p\equiv G^p\pmod{p^2}$,
$$f_n\equiv\left(x^{p-1}-1\right)^{p^{a-1}}\pmod{p^2}.$$
The coefficient $\binom{p^{a-1}}{p^{a-2}}$ appears there, and subtracting $p^{a-2}$ from $p^{a-1}$ in base $p$ makes one borrow, so its valuation is $1$: it is not $0$ modulo $p^2$, while $x^{\varphi(n)}-1$ has no middle terms. So no such $n$ works.

__The count.__ The $15$ primes up to $47$, and $4$, $6$, $10$, $34$: $19$ integers.`
    }
  }
};
