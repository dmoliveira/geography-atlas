# Spatial databases

## 01 · Modelling geographic records

A spatial database stores shapes alongside ordinary attributes and gives them a coordinate reference. Start with the entity whose identity persists. Separate a station from the many measurements taken there. A primary key identifies the station, and a foreign key connects a measurement to it. Keep a history of positions if the station can move.

### Keep identity separate from position

A weather station may be moved from a roof to a garden. It can keep its station ID while its position changes. If the database stores only the current point, a map of older readings will place all of them in the garden. A history of the station's locations lets each reading use the position valid when it was taken.

A station table can hold a permanent ID and name. A second table can hold location versions with a start and end time. A third table stores readings. Each row in the third table describes a measurement of one variable by one instrument at one instant. Use that definition to decide what counts as a duplicate.

A primary key identifies a record. A foreign key requires the referenced record to exist. A foreign key to the station table alone cannot guarantee a unique location at every instant. Check location intervals too.

### Use half-open intervals

Include the start time and exclude the end. If one location ends at 10:00 and the next begins at 10:00, the reading at that instant belongs to the new location. An open-ended current interval can use a missing end time, with an explicit rule that the location remains valid.

Overlapping intervals can give one reading two positions. A gap can leave it with none. Count the number of location matches for every reading. Also look for overlapping intervals during periods with no readings.

### Test a historical join

Here is a complete SQLite query using invented data. It uses integer hours and a simple location label in place of a point. Predict which place belongs to hour 10. Then change the last comparison to include the end and inspect the extra row.

```sql
WITH sites(id, start_h, end_h, place) AS (
  VALUES (1, 0, 10, 'Roof'), (1, 10, 24, 'Garden')
), readings(id, hour) AS (
  VALUES (1, 9), (1, 10), (1, 12)
)
SELECT r.hour, s.place
FROM readings AS r
LEFT JOIN sites AS s ON r.id = s.id
  AND r.hour >= s.start_h AND r.hour < s.end_h
ORDER BY r.hour
```

### Catch a hidden overlap in a station history

Three location records for the same station cover hours [0, 20), [5, 8) and [12, 16). The bracket includes the start and the parenthesis excludes the end. The first record overlaps the other two. A check that compares each start only with the previous end would miss the overlap at hour 12.

Keep the latest end reached by all earlier intervals for that station. A start before that end signals an overlap. A start equal to it is a clean handover. A later start leaves a gap in the recorded history.

The SQLite window below looks at all preceding rows of the same station. It reports start hours 5 and 12. The second station begins at hour 6 independently. Add a new record for station 1 starting at hour 20 to test the boundary. These records all have known end times.

```sql
WITH periods(id, start_h, end_h) AS (
  VALUES (1, 0, 20), (1, 5, 8), (1, 12, 16), (2, 6, 10)
), checks AS (
  SELECT id, start_h,
    MAX(end_h) OVER (
      PARTITION BY id ORDER BY start_h, end_h
      ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING
    ) AS previous_end
  FROM periods
)
SELECT id, start_h
FROM checks
WHERE start_h < previous_end
ORDER BY id, start_h
```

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

### One station, two instruments

A station moves at midnight on 1 July. All times are UTC. The first location is valid from 1 January up to 1 July. The second is valid from 1 July up to the following 1 January. The two instruments both measure temperature.

| Record | Date and time | Instrument | Value |
| --- | --- | --- | --- |
| 101 | 30 Jun 23:59 | A | 17°C |
| 102 | 1 Jul 00:00 | A | 18°C |
| 103 | 1 Jul 00:00 | B | 19°C |

**1. Assign locations** Place each record at the correct site. How many matches should a historical join return?

<details>
<summary>Check step 1</summary>

Record 101 uses the first location. Records 102 and 103 use the second. The move instant belongs to the new interval. Each reading has exactly one match, so there should be three rows.

</details>

**2. Choose a key** A proposed unique constraint uses station ID and timestamp. Which records conflict? What would identify an individual observation?

<details>
<summary>Check step 2</summary>

Records 102 and 103 have the same station and time. Add the instrument identifier and measured variable if each instrument can report one value per variable at an instant. A stable reading ID can serve as the primary key. A separate uniqueness rule can then express the expected measurement grain.

</details>

**3. Repair a history error** The first location's end was mistakenly recorded as 2 July. How many matches result? What check would catch the error even if nobody had taken readings on 1 July?

<details>
<summary>Check step 3</summary>

The first reading has one match. The two July readings each match both locations, giving five rows. Check every pair of intervals for the same station. They overlap if each begins before the other ends. With half-open intervals, equal endpoints are allowed. Confirm the move date before repairing either record.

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

**Challenge** A station has intervals [2, 14), [4, 6) and [9, 11). Which starts overlap some earlier interval?

