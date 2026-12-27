# Terrain modelling

## 01 · From samples to surfaces

A digital elevation model stores height samples on a grid or an irregular set of points. Check what the height describes. A surface model can include trees and rooftops, while a bare-earth terrain model aims to represent the ground underneath. The sample spacing and vertical reference are separate properties. The lab stores 29 rows and 29 columns of elevations at 50 m spacing. From the first to the last sample there are 28 gaps, so the span is 28 × 50 = 1,400 m. Smoothing can hide small but important breaks in slope.

### Decide what the numbers describe

A scanner can return points from branches, roofs, bare soil and the ground under a tree. A digital surface model may keep the highest visible surfaces. A bare-earth model uses points classified as ground and estimates the terrain between them. A model of the tree height can use the difference if both layers represent the same place and height reference.

A cell value can be a sample at its centre, an average over the footprint or an estimate of a maximum. Inspect the metadata before interpreting a height. A small embankment can disappear in a cell average. An isolated high return can dominate a maximum.

Sampling density and grid spacing are separate. A grid with cells every metre can be generated from observations much farther apart. Fine spacing makes the output look detailed. The reliability of that detail depends on the measurements and interpolation.

### Reconstruct a surface between points

Take two samples 50 m apart, with heights of 100 and 120 m. A linear interpolation halfway along the edge gives 110 m. At 15 m from the lower end the fraction is 15 ÷ 50 = 0.3, so the height is 106 m. The same calculation can locate a contour by solving for the distance instead.

On a square grid, connect the four corners with a diagonal to make two triangles. Each triangle defines a plane through its three heights. A contour cuts each plane in a straight segment. The terrain lab uses the diagonal from northwest to southeast. The choice can matter where opposite corners are high and the other two are low.

### Check the extent and the reference

Twenty-nine sample centres spaced 50 m apart span 28 intervals. If each represents a full square cell, the footprint extends half a cell beyond the first and last centres. State whether a reported width describes the centre span or the full cell coverage.

Keep height units and vertical datum with the grid. A shift of all heights by a constant changes elevation labels and leaves local height differences alone. A mismatch that varies across the surface can alter the slopes themselves.

### Find a ridge that the grid missed

A narrow embankment runs along a road. A surveyor samples the ground every 10 m on a line across it. Two adjacent samples read 100 m. A linear profile between them stays at 100 m. A field team later measures 102 m halfway along. A genuine ridge fits between the sampled points.

Draw two profiles, one flat and one with a peak in the middle. They agree at the original samples. They give different answers about where water can pass. Adding extra columns to the original grid with interpolation would produce more values along the flat line.

An alternative is to survey the crest as a line and require the triangulation to follow it. A line used to preserve a change in slope is called a breakline. Road edges, banks and sharp ridges are good candidates for an inspection. Check the result against points that were withheld from the model.

**Worked example** Over a 15 m building, a surface model reports 127 m and the terrain model reports 112 m. Their difference estimates object height only if the grids, dates and vertical references are compatible.

**Try it** Choose models for two studies, a ground drainage exercise and a line of sight between rooftops. Explain what might go wrong when substituting one for the other.

<details>
<summary>Compare your approach</summary>

Ground flow usually starts from a terrain model with appropriate treatment of structures and culverts. Visibility needs relevant obstructions. A roof can act like a false hill in a bare-ground study, while removing it can invent a clear view.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · Download the grid. Count sample points and intervals along one side. Multiply each count by the 50 m spacing. Which result measures the distance from first centre to last?

<details>
<summary>Check your observation</summary>

The row has 29 samples but only 28 gaps. The centres span 1,400 m. Treating every centre as the middle of a full 50 m cell extends the footprint by half a cell at each end.

</details>

### A saddle between four samples

Four ground samples form a 50 m square. The table gives heights at the corners. Draw the two possible diagonals and compare estimates at the centre. Assume straight interpolation along each diagonal.

| Row | West | East |
| --- | --- | --- |
| North | 120 m | 100 m |
| South | 100 m | 120 m |

**1. Locate the contour** Find where a 110 m contour crosses the four outer edges. How far is each crossing from the nearest corner?

<details>
<summary>Check step 1</summary>

Each edge joins 100 m to 120 m. The 110 m level lies halfway between them. Every crossing is 25 m from either endpoint. There are four crossings. Their positions alone leave two possible ways to join the segments.

</details>

**2. Compare the diagonals** Estimate the centre height using the lab's northwest to southeast diagonal. Repeat using the other one. Which corners lie in a connected high region under each interpretation?

<details>
<summary>Check step 2</summary>

The lab diagonal joins 120 m to 120 m, so its midpoint is 120 m. The high corners are connected through the centre. The other diagonal joins 100 m to 100 m, giving a low centre and two separate high corners. Both surfaces fit all four samples exactly.

</details>

**3. Improve the evidence** A fifth measurement gives 110 m at the centre. Explain why triangulating through that point might be useful. What would you still need to know?

<details>
<summary>Check step 3</summary>

A centre point allows four triangles that honour the measured middle height. The 110 m contour can now meet at the centre. Check the precision of the measurement and look for breaks in slope between the samples. A narrow ridge or channel could still be hidden by the spacing.

</details>

**Quick check** Two aligned height models taken on the same day use one vertical datum. The roof is 127 m in a surface model and bare ground is 112 m. What does the difference estimate?

- A. A 15 m change in terrain over time
- B. A roof elevation of 15 m above the datum
- C. A 15 m height above local ground

<details>
<summary>Answer and reasoning</summary>

**C.** Subtracting the local ground elevation removes the shared height reference. The roof is approximately 127 − 112 = 15 m above ground here.

- **If you chose A** The two observations refer to the same date. What differs about the surfaces being represented?
- **If you chose B** The roof elevation in the common datum is already given. Subtracting ground height changes the reference point.

</details>

**Challenge** A linear model predicts a flat profile between two samples. A checkpoint halfway along lies two metres above the model. What is the most useful next step?

- A. Double the number of interpolated cells
- B. Keep the model because it matches both endpoints
- C. Survey the crest and the ground on either side

<details>
<summary>Answer and reasoning</summary>

**C.** Independent observations show whether a narrow feature explains the error. A surveyed breakline can then guide a new surface, which should be tested against separate checkpoints.

- **If you chose A** Extra cells along the same straight line will repeat the original assumption. Which measurement would distinguish a ridge from a bad checkpoint?
- **If you chose B** A perfect fit at the original samples says little about the intervening ground. Inspect the new evidence.

