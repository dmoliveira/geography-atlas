# Spatial statistics

## 01 · Sampling a landscape

A sample is a set of observations used to learn about a larger population or area. Random sampling gives each unit a specified chance of selection. A systematic grid spreads observations, but it can line up with repeating features. Stratified sampling divides the area into groups so rare environments receive deliberate coverage.

**Worked example** A site contains 90 hectares of grass and 10 of wetland. A uniformly random point has probability 0.9 of landing on grass. For ten independent points, the chance of missing the wetland entirely is 0.9¹⁰ ≈ 0.349. Even ten visits leave about a one-in-three chance of missing it. Selecting five locations in each type ensures both are represented but requires area weights for a site-wide average.

**Try it** Mean soil moisture is 20% in grass and 60% in wetland. Compute the area-weighted mean and compare it with a simple mean of the two group means.

<details>
<summary>Compare your approach</summary>

The area-weighted mean is 0.9 × 20 + 0.1 × 60 = 24%. The unweighted result is 40%. The two estimates answer different questions because the groups cover different areas.

</details>

**Quick check** Why keep selection probabilities with sample data?

- A. To increase the number of observations
- B. To account for unequal representation
- C. To remove every source of measurement error

<details>
<summary>Answer and reasoning</summary>

**B.** The sampling design determines how observations contribute to estimates for the full population.

</details>

## 02 · What counts as a neighbour?

Spatial weights encode which pairs of observations can influence a calculation. Rook neighbours share an edge, while queen neighbours can also touch at a corner. Distance bands and nearest-neighbour rules suit points. The choice represents a hypothesis about a process. An island polygon can have no neighbours under a boundary rule.

**Worked example** At the centre of a three-by-three square grid there are four rook neighbours and eight queen neighbours. A corner cell has two and three respectively. Use 1 for a neighbour and 0 otherwise. Row standardisation divides each nonempty row of weights by its sum. With rook neighbours, each centre weight becomes ¼ and each corner weight becomes ½. The lab keeps the original binary weights.

**Try it** Draw the binary rook matrix for four cells in a two-by-two square, numbered left to right, row by row. Find the row-standardised first row.

<details>
<summary>Compare your approach</summary>

Cell 1 touches 2 and 3 along edges. Row one is [0,1,1,0], becoming [0,0.5,0.5,0]. Rows two and three link to 1 and 4. Row four links to 2 and 3.

</details>

**Quick check** Which rule connects two squares touching only at a corner?

- A. Rook contiguity
- B. Queen contiguity
- C. Shared edge length greater than zero

<details>
<summary>Answer and reasoning</summary>

**B.** Queen contiguity accepts a shared vertex even if there is no common edge segment.

</details>

## 03 · A spatial lag

A spatial lag at one site is a weighted sum of values at neighbouring sites. When the weights in a row sum to one and are nonnegative, the lag is a weighted mean. A high local value beside low neighbours can highlight an anomaly. Inspect the data before treating a contrast as an error.

**Worked example** Four neighbours report 8, 10, 12 and 14 units. With weights of ¼ the lag is (8 + 10 + 12 + 14) ÷ 4 = 11. Using binary weights of 1 instead would give the sum, 44. If the central reading is 25, the local difference is +14. A different neighbourhood definition can change this contrast.

**Try it** Give the 14-unit neighbour weight 0.4 and each other neighbour weight 0.2. Recompute the lag and explain the direction of change.

<details>
<summary>Compare your approach</summary>

The result is 0.2 × (8 + 10 + 12) + 0.4 × 14 = 11.6. Extra weight on the largest neighbour pulls the estimate upward. Check the weights sum to one.

</details>

**Quick check** All neighbours have value 7. What does a row-standardised mean return for a nonempty row?

- A. 7 times the number of neighbours
- B. 7
- C. 0

<details>
<summary>Answer and reasoning</summary>

**B.** The common value factors out and multiplies the row sum of one.

</details>

## 04 · Spatial autocorrelation

Nearby values that resemble one another show positive spatial autocorrelation. Alternation between high and low neighbours suggests negative autocorrelation. To calculate global Moran’s I with the lab’s binary weights, subtract the mean from each of n values. Sum the squared deviations to get S. For each directed neighbour link multiply the two deviations. Sum those products to get P and count the links to get W. Then I = (n ÷ W) × (P ÷ S). A constant grid has S = 0, so I is undefined.

**Worked example** Put four sites on a line with neighbour pairs 1–2, 2–3 and 3–4. For values [1,1,3,3] the deviations are [−1,−1,1,1]. The three products are +1, −1, +1. Count both directions, giving W = 6 and P = 2. All four squared deviations equal 1, so S = 4. The result is (4 ÷ 6) × (2 ÷ 4) = ⅓.

**Try it** Reorder the same values as [1,3,1,3] and calculate I again. What stayed constant? In the lab, try Checkerboard with Rook neighbours. Predict the effect of adding diagonals with Queen.

<details>
<summary>Compare your approach</summary>

All six directed products are −1, so I = (4 ÷ 6) × (−6 ÷ 4) = −1. The mean, spread and links are unchanged. The lab’s checkerboard also gives −1 with Rook. Diagonals link equals, bringing I to about −0.091 with Queen. To test for unusually high I under random labelling, keep the links fixed, shuffle the values repeatedly and count results at least as high as the observation.

