// New curriculum, Number Theory II, Chapter N2.1: Modular Inverses and the Chinese Remainder Theorem
// (number-theory-2/N2.1). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.1.md
// (batch plan: curriculum/batches/B2-four-subjects.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/n2_01.py (exhaustive search over residues); the figure by figures/n2_01.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.1"] = {
  title: "Modular Inverses and the Chinese Remainder Theorem",
  opening: {
    body: String.raw`{{item:open-bus}}

The two buses meet at minute $31$, and after that every $35$ minutes: $31, 66, 101,\dots$ ({{ref:fig:meet}}). Each condition alone is a whole arithmetic progression, "$x\equiv3\pmod7$" is $3,10,17,\dots$, and the question is where two progressions with different steps cross.

{{fig:meet}}

In Chapter N1.7 you could test the five possible remainders of $t$ in $x=3+7t$ to see which one also gives a departure of bus B. What if the second bus came every $1{,}009$ minutes? For the original schedule, solving $3+7t\equiv1\pmod5$ for $t$ means dividing by $7$ modulo $5$, so the chapter starts with division: when it is possible, and how to do it. Then it builds the meeting point of any number of progressions whose steps share no factor (the Chinese remainder theorem), handles steps that do share a factor (where progressions may never meet), and ends by counting solutions of congruences such as $x^2\equiv x$ modulo a composite number.

### What you need

- Congruences and their arithmetic; linear congruences $ax\equiv b$ with $\gcd(a,m)=1$ (N1.7).
- The Euclidean algorithm and Bézout's identity: $\gcd(a,m)=ax+my$ for some integers $x,y$ (N1.3).
- Prime factorization (N1.2) and linear Diophantine equations (N1.8).`
  },
  sections: {
    "N2.1.1": {
      body: String.raw`In ordinary arithmetic, dividing by $3$ means multiplying by $\tfrac13$, the number whose product with $3$ is $1$. Modulo $7$ there is such a number among the integers: $3\cdot5=15\equiv1$, so multiplying by $5$ undoes multiplying by $3$.

:::definition def-inverse | Modular inverse | ; inverse modulo m
An integer $b$ is an __inverse__ of $a$ modulo $m$ if $ab\equiv1\pmod m$. We write $b\equiv a^{-1}\pmod m$, and $a$ is then called a __unit__ modulo $m$.
:::

Not every nonzero residue has one. Modulo $6$, the multiples of $4$ are $0,4,2,0,4,2,\dots$; they never reach $1$.

:::theorem thm-unit | Which residues have inverses | ; inverse exists iff coprime
The integer $a$ has an inverse modulo $m$ if and only if $\gcd(a,m)=1$. The inverse is then unique modulo $m$.
:::

__Proof.__ If $ab\equiv1\pmod m$, then $ab-1=km$ for some integer $k$, so every common divisor of $a$ and $m$ divides $ab-km=1$: $\gcd(a,m)=1$. Conversely, if $\gcd(a,m)=1$, Bézout's identity gives integers $x,y$ with $ax+my=1$, and then $ax\equiv1\pmod m$. For uniqueness, if $ab\equiv ab'\equiv1$, then $b\equiv b(ab')=(ba)b'\equiv b'$. $\square$

{{item:c-inv7}}

:::corollary cor-cancel | Canceling a unit | cancellation
If $\gcd(c,m)=1$ and $ca\equiv cb\pmod m$, then $a\equiv b\pmod m$.
:::

Multiply both sides by $c^{-1}$. The hypothesis matters: $2\cdot1\equiv2\cdot4\pmod6$, yet $1\not\equiv4\pmod6$. A factor that shares a prime with the modulus cannot be canceled.

### Computing an inverse

For small moduli, trying multiples is quick. For larger ones, run the Euclidean algorithm and work backward: Bézout's identity is the inverse.

{{item:ex-euclid}}

{{item:c-unit}}

{{item:ex-amc25}}

### Practice

{{item:p-inv101}}

{{item:p-lehigh10}}

{{item:p-utah14}}`
    },
    "N2.1.2": {
      body: String.raw`When $\gcd(a,m)=1$, the congruence $ax\equiv b\pmod m$ has the single solution $x\equiv a^{-1}b$. When $a$ and $m$ share a factor, two things can happen: no solution at all, or several.

:::theorem thm-linear | Linear congruences | ; solving ax ≡ b (mod m)
Let $d=\gcd(a,m)$. The congruence $ax\equiv b\pmod m$ has a solution if and only if $d\mid b$. In that case, writing $a=da'$, $b=db'$, $m=dm'$, it is equivalent to $a'x\equiv b'\pmod{m'}$, whose solutions form one class modulo $m'$; that class is $d$ different classes modulo $m$.
:::

__Proof.__ If $x$ is a solution, then $ax-b$ is a multiple of $m$, so $d$ divides $ax$ and $ax-b$, hence divides $b$. If $d\mid b$, then $ax-b=km$ is the same equation as $a'x-b'=km'$ (divide by $d$), so $ax\equiv b\pmod m$ exactly when $a'x\equiv b'\pmod{m'}$. Since $\gcd(a',m')=1$, that holds exactly for $x\equiv a'^{-1}b'\pmod{m'}$ ({{ref:thm-unit}}). Finally, a class $x_0+m'\mathbb Z$ meets the residues $0,\dots,m-1$ in $x_0,\,x_0+m',\dots,x_0+(d-1)m'$: $d$ values. $\square$

{{item:ex-lin}}

{{item:c-solv}}

### Practice

{{item:p-lin14}}

{{item:p-lin15}}

{{item:p-own-solvable}}`
    },
    "N2.1.3": {
      body: String.raw`Now the main question: several conditions $x\equiv a_i\pmod{m_i}$ at once. When the moduli are pairwise coprime, there is always exactly one answer modulo their product.

:::theorem thm-crt | The Chinese remainder theorem | the Chinese remainder theorem
Let $m_1,\dots,m_k$ be pairwise coprime positive integers and $M=m_1m_2\cdots m_k$. For any integers $a_1,\dots,a_k$ the system
$$x\equiv a_1\pmod{m_1},\quad\dots,\quad x\equiv a_k\pmod{m_k}$$
has a solution, and any two solutions are congruent modulo $M$.
:::

__Proof.__ __Uniqueness.__ If $x$ and $y$ are solutions, each $m_i$ divides $x-y$. If coprime $a$ and $b$ both divide $N$, then $N=ak$ and $b\mid ak$, so $b\mid k$ (Euclid's lemma) and $ab\mid N$. Applying this one modulus at a time, $M\mid x-y$.

__Existence, by counting.__ Send each residue $x$ modulo $M$ to its list of remainders $(x\bmod m_1,\dots,x\bmod m_k)$. By uniqueness, different residues give different lists. There are $M$ residues and $m_1m_2\cdots m_k=M$ possible lists, so every list is reached.

__Existence, by construction.__ Let $M_i=M/m_i$. It is coprime to $m_i$, so it has an inverse $u_i$ modulo $m_i$. Then
$$x=a_1M_1u_1+\dots+a_kM_ku_k$$
works: modulo $m_i$, every term except the $i$-th contains the factor $m_i$, and the $i$-th is $a_i(M_iu_i)\equiv a_i$. $\square$

The counting proof is a picture. Write $0,1,\dots,14$ in a table whose row is the remainder modulo $3$ and whose column is the remainder modulo $5$:

| | $0$ | $1$ | $2$ | $3$ | $4$ |
| $0$ | $0$ | $6$ | $12$ | $3$ | $9$ |
| $1$ | $10$ | $1$ | $7$ | $13$ | $4$ |
| $2$ | $5$ | $11$ | $2$ | $8$ | $14$ |

Every cell holds exactly one number: each pair of remainders happens exactly once in every block of $15$ consecutive integers.

### Successive substitution

In practice the fastest method is to satisfy the conditions one at a time. To solve $x\equiv3\pmod7$, $x\equiv1\pmod5$ (the buses): write $x=3+7t$; then $3+7t\equiv1\pmod5$, so $2t\equiv3$, and multiplying by $2^{-1}\equiv3$ gives $t\equiv9\equiv4\pmod5$. So $x=3+7\cdot4=31$, and all solutions are $31+35n$.

{{item:c-crt}}

{{item:ex-exponents}}

### Practice

{{item:p-amc06}}

{{item:p-bmt13}}

{{item:p-columbus}}`
    },
    "N2.1.4": {
      body: String.raw`If the moduli share a factor, the conditions overlap: both say something about $x$ modulo the common factor, and they may disagree.

{{item:ex-incompat}}

:::theorem thm-compat | Moduli that are not coprime | ; compatibility condition
The system $x\equiv a\pmod m$, $x\equiv b\pmod n$ has a solution if and only if $a\equiv b\pmod{\gcd(m,n)}$. Its solutions then form one class modulo $\operatorname{lcm}(m,n)$.
:::

__Proof.__ Let $g=\gcd(m,n)$ and $L=\operatorname{lcm}(m,n)$. If $x$ is a solution, $g$ divides both $x-a$ and $x-b$, hence $a-b$. Conversely, write $x=a+mt$; the second condition becomes $mt\equiv b-a\pmod n$, which by {{ref:thm-linear}} is solvable exactly when $g\mid b-a$, and then determines $t$ modulo $n/g$. So $x=a+mt$ is determined modulo $m\cdot\frac ng=L$. $\square$

Two consequences are used constantly:

- __Conditions that agree can be merged.__ $x\equiv2\pmod6$ and $x\equiv5\pmod9$ agree modulo $3$, and together say $x\equiv14\pmod{18}$.
- __A condition can be split.__ $x\equiv10\pmod{12}$ says the same as $x\equiv2\pmod4$ and $x\equiv1\pmod3$. Splitting each modulus into prime powers turns any system into conditions modulo prime powers, where compatibility is easy to see.

{{item:c-compat}}

{{item:c-clash}}

{{item:ex-lehigh03}}

### Practice

{{item:p-ahsme51}}

{{item:p-amc18}}

{{item:p-amc26}}`
    },
    "N2.1.5": {
      body: String.raw`This section puts the methods side by side on one system and then turns to the question contests usually ask: not one solution, but the right one in a given range, or how many there are.

{{item:ex-full}}

{{item:c-range}}

Some systems hide a shortcut: when $x\equiv-2$ modulo several of the moduli, or $2x\equiv-1$ modulo all of them, those conditions merge at once into one condition modulo the product. Look for it before substituting.

{{item:ex-pumac12}}

### Practice

{{item:p-pumac13}}

{{item:p-bmt21}}

{{item:p-smt21}}

{{item:p-duke20}}`
    },
    "N2.1.6": {
      body: String.raw`The Chinese remainder theorem also counts. Because a residue modulo $m=m_1m_2$ (coprime) is the same thing as a pair of residues, a condition on $x$ that can be checked modulo $m_1$ and modulo $m_2$ separately has as many solutions modulo $m$ as the product of the two counts.

:::theorem thm-mult | Counting solutions factor by factor | ; multiplicativity of solution counts
Let $f$ be a polynomial with integer coefficients and let $N(m)$ be the number of residues $x$ modulo $m$ with $f(x)\equiv0\pmod m$. If $\gcd(m_1,m_2)=1$, then $N(m_1m_2)=N(m_1)\,N(m_2)$.
:::

__Proof.__ $f(x)\equiv0\pmod{m_1m_2}$ holds exactly when it holds modulo $m_1$ and modulo $m_2$, and $f(x)\bmod m_i$ depends only on $x\bmod m_i$. By {{ref:thm-crt}}, choosing $x$ modulo $m_1m_2$ is the same as choosing $x$ modulo $m_1$ and modulo $m_2$ independently. $\square$

So it is enough to count modulo prime powers. For the congruence $x^2\equiv x$ that is easy.

:::theorem thm-idem | Solutions of x² ≡ x | ; idempotents modulo m
If $m>1$ has exactly $k$ distinct prime factors, then $x^2\equiv x\pmod m$ has exactly $2^k$ solutions modulo $m$.
:::

__Proof.__ Modulo a prime power $p^e$: $p^e\mid x(x-1)$, and $x$ and $x-1$ are coprime, so all the factors $p$ lie in one of them: $x\equiv0$ or $x\equiv1\pmod{p^e}$. That is $2$ solutions for each prime power, and {{ref:thm-mult}} multiplies them. $\square$

The same argument fails for a composite modulus directly: $3\cdot4\equiv0\pmod{12}$ although neither factor is $0$, which is why the count is made prime power by prime power.

{{item:ex-mod60}}

{{item:c-idem}}

{{item:ex-pumac08}}

### Practice

{{item:p-pascal17}}

{{item:p-lehigh11}}

{{item:p-hmmt17}}

{{item:p-aime88}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

An integer has an inverse modulo $m$ exactly when it is coprime to $m$, and the Euclidean algorithm finds it ({{ref:thm-unit}}); only units can be canceled ({{ref:cor-cancel}}). The congruence $ax\equiv b\pmod m$ is solvable exactly when $\gcd(a,m)\mid b$, with $\gcd(a,m)$ solutions ({{ref:thm-linear}}). Conditions with pairwise coprime moduli have one solution modulo the product ({{ref:thm-crt}}); conditions whose moduli share a factor must agree modulo the gcd, and then have one solution modulo the lcm ({{ref:thm-compat}}). Solution counts multiply over coprime factors ({{ref:thm-mult}}), and $x^2\equiv x$ has $2^k$ solutions ({{ref:thm-idem}}).

### Signals to look for

- "Remainder $r_1$ when divided by $m_1$, remainder $r_2$ when divided by $m_2$": CRT; first check whether the moduli are coprime.
- The same offset in every condition ($x\equiv-1$ modulo everything): merge into one condition modulo the lcm.
- Dividing modulo $m$, or a linear Diophantine equation: an inverse.
- "How many $x$ in a range": find the class modulo the product, then count terms of an arithmetic progression.
- A polynomial congruence modulo a composite: split into prime powers, count, multiply.

### Where this goes next

Chapter N2.2 uses the CRT to compute powers modulo composite numbers, Chapter N2.4 uses it to prove that $\varphi$ and $\tau$ are multiplicative, and Chapter N2.6 counts square roots of $1$ modulo $m$.

### Reference cards

- [[crt]] One solution modulo the product, for pairwise coprime moduli.
- [[modular-inverse]] An inverse modulo $m$, which exists exactly for numbers coprime to $m$.
- [[crt-solution-counting]] Solution counts multiply over coprime factors of the modulus.`
  },
  items: {
    "open-bus": {
      kind: "checkpoint",
      q: String.raw`Bus A stops at a corner at minutes $3, 10, 17, \dots$ (every $7$ minutes); bus B at minutes $1, 6, 11, \dots$ (every $5$ minutes). By listing, find the first minute at which both stop.`,
      answer: "31",
      solution: String.raw`Bus A: $3,10,17,24,31$. Of these, only $31$ leaves remainder $1$ on division by $5$. So minute $31$.`
    },
    "c-inv7": {
      kind: "checkpoint",
      q: String.raw`Find the inverse of $7$ modulo $11$, as a number from $0$ to $10$.`,
      answer: "8",
      solution: String.raw`$7\cdot8=56=5\cdot11+1$. (Trying multiples: $7,14\equiv3,21\equiv10,28\equiv6,35\equiv2,42\equiv9,49\equiv5,56\equiv1$.)`
    },
    "ex-euclid": {
      kind: "example",
      title: "An inverse by the Euclidean algorithm",
      problem: String.raw`Find the inverse of $23$ modulo $100$.`,
      solution: String.raw`__Divide.__ $100=4\cdot23+8$, $\;23=2\cdot8+7$, $\;8=1\cdot7+1$.

__Work backward,__ writing $1$ in terms of the two previous remainders each time:
$$\begin{aligned}1&=8-7=8-(23-2\cdot8)=3\cdot8-23\\&=3(100-4\cdot23)-23=3\cdot100-13\cdot23.\end{aligned}$$

__Read off the inverse.__ Modulo $100$, $-13\cdot23\equiv1$, so $23^{-1}\equiv-13\equiv87$. Check: $23\cdot87=2001$.`
    },
    "c-unit": {
      kind: "checkpoint",
      q: String.raw`Which of these has an inverse modulo $15$?`,
      choices: ["$7$", "$6$", "$10$", "$9$"],
      answer: "A",
      solution: String.raw`Only $7$ is coprime to $15$ ({{ref:thm-unit}}); its inverse is $13$, since $91=6\cdot15+1$. The others share the factor $3$ or $5$ with $15$.`
    },
    "ex-amc25": {
      kind: "example", slug: "2025-amc-12b-5",
      title: "An inverse turns an equation into a congruence",
      solution: String.raw`__Reduce modulo $22$.__ The term $22y$ disappears: $57x\equiv400\pmod{22}$, that is $13x\equiv4\pmod{22}$.

__Divide by $13$.__ Since $\gcd(13,22)=1$, $13$ has an inverse: $13\cdot17=221=10\cdot22+1$, so $13^{-1}\equiv17$. Then $x\equiv17\cdot4=68\equiv2\pmod{22}$.

__Choose the solution.__ $x=2$ gives $y=\dfrac{400-114}{22}=13$. The next value, $x=24$, makes $57x>400$. So the only positive solution is $(2,13)$, and $x+y=15$, choice (E).

Without the inverse one would try $x=1,2,\dots$; with it, the right $x$ is found in one step, however large the numbers.`
    },
    "p-inv101": {
      kind: "practice",
      problem: String.raw`Find the inverse of $37$ modulo $101$, as a number from $0$ to $100$.`,
      answer: "71",
      solution: String.raw`Euclid: $101=2\cdot37+27$, $37=27+10$, $27=2\cdot10+7$, $10=7+3$, $7=2\cdot3+1$. Working backward, $1=7-2\cdot3=3\cdot7-2\cdot10=3\cdot27-8\cdot10=11\cdot27-8\cdot37=11\cdot101-30\cdot37$. So $37^{-1}\equiv-30\equiv71$. Check: $37\cdot71=2{,}627=26\cdot101+1$.`
    },
    "p-lehigh10": {
      kind: "practice", slug: "2010-lehigh-math-contest-25",
      answer: "7990", prompt: "Enter $n$.",
      solution: String.raw`The last four digits are the residue modulo $10^4$. Since $19999=2\cdot10^4-1\equiv-1$, the condition is $-n\equiv2010\pmod{10^4}$, so $n\equiv-2010\equiv7990$. The inverse of $19999$ is $-1$ itself, which is why no Euclid is needed.`
    },
    "p-utah14": {
      kind: "practice", slug: "2014-utah-state-math-contest-senior-27",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Modulo the prime $5$, every nonzero residue is coprime to $5$ and so is a unit ({{ref:thm-unit}}): $1\cdot1$, $2\cdot3$, $4\cdot4\equiv1$. The residue $0$ is never a unit. Choice (A).`
    },
    "ex-lin": {
      kind: "example",
      title: "Several solutions",
      problem: String.raw`Solve $12x\equiv18\pmod{30}$. How many solutions are there modulo $30$?`,
      solution: String.raw`__Is it solvable?__ $d=\gcd(12,30)=6$ divides $18$, so yes ({{ref:thm-linear}}).

__Divide through by $6$.__ $2x\equiv3\pmod5$. The inverse of $2$ modulo $5$ is $3$, so $x\equiv9\equiv4\pmod5$.

__Back to modulo $30$.__ The class $x\equiv4\pmod5$ is $6$ classes modulo $30$: $x\equiv4,9,14,19,24,29$. Check one: $12\cdot9=108=3\cdot30+18$.

__The common mistake__ is to divide $12x\equiv18$ by $6$ and keep the modulus $30$, getting $2x\equiv3\pmod{30}$, which has no solution at all. Dividing the congruence by $d$ divides the modulus by $d$ too.`
    },
    "c-solv": {
      kind: "checkpoint",
      q: String.raw`How many solutions modulo $9$ does $6x\equiv4\pmod9$ have?`,
      answer: "0",
      solution: String.raw`$\gcd(6,9)=3$ does not divide $4$. (Indeed $6x$ is always $0$, $3$ or $6$ modulo $9$.)`
    },
    "p-lin14": {
      kind: "practice",
      problem: String.raw`Find the least positive integer $x$ with $14x\equiv22\pmod{36}$.`,
      answer: "17",
      solution: String.raw`$\gcd(14,36)=2$ divides $22$. Divide by $2$: $7x\equiv11\pmod{18}$. Since $7\cdot13=91=5\cdot18+1$, $7^{-1}\equiv13$, and $x\equiv143\equiv17\pmod{18}$. The least positive solution is $17$: $14\cdot17=238=6\cdot36+22$.`
    },
    "p-own-solvable": {
      kind: "practice",
      title: "For which coefficients is there a solution?",
      answer: "36",
      problem: String.raw`For how many integers $a$ with $1\le a\le60$ does the congruence $ax\equiv18\pmod{60}$ have a solution?`,
      solution: String.raw`By {{ref:thm-linear}} there is a solution exactly when $d=\gcd(a,60)$ divides $18$. Since $d$ also divides $60$, it divides $\gcd(18,60)=6$. So the condition is that $d\mid6$. Since $60=2^2\cdot3\cdot5$, this fails exactly when $4\mid a$ or $5\mid a$.

Among $1,\dots,60$ there are $15$ multiples of $4$, $12$ multiples of $5$ and $3$ multiples of $20$. So $60-15-12+3=36$ values work.`
    },
    "p-lin15": {
      kind: "practice",
      problem: String.raw`How many integers $x$ with $0\le x<40$ satisfy $15x\equiv25\pmod{40}$?`,
      answer: "5",
      solution: String.raw`$d=\gcd(15,40)=5$ divides $25$, so there are $5$ solutions ({{ref:thm-linear}}): $3x\equiv5\pmod8$ gives $x\equiv15\equiv7\pmod8$, that is $x=7,15,23,31,39$.`
    },
    "c-crt": {
      kind: "checkpoint",
      q: String.raw`Find $x$ with $0\le x<15$, $x\equiv2\pmod3$ and $x\equiv4\pmod5$.`,
      answer: "14",
      solution: String.raw`Both conditions say $x\equiv-1$, so $x\equiv-1\pmod{15}$: $x=14$. (Or read it from the table: row $2$, column $4$.)`
    },
    "ex-exponents": {
      kind: "example",
      title: "The Chinese remainder theorem on exponents",
      problem: String.raw`Find the least positive integer $n$ such that $\tfrac n2$ is a perfect square, $\tfrac n3$ is a perfect cube and $\tfrac n5$ is a perfect fifth power. If $n=2^a3^b5^c$, find $a+b+c$.`,
      solution: String.raw`__Only the primes $2,3,5$ are needed__: any other prime in $n$ could be removed and $n$ would still work, but smaller.

__Translate each condition into exponents.__ $\tfrac n2=2^{a-1}3^b5^c$ is a square when $a-1$, $b$, $c$ are even; $\tfrac n3$ is a cube when $a$, $b-1$, $c$ are multiples of $3$; $\tfrac n5$ is a fifth power when $a$, $b$, $c-1$ are multiples of $5$. Sorted by prime:
$$\begin{gathered}a\equiv1\ (2),\ a\equiv0\ (3),\ a\equiv0\ (5);\\b\equiv0\ (2),\ b\equiv1\ (3),\ b\equiv0\ (5);\\c\equiv0\ (2),\ c\equiv0\ (3),\ c\equiv1\ (5).\end{gathered}$$

__Solve each system modulo $30$.__ $a$ is an odd multiple of $15$: $a=15$. $b$ is a multiple of $10$ that is $1$ more than a multiple of $3$: $b=10$. $c$ is a multiple of $6$ that is $1$ more than a multiple of $5$: $c=6$.

So $n=2^{15}3^{10}5^6$ and $a+b+c=31$. The CRT appears because each exponent must satisfy three conditions with coprime moduli $2,3,5$.`
    },
    "p-amc06": {
      kind: "practice", slug: "2006-amc-8-23",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$n\equiv4\pmod6$ and $n\equiv3\pmod5$: both say $n\equiv-2$, so $n\equiv-2\pmod{30}$ and the least is $n=28$. Then $28=4\cdot7$ leaves remainder $0$, choice (A).`
    },
    "p-bmt13": {
      kind: "practice", slug: "2013-bmt-discrete-math-1",
      answer: "781", prompt: "Enter the number.",
      solution: String.raw`Write $n=6+25t$. Then $6+25t\equiv7\pmod9$ gives $7t\equiv1$, and $7\cdot4=28\equiv1$, so $t\equiv4$ and $n\equiv106\pmod{225}$. Between $500$ and $1000$: $556$ and $781$; the odd one is $781$.`
    },
    "p-columbus": {
      kind: "practice", slug: "2021-columbus-state-tournament-6",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$A$ is $x\equiv1\pmod{47}$ and $B$ is $x\equiv2\pmod{43}$ (with $x\ge2$). Write $x=1+47t$: $1+4t\equiv2\pmod{43}$, so $4t\equiv1$, and $4\cdot11=44$ gives $t\equiv11$. So $x\equiv518\pmod{2021}$: $a_1=518$, $a_2=2539$, whose digits sum to $19$, choice (E).`
    },
    "ex-incompat": {
      kind: "example",
      title: "When progressions never meet",
      problem: String.raw`(a) Show that no integer satisfies $x\equiv1\pmod4$ and $x\equiv2\pmod6$. (b) Solve $x\equiv1\pmod4$, $x\equiv3\pmod6$.`,
      solution: String.raw`__(a) A parity clash.__ The first condition makes $x$ odd; the second makes $x$ even. Both moduli are even, so both conditions decide $x$ modulo $2$, and they decide it differently.

__(b) Agreement.__ Now both say $x$ is odd. Write $x=1+4t$: $1+4t\equiv3\pmod6$, so $4t\equiv2$, which by {{ref:thm-linear}} (with $d=2$) becomes $2t\equiv1\pmod3$, $t\equiv2\pmod3$. So $x\equiv9\pmod{12}$.

__Note the modulus.__ The answer is unique modulo $\operatorname{lcm}(4,6)=12$, not modulo $24$: the two conditions share the information "modulo $2$", so together they carry less than $4\cdot6$ would suggest.`
    },
    "c-compat": {
      kind: "checkpoint",
      q: String.raw`Solve $x\equiv5\pmod{12}$, $x\equiv11\pmod{18}$. Give the solution modulo $36$, as a number from $0$ to $35$.`,
      answer: "29",
      solution: String.raw`$\gcd(12,18)=6$ and $5\equiv11\pmod6$, so the system is solvable modulo $36$. Write $x=5+12t$: $12t\equiv6\pmod{18}$, so $2t\equiv1\pmod3$ and $t\equiv2$. Then $x=29$. Check: $29=2\cdot12+5=18+11$.`
    },
    "c-clash": {
      kind: "checkpoint",
      q: String.raw`Does the system $x\equiv3\pmod8$, $x\equiv5\pmod{12}$ have a solution?`,
      choices: ["No: modulo 4 the conditions say 3 and 1", "Yes, one solution modulo 96", "Yes, one solution modulo 24", "Yes, since 3 and 5 are both odd"],
      answer: "A",
      solution: String.raw`$\gcd(8,12)=4$, and $3\not\equiv5\pmod4$ ({{ref:thm-compat}}). Agreeing modulo $2$ is not enough: the conditions must agree modulo the whole gcd.`
    },
    "ex-lehigh03": {
      kind: "example", slug: "2003-lehigh-math-contest-21",
      title: "Many conditions, one in disguise",
      solution: String.raw`__Rewrite each condition.__ "$k$ divides $n+(k-3)$" means $n\equiv-(k-3)\equiv3\pmod k$. So the conditions are $n\equiv3$ modulo $3,4,5,6,7,8,9$.

__Merge.__ The moduli are not coprime, but the conditions agree (they all say the same thing), so by {{ref:thm-compat}} they merge into $n\equiv3\pmod L$ with $L=\operatorname{lcm}(3,4,\dots,9)=2^3\cdot3^2\cdot5\cdot7=2{,}520$.

The solutions are $3,\ 2{,}523,\ 5{,}043,\ \dots$; the next after $3$ is $2{,}523$.`
    },
    "p-ahsme51": {
      kind: "practice", slug: "1951-ahsme-37",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each condition says $n\equiv-1\pmod k$ for $k=2,\dots,10$, so $n\equiv-1\pmod{\operatorname{lcm}(2,\dots,10)}=2520$. The least positive such number is $2519$, choice (D). (The others fail: $59$ is not $\equiv-1\pmod7$, and $419$ and $1259$ are not $\equiv-1\pmod8$.)`
    },
    "p-amc18": {
      kind: "practice", slug: "2018-amc-8-21",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Merge the first two.__ $n\equiv2\pmod6$ and $n\equiv5\pmod9$ agree modulo $3$; the residues $2,8,14$ modulo $18$ satisfy the first, and only $14$ the second: $n\equiv14\pmod{18}$.

__Add the third.__ $14+18t\equiv7\pmod{11}$: $3+7t\equiv7$, $7t\equiv4$, and $7^{-1}\equiv8$, so $t\equiv32\equiv10$ and $n\equiv194\pmod{198}$.

__Count.__ Three-digit values: $194,392,590,788,986$, five in all, choice (E).`
    },
    "p-amc26": {
      kind: "practice", slug: "2026-amc-12a-12",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`All five moduli divide $12$, so whether $x$ satisfies one of the congruences depends only on $x\bmod12$. Even residues satisfy the first, multiples of $3$ the second. The remaining residues, coprime to $6$, are $1,5,7,11$: $1$ and $5$ are $\equiv1\pmod4$, $11$ is $\equiv5\pmod6$, and $7$ is the last congruence. So every integer satisfies at least one: all $2026$, choice (E).`
    },
    "ex-full": {
      kind: "example",
      title: "One system, two constructions, then counting",
      problem: String.raw`Solve $x\equiv2\pmod3$, $x\equiv3\pmod5$, $x\equiv2\pmod7$. How many solutions lie between $1$ and $1{,}000$?`,
      solution: String.raw`__By successive substitution.__ From the first, $x=2+3t$. The second: $2+3t\equiv3\pmod5$, so $3t\equiv1$, $t\equiv2$, and $x\equiv8\pmod{15}$. Write $x=8+15s$. The third: $8+15s\equiv2\pmod7$, so $1+s\equiv2$, $s\equiv1$, and $x\equiv23\pmod{105}$.

__By the construction formula.__ $M=105$; $M_1=35\equiv2\pmod3$ with inverse $2$; $M_2=21\equiv1\pmod5$ with inverse $1$; $M_3=15\equiv1\pmod7$ with inverse $1$. So
$$\begin{aligned}x&\equiv2\cdot35\cdot2+3\cdot21\cdot1+2\cdot15\cdot1\\&=140+63+30=233\equiv23\pmod{105}.\end{aligned}$$

__Verify.__ $23=7\cdot3+2=4\cdot5+3=3\cdot7+2$.

__Compare.__ Substitution keeps the numbers small and handles one new condition at a time, so it is the method of choice by hand. The formula treats the conditions symmetrically: it is better when the same moduli are used with many different remainders, since $M_iu_i$ is computed once.

__Count.__ The solutions are $23+105k$. Those in $[1,\ 1{,}000]$ have $0\le k\le\frac{977}{105}$, so $k=0,\dots,9$: $10$ solutions.

__A contrast.__ Replace the moduli $3,5,7$ by $6,10,14$, keeping the remainders $2,3,2$. Now $x\equiv2\pmod6$ makes $x$ even and $x\equiv3\pmod{10}$ makes it odd: no solution. Uniqueness modulo the product, and even existence, needs the coprime moduli.`
    },
    "c-range": {
      kind: "checkpoint",
      q: String.raw`How many integers between $1{,}000$ and $2000$ satisfy $x\equiv23\pmod{105}$?`,
      answer: "9",
      solution: String.raw`$x=23+105k$ with $1{,}000\le x\le2000$: $k\ge\frac{977}{105}$, so $k\ge10$ ($x=1{,}073$), and $k\le\frac{1977}{105}$, so $k\le18$ ($x=1913$). That is $k=10,\dots,18$: $9$ values.`
    },
    "ex-pumac12": {
      kind: "example", slug: "2012-pumac-division-b-number-theory-4",
      title: "Reading the conditions from a story",
      solution: String.raw`__The conditions.__ Splitting among $21$ people leaves $5$: $n\equiv5\pmod{21}$. Among $22$ it leaves $3$: $n\equiv3\pmod{22}$. Since $\gcd(21,22)=1$, there is one class modulo $462$.

__Substitute.__ $n=5+21t$, and $21\equiv-1\pmod{22}$, so $5-t\equiv3$ and $t\equiv2$. Thus $n\equiv47\pmod{462}$.

__The range.__ The bag holds more than $500$: $47+462=509$.`
    },
    "p-smt21": {
      kind: "practice", slug: "2021-smt-general-22",
      answer: "4001", prompt: "Enter the number of students.",
      solution: String.raw`Substitute one condition at a time. $n=1+5t\equiv4\pmod7$: $5t\equiv3$, $t\equiv2$ ($5^{-1}\equiv3$), so $n\equiv11\pmod{35}$. $n=11+35s\equiv5\pmod9$: $2+8s\equiv5$, $-s\equiv3$, $s\equiv6$, so $n\equiv221\pmod{315}$. $n=221+315u\equiv10\pmod{13}$: $221=17\cdot13$ and $315\equiv3$, so $3u\equiv10$, $u\equiv10\cdot9\equiv12$ ($3^{-1}\equiv9$). So $n=221+315\cdot12=4{,}001$.`
    },
    "p-pumac13": {
      kind: "practice", slug: "2013-pumac-division-b-number-theory-3",
      answer: "12703", prompt: "Enter $x$.",
      solution: String.raw`__Spot the shortcut.__ The first four conditions all say $x\equiv-2$: modulo $3$, $5$, $7$ and $11$. So $x\equiv-2\pmod{1{,}155}$, that is $x=1{,}153+1{,}155k$.

__The last condition.__ $1{,}153\equiv9$ and $1{,}155\equiv11\pmod{13}$, so $9+11k\equiv2$, $11k\equiv6$, $-2k\equiv6$, $k\equiv-3\equiv10$. So $x=1{,}153+11{,}550=12{,}703$.`
    },
    "p-duke20": {
      kind: "practice", slug: "2020-duke-math-meet-individual-3",
      answer: "666", prompt: "Enter the number of candies.",
      solution: String.raw`$n\equiv1\pmod7$, $n\equiv6\pmod{11}$, $n\equiv3\pmod{13}$. $n=1+7t\equiv6\pmod{11}$: $7t\equiv5$, $t\equiv40\equiv7$, so $n\equiv50\pmod{77}$. $n=50+77s\equiv3\pmod{13}$: $11-s\equiv3$, $s\equiv8$, so $n\equiv666\pmod{1001}$. Below $2020$ the candidates are $666$ and $1667$; the even one is $666$.`
    },
    "p-bmt21": {
      kind: "practice", slug: "2021-bmt-discrete-math-2",
      answer: "101", prompt: "Enter the count.",
      solution: String.raw`Alice says the numbers $\equiv3\pmod5$ from $3$ on; Bob says those $\equiv2021\equiv1\pmod4$ up to $2021$. Both: $x\equiv13\pmod{20}$ ($13$ is $3$ modulo $5$ and $1$ modulo $4$). In $[3,2021]$ these are $13,33,\dots,2013$: $\frac{2013-13}{20}+1=101$ numbers.`
    },
    "ex-mod60": {
      kind: "example",
      title: "The eight solutions of x² ≡ x modulo 60",
      problem: String.raw`Find all $x$ with $0\le x<60$ and $x^2\equiv x\pmod{60}$.`,
      solution: String.raw`__Split.__ $60=4\cdot3\cdot5$. By {{ref:thm-idem}}, $x\equiv0$ or $1$ modulo each of $4$, $3$, $5$: $2^3=8$ solutions.

__Build them.__ Each choice of residues gives one $x$ modulo $60$:

| mod $4$ | mod $3$ | mod $5$ | $x$ |
| $0$ | $0$ | $0$ | $0$ |
| $1$ | $1$ | $1$ | $1$ |
| $0$ | $1$ | $1$ | $16$ |
| $1$ | $0$ | $1$ | $21$ |
| $1$ | $1$ | $0$ | $25$ |
| $0$ | $0$ | $1$ | $36$ |
| $0$ | $1$ | $0$ | $40$ |
| $1$ | $0$ | $0$ | $45$ |

__Check one.__ $21^2=441=7\cdot60+21$.

__A pattern.__ The solutions pair up as $x$ and $1-x$ (for example $16+45=61$, $21+40=61$, $25+36=61$): swapping $0$ and $1$ everywhere.`
    },
    "c-idem": {
      kind: "checkpoint",
      q: String.raw`How many residues $x$ modulo $210$ satisfy $x^2\equiv x\pmod{210}$?`,
      answer: "16",
      solution: String.raw`$210=2\cdot3\cdot5\cdot7$ has $4$ prime factors: $2^4=16$ ({{ref:thm-idem}}).`
    },
    "ex-pumac08": {
      kind: "example", slug: "2008-pumac-division-b-number-theory-5",
      title: "Square roots of 1, prime power by prime power",
      solution: String.raw`__Split.__ $720=16\cdot9\cdot5$, so count solutions of $x^2\equiv1$ modulo each factor and multiply ({{ref:thm-mult}}).

__Modulo $5$ and $9$.__ $(x-1)(x+1)$ must be divisible by $5$ (or $9$). The two factors differ by $2$, so they cannot both be divisible by $5$ (or by $3$): one of them carries the whole power. So $x\equiv\pm1$: $2$ solutions each.

__Modulo $16$.__ Here both factors are even, so the argument changes: $x$ odd, and $(x-1)(x+1)$ is a product of two consecutive even numbers, one of which is divisible by $4$. Checking the odd residues, $x\equiv1,7,9,15\pmod{16}$: $4$ solutions.

This gives $4\cdot2\cdot2=16$ residues modulo $720$. The range $0\le n\le720$ adds only $720\equiv0$, which is not a solution, so the count is $16$.`
    },
    "p-lehigh11": {
      kind: "practice", slug: "2011-lehigh-math-contest-21",
      answer: "4", prompt: "Enter the count.",
      solution: String.raw`$x^2-3x+2=(x-1)(x-2)$ and $91=7\cdot13$. Modulo a prime, a product is $0$ only when a factor is, so $x\equiv1$ or $2$ modulo $7$ and modulo $13$: $2\cdot2=4$ residues, and $1,\dots,91$ contains each residue once.`
    },
    "p-hmmt17": {
      kind: "practice", slug: "2017-hmmt-november-general-3",
      answer: "99", prompt: "Enter the count.",
      hints: [String.raw`For which residues modulo $7$, modulo $11$ and modulo $13$ is the product a multiple of that prime?`],
      solution: String.raw`__Count modulo $1001=7\cdot11\cdot13$.__ The product vanishes modulo a prime $p$ exactly when $n\equiv0,1,2$ or $7\pmod p$. Modulo $7$ that is $3$ residues ($7\equiv0$); modulo $11$ and $13$, $4$ each. So $3\cdot4\cdot4=48$ residues modulo $1001$.

__Count in the range.__ $2017=2\cdot1001+15$. The first $2002$ integers contain each residue twice: $96$. The last $15$, $2003$ to $2017$, have residues $1$ to $15$; among these the residue must be $0,1,2$ modulo $7$, one of $0,1,2,7$ modulo $11$ and modulo $13$, which leaves $1$, $2$ and $7$. Total $96+3=99$.`
    },
    "p-pascal17": {
      kind: "practice", slug: "2017-pascal-contest-23",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The condition.__ A $d$-digit $k$ is an Anderson number when $k^2\equiv k\pmod{10^d}$. By {{ref:thm-idem}} there are $4$ residues: $0$, $1$, and two more, one $\equiv0\pmod{2^d}$ and $\equiv1\pmod{5^d}$ (even), the other the reverse (odd).

__The even ones.__ $d=1$: $6$. $d=2$: $76$. $d=3$: $376$. $d=4$: $9376$. Each has exactly $d$ digits, so all four count. (Each is found from the last by the CRT, or by checking which digit prefixed to the last one keeps $k^2\equiv k$.)

__The sum.__ $6+76+376+9376=9834$, with digit sum $24$, choice (E).`
    },
    "p-aime88": {
      kind: "practice", slug: "1988-aime-9",
      answer: "192", prompt: "Enter the integer.",
      hints: [String.raw`What must $n$ be modulo $8$, and modulo $5$? How can a solution modulo $5$ be carried to $25$ and then to $125$?`],
      solution: String.raw`__Split $1000=8\cdot125$.__ Modulo $8$: $n^3\equiv0$, so $n$ is even. Modulo $125$: $n^3\equiv888\equiv13$.

__Climb $5$, $25$, $125$.__ Modulo $5$: $n^3\equiv3$ gives $n\equiv2$. Write $n=2+5t$: $n^3\equiv8+60t\equiv8+10t\pmod{25}$, which must be $13$, so $10t\equiv5$, $2t\equiv1\pmod5$, $t\equiv3$: $n\equiv17\pmod{25}$. Write $n=17+25s$: $n^3\equiv17^3+3\cdot17^2\cdot25s\equiv38+50s\pmod{125}$, which must be $13$: $50s\equiv100$, $s\equiv2$. So $n\equiv67\pmod{125}$.

__Combine.__ $n\equiv67\pmod{125}$ and $n$ even: $n\equiv192\pmod{250}$. Check: $192^3=7077888$.`
    },
    "r-lehigh21": {
      kind: "practice", slug: "2021-lehigh-math-contest-7",
      answer: "40", prompt: "Enter $P$.",
      solution: String.raw`$19P\equiv4\pmod7$ is $5P\equiv4$; multiply by $5^{-1}\equiv3$: $P\equiv12\equiv5$. $19P\equiv1\pmod{11}$ is $8P\equiv1$, so $P\equiv8^{-1}\equiv7$. Then $P\equiv7\pmod{11}$ with $P\equiv5\pmod7$: $7,18,29,40$; the first that works is $40$.`
    },
    "r-ahsme99": {
      kind: "practice", slug: "1999-ahsme-4",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$p\equiv1\pmod4$ and $p\equiv-1\pmod5$ combine to $p\equiv9\pmod{20}$: $9,29,49,69,89$. The primes are $29$ and $89$; their sum is $118$, choice (A).`
    },
    "r-utah17s": {
      kind: "practice", slug: "2017-utah-state-math-contest-senior-22",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Four-digit integers $\equiv2\pmod7$ run from $1003$ to $9998$: $1286$ of them. Those $\equiv4\pmod5$ run from $1004$ to $9999$: $1800$. Both conditions together are $x\equiv9\pmod{35}$, from $1024$ to $9984$: $257$. "One but not both" is $1286+1800-2\cdot257=2572$, choice (b).`
    },
    "r-utah17j": {
      kind: "practice", slug: "2017-utah-state-math-contest-junior-13",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Modulo $66=6\cdot11$ we need $x$ modulo $6$ and modulo $11$. Split the second condition: $x\equiv10\pmod{12}$ gives $x\equiv4\pmod6$. Then $x=7+11t\equiv4\pmod6$: $1+5t\equiv4$, $-t\equiv3$, $t\equiv3$, so $x\equiv40\pmod{66}$, choice (b).`
    },
    "r-aime93": {
      kind: "practice", slug: "1993-aime-6",
      answer: "495", prompt: "Enter the integer.",
      hints: [String.raw`What is the sum of nine consecutive integers that start at $a$? What does that say about $n$ modulo $9$?`],
      solution: String.raw`Nine consecutive integers from $a$ sum to $9a+36$, ten to $10a+45$, eleven to $11a+55$. So $n\equiv0\pmod9$, $n\equiv5\pmod{10}$, $n\equiv0\pmod{11}$. The first and last give $n=99k$; then $99k\equiv-k\equiv5\pmod{10}$, so $k\equiv5$ and $n=495$. (It is $51+\dots+59$, $45+\dots+54$ and $40+\dots+50$.)`
    },
    "r-smt23": {
      kind: "practice", slug: "2023-smt-general-9",
      answer: "1996", prompt: "Enter the number of candy bars.",
      solution: String.raw`Family C: each of $7$ children gets an even number, so $n=14q+8$: $n\equiv8\pmod{14}$. With $n\equiv7\pmod{13}$: $8+14t\equiv7$, $t\equiv-1$, $n\equiv-6\equiv176\pmod{182}$. With $n\equiv5\pmod{11}$: $176=16\cdot11$ and $182\equiv6$, so $6s\equiv5$, $s\equiv10$ ($6^{-1}\equiv2$), and $n=176+1{,}820=1{,}996$.`
    },
    "r-mmaths18": {
      kind: "practice", slug: "2018-mmaths-individual-4",
      answer: "103", prompt: "Enter $n$.",
      solution: String.raw`__Translate.__ $n^2\equiv1\pmod{12}$ exactly when $n$ is odd and not a multiple of $3$. $n^3\equiv7\pmod{10}$ needs $n$ odd and $n^3\equiv2\pmod5$, that is $n\equiv3\pmod5$ ($3^3=27$).

__Combine.__ $n\equiv5\pmod{14}$ and $n\equiv3\pmod5$: $n=5+14t$, $4t\equiv3$, $t\equiv2$, so $n\equiv33\pmod{70}$. $33$ is a multiple of $3$; the next, $103$, is not. So $n=103$.`
    },
    "r-mbmt18": {
      kind: "practice", slug: "2018-mbmt-upper-number-theory-7",
      answer: "8508", prompt: "Enter $n$.",
      solution: String.raw`Double each condition: $2n\equiv6\equiv-1\pmod7$, $2n\equiv10\equiv-1\pmod{11}$, $2n\equiv12\equiv-1\pmod{13}$, $2n\equiv16\equiv-1\pmod{17}$. So $2n+1$ is a multiple of $7\cdot11\cdot13\cdot17=17{,}017$. The least is $2n+1=17{,}017$, so $n=8{,}508$.`
    },
    "r-pumac22": {
      kind: "practice", slug: "2022-pumac-division-b-number-theory-2",
      answer: "610029", prompt: "Enter the sum.",
      solution: String.raw`"Last two digits $23$" is $x\equiv23\pmod{100}$. With $x\equiv4\pmod{23}$: $23+100t\equiv4$, and $100\equiv8$, so $8t\equiv4$, $2t\equiv1$, $t\equiv12$. So $x\equiv1223\pmod{2300}$, and the $23$ smallest are $1223+2300j$ for $j=0,\dots,22$. Their sum is $23\cdot1223+2300\cdot253=28129+581900=610029$.`
    },
    "r-lin7": {
      kind: "practice",
      problem: String.raw`How many integers $x$ with $0\le x<35$ satisfy $21x\equiv14\pmod{35}$?`,
      answer: "7",
      solution: String.raw`$\gcd(21,35)=7$ divides $14$, so there are $7$ solutions ({{ref:thm-linear}}): $3x\equiv2\pmod5$ gives $x\equiv4\pmod5$, that is $x=4,9,\dots,34$.`
    },
    "r-units100": {
      kind: "practice",
      problem: String.raw`How many of the integers $1,2,\dots,100$ have an inverse modulo $100$?`,
      answer: "40",
      solution: String.raw`By {{ref:thm-unit}}, those coprime to $100$: odd and not a multiple of $5$. Of the $50$ odd numbers, $10$ are multiples of $5$, leaving $40$.`
    },
    "r-sq105": {
      kind: "practice",
      problem: String.raw`How many residues $x$ modulo $105$ satisfy $x^2\equiv1\pmod{105}$?`,
      answer: "8",
      solution: String.raw`$105=3\cdot5\cdot7$, and modulo each odd prime $x^2\equiv1$ has exactly the two solutions $\pm1$. By {{ref:thm-mult}}, $2^3=8$. Besides $\pm1$, for example $29^2=841=8\cdot105+1$.`
    },
    "r-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $n^2\equiv1\pmod{24}$ for every integer $n$ coprime to $6$.`,
      solution: String.raw`Since $24=8\cdot3$ with $\gcd(8,3)=1$, it is enough to prove $n^2\equiv1$ modulo $8$ and modulo $3$ (then $n^2-1$ is divisible by both, hence by $24$, as in the uniqueness part of {{ref:thm-crt}}). Modulo $3$: $n\not\equiv0$, so $n\equiv\pm1$ and $n^2\equiv1$. Modulo $8$: $n$ is odd, $n=2j+1$, and $n^2-1=4j(j+1)$, where $j(j+1)$ is even; so $8\mid n^2-1$.`
    },
    "ch-hmmt15": {
      kind: "practice", slug: "2015-hmmt-february-algebra-2",
      answer: "14", prompt: "Enter $a+b$.",
      hints: [String.raw`What equation in $a$, $b$ and $c$ remains once the denominators are cleared? Which terms vanish modulo $5$, and which modulo $13$?`],
      solution: String.raw`__Clear denominators.__ Multiply by $2015=5\cdot13\cdot31$: $1=403a+155b+65c$.

__Reduce modulo each prime.__ Modulo $5$: $403\equiv3$, so $3a\equiv1$ and $a\equiv2$. Modulo $13$: $155\equiv12\equiv-1$, so $-b\equiv1$ and $b\equiv12$. With $0\le a<5$ and $0\le b<13$: $a=2$, $b=12$. (Then $65c=1-806-1860=-2665$ and $c=-41$, an integer, as it must be.)

So $a+b=14$. The decomposition is the CRT in disguise: $\frac a5+\frac b{13}+\frac c{31}$ with prescribed numerators modulo $5$ and $13$ is the construction formula of {{ref:thm-crt}} read backward.`
    },
    "ch-hmmt20f": {
      kind: "practice", slug: "2020-hmmt-february-combinatorics-2",
      answer: "250", prompt: "Enter the count.",
      hints: [String.raw`As $n$ runs over $210$ consecutive integers, how often does each triple of remainders modulo $5$, $6$ and $7$ occur?`],
      solution: String.raw`By {{ref:thm-crt}}, as $n$ runs over $210$ consecutive integers, the triple $(n\bmod5,n\bmod6,n\bmod7)$ takes every value in $\{0,\dots,4\}\times\{0,\dots,5\}\times\{0,\dots,6\}$ exactly once. Count the triples with three different entries: $5$ choices for the first, $5$ for the second (avoid the first), $5$ for the third (avoid both): $125$. The range $1,\dots,420$ is two full blocks: $250$.`
    },
    "ch-hmmt20n": {
      kind: "practice", slug: "2020-hmmt-november-general-5",
      answer: "31", prompt: "Enter the sum.",
      hints: [String.raw`What does each condition say modulo $2$, and what modulo $13$? Which of them puts a restriction on $a$?`],
      solution: String.raw`__Split $26=2\cdot13$.__ The two conditions must hold modulo $2$ and modulo $13$, and by the CRT any solutions $(b,c)$ modulo $2$ and modulo $13$ combine.

__Modulo $2$:__ $a+b+c\equiv0$ and $b\equiv0$, which some $b,c$ satisfy for every $a$ (take $b=0$, $c\equiv a$).

__Modulo $13$:__ $a+10b+2c\equiv2$ and $2a+5b+c\equiv8$. Doubling the second, $4a+10b+2c\equiv16$; subtracting the first, $3a\equiv14\equiv1$, so $a\equiv3^{-1}\equiv9$. Conversely, for $a\equiv9$ choose any $b$ and then $c\equiv8-2a-5b$ from the second; the first then holds automatically.

Then $a\equiv9\pmod{13}$ with $1\le a\le26$: $a=9,22$, sum $31$.`
    },
    "ch-hmmt21": {
      kind: "practice", slug: "2021-hmmt-february-algebra-and-number-theory-3",
      answer: "25", prompt: "Enter the smallest value of $|P(0)|$.",
      hints: [String.raw`For a polynomial with integer coefficients and integers $u\ne v$, what does $u-v$ always divide? What does that say about $P(0)$?`],
      solution: String.raw`__Necessary conditions.__ For an integer polynomial, $u-v$ divides $P(u)-P(v)$. So $10\mid P(0)-145$ and $9\mid P(0)-164$: $P(0)\equiv5\pmod{10}$ and $P(0)\equiv2\pmod9$, that is $P(0)\equiv65\pmod{90}$. The smallest possible $|P(0)|$ is then $25$ (from $-25$), unless $-25$ cannot be achieved.

__Achieving $-25$.__ Look for $P(x)=-25+px+qx(x+10)$: $P(-10)=-25-10p=145$ gives $p=-17$; $P(9)=-25-153+171q=164$ gives $q=2$. So $P(x)=2x^2+3x-25$ works: $P(-10)=145$, $P(9)=164$, $P(0)=-25$. The answer is $25$.`
    },
    "ch-pumac16": {
      kind: "practice", slug: "2016-pumac-division-a-number-theory-4",
      answer: "540", prompt: "Enter the sum.",
      hints: [String.raw`What congruence does the condition on the last digit in base $b$ describe? How does the number of its solutions depend on the primes of $b$?`],
      solution: String.raw`"$n^2$ and $n$ end in the same digit in base $b$" means $n^2\equiv n\pmod b$. By {{ref:thm-idem}} there are $2^k$ such $n$ with $0\le n<b$, where $k$ is the number of primes dividing $b$. At least ten needs $k\ge4$. The smallest $b$ with four distinct prime factors are $2\cdot3\cdot5\cdot7=210$ and $2\cdot3\cdot5\cdot11=330$ (the next candidates, such as $2^2\cdot3\cdot5\cdot7=420$, are larger). The sum is $540$.`
    },
    "ch-pumac13": {
      kind: "practice", slug: "2013-pumac-division-a-number-theory-7",
      answer: "50", prompt: "Enter $n$.",
      hints: [String.raw`How is the number of roots modulo $2013$ related to the numbers of roots modulo $3$, $11$ and $61$?`, String.raw`How many roots can a monic polynomial of degree $n$ have modulo a prime?`],
      solution: String.raw`__Count by primes.__ $2013=3\cdot11\cdot61$. By {{ref:thm-mult}}, the number of $r$ modulo $2013$ with $P(r)\equiv0$ is $N_3N_{11}N_{61}$, the root counts modulo each prime, so $N_3N_{11}N_{61}=1000$ with $N_3\le3$, $N_{11}\le11$, $N_{61}\le61$.

__Which factorization?__ $N_3$ must divide $1000$, so $N_3\in\{1,2\}$. If $N_3=1$, then $N_{11}N_{61}=1000$ needs $N_{61}\ge1000/11>61$: impossible. So $N_3=2$ and $N_{11}N_{61}=500$, which with $N_{11}\le11$ and $N_{61}\le61$ forces $N_{11}=10$, $N_{61}=50$.

__A bridge: roots modulo a prime.__ A monic polynomial $f$ of degree $n\ge1$ with integer coefficients has at most $n$ roots modulo a prime $p$. This is Lagrange's theorem, developed in Chapter N2.6; here is the proof, by induction on $n$. For $n=1$, $x+c\equiv0$ has one root. Suppose $f$ has degree $n$; if it has no root there is nothing to prove, so let $a$ be a root. Dividing by the monic $x-a$ gives $f(x)=(x-a)g(x)+f(a)$ with $g$ monic of degree $n-1$ and integer coefficients, so $f(x)\equiv(x-a)g(x)\pmod p$. If $b\not\equiv a$ is another root, then $p\mid(b-a)g(b)$ with $p\nmid b-a$, so $p\mid g(b)$ (Euclid's lemma; this is where $p$ must be prime). So every root other than $a$ is a root of $g$, and there are at most $1+(n-1)=n$. For a composite modulus the bound fails: $x^2\equiv1\pmod8$ has the four roots $1,3,5,7$.

__The degree.__ By the bridge, $N_{61}=50$ needs $n\ge50$. Degree $50$ is enough. Since $x^2+1$ has no roots modulo $3$ or $11$, the monic polynomials $x(x-1)(x^2+1)^{24}$, $\prod_{j=1}^{10}(x-j)\cdot(x^2+1)^{20}$ and $\prod_{j=1}^{50}(x-j)$ have degree $50$ and exactly $2$, $10$ and $50$ roots modulo $3$, $11$ and $61$. Choosing each coefficient of $P$ by the CRT to match all three gives one monic integer polynomial of degree $50$. So $n=50$.`
    }
  },
  review: { title: "Review Problems", items: ["r-units100", "r-lin7", "r-lehigh21", "r-ahsme99", "r-utah17j", "r-aime93", "r-mbmt18", "r-smt23", "r-mmaths18", "r-utah17s", "r-pumac22", "r-sq105", "r-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac16", "ch-hmmt15", "ch-hmmt20n", "ch-hmmt21", "ch-pumac13", "ch-hmmt20f"] }
};
