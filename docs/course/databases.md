# Spatial databases

## 01 · Modelling geographic records

A spatial database stores shapes alongside ordinary attributes and gives them a coordinate reference. Start with the entity whose identity persists. Separate a station from the many measurements taken there. A primary key identifies the station, and a foreign key connects a measurement to it. Keep a history of positions if the station can move.

**Worked example** A table called stations holds station_id, name and point geometry. Each reading has a station_id, observed_at, variable and value. Suppose one official value is allowed per station, instant and variable. Require all three key fields and make the triple unique. If two instruments can both report a valid value, add instrument_id to the key or store the originals separately.

**Try it** Design a schema for ferry stops and arrival records. Consider two boats arriving at the same minute and one stop relocating after a new pier opens.

<details>
<summary>Compare your approach</summary>

Use stable stop and vessel identifiers, a trip or arrival identifier and an event time. Store geometry versions with validity intervals for historical queries. Include the start and exclude the end of each interval so an arrival at a changeover instant matches the new version only. Check for overlapping periods. A station and rounded time alone cannot uniquely identify arrivals.

</details>

**Explore** [Beneath the Andes](https://dmoliveira.github.io/geography-atlas/#/case/andes) · Download the magnitude 5.0 sample, then the 6.0 sample. If you import both, which column can prevent duplicate events? Design a second table that records why each event was selected.

<details>
<summary>Check your observation</summary>

The smaller sample contains 20 IDs already in the 185-event export. Keep the catalogue ID on each event. A second table can link the event ID to a run ID carrying the filter and boundaries. Preserve a snapshot date for revisions.

</details>

**Quick check** A ferry stop keeps its ID but moves to a new pier in July. What lets a March arrival resolve to the old pier?

- A. Dated location versions joined by stop ID and event time
- B. A stable stop ID joined to the latest location row
- C. The nearest current stop to the vessel’s last position

<details>
<summary>Answer and reasoning</summary>

**A.** Use the version whose validity interval contains the arrival time. Keep the start inclusive and the end exclusive to avoid two matches at a changeover.

- **If you chose B** A stable ID tells you which stop this was. Where does the database remember the geometry that applied in March?
- **If you chose C** Proximity now may suggest a different stop. The arrival already has an identity and a historical time you can use.

</details>

## 02 · Geometry and geography

In PostGIS, geometry calculations often use the plane and units of a spatial reference system. Geography represents geodetic coordinates and supports distance calculations in metres over Earth. Choose based on extent, operations, accuracy and cost. A spatial reference identifier (SRID) labels the reference system. Simply changing that identifier does not transform the numbers.

**Worked example** A geometry in geographic degrees and a geometry in a local metre grid cannot share an unexamined threshold of 500. For an appropriate local projection with metre units, ST_DWithin(a.geom, b.geom, 500) represents a 500 m comparison in that plane.

**Try it** Specify two defensible ways to search for points within 2 km of a site stored in WGS 84 longitude and latitude. Explain why changing only the SRID fails.

<details>
<summary>Compare your approach</summary>

For two valid WGS 84 geometries with SRID 4326, use ST_DWithin(a.geom::geography, b.geom::geography, 2000). Alternatively use ST_Transform on both geometries to compute coordinates in a suitable local metre grid, then use a planar threshold of 2000. Check projection distortion near the cutoff. ST_SetSRID would only relabel the numbers.

</details>

**Explore** [The living globe](https://dmoliveira.github.io/geography-atlas/#/lab/maps) · Use the globe to measure the arc from Reykjavík to Nuuk. Compare it with a flat calculation of about 30 longitude degrees times 111 km. Which error would a database make by treating all angular differences as equatorial distances?

<details>
<summary>Check your observation</summary>

The globe reports about 1,430 km. The equatorial rule suggests about 3,330 km. At high latitude meridians are closer together. A distance query must specify a surface or a suitable projection with known units.

</details>

**Quick check** Two PostGIS points are stored as WGS 84 longitude and latitude geometries with SRID 4326. Which expression tests a two-kilometre threshold in metres?

- A. ST_DWithin(a, b, 2000)
- B. ST_DWithin(a::geography, b::geography, 2000)
- C. ST_DWithin(a::geography, b::geography, 2)

<details>
<summary>Answer and reasoning</summary>

**B.** Casting both valid values to geography gives a metre-based comparison. Two kilometres is 2,000 metres.

- **If you chose A** The geometry form uses the coordinates’ units. For this CRS, the number would be interpreted in angular units.
- **If you chose C** The cast is appropriate. Check whether the geography threshold is expressed in kilometres or metres.

</details>

## 03 · Predicates at the boundary

Spatial predicates turn geometric relationships into true or false values. For a polygon and a single point, ST_Contains excludes a point on the polygon boundary. ST_Covers includes that boundary. ST_Intersects asks whether the objects share any location. Invalid geometry or inconsistent rounding can undermine apparently obvious results.

**Worked example** Two delivery districts meet along a road. A customer point on that road is covered by both polygons and strictly contained by neither. A join can therefore return two rows or zero. Neither count alone implements a one-district assignment policy.

**Try it** Use a square from (0, 0) to (10, 10). Predict ST_Contains and ST_Covers for (5, 5), (11, 5), (0, 5) and (10, 10), in that order. Which point can be covered by four squares on a regular grid?

<details>
<summary>Compare your approach</summary>

The first pair of results is true and true. The outside point gives false and false. The edge and corner each give false for contains and true for covers. Four adjoining squares can cover the corner (10, 10) at once. Add an explicit tie policy if adjoining polygons can both cover the point.

</details>

**Explore** [Spatial index explorer](https://dmoliveira.github.io/geography-atlas/#/lab/databases) · Set the centre to (21, 26) and radius to 5 m. Find station 0 in the CSV. Compare a closed circle test with a strict interior test. Now shrink the radius by 1 m.

<details>
<summary>Check your observation</summary>

The point at (21, 31) lies exactly 5 m away. A closed test includes it and a strict one excludes it. At 4 m both exclude it. An inclusive box must retain the point at 5 m so the final test can decide.

</details>

**Quick check** A point is exactly on the shared edge of two valid, adjacent district polygons. How many polygons match ST_Contains and ST_Covers, respectively?

- A. 1 and 1
- B. 2 and 2
- C. 0 and 2

<details>
<summary>Answer and reasoning</summary>

**C.** For a single point, contains requires it to lie in the polygon interior. Covers includes the shared edge, so both districts match that test.

- **If you chose A** Neither predicate chooses a single district on a tie. Exclusive assignments need their own rule.
- **If you chose B** Both polygons cover the point. Does a point lying entirely on the boundary also meet the interior condition for contains?

</details>

## 04 · Spatial joins without double counting

A join can multiply rows when a feature matches several geometries. Decide whether the output represents features, matches or fragments. A left join retains unmatched rows from its left table. After a left join, counting all rows can give an empty district a nonzero count. Count a non-null identifier from the matched side.

**Worked example** A district table contains North and South. Two libraries match North and none match South. The left join produces three rows. Counting library identifiers yields two and zero. Counting every row yields two and one.

**Try it** A third library is on the shared boundary. Using a covers predicate, calculate each district’s count and the total number of distinct libraries. Explain how you would flag duplicates.

<details>
<summary>Compare your approach</summary>

Counts become three and one, while there are three distinct libraries. In a table of successful matches, group by library identifier and use HAVING COUNT(DISTINCT district_id) > 1 to find libraries in more than one district. Preserve those rows for resolution before producing an exclusive total.

</details>

**Explore** [Buffer & overlay](https://dmoliveira.github.io/geography-atlas/#/lab/gis) · Select Union at 250 m and export the included IDs. Repeat with Overlap. Build a list of matches that contains one row per sensor and sample. Which sample IDs would a count of rows double-count?

<details>
<summary>Check your observation</summary>

IDs 4 and 5 occur in both service areas. Retain both matches to describe access options. Count distinct sample IDs for a coverage total. Six covered sites generate eight valid associations.

</details>

**Quick check** After a left join, a district with no libraries has one unmatched row. What are COUNT(*) and COUNT(library.id) for this group?

- A. 0 and 0
- B. 1 and 1
- C. 1 and 0

<details>
<summary>Answer and reasoning</summary>

**C.** COUNT(*) counts the row preserved by the left join. COUNT(library.id) skips its null identifier and correctly reports no matched libraries.

- **If you chose A** The left join preserves the district, even where there is no matching library. Count the resulting row as well as the available identifiers.
- **If you chose B** The district’s ID is present. The library’s ID is null in the unmatched row. Check how COUNT handles a null expression.

</details>

## 05 · Bounding boxes and spatial indexes

An axis-aligned bounding box stores minimum and maximum coordinates. Two disjoint boxes imply disjoint enclosed geometries. Overlapping boxes only identify candidates. Spatial indexes group bounding boxes to avoid inspecting every feature. An exact geometry predicate then rejects false positives such as a point in the hollow centre of a ring.

**Worked example** Set the lab centre to (300, 180) metres and the radius to 105 m. Of 126 stations, 32 pass the box test and 28 lie in the circle. Station 1 at (201, 247) differs by 99 m and 67 m. Both offsets fit the box but 99² + 67² = 14,290 exceeds 105² = 11,025. The station is a false positive.

**Try it** Compute candidate precision for the lab example. Now move the centre to (16, 26) and set radius to 5 m. Where is station 0 at (21, 31) relative to the box and circle? Move the centre 5 m east and repeat.

<details>
<summary>Compare your approach</summary>

Precision starts at 28 ÷ 32 = 87.5%. The second box includes station 0 at a corner, but the station is √50 ≈ 7.07 m away. Move east to (21, 26) and the distance falls to exactly 5 m. The inclusive circle test now accepts it. Returning all box matches would fail the corner case.

</details>

**Explore** [Spatial index explorer](https://dmoliveira.github.io/geography-atlas/#/lab/databases) · Keep the centre at (300, 180). Change the radius from 12 to 13 m. Trace the orange candidate at (288, 178). Why can the exact count change while the candidate count stays fixed?

<details>
<summary>Check your observation</summary>

The largest coordinate difference is 12 m. The Euclidean distance is √148, about 12.17 m. The point passes both boxes and only the larger circle. The exact test recovers the difference.

</details>

**Quick check** A circle centred at (0, 0) has radius 5 m. Its bounding box includes its edges. What happens to the point (4, 4)?

- A. It passes both the box and the circle
- B. It passes the box but fails the circle
- C. It fails both the box and the circle

<details>
<summary>Answer and reasoning</summary>

**B.** Both offsets are within the box limits. The squared distance is 4² + 4² = 32, greater than 25. This is a box false positive.

- **If you chose A** Each offset is within five metres. Check the straight-line distance too by comparing the sum of squares with 5².
- **If you chose C** The radial distance exceeds 5 m, but the box checks x and y separately. Does either offset exceed the allowed range?

</details>

## 06 · Quadtrees and map tiles

A quadtree recursively divides a square into four children. An ideal pyramid starts with one tile at zoom zero. At zoom z it has 2 to the power z columns and the same number of rows, both numbered from zero. A full level therefore contains 4 to the power z tiles. Real systems can omit empty tiles and use different matrix definitions. Always document the tile origin and projection.

**Worked example** At zoom 3 there are eight columns and eight rows, or 64 tiles. A parent tile at (2, 3) has children with x in {4, 5} and y in {6, 7} at zoom 4 under the same origin convention.

**Try it** Find the parent of tile (13, 9) at zoom 5. Calculate the number of tiles across all levels from zero through three in a complete pyramid.

<details>
<summary>Compare your approach</summary>

Divide each coordinate by two and round down to get (6, 4) at zoom 4. The first four levels contain 1 + 4 + 16 + 64 = 85 tiles.

</details>

**Explore** [Spatial index explorer](https://dmoliveira.github.io/geography-atlas/#/lab/databases) · Split the 600 by 360 m frame at x = 300 and y = 180. At the default centre and radius, draw the query box. How many first-level quadrants can be skipped? Repeat at (21, 31) with a 5 m radius.

<details>
<summary>Check your observation</summary>

The default box straddles both splits and visits all four quadrants. The second box spans x = 16 to 26 and y = 26 to 36, wholly inside the upper-left quadrant. Three can be skipped in that hypothetical tree.

</details>

**Quick check** A complete tile pyramid has one tile at level 0. How many tiles must be stored for all levels from 0 through 3 inclusive?

- A. 85 tiles
- B. 64 tiles
- C. 15 tiles

<details>
<summary>Answer and reasoning</summary>

**A.** Each level has four times the previous count. The first four levels contain 1 + 4 + 16 + 64 = 85 tiles in total.

- **If you chose B** This counts the finest level alone. Include its parents, their parents and the root tile.
- **If you chose C** Adding the number of tiles across one row at each level leaves out the other rows. Square each side count first.

</details>

## 07 · Nearest neighbours at scale

A nearest-neighbour query needs a distance definition, a candidate search and a tie rule. A bounding box supplies a lower bound for planar distance to any object inside it. Search promising boxes first. Once a box’s lower bound exceeds the best exact distance, its contents cannot improve the answer. A strict comparison preserves equal-distance candidates.

**Worked example** A known station is 3 km away. Another group lies in a rectangle whose closest point is 4 km away in the same metric. That group can be skipped. A second rectangle at a 2 km lower bound still needs checking. In a local grid, find that bound by moving each coordinate of the query point to the nearest value within the corresponding box range and measuring to the resulting point.

**Try it** Suppose the first two exact candidates are 5 km and 3 km away. Three unvisited boxes have lower bounds of 2, 3 and 6 km. Which boxes could still matter if every tie must be returned?

<details>
<summary>Compare your approach</summary>

Keep the 2 and 3 km boxes. A boundary case at exactly 3 can tie. The 6 km box cannot compete. If exact distances are geodesic, prove the bounds under that metric before pruning.

</details>

**Explore** [Spatial index explorer](https://dmoliveira.github.io/geography-atlas/#/lab/databases) · Use (300, 180) as the centre. Find the smallest whole-metre radius with a match. Use the CSV to verify which station is nearest and decide whether another point might tie it.

<details>
<summary>Check your observation</summary>

A 13 m radius returns station 59 at (288, 178). Its squared distance is 148 m². There is no other point in that closed circle, so no omitted point can be nearer or tied.

</details>

**Quick check** Your best exact distance is 3 km. Unvisited boxes have valid lower bounds of 2, 3 and 6 km. Which boxes must remain candidates to preserve every tie?

- A. Only the box at 2 km
- B. All three boxes still matter
- C. Those at 2 km and 3 km

<details>
<summary>Answer and reasoning</summary>

**C.** A lower bound strictly greater than 3 km rules a box out. Equal bounds must remain until checked when every tie matters.

- **If you chose A** Discarding an equal lower bound could remove another location exactly 3 km away. The question requires all tied answers.
- **If you chose B** If the nearest possible point in a box is 6 km away, even its best case cannot match the current best distance.

</details>

## 08 · Testing an import pipeline

A reliable geographic import records source version, units and coordinate reference before transformation. Validate identifiers, geometry type, coordinate range, bounds, duplicates and missing attributes separately. Keep rejected records with reasons. An idempotent load has the same final effect when replayed with the same input.

**Worked example** A batch contains 1,000 rows. Ten fail a range check and five different rows duplicate accepted identifiers. The first pass yields 985 distinct accepted records and 15 rejections. A replay should leave those same 985 rows and values. Compare IDs and attributes in both directions. Equal row counts alone can conceal a dropped record and an unexpected replacement.

**Try it** Write a test case that passes global latitude and longitude limits even after the axes are reversed. Describe an additional guard for a study restricted to one region.

<details>
<summary>Compare your approach</summary>

A pair such as longitude 20°, latitude 50° remains legal as longitude 50°, latitude 20°. Check a documented study extent, expected landmarks or a sample plotted against a trusted reference. Log outliers for inspection.

</details>

**Explore** [Beneath the Andes](https://dmoliveira.github.io/geography-atlas/#/case/andes) · Download the complete CSV. Exchange longitude and latitude for a single row. Compare three checks on the altered file, using world limits, the study bounds and unique event IDs.

<details>
<summary>Check your observation</summary>

Both coordinates still fit global ranges and the ID is unchanged. In the study area a longitude near −23° or a latitude near −68° fails the regional check. Keep the original row so that the error can be diagnosed.

</details>

**Quick check** Two runs of the same import each yield 985 rows. Which additional check best tests idempotence for this table?

- A. Compare every ID and stored value in both directions
- B. Compare just the first and last IDs in sorted order
- C. Confirm each geometry remains within the study bounds

<details>
<summary>Answer and reasoning</summary>

**A.** With unique record IDs, identical rows in both directions show the same table state for this replay. Check other affected tables too if the import writes to them.

- **If you chose B** A replacement or duplicate in the middle can preserve both endpoints. Which records would that check leave unseen?
- **If you chose C** An import can shift a point or alter an attribute while remaining inside the allowed region. Compare the actual records after replay.

</details>
