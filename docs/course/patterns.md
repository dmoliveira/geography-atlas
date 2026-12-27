# Spatial statistics

## 01 · Sampling a landscape

A sample is a set of observations used to learn about a larger population or area. Random sampling gives each unit a specified chance of selection. A systematic grid spreads observations, but it can line up with repeating features. Stratified sampling divides the area into groups so rare environments receive deliberate coverage.

### What is the population?

A landscape study might ask how much of a valley is wet, how many ponds support reeds or how often a stream floods. Those questions have different sampling units. A random point samples land area. A list of ponds gives each pond a chance of selection regardless of its size. A record of days samples time.

Suppose one large pond covers most of the water surface and nine small ponds fill the rest. A point chosen uniformly over the water is likely to land in the large pond. A pond chosen uniformly from the list has only a one-in-ten chance of being the large one. State the population before choosing the sample.

### Design visits that cover space

A simple random sample can leave gaps or place several points close together. A systematic sample uses regular spacing, often with a random starting position. It can cover the area more evenly. If the spacing matches a repeating pattern such as rows of crops, the grid may repeatedly sample the same part of the pattern.

Stratification starts with known groups. A team can reserve visits for wetland, woodland and pasture, then sample independently inside each group. A small group receives enough visits for a comparison. For an area-wide estimate, weight each group mean by the area it represents.

Think about how the team reaches the points. A convenience sample beside roads may miss remote slopes. If a planned point is inaccessible, log that fact. Quietly substituting an easier one can alter the population being sampled.

### Separate coverage from certainty

A sample mean is an estimate. More independent visits can reduce random error. Nearby observations can share the same soil, vegetation and weather, so a cluster of visits may give less new information than its count suggests. Compare the map of sampled points with the map of the intended study area.

### When a regular grid matches the landscape

A field has alternating strips of maize and grass, each 10 m wide. A surveyor walks across the strips and samples every 20 m. The first point lands in maize. Every point after that lands in maize too. A neat pattern of visits can give a poor picture of a repeating landscape.

Choose the starting position uniformly within the first 20 m. Half the possible starts lead to maize and half to grass. Averaged over many such surveys, the estimate of the maize share is correct. A single survey still reports either 0% or 100% maize. Adding more points at that same spacing does little to resolve the problem.

Sketch a second design with one random point inside each 20 m interval. Each interval now has a separate draw. Compare this with a grid that samples every 10 m. Check whether the field really has the regular pattern assumed here before trusting the second grid.

**Worked example** A site contains 90 hectares of grass and 10 of wetland. A uniformly random point has probability 0.9 of landing on grass. For ten independent points, the chance of missing the wetland entirely is 0.9¹⁰ ≈ 0.349. Even ten visits leave about a one-in-three chance of missing it. Selecting five locations in each type ensures both are represented but requires area weights for a site-wide average.

**Try it** Mean soil moisture is 20% in grass and 60% in wetland. Compute the area-weighted mean and compare it with a simple mean of the two group means.

<details>
<summary>Compare your approach</summary>

The area-weighted mean is 0.9 × 20 + 0.1 × 60 = 24%. The unweighted result is 40%. The two estimates answer different questions because the groups cover different areas.

</details>

