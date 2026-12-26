# Surveying & geodesy

## 01 · From sphere to ellipsoid

A sphere is a useful first model for global distances. Earth’s rotation contributes to a slight flattening at the poles. A reference ellipsoid models that shape with an equatorial radius a and a shorter polar radius b. Flattening is (a − b) ÷ a. Survey coordinates need a defined relationship between that mathematical surface and the physical Earth.

**Worked example** Take rounded radii of 6,378 km and 6,357 km. Subtract the polar radius from the equatorial radius. Flattening is 21 ÷ 6,378 ≈ 0.0033, or about 0.33%. The distinction can be hard to see in a classroom model and still matter to a survey.

**Try it** Build a scale drawing with an equatorial radius of 300 mm. How far inside that circle should you put the polar point? Explain the precision limit of your drawing.

<details>
<summary>Compare your approach</summary>

The difference is 300 × 21 ÷ 6,378 ≈ 0.99 mm. A thick pencil could obscure the entire effect. Record that the radii here are rounded for teaching.

</details>

**Quick check** What are the units of flattening?

- A. Metres
- B. It is dimensionless
- C. Square kilometres

<details>
<summary>Answer and reasoning</summary>

**B.** Dividing a length difference by a length cancels the units.

</details>

## 02 · Datums and moving ground

A geodetic datum relates a coordinate system to Earth. A reference frame puts this into practice with measured points, their coordinates and sometimes their velocities. Positions can change as tectonic plates move. An epoch states the time at which a position applies. Record the frame, epoch, axis order and units. A pair of long decimal numbers cannot substitute for this information.

**Worked example** A synthetic marker moves east at 35 mm per year relative to a global frame. A position measured in 2010 and another in 2020 could differ by about 350 mm even with excellent instruments. A plate-fixed frame could show much less motion.

**Try it** Two surveys disagree by 0.42 m east after twelve years. Calculate the implied annual velocity. List two checks before interpreting it as tectonic motion.

<details>
<summary>Compare your approach</summary>

The apparent eastward rate is 0.42 ÷ 12 = 0.035 m per year. Confirm the same physical mark was observed and express both positions in one frame, retaining their observation epochs. Moving both positions to the same date with an assumed velocity can remove the very motion you seek. Check for local disturbance and measurement error before attributing the shift to a plate.

</details>

**Quick check** What additional metadata matters when a coordinate frame changes with time?

- A. Coordinate epoch
- B. File creation program alone
- C. Symbol diameter

<details>
<summary>Answer and reasoning</summary>

**A.** The coordinate epoch ties a position to a date. File creation may happen much later.

</details>

## 03 · Satellite ranging

A three-dimensional fix with an unknown clock bias has four unknowns and needs at least four independent range observations. Each satellite constrains the three coordinates and the shared clock term together. Multiplying travel time by the speed of light gives a range estimate. An offset in the receiver clock affects all these pseudoranges. A three-dimensional fix with an unknown clock bias needs at least four independent range observations, one for each of the three coordinates and the shared clock term together. Each observation constrains all four unknowns.

**Worked example** Light travels about 300,000 km in one second. A timing error of one microsecond therefore corresponds to about 300 m of range error. The receiver solves for its clock bias as part of the fix.

**Try it** Estimate the range effect of a 20 nanosecond delay. Explain why four satellites clustered in the same direction can still produce a poor position.

<details>
<summary>Compare your approach</summary>

Multiply 300 million metres per second by 20 billionths of a second to get about 6 m. Similar sight lines provide weak constraints in some directions. A broader arrangement often improves geometry.

</details>

**Quick check** How many independent pseudorange equations are normally needed for the four unknowns?

- A. Exactly two
- B. Three with no other information
- C. At least four

<details>
<summary>Answer and reasoning</summary>

**C.** The common receiver clock error adds a fourth unknown beyond the three spatial coordinates.

</details>

## 04 · Height above what?

A satellite solution may give ellipsoidal height h. A levelled map often uses orthometric height H relative to a gravity-based surface called the geoid. A local geoid model supplies the separation N. In the usual relationship h ≈ H + N, the separation can be negative. Vertical datum and units belong with every elevation dataset.

**Worked example** A receiver gives h = 142 m and the matching geoid model gives N = 22 m. The approximate orthometric height is 142 − 22 = 120 m. Treating the two heights as interchangeable would introduce a substantial bias.

**Try it** At a second point h is 73 m and N is −15 m. Calculate H. Explain what else you would need before comparing with a local tide gauge.

<details>
<summary>Compare your approach</summary>

Calculate 73 − (−15) = 88 m. Identify the tide gauge’s own vertical datum and epoch and obtain a documented relationship to the chosen height system.

</details>

**Quick check** Given h = 95 m and H = 105 m, what is N?

- A. +10 m
- B. −10 m
- C. 200 m

<details>
<summary>Answer and reasoning</summary>

**B.** Rearranging gives N ≈ h − H. The negative sign puts the geoid below the reference ellipsoid here.

</details>

## 05 · Bearings into coordinates

