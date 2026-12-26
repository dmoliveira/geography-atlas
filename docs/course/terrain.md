# Terrain modelling

## 01 · From samples to surfaces

A digital elevation model stores height samples on a grid or an irregular set of points. Check what the height describes. A surface model can include trees and rooftops, while a bare-earth terrain model aims to represent the ground underneath. The sample spacing and vertical reference are separate properties. The lab stores 29 rows and 29 columns of elevations at 50 m spacing. From the first to the last sample there are 28 gaps, so the span is 28 × 50 = 1,400 m. Smoothing can hide small but important breaks in slope.

**Worked example** Over a 15 m building, a surface model reports 127 m and the terrain model reports 112 m. Their difference estimates object height only if the grids, dates and vertical references are compatible.

**Try it** Choose models for two studies, a ground drainage exercise and a line of sight between rooftops. Explain what might go wrong when substituting one for the other.

<details>
<summary>Compare your approach</summary>

Ground flow usually starts from a terrain model with appropriate treatment of structures and culverts. Visibility needs relevant obstructions. A roof can act like a false hill in a bare-ground study, while removing it can invent a clear view.

</details>

**Quick check** Two height grids have equal cell widths. What still needs checking before subtraction?

- A. Whether they use identical file names
- B. Whether both are displayed in green
- C. Alignment, surface meaning and vertical datum

<details>
<summary>Answer and reasoning</summary>

**C.** A matching resolution cannot guarantee that corresponding cells describe the same location, object or height system.

</details>

## 02 · Slope from neighbouring cells

Estimate an eastward derivative by subtracting the western height from the eastern height and dividing by twice the cell spacing. Do the same northward. The gradient magnitude is the square root of the sum of squared derivatives. Multiply by 100 for percent grade or apply the inverse tangent for an angle. Horizontal and vertical units must agree.

**Worked example** With 10 m spacing, east and west heights of 108 and 102 m give a derivative of 6 ÷ 20 = 0.3. North and south are equal. The grade is 30% and the slope angle about 16.7°. These quantities are often confused.

**Try it** Now let north be 114 m and south 106 m. Compute the northward component of the gradient, gradient magnitude and slope angle. Explain the effect of doubling only the assumed grid spacing.

<details>
<summary>Compare your approach</summary>

The northward component is 8 ÷ 20 = 0.4. The magnitude is 0.5, giving 50% or about 26.6°. Doubling the horizontal spacing halves both components and the magnitude. The angle changes nonlinearly.

</details>

**Quick check** A rise of 10 m over 10 horizontal metres corresponds to which angle?

- A. 100°
- B. 10°
- C. 45°

<details>
<summary>Answer and reasoning</summary>

**C.** The grade is 100%, while the inverse tangent of one gives an angle of 45°.

</details>

## 03 · Aspect and hillshade

Aspect is the direction of steepest descent. In this course it is measured clockwise from north. A flat surface has no unique aspect. Hillshade estimates brightness from a light direction and a surface normal, a vector perpendicular to the surface. It helps reveal form but depends strongly on the chosen virtual light.

**Worked example** If height rises only towards the east, steepest descent points west, or 270°. A low light from the east leaves much of this west-facing surface dark. Reversing the light can reverse apparent relief without changing the heights.

**Try it** Choose Plan in Terrain studio. Keep the source at row 11, column 13. Leave contours at 50 m and turn the light from 310° to 130°. Compare the shading, the contours, the marked height and the drainage trace. Which should stay fixed?

<details>
<summary>Compare your approach</summary>

Bright and dark sides change. The source stays at 353 m, the trace drops 183 m over 13 steps and the contour lines stay in place. The model uses original heights to calculate slopes. Rotate the viewpoint separately so you can distinguish lighting from geometry.

</details>

**Quick check** How should aspect be stored on an exactly flat cell?

- A. Always 0° north
- B. Always 180° south
- C. Undefined or a documented special value

<details>
<summary>Answer and reasoning</summary>

**C.** The zero gradient gives no preferred downslope direction. A valid compass direction would invent one.

</details>

## 04 · Where water goes

A single-flow D8 model sends water from each cell to one of its eight neighbours. Select the steepest positive drop divided by horizontal travel distance. For square cells a diagonal step spans √2 times the side length. Ties, flats, edges and pits require explicit rules. In the lab examine neighbours from the top row to the bottom, left to right within each row. Keep the first steepest descent in a tie. Stop at the grid edge or if no neighbour is lower. This approximation can favour grid directions.

**Worked example** From height 100 m on a 10 m grid the east neighbour is 94 m and the northeast neighbour 92 m. Drops are 6 and 8 m, but gradients are 0.60 and about 0.566. The east path is steeper despite its smaller drop. In Terrain studio choose Check the first step to see how this comparison works with eight neighbours on a 50 m grid.

**Try it** Lower the northeast cell to 91 m and recompute both gradients. What happens if every neighbour instead sits above the centre?

<details>
<summary>Compare your approach</summary>

The diagonal gradient becomes 9 ÷ 14.14 ≈ 0.636, beating 0.60. With no lower neighbour the centre is a local sink under this rule. Investigate whether it represents a real depression or an artefact.

</details>

**Quick check** Which D8 candidate wins on an equal-sided grid?

- A. The greatest positive drop per horizontal distance
- B. Always the lowest elevation
- C. Always the closest neighbour

<details>
<summary>Answer and reasoning</summary>

