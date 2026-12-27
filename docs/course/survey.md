# Surveying & geodesy

## 01 · From sphere to ellipsoid

A sphere is a useful first model for global distances. Earth’s rotation contributes to a slight flattening at the poles. A reference ellipsoid models that shape with an equatorial radius a and a shorter polar radius b. Flattening is (a − b) ÷ a. Survey coordinates need a defined relationship between that mathematical surface and the physical Earth.

### Which radius did you use?

Draw an ellipse that is wider than it is tall. Rotate it about its short axis. The resulting oblate ellipsoid has a circular equator and elliptical sections through the poles. The longer half-axis is the equatorial radius a. The shorter is the polar radius b.

On the WGS 84 ellipsoid, a is 6,378,137 m and the inverse flattening is 298.257223563. Divide one by that last number to get the flattening f. Since f = (a − b) ÷ a, the polar radius is a × (1 − f), about 6,356,752 m. The difference is about 21.4 km.

Compare this with the globe lab's sphere of radius 6,371 km. It is smaller than the ellipsoid at the equator and larger at the poles. A spherical calculation can still be very useful for exploring the shape of a route. For a long control line, even a small relative difference can represent a substantial distance.

### Why latitude has two definitions

At a point on the ellipse, draw the line from the centre to the point. Its angle with the equatorial plane is the geocentric latitude. Now draw the line perpendicular to the local surface. Its angle with the equatorial plane is the geodetic latitude. On a sphere the two lines coincide. On the ellipsoid they usually differ.

For a point on the ellipsoid at geodetic latitude 45°, the tangent of the geocentric latitude equals (b ÷ a)². That follows because the tangent of 45° is one. Taking the inverse tangent gives about 44.81°. The two definitions agree at the equator and the poles.

A coordinate pair needs its reference system. The same label “45° north” can refer to different points under different definitions. A survey combines a mathematical model with a way of placing it relative to physical marks on Earth.

### Check the model in JavaScript

Use metres throughout. The code recovers the polar radius and computes the circumference of the equator. It also prints the difference between the equatorial and polar radii. Predict which two values should sum to the equatorial radius before running it.

```js
const a = 6378137
const f = 1 / 298.257223563
const b = a * (1 - f)
const equator = 2 * Math.PI * a
console.log(b, a - b, equator)
```

### Locate a receiver in three dimensions

A satellite calculation needs ordinary distances between points in space. One useful coordinate system puts the origin at Earth’s centre, the X axis through latitude 0° and longitude 0°, the Y axis through 0° and 90° E, and the Z axis towards the North Pole. The axes rotate with the Earth. This is an Earth-centred, Earth-fixed system.

Use the ellipsoid’s equatorial radius a and polar radius b. A point on the equator at 90° E and zero ellipsoidal height has coordinates (0, a, 0). The North Pole has (0, 0, b). Move a receiver ten metres directly above that pole along the ellipsoid normal and its Z coordinate increases by ten.

Away from the poles, the normal to the ellipsoid usually misses the centre. To compute the full coordinates, use an ellipsoid-aware conversion. A straight distance in this system is a chord through space. A route drawn along the surface requires a different calculation.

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

### A control line along the equator

A team compares three idealised Earth models on an arc of the equator. The endpoints differ by exactly 10° of longitude. Use the radii in the table, rounded to the nearest metre. Ignore elevation and use π ≈ 3.141593 if calculating by hand.

| Model | Equatorial radius | Polar radius |
| --- | --- | --- |
| Lab sphere | 6,371,000 m | 6,371,000 m |
| WGS 84 | 6,378,137 m | 6,356,752 m |
| Rounded sphere | 6,378,000 m | 6,378,000 m |

**1. Compare the arcs** Compute 10° of equatorial distance in each model. Which sphere comes closest to the WGS 84 result?

<details>
<summary>Check step 1</summary>

The angle is π ÷ 18 radians. Multiply by the equatorial radius to get about 1,111,949 m, 1,113,195 m and 1,113,171 m respectively. The rounded sphere comes closest here. It has an equatorial radius just 137 m smaller than the ellipsoid's.

</details>

**2. Express the discrepancy** Find the distance missing from the lab sphere estimate relative to WGS 84. Express it as a percentage of the ellipsoidal distance.

<details>
<summary>Check step 2</summary>

The difference is about 1,246 m. The relative shortfall is (6,378,137 − 6,371,000) ÷ 6,378,137, or about 0.112%. The common angle cancels. A fraction of a percent on a long line can still amount to more than one kilometre.

</details>

**3. Change the direction** A team member proposes using the rounded sphere for a northward survey because it performed well at the equator. What further calculation would you ask for?

<details>
<summary>Check step 3</summary>

Compute the meridian arc on the ellipsoid between the proposed latitudes and compare it with the spherical arc. The ellipsoid's north–south curvature varies with latitude. The two equatorial radii nearly match, but the polar radii differ by more than 21 km. The earlier comparison only tested one direction and location.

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

**Challenge** At zero ellipsoidal height, what Earth-centred coordinates describe a point on the equator at 90° W?

- A. (−a, 0, 0)
- B. (0, a, 0)
- C. (0, −a, 0)

