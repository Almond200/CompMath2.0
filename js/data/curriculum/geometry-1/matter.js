// Geometry I: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (curriculum/AUTHORING-STANDARD.md §15.1). The back matter's other pages (the theorem
// and formula index, the references) and the index's links are generated from the chapters by
// js/textbooks.js; tools/curriculum/check-matter.cjs checks every location here, and
// tools/curriculum/verify/g1_front.py every self-check answer.
//
// Locations ("at"): "G1.7" a chapter, "G1.7.3" a section, "G1.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["geometry-1"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Geometry I is the first volume of the geometry course. It begins with two crossing lines and ends with solids cut by planes. On the way it builds everything that competition geometry rests on: angles, congruent and similar triangles, right triangles, area, circles, coordinates and the first facts about space. No earlier geometry is assumed.

The problems begin at the level of the AMC 8. By the end of the book they are full AMC 10 and AMC 12 problems, with a few from the first half of the AIME.

### How geometry is different

In most of school mathematics, the problem tells you what to do. In geometry it shows you a figure, and the useful part of the figure is often missing. Three habits make the difference, and every chapter practices them.

- __Reading the figure honestly.__ What was given, and what only looks true? A figure is evidence for nothing. Two segments that look equal may differ, and contest writers count on it.
- __Giving a reason for each step.__ Not because somebody asks for a formal proof, but because a chain of reasons can be checked, and a feeling cannot. The proofs in this book are short, and most of the methods for solving problems are the proofs with numbers in them.
- __Adding the missing line.__ A radius, an altitude, a parallel, a second copy of a triangle: one good line often turns a hard figure into two easy ones. The book collects such lines, and says each time what suggested it.

### The idea of the book

The nine chapters are one course. Each builds on the ones before.

- __Shape__ (Chapters G1.1 to G1.3): angles and parallel lines, then triangles with the same measurements, then triangles with the same shape.
- __Size__ (Chapters G1.4 and G1.5): the Pythagorean theorem and exact lengths, then area as a tool for comparing.
- __Circles__ (Chapters G1.6 and G1.7): the circles in and around a triangle, then chords, tangents, sectors and the angles in a circle.
- __Coordinates and space__ (Chapters G1.8 and G1.9): the same geometry with numbers for points, and then in three dimensions.

When a fact returns in a new form, the text says so. The midsegment of Chapter G1.3 becomes the midpoint formula of Chapter G1.8, and the right triangle of Chapter G1.4 is inside almost every solid of Chapter G1.9.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Most of them come from past contests: the AMC 8, AMC 10 and AMC 12 with their predecessor the AHSME, HMMT, ARML and many other tournaments. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them all by contest and year. The rest, including every Checkpoint, are the book's own. After the last chapter, the {{go:back/review|Geometry I Review}} mixes problems that need two or more chapters at once.

You need some algebra, listed under {{go:front/prerequisites|Prerequisites}} with a short self-check. The next volume, Geometry II, starts where this one ends.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in geometry, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1050 | __Too early.__ Most Practice Problems would be out of reach. Read Chapters A1.1 and A1.2 of Algebra I first, since the book solves many figures with an equation. |
| 1050 to 1350 | __A stretch.__ You know the area of a triangle and the Pythagorean theorem, and little more. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 1350 to 1700 | __The best fit.__ You solve the easier geometry on an AMC 8 or AMC 10 and get stuck when a line has to be drawn. Read everything, and work most of the problems. |
| 1700 to 2050 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2050 | __Probably too easy.__ You find similar triangles and compute areas and circles without help. Go to Geometry II. |

Half of the contest problems in this book are rated between 1500 and 1900; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in geometry, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Algebra I.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A first question, the chapter's idea, and a list headed "What you need" that names what the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements (Theorems, Corollaries, Definitions) with their proofs, worked Examples, a Checkpoint, and Practice Problems. Just above the Practice Problems, "About this section" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
- __Summary and next steps.__ The chapter's results in one place, the signals that call for them, the usual mistakes, and where the ideas are used next.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question in the running text, on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph above it. |
| Example | A problem with a full solution | Try it for a few minutes first, then read the solution and notice what suggested the method. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone, without first looking back at the Examples. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section a problem needs: recognizing the tool is the exercise. |
| Challenge Problem | Harder problems that combine the chapter's ideas, in rising difficulty | Expect to spend real time on each. A first reading can leave the last few for later. |

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter G1.7. Theorems, Corollaries and Definitions share one count ("Theorem 2.1", "Definition 4.5"), and figures have their own ("Figure 2.3").

### Draw your own figure

Read this book with paper, a ruler and a pencil. Draw every figure yourself, larger than you think you need, and mark on it what the problem gives. When a problem allows more than one figure, draw a second one that looks different. Many mistakes in geometry are made before the first line of the solution, in a figure that showed only one of the cases.

### Long practice sets

The later chapters have long practice sets, because their methods come in many variants. You need not finish a set before going on. In a set of twelve problems or more, five to eight are marked with a flag. They are the essential ones: they rise in difficulty and show the main kinds of problem in the section. Do these on your first pass, go to the next section, and come back later for the rest. Problems that you meet again after a week teach more than ten of a kind in a row.

### The symbols beside a problem

Some problems have a symbol after their number. Click or tap it to see what it means.

- {{mark:essential}} __Essential:__ a problem to do on your first pass through a long practice set.
- {{mark:hard}} __Hard:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- {{mark:veryHard}} __Very hard:__ one of the hardest problems in this book. Take your time, and come back another day if you need to.

Hard and very hard problems occur among the Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a symbol can still take some work.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. Open a hint only after a real attempt, and the second only if the first was not enough. Most problems have no hint, and Examples and Checkpoints never do.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type $2\sqrt3$ as 2sqrt(3), $\frac{3}{4}$ as 3/4, and $7\pi$ as 7pi. Any equivalent form is accepted, so 6/8 and 0.75 both count for $\frac34$. A point is typed (2,3), and several answers are separated by commas in any order. A multiple-choice problem from a contest takes its letter. A proof problem has a box for your argument instead, and its solution can be opened once something is written.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

Read the chapters in order the first time. If you know some of the material already, these are the main dependencies.

- Chapters G1.1 to G1.4 are the base. Everything later uses them.
- Chapter G1.5 (area) uses similar triangles and the Pythagorean theorem.
- Chapter G1.7 (circles) uses the circumcircle and the incircle of Chapter G1.6.
- Chapter G1.8 (coordinates) needs only Chapters G1.2 to G1.5, so it can be read before the two chapters on circles.
- Chapter G1.9 (solids) uses all the earlier chapters except the last sections of Chapter G1.8.

Every section of this book is part of the course. In the later volumes, a section marked (Optional) can be skipped: nothing in the main sections, the Review Problems or the Challenge Problems depends on it.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes no geometry. It does use arithmetic and some algebra, and a reader who has to stop at every equation will find it hard to follow the figures. Each chapter's Introduction lists what that chapter needs. This page collects the list.

### Arithmetic

