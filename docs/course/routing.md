# Networks & routing

## 01 · Turning a map into a graph

A graph stores vertices and the edges linking them. For a street network, use vertices at useful decision points and edges for traversable segments. Keep the shape of a curved street as geometry even when it connects just two vertices. A directed edge permits travel in one direction. Add a separate reverse edge only when that movement is possible.

**Worked example** Three stops A, B and C have a two-way street between A and B and a one-way street from B to C. The adjacency lists are A → [B], B → [A,C], C → []. A journey from C to A is impossible with these links.

**Try it** Add a one-way lane from C to A. Write each vertex’s possible first moves. Which journeys require two legs now? Draw the result without making the street through C two-way.

<details>
<summary>Compare your approach</summary>

Only the C list changes, becoming [A]. The journeys A to C and C to B take two legs. Every ordered pair is now reachable, even though some links remain one-way.

</details>

**Quick check** Where should a street graph generally create a decision vertex?

- A. A junction allowing movement between streets
- B. Every pixel in the basemap
- C. Every crossing including disconnected overpasses

<details>
<summary>Answer and reasoning</summary>

**A.** The graph represents allowable movement. Shape points and crossings can be stored without implying a route choice.

</details>

## 02 · Choosing edge costs

A weight converts a segment into the quantity being minimised. For a constant speed in kilometres per hour, trip minutes equal 60 times distance in kilometres divided by speed. Keep costs additive and comparable. Distance, time and price can favour different paths. A turn penalty may depend on which edge the traveller used to arrive. In that case represent the search state as a pair of junction and incoming edge. Two arrivals at the same junction can have different onward costs.

**Worked example** One road is 3 km at 30 km per hour. Another is 4 km at 60 km per hour. Their times are six and four minutes respectively. A delay of three minutes on the second road reverses the ranking.

**Try it** A 2 km route at 12 km per hour has two one-minute waits. A 2.5 km route at 15 km per hour has one 30-second wait. Compare travel times and distances.

<details>
<summary>Compare your approach</summary>

The first takes ten minutes moving plus two waiting. The second takes ten minutes moving plus half a minute waiting. The longer route wins by 1.5 minutes under these assumptions.

</details>

**Quick check** Which objective can breadth-first search optimise on an unweighted graph?

- A. Fewest edges
- B. Minimum total minutes for unequal edge times
- C. Minimum toll for arbitrary prices

<details>
<summary>Answer and reasoning</summary>

**A.** A breadth-first traversal explores layers of equal hop count. Unequal costs require a weighted method.

</details>

## 03 · Dijkstra’s shortest path

With nonnegative edge costs, Dijkstra’s algorithm finalises the smallest unsettled tentative distance. Start with zero at the source and infinity elsewhere. To relax an outgoing edge, compare the known distance to its target with the distance through the current vertex. Keep the smaller value and update its predecessor on improvement.

**Worked example** In the route planner choose A to F with both crossings open. Trace the search. Settling A gives B a label of 5 and C a label of 2 minutes. Settle C next. Going through C gives B a new label of 2 + 1 = 3. Its predecessor changes from A to C. Settling B as soon as it was first discovered would have locked in the wrong cost.

**Try it** Keep stepping through the open network. Record the settled order and the first finite label for F. Where does that label improve? Reconstruct the route backwards from F and check its total against the edge labels.

<details>
<summary>Compare your approach</summary>

Settle A, C, B, D, E, F. From D, F first receives 7 + 6 = 13. E improves from 11 to 10 via D, then offers F a cost of 10 + 2 = 12. Follow F ← E ← D ← B ← C ← A. Read forward and add 2 + 1 + 4 + 3 + 2 = 12 minutes. A search can settle vertices outside the final path too.

</details>

**Quick check** When can a standard Dijkstra search safely stop for a single target?

- A. When a first path reaches the target
- B. Immediately after all source neighbours are inserted
- C. When the target is settled with its minimum tentative value

<details>
<summary>Answer and reasoning</summary>

**C.** Nonnegative remaining costs justify settlement. A discovered target can still be improved until that point.

</details>

## 04 · Queues and running time

A binary min-heap can find the smallest tentative distance without scanning every vertex. One implementation inserts a fresh entry whenever a label improves. An older entry can still be popped later. Skip stale entries whose cost is greater than the current best label. With V vertices and E directed edges you scan at most E links and insert at most E + 1 queue entries. Each heap operation costs at most order log(E + 2), giving O(V + (E + 1) log(E + 2)) time including initialisation. The six-node lab sorts remaining vertices each turn for clarity.

**Worked example** The queue contains (2,C) and (5,B). Settling C yields (3,B). Pop (3,B) next. If (5,B) appears later, the recorded distance of 3 exposes it as stale. Scanning B again would waste work.

**Try it** Estimate storage for a directed graph with 50,000 vertices and 150,000 edges. Compare one four-byte entry per matrix cell with eight bytes per stored edge, ignoring indexing overhead.

<details>
<summary>Compare your approach</summary>

The dense matrix has 50,000² = 2.5 billion cells, or 10 billion bytes. Edge records occupy 150,000 × 8 = 1.2 million bytes. A packed layout with 50,001 four-byte row offsets adds 200,004 bytes before other overhead. The sparse structure wins because most possible links do not exist.

</details>

**Quick check** Why can there be several heap entries for one vertex?

- A. Every vertex has negative weight
- B. The graph must have parallel streets
- C. An improved distance was inserted without removing the old one

<details>
<summary>Answer and reasoning</summary>

