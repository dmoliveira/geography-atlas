# Geography calculations in JavaScript and SQL

These twelve small ES modules are the calculation code used by [Practice](https://dmoliveira.github.io/geography-atlas/#/practice). Each contains two functions. They have no package dependencies. The exercises use synthetic data.

Pick a question and solve it or reveal its steps. **Download JavaScript** gives you the matching module with an extra line that runs your particular inputs. Run the downloaded file with Node.js, change one value, then predict and verify its effect.

To try a function directly from a clone, use the repository root.

```sh
node --input-type=module -e "import { groundKm } from './examples/maps.mjs'; console.log(groundKm(6, 50000))"
```

This prints `3`. At a scale of 1 in 50,000, a 6 cm route represents 3 km on the ground.

| Module | Try changing |
| --- | --- |
| [Map reading](maps.mjs) | Double the denominator while keeping the printed distance constant. |
| [Landforms](land.mjs) | Find the sediment trapping fraction that makes the balance zero. |
| [Climate](climate.mjs) | Let monthly runoff exceed that month’s rain. Where could water have been stored? |
| [Population](people.mjs) | Keep the change constant while increasing arrivals and departures. |
| [Surveying](survey.mjs) | Compare bearings of 90° and 270°. Check the sign of the eastward offset. |
| [GIS](gis.mjs) | Halve a square cell’s width. How many cells now cover the same area? |
| [Remote sensing](sensing.mjs) | Send two zeros into the index and compare the result with equal positive inputs. |
| [Spatial statistics](patterns.mjs) | Move the target from the midpoint to one of the two stations. |
| [Routing](routing.mjs) | Use a time budget too small to reach the last edge. |
| [Terrain](terrain.mjs) | Find a diagonal drop larger than a straight drop that still loses the slope comparison. |
| [Spatial databases](databases.mjs) | Add one zoom level to a tile pyramid and check its additional storage. |
| [Site selection](design.mjs) | Check the 62.5% break-even example in the site selector. |

## Test a spatial query in SQLite

The [SQL exercise](spatial-search.sql) creates the same 126 fictional points as the [spatial index explorer](https://dmoliveira.github.io/geography-atlas/#/lab/databases). The origin is the top left. East and south are positive in metres. From the repository root, run the file with SQLite. No spatial extension or existing database is required.

```sh
sqlite3 -header -column :memory: < examples/spatial-search.sql
```

Start with the corner and boundary cases. Both include station 0 in the box. Only the second circle includes it. Predict the effect of changing the final circle comparison from `<=` to `<`, then run your edited copy. The `missed` column should reveal the lost boundary match and the lost exact-location match at radius zero.

Add a sixth row to `windows` using your own centre and radius. Replace the final selection with the commented query to inspect station IDs. Compare the set with the CSV’s exact matches. The example checks results. To measure performance, inspect a query plan on a representative indexed dataset.

The [worked checks](../tests/practice.test.ts) include sample answers and edge cases. For larger examples, inspect [Dijkstra’s algorithm and D8 flow](../src/labs/models.ts) and the [map adjacency graph](../src/labs/borders.ts).