- Fractions, ratios and percents. The ratio $2:3$ divides $20$ into $8$ and $12$.
- Square roots: $\sqrt{ab}=\sqrt a\sqrt b$ for positive numbers, so $\sqrt{72}=6\sqrt2$, and $\frac6{\sqrt3}=2\sqrt3$. Used from Chapter G1.4 on.

### Algebra

- Linear equations and inequalities in one unknown, such as $3x+20=110$ (A1.2).
- Two linear equations with two unknowns, used from Chapter G1.5 on (A1.2).
- Expanding $(x+y)^2$ and $(x-y)(x+y)$, and factoring simple quadratics (A1.1, A1.5). Used from Chapter G1.4 on. Where a quadratic equation appears, the solution shows how it is solved.
- Proportions: $\frac ab=\frac cd$ says the same as $ad=bc$ (A1.3).

The codes such as A1.4 name chapters of Algebra I. That book need not come first. The two can be read side by side, with the first five chapters of Algebra I ahead of Chapter G1.4 here.

### Self-check

Ten short problems. The first six are the arithmetic and algebra above. If one of them goes wrong, its solution shows the step, and it is worth practicing that skill first. The last four ask for facts you may have seen in school. They are taught in this book, so missing them is no reason to wait, but if you solve all ten quickly, you can read the first two chapters fast and spend your time on their problem sets.

{{item:pre-linear}}

{{item:pre-ratio}}

{{item:pre-system}}

{{item:pre-root}}

{{item:pre-square}}

{{item:pre-proportion}}

{{item:pre-angles}}

{{item:pre-area}}

{{item:pre-circle}}

