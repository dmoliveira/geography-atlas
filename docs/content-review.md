# Geography content review

This review covers the [12 chapters](course/), the 96 exercises and quick checks, the corresponding projects and the links between lessons and experiments. It records what a student should be able to demonstrate. It also gives reviewers small tests they can repeat without completing the entire course.

## What to try first

| Path | A question to ask | Evidence to look for |
| --- | --- | --- |
| [Maps](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-02) | Can a learner put two points on the same meridian? | Enter −12, −77 and 12, −77 in latitude-first order. Both CSV rows have longitude −77. The arc measures about 2,669 km on the lab sphere. |
| [Physical geography](https://dmoliveira.github.io/geography-atlas/#/case/andes) | Does greater distance inland guarantee a deeper earthquake? | Select **Shallow east**. The eastern event is 8 km deep even though its strip has the greatest median depth. |
| [Weather and climate](https://dmoliveira.github.io/geography-atlas/#/lesson/climate-02) | Does a twelve-hour day guarantee the same noon angle? | At the equator, compare 22 March with 21 June. Daylight stays at twelve hours while the model’s noon angle changes from 90° to about 66.6°. |
| [People and places](https://dmoliveira.github.io/geography-atlas/#/lesson/people-07) | Who gets left out when demand is measured in one way? | A count cutoff of 100 selects Junction and Harbour. A rate cutoff of 15% selects Pines and Lake. Ask which measure fits a decision. |
| [Surveying](https://dmoliveira.github.io/geography-atlas/#/lesson/survey-06) | Does a closed loop prove the bearings are correct? | Rotate all four bearings by 10°. The 100 m square closes but its points move relative to the reference grid. |
| [GIS](https://dmoliveira.github.io/geography-atlas/#/lab/gis?coverage=Overlap&radius=250&cell=100%20m) | Can a grid miss an entire overlap? | Two numbered samples qualify. No 100 m cell centre qualifies. The continuous intersection covers about 2.04 hectares. |
| [Remote sensing](https://dmoliveira.github.io/geography-atlas/#/lab/sensing?classifier=open) | Can a stricter rule make a model worse for one purpose? | Moving from 0.15 to 0.40 removes a false alarm but misses half canopy. Check the precision and recall denominators. |
| [Spatial statistics](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-08) | Can maps have the same error count and different clustering? | Keep four marked cells. Move them from a corner block to four separate corners. With edge neighbours, Moran’s I falls from 0.575 to −0.025. |
| [Routing](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-03) | When is a route final? | Starting at A, B first appears at 5 minutes. Going through C improves it to 3. Watch what happens when B settles. |
| [Terrain](https://dmoliveira.github.io/geography-atlas/#/lab/terrain?profile=open&lift=233) | Can rounding reverse a visibility decision? | Row 11 is blocked by about 0.04 m at a lift of 233 m. Another metre clears the ridge. Decide with the unrounded value. |
| [Databases](https://dmoliveira.github.io/geography-atlas/#/lab/databases) | Can a fast filter lose a valid result? | Compare the two-stage and direct circle tests in the [SQLite exercise](../examples/spatial-search.sql). The first box admits 32 candidates. Exactly 28 match. Compare IDs as well as counts. |
| [Engineering](https://dmoliveira.github.io/geography-atlas/#/lab/design?weight=62.5) | When is naming a single winner misleading? | The two halls tie at 0.675. Give the tie rule, eligibility constraints and input weights alongside the decision. |

## How feedback works

The first session develops the concept in short sections, then asks for a construction, prediction or calculation. **Compare your approach** gives a worked response. The second session starts with a specific experiment, map, study or field trip. **Check your observation** gives an expected result or a way to evaluate an open-ended answer.

Each of the 96 lessons then uses a new dataset for a three-part application. Students can check each step before continuing. Examples include an [earthquake section](https://dmoliveira.github.io/geography-atlas/#/lesson/land-01), [a wetland sampling plan](https://dmoliveira.github.io/geography-atlas/#/lesson/patterns-01) and [a campus design review](https://dmoliveira.github.io/geography-atlas/#/lesson/design-08). A table labelled as a classroom example uses constructed inputs. The data notes and chapter readings identify observations and model outputs.

Every quick check has three choices. Feedback is attached to the meaning of the chosen option. The source contains 96 explanations for correct answers and 192 hints for other choices. The review queue changes the display order. Bookmarks, notes and progress retain their original lesson IDs.

The [glossary](glossary.md) is an alternative entry point for technical vocabulary. Its five-term rounds use related alternatives from the same chapter. A first-try score describes that round only. A correct answer in one of these rounds does not complete a lesson.

## What the checks establish

- [Chapter checks](../tests/books.test.ts) and [glossary checks](../tests/glossary.test.ts) verify numbering, destinations, distinct prompts, examples and feedback. The chapter check requires a complete application in every lesson, with 288 distinct prompts and worked answers. The [browser suite](../tests/atlas.spec.ts) visits all 96 pages and selects every answer.
- [Worked examples](../tests/course-examples.test.ts) and [activity checks](../tests/activities.test.ts) reproduce selected calculations. The [terrain checks](../tests/relief.test.ts) compare all 841 contributing sets with forward traces and check sight lines across all 29 rows.
- The [earthquake study](../data/andes.md) uses a dated catalogue extract. The [climate study](../data/README.md) uses regional monthly estimates. Each documents the data source, units, operations and limits.
- The street network, districts, spectral samples, terrain, search points and site scores are teaching examples. A model run demonstrates its own assumptions. Applying a result to a real site would require independent observations and local review.

This is an editorial and computational review. No independent instructor assessment or classroom learning study has been conducted. To report a problem, include the lesson link, the inputs, the result you saw and the result you expected in a [correction request](https://github.com/dmoliveira/geography-atlas/issues/new/choose).