</details>

## 02 · Slope from neighbouring cells

Estimate an eastward derivative by subtracting the western height from the eastern height and dividing by twice the cell spacing. Do the same northward. The gradient magnitude is the square root of the sum of squared derivatives. Multiply by 100 for percent grade or apply the inverse tangent for an angle. Horizontal and vertical units must agree.

### Approximate a derivative with neighbours

A derivative measures how rapidly height changes with horizontal position. On a grid we estimate it from nearby samples. For a central difference, look one step on each side of the point. Divide the difference in their heights by the total separation, which is two steps.

Call the eastward rise per metre p and the northward rise per metre q. A positive p means the ground rises eastward. A negative q means it rises southward. If array row numbers increase down a north-up image, the north sample has the smaller row number. Reversing those two heights reverses the northward component.

At an outer edge there may be no sample on one side. Use a clearly documented one-sided estimate, a larger neighbourhood or a missing result. Copying an edge value into the gap can make the slope there artificially small.

### Interpret the gradient as a vector

The pair (p, q) points uphill in the direction of greatest increase. Its length gives the steepest rise per unit horizontal run on the local plane. The opposite vector points downhill. A path across the face of the slope can have a lower grade than this maximum.

For a unit direction with east and north components a and b, the estimated rise along that direction is p × a + q × b. A path directly east has a = 1 and b = 0. Its grade uses only p. This explains why a winding path can be gentler than a straight ascent.

### Test the units with a known plane

A slope angle of 45° gives a grade of 100%. A grade of 50% gives an angle of about 26.6°. Compute the angle with the inverse tangent of the rise-to-run ratio. In JavaScript the result is in radians. The following example uses heights and spacing in metres.

```js
const step = 10
const p = (106 - 100) / (2 * step)
const q = (98 - 106) / (2 * step)
const grade = Math.hypot(p, q)
console.log(p, q, 100 * grade, Math.atan(grade) * 180 / Math.PI)
```

### Test how height errors affect a slope

Two cells 20 m apart have measured heights of 100.0 and 101.0 m. The estimated rise is 1.0 m, a grade of 5%. Suppose each height could be wrong by as much as 0.2 m. The smallest possible rise occurs when the first is really 100.2 and the second is 100.8 m. That is a 3% grade.

The largest possible rise goes the other way. The first height could be 99.8 and the second 101.2 m. A rise of 1.4 m gives a 7% grade. The direction of slope is robust within these bounds, but a rule that distinguishes 5% from 6% could change the result.

Repeat the calculation for a horizontal separation of 40 m and a measured rise of 2 m. The estimated grade is still 5%. The same vertical error bounds now give 4% to 6%. A longer interval reduces this sensitivity at the cost of hiding short changes in slope.

**Worked example** With 10 m spacing, east and west heights of 108 and 102 m give a derivative of 6 ÷ 20 = 0.3. North and south are equal. The grade is 30% and the slope angle about 16.7°. These quantities are often confused.

**Try it** Now let north be 114 m and south 106 m. Compute the northward component of the gradient, gradient magnitude and slope angle. Explain the effect of doubling only the assumed grid spacing.

<details>
<summary>Compare your approach</summary>

The northward component is 8 ÷ 20 = 0.4. The magnitude is 0.5, giving 50% or about 26.6°. Doubling the horizontal spacing halves both components and the magnitude. The angle changes nonlinearly.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · At row 11, column 13, compare the eastern and southeastern moves under Check the first step. Predict the steepest descent using only the drops. Then divide each by its horizontal run.

<details>
<summary>Check your observation</summary>

The southeast drop is 38 m and the east drop is 28 m. The diagonal is about 70.71 m long. Its grade is about 53.7%, below the eastward 56%. The largest drop loses after accounting for distance.

</details>

### A sloping survey grid

The centre of a synthetic grid is at 102 m. Its four neighbours are 10 m away. Treat the local surface as a plane for the calculation, then test that assumption using the centre.

| Direction | Height |
| --- | --- |
| East | 106 m |
| West | 100 m |
| North | 98 m |
| South | 106 m |

**1. Compute the gradient** Find the east and north components. Which quadrant contains the steepest descent?

<details>
<summary>Check step 1</summary>

East gives (106 − 100) ÷ 20 = +0.3. North gives (98 − 106) ÷ 20 = −0.4. The uphill vector points southeast. The downhill vector (−0.3, +0.4) points northwest.

</details>

**2. Compare a path with the steepest slope** Find the maximum grade and angle. What grade would a path running due east experience on the estimated plane?

<details>
<summary>Check step 2</summary>

The vector length is √(0.3² + 0.4²) = 0.5. That is a 50% grade and an angle of about 26.6°. The eastward path has grade +30%. It climbs more gently because its direction uses only the eastward component.

</details>

**3. Audit the plane** If the five points came from exactly one plane, the centre would equal the average of each opposite pair. Check both averages. What does the discrepancy imply?

<details>
<summary>Check step 3</summary>

East and West average 103 m. North and South average 102 m. The measured centre is 102 m. The first pair differs from it by a metre. The gradient is a local estimate, and one plane cannot pass through all five observations exactly. Check the survey or model the change in slope.

</details>

**Quick check** On a 10 m grid the western neighbour is at 100 m and the eastern neighbour at 106 m. The north and south heights match. What grade does the central difference give?

- A. 60%
- B. 30%
- C. 16.7%

<details>
<summary>Answer and reasoning</summary>

**B.** The rise of 6 m spans 20 m, so the gradient magnitude is 0.30. This is 30% grade and about 16.7° of slope.

- **If you chose A** The western and eastern neighbours sit on opposite sides of the centre. Count how many 10 m intervals separate them.
- **If you chose C** The inverse tangent converts a gradient into an angle in degrees. The requested grade uses a percentage of horizontal run.

</details>

**Challenge** A path rises 0.3 m over a horizontal distance of 10 m. Each endpoint could be wrong by up to 0.2 m independently. What grades are possible?

- A. 1% to 5%
- B. 3% only
- C. −1% to 7%

<details>
<summary>Answer and reasoning</summary>

**C.** The two possible endpoint errors can change the rise by up to 0.4 m. The range is −0.1 to +0.7 m over 10 m. Under those bounds even the direction of the slope is uncertain.

- **If you chose A** This changes just one endpoint. Move the two endpoints in opposite directions to get the largest possible change in the rise.
- **If you chose B** The central estimate assumes both heights are exact or have the same error. Here they can vary separately.

