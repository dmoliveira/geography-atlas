# Surveying & geodesy

## 01 · From sphere to ellipsoid

A sphere is a useful first model for global distances. Earth’s rotation contributes to a slight flattening at the poles. A reference ellipsoid models that shape with an equatorial radius a and a shorter polar radius b. Flattening is (a − b) ÷ a. Survey coordinates need a defined relationship between that mathematical surface and the physical Earth.

**Worked example** Take rounded radii of 6,378 km and 6,357 km. Subtract the polar radius from the equatorial radius. Flattening is 21 ÷ 6,378 ≈ 0.0033, or about 0.33%. The distinction can be hard to see in a classroom model and still matter to a survey.

**Try it** Build a scale drawing with an equatorial radius of 300 mm. How far inside that circle should you put the polar point? Explain the precision limit of your drawing.

<details>
<summary>Compare your approach</summary>

The difference is 300 × 21 ÷ 6,378 ≈ 0.99 mm. A thick pencil could obscure the entire effect. Record that the radii here are rounded for teaching.

</details>

**Explore** [The living globe](https://dmoliveira.github.io/geography-atlas/#/lab/maps) · Set A to the Gulf of Guinea and B to the North Pole by moving its latitude to 90°. Compare that distance with a 90° equatorial arc. Why do they match in the lab?

<details>
<summary>Check your observation</summary>

Both quarter circles measure about 10,008 km on the lab sphere of radius 6,371 km. A survey on an ellipsoid needs its equatorial radius and flattening. Rotating this globe cannot reveal that difference.

</details>

**Quick check** You convert both radii of an ellipsoid from kilometres to metres. What happens to its flattening (a − b) ÷ a?

- A. It grows by a factor of 1,000
- B. It falls by a factor of 1,000
- C. Its numerical value is unchanged

<details>
<summary>Answer and reasoning</summary>

**C.** The same factor of 1,000 multiplies the numerator and denominator and cancels. Flattening is a dimensionless ratio.

- **If you chose A** The difference between the radii does grow by 1,000. Apply the same conversion to the denominator as well.
- **If you chose B** The denominator grows, but the two radii in the numerator share that unit change. Write the conversion on every term.

</details>

## 02 · Datums and moving ground

A geodetic datum relates a coordinate system to Earth. A reference frame puts this into practice with measured points, their coordinates and sometimes their velocities. Positions can change as tectonic plates move. An epoch states the time at which a position applies. Record the frame, epoch, axis order and units. A pair of long decimal numbers cannot substitute for this information.

**Worked example** A synthetic marker moves east at 35 mm per year relative to a global frame. A position measured in 2010 and another in 2020 could differ by about 350 mm even with excellent instruments. A plate-fixed frame could show much less motion.

**Try it** Two surveys disagree by 0.42 m east after twelve years. Calculate the implied annual velocity. List two checks before interpreting it as tectonic motion.

<details>
<summary>Compare your approach</summary>

The apparent eastward rate is 0.42 ÷ 12 = 0.035 m per year. Confirm the same physical mark was observed and express both positions in one frame, retaining their observation epochs. Moving both positions to the same date with an assumed velocity can remove the very motion you seek. Check for local disturbance and measurement error before attributing the shift to a plate.

</details>

**Explore** [Traverse survey](https://dmoliveira.github.io/geography-atlas/#/lab/survey) · Close the loop by setting leg 4 to 100 m. Export the coordinates. In a second copy, add 0.42 m to every easting, including the start. How much does the closure change?

<details>
<summary>Check your observation</summary>

It stays zero. Each endpoint and the origin move together, so their differences are unchanged. Comparing the two copies with a fixed external mark and a stated epoch could reveal the offset.

</details>

**Quick check** A monument’s two survey positions are six years apart. What comparison can reveal its average motion in a chosen global frame?

- A. Shift both positions to one date using the velocity being tested
- B. Use a common frame and keep the original survey dates
- C. Subtract coordinates in the two original, different frames

<details>
<summary>Answer and reasoning</summary>

**B.** Compare the same monument in one frame while keeping the elapsed time. Divide its displacement by six years and report the measurement uncertainty.

- **If you chose A** If you first subtract the motion predicted by that velocity, the difference measures a residual. What motion are you trying to estimate?
- **If you chose C** Frame origins, orientations and their time dependence can contribute to the difference. Express the two positions on a common basis.

</details>

## 03 · Satellite ranging

A three-dimensional fix with an unknown clock bias has four unknowns and needs at least four independent range observations. Each satellite constrains the three coordinates and the shared clock term together. Multiplying travel time by the speed of light gives a range estimate. An offset in the receiver clock affects all these pseudoranges. A three-dimensional fix with an unknown clock bias needs at least four independent range observations, one for each of the three coordinates and the shared clock term together. Each observation constrains all four unknowns.

**Worked example** Light travels about 300,000 km in one second. A timing error of one microsecond therefore corresponds to about 300 m of range error. The receiver solves for its clock bias as part of the fix.

**Try it** Estimate the range effect of a 20 nanosecond delay. Explain why four satellites clustered in the same direction can still produce a poor position.

<details>
<summary>Compare your approach</summary>

Multiply 300 million metres per second by 20 billionths of a second to get about 6 m. Similar sight lines provide weak constraints in some directions. A broader arrangement often improves geometry.

</details>

**Explore** [Buffer & overlay](https://dmoliveira.github.io/geography-atlas/#/lab/gis) · Use the two sensor circles as a flat analogy for range measurements. Set radius to 250 m. Sketch the two places exactly 250 m from both centres. How would a third range help?

<details>
<summary>Check your observation</summary>

The centres are 400 m apart. At the midpoint, move 150 m up or down since 200² + 150² = 250². A third centre off the line through the first two can distinguish the solutions. Satellite positioning adds height and clock error.

</details>

**Quick check** A receiver clock is 2 microseconds fast. Roughly how much extra distance would that add to each uncorrected pseudorange?

- A. 600 m
- B. 0.6 m
- C. 600 km

<details>
<summary>Answer and reasoning</summary>

**A.** A fast receiver clock makes the apparent travel time longer. Multiply 300,000,000 m/s by 0.000002 s to get 600 m of common range bias.

- **If you chose B** At this speed, 0.6 m is about two nanoseconds of travel. Check the number of seconds in a microsecond.
- **If you chose C** The speed 300,000 is in kilometres per second. Multiply by two millionths of a second and convert the resulting kilometres to metres.

</details>

## 04 · Height above what?

A satellite solution may give ellipsoidal height h. A levelled map often uses orthometric height H relative to a gravity-based surface called the geoid. A local geoid model supplies the separation N. In the usual relationship h ≈ H + N, the separation can be negative. Vertical datum and units belong with every elevation dataset.

**Worked example** A receiver gives h = 142 m and the matching geoid model gives N = 22 m. The approximate orthometric height is 142 − 22 = 120 m. Treating the two heights as interchangeable would introduce a substantial bias.

**Try it** At a second point h is 73 m and N is −15 m. Calculate H. Explain what else you would need before comparing with a local tide gauge.

<details>
<summary>Compare your approach</summary>

Calculate 73 − (−15) = 88 m. Identify the tide gauge’s own vertical datum and epoch and obtain a documented relationship to the chosen height system.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · Read the source height and drop at row 11, column 13. Imagine converting every height to another reference by subtracting 30 m. Recompute the final height and drop.

<details>
<summary>Check your observation</summary>

The source and endpoint were 353 and 170 m. They become 323 and 140 m. The drop stays 183 m because the offset was constant. Real reference surfaces can vary across a grid.

</details>

**Quick check** An ellipsoidal height h is 95 m and an orthometric height H is 105 m. What geoid separation N fits h ≈ H + N?

- A. +10 m
- B. −10 m
- C. +200 m

<details>
<summary>Answer and reasoning</summary>

**B.** Rearrange to get N ≈ h − H = 95 − 105 = −10 m. Check that 105 + (−10) returns 95.

- **If you chose A** A positive separation would put h above H. Substitute your sign into the stated relationship.
- **If you chose C** Adding the heights counts both references. Isolate the term that converts one height to the other.

</details>

## 05 · Bearings into coordinates

Use easting for the horizontal coordinate increasing right and northing for the vertical coordinate increasing up on a north-up plan. Draw a right triangle with the leg of length d as its hypotenuse. With bearing θ measured clockwise from grid north, east is the opposite side and north the adjacent side. The signed changes are d × sin θ east and d × cos θ north. Most programming languages expect radians. Convert degrees by multiplying by π ÷ 180. Use the same unit for the starting point and the displacement.

**Worked example** From (500, 200) metres a 100 m line at 30° adds 50 m east and about 86.60 m north. The endpoint is approximately (550, 286.60). At 0° all of the displacement must go north, a useful test of the formula.

**Try it** Compute the endpoint of a 40 m leg at 270° from (500, 200). Design two unit tests that expose swapped sine and cosine.

<details>
<summary>Compare your approach</summary>

The new point is (460, 200). At 0° expect (500, 240) and at 90° expect (540, 200). Use a small tolerance for floating-point roundoff.

</details>

**Explore** [Traverse survey](https://dmoliveira.github.io/geography-atlas/#/lab/survey) · Change leg 1 to a bearing of 30° and a length of 100 m. Predict which component will be larger before inspecting the first endpoint in the CSV.

<details>
<summary>Check your observation</summary>

The endpoint is 50 m east and about 86.60 m north. A small clockwise angle from north leaves the larger component pointing north. At 60° the two components swap.

</details>

**Quick check** A leg has length d and grid bearing θ clockwise from north. Which formula gives its signed easting change?

- A. d × cos θ
- B. d ÷ sin θ
- C. d × sin θ

<details>
<summary>Answer and reasoning</summary>

**C.** At 30° a 100 m leg gains 50 m east. Multiplying by sine gives 50, cosine gives 86.60 and dividing by sine gives 200. At 90° both sine formulas give 100, so that test alone cannot distinguish them.

- **If you chose A** Try a due-north leg. At 0° this formula sends the full length east. Which component should be zero?
- **If you chose B** At 90° this looks plausible. Try 30°, where the sine is 0.5. Can one component be longer than the whole leg?

</details>

## 06 · Closing a traverse

A traverse chains measured displacements. If a route returns to its starting mark, the vector sum should be zero. The distance between computed and known endpoints is the linear misclosure. A small misclosure is useful evidence of internal consistency. Compensating errors can still hide a badly located intermediate point.

**Worked example** A nominal loop ends 0.30 m east and 0.40 m south of the start. Its misclosure is the square root of 0.30² + 0.40², or 0.50 m. Divide total length by the gap. For a 1,000 m route, 1,000 ÷ 0.50 = 2,000 gives one part in 2,000. For a computed gap of zero report the gap and rounding precision directly.

**Try it** Draw a 100 m square, but enter 99 m for its westward leg. Calculate the error vector. Next shorten both east and west legs to 99 m.

<details>
<summary>Compare your approach</summary>

The first route ends 1 m east. The second closes perfectly, yet its east–west dimension is short by a metre. An independent diagonal of the intended square is √(100² + 100²) ≈ 141.42 m. The rectangle gives √(99² + 100²) ≈ 140.72 m. A diagonal check could expose the error if measured precisely enough.

</details>

**Explore** [Traverse survey](https://dmoliveira.github.io/geography-atlas/#/lab/survey) · Set leg 4 to 100 m, then rotate every bearing by 10° to 10°, 100°, 190° and 280°. Compare the gap and the first exported endpoint with the original square.

<details>
<summary>Check your observation</summary>

Opposite legs still cancel and the gap is zero. The first point now lies about 17.36 m east and 98.48 m north. One independently known direction would expose the rotation.

</details>

**Quick check** A 2,000 m traverse ends 0.3 m west and 0.4 m north of the start. What is the relative closure?

- A. One part in 4,000
- B. One part in about 2,857
- C. One part in 5,000

<details>
<summary>Answer and reasoning</summary>

**A.** The gap is √(0.3² + 0.4²) = 0.5 m. Divide the full traverse length by that gap to get 2,000 ÷ 0.5 = 4,000.

- **If you chose B** Adding perpendicular offsets gives the length of a two-leg detour. Find the straight-line gap instead.
- **If you chose C** Using the larger component alone ignores the westward offset. Sketch a right triangle with both offsets as legs.

</details>

## 07 · Precision, accuracy and bias

Repeated measurements that cluster together are precise. Accuracy refers to closeness to the intended value. A constant instrument offset can produce tight clusters far from an independent reference. Random scatter often decreases in an average of independent observations. A shared bias remains unless it is identified and corrected.

**Worked example** A benchmark is 100.00 m high. Three readings of 100.39, 100.40 and 100.41 m have a mean error of +0.40 m and little scatter. An average alone does not solve that discrepancy.

**Try it** Compare readings of 99.8, 100.0 and 100.2 m on the same mark. Which set has the more accurate mean? Which is more precise? Identify a possible test of systematic error.

<details>
<summary>Compare your approach</summary>

The second set averages 100 m. Its range is 100.2 − 99.8 = 0.4 m, twenty times the 0.02 m range of the first set. The first is more precise. Check the instrument against other trusted marks and repeat after changing the setup.

</details>

**Explore** [Traverse survey](https://dmoliveira.github.io/geography-atlas/#/lab/survey) · Set all four distances to 101 m with the original bearings. Repeat the calculation of the perimeter as if your measuring tape always reads 1% high. Does the gap help diagnose this bias?

<details>
<summary>Check your observation</summary>

The displayed perimeter is 404 m. Dividing by 1.01 restores 400 m. The loop closed in either case, so repeated perfect closure could coexist with a length bias.

</details>

**Quick check** A sensor reports 100.39, 100.40 and 100.41 m on a trusted 100.00 m mark. Which problem is most evident?

- A. A large spread between readings
- B. Noise removed by averaging the readings
- C. A shared upward bias of about 0.40 m

<details>
<summary>Answer and reasoning</summary>

**C.** The mean exceeds the reference by 0.40 m. The readings cluster tightly, so check calibration or a shared reference error.

- **If you chose A** The range is only 0.02 m. Compare that spread with the gap between the average and the reference mark.
- **If you chose B** Calculate the average. An offset shared by every reading can survive even when the readings agree closely.

</details>

## 08 · Matching survey control

Georeferencing relates image positions to coordinates on the ground. An affine transformation permits translation, rotation, scaling and shear. For image column u and row v, write east = au + bv + c and north = du + ev + f. Each matched point supplies two equations. Solving for all six coefficients needs at least three pairs whose image points do not lie on one straight line. Extra points can help estimate a fit and expose errors. Set aside independent checkpoints to evaluate performance away from the fitted controls.

**Worked example** Three points along a straight road all have image row v = 0. The terms bv and ev vanish for all three. Even a perfect fit tells you nothing about b or e. A point off the road gives the missing information. A small residual at fitted points is insufficient evidence for the rest of the image.

**Try it** Select six control and two check locations on a sketch of a rectangular harbour. Explain why the shoreline itself can be a poor choice of control.

<details>
<summary>Compare your approach</summary>

Spread stable identifiable locations across the scene, including corners and interior. Reserve checks in different parts of the image. Shorelines can move with tides, waves and season, so fixed structures with known coordinates are preferable.

</details>

**Explore** [River city](https://dmoliveira.github.io/geography-atlas/#/trip/city) · Select the river crossing and the rail corridor. Sketch four places where durable features could anchor an old city map. Reserve a fifth point as a check and justify rejecting a waterline.

<details>
<summary>Check your observation</summary>

A verified bridge abutment or persistent street junction can be located on both dates. Spread the anchors around the scene and test an unused point. Water level and engineering works can move an apparent river edge.

</details>

**Quick check** Three image controls all have row v = 0. In east = au + bv + c, which coefficient cannot be estimated from those controls?

- A. a
- B. b
- C. c

<details>
<summary>Answer and reasoning</summary>

**B.** The product bv is zero for every control, regardless of b. A point off that row is needed to detect change in the vertical image direction.

- **If you chose A** Different columns u along the row still reveal how easting changes horizontally. Look for a term that vanishes in every equation.
- **If you chose C** The intercept shifts every easting by the same amount. Distinct columns can identify that shift and the horizontal slope.

</details>