<details>
<summary>Answer and reasoning</summary>

**C.** The equator has Z equal to zero. Looking down from the North Pole, 90° W is a quarter turn west from the positive X axis, reaching the negative Y axis at distance a from the centre.

- **If you chose A** This is the point opposite the origin of longitude on the equator. From 0° longitude, a quarter turn west takes you towards the negative Y axis.
- **If you chose B** That points towards 90° east. The westward quarter turn has the opposite sign.

</details>

## 02 · Datums and moving ground

A geodetic datum relates a coordinate system to Earth. A reference frame puts this into practice with measured points, their coordinates and sometimes their velocities. Positions can change as tectonic plates move. An epoch states the time at which a position applies. Record the frame, epoch, axis order and units. A pair of long decimal numbers cannot substitute for this information.

### Put a date on a coordinate

Imagine returning to a survey mark ten years after it was installed. It is still set firmly in the same piece of rock. The rock itself may have moved relative to a global reference frame. A receiver can therefore give different coordinates for the very same mark.

A coordinate epoch gives the date at which a position is valid. The reference epoch of a frame is a date used in defining or publishing the frame. The observation date tells you when a measurement took place. A surveyor can measure a point in 2024 and use a velocity model to report the point at an earlier epoch. Record both dates and how the estimate was made.

A local frame can move with a plate. Points within the plate may then have small velocities relative to that frame even while moving several centimetres per year globally. A bridge span depends on relative positions of its ends. A global satellite solution needs their locations in a common global frame.

### Propagate a position to a common date

For a constant velocity, multiply the time difference by the velocity and add the displacement to the starting coordinate. Use a signed time difference. To move a position backwards in time, subtract the forward displacement. Apply the calculation separately to east, north and height.

A velocity of 20 mm per year gives 100 mm over five years. That is 0.100 m. If a coordinate is recorded in metres and the velocity in millimetres per year, divide by 1,000 before adding. Write the units on the calculation so the conversion is easy to check.

Positions should already be in the same frame before using this simple propagation. A transformation between frames may involve translation, rotation, scale and changes through time. A single velocity correction cannot resolve unknown frame differences.

### Look for motion the model misses

A slow velocity can fit a quiet decade. An earthquake can produce an abrupt offset. Construction, settling or damage to a monument can also change a measured position. Compare nearby marks and check the time series for jumps. A residual is the observed value minus the predicted value. A large residual calls for investigation.

### Separate a jump from a steady drift

A control mark has measured eastings of 100.000 m in 2018, 100.020 m in 2019, 100.040 m in 2020 and 100.180 m in 2021. Two years of observations suggest movement of 20 mm per year. At that rate the 2021 prediction is 100.060 m. The last point lies 120 mm east of the prediction.

A single straight line through the endpoints would suggest 60 mm per year over the three years. Draw that line and compare its predictions with the middle observations. It misses both. A better working hypothesis might be steady drift interrupted by a jump between the final two visits.

Look for a dated change in the equipment, a disturbance of the mark and a jump at neighbouring stations. Then obtain another observation. If the next reading is 100.200 m, the old rate fits the last interval again. That supports a step in the series, but the cause still needs evidence.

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

### Two marks on a moving plate

The following synthetic eastings are in one frame. Each mark has a constant estimated eastward velocity from 2010 to 2020. Northing is unchanged. The last column is an independent observation at the later date.

| Mark | East in 2010 | Velocity | East in 2020 |
| --- | --- | --- | --- |
| A | 500.000 m | +30 mm/year | 500.302 m |
| B | 700.000 m | +32 mm/year | 700.370 m |

**1. Predict both positions** Move each 2010 position to 2020. Find the observed minus predicted residual in millimetres.

<details>
<summary>Check step 1</summary>

A moves 300 mm to 500.300 m, leaving a residual of +2 mm. B moves 320 mm to 700.320 m, leaving +50 mm. The difference in residuals gives a reason to inspect the second mark and the velocity model.

</details>

**2. Compare the baseline** Compute the east–west separation in 2010, the predicted separation in 2020 and the observed separation in 2020. How much of the observed change is explained by the velocities?

<details>
<summary>Check step 2</summary>

The initial separation is 200.000 m. The predicted separation is 200.020 m. The observed separation is 200.068 m. The velocities explain 20 of the 68 mm of change. The unexplained 48 mm equals the difference between the two residuals.

</details>

**3. Audit an old report** A report subtracts B's 2010 coordinate from A's 2020 coordinate. What is wrong with using that difference as the distance between the two marks? Give a defensible alternative.

<details>
<summary>Check step 3</summary>

It compares different epochs and reverses the order used for the positive separation. The absolute difference would be 199.698 m. Use the two observations at the same epoch for a measured separation, or propagate both with a documented model and label the result as a prediction. Include uncertainty before deciding whether the 48 mm residual is significant.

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

**Challenge** A station moves north by 12 mm per year. Four years after a baseline survey its recorded displacement is 68 mm north. What is the observed minus predicted residual?

- A. 20 mm north
- B. 48 mm north
- C. 20 mm south

<details>
<summary>Answer and reasoning</summary>

