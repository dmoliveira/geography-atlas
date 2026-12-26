# GIS & spatial data

## 01 · Features and fields

A geographic information system links location with attributes and operations. A feature model represents distinct objects such as bridges, roads and parcels. A field model treats a quantity such as elevation as varying across space. The choice depends on the question. You can represent a river as a centreline for routing or a polygon for estimating surface area.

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

## 02 · Vector geometry and topology

Points mark locations, lines represent paths and polygons enclose areas. Topology describes relationships such as touching, containment and connectivity. Two roads can cross in a drawing while an overpass keeps them disconnected. Conversely, a tiny drafting gap can prevent a routing algorithm from following a real junction.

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

## 03 · Raster cells and resolution

A raster divides space into rows and columns. Each cell stores a value such as elevation or a land-cover code. Resolution describes its footprint. Smaller cells can capture finer details from adequate observations but cost more memory. A missing value needs a separate marker so zero can remain a valid measurement.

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

## 04 · Coordinate reference systems

A coordinate reference system (CRS) tells software how coordinate numbers relate to Earth. A geographic system generally uses angles. A projected system uses plane coordinates in linear units. Assigning a missing definition tells software how to interpret existing numbers. Reprojecting computes new numbers for a target system. Choosing the wrong operation can move a layer far from its true location.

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

## 05 · Buffers and proximity

A buffer represents locations within a chosen distance of a feature. For points on a plane this gives circles. Buffers around lines can represent corridors. Use an appropriate distance metric and units. A radius measured in plan view is useful for screening, although barriers or slopes can make actual travel much longer.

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

## 06 · Overlay and spatial joins

Overlay can cut geometry into new pieces. A spatial join associates records according to a spatial relationship. A point-in-polygon join can assign schools to districts without cutting a school. Intersect a road line with each district polygon to get the portions inside each area. Intersect it with boundary lines alone and a simple crossing yields a point. Check whether the desired relationship permits multiple matches.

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

## 07 · Resampling a grid

Moving a raster onto a new grid requires estimates at new cell centres. Nearest neighbour copies the closest old value and preserves category codes. Bilinear interpolation first blends two values along each of two rows, then blends the two row results. It can smooth a continuous field but create meaningless categories. Changing grid spacing does not create new observations.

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

## 08 · A portable GeoJSON layer

GeoJSON represents geographic objects in text. A Feature combines geometry with properties. A FeatureCollection groups features. Standard GeoJSON uses WGS 84 longitude then latitude in decimal degrees. A third coordinate, if present, gives height in metres relative to the WGS 84 ellipsoid. A polygon ring must close by repeating its first position and have at least four positions. Validate the shape as well as the syntax.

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
