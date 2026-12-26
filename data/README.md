# Climate across cities

Also in this folder · [Beneath the Andes](andes.md) examines 185 USGS earthquake records using a map, a depth section and a boundary experiment.

This workbook follows the same 24 places through three investigations. Take one each year or work through all three with a partner. Record your prediction first. After each run, change one assumption and write down the new claim you can defend.

The interactive versions cover [comparing seasons](https://dmoliveira.github.io/geography-atlas/#/case/seasons), [finding the wettest window](https://dmoliveira.github.io/geography-atlas/#/case/windows) and [modelling roof runoff](https://dmoliveira.github.io/geography-atlas/#/case/water). The code and the data here also work without the site.

## Reproduce the examples

From the repository root, use Node.js 24. No dependencies or internet access are needed for these runs.

```sh
node data/workbook.mjs sao-paulo
node data/workbook.mjs mumbai 3 80 80 120 3000 seasonal
node data/workbook.mjs mumbai 3 80 80 120 3000 even
```

The arguments are the city ID, window length in months, roof area in m², percentage captured, daily demand in litres, tank capacity in litres and precipitation pattern. The last argument affects the tank only. Run `node data/workbook.mjs list` to display available IDs.

## 1 · Read two seasonal cycles

Start with São Paulo and London. Point to each on a world map. Which would you expect to be warmer in January? Sketch both temperature curves before looking up the numbers. Draw horizontal and vertical axes with units. Compare the warmest and coolest months and report the difference in each city.

Now compare Quito and Singapore. Why might places near the same latitude have different temperatures? Find evidence for one explanation outside this dataset. Identify one misleading conclusion you could draw by comparing only the annual averages.

<details>
<summary>Compare your reasoning</summary>

The January means at the sampled locations are 22.25 °C near São Paulo and 4.06 °C near London. The monthly range is 6.65 °C in the former and 13.44 °C in the latter. A near-equatorial location tells us little about elevation. The grid also smooths local relief. Inspect topography and the area of the cell before trying to explain the difference. A monthly average alone cannot identify the temperature on a particular day.

</details>

## 2 · Find a wet season in code

The precipitation values are average **rates**. Multiply each one by that month’s length in a 365-day year. Write a function returning all 12 totals for a window of `k` consecutive months. Include windows beginning in November and December. Decide how to report ties.

First sum every window from scratch. Then slide the window forward by subtracting the departing value and adding the arriving one. Explain why the second algorithm takes linear time in the length of a cycle. How would you handle an unobserved month without turning it into a dry month?

<details>
<summary>Worked check and test cases</summary>

For São Paulo, December, January and February give 183.83 + 239.63 + 196.28 = **619.74 mm**. They cross the boundary of the array. Moving one step drops December and adds March. The 12-month estimate is 1,462 mm.

A one-month window returns the inputs. A 12-month window produces twelve equal totals. Across all starting positions, each input occurs exactly `k` times. Use that identity to check the sum of the outputs. Guard against missing inputs before arithmetic. [Our implementation](methods.mjs) sums integer hundredths to avoid breaking exact ties through rounding.

</details>

## 3 · Design for timing

A fictional campus wants water for an outdoor garden. Compare 80 m² of roof, 80% collection, 120 L of demand per day and a 3,000 L tank at two locations. Begin each January with the tank empty. Compare the seasonal profile with the same annual supply distributed equally per day. Try a larger tank and a lower demand, changing one at a time.

One millimetre over a square metre contributes one litre before collection losses. Each month, add captured inflow to opening storage. Supply up to the monthly demand. Keep what remains up to capacity. Record spills and unmet demand separately.

Check two identities every month.

```text
opening storage + captured inflow = supplied + spill + closing storage
requested volume = supplied + shortfall
```

<details>
<summary>Worked check and interpretation</summary>

Near Mumbai, January’s 1.24 mm produces 79.36 L. Demand is 3,720 L, so the first month has a 3,640.64 L gap. The seasonal run supplies about **57.0%** of the annual demand, spilling 124,893.44 L and leaving 18,820.16 L unmet. Distributing exactly the same annual inflow evenly over 365 days supplies 100% under these assumptions. The timing of arrivals changes the result.

The classroom model treats all precipitation as immediately liquid. It satisfies monthly demand before checking capacity. That can overstate how much water is available between storms. It hides dry spells, snow storage, leaks, contamination, pump limits, uncertainty and variation between years. A site decision would require local time series, operational constraints and appropriate professional review.

</details>

## What to share

Hand a partner a chart with units, the link or command that made it, one checked calculation and one uncertainty. Ask them to change one parameter, find a counterexample and return the changed result. Save both versions with a sentence about what you learned. The [teaching guide](../docs/teaching.md) includes a reusable review sheet.

## Data and attribution

[climate-1991-2020.json](climate-1991-2020.json) is a GeoJSON FeatureCollection of 24 deliberately selected sampling points. The country or territory label and city name help locate a point. They do not identify weather stations or administrative boundaries. Coordinates are longitude, then latitude in decimal degrees. The sample is geographically varied and unsuitable for estimating a global average.

Data come from the [NASA Langley Research Center POWER project](https://power.larc.nasa.gov/), supported by the NASA Earth Science Division. We used the [POWER Climatology API](https://power.larc.nasa.gov/docs/services/api/temporal/climatology/) **v2.10.2** on **2026/12/26**, with MERRA-2, community `AG` and local solar time. Each feature includes the original query URL. See the [source methodology](https://power.larc.nasa.gov/docs/methodology/data/sources_meteorology/), [grid resolution](https://power.larc.nasa.gov/docs/faqs/data/) and [citation guide](https://power.larc.nasa.gov/docs/referencing/).

| Field | Definition |
| --- | --- |
| `temperature_C` | January through December mean air temperature at 2 m, in °C, from `T2M` |
| `precipitation_mm_day` | January through December mean corrected precipitation rate, in mm/day, from `PRECTOTCORR` |
| `source` | Point request for January 1991 through December 2020 |
| `id` | Stable key for workbook commands and share links |

Each [MERRA-2](https://gmao.gsfc.nasa.gov/gmao-products/merra-2/) grid cell covers about 0.5° latitude by 0.625° longitude. Values represent a regional reanalysis that combines observations with a model. The course leaves the monthly rates unchanged. It calculates approximate depths with 28 days every February. Totals can differ from a year-weighted statistic reported by NASA. The chart, timing experiments and engineering assumptions belong to this course. NASA has not reviewed or endorsed them.

To refresh intentionally, run `node scripts/climate-data.mjs`. It fetches points in sequence and writes the snapshot only after checking all responses. Review differences in values, version and period. Update worked answers, credits and checks if the provider changes the data. Routine site builds use the pinned snapshot.
