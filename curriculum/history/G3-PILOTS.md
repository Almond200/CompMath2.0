# Geometry III · lesson plans and acceptance problems

> **A finished plan, kept as a record (2026-12-25).** Approved on 2026-12-17; Geometry III is written and live since 2026-12-23.

[Architecture and prerequisites](G3-ARCHITECTURE.md) · [G2 boundary](G3-AUDIT.md) · [Stress tests](G3-STRESS-TESTS.md) · [G3.1 packet](../packets/G3.1.md)

**Status.** Proposed teaching sequences and author checks for CR-11. Only G3.1 has pages on this branch. The tasks below have visible solution targets for reviewers. None has been placed in a student set or tried with learners. Keep fresh variants in reserve for actual assessment.

## Reading the work

For each substantial result, start from a concrete obstacle. Ask for a prediction before displaying the construction. Derive the claim with its domain, use it directly, change a hypothesis, remove the method cue and return to the idea later in a different problem. Read the last two problems with solutions closed. Cover section titles and inspect figure marks, hints and the preceding example for accidental clues.

Record the student's first substantial written step before offering a hint. Record the cue if one was needed. Use four separate judgments. Leave an unobserved dimension blank.

| Evidence | 0 | 1 | 2 |
|---|---|---|---|
| First choice | No workable start | A hint supplies the decisive choice | Selects a useful object or model and explains what it removes |
| Derivation | Missing or invalid claim | Correct idea with a gap or substantial help | Derives the needed relation with its hypotheses |
| Validity | Retains a false candidate or asserts equality | Checks only some cases or needs a cue | Justifies every branch, converse or witness needed |
| Delayed transfer | Repeats an inapplicable pattern | Recognizes the idea after prompting | Adapts or abandons the earlier approach for a reason, without a cue |

Do not average away a failed proof or a supplied first step. For mathematical advancement, collect a derivation and a valid use of a result beyond G2. For strategic advancement, collect a defensible first choice and a delayed, unprompted transfer. The chapter packet should identify a problem for each and include a plausible competing route. A correct G2 shortcut earns full problem credit. Leave the untested G3 derivation blank and use another item. An exact-answer grader cannot fill these fields.

**Calibration on G3.1.** A student who repeats the bound 15 in p-limit may have chosen a good transformation but has missed the feasibility test. Showing that the crossing is forbidden still leaves the true minimum to prove. A student who solves r-pair with coordinates has made a legitimate independent choice. Ask what eliminated the need to locate both feet separately. Neither observation demonstrates the full Fermat construction.

## Where to pause for prerequisites

Use these as short checks before the indicated sections. If a student gets stuck, return to the cited idea and try a different example.

- Before G3.2.1, orient a line from $B=0$ to $C=4$ and put $D=6$. The ratio $BD/DC$ is $-3$ and the weights giving $D$ are $-1/2,3/2$. Check by substitution (G2.8, G2.13).
- Before G3.7.2, ask whether $(x,y)\mapsto(x+y,y)$ preserves area and right angles. Its determinant is one. The images of the coordinate vectors have dot product one (G2.13, A2.21).
- Before G3.8.2, test $\bar z=1/z$ at $i,2i,0$. It holds only at $i$ among these, and the right side is undefined at zero (A2.20).
- Before G3.11.2, use the columns $(1,0,0),(1,2,0),(0,0,3)$ to distinguish the oriented determinant 6, tetrahedral volume 1 and squared parallelepiped volume 36 (G2.14, A2.21).

## Pilots for dense sections

Each row budgets one opening investigation, one sustained argument, a short direct check and a contrasting case. The final column is a separate problem outside that immediate sequence. Rows sharing a section need two distinct teaching passages. If a passage loses either its proof or its contrast in a trial layout, split it before committing to the section count. Pilot G3.2.2–3 first after approval. Check G3.9 independently with the contact prerequisites supplied, then again in sequence.

