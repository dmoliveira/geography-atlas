# Spatial statistics

## 01 · Sampling a landscape

A sample is a set of observations used to learn about a larger population or area. Random sampling gives each unit a specified chance of selection. A systematic grid spreads observations, but it can line up with repeating features. Stratified sampling divides the area into groups so rare environments receive deliberate coverage.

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

## 02 · What counts as a neighbour?

Spatial weights encode which pairs of observations can influence a calculation. Rook neighbours share an edge, while queen neighbours can also touch at a corner. Distance bands and nearest-neighbour rules suit points. The choice represents a hypothesis about a process. An island polygon can have no neighbours under a boundary rule.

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

## 03 · A spatial lag

A spatial lag at one site is a weighted sum of values at neighbouring sites. When the weights in a row sum to one and are nonnegative, the lag is a weighted mean. A high local value beside low neighbours can highlight an anomaly. Inspect the data before treating a contrast as an error.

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

## 04 · Spatial autocorrelation

Nearby values that resemble one another show positive spatial autocorrelation. Alternation between high and low neighbours suggests negative autocorrelation. To calculate global Moran’s I with the lab’s binary weights, subtract the mean from each of n values. Sum the squared deviations to get S. For each directed neighbour link multiply the two deviations. Sum those products to get P and count the links to get W. Then I = (n ÷ W) × (P ÷ S). A constant grid has S = 0, so I is undefined.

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

## 05 · Interpolation and distance

Interpolation estimates a value between observations. In inverse-distance weighting, or IDW, the influence of each sample decreases with distance raised to a chosen power. Divide by the sum of weights. Handle a query exactly on a measured point explicitly to avoid division by zero. A higher power concentrates influence locally.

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

## 06 · Changing boundaries, changing results

Aggregating the same observations into different regions can change patterns and correlations. This is the modifiable areal unit problem (MAUP). A scale effect comes from changing group size. A zoning effect arises from redrawing groups at a similar size. A robust analysis tests several reasonable choices and explains the intended decision unit.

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

## 07 · Training and testing across space

A prediction model can look impressive when neighbouring samples share local conditions. A random split may place nearly identical sites in training and testing. Spatial blocking holds out whole areas to test transfer to unfamiliar places. Choose a split that resembles how predictions will be used and fit preprocessing only on training data.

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

## 08 · Error maps and uncertainty

A residual is an observed value minus a prediction under the convention used here. For mean absolute error (MAE), drop the signs and average. For root mean squared error (RMSE), square each residual, average those squares and take the square root. Both report the original unit. RMSE puts extra weight on large errors. A map of signed residuals can reveal a systematic regional bias even when the average error across the study area is near zero.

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
