# Networks & routing

## 01 · Turning a map into a graph

A graph stores vertices and the edges linking them. For a street network, use vertices at useful decision points and edges for traversable segments. Keep the shape of a curved street as geometry even when it connects just two vertices. A directed edge permits travel in one direction. Add a separate reverse edge only when that movement is possible.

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
