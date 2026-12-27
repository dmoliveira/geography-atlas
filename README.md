[![TerraLab · Interactive geography. From maps to spatial algorithms. An illustrated glacier, valley wall and braided river.](docs/images/terralab.jpg)](https://dmoliveira.github.io/geography-atlas/)

<div align="center">

[![Open TerraLab](https://img.shields.io/badge/GitHub_Pages-Open_the_atlas-095c4a?style=flat-square&logo=githubpages&logoColor=white)](https://dmoliveira.github.io/geography-atlas/)
[![Course checks and Pages](https://github.com/dmoliveira/geography-atlas/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/dmoliveira/geography-atlas/actions/workflows/pages.yml)
[![MIT licence](https://img.shields.io/badge/licence-MIT-346585?style=flat-square)](LICENSE)
[![GitHub Discussions](https://img.shields.io/badge/community-Discussions-684a91?style=flat-square&logo=github)](https://github.com/dmoliveira/geography-atlas/discussions)
[![Support on Stripe](https://img.shields.io/badge/♥_Support-Stripe-e8b657?style=flat-square)](https://buy.stripe.com/8x200i8bSgVe3Vl3g8bfO00)

**[Start lesson one](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-01) · [See the three-year plan](https://dmoliveira.github.io/geography-atlas/#/plan) · [Open a lab](https://dmoliveira.github.io/geography-atlas/#/labs) · [Take a field trip](https://dmoliveira.github.io/geography-atlas/#/trips)**

</div>

# 🌍 TerraLab

Why is a valley wider than its river? Which bridge matters most when a road closes? How can two maps of the same data tell different stories?

TerraLab is a free geography course for beginners, computer science students and engineers. Start with a familiar walk from a bus stop to a library. Finish by evaluating a site, defending your assumptions and giving a classmate enough information to reproduce your result.

| [Rotate the globe](https://dmoliveira.github.io/geography-atlas/#/lab/maps?center=%5B-15%2C18%5D&a=%5B-46.63%2C-23.55%5D&b=%5B-0.13%2C51.51%5D) | [Follow the water](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) | [Trace the fastest route](https://dmoliveira.github.io/geography-atlas/#/lab/routing) |
| :---: | :---: | :---: |
| [![Globe with an arc between São Paulo and London](docs/images/maps.jpg)](https://dmoliveira.github.io/geography-atlas/#/lab/maps?center=%5B-15%2C18%5D&a=%5B-46.63%2C-23.55%5D&b=%5B-0.13%2C51.51%5D) | [![A downhill drainage trace across a rotatable height mesh](docs/images/terrain.jpg)](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) | [![Six settlements and two crossings, with a twelve-minute route highlighted](docs/images/routing.jpg)](https://dmoliveira.github.io/geography-atlas/#/lab/routing) |

## 🧭 Choose a starting point

| If you want to… | Try this first | Then make something |
| --- | --- | --- |
| Learn to read a map | [Read the legend](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-01), then [locate places on a globe](https://dmoliveira.github.io/geography-atlas/#/atlas) | [A campus map for a new student](https://dmoliveira.github.io/geography-atlas/#/project/maps) |
| Learn the vocabulary | [Look up a term](https://dmoliveira.github.io/geography-atlas/#/glossary) and read its example | Practise five definitions from one path, then explain the one you found hardest |
| Interpret real observations | [Follow an earthquake beneath the Andes](https://dmoliveira.github.io/geography-atlas/#/case/andes) | [A depth profile and boundary experiment](data/andes.md) |
| Understand an algorithm | [Trace Dijkstra’s search](https://dmoliveira.github.io/geography-atlas/#/lab/routing) and close the northern crossing | [A comparison of delays and lost connections](https://dmoliveira.github.io/geography-atlas/#/project/routing) |
| Explore an engineering problem | [Rotate the terrain](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) and follow water down a ridge | [A drainage model with an explicit rule for ties](https://dmoliveira.github.io/geography-atlas/#/project/terrain) |
| Work with geographic data | [Inspect a spatial query](https://dmoliveira.github.io/geography-atlas/#/lab/databases) and count false positives | [A repeatable query and test suite](https://dmoliveira.github.io/geography-atlas/#/project/databases) |

**A two-minute experiment** · Open the [route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing). Keep A and F as the endpoints. Predict the fastest time with both bridges open. Click **Trace search** and advance one step at a time. Close the northern bridge, then both crossings. Which change can you describe in minutes?

<details>
<summary>Check the result</summary>

The quickest open route takes 12 minutes along A → C → B → D → E → F. Closing the northern bridge leaves a 13-minute route along A → C → E → F. Closing both disconnects the banks. Reporting the last case as a zero-minute delay would hide the loss of access.

</details>

## 🎓 A course in 12 paths

Each nine-week path has **eight lessons, one interactive lab and a project**. Study a lesson in two sessions. The first develops the idea through a guided reading, a worked example and a problem to try. The second starts with a map, experiment or field trip and gives you a new set of evidence to work through.

The **96 lessons** include **288 application steps** with worked answers. Each lesson ends with a quick check and a second question that asks you to apply the idea in a new setting. Select **Try a challenge** to practise it. Scheduled reviews alternate between the two questions.

In week 9, choose **See a worked submission** on the project page. Follow the calculations, open the matching experiment and compare the revision with your own work. Four paths a year give you 108 study weeks.

Try [a map for a library visitor](https://dmoliveira.github.io/geography-atlas/#/lesson/maps-01), [a vegetation index from satellite data](https://dmoliveira.github.io/geography-atlas/#/lesson/sensing-04) or [a shortest-path algorithm](https://dmoliveira.github.io/geography-atlas/#/lesson/routing-03). Choose **Apply** to reach the problem directly. The readings include 28 runnable JavaScript and SQLite examples.

| Year | Path | Interactive lab | Week 9 project |
| --- | --- | --- | --- |
| 1 · Core | [Maps & coordinates](https://dmoliveira.github.io/geography-atlas/#/path/maps) | [The living globe](https://dmoliveira.github.io/geography-atlas/#/lab/maps) | [A map for a new student](https://dmoliveira.github.io/geography-atlas/#/project/maps) |
| 1 · Core | [Physical geography](https://dmoliveira.github.io/geography-atlas/#/path/land) | [A river in balance](https://dmoliveira.github.io/geography-atlas/#/lab/land) | [From ice to a delta](https://dmoliveira.github.io/geography-atlas/#/project/land) |
| 1 · Core | [Weather & climate](https://dmoliveira.github.io/geography-atlas/#/path/climate) | [Seasons & sunlight](https://dmoliveira.github.io/geography-atlas/#/lab/climate) | [Shade through the seasons](https://dmoliveira.github.io/geography-atlas/#/project/climate) |
| 1 · Core | [People & places](https://dmoliveira.github.io/geography-atlas/#/path/people) | [A city in numbers](https://dmoliveira.github.io/geography-atlas/#/lab/people) | [An atlas of unequal access](https://dmoliveira.github.io/geography-atlas/#/project/people) |
| 2 · Applied | [Surveying & geodesy](https://dmoliveira.github.io/geography-atlas/#/path/survey) | [Traverse survey](https://dmoliveira.github.io/geography-atlas/#/lab/survey) | [Audit a control loop](https://dmoliveira.github.io/geography-atlas/#/project/survey) |
| 2 · Applied | [GIS & spatial data](https://dmoliveira.github.io/geography-atlas/#/path/gis) | [Buffer & overlay](https://dmoliveira.github.io/geography-atlas/#/lab/gis) | [A coverage audit](https://dmoliveira.github.io/geography-atlas/#/project/gis) |
| 2 · Applied | [Remote sensing](https://dmoliveira.github.io/geography-atlas/#/path/sensing) | [Spectral mixer](https://dmoliveira.github.io/geography-atlas/#/lab/sensing) | [A satellite evidence card](https://dmoliveira.github.io/geography-atlas/#/project/sensing) |
| 2 · Applied | [Spatial statistics](https://dmoliveira.github.io/geography-atlas/#/path/patterns) | [Patterns & neighbours](https://dmoliveira.github.io/geography-atlas/#/lab/patterns) | [Test a cluster claim](https://dmoliveira.github.io/geography-atlas/#/project/patterns) |
| 3 · Advanced | [Networks & routing](https://dmoliveira.github.io/geography-atlas/#/path/routing) | [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) | [The missing crossing](https://dmoliveira.github.io/geography-atlas/#/project/routing) |
| 3 · Advanced | [Terrain modelling](https://dmoliveira.github.io/geography-atlas/#/path/terrain) | [Terrain studio](https://dmoliveira.github.io/geography-atlas/#/lab/terrain) | [Trace a divide in code](https://dmoliveira.github.io/geography-atlas/#/project/terrain) |
| 3 · Advanced | [Spatial databases](https://dmoliveira.github.io/geography-atlas/#/path/databases) | [Spatial index explorer](https://dmoliveira.github.io/geography-atlas/#/lab/databases) | [Prove a spatial query](https://dmoliveira.github.io/geography-atlas/#/project/databases) |
| 3 · Advanced | [Engineering decisions](https://dmoliveira.github.io/geography-atlas/#/path/design) | [Site selector](https://dmoliveira.github.io/geography-atlas/#/lab/design) | [The campus design review](https://dmoliveira.github.io/geography-atlas/#/project/design) |

Prefer reading on GitHub? Browse the [12 chapters](docs/course/), [worked project submissions](docs/projects.md) and [96-term glossary](docs/glossary.md). The [teaching guide](docs/teaching.md) includes two lesson plans, a nine-week sequence and a project rubric. The [content review](docs/content-review.md) has one reproducible check for each path.

## 🏔️ Beneath the Andes

[Follow 185 earthquakes on a map and in a depth section](https://dmoliveira.github.io/geography-atlas/#/case/andes). Start with the largest event. Find a shallow exception far inland, then raise the minimum magnitude. How much of the apparent pattern survives?

<details>
<summary>See the linked map and depth section</summary>

[![Map of earthquakes from the Pacific coast to the central Andes, with the same events plotted by depth and three strip medians](docs/images/andes.jpg)](https://dmoliveira.github.io/geography-atlas/#/case/andes?medians=1)

</details>

The [USGS workbook](data/andes.md) includes the 2015–2024 snapshot, the original query, an explanation of the uncertainty and JavaScript calculations. Move the west–centre boundary to [69.75° W](https://dmoliveira.github.io/geography-atlas/#/case/andes?medians=1&boundary=-69.75). Compare the four events that change groups.

## 🔬 Three experiments to reproduce

- [Test a canopy rule](https://dmoliveira.github.io/geography-atlas/#/lab/sensing?classifier=open). Compare precision and recall at two cutoffs. Find the sample with no usable signal.
- [Inspect a catchment](https://dmoliveira.github.io/geography-atlas/#/lab/terrain?view=Plan&upstream=on&cell=829). Follow water back through the contributing cells, then [raise a line above a ridge](https://dmoliveira.github.io/geography-atlas/#/lab/terrain?profile=open&lift=233).
- [Audit a spatial query](examples/spatial-search.sql). Run five searches in SQLite and check the matches against the [interactive index explorer](https://dmoliveira.github.io/geography-atlas/#/lab/databases).

## 🌦️ One dataset, three years

Compare 24 sample locations using NASA POWER climate averages for 1991–2020. Change the locations on the map, use the chart’s month slider or read the data table. Download a comparison as CSV or take all 24 points as GeoJSON.

1. [Compare two climates](https://dmoliveira.github.io/geography-atlas/#/case/seasons). Find out when São Paulo and London exchange places as the warmer city.
2. [Find the wettest months](https://dmoliveira.github.io/geography-atlas/#/case/windows). Write a rolling sum that can cross from December into January.
3. [Test a water supply](https://dmoliveira.github.io/geography-atlas/#/case/water). Hold annual precipitation constant and change its timing. Investigate why water can spill in one month and run short in another.

The [standalone JavaScript workbook](data/) includes the data, sources, assumptions, worked answers and commands. These are regional estimates and simplified classroom scenarios. Local conditions and daily extremes need separate evidence.

## 🔖 Make it your own

- **Find a topic.** Press `/` or `Ctrl/⌘ K` to search. Choose **Glossary** inside a lesson to look up a word and return to your place. Use bookmarks to keep lessons, paths, experiments, projects, trips and studies together.
- **Practise a calculation.** Choose from [24 skills](https://dmoliveira.github.io/geography-atlas/#/practice), request fresh values or share the same question with a classmate. Reveal the worked answer for help, or solve it to advance your practice record. Download the exact [JavaScript calculation](examples/) and try a different input in Node.js.
- **Compare experiments.** Choose **Copy experiment link** below any lab to share its settings. Try [the same route with the north bridge closed](https://dmoliveira.github.io/geography-atlas/#/lab/routing?bridges=North+closed&from=A&to=F). Globe links include the two coordinates you selected. Private notes and progress are excluded.
- **Keep a notebook.** Record predictions and save notes as Markdown. Export lab data as CSV to check in a spreadsheet or a program.
- **Review over time.** A correct quick check completes the lesson. Use the challenge and glossary rounds for independent practice between reviews. [My progress](https://dmoliveira.github.io/geography-atlas/#/progress) tracks labs and projects separately and schedules questions for later recall. Try a five-question mixed session between reviews.
- **Study offline.** Choose **Save offline** in [My progress](https://dmoliveira.github.io/geography-atlas/#/progress) in a regular browser window. The optional download is about 16 MB, including the atlas and films. Reopen the same site in that browser. Refresh the copy online for updates. Browser storage can be cleared or evicted, so keep a separate backup of your work. Discussions, external references and some voices need a connection.
- **Take your work with you.** Progress is stored in this browser on this site. No account is needed. There is no automatic cloud sync. Download a private JSON backup before clearing site data or changing browsers. Importing a backup replaces the current record after confirmation.

## 🎧 Learn by seeing and listening

Find [Brazil’s neighbours](https://dmoliveira.github.io/geography-atlas/#/atlas?area=Brazil) among 177 generalised country and territory outlines. Use breadth-first search to count [the fewest border steps to Ecuador](https://dmoliveira.github.io/geography-atlas/#/atlas?area=Brazil&to=Ecuador). The atlas also includes a quiz on 44 places and regions.

Explore three illustrated landscapes, rotate a 3D globe, switch projections, compare 2D layers and inspect a relief mesh. Four short [films with text transcripts](docs/media.md) use diagrams animated in JavaScript. Three recordings by H. Lentfer of the National Park Service bring the sounds of Glacier Bay into the course. The alpine film includes field sound. The introduction, delta and city films are silent. **Listen** reads lessons and transcripts using an English speech voice where the browser supports it.

The [landscape artwork](docs/art-direction.md) depicts imagined places. The globe uses generalised Natural Earth boundaries. The models are designed for learning. Real navigation, surveying and design decisions require appropriate data and professional checks.

## 💬 Learn together

[Ask a question](https://github.com/dmoliveira/geography-atlas/discussions/categories/q-a) · [Show a project](https://github.com/dmoliveira/geography-atlas/discussions/categories/show-and-tell) · [Suggest a new investigation](https://github.com/dmoliveira/geography-atlas/discussions/categories/ideas) · [Report a correction](https://github.com/dmoliveira/geography-atlas/issues/new/choose)

Share the link, your input values, the result and one limitation. Keep student details, private coordinates and backup files out of public posts. Read the [contribution guide](CONTRIBUTING.md) before sending a change.

## 🛠️ Run locally

Use Node.js 24 with npm.

```sh
git clone https://github.com/dmoliveira/geography-atlas.git
cd geography-atlas
npm ci
npm run dev
```

```sh
npm run check
npx playwright install chromium
npm run test:browser -- --project=chromium
```

The React and TypeScript app builds with Vite. Pages serves only `dist/`. Hash links work under the repository subpath, and the maps, fonts, illustrations and media are served locally. See the [validation guide](docs/validation.md) for all three browser engines and the [workflow](.github/workflows/pages.yml) for deployment.

## 💛 Support this project

TerraLab is free to study, teach and adapt. If it helped you, share a project, contribute a correction or [donate via Stripe](https://buy.stripe.com/8x200i8bSgVe3Vl3g8bfO00). Contributions help me keep developing open study material.

Built by [Diego Marinho](https://github.com/dmoliveira) and contributors · [MIT licence](LICENSE) · [Credits and third-party notices](public/credits.txt)
