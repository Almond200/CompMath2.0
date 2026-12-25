// New curriculum, Combinatorics & Probability II, Chapter C2.2: Principle of Inclusion and Exclusion (combinatorics-2/C2.2).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.2.md (batch plan:
// curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/c2_02.py; the figure by figures/c2_02.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.2"] = {
  title: "Principle of Inclusion and Exclusion",
  opening: {
    body: String.raw`Chapter C2.1 counted by splitting a set into pieces that do not overlap. Often the natural pieces do overlap. Try one.

{{item:open-23}}

Adding $50$ and $33$ is the natural first move, and it is wrong, because the multiples of $6$ were counted in both. The repair was to subtract them once. With three conditions the overlaps overlap, and with ten conditions no one could repair them by hand. This chapter finds the general rule: add the single conditions, subtract the pairs, add back the triples, and so on. It also explains why that rule is right, so that it can be trusted for any number of sets.

Section C2.2.1 proves the two-set rule in a way that will generalize. Section C2.2.2 handles three sets and the questions "exactly one" and "exactly two". Section C2.2.3 proves the general principle and uses it to count what satisfies none of the conditions. Section C2.2.4 applies it to divisibility, Section C2.2.5 to Euler's function $\varphi$, and Section C2.2.6 to permutations in which nothing stays in its place.

### What you need

- Complementary counting and the two-set count of an overlap (C1.3.4); sets, unions and intersections (A2.1).
- Binomial coefficients, and the binomial theorem $(x+y)^k=\sum\binom kjx^{k-j}y^j$ (C1.2, C1.4).
- Divisibility, primes, the least common multiple and the floor function (N1.1, N1.2, N1.3, N1.6).
- Organized casework (C2.1).`
  },
  sections: {
    "C2.2.1": {
      body: String.raw`:::recall | Two sets (C1.3.4)
For finite sets $A$ and $B$, $|A\cup B|=|A|+|B|-|A\cap B|$.
:::

The rule is familiar. What matters here is a way of proving it that will survive when there are more sets. Look at a single element $x$ of $A\cup B$ and ask how many times the right-hand side counts it.

- If $x$ is in $A$ only, it is counted once in $|A|$, not in $|B|$, not in $|A\cap B|$: $1$ in all.
- If $x$ is in $B$ only, likewise $1$.
- If $x$ is in both, it is counted in $|A|$ and in $|B|$ and subtracted once in $|A\cap B|$: $1+1-1=1$.

Every element of the union contributes exactly $1$, so the right-hand side is the number of elements. This is __counting by contributions__: to prove that a signed sum of counts equals a count, check what each single element contributes.

{{item:c-both}}

The complement form is often what a problem wants. Inside a universe of $N$ objects, the number in neither set is
$$N-|A|-|B|+|A\cap B|.$$

When the sets are "multiples of $a$" and "multiples of $b$", their intersection is the set of common multiples, which are the multiples of $\operatorname{lcm}(a,b)$, not of $ab$.

{{item:c-two}}

The wording of a problem decides which combination of the three numbers it wants. "Or but not both" is the union with the intersection removed a second time.

{{item:ex-amc05}}

Sometimes the overlap is the hard part to see, and the sets are not described as sets at all. The signal is the phrase "one or the other (possibly both)".

{{item:ex-ahsme98}}

### Practice

{{item:p-amc07}}

{{item:p-lehigh09}}

{{item:p-amc05}}

{{item:p-aime01}}`
    },
    "C2.2.2": {
      body: String.raw`With three sets, the two-set rule applied twice gets complicated quickly. Find the pattern on numbers first.

{{item:c-three}}

The answer is $30+20+12-10-6-4+2$: add the three single counts, subtract the three pairs, add back the triple. Contributions explain the signs. An element lies in exactly $k$ of the three sets, for $k=1$, $2$ or $3$ ({{ref:fig:venn}}). It is counted $k$ times among $|A|,|B|,|C|$, then $\binom k2$ times among the three pairwise intersections, and $\binom k3$ times in the triple intersection. The signed total is
$$k-\binom k2+\binom k3=\begin{cases}1-0+0=1,&k=1,\\2-1+0=1,&k=2,\\3-3+1=1,&k=3.\end{cases}$$

{{fig:venn}}

:::theorem thm-three | Inclusion–exclusion for three sets | ; three-set inclusion–exclusion
For finite sets $A$, $B$ and $C$,
$$\begin{aligned}|A\cup B\cup C|={}&|A|+|B|+|C|\\&-|A\cap B|-|B\cap C|-|C\cap A|\\&+|A\cap B\cap C|.\end{aligned}$$
:::

__Proof.__ The computation above: each element of the union, whatever the number $k\in\{1,2,3\}$ of sets containing it, contributes exactly $1$ to the right-hand side, and an element outside all three contributes $0$. $\square$

### Exactly one, exactly two

Write $S_1=|A|+|B|+|C|$, $S_2=|A\cap B|+|B\cap C|+|C\cap A|$ and $S_3=|A\cap B\cap C|$, and let $E_k$ be the number of elements in exactly $k$ of the sets. Contributions give the counts in the other direction: an element in exactly $k$ sets adds $k$ to $S_1$, $\binom k2$ to $S_2$ and $\binom k3$ to $S_3$, so
$$\begin{aligned}S_1&=E_1+2E_2+3E_3,\\S_2&=E_2+3E_3,\\S_3&=E_3.\end{aligned}$$

:::theorem thm-exactly | Exactly $k$ of three sets | the exactly-$k$ formulas
With the notation above, $E_3=S_3$, $E_2=S_2-3S_3$ and $E_1=S_1-2S_2+3S_3$.
:::

__Proof.__ Solve the three equations from the bottom: $E_3=S_3$; then $E_2=S_2-3E_3=S_2-3S_3$; then $E_1=S_1-2E_2-3E_3=S_1-2S_2+6S_3-3S_3$. $\square$

In practice the equations $S_1=E_1+2E_2+3E_3$ and $S_2=E_2+3E_3$ are more useful than the solved forms. A survey problem gives some $S$'s and some $E$'s, and these two lines connect them. Signal: data about "exactly" or "at least two" instead of about intersections.

{{item:ex-amc17}}

The same bookkeeping works for any number of sets, since it only counts how often each person is counted.

{{item:ex-aime24}}

When the sets are defined by divisibility, every intersection is a floor of a quotient by an lcm.

{{item:ex-amc8}}

### Practice

{{item:p-hmmt06}}

{{item:p-amc01}}

{{item:p-lamps}}

{{item:p-amc02}}

{{item:p-hmmt02}}`
    },
    "C2.2.3": {
      body: String.raw`For $n$ sets $A_1,\dots,A_n$, let $S_j$ be the sum of the sizes of all intersections of $j$ of the sets; there are $\binom nj$ such intersections. The guess from two and three sets is that $|A_1\cup\dots\cup A_n|=S_1-S_2+S_3-\cdots$. An element in exactly $k$ of the sets contributes $\binom kj$ to $S_j$, so the guess holds exactly when an alternating sum of binomial coefficients is $1$.

{{item:c-sum}}

:::theorem thm-pie | The principle of inclusion and exclusion | the principle of inclusion and exclusion
For finite sets $A_1,\dots,A_n$,
$$\begin{aligned}&|A_1\cup A_2\cup\cdots\cup A_n|\\&\qquad=S_1-S_2+S_3-\cdots+(-1)^{n+1}S_n.\end{aligned}$$
:::

__Proof.__ An element outside every $A_i$ contributes nothing. An element in exactly $k\ge1$ of the sets is in $\binom kj$ of the $j$-fold intersections, so it contributes
$$\begin{aligned}\sum_{j=1}^{k}(-1)^{j+1}\binom kj&=1-\sum_{j=0}^{k}(-1)^j\binom kj\\&=1-(1-1)^k=1,\end{aligned}$$
by the binomial theorem with $x=1$, $y=-1$; here $k\ge1$ is used, since $(1-1)^0=1$. So every element of the union contributes exactly $1$. $\square$

Subtracting from the whole universe gives the form used most.

:::corollary cor-none | Counting what satisfies none of the conditions | the complement form of inclusion–exclusion
If $A_1,\dots,A_n$ are subsets of a set of $N$ elements, the number of elements in none of them is
$$N-S_1+S_2-S_3+\cdots+(-1)^nS_n.$$
:::

This is the version to reach for when a problem asks for objects that avoid every one of several bad properties. Name a set $A_i$ for each bad property; then the intersections are objects forced to have several bad properties at once, which are usually easy to count. When the properties are symmetric, all $\binom nj$ intersections in $S_j$ have the same size, and $S_j=\binom nj$ times that size.

Start with two bad properties, where the corollary is the complement form of Section C2.2.1.

{{item:ex-amc10}}

With $k$ boxes the bad properties are "box $i$ is empty", one for each box.

:::corollary cor-onto | Onto functions
The number of functions from an $n$-element set onto a $k$-element set (every element of the second set is used) is
$$\sum_{j=0}^{k}(-1)^j\binom kj(k-j)^n.$$
:::

__Proof.__ There are $k^n$ functions. Let $A_i$ be the functions that miss the value $i$. A function in $j$ chosen $A_i$ maps into the other $k-j$ values: $(k-j)^n$ functions, so $S_j=\binom kj(k-j)^n$. By {{ref:cor-none}}, the functions missing no value number $\sum(-1)^j\binom kj(k-j)^n$. $\square$

{{item:ex-umd14}}

Inclusion–exclusion also repairs a careless count of pairs. If a count of "an object with a good feature of one kind and a good feature of another" is made by choosing the two features, objects with several features are counted several times, and the overcount must be subtracted.

{{item:ex-amc8g}}

### Practice

{{item:p-amc25}}

{{item:p-amc12}}

{{item:p-amc21}}`
    },
    "C2.2.4": {
      body: String.raw`Divisibility gives the cleanest inclusion–exclusion problems, because every intersection has a formula. Among $1,2,\dots,N$, the multiples of $d$ are $d,2d,\dots,\lfloor N/d\rfloor d$, so there are $\lfloor N/d\rfloor$ of them. A number is divisible by both $a$ and $b$ exactly when it is divisible by $\operatorname{lcm}(a,b)$, so every intersection is again a set of multiples.

{{item:c-floor}}

The numbers with no prime factor from a list $p_1,\dots,p_r$ are counted by {{ref:cor-none}}: the intersections are multiples of products of distinct primes, which are their least common multiples.

{{item:ex-hmmt98}}

When the upper limit is a multiple of all the moduli, the pattern repeats exactly, and a single block tells everything. That is how to find a member far along a list without counting up to it.

{{item:ex-1000th}}

A problem can hide the complement inside a definition.

{{item:ex-amc05p}}

### Practice

{{item:p-smt18}}

{{item:p-sqcube}}

{{item:p-hmmt01}}`
    },
    "C2.2.5": {
      body: String.raw`:::definition def-phi | Euler's function | ; Euler's function
For a positive integer $n$, $\varphi(n)$ is the number of integers $k$ with $1\le k\le n$ and $\gcd(k,n)=1$.
:::

{{item:c-phi12}}

For larger $n$ listing is hopeless, but Section C2.2.4 already counts these numbers. Let $p_1,\dots,p_r$ be the distinct primes dividing $n$. An integer is coprime to $n$ exactly when none of the $p_i$ divides it. Among $1,\dots,n$, each $p_i$ divides $n$, so every count is exact, with no floor: there are $n/p_i$ multiples of $p_i$, $n/(p_ip_j)$ multiples of $p_ip_j$, and so on.

:::theorem thm-phi | The product formula for $\varphi$ | the product formula for $\varphi$
If $p_1,\dots,p_r$ are the distinct primes dividing $n$, then
$$\varphi(n)=n\left(1-\frac1{p_1}\right)\left(1-\frac1{p_2}\right)\cdots\left(1-\frac1{p_r}\right).$$
:::

__Proof.__ By {{ref:cor-none}},
$$\begin{aligned}\varphi(n)={}&n-\sum_i\frac n{p_i}+\sum_{i<j}\frac n{p_ip_j}\\&-\cdots+(-1)^r\frac n{p_1\cdots p_r}.\end{aligned}$$
Expanding the product $n\prod(1-1/p_i)$ gives one term for each choice of a subset of the primes, namely $n$ times $(-1)^{\text{size}}$ divided by the product of the chosen primes. These are exactly the terms above. $\square$

The formula depends only on which primes divide $n$, not on their exponents beyond the factor $n$ in front. For example $\varphi(2^5)=32\cdot\frac12=16$: half of the numbers up to $32$ are odd. Multiplying each factor $1-\frac1p$ into the power of $p$ in $n$ gives the same formula in whole numbers: if $n=p_1^{a_1}\cdots p_r^{a_r}$, then $\varphi(n)=p_1^{a_1-1}(p_1-1)\cdots p_r^{a_r-1}(p_r-1)$. For example $\varphi(72)=\varphi(2^3\cdot3^2)=2^2\cdot1\cdot3\cdot2=24$.

{{item:c-phi360}}

{{item:c-phiodd}}

### Pairs that add to $n$

The pairing in {{ref:c-phiodd}} also gives a sum. If $k$ is coprime to $n$, so is $n-k$, and the coprime numbers in $1,\dots,n$ split into pairs $\{k,n-k\}$ with sum $n$ (for $n\ge3$ no number is its own partner).

:::theorem thm-phisum | Sum of the coprime numbers | ; the sum of coprime residues
For $n\ge2$, the integers $k$ with $1\le k\le n$ and $\gcd(k,n)=1$ have sum $\dfrac{n\,\varphi(n)}2$.
:::

__Proof.__ For $n=2$ the only such $k$ is $1=\frac{2\cdot1}2$. For $n\ge3$, $\gcd(k,n)=\gcd(n-k,n)$, so $k\mapsto n-k$ pairs the coprime numbers; $k=n-k$ would give $k=\frac n2$, which shares the factor $\frac n2>1$ with $n$. So there are $\frac{\varphi(n)}2$ pairs, each with sum $n$. $\square$

The totient turns up wherever a fraction must be in lowest terms: "$\frac kn$ in lowest terms" means $\gcd(k,n)=1$.

{{item:ex-aime92}}

{{item:ex-aime14}}

Why $\varphi(mn)=\varphi(m)\varphi(n)$ for coprime $m$ and $n$, and the theorem $a^{\varphi(n)}\equiv1\pmod n$, are number theory, in Chapter N2.4; this section needs only the count.

### Practice

{{item:p-mbmt25}}

{{item:p-phi1001}}

{{item:p-bmt19}}`
    },
    "C2.2.6": {
      body: String.raw`Four letters are put into four addressed envelopes at random. In how many ways does no letter reach its own envelope? A permutation $\sigma$ of $1,\dots,n$ with $\sigma(i)\ne i$ for every $i$ is a __derangement__, and $D_n$ denotes their number.

{{item:c-d4}}

The bad properties are "$\sigma(i)=i$", one for each $i$, and they are symmetric. A permutation with $j$ chosen points fixed is a permutation of the other $n-j$ points: $(n-j)!$ of them. So $S_j=\binom nj(n-j)!=\frac{n!}{j!}$.

:::theorem thm-der | Derangements | the derangement formula
The number of permutations of $1,\dots,n$ with no fixed point is
$$\begin{aligned}D_n&=n!\left(1-\frac1{1!}+\frac1{2!}-\cdots+\frac{(-1)^n}{n!}\right)\\&=\sum_{j=0}^{n}(-1)^j\frac{n!}{j!}.\end{aligned}$$
:::

__Proof.__ By {{ref:cor-none}} with $N=n!$ and $S_j=\frac{n!}{j!}$. $\square$

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|---|---|
| $D_n$ | $0$ | $1$ | $2$ | $9$ | $44$ | $265$ | $1{,}854$ |
| $n!$ | $1$ | $2$ | $6$ | $24$ | $120$ | $720$ | $5{,}040$ |

The proportion $D_n/n!$ settles quickly near $0.368$: from $n=4$ on, a little over a third of all permutations are derangements. Chapter C2.5 (Section C2.5.6) finds the recurrences $D_n=(n-1)(D_{n-1}+D_{n-2})$ and $D_n=nD_{n-1}+(-1)^n$, which compute the table faster.

Exactly $k$ fixed points is a choice followed by a derangement: choose the $k$ fixed points, $\binom nk$ ways, and derange the rest, $D_{n-k}$ ways.

{{item:ex-umd10}}

A derangement can be hidden in a board: a placement of non-attacking rooks is a permutation, and a forbidden square is a forbidden value.

{{item:ex-chmmc14}}

### Other forbidden positions

The same method works whenever the bad properties are of the form "this particular thing happens", and a set of them can be forced at once in a countable way. The bad properties need not be fixed points.

{{item:ex-succ}}

### Practice

{{item:p-hmmt00}}

{{item:p-amc18}}

{{item:p-cmimc22}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Overlapping counts are corrected by inclusion–exclusion: add the single sets, subtract the pairwise intersections, add the triple ones, and so on. Each version was proved the same way, by checking that every element contributes exactly $1$, which for $n$ sets is the identity $\sum_{j\ge1}(-1)^{j+1}\binom kj=1$. The counts $S_j$ also give the numbers of elements in exactly $k$ sets. The complement form counts objects with none of several bad properties, and gave the number of onto functions, the integers coprime to $m$, the product formula for $\varphi(n)$, the sum $\frac{n\varphi(n)}2$, and the derangement numbers $D_n$.

### Signals to look for

- "At least one", "or", "possibly both": a union. "None", "neither", "no ... at all": the complement form.
- Several bad properties that are easy to force at once, especially symmetric ones: name a set for each and use $S_j=\binom nj\cdot(\text{one intersection})$.
- Data about "exactly two" or "at least two" in a survey: $S_1=E_1+2E_2+3E_3$ and $S_2=E_2+3E_3$.
- Divisibility conditions: $\lfloor N/d\rfloor$ multiples, intersections at the lcm, and periodic blocks when $N$ is a multiple of every modulus.
- A fraction in lowest terms, or numbers coprime to $n$: $\varphi(n)=n\prod(1-1/p)$, paired as $k$ and $n-k$.
- Nothing in its own place, a rook on a board with forbidden squares, "exactly $k$ correct": derangements, $\binom nkD_{n-k}$.
- Every box used, every value taken: onto functions.

### Where this goes next

Chapter C2.3 counts one set through another by a one-to-one correspondence, and two ways at once by double counting, the idea behind every contribution argument here. Section C2.5.6 gives derangements their recurrences. In probability (C2.9) the same principle computes the chance that at least one of several events happens. Chapter N2.4 takes $\varphi$ further, to multiplicativity and Euler's theorem.

### Reference cards

- [[inclusion-exclusion]] The alternating sum over intersections of sets.
- [[complementary-counting]] Counting the objects that break a condition and subtracting.
- [[floor-multiples]] Counting the multiples of $d$ up to $n$ with $\lfloor n/d\rfloor$.
- [[eulers-totient]] The number of residues coprime to $n$, from its prime factors.
- [[coprime-residue-sum]] The sum of the residues coprime to $n$, by pairing $k$ with $n-k$.
- [[surjections]] Onto functions, counted by inclusion-exclusion.
- [[derangements]] Permutations with no fixed point.`
  },
  items: {
    "open-23": {
      kind: "checkpoint",
      q: String.raw`How many of the integers $1,2,\dots,100$ are divisible by $2$ or by $3$?`,
      answer: "67",
      solution: String.raw`There are $50$ multiples of $2$ and $33$ multiples of $3$. Their sum $83$ counts the multiples of $6$ twice, and there are $16$ of those, so the answer is $83-16=67$.`
    },
    "c-both": {
      kind: "checkpoint",
      q: String.raw`Why does $|A|+|B|$ exceed $|A\cup B|$ by exactly $|A\cap B|$?`,
      choices: [String.raw`The elements of $A\cap B$ are not counted at all in $|A|+|B|$.`, String.raw`Each element of $A\cap B$ is counted twice in $|A|+|B|$, and every other element of $A\cup B$ once.`, String.raw`$|A|+|B|$ also counts elements outside $A$ and $B$.`, String.raw`It is true only when $A$ and $B$ have the same size.`],
      answer: "B",
      solution: String.raw`Count contributions. An element of exactly one of the sets is counted once by $|A|+|B|$, and an element of both is counted twice. So $|A|+|B|$ is the size of the union plus one extra count for each element of $A\cap B$. Nothing outside the sets is counted, and the sizes of $A$ and $B$ play no role.`
    },
    "c-two": {
      kind: "checkpoint",
      q: String.raw`How many of the integers $1,2,\dots,1{,}000$ are multiples of $4$ or of $6$?`,
      answer: "333",
      solution: String.raw`There are $250$ multiples of $4$ and $166$ of $6$. A common multiple of $4$ and $6$ is a multiple of $\operatorname{lcm}(4,6)=12$, not of $24$: there are $83$ of them. So $250+166-83=333$. Subtracting the multiples of $24$ ($41$) would wrongly give $375$.`
    },
    "ex-amc05": {
      kind: "example", slug: "2005-amc-10b-13",
      title: "Or, but not both",
      solution: String.raw`Let $A$ and $B$ be the multiples of $3$ and of $4$ among $1,\dots,2005$. The common multiples are the multiples of $12$, which is $A\cap B$ itself. So the question asks for $A\cup B$ with $A\cap B$ removed, and each element of $A\cap B$ must leave the sum $|A|+|B|$ twice:
$$|A|+|B|-2|A\cap B|=668+501-2\cdot167=835.$$
The answer is (C). The tempting answer $|A\cup B|=1002$ is (D): it is the count for "multiples of $3$ or $4$" without the last condition.`
    },
    "ex-ahsme98": {
      kind: "example", slug: "1998-ahsme-24",
      title: "Two overlapping ways to be memorable",
      solution: String.raw`Let $A$ be the numbers with $d_1d_2d_3=d_4d_5d_6$ and $B$ those with $d_1d_2d_3=d_5d_6d_7$. "Either ... or ... (possibly both)" is the union.

In $A$, the last four digits are free and the prefix is then forced: $|A|=10^4$. Likewise $|B|=10^4$. In $A\cap B$, $d_4d_5d_6=d_5d_6d_7$, so $d_4=d_5=d_6=d_7$, and the prefix is that digit three times: $10$ numbers. So the count is $10^4+10^4-10=19990$, (C).

Counting $A$ and $B$ separately is easy; the only thought is what the overlap looks like. Here it forced all the digits to be equal, which is typical: the intersection of two "copy" conditions is a much more rigid object.`
    },
    "p-amc07": {
      kind: "practice", slug: "2007-amc-10a-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each tourist chooses a guide: $2^6=64$ ways. The bad assignments are "the first guide gets nobody" ($1$ way) and "the second gets nobody" ($1$ way); they cannot both happen. So $64-2=62$, (D).`
    },
    "p-lehigh09": {
      kind: "practice", slug: "2009-lehigh-math-contest-9",
      answer: "56", prompt: "Enter the integer answer.",
      solution: String.raw`Among $1,\dots,99$ there are $33$ multiples of $3$, $14$ of $7$ and $4$ of $21$. The numbers divisible by neither number $99-33-14+4=56$.`
    },
    "p-amc05": {
      kind: "practice", slug: "2005-amc-10a-22",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$S$ is the multiples of $4$ up to $8{,}020$, and $T$ the multiples of $6$ up to $12{,}030$. A common element is a multiple of $\operatorname{lcm}(4,6)=12$ that is at most $8{,}020$: there are $\lfloor 8{,}020/12\rfloor=668$, (D).`
    },
    "p-aime01": {
      kind: "practice", slug: "2001-aime-ii-2",
      hints: [String.raw`Every student studies at least one language. What does that make $|S\cup F|$?`],
      answer: "298", prompt: "Enter the integer answer.",
      solution: String.raw`Every student studies a language, so $|S\cup F|=2001$ and the number studying both is $|S|+|F|-2001$. The bounds are on whole numbers of students: $0.80\cdot2001=1600.8$ and $0.85\cdot2001=1700.85$, so $1601\le|S|\le1700$; and $0.30\cdot2001=600.3$, $0.40\cdot2001=800.4$, so $601\le|F|\le800$. Both can be chosen independently, so the overlap ranges from $m=1601+601-2001=201$ to $M=1700+800-2001=499$, each realized. So $M-m=298$.`
    },
    "c-three": {
      kind: "checkpoint",
      q: String.raw`How many of the integers $1,2,\dots,60$ are divisible by at least one of $2$, $3$ and $5$?`,
      answer: "44",
      solution: String.raw`Count the complement: the numbers up to $60$ divisible by none of $2$, $3$, $5$ are $1,7,11,13,17,19,23,29$ and the same numbers plus $30$, which is $16$ numbers. So $60-16=44$. The chapter's formula will give it as $30+20+12-10-6-4+2$.`
    },
    "ex-amc17": {
      kind: "example", slug: "2017-amc-10b-13",
      title: "A survey with exactly counts",
      solution: String.raw`The data are about how many classes each student takes, not about pairwise intersections, so work with $E_1,E_2,E_3$. Every student takes at least one class, so $E_1+E_2+E_3=20$, and "at least two" gives $E_2+E_3=9$, so $E_1=11$. The class sizes add to $S_1=10+13+9=32$, and $S_1=E_1+2E_2+3E_3$, so $2E_2+3E_3=21$. With $E_2+E_3=9$ this gives $E_3=3$, (C).

Trying the three-set formula first would stall: it needs the three pairwise intersections, which the problem does not give.`
    },
    "ex-aime24": {
      kind: "example", slug: "2024-aime-ii-1",
      title: "Four sets, counted by contributions",
      solution: String.raw`Everyone owns candy hearts, so a resident owns $1$, $2$, $3$ or $4$ things; let $E_k$ be the number owning exactly $k$. Then $E_1+E_2+E_3+E_4=900$, with $E_2=437$ and $E_3=234$, so $E_1=229-E_4$.

Count the things owned in two ways. By item, there are $195+367+562+900=2{,}024$. By resident, each owner of $k$ things contributes $k$:
$$\begin{aligned}&E_1+2E_2+3E_3+4E_4\\&\qquad=(229-E_4)+874+702+4E_4\\&\qquad=1{,}805+3E_4.\end{aligned}$$
So $3E_4=219$ and $E_4=73$.

No intersection of the four sets was needed, only the total number of times residents were counted, which is the first equation of Section C2.2.2 with four sets.`
    },
    "ex-amc8": {
      kind: "example", slug: "2017-amc-8-24",
      title: "Three periodic events",
      solution: String.raw`Number the days of 2017 from $1$ to $365$, with December 31, 2016 as day $0$. A grandchild calls on day $d$ when $3\mid d$, $4\mid d$ or $5\mid d$. The three moduli are pairwise coprime, so the pairwise intersections are multiples of $12$, $15$ and $20$, and the triple one multiples of $60$:
$$\begin{aligned}&(121+91+73)-(30+24+18)+6\\&\qquad=285-72+6=219\end{aligned}$$
days have a call, and $365-219=146$ do not, (D).`
    },
    "p-hmmt06": {
      kind: "practice", slug: "2006-hmmt-february-combinatorics-1",
      answer: "11", prompt: "Enter the integer answer.",
      solution: String.raw`Let $x$ play all three; then lacrosse has $2x$ players. Every senior plays something, so by {{ref:thm-three}},
$$\begin{aligned}85&=74+26+2x-17-18-13+x\\&=52+3x,\end{aligned}$$
and $x=11$.`
    },
    "p-amc01": {
      kind: "practice", slug: "2001-amc-10-25",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Multiples of $3$ or $4$ up to $2001$: $667+500-166=1001$. Of these, the multiples of $5$ are the multiples of $15$ or $20$: $133+100-33=200$ (the common multiples are multiples of $60$). So $1001-200=801$, (B).`
    },
    "p-lamps": {
      kind: "practice",
      problem: String.raw`A hundred lamps, numbered $1$ to $100$, are all off. One person presses the switch of every lamp whose number is a multiple of $2$, a second every multiple of $3$, a third every multiple of $5$. Each press changes a lamp from off to on or from on to off. How many lamps are on at the end?`,
      answer: "51",
      solution: String.raw`A lamp is on when it was pressed an odd number of times, that is, when its number is in exactly $1$ or exactly $3$ of the sets of multiples. With $S_1=50+33+20=103$, $S_2=16+10+6=32$ and $S_3=3$, {{ref:thm-exactly}} give
$$\begin{aligned}E_1+E_3&=(S_1-2S_2+3S_3)+S_3\\&=103-64+12=51.\end{aligned}$$`
    },
    "p-amc02": {
      kind: "practice", slug: "2002-amc-12b-21",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The numbers $11$, $13$ and $14$ are pairwise coprime, and $11\cdot13\cdot14=2002>2001$, so no $n$ in range is divisible by all three, and the three cases cannot overlap. Divisible by $13$ and $14$: multiples of $182$, $10$ of them, each giving $11$. By $14$ and $11$: multiples of $154$, $12$ of them, each giving $13$. By $11$ and $13$: multiples of $143$, $13$ of them, each giving $14$. The sum is $110+156+182=448$, (A).`
    },
    "p-hmmt02": {
      kind: "practice", slug: "2002-hmmt-february-advanced-topics-2",
      answer: "230", prompt: "Enter the integer answer.",
      solution: String.raw`Every sandwich holds two ingredients, so every meal contains at least two of them. Let $X$, $Y$, $Z$ be the customers whose meals contain ham and cheese, ham and tomato, tomato and cheese. Every customer is in at least one of these sets, and any two of them, or all three, intersect in the customers whose meals contain all three ingredients. So the number of customers is $80+90+100-20-20-20+20=230$.`
    },
    "c-sum": {
      kind: "checkpoint",
      q: String.raw`Compute $\binom51-\binom52+\binom53-\binom54+\binom55$.`,
      answer: "1",
      solution: String.raw`$5-10+10-5+1=1$. An element in exactly $5$ of the sets would be counted exactly once by the alternating sum $S_1-S_2+S_3-S_4+S_5$.`
    },
    "ex-amc10": {
      kind: "example", slug: "2010-amc-10b-22",
      title: "Two bags that must not be empty",
      solution: String.raw`Each piece goes into one of $3$ bags: $3^7=2187$ ways. The bad properties are "the red bag is empty" and "the blue bag is empty". With the red bag empty, the pieces go into two bags: $2^7=128$ ways; likewise for blue; with both empty, all go to white: $1$ way. So $2187-128-128+1=1932$, (C).

Direct casework on the number of pieces in the red bag would need a sum over $1$ to $6$ pieces with the blue bag's restriction inside each case. The complement counts the restriction once, in three easy pieces.`
    },
    "ex-umd14": {
      kind: "example", slug: "2014-umd-hsmc-part-i-17",
      title: "Every envelope used",
      solution: String.raw`A distribution is a function from the $5$ cards to the $3$ envelopes, and "every envelope non-empty" means onto. By {{ref:cor-onto}},
$$3^5-3\cdot2^5+3\cdot1^5-0=243-96+3=150,$$
(E). As a check by cases: the envelope sizes are $3,1,1$ ($3\cdot\binom53\cdot2=60$ ways) or $2,2,1$ ($3\cdot\binom51\binom42=90$ ways), $150$ in all.`
    },
    "ex-amc8g": {
      kind: "example", slug: "2022-amc-8-23",
      title: "Correcting a count of pairs",
      solution: String.raw`A line of triangles and a line of circles share no square, and a diagonal meets every row, every column and the other diagonal. So both lines are rows or both are columns, and these two cases cannot happen together (a column of one symbol would meet a row of the other). Count the row case and double.

A first count chooses the row of triangles ($3$ ways), the row of circles ($2$ ways) and fills the third row freely ($2^3$ ways): $48$. A configuration is counted once for each such pair of rows it has. If the third row is also all triangles or all circles, the configuration has two pairs and was counted twice; there are $3\cdot2\cdot2=12$ such counts of $6$ configurations. So the row case has $48-6=42$ configurations, and the answer is $84$, (D).`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-10b-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The sectors are different, so the six positions are fixed. Without the restriction there are $\frac{6!}{2!\,2!\,2!}=90$ colorings. Let a color be bad if its two sectors are neighbors. One bad color: put its pair on one of the $6$ neighboring pairs of sectors, and color the other four sectors, a row of four, with the two remaining pairs: $\frac{4!}{2!\,2!}=6$ ways, so $36$. Two bad colors: place one pair ($6$ ways); the other must be a neighboring pair inside the row of four left, with the last color on the other two sectors: $3$ ways, so $18$. All three bad: the circle is cut into three neighboring pairs in $2$ ways, colored in $3!$ ways: $12$. The answer is $90-3\cdot36+3\cdot18-12=24$, (D).`
    },
    "p-amc12": {
      kind: "practice", slug: "2012-amc-10b-24",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`For each song, the set of girls who like it is one of the $7$ subsets of the three girls other than all three. The condition says that each of the three two-girl sets occurs for at least one song. Let the bad property be "the pair $P$ occurs for no song". With $j$ chosen pairs missing, each song has $7-j$ options. So
$$\begin{aligned}&7^4-3\cdot6^4+3\cdot5^4-4^4\\&\qquad=2401-3888+1875-256=132,\end{aligned}$$
(B).`
    },
    "p-amc21": {
      kind: "practice", slug: "2021-spring-amc-10b-22",
      hints: [String.raw`Given where Ang's blocks went, when is box $i$ monochrome? And how likely is that for $j$ given boxes at once?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By symmetry fix Ang's placement. Box $i$ is monochrome when Ben and Jasmin both put Ang's color there. For $j$ given boxes, each of Ben and Jasmin must place $j$ given blocks in given boxes, which happens with probability $\frac{(5-j)!}{5!}$ each. By inclusion–exclusion the probability that some box is monochrome is
$$\begin{aligned}&\sum_{j=1}^{5}(-1)^{j+1}\binom5j\left(\frac{(5-j)!}{120}\right)^2\\&\quad=\frac5{25}-\frac{10}{400}+\frac{10}{3{,}600}-\frac5{14{,}400}+\frac1{14{,}400}\\&\quad=\frac{2{,}556}{14{,}400}=\frac{71}{400}.\end{aligned}$$
So $m+n=471$, (D).`
    },
    "c-floor": {
      kind: "checkpoint",
      q: String.raw`How many of the integers $1,2,\dots,1{,}000$ are divisible by both $7$ and $11$?`,
      answer: "12",
      solution: String.raw`Divisible by both means divisible by $\operatorname{lcm}(7,11)=77$, and $\lfloor1{,}000/77\rfloor=12$ (since $77\cdot12=924$ and $77\cdot13=1{,}001$).`
    },
    "ex-hmmt98": {
      kind: "example", slug: "1998-hmmt-february-advanced-topics-5",
      title: "Coprime to a product of three primes",
      solution: String.raw`First factor: $1547=7\cdot13\cdot17$. A number is coprime to $1547$ when none of $7$, $13$, $17$ divides it. Among $1,\dots,1997$ the single counts are $285$, $153$ and $117$; the pairs are multiples of $91$, $119$ and $221$, giving $21$, $16$ and $9$; the triple, multiples of $1547$, gives $1$. By {{ref:cor-none}},
$$\begin{aligned}&1997-(285+153+117)+(21+16+9)-1\\&\qquad=1997-555+46-1=1487.\end{aligned}$$
The floors are where the work is. Each must be checked, because $1997$ is not a multiple of the moduli and no shortcut applies.`
    },
    "ex-1000th": {
      kind: "example",
      title: "Far along a periodic list",
      problem: String.raw`The positive integers that are relatively prime to $30$ are listed in increasing order: $1,7,11,13,17,\dots$ Find the $1{,}000$th number in the list.`,
      solution: String.raw`The pattern repeats with period $30$: $n$ is coprime to $30$ exactly when $n+30$ is, since they have the same remainders mod $2$, $3$ and $5$. So count one block. Among $1,\dots,30$, the numbers divisible by none of $2$, $3$, $5$ number
$$30-(15+10+6)+(5+3+2)-1=8,$$
namely $1,7,11,13,17,19,23,29$. Each block of $30$ consecutive numbers starting after a multiple of $30$ holds $8$ of them, and $1{,}000=125\cdot8$. So the $1{,}000$th is the last one in the $125$th block, the largest number up to $3{,}750$ coprime to $30$: $3{,}750-1=3{,}749$.

A check: $3{,}749=29+30\cdot124$ is the last member $29$ shifted by $124$ blocks.`
    },
    "ex-amc05p": {
      kind: "example", slug: "2005-amc-12a-18",
      title: "The complement inside a definition",
      solution: String.raw`A number below $1000$ that is not divisible by $2$, $3$ or $5$ is $1$, a prime other than $2,3,5$, or prime-looking. So count those numbers and remove the others.

Among $1,\dots,999$: $499$, $333$ and $199$ multiples of $2$, $3$, $5$; $166$, $99$ and $66$ multiples of $6$, $10$, $15$; $33$ multiples of $30$. The numbers divisible by none number
$$999-1031+331-33=266.$$
Of these, $1$ is the number $1$, and $168-3=165$ are primes other than $2,3,5$. So there are $266-1-165=100$ prime-looking numbers, (A).`
    },
    "p-smt18": {
      kind: "practice", slug: "2018-smt-general-11",
      answer: "2063", prompt: "Enter the integer answer.",
      solution: String.raw`Up to $n$ there are $\lfloor\sqrt n\rfloor$ squares, so $n-\lfloor\sqrt n\rfloor$ non-squares. We need this to be $2018$ with $n$ itself not a square. Near $2018+45$: $\lfloor\sqrt{2063}\rfloor=45$ (since $45^2=2025$ and $46^2=2116$), and $2063-45=2018$, and $2063$ is not a square. The answer is $2063$.`
    },
    "p-sqcube": {
      kind: "practice",
      problem: String.raw`How many of the integers $1,2,\dots,1{,}000$ are neither perfect squares nor perfect cubes?`,
      answer: "962",
      solution: String.raw`There are $31$ squares ($31^2=961$, $32^2=1{,}024$) and $10$ cubes. A number that is both a square and a cube is a sixth power: $1$, $64$, $729$, so $3$ of them. The answer is $1{,}000-31-10+3=962$.`
    },
    "p-hmmt01": {
      kind: "practice", slug: "2001-hmmt-february-algebra-8",
      answer: "1232", prompt: "Enter the integer answer.",
      solution: String.raw`$2001=3\cdot23\cdot29$. Among $1,\dots,2000$ there are $666$, $86$ and $68$ multiples of $3$, $23$, $29$; $28$, $22$ and $2$ multiples of $69$, $87$ and $667$; and none of $2001$. So $2000-820+52-0=1232$.`
    },
    "c-phi12": {
      kind: "checkpoint",
      q: String.raw`Find $\varphi(12)$.`,
      answer: "4",
      solution: String.raw`The numbers from $1$ to $12$ coprime to $12$ are $1,5,7,11$, so $\varphi(12)=4$. Equivalently, $12$ minus the $6$ even numbers minus the $4$ multiples of $3$ plus the $2$ multiples of $6$.`
    },
    "c-phi360": {
      kind: "checkpoint",
      q: String.raw`Find $\varphi(360)$.`,
      answer: "96",
      solution: String.raw`$360=2^3\cdot3^2\cdot5$, so $\varphi(360)=360\cdot\frac12\cdot\frac23\cdot\frac45=96$.`
    },
    "c-phiodd": {
      kind: "checkpoint",
      q: String.raw`For every integer $n\ge3$, the number $\varphi(n)$ is`,
      choices: [String.raw`odd`, String.raw`prime`, String.raw`even`, String.raw`a divisor of $n$`],
      answer: "C",
      solution: String.raw`If $k$ is coprime to $n$, so is $n-k$, and $k\ne n-k$ (otherwise $n=2k$ and $\gcd(k,n)=k$, which is $1$ only when $n=2$). So the coprime numbers come in pairs and $\varphi(n)$ is even. It is not always prime ($\varphi(13)=12$) and not always a divisor of $n$ ($\varphi(10)=4$).`
    },
    "ex-aime92": {
      kind: "example", slug: "1992-aime-1",
      title: "Fractions in lowest terms",
      solution: String.raw`A rational number with denominator $30$ in lowest terms is $\frac k{30}$ with $\gcd(k,30)=1$, and it is less than $10$ when $k<300$. So we need the sum of the $k<300$ coprime to $30$, divided by $30$.

The coprime $k$ in $1,\dots,300$ pair as $k$ and $300-k$ (both coprime to $30$, never equal), and $300$ itself is not one of them. There are $10\varphi(30)=80$ of them, so $40$ pairs with sum $300$: the total is $12{,}000$. Dividing by $30$ gives $400$. This is the pairing behind {{ref:thm-phisum}}, run over ten periods at once.`
    },
    "ex-aime14": {
      kind: "example", slug: "2014-aime-i-3",
      title: "A sum fixed, a gcd recast",
      solution: String.raw`Write $r=\frac a{1000-a}$ with $1\le a\le999$. It is in lowest terms when $\gcd(a,1000-a)=1$, which is the same as $\gcd(a,1000)=1$, since a common divisor of $a$ and $1000-a$ divides their sum, and conversely. And $r<1$ when $a<1000-a$, that is $a<500$.

So we count the $a<500$ coprime to $1000$. The map $a\mapsto1000-a$ pairs the coprime numbers below $500$ with those above, so the answer is half of $\varphi(1000)=1000\cdot\frac12\cdot\frac45=400$: $200$.`
    },
    "p-mbmt25": {
      kind: "practice", slug: "2025-mbmt-upper-number-theory-8",
      answer: "5040", prompt: "Enter the integer answer.",
      solution: String.raw`$210=2\cdot3\cdot5\cdot7$, so $\varphi(210)=210\cdot\frac12\cdot\frac23\cdot\frac45\cdot\frac67=48$, and by {{ref:thm-phisum}} the sum is $\frac{210\cdot48}2=5{,}040$.`
    },
    "p-phi1001": {
      kind: "practice",
      problem: String.raw`How many of the integers $1,2,\dots,1{,}001$ have no common factor greater than $1$ with $1{,}001$?`,
      answer: "720",
      solution: String.raw`$1{,}001=7\cdot11\cdot13$, so the count is $\varphi(1{,}001)=6\cdot10\cdot12=720$.`
    },
    "p-bmt19": {
      kind: "practice", slug: "2019-bmt-discrete-math-8",
      hints: [String.raw`If a prime $p$ divides $n$, what factor does it contribute to $\varphi(n)$? Which primes are possible?`],
      answer: "218", prompt: "Enter the integer answer.",
      solution: String.raw`Write $n=\prod p^{a}$; then $\varphi(n)=\prod p^{a-1}(p-1)$, so each prime $p\mid n$ has $p-1\mid20$: $p\in\{2,3,5,11\}$. Also $p^2\mid n$ forces $p\mid20$, so only $2$ and $5$ may repeat.

The odd part of $\varphi(n)=20=4\cdot5$ is $5$. A factor $5$ comes from $25\mid n$ (then $\varphi(25)=20$) or from $11\mid n$ (then $\varphi(11)=10$). With $25$: the rest has $\varphi=1$, so $n=25$ or $50$. With $11$: the rest has $\varphi$ equal to $2$, so it is $3$, $4$ or $6$, giving $33$, $44$, $66$. With neither, $n$ is built from $2^a$, $3$ and $5$, and $\varphi(n)$ is a product of the powers of $2$ $\varphi(2^a)=2^{a-1}$, $\varphi(3)=2$ and $\varphi(5)=4$, never divisible by $5$. The sum is $25+50+33+44+66=218$.`
    },
    "c-d4": {
      kind: "checkpoint",
      q: String.raw`How many permutations of $1,2,3,4$ leave no number in its own position?`,
      answer: "9",
      solution: String.raw`List by $\sigma(1)$. If $\sigma(1)=2$: then $\sigma(2)=1$ forces $\sigma(3)=4,\sigma(4)=3$ ($1$ way), and $\sigma(2)=3$ or $4$ leaves one way each to finish ($2$ ways), so $3$. By symmetry $\sigma(1)=3$ and $\sigma(1)=4$ also give $3$ each: $9$ in all, namely $2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321$.`
    },
    "ex-umd10": {
      kind: "example", slug: "2010-umd-hsmc-part-i-21",
      title: "Exactly half correct",
      solution: String.raw`Choose the four people who get their own letter: $\binom84=70$ ways. The other four must all get someone else's card, and their four cards are exactly the cards of their names: a derangement of four, $D_4=9$. The answer is $70\cdot9=630$, (D).`
    },
    "ex-chmmc14": {
      kind: "example", slug: "2014-chmmc-individual-12",
      title: "A derangement on a board",
      solution: String.raw`Five pieces with no two in a row or column take one square in each row and each column: in row $i$, column $\sigma(i)$, for a permutation $\sigma$. The missing diagonal consists of the squares $(i,i)$, so the condition is $\sigma(i)\ne i$ for all $i$ ({{ref:fig:board-diagonal}} shows one placement). The answer is $D_5=44$.

{{fig:board-diagonal}}

Nothing in the statement mentions letters or envelopes. The signal was "one per row and column": that is a permutation, and forbidden squares are forbidden values.`
    },
    "ex-succ": {
      kind: "example",
      title: "Forbidden neighbors instead of fixed points",
      problem: String.raw`In how many permutations of $1,2,3,4,5$ is no number immediately followed by the next larger number? (So $1$ is not directly followed by $2$, $2$ not by $3$, and so on.)`,
      solution: String.raw`Name the four bad properties: "$i$ is immediately followed by $i+1$", for $i=1,2,3,4$. If $j$ of them are forced, the forced pairs glue the numbers into blocks. For example, forcing $1\to2$ and $2\to3$ glues $123$, and forcing $1\to2$ and $4\to5$ gives blocks $12$ and $45$. In every case the $5$ numbers become $5-j$ blocks, arranged freely: $(5-j)!$ permutations. So $S_j=\binom4j(5-j)!$ and
$$\begin{aligned}&5!-4\cdot4!+6\cdot3!-4\cdot2!+1\cdot1!\\&\qquad=120-96+36-8+1=53.\end{aligned}$$
The intersections were easy because forcing several bad properties at once never conflicted: the glued blocks always fit together. That is what to check before using inclusion–exclusion.`
    },
    "p-hmmt00": {
      kind: "practice", slug: "2000-hmmt-february-advanced-topics-6",
      answer: "11/30", prompt: "Enter the answer as a fraction or a decimal.",
      solution: String.raw`Choose the person who gets the right hat ($6$ ways) and derange the other five ($D_5=44$). The probability is $\frac{6\cdot44}{720}=\frac{264}{720}=\frac{11}{30}$.`
    },
    "p-amc18": {
      kind: "practice", slug: "2018-amc-10b-18",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Look at the front row. If it holds both children of one family, they must sit at its two ends, and the middle child belongs to a second family. The back row then holds the third family's two children, who must also take the ends, so the second family's other child sits in the middle, directly behind the sibling: impossible.

So the front row holds one child of each family: $2^3$ choices of children and $3!$ orders, $48$ rows. The back row holds the three siblings, one per family, and siblings are automatically not side by side. Each column must not hold its front child's sibling, so the back row is a derangement of the families relative to the columns: $D_3=2$. The answer is $48\cdot2=96$, (D).`
    },
    "p-cmimc22": {
      kind: "practice", slug: "2022-cmimc-combinatorics-and-computer-science-division-1-3",
      hints: [String.raw`If a dish moves one place, where must the dish from that place go?`],
      answer: "49", prompt: "Enter the integer answer.",
      solution: String.raw`Number the seats $1$ to $8$ around the table, and let dish $i$ go to seat $\sigma(i)\in\{i-1,i,i+1\}$, read around the circle ({{ref:fig:p-cmimc22}}). Suppose dish $i$ moves right, $\sigma(i)=i+1$. Dish $i+1$ cannot stay, since its seat is taken; so either it moves left, and the two dishes exchange, or it moves right too. Hence a right move that is not an exchange forces a right move at the next seat, and then at the next, all the way round: the whole table turns one place. The same holds for left moves. So apart from the $2$ turns of the whole table, every dish stays or exchanges with a neighbor, and such an arrangement is a choice of neighboring pairs of seats, no two sharing a seat.

Count $j$ pairwise disjoint neighboring pairs on the circle of $8$ seats by whether the pair $\{8,1\}$ is used. If it is not, we need $j$ disjoint pairs in the row $1,\dots,8$: the $j$ pairs and the $8-2j$ other seats form $8-j$ blocks in a row, of which $j$ are pairs, so $\binom{8-j}j$ ways. If it is, we need $j-1$ disjoint pairs in the row $2,\dots,7$ of six seats: $\binom{7-j}{j-1}$ ways. For $j=0,1,2,3,4$ this gives $1$, $8$, $20$, $16$, $2$, which is $47$. The answer is $47+2=49$.

{{fig:p-cmimc22}}`
    },
    "r-amc06": {
      kind: "practice", slug: "2006-amc-10a-21",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Count the complement: four-digit numbers with no digit $2$ or $3$ have $7$ choices for the first digit and $8$ for each other, $7\cdot8^3=3584$. So $9000-3584=5416$, (E).`
    },
    "r-smt18": {
      kind: "practice", slug: "2018-smt-general-2",
      answer: "470", prompt: "Enter the integer answer.",
      solution: String.raw`Sort the ducks into the four types by feathers and head. Blue feathers: $1000-538=462$, of which $250$ have blue heads, so $212$ have red heads. Red heads: $1000-318=682$. So red heads with red feathers number $682-212=470$.`
    },
    "r-amc04": {
      kind: "practice", slug: "2004-amc-12b-4",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Among $10,\dots,99$, the tens digit is $7$ for $10$ numbers and the units digit for $9$, and $77$ is in both: $10+9-1=18$ numbers. The probability is $\frac{18}{90}=\frac15$, (B).`
    },
    "r-dig": {
      kind: "practice",
      problem: String.raw`How many strings of four digits (from $0000$ to $9999$) contain each of the digits $1$, $2$ and $3$ at least once?`,
      answer: "204",
      solution: String.raw`Let $A_d$ be the strings without the digit $d$, for $d=1,2,3$. Missing $j$ given digits leaves $(10-j)^4$ strings, so the answer is $10^4-3\cdot9^4+3\cdot8^4-7^4=10000-19683+12288-2401=204$. A check: the strings are a permutation of $1,2,3,x$ with $x\notin\{1,2,3\}$ ($7\cdot24=168$) or of $1,2,3,d$ with $d\in\{1,2,3\}$ ($3\cdot12=36$); $168+36=204$.`
    },
    "r-smt11": {
      kind: "practice", slug: "2011-smt-general-19",
      answer: "3/8", prompt: "Enter the answer as a fraction or a decimal.",
      solution: String.raw`Choose the one student with their own tag ($5$ ways) and derange the other four ($D_4=9$): $45$ of the $120$ permutations, probability $\frac{45}{120}=\frac38$.`
    },
    "r-aime02": {
      kind: "practice", slug: "2002-aime-i-1",
      answer: "59", prompt: "Enter the integer answer.",
      solution: String.raw`The letters are a palindrome with probability $\frac1{26}$ (the third letter must match the first) and the digits with probability $\frac1{10}$, independently. So the probability of at least one is $\frac1{26}+\frac1{10}-\frac1{260}=\frac{35}{260}=\frac7{52}$, and $m+n=59$.`
    },
    "r-surj": {
      kind: "practice",
      problem: String.raw`In how many ways can six different books be given to four students so that each student receives at least one book?`,
      answer: "1560",
      solution: String.raw`These are the onto functions from the $6$ books to the $4$ students: $4^6-4\cdot3^6+6\cdot2^6-4\cdot1^6=4{,}096-2{,}916+384-4=1{,}560$.`
    },
    "r-cop": {
      kind: "practice",
      problem: String.raw`How many of the integers $1,2,\dots,2026$ are divisible by none of $2$, $3$ and $5$?`,
      answer: "540",
      solution: String.raw`The single counts are $1{,}013$, $675$, $405$; the pairs (multiples of $6$, $10$, $15$) $337$, $202$, $135$; the triple (multiples of $30$) $67$. So $2026-2{,}093+674-67=540$. As a check by blocks: $2026=67\cdot30+16$, the $67$ full blocks hold $8$ each, and $1,\dots,16$ holds $1,7,11,13$: $536+4=540$.`
    },
    "rp-bonf": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that for finite sets $A$, $B$, $C$,
$$\begin{aligned}|A\cup B\cup C|\ge{}&|A|+|B|+|C|\\&-|A\cap B|-|B\cap C|-|C\cap A|.\end{aligned}$$
When does equality hold?`,
      solution: String.raw`Count contributions to the right-hand side. An element outside all three sets contributes $0$. An element in exactly $k$ of the sets contributes $k-\binom k2$, which is $1$ for $k=1$, $1$ for $k=2$ and $0$ for $k=3$. So the right-hand side counts each element of $A\cup B\cup C$ at most once, and is at most $|A\cup B\cup C|$. Equality holds exactly when no element has $k=3$, that is when $A\cap B\cap C=\varnothing$. $\square$ (Stopping inclusion–exclusion after a subtraction always gives a lower bound of this kind.)`
    },
    "r-hats": {
      kind: "practice",
      problem: String.raw`Seven people check their hats, and the hats are handed back in a random order. In how many of the $5{,}040$ possible orders do at least two people get their own hats back?`,
      answer: "1331",
      solution: String.raw`Count the complement. No one gets their own hat: $D_7=1{,}854$. Exactly one: $7D_6=7\cdot265=1{,}855$. So $5{,}040-1{,}854-1{,}855=1{,}331$.`
    },
    "r-amc14": {
      kind: "practice", slug: "2014-amc-12a-13",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`There are $5^5=3125$ assignments. The bad property for a room is "at least $3$ friends in it", and two rooms cannot both have $3$ of the $5$. So subtract $5$ times the assignments with at least $3$ in a given room: exactly $3$, $\binom53\cdot4^2=160$; exactly $4$, $\binom54\cdot4=20$; all $5$, $1$. That is $5\cdot181=905$, and $3125-905=2220$, (B).`
    },
    "r-hmmt11": {
      kind: "practice", slug: "2011-hmmt-november-theme-4",
      answer: "450", prompt: "Enter the integer answer.",
      solution: String.raw`The deals of six cards to three players, each with at least one card, are onto functions: $3^6-3\cdot2^6+3=540$. The condition on DBR fails exactly when DBR has one card and it is odd ($3$, $5$ or $7$). Then the other five cards go to RB and DB, each with at least one: $2^5-2=30$ ways. So $540-3\cdot30=450$.`
    },
    "ch-cmimc18": {
      kind: "practice", slug: "2018-cmimc-number-theory-6",
      hints: [String.raw`What is $\frac n{\varphi(n)}$ in terms of the primes dividing $n$, and when is it an integer?`],
      answer: "492", prompt: "Enter the integer answer.",
      solution: String.raw`By {{ref:thm-phi}}, $\frac n{\varphi(n)}=\prod_{p\mid n}\frac p{p-1}$. Each odd prime $p\mid n$ puts the even number $p-1$ in the denominator, while the numerator has at most one factor $2$. So $n$ has at most one odd prime, and if it has one, $2\mid n$ too. If $n=2^a$ ($a\ge1$) the ratio is $2$. If $n=2^ap^b$ the ratio is $\frac{2p}{p-1}$, an integer only when $p-1\mid2$, that is $p=3$, ratio $3$. And $n=p^b$ alone gives $\frac p{p-1}$, not an integer.

So $1<n<100$ is $2^a$ or $2^a3^b$ with $a,b\ge1$. The powers of $2$ sum to $2+4+\cdots+64=126$; the numbers $6,12,24,48,96$, $18,36,72$ and $54$ sum to $366$. The total is $492$.`
    },
    "ch-aime05": {
      kind: "practice", slug: "2005-aime-ii-4",
      hints: [String.raw`Which numbers divide both $10^{10}$ and $15^7$?`],
      answer: "435", prompt: "Enter the integer answer.",
      solution: String.raw`Let $A$, $B$, $C$ be the divisor sets of $10^{10}=2^{10}5^{10}$, $15^7=3^75^7$ and $18^{11}=2^{11}3^{22}$. A number divides both $a$ and $b$ exactly when it divides $\gcd(a,b)$, so each intersection is a divisor set. Sizes: $|A|=11^2=121$, $|B|=8^2=64$, $|C|=12\cdot23=276$. Pairs: $\gcd(10^{10},15^7)=5^7$, $8$ divisors; $\gcd(10^{10},18^{11})=2^{10}$, $11$; $\gcd(15^7,18^{11})=3^7$, $8$. The triple gcd is $1$, with $1$ divisor. So
$$121+64+276-8-11-8+1=435.$$`
    },
    "ch-hmmt14": {
      kind: "practice", slug: "2014-hmmt-february-combinatorics-4",
      hints: [String.raw`Once $A$ and $B$ are chosen, how do they split the eight elements, and how many from each part can $C$ take?`],
      answer: "45360", prompt: "Enter the integer answer.",
      solution: String.raw`Choose $A$: $\binom84=70$. Choose $B$ with two elements in $A$ and two outside: $\binom42^2=36$. Now the eight elements fall into four regions of two each: $A\cap B$, $A$ only, $B$ only, neither. Let $C$ take $x$, $y$, $z$, $w$ elements from them. The conditions say $x+y=2$, $x+z=2$ and $x+y+z+w=4$, so $y=z=2-x$ and $w=x$. For $x=0,1,2$ the number of choices is $\binom20^2\binom22^2=1$, $\binom21^4=16$ and $1$, so $18$. The answer is $70\cdot36\cdot18=45{,}360$.`
    },
    "ch-aime12": {
      kind: "practice", slug: "2012-aime-i-3",
      hints: [String.raw`Once the person who gets the right type is fixed, where can the two remaining beef meals go?`, String.raw`How many chicken meals go to beef people, and what does that number force?`],
      answer: "216", prompt: "Enter the integer answer.",
      solution: String.raw`Choose the person who gets their own type: $9$ ways; by symmetry say a beef person. Now $2$ beef, $3$ chicken and $3$ fish people receive $2$ beef, $3$ chicken and $3$ fish meals, nobody getting their own type.

Let $k$ chicken meals go to beef people; the other $2-k$ beef people get fish. The remaining $3-k$ chicken meals go to fish people, so the other $k$ fish people get beef meals. That leaves $2-k$ beef meals and $3-(2-k)=1+k$ fish meals for the three chicken people, which uses exactly the three of them. So everything is determined by $k$, and the number of ways is the choice of which people get which type:
$$\binom2k\binom3{k+1}\binom3k.$$
For $k=0,1,2$: $1\cdot3\cdot1=3$, $2\cdot3\cdot3=18$, $1\cdot1\cdot3=3$, so $24$. The answer is $9\cdot24=216$.`
    },
    "ch-aime10": {
      kind: "practice", slug: "2010-aime-i-7",
      hints: [String.raw`Each pairwise intersection is a single element. Are those three elements different?`],
      answer: "760", prompt: "Enter the integer answer.",
      solution: String.raw`$A\cap B=\{x\}$, $B\cap C=\{y\}$, $C\cap A=\{z\}$, and these three elements are different: if $x=y$, it would lie in all three sets. Choose them in order: $7\cdot6\cdot5=210$ ways. Every other element lies in at most one of the sets (two would create a second element of a pairwise intersection): $4$ choices each, $4^4=256$. So $N=210\cdot256=53{,}760$, and the remainder is $760$.`
    },
    "ch-menage": {
      kind: "practice",
      problem: String.raw`Six people sit around a table in seats numbered $1$ to $6$ clockwise. They all stand up and sit down again so that nobody is in their own seat and nobody is in the seat just clockwise of their own (seat $1$ is clockwise of seat $6$). In how many ways can they sit?`,
      hints: [String.raw`On a $6\times6$ board of people against seats, which of the twelve forbidden squares can be occupied at the same time?`, String.raw`In the order $(1,1),(1,2),(2,2),(2,3),\dots,(6,6),(6,1)$, which pairs of forbidden squares conflict?`],
      answer: "80",
      solution: String.raw`A seating is a permutation $\sigma$ (person $i$ takes seat $\sigma(i)$) avoiding the twelve squares $(i,i)$ and $(i,i+1)$ of the board, with $6+1$ read as $1$. For inclusion–exclusion we need, for each $j$, the number of ways to choose $j$ forbidden squares that can be occupied together, that is, no two in one row or column. Then the other $6-j$ people sit freely: $(6-j)!$ ways.

List the forbidden squares around a ring, $(1,1),(1,2),(2,2),(2,3),\dots,(6,6),(6,1)$. Two of them share a row or a column exactly when they are neighbors in the ring ({{ref:fig:menage-board}}): $(i,i)$ and $(i,i+1)$ share row $i$, and $(i,i+1)$ and $(i+1,i+1)$ share column $i+1$. So we choose $j$ pairwise non-neighboring places on a ring of $12$.

{{fig:menage-board}}

In a row of $m$ places, $k$ pairwise non-neighboring places can be chosen in $\binom{m-k+1}k$ ways: remove one unchosen place after each chosen place but the last, and any $k$ of the remaining $m-k+1$ places can be chosen freely. If the place $(1,1)$ is not used, we choose $j$ places in a row of $11$, $\binom{12-j}j$ ways. If it is used, its two neighbors are not, which leaves $j-1$ places in a row of $9$, $\binom{11-j}{j-1}$ ways. For $j=0,\dots,6$ the counts are $1,12,54,112,105,36,2$. So
$$\begin{aligned}&720-12\cdot120+54\cdot24-112\cdot6\\&\quad+105\cdot2-36\cdot1+2\cdot1\\&\qquad=720-1{,}440+1{,}296-672\\&\qquad\quad+210-36+2=80.\end{aligned}$$`
    }
  },
  review: { title: "Review Problems", items: ["r-amc04", "r-cop", "r-smt11", "r-dig", "r-smt18", "rp-bonf", "r-amc14", "r-aime02", "r-surj", "r-hats", "r-amc06", "r-hmmt11"] },
  challenge: { title: "Challenge Problems", items: ["ch-cmimc18", "ch-aime05", "ch-hmmt14", "ch-aime12", "ch-aime10", "ch-menage"] },
  marks: { hard: ["p-cmimc22", "ch-menage"] }
};