**A.** The predicted displacement is 4 × 12 = 48 mm north. Subtracting it from 68 mm gives +20 mm. A positive northing residual places the observation farther north than predicted.

- **If you chose B** This is the predicted displacement. Subtract it from the total observed displacement.
- **If you chose C** Check the subtraction order. The measured position is farther north than the prediction.

</details>

## 03 · Satellite ranging

A receiver needs to know where it is and what time it is. It estimates distance by multiplying a signal’s travel time by the speed of light. A clock offset changes every estimated distance. A three-dimensional fix with an unknown clock bias has four unknowns and needs at least four independent range observations. Each satellite constrains the three coordinates and the shared clock term together.

### Why a receiver measures time

A navigation satellite broadcasts a signal containing timing information and data about its orbit. A receiver estimates how long the signal took to arrive. With a known satellite position and an exact travel time, multiplying by the speed of light gives the distance to that satellite.

Imagine a sphere centred on the satellite. A receiver at that distance could lie anywhere on the sphere. A second distance restricts the possible positions to the intersection of two spheres. A third can reduce the choices to two points. In a real fix, the receiver also needs to estimate its clock offset.

A microsecond is one millionth of a second. A nanosecond is one billionth. With the rounded light speed used here, a nanosecond corresponds to 0.3 m. A clock that is a few microseconds fast can make every satellite appear hundreds of metres farther away.

### Treat the clock as another coordinate

A pseudorange is a distance inferred from time, including errors. In a simple model it equals the geometric range plus a common clock term expressed in metres. The receiver solves for its position and this term together. Four observations are a minimum for a three-dimensional solution with one unknown clock offset under suitable geometry.

If you subtract two pseudoranges measured at the same instant, their common clock term cancels. That difference still depends on position. It reduces one source of uncertainty and leaves you with the difference between distances. A receiver can use many measurements to find a position that fits the observations as closely as possible.

### Examine the geometry

A small change in position along a satellite's line of sight changes its range strongly. A small movement perpendicular to that line changes the range much less. If all satellites cluster in one part of the sky, there may be directions in which the position is poorly constrained.

Buildings can block a direct signal and reflect another along a longer path. This is called multipath. The atmosphere also delays signals. Inspect the fit of the ranges to a proposed solution, the distribution of satellites and the surroundings before trusting a position.

### Use a second receiver to test a range

A team sets one receiver on a surveyed mark and a second on a point nearby. Both observe the same satellite at the same time. At the mark the measured range is 8 m longer than the geometric range predicted from the satellite and mark coordinates. The team suspects a common error.

For a simplified trial, suppose the receivers have synchronised clocks and the same atmospheric delay. Subtract 8 m from the second observation. If it originally read 20,000,030 m, the corrected value is 20,000,022 m. That gives one corrected range. Locating the receiver still requires other observations.

In practice the receivers can have different clock offsets. A reflected signal may affect only one antenna. A correction derived at the first station cannot remove that local reflection. Check differences for more than one satellite and record which observations were simultaneous.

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

### A one-dimensional receiver

A teaching model places two transmitters on a straight line at 0 m and 1,000 m. The receiver is between them. A third transmitter lies beyond both. The receiver clock is fast by an unknown amount. Ignore all other errors for the first two rows.

| Transmitter | Position | Pseudorange |
| --- | --- | --- |
| West | 0 m | 430 m |
| East | 1,000 m | 630 m |
| Far east | 1,400 m | 1,045 m |

**1. Find the clock term** Add the first two pseudoranges. How much farther is their sum than the baseline? What clock offset does this imply in metres and nanoseconds?

<details>
<summary>Check step 1</summary>

The actual ranges must add to 1,000 m because the receiver lies between the transmitters. The measured sum is 1,060 m. Each range contains the same extra 30 m. At 0.3 m per nanosecond, that corresponds to a clock 100 nanoseconds fast.

</details>

**2. Recover the position** Subtract the clock term from each of the first two observations. Use each corrected distance separately to calculate the position.

<details>
<summary>Check step 2</summary>

The west distance is 400 m and the east distance is 600 m. Moving 400 m east of zero and moving 600 m west of 1,000 both give a position of 400 m. The shared correction reconciles the two observations.

</details>

**3. Test the third reading** Predict the far-east pseudorange from the position and offset. What is its residual? Explain why this exercise uses fewer observations than a real satellite fix.

<details>
<summary>Check step 3</summary>

The geometric range is 1,400 − 400 = 1,000 m. Adding 30 m gives a prediction of 1,030 m. The residual is +15 m. A reflected signal or a separate timing error could explain it. The first two observations suffice here because only one position coordinate and one clock term are unknown.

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

**Challenge** Two nearby receivers share a 5 m delay. The second also picks up a reflected signal that adds 3 m. A correction removes the shared delay exactly. How much range error remains at the second receiver?

- A. 0 m
- B. 3 m
- C. 8 m

<details>
<summary>Answer and reasoning</summary>

**B.** The original error was 5 + 3 = 8 m. The correction removes the shared 5 m. The remaining 3 m belongs to the second receiver’s signal path.