</details>

## 03 · Aspect and hillshade

Aspect is the direction of steepest descent. In this course it is measured clockwise from north. A flat surface has no unique aspect. Hillshade estimates brightness from a light direction and a surface normal, a vector perpendicular to the surface. It helps reveal form but depends strongly on the chosen virtual light.

### Find the downhill bearing

Use the estimated gradient from the previous lesson. If height changes by p metres per metre eastward and q metres per metre northward, the downhill vector has components −p and −q. Convert that vector to a bearing from north. A surface rising towards the southeast therefore faces northwest.

A bearing of 359° and one of 1° differ by just two degrees. Their ordinary arithmetic mean is 180°, which points in the opposite direction. To summarise aspects, average their unit direction vectors and then find the bearing of the resulting vector. If the vectors cancel, there is no single preferred direction.

### Simulate the light

A hillshade uses the angle between a surface and a chosen light source. A surface tilted towards the light can look brighter than one tilted away. A flat surface receives the same light regardless of compass direction when the light elevation is fixed.

For a local plane with gradient (p, q), an upward normal can be written as (−p, −q, 1) in east, north and up coordinates. Divide every component by the length of that vector to get a unit normal. Do the same for the direction towards the light. Multiplying corresponding components and adding gives the cosine of their separation angle.

Use zero for a negative result in a simple direct-light model. This describes illumination at the sample itself. A neighbouring ridge could block the light even when the local surface faces it. Modelling cast shadows requires more of the terrain.

### Check the shape against another view

Light direction can make a valley appear to be a ridge. Turn the virtual light around and look for features that reverse their apparent relief. Check the contour labels or inspect a profile to identify which parts are high. Changing lighting should leave the original elevation samples unchanged.

### Cast a shadow beyond the local slope

A flat field lies east of a vertical wall 12 m high. The Sun is due west at an elevation of 30°. A point on the field has an upward normal and could receive direct light. The wall may block it. A local hillshade calculation can miss the obstruction.

Draw a ray from the top of the wall down to the ground. Its vertical drop is 12 m. The horizontal distance is 12 ÷ tan(30°), about 20.8 m. On this idealised field, the shadow extends that far east. With the Sun at 60° it extends only about 6.9 m.

A shadow test for a terrain grid can follow the line from the sample towards the light. Compare the height of every intervening point with the rising ray. One obstruction is enough to block direct illumination. Distinguish that result from the brightness a surface would have under an unobstructed sky.

**Worked example** If height rises only towards the east, steepest descent points west, or 270°. A low light from the east leaves much of this west-facing surface dark. Reversing the light can reverse apparent relief without changing the heights.

**Try it** Choose Plan in Terrain studio. Keep the source at row 11, column 13. Leave contours at 50 m and turn the light from 310° to 130°. Compare the shading, the contours, the marked height and the drainage trace. Which should stay fixed?

<details>
<summary>Compare your approach</summary>

Bright and dark sides change. The source stays at 353 m, the trace drops 183 m over 13 steps and the contour lines stay in place. The model uses original heights to calculate slopes. Rotate the viewpoint separately so you can distinguish lighting from geometry.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · In Relief, rotate the camera through half a turn. Does the steepest compass direction at row 11, column 13 change? Check the table, then return to Plan and locate north.

<details>
<summary>Check your observation</summary>

The first move remains east. The camera changes the screen direction and light changes shading. Grid directions and the measured height differences stay the same. In Plan, north is up.

</details>

### A hillside seen from two directions

Three idealised surfaces have the gradients below. Use east, north and up as the three axes. The first light source is due east at 45° above the horizon, so its unit direction is (1, 0, 1) divided by √2.

| Surface | East rise p | North rise q |
| --- | --- | --- |
| A | +1 | 0 |
| B | −1 | 0 |
| C | 0 | 0 |

**1. Find each aspect** Give the downhill directions and slope angles. Which surface lacks a unique aspect?

<details>
<summary>Check step 1</summary>

A rises eastward and faces west, at 270°. B faces east, at 90°. Both have a rise-to-run ratio of one and a 45° slope. C is flat. Its aspect is undefined and its slope angle is zero.

</details>

**2. Compute the brightness** Use the unit normals and the stated light direction. Rank the surfaces by direct illumination.

<details>
<summary>Check step 2</summary>

A has a normal of (−1, 0, 1) divided by √2. Its product with the light is (−1 + 1) ÷ 2 = 0. B's normal matches the light, so its value is one. C has normal (0, 0, 1) and brightness 1 ÷ √2 ≈ 0.707. The order is B, C, A.

</details>

**3. Reverse the light** Move the source due west without changing its elevation. Predict the new values and describe a way to verify the actual slopes.

<details>
<summary>Check step 3</summary>

The new direction is (−1, 0, 1) divided by √2. A becomes one, B becomes zero and C stays near 0.707. Compare a height profile across the two slopes or inspect the original elevations. The light change reverses the brightness order while leaving the downhill bearings alone.

</details>

**Quick check** Height increases only as you move north. Which aspect matches the course convention?

- A. 0° north
- B. 180° south
- C. 90° east

<details>
<summary>Answer and reasoning</summary>

**B.** Aspect points down the steepest slope. Here descent is south, half a clockwise turn from north.

- **If you chose A** North is the direction of increasing elevation. Imagine which way a ball would start rolling.
- **If you chose C** An eastward move stays at the same elevation in this example. Find the direction where height drops fastest.

</details>

**Challenge** At 45° solar elevation a vertical 8 m wall casts a shadow onto flat ground. A point lies 6 m from the wall on the shadow side. What happens in the simple model?

- A. The point is shaded
- B. The point is lit because the ground is flat
- C. The point is lit because the shadow is four metres long

<details>
<summary>Answer and reasoning</summary>

**A.** At 45° the tangent is one. The shadow extends eight metres, so a point six metres away lies behind the wall. Its local slope alone cannot establish whether light reaches it.

- **If you chose B** A flat surface would receive light with a clear sky. Trace a ray towards the Sun and see where the wall intersects it.
- **If you chose C** Use the tangent of the elevation angle. A 45° triangle has equal horizontal and vertical legs.

</details>

## 04 · Where water goes