- A. Only hour 4
- B. Hours 4 and 9
- C. Hours 2, 4 and 9

<details>
<summary>Answer and reasoning</summary>

**B.** The first interval covers both start times. The short interval that ends at hour six cannot erase that earlier coverage. A running maximum of previous end times catches both overlaps.

- **If you chose A** The second interval ends at six, but the first is still active at nine. Compare with the maximum earlier end.
- **If you chose C** The interval starting at two has no earlier record. Only test against periods that precede the current row.

</details>

## 02 · Geometry and geography

In PostGIS, geometry calculations often use the plane and units of a spatial reference system. Geography represents geodetic coordinates and supports distance calculations in metres over Earth. Choose based on extent, operations, accuracy and cost. A spatial reference identifier (SRID) labels the reference system. Simply changing that identifier does not transform the numbers.

### Choose the surface before the distance

A planar distance between two points in a projected grid uses the units of that grid. On an Earth-wide layer, a geodetic distance follows a model of the curved surface. Different coordinate systems and distance models can give different numbers for the same pair.

A degree of longitude spans about 111 km near the equator and half that near 60° N. A search with a threshold measured in degrees therefore covers different ground distances at different latitudes. A circle in degree coordinates can also be stretched on the ground.

In PostGIS, a geometry column can store geographic coordinates in degrees. A geography value supports geodetic distance in metres. For geography, ST_DWithin uses a spheroidal calculation by default. A suitable local projection can also support a metre-based geometry search. Check its distortion and intended area.

### Understand what each operation does

ST_SetSRID assigns a coordinate reference identifier to an existing set of numbers. Use it when the source definition is known and the numbers need their correct label. ST_Transform converts coordinates into a different system. Applying a new label to degree coordinates leaves the same numbers in place.

A cast from a suitable geographic geometry to geography lets PostGIS interpret longitude and latitude on an Earth model. A geometry projected in metres first needs conversion to an appropriate geographic system. Keep the source and target definitions clear.

### Test a threshold with known points

A query that returns plausible results can still omit a point near a boundary. Include a centre point, a point clearly inside, a point clearly outside and a boundary case. Compare IDs with an independently calculated result. A threshold expressed in metres deserves a check in metres.

### Search across the map seam

A research vessel lies at 179.9° E on the equator. A buoy lies at 179.9° W at the same latitude. The raw longitude difference has magnitude 359.8°. The shorter separation across the antimeridian is 0.2°, or roughly 22 km on the course sphere.

A database query for buoys within 30 km should consider this point. A prefilter that selects only longitudes greater than 179.5° would drop it before the exact distance test runs. A wrapped search window can use two longitude intervals, one at each end of the coordinate range.

Choose the final test for the distance model you intend to report. In PostGIS a suitable geography column allows a distance in metres. Include a known pair across the seam in the tests. A passing result near Greenwich says little about how the same query behaves in the Pacific.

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

### Three stations near 60° north

The centre is at 10° E, 60° N. Use a local approximation of 55.6 km per degree east and 111.2 km per degree north. The search radius is 800 m. The inputs are geographic positions with longitude first.

| Station | Longitude | Latitude |
| --- | --- | --- |
| A | 10.010° | 60.000° |
| B | 10.000° | 60.010° |
| C | 10.010° | 60.005° |

**1. Estimate the distances** Convert each coordinate difference to metres and use the straight-line formula. Which stations qualify?

<details>
<summary>Check step 1</summary>

A lies about 556 m east. B lies about 1,112 m north. C lies about 556 m east and 556 m north, giving √(556² + 556²) ≈ 786.3 m. A and C qualify. C is close enough to the threshold to merit checking with the actual distance model.

</details>

**2. Diagnose a query** A geometry search uses the number 800 directly on the original degree coordinates. Which stations would it include? Explain the unit error.

<details>
<summary>Check step 2</summary>

The largest coordinate difference here is 0.010° in either axis. All three points lie well inside a planar radius of 800 degrees. The query treats the number as a distance in the geometry's units. A reported result of three would conceal a false match for B.

</details>

**3. Specify a defensible query** The data have verified WGS 84 coordinates and SRID 4326. Describe the geography and projected alternatives. Name one independent test case.

<details>
<summary>Check step 3</summary>

Use ST_DWithin with both values cast to geography and a distance of 800 metres. Alternatively, transform both geometries to a suitable local projected system in metres and apply the same numeric threshold. Test B as an outside point and compare C with an independently computed distance using the selected model.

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

**Challenge** A vessel and buoy lie on the equator at 179.8° E and 179.9° W. Use 111 km per degree. Should the buoy be inside a 40 km search?

- A. Yes, at about 33 km
- B. No, the gap is about 360°
- C. Yes, at about 11 km

<details>
<summary>Answer and reasoning</summary>

