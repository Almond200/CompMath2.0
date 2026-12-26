# Volume I exit assessments

> **Approved on 2026-12-17.** The Volume I books are written and live since 2026-12-23. These forms are for a teacher to hand out; the app does not show them.

[Audit and progression](history/TIER-I.md) · [Author checks](../tools/old/check-tier-i.py)

**Proposed forms for review.** The student blocks below are original. Give one subject at a time after its entire core, including C1.10 for counting. Use an unmarked sketch or let the student draw. Ask for a first move, an exact answer and enough reasoning to check it. No multiple-choice options, section headings, solution sketches or hints on the first attempt. If a prompt was needed, record what it supplied. Save the separate return problem for another session.

Each short form samples four skills. For the full review interleave the four tasks with two of the unplaced AMC problems below, choosing one from each paper level. Offer a checked AIME problem for stretch after core work. Change the order between groups. Do not publish the route notes or source labels beside the questions. Confirm availability under the placement rule before writing a packet.

## Algebra I

1. A store deducts a fixed coupon, then reduces the remaining price by 20%. A shopper gets a final price of 56. Reversing the operations would give 53. What were the coupon and original price?
2. A machine takes a real input $x$ between $-2$ and 4 inclusive and displays $(x^2-1)/(x-1)$ whenever defined. Which whole numbers from zero through five can never be displayed? What changes if only nonnegative inputs are accepted?
3. Two real numbers have sum 8 and the sum of their squares is 34. What is the sum of their cubes? Could the original 34 have been 30?
4. Start with a strip of length one. At each cut remove one third of what remains. What is the first cut after which the total length removed exceeds $9/10$? Could a finite number of cuts remove the entire strip?

## Geometry I

1. In triangle $ABC$ with $BC=20$, points $D$ and $E$ lie on $AB$ and $AC$. Both $AD:DB$ and $AE:EC$ are $3:2$. Quadrilateral $DBCE$ has area 64. A point moves along $DE$. Does its distance from line $BC$ change? Find all possible distances.
2. A right triangle has an inscribed circle. The two pieces of its hypotenuse cut off by the contact point have lengths 5 and 12. Find its area.
3. Two distinct parallel chords in one circle have lengths 16 and 12. Their lines are 2 units apart. Find the radius and determine whether the center lies between the chords.
4. A rectangular box has dimensions 3, 4 and 12. A thread joins opposite corners and stays on the surface. A second thread runs straight through the interior between the same corners. Can the first be as short as the second? Give the length of the second and exhibit a surface route shorter than 14.

## Number Theory I

1. Find the smallest positive integer with exactly eighteen positive divisors that is divisible by 12. Explain why there is no smaller possibility.
2. In base $b$, adding $46_b$ to $35_b$ gives a three-digit number whose first two digits are 1 and 0. Find every possible base and last digit. Could the result be $102_b$?
3. A shop sells sealed boxes of 8 and 14 pencils. How many ways can it supply exactly 196 pencils using at least one box of each size? Give all possible total numbers of boxes.
4. A light is on at minutes $2,8,14,\ldots$ and a bell sounds at $5,14,23,\ldots$. How often do they coincide from minute 0 through minute 100 inclusive? What if the bell starts one minute later?

## Combinatorics and Probability I

1. Place seven identical counters in three named cups. Each cup must have at least one and at most three. How many final arrangements are possible?
2. A fair coin selects between two bags. The first has two green tokens and one gold, the second one green and three gold. A token drawn at random is gold. How likely is it that the first bag was selected?
3. A fair coin is tossed six times. How many times on average does a head immediately follow a tail? Are the events at two successive positions independent? Now shuffle three H cards and three T cards uniformly and read them in a row. What is the new average?
4. A robot travels from $(0,0)$ to $(4,3)$ by moving one step right or up. It cannot visit $(2,1)$ or take two up steps in a row. How many routes remain? Give a rule that could also work on a larger grid.

## Return problems

Give one after an interval containing unrelated material. The change in wording and target is deliberate. Record whether the student reconstructs the argument.

- **Algebra.** A sequence begins at 30. At each step keep half the previous amount and add 6. Can it ever equal 12? When does it first fall below 13?
- **Geometry.** In the chord problem, replace the separation by 14. Can the same radius still work? Decide where the center lies.
- **Number theory.** A sequence starts at 1 and repeatedly multiplies by six. What is the remainder of the 51st term upon division by 20? Would starting with the second term as the first change the answer? Decide the same two questions for division by 28.
- **Counting.** Five white and three black beads are arranged in a line, with beads of the same color indistinguishable. No two black beads touch. How many such lines remain legal when their ends are joined? Count the original lines, even when joining them gives the same ring.

## Reviewer solutions and next action

