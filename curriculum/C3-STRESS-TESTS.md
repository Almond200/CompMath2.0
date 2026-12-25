# Combinatorics & Probability III · route audit

> **A finished plan, kept as a record (2026-12-25).** Approved on 2026-12-17; Combinatorics & Probability III is written and live since 2026-12-23. "Plans" and "preview" below are of its time.

[Series plan](VOLUME-III.md) · [Chapter specifications](books/combinatorics-3/README.md) · [Recompute](../tools/curriculum/check-volume-iii.py)

Author diagnostics for CR-12. All eleven chapters are plans. Archive keys check the outputs of specific routes. In particular, a successful enumeration is only an editorial cross-check where the intended student argument requires a proof of sufficiency, uniformity or optimality.

## C3.1

**Test.** Three labeled rows of a binary matrix have sums $2,1,1$ and columns have sums $2,1,1$. The first row either uses the first column, giving two possible rows with two completions each, or avoids it, giving one forced completion. Total five. Changing the top left entry to a forbidden cell leaves one. Multiplying the number of first rows by a single completion count fails.

**Archive.** For `2024-hmmt-february-combinatorics-10` the two digits $d,d+5$ give identical doubled units before the incoming carry. Each pair needs opposite incoming carries, which also suffices for distinct output digits. Track the used digits and each pair's first incoming carry. Require no final overflow and a nonzero leading digit. This yields **184320**. A check enumerates the actual numbers. For a hand count, list the ten incoming bits starting with zero and close back to zero. Five ones in $k$ runs give $\binom4{k-1}\binom5k$ lists. Each digit pair needs complementary bit transitions since the outgoing bit distinguishes the lower and upper digits. Label the five zero-start transitions by a permutation of the five pairs. The one-start transitions can be matched in $k!(5-k)!$ ways. Exclude the fifth with leading zero by symmetry of the pair labels. Summing over $k=1,\ldots,5$ gives the same result. Revisit after C3.5.

## C3.2

**Test.** For permutations of five elements with one fixed point and no two-cycle, mark the fixed point and count four-cycles, giving $5\cdot6=30$. Deliberately leave this shortcut available. Now recover the full distribution of fixed points with two-cycles forbidden. Invert marked counts or classify cycle types to obtain $24,30,20,0,0,1$ in order. Check both methods.

**Archive.** `2022-hmmt-february-combinatorics-1` requires all seven Venn regions to be nonnegative. The triple intersection ranges from 7 through 16, giving **10**. In `2020-hmmt-february-combinatorics-2` the residues run through all triples by CRT. Subtract $35+30+30$ and restore twice the five all-equal triples from 210, then double for **250**. Both are C2 controls. For an actual inversion require the distribution from aggregate data without access to the underlying objects.

## C3.3

**Test.** Take north/east paths from $(0,0),(0,1)$ to $(2,1),(2,2)$ in order. The first common vertex switches tails. Every crossed pair intersects, so the disjoint count is $3\cdot3-6\cdot1=3$. In a network with four direct edges from two sources to two sinks both pairings are disjoint. The determinant is zero, not the number for the specified pairing. Require the order argument.

**Archive.** In `2021-cmimc-combinatorics-and-computer-science-division-1-3` the zero cannot be at an end because the other six sum to zero modulo seven. Remove it. Starting at zero the first five nonempty partial sums must visit distinct nonzero residues. The sixth returns to zero. The interior zero can be inserted in five gaps. There are 84 valid orders of the six digits, giving **420**. Interior placement duplicates just one prefix at adjacent indices. Check insertion and deletion in both directions. Normalize the first digit to one by multiplication modulo seven. Branch on the second digit 2 through 6, rejecting repeated prefix residues. The surviving counts are $2,5,2,5,0$. Restore the six first digits. A smaller modulus works as the direct check.

## C3.4

**Test.** Ten unit steps from zero back to zero must stay between $-2$ and 2 inclusive. The absorbing walls are at $\pm3$. Reflect starting points to give positive terms at $12k$ and negative terms at $6+12k$, so $252-2\cdot45=162$. Extend to twelve steps. Keeping just the two subtractions misses the two positive images at distance twelve. Recover $924-440+2=486$ by the wall recursion.

**Archive.** `2021-cmimc-combinatorics-and-computer-science-division-1-7` turns a nondecreasing tuple into a 16-subset of $1,\ldots,32$ by adding indices. The shift 136 is even. At sign minus one the selection polynomial becomes $(1-t^2)^{16}$, so the answer is **$(\binom{32}{16}+\binom{16}8)/2$**. A sign pairing of adjacent positions works equally well. Require a second route and change the shift to odd.

## C3.5

**Test.** For two colors with change weight $q$ the transition matrix has diagonal 1 and off-diagonal $q$. Merging colors preserves open totals. The rooted ring count needs both modes $(1+q)^n+(1-q)^n$. At length four the coefficient of two changes is 12, twice the one-mode prediction. At $q=1$ the error disappears. Add an overlapping pattern to test which suffix remains after a hit.

**Archive.** `2023-pumac-division-b-combinatorics-1` has empty, upper and lower column states. Totals including empty are $1,3,7,17,41$ giving **40**. For `2025-smt-discrete-2` all letters after the first a must be a. The free prefix gives $1+2+\cdots+32=$ **63**. C2 handles both. Use the shorter reasoning where available and keep the weighted return test.

## C3.6

**Test.** Group the coefficients of $(1+x)^8$ by exponent modulo four to get $72,64,56,64$. Each vanishes modulo two. Division by four in that field is undefined. Change the exponent to seven to recover the different integer totals $36,28,28,36$. Ask for a computation preserving the integer information needed to divide.

