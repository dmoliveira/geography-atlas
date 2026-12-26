# Maps & coordinates

## 01 · Reading your first map

Imagine arriving at a campus by bus. Finding the library roof on the map is easy. How will you reach the door? A map selects the places and relationships that matter for a purpose. Start with its title and date. Read the legend, which translates symbols into features. Find the north arrow to orient the map. Use the scale bar to convert lengths on the page to distances on the ground. A perfectly accurate bus map may leave out every footpath.

**Worked example** On the campus sketch, a green line is a path, a dotted grey line marks a fence and a square marks a gate. The short path A stops at the fence. With the gate in the east, path B reaches the door in three legs of 120, 70 and 60 m. That makes a 250 m walk. Move the gate west. Which part of your route has to change?

**Try it** Sketch a bus stop south of a fenced library, with a gate to the east. Add two paths, one of which stops at the fence. Mark the entrance and draw a legend for paths, fences, gates and doors. Ask someone to trace the route using only the drawing.

<details>
<summary>Compare your approach</summary>

A usable sketch distinguishes the boundary from the path, routes the walker through the eastern gate and marks the actual door. Add a north arrow. If someone has to ask whether a line is a wall, revise the key.

</details>

**Quick check** Two blue lines look identical on different maps. What should you check first?

- A. The paper size
- B. The legend on each map
- C. The nearest capital

<details>
<summary>Answer and reasoning</summary>

**B.** Colour alone cannot tell a cycle route from a stream. Each map defines its own symbols.

</details>

## 02 · Latitude and longitude

Stretch a string around the equator. Latitude measures angular position north or south of that circle, from 0° to 90° in either direction. Lines joining the poles are called meridians. Longitude measures how far east or west you are from the prime meridian near Greenwich, up to 180°. Give south and west a minus sign in signed decimal degrees. Lines of constant latitude are called parallels. They get shorter as you move towards a pole.

**Worked example** An approximate location for Sydney is 33.87° S, 151.21° E. In latitude-first notation that becomes (−33.87, 151.21). GeoJSON stores the same point as [151.21, −33.87]. Always label the order when passing a pair to software.

**Try it** Write out 12° S, 77° W as signed latitude then longitude. In the globe lab put marker A there. Set marker B to the same longitude and move it 24 degrees north of A. Which line do you cross?

<details>
<summary>Compare your approach</summary>

Start at (−12, −77) near Lima. Adding 24 to latitude places you at (12, −77), across the equator. West stays negative on both sides of that line.

</details>

**Quick check** Which pair is impossible in latitude-first order?

- A. (−45, −155)
- B. (105, 12)
- C. (0, 179)

<details>
<summary>Answer and reasoning</summary>

**B.** Latitude cannot exceed 90° in magnitude. A first value of 105° is a reason to investigate swapped axes.

</details>

## 03 · Direction and bearings

A bearing is an angle measured clockwise from a stated north. In this lesson use true north, the direction towards the geographic North Pole. East is 90°, south 180° and west 270°. The top of a drawing can point in any direction. On local plans with parallel north lines, turn a route around by adding 180° and wrapping past 360°.

**Worked example** For a short straight section with bearing 310°, the return bearing is 310° + 180° = 490°, then 490° − 360° = 130°. Magnetic north, true north and grid north can differ. A field survey records the reference used.

**Try it** A campus map has a north arrow pointing to the right edge. Draw a 90° leg, then a 180° leg. Where on the page should each leg go?

<details>
<summary>Compare your approach</summary>

Rotate clockwise from the right edge. East points down the page, south points left. Check by turning the paper until its north arrow is upright.

</details>

**Quick check** What is the reciprocal of 075° on a small flat plan?

- A. 255°
- B. 285°
- C. 105°

<details>
<summary>Answer and reasoning</summary>

**A.** A half-turn adds 180°. The original direction is just north of east, so the return should be just south of west.

</details>

## 04 · Scale and ground distance

A scale of 1 in 25,000, often printed as 1∶25,000, means one unit on a printed map represents 25,000 of the same unit on the ground. A large-scale map such as 1 in 5,000 shows a smaller area in greater detail than a small-scale map such as 1 in 1,000,000 at the same paper size. Measure a curved route in short pieces and keep the units visible.

**Worked example** At 1 in 25,000, 4 cm represents 100,000 cm. Divide by 100 for metres and by 1,000 again for kilometres. The result is 1 km horizontally. A steep trail can be longer than its plan view.

**Try it** Two segments measure 2.4 cm and 3.6 cm at 1 in 50,000. Find the total ground distance. Predict what happens to a printed scale fraction if a photocopier doubles both dimensions.

<details>
<summary>Compare your approach</summary>

The sum is 6 cm, so 300,000 cm or 3 km. At twice the printed size the same ground route spans 12 cm, giving 1 in 25,000. A scale bar enlarged with the map still works.

</details>

**Quick check** A 2 cm line at 1 in 10,000 represents how far?

- A. 20 m
- B. 200 m
- C. 2 km

<details>
<summary>Answer and reasoning</summary>

**B.** Multiply to get 20,000 cm. Each metre contains 100 cm.

</details>

## 05 · Contours and relief