{{item:pre-volume}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $\overline{AB}$, $AB$ | The segment from $A$ to $B$; its length. The bar is left out when no confusion is possible. |
| $\angle ABC$, $\angle B$ | The angle at $B$ between rays $BA$ and $BC$, and its measure |
| $\triangle ABC\cong\triangle DEF$ | Congruent, with $A$ matching $D$, $B$ matching $E$, $C$ matching $F$ |
| $\triangle ABC\sim\triangle DEF$ | Similar, with the vertices matched in the same order |
| $\parallel$, $\perp$ | Is parallel to; is perpendicular to |
| $[ABC]$, $[ABCD]$ | The area of triangle $ABC$, of quadrilateral $ABCD$ |
| $AD:DB=2:3$ | $D$ divides $AB$ into two pieces in the ratio $2$ to $3$, the piece at $A$ first |
| $a,b,c$ | The sides of triangle $ABC$ opposite $A$, $B$, $C$ |
| $s$ | The semiperimeter $\frac{a+b+c}2$. In a formula for a square or a cube, $s$ is its side; for a cone, the slant height. |
| $K$, $r$, $R$ | A triangle's area, inradius and circumradius |
| $(x,y)$ | The point with coordinates $x$ and $y$ |
| $B$, $P$, $V$ | In formulas for solids, the area of the base, the perimeter of the base and the volume |

### Conventions

- __Angles__ are in degrees. An angle is between $0^\circ$ and $180^\circ$ unless the text says otherwise.
- __Order of letters.__ In a congruence, a similarity or the name of a polygon, the order of the letters matters: $ABCD$ goes around the figure, so $AC$ and $BD$ are its diagonals.
- __Figures__ show what the text says. In contest problems they may not be to scale, and nothing may be read off them that is not stated.
- __Triangles are real triangles__: three points not on one line. A "degenerate" triangle, whose vertices are on a line, is named as such when it matters.
- __Results are cited by name__ in the text ("the altitude theorem"), and the name links to the statement. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "G1.7.3" is the third section of Chapter G1.7. Inside a chapter, items are numbered by kind ("Example 7.4"), numbered statements share one count ("Theorem 7.2"), and figures have their own ("Figure 7.5"). A code with another first letter or number, such as A1.4 or G2.3, names a chapter of another volume.
- __Answers__ are exact. {{go:front/how-to-use|How to Use This Book}} says how to type them.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/g1_front.py).
  items: {
    "pre-linear": { kind: "checkpoint",
      q: String.raw`Solve $5x-6=3x+20$.`,
      answer: "13",
      solution: String.raw`Take $3x$ from both sides and add $6$: $2x=26$, so $x=13$. Check: $59=59$.` },
    "pre-ratio": { kind: "checkpoint",
      q: String.raw`A rope of length $42$ is cut into three pieces in the ratio $1:2:4$. Find the length of the longest piece.`,
      answer: "24",
      solution: String.raw`The pieces are $x$, $2x$, $4x$ with $7x=42$, so $x=6$. The longest is $24$.` },
    "pre-system": { kind: "checkpoint",
      q: String.raw`Two numbers add to $24$, and one is $6$ more than the other. Find the larger one.`,
      answer: "15",
      solution: String.raw`$x+y=24$ and $x-y=6$. Adding the equations gives $2x=30$, so $x=15$ (and $y=9$).` },
    "pre-root": { kind: "checkpoint",
      q: String.raw`Write $\sqrt{48}+\sqrt{27}$ as one square root term.`,
      answer: "7sqrt(3)", prompt: "Enter the sum in exact form.",
      solution: String.raw`$\sqrt{48}=\sqrt{16}\sqrt3=4\sqrt3$ and $\sqrt{27}=\sqrt9\sqrt3=3\sqrt3$, so the sum is $7\sqrt3$. The numbers under two roots may not be added: $\sqrt{75}=5\sqrt3$ is something else.` },
    "pre-square": { kind: "checkpoint",
      q: String.raw`Find the positive number $x$ with $(x+1)^2=x^2+25$.`,
      answer: "12",
      solution: String.raw`$(x+1)^2=x^2+2x+1$, so $2x+1=25$ and $x=12$. Equations like this one appear in Chapter G1.4: they say that $5$, $12$ and $13$ are the sides of a right triangle.` },
    "pre-proportion": { kind: "checkpoint",
      q: String.raw`Find $x$ if $\dfrac{x}{x+6}=\dfrac35$.`,
      answer: "9",
      solution: String.raw`Cross multiply: $5x=3(x+6)=3x+18$, so $2x=18$ and $x=9$. Check: $\frac9{15}=\frac35$.` },
    "pre-angles": { kind: "checkpoint",
      q: String.raw`Two angles of a triangle are $47^\circ$ and $68^\circ$. Find the third angle in degrees.`,
      answer: "65",
      solution: String.raw`The angles of a triangle add to $180^\circ$, so the third is $180^\circ-115^\circ=65^\circ$. Why they do is shown in G1.1.2.` },
    "pre-area": { kind: "checkpoint",
      q: String.raw`A triangle has a side of length $14$, and the height to that side is $9$. Find its area.`,
      answer: "63",
      solution: String.raw`$\frac12\cdot14\cdot9=63$. The formula is explained in G1.3.3, and G1.5 puts it to work.` },
    "pre-circle": { kind: "checkpoint",
      q: String.raw`A circle has circumference $18\pi$. Find its area.`,
      answer: "81pi", prompt: "Enter the area in terms of pi.",
      solution: String.raw`$2\pi r=18\pi$ gives $r=9$, and the area is $\pi r^2=81\pi$. See G1.7.3.` },
    "pre-volume": { kind: "checkpoint",
      q: String.raw`A box has edges $3$, $4$ and $5$. Find its surface area.`,
      answer: "94",
      solution: String.raw`The faces come in three equal pairs: $2(3\cdot4+3\cdot5+4\cdot5)=2\cdot47=94$. Solids are the subject of Chapter G1.9.` }
  },

  glossary: [
    { term: "Point, line, segment, ray", def: String.raw`A line goes on without end in both directions. A segment is the part between two points of a line, and a ray starts at a point and goes on in one direction.`, at: "G1.1.1" },
    { term: "Collinear", def: String.raw`Lying on one line.`, at: "G1.1.1" },
    { term: "Angle", def: String.raw`Two rays with the same starting point, the vertex of the angle. Its measure tells how far one ray must turn to reach the other.`, at: "G1.1.1", card: "angle-chasing" },
    { term: "Acute, right and obtuse angles", def: String.raw`Angles of less than $90^\circ$, exactly $90^\circ$, and between $90^\circ$ and $180^\circ$.`, at: "G1.1.1" },
    { term: "Straight angle", def: String.raw`An angle of $180^\circ$, whose two sides form a line.`, at: "G1.1.1" },
    { term: "Complementary angles", def: String.raw`Two angles that add to $90^\circ$.`, at: "G1.1.1" },
    { term: "Supplementary angles", def: String.raw`Two angles that add to $180^\circ$.`, at: "G1.1.1" },
    { term: "Vertical angles", def: String.raw`The two opposite angles made by two crossing lines. They are equal.`, at: "G1.1:thm-vert" },
    { term: "Parallel lines", def: String.raw`Lines in one plane that never meet.`, at: "G1.1.2" },
    { term: "Transversal", def: String.raw`A line that crosses two or more other lines.`, at: "G1.1.2" },
    { term: "Corresponding angles", def: String.raw`Angles in the same position at the two crossings of a transversal. They are equal exactly when the two lines are parallel.`, at: "G1.1:thm-corr" },
    { term: "Alternate interior angles", def: String.raw`Two angles between two lines, on opposite sides of a transversal. They are equal exactly when the lines are parallel.`, at: "G1.1:thm-alt" },
    { term: "Same-side interior angles", def: String.raw`Two angles between two lines, on the same side of a transversal. They add to $180^\circ$ exactly when the lines are parallel.`, at: "G1.1:thm-alt", card: "trapezoid-consecutive-angles" },
    { term: "Exterior angle of a triangle", def: String.raw`The angle between one side of a triangle and the extension of the next. It equals the sum of the two remote interior angles.`, at: "G1.1:thm-ext", card: "parallel-exterior-angles" },
    { term: "Angle bisector", def: String.raw`The ray from the vertex of an angle that divides it into two equal angles. Its points are equally far from the two sides.`, at: ["G1.1.3", "G1.2:thm-sides"] },
    { term: "Perpendicular", def: String.raw`Meeting at a right angle.`, at: "G1.1.3" },
    { term: "Perpendicular bisector", def: String.raw`The line through the midpoint of a segment at a right angle to it. It consists of the points equally far from the two endpoints.`, at: "G1.2:thm-pbis", card: "perpendicular-bisector-locus" },
    { term: "Hypothesis and conclusion", def: String.raw`In a statement "if $P$, then $Q$", the hypothesis is $P$ and the conclusion is $Q$.`, at: "G1.1.4" },
    { term: "Converse", def: String.raw`The statement with hypothesis and conclusion exchanged. A true statement may have a false converse.`, at: "G1.1.4" },
    { term: "Counterexample", def: String.raw`One case in which the hypothesis is true and the conclusion is false. It shows that a statement is not always true.`, at: "G1.1.4" },
    { term: "Triangle inequality", def: String.raw`Any side of a triangle is shorter than the sum of the other two, and lengths with this property always form a triangle.`, at: "G1.2:thm-ineq", card: "triangle-inequality" },
    { term: "Scalene, isosceles, equilateral", def: String.raw`A triangle with three different sides, with two equal sides, and with three equal sides. An equilateral triangle is also isosceles.`, at: "G1.1.2" },
    { term: "Congruent", def: String.raw`Equal in shape and size: one figure can be moved, and flipped over if necessary, to cover the other exactly.`, at: "G1.2.2", card: "triangle-congruence" },
    { term: "SSS, SAS, ASA, AAS", def: String.raw`The four criteria that make two triangles congruent, named by the sides (S) and angles (A) that agree and their order.`, at: "G1.2:thm-cong", card: "triangle-congruence" },
    { term: "Legs, base, vertex angle, base angles", def: String.raw`In an isosceles triangle, the two equal sides are the legs and the third side is the base. The base angles are the equal angles at its ends, and the vertex angle is opposite it.`, at: "G1.2.3", card: "isosceles-triangle" },
    { term: "Median of a triangle", def: String.raw`The segment from a vertex to the midpoint of the opposite side. It halves the area.`, at: ["G1.2.3", "G1.5:thm-med"], card: "median-triangle-area" },
    { term: "Altitude", def: String.raw`The perpendicular segment from a vertex to the line through the opposite side. In an obtuse triangle two altitudes are outside the triangle.`, at: ["G1.2.3", "G1.6.4"] },
    { term: "Foot of a perpendicular", def: String.raw`The point where a perpendicular from a point meets a line. It is the point of the line nearest to the given point.`, at: "G1.1.3" },
    { term: "Hypotenuse and legs", def: String.raw`In a right triangle, the side opposite the right angle, which is the longest, and the two sides that form it.`, at: ["G1.2.2", "G1.4.1"] },
    { term: "Hypotenuse-leg criterion", def: String.raw`Two right triangles with equal hypotenuses and one pair of equal legs are congruent.`, at: "G1.2:thm-hl", card: "triangle-congruence" },
    { term: "Auxiliary line", def: String.raw`A line that is not part of the given figure and is drawn to solve the problem, such as an altitude, a parallel or a radius.`, at: "G1.2.4" },
    { term: "Doubling the median", def: String.raw`Extending a median by its own length, which makes a second triangle congruent to half of the first and brings two sides together.`, at: "G1.2.4", card: "median-doubling" },
    { term: "Similar", def: String.raw`Having the same shape: equal angles, and corresponding lengths in one constant ratio.`, at: "G1.3.1", card: "triangle-similarity" },
    { term: "Scale factor", def: String.raw`The ratio of corresponding lengths in two similar figures. Areas have the ratio of its square, volumes of its cube.`, at: ["G1.3.1", "G1.3:thm-area", "G1.9:thm-scale"], card: "similar-figures-ratios" },
    { term: "Midsegment of a triangle", def: String.raw`The segment joining the midpoints of two sides. It is parallel to the third side and half as long.`, at: "G1.3:cor-mid" },
    { term: "Angle bisector theorem", def: String.raw`The bisector of an angle of a triangle divides the opposite side in the ratio of the two sides next to the angle.`, at: "G1.3:thm-bis", card: "angle-bisector-theorem" },
    { term: "Pythagorean theorem", def: String.raw`In a right triangle with legs $a$, $b$ and hypotenuse $c$, $a^2+b^2=c^2$. Conversely, a triangle whose sides satisfy this is right.`, at: "G1.4:thm-pyth", card: "pythagorean-theorem" },
    { term: "Pythagorean triple", def: String.raw`Three positive integers that are the sides of a right triangle, such as $3,4,5$ and $5,12,13$.`, at: "G1.4.2" },
    { term: "Special right triangles", def: String.raw`The triangles with angles $45^\circ,45^\circ,90^\circ$ and $30^\circ,60^\circ,90^\circ$. Their sides are in the ratios $1:1:\sqrt2$ and $1:\sqrt3:2$.`, at: "G1.4:thm-special", card: "special-right-triangles" },
    { term: "Altitude to the hypotenuse", def: String.raw`It cuts a right triangle into two triangles similar to the whole, and its square is the product of the two pieces of the hypotenuse.`, at: "G1.4:thm-alt", card: "altitude-hypotenuse" },
    { term: "Sine, cosine, tangent", def: String.raw`For an acute angle of a right triangle: opposite leg over hypotenuse, adjacent leg over hypotenuse, and opposite leg over adjacent leg.`, at: "G1.4:def-trig" },
    { term: "Angle of elevation", def: String.raw`The angle between the horizontal and the line of sight to a point above it.`, at: "G1.4.4" },
    { term: "Shared heights", def: String.raw`Two triangles with the same height have areas in the ratio of their bases.`, at: "G1.5:thm-share", card: "same-base-area-ratio" },
    { term: "Parallelogram", def: String.raw`A quadrilateral with two pairs of parallel sides. Its opposite sides are equal and its diagonals bisect each other.`, at: "G1.5:thm-para", card: "parallelogram-area" },
    { term: "Rectangle, rhombus, square", def: String.raw`A quadrilateral with four right angles, one with four equal sides, and one with both.`, at: "G1.5.2" },
    { term: "Kite", def: String.raw`A quadrilateral with two pairs of equal sides that are next to each other. Its diagonals are perpendicular.`, at: ["G1.2.5", "G1.5.2"], card: "quadrilateral-diagonal-area" },
    { term: "Trapezoid", def: String.raw`A quadrilateral with a pair of parallel sides, its bases. The other two sides are its legs, and it is isosceles when they are equal and not parallel.`, at: "G1.5.3", card: "trapezoid-parallelogram-areas" },
    { term: "Midsegment of a trapezoid", def: String.raw`The segment joining the midpoints of the legs. Its length is the average of the bases, and times the height it gives the area.`, at: "G1.5:thm-mid", card: "trapezoid-special-segments" },
    { term: "Decomposition", def: String.raw`Finding an area by cutting the region into simple pieces, or as a simple region minus simple pieces.`, at: "G1.5.5", card: "area-by-pieces" },
    { term: "Concurrent", def: String.raw`Passing through one point, said of three or more lines.`, at: "G1.6.1" },
    { term: "Circumcenter", def: String.raw`The point equally far from the three vertices of a triangle, where the perpendicular bisectors of the sides meet.`, at: "G1.6:thm-circ" },
    { term: "Circumcircle and circumradius", def: String.raw`The circle through the vertices of a triangle, and its radius $R$.`, at: "G1.6.1", card: "circumradius-area" },
    { term: "Incenter", def: String.raw`The point inside a triangle equally far from its three sides, where the angle bisectors meet.`, at: "G1.6:thm-inc" },
    { term: "Incircle and inradius", def: String.raw`The circle inside a triangle that touches all three sides, and its radius $r$. The area is $K=rs$.`, at: "G1.6:thm-rs", card: "inradius-area" },
    { term: "Semiperimeter", def: String.raw`Half of the perimeter, $s=\frac{a+b+c}2$.`, at: "G1.6.2" },
    { term: "Tangent line", def: String.raw`A line that meets a circle at exactly one point. It is perpendicular to the radius at that point.`, at: "G1.6:thm-touch", card: "tangent-facts" },
    { term: "Tangent length", def: String.raw`The distance from a point outside a circle to the point of contact of a tangent. The two tangents from one point have equal lengths.`, at: "G1.6:thm-tan", card: "incircle-tangent-lengths" },
    { term: "Centroid", def: String.raw`The point where the three medians meet, two thirds of the way along each from the vertex.`, at: "G1.6:thm-cen", card: "centroid-division" },
    { term: "Orthocenter", def: String.raw`The point where the lines of the three altitudes meet. It is inside an acute triangle, outside an obtuse one, and at the right angle of a right triangle.`, at: "G1.6:thm-orth", card: "orthocenter-properties" },
    { term: "Heron's formula", def: String.raw`The area of a triangle from its three sides, $\sqrt{s(s-a)(s-b)(s-c)}$.`, at: "G1.6:thm-heron", card: "herons-formula" },
    { term: "Polygon", def: String.raw`A closed figure made of segments, its sides, that meet only at their ends.`, at: "G1.7.1" },
    { term: "Convex", def: String.raw`Said of a polygon whose interior angles are all less than $180^\circ$. Every segment between two of its points stays inside.`, at: "G1.7.1" },
    { term: "Regular polygon", def: String.raw`A polygon with all sides equal and all angles equal.`, at: "G1.7.1", card: "regular-polygon-area" },
    { term: "Apothem", def: String.raw`The distance from the center of a regular polygon to a side.`, at: "G1.7.1" },
    { term: "Chord", def: String.raw`A segment that joins two points of a circle. The perpendicular from the center bisects it.`, at: "G1.7:thm-chord", card: "chord-length" },
    { term: "Diameter", def: String.raw`A chord through the center, the longest chord. Its length is twice the radius.`, at: "G1.7.2" },
    { term: "Tangent circles", def: String.raw`Two circles that meet at exactly one point. The point of contact is on the line through the centers.`, at: "G1.7:thm-two", card: "tangent-circles" },
    { term: "Common tangent", def: String.raw`A line tangent to two circles. It is external if both circles are on the same side of it, and internal if they are on different sides.`, at: "G1.7.2", card: "common-tangent-lengths" },
    { term: "Arc", def: String.raw`A part of a circle between two of its points. It is measured in degrees by its central angle, or by its length.`, at: "G1.7:thm-sector" },
    { term: "Central angle", def: String.raw`An angle with its vertex at the center of a circle.`, at: "G1.7.3" },
    { term: "Sector", def: String.raw`The region between two radii and an arc, like a slice of a round cake.`, at: "G1.7:thm-sector" },
    { term: "Segment of a circle", def: String.raw`The region between a chord and its arc: a sector minus or plus a triangle.`, at: "G1.7.3", card: "circular-segment" },
    { term: "Inscribed angle", def: String.raw`An angle with its vertex on a circle and with sides that are chords. It is half of the central angle on the same arc.`, at: "G1.7:thm-ins", card: "inscribed-angle-theorem" },
    { term: "Thales' theorem", def: String.raw`An inscribed angle on a diameter is a right angle.`, at: "G1.7.4", card: "inscribed-angle-theorem" },
    { term: "Angles from arcs", def: String.raw`Two chords that cross inside a circle make half the sum of two arcs. Two secants from a point outside make half the difference.`, at: "G1.7:thm-arcs", card: "angle-chord-secant" },
    { term: "Tangential polygon", def: String.raw`A polygon with a circle inside that touches every side. In a tangential quadrilateral the two pairs of opposite sides have equal sums.`, at: "G1.7:thm-pitot", card: "pitots-theorem" },
    { term: "Coordinates", def: String.raw`The pair of numbers $(x,y)$ that gives a point's position along two perpendicular axes.`, at: "G1.8.1", card: "coordinate-bash" },
    { term: "Midpoint formula", def: String.raw`The midpoint of a segment has the averages of the endpoints' coordinates.`, at: "G1.8:thm-dist", card: "distance-midpoint" },
    { term: "Slope", def: String.raw`The change in $y$ divided by the change in $x$ along a line. Parallel lines have equal slopes, and the slopes of perpendicular lines multiply to $-1$.`, at: "G1.8:thm-slope", card: "line-forms" },
    { term: "Rigid motion", def: String.raw`A motion of the plane that keeps all distances: a translation, a rotation, a reflection, or several of them in a row.`, at: "G1.8.3" },
    { term: "Translation", def: String.raw`The motion that moves every point by the same distance in the same direction.`, at: "G1.8.3" },
    { term: "Rotation", def: String.raw`The motion that turns every point around a fixed center by the same angle.`, at: "G1.8:thm-motion", card: "rotation-90" },
    { term: "Reflection", def: String.raw`The motion that sends each point to its mirror image in a line, so that the line is the perpendicular bisector between a point and its image.`, at: "G1.8:thm-motion", card: "reflection-coordinates" },
    { term: "Symmetry", def: String.raw`A figure has a line of symmetry if a reflection in the line leaves it unchanged, and a center of symmetry if a half turn does.`, at: "G1.8.3" },
    { term: "Determinant", def: String.raw`For two arrows $(a,b)$ and $(c,d)$ from one point, the number $ad-bc$. Half its absolute value is the area of the triangle they form.`, at: "G1.8:thm-det" },
    { term: "Shoelace formula", def: String.raw`The area of a polygon from the coordinates of its corners, taken in order around it.`, at: "G1.8:thm-shoe", card: "shoelace-formula" },
    { term: "Lattice point", def: String.raw`A point whose coordinates are both integers.`, at: "G1.8.5" },
    { term: "Pick's theorem", def: String.raw`A lattice polygon with $I$ lattice points inside and $B$ on its boundary has area $I+\frac B2-1$.`, at: "G1.8:thm-pick", card: "picks-theorem" },
    { term: "Crease", def: String.raw`The line along which paper is folded. It is the perpendicular bisector between a point and the place where the point lands.`, at: "G1.8:thm-fold", card: "folded-paper" },
    { term: "Face, edge, vertex", def: String.raw`A flat side of a solid, a segment where two faces meet, and a corner where edges meet.`, at: "G1.9.1" },
    { term: "Net", def: String.raw`A flat figure that folds up into the surface of a solid.`, at: ["G1.9.1", "G1.9.6"], card: "cube-nets" },
    { term: "Regular tetrahedron", def: String.raw`A triangular pyramid with four equilateral faces.`, at: ["G1.9.3", "G1.9:thm-regular"], card: "regular-tetrahedron" },
    { term: "Regular octahedron", def: String.raw`A solid with eight equilateral faces: two pyramids on a common square base.`, at: ["G1.9.3", "G1.9:thm-regular"], card: "regular-octahedron" },
    { term: "Prism", def: String.raw`A solid with two equal parallel polygons as bases and parallelograms between them. In a right prism these are rectangles.`, at: "G1.9:thm-prism", card: "prism-pyramid-volumes" },
    { term: "Cylinder", def: String.raw`A solid with two equal parallel disks as bases. Its side unrolls into a rectangle.`, at: "G1.9:thm-prism" },
    { term: "Pyramid and cone", def: String.raw`Solids that join every point of a base to one point, the apex. The base of a pyramid is a polygon and the base of a cone is a disk. The volume is a third of base times height.`, at: "G1.9:thm-pyr", card: "cone-formulas" },
    { term: "Slant height", def: String.raw`The distance from the apex of a cone to its base circle along the surface, or the height of a side face of a regular pyramid.`, at: "G1.9.2", card: "cone-formulas" },
    { term: "Sphere", def: String.raw`The set of points in space at a given distance from a center. Its volume is $\frac43\pi r^3$ and its area is $4\pi r^2$.`, at: "G1.9:thm-sphere", card: "sphere-formulas" },
    { term: "Cavalieri's principle", def: String.raw`Two solids of the same height whose slices at every height have equal areas have equal volumes.`, at: "G1.9.2" },
    { term: "Space diagonal", def: String.raw`A segment through the inside of a box between opposite corners. Its square is the sum of the squares of the three edges.`, at: "G1.9:thm-box", card: "space-diagonal" },
    { term: "Section of a solid", def: String.raw`The flat figure in which a plane cuts a solid.`, at: "G1.9:thm-sec", card: "plane-cross-section" },
    { term: "Frustum", def: String.raw`What is left of a pyramid or cone when a plane parallel to the base cuts off the top.`, at: "G1.9.5", card: "frustum-volume" },
    { term: "Unfolding", def: String.raw`Laying faces of a solid flat next to each other, so that a shortest path on the surface becomes a straight segment.`, at: "G1.9:thm-net", card: "unfold-the-surface" },
    { term: "Projection", def: String.raw`The flat figure that a solid shows in one direction of view.`, at: "G1.9.7", card: "cube-stack-views" },
    { term: "Exposed face", def: String.raw`A face of a unit cube in an arrangement that no other cube covers.`, at: "G1.9:thm-expose", card: "cube-stack-views" }
  ],

  // The subject index: each term's pattern ("find") locates it; the app links the sections where
  // it is found, or the places given by hand ("at"). "see" sends the reader to another term.
  index: [
    { term: "30-60-90 triangle", find: String.raw`30.{0,12}60.{0,12}90|half (the|its) hypotenuse`, at: ["G1.4.2"] },
    { term: "45-45-90 triangle", find: String.raw`45.{0,12}45.{0,12}90|legs? .{0,20}times \$?\\sqrt2`, at: ["G1.4.2"] },
    { term: "AA similarity", find: String.raw`\bAA\b` },
    { term: "AAS", find: String.raw`\bAAS\b` },
    { term: "acute angle", at: ["G1.1.1", "G1.4.4"] },
    { term: "acute triangle", find: String.raw`acute triangle|triangle is acute` },
    { term: "adjacent leg", see: "sine, cosine and tangent" },
    { term: "algebra in angle problems", see: "equation from angles" },
    { term: "alternate interior angles", find: String.raw`alternate` },
    { term: "altitude of a triangle", find: String.raw`\baltitudes?\b` },
    { term: "altitude to the hypotenuse", find: String.raw`altitude to the hypotenuse|altitude theorem` },
    { term: "altitudes and angles", at: ["G1.6.4"] },
    { term: "angle", at: ["G1.1.1"] },
    { term: "angle between two chords", see: "angles from arcs" },
    { term: "angle bisector", find: String.raw`angle bisector|bisects (the )?\$?\\?angle` },
    { term: "angle bisector theorem", find: String.raw`bisector theorem|thm-bis` },
    { term: "angle bisectors meeting", at: ["G1.6.2"] },
    { term: "angle chasing", at: ["G1.1.2", "G1.1.5", "G1.2.6"] },
    { term: "angle in a semicircle", find: String.raw`Thales|angle in a semicircle|angle OXA` },
    { term: "angle of elevation", find: String.raw`elevation` },
    { term: "angle sum of a polygon", at: ["G1.7.1"] },
    { term: "angle sum of a triangle", find: String.raw`angle sum of a triangle|thm-sum` },
    { term: "angle, acute, right or obtuse", at: ["G1.1.1"] },
    { term: "angles from arcs", find: String.raw`thm-arcs|half the (sum|difference)` },
    { term: "angles on a clock", find: String.raw`\bclock\b` },
    { term: "angles on the same chord", find: String.raw`cor-same|same chord` },
    { term: "annulus", see: "ring" },
    { term: "apex", find: String.raw`\bapex\b` },
    { term: "apothem", find: String.raw`apothem` },
    { term: "arc", find: String.raw`\barcs?\b` },
    { term: "arc length", find: String.raw`arc length|length of (the|an) arc` },
    { term: "area by adding a frame", at: ["G1.8.4"] },
    { term: "area by cutting", find: String.raw`cut(ting)? (it|the|a) .{0,25}(into|apart)|pieces`, at: ["G1.5.5"] },
    { term: "area by subtraction", find: String.raw`subtract`, at: ["G1.5.6"] },
    { term: "area from coordinates", find: String.raw`thm-det|determinant` },
    { term: "area from perpendicular diagonals", find: String.raw`thm-perp|perpendicular diagonals` },
    { term: "area of a circle", find: String.raw`area of (a|the) (circle|disk)|\\pi r\^2` },
    { term: "area of a triangle", find: String.raw`\\frac12bh|half (of )?(the )?base times height`, at: ["G1.5.1"] },
    { term: "area ratio, same height", find: String.raw`thm-share|same height` },
    { term: "area ratio, shared angle", find: String.raw`thm-ratio` },
    { term: "area ratio, similar figures", find: String.raw`thm-area|square of the (ratio|scale)` },
    { term: "ASA", find: String.raw`\bASA\b` },
    { term: "auxiliary line", find: String.raw`auxiliary|draw the (radius|altitude|parallel|line)|extra line`, at: ["G1.2.4"] },
    { term: "average of the bases", find: String.raw`average of the (bases|parallel sides)` },
    { term: "average of the vertices", find: String.raw`cor-avg|average of the (corners|vertices)` },
    { term: "base angles", find: String.raw`base angles` },
    { term: "base of a triangle", at: ["G1.3.3", "G1.5.1"] },
    { term: "bisector of an exterior angle", find: String.raw`bisector of an exterior` },
    { term: "box", find: String.raw`\bbox(es)?\b` },
    { term: "box, diagonal of", find: String.raw`thm-box|space diagonal` },
    { term: "broken path", find: String.raw`broken path|shortest (way|path|route)` },
    { term: "Cavalieri's principle", find: String.raw`Cavalieri` },
    { term: "center of a circle", at: ["G1.7.2"] },
    { term: "center of a regular polygon", at: ["G1.7.1"] },
    { term: "center of symmetry", at: ["G1.8.3"] },
    { term: "central angle", find: String.raw`central angle` },
    { term: "centroid", find: String.raw`centroid` },
    { term: "centroid in coordinates", find: String.raw`cor-avg` },
    { term: "chain of equal segments", find: String.raw`chain of equal|equal segments` },
    { term: "chain of ratios", find: String.raw`chain` },
    { term: "choosing a method", find: String.raw`choos(e|ing) (a|the) method|which (tool|method)`, at: ["G1.8.4"] },
    { term: "choosing the axes", find: String.raw`axes` },
    { term: "chord", find: String.raw`\bchords?\b` },
    { term: "chord length", find: String.raw`thm-chord` },
    { term: "circle around a triangle", see: "circumcircle" },
    { term: "circle in a triangle", see: "incircle" },
    { term: "circle in an angle", find: String.raw`touch(es)? both sides|sides of an angle`, at: ["G1.6.2"] },
    { term: "circle through three points", at: ["G1.6.1"] },
    { term: "circles, two", at: ["G1.7.2"] },
    { term: "circumcenter", find: String.raw`circumcenter` },
    { term: "circumcenter, place of", find: String.raw`thm-loc` },
    { term: "circumcircle", find: String.raw`circumcircle` },
    { term: "circumference", find: String.raw`circumference` },
    { term: "circumradius", find: String.raw`circumradius` },
    { term: "collinear points", find: String.raw`collinear` },
    { term: "common tangent", find: String.raw`common (external |internal )?tangent` },
    { term: "comparing sides and angles", find: String.raw`thm-larger|larger angle` },
    { term: "complementary angles", find: String.raw`complementary` },
    { term: "concurrent lines", at: ["G1.6.1", "G1.6.2", "G1.6.3", "G1.6.4"] },
    { term: "cone", find: String.raw`\bcones?\b` },
    { term: "cone, unrolled", find: String.raw`thm-cone|unroll` },
    { term: "congruence criteria", find: String.raw`thm-cong` },
    { term: "congruent triangles", find: String.raw`congruent` },
    { term: "constant area along a parallel", at: ["G1.5.1"] },
    { term: "converse", find: String.raw`\bconverses?\b` },
    { term: "converse of the Pythagorean theorem", at: ["G1.4.1"] },
    { term: "convex polygon", find: String.raw`convex` },
    { term: "coordinates of a point", find: String.raw`coordinates`, at: ["G1.8.1"] },
    { term: "corner cut off", find: String.raw`cuts? off .{0,20}corner|corner .{0,20}cut off` },
    { term: "corresponding angles", find: String.raw`corresponding angles|thm-corr` },
    { term: "corresponding vertices", find: String.raw`order of the letters|correspond`, at: ["G1.2.2", "G1.3.1"] },
    { term: "counterexample", find: String.raw`counterexample` },
    { term: "counting triangles by perimeter", at: ["G1.2.1"] },
    { term: "crease", find: String.raw`crease` },
    { term: "cube", find: String.raw`\bcubes?\b` },
    { term: "cube, net of", find: String.raw`\bnets?\b` },
    { term: "cube, painted", find: String.raw`painted|thm-paint` },
    { term: "cube, section of", find: String.raw`thm-sec|section` },
    { term: "curved region", at: ["G1.5.6", "G1.7.3"] },
    { term: "cutouts", find: String.raw`cutout|cut out`, at: ["G1.5.6"] },
    { term: "cylinder", find: String.raw`cylinder` },
    { term: "degenerate triangle", find: String.raw`degenerate` },
    { term: "determinant", find: String.raw`determinant` },
    { term: "diagonal of a polygon", at: ["G1.7.1"] },
    { term: "diagonal of a rectangle", find: String.raw`thm-diag` },
    { term: "diagonals of a kite or rhombus", find: String.raw`thm-diag|thm-perp|rhombus` },
    { term: "diagram, trusting", find: String.raw`not (drawn )?to scale|looks? (equal|parallel|right)`, at: ["G1.1.1"] },
    { term: "diameter", find: String.raw`diameter` },
    { term: "diameter and right angle", see: "angle in a semicircle" },
    { term: "dimensional reasoning", at: ["G1.9.5"] },
    { term: "distance between points", find: String.raw`thm-dist|distance formula` },
    { term: "distance from a point to a line", find: String.raw`distance from .{0,20}to (the )?line` },
    { term: "distances from the sides of an angle", find: String.raw`thm-sides` },
    { term: "doubling the median", find: String.raw`doubl(e|ing) the median` },
    { term: "edge of a solid", find: String.raw`\bedges?\b` },
    { term: "equal chords", find: String.raw`equal chords` },
    { term: "equal tangent lengths", find: String.raw`thm-tan|equal tangent` },
    { term: "equation from angles", at: ["G1.1.5", "G1.1:ex-parx"] },
    { term: "equation of a line", find: String.raw`equation of (the|a) line|point-slope`, at: ["G1.8.2"] },
    { term: "equidistant points", find: String.raw`equally far|equidistant` },
    { term: "equilateral triangle", find: String.raw`equilateral` },
    { term: "equilateral triangle, area of", find: String.raw`\\frac\{\\sqrt3\}4` },
    { term: "exposed faces", find: String.raw`exposed` },
    { term: "extending sides", find: String.raw`extend(ing|ed)? .{0,25}(sides?|until|beyond)`, at: ["G1.3.5"] },
    { term: "exterior angle of a polygon", at: ["G1.7.1"] },
    { term: "exterior angle of a triangle", at: ["G1.1.4", "G1.2.6"] },
    { term: "face diagonal", find: String.raw`face diagonal` },
    { term: "face of a solid", find: String.raw`\bfaces?\b` },
    { term: "folding", find: String.raw`fold(ed|ing|s)?\b` },
    { term: "foot of a perpendicular", find: String.raw`\bfoot\b|\bfeet\b` },
    { term: "fourth vertex of a parallelogram", find: String.raw`fourth (vertex|corner)` },
    { term: "frustum", find: String.raw`frustum` },
    { term: "half turn", see: "center of symmetry" },
    { term: "height of a triangle", find: String.raw`\bheights?\b` },
    { term: "Heron's formula", find: String.raw`Heron` },
    { term: "hexagon, regular", find: String.raw`thm-hexa|regular hexagon` },
    { term: "hidden cases", find: String.raw`two (cases|figures|positions)|both cases`, at: ["G1.7.2"] },
    { term: "hidden isosceles triangle", at: ["G1.2.6"] },
    { term: "hypotenuse", find: String.raw`hypotenuse` },
    { term: "hypotenuse-leg criterion", find: String.raw`thm-hl|\bHL\b` },
    { term: "hypothesis and conclusion", find: String.raw`hypothesis` },
    { term: "incenter", find: String.raw`incenter` },
    { term: "incircle", find: String.raw`incircle|inscribed circle` },
    { term: "incircle of a right triangle", find: String.raw`a\+b-c|right triangle.{0,60}(incircle|inradius)` },
    { term: "inradius", find: String.raw`inradius|thm-rs` },
    { term: "inscribed angle", find: String.raw`inscribed angle|thm-ins` },
    { term: "inscribed angle, obtuse", find: String.raw`obtuse inscribed` },
    { term: "inscribed square", find: String.raw`square.{0,30}inscribed|inscribed.{0,30}square|square in a triangle` },
    { term: "integer sides", find: String.raw`integer (sides|lengths|length)` },
    { term: "interior angles of a polygon", at: ["G1.7.1"] },
    { term: "intersection of two lines", find: String.raw`crossing point|intersection|solve the (two )?equations`, at: ["G1.8.2"] },
    { term: "isosceles right triangle", find: String.raw`isosceles right` },
    { term: "isosceles trapezoid", find: String.raw`isosceles trapezoid` },
    { term: "isosceles triangle", find: String.raw`isosceles` },
    { term: "kite", find: String.raw`\bkites?\b` },
    { term: "ladder problems", find: String.raw`ladder` },
    { term: "lattice point", find: String.raw`lattice point` },
    { term: "lattice points on a segment", find: String.raw`thm-gcd|greatest common divisor|\\gcd` },
    { term: "lattice polygon", find: String.raw`lattice (polygon|triangle)` },
    { term: "legs of a right triangle", find: String.raw`\blegs?\b` },
    { term: "line", at: ["G1.1.1", "G1.8.2"] },
    { term: "line of centers", find: String.raw`line of centers|through the centers` },
    { term: "line of symmetry", at: ["G1.8.3"] },
    { term: "line through the origin", find: String.raw`through the origin` },
    { term: "locus of a point", find: String.raw`all points|set of points`, at: ["G1.2.5"] },
    { term: "longest side and largest angle", find: String.raw`thm-larger` },
    { term: "median of a triangle", find: String.raw`\bmedians?\b` },
    { term: "median to the hypotenuse", find: String.raw`cor-hmed|median to the hypotenuse` },
    { term: "medians and equal areas", find: String.raw`thm-med|equal areas` },
    { term: "midpoint", find: String.raw`midpoints?\b` },
    { term: "midpoint formula", find: String.raw`midpoint formula|thm-dist` },
    { term: "midpoints of a quadrilateral", find: String.raw`midpoints of (any|the sides)` },
    { term: "midsegment of a trapezoid", find: String.raw`thm-mid` },
    { term: "midsegment of a triangle", find: String.raw`cor-mid|midsegment` },
    { term: "mirror image", find: String.raw`mirror` },
    { term: "moving a point along a parallel", see: "constant area along a parallel" },
    { term: "net of a solid", find: String.raw`\bnets?\b` },
    { term: "obtuse triangle", find: String.raw`obtuse` },
    { term: "octahedron", find: String.raw`octahedr` },
    { term: "overlapping triangles", find: String.raw`overlap` },
    { term: "painted cube", see: "cube, painted" },
    { term: "paper folding", see: "folding" },
    { term: "parallel lines, slopes of", find: String.raw`thm-slope` },
    { term: "parallel lines, tests for", find: String.raw`thm-corr|thm-alt|lines are parallel`, at: ["G1.1.2"] },
    { term: "parallel to a side of a triangle", find: String.raw`thm-par|parallel to a side` },
    { term: "parallel, drawing one", find: String.raw`draw .{0,40}parallel|parallel .{0,20}through`, at: ["G1.3.5"] },
    { term: "parallelogram", find: String.raw`parallelogram` },
    { term: "parallelogram, area of", find: String.raw`area of (a|the) parallelogram|base times height` },
    { term: "parallelogram, tests for", find: String.raw`thm-para` },
    { term: "pentagon", find: String.raw`pentagon` },
    { term: "perimeter", find: String.raw`perimeter` },
    { term: "perimeter of a composite figure", at: ["G1.5:thm-steps"] },
    { term: "perpendicular bisector", find: String.raw`perpendicular bisector` },
    { term: "perpendicular lines", find: String.raw`perpendicular` },
    { term: "perpendicular lines, slopes of", find: String.raw`thm-slope|product -1|negative reciprocal` },
    { term: "Pick's theorem", find: String.raw`Pick` },
    { term: "Pitot's theorem", see: "tangential quadrilateral" },
    { term: "point on a circle, tests for", at: ["G1.7.4"] },
    { term: "points near a polygon", find: String.raw`thm-near|within .{0,15}of` },
    { term: "polygon", find: String.raw`polygons?\b` },
    { term: "polygon angles", find: String.raw`thm-poly` },
    { term: "prism", find: String.raw`\bprisms?\b` },
    { term: "projection", find: String.raw`projection` },
    { term: "proof, writing a", find: String.raw`\bproofs?\b|two-column`, at: ["G1.1.4"] },
    { term: "proportion", find: String.raw`proportion` },
    { term: "pyramid", find: String.raw`pyramid` },
    { term: "Pythagorean theorem", find: String.raw`thm-pyth|Pythagorean theorem` },
    { term: "Pythagorean triples", find: String.raw`Pythagorean triple`, at: ["G1.4.2"] },
    { term: "quadrilateral, angles of", at: ["G1.7.1"] },
    { term: "quarter turn", find: String.raw`quarter turn|90.{0,12}turn` },
    { term: "radius to a point of contact", find: String.raw`thm-touch` },
    { term: "ratio of a cut segment", find: String.raw`thm-par|:\w+=\d+:\d+` },
    { term: "ray", find: String.raw`\brays?\b` },
    { term: "rectangle", find: String.raw`rectangles?\b` },
    { term: "rectangle and a point", find: String.raw`thm-flag` },
    { term: "reflection", find: String.raw`reflect` },
    { term: "reflection and shortest paths", at: ["G1.8:ex-gas"] },
    { term: "regular polygon", find: String.raw`regular (polygon|octagon|pentagon|hexagon)` },
    { term: "remote interior angles", find: String.raw`remote` },
    { term: "rhombus", find: String.raw`rhombus` },
    { term: "right angle", at: ["G1.1.1", "G1.4.1"] },
    { term: "right angle, finding a hidden", at: ["G1.4.1"] },
    { term: "right triangle", find: String.raw`right triangle` },
    { term: "right triangle in a solid", at: ["G1.9.3"] },
    { term: "rigid motion", find: String.raw`rigid|motion` },
    { term: "ring", at: ["G1.7.2"] },
    { term: "rotation", find: String.raw`rotat` },
    { term: "rotation by 90 degrees", at: ["G1.8.3"] },
    { term: "same-side interior angles", find: String.raw`same-side` },
    { term: "SAS", find: String.raw`\bSAS\b` },
    { term: "SAS similarity", find: String.raw`SAS similarity` },
    { term: "scale factor", find: String.raw`scale factor` },
    { term: "scaling a solid", at: ["G1.9.5"] },
    { term: "section of a solid", find: String.raw`thm-sec|\bsections?\b` },
    { term: "sector", find: String.raw`\bsectors?\b` },
    { term: "segment", at: ["G1.1.1"] },
    { term: "segment of a circle", find: String.raw`segment of (a|the) circle|sector minus` },
    { term: "semicircle", find: String.raw`semicircle|half disk|half circle` },
    { term: "semiperimeter", find: String.raw`semiperimeter` },
    { term: "shadow problems", find: String.raw`shadow` },
    { term: "shared angle", find: String.raw`shared angle|share (the|an) angle` },
    { term: "shared height", find: String.raw`thm-share` },
    { term: "shoelace formula", find: String.raw`shoelace|thm-shoe` },
    { term: "shortest path on a surface", find: String.raw`thm-net|unfold` },
    { term: "similar triangles", find: String.raw`similar` },
    { term: "similarity criteria", find: String.raw`thm-sim` },
    { term: "sine, cosine and tangent", find: String.raw`\bsine\b|\bcosine\b|\\sin|\\cos|\\tan` },
    { term: "slant height", find: String.raw`slant height` },
    { term: "slope", find: String.raw`\bslopes?\b` },
    { term: "space diagonal", find: String.raw`space diagonal` },
    { term: "special right triangles", find: String.raw`thm-special` },
    { term: "sphere", find: String.raw`\bspheres?\b` },
    { term: "sphere in a solid", find: String.raw`(sphere|ball) .{0,40}(inside|touches|inscribed)` },
    { term: "square", find: String.raw`\bsquares?\b` },
    { term: "SSA, failure of", find: String.raw`\bSSA\b` },
    { term: "SSS", find: String.raw`\bSSS\b` },
    { term: "SSS similarity", find: String.raw`SSS similarity` },
    { term: "stack of cubes", find: String.raw`\bstack` },
    { term: "straight angle", find: String.raw`straight angle|straight line` },
    { term: "supplementary angles", find: String.raw`supplementary` },
    { term: "surface area", find: String.raw`surface area` },
    { term: "symmetry", find: String.raw`symmetr`, at: ["G1.8.3"] },
    { term: "systems of equations", find: String.raw`system|two equations`, at: ["G1.1.5"] },
    { term: "tangent circles", find: String.raw`tangent circles|externally|touch each other|thm-two` },
    { term: "tangent lengths in a triangle", find: String.raw`thm-tan|s-a` },
    { term: "tangent line", find: String.raw`tangent` },
    { term: "tangent to a circle from a point", find: String.raw`thm-from` },
    { term: "tangential quadrilateral", find: String.raw`thm-pitot|tangential` },
    { term: "tetrahedron", find: String.raw`tetrahedr` },
    { term: "Thales' theorem", see: "angle in a semicircle" },
    { term: "three centers of a triangle", at: ["G1.6.3", "G1.6.4"] },
    { term: "three-dimensional figures, drawing", at: ["G1.9.1", "G1.9.4"] },
    { term: "translation", find: String.raw`translat` },
    { term: "transversal", find: String.raw`transversal` },
    { term: "trapezoid", find: String.raw`trapezoids?\b` },
    { term: "trapezoid, area of", find: String.raw`thm-mid` },
    { term: "trapezoid, diagonals of", find: String.raw`thm-wings` },
    { term: "triangle inequality", find: String.raw`triangle inequality|thm-ineq` },
    { term: "triangle, names by angles", at: ["G1.1.2"] },
    { term: "triangle, names by sides", find: String.raw`scalene` },
    { term: "triangles with equal areas", find: String.raw`equal area|same area` },
    { term: "trisected angle", at: ["G1.4.2", "G1.4:ex-amc00"] },
    { term: "two medians", find: String.raw`two medians` },
    { term: "unfolding", find: String.raw`unfold` },
    { term: "unit cubes", find: String.raw`unit cubes?` },
    { term: "vertical angles", find: String.raw`vertical angle|thm-vert` },
    { term: "views of a solid", find: String.raw`\bviews?\b|from (the )?(front|above)` },
    { term: "volume", find: String.raw`volume` },
    { term: "volume of a cone", find: String.raw`thm-pyr` },
    { term: "volume of a corner tetrahedron", at: ["G1.9.2"] },
    { term: "volume ratio", find: String.raw`cube of (the|its)|k\^3` },
    { term: "water in a container", find: String.raw`water` }
  ]
};
