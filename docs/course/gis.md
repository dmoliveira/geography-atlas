# GIS & spatial data

## 01 · Features and fields

A geographic information system links location with attributes and operations. A feature model represents distinct objects such as bridges, roads and parcels. A field model treats a quantity such as elevation as varying across space. The choice depends on the question. You can represent a river as a centreline for routing or a polygon for estimating surface area.

### Decide what one record means

A map of street lamps can have one point per lamp. A maintenance register can have one row per inspection. A single lamp might appear five times in that register. If you count the rows after joining both files, you could report five lamps where only one exists.

Give each lamp a stable identifier. Store its location and type once. In the inspection table, record that identifier, the inspection date and the result. A key lets a program connect the two tables even when two lamps share a street name. A count of distinct lamp IDs answers the inventory question. A count of inspection rows answers the workload question.

A feature can also be a line or a polygon. A line can follow a pipe through several bends. A polygon can outline a service area. Ask whether your survey needs the location of a feature, its extent, its connections or all three. Representing a park by its entrance alone would hide most of its area.

### Describe a quantity between features

A field assigns a value to a location. Elevation, air temperature and light intensity can be treated as fields. A measurement at one place tells you about the field there. To estimate values between measurements, you need assumptions about how the quantity varies.

A surface can be stored as a grid, a set of samples or an equation. A grid cell may describe the average over a square or the value at its centre. Those definitions can disagree on a steep hillside. Include the meaning of the value and the area it represents in the data description.

### Record what is missing

A lamp with a measured output of zero is different from a lamp that nobody tested. A missing inspection result is different again from an asset with no inspection record at all. Decide how each state is represented before calculating averages or mapping failures.

Dates matter when combining layers. A new lamp may appear in the inventory after the most recent night survey. Comparing the two datasets as though they describe the same moment can create a false gap.

### Ask what the map showed last year

A walking survey records the same footbridge on three visits. It was open on 1 March, closed for repairs on 20 March and open again on 12 April. A map made from the latest record would send a walker across it in every month. A map of the history needs both a stable bridge ID and a time for each observation.

Suppose the repair log gives exact dates of the changes. Store each state with a start date and an end date. Include the start and exclude the end. The closure then covers 20 March up to the beginning of 12 April. A query for 12 April finds only the reopened state.

An inspection on 20 March alone tells us less. The bridge might already have been closed for days. In that case label the observations as snapshots and keep the change date unknown. A tidy timeline can conceal gaps in evidence.

**Worked example** For a campus inventory, record a lamp as a point with a stable identifier and installation date. A map of illumination needs brightness estimates across the surrounding ground. Counting lamps and measuring illumination answer different questions.

**Try it** Design layers for a cycleway study. Decide how to represent path geometry, repair stations and surface temperature. Give each layer an attribute and a unit where appropriate.

<details>
<summary>Compare your approach</summary>

Use connected lines with lengths in metres, station points with pump availability, and a temperature grid in degrees Celsius with an observation time. Add identifiers for the individual features.

</details>

**Explore** [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) · Open Plan, then download the grid. Describe the source marker, the blue trace and the heights as three separate datasets. Which has a value even between the points on the line?

<details>
<summary>Check your observation</summary>

The source is a point. Ordered flow steps can form a line. Height is a field sampled on the grid. Estimating height between samples requires an interpolation rule, even where a line crosses them.

</details>

### An inventory and a light survey

A campus has three lamps. The maintenance team inspects them at different times. The brightness readings below are invented measurements at ground level beside each lamp, in lux. A dash in the last row means no reading was taken.

| Lamp ID | Date | Brightness |
| --- | --- | --- |
| L1 | 1 May | 12 lux |
| L2 | 1 May | 0 lux |
| L1 | 3 May | 18 lux |
| L3 | 3 May | — |

**1. Define the records** How many lamp features, inspection rows and measured values are present? Choose keys for the inventory and for the inspection table.

<details>
<summary>Check step 1</summary>

There are three distinct lamps, four inspections and three measured values. The inventory can use the lamp ID. The pair of lamp ID and date identifies each inspection here. If a team visits a lamp twice in one day, it needs a more precise timestamp or a separate visit ID.

</details>

**2. Choose the right denominator** Calculate the mean of all readings. Then calculate the mean using only the latest visit to each lamp and omitting missing measurements. Why do the answers differ?

<details>
<summary>Check step 2</summary>

The three readings average (12 + 0 + 18) ÷ 3 = 10 lux. The latest measurements are 18 for L1 and zero for L2. Their mean is 9 lux. L3 is unknown. The first calculation weights every reading equally. The second gives one vote to each lamp with a reading at its latest visit.

</details>

**3. Design a field layer** Can you use the latest readings to claim that every path between the lamps receives 9 lux? Sketch a way to collect evidence at the places that matter to walkers.

<details>
<summary>Check step 3</summary>

Mark points along the paths, including between lamps, at turns and behind obstructions. Measure at a consistent height and time under comparable conditions. Map the samples and show where estimates are interpolated. The current table gives two usable values from different dates at the lamps. It leaves the paths between them unsampled.

</details>

**Quick check** Which layer could directly represent how bright the ground is between street lamps?

- A. A grid of measured or estimated light levels
- B. A point layer of lamp installation dates
- C. A line layer of underground power cables

<details>
<summary>Answer and reasoning</summary>

**A.** A field represents variation across space. A grid of light values samples that field, including locations with no lamp.

- **If you chose B** Installation dates describe individual fixtures. What would they say about brightness on a path halfway between two lamps?
- **If you chose C** Cable locations describe the supply network. Brightness depends on more than proximity to a cable.

</details>

**Challenge** A log says a bridge is open from 1 June up to but excluding 10 June. Its closed state starts on 10 June. Which record should a query for 10 June return?

- A. The open record only
- B. Both records
- C. The closed record only

<details>
<summary>Answer and reasoning</summary>

**C.** The open interval ends just before 10 June. The closure includes its start date. With these exact change dates, a single record describes that day.

- **If you chose A** The last date in the open interval is excluded. Look for the state that starts on the requested day.
- **If you chose B** Treating both ends as inclusive would create two matches. Apply the stated rule to each record.

</details>

## 02 · Vector geometry and topology

Points mark locations, lines represent paths and polygons enclose areas. Topology describes relationships such as touching, containment and connectivity. Two roads can cross in a drawing while an overpass keeps them disconnected. Conversely, a tiny drafting gap can prevent a routing algorithm from following a real junction.

