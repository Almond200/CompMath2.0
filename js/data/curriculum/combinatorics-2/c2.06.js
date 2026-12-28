// New curriculum, Combinatorics & Probability II, Chapter C2.6: States and Transitions
// (combinatorics-2/C2.6). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.6.md
// (batch plan: curriculum/batches/B14-counting-i.md, CR-10). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/c2_06.py (listing the objects themselves); figures by figures/c2_06.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.6"] = {
  title: "States and Transitions",
  opening: {
    body: String.raw`{{item:open-uu}}

Section C2.5.3 counted lattice paths point by point: the count at a point is the sum of the counts at the points one step before it. Try that rule on the paths above. The path $RRU$ and the path $RUR$ both end at $(2,1)$, but they do not have the same future: after $RRU$ the next step cannot be $U$, while after $RUR$ it can. A single number per point cannot know which of the two it is counting, so the rule fails. What does work is to record the point __and__ the last step.

That repair is the whole chapter. Every count in it is made by building the object one step at a time and asking one question: __what do you need to know at each step?__ The answer is called a __state__. Section C2.6.1 says exactly what a state is and proves that counting by states is correct. Section C2.6.2 shows how to tell that a proposed state is too small and how to shrink one that is too large. The last four sections use the method on strings that avoid a pattern, tilings, paths confined to a region, and questions about a running total, and end with the table written as a matrix power.

### What you need

- The sum rule for paths and the walk recursion on a graph (C2.5.3), and recurrences from the last piece (C2.5.1).
- First- and last-step recursion (C1.8); organized casework (C2.1).
- Probability as a ratio of equally likely outcomes (C1.5).
- Matrix multiplication (A2.21) for the last part of Section C2.6.6 only.`
  },
  sections: {
    "C2.6.1": {
      body: String.raw`Build an object one step at a time: a string letter by letter, a path step by step, a tiling column by column. In every construction in this chapter each object is built by exactly one sequence of steps, so counting objects is counting step sequences.

:::definition def-state | State | ; state; state graph; transition
A __state__ for a step-by-step construction is a label attached to every partial object such that (i) which steps may come next, and the label after each of them, depend only on the label; and (ii) whether the partial object is already a finished object depends only on the label. The __state graph__ has a vertex for each label and, for each label $s$ and each step allowed from $s$, an arrow (a __transition__) from $s$ to the label after that step. The label of the empty object is the __start__, and the labels of finished objects are __accepting__.
:::

In the opening problem the point reached is not a state: $RRU$ and $RUR$ have the same point and different allowed steps, so (i) fails. The pair (point, last step) is a state. From it, the step $R$ is allowed unless the path is at $x=4$, the step $U$ is allowed unless the path is at $y=4$ or the last step was $U$, and the new pair is (new point, the step just taken); a path is finished exactly when its point is $(4,4)$. Writing the number of paths ending with $R$ and with $U$ at each point:

| | $x=0$ | $1$ | $2$ | $3$ | $4$ |
| $y=4$ | | | | $(0,1)$ | $(1,4)$ |
| $y=3$ | | | $(0,1)$ | $(1,3)$ | $(4,6)$ |
| $y=2$ | | $(0,1)$ | $(1,2)$ | $(3,3)$ | $(6,4)$ |
| $y=1$ | $(0,1)$ | $(1,1)$ | $(2,1)$ | $(3,1)$ | $(4,1)$ |
| $y=0$ | start | $(1,0)$ | $(1,0)$ | $(1,0)$ | $(1,0)$ |

The first entry at a point is the total at the point to its left (any path may continue with $R$); the second is the first entry at the point below (only a path that ended with $R$ may continue with $U$; the start, with no last step, counts as ending in $R$). At $(4,4)$ there are $1+4=5$ paths, as the opening found by placing the $U$ steps in gaps.

:::theorem thm-state | Counting by states | ; state recursion; counting by states
For a construction with a state, let $N_k(t)$ be the number of partial objects built in $k$ steps whose state is $t$. Then $N_0$ is $1$ at the start and $0$ elsewhere,
$$N_{k+1}(t)=\sum_{\text{arrows }s\to t}N_k(s),$$
and the number of finished objects built in $k$ steps is the sum of $N_k(t)$ over the accepting states $t$.
:::

__Proof.__ Send a partial object built by the steps $\sigma_1,\dots,\sigma_k$ to the walk in the state graph that begins at the start and whose $i$-th arrow is the arrow for $\sigma_i$ out of the vertex reached so far. By induction on $i$, the vertex reached after $i-1$ arrows is the state of the object after $i-1$ steps; then, by (i), $\sigma_i$ is allowed there and its arrow leads to the state after $i$ steps. So the image is a walk, and it ends at the object's state. Different step sequences give different walks, since at the first step where they differ they use different arrows out of the same vertex. Every walk from the start arises, since reading its arrows in order gives steps that are allowed one after another, by (i) again. So the partial objects with $k$ steps and state $t$ correspond one-to-one to the walks of $k$ arrows from the start to $t$. Sorting those walks by their last arrow $s\to t$, each is a walk of $k$ arrows to $s$ followed by that arrow, which gives the sum. By (ii) the finished objects are those whose state is accepting. $\square$

The sum rule for paths of Section C2.5.3 is the case in which the state is the point, and the walk recursion (C2.5.3) is the case in which the state graph is the graph itself. What is new is the freedom to choose the label, and with it the obligation to check (i) and (ii); the proof shows that once they hold, the table cannot be wrong.

{{item:c-letter}}

{{item:c-three}}

{{item:ex-aime03}}

{{item:ex-cmimc18}}

### Practice

{{item:p-smt25}}

{{item:p-umd25}}

{{item:pp-notstate}}`
    },
    "C2.6.2": {
      body: String.raw`A state must carry enough information to decide the future, and it is easier to use the less it carries. This section gives a test for too little and a rule for removing what is not needed.

### Too little information

:::theorem thm-future | Same state, same future | ; same state, same future
If a labeling is a state, then two partial objects with the same state can be finished by exactly the same sequences of steps.
:::

__Proof.__ Let $P$ and $Q$ have the same state, and let $\tau_1,\dots,\tau_m$ be steps. By (i), $\tau_1$ is allowed after $P$ exactly when it is allowed after $Q$, and the two new objects again have the same state. Repeating this $m$ times, either the steps can be taken after both or after neither, and the two results have the same state; by (ii) both are finished or neither is. $\square$

So to show that a proposed label is __not__ a state, it is enough to find two partial objects with the same label and one way of continuing that is allowed after one and not after the other, as $RRU$ and $RUR$ did in the opening. To show that a label __is__ a state, check (i) and (ii) directly.

{{item:c-sufficient}}

### Too much information: merging states

{{item:c-merge}}

In the row of seven squares the state "last color" has three values, but each of them sends exactly two arrows, so the three can be counted as one. The general rule:

:::theorem thm-merge | Merging states | ; merging states
Split the states of a state graph into groups. Suppose that whenever $s$ and $s'$ lie in the same group $H$, then for every group $G$ the number of arrows from $s$ into $G$ equals the number from $s'$ into $G$ (call it $a(H,G)$), and $s$ and $s'$ are both accepting or both not. Let $M_k(G)$ be the sum of $N_k(t)$ over the states $t$ in $G$. Then
$$M_{k+1}(G)=\sum_{H}a(H,G)\,M_k(H).$$
:::

__Proof.__ By {{ref:thm-state}},
$$\begin{aligned}M_{k+1}(G)&=\sum_{t\in G}\ \sum_{\text{arrows }s\to t}N_k(s)\\&=\sum_{s}N_k(s)\cdot\#\{\text{arrows from }s\text{ into }G\}.\end{aligned}$$
Grouping the states $s$ by their group $H$, the last factor is $a(H,G)$ for every $s$ in $H$, so the sum is $\sum_H a(H,G)\,M_k(H)$. $\square$

The groups behave like states of a smaller graph, with $a(H,G)$ arrows from $H$ to $G$. The usual source of groups is symmetry: renaming the letters, the colors or the instruments turns one state into another, and states that are renamings of each other usually satisfy the hypothesis. Usually is not always, so check the arrow counts. A second source is to keep only what the rule looks at. A rule about runs looks at the length of the current run, not at which letter it is made of.

{{item:ex-aime01}}

{{item:ex-smt21}}

{{item:ex-cmimc17}}

### Practice

{{item:p-red}}

{{item:p-aime15}}

{{item:p-aime08}}`
    },
    "C2.6.3": {
      body: String.raw`Strings that avoid a given word are the most common use of states in contests. Start with two words of length $2$.

{{item:c-hh}}

{{item:c-ht}}

The words $HH$ and $HT$ have the same length and give very different counts ($55$ against $9$ for length $8$). The difference is how each word overlaps itself, and the state shows it. To avoid a word, remember how much of the word you are in the middle of.

:::theorem thm-pattern | States for a forbidden word | ; prefix state; forbidden-word automaton
Let $w$ be a word of length $m$. For a string $s$ that does not contain $w$, let $u(s)$ be the longest ending of $s$ that is also a beginning of $w$ (possibly empty; its length is less than $m$). Then $u$ is a state for building strings that avoid $w$ letter by letter. Adding the letter $c$ is forbidden exactly when $u(s)\,c=w$, and otherwise $u(sc)$ is the longest ending of $u(s)\,c$ that is a beginning of $w$.
:::

__Proof.__ Since $s$ avoids $w$, the string $sc$ contains $w$ only if $w$ is an ending of $sc$, that is, only if $w$ minus its last letter is an ending of $s$ and $c$ is the last letter of $w$. An ending of $s$ that is a beginning of $w$ and has length $m-1$ must be $u(s)$, because $u(s)$ is the longest such ending and has length at most $m-1$. So $c$ is forbidden exactly when $u(s)\,c=w$.

Now let $v\,c$ be a nonempty ending of $sc$ that is a beginning of $w$. Then $v$ is an ending of $s$ and a beginning of $w$, so $v$ is no longer than $u(s)$, and both being endings of $s$, $v$ is an ending of $u(s)$. Hence $v\,c$ is an ending of $u(s)\,c$. Conversely every ending of $u(s)\,c$ is an ending of $sc$. So the endings of $sc$ that begin $w$ are exactly the endings of $u(s)\,c$ that begin $w$, and the longest of them depends only on $u(s)$ and $c$. Every string avoiding $w$ is accepted, so (ii) holds trivially. $\square$

For $HH$ the states are $\varnothing$ and $H$, and from $H$ the letter $T$ returns to $\varnothing$. For $HT$ the states are $\varnothing$ and $H$, but from $H$ the letter $H$ keeps the state at $H$ and the letter $T$ is forbidden: once an $H$ appears, the string is trapped. The state graph, not the length of the word, decides the count.

{{item:ex-hth}}

{{item:ex-bmt13}}

A word may also be wanted as a scattered pattern: its letters in order, not necessarily next to each other. Then the state is how many letters of the pattern have been found so far, taking each letter at its first chance; a letter that matches the next letter of the pattern advances the state, and any other letter leaves it alone.

### Practice

{{item:p-chmmc16}}

{{item:p-mbmt24}}

{{item:p-digits}}

{{item:p-umd03}}

{{item:p-lehigh17}}

{{item:p-aime05}}`
    },
    "C2.6.4": {
      body: String.raw`A $2\times n$ board split neatly on its first column (C2.5.1). A $3\times n$ board does not: the dominoes covering its first column can stick into the second column in more than one way ({{ref:fig:start3}}).

{{fig:start3}}

Tile the board column by column. When the first $j$ columns are completely covered, some cells of column $j+1$ may already be covered by horizontal dominoes that stick out. The set of those cells is the __profile__, and it is a state: which dominoes can be placed in the next column, and the profile after them, depend only on which of its cells are already covered. A board is finished when its last column is full and nothing sticks out.

{{item:c-profile}}

{{item:ex-squares}}

For three rows the profiles are few, and symmetry merges them further. When the profile is empty, the region still to tile is a full board. When one corner cell of the next column is covered, the region is a full board with a corner cell missing, and by turning the board over it does not matter which corner. These two shapes are all that is needed.

{{item:ex-hmmt99}}

The same idea handles boards with other pieces. The pieces decide which profiles occur, and listing the ways to cover the leftmost uncovered cell gives the arrows.

### Practice

{{item:p-ltri}}

{{item:p-hole}}

{{item:p-own-big}}`
    },
    "C2.6.5": {
      body: String.raw`A path that must stay in a region is a construction in which some states are forbidden. The table handles that by giving the forbidden states the count $0$; nothing else changes.

{{item:c-diag}}

The numbers on the diagonal, $1,1,2,5,14$, are the __Catalan numbers__. They count paths that stay on one side of a diagonal, and also ballot sequences in which one candidate is never behind, as in the score sequences of Section C2.5.4. Their formula, and the many other objects they count, are in Sections C2.7.3 and C2.7.5; here they are only computed. A reflection argument gives a formula when the region is a half-plane. The table works for any region.

### Paths in a strip

When a walk on the integers must stay in $\{0,1,\dots,m\}$, its state is its position, and the state graph is a path with $m+1$ vertices. The graph never grows, so the counts satisfy a recurrence of fixed order, however long the walk.

{{item:ex-elevator}}

### Practice

{{item:p-pumac15}}

{{item:p-strip}}

{{item:p-amc21}}`
    },
    "C2.6.6": {
      body: String.raw`Some questions are about a total: the digit sum modulo $3$, the number of heads, the number of times a pattern occurs. Add the total, or the part of it the question needs, to the state.

{{item:c-mod3}}

{{item:ex-digits}}

{{item:ex-exactly}}

### Transfer matrices

{{refresh:A2.21.1|You have $3$ paths ending at $P$ and $2$ at $Q$. Each path at $P$ has two ways to reach $R$, and each at $Q$ has one. How many paths reach $R$ in the next step?|Each old count contributes once per available arrow. The new count is $3\cdot2+2\cdot1=8$. This is the product of the row $(3,2)$ and the column with entries $2,1$ in that order.}}

Number the states $1,\dots,r$ and let $T$ be the $r\times r$ matrix whose entry $T_{st}$ is the number of arrows from $s$ to $t$: the __transfer matrix__. Write $N_k$ as the row vector $(N_k(1),\dots,N_k(r))$.

:::theorem thm-matrix | The transfer matrix | transfer matrix; transfer-matrix method
For every $k\ge0$, $N_k=N_0T^k$, and the entry $(T^k)_{st}$ is the number of walks of $k$ arrows from $s$ to $t$. The number of closed walks of $k$ arrows, counted once for each starting state, is the trace $\operatorname{tr}T^k=\sum_s (T^k)_{ss}$.
:::

__Proof.__ {{ref:thm-state}} says $N_{k+1}(t)=\sum_s N_k(s)\,T_{st}$, which is the row vector $N_k$ times $T$; by induction $N_k=N_0T^k$. Taking $N_0$ to be $1$ at $s$ and $0$ elsewhere, $N_k(t)$ counts walks of $k$ arrows from $s$ to $t$ (the construction whose start is $s$), and it equals $(N_0T^k)_t=(T^k)_{st}$. Summing the diagonal entries counts the closed walks from each state. $\square$

The table of the earlier sections is this product computed one row at a time, and by hand that is usually the best way to compute it. The matrix form is useful for two things. First, rings: a coloring of a ring of $n$ positions under a rule about neighbors is a closed walk of $n$ arrows in the state graph, so ring counts are traces. With $k$ colors and neighbors different, $T$ is the $k\times k$ matrix with $0$ on the diagonal and $1$ elsewhere, and $\operatorname{tr}T^n$ is the ring count $(k-1)^n+(-1)^n(k-1)$ of Section C2.5.2; the eigenvalues of $T$ (A2.21) give that formula directly. Second, recurrences: each state count satisfies one linear recurrence, which can be found by eliminating states.

{{item:c-matrix}}

For the mail carrier of {{ref:ex-aime01}}, the arrows give $M_n=E_{n-1}+EE_{n-1}$, $E_n=M_{n-1}$ and $EE_n=E_{n-1}=M_{n-2}$. Substituting, $M_n=M_{n-2}+M_{n-3}$, and the other two counts are shifted copies of $M$, so the totals satisfy the same recurrence: $t_n=t_{n-2}+t_{n-3}$. Elimination like this turns any small state graph into one recurrence, of order at most the number of states.

### Practice

{{item:p-bmt22}}

{{item:p-chmmc17}}

{{item:p-bmt24}}

{{item:p-subsets}}

{{item:p-cmimc18}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A state is a label on partial objects that decides which steps may come next, the label after each, and whether the object is finished ({{ref:def-state}}). With a state, partial objects correspond to walks in the state graph and the counts satisfy $N_{k+1}(t)=\sum_{s\to t}N_k(s)$ ({{ref:thm-state}}). Two partial objects with the same state have the same futures ({{ref:thm-future}}), which is the test for a label that is too small; states whose arrow counts into every group agree can be merged ({{ref:thm-merge}}). To avoid a word, the state is the longest ending that begins the word ({{ref:thm-pattern}}). Tilings use the profile of covered cells, regions use forbidden states, and totals use a counter in the state. The table is the product $N_0T^k$, and ring counts are traces ({{ref:thm-matrix}}).

### Signals to look for

- A step-by-step construction with a local rule: ask what you need to know at each step, and check that it decides the future.
- Two partial objects you are counting together that can be finished differently: the state is too small.
- Letters, colors or instruments that play the same role: merge their states by symmetry.
- "Does not contain" a word: states are the beginnings of the word.
- A board wider than two cells: tile column by column and track the profile.
- A path that must stay in a region: the same table with $0$ on the forbidden points.
- "Divisible by", "exactly $k$" or "an even number of": add a counter to the state.
- A ring with a local rule: count closed walks, or fix what happens at one position.

### Where this goes next

Chapter C2.7 counts paths and distributions with global restrictions by formulas: reflection and the Catalan numbers. Chapter C2.8 turns a state graph into a generating function. Chapter C2.10 uses states to compute probabilities and expected waiting times for random processes, and Chapter A2.21 studies matrix powers and walk counts.

### Reference cards

- [[walk-counting-dp]] Counting walks on a state graph one step at a time.
- [[restricted-sequences]] Strings with a forbidden pattern counted by what they end with.
- [[transfer-matrix-method]] The table of transitions, whose powers count walks.
- [[tiling-a-board]] Tilings counted by the profile of the edge.
- [[recursive-counting]] A recurrence read from the state graph.`
  },
  items: {
    "open-uu": {
      kind: "checkpoint",
      q: String.raw`A path from $(0,0)$ to $(4,4)$ uses unit steps $R$ (right) and $U$ (up). How many such paths never take two $U$ steps in a row?`,
      answer: "5",
      solution: String.raw`The four $R$ steps leave five gaps (before, between and after them), and the four $U$ steps must go into different gaps ({{ref:fig:open-uu}}). So there are $\binom54=5$ paths.

{{fig:open-uu}}`
    },
    "c-letter": {
      kind: "checkpoint",
      q: String.raw`Strings of the letters $A$, $B$, $C$ are built letter by letter, and $A$ may never be immediately followed by $B$. Which label is a state?`,
      choices: ["The number of letters written so far", "The last letter written", "The first letter written", "The number of $A$'s written so far"],
      answer: "B",
      solution: String.raw`Only the last letter decides whether $B$ may come next, and after any new letter the new last letter is that letter, so (i) holds; every string written is finished, so (ii) holds. The other labels fail (i): $CA$ and $CB$ have the same length, the same first letter and one $A$ each, yet $B$ may follow $CB$ and not $CA$.`
    },
    "c-three": {
      kind: "checkpoint",
      q: String.raw`How many paths from $(0,0)$ to $(4,4)$ with unit steps $R$ and $U$ never take three steps in the same direction in a row?`,
      answer: "34",
      solution: String.raw`A state is (point, last step, whether the last two steps are equal), and the table gives $34$. It is quicker to count by runs. The $R$ steps form runs of length $1$ or $2$ adding to $4$: $2+2$, three arrangements of $2+1+1$, or $1+1+1+1$, that is $1$, $3$, $1$ ways with $2$, $3$, $4$ runs. The same holds for $U$, and the runs alternate, so the numbers $r$ and $u$ of runs differ by at most $1$, and if $r=u$ the path can begin with either letter. Equal numbers: $2(1\cdot1+3\cdot3+1\cdot1)=22$. Numbers differing by $1$: $(2,3),(3,2),(3,4),(4,3)$ give $3+3+3+3=12$. Total $34$.`
    },
    "ex-aime03": {
      kind: "example", slug: "2003-aime-ii-3",
      title: "The last letter is the state",
      solution: String.raw`__What do you need to know?__ Only the last letter: it decides which letter may follow, and the new last letter is the letter just written. So the last letter is a state, with these arrows:
$$\begin{gathered}A\to A,\ A\to C,\\ B\to B,\ B\to A,\\ C\to C,\ C\to B.\end{gathered}$$

__Count.__ The first letter can be any of the three. After that every state has exactly two arrows out, so each word has exactly two extensions and the number of good words doubles with each letter. There are $3\cdot2^6=192$ good words of seven letters.

The three states never had to be told apart: each sends two arrows, so they could be counted as one. Section C2.6.2 makes that a rule.`
    },
    "ex-cmimc18": {
      kind: "example", slug: "2018-cmimc-combinatorics-3",
      title: "A state with two layers",
      solution: String.raw`__What do you need to know?__ The point is not enough: whether stepping onto $(2,2)$ moves Michelle elsewhere depends on whether the devices have been used. So the state is the point together with a flag, used or unused. Picture two copies of the grid ({{ref:fig:teleport}}): Michelle starts in the unused copy, and her first arrival at $(2,2)$ or $(3,3)$ moves her to the other device's point in the used copy, where the grid is ordinary.

{{fig:teleport}}

__The unused copy.__ Paths in it never land on $(2,2)$ or $(3,3)$. Paths from $(0,0)$ to $(5,5)$ avoiding both points, by subtracting those through either point:
$$\begin{aligned}&\binom{10}5-\Bigl[\binom42\binom63+\binom63\binom42-\binom42\binom21\binom42\Bigr]\\&\quad=252-(120+120-72)=84.\end{aligned}$$

__The jumps.__ Arriving at $(2,2)$ (all $\binom42=6$ paths there are in the unused copy) sends Michelle to $(3,3)$ in the used copy. Arriving at $(3,3)$ without passing $(2,2)$, in $\binom63-\binom42\binom21=20-12=8$ ways, sends her to $(2,2)$ in the used copy.

__The used copy.__ From $(3,3)$ there are $\binom42=6$ paths to $(5,5)$, and from $(2,2)$ there are $\binom63=20$. So $6\cdot6+8\cdot20=196$ paths finish in the used copy.

The total is $84+196=280$. The same two-layer picture handles any one-time event: a toll paid once, a key picked up, a rule that changes after its first use.`
    },
    "p-smt25": {
      kind: "practice", slug: "2025-smt-discrete-2",
      answer: "63", prompt: "Enter the number of words.",
      solution: String.raw`The state is whether the last letter is $a$. After an $a$ only $a$ may follow, so once an $a$ is written the rest of the word is $a$'s. A word is therefore a string of $b$'s and $c$'s of length $j$ followed by $5-j$ letters $a$, for $j=0,\dots,5$. That gives $1+2+4+8+16+32=63$ words.`
    },
    "p-umd25": {
      kind: "practice", slug: "2025-umd-hsmc-part-i-16",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The state is how the string ends: in $2$ (call the count $a$), in a single $3$ ($b$), or in $33$ ($c$). A $2$ may follow only a $3$, and a $3$ may follow a $2$ or a single $3$, so
$$a'=b+c,\qquad b'=a,\qquad c'=b,$$
starting from $(a,b,c)=(1,1,0)$ at length $1$. The totals for lengths $1$ to $12$ are $2,3,4,5,7,9,12,16,21,28,37,49$; at length $12$, $(a,b,c)=(21,16,12)$. The answer is $49$, choice (A).`
    },
    "pp-notstate": {
      kind: "practice", proof: true,
      problem: String.raw`Strings of the letters $H$ and $T$ are built letter by letter, and no three equal letters may be consecutive. Prove that the last letter alone is not a state, and that the pair (last letter, length of the final run of that letter) is a state.`,
      solution: String.raw`__Not a state.__ The strings $HH$ and $TH$ both end in $H$. The letter $H$ may be added to $TH$ (giving $THH$) but not to $HH$. So two partial objects with the same label have different allowed steps, and (i) fails.

__A state.__ Let the label be $(x,\ell)$, where $x$ is the last letter and $\ell\in\{1,2\}$ is the length of the final run (every allowed string has $\ell\le2$). Adding the other letter is always allowed and gives the label (other letter, $1$). Adding $x$ again is allowed exactly when $\ell=1$, and gives $(x,2)$. Both the allowed steps and the new labels depend only on $(x,\ell)$, which is (i). Every allowed string is finished, so (ii) holds. $\square$`
    },
    "c-sufficient": {
      kind: "checkpoint",
      q: String.raw`Strings of $H$ and $T$ are built letter by letter with no three consecutive $H$'s. Which label is __not__ a state?`,
      choices: ["The last two letters", "The length of the final run of $H$'s ($0$, $1$ or $2$)", "The last letter", "The whole string so far"],
      answer: "C",
      solution: String.raw`$HH$ and $TH$ both end in $H$, but $H$ may follow $TH$ and not $HH$; by {{ref:thm-future}} the last letter is not a state. The last two letters decide whether another $H$ is allowed, and so does the length of the final run of $H$'s. The whole string is always a state, just a wasteful one.`
    },
    "c-merge": {
      kind: "checkpoint",
      q: String.raw`In how many ways can a row of $7$ squares be colored red, green or blue so that neighboring squares have different colors?`,
      answer: "192",
      solution: String.raw`The state is the last color, and each of the three states has exactly two arrows out. So every coloring has two extensions, and there are $3\cdot2^6=192$ colorings.`
    },
    "ex-aime01": {
      kind: "example", slug: "2001-aime-i-14",
      title: "Choose the state by asking what the rule looks at",
      solution: String.raw`__What do you need to know?__ Write a pattern as a word in $M$ (mail) and $E$ (empty): the rules forbid $MM$ and $EEE$. Whether the next house may get mail depends on whether the last one did; whether it may be empty depends on how many empty houses end the word. So the state is how the word ends: $M$, exactly one $E$, or $EE$ ({{ref:fig:mail}}).

{{fig:mail}}

__The arrows.__ After $M$ the next house must be empty. After one $E$ the next house can get mail or be the second empty house. After $EE$ it must get mail. So
$$\begin{gathered}M_n=E_{n-1}+EE_{n-1},\\ E_n=M_{n-1},\qquad EE_n=E_{n-1},\end{gathered}$$
starting from $M_1=E_1=1$, $EE_1=0$.

__The table.__ Each column is computed from the one before:

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| $M$ | $1$ | $1$ | $2$ | $2$ | $3$ | $4$ | $5$ | $7$ | $9$ | $12$ |
| $E$ | $1$ | $1$ | $1$ | $2$ | $2$ | $3$ | $4$ | $5$ | $7$ | $9$ |
| $EE$ | $0$ | $1$ | $1$ | $1$ | $2$ | $2$ | $3$ | $4$ | $5$ | $7$ |

| $n$ | $11$ | $12$ | $13$ | $14$ | $15$ | $16$ | $17$ | $18$ | $19$ |
| $M$ | $16$ | $21$ | $28$ | $37$ | $49$ | $65$ | $86$ | $114$ | $151$ |
| $E$ | $12$ | $16$ | $21$ | $28$ | $37$ | $49$ | $65$ | $86$ | $114$ |
| $EE$ | $9$ | $12$ | $16$ | $21$ | $28$ | $37$ | $49$ | $65$ | $86$ |

Every state is accepting, so the answer is $151+114+86=351$. {{ref:p-umd25}} has the same state graph with $M$ and $E$ renamed $2$ and $3$.`
    },
    "ex-smt21": {
      kind: "example", slug: "2021-smt-combinatorics-9",
      title: "Merging by symmetry",
      solution: String.raw`__What do you need to know?__ For each instrument, how many days in a row it has been missed: $0$ if it was practiced today, otherwise $1$ or $2$. The state is the pair $(v,p)$ of these numbers for violin and piano. Practicing violin turns $(v,p)$ into $(0,p+1)$, piano into $(v+1,0)$, and a break into $(v+1,p+1)$; a step is allowed when both numbers stay at most $2$.

__The states.__ Before day $1$ the state is $(0,0)$, and on day $1$ it becomes $(0,1)$, $(1,0)$ or $(1,1)$. From $(1,1)$ the day-$2$ moves give $(0,2)$, $(2,0)$ or $(2,2)$, and $(2,2)$ has no allowed move at all, since every choice leaves one instrument missed three days. From then on only the six states with one coordinate $0$ or the pair $\{1,2\}$ occur.

__Merge by swapping the instruments.__ Let $X=\{(0,1),(1,0)\}$, $Y=\{(0,2),(2,0)\}$, $Z=\{(1,2),(2,1)\}$. From $(0,1)$ the three choices lead to $(0,2)\in Y$, $(1,0)\in X$ and $(1,2)\in Z$; from $(0,2)$ only piano is allowed, leading to $(1,0)\in X$; from $(1,2)$ only piano, leading to $(2,0)\in Y$. The states $(1,0)$, $(2,0)$, $(2,1)$ behave the same way with the instruments swapped. So {{ref:thm-merge}} applies, with
$$x'=x+y,\qquad y'=x+z,\qquad z'=x.$$

__The table.__ Day $2$ has $(x,y,z)=(2,4,2)$: two from each state of $X$, and from $(1,1)$ the two states of $Y$.

| day | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $x$ | $2$ | $6$ | $10$ | $18$ | $34$ | $62$ | $114$ |
| $y$ | $4$ | $4$ | $8$ | $16$ | $28$ | $52$ | $96$ |
| $z$ | $2$ | $2$ | $6$ | $10$ | $18$ | $34$ | $62$ |

There are $114+96+62=272$ schedules. Nine states became three, and the arithmetic stayed small.`
    },
    "ex-cmimc17": {
      kind: "example", slug: "2017-cmimc-combinatorics-3",
      title: "Merging by distance",
      solution: String.raw`__What do you need to know?__ Where Annie is: six states. But the question only asks about the start, and the hexagon looks the same from the start in both directions, so group the vertices by their distance from the start: $0$, $1$ (two vertices), $2$ (two vertices) and $3$ (the opposite vertex) ({{ref:fig:hexagon}}).

{{fig:hexagon}}

__Check the merge.__ The start has $2$ arrows into distance $1$. Each vertex at distance $1$ has $1$ arrow to the start and $1$ to distance $2$; each vertex at distance $2$ has $1$ arrow to distance $1$ and $1$ to distance $3$; the opposite vertex has $2$ arrows into distance $2$. Vertices in the same group send the same numbers of arrows into each group, so {{ref:thm-merge}} gives, for the counts $d_0,d_1,d_2,d_3$ of walks,
$$\begin{gathered}d_0'=d_1,\qquad d_1'=2d_0+d_2,\\ d_2'=d_1+2d_3,\qquad d_3'=d_2.\end{gathered}$$

__The table.__ After an even number of seconds Annie is at distance $0$ or $2$, after an odd number at $1$ or $3$:

| seconds | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ |
| $d_0$ | $1$ | $2$ | $6$ | $22$ | $86$ | $342$ |
| $d_2$ | $0$ | $2$ | $10$ | $42$ | $170$ | $682$ |

(The odd columns are $(d_1,d_3)=(2,0),(6,2),(22,10),(86,42),(342,170)$.) So $342$ of the $2^{10}$ equally likely walks end at the start, and the probability is $\dfrac{342}{1{,}024}=\dfrac{171}{512}$.`
    },
    "p-red": {
      kind: "practice",
      problem: String.raw`A row of $10$ squares is colored with $4$ colors, one of which is red, so that neighboring squares have different colors. In how many colorings are the first and the last square both red?`,
      answer: "4920", prompt: "Enter the number of colorings.",
      solution: String.raw`The state could be the last color, but the three colors other than red play the same role, so merge them ({{ref:thm-merge}}): let $r$ count the colorings ending in red and $n$ those ending in another color. From red there are $3$ arrows into "not red"; from a non-red color there is $1$ arrow into red and $2$ into "not red". So
$$r'=n,\qquad n'=3r+2n,$$
starting from $(r,n)=(1,0)$ at the first square. The pairs are $(1,\ 0),\ (0,\ 3),\ (3,\ 6),\ (6,\ 21),\ (21,\ 60),\ (60,\ 183),\ (183,\ 546),\ (546,\ 1{,}641),\ (1{,}641,\ 4{,}920)$ for squares $1$ to $9$, and $r_{10}=n_9=4{,}920$.`
    },
    "p-aime15": {
      kind: "practice", slug: "2015-aime-ii-12",
      answer: "548", prompt: "Enter the integer answer.",
      solution: String.raw`The rule looks at the length of the final run, not at its letter, so merge $A$ and $B$ and let $a_j$ count the strings whose final run has length $j\in\{1,2,3\}$. A new letter either switches (to run length $1$) or extends the run, if it is shorter than $3$:
$$a_1'=a_1+a_2+a_3,\qquad a_2'=a_1,\qquad a_3'=a_2,$$
starting from $(2,0,0)$ at length $1$.

| length | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| $a_1$ | $2$ | $2$ | $4$ | $8$ | $14$ | $26$ | $48$ | $88$ | $162$ | $298$ |
| $a_2$ | $0$ | $2$ | $2$ | $4$ | $8$ | $14$ | $26$ | $48$ | $88$ | $162$ |
| $a_3$ | $0$ | $0$ | $2$ | $2$ | $4$ | $8$ | $14$ | $26$ | $48$ | $88$ |

The answer is $298+162+88=548$.`
    },
    "p-aime08": {
      kind: "practice", slug: "2008-aime-i-11",
      hints: [String.raw`A finished run of $A$'s must be even, but an unfinished one may be odd for a moment. What about the final run do you need to know to decide whether the letter may change?`],
      answer: "172", prompt: "Enter the integer answer.",
      solution: String.raw`__The state.__ Record the last letter and the parity of the final run: $A_o,A_e,B_o,B_e$. The letter may change only when the run just ended is allowed, that is after $A_e$ or $B_o$; the run continues from any state. So
$$\begin{gathered}A_o'=A_e+B_o,\qquad A_e'=A_o,\\ B_o'=A_e+B_e,\qquad B_e'=B_o,\end{gathered}$$
where the first equation counts both a run of $A$'s continuing from $A_e$ and a new run after $B_o$. The accepting states are $A_e$ and $B_o$. At length $1$: $A_o=B_o=1$.

__The table__ of $(A_o,A_e,B_o,B_e)$, with the accepted total $A_e+B_o$:

| length | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| $A_o$ | $1$ | $1$ | $1$ | $3$ | $2$ | $6$ | $6$ |
| $A_e$ | $0$ | $1$ | $1$ | $1$ | $3$ | $2$ | $6$ |
| $B_o$ | $1$ | $0$ | $2$ | $1$ | $3$ | $4$ | $5$ |
| $B_e$ | $0$ | $1$ | $0$ | $2$ | $1$ | $3$ | $4$ |

| length | $8$ | $9$ | $10$ | $11$ | $12$ | $13$ | $14$ |
| $A_o$ | $11$ | $16$ | $22$ | $37$ | $49$ | $80$ | $113$ |
| $A_e$ | $6$ | $11$ | $16$ | $22$ | $37$ | $49$ | $80$ |
| $B_o$ | $10$ | $11$ | $21$ | $27$ | $43$ | $64$ | $92$ |
| $B_e$ | $5$ | $10$ | $11$ | $21$ | $27$ | $43$ | $64$ |

The answer is $A_e+B_o=80+92=172$.`
    },
    "c-hh": {
      kind: "checkpoint",
      q: String.raw`How many strings of $8$ letters $H$ and $T$ contain no $HH$?`,
      answer: "55",
      solution: String.raw`The state is whether the last letter is $H$. After $H$ only $T$ may follow; after $T$ (or at the start) either letter. So the counts ending in $T$ and in $H$ go $(1,1),(2,1),(3,2),(5,3),\dots$: each new count ending in $T$ is the old total and each new count ending in $H$ is the old count ending in $T$. The totals are Fibonacci numbers $2,3,5,8,13,21,34,55$, and length $8$ gives $55$.`
    },
    "c-ht": {
      kind: "checkpoint",
      q: String.raw`How many strings of $8$ letters $H$ and $T$ contain no $HT$?`,
      answer: "9",
      solution: String.raw`Once an $H$ appears, a $T$ can never follow it again. So the string is some $T$'s followed by some $H$'s, $T^aH^{8-a}$ with $a=0,\dots,8$: $9$ strings.`
    },
    "ex-hth": {
      kind: "example",
      title: "A word that overlaps itself",
      problem: String.raw`How many strings of $8$ letters $H$ and $T$ do not contain $HTH$?`,
      solution: String.raw`__The states.__ By {{ref:thm-pattern}} the states are the beginnings of $HTH$ shorter than the word: $\varnothing$, $H$, $HT$ ({{ref:fig:hth}}).

{{fig:hth}}

From $\varnothing$, $H$ leads to $H$ and $T$ stays at $\varnothing$. From $H$, another $H$ stays at $H$ (the longest ending of $HH$ that begins $HTH$ is $H$) and $T$ leads to $HT$. From $HT$, $T$ gives $HTT$, which has no ending that begins $HTH$, so it returns to $\varnothing$; $H$ would complete the word. Writing $a,b,c$ for the counts in $\varnothing,H,HT$:
$$a'=a+c,\qquad b'=a+b,\qquad c'=b.$$

__The table__, from $(1,0,0)$ for the empty string:

| length | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $a$ | $1$ | $1$ | $1$ | $2$ | $4$ | $7$ | $12$ | $21$ | $37$ |
| $b$ | $0$ | $1$ | $2$ | $3$ | $5$ | $9$ | $16$ | $28$ | $49$ |
| $c$ | $0$ | $0$ | $1$ | $2$ | $3$ | $5$ | $9$ | $16$ | $28$ |

There are $37+49+28=114$ strings. Notice the arrow back from $HT$: the word $HTH$ overlaps itself (it begins and ends with $H$), and when $HT$ is followed by $T$ the partial match is lost completely. A word that does not overlap itself, like $HTT$, loses its partial match more gently, and gives a different count.`
    },
    "ex-bmt13": {
      kind: "example", slug: "2013-bmt-discrete-math-6",
      title: "The first time a pattern appears",
      solution: String.raw`__Reduce to counting.__ The flips stop at flip $12$ exactly when the first $12$ flips end in $HTT$ and $HTT$ does not appear earlier. Equivalently, the first $11$ flips avoid $HTT$ and end in state $HT$, and flip $12$ is $T$. Each sequence of $12$ flips has probability $2^{-12}$.

__The states__ for avoiding $HTT$ are $\varnothing$, $H$, $HT$. From $\varnothing$: $H\to H$, $T\to\varnothing$. From $H$: $H\to H$, $T\to HT$. From $HT$: $H\to H$ (the longest ending of $HTH$ that begins $HTT$ is $H$), and $T$ completes the word. So, with counts $a,b,c$,
$$a'=a,\qquad b'=a+b+c,\qquad c'=b.$$

__The table.__ $a$ stays $1$ (only the all-$T$ string), and from $(b,c)=(0,0)$:

| flips | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
| $b$ | $1$ | $2$ | $4$ | $7$ | $12$ | $20$ | $33$ | $54$ | $88$ | $143$ | $232$ |
| $c$ | $0$ | $1$ | $2$ | $4$ | $7$ | $12$ | $20$ | $33$ | $54$ | $88$ | $143$ |

So $143$ sequences of $11$ flips end in state $HT$, and the probability is $\dfrac{143}{2^{12}}=\dfrac{143}{4096}$. Random processes of this kind, and their expected waiting times, are the subject of Chapter C2.10.`
    },
    "p-mbmt24": {
      kind: "practice", slug: "2024-mbmt-upper-counting-8",
      answer: "64", prompt: "Enter the number of strings.",
      solution: String.raw`The state is how many letters of $2020$ have been found so far, taking each at its first chance ($0$ to $4$). In each state below $4$, one of the two digits advances the state and the other leaves it, and in state $4$ both digits keep it there. A string is pandemic when it ends in state $4$. If the fourth advance happens at digit $p$, the earlier $p-1$ digits contain three advances in any positions (each other digit is forced) and the last $7-p$ digits are free:
$$\begin{aligned}\sum_{p=4}^{7}\binom{p-1}3\,2^{7-p}&=1\cdot8+4\cdot4+10\cdot2+20\cdot1\\&=64.\end{aligned}$$`
    },
    "p-chmmc16": {
      kind: "practice", slug: "2016-chmmc-individual-6",
      answer: "178", prompt: "Enter the number of strings.",
      solution: String.raw`Both forbidden words have the form $xyx$ with $y\neq x$, so the state need only say whether the last two digits are equal ($S$) or different ($D$); the digits themselves merge by symmetry. After $D$ (say $\dots01$) the next digit must repeat the last, giving $S$; after $S$ either digit is allowed, giving $S$ or $D$. So $S'=S+D$ and $D'=S$, from $(S,D)=(2,2)$ at length $2$. The totals are $4,6,10,16,26,42,68,110,178$ for lengths $2$ to $10$, so the answer is $178$.`
    },
    "p-digits": {
      kind: "practice",
      problem: String.raw`How many strings of $5$ decimal digits (leading zeros allowed) do not contain the block $13$?`,
      answer: "96030", prompt: "Enter the number of strings.",
      solution: String.raw`The word $13$ does not overlap itself, and by {{ref:thm-pattern}} the state is whether the string ends in $1$. Let $a$ count the strings ending in $1$ and $b$ the others. A $1$ can follow anything; after a $1$ the other allowed digits are the $8$ that are neither $1$ nor $3$, and after any other digit the $9$ that are not $1$. So
$$a'=a+b,\qquad b'=8a+9b,$$
from $(a,b)=(1,9)$ at length $1$. Then $(10,89)$, $(99,881)$, $(980,8721)$, $(9701,86329)$, and the answer is $9701+86329=96030$. (Check: $100-1=99$ strings of length $2$ avoid $13$, and $10^5-96030=3970$ contain it.)`
    },
    "p-umd03": {
      kind: "practice", slug: "2003-umd-hsmc-part-i-24",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`A sequence with a block of three $0$'s and no block of four is one that avoids $0000$ but not $000$. So the answer is (strings avoiding $0000$) minus (strings avoiding $000$). With the length of the final run of $0$'s as the state, a string avoiding $k$ consecutive $0$'s is counted by a table in which each total is the sum of the previous $k$ totals. Avoiding $000$: $1,2,4,7,13,24,44,81$ for lengths $0$ to $7$. Avoiding $0000$: $1,2,4,8,15,29,56,108$. The answer is $108-81=27$, choice (B).`
    },
    "p-lehigh17": {
      kind: "practice", slug: "2017-lehigh-math-contest-29",
      answer: "338", prompt: "Enter the number of strings.",
      solution: String.raw`By {{ref:thm-pattern}} the states are $\varnothing,A,AB,ABB$. From $\varnothing$: $A\to A$, $B\to\varnothing$. From $A$: $A\to A$, $B\to AB$. From $AB$: $A\to A$, $B\to ABB$. From $ABB$: $B\to\varnothing$ ($ABBB$ has no ending that begins $ABBA$), and $A$ completes the word. With counts $(e,a,b,d)$:
$$e'=e+d,\quad a'=e+a+b,\quad b'=a,\quad d'=b.$$
From $(1,0,0,0)$ the totals for lengths $1$ to $9$ are $2,4,8,15,28,52,97,181,338$; at length $9$ the counts are $(52,157,84,45)$. The answer is $338$.`
    },
    "p-aime05": {
      kind: "practice", slug: "2005-aime-i-5",
      answer: "630", prompt: "Enter the number of arrangements.",
      solution: String.raw`__Split the arrangement.__ An arrangement is a sequence of colors (which $4$ of the $8$ places are gold: $\binom84=70$ ways) together with an orientation for each coin, face up ($U$) or face down ($D$), read from the bottom. The colors do not affect the rule, so the two choices are independent.

__The orientations.__ Two adjacent coins are face to face when a coin with its face up has a coin with its face down directly on it: the orientation string must avoid $UD$. As in {{ref:c-ht}}, once a $U$ appears no $D$ can follow, so the string is $D^aU^{8-a}$ for $a=0,\dots,8$: $9$ strings.

The answer is $70\cdot9=630$.`
    },
    "c-profile": {
      kind: "checkpoint",
      q: String.raw`How many ways are there to tile a $3\times2$ board with three $1\times2$ dominoes?`,
      answer: "3",
      solution: String.raw`Either all three dominoes are horizontal, or one is horizontal in the top or bottom row and the other two cells of each column are covered by a vertical domino ({{ref:fig:c-profile}}). That gives $1+2=3$ tilings.

{{fig:c-profile}}`
    },
    "ex-squares": {
      kind: "example",
      title: "Profiles on a board of two rows",
      problem: String.raw`In how many ways can a $2\times4$ board be tiled by $1\times1$ squares and $1\times2$ dominoes (in either direction)?`,
      solution: String.raw`__Why the first column does not split cleanly.__ A $2\times n$ board with dominoes only splits on its first column (C2.5.1). With squares too, the top cell can start a horizontal domino while the bottom cell is a square, and then the region left is not a board.

__Profiles.__ After the first $j$ columns are full, the profile of column $j+1$ is empty ($e$), one cell covered ($o$, merging top and bottom by turning the board over), or both covered ($f$). From an empty profile the column is filled by a vertical domino or two squares (next profile empty, $2$ ways), by a square and a horizontal domino in either order (one cell sticking out, $2$ ways), or by two horizontal dominoes (both sticking out); {{ref:fig:profiles}} shows the five. From one covered cell, the other cell is a square (empty) or starts a horizontal domino (one cell sticking out). From a full profile the next column is already covered. So
$$e'=2e+o+f,\qquad o'=2e+o,\qquad f'=e.$$

{{fig:profiles}}

__The table__, from $(e,o,f)=(1,0,0)$ before the first column; the board is finished when the profile after column $4$ is empty:

| columns | $1$ | $2$ | $3$ | $4$ |
| $e$ | $2$ | $7$ | $22$ | $71$ |
| $o$ | $2$ | $6$ | $20$ | $64$ |
| $f$ | $1$ | $2$ | $7$ | $22$ |

There are $71$ tilings.`
    },
    "ex-hmmt99": {
      kind: "example", slug: "1999-hmmt-february-algebra-9",
      title: "Two shapes are enough",
      solution: String.raw`Let $f_n$ count tilings of the $3\times n$ board and $g_n$ tilings of the $3\times n$ board with one corner cell of the first column removed (by turning the board over, it does not matter which corner).

__The full board.__ Look at the three cells of the first column ({{ref:fig:start3}}). Either all three are covered by horizontal dominoes, which leaves a $3\times(n-2)$ board, or a vertical domino covers two of them and a horizontal domino covers the third, at the top or at the bottom; then the third domino sticks into column $2$, and what remains is a $3\times(n-1)$ board with a corner cell missing. So $f_n=f_{n-2}+2g_{n-1}$.

__The board with a corner missing.__ Its first column has two cells. A vertical domino covers both and leaves a full $3\times(n-1)$ board. Otherwise both are covered by horizontal dominoes; then the cell of column $2$ in the missing corner's row can only be covered by a horizontal domino into column $3$, and what remains is a $3\times(n-2)$ board with a corner missing. So $g_n=f_{n-1}+g_{n-2}$.

__The table.__ With $f_0=1$, $f_1=0$, $g_0=0$, $g_1=1$:

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $f_n$ | $1$ | $0$ | $3$ | $0$ | $11$ | $0$ | $41$ | $0$ | $153$ |
| $g_n$ | $0$ | $1$ | $0$ | $4$ | $0$ | $15$ | $0$ | $56$ | $0$ |

There are $153$ tilings. The zeros are no accident: a board with an odd number of cells has no domino tiling. In terms of profiles, $f$ is the empty profile and $g$ merges the two profiles with one corner cell covered; the profiles with two cells covered never needed a name, because the next domino is forced.`
    },
    "p-ltri": {
      kind: "practice",
      problem: String.raw`In how many ways can a $2\times6$ board be tiled by $1\times2$ dominoes (in either direction) and L-shaped trominoes (three cells of a $2\times2$ square, in any of the four orientations)?`,
      answer: "53", prompt: "Enter the number of tilings.",
      solution: String.raw`Let $a_n$ count tilings of the $2\times n$ board and $c_n$ tilings of the $2\times n$ board with one corner cell of the first column removed.

__The full board.__ The first column is covered by a vertical domino ($a_{n-1}$), by two horizontal dominoes ($a_{n-2}$), or by an L-tromino that also covers one cell of column $2$, top or bottom ($2c_{n-1}$); see {{ref:fig:ltri}}. (An L-tromino covering one cell of column $1$ and both of column $2$ would leave the other cell of column $1$ with no tile.) So $a_n=a_{n-1}+a_{n-2}+2c_{n-1}$.

{{fig:ltri}}

__The board with a corner missing.__ The single cell of the first column is covered by a horizontal domino, leaving a $2\times(n-1)$ board with a corner missing ($c_{n-1}$), or by the L-tromino filling the rest of the first $2\times2$ square ($a_{n-2}$). So $c_n=c_{n-1}+a_{n-2}$.

With $a_0=a_1=1$, $c_1=0$: $c_2=1$, $a_2=2$; $a_3=5$, $c_3=2$; $a_4=11$, $c_4=4$; $a_5=24$, $c_5=9$; $a_6=24+11+18=53$.`
    },
    "p-own-big": {
      kind: "practice",
      title: "Large squares on four rows",
      answer: "93",
      problem: String.raw`In how many ways can a $4\times5$ board, with $4$ rows and $5$ columns, be tiled by $1\times1$ squares and $2\times2$ squares?`,
      solution: String.raw`Fill the board column by column. A $2\times2$ square that starts in one column covers two cells of the next one. The possible profiles are empty ($e$); one end pair covered, top or bottom ($o$, merged by turning the board over); the middle pair covered ($m$); and all four covered ($f$).

- From $e$: only small squares (next $e$), one large square at the top or at the bottom ($o$, $2$ ways), one in the middle ($m$), or two ($f$).
- From $o$, two neighboring cells are free: two small squares ($e$) or one large square ($o$).
- From $m$, the two free cells are apart, so they take small squares ($e$).
- From $f$, the column is already full ($e$).

So $e'=e+o+m+f$, $o'=2e+o$, $m'=e$ and $f'=e$. Start from $(1,0,0,0)$:

| columns | $1$ | $2$ | $3$ | $4$ | $5$ |
| $e$ | $1$ | $5$ | $11$ | $35$ | $93$ |
| $o$ | $2$ | $4$ | $14$ | $36$ |  |
| $m$ | $1$ | $1$ | $5$ | $11$ |  |
| $f$ | $1$ | $1$ | $5$ | $11$ |  |

The board is finished when nothing sticks out after column $5$, so there are $93$ tilings.`
    },
    "p-hole": {
      kind: "practice",
      problem: String.raw`A $3\times5$ board has the middle cell of its second column removed. In how many ways can the remaining $14$ cells be tiled by $1\times2$ dominoes?`,
      answer: "8", prompt: "Enter the number of tilings.",
      solution: String.raw`Tile from the left. The middle cell of column $1$ can no longer be covered horizontally, so it is covered by a vertical domino with the top or the bottom cell; say the top (the other case is its mirror image). The bottom cell of column $1$ then needs a horizontal domino into column $2$. Column $2$ now has its middle removed and its bottom covered, so its top cell needs a horizontal domino into column $3$. What remains is columns $3$ to $5$ with the top cell of column $3$ covered ({{ref:fig:hole}}): a $3\times3$ board with a corner missing, which has $g_3=4$ tilings by the table of {{ref:ex-hmmt99}}. With the mirror case, the answer is $2\cdot4=8$.

{{fig:hole}}`
    },
    "c-diag": {
      kind: "checkpoint",
      q: String.raw`How many paths from $(0,0)$ to $(4,4)$ with unit steps $R$ and $U$ never go above the line $y=x$?`,
      answer: "14",
      solution: String.raw`Fill in the table with $0$ above the diagonal ({{ref:fig:c-diag}}). Each entry is the sum of the entry to the left and the entry below:

| | $x=0$ | $1$ | $2$ | $3$ | $4$ |
| $y=4$ | | | | | $14$ |
| $y=3$ | | | | $5$ | $14$ |
| $y=2$ | | | $2$ | $5$ | $9$ |
| $y=1$ | | $1$ | $2$ | $3$ | $4$ |
| $y=0$ | $1$ | $1$ | $1$ | $1$ | $1$ |

So there are $14$ paths.

{{fig:c-diag}}`
    },
    "ex-elevator": {
      kind: "example",
      title: "A walk in a strip",
      problem: String.raw`An elevator serves floors $0$, $1$ and $2$. Each minute it moves one floor up or one floor down. In how many ways can it start at floor $0$ and be at floor $0$ again after $10$ minutes?`,
      solution: String.raw`__The state__ is the floor. From $0$ the only move is to $1$, from $2$ the only move is to $1$, and from $1$ there are two moves, to $0$ and to $2$.

__Merge the ends.__ Floors $0$ and $2$ each send one arrow to $1$, so they form a group $\{0,2\}$, and $1$ sends two arrows into it. By {{ref:thm-merge}} the counts $e$ (at $0$ or $2$) and $m$ (at $1$) satisfy $e'=2m$ and $m'=e$. In two minutes $e$ doubles, so after $10$ minutes the elevator is at $0$ or $2$ in $2^5=32$ ways.

__Split them again.__ Every arrival at an end comes from floor $1$, which sends one arrow to each end. So after any positive even number of minutes the counts at $0$ and at $2$ are equal, and the answer is $32/2=16$.

The same reasoning works in any strip: the state graph is fixed, so a long walk is a short table repeated.`
    },
    "p-pumac15": {
      kind: "practice", slug: "2015-pumac-division-b-combinatorics-3",
      answer: "273", prompt: "Enter the number of ways.",
      solution: String.raw`The price goes up on $10$ days and down on $3$, so without the restriction there are $\binom{13}3=286$ sequences. The state is the price, and $0$ is forbidden. A sequence is bad when the downs get two ahead of the ups at some point; with only three downs that happens first either on day $2$ (down, down, and then the third down on any of the other $11$ days: $11$ sequences) or on day $4$ (down, up, down, down or up, down, down, down: $2$ sequences). So the answer is $286-13=273$. (The table of counts by price, with $0$ at price $0$, gives the same number; C2.7.2 explains why the bad sequences number $\binom{13}1$.)`
    },
    "p-strip": {
      kind: "practice",
      problem: String.raw`A token moves on the points $0,1,2,3$ of a line, one step left or right each second, and may not leave these four points. In how many ways can it start at $0$ and be at $0$ after $12$ seconds?`,
      answer: "89", prompt: "Enter the number of ways.",
      solution: String.raw`After an even number of seconds the token is at $0$ or $2$. In two seconds, from $0$ it can reach $0$ (by $0\to1\to0$) or $2$ (by $0\to1\to2$); from $2$ it can reach $0$ in one way ($2\to1\to0$) and $2$ in two ($2\to1\to2$, $2\to3\to2$). So the counts $(p,q)$ at $0$ and $2$ change by $p'=p+q$, $q'=p+2q$. From $(1,0)$: $(1,1)$, $(2,3)$, $(5,8)$, $(13,21)$, $(34,55)$, $(89,144)$. After $12$ seconds the answer is $89$, a Fibonacci number.`
    },
    "p-amc21": {
      kind: "practice", slug: "2021-fall-amc-12b-17",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The points within $1$ of the start are the start $O$ and its six neighbors, which form a regular hexagon of side $1$. By symmetry the six neighbors merge into one state $N$. From $O$ all $6$ moves lead to $N$. From a neighbor, $1$ move returns to $O$, $2$ moves go to the adjacent neighbors on the hexagon, and $3$ leave the region ({{ref:fig:tri-grid}}).

{{fig:tri-grid}}

So, counting move sequences, $o'=n$ and $n'=6o+2n$. From $(o,n)=(1,0)$: $(0,6)$, $(6,12)$, $(12,60)$, $(60,192)$, $(192,744)$. After $5$ moves $192+744=936$ of the $6^5=7{,}776$ sequences stay in the region, and $\dfrac{936}{7{,}776}=\dfrac{13}{108}$, choice (A).`
    },
    "c-mod3": {
      kind: "checkpoint",
      q: String.raw`How many strings of $4$ digits from $\{0,1,2\}$ have digit sum divisible by $3$?`,
      answer: "27",
      solution: String.raw`The state is the sum so far modulo $3$, and from every residue each residue is reached by exactly one digit. So the first three digits are free ($27$ ways) and the last digit is then forced. The answer is $27$, one third of $81$.`
    },
    "ex-digits": {
      kind: "example",
      title: "A residue as the state",
      problem: String.raw`How many positive integers less than $1000$ have no digit $0$ and a digit sum divisible by $3$?`,
      solution: String.raw`__The state__ is the digit sum modulo $3$. Among the digits $1$ to $9$, exactly three have each residue ($1,4,7$; $2,5,8$; $3,6,9$), so from every state there are three arrows into each state.

__Count by length.__ After the first digit the three residues have $3$ numbers each. Each further digit multiplies every count by $9$ and keeps the three residues equal, since each residue receives $3$ arrows from each. So the numbers with $L$ digits and sum divisible by $3$ number $3\cdot9^{L-1}$: $3$, $27$ and $243$ for $L=1,2,3$. The answer is $3+27+243=273$.

When the arrows are this even, the counter is spread evenly and the answer is a third of the total. When they are not, as in {{ref:p-subsets}}, the table is needed.`
    },
    "ex-exactly": {
      kind: "example",
      title: "Counting occurrences",
      problem: String.raw`In how many strings of $8$ letters $H$ and $T$ does $HH$ occur exactly twice? (Occurrences may overlap: $HHH$ contains $HH$ twice.)`,
      solution: String.raw`__The state__ is the last letter together with the number of occurrences so far, which can stop at $2$: a string with three occurrences can never come back to two. Adding $T$ keeps the count; adding $H$ after $H$ raises it by $1$.

__The table__ of counts in the states $(H,j)$ and $(T,j)$ for $j=0,1,2$:

| length | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $H,0$ | $1$ | $1$ | $2$ | $3$ | $5$ | $8$ | $13$ | $21$ |
| $H,1$ | $0$ | $1$ | $1$ | $3$ | $5$ | $10$ | $18$ | $33$ |
| $H,2$ | $0$ | $0$ | $1$ | $1$ | $4$ | $7$ | $16$ | $31$ |
| $T,0$ | $1$ | $2$ | $3$ | $5$ | $8$ | $13$ | $21$ | $34$ |
| $T,1$ | $0$ | $0$ | $1$ | $2$ | $5$ | $10$ | $20$ | $38$ |
| $T,2$ | $0$ | $0$ | $0$ | $1$ | $2$ | $6$ | $13$ | $29$ |

Each $T$ entry is the sum of both entries with the same $j$ in the previous column; each $(H,j)$ entry is $(T,j)$ plus $(H,j-1)$ from the previous column. The answer is $31+29=60$. The row $j=0$ reproduces the strings with no $HH$ ({{ref:c-hh}}): a counter only adds layers to the old state graph.`
    },
    "c-matrix": {
      kind: "checkpoint",
      q: String.raw`$T$ is the transfer matrix of a state graph. What does the entry $(T^3)_{st}$ count?`,
      choices: ["Walks of $3$ arrows from $s$ to $t$", "The cube of the number of arrows from $s$ to $t$", "States that can be reached from $s$ in at most $3$ arrows", "Walks of at most $3$ arrows from $s$ to $t$"],
      answer: "A",
      solution: String.raw`By {{ref:thm-matrix}}, $(T^k)_{st}$ counts walks of exactly $k$ arrows from $s$ to $t$; in $(T^3)_{st}=\sum_{u,v}T_{su}T_{uv}T_{vt}$ each term counts the walks through $u$ and $v$.`
    },
    "p-bmt22": {
      kind: "practice", slug: "2022-bmt-discrete-math-4",
      answer: "932", prompt: "Enter the number of outcomes.",
      solution: String.raw`The state could be (last winner, number of streaks so far), but the complement is short: an outcome is decided by the first winner and the rounds after which the winner changes. With at most $3$ streaks there are at most $2$ changes among the $9$ gaps between rounds: $2\bigl(\binom90+\binom91+\binom92\bigr)=2(1+9+36)=92$ outcomes. The answer is $2^{10}-92=932$.`
    },
    "p-chmmc17": {
      kind: "practice", slug: "2017-chmmc-individual-10",
      answer: "1111", prompt: "Enter the number of tuples.",
      solution: String.raw`The state is the sum so far modulo $7$. From residue $r$, the values $1,\dots,6$ lead to every residue except $r$ itself. So if $N_k$ is the count with residue $t$, then $N_{k+1}(t)=6^k-N_k(t)$. For $t=1$: $N_1=1$, $N_2=6-1=5$, $N_3=36-5=31$, $N_4=216-31=185$, $N_5=1{,}296-185=1{,}111$.`
    },
    "p-bmt24": {
      kind: "practice", slug: "2024-bmt-discrete-math-4",
      answer: "44", prompt: "Enter the number of assignments.",
      solution: String.raw`Each player must be in a run of at least two around the table. Take the states $G_1,G_2,Y_1,Y_2$: the last player's team, and whether the current run has length $1$ or at least $2$. From a run of length $1$ the next player must continue it; from a run of length at least $2$ the next player continues it or starts a run of the other team. An assignment of the ring is a closed walk of $8$ arrows ({{ref:thm-matrix}}), so the count is $\operatorname{tr}T^8=6+17+6+17=46$. That includes the two assignments in which everyone is on one team (the walk that loops at $G_2$ or at $Y_2$), which the problem excludes. The answer is $46-2=44$.`
    },
    "p-subsets": {
      kind: "practice",
      problem: String.raw`How many subsets of $\{1,2,\dots,10\}$ (including the empty set) have a sum divisible by $5$?`,
      answer: "208", prompt: "Enter the number of subsets.",
      solution: String.raw`Decide the elements $1,2,\dots,10$ in turn; the state is the sum so far modulo $5$. Leaving out $k$ keeps the residue and taking $k$ adds $k$, so the new count at residue $r$ is the old count at $r$ plus the old count at $r-k$. The counts at residues $0,1,2,3,4$:

| after | $0$ | $1$ | $2$ | $3$ | $4$ |
| $1$ | $1$ | $1$ | $0$ | $0$ | $0$ |
| $2$ | $1$ | $1$ | $1$ | $1$ | $0$ |
| $3$ | $2$ | $2$ | $1$ | $2$ | $1$ |
| $4$ | $4$ | $3$ | $3$ | $3$ | $3$ |
| $5$ | $8$ | $6$ | $6$ | $6$ | $6$ |
| $6$ | $14$ | $14$ | $12$ | $12$ | $12$ |
| $7$ | $26$ | $26$ | $26$ | $26$ | $24$ |
| $8$ | $52$ | $52$ | $50$ | $52$ | $50$ |
| $9$ | $104$ | $102$ | $102$ | $102$ | $102$ |
| $10$ | $208$ | $204$ | $204$ | $204$ | $204$ |

The answer is $208$; as a check, the row sums are powers of $2$.`
    },
    "p-cmimc18": {
      kind: "practice", slug: "2018-cmimc-combinatorics-7",
      hints: [String.raw`Around a ring, each bulb has a well-defined number of off bulbs ending at it. What kind of walk does the ring give?`],
      answer: "367", prompt: "Enter the number of ways.",
      solution: String.raw`__As a trace.__ Let the state of a bulb be the number of consecutive off bulbs ending at it, going around the ring ($0$ if it is on; at most $3$). From state $j$, turning the next bulb on leads to $0$ and leaving it off leads to $j+1$ if $j<3$. A valid ring (it has an on bulb, since nine bulbs cannot all be off) gives a closed walk of $9$ arrows, and each closed walk gives a valid ring, so the count is $\operatorname{tr}T^9$ ({{ref:thm-matrix}}). Its diagonal entries are $208,100,44,15$, and the trace is $367$.

__By hand: cut the ring.__ Let $s$ be the total number of off bulbs at the two ends of the row $1,\dots,9$, at most $3$ since they are consecutive around the ring ({{ref:fig:bulbs}}); for each $s$ there are $s+1$ ways to split them between the ends. The middle part, of length $9-s$, starts and ends with an on bulb and has no four consecutive offs, so it is an on bulb, a string of length $7-s$ with no four consecutive offs, and an on bulb. Such strings of length $k$ number $1,2,4,8,15,29,56,108$ for $k=0,\dots,7$ (each is the sum of the four before). So the count is $108+2\cdot56+3\cdot29+4\cdot15=367$.

{{fig:bulbs}}`
    },
    "r-pumac09": {
      kind: "practice", slug: "2009-pumac-division-a-combinatorics-3",
      answer: "72", prompt: "Enter the number of strings.",
      solution: String.raw`The state is (last digit, parity of the number of ones). A $1$ may follow anything and flips the parity; a $0$ may follow only a $1$. From the length-$1$ strings $1$ (odd) and $0$ (even), the table at length $10$ gives $44$ strings ending in $1$ with an even number of ones and $28$ ending in $0$ with an even number of ones, so $72$ in all. (Directly: with $k$ zeros, no two adjacent, the $10-k$ ones leave $11-k$ gaps, and $k$ must make $10-k$ even: $\binom{11}0+\binom92+\binom74+\binom56=1+36+35+0=72$.)`
    },
    "r-pumac18": {
      kind: "practice", slug: "2018-pumac-division-a-combinatorics-1",
      answer: "2800", prompt: "Enter the number of colorings.",
      solution: String.raw`The colors merge by symmetry, and the state is whether the last two dots have the same color ($S$) or not ($D$; this includes the first dot). A new dot of the same color is allowed only from $D$ and gives $S$; a new dot of one of the $4$ other colors gives $D$ from either state. So $S'=D$ and $D'=4(S+D)$, from $(S,D)=(0,5)$. Then $(5,20)$, $(20,100)$, $(100,480)$, $(480,\ 2{,}320)$, and the answer is $480+2{,}320=2{,}800$.`
    },
    "r-chmmc18": {
      kind: "practice", slug: "2018-chmmc-individual-9",
      answer: "252", prompt: "Enter the number of times.",
      solution: String.raw`Read the long string from left to right, keeping $E_j$, the number of ways to choose digits so far that read the first $j$ letters of $01101$ ($E_0=1$). When the next digit equals letter $j$ of the pattern, every partial choice of length $j-1$ can be extended by it, so $E_j$ grows by $E_{j-1}$ (update $j$ from the top down, so a digit is used at most once). After all $16$ digits, $(E_0,\dots,E_5)=(1,8,36,84,126,252)$, so the answer is $252$. This counter is a state with multiplicities: it counts the ways, not just whether the pattern has appeared.`
    },
    "r-pair": {
      kind: "practice",
      problem: String.raw`How many strings of $10$ binary digits have no isolated $1$ (every $1$ is next to another $1$)?`,
      answer: "200", prompt: "Enter the number of strings.",
      solution: String.raw`The state is how the string ends: in $0$ or nothing ($z$), in a run of exactly one $1$ ($u$, not yet allowed to stop), or in a run of at least two $1$'s ($w$). A $0$ may follow $z$ or $w$, a $1$ may follow anything:
$$z'=z+w,\qquad u'=z,\qquad w'=u+w,$$
and the accepting states are $z$ and $w$. From $(1,0,0)$ for the empty string the accepted totals for lengths $1$ to $10$ are $1,2,4,7,12,21,37,65,114,200$; at length $10$, $(z,u,w)=(114,65,86)$. The answer is $114+86=200$.`
    },
    "r-grid": {
      kind: "practice",
      problem: String.raw`How many paths from $(0,0)$ to $(5,5)$ with unit steps $R$ and $U$ never take three steps in the same direction in a row?`,
      answer: "84", prompt: "Enter the number of paths.",
      solution: String.raw`Count by runs, as in {{ref:c-three}}. The $R$ steps form runs of length $1$ or $2$ adding to $5$: with $3$ runs ($2+2+1$ in $3$ orders), $4$ runs ($2+1+1+1$ in $4$ orders) or $5$ runs ($1$ way). The same holds for $U$. Runs alternate, so the run numbers $r,u$ differ by at most $1$, and equal numbers allow either letter first. Equal: $2(3\cdot3+4\cdot4+1\cdot1)=52$. Differing by $1$: $(3,4),(4,3),(4,5),(5,4)$ give $12+12+4+4=32$. Total $84$. (The state table with (point, last step, run length) gives the same.)`
    },
    "r-ternary": {
      kind: "practice",
      problem: String.raw`How many strings of $6$ digits from $\{0,1,2\}$ contain no $00$ and have digit sum divisible by $3$?`,
      answer: "150", prompt: "Enter the number of strings.",
      solution: String.raw`The state is (whether the last digit is $0$, digit sum modulo $3$): six states. A $0$ may not follow a $0$; otherwise any digit may follow, adding itself to the sum. The table, from the strings of length $1$, reaches at length $6$ the counts $110,109,109$ for strings ending in a nonzero digit with sums $\equiv0,1,2$, and $40,40,40$ for strings ending in $0$. The answer is $110+40=150$.`
    },
    "r-amc15": {
      kind: "practice", slug: "2015-amc-10a-22",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`A pattern of standing people with no two neighbors standing is a closed walk of $8$ arrows in the graph with states "seated" and "standing" and arrows seated$\to$seated, seated$\to$standing, standing$\to$seated. Its transfer matrix is $T=\begin{pmatrix}1&1\\1&0\end{pmatrix}$, and by {{ref:thm-matrix}} the count is $\operatorname{tr}T^8$. The traces satisfy $L_n=L_{n-1}+L_{n-2}$ (as every entry of $T^n$ does, since $T^2=T+I$), with $L_1=1$, $L_2=3$: $1,3,4,7,11,18,29,47$. So $47$ of the $2^8=256$ outcomes work, and the probability is $\dfrac{47}{256}$, choice (A).`
    },
    "r-hmmt17": {
      kind: "practice", slug: "2017-hmmt-november-theme-6",
      answer: "28812", prompt: "Enter the number of sequences.",
      solution: String.raw`Build the DNA one pair of bases at a time; the state is the last pair $(x,y)$, with $x\neq y$ ($12$ states). Call $H,M$ partners and $N,T$ partners. A new pair $(x',y')$ needs $x'\neq y'$, $x'$ not the partner of $x$ and $y'$ not the partner of $y$. By symmetry the states merge into $P$ (the two bases are partners, $4$ states) and $Q$ (not partners, $8$ states). Checking the choices: from a $P$ state there are $3$ arrows into $P$ and $4$ into $Q$; from a $Q$ state, $2$ into $P$ and $5$ into $Q$. So $p'=3p+2q$, $q'=4p+5q$, from $(p,q)=(4,8)$: $(28,56)$, $(196,392)$, $(1372,2744)$, $(9604,19208)$. The answer is $9604+19208=28812$.`
    },
    "r-amc23": {
      kind: "practice", slug: "2023-amc-10b-21",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The state is which bins hold an odd number of balls; by symmetry, only the number $j$ of such bins matters. Each ball changes one bin's parity: from $j$ it goes to $j-1$ with probability $j/3$ and to $j+1$ with probability $(3-j)/3$. After an odd number of balls $j$ is $1$ or $3$. Two balls take $1$ to $3$ with probability $\tfrac23\cdot\tfrac13=\tfrac29$ and $3$ to $3$ with probability $1\cdot\tfrac13=\tfrac13$. So if $p$ is the probability of $j=3$, two more balls give $p'=\tfrac29(1-p)+\tfrac13p=\tfrac29+\tfrac19p$. Then $p'-\tfrac14=\tfrac19\bigl(p-\tfrac14\bigr)$: starting from $p=0$ after one ball, after $2023$ balls $p=\tfrac14-\tfrac14\cdot9^{-1011}$, which is closest to $\tfrac14$, choice (E).`
    },
    "r-aime14": {
      kind: "practice", slug: "2014-aime-ii-9",
      answer: "581", prompt: "Enter the integer answer.",
      solution: String.raw`Count the complement: subsets with no three adjacent chosen chairs. Cut the ring between chairs $10$ and $1$ ({{ref:fig:chairs10}}), as in {{ref:p-cmimc18}}. Such a subset has an unchosen chair; let $s\le2$ be the number of chosen chairs at the two ends of the row $1,\dots,10$, split between the ends in $s+1$ ways. The middle part is an unchosen chair, a string of length $8-s$ with no three consecutive chosen, and an unchosen chair. Those strings of length $k$ number $1,2,4,7,13,24,44,81,149$ for $k=0,\dots,8$ (each is the sum of the three before). So the complement has $149+2\cdot81+3\cdot44=443$ subsets (the trace of $T^{10}$ for the three run-length states, $274+125+44$), and the answer is $1{,}024-443=581$.

{{fig:chairs10}}`
    },
    "r-elim": {
      kind: "practice", proof: true,
      problem: String.raw`Let $t_n$ be the number of strings of $n$ letters $H$ and $T$ that avoid $HTH$. Prove that $t_n=2t_{n-1}-t_{n-2}+t_{n-3}$ for $n\ge4$, by eliminating states from the graph of {{ref:ex-hth}}.`,
      solution: String.raw`With $a_n,b_n,c_n$ the counts in $\varnothing,H,HT$, the arrows give $a_n=a_{n-1}+c_{n-1}$, $b_n=a_{n-1}+b_{n-1}$, $c_n=b_{n-1}$ for $n\ge1$, with $(a_0,b_0,c_0)=(1,0,0)$. From the second, $a_{n-1}=b_n-b_{n-1}$. Substituting this and $c_{n-1}=b_{n-2}$ into the first (for $n\ge2$) and rearranging,
$$\begin{aligned}b_{n+1}-b_n&=b_n-b_{n-1}+b_{n-2},\\ b_{n+1}&=2b_n-b_{n-1}+b_{n-2}.\end{aligned}$$
So $b$ satisfies the recurrence from index $3$ on. Then $c_n=b_{n-1}$ satisfies it from index $4$ on, and so does $a_n=b_{n+1}-b_n$, as a difference of two sequences that satisfy it. Adding, $t_n=a_n+b_n+c_n$ satisfies $t_n=2t_{n-1}-t_{n-2}+t_{n-3}$ for $n\ge4$. (Check: $t_4=2\cdot7-4+2=12$.) $\square$`
    },
    "r-ht": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that the number of strings of $n\ge1$ letters $H$ and $T$ that avoid $HTT$ is $F_{n+3}-1$, where $F_1=F_2=1$ and $F_{k}=F_{k-1}+F_{k-2}$, and that the same number of strings avoid $HHT$.`,
      solution: String.raw`__Avoiding $HTT$.__ From the state graph in {{ref:ex-bmt13}}, $a_n=1$ for all $n$, $b_n=1+b_{n-1}+c_{n-1}$ and $c_n=b_{n-1}$, with $b_0=c_0=0$. So $b_n=1+b_{n-1}+b_{n-2}$ for $n\ge2$, that is, $b_n+1=(b_{n-1}+1)+(b_{n-2}+1)$. Since $b_0+1=1=F_2$ and $b_1+1=2=F_3$, induction gives $b_n+1=F_{n+2}$. The number of strings is
$$\begin{aligned}a_n+b_n+c_n&=1+(F_{n+2}-1)+(F_{n+1}-1)\\&=F_{n+3}-1.\end{aligned}$$

__Avoiding $HHT$.__ Reverse a string and swap $H$ with $T$. This is a bijection from strings of length $n$ to themselves, and it turns an occurrence of $HTT$ into an occurrence of $HHT$ (reversing gives $TTH$, swapping gives $HHT$) and back. So it maps the strings avoiding $HTT$ onto the strings avoiding $HHT$, and the two counts are equal. $\square$`
    },
    "ch-hmmt15": {
      kind: "practice", slug: "2015-hmmt-february-combinatorics-6",
      hints: [String.raw`The condition compares $f(y)$ with $f(y+2)$. Which residues modulo $22$ does it ever link?`],
      answer: "39601", prompt: "Enter the number of functions.",
      solution: String.raw`__Split the problem.__ A function with period $22$ is a coloring of the residues $0,1,\dots,21$, and the condition compares $y$ with $y+2$. So the even residues $0,2,\dots,20$ form a ring of $11$ (each joined to the next by $+2$, and $20$ to $0$), the odd residues form another, and the rule is "no two adjacent greens" on each ring separately.

__One ring.__ No two adjacent greens on a ring of $n$ is a closed walk of $n$ arrows in the two-state graph of {{ref:r-amc15}}, so the count is $\operatorname{tr}T^n=L_n$ with $L_1=1$, $L_2=3$, $L_n=L_{n-1}+L_{n-2}$: $1,3,4,7,11,18,29,47,76,123,199$. A ring of $11$ has $199$ colorings.

The answer is $199^2=39{,}601$.`
    },
    "ch-aime25": {
      kind: "practice", slug: "2025-aime-ii-10",
      hints: [String.raw`What does the condition say about runs of chosen chairs?`],
      answer: "907", prompt: "Enter the remainder.",
      solution: String.raw`__The condition.__ No person sits next to two others exactly when no three consecutive chairs are chosen. So $N$ counts $8$-element subsets of $16$ chairs in a row with no three consecutive chairs.

__States with a counter.__ The state (length of the final run of chosen chairs: $0$, $1$ or $2$; number chosen so far) works, but the runs give a shorter count. The chosen chairs form blocks of $1$ or $2$, separated by the $8$ unchosen chairs, at most one block in each of the $9$ gaps. With $j$ blocks of size $2$ there are $8-j$ blocks, arranged in $\binom{8-j}{j}$ orders of sizes, placed into $\binom9{8-j}$ sets of gaps:
$$\begin{aligned}N&=\sum_{j=0}^{4}\binom{8-j}{j}\binom9{8-j}\\&=9+7\cdot36+15\cdot84+10\cdot126+1\cdot126\\&=2907.\end{aligned}$$

The remainder is $907$.`
    },
    "ch-aime02": {
      kind: "practice", slug: "2002-aime-ii-12",
      hints: [String.raw`After $n$ shots, how many makes does the condition allow?`],
      answer: "660", prompt: "Enter the integer answer.",
      solution: String.raw`__Count the sequences.__ Each sequence of $10$ shots with $4$ makes has probability $0.4^4\,0.6^6$, so we need the number of make/miss sequences with $4$ makes in $10$ shots and at most $0.4n$ makes after each $n\le9$. The state is the number of makes; the region allows $0$ makes for $n\le2$, at most $1$ for $n\le4$, at most $2$ for $n\le7$ and at most $3$ for $n\le9$. Counting sequences by the number $m$ of makes:

| shots | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| $m=0$ | $1$ | $1$ | $1$ | $1$ | $1$ | $1$ | $1$ | $1$ | $1$ | |
| $m=1$ | | | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | |
| $m=2$ | | | | | $2$ | $5$ | $9$ | $14$ | $20$ | |
| $m=3$ | | | | | | | | $9$ | $23$ | |
| $m=4$ | | | | | | | | | | $23$ |

__The answer.__ The probability is $23\cdot\bigl(\tfrac25\bigr)^4\bigl(\tfrac35\bigr)^6=\dfrac{2^4\,3^6\cdot23}{5^{10}}$, so the primes are $2,3,23,5$ and the exponents $4,6,10$, and $(2+3+23+5)(4+6+10)=33\cdot20=660$. The boundary here is a staircase, not a straight line through the origin, which is why the table is easier than any reflection.`
    },
    "ch-smt11": {
      kind: "practice", slug: "2011-smt-advanced-10",
      hints: [String.raw`What can the bricks of one $2\times2$ slice leave sticking into the next slice, and which of those patterns behave alike?`],
      answer: "23409", prompt: "Enter the number of ways.",
      solution: String.raw`__Profiles.__ Fill the box one $1\times2\times2$ slice at a time. The profile is the set of cells of the next slice already covered by bricks sticking out. In a slice, the cells not yet covered are either covered by bricks lying in the slice or by bricks sticking into the next slice, and the bricks lying in the slice must tile what is left.

From the empty profile: all four cells stick out (profile full, $1$ way); two adjacent cells stick out and the other two are covered by one brick in the slice ($4$ ways, one for each adjacent pair); or nothing sticks out and the slice is tiled by two bricks ($2$ ways). Two diagonal cells cannot stick out, since the other two could not be covered. From a full profile the slice is already covered: the next profile is empty. From a profile of two adjacent cells, the other two cells are covered by one brick in the slice (next profile empty) or both stick out (next profile the opposite pair).

__Merge.__ Let $e$, $a$, $f$ count the empty profile, the four adjacent-pair profiles together, and the full profile. Each adjacent pair sends one arrow to empty and one into the pairs, so {{ref:thm-merge}} gives
$$e'=2e+a+f,\qquad a'=4e+a,\qquad f'=e.$$

__The table.__ After the first slice $(e,a,f)=(2,4,1)$, and the box is complete when the profile after slice $8$ is empty:

| slices | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $e$ | $2$ | $9$ | $32$ | $121$ | $450$ | $1{,}681$ | $6{,}272$ | $23{,}409$ |
| $a$ | $4$ | $12$ | $48$ | $176$ | $660$ | $2{,}460$ | $9{,}184$ | |
| $f$ | $1$ | $2$ | $9$ | $32$ | $121$ | $450$ | $1{,}681$ | |

The answer is $23{,}409$. Curiously, $9$, $121$, $1{,}681$, $23{,}409$ are the squares of $3$, $11$, $41$, $153$, the $3\times n$ domino counts of {{ref:ex-hmmt99}}; the table computes the numbers but does not explain that.`
    },
    "ch-aime18b": {
      kind: "practice", slug: "2018-aime-i-12",
      hints: [String.raw`What residues modulo $3$ do the sums of the subsets of $\{3j+1,3j+2,3j+3\}$ have?`],
      answer: "683", prompt: "Enter the integer $m$.",
      solution: String.raw`__The state__ is $s(T)$ modulo $3$; let $(x_0,x_1,x_2)$ be the counts. Decide the elements in the blocks $\{1,2,3\},\{4,5,6\},\dots,\{16,17,18\}$. The $8$ subsets of one block have sums with residues $0,1,2,0,0,1,2,0$, that is, four with residue $0$ and two each with residues $1$ and $2$, and every block gives the same residues. So one block changes the counts to
$$x_r'=4x_r+2x_{r-1}+2x_{r-2}.$$

__Two quantities.__ Starting from $(1,0,0)$ the counts at residues $1$ and $2$ stay equal, the total multiplies by $8$ per block, and the difference $d=x_0-x_1$ obeys $d'=(4x_0+2x_2+2x_1)-(4x_1+2x_0+2x_2)=2d$. After $6$ blocks the total is $8^6=2^{18}$ and $d=2^6$, so $x_0=\dfrac{2^{18}+2\cdot2^6}{3}$. The probability is
$$\frac{x_0}{2^{18}}=\frac{2^{12}+2}{3\cdot2^{12}}=\frac{2^{11}+1}{3\cdot2^{11}}=\frac{683}{2{,}048},$$
so $m=683$.`
    },
    "ch-aime18": {
      kind: "practice", slug: "2018-aime-i-14",
      hints: [String.raw`What graph do the vertices other than $E$ form, and from where can a jump into $E$ come?`],
      answer: "351", prompt: "Enter the number of sequences.",
      solution: String.raw`__The graph.__ Without $E$, the heptagon is the path $P_4,P_5,S,P_1,P_2,P_3$; number its vertices $1$ to $6$, so the frog starts at $3$, and a jump into $E$ is possible from vertex $1$ ($P_4$) and from vertex $6$ ($P_3$). A sequence of $k$ jumps ending at $E$ is a walk of $k-1$ jumps on the path from $3$ to vertex $1$ or $6$, followed by the jump into $E$ ({{ref:fig:heptagon}}).

{{fig:heptagon}}

__The table__ of walks on the path, with the number of sequences that reach $E$ at jump $k$ (the counts at $1$ and $6$ after $k-1$ jumps):

| jumps | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | reach $E$ next |
| $0$ | | | $1$ | | | | |
| $1$ | | $1$ | | $1$ | | | |
| $2$ | $1$ | | $2$ | | $1$ | | $1$ |
| $3$ | | $3$ | | $3$ | | $1$ | $1$ |
| $4$ | $3$ | | $6$ | | $4$ | | $3$ |
| $5$ | | $9$ | | $10$ | | $4$ | $4$ |
| $6$ | $9$ | | $19$ | | $14$ | | $9$ |
| $7$ | | $28$ | | $33$ | | $14$ | $14$ |
| $8$ | $28$ | | $61$ | | $47$ | | $28$ |
| $9$ | | $89$ | | $108$ | | $47$ | $47$ |
| $10$ | $89$ | | $197$ | | $155$ | | $89$ |
| $11$ | | $286$ | | $352$ | | $155$ | $155$ |

A walk at vertex $1$ or $6$ may also continue along the path, which is why those counts are not removed. The sequences of at most $12$ jumps ending at $E$ number $1+1+3+4+9+14+28+47+89+155=351$.`
    }
  },
  review: { title: "Review Problems", items: ["r-pumac09", "r-pumac18", "r-chmmc18", "r-pair", "r-grid", "r-ternary", "r-amc15", "r-hmmt17", "r-amc23", "r-aime14", "r-elim", "r-ht"] },
  challenge: { title: "Challenge Problems", items: ["ch-hmmt15", "ch-aime25", "ch-aime02", "ch-smt11", "ch-aime18b", "ch-aime18"] },
  marks: { hard: ["p-aime08", "p-cmimc18", "r-elim", "ch-aime02", "ch-aime18b"], veryHard: ["ch-smt11", "ch-aime18"] }
};