**A.** There are 0.2° from the vessel to the seam and 0.1° from the seam to the buoy. The shorter arc is 0.3 × 111 ≈ 33 km. A longitude filter must allow a match on either side of the seam.

- **If you chose B** Subtracting signed longitudes follows the long way around. Draw the two locations on a circle and measure the shorter arc.
- **If you chose C** This measures just one part of the gap. Include the distance from the vessel to the seam as well.

</details>

## 03 · Predicates at the boundary

Spatial predicates turn geometric relationships into true or false values. For a polygon and a single point, ST_Contains excludes a point on the polygon boundary. ST_Covers includes that boundary. ST_Intersects asks whether the objects share any location. Invalid geometry or inconsistent rounding can undermine apparently obvious results.

### Read a polygon as three regions

Take a square and draw a hole inside it. A point can lie in the polygon's interior, on one of its boundaries or in its exterior. The rim of the hole is part of the boundary. A point inside the hole lies in the exterior of the polygon.

For a point, a containment test requires the point to lie in the interior. A coverage test includes the boundary. An intersection test is true if any part of the two geometries is shared. For a single point and a polygon, coverage and intersection therefore agree.

For a line, containment is more subtle. The line must have no part outside the polygon and some part of its interior must meet the polygon interior. A path can end on the boundary and still be contained. A line lying entirely along the boundary is covered and fails the interior condition.

### Turn a predicate into an assignment rule

A district map can have adjacent polygons that share a boundary. If a delivery point lies exactly on the line, two districts can cover it. The spatial result gives the possible matches. The service rule must decide what to do with them.

For an assignment table, retain the candidate districts and the method used to choose one. A priority rule, an explicit review or a separate shared-service category can all be defensible. The database should record which decision was made.

### Test difficult points deliberately

Use an interior point, an outer edge, a corner, an interior hole and a hole boundary. Add a point slightly outside each edge. Include a geometry validity check before running the predicates. Rounding coordinates before a test can move a point onto or away from a boundary.

### Distinguish crossing from touching

A line approaches a rectangular park from the west. It could stop at the fence, run along the fence or continue through the park to the other side. An intersection query finds all three. If the aim is to find roads that pass through the park, those cases deserve different treatment.

For a line and a polygon, ST_Touches can identify shared points where the two interiors do not meet. A line ending on the boundary from outside is an example. A line with part inside and part outside the park can satisfy ST_Crosses. A path entirely inside the park can be contained without crossing it.

Draw the three cases and mark a point in each line’s interior. Add a fourth line that enters through one side and ends inside. It also crosses under this line–polygon test. If the application requires a through route with both ends outside, check the endpoints separately.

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

### A courtyard inside a parcel

The parcel is a square from (0, 0) to (10, 10). It has a square hole from (4, 4) to (6, 6). All coordinates are in metres. The points are candidates for an inventory of features in the parcel.

| Point | East | North |
| --- | --- | --- |
| A | 2 | 5 |
| B | 5 | 5 |
| C | 4 | 5 |
| D | 10 | 10 |
| E | 10.01 | 7 |

**1. Classify the points** Label each point interior, boundary or exterior. Include both rings when locating the boundaries.

<details>
<summary>Check step 1</summary>

A is in the interior. B lies inside the hole and is exterior to the parcel. C sits on the hole's western edge. D sits at the outer corner. Both are on the boundary. E lies just outside the eastern edge.

</details>

**2. Predict query results** List the IDs returned by ST_Contains, ST_Covers and ST_Intersects when the parcel is compared with each point.

<details>
<summary>Check step 2</summary>

ST_Contains returns A. ST_Covers and ST_Intersects return A, C and D. The hole excludes B under all three tests. E also fails all three. These results apply to the stated point comparisons.

</details>

**3. Test coordinate rounding** A program rounds every coordinate to whole metres before testing. Which result changes? What kind of record would help explain that discrepancy?

<details>
<summary>Check step 3</summary>

E becomes (10, 7), on the outer boundary. It now passes coverage and intersection, while containment still excludes it. Keep the original coordinates, measurement precision and transformation rules. A deliberate tolerance policy is easier to audit than silent rounding.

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

**Challenge** A straight road starts outside a park, goes through its interior and ends outside on the other side. Which predicate specifically describes this crossing?

- A. ST_Touches
- B. ST_Contains with the park first
- C. ST_Crosses

<details>
<summary>Answer and reasoning</summary>

**C.** The road has interior points in the park and others outside it. The line crosses the polygon. An intersection test would also be true but would admit additional cases.

- **If you chose A** Here a section of the road’s interior lies in the park’s interior. Touching requires those interiors to be disjoint.
- **If you chose B** A contained road cannot have a portion outside the park. Examine both endpoints before selecting this test.

</details>

## 04 · Spatial joins without double counting

