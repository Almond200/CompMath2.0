// New curriculum, Number Theory II, Chapter N2.11: Number-Theoretic Synthesis
// (number-theory-2/N2.11). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.11.md
// (batch plan: curriculum/batches/B23-number-theory-ii-digits-and-synthesis.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_11.py (direct search with exact integers); the figure by figures/n2_11.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.11"] = {
  title: "Number-Theoretic Synthesis",
  opening: {
    body: String.raw`{{item:open-synth}}

That count can be done in two ways. Inclusion and exclusion subtracts the multiples of $2$, $3$ and $5$ and adds back the overlaps. Blocks of $30$ notice that the condition depends only on $n\bmod30$, so every block of $30$ consecutive integers holds the same number, $\varphi(30)=8$. Both work here. With a fourth condition, say $n\equiv1\pmod7$, inclusion and exclusion grows to sixteen terms, while blocks of $210$ still take two lines.

This chapter has no new theorems. Its problems need two or more chapters of this volume at once, and the skill is choosing: which representation makes the problem small, which tool sees the information the problem asks about, and how to know the list of answers is complete. The table is a map of the volume by the signal in the problem.

| What the problem says | What to reach for | Where |
| a condition that depends on $n\bmod m$ | blocks of $m$, the Chinese remainder theorem | N2.1, N2.4 |
| a power to a large exponent | orders, Euler, the CRT on the modulus | N2.2, N2.3 |
| how many times $p$ divides | valuations, Legendre, lifting the exponent | N2.5 |
| a square, a cube, a sum of squares | exponents modulo $2$ or $3$; residues | N2.5, N2.6, N2.7 |
| an equation in integers | factoring, size bounds, descent | N2.8, N2.9 |
| digits, a base, a repeating decimal | place value, orders of the base | N2.10 |

Section N2.11.1 counts integers that satisfy several conditions at once. Section N2.11.2 builds the least integer with prescribed properties and proves that nothing smaller works. Section N2.11.3 puts valuations and residues side by side and shows what each can and cannot see. Section N2.11.4 compares two solutions of the same problem and repairs arguments that lost a hypothesis. Section N2.11.5 is an investigation: four short problems, each answered with a reason why its list is complete and a second check.

### What you need

- The whole of this volume, Chapters N2.1 to N2.10, cited by section where it is used.
- Inclusion and exclusion (C2.2; Combinatorics I does two sets, C1.3.4) and the floor count of multiples (N1.1.4, N1.6.1).`
  },
  sections: {
    "N2.11.1": {
      body: String.raw`The opening's second method rests on one fact, which the Chinese remainder theorem extends to several conditions at once.

:::theorem thm-periodic | Counting in blocks | ; periodic counting
Suppose a condition on an integer $n$ depends only on $n\bmod m$, and exactly $k$ of the residues modulo $m$ satisfy it. Then every $m$ consecutive integers contain exactly $k$ that satisfy it, and $1,2,\dots,N$ contain
$$k\left\lfloor\frac Nm\right\rfloor+k',$$
where $k'$ is the number of $n$ from $1$ to $N\bmod m$ that satisfy it.
If conditions modulo pairwise coprime $m_1,\dots,m_r$ are satisfied by $k_1,\dots,k_r$ residues, then together they are satisfied by $k_1k_2\cdots k_r$ residues modulo $m_1m_2\cdots m_r$.
:::

__Proof.__ Any $m$ consecutive integers contain exactly one from each residue class modulo $m$, so exactly $k$ of them satisfy the condition. Split $1,\dots,N$ into $\lfloor N/m\rfloor$ full blocks and a last stretch, which has the same residues as $1,\dots,N\bmod m$. For several conditions, the Chinese remainder theorem (N2.1) matches each choice of one good residue modulo every $m_i$ with exactly one residue modulo the product. $\square$

Being coprime to $30$ is three conditions: odd, not a multiple of $3$, not a multiple of $5$. They are satisfied by $1$, $2$ and $4$ residues modulo $2$, $3$ and $5$, so by $1\cdot2\cdot4=8=\varphi(30)$ residues modulo $30$, as Chapter N2.4 found by another route.

{{item:c-crt}}

{{item:ex-mbmt16}}

A condition need not be about $n$ itself. When it is about the divisors of a fixed number, the divisor's exponents play the role of $n$, and a residue condition becomes a condition on the exponents.

{{item:ex-hmmt13}}

The next problem looks like it is about $\gcd$ and $\operatorname{lcm}$ of large numbers. Reduced one prime at a time, it is four residue conditions, and the long interval is an exact number of blocks.

{{item:ex-bmt23}}

__When to use blocks.__ The signal is a condition that is periodic: it depends on $n\bmod m$ for some $m$ you can name. Inclusion and exclusion is shorter for two or three conditions of the form "a multiple of $d$"; blocks are shorter for residue conditions that are not about multiples, for many conditions, and for long intervals. __The failure case__ is a condition that is not periodic, such as "$n$ is prime" or "$n^2<1{,}000$"; there neither method applies directly, and the count needs a bound or a list.

### Practice

{{item:p-aime07}}

{{item:p-aime20}}

{{item:p-amc25}}

{{item:p-pumac10}}`
    },
    "N2.11.2": {
      body: String.raw`A construction problem asks for an integer with prescribed properties, usually the least one. The work has two halves: find a candidate, and prove that nothing smaller works. The second half is easiest when the conditions separate prime by prime.

:::theorem thm-least | Least integer with exponent conditions | ; least integer, exponent conditions
Suppose a condition on a positive integer $n=\prod p^{e_p}$ is a separate condition on each exponent $e_p$, and for each prime $p$ the allowed exponents include $0$ except for finitely many primes. Then the least such $n$ takes, for every prime, the least allowed exponent.
:::

__Proof.__ The conditions are independent, so the choice of least exponents is allowed. Any other allowed $n$ has $e_p$ at least the least allowed exponent for every $p$, hence is a multiple of this one, and so at least as large. $\square$

{{item:c-pow}}

When the conditions are not about exponents, the proof of minimality comes from the structure instead: a digit forced by one condition, a count forced by another.

{{item:ex-aime84}}

{{item:ex-amc23}}

The last example asks for a least $n$ where the property must hold for every factorization. Here the two halves change places. Every smaller $n$ is ruled out by a single bad factorization, and the $n$ that is the answer needs a proof that it has none.

{{item:ex-aime00}}

__What a construction must show.__ A candidate that works proves an upper bound. The answer needs a lower bound too, and it usually comes from the same reduction that found the candidate: "the exponent of $2$ must be odd and a multiple of $3$, so at least $3$". __The failure case__ is a search that stops at the first success without saying why the earlier values fail. When the property must hold for all choices, the order flips: one bad choice rules a value out, and a proof that no bad choice exists is what makes a value work.

### Practice

{{item:p-hmmt26}}

{{item:p-aime85}}

{{item:p-pumac23}}

{{item:p-pumac10a}}`
    },
    "N2.11.3": {
      body: String.raw`Valuations and residues answer different questions about the same number. The valuation $v_p(N)$ says how many times $p$ divides $N$; it says nothing about what is left. The residue $N\bmod p^k$ says what is left, but only up to $p^k$. Many problems need both: the valuation to remove a known power, then a residue for the rest.

| Question | Tool | Blind to |
| Is $N$ a square, a cube? | $v_p(N)\bmod2$ or $\bmod3$, every $p$ | nothing: exponents decide it |
| Does $p^k$ divide $N$? | $v_p(N)$ (Legendre, LTE) | the rest of $N$ |
| What is $N\bmod m$, $\gcd(N,10)=1$? | orders, the CRT | how many times $2$ or $5$ divides |
| Last nonzero digits of $N$? | $v_2,v_5$ first, then $N/10^{v}$ modulo $4$ and $25$ | neither alone suffices |

{{item:c-lte}}

The first example needs all four rows of the table. The valuations tell how many zeros to strike off and that what is left is a multiple of $4$; the residue modulo $25$ decides the rest.

{{item:ex-amc10}}

{{item:ex-amc03}}

In the next problem the condition is a divisibility by $720=2^4\cdot3^2\cdot5$. Splitting the modulus by the CRT, the parts for $2$ and $3$ turn out to be about whether $n$ is divisible by $2$ and $3$, a valuation question, while the part for $5$ is a genuine residue condition.

{{item:ex-aime17}}

__Choosing.__ Ask what the question is about. "How many factors of $p$", "is it a perfect power", "the least $m$ making it a square" are about exponents: write the factorization and work prime by prime. "What remainder", "which last digits" are about residues: strip the known powers of $p$ with a valuation first, because a residue modulo $p^k$ of a multiple of $p^k$ carries no information. __The failure case__ is reducing an exponent with Euler's theorem when the base is not a unit (N2.2): $2^{100}\bmod 1000$ is not $2^{100\bmod 400}$; split $1000=8\cdot125$, use the valuation for $8$ and Euler for $125$.

### Practice

{{item:p-amc20}}

{{item:p-amc22}}

{{item:p-aime23}}

{{item:p-aime02}}`
    },
    "N2.11.4": {
      body: String.raw`An exact answer is only as good as the argument behind it. This section compares two solutions of the same problem, says which hypotheses each one uses, and repairs arguments that dropped one.

{{item:c-repair}}

The repair in the Checkpoint is typical: a step that is valid under a hypothesis (here, $\gcd(2,10)=1$, which fails) was used without it. Three hypotheses are lost most often in this volume.

1. __Dividing a congruence.__ $ac\equiv bc\pmod m$ gives $a\equiv b\pmod{m/\gcd(c,m)}$, not modulo $m$ (N2.1).
2. __Reducing an exponent.__ $a^{\varphi(m)}\equiv1\pmod m$ needs $\gcd(a,m)=1$ (N2.2).
3. __Positive or nonnegative.__ Representations, coin problems and Diophantine equations change their answers when $0$ is allowed (N2.8).

{{item:ex-aime15}}

{{item:ex-aime18}}

{{item:ex-pumac08}}

__Two solutions are worth the time__ when they use different hypotheses or different information: a factoring argument and a congruence argument, a search over the sparser condition and a search over the other. When they agree, the answer is checked; when they disagree, one of them used something false. __The failure case__ is a second solution that repeats the first in other words, which checks nothing.

### Practice

{{item:p-odd}}

{{item:p-amc22b}}

{{item:p-amc05}}

{{item:p-aime24}}`
    },
    "N2.11.5": {
      body: String.raw`The investigation has four parts, one from each corner of the volume: a power to a large exponent, a number recovered from its divisor count, an integer equation with a finite list, and a decimal period. Each answer must say __why its list of candidates is complete__ and give __a second check__ by a different route. A second check that only repeats the computation does not count.

{{item:c-period}}

{{item:ex-power}}

{{item:ex-bmt21}}

{{item:ex-period6}}

In each Example the completeness step was a divisibility: the modulus split by the CRT, the divisor count factored as $325=5^2\cdot13$, the primes forced to divide $10^6-1$. That is the pattern to look for. An integer problem has a finite list of answers when some quantity is forced to divide a fixed number, or to be smaller than a fixed bound.

### Practice

{{item:p-bmt19}}

{{item:p-aime04}}

{{item:p-period4}}

{{item:p-hmmt13}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- Conditions that depend on $n\bmod m$ are counted in blocks of $m$ ({{ref:thm-periodic}}), and the CRT multiplies the counts for coprime moduli.
- The least integer with conditions on its exponents takes the least allowed exponent for each prime ({{ref:thm-least}}); every other construction needs its own proof that nothing smaller works.
- Valuations decide divisibility by prime powers and perfect powers; residues decide remainders; last nonzero digits and similar questions need both, valuations first.
- A solution states its hypotheses; a second solution that uses different information is a check, and one that repeats the first is not.
- A list of answers is complete when a divisibility or a bound makes it finite and every candidate is checked.

### Signals to look for

- "How many $n\le N$" with several residue or coprimality conditions: name the period $m$ and count one block.
- "The least $n$ such that": separate the conditions prime by prime if you can; otherwise find a candidate and then a lower bound.
- "Last nonzero digits", "the remainder of a factorial or a huge power": strip the powers of $2$ and $5$ (or of the modulus's primes) with valuations, then use the CRT.
- "Find all": find the divisibility or the bound that makes the list finite before searching.

### Where this goes next

Suppose $x\equiv2\pmod6$ and $x\equiv5\pmod9$. Both give remainder $2$ modulo $3$. Substituting $x=2+6t$ gives $6t\equiv3\pmod9$, hence $2t\equiv1\pmod3$. Thus $x\equiv14\pmod{18}$. Changing $5$ to $4$ makes the two original conditions incompatible modulo $3$. Now suppose $100<x<120$. Only $14+5\cdot18=104$ fits. In Chapter N3.1 you will have to decide which conditions narrow the interval fastest, sometimes before you know the modulus.

This chapter ends Number Theory II. Number Theory III returns to each of its threads at contest strength: strategic modular arithmetic and simultaneous constraints (N3.1), orders and towers of powers (N3.2), valuations and exponent lifting (N3.3), arithmetic functions (N3.4), quadratic residues (N3.5) and harder digit and base problems (N3.8).

### Reference cards

- [[crt]] Counting in blocks, with the counts multiplied over coprime moduli.
- [[eulers-totient]] The totient as a count of units inside a larger problem.
- [[legendres-formula]] Valuations of factorials, settled before residues.
- [[lte]] Valuations of differences of powers.
- [[number-of-divisors]] Conditions on exponents, as in the least integer with a given number of divisors.
- [[multiplicative-order]] Orders that decide periods and remainders.
- [[repeating-decimals]] Decimal periods as one part of a mixed problem.`
  },
  items: {
    "open-synth": {
      kind: "checkpoint",
      q: String.raw`How many integers $n$ with $1\le n\le1{,}000$ are coprime to $30$?`,
      answer: "266", prompt: "Enter the number.",
      solution: String.raw`By inclusion and exclusion on the multiples of $2$, $3$ and $5$:
$$\begin{aligned}1{,}000&-500-333-200\\&+166+100+66-33=266.\end{aligned}$$
By blocks: $1{,}000=33\cdot30+10$, each block of $30$ holds $\varphi(30)=8$, and $1,\dots,10$ holds $1$ and $7$. So $33\cdot8+2=266$.`
    },
    "c-crt": {
      kind: "checkpoint",
      q: String.raw`How many integers $n$ with $1\le n\le2026$ are coprime to $30$ and satisfy $n\equiv1\pmod7$?`,
      answer: "78", prompt: "Enter the number.",
      solution: String.raw`The conditions are modulo $30$ and $7$, which are coprime, so by {{ref:thm-periodic}} they are satisfied by $8\cdot1=8$ residues modulo $210$. Since $2026=9\cdot210+136$, the full blocks give $72$. In $1,\dots,136$ the numbers $\equiv1\pmod7$ are $1,8,15,\dots,134$, and those coprime to $30$ are $1$, $29$, $43$, $71$, $113$ and $127$. The total is $72+6=78$.`
    },
    "ex-mbmt16": {
      kind: "example", slug: "2016-mbmt-lower-number-theory-6",
      title: "The 200th number in a periodic list",
      solution: String.raw`Being a multiple of $2$, $3$ or $5$ depends only on $n\bmod30$, and each block of $30$ consecutive integers holds $\varphi(30)=8$ numbers that are none of these. Since $200=25\cdot8$, the $200$th such number is the last one in the $25$th block, $24\cdot30+1,\dots,25\cdot30$. The last number in $1,\dots,30$ coprime to $30$ is $29$, so the answer is $24\cdot30+29=749$.

Check: $749=7\cdot107$ is coprime to $30$, and $749=24\cdot30+29$ leaves $24$ full blocks with $192$ numbers before it and, in its own block, the seven numbers $1,7,11,13,17,19,23$ shifted by $720$.`
    },
    "ex-hmmt13": {
      kind: "example", slug: "2013-hmmt-november-general-6",
      title: "A residue condition on divisors",
      solution: String.raw`$12!=2^{10}\cdot3^5\cdot5^2\cdot7\cdot11$, so a divisor is $d=2^a3^b5^c7^e11^f$. A divisor $\equiv1\pmod3$ is not a multiple of $3$, so $b=0$. Modulo $3$, $2\equiv5\equiv11\equiv-1$ and $7\equiv1$, so
$$d\equiv(-1)^{a+c+f}\pmod3,$$
and the condition is that $a+c+f$ is even. The exponents $a\in\{0,\dots,10\}$, $c\in\{0,1,2\}$ and $f\in\{0,1\}$ give $11\cdot3\cdot2=66$ triples. Since $f$ has one even and one odd choice, exactly half of them, $33$, have $a+c+f$ even. Each pairs with $e\in\{0,1\}$, so there are $66$ divisors.`
    },
    "ex-bmt23": {
      kind: "example", slug: "2023-bmt-discrete-math-6",
      title: "Four conditions in exact blocks",
      solution: String.raw`__Reduce.__ $1734=2\cdot3\cdot17^2$, $\gcd(x+17,x+1732)=\gcd(x+17,1715)$ with $1715=5\cdot7^3$, and $2023=7\cdot17^2$. The $\operatorname{lcm}$ divides $2023$ exactly when each prime's part does:

- $2\nmid x$ and $3\nmid x$ (from $\gcd(x,1734)$; the $17^2$ part always divides $2023$);
- $5\nmid x+17$, that is, $x\not\equiv3\pmod5$;
- $49\nmid x+17$ (the power of $7$ in the $\gcd$ is at most $7$).

__Count in blocks.__ The conditions are modulo $2$, $3$, $5$ and $49$, satisfied by $1$, $2$, $4$ and $48$ residues. By {{ref:thm-periodic}} that is $1\cdot2\cdot4\cdot48=384$ residues modulo $2\cdot3\cdot5\cdot49=1470$. The bound is $210\cdot2023=1470\cdot289$, an exact number of blocks. The integers $0,1,\dots,1470\cdot289-1$ make $289$ full blocks, and $0$ is even, so leaving it out changes nothing:
$$N=289\cdot384=2^7\cdot3\cdot17^2.$$
The requested sum is $7\cdot2+3+2\cdot17=51$.`
    },
    "p-aime07": {
      kind: "practice", slug: "2007-aime-i-1",
      answer: "83", prompt: "Enter the number.",
      solution: String.raw`$n^2$ is a multiple of $24=2^3\cdot3$ when $2v_2(n)\ge3$ and $3\mid n$, that is, when $12\mid n$. And $n^2<10^6$ means $n<1{,}000$. The multiples of $12$ below $1{,}000$ are $12,24,\dots,996=12\cdot83$, so there are $83$.`
    },
    "p-aime20": {
      kind: "practice", slug: "2020-aime-ii-1",
      answer: "231", prompt: "Enter the number.",
      solution: String.raw`$20^{20}=2^{40}5^{20}$. Choosing $m=2^a5^b$ fixes $n=2^{40-2a}5^{20-2b}$, which is a positive integer exactly when $0\le a\le20$ and $0\le b\le10$. That is $21\cdot11=231$ pairs.`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-10b-23",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The square in row $r$ and column $c$ gets $91(r-1)+c$ from Horace and $141(c-1)+r$ from Vera. They are equal when
$$90r+50=140c,\qquad\text{that is,}\qquad 9r+5=14c.$$
Modulo $14$: $9r\equiv-5\equiv9$, and $\gcd(9,14)=1$, so $r\equiv1\pmod{14}$. Write $r=1+14t$; then $14c=14+126t$, so $c=1+9t$. The bounds $r\le141$ and $c\le91$ both give $0\le t\le10$, so there are $11$ squares, choice (C). They lie on a straight line, shown in {{ref:fig:grid}}.

{{fig:grid}}`
    },
    "p-pumac10": {
      kind: "practice", slug: "2010-pumac-division-b-number-theory-8",
      answer: "503", prompt: "Enter the number.",
      hints: [String.raw`What does ending in $2$ say about the number modulo $2$ and modulo $5$? Modulo $5$, can $3$ and $67$ be written in terms of one base?`],
      solution: String.raw`$2010=2\cdot3\cdot5\cdot67$, so a divisor is $2^a3^b5^c67^d$ with exponents from $0$ to $2010$. It ends in $2$ when it is even ($a\ge1$), not a multiple of $5$ ($c=0$) and $\equiv2\pmod5$. Modulo $5$, $3\equiv2^3$ and $67\equiv2$, and $2$ has order $4$, so the last condition is
$$a+3b+d\equiv1\pmod4.$$
Among $0,\dots,2010$ the residues $0,1,2,3$ modulo $4$ occur $503,503,503,502$ times. For each pair $(a,b)$, the number of good $d$ is $503$, or $502$ when the needed residue of $d$ is $3$, which happens when $a+3b\equiv2$. With $a$ from $1$ to $2010$ (residues $502,503,503,502$) and $3b$ (residues $503,502,503,503$), the pairs with $a+3b\equiv2$ number $3\cdot502\cdot503+503^2=503\cdot2009$. So
$$\begin{aligned}N&=503\cdot2010\cdot2011-503\cdot2009\\&\equiv-503\cdot2009\equiv503\pmod{2010}.\end{aligned}$$`
    },
    "c-pow": {
      kind: "checkpoint",
      q: String.raw`What is the least positive integer $n$ such that $\frac n2$ is a perfect square and $\frac n3$ is a perfect cube?`,
      answer: "648", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-least}}, choose each exponent separately. For $2$: $e_2-1$ even and $e_2$ a multiple of $3$, least $e_2=3$. For $3$: $e_3$ even and $e_3-1$ a multiple of $3$, least $e_3=4$. Every other prime: even and a multiple of $3$, least $0$. So $n=2^3\cdot3^4=648$; indeed $\frac n2=324=18^2$ and $\frac n3=216=6^3$.`
    },
    "ex-aime84": {
      kind: "example", slug: "1984-aime-2",
      title: "A digit condition and a divisibility",
      solution: String.raw`$n$ is a multiple of $5$, so it ends in $0$ (it cannot end in $8$). It is a multiple of $3$, so its digit sum, $8$ times the number of $8$s, is a multiple of $3$, and $n$ has at least three $8$s. So $n$ has at least four digits, three $8$s and the final $0$, and the only four-digit number of this form is $8880$. So $n=8880$ and $\frac n{15}=592$.`
    },
    "ex-amc23": {
      kind: "example", slug: "2023-amc-10b-15",
      title: "Pairing factorials into squares",
      solution: String.raw`Pair the factorials: $(2k-1)!\,(2k)!=\big((2k-1)!\big)^2\cdot2k$. Since $1!=1$, the product is
$$\begin{aligned}\prod_{k=1}^{8}(2k-1)!\,(2k)!&=(\text{square})\cdot\prod_{k=1}^82k\\&=(\text{square})\cdot2^8\cdot8!.\end{aligned}$$
With $8!=2^7\cdot3^2\cdot5\cdot7$, the leftover is $2^{15}\cdot3^2\cdot5\cdot7$, whose exponents are odd for $2$, $5$ and $7$. By {{ref:thm-least}}, the least $m$ makes each of those exponents even: $m=2\cdot5\cdot7=70$, choice (C).`
    },
    "ex-aime00": {
      kind: "example", slug: "2000-aime-i-1",
      title: "Every factorization has a zero",
      solution: String.raw`__Which factorizations matter.__ If $10^n=ab$ and one factor has both $2$ and $5$ as divisors, it is a multiple of $10$ and ends in $0$. So the only factorization that can avoid a zero is $a=2^n$, $b=5^n$. The property holds exactly when $2^n$ or $5^n$ contains a $0$.

__Find the least $n$.__ The powers $2^n$ for $n=1,\dots,8$ are $2,4,8,16,32,64,128,256$, and the powers $5^n$ are $5,25,125,625,3125,15625,78125,390625$. For $n\le7$ neither has a $0$, so $2^n\cdot5^n$ is a bad factorization and the property fails. For $n=8$, $5^8=390625$ has a $0$, so every factorization has one. The answer is $8$.`
    },
    "p-hmmt26": {
      kind: "practice", slug: "2026-hmmt-february-algebra-and-number-theory-2",
      answer: "420261", prompt: "Enter the number.",
      solution: String.raw`Work modulo $101$, where $100\equiv-1$ and $10^4\equiv1$, so $2026\equiv6$. Four or five digits: $2026$ is not a multiple; $\underline{d}2026\equiv d+6$ and $2026\underline{d}=20260+d\equiv60+d$ are never $\equiv0$ for a digit $d$. Six digits, with $2026$ in each of its three places:
- $2026\underline{de}\equiv95+\overline{de}$, so $\overline{de}=06$: $202606$;
- $\underline d2026\underline e\equiv10d+60+e$, so $10d+e=41$: $420261$;
- $\underline{de}2026\equiv\overline{de}+6$, so $\overline{de}=95$: $952026$.

The two smallest are $202606$ and $420261$, so the answer is $420261=101\cdot4161$.`
    },
    "p-aime85": {
      kind: "practice", slug: "1985-aime-7",
      answer: "757", prompt: "Enter the number.",
      solution: String.raw`$a^5=b^4$ forces every exponent of $a$ to be a multiple of $4$, so $a=t^4$ and $b=t^5$ for a positive integer $t$. Likewise $c=u^2$ and $d=u^3$. Then $u^2-t^4=19$, so $(u-t^2)(u+t^2)=19$, and since $19$ is prime, $u-t^2=1$ and $u+t^2=19$. So $u=10$, $t=3$, and $d-b=1{,}000-243=757$.`
    },
    "p-pumac23": {
      kind: "practice", slug: "2023-pumac-division-a-number-theory-4",
      answer: "74", prompt: "Enter the number.",
      solution: String.raw`Let the numbers be $a_1,\dots,a_6$ with sum $S$. The sums of five are $S-a_i$: six distinct primes below $S$ whose sum is $6S-S=5S$.

__Lower bound.__ So the six largest primes below $S$ must add up to at least $5S$. Let $p$ be the largest prime below $S$, so $S\ge p+1$. If $2$ or $3$ is among the six, the sum is at most $3+5p-20<5(p+1)$. Otherwise all six are $\pm1$ modulo $6$, and the six largest such numbers up to $p$ add up to at most $p+(p-2)+(p-6)+(p-8)+(p-12)+(p-14)=6p-42$, which is less than $5(p+1)$ when $p\le46$. For larger $p$, compare the six largest primes up to $p$ with $5(p+1)$:

| $p$ | $47$ | $53$ | $59$ | $61$ | $67$ | $71$ |
| six largest | $228$ | $252$ | $280$ | $304$ | $330$ | $358$ |
| $5(p+1)$ | $240$ | $270$ | $300$ | $310$ | $340$ | $360$ |

Every column falls short, so $S\ge74$.

__Construction.__ For $S=74$ the primes must add up to $370$, and $47+53+59+67+71+73=370$. That gives $a_i=74-p$: $27,21,15,7,3,1$, which add up to $74$.`
    },
    "p-pumac10a": {
      kind: "practice", slug: "2010-pumac-division-a-number-theory-5",
      answer: "596", prompt: "Enter the number.",
      hints: [String.raw`If $x$ were a prime power, where would that power of $p$ go in $y(y+1)$?`],
      solution: String.raw`__A necessary condition.__ $y$ and $y+1$ are coprime. If $x=p^k$ were a prime power, $p^k\mid y(y+1)$ would put all of $p^k$ into one of them, so $x$ would divide $y$ or $y+1$. The same holds for $x+1$. So neither $x$ nor $x+1$ is a prime power.

__The least $x$.__ Going up from $x=2$, the first two consecutive numbers that are both not prime powers are $14=2\cdot7$ and $15=3\cdot5$; the next pair is $20,21$.

__The least $y$.__ $y(y+1)\ge x(x+1)$ and $y\ne x$, so $y>x$. For $x\ge20$, $x^2+y^2>800$. For $x=14$ we need $210\mid y(y+1)$: $y=14$ fails the condition, $15\cdot16$ through $19\cdot20$ are not multiples of $210$, and $y=20$ works, since $20\cdot21=420$ while $14\nmid20,21$ and $15\nmid20,21$. So $x^2+y^2=196+400=596$, which is less than $800$.`
    },
    "c-lte": {
      kind: "checkpoint",
      q: String.raw`What is $v_2\!\left(3^{20}-1\right)$, the number of factors of $2$ in $3^{20}-1$?`,
      choices: [String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`$5$`],
      answer: "C",
      solution: String.raw`By lifting the exponent for $p=2$ and even $n$ (N2.5),
$$\begin{aligned}v_2\!\left(3^{20}-1\right)&=v_2(3-1)+v_2(3+1)+v_2(20)-1\\&=1+2+2-1=4.\end{aligned}$$
Directly: $3^{20}-1=(3^5-1)(3^5+1)(3^{10}+1)=242\cdot244\cdot59{,}050$, with $1+2+1=4$ factors of $2$. So the answer is $4$. The tempting $3$ uses the form for odd primes, $v_2(3-1)+v_2(20)=1+2$, which does not hold for $p=2$ and an even exponent: the factor $3+1$ brings two more $2$s. The $5$ comes from $v_2\left(3^2-1\right)+v_2(20)$, which counts the squaring twice; the correct version of that route is $v_2\left(3^2-1\right)+v_2(10)=3+1$.`
    },
    "ex-amc10": {
      kind: "example", slug: "2010-amc-10a-24",
      title: "The last two nonzero digits of a factorial",
      solution: String.raw`__Valuations.__ $v_5(90!)=18+3=21$ and $v_2(90!)=45+22+11+5+2+1=86$. So $90!=10^{21}N$ with $v_2(N)=65$: $N\equiv0\pmod4$, and the answer is $N\bmod100$.

__Residue modulo $25$.__ Let $U(k)$ be the product of the numbers from $1$ to $k$ that are not multiples of $5$, modulo $25$. Taking out the multiples of $5$ twice,
$$90!=U(90)\cdot5^{18}\cdot18!,\qquad 18!=U(18)\cdot5^3\cdot3!,$$
so $\frac{90!}{5^{21}}\equiv6\,U(90)\,U(18)$. The units modulo $25$ multiply to $-1$: they pair with their inverses, except $\pm1$, the only solutions of $x^2\equiv1$. So each full block of $25$ contributes $-1$, and
$$\begin{gathered}U(90)\equiv(-1)^3\,U(15)\equiv-24\equiv1,\\U(18)\equiv U(15)\cdot16\cdot17\cdot18\equiv4.\end{gathered}$$
So $\frac{90!}{5^{21}}\equiv24\equiv-1$. Dividing by $2^{21}\equiv2\pmod{25}$ (since $2^{10}\equiv-1$): $N\equiv-13\equiv12\pmod{25}$.

__Combine.__ $N\equiv12\pmod{25}$ and $N\equiv0\pmod4$ give $N\equiv12\pmod{100}$, choice (A).`
    },
    "ex-amc03": {
      kind: "example", slug: "2003-amc-12a-23",
      title: "Square divisors of a product of factorials",
      solution: String.raw`A square divisor is a question about exponents only. The exponent of each prime in $1!\,2!\cdots9!$ is the sum of its exponents in the factorials:

- $2$: the exponents in $1!,\dots,9!$ are $0,1,1,3,3,4,4,7,7$, total $30$;
- $3$: $0,0,1,1,1,2,2,2,4$, total $13$;
- $5$: one in each of $5!,\dots,9!$, total $5$;
- $7$: one in each of $7!,8!,9!$, total $3$.

A square divisor takes an even exponent up to each total: $16$, $7$, $3$ and $2$ choices. That gives $16\cdot7\cdot3\cdot2=672$, choice (B).`
    },
    "ex-aime17": {
      kind: "example", slug: "2017-aime-ii-8",
      title: "Valuations for two primes, a residue for the third",
      solution: String.raw`Multiply by $6!=720=2^4\cdot3^2\cdot5$. All terms after the first three become multiples of $720$, so the sum is an integer exactly when
$$720\mid n^6+6n^5+30n^4=n^4\left(n^2+6n+30\right).$$
__Modulo $16$.__ If $n$ is odd, $n^2+6n+30$ is odd, so the product is odd. If $n$ is even, $16\mid n^4$. So the condition is $2\mid n$.

__Modulo $9$.__ If $3\nmid n$, then $n^2+6n+30\equiv n^2\not\equiv0\pmod3$. If $3\mid n$, then $81\mid n^4$. So the condition is $3\mid n$.

__Modulo $5$.__ $n^4(n^2+6n+30)\equiv n^4(n^2+n)=n^5(n+1)$, so the condition is $n\equiv0$ or $4\pmod5$.

Together: $n\equiv0$ or $24\pmod{30}$. Below $2017$ there are $67$ of each ($30,\dots,2010$ and $24,\dots,2004$), so $134$ in all.`
    },
    "p-amc20": {
      kind: "practice", slug: "2020-amc-12a-21",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Compare exponents prime by prime, with $5!=2^3\cdot3\cdot5$ and $10!=2^8\cdot3^4\cdot5^2\cdot7$. A prime other than $2,3,5,7$ in $n$ would appear in the $\operatorname{lcm}$ but not in the $\gcd$, so there is none. For $n=2^a3^b5^c7^d$:
- $2$: $\max(3,a)=\min(8,a)$, so $3\le a\le8$: $6$ choices;
- $3$: $\max(1,b)=\min(4,b)$, so $1\le b\le4$: $4$ choices;
- $5$: $\max(1,c)=1+\min(2,c)$ with $c\ge1$, only $c=3$: $1$ choice;
- $7$: $\max(0,d)=\min(1,d)$, so $d\in\{0,1\}$: $2$ choices.

That gives $6\cdot4\cdot1\cdot2=48$, choice (D).`
    },
    "p-aime23": {
      kind: "practice", slug: "2023-aime-i-4",
      answer: "12", prompt: "Enter the number.",
      solution: String.raw`$13!=2^{10}3^55^27\cdot11\cdot13$. $\frac{13!}m$ is a square when each exponent of $m$ has the same parity as in $13!$, so the sum of all $m$ factors prime by prime:
$$\begin{aligned}&(1+4+\dots+4^5)(3+27+243)\\&\quad\cdot(1+25)\cdot7\cdot11\cdot13\\&=1{,}365\cdot273\cdot26\cdot7\cdot11\cdot13.\end{aligned}$$
With $1{,}365=3\cdot5\cdot7\cdot13$, $273=3\cdot7\cdot13$ and $26=2\cdot13$, this is $2\cdot3^2\cdot5\cdot7^3\cdot11\cdot13^4$, and $1+2+1+3+1+4=12$.`
    },
    "p-aime02": {
      kind: "practice", slug: "2002-aime-ii-5",
      answer: "42", prompt: "Enter the number.",
      solution: String.raw`$a^6=2^{6n}3^{6m}$ divides $6^a=2^a3^a$ unless $6n>a$ or $6m>a$.

- $m=0$, $a=2^n$: $6n>2^n$ for $n=1,2,3,4$ and fails for $n=0$ and $n\ge5$. That gives $2,4,8,16$.
- $n=0$, $a=3^m$: $6m>3^m$ for $m=1,2$ only. That gives $3,9$.
- $n,m\ge1$: $a\ge3\cdot2^n\ge6n$ and $a\ge2\cdot3^m\ge6m$, so neither inequality holds.

The sum is $2+4+8+16+3+9=42$.`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-10a-19",
      answer: "C", prompt: "Enter the letter of your choice.",
      hints: [String.raw`$h=\sum_k\frac{L_{17}}k$. Which of these terms are multiples of $17$?`],
      solution: String.raw`$h=\sum_{k=1}^{17}\frac{L_{17}}k$, and $L_{17}=2^4\cdot3^2\cdot5\cdot7\cdot11\cdot13\cdot17$. For $k<17$, $\frac{L_{17}}k$ still has the factor $17$. Only the last term, $\frac{L_{17}}{17}=2^4\cdot3^2\cdot5\cdot7\cdot11\cdot13$, does not. Modulo $17$: $16\cdot9\equiv8$, then $8\cdot5\equiv6$, $6\cdot7\equiv8$, $8\cdot11\equiv3$, $3\cdot13\equiv5$. So $h\equiv5$, choice (C).`
    },
    "c-repair": {
      kind: "checkpoint",
      q: String.raw`A student solves $6x\equiv4\pmod{10}$ by dividing by $2$: "$3x\equiv2\pmod{10}$, so $x\equiv4$." How many solutions does the congruence really have with $0\le x\le9$?`,
      answer: "2", prompt: "Enter the number.",
      solution: String.raw`Dividing a congruence by $2$ also divides the modulus by $\gcd(2,10)=2$: $6x\equiv4\pmod{10}$ is $3x\equiv2\pmod5$, so $x\equiv4\pmod5$. That gives $x=4$ and $x=9$, and indeed $6\cdot9=54\equiv4\pmod{10}$. The student lost $x=9$.`
    },
    "ex-aime15": {
      kind: "example", slug: "2015-aime-i-3",
      title: "Two solutions: factoring and a congruence",
      solution: String.raw`__By factoring.__ Write $16p=n^3-1=(n-1)(n^2+n+1)$. The factor $n^2+n+1$ is odd and greater than $1$, and the odd part of $16p$ is $p$, so $n^2+n+1=p$ and $n-1=16$. So $n=17$ and $p=289+17+1=307$.

__By a congruence.__ $n^3\equiv1\pmod{16}$ with $n$ odd. Cubing permutes the $8$ odd residues modulo $16$, since $\gcd(3,8)=1$, so $n\equiv1\pmod{16}$. With $n=16k+1$,
$$n^3-1=16k\left(256k^2+48k+3\right),$$
so $p=k(256k^2+48k+3)$ forces $k=1$ and $p=307$.

Both use that $p$ is prime; the first also uses that $n^2+n+1$ is odd, the second that $3$ is coprime to $8$, the number of odd residues modulo $16$. They agree, and $307$ is prime ($17^2<307<19^2$, and none of $2,3,5,7,11,13,17$ divides it).`
    },
    "ex-aime18": {
      kind: "example", slug: "2018-aime-ii-3",
      title: "Search the sparser condition, then the other",
      solution: String.raw`We need $b\ge8$ (the digit $7$), $3b+6$ a square and $2b+7$ a cube.

__Search over cubes.__ $2b+7=k^3$ is odd, so $k$ is odd, and $b<1000$ gives $k^3<2007$, so $k\in\{3,5,7,9,11\}$ and $b\in\{10,59,168,361,662\}$. Then $3b+6$ is $36$, $183$, $510$, $1089$, $1992$, and only $36=6^2$ and $1089=33^2$ are squares. So $b=10$ or $361$.

__Search over squares.__ $3\mid3b+6$, so the square is $9t^2$ and $b=3t^2-2$, with $t\le18$. Then $2b+7=6t^2+3$ must be an odd cube that is a multiple of $3$, hence a multiple of $27$: $27$ or $729$ (the next, $3375$, is above $2007$). These give $t^2=4$ and $t^2=121$, so again $b=10$ and $b=361$.

The answer is $10+361=371$.`
    },
    "ex-pumac08": {
      kind: "example", slug: "2008-pumac-division-a-number-theory-6",
      title: "Positive or nonnegative",
      solution: String.raw`__Shift to nonnegative.__ With $x=x'+1$, $y=y'+1$, $z=z'+1$, the question is which $n-6{,}027$ are $2008x'+2009y'+2010z'$ with nonnegative $x',y',z'$.

__The nonnegative problem.__ Let $s=x'+y'+z'$. Then $2008x'+2009y'+2010z'=2008s+(y'+2z')$, and for fixed $s$ the quantity $y'+2z'$ takes every value from $0$ to $2s$. So the representable numbers are the union of the intervals $[2008s,2010s]$. Consecutive intervals leave a gap when $2010s+1<2008(s+1)$, that is, $s\le1{,}003$. The last gap is between $2010\cdot1{,}003=2{,}016{,}030$ and $2008\cdot1{,}004=2{,}016{,}032$; from $s=1{,}004$ on, each interval reaches the start of the next. So the largest number that is not representable is $2{,}016{,}031$.

__Back to positive.__ The answer is $2{,}016{,}031+6{,}027=2{,}022{,}058$. The answer $2{,}016{,}031$ is what a solution gets if it forgets that $x,y,z$ must be positive.`
    },
    "p-odd": {
      kind: "practice",
      problem: String.raw`A student argues: "If a prime $p$ divides $a^2+1$, then $a^4\equiv1\pmod p$ and $a^2\equiv-1\not\equiv1$, so the order of $a$ is $4$, and $4\mid p-1$." One prime divides some $a^2+1$ but is not $1$ more than a multiple of $4$. Which prime is it?`,
      answer: "2", prompt: "Enter the number.",
      solution: String.raw`The step $-1\not\equiv1\pmod p$ needs $p$ odd. For $p=2$, $1^2+1=2$, and $2$ is not $1$ more than a multiple of $4$. For odd $p$ the argument is correct (N2.3), so $2$ is the only exception.`
    },
    "p-amc22b": {
      kind: "practice", slug: "2022-amc-10b-17",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Rule out four choices. $2^{606}-1=4^{303}-1$ is a multiple of $3$. $2^{606}+1$: $2^4\equiv1\pmod5$ and $606\equiv2\pmod4$, so $2^{606}+1\equiv4+1\equiv0\pmod5$. $2^{607}+1$ is a multiple of $2+1=3$, since the exponent is odd. $2^{607}+3^{607}$ is a multiple of $2+3=5$, for the same reason.

Check (C) directly: it is odd; $2^{607}\equiv2\pmod3$, $\equiv2^3\equiv3\pmod5$ and $\equiv2^1\equiv2\pmod7$ (since $607=3\cdot202+1$), so $2^{607}-1$ leaves remainders $1$, $2$ and $1$. Choice (C).`
    },
    "p-amc05": {
      kind: "practice", slug: "2005-amc-10b-24",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $x=10a+b$ and $y=10b+a$,
$$\begin{aligned}m^2&=x^2-y^2=(x-y)(x+y)\\&=99(a-b)(a+b).\end{aligned}$$
So $11\mid(a-b)(a+b)$, and since $0<a-b\le8$, $a+b=11$. Then $m^2=9\cdot121\,(a-b)$, so $a-b$ is a square; it is odd because $a+b$ is, so $a-b=1$ ($a-b=9$ would need $a=10$). So $x=65$, $y=56$, $m=33$, and $x+y+m=154$, choice (E).`
    },
    "p-aime24": {
      kind: "practice", slug: "2024-aime-ii-7",
      answer: "699", prompt: "Enter the number.",
      hints: [String.raw`Changing digit $a$ to $1$ adds $1000(1-a)$. All four changes must leave the same remainder modulo $7$. What is it in terms of $N$?`],
      solution: String.raw`Let $N=\overline{abcd}$ and $t\equiv-N\pmod7$. Each change must give a multiple of $7$, so, with $1000\equiv-1$, $100\equiv2$ and $10\equiv3$,
$$\begin{gathered}-(1-a)\equiv2(1-b)\equiv3(1-c)\\\equiv1-d\equiv t\pmod7.\end{gathered}$$
So $a\equiv1+t$, $b\equiv1-4t$, $c\equiv1-5t$ and $d\equiv1-t$. Then
$$N\equiv-a+2b+3c+d\equiv5+3t,$$
and $N\equiv-t$ gives $4t\equiv2$, so $t\equiv4$. That makes $a\equiv5$, $b\equiv6$, $c\equiv2$ and $d\equiv4\pmod7$; the largest digits are $a=5$, $b=6$, $c=9$, $d=4$, so $N=5694$. Check: $1694$, $5194$, $5614$ and $5691$ are all multiples of $7$. So $Q+R=5+694=699$.`
    },
    "c-period": {
      kind: "checkpoint",
      q: String.raw`How many digits are in the repeating block of the decimal of $\frac1{41}$?`,
      answer: "5", prompt: "Enter the number.",
      solution: String.raw`The block length is $\operatorname{ord}_{41}(10)$ (N2.10). Since $99999=3^2\cdot41\cdot271$, $10^5\equiv1\pmod{41}$, so the order divides $5$. It is not $1$, so it is $5$: $\frac1{41}=0.\overline{02439}$.`
    },
    "ex-power": {
      kind: "example",
      problem: String.raw`Find the last three digits of $2^{2026}$.`,
      title: "A power, split by the CRT",
      solution: String.raw`__Split.__ $1000=8\cdot125$. Modulo $8$, $2^{2026}\equiv0$, a valuation fact. Modulo $125$, $2$ is a unit and $\varphi(125)=100$, so $2^{2026}\equiv2^{26}$. With $2^7=128\equiv3$, $2^{26}=\left(2^7\right)^3\cdot2^5\equiv27\cdot32=864\equiv114\pmod{125}$.

__Combine.__ The numbers $\equiv114\pmod{125}$ below $1000$ are $114,239,364,489,614,739,864,989$, and only $864$ is a multiple of $8$. The CRT says there is exactly one such residue modulo $1000$, so the list is complete: the last three digits are $864$.

__Second check.__ $2^{2026}-2^{26}=2^{26}\left(2^{2000}-1\right)$ is a multiple of $8$ (first factor) and of $125$ (second factor, since $100\mid2000$). So $2^{2026}$ has the same last three digits as $2^{26}=67108864$.`
    },
    "ex-bmt21": {
      kind: "example", slug: "2021-bmt-discrete-math-6",
      title: "Recovering n from a divisor count",
      solution: String.raw`__Completeness.__ If $n=\prod p^{e_p}$, then $n^n$ has $\prod\left(ne_p+1\right)=325=5^2\cdot13$ divisors, and every factor is at least $n+1$. So $n$ has at most three prime factors, and each $ne_p+1$ is one of $5,13,25,65,325$.

- One prime, $n=p^e$: $ne+1=325$, so $p^e\cdot e=324=2^2\cdot3^4$. Only $e=4$, $p=3$ works: $n=81$.
- Two primes: $\{ne_1,ne_2\}=\{4,64\}$ or $\{12,24\}$. The first needs $n\mid4$, which has one prime. The second needs $n\mid12$ with two primes, so $n=6$ or $12$; $n=12=2^2\cdot3$ gives $12\cdot2=24$ and $12\cdot1=12$, which fits, and $n=6$ does not.
- Three primes: $\{4,4,12\}$ needs $n\mid4$, impossible.

So $n\in\{81,12\}$, and the sum is $93$.

__Second check.__ $81^{81}=3^{324}$ has $325$ divisors, and $12^{12}=2^{24}3^{12}$ has $25\cdot13=325$.`
    },
    "ex-period6": {
      kind: "example",
      problem: String.raw`Find all primes $p$ for which the decimal of $\frac1p$ is purely repeating with a block of exactly $6$ digits.`,
      title: "Primes with a given period",
      solution: String.raw`__Completeness.__ The block has $6$ digits when $\operatorname{ord}_p(10)=6$ (N2.10). Then $p\mid10^6-1=999999=3^3\cdot7\cdot11\cdot13\cdot37$, so $p$ is one of these five primes. But $3$ and $37$ divide $10^3-1=999$ and $11$ divides $10^2-1=99$, so their orders are $1$, $3$ and $2$. That leaves $7$ and $13$, and their orders divide $6$ but not $2$ or $3$, so they are $6$.

__Second check.__ Long division gives $\frac17=0.\overline{142857}$ and $\frac1{13}=0.\overline{076923}$. The primes are $7$ and $13$.`
    },
    "p-bmt19": {
      kind: "practice", slug: "2019-bmt-discrete-math-6",
      answer: "8", prompt: "Enter the number.",
      solution: String.raw`$f(n)\le1000$ means $n\le44$. For $n\ge3$, $f(n)$ is a product of two integers greater than $1$: $\frac n2\cdot(n+1)$ for even $n$ and $n\cdot\frac{n+1}2$ for odd $n$. It is a product of two primes exactly when both are prime ($f(1)=1$ and $f(2)=3$ are not).

- Even $n\le44$ with $\frac n2$ and $n+1$ prime: $n=4,6,10,22$.
- Odd $n\le43$ with $n$ and $\frac{n+1}2$ prime: $n=3,5,13,37$.

That is $8$ values: $f(n)=10,21,55,253,6,15,91,703$.`
    },
    "p-aime04": {
      kind: "practice", slug: "2004-aime-i-1",
      answer: "217", prompt: "Enter the number.",
      solution: String.raw`The first digit $d$ runs from $3$ to $9$, and
$$\begin{aligned}n&=1000d+100(d-1)+10(d-2)+(d-3)\\&=1111d-123.\end{aligned}$$
Since $1111=30\cdot37+1$ and $123=3\cdot37+12$, $n\equiv d-12\pmod{37}$. So the remainders are $d+25$, that is $28,29,\dots,34$, and their sum is $7\cdot31=217$. Check: $3210=86\cdot37+28$.`
    },
    "p-period4": {
      kind: "practice",
      problem: String.raw`What is the smallest integer $q>1$ for which $\frac1q$ is a purely repeating decimal whose shortest repeating block has exactly $4$ digits?`,
      answer: "101", prompt: "Enter the number.",
      solution: String.raw`We need $\gcd(q,10)=1$ and $\operatorname{ord}_q(10)=4$, so $q\mid9999=3^2\cdot11\cdot101$ but $q\nmid99=3^2\cdot11$ (which covers $q\nmid9$). So $q$ is a multiple of $101$, and the smallest is $101$: $\frac1{101}=0.\overline{0099}$.`
    },
    "p-hmmt13": {
      kind: "practice", slug: "2013-hmmt-november-theme-9",
      answer: "51", prompt: "Enter the number.",
      solution: String.raw`In base $-4$ the place values are $(-4)^k$, positive for even $k$ and negative for odd $k$. A $2013$-digit numeral has places $0$ to $2012$, and the leading place is even. The largest value takes digit $3$ in every even place and $0$ in every odd place:
$$N=\sum_{k=0}^{1006}3\cdot16^k.$$
Now reduce modulo $2$, $3$, $5$ and $7$. Only the $k=0$ term is odd, so $N\equiv1\pmod2$. Every term is a multiple of $3$. Since $16\equiv1\pmod5$, $N\equiv3\cdot1007\equiv1\pmod5$. Since $16\equiv2\pmod7$ and $2^3\equiv1$, $N\equiv3\left(2^{1007}-1\right)\equiv3(4-1)\equiv2\pmod7$. The residues $\equiv1\pmod{10}$ and $\equiv0\pmod3$ are $\equiv21\pmod{30}$; among $21,51,81,\dots$ the first that is $\equiv2\pmod7$ is $51$.`
    },
    "r-bmt16": {
      kind: "practice", slug: "2016-bmt-discrete-math-2",
      answer: "768", prompt: "Enter the number.",
      solution: String.raw`There are $672$ multiples of $3$, $288$ of $7$ and $96$ of $21$ up to $2016$. Divisible by $3$ or $7$: $672+288-96=864$. Removing the $96$ multiples of $21$ leaves $768$.`
    },
    "r-ahsme66": {
      kind: "practice", slug: "1966-ahsme-29",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`From $1$ to $999$: $999-199-142+28=686$, choice (B). By blocks: each $35$ holds $4\cdot6=24$; $999=28\cdot35+19$, and $1,\dots,19$ holds $14$, so $28\cdot24+14=686$.`
    },
    "r-mbmt25": {
      kind: "practice", slug: "2025-mbmt-upper-number-theory-7",
      answer: "35", prompt: "Enter the number.",
      solution: String.raw`Primes above $3$ are $\pm1\pmod6$, and $n$, $n+2$ both prime forces $n\equiv-1$, $m\equiv1\pmod6$. So $n=6k-1$, $m=6k+1$ and $mn=36k^2-1\equiv35\pmod{36}$.`
    },
    "r-amc23": {
      kind: "practice", slug: "2023-amc-10a-12",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The reversed number ends in the first digit of $N$, which is not $0$, so that digit is $5$. The multiples of $7$ from $500$ to $599$ are $7\cdot72=504$ through $7\cdot85=595$, which is $14$ numbers, choice (B).`
    },
    "r-aime12": {
      kind: "practice", slug: "2012-aime-i-1",
      answer: "40", prompt: "Enter the number.",
      solution: String.raw`A number is a multiple of $4$ when its last two digits are, so we need $4\mid10b+c$ and $4\mid10b+a$, that is, $a\equiv c\equiv-2b\pmod4$. For even $b$, $a,c\in\{4,8\}$; for odd $b$, $a,c\in\{2,6\}$ (both nonzero). Each of the $10$ values of $b$ gives $2\cdot2=4$ pairs, so $40$.`
    },
    "r-aime01": {
      kind: "practice", slug: "2001-aime-ii-1",
      answer: "816", prompt: "Enter the number.",
      solution: String.raw`The two-digit squares are $16,25,36,49,64,81$, so each digit has at most one possible next digit: $1\to6$, $2\to5$, $3\to6$, $4\to9$, $6\to4$, $8\to1$, and $5$, $9$ end the number. The longest chain is $8,1,6,4,9$, so $N=81649$ and the answer is $816$.`
    },
    "r-amc07": {
      kind: "practice", slug: "2007-amc-12b-18",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Between $n^2$ and $(n+1)^2$ the gap is $2n+1$, so $\overline{abc}=n^2+\frac{2n+1}3$ and $\overline{acb}=n^2+\frac{2(2n+1)}3$. Their difference is $\frac{2n+1}3=9(c-b)$, so $2n+1$ is an odd multiple of $27$. For $n=40$, $n^2=1600$ is too large, so $n=13$: $\overline{abc}=178$, $\overline{acb}=187$, and $a+b+c=16$, choice (C).`
    },
    "r-smt24": {
      kind: "practice", slug: "2024-smt-discrete-7",
      answer: "384", prompt: "Enter the number.",
      hints: [String.raw`The sum is $\frac{7A+6B}{420}$. For each prime factor of $420$, can it divide $7A+6B$?`],
      solution: String.raw`The common denominator is $420=2^2\cdot3\cdot5\cdot7$, and the sum is $\frac{7A+6B}{420}$. Since $A$ is coprime to $60$ and $B$ to $70$: $7A+6B\equiv A$ is odd and not a multiple of $3$, and $7A+6B\equiv6B\not\equiv0\pmod7$. Modulo $5$ it is $2A+B$, so the fraction simplifies exactly when $B\equiv-2A\pmod5$. There are $2\cdot16=32$ choices of $A$. For each, the good $B$ are the $B$ coprime to $70$ in one nonzero residue class modulo $5$: $6$ per block of $70$, so $12$. That is $32\cdot12=384$ pairs.`
    },
    "r-crt": {
      kind: "practice",
      problem: String.raw`Find the least positive integer $n$ with $n\equiv1\pmod4$, $n\equiv2\pmod9$ and $n\equiv3\pmod{25}$.`,
      answer: "353", prompt: "Enter the number.",
      solution: String.raw`The numbers $\equiv3\pmod{25}$ that are $\equiv1\pmod4$ are $\equiv53\pmod{100}$. Among $53,153,253,353,\dots$ the digit sums are $8,9,10,11$, so the first that is $\equiv2\pmod9$ is $353$. By the CRT it is the only solution below $900$.`
    },
    "r-val": {
      kind: "practice",
      problem: String.raw`How many zeros does $2026!$ end with when written in base $12$?`,
      answer: "1009", prompt: "Enter the number.",
      solution: String.raw`The number of final zeros is the largest $k$ with $12^k=2^{2k}3^k$ dividing $2026!$, so it is $\min\left(\left\lfloor\frac{v_2}2\right\rfloor,v_3\right)$. By Legendre,
$$\begin{aligned}v_2&=1013+506+253+126+63\\&\quad+31+15+7+3+1=2018,\\v_3&=675+225+75+25+8+2=1010.\end{aligned}$$
So the answer is $\min(1009,1010)=1009$. Here the $2$s, not the $3$s, run out first.`
    },
    "ch-aime93": {
      kind: "practice", slug: "1993-aime-9",
      answer: "118", prompt: "Enter the number.",
      hints: [String.raw`How many steps from label $1$ is label $k$? When do two labels land on the same point, and what does the difference of their positions factor into?`],
      solution: String.raw`Label $k$ is at position $\frac{k(k+1)}2-1$ modulo $2000$. Labels $k$ and $1993$ coincide when $2000\mid\frac{1993\cdot1994-k(k+1)}2$, that is,
$$4{,}000=2^5\cdot5^3\mid(1993-k)(1994+k).$$
The two factors add up to $3{,}987$, which is odd and not a multiple of $5$, so one factor is odd and $5$ divides at most one of them. So $2^5$ divides one factor and $5^3$ one factor. For $1\le k\le1992$ neither factor is $0$ or $4{,}000$, so they are split:

- $125\mid1993-k$ and $32\mid1994+k$: $k\equiv118\pmod{125}$ and $k\equiv22\pmod{32}$, solved by $k=118$;
- $32\mid1993-k$ and $125\mid1994+k$: $k\equiv9\pmod{32}$ and $k\equiv6\pmod{125}$, whose least solution is $3{,}881$.

So the answer is $118$. Check: $\frac{1993\cdot1994}2-\frac{118\cdot119}2=1{,}987{,}021-7{,}021=1{,}980{,}000$.`
    },
    "ch-aime26": {
      kind: "practice", slug: "2026-aime-i-8",
      answer: "244", prompt: "Enter the number.",
      hints: [String.raw`Modulo $12$, what is the square of each unit? What does that leave of each exponent?`],
      solution: String.raw`$17017=7\cdot11\cdot13\cdot17$, so a divisor is $7^a11^b13^c17^d$ with exponents from $0$ to $17$. Modulo $12$: $13\equiv1$, $17\equiv5$, $11\equiv7\cdot5$, and $5^2\equiv7^2\equiv1$. So the divisor is $\equiv7^{a+b}5^{b+d}$, and it is $\equiv5$ exactly when $a+b$ is even and $b+d$ is odd. Each exponent has $9$ even and $9$ odd values. Choose $b$ freely ($18$), then $a$ and $d$ from the right parity ($9$ each), and $c$ freely ($18$):
$$N=18\cdot9\cdot9\cdot18=26244.$$
The remainder is $244$.`
    },
    "ch-aime24": {
      kind: "practice", slug: "2024-aime-i-13",
      answer: "110", prompt: "Enter the number.",
      hints: [String.raw`If $p\mid n^4+1$, what is the order of $n$ modulo $p$, and which primes allow that order? How does a root modulo $p$ lead to roots modulo $p^2$?`],
      solution: String.raw`__Find $p$.__ $n^4+1$ is never a multiple of $4$, so $p$ is odd. Then $n^4\equiv-1$ and $n^8\equiv1$, so $\operatorname{ord}_p(n)=8$ and $8\mid p-1$ (N2.3). The least prime $\equiv1\pmod8$ is $17$, and $17^2$ does divide some $n^4+1$, as the lifting shows.

__Lift.__ Modulo $17$, the solutions of $n^4\equiv-1$ are the elements of order $8$: $2$, $8$, $9$ and $15$. Each lifts to exactly one solution modulo $289$, because the derivative $4n^3$ is not $\equiv0\pmod{17}$ (N2.5). For $n=8+17t$: $8^4+1=4{,}097=14\cdot289+51$ and $4\cdot8^3=2{,}048\equiv8\pmod{17}$, so
$$n^4+1\equiv17(3+8t)\pmod{289},$$
which needs $8t\equiv-3\pmod{17}$, so $t\equiv6$ and $n=110$. The other three lift to $155$, $179$ and $134$. All four solutions modulo $289$ are found, so the least positive $m$ is $110$.`
    },
    "ch-pumac19": {
      kind: "practice", slug: "2019-pumac-division-a-number-theory-6",
      answer: "24", prompt: "Enter the number.",
      hints: [String.raw`For odd $p$, how does $\frac{q^p-1}p$ split into $q-1$ and a second factor? Can the two parts share a prime?`],
      solution: String.raw`$p\mid q^p-1$ and $q^p\equiv q\pmod p$, so $q\equiv1\pmod p$.

__$p=2$.__ $\frac{q^2-1}2=s^2$ is the Pell equation $q^2-2s^2=1$ (N2.9), with $q=3,17,99,577,\dots$. The primes up to $200$ are $3$ and $17$.

__Odd $p$.__ Let $\Phi=1+q+\dots+q^{p-1}$. By lifting the exponent, $v_p\!\left(q^p-1\right)=v_p(q-1)+1$, so $v_p(\Phi)=1$. And $\Phi\equiv p\pmod{q-1}$, so $\gcd(q-1,\Phi)\mid p$; hence $q-1$ and $\frac\Phi p$ are coprime. Their product is a square, so $q-1$ is a square. The primes $q\le200$ with $q-1$ a square are $2,5,17,37,101,197$, and an odd prime $p$ dividing $q-1$ leaves $(p,q)=(3,37)$, $(5,101)$, $(7,197)$. None works:
- $\frac\Phi3=\frac{1+37+1{,}369}3=469$, between $21^2$ and $22^2$;
- $\frac\Phi5=21{,}020{,}201$, between $4{,}584^2$ and $4{,}585^2$;
- for $q=197\equiv5\pmod8$, $\Phi\equiv1+5+1+5+1+5+1\equiv3$, so $\frac\Phi7\equiv5\pmod8$, not a square.

So the pairs are $(2,3)$ and $(2,17)$, and the sum is $5+19=24$.`
    },
    "ch-pumac09": {
      kind: "practice", slug: "2009-pumac-division-a-number-theory-8",
      answer: "31", prompt: "Enter the number.",
      hints: [String.raw`Which odd $M$ have $\varphi(M)$ a power of $2$? What do products of such primes look like in binary?`],
      solution: String.raw`$M=\sigma(2^k)=2^{k+1}-1$ is odd. If $\varphi(M)$ is a power of $2$, every prime of $M$ appears once and is $1$ more than a power of $2$, so it is a Fermat prime $F_i=2^{2^i}+1$ (N2.4). So $M=\prod_{i\in I}F_i$ and $k=\sum_{i\in I}2^i$.

Multiplying out, $\prod_{i\in I}\left(2^{2^i}+1\right)$ is a sum of distinct powers of $2$, one for each subset of $I$, so in binary it has $2^{|I|}$ ones, at the subset sums of $\{2^i\}$. For this to be $2^{k+1}-1$, all ones from place $0$ to $k$, the subset sums must fill $0,1,\dots,k$, which forces $I=\{0,1,\dots,r\}$ and $k=2^{r+1}-1$. Since $641\mid F_5$, $F_5$ is not prime, so $r\le4$ and $k\le31$. And $k=31$ works: $2^{32}-1=3\cdot5\cdot17\cdot257\cdot65{,}537$, with $\varphi=2^{1+2+4+8+16}=2^{31}$.`
    },
    "ch-aime02": {
      kind: "practice", slug: "2002-aime-i-14",
      answer: "30", prompt: "Enter the number.",
      hints: [String.raw`If the set has $n$ elements and sum $T$, then $n-1\mid T-x$ for every $x$. What does that say about any two elements?`],
      solution: String.raw`Let the set have $n$ elements and sum $T$. Then $n-1\mid T-x$ for every $x$, so all elements are congruent modulo $n-1$; in particular $n-1\mid2002-1=2001=3\cdot23\cdot29$. The $n$ elements are distinct, $\equiv1\pmod{n-1}$ and between $1$ and $2002$, so $n\le\frac{2001}{n-1}+1$, that is, $(n-1)^2\le2001$ and $n-1\le44$. The largest divisor of $2001$ up to $44$ is $29$, so $n\le30$.

For $n=30$: take $1$, $2002$ and any $28$ more of the numbers $1+29j$. Every element is $\equiv1\pmod{29}$ and $T\equiv30\equiv1$, so every $T-x$ is a multiple of $29$. The answer is $30$.`
    }
  },
  review: { title: "Review Problems", items: ["r-bmt16", "r-ahsme66", "r-mbmt25", "r-amc23", "r-aime12", "r-aime01", "r-amc07", "r-smt24", "r-crt", "r-val"] },
  challenge: { title: "Challenge Problems", items: ["ch-aime93", "ch-aime26", "ch-pumac09", "ch-pumac19", "ch-aime02", "ch-aime24"] },
  marks: { hard: ["p-pumac23", "p-aime24", "ch-pumac09", "ch-aime02"], veryHard: ["ch-pumac19", "ch-aime24"] }
};
