// Geometry II: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (curriculum/batches/B6-geometry-ii-review.md §5). The back matter's other pages
// (the theorem and formula index, the references) and the index's links are generated from the
// chapters by js/textbooks.js; tools/curriculum/check-matter.cjs checks every location here,
// and tools/curriculum/verify/g2_front.py every self-check answer.
//
// Locations ("at"): "G2.7" a chapter, "G2.7.3" a section, "G2.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["geometry-2"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Geometry II is the second volume of the geometry course. Geometry I built the working kit of a careful student: angle chasing, congruence and similarity, right triangles, area, the first facts about circles, coordinates and solids. This volume turns that kit into the geometry of the American competitions, from the middle of the AMC 10 and AMC 12 to the AIME.

### What competition geometry asks

A contest geometry problem is rarely hard because a fact is unknown. It is hard because the useful fact is hidden. The problems in this book train three habits.

- __Seeing structure.__ Four points that lie on one circle although no circle is drawn; two triangles that are similar because they share an angle and stand on the same arc; a right angle that comes from a diameter. Most of the book's first half is about finding such structure and knowing what it gives.
- __Computing exactly.__ Answers are exact numbers: $4+2\sqrt2$, not $6.83$. A method is good when it leads to a short exact computation, and a computation that grows long is usually a sign that a better method exists.
- __Choosing a method.__ The same problem can often be done by angle chasing, by trigonometry, in coordinates, with vectors or by a transformation. Knowing several, and recognizing early which one the problem favors, is the skill the later chapters build.

### The idea of the book

The fourteen chapters are one course, not fourteen topics.

- __Circles and polygons__ (Chapters G2.1 to G2.5): regular polygons, the power of a point, cyclic quadrilaterals, and the theorems of Ptolemy and Stewart.
- __The metric toolkit__ (Chapters G2.6 to G2.8): lines and circles in coordinates, the laws of sines and cosines, and the centers and cevians of a triangle.
- __Curves__ (Chapters G2.9 to G2.11): conic sections, parametric curves and polar coordinates.
- __Maps and space__ (Chapters G2.12 to G2.14): transformations, vectors and three-dimensional geometry.

Later chapters return to earlier facts with new tools rather than repeating them. The distance from a point to a line is found in coordinates in Chapter G2.6 and read off a normal vector in Chapter G2.13; the law of cosines of Chapter G2.7 becomes a line of dot-product algebra; the power of a point of Chapter G2.2 reappears as the radical axis of two circles. When that happens the text names the fact's first home, so that each idea has one place where it is taught.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Many of them come from past contests: the AMC 10, AMC 12 and AIME, HMMT, ARML and other tournaments. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all by contest and year. The rest, including every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Geometry II Review}} mixes problems that need two or more chapters at once.

The book assumes Geometry I and the parts of Algebra I and II listed under {{go:front/prerequisites|Prerequisites}}, which also has a short self-check.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in geometry, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1100 | __Too early.__ Most Practice Problems would be out of reach. Read Geometry I first, above all similarity and circles. |
| 1100 to 1400 | __A stretch.__ You are safe with similar triangles, but circles and trigonometry are recent. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1400 to 1900 | __The best fit.__ You solve the middle geometry problems of an AMC 10 or AMC 12, not the last ones. Read everything, and work most of the problems. |
| 1900 to 2300 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2300 | __Probably too easy.__ Power of a point, cyclic quadrilaterals, the laws of sines and cosines and mass points are all routine. Go to Geometry III. |

Half of the contest problems in this book are rated between 1600 and 2200; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in geometry, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Algebra II.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A problem or a picture that the old methods cannot handle well, the chapter's plan, and a list headed "What you need" that names the earlier sections the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements (Theorems, Corollaries, Definitions), worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this lesson" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
- __Summary and next steps.__ The chapter's results in one place, with a note on where they are used next.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question in the running text, on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph above it. |
| Example | A problem with a full solution | Try it for a few minutes first, then read the solution and notice what signaled the method. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone, without first looking back at the Examples. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section a problem needs: recognizing the tool is the exercise. |
| Challenge Problem | Harder problems that combine the chapter's ideas, in rising difficulty | Expect to spend real time on each. A first reading can leave the last few for later. |

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter G2.7. Theorems, Corollaries and Definitions share one count ("Theorem 2.1", "Definition 2.4"), and figures have their own ("Figure 2.3"). A result recalled from an earlier chapter appears in a box headed Recall and is not numbered again.

### The marks beside a problem

Some problems have one or two stars after their number. Point at the stars, or tap them, to see what they mean.

- __One star:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- __Two stars:__ a very hard problem. Take your time, and come back another day if you need to.

Stars stand on Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a star can still take some work. The first volumes also flag the essential problems of their long practice sets. The sets in this book are short enough to do whole.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. Open a hint only after a real attempt, and the second only if the first was not enough. Most problems have no hint, and Examples and Checkpoints never do.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type $2\sqrt3$ as 2sqrt(3), $\frac{3}{4}$ as 3/4, and $7\pi$ as 7pi. Any equivalent form is accepted, so 6/8 and 0.75 both count for $\frac34$. A multiple-choice problem from a contest takes its letter. A problem whose answer is an expression in a variable says so, and any equivalent expression is accepted. A proof problem has a box for your argument instead, and its solution can be opened once something is written.

Show Solution opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, and each Introduction's "What you need" list names what it uses. The main dependencies are these.

- Chapters G2.2 to G2.5 build on one another: the power of a point, then cyclic quadrilaterals, then Ptolemy's theorem.
- Chapter G2.6 (lines and circles in coordinates) is used by every chapter from G2.8 on.
- Chapter G2.7 (the laws of sines and cosines) is used by Chapters G2.8 and G2.11 to G2.14.
- Chapters G2.10 and G2.11 measure angles in radians; every other chapter uses degrees.

A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes Geometry I and parts of Algebra I and Algebra II. Each chapter's Introduction lists exactly what that chapter uses; this page collects the list, with the self-check below to help you decide where to start.

### From Geometry I

- Angle sums of polygons (G1.7.1); congruent and similar triangles, by AA and SAS (G1.2, G1.3.1); the angle-bisector theorem (G1.3.4).
- The Pythagorean theorem and its converse, special right triangles, and the altitude to the hypotenuse, $h=\dfrac{ab}{c}$ (G1.4.1 to G1.4.3).
- Area by shared heights and area ratios (G1.5.1, G1.5.5).
- The four triangle centers (G1.6.1 to G1.6.4); the incircle and $K=rs$, and Heron's formula (G1.6.2, G1.6.5).
- Circles: a radius to a tangent point is perpendicular to the tangent, and the perpendicular from the center bisects a chord (G1.7.2); inscribed angles, half the central angle on the same arc (G1.7.4, G1.7.5); equal tangent lengths and Pitot's theorem (G1.7.6).
- Coordinates, slopes, the midpoint and distance formulas (G1.8); volumes of prisms, pyramids, cones and spheres (G1.9).

### From Algebra I and II

- Quadratic equations: completing the square, the discriminant and Vieta's formulas (A1.5).
- The AM–GM (A2.11) and Cauchy–Schwarz (A2.12) inequalities for two or more terms.
- Trigonometry: acute-angle values (A2.15), sine and cosine of any angle (A2.16.2), the sum and double-angle formulas (A2.16, A2.17), radian measure, and the inverse sine (A2.19.1). Chapter G2.7 is the first to use them.
- $2\times2$ matrices (A2.21), only for the optional Section G2.14.6.