A single-flow D8 model sends water from each cell to one of its eight neighbours. Select the steepest positive drop divided by horizontal travel distance. For square cells a diagonal step spans √2 times the side length. Ties, flats, edges and pits require explicit rules. In the lab examine neighbours from the top row to the bottom, left to right within each row. Keep the first steepest descent in a tie. Stop at the grid edge or if no neighbour is lower. This approximation can favour grid directions.

### Compare drops along real distances

Start with a centre cell and its eight neighbours. The four cardinal neighbours are one cell width away. The four diagonal neighbours are farther away. A 10 m drop over 50 m is a grade of 0.20. A 10 m drop to a diagonal neighbour gives about 0.141.

A diagonal needs more than √2 times the cardinal drop to have the greater grade. Compare slopes before rounding. A display showing two nearly equal percentages may hide a small difference that changes the next cell and the eventual outlet.

Choose only positive drops. If several neighbours tie, the lab takes the first steepest candidate in its scan order. A different rule can change which channel receives the water. Treat flow directions along a broad flat as uncertain unless you have a specific method for routing across it.

### Explain why a trace stops

Each accepted step leads to a strictly lower cell. Returning to any previously visited cell would require its height to be both lower and equal to its original height. A finite grid therefore cannot contain a cycle under this rule. A path ends at an edge or at a cell with no lower neighbour.

A boundary cell may continue downhill outside the mapped area. A pit may store water or represent a bad height. Give the terminal reason separately from the path length. That makes it possible to distinguish a truncated survey from a local depression.

### Inspect a candidate loop in JavaScript

The three candidates here have the same geometry as the northern, eastern and southeastern neighbours in a sample of the terrain lab. The program records the steepest positive drop per metre. Try setting every candidate above the source and check the result.

```js
const start = 353
const links = [["N", 362, 50], ["E", 325, 50],
               ["SE", 315, 50 * Math.SQRT2]]
let best = 0, next = null
for (const [name, height, distance] of links) {
  const grade = (start - height) / distance
  if (grade > best) {
    best = grade
    next = name
  }
}
console.log(next, best)
```

### Split the flow instead of choosing one neighbour

The lab’s D8 rule sends all the water from a cell in one direction. On a broad shoulder, water might spread across several parts of the slope. Try a simple alternative that splits flow between every lower neighbour in proportion to the positive downhill grade.

Suppose the eastward grade is 0.30 and the southward grade is 0.10. All other neighbours are higher. The grades sum to 0.40. The eastern cell receives three quarters of the flow and the southern one receives one quarter. A contribution of 100 litres becomes 75 and 25 litres. D8 would send all 100 litres east.

Check that the fractions sum to one before passing the totals downstream. If there are no positive grades, stop and record the water at the cell. This is one teaching rule for multiple flow directions. Different rules can change how strongly a model concentrates water in channels.

**Worked example** From height 100 m on a 10 m grid the east neighbour is 94 m and the northeast neighbour 92 m. Drops are 6 and 8 m, but gradients are 0.60 and about 0.566. The east path is steeper despite its smaller drop. In Terrain studio choose Check the first step to see how this comparison works with eight neighbours on a 50 m grid.

**Try it** Lower the northeast cell to 91 m and recompute both gradients. What happens if every neighbour instead sits above the centre?

<details>
<summary>Compare your approach</summary>

The diagonal gradient becomes 9 ÷ 14.14 ≈ 0.636, beating 0.60. With no lower neighbour the centre is a local sink under this rule. Investigate whether it represents a real depression or an artefact.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · Set row 5, column 28. Inspect all eight drops. Why does the trace stop even though two neighbours have equal height? What additional rule would be needed to traverse a flat?

<details>
<summary>Check your observation</summary>

No neighbour lies below 172 m. Strict descent stops in zero steps. To cross equal-height cells, find a lower outlet and direct the flat towards it without letting cells point back at one another.

</details>

### A choice on the terrain grid

The source in the lab is row 11, column 13, at 353 m. The grid spacing is 50 m. The table lists five neighbours, including one that is higher. Northwest, west and southwest are all higher. Use the lab's single-flow rule.

| Neighbour | Height | Step |
| --- | --- | --- |
| Northeast | 331 m | Diagonal |
| East | 325 m | Cardinal |
| South | 336 m | Cardinal |
| Southeast | 315 m | Diagonal |
| North | 362 m | Cardinal |

**1. Find the eligible moves** Which entry in the table is uphill? Calculate the grades of the four descending choices and identify the winner.

<details>
<summary>Check step 1</summary>

North is 9 m higher and cannot be selected. Northeast gives 22 ÷ 70.71 ≈ 0.311. East gives 28 ÷ 50 = 0.560. South gives 17 ÷ 50 = 0.340. Southeast gives 38 ÷ 70.71 ≈ 0.537. East wins by a small margin even though Southeast has the larger drop.

</details>

**2. Change one height** How much lower would Southeast have to be to beat East? Give the highest whole-metre elevation that would work.

<details>
<summary>Check step 2</summary>

The diagonal drop must exceed 28 × √2 ≈ 39.60 m. Southeast must be below 353 − 39.60 ≈ 313.40 m. A height of 313 m gives a drop of 40 m. A two-metre reduction would reverse the choice. This change is a sensitivity test of the model.

</details>

**3. Check a trace** In the original lab, follow the source to the edge. The trace has 13 steps and ends at 170 m. What is the total drop? Why would dividing it by 13 give a poor estimate of the path grade?

<details>
<summary>Check step 3</summary>

The total drop is 353 − 170 = 183 m. Dividing by 13 gives about 14.1 metres per step. A step can be 50 m or about 70.71 m. For a mean grade along the route, divide by the sum of horizontal lengths in metres. For the steepest step, compare individual grades instead.

</details>

**Quick check** On a 10 m square grid the eastward drop is 6 m and the northeast drop is 8 m. All other neighbours are higher. Which step does D8 choose?

- A. East, with a downhill grade of 60%
- B. Northeast, with a downhill grade of 80%
- C. Northeast, with a downhill grade near 57%

<details>
<summary>Answer and reasoning</summary>

**A.** The eastward gradient is 6 ÷ 10 = 0.60. The diagonal gradient is about 8 ÷ 14.14 = 0.566. The steeper step goes east.

- **If you chose B** The diagonal drop is larger, but a diagonal spans about 14.14 m. Divide by the distance actually travelled.
- **If you chose C** You adjusted for the diagonal correctly. Compare this percentage with 6 m divided by the 10 m eastward step.

</details>

**Challenge** A cell contributes 90 litres. The only downhill grades are 0.20 west and 0.10 south. Under the proportional rule how much goes west?