A join can multiply rows when a feature matches several geometries. Decide whether the output represents features, matches or fragments. A left join retains unmatched rows from its left table. After a left join, counting all rows can give an empty district a nonzero count. Count a non-null identifier from the matched side.

### Track the cardinality of a join

A table of schools may have one row per school. A table of zones may have one row per zone. After a spatial join, one result row may represent one school–zone match. A school in an overlap can generate several rows. A matching count measures relationships.

Begin by deciding which records must survive. For a list of all zones, put zones on the left and use a left join. For a list of unmatched schools, start from schools instead. An inner join returns matches and leaves unmatched objects out of the result.

A left join can supply a row with missing values on the right. COUNT(*) includes that row. COUNT of a non-null school ID counts only actual matches. A condition on the right-hand table in a later filter can remove the empty row. Put matching conditions in the join when empty zones must remain visible.

### Reproduce the count in SQLite

This query starts with precomputed spatial matches. The values are labels only, so an ordinary SQLite installation can run it. Compare the two count columns for South. Change the join to an inner join and check what disappears.

```sql
WITH zones(zone) AS (
  VALUES ('North'), ('South'), ('West')
), matches(zone, school) AS (
  VALUES ('North', 1), ('North', 2), ('West', 2)
)
SELECT z.zone, COUNT(*) AS rows_kept, COUNT(m.school) AS schools
FROM zones AS z
LEFT JOIN matches AS m ON m.zone = z.zone
GROUP BY z.zone
ORDER BY z.zone
```

### Check the total at the correct level

Summing counts by zone counts a shared school once per zone. Counting distinct school IDs across all matches counts it once overall. Neither calculation reveals schools outside every zone unless you compare with the original school table.

For a population or area total, first establish a rule for shares. If a school serves two zones, its catchment may cross both even though its building lies inside only one. A point location and the distribution of its users describe different relationships.

### Stop two joins from multiplying a total

One station has two rainfall readings and three maintenance visits. Joining all three tables by station ID gives six combinations. Each reading appears three times. Adding rainfall after that join would triple its total.

Choose the unit of the result before joining. For one row per station, aggregate the readings and visits separately, then join their summaries. For readings of 4 and 6 mm over distinct periods, the rain total is 10 mm. The visit count is three.

The query below includes a station without either kind of record. It should have an unknown rain total and zero recorded visits. Try adding another reading of 4 mm. The total should rise to 14. Summing only distinct values would incorrectly discard the new reading.

```sql
WITH stations(id) AS (VALUES ('A'), ('B')),
  rain(id, mm) AS (VALUES ('A', 4), ('A', 6)),
  visits(id, day) AS (VALUES ('A', 1), ('A', 2), ('A', 5)),
  totals AS (SELECT id, SUM(mm) AS mm FROM rain GROUP BY id),
  counts AS (SELECT id, COUNT(*) AS n FROM visits GROUP BY id)
SELECT s.id, t.mm, COALESCE(c.n, 0) AS visits
FROM stations AS s
LEFT JOIN totals AS t ON t.id = s.id
LEFT JOIN counts AS c ON c.id = s.id
ORDER BY s.id
```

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

### A library inventory

There are three service zones and four libraries. A coverage predicate has already been applied. Each row describes a library and all its zone matches. A dash means no match.

| Library | First match | Second match |
| --- | --- | --- |
| L1 | North | — |
| L2 | North | West |
| L3 | West | — |
| L4 | — | — |

**1. Audit the match table** Count successful matches and distinct matched libraries. Which IDs need attention before publishing one location per library?

<details>
<summary>Check step 1</summary>

The successful rows are North–L1, North–L2, West–L2 and West–L3. Four matches represent three distinct libraries. L2 has two candidate zones. L4 has none. The number of successful rows happens to equal the number of libraries.

</details>

**2. Count all zones** Use a left join from North, South and West to the successful matches. Give COUNT(*) and COUNT of the library ID for each zone.

<details>
<summary>Check step 2</summary>

North has two rows and two library IDs. South has one placeholder row and zero IDs. West has two rows and two IDs. The row total is five and the matched-ID total is four. A count of all rows would give South a library it does not have.

</details>

**3. Produce an exclusive summary** Assign shared libraries to West by agreement. Preserve unmatched records in a separate category. Reconcile the output with the inventory.

<details>
<summary>Check step 3</summary>

North receives L1. West receives L2 and L3. South receives none. L4 remains unassigned. The counts 1 + 2 + 0 + 1 recover all four original IDs. Keep the original matches so the effect of changing the assignment rule can be reviewed.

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

**Challenge** A station has four independent measurements and three inspection records. An inner join uses only the station ID. How many rows does it produce for that station?

- A. 7
- B. 12
- C. 4

<details>
<summary>Answer and reasoning</summary>

