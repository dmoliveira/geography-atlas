# Spatial databases

## 01 · Modelling geographic records

A spatial database stores shapes alongside ordinary attributes and gives them a coordinate reference. Start with the entity whose identity persists. Separate a station from the many measurements taken there. A primary key identifies the station, and a foreign key connects a measurement to it. Keep a history of positions if the station can move.

**Worked example** A table called stations holds station_id, name and point geometry. Each reading has a station_id, observed_at, variable and value. Suppose one official value is allowed per station, instant and variable. Require all three key fields and make the triple unique. If two instruments can both report a valid value, add instrument_id to the key or store the originals separately.

**Try it** Design a schema for ferry stops and arrival records. Consider two boats arriving at the same minute and one stop relocating after a new pier opens.

<details>
<summary>Compare your approach</summary>

Use stable stop and vessel identifiers, a trip or arrival identifier and an event time. Store geometry versions with validity intervals for historical queries. Include the start and exclude the end of each interval so an arrival at a changeover instant matches the new version only. Check for overlapping periods. A station and rounded time alone cannot uniquely identify arrivals.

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

In PostGIS, geometry calculations often use the plane and units of a spatial reference system. Geography represents geodetic coordinates and supports distance calculations in metres over Earth. Choose based on extent, operations, accuracy and cost. A spatial reference identifier (SRID) labels the reference system. Simply changing that identifier does not transform the numbers.

**Worked example** A geometry in geographic degrees and a geometry in a local metre grid cannot share an unexamined threshold of 500. For an appropriate local projection with metre units, ST_DWithin(a.geom, b.geom, 500) represents a 500 m comparison in that plane.

**Try it** Specify two defensible ways to search for points within 2 km of a site stored in WGS 84 longitude and latitude. Explain why changing only the SRID fails.

<details>
<summary>Compare your approach</summary>

For two valid WGS 84 geometries with SRID 4326, use ST_DWithin(a.geom::geography, b.geom::geography, 2000). Alternatively use ST_Transform on both geometries to compute coordinates in a suitable local metre grid, then use a planar threshold of 2000. Check projection distortion near the cutoff. ST_SetSRID would only relabel the numbers.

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

**Try it** Use a square from (0, 0) to (10, 10). Predict ST_Contains and ST_Covers for (5, 5), (11, 5), (0, 5) and (10, 10), in that order. Which point can be covered by four squares on a regular grid?

<details>
<summary>Compare your approach</summary>

The first pair of results is true and true. The outside point gives false and false. The edge and corner each give false for contains and true for covers. Four adjoining squares can cover the corner (10, 10) at once. Add an explicit tie policy if adjoining polygons can both cover the point.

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

Counts become three and one, while there are three distinct libraries. In a table of successful matches, group by library identifier and use HAVING COUNT(DISTINCT district_id) > 1 to find libraries in more than one district. Preserve those rows for resolution before producing an exclusive total.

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

**Worked example** Set the lab centre to (300, 180) metres and the radius to 105 m. Of 126 stations, 32 pass the box test and 28 lie in the circle. Station 1 at (201, 247) differs by 99 m and 67 m. Both offsets fit the box but 99² + 67² = 14,290 exceeds 105² = 11,025. The station is a false positive.

**Try it** Compute candidate precision for the lab example. Now move the centre to (16, 26) and set radius to 5 m. Where is station 0 at (21, 31) relative to the box and circle? Move the centre 5 m east and repeat.

<details>
<summary>Compare your approach</summary>

Precision starts at 28 ÷ 32 = 87.5%. The second box includes station 0 at a corner, but the station is √50 ≈ 7.07 m away. Move east to (21, 26) and the distance falls to exactly 5 m. The inclusive circle test now accepts it. Returning all box matches would fail the corner case.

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

A quadtree recursively divides a square into four children. An ideal pyramid starts with one tile at zoom zero. At zoom z it has 2 to the power z columns and the same number of rows, both numbered from zero. A full level therefore contains 4 to the power z tiles. Real systems can omit empty tiles and use different matrix definitions. Always document the tile origin and projection.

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

**Worked example** A known station is 3 km away. Another group lies in a rectangle whose closest point is 4 km away in the same metric. That group can be skipped. A second rectangle at a 2 km lower bound still needs checking. In a local grid, find that bound by moving each coordinate of the query point to the nearest value within the corresponding box range and measuring to the resulting point.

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

**Worked example** A batch contains 1,000 rows. Ten fail a range check and five different rows duplicate accepted identifiers. The first pass yields 985 distinct accepted records and 15 rejections. A replay should leave those same 985 rows and values. Compare IDs and attributes in both directions. Equal row counts alone can conceal a dropped record and an unexpected replacement.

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