- **If you chose A** A reference station can detect a common delay. Ask whether it experienced the same reflection as the second station.
- **If you chose C** This is the combined error before correction. Subtract the part measured at the reference receiver.

</details>

## 04 · Height above what?

A satellite solution may give ellipsoidal height h. A levelled map often uses orthometric height H relative to a gravity-based surface called the geoid. A local geoid model supplies the separation N. In the usual relationship h ≈ H + N, the separation can be negative. Vertical datum and units belong with every elevation dataset.

### Identify the zero surface

Suppose a receiver says that a point is 42 m high. The number is incomplete until you know which surface represents zero. An ellipsoidal height measures along the normal to a reference ellipsoid. An orthometric height relates the point to the geoid, a gravity-based reference that approximates the level of the ocean extended under land.

A plumb line follows the local direction of gravity. The ellipsoid is a mathematical shape. Variations in the distribution of mass make the geoid uneven relative to it. In some places the geoid lies above the ellipsoid, and in others it lies below.

Draw the ellipsoid as a horizontal line. Draw the geoid 20 m above it. A rock 50 m above the ellipsoid is then about 30 m above the geoid. Move the geoid 20 m below the ellipsoid and the same rock would be about 70 m above it. The sign of the separation matters.

### Convert before taking a difference

Write h for ellipsoidal height, H for orthometric height and N for geoid separation. Using the classroom relation H ≈ h − N, calculate a height for each point. Then take the difference between corrected heights. If N varies across the site, subtracting a single correction from all points can leave a slope error.

A height difference can be much smaller than either height. Keep the original precision until the final result. For a 200 m line, an error of 0.10 m in the height difference changes the grade by 0.05 percentage points.

### Match the references

A geoid model must be compatible with the horizontal reference frame and the desired vertical system. A local construction grid may use a separate zero. A historical gauge can use a nearby benchmark. Record the model, datum, epoch and units and check a known mark before combining heights.

When a task concerns drainage, the direction in which water can move depends on gravity and the local surface. Two ellipsoidal heights by themselves can give a misleading comparison if the geoid changes along the line.

### Transfer a height with a level and staff

A survey team needs the height difference across a courtyard. Set up a level that gives a horizontal line of sight and use an upright graduated staff. A reading on a known mark is a backsight. Adding that reading to the mark’s height gives the height of the line of sight.

Suppose the mark is at 80.000 m and the backsight reads 1.425 m. The line of sight is at 81.425 m. A reading on the new point, called a foresight, is 1.680 m. Subtract it from the sight height. The new point is at 79.745 m, a fall of 0.255 m. A larger staff reading places the ground lower for the same instrument setup.

Repeat from the other end using a fresh setup. The difference should change sign. A disagreement calls for a check of staff placement, instrument level and the recorded readings. A common offset in the original mark would affect both absolute heights.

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

### A shallow drainage line

A survey records two ends of a proposed channel 200 m apart and a nearby control. All three points use the same compatible classroom height model. An independent levelled value of 74.80 m is available at the control.

| Point | Ellipsoidal h | Separation N |
| --- | --- | --- |
| Inlet | 100.40 m | +25.00 m |
| Outlet | 100.55 m | +25.25 m |
| Control | 99.90 m | +25.10 m |

**1. Reduce the heights** Calculate H for each point. Compare the control with its independent value. Which end looks higher using h, and which looks higher using H?

<details>
<summary>Check step 1</summary>

The inlet is 75.40 m, the outlet is 75.30 m and the control is 74.80 m. The control agrees to the displayed precision. The outlet has the larger ellipsoidal height. After correction the inlet is higher by 0.10 m. The geoid separation changes by 0.25 m along the line.

</details>

**2. Compare the grades** Treat a fall from inlet to outlet as positive. Calculate the grade using each kind of height. What happens if you use the inlet correction at both ends?

<details>
<summary>Check step 2</summary>

With corrected heights the fall is 0.10 m, so the grade is +0.05%. With ellipsoidal heights the fall is −0.15 m, or −0.075%. Subtracting the same number from both ends leaves the difference unchanged. It would preserve the incorrect sign for the orthometric comparison.

</details>

**3. Test the uncertainty** Suppose either corrected endpoint could be off by as much as 0.06 m. Give the possible range of falls if the two errors can have opposite signs. Can you establish a downhill direction from these measurements alone?

<details>
<summary>Check step 3</summary>

The fall can change by up to 0.12 m. The range is −0.02 to +0.22 m. It spans zero. Check the difference by independent levelling and verify the local height reference. The control result supports the conversion at one point and leaves uncertainty about the slope between the endpoints.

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

**Challenge** A level reads 1.70 m on a mark at 52.00 m and 1.10 m on a second mark. Both readings use the same setup. What is the height of the second mark?

- A. 51.40 m
- B. 53.70 m
- C. 52.60 m

<details>
<summary>Answer and reasoning</summary>

**C.** The sight line is 52.00 + 1.70 = 53.70 m. The second mark is 1.10 m below it, at 52.60 m. The height change is also the backsight minus the foresight.

- **If you chose A** The second staff reading is smaller, so the second mark lies closer to the horizontal sight line. Is that mark higher or lower?
- **If you chose B** That is the height of the sight line. The second mark lies below it by the foresight reading.