**Explore** [Beneath the Andes](https://dmoliveira.github.io/geography-atlas/#/case/andes) · Set the minimum magnitude to 6.0. Compare the western and eastern sample sizes with those at 5.0. If you could check just two additional records for depth quality, where might they be most informative?

<details>
<summary>Check your observation</summary>

At 6.0 only two western records remain, compared with ten in the east. Both western depths determine that median. Auditing those two checks a fragile result, though it cannot make the sample representative of all earthquakes.

</details>

### A valley soil survey

A class divides a 100 ha valley into three strata. The mean column gives the percentage of water by mass in a synthetic soil sample. Each visit has equal importance within its stratum. The goal is the mean across land area.

| Stratum | Area | Visits | Mean moisture |
| --- | --- | --- | --- |
| Pasture | 70 ha | 10 | 20% |
| Woodland | 20 ha | 10 | 35% |
| Wetland | 10 ha | 10 | 60% |

**1. Compare the estimators** Find the mean of all visits and the area-weighted mean. Which answers the valley question?

<details>
<summary>Check step 1</summary>

Each group has ten visits. The visit mean is (20 + 35 + 60) ÷ 3 ≈ 38.3%. Using area shares gives 0.70 × 20 + 0.20 × 35 + 0.10 × 60 = 27%. The second acknowledges that wetland covers one tenth of the area but supplies one third of the visits.

</details>

**2. Redesign the allocation** Allocate 30 visits in exact proportion to land area. What happens to wetland coverage? If the group means stay the same, what would the visit mean be?

<details>
<summary>Check step 2</summary>

The allocation is 21, six and three. Only three visits remain for wetland, reducing the information available about its variation. With unchanged means the visit average would be (21 × 20 + 6 × 35 + 3 × 60) ÷ 30 = 27%. That agreement depends on the proportional allocation.

</details>

**3. Assess a blind spot** A team loses all wetland visits because the area is inaccessible. Can you still use 27% as a measured valley estimate? Give a more honest summary.

<details>
<summary>Check step 3</summary>

The sampled ninety hectares have an estimated mean of (70 × 20 + 20 × 35) ÷ 90 ≈ 23.3%. The remaining ten hectares have no new measurements. Report the coverage gap. If you use a past wetland mean of 60%, label the result as a scenario and test how it changes with that assumption.

</details>

**Quick check** Wetland covers 10% of a site. You sample five points in wetland and five in grass. What weight should the wetland mean receive in a site-wide area average?

- A. 0.50
- B. 0.90
- C. 0.10

<details>
<summary>Answer and reasoning</summary>

**C.** The target is an area average, so the wetland gets 10% and the grass 90%. The sample counts reflect your field plan. The area weights come from the landscape.

- **If you chose A** Half your observations are in wetland because you oversampled it. Which fraction of the land does that group represent?
- **If you chose B** That fraction describes the other surface. Check that each group mean is multiplied by its own area share.

</details>

**Challenge** A bank alternates between 5 m strips of reeds and 5 m strips of grass. A transect crosses the strips at right angles. Which regular spacing guarantees that successive interior points alternate between covers under this model?

- A. 10 m
- B. 5 m
- C. 20 m

<details>
<summary>Answer and reasoning</summary>

**B.** Each step moves to the same relative position in the next strip. A point in reeds moves into grass and the next returns to reeds. This relies on the stated regular widths and excludes points on boundaries.

- **If you chose A** A move of ten metres completes a whole cycle. Follow a point two metres inside the reed strip through the next three steps.
- **If you chose C** This crosses two complete cycles and can keep all the observations in the same cover.

</details>

## 02 · What counts as a neighbour?

Spatial weights encode which pairs of observations can influence a calculation. Rook neighbours share an edge, while queen neighbours can also touch at a corner. Distance bands and nearest-neighbour rules suit points. The choice represents a hypothesis about a process. An island polygon can have no neighbours under a boundary rule.

### Describe the mechanism of contact

Two grid squares may touch along a side or at a corner. For water moving through a narrow opening at an edge, the distinction matters. For a process spreading outward in all directions, diagonal contacts may be relevant. State the process before choosing a definition of neighbour.

For districts, a shared boundary may connect people who live close together. A river can make that boundary hard to cross. For a travel study, a bridge or ferry link may describe a relationship better than the district outline. A weights matrix can represent either choice.

### From a map to a matrix

Write the same ordered list of places along the top and left of a table. Put one in row i and column j if j is a neighbour of i. Leave the diagonal zero when places cannot be their own neighbours. An undirected adjacency rule gives a symmetric matrix. Each connection appears twice, once in each direction.

With unequal numbers of neighbours, dividing a row by its sum gives each site the same total outward weight. A site with one neighbour gives that neighbour all the weight. If its neighbour has three links, the return weight is only one third. Normalisation can therefore change a symmetric matrix into an asymmetric one.

### Handle the edge and the isolated place

A boundary cell has fewer neighbours because the study ends there. A district might be isolated because it lies on an island. Record the difference between zero neighbours and an unknown connection. For a row with no links, division by the row sum is undefined.

One option is to leave the lag missing for isolated locations. Another is to define a different connection, such as the nearest port. Changing the weights to avoid an empty row changes the question. Make that choice visible.

### Draw neighbours along a river network

Two gauges on opposite banks are 50 m apart. A third gauge lies three kilometres downstream. Which is a neighbour of the first? For a shared storm, geographic proximity could matter. For material drifting with the current, the downstream route is more informative.

Sketch a fork where streams A and B flow into reach C. Let each letter represent a gauge. To describe upstream influence at C, put A and B in row C of the weights matrix. Under a simple downstream-only model, neither A nor B has C as an upstream neighbour. The matrix is asymmetric.

Now put a fourth gauge D immediately below C. A rule using only the next upstream gauge gives D one neighbour, C. A rule including every upstream gauge gives D three. State whether you want direct links or the whole contributing network. The answer can change both the map and the statistic.

**Worked example** At the centre of a three-by-three square grid there are four rook neighbours and eight queen neighbours. A corner cell has two and three respectively. Use 1 for a neighbour and 0 otherwise. Row standardisation divides each nonempty row of weights by its sum. With rook neighbours, each centre weight becomes ¼ and each corner weight becomes ½. The lab keeps the original binary weights.

**Try it** Draw the binary rook matrix for four cells in a two-by-two square, numbered left to right, row by row. Find the row-standardised first row.

<details>
<summary>Compare your approach</summary>

Cell 1 touches 2 and 3 along edges. Row one is [0,1,1,0], becoming [0,0.5,0.5,0]. Rows two and three link to 1 and 4. Row four links to 2 and 3.

</details>

**Explore** [Patterns & neighbours](https://dmoliveira.github.io/geography-atlas/#/lab/patterns) · Start with Split. Count neighbours for the upper-left corner and for row 3, column 3 under Rook and Queen. Predict whether changing the rule adds the same number of neighbours everywhere.

<details>
<summary>Check your observation</summary>

The corner goes from two to three. The interior cell goes from four to eight. The index uses binary links in both directions, so highly connected cells contribute more pairs.

</details>

### Four river gauges on a line

Four gauges lie along a straight bank. The table gives their positions in kilometres along the bank. A distance rule links distinct gauges at most 2 km apart. A second rule selects the single nearest other gauge.

| Gauge | Position |
| --- | --- |
| A | 0 km |
| B | 1 km |
| C | 3 km |
| D | 8 km |

**1. Build the distance matrix** List each pair joined by the first rule. Write the binary rows in A, B, C, D order. Identify the isolated gauge.

<details>
<summary>Check step 1</summary>

A and B are 1 km apart. B and C are exactly 2 km apart. The rows are [0,1,0,0], [1,0,1,0], [0,1,0,0] and [0,0,0,0]. D is isolated. There are two undirected connections and four directed entries.

</details>

**2. Normalise the rows** Find the weight A gives B and the weight B gives A. What happens to D? Does the matrix stay symmetric?

<details>
<summary>Check step 2</summary>

A gives B weight one. B gives A and C one half each. C gives B one. The return weights differ, so the normalised matrix is asymmetric. D has a zero sum. Leave its lag undefined unless a documented alternative is chosen.

</details>

**3. Switch to nearest neighbours** Give the four directed choices. Which links are one-way? What changes if you require both ends to select each other?

<details>
<summary>Check step 3</summary>

A chooses B, B chooses A, C chooses B and D chooses C. The last two links are one-way. Requiring mutual choices leaves only A and B connected. A nearest-neighbour rule can remove an isolated row while introducing a connection over a long distance.

</details>

**Quick check** How many neighbours does a corner cell of a 6 by 6 grid have under Rook and Queen rules, in that order, without wrapping?

- A. 2 and 3
- B. 4 and 8
- C. 2 and 2

<details>
<summary>Answer and reasoning</summary>

**A.** Two cells share an edge with the corner. One more touches it diagonally and qualifies under Queen.

- **If you chose B** Those counts work for an interior cell. Sketch a corner and cross out directions that leave the grid.
- **If you chose C** You counted both edge neighbours. Which additional cell touches the corner cell diagonally?

</details>

**Challenge** Streams A and B meet at C, which flows to D. A matrix row describes all upstream gauges that can influence its site. Which row contains A, B and C?

- A. Row C
- B. Row A
- C. Row D

<details>
<summary>Answer and reasoning</summary>

**C.** Both branches reach C and then D, so the full upstream set of D is A, B and C. If the rule used only direct links, D would list C alone.

- **If you chose A** This site has two gauges upstream. A row for upstream links excludes the site itself.
- **If you chose B** A is a source in this network. Trace the arrows backwards from the site whose row you want to fill.

</details>

## 03 · A spatial lag

A spatial lag at one site is a weighted sum of values at neighbouring sites. When the weights in a row sum to one and are nonnegative, the lag is a weighted mean. A high local value beside low neighbours can highlight an anomaly. Inspect the data before treating a contrast as an error.

### Read a lag as a local comparison

Suppose a sensor reports a temperature of 24°C. The four nearby sensors report values near 20°C. You could describe the first site as about four degrees warmer than its surroundings. A spatial lag makes the words “nearby” and “surroundings” explicit.

Take the row of weights for the site. Multiply each neighbour's value by its weight and add the results. In matrix notation this is one row of the product W times x, where W contains the weights and x is the column of observations. Repeating it for every row gives a new map.

With nonnegative weights summing to one, the lag must lie between the smallest and largest neighbour values. Use that fact to check a calculation. A lag above the maximum may be a weighted sum with a different normalisation.

### Keep the centre out of the calculation

For an anomaly check, exclude the site's own value. Including it pulls the neighbourhood estimate towards the observation and shrinks the difference you want to measure. A smoothing operation can deliberately include the centre. State which operation you used.

If a neighbour is missing, dropping its contribution can leave a row with total weight below one. Reweight the remaining observations if you want their mean and report the reduced support. If every value is missing, there is no local estimate.

### Compute a lag from a short list

The function below works with a list of value and weight pairs. It divides by the sum of the available weights and returns a missing result if none remain. Try removing the largest value and compare the change with the worked problem.

```js
function lag(pairs) {
  let total = 0, weight = 0
  for (const [value, w] of pairs) {
    if (value === null) continue
    total += value * w
    weight += w
  }
  return weight === 0 ? null : total / weight
}
console.log(lag([[12, 1], [16, 2], [20, 1]]))
```

### Follow the same averaging rule twice

Three stations sit on a line in the order A, B, C. A and C each have one neighbour. B has two. Their readings are 6, 12 and 18. Give each neighbour an equal share of its row. The first spatial lag is 12 at A, the mean of 6 and 18 at B, and 12 at C. Every lag is 12.

Change C to 30. The first lag becomes [12, 18, 12]. Apply the same weights to those results. The second lag is [18, 12, 18]. The value at A now reflects both its original reading and the reading at C. A two-step walk from A goes through B and can come back to A.

The program calculates both passes. Replace the inputs with [0, 1, 0] and follow the value through a third pass. This example alternates. Repeated averaging without a contribution from the current site can behave very differently from smoothing that includes it.

```js
const lag = ([a, b, c]) => [b, (a + c) / 2, b]
const first = lag([6, 12, 30])
console.log(first, lag(first)) // [12, 18, 12] [18, 12, 18]
```

**Worked example** Four neighbours report 8, 10, 12 and 14 units. With weights of ¼ the lag is (8 + 10 + 12 + 14) ÷ 4 = 11. Using binary weights of 1 instead would give the sum, 44. If the central reading is 25, the local difference is +14. A different neighbourhood definition can change this contrast.

**Try it** Give the 14-unit neighbour weight 0.4 and each other neighbour weight 0.2. Recompute the lag and explain the direction of change.

<details>
<summary>Compare your approach</summary>

The result is 0.2 × (8 + 10 + 12) + 0.4 × 14 = 11.6. Extra weight on the largest neighbour pulls the estimate upward. Check the weights sum to one.

</details>

**Explore** [Patterns & neighbours](https://dmoliveira.github.io/geography-atlas/#/lab/patterns) · With Split and Rook, take the mean of the four neighbours of row 3, column 3. Flip the eastern neighbour at row 3, column 4. Compute the local mean again before inspecting the overall mean.

<details>
<summary>Check your observation</summary>

Three high and one low neighbour give a local mean of 0.75. Flipping the eastern cell makes it 1. The grid mean rises by just 1/36, from 0.5 to about 0.528.

</details>

### A warm patch beside a river

A weather station reads 23°C. Three nearby stations report the values below at the same time. The class gives the eastern station extra weight because it shares the same land cover as the centre.

| Neighbour | Temperature | Weight |
| --- | --- | --- |
| North | 12°C | 0.25 |
| East | 16°C | 0.50 |
| South | 20°C | 0.25 |

**1. Compute the lag** Calculate the weighted mean and subtract it from the centre. Compare with an equal-weight mean.

<details>
<summary>Check step 1</summary>

The weighted contributions are 3, 8 and 5°C. They sum to 16°C, so the centre is 7°C warmer. The equal-weight average is also 16°C. The extra weight falls on the middle value, and the other two deviations cancel.

</details>

**2. Lose a neighbour** The southern sensor stops reporting. What value would a program produce by simply dropping that term? What is the correctly normalised mean for the remaining two?

<details>
<summary>Check step 2</summary>

Dropping the term gives 11°C with a weight sum of 0.75. Dividing by 0.75 gives about 14.67°C. The new local contrast is about +8.33°C. The larger contrast partly reflects the change in support.

</details>

**3. Test a different process** A west wind carries air from an unmeasured area into the centre. What would you change in the comparison? Explain why the positive contrast alone cannot establish a sensor fault.

<details>
<summary>Check step 3</summary>

Measure conditions upwind and try weights that reflect the direction of transport. Compare the new lag with the original one. Shade, surface materials and exposure can create a real local temperature contrast. Repeated measurements and an independent instrument would help test for an equipment problem.

</details>

**Quick check** A cell has two neighbours with values 4 and 12. Their respective weights are 0.75 and 0.25. What is the spatial lag?

- A. 8
- B. 10
- C. 6

<details>
<summary>Answer and reasoning</summary>

**C.** The lag is 0.75 × 4 + 0.25 × 12 = 3 + 3 = 6. It lies closer to the more heavily weighted neighbour.

- **If you chose A** That is the unweighted mean. The smaller value has three times as much influence in the stated weights.
- **If you chose B** This gives the larger neighbour the greater weight. Match each weight to its original value before multiplying.

</details>

**Challenge** On the same three-station line the readings are [2, 8, 14]. Each site averages its immediate neighbours, excluding itself. What is the value at A after two passes?

- A. 2
- B. 14
- C. 8

<details>
<summary>Answer and reasoning</summary>

**C.** The first pass gives [8, 8, 8] because B averages 2 and 14. A receives B’s value on the second pass, so its value remains 8.

- **If you chose A** A two-step path can return to A. It can also reach C through B, so account for both branches.
- **If you chose B** That is the value at C. A also contributes to B’s first lag, which A receives on the next pass.

</details>

## 04 · Spatial autocorrelation

Nearby values that resemble one another show positive spatial autocorrelation. Alternation between high and low neighbours suggests negative autocorrelation. To calculate global Moran’s I with the lab’s binary weights, subtract the mean from each of n values. Sum the squared deviations to get S. For each directed neighbour link multiply the two deviations. Sum those products to get P and count the links to get W. Then I = (n ÷ W) × (P ÷ S). A constant grid has S = 0, so I is undefined.

### Look at pairs of deviations

Imagine two neighbours both warmer than the regional mean. Their deviations are positive and their product is positive. Two cooler neighbours also give a positive product. A warm site beside a cool one gives a negative product. Moran's I combines these local comparisons across the network.

The sum of squared deviations describes variation in the values. The sum of neighbour products describes how that variation is arranged. If you shuffle the same numbers among the places, the mean and sum of squares stay fixed. The neighbour products can change.

Count links in the same way in the numerator and the weight total. For a symmetric graph you can count each pair once in both sums or twice in both. Mixing the two conventions doubles or halves the index.

### Compare the observed arrangement with alternatives

A positive value suggests nearby observations tend to fall on the same side of the mean. A negative value suggests a tendency to alternate. The exact range and the expected value depend on the weights and sample size. A value of zero is a poor universal reference.

For a random-labelling test, hold the locations, links and set of observed values fixed. Redistribute the values, compute the index each time and compare with the original. Specify whether you are looking for unusually high, unusually low or unusually extreme values before seeing the results.

For a tiny map you can enumerate every distinct arrangement. For a large map use repeated random permutations. Report the number of permutations and how you handled ties. The procedure assumes the labels can be exchanged under the proposed null model.

### Interpret the limits

A regional trend can make neighbouring places similar. So can shared measurement errors or a common environmental process. A global index does not locate individual clusters or establish a cause. Look at the map and test alternative neighbourhood definitions.

### Read a Moran scatterplot

Take the deviations from the mean at four sites on a line, [−1, −1, +1, +1]. Give every row of the neighbour matrix a total weight of one. The two ends each have a single neighbour. The middle sites average two neighbours with opposite signs. The lag of the deviations is [−1, 0, 0, +1].

Plot each deviation horizontally and its lag vertically. The first site appears at (−1, −1), the last at (1, 1). The other two sit on the horizontal axis. In the upper-right and lower-left quadrants, the site and its lag share the same sign. In the other two, their signs differ.

Fit a line through zero. Its slope is the sum of deviation times lag divided by the sum of squared deviations. Here that is 2 ÷ 4 = 0.5. With row weights summing to one and no isolated sites, the total weight equals the number of sites, so this slope gives Moran’s I. The lab uses binary weights. Changing the weights changes the result.

**Worked example** Put four sites on a line with neighbour pairs 1–2, 2–3 and 3–4. For values [1,1,3,3] the deviations are [−1,−1,1,1]. The three products are +1, −1, +1. Count both directions, giving W = 6 and P = 2. All four squared deviations equal 1, so S = 4. The result is (4 ÷ 6) × (2 ÷ 4) = ⅓.

**Try it** Reorder the same values as [1,3,1,3] and calculate I again. What stayed constant? In the lab, try Checkerboard with Rook neighbours. Predict the effect of adding diagonals with Queen.

<details>
<summary>Compare your approach</summary>

All six directed products are −1, so I = (4 ÷ 6) × (−6 ÷ 4) = −1. The mean, spread and links are unchanged. The lab’s checkerboard also gives −1 with Rook. Diagonals link equals, bringing I to about −0.091 with Queen. To test for unusually high I under random labelling, keep the links fixed, shuffle the values repeatedly and count results at least as high as the observation.

</details>

**Explore** [Patterns & neighbours](https://dmoliveira.github.io/geography-atlas/#/lab/patterns) · Set Rook. Compare Split with Scattered. Reconstruct the second index using the displayed sum of neighbour products, weight count and sum of squares. Which term changed sign?

<details>
<summary>Check your observation</summary>

Both inputs have mean 0.5 and squared deviations summing to 9. The product sum goes from 24 to −8. The index changes from 0.8 to (36 ÷ 120) × (−8 ÷ 9), about −0.267.

</details>

### Six possible maps

A two-by-two grid contains two high readings of 3 and two low readings of 1. The table represents the top and bottom rows. Use edge neighbours and count both directions.

| Row | Left | Right |
| --- | --- | --- |
| Top | 3 | 3 |
| Bottom | 1 | 1 |

**1. Calculate the observed index** Find the mean, the sum of squared deviations, the number of directed links and the sum of their products.

<details>
<summary>Check step 1</summary>

The mean is 2. The deviations are +1, +1, −1, −1 and the squared sum is 4. There are four shared edges or eight directed links. The two horizontal edges give positive products and the two vertical edges negative products. They cancel, so the index is zero.

</details>

**2. Rearrange the values** Put the two high readings on opposite corners. Recalculate the index. Then count how many of the six distinct arrangements have this pattern.

<details>
<summary>Check step 2</summary>

Every edge now joins opposite signs. The directed sum is −8, giving (4 ÷ 8) × (−8 ÷ 4) = −1. Either diagonal can contain the two high readings, so two arrangements have this index. The four arrangements with an adjacent high pair all give zero.

</details>

**3. Evaluate the evidence** Under equally likely random arrangements, find the average index. What fraction of arrangements are at least as high as the original map's value?

<details>
<summary>Check step 3</summary>

The average is (4 × 0 + 2 × (−1)) ÷ 6 = −1/3. Four of six arrangements are at least as high as zero. A zero index here is above the random-labelling average and quite common. A strong claim of unusual clustering would have little support from this test.

</details>

**Quick check** Every cell in the lab grid has value 1. Why does Moran’s I have no numerical value?

- A. The total number of neighbour links is zero
- B. The sum of squared deviations is zero
- C. The sum of cell values is zero

<details>
<summary>Answer and reasoning</summary>

**B.** All values equal their mean. Each deviation is zero, making the normalising sum of squares zero. A field with no variation cannot supply this index.

- **If you chose A** The grid geometry and links remain in place when the values change. Examine the differences from the mean instead.
- **If you chose C** There are 36 ones, so their total is 36. Look at each value after subtracting the mean.

</details>

**Challenge** A site has a deviation of +4 and its weighted neighbours have a mean deviation of −2. What does its point in a Moran scatterplot tell you?

- A. The site is above average and its neighbourhood is below average
- B. The site and its neighbours are both above average
- C. The whole region has negative spatial autocorrelation

<details>
<summary>Answer and reasoning</summary>

**A.** The point lies at (4, −2) in the lower-right quadrant. The local product is negative. The sign of the global statistic depends on the other sites too.

- **If you chose B** Read the two axes separately. A negative lag of deviations means the neighbourhood average is below the overall mean.
- **If you chose C** The local product contributes to the global sum. Other sites may have positive products of larger magnitude.

</details>

## 05 · Interpolation and distance

Interpolation estimates a value between observations. In inverse-distance weighting, or IDW, the influence of each sample decreases with distance raised to a chosen power. Divide by the sum of weights. Handle a query exactly on a measured point explicitly to avoid division by zero. A higher power concentrates influence locally.

### Choose what distance represents

Rain gauges measure at particular locations. A map between them requires a rule for estimating unknown values. Inverse-distance weighting starts from the idea that nearby observations tend to be more informative than distant ones. The assumption is useful to test, especially where terrain interrupts a pattern.

For power one, divide one by each distance. For power two, divide one by the squared distance. If a station is twice as far away as another, it receives half as much weight at power one and a quarter as much at power two. Divide by the total weight so that the result stays in the range of the observed values.

Use one distance unit throughout. Multiplying every distance by the same factor changes all the raw weights by a common factor, which cancels. Mixing metres and kilometres in the same calculation changes their relative influence.

### Decide which samples participate

The neighbourhood can include all stations, a fixed number of nearest stations or all sites within a chosen radius. A radius rule can leave a target without observations. A nearest-neighbour rule always finds a site in a nonempty dataset but may reach far across a barrier. Report the search rule and how far the estimate had to reach.

When a target coincides with one station, return its measurement directly. If several stations share the same position with conflicting readings, investigate their dates, heights and calibration. Silently choosing the first one makes the result depend on the order of the file.

### Check a prediction with a hidden station

Hide one measurement, predict it from the others and subtract the prediction from the observation. Repeat for each station. This is leave-one-out validation. A good fit at the original points tells you very little about an exact interpolator. The held-out checks show how well it predicts away from those points.

### Measure how pairs differ with distance

Before choosing an interpolation rule, ask whether nearby gauges tend to agree. Consider four stations on a line one kilometre apart. Their daily rainfall amounts are 10, 12, 14 and 16 mm. Every pair one kilometre apart differs by 2 mm. Every pair two kilometres apart differs by 4 mm.

For each distance, square each pair’s difference, average the squares and divide by two. This gives an empirical semivariance. At one kilometre it is 2 mm². At two kilometres it is 8 mm². At three kilometres the only pair differs by 6 mm, giving 18 mm². Plot these values against distance to make a simple empirical semivariogram.

Notice that the longest distance has only one pair. Also notice the steady increase in rainfall from one end of the line to the other. A broad trend can produce rising differences. In a two-dimensional survey check pairs in different directions, and inspect the map for trends before choosing a model.

**Worked example** Two stations record 10 and 30 mm at distances of 1 and 2 km. At power one, weights are 1 and 0.5. The estimate is (10 + 15) ÷ 1.5 ≈ 16.67 mm. At power two the weights are 1 and 1 ÷ 2² = 0.25. The result is (10 + 7.5) ÷ 1.25 = 14 mm.

**Try it** Estimate at the midpoint for both powers. Then predict a failure of this method when a mountain ridge lies between a station and the query point.

<details>
<summary>Compare your approach</summary>

The weights match at the midpoint, so both estimates give 20 mm. Simple distance weights can borrow information across a rain shadow. Test a method using elevation or a barrier against held-out stations.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · Use row 11, column 13. Open Check the first step. Treat the source as unknown and estimate it from just the east and west neighbours, 50 m away. Compare your estimate to the source.

<details>
<summary>Check your observation</summary>

The east and west heights are 325 and 383 m. Equal distances give equal weights, so the estimate is 354 m. It exceeds the observed 353 m by one metre. This is one check at one location.

</details>

### A rain estimate between three stations

A fourth station is temporarily hidden. Its recorded depth is 18 mm. The table lists distances from that target and the daily rainfall at three other gauges. Treat the data as simultaneous observations on a flat plane.

| Gauge | Distance | Rain |
| --- | --- | --- |
| A | 1 km | 12 mm |
| B | 2 km | 24 mm |
| C | 4 km | 36 mm |

**1. Weight by distance** Use power one. Multiply all raw weights by four to simplify the arithmetic. Find the estimate and the observed minus predicted error.

<details>
<summary>Check step 1</summary>

The scaled weights are 4, 2 and 1. The weighted sum is 48 + 48 + 36 = 132. The estimate is 132 ÷ 7 ≈ 18.86 mm. The residual is about −0.86 mm. The interpolator slightly overpredicts the hidden gauge.

</details>

**2. Give closer stations more influence** Repeat with power two. Multiply the raw weights by 16. Does the estimate improve at this particular target?

<details>
<summary>Check step 2</summary>

The weights become 16, 4 and 1. The weighted sum is 192 + 96 + 36 = 324. Divide by 21 to get about 15.43 mm. The residual is +2.57 mm. The absolute error grows, because A's low value receives much greater weight.

</details>

**3. Change the neighbourhood** A ridge separates C from the target. Exclude C and recalculate both estimates. Which of the four predictions is closest? Can a single target select the best general method?

<details>
<summary>Check step 3</summary>

Power one gives (2 × 12 + 24) ÷ 3 = 16 mm. Power two gives (4 × 12 + 24) ÷ 5 = 14.4 mm. The first calculation with all three stations was closest to 18 mm. Test more stations on both sides of the ridge before choosing a general rule. The barrier may matter more elsewhere.

</details>

**Quick check** A station 1 km away reports 10 mm and one 3 km away reports 30 mm. What happens if the inverse-distance power increases from one to two?

- A. The estimate moves towards 10 mm
- B. The estimate moves towards 30 mm
- C. The estimate stays at the simple average

<details>
<summary>Answer and reasoning</summary>

**A.** The nearer weight stays at 1 while the farther weight falls from ⅓ to ⅑. The estimate drops from 15 mm to 12 mm.

- **If you chose B** The more distant station’s weight changes from one third to one ninth. Which observation is gaining influence?
- **If you chose C** A midpoint would give equal weights. Are the two stations equally far from this query point?

</details>

**Challenge** At a given separation two pairs of stations have rainfall differences of 2 and 6 mm. What is the empirical semivariance for that separation?

- A. 8 mm²
- B. 10 mm²
- C. 20 mm²

<details>
<summary>Answer and reasoning</summary>

**B.** The squared differences are 4 and 36. Their mean is 20, and half of that is 10 mm². The squared unit belongs to the semivariance.

- **If you chose A** Squaring the mean difference loses the variation between pairs. Square each difference before finding their average.
- **If you chose C** This is the mean squared difference. The semivariance uses half that quantity.

</details>

## 06 · Changing boundaries, changing results

Aggregating the same observations into different regions can change patterns and correlations. This is the modifiable areal unit problem (MAUP). A scale effect comes from changing group size. A zoning effect arises from redrawing groups at a similar size. A robust analysis tests several reasonable choices and explains the intended decision unit.

### Distinguish data from the districts that contain them

A street count can be assigned to a neighbourhood, a school area or a transport zone. Each boundary system produces a new set of regional averages. A high value can be diluted by adding a large area with low values. A boundary can also put two distinct populations into separate groups and make a contrast clearer.

When the number or size of regions changes, you are testing a scale effect. When the number stays fixed and the grouping changes, you are testing a zoning effect. Try both on the same small dataset. Keep the original units available so you can see which variation disappears.

### Check what the denominator does

To combine two rates, add the numerators and denominators separately. A rate of 10% among ten households represents one household. A rate of 50% among a hundred represents fifty. The combined rate is 51 ÷ 110 ≈ 46.4%. Averaging 10% and 50% gives 30%, the mean of the two regional rates.

The difference matters when a planner changes district boundaries. A rate based on population may shift even when the land area stays the same. For a density, area is the denominator. For the share of people affected, use the relevant population.

### Avoid attributing a district average to a person

A district with a high share of renters and a high share of bus riders does not establish that its renters use the bus. To answer that question, you need observations linking the two characteristics for the same people. This mistake is called the ecological fallacy.

A comparison across maps can still reveal which decisions depend on the boundaries. If a funding rule selects different places under two reasonable districts, describe that sensitivity to the decision maker.

### What can a district total tell us about an individual?

A district has 100 residents in a classroom survey. Sixty are renters and 50 use the bus. How many people belong to both groups? Start by placing as many bus riders as possible among the 40 people who do not rent. At least ten riders must then be renters.

For the largest possible overlap, put all 50 riders among the 60 renters. The number of renters who ride the bus can be anywhere from ten to 50. Both extremes satisfy the published totals. They imply very different answers to a question about travel among renters.

This is one way to see the ecological fallacy, the temptation to infer individual relationships from group statistics. A map of many districts can show an interesting relationship between two district shares. To study individual behaviour, seek evidence that links the two characteristics for the same people, with an appropriate privacy review.

**Worked example** In a two-by-two grid, the top row has values 2 and 2, the bottom 8 and 8. Grouping by rows produces means of 2 and 8. Grouping by columns produces 5 and 5. Both partitions use two regions with equal area.

**Try it** Try a checkerboard with rows [2,8] and [8,2]. Calculate row and column means. What variation is now invisible under either aggregation?

<details>
<summary>Compare your approach</summary>

Every mean is 5. Each paired region still contains a six-unit contrast. Show the fine grid alongside the aggregate if the detail is appropriate to share.

</details>

**Explore** [Beneath the Andes](https://dmoliveira.github.io/geography-atlas/#/case/andes) · Show medians at magnitude 5.0. Move the west–centre boundary from 70° W to 69.75° W. Track both medians and explain how they can change when the dots have stayed still.

<details>
<summary>Check your observation</summary>

Four events change groups. The western median rises from 28.56 to about 34 km and the central median rises from 108.34 to 108.93 km. The comparison depends on which observations each boundary gathers together.

</details>

### Four blocks and two maps

A town records unserved households in four blocks of equal land area. The blocks form a square. Compare two districts drawn by rows with two drawn by columns. All figures are fictional.

| Block | Households | Unserved |
| --- | --- | --- |
| Northwest | 100 | 40 |
| Northeast | 300 | 60 |
| Southwest | 300 | 30 |
| Southeast | 100 | 10 |

**1. Draw the row districts** Calculate the rates for North and South. Which qualifies for an area-wide programme using a threshold of at least 20%?

<details>
<summary>Check step 1</summary>

North has 100 of 400 households unserved, or 25%. South has 40 of 400, or 10%. North qualifies. Every block included in North receives the same district label even though the two block rates differ.

</details>

**2. Draw the column districts** Combine the western and eastern blocks separately. What happens to the programme? Check the total number unserved.

<details>
<summary>Check step 2</summary>

West has 40 + 30 = 70 unserved and East has 60 + 10 = 70. Each has 400 households, so both rates are 17.5%. Neither qualifies. The town still has 140 unserved households. This is a zoning effect because the two alternatives have the same number and area of districts.

</details>

**3. Change scale** Apply the rule to individual blocks and then to the town as a whole. Explain which places change status and why a planner might also report unmet counts.

<details>
<summary>Check step 3</summary>

Northwest has 40% and Northeast 20%, so both qualify. Southwest and Southeast each have 10%. The full town has 140 ÷ 800 = 17.5% and fails the threshold. The programme can disappear through aggregation. Counts show that 40 households in the southern blocks still need service even when their rates fall below the cutoff.

</details>

**Quick check** The same four cells are grouped into two equal-area rows, then two equal-area columns. What explains the changed regional means?

- A. A scale effect from larger aggregation units
- B. A zoning effect with group size held fixed
- C. A sampling effect from replacing observations

<details>
<summary>Answer and reasoning</summary>

**B.** The regions contain different combinations of observations while their sizes remain fixed. This is the zoning component of the modifiable areal unit problem.

- **If you chose A** Count the cells in each group before and after the redraw. Did the size of a group change?
- **If you chose C** Track the four original values. All four remain present in both arrangements. What changed about the pairs?

</details>

**Challenge** A group of 100 people includes 70 cyclists and 60 people who live near a station. What is the smallest possible number who belong to both groups?

- A. 0
- B. 60
- C. 30

<details>
<summary>Answer and reasoning</summary>

**C.** At most 30 of the 60 people living near a station can be non-cyclists. The other 30 must be cyclists. The totals establish this lower bound without identifying particular people.

- **If you chose A** There are only 30 non-cyclists. Try placing all 60 people who live near a station in that group.
- **If you chose B** This is the largest possible overlap. For the smallest, place as many people as possible outside the cycling group.

</details>

## 07 · Training and testing across space

A prediction model can look impressive when neighbouring samples share local conditions. A random split may place nearly identical sites in training and testing. Spatial blocking holds out whole areas to test transfer to unfamiliar places. Choose a split that resembles how predictions will be used and fit preprocessing only on training data.

### Start with the prediction a model must make

Suppose you want to predict tomorrow's temperature at a station with years of records. Holding out the last week at that station is a useful test. For a new station across a ridge, the relevant test involves locations the model has never encountered. The two tasks give the model different information.

A random split can place observations from the same place and hour in both sets. Even nearby sites may share elevation, sun exposure or a local storm. A model that recognises this shared context can perform well on the random holdout and struggle elsewhere.

Draw the sample locations on a map. Choose groups that reflect the deployment problem. A group might be a field, a valley, a satellite scene or a whole season. Keep every observation from a held-out group together. Repeat with a different group withheld each time.

### Prevent a test answer from entering training

An average calculated from all target values before the split can carry information from the test area. So can a feature that averages nearby observations if those include the very values being predicted. Construct these features using only permitted data.

Fit a scaling rule on training observations and apply the same rule to the test set. Do the same for missing-value replacement and variable selection. Choose the model's settings within the training set. Use an independent test for the final comparison.

### Inspect the distance to the training data

A boundary between two blocks can split two nearly identical neighbouring sites. If the target is far from the nearest known observation, a gap between the training and test areas may be appropriate. A larger gap also leaves less training data. Report the distances actually tested and where the errors are largest.

### Give the model a simple rival

A temperature model has a mean absolute error of 2°C in a held-out valley. Is that useful? A simpler model might use the same prediction for every site. Compare both on exactly the same held-out observations before deciding whether the extra inputs help.

Suppose the mean temperature in the training valleys is 15°C. Three held-out readings are 12, 18 and 21°C. A constant prediction of 15°C gives absolute errors of 3, 3 and 6°C, averaging 4°C. The more complex model halves that error in this valley.

Repeat the comparison in each fold. Recompute the simple prediction from the training data for that fold alone. A baseline that uses the held-out valley’s own mean would rely on the measurements you are trying to predict. If you expect a new valley to have a different elevation, also try a baseline based on elevation.

**Worked example** With 100 measurements from ten fields, a random split can put samples from every field in both sets. Holding out two entire fields better tests a claim about predicting in a new field. It may give a larger error and a more relevant estimate.

**Try it** Design a split for predicting next year’s temperature in a previously unmeasured valley. Explain why a random split of hourly readings can mislead.

<details>
<summary>Compare your approach</summary>

Suppose year 6 in valley C is the target. Train on years 1–5 outside C. Keep all earlier readings from C out of training too. Choose settings using earlier years and other held-out valleys, fit scaling on training rows alone and score year 6 in C just once. Adjacent hours and nearby stations share conditions that make random holdouts unusually easy.

</details>

**Explore** [Patterns & neighbours](https://dmoliveira.github.io/geography-atlas/#/lab/patterns) · Use Split as a map of high and low outcomes. Imagine holding out only column 6, then holding out columns 4 to 6. Which values does the training set contain in each case?

<details>
<summary>Check your observation</summary>

The first split leaves examples of both outcomes in training and tests next to a low column. The second leaves only highs for training. A spatial holdout can expose a lack of coverage. Check class balance before interpreting the score.

</details>

### Predicting in an unfamiliar valley

A team holds out each of three fictional valleys in turn. It fits its model using the other two. The table gives the number of sites in the test valley and the mean absolute error in degrees Celsius for two methods evaluated on the same sites.

| Held-out valley | Sites | Model A | Model B |
| --- | --- | --- | --- |
| North | 10 | 1°C | 2°C |
| Central | 30 | 2°C | 2°C |
| South | 10 | 5°C | 2°C |

**1. Compare the folds** Which model performs better in each valley? Calculate the mean of the three valley errors for each model.

<details>
<summary>Check step 1</summary>

A wins in North, the two tie in Central and B wins in South. The equal-valley averages are (1 + 2 + 5) ÷ 3 ≈ 2.67°C for A and 2°C for B. The averages treat the valleys as equally important.

</details>

**2. Weight each site equally** Compute the mean absolute error over all 50 sites. What changes if the next deployment is expected to resemble South?

<details>
<summary>Check step 2</summary>

Model A has a total absolute error of 10 × 1 + 30 × 2 + 10 × 5 = 120°C across the sites, averaging 2.4°C. B averages 2°C. For a place like South the relevant contrast may be 5 versus 2°C. Report the local disadvantage rather than relying on the overall mean alone.

</details>

**3. Audit a feature** A colleague calculated the mean of each valley's observed temperatures and gave it to the model as an input. Can this feature be used for a completely unmeasured valley? Propose an alternative.

<details>
<summary>Check step 3</summary>

A new valley supplies no observed temperatures for that mean. Using its test observations would leak the answers. Try elevation, latitude or a forecast from a source available at prediction time. Refit each fold with the new feature and compare the held-out results again.

</details>

**Quick check** Which test best estimates performance next year in a valley with no prior observations available to the model?

- A. Randomly split hourly readings across all valleys and years
- B. Train on earlier years elsewhere, then test a later year in this valley
- C. Train on earlier years in all valleys, then test here the next year

<details>
<summary>Answer and reasoning</summary>

**B.** Keep the entire evaluation valley and future period out of training and tuning. The test now asks for transfer to an unfamiliar place at a later time.

- **If you chose A** Nearby hours can share weather patterns, and the same valley can appear in both sets. What would actually be available when predicting?
- **If you chose C** Time is separated, but the model still knows the test valley from earlier readings. Hold out the place as well as the future.

</details>

**Challenge** A model has mean absolute error 2.4°C on new sites. A simple baseline has error 3.0°C on those same sites. What is the reduction relative to the baseline?

- A. 0.6%
- B. 20%
- C. 80%

<details>
<summary>Answer and reasoning</summary>

**B.** The error falls by 3.0 − 2.4 = 0.6°C, which is 0.6 ÷ 3.0 = 20% of the baseline error. The result describes these tested sites.

- **If you chose A** The difference is 0.6°C. Divide by the original error to convert that difference into a fraction.
- **If you chose C** That is the fraction of the baseline error that remains. The reduction is the complementary share.

</details>

## 08 · Error maps and uncertainty

A residual is an observed value minus a prediction under the convention used here. For mean absolute error (MAE), drop the signs and average. For root mean squared error (RMSE), square each residual, average those squares and take the square root. Both report the original unit. RMSE puts extra weight on large errors. A map of signed residuals can reveal a systematic regional bias even when the average error across the study area is near zero.

### Keep the sign until you have inspected the map

Suppose a model predicts 22°C and a sensor records 19°C. With observed minus predicted as the convention, the residual is −3°C. A negative residual means the model predicted too high. A positive one means it predicted too low.

Averaging signed errors gives a measure of direction. Opposite errors can cancel. Mean absolute error measures typical size without signs. Root mean squared error gives larger errors more influence. If a few large misses have serious consequences, examine them directly as well as reporting the summary.

Map the signs with a diverging colour scale centred on zero. Give positive and negative errors equal visual weight. Use the same scale across models. A map that rescales each result separately can make a small improvement look like a major change.

### Ask where a model is uncertain

A prediction interval describes a range of possible values for a new observation under a model. To check coverage, count how often held-out measurements fall inside their intervals. A very wide interval can cover almost everything. Compare coverage and width together.

A small set of observations gives a noisy estimate of coverage. Check whether missed intervals appear in the same region. A model may have acceptable overall coverage and repeatedly fail on a particular coast or hillside.

### Reproduce the error measures

The following program calculates three summaries for residuals in one unit. Run it, then change the order of the values. The three summaries survive the rearrangement. A map of the errors can change completely.

```js
const errors = [-2, -2, 0, 4]
const mean = xs => xs.reduce((a, b) => a + b, 0) / xs.length
const bias = mean(errors)
const mae = mean(errors.map(x => Math.abs(x)))
const rmse = Math.sqrt(mean(errors.map(x => x ** 2)))
console.log(bias, mae, rmse)
```

### Find the places a good average overlooks

A team produces 90% prediction intervals for temperature. In a test of 100 locations, 90 observations fall within their intervals. There are 80 inland locations and 20 on the coast. Every inland observation is covered, but only ten coastal observations are covered.

The overall coverage is 90%. The local rates are 100% inland and 50% near the sea. A user planning field visits near the coast would want to know about the local failures. Map the misses and compare the width of the intervals at both sets of locations.

Next examine the direction of the errors. If all the coastal observations fall below the lower bound, the predictions may be too high there. If the misses occur on both sides, the intervals could be too narrow. These are clues to investigate on fresh data. The counts alone cannot identify the cause.

**Worked example** Errors of −2, −2, +2 and +2 have mean zero and mean absolute error 2. If the negative values cluster along the coast, the model is consistently too high there. Investigate missing coastal processes or sampling differences.

**Try it** For errors of 0, 0, 0 and 8 calculate the mean absolute and root mean squared errors. Compare them to four errors of 2.

<details>
<summary>Compare your approach</summary>

Both sets have a mean absolute error of 2. The first root mean squared error is √(64 ÷ 4) = 4. The second is 2. The square gives the large miss more influence.

</details>

**Explore** [Patterns & neighbours](https://dmoliveira.github.io/geography-atlas/#/lab/patterns) · Start at Constant. Turn four adjacent cells high in one corner to mark large errors. Compare that map with four isolated high cells, one in each corner. Keep Rook selected. Which score sees the rearrangement?

<details>
<summary>Check your observation</summary>

Both have a large-error fraction of 4/36. The adjacent block contributes high–high pairs, while the four corners do not. Moran’s I falls from 0.575 to −0.025 even though the error count stays fixed.

</details>

### A forecast along a coast

Four sites are withheld from training. The table gives air temperatures in °C. Each prediction has a proposed interval extending 2°C either side of the estimate. Include both endpoints.

| Site | Observation | Prediction |
| --- | --- | --- |
| Coast A | 16°C | 18°C |
| Coast B | 17°C | 19°C |
| Inland C | 20°C | 20°C |
| Inland D | 25°C | 21°C |

**1. Map the signs** Calculate the residuals. Compare the mean residual for the entire study with the coastal mean. What does the coast reveal?

<details>
<summary>Check step 1</summary>

The residuals are −2, −2, 0 and +4°C. Their sum is zero. The coastal mean is −2°C and the inland mean is +2°C. The overall mean hides overprediction on the coast and underprediction at one inland site.

</details>

**2. Compare the error sizes** Find MAE and RMSE. Which observation contributes most to the sum of squares?

<details>
<summary>Check step 2</summary>

The absolute values sum to eight, giving MAE of 2°C. The squares sum to 4 + 4 + 0 + 16 = 24. RMSE is √6 ≈ 2.45°C. Inland D contributes two thirds of the sum of squares and deserves a closer look.

</details>

**3. Check interval coverage** Count the observations within their intervals. What happens if the half-width doubles? Can these four observations establish reliable coverage?

<details>
<summary>Check step 3</summary>

Three observations fall inside, including both coastal values on the lower endpoints. Coverage is 75%. Doubling the half-width includes D, giving 100% here, but doubles the interval width from 4°C to 8°C. Test on more independent places before claiming that the intervals reliably describe future errors.

</details>

**Quick check** Residuals are observations minus predictions. Every coastal residual is −3°C while the inland average residual is +3°C. What is the coastal bias in the predictions?

- A. They are 3°C too low
- B. There is no coastal bias
- C. They are 3°C too high

<details>
<summary>Answer and reasoning</summary>

**C.** A residual of −3 means observation − prediction = −3. Predictions exceed observations by three degrees at each coastal site.

- **If you chose A** Try an observed 17°C. What prediction would you subtract from 17 to get −3?
- **If you chose B** Errors elsewhere might cancel the coastal average in a regional total. Focus on the repeated sign within the coast.

</details>

**Challenge** In a validation set, 9 of 10 mountain observations and 72 of 90 valley observations fall in their intervals. What are the overall and mountain coverage rates?

- A. 85% overall and 90% in the mountains
- B. 81% overall and 90% in the mountains
- C. 81% overall and 9% in the mountains

<details>
<summary>Answer and reasoning</summary>

**B.** There are 9 + 72 = 81 covered observations out of 100. Within the mountains the rate is 9 ÷ 10 = 90%. The small mountain sample gives a less precise estimate.

- **If you chose A** This averages two group percentages equally. The valley contains nine times as many observations as the mountains.
- **If you chose C** Nine covered mountain observations contribute nine percentage points to the whole sample. For mountain coverage alone, divide by the ten mountain observations.

</details>
