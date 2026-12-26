# Terrain modelling

## 01 · From samples to surfaces

A digital elevation model stores height samples on a grid or an irregular set of points. Check what the height describes. A surface model can include trees and rooftops, while a bare-earth terrain model aims to represent the ground underneath. The sample spacing and vertical reference are separate properties. The lab stores 29 rows and 29 columns of elevations at 50 m spacing. From the first to the last sample there are 28 gaps, so the span is 28 × 50 = 1,400 m. Smoothing can hide small but important breaks in slope.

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

## 02 · Slope from neighbouring cells

Estimate an eastward derivative by subtracting the western height from the eastern height and dividing by twice the cell spacing. Do the same northward. The gradient magnitude is the square root of the sum of squared derivatives. Multiply by 100 for percent grade or apply the inverse tangent for an angle. Horizontal and vertical units must agree.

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

## 03 · Aspect and hillshade

Aspect is the direction of steepest descent. In this course it is measured clockwise from north. A flat surface has no unique aspect. Hillshade estimates brightness from a light direction and a surface normal, a vector perpendicular to the surface. It helps reveal form but depends strongly on the chosen virtual light.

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

## 04 · Where water goes

A single-flow D8 model sends water from each cell to one of its eight neighbours. Select the steepest positive drop divided by horizontal travel distance. For square cells a diagonal step spans √2 times the side length. Ties, flats, edges and pits require explicit rules. In the lab examine neighbours from the top row to the bottom, left to right within each row. Keep the first steepest descent in a tie. Stop at the grid edge or if no neighbour is lower. This approximation can favour grid directions.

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

## 05 · Accumulating upstream area

After assigning downslope links, add contributions from all upstream cells. Here every valid cell contributes one unit including itself. Process sources before their receivers so each contribution passes downstream once. If every link descends strictly, the network is acyclic. Other software can exclude the current cell, so check the convention.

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

## 06 · Depressions and reservoir volume

A depression is a locally low region. Some are real lakes or quarries. Others result from missing culverts, noise or grid artefacts. Filling raises the depression to its spill elevation. Water can then reach the rim across a flat surface, but a strictly downhill algorithm still needs a rule to route across that flat. Breaching cuts a route through a barrier instead. Both interventions change the surface, so preserve the original and record each adjustment.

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

## 07 · Line of sight

In a short planar profile, the sight line interpolates between observer and target elevations including their heights above ground. A sampled obstacle above that line blocks the view. At long distances Earth curvature and atmospheric refraction may matter. Sparse profiles can miss narrow obstructions, so the result belongs to the model and resolution used.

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

## 08 · Least-cost paths over terrain

A friction raster assigns cost per unit distance to each cell. Connect neighbouring centres and estimate a step cost by multiplying the mean endpoint friction by step length. The product is an edge weight in minutes when friction is in minutes per kilometre and distance in kilometres. With nonnegative costs, Dijkstra’s algorithm can compare detours around expensive cells. Impassable cells should be excluded explicitly. Uphill and downhill can require different directed costs.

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