### Self-check

Ten short problems on the facts above. If you solve eight or more without help, start with Chapter G2.1. If one goes wrong, its solution names the section of Geometry I or Algebra to review; a reader who misses several should finish those sections first. Trigonometry is needed from Chapter G2.7 on, so a reader still learning it can start the book and learn it alongside the first six chapters.

{{item:pre-inscribed}}

{{item:pre-tangent}}

{{item:pre-tangential}}

{{item:pre-parallel}}

{{item:pre-shared}}

{{item:pre-altitude}}

{{item:pre-bisector}}

{{item:pre-heron}}

{{item:pre-coords}}

{{item:pre-trig}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $\overline{AB}$, $AB$ | The segment from $A$ to $B$, and its length |
| $\angle ABC$ | The angle at $B$ between rays $BA$ and $BC$, and its measure |
| $[ABC]$, $[ABCD]$ | The area of triangle $ABC$, of polygon $ABCD$ |
| $\overset{\frown}{AB}$ | The arc from $A$ to $B$; its measure is that of the central angle on it |
| $a,b,c$; $s$; $K$ | The sides opposite $A,B,C$; the semiperimeter; the area of a triangle |
| $R$, $r$ | A triangle's circumradius and inradius |
| $O,I,G,H$ | The circumcenter, incenter, centroid and orthocenter |
| $\overrightarrow{AB}$ | The displacement vector from $A$ to $B$ |
| $\mathbf{u}$, $\mathbf{v}$ | Named vectors, in bold |
| $\mathbf{u}\cdot\mathbf{v}$, $\mathbf{u}\times\mathbf{v}$ | The dot product and the cross product |
| $(x,y)$; $(r,\theta)$; $(x,y,z)$ | Cartesian coordinates; polar coordinates; coordinates in space |

### Conventions

- __Angles__ are in degrees, except in Chapters G2.10 and G2.11, which use radians.
- __Lengths and areas__ are positive. A signed quantity (the signed product of Chapter G2.2, a directed distance, an oriented area, a signed distance to a plane) is used only where it is defined, and the text says so when it appears.
- __Results are cited by name__ in the text ("the tangent–secant theorem"); the name links to the statement on its first uses. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "Section G2.7.3" is the third section of Chapter G2.7. Inside a chapter, items are numbered by kind ("Example 7.4", "Practice Problem 7.12"), numbered statements share one count ("Theorem 7.2", "Definition 7.3"), and figures have their own ("Figure 7.5").
- __References to other volumes__ use their codes: "G1.7.4" is Geometry I, Chapter 7, Section 4, and "A2.15" is Algebra II, Chapter 15.
- __Answers__ are exact. A length such as $4+2\sqrt2$ is typed 4+2sqrt(2), a fraction as 3/4, a multiple of $\pi$ as 7pi; a contest's multiple-choice problem takes its letter. {{go:front/how-to-use|How to Use This Book}} has the details.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/g2_front.py).
  items: {
    "pre-inscribed": { kind: "checkpoint",
      q: String.raw`Points $A$, $B$, $C$ lie on a circle with center $O$, and $\angle AOB=130^\circ$. The point $C$ is on the major arc $AB$. Find $\angle ACB$ in degrees.`,
      answer: "65",
      solution: String.raw`An inscribed angle is half the central angle on the same arc (G1.7.4). Since $C$ is on the major arc, $\angle ACB$ stands on the minor arc $AB$, whose central angle is $130^\circ$. So $\angle ACB=65^\circ$.` },
    "pre-tangent": { kind: "checkpoint",
      q: String.raw`A circle has center $O$ and radius $5$. The tangent from a point $P$ touches it at $T$, and $PT=12$. Find $OP$.`,
      answer: "13",
      solution: String.raw`The radius $OT$ is perpendicular to the tangent at $T$ (G1.7.2), so triangle $OTP$ has a right angle at $T$ and $OP=\sqrt{5^2+12^2}=13$.` },
    "pre-tangential": { kind: "checkpoint",
      q: String.raw`A circle is tangent to all four sides of quadrilateral $ABCD$, with $AB=7$, $BC=9$ and $CD=8$. Find $DA$.`,
      answer: "6",
      solution: String.raw`The two tangents from a vertex have equal lengths (G1.7.6), so each side is the sum of the tangent lengths from its two ends, and the opposite sides have equal sums: $AB+CD=BC+DA$ (Pitot's theorem). So $DA=7+8-9=6$.` },
    "pre-parallel": { kind: "checkpoint",
      q: String.raw`In triangle $ABC$, the point $D$ is on $AB$ and $E$ is on $AC$, with $DE\parallel BC$. If $AD=4$, $DB=6$ and $BC=15$, find $DE$.`,
      answer: "6",
      solution: String.raw`Triangles $ADE$ and $ABC$ are similar (G1.3.2), with ratio $\dfrac{AD}{AB}=\dfrac{4}{10}$. So $DE=\dfrac25\cdot15=6$.` },
    "pre-shared": { kind: "checkpoint",
      q: String.raw`In triangle $ABC$ the point $D$ is on $BC$ with $BD:DC=2:3$, and $[ABC]=40$. Find $[ABD]$.`,
      answer: "16",
      solution: String.raw`Triangles $ABD$ and $ADC$ have the same height from $A$, so their areas are in the ratio of their bases, $2:3$ (G1.5.1). Hence $[ABD]=\dfrac25\cdot40=16$.` },
    "pre-altitude": { kind: "checkpoint",
      q: String.raw`A right triangle has legs $6$ and $8$. Find the length of the altitude to its hypotenuse.`,
      answer: "24/5",
      solution: String.raw`The hypotenuse is $10$. Computing the area twice, $\frac12\cdot6\cdot8=\frac12\cdot10\cdot h$, so $h=\dfrac{ab}{c}=\dfrac{48}{10}=\dfrac{24}{5}$ (G1.4.3).` },
    "pre-bisector": { kind: "checkpoint",
      q: String.raw`In triangle $ABC$, $AB=6$, $AC=9$ and $BC=10$. The bisector of $\angle A$ meets $BC$ at $D$. Find $BD$.`,
      answer: "4",
      solution: String.raw`The angle-bisector theorem (G1.3.4) gives $BD:DC=AB:AC=6:9=2:3$. So $BD=\dfrac25\cdot10=4$.` },
    "pre-heron": { kind: "checkpoint",
      q: String.raw`Find the area of a triangle with sides $13$, $14$ and $15$.`,
      answer: "84",
      solution: String.raw`The semiperimeter is $s=21$, and Heron's formula (G1.6.5) gives $K=\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7056}=84$. (Or: the altitude to the side $14$ splits it into $5$ and $9$, with height $12$, and $\frac12\cdot14\cdot12=84$.)` },
    "pre-coords": { kind: "checkpoint",
      q: String.raw`The line through $(1,2)$ and $(3,8)$ crosses the $y$-axis at $(0,b)$. Find $b$.`,
      answer: "-1",
      solution: String.raw`The slope is $\dfrac{8-2}{3-1}=3$ (G1.8.2), so the line is $y-2=3(x-1)$, that is $y=3x-1$, and $b=-1$.` },
    "pre-trig": { kind: "checkpoint",
      q: String.raw`A right triangle has hypotenuse $12$ and an acute angle of $60^\circ$. Find the length of the side opposite that angle.`,
      answer: "6sqrt(3)",
      solution: String.raw`The opposite side is $12\sin60^\circ=12\cdot\dfrac{\sqrt3}{2}=6\sqrt3$ (A2.15). Without trigonometry: it is the longer leg of a $30$–$60$–$90$ triangle whose shorter leg is half the hypotenuse, $6$ (G1.4.2).` }
  },

  // About a hundred terms, each with the place that introduces it and, where one exists, its reference card.
  glossary: [
    { term: "Regular polygon", def: String.raw`A polygon whose sides are all equal and whose angles are all equal. Neither condition alone is enough: a rhombus has equal sides and a rectangle equal angles.`, at: "G2.1.1", card: "regular-polygon-area" },
    { term: "Center of a regular polygon", def: String.raw`The point equidistant from all the vertices of a regular polygon; it is also equidistant from all the sides.`, at: "G2.1:thm-center" },
    { term: "Circumradius", def: String.raw`The radius of the circle through all the vertices of a polygon; for a triangle it is written $R$.`, at: "G2.1.1" },
    { term: "Apothem", def: String.raw`The distance from the center of a regular polygon to each of its sides, which is the radius of the polygon's inscribed circle.`, at: "G2.1.1" },
    { term: "Central angle", def: String.raw`An angle whose vertex is the center of a circle. In a regular $n$-gon each side subtends a central angle of $\frac{360^\circ}{n}$.`, at: "G2.2.1" },
    { term: "Exterior angle of a polygon", def: String.raw`The turn made at a vertex when walking around the boundary, the supplement of the interior angle. The exterior angles of a convex polygon sum to $360^\circ$.`, at: "G2.1.2" },
    { term: "Golden ratio", def: String.raw`The number $\varphi=\frac{1+\sqrt5}{2}$, the ratio of a diagonal of a regular pentagon to its side.`, at: "G2.1:thm-golden", card: "golden-ratio-pentagon" },
    { term: "Equiangular hexagon", def: String.raw`A hexagon whose six angles are all $120^\circ$. Extending three alternate sides turns it into an equilateral triangle with three corners cut off.`, at: "G2.1:thm-equi", card: "equiangular-hexagon-area" },
    { term: "Bird-head model", def: String.raw`The area ratio of two triangles that share an angle: the product of the ratios of the two pairs of sides along that angle.`, at: "G2.1.4" },
    { term: "Inscribed angle", def: String.raw`An angle whose vertex lies on a circle and whose sides are chords. It is half the central angle on the same arc.`, at: "G2.2.1", card: "angle-chord-secant" },
    { term: "Secant", def: String.raw`A line that meets a circle at two points.`, at: "G2.2.3" },
    { term: "Tangent line", def: String.raw`A line that meets a circle at exactly one point. It is perpendicular to the radius drawn to that point.`, at: "G2.2.3", card: "tangent-facts" },
    { term: "Power of a point", def: String.raw`For a point $P$ and a circle with center $O$ and radius $r$, the number $OP^2-r^2$. It is negative inside the circle, zero on it and positive outside, and it equals the signed product along any line through $P$.`, at: "G2.2:def-power", card: "power-of-a-point" },
    { term: "Signed product", def: String.raw`For points $A$ and $B$ on a line through $P$, the product $PA\cdot PB$, taken negative when $A$ and $B$ lie on opposite sides of $P$.`, at: "G2.2:def-signed" },
    { term: "Radical axis", def: String.raw`The set of points with equal power with respect to two circles with different centers: a line perpendicular to the line of centers.`, at: "G2.6.7", card: "radical-axis" },
    { term: "Concyclic", def: String.raw`Lying on one circle. Three points not on a line are always concyclic; four points are concyclic only in special positions.`, at: "G2.3.1", card: "concyclicity-tests" },
    { term: "Cyclic quadrilateral", def: String.raw`A quadrilateral whose four vertices lie on one circle. Its opposite angles are supplementary, and conversely.`, at: "G2.3.2", card: "cyclic-quadrilateral" },
    { term: "Circumcircle", def: String.raw`The circle through the three vertices of a triangle, or through all the vertices of a cyclic polygon. Its center is the circumcenter.`, at: "G2.3:thm-three" },
    { term: "Tangent–chord angle", def: String.raw`The angle between a tangent and a chord drawn from the point of tangency. It equals the inscribed angle on the chord from the other side.`, at: "G2.4:thm-tc", card: "tangent-chord-angle" },
    { term: "Tangential quadrilateral", def: String.raw`A quadrilateral with a circle tangent to all four sides. Its two pairs of opposite sides have equal sums (Pitot's theorem).`, at: "G2.5.6", card: "pitots-theorem" },
    { term: "Bicentric quadrilateral", def: String.raw`A quadrilateral that is both cyclic and tangential: it has a circumcircle and an incircle.`, at: "G2.5.6", card: "poncelet-closure" },
    { term: "Ptolemy's theorem", def: String.raw`In a cyclic quadrilateral the product of the diagonals equals the sum of the products of the opposite sides.`, at: "G2.5:thm-ptolemy", card: "ptolemys-theorem" },
    { term: "Ptolemy's inequality", def: String.raw`For any four points $A,B,C,D$, $AB\cdot CD+BC\cdot DA\ge AC\cdot BD$, with equality exactly for a cyclic quadrilateral in that order.`, at: "G2.5:thm-ptolemy-ineq", card: "ptolemys-inequality" },
    { term: "Simson line", def: String.raw`The line through the feet of the perpendiculars from a point on a triangle's circumcircle to the three sides; the feet are collinear only for points of the circumcircle.`, at: "G2.5:thm-simson", card: "simson-line" },
    { term: "Stewart's theorem", def: String.raw`A relation between the sides of a triangle, a cevian and the two pieces it cuts on the opposite side, which finds the cevian's length.`, at: "G2.5:thm-stewart", card: "stewarts-theorem" },
    { term: "Brahmagupta's formula", def: String.raw`The area $\sqrt{(s-a)(s-b)(s-c)(s-d)}$ of a cyclic quadrilateral with sides $a,b,c,d$ and semiperimeter $s$.`, at: "G2.5:thm-brahmagupta", card: "brahmaguptas-formula" },
    { term: "General form of a circle", def: String.raw`The equation $x^2+y^2+Dx+Ey+F=0$ of a circle, from which completing the square recovers the center and the radius.`, at: "G2.6.4", card: "circle-equation" },
    { term: "Locus", def: String.raw`The set of all points that satisfy a condition, such as the points at a given distance from a fixed point, which form a circle.`, at: "G2.6.8" },
    { term: "Common tangent", def: String.raw`A line tangent to two circles: external when the circles lie on the same side of it, internal when they lie on opposite sides.`, at: "G2.6.10", card: "common-tangent-lengths" },
    { term: "Normal vector", def: String.raw`A nonzero vector perpendicular to a line (in the plane) or to a plane (in space). The line $Ax+By+C=0$ has normal vector $(A,B)$.`, at: "G2.6.1" },
    { term: "Point–line distance", def: String.raw`The distance $\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$ from the point $(x_0,y_0)$ to the line $Ax+By+C=0$.`, at: "G2.6:thm-point-line", card: "point-line-distance" },
    { term: "Semiperimeter", def: String.raw`Half the perimeter of a triangle, $s=\frac{a+b+c}{2}$.`, at: "G2.7:thm-heron" },
    { term: "Law of sines", def: String.raw`In any triangle, $\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}$, and the common value is $2R$.`, at: "G2.7:thm-los", card: "law-of-sines" },
    { term: "Law of cosines", def: String.raw`In any triangle, $c^2=a^2+b^2-2ab\cos C$: the Pythagorean theorem with a correction for an angle that is not right.`, at: "G2.7:thm-loc", card: "law-of-cosines" },
    { term: "Ambiguous case", def: String.raw`Two sides and an angle opposite one of them (SSA) may fit no triangle, one triangle or two triangles.`, at: "G2.7:thm-ssa" },
    { term: "Heron's formula", def: String.raw`The area $\sqrt{s(s-a)(s-b)(s-c)}$ of a triangle with sides $a,b,c$ and semiperimeter $s$.`, at: "G2.7:thm-heron", card: "herons-formula" },
    { term: "Ratio lemma", def: String.raw`The ratio in which a cevian $AD$ divides the opposite side, in terms of the angles it makes at $A$: $\frac{BD}{DC}=\frac{AB\sin\angle BAD}{AC\sin\angle DAC}$.`, at: "G2.7.10", card: "ratio-lemma" },
    { term: "Cevian", def: String.raw`A segment from a vertex of a triangle to a point of the opposite side or its extension. Medians, angle bisectors and altitudes are cevians.`, at: "G2.8", card: "cevas-theorem" },
    { term: "Circumcenter", def: String.raw`The center of a triangle's circumcircle, where the perpendicular bisectors of the sides meet. It is written $O$.`, at: "G2.8.1" },
    { term: "Incenter", def: String.raw`The center of a triangle's incircle, where the angle bisectors meet. It is written $I$.`, at: "G2.8.1", card: "incenter-coordinates" },
    { term: "Centroid", def: String.raw`The point where a triangle's medians meet, two thirds of the way from each vertex along its median. It is written $G$.`, at: "G2.8.1", card: "centroid-division" },
    { term: "Orthocenter", def: String.raw`The point where the three altitudes of a triangle (or the lines containing them) meet. It is written $H$.`, at: "G2.8.1", card: "orthocenter-properties" },
    { term: "Mass points", def: String.raw`A method that assigns weights to the vertices of a figure so that each point where cevians cross is a balance point, turning length ratios into arithmetic.`, at: "G2.8:thm-mass", card: "mass-points" },
    { term: "Section formula", def: String.raw`The point dividing segment $XY$ in the ratio $XP:PY=q:p$ is $P=\frac{pX+qY}{p+q}$, a weighted average of the endpoints.`, at: "G2.8.2", card: "section-formula" },
    { term: "Ceva's theorem", def: String.raw`Three cevians $AD$, $BE$, $CF$ of a triangle are concurrent exactly when $\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1$.`, at: "G2.8:thm-ceva", card: "cevas-theorem" },
    { term: "Menelaus's theorem", def: String.raw`Points $D$, $E$, $F$ on the lines $BC$, $CA$, $AB$ of a triangle lie on one line exactly when $\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1$ with exactly one or all three of them outside the sides.`, at: "G2.8:thm-menelaus", card: "menelaus-theorem" },
    { term: "Euler line", def: String.raw`The line through a triangle's circumcenter, centroid and orthocenter, on which $G$ divides $OH$ in the ratio $1:2$.`, at: "G2.8:thm-euler", card: "euler-line-ratio" },
    { term: "Nine-point circle", def: String.raw`The circle through the three midpoints of the sides, the three feet of the altitudes and the three midpoints from the orthocenter to the vertices. Its radius is $\frac R2$.`, at: "G2.8:thm-ninepoint", card: "nine-point-circle" },
    { term: "Excircle", def: String.raw`A circle tangent to one side of a triangle and to the extensions of the other two. Its center, an excenter, is where one internal and two external angle bisectors meet.`, at: "G2.8.6", card: "exradii" },
    { term: "Isogonal lines", def: String.raw`Two lines through a vertex of a triangle that are reflections of each other in the angle bisector there.`, at: "G2.8.8", card: "isogonal-conjugate" },
    { term: "Symmedian", def: String.raw`The reflection of a median in the angle bisector from the same vertex. It divides the opposite side in the ratio of the squares of the adjacent sides.`, at: "G2.8.8", card: "symmedian-lemoine" },
    { term: "Symmedian point", def: String.raw`The point where a triangle's three symmedians meet, also called the Lemoine point.`, at: "G2.8.8", card: "lemoine-point" },
    { term: "Conic section", def: String.raw`A curve cut from a double cone by a plane: an ellipse (the circle is a special case), a parabola or a hyperbola. Algebraically, a curve given by an equation of degree two.`, at: "G2.9", card: "conic-sections" },
    { term: "Parabola", def: String.raw`The set of points equidistant from a fixed point, the focus, and a fixed line, the directrix.`, at: "G2.9:thm-parabola", card: "parabola-focus-directrix" },
    { term: "Focus", def: String.raw`A fixed point in the definition of a conic: a parabola has one focus, an ellipse and a hyperbola two (the foci).`, at: "G2.9.1" },
    { term: "Directrix", def: String.raw`The fixed line in the focus–directrix description of a conic.`, at: "G2.9.1", card: "eccentricity" },
    { term: "Latus rectum", def: String.raw`The chord of a conic through a focus, perpendicular to the axis.`, at: "G2.9.1" },
    { term: "Ellipse", def: String.raw`The set of points whose distances to two fixed points, the foci, have a constant sum.`, at: "G2.9:thm-ellipse", card: "ellipse-properties" },
    { term: "Hyperbola", def: String.raw`The set of points whose distances to two fixed points, the foci, have a constant difference in absolute value. It has two branches.`, at: "G2.9:thm-hyperbola", card: "hyperbola-properties" },
    { term: "Eccentricity", def: String.raw`The number $e$ that measures a conic's shape: the ratio of the distance to a focus to the distance to the directrix. A conic is an ellipse for $e<1$, a parabola for $e=1$ and a hyperbola for $e>1$.`, at: ["G2.9.2", "G2.11.5"], card: "eccentricity" },
    { term: "Asymptotes", def: String.raw`The two lines that a hyperbola approaches far from its center. For $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ they are $y=\pm\frac bax$.`, at: "G2.9.3" },
    { term: "Rectangular hyperbola", def: String.raw`A hyperbola whose asymptotes are perpendicular, such as $xy=k$.`, at: "G2.9.3" },
    { term: "Reflective property", def: String.raw`A ray from one focus of an ellipse reflects off the curve through the other focus; a ray from the focus of a parabola reflects parallel to its axis.`, at: "G2.9:thm-reflect", card: "conic-reflective-property" },
    { term: "Parametrization", def: String.raw`A description of a curve as the positions $(x(t),y(t))$ of a point as a parameter $t$ runs through an interval.`, at: "G2.10.1", card: "conic-parametric" },
    { term: "Eliminating the parameter", def: String.raw`Combining $x(t)$ and $y(t)$ into one equation in $x$ and $y$ alone, which gives the curve but forgets the direction and speed of motion.`, at: "G2.10.1" },
    { term: "Cusp", def: String.raw`A sharp point of a curve. A parametrized curve can have one where the moving point stops for an instant and leaves in a new direction.`, at: "G2.10.4" },
    { term: "Relative motion", def: String.raw`The motion of one moving point as seen from another, found by subtracting their positions at each time.`, at: "G2.10.5" },
    { term: "Envelope", def: String.raw`A curve tangent to every member of a family of lines or curves.`, at: "G2.10.6" },
    { term: "Polar coordinates", def: String.raw`The description of a point by its distance $r$ from a fixed point (the pole) and the angle $\theta$ from a fixed ray (the polar axis).`, at: "G2.11.1", card: "polar-coordinates" },
    { term: "Pole", def: String.raw`The origin of a system of polar coordinates.`, at: "G2.11.1" },
    { term: "Polar axis", def: String.raw`The ray from the pole on which $\theta=0$, usually the positive $x$-axis.`, at: "G2.11.1" },
    { term: "Rose curve", def: String.raw`A curve $r=a\cos n\theta$ or $r=a\sin n\theta$. It has $n$ petals when $n$ is odd and $2n$ when $n$ is even.`, at: "G2.11.3" },
    { term: "Limaçon", def: String.raw`A curve $r=a+b\cos\theta$ (or with $\sin\theta$). For $a,b>0$ it has an inner loop when $b>a$ and is a cardioid when $a=b$.`, at: "G2.11.3" },
    { term: "Cardioid", def: String.raw`The heart-shaped limaçon $r=a+a\cos\theta$, with a cusp at the pole.`, at: "G2.11.3" },
    { term: "Archimedean spiral", def: String.raw`The curve $r=a\theta$, whose distance from the pole grows in proportion to the angle.`, at: "G2.11.3" },
    { term: "Semi-latus rectum", def: String.raw`Half the latus rectum: the number $\ell$ in the polar equation $r=\frac{\ell}{1+e\cos\theta}$ of a conic with a focus at the pole.`, at: "G2.11.5" },
    { term: "Cylindrical coordinates", def: String.raw`Coordinates $(r,\theta,z)$ in space: polar coordinates in the $xy$-plane together with the height $z$.`, at: "G2.11.7" },
    { term: "Spherical coordinates", def: String.raw`Coordinates in space given by the distance from the origin and two angles, as latitude and longitude locate a point on the earth.`, at: "G2.11.7" },
    { term: "Isometry", def: String.raw`A transformation that preserves distances, and so angles and areas: a translation, a rotation, a reflection, or a composition of these.`, at: "G2.12.2" },
    { term: "Translation", def: String.raw`The transformation that moves every point by the same vector.`, at: "G2.12.2" },
    { term: "Rotation", def: String.raw`The transformation that turns every point about a fixed center through the same angle.`, at: "G2.12.2", card: "rotation-90" },
    { term: "Reflection", def: String.raw`The transformation that sends each point $X$ to the point $X'$ with a fixed line as the perpendicular bisector of $XX'$. It reverses orientation.`, at: "G2.12.3", card: "reflection-coordinates" },
    { term: "Dilation", def: String.raw`The transformation with a center $O$ and a ratio $k$ that sends $P$ to $P'$ with $\overrightarrow{OP'}=k\overrightarrow{OP}$. It multiplies lengths by $|k|$ and areas by $k^2$.`, at: "G2.12.1", card: "homothety-monge" },
    { term: "Homothety", def: String.raw`Another name for a dilation.`, at: "G2.12.1", card: "homothety-monge" },
    { term: "Centers of similarity", def: String.raw`The two points from which one circle is a dilation of another: the external center, outside the segment of centers, and the internal center, between them.`, at: "G2.12.5", card: "homothety-monge" },
    { term: "Unfolding", def: String.raw`Replacing a broken path by a straight one by reflecting part of the figure, so that a shortest path becomes a segment.`, at: "G2.12.3", card: "unfold-the-bounces" },
    { term: "Vector", def: String.raw`A quantity with a length and a direction, drawn as an arrow and written as an ordered pair or triple of components.`, at: "G2.13.1", card: "vector-bash" },
    { term: "Dot product", def: String.raw`The number $\mathbf u\cdot\mathbf v=u_1v_1+u_2v_2$ (with a third term in space). It equals $|\mathbf u||\mathbf v|\cos\theta$, so it is zero exactly for perpendicular vectors.`, at: "G2.13:def-dot" },
    { term: "Unit vector", def: String.raw`A vector of length $1$, which records a direction alone.`, at: "G2.13.2" },
    { term: "Projection", def: String.raw`Of a vector $\mathbf u$ on a nonzero vector $\mathbf v$: the multiple $\frac{\mathbf u\cdot\mathbf v}{\mathbf v\cdot\mathbf v}\mathbf v$ of $\mathbf v$ that differs from $\mathbf u$ by a vector perpendicular to $\mathbf v$. Its length $\frac{|\mathbf u\cdot\mathbf v|}{|\mathbf v|}$ is the length of the shadow.`, at: "G2.13:thm-proj", card: "projection-formula" },
    { term: "Determinant", def: String.raw`For two vectors in the plane, the number $u_1v_2-u_2v_1$: the signed area of the parallelogram they span, positive when $\mathbf v$ is counterclockwise from $\mathbf u$.`, at: "G2.13:def-det", card: "determinant-geometric" },
    { term: "Shoelace formula", def: String.raw`The area of a polygon from the coordinates of its vertices in order, half the absolute value of a sum of $2\times2$ determinants.`, at: "G2.13:thm-shoelace", card: "shoelace-formula" },
    { term: "Varignon's theorem", def: String.raw`The midpoints of the sides of any quadrilateral form a parallelogram, with half the quadrilateral's area.`, at: "G2.13.5", card: "varignons-theorem" },
    { term: "Skew lines", def: String.raw`Two lines in space that neither meet nor are parallel; they lie in no common plane.`, at: "G2.14.1", card: "skew-lines-distance" },
    { term: "Coplanar", def: String.raw`Lying in one plane.`, at: "G2.14.1" },
    { term: "Cross product", def: String.raw`For vectors $\mathbf u,\mathbf v$ in space, the vector $\mathbf u\times\mathbf v$ perpendicular to both, by the right-hand rule, whose length is the area of the parallelogram they span.`, at: "G2.14:def-cross", card: "cross-product-area" },
    { term: "Right-hand rule", def: String.raw`The convention that fixes the direction of $\mathbf u\times\mathbf v$: with the fingers of the right hand curling from $\mathbf u$ to $\mathbf v$, the thumb points along it.`, at: "G2.14.2" },
    { term: "Triple product", def: String.raw`The number $\mathbf u\cdot(\mathbf v\times\mathbf w)$, the signed volume of the parallelepiped spanned by the three vectors.`, at: "G2.14.2" },
    { term: "Parallelepiped", def: String.raw`A solid with six faces that are parallelograms, the three-dimensional analogue of a parallelogram.`, at: "G2.14.2" },
    { term: "Dihedral angle", def: String.raw`The angle between two planes along their line of intersection, measured by two perpendiculars to that line, one in each plane.`, at: "G2.14.3", card: "dihedral-angle" },
    { term: "Distance to a plane", def: String.raw`The distance from a point to a plane, found from the plane's normal vector as the point–line distance is in the plane.`, at: "G2.14:thm-plane-dist", card: "point-plane-distance" },
    { term: "Cross-section", def: String.raw`The plane figure in which a plane cuts a solid.`, at: "G2.14.4", card: "plane-cross-section" },
    { term: "Net", def: String.raw`A flat figure that folds up into the surface of a solid. Shortest paths on a surface become segments on a suitable net.`, at: "G2.14.4", card: "unfold-the-surface" },
    { term: "Frustum", def: String.raw`The part of a cone or pyramid between its base and a plane parallel to the base.`, at: "G2.14.5", card: "frustum-volume" },
    { term: "Inscribed sphere", def: String.raw`A sphere tangent to every face of a solid, or to a cone's base and lateral surface.`, at: "G2.14.5", card: "insphere-radius" }
  ],
  // The subject index: each term's pattern ("find") locates it; the app links the sections where
  // it is taught or used most, and the Examples whose titles name it.
  index: [
    { term: "acute triangle", find: String.raw`\bacute triangle` },
    { term: "altitude", find: String.raw`\baltitudes?\b` },
    { term: "altitude to the hypotenuse", find: String.raw`altitude to the hypotenuse` },
    { term: "ambiguous case (SSA)", find: String.raw`ambiguous case|\bSSA\b` },
    { term: "angle between two lines", find: String.raw`angle between (the |two )?lines` },
    { term: "angle between two planes", find: String.raw`angle between (the |two )?planes|dihedral` },
    { term: "angle between two vectors", find: String.raw`angle between (the |two )?vectors|angle form of the dot product` },
    { term: "angle bisector", find: String.raw`angle bisector|bisector of (angle|\\angle)` },
    { term: "angle bisector, length of", find: String.raw`length of an angle bisector|bisector length|bislength` },
    { term: "angle bisector theorem", find: String.raw`angle[- ]bisector theorem|external bisector theorem` },
    { term: "angle chasing", find: String.raw`angle[- ]chas`, at: ["G2.3.4", "G2.4.5"] },
    { term: "angle in a semicircle", find: String.raw`semicircle` },
    { term: "apothem", find: String.raw`apothem` },
    { term: "arc length", find: String.raw`arc length` },
    { term: "arc midpoint", at: ["G2.8:thm-arcmid"] },
    { term: "Archimedean spiral", find: String.raw`Archimedean spiral` },
    { term: "area by coordinates", find: String.raw`shoelace|area of a (triangle|polygon) (from|in) coordinates` },
    { term: "area by determinants", find: String.raw`determinant` },
    { term: "area ratio", find: String.raw`area ratio|ratio of (the )?areas`, at: ["G2.1.4"] },
    { term: "areas of similar figures", find: String.raw`k\^2|areas by \$?k\^2|area law` },
    { term: "asymptote", find: String.raw`asymptot` },
    { term: "auxiliary lines and circles", find: String.raw`auxiliary` },
    { term: "axis of a parabola", find: String.raw`axis of (the )?parabola`, at: ["G2.9.1"] },
    { term: "balance point", find: String.raw`balance point|balanc(e|ing) (the )?masses` },
    { term: "barycentric weights", find: String.raw`weighted average` },
    { term: "bicentric quadrilateral", find: String.raw`bicentric` },
    { term: "billiard path", find: String.raw`billiard|bounc` },
    { term: "bird-head model", find: String.raw`bird-head|sharing an angle|shared-angle` },
    { term: "bisector, perpendicular", find: String.raw`perpendicular bisector` },
    { term: "Brahmagupta's formula", find: String.raw`Brahmagupta` },
    { term: "Bretschneider's formula", find: String.raw`Bretschneider` },
    { term: "cardioid", find: String.raw`cardioid` },
    { term: "Cartesian equation of a polar curve", find: String.raw`polar to Cartesian|Cartesian (form|equation)` },
    { term: "center of a circle from its equation", find: String.raw`completing the square` },
    { term: "center of similarity", find: String.raw`centers? of similarity|external center|internal center` },
    { term: "central angle", find: String.raw`central angle` },
    { term: "centroid", find: String.raw`centroid`, at: ["G2.8.1"] },
    { term: "Ceva's theorem", find: String.raw`\bCeva` },
    { term: "Ceva, trigonometric form", find: String.raw`trigonometric Ceva|trig Ceva` },
    { term: "cevian", find: String.raw`cevian` },
    { term: "chord", find: String.raw`\bchords?\b` },
    { term: "chord length", find: String.raw`length of a chord|chord length`, at: ["G2.6:cor-chord"] },
    { term: "choosing a method", find: String.raw`choos(e|ing) (a|the) (method|law|tool|origin|coordinates)|which (method|law|tool)`, at: ["G2.7.9"] },
    { term: "choosing an origin", find: String.raw`choos(e|ing) (an|the) origin|origin at`, at: ["G2.13.5"] },
    { term: "choosing coordinates", find: String.raw`choos(e|ing) coordinates|place (the|a) .{0,30} at the origin|put .{0,30} at the origin` },
    { term: "circle, equation of", find: String.raw`equation of (a|the) circle|\(x-a\)\^2\+\(y-b\)\^2`, at: ["G2.6.4"] },
    { term: "circle through three points", find: String.raw`three points .{0,40} circle|circle through (the )?three` },
    { term: "circles, two", find: String.raw`two circles` },
    { term: "circumcenter", find: String.raw`circumcenter` },
    { term: "circumcircle", find: String.raw`circumcircle` },
    { term: "circumradius", find: String.raw`circumradius` },
    { term: "collinearity", find: String.raw`collinear` },
    { term: "collision problems", find: String.raw`collision|collide` },
    { term: "common chord", find: String.raw`common chord` },
    { term: "common tangent", find: String.raw`common tangent` },
    { term: "completing the square", find: String.raw`completing the square|complete the square` },
    { term: "composition of transformations", find: String.raw`composition|compose` },
    { term: "concurrency", find: String.raw`concurren`, at: ["G2.8.3", "G2.8.5"] },
    { term: "concyclic points", find: String.raw`concyclic` },
    { term: "cone", find: String.raw`\bcones?\b` },
    { term: "conic section", find: String.raw`conic` },
    { term: "conjugate, isogonal", find: String.raw`isogonal conjugate` },
    { term: "constrained extremum", find: String.raw`extrem|maximi[sz]e|minimi[sz]e` },
    { term: "construction", find: String.raw`construct` },
    { term: "coordinates in space", find: String.raw`coordinates in space|three-dimensional coordinates|\(x,y,z\)` },
    { term: "coordinates of a rotated point", find: String.raw`x\\cos\\theta-y\\sin\\theta`, at: ["G2.12.2"] },
    { term: "coplanar points", find: String.raw`coplanar` },
    { term: "cosine of an angle from the sides", find: String.raw`reading an angle|angle from the sides` },
    { term: "cross product", find: String.raw`cross product` },
    { term: "cross-section", find: String.raw`cross-section` },
    { term: "cube", find: String.raw`\bcubes?\b` },
    { term: "cusp", find: String.raw`cusp` },
    { term: "cyclic quadrilateral", find: String.raw`cyclic quadrilateral` },
    { term: "cyclic quadrilateral, tests for", find: String.raw`concyclicity test|tests? for (a )?cyclic|crossing-product test|opposite-angle test|equal-angle test` },
    { term: "cylinder", find: String.raw`cylind` },
    { term: "cylindrical coordinates", find: String.raw`cylindrical coordinates` },
    { term: "decagon", find: String.raw`decagon` },
    { term: "determinant", find: String.raw`determinant` },
    { term: "diagonals of a polygon", find: String.raw`diagonals` },
    { term: "diagonals of a cyclic quadrilateral", find: String.raw`diagonals? of (a|the) cyclic` },
    { term: "diameter", find: String.raw`diameter` },
    { term: "dihedral angle", find: String.raw`dihedral` },
    { term: "dilation", find: String.raw`dilation` },
    { term: "directed distance", find: String.raw`directed (distance|length)|signed distance` },
    { term: "directrix", find: String.raw`directrix` },
    { term: "discriminant", find: String.raw`discriminant` },
    { term: "distance between parallel lines", at: ["G2.6:cor-parallel"] },
    { term: "distance formula", find: String.raw`distance formula` },
    { term: "distance from a point to a line", find: String.raw`distance from (a|the) point to (a|the) line|point[–-]line distance` },
    { term: "distance from a point to a plane", find: String.raw`distance (from (a|the) point )?to (a|the) plane` },
    { term: "distances to the sides", find: String.raw`distances to the sides|Viviani` },
    { term: "dodecagon", find: String.raw`dodecagon` },
    { term: "dot product", find: String.raw`dot product` },
    { term: "double-angle formula", find: String.raw`double-angle` },
    { term: "eccentricity", find: String.raw`eccentricity` },
    { term: "elimination of a parameter", find: String.raw`eliminat` },
    { term: "ellipse", find: String.raw`ellipse` },
    { term: "envelope", find: String.raw`envelope` },
    { term: "equation of a line", find: String.raw`Ax\+By\+C=0|y=mx` },
    { term: "equiangular hexagon", find: String.raw`equiangular` },
    { term: "equilateral triangle", find: String.raw`equilateral triangle` },
    { term: "equilateral triangle, point on the circumcircle", find: String.raw`arc of an equilateral triangle|point on the arc` },
    { term: "Euler line", find: String.raw`Euler line` },
    { term: "Euler's distance formula", find: String.raw`\bOI\^2|Euler's (distance )?formula` },
    { term: "excenter", find: String.raw`excenter` },
    { term: "excircle", find: String.raw`excircle|exradi` },
    { term: "extended law of sines", find: String.raw`extended (law of sines|sine law)|2R` },
    { term: "exterior angle of a cyclic quadrilateral", at: ["G2.3:cor-exterior"] },
    { term: "extremal problems", find: String.raw`extremal|largest|smallest` },
    { term: "focal chord", find: String.raw`focal chord` },
    { term: "focal distance", find: String.raw`focal (distance|radi|sum)` },
    { term: "focus", find: String.raw`\bfoc(us|i)\b` },
    { term: "folding", find: String.raw`fold` },
    { term: "foot of a perpendicular", find: String.raw`foot of the perpendicular|feet of the perpendiculars|\bfoot\b` },
    { term: "frustum", find: String.raw`frustum` },
    { term: "general form of a circle", find: String.raw`general form` },
    { term: "golden ratio", find: String.raw`golden ratio` },
    { term: "graphing polar curves", find: String.raw`polar curve|polar graph` },
    { term: "Heron's formula", find: String.raw`Heron` },
    { term: "hexagon", find: String.raw`hexagon` },
    { term: "homothety", see: "dilation" },
    { term: "hyperbola", find: String.raw`hyperbola` },
    { term: "incenter", find: String.raw`incenter` },
    { term: "incircle", find: String.raw`incircle|inscribed circle` },
    { term: "inradius", find: String.raw`inradius|K=rs` },
    { term: "inscribed angle", find: String.raw`inscribed angle` },
    { term: "inscribed sphere", find: String.raw`inscribed sphere|insphere|sphere inscribed` },
    { term: "integer lengths", find: String.raw`integer (side|length)s?` },
    { term: "intersecting chords theorem", find: String.raw`intersecting chords` },
    { term: "intersecting secants theorem", find: String.raw`intersecting secants` },
    { term: "intersection of a line and a conic", find: String.raw`meets the (parabola|ellipse|hyperbola|conic)|intersection(s)? of a line and` },
    { term: "intersection of polar curves", at: ["G2.11.4"] },
    { term: "inverse trigonometric functions", find: String.raw`arcsin|arccos|arctan|inverse sine` },
    { term: "isogonal lines", find: String.raw`isogonal` },
    { term: "isometry", find: String.raw`isometr` },
    { term: "isosceles trapezoid", find: String.raw`isosceles trapezoid` },
    { term: "lattice points", find: String.raw`lattice point` },
    { term: "latus rectum", find: String.raw`latus rectum` },
    { term: "law of cosines", find: String.raw`law of cosines` },
    { term: "law of sines", find: String.raw`law of sines` },
    { term: "Leibniz's formula", find: String.raw`Leibniz|sums? of squared distances` },
    { term: "limaçon", find: String.raw`lima[cç]on` },
    { term: "line in space", find: String.raw`lines? in space|line through .{0,30} in space` },
    { term: "locus", find: String.raw`\blocus|\bloci\b` },
    { term: "loci of moving points", find: String.raw`trajector|locus of (the )?(midpoint|point)`, at: ["G2.10.5"] },
    { term: "mass points", find: String.raw`mass point` },
    { term: "maximum area", find: String.raw`largest area|maximum area|maximal area` },
    { term: "median", find: String.raw`\bmedians?\b` },
    { term: "median length", find: String.raw`length of a median|median-length|median length` },
    { term: "Menelaus's theorem", find: String.raw`Menelaus` },
    { term: "midpoint", find: String.raw`midpoint` },
    { term: "midpoints of chords", find: String.raw`midpoints of (the )?chords` },
    { term: "minimum distance", see: "shortest path" },
    { term: "motion problems", find: String.raw`motion|velocity|speed` },
    { term: "net of a solid", find: String.raw`\bnets?\b|unfold.{0,20}surface` },
    { term: "nine-point circle", find: String.raw`nine-point` },
    { term: "normal vector", find: String.raw`normal vector|\bnormal\b` },
    { term: "oblique triangle", find: String.raw`oblique` },
    { term: "octagon", find: String.raw`octagon` },
    { term: "octahedron", find: String.raw`octahedron` },
    { term: "opposite angles of a cyclic quadrilateral", find: String.raw`opposite angles` },
    { term: "optimization", find: String.raw`optimi[sz]`, at: ["G2.6.9"] },
    { term: "orientation", find: String.raw`orientation|counterclockwise|clockwise` },
    { term: "oriented area", see: "signed area" },
    { term: "orthocenter", find: String.raw`orthocenter` },
    { term: "orthogonal vectors", find: String.raw`orthogonal|perpendicular vectors`, at: ["G2.13.2"] },
    { term: "parabola", find: String.raw`parabol` },
    { term: "parallel lines", find: String.raw`parallel lines` },
    { term: "parallel planes", find: String.raw`parallel planes` },
    { term: "parallelepiped", find: String.raw`parallelepiped` },
    { term: "parallelogram", find: String.raw`parallelogram` },
    { term: "parallelogram law", find: String.raw`parallelogram law|sum of the squares of the (sides|diagonals)` },
    { term: "parameter", find: String.raw`parameter` },
    { term: "parametric equations", find: String.raw`parametri[sz]` },
    { term: "parametric line", find: String.raw`parametric line|A\+t\(B-A\)` },
    { term: "pentagon", find: String.raw`pentagon` },
    { term: "perpendicular chords", find: String.raw`perpendicular chords` },
    { term: "perpendicular lines", find: String.raw`perpendicular lines|perpendicularity test|A_1A_2\+B_1B_2=0` },
    { term: "perpendicular to a plane", find: String.raw`perpendicular to (a|the) plane|normal to (a|the) plane` },
    { term: "petal", see: "rose curve" },
    { term: "Pitot's theorem", find: String.raw`Pitot` },
    { term: "plane, equation of", find: String.raw`equation of (a|the) plane|plane .{0,20}ax\+by\+cz` },
    { term: "polar axis", find: String.raw`polar axis` },
    { term: "polar coordinates", find: String.raw`polar coordinates` },
    { term: "polar distance formula", find: String.raw`polar distance|distance in polar` },
    { term: "polar equation of a conic", find: String.raw`polar (equation|form) of (a|the) conic|polar conic|e\\cos\\theta` },
    { term: "polygon, regular", see: "regular polygon" },
    { term: "regular polygon", find: String.raw`regular polygon|regular \$n\$-gon` },
    { term: "power of a point", find: String.raw`power of (a|the) point` },
    { term: "power, sign of", find: String.raw`sign of the power|power is (negative|positive)` },
    { term: "projection", find: String.raw`projection|project` },
    { term: "proof by vectors", at: ["G2.13.5"] },
    { term: "Ptolemy's inequality", find: String.raw`Ptolemy's inequality` },
    { term: "Ptolemy's theorem", find: String.raw`Ptolemy` },
    { term: "pyramid", find: String.raw`pyramid` },
    { term: "Pythagorean theorem", find: String.raw`Pythag` },
    { term: "radian measure", find: String.raw`radian` },
    { term: "radical axis", find: String.raw`radical axis`, at: ["G2.6.7", "G2.14.7"] },
    { term: "radius of a circle from three points", find: String.raw`R=\\frac\{abc\}|abc\}\{4K` },
    { term: "ratio lemma", find: String.raw`ratio lemma` },
    { term: "ratio of areas", see: "area ratio" },
    { term: "ratios on a cevian", find: String.raw`cevian ratio|ratio sum` },
    { term: "rectangular hyperbola", find: String.raw`rectangular hyperbola|xy=` },
    { term: "reflection", find: String.raw`reflect` },
    { term: "reflection in a line, coordinates of", find: String.raw`reflection in a line|reflect.{0,20}across.{0,20}line` },
    { term: "reflective property of conics", find: String.raw`reflective property|reflecting property` },
    { term: "regions formed by lines", find: String.raw`regions` },
    { term: "regular hexagon", find: String.raw`regular hexagon` },
    { term: "regular octagon", find: String.raw`regular octagon` },
    { term: "regular pentagon", find: String.raw`regular pentagon` },
    { term: "regular polyhedra", find: String.raw`regular (tetrahedron|octahedron|polyhedr)` },
    { term: "relative motion", find: String.raw`relative motion` },
    { term: "right angle on a diameter", find: String.raw`angle in a semicircle|right angle .{0,30}diameter` },
    { term: "right triangle", find: String.raw`right triangle` },
    { term: "rolling", find: String.raw`rolling|rolls` },
    { term: "rose curve", find: String.raw`\brose\b` },
    { term: "rotation", find: String.raw`rotat` },
    { term: "rotation by 90 degrees", find: String.raw`quarter turn|\(-b,a\)|90\^\\circ.{0,20}rotat|rotat.{0,30}90\^\\circ` },
    { term: "rotation of axes", find: String.raw`rotation of (the )?axes|xy term|removing the` },
    { term: "scale factor", find: String.raw`scale factor|factor \$k\$` },
    { term: "secant", find: String.raw`secant` },
    { term: "section formula", find: String.raw`section formula` },
    { term: "sector", find: String.raw`\bsectors?\b` },
    { term: "segment, division in a ratio", find: String.raw`divides .{0,40}in the ratio` },
    { term: "semi-latus rectum", find: String.raw`semi-latus` },
    { term: "semiperimeter", find: String.raw`semiperimeter`, at: ["G2.7.7"] },
    { term: "shoelace formula", find: String.raw`shoelace` },
    { term: "shortest path", find: String.raw`shortest path` },
    { term: "signed area", find: String.raw`signed area` },
    { term: "signed product", find: String.raw`signed product` },
    { term: "similar triangles", find: String.raw`similar triangles|similar\b` },
    { term: "similarity transformation", find: String.raw`similarity` },
    { term: "Simson line", find: String.raw`Simson` },
    { term: "sine area formula", find: String.raw`sine area|\\frac12ab\\sin C|ab\\sin` },
    { term: "skew lines", find: String.raw`skew` },
    { term: "slope", find: String.raw`\bslopes?\b` },
    { term: "sphere", find: String.raw`sphere` },
    { term: "spherical coordinates", find: String.raw`spherical coordinates` },
    { term: "square", find: String.raw`\bsquares?\b` },
    { term: "SSA", see: "ambiguous case (SSA)" },
    { term: "Stewart's theorem", find: String.raw`Stewart` },
    { term: "sum and difference formulas", find: String.raw`sum formula|sum and difference|addition formula` },
    { term: "surface area", find: String.raw`surface area` },
    { term: "symmedian", find: String.raw`symmedian` },
    { term: "symmetry", find: String.raw`symmetr`, at: ["G2.6.3"] },
    { term: "tangent line to a circle", find: String.raw`tangent line|tangent to (a|the) circle` },
    { term: "tangent lines to a conic", at: ["G2.9.5"] },
    { term: "tangent lengths", find: String.raw`tangent length|equal tangents|tangents from` },
    { term: "tangent–chord angle", find: String.raw`tangent[–-]chord` },
    { term: "tangent–secant theorem", find: String.raw`tangent[–-]secant` },
    { term: "tangential quadrilateral", find: String.raw`tangential` },
    { term: "tetrahedron", find: String.raw`tetrahedr` },
    { term: "three-dimensional geometry", find: String.raw`three-dimensional|in space` },
    { term: "trajectory", see: "loci of moving points" },
    { term: "translation", find: String.raw`translat` },
    { term: "trapezoid", find: String.raw`trapezoid` },
    { term: "triangle centers", find: String.raw`triangle centers|four (classical )?centers`, at: ["G2.8.1"] },
    { term: "triangle inequality", find: String.raw`triangle inequality` },
    { term: "trigonometric proof", at: ["G2.7.10"] },
    { term: "triple product", find: String.raw`triple product` },
    { term: "unfolding", find: String.raw`unfold` },
    { term: "unit circle", find: String.raw`unit circle` },
    { term: "unit vector", find: String.raw`unit vector` },
    { term: "Varignon's theorem", find: String.raw`Varignon` },
    { term: "vector", find: String.raw`\bvectors?\b` },
    { term: "vector equation of a line", find: String.raw`vector equation|\+t\\mathbf` },
    { term: "volume", find: String.raw`volume` },
    { term: "volume of a tetrahedron", find: String.raw`volume of (a|the) tetrahedron|tetrahedron.{0,30}volume` },
    { term: "volume ratio", find: String.raw`ratio of (the )?volumes|volume ratio|k\^3` },
    { term: "weighted average", find: String.raw`weighted average` }
  ]
};