**Algebra.** Write $0.8(P-c)=56$ and $0.8P-c=53$. Subtraction gives $0.2c=3$, hence coupon 15 and price 85. The machine is $x+1$ with 1 excluded, so only 2 is missing at first, then 0 and 2. For the pair, $ab=15$ and $a^3+b^3=8^3-3(15)8=152$. A sum of squares below 32 contradicts $(a-b)^2\ge0$. After $n$ cuts $(2/3)^n$ remains. The fifth and sixth remainders straddle $1/10$, so six cuts suffice and zero is never reached. In the return, the excess over 12 is $18/2^n$, positive and first below one after five updates. If students reverse a change additively, revisit A1.3.5. If they lose an input, revisit A1.6–7. If extrapolating, ask what quantity scales at every step in A1.9.

**Geometry.** Both fractions from $A$ are $3/5$. Draw the parallel through $D$ and use the unique division point on $AC$ to identify $E$, or use SAS similarity and corresponding angles. Thus $DE=12$ and the distance is constant. The removed small triangle uses $9/25$ of the original area, so the full area is 100 and the heights are 10 and 6. Separation 4 also follows from the trapezoid formula. Accept both. For the right triangle the legs are $5+t,12+t$ and the hypotenuse is 17, so $t=3$ after rejecting the negative root. Area 60. Chord distances $u,v$ satisfy $v^2-u^2=28$. A sum of 2 is impossible since the difference cannot exceed the sum. Thus $v-u=2$, $v+u=14$ and distances 6 and 8 give radius 10. In the return the same distances work across the center. The interior diagonal is 13. Only the straight segment attains that distance and its interior is off the surface. Unfold two adjacent faces to a rectangle of dimensions 7 and 12. Its diagonal crosses the seam and has length $\sqrt{193}<14$. No shortest-net theorem is needed. Check G1.3 for confusion over scale, G1.6–7 for contacts or chord order and G1.9 for failure to realize a planar route.

**Number theory.** For 18 divisors the prime-exponent patterns are $(17),(8,1),(5,2),(2,2,1)$. The first cannot contain both 2 and 3. Assign larger exponents to smaller primes to minimize each remaining product, giving $768,288,180$. All three are multiples of 12, so the minimum is 180. Alternatively check all smaller multiples of 12. The tens total must equal $b$. Since $b\ge7$ and the incoming carry is zero or one, only 7 and 8 are candidates. Both require a carry from $6+5$, so only 8 works. The result is $103_8$. In particular $102_b$ is impossible. Check $46_8+35_8=38+29=67$ in decimal. For boxes, $4x+7y=98$ forces $y=2+4t$, $x=21-7t$. Only $t=0,1,2$ work, giving totals 23, 20 and 17. The first common minute is 14 and the step is 18, so there are five. The changed starts disagree modulo three. Return remainders $1,6,16,16,\ldots$ stabilize, so either indexing gives 16. Modulo 28 the list starts $1,6,8,20,8,\ldots$. The original index uses exponent 50 and gives 8. Shifting uses 51 and gives 20. Require a reason the repeat continues. If the student assumes every remainder cycle restarts at one, revisit N1.7.2. For omissions require a spacing argument in N1.8.5.

**Counting.** The only cup patterns are permutations of $(3,3,1)$ and $(3,2,2)$, giving six. The two gold path weights are $1/6,3/8$, giving $4/13$ for the first bag. The expected count is $5/4$ by summing five indicators. Neighboring occurrences cannot coincide, although each has positive probability. For the shuffled cards every adjacent pair has probability $(3/6)(3/5)=3/10$ of TH. The expected count becomes $3/2$. A marginal chance of $1/2$ at each position did not justify multiplying two halves. On the grid track counts ending right and up. Right receives both counts at the left, up only the right count below. Set both counts to zero at the obstacle, and use a single empty start compatible with both moves. Without the obstacle choose three of five gaps around the four right steps. To avoid $(2,1)$ either make two up moves before reaching column two or none before leaving it. The latter leaves too few gaps. Both first gaps must be occupied, leaving three choices for the third up move. Thus three routes survive. The return gives $\binom63-\binom41=16$ since both end gaps together are forbidden. Revisit C1.3 for overlapping restrictions, C1.5 for incorrect weights, C1.7 for false independence or C1.8 for missing state information.

## What counts as independent transfer

Keep these checks with the reviewer. Give the follow-up only after recording the first response. Replace a routine follow-up when time is short.

| Subject | A correct number could hide this mistake | Evidence to request |
|---|---|---|
| Algebra | A1.9 can be completed by listing just a few terms. | Ask for a test for an arbitrary display value. On the return problem explain why 12 remains impossible even after the visible changes become tiny. |
| Geometry | The student assumed the segment was parallel from a sketch. | Reverse just $AE:EC$ to $2:3$, keeping the first division. The two endpoint distances from $BC$ are now different fractions of the altitude, $2/5$ and $3/5$. |
| Number theory | Both a copied “no base” answer from N1.5 and an off-by-one error in a constant tail can go undetected. | Require the valid numeral as well as the rejection. On the return compare both moduli, with the initial term labeled explicitly. |
| Counting | Two marginal probabilities of a half look independent. | Ask which pair probabilities changed and why adding indicator expectations still works. |

## Archive calibration

The numbers in parentheses are stored difficulty ratings. These are reviewer route checks, with no new placements. The pool deliberately spans different demands. The AIME choices are selected because the solution closes with first-volume tools. A rating cannot measure a particular learner's readiness.

