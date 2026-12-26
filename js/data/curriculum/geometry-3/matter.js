// Geometry III: the front matter's written pages, the Prerequisites self-check, and the glossary and
// subject-index terms (AUTHORING-STANDARD §15.1, on the model of geometry-2/matter.js). The back
// matter's other pages (the theorem and formula index, the references) and the index's links are
// generated from the chapters by js/textbooks.js; tools/curriculum/check-matter.cjs checks
// every location here, and tools/curriculum/verify/g3_front.py every self-check answer.
//
// Locations ("at"): "G3.7" a chapter, "G3.7.3" a section, "G3.7:id" a statement, item or figure of
// that chapter, "front/<slug>" or "back/<slug>" a page of the matter.
window.MATH_CURRICULUM_MATTER = window.MATH_CURRICULUM_MATTER || {};
window.MATH_CURRICULUM_MATTER["geometry-3"] = {
  front: [
    { slug: "preface", title: "Preface", body: String.raw`Geometry III is the third volume of the geometry course. Geometry II gave the methods of the AMC 10, AMC 12 and the easier half of the AIME: power of a point, cyclic quadrilaterals, the laws of sines and cosines, coordinates, conics, transformations, vectors and solids. This volume is for the harder half of the AIME and for the geometry rounds of HMMT, PUMaC, CMIMC, SMT and ARML, where a problem rarely says which of those methods it wants and often needs two of them in turn.

### What changes at this level

A Geometry II problem is usually hard because its key fact is hidden. A Geometry III problem is hard for three further reasons, and the book is built around them.

- __The configuration is not fixed.__ A point may fall inside a segment or outside it, a circle may cut another or miss it, a center may lie inside the triangle or beyond a side. An argument that works for the picture on the page can fail for the figure in the problem. The book uses directed angles, signed ratios, signed areas and signed powers so that one argument covers every case, and it says when a case must still be checked by hand.
- __A method must be chosen.__ The same problem can be done with weights, in complex numbers, by an inversion or by a trigonometric elimination, and one choice can be ten times shorter than another. Many sections end by comparing two routes, and the last chapter asks the reader to choose without any hint at all.
- __An answer must be checked.__ An equation solved for a length can produce a root that no figure realizes, and a bound is worth nothing until a figure attains it. Solutions here end by testing the answer against the figure: a configuration that exists, a witness for a maximum, a rejected branch.

### The idea of the book

The twelve chapters form one course.

- __Seeing and encoding a figure__ (Chapters G3.1 to G3.3): auxiliary constructions and directed angles; the metric relations of a triangle through area coordinates; and systems of circles through the radical axis.
- __Matching figures__ (Chapters G3.4 and G3.5): spiral similarity, and trigonometry used to carry a scale or an angle across several triangles.
- __Choosing a frame__ (Chapters G3.6 to G3.9): coordinates, conics, polars and cross ratios; barycentric weights; complex numbers; and inversion.
- __Bounds, space and synthesis__ (Chapters G3.10 to G3.12): geometric optimization with certificates of equality, the reconstruction of solids from their measurements, and a closing chapter on combining methods under time.

Later chapters return to earlier results with new tools and name the first home of each fact. The pedal area formula of G3.2 becomes a statement about powers in G3.12; the radical axis of G3.3 is used by inversion in G3.9; the weighted centers of G3.7 become the first optimization method of G3.10.

### The problems

Every section has worked Examples and Practice Problems, and every chapter ends with Review and Challenge Problems. Most of the harder ones come from past contests, chiefly the AIME, HMMT, PUMaC, CMIMC, SMT, BMT and ARML. Each shows its source beside its number, and the {{go:back/sources|References and problem sources}} page lists them by contest and year. Where a printed answer key was wrong, the book gives the correct answer, and the grading note on the problem's page in the app explains the difference. After the last chapter, the {{go:back/review|Geometry III Review}} mixes problems that need two or more chapters at once.

The book assumes Geometry II and the parts of Algebra II listed under {{go:front/prerequisites|Prerequisites}}, which also has a short self-check.` },

    { slug: "how-to-use", title: "How to Use This Book", body: String.raw`### Who this book is for

The levels below are ratings on the scale that this app uses for its problems and, in Arena, for you. Read them against your rating in geometry, not your overall one: most students are stronger in one subject than in another.

| Your rating | What to expect |
|---|---|
| Below 1700 | __Too early.__ Most Practice Problems would be out of reach. Read Geometry II first; this book uses all of it. |
| 1700 to 2000 | __A stretch.__ You solve most AMC 12 geometry, but AIME geometry often defeats you. Go slowly, do the first Practice Problems of each section, and leave the Challenge Problems for a second reading. |
| 2000 to 2500 | __The best fit.__ You solve the first half of AIME geometry and want methods for the rest. Read everything, and work most of the problems. |
| 2500 to 2800 | __Useful in parts.__ Much is review. Try each chapter's Review Problems first, and read the sections behind the ones you miss. |
| Above 2800 | __Probably too easy.__ Inversion, spiral similarity and area coordinates are already tools you choose between. Work on olympiad geometry; use this book as a reference. |

Half of the contest problems in this book are rated between 2100 and 2800; a quarter are easier and a quarter are harder. The first chapters are easier than the last, so a rating near the bottom of a band is no reason to wait.

__Finding your rating.__ Arena's placement gives you one starting rating, the same for all four subjects, so it can be far off in your strongest or weakest one. As you answer rated problems in geometry, that subject gets a rating of its own, and it is reliable after about six correct answers. Until then, use the descriptions in the table and the self-check on the Prerequisites page. You can also open a section in the middle of the book: if you solve about half of its Practice Problems, the book fits.

__When the book does not match.__ The bands are advice, not a rule. A lower rating matters less if you know what the Prerequisites page lists, and a high one does not mean that you know every method here. The levels also differ between subjects, so the same volume of another subject may ask for more or less. A good companion to read beside this one is Algebra III, for its complex numbers and identities.

### The parts of a chapter

Every chapter has the same parts, each on its own page.

- __Introduction.__ A problem that the methods of Geometry II handle badly, the chapter's plan, and a list headed "What you need" that names the earlier sections the chapter uses.
- __Sections.__ Each teaches one idea: an explanation that starts from a question or a small case, the numbered statements (Theorems, Lemmas, Corollaries, Definitions) with their proofs, worked Examples, short Checkpoints, and Practice Problems. Just above the Practice Problems, "About this section" lists the topics, cards and results of the section, what to know before it, its numbers, and the sections that expand on it.
- __Summary and next steps.__ The chapter's results in one place, with a note on where they are used next.
- __Review Problems and Challenge Problems.__ Two problem sets that close the chapter.

### Five kinds of item

| Item | What it is | How to use it |
|---|---|---|
| Checkpoint | A short question in the running text, on the idea just explained | Answer it before reading on. If your answer is wrong, reread the paragraph above it. |
| Example | A problem with a full solution | Try it first, then read the solution and notice what signaled the method and how the answer was checked. |
| Practice Problem | Problems at the end of a section, in rising difficulty | Work them alone. In this volume the later Practice Problems of a section often need an earlier chapter as well. |
| Review Problem | Problems from the whole chapter, in mixed order | Nothing says which section or method a problem needs: choosing it is the exercise. |
| Challenge Problem | Harder problems, mostly from the AIME and the tournaments, in rising difficulty | Expect to spend real time on each, and to try more than one route. |

Items are numbered through the chapter by kind: "Example 7.4" is the fourth Example of Chapter G3.7. Theorems, Lemmas, Corollaries and Definitions share one count ("Theorem 9.2", "Definition 9.1"), and figures have their own ("Figure 9.3"). A result recalled from an earlier chapter or volume appears in a box headed Recall and is not numbered again.

### Methods are named less often

In Geometry II a section usually named its method. Here the naming fades on purpose. A Practice Problem late in a section may be best done by an earlier chapter's method, Review Problems never say what they need, and Chapter G3.12 is built of problems that could belong anywhere. When a solution could go two ways, it often shows both and says what made one shorter. Reading that comparison is part of the work.

### The symbols beside a problem

Some problems have a symbol after their number. Click or tap it to see what it means.

- {{mark:hard}} __Hard:__ a hard problem for this book. It needs an idea that the section does not show directly, or several steps that you have to find by yourself.
- {{mark:veryHard}} __Very hard:__ one of the hardest problems in this book. Take your time, and come back another day if you need to.

Hard and very hard problems occur among the Practice, Review and Challenge Problems, and not only at the end of a set. A problem without a symbol can still take some work.

### Hints

A few of the hardest Practice, Review and Challenge Problems have one or two hints, each behind a line reading Hint. A hint is a question or a pointer, never a step of the solution. Open one only after a real attempt, and the second only if the first was not enough. Examples and Checkpoints never have hints.

### Answers and solutions

Type an answer in the box and press Check, or Enter. Answers are exact: type $2\sqrt3$ as 2sqrt(3), $\frac{3}{4}$ as 3/4, and $7\pi$ as 7pi. Any equivalent form is accepted. A multiple-choice problem from a contest takes its letter, and an AIME problem takes its integer. A problem whose answer is an expression in a variable says so. A proof problem has a box for your argument instead, and its solution can be opened once something is written.

Show Solution stays gray until you check an answer, right or wrong. Then it opens the solution under the problem, and a correct answer opens it by itself. At the bottom of every solution, + Add a note opens a small box for a note of your own. Your answers, your notes, the solutions you opened and the pages you have read are saved in this browser.

### Routes through the book

The chapters are meant to be read in order, and each Introduction's "What you need" list names what it uses. The main dependencies are these.

- Chapters G3.1 to G3.3 are used throughout: directed angles (G3.1.1), signed ratios and area coordinates (G3.2.1) and the radical axis (G3.3.1) appear in almost every later chapter.
- Chapter G3.4 (spiral similarity) is used by Chapter G3.8, which writes the same maps as complex formulas.
- Chapter G3.7 (weights) is used by Chapters G3.10 and G3.11, whose weighted centers and face weights extend it.
- Chapter G3.9 (inversion) needs no complex numbers; its few complex computations can be skipped.
- Chapter G3.12 assumes the whole volume.

A section marked (Optional) can be skipped. Nothing in the main sections, the Review Problems or the Challenge Problems depends on it. In Section G3.3.5 the subsection on Descartes' relation can be skipped in the same way; Chapter G3.9 proves the relation again by inversion.` },

    { slug: "prerequisites", title: "Prerequisites", body: String.raw`The book assumes Geometry II and parts of Algebra II. Each chapter's Introduction lists exactly what that chapter uses; this page collects the list, with the self-check below to help you decide where to start.

### From Geometry II

- The power of a point: intersecting chords, tangents and secants, and the power of a fixed point (G2.2.2 to G2.2.5); cyclic quadrilaterals and their tests (G2.3.3, G2.4.4).
- Ptolemy's theorem and inequality, and Stewart's theorem (G2.5.1, G2.5.2, G2.5.5).
- Lines and circles in coordinates, distance formulas, and two circles (G2.6.1 to G2.6.7); common tangents (G2.6.10).
- The laws of sines and cosines, the extended sine law and the radius relations (G2.7.2 to G2.7.7).
- Triangle centers, mass points, and the theorems of Ceva and Menelaus for cevians inside the triangle (G2.8.1 to G2.8.3); the symmedian (G2.8.8).
- Conics from their focal definitions, their intersections and tangents, and rotated conics (G2.9.1 to G2.9.5, G2.9.7); parametric families of lines (G2.10.6).
- Homothety, rotation and reflection, and their compositions (G2.12.1 to G2.12.5).
- Vectors, the dot product, projections and the determinant as signed area (G2.13.1 to G2.13.4).
- The cross and triple products, planes and distances in space, sections, frustums and inscribed spheres (G2.14.2 to G2.14.5).

### From Algebra II

- The AM–GM inequality (A2.11) and the relations between the roots and coefficients of a polynomial (A2.13.1).
- The sum, difference, double-angle and product-to-sum identities (A2.16.4, A2.16.5, A2.17.1, A2.17.2, A2.17.5).
- Complex numbers: conjugates, polar form and roots of unity (A2.20.1 to A2.20.5). Chapter G3.8 is the first to use them.
- Matrices and determinants, including $3\times3$ determinants and rotation matrices (A2.21.1 to A2.21.4 and A2.21.7). Chapters G3.7 and G3.11 use them most.

### Self-check

Ten short problems on the facts above. If you solve eight or more without help, start with Chapter G3.1. If one goes wrong, its solution names the section of Geometry II or Algebra II to review; a reader who misses several should finish those sections first. Complex numbers are needed only from Chapter G3.8 on, so a reader still learning them can start the book and learn them alongside the first seven chapters.

{{item:pre-power}}

{{item:pre-ptolemy}}

{{item:pre-stewart}}

{{item:pre-cosines}}

{{item:pre-sines}}

{{item:pre-ceva}}

{{item:pre-ellipse}}

{{item:pre-area}}

{{item:pre-cross}}

{{item:pre-complex}}` },

    { slug: "notation", title: "Notation and conventions", body: String.raw`### Notation

| Notation | Meaning |
|---|---|
| $AB$; $\overline{AB}$ | The length of segment $AB$; the segment itself |
| $\angle ABC$ | The angle at $B$ between rays $BA$ and $BC$, and its measure, from $0^\circ$ to $180^\circ$ |
| $\measuredangle ABC$, $\measuredangle(l,m)$ | A directed angle: the counterclockwise turn from line $BA$ to line $BC$, or from $l$ to $m$, taken modulo $180^\circ$ |
| $[ABC]$; $[ABC]_s$ | The area of triangle $ABC$; its signed area, positive when $A,B,C$ run counterclockwise |
| $\dfrac{BD}{DC}$ for $D$ on line $BC$ | A signed ratio: positive when $D$ is between $B$ and $C$, negative when it is outside |
| $a,b,c$; $s$; $K$ | The sides opposite $A,B,C$; the semiperimeter; the area of a triangle |
| $R$, $r$, $r_a$ | A triangle's circumradius, inradius and the exradius opposite $A$ |
| $O,I,G,H,N$ | The circumcenter, incenter, centroid, orthocenter and nine-point center |
| $(\alpha,\beta,\gamma)$; $(x:y:z)$ | Area coordinates, which add to $1$; a barycentric triple, up to a common factor |
| $p(P)$ | The power of $P$ with respect to a circle, $OP^2-r^2$ |
| $(a,b;p,q)$ | The cross ratio of four points of a line |
| $\overrightarrow{AB}$; $\mathbf u$; $\mathbf u\cdot\mathbf v$; $\mathbf u\times\mathbf v$ | A displacement vector; a named vector, in bold; the dot and cross products |
| $\det(\mathbf u,\mathbf v)$ | The determinant of two plane vectors, the signed area of the parallelogram on them |
| $a,b,z$; $\bar z$; $\operatorname{Re}z$, $\lvert z\rvert$ | In Chapter G3.8, the complex numbers of the points $A,B,Z$; the conjugate; the real part and the modulus |
| $R_\theta$ | The rotation through $\theta$ counterclockwise |
| $w_F(u)$ | The width of a figure $F$ in the direction of the unit vector $u$ |
| $G$, $\det G$ | The Gram matrix of three edges of a tetrahedron, and its determinant |

### Conventions

- __Angles__ are in degrees. A directed angle is written with $\measuredangle$ and is taken modulo $180^\circ$; a turn of a ray, which can differ by a half turn, is taken modulo $360^\circ$, and the text says which it uses.
- __Signs.__ Lengths and areas are positive unless they carry a sign by definition: the signed ratio, the signed area $[\,\cdot\,]_s$, the signed height, the power of a point, the signed curvature. Each is defined where it first appears, and a result that uses one says so in its statement.
- __Results are cited by name__ in the text ("the ratio lemma"); the name links to the statement on its first uses. The {{go:back/theorems|Theorem and formula index}} lists every numbered statement with the name it is cited by.
- __Numbering.__ "Section G3.7.3" is the third section of Chapter G3.7. Inside a chapter, items are numbered by kind ("Example 7.4", "Practice Problem 7.12"), numbered statements share one count ("Theorem 7.2", "Definition 7.3"), and figures have their own ("Figure 7.5").
- __References to other volumes__ use their codes: "G2.7.4" is Geometry II, Chapter 7, Section 4, and "A2.20" is Algebra II, Chapter 20.
- __Answers__ are exact. A length such as $4+2\sqrt2$ is typed 4+2sqrt(2), a fraction as 3/4, a multiple of $\pi$ as 7pi; a contest's multiple-choice problem takes its letter. {{go:front/how-to-use|How to Use This Book}} has the details.` }
  ],

  // The Prerequisites self-check: our own problems, each on one prerequisite (verify/g3_front.py).
  items: {
    "pre-power": { kind: "checkpoint",
      q: String.raw`Chords $AB$ and $CD$ of a circle meet at a point $P$ inside it, with $PA=4$, $PB=6$ and $PC=3$. Find $PD$.`,
      answer: "8",
      solution: String.raw`By the intersecting chords theorem (G2.2.2), $PA\cdot PB=PC\cdot PD$, so $24=3\,PD$ and $PD=8$.` },
    "pre-ptolemy": { kind: "checkpoint",
      q: String.raw`Triangle $ABC$ is equilateral with side $7$, and $P$ is a point of its circumcircle on the arc $BC$ not containing $A$, with $PB=3$ and $PC=5$. Find $PA$.`,
      answer: "8",
      solution: String.raw`$ABPC$ is a cyclic quadrilateral with diagonals $AP$ and $BC$. Ptolemy's theorem (G2.5.1) gives $PA\cdot BC=PB\cdot AC+PC\cdot AB$, that is $7\,PA=7\cdot3+7\cdot5$, so $PA=PB+PC=8$. (Such a point exists: $\angle BPC=120^\circ$ and $3^2+5^2+3\cdot5=49=7^2$.)` },
    "pre-stewart": { kind: "checkpoint",
      q: String.raw`Triangle $ABC$ has $AB=13$, $BC=14$ and $CA=15$. Find the length of the median from $A$.`,
      answer: "2sqrt(37)",
      solution: String.raw`The median formula, Stewart's theorem with the foot at the midpoint (G2.5.5), gives $$\begin{aligned}m_a^2&=\frac{2b^2+2c^2-a^2}{4}\\&=\frac{2\cdot225+2\cdot169-196}{4}=148,\end{aligned}$$ so $m_a=\sqrt{148}=2\sqrt{37}$.` },
    "pre-cosines": { kind: "checkpoint",
      q: String.raw`A triangle has sides $5$, $7$ and $8$. Find, in degrees, the angle opposite the side $7$.`,
      answer: "60",
      solution: String.raw`By the law of cosines (G2.7.5), $\cos\theta=\dfrac{5^2+8^2-7^2}{2\cdot5\cdot8}=\dfrac{40}{80}=\dfrac12$, so $\theta=60^\circ$.` },
    "pre-sines": { kind: "checkpoint",
      q: String.raw`In triangle $ABC$, $BC=6$ and $\angle A=30^\circ$. Find the circumradius of the triangle.`,
      answer: "6",
      solution: String.raw`The extended sine law (G2.7.4) gives $\dfrac{a}{\sin A}=2R$, so $R=\dfrac{6}{2\sin30^\circ}=6$. Whatever the other angles, every triangle with this side and opposite angle has the same circumcircle radius.` },
    "pre-ceva": { kind: "checkpoint",
      q: String.raw`Cevians $AD$, $BE$, $CF$ of triangle $ABC$ meet at one point inside it, with $\dfrac{BD}{DC}=2$ and $\dfrac{CE}{EA}=3$. Find $\dfrac{AF}{FB}$.`,
      answer: "1/6",
      solution: String.raw`Ceva's theorem (G2.8.3) gives $\dfrac{BD}{DC}\cdot\dfrac{CE}{EA}\cdot\dfrac{AF}{FB}=1$, so $\dfrac{AF}{FB}=\dfrac{1}{2\cdot3}=\dfrac16$.` },
    "pre-ellipse": { kind: "checkpoint",
      q: String.raw`Find the distance between the foci of the ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$.`,
      answer: "8",
      solution: String.raw`For an ellipse with semi-axes $a=5$ and $b=3$, the center-to-focus distance is $c=\sqrt{a^2-b^2}=4$ (G2.9.2). The foci are $(\pm4,0)$, which are $8$ apart.` },
    "pre-area": { kind: "checkpoint",
      q: String.raw`Find the area of the triangle with vertices $(1,2)$, $(4,6)$ and $(7,1)$.`,
      answer: "27/2",
      solution: String.raw`The edge vectors from $(1,2)$ are $(3,4)$ and $(6,-1)$, and $\det\begin{pmatrix}3&6\\4&-1\end{pmatrix}=-3-24=-27$. The area is half its absolute value, $\dfrac{27}{2}$ (G2.13.4). The negative sign says the vertices run clockwise.` },
    "pre-cross": { kind: "checkpoint",
      q: String.raw`Find the area of the triangle in space with vertices $(0,0,0)$, $(1,2,2)$ and $(2,-1,2)$.`,
      answer: "sqrt(65)/2",
      solution: String.raw`The cross product of the edges is $(1,2,2)\times(2,-1,2)=(2\cdot2-2\cdot(-1),\ 2\cdot2-1\cdot2,\ 1\cdot(-1)-2\cdot2)=(6,2,-5)$ (G2.14.2). Its length is $\sqrt{36+4+25}=\sqrt{65}$, and the triangle has half that area, $\dfrac{\sqrt{65}}{2}$.` },
    "pre-complex": { kind: "checkpoint",
      q: String.raw`Compute $(1+i)^8$.`,
      answer: "16",
      solution: String.raw`In polar form $1+i=\sqrt2\,(\cos45^\circ+i\sin45^\circ)$ (A2.20.2). By De Moivre's theorem (A2.20.3), $(1+i)^8=(\sqrt2)^8(\cos360^\circ+i\sin360^\circ)=16$. (Or: $(1+i)^2=2i$, and $(2i)^4=16$.)` }
  },

  // About a hundred terms, each with the place that introduces it and, where one exists, its reference card.
  glossary: [
    { term: "Directed angle", def: String.raw`The counterclockwise turn $\measuredangle(l,m)$ from a line $l$ to a line $m$, taken modulo $180^\circ$. It lets one angle chase cover every order of the points.`, at: "G3.1:turn", card: "angle-chasing" },
    { term: "Chord test for concyclic points", def: String.raw`Four points $A,B,X,Y$, with $X$ and $Y$ off line $AB$, lie on one circle exactly when $\measuredangle AXB=\measuredangle AYB$. With directed angles the two cases of Geometry II become one.`, at: "G3.1:chord" },
    { term: "Phantom point", def: String.raw`A second point built from the conclusion of a problem. If it satisfies the conditions that determine the given point, the two points are the same.`, at: "G3.1.5", card: "phantom-point" },
    { term: "Auxiliary construction", def: String.raw`A point, line or circle added to a figure so that a hidden equality or similarity can be seen. A good one is chosen from what the target needs, not drawn at random.`, at: ["G3.1.2", "G3.1.4"] },
    { term: "Hidden circle", def: String.raw`A circle not drawn in a problem whose existence follows from equal angles or right angles, and whose properties then finish the solution.`, at: "G3.1.3" },
    { term: "Cevian", def: String.raw`A segment or line from a vertex of a triangle to a point of the opposite side line.`, at: "G3.1.2" },
    { term: "Fermat point", def: String.raw`In a triangle whose angles are all below $120^\circ$, the interior point that sees each side at $120^\circ$; it minimizes the sum of the distances to the vertices.`, at: ["G3.1:fermat", "G3.10:threshold"], card: "fermat-point" },
    { term: "Signed area", def: String.raw`The area of a triangle with a sign, written $[ABC]_s$: positive when $A$, $B$, $C$ run counterclockwise and negative when they run clockwise.`, at: "G3.2.1" },
    { term: "Signed ratio", def: String.raw`For $D$ on line $BC$, the ratio $\frac{BD}{DC}$ taken positive when $D$ is between $B$ and $C$ and negative when it is outside.`, at: ["G3.2.1", "G3.5.3"] },
    { term: "Area coordinates", def: String.raw`The triple $\bigl(\frac{[PBC]_s}{[ABC]_s},\frac{[PCA]_s}{[ABC]_s},\frac{[PAB]_s}{[ABC]_s}\bigr)$ of a point $P$; the three add to $1$ and $P$ is the weighted average of the vertices with these weights.`, at: "G3.2:weights", card: "barycentric-coordinates" },
    { term: "Circumcenter distance formula", def: String.raw`For a point with area coordinates $(\alpha,\beta,\gamma)$, $R^2-OP^2=\beta\gamma a^2+\gamma\alpha b^2+\alpha\beta c^2$.`, at: "G3.2:leibniz", card: "leibniz-formula" },
    { term: "Euler's relation", def: String.raw`The distance between the circumcenter and incenter of a triangle: $OI^2=R(R-2r)$. It gives $R\ge2r$, with equality only for an equilateral triangle.`, at: "G3.2:euler", card: "euler-distance-theorem" },
    { term: "Excenter", def: String.raw`The center of a circle tangent to one side of a triangle and to the extensions of the other two; it lies on the internal bisector of the opposite angle. It satisfies $OI_a^2=R^2+2Rr_a$.`, at: "G3.2:euler-ex", card: "exradii" },
    { term: "Nine-point circle", def: String.raw`The circle through the three side midpoints, the three altitude feet and the midpoints of $AH$, $BH$, $CH$. Its center $N$ is the midpoint of $OH$ and its radius is $\frac R2$.`, at: "G3.2:nine", card: "nine-point-circle" },
    { term: "Pedal triangle", def: String.raw`The triangle formed by the feet of the perpendiculars from a point to the three side lines of a triangle.`, at: "G3.2.3", card: "pedal-triangle" },
    { term: "Pedal area formula", def: String.raw`For any point $P$, the pedal triangle has signed area $\frac{R^2-OP^2}{4R^2}$ times that of the triangle. It vanishes exactly on the circumcircle.`, at: "G3.2:pedal" },
    { term: "Simson line", def: String.raw`The line containing the three feet of the perpendiculars from a point of the circumcircle to the side lines of a triangle.`, at: "G3.2.3", card: "simson-line" },
    { term: "Signed height", def: String.raw`The distance from a point to a side line of a triangle, taken positive on the side of the opposite vertex and negative on the other side.`, at: "G3.2:height" },
    { term: "Apollonius circle", def: String.raw`The set of points $P$ with $\frac{PA}{PB}=k$ for fixed $A$, $B$ and $k\ne1$: a circle whose diameter joins the points dividing $AB$ internally and externally in the ratio $k$.`, at: "G3.2:locus", card: "apollonius-circle" },
    { term: "Orthic triangle", def: String.raw`The triangle whose vertices are the feet of the three altitudes. In an acute triangle its perimeter is $\frac{2K}{R}$.`, at: "G3.2:orthic-perimeter" },
    { term: "Isogonal lines", def: String.raw`Two lines through a vertex of a triangle that are reflections of each other in the bisector of that angle.`, at: ["G3.2.7", "G3.7.4"] },
    { term: "Power of a point", def: String.raw`For a point $P$ and a circle with center $O$ and radius $r$, the number $OP^2-r^2$: positive outside the circle, zero on it and negative inside.`, at: "G3.3.1", card: "power-of-a-point" },
    { term: "Normalized equation of a circle", def: String.raw`An equation $x^2+y^2+Dx+Ey+F=0$ whose quadratic terms have coefficient $1$. Its left side at a point is that point's power.`, at: "G3.3.2" },
    { term: "Radical axis", def: String.raw`The set of points with equal powers with respect to two circles with different centers: a line perpendicular to the line of centers.`, at: "G3.3:axis", card: "radical-axis" },
    { term: "Radical center", def: String.raw`The common point of the three radical axes of three circles whose centers are not collinear, the only point with equal power with respect to all three.`, at: "G3.3:center", card: "radical-axis" },
    { term: "Coaxial family", def: String.raw`The circles $F+tL=0$ obtained from one circle $F=0$ and a line $L=0$; any two of them have the line $L=0$ as radical axis.`, at: "G3.3:coaxial" },
    { term: "Miquel point", def: String.raw`For points $D$, $E$, $F$ on the side lines of triangle $ABC$, the common point of the circles $AEF$, $BFD$ and $CDE$.`, at: "G3.3:miquel", card: "miquels-theorem" },
    { term: "Center of similarity", def: String.raw`For two circles with different radii, the point of the line of centers dividing it externally or internally in the ratio of the radii. The external and internal common tangents pass through these points.`, at: "G3.3:hom", card: "homothety-monge" },
    { term: "Curvature", def: String.raw`The reciprocal $\frac1r$ of a circle's radius; a line has curvature $0$. In Descartes' relation a circle that encloses the others gets a negative sign.`, at: ["G3.3.5", "G3.9.3"] },
    { term: "Descartes' relation", def: String.raw`For four mutually tangent circles with signed curvatures $k_i$, $(k_1+k_2+k_3+k_4)^2=2(k_1^2+k_2^2+k_3^2+k_4^2)$.`, at: ["G3.3.5", "G3.9:descartes"], card: "descartes-circle-theorem" },
    { term: "Incenter–excenter lemma", def: String.raw`The midpoint of the arc $BC$ of the circumcircle not containing $A$ is equidistant from $B$, $C$, the incenter and the excenter opposite $A$.`, at: "G3.3:h-cmimc17", card: "incenter-excenter-lemma" },
    { term: "Ordered segment", def: String.raw`A segment with a chosen first endpoint. A similarity is determined by where it sends one ordered segment.`, at: "G3.4.1" },
    { term: "Direct similarity", def: String.raw`A map of the plane that multiplies all distances by one factor and keeps orientation: a rotation and a dilation about some point, or a translation.`, at: "G3.4:direct" },
    { term: "Scale and turn", def: String.raw`The two numbers describing a direct similarity: the factor $k$ by which it multiplies lengths and the angle $\theta$ through which it turns every direction.`, at: "G3.4.1" },
    { term: "Orientation", def: String.raw`The sign of the determinant $\det(B-A,C-A)$, which says whether $A$, $B$, $C$ run counterclockwise. Direct similarities keep it and reflections reverse it.`, at: "G3.4.1" },
    { term: "Spiral similarity", def: String.raw`A rotation about a point followed by a dilation about the same point. Every direct similarity that is not a translation is one.`, at: "G3.4.2", card: "spiral-similarity" },
    { term: "Spiral center", def: String.raw`The fixed point of a spiral similarity. If it takes $A$ to $C$ and $B$ to $D$, and lines $AB$, $CD$ meet at $X$, the center is the second common point of the circles $ACX$ and $BDX$.`, at: "G3.4:center", card: "spiral-similarity" },
    { term: "Second spiral similarity", def: String.raw`If a spiral similarity about $S$ takes $A$ to $C$ and $B$ to $D$, the one about $S$ taking $A$ to $B$ also takes $C$ to $D$.`, at: "G3.4:second" },
    { term: "Indirect similarity", def: String.raw`A similarity that reverses orientation: a direct similarity followed by a reflection.`, at: ["G3.4.5", "G3.4:indirect"] },
    { term: "Glide reflection", def: String.raw`A reflection in a line followed by a translation along that line.`, at: "G3.4.5", card: "reflection-composition" },
    { term: "Shared chord", def: String.raw`A segment that is a chord of two circles at once; the law of sines carries a scale across it from one circle to the other.`, at: "G3.5:chord" },
    { term: "Tangent half-angle substitution", def: String.raw`Writing $\sin A=\frac{2t}{1+t^2}$ and $\cos A=\frac{1-t^2}{1+t^2}$ with $t=\tan\frac A2$, which turns trigonometric conditions into rational equations.`, at: "G3.5:half", card: "half-angle-tangent-identity" },
    { term: "Ratio lemma", def: String.raw`For $D$ on line $BC$, $\frac{BD}{DC}=\frac{AB\sin\angle BAD}{AC\sin\angle DAC}$, with signs when $D$ is outside the segment.`, at: "G3.5:ratio", card: "ratio-lemma" },
    { term: "Trigonometric Ceva", def: String.raw`Ceva's theorem written with the sines of the angles the cevians make at the vertices; with signs it covers feet on the extensions of the sides.`, at: "G3.5:ceva", card: "trig-ceva" },
    { term: "Menelaus' theorem with signs", def: String.raw`Points on the three side lines of a triangle are collinear exactly when the product of the three signed ratios is $-1$.`, at: "G3.5:menelaus", card: "menelaus-theorem" },
    { term: "Path closure", def: String.raw`A polygonal path with edge lengths $\ell_k$ in directions $\theta_k$ closes exactly when $\sum\ell_k\cos\theta_k=0$ and $\sum\ell_k\sin\theta_k=0$.`, at: "G3.5:closure", card: "closing-polygon-vectors" },
    { term: "Equiangular polygon", def: String.raw`A polygon whose angles are all equal; its edge directions are fixed, so only the edge lengths vary.`, at: "G3.5.6", card: "equiangular-hexagon-area" },
    { term: "Rotation of axes", def: String.raw`A change to rotated coordinates that removes the $xy$ term of a conic, by the angle with $\tan2\theta=\frac{B}{A-C}$. The discriminant $B^2-4AC$ does not change.`, at: "G3.6:rotate", card: "conic-classification" },
    { term: "Chord of contact", def: String.raw`The line through the two points where the tangents from an outside point touch a conic.`, at: "G3.6:contact", card: "conic-tangent-lines" },
    { term: "Polar", def: String.raw`For the circle $x^2+y^2=r^2$ and a point $(u,v)$ other than the center, the line $ux+vy=r^2$; for an outside point it is the chord of contact. The point is the line's pole.`, at: "G3.6:polar", card: "pole-polar" },
    { term: "Polar reciprocity", def: String.raw`A point $P$ lies on the polar of $Q$ exactly when $Q$ lies on the polar of $P$.`, at: "G3.6.3", card: "pole-polar" },
    { term: "Central projection", def: String.raw`The map from one line to another that sends $X$ to the point where line $OX$ meets the second line, for a fixed point $O$. In coordinates it is a fractional linear map.`, at: "G3.6:projection" },
    { term: "Cross ratio", def: String.raw`For four points of a line, $(a,b;p,q)=\frac{p-a}{p-b}\big/\frac{q-a}{q-b}$. Central projection does not change it.`, at: ["G3.6.4", "G3.6:crossratio"], card: "cross-ratio" },
    { term: "Harmonic division", def: String.raw`Points $p$ and $q$ split $a$ and $b$ harmonically when $(a,b;p,q)=-1$. A point and its polar split every secant through the point this way.`, at: "G3.6:harmonic", card: "harmonic-bundle" },
    { term: "Pencil of curves", def: String.raw`The curves $f+\lambda g=0$ formed from two curves $f=0$ and $g=0$; each passes through every common point of the two.`, at: ["G3.6.6", "G3.6:pencil"] },
    { term: "Locus", def: String.raw`The set of all points satisfying a condition. Finding one means proving both that every such point is on the curve and that every point of the curve, with stated exceptions, satisfies it.`, at: "G3.6.7" },
    { term: "Affine combination", def: String.raw`A combination $\sum\lambda_iP_i$ of points whose weights add to $1$; it names a point, whatever the origin.`, at: "G3.7:affine" },
    { term: "Displacement", def: String.raw`A combination $\sum\lambda_iP_i$ of points whose weights add to $0$; it names a vector, whatever the origin.`, at: "G3.7:affine" },
    { term: "Barycentric coordinates", def: String.raw`A triple $(x:y:z)$, up to a common factor, naming the point whose area coordinates are $\frac{(x,y,z)}{x+y+z}$. A triple with sum $0$ names a direction instead.`, at: "G3.7:bary", card: "barycentric-coordinates" },
    { term: "Normalizing a triple", def: String.raw`Dividing a barycentric triple by its sum to get the area coordinates of the point.`, at: "G3.7.2" },
    { term: "Affine map", def: String.raw`A map of the plane that keeps lines and ratios along lines; it multiplies every area by one factor. Any triangle can be sent to any other by one.`, at: "G3.7.2", card: "affine-transformations" },
    { term: "Polarization", def: String.raw`Recovering a dot product from lengths: $\mathbf u\cdot\mathbf v=\frac12\bigl(|\mathbf u|^2+|\mathbf v|^2-|\mathbf u-\mathbf v|^2\bigr)$.`, at: ["G3.7.3", "G3.11:polar"] },
    { term: "Isotomic conjugate", def: String.raw`For $P=(x:y:z)$, the point $\bigl(\frac1x:\frac1y:\frac1z\bigr)$, where the cevians through the reflections of $P$'s cevian feet in the side midpoints meet.`, at: "G3.7:isotomic", card: "isotomic-conjugate" },
    { term: "Isogonal conjugate", def: String.raw`For $P=(x:y:z)$, the point $\bigl(\frac{a^2}x:\frac{b^2}y:\frac{c^2}z\bigr)$, where the reflections of $AP$, $BP$, $CP$ in the angle bisectors meet.`, at: "G3.7:isogonal", card: "isogonal-conjugate" },
    { term: "Symmedian point", def: String.raw`The isogonal conjugate of the centroid, $(a^2:b^2:c^2)$; its cevians are the symmedians.`, at: "G3.7.4", card: "symmedian-lemoine" },
    { term: "Gergonne point", def: String.raw`The common point of the cevians from the vertices to the points where the incircle touches the opposite sides, $\bigl(\frac1{s-a}:\frac1{s-b}:\frac1{s-c}\bigr)$.`, at: "G3.7:e-isotomic" },
    { term: "Nagel point", def: String.raw`The common point of the cevians from the vertices to the points where the excircles touch the opposite sides, $(s-a:s-b:s-c)$; it is the isotomic conjugate of the Gergonne point.`, at: "G3.7:e-isotomic" },
    { term: "Complex quotient", def: String.raw`For points $A$, $B$, $C$, the number $\frac{c-a}{b-a}$, whose modulus is $\frac{AC}{AB}$ and whose argument is the turn from ray $AB$ to ray $AC$.`, at: "G3.8:quotient", card: "complex-modulus-argument" },
    { term: "Unit-circle setup", def: String.raw`Placing a figure's circumcircle at the unit circle, so that $\bar a=\frac1a$ for each of its points and chords, tangents and centers have short formulas.`, at: "G3.8.2", card: "complex-bash" },
    { term: "Reflection in a chord", def: String.raw`For $a$, $b$ on the unit circle, the reflection of $z$ in line $AB$ is $a+b-ab\bar z$.`, at: "G3.8:reflect" },
    { term: "Roots of unity filter", def: String.raw`The sum $\sum_{k=0}^{n-1}\zeta^{mk}$ over the $n$th roots of unity is $n$ when $n\mid m$ and $0$ otherwise; sums over a regular polygon's vertices cancel this way.`, at: "G3.8:cancel", card: "roots-of-unity" },
    { term: "Napoleon's theorem", def: String.raw`The centers of equilateral triangles erected outward on the three sides of any triangle form an equilateral triangle.`, at: "G3.8:h-napoleon" },
    { term: "Inversion", def: String.raw`For a pole $O$ and radius $k$, the map sending $P\ne O$ to the point $P'$ of ray $OP$ with $OP\cdot OP'=k^2$. It exchanges the inside and the outside of the circle of inversion.`, at: "G3.9:inversion", card: "inversion-properties" },
    { term: "Circle of inversion", def: String.raw`The circle with center the pole and radius the radius of inversion; its points are the fixed points of the inversion.`, at: "G3.9.1" },
    { term: "Inversion of negative power", def: String.raw`An inversion followed by the half turn about its pole: it sends $P$ to the point $P'$ of the ray opposite to $OP$ with $OP\cdot OP'=k^2$.`, at: "G3.9.4" },
    { term: "Orthogonal circles", def: String.raw`Two circles that cross at right angles; then the square of the distance between the centers is the sum of the squares of the radii.`, at: "G3.9:orth", card: "orthogonal-circles" },
    { term: "Ptolemy's inequality", def: String.raw`For any four points, $AB\cdot CD+AD\cdot BC\ge AC\cdot BD$, with equality exactly when they lie in this order on a circle or a line.`, at: "G3.9:ptolemy", card: "ptolemys-inequality" },
    { term: "Pappus chain", def: String.raw`A chain of circles inscribed in an arbelos, each tangent to the two outer arcs and to its neighbor; inversion turns it into a row of equal circles between two parallel lines.`, at: "G3.9.3", card: "arbelos" },
    { term: "Steiner chain", def: String.raw`A closed chain of circles, each tangent to two fixed nested circles and to its two neighbors. An inversion that makes the fixed circles concentric turns it into a ring of equal circles.`, at: "G3.9:h-steiner" },
    { term: "Weighted center", def: String.raw`For points $A_i$ with weights $\alpha_i$ of total $w\ne0$, the point $G=\frac1w\sum\alpha_iA_i$. It minimizes or maximizes $\sum\alpha_iPA_i^2$, according to the sign of $w$.`, at: "G3.10.1", card: "leibniz-formula" },
    { term: "Balanced unit vectors", def: String.raw`Weighted unit vectors from a point toward given points that add to zero. They certify that the point minimizes the weighted sum of the distances.`, at: "G3.10:balance" },
    { term: "Certificate", def: String.raw`A short object, such as balanced vectors or a set of contacts, whose existence proves that a proposed optimum really is optimal.`, at: ["G3.10.2", "G3.10.4"], card: "bound-and-construct" },
    { term: "Witness", def: String.raw`A figure that attains a claimed bound, or a family that approaches it, showing the bound cannot be improved.`, at: ["G3.10.5", "G3.10.9"], card: "bound-and-construct" },
    { term: "Smallest enclosing disk", def: String.raw`The disk of least radius containing a given finite set of points; it exists, is unique, and is fixed by two or three points of the set.`, at: ["G3.10:exist", "G3.10:three"] },
    { term: "Contact", def: String.raw`A point of a set on the boundary of a disk or region containing it; the contacts decide whether the region is smallest.`, at: "G3.10.4" },
    { term: "Convex hull", def: String.raw`The smallest convex set containing given points: for finitely many points in the plane, a convex polygon whose vertices are some of them.`, at: "G3.10.4" },
    { term: "Width", def: String.raw`The width $w_F(u)$ of a figure in the direction $u$ is the length of its shadow on a line parallel to $u$, the gap between the two supporting lines perpendicular to $u$.`, at: "G3.10.6" },
    { term: "Gram matrix", def: String.raw`For edge vectors $\mathbf u$, $\mathbf v$, $\mathbf w$ at a vertex, the matrix of their dot products. Its determinant is the squared volume of the parallelepiped on them.`, at: ["G3.11.1", "G3.11:gram"], card: "gram-determinant-volume" },
    { term: "Isosceles tetrahedron", def: String.raw`A tetrahedron whose opposite edges are equal in pairs. It is cut from a box by four of its vertices, and exists exactly when the triangle of the three lengths is acute.`, at: "G3.11:box", card: "isosceles-tetrahedron" },
    { term: "Incenter of a tetrahedron", def: String.raw`The point equidistant from all four faces, the center of the inscribed sphere, with radius $\frac{3V}{S}$ for total surface area $S$.`, at: "G3.11.3", card: "insphere-radius" },
    { term: "Dihedral angle", def: String.raw`The angle between two faces of a solid along their common edge, measured in a plane perpendicular to the edge.`, at: "G3.11:dihedral", card: "dihedral-angle" },
    { term: "Area vector", def: String.raw`A vector perpendicular to a face of a solid, pointing outward, with length the face's area. The area vectors of a closed polyhedron add to zero.`, at: "G3.11.4" },
    { term: "Cavalieri's principle", def: String.raw`Two solids between the same parallel planes whose parallel sections have equal areas at every height have equal volumes.`, at: "G3.11:cav", card: "cavalieris-principle" },
    { term: "Prismatoid", def: String.raw`A convex polyhedron whose vertices all lie in two parallel planes; its volume is $\frac h6(A_0+4A_m+A_1)$.`, at: ["G3.11.6", "G3.11:prismatoid"] },
    { term: "Region of centers", def: String.raw`The set of positions for the center of a ball of radius $r$ inside a solid; for a tetrahedron it is a smaller tetrahedron about the incenter.`, at: "G3.11:reduce" },
    { term: "Normalized pedal area", def: String.raw`For a triangle $T$ and point $P$, the number $\frac{4R^2[P_T]_s}{[T]_s}$, which equals $R^2-OP^2$, minus the power of $P$ with respect to the circumcircle.`, at: "G3.12:twopedal" }
  ],
  // The subject index: each term's pattern ("find") locates it; the app links the sections where
  // it is taught or used most, and the Examples whose titles name it.
  index: [
    { term: "acute triangle", find: String.raw`\bacute triangle` },
    { term: "affine combination", find: String.raw`affine combination` },
    { term: "affine map", find: String.raw`affine (map|change|transformation)` },
    { term: "altitude", find: String.raw`\baltitudes?\b` },
    { term: "altitude foot", find: String.raw`altitude feet|foot of the altitude|feet of the altitudes` },
    { term: "angle bisector", find: String.raw`angle bisector|bisector of (angle|\\angle)|internal bisector` },
    { term: "angle chasing", find: String.raw`chas(e|ing)` },
    { term: "angle in a semicircle", find: String.raw`semicircle|on (a|the) diameter|right angle at` },
    { term: "angles kept by inversion", find: String.raw`angles are kept|keeps angles|conformal` },
    { term: "Apollonius circle", find: String.raw`Apollonius circle|Apollonian circle` },
    { term: "arbelos", find: String.raw`arbelos`, at: ["G3.9.3"] },
    { term: "arc midpoint", find: String.raw`arc midpoint|midpoint of (the )?arc` },
    { term: "area by determinants", find: String.raw`\\det\(|determinant` },
    { term: "area coordinates", find: String.raw`area coordinates` },
    { term: "area of a triangle in space", find: String.raw`cross product|\\times\\mathbf` },
    { term: "area ratio", find: String.raw`area ratio|ratio of (the )?areas` },
    { term: "area vector", find: String.raw`area vector` },
    { term: "attainment of a bound", find: String.raw`attain|equality (case|holds)` },
    { term: "auxiliary construction", at: ["G3.1.2", "G3.1.4", "G3.1.5"] },
    { term: "auxiliary equilateral triangle", find: String.raw`equilateral triangle (on|erected|outside)|erect` },
    { term: "axis of a conic", find: String.raw`major axis|minor axis|axis of (the )?(parabola|ellipse|hyperbola)` },
    { term: "balanced unit vectors", find: String.raw`balanced unit vectors|unit vectors? (add|sum) to (zero|0)|balance` },
    { term: "barycentric coordinates", find: String.raw`barycentric` },
    { term: "barycentric weights", see: "barycentric coordinates" },
    { term: "bisector, perpendicular", find: String.raw`perpendicular bisector` },
    { term: "bound and construction", find: String.raw`lower bound|upper bound|bound .{0,30}(attained|sharp)` },
    { term: "box (rectangular)", find: String.raw`\bbox\b|rectangular (box|solid)` },
    { term: "branch, rejecting a", find: String.raw`reject|extraneous|spurious` },
    { term: "Cavalieri's principle", find: String.raw`Cavalieri` },
    { term: "center of similarity", find: String.raw`centers? of (similarity|homothety)|homothety cent|exsimilicenter|insimilicenter` },
    { term: "centroid", find: String.raw`centroid` },
    { term: "certificate", find: String.raw`certificate|certif` },
    { term: "Ceva's theorem", find: String.raw`\bCeva` },
    { term: "Ceva's theorem, trigonometric", find: String.raw`trigonometric Ceva|sine form|trig Ceva` },
    { term: "chain of circles", find: String.raw`\bchains?\b` },
    { term: "chord of contact", find: String.raw`chord of contact` },
    { term: "chord test (concyclic points)", find: String.raw`chord test|concyclic` },
    { term: "circle of inversion", find: String.raw`circle of inversion` },
    { term: "circumcenter", find: String.raw`circumcenter` },
    { term: "circumcircle", find: String.raw`circumcircle` },
    { term: "circumcircle in weights", find: String.raw`a\^2yz|circumcircle in weights` },
    { term: "circumradius", find: String.raw`circumradius` },
    { term: "circumsphere", at: ["G3.12:r-ahsme99"] },
    { term: "coaxial family", find: String.raw`coaxial` },
    { term: "collinearity", find: String.raw`collinear` },
    { term: "common tangent", find: String.raw`common tangent` },
    { term: "comparing two routes", find: String.raw`two routes|second route|another route|compare` },
    { term: "complex numbers", find: String.raw`complex` },
    { term: "complex quotient", at: ["G3.8.1", "G3.8:e-aime19"] },
    { term: "composition of similarities", find: String.raw`compos(e|ing|ition)` },
    { term: "concurrency", find: String.raw`concurren|pass through one point|meet at one point` },
    { term: "concyclic points", find: String.raw`concyclic|lie on (one|a) circle` },
    { term: "cone", find: String.raw`\bcones?\b` },
    { term: "configuration issues", at: ["G3.1.1", "G3.1.6", "G3.12.3"] },
    { term: "conic", find: String.raw`\bconics?\b` },
    { term: "conjugate (complex)", find: String.raw`\\bar z|conjugate of` },
    { term: "conjugate, isogonal", find: String.raw`isogonal conjugate` },
    { term: "conjugate, isotomic", find: String.raw`isotomic` },
    { term: "contact (of an enclosing disk)", find: String.raw`\bcontacts\b` },
    { term: "convex hull", find: String.raw`convex hull` },
    { term: "convex polygon", find: String.raw`convex polygon` },
    { term: "coordinates, choice of", find: String.raw`choos(e|ing) (the )?(coordinates|axes|origin|frame)|origin at`, at: ["G3.6.1", "G3.8.6"] },
    { term: "cosine law", find: String.raw`cosine law|law of cosines` },
    { term: "cross product", find: String.raw`cross product` },
    { term: "cross ratio", find: String.raw`cross ratio` },
    { term: "cube", find: String.raw`\bcubes?\b` },
    { term: "curvature", find: String.raw`curvature` },
    { term: "cyclic quadrilateral", find: String.raw`cyclic quadrilateral` },
    { term: "Descartes' relation", find: String.raw`Descartes` },
    { term: "determinant", find: String.raw`determinant` },
    { term: "diameter", find: String.raw`\bdiameter` },
    { term: "dihedral angle", find: String.raw`dihedral` },
    { term: "dilation", find: String.raw`dilat` },
    { term: "direct similarity", find: String.raw`direct similarit` },
    { term: "directed angle", find: String.raw`directed angle|\\measuredangle` },
    { term: "discriminant", find: String.raw`discriminant` },
    { term: "disk, smallest enclosing", find: String.raw`smallest (enclosing )?disk|enclosing disk|smallest circle` },
    { term: "displacement", find: String.raw`displacement` },
    { term: "distance from a point to a line", find: String.raw`distances? (from .{1,20} )?to (a |the |its |each )?(side )?lines?` },
    { term: "distance from a point to a plane", find: String.raw`distance (from .{1,12} )?to (a |the |its )?(plane|face)` },
    { term: "distances under inversion", find: String.raw`distances under inversion|k\^2\\,PQ|P'Q'` },
    { term: "dot product", find: String.raw`dot product` },
    { term: "dot product in weights", find: String.raw`dot product in weights|polarization` },
    { term: "double root", find: String.raw`double root|repeated root` },
    { term: "edge vectors", find: String.raw`edge vectors?` },
    { term: "elimination", find: String.raw`eliminat`, at: ["G3.5.1", "G3.5.2"] },
    { term: "ellipse", find: String.raw`ellipse` },
    { term: "envelope", find: String.raw`envelope|tangent family` },
    { term: "equal opposite edges", find: String.raw`opposite edges` },
    { term: "equality case", find: String.raw`equality (case|holds|when)` },
    { term: "equiangular polygon", find: String.raw`equiangular` },
    { term: "equilateral triangle", find: String.raw`equilateral triangle` },
    { term: "Euler line", see: "nine-point circle" },
    { term: "Euler's relation", find: String.raw`OI\^2|Euler` },
    { term: "excenter", find: String.raw`excenter` },
    { term: "excentral", see: "excenter" },
    { term: "excircle", find: String.raw`excircle` },
    { term: "existence of a configuration", find: String.raw`\bexist`, at: ["G3.11:exists"] },
    { term: "exradius", find: String.raw`exradi|r_a` },
    { term: "extended sine law", find: String.raw`extended (law of sines|sine law)|2R\\sin` },
    { term: "extremal configuration", find: String.raw`extrem|maximum|minimum` },
    { term: "face areas", find: String.raw`face areas?` },
    { term: "feasibility", find: String.raw`feasib` },
    { term: "Fermat point", find: String.raw`Fermat` },
    { term: "Fermat–Torricelli point", see: "Fermat point" },
    { term: "focus", find: String.raw`\bfoc(us|i)\b` },
    { term: "foot of a perpendicular", find: String.raw`foot of (the )?perpendicular|feet of (the )?perpendiculars`, at: ["G3.2.3"] },
    { term: "fractional linear map", find: String.raw`\\frac\{\\alpha t\+\\beta\}|fractional linear|\\dfrac\{\\alpha t` },
    { term: "frustum", find: String.raw`frust` },
    { term: "Gergonne point", find: String.raw`Gergonne` },
    { term: "glide reflection", find: String.raw`glide` },
    { term: "Gram determinant", find: String.raw`Gram determinant|\\det G` },
    { term: "Gram matrix", find: String.raw`Gram matrix` },
    { term: "half-angle substitution", find: String.raw`half-angle|\\tan\\tfrac A2|tan\\frac` },
    { term: "harmonic division", find: String.raw`harmonic` },
    { term: "height of a tetrahedron", at: ["G3.11.3", "G3.11.4"] },
    { term: "Heron's formula", find: String.raw`Heron` },
    { term: "hexagon", find: String.raw`hexagon` },
    { term: "hidden circle", find: String.raw`hidden circle|circle .{0,20}not drawn`, at: ["G3.1.3"] },
    { term: "homothetic center", see: "center of similarity" },
    { term: "homothety", find: String.raw`homothet` },
    { term: "hyperbola", find: String.raw`hyperbola` },
    { term: "incenter", find: String.raw`incenter` },
    { term: "incenter–excenter lemma", find: String.raw`incenter.excenter` },
    { term: "incircle", find: String.raw`incircle` },
    { term: "indirect similarity", find: String.raw`indirect similarit` },
    { term: "inequality, geometric", find: String.raw`inequalit` },
    { term: "inradius", find: String.raw`inradius` },
    { term: "inscribed angle", find: String.raw`inscribed angle` },
    { term: "inscribed figure, largest", find: String.raw`largest (inscribed|triangle)|inscribed (triangle|square|rectangle)` },
    { term: "inscribed sphere", at: ["G3.11.3", "G3.11.7"] },
    { term: "intersecting chords", find: String.raw`intersecting chords|chords meet|where two chords meet` },
    { term: "intersection of two lines (complex)", find: String.raw`where two chords meet|ab\(c\+d\)` },
    { term: "invariant", find: String.raw`invariant|does not change|unchanged` },
    { term: "inversion", find: String.raw`inversion|invert` },
    { term: "inversion of negative power", find: String.raw`negative power` },
    { term: "inversion, choice of pole", find: String.raw`choos(e|ing) (a |the )?pole|pole at` },
    { term: "isogonal lines", find: String.raw`isogonal` },
    { term: "isosceles tetrahedron", find: String.raw`isosceles tetrahedron|disphenoid|equal opposite edges` },
    { term: "isosceles triangle", find: String.raw`isosceles triangle` },
    { term: "isotomic conjugate", find: String.raw`isotomic conjugate` },
    { term: "kite", find: String.raw`\bkite` },
    { term: "law of sines", find: String.raw`law of sines|sine law` },
    { term: "Leibniz formula", find: String.raw`Leibniz|weighted squared distance` },
    { term: "Lemoine point", see: "symmedian" },
    { term: "line in barycentric coordinates", find: String.raw`line through two points|ux\+vy\+wz` },
    { term: "lines and circles in complex form", find: String.raw`z\\bar z|\\bar\\beta z` },
    { term: "locus", find: String.raw`\blocus|\bloci\b` },
    { term: "medial triangle", find: String.raw`medial triangle` },
    { term: "median", find: String.raw`\bmedians?\b` },
    { term: "Menelaus' theorem", find: String.raw`Menelaus` },
    { term: "midpoint", find: String.raw`midpoint` },
    { term: "minimizer", find: String.raw`minimiz` },
    { term: "Miquel point", find: String.raw`Miquel` },
    { term: "mixtilinear incircle", find: String.raw`mixtilinear` },
    { term: "Nagel point", find: String.raw`Nagel` },
    { term: "Napoleon's theorem", at: ["G3.8:h-napoleon"] },
    { term: "nine-point circle", find: String.raw`nine-point`, at: ["G3.2:nine"] },
    { term: "normal vector", find: String.raw`normal vector|outward (unit )?normal|\bnormals?\b` },
    { term: "normalized equation of a circle", find: String.raw`normalized` },
    { term: "normalized pedal area", find: String.raw`normalized pedal` },
    { term: "obtuse triangle", find: String.raw`obtuse` },
    { term: "octahedron", find: String.raw`octahedr` },
    { term: "optimization", find: String.raw`optimi|maximi|minimi` },
    { term: "ordered segment", find: String.raw`ordered segment` },
    { term: "orientation", find: String.raw`orientation|counterclockwise` },
    { term: "origin, choice of", find: String.raw`origin` },
    { term: "orthic triangle", find: String.raw`orthic` },
    { term: "orthocenter", find: String.raw`orthocenter` },
    { term: "orthogonal circles", find: String.raw`orthogonal` },
    { term: "packing", find: String.raw`packing|\bpack\b|balls? (inside|fit)` },
    { term: "Pappus chain", find: String.raw`Pappus` },
    { term: "parabola", find: String.raw`parabola` },
    { term: "parallel test (complex)", find: String.raw`is real|purely imaginary` },
    { term: "parallelepiped", find: String.raw`parallelepiped` },
    { term: "parallelogram", find: String.raw`parallelogram` },
    { term: "parameter", find: String.raw`parameter` },
    { term: "path closure", find: String.raw`closes|closing (a |the )?path|closure` },
    { term: "pedal area formula", find: String.raw`pedal area` },
    { term: "pedal triangle", find: String.raw`pedal triangle` },
    { term: "pencil of curves", find: String.raw`\bpencil` },
    { term: "pentagon", find: String.raw`pentagon` },
    { term: "perimeter", find: String.raw`perimeter` },
    { term: "perpendicularity test", at: ["G3.7.3", "G3.8.1"] },
    { term: "phantom point", find: String.raw`phantom point` },
    { term: "polar of a point", see: "pole and polar" },
    { term: "pole and polar", find: String.raw`\bpolars?\b` },
    { term: "pole of inversion", find: String.raw`\bpole\b` },
    { term: "polygon area from edges", find: String.raw`\\det\(e_i,e_j\)|edges with prescribed directions` },
    { term: "power of a point", find: String.raw`\bpowers?\b` },
    { term: "power of a point, signed", see: "power of a point" },
    { term: "prismatoid", find: String.raw`prismatoid` },
    { term: "projection of an area", find: String.raw`\\cos\\theta_|projecting the faces|shadow` },
    { term: "projection, central", find: String.raw`central projection|projection from|projecting` },
    { term: "Ptolemy's inequality", find: String.raw`Ptolemy's inequality` },
    { term: "Ptolemy's theorem", find: String.raw`Ptolemy` },
    { term: "pyramid", find: String.raw`pyramid` },
    { term: "Pythagorean theorem", find: String.raw`Pythag` },
    { term: "quadratic, double root of", find: String.raw`double root|repeated root` },
    { term: "radical axis", find: String.raw`radical axis|radical axes` },
    { term: "radical center", find: String.raw`radical center` },
    { term: "radical line", see: "radical axis" },
    { term: "radius of inversion", find: String.raw`radius of inversion|radius \$k\$` },
    { term: "ratio lemma", find: String.raw`ratio lemma` },
    { term: "reconstruction", find: String.raw`reconstruct`, at: ["G3.2.7", "G3.11.1"] },
    { term: "reflection", find: String.raw`reflect` },
    { term: "reflection in a chord (complex)", find: String.raw`a\+b-ab\\,?\\bar z|reflection in (a |the )?chord` },
    { term: "reflection of the orthocenter", find: String.raw`reflection of \$H\$|reflections? of the orthocenter` },
    { term: "regular polygon", find: String.raw`regular (polygon|hexagon|pentagon|octagon|\$n\$-gon|dodecagon)` },
    { term: "regular tetrahedron", find: String.raw`regular tetrahedr` },
    { term: "rhombic parallelepiped", find: String.raw`rhombic` },
    { term: "rhombus", find: String.raw`rhomb(us|i)\b` },
    { term: "right triangle", find: String.raw`right triangle` },
    { term: "roots of unity", find: String.raw`roots? of unity|\\zeta` },
    { term: "rotation", find: String.raw`rotat` },
    { term: "rotation of axes", find: String.raw`turning the axes|rotat(e|ing|ion of) the axes|mixed term` },
    { term: "Routh's theorem", find: String.raw`Routh` },
    { term: "scale and turn", find: String.raw`scale .{0,20}turn|turn .{0,20}scale` },
    { term: "secant", find: String.raw`\bsecants?\b` },
    { term: "second spiral similarity", find: String.raw`second spiral` },
    { term: "section of a solid", at: ["G3.11.5", "G3.11.6", "G3.12.2"] },
    { term: "semiperimeter", find: String.raw`semiperimeter` },
    { term: "shared chord", find: String.raw`shared chord` },
    { term: "signed area", find: String.raw`signed area|\]_s` },
    { term: "signed curvature", find: String.raw`signed curvature` },
    { term: "signed height", find: String.raw`signed (height|distance)` },
    { term: "signed product", find: String.raw`signed product|\[PA\]\[PB\]` },
    { term: "signed ratio", find: String.raw`signed ratio` },
    { term: "similar triangles", find: String.raw`similar triangles|triangles .{0,20} similar` },
    { term: "Simson line", find: String.raw`Simson` },
    { term: "sine area formula", find: String.raw`\\tfrac12ab\\sin|\\frac12ab\\sin|ab\\sin C` },
    { term: "smallest enclosing disk", find: String.raw`smallest (enclosing )?disk` },
    { term: "sphere", find: String.raw`\bspheres?\b` },
    { term: "spiral center", find: String.raw`spiral cent|center of the spiral` },
    { term: "spiral similarity", find: String.raw`spiral similarit` },
    { term: "spiral similarity center", see: "spiral center" },
    { term: "square", find: String.raw`\bsquares?\b` },
    { term: "Steiner chain", at: ["G3.9:h-steiner"] },
    { term: "Stewart's theorem", find: String.raw`Stewart` },
    { term: "strip", find: String.raw`\bstrips?\b|\bslabs?\b` },
    { term: "symmedian", find: String.raw`symmedian` },
    { term: "symmetric extremum", at: ["G3.10.8"] },
    { term: "tangency", find: String.raw`tangen(t|cy)` },
    { term: "tangent circles", find: String.raw`tangent (circles|externally|internally)|touch(es)? each other|touching circles` },
    { term: "tangent line to a conic", at: ["G3.6.2", "G3.6.3"] },
    { term: "tangent to the unit circle", find: String.raw`tangent at \$a\$|z\+a\^2` },
    { term: "tetrahedron", find: String.raw`tetrahedr` },
    { term: "tetrahedron volume", at: ["G3.11.2", "G3.11.3", "G3.11.4"] },
    { term: "timed practice", find: String.raw`timed` },
    { term: "torus", find: String.raw`torus` },
    { term: "translation", find: String.raw`translat`, at: ["G3.4.3"] },
    { term: "trapezoid", find: String.raw`trapezoid` },
    { term: "triangle inequality", find: String.raw`triangle inequality` },
    { term: "trigonometric Ceva", see: "Ceva's theorem, trigonometric" },
    { term: "triple product", find: String.raw`triple product` },
    { term: "turn (of a ray)", find: String.raw`\bturns?\b` },
    { term: "uniqueness", find: String.raw`unique` },
    { term: "unit circle", find: String.raw`unit circle` },
    { term: "unit vector", find: String.raw`unit vector` },
    { term: "vector", find: String.raw`\bvectors?\b` },
    { term: "verification of an answer", find: String.raw`check(ing)? (the )?(answer|figure)|verif` },
    { term: "volume", find: String.raw`volume` },
    { term: "volume by sections", find: String.raw`sections? .{0,30}area|equal areas` },
    { term: "weighted center", find: String.raw`weighted center` },
    { term: "weighted sum of distances", find: String.raw`weighted sum|\\sum_i ?w_i\\,?XA_i|w_i\\,XA_i` },
    { term: "weights", find: String.raw`\bweights?\b` },
    { term: "width", find: String.raw`\bwidths?\b` },
    { term: "witness", find: String.raw`witness` },
    { term: "zero-sum combination", find: String.raw`zero[- ]sum|sum zero|add to \$?0` }
  ]
};
