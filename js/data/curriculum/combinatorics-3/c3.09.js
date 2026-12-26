// Combinatorics & Probability III · curriculum/packets/C3.9.md and tools/curriculum/verify/c3_09.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.9"] = {
  title: "Advanced Conditional Probability and Distributions",
  opening: {
    body: String.raw`Chapter C2.9 updated a probability on evidence with a tree, drew with and without replacement, measured continuous choices by length and area, and waited for a first success. In each problem the evidence was an outcome. In this chapter the evidence is a report, and how the report was produced matters as much as what it says.

{{item:e-open}}

{{item:c-open}}

Section 1 turns every report into a likelihood by counting the histories that produce it. Section 2 studies draws without replacement through the ratio of neighboring probabilities. Section 3 finds the distribution of the $k$th smallest of a random sample, Section 4 measures continuous choices that are not uniform, and Section 5 conditions a random process on a partial record.

### What you need

- Total probability and Bayes' theorem (C2.9.1); the binomial and hypergeometric distributions (C2.9.2); equally likely outcomes (C2.9.3).
- Probability as length and area (C2.9.4); waiting for a first success (C2.9.6).
- Stars and bars (C1.3.3).
- Rotation classes and their sizes (C3.7.1).
- Natural logarithms (A2.3), in one Example of Section C3.9.4, which quotes one area formula.`
  },
  sections: {
    "C3.9.1": {
      body: String.raw`### Reports as evidence

A __report__ is anything we learn about the outcome: an inspection, an announcement, a count. To use it, describe the mechanism that produced it, list the possible __histories__ (the hidden state together with every random choice the mechanism made), and weight each history by its probability.

:::theorem report | The likelihood of a report
Let the hidden state be one of $H_1,\dots,H_m$ with prior probabilities $P(H_i)$, and let $L_i$ be the probability that the mechanism produces the report actually received when the state is $H_i$. If some $L_i>0$, then
$$P(H_i\mid\text{report})=\frac{P(H_i)\,L_i}{\sum_jP(H_j)\,L_j}.$$
:::

__Proof.__ The report is the union of the histories that produce it. Those with hidden state $H_i$ have total probability $P(H_i)L_i$, and conditioning divides by the total over all states. $\square$

Three things follow, and each is a common trap. First, $L_i$ belongs to the mechanism, not to the words of the report: in {{ref:e-open}} the same sentence had likelihoods $\frac14$ and $\frac34$ from a random inspection, and $1$ and $1$ from a search. Second, when every $L_i$ is equal the report cancels and the prior stands; that is what happened with the search. Third, if every $L_i$ is $0$ the report is impossible, and the question has no answer; if a report says that box $A$ holds two marks, it is not evidence about $A$, it is a sign that the model is wrong.

{{item:c-doors}}

{{item:e-ring}}

{{item:c-ring}}

The ring shows a second difference between models. A uniform word reaches each rotation class in proportion to its size; a uniform class followed by a uniform rotation does not.

:::theorem sizebias | Size-biased classes
If $N$ equally likely objects are split into classes, a uniformly random object lies in the class $C$ with probability $\frac{|C|}N$, while a uniformly random class is $C$ with probability $\frac1k$, where $k$ is the number of classes.
:::

__Proof.__ The class $C$ contains $|C|$ of the $N$ objects. $\square$

So the two models agree only when all classes have the same size. Rotation classes of different sizes (C3.7.1) are the usual source of trouble: a uniform word overweights the large classes.

{{item:e-orbit}}

{{item:e-smt20}}

### Practice

{{item:p-walk}}

{{item:p-cards}}

{{item:p-filter}}`
    },
    "C3.9.2": {
      body: String.raw`### Draws without replacement

An urn holds $N$ balls, $K$ of them red. Draw $n$ without replacement, and let $p_k$ be the probability of exactly $k$ red:
$$p_k=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}.$$
This is the __hypergeometric__ distribution (C2.9.2). Its terms are awkward to compare directly, but neighboring terms have a simple ratio.

:::theorem ratio | The ratio of neighbors
When $p_k$ and $p_{k+1}$ are both positive,
$$\frac{p_{k+1}}{p_k}=\frac{(K-k)(n-k)}{(k+1)(N-K-n+k+1)},$$
and $p_{k+1}\ge p_k$ exactly when $(k+1)(N+2)\le(K+1)(n+1)$. So the probabilities rise and then fall, the largest is at $k=\left\lfloor\frac{(K+1)(n+1)}{N+2}\right\rfloor$, and two neighbors tie for the largest exactly when $\frac{(K+1)(n+1)}{N+2}$ is a whole number.
:::

__Proof.__ Cancel the factorials: $\binom K{k+1}=\binom Kk\frac{K-k}{k+1}$ and $\binom{N-K}{n-k-1}=\binom{N-K}{n-k}\frac{n-k}{N-K-n+k+1}$. Then
$$\begin{aligned}&(K-k)(n-k)-(k+1)(N-K-n+k+1)\\&\quad=(K+1)(n+1)-(k+1)(N+2),\end{aligned}$$
as expanding both sides shows, and the right side decreases as $k$ grows. $\square$

The ratio needs both terms to be positive. At the ends one of them can be $0$, and then the ratio is meaningless: check feasibility first ({{ref:c-ends}}).

{{item:e-mode}}

{{item:e-aime26}}

{{item:c-ends}}

The same ratio, read in $N$ instead of $k$, finds an unknown population.

{{item:e-pond}}

{{item:c-mode}}

### Practice

{{item:p-tie}}

{{item:p-pond}}

{{item:p-boxes}}`
    },
    "C3.9.3": {
      body: String.raw`### The kth smallest

Choose a uniformly random $j$-element subset of $\{1,\dots,n\}$ and list it as $x_1<x_2<\cdots<x_j$. The $k$th smallest, $x_k$, is an __order statistic__.

:::theorem kth | The kth smallest
For $1\le k\le j\le n$ and $k\le m\le n-j+k$,
$$\begin{gathered}P(x_k=m)=\frac{\binom{m-1}{k-1}\binom{n-m}{j-k}}{\binom nj},\\E[x_k]=\frac{k(n+1)}{j+1}.\end{gathered}$$
:::

__Proof.__ For the distribution, $x_k=m$ means that $k-1$ of the chosen numbers lie below $m$ and $j-k$ above it. For the expectation, record the __gaps__ $g_0=x_1-1$, $g_i=x_{i+1}-x_i-1$ and $g_j=n-x_j$: they are $j+1$ nonnegative integers with sum $n-j$, and each such list comes from exactly one subset (stars and bars, C1.3.3). Permuting the gaps permutes these lists, so every $g_i$ has the same distribution and $E[g_i]=\frac{n-j}{j+1}$. Then $x_k=k+g_0+\cdots+g_{k-1}$ has mean $k+\frac{k(n-j)}{j+1}=\frac{k(n+1)}{j+1}$. $\square$

For $j$ independent uniform numbers in $[0,1]$, the same gap argument gives $E[x_k]=\frac k{j+1}$: the $j$ points and the $j+1$ gaps between $0$, the points and $1$ play the same roles. Ranks carry the same symmetry: when $r$ samples are mixed, every assignment of the ranks is equally likely.

{{item:e-kth}}

{{item:c-max}}

Draws __with__ replacement can repeat, and then the $k$th smallest is not a clean split: several draws can share the value $m$. Count the event "the largest is at most $m$" instead, and subtract.

{{item:e-dice}}

{{item:e-gimy}}

### Practice

{{item:p-chmmc18}}

{{item:p-cmimc18}}

{{item:p-second}}`
    },
    "C3.9.4": {
      body: String.raw`### Area with weights

Two independent uniform numbers $X,Y$ in $[0,1]$ give a uniform point of the unit square. Their smaller and larger values $(U,V)$ lie in the triangle $0\le u\le v\le1$, and folding the square along its diagonal lays both halves on that triangle.

:::theorem fold | Folding the square
The pair $(U,V)=(\min(X,Y),\max(X,Y))$ is uniform on the triangle $0\le u\le v\le1$: the probability of a region in the triangle is twice its area.
:::

__Proof.__ The point $(X,Y)$ lands in a region $R$ of the triangle or in its mirror image across the diagonal, and both have the area of $R$. $\square$

Uniformity is a property of the procedure, not of the region. If $X$ is uniform in $[0,1]$ and then $Y$ is uniform in $[0,X]$, the point $(X,Y)$ lies in the triangle $0\le y\le x\le1$ but is not uniform there: a thin vertical strip of width $w$ always gets probability $w$, however short it is, so short strips near $x=0$ are crowded. Weight each strip by $\frac1x$.

{{item:e-stick}}

{{item:e-nested}}

{{item:c-grid}}

### Practice

{{item:p-chmmc17}}

{{item:p-lehigh12}}

{{item:p-aime17}}`
    },
    "C3.9.5": {
      body: String.raw`### Weighted histories

A random process with a partial record is handled like a report: keep the weight of every history that is compatible with the record, carry the weights forward step by step without dividing, and divide once at the end.

:::theorem hist | Divide at the end
If the histories $h$ have probabilities $w(h)$ and $R$ is a set of histories with $w(R)>0$, then for any event $A$,
$$P(A\mid R)=\frac{w(A\cap R)}{w(R)}.$$
Both weights can be built step by step: the weight of a partial history is the product of the probabilities of its steps.
:::

__Proof.__ This is the definition of conditional probability; the point is when to use it. Dividing after every step renormalizes each time and multiplies the chances of an arithmetic slip, while the totals at the end are two sums of products. $\square$

{{item:e-socks}}

{{item:e-pumac}}

{{item:c-told}}

A __fixed observation time__ and a __first occurrence__ are different questions. In $n$ flips of a fair coin, $HH$ and $HT$ each start at any of the first $n-1$ positions with probability $\frac14$, so their expected counts are equal. But an $HH$ can overlap the next one, and an $HT$ cannot: after a miss, $HT$ keeps the $H$ it has, while $HH$ loses it.

{{item:e-overlap}}

{{item:c-ht}}

### Practice

{{item:p-race}}

{{item:p-three}}

{{item:p-aime95}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Reports.__ The likelihood belongs to the mechanism: count the histories that produce the exact report. Equal likelihoods cancel; a report with likelihood $0$ under every state is impossible.
- __Classes.__ A uniform object lands in a class in proportion to its size; a uniform class does not.
- __Draws without replacement.__ The ratio of neighbors finds the mode, ties and unknown populations, once both terms are known to be positive.
- __Order statistics.__ Split at the chosen value; the gaps are exchangeable, so $E[x_k]=\frac{k(n+1)}{j+1}$; with replacement, count "at most $m$" and subtract.
- __Area.__ Ordered pairs are uniform on a triangle; a two-stage choice is not uniform and needs weights.
- __Processes.__ Carry the weights of the compatible histories and divide once; a first occurrence depends on overlaps, a fixed-time count does not.

### Signals to look for

- A report such as an inspection or an announcement: list the histories and weigh each by the chance of this exact report.
- A random object, then a question about its class: classes are weighted by their size, unless the class itself was chosen uniformly.
- The most likely number of red balls, or an unknown population size: the ratio of neighboring terms.
- The $k$th smallest of a random subset: split at the chosen value, and use that the gaps are exchangeable.
- Two uniform numbers and their minimum or maximum: fold the square onto a triangle; a two-stage choice needs weights.
- A process observed only in part: carry the weights of the compatible histories and divide once.

### Where this goes next

Chapter C3.10 asks how to act before and after seeing the report, and Chapter C3.11 replaces uniform records by uniform classes.

### Reference cards

- [[conditional-probability]] Probability given what is known.
- [[bayes-theorem]] Reversing a conditional probability.
- [[hypergeometric]] Draws without replacement.
- [[largest-term-ratio]] The mode from the ratio of neighbors.
- [[order-statistics]] Sorted uniform values and their gaps.
- [[geometric-probability]] Probability as area.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Two ways to report a mark",
      answer: String.raw`$\frac34$ and $\frac12$`,
      problem: String.raw`Box $A$ holds $4$ objects, $1$ of them marked; box $B$ holds $4$ objects, $3$ of them marked. A box is chosen by a fair coin. Find the probability that it is $B$, given each report.

1. An inspector takes one object from the box at random and reports that it is marked.
2. A searcher looks through the box and reports that it contains a marked object.`,
      solution: String.raw`__Random inspection.__ The report has probability $\frac14$ from $A$ and $\frac34$ from $B$, so $P(B)=\dfrac{\frac12\cdot\frac34}{\frac12\cdot\frac14+\frac12\cdot\frac34}=\frac34$.

__Search.__ Both boxes contain a mark, so the report has probability $1$ from each. It tells us nothing, and $P(B)=\frac12$.

The answers are $\boxed{\frac34\text{ and }\frac12}$: the same words, two mechanisms, two likelihoods ({{ref:fig:boxes}}).

{{fig:boxes}}`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "2/3",
      q: String.raw`In {{ref:e-open}}, the inspector instead takes two objects at random and reports that at least one of them is marked. What is the probability that the box is $B$?`,
      solution: String.raw`From $A$ the report fails only when both objects are unmarked: $\binom32$ of the $\binom42$ pairs, so its probability is $1-\frac36=\frac12$. From $B$ it is certain. So $P(B)=\dfrac{1}{\frac12+1}=\boxed{\frac23}$.`
    },
    "c-doors": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`A prize is behind one of three doors, each equally likely. You pick door $1$, and you then learn, truthfully, that door $3$ is empty. In which case is the probability that the prize is behind door $1$ still $\frac13$?`,
      choices: [String.raw`Someone who does not know where the prize is opened door $2$ or door $3$ at random`, String.raw`Someone who knows opened an empty door among $2$ and $3$, choosing at random if both were empty`, String.raw`You asked "Is door $3$ empty?" and were answered yes`, String.raw`Someone who knows opened the empty door with the larger number among $2$ and $3$`],
      solution: String.raw`(B). Write the likelihood of the report for the prize behind door $1$, $2$, $3$. In (A) it is $\frac12,\frac12,0$. In (B) it is $\frac12,1,0$. In (C) and (D) it is $1,1,0$. The priors are equal, so door $1$ has probability $\frac{1/2}{1/2+1}=\frac13$ in (B) and $\frac12$ in the other three. The report is the same sentence each time; only the mechanism differs.`
    },
    "e-ring": {
      kind: "example",
      title: "Two red and two blue on a ring",
      answer: String.raw`$\frac12$ and $\frac23$`,
      problem: String.raw`Four sites $1,2,3,4$ stand on a ring, and two are painted red and two blue. A reporter inspects sites $1$ and $2$ and announces that their colors differ. Find the probability that the colors alternate around the ring under each model.

1. The coloring is chosen uniformly among the $\binom42=6$ colorings.
2. A rotation class is chosen uniformly (there are two: alternating, and two reds side by side), and then one of the $4$ rotations of a representative is applied at random.`,
      solution: String.raw`__Labeled colorings.__ The two alternating colorings always differ at sites $1$ and $2$. Of the four colorings with the reds side by side, two put the boundary between sites $1$ and $2$. So $P=\frac{2}{2+2}=\frac12$.

__Classes, then rotations.__ Each class has prior $\frac12$. Rotating an alternating coloring always gives an alternating coloring, so the likelihood is $1$: the $4$ rotations give the $2$ alternating colorings twice each, and every one of them differs at sites $1$ and $2$. For the other class, $2$ of the $4$ rotations put a boundary between sites $1$ and $2$, so the likelihood is $\frac12$. By {{ref:report}},
$$P=\frac{\frac12\cdot1}{\frac12\cdot1+\frac12\cdot\frac12}=\frac23.$$

The answers are $\boxed{\frac12\text{ and }\frac23}$ ({{ref:fig:ring4}}).

{{fig:ring4}}`
    },
    "c-ring": {
      kind: "checkpoint",
      answer: "1/3",
      q: String.raw`In the first model of {{ref:e-ring}}, the reporter instead announces that site $1$ is red. What is the probability that the colors alternate?`,
      solution: String.raw`Site $1$ is red in $1$ of the $2$ alternating colorings and in $2$ of the $4$ others: likelihood $\frac12$ either way. The report cancels, and the probability stays at the prior $\frac26=\boxed{\frac13}$.`
    },
    "e-orbit": {
      kind: "example",
      title: "A uniform word or a uniform class",
      answer: String.raw`$\frac1{10}$ and $\frac14$`,
      problem: String.raw`Words of $6$ beads on a ring, $3$ black and $3$ white, are grouped into classes under rotation. Find the probability that the beads alternate if (1) one of the $\binom63=20$ words is chosen uniformly, and (2) one of the classes is chosen uniformly.`,
      solution: String.raw`__The classes.__ The alternating words $101010$ and $010101$ form a class of size $2$. The other $18$ words have no rotation symmetry (a word fixed by a rotation by $2$ or $3$ would repeat with period $2$ or $3$, and $3$ black beads in $6$ do not allow that except by alternating), so they form $3$ classes of size $6$.

__The two models.__ By {{ref:sizebias}}, a uniform word alternates with probability $\frac2{20}=\frac1{10}$, and a uniform class with probability $\frac14$. The answers are $\boxed{\frac1{10}\text{ and }\frac14}$.`
    },
    "e-smt20": {
      kind: "example",
      slug: "2020-smt-discrete-2",
      answer: "6/19",
      solution: String.raw`__The model.__ Write $20!=2^{18}3^85^47^211\cdot13\cdot17\cdot19$. A divisor is a choice of exponents, one from each range $0\le e_2\le18$, $0\le e_3\le8$, and so on, and every combination is one divisor. So a uniform divisor has independent uniform exponents.

__The event.__ $2000=2^45^3$, so the divisor is a multiple of $2000$ when $e_2\ge4$ and $e_5\ge3$. These have probabilities $\frac{15}{19}$ and $\frac25$, and the answer is $\frac{15}{19}\cdot\frac25=\boxed{\frac6{19}}$.`
    },
    "p-walk": {
      kind: "practice",
      title: "A walk with one child",
      answer: "1/2",
      problem: String.raw`A family has two children, each a boy or a girl with probability $\frac12$, independently. You meet a parent out walking with one of the two children, chosen at random, and the child is a boy. What is the probability that both children are boys?`,
      solution: String.raw`The report "the child seen is a boy" has likelihood $1$ for two boys, $\frac12$ for a boy and a girl (in either order), and $0$ for two girls. By {{ref:report}},
$$P=\frac{\frac14\cdot1}{\frac14\cdot1+\frac12\cdot\frac12}=\boxed{\frac12}.$$
If the parent had instead answered yes to "Is at least one a boy?", the likelihoods would be $1,1,0$ and the answer $\frac13$.`
    },
    "p-cards": {
      kind: "practice",
      title: "Three cards",
      answer: "2/3",
      problem: String.raw`One card is red on both sides, one is blue on both sides, and one is red on one side and blue on the other. A card is drawn at random and placed on the table with a random side up. The side up is red. What is the probability that the other side is red?`,
      solution: String.raw`The histories are the $6$ equally likely card faces. Three of them are red: both faces of the red card and one face of the mixed card. In two of those three the other side is red, so the answer is $\boxed{\frac23}$.`
    },
    "p-filter": {
      kind: "practice",
      title: "A flagged message",
      answer: "9/11",
      problem: String.raw`One message in $5$ is spam. A filter flags $90\%$ of spam and $5\%$ of other messages. A message is flagged. What is the probability that it is spam?`,
      solution: String.raw`$P=\dfrac{\frac15\cdot\frac9{10}}{\frac15\cdot\frac9{10}+\frac45\cdot\frac1{20}}=\frac{0.18}{0.18+0.04}=\boxed{\frac9{11}}$.`
    },
    "e-mode": {
      kind: "example",
      title: "The most likely number of red",
      answer: "4",
      problem: String.raw`An urn holds $12$ red and $8$ blue balls, and $7$ are drawn without replacement. What is the most likely number of red balls drawn?`,
      solution: String.raw`By {{ref:ratio}} with $N=20$, $K=12$, $n=7$: $\frac{(K+1)(n+1)}{N+2}=\frac{13\cdot8}{22}=\frac{52}{11}$, which lies between $4$ and $5$. So $p_4>p_5$ and $p_4>p_3$, and the mode is $\boxed4$. Directly, $p_3,p_4,p_5$ are proportional to $\binom{12}3\binom84=15{,}400$, $\binom{12}4\binom83=27{,}720$ and $\binom{12}5\binom82=22{,}176$.`
    },
    "e-aime26": {
      kind: "example",
      slug: "2026-aime-ii-5",
      answer: "190",
      solution: String.raw`__The ratio.__ With $R$ red and $B$ blue, both at least $7$, $p_4$ and $p_5$ are positive. By {{ref:ratio}},
$$\frac{p_5}{p_4}=\frac{(R-4)\cdot3}{5\,(B-2)},$$
so they are equal exactly when $3(R-4)=5(B-2)$.

__The solutions.__ Then $5\mid R-4$: $R=4+5k$ and $B=2+3k$. The condition $B\ge7$ gives $k\ge2$ (and then $R\ge14$), so $n=R+B=6+8k$ takes the values $22,30,38,46,54,\dots$. The five least add up to $\boxed{190}$.`
    },
    "c-ends": {
      kind: "checkpoint",
      answer: "14",
      q: String.raw`In {{ref:e-aime26}}, drop the condition "at least $7$ marbles of each color" but keep $n\ge7$. What is the least $n$ for which the probabilities of exactly $4$ and exactly $5$ red are equal and positive?`,
      solution: String.raw`The equation still gives $R=4+5k$, $B=2+3k$, but now $k=0$ and $k=1$ need checking. For $k=0$ there are only $6$ marbles, fewer than $7$. For $k=1$, $R=9$ and $B=5$: exactly $4$ red needs $3$ blue and exactly $5$ red needs $2$, and both are available, so both probabilities are positive and equal. The least is $n=\boxed{14}$.`
    },
    "e-pond": {
      kind: "example",
      title: "How many fish",
      answer: String.raw`$99$ and $100$`,
      problem: String.raw`A pond holds $N$ fish. Twenty are caught, tagged and released. Later $15$ are caught, and $3$ of them are tagged. Which values of $N$ make this result most likely?`,
      solution: String.raw`__Feasibility.__ The catch had $12$ untagged fish, so $N\ge20+12=32$.

__The ratio in $N$.__ The probability of the catch is $L(N)=\frac{\binom{20}3\binom{N-20}{12}}{\binom N{15}}$. For $N\ge33$,
$$\frac{L(N)}{L(N-1)}=\frac{(N-20)(N-15)}{N(N-32)},$$
and this is at least $1$ exactly when $(N-20)(N-15)\ge N(N-32)$, that is, $300\ge3N$, or $N\le100$. So $L$ rises up to $N=100$, with $L(100)=L(99)$, and falls after it. The most likely sizes are $\boxed{99\text{ and }100}$.`
    },
    "c-mode": {
      kind: "checkpoint",
      answer: "4",
      q: String.raw`An urn holds $10$ red and $5$ blue balls, and $6$ are drawn without replacement. What is the most likely number of red?`,
      solution: String.raw`$\frac{11\cdot7}{17}=\frac{77}{17}$, between $4$ and $5$, so the mode is $\boxed4$.`
    },
    "p-tie": {
      kind: "practice",
      title: "A tie for the mode",
      answer: "14",
      problem: String.raw`An urn holds $5$ red balls and some blue ones, and $6$ are drawn without replacement. Exactly $1$ red and exactly $2$ red are equally likely, and both are possible. How many blue balls are there?`,
      solution: String.raw`By {{ref:ratio}} with $k=1$, $K=5$, $n=6$: the tie means $2(N+2)=6\cdot7$, so $N=19$ and there are $\boxed{14}$ blue. Check: $5\binom{14}5=10\binom{14}4=10{,}010$.`
    },
    "p-pond": {
      kind: "practice",
      title: "A smaller pond",
      answer: "17",
      problem: String.raw`Twelve fish in a pond of $N$ are tagged. Later $10$ are caught, and $7$ of them are tagged. Which $N$ makes this most likely?`,
      solution: String.raw`The catch had $3$ untagged fish, so $N\ge15$. As in {{ref:e-pond}}, $\frac{L(N)}{L(N-1)}=\frac{(N-12)(N-10)}{N(N-15)}\ge1$ exactly when $120\ge7N$, that is, $N\le17$. So $L$ is largest at $N=\boxed{17}$, with no tie since $\frac{120}7$ is not a whole number.`
    },
    "p-boxes": {
      kind: "practice",
      slug: "2000-aime-i-5",
      answer: "26",
      solution: String.raw`__The sizes.__ Let the boxes hold $a$ and $b$ marbles, $a+b=25$, with $x$ and $y$ black. Then $\frac{xy}{ab}=\frac{27}{50}$, so $50xy=27ab$ and $50\mid ab$. With $a+b=25$ this leaves $\{a,b\}=\{5,20\}$ or $\{10,15\}$.

__The colors.__ For $5$ and $20$: $xy=54$ with $x\le5$, $y\le20$, so $x=3$, $y=18$, and both white has probability $\frac25\cdot\frac2{20}=\frac1{25}$. For $10$ and $15$: $xy=81$ with $x\le10$, $y\le15$, so $x=y=9$, and the probability is $\frac1{10}\cdot\frac6{15}=\frac1{25}$ again. So $\frac mn=\frac1{25}$ and $m+n=\boxed{26}$.`
    },
    "e-kth": {
      kind: "example",
      title: "The middle of three",
      answer: "1/6",
      problem: String.raw`Three different numbers are chosen at random from $1,\dots,10$. What is the probability that the middle one is $5$, and what is its expected value?`,
      solution: String.raw`By {{ref:kth}} with $j=3$, $k=2$, $m=5$: one number below $5$ and one above, so $P=\frac{4\cdot5}{\binom{10}3}=\frac{20}{120}=\boxed{\frac16}$. The expected middle value is $\frac{2\cdot11}4=\frac{11}2$, as symmetry about $\frac{11}2$ also shows.`
    },
    "c-max": {
      kind: "checkpoint",
      answer: "84/5",
      q: String.raw`Four different numbers are chosen at random from $1,\dots,20$. What is the expected value of the largest?`,
      solution: String.raw`$E[x_4]=\frac{4\cdot21}5=\boxed{\frac{84}5}$.`
    },
    "e-dice": {
      kind: "example",
      title: "The largest of three dice",
      answer: "37/216",
      problem: String.raw`Three fair dice are rolled. What is the probability that the largest number shown is $4$?`,
      solution: String.raw`Ties make "exactly one die shows $4$" the wrong event. Count instead: all three dice are at most $4$ in $4^3$ ways and at most $3$ in $3^3$ ways, so the largest is exactly $4$ in $64-27=37$ of the $216$ outcomes: $\boxed{\frac{37}{216}}$.`
    },
    "e-gimy": {
      kind: "example",
      slug: "2025-girls-in-math-at-yale-individual-9",
      answer: "87",
      solution: String.raw`__Ranks.__ Mix Alice's $12$ numbers and Bob's original $13$; all orders of the $25$ owners by rank are equally likely. The minimum of Bob's dataset is the second smallest of his $13$ numbers.

__The complement.__ Bob is wrong exactly when his second smallest is below Alice's smallest, that is, when the two smallest of all $25$ numbers are both his: probability $\frac{13}{25}\cdot\frac{12}{24}=\frac{13}{50}$. So he is right with probability $\frac{37}{50}$, and $a+b=\boxed{87}$.`
    },
    "p-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-computer-science-7",
      answer: "101/100",
      solution: String.raw`Scale to $[0,1]$: the largest of $100$ uniform numbers has mean $\frac{100}{101}$ by the gap argument after {{ref:kth}}. So $E[\max X_i]=\frac{100}{101}T$, and $\alpha=\boxed{\frac{101}{100}}$.`
    },
    "p-chmmc18": {
      kind: "practice",
      slug: "2018-chmmc-individual-13",
      answer: "16/429",
      solution: String.raw`The intervals share a point exactly when every left endpoint lies below every right endpoint, that is, when each pair $\{a_{2k-1},a_{2k}\}$ has one point among the $7$ smallest of the $14$ and one among the $7$ largest. All orders of the $14$ points are equally likely. Choose which point of each pair is low ($2^7$ ways), and order the low and the high points ($7!$ ways each):
$$P=\frac{2^7\cdot7!\cdot7!}{14!}=\frac{2^7}{\binom{14}7}=\frac{128}{3{,}432}=\boxed{\frac{16}{429}}.$$`
    },
    "p-second": {
      kind: "practice",
      title: "The second smallest",
      answer: "149/198",
      problem: String.raw`Five different numbers are chosen at random from $1,\dots,12$. What is the probability that the second smallest is at most $5$?`,
      solution: String.raw`The event $x_2\le5$ fails exactly when at most one chosen number is at most $5$: $\binom75+5\binom74=21+175=196$ of the $\binom{12}5=792$ subsets. So $P=1-\frac{196}{792}=\frac{596}{792}=\boxed{\frac{149}{198}}$.`
    },
    "e-stick": {
      kind: "example",
      title: "A stick broken twice",
      answer: "1/4",
      problem: String.raw`A stick of length $1$ is broken at two independent uniformly random points. What is the probability that the three pieces form a triangle?`,
      solution: String.raw`With break points $u<v$, the pieces $u$, $v-u$, $1-v$ form a triangle when each is less than $\frac12$: $u<\frac12$, $v>\frac12$, $v-u<\frac12$. By {{ref:fold}}, $(u,v)$ is uniform on the triangle $0\le u\le v\le1$, and these conditions cut out the triangle with corners $(0,\frac12)$, $(\frac12,\frac12)$, $(\frac12,1)$, of area $\frac18$ ({{ref:fig:fold}}). The probability is twice that: $\boxed{\frac14}$.

{{fig:fold}}`
    },
    "e-nested": {
      kind: "example",
      title: "A number inside a random interval",
      answer: String.raw`$\frac{1+\ln2}2$`,
      problem: String.raw`A number $X$ is chosen uniformly in $[0,1]$, and then $Y$ uniformly in $[0,X]$. What is the probability that $Y\le\frac12$?`,
      solution: String.raw`Condition on $X$. If $X\le\frac12$, then surely $Y\le\frac12$. If $X=x>\frac12$, then $P(Y\le\frac12\mid X=x)=\frac1{2x}$. Cut $[\frac12,1]$ into thin strips. A strip of width $w$ at $x$ contributes about $w\cdot\frac1{2x}$, and as the strips get thinner their total becomes the area under the curve $y=\frac1{2x}$ from $\frac12$ to $1$. We quote one fact from calculus: the area under $y=\frac1x$ from $a$ to $b$ is $\ln\frac ba$, for $0<a<b$. Here it is $\ln2$, and half of it is ours. So
$$P=\frac12+\frac{\ln2}2=\boxed{\frac{1+\ln2}2}.$$
The point $(X,Y)$ lies in the same triangle as in {{ref:e-stick}}, but the answer is not an area: the region $y\le\frac12$ covers $\frac34$ of the triangle's area, while $\frac{1+\ln2}2\approx0.85$ ({{ref:fig:nested}}).

{{fig:nested}}`
    },
    "c-grid": {
      kind: "checkpoint",
      answer: "25/48",
      q: String.raw`A number $a$ is chosen uniformly from $\{1,2,3,4\}$, and then $b$ uniformly from $\{1,\dots,a\}$. What is the probability that $b=1$?`,
      solution: String.raw`$P=\frac14\left(1+\frac12+\frac13+\frac14\right)=\frac14\cdot\frac{25}{12}=\boxed{\frac{25}{48}}$, not the $\frac4{10}$ that counting the $10$ pairs would give.`
    },
    "p-lehigh12": {
      kind: "practice",
      slug: "2012-lehigh-math-contest-34",
      answer: "1/3",
      solution: String.raw`The ratio $r=\frac{y-x}{y+x}$ lies between $-1$ and $1$, so the nearest integer is odd exactly when $|r|>\frac12$. Now $r>\frac12$ means $y>3x$, and $r<-\frac12$ means $x>3y$. Each is a triangle of area $\frac16$ in the unit square ({{ref:fig:lehigh}}), so the probability is $\boxed{\frac13}$.

{{fig:lehigh}}`
    },
    "p-chmmc17": {
      kind: "practice",
      slug: "2017-chmmc-individual-14",
      answer: "125/576",
      solution: String.raw`Cut the line at the integers. Then $x_i$ falls in one of the cells $1,\dots,i$ with equal chance, cell $c$ being the interval from $c-1$ to $c$, so each of the $1\cdot2\cdot3\cdot4=24$ lists of cells $(c_1,c_2,c_3,c_4)$ has probability $\frac1{24}$.

The order $x_1<x_2<x_3<x_4$ needs $c_1\le c_2\le c_3\le c_4$. Numbers in different cells are then in order. If $m$ of the numbers share a cell, they are uniform in it, so they are in the right order with probability $\frac1{m!}$. There are $14$ such lists, and we sort them by how many numbers share a cell:

| Lists | Number | Chance of the right order |
|---|---|---|
| $1111$ | $1$ | $\frac1{24}$ |
| $1112$, $1113$, $1114$, $1222$ | $4$ | $\frac16$ |
| $1122$, $1133$ | $2$ | $\frac14$ |
| $1123$, $1124$, $1134$, $1223$, $1224$, $1233$ | $6$ | $\frac12$ |
| $1234$ | $1$ | $1$ |

The chances add to $\frac1{24}+\frac46+\frac24+\frac62+1=\frac{125}{24}$. The probability is $\frac1{24}\cdot\frac{125}{24}=\boxed{\frac{125}{576}}$.`
    },
    "p-aime17": {
      kind: "practice",
      slug: "2017-aime-i-6",
      answer: "48",
      solution: String.raw`The triangle's vertices cut the circle into arcs of $2x$, $2x$ and $360-4x$ degrees ({{ref:fig:chord}}). A chord misses the triangle exactly when both endpoints lie on the same arc. With $t=\frac x{180}$, the arcs are the fractions $t$, $t$, $1-2t$ of the circle, so
$$2t^2+(1-2t)^2=1-\frac{14}{25}=\frac{11}{25},$$
that is, $75t^2-50t+7=0$, with roots $t=\frac15$ and $t=\frac7{15}$. So $x=36$ or $x=84$, and the difference is $\boxed{48}$.

{{fig:chord}}`
    },
    "e-socks": {
      kind: "example",
      slug: "2015-aime-i-5",
      answer: "341",
      solution: String.raw`__Monday.__ Two socks of different colors: $1-\frac5{45}=\frac89$. Now $8$ socks remain: $2$ single socks and $3$ pairs.

__Tuesday, by weight.__ Of the $28$ choices, $3$ match. The other $25$ leave different Wednesdays, so keep them apart: the two singles ($1$ choice) leave $3$ pairs; a single and a sock from a pair ($2\cdot6=12$) leave $2$ pairs; socks from two different pairs ($12$) leave $1$ pair. Six socks remain each time, and Wednesday matches with probability $\frac{\text{pairs}}{15}$.

__Divide at the end.__ By {{ref:hist}}, the probability is
$$\frac89\cdot\frac{1\cdot3+12\cdot2+12\cdot1}{28\cdot15}=\frac89\cdot\frac{39}{420}=\frac{26}{315},$$
and $m+n=\boxed{341}$.`
    },
    "e-pumac": {
      kind: "example",
      slug: "2021-pumac-division-a-combinatorics-5",
      answer: "701",
      solution: String.raw`__Weights.__ Let $q=\frac{99}{100}$. Alice plays exactly $a$ times with probability $q^{a-1}\frac1{100}$, and Bob exactly $2a$ times with probability $q^{2a-1}\frac1{100}$. So the history "Alice $a$, Bob $2a$" has weight proportional to $q^{3a}$.

__Divide at the end.__ By {{ref:hist}}, given the record, $P(A=a)$ is proportional to $(q^3)^a$: a geometric distribution with ratio $q^3$, whose mean is $\frac1{1-q^3}$. Here $1-q^3=\frac{29{,}701}{10^6}$, so $E[A]=\frac{1{,}000{,}000}{29{,}701}$, already in lowest terms, and $a+b=1{,}029{,}701$ leaves $\boxed{701}$.`
    },
    "c-told": {
      kind: "checkpoint",
      answer: "9/10",
      q: String.raw`Five fair coins are flipped in a row, and you are told that exactly $3$ came up heads. What is the probability that some two neighboring coins are both heads?`,
      solution: String.raw`The $\binom53=10$ placements of the heads are equally likely given the record, and only $HTHTH$ has no two heads together. So $P=\boxed{\frac9{10}}$.`
    },
    "e-overlap": {
      kind: "example",
      title: "Waiting for HH and for HT",
      answer: "6",
      problem: String.raw`A fair coin is flipped until two heads in a row appear. What is the expected number of flips?`,
      solution: String.raw`__States.__ Let $e_0$ be the expected number of further flips with no useful progress, and $e_1$ after a head. A tail sends us back to the start, a head moves forward:
$$e_0=1+\tfrac12e_1+\tfrac12e_0,\qquad e_1=1+\tfrac12\cdot0+\tfrac12e_0.$$
So $e_0=2+e_1$ and $e_1=1+\frac12e_0$, giving $e_0=\boxed6$.

__Compare $HT$.__ After a head, a tail completes $HT$ and a head keeps the progress: $f_1=1+\frac12f_1$, so $f_1=2$, and $f_0=1+\frac12f_1+\frac12f_0$ gives $f_0=4$. Both patterns appear equally often in a fixed number of flips, yet the waits differ, because a miss on $HH$ throws away the head.`
    },
    "c-ht": {
      kind: "checkpoint",
      answer: "14",
      q: String.raw`What is the expected number of flips of a fair coin until three heads in a row appear?`,
      solution: String.raw`With $e_k$ the expected further flips after $k$ heads in a row: $e_2=1+\frac12e_0$, $e_1=1+\frac12e_2+\frac12e_0$, $e_0=1+\frac12e_1+\frac12e_0$. Then $e_0=2+e_1$, $e_1=\frac32+\frac34e_0$, so $e_0=\frac72+\frac34e_0$ and $e_0=\boxed{14}$.`
    },
    "p-aime95": {
      kind: "practice",
      slug: "1995-aime-15",
      prompt: "Enter $m+n$.",
      answer: "37",
      solution: String.raw`Let $h$ be the probability that the five heads come first when the last flip was a head that began a new run, and $t$ the same when the last flip was a tail that began a new run.

After a first head, the next four flips are all heads with probability $\frac1{16}$, and the run of five is complete. Otherwise a tail comes first, and it begins a run of tails. So $h=\frac1{16}+\frac{15}{16}t$.

After a first tail, the next flip is a tail with probability $\frac12$, which loses, or a head that begins a new run. So $t=\frac12h$.

Then $h=\frac1{16}+\frac{15}{32}h$, which gives $h=\frac2{17}$ and $t=\frac1{17}$. The first flip is a head or a tail with probability $\frac12$ each, so
$$p=\frac12\left(\frac2{17}+\frac1{17}\right)=\frac3{34},$$
and $m+n=\boxed{37}$.`
    },
    "p-race": {
      kind: "practice",
      title: "HH or TH first",
      answer: "1/4",
      problem: String.raw`A fair coin is flipped until $HH$ or $TH$ appears. What is the probability that $HH$ comes first?`,
      solution: String.raw`If the first two flips are $HH$, it wins. Otherwise a tail appears before any $HH$, and from then on the first head completes $TH$. So $HH$ wins only on $HH$ at the start: $\boxed{\frac14}$.`
    },
    "p-three": {
      kind: "practice",
      title: "A coin chosen from two",
      answer: "8/9",
      problem: String.raw`One coin is fair and the other has two heads. A coin is chosen at random and flipped three times, giving three heads. What is the probability that it is the two-headed coin?`,
      solution: String.raw`$P=\dfrac{\frac12\cdot1}{\frac12\cdot1+\frac12\cdot\frac18}=\boxed{\frac89}$.`
    },
    "r-mode": {
      kind: "practice",
      title: "The most likely draw",
      answer: "3",
      problem: String.raw`An urn holds $6$ red and $9$ blue balls, and $8$ are drawn without replacement. What is the most likely number of red?`,
      solution: String.raw`By {{ref:ratio}}, $\frac{7\cdot9}{17}=\frac{63}{17}$ lies between $3$ and $4$, so the mode is $\boxed3$.`
    },
    "r-kth": {
      kind: "practice",
      title: "The smallest of three",
      answer: "5/2",
      problem: String.raw`Three different numbers are chosen at random from $1,\dots,9$. What is the expected value of the smallest?`,
      solution: String.raw`By {{ref:kth}}, $E[x_1]=\frac{1\cdot10}4=\boxed{\frac52}$.`
    },
    "r-dice": {
      kind: "practice",
      title: "The smallest of four dice",
      answer: "175/1296",
      problem: String.raw`Four fair dice are rolled. What is the probability that the smallest number shown is $3$?`,
      solution: String.raw`All four are at least $3$ in $4^4=256$ ways and at least $4$ in $3^4=81$ ways, so the smallest is exactly $3$ in $175$ of the $1{,}296$ outcomes: $\boxed{\frac{175}{1{,}296}}$.`
    },
    "r-report": {
      kind: "practice",
      title: "A reporter who looks at two",
      answer: "1/2",
      problem: String.raw`In {{ref:e-open}}, the inspector takes two objects at random and reports that exactly one of them is marked. What is the probability that the box is $B$?`,
      solution: String.raw`From $A$: one marked and one unmarked in $1\cdot3$ of the $6$ pairs, likelihood $\frac12$. From $B$: $3\cdot1$ of $6$, likelihood $\frac12$. The likelihoods are equal, the report cancels, and $P(B)=\boxed{\frac12}$.`
    },
    "r-wait": {
      kind: "practice",
      title: "Waiting for HTH",
      answer: "10",
      problem: String.raw`What is the expected number of flips of a fair coin until $HTH$ appears?`,
      solution: String.raw`Track the longest final stretch of the flips that is a beginning of $HTH$. From nothing: $e_0=1+\frac12e_1+\frac12e_0$. After $H$: a head keeps $H$, a tail gives $HT$: $e_1=1+\frac12e_1+\frac12e_2$. After $HT$: a head finishes, a tail loses everything: $e_2=1+\frac12e_0$. Then $e_0=2+e_1$, $e_1=2+e_2=3+\frac12e_0$, so $e_0=5+\frac12e_0$ and $e_0=\boxed{10}$.`
    },
    "r-smt": {
      kind: "practice",
      slug: "2020-smt-discrete-6",
      answer: "19/116",
      solution: String.raw`Read the eating order backwards. Milk runs out first and dark second exactly when, in the reversed order, white appears first among the three kinds and dark appears before milk. The reversed order is a uniform order of the bars, so the first bar is white with probability $\frac{19}{48}$, and the first of the remaining dark and milk bars is dark with probability $\frac{12}{29}$. The answer is $\frac{19}{48}\cdot\frac{12}{29}=\boxed{\frac{19}{116}}$.`
    },
    "h-aime26": {
      kind: "practice",
      slug: "2026-aime-i-9",
      answer: "29",
      hints: [String.raw`In terms of the six rolls, when is the sticker $2$ still visible at the end? Which histories form the new sample space?`],
      solution: String.raw`__The record.__ Let the rolls be $r_1,\dots,r_6$. Sticker $6$ is always visible. Sticker $2$ is visible exactly when $r_3,r_4,r_5,r_6\ne r_2$, and sticker $4$ when $r_5,r_6\ne r_4$. Counting choices in order: $6\cdot6\cdot5\cdot5\cdot4\cdot4=14{,}400$ histories ($r_4\ne r_2$, and $r_5,r_6$ avoid both).

__The event.__ Exactly one blank face means exactly five different faces: exactly one pair $i<j$ with $r_i=r_j$, all else distinct. The record forbids $i=2$ and $i=4$, so the pair is one of $(1,j)$ for $j=2,\dots,6$, $(3,j)$ for $j=4,5,6$, or $(5,6)$: $9$ pairs, each with $6\cdot5\cdot4\cdot3\cdot2=720$ histories.

__Divide at the end.__ $p=\frac{9\cdot720}{14{,}400}=\frac9{20}$, and $m+n=\boxed{29}$.`
    },
    "h-aime17": {
      kind: "practice",
      slug: "2017-aime-ii-9",
      answer: "13",
      hints: [String.raw`In a $7\times7$ grid of the cards, rows for colors and columns for numbers, eight cells meet every row and every column. What does that force?`],
      solution: String.raw`__Shapes.__ As cells of a $7\times7$ grid, $8$ cells meeting every row and column put two cells in exactly one row and two in exactly one column. A card can be discarded exactly when its row and its column both hold two cards, that is, when the doubled row and the doubled column meet at a chosen cell.

__Count both shapes.__ Meeting: choose the shared cell ($49$), the other cell in its row ($6$) and in its column ($6$), and match the other $5$ rows with the other $5$ columns ($120$): $211{,}680$. Not meeting: choose the doubled row and column ($7\cdot7$), the two cells of the row away from that column ($\binom62$) and of the column away from that row ($\binom62$), and match the remaining $4$ rows and $4$ columns ($24$): $264{,}600$.

__Divide at the end.__ $\frac{211{,}680}{211{,}680+264{,}600}=\frac49$, and $p+q=\boxed{13}$.`
    },
    "h-hmmt19": {
      kind: "practice",
      slug: "2019-hmmt-february-combinatorics-7",
      answer: "1513/2017",
      hints: [String.raw`What is the probability of one particular sequence of votes in which Alice gets $k$ of the $2016$ votes, and does it depend on the order?`],
      solution: String.raw`__One history.__ Track Alice's and Celia's votes, starting at $2$ and $1$. A sequence in which Alice gets $k$ of the $2016$ new votes multiplies, in some order, the numerators $2,3,\dots,k+1$ for her votes and $1,2,\dots,2016-k$ for Celia's, over the denominators $3,4,\dots,2018$. So every such sequence has weight $\frac{(k+1)!\,(2016-k)!}{2018!/2}$.

__Weights of $k$.__ Multiplying by $\binom{2016}k$, Alice gets exactly $k$ votes with probability $\frac{2(k+1)}{2017\cdot2018}$.

__The event.__ Alice wins when $2+k>1+2016-k$, that is, $k\ge1008$:
$$\sum_{k=1008}^{2016}\frac{2(k+1)}{2017\cdot2018}=\frac{2\cdot1513\cdot1009}{2017\cdot2018}=\boxed{\frac{1513}{2017}}.$$`
    }
  },
  review: { title: "Review Problems", items: ["r-report", "r-mode", "r-kth", "r-dice", "r-wait", "r-smt"] },
  challenge: { title: "Challenge Problems", items: ["h-aime26", "h-aime17", "h-hmmt19"] },
  marks: { hard: ["h-aime17", "h-hmmt19"] }
};
