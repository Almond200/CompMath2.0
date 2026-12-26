// Combinatorics & Probability III · curriculum/packets/C3.5.md and tools/curriculum/verify/c3_05.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.5"] = {
  title: "Advanced Recurrences, State Models and Transfer Matrices",
  opening: {
    body: String.raw`Chapters C2.5 and C2.6 built recurrences from states: enough information about the past to decide what may come next, merged when two states behave alike, and on a ring counted by the trace of a matrix. This chapter asks what a state model must remember when the count carries a weight, when the history closes up on itself, and when two states are merged into one.

{{item:e-open}}

{{item:c-open}}

A merger that is harmless for open words can destroy information that a ring needs. Section 1 states exactly when a merger is allowed, Section 2 builds recurrences by a canonical cut, Section 3 counts rings, and Section 4 measures what a symmetric merger loses. Section 5 carries two statistics at once, Section 6 (optional) carries a digit, and Section 7 counts occurrences of a pattern that may overlap itself.

### What you need

- Recurrences for tilings and colorings, and counting point by point (C2.5.1 to C2.5.3).
- States, merged states and forbidden words (C2.6.1 to C2.6.3); transfer matrices (C2.6.6).
- Matrix powers (A2.21.5) and solving linear recurrences (A2.10).
- What a partial filling remembers (C3.1.2).`
  },
  sections: {
    "C3.5.1": {
      body: String.raw`### Weighted state models

A __state model__ has a finite set of states, a starting weight $u_s$ and a final weight $v_s$ for each state, and a weight $w(s,t)$ for each step from $s$ to $t$; a weight may be a number or a polynomial in a marker $q$ that records an event completed by the step. A history is a sequence of states $s_0,s_1,\dots,s_n$, with weight $u_{s_0}w(s_0,s_1)\cdots w(s_{n-1},s_n)v_{s_n}$. With $A$ the matrix of the $w(s,t)$, the total weight of the histories of length $n$ is $u^{\mathsf T}A^nv$.

The model is __sufficient__ for a family of objects if each object corresponds to exactly one history and its weight is the weight of the history: the state must determine which next steps are allowed and what each one completes.

:::theorem lump | Merging states
Partition the states into classes. Suppose that for any two states $s,s'$ in the same class and every class $C$,
$$\sum_{t\in C}w(s,t)=\sum_{t\in C}w(s',t),$$
and that $v_s=v_{s'}$. Then the merged model, whose states are the classes, with $w(C',C)$ the common value of $\sum_{t\in C}w(s,t)$ for $s\in C'$, starting weight $u_{C'}=\sum_{s\in C'}u_s$ and final weight $v_{C'}$ the common $v_s$, has the same total weight $u^{\mathsf T}A^nv$ for every $n$.
:::

__Proof.__ Let $x^{(n)}$ be the row vector $u^{\mathsf T}A^n$, the total weight of histories of length $n$ ending at each state. Its class sums $X^{(n)}_C=\sum_{t\in C}x^{(n)}_t$ satisfy
$$X^{(n+1)}_C=\sum_sx^{(n)}_s\sum_{t\in C}w(s,t)=\sum_{C'}X^{(n)}_{C'}\,w(C',C),$$
because the inner sum depends only on the class $C'$ of $s$. So the class sums evolve by the merged matrix, from the merged starting weights, and the final weights, being constant on classes, give the same total. $\square$

The theorem says nothing about histories that must return to where they started: the merged model has forgotten which state in the class a history began in. That is what went wrong in {{ref:e-open}}. A merger can also be valid for plain counts ($q=1$) and invalid for a statistic, as the next example shows.

{{item:e-stat}}

{{item:c-merge}}

### Practice

{{item:p-pumac23}}

{{item:p-noab}}

{{item:p-aime05}}`
    },
    "C3.5.2": {
      body: String.raw`### Recurrences by a canonical cut

A recurrence comes from cutting each object into a first (or last) block and the rest. It is correct only if every object has exactly one such cut. The safest cuts are defined by a first event: the first return to a level, the first point that is matched, the first column where a tiling has a straight edge.

:::lemma cut | Cutting at a first event
Suppose every object of size $n\ge1$ has a well-defined first position at which a given event happens, and removing the part up to that position leaves an object of the same family. Then the objects correspond to the pairs (first block, rest), and the count is $f_n=\sum_kb_kf_{n-k}$, where $b_k$ counts the first blocks of size $k$ and $f_0=1$ counts the empty object.
:::

__Proof.__ The first position is unique by definition, so each object gives one pair; conversely, a first block followed by any object of the family is an object whose first event is at the end of that block, provided the block itself contains no earlier such event, which is how the $b_k$ are counted. $\square$

The empty object counts $1$, not $0$: it is the rest when the first block is the whole object. Two blocks may need to be tracked at once, giving coupled recurrences; and when the information supplied is about the end of the object, processing it in reverse can turn a hard condition into a first event. A forbidden first step changes only the initial values.

{{item:e-hmmt08}}

{{item:e-tromino}}

{{fig:tromino}}

{{item:c-forbid}}

### Practice

{{item:p-smt22}}

{{item:p-hmmt17}}

{{item:p-hmmt14}}`
    },
    "C3.5.3": {
      body: String.raw`### Rings and the trace

On a ring there is no first position. A rooted cyclic word (positions $1,\dots,n$ with $n$ next to $1$) corresponds to a closed history $s_0,s_1,\dots,s_n=s_0$, and the closed histories are counted by $\operatorname{tr}A^n=\sum_s(A^n)_{ss}$.

:::theorem trace | Counting rings by the trace
Suppose each rooted cyclic word is read by the model as a closed history, and let $m(w)$ be the number of closed histories that read $w$. Then $\operatorname{tr}A^n=\sum_wm(w)$. In particular $\operatorname{tr}A^n$ counts the rooted cyclic words when every word has exactly one consistent hidden starting state.
:::

__Proof.__ A closed history of length $n$ is a term of $\sum_s(A^n)_{ss}$, and each one reads exactly one word. $\square$

The danger is a word that two different closed histories read. Usually the state can be reconstructed from the word: the state at position $1$ is determined by the last few letters before it, read around the ring. A word that never shows the information the state records, such as a constant word read by a state that counts the length of the current run, is read several times. Count those words separately and correct. A pattern longer than one period is read by wrapping around the ring as many times as needed, so the problem must say how the wrapping is done.

{{item:e-aime16}}

{{fig:ring6}}

{{item:e-runs}}

{{item:c-wrap}}

### Practice

{{item:p-ring}}

{{item:p-lucas}}

{{item:p-own-lucasp}}`
    },
    "C3.5.4": {
      body: String.raw`### Symmetric states and lost modes

When two states are interchangeable, the transfer matrix has the form $\begin{pmatrix}a&b\\b&a\end{pmatrix}$, and it is easiest to follow the sum and the difference of the two coordinates (A2.21.5).

:::theorem modes | Equal and opposite modes
Let $A=\begin{pmatrix}a&b\\b&a\end{pmatrix}$. Then
1. $A^n=\frac12\begin{pmatrix}(a+b)^n+(a-b)^n&(a+b)^n-(a-b)^n\\(a+b)^n-(a-b)^n&(a+b)^n+(a-b)^n\end{pmatrix}$;
2. the open histories from a prescribed start total $(a+b)^n$;
3. the closed histories from a prescribed start number $\frac12\bigl((a+b)^n+(a-b)^n\bigr)$, and over both starts $(a+b)^n+(a-b)^n$.

More generally, for $k$ interchangeable states with weight $a$ on each loop and $b$ between any two, the closed histories over all starts number $(a+(k-1)b)^n+(k-1)(a-b)^n$.
:::

__Proof.__ If $x=(x_1,x_2)$ then $xA=(ax_1+bx_2,bx_1+ax_2)$, so $x_1+x_2$ is multiplied by $a+b$ and $x_1-x_2$ by $a-b$. Starting from $(1,0)$, after $n$ steps the sum is $(a+b)^n$ and the difference $(a-b)^n$, which gives the first row; the second is symmetric. Parts 2 and 3 read off the row sum, the diagonal entry and the trace. For $k$ states the same argument applies to the sum of all coordinates (multiplied by $a+(k-1)b$) and to each difference $x_i-x_1$ (multiplied by $a-b$); the trace is the sum of the multipliers, each to the power $n$, counted with multiplicity. $\square$

Merging the two states gives one state with weight $a+b$. It counts open histories correctly, by {{ref:lump}}, but for closed histories it gives $(a+b)^n$ and loses the difference mode $(a-b)^n$ entirely.

{{item:e-stress}}

{{item:c-loopless}}

{{item:e-aime85}}

### Practice

{{item:p-k5}}

{{item:p-hmmt13}}

{{item:p-bmt26}}`
    },
    "C3.5.5": {
      body: String.raw`### Two statistics and a budget

To track two statistics, give each step a weight $x^iy^j$, where the step adds $i$ to the first and $j$ to the second. Products of weights add exponents, so the coefficient of $x^Iy^J$ in $u^{\mathsf T}A^nv$ counts the histories with totals $I$ and $J$.

:::theorem resource | Markers and pruning
1. In $u^{\mathsf T}A^nv$ with entries that are polynomials in $x$ and $y$, the coefficient of $x^Iy^J$ is the number of histories (with their weights) whose costs add up to $I$ and $J$.
2. If every step has nonnegative costs, a history whose running cost already exceeds a budget can never return within it, so all terms above the budget may be discarded after every step.
3. If some step has a negative cost (a refund), discarding a history when its running cost exceeds the budget may lose histories that end within the budget.
:::

__Proof.__ 1. Expanding the product, each history contributes the product of its step weights, which is $x$ to the total first cost times $y$ to the total second cost.

2. With nonnegative steps the running cost never decreases, so a history over budget stays over budget.

3. A refund can bring a history that was over budget back under it. $\square$

The same bookkeeping can be done with a table indexed by the state and both counters; the polynomial entries are that table written compactly.

{{item:e-aime23}}

{{item:c-refund}}

### Practice

{{item:p-smt11}}

{{item:p-budget}}

{{item:p-apart}}`
    },
    "C3.5.6": {
      body: String.raw`### Carries as states

Adding or doubling numbers digit by digit, from the units digit up, needs one piece of memory: the carry. The column rule is local: in base $10$, doubling a digit $d$ with incoming carry $c\in\{0,1\}$ writes $(2d+c)\bmod10$ and carries $1$ exactly when $d\ge5$.

:::theorem carry | Carry states
Reading the digits of $N$ from the units digit up, with the carry as the state, the digits of $2N$ are determined one at a time, and $2N$ has the same number of digits as $N$ exactly when the carry out of the leading digit is $0$, that is, when the leading digit of $N$ is at most $4$.
:::

__Proof.__ The column rule determines each output digit from the input digit and the incoming carry, and the outgoing carry from the input digit alone. An extra leading digit appears exactly when the last carry is $1$. $\square$

Reading from the leading digit down is also possible, but then the incoming carry is not yet known; it must be guessed and checked when the next digit arrives. The two directions describe the same set of numbers, and the units-first direction needs no guessing.

{{item:e-double}}

### Practice

{{item:p-hmmt08}}

{{item:p-digitsum}}

{{item:p-peacock}}`
    },
    "C3.5.7": {
      body: String.raw`### Counting occurrences of a pattern

To count occurrences of a word $P$ inside longer words, overlapping occurrences included, the state must remember how much of $P$ has just been read.

:::theorem pattern | Pattern states
Let $P$ have length $\ell$. For a word $w$, let the state after reading $w$ be the longest suffix of $w$ that is a prefix of $P$, of length between $0$ and $\ell-1$, except that after reading a complete occurrence of $P$ the state is the longest proper __border__ of $P$ (a proper prefix that is also a suffix). Mark each transition that completes $P$ with $x$. Then
1. the state after reading $w$ followed by a letter depends only on the state after $w$ and the letter;
2. the power of $x$ on the history of $w$ is the number of occurrences of $P$ in $w$, overlaps included.
:::

__Proof.__ 1. Let $s$ be the state after $w$ and $c$ the next letter. A nonempty suffix of $wc$ that is a prefix of $P$ has the form $uc$, where $u$ is a suffix of $w$ and a proper prefix of $P$. Every such $u$ is a suffix of $s$: before a match $s$ is the longest of them, and after a match the longest proper prefix of $P$ that ends $w$ is the longest proper border, which is $s$. So the longest suffix of $wc$ that begins $P$ is found from $s$ and $c$ alone. 2. An occurrence of $P$ ends at the new letter exactly when that longest suffix is $P$ itself, which the state detects and marks with $x$. Resetting to the longest border loses no suffix that could begin a later occurrence, by part 1, so overlapping occurrences are all found, and each is marked once, at its last letter. $\square$

A __borderless__ pattern such as $HHT$ cannot overlap itself: after a match the state returns to the empty word. A __self-overlapping__ pattern such as $HTH$ keeps its border $H$ after a match, so the next $TH$ completes another occurrence.

{{item:e-hth}}

{{item:c-border}}

{{item:e-ringpat}}

### Practice

{{item:p-smt25}}

{{item:p-nohth}}

{{item:p-twohh}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Sufficiency and merging.__ A state must determine the allowed steps and what each completes; states merge when every state in a class sends the same total weight into each class and has the same final weight. Merging preserves open totals, not returns.
- __Canonical cuts.__ A recurrence needs a unique cut, best defined by a first event; the empty object counts $1$; reverse processing and forbidden first steps change only the initial data.
- __Rings.__ The trace counts each rooted ring once per consistent hidden starting state; words that hide the state must be corrected.
- __Modes.__ Two interchangeable states move by $a+b$ (sum) and $a-b$ (difference); merging keeps the first and loses the second.
- __Markers and carries.__ Polynomial weights add costs; prune only without refunds. A carry is a state, and the final carry decides the length.
- __Patterns.__ The longest suffix that begins the pattern is the state; after a match keep the longest border, so overlaps are counted once each.

### Signals to look for

- Words or tilings built from left to right under a local rule: a state that decides the next steps, then merge the states with equal futures.
- A recurrence that may count an object twice: cut at a first event, so each object has exactly one cut.
- Arrangements around a ring: the trace of a power of the transfer matrix, checked against words that hide the state.
- Two interchangeable states: follow their sum and their difference.
- A budget or a second statistic: a marker for each, pruning only when no later step lowers a cost.
- Digits of a sum or a double, or a pattern whose occurrences overlap: the carry, or the longest suffix that begins the pattern, is the state.

### Where this goes next

Chapter C3.6 turns the recurrences of this chapter into generating functions and reads off their coefficients. Chapter C3.7 counts words up to rotation, where a shorter repeated block plays the role that the constant word played here.

### Reference cards

- [[transfer-matrix-method]] Counting by powers of a matrix of states.
- [[restricted-sequences]] Strings whose next symbol depends on the last few.
- [[recursive-counting]] Relating a count to smaller ones.
- [[walk-counting-dp]] Walk counts filled in one step at a time.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Two machines, one ring",
      answer: "12",
      problem: String.raw`Words in the letters $R$ and $B$ are weighted by $q^{c}$, where $c$ is the number of color changes. Machine 1 has the states $R$ and $B$, with weight $1$ for keeping the color and $q$ for changing it. Machine 2 has a single state with weight $1+q$ per step. Both give the total $2(1+q)^{n-1}$ for words of length $n$. Now consider rooted rings: words $w_1w_2w_3w_4$ in which $w_4$ is also next to $w_1$. How many of the $16$ rings have exactly $2$ color changes around the ring, and which machine's trace predicts it?`,
      solution: String.raw`__Directly.__ A ring has an even number of changes. Choose the $2$ of the $4$ adjacent pairs (including $w_4w_1$) that change, $\binom42=6$ ways, and the color of $w_1$, $2$ ways: $\boxed{12}$ rings.

__Machine 1.__ Its matrix is $\begin{pmatrix}1&q\\q&1\end{pmatrix}$, and the trace of its fourth power is $(1+q)^4+(1-q)^4$ (Section 4). The coefficient of $q^2$ is $6+6=12$, correct.

__Machine 2.__ Its trace is $(1+q)^4$, with coefficient $6$ for $q^2$: half the true count. Merging the two colors kept the open totals, but it forgot the color of $w_1$, which a ring must return to.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In {{ref:e-open}}, what does Machine 2 forget that the ring count needs?`,
      choices: [String.raw`The number of color changes so far`, String.raw`The length of the word`, String.raw`Which color the word started with`, String.raw`Nothing: the two traces agree`],
      solution: String.raw`(C). The single state still counts changes (each step carries $1+q$), so (A) is wrong, and (B) is kept by the number of steps. A ring must end in the color it started with, and the merged state cannot check that. (D) is false: the traces differ in every coefficient of an odd power of $q$ and in the even ones they are halved.`
    },
    "e-stat": {
      kind: "example",
      title: "A merger that a statistic breaks",
      answer: "90",
      problem: String.raw`How many words of length $5$ in the letters $a$, $b$, $c$ contain the block $ab$ exactly once?`,
      solution: String.raw`__The states.__ Mark each occurrence of $ab$ by $q$. The last letter is a sufficient state. From $a$, the next letter $b$ completes $ab$ (weight $q$) and $a$ or $c$ complete nothing; from $b$ or $c$ every next letter has weight $1$. So $b$ and $c$ send the same total weight into each class $\{a\}$, $\{b,c\}$: merge them into one state $o$, with $w(a,a)=1$, $w(a,o)=1+q$, $w(o,a)=1$, $w(o,o)=2$. Merging all three letters is not allowed: from $a$ the total weight is $2+q$, from $b$ it is $3$. For $q=1$ both are $3$, so the plain count would not notice.

__The table.__ After one letter the weights are $(a,o)=(1,2)$. Each step sends $(a,o)$ to $\bigl(a+o,\ (1+q)a+2o\bigr)$. The totals by the power of $q$ are $(8,1)$ for length $2$, $(21,6)$ for length $3$, $(55,25,1)$ for length $4$ and $(144,90,9)$ for length $5$. So $\boxed{90}$ words contain $ab$ exactly once; the totals $144+90+9=243=3^5$ check.`
    },
    "c-merge": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Words in $a$, $b$, $c$ are weighted by $q$ to the number of occurrences of $ba$, with the last letter as the state. Which merger satisfies {{ref:lump}}?`,
      choices: [String.raw`$\{a,b\}$ and $\{c\}$`, String.raw`$\{a,c\}$ and $\{b\}$`, String.raw`all three letters into one state`, String.raw`none: no two of the states may be merged`],
      solution: String.raw`(B). From $b$ the weights into $\{a,c\}$ total $q+1$ and into $\{b\}$ total $1$; from $a$ and from $c$ they total $2$ and $1$. So $a$ and $c$ agree with each other but not with $b$, which rules out (A) and (C), and (B) is a valid merger, so (D) is wrong.`
    },
    "p-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-b-combinatorics-1",
      answer: "40",
      solution: String.raw`Read the grid column by column. The state is the shading of the current column: empty, top, or bottom (both is not allowed). An empty column may follow anything; a top column may follow an empty or a bottom one, and similarly for a bottom column. With $(e,t,b)$ the numbers of shadings ending in each state, one column gives $(1,1,1)$, and each step sends $(e,t,b)$ to $(e+t+b,\ e+b,\ e+t)$: the totals for $1,2,3,4$ columns are $3,7,17,41$. Excluding the empty shading leaves $\boxed{40}$. {{ref:fig:pumac23}} shows one shading.

{{fig:pumac23}}`
    },
    "p-noab": {
      kind: "practice",
      answer: "2258",
      problem: String.raw`How many words of length $6$ in the letters $a$, $b$, $c$, $d$ have no $a$ next to a $b$, in either order?`,
      solution: String.raw`__Merge.__ The last letter is a sufficient state. After $a$ the next letter can be $a$, $c$ or $d$, and after $b$ it can be $b$, $c$ or $d$. So each of $a$ and $b$ has one step into $\{a,b\}$ and two into $\{c,d\}$. After $c$ or $d$ any letter can follow: two steps into each class. By {{ref:lump}} the classes $\{a,b\}$ and $\{c,d\}$ can serve as two merged states.

__Count.__ Let $X_n$ and $Y_n$ be the numbers of good words of length $n$ that end in $\{a,b\}$ and in $\{c,d\}$. Then $X_1=Y_1=2$ and
$$X_{n+1}=X_n+2Y_n,\qquad Y_{n+1}=2X_n+2Y_n.$$

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $X_n$ | $2$ | $6$ | $22$ | $78$ | $278$ | $990$ |
| $Y_n$ | $2$ | $8$ | $28$ | $100$ | $356$ | $1{,}268$ |

There are $990+1{,}268=\boxed{2{,}258}$ words.`
    },
    "p-aime05": {
      kind: "practice",
      slug: "2005-aime-i-13",
      answer: "83",
      solution: String.raw`__The state.__ The last move (east, north or diagonal) is a sufficient state: an east move may not be followed by a north move, nor north by east.

__Count by diagonals.__ A path with $d$ diagonal moves has $5-d$ east and $5-d$ north moves. The diagonal moves cut the path into $d+1$ gaps, and an east move next to a north move would be a right-angle turn, so each gap holds only east moves or only north moves. Choose $a$ gaps for the east moves and $b$ other gaps for the north moves, and split each kind into its gaps: $\binom{d+1}a\binom{d+1-a}b\binom{4-d}{a-1}\binom{4-d}{b-1}$ ways.

__The cases.__ $d=5$: $1$. $d=4$: one east and one north move in different gaps of $5$: $20$. $d=3$: two of each in $4$ gaps, $(a,b)=(1,1),(1,2),(2,1),(2,2)$ give $12+12+12+6=42$. $d=2$: three of each in $3$ gaps, $6+6+6=18$. $d=1$: four of each in $2$ gaps, $2$. $d=0$ is impossible. The total is $1+20+42+18+2=\boxed{83}$. {{ref:fig:aime05}} shows one path from the case $d=3$.

{{fig:aime05}}`
    },
    "e-hmmt08": {
      kind: "example",
      slug: "2008-hmmt-february-combinatorics-7",
      answer: "323",
      solution: String.raw`__The cut.__ Let $f_n$ count the configurations on $n$ points in order around the circle, $f_0=f_1=1$. Look at $P_1$. Either it is not matched, and the other $n-1$ points carry any configuration, or it is matched to $P_k$. In the second case no segment may cross $P_1P_k$, so the points strictly between carry a configuration of their own and the points after $P_k$ carry another. This cut is unique, by {{ref:cut}}, with the first point as the first event:
$$f_n=f_{n-1}+\sum_{k=2}^nf_{k-2}f_{n-k}.$$

__The values.__ $f_2=2$, $f_3=4$, $f_4=9$, $f_5=21$, $f_6=51$, $f_7=127$, and
$$\begin{aligned}f_8&=f_7+(f_0f_6+f_1f_5+f_2f_4+f_3f_3\\&\qquad+f_4f_2+f_5f_1+f_6f_0)\\&=127+51+21+18+16+18+21+51\\&=\boxed{323}.\end{aligned}$$ The empty configurations, $f_0=1$, are what make the terms with $k=2$ and $k=n$ right.`
    },
    "e-tromino": {
      kind: "example",
      title: "Dominoes and L-trominoes",
      answer: "53",
      problem: String.raw`In how many ways can a $2\times6$ rectangle be tiled by $1\times2$ dominoes (in either orientation) and L-shaped trominoes (in any of their four orientations)?`,
      solution: String.raw`__Two kinds of boundary.__ Let $f_n$ count the tilings of a $2\times n$ rectangle, and $g_n$ the tilings of a $2\times n$ rectangle with one extra cell sticking out on the right in the top row (by symmetry the bottom row gives the same count). Cut at the rightmost tile that covers the top right cell ({{ref:fig:tromino}}).

__The recurrences.__ A tiling of the rectangle ends with a vertical domino ($f_{n-1}$), two horizontal dominoes ($f_{n-2}$), or a tromino that leaves a jagged edge ($2g_{n-2}$, two orientations). A jagged shape ends with a horizontal domino in the protruding row ($g_{n-1}$) or a tromino that straightens the edge ($f_{n-1}$). So
$$f_n=f_{n-1}+f_{n-2}+2g_{n-2},\qquad g_n=g_{n-1}+f_{n-1},$$
with $f_0=1$, $f_1=1$, $g_0=0$, $g_1=1$.

__The values.__ $g_2=2$, $f_2=2$; $g_3=4$, $f_3=5$; $g_4=9$, $f_4=11$; $g_5=20$, $f_5=24$; $f_6=24+11+2\cdot9=\boxed{53}$.`
    },
    "c-forbid": {
      kind: "checkpoint",
      answer: "29",
      q: String.raw`In {{ref:e-tromino}}, how many tilings of the $2\times6$ rectangle do not begin with a vertical domino in the leftmost column?`,
      solution: String.raw`The tilings that begin with a vertical domino correspond to the tilings of the remaining $2\times5$ rectangle, $f_5=24$. So $53-24=\boxed{29}$; forbidding a first step changes only the first term.`
    },
    "p-smt22": {
      kind: "practice",
      slug: "2022-smt-discrete-6",
      answer: "1597",
      solution: String.raw`__Two choices, sometimes one.__ Given $a_{n-2},a_{n-1}$, the next term is $a_{n-1}+a_{n-2}$ or $a_{n-1}-a_{n-2}$, and the second is allowed only when it is positive, that is when $a_{n-1}>a_{n-2}$. Call a pair __rising__ if $a_{n-1}>a_{n-2}$ and __falling__ otherwise.

__States.__ After a rising pair both choices are allowed: the sum gives a rising pair, the difference a falling one. After a falling pair only the sum is allowed, and it gives a rising pair (since $a_{n-1}+a_{n-2}>a_{n-1}$). Starting from the falling pair $(1,1)$, with $r_k$ and $f_k$ the sequences of length $k$ ending rising or falling, $r_{k+1}=r_k+f_k$ and $f_{k+1}=r_k$: Fibonacci numbers, $r_2=0$, $f_2=1$, and the total for length $18$ is $F_{17}=\boxed{1{,}597}$.`
    },
    "p-hmmt17": {
      kind: "practice",
      slug: "2017-hmmt-february-combinatorics-4",
      answer: "167",
      solution: String.raw`From $1$ or $3$ Sam can go to $2$ or $4$, whichever of the two squares he is on, and from $2$ or $4$ he can go to $1$ or $3$. So the state is only the parity of the square. Let $a_n$ be the number of ways to collect a sum of $n$ when the next square is $2$ or $4$, and $b_n$ the number when the next square is $1$ or $3$. Cutting off the first step,
$$a_n=b_{n-2}+b_{n-4},\qquad b_n=a_{n-1}+a_{n-3},$$
with $a_0=b_0=1$ for stopping, and $0$ for a negative sum. He starts at $1$, so we want $a_{20}$.

Substitute the second rule into the first. For $n\ge5$,
$$a_n=a_{n-3}+2a_{n-5}+a_{n-7},$$
except that $b_0=1$ is a separate value. It enters only $a_2$ and $a_4$, so the rule holds from $n=5$ on (with $a_m=0$ for $m<0$). The first values are $a_0=1$, $a_1=0$, $a_2=1$, $a_3=1$, $a_4=1$. Then, for $n=5,6,\dots,20$,
$$\begin{gathered}3,\ 1,\ 4,\ 5,\ 4,\ 11,\ 8,\ 15,\\22,\ 20,\ 42,\ 42,\ 61,\ 94,\ 97,\ 167.\end{gathered}$$
The last step is $a_{20}=a_{17}+2a_{15}+a_{13}=61+84+22=\boxed{167}$.`
    },
    "p-hmmt14": {
      kind: "practice",
      slug: "2014-hmmt-february-combinatorics-6",
      answer: "233",
      solution: String.raw`__In reverse.__ In binary, $\lfloor x/2\rfloor$ deletes the last digit and $4x+1$ appends $01$. Starting from $0$, appending $01$ and deleting digits produce exactly the numbers whose binary digits contain no two consecutive $1$'s: such a number is a prefix of a string of blocks $01$, and conversely appending and deleting never creates $11$.

__Count.__ The numbers up to $2014<2^{11}$ with no two consecutive $1$'s in at most $11$ binary digits number $F_{13}=233$ (strings of length $11$ with no $11$, including $0$), and all of them are at most $10101010101_2=1365\le2014$. So the answer is $\boxed{233}$.`
    },
    "e-aime16": {
      kind: "example",
      slug: "2016-aime-ii-12",
      answer: "732",
      solution: String.raw`__The ring.__ The six sections form a cycle ({{ref:fig:ring6}}), and a coloring is a rooted cyclic word in $4$ colors with no two neighbors equal. With the color as the state, the matrix has $0$ on the diagonal and $1$ elsewhere, and the count is its trace of the sixth power: each coloring is one closed history, started at its own first color.

__The trace by merging.__ Fix the color of section $1$; the other colors play the same part, so record only whether the current section has the same color as section $1$ ($S$) or not ($D$). From $S$ the next section goes to $D$ in $3$ ways; from $D$ it goes to $S$ in $1$ way and stays in $D$ in $2$. Starting from $(S,D)=(1,0)$, the weights after $1,\dots,6$ steps are $(0,3)$, $(3,6)$, $(6,21)$, $(21,60)$, $(60,183)$, $(183,546)$. A ring returns to $S$ at step $6$: $183$ colorings for each of the $4$ first colors, $4\cdot183=\boxed{732}$. Section C3.5.4 gives the closed form $3^6+3(-1)^6$ for this trace.`
    },
    "e-runs": {
      kind: "example",
      title: "Even runs on a ring",
      answer: "30",
      problem: String.raw`How many rooted cyclic binary words $w_1\cdots w_8$ (with $w_8$ next to $w_1$) have every run of equal letters, read around the ring, of even length? A constant word counts: its single run has length $8$.`,
      solution: String.raw`__A model.__ Use the states (letter, parity of the current run so far). A step with the same letter flips the parity; a step with the other letter is allowed only after an even run, and starts a run of length $1$. The closed histories of length $8$ number $\operatorname{tr}A^8=32$.

__The hidden start.__ For a nonconstant word, the state at $w_1$ is determined by how far back the run containing $w_1$ began, which the ring shows, so it is read once. A constant word never shows where its run began: the parity at $w_1$ may be either value, and it is read twice. So the $2$ constant words contribute $4$ to the trace, and the count is $32-2=\boxed{30}$.

__Check.__ A nonconstant word is cut by its runs into pairs of letters: choose a composition of the ring into blocks of length $2$, $4$ or $6$ with alternating letters; counting these gives $28$, and with the $2$ constant words, $30$.`
    },
    "c-wrap": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`For how many binary words $w$ of length $3$ does the periodic word $www\cdots$ contain $0110$?`,
      solution: String.raw`The pattern needs two adjacent $1$'s and a $0$ on each side, so $w$ has exactly two $1$'s: $w$ is $011$, $101$ or $110$, and in each case $www\cdots$ contains $0110$ by wrapping once around. The answer is $\boxed3$. The pattern is longer than the period, so it can only be found by reading around the ring more than once.`
    },
    "p-ring": {
      kind: "practice",
      title: "Seven beads, three colors",
      answer: "126",
      problem: String.raw`Seven beads in a fixed ring (the positions are labeled) are colored with $3$ colors so that no two neighbors share a color. In how many ways can this be done?`,
      solution: String.raw`As in {{ref:e-aime16}}, fix the first color and record whether the current bead matches it ($S$) or not ($D$): from $S$ the next bead goes to $D$ in $2$ ways, from $D$ to $S$ in $1$ way or to $D$ in $1$. From $(1,0)$ the weights at $S$ after $1,\dots,7$ steps are $0,2,2,6,10,22,42$, so there are $42$ rings for each first color and $3\cdot42=\boxed{126}$ in all. {{ref:fig:ring7}} shows one coloring.

{{fig:ring7}}`
    },
    "p-own-lucasp": {
      kind: "practice",
      title: "Ring tilings and a prime",
      proof: true,
      problem: String.raw`Let $p$ be an odd prime. A ring of $p$ labeled cells is tiled by squares covering one cell and dominoes covering two neighboring cells, as in {{ref:p-lucas}}. Prove that the number of tilings leaves remainder $1$ on division by $p$.`,
      solution: String.raw`Turn a tiling by one cell again and again. After $p$ turns it is back where it began, so the number of different tilings in its rotation class divides $p$. It is $1$ or $p$.

If it is $1$, the tiling does not change when it is turned by one cell. Then it has no domino: a domino on cells $i,i+1$ would be turned to a domino on cells $i+1,i+2$, and the two overlap. So the only such tiling is the one with squares alone.

All the other tilings fall into classes of $p$. So their number is a multiple of $p$, and the total is $1$ more. $\square$

For $p=3$, $5$ and $7$ the numbers are $4$, $11$ and $29$.`
    },
    "p-lucas": {
      kind: "practice",
      title: "Tiling a ring",
      answer: "123",
      problem: String.raw`A ring of $10$ cells (cell $10$ next to cell $1$) is tiled by squares covering one cell and dominoes covering two neighboring cells; a domino may cover cells $10$ and $1$. How many tilings are there?`,
      solution: String.raw`Read the cells $1,\dots,10$ with the state "the previous cell was the first half of a domino" or not ({{ref:fig:p-lucas}}). The matrix is $\begin{pmatrix}1&1\\1&0\end{pmatrix}$ (from a free cell, place a square or start a domino; after a first half, finish it). Each tiling gives one closed history, the state at cell $1$ telling whether a domino covers cells $10$ and $1$. So the count is $\operatorname{tr}\begin{pmatrix}1&1\\1&0\end{pmatrix}^{10}=L_{10}=\boxed{123}$, the Lucas number, where $L_n=L_{n-1}+L_{n-2}$ with $L_1=1$, $L_2=3$.

{{fig:p-lucas}}`
    },
    "e-stress": {
      kind: "example",
      title: "Two loops and an arrow each way",
      answer: "244",
      problem: String.raw`A graph has two vertices, two distinguishable loops at each, and one arrow from each vertex to the other. How many closed walks of length $5$ are there, summed over both starting vertices? What does the merged one-state model predict?`,
      solution: String.raw`__The modes.__ The matrix is $\begin{pmatrix}2&1\\1&2\end{pmatrix}$, so by {{ref:modes}} the closed walks over both starts number $3^5+1^5=\boxed{244}$, and from a prescribed start $\frac{243+1}2=122$.

__The merger.__ Each vertex has three choices per step, so merging gives one state with weight $3$; it counts the open walks from a prescribed start correctly, $3^5=243$, but its trace is also $243$. The error is exactly the lost difference mode, $(2-1)^5=1$. {{ref:fig:stress}} shows the graph.

{{fig:stress}}`
    },
    "c-loopless": {
      kind: "checkpoint",
      answer: "0",
      q: String.raw`Erase all four loops in {{ref:e-stress}}. How many closed walks of length $7$ are there, summed over both starting vertices?`,
      solution: String.raw`Now $a=0$, $b=1$, and the count is $1^7+(-1)^7=\boxed0$: each step changes the vertex, so an odd number of steps cannot return. The difference mode is what records this parity; the merged model, with weight $1$, would predict $1$.`
    },
    "e-aime85": {
      kind: "example",
      slug: "1985-aime-12",
      answer: "182",
      solution: String.raw`__Two classes.__ The vertices other than $A$ are interchangeable, so by {{ref:modes}} with $k=4$, $a=0$, $b=1$, the closed walks of length $n$ over all starts number $3^n+3(-1)^n$, and by symmetry each start has a quarter of them.

__The count.__ The walks of length $7$ that return to $A$ number $\frac{3^7-3}4=546$, out of $3^7$ walks, so $p=\frac{546}{2{,}187}=\frac{182}{729}$ and $n=\boxed{182}$. {{ref:fig:tetra}} shows the tetrahedron.

{{fig:tetra}}`
    },
    "p-hmmt13": {
      kind: "practice", slug: "2013-hmmt-november-theme-4",
      answer: "2/3+(1/4)^2013/3", prompt: "Enter the probability.",
      solution: String.raw`__The states.__ Only the distance between the runners matters. It starts at $1$, and both runners switch sides of the usual two-coloring of the hexagon at every step, so the distance stays odd: it is $1$ or $3$.

__The steps.__ Each second there are four equally likely pairs of moves.

- From distance $1$: if both move the same way, the distance stays $1$. If they move toward each other, they change places, and the distance is again $1$. If they move apart, it becomes $3$. So the probabilities are $\frac34$ and $\frac14$.
- From distance $3$: if both move the same way, the distance stays $3$ (two of the four pairs). Otherwise they come nearer on one side or the other, and the distance becomes $1$. So the probabilities are $\frac12$ and $\frac12$.

__The recurrence.__ Let $p_n$ be the probability of distance $1$ after $n$ seconds. Then $p_0=1$ and
$$p_{n+1}=\tfrac34p_n+\tfrac12(1-p_n)=\tfrac14p_n+\tfrac12.$$
The fixed point is $\frac23$, so $p_n-\frac23$ is multiplied by $\frac14$ each time: $p_n=\frac23+\frac13\left(\frac14\right)^n$. For $n=2013$ the probability is
$$\boxed{\frac23+\frac13\left(\frac14\right)^{2013}}.$$`
    },
    "p-bmt26": {
      kind: "practice",
      slug: "2026-bmt-discrete-math-8",
      answer: "31488",
      hints: [String.raw`Go column by column. What must you remember about the newest column besides which of its cells can be reached?`],
      solution: String.raw`Add the columns from left to right and record which cells of the newest column can be reached from the first one. In a column with two different colors, a path that reaches one cell can step to the other. So a column that still works has one of three states:

- $D$: different colors, both cells reachable;
- $E$: equal colors, both reachable;
- $O$: equal colors, one reachable.

The names of the colors, and which cell is reachable in state $O$, make no difference to what can follow, so these states are enough.

__Transitions.__ A cell of the new column is reached directly when its color differs from the reachable cell beside it.

- From $D$ with colors $p,q$: of the $6$ columns with different colors only $(p,q)$ fails, so $5$ give $D$. Of the $3$ columns with equal colors, the third color gives $E$, and $p$ and $q$ each give $O$.
- From $E$ with color $p$: every column with different colors works, $6$ to $D$. The two other colors, used twice, give $E$.
- From $O$: the new cell beside the reachable one must change color. That leaves $2\cdot2=4$ columns of type $D$ and $2$ of type $O$.

So $D'=5D+6E+4O$, $E'=D+2E$ and $O'=2D+2O$, starting from $(D,E,O)=(6,3,0)$:
$$\begin{gathered}(48,12,12),\quad(360,72,120),\\(2712,504,960),\quad(20424,3720,7344).\end{gathered}$$
The fifth column gives $20{,}424+3{,}720+7{,}344=\boxed{31{,}488}$.`
    },
    "p-k5": {
      kind: "practice",
      title: "Returning on five vertices",
      answer: "204",
      problem: String.raw`A walk on the complete graph with $5$ vertices moves along an edge at each step. How many walks of length $5$ start and end at a given vertex?`,
      solution: String.raw`By {{ref:modes}} with $k=5$, $a=0$, $b=1$, the closed walks over all starts number $4^5+4(-1)^5=1{,}020$, and each vertex has a fifth of them: $\boxed{204}$.`
    },
    "e-aime23": {
      kind: "example",
      slug: "2023-aime-ii-10",
      answer: "144",
      solution: String.raw`__Residues.__ Only the residues modulo $3$ matter for the condition, and each residue is used by exactly $4$ of the numbers, so $N=R\cdot(4!)^3$, where $R$ is the number of ways to fill the grid with residues, four of each, with neighbors different.

__A column state with a marker.__ Each column holds two different residues, so it misses exactly one residue. From a column $(a,b)$ (top, bottom), the next column $(c,d)$ needs $c\ne a$, $d\ne b$, $c\ne d$: it is $(b,a)$, $(b,e)$ or $(e,a)$, where $e$ is the third residue, and these miss $e$, $a$ and $b$ respectively. So given the first column, the missing residues of the later columns can be chosen freely, each choice determining its column. Mark each column by the residue it misses: the condition "four of each residue" is "each residue missed exactly twice".

__The count.__ The first column can be oriented in $2$ ways once its missing residue is chosen, and the sequence of missing residues is any arrangement of two of each: $\frac{6!}{2!\,2!\,2!}=90$. So $R=180$ and $N=180\cdot24^3=2^{11}\cdot3^5\cdot5$, with $12\cdot6\cdot2=\boxed{144}$ divisors.`
    },
    "c-refund": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`A sequence of $4$ steps has costs, each $+2$ or $-1$. How many of the $16$ sequences have total cost at most $2$ but a running total above $2$ at some point? (These are the ones that pruning at a running total above $2$ would wrongly discard.)`,
      solution: String.raw`A total of at most $2$ means at most two steps of $+2$. With one or none, the running total never exceeds $2$. With exactly two, the total is $2$, and the running total exceeds $2$ exactly when the two steps of $+2$ come with at most one $-1$ before the second of them: $(+2,+2,-1,-1)$, $(+2,-1,+2,-1)$ and $(-1,+2,+2,-1)$ reach $3$ or $4$, while the other three orders peak at $2$. So $\boxed3$ sequences would be lost, because the step $-1$ is a refund.`
    },
    "p-smt11": {
      kind: "practice",
      slug: "2011-smt-general-7",
      answer: "146",
      solution: String.raw`__A flag.__ Use the state (position, whether the backward jump has been used). Let $f(x)$ be the number of ways from $x$ to $7$ with the backward jump still unused and $g(x)$ the number with it used. Then $g(x)=g(x+1)+g(x+2)$ with $g(7)=1$ and $g(8)=0$, so $g(x)$ is a Fibonacci number: $g(6),\dots,g(0)=1,2,3,5,8,13,21$. And $f(x)=f(x+1)+f(x+2)+g(x-1)$ for $x\ge1$, with $f(0)=f(1)+f(2)$, $f(7)=0$ and $f(8)=0$ (the backward jump must happen before reaching $7$).

__The values.__ $f(6)=g(5)=2$, $f(5)=2+0+3=5$, $f(4)=5+2+5=12$, $f(3)=12+5+8=25$, $f(2)=25+12+13=50$, $f(1)=50+25+21=96$, and $f(0)=96+50=\boxed{146}$.`
    },
    "p-apart": {
      kind: "practice",
      answer: "44",
      problem: String.raw`How many words of length $7$ in the letters $a$, $b$, $c$ use at most two $a$'s and at most two $b$'s and have no two equal letters next to each other?`,
      solution: String.raw`A state needs the last letter and both counters. Before building a table with all of them, use the budgets to see which totals are possible.

__The totals.__ At most four letters are $a$ or $b$, so there are at least three $c$'s. No two $c$'s are neighbors, so there are at most four.

__Four $c$'s.__ The word is $c\,\square\,c\,\square\,c\,\square\,c$. The three places take $a$ or $b$, but not three equal letters: $2^3-2=6$ words.

__Three $c$'s.__ Then there are exactly two $a$'s and two $b$'s. Write these four letters first and insert the $c$'s, at most one in each of the $5$ gaps (before, between and after). A gap between two equal letters must receive a $c$.

- $abab$, $baba$: no gap is forced, $\binom53=10$ words each.
- $abba$, $baab$: one gap is forced, $\binom42=6$ words each.
- $aabb$, $bbaa$: two gaps are forced, $\binom31=3$ words each.

This gives $2(10+6+3)=38$ words. The total is $6+38=\boxed{44}$.`
    },
    "p-budget": {
      kind: "practice",
      title: "At most two of each",
      answer: "519",
      problem: String.raw`How many words of length $7$ in the letters $a$, $b$, $c$ use at most two $a$'s and at most two $b$'s?`,
      solution: String.raw`Give the letters the weights $x$, $y$ and $1$: the coefficient of $x^iy^j$ in $(x+y+1)^7$ is $\frac{7!}{i!\,j!\,(7-i-j)!}$. Both costs are nonnegative, so the terms with $i>2$ or $j>2$ may be dropped at every step. Adding the nine coefficients with $i,j\le2$: $1+7+21+7+42+105+21+105+210=\boxed{519}$.`
    },
    "e-double": {
      kind: "example",
      title: "Doubling to even digits",
      answer: "500",
      problem: String.raw`How many four-digit numbers $N$ have $2N$ also a four-digit number with only even digits?`,
      solution: String.raw`__The carries.__ By {{ref:carry}}, the digit of $2N$ in a position is even exactly when the incoming carry is $0$, that is, when the digit of $N$ one place to the right is at most $4$. The units digit of $2N$ is always even.

__The conditions.__ So the units, tens and hundreds digits of $N$ must be at most $4$, and the leading digit must be at most $4$ for the final carry to be $0$; it is also at least $1$. The count is $4\cdot5^3=\boxed{500}$.`
    },
    "p-hmmt08": {
      kind: "practice",
      slug: "2008-hmmt-february-combinatorics-5",
      answer: "128",
      solution: String.raw`__Digits.__ In base $3$, $3x$ appends a $0$ and $3x+1$ appends a $1$, so $S$ consists of the numbers whose base-$3$ digits are all $0$ or $1$.

__Below $2008$.__ Since $2008=2202101_3$, every $7$-digit base-$3$ string of $0$'s and $1$'s is less than $2008$ (its leading digit is at most $1<2$). There are $2^7=\boxed{128}$ of them, counting $0$.`
    },
    "p-digitsum": {
      kind: "practice",
      answer: "80",
      problem: String.raw`For how many three-digit numbers $N$ do $N$ and $2N$ have the same sum of digits?`,
      solution: String.raw`__What a carry does.__ Let $s$ be the sum of the digits of $N$. Doubling every digit gives $2s$. Each carry replaces $10$ in one column by $1$ in the next, which lowers the sum by $9$. By the column rule there is one carry for each digit that is at least $5$; call such a digit big and the others small. So with $k$ big digits, $2N$ has the digit sum $2s-9k$, and it equals $s$ exactly when $s=9k$.

__One big digit, sum $9$.__ Allow a leading $0$ at first. The two small digits have a sum of at most $4$, so that the third is at least $5$. There are $1+2+3+4+5=15$ such pairs in order, and the big digit has $3$ places: $45$ strings. If the string starts with $0$, the other two digits add to $9$, and one of them is then always big: $10$ strings. That leaves $45-10=35$ numbers.

__Two big digits, sum $18$.__ Replacing each digit $d$ by $9-d$ exchanges small and big digits and turns the sum $9$ into $27-9=18$, so there are again $45$ strings. Only $099$ starts with $0$, which leaves $44$ numbers.

__The other cases.__ Three big digits need the sum $27$, which only $999$ has. No big digit would need the sum $0$. In all there are $35+44+1=\boxed{80}$ numbers.`
    },
    "p-peacock": {
      kind: "practice",
      slug: "2024-hmmt-february-combinatorics-10",
      answer: "184320",
      hints: [String.raw`A digit $d$ of the half produces a carry when it is doubled exactly when $d\ge5$. Call $0,\dots,4$ small and $5,\dots,9$ big. Which positions of the double receive a carry, and what must hold for each pair $\{j,j+5\}$?`, String.raw`Fix which positions hold the big digits. What does the number of digit assignments then depend on?`],
      solution: String.raw`__The carries.__ Write the half $H$, a peacock, and double it. A digit $d$ of $H$ sends a carry to the left exactly when $d$ is big ($d\ge5$), and the leading digit of $H$ must be small, or $2H$ would have $11$ digits. The doubled digit in a position is $2d\bmod10$ plus the incoming carry. The pairs $\{j,j+5\}$ give the same value $2d\bmod10$, which is even; so the doubled number has distinct digits exactly when, for each pair, one member receives a carry and the other does not. The positions that receive a carry are the $5$ positions just to the left of a big digit.

__A pattern of sizes.__ Fix the pattern of small and big positions (leading position small). Let $r$ be the number of big positions that receive a carry; then $5-r$ small positions receive one. Choose which $r$ pairs place their big member in a carry position, $\binom5r$ ways, and arrange the four groups (big receiving, big not receiving, small receiving, small not receiving), of sizes $r$, $5-r$, $5-r$, $r$: in all $\binom5r\,r!\,(5-r)!\,(5-r)!\,r!=5!\,r!\,(5-r)!$ ways. Of these, exactly $\frac15$ put $0$ in the leading position, by symmetry among the small digits in that position's group.

__The patterns.__ A big digit receives a carry when the next digit is big, so $r=5-k$, where $k$ is the number of runs of big positions. Patterns with leading position small and $k$ runs of big positions number $\binom4{k-1}\bigl(\binom4{k-1}+\binom4k\bigr)$: $5,40,60,20,1$ for $k=1,\dots,5$. So
$$\begin{aligned}&\frac45\cdot5!\,\bigl(5\cdot4!\,1!+40\cdot3!\,2!+60\cdot2!\,3!\\&\qquad+20\cdot1!\,4!+1\cdot5!\bigr)\\&\quad=96\cdot1920=\boxed{184320}.\end{aligned}$$`
    },
    "e-hth": {
      kind: "example",
      title: "HTH exactly twice",
      answer: "5",
      problem: String.raw`How many sequences of $6$ coin flips contain $HTH$ exactly twice, overlapping occurrences included?`,
      solution: String.raw`__The states.__ By {{ref:pattern}}, the states are $\varnothing$, $H$ and $HT$; after a match the state returns to the border $H$. Mark each completed $HTH$ by $x$. From $\varnothing$: $H\to H$, $T\to\varnothing$. From $H$: $H\to H$, $T\to HT$. From $HT$: $H\to H$ with weight $x$, $T\to\varnothing$.

__The table.__ Starting from $\varnothing$, after $6$ flips the weights at $\varnothing$, $H$, $HT$ are $12+4x$, $16+12x+4x^2$ and $9+6x+x^2$. The coefficient of $x^2$ is $4+1=\boxed5$: the sequences $HTHTHT$, $THTHTH$, $HTHTHH$, $HHTHTH$ and $HTHHTH$. Two of them overlap their occurrences, and the border makes the second occurrence count.`
    },
    "c-border": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`What is the largest number of occurrences of $HTH$ (overlaps included) in a sequence of $7$ flips?`,
      solution: String.raw`After each match the state is the border $H$, so each further $TH$ can complete another occurrence: $HTHTHTH$ has $\boxed3$. More is impossible, since occurrences start at different positions of the same parity. The borderless $HHT$ can occur at most twice in $7$ flips, since its occurrences cannot overlap.`
    },
    "e-ringpat": {
      kind: "example",
      title: "A pattern on a ring",
      answer: "90",
      problem: String.raw`How many rooted cyclic sequences of $8$ coin flips avoid $HTH$, read around the ring? How does this compare with $HHT$?`,
      solution: String.raw`__The trace.__ Remove the match transition from the states of {{ref:e-hth}}: the matrix on $\varnothing$, $H$, $HT$ has $\varnothing\to\varnothing,H$, $H\to H,HT$ and $HT\to\varnothing$. Reading around the ring, the state at the first flip is determined by the last flips of the ring, so by the trace rule the count is $\operatorname{tr}A^8$. The characteristic polynomial is $\lambda^3-2\lambda^2+\lambda-1$, so the power sums $p_n=\operatorname{tr}A^n$ satisfy $p_n=2p_{n-1}-p_{n-2}+p_{n-3}$, with $p_1=2$, $p_2=2$, $p_3=5$; then $p_4=10$, $p_5=17$, $p_6=29$, $p_7=51$, $p_8=\boxed{90}$.

__The other pattern.__ For $HHT$ the same method gives $48$ rings. Avoiding $HHT$ on a ring is stricter: once two heads appear, a tail must never follow, so the ring is all heads or has no two heads in a row.`
    },
    "p-smt25": {
      kind: "practice",
      slug: "2025-smt-discrete-2",
      answer: "63",
      solution: String.raw`After an $a$ only another $a$ may follow, so every letter after the first $a$ is $a$. A valid word is a prefix of $b$'s and $c$'s of length $k$ followed by $5-k$ $a$'s: $\sum_{k=0}^52^k=1+2+4+8+16+32=\boxed{63}$.`
    },
    "p-twohh": {
      kind: "practice",
      answer: "60",
      problem: String.raw`How many sequences of $8$ coin flips contain $HH$ exactly twice, overlapping occurrences included? (For example, $HHH$ contains $HH$ twice.)`,
      solution: String.raw`__The states.__ The pattern $HH$ has the border $H$. By {{ref:pattern}} the states are $\varnothing$ (the last flip is not $H$) and $H$, and after a match the state stays $H$. Mark each match with $x$. If $e$ and $h$ are the totals of the two states, one more flip gives
$$e'=e+h,\qquad h'=e+xh.$$

__The table.__ Start with $e=1$, $h=0$, and drop every power above $x^2$, since the number of matches never decreases.

| flips | $e$ | $h$ |
|---|---|---|
| $1$ | $1$ | $1$ |
| $2$ | $2$ | $1+x$ |
| $3$ | $3+x$ | $2+x+x^2$ |
| $4$ | $5+2x+x^2$ | $3+3x+x^2$ |
| $5$ | $8+5x+2x^2$ | $5+5x+4x^2$ |
| $6$ | $13+10x+6x^2$ | $8+10x+7x^2$ |
| $7$ | $21+20x+13x^2$ | $13+18x+16x^2$ |

After $8$ flips the total is $e'+h'=2e+(1+x)h$. The coefficient of $x^2$ is $2\cdot13+16+18=\boxed{60}$.`
    },
    "p-nohth": {
      kind: "practice",
      title: "Avoiding HTH",
      answer: "351",
      problem: String.raw`How many sequences of $10$ coin flips do not contain $HTH$?`,
      solution: String.raw`With the states of {{ref:e-hth}} and no match allowed, let $(e,h,t)$ count the sequences ending in $\varnothing$, $H$, $HT$. Each flip sends $(e,h,t)$ to $(e+t,\ e+h,\ h)$, starting from $(1,0,0)$. The totals for lengths $1,\dots,10$ are $2,4,7,12,21,37,65,114,200,351$, so the answer is $\boxed{351}$.`
    },
    "r-aime06": {
      kind: "practice",
      slug: "2006-aime-ii-11",
      answer: "834",
      solution: String.raw`Add the recurrence $a_{n+3}=a_{n+2}+a_{n+1}+a_n$ over $n=1,\dots,27$: the left side is $\sum_{k=4}^{30}a_k$ and the right side is $\sum_{k=3}^{29}a_k+\sum_{k=2}^{28}a_k+\sum_{k=1}^{27}a_k$. With $S=\sum_{k=1}^{28}a_k$, this reads $S-3+a_{29}+a_{30}=(S-2+a_{29})+(S-1)+(S-a_{28})$, so $2S=a_{28}+a_{30}=26693668$, $S=13346834$, and the remainder is $\boxed{834}$.`
    },
    "r-aime25": {
      kind: "practice",
      slug: "2025-aime-ii-3",
      answer: "82",
      solution: String.raw`__The inner edges as the state.__ The four inner segments (the cross in the middle) are each shared by two squares. Choose their colors; each square then needs its two outer segments to supply the missing reds. A square whose two inner segments contain $i$ reds has $\binom2{2-i}$ choices for its outer pair: $1$, $2$, $1$ for $i=0,1,2$.

__A ring of four.__ Going around the center, the four inner segments and the four squares alternate, each square seeing the two inner segments beside it. So the count is a sum over colorings $(c_1,c_2,c_3,c_4)$ of the inner segments of $F(c_1+c_2)F(c_2+c_3)F(c_3+c_4)F(c_4+c_1)$, with $c_i=1$ for red and $F(0)=1$, $F(1)=2$, $F(2)=1$: the trace of $M^4$ for $M=\begin{pmatrix}1&2\\2&1\end{pmatrix}$. By {{ref:modes}}, $\operatorname{tr}M^4=3^4+(-1)^4=\boxed{82}$.`
    },
    "r-k4": {
      kind: "practice",
      title: "Back to the start on a tetrahedron",
      answer: "183",
      problem: String.raw`How many walks of length $6$ along the edges of a tetrahedron start and end at a given vertex?`,
      solution: String.raw`By {{ref:modes}} with $k=4$, $a=0$, $b=1$: $\frac14\bigl(3^6+3(-1)^6\bigr)=\frac{732}4=\boxed{183}$.`
    },
    "r-abc": {
      kind: "practice",
      title: "No ab on a ring",
      answer: "15127",
      problem: String.raw`How many rooted cyclic words of length $10$ in the letters $a$, $b$, $c$ avoid the block $ab$, read around the ring (so $w_{10}w_1=ab$ is not allowed either)?`,
      solution: String.raw`The last letter is a sufficient state, and the matrix (rows from, columns to, in the order $a,b,c$) is $\begin{pmatrix}1&0&1\\1&1&1\\1&1&1\end{pmatrix}$. Each ring has one consistent start, its letter $w_{10}$, so the count is $\operatorname{tr}A^{10}$. The characteristic polynomial is $\lambda^3-3\lambda^2+\lambda$, so $p_n=3p_{n-1}-p_{n-2}$ with $p_1=3$, $p_2=7$: $18,\ 47,\ 123,\ 322,\ 843,\ 2{,}207,\ 5{,}778,\ 15{,}127$. The answer is $\boxed{15{,}127}$.`
    },
    "r-tile": {
      kind: "practice",
      title: "Two by eight",
      answer: "258",
      problem: String.raw`In how many ways can a $2\times8$ rectangle be tiled by dominoes and L-trominoes, as in {{ref:e-tromino}}?`,
      solution: String.raw`Continue the recurrences of {{ref:e-tromino}}: $g_6=44$, $f_7=53+24+2\cdot20=117$, $g_7=97$, $f_8=117+53+2\cdot44=\boxed{258}$. {{ref:fig:tile8}} shows one of the tilings.

{{fig:tile8}}`
    },
    "r-runs": {
      kind: "practice",
      title: "Even runs, length six",
      answer: "14",
      problem: String.raw`How many rooted cyclic binary words of length $6$ have every run, read around the ring, of even length?`,
      solution: String.raw`With the model of {{ref:e-runs}}, $\operatorname{tr}A^6=16$, and the $2$ constant words are each counted twice, so the answer is $16-2=\boxed{14}$.`
    },
    "h-hmmt12": {
      kind: "practice",
      slug: "2012-hmmt-february-combinatorics-8",
      answer: "67950",
      hints: [String.raw`If the grid is filled row by row, what do you need to know about the columns after some rows, and which columns are interchangeable?`],
      solution: String.raw`__The state.__ Fill the rows in order. After each row, a column has $0$, $1$ or $2$ red squares, and columns with the same number are interchangeable, so the state is the pair $(n_0,n_1)$ of the numbers of columns with $0$ and with $1$ red square ($n_2=6-n_0-n_1$). Each row chooses $2$ columns among those with fewer than $2$ reds.

__The steps.__ From $(n_0,n_1)$, a row may take two columns with $0$ ($\binom{n_0}2$ ways, to $(n_0-2,n_1+2)$), one with $0$ and one with $1$ ($n_0n_1$ ways, to $(n_0-1,n_1)$), or two with $1$ ($\binom{n_1}2$ ways, to $(n_0,n_1-2)$). Start at $(6,0)$ and end at $(0,0)$ after six rows.

__The table.__ After row $1$: $(4,2)$ with weight $15$. After row $2$: $(2,4)$: $90$; $(3,2)$: $120$; $(4,0)$: $15$. After row $3$: $(0,6)$: $90$; $(1,4)$: $1{,}080$; $(2,2)$: $1{,}350$; $(3,0)$: $120$. After row $4$: $(0,4)$: $7{,}020$; $(1,2)$: $12{,}240$; $(2,0)$: $1{,}350$. After row $5$: $(0,2)$: $67{,}950$; $(1,0)$: $12{,}240$. The last row must finish two columns with $1$ red each, which only $(0,2)$ allows, in one way: $\boxed{67{,}950}$. {{ref:fig:hmmt12}} shows one coloring and its state after row $3$.

{{fig:hmmt12}}`
    },
    "h-duke18": {
      kind: "practice",
      slug: "2018-duke-math-meet-individual-10",
      answer: "48392",
      hints: [String.raw`Only residues modulo $9$ matter, and the digits $1$ to $9$ give each residue once. Which cells can be filled freely, and is every other cell then forced?`],
      solution: String.raw`__Residues.__ The digits $1,\dots,9$ have the residues $1,\dots,8,0$ modulo $9$, each once, so $n$ is the number of fillings by residues.

__Free cells and forced cells.__ Every cell in row $i\ge11$ and column $j\ge3$ is the bottom right corner of exactly one $11\times3$ rectangle (rows $i-10$ to $i$, columns $j-2$ to $j$). Fill the cells in the first $10$ rows and the first $2$ columns freely. Then go through the other cells row by row, left to right: each is the last cell of its rectangle to be filled, so exactly one residue makes that rectangle's sum divisible by $9$. Every rectangle is the rectangle of its own corner, so all conditions hold, and every valid filling arises this way.

__The count.__ The free cells number $10\cdot2018+2\cdot2018-10\cdot2=24196$, so $n=9^{24196}=3^{48392}$, and $\log_3n=\boxed{48392}$. {{ref:fig:duke18}} shows the free cells and one rectangle.

{{fig:duke18}}`
    },
    "h-aime07": {
      kind: "practice",
      slug: "2007-aime-i-10",
      answer: "860",
      hints: [String.raw`If the six rows are filled one at a time, two shaded squares each, what do the columns need to remember, and which of them are interchangeable?`],
      solution: String.raw`__The state.__ After some rows, each of the $4$ columns has $0$ to $3$ shaded squares, and columns with the same number are interchangeable. Each row shades $2$ columns that still have fewer than $3$. End with all columns at $3$.

__The table.__ Record the multiset of column counts. After row $1$: $\{1,1,0,0\}$, $6$. After row $2$: $\{2,2,0,0\}$: $6$; $\{2,1,1,0\}$: $24$; $\{1,1,1,1\}$: $6$. After row $3$: $\{3,3,0,0\}$: $6$; $\{3,2,1,0\}$: $72$; $\{2,2,2,0\}$: $24$; $\{3,1,1,1\}$: $24$; $\{2,2,1,1\}$: $90$. After row $4$: $\{3,3,2,0\}$: $144$; $\{3,3,1,1\}$: $168$; $\{3,2,2,1\}$: $576$; $\{2,2,2,2\}$: $90$. After row $5$: $\{3,3,3,1\}$: $720$; $\{3,3,2,2\}$: $1860$. Only $\{3,3,2,2\}$ can be finished by the last row, in one way, so $N=1860$ and the remainder is $\boxed{860}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-k4", "r-tile", "r-runs", "r-abc", "r-aime06", "r-aime25"] },
  challenge: { title: "Challenge Problems", items: ["h-aime07", "h-duke18", "h-hmmt12"] },
  marks: { hard: ["h-duke18", "h-hmmt12"], veryHard: ["p-peacock"] }
};