| Section and opening question | Argument and immediate check | Changed condition | Later independent evidence |
|---|---|---|---|
| 2.2. Can the distance to a center be recovered without three vertex coordinates? | Expand a normalized weighted average about the circumcenter. Replace dot products by squared chords. Substitute normalized side lengths to obtain $OI^2=R(R-2r)$. | Negate the first weight before normalizing for the excenter. Recover $OI_a^2=R(R+2r_a)$ and explain why changing just the final sign is insufficient as a proof. | Recover an admissible radius from distance data. Reject $R<2r$ and justify equality. |
| 2.3. What happens to the ordered feet when their source crosses the circle? | Predict the sign, fix the foot order and derive the signed pedal-area law using projections. Check the center gives one quarter. | On the circumference the determinant vanishes. Outside it reverses sign. Test a vertex where feet coincide. | Recover a locus from an ordinary area. In 12.1 compare two reference triangles. |
| 3.2. Can three individually valid axes fail to meet? | Subtract normalized powers pairwise. Prove concurrency for noncollinear centers and check one example. | Slide a center into line with the other two. Distinguish parallel axes from identical ones. Then coincide two centers. | Reconstruct a missing constraint. Reserve classification of a parameter family for 3.7. |
| 6.4, first passage. Which ratio survives projection? | Solve the two line equations for a fractional linear map. Cancel four differences and recover a fourth finite image. | Aim a ray parallel to the target. Explain which source and image are missing. | Recover the preimage from a cross ratio when point order is reversed. |
| 6.4, second passage. Where does the polar cut a secant? | Measure from the chord midpoint. For half-chord $h$ derive $pq=h^2$ from the polar equation, then cross ratio $-1$. Test a diameter. | Move $P$ to the midpoint, an endpoint or the circle center. Distinguish parallelism, collapsed data and an absent finite polar. | Find the missing point on an oblique chord with no tangent contacts drawn. Defer the conic pencil to 6.6. |
| 7.3. Can a circle be recognized in a triangle frame? | Homogenize the weighted power identity and find the other intersection of a cevian with the circumcircle. | Test double contact and a zero-sum triple before normalization. | Choose a triangle frame or ordinary coordinates for a missing intersection. |
| 7.3, second passage. What changes under a shear? | Polarize the displacement norm and derive the perpendicularity test. Check two directions using the original side lengths. | A shear preserves incidence while the original dot product fails in the new coordinates. | Compare an area target and a distance target on the same data. |
| 7.4. Are two ways of reflecting the three traces equivalent? | Reflect traces in side midpoints to derive isotomic reciprocals. Verify involution. In a second passage use angle bisectors and the 2.7 ratio product to derive the squared-side factors. | Test a zero coordinate, then nonzero coordinates with zero image sum. | Derive the forbidden locus for a finite isogonal image. Recheck it in a different model in 8.6. |
| 9.2. Can two circles turn into intersecting lines? | From the reciprocal distance formula and substitution recover both lines and the missing second intersection. | Move to tangency at the pole. Parallel lines have no finite crossing. | Return a candidate from a non-chain problem and check both original circles. |
| 10.3. Why should a best center exist? | Partition by farthest site. On one closed cell minimize distance to its site using projections and endpoints. Compare all nonempty cells. | Include a single site, a tie along a line and an unbounded cell. | Decide whether a proposed circumcenter really minimizes the largest distance. |
| 10.4, first passage. Which sites prevent a smaller disk? | Derive sufficiency by weighted squares. For necessity move toward the nearest point of the contact hull and bound the step by slack at all other sites. | A disk with only two nonopposite contacts can shrink. | Give a direction of improvement or certify a proposed center. |
| 10.4, second passage. How many witnesses suffice? | Vary affinely dependent contact weights keeping the sum and center fixed. Stop as one weight vanishes. Recover the pair or triple test. | Compare a right triangle with a nearby acute one. Add a site outside the proposed disk. | Rebuild a certificate after one site moves. Check all unused sites. |
| 11.2. Can four legitimate faces fail to fit? | Construct edge vectors successively. Divide consecutive leading Gram determinants to recover squared altitude. Check the orthogonal case. | A negative height square precludes existence. Zero after a valid base gives a planar figure. Reorder a collapsed base. | Reject the face-valid data below and exhibit a feasible change. |
| 11.6, first passage. Is the middle section enough? | With one vertex above the base derive $(1-t)^2 A_0$ by similarity. Verify the three-section rule against pyramid volume. | Reverse top and bottom. Compare solids with the same middle area and different end areas. | Decide where intermediate levels force subdivision. |
| 11.6, second passage. What if each parallel plane contains two vertices? | Derive $A(t)=t(1-t)ab\lvert\sin\theta\rvert$ from the two opposite edges. Prove the volume by the triple product, then sum a tetrahedral decomposition. | Rotate one edge while keeping both lengths and the plane separation fixed. | Reconstruct a volume from middle-section data and explain why a frustum formula fails. |

## Acceptance problems for reviewers

Keep only the problem data visible during an attempt. For the familiar techniques in G3.1 use the separate packet above. The identifiers and checks belong in the author packet. Several cases deliberately admit shorter solutions. Change the geometry before using any of these for a delayed test.

