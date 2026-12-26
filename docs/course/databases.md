# Spatial databases

## 01 · Modelling geographic records

A spatial database stores shapes alongside ordinary attributes and gives them a coordinate reference. Start with the entity whose identity persists. Separate a station from the many measurements taken there. A primary key identifies the station, and a foreign key connects a measurement to it. Keep a history of positions if the station can move.

**Worked example** A table called stations holds station_id, name and point geometry. Readings hold station_id, observed_at, variable and value. A uniqueness constraint across station, timestamp and variable prevents accidental duplicates when a batch is loaded twice.

**Try it** Design a schema for ferry stops and arrival records. Consider two boats arriving at the same minute and one stop relocating after a new pier opens.

<details>
<summary>Compare your approach</summary>

Use stable stop and vessel identifiers, a trip or arrival identifier and an event time. Store geometry versions with validity intervals for historical location queries. A station and rounded time alone cannot uniquely identify arrivals.

</details>

**Quick check** Which change is most likely to corrupt historical locations?

- A. Retaining a dated location history
- B. Overwriting the only stored position when a station moves
- C. Using an immutable station identifier

<details>
<summary>Answer and reasoning</summary>

**B.** Past readings joined to one current geometry appear to have occurred at the new position. Versioning preserves the link to the original location.

</details>

## 02 · Geometry and geography

In PostGIS, geometry calculations often use the plane and units of a spatial reference system. Geography represents geodetic coordinates and supports distance calculations in metres over Earth. Choose based on extent, operations, accuracy and cost. An SRID identifies the reference system. Simply changing that identifier does not transform the numbers.

**Worked example** A geometry in geographic degrees and a geometry in a local metre grid cannot share an unexamined threshold of 500. For an appropriate local projection with metre units, ST_DWithin(a.geom, b.geom, 500) represents a 500 m comparison in that plane.

**Try it** Specify two defensible ways to search for points within 2 km of a site stored in WGS 84 longitude and latitude. Explain why changing only the SRID fails.

<details>
<summary>Compare your approach</summary>

Use matching geography values with a 2,000 metre threshold or transform both geometries to a suitable local metre grid before comparing. ST_SetSRID labels coordinates. ST_Transform computes new coordinates.

</details>

**Quick check** What is the distance unit for the geography form of ST_DWithin?

- A. Degrees of longitude
- B. Metres
- C. The units of the display monitor

<details>
<summary>Answer and reasoning</summary>

**B.** PostGIS defines the geography distance threshold in metres. The geometry form uses the reference system’s units.

</details>

## 03 · Predicates at the boundary

Spatial predicates turn geometric relationships into true or false values. For a polygon and a single point, ST_Contains excludes a point on the polygon boundary. ST_Covers includes that boundary. ST_Intersects asks whether the objects share any location. Invalid geometry or inconsistent rounding can undermine apparently obvious results.

**Worked example** Two delivery districts meet along a road. A customer point on that road is covered by both polygons and strictly contained by neither. A join can therefore return two rows or zero. Neither count alone implements a one-district assignment policy.

**Try it** Create a test table with points inside, outside, on an edge and at a corner of a square. Predict the two polygon predicates for each point.

<details>
<summary>Compare your approach</summary>

Inside gives true for both and outside gives false for both. Edge and corner give false for contains and true for covers. Add an explicit tie policy if adjoining polygons can both cover the point.

</details>

**Quick check** Which predicate includes a point exactly on a valid polygon edge?

- A. ST_Contains for that point
- B. ST_Covers
- C. ST_Disjoint

<details>
<summary>Answer and reasoning</summary>

**B.** A covered point may lie on the boundary. A polygon does not contain a point lying solely on its boundary under this definition.

</details>

## 04 · Spatial joins without double counting

A join can multiply rows when a feature matches several geometries. Decide whether the output represents features, matches or fragments. A left join retains unmatched rows from its left table. After a left join, counting all rows can give an empty district a nonzero count. Count a non-null identifier from the matched side.

**Worked example** A district table contains North and South. Two libraries match North and none match South. The left join produces three rows. Counting library identifiers yields two and zero. Counting every row yields two and one.

**Try it** A third library is on the shared boundary. Using a covers predicate, calculate each district’s count and the total number of distinct libraries. Explain how you would flag duplicates.

<details>
<summary>Compare your approach</summary>

Counts become three and one, while there are three distinct libraries. Group matches by library identifier and look for counts above one. Preserve those rows for resolution before producing an exclusive total.

</details>

**Quick check** What does COUNT(library.id) return for a left-joined district with only an unmatched row?

- A. 1
- B. 0
- C. The number of districts

<details>
<summary>Answer and reasoning</summary>

**B.** The unmatched row has a null library identifier. COUNT of an expression skips nulls.

</details>

## 05 · Bounding boxes and spatial indexes