- A. 30 litres
- B. 60 litres
- C. 90 litres

<details>
<summary>Answer and reasoning</summary>

**B.** The sum of positive grades is 0.30. The westward fraction is 0.20 ÷ 0.30 = two thirds. It receives 60 litres, leaving 30 litres for the southern cell.

- **If you chose A** That is the share for the smaller grade. Divide the westward grade by the sum of both grades.
- **If you chose C** A single-direction rule would send everything to the steepest neighbour. The specified rule divides the contribution between both downhill paths.

</details>

## 05 · Accumulating upstream area

After assigning downslope links, add contributions from all upstream cells. Here every valid cell contributes one unit including itself. Process sources before their receivers so each contribution passes downstream once. If every link descends strictly, the network is acyclic. Other software can exclude the current cell, so check the convention.

### Reverse the question

A flow trace asks where water from one cell goes. A catchment asks which cells can reach a chosen point. Draw an arrow from each cell to its single downstream neighbour. Now follow the arrows backwards from the selected outlet. Every branch you visit contributes to that outlet.

For repeated queries, build a reverse list once. At each receiver store all the cells that drain directly into it. A search from the outlet can then visit only its contributing cells. The terrain lab uses this idea. It includes the selected cell and stops when there are no new upstream neighbours.

A count of contributing cells becomes an area only after multiplying by the footprint of each cell. On the 50 m grid a cell covers 2,500 m², or 0.25 ha. A catchment with four cells therefore covers one hectare under the full-cell convention.

### Compute all counts in one pass

Give each cell an initial count of one. Find all cells with no incoming links. Send their counts downstream and remove their outgoing links from the set of unprocessed connections. A receiver becomes ready when its last upstream link has been processed.

This is a topological ordering of the drainage network. A cell sends its entire count exactly once. If cells remain after the queue empties, inspect the graph for a cycle or a missing link. Under strictly descending heights, a cycle is impossible.

### Connect area to water volume

With uniform rainfall, a larger contributing area can supply more water. A depth of 10 mm over one hectare corresponds to 100 m³. A count of cells by itself gives no flow rate. Runoff depends on storage, infiltration, timing and other losses.

### Check the largest catchment in the lab

In Terrain studio, choose Plan, turn on contributing cells and select row 29, column 18. The highlighted area contains 148 cells including the one you selected. Each cell occupies 50 × 50 = 2,500 m². The contributing area is 370,000 m², or 37 hectares.

How can you tell whether a larger catchment ends somewhere else? Start a downhill trace from each of the 841 cells and count how many traces end at each terminal location. The largest count belongs to this outlet. The next largest is 92 cells at row 1, column 23.

All 113 terminal counts add to 841. This conservation check works because every starting cell has exactly one terminal point. The model stops at each boundary cell, so even two adjacent cells on the edge can be separate outlets. A larger survey could show their paths joining beyond the frame.

**Worked example** Cells A and B drain to C. C and D drain to E. A, B and D each contribute one. C accumulates three including itself. E accumulates five. With 20 m square cells this represents 2,000 square metres.

**Try it** Add one new cell flowing into B. Recalculate B, C and E and convert the outlet area into hectares. Write a test for conservation across two separate outlets.

<details>
<summary>Compare your approach</summary>

B now has two, C four and E six. Six times 400 is 2,400 square metres or 0.24 hectares. If every valid cell drains to exactly one terminal outlet, outlet counts sum to the valid cell count.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · In Plan, show contributing cells. On row 11, move the source from column 13 to 14 to 15. Predict how many cells reach each point, including the point itself. Convert the final count to hectares.

<details>
<summary>Check your observation</summary>

The counts increase from 1 to 2 to 3. Three 50 m squares cover 7,500 m², or 0.75 ha. The blue path shows where water goes next. The contributing cells show where it came from.

</details>

### Two outlets on a small grid

A fictional grid has six valid cells, each 20 m square. Each cell sends its whole contribution to the listed receiver. A terminal cell keeps its own total. Rain falls evenly over the grid.

| Cell | Receiver |
| --- | --- |
| A | C |
| B | C |
| C | E |
| D | E |
| E | Terminal |
| F | Terminal |

**1. Order the cells** Identify the sources and give one valid processing order. Compute the accumulation at each cell including itself.

<details>
<summary>Check step 1</summary>

A, B, D and F have no incoming links. One order is A, B, D, F, C, E. The four sources each have one. C has three after receiving A and B. E has five after receiving C and D. The two terminal totals are five and one, summing to six.

</details>

**2. Estimate the contributing volume** Convert E's count to hectares. A storm deposits 15 mm uniformly. If 40% becomes runoff, estimate the volume reaching E under this model.

<details>
<summary>Check step 2</summary>

Five cells cover 5 × 400 = 2,000 m² or 0.20 ha. The rain volume is 0.015 × 2,000 = 30 m³. At 40% runoff, E receives 12 m³. The estimate assumes all runoff from those cells eventually reaches E.

</details>

**3. Redirect one link** Change C's receiver to F. Recalculate the two terminal counts. What should remain invariant and what should change?

<details>
<summary>Check step 3</summary>

C still has three. E now receives D alone and has two including itself. F receives C and has four. The sum of terminal counts stays six. The division of area changes to 0.08 ha at E and 0.16 ha at F. Under the same rain and runoff assumptions the two outlets receive 4.8 and 9.6 m³.

</details>

**Quick check** A and B both drain into C. C and D drain into E. Each 20 m square cell contributes itself once. What area accumulates at E?

- A. 2,000 m²
- B. 1,600 m²
- C. 1,200 m²

<details>
<summary>Answer and reasoning</summary>

**A.** Five distinct cells contribute, including the outlet. Each has area 20 × 20 = 400 m², so E accumulates 2,000 m².

- **If you chose B** You may have counted only the upstream cells. Check whether the receiving cell contributes under this convention.
- **If you chose C** The two direct inflows and E are only part of the area. Trace which earlier cells have already contributed to C.

</details>

**Challenge** The outlet at row 1, column 23 has 92 contributing cells. Each is a 50 m square. What is its catchment area?

- A. 4,600 m²
- B. 230 hectares
- C. 23 hectares

<details>
<summary>Answer and reasoning</summary>

**C.** Each cell represents 2,500 m², or 0.25 hectares. The 92 cells therefore cover 92 × 0.25 = 23 hectares under the model’s full-cell convention.

