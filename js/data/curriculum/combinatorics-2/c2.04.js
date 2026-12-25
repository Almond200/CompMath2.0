// New curriculum, Combinatorics & Probability II, Chapter C2.4: Pigeonhole, Extremal Reasoning and Constructive Proof (combinatorics-2/C2.4).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.4.md (batch plan:
// curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/c2_04.py; the figures by figures/c2_04.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.4"] = {
  title: "Pigeonhole, Extremal Reasoning and Constructive Proof",
  opening: {
    body: String.raw`The first three chapters asked "how many?". This one asks "must there be one?" and "what is the most possible?". Start with a question of the second kind.

{{item:open-pairs}}

The odd numbers $1,3,\dots,19$ show that ten is possible. Eleven is not, and the reason takes one line. Split $1,\dots,20$ into the ten pairs $\{1,2\},\{3,4\},\dots,\{19,20\}$. Eleven chosen numbers in ten pairs put two numbers in the same pair, and those two are consecutive.

The answer has two halves, and both are needed. The ten odd numbers are a __construction__: they show that ten can be reached. The pairs give a __bound__: they show that eleven cannot. Neither half alone answers the question. The bound came from the simplest existence argument there is: more objects than boxes force two objects into one box.

Section C2.4.1 makes that argument precise and shows how to design the boxes. Section C2.4.2 (optional) applies it to sums of consecutive terms. Section C2.4.3 looks at a largest or smallest object and asks what it must satisfy. Section C2.4.4 finds quantities that a process cannot change, or can only decrease. Section C2.4.5 builds the configurations that show a bound is sharp. Section C2.4.6 puts bound and construction together to find the largest sets with a given restriction. Section C2.4.7 turns to games and asks which player can force a win.

### What you need

- Statements, implications, counterexamples and contrapositives (C1.10).
- Remainders and congruences modulo $m$, floors and ceilings, divisibility (N1.1, N1.6, N1.7).
- Sets, subsets and mappings (A2.1); organized casework (C2.1).`
  },
  sections: {
    "C2.4.1": {
      body: String.raw`Put $N$ objects into $k$ boxes. If $N>k$, some box holds at least two, since $k$ boxes with at most one each hold at most $k$ objects. The same count gives a sharper statement. Write $\lceil x\rceil$ for the least integer that is at least $x$.

:::theorem thm-php | The pigeonhole principle | the pigeonhole principle
If $N$ objects are placed in $k$ boxes, some box contains at least $\left\lceil\frac Nk\right\rceil$ objects.
:::

__Proof.__ Suppose every box contains at most $\lceil N/k\rceil-1$ objects. Since $\lceil N/k\rceil-1<\frac Nk$, the $k$ boxes together contain fewer than $k\cdot\frac Nk=N$ objects, a contradiction. $\square$

The proof is about averages: the $k$ box counts add up to $N$, so they cannot all be below their average $N/k$. The same argument applies to any real numbers.

:::corollary cor-avg | Averaging | the averaging principle
If $k$ real numbers have sum $T$, at least one of them is at least $\frac Tk$, and at least one is at most $\frac Tk$.
:::

{{item:c-months}}

A question that asks for the least number that __guarantees__ something has two halves, like the opening. A configuration of one fewer objects that avoids the property shows that fewer will not do. The pigeonhole principle shows that the number is enough.

{{item:ex-ahsme76}}

### Designing the boxes

Few problems name their boxes. The work is to choose them so that two objects in one box give what is wanted. Three kinds recur. Boxes can be __remainders__: two integers with the same remainder modulo $m$ differ by a multiple of $m$. They can be __intervals__: two numbers in a short interval are close. They can be __regions__: two points in a small region are near each other.

{{item:ex-amc06}}

{{item:ex-sumdiff}}

{{item:ex-ahsme61}}

{{fig:square5}}

In every one of these Examples, the boxes came from the conclusion. "Difference divisible by $5$" suggested residues modulo $5$. "Sum or difference divisible by $10$" suggested residues that are equal or opposite. "Within distance $a$" suggested regions of diameter $a$.

### Practice

{{item:p-smt19}}

{{item:p-ahsme94}}

{{item:p-umd23}}

{{item:p-2026}}

{{item:p-lehigh02}}`
    },
    "C2.4.2": {
      body: String.raw`A sum of consecutive terms $a_{i+1}+a_{i+2}+\dots+a_j$ is the difference of two __partial sums__. With $S_0=0$ and $S_j=a_1+a_2+\dots+a_j$,
$$a_{i+1}+\dots+a_j=S_j-S_i\qquad(0\le i<j\le n).$$
So a block of consecutive terms with sum divisible by $m$ is the same thing as two partial sums with the same remainder modulo $m$.

{{item:c-block}}

The three partial sums with remainder $3$ give three blocks, one for each pair of them. With $n$ terms there are $n+1$ partial sums $S_0,\dots,S_n$ but only $n$ remainders modulo $n$, so two of them must agree.

:::theorem thm-block | A block with sum divisible by n | ; zero-sum block
Any $n$ integers $a_1,\dots,a_n$, in a row, contain a block of one or more consecutive terms whose sum is divisible by $n$.
:::

__Proof.__ The $n+1$ partial sums $S_0,S_1,\dots,S_n$ fall into the $n$ residue classes modulo $n$, so by {{ref:thm-php}} two of them, $S_i$ and $S_j$ with $i<j$, have the same remainder. Then $S_j-S_i=a_{i+1}+\dots+a_j$ is divisible by $n$, and the block is not empty because $i<j$. $\square$

{{item:c-residue}}

The theorem is sharp. The $n-1$ terms $1,1,\dots,1$ have block sums $1,2,\dots,n-1$, none divisible by $n$. In particular, any $n$ integers have a nonempty __subset__ whose sum is divisible by $n$, and $n$ cannot be lowered.

### A shifted copy

The partial sums of positive terms increase. If a target number is needed exactly, not up to a multiple, place the partial sums and the same sums shifted by the target in one range of integers, and count.

{{item:ex-chess}}

### Zero sums of a fixed size

Asking for a fixed number of terms with sum divisible by $m$, in any order, is a different problem. The smallest case already needs an argument by cases on the residues.

{{item:ex-egz}}

### Practice

{{item:p-seven}}

{{item:pp-study}}

{{item:pp-alt}}`
    },
    "C2.4.3": {
      body: String.raw`Another way to prove that something exists is to pick an object that is largest, smallest or closest of its kind, and show that it has the property. Such a choice must be possible.

:::theorem thm-ext | Extreme elements exist | the extremal principle
A finite nonempty set of real numbers has a largest and a smallest element. A nonempty set of positive integers has a smallest element.
:::

__Proof.__ For a finite set, compare the elements one at a time, keeping the larger: after the last comparison the one kept is at least every element. The smallest is found the same way. For a nonempty set $A$ of positive integers, take any $a\in A$. Among $1,2,\dots,a$ there are finitely many members of $A$, at least one, and the smallest of them is the smallest element of $A$, because every other member of $A$ is larger than $a$. $\square$

{{item:c-fail}}

The extremal object usually enters a proof by contradiction. If the conclusion failed, the failure would produce an object even larger, or smaller, than the extremal one.

{{item:ex-avg}}

{{item:ex-king}}

{{item:ex-hmmt12}}

### Minimal counterexamples

If a statement about the positive integers has a counterexample, the second part of {{ref:thm-ext}} gives a smallest one. A proof can study that smallest counterexample and use the truth of the statement for every smaller number. This is induction run backwards: showing that no smallest counterexample exists proves the statement for all $n$.

### Extremal labels

An extremal quantity can also be computed for every object, as a label. Then the pigeonhole principle compares the labels.

{{item:ex-es}}

### Practice

{{item:p-hmmt03}}

{{item:p-es}}

{{item:p-umd15}}`
    },
    "C2.4.4": {
      body: String.raw`Many problems describe a process: numbers on a board are replaced, tokens are exchanged, a piece moves. They ask which positions can be reached, or whether the process must stop. Experiment with one.

{{item:c-mono}}

Every final number was $46$, whatever was chosen. Each move takes away two numbers and adds one, so the count of numbers drops by $1$. The sum drops by $1$ as well: $a+b$ is replaced by $a+b-1$. So the sum minus the count never changes. At the start it is $55-10=45$. At the end one number $x$ remains, and $x-1=45$.

:::definition def-inv | Invariant and monovariant | ; invariant; monovariant
An __invariant__ of a process is a quantity that no move changes. A __monovariant__ is a quantity that every move changes in the same direction, for example one that every move decreases.
:::

An invariant proves impossibility. A position whose value differs from the starting value cannot be reached. It never proves possibility: a position with the right value may still be out of reach, and that needs a construction. A monovariant proves that a process stops.

:::theorem thm-mono | A decreasing integer quantity | ; monovariant termination
If every move of a process decreases a quantity that is always a nonnegative integer, the process stops after at most as many moves as the quantity's starting value.
:::

__Proof.__ Each move lowers the quantity by at least $1$, and it can never go below $0$. After $m$ moves it is at most its starting value minus $m$, so $m$ is at most the starting value. $\square$

### Colorings

Coloring a board is a way of finding an invariant. Each piece covers squares of known colors, so the color counts of the region it tiles are fixed.

{{item:c-board}}

{{fig:board}}

The count fails for the board in {{ref:fig:board}}. Every domino covers one square of each color, so $31$ dominoes cover $31$ of each, but the board has $30$ and $32$. Removing two squares of __different__ colors passes the color test. It turns out such a board can always be tiled, but that needs a construction, not the invariant.

{{item:ex-swaps}}

{{item:ex-boris}}

### A quantity that only decreases

{{item:ex-parl}}

### Practice

{{item:p-frog}}

{{item:p-jerry}}

{{item:p-duke15}}

{{item:p-urn}}`
    },
    "C2.4.5": {
      body: String.raw`An existence proof can say that something is there without showing it. A __construction__ shows it. Contest problems ask for both in one question: "what is the least number of kings that guard a board?" asks for a construction with that many, and a proof that fewer always fail. Try one.

{{item:c-kings}}

{{fig:kings}}

The ringed squares do the proving. A king guards its own square and the eight around it, a $3\times3$ block, and no $3\times3$ block contains two of the rings. So each ring needs a king of its own. The outlined blocks do the constructing. The same pairing of a bound with a construction runs through this section. The bound often comes from a count of what one piece can achieve. The construction often comes from making every piece achieve exactly that much.

{{item:ex-chairs}}

{{item:ex-balance}}

{{item:ex-teams}}

### When the counting bound is not sharp

The count gave $3$ games for the six players, and $3$ games turned out to be impossible. A counting bound is only a bound. When no construction reaches it, the true answer needs a second argument for the impossibility. Here the second argument looked closer at the first game: it counted the $9$ pairs split by that game and what one later game can cover.

### Practice

{{item:p-hmmt23}}

{{item:p-amc23}}

{{item:p-amc8}}

{{item:p-duke17}}`
    },
    "C2.4.6": {
      body: String.raw`The opening's question was the simplest of a family: what is the largest subset of $\{1,\dots,n\}$ with no two members related in a given way? The answer has two halves, as before. The bound partitions $\{1,\dots,n\}$ into groups, each of which can hold only a limited number of chosen members. The construction picks that many from every group at once.

{{item:c-pair}}

### Pairs that cannot both be chosen

When the restriction says that certain pairs cannot both be chosen, and the forbidden pairs do not overlap, each pair is a box holding at most one chosen number.

{{item:ex-amc05}}

{{item:ex-amc12}}

### Chains

When the restriction is that no member divides another, or that no member is a fixed multiple of another, the groups are chains. In a chain $m,2m,4m,\dots$ every member divides every later one.

{{item:ex-amc18}}

A bound and a construction that meet are a complete answer. When they do not meet, one of them can be improved: the groups were badly chosen, or a better set exists. A bound alone is not an answer, and an example alone is not an answer either.

### Practice

{{item:pp-divide}}

{{item:p-amc22}}

{{item:p-amc25}}

{{item:p-ahsme92}}

{{item:p-ahsme90}}`
    },
    "C2.4.7": {
      body: String.raw`Two players remove toothpicks from a pile, and each turn removes $1$, $3$ or $4$ of them. Whoever takes the last one wins. If the moves were $1$, $2$, $3$ and $4$, you would leave a multiple of $5$ every time and answer $x$ with $5-x$ (Section C1.10.5). Here $1$ is answered by $4$, but what do you answer to $3$? You are not allowed to take $2$. No fixed sum of a move and its answer works, so the losing pile sizes have to be found some other way.

Work upward from the empty pile. With $0$ toothpicks the player to move has already lost. From $1$ you can take the last one. From $2$ you can only leave $1$, which hands the win to your opponent. So $0$ and $2$ are losing sizes and $1$ is a winning one.

{{item:c-next}}

:::theorem thm-mark | Marking positions | winning and losing positions; backward analysis of a game
Take a two-player game without chance or hidden information, in which no play can go on forever and a player who cannot move loses. Mark positions from the end of the game backward.

- A position is __losing__ if every move from it leads to a winning position. A position without a move is losing.
- A position is __winning__ if at least one move from it leads to a losing position.

Then the player to move can force a win from every winning position, and the other player can force a win from every losing one.
:::

__Proof.__ From a winning position, move to a losing one. If the opponent has no move there, you have won. Otherwise every move of the opponent leads to a winning position, and you are to move again. Repeat this. The game has to end, and it never ends on your turn, because you always have a move. So you win. From a losing position the first move, if there is one, gives the opponent a winning position, and the opponent wins in the same way. $\square$

The two conditions are not symmetric, and most mistakes come from that. One good move makes a position winning. For a losing position you must check __every__ move.

### Finding a pattern, and proving it

Marking $2024$ positions by hand is not a plan. But the marks in {{ref:fig:marks}} seem to repeat, and in a removal game with finitely many moves they always do.

{{fig:marks}}

:::theorem thm-repeat | The marks repeat | periodicity of a removal game
Let the allowed moves of a removal game be a finite set of numbers with largest element $m$. If the marks of $m$ consecutive pile sizes agree with the marks of the $m$ sizes that come $p$ later, then from there on all marks repeat with period $p$. Such an agreement always occurs.
:::

__Proof.__ The mark of $n$ depends only on the marks of $n-1,n-2,\dots,n-m$. Two equal blocks of $m$ marks are therefore followed by equal marks. Shift both blocks by one and repeat the argument. Finally, there are at most $2^m$ different blocks of $m$ marks, so by the pigeonhole principle two of the blocks that start at $0,1,\dots,2^m$ are equal. $\square$

{{item:ex-cayley}}

{{item:ex-24i3}}

### The turn belongs to the position

If the players have different moves, a pile size alone is not a position. You also have to say whose turn it is.

{{item:ex-13b}}

### A strategy nobody has seen

Marking finds the strategy. Occasionally you can prove that a winning strategy exists without finding it. By {{ref:thm-mark}} one of the two players can force a win. So it is enough to show that the second player cannot be the one.

{{item:ex-chomp}}

This is called __strategy stealing__. It works only if the extra move can never hurt the first player. In a removal game it usually can, and the argument says nothing there.

{{item:c-steal}}

### Practice

{{item:w-23}}

{{item:w-18c}}

{{item:w-14h}}

{{item:w-25p}}

{{item:w-26u}}

{{item:w-21b}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- The pigeonhole principle: $N$ objects in $k$ boxes put at least $\lceil N/k\rceil$ in some box, and numbers with sum $T$ include one at least $T/k$. The boxes are designed from the conclusion: remainders, equal or opposite remainders, intervals, regions.
- Partial sums turn blocks of consecutive terms into differences. Any $n$ integers have a block with sum divisible by $n$, and the bound $n$ is sharp. A shifted copy of the partial sums finds a block with an exact sum.
- A finite set has extreme elements, and a set of positive integers has a least one. A largest, smallest or closest object, or a smallest counterexample, often carries the proof. Extremal labels, compared by pigeonhole, give the Erdős–Szekeres theorem.
- An invariant proves that a position cannot be reached. A decreasing nonnegative integer proves that a process stops. Colorings supply invariants for boards.
- "The least number that guarantees" and "the most possible" each need a bound and a construction that meet.
- A position of a game is losing if every move leads to a winning one, and winning if some move leads to a losing one ({{ref:thm-mark}}). In a removal game with finitely many moves the marks repeat ({{ref:thm-repeat}}).

### Signals to look for

- "Must", "guarantee", "at least one", "there always exist": pigeonhole, with boxes read off from the conclusion.
- "The least number to be sure": find the largest configuration that fails, then add one.
- A sum of consecutive terms, or a total over days: partial sums, and two with the same remainder or a fixed difference.
- "Show there is one with ..." for a finite collection: take the largest or smallest and argue by contradiction.
- A process with moves: look for what does not change (parity, a sum, a color count, a residue). If the question is whether it stops, look for what always decreases.
- "Who can force a win?": mark small positions from the end, guess the pattern, and check both conditions for it. Look for pairs or a symmetry that let you answer every move.
- "Largest subset with no two ...": partition into pairs or chains, bound each part, then choose from every part at once.

### Where this goes next

How many squares can you mark in a row of $n$ squares if neighbors cannot both be marked? Pairing consecutive squares gives an upper bound of $\lceil n/2\rceil$, attained by marking alternate squares. Now ask how many legal markings there are, including the empty one. The last square is either blank, leaving $n-1$ free squares, or marked, forcing its neighbor blank and leaving $n-2$. If $a_n$ counts the markings, then $a_n=a_{n-1}+a_{n-2}$ for $n\ge2$, with $a_0=1$ and $a_1=2$. This split by the last choice is a method you will use in Chapter C2.5.

Chapter C2.5 builds objects step by step and counts them with recurrences, and Chapter C2.6 makes the step-by-step method general. Graph language, used informally here for tournaments and enemies, is developed in Chapter C2.11. Chapter C2.12 returns to pigeonhole, invariants and extremal arguments in mixed problems without labels, and Volume III extends them to edge colorings that force a one-color triangle (C3.8.4) and to threshold invariants (C3.8.5). Games in which each side tries to make a payoff as large or as small as possible come back in Section C3.10.5.

### Reference cards

- [[pigeonhole]] More objects than boxes forces two in one box.
- [[extremal-principle]] Looking at the largest or smallest object, or a minimal counterexample.
- [[invariants-coloring]] A quantity that no move changes.
- [[monovariant]] A quantity that every move changes in one direction.
- [[coloring-arguments]] A coloring that shows a covering or a tour is impossible.
- [[bound-and-construct]] Proving a bound and then meeting it with a construction.
- [[backward-induction]] Marking the positions of a game from the end.
- [[pairing-to-bound]] Pairing elements so that a set can hold at most one from each pair.`
  },
  items: {
    "c-next": {
      kind: "checkpoint",
      q: String.raw`Continue with the moves $1$, $3$ and $4$. The losing sizes begin $0,2$. What is the next one?`,
      answer: "7",
      solution: String.raw`From $3$ and $4$ you take everything. From $5$ you take $3$ and leave $2$, and from $6$ you take $4$ and leave $2$. From $7$ you can leave $6$, $4$ or $3$, and all three are winning for your opponent. So $7$ is the next losing size.`
    },
    "ex-cayley": {
      kind: "example", slug: "2006-cayley-contest-24",
      title: "When have you seen enough?",
      solution: String.raw`This is the game of the opening. Brenda goes second, so she wins from the losing sizes. Continue the marks in {{ref:fig:marks}}: from $8$, take $1$. From $9$ you can leave $8$, $6$ or $5$, all winning, so $9$ is losing.

The largest move is $4$, so compare blocks of four marks. The sizes $0,1,2,3$ are losing, winning, losing, winning, and so are $7,8,9,10$, since from $10$ you take $1$ or $3$. By {{ref:thm-repeat}} the marks repeat with period $7$. The losing sizes are exactly those with remainder $0$ or $2$ on division by $7$.

The choices $31,32,33,34,35$ have remainders $3,4,5,6,0$. Brenda wins with $n=35$, choice (E).

Without the theorem, or a direct check of the remainders, the pattern would only be a guess.`
    },
    "ex-24i3": {
      kind: "example", slug: "2024-aime-i-3",
      title: "Prove the pattern directly",
      solution: String.raw`__Find the pattern.__ With the moves $1$ and $4$ the losing sizes begin $0,2,5,7,10,12$. Guess: $n$ is losing exactly when it leaves remainder $0$ or $2$ on division by $5$.

__Prove it.__ Removing $4$ changes the remainder in the same way as adding $1$. So every move changes the remainder by $+1$ or $-1$.

- From remainder $0$ you reach only $4$ and $1$, and from remainder $2$ only $1$ and $3$. No move goes from a losing size to a losing one.
- From remainder $1$ or $3$ take one token to reach $0$ or $2$. From remainder $4$ take four tokens to reach $0$. So every winning size has a move to a losing one.

These are the two conditions of {{ref:thm-mark}}.

__Count.__ Bob wins from the losing sizes. From $1$ to $2024$ there are $404$ multiples of $5$ and $405$ numbers $2,7,\dots,2022$. The answer is $404+405=809$.`
    },
    "ex-13b": {
      kind: "example", slug: "2013-amc-12b-18",
      title: "Different moves for the two players",
      solution: String.raw`Barbara removes $2$ or $4$, Jenna $1$ or $3$. A move and its answer can always add up to $5$: against $2$ and $4$ Jenna plays $3$ and $1$, against $1$ and $3$ Barbara plays $4$ and $2$. So with a multiple of $5$ on the table, __whoever has to move loses__.

__$2014$ coins, Barbara first.__ She removes $4$ and leaves $2010$, a multiple of $5$. She wins.

__$2013$ coins, Jenna first.__ She removes $3$ and leaves $2010$. She wins.

__The other two cases.__ We claim that Jenna wins with $5k+3$ coins when Barbara moves, and with $5k+4$ coins when Jenna moves. For $k=0$: from $3$ coins Barbara must leave $1$, and Jenna takes it. From $4$ coins Jenna takes $1$ and leaves $3$, the case just done. For $k\ge1$, take $5k+3$ first. Barbara leaves $5k+1$, and Jenna removes $1$ and leaves a multiple of $5$. Or Barbara leaves $5k-1=5(k-1)+4$, and Jenna wins by the claim for $k-1$. From $5k+4$ Jenna removes $1$ and leaves $5k+3$.

So Jenna wins with $2013$ coins whoever begins, and with $2014$ coins the player who goes first wins. This is choice (B).`
    },
    "ex-chomp": {
      kind: "example",
      title: "Eating a chocolate bar",
      problem: String.raw`A rectangular chocolate bar has at least two squares. Two players take turns. In each turn a player chooses a remaining square and eats it together with all remaining squares that are above it or to the right of it, or both. The square in the lower left corner is poisoned, and whoever eats it loses. Prove that the first player can force a win.`,
      solution: String.raw`The game ends, because each turn eats at least one square, and exactly one player eats the poisoned square ({{ref:fig:ex-chomp}}). So one of the two players can force a win. Suppose it is the second.

Let the first player begin by eating only the square in the upper right corner. By the assumption the second player has a winning answer. Say it is to choose the square $S$. This eats everything above and to the right of $S$, and the upper right corner belongs to that part.

But then the first player could have chosen $S$ at the very beginning. The corner would have been eaten along with the rest, and exactly the same position would remain, now with the second player to move. Since that position wins for the player who leaves it, the first player wins. This contradicts the assumption. So the first player can force a win. $\square$

The proof does not name the winning first move. For large rectangles no general rule for it is known.

{{fig:ex-chomp}}`
    },
    "c-steal": {
      kind: "checkpoint",
      q: String.raw`What does the proof show about the first move that eats only the upper right corner?`,
      choices: [String.raw`It is always a winning move.`, String.raw`It is always a losing move.`, String.raw`Either it wins, or some other first move does.`, String.raw`It wins if the bar is a square.`],
      answer: "C",
      solution: String.raw`If eating the corner is a winning move, the first player plays it. If it is not, the second player has a winning answer $S$, and then choosing $S$ first is a winning move. The proof covers both cases and does not decide between them. On a bar of $2\times2$ squares, for example, eating the corner wins, because the two remaining arms can be copied. On a bar of $3$ rows and $3$ columns it loses.`
    },
    "w-23": {
      kind: "practice", answer: "40", prompt: "Enter a number.",
      title: "Two or three",
      problem: String.raw`Two players take turns removing $2$ or $3$ stones from a pile of $n$ stones. A player who cannot move loses. For how many of the integers $n=1,2,\dots,100$ can the second player force a win?`,
      solution: String.raw`With $0$ or $1$ stones there is no move, so both are losing. From $2$, $3$ and $4$ you can leave $0$ or $1$. From $5$ you leave $3$ or $2$, and from $6$ you leave $4$ or $3$, so both are losing. The sizes $5,6,7$ have the same marks as $0,1,2$, since from $7$ you leave $5$. The largest move is $3$, so the marks repeat with period $5$.

The losing sizes have remainder $0$ or $1$ on division by $5$. From $1$ to $100$ there are $20$ of each kind, so the count is $40$. The size $1$ belongs to them: here a player can lose although a stone is left.`
    },
    "w-18c": {
      kind: "practice", slug: "2018-chmmc-individual-5", answer: "20", prompt: "Enter a number.",
      solution: String.raw`If $x>20$, $A$ can reduce the middle pile to $|10-30|=20$ matches. So look at the piles $10,20,30$. The pile of $10$ would have to go to $|20-30|=10$ and the pile of $20$ to $|10-30|=20$, and neither is a move. The only move reduces $30$ to $10$. From $10,20,10$ the only move reduces $20$ to $0$, and from $10,0,10$ there is no move.

So the piles $10,20,30$ allow exactly two moves, and the player to move loses. For $x=20$ that player is $A$. For every $x>20$ it is $B$, after $A$'s first move, so $A$ wins. The largest value is $20$.`
    },
    "w-14h": {
      kind: "practice", slug: "2014-hmmt-november-general-5", answer: "33", prompt: "Enter a number.",
      hints: [String.raw`Which form do all the stored values have?`],
      solution: String.raw`The stored value always has the form $2^k-1$: the moves turn it into $2^{k+1}-1$ and $2^{k+2}-1$. It starts with $k=1$. It exceeds $2^{100}$ as soon as $k\ge101$. So the players add $1$ or $2$ to $k$, and whoever reaches $101$ or more wins.

From $k=99$ and $k=100$ the player to move wins at once. From $98$ you can only reach these two, so $98$ is losing. Going back, the losing exponents are $98,95,\dots,5,2$. Mark moves from $1$ to $2$, and after each move of William he returns to the next losing exponent. These are his only winning moves.

So William moves exactly once from each of the exponents $2,5,\dots,98$. That makes $\frac{98-2}3+1=33$ moves.`
    },
    "w-25p": {
      kind: "practice", slug: "2025-pumac-division-b-combinatorics-5", answer: "12", prompt: "Enter a number.",
      hints: [String.raw`Divide squares into pairs of neighbors. Which player can always move to the partner?`],
      solution: String.raw`Color the board like a chessboard with dark corners. There are $13$ dark and $12$ light squares, and each move changes the color. The path in {{ref:fig:snake}} visits all squares, with the dark ones at the odd places $1,3,\dots,25$.

{{fig:snake}}

__The stone starts on a dark square.__ Remove this square from the path. Before it and after it there is an even number of squares, so the other $24$ squares can be paired along the path into neighbors. Whenever Alice moves to a square, Bob moves to its partner. The partner is free, because the visited squares other than the start always form complete pairs. Bob always has a move, so Alice loses.

__The stone starts on a light square.__ Remove the last square of the path, a dark corner, and pair the other $24$ squares. Alice always moves to the partner. Then she always arrives on a dark square, so Bob always arrives on a light one. He can never reach the unpaired corner. So Alice always has an answer and wins.

Alice has a winning strategy exactly for the $12$ light squares.`
    },
    "w-26u": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-23", answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The sizes $0$ and $2$ are losing. From $1$, $4$ and $5$ you leave $0$, and from $3$, $6$ and $7$ you leave $2$. From $8$ you leave $7$, $4$ or $3$, all winning, so $8$ is losing. The guess is that the losing sizes have remainder $0$ or $2$ on division by $8$.

For the proof it is enough to look at remainders. From $0$ the moves lead to $7,4,3$ and from $2$ to $1,6,5$, never to $0$ or $2$. From $1,4,5$ one can reach $0$, and from $3,6,7$ one can reach $2$. So the pattern is right.

Up to $2026=8\cdot253+2$ there are $253$ positive multiples of $8$ and $254$ numbers $2,10,\dots,2026$. The total is $507$, choice (E).`
    },
    "w-21b": {
      kind: "practice", slug: "2021-spring-amc-10b-24", answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`From which wall sets can Arjun move to a set that Beth cannot escape, because every one of her moves can be copied?`],
      solution: String.raw`If the walls can be divided into two equal groups, the player who has just moved can copy every move of the opponent in the other group. So such a position is losing for the player to move. Now try to reach one in Arjun's first move, by breaking the wall of $6$.

- $(6,1,1)$: remove the two middle bricks. This leaves $(2,2,1,1)$.
- $(6,2,2)$: the same move leaves $(2,2,2,2)$.
- $(6,3,1)$: remove two bricks so that $3$ and $1$ remain. This leaves $(3,1,3,1)$.
- $(6,3,2)$: remove one brick so that $3$ and $2$ remain. This leaves $(3,2,3,2)$.

Arjun wins in all four cases, so Beth can win only with $(6,2,1)$, choice (B). The same move cannot help him there: he would have to leave $2$ and $1$ of the wall of $6$, and that removes three bricks.`
    },
    "r-pow2": {
      kind: "practice", answer: "333", prompt: "Enter a number.",
      title: "Powers of two",
      problem: String.raw`Two players take turns removing stones from a pile of $n$ stones. The number removed must be a power of $2$, that is, $1,2,4,8,\dots$, and whoever takes the last stone wins. For how many of the integers $n=1,2,\dots,1{,}000$ can the second player force a win?`,
      solution: String.raw`Small cases give the losing sizes $0,3,6,9$. The set of moves is infinite, so the theorem about repeating marks does not apply, and the pattern needs its own proof.

No power of $2$ is divisible by $3$, so no move leads from a multiple of $3$ to a multiple of $3$. From any other size, removing $1$ or $2$ stones leaves a multiple of $3$. So the losing sizes are exactly the multiples of $3$, and there are $333$ of them from $1$ to $1{,}000$.`
    },
    "ch-hmmt11": {
      kind: "practice", slug: "2011-hmmt-february-algebra-and-combinatorics-10", answer: "4022", prompt: "Enter a number.",
      hints: [String.raw`Who makes the last move? Then only odd and even matter: try to restore a simple pattern of odd and even numbers after every move.`],
      solution: String.raw`Only parity matters. Write O for odd and E for even. There are $n-1$ moves.

__$n$ odd.__ Goliath makes the last move. If the last two numbers are both odd, he takes the sum. Otherwise he takes the product. The result is even, so he always wins.

__$n$ even.__ David makes the last move, and he wins if the last two numbers are not both even: from O, O he takes the product, from O, E the sum. The row is O E O E … O E. In the first move he replaces the last two numbers by their sum. Now the row alternates and has O at both ends:

$$\text{O E O E}\,\dots\,\text{E O}.$$

We show that he can restore this pattern after every move of Goliath. Goliath always merges a neighboring O and E.

- He makes an O. Then this O has an O next to it, where the merged E had its other neighbor. David merges the two by a product into one O.
- He makes an E, and the merged O was not at an end. Then this E has an E next to it. David merges the two into one E.
- He makes an E, and the merged O was at an end. Then the row has this E at the end with an O next to it. David merges the two by a sum into one O.

Each time the row alternates again and is shorter by two. At last a single O remains, and David has won.

So David wins exactly for the even $n$. The $2011$th even positive integer is $4022$.`
    },
    "open-pairs": {
      kind: "checkpoint",
      q: String.raw`What is the largest number of integers you can choose from $1,2,\dots,20$ so that no two chosen numbers are consecutive?`,
      answer: "10",
      solution: String.raw`The ten odd numbers $1,3,\dots,19$ work. Eleven numbers do not: in the ten pairs $\{1,2\},\{3,4\},\dots,\{19,20\}$, two of the eleven fall in the same pair, and they are consecutive. The answer is $10$.`
    },
    "c-months": {
      kind: "checkpoint",
      q: String.raw`There are $50$ people in a room. What is the largest number $m$ such that you can be sure that at least $m$ of them were born in the same month?`,
      answer: "5",
      solution: String.raw`By {{ref:thm-php}} with $N=50$ and $k=12$, some month has at least $\lceil 50/12\rceil=5$ people. Five is the most that is certain: with $5$ birthdays in each of two months and $4$ in each of the other ten, no month has $6$. So $m=5$.`
    },
    "ex-ahsme76": {
      kind: "example", slug: "1976-ahsme-12",
      title: "Crates as objects, counts as boxes",
      solution: String.raw`The boxes are the possible counts $120,121,\dots,144$, which are $25$ boxes, and the objects are the $128$ crates. Since $25\cdot5=125<128$, {{ref:thm-php}} puts at least $\lceil 128/25\rceil=6$ crates in some box.

Six is the most that is certain. Give each of the $25$ counts to $5$ crates, and three of the counts to one crate more: $125+3=128$ crates, and no count is shared by $7$. So $n=6$, (C).`
    },
    "ex-amc06": {
      kind: "example", slug: "2006-amc-10a-20",
      title: "Remainders as boxes",
      solution: String.raw`Two integers differ by a multiple of $5$ exactly when they have the same remainder on division by $5$. There are $5$ remainders and $6$ integers, so two of the integers always share a remainder. The event is certain, and its probability is $1$, (E). The range $1$ to $2006$ plays no part.`
    },
    "ex-sumdiff": {
      kind: "example",
      title: "Equal or opposite remainders",
      problem: String.raw`What is the least $n$ such that among any $n$ integers there are two whose sum or difference is divisible by $10$?`,
      solution: String.raw`Two integers $a,b$ have $10\mid a-b$ when their remainders are equal, and $10\mid a+b$ when their remainders add up to $0$ or $10$. So use the six boxes
$$\{0\},\quad\{5\},\quad\{1,9\},\quad\{2,8\},\quad\{3,7\},\quad\{4,6\}$$
of remainders. Two integers whose remainders lie in one box have equal remainders, or remainders adding up to $10$. Either way, the difference or the sum is divisible by $10$.

With $7$ integers and $6$ boxes, two share a box, so $n=7$ is enough. Six are not enough: $0,1,2,3,4,5$ have pairwise sums and differences between $1$ and $9$. The answer is $7$.`
    },
    "ex-ahsme61": {
      kind: "example", slug: "1961-ahsme-39",
      title: "Regions as boxes",
      solution: String.raw`Cut the square into four squares of side $\frac12$ by its two midlines. Each of the five points lies in at least one of these closed squares, so two of the points lie in the same small square ({{ref:thm-php}}). Two points of a square of side $\frac12$ are at most its diagonal, $\frac{\sqrt2}2$, apart. So a pair at distance at most $\frac{\sqrt2}2$ can always be found.

No smaller number works. Take the four corners and the center, as in {{ref:fig:square5}}: the center is $\frac{\sqrt2}2$ from each corner, and the corners are at least $1$ apart, so no pair is closer than $\frac{\sqrt2}2$. Hence $a=\frac{\sqrt2}2$, (B).`
    },
    "p-smt19": {
      kind: "practice", slug: "2019-smt-general-3",
      answer: "106", prompt: "Enter the integer answer.",
      solution: String.raw`A draw fails only if it has at most one red sock or at most one green sock. A draw with at most one red sock has at most $1+23+42+39=105$ socks. A draw with at most one green sock has at most $1+12+42+39=94$. So every draw of $106$ socks has a green pair and a red pair.

$105$ socks are not enough: one red sock and all the green, blue and yellow socks make $105$ socks with no red pair. The answer is $106$.`
    },
    "p-ahsme94": {
      kind: "practice", slug: "1994-ahsme-19",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`A label from $1$ to $9$ never appears ten times, since there are not ten such disks. A draw with no label ten times holds at most all $1+2+\dots+9=45$ of those disks and at most $9$ of each label $10,\dots,50$, which is $41\cdot9=369$ more. So $414$ disks can be drawn without ten of one label, and that many can fail. A $415$th disk always completes ten of some label from $10$ to $50$. The answer is $415$, (C).`
    },
    "p-umd23": {
      kind: "practice", slug: "2023-umd-hsmc-part-i-15",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Read the $m$ integers as different numbers: otherwise $m$ copies of $1$ would defeat every $m$. Sort them, $a_1<a_2<\dots<a_m$. If no two have a ratio in $(1,2]$, then each is more than twice the one before, so $a_{i+1}\ge2a_i+1$. From $a_1\ge1$ this gives $a_i\ge2^i-1$, and then $a_{11}\ge2047>2023$. So $m=11$ integers always contain such a pair.

Ten do not: $1,3,7,15,31,63,127,255,511,1023$ each exceed twice the one before. The least $m$ is $11$, (B).`
    },
    "p-2026": {
      kind: "practice",
      problem: String.raw`What is the least $n$ such that among any $n$ integers there are two whose sum or difference is divisible by $2026$?`,
      answer: "1015", prompt: "Enter the integer answer.",
      solution: String.raw`As in {{ref:ex-sumdiff}}, put the remainders modulo $2026$ into boxes: $\{0\}$, $\{1{,}013\}$, and the $1{,}012$ pairs $\{r,2026-r\}$ for $r=1,\dots,1{,}012$. That is $1{,}014$ boxes. Two integers whose remainders lie in one box have equal remainders, so their difference is divisible by $2026$, or remainders adding up to $2026$, so their sum is.

So $1{,}015$ integers are enough. The $1{,}014$ integers $0,1,2,\dots,1{,}013$ are not: any two have a difference between $1$ and $1{,}013$ and a sum between $1$ and $2025$. The answer is $1{,}015$.`
    },
    "p-lehigh02": {
      kind: "practice", slug: "2002-lehigh-math-contest-39",
      hints: [String.raw`If no number of travelers occurred at three destinations, how small could the total be?`],
      answer: "3", prompt: "Enter the integer answer.",
      solution: String.raw`Suppose no three destinations receive the same number of travelers, so every number occurs at most twice among the $100$ destinations. The total is smallest when the numbers are as small as possible: $0,0,1,1,\dots,49,49$, with total $2(0+1+\dots+49)=2450$. That is more than $1800$, so some number occurs at three destinations, and $d\ge3$.

Four is not forced. Give $0,1,\dots,32$ travelers to three destinations each, which is $99$ destinations and $3(0+1+\dots+32)=1584$ travelers, and the remaining $216$ travelers to the last destination. No number occurs four times. So $d=3$.`
    },
    "c-block": {
      kind: "checkpoint",
      q: String.raw`The seven numbers $3,\ 5,\ 9,\ 2,\ 4,\ 8,\ 6$ are written in a row. How many blocks of one or more consecutive numbers have a sum divisible by $7$? (Hint for the count: the partial sums are $0,3,8,17,19,23,31,37$.)`,
      answer: "4",
      solution: String.raw`The partial sums $0,3,8,17,19,23,31,37$ have remainders $0,3,1,3,5,2,3,2$ modulo $7$. A block has sum divisible by $7$ exactly when its two end partial sums have equal remainders. Remainder $3$ occurs three times, giving $3$ pairs, and remainder $2$ twice, giving $1$. The four blocks are $5+9$, $5+9+2+4+8$, $2+4+8$ and $8+6$.`
    },
    "c-residue": {
      kind: "checkpoint",
      q: String.raw`For a list $a_1,\dots,a_{10}$ of integers, the partial sums $S_3$ and $S_7$ leave the same remainder on division by $10$. Which statement must be true?`,
      choices: [String.raw`$a_4+a_5+a_6+a_7$ is divisible by $10$.`, String.raw`$S_3=S_7$.`, String.raw`$a_3+a_4+a_5+a_6+a_7$ is divisible by $10$.`, String.raw`$a_4=a_5=a_6=a_7=0$.`],
      answer: "A",
      solution: String.raw`$S_7-S_3=a_4+a_5+a_6+a_7$, and two numbers with the same remainder differ by a multiple of $10$. Equal remainders do not make the numbers equal, so (B) and (D) can fail. The block starts after the third term, not at it, so (C) can fail too.`
    },
    "ex-chess": {
      kind: "example",
      title: "A block with an exact sum",
      problem: String.raw`A chess player plays at least one game every day for $77$ days, and at most $132$ games in all. Prove that on some run of consecutive days the player plays exactly $21$ games.`,
      solution: String.raw`Let $S_j$ be the number of games in the first $j$ days, so $1\le S_1<S_2<\dots<S_{77}\le132$. The numbers $S_1+21<\dots<S_{77}+21$ lie between $22$ and $153$.

Together these are $154$ numbers, each from $1$ to $153$. By {{ref:thm-php}} two of them are equal. Two of the $S_j$ cannot be equal, since they increase, and neither can two of the $S_j+21$. So $S_j=S_i+21$ for some $i$ and $j$. Then $i<j$, and on days $i+1,\dots,j$ the player plays $S_j-S_i=21$ games. $\square$`
    },
    "ex-egz": {
      kind: "example",
      title: "Three terms with sum divisible by 3",
      problem: String.raw`What is the least $n$ such that among any $n$ integers there are three whose sum is divisible by $3$?`,
      solution: String.raw`Look at the remainders modulo $3$. Three integers with the same remainder $r$ have sum $3r$ plus a multiple of $3$, and three integers with remainders $0,1,2$ have sum $3$ plus a multiple of $3$. Either way the sum is divisible by $3$.

Take $5$ integers. If some remainder occurs three times, those three work. Otherwise each of the three remainders occurs at most twice, so five integers use all three remainders, and one of each works.

Four integers are not enough: $0,0,1,1$ have triples with sums $1$ and $2$ only. The answer is $5$. (For $n$ terms with sum divisible by $n$, the least number of integers is $2n-1$, a theorem of Erdős, Ginzburg and Ziv; this is its smallest case.)`
    },
    "p-seven": {
      kind: "practice",
      problem: String.raw`What is the least $n$ such that every sequence of $n$ integers has a block of one or more consecutive terms whose sum is divisible by $7$?`,
      answer: "7", prompt: "Enter the integer answer.",
      solution: String.raw`By {{ref:thm-block}}, $7$ terms are enough. Six terms equal to $1$ are not: their blocks have sums $1,2,\dots,6$. The answer is $7$.`
    },
    "pp-study": {
      kind: "practice", proof: true,
      problem: String.raw`A student studies for $37$ days, a whole number of hours each day and at least one hour every day, and $60$ hours in all. Prove that on some run of consecutive days the student studies exactly $13$ hours.`,
      solution: String.raw`Let $S_j$ be the hours in the first $j$ days, so $1\le S_1<\dots<S_{37}=60$, and the numbers $S_j+13$ lie between $14$ and $73$. These $74$ numbers lie between $1$ and $73$, so two are equal by {{ref:thm-php}}. The $S_j$ are all different, and so are the $S_j+13$, so $S_j=S_i+13$ for some $i<j$. On days $i+1,\dots,j$ the student studies exactly $13$ hours. $\square$`
    },
    "pp-alt": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that for any integers $a_1,\dots,a_n$ there are indices $i\le j$ such that the alternating sum $a_i-a_{i+1}+a_{i+2}-\dots\pm a_j$ is divisible by $n$.`,
      solution: String.raw`Let $T_0=0$ and $T_k=a_1-a_2+a_3-\dots+(-1)^{k+1}a_k$. For $i\le j$,
$$T_j-T_{i-1}=(-1)^{i+1}\left(a_i-a_{i+1}+\dots\pm a_j\right),$$
because each term of $T_j$ after the $(i-1)$th has sign $(-1)^{k+1}$, which is $(-1)^{i+1}$ times the sign it has in the alternating sum starting at $a_i$. The $n+1$ numbers $T_0,\dots,T_n$ take only $n$ remainders modulo $n$, so $T_{i-1}$ and $T_j$ agree for some $i-1<j$. Then $n$ divides $T_j-T_{i-1}$, and so it divides the alternating sum from $a_i$ to $a_j$. $\square$`
    },
    "c-fail": {
      kind: "checkpoint",
      q: String.raw`A proof begins "Let $x$ be the largest element of $A$." For which set $A$ is this step not allowed?`,
      choices: [String.raw`$A=\{2,3,5,7\}$`, String.raw`$A$ is the set of numbers of games won by the players of a finished tournament.`, String.raw`$A$ is the set of all positive integers.`, String.raw`$A$ is the set of distances between pairs of $10$ given points.`],
      answer: "C",
      solution: String.raw`The positive integers have no largest element: for any $n$, $n+1$ is larger. The other three sets are finite and nonempty, so {{ref:thm-ext}} applies. (They do have a smallest element, which is what proofs about positive integers use.)`
    },
    "ex-avg": {
      kind: "example",
      title: "The largest element cannot be an average",
      problem: String.raw`Prove that no finite set $S$ of at least two real numbers has the property that every element of $S$ is the average of two other elements of $S$.`,
      solution: String.raw`Let $M$ be the largest element of $S$ ({{ref:thm-ext}}). Suppose $M=\frac{a+b}2$ with $a$ and $b$ in $S$, both different from $M$. Then $a<M$ and $b<M$, so $\frac{a+b}2<M$, a contradiction. So $M$ is not the average of two other elements, and $S$ does not have the property. $\square$

The finiteness was used: the set of all integers has the property, since $n=\frac{(n-1)+(n+1)}2$.`
    },
    "ex-king": {
      kind: "example",
      title: "A player with the most wins",
      problem: String.raw`In a tournament every two players play once and there are no draws. Prove that some player $P$ has the following property: every other player either lost to $P$, or lost to someone who lost to $P$.`,
      solution: String.raw`Let $P$ be a player with the most wins ({{ref:thm-ext}}). Suppose some player $Q$ neither lost to $P$ nor lost to anyone who lost to $P$. Then $Q$ beat $P$, and $Q$ beat every player whom $P$ beat. So $Q$ has at least one more win than $P$: all of $P$'s victims, and $P$ itself. That contradicts the choice of $P$. $\square$

Choosing $P$ by its number of wins is the whole idea. A player chosen any other way can fail.`
    },
    "ex-hmmt12": {
      kind: "example", slug: "2012-hmmt-november-theme-9",
      title: "The best player of a block",
      solution: String.raw`The players met in the first four rounds all come from one block of $16$ players of the bracket, the block that produces one quarterfinalist. A player wins its first four rounds exactly when it is the best player of its block of $16$. If $P$ wins them, it beats, directly or through the players it beats, all $15$ others in its block, so at least $15$ players are weaker than $P$.

Conversely, if at least $15$ players are weaker than $P$, put $P$ and $15$ of them in one block. Then $P$ is its best player and wins four rounds. So exactly the players with at least $15$ weaker players qualify. These are all but the $15$ weakest, $64-15=49$ players.`
    },
    "ex-es": {
      kind: "example",
      title: "The Erdős–Szekeres theorem",
      problem: String.raw`Prove that any sequence of $10$ distinct real numbers has an increasing subsequence of $4$ terms or a decreasing subsequence of $4$ terms. (A subsequence keeps the order of the terms but may skip some.)`,
      solution: String.raw`Label the $k$th term $x_k$ with the pair $(i_k,d_k)$: $i_k$ is the length of the longest increasing subsequence ending at $x_k$, and $d_k$ the length of the longest decreasing one. Suppose no such subsequence of length $4$ exists, so $1\le i_k,d_k\le3$. There are only $9$ possible labels for $10$ terms, so two terms $x_j$ and $x_k$ with $j<k$ have the same label ({{ref:thm-php}}).

That is impossible. If $x_j<x_k$, then $x_k$ extends the longest increasing subsequence ending at $x_j$, so $i_k\ge i_j+1$. If $x_j>x_k$, the same argument gives $d_k\ge d_j+1$. So labels are never equal, a contradiction. $\square$

The same proof shows that any $mn+1$ distinct numbers have an increasing subsequence of $m+1$ terms or a decreasing one of $n+1$ terms.`
    },
    "p-hmmt03": {
      kind: "practice", slug: "2003-hmmt-february-algebra-5",
      answer: "2002", prompt: "Enter the integer answer.",
      solution: String.raw`The expression is $\sum_k(k-1)n_k=\sum_k kn_k-\sum_k n_k$. Here $\sum_k kn_k$ is the sum of the given numbers, $2003$, and $\sum_k n_k$ is how many numbers there are, at least $1$. So the expression is at most $2003-1=2002$, with equality for the single number $2003$.`
    },
    "p-es": {
      kind: "practice",
      problem: String.raw`What is the least $n$ such that every sequence of $n$ distinct real numbers has an increasing subsequence of $4$ terms or a decreasing subsequence of $4$ terms?`,
      answer: "10", prompt: "Enter the integer answer.",
      solution: String.raw`By {{ref:ex-es}}, $10$ terms are enough. Nine are not:
$$7,8,9,\ 4,5,6,\ 1,2,3.$$
An increasing subsequence stays inside one group of three, and a decreasing subsequence takes at most one term from each group. So neither has $4$ terms, and the answer is $10$.`
    },
    "p-umd15": {
      kind: "practice", slug: "2015-umd-hsmc-part-i-21",
      hints: [String.raw`What if the lighter group is as heavy as possible? What happens then to a stone moved out of the heavier group?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Three stones of $10$ pounds have total $30$, and every division leaves a group with at most one stone, so at most $10$ pounds. So the total can be $30$.

Now suppose the total $W$ is more than $30$. Among all divisions into two groups, choose one whose lighter group $L$ is as heavy as possible ({{ref:thm-ext}}; there are finitely many divisions). By assumption $L\le10$, so the heavier group weighs $W-L>20$. Take any stone $s$ of the heavier group and move it. The new groups weigh $L+s$ and $W-L-s$. Both are more than $L$: $s>0$, and since $s\le10$, $W-L-s>20-10=10\ge L$. This contradicts the choice of the division. So $W\le30$, and the answer is $30$ pounds, (C).`
    },
    "c-mono": {
      kind: "checkpoint",
      q: String.raw`The numbers $1,2,\dots,10$ are written on a board. A move erases two numbers $a$ and $b$ and writes $a+b-1$. After nine moves one number is left. What is it?`,
      answer: "46",
      solution: String.raw`Each move lowers the count of numbers by $1$ and the sum by $1$, so the sum minus the count never changes. It starts at $55-10=45$. At the end a single number $x$ gives $x-1=45$, so $x=46$, whatever moves were made.`
    },
    "c-board": {
      kind: "checkpoint",
      q: String.raw`Two opposite corner squares are removed from an $8\times8$ chessboard. The remaining $62$ squares are colored as on a chessboard. How many more squares does one color have than the other?`,
      answer: "2",
      solution: String.raw`Opposite corners have the same color (their row and column numbers have the same parity) ({{ref:fig:c-board}}). The board had $32$ of each color, so $30$ of that color and $32$ of the other remain. The difference is $2$.

{{fig:c-board}}`
    },
    "ex-swaps": {
      kind: "example", slug: "2024-amc-10a-6",
      title: "Counting what one move can fix",
      solution: String.raw`Call a pair of letters an __inversion__ if the pair is in the opposite order from ABCDEF. FEDCBA has all $\binom62=15$ pairs inverted. A swap of two adjacent letters changes the order of exactly one pair, so it changes the number of inversions by exactly $1$. Starting from $0$ inversions, at least $15$ swaps are needed.

Fifteen are enough: move F to the front with $5$ swaps, then E to the second place with $4$, and so on, $5+4+3+2+1=15$ in all. The answer is $15$, (D).`
    },
    "ex-boris": {
      kind: "example", slug: "2000-amc-10-17",
      title: "An invariant remainder",
      solution: String.raw`Count the money in cents. A quarter becomes five nickels and a nickel five pennies, which do not change the amount. A penny becomes five quarters, which adds $125-1=124$ cents. So the amount is always $1$ plus a multiple of $124$ cents.

Subtract $1$ from each choice: $362$, $512$, $629$, $744$ and $906$. Only $744=6\cdot124$ is a multiple of $124$. The amount of $745$ cents is reached by putting a penny in six times: each time the machine returns five quarters, and changing one of them into nickels and one nickel into pennies supplies the next penny. The answer is (D).`
    },
    "ex-parl": {
      kind: "example",
      title: "Moving people until no one complains",
      problem: String.raw`In a club, each member has at most $3$ enemies in the club, and being enemies is mutual. Prove that the members can be split into two groups so that each member has at most one enemy in his or her own group.`,
      solution: String.raw`Split the members into two groups in any way. Let $E$ be the number of pairs of enemies in the same group, a nonnegative integer. While some member $X$ has at least $2$ enemies in his or her own group, move $X$ to the other group. Since $X$ has at most $3$ enemies, $X$ had at most $1$ enemy in the other group. Pairs not containing $X$ are not affected, and the enemies of $X$ in $X$'s group drop from at least $2$ to at most $1$. So $E$ decreases by at least $1$.

By {{ref:thm-mono}} the moves stop. They stop only when no member has $2$ or more enemies in his or her own group, which is the split required. $\square$`
    },
    "p-frog": {
      kind: "practice", slug: "2011-amc-12b-11",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The jumps of length $5$ between lattice points are $(\pm5,0)$, $(0,\pm5)$, $(\pm3,\pm4)$ and $(\pm4,\pm3)$. Each changes $x+y$ by an odd amount, so after an even number of jumps $x+y$ is even. The target has $x+y=1$, so the number of jumps is odd. One jump does not reach $(1,0)$, so at least $3$ are needed. Three suffice: $(3,4)+(3,-4)+(-5,0)=(1,0)$ ({{ref:fig:frog-jumps5}}). The answer is $3$, (B).

{{fig:frog-jumps5}}`
    },
    "p-jerry": {
      kind: "practice", slug: "2024-amc-10b-16",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each step replaces four numbers by one, so the count drops by $3$. Follow the number of even numbers on the board: $1012$ at the start, $0$ at the end. Suppose a step erases $e$ even numbers. If $e=4$, both the sum and the product are even, so the even count falls by $3$. If $e=3$, the product is even and the sum is odd, so it falls by $2$ or by $3$. If $e\le2$, it falls by at most $2$. So every step lowers the even count by at most $3$, and removing $1012$ even numbers takes at least $\lceil1012/3\rceil=338$ steps. At most $2024-3\cdot338=1010$ numbers remain.

$1010$ is reached. Do $337$ steps that each erase three even numbers and one odd number and write their sum, which is odd. They remove $1011$ even numbers. A last step erases the remaining even number with three odd numbers and writes their sum, which is odd. The answer is $1010$, (A).`
    },
    "p-duke15": {
      kind: "practice", slug: "2015-duke-math-meet-individual-6",
      answer: "1008", prompt: "Enter the integer answer.",
      solution: String.raw`Replacing $a,b$ by $|a-b|$ changes the sum by $a+b-|a-b|=2\min(a,b)$, an even number. So the parity of the sum is invariant. The starting sum $1+\dots+2015=2015\cdot1008$ is even, so the last number is even. It is also at most $2015$, since $|a-b|\le\max(a,b)$. So it is one of $0,2,\dots,2014$.

Every one of these is reached. Two ones give $0$, and $|x-0|=x$, so zeros disappear and ones cancel in pairs. For $0$: pair $(2,3),(4,5),\dots,(2014,2015)$ into $1007$ ones, and with the original $1$ that is an even number of ones, which cancel. For $2t$ with $1\le t\le1007$: set $2t+1$ aside, pair $(3,4),\dots,(2t-1,2t)$ and $(2t+2,2t+3),\dots,(2014,2015)$ into $1006$ ones, and turn $2$ and $1$ into one more. The $1007$ ones cancel down to one, and $|2t+1-1|=2t$. So there are $1008$ possibilities.`
    },
    "p-urn": {
      kind: "practice", slug: "1991-ahsme-28",
      hints: [String.raw`What happens to the number of white marbles in each of the four moves?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Follow the white marbles. The four moves change their number by $0$, $0$, $0$ and $-2$, so it stays even, starting from $100$. That rules out (D) and (E). The only move that lowers it is the fourth, which needs three white marbles and leaves at least one; since the number is even, it never drops below $2$. That rules out (A) and (C).

Two white marbles can be reached. Use the third move $100$ times: each removes one black marble and keeps the white ones, leaving $0$ black and $100$ white. Then alternate the fourth move (three white for one black and one white) and the third (one black and two white for two white): each such pair of moves lowers the white marbles by $2$ and leaves no black. After $49$ pairs, $2$ white marbles remain. The answer is (B).`
    },
    "c-kings": {
      kind: "checkpoint",
      q: String.raw`A king guards the square it stands on and the (at most eight) squares that touch it, along an edge or at a corner. What is the least number of kings that together guard every square of an $8\times8$ board?`,
      answer: "9",
      solution: String.raw`Nine kings, in rows and columns $2$, $5$ and $8$, guard the whole board (see {{ref:fig:kings}}). Eight are never enough. The nine squares in rows and columns $1$, $4$ and $7$ are pairwise at least three apart in some direction, so no king guards two of them, and each needs its own king. The answer is $9$.`
    },
    "ex-chairs": {
      kind: "example", slug: "1991-ahsme-15",
      title: "What one person can block",
      solution: String.raw`The condition says that every empty chair is next to an occupied one. Each person makes at most three chairs unavailable for a lonely seat: his or her own and the two beside it. Every chair must be one of these, so $3N\ge60$ and $N\ge20$.

Twenty is enough: seat people in chairs $2,5,8,\dots,59$ ({{ref:fig:chairs60}}). Every chair is one of these or next to one. The answer is $20$, (B).

{{fig:chairs60}}`
    },
    "ex-balance": {
      kind: "example", slug: "2009-pumac-division-a-combinatorics-2",
      title: "Counting placements, then powers of 3",
      solution: String.raw`Each weight can be on the left pan, on the right pan, or off the balance. Weighing an object on the left pan, the object's mass is the total on the right minus the total on the left. With $k$ weights there are $3^k$ placements. One gives $0$, and the others come in pairs giving $m$ and $-m$, so at most $\frac{3^k-1}2$ positive masses can be measured. Since $\frac{3^7-1}2=1093<2009$, at least $8$ weights are needed.

Eight are enough: $1,3,9,\dots,3^7$. Every integer from $-\frac{3^8-1}2$ to $\frac{3^8-1}2$ is a sum $\sum c_i3^i$ with each $c_i\in\{-1,0,1\}$ (balanced ternary). The weights with $c_i=1$ go on the right pan, those with $c_i=-1$ on the left. This covers every mass up to $3280\ge2009$. The answer is $8$.`
    },
    "ex-teams": {
      kind: "example", slug: "2010-chmmc-winter-individual-8",
      title: "A counting bound that is not sharp",
      solution: String.raw`Each game puts $6$ pairs on the same team, and there are $\binom62=15$ pairs, so at least $\lceil15/6\rceil=3$ games are needed. That count is not sharp.

Look at the first game, with teams $\{A,B,C\}$ and $\{D,E,F\}$. The $9$ pairs with one player from each team must be covered by the other games. A team of three with $k$ players from $\{A,B,C\}$ and $3-k$ from $\{D,E,F\}$ contains $k(3-k)\le2$ such pairs, so a game covers at most $4$ of them. At least $\lceil9/4\rceil=3$ more games are needed, $4$ in all.

Four games are enough:
$$\begin{aligned}&\{A,B,C\}\mid\{D,E,F\},\qquad \{A,D,E\}\mid\{B,C,F\},\\&\{A,B,F\}\mid\{C,D,E\},\qquad \{A,C,F\}\mid\{B,D,E\}\end{aligned}$$
put every one of the $15$ pairs on a team together at least once. The answer is $4$.`
    },
    "p-hmmt23": {
      kind: "practice", slug: "2023-hmmt-november-theme-3",
      answer: "7", prompt: "Enter the integer answer.",
      solution: String.raw`Pairs form within a reputation or between neighboring reputations. Go up from reputation $1$: pair people of the same reputation, and pair a leftover person with someone of the next reputation if there is one. A leftover stays unpaired only when the next reputation is empty. So at most one person is unpaired for each run of consecutive nonempty reputations. Five reputations have at most three runs (for example $1$, $3$, $5$), so at most $3$ people are unpaired and at least $\frac{17-3}2=7$ pairs form.

Seven is the most that is certain: with $1$, $15$ and $1$ people of reputations $1$, $3$ and $5$, the two outsiders cannot be paired and the $15$ form only $7$ pairs. The answer is $7$.`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-10b-10",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Three turns are not enough. The four rectangles
$$\begin{aligned}&\{(1,1),(1,2)\},\quad \{(1,3),(2,3)\},\\&\{(3,3),(3,2)\},\quad \{(3,1),(2,1)\},\end{aligned}$$
written as (row, column), have no square in common ({{ref:fig:hidden-rect}}, left). If every answer is "no", three guesses meet at most three of them, and the hidden rectangle may be the fourth.

{{fig:hidden-rect}}

Four turns are enough: guess the middle square of each side ({{ref:fig:hidden-rect}}, right). Color the grid like a chessboard with the corners dark. The four side middles are exactly the light squares, and every $2\times1$ rectangle covers one light and one dark square. So one of the guesses is covered. The answer is $4$, (C).`
    },
    "p-amc8": {
      kind: "practice", slug: "2024-amc-8-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A row or column has a product divisible by $3$ exactly when it contains one of the $27$ multiples of $3$ from $1$ to $81$. If those numbers lie in $r$ rows and $c$ columns, they fit in the $rc$ cells where those rows and columns cross, so $rc\ge27$. If $r+c\le10$, then $rc\le\left(\frac{r+c}2\right)^2\le25$. So $r+c\ge11$.

Eleven is reached: put the $27$ multiples of $3$ in a block of $5$ rows and $6$ columns ({{ref:fig:block-5x6}}). At most $11$ rows and columns then have a product divisible by $3$, and by the bound exactly $11$. The answer is (D).

{{fig:block-5x6}}`
    },
    "p-duke17": {
      kind: "practice", slug: "2017-duke-math-meet-individual-5",
      hints: [String.raw`Colored squares that share a row or a column fall into connected groups. How many rows and columns can a group of $j$ colored squares meet?`],
      answer: "8", prompt: "Enter the integer answer.",
      solution: String.raw`Join two colored squares when they share a row or a column, and split the colored squares into connected groups. A group of $j$ squares meets at most $j+1$ rows and columns in all: start from one square, which meets one row and one column, and add the others one at a time, each joined to a square already added, so each adds at most one new row or column. By the second condition every group has $j\ge2$ squares, so $j+1\le\frac32j$. All $12$ rows and columns must be met, so the number $s$ of colored squares satisfies $\frac32s\ge12$, and $s\ge8$.

Eight are enough. Color the squares $(1,1),(2,1)$, then $(3,2),(4,2)$, then $(5,3),(5,4)$, then $(6,5),(6,6)$, written as (row, column) ({{ref:fig:duke-pairs}}). Each square shares a row or a column with its partner, and every row and every column is met. The answer is $8$.

{{fig:duke-pairs}}`
    },
    "c-pair": {
      kind: "checkpoint",
      q: String.raw`What is the largest number of elements of $\{1,2,\dots,12\}$ that can be chosen so that no two chosen numbers add up to $13$?`,
      answer: "6",
      solution: String.raw`The six pairs $\{1,12\},\{2,11\},\dots,\{6,7\}$ each add up to $13$, so at most one number of each pair can be chosen: at most $6$. Choosing $1,2,\dots,6$ reaches $6$.`
    },
    "ex-amc05": {
      kind: "example", slug: "2005-amc-10b-25",
      title: "Pairs, plus numbers in no pair",
      solution: String.raw`The pairs with sum $125$ inside $1,\dots,100$ are $\{25,100\},\{26,99\},\dots,\{62,63\}$, which is $38$ pairs. The numbers $1$ to $24$ are in no pair. So $B$ contains at most $24+38=62$ numbers.

Choosing $1,\dots,24$ and one number from each pair, for example $25,\dots,62$, gives $62$ numbers with no two adding up to $125$. The answer is $62$, (C).`
    },
    "ex-amc12": {
      kind: "example", slug: "2012-amc-12a-17",
      title: "Remainder classes as groups",
      solution: String.raw`Group the numbers by remainder modulo $5$: each class has $6$ members of $\{1,\dots,30\}$. Two numbers have sum divisible by $5$ when both are multiples of $5$, or their remainders are $1$ and $4$, or $2$ and $3$. So $S$ has at most one multiple of $5$, and it cannot use both classes $1$ and $4$, or both classes $2$ and $3$. That gives at most $1+6+6=13$.

The number $5$ with all six numbers of remainder $1$ and all six of remainder $2$ reaches $13$: sums of two of them have remainder $1$, $2$, $3$ or $4$. The answer is $13$, (B).`
    },
    "ex-amc18": {
      kind: "example", slug: "2018-amc-10a-17",
      title: "Chains of doubles",
      solution: String.raw`Write each number as an odd number times a power of $2$, and group by the odd part:
$$\{1,2,4,8\},\ \{3,6,12\},\ \{5,10\},\ \{7\},\ \{9\},\ \{11\}.$$
In each group every member divides every larger one, so $S$ has at most one member from each group. There are $6$ groups and $|S|=6$, so $S$ has exactly one from each. In particular $9\in S$, so $3\notin S$, and $S$ contains $6$ or $12$. Then $2\notin S$ and $1\notin S$, since both divide $6$ and $12$.

So the least element is at least $4$, and $\{4,5,6,7,9,11\}$ works. The answer is $4$, (C).`
    },
    "pp-divide": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that among any $n+1$ numbers chosen from $\{1,2,\dots,2n\}$, one divides another. Show that $n+1$ cannot be replaced by $n$.`,
      solution: String.raw`Write each number as $2^a\cdot b$ with $b$ odd. The odd parts $b$ are among the $n$ odd numbers $1,3,\dots,2n-1$, so two of the $n+1$ chosen numbers have the same odd part ({{ref:thm-php}}): $2^a b$ and $2^{a'}b$ with $a<a'$. The first divides the second. $\square$

The $n$ numbers $n+1,n+2,\dots,2n$ show that $n$ numbers are not enough: the smallest multiple of one of them, other than itself, is at least $2(n+1)>2n$.`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-10b-14",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The odd numbers $1,3,\dots,25$ give $13$ elements, and the sum of two odd numbers is even, so not in the set.

Fourteen is impossible. Let $m$ be the largest element of $S$. If $x<m$ is in $S$, then $m-x$ is not, since $x+(m-x)=m$. So among each pair $\{x,m-x\}$ of numbers below $m$, at most one is in $S$, and when $m$ is even, $\frac m2$ is not in $S$ at all. The numbers $1,\dots,m-1$ therefore hold at most $\lfloor\frac{m-1}2\rfloor$ members of $S$, and $|S|\le\lfloor\frac{24}2\rfloor+1=13$. The answer is $13$, (B).`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-10a-21",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The odd numbers $1,3,\dots,19$ are sum-free, so $10$ elements are possible.

For the bound, let $m$ be the largest element. As in the previous problem, of each pair $\{x,m-x\}$ below $m$ at most one is in the set, and $\frac m2$ is not in it, so the set has at most $\lfloor\frac{m-1}2\rfloor+1\le\lfloor\frac{19}2\rfloor+1=10$ elements. The answer is $10$, (C).`
    },
    "p-ahsme92": {
      kind: "practice", slug: "1992-ahsme-23",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Group $1,\dots,50$ by remainder modulo $7$. Remainder $1$ has $8$ members ($1,8,\dots,50$) and every other remainder has $7$. A sum is divisible by $7$ when both numbers are multiples of $7$, or the remainders are $1$ and $6$, $2$ and $5$, or $3$ and $4$. So $S$ has at most one multiple of $7$, and from each of the three pairs of classes it uses at most one class. That gives at most $1+8+7+7=23$.

One multiple of $7$ with all of classes $1$, $2$ and $3$ reaches $23$: two numbers from these classes have remainders adding up to $2$ to $6$, and a multiple of $7$ plus one of them is not divisible by $7$. The answer is $23$, (E).`
    },
    "p-ahsme90": {
      kind: "practice", slug: "1990-ahsme-29",
      hints: [String.raw`Which numbers conflict with a given number, and how do the conflicts link up?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each number is $3^a m$ with $3\nmid m$, so the numbers fall into chains $m,3m,9m,\dots$. Inside a chain, a member and the next one cannot both be chosen, and members of different chains are never in ratio $3$. From a chain of length $L$ at most $\lceil L/2\rceil$ can be chosen (no two neighbors), and taking the first, third, fifth members reaches it. Count the chains by length:
- length $5$: $m=1$ ($1,3,9,27,81$), contributing $3$;
- length $4$: $m=2$ ($2,6,18,54$), contributing $2$;
- length $3$: $m$ from $4$ to $11$ not divisible by $3$, that is $4,5,7,8,10,11$, contributing $2$ each, $12$;
- length $2$: $m$ from $12$ to $33$ not divisible by $3$, which is $14$ values, contributing $1$ each, $14$;
- length $1$: $m$ from $34$ to $100$ not divisible by $3$, which is $45$ values, $45$.

The total is $3+2+12+14+45=76$, (D).`
    },
    "r-umd14": {
      kind: "practice", slug: "2014-umd-hsmc-part-i-13",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each move joins two pieces into one, so the number of pieces drops by exactly $1$, whatever the pieces are. It must fall from $400$ to $1$, which takes $399$ moves, (A).`
    },
    "r-amc8-05": {
      kind: "practice", slug: "2005-amc-8-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Twelve socks can fail, four of each color. A $13$th sock gives some color $\lceil13/3\rceil=5$ socks by {{ref:thm-php}}. The answer is $13$, (D).`
    },
    "r-amc8-18": {
      kind: "practice", slug: "2018-amc-8-19",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $+$ as $1$ and $-$ as $-1$. The rule makes each cell the product of the two cells below it. For the bottom row $a,b,c,d$, the next rows are $ab,bc,cd$, then $ab^2c=ac$ and $bc^2d=bd$, and the top is $abcd$. So the top is $+$ exactly when an even number of the bottom cells are $-$: $\binom40+\binom42+\binom44=8$ ways, (C).`
    },
    "r-amc04": {
      kind: "practice", slug: "2004-amc-10a-8",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Every three rounds, each player is the richest once: the richest loses $3$ tokens and the other two gain $1$ each, so over three rounds every player loses exactly $1$ token and the order is restored. After $12$ cycles, $36$ rounds, the counts are $3,2,1$. In the next round A gives away three tokens and has $0$, so the game ends after $37$ rounds, (B).`
    },
    "r-amc16": {
      kind: "practice", slug: "2016-amc-10b-15",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Color the grid like a chessboard, with the corners and the center one color (five squares) and the edge-middle squares the other (four). Consecutive numbers are in adjacent squares, which have different colors, so the numbers alternate colors. Nine numbers alternate starting and ending on the five-square color, so the odd numbers $1,3,5,7,9$ fill the corners and the center ({{ref:fig:array-colors}} shows one arrangement). The corners add up to $18$, so the center is $1+3+5+7+9-18=7$, (C).

{{fig:array-colors}}`
    },
    "r-amc8-25": {
      kind: "practice", slug: "2025-amc-8-16",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Pair each $k$ from $1$ to $10$ with $k+10$. No pair can have both members chosen, and ten numbers are chosen from ten pairs, so each pair contributes exactly one. Each low number chosen contributes $k$, and each high number $k+10$; there are five high numbers. The sum is $(1+2+\dots+10)+5\cdot10=55+50=105$, (C).`
    },
    "r-ahsme86": {
      kind: "practice", slug: "1986-ahsme-17",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each color leaves at most one sock out of its pairs, so $s$ socks make at least $\frac{s-4}2$ pairs. For $s=23$ that is $9.5$, so at least $10$ pairs. Twenty-two socks are not enough: $19$ red socks and one each of green, blue and black make only $9$ pairs. The answer is $23$, (B).`
    },
    "r-umd03": {
      kind: "practice", slug: "2003-umd-hsmc-part-i-25",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $T$, $G$, $D$ be the numbers of the three species. A handshake lowers two of them by $1$ and raises the third by $1$, so each difference $T-G$, $G-D$, $T-D$ changes by $0$ or $\pm2$. Their parities are invariant. At the start $T-G$ and $G-D$ are odd and $T-D$ is even.

At the end two species have count $0$, so their difference is $0$, which is even. That must be $T-D$, so the survivors are Griffins, and then $T-G=-G$ is odd: an odd number of Griffins. Of the choices only $25$ Griffins qualifies, (B).`
    },
    "r-amc06b": {
      kind: "practice", slug: "2006-amc-12b-18",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each step changes $x+y$ by $1$, so after $10$ steps $x+y$ is even, and $|x|+|y|\le10$. Every point with $|x|+|y|\le10$ and $x+y$ even is reached ({{ref:fig:diamond}}): walk to it in $|x|+|y|$ steps and use the remaining even number of steps going back and forth. Count those points by $s=|x|+|y|$: there is $1$ point with $s=0$ and $4s$ points with each $s\ge1$, so the count is $1+4(2+4+6+8+10)=121$, (B).

{{fig:diamond}}`
    },
    "r-hmmt15": {
      kind: "practice", slug: "2015-hmmt-november-theme-5",
      answer: "12", prompt: "Enter the integer answer.",
      solution: String.raw`A rectangle appears exactly when two rows share red squares in two columns. If row $i$ has $r_i$ red squares, it contains $\binom{r_i}2$ pairs of columns, and no pair of columns may appear in two rows. There are $\binom52=10$ pairs of columns, so $\sum\binom{r_i}2\le10$. With $\sum r_i=13$ the sum $\sum\binom{r_i}2$ is smallest when the $r_i$ are as equal as possible, $3,3,3,2,2$, giving $3+3+3+1+1=11>10$. So at most $12$.

Twelve is reached, for example with rows $\{1,2,3\},\{1,4,5\},\{2,4\},\{3,5\},\{2,5\}$: no two rows share two columns ({{ref:fig:no-rect}}). The answer is $12$.

{{fig:no-rect}}`
    },
    "r-circle": {
      kind: "practice",
      problem: String.raw`The numbers $1,2,\dots,10$ are placed around a circle in some order. What is the largest $k$ such that, in every placement, some three neighboring numbers have sum at least $k$?`,
      hints: [String.raw`Is averaging over all ten triples sharp? Which triples, with no number in two of them, would give a better bound?`],
      answer: "18", prompt: "Enter the integer answer.",
      solution: String.raw`Remove the $1$ from the circle. The other nine places, read around the circle from the place after $1$, form three blocks of three neighboring places with total $2+3+\dots+10=54$. By {{ref:cor-avg}} one block has sum at least $18$. So $k\ge18$.

The placement $10,1,4,9,5,3,7,8,2,6$ has neighboring sums $15,14,18,17,15,18,17,16,18,17$ going around, never more than $18$ ({{ref:fig:circle-blocks}}). So $k=18$.

{{fig:circle-blocks}}

Averaging over all ten triples only gives $\frac{3\cdot55}{10}=16.5$, so some triple has sum at least $17$; that bound is true but not sharp. Choosing the blocks well gives the right answer.`
    },
    "rp-coprime": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that among any $n+1$ numbers chosen from $\{1,2,\dots,2n\}$, two are relatively prime.`,
      solution: String.raw`Split $\{1,\dots,2n\}$ into the $n$ pairs $\{1,2\},\{3,4\},\dots,\{2n-1,2n\}$. Two of the $n+1$ chosen numbers lie in one pair ({{ref:thm-php}}), so they are consecutive integers. A common divisor of $m$ and $m+1$ divides their difference $1$, so they are relatively prime. $\square$`
    },
    "ch-smt13": {
      kind: "practice", slug: "2013-smt-advanced-8",
      hints: [String.raw`For the upper bound, what could a cow with too many enemies in her group make smaller by changing groups? For the lower bound, which cows are hardest to separate?`],
      answer: "16", prompt: "Enter the integer answer.",
      solution: String.raw`Sixteen groups always suffice. Start from any division into $16$ groups and let $E$ be the number of pairs of enemies in the same group. If a cow has at least $4$ enemies in her group, she has at most $61-4=57$ enemies in the other $15$ groups, so some other group holds at most $\lfloor57/15\rfloor=3$ of them. Move her there: $E$ drops by at least $4-3=1$. By {{ref:thm-mono}} this stops, and then every cow has at most $3$ enemies in her group.

Fifteen are not always enough. Let $62$ of the cows be all enemies of each other (each has $61$ enemies) and the rest have none. A group can hold at most $4$ of the $62$, since a fifth would give each of them $4$ enemies in the group. So these $62$ cows need at least $\lceil62/4\rceil=16$ groups. Hence $G=16$.`
    },
    "ch-hmmt05": {
      kind: "practice", slug: "2005-hmmt-february-combinatorics-7",
      hints: [String.raw`How many bishops can each diagonal hold? Can every diagonal be full at once?`],
      answer: "38", prompt: "Enter the integer answer.",
      solution: String.raw`Each of the two diagonal directions has $15$ diagonals, of lengths $1,2,3,\dots,8,\dots,3,2,1$. A diagonal of length $L$ holds at most $\min(L,3)$ bishops, so the bishops number at most $1+2+3\cdot11+2+1=39$.

Thirty-nine is impossible. It would need every diagonal in __both__ directions to be full. Number rows and columns $1$ to $8$. The full diagonals of length $3$ in the direction of $(1,6),(2,7),(3,8)$ and of $(6,1),(7,2),(8,3)$ put bishops on $(2,7)$ and $(7,2)$. The full corner diagonals of length $1$ put bishops on $(1,8)$ and $(8,1)$. These four squares all lie on the long diagonal from $(1,8)$ to $(8,1)$, which would then hold $4$ bishops.

Thirty-eight is possible. Put bishops on all $28$ squares of the border. A diagonal meets the border only at its two ends, so each diagonal so far has at most $2$. Then add $10$ bishops on the inner $6\times6$ board, no two on a diagonal: all six squares of row $2$ from column $2$ to $7$, and the squares of row $7$ from column $3$ to $6$. Every diagonal now has at most $3$ bishops, and there are $28+10=38$ ({{ref:fig:bishops38}}).

{{fig:bishops38}}`
    },
    "ch-aime89": {
      kind: "practice", slug: "1989-aime-13",
      hints: [String.raw`The forbidden differences are $4$ and $7$. What period might a best set have?`],
      answer: "905", prompt: "Enter the integer answer.",
      solution: String.raw`First, a block of $11$ consecutive integers contains at most $5$ members of $S$. Shift the block to $\{0,1,\dots,10\}$ and arrange it in the cycle $0,4,8,1,5,9,2,6,10,3,7$, each number $4$ more than the one before modulo $11$. Neighbors in this cycle differ by $4$ or by $7$, so $S$ contains no two neighbors, and a cycle of $11$ allows at most $5$ such members.

Since $1989=11\cdot180+9$, the numbers $1,\dots,1980$ form $180$ blocks, holding at most $900$ members. The last $9$ numbers $1981,\dots,1989$ lie in the block $1981,\dots,1991$ of $11$ consecutive integers, so they hold at most $5$. So $|S|\le905$.

The set of numbers congruent to $1,4,6,7,9$ modulo $11$ reaches it. Two such remainders never differ by $4$ or $7$ modulo $11$ (the differences are $3,5,6,8,2,3,5,1,3,2$ and their negatives), and there are $5$ of them in each full block and $5$ among $1981,\dots,1989$. The answer is $905$.`
    },
    "ch-aime12": {
      kind: "practice", slug: "2012-aime-i-11",
      hints: [String.raw`What does each jump do to $x+y$ and to $x-y$?`],
      answer: "373", prompt: "Enter the integer answer.",
      solution: String.raw`Each jump changes $x+y$ by $9$ or $-15$, a multiple of $3$, and $x-y$ by $\pm5$. So every reachable point has $3\mid x+y$ and $5\mid x-y$.

Every such point is reachable. Write $x+y=3u$ and $x-y=5v$. The four jumps change $(u,v)$ by $(3,1)$, $(3,-1)$, $(-5,1)$ and $(-5,-1)$. Their combinations with integer coefficients give $(1,1)=2(3,1)+(-5,-1)$ and $(0,2)=(3,1)-(3,-1)$, so they give every $(u,v)$ with $u+v$ even, and every reachable point has $u+v$ even (each jump changes $u+v$ by an even number). Negative coefficients are allowed too, since five jumps of each of the first two kinds and three of each of the last two return to the start: $5(7,2)+5(2,7)+3(-5,-10)+3(-10,-5)=(0,0)$. Adding that loop enough times makes every coefficient nonnegative.

Now count. For a point with $x+y=3u$ and $x-y=5v$, $|x|+|y|=\max(3|u|,5|v|)$, so the conditions are $|u|\le33$, $|v|\le20$ and $u\equiv v\pmod2$. There are $34$ odd and $33$ even values of $u$, and $20$ odd and $21$ even values of $v$. So $M=34\cdot20+33\cdot21=1373$, and the remainder is $373$.`
    },
    "ch-aime10": {
      kind: "practice", slug: "2010-aime-i-12",
      hints: [String.raw`Which numbers are forced into which set once you decide where $3$ goes?`],
      answer: "243", prompt: "Enter the integer answer.",
      solution: String.raw`For $m=243$, follow the powers of $3$. Say $3\in A$. Then $9=3\cdot3$ must be in $B$, so $81=9\cdot9$ is in $A$, so $243=3\cdot81$ is in $B$, so $27$ is in $A$ (since $9\cdot27=243$). Now $3\cdot27=81$ with all three in $A$, a contradiction. So $m=243$ works.

For $m=242$ there is a partition with no such triple: $A=\{3,\dots,8\}\cup\{81,\dots,242\}$ and $B=\{9,\dots,80\}$. A product of two numbers from $3,\dots,8$ lies in $\{9,\dots,64\}\subseteq B$, and a product involving a number at least $81$ exceeds $242$. A product of two numbers of $B$ is at least $81$, so it is not in $B$. The least $m$ is $243$.`
    },
    "ch-aime09": {
      kind: "practice", slug: "2009-aime-ii-12",
      hints: [String.raw`The $2k$ chosen numbers have a total. How small can it be, and how large can it be, given the sums?`, String.raw`For the construction, what pattern of differences $b_i-a_i$ would make the sums fill a block of consecutive values?`],
      answer: "803", prompt: "Enter the integer answer.",
      solution: String.raw`The $2k$ chosen numbers are distinct, so their total is at least $1+2+\dots+2k=k(2k+1)$. Their total is also the sum of the $k$ distinct sums, each at most $2009$, so at most $2009+2008+\dots+(2010-k)=2009k-\frac{k(k-1)}2$. Hence
$$k(2k+1)\le2009k-\frac{k(k-1)}2,$$
which simplifies to $5k\le4017$, so $k\le803$.

Eight hundred and three pairs exist: $(i,\,i+1204)$ for $i=1,\dots,402$, with sums $1206,1208,\dots,2008$, and $(i,\,i+401)$ for $i=403,\dots,803$, with sums $1207,1209,\dots,2007$. The four ranges $1$–$402$, $403$–$803$, $804$–$1204$ and $1205$–$1606$ hold the numbers used, so no number is used twice, and the sums are distinct and at most $2009$. The answer is $803$.`
    }
  },
  review: { title: "Review Problems", items: ["r-umd14", "r-amc8-05", "r-amc04", "rp-coprime", "r-amc8-18", "r-pow2", "r-amc16", "r-amc8-25", "r-circle", "r-ahsme86", "r-amc06b", "r-umd03", "r-hmmt15"] },
  challenge: { title: "Challenge Problems", items: ["ch-smt13", "ch-hmmt11", "ch-hmmt05", "ch-aime89", "ch-aime12", "ch-aime10", "ch-aime09"] },
  marks: { hard: ["w-21b", "ch-hmmt11", "ch-aime10", "ch-aime12"], veryHard: ["ch-aime89", "ch-aime09"] }
};