A contour connects points of equal elevation relative to a stated height reference. Neighbouring standard contours differ by the contour interval. Closely spaced lines mark a steep slope when the map scale and interval are constant. Widely spaced lines mark gentler terrain. A closed loop can enclose a summit or a depression, so inspect the labels and any inward ticks.

**Worked example** A path crosses contours labelled 200, 220, 240 and 260 m over 600 horizontal metres. There are three intervals. The net grade is 60 ÷ 600 = 0.10, or 10%. A path that dips between crossings may involve more climbing.

**Try it** Sketch two hills rising 80 m above a plain with 20 m contour intervals. Give one a horizontal run of 400 m and the other 800 m from foot to summit. Compare grades.

<details>
<summary>Compare your approach</summary>

The first averages 20%, the second 10%. Draw the same number of elevation steps over twice the distance for the gentler hill. Exact contour spacing can vary along each path.

</details>

**Quick check** With equal scales and intervals, what do tighter contour lines mean?

- A. A higher summit
- B. A steeper slope
- C. A larger contour interval

<details>
<summary>Answer and reasoning</summary>

**B.** The same vertical change occurs over less horizontal distance. Absolute elevation comes from the labels.

</details>

## 06 · Why projections distort

Peel an orange and try to flatten the skin. A map projection faces a similar problem. It converts a curved surface to a plane, changing some combination of area, shape, distance and direction. Equal-area projections preserve area ratios. A conformal projection preserves local angles. Look at the meridians. They meet at the poles on a globe. If a map draws them as parallel lines with fixed spacing, an east–west stretch of land near a pole must expand to fill the gap.

**Worked example** At 60° north a parallel is half as long as the equator. Mercator draws both across the full map width, doubling the local east–west scale there. To preserve angles it also doubles the north–south scale. A small ground square then covers 2 × 2 = 4 times the map area of its equatorial twin. On a sphere the local length multiplier is 1 ÷ cos(latitude).

**Try it** Compare Greenland and Africa in the globe lab using Mercator and Equal Earth. Which would you choose to compare the fraction of world land occupied by each?

<details>
<summary>Compare your approach</summary>

Use Equal Earth. Africa occupies far more area than Greenland. The enlarged appearance of Greenland on Mercator reflects how far north it sits. For actual fractions use authoritative area measurements.

</details>

**Quick check** Which property should a map comparing forest extent across continents protect?

- A. Relative area
- B. All straight-line distances
- C. Identical angles at every scale

<details>
<summary>Answer and reasoning</summary>

**A.** A reader interprets the shaded area as the quantity. Equal-area mapping keeps that comparison meaningful.

</details>

## 07 · Longitude, time and the date line

Earth turns about 360° relative to the Sun in 24 hours. That gives a useful mean solar-time estimate of four minutes per degree. Places farther east generally reach solar noon earlier. Civil time is a social convention. Boundaries bend around regions and governments can change their clocks. For schedules store an instant and the named time zone.

**Worked example** Two towns on 15° E and 45° E differ by 30° of longitude. At mean solar noon in the western town, the eastern solar clock is 30 × 4 = 120 minutes ahead. It reads 2 pm. Their legal clocks could still agree.

**Try it** Compare longitudes 179° E and 179° W. Calculate the shorter angular gap and its mean solar-time difference. Explain why the local calendars can still disagree.

<details>
<summary>Compare your approach</summary>

The gap across 180° is 2°, or about eight minutes. The international date line separates neighbouring calendar dates and deviates from the 180° meridian. Look up the actual civil time zones for any real journey.

</details>

**Quick check** How much mean solar time corresponds to 7.5° of longitude?

- A. 7.5 minutes
- B. 30 minutes
- C. Two hours

<details>
<summary>Answer and reasoning</summary>

**B.** Divide by 15° per hour. This conversion estimates solar time and says nothing certain about legal clock settings.

</details>

## 08 · Distance on a globe

On a sphere the shortest surface path between two non-opposite points follows the shorter arc of a great circle. Imagine cutting the sphere with a plane through its centre and both points. The edge of that cut is the circle. A straight ruler line on a flat map can follow a longer route. At opposite points there are many equally short arcs.

**Worked example** A one-degree arc along a meridian has length 6,371 × π ÷ 180 ≈ 111.2 km using a spherical Earth of radius 6,371 km. A degree along the parallel at 60° latitude covers only about 55.6 km because that parallel has half the equatorial radius.

**Try it** Put A at (0°, 0°) and B at (0°, 10°) in latitude-first order. Estimate the distance and check Shortest arc. Raise both latitudes to 60° N. Compare the new reading with your estimate for a 10° trip along that parallel. Why do they differ?

<details>
<summary>Compare your approach</summary>

The equator is a great circle, so both methods give 1,111.9 km. Along 60° N, halve the unrounded equatorial length to get 556.0 km. The lab gives 555.4 km because the shortest arc bends slightly poleward. The difference before rounding is about 530 m. A precise survey would also account for the ellipsoid.

</details>

**Quick check** Which path necessarily follows a great circle on a sphere?

- A. An arc along 60° N
- B. An arc along the equator
- C. Every straight line on Mercator

<details>
<summary>Answer and reasoning</summary>

**B.** The equatorial plane passes through the centre. Other parallels lie in planes offset from the centre.

</details>