- **If you chose A** Multiplying by the side length gives a length. Use the area of a square cell for an area estimate.
- **If you chose B** The product is 230,000 m². Divide by the number of square metres in a hectare.

</details>

## 06 · Depressions and reservoir volume

A depression is a locally low region. Some are real lakes or quarries. Others result from missing culverts, noise or grid artefacts. Filling raises the depression to its spill elevation. Water can then reach the rim across a flat surface, but a strictly downhill algorithm still needs a rule to route across that flat. Breaching cuts a route through a barrier instead. Both interventions change the surface, so preserve the original and record each adjustment.

### Find the spill level

Imagine a bowl with an uneven rim. Pour water into the bottom. The surface rises until it reaches the lowest opening through which water can escape. That elevation is the spill level. On a grid, the shape and connectivity of the cells determine which low opening actually leads out.

A depression can contain several low pockets separated by little ridges. Two pockets may first fill independently and later connect. If you have one source of water, an isolated low cell outside the connected basin should stay dry until water can reach it.

Filling a depression replaces low elevations with a level surface. Breaching lowers a path through a barrier. These operations answer different questions. To estimate storage, keep the original floor heights. To route flow, document how the modified surface handles flats and where it can discharge.

### Build a stage–storage curve

Stage is the elevation of the water surface. At each stage, subtract the floor elevation of a connected cell from the water level. Use zero for negative depths. Multiply each positive depth by the cell area and sum. The result is a volume in cubic metres.

Repeat for a range of levels. The volume should never decrease as stage rises in a fixed basin. Between successive floor heights the number of flooded cells stays constant. The increase in volume per metre of rise equals the flooded area in that interval.

### Check the bathymetry

A laser survey of a water surface may report a smooth horizontal patch while leaving the bed unknown. Depth measurements beneath the surface are called bathymetry. Check their reference level against the land survey. Even a small height mismatch can produce a large volume error over a broad area.

### Work backwards from a known volume

Suppose a connected basin has two square cells of 100 m² each, with floor heights of 6 and 8 m. No water spills below 11 m. How high will the surface rise if you add 400 m³ to an empty basin?

The first 200 m³ raises the water from 6 to 8 m over the lower cell. Beyond that point, the water spreads over both cells. The remaining 200 m³ raises the surface by another metre over the combined area of 200 m². The final stage is 9 m. Substituting the two depths confirms the result.

On a large grid, sort the floor heights and keep track of the newly wetted area at each level. For a fixed connected basin, you can also try the midpoint of a range of stages, compute the volume and keep the half containing the target. Check the capacity at the spill level before using either method.

**Worked example** Three submerged 10 m square cells have floor heights 96, 98 and 99 m beneath a level surface at 100 m. Their depths total 7 m. Multiplying each depth by 100 square metres gives a volume of 700 cubic metres.

**Try it** Lower the surface to 98 m. Exclude dry cells and compare volumes. What additional information would be needed to use a similar estimate with real bathymetry?

<details>
<summary>Compare your approach</summary>

Only the 96 m cell has positive depth, giving 200 cubic metres. Check connectivity, below-water elevations, bank geometry and vertical datum. A flat water surface in a terrain image may hide the true floor.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · At row 5, column 28, compare a hypothetical water level of 173 m to the source and its eight neighbours. How much water would a calculation confined to the flat 50 m source cell report, and what would it miss?

<details>
<summary>Check your observation</summary>

One metre over 2,500 m² gives 2,500 m³. Two equal-height neighbours are also below the proposed level. A full model must check their connections, the grid edge and any spill route before claiming stored volume.

</details>

### A basin with a low outlet

Four connected square cells are each 10 m wide. They form a model depression with a spill level of 101 m. Treat each floor as flat. Assume water can reach every cell whose floor is below the water surface.

| Cell | Floor elevation |
| --- | --- |
| A | 96 m |
| B | 97 m |
| C | 99 m |
| D | 100 m |

**1. Measure storage at two stages** Calculate depths and volumes at 98 m and 100 m. Count only cells with positive water depth.

<details>
<summary>Check step 1</summary>

At 98 m the depths are 2, 1, 0 and 0 m. The volume is 300 m³. At 100 m the depths are 4, 3, 1 and 0 m. The volume is 800 m³. Cell D is just at the water level and contributes no volume.

</details>

**2. Find the available capacity** Calculate storage at the spill level. How much additional water can be held if the basin starts at 100 m?

<details>
<summary>Check step 2</summary>

At 101 m the depths are 5, 4, 2 and 1 m. They sum to 12 m across the four cells. Multiplying by 100 m² gives 1,200 m³. The remaining capacity is 400 m³. All four cells gain one metre of depth between the two stages.

</details>

**3. Locate a level from a volume** Suppose the basin contains 500 m³. Find the stage without trying every possible level. Check whether your answer lies within the assumed interval.

<details>
<summary>Check step 3</summary>

At 99 m the volume is (3 + 2) × 100 = 500 m³. The level is exactly 99 m. Between 98 and 99 m, the two wet cells give 200 m³ per metre of rise. At 99 m the third cell begins to flood, changing the slope of the storage curve.

</details>

**Quick check** A level water surface stands at 98 m over three connected 10 m square cells with floors at 96, 98 and 99 m. What volume is stored?

- A. 100 m³
- B. 200 m³
- C. 20 m³

<details>
<summary>Answer and reasoning</summary>

**B.** The depths after clipping at zero are 2, 0 and 0 m. Only the first cell contributes, giving 2 × 100 = 200 m³.

- **If you chose A** Check the cell above water. Its negative difference cannot subtract water stored in a submerged cell.
- **If you chose C** Depth times one side gives a cross-sectional area. A volume needs depth multiplied by the full footprint of each cell.

</details>

**Challenge** In the same two-cell basin, what level holds 600 m³ before any spill?

- A. 9 m
- B. 10 m
- C. 12 m

<details>
<summary>Answer and reasoning</summary>

**B.** At ten metres the depths are four and two metres. Across two 100 m² cells that gives 400 + 200 = 600 m³, below the stated spill level.

- **If you chose A** At nine metres the lower cell holds 300 m³ and the upper holds 100 m³. How much more water must the basin hold?
- **If you chose C** This ignores the second cell once the water reaches eight metres. It would also pass the spill level.

</details>

## 07 · Line of sight

In a short planar profile, the sight line interpolates between observer and target elevations including their heights above ground. A sampled obstacle above that line blocks the view. At long distances Earth curvature and atmospheric refraction may matter. Sparse profiles can miss narrow obstructions, so the result belongs to the model and resolution used.