</details>

## 05 · Bearings into coordinates

Use easting for the horizontal coordinate increasing right and northing for the vertical coordinate increasing up on a north-up plan. Draw a right triangle with the leg of length d as its hypotenuse. With bearing θ measured clockwise from grid north, east is the opposite side and north the adjacent side. The signed changes are d × sin θ east and d × cos θ north. Most programming languages expect radians. Convert degrees by multiplying by π ÷ 180. Use the same unit for the starting point and the displacement.

### Draw the two components

On an east–north grid, draw the start and a line of length 100 m towards the northeast. Drop a vertical line from the endpoint to the horizontal through the start. The resulting triangle gives the eastward and northward displacements. At 45° the two sides are equal, each about 70.71 m.

Signs follow the direction of travel. Between 90° and 180°, east is positive and north is negative. Between 180° and 270°, both are negative. On the last quarter turn the east component is negative and the north component positive. Write down the expected signs before using the calculator.

An angle measured counterclockwise from the positive horizontal axis uses a different convention. In that convention the cosine gives the horizontal component. For a bearing clockwise from north, the cosine multiplies the northing. Check the convention when moving between survey software and a graphics library.

### Recover the direction from two points

Subtract the start coordinates from the finish coordinates. The length of the resulting vector is √(east² + north²). For the bearing, use a two-argument arctangent that preserves the signs of both components. The first argument is the component perpendicular to the reference direction. With grid north as zero, JavaScript uses Math.atan2(east, north).

A vector of zero length has no direction. Check that case separately. For other vectors, convert radians back to degrees and add a full turn to any negative result. A westward line should yield 270°.

### Check a round trip in JavaScript

Run this example on a 40 m leg with bearing 210°. The displacement should be southwest. Change the input to 0°, 90° and 270° and check that the nearly zero components are small enough to be rounding effects. Compare the recovered length with the original input.

```js
const length = 40
const angle = 210 * Math.PI / 180
const east = length * Math.sin(angle)
const north = length * Math.cos(angle)
const d = Math.hypot(east, north)
const deg = Math.atan2(east, north) * 180 / Math.PI
console.log(east, north, d, (deg + 360) % 360)
```

### Locate a point beside a proposed line

A path runs northeast from a survey mark. A proposed drain lies five metres east and one metre north of the mark. A team needs two distances. How far along the path is the closest point, and how far to the side is the drain?

For a bearing of 45°, the unit vector along the path has components (1 ÷ √2, 1 ÷ √2). A unit vector pointing right of the path has components (1 ÷ √2, −1 ÷ √2). Multiply corresponding components and add. This is the dot product. The along-path distance is (5 + 1) ÷ √2 ≈ 4.24 m. The rightward offset is (5 − 1) ÷ √2 ≈ 2.83 m.

Check by squaring both distances and adding. Before rounding, the sum is 18 + 8 = 26, the same as 5² + 1². On a finite segment, check that the along-path distance falls between zero and the segment length. Otherwise the nearest point is an endpoint.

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

### A line to the opposite corner

Start at easting 1,000 m and northing 2,000 m. A surveyor walks three grid legs. All bearings are clockwise from grid north. Use the stated horizontal lengths.

| Leg | Bearing | Length |
| --- | --- | --- |
| A to B | 90° | 60 m |
| B to C | 0° | 80 m |
| C to D | 270° | 30 m |

**1. Keep a coordinate ledger** Write the easting and northing after each leg. How much farther north and east is D than A?

<details>
<summary>Check step 1</summary>

B is (1,060, 2,000) m. C is (1,060, 2,080) m. D is (1,030, 2,080) m. The net displacement is 30 m east and 80 m north. The eastward and westward legs partly cancel.

</details>

**2. Compute the direct line** Find the straight distance and bearing from A to D. Compare the distance with the three legs combined.

<details>
<summary>Check step 2</summary>

The length is √(30² + 80²) ≈ 85.44 m. The bearing is about 20.56° from grid north because the eastward component is smaller than the northward component. The walked route covers 170 m, about 84.56 m more than the direct line.

</details>

**3. Test the inverse** Predict the bearing and length from D to A. A program produces 69.44° for the forward line. Which convention might it be using?

<details>
<summary>Check step 3</summary>

The return leg has the same length and a bearing of 200.56°. The angle 69.44° is measured counterclockwise from east. It complements the correct bearing in this quadrant. Test with a due north vector, which should return 0° as a bearing and 90° as an angle from east.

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

**Challenge** A straight path runs due north for 20 m. A lamp is 3 m west and 8 m north of its start. What are its along-path distance and signed rightward offset?

- A. 3 m and +8 m
- B. 8 m and −3 m
- C. 8 m and +3 m

<details>
<summary>Answer and reasoning</summary>

**B.** The closest point is eight metres along the path. Facing north, west is to the left. The signed offset measured towards the right is therefore −3 m.

- **If you chose A** Facing north, the forward direction is north and the right-hand direction is east. Assign each component to its own axis.
- **If you chose C** The distance along the line is right. Check the side of the line on which the lamp stands.