An axis-aligned bounding box stores minimum and maximum coordinates. Two disjoint boxes imply disjoint enclosed geometries. Overlapping boxes only identify candidates. Spatial indexes group bounding boxes to avoid inspecting every feature. An exact geometry predicate then rejects false positives such as a point in the hollow centre of a ring.

**Worked example** A query over 100,000 parcels finds 320 candidate boxes. Only 245 parcel geometries actually intersect. The filter leaves 0.32% of all parcels for exact testing and 75 candidates are false positives.

**Try it** A second query produces 40 candidate boxes and eight exact matches. Compute the candidate precision. Sketch geometries that could give a low value.

<details>
<summary>Compare your approach</summary>

Precision is 8 ÷ 40 = 20%. Long diagonal lines or large concave shapes can enclose mostly empty space in their bounding boxes. The exact test remains essential.

</details>

**Quick check** Can two nonintersecting geometries have overlapping bounding boxes?

- A. No, every box is an exact shape
- B. Only if both are identical points
- C. Yes, empty portions of boxes can overlap

<details>
<summary>Answer and reasoning</summary>

**C.** A bounding box encloses the geometry and may contain a large area outside it. It is a coarse rejection test.

</details>

## 06 · Quadtrees and map tiles

A quadtree recursively divides a square into four children. An ideal pyramid starting with one tile has 2 to the power z columns and the same number of rows at zoom z. A full level therefore contains 4 to the power z tiles. Real systems can omit empty tiles and use different matrix definitions. Always document the tile origin and projection.

**Worked example** At zoom 3 there are eight columns and eight rows, or 64 tiles. A parent tile at (2, 3) has children with x in {4, 5} and y in {6, 7} at zoom 4 under the same origin convention.

**Try it** Find the parent of tile (13, 9) at zoom 5. Calculate the number of tiles across all levels from zero through three in a complete pyramid.

<details>
<summary>Compare your approach</summary>

Divide each coordinate by two and round down to get (6, 4) at zoom 4. The first four levels contain 1 + 4 + 16 + 64 = 85 tiles.

</details>

**Quick check** What happens to total tile count for a complete level when zoom increases by two?

- A. It multiplies by 16
- B. It doubles
- C. It multiplies by 4

<details>
<summary>Answer and reasoning</summary>

**A.** Each step doubles both dimensions, multiplying the count by four. Two steps multiply it by sixteen.

</details>

## 07 · Nearest neighbours at scale

A nearest-neighbour query needs a distance definition, a candidate search and a tie rule. A bounding box supplies a lower bound for planar distance to any object inside it. Search promising boxes first. Once a box’s lower bound exceeds the best exact distance, its contents cannot improve the answer. A strict comparison preserves equal-distance candidates.

**Worked example** A known station is 3 km away. Another group lies in a rectangle whose closest point is 4 km away in the same metric. That group can be skipped. A second rectangle at a 2 km lower bound still needs checking.

**Try it** Suppose the first two exact candidates are 5 km and 3 km away. Three unvisited boxes have lower bounds of 2, 3 and 6 km. Which boxes could still matter if every tie must be returned?

<details>
<summary>Compare your approach</summary>

Keep the 2 and 3 km boxes. A boundary case at exactly 3 can tie. The 6 km box cannot compete. If exact distances are geodesic, prove the bounds under that metric before pruning.

</details>

**Quick check** Why can a fixed limit of ten candidates by map distance miss the fastest destination?

- A. Ten is always an even number
- B. Network travel time can order destinations differently
- C. All spatial indexes store identical travel times

<details>
<summary>Answer and reasoning</summary>

**B.** A nearby station across a barrier can take longer to reach. A candidate metric must support the final objective or offer a proven bound.

</details>

## 08 · Testing an import pipeline

A reliable geographic import records source version, units and coordinate reference before transformation. Validate identifiers, geometry type, coordinate range, bounds, duplicates and missing attributes separately. Keep rejected records with reasons. An idempotent load has the same final effect when replayed with the same input.

**Worked example** A batch contains 1,000 rows. Ten fail a range check and five different rows duplicate accepted identifiers. The first pass yields 985 distinct accepted records and 15 rejections. A replay should not double the accepted table.

**Try it** Write a test case that passes global latitude and longitude limits even after the axes are reversed. Describe an additional guard for a study restricted to one region.

<details>
<summary>Compare your approach</summary>

A pair such as longitude 20°, latitude 50° remains legal as longitude 50°, latitude 20°. Check a documented study extent, expected landmarks or a sample plotted against a trusted reference. Log outliers for inspection.

</details>

**Quick check** Which outcome best demonstrates an idempotent import?

- A. Every replay appends all the rows again
- B. A replay silently erases earlier unrelated batches
- C. Replaying a batch leaves the same records and values

<details>
<summary>Answer and reasoning</summary>

**C.** Stable identifiers, explicit conflict handling and controlled versioning let a repeated load converge on the same dataset.

</details>