| Home | Data for a fresh attempt | Essential check or answer |
|---|---|---|
| 2.3 | A triangle has circumradius 4. The triangle of projections onto the sidelines has one eighth its ordinary area. Where can the source be? | $\lvert16-OP^2\rvert=8$. Both concentric circles of squared radii 8 and 24 work. |
| 2.7 | In $ABC$, the bisector $AD$ cuts $BC$ into $BD=4$, $DC=5$. Given $AD=5$, find the distance from $B$ to the second meeting of ray $AD$ with the circumcircle. Is the answer forced without the bisector condition? | $DM=4$ by power, so $MB^2=4(5+4)=36$. With $B=(0,0),C=(9,0),A=(4,5)$ and the same $D$, the other meeting is $(4,-4)$, giving $MB^2=32$. |
| 3.6 | Take $A=(0,0),B=(6,0),C=(0,8)$ and $D=(3,4),E=(0,4),F=(2,0)$. Circles $AEF,BFD$ meet again at $M$. Where does $DEM$ next meet $AC$ after $E$? | At $C$ by two directed chord relations. Check $M=(32/13,48/13)$. Equal powers alone need not vanish. |
| 3.7 | Can every circle $x^2+y^2-2tx+1=0$, $t>1$, pass through the same point? Which member goes through $(2,1)$? | The shared axis $x=0$ gives no real point. The unique member has $t=3/2$. |
| 3.8 | A disk lies in the first quadrant, touches both axes and touches the unit disk centered at $(4,4)$ externally. Find all radii. Now require the whole disk to lie in $x\le10$. | $\sqrt2\lvert r-4\rvert=r+1$ gives $9\pm5\sqrt2$. Both work initially. Test $2r\le10$, leaving only the smaller. |
| 4.3 | $A=(1,0),B=(0,2),C=(0,3),D=(-6,0)$. Does the center of the direct similarity sending $A,B$ to $C,D$ also serve for $A,C$ to $B,D$? | Both direct maps turn a quarter turn about the origin. Scales 3 and 2 differ. Swap only the second target pair to break this conclusion. |
| 5.3 | From $(0,0),(1,0),(0,1)$ draw lines of direction $(1,2)$ to the opposite sidelines. What does the product of the three signed sine quotients establish? | Ratios $2,-3/2,-1/3$ have product one. No finite meeting point exists. Change one exterior point to test the sign. |
| 5.6 | Use the consecutive steps $(4,0),(0,3),(-2,-1),(-2,1),(0,-3)$. Exchange steps three and four. Which quantities change? | Endpoint and perimeter stay fixed. Areas change from 10 to 14. For a reconstruction task, give the last two steps only as positive multiples of $(-2,1)$ and $(0,-1)$ in the first path. Closure forces multipliers 1 and 3. |
| 6.4 | A circle of radius 5 has a diameter with endpoints at $-5,5$. Tangents from coordinate 10 meet it at two contacts. Where does their chord meet the diameter? | $5/2$. Verify the harmonic ratio. With the source moved to 2 the polar remains finite but real contacts disappear. |
| 7.4 | In the unit right triangle based at the origin, reflect the three lines to the fourth square corner in their respective angle bisectors. Do they have a finite common point? | Weights $(-1,1,1)$ become $(-2,1,1)$, with zero sum. Check parallelism directly. |
| 8.3 | The unit circle has chords on $y=0$ and $x=1/2$. Reflect their intersection across the line joining $1$ and $i$. | The intersection is $1/2$ and the reflection $1+i/2$. Replacing its conjugate by its reciprocal would give a false image. |
| 9.2 | The circles $x^2+y^2=2x$ and $x^2+y^2=4y$ share the origin. Recover the distance to their other intersection in two ways. | Unit inversion gives $x'=1/2,y'=1/4$. Return to $(8/5,4/5)$ and distance $4/\sqrt5$. Direct subtraction is competitive. |
| 10.4 | What disk encloses $(-2,0),(2,0),(0,t)$ most tightly for $t>0$? | For $t\le2$ the base is a diameter. For $t>2$ the three contacts force center $(0,(t^2-4)/(2t))$. Show the center is in their hull. |
| 10.6 | How small a square can contain a freely rotated $4\times1$ rectangle? Replace it with $3\times2$. | For $a\ge b$ reduce by symmetry to $0\le\theta\le45^\circ$. The controlling span is $a\cos\theta+b\sin\theta$. Put $t=\tan\theta$. Subtract the smaller squared endpoint value times $1+t^2$ from $(a+bt)^2$. The concave quadratic is nonnegative at both ends. Minima are $5/\sqrt2$ and 3. |
| 11.2 | Three unit edges from one vertex have mutual dot products $-3/4$. Is a tetrahedron possible? | Every face exists separately. The sum of the three vectors would have squared length $-3/2$. Gram determinant $-49/32$ confirms failure. Replace the dot products by zero for a witness. |
| 11.6 | Opposite edges of lengths 4 and 6 lie in parallel planes 3 apart with directions at $30^\circ$. What volume is enclosed by the four endpoints? | Middle area 3, end areas zero, volume 6. A right angle doubles this. |
| 12.2 | A rectangle has edge vectors $(4,0,0)$ and $(0,1,1)$. Can a square of side $18/5$ in the plane of the rectangle cover it? | No. The intrinsic sides are $4,\sqrt2$ and the least side is $1+2\sqrt2$. The horizontal projection gives $5/\sqrt2$, which would falsely suggest yes. |

**Controls.** Include the [perpendicular chords problem and the hyperbola bound](G3-STRESS-TESTS.md) alongside a fresh nonorthogonal reconstruction and an unattained extremum. Log a successful G2 solution as such. For G3.12, compare untimed solutions and rehearse recovery from an actual stalled equation before opening a different timed set. Keep the cumulative review unseen.
