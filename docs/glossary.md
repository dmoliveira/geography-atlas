# TerraLab glossary

Each term leads to a lesson. Cover the heading, read the definition and try to name the idea before checking the example. The [interactive glossary](https://dmoliveira.github.io/geography-atlas/#/glossary) has a search field and five-question practice rounds.

## [A* search](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-05)

A route-finding method that prioritises the cost already incurred plus an estimate of the remaining cost.

**Example** With an estimate of zero everywhere, the priority becomes the travelled cost alone. With a suitable bound the search can focus on the destination.

## [Accessibility](https://dmoliveira.github.io/geography-atlas/#/lesson/people-05)

How easily people can reach an opportunity given routes, time, cost and other barriers.

**Example** A clinic just across the river may require a long walk to the nearest usable crossing.

## [Active sensor](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-01)

An instrument that emits energy and measures what returns from a target.

**Example** Radar can illuminate the surface with microwaves and measure the return after dark.

## [Albedo](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-03)

The fraction of incoming sunlight reflected by a surface.

**Example** A roof reflecting 65% of the incoming sunlight has a value of 0.65.

## [Aspect](https://dmoliveira.github.io/geography-atlas/#/lesson/terrain-03)

The compass direction a slope faces, normally the direction of steepest descent. Flat ground has no unique value.

**Example** A hillside can face east even when a rotating camera places that direction on the left of the screen.

## [Baseline](https://dmoliveira.github.io/geography-atlas/#/lesson/design-01)

A reference case against which a proposed change is compared.

**Example** Evaluate keeping the existing campus service point alongside the proposed new sites.

## [Bearing](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-03)

A direction measured as a clockwise angle from a stated north reference.

**Example** On a grid, 90° points east, 180° points south and 270° points west.

## [Bounding box](https://dmoliveira.github.io/geography-atlas/#/lesson/databases-05)

A rectangle aligned with the coordinate axes that encloses a geometry and allows quick rejection of impossible matches.

**Example** A point near a corner of the square around a circle can still lie outside the circle.

## [Break-even point](https://dmoliveira.github.io/geography-atlas/#/lesson/design-05)

The input value at which two alternatives give the same result under a stated rule.

**Example** Hall A and Hall B both score 0.675 when access carries 62.5% of the weight.

## [Buffer](https://dmoliveira.github.io/geography-atlas/#/lesson/gis-05)

An area containing locations within a specified distance of a feature under a chosen distance rule.

**Example** Around a single sensor on a flat metre grid, a 250 m threshold gives a circle and its interior.

## [Cell size](https://dmoliveira.github.io/geography-atlas/#/lesson/gis-03)

The ground width and height represented by one element of a raster grid.

**Example** A 10 m square covers 100 m². Doubling its width and height gives four times the area.

## [Change detection](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-08)

Comparing observations of the same locations over time to identify differences beyond measurement or alignment effects.

**Example** Check that two images line up and have similar tides before reporting a shift in a shoreline.

## [Check point](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-08)

An independently located mark kept out of a fitted transformation and used to assess the result.

**Example** Fit a historical map with six surveyed marks. At two other marks, compare predicted and surveyed positions.

## [Climate normal](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-01)

A typical value for a weather variable calculated over a defined reference period, commonly 30 years.

**Example** A January average for 1991–2020 helps put an individual January in context.

## [Contour interval](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-05)

The vertical difference between successive lines of equal elevation on a map.

**Example** Between lines marked 100 and 200 m there are four 25 m steps, even if the ground is very steep.

## [Coordinate epoch](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-02)

The date to which a position in a time-dependent reference frame applies.

**Example** A mark moving 35 mm per year shifts 0.42 m in twelve years. Comparing positions requires both dates.

## [Coordinate reference system (CRS)](https://dmoliveira.github.io/geography-atlas/#/lesson/gis-04)

The conventions and reference information that give a set of coordinates a location on Earth.

**Example** Before combining two layers, check axes, units, datum and any projection. Similar-looking numbers can describe different places.

## [Coriolis effect](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-04)

An apparent deflection of moving objects when viewed from a rotating frame such as Earth.

**Example** Horizontal air motion tends to turn right in the Northern Hemisphere and left in the Southern Hemisphere.

## [D8 flow direction](https://dmoliveira.github.io/geography-atlas/#/lesson/terrain-04)

A routing rule that sends water from each grid cell to the neighbour with the greatest downhill drop per unit distance among eight candidates.

**Example** A diagonal step covers about 70.71 m on a 50 m grid. Divide by that longer run before comparing with an edge step.

## [Denominator](https://dmoliveira.github.io/geography-atlas/#/lesson/people-07)

The quantity used as the base of a fraction or rate. It defines the group or total being compared.

**Example** For 80 unserved households out of 320 in Lake, dividing 80 by 320 gives 25%.

## [Depression](https://dmoliveira.github.io/geography-atlas/#/lesson/terrain-06)

A low area enclosed by higher ground. Water may collect until it reaches a spill point or is lost by another process.

**Example** A cell with no lower neighbour can also be part of a flat. Inspect neighbouring heights before assuming there is a closed basin.

## [Dijkstra’s algorithm](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-03)

A shortest-path method for non-negative edge costs. Repeatedly settle a vertex with the smallest tentative distance and update its neighbours.

**Example** A first reaches B at cost 5. Visiting C improves B to 3 before B becomes final.

## [Distance lower bound](https://dmoliveira.github.io/geography-atlas/#/lesson/databases-07)

A value that cannot exceed the true distance to the closest possible candidate within a region.

**Example** If the best known result is 3 km away and every point in a box is at least 6 km away, that box can be skipped.

## [Distributional impact](https://dmoliveira.github.io/geography-atlas/#/lesson/design-07)

How benefits and costs are shared between people, places or groups.

**Example** A plan that saves commuters time overall can still lengthen the journey for residents on one bank.

## [Drainage divide](https://dmoliveira.github.io/geography-atlas/#/lesson/land-03)

A boundary separating areas that send runoff towards different outlets.

**Example** Two neighbouring cells on a ridge may feed different rivers, even when the rivers meet farther downstream.

## [Easting](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-05)

A planar coordinate that increases towards grid east from a defined origin.

**Example** A 40 m westward move from (500, 200) leaves the first coordinate at 460 m.

## [Edge cost](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-02)

The quantity added to a route when one connection is used. It may measure distance, time or another consistently defined expense.

**Example** A five-minute road and a two-minute road take seven minutes in sequence before any additional waiting.

## [Elevation model](https://dmoliveira.github.io/geography-atlas/#/lesson/terrain-01)

A digital representation of heights relative to a stated vertical reference. Its meaning depends on which surface the samples describe.

**Example** A bare-ground grid can omit a rooftop that blocks a view. A surface including buildings answers a different question.

## [Exposure](https://dmoliveira.github.io/geography-atlas/#/lesson/land-08)

The presence of people, buildings or other assets in places where a hazardous event could affect them.

**Example** Counting homes in a modelled flood footprint answers a different question from measuring the depth of flooding.

## [Extent check](https://dmoliveira.github.io/geography-atlas/#/lesson/databases-08)

Testing whether coordinates fall inside the expected geographic window for a particular dataset.

**Example** Swapping longitude and latitude for an Andes event may pass world limits but place it far outside northern Chile and its neighbours.

## [Flow accumulation](https://dmoliveira.github.io/geography-atlas/#/lesson/terrain-05)

The amount contributed at a point by the cells whose downstream paths reach it. The counting convention must be stated.

**Example** Our model includes the selected cell. Three contributing 50 m squares represent 0.75 hectares.

## [Functional region](https://dmoliveira.github.io/geography-atlas/#/lesson/people-03)

An area defined by links such as commuting, trade or the use of a shared service.

**Example** A library can draw visitors from both sides of a municipal boundary.

## [Geodesic](https://dmoliveira.github.io/geography-atlas/#/lesson/databases-02)

A locally straight path on a curved surface. For distance calculations we usually want the shortest such connection between two positions.

**Example** On a sphere, the shorter arc of a great circle joins two non-antipodal points by the shortest route.

## [Geographic field](https://dmoliveira.github.io/geography-atlas/#/lesson/gis-01)

A quantity defined over space, such as elevation or temperature, that can be sampled at locations.

**Example** A terrain grid records heights at regularly spaced positions. The surface between those positions has to be estimated.

## [Geoid](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-04)

A surface of equal gravity potential used as a height reference, approximating global mean sea level extended beneath land.

**Example** With ellipsoidal height 73 m and reference separation −15 m, the approximate orthometric height is 88 m.

## [GeoJSON](https://dmoliveira.github.io/geography-atlas/#/lesson/gis-08)

A text format for exchanging geographic features, their geometry and associated properties using JSON.

**Example** A point at 145° E and 36° S uses the position [145, -36], with longitude first.

## [Glacial trough](https://dmoliveira.github.io/geography-atlas/#/lesson/land-05)

A valley widened and deepened by moving ice, often with a broad floor and steep sides.

**Example** A small stream crossing a wide U-shaped valley invites a search for other evidence of former ice.

## [Grade](https://dmoliveira.github.io/geography-atlas/#/lesson/terrain-02)

Vertical change divided by horizontal distance, often expressed as a percentage. State whether uphill or downhill counts as positive.

**Example** A descent of 28 m over a horizontal run of 50 m gives a downhill value of 56%.

## [Graph](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-01)

A model of objects as vertices and connections as edges. The drawing can change while the connections stay the same.

**Example** In the route planner, six settlements have eight two-way links when both crossings are open.

## [Graph bridge](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-07)

An edge whose removal increases the number of connected components in an undirected network.

**Example** A physical river crossing may have an alternative. Remove that alternative and the remaining crossing can become essential.

## [Great circle](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-08)

A circle on a sphere whose plane passes through the centre. Its shorter arc gives the shortest surface route between two distinct points that are not opposites.

**Example** The equator qualifies. A parallel at 60° N lies in a plane that misses the centre.

## [Hard constraint](https://dmoliveira.github.io/geography-atlas/#/lesson/design-02)

A condition every eligible solution must satisfy, regardless of performance on other criteria.

**Example** If a building lacks a required entrance, a high score for travel time cannot make it eligible under that rule.

## [Inverse distance weighting](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-05)

Estimating a value from nearby samples by giving more influence to closer ones according to a chosen power of distance.

**Example** Two stations at the same distance contribute equally if there are no other differences in their weights.

## [Land use](https://dmoliveira.github.io/geography-atlas/#/lesson/people-04)

The purpose or activity associated with a place, such as housing, retail or farming.

**Example** A warehouse converted into flats can keep the same roof and footprint while its function changes.

## [Latitude](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-02)

An angle measured north or south of the equator. Its magnitude ranges from 0° to 90°.

**Example** A position at 12° S has a signed value of −12°. Longitude is still needed to locate a point.

## [Least-cost path](https://dmoliveira.github.io/geography-atlas/#/lesson/terrain-08)

A route whose accumulated cost is the smallest among the allowed paths under a chosen movement model.

**Example** A longer route across easy ground can require less effort than a short climb up a steep slope.

## [Legend](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-01)

A key that explains the symbols and colours on a map.

**Example** In the campus sketch, a dotted grey line is a fence and a green line is a path.

## [Line of sight](https://dmoliveira.github.io/geography-atlas/#/lesson/terrain-07)

A straight connection between an observer and a target tested for obstructions between them.

**Example** In terrain row 11, raising both ends by 234 m leaves about 0.96 m of clearance above the controlling sample.

## [Longitude](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-07)

An angle measured east or west of a reference meridian, normally Greenwich.

**Example** Moving east from 179° E to 179° W crosses 180° in just two degrees.

## [Longshore drift](https://dmoliveira.github.io/geography-atlas/#/lesson/land-07)

The net movement of sediment along a coast driven by waves and associated currents.

**Example** A barrier across an eastward sand flow may cause sand to collect on its western side.

## [Map projection](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-06)

A rule for drawing the curved surface of Earth on a flat plane. Every such rule distorts some property.

**Example** Equal Earth preserves relative area. Mercator enlarges high-latitude regions on the page.

## [Map scale](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-04)

The relationship between a length on the map and the distance it represents on the ground.

**Example** At 1 in 50,000, one centimetre stands for 50,000 cm, or 500 m.

## [Mask](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-06)

A flag or layer that identifies which observations to include or exclude from a calculation.

**Example** Cloud over a field can make a reading unusable. Keep that status separate from a valid reading of zero.

## [Misclosure](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-06)

The difference between the computed end of a survey traverse and its known or required endpoint.

**Example** Returning one metre east of a loop’s starting mark gives a one-metre gap.

## [Mixed pixel](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-05)

An image cell containing a signal from more than one surface type.

**Example** A cell crossing a field boundary may combine soil and foliage. Its index can differ from the average of the two separate indices.

## [Modifiable areal unit problem](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-06)

A change in the apparent pattern or relationship when the same observations are grouped into different geographic units.

**Example** Shift the boundary between two longitude strips in the Andes and the median depths change even though no earthquake moves.

## [Moran’s I](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-04)

A statistic comparing values with those of their neighbours using deviations from the overall mean and a specified set of links.

**Example** On the lab grid with edge neighbours, the split pattern scores 0.8 and the checkerboard scores −1. Both have mean 0.5.

## [NDVI](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-04)

The normalised difference vegetation index. Subtract red reflectance from near-infrared reflectance, then divide by their sum if it is nonzero.

**Example** Near infrared of 0.6 and red of 0.2 give (0.6 − 0.2) ÷ 0.8 = 0.5.

## [Net migration](https://dmoliveira.github.io/geography-atlas/#/lesson/people-02)

The number arriving in an area minus the number leaving it over the same period.

**Example** With 300 arrivals and 320 departures, the balance is −20 people. The two flows together total 620.

## [Normalisation](https://dmoliveira.github.io/geography-atlas/#/lesson/design-03)

Transforming measurements to comparable scales with a stated direction of preference.

**Example** If ten minutes scores 1 and thirty minutes scores 0, a linear rule gives twenty minutes a score of 0.5.

## [Overlay](https://dmoliveira.github.io/geography-atlas/#/lesson/gis-06)

Combining spatial layers to identify places satisfying a rule based on their locations or shapes.

**Example** The intersection of two sensor footprints identifies the area covered by both.

## [Point bar](https://dmoliveira.github.io/geography-atlas/#/lesson/land-04)

A deposit of sand or gravel on the inside of a river bend.

**Example** As a bend migrates, sediment can collect on the inner bank while the outer bank retreats.

## [Population density](https://dmoliveira.github.io/geography-atlas/#/lesson/people-01)

The number of people per unit of area, with the population definition and boundary stated.

**Example** A district of 600 residents on 3 km² averages 200 people per km². They may all live on one street.

## [Primary key](https://dmoliveira.github.io/geography-atlas/#/lesson/databases-01)

A field or combination of fields that uniquely identifies a row in a table and cannot be null.

**Example** A stop ID can identify a ferry stop even if the operator changes its name. Each arrival needs its own identity.

## [Priority queue](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-04)

A collection that retrieves an item with the highest priority, such as a vertex with the smallest known travel time.

**Example** If B enters with 5 minutes and later improves to 3, a search can discard the old entry when it appears.

## [Pseudorange](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-03)

An apparent distance from a satellite computed from signal travel time, including clock offsets and other effects.

**Example** A timing error of 20 nanoseconds corresponds to about six metres at the speed of light.

## [Quadtree](https://dmoliveira.github.io/geography-atlas/#/lesson/databases-06)

A spatial structure in which a region can be divided into four smaller regions repeatedly.

**Example** A complete two-dimensional tile pyramid contains 1, 4, 16 and 64 tiles in its first four levels.

## [Radiometric resolution](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-02)

The ability to distinguish small differences in recorded signal level, often described by the number of available digital values.

**Example** Eight bits allow 256 codes and twelve bits allow 4,096. Noise can limit the differences actually resolved.

## [Rain shadow](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-06)

A relatively dry area downwind of a mountain barrier, often where descending air warms after losing moisture on the way up.

**Example** In Patagonia, compare precipitation on opposite sides of the Andes during winds from the Pacific.

## [Recall](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-07)

The fraction of actual positives a classifier correctly finds, also called sensitivity.

**Example** Labelling 30 of 40 real water sites as water gives 75%. Precision instead divides hits by all predicted positives.

## [Reference ellipsoid](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-01)

A smooth mathematical surface, slightly flattened at the poles, used to approximate Earth for coordinates and distances.

**Example** A spherical model has a single radius. A more precise survey also specifies the flattening.

## [Reproducibility](https://dmoliveira.github.io/geography-atlas/#/lesson/design-08)

The ability to obtain a consistent result from the same inputs and documented method.

**Example** A decision brief can include the site table, weights, exclusions and tie rule so another student can recover the ranking.

## [Resampling](https://dmoliveira.github.io/geography-atlas/#/lesson/gis-07)

Estimating values for a new grid using the values of an existing one.

**Example** Copying the nearest land-cover class onto a finer grid preserves category labels. It cannot reveal an unmapped footpath.

## [Root mean squared error (RMSE)](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-08)

A measure of prediction error obtained by squaring each residual, averaging the squares and taking the square root.

**Example** Errors of 0, 0, 0 and 8 give a value of 4. Their mean absolute error is only 2.

## [Sediment budget](https://dmoliveira.github.io/geography-atlas/#/lesson/land-06)

An account of the material entering, leaving and accumulating in an area over a stated period.

**Example** If 12 million tonnes arrive and 9 million tonnes leave in one year, storage increases by 3 million tonnes.

## [Solar declination](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-02)

The angle of the Sun north or south of the equatorial plane as seen from Earth’s centre.

**Example** In the sunlight model it is zero at the March equinox and about 23.44° north near the June solstice.

## [Spatial cross-validation](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-07)

Evaluating predictions on geographically separated groups held out of model fitting.

**Example** When the goal is to predict an unmeasured valley, reserve whole valleys and consider a gap around the test area.

## [Spatial join](https://dmoliveira.github.io/geography-atlas/#/lesson/databases-04)

Combining records from two datasets according to where their geometries lie relative to one another.

**Example** A monitoring point inside two service areas contributes two matches. Count distinct point IDs to count unique sites.

## [Spatial lag](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-03)

A weighted combination of neighbouring values, often a local average when the weights sum to one.

**Example** Four equally weighted neighbours with values 0, 1, 1 and 1 produce 0.75.

## [Spatial predicate](https://dmoliveira.github.io/geography-atlas/#/lesson/databases-03)

A true-or-false test of the relationship between geometries. Boundary rules are part of its meaning.

**Example** For a point on a polygon edge, PostGIS ST_Covers is true while ST_Contains is false.

## [Spatial weights](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-02)

Numbers specifying which locations influence one another in an analysis and how strongly.

**Example** In a binary rook grid, edge-sharing cells get weight 1. A cell touching only at a corner gets 0.

## [Spectral signature](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-03)

A pattern of response across wavelengths that helps describe a material or a mixture.

**Example** A leafy surface may reflect much more near infrared than red light. Other observations help verify the material.

## [Stratified sampling](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-01)

Dividing a population into groups and sampling within each group to ensure coverage of different conditions.

**Example** Sample grassland and wetland separately. To estimate an overall area mean, combine the group means with area weights.

## [Subduction](https://dmoliveira.github.io/geography-atlas/#/lesson/land-01)

A process in which one tectonic plate descends beneath another into Earth’s mantle.

**Example** In the Andes exercise, earthquake depths tend to increase eastward from the Pacific. Shallow inland events also occur.

## [Suppression](https://dmoliveira.github.io/geography-atlas/#/lesson/people-08)

Withholding a reported value to reduce the chance of exposing sensitive information.

**Example** Hiding a count may fail if a visible percentage and total allow a reader to calculate it exactly.

## [Systematic error](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-07)

A consistent bias or predictable pattern in measurements that repetition alone may leave in place.

**Example** A tape that reads 1% high can make every side of a square too long while the loop still closes.

## [Topology](https://dmoliveira.github.io/geography-atlas/#/lesson/gis-02)

Relationships such as connection, adjacency and containment that describe how spatial features fit together.

**Example** A road drawn over another road could be a junction or an overpass. Only a junction permits a turn there.

## [Transport hub](https://dmoliveira.github.io/geography-atlas/#/lesson/people-06)

A place where routes meet and travellers or goods can transfer between them.

**Example** Rotterdam connects sea and river shipping with roads and railways.

## [Travel-time catchment](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-06)

The set of locations reachable from a starting point within a given time using specified travel rules.

**Example** Eight minutes from A reaches D in seven minutes and leaves one minute for part of another road.

## [Upwelling](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-07)

The rise of deeper water towards the ocean surface.

**Example** Along some coasts, winds drive surface water offshore and colder water rises to replace it.

## [Urban heat island](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-08)

A pattern in which a built-up area is warmer than its less developed surroundings under comparable conditions.

**Example** Compare simultaneous air temperatures at matched heights in a city and its surroundings, then repeat after sunset.

## [Water balance](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-05)

An account linking inflow and outflow to the change in stored water over a period.

**Example** Start with 20 L in a tank, add 50 L and deliver 40 L. With no other losses the tank ends at 30 L.

## [Weathering](https://dmoliveira.github.io/geography-atlas/#/lesson/land-02)

Physical breakdown or chemical alteration of rock in place at or near the surface.

**Example** Rock can fracture where it lies. A river carrying the pieces away is a later transport process.

## [Weighted sum](https://dmoliveira.github.io/geography-atlas/#/lesson/design-04)

A combined score obtained by multiplying each criterion value by its assigned importance and adding the products.

**Example** Access of 0.6 and affordability of 0.8 with weights of 60% and 40% give 0.36 + 0.32 = 0.68.

## [Weighted travel time](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-08)

A total or mean that gives each journey influence according to the demand it represents.

**Example** Five travellers making the same six-minute trip contribute 30 person-minutes to a total.

## [Worst-case criterion](https://dmoliveira.github.io/geography-atlas/#/lesson/design-06)

A decision rule that judges each alternative by its poorest performance across the scenarios being considered.

**Example** If travel time is the cost, compare the longest times for each site and prefer the smaller maximum.