</details>

## 06 · Closing a traverse

A traverse chains measured displacements. If a route returns to its starting mark, the vector sum should be zero. The distance between computed and known endpoints is the linear misclosure. A small misclosure is useful evidence of internal consistency. Compensating errors can still hide a badly located intermediate point.

### Turn observations into a closure test

A traverse records a sequence of horizontal lines. A loop ends at its start. A connecting traverse can end at a different control with known coordinates. In both cases, predict the endpoint by adding the east and north components of every leg. Subtract the known endpoint from the computed endpoint.

The result is a two-component error vector. A vector of (+0.30, −0.40) m points east and south. Its length is 0.50 m. A surveyor would need a correction in the opposite direction to restore the known endpoint. The length alone loses the direction of the discrepancy.

Report the total length and closure together. A 0.10 m gap over a 100 m traverse is one part in 1,000. The same gap over 1,000 m is one part in 10,000. These ratios describe this check. A threshold for an actual survey depends on the purpose, instruments and procedures.

### Look for a cause before adjusting

Check transcription, angular units, bearings and the choice of north. Compare a forward measurement with the reverse leg. If a wrong distance explains the whole error, correcting that observation is more informative than spreading the error around the loop.

A uniform rotation of all bearings can leave a closed figure. Multiplying every distance by the same scale factor can also leave a perfect closure. Independent directions, diagonals or coordinates help expose those errors.

### A simple adjustment by length

If no blunder is found, one classroom convention assigns each leg a fraction of the total correction in proportion to its length. This is the compass rule, also called the Bowditch rule. It is a model for distributing small discrepancies when angle and distance observations have comparable quality.

For a 400 m traverse with a 0.20 m eastward error, a 100 m leg receives one quarter of the opposite correction. Subtract 0.05 m from its east component. Apply the same fraction to the north correction. Adjustments are estimates. Keep the original observations and explain the assumptions behind the result.

### Check the area as well as the closure

A closed survey of a small plot forms a triangle with corners (0, 0), (40, 0) and (40, 30) in metres. It has a base of 40 m and a height of 30 m. The area is 600 m². A second survey also closes perfectly but places the last corner at (40, 28). It describes only 560 m².

For a straight-edged, non-crossing polygon, the shoelace formula works even when the plot is irregular. Multiply each easting by the next northing and subtract the next easting times the current northing. Sum around the boundary, including the last edge back to the start. Take half the absolute value.

Run the code on the three corners. Reverse their order and predict the sign of the doubled area. A change in sign records a reversal in the direction around the boundary. Compare the magnitude with the independent base-and-height calculation.

```js
const points = [[0, 0], [40, 0], [40, 30]]
let twiceArea = 0
for (const [i, [x, y]] of points.entries()) {
  const [u, v] = points[(i + 1) % points.length]
  twiceArea += x * v - u * y
}
console.log(twiceArea, Math.abs(twiceArea) / 2) // 1200 600
```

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

### A loop that almost closes

An illustrative traverse has the following measured components in metres. The last column contains the measured leg lengths. All legs run along grid axes. The starting point is (0, 0) and the intended endpoint is the same.

| Leg | East | North | Length |
| --- | --- | --- | --- |
| 1 | 0 | +100 | 100 m |
| 2 | +100 | 0 | 100 m |
| 3 | 0 | −99.7 | 99.7 m |
| 4 | −99.6 | 0 | 99.6 m |

**1. Report the closure** Sum the components and calculate the gap and closure ratio. Give the direction of the total correction.

<details>
<summary>Check step 1</summary>

The sum is (+0.4, +0.3) m. The gap is √(0.4² + 0.3²) = 0.5 m. Total length is 399.3 m. Dividing by 0.5 gives about 799, so the ratio is roughly one part in 799. Correct towards the west and south by 0.4 m and 0.3 m respectively.

</details>

**2. Adjust the first leg** Use the length rule to assign the correction to leg 1. Compute the adjusted endpoint of that leg without rounding the fraction early.

<details>
<summary>Check step 2</summary>

Its fraction is 100 ÷ 399.3. The adjustments are about −0.1002 m east and −0.0751 m north. The endpoint becomes approximately (−0.1002, 99.9249) m. A northward leg acquires a small westward component. The four fractions add to one, so all four adjustments together cancel the closure vector.

</details>

**3. Evaluate the decision** An independent measurement shows that leg 1 ran exactly north for 100 m within a centimetre. Should you accept its adjusted position? What would you do with this extra evidence?

<details>
<summary>Check step 3</summary>

The adjusted east coordinate differs from the independent check by about ten centimetres. That is much larger than the stated tolerance. Investigate the other legs and the assumptions of the adjustment. A revised calculation could hold the reliable control fixed and account for different observation quality. A loop that closes after adjustment is only one check.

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

**Challenge** A rectangular plot measures 20 m by 30 m. A software error doubles all four side lengths while keeping the angles. What will the closed survey report for area?

- A. 600 m²
- B. 1,200 m²
- C. 2,400 m²

<details>
<summary>Answer and reasoning</summary>

**C.** The reported sides are 40 m and 60 m. Their product is 2,400 m², four times the true area, even though the loop closes. An independent length check would detect this scale error.