**B.** Each of the four measurements matches three inspections, giving 4 × 3 = 12 rows. Summing the measurement values after the join would count each measurement three times.

- **If you chose A** This adds the two input counts. A join creates one row per matching pair of records.
- **If you chose C** That would be the number of measurements before the join. Count how many inspection records match each one.

</details>

## 05 · Bounding boxes and spatial indexes

An axis-aligned bounding box stores minimum and maximum coordinates. Two disjoint boxes imply disjoint enclosed geometries. Overlapping boxes only identify candidates. Spatial indexes group bounding boxes to avoid inspecting every feature. An exact geometry predicate then rejects false positives such as a point in the hollow centre of a ring.

### Prove the filter is safe

For a point to lie within a circle of radius r, its horizontal and vertical offsets must each be at most r in absolute value. If either offset exceeds r, the point is outside. That gives a cheap first test using the square that encloses the circle.

Every genuine hit passes the box test. The reverse can fail at a corner. For the second test, add the squared offsets and compare with r². The filter saves work only if it removes candidates cheaply enough. Its correctness depends on preserving all possible matches.

Consider an arbitrary polygon. The smallest axis-aligned box enclosing it is defined by the extrema of its coordinates. Disjoint boxes rule out intersection. Overlap between boxes still leaves the actual shapes to check. Narrow diagonal features can have large boxes with a lot of empty space.

### Separate an index from a predicate

A simple program can test every box in a file. An index organises boxes so that a query can skip whole groups. A parent box encloses its children. If it is disjoint from the search window, none of its descendants can match.

The result should be the same with and without a correct index. Test exact identifiers, including boundary cases and empty results. Then investigate performance with a representative dataset and query plan. A highly selective filter may help, while a query covering almost everything may still require a large scan.

### Reproduce the two tests

The SQLite query below applies both predicates to four points on a metre grid. The search centre is (0, 0) and the radius is five metres. Predict the candidates and matches before running it.

```sql
WITH stations(id, x, y) AS (
  VALUES ('A', 3, 4), ('B', 5, 5), ('C', -6, 0), ('D', 0, 0)
)
SELECT id, x*x + y*y <= 25 AS exact_hit
FROM stations
WHERE x BETWEEN -5 AND 5 AND y BETWEEN -5 AND 5
ORDER BY id
```

### Compare a tall tree with overlapping boxes

An R-tree groups nearby objects inside rectangular bounds. A query visits a group if its box could contain a match. Unlike a grid of disjoint tiles, two group boxes can overlap. A point inside their overlap may require both branches to be searched.

Imagine two groups with 80 and 20 records. The first encloses the left half of a study area and the second encloses the right half. A small search entirely inside the right half can skip the larger group. If a long diagonal feature stretches the first box across both halves, the same search must inspect both boxes.

An index saves work when it can discard enough candidates. Compare the number of boxes examined, the number of exact tests and the elapsed time on similar runs. Use a range of query sizes. A fast result for one small window gives little evidence about a city-wide query.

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

### Test a search at its limits

Use the four points from the query. The centre is the origin. Both the box and the circle include their boundaries. Keep the station IDs attached to every result.

| ID | East | North |
| --- | --- | --- |
| A | 3 m | 4 m |
| B | 5 m | 5 m |
| C | −6 m | 0 m |
| D | 0 m | 0 m |

**1. Filter the points** List the candidates and exact matches for radius five. Which point is a false positive of the first stage?

<details>
<summary>Check step 1</summary>

A, B and D pass the box test. Their squared distances are 25, 50 and zero. A and D pass the exact test. B is in a corner of the square and fails the circle test. C lies beyond the western edge of the box.

</details>

**2. Check two boundary cases** Repeat with radius zero. Then return to radius five and use a strict comparison only for the exact distance.

<details>
<summary>Check step 2</summary>

At radius zero the box and circle both select D alone. With radius five and a strict circle, A drops out because its squared distance equals 25. D remains. An inclusive search that used this strict test would lose a real match.

</details>

**3. Audit a false shortcut** A developer returns B and D instead of A and D. Both outputs have two IDs. Show how to detect the error without relying on counts.

<details>
<summary>Check step 3</summary>

Subtract the result set from the independently computed set. The missing ID is A. Subtract the expected set from the result to find the extra ID B. A count comparison would pass both sets. Check the actual identities and whether each appears only once.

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

**Challenge** A point lies inside two overlapping group boxes in an R-tree. You want every polygon covering the point. Which branches should remain in the search?

- A. Only the group with fewer records
- B. Only the group whose centre lies closer to the point
- C. Both groups

<details>
<summary>Answer and reasoning</summary>

**C.** Each box could contain a polygon covering the point. Keep both branches and apply the exact test to the resulting candidates. The boxes alone do not guarantee any matches.