**A.** Comparing slope accounts for the longer diagonal distance. Comparing raw drops can select the wrong neighbour.

</details>

## 05 · Accumulating upstream area

After assigning downslope links, add contributions from all upstream cells. Here every valid cell contributes one unit including itself. Process sources before their receivers so each contribution passes downstream once. If every link descends strictly, the network is acyclic. Other software can exclude the current cell, so check the convention.

**Worked example** Cells A and B drain to C. C and D drain to E. A, B and D each contribute one. C accumulates three including itself. E accumulates five. With 20 m square cells this represents 2,000 square metres.

**Try it** Add one new cell flowing into B. Recalculate B, C and E and convert the outlet area into hectares. Write a test for conservation across two separate outlets.

<details>
<summary>Compare your approach</summary>

B now has two, C four and E six. Six times 400 is 2,400 square metres or 0.24 hectares. If every valid cell drains to exactly one terminal outlet, outlet counts sum to the valid cell count.

</details>

**Quick check** Why process cells from high to low for strictly descending links?

- A. High cells always contribute more rain
- B. All incoming contributions arrive before the receiver is processed
- C. It makes every cell a sink

<details>
<summary>Answer and reasoning</summary>

**B.** The order follows the directed edges, allowing a single accumulation pass once the cells have been sorted.

</details>

## 06 · Depressions and reservoir volume

A depression is a locally low region. Some are real lakes or quarries. Others result from missing culverts, noise or grid artefacts. Filling raises the depression to its spill elevation. Water can then reach the rim across a flat surface, but a strictly downhill algorithm still needs a rule to route across that flat. Breaching cuts a route through a barrier instead. Both interventions change the surface, so preserve the original and record each adjustment.

**Worked example** Three submerged 10 m square cells have floor heights 96, 98 and 99 m beneath a level surface at 100 m. Their depths total 7 m. Multiplying each depth by 100 square metres gives a volume of 700 cubic metres.

**Try it** Lower the surface to 98 m. Exclude dry cells and compare volumes. What additional information would be needed to use a similar estimate with real bathymetry?

<details>
<summary>Compare your approach</summary>

Only the 96 m cell has positive depth, giving 200 cubic metres. Check connectivity, below-water elevations, bank geometry and vertical datum. A flat water surface in a terrain image may hide the true floor.

</details>

**Quick check** Which expression avoids negative storage contributions?

- A. Cell area × floor height
- B. Cell area × (floor height − water level)
- C. Cell area × max(0, water level − floor height)

<details>
<summary>Answer and reasoning</summary>

**C.** Only a floor below the water level contributes positive depth. The simple formula also assumes the cell is connected to the water body.

</details>

## 07 · Line of sight

In a short planar profile, the sight line interpolates between observer and target elevations including their heights above ground. A sampled obstacle above that line blocks the view. At long distances Earth curvature and atmospheric refraction may matter. Sparse profiles can miss narrow obstructions, so the result belongs to the model and resolution used.

**Worked example** An observer at elevation 110 m looks towards a target at 130 m one kilometre away. At 400 m the line reaches 110 + 0.4 × 20 = 118 m. A ridge at 121 m blocks it by 3 m.

**Try it** If only the target is raised, how much extra height would make its line just touch the ridge? Describe why a visible target does not prove a reliable radio link.

<details>
<summary>Compare your approach</summary>

Raising the target by x raises the line at the ridge by 0.4x. Set 0.4x = 3 to get 7.5 m. This only gives grazing contact. A radio wave also spreads through space around that line. Obstructions in this region, called the Fresnel zone, can affect the signal even when the centre line is clear.

</details>

**Quick check** Which quantity determines the interpolation weight at an obstacle?

- A. The absolute elevation of the observer
- B. The map’s colour scale
- C. Distance to the obstacle divided by total horizontal distance

<details>
<summary>Answer and reasoning</summary>

**C.** The fraction measures progress along the profile. The endpoint elevations determine the vertical change applied to that fraction.

</details>

## 08 · Least-cost paths over terrain

A friction raster assigns cost per unit distance to each cell. Connect neighbouring centres and estimate a step cost by multiplying the mean endpoint friction by step length. The product is an edge weight in minutes when friction is in minutes per kilometre and distance in kilometres. With nonnegative costs, Dijkstra’s algorithm can compare detours around expensive cells. Impassable cells should be excluded explicitly. Uphill and downhill can require different directed costs.

**Worked example** Two adjacent cells have friction 2 and 4 minutes per kilometre. A 0.1 km orthogonal step costs 0.3 minutes. At the same resolution a diagonal step with the same endpoint costs takes about 0.424 minutes.

**Try it** Compare a direct 1 km route at friction 8 with a 1.5 km detour at friction 4. Calculate the detour length at which the two would tie. State a rule for cutting diagonally past a blocked corner.

<details>
<summary>Compare your approach</summary>

The direct cost is eight minutes and the detour costs six. A 2 km detour would tie. One conservative grid rule forbids diagonal movement when either adjacent orthogonal cell is blocked. Document the choice.

</details>

**Quick check** Which quantity belongs on a cost-weighted graph edge?

- A. Endpoint elevation alone
- B. The number of cells in the entire raster
- C. Travel distance times a suitable cost per distance

<details>
<summary>Answer and reasoning</summary>

**C.** An edge cost represents incremental effort. Multiplying by physical distance keeps diagonal and orthogonal moves comparable.

</details>
