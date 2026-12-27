# Networks & routing

## 01 · Turning a map into a graph

A graph stores vertices and the edges linking them. For a street network, use vertices at useful decision points and edges for traversable segments. Keep the shape of a curved street as geometry even when it connects just two vertices. A directed edge permits travel in one direction. Add a separate reverse edge only when that movement is possible.

### Decide where a traveller can change direction

A street centreline can contain hundreds of coordinates. For a route search, only a few may be places where a traveller needs to make a decision. Use the full geometry to draw the street and measure its length. Split the line into edges where it meets a usable junction, where a restriction changes or where a trip can begin or end.

A bridge crossing a lower road is a good test. A drawing needs both lines. A routing graph needs an edge continuing along each level and a connection between levels only where a ramp or stair exists. Creating a vertex at every intersection of two lines on screen can invent a turn.

Include access rules. A cycleway can allow bicycles in both directions while adjacent motor traffic moves one way. A single map can therefore generate several graphs. State the mode and date of each network.

### Build an adjacency list

Give every vertex an ID. For each directed edge, append the destination to the origin's list. An undirected street becomes two entries, one from each end. Keep an empty list for an isolated vertex so the graph can distinguish a known place with no exits from an unknown ID.

Two edges can join the same vertices by different routes. If a ferry and a footbridge connect the same banks, they may have different costs and availability. Keep the edge identifiers when you need to reconstruct the journey. A list of destinations alone loses that distinction.

### Check reachability without measuring time

Starting at one vertex, mark each outgoing neighbour. Then inspect the unvisited neighbours of those neighbours. A queue keeps the order of discovery. Mark each vertex when you add it, so a loop cannot fill the queue with duplicate work. This breadth-first search gives minimum edge counts when each move has the same cost.

A path from A to B does not ensure one from B to A. Run the search from both ends before claiming reciprocal access. For a directed network, strong connectivity means every vertex can reach every other vertex.

**Worked example** Three stops A, B and C have a two-way street between A and B and a one-way street from B to C. The adjacency lists are A → [B], B → [A,C], C → []. A journey from C to A is impossible with these links.

**Try it** Add a one-way lane from C to A. Write each vertex’s possible first moves. Which journeys require two legs now? Draw the result without making the street through C two-way.

<details>
<summary>Compare your approach</summary>

Only the C list changes, becoming [A]. The journeys A to C and C to B take two legs. Every ordered pair is now reachable, even though some links remain one-way.

</details>