**C.** Lazy insertion avoids a decrease-key operation. A best-distance check keeps older entries from causing redundant expansion.

</details>

## 05 · A* search and lower bounds

A* orders candidate vertices by the cost already paid g plus an estimate h of the remaining cost. An admissible estimate never exceeds the true minimum remaining cost. Set h at the goal to zero. If the search closes vertices permanently, check consistency on every edge from u to v. The estimate h(u) must be no larger than the edge cost plus h(v). With this rule, g + h cannot fall as you follow a path. Using h = 0 recovers Dijkstra’s ordering.

**Worked example** Suppose the destination is 6 km away in a straight line and no segment permits more than 60 km per hour. Six minutes is a lower bound on travel time in a model where route distance cannot be shorter than that straight line. At a typical speed of 30 km per hour the estimate becomes twelve minutes. A direct 60 km per hour road would beat that estimate. A typical speed can give an inadmissible heuristic.

**Try it** Compare candidate P with g = 7 and h = 5 against Q with g = 9 and h = 2. Which candidate comes first? If P leads to Q in two minutes, test consistency. Give a reason to question a heuristic based on a road speed limit.

<details>
<summary>Compare your approach</summary>

Q has priority 11, ahead of P at 12. But 5 exceeds 2 + 2, so the estimate at P fails the edge test. Check whether a faster train, ferry or special link is present. A speed bound must apply to the entire model.

</details>

**Quick check** Which heuristic is always admissible for nonnegative remaining costs?

- A. Zero
- B. Double the true remaining cost when positive
- C. An arbitrary fixed hour

<details>
<summary>Answer and reasoning</summary>

**A.** Zero never overestimates, although it offers no guidance towards the goal.

</details>

## 06 · Travel-time catchments

An isochrone connects places with the same minimum travel time from a source. A travel-time catchment includes all places reachable in that much time or less. On a network, compute the shortest time to each vertex and stop expanding beyond the limit. A boundary may cut through an edge. A smoothed polygon is an approximation and may incorrectly include unreachable space across a barrier.

**Worked example** A traveller reaches junction J in 8 minutes. The next edge takes 6 minutes at uniform speed. A ten-minute budget permits travel through one third of that edge. Omitting every partially reachable edge understates access.

**Try it** From a station, vertices A, B and C have best times of 4, 9 and 16 minutes. A direct edge from B to C takes 7 minutes. Find the reachable fraction of that edge under a twelve-minute budget.

<details>
<summary>Compare your approach</summary>

A and B are reachable. Three minutes remain at B, permitting 3 ÷ 7 of the edge from that end under uniform speed. Check for alternative entries before generalising to a more complex edge.

</details>

**Quick check** Which quantity should determine whether a vertex is inside a ten-minute catchment?

- A. The number of streets incident to it
- B. Its minimum travel time
- C. Its map distance alone

<details>
<summary>Answer and reasoning</summary>

**B.** A vertex qualifies if at least one permitted route reaches it within the time budget.

</details>

## 07 · Bridge closures and resilience

A graph bridge in an undirected network is an edge whose removal increases the number of connected components. A physical bridge might have alternate crossings and fail this mathematical test. Even when all vertices remain connected, losing an edge can impose long detours. Measure changes for more than one origin and destination.

**Worked example** Two neighbourhoods have crossings north and south. Removing the northern bridge changes a commute from 8 to 20 minutes. The ratio is 2.5 and the added time is 12 minutes. The trip is still possible. In the route planner, remove the northern crossing and then both crossings. The pair is a cut set, a group of edges whose removal disconnects the network. Each crossing alone has an alternative.

**Try it** Draw a triangle with a fourth vertex attached to just one corner. Identify every graph bridge. Then remove the cheapest edge of the triangle and explain what can still change.

<details>
<summary>Compare your approach</summary>

Only the edge leading to the fourth vertex is a bridge. Removing a triangle edge preserves a route around the other two sides, yet the cheapest travel time for its endpoints can increase.

</details>

**Quick check** A closed edge changes a trip from finite to unreachable. How should the result be reported?

- A. As zero extra minutes
- B. As lost connectivity, separately from finite detours
- C. As an unchanged average

<details>
<summary>Answer and reasoning</summary>

**B.** No finite detour represents a missing route. Count lost access alongside delay for trips that remain possible.

</details>

## 08 · Choosing a facility on a network

A facility planner must choose between, for example, reducing everyone’s total travel time and protecting the most distant user. A weighted median-style objective minimises total travel time across demand. A centre-style objective minimises the longest trip. Compute actual shortest paths in the correct direction, include all demand points and state how unreachable places are treated before comparing sites.

**Worked example** Nine users live at A and one at B. Site X takes 2 minutes from A and 18 from B. Site Y takes 6 from both. Weighted totals are 9 × 2 + 1 × 18 = 36 and 10 × 6 = 60 person-minutes. X wins on total time while Y wins on the worst trip.

**Try it** Repeat the comparison with five users at each origin. Find the number of A users out of ten at which X first has a strictly smaller total.

<details>
<summary>Compare your approach</summary>

With equal groups, X costs 100 and Y 60 person-minutes. For n users at A, X costs 180 − 16n. It falls below 60 when n exceeds 7.5, so eight users suffice.

</details>

**Quick check** Which objective directly limits the slowest user’s trip?

- A. Minimise the maximum travel time
- B. Minimise the number of street names
- C. Minimise the average edge length

<details>
<summary>Answer and reasoning</summary>

**A.** The maximum considers the least accessible demand point explicitly. Total travel time can conceal that experience.

</details>
