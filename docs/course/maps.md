# Maps & coordinates

## 01 · Reading your first map

Imagine arriving at a campus by bus. Finding the library roof on the map is easy. How will you reach the door? A map selects the places and relationships that matter for a purpose. Start with its title and date. Read the legend, which translates symbols into features. Find the north arrow to orient the map. Use the scale bar to convert lengths on the page to distances on the ground. A perfectly accurate bus map may leave out every footpath.

**Worked example** On the campus sketch, a green line is a path, a dotted grey line marks a fence and a square marks a gate. The short path A stops at the fence. With the gate in the east, path B reaches the door in three legs of 120, 70 and 60 m. That makes a 250 m walk. Move the gate west. Which part of your route has to change?

**Try it** Sketch a bus stop south of a fenced library, with a gate to the east. Add two paths, one of which stops at the fence. Mark the entrance and draw a legend for paths, fences, gates and doors. Ask someone to trace the route using only the drawing.

<details>
<summary>Compare your approach</summary>

A usable sketch distinguishes the boundary from the path, routes the walker through the eastern gate and marks the actual door. Add a north arrow. If someone has to ask whether a line is a wall, revise the key.

</details>

**Explore** [River city](https://dmoliveira.github.io/geography-atlas/#/trip/city) · Find the rail corridor and the river crossing. Mark one place where a visitor might mistake two nearby lines for a route between them. What symbol would make the connection clear?

<details>
<summary>Check your observation</summary>

A road can pass over tracks without joining them. A bridge symbol, a crossing point and a key tell a walker which connections actually exist. A photograph or illustration alone leaves that uncertain.

</details>

**Quick check** Two maps use the same blue line. Which part tells you whether each line is a stream or a cycle route?

- A. The scale bar on each map
- B. The legend on each map
- C. The north arrow on each map

<details>
<summary>Answer and reasoning</summary>

**B.** Each legend defines the symbols chosen for that map. The two publishers may use the same colour for completely different features.

- **If you chose A** A scale bar converts a drawn length to ground distance. It cannot tell you what the blue symbol represents.
- **If you chose C** The arrow tells you how to turn the page to face north. You still need to decode the symbol.

</details>

## 02 · Latitude and longitude

Stretch a string around the equator. Latitude measures angular position north or south of that circle, from 0° to 90° in either direction. Lines joining the poles are called meridians. Longitude measures how far east or west you are from the prime meridian near Greenwich, up to 180°. Give south and west a minus sign in signed decimal degrees. Lines of constant latitude are called parallels. They get shorter as you move towards a pole.

**Worked example** An approximate location for Sydney is 33.87° S, 151.21° E. In latitude-first notation that becomes (−33.87, 151.21). GeoJSON stores the same point as [151.21, −33.87]. Always label the order when passing a pair to software.

**Try it** Write out 12° S, 77° W as signed latitude then longitude. In the globe lab, select marker A. Open “Enter exact coordinates” and type the two numbers. Set marker B to the same longitude and move it 24 degrees north of A. Which line do you cross?

<details>
<summary>Compare your approach</summary>

Start at (−12, −77) near Lima. Adding 24 to latitude places you at (12, −77), across the equator. West stays negative on both sides of that line.

</details>

**Explore** [The living globe](https://dmoliveira.github.io/geography-atlas/#/lab/maps) · Use Jump to a place to put A in Quito and B in Nairobi. Before reading their coordinates, predict which side of the equator and which side of the prime meridian each lies on.

<details>
<summary>Check your observation</summary>

Both are just south of the equator. Quito lies west at 78.47° W and Nairobi east at 36.82° E. Their latitude signs match, while their longitude signs differ.

</details>

**Quick check** A field card reads 12° S, 77° W. Which pair should go in a GeoJSON position array?

- A. [−12, −77]
- B. [77, −12]
- C. [−77, −12]

<details>
<summary>Answer and reasoning</summary>

**C.** GeoJSON puts longitude first. West gives −77 and south gives −12. Reversing these values would still pass a range check, so label the axes.

- **If you chose A** Both signs are right. The field card gives latitude first. Which axis does GeoJSON put first?
- **If you chose B** A positive first value here means east of Greenwich. Check which side of the prime meridian the card specifies.

</details>

## 03 · Direction and bearings

A bearing is an angle measured clockwise from a stated north. In this lesson use true north, the direction towards the geographic North Pole. East is 90°, south 180° and west 270°. The top of a drawing can point in any direction. On local plans with parallel north lines, turn a route around by adding 180° and wrapping past 360°.

**Worked example** For a short straight section with bearing 310°, the return bearing is 310° + 180° = 490°, then 490° − 360° = 130°. Magnetic north, true north and grid north can differ. A field survey records the reference used.

**Try it** A campus map has a north arrow pointing to the right edge. Draw a 90° leg, then a 180° leg. Where on the page should each leg go?

<details>
<summary>Compare your approach</summary>

Rotate clockwise from the right edge. East points down the page, south points left. Check by turning the paper until its north arrow is upright.

</details>

**Explore** [Traverse survey](https://dmoliveira.github.io/geography-atlas/#/lab/survey) · Follow the first three legs clockwise from north. Which way must the fourth leg go to get home? Try setting its bearing to 90°, then 270°. Keep its length at 99 m.

<details>
<summary>Check your observation</summary>

The first three legs leave you 100 m east of the start. Walking a further 99 m east leaves a 199 m gap. Walking west leaves only 1 m.

</details>

**Quick check** On a local plan a path leaves a gate at 245° from grid north. What is its return bearing?

- A. 65°
- B. 115°
- C. 155°

<details>
<summary>Answer and reasoning</summary>

**A.** Add 180° for a half-turn, giving 425°. Remove one full turn to get 65°. This rule assumes parallel grid north lines.

- **If you chose B** Subtracting the bearing from a full turn reflects the direction across the north–south line. A return trip needs half a turn.
- **If you chose C** You turned a right angle from the original direction. The return path must run along the very same line.

</details>

## 04 · Scale and ground distance

A scale of 1 in 25,000, often printed as 1∶25,000, means one unit on a printed map represents 25,000 of the same unit on the ground. A large-scale map such as 1 in 5,000 shows a smaller area in greater detail than a small-scale map such as 1 in 1,000,000 at the same paper size. Measure a curved route in short pieces and keep the units visible.

**Worked example** At 1 in 25,000, 4 cm represents 100,000 cm. Divide by 100 for metres and by 1,000 again for kilometres. The result is 1 km horizontally. A steep trail can be longer than its plan view.

**Try it** Two segments measure 2.4 cm and 3.6 cm at 1 in 50,000. Find the total ground distance. Predict what happens to a printed scale fraction if a photocopier doubles both dimensions.

<details>
<summary>Compare your approach</summary>

The sum is 6 cm, so 300,000 cm or 3 km. At twice the printed size the same ground route spans 12 cm, giving 1 in 25,000. A scale bar enlarged with the map still works.

</details>

**Explore** [Traverse survey](https://dmoliveira.github.io/geography-atlas/#/lab/survey) · Change the fourth distance from 99 to 100 m to close a square. Sketch the loop at 1 in 2,000. Then reduce every length on the page by half. How would you relabel its scale?

<details>
<summary>Check your observation</summary>

Each 100 m side needs 5 cm at the first scale. A half-size copy gives 2.5 cm per side, or 1 in 4,000. The ground perimeter stays 400 m.

</details>

**Quick check** A map printed at 1 in 20,000 is enlarged to 200% in both dimensions. What is the new scale?

- A. 1 in 10,000
- B. 1 in 40,000
- C. 1 in 5,000

<details>
<summary>Answer and reasoning</summary>

**A.** A 1 cm segment that represented 200 m is now 2 cm long. Each new centimetre represents 100 m, or 10,000 cm.

- **If you chose B** The same ground path now fills more of the paper. Each printed centimetre must cover less ground.
- **If you chose C** The printed area grows fourfold, but the scale fraction compares lengths. Track a single centimetre of the original.

</details>

## 05 · Contours and relief

A contour connects points of equal elevation relative to a stated height reference. Neighbouring standard contours differ by the contour interval. Closely spaced lines mark a steep slope when the map scale and interval are constant. Widely spaced lines mark gentler terrain. A closed loop can enclose a summit or a depression, so inspect the labels and any inward ticks.

**Worked example** A path crosses contours labelled 200, 220, 240 and 260 m over 600 horizontal metres. There are three intervals. The net grade is 60 ÷ 600 = 0.10, or 10%. A path that dips between crossings may involve more climbing.

**Try it** Sketch two hills rising 80 m above a plain with 20 m contour intervals. Give one a horizontal run of 400 m and the other 800 m from foot to summit. Compare grades.

<details>
<summary>Compare your approach</summary>

The first averages 20%, the second 10%. Draw the same number of elevation steps over twice the distance for the gentler hill. Exact contour spacing can vary along each path.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · Select Plan. Find the 300 m line and follow it towards the 400 m summit contour. Switch between 50 m and 25 m intervals. Do extra lines mean the slope is steeper?

<details>
<summary>Check your observation</summary>

The same 100 m rise takes two 50 m intervals or four 25 m intervals. Close spacing indicates steeper ground only when you compare the same interval and map scale.

</details>

**Quick check** A trail climbs steadily from the 140 m contour to the 200 m contour over 300 horizontal metres. What is the mean grade?

- A. 46.7%
- B. 66.7%
- C. 20%

<details>
<summary>Answer and reasoning</summary>

**C.** The rise is 200 − 140 = 60 m. Dividing by the 300 m horizontal run gives 0.20, or a 20% grade.

- **If you chose A** Using the starting elevation as the rise would measure from the height datum. Find the change between the two contours.
- **If you chose B** The trail does not begin at zero elevation. Subtract its starting height before dividing by the run.

</details>

## 06 · Why projections distort

Peel an orange and try to flatten the skin. A map projection faces a similar problem. It converts a curved surface to a plane, changing some combination of area, shape, distance and direction. Equal-area projections preserve area ratios. A conformal projection preserves local angles. Look at the meridians. They meet at the poles on a globe. If a map draws them as parallel lines with fixed spacing, an east–west stretch of land near a pole must expand to fill the gap.

**Worked example** At 60° north a parallel is half as long as the equator. Mercator draws both across the full map width, doubling the local east–west scale there. To preserve angles it also doubles the north–south scale. A small ground square then covers 2 × 2 = 4 times the map area of its equatorial twin. On a sphere the local length multiplier is 1 ÷ cos(latitude).

**Try it** Compare Greenland and Africa in the globe lab using Mercator and Equal Earth. Which would you choose to compare the fraction of world land occupied by each?

<details>
<summary>Compare your approach</summary>

Use Equal Earth. Africa occupies far more area than Greenland. The enlarged appearance of Greenland on Mercator reflects how far north it sits. For actual fractions use authoritative area measurements.

</details>

**Explore** [The living globe](https://dmoliveira.github.io/geography-atlas/#/lab/maps) · Choose New York for A and London for B. Switch between Equal Earth and Mercator. Compare the bend of the arc and the distance readout. Which part of the experiment has changed?

<details>
<summary>Check your observation</summary>

The spherical route stays about 5,570 km long. Projecting the same points changes the shape on the page, so a ruler laid along the screen would need a projection-specific scale.

</details>

**Quick check** A small square expands by a factor of two along both axes on a Mercator map. How does its drawn area change?

- A. It becomes twice as large
- B. It becomes four times as large
- C. It stays the same size

<details>
<summary>Answer and reasoning</summary>

**B.** Area multiplies the two length factors. A 1 cm by 1 cm square becomes 2 cm by 2 cm, covering 4 cm².

- **If you chose A** Doubling one side would double the area. Draw what happens when the other side doubles too.
- **If you chose C** Preserving angles keeps a tiny square square. Its sides can still grow with latitude.

</details>

## 07 · Longitude, time and the date line

Earth turns about 360° relative to the Sun in 24 hours. That gives a useful mean solar-time estimate of four minutes per degree. Places farther east generally reach solar noon earlier. Civil time is a social convention. Boundaries bend around regions and governments can change their clocks. For schedules store an instant and the named time zone.

**Worked example** Two towns on 15° E and 45° E differ by 30° of longitude. At mean solar noon in the western town, the eastern solar clock is 30 × 4 = 120 minutes ahead. It reads 2 pm. Their legal clocks could still agree.

**Try it** Compare longitudes 179° E and 179° W. Calculate the shorter angular gap and its mean solar-time difference. Explain why the local calendars can still disagree.

<details>
<summary>Compare your approach</summary>

The gap across 180° is 2°, or about eight minutes. The international date line separates neighbouring calendar dates and deviates from the 180° meridian. Look up the actual civil time zones for any real journey.

</details>

**Explore** [World atlas](https://dmoliveira.github.io/geography-atlas/#/atlas) · Find Fiji under Oceania. Locate its reference point relative to 180°. Sketch a short eastward trip from that point through the seam of a world map. Which sign changes first?

<details>
<summary>Check your observation</summary>

Fiji’s atlas point is at 178.45° E. After another 1.55° east you reach 180°. Longitude switches to west beyond it. Latitude can stay south for the entire trip. A civil date also depends on time-zone rules.

</details>

**Quick check** It is noon by mean solar time at 12° W. What is the mean solar time at 3° E at that instant?

- A. 11 am
- B. 12:36 pm
- C. 1 pm

<details>
<summary>Answer and reasoning</summary>

**C.** The town at 3° E lies 15° east of the other. At four minutes per degree it is 60 minutes ahead. Legal clocks may differ.

- **If you chose A** The eastern town has already passed its noon when the western town reaches noon. Check the direction of your time shift.
- **If you chose B** The towns lie on opposite sides of the prime meridian. Trace the full distance from 12° W to zero, then on to 3° E.

</details>

## 08 · Distance on a globe

On a sphere the shortest surface path between two non-opposite points follows the shorter arc of a great circle. Imagine cutting the sphere with a plane through its centre and both points. The edge of that cut is the circle. A straight ruler line on a flat map can follow a longer route. At opposite points there are many equally short arcs.

**Worked example** A one-degree arc along a meridian has length 6,371 × π ÷ 180 ≈ 111.2 km using a spherical Earth of radius 6,371 km. A degree along the parallel at 60° latitude covers only about 55.6 km because that parallel has half the equatorial radius.

**Try it** On the globe, open “Enter exact coordinates”. In latitude-first order, put A at (0°, 0°) and B at (0°, 10°). Estimate the distance and check Shortest arc. Raise both latitudes to 60° N. Compare the new reading with your estimate for a 10° trip along that parallel. Why do they differ?

<details>
<summary>Compare your approach</summary>

The equator is a great circle, so both methods give 1,111.9 km. Along 60° N, halve the unrounded equatorial length to get 556.0 km. The lab gives 555.4 km because the shortest arc bends slightly poleward. The difference before rounding is about 530 m. A precise survey would also account for the ellipsoid.

</details>

**Explore** [The living globe](https://dmoliveira.github.io/geography-atlas/#/lab/maps) · Place A at Reykjavík and B at Nuuk. Use a flat map to inspect the middle of the arc. Estimate its length by multiplying 30° by 111 km and then by the cosine of 64°.

<details>
<summary>Check your observation</summary>

The parallel estimate is about 1,460 km. The lab reports about 1,430 km. The cities differ slightly in latitude, the longitude gap is just under 30°, and the shortest arc bows north.

</details>

**Quick check** Two points lie on 60° N, 10° of longitude apart. Which surface route is shortest on a sphere?

- A. A great-circle arc bowing north
- B. The parallel at exactly 60° N
- C. A great-circle arc bowing south

<details>
<summary>Answer and reasoning</summary>

**A.** The short arc lies in a plane through Earth’s centre. Here it bends slightly north and saves about 530 m compared with the parallel on the model sphere.

- **If you chose B** A parallel maintains latitude. Only the equator is also a great circle. Compare your parallel estimate with the globe reading.
- **If you chose C** Sketch the two endpoints on the northern half of the globe. The short arc between them moves closer to that pole midway.

</details>