### Draw the observer's line

Start with a horizontal distance axis and a vertical height axis. Mark the observer's eye and the top of the target. Use the ground elevation plus the height above ground at each end. Connect the two points with a ruler.

At any intermediate position, find the fraction of the total distance travelled. Multiply the difference between endpoint heights by that fraction and add the observer's height. This gives the line height. Subtract the ground height to obtain clearance. A negative value means the ground stands above the line.

If the line just touches an obstacle, report zero clearance. The decision about a grazing line depends on the model's convention and measurement uncertainty. Keep the unrounded value for the comparison. A difference of a few centimetres can disappear in a display rounded to whole metres.

### Find the controlling obstruction

The highest ridge is not always the obstacle with least clearance. A lower obstacle nearer the observer can block a line that rises steeply towards a distant target. Calculate the clearance at every intermediate sample. The smallest value identifies the controlling obstruction for that line.

Raising both endpoints equally raises the entire line by the same amount. Raising only the target has a smaller effect near the observer. A point one tenth of the way along the line gains only one tenth of the target's increase. This makes it possible to calculate the height needed at one end.

### Compare the model with the site

A line through a row of samples describes a single direction. A viewshed extends the question to many targets across a surface. Include the appropriate obstacles, such as trees or buildings, and check whether the sample spacing resolves narrow features. For longer distances consider Earth's curvature and atmospheric conditions.

### When the curvature of Earth matters

The lab treats its short profile as flat. Extend a line of sight across a much longer part of a sphere. Even with equal heights at both ends, the surface rises above the straight chord in the middle. On a 20 km line the difference can be several metres.

Draw a circle of radius R and a chord of length L. The radius through the midpoint of the chord forms a right triangle with half the chord. The distance from the centre to the chord is √(R² − (L ÷ 2)²). Subtract this from R. When L is small relative to R, the result is approximately L² ÷ (8R).

For R = 6,371 km and L = 20 km the midpoint bulge is roughly 0.00785 km, or 7.85 m. At 1.4 km it is only about 0.04 m. That is small compared with a hill yet comparable to some marginal clearances. This geometry ignores atmospheric refraction and uses a spherical reference surface.

**Worked example** An observer at elevation 110 m looks towards a target at 130 m one kilometre away. At 400 m the line reaches 110 + 0.4 × 20 = 118 m. A ridge at 121 m blocks it by 3 m.

**Try it** If only the target is raised, how much extra height would make its line just touch the ridge? Describe why a visible target does not prove a reliable radio link.

<details>
<summary>Compare your approach</summary>

Raising the target by x raises the line at the ridge by 0.4x. Set 0.4x = 3 to get 7.5 m. This only gives grazing contact. A radio wave also spreads through space around that line. Obstructions in this region, called the Fresnel zone, can affect the signal even when the centre line is clear.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · Open the row profile for row 11. Compare a line joining the two end samples with a second line raised 234 m at both ends. Identify the controlling column. What if both ends rose by only 233 m?

<details>
<summary>Check your observation</summary>

Column 10 reaches 420 m. The unraised line there sits at about 186.96 m, a gap of about 233.04 m. Adding 234 m clears it by about 0.96 m. Adding 233 m leaves it just blocked in this idealised profile.

</details>

### A ridge in row 11

The table gives selected samples from the terrain lab. The endpoints are columns 1 and 29. The samples are 50 m apart. Raise both endpoints by 233 m. The lab checks all 27 interior columns, while this exercise inspects two near the highest ridge.

| Column | Distance from start | Ground |
| --- | --- | --- |
| 1 | 0 m | 186 m |
| 9 | 400 m | 417 m |
| 10 | 450 m | 420 m |
| 29 | 1,400 m | 189 m |

**1. Interpolate the line** Find the two lifted endpoint heights. Compute the line height at columns 9 and 10. Keep at least three decimal places.

<details>
<summary>Check step 1</summary>

The line runs from 419 to 422 m, rising by 3 m in 1,400 m. At column 9 its height is 419 + 3 × 400 ÷ 1,400 ≈ 419.857 m. At column 10 it is 419 + 3 × 450 ÷ 1,400 ≈ 419.964 m.

</details>

**2. Decide whether the ridge blocks the view** Compute both clearances. What would happen if the display rounded all heights to the nearest metre?

<details>
<summary>Check step 2</summary>

Column 9 has about +2.857 m of clearance. Column 10 has about −0.036 m, so the ridge blocks the line. Rounding the line height at column 10 to 420 m would produce an apparent tie. The lab uses the original value when deciding.

</details>

**3. Raise one end** How much extra height at the target alone would make the line just touch column 10? Compare with lifting both ends by a metre and check the lab's full profile.

<details>
<summary>Check step 3</summary>

The exact shortfall is 1 ÷ 28 m. The target lift reaches column 10 with a factor of 450 ÷ 1,400 = 9 ÷ 28. Dividing gives 1 ÷ 9 m, about 0.111 m of extra target height for contact there. Lifting both ends by one metre gives about +0.964 m at that point. The lab confirms column 10 controls the full row for equal lifts of 233 and 234 m.

</details>

**Quick check** A ridge lies one quarter of the horizontal distance from an observer to a target. The target alone rises by 8 m. How far does the straight sight line rise at the ridge?

- A. 6 m
- B. 8 m
- C. 2 m

<details>
<summary>Answer and reasoning</summary>

**C.** Multiply the target change by the fraction measured from the fixed observer. One quarter of 8 m is 2 m.

- **If you chose A** Six metres would apply three quarters of the way from the observer. Check which endpoint stays fixed.
- **If you chose B** Only the target rises the full eight metres. The change starts at zero at the observer and grows linearly along the profile.

</details>

**Challenge** In this model the midpoint bulge is about 2 m on a short chord. Double the chord length while keeping it short relative to the radius. What is the new approximate bulge?

- A. 4 m
- B. 8 km
- C. 8 m

<details>
<summary>Answer and reasoning</summary>

**C.** The approximation scales with the square of the chord length. Doubling the length multiplies the bulge by four, so 2 m becomes about 8 m.

- **If you chose A** That assumes the bulge grows directly with length. Check the exponent in the approximation.
- **If you chose B** The change in length affects the numerical factor. The units of the resulting height remain metres.

</details>

## 08 · Least-cost paths over terrain