- **If you chose A** Perfect closure only checks the endpoint. Recalculate the product using the altered lengths.
- **If you chose B** The length error affects both dimensions. Draw the larger rectangle and count how many original plots fit inside.

</details>

## 07 · Precision, accuracy and bias

Repeated measurements that cluster together are precise. Accuracy refers to closeness to the intended value. A constant instrument offset can produce tight clusters far from an independent reference. Random scatter often decreases in an average of independent observations. A shared bias remains unless it is identified and corrected.

### Separate scatter from displacement

Picture a target with three clusters of marks. A tight cluster near the centre has little scatter and little apparent bias. A tight cluster far from the centre has little scatter and a large offset. A wide cluster centred on the target may give a good average and poor individual observations.

For repeated readings, calculate the mean and the range. The mean summarises their centre. The range is the largest reading minus the smallest. It is easy to compute and sensitive to a single extreme value. A standard deviation uses all the readings to measure how far they tend to fall from the mean.

To assess bias, compare the mean with a trusted independent reference. The signed difference tells you whether readings tend to be high or low. A reference also has uncertainty. A discrepancy smaller than that uncertainty deserves a cautious interpretation.

### What averaging can achieve

For independent observations with similar random scatter, the standard error of their mean is roughly the standard deviation divided by the square root of the number of observations. Four times as many observations halve that part of the uncertainty. Repeated measurements under the same conditions can share errors, reducing the benefit of averaging.

An instrument that reads 2 cm high on every trial will still average 2 cm high after a hundred trials. Repetition can help reveal a consistent discrepancy. A correction needs evidence that the same offset holds across the range of measurements you plan to make.

### Validate a correction

Measure several known marks. Use some to estimate a correction and hold others back for an independent check. If the offset changes with distance or direction, look for a scale or orientation problem. Record the temperature, instrument setup and operator if those factors could affect the result.

### When two errors cancel

Suppose a receiver reports two heights with the same 0.20 m upward offset. One point is reported at 101.20 m and the other at 100.80 m. Their measured difference is 0.40 m. Removing the shared error gives 101.00 and 100.60 m. The difference is still 0.40 m.

Now suppose each reading also has an independent random error with standard deviation 0.03 m. The variance of a difference of independent readings is the sum of their variances. The standard deviation of this difference is √(0.03² + 0.03²), about 0.042 m.

This distinction matters when comparing two survey methods. A shared offset can cancel in a difference and persist in an absolute height. Independent noise can survive subtraction even when its average is zero. Record which error sources are shared before estimating uncertainty.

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

### Calibrating a distance meter

A team has three known baselines. Each reading in the table is a mean of four independent trials with an estimated standard deviation of 2 mm per trial. Use the first two baselines to investigate bias and reserve the third for checking.

| Baseline | Reference | Mean reading |
| --- | --- | --- |
| Short | 10.000 m | 10.010 m |
| Medium | 50.000 m | 50.050 m |
| Long | 80.000 m | 80.080 m |

**1. Compare the offsets** Calculate the difference in millimetres for each of the two calibration lines. Is a fixed 10 mm correction plausible for both?

<details>
<summary>Check step 1</summary>

Short reads 10 mm high and Medium 50 mm high. A fixed correction of 10 mm would leave Medium 40 mm high. The standard error of each mean under the stated assumptions is 2 ÷ √4 = 1 mm. The change in offset is large relative to the estimated scatter.

</details>

**2. Test a scale error** Divide each reading by the matching reference. Use the resulting factor to predict the Long reading before inspecting its value. Correct the measured Long value by division.

<details>
<summary>Check step 2</summary>

Both ratios are 1.001. A 0.1% scale error predicts 80 × 1.001 = 80.080 m, matching the held-out reading. Dividing by 1.001 gives 80.000 m. This check supports a scale correction over these distances. More observations could help test its stability.

</details>

**3. Decide what to repeat** Would taking sixteen readings at the Short baseline reveal the scale error as clearly as measuring a second distance? Quantify the change in the standard error.

<details>
<summary>Check step 3</summary>

Sixteen independent observations reduce the estimated standard error to 2 ÷ √16 = 0.5 mm. They still describe just one distance. A constant offset and a scale error can both fit that one point. Measuring a second distance tests whether the error increases with length.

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

**Challenge** Two heights have independent random errors with standard deviations of 3 cm and 4 cm. Both contain the same fixed datum offset. What is the standard deviation of their difference?

- A. 1 cm
- B. 5 cm
- C. 7 cm

<details>
<summary>Answer and reasoning</summary>

**B.** The datum offset cancels. The independent variances add to 3² + 4² = 25 square centimetres. The square root gives a standard deviation of 5 cm. A larger error is still possible.

- **If you chose A** Subtracting the readings removes the common offset. For independent random errors, work with the squared standard deviations.
- **If you chose C** Adding both magnitudes would suit a worst-case bound if they were maximum errors. Here they are standard deviations of independent errors.

</details>

## 08 · Matching survey control

