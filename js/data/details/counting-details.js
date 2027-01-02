// Extended detail-page write-ups for Counting & Probability, keyed by formula id.
window.MATH_DETAILS = window.MATH_DETAILS || {};

Object.assign(window.MATH_DETAILS, {

"inclusion-exclusion": String.raw`
## Key forms
- $|A \cup B| = |A| + |B| - |A \cap B|$ — two sets
- $|A_1 \cup \cdots \cup A_n| = \alt{\sum_{k=1}^{n} (-1)^{k+1} \sum_{|S| = k} \left|\bigcap_{i \in S} A_i\right|}{(|A_1| + \cdots + |A_n|) - (|A_1 \cap A_2| + \cdots) + (|A_1 \cap A_2 \cap A_3| + \cdots) - \cdots}$ — $n$ sets, the sign set by how many sets are intersected
- $N - |A_1 \cup \cdots \cup A_n|$ — the elements in none of the sets, out of $N$ in all
- $\alt{\sum_{k=0}^{n} (-1)^k \binom nk N_k}{N_0 - \binom n1 N_1 + \binom n2 N_2 - \cdots \pm \binom nn N_n}$ — the elements in none of the sets when every intersection of $k$ sets has the same size $N_k$, with $N_0 = N$

## Conditions
The sets are finite subsets of one universe. The same identity holds for probabilities, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, and for any additive measure, such as area.

## Why it works
Take an element that lies in exactly $m \ge 1$ of the sets. The right side counts it once for each set containing it, $\binom m1$ times, subtracts it once for each pair of those sets, $\binom m2$ times, and so on, for a net count of
$$\binom m1 - \binom m2 + \binom m3 - \cdots \pm \binom mm = 1 - (1 - 1)^m = 1.$$
An element in none of the sets is counted zero times. So every element of the union is counted exactly once. Subtracting from $N$ gives the complement form, and when all $k$-fold intersections have size $N_k$ the inner sum is $\binom nk N_k$.

For the bounds, stop after the terms with $k \le t$. The element above is then counted $\sum_{k=1}^{t}(-1)^{k+1}\binom mk = 1 - (-1)^t\binom{m-1}{t}$ times, by Pascal's rule telescoping. That is at least $1$ when $t$ is odd and at most $1$ when $t$ is even, so the partial sums alternate above and below.

The two observations are the complement form with the right $N_k$. For derangements, $A_i$ is the set of permutations fixing $i$, and fixing $k$ chosen points leaves $(n - k)!$ permutations. For onto maps, $A_i$ is the set of maps missing the value $i$, and missing $j$ chosen values leaves $(k - j)^n$ maps.

## Useful observations
- Stopping after any term gives a bound: stopping after an added term overestimates the union, and stopping after a subtracted term underestimates it.
- The complement form with $N_k = (n - k)!$ counts [[derangements|derangements]]: $n!\left(1 - \frac1{1!} + \frac1{2!} - \cdots \pm \frac1{n!}\right)$.
- The same argument counts maps from an $n$-element set onto a $k$-element set: $k^n - \binom k1 (k - 1)^n + \binom k2 (k - 2)^n - \cdots$.

## Applications
Unions of overlapping conditions, elements that avoid every one of several properties, derangements and surjections, and integers coprime to a given number.

## Contest profile
The fact behind most counts of "at least one of several conditions" that cannot be flipped cleanly; on contests it is applied through the counting method rather than quoted.
`,
"permutations-combinations": String.raw`
## Key forms
- $P(n, k) = \frac{n!}{(n - k)!}$ — the number of ordered selections of $k$ from $n$ distinct objects
- $\dbinom nk = \frac{n!}{k!\,(n - k)!}$ — the number of unordered selections, subsets of size $k$
- $P(n, k) = k!\dbinom nk$ — the two counts differ by the $k!$ orderings of a chosen set
- $\dbinom nk = \dbinom n{n-k}$ — choosing what to take is choosing what to leave
- $\frac{(2n)!}{2^n\,n!} = (2n - 1)(2n - 3)\cdots3 \cdot 1$ — the ways to split $2n$ people into $n$ pairs

## Conditions
The $n$ objects are distinct and each is used at most once. With repeated objects the multiset formula replaces these.

## Why it works
An ordered selection is built slot by slot, and each unordered selection corresponds to exactly $k!$ ordered ones.

To choose $k$ objects in order from $n$, fill the first slot in $n$ ways, the second in $n - 1$ ways, since one object is used up, and so on down to the $k$th slot, which has $n - k + 1$ options. By the multiplication principle, $$P(n, k) = n(n - 1)\cdots(n - k + 1) = \frac{n!}{(n - k)!},$$ the last step multiplying top and bottom by $(n - k)!$.

Now group the ordered selections by which set of objects they use. Each set of $k$ objects can be put in order in $k!$ ways, so every set appears exactly $k!$ times among the ordered selections, and dividing out that overcount leaves $\binom nk = \frac{P(n, k)}{k!} = \frac{n!}{k!(n-k)!}$. From $10$ people, the $P(10, 3) = 10 \cdot 9 \cdot 8 = 720$ ranked top-three lists collapse to $\frac{720}{6} = 120$ committees.

The symmetry $\binom nk = \binom n{n-k}$ has a one-line reason: choosing which $k$ objects to take is the same as choosing which $n - k$ to leave behind.

To split $2n$ people into pairs, put them in a row in $(2n)!$ ways and pair them off from the left. The same pairs come from $2^n$ orders inside the pairs and $n!$ orders of the pairs, so each splitting is counted $2^n\,n!$ times. Or take the first person, who has $2n - 1$ possible partners, then the first one left, who has $2n - 3$, and so on, which gives the product of odd numbers.

## Useful observations
- The decision is always whether order matters, and when in doubt, counting the ordered version and dividing by the overcount is safer than guessing, because the overcount is usually easy to name.
- $P(n, k)$ reads as filling slots one at a time with a shrinking menu, which is how "chains of choices" problems appear in disguise.
- The [[complementary-counting|complementary framing]] $\binom nk = \binom n{n-k}$ helps whenever the smaller side is easier to count.
- The common error is mixing the two kinds within one problem: counting an ordered stage and an unordered stage and multiplying without checking that the second count does not depend on the first.

## Applications
Committees, rankings, arrangements, words from letters, and hybrid counts where one stage is ordered (officers) and another is not (ordinary members).

## Contest profile
The atoms of all counting, which is why they are rarely the whole answer; [[casework-method|casework]] usually joins them. The recurring shapes layer the two kinds of selection: committees with restrictions, words formed from letters, and hybrid counts.
`,

"multiset-permutations": String.raw`
## Key forms
- $\frac{n!}{n_1!\,n_2!\cdots n_k!}$ — the arrangements of $n$ objects in a row when $n_1, \ldots, n_k$ of them are identical in groups (a multinomial coefficient)
- $\dbinom nk = \frac{n!}{k!\,(n - k)!}$ — the case of two kinds, such as $k$ identical A's and $n - k$ identical B's

## Conditions
The $n_i$ are the sizes of the groups of identical objects and add up to $n$. Objects in different groups are distinguishable.

## Why it works
Label the identical objects to make them distinct, count those arrangements, then divide out the labels, since they do not change what is seen.

With every object distinct there are $n!$ arrangements. Now erase the labels. Each visible arrangement came from $n_1!$ labeled ones that differ only in the order of the first group's labels, times $n_2!$ for the second group, and so on, because each group's labels can be shuffled among that group's positions independently. So each visible arrangement was counted $n_1!\,n_2!\cdots n_k!$ times, and dividing gives the formula.

{{figure:labels}}

With two groups of sizes $k$ and $n - k$ the formula is $\frac{n!}{k!\,(n - k)!} = \binom nk$: arranging $k$ identical A's and $n - k$ identical B's is the same as choosing which $k$ positions get the A's.

## Useful observations
- Any arrangement of objects that are not all distinct is this formula: list the multiset, take $n!$, and divide by a factorial for each repeated type.
- Grid paths are the most common disguise, since a path across a $5 \times 3$ grid is a word of five R's and three U's, and there are $\frac{8!}{5!\,3!} = 56$ of them.
- With a restriction the formula is not patched. The unrestricted objects are arranged first and the repeated ones placed into the gaps between them: for "no two I's adjacent" in MISSISSIPPI, arrange the other seven letters in $\frac{7!}{4!\,2!} = 105$ ways, then choose $4$ of the $8$ gaps for the I's, $\binom84 = 70$ ways, for $7{,}350$ in all. With several restricted types, the most constrained goes first, or inclusion-exclusion handles the adjacency conditions.
- Identical-looking steps or objects are the letters of a word, which turns many problems into this one formula.

## Applications
Words with repeated letters, lattice paths, arrangements of identical objects, and coefficients in multinomial expansions.

## Contest profile
Almost never alone: it counts the pieces of a [[casework-method|casework]] split or the outcomes of a [[basic-probability|probability]] problem, and sometimes the words a [[bijection-method|bijection]] produces.
`,

"circular-permutations": String.raw`
## Key forms
- $(n - 1)!$ — the ways to seat $n$ people around a round table, when only the order around the table matters
- $\frac{(n - 1)!}{2}$ — the same when the arrangement can be flipped over, as a necklace or key ring can, for $n \ge 3$
- $(n - k)!\,k!$ — the arrangements in which a chosen group of $k$ of the $n$ people sit together
- $n!$ — the arrangements at a table whose seats are labeled or distinguishable, where rotating gives a different arrangement

## Conditions
Two seatings count as the same exactly when one can be turned into the other, by a rotation or, for a flippable object, by a flip. The flip division needs $n \ge 3$, so that a circle differs from its mirror image.

## Why it works
Every circular arrangement corresponds to exactly $n$ rows, one for each seat that reading can start from, so dividing the $n!$ rows by $n$ counts the circles: $(n - 1)!$.

{{figure:rotations}}

Equivalently, seat one person anywhere; since rotations do not matter, that seat is as good as any other. The remaining $n - 1$ people then fill the remaining seats in order, in $(n - 1)!$ ways. When flips count as the same, each circle and its mirror image are one object, so divide by $2$ again.

## Useful observations
- Fixing one person is the habit worth building, because it also handles constraints. For "$A$ sits directly opposite $B$" at a table of $8$, fixing $A$ forces $B$'s seat, and the other $6$ people fill the remaining seats in $6!$ ways.
- Whether flips count is decided from the physical situation: a bracelet or a key ring can be turned over, so the count is divided by $2$, but people at a table cannot.
- For people who must sit together, they are glued into a block first. A block of $k$ among $n$ people leaves $n - k + 1$ units around the circle, which can be arranged in $(n - k)!$ ways, and the block itself in $k!$ ways. In general this division is the [[uniform-overcount|uniform overcount]] idea.

## Applications
Round tables, necklaces and bracelets, rotating arrangements of distinct objects, and seatings with people who must or must not be adjacent.

## Contest profile
Mostly AIME and never the whole solution; [[complementary-counting|complementary counting]] handles the "no two of these sit together" conditions. Round tables with adjacency conditions are an AMC fixture as well, and bead necklaces bring in the extra division by $2$.
`,

"complementary-counting": String.raw`
## When to use
Whenever the opposite of the condition is an "and": "at least one", "not all the same", "some two share a birthday", or the chance of at least one success in $n$ independent tries, $1 - (1 - p)^n$. If the condition is already an "and", such as "every digit is odd", count it directly; its opposite would be the messy side.

## How
1. Count the total, in the same terms the question uses: ordered with ordered, unordered with unordered.
2. Write down the opposite of the condition; "at least one" becomes "none", and "at least two" becomes "none or exactly one".
3. Count the opposite, usually as a product of independent choices.
4. Subtract it from the total; in probability, $P(\text{at least one}) = 1 - P(\text{none})$.

## Why it works
Every object either has the property or does not, so the two counts add up to the total, and whichever is easier to count gives the other by subtraction.

"At least one of four rolls is a $6$" is an "or" across the rolls, and its opposite, "no roll is a $6$", is an "and": a separate requirement on each roll. Separate requirements multiply, $5^4$ of the $6^4$ outcomes, so $$P(\text{at least one } 6) = 1 - \left(\frac56\right)^4.$$

## Formulas it uses
- [[permutations-combinations]]: counts the total and the opposite, usually as a product of independent choices, and $\#(\text{good}) = \#(\text{total}) - \#(\text{bad})$.
- [[basic-probability]]: the same subtraction for chances, $P(\text{at least one}) = 1 - P(\text{none})$, where $P(\text{none}) = \alt{\prod_i (1 - p_i)}{(1 - p_1)(1 - p_2)\cdots(1 - p_n)}$ for independent trials with probabilities $p_i$.

## Common traps
- Counting the total and the complement in different universes, such as ordered outcomes for one and unordered for the other.
- Taking the wrong opposite: the opposite of "at least two" is "at most one", not "exactly one".
- Multiplying single-trial probabilities for trials that are not independent.

## Contest profile
A setup step rather than a whole solution: the complement is usually counted by another tool, most often inclusion-exclusion when the bad events overlap.
`,

"counting-blocks": String.raw`
## When to use
Seatings in which a couple, a family or a set of books must stay together, words in which certain letters must be adjacent, and numbers in which certain digits form a block. Together with [[gap-method|the gap method]] it handles mixed conditions, some items together and others apart.

## How
1. Glue each group that must stay together into one block.
2. Count the arrangements of the blocks and the free items, treating each block as a single item.
3. Multiply by the number of orders inside each block.
4. Around a circle, arrange the $u$ units in $(u - 1)!$ ways before multiplying.

Seven people sit in a row, and Alice, Bob and Carol must sit together. Gluing the three leaves $5$ units, arranged in $5! = 120$ ways, and the block can be ordered in $3! = 6$ ways, so there are $720$ seatings.

## Why it works
In every valid arrangement the group occupies a stretch of consecutive seats, so the arrangement is described by two independent choices: where the block sits among the other items, and the order inside the block. Each pair of choices gives exactly one valid arrangement and each valid arrangement comes from exactly one pair, so the count is the product. The figure shows the example's block as one unit among five.

## Formulas it uses
- [[permutations-combinations]]: $u!$ arrangements of the units, and $k!$ orders inside a block of $k$.
- [[multiset-permutations]]: when some units are identical, the arrangements number $\frac{u!}{u_1!\,u_2!\cdots}$.

## Common traps
- Forgetting the orders inside each block.
- Gluing items that only need to be near each other, not adjacent.
- Using a block for "not all together", which is the total minus "all together".

## Contest profile
Usually a quick step inside an arrangement problem, often followed by complementary counting when the condition is that items are not all together.
`,

"grid-paths": String.raw`
## Key forms
- $\dbinom{m + n}{m}$ — the shortest paths along grid lines from $(0, 0)$ to $(m, n)$ using unit steps right and up
- $\dbinom{a + b}{a} \dbinom{c + d}{c}$ — the paths that pass through a waypoint, the product of the paths to it and the paths from it
- $\frac{(a + b + c)!}{a!\,b!\,c!}$ — the same count in three dimensions, with steps in three directions
- $\frac1{n + 1}\dbinom{2n}{n}$ — the paths from $(0, 0)$ to $(n, n)$ that never go above the line $y = x$, the Catalan number

## Conditions
Every step goes right or up, so every shortest path has exactly $m + n$ steps. A path that may also turn back is a different count.

## Why it works
A path is determined by its sequence of steps, and the sequence is any arrangement of $m$ R's and $n$ U's, so the paths match the ways to choose which $m$ of the $m + n$ positions hold an R. That is $\binom{m + n}{m}$, an instance of [[multiset-permutations|arrangements with repeated letters]].

The same count also builds up point by point. The last step into any point comes either from the left or from below, so the number of paths to a point is the sum of the numbers at those two neighbors. Filling in the grid from the corner reproduces Pascal's triangle, tilted.

{{figure:counts}}

## Useful observations
- A required waypoint $P$ multiplies: $$\#(\text{paths through } P) = \#(\text{paths to } P) \times \#(\text{paths from } P).$$ From $(0, 0)$ to $(4, 3)$ there are $\binom73 = 35$ paths.
- A forbidden point subtracts the paths through it, with [[pie|inclusion-exclusion]] when there are several, and a diagonal barrier is the [[reflection-principle|reflection principle]], which is where the Catalan numbers come from.
- When the formulas start tangling, with several forbidden points or an awkward region, the count at each point is written as the sum of the counts to its left and below. It is slower, but it is never wrong, and on a small grid it is often faster than getting inclusion-exclusion right.

## Applications
Shortest routes on a street grid, routes through or around required points, staircase and diagonal-barrier paths, and ballot-style counts.

## Contest profile
Spread from the AMC 8 to the AIME and rarely the whole solution; the usual partners are a [[recursive-counting|recursion]], a [[bijection-method|bijection]] or [[stars-and-bars|stars and bars]]. AMC uses the plain count, and AIME adds barriers, diagonal steps, or a third dimension. Most errors are miscounted steps, so the two totals $m$ and $n$ are written down explicitly.
`,

"rectangles-in-grid": String.raw`
## Key forms
- $\dbinom{m+1}{2}\dbinom{n+1}{2}$ — the rectangles in an $m \times n$ grid of unit squares, choosing two of the $m + 1$ vertical lines and two of the $n + 1$ horizontal lines
- $\alt{\sum_{k=1}^{\min(m,n)}(m + 1 - k)(n + 1 - k)}{m \cdot n + (m - 1)(n - 1) + \cdots}$ — the squares of every side length in an $m \times n$ grid
- $\alt{\sum_{k=1}^{n}k^2}{1^2 + 2^2 + \cdots + n^2} = \frac{n(n+1)(2n+1)}{6}$ — the squares in an $n \times n$ grid
- $\frac{n^2(n^2 - 1)}{12}$ — all squares with corners in an $n \times n$ array of dots, the tilted ones included
- $i(m - i + 1)\,j(n - j + 1)$ — the rectangles containing the unit cell in column $i$ and row $j$

## Conditions
The rectangles have sides along the grid lines. Only the form for an array of dots counts tilted squares, and its $n$ counts the dots on a side, not the unit squares. Tilted rectangles that are not squares are a different count, parametrized by the vector $(a, b)$ along one side.

## Why it works
A rectangle is determined by choosing $2$ of the $m + 1$ vertical grid lines and $2$ of the $n + 1$ horizontal ones, and the choices are independent.

Squares are the constrained version, since the two spans must be equal. A $k \times k$ square has its left edge on one of the first $m + 1 - k$ vertical lines and its bottom edge on one of the first $n + 1 - k$ horizontal lines, so summing over $k$ gives $\sum_k (m + 1 - k)(n + 1 - k)$. On a square grid the terms are $(n + 1 - k)^2$, which run through the [[power-sums|sum of the squares]], $\sum_{j=1}^{n} j^2$.

For the cell in column $i$ and row $j$, the left side of the rectangle is one of the $i$ vertical lines to its left and the right side one of the $m - i + 1$ to its right, and the same for rows.

For the tilted squares, put an upright box around each square: a square with corners at dots fits exactly in one $k \times k$ box, and each such box holds $k$ squares, since the corner on its bottom edge can be at any of $k$ places. With $n$ dots on a side there are $(n - k)^2$ boxes, so the count is
$$\alt{\sum_{k=1}^{n-1}k(n - k)^2}{1 \cdot (n - 1)^2 + 2(n - 2)^2 + \cdots + (n - 1) \cdot 1^2} = \frac{n^2(n^2 - 1)}{12},$$
by the formulas for the sums of $k$, $k^2$, and $k^3$.

## Useful observations
- The key move is to stop counting rectangles and start counting the lines that bound them: any two vertical lines and any two horizontal lines determine exactly one rectangle, so the count is a product of two binomial coefficients.
- Squares are the harder cousin, because the two spans must be equal; the sum is over the side length, which is why an $n \times n$ grid gives a sum of squares rather than a closed product.
- For sub-rectangles containing a marked cell, the line choices on each side of it are counted separately and multiplied.

## Applications
Counts of rectangles and squares in grids and chessboards, with or without a marked cell.

## Contest profile
Counting the rectangles or squares in a grid appears verbatim on MATHCOUNTS and AMC 10; chessboard variants, counting those containing a given square, are the common twist.
`,

"handshakes-diagonals": String.raw`
## Key forms
- $\dbinom n2 = \frac{n(n-1)}{2}$ — the handshakes among $n$ people, the games in a round robin among $n$ teams, and the segments joining $n$ points
- $\frac{n(n-3)}{2}$ — the diagonals of a convex $n$-gon: all the pairs of vertices, less the $n$ sides
- $\dbinom n3$ — the triangles determined by $n$ points with no three on a line
- $\dbinom n4$ — the points where the diagonals of a convex $n$-gon cross, when no three diagonals meet at one point

## Conditions
The people, teams, or points are distinct and each pair is counted once. The triangle count needs no three points on a line, and the crossing count needs a convex polygon with no three diagonals through one point.

## Why it works
Each count chooses a few objects from $n$ without regard to order, which is what $\binom nk$ counts.

A handshake is an unordered pair of people, and so is a game in a round robin, so both number $\binom n2$. A diagonal is a pair of vertices that are not neighbors: of the $\binom n2$ pairs, $n$ are sides, which leaves $$\binom n2 - n = \frac{n(n - 1)}{2} - n = \frac{n(n - 3)}{2}.$$

Equivalently, each vertex has $n - 3$ diagonals, to every vertex except itself and its two neighbors, and each diagonal is counted from both ends. A triangle is a set of three points, and with no three on a line every such set gives a real triangle.

The crossing count is a pairing. Any four vertices of a convex polygon form a quadrilateral whose two diagonals cross exactly once, and every crossing of two diagonals comes from the four endpoints of those diagonals, so crossings and sets of four vertices match one-to-one.

{{figure:crossings}}

## Useful observations
- Counts often run backwards: $45$ handshakes means $\binom n2 = 45$, so $n = 10$.
- When some of the points are collinear, the triples that do not make triangles are subtracted, $\binom k3$ for each line through $k$ of the points.
- When three diagonals of a polygon do meet at one point, as the three long diagonals of a regular hexagon meet at its center, $\binom n4$ overcounts, and the coinciding crossings must be corrected by hand.

## Applications
Handshakes and round-robin schedules, diagonals of polygons, triangles formed by points or by lines, and crossings of chords.

## Contest profile
Spread evenly across the AMC and the AIME, and sometimes the whole solution; elsewhere it is the total in [[complementary-counting|complementary counting]], counting all triples of points and removing the collinear ones. The crossing count and the collinearity corrections are the AIME-level versions.
`,

"counting-functions": String.raw`
## Key forms
- $k^n$ — the functions from an $n$-element set to a $k$-element set, each of the $n$ inputs independently choosing one of $k$ outputs
- $k(k - 1)\cdots(k - n + 1)$ — the injections, where no output is reused
- $2^n$ — the subsets of an $n$-element set, each element in or out
- $n!$ — the bijections of an $n$-element set to itself

## Conditions
The domain is the set being assigned, so $n$ objects each choosing among $k$ labels gives $k^n$, not $n^k$. Surjections, where every output is used, break the independence and need [[surjections|their own count]].

## Why it works
Each of the $n$ inputs independently selects an output: $k$ options each, multiplied. Injections consume options, so the menu shrinks by one at every step: $k(k - 1)\cdots(k - n + 1)$. Subsets are functions to $\{\text{in}, \text{out}\}$, giving $2^n$.

## Useful observations
- "Assign each object a label" is modeled as a function and the per-object choices multiplied. The direction matters and is the usual slip, so the domain is named before anything is written.
- Injections are the same count with a shrinking menu, which is how they appear in disguise: a sequence of choices where nothing may repeat is an injection whether or not the word is used.
- Surjections are the exception: requiring every label to be used breaks the independence, so the count needs inclusion-exclusion over which labels go unused.

## Applications
Assignments of objects to labels, subset counts, sequences with and without repetition, and arrangements in rooms or boxes.

## Contest profile
$2^n$ subset counts and $k^n$ assignment counts anchor countless problems; recognizing "this is just counting functions" strips away story-problem camouflage.
`,

"pascals-identity": String.raw`
## Key forms
- $\dbinom nk = \dbinom{n-1}{k-1} + \dbinom{n-1}{k}$ — each entry is the sum of the two above it
- $\dbinom nk = \dbinom n{n-k}$ — every row reads the same forwards and backwards
- $\frac{\binom n{k+1}}{\binom nk} = \frac{n - k}{k + 1}$ — stepping one place along a row multiplies by this ratio

## Conditions
$0 \le k \le n$, with $\binom nk = 0$ outside that range. The ratio form needs $\binom nk \ne 0$, that is $0 \le k < n$.

## Why it works
Condition on one distinguished element: a $k$-subset of the $n$ either contains it, leaving $\binom{n-1}{k-1}$ ways to finish, or does not, leaving $\binom{n-1}{k}$. The two cases do not overlap and cover everything, which is the identity. Symmetry has an equally short reason: choosing the $k$ elements that are in is choosing the $n - k$ that are out.

The ratio comes from the factorials: $\frac{\binom n{k+1}}{\binom nk} = \frac{n!/((k+1)!(n-k-1)!)}{n!/(k!(n-k)!)} = \frac{n - k}{k + 1}$. Combinatorially, a $(k+1)$-subset is built by adding one of the $n - k$ absent elements to a $k$-subset, and it arises from $k + 1$ different $k$-subsets, which is the same fraction.

## Useful observations
- The story-proof reading, fixing one element and splitting on whether it is chosen, is what invents the right split in an unfamiliar problem.
- The recursion builds Pascal's triangle row by row, which is the fastest way to get a whole row by hand and the standard engine for induction proofs about binomial coefficients.
- A stated ratio between adjacent entries becomes a linear equation in $n$ and $k$, and two such conditions pin both. It is also the ratio [[largest-term-ratio|the largest-term method]] asks for, crossing $1$ at $k = \frac{n-1}2$ and so putting the row's peak at $k = \lfloor n/2 \rfloor$.
- Applying the rule repeatedly collapses a sum of consecutive entries into a single coefficient, which is how the [[hockey-stick|hockey stick identity]] telescopes. Symmetry halves the work.

## Applications
Building Pascal's triangle, identities among binomial coefficients, conditions on adjacent entries of a row, and induction proofs about binomials.

## Contest profile
Identity manipulation on the AMC 12 and AIME: an awkward sum is often one Pascal step away from collapsing, and conditioning on an element is a general proof technique worth extracting.
`,

"binomial-row-sums": String.raw`
## Key forms
- $\alt{\sum_{k=0}^{n}\binom nk}{\binom n0 + \binom n1 + \cdots + \binom nn} = 2^n$ — every row of Pascal's triangle sums to a power of $2$
- $\alt{\sum_{k=0}^{n}(-1)^k\binom nk}{\binom n0 - \binom n1 + \binom n2 - \cdots \pm \binom nn} = 0$ for $n \ge 1$ — the alternating sum vanishes
- $\binom n0 + \binom n2 + \binom n4 + \cdots = \binom n1 + \binom n3 + \cdots = 2^{n-1}$ — a set has as many subsets of even size as of odd size
- $\alt{\sum_{k=0}^{n}\binom nk 2^k}{\binom n0 + 2\binom n1 + 4\binom n2 + \cdots + 2^n\binom nn} = 3^n$ — other substitutions give other weighted sums

## Conditions
$n$ is a nonnegative integer; the alternating sum needs $n \ge 1$.

## Why it works
Both identities count subsets: the row sum counts all of them, and the alternating sum compares the even-sized ones with the odd-sized ones.

Each of the $n$ elements is either in a subset or not, so there are $2^n$ subsets, and grouping them by size gives the row sum. Algebraically this is $(1 + 1)^n$ expanded by the Binomial Theorem.

For the alternating sum, pair each subset with the one obtained by toggling element $1$: add it if it is absent, remove it if it is present. Toggling twice gets back the original, so this splits all the subsets into pairs, and each pair has one even-sized and one odd-sized member. So there are equally many of each, $2^{n-1}$, and the alternating sum is $0$. Algebraically it is $(1 - 1)^n = 0$, which needs $n \ge 1$.

{{figure:toggle}}

## Useful observations
- Substituting into $(x + y)^n$ is a general machine for coefficient sums, not just two facts: $x = y = 1$ gives the total, $x = 1$ and $y = -1$ the alternating version, and other values weight the sum, as in $\sum_k \binom nk 2^k = (1 + 2)^n = 3^n$.
- The even/odd split settles parity-constrained subset counts at once: exactly $2^{n-1}$ subsets of an $n$-element set have even size, for any $n \ge 1$.
- When the sum has a factor of $k$ in it, substitution alone does not reach it: use $k\binom nk = n\binom{n-1}{k-1}$, which is [[committee-chair|the committee-chair identity]], or differentiate $(1 + x)^n$ first.

## Applications
Subset counts with a parity condition, sums of binomial coefficients with weights, and the total in complementary counting.

## Contest profile
Almost never alone. It pairs with a [[bijection-method|bijection]] that turns the problem into a count of subsets, and with complementary counting, where $2^n$ is the total; weighted sums by clever substitution, and the base case of the roots-of-unity filter, are the other regular appearances.
`,

"nested-subset-pairs": String.raw`
## Key forms
- $\#\{(A, B) : A \subseteq B \subseteq S\} = 3^n$ for $\lvert S\rvert = n$ — three destinations per element
- $\alt{\sum_{k=0}^{n}\dbinom nk 2^k}{\dbinom n0 2^0 + \dbinom n1 2^1 + \cdots + \dbinom nn 2^n} = 3^n$ — the same count organized by $\lvert B\rvert$
- chains $A_1 \subseteq \cdots \subseteq A_m \subseteq S$ give $(m + 1)^n$
- any condition on $m$ sets that allows $r$ membership patterns per element gives $r^n$

## Conditions
The condition treats every element alike, so the elements choose independently. If the rule singles out particular elements, those are counted separately.

## Why it works
Build the pair element by element rather than set by set. For each element of $S$ there are exactly three consistent possibilities: it belongs to $A$, in which case it belongs to $B$ as well; it belongs to $B$ only; or it belongs to neither. The fourth combination, in $A$ but not $B$, is precisely what $A \subseteq B$ forbids. The elements are independent, so the count is $3^n$.

Organizing the same count by the size of $B$ gives the identity. There are $\binom nk$ sets $B$ of size $k$, and once $B$ is fixed any of its $2^k$ subsets serves as $A$, so the total is $\sum_k\binom nk 2^k$. That is $(1 + 2)^n$ by the Binomial Theorem, so both routes give $3^n$ and each proves the other.

## Useful observations
- Counting by element is immediate, while counting by size leads to a binomial sum that then has to be evaluated, so the element argument gives the answer and the sum is used only if the problem asks for that form.
- A chain of $m$ nested sets inside $S$ gives each element $m + 1$ choices: the first set in the chain it enters, or none at all. Two nested sets is the $m = 2$ case, $3^n$.
- For each element the sets containing it form a string of $m$ yes-or-no answers, and a condition on the sets is a rule about which strings are allowed. For $A \subseteq B \subseteq C$ the allowed strings are $000$, $001$, $011$, $111$, giving $4^n$. For three sets whose union must be all of $S$, every string except $000$ is allowed, giving $7^n$. For three pairwise disjoint sets an element is in at most one of them, again $4$ strings and $4^n$.

## Applications
Ordered pairs or chains of subsets with a containment condition, conditions such as $A \cap B = A$, and any count that can be done for each element independently.

## Contest profile
The AMC and AIME phrasings hide it well: ordered pairs of subsets with a containment condition, or a statement that two sets intersect in one of them, which is the same condition. Any count that can be done for each element independently beats summing [[binomial-row-sums|binomial row sums]] by hand; a solution that evaluates the binomial sum has missed that the element argument was available.
`,

"hockey-stick": String.raw`
## Key forms
- $\alt{\sum_{i=r}^{n}\dbinom ir}{\dbinom rr + \dbinom{r+1}{r} + \cdots + \dbinom nr} = \dbinom{n+1}{r+1}$ — summing down a diagonal of Pascal's triangle
- $\alt{\sum_{k=0}^{m}\dbinom{r+k}{k}}{\dbinom r0 + \dbinom{r+1}{1} + \cdots + \dbinom{r+m}{m}} = \dbinom{r+m+1}{m}$ — the same identity read along the other diagonal
- $k = \dbinom k1$, $k^2 = 2\dbinom k2 + \dbinom k1$, and $k(k+1) = 2\dbinom{k+1}{2}$ — polynomials rewritten in the binomial basis

## Conditions
The lower index is fixed and the upper index runs through consecutive values starting at that lower index, where the first term is $1$.

## Why it works
Telescoping Pascal's rule. Apply $\binom{m+1}{r+1} = \binom{m}{r} + \binom{m}{r+1}$ to the last term again and again:
$$\binom{n+1}{r+1} = \binom nr + \binom n{r+1} = \binom nr + \binom{n-1}r + \binom{n-1}{r+1} = \cdots = \binom nr + \binom{n-1}r + \cdots + \binom rr,$$
stopping when the last term is $\binom r{r+1} = 0$.

Combinatorially, to choose $r + 1$ objects from $\{1, \ldots, n + 1\}$, condition on the largest element chosen: if it is $i + 1$, the other $r$ come from $\{1, \ldots, i\}$ in $\binom ir$ ways, and the cases are the diagonal terms.

The second form is the first read with $\binom{r+k}{k} = \binom{r+k}{r}$ and $n = r + m$, since $\binom{r+m+1}{r+1} = \binom{r+m+1}{m}$. The binomial basis checks by expanding: $2\binom k2 + \binom k1 = k(k - 1) + k = k^2$, and $2\binom{k+1}2 = (k + 1)k$.

## Useful observations
- Any sum of binomial coefficients with a fixed lower index collapses in one step, so recognizing the diagonal is all that is required.
- Its real reach is polynomial sums. $k$, $k^2$, $k^3$ are expressed in the binomial basis, then each piece is summed by the hockey stick separately. That is the systematic route to the power-sum formulas, and unlike memorizing them it extends to any degree.
- The same rewriting handles products: $k(k + 1) = 2\binom{k + 1}{2}$ and $k(k + 1)(k + 2) = 6\binom{k + 2}{3}$, so sums of consecutive-integer products telescope immediately.

## Applications
Sums of binomial coefficients, polynomial sums in the binomial basis, and cumulative counts: the solutions of $x_1 + \cdots + x_k \le n$ are a hockey stick over the exact sums.

## Contest profile
AIME sum evaluations and [[stars-and-bars|stars and bars]] cumulative counts. The largest-element conditioning is reusable everywhere.
`,

"vandermonde": String.raw`
## Key forms
- $\alt{\sum_{k=0}^{r}\binom mk\binom n{r-k}}{\binom m0\binom nr + \binom m1\binom n{r-1} + \cdots + \binom mr\binom n0} = \binom{m+n}{r}$ — choosing $r$ from two groups, sorted by how many come from the first
- $\alt{\sum_{k}\binom{n}{k}^2}{\binom n0^2+\binom n1^2+\cdots+\binom nn^2} = \binom{2n}{n}$ — the $m = n = r$ case, by far the one that appears; choosing $k$ from the first $n$ and $n-k$ from the second is choosing $n$ from all $2n$
- $\alt{\sum_{k}\binom mk\binom nk}{\binom m0\binom n0+\binom m1\binom n1+\cdots} = \binom{m+n}{m}$ — the version with equal bottom indices, from $\binom nk = \binom n{n-k}$
- $\binom{n}{k} = \binom{n}{n-k}$ — the symmetry the squared form leans on, since it turns $\binom{n}{k}\binom{n}{n-k}$ into $\binom{n}{k}^2$

## Conditions
The groups are distinct and disjoint, and $\binom nk = 0$ when $k \gt n$ or $k \lt 0$, so terms outside the range vanish.

## Why it works
Both sides count the committees of $r$ chosen from $m$ men and $n$ women.

The right side counts them directly. The left side sorts them by the number $k$ of men, who can be chosen in $\binom mk$ ways, with the other $r - k$ chosen from the women in $\binom n{r-k}$ ways; every committee has exactly one value of $k$, so the sorted counts add to the total.

Generating functions say the same thing. The coefficient of $x^r$ in $$(1 + x)^m(1 + x)^n = (1 + x)^{m+n}$$ is the sum on the left, from multiplying out the two factors, and $\binom{m+n}{r}$ on the right.

## Useful observations
- Recognizing the shape is the whole skill: two binomial coefficients multiplied, bottom indices adding to a constant, summed over the split. It collapses to a single coefficient.
- It also runs in reverse: when a count naturally splits a group in two, expanding $\binom{m+n}{r}$ into the sum can be what makes the argument work.
- In probability it is why the hypergeometric probabilities add up to $1$: $$\sum_k \frac{\binom mk\binom n{r-k}}{\binom{m+n}{r}} = 1.$$

## Applications
Sums of products of binomial coefficients, sums of squared binomial coefficients, and committee counts split by group.

## Contest profile
Split between the AIME and the AMC 12. Typical uses count how often each element appears across pairs of subsets, which produces a sum of squared binomial coefficients, or read a double sum as a single committee count.
`,

"committee-chair": String.raw`
## Key forms
- $k\dbinom nk = n\dbinom{n-1}{k-1}$ — the absorption rule, from choosing a committee and its chair in two orders
- $\alt{\sum_{k=0}^{n}k\dbinom nk = n \cdot 2^{n-1}}{0 \cdot \dbinom n0 + 1 \cdot \dbinom n1 + \cdots + n\dbinom nn = n \cdot 2^{n-1}}$ — the weighted sum
- $\alt{\sum_{k=0}^{n}k^2\dbinom nk = n(n+1)2^{n-2}}{0 + \dbinom n1 + 4\dbinom n2 + \cdots + n^2\dbinom nn = n(n+1)2^{n-2}}$ — the next weight, after writing $k^2 = k(k-1) + k$
- $\frac n2$ — the expected size of a random subset of an $n$-element set, this identity divided by $2^n$
- $\frac{1}{k + 1}\dbinom nk = \frac{1}{n + 1}\dbinom{n+1}{k+1}$ — absorption the other way, for a division by $k + 1$
- $\alt{\sum_{k=0}^{n}\frac{1}{k + 1}\dbinom nk = \frac{2^{n+1} - 1}{n + 1}}{\dbinom n0 + \frac12\dbinom n1 + \cdots + \frac{1}{n + 1}\dbinom nn = \frac{2^{n+1} - 1}{n + 1}}$ — the sum with reciprocal weights

## Conditions
$n \ge 1$ and $1 \le k \le n$ for the absorption rule, and $0 \le k \le n$ for the one with $k + 1$. The sums are over all $k$ from $0$ to $n$, and the terms with $k = 0$ vanish from the sums with weights $k$ and $k^2$.

## Why it works
Count the pairs (committee, chair) twice: pick the $k$-person committee and then its chair, in $k\binom nk$ ways, or pick the chair first and then the other $k - 1$ members, in $n\binom{n-1}{k-1}$ ways. The two counts are equal.

Summing over $k$ counts all pairs: the chair is chosen first, in $n$ ways, and each of the remaining $n - 1$ people is independently in or out, in $2^{n-1}$ ways. The same sum is also the derivative of $(1 + x)^n$ at $x = 1$. Dividing by the $2^n$ subsets gives the expected size $\frac n2$.

For the squares, a committee with a chair and a vice-chair counts $k(k - 1)\binom nk = n(n - 1)\binom{n-2}{k-2}$, so
$$\sum k^2\binom nk = \sum k(k - 1)\binom nk + \sum k\binom nk = n(n - 1)2^{n-2} + n2^{n-1} = n(n + 1)2^{n-2}.$$

For the division, the first rule with $n + 1$ and $k + 1$ in place of $n$ and $k$ reads $(k + 1)\binom{n+1}{k+1} = (n + 1)\binom nk$, and dividing by $(n + 1)(k + 1)$ gives the form with fractions. Summing it over $k$ adds every $\binom{n+1}{j}$ except the one with $j = 0$, which is $2^{n+1} - 1$.

## Useful observations
- Operationally it is an absorption rule: it removes a factor of $k$ from a [[weighted-binomial-sums|weighted binomial sum]], converting $\sum k\binom nk$ into $n\sum\binom{n-1}{k-1} = n \cdot 2^{n-1}$.
- For a factor of $k^2$ the rule is not applied twice directly. Writing $k^2 = k(k - 1) + k$ and absorbing each piece separately gives $n(n-1)2^{n-2} + n2^{n-1}$. The same trick handles any polynomial weight by expressing it in falling factorials first.
- The story-proof pattern generalizes far beyond this one identity.

## Applications
Weighted binomial sums, the expected size of a random subset, and counts of committees with a distinguished member.

## Contest profile
Weighted binomial sums on AMC 12 and AIME, with a linear or quadratic weight on each term, and expected-size-of-random-subset arguments.
`,

"multinomial-theorem": String.raw`
## Key forms
- $\alt{(x_1 + \cdots + x_m)^n = \sum_{k_1 + \cdots + k_m = n} \dbinom{n}{k_1, \dots, k_m} x_1^{k_1} \cdots x_m^{k_m}}{(x_1 + \cdots + x_m)^n = \cdots + \frac{n!}{k_1!\cdots k_m!}\,x_1^{k_1} \cdots x_m^{k_m} + \cdots}$ — the expansion, with one term for each way to split the exponent $n$
- $\dbinom{n}{k_1, \dots, k_m} = \frac{n!}{k_1!\,k_2!\cdots k_m!}$ — the multinomial coefficient, also the number of ordered splits of $n$ objects into groups of sizes $k_1, \dots, k_m$
- $m^n$ — the sum of all the coefficients, from setting every $x_i = 1$
- $\dbinom{n + m - 1}{m - 1}$ — the number of terms in the expansion

## Conditions
The exponents $k_i$ are nonnegative integers adding to $n$. For two terms it is the Binomial Theorem, and the coefficients are the usual binomial coefficients.

## Why it works
Expanding $(x_1 + \cdots + x_m)^n$ means picking one term from each of the $n$ brackets and multiplying, so each product corresponds to a word of length $n$ recording the picks.

A word with $k_1$ copies of $x_1$, $k_2$ of $x_2$, and so on produces the monomial $x_1^{k_1}\cdots x_m^{k_m}$, and the number of such words is the number of arrangements of that multiset, $\frac{n!}{k_1!\cdots k_m!}$. Collecting like terms gives that coefficient. With two terms it is the Binomial Theorem, and the count is the one on [[multiset-permutations|arrangements with repeated objects]].

The number of terms is the number of ways to write $n$ as an ordered sum $k_1 + \cdots + k_m$ of nonnegative integers, which by stars and bars is $\binom{n + m - 1}{m - 1}$; for $(x + y + z)^4$ that is $\binom62 = 15$.

## Useful observations
- To extract a coefficient, the exponent pattern that produces the wanted monomial is found, then the multinomial coefficient is multiplied by each term's own coefficient raised to its power. For $x^3y^2z^2$ in $(x + 2y - z)^7$: $$\frac{7!}{3!\,2!\,2!} \cdot 2^2 \cdot (-1)^2 = 210 \cdot 4 = 840.$$ Forgetting the coefficients of the terms is the usual error.
- If several exponent patterns give the same monomial, as when some terms are powers of the same variable, their contributions are added.
- Setting every $x_i = 1$ gives $m^n$, a check that the coefficients of a full expansion must pass.

## Applications
Coefficients of a given monomial in a trinomial or larger expansion, ordered splits of a set into groups of prescribed sizes, and arrangements of words with repeated letters.

## Contest profile
Mostly AMC 12 and never the whole solution. Coefficient extraction in a trinomial is the standard form, and the same coefficient counts ordered splits of a set into groups of prescribed sizes.
`,

"pascal-parity": String.raw`
## Key forms
- $\#\{k : \binom nk \text{ odd}\} = 2^{s_2(n)}$ — where $s_2(n)$ is the number of $1$-bits of $n$ in binary
- $\binom nk$ is odd exactly when every $1$-bit of $k$ is also a $1$-bit of $n$
- row $2^m - 1$ is entirely odd, and rows with exactly two odd entries are $n = 2^m$

## Conditions
The parity statement is [[lucas-theorem|Lucas' Theorem]] modulo $2$, proved from scratch below. For odd primes the same reasoning works in base $p$; for modulus $4$ or higher powers more than Lucas is needed.

## Why it works
Everything is a computation modulo $2$ in the polynomial $(1 + x)^n$, whose coefficients are the entries of row $n$. The proof turns the row into a product of simple factors and then reads the odd entries off the product.

Step 1, squaring is easy. Since $(1 + x)^2 = 1 + 2x + x^2$, $$(1 + x)^2 \equiv 1 + x^2 \pmod 2.$$ Squaring again gives $(1 + x)^4 \equiv (1 + x^2)^2 \equiv 1 + x^4$, and induction gives, for every $i$, $$(1 + x)^{2^i} \equiv 1 + x^{2^i} \pmod 2.$$

Step 2, split $n$ into its bits. Write $n = \sum_{i \in S}2^i$, where $S$ is the set of positions of the $1$-bits of $n$, so $\lvert S\rvert = s_2(n)$. Then $$(1 + x)^n = \prod_{i \in S}(1 + x)^{2^i} \equiv \prod_{i \in S}\left(1 + x^{2^i}\right) \pmod 2.$$

Step 3, expand the product. It is a sum of terms $x^e$, one for each subset $T \subseteq S$, with exponent $$e = \sum_{i \in T}2^i.$$ Different subsets give different exponents, because binary representations are unique. So no two terms combine, and every coefficient is $0$ or $1$.

Conclusion. The exponents that occur are exactly the numbers whose $1$-bits form a subset of the $1$-bits of $n$. Comparing with $(1 + x)^n = \sum_k\binom nkx^k$, the coefficient $\binom nk$ is odd exactly when $k$ has its $1$-bits among those of $n$. There are $2^{\lvert S\rvert}$ subsets, so $$\#\left\{k : \tbinom nk \text{ odd}\right\} = 2^{s_2(n)}.$$

{{figure:sierpinski}}

The special rows. Row $2^j - 1$ has all $j$ low bits set, so every $k \lt 2^j$ is a submask and all $2^j$ entries are odd. As a product, $$\prod_{i \lt j}\left(1 + x^{2^i}\right) = 1 + x + \cdots + x^{2^j - 1}.$$ Row $2^j$ has a single $1$-bit, so only $k = 0$ and $k = 2^j$ are odd, which is the statement $(1 + x)^{2^j} \equiv 1 + x^{2^j}$ itself.

The Sierpiński picture. It is the same fact: for $r \lt 2^j$, $$(1 + x)^{2^j + r} \equiv \left(1 + x^{2^j}\right)(1 + x)^r \pmod 2.$$ So the odd entries of row $2^j + r$ are those of row $r$, repeated a second time shifted by $2^j$. That self-similarity is the Sierpiński triangle in the figure.

## Useful observations
- The parity of $\binom nk$ depends only on the binary digits, and counting the submasks of $n$ gives $2^{s_2(n)}$ odd entries in row $n$.
- The self-similarity is what makes questions about blocks of even entries easy to see.
- Rows that are entirely odd have every bit set, and rows with two odd entries have only the leading bit set.

## Applications
Counting odd entries in a row, divisibility patterns of binomial coefficients, and the Sierpiński triangle.

## Contest profile
Counting the odd entries of one row, and divisibility-pattern problems about binomial coefficients. Moduli of four or higher powers need more than Lucas, so the tool is not overextended.
`,

"stars-and-bars": String.raw`
## Key forms
- $\dbinom{n + k - 1}{k - 1}$ — the solutions of $x_1 + \cdots + x_k = n$ in nonnegative integers, equivalently the ways to give $n$ identical objects to $k$ labeled groups
- $\dbinom{n - 1}{k - 1}$ — the same with every $x_i \ge 1$, so that no group is empty
- $\dbinom{n - (a_1 + \cdots + a_k) + k - 1}{k - 1}$ — the same with lower bounds $x_i \ge a_i$, after subtracting the bounds out
- $\dbinom{n + k}{k}$ — the solutions of $x_1 + \cdots + x_k \le n$, one extra variable absorbing the slack
- $\dbinom{n + k - 1}{n}$ — the ways to choose $n$ items from $k$ types with repetition allowed, and the number of monomials of degree $n$ in $k$ variables

## Conditions
The objects are identical and the groups are distinguishable. A bound on how large a group may be is not covered by the formulas and needs inclusion-exclusion on top.

## Why it works
Line up the $n$ objects as stars and drop $k - 1$ bars among them; the bars cut the row into $k$ groups, and the sizes of the groups are the $x_i$.

For $x_1 + x_2 + x_3 = 7$, the row $\star\star \mid \star\star\star \mid \star\star$ stands for $2 + 3 + 2$, as in the figure, and the row $\mid \star\star\star\star\star\star\star \mid$ stands for $0 + 7 + 0$: a bar at either end, or two bars side by side, simply makes an empty group. Every solution gives exactly one such row and every row gives exactly one solution.

A row has $n + k - 1$ symbols, and it is decided completely by which $k - 1$ of those positions hold bars. So there are $$\binom{n+k-1}{k-1}$$ rows, and that many solutions.

When every $x_i$ must be at least $1$, no two bars may touch and none may sit at an end. The bars then go into the $n - 1$ gaps between neighboring stars, at most one per gap, which gives $\binom{n-1}{k-1}$. The same answer comes from the first formula by handing each variable its required $1$ in advance and distributing the remaining $n - k$ freely: $$\binom{(n-k)+k-1}{k-1} = \binom{n-1}{k-1}.$$

## Useful observations
- Which of the two basic forms applies depends only on whether empty groups are allowed. If the lower bounds are neither all $0$ nor all $1$, they are subtracted out first, $y_i = x_i - a_i$, and the nonnegative formula is applied to what remains.
- Upper bounds break the picture, because a bound like $x_i \le 4$ is not about empty groups. The count is everything, minus the solutions that break a bound: for each variable that is too large, give it the excess in advance and count what is left, correcting overlaps by inclusion-exclusion.
- The full worked treatment of caps, with the alternating sum and its short terminating range, is on [[stars-bars-upper-bound|the upper-bounds card]].

## Applications
Dice or digits with a fixed total, identical coins or candies handed out to people, monomials of a fixed degree, and multisets of a given size.

## Contest profile
A counting workhorse, mostly on the AIME: [[casework-method|casework]] is its most common partner, usually to split a problem into pieces that are each a clean distribution. The recurring disguises are digit sums, identical items given to people, and monomials of a fixed degree in several variables.
`,

"stars-bars-upper-bound": String.raw`
## Key forms
- $\alt{\sum_{j=0}^{\lfloor n/(m+1)\rfloor}(-1)^j\dbinom kj\dbinom{n - j(m+1) + k - 1}{k - 1}}{\dbinom{n+k-1}{k-1} - \dbinom k1\dbinom{n-(m+1)+k-1}{k-1} + \dbinom k2\dbinom{n-2(m+1)+k-1}{k-1} - \cdots}$ — the solutions of $x_1 + \cdots + x_k = n$ with every $0 \le x_i \le m$
- $x_i \ge m + 1$ — the violation of a cap, counted by handing $x_i$ its excess $m + 1$ in advance and distributing the rest freely
- the terms vanish once $j(m + 1) \gt n$, so the sum is short in practice

## Conditions
The $x_i$ are nonnegative integers with a common cap $m$. With different caps the same method works, but each subset of violating variables contributes its own shift.

## Why it works
Violating a cap $x_i \le m$ means $x_i \ge m + 1$: substituting $x_i' = x_i - (m + 1)$ and counting freely gives the number of solutions in which that variable busts. Inclusion-exclusion alternates over which caps are violated, since violations can overlap.

A chosen set of $j$ variables all bust exactly when, after removing $m + 1$ from each, the rest $n - j(m + 1)$ is distributed freely, in $\binom{n - j(m+1) + k - 1}{k - 1}$ ways. With a common cap the count is the same for each of the $\binom kj$ sets, which gives
$$\sum_j(-1)^j\binom kj\binom{n - j(m+1) + k - 1}{k - 1},$$
and once $j(m + 1) \gt n$ there is nothing left to distribute, so those terms are $0$.

## Useful observations
- The upper bound is handled by violation rather than by construction. Everything is counted with plain [[stars-and-bars|stars and bars]], then the cases where a chosen variable exceeds $m$ are subtracted, each forced by pre-assigning the overflow and re-counting the remainder.
- Double violations are added back, triple ones subtracted, and so on. The sum terminates quickly because $j$ variables cannot all overflow unless $j(m + 1) \le n$.
- If the bounds differ between variables, each subset of violating variables is tracked individually rather than using the symmetric binomial factor.

## Applications
Bounded dice sums, digit-sum counts with digits capped at $9$, and distribution problems with room capacities.

## Contest profile
Bounded dice sums, digit-sum counts with digits capped at nine (the canonical use), and AIME distribution problems with room capacities.
`,

"balls-boxes-table": String.raw`
## Key forms
- distinct balls into distinct boxes: $k^n$ with no restriction, $\frac{k!}{(k - n)!}$ with at most one per box, and $k!\,S(n, k)$ with no box empty
- identical balls into distinct boxes: $\dbinom{n + k - 1}{k - 1}$ with no restriction, $\dbinom kn$ with at most one per box, and $\dbinom{n - 1}{k - 1}$ with no box empty
- distinct balls into identical boxes: $\alt{\sum_{j=1}^{k}S(n, j)}{S(n, 1) + S(n, 2) + \cdots + S(n, k)}$ with no restriction, $1$ if $n \le k$ (and $0$ otherwise) with at most one per box, and $S(n, k)$ with no box empty
- identical balls into identical boxes: $p_{\le k}(n)$ with no restriction, $1$ if $n \le k$ (and $0$ otherwise) with at most one per box, and $p_k(n)$ with no box empty, the partitions of $n$ into at most $k$ parts and into exactly $k$ parts

## Conditions
Two yes-or-no questions and one three-way choice pick the cell: whether the balls are distinguishable, whether the boxes are, and what is required of the boxes (no restriction, at most one ball per box, or no box empty). The same $n$ balls and $k$ boxes give twelve different counts.

## Why it works
Each row of the table is a different bijection, and the four cases differ only in what "the same distribution" means.

Distinct balls into distinct boxes is a free choice per ball, giving $k^n$. Requiring no empty box makes it a surjection, counted by inclusion-exclusion over the boxes left unused, and requiring at most one ball per box makes it an injection, the falling factorial $k(k - 1)\cdots(k - n + 1)$.

Identical balls into distinct boxes is [[stars-and-bars|stars and bars]]: every arrangement of $n$ stars and $k - 1$ bars is exactly one distribution. With every box nonempty, one ball goes into each box first and the remaining $n - k$ are distributed freely, giving $\binom{n-1}{k-1}$. With at most one per box, only the occupied boxes are chosen, $\binom kn$.

Unlabeled boxes mean partitioning the balls into groups with no order among the groups: for distinct balls, the Stirling number $S(n, k)$. Gluing labels onto the boxes in $k!$ ways gives the surjection count $k!\,S(n, k)$.

With nothing labeled, a distribution is a way to write $n$ as a sum of positive parts, an integer partition, which has no elementary product formula like stars and bars; partitions are counted by a recurrence, a generating function or a short table instead.

## Useful observations
- Two yes-or-no questions are answered before a single number is written: are the balls distinguishable, and are the boxes? A third picks the column: no restriction, at most one ball per box, or every box nonempty? Confusing identical with distinct is the most common counting mistake there is.
- A per-box minimum $m_i$ is handled by handing out the minimums first and distributing the rest freely, the substitution $x_i \mapsto x_i - m_i$. For $20$ identical balls into $4$ distinct boxes with each box at least $3$: place $3$ in each box and distribute the remaining $8$ freely, $\binom{11}{3} = 165$.
- An upper cap $c$ needs inclusion-exclusion: all distributions, minus those where some box overflows (that box is given $c + 1$ balls first), alternating signs. For $9$ balls into $3$ boxes each holding at most $4$: $\binom{11}{2} - 3\binom62 = 55 - 45 = 10$, the two-overflow term being impossible.
- When both bounds apply, the minimum substitution comes first, which also shifts the cap. For $12$ balls into $3$ boxes each between $2$ and $5$, $y_i = x_i - 2$ gives $y_1 + y_2 + y_3 = 6$ with each $y_i \le 3$, so $\binom82 - 3\binom42 = 28 - 18 = 10$.
- If the box sizes are fixed in advance, none of the table applies: putting exactly $n_1, \ldots, n_k$ distinct balls into distinct boxes is the multinomial coefficient.

## Applications
Distributing candies, people, or objects into bags, teams, or boxes under every labeling convention.

## Contest profile
The two-question checklist comes first. The AMC and AIME sample every cell of the table: identical candies into distinct bags for stars and bars, distinct people into identical teams for Stirling numbers, coin and score totals for partitions. They love bolting a minimum or a cap on top, which the substitution and inclusion-exclusion recipes clear away.
`,

"pie": String.raw`
## When to use
"How many integers up to $1{,}000$ are divisible by none of $2$, $3$ and $5$", "how many seatings leave nobody in their own seat", "how many functions are onto": counts of objects that avoid several properties, where each property and each overlap of properties is easy to count. It often follows complementary counting, which turns "at least one" into "none".

If the properties can never hold together, plain addition is enough, and if the overlaps are hard to count, casework on how many properties hold may be shorter.

## How
1. Name the bad properties $A_1, \ldots, A_n$.
2. Count the objects with each property, each pair of properties, each triple, and so on.
3. Combine these with alternating signs to get the number with at least one bad property.
4. Subtract from the total to get the number with none.
5. When every intersection of $j$ properties has the same size $N_j$, use the symmetric form $\binom n1 N_1 - \binom n2 N_2 + \binom n3 N_3 - \cdots$.

Integers from $1$ to $100$ divisible by none of $2$, $3$, $5$: the multiples number $50 + 33 + 20 = 103$, the multiples of $6$, $10$, $15$ number $16 + 10 + 6 = 32$, and the multiples of $30$ number $3$. So $103 - 32 + 3 = 74$ are divisible by at least one of them, and $100 - 74 = 26$ by none.

## Why it works
An object with exactly $t \ge 1$ of the bad properties is counted $\binom t1$ times among the singles, $\binom t2$ times among the pairs, and so on, so the alternating sum counts it $\binom t1 - \binom t2 + \cdots \pm \binom tt = 1$ time, since $(1 - 1)^t = 0$. Objects with none of the properties are not counted at all. The Principle of Inclusion-Exclusion card proves the formula in full; the method's work is choosing properties whose intersections are easy to count.

{{figure:venn-2-3-5}}

## Formulas it uses
- [[inclusion-exclusion]]: the formula itself, $|A_1 \cup \cdots \cup A_n| = \sum |A_i| - \sum |A_i \cap A_j| + \cdots$, and its symmetric form.
- [[permutations-combinations]]: the sizes of the intersections, usually simple products such as $(n - j)!$ for arrangements that fix $j$ chosen items.

## Common traps
- Choosing properties whose intersections are hard to count; rephrase until each intersection is a product or a floor.
- Stopping after the pairs when triple overlaps are possible.
- Using the symmetric form when the intersections of one order do not all have the same size.

## Contest profile
Usually the counting engine of an AIME problem, set up after complementary counting turns the question into avoiding several properties.
`,

"derangements": String.raw`
## Key forms
- $\alt{D_n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}}{D_n = n!\left(1 - \frac1{1!} + \frac1{2!} - \cdots + \frac{(-1)^n}{n!}\right)}$ and $D_n = \left[\frac{n!}{e}\right]$, the nearest integer — the permutations of $n$ objects with no fixed point
- $D_n = (n - 1)(D_{n-1} + D_{n-2})$ and $D_n = nD_{n-1} + (-1)^n$ — the recurrences
- the first values are $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$, and $D_6 = 265$, worth knowing by heart because small cases come up directly
- $\dbinom nk D_{n-k}$ — the permutations with exactly $k$ fixed points

## Conditions
A derangement moves every object. As $n$ grows the probability that a random permutation is a derangement tends to $\frac1e$, and is already within $\frac{1}{(n+1)!}$ of it for the nearest-integer formula.

## Why it works
[[pie|Inclusion-exclusion]] over the events "object $i$ stays fixed" gives $D_n = \sum_j (-1)^j\binom nj(n - j)! = n!\sum_j \frac{(-1)^j}{j!}$, the truncated series of $e^{-1}$. The tail of that alternating series is less than its first term, so $\left\lvert\frac{D_n}{n!} - \frac1e\right\rvert \lt \frac1{(n + 1)!}$, and $\left\lvert D_n - \frac{n!}e\right\rvert \lt \frac1{n + 1} \le \frac12$, which is the nearest-integer form.

The recurrence $D_n = (n - 1)(D_{n-1} + D_{n-2})$ conditions on where object $1$ goes: to one of $n - 1$ positions $j$, and then either object $j$ goes to position $1$, leaving a derangement of the other $n - 2$, or it does not, leaving a derangement of $n - 1$ objects with $j$ playing the role of $1$.

The other recurrence comes from the sum: $n$ times $D_{n-1} = (n - 1)!\sum_{j \le n-1}\frac{(-1)^j}{j!}$ gives every term of $D_n$ except the last, which is $(-1)^n$. Starting from $D_1 = 0$ and $D_2 = 1$ it gives $2, 9, 44, 265$.

## Useful observations
- The setup is recognized as "no object in its own place": hats returned to the wrong owners, letters in wrong envelopes, a permutation with no fixed point.
- The nearest-integer formula is the fastest route for a specific $n$: compute $\frac{n!}{e}$ and round. It is not an approximation but exact, which makes it safe under time pressure.
- The recurrence is the one to use when the problem is a derangement variant, since its derivation adapts to modified conditions in a way the closed form does not.
- For "exactly $k$ fixed points", the $k$ fixed objects are chosen and the rest deranged, giving $\binom nkD_{n-k}$.

## Applications
Hat checks, mismatched letters and envelopes, seatings in which nobody takes their own seat, and permutations with a prescribed number of fixed points.

## Contest profile
Hat checks, mismatched letters and envelopes, and "no one gets their own" scenarios on AMC and AIME. The exactly-$k$-fixed-points formula is the standard follow-up question.
`,

"catalan-numbers": String.raw`
## Key forms
- $C_n = \frac{1}{n + 1}\dbinom{2n}{n} = \dbinom{2n}{n} - \dbinom{2n}{n + 1}$ — the $n$th Catalan number
- the values worth recognizing on sight are $1, 1, 2, 5, 14, 42, 132, 429, 1430$ for $n = 0$ through $8$, so any guessed count can be checked by hand against the first few
- $\alt{C_{n+1} = \sum_{i=0}^{n} C_iC_{n-i}}{C_{n+1} = C_0C_n + C_1C_{n-1} + \cdots + C_nC_0}$ — the recurrence, from the first return to the diagonal
- balanced parenthesizations of $n$ pairs, monotone lattice paths from $(0, 0)$ to $(n, n)$ staying weakly below the diagonal, triangulations of an $(n + 2)$-gon, and binary trees with $n$ nodes — all counted by $C_n$

## Conditions
The structure is built by nesting or by never letting one running count fall behind another. The number of triangulations is $C_n$ for a convex polygon with $n + 2$ sides.

## Why it works
[[reflection-principle|Reflection principle]]: monotone paths crossing the diagonal biject, by reflecting after the first violation, with paths to a shifted endpoint, giving $\binom{2n}{n} - \binom{2n}{n+1}$. Since $\binom{2n}{n+1} = \frac{n}{n+1}\binom{2n}{n}$, this is $\frac{1}{n+1}\binom{2n}{n}$.

The recurrence $C_{n+1} = \sum C_iC_{n-i}$ conditions on the first return to the diagonal: what happens before the return and after it are independent smaller structures.

The other families satisfy the same recurrence with $C_0 = 1$, so they have the same numbers. In $n + 1$ pairs of parentheses, the first pair encloses $i$ pairs and is followed by $n - i$. A binary tree with $n + 1$ nodes has a root, a left subtree with $i$ nodes and a right one with $n - i$. In an $(n + 3)$-gon, the triangle on a fixed side has its third vertex somewhere that leaves polygons with $i + 2$ and $n - i + 2$ sides.

## Useful observations
- The skill is recognition rather than computation: whenever a structure is built by nesting or by never letting one running count fall behind another, it is Catalan.
- To confirm a guess, the first few values are computed by hand and compared with $1, 1, 2, 5, 14$. That check is faster than finding the bijection and almost always settles it.
- Two derivations are worth keeping. The subtraction form comes from the reflection principle, all paths minus the bad ones. The convolution recurrence comes from splitting at the first return, and it is the one that generalizes when the problem is Catalan-like but not exactly Catalan.

## Applications
Balanced brackets, lattice paths below a diagonal, triangulations, binary trees, and non-crossing pairings.

## Contest profile
The values $1, 2, 5, 14, 42, 132, 429, 1430$ should be recognizable on sight. AIME problems rarely say "Catalan": they describe a non-crossing or non-negative-partial-sum condition and expect the identification.
`,

"ballot-problem": String.raw`
## Key forms
- $\frac{a - b}{a + b}$ — the probability that candidate $A$, with $a$ votes, is strictly ahead throughout a random count against $B$, with $b \lt a$ votes
- $\frac{a - b + 1}{a + 1}$ — the probability that $A$ is never behind, ties allowed
- the boundary case $a = b$ is the Catalan count

## Conditions
Every ordering of the $a + b$ votes is equally likely. The two versions, strictly ahead and never behind, give different answers, and problems exploit the distinction.

## Why it works
Count the orderings in which $A$ is strictly ahead after every vote. Such an ordering must start with an $A$. Among the orderings that start with an $A$, the bad ones are those where the counts tie at some point.

Reflection: in a bad ordering that starts with an $A$, swap every vote up to and including the first tie, $A$ for $B$ and $B$ for $A$. The result starts with a $B$ and ties at the same moment. Conversely every ordering that starts with a $B$ must tie at some point, since $A$ finishes ahead, and swapping up to its first tie undoes the move. So the bad orderings starting with $A$ are exactly as many as the orderings starting with $B$.

A random ordering starts with $B$ with probability $\frac{b}{a + b}$, so the bad orderings have probability $\frac{2b}{a + b}$ in all, those starting with $B$ and the bad ones starting with $A$. The good ones have $1 - \frac{2b}{a + b} = \frac{a - b}{a + b}$.

For "never behind", add one extra vote for $A$ at the front. $A$ is then strictly ahead throughout exactly when the original count is never behind. With $a + 1$ and $b$ votes, the strict probability is $\frac{a + 1 - b}{a + b + 1}$, and every such ordering starts with an $A$, which happens with probability $\frac{a + 1}{a + b + 1}$. Dividing, $\frac{a - b + 1}{a + 1}$. At $a = b$ this is $\frac{1}{a + 1}$, and multiplying by the $\binom{2a}{a}$ orderings gives the Catalan number.

## Useful observations
- The shape is a running-total condition: one count must stay ahead of another throughout a random ordering. Vote counts are the classic dressing, but queues with correct change and lattice paths above a line are the same problem.
- The version asked for has to be checked: "always strictly ahead" gives $\frac{a-b}{a+b}$, while "never behind" gives $\frac{a-b+1}{a+1}$.

## Applications
Vote counting, queues with correct change, and lattice paths staying above a line.

## Contest profile
Vote-counting and queue problems on the AIME; also the engine behind Catalan path counts, the $a = b$ boundary case. Fluency with the reflection principle transfers to many "stay above the line" problems.
`,

"burnsides-lemma": String.raw`
## Key forms
- $\alt{\frac1{|G|}\sum_{g \in G}|\mathrm{Fix}(g)|}{\frac{|\mathrm{Fix}(g_1)| + |\mathrm{Fix}(g_2)| + \cdots + |\mathrm{Fix}(g_{|G|})|}{|G|}}$ — the number of orbits, as the average over the symmetries $g$ of the arrangements each one leaves unchanged
- $|\mathrm{Fix}(g)| = k^{c(g)}$ — with $k$ colors, where $c(g)$ is the number of cycles in which $g$ moves the positions, since every cycle must be a single color
- rotation by $d$ places on a ring of $n$ positions has $\gcd(n, d)$ cycles — the subcount behind every necklace problem
- $\frac{k^6 + 3k^4 + 12k^3 + 8k^2}{24}$ — the colorings of a cube's faces with $k$ colors, up to rotation

## Conditions
$G$ is a finite group of symmetries acting on a finite set of arrangements, and two arrangements count as the same exactly when some element of $G$ carries one to the other.

The group is part of the problem. Rotations alone suit an object held in place, and reflections join the group when flipping the object over gives something indistinguishable, as with a bracelet that can be turned over. Burnside counts orbits only; colorings with a prescribed number of each color need [[polya-enumeration|Pólya enumeration]].

## Why it works
Count the pairs made of a symmetry and a coloring it fixes, in two ways.

Summing over the symmetries gives $\sum_g|\mathrm{Fix}(g)|$. Summing over the colorings instead, each coloring is fixed by exactly $\frac{|G|}{\text{orbit size}}$ symmetries, because the symmetries carrying it to each member of its orbit are equally many. So the colorings in one orbit contribute $$\text{orbit size} \times \frac{|G|}{\text{orbit size}} = |G|$$ pairs between them, whatever the orbit, and the total is $|G|$ times the number of orbits.

A coloring is fixed by $g$ exactly when $g$ never moves a position to one of a different color, that is, when every cycle of $g$ is one color, which gives $|\mathrm{Fix}(g)| = k^{c(g)}$.

{{figure:rotations}}

## Useful observations
- The count is of what each symmetry fixes, never of the colorings themselves, and that is what makes the overcount cancel exactly.
- The sum over the group must be a multiple of $|G|$, so a non-integer average means a miscounted fixed set.
- The cube's $24$ rotations sort by cycle type on the faces. The identity fixes $k^6$; the six quarter turns about face axes fix $k^3$ each; the three half turns about face axes fix $k^4$ each; the eight third turns about vertex axes fix $k^2$ each; the six half turns about edge axes fix $k^3$ each. That sums to $k^6 + 3k^4 + 12k^3 + 8k^2$, and with $k = 2$ the cube has $\frac{64 + 48 + 96 + 32}{24} = 10$ colorings.

## Applications
Necklaces and bracelets, colorings of cubes and other solids, boards and tilings counted up to rotation, and structures counted up to relabeling.

## Contest profile
Split between the AMC 12 and the AIME; it often combines with [[constructive-counting|constructive counting]] of the fixed colorings. AIME usually needs only rotations, while flippable physical objects need the reflections too. The cube's $24$ rotations and their cycle structures are worth working out once in advance.
`,

"stirling-bell": String.raw`
## Key forms
- $S(n, k) = k\,S(n-1, k) + S(n-1, k-1)$ — the number of ways to partition $n$ labeled objects into $k$ nonempty unlabeled groups
- $\alt{B_n = \sum_k S(n, k)}{B_n = S(n, 1) + S(n, 2) + \cdots + S(n, n)}$ — the Bell numbers, all set partitions: $1, 1, 2, 5, 15, 52, 203, \ldots$
- $k!\,S(n, k)$ — the surjections from $n$ objects onto $k$ labeled outputs
- $\alt{B_{n+1} = \sum_k\dbinom nk B_k}{B_{n+1} = \dbinom n0B_0 + \dbinom n1B_1 + \cdots + \dbinom nnB_n}$ — the recurrence for Bell numbers

## Conditions
The objects are labeled and the groups are unlabeled and nonempty. Labeling the groups multiplies by $k!$, and making the objects identical instead gives integer partitions.

## Why it works
The recursion for $S(n, k)$ conditions on element $n$: either it forms its own block, leaving $S(n-1, k-1)$ ways to partition the rest, or it joins one of the $k$ blocks of a partition of the other $n - 1$ elements, in $k\,S(n-1, k)$ ways. Bell numbers sum over all block counts.

A surjection onto $k$ labeled outputs is the same as a partition into $k$ blocks, the preimages of the outputs, together with a choice of which output each block goes to. The blocks are distinct, so there are $k!$ ways to assign them, giving $k!\,S(n, k)$. For example $S(3, 2) = 3$, and the maps from $3$ objects onto $2$ outputs number $2^3 - 2 = 6 = 2! \cdot 3$.

The Bell recurrence comes from the block containing one fixed element of an $(n+1)$-element set. If that block has $j$ other members, chosen in $\binom nj$ ways, the remaining $n - j$ elements are partitioned freely in $B_{n-j}$ ways. Summing over $j$ and writing $k = n - j$, with $\binom nj = \binom nk$, gives $B_{n+1} = \sum_k\binom nk B_k$. For example $B_4 = 1 \cdot 1 + 3 \cdot 1 + 3 \cdot 2 + 1 \cdot 5 = 15$.

## Useful observations
- The recurrence is the practical tool and its derivation says how to adapt it: the last element either joins one of the $k$ existing blocks or forms a block of its own.
- The distinction between labeled and unlabeled decides which count is needed: objects labeled and blocks unlabeled gives $S(n, k)$; labeling the blocks as well multiplies by $k!$ and gives surjections; making the objects identical instead gives integer partitions.
- Bell numbers answer "how many ways to partition into any number of blocks."

## Applications
Partitions of a set into groups, counts of surjections, and "partition $5$ students into study groups" questions.

## Contest profile
Partitioning a group of students into study groups, where the wording decides between a Bell number and a Stirling number, and surjection counts. The labeled versus unlabeled distinction, Stirling versus surjection, is the tested subtlety.
`,


"non-adjacent-selection": String.raw`
## Key forms
- $\dbinom{n - k + 1}{k}$ — the ways to choose $k$ of $n$ objects in a row with no two chosen ones adjacent
- $\frac{n}{n - k}\dbinom{n - k}{k}$ — the same around a circle, where the first and last are also neighbors
- $\dbinom{n - (k - 1)(d - 1)}{k}$ — in a row with chosen objects at least $d$ apart
- $\dbinom nk - \dbinom{n - k + 1}{k}$ — at least two chosen ones adjacent, by complement

## Conditions
The objects are in a line or around a circle and are distinguishable by position. The formulas need $n - k + 1 \ge k$ for a row and $n \ge 2k$ for a circle, otherwise the count is $0$.

## Why it works
Putting the chosen objects into different gaps between the unchosen ones is exactly the same as choosing a set with no two neighbors.

In a row, the $n - k$ unchosen objects leave $n - k + 1$ gaps: one between each neighboring pair and one at each end. Putting each chosen object into a different gap guarantees an unchosen object between any two chosen ones, and every non-adjacent choice arises this way from exactly one set of gaps. So there are $\binom{n - k + 1}{k}$.

{{figure:gaps}}

For a circle, split on whether a fixed object, say object $1$, is chosen. If it is, its two neighbors are not, and the other $k - 1$ come from a row of $n - 3$, giving $\binom{n - k - 1}{k - 1}$. If it is not, the rest form a row of $n - 1$, giving $\binom{n - k}{k}$. Since $\binom{n - k - 1}{k - 1} = \frac{k}{n - k}\binom{n - k}{k}$, the two cases add up to $\frac{n}{n - k}\binom{n - k}{k}$.

## Useful observations
- The condition is not attacked directly: the unchosen objects are laid out first and the gaps chosen. For $3$ chairs of $8$ in a row, the $5$ unchosen chairs leave $6$ gaps, so there are $\binom63 = 20$ ways.
- For "at least $d$ apart" rather than merely not adjacent, $d - 1$ spacers go into each inner gap first.
- The circular formula is the one to know by heart, since deriving it under time pressure invites an off-by-one error.

## Applications
Seats with no two neighbors taken, lamps with no two adjacent lit, committees with no two neighbors, and strings with no two adjacent ones.

## Contest profile
Almost never alone; the count often becomes a [[basic-probability|probability]] by dividing by $\binom nk$.
`,

"partitions": String.raw`
## Key forms
- $p(n)$: $1, 2, 3, 5, 7, 11, 15, 22, 30, 42, \ldots$ for $n = 1, 2, \ldots$ — the number of partitions of $n$, ways of writing $n$ as a sum of positive integers when order does not matter
- $2^{n-1}$ — the number of compositions of $n$, where order does count
- $\dbinom{n - 1}{k - 1}$ — the compositions of $n$ into exactly $k$ parts
- partitions of $n$ into at most $k$ parts $=$ partitions of $n$ with every part at most $k$ — by reflecting the Ferrers diagram
- partitions into odd parts $=$ partitions into distinct parts — Euler's Theorem
- $\alt{\prod_{k \ge 1}\frac1{1 - x^k}}{\frac{1}{(1-x)(1-x^2)(1-x^3)\cdots}}$ — the generating function that counts all partitions

## Conditions
The parts are positive integers. Partitions ignore order and compositions do not, and the two counts are very different, so which one a problem asks for is the first thing to decide.

## Why it works
Compositions are easy because order makes every choice independent. Write $n$ as $n$ ones in a row; a composition is a choice, at each of the $n - 1$ gaps, of whether to break there, so there are $2^{n-1}$. Exactly $k$ parts means exactly $k - 1$ breaks, chosen in $\binom{n - 1}{k - 1}$ ways.

Partitions ignore order, which destroys that independence, so there is no elementary stars-and-bars count; exact values come from recurrences and generating functions. What they have instead is a picture, the Ferrers diagram, with one row of dots for each part, longest first. Reflecting it across its diagonal swaps rows and columns, so it matches the partitions with at most $k$ parts with the partitions whose parts are at most $k$.

{{figure:conjugate}}

Euler's Theorem comes from splitting parts. An odd part repeated $m$ times regroups, by writing $m$ in binary, into distinct parts, and every distinct part is an odd number times a power of $2$, so the process runs backwards and the two kinds of partitions are equally many.

In the generating function, the factor $\frac1{1 - x^k} = 1 + x^k + x^{2k} + \cdots$ chooses how many parts equal $k$. Multiplying the factors and collecting $x^n$ counts each choice of multiplicities with total $n$ once, which is one partition.

## Useful observations
- For small $n$, partitions are listed in decreasing order of the largest part to avoid repeats.
- With a restriction on the parts, the generating function is used with factors dropped: leaving out the factor for $x^k$ forbids the part $k$. Conjugation turns a hard restriction into an easy one, since at most $k$ parts is the same count as parts at most $k$.
- Compositions turn up in disguise as the halves of a palindrome or the jump sequences of a frog.

## Applications
Counting sums with or without order, partitions under a parity or size restriction, and compositions in disguise.

## Contest profile
Rare, on the AIME and the AMC 12, and never the whole solution. Typical uses count compositions in disguise and partitions under a parity or size restriction, alongside [[stars-and-bars|stars and bars]] and [[casework-method|casework]].
`,

"surjections": String.raw`
## Key forms
- $\alt{\sum_{i=0}^{k} (-1)^i \dbinom{k}{i} (k - i)^n}{k^n - \dbinom k1 (k-1)^n + \dbinom k2 (k-2)^n - \cdots}$ — the number of functions from $n$ inputs onto $k$ outputs, with every output used
- $k!\,S(n, k)$ — the same count, as a partition of the inputs into $k$ nonempty blocks followed by an assignment of the blocks to the outputs
- $2^n - 2$ for $k = 2$, and $3^n - 3 \cdot 2^n + 3$ for $k = 3$ — the small cases that come up most
- $k^n = \alt{\sum_j \dbinom kj \operatorname{surj}(n, j)}{\dbinom k1 \operatorname{surj}(n, 1) + \dbinom k2 \operatorname{surj}(n, 2) + \cdots}$ — every function is a surjection onto exactly the outputs it uses

## Conditions
The inputs and the outputs are distinguishable. There are no surjections when $n \lt k$, and for $n = k$ they are the $k!$ bijections.

## Why it works
Counting the functions that miss no output is a job for [[pie|inclusion–exclusion]] over the set of outputs that are missed.

Start with all $k^n$ functions. For each output, the functions that avoid it number $(k-1)^n$, so subtract $\binom k1 (k-1)^n$. A function missing two outputs has been subtracted twice, so add back $\binom k2 (k-2)^n$, and so on, alternating until every overlap is corrected. That is $\sum_{j=0}^{k}(-1)^j\binom kj(k-j)^n$.

For the second form, a surjection splits the $n$ inputs into $k$ nonempty groups, one for each output. The number of ways to split is the Stirling number of the second kind $S(n, k)$, and matching the groups to the $k$ labeled outputs can be done in $k!$ ways.

## Useful observations
- No product formula exists, because requiring every output to be used destroys the independence between inputs. That is why this needs inclusion–exclusion while counting plain functions does not.
- The Stirling form is often faster when $k$ is small, since it separates "how are the inputs grouped" from "which output does each group take".
- It is the entry in [[balls-boxes-table|the twelvefold way]] for distinguishable balls into distinguishable boxes with none empty.
- Classifying every function by the outputs it uses gives $k^n = \sum_j \binom kj \operatorname{surj}(n, j)$, a check on the numbers: for $n = 3$ and $k = 2$, $8 = 0 + 2 \cdot 1 + 1 \cdot 6$.

## Applications
Mailboxes that each get at least one letter, colorings that use every color, tasks assigned so that no worker is idle, and groups that must all be nonempty.

## Contest profile
Mailboxes that must each receive a letter, colorings in which every color is used, and groups that may not be left empty are all recurring AMC and AIME shapes. The formula plus fluency with the small cases handles essentially all of them.
`,

"permutation-cycle-structure": String.raw`
## Key forms
- $\operatorname{ord}(f) = \operatorname{lcm}$ of the cycle lengths — so $f^{\,k} = \mathrm{id}$ exactly when every cycle length divides $k$, which turns a condition on the function into a condition on a partition of $n$
- $\alt{\frac{n!}{\prod_c c^{m_c} m_c!}}{\frac{n!}{1^{m_1}m_1!\cdot 2^{m_2}m_2!\cdots}}$ permutations have $m_c$ cycles of each length $c$ — divide by $c$ per cycle, since a cycle can be written starting anywhere, and by $m_c!$ because equal-length cycles are interchangeable
- $f = f^{-1}$ means every cycle has length $1$ or $2$ — an involution, the $k = 2$ case, counted by $\alt{\sum_j \binom{n}{2j}(2j-1)!!}{1+\binom n2\cdot 1+\binom n4\cdot 3+\binom n6\cdot 15+\cdots}$
- the sign of a permutation with $c$ cycles is $(-1)^{n - c}$; every swap of two elements flips it, so a permutation is a product of only an even or only an odd number of swaps, and it is even exactly when it has an even number of cycles of even length
- a single $c$-cycle on a chosen set of $c$ elements can be written $(c-1)!$ ways — the [[circular-permutations|circular arrangement]] count, which is where the $c^{m_c}$ comes from

## Conditions
$f$ is a bijection of a finite set to itself. A function that is not one-to-one has no cycle decomposition of this kind, because its orbits can run into a cycle from outside. Fixed points are cycles of length $1$ and take part in the $\operatorname{lcm}$ without changing it.

## Why it works
Following an element must lead back to it, and the loops that result do not interact.

Start at $x$ and iterate. The set is finite, so some value repeats, say $f^{\,i}(x) = f^{\,j}(x)$ with $i \lt j$ and $i$ as small as possible. If $i$ were positive, $f$ being one-to-one would give the earlier repeat $f^{\,i-1}(x) = f^{\,j-1}(x)$, so $i = 0$ and the first repeat is $x$ itself. The orbit closes into a cycle, and repeating on what is left splits the whole set into disjoint cycles.

{{figure:cycles}}

Applying $f$ turns every cycle one step. A cycle of length $c$ is back in place after exactly the multiples of $c$ steps, so all of them are back at once after a common multiple of the lengths. The first such time is the $\operatorname{lcm}$, and $f^{\,k} = \mathrm{id}$ exactly when every length divides $k$.

The sign is well defined because one swap changes the number of cycles by exactly one. Follow $f$ by the swap of $a$ and $b$. If $a$ and $b$ lie in the same cycle, that cycle splits into two, one through $a$ and one through $b$; if they lie in different cycles, the two cycles join into one. Either way $c$ moves by $1$, so $(-1)^{n - c}$ changes sign.

The identity has $c = n$ and sign $+1$, so a product of $k$ swaps has sign $(-1)^k$, and two ways of writing the same permutation as swaps have numbers of swaps of the same parity. A $c$-cycle is $c - 1$ swaps, which gives the rule by even cycles.

The counting formula comes from writing permutations down. List the $n$ elements in a row, in $n!$ ways, and cut the row into consecutive blocks of the chosen lengths, each block a cycle. A $c$-cycle is written $c$ times, once for each starting point, and equal-length cycles can be listed in any of $m_c!$ orders, so dividing by $\prod_c c^{m_c} m_c!$ counts each permutation once.

## Useful observations
- A condition on an iterate becomes a list of allowed cycle lengths at once: $$f^{\,k}(x) = x \text{ for every } x \iff \text{every cycle length divides } k.$$ The count is then a sum over the partitions of $n$ into allowed parts, each type counted by the formula.
- The largest order of a permutation of $n$ elements is the largest $\operatorname{lcm}$ of a partition of $n$; for $n = 8$ it is $15$, from $3 + 5$.
- The sign is an invariant for swapping puzzles. In the $15$-puzzle every move swaps the blank with a neighbor, and the blank changes color on a checkerboard each time, so a position with the blank back in its corner was reached by an even number of swaps: the tiles $14$ and $15$ alone exchanged, an odd permutation, can never be reached.
- Moving $k$ places at a time around $n$ positions splits them into $\gcd(n, k)$ cycles, each of length $\frac{n}{\gcd(n, k)}$. A position returns after $m$ steps exactly when $n$ divides $mk$, which first happens at $m = \frac{n}{\gcd(n, k)}$.

## Applications
Repeated application of a function or a shuffle, the order of a permutation, which arrangements a set of allowed swaps can reach, handshake rings and other arrangements that are cycle structures in disguise, and stepping around a ring of points.

## Contest profile
An AIME topic, never the whole solution, and it usually finishes with [[casework-method|casework]] over cycle types. The standard shape counts the functions whose repeated application returns every element to itself, where the allowed cycle lengths are the divisors of the number of applications.

Variations forbid every cycle shorter than some length or ask about stepping around a ring. At olympiad level the sign is the standard invariant for questions about which arrangements a set of swaps or moves can reach. [[derangements|Derangements]] ask about fixed points instead, [[burnsides-lemma|Burnside's Lemma]] averages over cycle structure, and counting by the number of cycles rather than their lengths is [[stirling-first-kind|Stirling numbers of the first kind]].
`,

"stirling-first-kind": String.raw`
## Key forms
- $c(n, k)$ counts the permutations of $n$ elements with exactly $k$ cycles
- $c(n, k) = (n - 1)\,c(n-1, k) + c(n-1, k-1)$
- $\alt{x(x + 1)\cdots(x + n - 1) = \sum_k c(n, k)\,x^k}{x(x+1)(x+2)\cdots(x+n-1) = c(n,1)x + c(n,2)x^2 + \cdots + c(n,n)x^n}$
- the row sums are $n!$, and the chance that a random permutation is one single cycle is $\frac1n$

## Conditions
These are the unsigned numbers; the signed ones come from the falling factorial. They are different from the Stirling numbers of the second kind, which count set partitions.

## Why it works
Permutations decompose uniquely into disjoint cycles, and $c(n, k)$ counts those with exactly $k$ cycles. For the recursion, element $n$ either forms a cycle by itself, giving $c(n-1, k-1)$, or is inserted after one of the $n - 1$ existing elements inside the cycles, giving $(n - 1)\,c(n-1, k)$.

For the rising factorial, multiply $\sum_k c(n-1, k)x^k$ by $x + (n - 1)$: the coefficient of $x^k$ becomes $c(n-1, k-1) + (n - 1)c(n-1, k)$, the same recursion with the same start, so the coefficients are $c(n, k)$. Setting $x = 1$ gives the row sum $n!$, and $c(n, 1) = (n - 1)!$, the number of single cycles, is $\frac1n$ of all permutations.

## Useful observations
- There are two readings: algebraically, the coefficients when a rising factorial is expanded into powers; combinatorially, permutations counted by cycle number.
- The recursion follows the same last-element argument as the second-kind numbers, with multiplier $n - 1$ in place of $k$.
- The row sum $n!$ is the quickest check on a computed row.

## Applications
Cycle-structure problems such as dance circles and function-iteration orbits, and probabilities about the cycles of a random permutation.

## Contest profile
Cycle-structure counts and random-permutation probability questions.
`,

"necklace-formula": String.raw`
## Key forms
- $\alt{\frac1n\sum_{d \mid n}\varphi(d)\,k^{n/d}}{\frac{\varphi(d_1)k^{n/d_1} + \varphi(d_2)k^{n/d_2} + \cdots}{n}}$ over the divisors $d_i$ of $n$ — the number of colorings of $n$ beads in a ring with $k$ colors, up to rotation
- rotation by $j$ positions has $\gcd(n, j)$ cycles, so it fixes $k^{\gcd(n, j)}$ colorings
- for prime $n = p$ the count is $\frac{k^p + (p - 1)k}{p}$, which is an integer, so $p \mid k^p - k$

## Conditions
Rotations alone are the symmetries. If flips also count as the same arrangement, the group is dihedral and reflection terms are added: $n$ of them, with the count depending on whether $n$ is odd or even.

## Why it works
This is Burnside's Lemma for the cyclic group of rotations. Rotation by $j$ positions splits the $n$ beads into $\gcd(n, j)$ cycles, each of which must be one color to be fixed, so it fixes $k^{\gcd(n, j)}$ colorings.

Group the rotations by $g = \gcd(n, j)$. The number of $j \in \{0, \ldots, n - 1\}$ with $\gcd(n, j) = g$ is $\varphi(n/g)$. Writing $d = n/g$, the average over the $n$ rotations is $\frac1n\sum_{d \mid n}\varphi(d)k^{n/d}$.

For $n = p$ prime, the identity rotation fixes $k^p$ and each of the other $p - 1$ rotations fixes $k$, so the count is $\frac{k^p + (p - 1)k}{p}$. A count of orbits is an integer, so $p \mid k^p - k$, which is [[fermats-little-theorem|Fermat's Little Theorem]].

## Useful observations
- The grouping by order is what makes the sum short; for a specific small $n$ it is often faster to list the rotations directly.
- If flips count too, the reflection terms depend on the parity of $n$, since the axes pass through beads or between them.

## Applications
Circular binary strings up to rotation, bead necklaces, and "distinguishable up to rotation" counts.

## Contest profile
Circular strings and bead necklaces up to rotation. The prime-length case doubles as a proof of Fermat's Little Theorem.
`,


"basic-probability": String.raw`
## Key forms
- $P(A) = \frac{\#\text{favorable}}{\#\text{total}}$ — when every outcome is equally likely
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ — "$A$ or $B$": add, then remove the overlap counted twice
- $P(\text{not } A) = 1 - P(A)$ — the complement
- $P(A \cap B) = P(A)\,P(B)$ — for independent events only

## Conditions
Only favorable over total needs the outcomes to be equally likely; when they are not, rebuild the sample space from a finer list that is, or work with the probabilities directly. The union and complement rules hold for any probabilities, a biased coin included. The product rule needs the events to be independent.

## Why it works
If all the outcomes are equally likely, each one holds the same share of the total probability, so an event's probability is just how many shares it holds.

Suppose there are $N$ equally likely outcomes. Their probabilities add up to $1$ and are all the same, so each one is $\frac1N$. An event made of $k$ of them therefore has probability $k \cdot \frac1N = \frac kN$, which is favorable over total.

The union rule is a counting fact divided by $N$. Counting the outcomes in $A$ and then the outcomes in $B$ counts every outcome in both of them twice, so $|A \cup B| = |A| + |B| - |A \cap B|$, and dividing by $N$ gives the rule. With three or more events the same correction becomes [[pie|inclusion-exclusion]]. The complement rule is the special case where $A$ and "not $A$" never overlap and together cover every outcome, so their probabilities add to $1$.

When the outcomes are not equally likely, favorable over total does not apply. The sums $2, 3, \ldots, 12$ of two dice are eleven outcomes, but a sum of $7$ happens six ways and a sum of $2$ only one, so they do not share the probability equally. The fix is to go back to a finer list that is equally likely, here the $36$ ordered pairs, and count there.

## Useful observations
- Choosing the sample space so that a single count answers the question is most of the work; the union rule handles "or" and the complement handles "at least one".
- The complement is almost always shorter, because "none" factors into independent choices while "at least one" does not.
- Probabilities multiply only for independent events. Draws without replacement are dependent, so either condition step by step or count the favorable and total selections directly with binomial coefficients.
- Odds of $a$ to $b$ in favor of an event mean a probability of $\frac{a}{a + b}$, and odds of $a$ to $b$ against it mean $\frac{b}{a + b}$.

## Applications
Any problem that is two counts divided: dice, cards, selections, random numbers from a range, and geometric probability once the "count" becomes a measure.

## Contest profile
The frame around most probability problems rather than the step that solves them; the partner that does the work is almost always a counting technique, usually [[casework-method|casework]] or [[constructive-counting|constructive counting]], because once the outcomes are equally likely the whole problem is two counts. The recurring trap on the AMC and AIME is a sample space that looks uniform and is not.
`,

"conditional-probability": String.raw`
## Key forms
- $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ — the probability of $A$ once $B$ is known to have happened
- $P(A \cap B) = P(B)\,P(A \mid B)$ — multiply along a sequence of dependent steps
- turning the condition around is Bayes' Theorem, on its own card
- $A$ and $B$ are independent exactly when $P(A \mid B) = P(A)$, that is $P(A \cap B) = P(A)\,P(B)$

## Conditions
$P(B) > 0$. With equally likely outcomes, $P(A \mid B)$ is a count of $A \cap B$ over a count of $B$.

## Why it works
Once $B$ is known to have happened, the outcomes outside $B$ are impossible and the ones inside keep their relative likelihoods, so conditioning means restricting to $B$ and rescaling.

With equally likely outcomes this is plain counting. If $B$ has $|B|$ outcomes and $|A \cap B|$ of them are in $A$, then among the outcomes still possible a fraction $\frac{|A \cap B|}{|B|}$ lie in $A$. Dividing the top and bottom by the size of the whole space turns this into $\frac{P(A \cap B)}{P(B)}$. 

The same ratio is taken as the definition when outcomes are not equally likely, because it is the only rescaling that keeps the outcomes of $B$ in their original proportions and makes their total $1$.

{{figure:dice}}

Bayes' Theorem is the definition used twice. Both $P(A \mid B)\,P(B)$ and $P(B \mid A)\,P(A)$ equal $P(A \cap B)$, so they equal each other, and dividing by $P(B)$ gives the reversed form. That is how a conditional probability is reversed, and Bayes' Theorem has its own card.

## Useful observations
- $P(A \mid B)$ reads as "throw away every outcome outside $B$, then measure $A$ within what remains", which handles most problems without any formula.
- The product form is what runs forward: a sequence of dependent choices multiplies as $P(\text{first}) \cdot P(\text{second} \mid \text{first}) \cdots$, which is how draws without replacement are computed step by step. Drawing two red balls from $3$ red and $2$ blue happens with probability $\frac35 \cdot \frac24 = \frac{3}{10}$.
- $P(A \mid B)$ and $P(B \mid A)$ are different numbers, and confusing them is the error Bayes' Theorem exists to correct.
- Independence is a claim to check, not to assume from the story: checking $P(A \cap B) = P(A)\,P(B)$ is evidence, while "the draws feel unrelated" is not.
- The classic trap is which space the condition defines. For two children, "at least one is a boy" leaves three equally likely cases and makes two boys $\frac13$, while "the older one is a boy" leaves two cases and makes it $\frac12$.

## Applications
Draws without replacement, probabilities given partial information, and reversing a condition.

## Contest profile
The condition defines the restricted space, then [[casework-method|casework]] or [[constructive-counting|a direct count]] measures it, and some problems reverse the condition. Almost never alone, and most often on the AIME.
`,

"binomial-probability": String.raw`
## Key forms
- $\dbinom nk p^k(1 - p)^{n - k}$ — the probability of exactly $k$ successes in $n$ independent trials, each succeeding with probability $p$
- $\alt{\sum_{j=k}^{n}\dbinom nj p^j(1 - p)^{n - j}}{\dbinom nk p^k(1 - p)^{n-k} + \cdots + p^n}$ — the probability of at least $k$ successes
- $1 - (1 - p)^n$ — the probability of at least one success
- $np$ and $np(1 - p)$ — the expected number of successes and its variance

## Conditions
The trials are independent, their number is fixed in advance, and $p$ is the same every time. If one fails, the model is wrong: drawing without replacement is hypergeometric, and waiting for the first success is [[geometric-distribution|geometric]].

## Why it works
One particular sequence of outcomes with $k$ successes has probability $p^k(1 - p)^{n - k}$, and $\binom nk$ different sequences have that many successes.

Because the trials are independent, the probability of a particular sequence, such as success, failure, success, failure, is the product $p \cdot (1 - p) \cdot p \cdot (1 - p)$. Every sequence with exactly $k$ successes has the same product, $p^k(1 - p)^{n - k}$, whatever the order. Such a sequence is fixed by which $k$ of the $n$ positions hold the successes, so there are $\binom nk$ of them, and their probabilities add.

{{figure:sequences}}

The count of successes is a sum of $n$ indicators, one per trial, each with mean $p$ and variance $p - p^2 = p(1 - p)$. Means always add, and variances add because the trials are independent, giving $np$ and $np(1 - p)$.

## Useful observations
- "At least $k$" questions are the terms from $k$ upward added, or $1$ minus the shorter tail. "At least one" is always $1 - (1 - p)^n$.
- Expected counts need no sum at all, since [[expected-value|linearity]] gives $np$ directly: $4$ fair flips average $2$ heads, while exactly $2$ heads has probability $\binom42 \cdot \frac1{16} = \frac38$.

## Applications
Repeated coin flips, dice rolls, and any fixed number of identical independent attempts; exact counts, at-least counts, and the expected number of successes.

## Contest profile
Spread across the AMC and the AIME, the whole solution about as often as not; harder versions add [[symmetry-probability|symmetry]], a [[generating-function-method|generating function]], or a [[bijection-method|bijection]]. AMC uses the plain formula on coins and dice, and AIME variants weight the coin, compare two binomial probabilities, or condition on the outcome.
`,

"expected-value": String.raw`
## Key forms
- $E[X] = \alt{\sum_i x_ip_i}{x_1p_1 + x_2p_2 + \cdots + x_np_n}$ — each possible value times its probability
- $E[X + Y] = E[X] + E[Y]$ — linearity, for any random quantities whether or not they are independent
- $E[aX + b] = aE[X] + b$
- a count of events is a sum of indicators, and $E[\text{indicator}] = P(\text{event})$

## Conditions
Linearity needs no independence at all. Multiplying expectations, $E[XY] = E[X]E[Y]$, does need independence.

## Why it works
Expectation is a weighted average, and a weighted average of a sum is the sum of the weighted averages, whatever the relationship between the terms.

Over a finite sample space whose outcomes $\omega$ have probabilities $p(\omega)$, $E[X] = \sum_\omega X(\omega)\,p(\omega)$. Splitting the sum gives $E[X + Y] = \sum_\omega \bigl(X(\omega) + Y(\omega)\bigr)p(\omega) = E[X] + E[Y]$. Independence never enters, because nothing about how $X$ and $Y$ relate was used. The same step gives $E[aX + b] = aE[X] + b$.

The table shows it for three coin flips: averaging the row totals gives the same answer as averaging each column and adding.

{{figure:flips}}

## Useful observations
- For an expected number of something, the count is written as a sum of indicators, one for each place the thing could happen, each equal to $1$ if it happens and $0$ if not; each indicator's expected value is the probability of its event, so the answer is a sum of probabilities and the distribution of the total is never needed.
- The number of fixed points of a random permutation of $n$ items has each position contributing $\frac1n$, so the expected number is $n \cdot \frac1n = 1$, even though the events are far from independent.
- $E[X] = \sum x_ip_i$ is computed directly only when the distribution is short. For a long or infinite range, use indicators or the [[tail-sum-expectation|tail-sum formula]]; for a process that moves between states, use [[states-recursion-prob|first-step analysis]].

## Applications
Expected counts and totals, games and processes, and probabilities of events through indicators.

## Contest profile
AIME expected-value problems are almost always linearity of indicators in disguise, and recognizing a count as a sum of indicators replaces heavy [[casework-method|casework]] with a one-line sum.
`,

"geometric-distribution": String.raw`
## Key forms
- $E[\text{trials until the first success}] = \frac1p$ — and the first success is on trial $k$ with probability $(1 - p)^{k-1}p$
- $\frac{1 - p}{p}$ — the expected number of failures before the first success
- $E[\text{trials until the } r\text{th success}] = \frac rp$, with the $r$th success on trial $k$ with probability $\dbinom{k - 1}{r - 1}p^r(1 - p)^{k - r}$; the expected number of failures before it is $\frac{r(1 - p)}{p}$ — waiting for the $r$th success (the negative binomial)
- $\alt{E[\text{collect all } n \text{ types}] = nH_n = n\sum_{k=1}^{n}\frac1k}{E[\text{collect all } n \text{ types}] = n\left(1 + \frac12 + \cdots + \frac1n\right)}$ — the coupon collector

## Conditions
The trials are independent with the same success probability $p$. "Trials until the first success" includes the successful trial; "failures before the first success" excludes it.

## Why it works
Self-similarity: after one failure the situation resets, so $E = 1 + (1 - p)E$, giving $E = \frac1p$. The series view sums $\sum kp(1 - p)^{k-1}$, an arithmetico-geometric sum whose terms are the distribution itself.

The coupon collector is a sum of geometric waits. Once $k$ distinct types are held, the chance the next draw is new is $\frac{n - k}{n}$, so that stage takes $\frac{n}{n - k}$ on average; adding the stages gives $nH_n$.

Waiting for the $r$th success is $r$ first-success waits in a row: after each success the trials start fresh, so the total is a sum of $r$ independent waits of mean $\frac1p$, which gives $\frac rp$. For the distribution, the $r$th success falls on trial $k$ exactly when trial $k$ succeeds and the first $k - 1$ trials hold $r - 1$ successes, in any of $\binom{k-1}{r-1}$ positions. Counting failures instead of trials subtracts the $r$ successes: $\frac rp - r = \frac{r(1 - p)}{p}$. A fair coin needs $4$ flips on average for $2$ heads, $2$ of them tails.

## Useful observations
- The self-similar equation is set up rather than a series summed: after one trial the process has either succeeded or is back where it started.
- The same conditioning handles variants the closed form does not cover.
- Recognizing the coupon collector as a sum of independent waits is what makes it easy.
- Read whether a problem counts trials or failures: the two answers differ by $1$ for one success and by $r$ for the $r$th.

## Applications
Expected waiting times for a first success, expected rolls to see every face, and first-passage questions.

## Contest profile
Expected number of rolls until a given face, coupon-collector variants such as the expected number of rolls to see every face, and first-passage questions. The self-similar equation is faster and safer than series summation.
`,

"gamblers-ruin": String.raw`
## Key forms
- a walk on $0, 1, \ldots, N$ starts at $k$, steps $+1$ with probability $p$ and $-1$ with probability $q = 1 - p$, and stops at $0$ or $N$; $P_k$ is the probability of reaching $N$ first
- fair walk, $p = \frac12$: $P_k = \frac kN$, and the expected number of steps is $E_k = k(N - k)$
- biased walk, $p \ne \frac12$, with $r = \frac qp$: $P_k = \frac{1 - r^k}{1 - r^N}$ and $E_k = \frac{k}{q - p} - \frac{N}{q - p}\cdot\frac{1 - r^k}{1 - r^N}$
- no upper target, $N \to \infty$: ruin is certain when $p \le \frac12$; when $p \gt \frac12$ the walk escapes forever with probability $1 - \left(\frac qp\right)^k$

## Conditions
The steps are independent, each exactly $+1$ or $-1$ with fixed probabilities, and the walk stops at the first visit to $0$ or $N$. Steps of other sizes, or a probability of standing still, change the recurrence, though the same first-step method still solves it.

## Why it works
Step 1, first-step equations. Conditioning on the first step from $k$,

$$P_k = p\,P_{k + 1} + q\,P_{k - 1} \qquad (0 \lt k \lt N), \qquad P_0 = 0,\ P_N = 1.$$

This is the method of [[states-recursion-prob|Markov chains and first-step analysis]], with one state per position.

Step 2, solving the recurrence. Writing $P_k = (p + q)P_k$ turns it into $p\,(P_{k + 1} - P_k) = q\,(P_k - P_{k - 1})$, so the gaps $P_{k + 1} - P_k$ form a geometric sequence with ratio $r = \frac qp$. When $r = 1$ the gaps are equal, $P_k$ is linear, and the boundary values give $\frac kN$. When $r \ne 1$, $P_k$ is proportional to $1 + r + \cdots + r^{k - 1} = \frac{1 - r^k}{1 - r}$, and $P_N = 1$ fixes the constant, giving $\frac{1 - r^k}{1 - r^N}$.

Step 3, the expected length. Now $E_k = 1 + p\,E_{k + 1} + q\,E_{k - 1}$ with $E_0 = E_N = 0$. In the fair case $-k^2$ is a particular solution, so $E_k = -k^2 + \alpha k + \beta$, and the boundary values give $E_k = k(N - k)$. In the biased case $\frac{k}{q - p}$ is a particular solution, and adding a multiple of the homogeneous solution $1 - r^k$ to meet $E_N = 0$ gives the stated formula.

Step 4, the unbounded game. For $p \lt \frac12$, $r \gt 1$ and $P_k = \frac{r^k - 1}{r^N - 1} \to 0$ as $N \to \infty$; for $p = \frac12$, $\frac kN \to 0$. For $p \gt \frac12$, $r^N \to 0$ and $P_k \to 1 - r^k$.

## Useful observations
- In a fair game the expected fortune never changes, so $k = N \cdot P_k + 0 \cdot (1 - P_k)$, which gives $P_k = \frac kN$ in one line.
- A small bias has a large effect: with $p = 0.49$, a start of $k = 50$ and target $N = 100$ give $P_{50} \approx 0.12$, not $\frac12$, because $r^{50}$ is large.
- Doubling the stakes halves $k$ and $N$, which raises the weaker side's chance in a biased game: bold play is better when the odds are against you.

## Applications
Probabilities that one player is eliminated before another, random walks between two barriers, races of points such as a game won by getting two points ahead, and the expected length of such games.

## Contest profile
An AIME and AMC probability setup, recognized by a quantity that goes up or down by one each round until it hits one of two limits. The fair case is usually expected to be solved on sight, and the biased case through the recurrence or the formula.
`,

"turn-based-games": String.raw`
## Key forms
- $P(\text{first player wins}) = \frac{p}{p + q - pq}$ — when the first player succeeds with probability $p$ on each turn and the second with probability $q$
- $\frac{1}{2 - p}$ — the case $q = p$, always more than $\frac12$
- $P = p + (1 - p)(1 - q)P$ — the restart equation behind the formula

## Conditions
The players alternate strictly, the success probabilities are the same every round, and the game ends at the first success. If the order is not strictly alternating or the probabilities change, the reset argument fails and a state recursion is needed.

## Why it works
The geometric series over rounds sums to the formula, or equivalently by self-similarity: the first player wins now, with probability $p$, or both miss, with probability $(1 - p)(1 - q)$, and the game restarts identically. So $P = p + (1 - p)(1 - q)P$.

The series version is $p + (1 - p)(1 - q)p + \cdots$, a geometric series with ratio $(1 - p)(1 - q)$, whose sum is $\frac{p}{1 - (1 - p)(1 - q)} = \frac{p}{p + q - pq}$. With $q = p$ this is $\frac{p}{2p - p^2} = \frac1{2 - p}$, which is more than $\frac12$ because $2 - p \lt 2$.

## Useful observations
- The first round is conditioned on rather than the series summed: either the first player succeeds immediately, or both fail and the position resets exactly. Solving takes one line and generalizes to variants the closed form does not cover.
- The structural fact worth carrying is that moving first is always an advantage when the players are equally skilled: $\frac{1}{2 - p}$ exceeds $\frac12$ for every $p$ in $(0, 1)$, and approaches $1$ as $p$ grows.

## Applications
Alternating dice and coin duels, first-to-succeed games, and the advantage of moving first.

## Contest profile
Alternating dice and coin duels are AMC and AIME classics, in which the first player to roll a six wins and the question is the second player's chance. The restart equation is set up directly; series are the backup.
`,

"geometric-probability": String.raw`
## When to use
Two people arrive at random times and meet if they come within a fixed time of each other; a stick is broken at two random points and the pieces form a triangle; a point chosen in a square lands within some distance of a corner. Whenever the random quantities are real numbers chosen uniformly, the question is really about the size of a region. When the outcomes are discrete, such as dice or coins, count them instead, and a quantity that is not uniform needs its density, not just an area.

## How
1. Give each random quantity its own axis, so two make a square and three make a cube.
2. Write the condition as inequalities in the coordinates.
3. Draw the lines where the inequalities become equalities, and shade the region that satisfies them.
4. Divide the shaded length, area or volume by the size of the whole.

Two people arrive at independent uniform times within an hour and each waits $20$ minutes. With times $x, y \in [0, 1]$ in hours they meet when $|x - y| \le \frac13$. The region where they miss is two corner triangles with legs $\frac23$, of total area $\left(\frac23\right)^2 = \frac49$, so they meet with probability $\frac59$.

## Why it works
"Uniform" means equal lengths are equally likely, so the chance of landing in a subinterval of $[0, 1]$ is its length. Two independent uniform numbers give a point uniform in the unit square, and the chance that it lands in a region is the region's area; three give volume. A condition such as $x + y < 1$ or $|x - y| \le t$ cuts the square along straight lines, so the favorable region is a polygon whose area comes from triangles and trapezoids.

{{figure:broken-stick}}

The figure shows the broken stick: the three pieces form a triangle exactly when each is shorter than $\frac12$, a region of area $\frac14$ of the square.

## Formulas it uses
- [[basic-probability]]: a probability as favorable over total, measured here by length, area or volume instead of by counting.
- [[order-statistics]]: the distributions of the smallest, largest and middle of several uniform numbers, which describe the pieces of a randomly broken stick.

## Common traps
- Treating a uniform choice in one description as uniform in another: a random point on a circle is uniform in angle, not in its $x$ coordinate.
- Shading before writing each condition as an inequality, which loses boundary lines.
- Forgetting to divide by the total area when the square is not the unit square, as with times measured in minutes.

## Contest profile
Usually the whole solution once the region is drawn: a ratio of polygon areas, sometimes with casework on which lines cut the square.
`,

"states-recursion-prob": String.raw`
## When to use
A random process moves among finitely many situations until it stops: a random walk until it reaches an end, a game until someone wins, a bug on a cube until it reaches a corner, coin flips until a pattern appears. The question asks for the chance of ending a certain way or the expected number of steps. It needs a finite record of everything the next step depends on, with a fixed rule for the next state; a history often reduces to one (in a race between coin patterns, the last few flips).

## How
1. Decide which kind of question it is: the chance of ending a certain way, the expected number of steps, or the position after a fixed number of steps.
2. Choose states that capture everything the future depends on, merging states alike by a symmetry that keeps the transition probabilities and the goal.
3. Give each state an unknown and fix the end states.
4. Write one equation for every other state by conditioning on its first step.
5. Solve the linear system.

### The chance of ending a certain way
The unknown $P_s$ is the chance of eventually ending in the wanted way from state $s$. At the end states the answer is already known: $P = 1$ at an ending that counts as a success and $P = 0$ at every other ending. Every other state averages its neighbors, with no extra term: $P_s = \sum p_{s \to s'}\, P_{s'}$. Nothing is added, because a probability does not grow as time passes.

The same equations settle a race between two processes. When two players each chase their own goal at the same time and the question is who gets there first, a state records where both of them stand: one coordinate for each player's progress. Each round both take a step, so a state leads to as many next states as the pairs of outcomes, and the end states are the rounds where at least one player finishes.

Reaching the goal first counts as a success, while losing the race counts as a failure, and so does a tie when the question says "strictly before".

For example, Alice flips her own fair coin until she gets two heads in a row, and Bob, at the same time, flips his own fair coin until he gets a tail followed by a head; what is the chance that Alice finishes in a strictly earlier round? Alice's progress is $1$ just after a head and $0$ otherwise; Bob's is $1$ just after a tail and $0$ otherwise. With $x_{ab}$ the chance from progress $a$ for Alice and $b$ for Bob, the four outcome pairs of a round, each with probability $\frac14$, give

$$x_{00} = \tfrac14\left(x_{00} + x_{01} + x_{10} + x_{11}\right), \qquad x_{01} = \tfrac14\left(x_{01} + x_{11}\right),$$
$$x_{10} = \tfrac12 + \tfrac14\left(x_{00} + x_{01}\right), \qquad x_{11} = \tfrac14 + \tfrac14 x_{01}.$$

In the third, Alice's head ends the race in her favor whatever Bob flips, since Bob cannot finish from $0$; in the second and fourth, Bob's head finishes him, a loss for Alice even when she finishes in the same round. Solving from the bottom up, $x_{01} = \frac1{11}$, $x_{11} = \frac3{11}$, $x_{10} = \frac{73}{121}$, and Alice wins with probability $x_{00} = \frac{39}{121}$.

If instead both patterns are watched on one shared sequence of flips, as in Penney's game, there is only one coin, so a state is just the last flip or two of that sequence. In this example, $HH$ comes before $TH$ only when the first two flips are both heads, a chance of $\frac14$, since any tail lets $TH$ appear before $HH$ can.

### The expected number of steps
The unknown $E_s$ is the expected number of steps still to come from state $s$. At every end state $E = 0$, because no steps remain, whether the ending is good or bad. Every other state adds $1$ for the step it is about to take: $E_s = 1 + \sum p_{s \to s'}\, E_{s'}$.

The $1$ is one unit of whatever is being counted; to count draws, flips, or minutes, add $1$, and to count something else, such as heads, add the expected amount of it gained in one step instead.

Flip a fair coin until two heads in a row appear. With states "start" and "just flipped a head", $E_0 = 1 + \frac12 E_H + \frac12 E_0$ and $E_H = 1 + \frac12 \cdot 0 + \frac12 E_0$. Substituting the second into the first gives $\frac14 E_0 = \frac32$, so $E_0 = 6$ flips on average.

### Where the process is after exactly $n$ steps
A question about a fixed number of steps is not about ending at all, so there are no end states and no first-step equations. Instead, keep track of where the process could be after each step, as a list of probabilities that always adds up to $1$.

Start by grouping the positions that behave alike by symmetry, so the list stays short, and write down where one step leads from each group and with what chance. The first row of the list puts probability $1$ on the starting group and $0$ everywhere else.

Each new row is built from the one above it: a group's new probability is the sum, over the groups that can step into it, of the old probability times the chance of that step. Writing the rows as a table, one row per step, keeps the bookkeeping straight, and the answer is read off the row for step $n$.

For example, a bug starts at a vertex of a cube and each minute walks to one of the three neighboring vertices at random; what is the chance that it is at the opposite vertex after $5$ minutes? Group the vertices by their distance from the start, $0$, $1$, $2$, or $3$. From distance $0$ every move goes to distance $1$; from $1$, one of the three moves goes back to $0$ and two go on to $2$; from $2$, two go back to $1$ and one goes on to $3$; from $3$ every move goes to $2$.

| Minute | Distance $0$ | Distance $1$ | Distance $2$ | Distance $3$ |
|---|---|---|---|---|
| $0$ | $1$ | $0$ | $0$ | $0$ |
| $1$ | $0$ | $1$ | $0$ | $0$ |
| $2$ | $\frac13$ | $0$ | $\frac23$ | $0$ |
| $3$ | $0$ | $\frac79$ | $0$ | $\frac29$ |
| $4$ | $\frac{7}{27}$ | $0$ | $\frac{20}{27}$ | $0$ |
| $5$ | $0$ | $\frac{61}{81}$ | $0$ | $\frac{20}{81}$ |

Each entry comes from the row above it. After minute $3$, for instance, distance $1$ collects every move from distance $0$ and two thirds of the moves from distance $2$, so its chance is $\frac13 + \frac23 \cdot \frac23 = \frac79$. The last row answers the question: the bug is at the opposite vertex with probability $\frac{20}{81}$. Every row adds up to $1$, a quick check on the arithmetic, and the zeros alternate because each move changes the distance by exactly one.

### The same steps as a matrix
The step-by-step table is a matrix product in disguise. Put the chances of one step in a transition matrix $M$, with $M_{ij}$ the chance of moving from group $i$ to group $j$, so every row of $M$ adds up to $1$. If $v_n$ is the row of probabilities after $n$ steps, building the next row of the table is exactly

$$v_{n+1} = v_n M, \qquad v_n = v_0 M^n.$$

So a question about a large number of steps is a question about a matrix power, and powers are computed by repeated squaring, or in closed form from the eigenvalues of $M$. A transition matrix always has the eigenvalue $1$, which gives the long-run distribution, and the other eigenvalues have absolute value at most $1$ and say how the rest of the distribution behaves step by step.

For the bug on the cube, $M$ has eigenvalues $1$, $-1$, $\frac13$, and $-\frac13$, so the chance of being at the opposite vertex is a combination of their $n$th powers. Fitting it to the first rows of the table gives

$$P(\text{opposite vertex after } n \text{ minutes}) = \frac{1 - (-1)^n - 3\left(\frac13\right)^n + 3\left(-\frac13\right)^n}{8},$$

which is $\frac14\left(1 - 3^{1-n}\right)$ for odd $n$, $\frac{20}{81}$ at $n = 5$, and tends to $\frac14$. The ending questions have a matrix form too: if $Q$ holds the steps between the states that are not end states, the first-step equations for expected steps say $(I - Q)E = \mathbf 1$, a linear system with one equation per state. On a contest the table or the first-step equations are almost always quicker; the matrix view earns its keep when $n$ is large or a closed form is asked for.

## Why it works
The future depends only on the current state, so after the first step the process starts afresh from wherever it landed. Averaging over the first step therefore gives each state's value in terms of the next states' values, which is the law of total probability; for expected steps, the first step adds $1$. When an end state can be reached from every state, the system has exactly one solution.

{{figure:cube}}

The figure shows the symmetry step on a cube: vertices at the same distance from the target behave alike and become a single state, so eight unknowns shrink to four.

## Formulas it uses
- [[conditional-probability]]: the law of total probability, conditioning on the first step, which gives each $p_S$ equation.
- [[total-expectation]]: the same conditioning for expected values, which gives each $E_S$ equation.
- [[geometric-distribution]]: waiting for a success of probability $p$ takes $\frac1p$ tries on average, the one-state case and a quick check.

## Common traps
- States that forget something the future depends on, such as whether the last flip was a head.
- Leaving out the $+1$ in an expected-steps equation, or adding one to a probability equation, where it does not belong.
- Giving a winning end state the value $1$ in an expected-steps problem, where every end state has $0$ steps left, or forgetting the end-state values altogether, which leaves the system with no unique solution.
- Setting up absorbing end states for a question about a fixed number of steps, which needs a step-by-step probability list instead.
- In a race, tracking only one player, or forgetting the round where both finish: decide whether a tie counts before writing the end values. Two separate coins need a pair of progress states; one shared sequence needs only one.

## Contest profile
Usually the whole solution of an AIME probability or expected-value problem about a repeated process: a few states and a small linear system.
`,

"symmetry-probability": String.raw`
## When to use
The outcomes are equally likely and the question is about order or position: the chance that card $A$ comes before card $B$, that the top card is an ace, that the largest of $n$ numbers lands in the first half, that a given player is eliminated last. It also gives expected values, since interchangeable quantities have equal expectations: the gaps between random points on a segment all have the same expected length.

The same idea cuts counting and state problems down to size. When the setup looks the same after swapping two objects, relabeling the colors, or reflecting the board, the cases come in groups of equal size: fix one choice and multiply, or note that two unknowns the symmetry exchanges must be equal (two lily pads the same distance from the middle, the four edge cells of a grid). Assuming an order such as $a \le b \le c$ for a symmetric condition is the same move.

If the outcomes are not equally likely, the swap argument fails and the weights must be tracked.

## How
1. Check that the outcomes are equally likely and the setup treats the swapped items alike.
2. Find a swap that sends the wanted event to another and undoes itself.
3. Conclude the events are equally likely; if $k$ of them split all outcomes, each has probability $\frac1k$.
4. If a tie is possible, the two events split only the rest: $P(A \gt B) = \frac{1 - P(A = B)}{2}$.
5. For expected values, give interchangeable quantities equal shares of their total.

Five people sit in a random order. The chance that Alice sits to the left of Bob is $\frac12$, and the chance that Alice, Bob and Carol sit in that order from left to right is $\frac{1}{3!} = \frac16$, since the $6$ orders of the three are equally likely.

With ties possible the answer is not $\frac12$: when two people each roll a die, a tie has probability $\frac16$, so the first roll is higher with probability $\frac{1 - \frac16}{2} = \frac{5}{12}$.

## Why it works
In a uniformly random arrangement every order is equally likely. Swapping the places of $A$ and $B$ sends each order with $A$ first to an order with $B$ first, and swapping again restores the original, so the two sets of orders match one for one and have the same size. Equal numbers of equally likely outcomes mean equal probabilities.

{{figure:swap}}

Positions work the same way. Exchanging the contents of position $1$ and position $k$ matches the deals with an ace in position $k$ to the deals with an ace on top, so $P(\text{ace in position } k) = P(\text{ace on top}) = \frac{4}{52}$. And if $n + 1$ interchangeable quantities always add to $1$, as the gaps made by $n$ random points in $[0, 1]$ do, each has expected value $\frac{1}{n + 1}$.

Fixing one choice works for the same reason. If a relabeling maps the outcomes that start with choice $A$ one for one onto those that start with choice $B$, the two groups are the same size, so the total is the number of first choices times the size of one group.

In a system of equations that the symmetry leaves unchanged, exchanging two unknowns turns any solution into a solution; when the solution is unique, it is unchanged by the exchange, so those unknowns are equal. For a condition symmetric in $a, b, c$, every solution becomes one with $a \le b \le c$ after renaming, so it is enough to find those and count their rearrangements.

## Formulas it uses
- [[basic-probability]]: with equally likely outcomes a probability is a count of outcomes over the total, which is why equal-sized sets of outcomes have equal probabilities.
- [[expected-value]]: expectation is linear, so interchangeable quantities with a fixed total each get an equal share of it.

## Common traps
- Using symmetry when the setup is not symmetric: in a game where one player moves first, the players are not interchangeable.
- Swapping items the condition treats differently, such as a named card and a card of a given suit.
- Fixing a choice, then multiplying by the number of choices when the cases were not really equal, or forgetting to count the rearrangements of an ordered solution $a \le b \le c$ (and overcounting when some are equal).
- Answering $\frac12$ when a tie is possible; the symmetric events share only $1 - P(\text{tie})$, so each has probability $\frac{1 - P(\text{tie})}{2}$.

## Contest profile
Usually a shortcut that replaces a long computation: a probability that looks like a sum over many cases turns out to be a simple fraction.
`,

"hypergeometric": String.raw`
## Key forms
- $\frac{\dbinom Kk\dbinom{N-K}{n-k}}{\dbinom Nn}$ — the probability that a draw of $n$ from $N$ objects, $K$ of them special, without replacement contains exactly $k$ special ones
- $n\frac KN$ — the expected number of special objects drawn, the same as in the binomial case
- $n\frac KN\left(1 - \frac KN\right)\frac{N - n}{N - 1}$ — the variance, the binomial variance with a finite-population correction
- $\frac{\dbinom Kk\dbinom{N-K}{n-k}}{\dbinom Nn} = \frac{\dbinom nk\dbinom{N-n}{K-k}}{\dbinom NK}$ — the roles of the draw and the special set can be exchanged

## Conditions
The pool is fixed and sampled without replacement, every draw is equally likely, and order does not matter. Terms with $k \gt K$ or $n - k \gt N - K$ are zero.

## Why it works
Choosing $n$ from a population with $K$ marked items: the favorable choices pick $k$ marked and $n - k$ unmarked ones independently, in $\binom Kk\binom{N-K}{n-k}$ ways, and the total number of equally likely choices is $\binom Nn$.

Because it is a ratio of counts, order never enters, and no arrangement factor appears. The probabilities over all $k$ add to $1$ by [[vandermonde|Vandermonde's Identity]]. Writing both sides of the exchange form in factorials gives the same expression, $\frac{K!\,(N - K)!\,n!\,(N - n)!}{N!\,k!\,(K - k)!\,(n - k)!\,(N - K - n + k)!}$.

For the moments, let $J_s$ indicate that the $s$th marked item is drawn. Each has $P(J_s = 1) = \frac nN$, and two of them are both drawn with probability $\frac{n(n - 1)}{N(N - 1)}$. So the mean is $K\frac nN$, and
$$\operatorname{Var} = K\frac nN\left(1 - \frac nN\right) + K(K - 1)\left(\frac{n(n - 1)}{N(N - 1)} - \frac{n^2}{N^2}\right),$$
which simplifies to $n\frac KN\left(1 - \frac KN\right)\frac{N - n}{N - 1}$.

## Useful observations
- The trials are dependent, so the binomial formula does not apply: drawing without replacement changes the odds at each step.
- Expected values still come from linearity, giving $n\frac KN$ exactly as in the binomial case — the dependence changes the distribution but not the mean.
- When $N$ is very large compared with $n$, the two distributions nearly coincide, which is why sampling from a big population can be treated as independent.

## Applications
Hands of cards with exactly $k$ of a kind, committees with a prescribed composition, defective parts in a sample, and any fixed pool sampled without replacement.

## Contest profile
Hands of cards with a prescribed number of a kind and committee-composition problems. Choosing between binomial (with replacement or independent) and hypergeometric (without) is the tested judgment.
`,


"variance-independence": String.raw`
## Key forms
- $\operatorname{Var}(X) = E[X^2] - E[X]^2$ — the variance
- $E[XY] = E[X]\,E[Y]$ and $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$ — for independent $X$ and $Y$
- $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$ — no independence needed
- $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$ — for dependent variables, with $\operatorname{Cov}(X, Y) = E[XY] - E[X]E[Y]$

## Conditions
Unlike $E[X + Y] = E[X] + E[Y]$, which always holds, the statements for products and for variances of sums require independence, or at least zero covariance.

## Why it works
$\operatorname{Var}(X) = E[(X - E[X])^2] = E[X^2] - 2E[X]^2 + E[X]^2 = E[X^2] - E[X]^2$ is algebra on the definition.

For a sum, write $\mu = E[X]$ and $\nu = E[Y]$ and expand
$$\operatorname{Var}(X + Y) = E\big[(X - \mu + Y - \nu)^2\big] = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2E[(X - \mu)(Y - \nu)],$$
and the last expectation is $E[XY] - \mu\nu = \operatorname{Cov}(X, Y)$. For independent variables $P(X = x, Y = y) = P(X = x)P(Y = y)$, so $E[XY] = \sum xy\,P(X = x)P(Y = y)$ factors into $E[X]E[Y]$, the covariance is $0$, and the variances add.

Affine changes need no independence at all: a shift moves the whole distribution without changing its spread, and a scale by $a$ multiplies every deviation by $a$, so the variance by $a^2$.

## Useful observations
- The contrast with expectation is the point worth internalizing: applying the product and variance rules to correlated variables is the standard error. Independence is the usual way to know the covariance is zero, but not the only one: $X$ uniform on $\{-1, 0, 1\}$ and $Y = X^2$ are dependent with $\operatorname{Cov}(X, Y) = E[X^3] = 0$.
- Variance is computed as $E[X^2] - E[X]^2$, which usually means finding $E[X^2]$ by the same indicator or [[casework-method|casework]] method used for $E[X]$.
- For an indicator, $E[X^2] = E[X]$, since $0$ and $1$ square to themselves, which simplifies sums of indicators considerably.

## Applications
Variance of sums and products of independent variables, and expected-square computations.

## Contest profile
Rare directly on the AMC and AIME, but it appears in expected-square computations, where the second moment, the variance plus the square of the mean, evaluates sums of squares over random processes cleanly.
`,

"expected-fixed-points": String.raw`
## Key forms
- $E[\#\text{fixed points}] = 1$ — for a random permutation of $n$ objects, for every $n$
- $P(\text{exactly } k) = \frac{\dbinom nk D_{n-k}}{n!}$ — the exact distribution, using the derangement numbers $D_m$
- $P(\text{exactly } k) \approx \frac{1}{e\,k!}$ — the Poisson limit with mean $1$

## Conditions
The permutation is uniformly random. The expectation is exactly $1$ for every $n \ge 1$, and the Poisson form is an approximation that is accurate even for small $n$.

## Why it works
Write $X = \sum_{i=1}^{n}\mathbf 1[\text{position } i \text{ is fixed}]$. Each indicator has probability $\frac1n$, since position $i$ maps to $i$ with probability $\frac1n$, so $E[X] = n \cdot \frac1n = 1$ for every $n$. The events are dependent, but [[indicator-variables|linearity of expectation]] ignores dependence entirely.

For the full distribution, the number of permutations of $n$ objects with exactly $k$ fixed points is $\binom nkD_{n-k}$: choose which $k$ are fixed, then derange the other $n - k$. Dividing by $n!$ gives $P(X = k) = \frac{1}{k!}\cdot\frac{D_{n-k}}{(n-k)!} \to \frac{e^{-1}}{k!}$.

## Useful observations
- The expectation is pure linearity: $n$ positions, each fixed with probability $\frac1n$, so the answer is $1$ regardless of $n$, with no distribution needed.
- For the exact distribution the $D$ values are worth knowing for small arguments: $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$.
- Because the count is nearly Poisson with mean $1$, the probability of exactly $k$ fixed points is close to $\frac{1}{e\,k!}$, a good sanity check on an exact computation.

## Applications
Hat checks and matching problems, expected number of matches, and exactly-$k$ counts for permutations.

## Contest profile
Both a one-line quotable fact and a proof pattern: AIME expected-value questions and counts of permutations with a given number of fixed points almost always reduce to the indicator sum or the fixed-point formula.
`,

"coprime-probability": String.raw`
## Key forms
- the density of coprime pairs is $\frac{6}{\pi^2} = \frac1{\zeta(2)} \approx 0.608$
- the density of squarefree integers is the same constant
- the density of $k$-tuples of integers with no common factor is $\frac1{\zeta(k)}$, and of $k$th-power-free integers also $\frac1{\zeta(k)}$

## Conditions
"Probability" means a limiting density over a growing range, since there is no uniform measure on the integers.

## Why it works
Step 1, an exact count. By Möbius inversion the number of pairs $a, b \le N$ with $\gcd(a, b) = 1$ is $\sum_{d \le N}\mu(d)\left\lfloor\frac Nd\right\rfloor^2$, since a pair with $\gcd = g$ is counted by the divisors $d$ of $g$ with total weight $\sum_{d \mid g}\mu(d)$, which is $1$ for $g = 1$ and $0$ otherwise.

Step 2, the limit. Each $\left\lfloor\frac Nd\right\rfloor^2$ is $\frac{N^2}{d^2}$ up to an error at most $\frac{2N}d$, and those errors add up to at most $2N(1 + \ln N)$; the terms of the full series beyond $d = N$ add up to less than $\frac1N$. Dividing by $N^2$, the density is $\sum_d\frac{\mu(d)}{d^2}$, and multiplying this series by $\sum_n\frac1{n^2}$ gives $\sum_n\frac1{n^2}\sum_{d \mid n}\mu(d) = 1$. So the density is $\frac1{\zeta(2)}$, and $\zeta(2) = \frac{\pi^2}6$ is Euler's evaluation, quoted here.

The other densities run the same way: the squarefree numbers up to $N$ number $\sum_d\mu(d)\left\lfloor\frac N{d^2}\right\rfloor$, and $k$-tuples or $k$th powers replace $d^2$ by $d^k$. The product $\prod_p\left(1 - \frac1{p^2}\right)$ is the same constant, as the Euler product of $\frac1{\zeta(2)}$.

## Useful observations
- The derivation is the useful part, since the same product for $k$ numbers gives $\frac1{\zeta(k)}$.
- Finite counts of coprime pairs on a contest go through Möbius inversion or inclusion–exclusion rather than through the constant.

## Applications
Densities of coprime pairs and of squarefree and power-free integers.

## Contest profile
Mostly enrichment. Finite coprime-pair counts go through exact sums instead of the constant.
`,

"pigeonhole": String.raw`
## Key forms
- $n$ objects in $k$ boxes $\implies$ some box holds at least $\left\lceil\frac nk\right\rceil$, and some holds at most $\left\lfloor\frac nk\right\rfloor$
- $n > k(r - 1) \implies$ some box holds at least $r$ — the form that forces a given number into one box
- $n > k \implies$ some box holds at least two — the simplest case

## Conditions
Every object goes into exactly one box. The principle guarantees that a crowded box exists but never says which one.

## Why it works
If every box held fewer than the average, the boxes together would hold fewer than all the objects, which is impossible.

With $n$ objects in $k$ boxes the average box holds $\frac nk$, and the fullest box holds at least the average. Since box counts are whole numbers, it holds at least $\lceil \frac nk \rceil$. In the simplest case, $n > k$ makes the average more than $1$, so some box holds two. Run backwards, forcing some box to hold $r$ objects needs more than $k(r - 1)$ of them.

## Useful observations
- The art is inventing the boxes: a feature with few possible values, such that two objects sharing a value gives what is wanted. Two integers with the same remainder modulo $m$ differ by a multiple of $m$; two points in the same small region are close together; two subsets with the same sum can be compared.
- For five points in a unit square, cutting it into four squares of side $\frac12$ puts two points in the same one, and two points in a square of side $\frac12$ are at most its diagonal, $\frac{\sqrt2}{2}$, apart.

{{figure:square}}

- It proves that something must exist without finding it, and the averaging form says that some value is at least the average.

## Applications
Guarantee problems ("two of them must", the fewest socks that guarantee a matching pair), remainders, points in regions, and subset sums.

## Contest profile
The signature is a guarantee, or a number exactly one more than the count of some category. The art is always the choice of boxes, never the principle itself.
`,

"handshake-lemma": String.raw`
## Key forms
- $\displaystyle\alt{\sum_v \deg(v)}{\deg(v_1) + \deg(v_2) + \cdots + \deg(v_n)} = 2E$ — the degrees add up to twice the number of edges
- the number of vertices of odd degree is even
- polyhedron: $\alt{\sum_{\text{vertices}}\deg(v)}{\deg(v_1) + \cdots + \deg(v_V)} = 2E = \alt{\sum_{\text{faces}}(\text{sides})}{(\text{sides of face }1) + \cdots + (\text{sides of face }F)}$

## Conditions
Any graph, with each edge counted once at each of its two ends; a loop counts $2$ toward its vertex's degree. For a polyhedron, each edge joins two vertices and borders exactly two faces.

## Why it works
Count the pairs (vertex, edge at that vertex) in two ways.

Grouped by vertex, a vertex of degree $\deg(v)$ contributes $\deg(v)$ pairs. Grouped by edge, each edge has exactly two ends and contributes two. Both count the same pairs, so the degrees add up to $2E$.

{{figure:ends}}

The total is even, and the vertices of even degree contribute an even amount, so the odd degrees must also add to an even number, which needs an even number of them.

## Useful observations
- Forwards, it converts degree information into an edge count: if each of $n$ people shakes $k$ hands, there are $\frac{nk}{2}$ handshakes.
- Backwards, it is a [[invariants-coloring|parity obstruction]]. Can seven people each shake exactly three hands? The degrees would add to $7 \cdot 3 = 21$, an odd number, so no such arrangement exists.
- It underlies [[eulerian-paths|Eulerian paths]]: a path through every edge needs $0$ or $2$ vertices of odd degree, and the count being even is why $1$ or $3$ never occurs.
- For a polyhedron the same count applies twice, once at the vertices and once at the faces.

{{figure:faces}}

A soccer ball has $12$ pentagons and $20$ hexagons, so $2E = 12 \cdot 5 + 20 \cdot 6 = 180$ and $E = 90$. Three faces meet at every vertex, so $3V = 180$ and $V = 60$, which agrees with [[eulers-polyhedron-formula|Euler's Polyhedron Formula]]: $60 - 90 + 32 = 2$.

- The parity half carries over too: every polyhedron has an even number of faces with an odd number of sides; no polyhedron is made of exactly seven triangles, since $7 \cdot 3 = 21$ is odd.

## Applications
Edge counts from degrees, polyhedra from their faces and vertices, tournaments, and parity obstructions.

## Contest profile
Typical uses add up the degrees of a network to count its edges, split a polyhedron's vertices by degree once Euler's Polyhedron Formula says how many there are, or use the odd degrees to bound a trail through a graph. The same template counts games in a tournament.
`,

"double-counting": String.raw`
## When to use
When a sum looks hard but its terms are counts of incidences: degrees of vertices, sizes of committees, numbers of problems each student solved. It also proves identities such as $k\binom nk = n\binom{n - 1}{k - 1}$ by counting one set two ways, and it is the engine of olympiad inequalities, where one count is exact and the other can only be bounded.

## How
1. Choose a set of pairs, such as (vertex, edge at it) or (committee, chair), whose size is the quantity you want.
2. Count the pairs grouped by their first entries.
3. Count them again grouped by their second entries.
4. Set the two counts equal, or, when one count can only be bounded, turn the equation into an inequality.

How many committees of $k$ people with a chair can be formed from $n$ people? Choosing the committee and then its chair gives $k\binom nk$; choosing the chair and then the other $k - 1$ members gives $n\binom{n - 1}{k - 1}$. Both count the same set, so the two expressions are equal.

## Why it works
Every pair in a set $S$ has one first entry and one second entry. Grouping by first entries splits $S$ into pieces, one per first entry, and grouping by second entries splits it differently, but either way the pieces add up to $|S|$. In a grid with a dot for each pair, these are the row totals and the column totals, and both add up to the number of dots.

{{figure:incidence}}

The equation is free; the work is choosing what to count. The right set is one whose two groupings are each something you can evaluate, or at least bound.

## Formulas it uses
- [[handshake-lemma]]: counting (vertex, edge) pairs gives $\sum \deg v = 2E$, the most used double count of all.
- [[committee-chair]]: $k\binom nk = n\binom{n - 1}{k - 1}$, a committee with its chair counted two ways.
- [[vandermonde]]: choosing $r$ people from $m$ men and $n$ women, all at once or split by the number of men, gives $\binom{m + n}{r}$ both ways.

## Common traps
- Choosing a set whose two counts are both hard, so the equation says nothing.
- Counting ordered pairs one way and unordered pairs the other.
- Forgetting the factor of $2$ when each object is counted from both of its ends, as an edge is from its two endpoints.

## Contest profile
Usually the key step of a proof, or of an AIME count over incidences: one side is computed directly and the other is solved for.
`,

});

// Entries added from the 2023-2025 AMC/AIME sweep.
Object.assign(window.MATH_DETAILS, {


});

Object.assign(window.MATH_DETAILS, {

"weighted-binomial-sums": String.raw`
## Key forms
- the weight $k$ alone is the sum on [[committee-chair|the Committee–Chair card]]
- $\alt{\sum_{k=0}^{n}k(k - 1)\dbinom nk = n(n - 1)2^{n-2}}{0 + 0 + 2\dbinom n2 + \cdots + n(n-1)\dbinom nn = n(n-1)2^{n-2}}$
- $\alt{\sum_{k=0}^{n}k^2\dbinom nk = n(n + 1)2^{n-2}}{\dbinom n1 + 4\dbinom n2 + \cdots + n^2\dbinom nn = n(n+1)2^{n-2}}$
- $\alt{\sum_k k^m\dbinom nk = \sum_{j}S(m, j)\,n(n - 1)\cdots(n - j + 1)\,2^{n - j}}{S(m,1)\,n\,2^{n-1} + S(m,2)\,n(n-1)\,2^{n-2} + \cdots}$ — the general weight, with $S(m, j)$ the [[stirling-bell|Stirling numbers of the second kind]]

## Conditions
$n \ge 0$ and the sums run over $0 \le k \le n$. For alternating versions, the derivative is taken first and $x = -1$ substituted afterwards.

## Why it works
Differentiate $(1 + x)^n = \sum_k\binom nkx^k$ once: $n(1 + x)^{n-1} = \sum_kk\binom nkx^{k-1}$. Multiplying by $x$ realigns the powers, $nx(1 + x)^{n-1} = \sum_kk\binom nkx^k$, and setting $x = 1$ sums, which is the first-weight sum of the committee-chair identity.

Differentiating $j$ times gives $\frac{d^j}{dx^j}(1 + x)^n = n(n - 1)\cdots(n - j + 1)(1 + x)^{n-j}$, and at $x = 1$ the left side is $\sum_kk(k - 1)\cdots(k - j + 1)\binom nk$. So the falling-factorial weights give $\sum_kk^{\underline j}\binom nk = n^{\underline j}2^{n-j}$.

Every power is a combination of falling factorials, $k^m = \sum_jS(m, j)\,k^{\underline j}$, by the definition of the Stirling numbers, so the general formula follows. The case $m = 2$ is $k^2 = k(k - 1) + k$, giving $n(n - 1)2^{n-2} + n2^{n-1} = n(n + 1)2^{n-2}$.

Combinatorially, $k^2\binom nk$ counts committees of size $k$ with a chair and a secretary who may be the same person: the same person gives $k\binom nk$, and two different people give $k(k - 1)\binom nk$.

## Useful observations
- The derivative pipeline evaluates any $\sum k^m\binom nkx^k$; the combinatorial story, with [[casework-method|casework]] on whether the chair and secretary are the same, is faster for small $m$ and less error-prone under pressure.
- The weight $k^{\underline j}$ is the natural one, since each factor $k - i$ is absorbed by lowering the upper index.
- For a uniformly random subset of an $n$-element set, the expected square of its size is $\frac{n(n+1)}{4}$, which is this sum divided by $2^n$.

## Applications
Expected values over random subsets, identity evaluations, and any polynomial weight on a binomial sum.

## Contest profile
Expected values over random subsets and AIME identity evaluations. The committee story generalizes to any polynomial weight.
`,

"cayleys-formula": String.raw`
## Key forms
- $n^{\,n-2}$ — the number of trees on $n$ labeled vertices
- a vertex of degree $d$ appears exactly $d - 1$ times in the Prüfer sequence
- $\dbinom{n - 2}{d_1 - 1, \ldots, d_n - 1}$ — the number of labeled trees with prescribed degrees $d_1, \ldots, d_n$

## Conditions
The vertices are distinguishable, so the count is of labeled trees; unlabeled trees have no closed form. A tree is connected and has no cycles, and has $n - 1$ edges.

## Why it works
The Prüfer correspondence matches trees on $\{1, \ldots, n\}$ with sequences of length $n - 2$ over $\{1, \ldots, n\}$, of which there are $n^{n-2}$.

Encoding: repeat $n - 2$ times: remove the leaf with the smallest label and write down the label of its neighbor. A tree always has a leaf, and $n$ is never removed, since removing a leaf of a tree with at least $3$ vertices never leaves a lone vertex, so it is not the smallest leaf until two vertices remain.

A vertex of degree $d$ is written once for each of its neighbors that is removed before it, and it is removed last of its neighbors; so it appears $d - 1$ times if it is eventually removed or is a final vertex, and leaves never appear. That gives the degree statement.

Decoding: given a sequence, the first removed leaf is the smallest label that does not appear in it. Remove it from the list of available labels, attach it to the first written label, delete the first written label from the sequence, and repeat. At the end two labels remain unused and are joined.

Every sequence decodes to a tree, and encoding that tree returns the same sequence, so the correspondence is a bijection and there are $n^{n-2}$ trees. The degree statement turns counts with prescribed degrees into counts of sequences with prescribed multiplicities, the multinomial coefficient.

## Useful observations
- The formula is short but the bijection is what solves problems. Counting trees in which a given vertex is a leaf becomes counting sequences that omit it.
- Counting trees with prescribed degrees becomes a multinomial coefficient over the Prüfer sequence.

## Applications
Counting ways to connect labeled towns with roads, trees with prescribed degrees, and trees with a prescribed leaf set.

## Contest profile
AIME and olympiad network-counting problems, and the degree refinement for variants where a hub connects to a prescribed number of others.
`,

"eulerian-paths": String.raw`
## Key forms
- a connected graph has an Eulerian circuit (a closed route using every edge exactly once) if and only if every vertex has even degree
- a connected graph has an Eulerian path that is not closed if and only if exactly two vertices have odd degree, and the path starts at one and ends at the other
- with $2k$ odd vertices, at least $k$ separate strokes are needed to trace the graph

## Conditions
The graph must be connected apart from isolated vertices; the degree condition alone is not enough, since a graph in two separate pieces fails however even its degrees are. Hamiltonian paths, which visit vertices rather than edges, have no comparable criterion.

## Why it works
A pass through a vertex uses two edges, one in and one out, so every vertex that is not an endpoint needs an even degree. The endpoints of a non-closed trail each spare one odd edge, so they are the two odd vertices.

Sufficiency is Hierholzer's construction: walk greedily until stuck, which with all degrees even can only happen back at the start, then splice in detours at visited vertices that still have unused edges. Every edge ends up used, since connectivity guarantees an unused edge is always reachable from the walk.

## Useful observations
- Counting the odd-degree vertices answers the question immediately: zero means a closed trace, two means an open one starting and ending at those vertices, anything more means it cannot be done in one stroke.
- For "minimum retraced distance" problems, the odd vertices say how many edges must be duplicated: pair them up along shortest paths and double those edges, which makes every degree even.
- The number of odd vertices is always even, by the [[handshake-lemma|Handshake Lemma]], which is why one odd vertex never occurs.

## Applications
Drawing a figure without lifting the pencil, closed walks that use every street once, and minimum retraced distance.

## Contest profile
"Can this figure be drawn in one stroke" at MATHCOUNTS and the AMC, and postman-flavored "minimum retraced distance" questions.
`,

"plane-regions": String.raw`
## Key forms
- $R_{\text{lines}} = \frac{n^2 + n + 2}{2}$ — the maximum regions from $n$ lines, no two parallel and no three through one point
- $R_{\text{circles}} = n^2 - n + 2$ — the maximum regions from $n$ circles, each pair meeting in two points
- regions $= 1 + (\text{lines}) + (\text{crossings})$ for lines in the plane: each new line adds one region per crossing plus one, while each new circle that crosses the earlier curves at $k \gt 0$ points adds $k$ (a closed curve is cut into $k$ arcs, not $k + 1$)

## Conditions
The maximum needs general position: no two lines parallel and no three lines or circles through one point. Any parallel pair or triple concurrence loses regions, and problems often specify a configuration that deliberately fails it.

## Why it works
Incremental counting. When a new curve is drawn, it is cut by the earlier curves into pieces, and each piece splits the one region it runs through into two. So the new curve adds one region per piece.

A new line crossing $k$ existing lines is cut into $k + 1$ pieces, so the lines add $1, 2, 3, \ldots$ new regions, and
$$R_{\text{lines}} = 1 + \sum_{i=1}^{n} i = \frac{n^2 + n + 2}{2}.$$
The same count line by line gives regions $= 1 + (\text{lines}) + (\text{crossings})$.

The first circle makes $2$ regions. The $k$th circle crosses each earlier one twice, at $2(k - 1)$ points, which cut it into $2(k - 1)$ arcs, so it adds $2(k - 1)$ regions:
$$R_{\text{circles}} = 2 + \sum_{k=2}^{n} 2(k - 1) = 2 + n(n - 1) = n^2 - n + 2.$$

## Useful observations
- The formulas are derived rather than memorized: adding the $k$th line crosses the previous $k - 1$ lines, and each crossing splits one more region, so it adds $k$ regions in total. The same argument with two crossings per circle gives the circle count.
- That incremental principle is the transferable part: it handles configurations the formulas do not cover, such as a mix of lines and circles, or lines with some parallels, by counting crossings as each curve is added.
- The general-position hypothesis is checked before quoting a maximum.

## Applications
The most pieces from straight cuts, regions cut by lines and circles, and regions in configurations with parallel or concurrent curves.

## Contest profile
Direct AMC questions ask for the most pieces from a few straight cuts, such as $16$ pieces of a pancake from $5$ cuts, and harder problems use the same count, $1 +$ lines $+$ crossings, for the expected number of regions from random chords, by linearity.
`,

"order-statistics": String.raw`
## Key forms
- $E[\max] = \frac{n}{n+1}$, $E[\min] = \frac{1}{n+1}$, and $E[X_{(k)}] = \frac{k}{n+1}$ — for $n$ independent uniform points on $[0, 1]$
- $E[\text{gap}] = \frac{1}{n+1}$ — each of the $n + 1$ gaps
- $P(\max \le x) = x^n$ and $P(\min \ge x) = (1 - x)^n$ — the distribution functions
- $E[\max - \min] = \frac{n - 1}{n + 1}$ — the expected range
- discrete, without replacement: $k$ distinct draws from $\{1, \ldots, n\}$ give $E[\max] = \frac{k(n + 1)}{k + 1}$ and $E[\min] = \frac{n + 1}{k + 1}$
- discrete, with replacement: $k$ independent draws from $\{1, \ldots, n\}$ give $E[\max] = \alt{n - \displaystyle\sum_{j=1}^{n-1}\left(\frac jn\right)^k}{n - \left[\left(\frac1n\right)^k + \left(\frac2n\right)^k + \cdots + \left(\frac{n-1}{n}\right)^k\right]}$ — the other formula does not apply here

## Conditions
The points are independent and uniform on $[0, 1]$. The first discrete form is for $k$ distinct values drawn from $\{1, \ldots, n\}$ without replacement; with replacement the draws are independent and the second form applies. Using the wrong one is the usual slip: for $n = 6$ and $k = 3$ they give $\frac{21}{4}$ and $\frac{119}{24}$.

## Why it works
Step 1, the gaps. Put $n + 1$ independent uniform points on a circle of length $1$ and cut it open at the first one. The other $n$ points are then $n$ independent uniform points on $[0, 1]$, and the $n + 1$ arcs of the circle become the $n + 1$ gaps. Rotating the circle permutes the arcs without changing the distribution, so the gaps are exchangeable, each expects $\frac1{n+1}$, and the $k$th smallest point, after $k$ gaps, has $E[X_{(k)}] = \frac{k}{n+1}$. The range is $\frac{n}{n+1} - \frac1{n+1}$.

Step 2, the distribution functions. The maximum is at most $x$ exactly when every point is, which has probability $x^n$ by independence, and the minimum is at least $x$ with probability $(1 - x)^n$.

Step 3, discrete draws. With replacement, $P(\max \le m) = \left(\frac mn\right)^k$, so the [[tail-sum-expectation|tail sum]] gives $E[\max] = \sum_{m=1}^{n}P(\max \ge m) = n - \sum_{j=1}^{n-1}\left(\frac jn\right)^k$. Without replacement, $P(\max = m) = \binom{m-1}{k-1}\big/\binom nk$, and with $m\binom{m-1}{k-1} = k\binom mk$ and the [[hockey-stick|hockey stick]],
$$E[\max] = \frac{k}{\binom nk}\sum_{m=k}^{n}\binom mk = \frac{k\binom{n+1}{k+1}}{\binom nk} = \frac{k(n + 1)}{k + 1}.$$

For the minimum without replacement, replace every draw $x$ by $n + 1 - x$. That turns the set of draws into another equally likely set and its smallest number into the largest, so $E[\min] = n + 1 - \frac{k(n + 1)}{k + 1} = \frac{n + 1}{k + 1}$.

## Useful observations
- The distribution-function route ($P(\max \le x) = x^n$, $P(\min \ge x) = (1 - x)^n$) answers probability questions; the gap-symmetry route answers expectation questions instantly.
- For the range, $E[\max - \min] = \frac{n - 1}{n + 1}$.
- The $\frac{k}{n+1}$ pattern is worth having on instant recall.

## Applications
Expected largest, smallest, or $k$th of several random points, expected gaps, and broken-stick setups, which are order statistics of two points.

## Contest profile
"[[expected-value|Expected value]] of the largest of three spins," waiting-point problems, and [[geometric-probability|geometric probability]] hybrids.
`,

"total-expectation": String.raw`
## Key forms
- $\alt{E[X] = \sum_i P(A_i)\,E[X \mid A_i]}{E[X] = P(A_1)E[X \mid A_1] + P(A_2)E[X \mid A_2] + \cdots}$ — the expectation as the probability-weighted average of the case expectations
- $E[\text{total}] = E[N] \cdot E[X]$ — Wald's identity, for a random number $N$ of identically distributed contributions, with $E[N]$ finite and either $N$ independent of them, or the contributions independent and $N$ a stopping time
- conditioning on the first step turns a process into an equation relating $E[X]$ to itself

## Conditions
The cases $A_i$ are disjoint and exhaustive. Wald's identity needs the contributions to have the same expectation, $E[N]$ to be finite, and one of two things: $N$ independent of the contributions, or the contributions independent of each other (the usual statement: independent and identically distributed, with finite mean) and $N$ a stopping time, meaning that whether to take term $k + 1$ is decided from the first $k$ terms only. An $N$ that looks ahead at later contributions breaks it, and so do dependent contributions under a stopping time: if every $X_i$ equals one fair $0$-$1$ coin $B$ and $N = 1 + B$, the total is $NB$, which averages $1$, while $E[N]E[X] = \frac32 \cdot \frac12 = \frac34$.

## Why it works
Group the outcomes by which case $A_i$ occurred and average within cases first: the inner averages are the conditional expectations, and recombining with weights $P(A_i)$ reproduces the overall average. It is associativity of [[weighted-average|weighted averages]], elevated to a principle.

For Wald's identity, write the total as $\sum_{i \ge 1}X_i\mathbf 1[N \ge i]$ and take expectations term by term. If $N$ is independent of the contributions, or if it is a stopping time for independent ones, the event $N \ge i$ is settled before $X_i$ is seen, so it is independent of $X_i$ and
$$E[\text{total}] = \sum_{i \ge 1}E[X]\,P(N \ge i) = E[X]\,E[N],$$
the last step being the [[tail-sum-expectation|tail-sum formula]]. A look-ahead $N$ breaks exactly that independence.

## Useful observations
- The partition is chosen so that each conditional expectation is easy, and conditioning on the first step is almost always that choice.
- Wald's identity is the case worth recognizing separately: when a random number of independent pieces are summed, the expected total is the product of the two expectations, provided $N$ is independent of the pieces or is a stopping time for them. Dropping that proviso is the standard error: let the $X_i$ be fair $0$-$1$ coins and let $N = 2$ if $X_2 = 1$ and $N = 1$ otherwise, so that $N$ looks at the term it decides to take. Then $E[\text{total}] = E[X_1] + E[X_2 \cdot \mathbf 1_{X_2 = 1}] = \frac12 + \frac12 = 1$, while $E[N]\,E[X] = \frac32 \cdot \frac12 = \frac34$.
- The technique pairs naturally with state recursions: it writes one equation per state, and solving the small system gives every expectation at once.
- Whichever partition is picked, it must be disjoint and exhaustive, the same requirement as ordinary [[casework-method|casework]] and the usual source of a wrong weighted average.

## Applications
Expected waiting times, expected values of processes with random stopping, and sums of a random number of random terms.

## Contest profile
The organizing principle behind nearly every AIME expected-value problem: condition on the first step, write the equation, solve. Misapplying it by conditioning on a non-partition is the error to guard against.
`,



"bijection-method": String.raw`
## When to use
Reach for a bijection when the objects have a simpler description hiding inside them. Increasing sequences are really sets, solutions of $x_1 + \cdots + x_k = n$ are really rows of stars and bars, lattice paths are really words in two letters, and binary strings are really subsets. It is also the standard way to prove two families have the same size without computing either.

## How
1. Describe a typical hard object in full, constraints included.
2. Find a recoding into an object you can count, so that each hard object gives exactly one easy object.
3. Write the reverse rule, and check that every easy object comes back to exactly one hard object.
4. Count the easy objects.

How many solutions does $x_1 + x_2 + x_3 = 10$ have in nonnegative integers? Write each solution as $10$ stars split by $2$ bars, so $(3, 0, 7)$ becomes $\star\star\star \mid \mid \star\star\star\star\star\star\star$. Every row of $10$ stars and $2$ bars reads back as exactly one solution, so there are $\binom{12}{2} = 66$.

## Why it works
Two sets whose elements can be paired off, every element in exactly one pair, have the same size. A rule from the hard set to the easy set is such a pairing when no two hard objects share an image and every easy object is reached, and a reverse rule checks both at once, since undoing the rule recovers the one object behind each easy object. Nothing about the hard objects themselves is counted; the number comes entirely from their partners.

{{figure:path-word}}

The figure shows the most common recoding: a lattice path read as the word of its steps, so paths with $m$ right and $n$ up steps are words with $m$ R's and $n$ U's.

## Formulas it uses
- [[permutations-combinations]]: most easy sets are subsets or arrangements, counted by $\binom nk$ and $\frac{n!}{(n - k)!}$.
- [[stars-and-bars]]: rows of stars and bars, $\binom{n + k - 1}{k - 1}$ of them, the standard target for sums of nonnegative integers.
- [[grid-paths]]: paths of $m$ right and $n$ up steps number $\binom{m + n}{n}$, the target for words in two letters.
- [[catalan-numbers]]: balanced parentheses, paths that stay below the diagonal, triangulations and binary trees are all in bijection, and all counted by $C_n = \frac{1}{n + 1}\binom{2n}{n}$.

## Common traps
- A rule that sends two hard objects to the same easy object, which makes the count too small.
- An easy object that no hard object reaches, which makes the count too large.
- Losing a constraint in the recoding, such as positive parts against nonnegative parts, which changes $\binom{n + k - 1}{k - 1}$ into $\binom{n - 1}{k - 1}$.

## Contest profile
Usually the decisive reformulation: once the objects are recoded, a standard formula finishes, most often stars and bars or a binomial coefficient.
`,

"grid-path-fill": String.raw`
## When to use
Counting lattice paths on a grid with blocked squares, extra steps such as diagonals, or a missing region, so that one binomial coefficient no longer gives the answer. An open grid with only right and up steps is one binomial coefficient, $\binom{m + n}{n}$, and needs no filling. When the moves can go back and forth and the number of steps is fixed, every place must be updated once per step instead: that is [[walk-counting-dp|Counting Walks Step by Step]].

The same filling counts the routes through a network of one-way links, such as a diagram of points joined by arrows: the points take the place of the cells, and a point's number is the sum of the numbers at the points with an arrow into it. It may equally be run backwards from the finish, giving each point the sum of the numbers at the points its arrows lead to.

## How
1. Write $1$ at the starting cell.
2. Write $0$ on every blocked cell.
3. Fill the cells in an order where every cell comes after the cells that step into it, usually row by row.
4. In each cell write the sum of the numbers in the cells that step into it.
5. Read the answer at the target.

Paths of right and up steps from $(0, 0)$ to $(4, 3)$ that avoid the points $(2, 1)$ and $(1, 2)$: filling the grid gives $5$ at the target, as the first figure shows. As a check, there are $\binom73 = 35$ paths in all, $\binom31\binom42 = 18$ pass through $(2, 1)$, $\binom31\binom41 = 12$ pass through $(1, 2)$, and no path passes through both, leaving $35 - 18 - 12 = 5$.

## Why it works
Every path into a cell arrives by exactly one last step, from one of the cells that step into it, so the paths reaching the cell are split by that neighbor, and adding the neighbors' numbers counts each path once. The argument uses only that every step leads onward, so that the cells can be filled in an order with each cell after the ones stepping into it; a network of one-way links with no way back to a point already left has the same property. A blocked cell has no paths through it, so its $0$ makes every later sum skip it. On an open grid of right and up steps the numbers are Pascal's triangle turned on its side, and the count at $(m, n)$ is $\binom{m + n}{n}$. Allowing a diagonal step adds a third neighbor to every sum, as the second figure shows.

## Formulas it uses
- [[grid-paths]]: $\binom{m + n}{n}$ paths on an open grid, the count before any blocking and a check on the table.
- [[pascals-identity]]: $\binom nk = \binom{n - 1}{k - 1} + \binom{n - 1}{k}$, the same addition rule the table follows, which is why an open grid fills with binomial coefficients.

## Common traps
- Filling a cell before all the cells that step into it.
- Forgetting a third neighbor when diagonal steps are allowed.
- Leaving a blocked cell empty and then copying a neighbor's value through it.

## Contest profile
Usually the whole count when a path problem has an obstacle; for a single blocked point, the total minus the paths through it is a quick check. Early AMC 8 problems use the same count on a small diagram of one-way arrows.
`,

"recursive-counting": String.raw`
## When to use
Counts indexed by a size $n$, where a size-$n$ object is a smaller object of the same kind plus an ending: tilings of a strip, strings with no forbidden pattern, climbs up a staircase in steps of $1$ or $2$, seatings built one person at a time. It is especially good when one specific size is asked for, such as $n = 12$, since a short table gets there.

When the objects are strings with a rule about neighbors, the situation has its own card, [[restricted-sequences|Counting Restricted Sequences (State Machines)]], which says how to choose the states.

## How
1. Define $a_n$ exactly: the number of valid objects of size $n$.
2. Classify the objects of size $n$ by how they end: their last tile, last letter or last block.
3. Check that removing each ending leaves a valid smaller object, and write $a_n$ in terms of earlier terms.
4. If one sequence does not carry enough information, use several, one for each state, such as "ends in $0$" and "ends in $1$".
5. Work out the first few terms by hand and run the recursion up to the size asked.

Binary strings of length $10$ with no two consecutive $1$s: such a string ends in $0$, after any valid string of length $n - 1$, or in $01$, after any valid string of length $n - 2$. So $a_n = a_{n-1} + a_{n-2}$ with $a_1 = 2$ and $a_2 = 3$, which gives $2, 3, 5, 8, 13, 21, 34, 55, 89, 144$, and $a_{10} = 144$.

## Why it works
Every valid object of size $n$ ends in exactly one of the listed ways, so the endings split the objects into disjoint, exhaustive cases. Removing the ending leaves a valid smaller object, and every smaller object takes each allowed ending in exactly one way, so each case has as many objects as the corresponding smaller size. The figure shows the split for tilings by squares and dominoes: the last tile is one or the other.

{{figure:last-tile}}

## Formulas it uses
- [[linear-recurrence]]: turns the recursion into a closed form through its characteristic equation, when a formula is wanted rather than one value.
- [[derangements]]: $D_n = (n - 1)(D_{n-1} + D_{n-2})$, a recursion found by following where the first item goes.
- [[catalan-numbers]]: $C_{n+1} = C_0C_n + C_1C_{n-1} + \cdots + C_nC_0$, the recursion from splitting a path at its first return to the diagonal.

## Common traps
- Wrong small cases, most often the empty object, which usually counts as $1$.
- Endings that overlap, so some objects are counted in two cases.
- A single sequence that forgets something the next step needs; add a state instead.

## Contest profile
Usually the whole solution for an AIME count indexed by length: a recursion and a short table, often with two or three states.
`

});

Object.assign(window.MATH_DETAILS, {

"constructive-counting": String.raw`
## When to use
Codes, license plates, seatings, numbers with digit conditions, committees with roles: anything you could build by making a fixed sequence of choices. It is the default first attempt at any count, and the base that casework, complementary counting and dividing out an overcount all build on. When the condition is easier to state as "not ...", the opposite is the better thing to count.

## How
1. Describe the object as a sequence of decisions.
2. Put the most restricted decision first, such as the units digit of an even number or the seat of a person with a requirement.
3. Check that the number of options at each step is the same whatever was chosen before.
4. Multiply the numbers of options.
5. If every object was built in the same number of different orders, divide by that number.

How many even three-digit numbers have distinct digits? The hundreds digit cannot be $0$, so the number of options depends on whether the units digit is $0$; split there. Units digit $0$: $9 \cdot 8 = 72$. Units digit $2$, $4$, $6$ or $8$: $4 \cdot 8 \cdot 8 = 256$. Total $328$.

## Why it works
Picture the decisions as a tree whose leaves are the finished objects. If the first decision always has $c_1$ options, the second always $c_2$, and so on, the tree has $c_1 c_2 \cdots c_k$ leaves, and when each object is exactly one leaf, that product is the count. The options themselves may change from branch to branch; only their number has to stay the same.

{{figure:decision-tree}}

When the number of options depends on earlier choices, as in the example, reorder the steps or split into cases. When each object is built in several orders, divide by the number of orders.

## Formulas it uses
- [[permutations-combinations]]: ordered selections $\frac{n!}{(n - k)!}$, built one slot at a time from a shrinking menu, and unordered ones $\binom nk$, the same build divided by the $k!$ orders.
- [[multiset-permutations]]: arrangements with repeated items, $\frac{n!}{n_1!\,n_2!\cdots}$, with the orders inside each group of identical items divided out.

## Common traps
- Multiplying when the number of options depends on an earlier choice, as with a leading digit that cannot be $0$.
- Building unordered objects in order and forgetting to divide by the number of orders.
- A sequence of steps that can produce the same object twice, so the product overcounts.

## Contest profile
The most common counting idea of all: usually combined with casework, which splits the build, or with complementary counting, which builds the opposite.
`,

"indicator-variables": String.raw`
## When to use
An expected count of something that can happen in many places: fixed points of a random permutation, adjacent pairs of the same color, people who get their own hat back, empty boxes, runs of heads. The occurrences may depend on each other in complicated ways; the method does not care.

It gives expected values only: a probability or a variance needs more, because the indicators are not independent.

## How
1. Identify the individual places where the counted thing can happen.
2. Give each place an indicator, $1$ if it happens there and $0$ if not, so the count is the sum of the indicators.
3. Find the probability for one place, usually the same for every place by symmetry.
4. Add the probabilities: that sum is the expected count.

Five red and five blue balls are lined up in random order. There are $9$ adjacent pairs, and each is the same color with probability $2 \cdot \frac{5}{10} \cdot \frac49 = \frac49$, so the expected number of same-color neighbors is $9 \cdot \frac49 = 4$.

## Why it works
Expected value adds, $E[X + Y] = E[X] + E[Y]$, whether or not $X$ and $Y$ are independent, because an expected value is a weighted sum over outcomes and a sum can be regrouped term by term. An indicator has expected value $1 \cdot P(\text{it happens}) + 0 = P(\text{it happens})$. So a count written as a sum of indicators has expected value equal to the sum of their probabilities, and the dependence between the places never enters.

The figure shows one random row of the example with its same-color neighbors marked; their number varies from row to row, but it averages $4$.

## Formulas it uses
- [[expected-value]]: linearity of expectation, the whole basis of the method.
- [[expected-fixed-points]]: a random permutation of $n$ items has $1$ fixed point on average, one indicator per item with probability $\frac1n$.
- [[basic-probability]]: the probability for a single place, usually a short count.

## Common traps
- Believing the indicators must be independent; for the expected value they need not be.
- Using indicators alone for a variance, which also needs the probabilities for pairs of places.
- Counting each unordered pair twice by giving it two indicators.

## Contest profile
Usually the whole solution of an expected-count problem: one probability times the number of places.
`,

"invariants-coloring": String.raw`
## When to use
A process of moves, such as replacing two numbers on a board by a combination of them, flipping coins, or jumping a piece, and a question about whether some state can be reached. The answer is usually no, proved by a quantity no move can change.

The same idea shows that two positions of a puzzle are not connected, and that a tiling or a rearrangement is impossible when every allowed piece or swap preserves some count. Whether a process must stop is a different question, answered with a [[monovariant|monovariant]].

## How
1. Write down exactly what one move does.
2. Look for a quantity it leaves unchanged: a sum, a product, a parity, or a value modulo a small number.
3. Compute the quantity at the start and at the target.
4. If the two values differ, the target is unreachable.

A row of $7$ coins shows all heads, and a move flips any two of them. All tails is never reached: each move changes the number of heads by $-2$, $0$, or $2$, so that number stays odd, and $0$ is even.

## Why it works
A quantity that no move changes has the same value after any sequence of moves, so every reachable state shares its starting value, and a state with another value is out of reach.

## Formulas it uses
- [[modular-basics]]: invariants are often a value modulo a small number, such as a sum modulo $3$ when every move changes it by a multiple of $3$.

## Common traps
- Concluding that a target is reachable because the invariant agrees there; an invariant can only prove impossibility.
- Choosing a quantity that some move changes in a rare case.
- Looking only at sums when the move preserves a product, or a sum of squares.

## Contest profile
Mostly olympiad; on the AMC and AIME it is the idea behind "which final number is possible" questions and jumping-piece questions, and the invariant is usually parity or a sum modulo a small number. Tilings use the [[coloring-arguments|coloring argument]] instead.
`

});

Object.assign(window.MATH_DETAILS, {

"bayes-theorem": String.raw`
## Key forms
- $P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$ — the chance of the cause given the evidence, from the chance of the evidence given the cause
- $\alt{P(B) = \sum_i P(B \mid A_i)\,P(A_i)}{P(B) = P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) + \cdots}$ — the total probability of the evidence, summed over disjoint and exhaustive causes
- $\frac{P(A_1 \mid B)}{P(A_2 \mid B)} = \frac{P(A_1)}{P(A_2)} \cdot \frac{P(B \mid A_1)}{P(B \mid A_2)}$ — the odds form: prior odds times the likelihood ratio

## Conditions
$P(B) \gt 0$, and the causes $A_i$ are disjoint and together cover every outcome, so that the evidence happens through exactly one of them.

## Why it works
Both $P(A)\,P(B \mid A)$ and $P(B)\,P(A \mid B)$ are the probability of the overlap $A \cap B$, so they are equal, and dividing by $P(B)$ gives the theorem. It is bookkeeping that swaps the direction of the conditioning.

The denominator is the law of total probability. If the causes $A_i$ are disjoint and cover every outcome, the evidence happens through exactly one of them, so $$P(B) = \sum_i P(B \mid A_i)\,P(A_i).$$ That denominator is the same whichever cause is being tested, so the chance of a cause is proportional to its prior times its likelihood, and comparing causes needs only the numerators.

## Useful observations
- The direction matters: problems give $P(\text{evidence} \mid \text{cause})$, such as a test's accuracy, and ask for $P(\text{cause} \mid \text{evidence})$.
- Counting whole people is more reliable than the formula. For a disease in $1\%$ of people and a test that is $90\%$ accurate both ways, among $100{,}000$ people $1{,}000$ are sick and $900$ of them test positive, while $9{,}900$ of the $99{,}000$ healthy people also test positive. So $P(\text{sick} \mid +) = \frac{900}{900 + 9{,}900} = \frac{1}{12}$.
- A rare condition drowns even an accurate test in false positives: when the base rate is far below the false-positive rate, most positives are false.

## Applications
Medical tests and other evidence, a coin or die that might be fair or biased, and populations split into groups with different rates.

## Contest profile
Mostly AIME, and always alongside conditional probability. The shapes are a coin or die that might be fair or biased, judged after a few outcomes; a population split into groups with different rates, where it helps to count $100$ people; and a lottery, the chance of the top prize given some prize.
`,

"generating-function-method": String.raw`
## When to use
Reaching a total from independent parts, each with its own allowed amounts: making change, distributing identical objects with caps, sums of several dice, partitions into restricted parts. Whenever choices are independent and combine by adding, the product of one polynomial per choice handles every interaction at once.

When the total is small enough to list, or the choices are not independent, listing or casework is shorter, and unlimited identical objects with no caps are plain stars and bars.

## How
1. For each independent part, write a polynomial or series whose coefficient of $x^k$ counts the ways that part contributes $k$.
2. Multiply them together.
3. Read off the coefficient of $x^N$, which counts the ways to reach a total of $N$.
4. Simplify first with $\frac{1}{1 - x} = 1 + x + x^2 + \cdots$ and $1 + x + \cdots + x^m = \frac{1 - x^{m+1}}{1 - x}$.

The ways to make $10$ cents from pennies, nickels and dimes are counted by the coefficient of $x^{10}$ in $\frac{1}{(1 - x)(1 - x^5)(1 - x^{10})}$, which is $4$: ten pennies, a nickel and five pennies, two nickels, or a dime.

## Why it works
Multiplying sums of powers of $x$ produces one term for every combination of choices, one term from each factor, and the exponents add. Collecting like terms groups the combinations by their total, so the coefficient of $x^N$ is the number of combinations that reach $N$.

{{figure:product}}

## Formulas it uses
- [[stars-and-bars]]: $\frac{1}{(1 - x)^k} = \sum \binom{n + k - 1}{k - 1}x^n$, the coefficient for unlimited supplies of $k$ kinds.
- [[multinomial-theorem]]: expands a power of a sum, each coefficient counting the ways to choose its terms.
- [[probability-generating-functions]]: the same product for random variables, where the coefficient of $x^k$ is the probability of a total of $k$, as for the sum of several dice.

## Common traps
- Using $\frac{1}{1 - x}$ for a part that is capped at $m$; that needs $1 + x + \cdots + x^m$.
- Forgetting that a product of polynomials counts unordered combinations of the parts, not orders.
- Expanding everything by brute force instead of using closed forms and subtracting the capped terms.

## Contest profile
Usually the organizing tool for a distribution count with caps; the coefficient is then extracted with stars and bars after a subtraction or two.
`

});

Object.assign(window.MATH_DETAILS, {

"extremal-principle": String.raw`
## When to use
Existence and impossibility claims about a finite configuration: a graph, a set of points, a tournament, a set of numbers. Look at the object that is largest or smallest in some sense, the longest path, the closest pair, the smallest counterexample, because being extreme gives it a property the other objects lack. A configuration with no extreme element, such as the positive reals, offers nothing to take.

## How
1. Choose a quantity to make extreme: a length, a distance, a size, a number of wins.
2. Take an object where it is largest or smallest; one exists because the configuration is finite or the values are positive integers.
3. Use the extremeness: nothing is longer, closer or smaller.
4. Derive a contradiction, or read off the property you want.

In a round-robin tournament, a team $A$ with the most wins reaches every other team in at most two steps: either $A$ beat $B$, or $A$ beat some team that beat $B$. Otherwise $B$ beat $A$ and beat every team that $A$ beat, so $B$ won more games than $A$, which is impossible.

## Why it works
A finite set of numbers, or any nonempty set of positive integers, has a largest and a smallest member, so the extreme object exists. Being extreme is a property: nothing lies beyond it. A typical proof assumes the claim fails, takes the extreme object, and builds from the failure an object more extreme still, which cannot exist.

One use is common enough to have its own card: taking a smallest counterexample and finding a smaller one is the [[minimal-counterexample|minimal counterexample]] proof, the extremal principle applied to the set of counterexamples, and the same argument as infinite descent.

{{figure:longest-path}}

The figure shows the classic use: in a longest path, every neighbor of the last vertex already lies on the path, or the path could be extended.

## Formulas it uses
No formula is needed; the method rests on the fact that a finite or positive-integer set has a largest and a smallest element.

## Common traps
- Taking the largest element of a set that may not have one, such as an infinite set of real numbers.
- Choosing a quantity whose extreme says nothing useful; try another measure.
- Forgetting ties: there may be several extreme objects, and the argument must work for whichever one is taken.

## Contest profile
Mostly olympiad, where it proves that a configuration exists or cannot; in answer-only contests it shows up as starting casework from the largest or smallest element.
`

});

Object.assign(window.MATH_DETAILS, {

"sprague-grundy": String.raw`
## Key forms
- in Nim, a position is a loss for the player to move exactly when the XOR of the pile sizes is $0$: $n_1 \oplus \cdots \oplus n_k = 0$
- every position of an impartial game has a Grundy value $g = \operatorname{mex}\{g(\text{options})\}$, the smallest nonnegative integer missing from its options' values
- a position is losing exactly when $g = 0$, and a sum of independent games has $g(G_1 + \cdots + G_m) = g(G_1) \oplus \cdots \oplus g(G_m)$

## Conditions
The game is impartial (both players have the same moves), finite, and ends when no move is possible, with the last mover winning.

## Why it works
In Nim the XOR of the pile sizes is a handle one controls: if it is nonzero, some pile has a leading bit that can be cleared to make the whole XOR zero, a move to a position that is losing for the opponent; if it is zero, every move breaks it. Sprague–Grundy generalizes this by giving each position its mex value. A position with $g = 0$ can only move to positions with $g \ne 0$, and a position with $g \ne 0$ has at least one move to a position with $g = 0$ (its other moves may stay nonzero: a Nim heap of $2$ can move to a heap of $1$). That is Nim's win-and-loss logic.

For a sum of two games with values $g_1$ and $g_2$, argue by induction on the positions, so that every option already obeys the rule. A move is made in one part, say to $G_1'$, giving the value $g(G_1') \oplus g_2$, which differs from $g_1 \oplus g_2$ because $g(G_1') \ne g_1$. So no option has the value $g_1 \oplus g_2$.

Every smaller value $x$ is reached. Let $y = x \oplus g_1 \oplus g_2$; its leading bit is set in $g_1$ or in $g_2$, say in $g_1$. Then $g_1 \oplus y \lt g_1$, so by the mex rule $G_1$ has an option of value $g_1 \oplus y$, and moving there gives $g_1 \oplus y \oplus g_2 = x$. So the mex of the options is exactly $g_1 \oplus g_2$, and more parts follow one at a time.

## Useful observations
- For a single game type, tabulating $g(0), g(1), \ldots$ by the mex rule usually shows a periodic pattern, and $g = 0$ marks the losing positions.
- When a game splits into independent parts, the whole is a loss exactly when the XOR of the parts' values is $0$.
- The winning move zeroes the XOR, treating each part as a Nim pile whose size is its Grundy value.

## Applications
Multi-pile take-away and token games, and games that separate into independent components.

## Contest profile
Multi-pile games on AIME and olympiad problems. The single-pile version is the losing-positions card, and Sprague–Grundy is the step up once the game separates into components.
`,

"erdos-szekeres": String.raw`
## Key forms
- $mn + 1$ distinct terms contain an increasing subsequence of length $m + 1$ or a decreasing one of length $n + 1$
- with $m = n$: any $n^2 + 1$ distinct reals contain a monotone subsequence of length $n + 1$
- the bound is sharp: $mn$ terms can avoid both

## Conditions
The terms are distinct real numbers, and the subsequences keep the original order of the terms.

## Why it works
Tag each term $x_i$ with $(u_i, d_i)$: the lengths of the longest increasing and longest decreasing subsequences ending at $x_i$. If $i \lt j$ and $x_i \lt x_j$ then $u_j \gt u_i$; if $x_i \gt x_j$ then $d_j \gt d_i$, so distinct terms always get distinct tags.

With $mn + 1$ terms but only $mn$ tags satisfying $u \le m$ and $d \le n$, the [[pigeonhole|pigeonhole principle]] forces some $u \ge m + 1$ or $d \ge n + 1$.

For sharpness, write $m$ blocks, each a decreasing run of $n$ terms, with every term of a later block larger than every term of an earlier one: $n, n - 1, \ldots, 1,\ 2n, \ldots, n + 1, \ldots$. An increasing subsequence takes at most one term from each block, so at most $m$, and a decreasing one stays inside one block, so at most $n$.

## Useful observations
- The proof is the technique worth carrying: to each term is attached the pair (length of the longest increasing subsequence ending there, length of the longest decreasing one), and any two terms have different labels, because the later term extends one of the earlier term's subsequences.
- The trigger is a problem asking to guarantee a monotone subsequence, or to show a sequence cannot avoid one.
- The labeling idea generalizes: pairing each element with two extremal statistics and counting the available pairs is a reusable pigeonhole setup.

## Applications
Guaranteeing a long monotone subsequence, and showing that a sequence cannot avoid one.

## Contest profile
Olympiad combinatorics, typically as a lemma, and a natural companion to the Pigeonhole Principle. The bound is sharp, achieved by blocks arranged so that both kinds of subsequence are short.
`,

"planar-graph-bound": String.raw`
## Key forms
- $e \le 3v - 6$ for a simple planar graph with $v \ge 3$ vertices
- $e \le 2v - 4$ for a triangle-free (in particular bipartite) planar graph
- every planar graph has a vertex of degree at most $5$

## Conditions
The graph is simple, with no loops or repeated edges, and planar. The bound runs one way only: violating it disproves planarity, but satisfying it proves nothing.

## Why it works
Euler's Formula $v - e + f = 2$ holds for any connected planar drawing. Every face is bounded by at least $3$ edges and every edge borders exactly $2$ faces, so $2e \ge 3f$, that is $f \le \frac{2e}{3}$; substituting into Euler's Formula gives $e \le 3v - 6$. A disconnected planar graph can have edges added between its pieces without crossings, which only raises $e$, so the bound holds for it too.

If the graph is triangle-free, every face needs at least $4$ edges, so $2e \ge 4f$ and $e \le 2v - 4$.

For the degree corollary, the degrees add up to $2e \le 6v - 12$, so their average is below $6$, and some vertex has degree at most $5$.

## Useful observations
- The bound proves non-planarity by counting: a graph with more edges than $3v - 6$ allows cannot be drawn without crossings. This settles $K_5$ immediately, since $10 \gt 3 \cdot 5 - 6 = 9$.
- For triangle-free graphs the sharper form is used, since every face then needs at least four edges. That is what disposes of $K_{3,3}$, which is bipartite with $9 \gt 2 \cdot 6 - 4 = 8$.
- A useful corollary is that every planar graph has a vertex of degree at most $5$, the starting point for planar coloring arguments.

## Applications
Proving that a graph is not planar, bounding the number of edges of a planar map, and degree arguments for planar graphs.

## Contest profile
AMC and AIME problems about maps, networks, and polyhedra, and olympiad graph theory. It is the corollary of Euler's Polyhedron Formula, the same identity read as a planar graph rather than a solid.
`,

"halls-marriage": String.raw`
## Key forms
- a matching saturates $X$ $\iff$ $\lvert N(S)\rvert \ge \lvert S\rvert$ for every $S \subseteq X$ — Hall's condition, where $N(S)$ is the set of neighbors of $S$
- the only obstruction to a full matching is a single deficient set $S$ with $\lvert N(S)\rvert \lt \lvert S\rvert$
- a $k$-regular bipartite graph always has a perfect matching

## Conditions
The graph is bipartite, with the applicants $X$ on one side and the jobs on the other. A matching saturates $X$ when every applicant gets a distinct job they are connected to.

## Why it works
The condition $\lvert N(S)\rvert \ge \lvert S\rvert$ for every $S \subseteq X$ is clearly necessary: a group of applicants adjacent to fewer jobs than its size cannot all be matched.

Sufficiency, by induction on $\lvert X\rvert$; one applicant is matched to any neighbor. Case 1: every nonempty $S \ne X$ has $\lvert N(S)\rvert \ge \lvert S\rvert + 1$. Match any $x$ to any neighbor $y$ and delete both. Every $N(S)$ loses at most $y$, so the condition still holds and the rest is matched by induction.

Case 2: some nonempty $S_0 \ne X$ has $\lvert N(S_0)\rvert = \lvert S_0\rvert$. Within $S_0$ and $N(S_0)$ the condition holds, so $S_0$ is matched by induction. For the rest, take $T \subseteq X \setminus S_0$; its new neighborhood, outside $N(S_0)$, has size
$$\lvert N(T \cup S_0)\rvert - \lvert N(S_0)\rvert \ge \lvert T\rvert + \lvert S_0\rvert - \lvert S_0\rvert = \lvert T\rvert,$$
so $X \setminus S_0$ is matched into the remaining jobs by induction, and the two matchings together saturate $X$.

For a $k$-regular bipartite graph, the $k\lvert S\rvert$ edges leaving $S$ all end in $N(S)$, which receives at most $k\lvert N(S)\rvert$ edges, so $\lvert N(S)\rvert \ge \lvert S\rvert$. Counting edges also gives $k\lvert X\rvert = k\lvert Y\rvert$, so the matching is perfect.

## Useful observations
- To prove a matching exists, Hall's condition is verified; to prove none exists, one deficient set is exhibited. That asymmetry makes the theorem practical, since disproof needs only a single example.
- Checking all $2^{\lvert X\rvert}$ subsets is rarely necessary. Structural arguments usually suffice: in a $k$-regular bipartite graph, counting the edges leaving $S$ shows $\lvert N(S)\rvert \ge \lvert S\rvert$ at once, so a perfect matching always exists.
- The standard dressings are assigning people to tasks, placing non-attacking rooks, and choosing distinct representatives from a family of sets.

## Applications
Systems of distinct representatives, Latin-square and tiling completions, and "can these be paired or assigned?" existence problems.

## Contest profile
Olympiad combinatorics: the whole task reduces to checking Hall's condition or naming the one set that fails it.
`

});

Object.assign(window.MATH_DETAILS, {

"dilworths-theorem": String.raw`
## Key forms
- the fewest chains (totally ordered subsets) covering a finite poset equals the size of its largest antichain (pairwise-incomparable subset)
- Mirsky's theorem, the dual: the fewest antichains covering a poset equals the length of its longest chain
- Erdős–Szekeres is the classic corollary: ordering points by first coordinate and comparing by second, chains are increasing subsequences and antichains decreasing ones

## Conditions
The poset is finite. Divisibility, containment, and dominance in two coordinates are the usual partial orders.

## Why it works
A chain and an antichain share at most one element, so at least as many chains as the largest antichain are always needed: the easy direction.

That this many suffice goes by induction on the size of the poset $P$. Remove a maximal element $a$; the rest, $P'$, has largest antichain size $k$ and is covered by chains $C_1, \ldots, C_k$. Every $k$-element antichain of $P'$ meets each $C_i$ once; let $x_i$ be the largest element of $C_i$ lying in some such antichain.

The $x_i$ form an antichain: if $x_i \lt x_j$, a $k$-antichain through $x_j$ meets $C_i$ at some $y \le x_i \lt x_j$, which is impossible. If $a$ is comparable to none of them, $P$ has a $(k + 1)$-antichain and the chains $C_1, \ldots, C_k, \{a\}$ do. Otherwise $a \gt x_i$ for some $i$. Then $K = \{a\} \cup \{z \in C_i : z \le x_i\}$ is a chain, $P \setminus K$ has no $k$-antichain, so by induction it needs only $k - 1$ chains, and with $K$ that is $k$.

For Mirsky's dual, label each element by the length of the longest chain ending at it. Equal labels are never comparable, so each label class is an antichain, and there are as many classes as the longest chain is long; a chain needs that many antichains anyway, one per element.

## Useful observations
- The setup is recognized as a partial order, where everything must be covered with few chains or a large incomparable family found.
- The theorem converts between the two, which is what makes it useful: bounding one side is usually much easier than the other.
- Erdős–Szekeres falls out by ordering terms by both index and value, a specialization that is often the quickest route into a sequence problem.

## Applications
Partitioning into monotone pieces, scheduling, and "cover with few chains" problems.

## Contest profile
Olympiad combinatorics. Building the right poset and quoting Dilworth or Mirsky is usually the cleanest path.
`,

"erdos-ko-rado": String.raw`
## Key forms
- an intersecting family of $k$-element subsets of an $n$-element set, with $n \ge 2k$, has at most $\binom{n - 1}{k - 1}$ members
- a star, every $k$-subset containing one fixed element, is intersecting and has exactly $\binom{n - 1}{k - 1}$ members
- when $n = 2k$ the $k$-subsets split into $\frac12\binom{2k}{k} = \binom{2k - 1}{k - 1}$ complementary pairs, and choosing one set from each pair always gives a family of the maximum size
- when $n \lt 2k$ every two $k$-subsets meet, so all $\binom nk$ of them form an intersecting family
- Katona's lemma: among the $n$ arcs of $k$ consecutive points on a circle of $n \ge 2k$ points, an intersecting family contains at most $k$

## Conditions
Every member has exactly $k$ elements, and $n \ge 2k$. For families of subsets of mixed sizes the right bound is different (see Useful observations).

## Why it works
Step 1, Katona's lemma. Place the $n$ points around a circle, and let an arc be a set of $k$ consecutive points. Suppose an intersecting family contains the arc $A = \{0, 1, \ldots, k - 1\}$. Any other arc that meets $A$ either starts at one of the points $1, \ldots, k - 1$ or ends at one of the points $0, \ldots, k - 2$. Pair the arc that starts at $j$ with the arc that ends at $j - 1$, for $j = 1, \ldots, k - 1$. Together the two cover $2k$ consecutive points, which are all different because $n \ge 2k$, so the two arcs are disjoint and at most one of them is in the family. That leaves at most $k - 1$ arcs besides $A$, and at most $k$ in all.

Step 2, [[double-counting|double counting]]. Count the pairs $(\sigma, F)$ where $\sigma$ is one of the $n!$ ways to write the elements around the circle in positions $0, 1, \ldots, n - 1$ and $F$ is a member of the family that forms an arc of $\sigma$. For each $\sigma$ there are at most $k$ such $F$, by Step 1, so there are at most $k \cdot n!$ pairs. For each $F$, the arrangements in which it is an arc are counted by choosing the starting position ($n$ ways), the order of $F$ inside its arc ($k!$), and the order of the rest ($(n - k)!$). So

$$|\mathcal F| \cdot n \cdot k!\,(n - k)! \le k \cdot n!, \qquad |\mathcal F| \le \frac{k \cdot n!}{n \cdot k!\,(n - k)!} = \frac{(n - 1)!}{(k - 1)!\,(n - k)!} = \binom{n - 1}{k - 1}.$$

The circle is the go-between that makes the count possible.

Step 3, the case $n = 2k$ directly. Two $k$-subsets of a $2k$-set are disjoint exactly when they are complements, so an intersecting family takes at most one set from each complementary pair, and any choice of one per pair is intersecting. There are $\frac12\binom{2k}{k}$ pairs, and this equals $\binom{2k - 1}{k - 1}$.

## Useful observations
- Without the size condition, an intersecting family of subsets of an $n$-set has at most $2^{n - 1}$ members, since it cannot contain both a set and its complement; all sets through one fixed element reach this.
- The proof shows where $n \ge 2k$ is used: only to make the paired arcs disjoint. Below that threshold the paired arcs overlap, and the bound fails, as $n \lt 2k$ makes every pair of $k$-sets intersect.
- The circle method is a model for other extremal proofs: find a small structure in which the bound is easy, then average over all copies of it.

## Applications
Bounding the number of committees, teams, or subsets in which every two share a member, and recognizing when the answer is a star, all sets through one person or element.

## Contest profile
An olympiad result about families of sets, recognized by a condition that every two chosen subsets of a fixed size overlap. It is quoted for the bound, and its circle proof is a standard example of double counting.
`,

"sperners-theorem": String.raw`
## Key forms
- the largest antichain in the subsets of an $n$-element set has size $\dbinom{n}{\lfloor n/2\rfloor}$, attained by all subsets of the middle size
- the LYM inequality: $\alt{\sum_{A}\dbinom{n}{\lvert A\rvert}^{-1} \le 1}{\dbinom{n}{\lvert A_1\rvert}^{-1} + \dbinom{n}{\lvert A_2\rvert}^{-1} + \cdots \le 1}$ over any antichain of subsets

## Conditions
An antichain is a family of subsets with none containing another. The bound is for families of subsets of one $n$-element set, with no restriction on sizes.

## Why it works
Count maximal chains $\varnothing \subset \{x_1\} \subset \{x_1, x_2\} \subset \cdots$, one for each of the $n!$ orderings of the set. A set of size $k$ lies on exactly $k!(n - k)!$ of them: its own elements first, in any order, then the rest. A chain can pass through at most one member of an antichain, so
$$\sum_A \lvert A\rvert!\,(n - \lvert A\rvert)! \le n!,$$
which, divided by $n!$, is the LYM inequality.

Since $\binom{n}{\lvert A\rvert} \le \binom{n}{\lfloor n/2\rfloor}$ for every size, each term is at least $\binom{n}{\lfloor n/2\rfloor}^{-1}$, so the antichain has at most $\binom{n}{\lfloor n/2\rfloor}$ members, and the middle layer attains it.

## Useful observations
- The construction is immediate: every subset of size $\lfloor n/2\rfloor$ is taken. Proving that no larger family exists is the real content.
- The LYM inequality is the more flexible form, since it weights subsets by size and so handles families with mixed sizes, which the plain bound does not.

## Applications
Committees where no committee contains another, divisor sets with no divisibility relations, and extremal families of sets.

## Contest profile
Olympiad extremal set theory. Two things are carried: the size of the largest family, and the LYM inequality as the lever.
`,

"polya-enumeration": String.raw`
## Key forms
- $Z_G = \frac{1}{\lvert G\rvert}\alt{\sum_g\prod_k t_k^{\,c_k(g)}}{\left(t_1^{c_1(g_1)}t_2^{c_2(g_1)}\cdots + t_1^{c_1(g_2)}t_2^{c_2(g_2)}\cdots + \cdots\right)}$, the cycle index, with $c_k(g)$ the number of $k$-cycles of $g$
- substituting $t_k = m$ recovers Burnside's count of colorings with $m$ colors
- substituting $t_k = \alt{\sum_j y_j^{\,k}}{y_1^{\,k} + y_2^{\,k} + \cdots + y_m^{\,k}}$ gives a generating function whose coefficients count colorings with a prescribed number of each color
- for rotations of an $n$-bead necklace, $Z_{C_n} = \frac1n\alt{\sum_{d \mid n}\varphi(d)\,t_d^{\,n/d}}{\left(t_1^{\,n} + \cdots + \varphi(n)\,t_n\right)}$

## Conditions
$G$ is a finite group acting on the positions. A coloring is fixed by $g$ exactly when it is constant on each cycle of $g$.

## Why it works
Burnside counts orbits by averaging fixed points, and Pólya refines "fixed" into a generating function through each symmetry's cycle structure. A coloring is fixed by $g$ exactly when it is constant on every cycle of $g$, so weighting by colors gives $\prod_k(\text{sum over colors of color}^k)^{c_k(g)}$, and averaging over $G$ gives the cycle index. With $m$ colors and no weights, each cycle has $m$ choices, so $t_k = m$ gives Burnside's count.

For the necklace, the rotation by $j$ places splits the $n$ beads into $\gcd(j, n)$ cycles of length $\frac n{\gcd(j, n)}$. A rotation of order $d$ therefore has $\frac nd$ cycles of length $d$, and the rotations of order $d$ are $\varphi(d)$ in number, which gives the term $\varphi(d)\,t_d^{\,n/d}$.

## Useful observations
- For plain orbit counts, Burnside's Lemma is enough.
- The refinement is needed for counts such as bracelets with exactly three red beads.

## Applications
Counting colorings with a prescribed number of each color, up to symmetry, in necklaces, bracelets, and similar patterns.

## Contest profile
Needed only for colorings with a fixed color distribution up to symmetry. Rare and olympiad-tier.
`,

"probability-generating-functions": String.raw`
## Key forms
- $\alt{G_X(s) = E[s^X] = \sum_kP(X = k)\,s^k}{G_X(s) = P(X=0) + P(X=1)s + P(X=2)s^2 + \cdots}$
- $E[X] = G_X'(1)$ and $\operatorname{Var}(X) = G_X''(1) + G_X'(1) - G_X'(1)^2$
- $G_{X+Y} = G_XG_Y$ for independent $X$ and $Y$, and the coefficient of $s^k$ is $P(X = k)$

## Conditions
$X$ takes nonnegative integer values. The sums of independent variables are independent sums.

## Why it works
$G_X(s) = \sum_kP(X = k)s^k$ stores the whole distribution. Differentiating and setting $s = 1$ pulls down factors of $k$: $G'(1) = E[X]$ and $G''(1) = E[X(X - 1)]$, which gives the variance. Independence multiplies the PGFs, because $E[s^{X+Y}] = E[s^X]\,E[s^Y]$.

## Useful observations
- For a sum of independent nonnegative integer variables, the distribution is one polynomial expansion of the product of the PGFs.
- A single fair die has PGF $\frac{s + s^2 + \cdots + s^6}{6}$, and $n$ dice have that to the $n$th power.
- The moments come from derivatives at $1$ and the probabilities from coefficients.

## Applications
Distributions of sums of independent counts, and the mean and variance together.

## Contest profile
A convenience for sums of independent counts, essentially ordinary [[generating-function-method|generating functions]] in probabilistic dress.
`,

"konigs-theorem": String.raw`
## Key forms
- in a bipartite graph, the size of a maximum matching equals the size of a minimum vertex cover
- the maximum independent set has size $n$ minus the maximum matching, where $n$ is the number of vertices — the Kőnig–Egerváry form
- a matching of size $k$ bounds the cover from below, and a cover of size $k$ bounds the matching from above; when they agree, both are optimal

## Conditions
The graph is bipartite. The theorem genuinely fails without it: a triangle has a maximum matching of size $1$ and a minimum vertex cover of size $2$.

## Why it works
Any vertex cover must contain an endpoint of every matched edge, and matched edges share no endpoints, so cover $\ge$ matching always. For equality, let the sides be $X$ and $Y$ and let $M$ be a maximum matching. Call a path alternating if its edges alternate between unmatched and matched, starting with an unmatched edge. Let $Z$ be the set of vertices reachable by an alternating path from an unmatched vertex of $X$, and take $K = (X \setminus Z) \cup (Y \cap Z)$.

$K$ is a cover. Take an edge $xy$ with $x \in X$. If $x \notin Z$, then $x \in K$. If $x \in Z$, an alternating path reaches $x$ along its matched edge or starts there, so an unmatched edge $xy$ extends it and puts $y$ in $Z$. If $xy$ is matched, $x$ is not a starting point, so the path reached $x$ through $y$, and again $y \in Z$, so $y \in K$.

$K$ has exactly $|M|$ vertices. Each $y \in Y \cap Z$ is matched, since otherwise the path to it would be augmenting and $M$ could be enlarged; its partner is then in $Z$, so not in $K$. Each $x \in X \setminus Z$ is matched, since unmatched vertices of $X$ are in $Z$. So every vertex of $K$ is matched, no matched edge has both ends in $K$, and $|K| \le |M|$.

It is a min-max duality, equivalent to Hall's Marriage Theorem and a special case of max-flow/min-cut. The independent-set form follows because a set is independent exactly when its complement is a vertex cover.

## Useful observations
- It converts between two bounds of very different difficulty. Exhibiting a matching of size $k$ bounds the cover from below, and exhibiting a cover of size $k$ bounds the matching from above; when the two agree, both are optimal and the equality is proved.
- The complementary reading is often what a problem wants: the largest independent set is the complement of the smallest vertex cover, so it also computes maximum independent sets in bipartite graphs.
- Bipartiteness is checked first, since configurations that look bipartite sometimes contain an odd cycle.

## Applications
Covering and packing problems on grids and bipartite structures, such as the fewest lines covering all the marked cells of a board and the most non-attacking rooks on marked cells.

## Contest profile
Olympiad combinatorics on grids and bipartite structures. The min-max duality is the tool, paired with Hall's Theorem, its existence-flavored twin.
`,

"turans-theorem": String.raw`
## Key forms
- a $K_{r+1}$-free graph on $n$ vertices has $e \le \left(1 - \frac1r\right)\frac{n^2}{2}$ edges, with equality for the Turán graph, the complete $r$-partite graph with parts as equal as possible
- Mantel's theorem, $r = 2$: a triangle-free graph has at most $\lfloor n^2/4\rfloor$ edges, attained by the balanced complete bipartite graph

## Conditions
The graph is simple and has no clique on $r + 1$ vertices. The exact maximum, when $r$ does not divide $n$, is the number of edges of the Turán graph with parts of sizes differing by at most one.

## Why it works
Step 1, Mantel ($r = 2$). In a triangle-free graph the two ends of an edge $uv$ have no common neighbor, so $d(u) + d(v) \le n$. Adding over the $e$ edges, each vertex $v$ is counted $d(v)$ times:
$$\sum_v d(v)^2 \le ne, \qquad \sum_v d(v)^2 \ge \frac{\left(\sum d(v)\right)^2}n = \frac{4e^2}n,$$
by [[cauchy-schwarz|Cauchy-Schwarz]], so $e \le \frac{n^2}4$.

Step 2, the general bound, by induction on $n$. For $n \le r$ even the complete graph has $\frac{n(n-1)}2 \le \left(1 - \frac1r\right)\frac{n^2}2$ edges. Otherwise, if $G$ has no $K_r$, the bound for $r - 1$ is smaller and applies. If it has a $K_r$ on a set $A$, then $A$ holds $\binom r2$ edges, each outside vertex has at most $r - 1$ neighbors in $A$, and the other $n - r$ vertices hold at most $\left(1 - \frac1r\right)\frac{(n - r)^2}2$ edges by induction.

Adding, $e \le \binom r2 + (r - 1)(n - r) + \frac{r - 1}{2r}(n - r)^2 = \frac{r - 1}{2r}\left(r^2 + 2r(n - r) + (n - r)^2\right) = \left(1 - \frac1r\right)\frac{n^2}2$. The Turán graph with $r$ parts of size $\frac nr$ misses exactly the edges inside parts, so it has $\binom n2 - r\binom{n/r}2 = \left(1 - \frac1r\right)\frac{n^2}2$ edges.

## Useful observations
- The shape is an extremal question: how many edges can a graph have before a clique of a given size is unavoidable. The bound answers it and the Turán graph shows it cannot be improved.
- Mantel's case is the one that appears at contest level, and proving it directly is short: for any edge, its endpoints share no neighbor, so their degrees sum to at most $n$.
- In the contrapositive, a problem gives many edges and asks for a clique: exceeding the bound guarantees one exists without having to construct it.

## Applications
Maximum edges without a clique, and guaranteeing a clique from a large edge count.

## Contest profile
Olympiad extremal graph theory, with Mantel occasionally surfacing on harder problems. The extremal example, the balanced complete multipartite graph, is remembered, not just the number.
`,

"graph-coloring": String.raw`
## Key forms
- $\chi(G) \le \Delta + 1$ — greedy coloring, where $\Delta$ is the maximum degree
- $\chi(G) \le \Delta$ for every connected graph except complete graphs and odd cycles — Brooks' theorem
- $G$ is bipartite $\iff \chi \le 2 \iff$ $G$ has no odd cycle ($\chi = 1$ when there are no edges)
- $\chi(G) \ge \omega(G)$, the size of the largest clique, and $G$ planar $\implies \chi \le 4$ — the Four Color Theorem

## Conditions
The coloring is proper, so adjacent vertices get different colors, and the graph is simple. Greedy coloring works in any vertex order.

## Why it works
Greedy coloring in any order uses at most $\Delta + 1$ colors: each vertex sees at most $\Delta$ colored neighbors, so a color is free. A clique of size $\omega$ needs $\omega$ different colors, which gives the lower bound.

Two colors suffice exactly when there is no odd cycle. An odd cycle cannot alternate two colors. Conversely, in each component pick a vertex and color by the parity of the distance from it; an edge between two vertices of equal parity would close an odd walk, and an odd closed walk contains an odd cycle.

The other two Key forms are quoted, not proved here. Brooks' Theorem is R. L. Brooks, "On colouring the nodes of a network", Proceedings of the Cambridge Philosophical Society 37 (1941), 194–197. The Four Color Theorem is proved, with computer checking, in N. Robertson, D. Sanders, P. Seymour and R. Thomas, "The four-colour theorem", Journal of Combinatorial Theory, Series B 70 (1997), 2–44.

## Useful observations
- The chromatic number is bounded from both sides: the greedy bound caps it above, and any clique caps it below, so exhibiting a $k$-clique together with a $k$-coloring settles $\chi = k$ exactly.
- The bipartite test is the one used most: producing a single odd cycle is usually the fastest way to prove that three colors are needed.
- The greedy bound is rarely tight; Brooks' theorem sharpens it to $\Delta$, which is worth knowing when the bound looks one too large.

## Applications
Scheduling, map, and conflict problems, bipartiteness tests, and [[invariants-coloring|coloring arguments]].

## Contest profile
Scheduling, map, and conflict problems on the AMC and AIME, plus olympiad coloring arguments. The everyday facts are the greedy $\Delta + 1$ bound and "bipartite if and only if no odd cycle."
`,

"probabilistic-method": String.raw`
## When to use
An olympiad claim that some object exists, such as a coloring with no monochromatic structure, a subset with a property, or a cut with many edges, when building one explicitly is hard but a random object usually works. It proves existence only and gives no way to find the object, and a failure probability above $1$ proves nothing.

## How
1. Choose a random way to build the object, often coloring or selecting each element independently.
2. Either list the bad events and show their probabilities add to less than $1$, or define a quantity $X$ and compute $E[X]$.
3. Conclude that some outcome avoids every bad event, or that some outcome has $X$ at least its average.

Every graph with $m$ edges has a cut of at least $\frac m2$ edges. Color each vertex red or blue at random: each edge joins two colors with probability $\frac12$, so the expected number of crossing edges is $\frac m2$, and some coloring has at least that many.

## Why it works
An average is always reached: if every outcome had $X < c$, the average would be below $c$, so $E[X] \ge c$ forces some outcome with $X \ge c$. For bad events, the chance that at least one happens is at most the sum of their chances, so if that sum is below $1$, some outcome has none of them. Both turn a probability calculation into a proof that a good object exists, without ever naming it.

## Formulas it uses
- [[expected-value]]: linearity gives the expected number of good or bad structures without knowing how they interact.
- [[basic-probability]]: the union bound, that the chance of at least one bad event is at most the sum of their chances.

## Common traps
- A union bound that adds to $1$ or more, which proves nothing.
- Forgetting that the average is reached on both sides: some outcome is at least the average and some is at most.
- A random construction that does not produce the objects the problem asks about.

## Contest profile
Olympiad only: it proves existence without a construction, which answer-only contests never ask for.
`

});

// Detail bodies added for dense medium-importance cards.
Object.assign(window.MATH_DETAILS, {

"transfer-matrix-method": String.raw`
## When to use
Counting sequences, colorings of a strip or tilings of a $k \times n$ board where each next choice depends only on the last few, especially when $n$ is large or a general formula is wanted. When a recursion would need several sequences that feed into each other, the matrix keeps them organized. For strings with a rule about neighbors, see [[restricted-sequences|Counting Restricted Sequences (State Machines)]]; for walks on a small figure, the same rounds done by hand are [[walk-counting-dp|Counting Walks Step by Step]].

## How
1. Choose states that record just enough of the recent past to decide which next choices are allowed.
2. Build the matrix $M$ with $M_{ij}$ equal to the number of ways state $i$ can be followed by state $j$.
3. The sequences of length $n$ from state $i$ to state $j$ number $(M^n)_{ij}$; add over the allowed starts and ends.
4. For circular arrangements, take the trace of $M^n$.
5. For a closed form, use the characteristic polynomial of $M$, which gives the recursion the counts satisfy.

Binary strings with no two consecutive $1$s, with states "last digit $0$" and "last digit $1$": $M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$, since a $0$ may be followed by either digit and a $1$ only by a $0$. The characteristic polynomial $x^2 - x - 1$ gives $a_n = a_{n-1} + a_{n-2}$, and the circular strings of length $n$ number $\operatorname{tr} M^n$: $1, 3, 4, 7, 11, \ldots$, the Lucas numbers.

## Why it works
Matrix multiplication adds over the states in between: $(M^2)_{ij} = \sum_k M_{ik}M_{kj}$ counts the two-step walks $i \to k \to j$, and in general $(M^n)_{ij}$ counts the $n$-step walks from $i$ to $j$ through the allowed transitions, which are exactly the valid sequences. The trace counts the walks that return to their starting state, which are the valid circular arrangements. A $k \times k$ matrix satisfies its own characteristic polynomial, so every entry of $M^n$ obeys a linear recursion of order at most $k$.

## Formulas it uses
- [[matrix-multiplication]]: the rule $(AB)_{ij} = \sum_k A_{ik}B_{kj}$, which is exactly a sum over the state in between.
- [[linear-recurrence]]: turns the characteristic polynomial of $M$ into a closed form for the counts.

## Common traps
- States that remember too little, so the matrix allows forbidden patterns.
- An off-by-one in the length: $n$ symbols make $n - 1$ transitions.
- Counting circular arrangements with $\mathbf u^{\top} M^n \mathbf v$ instead of the trace.

## Contest profile
Rare on answer-only contests, where a two- or three-state recursion usually does the same job; it organizes larger state spaces in olympiad problems.
`,

"subset-sum-facts": String.raw`
## Key forms
- $\alt{\sum_{S \subseteq A}\sum_{x \in S}x = 2^{\,n-1}\sum_{x \in A}x}{\text{(sum of all subset sums)} = 2^{\,n-1}(a_1 + a_2 + \cdots + a_n)}$ — each element lies in exactly $2^{n-1}$ of the $2^n$ subsets
- if $A$ has at least one odd element, exactly half the subsets, $2^{n-1}$ of them, have an even sum
- equally many subsets have even size as odd size, for $n \ge 1$ — the binomial identity at $x = 1$, $y = -1$

## Conditions
$A$ has $n$ elements. The sum-parity split needs one odd element; with no odd element every subset sum is even and the split fails.

## Why it works
Fix one element $x$. Pairing each subset that contains $x$ with that subset minus $x$ is a bijection, so $x$ sits in exactly half of all subsets, $2^{n-1}$ of them. Weighting each element by how often it appears gives $\sum_S\sum_{x \in S}x = 2^{n-1}\sum_x x$.

For parity, pick an odd element $t$: toggling $t$ in or out, the symmetric difference with $\{t\}$, flips a subset's sum parity and is a bijection, so even-sum and odd-sum subsets are equinumerous, $2^{n-1}$ each.

## Useful observations
- For a sum over all subsets, each element appears in exactly $2^{n-1}$ of them, so the total is $2^{n-1}$ times the sum of the set, with nothing listed.
- The sum-parity split rests on one bijection, and the case with no odd element is the one to check before quoting the result.
- The size-parity split is different and always holds, by the [[binomial-theorem|Binomial Theorem]] at $x = 1$, $y = -1$.

## Applications
Sums over all subsets, counts of subsets with even or odd sum or size, and any additive statistic summed over a family.

## Contest profile
AMC and AIME "sum over all subsets" and "how many subsets have even sum" problems collapse to one line; the same appearance-counting idea, each element or pair counted a fixed number of times, generalizes to summing any additive statistic over a family.
`,

"tail-sum-expectation": String.raw`
## Key forms
- $\alt{E[X] = \sum_{k=1}^{\infty}P(X \ge k)}{E[X] = P(X \ge 1) + P(X \ge 2) + P(X \ge 3) + \cdots}$ for a nonnegative integer $X$
- $E[X] = \displaystyle\int_0^{\infty}P(X \gt t)\,\mathrm{d}t$ for $X \ge 0$ — the continuous analog, the area above the distribution function
- $\alt{P(\max \lt k) = \prod_i P(X_i \lt k)}{P(\max \lt k) = P(X_1 \lt k)P(X_2 \lt k)\cdots P(X_n \lt k)}$ for independent draws — the tail of a maximum is one product

## Conditions
$X$ takes nonnegative integer values for the sum, and the sum starts at $k = 1$ with $\ge$ and not $\gt$. Starting at $k = 0$ adds a spurious $1$.

## Why it works
Write $X$ as a sum of indicators of its own tail: $X = \sum_{k \ge 1}\mathbf 1[X \ge k]$, since a value of $X = m$ makes exactly the first $m$ indicators equal to $1$. Taking expectations and using linearity, $E[X] = \sum_{k \ge 1}P(X \ge k)$.

Equivalently, it is a swap of summation order: $\sum_k P(X \ge k) = \sum_k\sum_{m \ge k}P(X = m) = \sum_m m\,P(X = m)$. The continuous version uses $X = \int_0^\infty \mathbf 1[X \gt t]\,\mathrm{d}t$ and takes expectations the same way.

The maximum is below $k$ exactly when every draw is, and independence turns that event's probability into the product $\prod_i P(X_i \lt k)$. For a geometric wait, $\sum_{k \ge 1}(1 - p)^{k-1} = \frac1{1 - (1 - p)} = \frac1p$.

## Useful observations
- It is used whenever $P(X \ge k)$ is easier to describe than $P(X = k)$, which happens far more often than not.
- Expected maxima are the flagship case: $P(\max \lt k)$ is a product over the independent draws, so the tail is one subtraction, while the exact distribution of the maximum requires a difference of two such products.
- For a geometric wait, $P(X \ge k) = (1 - p)^{k-1}$ sums to $\frac1p$.

## Applications
Expected maximum or minimum of independent draws, expected waiting times, and expectations whose "at least $k$" event is simple.

## Contest profile
An AIME expected-value problem where the distribution is messy but the event of reaching at least a given value is a one-liner is the signal to use the tail sum. It is the discrete cousin of the survival-function integral seen in continuous problems.
`

});

Object.assign(window.MATH_DETAILS, {

"exponential-generating-functions": String.raw`
## Key forms
- $\alt{\hat A(x) = \sum_{n \ge 0}a_n\frac{x^n}{n!}}{\hat A(x) = a_0 + a_1x + a_2\frac{x^2}{2!} + a_3\frac{x^3}{3!} + \cdots}$
- $\widehat{A\cdot B}(x) = \hat A(x)\hat B(x)$ means $\alt{c_n = \sum_k\binom nk a_kb_{n-k}}{c_n = \binom n0a_0b_n + \binom n1a_1b_{n-1} + \cdots + \binom nna_nb_0}$, the labeled product
- $e^x$ is one structure on each label set, $e^x - 1$ a nonempty set, $\frac1{1 - x}$ a linear order, and $\exp(\text{connected})$ counts structures built from connected pieces

## Conditions
The objects are labeled. The coefficient of $\frac{x^n}{n!}$ gives the count $a_n$, so the final factor $n!$ must be restored when reading off a coefficient.

## Why it works
Weighting the $n$th term by $\frac1{n!}$ makes the product of two EGFs reindex as
$$\frac{c_n}{n!} = \sum_k\frac{a_k}{k!}\cdot\frac{b_{n-k}}{(n-k)!}, \qquad c_n = \sum_k\binom nka_kb_{n-k}:$$
exactly the number of ways to split the $n$ labels between two labeled structures. So EGF multiplication is the labeled analogue of choosing, which ordinary generating functions would undercount.

The basic series are read off the same way: $e^x$ has every $a_n = 1$, one structure on each label set; $e^x - 1$ drops the empty set; and $\frac1{1 - x} = \sum n!\frac{x^n}{n!}$ counts the $n!$ orders. For $\exp(C) = \sum_k\frac{C^k}{k!}$: by the product rule $C^k$ counts ordered lists of $k$ connected structures on disjoint label sets that cover all the labels, and the $k$ blocks are distinct sets, so each unordered collection is listed $k!$ times.

## Useful observations
- EGFs are the right tool whenever the count involves choosing which labels go to which part.
- Exponentiating an EGF partitions the labels into an unordered collection of that structure, which is how [[derangements|derangements]], set partitions, and labeled trees come out.
- Forgetting the final factor of $n!$ when extracting $a_n$ is the standard slip.

## Applications
Derangements, surjections, set partitions, and permutation-structure counts that ordinary generating functions undercount.

## Contest profile
Advanced olympiad and Putnam counting, where EGFs handle counts that ordinary generating functions handle badly.
`,

"gap-method": String.raw`
## When to use
"No two of these are adjacent": people who must not sit next to each other, books of one subject that must be separated, binary strings with no two consecutive $1$s, or choosing $k$ numbers from $1$ to $n$ with no two consecutive. Items that must stay together instead of apart are [[counting-blocks|glued into blocks]].

## How
1. Arrange the unrestricted items first, counting their orders if they are distinct.
2. Count the gaps they leave: $n$ items in a row leave $n + 1$ gaps, the two ends included, and $n$ items in a circle leave $n$.
3. Choose distinct gaps for the restricted items, $\binom{n + 1}{k}$ ways in a row.
4. Multiply by $k!$ if the restricted items are distinct.

Four boys and three girls stand in a row with no two girls adjacent. The boys stand in $4! = 24$ orders and leave $5$ gaps; choosing $3$ of them takes $\binom53 = 10$ ways, and the girls stand in $3! = 6$ orders. Total $24 \cdot 10 \cdot 6 = 1{,}440$.

## Why it works
Once the unrestricted items are in place, two restricted items are adjacent exactly when they share a gap, so the arrangements with no two adjacent are exactly those that put the restricted items in distinct gaps. Each choice of distinct gaps, together with an order of the items, gives one arrangement, and each arrangement comes from one such choice. With identical items it says that $k$ non-consecutive numbers can be chosen from $1$ to $n$ in $\binom{n - k + 1}{k}$ ways, since the other $n - k$ numbers leave $n - k + 1$ gaps. The figure shows the example's gaps.

## Formulas it uses
- [[non-adjacent-selection]]: $\binom{n - k + 1}{k}$ ways to choose $k$ of $n$ objects in a row with no two adjacent, the gap count with identical items.
- [[permutations-combinations]]: the orders of both kinds of items, and the binomial coefficient for choosing the gaps.

## Common traps
- Forgetting the two end gaps in a row, or counting end gaps around a circle, which has only $n$.
- Letting a gap hold more than one restricted item, which allows adjacency.
- Using gaps for "not all together", which is the total minus "all together".

## Contest profile
Usually the whole count for a non-adjacency condition, sometimes inside casework when the conditions are mixed.
`,


"matrix-tree-theorem": String.raw`
## Key forms
- the number of spanning trees of a graph is any cofactor of its Laplacian $L = D - A$, degree matrix minus adjacency matrix
- equivalently it is $\frac1n\lambda_1\lambda_2\cdots\lambda_{n-1}$, where $\lambda_1, \ldots, \lambda_{n-1}$ are the Laplacian eigenvalues left after removing one $0$; for a connected graph these are exactly the nonzero ones, while a disconnected graph has a second $0$ and no spanning tree (an edge plus an isolated vertex has eigenvalues $0, 0, 2$)
- for the complete graph $K_n$ it gives $n^{n-2}$

## Conditions
The graph is finite and may have multiple edges. Deleting any one row and the matching column gives the same determinant.

## Why it works
Step 1, the factorization. Orient each edge and let $B$ be the $n \times m$ incidence matrix, with $+1$ and $-1$ at the two ends of each edge. Then $BB^{\mathsf T} = D - A = L$. Deleting row $r$ of $B$ gives $B_r$, and the cofactor is $\det(B_rB_r^{\mathsf T})$.

Step 2, Cauchy–Binet. The Cauchy–Binet formula, a standard identity for determinants of such products, gives $\det(B_rB_r^{\mathsf T}) = \sum_S\det(B_r[S])^2$, over the sets $S$ of $n - 1$ edges, with $B_r[S]$ the columns in $S$.

Step 3, the lemma: $\det B_r[S]$ is $\pm1$ when $S$ is a spanning tree and $0$ otherwise. If $S$ is not a tree it is disconnected, and the rows of a component missing $r$ add up to $0$. If it is a tree, a leaf other than $r$ has a single $\pm1$ in its row; expanding along it leaves the same matrix for a smaller tree. So the cofactor counts spanning trees.

Step 4, eigenvalues. The coefficient of $\lambda$ in $\det(L - \lambda I)$ is, up to sign, the sum of the $n$ principal cofactors, which is $n\tau$ by Step 3. From $\det(L - \lambda I) = \prod(\lambda_i - \lambda)$ with $\lambda_0 = 0$, the same coefficient is $\pm\lambda_1\cdots\lambda_{n-1}$. For $K_n$, $L = nI - J$ has the eigenvalue $n$ with multiplicity $n - 1$, so $\tau = \frac{n^{n-1}}n = n^{n-2}$.

## Useful observations
- Putting each degree on the diagonal and $-1$ for each edge builds $L$, and the row to delete is whichever makes the arithmetic easiest.
- The eigenvalue form is faster for symmetric graphs with known spectrum, such as cycles, complete graphs, and hypercubes.
- Applying it to $K_n$ must reproduce $n^{n-2}$, which catches sign and deletion errors.

## Applications
Counting spanning trees by one determinant, and the headline corollary [[cayleys-formula|Cayley's Formula]].

## Contest profile
Advanced olympiad and Putnam combinatorics: a daunting spanning-tree enumeration becomes one determinant.
`,

"lgv-lemma": String.raw`
## Key forms
- in a directed acyclic graph with sources $a_1, \ldots, a_k$ and sinks $b_1, \ldots, b_k$, the signed count of families of pairwise non-intersecting paths $a_i \to b_{\sigma(i)}$ is $\det[M_{ij}]$, with $M_{ij}$ the number of paths from $a_i$ to $b_j$
- when the only non-crossing way to match sources to sinks is $a_i \to b_i$, the determinant is the plain count

## Conditions
The graph is directed and has no cycles. The sources and sinks must be arranged so that every non-intersecting system is the identity matching, or else the signs of the other matchings must be accounted for.

## Why it works
Expanding the determinant, $\det[M_{ij}] = \sum_\sigma \operatorname{sgn}\sigma\prod_iM_{i\sigma(i)}$ counts every family of paths $a_i \to b_{\sigma(i)}$, intersecting or not, with the sign of its matching.

For an intersecting family, take the smallest $i$ whose path meets another, the first vertex $v$ on that path shared with another path, and the smallest $j$ whose path passes $v$; swap the parts of paths $i$ and $j$ after $v$. The new family is again intersecting, and the same $i$, $v$, $j$ are chosen in it, because nothing before $v$ changed and the vertices used by the other paths are the same. So the swap pairs the intersecting families off, and each pair has matchings differing by one transposition, of opposite signs. They cancel, and only the non-intersecting families remain.

## Useful observations
- The word "non-intersecting" in a problem statement is the cue.
- The standard applications are lattice paths forbidden to touch, and determinant formulas for plane partitions and tilings.
- Arranging sources and sinks so that only $a_i \to b_i$ is non-crossing makes every off-diagonal permutation drop out.

## Applications
Counting families of non-touching lattice paths, plane partitions, and tilings by a determinant.

## Contest profile
Olympiad and Putnam level, where seeing non-intersecting lattice paths as a determinant is behind many exact product-formula counts.
`,

"squared-binomial-sum": String.raw`
## Key forms
- $\alt{\sum_{k=0}^{n}\dbinom nk^2}{\dbinom n0^2 + \dbinom n1^2 + \cdots + \dbinom nn^2} = \dbinom{2n}{n}$ — the squares of one row of Pascal's triangle
- $\dbinom{2n}{n}\Big/4^n$ — the chance two people flipping $n$ fair coins each get the same number of heads

## Conditions
The identity is [[vandermonde|Vandermonde's Identity]] with $m = r = n$. The signed companion with alternating signs is a different sum with a different value.

## Why it works
Count the ways to choose $n$ things from $2n$, having split the $2n$ into two halves of size $n$. Any such choice takes some number $k$ from the first half and the remaining $n - k$ from the second, so the choices with a given $k$ number $\binom nk\binom n{n-k}$.

Since $\binom n{n-k} = \binom nk$, that is $\binom nk^2$, and summing over $k$ counts every choice exactly once. The total is $\binom{2n}{n}$.

The special case behaves differently from the general identity: the answer collapses to a single binomial coefficient instead of staying a convolution, which is what makes it usable in the middle of a computation.

## Useful observations
- A sum of squares of binomial coefficients is replaced by one coefficient, and in reverse a lone $\binom{2n}{n}$ can be opened up into $\sum_k\binom nk^2$ when a sum is needed to compare against another sum.
- Two people each flip $n$ fair coins; the chance they get the same number of heads is $\sum_k\binom nk^2/4^n$, which the identity turns into $\binom{2n}{n}/4^n$.
- By symmetry the two are equally likely to be ahead, so each wins with probability $\frac12\left(1 - \binom{2n}{n}/4^n\right)$.

## Applications
Closing a sum of squared binomial coefficients, coin-flip tie probabilities, and counting arrangements split into two equal halves.

## Contest profile
AIME uses it to close a sum that would otherwise need generating functions, and AMC uses the coin version. The signed companion, [[alternating-squared-binomials|the alternating sum of squared binomials]], comes from the same $(1 - x)^m(1 + x)^m$ expansion and is worth learning alongside it.
`,

"alternating-squared-binomials": String.raw`
## Key forms
- $\alt{\sum_{k=0}^{2n}(-1)^k\dbinom{2n}{k}^2}{\dbinom{2n}{0}^2 - \dbinom{2n}{1}^2 + \cdots + \dbinom{2n}{2n}^2} = (-1)^n\dbinom{2n}{n}$ — for an even upper index
- $\alt{\sum_{k=0}^{m}(-1)^k\dbinom mk^2}{\dbinom m0^2 - \dbinom m1^2 + \cdots} = 0$ for odd $m$ — no middle term
- $\alt{\sum_k(-1)^k\dbinom mk\dbinom m{r-k}}{\dbinom m0\dbinom mr - \dbinom m1\dbinom m{r-1} + \cdots}$ is the coefficient of $x^r$ in $(1 - x^2)^m$: zero for odd $r$ and $(-1)^{r/2}\dbinom m{r/2}$ for even $r$

## Conditions
The upper index is $m$, even or odd, and the sum runs over $k = 0, \ldots, m$. The unsigned companion is $\sum_k\binom nk^2 = \binom{2n}{n}$.

## Why it works
Compare the coefficient of $x^m$ on both sides of $(1 - x)^m(1 + x)^m = (1 - x^2)^m$.

On the left, expand each factor: $(1 - x)^m = \sum_j(-1)^j\binom mjx^j$ and $(1 + x)^m = \sum_i\binom mix^i$. Collecting $x^m$ needs $i + j = m$, so the coefficient is $\sum_j(-1)^j\binom mj\binom m{m-j}$, and $\binom m{m-j} = \binom mj$ turns it into $\sum_j(-1)^j\binom mj^2$.

On the right, $(1 - x^2)^m = \sum_t(-1)^t\binom mtx^{2t}$ contains only even powers. If $m = 2n$ is even, $x^m$ arises from $t = n$, contributing $(-1)^n\binom{2n}{n}$. If $m$ is odd there is no $t$ with $2t = m$, so the coefficient is $0$. Collecting $x^r$ instead of $x^m$ gives the third Key form in the same way: $\sum_k(-1)^k\binom mk\binom m{r-k}$ on the left, and $0$ or $(-1)^{r/2}\binom m{r/2}$ on the right.

## Useful observations
- A sum of squared binomials with alternating signs is one coefficient of $(1 - x^2)^m$, so the parity of the upper index is read first. An odd upper index means the answer is $0$ with no work, a common trap since the sum looks like it should be messy.
- The technique matters more than the closed form: the two expansions whose product simplifies are multiplied, and a single coefficient is compared.

## Applications
Sums of squared binomial coefficients with alternating signs, and products of two [[generating-function-method|generating functions]] that simplify.

## Contest profile
An AIME-level identity that shows up when a problem manufactures an alternating sum of squared binomial coefficients out of a counting argument or a product of two generating functions.
`,

"markovs-inequality": String.raw`
## Key forms
- for $X \ge 0$ and $a > 0$: $P(X \ge a) \le \frac{E[X]}{a}$
- applying it to $(X - \mu)^2$ gives Chebyshev: $P(\lvert X - \mu\rvert \ge k\sigma) \le \frac1{k^2}$
- the existence form: if $E[X] < a$, then $P(X < a) > 0$, so some outcome is below the average

## Conditions
$X$ is nonnegative. Without that, the discarded part of the expectation could be very negative and the proof fails.

## Why it works
Split the expectation at the threshold. Since $X \ge 0$, dropping the part below $a$ only lowers the average: $$E[X] \ge E\left[X\cdot\mathbf{1}_{X \ge a}\right] \ge a\cdot P(X \ge a).$$ The second step replaces $X$ by $a$ on the event $X \ge a$. Dividing by $a$ gives the inequality.

Chebyshev is a corollary: apply Markov to $Y = (X - \mu)^2$ with threshold $k^2\sigma^2$. Since $E[Y] = \sigma^2$, $P\left((X - \mu)^2 \ge k^2\sigma^2\right) \le \frac1{k^2}$, and that event is exactly $\lvert X - \mu\rvert \ge k\sigma$.

## Useful observations
- It shows that something cannot happen too often, or that a good case must exist.
- For a nonnegative integer count $X$ with $E[X] < 1$, some outcome has no bad events at all, the first-moment form of [[probabilistic-method|the probabilistic method]].
- The bound is crude, using only the mean, so it is the right tool when little is known about the distribution and the wrong one for a sharp estimate.

## Applications
Tail bounds from the mean, and existence arguments of the form "some outcome beats the average".

## Contest profile
Rare as a named result, but the reasoning that some term is at least the average appears constantly, paired with [[indicator-variables|linearity of expectation]], which computes the mean.
`,

"casework-method": String.raw`
## When to use
When one feature controls everything else: the largest element of a set, the first digit, how many times a value appears, where a special person sits, or the outcome of the first move. Probability problems use the same split, weighting each case by its probability. When the cases would be too many to list but the opposite of the condition has few, [[complementary-counting|complementary counting]] is the shorter route.

## How
1. Choose the feature to split on: the one that makes the rest of the count easy once it is fixed.
2. List the cases, and check that they do not overlap and that every object lies in one of them.
3. Count each case, usually with the multiplication principle.
4. Add the counts; for a probability, add each case's probability times the conditional probability inside it.

How many subsets of $\{1, 2, \ldots, 10\}$ have largest element twice their smallest? Split on the smallest element $m$. The largest is then $2m \le 10$, so $m \le 5$, and each of the $m - 1$ numbers strictly between is free, giving $2^{m - 1}$ subsets. The total is $1 + 2 + 4 + 8 + 16 = 31$.

## Why it works
If every object lies in exactly one case, adding the cases counts every object exactly once. Overlapping cases count shared objects twice, and missing cases leave objects out, so the cases must be disjoint and exhaustive; then $|S| = |S_1| + \cdots + |S_m|$. The split helps because fixing one feature usually makes the remaining choices independent, and independent choices multiply. The probability version is the law of total probability, the same addition with weights.

The figure shows the five cases of the example and their sizes.

## Formulas it uses
- [[permutations-combinations]]: counts each case once its feature is fixed, usually as a product of independent choices.
- [[conditional-probability]]: the law of total probability, $P(A) = P(A \mid B_1)P(B_1) + P(A \mid B_2)P(B_2) + \cdots$, casework with weights.

## Common traps
- Overlapping cases, such as "contains a $1$" and "contains a $2$", which count some objects twice.
- A forgotten case, most often an edge such as the empty set, a zero, or a tie.
- Splitting on a feature that does not simplify the rest, which multiplies the work instead of dividing it.

## Contest profile
The most common counting technique of all, usually with constructive counting inside each case; most AIME counting solutions are a few cases of products.
`,

"reflection-principle": String.raw`
## When to use
Grid paths that must stay on one side of a diagonal, vote counts in which one candidate is never behind, ticket queues in which change never runs out, and random walks that must not reach zero. The signal is a restriction on a path phrased with "never": never above, never trailing, never negative. It needs steps of one size in two directions, and a barrier that is not a line of the grid is not reflected into itself.

## How
1. Count all paths from the start to the end, ignoring the barrier.
2. Identify the bad paths: those that touch the barrier line.
3. Reflect each bad path across the barrier from its first touch onward; it becomes a path to the reflected endpoint.
4. Count the paths to the reflected endpoint, and subtract them from the total.

Paths of $3$ right and $3$ up steps that never rise above the line $y = x$: the bad paths touch $y = x + 1$, and reflecting across that line sends the endpoint $(3, 3)$ to $(2, 4)$. So there are $\binom63 - \binom62 = 20 - 15 = 5$ good paths, the Catalan number $C_3$.

## Why it works
Take a bad path and the first point where it touches the line $y = x + 1$. Reflecting every step after that point, so that right steps become up steps and up steps become right steps, produces a path from the same start to the mirror image of the endpoint. Reflecting again restores the original path. And every path to the mirrored endpoint must touch the line, because its end lies on the other side, so it has a first touch to reflect from. The reflection therefore matches the bad paths exactly with all paths to the mirrored endpoint, which a binomial coefficient counts.

The figure shows one bad path from $(0, 0)$ to $(4, 4)$ and its reflection after the first touch, which ends at $(3, 5)$.

## Formulas it uses
- [[grid-paths]]: paths with $m$ right and $n$ up steps number $\binom{m + n}{n}$, both for the total and for the reflected count.

## Common traps
- Reflecting across the wrong line: "never above $y = x$" makes the bad paths those touching $y = x + 1$, not $y = x$.
- Confusing never touching with never crossing; the two counts differ by one step of the barrier.
- Using one reflection when there are two barriers; that takes alternating reflections and inclusion-exclusion.

## Contest profile
Usually the whole solution once the path picture is drawn: the total number of paths minus the reflected count.
`,

"uniform-overcount": String.raw`
## When to use
Unordered groups from ordered lists, seatings around a round table, words with repeated letters, handshakes counted from both people's sides, necklaces: wherever the easy count lists each object several times. If some objects are built more often than others, as a double scoop is, split into cases instead.

## How
1. Count a related set of constructions that is easy to count, usually ordered.
2. Find how many constructions give one particular object, and check that this number $k$ is the same for every object.
3. Divide by $k$.
4. If some objects are built fewer times, count them separately, divide only the rest, and add them back.

Six people sit around a round table, rotations counting as the same: there are $6! = 720$ rows, and each circular seating reads as $6$ rows, one starting at each seat, so there are $\frac{720}{6} = 120$ seatings.

## Why it works
If every object is built exactly $k$ times, the constructions fall into groups of $k$, one group per object, so there are $k$ times as many constructions as objects. The division is exact only when the group sizes agree. Choosing two scoops from four flavors in order gives $16$ choices; a mixed pair is built twice but a double scoop only once, so dividing by $2$ gives the wrong $8$. Counting the $4$ doubles separately repairs it: $\frac{16 - 4}{2} + 4 = 10$.

{{figure:grid}}

When objects are built different numbers of times because they have extra symmetry, averaging over the symmetries gives the exact count, which is what Burnside's Lemma does.

## Formulas it uses
- [[permutations-combinations]]: $\binom nr = \frac{n!}{(n - r)!\,r!}$, ordered selections divided by the $r!$ orders of one group.
- [[circular-permutations]]: $(n - 1)!$ circular seatings, rows divided by the $n$ rotations.
- [[multiset-permutations]]: $\frac{n!}{n_1!\,n_2!\cdots}$, arrangements divided by the orders inside each block of identical items.

## Common traps
- Dividing when the overcount is not uniform: a double scoop, or a necklace with a repeating pattern, is built fewer times.
- Dividing by the wrong factor: a necklace that can also be flipped has $2n$ symmetries, not $n$.
- Dividing a count that missed some objects altogether; the method needs every object, each counted the same number of times.

## Contest profile
Usually one division inside a larger count, and the trap in many problems is an object with extra symmetry that is built fewer times.
`,

"odd-part-chains": String.raw`
## When to use
Whenever a condition says one number may not divide another, or forbids ratios that are powers of $2$. The same table with powers of $3$ in place of powers of $2$ handles ratios that are powers of $3$. A condition forbidding sums or differences is [[pairing-to-bound|pairing]], not chains.

## How
1. Write every number from $1$ to $n$ as $2^k m$ with $m$ odd.
2. Make a table with one row for each odd $m \le n$, listing $m, 2m, 4m, \ldots$ up to $n$; there are $\lceil n/2 \rceil$ rows.
3. Within a row each entry divides the next, so a valid set takes at most one entry from each row.
4. To reach the bound, take one entry per row with none dividing another; the largest entry of each row, the numbers above $n/2$, always works.

For $n = 10$ the rows are $1, 2, 4, 8$, then $3, 6$, then $5, 10$, then $7$, then $9$. Five rows allow at most five numbers, and $\{6, 7, 8, 9, 10\}$ has five with none dividing another.

## Why it works
Each number is $2^k m$ with $m$ odd in exactly one way, $k$ being its [[p-adic-valuation|2-adic valuation]] $v_2$, so every number lands in exactly one row. The top half reaches the bound: each odd $m \le n$ has exactly one multiple $2^k m$ in $\left(\frac n2, n\right]$, since doubling a number at most $\frac n2$ keeps it at most $n$, and no number there divides another, since its next multiple exceeds $n$.

Two numbers with the same odd part differ only in their power of $2$, so the smaller divides the larger, and a set with no element dividing another meets each row at most once. The rows are chains, and their number equals the size of the largest such set, which is the equality [[dilworths-theorem|Dilworth's Theorem]] promises; here the chains are found by hand.

The same table proves a classic result of Erdős: among any $n + 1$ numbers chosen from $\{1, 2, \ldots, 2n\}$, one divides another. There are only $n$ odd numbers up to $2n$, so two of the chosen numbers share a row, and the smaller divides the larger. The $n$ numbers from $n + 1$ to $2n$ show that $n + 1$ cannot be lowered.

## Formulas it uses
- [[pigeonhole]]: more chosen numbers than rows forces two of them into one row, which gives the upper bound and Erdős's $n + 1$ result.
- [[dilworths-theorem]]: the rows cover the numbers with as few chains as the largest set has elements, so the bound from the rows is exact; the method finds those chains by hand.

## Common traps
- Treating the top half as the only largest set: smaller entries also work when no entry divides an entry in another row, which matters when the question counts the sets.
- Assuming one entry per row is automatically valid: $3$ and $9$ lie in different rows, and $3$ divides $9$.

## Contest profile
Usually the whole argument in two halves: the rows give the upper bound, and the top half of the range shows it is reached.
`,

"strategy-stealing": String.raw`
## When to use
Two-player games with perfect information and no chance, in two situations. The board has a symmetry, a center point or a mirror line, or the position can be split into two identical halves, so one player can copy the other. Or the game cannot end in a draw and an extra piece or an extra move never hurts the player who has it, so the first player can borrow any strategy the second player might have. Games whose positions are small enough to label one by one are better handled by labeling.

## How
1. Look for a symmetry of the starting position. If the board has a center that a move could occupy, the first player should take it first; then the board is symmetric with the opponent to move.
2. Answer every move of the opponent with its mirror image. Check that the mirror move is always legal: it must not be the same move, and it must not be blocked by the move it answers.
3. Conclude that the copying player always has a reply, so in a game where the player unable to move loses, the copying player wins.
4. For strategy stealing, check that the game is finite, that it cannot end in a draw, and that an extra piece or move never hurts its owner. Then suppose the second player has a winning strategy, and let the first player make an arbitrary move and play that strategy as if they were second. Whenever the strategy calls for the square already taken by the extra piece, the first player makes another arbitrary move. The first player then wins, a contradiction, so the first player has a winning strategy.

## Why it works
A symmetry strategy keeps an invariant: after each move of the copying player, the position is symmetric. If the opponent has a legal move, its mirror image is legal in the symmetric position before that move, and it stays legal after it, because the move did not block its own image. So the copying player never runs out of moves and never makes the last move first.

Strategy stealing uses the fact that a finite game with no draws is a win for one of the players, which [[backward-induction|labeling positions backward]] proves by assigning every position a label. If the label of the start were a win for the second player, the borrowed strategy would make the first player win, which is impossible. In Chomp, a chocolate bar from which players alternately take a square together with every square above and to its right, and the player who takes the poisoned bottom-left square loses, the first player opens by taking only the top-right square. If some reply then won for the second player, that reply also removes the top-right square, so the first player could have played it first. So the first player wins every bar larger than one square.

## Formulas it uses
- [[sprague-grundy]]: two identical halves of an impartial game have the same Grundy value $g$, and $g \oplus g = 0$, so the position is a loss for the player to move; mirroring is the strategy that realizes this.

## Common traps
- Mirroring when the opponent can play on the center or the mirror line, where the image of the move is the move itself.
- Stealing in a game where moving can hurt, as when a player would rather pass, so the extra move is not harmless.
- Forgetting that strategy stealing proves a winning strategy exists without describing it; a question asking for the strategy needs more.
- Ignoring draws: in a game that can be drawn, stealing only shows that the first player does not lose.

## Contest profile
An AMC and AIME game technique, and a staple of olympiad combinatorics. Symmetry strategies decide many placement and take-away games in a line, and strategy stealing settles who wins games such as Chomp and Hex without describing the winning strategy.
`,

"backward-induction": String.raw`
## When to use
Two players take turns, there is no chance and no hidden information, every move makes progress toward the end, and the question asks who wins with best play, or how many starting positions up to $N$ are wins for the first or second player. Several piles, or a choice of which pile to play on, make it a game of Nim, which [[sprague-grundy|the Sprague–Grundy Theorem]] handles; dice or random draws make it a probability question instead.

## How
1. Fix the ending rule and label the end positions: when taking the last object wins, the empty pile is a loss for the player to move.
2. Go up in size, labeling each position winning if some move reaches a losing position and losing if every move reaches a winning one.
3. Watch for the labels to repeat, and check at least two full periods.
4. Prove the pattern: every move from a losing position reaches a winning one, and every winning position has a move to a losing one.
5. Count the positions with the label the question wants.

With moves of $1$ or $2$ coins, the losing positions are $0, 3, 6, \ldots$, the multiples of $3$, since from a multiple of $3$ every move leaves a remainder of $1$ or $2$, and from those a move returns to a multiple of $3$.

## Why it works
Every move leads to a smaller position, so by induction on size every position gets exactly one label. A player at a losing position must hand the opponent a winning position whatever they do, and a player at a winning position can always hand the opponent a losing one, so the labels describe best play. The labels of a position depend only on a fixed window of smaller labels, so they eventually repeat.

## Formulas it uses
- [[modular-basics]]: the losing positions usually form residue classes, so counting them up to $N$ is counting numbers in those classes.

## Common traps
- Mixing up the conventions: when taking the last object loses, the end labels flip and so does everything after.
- Declaring a period after too few terms.
- Counting first-player wins when the question asks for second-player wins.

## Contest profile
Mostly AMC and MATHCOUNTS: a short table of labels, its period, and a count up to a bound; the AIME has asked the same with an unusual set of moves.
`,

"coloring-arguments": String.raw`
## When to use
A region is to be tiled by dominoes, trominoes, or $1 \times k$ bars, a piece moves on a grid, or the question asks for the fewest pieces that block or touch every placement, and the answer is about whether something is possible or how small it can be.

## How
1. Choose a coloring every piece respects: a checkerboard for dominoes, $k$ diagonal stripes, colored by $(i + j) \bmod k$, for $1 \times k$ bars, or a set of marked cells.
2. Count how many cells of each color one piece covers.
3. Count the cells of each color in the region.
4. If no combination of pieces matches those counts, the tiling is impossible.
5. For a covering question, mark cells that every placement must touch; the number of marked cells is a lower bound on the pieces needed.
6. To count or understand a figure made of cells, checkerboard it and look at each color on its own; each half is often a simpler shape.

An $8 \times 8$ board with two opposite corners removed cannot be tiled by dominoes: every domino covers one dark and one light cell, but the removed corners share a color, leaving $30$ cells of one color and $32$ of the other.

{{figure:board}}

A checkerboard need not prove anything impossible; it can simply show structure. In a diamond of cells, the cells within $n$ steps of a center cell counting only horizontal and vertical steps, the cells of each color line up in a square array turned $45^\circ$, so the figure is the sum of two consecutive squares, one array per color.

## Why it works
Each piece covers a fixed number of cells of each color wherever it is placed, so the totals covered by any set of pieces are fixed combinations of those numbers. A region whose color counts are not such a combination cannot be covered exactly. A coloring proves impossibility only; matching counts do not by themselves show that a tiling exists.

## Formulas it uses
- [[modular-basics]]: stripe colorings by $(i + j) \bmod k$ make every $1 \times k$ bar cover one cell of each residue.

## Common traps
- A coloring the pieces do not respect, such as a checkerboard for $1 \times 3$ bars, which cover two cells of one color and one of the other in either order.
- Concluding that a tiling exists because the counts match.
- Forgetting that a $1 \times k$ bar may lie in a row or a column; the diagonal coloring handles both.

## Contest profile
AMC tiling and covering questions, often as a lower bound from marked cells, counting the cells of a grid figure by color, and olympiad impossibility proofs.
`,

"pairing-to-bound": String.raw`
## When to use
The question asks for the largest subset of $\{1, 2, \ldots, n\}$, or of another set, that never contains two elements with some property: summing to a fixed total, differing by a fixed amount, one double the other, or both in a forbidden pair. Divisibility conditions, where one element must not divide another, use the chains of [[odd-part-chains|odd parts]] instead.

The same grouping bounds selections outside number sets. At most one king fits in each $2 \times 2$ block of a chessboard without two attacking each other, so no more than $16$ kings fit on an $8 \times 8$ board, and one king in the same corner of every block reaches the bound.

## How
1. Find pairs of elements that are forbidden together, such as $k$ and $21 - k$ for the sum $21$.
2. When the forbidden links form chains rather than pairs, as $1, 6, 11, \ldots$ do for the difference $5$, find how many elements of one chain can be chosen with no two linked.
3. Cover the whole set with the pairs and chains, each element exactly once.
4. Add up the allowed amounts; that is the upper bound.
5. Build a subset that takes the allowed amount from every group, which shows the bound is reached.

The largest subset of $\{1, \ldots, 20\}$ with no two elements summing to $21$: the pairs $\{1, 20\}, \{2, 19\}, \ldots, \{10, 11\}$ cover the set, so at most $10$ elements fit, and $\{1, \ldots, 10\}$ has $10$.

## Why it works
If the subset had more elements than the groups allow, some group would contribute more than its allowance by the [[pigeonhole|pigeonhole principle]], and for a pair that means both elements, a forbidden combination. So the allowances add up to a true upper bound. An upper bound alone does not answer a "largest" question; the explicit subset shows nothing larger is needed.

## Formulas it uses
- [[pigeonhole]]: more elements than the groups allow forces some group to give too many.

## Common traps
- Groups that miss some elements, or use an element twice.
- Allowing one element per chain when a chain of length $\ell$ with only neighbors linked allows $\lceil \ell/2 \rceil$.
- Stopping at the upper bound without exhibiting a subset that reaches it.

## Contest profile
An AMC question in its plain form, sum-free or difference-free subsets, and an AIME or olympiad step when the groups are less obvious.
`,

"subset-avoiding-relation": String.raw`
## Distinguishing clues
- The condition is about pairs of chosen elements: no two sum to a target, differ by a fixed amount, are consecutive, or divide one another.
- The question asks either for the largest such subset or for how many there are.
- Not this pattern: a condition on a single element, such as being odd, which is ordinary counting, or a condition on triples, such as no three in arithmetic progression, which is much harder and needs other ideas.

{{figure:pairs}}

## Methods and Formulas to Try
The forbidden pairs organize the set into groups; the largest subset takes the most each group allows, and a count multiplies the choices across groups or runs a recursion along a chain.

### Methods to try
- [[pairing-to-bound]]: cover the set with pairs or chains of linked elements and add up what each can contribute, then build a subset that reaches the bound.
- [[odd-part-chains]]: for divisibility, write each number as an odd number times a power of $2$; numbers with the same odd part form a chain in which any two divide one another.
- [[recursive-counting]]: to count subsets of a chain with no two neighbors, condition on whether the last element is chosen, which gives a Fibonacci recursion.

### Formulas to try
- [[pigeonhole]]: too many chosen elements force two into one group.
- [[non-adjacent-selection]]: $\binom{n - k + 1}{k}$ subsets of size $k$ of $\{1, \ldots, n\}$ with no two consecutive.
- [[dilworths-theorem]]: the fewest chains covering a partial order equals the largest set with no two comparable, so a chain cover and a set of the same size with no two comparable prove each other optimal.

## Common traps
- Giving an upper bound without a subset that reaches it.
- Treating a chain as a pair and allowing one element where several fit.
- Forgetting the empty set when counting subsets.

## Contest profile
AMC problems ask for the largest sum-free or difference-free subset; AIME and olympiad versions count such subsets or disguise the forbidden relation.
`,

"monovariant": String.raw`
## When to use
A process of moves and a question about whether it must end, how long it can last, or what its final state looks like: numbers on a board replaced again and again, out-of-order neighbors swapped, chips passed between piles. The same move proves existence: to show that people can be split into two groups with some local property, start anywhere and keep fixing a person who violates it; a monovariant shows the fixing ends, and the end is the split that was wanted. Whether a state can be reached at all is a different question, answered with an [[invariants-coloring|invariant]].

## How
1. Write down exactly what one move does.
2. Look for a quantity every move changes in the same direction: a sum, a sum of squares, the number of out-of-order pairs, or a count of "bad" pairs.
3. Check that the change is strict and that the quantity takes only finitely many values, for example a nonnegative integer.
4. Conclude that the process stops, after at most as many moves as the quantity's starting value allows.
5. For existence, read off the property from the stopping point: no improving move is left.

Sorting $n$ items by swapping adjacent pairs that are out of order ends after at most $\binom{n}{2}$ swaps: each swap lowers the number of out-of-order pairs by exactly $1$, and that number starts at most $\binom{n}{2}$.

## Why it works
A nonnegative integer cannot decrease forever, and a quantity with finitely many possible values cannot increase forever, so only finitely many moves are possible. When the process stops, by definition no move applies, which is exactly the property an existence proof needs.

## Formulas it uses
No particular formula is needed; the argument rests on the fact that a strictly decreasing sequence of nonnegative integers is finite.

## Common traps
- A quantity that decreases but can take infinitely many values, such as one halving forever, which proves nothing about stopping.
- A move that leaves the quantity unchanged in some case; the change must be strict for every move.
- Concluding which final state is reached; a monovariant proves that the process ends, and an invariant usually pins down where.

## Contest profile
An olympiad combinatorics staple for termination and existence proofs, and on the AIME the idea behind questions asking for the largest possible number of moves.
`,

"tree-basics": String.raw`
## Key forms
- a tree on $n$ vertices has $n - 1$ edges
- any two of connected, acyclic, and $n - 1$ edges imply the third
- any two vertices of a tree are joined by exactly one path
- a tree with $n \ge 2$ vertices has at least two leaves
- adding any edge to a tree creates exactly one cycle, and removing any edge disconnects it
- a forest, a graph with no cycles, on $n$ vertices with $c$ components has $n - c$ edges

## Conditions
Finite simple graphs. A tree with one vertex has no edges and no leaves.

## Why it works
The two ends of a longest path in a tree are leaves: any other neighbor of an end would either extend the path or close a cycle. So a tree with at least two vertices has at least two leaves.

Removing a leaf and its edge leaves a smaller tree, still connected and still without cycles, with one vertex and one edge fewer. Repeating down to a single vertex with no edges shows that the number of edges is always one less than the number of vertices. Two different paths between the same two vertices would together contain a cycle, so the path is unique. Adding an edge $uv$ closes exactly one cycle, the unique $u$–$v$ path plus the new edge, and removing an edge disconnects its ends, since another path would make a cycle.

{{figure:leaves}}

The other two pairs: each component of a forest is a tree, so a forest with $c$ components has $n - c$ edges, and acyclic with $n - 1$ edges forces $c = 1$. A connected graph with a cycle stays connected when one cycle edge is removed; removing such edges until none is left gives a spanning tree, so connected with $n - 1$ edges means nothing was removed. For the leaf bound, removing a vertex of largest degree $\Delta$ leaves $\Delta$ branches, and each branch contains a leaf of the tree: a single vertex, or one of its two leaves not joined to the removed vertex.

## Useful observations
- The degrees of a tree add up to $2(n - 1)$, by the [[handshake-lemma|Handshake Lemma]], so the average degree is just under $2$.
- A tree has at least as many leaves as its largest degree.
- Every connected graph contains a spanning tree, so a connected graph on $n$ vertices has at least $n - 1$ edges.
- The labeled trees on $n$ vertices number $n^{n-2}$, which is [[cayleys-formula|Cayley's Formula]].

## Applications
Networks with no redundant links, counting edges and leaves from degree information, and spanning trees of graphs.

## Contest profile
Olympiad graph theory and occasional AIME problems that count leaves or edges from degrees, or prove that some structure is a tree.
`,

"tiling-a-board": String.raw`
## Distinguishing clues
- A region, usually a $1 \times n$, $2 \times n$, or $3 \times n$ strip or a square board, is to be covered exactly by tiles of given shapes, with no overlaps and no gaps.
- Either the number of tilings is asked, often for one length such as $n = 8$, or the question is whether a tiling exists, or how many tiles of one kind any tiling must use.
- Not this pattern: placing pieces that need not cover the board, such as non-attacking rooks or non-adjacent chairs, which are selection problems, [[non-adjacent-selection|Non-Adjacent Selection]] among them.

## Methods and Formulas to Try
For a count, build the tiling from one end; for an existence question, look for a coloring the tiles cannot match.

### Methods to try
- [[recursive-counting]]: look at the tiles covering the leftmost column. Each way they can sit leaves a shorter strip, and the count is the sum of the counts for those strips.
- [[transfer-matrix-method]]: for wider strips, where the tiles can stick out of the first column in several ways, record what sticks out as the state and count paths through the states.
- [[coloring-arguments]]: color the board so that every tile covers a fixed number of cells of each color, then compare with the color counts of the region; a mismatch proves that no tiling exists.
- [[invariants-coloring]]: for questions about how many tiles of one kind must be used, attach a weight or a coloring that each tile changes by a known amount.

### Formulas to try
- [[linear-recurrence]]: the counts for a strip of length $n$ satisfy a linear recurrence, solved in closed form by its characteristic roots; domino tilings of a $2 \times n$ strip give the Fibonacci numbers.
- [[multiset-permutations]]: a $1 \times n$ strip tiled with $j$ dominoes and $n - 2j$ squares is a row of $n - j$ tiles, so there are $\binom{n - j}{j}$ such tilings.

## Common traps
- Missing a way the tiles can cover the first column, such as two stacked horizontal dominoes beside one vertical one.
- Counting a tiling twice because two different first moves lead to the same picture; the first column has to be split into cases that cannot overlap.
- Wrong starting values: the empty strip has exactly one tiling, $t_0 = 1$.
- Trying to prove impossibility by checking areas only, when the areas match and a coloring is needed.

## Contest profile
An AMC and AIME counting pattern, most often a $2 \times n$ or $3 \times n$ strip with dominoes and one other tile, answered by a short recursion. Impossibility versions appear on olympiads and on harder AMC problems.
`,

"restricted-sequences": String.raw`
## Distinguishing clues
- The objects are strings or rows of length $n$, built left to right, and the rule is about neighbors or runs: no two $1$s adjacent, no three equal letters in a row, no forbidden word of length two or three.
- Because only the last few symbols matter, the count can be organized by what the string ends with.
- Not this pattern: a rule about the whole string, such as a fixed total number of $1$s with no restriction on position, which calls for ordinary combinations, or a selection of $k$ positions with none adjacent, the closed-form case, [[non-adjacent-selection|Non-Adjacent Selection]].

## Methods and Formulas to Try
The choice among the methods depends on what is asked: one length, a general formula, or a circular arrangement.

### Methods to try
- [[recursive-counting]]: classify the valid strings of length $n$ by how they end, and write the count in terms of shorter strings; for one specific length a short table is enough.
- [[transfer-matrix-method]]: when the states are many, or $n$ is large, or the arrangement is circular, put the allowed moves between states in a matrix and take its power.
- [[counting-blocks]]: when the rule is that certain symbols must stay together, glue them into one block first and count the arrangements of blocks.
- [[complementary-counting]]: when the rule is that a bad pattern is absent, and the bad cases are easier to count, subtract them from all $2^n$ strings.

### Formulas to try
- [[linear-recurrence]]: the counts by length satisfy a linear recurrence, solved in closed form from its characteristic polynomial.
- [[non-adjacent-selection]]: $\binom{n - k + 1}{k}$ strings with $k$ ones and no two adjacent.
- [[cayley-hamilton]]: shows the counts from a transfer matrix satisfy the recurrence of its characteristic polynomial.

## Common traps
- States that forget something the rule depends on, such as the length of the current run.
- Counting strings of length $n$ from a table for length $n - 1$ without checking the starting cases.
- Using a circular count with a linear recursion, where the two ends also have to match.

## Contest profile
An AIME counting pattern about binary or ternary strings with a forbidden pattern, usually solved by a small table of counts by ending, and occasionally by a transfer matrix.
`,

"organized-listing": String.raw`
## When to use
Use it when the objects are few, perhaps up to a few dozen, and a formula would need several cases of its own or does not exist: integer triangles with a given perimeter, ways to make a sum with restricted parts, paths on a small irregular board. It is also the check on a formula's answer for a small case. When the count is large and the objects have a product structure, [[constructive-counting|Constructive Counting]] is the right tool, and when the cases differ in kind rather than in one ordered quantity, [[casework-method|Casework]] is.

## How
1. Choose the quantity to order by, usually the largest or the smallest part, or the first position.
2. Write its possible values from smallest to largest.
3. For each value, list the objects with that value in order of a second quantity.
4. Use the problem's conditions to stop each row early instead of testing every candidate.
5. Count each row, then add the rows.

For three positive parts adding to $9$, ordered so that $a \le b \le c$ and grouped by the largest part $c$: $c = 3$ gives $(3, 3, 3)$; $c = 4$ gives $(1, 4, 4)$ and $(2, 3, 4)$; $c = 5$ gives $(1, 3, 5)$ and $(2, 2, 5)$; $c = 6$ gives $(1, 2, 6)$; $c = 7$ gives $(1, 1, 7)$. That makes $7$.

## Why it works
Putting the parts of each object in a fixed order, such as $a \le b \le c$, chooses one representative for each object, so no object is listed twice under different orders. Fixing the first quantity and then the second sorts the representatives the way a dictionary sorts words, and in that order every object has exactly one place. A list written in it can be checked row by row, and a missing or repeated object shows up as a gap or a repeat in a row. The method stops being practical when the rows grow long, which is the signal to look for a formula for one row.

## Formulas it uses
- [[triangle-inequality]]: in lists of triangles it bounds the largest side, which decides where each row starts and stops.
- [[partitions]]: an organized list of the parts of a number is a list of its partitions, and the card's formulas count the same objects for checking.

## Common traps
- Listing objects that differ only in order as different, when the problem counts them as one.
- Changing the ordering rule part-way through the list.
- Stopping a row at the wrong value because a condition such as the triangle inequality was checked loosely.
- Forgetting the extreme cases at either end of the list, such as the equal parts.

## Contest profile
A MATHCOUNTS and AMC 8 and 10 staple, and a habit that appears in harder problems as the check on a small case before a general count. It pairs with Casework and with the triangle inequality.
`,

"simulate-the-process": String.raw`
## When to use
Use it when the problem describes a rule applied step by step, such as players removed from a circle, a token moving on a board, or a number transformed again and again, and asks for the state after some number of steps. It is the right first move when the steps are few or the states are few, because then the process either ends quickly or repeats. When the process runs long and is defined by a formula, such as a remainder of a power, Finding the Period is the tool; when a probability is asked rather than a final state, [[states-recursion-prob|First-Step Analysis]] is.

## How
1. Write down the starting state completely: positions, values, and whose turn it is.
2. Apply the rule once and write the new state on the next line of a table.
3. Repeat, checking each new state against the earlier ones.
4. Stop when the process ends, or when a state repeats.
5. If a state repeats, the steps from its first appearance form a cycle; use the cycle length to jump to the step asked for.

Starting from $7$ and replacing a number by the sum of the squares of its digits gives $7, 49, 97, 130, 10, 1, 1, \dots$, which ends at $1$ after five steps.

## Why it works
The table is the process itself, so every recorded state is correct as long as the rule is applied correctly, and no theory is needed. A process with finitely many possible states cannot run forever without revisiting one, by the [[pigeonhole|pigeonhole principle]], and once a state repeats, the rule produces the same states after it as the first time, so the process is periodic from there on. Simulation stops being practical when the cycle is very long or the state is large, which is the point at which a formula for the state is needed instead.

## Formulas it uses
- [[pigeonhole]]: guarantees that a process with finitely many states eventually repeats one, which bounds how long the simulation can take.

## Common traps
- Recording only part of the state, such as the value without whose turn it is, so that a false repeat appears.
- Starting the count of steps at the wrong place, off by one at the end.
- Assuming the cycle starts at the first state, when it may start later.
- Applying the rule to a stale state after a removal or a move changed the order.

## Contest profile
An AMC 8 and 10 tool for games, eliminations, and repeated operations, and the first step in harder problems where the simulation reveals the pattern that a proof then confirms. It pairs with Finding the Period.
`,

"truth-tellers-logic": String.raw`
## Distinguishing clues
- People who always tell the truth or always lie, each making a statement about the others or about how many are lying.
- Clues about an arrangement, such as who finished where or who owns what, some of which may be false.
- Statements that mention each other, so their truth values depend on one another.
- Not this pattern: a probability question about random liars, where each statement is true with some probability, which is a conditional-probability problem.

## Methods and Formulas to Try
The data are truth values, so the unknown is a choice of who is truthful, and the statements check each choice.

### Methods to try
- [[casework-method]]: split on the one statement or person that decides the most, often the number of liars, and check each case against every statement.
- [[proof-by-cases]]: the cases must cover every possibility, so that the surviving one is forced and not merely possible.
- [[proof-by-contradiction]]: assume a person is truthful, follow what that forces, and reject the assumption when two forced facts disagree.

### Formulas to try
No formula is needed: the statements themselves are the data, and the work is the case check.

## Common traps
- Treating a liar's statement as giving no information, when its negation is a fact.
- Missing that statements like "exactly one of us is lying" are mutually exclusive, so at most one of them is true.
- Stopping at the first consistent assignment without checking that it is the only one.
- Forgetting the case in which everyone lies, or everyone tells the truth.

## Contest profile
An AMC 8 and 10 puzzle type, from knights and knaves to finishing orders, solved by a short, complete set of cases. It pairs with Casework.
`,

"drawing-without-replacement": String.raw`
## Distinguishing clues
- Objects drawn from a bag, deck, or drawer one at a time and not put back.
- A question about a particular draw, such as the color of the third ball, or about when the first object of a kind appears.
- A fixed number drawn together, with the count of each kind asked for, the [[hypergeometric|hypergeometric]] setting.
- Not this pattern: draws with replacement, where each draw is independent and the fractions do not change.

## Methods and Formulas to Try
Each draw changes what is left, and two facts tame that: products of shrinking fractions for sequences, and symmetry for positions.

### Methods to try
- [[symmetry-probability]]: every position in the drawing order is equally likely to hold any given object, so the $k$th draw behaves like the first.
- [[complementary-counting]]: "at least one red" is one minus the probability of drawing no red at all.
- [[states-recursion-prob]]: when the drawing stops on a condition, the state is what is left in the bag, and the probability satisfies a recursion in it.

### Formulas to try
- [[hypergeometric]]: the probability of exactly $k$ of a kind among $m$ drawn together.
- [[conditional-probability]]: the probability of a sequence of draws is the product of the conditional probabilities, each computed from what is left.

## Common traps
- Using the original fractions for later draws, as if each ball were put back.
- Multiplying by an extra factor for order when the draws are counted as a set.
- Forgetting that "the third draw is the first red" needs the first two to be blue.
- Adding the probabilities of overlapping events, such as "the first is red" and "the second is red".

## Contest profile
An AMC 10 and 12 probability setup, from a single product of fractions to symmetry arguments about the order of draws. It pairs with the hypergeometric distribution and with Symmetry Arguments.
`,
"working-backwards": String.raw`
## When to use
A process runs forward through a few steps, such as spending, sharing, doubling, or a chain of operations on a number, and the problem states where it ended and asks where it began. Each step can be undone: adding is undone by subtracting, "gave away half" by doubling.

It is the wrong move when a step loses information, such as rounding down, taking a remainder, or choosing among options, so that several starts lead to the same end; then an equation, or a check of every candidate, is needed. When the start is known and the end is asked for, simulate it forward instead.

## How
1. Write the final state that the problem gives.
2. List the steps in the order they happened, and write the inverse of each: subtract for add, halve for double, and for "gave away half of it and then $3$ more", add $3$ and then double.
3. Apply the inverses from the last step to the first, writing the state after each.
4. Check by running the original steps forward from the answer.

For instance, someone spends half of their money and then $3$ dollars more, twice, and has $6$ dollars left. Before the second round they had $2(6 + 3) = 18$, and before the first round $2(18 + 3) = 42$; forward, $42 \to 18 \to 6$.

## Why it works
Each step is a function $f_i$ from one state to the next, so $s_n = f_n(f_{n-1}(\cdots f_1(s_0)))$. When every $f_i$ is one-to-one, it has an inverse, and $$s_0 = f_1^{-1}\left(f_2^{-1}\left(\cdots f_n^{-1}(s_n)\right)\right).$$ The start is determined, and computing it this way never meets an unknown. The method stops working exactly where a step is not one-to-one: then the backward pass gives a set of possible starts, to be checked.

## Formulas it uses
- [[inverse-function-properties]]: the inverse of a composition undoes the last step first, $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$, which is why the steps are undone in reverse order.

## Common traps
- Undoing the steps in the order they happened instead of the reverse.
- Undoing "half of it, then $3$ more" as "double, then add $3$"; the $3$ was taken last, so it is put back first.
- Steps that round down or take remainders, where more than one start fits.
- Not checking the answer by running the process forward.

## Contest profile
An AMC 8 and AMC 10 staple for spending, sharing, and chains of operations on a number, usually a few steps long. The same backward pass from the end is how winning and losing positions in a game are labeled, by [[backward-induction|backward induction]].
`,
"combinatorial-nullstellensatz": String.raw`
## Key forms
- $n = 1$: a nonzero polynomial of degree $t$ has at most $t$ roots, so it is nonzero somewhere on any $t + 1$ values
- the first form: if $f$ vanishes on $S_1 \times \cdots \times S_n$, then $f = g_1h_1 + \cdots + g_nh_n$, where $g_i(x_i) = (x_i - s_{i1})\cdots(x_i - s_{ik_i})$ has roots exactly $S_i$ and $\deg h_i \le \deg f - |S_i|$
- the coefficient of $x^ay^b$ in $(x + y)^{a + b}$ is $\binom{a + b}{a}$, nonzero modulo a prime $p \gt a + b$ — the usual way the top coefficient is shown to be nonzero

## Conditions
The coefficients lie in a field: $\mathbb{Z}_p$ for a prime $p$, or the rationals or reals. The total degree of $f$ must equal $t_1 + \cdots + t_n$ exactly, so that the monomial is in the top-degree part; a nonzero coefficient on a monomial of lower degree proves nothing.

## Why it works
Suppose $f$ vanished at every point of the grid $S_1 \times \cdots \times S_n$.

First reduce $f$. On the grid, $g_i(x_i) = 0$, so a power $x_i^{m}$ with $m \ge |S_i|$ can be replaced by $x_i^{m - |S_i|}\left(x_i^{|S_i|} - g_i(x_i)\right)$, which has the same values on the grid and lower degree in $x_i$. Repeating gives a polynomial $\bar f$ with the same values on the grid and degree less than $|S_i|$ in each $x_i$.

Next, such a polynomial that vanishes on the grid is zero. For one variable, it has more roots than its degree. For $n$ variables, write it as a polynomial in $x_n$ whose coefficients are polynomials in the other variables: for each fixed choice of $s_1, \ldots, s_{n-1}$ it has $|S_n|$ roots and lower degree, so every coefficient vanishes on the smaller grid, and by induction every coefficient is zero. So $\bar f = 0$.

But each replacement turns a monomial into monomials of strictly lower total degree, and $x_1^{t_1}\cdots x_n^{t_n}$, with $t_i \lt |S_i|$, is never replaced. Since it has the top total degree, nothing else can create it, so its coefficient in $\bar f$ equals its nonzero coefficient in $f$. That contradicts $\bar f = 0$.

## Useful observations
- The work in an application is choosing the polynomial: a product of factors that vanish exactly at the bad choices, with the sets $S_i$ as the allowed choices.
- The top coefficient is usually a binomial or multinomial coefficient, and working modulo a prime larger than the degree keeps it nonzero.
- [[cauchy-davenport|The Cauchy–Davenport Theorem]] is the model application, with the polynomial $\prod_{c \in C}(x + y - c)$ over a set $C$ that would contain the whole sumset.

## Applications
Lower bounds on sumsets modulo a prime, covering the points of a grid or a cube by hyperplanes, zero-sum results such as the Erdős–Ginzburg–Ziv Theorem, and choosing values from lists so that no forbidden sum or difference appears.

## Contest profile
An olympiad tool behind some of the hardest combinatorics and additive number theory problems, where a clever polynomial and one binomial coefficient replace a long case analysis.
`,
"schurs-theorem": String.raw`
## Key forms
- Schur numbers $S(1) = 1$, $S(2) = 4$, $S(3) = 13$, $S(4) = 44$ — the largest $N$ with a $k$-coloring of $1, \ldots, N$ that has no one-color $x + y = z$
- $\{1, 4\}$ and $\{2, 3\}$ — a two-coloring of $1, 2, 3, 4$ with no one-color solution
- $R_k(3) \le \lfloor e \cdot k! \rfloor + 1$ — any $k$-coloring of the edges of a complete graph on that many vertices has a one-color triangle

## Conditions
The solution may have $x = y$, as in $2 + 2 = 4$. Requiring $x \ne y$ changes the numbers: two colors can then avoid a solution on $1, \ldots, 8$.

## Why it works
Turn the numbers into a graph. Take the vertices $0, 1, \ldots, N$ and color the edge between $i$ and $j$ with the color of the number $|i - j|$. A one-color triangle $i \lt j \lt l$ gives $$x = j - i, \quad y = l - j, \quad z = l - i, \qquad x + y = z,$$ all three of the same color.

So it is enough that $N + 1$ vertices force a one-color triangle in $k$ colors, which is the multicolor form of Ramsey's Theorem. Pick a vertex $v$. If there are at least $k(R_{k-1}(3) - 1) + 2$ vertices, then $v$ has at least $k(R_{k-1}(3) - 1) + 1$ edges, so by the pigeonhole principle at least $R_{k-1}(3)$ of them share a color $c$. Among those neighbors, an edge of color $c$ closes a triangle with $v$; if there is none, they use only $k - 1$ colors and contain a one-color triangle by induction. Starting from $R_1(3) = 3$, the bound $R_k(3) \le k(R_{k-1}(3) - 1) + 2$ unwinds to $\lfloor e \cdot k! \rfloor + 1$: $6$, $17$, $66$ for $k = 2, 3, 4$.

## Useful observations
- For two colors the bound is sharp: $\lfloor 2e \rfloor = 5$ and $S(2) = 4$. For three colors it gives $16$, against the true $14$.
- Schur's purpose was the congruence $x^n + y^n \equiv z^n \pmod p$: coloring the nonzero residues by their coset of $n$-th powers uses $n$ colors, so for every large prime $p$ some coset holds a solution of $x + y = z$, and dividing through gives a solution in nonzero residues.

## Applications
Colorings of the integers with a condition on sums, sum-free sets, and showing a congruence like $x^n + y^n \equiv z^n \pmod p$ always has nonzero solutions for large primes.

## Contest profile
It appears in olympiad problems that color the integers and ask for a one-color sum, where the difference graph turns them into Ramsey problems.
`,
"pentagonal-number-theorem": String.raw`
## Key forms
- $p(n) = \alt{\sum_{k \ne 0} (-1)^{k+1}\, p\!\left(n - \tfrac{k(3k - 1)}{2}\right)}{p(n - 1) + p(n - 2) - p(n - 5) - p(n - 7) + p(n - 12) + p(n - 15) - \cdots}$ — the recurrence, with $p(0) = 1$ and $p(m) = 0$ for $m \lt 0$
- $\frac{k(3k - 1)}{2}$ for $k = 1, -1, 2, -2, 3, -3, \ldots$ gives $1, 2, 5, 7, 12, 15, 22, 26, \ldots$ — the generalized pentagonal numbers
- partitions of $n$ into an even number of distinct parts minus those into an odd number: $(-1)^k$ when $n = \frac{k(3k \pm 1)}{2}$, and $0$ otherwise

## Conditions
An identity of formal power series: the coefficients of each power of $x$ agree. No question of convergence arises in a counting argument.

## Why it works
Expanding the product, each term picks distinct exponents, so the coefficient of $x^n$ counts the partitions of $n$ into distinct parts, each with sign $(-1)^{\text{number of parts}}$. The theorem says these cancel in pairs, except at pentagonal $n$.

Franklin's pairing does the canceling. Draw a partition into distinct parts as rows of dots, longest first. Let $s$ be the smallest part, and let $\sigma$ be the length of the slope: the number of rows, starting from the top, whose lengths go down by exactly $1$ each step. If $s \le \sigma$, remove the bottom row and add one dot to each of the top $s$ rows; if $s \gt \sigma$, remove the last dot of each of the $\sigma$ rows on the slope and make them a new bottom row. Each move changes the number of parts by one, so it flips the sign, and doing it twice returns the original partition.

The move fails only when the bottom row is itself part of the slope and $s = \sigma$ or $s = \sigma + 1$. Those are the shapes with $k$ rows of lengths $2k - 1, \ldots, k$, which add to $\frac{k(3k - 1)}{2}$, and with rows $2k, \ldots, k + 1$, which add to $\frac{k(3k + 1)}{2}$. Each is left alone with sign $(-1)^k$, which is the theorem.

Multiplying by the partition generating function $\frac{1}{(1 - x)(1 - x^2)\cdots}$ gives $1$, so for $n \ge 1$ the coefficient of $x^n$ in the product of the two series is $0$, and solving for $p(n)$ gives the recurrence.

## Useful observations
- The recurrence uses only about $\sqrt{n}$ earlier values, which is how tables of $p(n)$ are computed by hand: $p(10) = 42$ takes four terms.
- The signs come in pairs, $+ + - - + + \cdots$, because $k$ and $-k$ give the two pentagonal numbers $\frac{k(3k - 1)}{2}$ and $\frac{k(3k + 1)}{2}$ with the same sign.

## Applications
Computing partition numbers, and identities between partitions into distinct parts with an even and an odd number of parts.

## Contest profile
An olympiad-level identity, quoted for the recurrence or proved by Franklin's bijection; on the AIME, partition counts small enough to need it are counted directly.
`,
"hook-length-formula": String.raw`
## Key forms
- $h(c) = (\text{cells to the right of } c) + (\text{cells below } c) + 1$ — the hook length of a cell
- $f^{(n, n)} = \frac{(2n)!}{(n + 1)!\,n!} = C_n$ — two rows of length $n$, the hooks being $n + 1, n, \ldots, 2$ and $n, \ldots, 1$
- $\alt{\sum_{\lambda} (f^{\lambda})^2 = n!}{(f^{\lambda_1})^2 + (f^{\lambda_2})^2 + \cdots = n!}$ — over all shapes with $n$ cells

## Conditions
A standard Young tableau uses each of $1, \ldots, n$ once, increasing left to right along each row and top to bottom down each column, in a diagram whose rows are left-justified and never longer than the row above.

## Why it works
In any filling, the largest number $n$ must sit in a corner: a cell at the end of its row and the bottom of its column. Removing it leaves a filling of a shape with one cell fewer, so $f^{\lambda}$ is the sum of $f$ over the shapes obtained by removing one corner.

The proof checks that the hook formula satisfies this recurrence, which amounts to showing that the ratios $\frac{f^{\lambda - \text{corner}}}{f^{\lambda}}$ given by the formula add to $1$. Greene, Nijenhuis, and Wilf did it with a hook walk: start at a random cell, jump to a random other cell of its hook, and repeat until a corner is reached. The probability of ending at each corner turns out to be exactly that ratio, and probabilities add to $1$. The details are longer than a contest solution, so the formula is quoted, not proved here (C. Greene, A. Nijenhuis and H. S. Wilf, "A probabilistic proof of a formula for the number of Young tableaux of a given shape", Advances in Mathematics 31 (1979), 104–109).

## Useful observations
- A two-row tableau records, for each of $1, \ldots, 2n$, whether it went in the top row or the bottom row, and the column condition says the top row never falls behind: a [[ballot-problem|ballot sequence]]. So the hook formula reproduces the Catalan count.
- The count can be checked on small shapes by listing: for $(2, 1)$ the hooks are $3, 1, 1$, and $\frac{3!}{3} = 2$ fillings, with $2$ either beside or below $1$.

## Applications
Counting standard Young tableaux, two-row and rectangular arrays filled increasingly along rows and columns, and ballot-type sequences.

## Contest profile
AIME problems that fill a small array increasingly along rows and columns can be counted by hand; the formula is the shortcut, and it is quoted on olympiads.
`,
"round-robin-tournaments": String.raw`
## Distinguishing clues
- A tournament in which each of $n$ teams or players meets every other exactly once.
- Records given as wins, losses, and ties, or as points, such as $3$ for a win and $1$ each for a tie.
- A question about the number of games or ties, a team's possible record, or how many teams can finish with a given record.
- Not this pattern: a knockout tournament, where the loser leaves; there every game removes one player, so $n$ players need $n - 1$ games.

## Methods and Formulas to Try
Every game produces one win and one loss, or one tie, so the totals are known in advance: the wins plus the ties add to $\binom n2$, the wins equal the losses, and with no ties the average team wins $\frac{n - 1}{2}$ games. With points, each decided game gives out the points for a win and each tie the points for two ties, so the total points give the number of ties.

### Methods to try
- [[double-counting]]: count games once by pairs of teams and once by adding up the teams' records.
- [[extremal-principle]]: look at the team with the most wins, or the fewest; bounds on it often finish the problem.
- [[casework-method]]: split by the result of one key game, or by how many teams share a record.

### Formulas to try
- [[handshake-lemma]]: the teams are vertices and the games are edges of a complete graph, so the games played add up to twice the number of games.
- [[landaus-theorem]]: with no ties, it says exactly which lists of wins are possible.

## Common traps
- Counting each game twice, once for each team, and reporting $n(n - 1)$ games.
- Forgetting that a tie gives points to both teams, so a tied game gives out a different total from a decided one.
- Assuming every record is possible: any group of teams must win at least as many games as it plays among itself.
- Mixing up a round robin with a knockout tournament.

## Contest profile
An AMC 10 and AMC 12 setting, sometimes on the AIME as a probability that no two teams finish with the same record. The questions turn on fixed totals, or on the extreme team.
`,
"magic-squares": String.raw`
## Distinguishing clues
- A square grid whose rows, columns, and, in most problems, both diagonals have a common sum.
- Some entries given, and a missing entry or the common sum asked for.
- A set of numbers to be placed, such as $1$ to $9$, or nine given values.
- Not this pattern: a grid where only the rows and columns have equal sums with no other condition, or one with a product condition; the center argument below needs both diagonals.

## Methods and Formulas to Try
The $n$ rows together contain every entry once, so the magic sum is the total of the entries divided by $n$; for $1$ to $9$ it is $\frac{45}{3} = 15$. In a $3 \times 3$ square the middle row, the middle column, and the two diagonals all pass through the center $c$. Together they hold every entry once and the center three more times, so their total $4S$ equals the sum of all entries plus $3c$, which is $3S + 3c$, and $S = 3c$. Two entries opposite each other across the center then add to $2c$.

### Methods to try
- [[add-all-equations]]: add the row, column, and diagonal conditions, or a well-chosen group of them, to find the magic sum and the center.
- [[casework-method]]: once the center is known, try the possible positions of the largest or smallest entry.

### Formulas to try
- [[arithmetic-series]]: the total of $1$ to $n^2$ is $\frac{n^2(n^2 + 1)}{2}$, which gives the magic sum $\frac{n(n^2 + 1)}{2}$.

## Common traps
- Using the center rule in a square larger than $3 \times 3$, or in one without the diagonal condition.
- Dividing the total by $n^2$ instead of by $n$.
- Placing the even numbers of $1$ to $9$ on the edges; in the magic square they go in the corners.
- Forgetting that a square can be rotated or reflected, which matters when the question counts the squares.

## Contest profile
An occasional AMC problem, and an early AIME one, that gives part of a magic square or a variant of one. The magic sum and the center are always the first two facts to find.
`,
"product-of-uniforms": String.raw`
## Key forms
- $P(XY \ge c) = 1 - c + c\ln c$ — the complement, the region above the hyperbola
- $P(XY \le k) = \frac{k}{ab}\left(1 - \ln\frac{k}{ab}\right)$ — for $X$ uniform on $[0, a]$ and $Y$ on $[0, b]$, with $0 \lt k \le ab$, after rescaling to the unit square
- $f(t) = -\ln t$ on $(0, 1)$ — the density of the product, the derivative of $c - c\ln c$
- $P(XYZ \le c) = c\left(1 - \ln c + \frac{(\ln c)^2}{2}\right)$ — three uniform numbers, by the same integral one dimension up
- $E[XY] = \frac14$ — by independence, $E[X]\,E[Y]$, with no integral

## Conditions
$X$ and $Y$ are independent and uniform on $[0, 1]$, and the threshold $c$ is between $0$ and $1$; for $c \ge 1$ the probability is $1$. Whether the inequality is strict does not matter, since the curve $xy = c$ has no area. The logarithm is the natural one.

## Why it works
Two independent uniform numbers are a uniform point of the unit square, so the probability is an area, as in [[geometric-probability|geometric probability]], and the boundary $xy = c$ is a hyperbola, and [[area-under-curve|the area under it]] is a logarithm.

For $x \le c$ every $y$ in $[0, 1]$ works, since $xy \le x \le c$; that is a strip of area $c$. For $x \gt c$ the condition is $y \le \frac cx$, which is less than $1$, so that column contributes height $\frac cx$:
$$P(XY \le c) = c + \int_c^1 \frac cx\,\mathrm{d}x = c + c\left(\ln 1 - \ln c\right) = c - c\ln c.$$
The complement is $1 - c + c\ln c$, and the derivative of $c - c\ln c$ is $-\ln c$, the density. For $X$ on $[0, a]$ and $Y$ on $[0, b]$, the rescaled $\frac Xa$ and $\frac Yb$ are uniform on $[0, 1]$, and $XY \le k$ means their product is at most $\frac k{ab}$.

For three numbers, condition on $Z = z$: for $z \le c$ the event is certain, and for $z \gt c$ it has probability $\frac cz\left(1 - \ln\frac cz\right)$. Integrating,
$$P(XYZ \le c) = c + \int_c^1\frac cz\left(1 - \ln c + \ln z\right)\mathrm{d}z = c\left(1 - \ln c + \frac{(\ln c)^2}2\right).$$

## Useful observations
- Since $\ln c \lt 0$, the answer is more than $c$: a product is below $c$ more often than one factor alone, which has chance exactly $c$.
- Values to know: $c = \frac12$ gives $\frac12 + \frac12\ln2 \approx 0.847$, and $c = \frac14$ gives $\frac14 + \frac12\ln2 \approx 0.597$, with $\ln2 \approx 0.693$.
- An area ratio set by two points chosen uniformly on two sides of a triangle from a common vertex is such a product, by [[shared-angle-area-ratio|the shared-angle area ratio]].

## Applications
The chance that a product of two random numbers, or an area ratio set by two random points, falls below a threshold, and the distribution of a product of uniform numbers.

## Contest profile
Rare; it appears late on the AMC 12, when two random numbers or two random points on a triangle's sides set a product, and the chance that it is below a fraction is asked for. A logarithm among the answer choices, or answers given as intervals, is the sign.
`
});

// Parking Functions (P14, 2026-10-18).
Object.assign(window.MATH_DETAILS, {
"parking-functions": String.raw`
## Key forms
- $a_{(i)} \le i - 1$ for $i = 1, \ldots, n$ — the sorted form of a parking function, with entries from $0$ to $n - 1$
- $\#\{t : a_t \lt j\} \ge j$ for $j = 1, \ldots, n$ — the same condition read as counts: at least $j$ terms are less than $j$
- $\frac{(n+1)^n}{n+1} = (n+1)^{n-1}$ — Pollak's count: all preference strings on a circle of $n + 1$ spots, one in each class of $n + 1$ rotations

## Conditions
The sequence is ordered, so the cars are told apart, and values may repeat. With entries from $1$ to $n$ instead, the condition reads $a_{(i)} \le i$; subtracting $1$ from every entry turns one form into the other.

## Why it works
The idea is to put the cars on a circle, where every preference list works, and then pick out the lists that would also work on a street.

Take a circle of $n + 1$ spots numbered $0$ to $n$, and let each of the $n$ cars prefer any spot, which gives $(n+1)^n$ strings. Each car drives to its spot and takes the first free one going round. On a circle a car always finds a free spot, so all $n$ cars park and exactly one spot stays empty.

Adding the same number $c$ to every preference, mod $n + 1$, rotates the whole parking by $c$, so the empty spot moves by $c$. The $n + 1$ choices of $c$ give $n + 1$ different strings, and exactly one of them leaves spot $n$ empty. So $\frac{(n+1)^n}{n+1} = (n+1)^{n-1}$ strings leave spot $n$ empty.

Those are exactly the parking functions. If spot $n$ is empty, no car ever reached it, so no car went past spot $n - 1$: every preference is at most $n - 1$, and the spots $0, \ldots, j - 1$ were filled by cars that preferred one of them, so at least $j$ preferences are less than $j$. Conversely, suppose some spot $e \lt n$ is empty. The cars preferring a spot $\le e$ never pass $e$, since it is free, so they all park in the $e$ spots below it; then at most $e$ of them exist, and fewer than $e + 1$ preferences are less than $e + 1$.

## Useful observations
- $(n+1)^{n-1}$ is also [[cayleys-formula|Cayley's count]] of labeled trees on $n + 1$ vertices, and there are bijections between the two families.
- The parking functions that are already in increasing order are counted by the [[catalan-numbers|Catalan numbers]]: $1, 2, 5, 14, 42$ for $n = 1, \ldots, 5$. The condition $a_{(i)} \le i - 1$ is a lattice path staying on one side of the diagonal.
- The counts for $n = 1, \ldots, 5$ are $1, 3, 16, 125, 1296$, and $n = 2$ can be checked by listing: $00$, $01$, $10$.

## Applications
Counting strings with at least $j$ digits less than $j$ for each $j$, preference lists in which everyone gets a place, and sequences whose sorted form stays below a staircase.

## Contest profile
Rare; it appears as a late AMC 10 or 12 problem that disguises the definition as a condition on the digits of a string. Recognizing the definition is the step: after that the count is quoted, or Pollak's circle is rebuilt in a few lines.
`
});
Object.assign(window.MATH_DETAILS, {
"kruskal-katona": String.raw`
## Key forms
- $m = \binom{a_k}{k} + \binom{a_{k-1}}{k-1} + \cdots + \binom{a_t}{t}$ with $a_k \gt a_{k-1} \gt \cdots \gt a_t \ge t \ge 1$ — the $k$-cascade form of $m$, found greedily
- $\lvert\partial\mathcal F\rvert \ge \binom{a_k}{k-1} + \binom{a_{k-1}}{k-2} + \cdots + \binom{a_t}{t-1}$ — the least shadow of $m$ sets of size $k$, reached by the first $m$ sets in colex order
- $\lvert\mathcal F\rvert = \binom{x}{k} \implies \lvert\partial\mathcal F\rvert \ge \binom{x}{k-1}$ for real $x \ge k$ — Lovász's simpler form

## Conditions
$\mathcal F$ is a family of distinct $k$-element subsets of a finite set, and the shadow counts each $(k-1)$-subset once, however many members contain it.

## Why it works
The idea is that the shadow is smallest when the sets are packed as tightly as possible, and colex order, which lists the sets inside $\{1, \ldots, n\}$ before any set using $n + 1$, packs them: its first $\binom{a}{k}$ sets are all the $k$-subsets of $\{1, \ldots, a\}$, whose shadow is all $\binom{a}{k-1}$ of the $(k-1)$-subsets.

Step 1, the bound is reached. The first $m$ sets in colex order are all $k$-subsets of $\{1, \ldots, a_k\}$, then the sets containing $a_k + 1$ together with a $(k-1)$-subset of $\{1, \ldots, a_{k-1}\}$, and so on. Their shadow is exactly the cascade sum in the second Key form, one binomial for each block.

Step 2, nothing beats it. The standard proof replaces $\mathcal F$ by a compressed family of the same size whose shadow is no larger, by repeatedly swapping one element for a smaller one wherever that does not create a duplicate. A family that no swap changes is shown, by induction on $k$ and on the size of the ground set, to have a shadow at least the cascade sum. The compression step is the heart of it; this step is quoted, not proved here. A complete two-page proof is P. Frankl, "A New Short Proof for the Kruskal–Katona Theorem", Discrete Mathematics 48 (1984), 327–329.

## Useful observations
- Taking shadows repeatedly gives the least possible number of $j$-sets below a family, which bounds the faces of a simplicial complex.
- For $m = \binom{a}{k}$ exactly, the answer $\binom{a}{k-1}$ is the shadow of a complete family, which is the easy case to remember.
- It pairs with [[sperners-theorem|Sperner's Theorem]] and the LYM inequality, which bound families with no containments.

## Applications
Bounds on the number of edges covered by a set of triangles, on the faces of simplicial complexes, and on families of sets closed under taking subsets.

## Contest profile
An extremal set theory theorem from olympiad combinatorics, seldom quoted by name but behind several problems about how few smaller sets a family must cover. It pairs with Sperner's Theorem and the Erdős–Ko–Rado Theorem.
`
});
Object.assign(window.MATH_DETAILS, {
"dimension-arguments": String.raw`
## When to use
The problem asks how large a family can be when its members satisfy conditions on their sizes and pairwise intersections, especially parity conditions, and pigeonhole or double counting give a bound that is far from tight. Signals: odd and even sizes, exactly one or exactly $\lambda$ common elements, or sums that must vanish mod $2$. When the conditions are about sizes only, with no intersections, counting is usually enough.

## How
1. Encode each object as a vector: a set $S \subseteq \{1, \ldots, n\}$ becomes its $0$-$1$ incidence vector $v_S$.
2. Translate the conditions into dot products: $v_S \cdot v_T = \lvert S \cap T\rvert$, computed mod $2$ over $\mathbb{F}_2$.
3. Suppose $\sum c_S v_S = 0$ and dot both sides with one vector $v_T$; the conditions make every term vanish except $c_T(v_T \cdot v_T)$, so $c_T = 0$.
4. Conclude the vectors are independent, so there are at most $n$ of them.
5. Show the bound is reached, often by the simplest family, such as the $n$ single people as clubs.

For Oddtown, $v_S \cdot v_S = \lvert S\rvert \equiv 1$ and $v_S \cdot v_T \equiv 0 \pmod 2$, so dotting $\sum c_Sv_S = 0$ with $v_T$ leaves $c_T = 0$.

## Why it works
In an $n$-dimensional vector space, any $n + 1$ vectors are linearly dependent: some combination with not all coefficients zero adds up to $0$. So a family of independent vectors has at most $n$ members, and the problem reduces to proving independence.

The dot product is what connects the combinatorial conditions to independence: it turns intersection sizes into numbers that can be computed from the conditions alone. The method works over any field, and parity conditions call for $\mathbb{F}_2$, where $1 + 1 = 0$, so that even intersections become exactly $0$.

## Formulas it uses
This method uses no particular formula card: its one fact, that $n$-dimensional space holds at most $n$ independent vectors, is the definition of dimension.

## Common traps
- Working over $\mathbb{R}$ when the conditions are parities, where an even intersection is not zero.
- Forgetting to show the bound is reached.
- Dotting with a vector whose own dot product vanishes, which proves nothing about its coefficient.
- Applying it to conditions that are not about pairwise intersections, where the dot products tell nothing.

## Contest profile
An olympiad technique for extremal set families, the source of the Oddtown and Eventown theorems and of Fisher's inequality. It pairs with double counting and with incidence matrices, and is rarely needed below olympiad level.
`
});
Object.assign(window.MATH_DETAILS, {
"independent-events": String.raw`
## Key forms
- $P(A \cap B) = P(A)\,P(B)$ — the definition of independence, and the product rule it gives
- $P(A \mid B) = P(A)$ — the same condition when $P(B) \gt 0$: knowing $B$ does not change the chance of $A$
- $P(A_1 \cap \cdots \cap A_n) = P(A_1)\cdots P(A_n)$ — for mutually independent events, such as separate rolls
- $P(\text{at least one}) = 1 - (1 - p_1)\cdots(1 - p_n)$ — the complement of none happening, for independent events

## Conditions
Independence is a property of the probabilities, not of the story. Physically separate experiments, such as two dice or draws with replacement, are independent. Draws without replacement are not, because the first draw changes what is left. Three or more events need every subset to multiply, not just every pair.

## Why it works
By the definition of conditional probability, $P(A \cap B) = P(B)\,P(A \mid B)$. Saying that $B$ carries no information about $A$ means $P(A \mid B) = P(A)$, and substituting gives the product rule. The product form is taken as the definition because it is symmetric and still makes sense when $P(B) = 0$.

Independence is the probability version of [[constructive-counting|constructive counting]]. When two separate experiments have $m$ and $n$ equally likely outcomes, the pairs of outcomes are the $mn$ cells of a grid, all equally likely, and the event "$A$ on the first and $B$ on the second" is a rectangle of $a \cdot b$ cells. Its probability is $\tfrac{ab}{mn} = \tfrac am \cdot \tfrac bn$: the multiplication principle for counting, divided by the total, is the product rule.

$$P(A \cap B) = \frac{a \cdot b}{m \cdot n} = \frac{a}{m}\cdot\frac{b}{n} = P(A)\,P(B)$$

So the two ideas are one: building an outcome in independent stages multiplies the number of choices, and multiplying the probabilities of independent events is the same count divided by the same total. The product rule is the faster of the two when the stages have unequal chances, such as a biased coin, where there is no list of equally likely outcomes to count.

## Useful observations
- To test whether two events are independent, compute $P(A \cap B)$ and compare it with $P(A)P(B)$; intuition is unreliable.
- Disjoint events with positive probabilities are never independent: if one happens the other cannot.
- If $A$ and $B$ are independent, so are $A$ and not $B$, which gives the "at least one" formula.

## Applications
Repeated trials, products of chances for separate experiments, the "at least one" complement, and checking whether two conditions on one experiment are independent.

## Contest profile
An AMC staple in probability problems with separate rolls, flips, or spins, often paired with Complementary Counting for "at least one". It pairs with Conditional Probability & Bayes when the events are not independent.
`
});
Object.assign(window.MATH_DETAILS, {
"fencepost-counting": String.raw`
## Key forms
- $b - a + 1$ — the number of integers from $a$ to $b$, both ends included
- $\left\lfloor\tfrac{b - a}{d}\right\rfloor + 1$ — the terms $a, a + d, a + 2d, \ldots$ that do not pass $b$
- $n$ posts in a line make $n - 1$ gaps; around a closed loop they make $n$
- a fence of length $L$ with posts every $d$, ends included, has $\tfrac Ld + 1$ posts in a line and $\tfrac Ld$ around a loop

## Conditions
The ends are counted as stated: "from $a$ to $b$ inclusive" includes both, and a loop has no ends at all. When the length is not a multiple of the spacing, two readings differ. The posts at $0, d, 2d, \ldots$ that do not pass $L$ number $\left\lfloor\tfrac Ld\right\rfloor + 1$; if the far end must also get a post, with a shorter last gap, the line has $\left\lceil\tfrac Ld\right\rceil + 1$ posts (a $10$-foot fence with $4$-foot gaps has posts at $0, 4, 8, 10$: four).

## Why it works
Pair each gap with the post at its left end. In a line every post but the last starts a gap, so the gaps are one fewer than the posts. Around a loop every post starts a gap and the last gap returns to the first post, so the counts are equal.

For the integers from $a$ to $b$, subtracting $a - 1$ from each turns them into $1, 2, \ldots, b - a + 1$, a list whose length is its last entry. The steps of size $d$ work the same way after dividing by $d$.

## Useful observations
- When a count looks off by one, check a tiny case: from $3$ to $5$ there are $3$ numbers, not $2$.
- Posts on the sides of a rectangle share the four corners, so the total is the sum over the sides minus $4$.
- A calendar is a fence: from one Monday to the next is $7$ days apart but $8$ dates counted inclusively.

## Applications
Posts along a fence, trees along a road, pages in a range, days between dates, and the number of terms of an arithmetic sequence.

## Contest profile
An AMC 8 and early AMC 10 and 12 step inside word problems and the length of arithmetic sequences. It pairs with Arithmetic Sequence & Series and with counting the corners of a rectangle once.
`
});
Object.assign(window.MATH_DETAILS, {
"counting-shapes": String.raw`
## Distinguishing clues
- A figure of lines or a grid, and a question asking how many shapes of one kind it contains.
- Shapes of several sizes that share sides, so a large shape is made of small ones.
- An answer that a careless count by eye gets wrong: the large and middle-sized shapes are easy to miss.
- Not this pattern: lattice points or paths on a grid, which count points or routes, not the shapes the lines make.

## Methods and Formulas to Try
Every shape in such a figure is fixed by a few of the figure's lines or points: a rectangle by two horizontal and two vertical lines, a triangle cut from one corner by the two segments from that corner. Counting those choices counts each shape exactly once.

### Methods to try
- [[organized-listing]]: list the shapes by size, from the smallest piece up to the whole figure, and count the positions of each size.
- [[casework-method]]: split by a feature, such as the vertex at the top or the number of small pieces a shape is made of.
- [[constructive-counting]]: build a shape by choosing its bounding lines or vertices, one choice at a time.

### Formulas to try
- [[rectangles-in-grid]]: an $m \times n$ grid of lines has $\binom m2\binom n2$ rectangles, chosen by their two horizontal and two vertical lines.

## Common traps
- Missing the shapes made of several small pieces, especially the largest ones.
- Counting a shape twice, once from each corner, when listing by a corner.
- Counting a square of an oblique grid as a rectangle of the main grid, or missing tilted squares when they count ([[rectangles-in-grid|Rectangles in a Grid]] has the formula with them).
- Assuming every set of chosen lines bounds a shape; check the lines really meet in the figure.

## Contest profile
An AMC 8 and early AMC 10 and 12 setup with a picture, from triangles in a divided triangle to squares in a grid. It pairs with Organized Listing and with Rectangles in a Grid.
`
});
Object.assign(window.MATH_DETAILS, {
"disconnected-graph-edges": String.raw`
## Key forms
- a disconnected simple graph on $n$ vertices has at most $\binom{n-1}{2}$ edges, reached by a complete graph on $n - 1$ vertices and one isolated vertex
- so any graph on $n$ vertices with more than $\binom{n-1}{2}$ edges is connected
- a disconnected bipartite graph with parts of sizes $a \ge b$ has at most $(a - 1)b$ edges, reached by cutting off one vertex of the larger part

## Conditions
The graph is simple, with no loops or repeated edges. In the bipartite form every edge joins the two parts, and both parts are nonempty.

## Why it works
A disconnected graph splits its vertices into two nonempty groups, of sizes $k$ and $n - k$, with no edge between them. That leaves out all $k(n - k)$ edges across the split, and since
$$k(n - k) - (n - 1) = (k - 1)(n - k - 1) \ge 0,$$
at least $n - 1$ of the $\binom n2$ possible edges are missing. So $e \le \binom n2 - (n - 1) = \binom{n-1}{2}$, with equality when one vertex is cut off and the rest is complete.

In the bipartite case, let the group $S$ hold $a_1$ vertices of the larger part and $b_1$ of the smaller, and the other group the rest. The missing edges number $a_1(b - b_1) + (a - a_1)b_1$. If $b_1 = 0$ then $a_1 \ge 1$ and this is at least $b$; if $b_1 = b$ then $a_1 \le a - 1$ and it is at least $b$; otherwise both $b - b_1$ and $b_1$ are at least $1$, so it is at least $a_1 + (a - a_1) = a \ge b$. So at least $b$ of the $ab$ edges are missing, and $e \le ab - b = (a - 1)b$.

## Useful observations
- The extremal graph is always the most lopsided split, one vertex against everything else, because the product $k(n - k)$ is smallest at the ends.
- For $10$ vertices the threshold is $\binom92 = 36$: $36$ edges can still leave a vertex isolated, but $37$ cannot.
- In a "how many must be added before it is certainly connected" question, the answer is the bound plus one.

## Applications
Guarantees that a network is connected, worst-case counts of links or cables before everyone can reach everyone, and the edge case of extremal graph questions.

## Contest profile
Rare. It appears as an AMC 12 worst-case problem about cables or roads, where the bipartite version is the one asked.
`
});
Object.assign(window.MATH_DETAILS, {
"elimination-counting": String.raw`
## When to use
A process changes a count by the same amount at every step: a tournament where each game has one loser who leaves, races that eliminate a fixed number of runners each, cuts or breaks that each make one more piece, or merges that each make one fewer pile. The question asks for the number of steps, often with byes or uneven rounds that make a round-by-round count tedious.

## How
1. Find the starting count $n$ and the final count $m$.
2. Find how much one step changes the count, $k$.
3. The number of steps is $\frac{n - m}{k}$.

A $6 \times 8$ chocolate bar broken along its lines into single squares needs $47$ breaks: each break turns one piece into two, and the count goes from $1$ piece to $48$.

## Why it works
The count changes by exactly $k$ at every step, whatever else happens, so after $t$ steps it has changed by $kt$. Going from $n$ to $m$ therefore takes exactly $\frac{n - m}k$ steps, and the order or grouping of the steps cannot change that. In a tournament each game produces exactly one loser, who leaves, so the players remaining drop by $1$ per game, from $n$ to the single winner: $n - 1$ games.

## Formulas it uses
No particular formula is needed; the count is the total change divided by the change per step.

## Common traps
- Counting round by round and losing track of byes, when the total is fixed from the start.
- Forgetting that the process stops at a final count other than $0$, such as the one winner.
- Using it when a step can remove different numbers, such as a race that sometimes eliminates two and sometimes three.

## Contest profile
An AMC 8 and AMC 10 counting question, often a tournament, where the one-line argument replaces a bracket.
`
});
Object.assign(window.MATH_DETAILS, {
"inversions-adjacent-swaps": String.raw`
## Key forms
- $\operatorname{inv}(\sigma) = \#\{(i, j) : i \lt j,\ \sigma_i \gt \sigma_j\}$ — the pairs in the wrong relative order
- $\min \#\text{adjacent swaps} = \operatorname{inv}(\sigma)$ — the fewest swaps of neighbors that sort $\sigma$
- $\operatorname{inv}(n, n-1, \ldots, 1) = \binom n2$ — reversal is the worst case, with every pair inverted
- $\operatorname{inv}$ changes by $\pm1$ under an adjacent swap — so its parity flips with every swap

## Conditions
The swaps are of neighboring positions. A swap of two items further apart can change the count by more than $1$, though always by an odd number.

## Why it works
An adjacent swap exchanges two neighbors $x$ and $y$ and moves nothing past anything else. Every pair other than $\{x, y\}$ keeps its relative order, and the pair $\{x, y\}$ reverses, so the number of inversions goes up or down by exactly $1$.

A sorted arrangement has no inversions, so an arrangement with $\operatorname{inv}(\sigma)$ inversions needs at least that many swaps. That many also suffice: while the arrangement is not sorted, some two neighbors are out of order (if every neighboring pair were in order, the whole arrangement would be sorted), and swapping them removes exactly one inversion. Reversing $n$ items in order makes every one of the $\binom n2$ pairs an inversion.

A swap of the items in positions $i \lt j$ can be done by adjacent swaps: move the first item right past the $j - i - 1$ items between and the second, then move the second left past those $j - i - 1$ items, $2(j - i) - 1$ adjacent swaps in all. That number is odd, so any swap changes the count by an odd number and flips its parity.

## Useful observations
- The count can be read item by item: for each item, count the larger items standing before it, and add.
- The parity of the inversion count is unchanged by any even number of swaps, an [[invariants-coloring|invariant]] that rules out reaching some arrangements from others.
- In a random arrangement each of the $\binom n2$ pairs is inverted with probability $\tfrac12$, so by [[indicator-variables|indicator variables]] the expected number of inversions is $\tfrac12\binom n2$.

## Applications
The fewest swaps of neighbors to sort or reverse an arrangement, the parity of a permutation, and expected inversions of a random arrangement.

## Contest profile
An occasional AMC counting question about swapping neighbors, and a parity invariant inside olympiad process problems.
`
});
Object.assign(window.MATH_DETAILS, {
"walk-counting-dp": String.raw`
## When to use
A token moves along the edges of a figure, a polyhedron's vertices, a ring of lily pads, the points of a grid, exactly $n$ times, it may go back and forth, and the count of the walks (or a probability, the count over the total) is asked. The method shines when the figure is small and $n$ is moderate, when there are several allowed starting or finishing places, and when the walk must avoid some places or stop on reaching one. If every move goes one way only, as right and up on a grid, the count does not depend on the number of steps and [[grid-path-fill|filling the grid]] is the same idea with one pass. For long walks, [[transfer-matrix-method|the transfer matrix]] packages the same rounds as powers of a matrix.

## How
1. Draw the figure and decide which places are neighbors (joined by one step).
2. Write $1$ at each allowed starting place and $0$ at every other place: the walks of length $0$.
3. For each step, make a new table in which every place gets the sum of its neighbors' numbers from the previous table. Places the walk may not enter get $0$; a place where the walk stops passes nothing on.
4. After $n$ rounds, add the numbers at the allowed finishing places.
5. Save work with symmetry: places that the figure's symmetries exchange always carry equal numbers, so track one number per class.
6. If the totals grow by a constant factor from round to round, use the pattern only after checking why it continues.

On the ten points of a triangular grid of side $3$, with every point allowed as a start, the first round gives each point its number of neighbors, $2$ at a corner, $4$ at an edge point and $6$ at the center. After five rounds the total is $9{,}216$ walks.

## Why it works
Let $w_k(v)$ be the number of walks of exactly $k$ steps that start at an allowed place and end at $v$. A walk of $k + 1$ steps ending at $v$ is determined by its first $k$ steps, a walk ending at some neighbor $u$ of $v$, together with the last step from $u$ to $v$. Different neighbors give different walks, and every walk of $k + 1$ steps arises from exactly one walk of $k$ steps, so $w_{k+1}(v) = \sum_{u \sim v} w_k(u)$. At $k = 0$ the only walks are the empty ones, one at each allowed start, which is the starting table. By induction on $k$ the table after $n$ rounds counts the walks of length $n$ ending at each place, and the walks that end at an allowed finish are counted by adding those entries. A forbidden place, given $0$ in every table, never passes a walk on; a stopping place that is never updated from collects the walks that first reach it.

## Formulas it uses
No formula is needed: each round is a sum over neighbors. Written with the adjacency matrix $A$ of the figure, the table after $n$ rounds is $A^n$ applied to the starting table, which is the Transfer Matrix Method.

## Common traps
- Updating the table in place, so that some places use the new numbers of their neighbors instead of the old ones; always build the next table from the previous one.
- Forgetting that the walk may go back the way it came: a step to a neighbor and back counts.
- Counting the starting place in its own update: a place is not its own neighbor unless the walk may stand still.
- Adding the starting numbers instead of the final ones, or adding over every place when only some finishes are allowed.

## Contest profile
A medium AMC problem asks for the walks of a bug on a cube or a frog on a few lily pads after $4$ to $6$ steps, and an AIME problem adds a vertex where the walk stops, asking for every walk that ends there within $12$ steps; probabilities divide the count by the number of all walks.
`
});
Object.assign(window.MATH_DETAILS, {
"forced-entries": String.raw`
## When to use
A small grid in which every row and column holds each symbol once, tiles whose touching edges must match, or a list of people, places or numbers with clues about who goes where, and one entry is asked for. The method fits when the rules are all-or-nothing, so that a place either can or cannot hold a value.

If the question asks how many fillings exist, the same steps find the free choices and [[constructive-counting|constructive counting]] multiplies them. If the clues are statements that may be true or false, the puzzle is about [[truth-tellers-logic|truth-tellers]], and it needs cases on who is truthful first.

## How
1. Write the rules as what each place cannot hold: the values already in its row, in its column or on the edge it must match.
2. Look for a place with exactly one value left, or a value with exactly one place left in some row, column or group.
3. Fill it.
4. Cross that value off for every place the new entry constrains.
5. Repeat from step 2 until the asked entry is filled.
6. If nothing is forced, take the place with the fewest options and follow each option as a separate case.

In a $3 \times 3$ grid where each row and column holds $1$, $2$, $3$ once, with $1$ in the top-left corner and $2$ in the center, the top-middle cell cannot be $1$ (its row) or $2$ (its column), so it is $3$. The top row then ends in $2$, and every other cell is forced in the same way.

## Why it works
Every step is a certainty. A value is filled only when the rules allow no other value in that place, or no other place for that value, so every valid filling of the whole puzzle agrees with it. By induction on the number of steps, every valid filling contains all the entries filled so far, and an entry reached this way is the answer whatever the remaining places hold.

The method shows that the entry is the only possible one; it does not show that a complete filling exists, which a contest puzzle states or implies. When it stops with no forced place, a place with $k$ options splits the fillings into $k$ separate families, and the same argument runs inside each.

## Formulas it uses
No formula is needed: each step compares the options left in a place with the rules.

## Common traps
- Filling a place because a value is possible there when another value is possible too; only a single remaining option is forced.
- Missing the second way to be forced: a value that fits only one place in a row, although that place has other options by its own row and column.
- Not crossing off after a fill, so a later place is checked against options that are already gone.
- Guessing early and never checking the other branch.

## Contest profile
An early AMC 8 problem: a small grid with each symbol once in every row and column, tiles with matching edges, or an ordering with a few clues, asking for one entry. Later problems ask how many completions a partly filled grid has.
`
});
Object.assign(window.MATH_DETAILS, {
"layer-by-layer-search": String.raw`
## When to use
A diagram of dots joined by lines, such as friendships, roads or flights, with a question about everything within two or three links of one dot. The same method answers a puzzle that asks for the fewest moves from one position to another, where the positions are the dots and the legal moves are the links.

If the question counts the routes with a given number of steps instead of asking how near things are, a route may return to a point it has visited, and [[walk-counting-dp|counting walks step by step]] is the right table.

## How
1. Mark the starting point with $0$.
2. Mark every unmarked neighbor of the start with $1$.
3. For $k = 1, 2, \ldots$ in turn, mark every unmarked neighbor of a point marked $k$ with $k + 1$.
4. Stop when the asked distance is reached, or when a round marks nothing new.
5. Read the answer from the marks: the points within $k$ steps are those marked $1$ to $k$, and an unmarked point cannot be reached.

Six towns stand in a ring, each joined to its two neighbors. From one town the layers have sizes $1$, $2$, $2$, $1$, so the farthest town is three steps away and four towns lie within two steps.

## Why it works
The claim is that the mark on a point is the length of a shortest route to it from the start. It holds for the mark $0$, which only the start carries.

Suppose it holds for all marks up to $k$. A point $v$ marked $k + 1$ is a neighbor of a point marked $k$, so it has a route of $k + 1$ steps. It has no shorter one: the point just before $v$ on a route of at most $k$ steps would lie within $k - 1$ steps of the start, so it would be marked at most $k - 1$, and $v$ would have been marked in an earlier round.

Conversely, a point whose shortest route has $k + 1$ steps has a neighbor at distance $k$, the point before it on that route, so round $k + 1$ marks it. Marking only unmarked points keeps a point that can be reached in two ways from being counted twice.

## Formulas it uses
No formula is needed: each round lists the neighbors of the last layer and skips the points already marked.

## Common traps
- Counting a point once for each neighbor that leads to it; a point belongs to the first layer that reaches it and to no other.
- Counting the starting point among the points within $k$ steps when the question asks about the others.
- Taking the first route found between two points as the shortest; it is the shortest only when the layers were built in order.
- Assuming every point can be reached: a separate cluster never gets a mark.

## Contest profile
A middle AMC 8 problem shows a friendship diagram and asks who is, or is not, within two links of one person. Move-counting puzzles on the AMC 10 and AMC 12 ask for the fewest moves between two positions.
`
});
Object.assign(window.MATH_DETAILS, {
"digit-occurrences": String.raw`
## When to use
Pages, lockers or houses are numbered in order and one digit is being counted: how many times it is written, how many stickers of it are needed, or how far a fixed supply of it reaches.

If the question asks how many numbers contain the digit at least once, a number with the digit twice counts once, and counting the numbers without the digit by [[complementary-counting|complementary counting]] is cleaner. If it asks for every digit written, of all ten kinds together, the numbers are grouped by length instead, as on [[digit-count|the number of digits]].

## How
1. Fix the digit $d$ and the range of numbers.
2. Units place: in every $10$ consecutive numbers, $d$ appears once.
3. Tens place: in every $100$ consecutive numbers, $d$ appears $10$ times, in one run of ten numbers.
4. Go on in the same way: in the $10^k$ place, $d$ appears $10^k$ times in every $10^{k+1}$ consecutive numbers.
5. List the incomplete block at the top of the range and count it directly.
6. Add the counts over the places.

From $1$ to $99$ the digit $7$ is written $10$ times in the units place and $10$ times in the tens place, $20$ times in all, although only $19$ numbers contain a $7$.

## Why it works
The number of times $d$ is written is the sum, over the numbers, of how many places of that number hold $d$. Adding in the other order, it is the sum, over the places, of how many numbers hold $d$ in that place. So the places can be counted one at a time.

In a fixed place the digit depends only on the number's remainder on division by $10^{k+1}$. As the numbers run through $10^{k+1}$ consecutive values, the digit in the $10^k$ place takes each value from $0$ to $9$ for exactly $10^k$ of them. So every full block contributes $10^k$, and the numbers left over are few enough to list. A leading zero is not written, so for the digit $0$ the highest places are counted directly.

## Formulas it uses
No formula is needed beyond the regular cycle of each decimal place.

## Common traps
- Counting the numbers that contain the digit instead of the digits written: $22$ uses two $2$s.
- Treating the partial block at the end as a full one.
- Counting leading zeros when the digit is $0$.
- In a supply problem, stopping at the last number that uses the digit: after the supply runs out, the numbers without the digit can still be written, up to the next number that needs it.

## Contest profile
An AMC 8 problem about numbering pages, lockers or houses with a limited supply of one digit, or about how many times a digit is written in a list. AMC 10 versions ask for the total over a longer range.
`
});
Object.assign(window.MATH_DETAILS, {
"complete-subset-sums": String.raw`
## Key forms
- $a_1 = 1$ and $a_{k+1} \le 1 + (a_1 + \cdots + a_k)$ for every $k$ $\iff$ the subset sums are all of $0, 1, \ldots, S$ — sorted positive integers with total $S$
- a list whose subset sums are all of $0, \ldots, T$, with a new term $a \le T + 1$ added, has subset sums all of $0, \ldots, T + a$ — the covered interval grows by the new term
- $n$ terms cover at most $0, 1, \ldots, 2^n - 1$ — reached only by $1, 2, 4, \ldots, 2^{n-1}$

## Conditions
The terms are positive integers in nondecreasing order, repeats allowed, and each term is used at most once in a sum, so three equal stamps are three terms. If the test first fails at $a_{k+1}$, the smallest amount that cannot be made is $1 + a_1 + \cdots + a_k$. If each value may be used any number of times, the question is a different one, answered by [[chicken-mcnugget|the Chicken McNugget Theorem]].

## Why it works
The idea is that the sums made from the first few terms form an unbroken interval, and one more term adds a shifted copy of that interval above it.

Write $T_k = a_1 + \cdots + a_k$. Suppose the sums of the first $k$ terms are exactly $0, 1, \ldots, T_k$, which holds for $k = 1$ because $a_1 = 1$. The sums that use $a_{k+1}$ are $a_{k+1}, a_{k+1} + 1, \ldots, a_{k+1} + T_k$. If $a_{k+1} \le T_k + 1$, this run starts no later than one past the old interval, so together they give every integer from $0$ to $T_{k+1}$. That is the second form, and by induction the condition in the first form is enough.

The condition is also necessary. If $a_1 \ge 2$, the amount $1$ cannot be made. If $a_{k+1} \gt T_k + 1$ for some $k$, consider the amount $T_k + 1$, which is less than the total. A sum that uses $a_{k+1}$ or any later term is at least $a_{k+1}$, more than $T_k + 1$, and a sum of earlier terms is at most $T_k$. So $T_k + 1$ is missed.

For the third form, $a_{k+1} \le T_k + 1$ gives $T_{k+1} \le 2T_k + 1$. Starting from $T_1 = 1$, this gives $T_n \le 2^n - 1$, with equality only when every term equals $T_k + 1$, which is the list $1, 2, 4, \ldots, 2^{n-1}$.

## Useful observations
- To cover $0$ to $N$ with the fewest terms, grow as fast as the condition allows: each new term one more than the total so far.
- With several copies of a few denominations, sort all the copies into one list; the condition then says how many of each smaller denomination are needed before the next denomination may appear.
- A list that passes the test covers everything up to its total, so "every amount up to $N$" needs only the test and a total of at least $N$.

## Applications
The fewest stamps, coins or weights that make every amount up to a bound, the smallest amount that cannot be made, and binary weights.

## Contest profile
A late AIME problem asks for the fewest stamps of a few denominations that make every postage up to a bound. AMC versions ask for the smallest amount that a given handful of coins cannot make.
`
});
Object.assign(window.MATH_DETAILS, {
"polya-urn": String.raw`
## Key forms
- every order of $k$ red and $n - k$ blue draws has probability $\frac{r^{(k)}\, b^{(n - k)}}{(r + b)^{(n)}}$ — the probability depends only on how many of each color are drawn
- $P(k \text{ red in } n \text{ draws}) = \frac{1}{n + 1}$ for $k = 0, 1, \ldots, n$, starting from one red and one blue — every split is equally likely
- $P(k \text{ red in } n \text{ draws}) = \frac{2(k + 1)}{(n + 1)(n + 2)}$, starting from two red and one blue — linear in $k$
- $P(\text{draw } m \text{ is red}) = \frac{r}{r + b}$ for every $m$ — each single draw has the starting odds

## Conditions
After each draw the ball goes back with exactly one more ball of the same color, and each draw is uniform over the balls in the urn. The rising product is $x^{(m)} = x(x + 1)\cdots(x + m - 1)$, with $x^{(0)} = 1$. With more colors the same argument gives a product of rising products for each color.

## Why it works
Take one order of draws with $k$ reds and $n - k$ blues. Before each draw the urn holds $r + b$ balls plus one for every earlier draw, so the denominators of the $n$ step probabilities are $r + b, r + b + 1, \ldots, r + b + n - 1$, whatever the order; their product is $(r + b)^{(n)}$.

The numerators come from the color drawn. The first red draw finds $r$ red balls, the second $r + 1$, and the $j$th finds $r + j - 1$, because exactly $j - 1$ reds have been added. So the red draws contribute $r(r + 1)\cdots(r + k - 1) = r^{(k)}$ wherever they fall, and the blue draws contribute $b^{(n - k)}$. The probability of the order is $\frac{r^{(k)} b^{(n - k)}}{(r + b)^{(n)}}$, the same for all $\binom{n}{k}$ orders, and adding them gives the formula.

With $r = b = 1$, $1^{(k)} = k!$ and $2^{(n)} = (n + 1)!$, so the probability is $\binom{n}{k} \frac{k!\,(n - k)!}{(n + 1)!} = \frac{1}{n + 1}$. With $r = 2$, $b = 1$, $2^{(k)} = (k + 1)!$ and $3^{(n)} = \frac{(n + 2)!}{2}$, giving $\binom{n}{k} \frac{2 (k + 1)!\,(n - k)!}{(n + 2)!} = \frac{2(k + 1)}{(n + 1)(n + 2)}$.

For a single draw, the order argument shows the draws are exchangeable: the probability of a sequence does not change when it is reordered, so draw $m$ has the same distribution as draw $1$, which is red with probability $\frac{r}{r + b}$.

## Useful observations
- Because only the counts matter, a question about the final contents of the urn is a question about how many draws were red, and [[permutations-combinations|binomial coefficients]] count the orders.
- The fraction of red balls is the probability that the next draw is red, and on average it stays where it started.
- A process described in other words, a candidate whose chance of the next vote is proportional to the votes so far, or a group that a newcomer joins in proportion to its size, is the same urn.

## Applications
The final contents of an urn after a fixed number of draws, the distribution of votes or group sizes in a reinforcing process, and the probability of a particular draw late in the sequence.

## Contest profile
Rare: an AMC 10/12 urn that adds a ball of the drawn color, where noticing that every order is equally likely replaces a tree of cases, and HMMT versions in which the urn is disguised as votes or groups.
`
});
Object.assign(window.MATH_DETAILS, {
"bound-and-construct": String.raw`
## When to use
The problem asks for the maximum or minimum of a quantity over all configurations that obey some rule: how many pieces fit on a board with no two attacking, the fewest weighings or moves that always suffice, the largest set with no forbidden pair, the smallest $n$ for which something is forced, or the best constant $c$ in an inequality. A question that asks for the extreme value of a formula in one or two real variables is usually optimization instead, with [[am-gm|AM–GM]] or completing the square, though the same two halves are still needed.

## How
1. Try small cases or a smaller board to guess the answer $M$ and to see what the best configurations look like.
2. Prove the bound: every allowed configuration has value at most $M$ (or at least $M$ for a minimum). Common tools are splitting the board into blocks that each hold at most one piece, [[pigeonhole|pigeonhole]], double counting, a coloring, or an inequality.
3. Construct: exhibit one configuration that obeys the rule and has value exactly $M$, and check the rule for it.
4. If the bound and the best example do not meet, improve whichever is weaker; never report a bound that no example reaches.

For the most kings on an $8 \times 8$ board with no two attacking: split the board into sixteen $2 \times 2$ blocks. Two kings in one block attack each other, so at most one king per block, at most $16$ kings. Kings on the sixteen squares whose row and column are both odd are two apart in every direction, so none attack. The answer is $16$.

## Why it works
The maximum of a quantity over a finite (or bounded) set of configurations is the number $M$ such that no configuration exceeds $M$ and some configuration equals $M$. The bound proves the first half and the construction the second, so together they determine the maximum exactly; for a minimum the inequalities reverse. Neither half alone suffices: the bound $16$ for kings would also be a true bound if the real maximum were $15$, and an example with $15$ kings would not rule out $16$. Only when an example meets the bound is the bound the answer.

## Formulas it uses
- [[pigeonhole]]: the most common source of a bound, putting objects into blocks or classes that each hold a limited number.

## Common traps
- Reporting the value of a good-looking example without proving no example does better.
- Proving a bound that is not tight and reporting it, when no configuration reaches it.
- Checking the construction against only part of the rule, such as the rows but not the columns.
- Forgetting that a "smallest $n$ that forces" question needs a bad example for $n - 1$ as its construction half.

## Contest profile
Throughout the AMC, AIME and the invitational contests: the most pieces on a board, the fewest moves, the largest subset avoiding a relation, the best constant. Late HMMT and PUMaC combinatorics problems are very often of this kind.
`
});
Object.assign(window.MATH_DETAILS, {
"small-cases-pattern": String.raw`
## When to use
The problem defines something for every positive integer $n$ (a sequence by a rule, a function by $f(2n)$ and $f(2n + 1)$, a game or an elimination on $n$ players, the number of rooms filled after $n$ minutes) and asks for its value at a large $n$, or for how many $n$ below a bound have a property. When the terms repeat, the pattern is a cycle and [[cycle-hunting|finding the period]] finishes; when the problem asks for the state after a few steps, [[simulate-the-process|simulating the process]] is enough.

## How
1. Compute the answer for $n = 1, 2, 3, \ldots$ up to about $8$ or $16$, in a table, carefully.
2. Look for a rule: write $n$ in base $2$, compare with powers of $2$ or squares, take differences, or separate even and odd $n$.
3. State the conjecture and check a case you did not use to make it. A conjecture can be an ordering or a bound as well as a formula.
4. Show that the step in the problem preserves what you found. For a recurrence that uses several terms, check enough consecutive terms to cover every input to the next step.
5. Apply the confirmed pattern to the large $n$.

For the Josephus problem, with $n$ people in a circle and every second one removed, starting with person $2$, the survivors for $n = 1, \ldots, 8$ are $1, 1, 3, 1, 3, 5, 7, 1$: the survivor is $1$ at each power of $2$ and goes up by $2$ after it, so $J(n) = 2(n - 2^k) + 1$ with $2^k$ the largest power of $2$ at most $n$. For $n = 100$, $J(100) = 2 \cdot 36 + 1 = 73$.

## Why it works
A table makes a conjecture concrete enough to test. The proof comes from the rule that builds each case from smaller ones. For example, once three consecutive terms of one sequence all exceed the corresponding terms of another, taking the average of those three preserves the lead in the next window. In the Josephus problem, after one pass around a circle of $2m$ people the $m$ odd-numbered people remain, with person $1$ about to skip, so the survivor is the survivor of $m$ people renumbered: $J(2m) = 2J(m) - 1$. With $2m + 1$ people, after the evens go, person $1$ is removed next, leaving $3, 5, \ldots, 2m + 1$, so $J(2m + 1) = 2J(m) + 1$. If $J(m) = 2(m - 2^k) + 1$, then $J(2m) = 4(m - 2^k) + 1 = 2(2m - 2^{k + 1}) + 1$ and $J(2m + 1) = 4(m - 2^k) + 3 = 2(2m + 1 - 2^{k + 1}) + 1$, the same formula one size up, and $J(1) = 1$ starts it; so by induction the formula holds for every $n$. In general the small cases reveal the rule and the recursion proves it, which is why both steps are needed.

## Formulas it uses
None of its own: the pattern is whatever the table shows, and the confirmation is an induction on the problem's own recursion.

## Common traps
- Trusting a pattern from too few cases: $1, 2, 4, 8, 16$ for the regions cut from a disk by chords breaks at the next case, $31$.
- An arithmetic slip in one early case, which hides the real pattern or suggests a false one.
- Starting the table at the wrong $n$, or indexing it differently from the problem, so the rule is off by one.
- Applying the rule without checking that the problem's recursion preserves it.

## Contest profile
A staple of the later AMC questions and of HMMT and PUMaC problems with a year in them: a function defined on binary digits, an elimination, a sequence defined by a strange rule, a process run for $2^{n}$ steps.
`
});
Object.assign(window.MATH_DETAILS, {
"if-then-statements": String.raw`
## When to use
A rule is stated in words, "if a student gets every multiple-choice question right, she gets an A" or "every purple snake is unhappy", and the question asks which of several statements must be true, which says the same as the rule, or what follows from an observation such as "the beach was not crowded". These are early questions on the AMC 10 and 12 and many old AHSME and AJHSME papers. Proving a theorem by its contrapositive is a different job, [[contrapositive|Proving the Contrapositive]] in Proof Methods.

## How
1. Rewrite the rule as $P \Rightarrow Q$. "Every $A$ is a $B$" is "if $x$ is an $A$, then $x$ is a $B$"; "$P$ only if $Q$" is also $P \Rightarrow Q$.
2. Read off what is known. From $P$, conclude $Q$; from not $Q$, conclude not $P$. From $Q$, or from not $P$, nothing follows.
3. Compare each answer with the rule's four forms: the rule and its contrapositive $\neg Q \Rightarrow \neg P$ say the same thing; the converse $Q \Rightarrow P$ and the inverse $\neg P \Rightarrow \neg Q$ say the same as each other, and neither follows from the rule.
4. Negate compound parts with De Morgan's laws: not ($A$ and $B$) is (not $A$) or (not $B$); not ($A$ or $B$) is (not $A$) and (not $B$). "Not every $x$ is $A$" is "some $x$ is not $A$".
5. Chain rules: from $P \Rightarrow Q$ and $Q \Rightarrow R$, conclude $P \Rightarrow R$, and so also $\neg R \Rightarrow \neg P$.

Take the rule "if it rains, the game is canceled". The game was played, so it did not rain. The game was canceled tells us nothing about the rain: it might have been canceled for another reason.

## Why it works
An implication $P \Rightarrow Q$ is false in exactly one situation: $P$ true and $Q$ false. The contrapositive $\neg Q \Rightarrow \neg P$ is false exactly when $\neg Q$ is true and $\neg P$ is false, that is, when $Q$ is false and $P$ is true: the same single situation. Two statements false in the same situations and true in all the others say the same thing, so they are equivalent. The converse $Q \Rightarrow P$ is false when $Q$ is true and $P$ is false, a different situation, which the rule allows; so the converse does not follow, and neither does the inverse, which is the converse's contrapositive.

"$A$ and $B$" is true only when both hold, so it fails exactly when at least one fails, which is "not $A$ or not $B$"; swapping the roles of true and false gives the other law. "Every $x$ has property $A$" fails exactly when at least one $x$ lacks it. Finally, if $P \Rightarrow Q$ and $Q \Rightarrow R$ both hold and $P$ is true, then $Q$ is true and so $R$ is: the chain $P \Rightarrow R$ holds.

## Formulas it uses
None of its own: the rules for "if", "and", "or" and "not" are the whole method. Puzzles about knights and knaves, [[truth-tellers-logic|Logical Deduction and Truth-Tellers]], apply the same rules to what each speaker claims.

## Common traps
- Choosing the converse: "all A-students got every question right" does not follow from "every student who got every question right got an A".
- Reading "$P$ only if $Q$" as $Q \Rightarrow P$.
- Negating "warm and sunny" as "not warm and not sunny"; the negation is "not warm or not sunny".
- Negating "all" as "none"; the negation of "all" is "at least one is not".

## Contest profile
A steady early question on the AMC 10 and 12, usually among the first dozen problems, and on many AHSME papers from the 1950s to the 1970s, where it was often the only logic question on the paper.
`
});
Object.assign(window.MATH_DETAILS, {
"settle-with-an-example": String.raw`
## When to use
The question is about whether a claim holds, not about a number: "which of the following must be true", "which statement is false", "which value of $n$ is a counterexample", "is it possible that", "how many solutions: $0$, $1$, $2$ or infinitely many". It is also the quick way through choices built from inequalities or divisibility facts that hold for most but not all numbers. Writing a counterexample or a construction inside an olympiad proof is the same logic, covered by [[disproof-by-counterexample|Disproof by Counterexample]] and [[proof-by-construction|Proof by Construction]] in Proof Methods.

## How
1. Sort the claims: "always" or "for every" claims can be disproved by one case; "can", "some" or "there exists" claims can be proved by one case.
2. Hunt for the deciding case among the special values: $0$ and $1$, a negative number, a fraction between $0$ and $1$, two equal variables, the smallest allowed value, a degenerate or extreme figure.
3. Check that the case satisfies every hypothesis of the claim; a case that breaks a hypothesis proves nothing.
4. For a claim that survives, give a reason that covers every case before choosing it.
5. For "infinitely many", find a family: write a working example with a parameter $k$ and check it for every $k$.

Which of $x^2 \gt y^2$, $\frac1x \lt \frac1y$ and $x^3 \gt y^3$ must hold whenever $x \gt y$? The pair $x = 0$, $y = -1$ breaks the first, and $x = 1$, $y = -1$ breaks the second. The third survives because cubing is increasing, so it is the one that must hold.

## Why it works
A claim "every $x$ has property $P$" is false exactly when at least one $x$ lacks $P$, so one such $x$ proves it false, whatever happens for all the others. Dually, "some $x$ has property $P$" is true exactly when at least one $x$ has it, so one such $x$ proves it. The reverse directions fail: no finite list of examples that work can prove an "every" claim about infinitely many cases, because the next case might break it, which is why a surviving choice still needs a reason.

A family proves "infinitely many" when different parameters give different examples. For instance $x = k^2 + 1$, $y = k(k^2 + 1)$ gives $x^2 + y^2 = x^2(1 + k^2) = x^2 \cdot x = x^3$ for every positive integer $k$, and different $k$ give different $x$, so $x^2 + y^2 = x^3$ has infinitely many positive solutions.

## Formulas it uses
None of its own: each example is checked with whatever fact the claim is about, such as a divisibility rule or the monotonicity of a power.

## Common traps
- Picking a "counterexample" that breaks a hypothesis as well as the conclusion, such as $y = 0$ in a claim about $\frac1y$.
- Choosing an answer because it worked for the two values tried; an "always" claim needs a reason.
- Trying only positive integers: most false inequality claims fail at $0$, at a negative number or at a fraction.
- Concluding "finitely many" because a short search found only a few solutions.

## Contest profile
An early AMC 10 and 12 question in most years, and the "which is always true" questions of the AHSME and AJHSME; invitational short-answer rounds use it to rule out tempting answers before computing.
`
});
Object.assign(window.MATH_DETAILS, {
"landaus-theorem": String.raw`
## Key forms
- $s_1 \le \cdots \le s_n$ are the wins in some round robin $\iff$ $s_1 + \cdots + s_k \ge \binom k2$ for $1 \le k \le n$, with equality at $k = n$ — the whole test, on the list in increasing order
- $s_{n-k+1} + \cdots + s_n \le \frac{k(2n - k - 1)}{2}$ — the $k$ highest totals can never add up to more than this
- $s_1 + \cdots + s_k = \binom k2$ $\iff$ the $k$ lowest players lost every game to the other $n - k$ — what equality means before the end of the list
- $s_1 = \cdots = s_n = \frac{n - 1}{2}$ is possible exactly when $n$ is odd — everyone ties

## Conditions
The $s_i$ are nonnegative integers in increasing order, every two players meet exactly once, and no game is tied. The test is on the $k$ lowest totals for each $k$. If they pass, any other $k$ players pass too, since their totals are at least as large.

## Why it works
The condition is necessary. The $k$ lowest players play $\binom k2$ games among themselves, and each of those is won by one of them. All $n$ players together win every game once, which gives $\binom n2$.

The surprise is that this is enough. Give player $i$ exactly $s_i$ winner slots. A game between $i$ and $j$ may take a slot of $i$ or a slot of $j$, and whoever owns the slot wins the game. So a tournament with these scores is the same as a way to give the games different slots.

[[halls-marriage|Hall's Marriage Theorem]] says when that can be done: every set $X$ of games must have at least $\lvert X\rvert$ slots open to it. Let $P$ be the set of players who appear in $X$, and let $p$ be its size. Every game in $X$ is between two players of $P$, so $\lvert X\rvert \le \binom p2$.

The slots open to $X$ are all the slots of the players in $P$. Their number is the total of $p$ scores, which is at least the total of the $p$ lowest:
$$\sum_{i \in P} s_i \ge s_1 + \cdots + s_p \ge \binom p2 \ge \lvert X\rvert.$$
So every game gets its own slot. There are $\binom n2$ games and $\binom n2$ slots, so every slot is used, and player $i$ wins exactly $s_i$ games.

For the $k$ highest totals, take the $n - k$ lowest away from the full total:
$$s_{n-k+1} + \cdots + s_n \le \binom n2 - \binom{n-k}2 = \frac{k(2n - k - 1)}{2}.$$

For equality at $k$, the $k$ lowest players win $\binom k2$ games among themselves in any case. Their total is exactly $\binom k2$ when they win no others, that is, when they lose every game to the other $n - k$.

If all the scores are equal, each is $\frac{1}{n}\binom n2 = \frac{n-1}{2}$, which is a whole number only for odd $n$. For odd $n$ the test holds, because $k \cdot \frac{n-1}{2} \ge k \cdot \frac{k-1}{2} = \binom k2$ whenever $k \le n$.

## Useful observations
- Equality at some $k \lt n$ cuts the tournament in two. The $k$ lowest and the $n - k$ highest each play their own smaller round robin, and every game across is won by the higher group.
- Equality at every $k$ gives the scores $0, 1, \ldots, n - 1$, the round robin in which the players can be ranked so that each beats everyone below.
- To test whether several players can tie for first with $x$ wins each, put those totals last and spread the other wins as evenly as possible, with none above $x$. That is the easiest list for the test to pass.
- To show that a list is possible, it is often quicker to describe the tournament: $n = 2m + 1$ players in a circle, each beating the next $m$, all win $m$ games.

## Applications
Deciding whether a table of results is possible, finding how many players can share a place, counting the possible score lists for a few players, and splitting a tournament where the inequality is tight.

## Contest profile
A background result. AMC and AIME questions about a round robin need only the easy half, the count of games within a group, and ask for a construction in place of the other half. An olympiad solution may quote the full theorem to show that a list of scores exists.
`
});
