// New curriculum, Combinatorics & Probability II, Chapter C2.11: Graph Theory and Discrete Networks
// (combinatorics-2/C2.11). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.11.md
// (batch plan: curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/c2_11.py (graphs and tournaments listed by brute force); figures by figures/c2_11.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.11"] = {
  title: "Graph Theory and Discrete Networks",
  opening: {
    body: String.raw`{{item:open-shake}}

Now try seven people, each shaking hands with exactly three of the others. Every handshake involves two people, so if each person counts the hands they shook, the seven counts add up to twice the number of handshakes, an even number. But $7\cdot3=21$ is odd. However the handshakes are arranged, it cannot happen.

The argument never used who the people were or how they stood, only which pairs shook hands. Drawing each person as a point and each handshake as a line joining two points gives a __graph__, and a surprising number of problems are about nothing else: friendships, roads between towns, doors between rooms, games in a round robin, the edges of a polyhedron. This chapter is a first course in graphs, with the theorems that contest problems lean on and their proofs.

Section C2.11.1 sets up the language and proves the handshake lemma. Section C2.11.2 moves around a graph: walks, paths, distances, components, and the conditions for tracing every edge once. Section C2.11.3 studies trees, the connected graphs with as few edges as possible. Section C2.11.4 splits vertices into two sides and colors them. Section C2.11.5 draws graphs in the plane and proves Euler's formula $V-E+F=2$. Section C2.11.6 counts walks with the adjacency matrix. Section C2.11.7 proves Euler's theorem on tracing edges and shows how to rule out a route through every vertex. Section C2.11.8 records round robins and knockouts as graphs.

### What you need

- Double counting (C2.3.2) and the cycle type of a permutation (C2.3.6).
- The pigeonhole principle and induction on a largest or smallest object (C2.4.1, C2.4.3).
- Counting walks step by step (C2.5.3), colorings of a ring (C2.5.2), merging states and the transfer matrix (C2.6.2, C2.6.6).
- Inclusion and exclusion (C2.2) and indicator variables (C2.10.1), for a few probability questions.
- Polyhedra and their faces, edges and vertices (G1.9).`
  },
  sections: {
    "C2.11.1": {
      body: String.raw`:::definition def-graph | Graph | ; simple graph; vertex; edge; adjacent; neighbor; degree
A __graph__ $G$ consists of a finite set $V$ of __vertices__ and a set $E$ of __edges__, each edge an unordered pair $\{u,v\}$ of distinct vertices, written $uv$. Then $u$ and $v$ are __adjacent__, or __neighbors__, and the edge $uv$ is __incident__ to each of them. The __degree__ $\deg v$ of a vertex $v$ is the number of edges incident to it, that is, the number of its neighbors.
:::

These graphs are __simple__: no edge joins a vertex to itself (a __loop__), and no two edges join the same pair (__multiple edges__). When a problem needs multiple edges, two roads between the same two towns, we say __multigraph__. In a __directed graph__ each edge is an ordered pair, drawn as an arrow, as in the state graphs of Chapter C2.6. Unless we say otherwise, a graph is simple.

A graph is a model, and the first step in a graph problem is to choose it: what the vertices are, and when two are joined. A problem is a graph problem when its question depends only on which pairs are related.

:::theorem thm-handshake | The handshake lemma | the handshaking lemma; degree sum formula; sum of the degrees
In every graph,
$$\sum_{v\in V}\deg v=2|E|.$$
:::

__Proof.__ Count the pairs $(v,e)$ in which $v$ is a vertex and $e$ an edge incident to $v$ (C2.3.2). Each vertex $v$ is in $\deg v$ such pairs, so there are $\sum_v\deg v$ of them. Each edge has exactly two ends, so there are $2|E|$ of them. $\square$

Chapter C2.3 proved this for handshakes; the graph version applies to every symmetric relation.

:::corollary cor-odd | Odd vertices come in pairs | ; odd-degree vertices; parity of the degrees
Every graph has an even number of vertices of odd degree.
:::

__Proof.__ By {{ref:thm-handshake}} the sum of all the degrees is even. The vertices of even degree contribute an even amount, so the odd degrees also add up to an even number, and a sum of odd numbers is even only when there is an even number of terms. $\square$

{{item:c-edges}}

### Degree sequences

The list of the degrees is the graph's __degree sequence__. Not every list of nonnegative integers is one. An odd sum is ruled out by {{ref:thm-handshake}}, but a list with an even sum can fail too. On six vertices the list $5,5,4,3,2,1$ has sum $20$, yet the two vertices of degree $5$ are each adjacent to all the others, so every vertex has degree at least $2$, and no vertex can have degree $1$.

To reconstruct a graph from its degrees, start at the extremes. A vertex of degree $n-1$ in a graph with $n$ vertices is adjacent to every other vertex. A vertex of degree $0$ is adjacent to none, and one of degree $1$ has a single neighbor, which other degrees may force. Each forced edge lowers the degrees still to be found, and the reasoning repeats.

{{item:ex-gim25}}

A graph is __regular__ if all its degrees are equal, and $k$-__regular__ if they all equal $k$. The __complement__ $\overline G$ of $G$ has the same vertices and joins two of them exactly when $G$ does not. So on $n$ vertices
$$\begin{gathered}\deg_{\overline G}v=n-1-\deg_Gv,\\|E(\overline G)|=\binom n2-|E(G)|.\end{gathered}$$
Passing to the complement turns a crowded graph into a sparse one, which is usually easier to see.

{{item:ex-amc12a}}

{{item:c-comp}}

The pigeonhole principle gives one more general fact.

:::lemma lem-samedeg | Two equal degrees | ; equal degrees; pigeonhole on degrees
Every graph with at least two vertices has two vertices of the same degree.
:::

__Proof.__ With $n$ vertices, every degree is one of $0,1,\dots,n-1$. A vertex of degree $n-1$ is adjacent to all the others, so if one exists, no vertex has degree $0$. Either way the $n$ degrees take at most $n-1$ values, and by the pigeonhole principle (C2.4.1) two are equal. $\square$

### Practice

{{item:p-bmt19}}

{{item:p-amc26}}

{{item:p-cmimc20}}

{{item:p-ahsme78h}}

{{item:p-amc09}}

{{item:p-hmmt00}}`
    },
    "C2.11.2": {
      body: String.raw`To travel in a graph is to move along edges. The words for the possible routes are worth fixing, because problems turn on them.

:::definition def-walk | Walks, trails, paths and cycles | ; walk; trail; path; cycle; closed walk; length of a walk
A __walk__ of __length__ $k$ is a sequence of vertices $v_0,v_1,\dots,v_k$ in which every $v_{i-1}v_i$ is an edge. It goes from $v_0$ to $v_k$, and it is __closed__ if $v_k=v_0$. A __trail__ is a walk that uses no edge twice. A __path__ is a walk in which no vertex is repeated. A __cycle__ is a closed walk of length at least $3$ whose vertices $v_0,\dots,v_{k-1}$ are distinct; the word also means the graph formed by those vertices and edges.
:::

Every path is a trail and every trail is a walk. A cycle of length $k$ can be traversed from any of its $k$ vertices and in either direction, and these $2k$ closed walks are the same cycle.

:::lemma lem-walkpath | Walks contain paths | ; shortening a walk; a walk contains a path
If there is a walk from $u$ to $v$, there is a path from $u$ to $v$ that is no longer.
:::

__Proof.__ Take a shortest walk from $u$ to $v$. If it repeated a vertex, $v_i=v_j$ with $i<j$, deleting $v_{i+1},\dots,v_j$ would leave a shorter walk from $u$ to $v$. So it repeats no vertex. $\square$

:::definition def-conn | Connected graph, component and distance | ; connected; component; connected component; distance in a graph
A graph is __connected__ if every two of its vertices are joined by a walk, or equivalently by {{ref:lem-walkpath}} a path. Being joined by a walk is an equivalence relation (reverse a walk, or join two walks end to end), and its classes are the __components__ of the graph: the largest connected pieces. The __distance__ $d(u,v)$ between two vertices of the same component is the length of a shortest walk from $u$ to $v$, which is a path.
:::

Distances from one vertex $u$ are found in layers, as in the walk tables of Section C2.5.3: layer $0$ is $\{u\}$, and layer $k+1$ consists of the vertices outside the earlier layers that are adjacent to layer $k$. Layer $k$ is exactly the set of vertices at distance $k$. An edge never joins two layers more than one apart, because $|d(u,x)-d(u,y)|\le1$ when $x$ and $y$ are adjacent.

{{item:c-dist}}

{{item:ex-amc23}}

### Tracing every edge

Can a figure be drawn without lifting the pencil and without drawing any line twice? In graph language: is there a trail that uses every edge?

:::definition def-euler | Euler trail and Euler circuit | ; Eulerian trail; Eulerian circuit; Euler tour
An __Euler trail__ in a graph or multigraph is a trail that uses every edge. A closed Euler trail is an __Euler circuit__.
:::

:::theorem thm-eulernec | Euler trails: the necessary conditions | ; parity condition for Euler trails; degrees on a trail
If a graph or multigraph has an Euler circuit, every vertex has even degree. If it has an Euler trail from $u$ to a different vertex $v$, then $u$ and $v$ have odd degree and every other vertex has even degree. In both cases all the edges lie in one component.
:::

__Proof.__ Follow the trail. Each time it passes through a vertex, arriving along one edge and leaving along another, it uses two of that vertex's edges, and it uses each edge exactly once. So the degree of a vertex other than the first and last is twice the number of passes through it. The first vertex gains one more, for the edge that leaves it at the start, and the last gains one more, for the edge that arrives at the end. For a closed trail these two extra edges meet at the same vertex, which therefore has even degree too. Finally, the trail is a walk containing every edge, so every edge lies in the component of its first vertex. $\square$

This is how Euler answered the puzzle of the seven bridges of Königsberg in 1736. Four land masses were joined by seven bridges, and the numbers of bridges at the four were $5$, $3$, $3$ and $3$. In the multigraph with a vertex for each land mass and an edge for each bridge, all four degrees are odd, so there is no walk that crosses every bridge exactly once.

Section C2.11.7 proves the converse: when the edges lie in one component, the conditions are sufficient. Until then they can still be used to count, as here.

{{item:ex-amc13}}

{{item:c-odd}}

### Visiting every vertex

:::definition def-ham | Hamilton path and Hamilton cycle | ; Hamiltonian path; Hamiltonian cycle
A __Hamilton path__ is a path that visits every vertex of the graph. A __Hamilton cycle__ is a cycle that does.
:::

Euler's question is about the edges, and its answer is a test that takes a moment to check. Hamilton's question is about the vertices, and no such test is known. Section C2.11.7 gives the obstructions that contests use. Until then, a Hamilton path is shown to exist by exhibiting one.

### Practice

{{item:p-ahsme57}}

{{item:p-hmmt22}}

{{item:p-cmimc21}}`
    },
    "C2.11.3": {
      body: String.raw`How few edges can a connected graph have, and what does it look like when it has that few?

:::definition def-tree | Tree, forest and leaf | ; tree; forest; leaf; acyclic graph
A __forest__ is a graph with no cycle. A __tree__ is a connected forest. A __leaf__ is a vertex of degree $1$.
:::

:::lemma lem-leaves | A tree has two leaves | ; leaves of a tree; longest path in a tree
Every tree with at least two vertices has at least two leaves.
:::

__Proof.__ Take a longest path $v_0v_1\dots v_k$ in the tree (C2.4.3); since the tree is connected and has an edge, $k\ge1$. Every neighbor of $v_0$ lies on the path, since otherwise the path could be extended. A neighbor $v_i$ with $i\ge2$ would close the cycle $v_0v_1\dots v_iv_0$. So $v_1$ is the only neighbor of $v_0$, and $v_0$ is a leaf. By the same argument, so is $v_k$. $\square$

:::theorem thm-tree | Edges of a tree | ; a tree has n-1 edges; leaf removal
A tree with $n$ vertices has $n-1$ edges.
:::

__Proof.__ By induction on $n$; a tree with one vertex has no edge. For $n\ge2$, take a leaf $\ell$ ({{ref:lem-leaves}}) and delete it with its edge. What remains has no cycle. It is connected, because a path between two other vertices never passes through $\ell$: a vertex in the middle of a path has two neighbors on it, and $\ell$ has only one. So it is a tree with $n-1$ vertices, with $n-2$ edges by induction, and the tree had $n-1$. $\square$

Removing leaves one at a time is the standard way to argue about trees by induction. For graphs that may be disconnected, counting the components gives more.

:::theorem thm-forest | Edges and components | ; edges and components; forest edge count; a graph with c components
A graph with $n$ vertices and $c$ components has at least $n-c$ edges, and exactly $n-c$ if and only if it has no cycle.
:::

__Proof.__ Start from the $n$ vertices with no edges, which form $n$ components, and add the edges one at a time. An edge $xy$ whose ends lie in different components merges those two into one. An edge whose ends already lie in one component leaves the number of components unchanged, and it lies on a cycle: a path from $x$ to $y$ ({{ref:lem-walkpath}}) followed by the edge. So
$$c=n-(\text{number of merging edges})\ge n-|E|.$$
Equality holds when every edge merges. Then the graph has no cycle, because the last edge of a cycle to be added had its ends already joined by the rest of the cycle. And if some edge does not merge, the graph has a cycle. $\square$

:::corollary cor-treechar | Ways to recognize a tree | ; characterizations of trees; unique path
For a graph $G$ with $n$ vertices, the following are equivalent.
1. $G$ is a tree.
2. $G$ is connected and has $n-1$ edges.
3. $G$ has no cycle and has $n-1$ edges.
4. Every two vertices of $G$ are joined by exactly one path.
:::

__Proof.__ The first three are {{ref:thm-forest}}. A tree has $c=1$ and no cycle, so $n-1$ edges. A connected graph with $n-1=n-c$ edges has no cycle. A graph with no cycle has $n-c$ edges, so $n-1$ edges means $c=1$.

For the fourth, suppose $G$ is a tree. A path joins every two vertices $u$ and $v$. If $P$ and $Q$ were different paths from $u$ to $v$, let $x$ be the vertex where they first part, and $y$ the first vertex after $x$ on $P$ that also lies on $Q$. The pieces of $P$ and $Q$ from $x$ to $y$ have no other vertex in common, and together they form a cycle. Conversely, if every two vertices are joined by exactly one path, $G$ is connected, and it has no cycle, because two consecutive vertices of a cycle would be joined by its edge and by the rest of it. $\square$

{{item:c-forest}}

:::theorem thm-spanning | Spanning trees | ; spanning tree; cycle rank
Every connected graph contains a __spanning tree__: a tree made of all its vertices and some of its edges. If the graph has $n$ vertices and $m$ edges, the spanning tree keeps $n-1$ of the edges and leaves out $m-n+1$.
:::

__Proof.__ While the graph has a cycle, delete one edge $xy$ of a cycle. The graph stays connected: a walk that used $xy$ can go around the rest of the cycle instead. Each deletion removes one edge, so the process stops, at a connected graph with no cycle containing all $n$ vertices, which has $n-1$ edges by {{ref:thm-tree}}. $\square$

So a network that must stay connected can lose exactly $m-n+1$ of its links and no more, and the links it keeps can be chosen in many ways.

{{item:c-span}}

{{item:ex-pumac22}}

{{item:ex-bmt18}}

### Rooted trees

Choosing a vertex $r$ of a tree as its __root__ orders the tree. Every other vertex $v$ has a unique path to $r$ ({{ref:cor-treechar}}), and its next vertex on that path is the __parent__ of $v$; the vertices whose parent is $v$ are its __children__. A family tree, the bracket of a knockout tournament and a formation in which everyone follows one leader are rooted trees. Removing the root leaves one smaller rooted tree for each child, so rooted trees are counted by the recursions of Chapter C2.5, as the Catalan and Motzkin numbers were in Chapter C2.7.

### Practice

{{item:p-leaves}}

{{item:p-amc21f}}

{{item:p-amc26a}}`
    },
    "C2.11.4": {
      body: String.raw`:::definition def-bip | Bipartite graph | ; bipartite; sides of a bipartite graph; complete bipartite graph; two-coloring
A graph is __bipartite__ if its vertices can be split into two sets $X$ and $Y$, its __sides__, so that every edge joins a vertex of $X$ to a vertex of $Y$. Equivalently, its vertices can be colored black and white so that adjacent vertices have different colors. The __complete bipartite graph__ $K_{a,b}$ has sides of sizes $a$ and $b$ and all $ab$ edges between them.
:::

Grids are bipartite. Color the point or cell $(i,j)$ by the parity of $i+j$, as on a chessboard ({{ref:fig:grid}}); a step to a neighbor changes $i$ or $j$ by $1$, so it changes the color. The cube is bipartite in the same way: label its vertices by strings of three bits, adjacent when they differ in one place, and color them by the parity of the number of $1$s.

{{fig:grid}}

Odd cycles are the obstruction: going around a cycle alternates the sides, so a bipartite graph has only even cycles. The theorem is that nothing else can go wrong. It needs a lemma about walks.

:::lemma lem-oddwalk | Odd closed walks contain odd cycles | ; odd closed walk; shortest odd closed walk
If a graph has a closed walk of odd length, it has a cycle of odd length.
:::

__Proof.__ Among the closed walks of odd length in the graph, take a shortest, $v_0v_1\dots v_k$ with $v_k=v_0$. If two of $v_0,\dots,v_{k-1}$ were equal, say $v_i=v_j$ with $i<j$, the walk would split into the closed walks $v_iv_{i+1}\dots v_j$ and $v_jv_{j+1}\dots v_kv_1\dots v_i$, whose lengths $j-i$ and $k-(j-i)$ are positive and add up to the odd number $k$; one of them would be odd and shorter. So $v_0,\dots,v_{k-1}$ are distinct. A closed walk of length $1$ would need a loop, so $k\ge3$ and the walk is a cycle. $\square$

:::theorem thm-bip | Bipartite means no odd cycle | ; bipartite characterization; Kőnig's theorem on odd cycles
A graph is bipartite if and only if it has no cycle of odd length.
:::

__Proof.__ If the graph is bipartite, a cycle alternates between the sides and returns to its start, so it has even length.

Conversely, suppose there is no odd cycle. It is enough to split each component, so assume the graph is connected. Fix a vertex $r$, and put $v$ in $X$ if $d(r,v)$ is even and in $Y$ if it is odd. Suppose an edge $uv$ joined two vertices on the same side. A shortest path from $r$ to $u$, then the edge $uv$, then a shortest path from $v$ back to $r$ is a closed walk of length $d(r,u)+1+d(r,v)$, which is odd because $d(r,u)$ and $d(r,v)$ have the same parity. By {{ref:lem-oddwalk}} the graph has an odd cycle, a contradiction. $\square$

The proof shows how to find the sides: in each component, the parity of the distance from any one vertex. So a connected bipartite graph can be split into sides in only one way, apart from swapping them.

{{item:c-bip}}

### Coloring

:::definition def-color | Proper coloring and chromatic number | ; proper coloring; chromatic number; clique
A __proper coloring__ of a graph with $k$ colors gives each vertex one of $k$ colors so that adjacent vertices have different colors. The __chromatic number__ $\chi(G)$ is the least $k$ for which one exists. A __clique__ is a set of vertices that are pairwise adjacent.
:::

So $\chi(G)\le2$ exactly when $G$ is bipartite. A lower bound for $\chi(G)$ comes from a small piece that already needs many colors: a clique of $k$ vertices needs $k$ colors, and an odd cycle needs $3$. An upper bound comes from a coloring that you exhibit, or from the following bound, which costs nothing.

:::theorem thm-greedy | The greedy bound | ; greedy coloring; chromatic number at most maximum degree plus one
If every vertex of $G$ has degree at most $\Delta$, then $\chi(G)\le\Delta+1$.
:::

__Proof.__ Color the vertices one at a time, in any order, from $\Delta+1$ colors. When a vertex's turn comes, its at most $\Delta$ neighbors use at most $\Delta$ colors, so a color is free for it. $\square$

The bound can be far from the truth: a star with one center and $100$ leaves has $\Delta=100$ and $\chi=2$. Finding $\chi(G)$ means matching a lower bound with a coloring. Counting the colorings is a different question, already answered for a ring of positions in Section C2.5.2.

{{item:c-chrom}}

{{item:ex-bmt16}}

### Matchings

:::definition def-match | Matching | ; matching; perfect matching; covered vertex
A __matching__ is a set of edges no two of which share a vertex. It __covers__ the vertices it touches, and it is __perfect__ if it covers every vertex.
:::

A tiling of a board by dominoes is a perfect matching of the grid graph of its cells. Assigning people to tasks, each to a task they can do, is a matching in the bipartite graph whose sides are the people and the tasks.

:::lemma lem-match | The neighbor count | ; neighborhood condition for matchings; obstruction to a perfect matching
Let $G$ be bipartite with sides $X$ and $Y$. If a matching covers $X$, then every set $S\subseteq X$ has at least $|S|$ neighbors in $Y$. In particular, a perfect matching requires $|X|=|Y|$.
:::

__Proof.__ The matching pairs the vertices of $S$ with $|S|$ different vertices of $Y$, all neighbors of $S$. For a perfect matching, take $S=X$ and the same argument from $Y$'s side. $\square$

This is the chessboard argument (C2.4.4): a board with two opposite corners removed has $32$ cells of one color and $30$ of the other, so its grid graph has no perfect matching. The converse of the lemma, that the neighbor condition always allows a matching covering $X$, is Hall's theorem; Volume III proves it.

{{item:ex-hmmt03}}

### Practice

{{item:p-hmmt20}}

{{item:p-amc11}}

{{item:p-hmmt24}}`
    },
    "C2.11.5": {
      body: String.raw`:::definition def-plane | Plane drawing, planar graph and face | ; plane drawing; planar graph; face; outer face; length of a face
A __plane drawing__ of a graph places its vertices at distinct points of the plane and each edge as a curve joining its two ends, so that two edges meet only at a common end. A graph is __planar__ if it has a plane drawing. A plane drawing cuts the rest of the plane into connected regions, its __faces__; exactly one of them, the __outer face__, is unbounded. The __length__ of a face is the number of edges on its boundary, an edge with the face on both of its sides counted twice.
:::

Being planar is a property of the graph; faces belong to a drawing. The complete graph $K_4$ drawn as a square with both diagonals has a crossing, but it is planar: draw it as a triangle with the fourth vertex inside ({{ref:fig:faces}}).

{{fig:faces}}

:::lemma lem-facesum | Face lengths | ; face-length sum; handshake lemma for faces
In a plane drawing, the lengths of the faces add up to $2|E|$.
:::

__Proof.__ Each edge has two sides, and each side borders exactly one face, which counts that side once in its length. $\square$

:::theorem thm-eulerf | Euler's formula | Euler's formula; V - E + F = 2; Euler characteristic
A plane drawing of a connected graph with $V$ vertices, $E$ edges and $F$ faces has
$$V-E+F=2.$$
:::

__Proof.__ By induction on $E$. If the graph has no cycle, it is a tree, with $E=V-1$, and its drawing has one face: removing a leaf and its edge does not change the faces, because the edge has a free end and encloses nothing, so the faces are those of a single point, which leaves the plane in one piece. Then $V-E+F=V-(V-1)+1=2$.

If the graph has a cycle, take an edge $e$ on it. The cycle is drawn as a closed curve without self-crossings, which separates the plane into an inside and an outside, so the faces on the two sides of $e$ are different. Deleting $e$ merges those two faces into one and keeps the graph connected ({{ref:thm-spanning}}). The new drawing has $V$ vertices, $E-1$ edges and $F-1$ faces, and $V-(E-1)+(F-1)=V-E+F$, which is $2$ by induction. $\square$

The proof used the Jordan curve theorem: a closed curve without self-crossings has an inside and an outside. It is believable at a glance and hard to prove, and we use it without proof.

{{item:c-faces}}

### Polyhedra

The vertices and edges of a convex polyhedron form a planar graph. Look at the polyhedron through one of its faces from a point just outside it: the rest of the surface appears inside that face without crossings. The faces of this drawing are the faces of the polyhedron, the face you looked through becoming the outer face. So every convex polyhedron has
$$V-E+F=2.$$
At every vertex of a polyhedron at least three edges meet, and every face has at least three sides, so by {{ref:thm-handshake}} and {{ref:lem-facesum}}
$$2E\ge3V,\qquad 2E\ge3F.$$
Most polyhedron problems are solved by these three relations together with a count of incidences: the number of (vertex, face) pairs, or (edge, face) pairs, counted once from each side.

{{item:ex-amc23b}}

{{item:ex-aime93}}

### How many edges a planar graph can have

:::theorem thm-planarbound | Edges of a planar graph | 3V-6 bound; 2V-4 bound; planar edge bound
A planar graph with $V\ge3$ vertices has at most $3V-6$ edges, and at most $2V-4$ if it has no triangle.
:::

__Proof.__ Two vertices on the boundary of a common face can be joined by a new edge drawn inside that face, so the graph stays planar. If the graph is disconnected, join two components this way, through the face they share, until it is connected; this only increases the number of edges. So assume the graph is connected and drawn. If it is a tree, it has $V-1$ edges, which is at most $2V-4\le3V-6$ when $V\ge3$.

Otherwise every face has length at least $3$. The boundary of a face is traced by a closed walk; length $1$ would need a loop, and a face of length $2$ bounded by a walk $u,v,u$ occurs only when the graph is a single edge. By {{ref:lem-facesum}}, $3F\le2E$, and by {{ref:thm-eulerf}}
$$2=V-E+F\le V-E+\tfrac23E,$$
so $E\le3V-6$. If there is no triangle, a face of length $3$ would be bounded by a closed walk of length $3$, which in a simple graph is a triangle; so every face has length at least $4$, $4F\le2E$, and the same computation gives $E\le2V-4$. $\square$

:::corollary cor-k5 | Two nonplanar graphs | ; K5 is not planar; K3,3 is not planar; three utilities problem
The complete graph $K_5$ and the complete bipartite graph $K_{3,3}$ are not planar.
:::

__Proof.__ $K_5$ has $5$ vertices and $10>3\cdot5-6=9$ edges. $K_{3,3}$ is bipartite, so it has no triangle ({{ref:thm-bip}}), and it has $6$ vertices and $9>2\cdot6-4=8$ edges. $\square$

Three houses cannot each be joined to three utilities by nine lines that do not cross. Each bound uses only the number of edges, so a planar graph is always sparse: on average its vertices have degree less than $6$.

{{item:c-maxe}}

### Practice

{{item:p-hmmtnov17}}

{{item:p-aime04}}

{{item:p-aime88}}

{{item:p-deg5}}`
    },
    "C2.11.6": {
      body: String.raw`Section C2.5.3 counted walks on a graph step by step, and Section C2.6.6 packed the step into a matrix. For a graph, the matrix has its own name.

:::definition def-adj | Adjacency matrix | adjacency matrix
The __adjacency matrix__ of a graph with vertices $v_1,\dots,v_n$ is the $n\times n$ matrix $A$ with $A_{ij}=1$ if $v_iv_j$ is an edge and $A_{ij}=0$ otherwise.
:::

$A$ is symmetric, its diagonal is zero, and its row sums are the degrees.

:::theorem thm-adjwalks | Powers count walks | ; walks and matrix powers; powers of the adjacency matrix
For every $k\ge0$, the entry $(A^k)_{ij}$ is the number of walks of length $k$ from $v_i$ to $v_j$.
:::

__Proof.__ $A$ is the transfer matrix (C2.6.6) of the state graph whose states are the vertices, with one arrow each way along every edge, so this is the transfer-matrix theorem. Directly: a walk of length $k+1$ to $v_j$ is a walk of length $k$ to some neighbor $v_l$ of $v_j$, followed by the edge $v_lv_j$, so the counts satisfy $(A^{k+1})_{ij}=\sum_l(A^k)_{il}A_{lj}$, which is the rule for multiplying matrices. $\square$

{{item:c-k4}}

The diagonal entries count closed walks, and the short ones see the structure of the graph.

:::corollary cor-trace | Traces count edges and triangles | ; trace of A squared; trace of A cubed; counting triangles
$(A^2)_{ii}=\deg v_i$, so $\operatorname{tr}A^2=2|E|$. $(A^3)_{ii}$ is twice the number of triangles containing $v_i$, so $\operatorname{tr}A^3$ is six times the number of triangles.
:::

__Proof.__ A closed walk of length $2$ from $v_i$ goes to a neighbor and back, one for each neighbor. A closed walk of length $3$ from $v_i$ is $v_i,x,y,v_i$ with $x$ and $y$ distinct neighbors of $v_i$ that are adjacent to each other: a triangle through $v_i$, traversed in one of its two directions. Summing over $i$, each triangle is counted at each of its $3$ vertices in $2$ directions. $\square$

{{item:c-octa3}}

:::theorem thm-oddclosed | Bipartite graphs and closed walks | ; no odd closed walks; diagonal of odd powers
A graph is bipartite if and only if it has no closed walk of odd length, that is, $(A^k)_{ii}=0$ for every $i$ and every odd $k$.
:::

__Proof.__ In a bipartite graph every step changes sides, so a walk returns to its side only after an even number of steps. Conversely, a graph that is not bipartite has an odd cycle ({{ref:thm-bip}}), which is an odd closed walk. $\square$

### Three ways to count walks

1. __A table__, one column for each step, as in Section C2.5.3. It is the matrix product computed one row at a time, and on a small graph it is the fastest by hand.
2. __Merging by symmetry__ (C2.6.2). On the cube, for instance, every vertex at the same distance from the start has the same count, so four classes replace eight vertices.
3. __Algebra with $A$__, when $A$ has a pattern.

Here is the third way for the complete graph $K_n$. Its adjacency matrix is $A=J-I$, where $J$ is the matrix of all $1$s. Since $J^2=nJ$, every power is $J^m=n^{m-1}J$ for $m\ge1$, and $J$ commutes with $I$, so the binomial theorem gives
$$\begin{aligned}(J-I)^k&=(-1)^kI+\sum_{m=1}^{k}\binom km n^{m-1}(-1)^{k-m}J\\&=(-1)^kI+\frac{(n-1)^k-(-1)^k}{n}J.\end{aligned}$$
So in $K_n$ the number of closed walks of length $k$ from a vertex, and of walks of length $k$ between two different vertices, are
$$\frac{(n-1)^k+(n-1)(-1)^k}{n},\qquad\frac{(n-1)^k-(-1)^k}{n}.$$
A closed walk of length $k$ in $K_n$ is the same as a coloring of a ring of $k$ positions with $n$ colors, neighbors different, and indeed $n$ times the first count is the ring formula (C2.5.2).

{{item:ex-smt11}}

{{item:ex-hmmt06}}

### Practice

{{item:p-k4closed}}

{{item:p-hmmt11}}

{{item:p-octa}}`
    },
    "C2.11.7": {
      body: String.raw`Section C2.11.2 showed that an Euler trail forces conditions on the degrees. Now the converse.

:::theorem thm-euler | Euler's theorem | Euler's theorem; existence of an Euler circuit; existence of an Euler trail
Let $G$ be a graph or multigraph whose edges all lie in one component. Then $G$ has an Euler circuit if and only if every vertex has even degree, and $G$ has an Euler trail from $u$ to a different vertex $v$ if and only if $u$ and $v$ are the only vertices of odd degree.
:::

__Proof.__ The conditions are necessary by {{ref:thm-eulernec}}. Suppose every degree is even.

__A closed trail.__ Start at a vertex $w$ that has an edge and walk along unused edges, never reusing one, for as long as possible. The walk can only get stuck at $w$. Each time it enters a vertex $x\ne w$, it has used an odd number of the edges at $x$ (two for each earlier pass through $x$, plus the edge just used), and the degree of $x$ is even, so an unused edge remains. So the walk ends at $w$, as a closed trail $C$.

__Splicing.__ If $C$ uses every edge, it is an Euler circuit. If not, some unused edge has an end on $C$: an unused edge and the vertices of $C$ lie in one component, and a path from $C$ to that edge leaves $C$, at its last vertex on $C$, along an edge that $C$ does not use. Call that vertex $u$. Deleting the edges of $C$ removes an even number of edges at each vertex, so in the unused edges every degree is still even, and the first step, started at $u$, gives a closed trail $C'$ of unused edges through $u$. Follow $C$ until it first reaches $u$, go around $C'$, and finish $C$ ({{ref:fig:splice}}): this is a closed trail longer than $C$. Repeating, the trails grow until one uses every edge.

__Two odd vertices.__ If exactly $u$ and $v$ have odd degree, add a new vertex $z$ joined to both. Every degree is now even, so there is an Euler circuit; it passes through $z$ once, along $uz$ and $zv$. Removing $z$ from it leaves an Euler trail of $G$ from $v$ to $u$, which reversed runs from $u$ to $v$. $\square$

{{fig:splice}}

{{item:c-k6}}

{{item:ex-aime98}}

:::corollary cor-strokes | The fewest trails | ; covering edges by trails; number of pencil strokes
If a connected graph has $2k$ vertices of odd degree, $k\ge1$, its edges can be split into $k$ trails, and not into fewer.
:::

__Proof.__ Not fewer: in a set of trails that use every edge once, a vertex where no trail starts or ends has even degree, as in the proof of {{ref:thm-eulernec}}. So each of the $2k$ odd vertices is an end of some trail, and $k-1$ trails have only $2k-2$ ends.

Enough: add a new vertex $z$ joined to all $2k$ odd vertices. Every degree is now even ($z$ has degree $2k$), so there is an Euler circuit, which passes through $z$ exactly $k$ times. Deleting $z$ cuts it into $k$ trails, each running from one odd vertex to another, and together they use every edge of $G$. $\square$

### Ruling out a Hamilton path

There is no degree test for Hamilton paths. The cube has every degree equal to $3$, so it has no Euler trail at all, yet it has a Hamilton cycle. To show that a Hamilton path exists, exhibit one; to show that none exists, find an obstruction. The two that contests use most are a count of colors and a count of pieces.

:::lemma lem-hamimb | Color count for Hamilton paths | ; bipartite imbalance; color count for Hamilton paths
Let $G$ be bipartite with sides $X$ and $Y$. A Hamilton cycle requires $|X|=|Y|$. A Hamilton path requires $\bigl||X|-|Y|\bigr|\le1$; if $|X|=|Y|+1$ it starts and ends in $X$, and if $|X|=|Y|$ it starts and ends on different sides.
:::

__Proof.__ A path alternates sides, so its vertices in order lie in $X,Y,X,Y,\dots$ or $Y,X,Y,X,\dots$. A path through all $|X|+|Y|$ vertices therefore takes equally many from each side, or one more from the side where it starts and ends. A Hamilton cycle is a Hamilton path whose ends are adjacent, so they lie on different sides, and $|X|=|Y|$. $\square$

:::lemma lem-hamcut | Piece count for Hamilton paths | ; deleting vertices; toughness obstruction
If deleting some $k$ vertices of $G$ leaves more than $k$ components, $G$ has no Hamilton cycle. If it leaves more than $k+1$, $G$ has no Hamilton path.
:::

__Proof.__ Deleting $k$ vertices from a Hamilton cycle leaves at most $k$ arcs, and from a Hamilton path at most $k+1$ pieces. Each piece is a path, so it lies inside one component of what remains, and together the pieces contain every remaining vertex. So every component contains a piece, and there are no more components than pieces. $\square$

{{item:c-3x3}}

{{item:ex-amc15}}

Neither lemma is a test: a graph can pass both and still have no Hamilton path. They are obstructions, and when they do not apply, the next step is to search for a path.

### Practice

{{item:p-strokes}}

{{item:p-pumac12}}

{{item:p-hmmt07}}`
    },
    "C2.11.8": {
      body: String.raw`Record every game of a round robin as an arrow from the winner to the loser.

:::definition def-tour | Tournament and score | ; tournament; round robin; score sequence
A __tournament__ on $n$ players records a round robin without draws: between every two players there is one arrow, from the winner of their game to the loser. The __score__ $s_v$ of a player $v$ is the number of games $v$ won, the number of arrows out of $v$.
:::

:::theorem thm-scores | Scores of a tournament | ; sum of scores; score conditions; Landau's condition
In a tournament on $n$ players the scores add up to $\binom n2$. Any $k$ of the players have scores adding up to at least $\binom k2$.
:::

__Proof.__ Every game has exactly one winner, so the scores count the $\binom n2$ games. Any $k$ players played $\binom k2$ games among themselves, each won by one of them. $\square$

These are the first things to check when a list of scores is proposed. Landau's theorem says that they are also enough: if the scores, listed in increasing order, have every initial $k$ adding up to at least $\binom k2$, with equality for $k=n$, some tournament has those scores. Contest problems usually ask for an explicit construction instead, and one family does a great deal of work. With $n=2m+1$ players seated around a table, let each beat the $m$ players that follow it clockwise and lose to the $m$ that precede it: every score is $m$. A tournament in which all scores are equal is __regular__.

{{item:c-rr}}

{{item:c-score}}

### Cycles and rankings

A __cyclic triangle__ is a set of three players each of whom beat one of the others: $a$ beat $b$, $b$ beat $c$, $c$ beat $a$. A set of three players that is not cyclic is __transitive__: one of the three beat both others.

:::theorem thm-cyclic | Counting cyclic triangles | ; cyclic triangles in a tournament; transitive triples
A tournament on $n$ players with scores $s_1,\dots,s_n$ has exactly
$$\binom n3-\sum_{i=1}^n\binom{s_i}2$$
cyclic triangles.
:::

__Proof.__ A transitive triple has exactly one player who beat the other two, and a cyclic triangle has none. Player $i$ beat both others in exactly $\binom{s_i}2$ triples, one for each pair of players it beat. So $\sum_i\binom{s_i}2$ counts the transitive triples, and the rest of the $\binom n3$ triples are cyclic. $\square$

{{item:ex-amc16}}

:::theorem thm-transitive | Tournaments without cycles | ; transitive tournament; no cyclic triangle; ranking
For a tournament on $n$ players, the following are equivalent.
1. It has no cyclic triangle.
2. The players can be ranked so that each beat every player below it.
3. The scores are $0,1,\dots,n-1$.

There are $n!$ such tournaments on $n$ labeled players.
:::

__Proof.__ From 1 to 2: let $v$ have the largest score. If some $u$ beat $v$, then $u$ also beat every player $w$ that $v$ beat, since otherwise $u,v,w$ would be cyclic; so $s_u\ge s_v+1$, which is impossible. So $v$ beat everyone; rank $v$ first and continue with the other $n-1$ players by induction. From 2 to 3: the player ranked $j$-th from the bottom beat exactly $j-1$ players. From 3 to 1: by {{ref:thm-cyclic}} and the hockey-stick identity (C2.3), the number of cyclic triangles is $\binom n3-\sum_{j=0}^{n-1}\binom j2=0$. A ranking determines the tournament and the tournament determines the ranking, which gives $n!$. $\square$

Any tournament, cyclic triangles or not, can be ranked in a weaker sense.

:::theorem thm-redei | Every tournament has a Hamilton path | Rédei's theorem; Hamilton path in a tournament; ranking by results
The players of every tournament can be listed $p_1,p_2,\dots,p_n$ so that each $p_i$ beat $p_{i+1}$.
:::

__Proof.__ By induction on $n$. List all players but $v$ as $p_1,\dots,p_{n-1}$ with each beating the next. If $v$ beat $p_1$, put $v$ first. Otherwise $p_1$ beat $v$. If $p_{n-1}$ beat $v$, put $v$ last. Otherwise $v$ beat $p_{n-1}$, and as $i$ runs from $1$ to $n-1$ the result of $p_i$ against $v$ changes from a win to a loss; at the first change, $p_i$ beat $v$ and $v$ beat $p_{i+1}$, and $v$ goes between them. $\square$

{{item:ex-aime85}}

### Knockout tournaments

In a knockout tournament every game eliminates exactly one player, and every player except the champion is eliminated once. So there are exactly $n-1$ games, however the byes are arranged. The bracket is a rooted tree ({{ref:def-tree}}): the leaves are the players, every other vertex is a game, its children are the games or players that supply its two players, and the root is the final. Questions about who meets whom become questions about this tree, or, when the pairings are random, about symmetry and linearity (C2.10.1).

{{item:ex-hmmt21}}

### Practice

{{item:p-amc03}}

{{item:p-pumac16}}

{{item:p-ahsme88}}

{{item:p-amc12b}}

{{item:p-amc15}}

{{item:p-amc23}}

{{item:p-cmimc17}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A graph records which pairs are related, and the handshake lemma ({{ref:thm-handshake}}) makes the number of odd-degree vertices even; a graph is reconstructed from its extreme degrees, and a crowded one is seen through its complement. Walks, trails, paths and cycles ({{ref:def-walk}}) give components and distances, found layer by layer ({{ref:def-conn}}). A tree has $n-1$ edges, and a graph with $c$ components has at least $n-c$, with equality exactly when it has no cycle ({{ref:thm-forest}}); every connected graph has a spanning tree ({{ref:thm-spanning}}). A graph is bipartite exactly when it has no odd cycle ({{ref:thm-bip}}), its sides found by the parity of the distance, and color counts obstruct matchings and Hamilton paths ({{ref:lem-match}}, {{ref:lem-hamimb}}). Euler's formula $V-E+F=2$ ({{ref:thm-eulerf}}) with $2E\ge3F$ bounds a planar graph by $E\le3V-6$, and by $E\le2V-4$ without triangles ({{ref:thm-planarbound}}), so $K_5$ and $K_{3,3}$ are not planar. Powers of the adjacency matrix count walks ({{ref:thm-adjwalks}}), and their traces count edges and triangles ({{ref:cor-trace}}). An Euler circuit exists exactly when every degree is even and the edges are connected ({{ref:thm-euler}}); Hamilton paths have obstructions, not a test. In a tournament the scores add up to $\binom n2$ ({{ref:thm-scores}}), the cyclic triangles number $\binom n3-\sum\binom{s_i}2$ ({{ref:thm-cyclic}}), and a knockout has $n-1$ games.

### Signals to look for

- Who knows, meets or plays whom: a graph; add the degrees and check the parity.
- A list of degrees: start from the largest and the smallest; a crowded graph, pass to the complement.
- "Connected", "every town reachable", "fewest roads": a tree has $n-1$ edges, and $c$ components need at least $n-c$.
- A grid, a cube or a board with moves to a neighbor: color by parity, and compare the two colors before looking for a matching or a Hamilton path.
- "Without lifting the pencil", "every road once": Euler's theorem, once the edges are known to be connected. "Every room once": a Hamilton question, which has no degree test.
- Faces, edges and vertices of a polyhedron: Euler's formula and counts of incidences. $E\le3V-6$ is for simple graphs, $E\le2V-4$ for graphs without triangles.
- Walks of a given length: a table, merged states or powers of the adjacency matrix; a cycle of length $k$ is $2k$ closed walks.
- A round robin: the scores add up to $\binom n2$ and any $k$ of them to at least $\binom k2$, but a correct sum alone does not make a list possible. A knockout: $n-1$ games.

### Where this goes next

Chapter C2.12 mixes these tools with the rest of the volume in problems that carry no label. Volume III proves Hall's theorem, the converse of {{ref:lem-match}} (C3.8.2), and goes on to Prüfer codes for trees (C3.8.3), the number of edges that forces a triangle, the Ramsey number $R(3,3)=6$ and coloring by deletion and contraction (C3.8.4).

### Reference cards

- [[handshake-lemma]] The degrees add up to twice the number of edges.
- [[eulerian-paths]] When a graph has a trail through every edge once.
- [[tree-basics]] A tree on $n$ vertices has $n-1$ edges and one path between any two vertices.
- [[graph-coloring]] Coloring a graph, bipartite graphs and bounds on the colors needed.
- [[eulers-polyhedron-formula]] $V-E+F=2$ for connected planar graphs.
- [[round-robin-tournaments]] Tournaments, wins and score sequences.
- [[coloring-arguments]] A two-coloring that rules out a tour or a matching.`
  },
  items: {
    "open-shake": {
      kind: "checkpoint",
      q: String.raw`Eight people meet, and each shakes hands with exactly three of the others. How many handshakes take place?`,
      answer: "12",
      solution: String.raw`Each person counts their own handshakes: $8\cdot3=24$ ({{ref:fig:open-shake}}). Every handshake was counted twice, once by each of its two people, so there are $12$.

{{fig:open-shake}}`
    },
    "c-edges": {
      kind: "checkpoint",
      q: String.raw`A graph has nine vertices of degree $4$ and three vertices of degree $2$, and no others. How many edges does it have?`,
      answer: "21",
      solution: String.raw`By {{ref:thm-handshake}}, $2|E|=9\cdot4+3\cdot2=42$, so $|E|=21$.`
    },
    "ex-gim25": {
      kind: "example", slug: "2025-girls-in-math-at-yale-individual-3",
      title: "Friends from the degrees",
      solution: String.raw`__The degrees.__ In the friendship graph, persons $1$ to $8$ have degrees $1,1,3,2,5,3,7,4$. Their sum is $26$, so there are $13$ friendships ({{ref:thm-handshake}}), which at least is possible.

__The extremes.__ Person $7$ has $7$ friends, so is friends with everyone. Persons $1$ and $2$ have only one friend each, and it is person $7$. Person $5$ has $5$ friends, none of them $1$ or $2$, so is friends with all of $3,4,6,7,8$. Person $4$ has two friends, now found: $5$ and $7$.

__The rest.__ Person $8$ has $7$ and $5$ and needs two more friends. Persons $1$, $2$ and $4$ have no room left, so the two are $3$ and $6$. Now $3$ has the friends $5$, $7$, $8$ and $6$ has $5$, $7$, $8$, three each, as required, and the graph is forced.

Person $3$'s friends are $5$, $7$ and $8$, with sum $20$.`
    },
    "ex-amc12a": {
      kind: "example", slug: "2012-amc-10a-23",
      title: "Everyone with the same number of friends",
      solution: String.raw`__The model.__ We count graphs on six labeled vertices in which every vertex has the same degree $d$ ({{ref:fig:ex-amc12a}}). "Some, but not all" rules out $d=0$ and $d=5$, so $1\le d\le4$.

__Complements.__ A graph is $d$-regular exactly when its complement is $(5-d)$-regular, and complementing is a bijection. So the $4$-regular graphs are as many as the $1$-regular ones, and the $3$-regular as the $2$-regular.

__$d=1$.__ The friendships pair the six people off: $5\cdot3\cdot1=15$ ways.

__$d=2$.__ A $2$-regular graph splits into cycles: start anywhere and keep walking, and with every degree $2$ the walk must close up. Six vertices give either one $6$-cycle or two triangles. Arranging six labeled vertices in a cycle, up to rotation and reflection, can be done in $\frac{5!}2=60$ ways; splitting them into two triangles in $\frac12\binom63=10$. So there are $70$.

__Total.__ $2(15+70)=170$: (B).

{{fig:ex-amc12a}}`
    },
    "c-comp": {
      kind: "checkpoint",
      q: String.raw`A graph on $10$ vertices has $17$ edges. How many edges does its complement have?`,
      answer: "28",
      solution: String.raw`The graph and its complement together contain every one of the $\binom{10}2=45$ pairs exactly once, so the complement has $45-17=28$ edges.`
    },
    "p-bmt19": {
      kind: "practice", slug: "2019-bmt-discrete-math-3",
      answer: "75", prompt: "Enter the number of hugs.",
      solution: String.raw`In the friendship graph, $15$ vertices each have degree $10$. By {{ref:thm-handshake}} there are $\frac{15\cdot10}2=75$ edges, one hug for each.`
    },
    "p-amc26": {
      kind: "practice", slug: "2026-amc-10a-13",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`All $119+112=231$ handshakes together are every pair of the $n$ people, so $\binom n2=231$ and $n=22$. If the clubs have $a$ and $b$ members, the handshakes between clubs number $ab=112$, with $a+b=22$. So $a$ and $b$ are the roots of $x^2-22x+112=0$, which are $14$ and $8$. The difference is $6$: (C).`
    },
    "p-cmimc20": {
      kind: "practice", slug: "2020-cmimc-combinatorics-and-computer-science-1",
      answer: "2", prompt: "Enter the number of games.",
      solution: String.raw`Start from the extremes ({{ref:fig:p-cmimc20}}). Daniel played $4$ games, so played everyone. Albert played only one game, which is his game against Daniel. Clara played $3$ games, none against Albert, so she played Daniel, Bassim and Eugene. Bassim's two games are now found (Daniel and Clara). So Eugene played Daniel and Clara and no one else: $2$ games.

{{fig:p-cmimc20}}`
    },
    "p-ahsme78h": {
      kind: "practice", slug: "1978-ahsme-16",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Some two people $P$ and $Q$ did not shake hands. Neither of them shook hands with everyone, so at most $N-2$ people did. If $P$ and $Q$ are the only pair that did not shake hands, the other $N-2$ people shook hands with everyone. The maximum is $N-2$, which is none of the listed values when $N>3$: (E).`
    },
    "p-amc09": {
      kind: "practice", slug: "2009-amc-12b-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each edge $V_iV_j$ of $Q$ is cut twice, once by $P_i$ near $V_i$ and once by $P_j$ near $V_j$, and its middle part survives as an edge of $R$: $100$ edges. The plane $P_k$ cuts the $\deg V_k$ edges at $V_k$, and the cut face is a polygon with $\deg V_k$ sides, all new edges of $R$. By {{ref:thm-handshake}} these number $\sum_k\deg V_k=2\cdot100=200$. So $R$ has $300$ edges: (C).`
    },
    "p-hmmt00": {
      kind: "practice", slug: "2000-hmmt-february-advanced-topics-8",
      answer: "4", prompt: "Enter the number of graphs.",
      solution: String.raw`Pass to the complement: each vertex is joined to $6$ of the other $8$, so in the complement each vertex has degree $2$ ({{ref:fig:p-hmmt00}}). Two graphs are isomorphic exactly when their complements are, so we count $2$-regular graphs on $9$ vertices up to isomorphism. A $2$-regular graph is a set of disjoint cycles (walk from any vertex; with every degree $2$ the walk closes up), each of length at least $3$, and two of them are isomorphic exactly when they have the same cycle lengths. The lengths are a partition of $9$ into parts at least $3$: $9$, $6+3$, $5+4$, $3+3+3$. There are $4$.

{{fig:p-hmmt00}}`
    },
    "c-dist": {
      kind: "checkpoint",
      q: String.raw`The vertices of a graph are $1,2,\dots,12$, and $i$ and $j$ are adjacent when $|i-j|$ is $3$ or $5$. What is the distance from $1$ to $12$?`,
      answer: "3",
      solution: String.raw`The walk $1,4,7,12$ has length $3$. Each step changes the vertex by $\pm3$ or $\pm5$, and two steps change it by one of $0,\pm2,\pm6,\pm8,\pm10$, never by $11$. So the distance is $3$.`
    },
    "ex-amc23": {
      kind: "example", slug: "2023-amc-10a-25",
      title: "Distances on an icosahedron",
      solution: String.raw`__Layers.__ Fix a vertex $R$ of the icosahedron. Its $5$ neighbors are at distance $1$. The opposite vertex is joined to the other $5$, and these are at distance $2$, each being a neighbor of a neighbor of $R$. The opposite vertex is at distance $3$. So, besides $R$, there are $5$, $5$ and $1$ vertices at distances $1$, $2$, $3$ ({{ref:fig:icosa}}).

{{fig:icosa}}

__Symmetry.__ Exchanging $Q$ and $S$ does not change the probabilities, so $P(d(Q,R)>d(R,S))=P(d(Q,R)<d(R,S))$, and each is $\frac{1-p}2$, where $p$ is the probability of a tie.

__Ties.__ $Q$ and $S$ are two distinct vertices among the $11$ others, $11\cdot10=110$ ordered choices. They tie when both are among the $5$ at distance $1$ or both among the $5$ at distance $2$: $5\cdot4+5\cdot4=40$ choices. So $p=\frac{40}{110}=\frac4{11}$, and the answer is $\frac12\cdot\frac7{11}=\frac7{22}$: (A).`
    },
    "ex-amc13": {
      kind: "example", slug: "2013-amc-12b-12",
      title: "Routes that use every road",
      solution: String.raw`__The degrees.__ $A$ has roads to $B$, $D$, $E$; $B$ to $A$, $C$, $D$; $C$ to $B$, $D$; $D$ to $A$, $B$, $C$, $E$; $E$ to $A$, $D$. Only $A$ and $B$ have odd degree, which by {{ref:thm-eulernec}} is consistent with a route from $A$ to $B$.

__A smaller picture.__ A route that enters $C$ must leave it along the other road at $C$, so the roads $BC$ and $CD$ act as one road from $B$ to $D$; likewise $AE$ and $ED$ act as one road from $A$ to $D$. The routes are the Euler trails from $A$ to $B$ in the multigraph with one road $AB$, two roads between $A$ and $D$, and two between $B$ and $D$.

__Count.__ If the route starts along $AB$, it continues $B\to D\to A\to D\to B$, choosing which $BD$ road to use first and which $AD$ road to use first: $2\cdot2=4$. If it starts along one of the two $AD$ roads, at $D$ it either returns to $A$ along the other $AD$ road, then takes $AB$, then $B\to D\to B$ in $2$ orders ($2$ routes); or it goes to $B$ along one of two roads and then finishes $B\to A\to D\to B$ or $B\to D\to A\to B$ ($2\cdot2=4$ routes). That is $2\cdot(2+4)=12$.

The total is $4+12=16$: (D).`
    },
    "c-odd": {
      kind: "checkpoint",
      q: String.raw`A connected graph has eight vertices, with degrees $2,2,3,3,4,4,5,5$. What can be said about tracing its edges?`,
      choices: ["It has an Euler circuit", "It has an Euler trail but no Euler circuit", "It has no Euler trail", "There is not enough information"],
      answer: "C",
      solution: String.raw`Four vertices have odd degree, while an Euler trail allows at most two ({{ref:thm-eulernec}}). So it has no Euler trail.`
    },
    "p-cmimc21": {
      kind: "practice", slug: "2021-cmimc-combinatorics-and-computer-science-division-2-2",
      answer: "18",
      solution: String.raw`Draw the types $A$, $B$, $C$ as vertices and each function $f_{X,Y}$ as an arrow from $X$ to $Y$. Between any two vertices there are two arrows, one in each direction. An order in which all six functions can be composed is a walk that follows the arrows and uses each arrow exactly once: an Euler trail in which every edge has a direction.

__The first arrow.__ Renaming the types turns any arrow into any other, so each of the $6$ first arrows starts the same number of walks. Let the first be $A\to B$. The arrows left are $B\to A$, $B\to C$, $C\to A$, $C\to B$ and $A\to C$.

- $B\to A$ next: then $A\to C$ is forced. $C\to A$ would end the walk with two arrows unused, so $C\to B$, $B\to C$, $C\to A$ follow. One walk.
- $B\to C\to A$ next: then $A\to C$, $C\to B$, $B\to A$ are forced. One walk.
- $B\to C\to B$ next: then $B\to A$, $A\to C$, $C\to A$ are forced. One walk.

So there are $3$ walks for each first arrow, and $6\cdot3=\boxed{18}$ orders. Every one of them ends at the type where it began, as the degrees require: each vertex has as many arrows in as out.`
    },
    "p-hmmt22": {
      kind: "practice", slug: "2022-hmmt-november-general-5",
      answer: "257", prompt: "Enter the number of ways.",
      solution: String.raw`Pair each room with the room opposite it: $10$ with $20$, $11$ with $1$, and so on, giving ten pairs that we place in order $0,1,\dots,9$ around the circle (pair $j$ is $\{10+j,j\}$, pair $0$ being $\{10,20\}$) ({{ref:fig:p-hmmt22}}). A clockwise step moves to the next pair, and a move across the center stays in the same pair.

One route goes straight across, from $10$ to $20$. Any other route starts with the step to $11$ and must come back to pair $0$, which it can reach only by a clockwise step from pair $9$. It passes the pairs $1,2,\dots,9$ in order, crossing within each pair or not: it cannot go around a second time, because the only way back into pair $0$ that avoids $10$ is to arrive at $20$, which ends the route. Going clockwise from $19$ leads to $20$, and from $9$ leads back to $10$, which is forbidden. So the route must be in room $19$ at pair $9$: it started on the side of $10,11,\dots,19$ and must cross an even number of times among the $9$ pairs. That is $2^8=256$ choices.

The total is $1+256=257$.

{{fig:p-hmmt22}}`
    },
    "p-ahsme57": {
      kind: "practice", slug: "1957-ahsme-17",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The cube has $8$ vertices ({{ref:fig:p-ahsme57}}). Before it reaches a vertex a second time, the fly arrives only at new vertices, at most $7$ of them, and then makes one more move: at most $8$ edges, $24$ inches. A Hamilton cycle ({{ref:def-ham}}) attains this: with vertices labeled by three bits, $000,001,011,010,110,111,101,100$ and back to $000$. So the answer is $24$ inches: (A).

{{fig:p-ahsme57}}`
    },
    "c-forest": {
      kind: "checkpoint",
      q: String.raw`A forest has $20$ vertices and $14$ edges. How many components does it have?`,
      answer: "6",
      solution: String.raw`By {{ref:thm-forest}} a graph with no cycle has exactly $n-c$ edges, so $14=20-c$ and $c=6$.`
    },
    "c-span": {
      kind: "checkpoint",
      q: String.raw`A connected network has $12$ towns and $20$ roads. What is the largest number of roads that can be closed with every town still reachable from every other?`,
      answer: "9",
      solution: String.raw`The open roads must form a connected graph on the $12$ towns, so at least $11$ remain ({{ref:thm-forest}}), and a spanning tree keeps exactly $11$ ({{ref:thm-spanning}}). So $20-11=9$ roads can be closed.`
    },
    "ex-pumac22": {
      kind: "example", slug: "2022-pumac-division-a-combinatorics-1",
      title: "Roads with given degrees",
      solution: String.raw`__It is a tree.__ The degrees are $3,3,3$ for the cities and $1$ five times for the villages, so there are $\frac{9+5}2=7$ roads on $8$ settlements, and the network is connected. By {{ref:cor-treechar}} it is a tree.

__The cities.__ Delete the villages, which are leaves. What remains is a tree on the three cities, so a path: one city is in the middle, joined to the other two ({{ref:fig:roads}}). (A triangle of cities would be a cycle.)

{{fig:roads}}

__Count.__ Choose the middle city: $3$ ways. It has degree $3$, with two roads to cities, so it has one village: $5$ ways. Each end city has one road to a city and needs two villages, so split the remaining $4$ villages into a pair for each end city: $\binom42=6$ ways. The total is $3\cdot5\cdot6=90$.`
    },
    "ex-bmt18": {
      kind: "example", slug: "2018-bmt-discrete-math-5",
      title: "A game that ends at a tree",
      solution: String.raw`__The number of safe moves is fixed.__ While the graph has a cycle, deleting an edge of the cycle keeps it connected, so a safe move exists. When it is a tree, every deletion disconnects it. Each safe move deletes one edge from a connected graph and leaves it connected, so the safe moves stop exactly when a connected graph with $n-1$ edges, a tree, remains ({{ref:cor-treechar}}). That happens after
$$\binom n2-(n-1)=\frac{(n-1)(n-2)}2$$
safe moves, however the players choose.

__Who wins.__ The player who must move at a tree loses. So Alice wins exactly when the number of safe moves is odd, and she makes the last one. Now $\frac{(n-1)(n-2)}2$ is odd exactly when $(n-1)(n-2)\equiv2\pmod4$, which happens for $n\equiv0$ or $3\pmod4$ (check $n=0,1,2,3$ modulo $4$: the products are $2$, $0$, $0$, $2$).

__Sum.__ For $2\le n\le100$: $4+8+\dots+100=1{,}300$ and $3+7+\dots+99=1{,}275$, so the answer is $2{,}575$.`
    },
    "p-leaves": {
      kind: "practice",
      problem: String.raw`A tree has six vertices of degree $4$, four vertices of degree $3$, and all its other vertices are leaves. How many leaves does it have?`,
      answer: "18", prompt: "Enter the number of leaves.",
      solution: String.raw`Let there be $L$ leaves. The tree has $L+10$ vertices and so $L+9$ edges ({{ref:thm-tree}}). By {{ref:thm-handshake}},
$$L+6\cdot4+4\cdot3=2(L+9),$$
so $L+36=2L+18$ and $L=18$. (Such a tree exists: put the ten vertices of degree $3$ and $4$ on a path and hang the leaves on them.)`
    },
    "p-amc21f": {
      kind: "practice", slug: "2021-fall-amc-12a-16",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Before the last cable, the computers form a disconnected graph whose edges all join an A computer to a B computer. Split the computers into two nonempty groups with no cable between them, and count the A–B pairs that are not connected, which are at least the pairs split between the groups.

If one group has no B computer, it has $a\ge1$ A computers, each missing all $10$ B computers: at least $10$ missing pairs. If one group has no A computer, at least $20$ are missing. Otherwise each group has computers of both brands, and each A computer misses the B computers of the other group, at least one: at least $20$ missing.

So there were at most $200-10=190$ cables before the last one, and $190$ is possible: connect $19$ of the A computers to all $10$ B computers, leaving one A computer alone. The last cable makes $191$: (B).`
    },
    "p-amc26a": {
      kind: "practice", slug: "2026-amc-12a-22",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`A formation is a rooted tree in which each bird has $0$, $1$ or $2$ followers, the two subflocks of a bird with two followers being ordered. Let $f(n)$ be the number of formations of $n$ birds whose leader may have any number of followers. Removing the leader leaves nothing, one formation, or an ordered pair of formations, so
$$\begin{gathered}f(n)=f(n-1)+\sum_{a=1}^{n-2}f(a)f(n-1-a),\\f(1)=1.\end{gathered}$$
This gives the Motzkin numbers of Chapter C2.7: $f(1),\dots,f(6)=1,1,2,4,9,21$. The leader of the flock has exactly two followers, with $7$ birds behind it split into two nonempty subflocks:
$$\begin{aligned}\sum_{a=1}^{6}f(a)f(7-a)&=21+9+8+8+9+21\\&=76.\end{aligned}$$
The answer is (C).`
    },
    "c-bip": {
      kind: "checkpoint",
      q: String.raw`Which of these graphs is not bipartite?`,
      choices: [String.raw`The vertices and edges of a cube`, String.raw`A cycle of length $10$`, String.raw`The grid graph of a $3\times5$ board`, String.raw`$K_4$ with one edge removed`],
      answer: "D",
      solution: String.raw`$K_4$ with one edge removed still contains a triangle, an odd cycle, so by {{ref:thm-bip}} it is not bipartite. The cube and the grid are colored by parity, and a cycle of even length alternates.`
    },
    "c-chrom": {
      kind: "checkpoint",
      q: String.raw`What is the chromatic number of a cycle of length $7$?`,
      answer: "3",
      solution: String.raw`An odd cycle is not bipartite ({{ref:thm-bip}}), so it needs at least $3$ colors ({{ref:fig:c-chrom}}). Color the vertices $1,2,1,2,1,2,3$ in order around the cycle: $3$ colors suffice.

{{fig:c-chrom}}`
    },
    "ex-bmt16": {
      kind: "example", slug: "2016-bmt-discrete-math-7",
      title: "Coloring the divisibility graph",
      solution: String.raw`__A lower bound.__ The numbers $1,2,4,\dots,512$ each divide the next, so they are pairwise adjacent: a clique of $10$ vertices, which needs $10$ colors.

__A coloring.__ Color $n$ by $\Omega(n)$, the number of prime factors of $n$ counted with multiplicity. If $i$ divides $j$ and $i<j$, then $j=i\cdot m$ with $m>1$, so $\Omega(j)=\Omega(i)+\Omega(m)>\Omega(i)$: adjacent vertices get different colors. For $n\le1000$ we have $\Omega(n)\le9$, since $2^{10}>1000$, so the colors are $0,1,\dots,9$.

The lower bound and the coloring agree: the chromatic number is $10$.`
    },
    "ex-hmmt03": {
      kind: "example", slug: "2003-hmmt-february-combinatorics-6",
      title: "Everyone moves one seat",
      solution: String.raw`__Color the room.__ Color the $35$ chairs like a chessboard with the corners black: $18$ black and $17$ white ({{ref:fig:ex-hmmt03}}). The center chair, in row $3$ and column $4$, is white, so the students sit on $18$ black chairs and $16$ white ones.

__The obstruction.__ A move to an adjacent chair changes the color ({{ref:def-bip}}). So the $18$ students now on black chairs must move to $18$ different white chairs. There are only $17$ white chairs, the empty center included. By {{ref:lem-match}} there is no such reassignment, and the number of ways is $0$.

{{fig:ex-hmmt03}}`
    },
    "p-hmmt24": {
      kind: "practice",
      slug: "2024-hmmt-february-combinatorics-6",
      answer: "1/512",
      hints: [String.raw`How is the color at the top edge of a cell related to the color at its bottom edge?`],
      solution: String.raw`The regions are the vertices of a graph, joined when they share an edge, and we ask how often it can be colored with two colors.

__Inside a cell.__ Whichever diagonal is drawn, the top edge and the bottom edge of a cell lie on different triangles. The two triangles share the diagonal, so they have different colors. The same holds for the left and the right edge.

__Along a column.__ If the triangle at the top edge of a cell has color $t$, the one at the bottom edge has the other color. The triangle just below that edge must differ from it, so it has color $t$ again. So all the top triangles of column $j$ have one color $t_j$. In the same way all the left triangles of row $i$ have one color $l_i$.

__The diagonals are forced.__ In the cell of row $i$ and column $j$, the top and left edges lie on the same triangle for one of the two diagonals and on different triangles for the other. So the diagonal is decided by whether $t_j=l_i$. Conversely, any choice of the eight colors $t_1,\dots,t_4,l_1,\dots,l_4$ with the diagonals it forces is a proper coloring.

__Counting.__ There are $2^8$ choices of the eight colors. Two of them give the same diagonals exactly when they agree on every comparison of a $t_j$ with an $l_i$, that is, when they are equal or every color is switched. So $2^7$ of the $2^{16}$ drawings can be colored, and the probability is $\frac{2^7}{2^{16}}=\frac1{512}$.`
    },
    "p-amc11": {
      kind: "practice", slug: "2011-amc-10a-22",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The diagonals of the pentagon are $AC$, $CE$, $EB$, $BD$, $DA$, which form a cycle $A,C,E,B,D$ of length $5$ ({{ref:fig:pentagon}}). So we count proper colorings of a ring of $5$ positions with $6$ colors, and by the formula for a ring (C2.5.2) this is
$$(6-1)^5+(-1)^5(6-1)=3125-5=3120,$$
which is (C).

{{fig:pentagon}}`
    },
    "p-hmmt20": {
      kind: "practice", slug: "2020-hmmt-february-combinatorics-1",
      answer: "8", prompt: "Enter the number of colorings.",
      solution: String.raw`Each vertex must have at least two of its three neighbors in its own color ({{ref:fig:p-hmmt20}}). Suppose both colors are used. The red vertices then form a graph in which every vertex has degree at least $2$, which contains a cycle: walk without stepping straight back until a vertex repeats. The cube is bipartite with no cycle shorter than $4$, so there are at least $4$ red vertices, and likewise at least $4$ blue. So each color has exactly $4$ vertices containing a cycle of length $4$, and a $4$-cycle of the cube is a face. So the red vertices are a face and the blue ones the opposite face, which does work: every vertex has its two neighbors in its own face.

That gives $3\cdot2=6$ colorings, and with the $2$ one-color colorings, $8$.

{{fig:p-hmmt20}}`
    },
    "c-faces": {
      kind: "checkpoint",
      q: String.raw`A connected graph with $10$ vertices and $15$ edges is drawn in the plane without crossings. How many faces does the drawing have, counting the outer face?`,
      answer: "7",
      solution: String.raw`By {{ref:thm-eulerf}}, $F=2-V+E=2-10+15=7$.`
    },
    "ex-amc23b": {
      kind: "example", slug: "2023-amc-10a-18",
      title: "Vertices of a rhombic dodecahedron",
      solution: String.raw`__Edges.__ The $12$ faces each have $4$ edges, and each edge borders two faces ({{ref:lem-facesum}}): $E=\frac{12\cdot4}2=24$.

__Vertices.__ Euler's formula gives $V=2+E-F=2+24-12=14$.

__Degrees.__ If $a$ vertices have degree $3$ and $b$ have degree $4$, then $a+b=14$, and by {{ref:thm-handshake}} $3a+4b=2\cdot24=48$. So $b=6$ and $a=8$: (D). {{ref:fig:rhombic}} shows the eight vertices of degree $3$ and the six of degree $4$.

{{fig:rhombic}}`
    },
    "ex-aime93": {
      kind: "example", slug: "1993-aime-10",
      title: "A polyhedron of triangles and pentagons",
      solution: String.raw`__Incidences.__ Let there be $t$ triangles and $p$ pentagons, $t+p=32$. Counting (edge, face) pairs, $2E=3t+5p$. Every vertex has $T+P$ faces around it, and so $T+P$ edges; call this $d\ge3$. Then $2E=dV$.

__Euler.__ $V-E+32=2$, so $V=E-30$, and $2E=d(E-30)$ gives
$$E=\frac{30d}{d-2}.$$
Also $3t+5p=2E$ with $t+p=32$ gives $p=E-48$ and $t=80-E$, so $48\le E\le80$. The values $d=3,4,5$ give $E=90,60,50$, and $d\ge6$ gives $E\le45$. Only $E=60$ and $E=50$ fit.

__Integer counts.__ Counting (vertex, triangle) pairs, $VT=3t$, and likewise $VP=5p$. For $E=50$: $V=20$, $t=30$, and $T=\frac{90}{20}$ is not an integer. For $E=60$: $V=30$, $t=20$, $p=12$, $T=\frac{60}{30}=2$ and $P=\frac{60}{30}=2$. So $100P+10T+V=250$.`
    },
    "p-aime04": {
      kind: "practice", slug: "2004-aime-i-3",
      answer: "241", prompt: "Enter the number of space diagonals.",
      solution: String.raw`Of the $\binom{26}2=325$ segments joining two vertices, $60$ are edges, and the face diagonals are the $2$ diagonals of each quadrilateral (triangles have none): $24$. Two vertices of a convex polyhedron that share a face are joined by an edge or a diagonal of that face. So there are $325-60-24=241$ space diagonals.`
    },
    "p-aime88": {
      kind: "practice", slug: "1988-aime-10",
      answer: "840", prompt: "Enter the number of segments.",
      solution: String.raw`__Count the polyhedron.__ Each vertex lies on exactly one square, and the squares have $12\cdot4=48$ vertices, so $V=48$. The faces have $12\cdot4+8\cdot6+6\cdot8=144$ edges in all, each counted twice, so $E=72$. (Check: $48-72+26=2$.)

__Segments on the surface.__ Two vertices on a common face are joined by an edge or a face diagonal. The diagonals number $2$ in a square, $9$ in a hexagon and $20$ in an octagon. So
$$\begin{aligned}&\binom{48}2-72-12\cdot2-8\cdot9-6\cdot20\\&\qquad=1{,}128-288=840.\end{aligned}$$
The other segments lie in the interior, since the polyhedron is convex.`
    },
    "p-hmmtnov17": {
      kind: "practice", slug: "2017-hmmt-november-general-7",
      answer: "974", prompt: "Enter the number of faces.",
      solution: String.raw`Cutting off every vertex of a polyhedron with $(V,E,F)$ keeps the old faces and adds one face for each vertex: $F'=F+V$. Each old edge keeps its middle part, and the new face at a vertex $v$ has $\deg v$ new edges, so $E'=E+\sum\deg v=3E$ by {{ref:thm-handshake}}. Each old edge carries two new vertices, so $V'=2E$. From the cube, $(V,E,F)$ goes
$$\begin{gathered}(8,12,6)\to(24,36,14)\to(72,108,38)\\\to(216,324,110)\to(648,972,326),\end{gathered}$$
and after the fifth step $F=326+648=974$. Each step satisfies $V-E+F=2$, a check on the bookkeeping.`
    },
    "p-deg5": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that every planar graph has a vertex of degree at most $5$.`,
      solution: String.raw`With $V\le2$ vertices every degree is at most $1$. For $V\ge3$, {{ref:thm-planarbound}} gives $E\le3V-6$, so by {{ref:thm-handshake}} the average degree is
$$\frac{2E}V\le\frac{6V-12}V<6.$$
Some vertex has degree at most the average, which is less than $6$, so at most $5$. $\square$`
    },
    "c-maxe": {
      kind: "checkpoint",
      q: String.raw`What is the largest number of edges in a planar graph with $10$ vertices?`,
      answer: "24",
      solution: String.raw`By {{ref:thm-planarbound}} there are at most $3\cdot10-6=24$. A triangulation attains it: start from a triangle and repeatedly add a vertex inside a triangular face joined to its three corners, which adds $1$ vertex and $3$ edges each time; with $10$ vertices this gives $3+7\cdot3=24$ edges.`
    },
    "c-k4": {
      kind: "checkpoint",
      q: String.raw`Let $A$ be the adjacency matrix of $K_4$. What is an entry of $A^2$ off the diagonal?`,
      answer: "2",
      solution: String.raw`By {{ref:thm-adjwalks}} the entry counts walks of length $2$ between two different vertices $u$ and $v$: $u,x,v$ with $x$ adjacent to both, which are the other $2$ vertices ({{ref:fig:c-k4}}).

{{fig:c-k4}}`
    },
    "c-octa3": {
      kind: "checkpoint",
      q: String.raw`How many closed walks of length $3$ start and end at a given vertex of the octahedron?`,
      answer: "8",
      solution: String.raw`The vertex lies on $4$ triangular faces, and every triangle of the octahedron's graph is a face (its vertices are three pairwise adjacent vertices, no two opposite) ({{ref:fig:c-octa3}}). By {{ref:cor-trace}} the count is $2\cdot4=8$.

{{fig:c-octa3}}`
    },
    "ex-smt11": {
      kind: "example", slug: "2011-smt-general-9",
      title: "Two ants back home",
      solution: String.raw`__One ant.__ Merge the vertices of the cube by their distance from the start (C2.6.2). From distance $0$ there are $3$ edges to distance $1$; from distance $1$, $1$ back and $2$ on; from distance $2$, $2$ back and $1$ on; from distance $3$, $3$ back. {{ref:fig:cube-layers}} shows the layers. The numbers of walks of each length ending at each distance are

{{fig:cube-layers}}

| steps | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $0$ | $1$ | $0$ | $0$ | $0$ |
| $1$ | $0$ | $3$ | $0$ | $0$ |
| $2$ | $3$ | $0$ | $6$ | $0$ |
| $3$ | $0$ | $21$ | $0$ | $6$ |
| $4$ | $21$ | $0$ | $60$ | $0$ |

So $21$ of the $3^4=81$ equally likely walks of $4$ moves return home: probability $\frac{21}{81}=\frac7{27}$. In matrix language, $(A^4)_{vv}=21$ ({{ref:thm-adjwalks}}).

__Two ants.__ The ants move independently and each is in the same position relative to its own start, so the probability is $\bigl(\frac7{27}\bigr)^2=\frac{49}{729}$.`
    },
    "ex-hmmt06": {
      kind: "example", slug: "2006-hmmt-february-combinatorics-3",
      title: "Stopping on arrival",
      solution: String.raw`__Parity.__ The cube is bipartite and $B$ is opposite $A$, at odd distance $3$, so the moth can reach $B$ only after an odd number of steps ({{ref:thm-oddclosed}}): after $3$ or $5$.

__Three steps.__ The shortest walks change the three coordinates in some order: $3!=6$.

__Five steps.__ Count walks that avoid $B$ for $4$ steps and then step into it. Merge by distance as in {{ref:ex-smt11}} ({{ref:fig:cube-layers}}), but drop the walks that enter distance $3$: the counts at distances $0,1,2$ go $(1,0,0)$, $(0,3,0)$, $(3,0,6)$, $(0,21,0)$, $(21,0,42)$. Each of the $42$ walks of $4$ steps ending at distance $2$ has one step into $B$.

The total is $6+42=48$.`
    },
    "p-k4closed": {
      kind: "practice",
      problem: String.raw`How many closed walks of length $6$ start and end at a given vertex of the complete graph $K_4$?`,
      answer: "183", prompt: "Enter the number of walks.",
      solution: String.raw`By the formula for $K_n$ in this section, with $n=4$ and $k=6$, the count is $\frac{3^6+3\cdot(-1)^6}4=\frac{732}4=183$. As a check by states: let $a_k$ count the closed walks of length $k$, so $3^k-a_k$ walks end elsewhere, each with one step back: $a_{k+1}=3^k-a_k$. From $a_0=1$: $0,3,6,21,60,183$.`
    },
    "p-hmmt11": {
      kind: "practice",
      slug: "2011-hmmt-february-combinatorics-and-geometry-4",
      variable: "n",
      answer: "2^(n-1)",
      solution: String.raw`Only the columns matter. Call them $1$, $2$, $3$. A step to the right goes from column $k$ to column $k+1$, and the other step goes from column $k$ to column $k-1$ and one row up. So Josh walks on the graph $1-2-3$, and the row he is in is decided by the number of steps to the left.

He must climb $n-1$ rows, so he takes $n-1$ steps to the left. He goes from column $1$ to column $2$, so he takes one more step to the right than to the left, which is $n$. The walk has $2n-1$ steps, and every walk of that length from column $1$ to column $2$ has these numbers of steps.

The walk alternates between column $2$ and the outer columns. The first step goes to column $2$. After that, each visit to column $2$ is followed by a choice of column $1$ or $3$ and then a forced return. There are $\frac{2n-2}2=n-1$ such choices, so the number of ways is $2^{n-1}$.`
    },
    "p-octa": {
      kind: "practice",
      problem: String.raw`How many walks of length $4$ go from a vertex of the octahedron to the opposite vertex?`,
      answer: "48", prompt: "Enter the number of walks.",
      solution: String.raw`Merge by distance from the start $v$: the start, the $4$ vertices at distance $1$ (the "equator"), and the opposite vertex ({{ref:fig:p-octa}}). From the start there are $4$ edges to the equator; from each equator vertex, $1$ to the start, $2$ along the equator and $1$ to the opposite vertex; from the opposite vertex, $4$ to the equator. The counts at (start, equator, opposite) go
$$(1,0,0),\ (0,4,0),\ (4,8,4),\ (8,48,8),$$
and after the fourth step the opposite vertex has $48\cdot1=48$.

{{fig:p-octa}}`
    },
    "c-k6": {
      kind: "checkpoint",
      q: String.raw`What is the least number of edges that must be deleted from $K_6$ so that the remaining graph has an Euler circuit?`,
      answer: "3",
      solution: String.raw`Every vertex of $K_6$ has degree $5$, so each of the $6$ vertices must lose an odd number of edges, and one deleted edge serves two vertices: at least $3$ ({{ref:fig:c-k6}}). Deleting a perfect matching of $3$ edges leaves every degree $4$ and the graph connected, so it has an Euler circuit by {{ref:thm-euler}}.

{{fig:c-k6}}`
    },
    "ex-aime98": {
      kind: "example", slug: "1998-aime-15",
      title: "The longest chain of dominoes",
      solution: String.raw`__The model.__ A domino $(i,j)$ is the edge $ij$ of the complete graph $K_{40}$, traversed from $i$ to $j$. The rules say that a proper sequence is a trail: consecutive dominoes share a vertex, and each edge is used at most once, in one direction.

__An upper bound.__ $K_{40}$ has every degree $39$, which is odd. In the edges of a trail, every vertex except its two ends has even degree, so at each of at least $38$ vertices some edge is unused. An unused edge serves at most two vertices, so at least $19$ edges are unused, and the trail has at most $\binom{40}2-19=761$ dominoes.

__A trail of that length.__ Delete a matching of $19$ edges that pairs off $38$ of the vertices. The graph left is connected, and exactly two of its vertices have odd degree, so by {{ref:thm-euler}} it has an Euler trail: $761$ dominoes.`
    },
    "c-3x3": {
      kind: "checkpoint",
      q: String.raw`The grid graph of a $3\times3$ board ({{ref:fig:grid}}) has $9$ vertices. Which is true?`,
      choices: ["It has a Hamilton cycle", "It has a Hamilton path but no Hamilton cycle", "It has no Hamilton path"],
      answer: "B",
      solution: String.raw`It is bipartite with $5$ black and $4$ white vertices, so by {{ref:lem-hamimb}} it has no Hamilton cycle. A Hamilton path exists, from corner to corner along the rows: across the top, back across the middle, across the bottom.`
    },
    "ex-amc15": {
      kind: "example", slug: "2015-amc-10b-20",
      title: "A Hamilton path on the cube",
      solution: String.raw`__Where it ends.__ Label the corners by three bits, Erin starting at $000$. The cube is bipartite by the parity of the number of $1$s, with $4$ vertices on each side, so by {{ref:lem-hamimb}} a Hamilton path from $000$ ends on the odd side: at a neighbor of $000$ or at $111$. It must not end next to the start, so it ends at $111$.

__Count.__ The first step goes to one of $3$ neighbors, say $100$, and the next to $110$ or $101$, say $110$. From $110$ the path cannot yet go to $111$, so it goes to $010$, and then is forced: $011$ (as $111$ must wait), $001$, $101$, $111$. So each of the $3\cdot2$ first two steps gives exactly one path, $6$ in all: (A). {{ref:fig:cube-path}} shows the path through $100$ and $110$.

{{fig:cube-path}}`
    },
    "p-strokes": {
      kind: "practice",
      problem: String.raw`A square grid of $4\times4$ dots has the $24$ unit segments joining neighboring dots drawn. What is the least number of strokes needed to draw it, if no segment may be drawn twice and each stroke is drawn without lifting the pencil?`,
      answer: "4", prompt: "Enter the number of strokes.",
      solution: String.raw`The corners have degree $2$, the interior dots degree $4$, and the $8$ other dots on the boundary degree $3$ ({{ref:fig:strokes}}). The graph is connected with $8$ odd vertices, so by {{ref:cor-strokes}} its edges split into $4$ trails and no fewer.

{{fig:strokes}}`
    },
    "p-hmmt07": {
      kind: "practice", slug: "2007-hmmt-february-combinatorics-8",
      answer: "6",
      hints: [String.raw`After six edges that form one loop are removed, two edges are left at each vertex. What can the remaining six edges look like?`],
      solution: String.raw`Every vertex has degree $4$, and a Hamilton cycle uses two edges at each vertex. So the other six edges also use two at each vertex. They form cycles that cover the six vertices: one cycle of length $6$, or two disjoint triangles. We count the Hamilton cycles and take away those of the second kind.

__The Hamilton cycles.__ They are the circular orders of the six vertices in which no two opposite vertices are neighbors. There are $\frac{5!}2=60$ circular orders without a direction. Those in which a given set of opposite pairs are neighbors are counted by gluing the pairs. One pair: $\frac{4!\cdot2}2=24$. Two pairs: $\frac{3!\cdot2^2}2=12$. Three pairs: $\frac{2!\cdot2^3}2=8$. By inclusion and exclusion there are
$$60-3\cdot24+3\cdot12-8=16.$$

__The bad ones.__ Two disjoint triangles are a pair of opposite faces, and there are $4$ such pairs. Removing two opposite faces leaves six edges, two at each vertex, all joining one triangle to the other. So the vertices on them alternate between the two triangles, and no cycle of length $3$ is possible: they form one Hamilton cycle. So exactly $4$ of the $16$ cycles leave two triangles.

__The partitions.__ The other $12$ leave a Hamilton cycle ({{ref:fig:p-hmmt07}} shows an example), and each partition into two cycles is counted twice. So there are $\frac{12}2=\boxed6$ ways.

{{fig:p-hmmt07}}`
    },
    "p-pumac12": {
      kind: "practice", slug: "2012-pumac-division-a-combinatorics-2",
      answer: "72", prompt: "Enter the number of ways.",
      solution: String.raw`__The graph.__ Two different permutations of $(1,2,3)$ that agree in a place agree in exactly one place, and the other two entries are swapped ({{ref:fig:p-pumac12}}). So they are adjacent exactly when they differ by a swap of two entries. A swap changes the parity of a permutation, and any two permutations of opposite parity differ by a swap (the three odd permutations of three objects are the three swaps). So the graph is $K_{3,3}$, with the $3$ even and the $3$ odd permutations as its sides.

__Hamilton paths.__ A valid sequence is a Hamilton path, which alternates sides ({{ref:lem-hamimb}}). Choose the side it starts on ($2$ ways) and the orders within the two sides ($3!\cdot3!$): $2\cdot36=72$.

{{fig:p-pumac12}}`
    },
    "c-rr": {
      kind: "checkpoint",
      q: String.raw`Ten teams play a round robin with no draws. What is the sum of the numbers of wins of the ten teams?`,
      answer: "45",
      solution: String.raw`By {{ref:thm-scores}} the scores add up to the number of games, $\binom{10}2=45$.`
    },
    "c-score": {
      kind: "checkpoint",
      q: String.raw`Five teams play a round robin with no draws. Four of them won $4$, $3$, $2$ and $0$ games. How many games did the fifth team win?`,
      answer: "1",
      solution: String.raw`The scores add up to $\binom52=10$ ({{ref:thm-scores}}), so the fifth team won $10-9=1$.`
    },
    "ex-amc16": {
      kind: "example", slug: "2016-amc-10b-22",
      title: "Cyclic triangles in a regular tournament",
      solution: String.raw`__The number of teams.__ Every team played $20$ games, so there are $21$ teams.

__Count.__ By {{ref:thm-cyclic}} the number of cyclic triangles is
$$\binom{21}3-21\binom{10}2=1330-945=385,$$
which is (A). Such a tournament exists: seat the teams around a table and let each beat the $10$ that follow it clockwise. The count does not depend on which tournament it is, only on the scores.`
    },
    "ex-aime85": {
      kind: "example", slug: "1985-aime-14",
      title: "Half the points against the bottom ten",
      solution: String.raw`__Two counts of the same games.__ Let the bottom ten be $L$ and the other $m=n-10$ players $H$. The games within $L$ give out $\binom{10}2=45$ points, half of $L$'s total, so $L$ earns $90$ points, $45$ of them against $H$. The games within $H$ give out $\binom m2$ points, half of $H$'s total, so $H$ earns $\binom m2$ points against $L$. The $10m$ games between $L$ and $H$ give out $10m$ points in all, so
$$10m=45+\binom m2,$$
that is $m^2-21m+90=0$, with roots $m=6$ and $m=15$.

__Which root.__ The ten players of $L$ average $\frac{90}{10}=9$ points. With $m=6$, the players of $H$ earn $2\binom62=30$ points, an average of $5$, less than $L$'s, so $L$ would not be the ten lowest. With $m=15$ they average $\frac{2\cdot105}{15}=14$. So $n=25$.`
    },
    "ex-hmmt21": {
      kind: "example", slug: "2021-hmmt-february-combinatorics-2",
      title: "Do two players meet?",
      solution: String.raw`__The number of games.__ Every game knocks out one player and $31$ players are knocked out, so $31$ games are played.

__Symmetry.__ Every pair of the $32$ players plays at most once, and the pairings and results are uniformly random and treat all players alike, so every pair plays each other with the same probability $p$. By linearity (C2.10.1), the expected number of games is $\binom{32}2p=496p$, and this is exactly $31$. So $p=\frac{31}{496}=\frac1{16}$, and $100a+b=116$.`
    },
    "p-amc12b": {
      kind: "practice", slug: "2012-amc-10b-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The $15$ games give $15$ wins ({{ref:thm-scores}}) ({{ref:fig:p-amc12b}}). All $6$ teams cannot tie, since $15$ is not a multiple of $6$. Five teams can tie with $3$ wins each: let the five play a regular tournament among themselves, each winning $2$ (seat them around a table, each beating the next two), and let each beat the sixth team. So the answer is $5$: (D).

{{fig:p-amc12b}}`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-10a-16",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $\ell$ left-handers and $2\ell$ right-handers there are $\binom{3\ell}2$ games ({{ref:thm-scores}}). The left-handers won $\frac75$ as many as the right-handers, so $\frac7{12}$ of all games, and the right-handers $\frac5{12}$. The right-handers won at least their $\binom{2\ell}2$ games among themselves:
$$\frac5{12}\cdot\frac{3\ell(3\ell-1)}2\ge\frac{2\ell(2\ell-1)}2,$$
which simplifies to $15\ell-5\ge16\ell-8$, so $\ell\le3$. The left-handers' wins $\frac7{12}\binom{3\ell}2$ must be a whole number: for $\ell=1,2,3$ they are $\frac74$, $\frac{35}4$, $21$. So $\ell=3$, with $\binom92=36$ games: (B).`
    },
    "p-amc15": {
      kind: "practice", slug: "2015-amc-12a-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Every game gives out $2$ points, so the scores add up to $2\binom{12}2=132$, an even number: (A) holds, and then (B), as $12$ minus an even number is even. Two teams with $0$ points played each other, and that game gave someone a point, so (C) holds; and $132\ge100$ gives (D). If every game is drawn, every team scores $11$, so the highest score need not be $12$: (E) is false.`
    },
    "p-cmimc17": {
      kind: "practice", slug: "2017-cmimc-computer-science-4",
      answer: "720", prompt: "Enter the number of graphs.",
      solution: String.raw`A complete directed graph is a tournament, and one with no $3$-cycle is a tournament without cyclic triangles. By {{ref:thm-transitive}} it is a ranking of the six vertices, each beating those below it, and there are $6!=720$.`
    },
    "p-pumac16": {
      kind: "practice", slug: "2016-pumac-division-a-combinatorics-2",
      answer: "247", prompt: "Enter $m+n$.",
      solution: String.raw`Team $3$ is in the last four if it wins three rounds, which happens when it never meets team $1$ or team $2$ while they are in. Team $1$ always wins, and team $2$ goes out only by meeting team $1$.

__Round 1__ ($32$ teams): team $3$ meets one of the $31$ others uniformly, and avoids teams $1$ and $2$ with probability $\frac{29}{31}$. Given that, the other $30$ teams are paired uniformly, and team $2$ meets team $1$ with probability $\frac1{29}$.

__Round 2__ ($16$ teams): team $3$ survives with probability $\frac{14}{15}$ if team $2$ is out and $\frac{13}{15}$ if not; in the second case team $2$ then meets team $1$ with probability $\frac1{13}$.

__Round 3__ ($8$ teams): team $3$ survives with probability $\frac67$ or $\frac57$.

So the probability is
$$\frac{29}{31}\Bigl[\frac1{29}\cdot\frac{14}{15}\cdot\frac67+\frac{28}{29}\cdot\frac{13}{15}\Bigl(\frac1{13}\cdot\frac67+\frac{12}{13}\cdot\frac57\Bigr)\Bigr],$$
which is $\frac{29}{31}\cdot\frac{12+264}{435}=\frac{92}{155}$. Then $m+n=247$.`
    },
    "p-ahsme88": {
      kind: "practice", slug: "1988-ahsme-18",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`There are $4$ games, and each has $2$ possible results. The results determine the prizes: the loser of the $k$-th game gets prize $6-k$ and the winner of the last game first prize. Different results give different orders, because the first game in which they differ gives its loser different prizes. So there are $2^4=16$ orders: (B).`
    },
    "p-amc03": {
      kind: "practice", slug: "2003-amc-10b-15",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Every match eliminates exactly one player, and $99$ of the $100$ players are eliminated, so there are $99=9\cdot11$ matches, whatever the byes. The number is divisible by $11$: (E).`
    },
    "r-umd05": {
      kind: "practice", slug: "2005-umd-hsmc-part-i-23",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`From any island at most $3$ others are one bridge away, and each of those has at most $2$ further bridges, so at most $6$ are two bridges away ({{ref:fig:r-umd05}}). With every island within two bridges, $N\le1+3+6=10$. The Petersen graph attains $10$: its vertices are the $2$-element subsets of $\{1,2,3,4,5\}$, adjacent when disjoint. Each vertex has $\binom32=3$ neighbors. Two vertices that are not adjacent share one element, say $\{a,b\}$ and $\{a,c\}$, and the pair of the two remaining numbers is disjoint from both, a common neighbor. So $N=10$: (D).

{{fig:r-umd05}}`
    },
    "r-aime12": {
      kind: "practice", slug: "2012-aime-ii-14",
      answer: "16", prompt: "Enter the remainder.",
      solution: String.raw`The handshake graph is $2$-regular on $9$ labeled vertices, so it is a set of disjoint cycles of lengths at least $3$ adding up to $9$: $9$, $6+3$, $5+4$ or $3+3+3$ ({{ref:fig:r-aime12}}). As in Section C2.3.6, $k$ labeled vertices form an (undirected) cycle in $\frac{(k-1)!}2$ ways. So
$$\begin{aligned}N&=\frac{8!}2+\binom93\cdot1\cdot\frac{5!}2+\binom94\cdot\frac{3!}2\cdot\frac{4!}2+\frac{9!}{3!^3\,3!}\\&=20{,}160+5{,}040+4{,}536+280=30{,}016,\end{aligned}$$
and the remainder is $16$.

{{fig:r-aime12}}`
    },
    "r-hmmtnov19": {
      kind: "practice", slug: "2019-hmmt-november-general-7",
      answer: "30", prompt: "Enter the number of ways.",
      solution: String.raw`The center city belongs to one nation; by the symmetry that turns the grid half a turn and swaps the nations, count the divisions in which it belongs to Gondor and double.

The eight other cities form a ring around the center. Mordor does not contain the center, so Mordor's cities are connected through the ring alone: they form an arc of the ring containing Mordor's capital and not Gondor's. Gondor's cities on the ring form the complementary arc, which contains Gondor's capital, a corner. A corner is not adjacent to the center, so Gondor's arc must also contain a middle city of a side, that is, it must not be the capital alone; and then Gondor is connected through the center.

Number the ring $0$ to $7$ starting from Gondor's capital, so that Mordor's capital is $4$ ({{ref:fig:ring3}}). Mordor's arc runs from some $a$ to some $b$ with $1\le a\le4\le b\le7$: $16$ arcs. The one with $a=1$, $b=7$ leaves Gondor only its capital. So there are $15$ divisions, and $30$ in all.

{{fig:ring3}}`
    },
    "r-hmmtnov16": {
      kind: "practice", slug: "2016-hmmt-november-theme-9",
      answer: "54", prompt: "Enter $mn$.",
      solution: String.raw`Number the vertices $0$ to $8$. The equilateral triangles are $T_0=\{0,3,6\}$, $T_1=\{1,4,7\}$, $T_2=\{2,5,8\}$ ({{ref:fig:nonagon}}); each needs $3$ colors, so $m\ge3$, and we count colorings with $3$ colors, which give each triangle all three.

{{fig:nonagon}}

Color $T_0$ with $a,b,c$ at $0,3,6$: $3!=6$ ways. Vertices $1,4,7$ must differ from their neighbors $0,3,6$ and use all three colors, so they are $b,c,a$ or $c,a,b$. In the first case vertex $2$ avoids $c(1)=c(3)=b$, vertex $5$ avoids $c(4)=c(6)=c$, and vertex $8$ avoids $c(7)=c(0)=a$, with all three different: $(a,b,c)$ or $(c,a,b)$, $2$ ways. In the second case vertex $2$ avoids $c$ and $b$, vertex $5$ avoids $a$ and $c$, vertex $8$ avoids $b$ and $a$: $1$ way. So $m=3$ and $n=6\cdot3=18$, and $mn=54$.`
    },
    "r-lehigh15": {
      kind: "practice", slug: "2015-lehigh-math-contest-36",
      answer: "45", prompt: "Enter the maximum.",
      solution: String.raw`A segment joining two vertices is an interior diagonal exactly when the two do not share a face, so we minimize the number of pairs that share a face. A face with $k$ sides contains $k$ edges and $\binom k2-k\ge k-3$ diagonals. Drawing $k-3$ of them in each face cuts every face into triangles and gives a planar graph in which every face is a triangle, with $3V-6=33$ edges (the computation of {{ref:thm-planarbound}} with $3F=2E$). So at least $33$ pairs share a face, and there are at most $\binom{13}2-33=45$ interior diagonals. A polyhedron whose faces are all triangles, such as a double pyramid over an $11$-gon, attains $45$.`
    },
    "r-hmmt04": {
      kind: "practice", slug: "2004-hmmt-february-combinatorics-7",
      answer: "20", prompt: "Enter the smallest total.",
      solution: String.raw`The ant's walk is an Euler trail, so at most two vertices have odd degree ({{ref:thm-eulernec}}). By Euler's formula $V+E+F=2E+2$, so we want few edges, with $2E\ge3V$ and $2E\ge3F$.

$E=6$ forces $V=F=4$: the tetrahedron, with four vertices of degree $3$. $E=7$ would need $V+F=9$ with $V,F\le4$, impossible. $E=8$ forces $V=F=5$, and degrees adding to $16$, each at least $3$: $4,3,3,3,3$, with four odd vertices. $E=9$ is possible: the double pyramid over a triangle has $V=5$, $F=6$, its two apexes of degree $3$ and its three other vertices of degree $4$, so by {{ref:thm-euler}} an Euler trail runs from apex to apex. The smallest total is $5+9+6=20$.`
    },
    "r-aime96": {
      kind: "practice", slug: "1996-aime-6",
      answer: "49", prompt: "Enter $m+n$.",
      solution: String.raw`There is at most one undefeated team. A given team is undefeated with probability $\frac1{16}$, so some team is, with probability $\frac5{16}$; the same holds for a winless team. A given team $A$ undefeated and a given team $B$ winless concerns $7$ different games: probability $\frac1{128}$, for $5\cdot4=20$ ordered pairs, $\frac{20}{128}=\frac5{32}$. By inclusion and exclusion (C2.2), the probability of an undefeated or a winless team is $\frac5{16}+\frac5{16}-\frac5{32}=\frac{15}{32}$, so the probability of neither is $\frac{17}{32}$ and $m+n=49$.`
    },
    "r-aime99": {
      kind: "practice", slug: "1999-aime-13",
      answer: "742", prompt: "Enter $\\log_2 n$.",
      solution: String.raw`Forty distinct scores between $0$ and $39$ must be $0,1,\dots,39$, so by {{ref:thm-transitive}} the tournament is a ranking: $40!$ of the $2^{780}$ equally likely outcomes. The power of $2$ in $40!$ is $20+10+5+2+1=38$, so in lowest terms the denominator is $n=2^{780-38}$, and $\log_2n=742$.`
    },
    "r-hmmtnov17": {
      kind: "practice", slug: "2017-hmmt-november-general-10",
      answer: "49/64", prompt: "Enter the probability.",
      hints: [String.raw`Which tournaments have no $4$-cycle? Given a cyclic triangle $a\to b\to c\to a$ and another player $x$ whom $a$ beat, what must happen between $x$ and $b$?`],
      solution: String.raw`Count the tournaments on the five players with no $4$-cycle.

__No cyclic triangle.__ Then by {{ref:thm-transitive}} the tournament is a ranking, which has no cycle at all: $5!=120$.

__A cyclic triangle__ $a\to b\to c\to a$, and no $4$-cycle. Let $x$ be another player. If $a$ beat $x$, then $b$ beat $x$, since otherwise $a\to x\to b\to c\to a$; in the same way $c$ beat $x$. So a player who lost to one of $a,b,c$ lost to all three, and a player who beat one beat all three. If $x$ beat all three and $y$ lost to all three, then $x$ beat $y$, since otherwise $x\to a\to b\to y\to x$. Then the tournament is a ranking of three blocks, the triangle and the two other players, each block beating the later ones, and such a tournament has no $4$-cycle, since a cycle cannot leave a block and come back. Choose the triangle's players ($\binom53=10$), its direction ($2$) and the order of the three blocks ($3!=6$): $120$.

So $240$ of the $2^{10}=1{,}024$ tournaments have no $4$-cycle, and the probability of one is $1-\frac{240}{1{,}024}=\frac{49}{64}$.`
    },
    "r-ahsme78": {
      kind: "practice", slug: "1978-ahsme-30",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`There are $3n$ players and $\binom{3n}2$ matches ({{ref:thm-scores}}). The women won $\frac7{12}$ of them, which can be at most all the women's matches among themselves and against the men:
$$\frac7{12}\cdot\frac{3n(3n-1)}2\le\binom n2+2n^2.$$
This simplifies to $21n-7\le20n-4$, so $n\le3$. The women's wins $\frac7{12}\binom{3n}2$ must be a whole number: for $n=1,2,3$ they are $\frac74$, $\frac{35}4$, $21$. So $n=3$, which is not among (A) to (D): (E).`
    },
    "r-mantel": {
      kind: "practice", proof: true,
      problem: String.raw`(Mantel's theorem.) Prove that a graph with $n$ vertices and no triangle has at most $\frac{n^2}4$ edges.`,
      solution: String.raw`Let the graph have $m$ edges. If $uv$ is an edge, $u$ and $v$ have no common neighbor, which would close a triangle, so $\deg u+\deg v\le n$. Add this over the $m$ edges. A vertex $v$ appears in $\deg v$ edges, so the left side is $\sum_v(\deg v)^2$, and
$$\sum_v(\deg v)^2\le nm.$$
By the Cauchy–Schwarz inequality and {{ref:thm-handshake}}, $\sum_v(\deg v)^2\ge\frac1n\bigl(\sum_v\deg v\bigr)^2=\frac{4m^2}n$. So $\frac{4m^2}n\le nm$, and $m\le\frac{n^2}4$. $\square$

The bound is attained for even $n$ by $K_{n/2,n/2}$, which is bipartite and so has no triangle.`
    },
    "r-cheese": {
      kind: "practice", proof: true,
      problem: String.raw`A $3\times3\times3$ cube of cheese is cut into $27$ unit cubes. A mouse starts by eating a corner cube, and each cube it eats next shares a face with the cube it has just eaten. Prove that the mouse cannot eat the center cube last.`,
      solution: String.raw`Give the unit cubes coordinates $(x,y,z)$ with entries $0,1,2$ and color them by the parity of $x+y+z$ ({{ref:fig:r-cheese}}). Cubes sharing a face differ by $1$ in one coordinate, so the graph of the cubes is bipartite with this coloring. The even side has $14$ cubes, including the corners, and the odd side $13$, including the center $(1,1,1)$. The mouse's order is a Hamilton path, and by {{ref:lem-hamimb}} a Hamilton path in a bipartite graph whose sides have $14$ and $13$ vertices starts and ends on the larger side. It ends at an even cube, so not at the center. $\square$

{{fig:r-cheese}}`
    },
    "ch-cmimc19": {
      kind: "practice", slug: "2019-cmimc-combinatorics-and-computer-science-9",
      answer: "88", prompt: "Enter the minimum number of loops.",
      hints: [String.raw`What does a triangle that is not monochromatic look like at its corners? How many such corners does each city have?`],
      solution: String.raw`__Counting mixed corners.__ Color each line by its company. A loop of three cities is a triangle. Call a corner of a triangle mixed if its two edges have different colors: a monochromatic triangle has no mixed corner, and every other triangle, which we call mixed, has exactly two. A city with $r$ lines of one company and $14-r$ of the other is the corner of $r(14-r)$ mixed pairs of edges. So
$$\begin{aligned}&\#\text{mixed triangles}\\&\quad=\frac12\sum_v r_v(14-r_v).\end{aligned}$$

__The bound.__ Each $r(14-r)$ is at most $49$, with equality only at $r=7$; the next largest value is $48$. The $r_v$ add up to twice the number of one company's lines, an even number, so they are not all $7$ (that would add up to $105$). So the sum is at most $14\cdot49+48=734$, at most $367$ triangles are mixed, and at least $\binom{15}3-367=455-367=88$ are monochromatic.

__Equality.__ The count is exact, so any coloring in which fourteen cities have $7$ lines of each company and one has $6$ and $8$ gives $88$. Put cities $0,\dots,13$ around a circle and give Carnegie the lines between cities whose circular distance is $1$, $2$, $3$ or $7$, except $0$–$1$, $2$–$3$, $4$–$5$; give Carnegie also the lines from city $14$ to cities $0,\dots,5$, and everything else to Mellon. Then cities $0$ to $13$ have $7$ Carnegie lines each and city $14$ has $6$. The minimum is $88$.`
    },
    "ch-cmimc20": {
      kind: "practice", slug: "2020-cmimc-combinatorics-and-computer-science-7",
      answer: "1019090", prompt: "Enter the least number.",
      hints: [String.raw`Given which edges at one vertex $v$ are marked, how much freedom is left for the other edges?`],
      solution: String.raw`__The structure.__ Write $x_e=1$ if the edge $e$ is marked and $0$ if not; every triangle needs $x$ to add up to an odd number. Fix a vertex $v$, give $v$ the label $1$, and give every other vertex $u$ the label $x_{vu}$. For $u,w\ne v$ the triangle $vuw$ forces
$$x_{uw}\equiv1+x_{vu}+x_{vw}\pmod2,$$
so $uw$ is marked exactly when $u$ and $w$ have the same label; and $vu$ is marked exactly when $u$ has label $1$, the label of $v$. So the marked edges are exactly the edges inside the two label classes. Conversely, marking all edges inside two classes works: a triangle has all three vertices in one class (three marked edges) or two in one and one in the other (one marked edge).

__The count.__ With classes of sizes $a$ and $2020-a$ there are $\binom a2+\binom{2020-a}2$ marked edges, least for $a=1{,}010$: $2\binom{1{,}010}2=1{,}010\cdot1{,}009=1{,}019{,}090$.`
    },
    "ch-bmt21": {
      kind: "practice", slug: "2021-bmt-discrete-math-10",
      answer: "23/24", prompt: "Enter the value.",
      hints: [String.raw`Must a triangle-free graph with $22$ edges on $10$ vertices be bipartite? If not, what can a shortest odd cycle look like, and how do the other vertices attach to it?`],
      solution: String.raw`__The graph is bipartite.__ Suppose a triangle-free graph on the $10$ points is not bipartite, and let $C$ be a shortest odd cycle ({{ref:thm-bip}}), of length $2k+1\ge5$. A chord of $C$ would split it into two shorter cycles, one of them odd, so $C$ has exactly $2k+1$ edges among its vertices. A vertex $x$ off $C$ has at most $2$ neighbors on $C$: with three or more, the arcs of $C$ between consecutive neighbors have lengths adding up to $2k+1$, each at least $2$ (two neighbors adjacent on $C$ would make a triangle), so some arc has odd length at most $2k-3$, and with $x$ it closes an odd cycle shorter than $C$. The $9-2k$ vertices off $C$ form a triangle-free graph, with at most $\frac{(9-2k)^2}4$ edges by {{ref:r-mantel}}. For $k=2,3,4$ the total is at most
$$\begin{gathered}5+10+6=21,\quad7+6+2=15,\\9+2+0=11.\end{gathered}$$
So a triangle-free graph with $22$ edges is bipartite.

__Its sides.__ A bipartite graph with sides of $a$ and $10-a$ vertices has at most $a(10-a)$ edges, so $22$ edges need sides $5,5$ or $4,6$. The graph is connected: if it split into pieces of $c$ and $10-c$ vertices, each piece would be bipartite, with at most $\bigl\lfloor\frac{c^2}4\bigr\rfloor+\bigl\lfloor\frac{(10-c)^2}4\bigr\rfloor\le20$ edges in all. So its sides are determined, as the proof of {{ref:thm-bip}} shows, and each graph is counted once.

__Count.__ Sides $5,5$: $\frac12\binom{10}5=126$ splits, and $22$ of the $25$ edges, $\binom{25}3=2{,}300$ ways. Sides $4,6$: $\binom{10}4=210$ splits and $\binom{24}2=276$ ways. So
$$\begin{aligned}N&=126\cdot2{,}300+210\cdot276\\&=289{,}800+57{,}960=347{,}760,\end{aligned}$$
and $\dfrac N{9!}=\dfrac{347{,}760}{362{,}880}=\dfrac{23}{24}$.`
    },
    "ch-hmmt25": {
      kind: "practice", slug: "2025-hmmt-february-combinatorics-5",
      answer: "200", prompt: "Enter the maximum number of doors.",
      hints: [String.raw`Which doors must the path leave unused? Which cells force that, and how are they placed along each side?`],
      solution: String.raw`__The graph.__ Cells are vertices and doors are edges: $2\cdot11\cdot10=220$ doors. Corner cells have degree $2$, the other $36$ cells on the boundary degree $3$, and interior cells degree $4$. The path is a closed trail, so at every cell it uses an even number of doors (as in {{ref:thm-eulernec}}). So at each of the $36$ odd cells some door is unused; let $R$ be the set of unused doors.

__A bound.__ Two odd cells are adjacent only if they lie next to each other on the same side. Fix a side, with its $9$ odd cells in a row, and let $s$ be the number of doors of $R$ joining two of them. By {{ref:cor-odd}}, applied to these $s$ doors, an even number of the $9$ cells meet an odd number of them; so an odd number $e\ge1$ of the cells meet an even number of them, and each of these needs another door of $R$ leading off the side, which touches no other odd cell. The other $9-e$ cells are covered by the $s$ doors, so $9-e\le2s$. The side accounts for at least $s+e\ge\frac{9-e}2+e\ge5$ doors of $R$, different for different sides. So $|R|\ge20$, and the path uses at most $200$ doors.

__A path.__ Go around the boundary. On the top side, leave out the doors between odd cells $1$ and $2$, $3$ and $4$, $5$ and $6$, $7$ and $8$, and the two doors joining cell $9$ through the corner to the first odd cell of the right side; on the right side, leave out the doors between its odd cells $2$ and $3$, $\dots$, $8$ and $9$; treat the bottom and left sides in the same way. That is $20$ doors. {{ref:fig:doors}} shows them. Every cell now has even degree, the two corners whose doors were removed have none, and the other cells are connected through the interior. By {{ref:thm-euler}} there is a closed path through the remaining $200$ doors.

{{fig:doors}}`
    },
    "ch-aime17": {
      kind: "practice", slug: "2017-aime-ii-11",
      answer: "544", prompt: "Enter the number of ways.",
      hints: [String.raw`When an orientation fails, some town cannot be reached from some town $u$. Which way do the roads between the towns reachable from $u$ and the rest point?`],
      solution: String.raw`An orientation of the roads is a tournament on the $5$ towns. Call a nonempty set $D$ of towns dominant if every road between $D$ and the other towns points out of $D$.

__Dominant sets.__ If some town $v$ cannot be reached from a town $u$, the set $D$ of towns reachable from $u$ is dominant and proper: a road from $D$ to a town outside would make that town reachable. Conversely, if a proper dominant set exists, no town outside it can be reached from inside. So a tournament is strongly connected exactly when it has no proper dominant set. Two dominant sets are nested (a town in each but not the other would have beaten the other), so a tournament that is not strongly connected has a smallest dominant set $S$, which is proper. The tournament on $S$ is strongly connected: a proper dominant subset of $S$ would be dominant in the whole tournament.

__Recursion.__ So a tournament on $n$ towns that is not strongly connected is described by its smallest dominant set $S$ of size $k<n$, a strongly connected tournament on $S$, and any tournament on the other $n-k$ towns. With $s_n$ strongly connected tournaments on $n$ labeled towns,
$$s_n=2^{\binom n2}-\sum_{k=1}^{n-1}\binom nks_k2^{\binom{n-k}2}.$$
From $s_1=1$: $s_2=2-2=0$, $s_3=8-6=2$, $s_4=64-(32+8)=24$, and
$$s_5=1{,}024-(5\cdot64+10\cdot2\cdot2+5\cdot24)=544.$$`
    },
    "ch-hmmt14": {
      kind: "practice", slug: "2014-hmmt-february-combinatorics-7",
      hints: [String.raw`What must the games among the players with the same number of wins look like?`],
      answer: "2048", prompt: "Enter the number of ways.",
      solution: String.raw`__The structure.__ Group the players by their number of wins. A player in a group with more wins beat every player in a group with fewer. A player in a group of $g$ players beat everyone in the lower groups and some players of its own group; since all of the group have the same total, they all beat the same number within the group. So the group's games form a regular tournament, which needs $g$ odd, each winning $\frac{g-1}2$. Conversely, groups of odd size ranked one above another, each a regular tournament, satisfy the condition, since a higher group has more wins.

__Regular tournaments.__ On $1$ player there is $1$, and on $3$ players $2$ (the two directions of a cyclic triangle). On $5$ players: player $1$ beats two of the others, $\binom42=6$ ways, say $2$ and $3$. Among $2,3,4,5$, players $2$ and $3$ need $2$ more wins each and $4$ and $5$ need $1$ each. If $2$ beat $3$, then $3$ beat $4$ and $5$, and $2$ beat exactly one of $4,5$, which then lost to the other: $2$ ways; the same if $3$ beat $2$. So there are $6\cdot4=24$.

__Count.__ The group sizes, in order, are odd and add up to $6$: all six $1$s gives $6!=720$; one $3$ and three $1$s gives $4$ places for the $3$, $\frac{6!}{3!}=120$ ways to fill the groups, and $2$ for the triangle, $960$; two $3$s gives $\binom63\cdot2\cdot2=80$; a $5$ and a $1$ gives $2$ orders, $6$ ways to fill and $24$, $288$. The total is $720+960+80+288=2{,}048$.`
    }
  },
  review: {
    title: "Review Problems",
    items: ["r-umd05", "r-aime12", "r-hmmtnov19", "r-hmmtnov16", "r-lehigh15", "r-hmmt04", "r-aime96", "r-aime99", "r-ahsme78", "r-hmmtnov17", "r-mantel", "r-cheese"]
  },
  challenge: {
    title: "Challenge Problems",
    items: ["ch-hmmt25", "ch-bmt21", "ch-cmimc19", "ch-cmimc20", "ch-aime17", "ch-hmmt14"]
  },
  marks: { hard: ["p-hmmt00", "p-hmmt07", "r-hmmt04", "r-hmmtnov17", "r-mantel", "ch-aime17"], veryHard: ["ch-bmt21", "ch-cmimc20", "ch-hmmt14"] }
};
