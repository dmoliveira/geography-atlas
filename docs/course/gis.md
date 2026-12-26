# GIS & spatial data

## 01 · Features and fields

A geographic information system links location with attributes and operations. A feature model represents distinct objects such as bridges, roads and parcels. A field model treats a quantity such as elevation as varying across space. The choice depends on the question. You can represent a river as a centreline for routing or a polygon for estimating surface area.

**Worked example** For a campus inventory, record a lamp as a point with a stable identifier and installation date. A map of illumination needs brightness estimates across the surrounding ground. Counting lamps and measuring illumination answer different questions.

**Try it** Design layers for a cycleway study. Decide how to represent path geometry, repair stations and surface temperature. Give each layer an attribute and a unit where appropriate.

<details>
<summary>Compare your approach</summary>

Use connected lines with lengths in metres, station points with pump availability, and a temperature grid in degrees Celsius with an observation time. Add identifiers for the individual features.

</details>

**Quick check** Which model best represents continuously varying elevation over an area?

- A. A list of street names
- B. A sampled field
- C. One point per municipality

<details>
<summary>Answer and reasoning</summary>

**B.** A sampled field represents how a quantity changes from place to place across the entire domain.

</details>

## 02 · Vector geometry and topology

Points mark locations, lines represent paths and polygons enclose areas. Topology describes relationships such as touching, containment and connectivity. Two roads can cross in a drawing while an overpass keeps them disconnected. Conversely, a tiny drafting gap can prevent a routing algorithm from following a real junction.

**Worked example** Two paths end at (10, 5) and (10.02, 5) in metres. Snapping moves nearby points onto a shared position. Their 0.02 m gap is small enough for a 0.05 m snapping tolerance to join them. Applying the same correction across an entire city could merge separate features where the drawing is more precise.

**Try it** Sketch an overpass and a four-way junction. List the connections a routing graph should allow at each. Describe evidence you would use to distinguish them in a dataset.

<details>
<summary>Compare your approach</summary>

An overpass permits travel along each level with no transition unless a ramp exists. A junction may allow turns between all approaches. Use level tags, shared node IDs and turn restrictions to decide.

</details>

**Quick check** What does a visual intersection of two road lines prove?

- A. Their representations intersect in the plane
- B. Drivers can change roads
- C. The roads share an elevation

<details>
<summary>Answer and reasoning</summary>

**A.** Connectivity requires more information than two-dimensional overlap.

</details>

## 03 · Raster cells and resolution

A raster divides space into rows and columns. Each cell stores a value such as elevation or a land-cover code. Resolution describes its footprint. Smaller cells can capture finer details from adequate observations but cost more memory. A missing value needs a separate marker so zero can remain a valid measurement.

**Worked example** A 1 km square divided into 10 m cells contains 100 rows by 100 columns, or 10,000 cells. At 5 m resolution there are 40,000. A single four-byte band then needs 160,000 bytes before compression and metadata.

**Try it** Estimate the raw storage for three two-byte bands covering a 2 km square with 10 m cells. What happens if cell width triples over a large fixed region?

<details>
<summary>Compare your approach</summary>

There are 200 × 200 cells and six bytes per cell, giving 240,000 bytes. Tripling the cell width gives roughly one ninth as many cells, with edge rounding for partial cells.

</details>

**Quick check** What happens to cell count when square cell width is halved at a fixed extent?

- A. It quadruples
- B. It doubles
- C. It halves

<details>
<summary>Answer and reasoning</summary>

**A.** Both the number of rows and the number of columns double.

</details>

## 04 · Coordinate reference systems

A coordinate reference system (CRS) tells software how coordinate numbers relate to Earth. A geographic system generally uses angles. A projected system uses plane coordinates in linear units. Assigning a missing definition tells software how to interpret existing numbers. Reprojecting computes new numbers for a target system. Choosing the wrong operation can move a layer far from its true location.

**Worked example** A GPS file contains longitude 151.21 and latitude −33.87 in degrees. Labelling both as metres would place the point close to the target grid origin. First declare the known source correctly, then transform into a suitable local projection for distance calculations.

**Try it** A road layer and a satellite image fail to line up. Write a troubleshooting sequence that preserves both originals. Include an independent check.

<details>
<summary>Compare your approach</summary>

Inspect coordinates, units, axis order, datum and metadata before any transformation. Work on copies. Transform from known source definitions to a common frame and compare several surveyed landmarks across the area.

</details>

**Quick check** Which operation should change coordinate values to represent the same place in a different projection?

- A. Renaming a file
- B. Reprojection
- C. Assigning a different label to the same numbers

<details>
<summary>Answer and reasoning</summary>

**B.** A coordinate transformation computes new positions in the target system. A label alone cannot do the conversion.

</details>

## 05 · Buffers and proximity

A buffer represents locations within a chosen distance of a feature. For points on a plane this gives circles. Buffers around lines can represent corridors. Use an appropriate distance metric and units. A radius measured in plan view is useful for screening, although barriers or slopes can make actual travel much longer.

**Worked example** A point 300 m east and 400 m north of a sensor is exactly 500 m away on a flat grid. A rule including distances up to and including 500 m selects it. A strict less-than test excludes the boundary.