**Archive.** In `2026-aime-i-13`, work modulo 503 and $x^{502}-1$. Since $(1+x)^{503}=1+x^{503}=1+x$, subtract 502 from the exponent as long as it is at least 503. Exponent 10000 reaches 462. Its first 463 coefficients are nonzero modulo 503, leaving **39** zeros. The step uses multiplication, never cancellation of $1+x$. Test exponent 502 itself to expose an invalid extra reduction.

## C3.7

**Test.** Binary rings of length six without adjacent ones have 18 labeled words. Fixed counts under the six rotations are $18,1,3,4,3,1$, so five orbits. A one-site quotient has a loop, forcing zero. Quotienting by reflections as well leaves five here. Repeat at a length where a chiral pair exists before accepting that conclusion in general.

**Archive.** `2024-aime-i-11` asks whether a rotation exists sending every blue site to red. Rotations are witnesses and the sampled colorings are labeled. Up to three blue sites always work since their nonzero differences cover at most six offsets. Four blues require a shift to the complement. There are 16 alternating-opposite-half patterns for shift four, four for shift two and two for an odd shift, disjoint by least period. Hence $115/256$ and **371**. Treating the experiment as uniform orbits fails.

## C3.8

**Test.** Scores $(0,0,3,3)$ sum correctly for four players but the first two cannot accommodate their mutual game. Two copies of each of 1 and 2 are possible by a directed four-cycle and two diagonals. Demand the general sufficiency argument via winner slots. For a separate matching test let three applicants share two slots and a fourth have two private slots. Deficiency one predicts exactly three placements.

**Archive.** `2020-cmimc-combinatorics-and-computer-science-7` fixes one vertex and partitions the others by the status of their incident edge to it. Triangle parity forces exactly the within-class edges to be marked, putting the fixed vertex with its marked neighbors. The balanced split minimizes the count and attains **1019090**. A short parity construction beats matching. Keep it to test model selection.

## C3.9

**Test.** Choose a box uniformly from two containing respectively one and three marked objects among four. Inspection of one random object gives posterior $3/4$ for the second box after seeing a mark. If the reporter always searches for a mark and reports only success, the posterior is $1/2$. Replace the report with an identity and require a new likelihood.

**Archive.** `2020-smt-discrete-2` has independent uniform prime exponents for a uniform divisor. The probability is $(15/19)(2/5)=$ **6/19**. In `2026-aime-ii-5` the ratio of the probabilities of five and four red draws is $3(R-4)/(5(B-2))$. Equality and both lower bounds give $(R,B)=(4+5k,2+3k)$ for $k\ge2$. The first five totals sum to **190**. Reverse the problem by requiring a mode tie, with both probabilities positive.

## C3.10

**Test.** A fair walk starts at one between absorbing endpoints zero and three. Win probabilities at one and two are $1/3,2/3$. For $h_i=E_i[T\,1_{\rm win}]$ first-step conditioning gives $h_1=1/3+h_2/2,\ h_2=2/3+h_1/2$. Thus conditional duration from one is $8/3$. Dividing the unconditional mean two by $1/3$ gives six, an error. Two consecutive steps the same way guarantee absorption within two, bounding the tail. As a separate decision test, one free fair die roll with one optional paid reroll costing one gives threshold $5/2$ and value $23/6$. At cost $3/2$ keeping a two ties rerolling.

**Archive.** For `2021-cmimc-combinatorics-and-computer-science-division-1-6` weight each possible Alice total $i$ by $\binom{20}i\sum_{j\le i}\binom{20}j$. Divide the weighted first moment by total mass to get **3438011713540/309339539149**. The diagonal must remain. This tests conditioning but supplies no stopping policy, so retain both changes above.

**Harder transfer.** `2025-pumac-division-a-combinatorics-4` tracks the three color parities after each odd pack. Every one-bit toggle has positive probability, so from anywhere a return to zero has positive probability within a bounded number of packs. Until the first positive return, let $v_s$ count expected visits to state $s$, counting the initial zero but excluding the final zero. Counting arrivals instead gives the same vector. Every transition adds a random parity word, so each column sums to one. At a maximal coordinate the weighted average forces all its predecessors to have the same value. Connectivity propagates this to every state and $v_0=1$. Hence the mean return time is **8**. This needs neither uniform one-step probabilities nor convergence to a limiting distribution. Add the visit argument to the second pass.

## C3.11

**Test.** For six binary sites, the probability of exactly two cyclic 11 occurrences is $15/64$ for random labeled bits. Under uniform rotational orbits it is $3/14$. Indeed two occurrences arise on 15 labeled words, three of which repeat a block of length three. These form one short orbit and the remaining twelve form two long ones. Check using the weighted trace with states for the previous bit, then group by least period. Ask which probability is appropriate before supplying either denominator.

**Archive.** `2026-aime-ii-15` has seven triples of positions, each pair in exactly one. Separate zero residues, then assign signs to the remaining positions. For zero counts 0 through 7 the subtotals are $0,84,168,42,56,42,0,1$, giving **393**. Here is a hand reduction by number of **nonzero** sites. With zero, one or two sites the counts are $1,0,42$. Three need equal signs off a line, giving $28\cdot2$. Four need two of each sign and no surviving line, giving $7\cdot6$ (the complements of lines). Five leave two lines meeting at a point. The unique minority sign must lie away from that point, giving $21\cdot 2\cdot4$. Six leave four lines, each pair meeting at a different active site. Regard sites as edges of the complete graph on those four lines. Equal signs everywhere fail. Three minus signs must give two odd degrees so the four line products sum to zero. Of the three-edge graphs exactly the 12 paths work, giving $7\cdot12$. Seven sites require a minority pair. Four lines contain exactly one of the pair, so the line products fail. The checker independently enumerates all words. Return to the incidence argument after C3.8.