- **If you chose A** The smaller group might cost less to scan. The other group’s box still allows possible matches.
- **If you chose B** A group’s centre does not constrain how close an enclosed polygon can come to the search point.

</details>

## 06 · Quadtrees and map tiles

A quadtree recursively divides a square into four children. An ideal pyramid starts with one tile at zoom zero. At zoom z it has 2 to the power z columns and the same number of rows, both numbered from zero. A full level therefore contains 4 to the power z tiles. Real systems can omit empty tiles and use different matrix definitions. Always document the tile origin and projection.

### Divide a square recursively

A quadtree gives each square four children. At every split the child occupies half the parent's width and half its height. Start from one root. After three splits a cell covers one eighth of the original width and one sixty-fourth of the area.

An ideal map pyramid stores every square at each level. A spatial index may split only crowded squares. That adaptive tree saves space where features are sparse. A map viewer may fetch only the tiles visible in its current window.

In the convention here, x increases rightwards and y downwards. A tile with indices (x, y) has children at (2x, 2y), (2x + 1, 2y), (2x, 2y + 1) and (2x + 1, 2y + 1). The parent is found by halving both indices and rounding down.

### Find the tile containing a point

Normalise each coordinate to a fraction of the original square's width or height. For level z, multiply the fraction by 2 raised to z and round down. The result is a zero-based index. With a half-open convention, an internal boundary belongs to the tile on its right or below it.

Check the outer boundary first. A normalised value of one gives an index equal to the number of columns, which lies outside the grid. A wrapping world map may use a separate rule for longitude. Do not silently wrap both axes.

### Calculate the storage growth

For a complete level, square the number of columns. The short program accumulates the counts from level zero. Change the final level and compare the number of new tiles with the whole earlier pyramid.

```js
let total = 0
for (let z = 0; z <= 4; z++) {
  const across = 2 ** z
  const count = across ** 2
  total += count
  console.log(z, count, total)
}
```

### Repair a tile row that appears upside down

Two map services divide the same square into eight rows. The first numbers them from the top, as in an XYZ tile grid. The second numbers them from the bottom. Both use zero-based indices and the same left-to-right column numbering. A request for row two will reach different parts of the map.

The top row is zero in the first scheme and seven in the second. The bottom row is seven in the first and zero in the second. Their row numbers always add to seven. At zoom z the equivalent row is 2 raised to z, minus one, minus the supplied row.

Check the result by converting back. A conversion that misses the subtraction of one sends the first row outside the valid range. A shoreline that appears in the opposite part of a map can be a useful clue. Verify the projection and grid dimensions as well as row order.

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

### A map of a square campus

A fictional campus covers a square 800 m on each side. The origin is the upper-left corner. Coordinates measure metres east and down. A point is 500 m east and 300 m down. Use half-open tiles and an ideal full pyramid.

| Level | Tiles across | Tile width |
| --- | --- | --- |
| 0 | 1 | 800 m |
| 1 | 2 | 400 m |
| 2 | 4 | 200 m |
| 3 | 8 | 100 m |

**1. Trace the tile address** Find the indices for the point at every level. Explain what happens at level three when both coordinates are on tile edges.

<details>
<summary>Check step 1</summary>

The addresses are (0, 0), (1, 0), (2, 1) and (5, 3). At level three, 500 ÷ 100 and 300 ÷ 100 are exact integers. The point is the upper-left corner of tile (5, 3). The half-open rule assigns it once.

</details>

**2. Check the hierarchy** List the four children of its level-two tile. Does the computed level-three address belong to that group?

<details>
<summary>Check step 2</summary>

The children of (2, 1) are (4, 2), (5, 2), (4, 3) and (5, 3). The last contains the point. Halving its indices and rounding down recovers (2, 1).

</details>

**3. Budget a new level** Count all tiles from level zero to three. Then add level four. If each tile occupies 20 kB, how much storage does the added level require?

<details>
<summary>Check step 3</summary>

Levels zero through three contain 1 + 4 + 16 + 64 = 85 tiles. Level four adds 256, bringing the total to 341. At 20 kB each, the additional level occupies 5,120 kB. Real compressed sizes vary with content.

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

**Challenge** At zoom 4, a tile has column 6 and row 3 counted from the top. The matching grid counts rows from the bottom and uses the same column convention. What address should it receive?

- A. (6, 13)
- B. (9, 12)
- C. (6, 12)

<details>
<summary>Answer and reasoning</summary>

**C.** At zoom 4 there are 16 rows numbered from 0 to 15. The reversed index is 15 − 3 = 12. The column remains 6.

- **If you chose A** There are 16 rows. The highest valid index is 15. Use that index as the sum of the two row numbers.
- **If you chose B** The row conversion is correct. Both services count columns from the same side, so keep the original column.

</details>