### Algebra

- `2026-amc-10b-4` (1580). Pair the terms with denominators $x\pm4$ and $x\pm3$. After checking poles and $x>0$, cancel $2x$ and solve $3/(x^2-16)=4/(x^2-9)$. Answer $\sqrt{37}$, D. Tests A1.7.
- `2024-amc-12b-13` (1640). Add before solving for the individual outputs. Completing squares gives $2(x-4)^2+2(y-1)^2-34$. Minimum $-34$, C, attained at $(4,1)$. Tests A1.2 and A1.8.
- `2021-fall-amc-10a-20` (1860). The two discriminants give $b^2\le4c,c^2\le4b$. The larger variable is at most four. Four pairs in $\{1,2\}^2$ and $(3,3),(4,4)$ give six, B. Tests A1.5 including a repeated root.
- `2026-aime-ii-1` (1840). The positive difference must divide 20 and 30. The four possibilities give tenth terms $4+9d$ summing to 178. Derive by listing factors locally. A1.9.
- `2025-aime-i-4` (2110). Factor as $(4x-3y)(3x+2y)$. Multiples of $(3,4)$ and $(2,-3)$ in the square give $51+67-1=117$. Include the common origin once. Supply the short coprimality argument for the two directions. A1.1 and A1.8.

### Geometry

- `2026-amc-10a-9` (1480). Under enlargement the smaller 12 must grow past 12. The larger 9 must come from the third side. Hence 9 maps to 12 and 12 to 16, D. Check the third side $27/4$ makes a triangle. Tests correspondence before proportion.
- `2025-amc-12b-10` (1620). Put the right vertex at the origin and the others at $(\sqrt3,0),(0,1)$. The altitude has slope $\sqrt3$. The hypotenuse and the median to the short leg meet it at abscissas $\sqrt3/4,\sqrt3/7$. Shorter share $3/7$, A. Tests G1.4 and G1.8.
- `2026-amc-12b-10` (1800). Center the diameter at zero. Radius 19 and a point at $-5$ give $x^2+y^2=361,(x+5)^2+y^2=256$. Thus $x=-13$ and area $152\sqrt3$, B. No power theorem required.
- `2017-amc-10b-15` (1600). The hypotenuse is five. Similarity gives $AE=9/5$, so $[ADE]=(9/25)[ADC]=54/25$, E. Contrast the shared height with squared similarity.
- `2011-aime-ii-2` (1970). For side $s$ equal end distances give $AE=CF=t$. The middle leg gives $|s-2t|=t$. Reject $s=t$ for interior points and use $s=3t$ to get $s^2=810$. **Reviewer control only.** The official value uses distinct named points. If coincidences are allowed $E=D,F=B$ also works with area 450. Keep this ambiguity out of the assessment. In original problems explicitly require interior points or ask for both cases.
- `2009-aime-ii-3` (1890). Perpendicular slopes give $AD^2=2(100)^2$, so the integer part is 141. Compare $141^2,142^2$ directly. G1.8.

### Number theory

- `2026-amc-10a-11` (1460). The missing number divides 240 or is a multiple of it. The eligible values $120,480,720,960$ sum to 2280, D. Check the distinctness clause.
- `2026-amc-12b-9` (1680). Divide by two. From $10a+13b=1013$, $a=9$ is the first positive possibility modulo 13, giving $b=71$. Each subsequent step increases the sum by three. Minimum 80, B.
- `2025-amc-10a-17` (1730). The gcd of the adjusted numbers is 45. Only divisor 45 exceeds 16. Tens digit 4, E. The gcd alone needs the remainder bound.
- `2015-aime-ii-1` (2050). Reduced multipliers $39/50,29/25$ force a common multiple of 39 and 29. The least is 1131, giving 131. Check both inverse prices are integers.
- `2019-aime-ii-3` (1990). The shared factors of 71 with 70 and 72 are one. Hence the middle variable is 71 and the two ordered factor-pair counts multiply to $8\cdot12=96$. N1.3–4.

### Counting

- `2024-amc-10a-9` (1350). Assign each grade to three temporarily named pairs in $6!/(2!)^3$ ways. Divide the product by $3!$ for team labels, giving 1350, B. Require the reason for dividing only once.
- `2023-amc-12b-8` (1570). Group by minimum $k$. Choose $k-1$ larger elements from $12-k$, with $1\le k\le6$. Total 144, D. C1.1–2.
- `2022-amc-12b-12` (1630). Exclude the $4^4$ rolls with no high result and the $4\cdot2\cdot2^3$ with one high and three low. Remainder $61/81$, D. Test disjointness.
- `2026-amc-10b-16` (1770). Condition on the red cells. With zero through four reds the allowed completions contribute $16,8,6,4,1$. Total 35, E. Two reds force all remaining squares white.
- `2017-aime-ii-4` (2230). Up to six ternary digits give 126 possibilities. With seven digits the prefixes 1 and 21 add 64 and 32. Prefix 22 is too large even with the smallest suffix. Total 222. Supply the place-value expansion from N1.5 before using this cross-subject stretch.
