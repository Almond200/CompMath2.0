// Combinatorics & Probability III: the volume review set, "Combinatorics & Probability III Review"
// (curriculum/batches/B27-combinatorics-iii.md; AUTHORING-STANDARD §15.1). Its Review Problems are not a
// twelfth chapter: each needs ideas from at least two chapters ("uses", never shown on the page), they come
// in mixed order, and only the hardest carry hints. Twenty-three are archive problems that no chapter places
// and two are the book's own (curriculum/packets/C3-review.md lists them). tools/curriculum/check-matter.cjs
// checks the set, and tools/curriculum/verify/c3_review.py every answer.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["combinatorics-3"] = {
  title: "Combinatorics & Probability III Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and some compare a second route. Only the hardest problems have hints.`,
  order: [
    "rv-hmmt04", "rv-cmimc18a", "rv-cmimc16", "rv-smt20", "rv-ballot", "rv-hmmt08", "rv-pumac17",
    "rv-smt25", "rv-hmmt19", "rv-aime97", "rv-necklace", "rv-pumac21", "rv-hmmt16", "rv-hmmt05",
    "rv-cmimc17", "rv-cmimc18b", "rv-hmmtn22", "rv-lehigh12", "rv-pumac20", "rv-hmmt03", "rv-aime10",
    "rv-aime11", "rv-aime18", "rv-bmt18", "rv-hmmt20"
  ],
  items: {
    "rv-hmmt04": {
      kind: "review", slug: "2004-hmmt-february-combinatorics-10", uses: ["C3.5", "C3.10"],
      answer: "1/3+1/(3*2^2003)", prompt: "Enter the probability.",
      solution: String.raw`The arrangement has three possible states, but the question only asks whether the queen is in the center, and the two edge positions behave the same way. So merge them ({{go:C3.5:lump|merging states}}): from the center the queen always moves to an edge, and from an edge it returns to the center exactly when the dealer picks its edge, with probability $\frac12$. Both edge states send the same total weight to each class, so the merger is allowed.

Let $p_n$ be the probability that the queen is in the center after $n$ moves. Then
$$p_{n+1}=\tfrac12(1-p_n),\qquad p_0=1.$$
The constant solution is $p=\frac13$, and the difference from it is multiplied by $-\frac12$ at each move: $p_{n+1}-\frac13=-\frac12\left(p_n-\frac13\right)$. So $p_n=\frac13+\frac23\left(-\frac12\right)^n$, and
$$p_{2004}=\frac13+\frac2{3\cdot2^{2004}}=\frac13+\frac1{3\cdot2^{2003}}.$$
The steady value $\frac13$ is what a long run of moves forgets toward, and the correction term is the lost mode, which halves and changes sign each move.`
    },

    "rv-cmimc18a": {
      kind: "review", slug: "2018-cmimc-combinatorics-5", uses: ["C3.9", "C3.10"],
      answer: "55/7", prompt: "Enter the expected number of cards.",
      solution: String.raw`The pile depends on the shuffle in a complicated way, but each card's presence in it depends only on the relative order of a few cards. So write the size as a sum of indicators ({{go:C3.10:indicators|linearity}}) and find each probability from a relative order.

The deck has $4$ aces, $2$ jokers and $48$ other cards. The final pile always holds the first ace, and never a joker. Another card $X$ is in it exactly when $X$ comes before the first ace and no joker comes between $X$ and the first ace. Only the relative order of $X$, the $4$ aces and the $2$ jokers matters, and all $\frac{7!}{4!\,2!}=105$ orders of their kinds are equally likely. The condition says that $X$ is immediately followed, among these seven, by an ace, and that no ace precedes $X$. Glue $X$ to the ace after it: the block, $2$ jokers and $3$ aces have $\frac{6!}{2!\,3!}=60$ orders, and the block is first among itself and the three aces in a quarter of them, $15$. So the probability is $\frac{15}{105}=\frac17$, and the expected size is
$$1+48\cdot\frac17=\frac{55}7.$$`
    },

    "rv-cmimc16": {
      kind: "review", slug: "2016-cmimc-combinatorics-6", uses: ["C3.9", "C3.2"],
      answer: "184", prompt: "Enter $m+n$.",
      solution: String.raw`The winner is decided by who finishes first, that is, by the last slips of Ling and Ru against Shen's fourth. Last slips are awkward, so read the drawing order backwards: it is again a uniformly random order of the $13$ slips, the last slip of Ling becomes her first, and Shen's fourth slip of five becomes his second.

So Shen wins exactly when, in the reversed order, a Ling slip and a Ru slip both appear before Shen's second slip. He loses when there is no Ling slip before it or no Ru slip before it, and these two events overlap, so use {{go:C3.2:marked|inclusion and exclusion}}. No Ling slip comes before Shen's second exactly when the first two of the $9$ slips of Shen and Ling are Shen's, with probability $\frac59\cdot\frac48=\frac5{18}$; the same holds for Ru. Neither comes before it exactly when the first two of all $13$ slips are Shen's: $\frac5{13}\cdot\frac4{12}=\frac5{39}$. So
$$P(\text{Shen loses})=\frac5{18}+\frac5{18}-\frac5{39}=\frac{50}{117},$$
and Shen wins with probability $\frac{67}{117}$. The answer is $67+117=184$.

Each of these probabilities uses only the relative order of a few slips, which is uniform whatever the other slips do.`
    },

    "rv-smt20": {
      kind: "review", slug: "2020-smt-discrete-8", uses: ["C3.5", "C3.1"],
      answer: "4356", prompt: "Enter the number of paths.",
      solution: String.raw`The rule looks only at $x+y$ modulo $3$, and each step adds $1$ (right or up) or $2$ (diagonal). So the residue of $x+y$ is a complete record ({{go:C3.1:record|counting through a record}}), and the moves from each residue are forced ({{go:C3.1:forced|completion by propagation}}). From residue $1$, a diagonal step would reach $0$, so the step must be right or up, to residue $2$. From residue $2$, a right or up step would reach $0$, so the step must be diagonal, to residue $1$.

The start has residue $0$, and $(20,20)$ has $x+y=40\equiv1$.

- __First step right or up.__ Then $x+y=1$, and from there the path is a string of pairs (right or up, then diagonal), each adding $3$. To reach $40$ takes $13$ pairs, so there are $14$ right-or-up steps and $13$ diagonal steps. The $x$-coordinate is the number of right steps plus $13$, so $7$ of the $14$ are right: $\binom{14}7=3432$ paths.
- __First step diagonal.__ Then $x+y=2$, the next step is forced to be diagonal ($x+y=4$), and $12$ pairs follow. Now there are $12$ right-or-up steps and $14$ diagonal ones, so $6$ right steps: $\binom{12}6=924$ paths.

The total is $3432+924=4356$.

{{fig:review-smt20}}`
    },

    "rv-ballot": {
      kind: "review", uses: ["C3.3", "C3.9"],
      problem: String.raw`Candidate $A$ receives $6$ votes and candidate $B$ receives $4$. The ten ballots are counted one at a time in a uniformly random order. Given that $A$ is never behind during the count, what is the probability that $A$ is strictly ahead after every ballot?`,
      answer: "7/15", prompt: "Enter the probability.",
      solution: String.raw`The given information is a condition on the whole order, and all orders are equally likely, so the conditional probability is a ratio of counts ({{go:C3.9:hist|divide at the end}}): the orders with $A$ always strictly ahead, over the orders with $A$ never behind. Both are {{go:C3.3:ballot|ballot counts}} with $a=6$ and $b=4$:
$$\begin{aligned}\frac{a-b}{a+b}\binom{a+b}a&=\frac2{10}\cdot210=42,\\\frac{a-b+1}{a+1}\binom{a+b}a&=\frac37\cdot210=90.\end{aligned}$$
The probability is $\frac{42}{90}=\frac7{15}$.

Without the condition the answer would be $\frac{42}{210}=\frac15$. The report that $A$ never trailed already removes most of the orders in which $A$ is ever level.`
    },

    "rv-hmmt08": {
      kind: "review", slug: "2008-hmmt-february-combinatorics-8", uses: ["C3.1", "C3.3"],
      answer: "2025", prompt: "Enter the number of sequences.",
      solution: String.raw`The condition is about containment of sets, and containment is checked one element at a time. So split the sequence by elements. For $e=1,2$, let $D_e$ be the set of indices $n$ with $e\in A_n$. The condition "$A_m\supseteq A_n$ when $m\mid n$" says, for each $e$ separately: if $n\in D_e$ and $m\mid n$, then $m\in D_e$. The sequence and the pair $(D_1,D_2)$ determine each other, so this is a bijection between the sequences and the pairs of divisor-closed subsets of $\{1,\dots,8\}$ ({{go:C3.3.1|constructing a bijection}}). The answer is $N^2$, where $N$ counts those subsets.

Count them by what each choice forces. The empty set is one. A nonempty set contains $1$. The primes $5$ and $7$ are then free: a factor $4$. Among $2,3,4,6,8$, the conditions are $4\Rightarrow2$, $8\Rightarrow4$, $6\Rightarrow2$ and $6\Rightarrow3$.

- Without $2$: none of $4,6,8$, and $3$ is free: $2$ sets.
- With $2$: the chain $4,8$ gives $3$ choices (neither, $4$, or both), and then $6$ is allowed only with $3$: with $3$ there are $3\cdot2=6$ sets, without it $3$.

So there are $2+9=11$ choices, $4\cdot11=44$ nonempty sets, and $N=45$. The answer is $45^2=2025$.`
    },

    "rv-pumac17": {
      kind: "review", slug: "2017-pumac-division-a-combinatorics-7", uses: ["C3.3", "C3.1"],
      answer: "840", prompt: "Enter the remainder.",
      solution: String.raw`The condition is local, one rook at a time, but it has a global consequence that has to be proved before counting: every row and every column holds exactly two rooks.

A rook in a row with $r$ rooks and a column with $c$ rooks attacks $(r-1)+(c-1)$ others, so $r+c=4$. Let $a_r$ be the number of rows with $r$ rooks and $b_c$ the number of columns with $c$ rooks. The $ra_r$ rooks in rows with $r$ rooks are exactly the rooks in columns with $4-r$ rooks, so $ra_r=(4-r)b_{4-r}$ for $r=1,2,3$. The number of rows and columns that hold a rook is then
$$\begin{aligned}\sum_r\left(a_r+b_{4-r}\right)&=\sum_r ra_r\cdot\frac4{r(4-r)}\\&\ge\sum_r ra_r=16,\end{aligned}$$
since $r(4-r)\le4$, with equality only at $r=2$ (the same comparison as in {{go:C3.3:balance|balancing}}). There are only $16$ rows and columns, so equality holds: every line holds exactly two rooks, and conversely every such placement works.

Now make a graph whose vertices are the $8$ rows and $8$ columns, with an edge for each rook. Every vertex has degree $2$, so the graph is a union of disjoint cycles, each alternating between rows and columns and using $k\ge2$ of each. On given sets of $k$ rows and $k$ columns there are $\frac{k!\,(k-1)!}2$ such cycles. Splitting the rows and the columns into matched blocks of sizes $k_1,k_2,\dots$ and multiplying, a cycle type contributes
$$8!^2\prod_i\frac1{2k_i}\Bigm/\prod_jm_j!,$$
where $m_j$ is the number of blocks of size $j$ (equal blocks are unordered). The types are:

| Sizes $k_i$ | Placements |
|---|---|
| $8$ | $101{,}606{,}400$ |
| $6,2$ | $33{,}868{,}800$ |
| $5,3$ | $27{,}095{,}040$ |
| $4,4$ | $12{,}700{,}800$ |
| $4,2,2$ | $6{,}350{,}400$ |
| $3,3,2$ | $5{,}644{,}800$ |
| $2,2,2,2$ | $264{,}600$ |

The total is $187{,}530{,}840$, and the remainder is $840$. The same number comes from filling the board row by row and recording how many columns still need two rooks and how many need one ({{go:C3.1:profile|the capacity profile}}).

{{fig:review-pumac17}}`
    },

    "rv-smt25": {
      kind: "review", slug: "2025-smt-discrete-8", uses: ["C3.10", "C3.2"],
      answer: "157/40", prompt: "Enter the expected value.",
      solution: String.raw`Counting increasing indices position by position is messy, because whether $a_k$ raises the least common multiple depends on everything before it. Count by value instead ({{go:C3.10:indicators|linearity for any indicators}}). The least common multiple of $\{1,\dots,8\}$ is $2^3\cdot3\cdot5\cdot7$, and it rises at $a_k=x$ exactly when some prime power $q\in\{2,4,8,3,5,7\}$ divides $x$ and no earlier term is a multiple of $q$, that is, when $x$ comes first among the multiples of $q$. Call such an $x$ new; the first term is always new unless it is $1$, but index $1$ is not counted.

Find $P(x\text{ is new})$ from the relative order of a few numbers, using {{go:C3.2:marked|inclusion and exclusion}} when $x$ has two prime powers to beat:

- $x=1$: never. $x=5,7,8$: always ($8$ is the only multiple of $8$).
- $x=2$: first among $2,4,6,8$: $\frac14$. $x=3$: first among $3,6$: $\frac12$.
- $x=4$: first among $4,8$ (which already covers being first among $2,4,6,8$ when it happens): $\frac12$.
- $x=6$: first among $2,4,6,8$, or first among $3,6$: $\frac14+\frac12-\frac15=\frac{11}{20}$, since being first in both means being first among $2,3,4,6,8$.

The sum is $\frac14+\frac12+\frac12+3+\frac{11}{20}=\frac{24}5$. It counts the new values at every index, including index $1$, where the term is new with probability $\frac78$. So
$$E[T]=\frac{24}5-\frac78=\frac{157}{40}.$$`
    },

    "rv-hmmt19": {
      kind: "review", slug: "2019-hmmt-february-combinatorics-6", uses: ["C3.4", "C3.3"],
      answer: "1225/16384", prompt: "Enter the probability.",
      solution: String.raw`Place the square with center $(0,0)$ and sides on the lines $x=\pm1$ and $y=\pm1$. A reflection in a vertical side changes only $x$, and one in a horizontal side only $y$, so the two coordinates are separate walks, and $P_8=P$ exactly when both return to $0$.

Follow $x$ through $j$ reflections in vertical sides, in the lines $x=\varepsilon_1,\dots,x=\varepsilon_j$ with each $\varepsilon_i=\pm1$. Reflecting in $x=\varepsilon$ sends $x$ to $2\varepsilon-x$, so after $j$ reflections
$$x=2\left(\varepsilon_j-\varepsilon_{j-1}+\varepsilon_{j-2}-\cdots\pm\varepsilon_1\right).$$
Changing the sign of every other $\varepsilon_i$ is a bijection of the sign sequences, so $x$ returns to $0$ for as many sequences as there are $\pm1$ sequences of length $j$ with sum $0$: $\binom j{j/2}$ for even $j$, none for odd $j$. Two reflections in parallel lines make a translation, the same bookkeeping as the images of {{go:C3.4:images|walks between two walls}}.

So the number of returning sequences of $8$ reflections is
$$\begin{aligned}&\sum_{j\text{ even}}\binom8j\binom j{j/2}\binom{8-j}{(8-j)/2}\\&\quad=70+1{,}120+2{,}520+1{,}120+70\\&\quad=4{,}900=\binom84^2,\end{aligned}$$
which is the identity $\sum_i\binom{2n}{2i}\binom{2i}i\binom{2n-2i}{n-i}=\binom{2n}n^2$ at $n=4$: a sequence of $2n$ steps in four directions corresponds to a pair of $\pm1$ sequences by rotating the plane through $45^\circ$ (Section C3.3.3 proves identities of this kind by such correspondences). The probability is $\frac{4{,}900}{4^8}=\frac{1{,}225}{16{,}384}$.

{{fig:review-hmmt19}}`
    },

    "rv-aime97": {
      kind: "review", slug: "1997-aime-14", uses: ["C3.9", "C3.6"],
      answer: "582", prompt: "Enter $m+n$.",
      solution: String.raw`Two random roots are hard to handle together, but $|v+w|=|v|\,|1+w/v|=|1+w/v|$, and the ratio $w/v$ is uniform over the $1996$ roots of unity other than $1$: each value of the ratio comes from exactly $1997$ ordered pairs. Classes of equal size make a uniform object land in a uniform class ({{go:C3.9:sizebias|size-biased classes}}).

With $w/v=\omega^k$, $\omega=e^{2\pi i/1997}$ as in Section C3.6.4, $|1+\omega^k|=2\left|\cos\frac{\pi k}{1997}\right|$. Also $\sqrt{2+\sqrt3}=2\cos\frac\pi{12}$, since $\cos^2\frac\pi{12}=\frac{1+\cos\frac\pi6}2=\frac{2+\sqrt3}4$. So the condition is $\left|\cos\frac{\pi k}{1997}\right|\ge\cos\frac\pi{12}$, that is, $\frac k{1997}\le\frac1{12}$ or $\frac k{1997}\ge\frac{11}{12}$. Since $\frac{1997}{12}=166.4\ldots$, there are $166$ values of $k$ at each end, $332$ in all. The probability is $\frac{332}{1996}=\frac{83}{499}$, and $m+n=582$.`
    },

    "rv-necklace": {
      kind: "review", uses: ["C3.7", "C3.8", "C3.11"],
      problem: String.raw`The eight beads of a necklace are colored red, green and blue so that no two neighboring beads have the same color. Two necklaces are the same if one can be rotated into the other (not flipped). One of the different necklaces is chosen uniformly at random. What is the probability that exactly four of its beads are red?`,
      answer: "1/6", prompt: "Enter the probability.",
      solution: String.raw`The choice is uniform over necklaces, not over colorings, so both the number of necklaces and the number of necklaces with four red beads are needed ({{go:C3.11:orbitweight|weights for uniform classes}}). Both are orbit counts, so use {{go:C3.7:burnside|Burnside's lemma}} over the $8$ rotations, with the coloring rule handled by {{go:C3.7:quotient|the quotient graph}}.

The rotation by $r$ has $g=\gcd(r,8)$ cycles, and its quotient graph joins cycle $i$ to cycle $i+1$ around a ring of $g$ cycles: a loop when $g=1$, two vertices joined when $g=2$, and the cycle $C_g$ when $g\ge3$. Its proper colorings number $0$, $3\cdot2=6$, and $P(C_g,3)=2^g+2(-1)^g$ ({{go:C3.8:delcon|deletion and contraction}}): $18$ for $g=4$ and $258$ for $g=8$. The rotations with $g=1,2,4,8$ number $4,2,1,1$, so there are
$$\frac{4\cdot0+2\cdot6+18+258}8=36$$
necklaces.

Now only colorings with four red beads. Four red beads on a ring of eight with no two adjacent sit on alternate beads: $2$ ways, and the other four beads, also on alternate places, are green or blue freely: $2\cdot16=32$ colorings. The identity fixes all $32$. The half turn ($g=4$) fixes those whose green and blue beads repeat after two places: $2\cdot4=8$. The quarter turns ($g=2$) fix those with the four non-red beads all one color: $2\cdot2=4$ each. An odd rotation moves red beads onto non-red places and fixes none. So there are $\frac{32+8+4+4}8=6$ such necklaces, and the probability is $\frac6{36}=\frac16$.

With a uniformly random coloring instead, the answer would be $\frac{32}{258}=\frac{16}{129}$: the necklaces with four red beads have small classes.

{{fig:review-necklace}}`
    },

    "rv-pumac21": {
      kind: "review", slug: "2021-pumac-division-a-combinatorics-6", uses: ["C3.10", "C3.2"],
      answer: "383", prompt: "Enter $m+n$.",
      solution: String.raw`Who speaks does not matter, only the names said, and each is uniform and independent. The process stops at the first time $T$ when every name has been said twice, so $T>n$ exactly when, among the first $n$ names, some name has been said at most once. Use $E[T]=\sum_{n\ge0}P(T>n)$, and find $P(T>n)$ by {{go:C3.2:marked|inclusion and exclusion}} over the events $A_i$: name $i$ said at most once in the first $n$.

- One name: $P(A_1)=\left(\frac23\right)^n+n\cdot\frac13\left(\frac23\right)^{n-1}$, and $\sum_n P(A_1)=3+3=6$.
- Two names: the words of length $n$ with each of two letters at most once number $1+2n+n(n-1)=1+n+n^2$, so $\sum_nP(A_1\cap A_2)=\sum_n\frac{1+n+n^2}{3^n}=\frac32+\frac34+\frac32=\frac{15}4$.
- Three names: only $n\le3$, with distinct names: $1+1+\frac69+\frac6{27}=\frac{26}9$.

So
$$E[T]=3\cdot6-3\cdot\frac{15}4+\frac{26}9=\frac{347}{36},$$
and $m+n=383$. The series sums are the usual ones, $\sum nx^n=\frac x{(1-x)^2}$ and $\sum n^2x^n=\frac{x(1+x)}{(1-x)^3}$ at $x=\frac13$. A first-step model on the number of names said twice gives the same value with more states (Section C3.10.3).`
    },

    "rv-hmmt16": {
      kind: "review", slug: "2016-hmmt-february-combinatorics-5", uses: ["C3.10", "C3.9"],
      answer: "63/2", prompt: "Enter the expected value.",
      solution: String.raw`The remainder of $M$ on division by $64$ is a six-bit number, and the expectation of a sum is the sum of the expectations ({{go:C3.10:indicators|linearity}}), so it is enough to show that each bit is $1$ with probability $\frac12$.

Bit $k$ of $M=a+2b+4c+8d+16e+32f$ depends only on the variables with coefficients at most $2^k$: the terms with larger coefficients are multiples of $2^{k+1}$. Among those, the variable with coefficient $2^k$ affects bit $k$ only through its parity, which flips the bit. Its parity is odd with probability exactly $\frac12$ (there are $50$ odd numbers from $1$ to $100$), and it is independent of the variables with smaller coefficients. So whatever those are, bit $k$ is $1$ with probability $\frac12$ ({{go:C3.9.5|conditioning on what came before}}). Hence
$$E[M\bmod64]=\sum_{k=0}^5\frac12\cdot2^k=\frac{63}2.$$`
    },

    "rv-hmmt05": {
      kind: "review", slug: "2005-hmmt-february-combinatorics-8", uses: ["C3.10", "C3.5"],
      answer: "15/44", prompt: "Enter the probability.",
      solution: String.raw`Whether Andrea stops depends only on the last digit written, so the last digit is the state. First list the stopping pairs: two digits from $1$ to $4$ have a prime sum ($2$, $3$, $5$ or $7$) exactly when one is odd and the other even, or both are $1$. After a $2$ or a $4$ the next digit stops the process when it is $1$ or $3$, so the states $2$ and $4$ have the same transitions and merge ({{go:C3.5:lump|merging states}}).

Let $v_d$ be the probability that the last digit is $1$, given that the last digit written so far is $d$ ({{go:C3.10:absorb|the process is sure to stop}}, since every state stops within one step with probability at least $\frac14$).

- After an even digit: the next digit is $1$ (stop, last digit $1$), $3$ (stop) or even (continue): $v_e=\frac14+\frac12v_e$, so $v_e=\frac12$.
- After a $3$: an even digit stops without a $1$; a $1$ or a $3$ continues: $v_3=\frac14v_1+\frac14v_3$.
- After a $1$: a $1$ stops with last digit $1$, an even digit stops, a $3$ continues: $v_1=\frac14+\frac14v_3$.

So $v_3=\frac{v_1}3$, $v_1=\frac14+\frac{v_1}{12}$, $v_1=\frac3{11}$ and $v_3=\frac1{11}$. The first digit is uniform, so the answer is
$$\frac14\left(\frac3{11}+\frac12+\frac1{11}+\frac12\right)=\frac{15}{44}.$$`
    },

    "rv-cmimc17": {
      kind: "review", slug: "2017-cmimc-combinatorics-8", uses: ["C3.10", "C3.1"],
      answer: "35/64", prompt: "Enter the probability.",
      solution: String.raw`Draw the allowed values as a ladder: the top rail $1,2,\dots,6$, the bottom rail $-1,\dots,-6$, and a rung joining $a$ to $-a$. The process is a walk on the ladder that moves to a uniformly random unvisited neighbor and stops when there is none. Two simplifications come first.

First, reaching column $6$ is enough. The first arrival at column $6$ comes from column $5$; if it lands on $-6$, the only other neighbor of $-6$ is $6$, which is unvisited, so the walk moves there. So the question is whether the walk reaches column $6$.

Second, the walk needs only a small record ({{go:C3.1:record|counting through a record}}). Say the walk is at column $k$ and the other vertex of column $k$ is unvisited, with nothing behind it reachable: call this fresh. Or say it is at column $k$ having run forward along one rail, so the other rail behind it is unvisited: call this a tail.

- From fresh at column $k$: with probability $\frac12$ it crosses the rung, and then the only way on is forward, to a fresh column $k+1$; with probability $\frac12$ it moves forward on its rail, to a tail at column $k+1$.
- From a tail at column $j$: with probability $\frac12$ it moves forward, to a tail at column $j+1$; with probability $\frac12$ it crosses, and then it goes back into the tail (and is trapped there) or forward to a fresh column $j+1$, each with probability $\frac12$.

With $a_k$ and $b_k$ the probabilities of reaching column $6$ from these states,
$$\begin{aligned}a_k&=\tfrac12a_{k+1}+\tfrac12b_{k+1},\\b_k&=\tfrac12b_{k+1}+\tfrac14a_{k+1},\end{aligned}$$
with $a_6=b_6=1$.
Working down: $(a_5,b_5)=\left(1,\frac34\right)$, $(a_4,b_4)=\left(\frac78,\frac58\right)$, $(a_3,b_3)=\left(\frac34,\frac{17}{32}\right)$, $(a_2,b_2)=\left(\frac{41}{64},\frac{29}{64}\right)$, and $a_1=\frac{41+29}{128}=\frac{35}{64}$. The walk starts fresh at $1$ (there is no column $0$), so the answer is $\frac{35}{64}$.`
    },

    "rv-cmimc18b": {
      kind: "review", slug: "2018-cmimc-combinatorics-8", uses: ["C3.5", "C3.10"],
      answer: "25/46", prompt: "Enter the probability.",
      solution: String.raw`Only $x$ modulo $13$ matters, and multiplication is easier to follow as addition of exponents. Every nonzero residue modulo $13$ is a power of $2$: $3\equiv2^4$, $5\equiv2^9$, $8=2^3$, $9\equiv2^8$, $12\equiv2^6$ and $10\equiv2^{10}$. So the exponent $e$ of $x=2^e$ performs a walk on the residues modulo $12$, starting at $0$, with steps $+4,+9,+3,+8$, that is, $\pm3$ and $\pm4$, each with probability $\frac14$. Fred wins at $e=6$ and George at $e=10$.

Now split $e$ into $(e\bmod3,\ e\bmod4)$. A step of $\pm4$ moves the first coordinate by $\pm1$ and a step of $\pm3$ moves the second by $\mp1$, so the walk moves one coordinate at a time. It starts at $(0,0)$; Fred wins at $(0,2)$ and George at $(1,2)$. The game ends with probability $1$, since a winning state can be reached from everywhere ({{go:C3.10:absorb|positive reach}}). Let $v(a,b)$ be Fred's chance from $(a,b)$.

Two symmetries cut the unknowns ({{go:C3.5:lump|merging states}}). The map $a\mapsto1-a$ modulo $3$ swaps $0$ and $1$, fixes $2$, preserves the steps and swaps the winners, so $v(1,b)=1-v(0,b)$ and $v(2,b)=\frac12$. The map $b\mapsto-b$ fixes both targets, so $v(a,1)=v(a,3)$. With $x=v(0,0)$ and $y=v(0,1)$, the first-step equations are
$$\begin{aligned}x&=\tfrac14\left[(1-x)+\tfrac12+2y\right],\\y&=\tfrac14\left[(1-y)+\tfrac12+1+x\right].\end{aligned}$$
So $5x=\frac32+2y$ and $5y=\frac52+x$, which give $y=\frac{14}{23}$ and $x=\frac{25}{46}$.`
    },

    "rv-hmmtn22": {
      kind: "review", slug: "2022-hmmt-november-theme-10", uses: ["C3.10", "C3.9"],
      answer: "47/42", prompt: "Enter the expected number of games.",
      solution: String.raw`The tournament is the same as a uniformly random order of the $21$ players: the first is the first active player, and the others come in as challengers in order. The active player is always the best of those who have come in. So every game of Alice's is determined by relative orders, and the number of games is a sum of indicators ({{go:C3.10:indicators|linearity}}).

- __Her first game.__ She plays when she comes in, unless she is first: probability $\frac{20}{21}$.
- __Later wins.__ She plays a weaker player $Y$ after coming in exactly when she comes before $Y$ and every stronger player comes after $Y$. Among Alice, $Y$ and the $10$ stronger players, that means Alice first and $Y$ second: probability $\frac1{12\cdot11}$, so $\frac{10}{132}=\frac5{66}$ over the $10$ weaker players.
- __The game she loses after coming in.__ She meets the first stronger player after her exactly when she comes before all $10$ stronger players: probability $\frac1{11}$.

If a stronger player comes before her, she loses her first game, which is already counted. So
$$E=\frac{20}{21}+\frac5{66}+\frac1{11}=\frac{20}{21}+\frac16=\frac{47}{42}.$$
Each probability uses only the order of a few players, which is uniform ({{go:C3.9:kth|as for order statistics}}).`
    },

    "rv-lehigh12": {
      kind: "review", slug: "2012-lehigh-math-contest-39", uses: ["C3.10", "C3.5"],
      answer: "21/26", prompt: "Enter the probability.",
      solution: String.raw`Only the current run matters, and within a run only how long it gets before it breaks. So record just which face started the current run ({{go:C3.5:cut|cutting at a first event}}): a run of heads reaches length $4$ with probability $\left(\frac12\right)^3=\frac18$ (three more heads), and otherwise a tail starts a new run; a run of tails reaches length $6$ with probability $\left(\frac12\right)^5=\frac1{32}$.

Let $a$ and $b$ be the probabilities that HHHH comes first, from the start of a run of heads and of tails. Then
$$a=\frac18+\frac78b,\qquad b=\frac{31}{32}a.$$
So $a\left(1-\frac{217}{256}\right)=\frac18$, $a=\frac{32}{39}$ and $b=\frac{31}{39}$. The first toss starts a run of either kind, so the answer is $\frac12(a+b)=\frac{63}{78}=\frac{21}{26}$. The process ends with probability $1$ because each run ends the game with probability at least $\frac1{32}$ ({{go:C3.10:absorb|a geometric tail}}).`
    },

    "rv-pumac20": {
      kind: "review", slug: "2020-pumac-division-a-combinatorics-5", uses: ["C3.10", "C3.8"],
      answer: "1515", prompt: "Enter the number.",
      solution: String.raw`The number of pieces is hard to write as a sum of indicators directly, but for a graph it equals vertices minus edges plus the number of independent cycles. So count those three, each by {{go:C3.10:indicators|linearity}}.

The bread is a graph: a central vertex and two loops, each a cycle of $1011$ vertices through the center. It has $V=2021$ vertices and $2022$ edges. The sections kept form a subgraph; a vertex is kept with probability $\frac12$ and an edge (both its ends kept) with probability $\frac14$. A part of the kept graph that contains no whole loop is a tree, with one more vertex than edges; a part containing one loop or both has as many vertices as edges, or one fewer. So
$$\begin{aligned}\text{pieces}={}&(\text{kept vertices})-(\text{kept edges})\\&+(\text{whole loops kept}).\end{aligned}$$
A loop is kept whole with probability $2^{-1011}$. Hence
$$E=\frac{2021}2-\frac{2022}4+2\cdot2^{-1011}=505+2^{-1010}.$$
So $\lfloor E\rfloor=505$, $E-\lfloor E\rfloor=2^{-1010}$, $k=1010$, and the answer is $1515$. The accounting rests on a tree having one more vertex than edges (C2.11.3).`
    },

    "rv-hmmt03": {
      kind: "review", slug: "2003-hmmt-february-combinatorics-8", uses: ["C3.3", "C3.10"],
      answer: "13/8", prompt: "Enter the average.",
      solution: String.raw`An average over all subsets is a total divided by $2^{15}$, and the total counts pairs (subset, anchor). Count those pairs the other way round, starting from the size and the anchor ({{go:C3.3:incidence|two counts of incidences}}).

Fix the size $k\ge2$ and an anchor $n$ with $n+k\le15$: there are $15-k$ such $n$. The subsets of size $k$ containing $n$ and $n+k$ number $\binom{13}{k-2}$. So the total is
$$\begin{aligned}&\sum_{k=2}^{15}(15-k)\binom{13}{k-2}=\sum_{j=0}^{13}(13-j)\binom{13}j\\&\quad=13\cdot2^{13}-13\cdot2^{12}=13\cdot2^{12},\end{aligned}$$
using $\sum_jj\binom{13}j=13\cdot2^{12}$. The average is $\frac{13\cdot2^{12}}{2^{15}}=\frac{13}8$. In the language of probability, this is the expected number of anchors of a random subset, found as a sum of indicators, one for each possible pair $(n,n+k)$ ({{go:C3.10:indicators|linearity}}).`
    },

    "rv-aime10": {
      kind: "review", slug: "2010-aime-ii-11", uses: ["C3.1", "C3.2"],
      answer: "68", prompt: "Enter the number of grids.",
      solution: String.raw`A grid is fixed by the places of its four zeros, so there are $\binom94=126$ grids, and the bad ones have at least two lines with all three entries equal. Count the bad ones by the kind of the two equal lines, and check that no grid is counted twice ({{go:C3.1:firstfail|counting the failures once}}).

- __Two lines of ones.__ Two parallel lines need six ones, so the lines meet, and their union is exactly the five ones. Intersecting pairs of lines: $9$ (a row and a column), $6$ (a row and a diagonal), $6$ (a column and a diagonal) and $1$ (the two diagonals), $22$ in all. None of these grids has a third equal line: no line lies inside the union of two others, and the four zeros left over contain no line.
- __A line of zeros and a line of ones.__ They cannot meet, so they are parallel: two rows or two columns. Choose the row of zeros, the row of ones and the place of the last zero in the third row: $3\cdot2\cdot3=18$, and the same for columns. No column and no diagonal is then constant, and no grid has both a row and a column of zeros (that needs five zeros).
- __Two lines of zeros__ need at least five zeros: none.

So there are $22+36=58$ bad grids, which never fall into two cases, and $126-58=68$ good ones. The exact count of grids with at least two equal lines is the second step of {{go:C3.2:marked|the exact counts}}; here the overlaps are empty, so no signs are needed.

{{fig:review-aime10}}`
    },

    "rv-aime11": {
      kind: "review", slug: "2011-aime-i-12", uses: ["C3.9", "C3.4"],
      answer: "594", prompt: "Enter the number of women.",
      hints: [String.raw`Every arrangement of men and women as a string is equally likely. Given the condition, the men form blocks of at least two. Count the strings by the sizes of the blocks.`],
      solution: String.raw`Given the condition, every arrangement that satisfies it is equally likely, so $p$ is a ratio of counts ({{go:C3.9:hist|divide at the end}}). Only the pattern of men and women matters. With $w$ women, the men form blocks of size at least $2$ placed in distinct gaps among the women, so a pattern is a composition of $6$ into parts at least $2$ together with a choice of gaps: with $n=w+1$ gaps, a composition with $b$ parts can be placed in $\binom nb$ ways ({{go:C3.4.4|gapped selections}}).

The compositions are $6$; $2+4$, $4+2$, $3+3$; and $2+2+2$. Those with a block of at least four are $6$, $2+4$ and $4+2$. So
$$\begin{aligned}p=\frac{n+2\binom n2}{n+3\binom n2+\binom n3}&=\frac{n^2}{\frac{n(n^2+6n-1)}6}\\&=\frac{6n}{n^2+6n-1}.\end{aligned}$$
Now $p\le\frac1{100}$ exactly when $n^2-594n-1\ge0$, that is, $n\ge595$ (at $n=594$ the left side is $-1$). So the least number of women is $w=594$.`
    },

    "rv-aime18": {
      kind: "review", slug: "2018-aime-i-10", uses: ["C3.5", "C3.6"],
      answer: "4", prompt: "Enter the remainder.",
      hints: [String.raw`Number the five spokes and track two things: which circle the bug is on, and how far it has gone around. Mark each step around a circle by $z$ or $z^{-1}$.`],
      solution: String.raw`A path is a sequence of moves of two kinds, along a circle or along a spoke, and the bug is back at $A$ when it is on the inner circle and its net turn is a multiple of $5$. That is a state model with a marker ({{go:C3.5:resource|markers}}) and a filter on the marker's exponent ({{go:C3.6:filter|the roots-of-unity filter}}).

Number the spokes $0$ to $4$ in the inner circle's direction. Along the inner circle the number goes up by $1$, along the outer circle down by $1$, and along a spoke it stays. Mark a step by $z$, $z^{-1}$ or $1$ accordingly. The transfer matrix, with states inner and outer, is
$$M(z)=\begin{pmatrix}z&1\\1&z^{-1}\end{pmatrix},$$
and the inner-to-inner entry of $M(z)^{15}$ is a sum of powers of $z$, one for each path from $A$ along $15$ steps ending on the inner circle, by its net turn. The paths back to $A$ are those with exponent divisible by $5$, so with $\omega=e^{2\pi i/5}$,
$$n=\frac15\sum_{j=0}^4\left[M(\omega^j)^{15}\right]_{11}.$$
Now $\det M(z)=0$ and $\operatorname{tr}M(z)=z+z^{-1}$, so $M^2=(z+z^{-1})M$ and $M^{15}=(z+z^{-1})^{14}M$, whose inner entry is $(z+z^{-1})^{14}z$. With $t_j=\omega^j+\omega^{-j}=2\cos\frac{2\pi j}5$, the terms for $j$ and $5-j$ add to $t_j^{14}\cdot t_j$, so
$$\begin{gathered}n=\frac15\left(2^{14}+t_1^{15}+t_2^{15}\right),\\t_1=\frac{\sqrt5-1}2,\quad t_2=-\frac{1+\sqrt5}2.\end{gathered}$$
These are $-\psi$ and $-\varphi$, where $\varphi,\psi$ are the roots of $x^2=x+1$, so $t_1^{15}+t_2^{15}=-(\varphi^{15}+\psi^{15})=-L_{15}=-1364$, a Lucas number ($2,1,3,4,7,\dots$). So $n=\frac{16{,}384-1364}5=3004$, and the remainder is $4$.

Counting directly also works: a path is a choice of an even number of spoke moves and a distribution of the circle moves into the stretches between them (Section C3.4.1), restricted by the net turn modulo $5$. It takes longer.`
    },

    "rv-bmt18": {
      kind: "review", slug: "2018-bmt-discrete-math-9", uses: ["C3.7", "C3.1"],
      answer: "7065", prompt: "Enter the number of permutations.",
      hints: [
        String.raw`The map $r(i)=14-i$ fixes $7$ and swaps six pairs. If $f^n=r$, what does $f^n$ do on a single cycle of $f$?`,
        String.raw`On a cycle of length $L$, $f^n$ splits it into $\gcd(n,L)$ cycles of length $\frac L{\gcd(n,L)}$. For them to be the pairs of $r$, each cycle of $f$ other than $\{7\}$ has even length $2m$, its opposite elements are pairs, and $n$ is an odd multiple of $m$.`
      ],
      solution: String.raw`The condition involves a power of $f$, and powers act cycle by cycle, so classify $f$ by its cycles ({{go:C3.1:record|the record}} is the cycle structure). Let $r(i)=14-i$: it fixes $7$ and swaps the six pairs $\{i,14-i\}$.

On a cycle of $f$ of length $L$, $f^n$ is a rotation by $n$, which splits the cycle into $\gcd(n,L)$ cycles of length $\frac L{\gcd(n,L)}$ ({{go:C3.7:rings|rotations of a ring}}). For $f^n=r$:

- The cycle of $f$ through $7$ is split into fixed points, all of which are fixed by $r$, so it is $\{7\}$.
- Every other cycle splits into $2$-cycles, so it has even length $2m$ and $\gcd(n,2m)=m$: $n$ is an odd multiple of $m$, and then $f^n$ rotates the cycle by half a turn, swapping opposite elements. So opposite elements of each cycle must be pairs of $r$.
- A single $n$ must work for every cycle: it is an odd multiple of every half-length $m$, which is possible exactly when all the $m$'s have the same power of $2$.

Conversely, such an $f$ works, with $n$ the least common multiple of the $m$'s.

On $m$ given pairs, the cycles of length $2m$ whose opposite elements are pairs are fixed by their first $m$ entries, one from each pair in some order: $m!\,2^m$ sequences, each cycle counted $2m$ times, so $(m-1)!\,2^{m-1}$ cycles. This is $1,2,8,384,3840$ for $m=1,2,3,5,6$. Now split the six pairs into groups whose sizes have the same power of $2$: all odd (sizes from $1,3,5$), or all twice an odd number ($2$ or $6$); no split uses $4$ alone.

| Sizes | Splits | Each | Total |
|---|---|---|---|
| $1,1,1,1,1,1$ | $1$ | $1$ | $1$ |
| $3,1,1,1$ | $20$ | $8$ | $160$ |
| $3,3$ | $10$ | $64$ | $640$ |
| $5,1$ | $6$ | $384$ | $2{,}304$ |
| $2,2,2$ | $15$ | $8$ | $120$ |
| $6$ | $1$ | $3{,}840$ | $3{,}840$ |

The total is $7{,}065$.`
    },

    "rv-hmmt20": {
      kind: "review", slug: "2020-hmmt-february-combinatorics-7", uses: ["C3.10", "C3.3"],
      answer: "837/208", prompt: "Enter the expected number of cards.",
      hints: [
        String.raw`$2002=2\cdot7\cdot11\cdot13$. A product of cards is a square exactly when each of the four primes appears an even number of times. Describe each card by the set of primes dividing it.`,
        String.raw`Use $E[T]=\sum_{k\ge0}P(T>k)$. If the first $i$ cards have no square subset, how many different prime sets do their subsets produce, and which next cards create a square?`
      ],
      solution: String.raw`The stopping rule depends only on which primes divide each card an odd number of times. Since $2002=2\cdot7\cdot11\cdot13$ is squarefree, each of the $16$ divisors corresponds to a subset of $\{2,7,11,13\}$, and each subset to a divisor ({{go:C3.3.1|a bijection}}). A product of cards is a square exactly when each prime occurs an even number of times, that is, when the symmetric difference of their prime sets is empty. The card $1$ has the empty set and is a square by itself.

Suppose the first $i$ cards have no subset with a square product. Then their $2^i$ subsets give $2^i$ different symmetric differences, since two subsets with the same one would combine (by symmetric difference) into a nonempty subset with a square product. The next card makes a square subset exactly when its prime set is one of these $2^i$ sets, and these sets belong to $2^i$ divisors, of which $i$ are already in the hand. So among the $16-i$ cards left, exactly $16-2^i$ keep the process going. With $T$ the number of cards held at the end,
$$P(T>k)=\prod_{i=0}^{k-1}\frac{16-2^i}{16-i},$$
which is $1,\frac{15}{16},\frac{14}{16},\frac{12}{16},\frac6{13}$ for $k=0,\dots,4$ and $0$ for $k=5$ (then $2^5>16$). By the tail-sum formula $E[T]=\sum_kP(T>k)$, used in the proof of {{go:C3.10:absorb|positive reach}},
$$\begin{aligned}E[T]&=1+\frac{15}{16}+\frac{14}{16}+\frac{12}{16}+\frac6{13}\\&=\frac{57}{16}+\frac6{13}=\frac{837}{208}.\end{aligned}$$`
    }
  }
};