## 07 · Nearest neighbours at scale

A nearest-neighbour query needs a distance definition, a candidate search and a tie rule. A bounding box supplies a lower bound for planar distance to any object inside it. Search promising boxes first. Once a box’s lower bound exceeds the best exact distance, its contents cannot improve the answer. A strict comparison preserves equal-distance candidates.

### Establish a lower bound

Imagine a query point outside a box. The closest point on the box is found by clamping each coordinate to its permitted interval. A coordinate already within the interval stays unchanged. An outside coordinate moves to the nearer endpoint.

For a box from (4, 2) to (7, 6) and a query at (1, 4), the closest point is (4, 4). The horizontal gap is three and the vertical gap is zero. Every object enclosed by the box is at least three units away. The closest object might be much farther away.

This is a lower bound on a planar distance. A distance computed in geographic degrees cannot automatically bound a geodetic distance in metres. Use a bound that matches the metric of the exact test.

### Search boxes in promising order

Put the available boxes in a priority queue ordered by lower bound. Inspect the most promising one first. An internal box supplies smaller boxes to inspect. A leaf supplies actual objects whose distances can be measured.

Keep the best exact distance found so far. If the next lower bound is greater than that distance, all remaining boxes can be skipped. When every tied nearest object must be returned, a box at exactly the current best distance still deserves inspection.

For the nearest k objects, keep the best k candidates and use the farthest of those as the cutoff. Until you have k objects, a smaller cutoff could discard a needed result. An empty dataset needs an explicit no-match response.

### Compute a box distance in JavaScript

This example uses the box above. Try a point inside the box, then move it outside both coordinate ranges. A zero lower bound only says that the query is inside the box.

```js
const gap = (value, low, high) =>
  Math.max(low - value, 0, value - high)
const dx = gap(1, 4, 7)
const dy = gap(4, 2, 6)
console.log(Math.hypot(dx, dy))
```

### Decide what the third nearest means

A station search produces exact distances of 2, 4, 4 and 4 km. A request for the nearest three stations could return three records or four. The difference depends on whether the application needs exactly three records or everyone tied at the cutoff.

For a fixed count, sort by distance and then by a stable station ID. For all ties, find the third distance and include every record at or below it. In a box search you must still consider a lower bound equal to the cutoff when looking for all ties. A new station at that distance could also have a smaller ID.

A radius search asks a different question. With a limit of three kilometres, only the first station qualifies. A request for three nearest stations can reach much farther than that. Specify the distance model and the tie policy with the result.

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

### A nearest station search

The query lies at (0, 0). All coordinates are in kilometres. Three boxes contain one station each. The second column gives the lower-left corner and the third the upper-right corner. Use Euclidean distance.

| Box | Lower left | Upper right | Station |
| --- | --- | --- | --- |
| A | (0, 2) | (4, 5) | (3, 4) |
| B | (3, 4) | (7, 6) | (3, 4) |
| C | (6, 0) | (8, 3) | (6, 0) |

**1. Order the boxes** Compute the lower bounds and list the search order. Why is the first bound smaller than the first station's actual distance?

<details>
<summary>Check step 1</summary>

The nearest corners or edge points are (0, 2), (3, 4) and (6, 0). The bounds are 2, 5 and 6 km. Inspect A first. Its station is √(3² + 4²) = 5 km away. The closest point of the box is unoccupied.

</details>

**2. Keep every tie** Decide which remaining boxes to inspect. Two station records at the same location have distinct IDs. What result should the search return?

<details>
<summary>Check step 2</summary>

The best exact distance after A is five. B has a lower bound of five, so it can tie. Its station also lies five kilometres away. Return both IDs. C has a bound of six and can be skipped. A stop rule using equality would miss B.

</details>

**3. Change the request** The planner asks for three stations instead of all nearest ties. Can the same pruning rule discard C? How should the returned list be ordered?

<details>
<summary>Check step 3</summary>

C must be inspected because there are only two known stations so far. Its distance is six. The result contains both five-kilometre records and then C. Use a stable secondary key such as station ID for equal distances. Check separately whether the service needs distinct stations or distinct physical locations.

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

**Challenge** Five stations lie at 1, 2, 2, 2 and 5 km. A request asks for the two nearest stations including every tie at the second distance. How many should the query return?

- A. Two
- B. Four
- C. Three

<details>
<summary>Answer and reasoning</summary>

**B.** The second distance is 2 km. The first station and all three at two kilometres qualify. The last station falls outside the cutoff.

- **If you chose A** This would enforce a fixed count. Check whether other records have the same distance as the second one.
- **If you chose C** There are three stations tied at the second distance. Include the closer station as well.

</details>

## 08 · Testing an import pipeline

