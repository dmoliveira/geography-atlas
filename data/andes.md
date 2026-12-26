# Reading a plate boundary in the central Andes

[Open the interactive transect](https://dmoliveira.github.io/geography-atlas/#/case/andes) · [Event snapshot](andes-2015-2024.json) · [Calculations](andes.mjs) · [Checks](../tests/andes.test.ts)

An earthquake starts at a point below the surface called the **hypocentre**. The **epicentre** is its position projected onto the surface. If you saw only the epicentres, what evidence about the structure underground would you be missing?

## 1 · Draw before you calculate

Sketch a west-to-east section across the Pacific coast, northern Chile and the Andes. The oceanic Nazca Plate descends eastwards beneath South America. Mark where you would expect shallow and intermediate-depth events. Compare your prediction with the [USGS account of the July 2024 San Pedro de Atacama earthquake](https://earthquake.usgs.gov/earthquakes/eventpage/us7000n05d/executive).

In the viewer, select the same event in the map and section. Both charts place longitude on the horizontal axis. The map’s vertical axis is latitude. The section replaces latitude with reported depth, increasing downwards. The section collapses a five-degree north–south swath, so two points that seem close there may be hundreds of kilometres apart.

<details>
<summary>Check a counterexample</summary>

Look for [event us7000ckx5](https://earthquake.usgs.gov/earthquakes/eventpage/us7000ckx5), 29 November 2020, at 65.0281° W. It is in the eastern strip yet has a reported depth of just 8 km. The overall pattern is compatible with subduction. It does not follow that every event occurs on one surface. The section alone cannot tell us which fault ruptured.

</details>

## 2 · Reproduce the comparison

The default study has three strips, each 2.5° of longitude wide. A shared edge goes into the strip to its east. The outer 65° W boundary is included. Count the events in each strip, sort their depths and find the middle depth. For an even count, average the two middle values. A strip with no observations has no median.

From the repository root with Node.js 24, use the same calculation as the viewer.

```sh
node --input-type=module -e "import {transect} from './data/andes.mjs'; for (const m of [5,6,7]) console.table(transect(m).bands)"
```

| Minimum reported magnitude | West · 72.5°–70° W | Centre · 70°–67.5° W | East · 67.5°–65° W |
| --- | --- | --- | --- |
| 5.0 | 30 events · 28.56 km | 97 events · 108.34 km | 58 events · 189.33 km |
| 6.0 | 2 events · 44 km | 8 events · 113 km | 10 events · 222.5 km |
| 7.0 | No observations | 1 event · 127.291 km | No observations |

For the first western result, ranks 15 and 16 have depths 26.10 and 31.02 km. Their mean is 28.56 km. The digits help reproduce the calculation. They exceed the precision justified for a physical interpretation.

## 3 · Challenge the design

Write an independent calculation that returns each event ID exactly once. Unit-test longitudes −72.5, −70, −67.5 and −65. Change one strip boundary by 0.25° and run the analysis again. Record how many IDs changed groups and how far each median moved. Repeat for events north and south of 22.5° S. State how sensitive your conclusion is to a boundary decision.

<details>
<summary>Check the boundary experiment</summary>

Move the west–centre boundary east to [69.75° W](https://dmoliveira.github.io/geography-atlas/#/case/andes?boundary=-69.75&medians=1). West longitudes are negative in the file, so moving east increases the signed coordinate. The four events from −70° inclusive to −69.75° exclusive move into the western strip. The events themselves stay put.

```sh
node --input-type=module -e "import {transect} from './data/andes.mjs'; console.table(transect(5,-69.75).bands)"
```

The western count rises from 30 to 34 and its median increases by about 5.46 km. The central count falls from 97 to 93 and its median rises by 0.59 km. The east stays unchanged. The order of the three medians survives this test, although the numerical differences depend on where we drew the boundaries.

</details>

The filter uses the catalogue’s reported magnitude. Magnitude types differ, and reported depths can have different reference levels and uncertainties. A narrow time window, limited detection and related events within a sequence all affect the sample. Treat the dots as observations with uncertainty. This exercise cannot estimate future event rates or the safety of any location.

## Source and reproducibility

Data from the **U.S. Geological Survey, ANSS Comprehensive Earthquake Catalog (ComCat)**, accessed 26 December 2026. [Exact CSV query](https://earthquake.usgs.gov/fdsnws/event/1/query?format=csv&starttime=2015-01-01T00:00:00&endtime=2024-12-31T23:59:59.999&minlatitude=-25&maxlatitude=-20&minlongitude=-72.5&maxlongitude=-65&minmagnitude=5&eventtype=earthquake&orderby=time-asc) · [Service documentation](https://earthquake.usgs.gov/fdsnws/event/1/) · [Event terms and uncertainties](https://earthquake.usgs.gov/data/comcat/data-eventterms.php/) · [Depth reference systems](https://www.usgs.gov/faqs/what-reference-datum-used-earthquake-depths) · [USGS credits](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits).

The query covers 2015 through 2024 UTC, 25°–20° S and 72.5°–65° W, earthquake events of reported magnitude 5 or greater. The snapshot contains 185 reviewed events. We retained ID, time, longitude and latitude in decimal degrees, depth and reported depth error in kilometres, magnitude, magnitude type and the contributing location and magnitude source codes. Regional contributors are identified by those codes. The dataset has no place-name strings or images. The map uses generalised Natural Earth outlines. The filters, selection, diagrams and grouping are TerraLab’s work.

To check a fresh export, save the CSV from the exact query as `andes.csv` outside the project and run the converter against it. The catalogue can change when an event is reviewed. Inspect any differences before replacing the teaching snapshot.

```sh
python3 data/prepare-andes.py /path/to/andes.csv > /tmp/andes-review.json
```

The converter reads standard CSV quoting, validates the display range, preserves input precision and sorts by UTC and ID. It stops on an unreviewed, duplicate, incomplete or out-of-bounds record so that future changes can be reviewed explicitly. The website uses the committed copy and makes no live catalogue requests.