**Explore** [World atlas](https://dmoliveira.github.io/geography-atlas/#/atlas) · In Borders, find the fewest steps from Brazil to Ecuador. Write the graph rule used to make each link. Predict whether this answer would also give a truck driver the quickest journey.

<details>
<summary>Check your observation</summary>

The graph uses a mapped shared edge. Two steps suffice, for example via Peru. Travel times would require roads, crossings and delays. A shared border by itself guarantees none of those.

</details>

### One-way streets near a station

A planner receives the following movements for a four-stop shuttle. There are no other links. Use one edge for each allowed direction. Ignore journey times for this exercise.

| Street | From | To | Movement |
| --- | --- | --- | --- |
| Market | A | B | Both ways |
| Garden | B | C | One way |
| Hill | C | D | One way |
| River | A | D | One way |

**1. Build the graph** Write the outgoing lists for all four stops. Count the directed entries. Which stop can receive a shuttle but cannot send one onward?

<details>
<summary>Check step 1</summary>

A has B and D. B has A and C. C has D. D has an empty list. There are five directed entries. D receives traffic from A and C but has no outgoing edge. A route ending there can still be valid.

</details>

**2. Trace the search** Start at B. Group the stops by the minimum number of moves needed to reach them. Give both two-leg routes to D.

<details>
<summary>Check step 2</summary>

B is at distance zero. A and C are one move away. D is two moves away, either through A or through C. Marking D on its first discovery avoids adding it twice. Keeping both predecessors would let you list both minimum-hop routes.

</details>

**3. Repair the service** The operator can add one directed link leaving D. Compare a new link to C with a new link to A. Which makes the network strongly connected?

<details>
<summary>Check step 3</summary>

D to C creates a loop between C and D with no route back to A or B. D to A creates the directed cycle A → B → C → D → A. Every stop can now reach every other stop. The new edge changes reachability even though the original four streets remain in place.

</details>

**Quick check** A road runs both ways between A and B. A one-way lane goes from B to C. There are no other links. Which list gives the permitted next stops from B?

- A. A and C
- B. A only
- C. C only

<details>
<summary>Answer and reasoning</summary>

**A.** A traveller can use B → A on the two-way road and B → C on the one-way lane. The missing C → B movement affects departures from C.

- **If you chose B** You allowed the return to A. Check the arrow on the other lane. Which end is its starting point?
- **If you chose C** A two-way road is represented by a move in each direction. Include the movement starting at B on that road too.

</details>

## 02 · Choosing edge costs

A weight converts a segment into the quantity being minimised. For a constant speed in kilometres per hour, trip minutes equal 60 times distance in kilometres divided by speed. Keep costs additive and comparable. Distance, time and price can favour different paths. A turn penalty may depend on which edge the traveller used to arrive. In that case represent the search state as a pair of junction and incoming edge. Two arrivals at the same junction can have different onward costs.

### Put all costs in the same unit

A network can store distance in metres, speed in kilometres per hour and signal waits in seconds. Adding those numbers would be meaningless. Choose an objective first. For a time model, convert each component to minutes. A 750 m link at 15 km per hour takes 3 minutes. A 45-second delay adds 0.75 minutes.

A distance model would keep the 750 m and omit the wait. A cost model for a delivery may also include tolls and time spent loading. State how you combine the terms. A preference expressed in money needs a value for time if you want to add it to a fare.

### Keep track of how you arrived

Suppose a driver reaches a junction from the north. Turning left costs two extra minutes. A driver reaching the same junction from the west can go straight without waiting. The onward cost depends on the incoming street.

If a routing program stores only one best time at the junction, it may discard the arrival that leads to the fastest complete trip. Treat the junction and incoming edge as a single state. Both arrivals can then have separate labels. Add the appropriate turn cost when moving to the next state.

### Model the time of departure

A scheduled crossing may leave every fifteen minutes. Arriving just before departure and arriving just after can produce very different waits. Record the departure time and calculate arrival times at later edges. A fixed average wait is a modelling assumption. It can be useful for a long-run estimate and poor for a specific journey.

Check whether a link is actually available at the time of travel. A closed street should be excluded. Giving it an extremely large finite cost could allow a program to choose it when all other routes fail.

**Worked example** One road is 3 km at 30 km per hour. Another is 4 km at 60 km per hour. Their times are six and four minutes respectively. A delay of three minutes on the second road reverses the ranking.

**Try it** A 2 km route at 12 km per hour has two one-minute waits. A 2.5 km route at 15 km per hour has one 30-second wait. Compare travel times and distances.

<details>
<summary>Compare your approach</summary>

The first takes ten minutes moving plus two waiting. The second takes ten minutes moving plus half a minute waiting. The longer route wins by 1.5 minutes under these assumptions.

</details>

**Explore** [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) · Compare a direct trip from C to E with a detour through B and D. Which route wins if every edge costs one hop? Which wins with the displayed times?

<details>
<summary>Check your observation</summary>

The direct crossing wins in hops. It costs 9 minutes, while C–B–D–E costs 1 + 4 + 3 = 8 minutes. The edge weights determine what “shortest” means.

</details>

### Two arrivals at the same junction

A courier travels from S to T through junction J. East and West are different approaches from S. Both continue along a shared final road from J to T. The turn delay applies at J. All times are in minutes.

| Approach | Time to J | Turn delay | J to T |
| --- | --- | --- | --- |
| East | 4 | 5 | 3 |
| West | 6 | 0 | 3 |

**1. Find the best arrival** Which approach reaches J first? Which reaches T first? Explain what goes wrong if you keep only the earliest arrival at J.

<details>
<summary>Check step 1</summary>

East reaches J in four minutes. It takes 4 + 5 + 3 = 12 minutes to reach T. West reaches J in six minutes and T in nine. Discarding West at the junction loses the fastest complete trip. The two arrival states have different onward costs.

</details>

**2. Find the break-even delay** Suppose the East approach gets a faster turn signal. What delay would produce a tie? When would East become strictly faster?

<details>
<summary>Check step 2</summary>

West still takes nine minutes. East takes seven minutes plus its turn delay. They tie at two minutes. Any delay below two minutes makes East strictly faster. A reduction from five to three minutes would still leave West ahead.

</details>

**3. Add a departure schedule** Replace the last road with a shuttle departing at minutes 8, 12 and 16 after the start. The trip takes three minutes and each turn delay must finish before boarding. Compare the original two approaches.

<details>
<summary>Check step 3</summary>

West is ready at minute 6 and catches the departure at 8, arriving at 11. East is ready at 9 and catches the departure at 12, arriving at 15. The four-minute difference comes from the waiting schedule. A timetable can change the ranking or gap without changing any street length.

</details>

**Quick check** One route has two edges taking 7 minutes each. The other has three edges taking 3 minutes each. What does unweighted breadth-first search select?

- A. Three edges, 9 minutes
- B. Two edges, 7 minutes
- C. Two edges, 14 minutes

<details>
<summary>Answer and reasoning</summary>

**C.** Breadth-first search minimises edge count, so it reaches the two-edge destination first. A weighted search can identify the nine-minute alternative.

- **If you chose A** This is the fastest trip. Which quantity determines the layers of an unweighted breadth-first search?
- **If you chose B** You found the route with fewer edges. Add both edge times to find its total duration.

</details>

## 03 · Dijkstra’s shortest path

With nonnegative edge costs, Dijkstra’s algorithm finalises the smallest unsettled tentative distance. Start with zero at the source and infinity elsewhere. To relax an outgoing edge, compare the known distance to its target with the distance through the current vertex. Keep the smaller value and update its predecessor on improvement.

### Why the smallest label can be final

A tentative distance is the cost of a route you already know. The true shortest route can be cheaper. A settled distance is one you can prove optimal. The distinction explains why the algorithm may improve the label of a vertex several times before settling it.

Suppose all vertices settled so far have correct distances. Choose the unsettled vertex U with the smallest label. Imagine a cheaper route to U. Follow that route from the source until it first enters an unsettled vertex X. The vertex just before X was settled, so the search already considered the edge into X.

The label at X must be at most the cost of that prefix. With nonnegative costs the prefix cannot cost more than the whole route. If the imagined route were cheaper than U's label, X would have a smaller label than U. That contradicts the selection of U. This argument also explains why picking the first discovered vertex can fail.

### Know when to stop

For one destination, stop when it is settled. For all reachable destinations, continue until no finite unsettled label remains. An infinite label means there is no known path. At termination, vertices still at infinity are unreachable from the source.

Reconstruct a route by following predecessor links backwards. Check each edge is allowed and sum its costs. A correct distance with an inconsistent predecessor chain is still a broken route result. With tied costs, several chains can represent valid answers.

### Trace a complete search in JavaScript

The code uses a small directed graph. Removing the cheapest unsettled vertex by sorting is easy to inspect. The next lesson considers the cost of that choice. The expected final label at T is six. Try removing the edge from B to A and predict the new total.

```js
const graph = {
  S: [["A", 7], ["B", 2]],
  A: [["T", 3]],
  B: [["A", 1], ["T", 8]],
  T: []
}
const left = Object.keys(graph)
const dist = {S: 0, A: Infinity, B: Infinity, T: Infinity}
const via = {}
while (left.length) {
  left.sort((u, v) => dist[u] - dist[v])
  const u = left.shift()
  if (!Number.isFinite(dist[u])) break
  for (const [v, cost] of graph[u]) {
    const candidate = dist[u] + cost
    if (candidate < dist[v]) {
      dist[v] = candidate
      via[v] = u
    }
  }
}
console.log(dist, via)
```

**Worked example** In the route planner choose A to F with both crossings open. Trace the search. Settling A gives B a label of 5 and C a label of 2 minutes. Settle C next. Going through C gives B a new label of 2 + 1 = 3. Its predecessor changes from A to C. Settling B as soon as it was first discovered would have locked in the wrong cost.

**Try it** Keep stepping through the open network. Record the settled order and the first finite label for F. Where does that label improve? Reconstruct the route backwards from F and check its total against the edge labels.

<details>
<summary>Compare your approach</summary>

Settle A, C, B, D, E, F. From D, F first receives 7 + 6 = 13. E improves from 11 to 10 via D, then offers F a cost of 10 + 2 = 12. Follow F ← E ← D ← B ← C ← A. Read forward and add 2 + 1 + 4 + 3 + 2 = 12 minutes. A search can settle vertices outside the final path too.

</details>

**Explore** [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) · Set A as start and B as destination. Use Trace search. After the first step B is already reachable. Predict what would go wrong if the search stopped the first time it discovered B.

<details>
<summary>Check your observation</summary>

A first labels B at 5. Settling C at 2 improves B to 3 via the one-minute link. Stopping at discovery would have returned a result two minutes too long.

</details>

### A detour that wins twice

The directed links below are the graph from the example. All costs are minutes. Start at S, choose the smallest tentative label at each turn and keep a predecessor only on strict improvement.

| From | To | Cost |
| --- | --- | --- |
| S | A | 7 |
| S | B | 2 |
| B | A | 1 |
| B | T | 8 |
| A | T | 3 |

**1. Keep a queue trace** Record each settled vertex and the next changes to A, B and T. In which order do you settle the vertices?

<details>
<summary>Check step 1</summary>

Settle S at zero. A becomes seven and B two. Settle B next. A improves to three and T first appears at ten. Settle A at three. T improves to six. Finally settle T. The order is S, B, A, T.

</details>

**2. Recover the path** Follow the predecessors and audit the total. What error would result from stopping when T was first discovered?

<details>
<summary>Check step 2</summary>

The chain is T ← A ← B ← S. The route S → B → A → T costs 2 + 1 + 3 = 6. Stopping when B first offers T a label would return ten, four minutes too high. The first finite label is just the cost of one available trip.

</details>

**3. Challenge a premise** Replace the B to T cost with −1. Would the original proof still apply? Construct a small example where a negative edge makes settling the destination early unsafe.

<details>
<summary>Check step 3</summary>

This particular change makes T cheap enough to be selected after B, but the proof no longer applies. For a counterexample use S → T costing 2, S → A costing 4 and A → T costing −3. Settling T first gives 2 even though the route through A costs 1. A negative edge allows the prefix to cost more than the complete path.

</details>

**Quick check** In the lab, Dijkstra’s search from A first gives F a 13-minute label. E remains unsettled at 10 minutes and E–F takes 2. What should happen?

- A. Settle F immediately at 13
- B. Settle E and improve F to 12
- C. Settle E and leave F at 13

<details>
<summary>Answer and reasoning</summary>

**B.** E has the smaller tentative time. Relaxing E–F gives 10 + 2 = 12 minutes. The search may stop when F itself is settled.

- **If you chose A** The first path to a destination is tentative. Compare F’s label with the smallest unsettled label before stopping.
- **If you chose C** Relax the last edge. Compare the known value at F with the distance to E plus the time from E to F.

</details>

## 04 · Queues and running time

A binary min-heap can find the smallest tentative distance without scanning every vertex. One implementation inserts a fresh entry whenever a label improves. An older entry can still be popped later. Skip stale entries whose cost is greater than the current best label. With V vertices and E directed edges you scan at most E links and insert at most E + 1 queue entries. Each heap operation costs at most order log(E + 2), giving O(V + (E + 1) log(E + 2)) time including initialisation. The six-node lab sorts remaining vertices each turn for clarity.

### Count the work a program actually does

An adjacency list lets a search inspect the outgoing edges of a settled vertex directly. A dense matrix forces the search to look across the whole row, including empty entries. For a street graph where most junctions have few exits, that difference matters.

The next choice is how to select the smallest tentative label. Scanning all unsettled vertices on each turn takes order V² comparisons over a full search. Sorting the remaining vertices from scratch can cost more. A priority queue maintains enough order to retrieve the smallest label efficiently.

### Maintain a binary heap

A min-heap is a complete binary tree in which each parent has priority no greater than its children. The smallest key is at the root. Siblings need no particular order. In a zero-based array the children of index i are at 2i + 1 and 2i + 2 when those positions exist.

To insert an entry, append it and swap it upwards while it is smaller than its parent. To remove the minimum, move the last item to the root and swap it down with the smaller child until the order is restored. Each movement follows one branch. Doubling the number of entries adds about one level.

### Handle a changing distance

An indexed heap can update the position of an existing entry. A simpler implementation inserts a new pair when a distance improves and leaves the old one in the heap. On removal, compare its cost with the current best distance. The old larger entry is stale and can be skipped.

For a full nonnegative search with strict improvements, each outgoing edge is inspected once when its source settles. Each inspection can generate at most one new entry. Counting insertions and removals gives a bound in terms of E, the number of directed edges. Keep array storage, heap storage and the cost of retaining a full trace separate.

**Worked example** The queue contains (2,C) and (5,B). Settling C yields (3,B). Pop (3,B) next. If (5,B) appears later, the recorded distance of 3 exposes it as stale. Scanning B again would waste work.

**Try it** Estimate storage for a directed graph with 50,000 vertices and 150,000 edges. Compare one four-byte entry per matrix cell with eight bytes per stored edge, ignoring indexing overhead.

<details>
<summary>Compare your approach</summary>

The dense matrix has 50,000² = 2.5 billion cells, or 10 billion bytes. Edge records occupy 150,000 × 8 = 1.2 million bytes. A packed layout with 50,001 four-byte row offsets adds 200,004 bytes before other overhead. The sparse structure wins because most possible links do not exist.

</details>

**Explore** [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) · Count the open roads and the entries needed to store both directions in adjacency lists. Follow A to F. When the tentative time for B falls, what happens to an old queue entry for B?

<details>
<summary>Check your observation</summary>

Eight undirected edges need sixteen directed entries. A queue that pushes an improved time will contain the old cost 5 as well as 3. Discard the stale cost on removal. The visual trace shows settled vertices, independent of queue implementation.

</details>

### A priority queue with repeated labels

A search processes the following directed graph from S. Each row lists the outgoing edge and its cost. Use a fresh insertion for every improvement. Run until the queue is empty, even after the destination settles.

| From | To | Cost |
| --- | --- | --- |
| S | A | 8 |
| S | B | 2 |
| S | C | 6 |
| B | A | 1 |
| A | C | 1 |
| C | T | 2 |

**1. Record each insertion** Include the source entry. Which vertices receive more than one queue entry? Give their final costs.

<details>
<summary>Check step 1</summary>

Insert (0,S). Processing S adds (8,A), (2,B) and (6,C). Processing B adds (3,A). Processing A adds (4,C). Processing C adds (6,T). There are seven entries. A and C each have two, with final costs three and four respectively.

</details>

**2. Identify stale work** List the costs removed in order. The queue can choose either of the two entries with cost six first. Which removals should scan outgoing edges?

<details>
<summary>Check step 2</summary>

The costs are 0, 2, 3, 4, 6, 6 and 8. The entry (6,C) is stale because C already has four. The entry (8,A) is stale because A has three. The five current entries settle S, B, A, C and T. Their lists contain six edges altogether, including an empty list for T.

</details>

**3. Compare the storage** For a graph with 10,000 vertices and 30,000 directed edges, estimate bytes for four-byte matrix entries. Compare with eight bytes per stored edge and four bytes for each of 10,001 row offsets.

<details>
<summary>Check step 3</summary>

The matrix needs 10,000² × 4 = 400,000,000 bytes. The packed list needs 30,000 × 8 + 10,001 × 4 = 280,004 bytes. These figures exclude object overhead and the priority queue. The list gains because the graph stores only three outgoing edges per vertex on average.

</details>

**Quick check** A lazy min-heap yields (5, B) after a shorter path set B’s current label to 3. What should the search do?

- A. Restore the label of 5 and scan all outgoing edges again
- B. Replace 3 with the difference between the two labels
- C. Discard this stale entry and keep the best label of 3

<details>
<summary>Answer and reasoning</summary>

**C.** The entry at cost 5 is obsolete. Skipping it preserves the improved path and avoids expanding B again on an inferior route.

- **If you chose A** A queued value records what was known at insertion time. Check it against the current best distance before updating anything.
- **If you chose B** The two values describe whole paths to B. Their difference measures how much time was saved.

</details>

## 05 · A* search and lower bounds

A* orders candidate vertices by the cost already paid g plus an estimate h of the remaining cost. An admissible estimate never exceeds the true minimum remaining cost. Set h at the goal to zero. If the search closes vertices permanently, check consistency on every edge from u to v. The estimate h(u) must be no larger than the edge cost plus h(v). With this rule, g + h cannot fall as you follow a path. Using h = 0 recovers Dijkstra’s ordering.

### Use geography to guide a search

Dijkstra's algorithm expands by cost from the source. If the goal lies far to the east, it may spend time checking roads to the west. A* adds an estimate of the remaining cost. A vertex with a slightly longer approach can get a higher priority if it lies much closer to the destination.

The priority f = g + h has two meanings. The value g is the cost of a known route to the vertex. The value h is a lower bound on the cost still required. A straight-line distance can bound a route length when all paths are at least as long as the straight line. For time, divide that distance by an upper bound on speed and convert to the graph's time unit.

### Test consistency edge by edge

Imagine travelling from U to V at cost c. If h at U exceeds c + h at V, the estimate drops faster than the edge costs. A route reaching V could have a smaller priority than its own prefix. With a consistent heuristic, extending a path cannot decrease f.

A useful derivation uses the triangle inequality. The straight distance from U to the goal is at most the straight distance from U to V plus that from V to the goal. If the edge takes at least the first distance divided by the common speed bound, the resulting time heuristic satisfies the edge test.

Consistency with zero at the goal implies admissibility along any complete route. Add the inequalities along the path. The intermediate estimates cancel, leaving the start estimate no larger than the path cost.

### Compare searches fairly

Record the route and its cost first. Then compare which vertices each method expanded. Use the same graph, edge costs, source, destination and tie rule. An informative lower bound can reduce work. A weak bound can behave much like Dijkstra. If an inconsistent estimate is used, the implementation may need to reopen a vertex whose label improves.

**Worked example** Suppose the destination is 6 km away in a straight line and no segment permits more than 60 km per hour. Six minutes is a lower bound on travel time in a model where route distance cannot be shorter than that straight line. At a typical speed of 30 km per hour the estimate becomes twelve minutes. A direct 60 km per hour road would beat that estimate. A typical speed can give an inadmissible heuristic.

**Try it** Compare candidate P with g = 7 and h = 5 against Q with g = 9 and h = 2. Which candidate comes first? If P leads to Q in two minutes, test consistency. Give a reason to question a heuristic based on a road speed limit.

<details>
<summary>Compare your approach</summary>

Q has priority 11, ahead of P at 12. But 5 exceeds 2 + 2, so the estimate at P fails the edge test. Check whether a faster train, ferry or special link is present. A speed bound must apply to the entire model.

</details>

**Explore** [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) · Choose F as destination. Try h(v) = 2 minutes for every vertex except F, where h(F) = 0. Test the consistency inequality along E–F and then try replacing 2 with 3.

<details>
<summary>Check your observation</summary>

For E–F, 2 ≤ 2 + 0 holds exactly. Links away from F connect equal estimates or start at zero. Raising the bound to 3 overestimates the two-minute trip from E. The lab’s exact times let you check a heuristic separately.

</details>

### A shortcut across the city

A directed graph contains S → A, S → B, A → T and B → T. The table gives the two route alternatives and an estimated remaining time at each intermediate vertex. Set h at S to three minutes and h at T to zero.

| Via | Cost from S | Cost to T | Estimate h |
| --- | --- | --- | --- |
| A | 2 min | 6 min | 5 min |
| B | 4 min | 2 min | 1 min |

**1. Order the candidates** Find the priorities after expanding S. Which vertex is selected next? Trace the search until the goal is settled.

<details>
<summary>Check step 1</summary>

A has priority 2 + 5 = 7. B has priority 4 + 1 = 5. Expand B and give T a label and priority of six. T comes before A, so the search ends with S → B → T at six minutes. Dijkstra would expand A first because its known cost is lower.

</details>

**2. Check the bounds** Test all four edges for consistency. Is the heuristic admissible at every vertex in this graph?

<details>
<summary>Check step 2</summary>

At S the inequalities are 3 ≤ 2 + 5 and 3 ≤ 4 + 1. At A and B they are 5 ≤ 6 and 1 ≤ 2. All pass. The remaining optimal costs from S, A, B and T are 6, 6, 2 and 0. The estimates 3, 5, 1 and 0 never exceed them.

</details>

**3. Break the guarantee** Change only the estimate at B to five minutes. What happens to the ordering? Explain the error if the program stops on removing T.

<details>
<summary>Check step 3</summary>

B now has priority nine. A comes first at seven and offers T a cost of eight. T is selected before B. The result would be eight minutes despite a six-minute route through B. The new estimate of five exceeds B's remaining cost of two. Check the speed bound or use zero where no safe estimate is available.

</details>

**Quick check** An edge u → v costs 4 minutes and h(v) = 3 minutes. What is the largest h(u) that passes the consistency test on this edge?

- A. 7 minutes
- B. 4 minutes
- C. 1 minute

<details>
<summary>Answer and reasoning</summary>

**A.** Consistency here requires h(u) ≤ 4 + 3. Seven minutes reaches the bound. Check every other edge and the goal separately.

- **If you chose B** A consistent estimate can include both the next edge and the estimated cost left at its far end. Use both terms.
- **If you chose C** Subtracting the estimates checks a difference. The question asks for the largest starting estimate compatible with this directed edge.

</details>

## 06 · Travel-time catchments

An isochrone connects places with the same minimum travel time from a source. A travel-time catchment includes all places reachable in that much time or less. On a network, compute the shortest time to each vertex and stop expanding beyond the limit. A boundary may cut through an edge. A smoothed polygon is an approximation and may incorrectly include unreachable space across a barrier.

### Build a catchment from arrival times

A circular buffer assumes movement is possible in every direction at a uniform cost. A network model uses the routes a traveller can actually follow. From the source, compute the minimum time to each vertex. Every finite label within the budget belongs in the catchment.

Choose the direction carefully. A map of places reachable from a hospital describes outward journeys. A map of people who can reach the hospital needs the reverse direction. For a directed graph with fixed costs, reverse each edge and search outward from the hospital to calculate the original inward times.

### Find the reachable parts of an edge

For a uniform edge taking ten minutes, reaching its start with three minutes left lets you travel 30% of its length. If the edge is two-way, try the same calculation from the other end. The two reachable portions can meet, overlap or leave a gap.

Suppose 40% is reachable from one end and 70% from the other. The edge is fully covered. Adding the two fractions gives 110%, so count the overlap only once. With a one-way link the downstream endpoint may have a short path from a different street and still offer no way back along that edge.

A fixed wait at an entrance changes the calculation. Subtract the wait before converting remaining time to a distance. A ferry crossing may have no usable stopping point between terminals. For such a link, partial traversal may have no meaning for access.

### From lines to areas

A polygon drawn around reachable streets is a visual approximation. A convex outline can include a river or an enclosed site with no entrances. When counting facilities, locate them on the network and compute their times directly. Document any distance allowed between an address and its access point.

**Worked example** A traveller reaches junction J in 8 minutes. The next edge takes 6 minutes at uniform speed. A ten-minute budget permits travel through one third of that edge. Omitting every partially reachable edge understates access.

**Try it** From a station, vertices A, B and C have best times of 4, 9 and 16 minutes. A direct edge from B to C takes 7 minutes. Find the reachable fraction of that edge under a twelve-minute budget.

<details>
<summary>Compare your approach</summary>

A and B are reachable. Three minutes remain at B, permitting 3 ÷ 7 of the edge from that end under uniform speed. Check for alternative entries before generalising to a more complex edge.

</details>

**Explore** [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) · Set A to F with both bridges open. Let the search finish. Circle all nodes reachable within 8 minutes, then estimate the fraction of D–E reachable along that edge from D.

<details>
<summary>Check your observation</summary>

A, C, B and D are within budget at 0, 2, 3 and 7 minutes. One minute remains at D on the three-minute edge. At constant speed the reachable segment is one third of its length.

</details>

### Two approaches to a park path

A station reaches the west and east ends of a 600 m path in different times. The path takes ten minutes to walk at uniform speed in either direction. The arrival times below are already the best times from the station.

| End | Arrival time | Remaining at 12 min |
| --- | --- | --- |
| West | 5 min | 7 min |
| East | 9 min | 3 min |

**1. Draw the reachable portions** At a twelve-minute limit, find the lengths reached from each end. Is the entire path reachable?

<details>
<summary>Check step 1</summary>

From West, seven minutes cover 420 m. From East, three minutes cover 180 m. The two parts meet at the point 420 m from West. The entire path is reachable under the inclusive rule.

</details>

**2. Reduce the budget** Repeat at ten minutes. Mark the unreachable gap on a line measured from West.

<details>
<summary>Check step 2</summary>

Five minutes remain at West and one at East. The reachable pieces are 300 m from West and 60 m from East. The gap lies between 300 and 540 m from West and is 240 m long. Both ends are reachable while some interior points are outside the budget.

</details>

**3. Find the exact boundary** A kiosk stands 360 m from West. Find the shortest time to reach it from the station. What happens if the path permits movement only from East to West and the endpoint times stay fixed?

<details>
<summary>Check step 3</summary>

West gives 5 + 6 = 11 minutes. East gives 9 + 4 = 13 minutes. The two-way minimum is eleven. With movement restricted to East to West, only the thirteen-minute approach is available. At twelve minutes the kiosk drops out of the catchment.

</details>

**Quick check** You reach the start of an edge in 8 minutes. Its full travel time is 6 minutes at uniform speed. What fraction can you cover from that end in a 12-minute total budget?

- A. One third
- B. One half
- C. Two thirds

<details>
<summary>Answer and reasoning</summary>

**C.** After eight minutes the remaining four cover 4 ÷ 6 = ⅔ of the edge. This assumes no delay and constant speed.

- **If you chose A** One third is the part of the edge still out of reach at the deadline. Compare the time you have left with the full edge time.
- **If you chose B** How many minutes remain after reaching the start? Compare this with the time needed on this particular edge.

</details>

## 07 · Bridge closures and resilience

A graph bridge in an undirected network is an edge whose removal increases the number of connected components. A physical bridge might have alternate crossings and fail this mathematical test. Even when all vertices remain connected, losing an edge can impose long detours. Measure changes for more than one origin and destination.

### Measure both separation and delay

Draw a network with two banks of a river connected by two crossings. If one crossing remains, travellers can still pass between the banks. A simple connectivity check would report success. A person living beside the closed crossing may face a much longer walk.

A component is a set of vertices joined by paths in an undirected graph. Remove a candidate edge and search from one endpoint. If the other endpoint is no longer reachable, the edge was a bridge. If an alternative path exists, the two endpoints form a cycle with the original edge. That edge is dispensable for connectivity.

The presence of a cycle says little about the length of the detour. Measure the fastest path before and after the change. Report the added time and the ratio. A two-minute delay on a two-minute trip doubles travel time. The same delay on a forty-minute trip adds five percent.

### Test failures that occur together

Two road crossings can share an approach road. Two rail routes can pass through the same station. If that common element closes, both alternatives can fail. Analyse sets of edges that share a physical hazard, construction site or operating dependency.

A cut set disconnects part of the network when its elements are removed together. It is minimal if putting back any one of them restores the original connectivity. The smallest cut by number of links and the most consequential disruption for travellers can be different.

### Count who loses access

Keep unreachable trips separate from finite delays. A mean computed on surviving trips can fall simply because the longest journeys disappeared. Report the number of people affected, the number who lost access and the delay distribution for those still connected.

**Worked example** Two neighbourhoods have crossings north and south. Removing the northern bridge changes a commute from 8 to 20 minutes. The ratio is 2.5 and the added time is 12 minutes. The trip is still possible. In the route planner, remove the northern crossing and then both crossings. The pair is a cut set, a group of edges whose removal disconnects the network. Each crossing alone has an alternative.

**Try it** Draw a triangle with a fourth vertex attached to just one corner. Identify every graph bridge. Then remove the cheapest edge of the triangle and explain what can still change.

<details>
<summary>Compare your approach</summary>

Only the edge leading to the fourth vertex is a bridge. Removing a triangle edge preserves a route around the other two sides, yet the cheapest travel time for its endpoints can increase.

</details>

**Explore** [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) · Record the extra minutes caused by closing the northern crossing for A to F and B to D. Next close both crossings. How would a comparison of average delays conceal a failure?

<details>
<summary>Check your observation</summary>

A to F grows by 1 minute and B to D by 9. With both closed neither trip is possible. Excluding unreachable pairs would hide lost service, while entering zero delay would be misleading. Count those pairs separately.

</details>

### Two crossings and one remote stop

The route planner has two crossings, B–D and C–E. The table gives the shortest travel times for three pairs with both crossings open and with B–D closed. Assume one journey per user and fixed times.

| Trip | Users | Both open | B–D closed |
| --- | --- | --- | --- |
| A to F | 40 | 12 min | 13 min |
| B to D | 10 | 4 min | 13 min |
| B to E | 20 | 7 min | 10 min |

**1. Compare delays** Compute the time increase and ratio for each group. Which experiences the greatest relative increase?

<details>
<summary>Check step 1</summary>

The increases are one, nine and three minutes. The ratios are 13 ÷ 12 ≈ 1.08, 13 ÷ 4 = 3.25 and 10 ÷ 7 ≈ 1.43. B to D has the largest relative and absolute increase. Its travellers lose the direct crossing.

</details>

**2. Weight by journeys** Calculate the total added time across the 70 users. Which group contributes most to the total burden?

<details>
<summary>Check step 2</summary>

A to F adds 40 person-minutes, B to D adds 90 and B to E adds 60. The total is 190 person-minutes, about 2.71 minutes per user. The smallest group contributes the most because its detour is so large.

</details>

**3. Test a shared failure** Both crossings close. No other links join the banks. How should you report access for the three groups? Would reopening just one crossing be enough to restore connectivity?

<details>
<summary>Check step 3</summary>

All 70 journeys become unreachable. Record 70 lost journeys and no finite delay for those trips. Either crossing would reconnect the two banks because each bank remains internally connected. The pair forms a minimal cut. Restoring connectivity alone leaves open the question of how long the trips take.

</details>

**Quick check** A physical bridge closes. Every pair of vertices is still connected, but one trip takes 15 minutes longer. Was its edge a graph bridge in this undirected network?

- A. Yes, its removal increased the shortest travel time
- B. No, the number of connected components stayed the same
- C. Yes, because it was the cheapest crossing for at least one pair

<details>
<summary>Answer and reasoning</summary>

**B.** A graph bridge separates a connected component when removed. This closure causes delay while leaving connectivity intact.

- **If you chose A** A longer detour is an important service effect. The graph definition instead asks whether a route still exists at all.
- **If you chose C** An edge on a shortest path can have a more expensive replacement. Check the effect of removal on reachability.

</details>

## 08 · Choosing a facility on a network

A facility planner must choose between, for example, reducing everyone’s total travel time and protecting the most distant user. A weighted median-style objective minimises total travel time across demand. A centre-style objective minimises the longest trip. Compute actual shortest paths in the correct direction, include all demand points and state how unreachable places are treated before comparing sites.

### Build a travel matrix

Place each demand location in a row and each possible site in a column. Fill the cells with shortest journey times from the demand locations to the candidate sites. If you are planning a mobile service that travels out from a depot, reverse the direction of the journeys.

Multiply each time by the number of users at that origin. Adding a column gives total person-minutes for that candidate. Divide by the total demand to get a mean. With the same users for every site, the two objectives give the same ranking.

A different calculation takes the largest time in a column. It asks what the longest trip would be. A third counts users within a service threshold. A site can win on total travel and still leave a small group far outside the desired limit.

### Keep exclusions visible

If a route does not exist, mark that cell as unreachable. One option is to require a reachable trip for every demand point. Another is to compare served demand first and then minimise time among equally well covered sites. Specify the rule before inspecting the scores.

Think about capacity. The nearest clinic may fill up. An allocation problem with two sites has to decide which people go where and how many visits each site can handle. Choosing the nearest site for every person can overload one of them.

### Test the decision against a new pattern

Demand can change with the time of day, a new housing development or a route closure. Recompute the matrix or the weights to match the scenario. Record which input would have to change to reverse the recommendation. A small difference between the top candidates deserves closer scrutiny.

**Worked example** Nine users live at A and one at B. Site X takes 2 minutes from A and 18 from B. Site Y takes 6 from both. Weighted totals are 9 × 2 + 1 × 18 = 36 and 10 × 6 = 60 person-minutes. X wins on total time while Y wins on the worst trip.

**Try it** Repeat the comparison with five users at each origin. Find the number of A users out of ten at which X first has a strictly smaller total.

<details>
<summary>Compare your approach</summary>

With equal groups, X costs 100 and Y 60 person-minutes. For n users at A, X costs 180 − 16n. It falls below 60 when n exceeds 7.5, so eight users suffice.

</details>

**Explore** [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) · Compare a clinic at B with one at E for one visitor from A and one from F. Compute each total and worst time. Then add a second visitor from F. Does the preferred clinic change?

<details>
<summary>Check your observation</summary>

At B the times are 3 and 9, and at E they are 10 and 2. Both total 12, with B better on the worst trip. Extra demand from F makes the totals 21 and 14. E now wins on total time.

</details>

### A clinic for three communities

A district can choose one clinic site. The table gives a fictional travel matrix in minutes, with demand measured in visits per day. Every site can handle all visits. Assume a single outward journey from each home.

| Origin | Visits | Site X | Site Y |
| --- | --- | --- | --- |
| North | 60 | 3 min | 8 min |
| Centre | 30 | 6 min | 5 min |
| South | 10 | 18 min | 7 min |

**1. Minimise total travel** Calculate the two totals and mean times. Which site is preferred under this objective?

<details>
<summary>Check step 1</summary>

X gives 60 × 3 + 30 × 6 + 10 × 18 = 540 person-minutes. Y gives 60 × 8 + 30 × 5 + 10 × 7 = 700 person-minutes. The means are 5.4 and 7 minutes. X saves 160 person-minutes over the day.

</details>

**2. Protect the longest trip** Compare the worst journeys and the number of visits within ten minutes. Does the recommendation change?

<details>
<summary>Check step 2</summary>

The longest trip is 18 minutes for X and eight for Y. X serves 90 visits within ten minutes. Y serves all 100. A ten-minute requirement for every origin rules out X. Y also wins if the goal is the smallest maximum time.

</details>

**3. Find a demand threshold** Hold North and Centre fixed. Replace the ten South visits with an unknown number n. When does Y first beat X on total travel?

<details>
<summary>Check step 3</summary>

X totals 360 + 18n and Y totals 630 + 7n. Y is strictly cheaper when 11n exceeds 270. At 24 visits X still wins, with 792 against 798. At 25 visits Y wins, with 805 against 810. A forecast near that break-even point could overturn the choice.

</details>

**Quick check** Nine users live at A and one at B. Trips to site X take 2 and 18 minutes, respectively. Site Y takes 6 from both. What minimises the longest trip?

- A. Site Y, with a worst trip of 6 minutes
- B. Site X, with a mean trip of 3.6 minutes
- C. Site X, with a shortest trip of 2 minutes

<details>
<summary>Answer and reasoning</summary>

**A.** The maximum is 18 minutes at X and 6 at Y. X has a lower demand-weighted mean, so changing the objective changes the choice.

- **If you chose B** That mean is correct for X. Which single traveller’s experience does it hide?
- **If you chose C** The shortest trip is the best experience at X. The decision rule asks you to protect the person travelling longest.

</details>