A friction raster assigns cost per unit distance to each cell. Connect neighbouring centres and estimate a step cost by multiplying the mean endpoint friction by step length. The product is an edge weight in minutes when friction is in minutes per kilometre and distance in kilometres. With nonnegative costs, Dijkstra’s algorithm can compare detours around expensive cells. Impassable cells should be excluded explicitly. Uphill and downhill can require different directed costs.

### Turn a surface into a graph

Place a vertex at the centre of every passable cell. Connect it to allowed neighbours. The two important decisions are which moves are legal and how much each move costs. A cell with no data needs its own policy. Treating it as zero friction could create a route through an unobserved area.

Choose consistent units. If the raster stores travel speed, convert speed to time per kilometre before using a friction model. A speed of 5 km per hour corresponds to 12 minutes per kilometre. Averaging two speeds and then inverting can differ from averaging two time costs.

For a step between two centres, a simple rule assigns half of the distance to each cell. The cost is therefore distance times the mean of the two friction values. A diagonal covers more ground and can pass near blocked cells. Decide whether it is permitted before calculating its cost.

### Compare distance, travel time and effort

A short path may cross a steep area with high friction. A longer path along a valley can cost less. To measure a time difference, sum the costs of every step. Counting cells alone treats all steps as equally expensive and ignores the diagonal distances.

If ascent and descent have different costs, use directed edges. A route that is cheapest uphill may differ from the return trip. Validate the cost model against observations for the intended traveller and conditions.

### Check a route against the grid

Keep the predecessor of each improved label during the search. Trace back from the goal and check every step against the allowed moves. Recalculate the final cost from the original friction values. A line drawn across a blocked cell can reveal a mistake even if the reported total looks plausible.

### Map the extra cost of forcing a route through a point

A proposed path must pass a particular lookout. How much does that condition add to the best journey? On an undirected network, run a shortest-path search from each endpoint. At any candidate point, add the two labels to obtain the cost of the best journey via that point.

Suppose the direct optimum is 18 minutes. One lookout lies eight minutes from the start and twelve from the finish. Requiring a visit costs at least 20 minutes, an extra two. Another has labels of five and ten. Their sum is 15, which contradicts the claimed optimum. Check that both searches used the same network and units.

For directed movement, the second label must measure travel from the candidate to the finish. Compute it by reversing every edge before searching from the finish. A candidate with an unreachable leg has no finite through route. This method allows revisits and assumes that the two costs can be added.

**Worked example** Two adjacent cells have friction 2 and 4 minutes per kilometre. A 0.1 km orthogonal step costs 0.3 minutes. At the same resolution a diagonal step with the same endpoint costs takes about 0.424 minutes.

**Try it** Compare a direct 1 km route at friction 8 with a 1.5 km detour at friction 4. Calculate the detour length at which the two would tie. State a rule for cutting diagonally past a blocked corner.

<details>
<summary>Compare your approach</summary>

The direct cost is eight minutes and the detour costs six. A 2 km detour would tie. One conservative grid rule forbids diagonal movement when either adjacent orthogonal cell is blocked. Document the choice.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · Compare the east and southeast moves from row 11, column 13. Assign friction 2 to the east move and 1 to the southeast move. Compute cost as length times friction. Does the cheapest move match the water trace?

<details>
<summary>Check your observation</summary>

East costs 50 × 2 = 100 units. Southeast costs about 70.71 × 1 = 70.71. The blue downhill trace still selects east. Comparing two local costs is only a first step towards finding the cheapest complete path.

</details>

### A costly strip across a valley

A two-row grid has 100 m spacing. The values are friction in minutes per kilometre. Start at the west end of the top row and finish at the east end. Allow only horizontal and vertical moves. Use the mean of endpoint costs for each step.

| Row | West | Centre | East |
| --- | --- | --- | --- |
| Upper | 4 | 20 | 4 |
| Lower | 4 | 4 | 4 |

**1. Price the short route** Calculate the cost of the two upper steps. Compare it with a four-step detour through the lower row.

<details>
<summary>Check step 1</summary>

Each upper step costs 0.1 × (4 + 20) ÷ 2 = 1.2 minutes. The direct route costs 2.4 minutes. Four steps through the lower row cost 4 × 0.1 × 4 = 1.6 minutes. The detour is twice as long in distance and saves 0.8 minutes.

</details>

**2. Find the break-even value** Replace the upper centre's friction by an unknown value. At which value do these two routes tie?

<details>
<summary>Check step 2</summary>

The two upper steps together cost 0.1 × (4 + friction). Setting this equal to 1.6 gives a friction of 12 minutes per kilometre. Below 12 the direct route wins. Above 12 the lower route wins under the current movement rules.

</details>

**3. Allow diagonal moves** For the original grid, consider a route through the lower centre in two diagonal steps. What does it cost? What geometric assumption allowed the shortcut?

<details>
<summary>Check step 3</summary>

Both endpoints and the lower centre have friction four. Each diagonal costs 0.1 × √2 × 4 minutes. The two cost about 1.13 minutes. The shortcut assumes a direct diagonal movement between centres and ignores the neighbouring upper centre's high friction. Check whether that movement is physically possible before choosing it.

</details>

**Quick check** Two diagonal neighbours on a 100 m square grid have frictions 2 and 4 min/km. What is the step cost using mean endpoint friction?

- A. About 0.424 minutes
- B. About 0.300 minutes
- C. About 0.849 minutes

<details>
<summary>Answer and reasoning</summary>

**A.** The mean friction is 3 min/km. Multiply by 0.1 × √2 km to get about 0.424 minutes.

- **If you chose B** You used a side length. A diagonal covers more than 100 m on this grid.
- **If you chose C** This uses the sum of the endpoint frictions. The model asks for their mean before multiplying by distance.

</details>

**Challenge** The fastest trip takes 12 minutes. A directed network gives A → P as 5 minutes, P → B as 9 and B → P as 4. How much does requiring a stop at P add to the trip from A to B?

- A. 2 minutes
- B. −3 minutes
- C. 14 minutes

<details>
<summary>Answer and reasoning</summary>

**A.** Travel from A to P, then from P to B. The total is 5 + 9 = 14 minutes, two above the optimum. The reverse trip from B to P has a different cost.

- **If you chose B** That result uses the cost from the destination back towards P. A required stop cannot shorten the unconstrained optimum.
- **If you chose C** This is the full cost of the constrained trip. Subtract the original journey time to get the extra cost.

</details>