Use easting for the horizontal coordinate increasing right and northing for the vertical coordinate increasing up on a north-up plan. Draw a right triangle with the leg of length d as its hypotenuse. With bearing θ measured clockwise from grid north, east is the opposite side and north the adjacent side. The signed changes are d × sin θ east and d × cos θ north. Most programming languages expect radians. Convert degrees by multiplying by π ÷ 180. Use the same unit for the starting point and the displacement.

**Worked example** From (500, 200) metres a 100 m line at 30° adds 50 m east and about 86.60 m north. The endpoint is approximately (550, 286.60). At 0° all of the displacement must go north, a useful test of the formula.

**Try it** Compute the endpoint of a 40 m leg at 270° from (500, 200). Design two unit tests that expose swapped sine and cosine.

<details>
<summary>Compare your approach</summary>

The new point is (460, 200). At 0° expect (500, 240) and at 90° expect (540, 200). Use a small tolerance for floating-point roundoff.

</details>

**Quick check** Which formula gives easting change for a clockwise bearing from north?

- A. d × cos θ
- B. d ÷ sin θ
- C. d × sin θ

<details>
<summary>Answer and reasoning</summary>

**C.** At 30° the east component is half the length. Multiplying 100 m by sin 30° gives 50 m. Dividing gives an impossible 200 m, and cosine gives the north component of 86.60 m. A 90° test alone cannot tell multiplication and division by sine apart.

</details>

## 06 · Closing a traverse

A traverse chains measured displacements. If a route returns to its starting mark, the vector sum should be zero. The distance between computed and known endpoints is the linear misclosure. A small misclosure is useful evidence of internal consistency. Compensating errors can still hide a badly located intermediate point.

**Worked example** A nominal loop ends 0.30 m east and 0.40 m south of the start. Its misclosure is the square root of 0.30² + 0.40², or 0.50 m. Divide total length by the gap. For a 1,000 m route, 1,000 ÷ 0.50 = 2,000 gives one part in 2,000. For a computed gap of zero report the gap and rounding precision directly.

**Try it** Draw a 100 m square, but enter 99 m for its westward leg. Calculate the error vector. Next shorten both east and west legs to 99 m.

<details>
<summary>Compare your approach</summary>

The first route ends 1 m east. The second closes perfectly, yet its east–west dimension is short by a metre. An independent diagonal of the intended square is √(100² + 100²) ≈ 141.42 m. The rectangle gives √(99² + 100²) ≈ 140.72 m. A diagonal check could expose the error if measured precisely enough.

</details>

**Quick check** Which pair gives 5 m of linear misclosure?

- A. 3 m east and 4 m north
- B. 3 m east and 2 m north
- C. 5 m east and 5 m north

<details>
<summary>Answer and reasoning</summary>

**A.** The perpendicular components combine by the Pythagorean theorem, not by ordinary addition.

</details>

## 07 · Precision, accuracy and bias

Repeated measurements that cluster together are precise. Accuracy refers to closeness to the intended value. A constant instrument offset can produce tight clusters far from an independent reference. Random scatter often decreases in an average of independent observations. A shared bias remains unless it is identified and corrected.

**Worked example** A benchmark is 100.00 m high. Three readings of 100.39, 100.40 and 100.41 m have a mean error of +0.40 m and little scatter. An average alone does not solve that discrepancy.

**Try it** Compare readings of 99.8, 100.0 and 100.2 m on the same mark. Which set has the more accurate mean? Which is more precise? Identify a possible test of systematic error.

<details>
<summary>Compare your approach</summary>

The second set averages 100 m. Its range is 100.2 − 99.8 = 0.4 m, twenty times the 0.02 m range of the first set. The first is more precise. Check the instrument against other trusted marks and repeat after changing the setup.

</details>

**Quick check** What typically persists when many independent readings share the same offset?

- A. All random noise in the mean
- B. Systematic bias
- C. The original range of possible means

<details>
<summary>Answer and reasoning</summary>

**B.** A shared offset is added to every reading and therefore also to their average.

</details>

## 08 · Matching survey control

Georeferencing relates image positions to coordinates on the ground. An affine transformation permits translation, rotation, scaling and shear. For image column u and row v, write east = au + bv + c and north = du + ev + f. Each matched point supplies two equations. Solving for all six coefficients needs at least three pairs whose image points do not lie on one straight line. Extra points can help estimate a fit and expose errors. Set aside independent checkpoints to evaluate performance away from the fitted controls.

**Worked example** Three points along a straight road all have image row v = 0. The terms bv and ev vanish for all three. Even a perfect fit tells you nothing about b or e. A point off the road gives the missing information. A small residual at fitted points is insufficient evidence for the rest of the image.

**Try it** Select six control and two check locations on a sketch of a rectangular harbour. Explain why the shoreline itself can be a poor choice of control.

<details>
<summary>Compare your approach</summary>

Spread stable identifiable locations across the scene, including corners and interior. Reserve checks in different parts of the image. Shorelines can move with tides, waves and season, so fixed structures with known coordinates are preferable.

</details>

**Quick check** What makes three points insufficient for a general two-dimensional affine fit?

- A. They lie on one line
- B. They form a wide triangle
- C. They use coordinates in metres

<details>
<summary>Answer and reasoning</summary>

**A.** Collinear points leave one spatial direction unconstrained even when all three pairs fit exactly.

</details>