Georeferencing relates image positions to coordinates on the ground. An affine transformation permits translation, rotation, scaling and shear. For image column u and row v, write east = au + bv + c and north = du + ev + f. Each matched point supplies two equations. Solving for all six coefficients needs at least three pairs whose image points do not lie on one straight line. Extra points can help estimate a fit and expose errors. Set aside independent checkpoints to evaluate performance away from the fitted controls.

### Locate a pixel on the ground

An image has its own coordinates. Columns increase to the right and rows often increase downwards. A north-up map uses eastings increasing to the right and northings increasing upwards. Matching them can require a sign change in the vertical direction.

Choose the origin carefully. In a common raster convention, the upper-left corner of the first pixel is (0, 0). The centre of that pixel is (0.5, 0.5). With 10 m pixels, confusing centres with corners shifts both coordinates by five metres. Even a perfect fit to the wrong convention can displace the image.

### Read the affine coefficients

The constants c and f in the two equations give the ground position of the image origin. Advancing one column changes easting by a and northing by d. Advancing one row changes easting by b and northing by e. Think of the two pairs as arrows showing where the image axes point on the ground.

For a north-up image with square cells 2 m wide, the column arrow is (2, 0) and the row arrow is (0, −2). A rotated image can have both components in each arrow. An affine transformation preserves straight lines and parallelism. It cannot straighten a bent road caused by optical distortion.

### Fit, then check elsewhere

With three exact, noncollinear controls, a solution can match all three locations perfectly. A mistaken match can then distort other parts of the image. With additional controls you can fit a compromise that minimises squared errors. In both cases a separate set of checkpoints helps test how well the model travels.

At each checkpoint subtract the observed coordinate from the predicted one. Inspect the direction and length of the error. Several vectors pointing the same way may indicate a shared shift. Larger errors near the edges may suggest extrapolation or a model that misses local distortion.

### Work backwards from ground to image

A viewer receives a click at (518, 894) metres. Which image pixel holds the feature? Use the forward equations east = 500 + 2u and north = 900 − 2v. Subtract the origin to get the displacements. Divide by the signed steps. The result is u = 9 and v = 3.

An image with tilted axes needs both equations together. The determinant ae − bd measures signed area change. If it is zero the two image axes map to parallel directions or one vanishes. Then different pixels can share a ground location. The inverse needs a nonzero determinant.

The code handles the rotated case as well. Try changing the first line to use [0, −2, 500, 2, 0, 900]. That gives column and row vectors of (0, 2) and (−2, 0). Check the recovered coordinates by plugging them back into the forward equations. Check whether the recovered position lies inside the image before retrieving a pixel.

```js
const [a, b, c, d, e, f] = [2, 0, 500, 0, -2, 900]
const dx = 518 - c
const dy = 894 - f
const det = a * e - b * d
if (det === 0) throw Error('No unique inverse')
const u = (e * dx - b * dy) / det
const v = (a * dy - d * dx) / det
console.log(u, v) // 9 3
```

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

### Ground control at a harbour

Three corner controls and one independent checkpoint come from an invented image. All image coordinates refer to pixel corners. Ground coordinates are in metres. The site spans 100 columns and 50 rows.

| Point | Image (u, v) | East | North |
| --- | --- | --- | --- |
| A | (0, 0) | 500 | 900 |
| B | (100, 0) | 700 | 900 |
| C | (0, 50) | 500 | 800 |
| Check | (80, 40) | 661 | 819 |

**1. Fit the axes** Use A, B and C to find the ground displacement per column and per row. Write the two equations for this image.

<details>
<summary>Check step 1</summary>

From A to B, 100 columns add 200 m east and zero north. From A to C, 50 rows add zero east and −100 m north. The origin is (500, 900). The equations are east = 500 + 2u and north = 900 − 2v.

</details>

**2. Evaluate the checkpoint** Predict the last coordinate pair. Compute the predicted minus observed error and its length. Would the point pass a classroom tolerance of one metre?

<details>
<summary>Check step 2</summary>

The predicted point is (660, 820) m. The error is (−1, +1) m. Its length is √2 ≈ 1.41 m. It fails the one-metre check. The three control points have zero residual by construction, which explains why the independent check matters.

</details>

**3. Examine a possible convention error** What would the transform give for the centre of the pixel whose upper-left corner is (80, 40)? Does the result prove the source of the discrepancy?

<details>
<summary>Check step 3</summary>

The centre is (80.5, 40.5) in image coordinates. The ground prediction becomes (661, 819) m, matching the observation. A centre–corner mismatch is a plausible explanation. Check the documentation and other points before applying a shift to the whole image.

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

**Challenge** A north-up image uses east = 100 + 5u and north = 200 − 5v. Where is the point (115, 190) in continuous image coordinates?

- A. (15, 10)
- B. (3, −2)
- C. (3, 2)

<details>
<summary>Answer and reasoning</summary>

**C.** The easting rises by 15 m, corresponding to three columns. The northing falls by 10 m, corresponding to two rows. Substituting u = 3 and v = 2 reproduces the original point.

- **If you chose A** These are distances in metres from the origin. Divide by the ground distance represented by one image unit.
- **If you chose B** Rows increase downwards, so a point south of the origin should have a positive row coordinate.

</details>