### Draw the shape, then describe the connection

A line on a map can contain many vertices. A vertex is a point used to shape the line. A node in a routing graph represents a place where a journey can begin, end or change direction. A bend in a cycle path may need an extra vertex without creating a junction.

Imagine tracing a road and a railway through a crossing. If the road passes over the tracks, the two lines can intersect in a flat drawing. A routing program needs to know whether a transfer is possible. The level of each feature and the rules at the crossing help resolve the question.

For polygons, topology describes which areas share an edge, which touch at a corner and which overlap. Two neighbourhoods that meet at a point may count as neighbours for a statistical study. They may still have no street connecting them at that point.

### Understand the cost of snapping

A drawing tool can join two endpoints when they lie within a chosen distance. This operation is called snapping. Select the tolerance in the units of the layer. A tolerance of 0.05 m means five centimetres. A tolerance of 0.05 degrees would cover a much larger distance.

Test both missed connections and false connections. A close pair on the same level can be a drafting error. An equally close pair where two paths end on different platforms can be intentional. Use a rule about the physical relationship as well as the coordinates.

### Check the network after editing

Trace a route through each intended connection. Count the number of disconnected parts before and after editing. A drop in that number could indicate a successful repair or an accidental shortcut across a barrier.

For district polygons, compare shared boundaries and check for narrow gaps or overlaps. A polygon can have valid rings yet fit badly with its neighbour. Geometry checks on individual shapes and topology checks across a layer answer different questions.

### Look for a hole in a polygon

A park surrounds a privately owned courtyard. Draw the park boundary as a closed ring and draw the courtyard boundary inside it. The inner ring creates a hole. A point inside the courtyard lies inside the outer ring but outside the park. Shading only the outer shape would hide the exclusion.

Suppose the outside measures 100 m by 80 m and the courtyard measures 20 m by 30 m. Subtract its 600 m² from 8,000 m² to get 7,400 m² of park. To measure the total length of the fence, add the two perimeters instead. The outer fence is 360 m and the inner one is 100 m.

Now imagine a second detached park across the road. A single feature can contain several separate polygons. Each can have its own holes. Check the geometry before treating all the rings as independent parks.

**Worked example** Two paths end at (10, 5) and (10.02, 5) in metres. Snapping moves nearby points onto a shared position. Their 0.02 m gap is small enough for a 0.05 m snapping tolerance to join them. Applying the same correction across an entire city could merge separate features where the drawing is more precise.

**Try it** Sketch an overpass and a four-way junction. List the connections a routing graph should allow at each. Describe evidence you would use to distinguish them in a dataset.

<details>
<summary>Compare your approach</summary>

An overpass permits travel along each level with no transition unless a ramp exists. A junction may allow turns between all approaches. Use level tags, shared node IDs and turn restrictions to decide.

</details>