**Try it** In the lab choose Overlap and a 200 m radius. The sensors are at (300, 300) and (700, 300) metres from the upper left. Which sample can belong to both circles? Estimate the area in common before checking the grid. Repeat at 250 m for sample 5 at (500, 150). Compare 20 m and 100 m cells. Does a zero grid estimate always mean zero overlap?

<details>
<summary>Compare your approach</summary>

At 200 m the circles touch at sample 4, (500, 300). One point qualifies, yet it has zero area. Sample 5 is √(200² + 150²) = 250 m from each sensor, so both samples qualify at 250 m. The two circles share about 2.04 hectares. The 20 m grid estimates 1.92 hectares. The 100 m grid reports zero because no cell centre falls inside this narrow lens. Point tests still find both samples. Switch to Union to count locations reached by either sensor, counting the overlap once.

</details>

**Quick check** Which operation helps estimate the combined footprint of overlapping service circles?

- A. Dissolve the overlapping polygons
- B. Sum all circle areas directly
- C. Count all vertices

<details>
<summary>Answer and reasoning</summary>

**A.** Dissolving produces a union in which shared regions are counted once.

</details>

## 06 · Overlay and spatial joins

Overlay can cut geometry into new pieces. A spatial join associates records according to a spatial relationship. A point-in-polygon join can assign schools to districts without cutting a school. Intersect a road line with each district polygon to get the portions inside each area. Intersect it with boundary lines alone and a simple crossing yields a point. Check whether the desired relationship permits multiple matches.

**Worked example** A road crosses two districts. Joining its entire 8 km length to both would yield 16 km if summed. Split at the boundary and measure each resulting part. If the parts are 3 km and 5 km, their sum recovers the original. For a road running along the shared boundary, both polygons can include the same length. Decide who gets that segment before adding totals.

**Try it** Three monitoring sites sit inside zone A and a fourth lies on the shared boundary of A and B. Define a counting rule and predict the total number of matches.

<details>
<summary>Compare your approach</summary>

Strict interior membership produces three matches. Including the shared boundary in both zones produces five. To count each site exactly once, handle the disputed site explicitly and audit the four unique identifiers.

</details>

**Quick check** Which operation yields a road geometry clipped to a district?

- A. Geometric intersection
- B. A table sort
- C. A count of matching districts

<details>
<summary>Answer and reasoning</summary>

**A.** Intersection returns only the portion shared by the road and the district polygon.

</details>

## 07 · Resampling a grid

Moving a raster onto a new grid requires estimates at new cell centres. Nearest neighbour copies the closest old value and preserves category codes. Bilinear interpolation first blends two values along each of two rows, then blends the two row results. It can smooth a continuous field but create meaningless categories. Changing grid spacing does not create new observations.

**Worked example** Four surrounding temperatures are 12, 14, 18 and 20°C. Arrange 12 and 14 along the top, 18 and 20 along the bottom. At each row midpoint you get 13 and 19. Halfway between those results, (13 + 19) ÷ 2 = 16°C. If the numbers are soil types, the value 16 may have no defined meaning.

**Try it** Compare a 30 m land-cover raster and a 30 m elevation raster resampled to 10 m cells. Recommend a method for each and name a remaining limitation.

<details>
<summary>Compare your approach</summary>

Use nearest neighbour for land-cover codes. Bilinear interpolation is often suitable for smoothly varying elevation, though it can soften sharp ridges. One original footprint now spans nine cells. A finer output grid alone cannot resolve nine independent measurements.

</details>

**Quick check** Which method guarantees that each output value came from a source cell, assuming valid neighbours?

- A. Bilinear interpolation
- B. Nearest neighbour
- C. A moving average

<details>
<summary>Answer and reasoning</summary>

**B.** Copying an existing cell keeps the original set of possible categories.

</details>

## 08 · A portable GeoJSON layer

GeoJSON represents geographic objects in text. A Feature combines geometry with properties. A FeatureCollection groups features. Standard GeoJSON uses WGS 84 longitude then latitude in decimal degrees. A third coordinate, if present, gives height in metres relative to the WGS 84 ellipsoid. A polygon ring must close by repeating its first position and have at least four positions. Validate the shape as well as the syntax.

**Worked example** A point geometry can be written as {"type":"Point","coordinates":[-3,52]}. The first coordinate lies west of Greenwich and the second north of the equator.

**Try it** Write a point at 36° S, 145° E as a GeoJSON geometry. Then turn it into a Feature with an integer station ID. Check that each key and string uses double quotes.

<details>
<summary>Compare your approach</summary>

A complete record is {"type":"Feature","id":7,"geometry":{"type":"Point","coordinates":[145,-36]},"properties":{}}. The object under geometry is the Point on its own. Plot it in southeastern Australia. Reversing the pair would give a latitude of 145°, outside the valid range.

</details>

**Quick check** Which coordinate sequence correctly represents 8° N, 40° W in GeoJSON?

- A. [-40,8]
- B. [8,-40]
- C. [40,-8]

<details>
<summary>Answer and reasoning</summary>

**A.** Longitude comes first and west is negative. Both swapped numbers can be in range, so a range check alone is insufficient.

</details>