</details>

**Quick check** What makes Moran’s I undefined for a constant field?

- A. The grid is too regular
- B. Every observation has equal weight
- C. The sum of squared deviations is zero

<details>
<summary>Answer and reasoning</summary>

**C.** When there is no variation, the normalising denominator vanishes. Displaying zero would suggest a measured lack of association.

</details>

## 05 · Interpolation and distance

Interpolation estimates a value between observations. In inverse-distance weighting, or IDW, the influence of each sample decreases with distance raised to a chosen power. Divide by the sum of weights. Handle a query exactly on a measured point explicitly to avoid division by zero. A higher power concentrates influence locally.

**Worked example** Two stations record 10 and 30 mm at distances of 1 and 2 km. At power one, weights are 1 and 0.5. The estimate is (10 + 15) ÷ 1.5 ≈ 16.67 mm. At power two the weights are 1 and 1 ÷ 2² = 0.25. The result is (10 + 7.5) ÷ 1.25 = 14 mm.

**Try it** Estimate at the midpoint for both powers. Then predict a failure of this method when a mountain ridge lies between a station and the query point.

<details>
<summary>Compare your approach</summary>

The weights match at the midpoint, so both estimates give 20 mm. Simple distance weights can borrow information across a rain shadow. Test a method using elevation or a barrier against held-out stations.

</details>

**Quick check** As the power increases with unequal positive distances, which station gains relative weight?

- A. The farthest
- B. Neither changes
- C. The nearest

<details>
<summary>Answer and reasoning</summary>

**C.** The ratio of the nearer weight to the farther weight grows as the distance ratio is raised to a higher power.

</details>

## 06 · Changing boundaries, changing results

Aggregating the same observations into different regions can change patterns and correlations. This is the modifiable areal unit problem (MAUP). A scale effect comes from changing group size. A zoning effect arises from redrawing groups at a similar size. A robust analysis tests several reasonable choices and explains the intended decision unit.

**Worked example** In a two-by-two grid, the top row has values 2 and 2, the bottom 8 and 8. Grouping by rows produces means of 2 and 8. Grouping by columns produces 5 and 5. Both partitions use two regions with equal area.

**Try it** Try a checkerboard with rows [2,8] and [8,2]. Calculate row and column means. What variation is now invisible under either aggregation?

<details>
<summary>Compare your approach</summary>

Every mean is 5. Each paired region still contains a six-unit contrast. Show the fine grid alongside the aggregate if the detail is appropriate to share.

</details>

**Quick check** Redrawing four districts into four different districts of similar size illustrates which effect?

- A. A change of units from metres to feet
- B. A change in sensor precision
- C. Zoning

<details>
<summary>Answer and reasoning</summary>

**C.** The grouping changes while the approximate number and size of reporting units stay fixed.

</details>

## 07 · Training and testing across space

A prediction model can look impressive when neighbouring samples share local conditions. A random split may place nearly identical sites in training and testing. Spatial blocking holds out whole areas to test transfer to unfamiliar places. Choose a split that resembles how predictions will be used and fit preprocessing only on training data.

**Worked example** With 100 measurements from ten fields, a random split can put samples from every field in both sets. Holding out two entire fields better tests a claim about predicting in a new field. It may give a larger error and a more relevant estimate.

**Try it** Design a split for predicting next year’s temperature in a previously unmeasured valley. Explain why a random split of hourly readings can mislead.

<details>
<summary>Compare your approach</summary>

Suppose year 6 in valley C is the target. Train on years 1–5 outside C. Keep all earlier readings from C out of training too. Choose settings using earlier years and other held-out valleys, fit scaling on training rows alone and score year 6 in C just once. Adjacent hours and nearby stations share conditions that make random holdouts unusually easy.

</details>

**Quick check** Which evaluation targets transfer to an unseen city?

- A. Shuffle pixels within each city
- B. Train and test on the same neighbourhoods
- C. Hold out complete cities

<details>
<summary>Answer and reasoning</summary>

**C.** A city-level holdout tests a spatial jump similar to the intended deployment. Multiple held-out cities help reveal variability.

</details>

## 08 · Error maps and uncertainty

A residual is an observed value minus a prediction under the convention used here. For mean absolute error (MAE), drop the signs and average. For root mean squared error (RMSE), square each residual, average those squares and take the square root. Both report the original unit. RMSE puts extra weight on large errors. A map of signed residuals can reveal a systematic regional bias even when the average error across the study area is near zero.

**Worked example** Errors of −2, −2, +2 and +2 have mean zero and mean absolute error 2. If the negative values cluster along the coast, the model is consistently too high there. Investigate missing coastal processes or sampling differences.

**Try it** For errors of 0, 0, 0 and 8 calculate the mean absolute and root mean squared errors. Compare them to four errors of 2.

<details>
<summary>Compare your approach</summary>

Both sets have a mean absolute error of 2. The first root mean squared error is √(64 ÷ 4) = 4. The second is 2. The square gives the large miss more influence.

</details>

**Quick check** A positive residual means what under this convention?

- A. The model overpredicted
- B. The model underpredicted
- C. The prediction exactly matched

<details>
<summary>Answer and reasoning</summary>

**B.** Observation minus prediction is positive only when the observation is larger. Write this sign convention on the legend.

</details>