**Explore** [World atlas](https://dmoliveira.github.io/geography-atlas/#/atlas) · In Borders, choose Brazil as the starting area and Ecuador as the destination. Count shared-edge steps and name an intermediate area. What would happen if you joined every pair of nearby outlines?

<details>
<summary>Check your observation</summary>

The shortest chain has two steps, for example via Peru or Colombia. A proximity rule could introduce connections across water or gaps. A shared-edge rule still depends on the boundaries represented in this map.

</details>

### Four candidate junctions

A cycle map has four pairs of endpoints on a local metre grid. A field team has checked the physical situation at each pair. The proposed automatic snapping rule joins every pair at or below 0.05 m.

| Pair | Gap | Survey finding |
| --- | --- | --- |
| A | 0.02 m | Same junction |
| B | 0.01 m | Bridge above road |
| C | 0.06 m | Same junction |
| D | 0.05 m | Fence between paths |

**1. Apply the rule** Which pairs would be joined? Identify the intended connection missed and the unwanted connections introduced.

<details>
<summary>Check step 1</summary>

A, B and D qualify. C lies just outside the tolerance. The rule correctly joins A, falsely joins B and D and misses C. Including the equality case changes what happens at D.

</details>

**2. Try a different threshold** Could any distance threshold join both genuine junctions without joining either false one? Explain with the ordering of the gaps.

<details>
<summary>Check step 2</summary>

To join C the threshold has to reach at least 0.06 m. That includes both smaller false gaps. Even joining A alone by distance would also select B. A useful rule must include evidence about level and barriers or allow a person to review the candidates.

</details>

**3. Write acceptance checks** Propose a small set of routing tests for the repaired data. Include a test that would catch a shortcut at the bridge.

<details>
<summary>Check step 3</summary>

Check that the two approaches at A share a node and that the same is true at C. Confirm there is no direct transition between levels at B or through the fence at D. Test the local adjacency or allowed turns. A longer route connecting the same destinations elsewhere should remain possible.

</details>

**Quick check** Two road lines cross on a map. What information most directly supports adding a turn between them to a routing graph?

- A. Matching horizontal coordinates at the crossing
- B. Matching road class and posted speed limit
- C. A shared junction with a permitted turn

<details>
<summary>Answer and reasoning</summary>

**C.** Connectivity and turn permission are separate from the shape of the drawn lines. Both matter to a traveller changing roads.

- **If you chose A** An overpass can place two roads at the same horizontal position on different levels. Check how the roads connect.
- **If you chose B** Road class helps estimate travel cost. Two equally fast roads can still cross without a connection.

</details>

**Challenge** A rectangular reserve measures 60 m by 40 m. A 10 m square inside it is excluded. How much area belongs to the reserve?

- A. 2,400 m²
- B. 2,300 m²
- C. 2,500 m²

<details>
<summary>Answer and reasoning</summary>

**B.** The outer area is 60 × 40 = 2,400 m². The hole removes 10 × 10 = 100 m². The result is 2,300 m², even though the outer boundary remains in the same place.

- **If you chose A** That is the outer rectangle. Test a point in the middle of the excluded square against the park boundary.
- **If you chose C** An inner boundary can add fence length. For area it removes the land inside it from the feature.

</details>

## 03 · Raster cells and resolution

A raster divides space into rows and columns. Each cell stores a value such as elevation or a land-cover code. Resolution describes its footprint. Smaller cells can capture finer details from adequate observations but cost more memory. A missing value needs a separate marker so zero can remain a valid measurement.

### From a ground position to a cell

Picture a grid drawn over a field. The upper-left corner has a known coordinate. Columns count to the right and rows count downwards. If the cells are 10 m wide, a point 27 m east of the left edge lies in column 2 when numbering starts at zero. It is in the third cell across.

A useful convention gives the left and upper edges to each cell and excludes its right and lower edges. A point exactly 30 m from the left edge then belongs to column 3. A point on the outer right edge lies outside the grid. This half-open rule prevents counting a point twice.

For a grid with a fixed number of columns, a program can store one row after another in a flat array. The index is row × number of columns + column. The first element of row 1 comes immediately after the last element of row 0. Check both bounds before computing an index.

### Read the cell value

A land-cover code of 3 might mean woodland. The difference between codes 3 and 2 has no physical magnitude. An elevation of 3 m has a unit and can be compared directly with 2 m. A raster can also store a fraction, such as the share of a cell under tree cover. The value type determines which operations make sense.

A cell marked as missing is outside the measured support of the calculation. Zero can be a genuine rainfall, elevation or cover value. If you replace missing data with zero and then average the grid, you may bias the result downwards. Carry a mask or a documented missing code.

### Estimate the cost of a finer grid

Halving cell width doubles both the number of columns and the number of rows. Four times as many values must be stored and processed. More bands multiply the cost again. Compression and file headers change the size on disk. Raw byte counts tell you how large the values would be when unpacked.

A finer display can show smaller squares without adding detail to the original measurements. To resolve a narrow footpath, check whether the instrument and the sampling method can actually distinguish it from its surroundings.

### Carry a mask alongside the values

A rainfall grid records 0, 4, 8 and an unobserved cell. A missing cell can look like a dry one when a program fills empty storage with zero. The average of the three observations is 4 mm. Treating the blank as a fourth observation reduces the mean to 3 mm.

One option is a separate validity mask. Give each cell a flag that says whether its measurement is usable. Keep the measured zero. A program can ignore a stored placeholder wherever the flag is false. Report the valid fraction as well as the mean, because the unobserved part may have had different weather.

Run the program and change the placeholder to 99. The result should stay the same. Then change the third flag to false. The mean becomes 2 mm and the valid fraction falls to one half. Set all four flags to false to return an unknown mean.

```js
const values = [0, 4, 8, 0]
const valid = [true, true, true, false]
const used = values.filter((_, i) => valid[i])
const mean = used.length ? used.reduce((s, n) => s + n, 0) / used.length : null
console.log(mean, used.length / values.length) // 4 0.75
```

**Worked example** A 1 km square divided into 10 m cells contains 100 rows by 100 columns, or 10,000 cells. At 5 m resolution there are 40,000. A single four-byte band then needs 160,000 bytes before compression and metadata.

**Try it** Estimate the raw storage for three two-byte bands covering a 2 km square with 10 m cells. What happens if cell width triples over a large fixed region?

<details>
<summary>Compare your approach</summary>

There are 200 × 200 cells and six bytes per cell, giving 240,000 bytes. Tripling the cell width gives roughly one ninth as many cells, with edge rounding for partial cells.

</details>

**Explore** [Buffer & overlay](https://dmoliveira.github.io/geography-atlas/#/lab/gis) · Set Overlap and 250 m. Record the area with 100 m, 50 m and 20 m cells. Open Check the area estimate. Does every smaller step move closer to the geometric answer?

<details>
<summary>Check your observation</summary>

The estimates are 0, 2 and 1.92 ha, against about 2.044 ha. The 50 m result is closest here. Moving the sample centres changes which of them fall inside the narrow lens.

</details>

### A grid of rainfall readings

A fictional raster has four columns and three rows. Every cell covers 10 m by 10 m. The upper-left corner is the origin. The entries are rainfall depths in millimetres. A dash means no measurement. Start counting rows and columns at zero.

| Row | First two cells | Last two cells |
| --- | --- | --- |
| 0 | 0, 2 | 4, 6 |
| 1 | 2, — | 6, 8 |
| 2 | 4, 6 | 8, 9 |

**1. Locate two samples** Find the cell and flat array index at 20 m east and 15 m down. Then try a point 40 m east and 15 m down. Use the half-open rule.

<details>
<summary>Check step 1</summary>

The first point is in column 2 and row 1. Its index is 1 × 4 + 2 = 6, giving a reading of 6 mm. The second point lies on the outer right edge. It is outside. Using column 4 without a bounds check would incorrectly select the first value of the next row.

</details>

**2. Calculate a mean** Find the mean depth over measured cells only. How far would it change if the missing value were filled with zero?

<details>
<summary>Check step 2</summary>

The eleven observed values sum to 55 mm. The mean is 5 mm. Filling the gap with zero gives 55 ÷ 12 ≈ 4.58 mm, about 0.42 mm lower. The recorded zero in the first cell belongs in both calculations.

</details>

**3. Change the grid** Estimate the storage for one two-byte band. If each cell becomes four cells at 5 m resolution, how many bytes are needed? Can you claim that the new grid has more independent observations?

<details>
<summary>Check step 3</summary>

The original band needs 12 × 2 = 24 bytes. The finer grid has eight columns and six rows, or 48 cells. It needs 96 bytes. Copying the old values creates four copies per original footprint. Only new measurements could establish how rainfall varied within each original cell.

</details>

**Quick check** A 600 m by 400 m raster uses 20 m square cells. You resample to 10 m cells over the same extent. How many output cells are there?

- A. 1,200
- B. 2,400
- C. 600

<details>
<summary>Answer and reasoning</summary>

**B.** The new grid has 60 columns and 40 rows, giving 2,400 cells. Four times as many cells represent the same original coverage.

- **If you chose A** Halving cell width doubles the number of columns. What happens to the rows?
- **If you chose C** This is the original 30 by 20 grid. Compute both new dimensions using the smaller spacing.

</details>

**Challenge** A grid has four equal cells. The measured rainfall depths are 0, 6 and 12 mm. The fourth cell has no observation. What are the observed mean and valid fraction?

- A. 6 mm and 75%
- B. 4.5 mm and 100%
- C. 9 mm and 50%

<details>
<summary>Answer and reasoning</summary>

**A.** Three of the four cells have observations. The dry cell is among them. Divide 0 + 6 + 12 by three to obtain 6 mm and report the three-quarter coverage.

- **If you chose B** This uses all four cells. The placeholder gives no information about rainfall.
- **If you chose C** The zero is a measurement and belongs in the average. Check which one of the four cells is actually missing.

</details>

## 04 · Coordinate reference systems

A coordinate reference system (CRS) tells software how coordinate numbers relate to Earth. A geographic system generally uses angles. A projected system uses plane coordinates in linear units. Assigning a missing definition tells software how to interpret existing numbers. Reprojecting computes new numbers for a target system. Choosing the wrong operation can move a layer far from its true location.

### Interpret the numbers before drawing anything

A coordinate reference system specifies the axes, their units and how positions relate to Earth. A projected system also specifies a way to flatten the reference surface. A grid of eastings and northings can be convenient for local measurements. The same numbers can represent a distant location in a different grid.

A false easting is a deliberate offset added to projected coordinates. It can keep values positive in a region. Seeing a coordinate near 500,000 m therefore tells you very little about the distance from Greenwich. You need the projection and its origin.

Read the source metadata and inspect several values. Check whether the first coordinate is longitude, latitude, easting or an image column. GeoJSON uses longitude first. Some geographic coordinate definitions specify latitude first, and software may expose axes in different orders. Consult the format and the software interface together.

### Assign a definition or transform the data?

When the source is known but its label is missing, assign the verified source definition. The numbers stay the same. When you need a different target system, transform the coordinates. The numbers change while the intended location stays fixed.

Keep a copy of the original values. A misplaced layer can still look convincing if the wrong definition happens to put it near the right place. Compare known coordinates at several locations. A single matching point could hide a rotation, shift or scale error elsewhere.

### Choose a projection for the task

For local length calculations, select a suitable projected CRS with small distortion across the area of interest. For comparisons of regional area, consider an equal-area projection. A distance measured on a world map in metres can still suffer large distortion. Units alone cannot guarantee accuracy.

Record the source and target systems and any transformation used. Where the ground is moving, also record the coordinate epoch. Another person should be able to retrace the chain of decisions.

### Choose a zone for a survey near São Paulo

Universal Transverse Mercator, or UTM, divides most of the world into numbered longitude zones. In the ordinary six-degree pattern, zone 1 starts at 180° W. Moving east, each zone gets the next number. The projection in each zone is centred on a different meridian.

Use the city study’s São Paulo point at longitude −46.63° and latitude −23.55°. Add 180 to the longitude and divide by six. The result is about 22.23. Take the integer part and add one to get zone 23. Its longitude span is 48° W to 42° W. The point is in the Southern Hemisphere, which also matters when selecting the coordinate system.

The formula needs care at the antimeridian and in the special zones of northern Europe. A survey crossing a zone boundary may need a single suitable projection for the whole area. Keep the zone, hemisphere and datum with a pair of metre coordinates.

**Worked example** A GPS file contains longitude 151.21 and latitude −33.87 in degrees. Labelling both as metres would place the point close to the target grid origin. First declare the known source correctly, then transform into a suitable local projection for distance calculations.

**Try it** A road layer and a satellite image fail to line up. Write a troubleshooting sequence that preserves both originals. Include an independent check.

<details>
<summary>Compare your approach</summary>

Inspect coordinates, units, axis order, datum and metadata before any transformation. Work on copies. Transform from known source definitions to a common frame and compare several surveyed landmarks across the area.

</details>

**Explore** [The living globe](https://dmoliveira.github.io/geography-atlas/#/lab/maps) · Download the globe CSV with B in London. Compare the first two coordinate columns with the order of the sliders. What part of the file would you inspect before loading the points into a projected map?

<details>
<summary>Check your observation</summary>

The CSV puts longitude before latitude, both in degrees. London is near −0.13°, 51.51°. Check the coordinate reference information with the provider before projecting. A unit label alone does not specify a datum.

</details>

### A layer that lands in the wrong place

A field team records locations around a reference at 10° E, 60° N. The file has lost its column labels. For this short classroom exercise use 55.6 km per degree of longitude and 111.2 km per degree of latitude. Local offsets are measured from the reference, east and north positive.

| Mark | First value | Second value |
| --- | --- | --- |
| Origin | 10.000 | 60.000 |
| Gate | 10.010 | 60.000 |
| Well | 10.000 | 60.005 |

**1. Diagnose the axis order** Compare both interpretations of the Origin pair with the known location. Would a check of valid angle ranges catch a swap?

<details>
<summary>Check step 1</summary>

The first value is longitude and the second is latitude. Swapping them gives 60° E, 10° N. Both values are legal in both orders. The known origin supports the correct interpretation. Confirm the actual datum from the field record before assigning a CRS.

</details>

**2. Build a local estimate** Find the east and north offsets of Gate and Well in metres. Compare the two ground distances with the apparent differences in degrees.

<details>
<summary>Check step 2</summary>

Gate is about 0.010 × 55.6 = 0.556 km east. Well is about 0.005 × 111.2 = 0.556 km north. Each lies roughly 556 m from the origin. A calculation that treated the two axes as equally scaled would make Gate look twice as far away.

</details>

**3. Check a proposed repair** A colleague simply relabels the file as a local metre grid. What distances would that produce? State a safer workflow.

<details>
<summary>Check step 3</summary>

The differences would be 0.010 m and 0.005 m, about a centimetre and half a centimetre. Restore the verified geographic definition, then transform a copy to the chosen projected CRS. Check the positions and distances against independent marks. The local estimates above provide a rough sanity check.

</details>

**Quick check** A GPS layer already has its correct source CRS in degrees. Which operation creates metre coordinates for a local distance analysis?

- A. Transform the coordinates into a local metre grid
- B. Assign the local grid label to the original numbers
- C. Change the display units on the map scale bar

<details>
<summary>Answer and reasoning</summary>

**A.** A transformation uses both reference systems to compute new coordinates for each location. Keep the original layer with its correct definition.

- **If you chose B** Changing a label leaves longitude and latitude unchanged. Would 151 degrees and 151 metres locate the same point?
- **If you chose C** Display settings can change what a viewer reads without changing the stored coordinates. The analysis needs new coordinate values.

</details>

**Challenge** A point lies at 47° W and 10° N. In the ordinary six-degree scheme, which UTM zone and hemisphere apply?

- A. Zone 22, northern hemisphere
- B. Zone 23, northern hemisphere
- C. Zone 23, southern hemisphere

<details>
<summary>Answer and reasoning</summary>

**B.** The longitude gives (180 − 47) ÷ 6 ≈ 22.17, so the zone is 23. The latitude is positive, placing the point north of the equator.

- **If you chose A** The integer part counts the complete zones west of the point. Add one to identify the zone containing the point.
- **If you chose C** The zone is correct. Hemisphere in this calculation follows latitude, which is north of the equator.

</details>

## 05 · Buffers and proximity

A buffer represents locations within a chosen distance of a feature. For points on a plane this gives circles. Buffers around lines can represent corridors. Use an appropriate distance metric and units. A radius measured in plan view is useful for screening, although barriers or slopes can make actual travel much longer.

### Choose what “near” means

A point buffer on a flat map includes every location no farther than a chosen radius. A line buffer includes points close to any part of a line. A polygon buffer can extend beyond the boundary of an area. When you build one, state whether the original area is included and which side of a boundary matters.

A walking buffer might use travel time along streets. A noise study might begin with horizontal distance from a road and then consider barriers. A radio coverage study might need terrain and obstructions. A circle describes a distance rule. It cannot supply the missing physical or network information.

For a flat point test, subtract the centre coordinates from the sample coordinates. Square both differences and add them. Compare that sum with the squared radius. For a nonnegative radius this gives the same decision as taking a square root. A sample exactly at the radius needs an explicit boundary policy.

### Keep the overlap visible

Two devices can both reach one sample. The union asks whether at least one device reaches it. The intersection asks whether both do. A third question asks which samples are reached by exactly one. Keep the two individual results long enough to answer all three.

For continuous areas, add the two individual areas and subtract the shared area once to compute the union. If the study is restricted to a rectangle, clip both buffers to that same rectangle first. Otherwise the sum can include areas outside the study.

### Count samples with a small program

The program below checks one point against the two sensors in the lab. The coordinates use metres from the upper-left corner. Predict the two results at a radius of 250 m. Then change only the radius to 249 m.

```js
const centres = [[300, 300], [700, 300]]
const point = [500, 150]
const radius = 250
const hits = centres.map(([x, y]) => {
  const dx = point[0] - x
  const dy = point[1] - y
  return dx ** 2 + dy ** 2 <= radius ** 2
})
console.log(hits, hits.some(Boolean), hits.every(Boolean))
```

### Decide where a corridor ends

A team surveys a straight 100 m stretch of canal. It wants to include ground up to 10 m on either side. A flat-ended buffer stops at the two survey limits. Its width is 20 m, giving a rectangle of 2,000 m².

If the question is which points lie within 10 m of any part of the surveyed line, include the regions around the endpoints. Each contributes a semicircle of radius 10 m. Together they add about 314 m². The round-ended corridor covers roughly 2,314 m².

Software may also offer square ends that extend the rectangle by 10 m at both ends. This version includes corners more than 10 m from the line. Try a point 9 m beyond one end and 9 m to the side. It fits the square extension, but its distance from the endpoint is about 12.7 m.

**Worked example** A point 300 m east and 400 m north of a sensor is exactly 500 m away on a flat grid. A rule including distances up to and including 500 m selects it. A strict less-than test excludes the boundary.

**Try it** In the lab choose Overlap and a 200 m radius. The sensors are at (300, 300) and (700, 300) metres from the upper left. Which sample can belong to both circles? Estimate the area in common before checking the grid. Repeat at 250 m for sample 5 at (500, 150). Compare 20 m and 100 m cells. Does a zero grid estimate always mean zero overlap?

<details>
<summary>Compare your approach</summary>

At 200 m the circles touch at sample 4, (500, 300). One point qualifies, yet it has zero area. Sample 5 is √(200² + 150²) = 250 m from each sensor, so both samples qualify at 250 m. The two circles share about 2.04 hectares. The 20 m grid estimates 1.92 hectares. The 100 m grid reports zero because no cell centre falls inside this narrow lens. Point tests still find both samples. Switch to Union to count locations reached by either sensor, counting the overlap once.

</details>

**Explore** [Buffer & overlay](https://dmoliveira.github.io/geography-atlas/#/lab/gis) · With Overlap selected, increase radius from 245 to 250 m. Identify the newly included point and calculate its distance from each sensor using the CSV coordinates.

<details>
<summary>Check your observation</summary>

Sample 5 lies at (500, 150). Each offset has components of 200 m and 150 m in magnitude. Its distance is exactly 250 m to both centres and this lab includes the boundary.

</details>

### Two sensors at the edge of coverage

Use the two lab centres at (300, 300) and (700, 300) m. Assume both have an inclusive radius of 250 m. Here are four of the eight sampling points in the lab. Give results for these four only.

| Sample | East | Down |
| --- | --- | --- |
| 3 | 320 m | 240 m |
| 4 | 500 m | 300 m |
| 5 | 500 m | 150 m |
| 8 | 880 m | 540 m |

**1. Classify the points** For each sample, find the distance to the nearer sensor. Decide whether it is covered by neither, one or both.

<details>
<summary>Check step 1</summary>

Sample 3 is √(20² + 60²) ≈ 63.25 m from the first sensor and over 380 m from the second. Sample 4 is 200 m from both. Sample 5 is 250 m from both. Sample 8 is 300 m from the second sensor and farther from the first. The coverage counts are one, two, two and zero.

</details>

**2. Change the boundary rule** Recalculate the union and intersection counts with a strict distance test. Which result is sensitive to equality?

<details>
<summary>Check step 2</summary>

With an inclusive boundary the union has three points and the intersection has two. With a strict test, sample 5 drops out of both. The counts fall to two and one. A boundary choice can change point counts while leaving the area of a circle unchanged.

</details>

**3. Find the smallest radius** For the inclusive rule, how large must both radii be to reach all four samples at least once? Would that also give every sample two sensors?

<details>
<summary>Check step 3</summary>

The farthest nearest-sensor distance is 300 m, at sample 8. That radius covers all four at least once. Sample 3 is still more than 380 m from the second sensor. Sample 8 is 580 m east and 240 m down from the first. A rule requiring two sensors needs the larger of the two distances for every sample.

</details>

**Quick check** Two 200 m circular buffers have centres 400 m apart. Boundaries count. Which statement holds?

- A. One shared point and zero shared area
- B. No shared points and zero shared area
- C. One shared point and one cell of shared area

<details>
<summary>Answer and reasoning</summary>

**A.** The circles are tangent. The midpoint is exactly 200 m from both centres, and a single point has zero area.

- **If you chose B** Look at the midpoint. How far is it from each centre, and does the rule include equality?
- **If you chose C** A sample has a location. Its presence does not automatically give the whole surrounding raster cell to the overlap.

</details>

**Challenge** A straight 50 m segment has a 5 m buffer on both sides. How much extra area do round ends add compared with flat ends?

- A. About 157 m²
- B. About 500 m²
- C. About 78.5 m²

<details>
<summary>Answer and reasoning</summary>

**C.** The end pieces form one complete disk of radius 5 m. Its area is π × 5² ≈ 78.5 m². The original length affects the shared rectangular part.

- **If you chose A** Each end contributes half a disk. Count the two halves together before multiplying by the disk area.
- **If you chose B** This is the central rectangle. Both styles include it. Find the area of the two added ends.

</details>

## 06 · Overlay and spatial joins

Overlay can cut geometry into new pieces. A spatial join associates records according to a spatial relationship. A point-in-polygon join can assign schools to districts without cutting a school. Intersect a road line with each district polygon to get the portions inside each area. Intersect it with boundary lines alone and a simple crossing yields a point. Check whether the desired relationship permits multiple matches.

### Ask what one output row should mean

A spatial join can attach a district label to each observation. If each observation belongs to one district, the result can keep one row per observation. If two districts meet at a shared boundary and both include it, one observation can generate two rows.

A left join keeps the input records that have no match and marks the missing attributes. An inner join returns only matches. To audit coverage, retaining unmatched records can be essential. Otherwise a missing district may look like a missing observation.

Count rows, distinct observation IDs and unmatched IDs separately. With one observation matching twice and another matching nothing, the output of an inner join can have the same number of rows as the input. The matching counts would hide the two problems.

### Split geometry when measuring parts

A road line can cross several district polygons. A join can say which districts it touches, while the original length remains attached to each resulting record. To measure the length inside each district, intersect the road with the polygons and compute the length of each piece.

The distinction also matters for area. If a parcel crosses a district boundary, split the geometry before adding up land area. A count attached to the entire parcel needs a separate decision. Allocating residents by area assumes they are spread evenly across that parcel.

### Check conservation and boundaries

When disjoint districts cover the whole study area, the sum of the pieces should recover the original length or area within a stated tolerance. Gaps can produce a shortfall. Overlapping districts can produce excess. A road on a shared edge may appear in both polygons even if their interiors do not overlap. Give that road an explicit allocation rule.

### Transfer a count across new boundaries

An old census block contains 120 residents. A new district covers three quarters of the block’s area. The other quarter lies in a second district. With an assumption of even density the first gets an estimate of 90 residents and the second gets 30. This is area-weighted interpolation.

Now add a residential land layer. Suppose the two parts have equal amounts of residential land and the rest is a lake. Weighting by residential area gives 60 residents in each district. That estimate uses a different assumption about where the residents live.

Both estimates conserve the total. Compare them with a held-out count if one is available. A building footprint can improve the allocation, but it cannot tell you how many floors or occupied homes a building contains. Describe the estimates as modelled values and retain the original count.

**Worked example** A road crosses two districts. Joining its entire 8 km length to both would yield 16 km if summed. Split at the boundary and measure each resulting part. If the parts are 3 km and 5 km, their sum recovers the original. For a road running along the shared boundary, both polygons can include the same length. Decide who gets that segment before adding totals.

**Try it** Three monitoring sites sit inside zone A and a fourth lies on the shared boundary of A and B. Define a counting rule and predict the total number of matches.

<details>
<summary>Compare your approach</summary>

Strict interior membership produces three matches. Including the shared boundary in both zones produces five. To count each site exactly once, handle the disputed site explicitly and audit the four unique identifiers.

</details>

**Explore** [Buffer & overlay](https://dmoliveira.github.io/geography-atlas/#/lab/gis) · At 250 m, record how many distinct samples appear in Union and in Overlap. If you stored one row for every sensor–sample match, how many rows would there be?

<details>
<summary>Check your observation</summary>

Six samples appear in at least one circle, including two in both. Those two each contribute an extra row. The join has eight rows but six distinct sample IDs.

</details>

### A bus route across a district line

A route consists of four consecutive segments on a metre grid. North and South cover the full study area. The boundary segment follows their shared edge. The class measures the lengths below in kilometres.

| Segment | Length | Location |
| --- | --- | --- |
| A | 2.0 km | North interior |
| B | 1.5 km | Shared edge |
| C | 3.0 km | South interior |
| D | 0.5 km | North interior |

**1. Audit a join** A join includes every segment that lies within or along a district. How many rows result? What total length would a naive sum produce?

<details>
<summary>Check step 1</summary>

A, C and D each yield one row. B yields two. The five rows sum to 2 + 1.5 + 1.5 + 3 + 0.5 = 8.5 km. The original route is 7 km long. The extra 1.5 km is the shared edge.

</details>

**2. Compare two reporting rules** Allocate half the shared length to each district. Then give it entirely to North. Calculate the district totals for both rules.

<details>
<summary>Check step 2</summary>

With equal sharing, North gets 2.5 + 0.75 = 3.25 km and South gets 3 + 0.75 = 3.75 km. Assigning the edge to North gives 4 km and 3 km respectively. Both rules preserve 7 km. A maintenance agreement could determine which reflects responsibility.

</details>

**3. Make a reproducible audit** Which identifiers and measures would you keep in an allocation table? How could a check on the total pass even when one segment is missing?

<details>
<summary>Check step 3</summary>

Keep the original segment ID, district ID, measured length, allocation fraction and allocated length. Check the fractions for every segment and compare unique IDs with the source. Omitting one segment and counting another of the same length twice would preserve the grand total while assigning the wrong roads.

</details>

**Quick check** A road crosses a district once on the way in and once on the way out. Which operation returns the portion inside the district?

- A. Intersect the road with the district’s boundary line
- B. Join the district name to the original road record
- C. Intersect the road with the district polygon

<details>
<summary>Answer and reasoning</summary>

**C.** The common part of the line and the filled polygon is a line segment in this crossing example. Its length excludes the road outside the district.

- **If you chose A** At each crossing the two lines share just one point. The task asks for the length of road across the interior.
- **If you chose B** A spatial join can attach the name to the entire road. Which operation changes the line geometry so its length is measured only inside?

</details>

**Challenge** A block has 200 residents. District A receives half the block’s total land area but only a quarter of its residential land. Under uniform density on residential land alone, how many residents are allocated to A?

- A. 100
- B. 50
- C. 150

<details>
<summary>Answer and reasoning</summary>

**B.** District A contains one quarter of the land used by this model. Its estimate is 200 × 0.25 = 50. The other district gets 150, so the total remains 200.

- **If you chose A** This divides the head count by all land area. The stated model gives weight only to residential land.
- **If you chose C** That is the share assigned to the other district. Check which side receives one quarter of the residential land.

</details>

## 07 · Resampling a grid

Moving a raster onto a new grid requires estimates at new cell centres. Nearest neighbour copies the closest old value and preserves category codes. Bilinear interpolation first blends two values along each of two rows, then blends the two row results. It can smooth a continuous field but create meaningless categories. Changing grid spacing does not create new observations.

### Why grids need to line up

Two rasters can cover the same area and have the same cell size but different origins. Shift one by half a cell and its centres fall on the edges of the other. Subtracting corresponding array entries would compare different ground locations.

Before combining rasters, check the coordinate system, cell size, origin, extent and missing values. Choose a target grid. For each target centre, locate the corresponding position in the source. This backwards lookup gives each output cell a clear sampling question.

Nearest neighbour selects the closest source centre. It keeps the original codes. When distances tie, specify which centre wins. For a categorical map this avoids inventing intermediate classes. A very small feature can still disappear when none of the chosen centres represents it.

### Interpolate between four centres

Let x be the fraction of the distance from left to right and y the fraction from top to bottom. Both lie between zero and one. For a target a quarter of the way across a row, multiply the left value by 0.75 and the right value by 0.25. Repeat for the second row and blend the two results using y.

This bilinear estimate gives greater weight to nearer corners. If all four values are equal, the estimate must reproduce that value. If a value is missing, decide whether to report a gap or use a method that handles partial support. Filling a missing corner with zero can create an artificial dip.

### Preserve the right quantity

Imagine four old cells combining into one new cell. If they contain household counts, the new value should preserve the sum when the cells fit exactly. If they contain equal-area temperature averages, a mean may be appropriate. If they store land-cover classes, you might choose the most frequent class or record each class's area fraction.

### Preserve totals across a shifted grid

A one-dimensional strip of land has two 10 m cells. They contain 40 and 20 seedlings. A target grid splits the strip into lengths of 5, 10 and 5 m. The middle cell overlaps half of each source cell. How many seedlings should each target cell contain?

Assume the seedlings are uniformly spread within each source cell. The first target gets half of 40, the middle gets half of 40 plus half of 20, and the last gets half of 20. The estimates are 20, 30 and 10. Their sum is 60, the original total.

For a two-dimensional grid, use the intersection area divided by the source cell’s area as the weight for each contribution. A target cell partly outside the source grid has less support. Distinguish its uncovered part from a surveyed patch with zero seedlings.

**Worked example** Four surrounding temperatures are 12, 14, 18 and 20°C. Arrange 12 and 14 along the top, 18 and 20 along the bottom. At each row midpoint you get 13 and 19. Halfway between those results, (13 + 19) ÷ 2 = 16°C. If the numbers are soil types, the value 16 may have no defined meaning.

**Try it** Compare a 30 m land-cover raster and a 30 m elevation raster resampled to 10 m cells. Recommend a method for each and name a remaining limitation.

<details>
<summary>Compare your approach</summary>

Use nearest neighbour for land-cover codes. Bilinear interpolation is often suitable for smoothly varying elevation, though it can soften sharp ridges. One original footprint now spans nine cells. A finer output grid alone cannot resolve nine independent measurements.

</details>

**Explore** [Buffer & overlay](https://dmoliveira.github.io/geography-atlas/#/lab/gis) · Set a radius of 260 m and choose Overlap. Compare 100 m and 20 m results. Suppose you simply copied each coarse cell to 25 smaller cells. Would you reproduce the fine estimate?

<details>
<summary>Check your observation</summary>

Copying labels preserves the original 4 ha. Testing the new centres gives 2.88 ha. Replicating a categorical grid and sampling the original geometry again answer different questions.

</details>

### A temperature grid shifted eastward

The four source centres below form a square with sides of 100 m. They carry synthetic temperatures in °C. The target centre lies 25 m east and 75 m south of the northwest corner. Assume a north-up grid.

| Source row | West | East |
| --- | --- | --- |
| North | 10°C | 18°C |
| South | 14°C | 22°C |

**1. Find the nearest value** Sketch the target. Which corner wins with nearest neighbour? How far is it from that corner?

<details>
<summary>Check step 1</summary>

The target is 25 m east and 25 m north of the southwest centre. That is the nearest one. Its value is 14°C. The distance is √(25² + 25²) ≈ 35.36 m.

</details>

**2. Blend the four values** Use a horizontal fraction of 0.25 and a vertical fraction of 0.75. Find the two row estimates and the bilinear result. Use the range of the source values to check your answer.

<details>
<summary>Check step 2</summary>

The north row gives 0.75 × 10 + 0.25 × 18 = 12°C. The south row gives 0.75 × 14 + 0.25 × 22 = 16°C. Blending them gives 0.25 × 12 + 0.75 × 16 = 15°C. It lies between 10°C and 22°C, as expected for nonnegative weights summing to one.

</details>

**3. Change the interpretation** Suppose these four numbers are counts in four adjacent cells. A new cell covers all four footprints. What value preserves the total? Why would the earlier interpolation be misleading?

<details>
<summary>Check step 3</summary>

The new cell should contain 10 + 18 + 14 + 22 = 64. The interpolated 15 describes a value at a point. It would discard most of the count. If the target split old cells, you would need a rule for allocating their counts, such as an explicit assumption about how people are distributed inside them.

</details>

**Quick check** Your source raster uses 1 for forest and 3 for water. Which resampling rule is guaranteed to copy an existing code at every valid sample?

- A. Use bilinear interpolation
- B. Copy the nearest neighbour’s value
- C. Round the local mean to an integer

<details>
<summary>Answer and reasoning</summary>

**B.** Nearest neighbour selects the value of an actual source cell. It preserves the code set but can change the locations of boundaries.

- **If you chose A** Halfway between codes 1 and 3, an average can produce 2. Is that a valid class in this layer?
- **If you chose C** Rounding removes fractions. It can still produce an integer the source never used as a category.

</details>

**Challenge** An old cell contains 80 trees. New cells cover 30% and 70% of its area without overlap. What estimates preserve the total under the uniform-density assumption?

- A. 24 and 56
- B. 40 and 40
- C. 30 and 70

<details>
<summary>Answer and reasoning</summary>

**A.** Multiply 80 by each fraction of the original area. The estimates are 24 and 56. The two fractions sum to one, so the full count is accounted for.

- **If you chose B** This gives each target an equal share. Compare the areas actually covered by the two new cells.
- **If you chose C** These numbers describe percentages. Apply them to the original count of 80 trees.

</details>

## 08 · A portable GeoJSON layer

GeoJSON represents geographic objects in text. A Feature combines geometry with properties. A FeatureCollection groups features. Standard GeoJSON uses WGS 84 longitude then latitude in decimal degrees. A third coordinate, if present, gives height in metres relative to the WGS 84 ellipsoid. A polygon ring must close by repeating its first position and have at least four positions. Validate the shape as well as the syntax.

### Read the hierarchy

Open a GeoJSON file and find the outer type. A FeatureCollection has a features array. Each Feature can have an ID, a geometry and properties. A Point stores one position. A LineString stores an ordered list of positions. A Polygon stores a list of rings, each a list of positions.

A field called temperature belongs in properties with its unit documented. A geometry describes where the measurement belongs. Keep the identifier stable when a measurement changes. A station named after a nearby village can keep its identity even if its label is translated.

For a polygon, the first ring outlines the exterior and any additional rings describe holes. Repeat the first position at the end. Under the GeoJSON standard, the exterior follows a counterclockwise order and holes run clockwise. A closed ring can still cross itself or have zero area.

### Validate the meaning as well as the syntax

A JSON reader can accept a point with an impossible latitude. Check the outer type, the geometry, coordinate count, numeric ranges and expected region. A valid coordinate pair may still be a swapped pair. Verify the position against a known place.

A line crossing the antimeridian needs care. A program may interpret a segment from 179° E to 179° W as crossing almost the whole map. The GeoJSON specification recommends cutting a crossing at the antimeridian so that individual parts avoid the seam.

### Make a small collection in JavaScript

This example builds a station record and prints its JSON. Change the longitude to an impossible value and run it again. The output is still syntactically valid. That is why a geographic check belongs after parsing.

```js
const station = {
  type: "Feature",
  id: 7,
  geometry: {type: "Point", coordinates: [145, -36]},
  properties: {rain_mm: 12}
}
const layer = {type: "FeatureCollection", features: [station]}
console.log(JSON.stringify(layer))
```

### Bound a group of islands across the date line

A GeoJSON bounding box gives the coordinate limits of a feature. In two dimensions the order is west, south, east, north. Near the antimeridian the west longitude can be numerically larger than the east longitude. The GeoJSON standard gives an example near Fiji.

Imagine points at 178° E and 179° W, with latitudes between 19° S and 16° S. A box covering the short span has values [178, −19, −179, −16]. The longitude range wraps at 180°. It covers two degrees eastwards to the seam and one more degree on the other side.

Sorting the two signed longitudes would produce a box 357° wide. For the short box, a longitude qualifies if it is at least 178° or at most −179°. A latitude still has to lie between −19° and −16°. A box test tells you where to look for a feature. It cannot determine its precise outline.

**Worked example** A point geometry can be written as {"type":"Point","coordinates":[-3,52]}. The first coordinate lies west of Greenwich and the second north of the equator.

**Try it** Write a point at 36° S, 145° E as a GeoJSON geometry. Then turn it into a Feature with an integer station ID. Check that each key and string uses double quotes.

<details>
<summary>Compare your approach</summary>

A complete record is {"type":"Feature","id":7,"geometry":{"type":"Point","coordinates":[145,-36]},"properties":{}}. The object under geometry is the Point on its own. Plot it in southeastern Australia. Reversing the pair would give a latitude of 145°, outside the valid range.

</details>

**Explore** [Compare two climates](https://dmoliveira.github.io/geography-atlas/#/case/seasons) · Download All locations as GeoJSON. Locate London and identify the geometry, feature ID and one measured property. How could you detect a swap of the two coordinates even if both numbers are legal?

<details>
<summary>Check your observation</summary>

The london feature is a Point with coordinates [−0.13, 51.51] and a monthly temperature array. Swapping the values still passes a range test. Compare against a known city extent or plot a reference point.

</details>

### A layer for an island survey

A survey covers an area between 16° and 18° S, near the 180° meridian. The three team records list coordinates in longitude-first order. Each row is a candidate for a GeoJSON point. The survey area is within 3° of the meridian on either side.

| Record | First value | Second value |
| --- | --- | --- |
| A | 179 | −17 |
| B | −179 | −17 |
| C | −17 | 178 |

**1. Check the records** Which pairs are legal in their stated order? A paper field card confirms that C used latitude first. Write the corrected GeoJSON positions for all three.

<details>
<summary>Check step 1</summary>

A and B are legal and lie on opposite sides of the antimeridian. C has an impossible latitude of 178°. With the card confirming the order, the positions are [179, −17], [−179, −17] and [178, −17]. All lie within the stated survey bounds.

</details>

**2. Draw a short crossing** The surveyor wants a line along the parallel from A to B. Give the coordinates of two line parts that avoid crossing the antimeridian within a part.

<details>
<summary>Check step 2</summary>

Use [[179, −17], [180, −17]] and [[−180, −17], [−179, −17]]. The two seam positions represent the same place. A MultiLineString can store both parts together. The intended eastward span is two degrees. The unsplit numerical difference is −358°.

</details>

**3. Audit the export** A reader sees one line across the entire world. Which fields and assumptions should you check before changing the data?

<details>
<summary>Check step 3</summary>

Inspect the geometry type and the order of the positions. For a MultiLineString, each part has its own array of positions inside the outer coordinates array. Check whether the renderer wraps longitudes and whether the export preserves the split. Compare the drawn route with the island study bounds and retain the original records.

</details>

**Quick check** A station lies at 8° N, 40° W. Which coordinate array is correct in a GeoJSON Point?

- A. [8, −40]
- B. [40, 8]
- C. [−40, 8]

<details>
<summary>Answer and reasoning</summary>

**C.** Write longitude before latitude. West is negative and north positive. Both numbers are in decimal degrees.

- **If you chose A** Both signs match the field card but the first slot in a GeoJSON position is longitude. A range check alone would accept this swapped pair.
- **If you chose B** The order is right. Which sign distinguishes west of the prime meridian from east?

</details>

**Challenge** A GeoJSON bounding box has values [178, −19, −179, −16]. Which sample point falls inside it?

- A. [0, −17]
- B. [179, −20]
- C. [−179.5, −17]

<details>
<summary>Answer and reasoning</summary>

**C.** The longitude lies between 180° W and 179° W, part of the wrapped interval. The latitude lies between 19° S and 16° S, so both tests pass.

- **If you chose A** The latitude qualifies. Longitude zero lies far from the narrow strip that wraps around the antimeridian.
- **If you chose B** The longitude qualifies. Check whether the latitude lies north of the southern boundary.

</details>