A reliable geographic import records source version, units and coordinate reference before transformation. Validate identifiers, geometry type, coordinate range, bounds, duplicates and missing attributes separately. Keep rejected records with reasons. An idempotent load has the same final effect when replayed with the same input.

### Preserve the source before transforming it

Start with a staging table. Give every raw row a source file, version and line number. Keep the original coordinate strings and identifiers. A failed conversion should produce a reason that points back to the original input.

Check required fields and data types first. Then check coordinate ranges, geometry type, expected extent and reference system. A point can pass every global range test and still lie on the wrong continent. A map of a few known control locations is useful alongside automated tests.

A missing field and a value of zero have different meanings. If the import quietly replaces the missing value with zero, a downstream average can change. Keep missingness visible in both the staging and published tables.

### Decide how to handle duplicates

An exact repeat of the same ID and values may be a duplicate delivery. A repeated ID with a new position could be a correction, a relocation or an error. A rule that always keeps the last row makes the result depend on file order. Define which source versions are allowed to replace earlier records.

An import can be safe to retry if each accepted record has a stable key and a well-defined update policy. Run the import in a transaction where possible. Check row counts and data before committing. A failed validation should leave the previously published version available.

### Compare the actual sets

A replay test should check the IDs and values in both directions. Compare the old and new results using a set difference or a keyed join. A second test can permute the input order. If the source semantics are independent of order, the accepted output should be independent too.

Keep a rejection log and reconcile the totals. Count accepted records, exact duplicates and distinct reasons for rejection. If a row has several problems, specify whether the counts describe rows or reasons.

### Rehearse a failed import

A batch changes a station position and adds a reading. If only the position change reaches the published tables, later queries can mix two versions. A transaction lets you apply related changes together. Test the failure path by deliberately rejecting a batch in a disposable database.

This SQLite example creates its own in-memory table of demonstration coordinates. It begins with two stations. Inside a transaction it moves A and inserts C. A simulated validation failure leads to a rollback. The final query should still find the original A and B.

Run the demonstration in a fresh SQLite session. Replace ROLLBACK with COMMIT and compare the results. In production a validation routine must make that choice based on the entire batch, including checks on units and references.

```sql
CREATE TEMP TABLE demo(id TEXT PRIMARY KEY, x_m REAL);
INSERT INTO demo VALUES ('A', 10), ('B', 20);
BEGIN;
UPDATE demo SET x_m = 15 WHERE id = 'A';
INSERT INTO demo VALUES ('C', 30);
ROLLBACK;
SELECT id, x_m FROM demo ORDER BY id
```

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

### A station import with a missing label

A fictional survey accepts longitude from 19° to 21° E and latitude from 49° to 51° N, inclusive. The file promises longitude first. In this exercise, retain one copy of each exact repeat, reject missing coordinates and flag out-of-area records for review.

| Row | Station | Longitude | Latitude |
| --- | --- | --- | --- |
| 1 | P | 20.0 | 50.0 |
| 2 | Q | 50.5 | 20.5 |
| 3 | P | 20.0 | 50.0 |
| 4 | R | 21.0 | 49.0 |
| 5 | S | — | 50.0 |

**1. Classify each row** Which rows pass the stated checks? Which record passes global ranges but fails the study extent? How many distinct stations can be loaded?

<details>
<summary>Check step 1</summary>

Rows 1 and 4 are valid. R lies exactly on the inclusive boundary. Row 2 has legal global coordinates but falls outside the study. Row 3 repeats P exactly. Row 5 lacks longitude. The load contains two distinct stations, P and R.

</details>

**2. Investigate a repair** Reversing Q's coordinates would place it inside the extent. Should the import swap them automatically? Give one independent check.

<details>
<summary>Check step 2</summary>

The reversed pair would be (20.5, 50.5). That is consistent with the extent and does not prove the intended location. Inspect the source schema and the original station record. An independently surveyed position could confirm the correction. Keep Q flagged until the evidence supports it.

</details>

**3. Test a replay** A second run ends with two records, P and Q. Both have valid locations. Does the count establish idempotence? What evidence would you compare?

<details>
<summary>Check step 3</summary>

The second run has lost R and introduced Q. Equal counts hide both changes. Compare the two ID sets, coordinates and attributes, then inspect the rejection log. Under the specified rule and unchanged input, the result should still be exactly P and R.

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

**Challenge** A transaction updates one station and inserts a second. A later check rejects the batch, and the program rolls back the transaction. What should a fresh query find?

- A. The updated position and the new record
- B. The updated position without the new record
- C. The original position and no new record

<details>
<summary>Answer and reasoning</summary>

**C.** The rollback undoes the update and the insert. This assumes both changes use the same transaction and neither was committed separately.

- **If you chose A** Those are the tentative changes inside the transaction. Check whether the program committed them.
- **If you chose B** Both writes belong to the same transaction. Rolling it back reverses both.

</details>
