import { readFileSync, writeFileSync } from 'node:fs'

const read = (file) =>
  readFileSync(file, 'utf8')
    .trim()
    .replace(/[ \t]+$/gm, '')
const packages = [
  ...Object.keys(JSON.parse(read('package.json')).dependencies),
  'd3-array',
  'internmap',
  'scheduler',
].sort()

const intro = `TerraLab · Interactive geography
https://github.com/dmoliveira/geography-atlas

Course, illustrations, recordings and data

Original lessons, projects and software are available under the MIT licence below.
Read the sources and assumptions for each experiment in its Further reading panel.
The portraits of landscapes and path covers are conceptual illustrations made with
OpenAI image generation. Diagrams and films are drawn with JavaScript.
https://github.com/dmoliveira/geography-atlas/blob/main/docs/art-direction.md

Glacier Bay excerpts in the audio library and alpine film
H. Lentfer / National Park Service, Glacier Bay National Park and Preserve, Alaska
Glacier Calvings and Fractures · Glacier ice on the beach · Bergy Seltzer
Excerpts have been converted and levelled. NPS does not endorse this project.
https://www.nps.gov/glba/learn/nature/glaciers-soundscape-gallery.htm
https://github.com/dmoliveira/geography-atlas/blob/main/docs/media.md

The world layer uses Natural Earth at 1:110 million via world-atlas.
https://www.naturalearthdata.com/about/terms-of-use/
https://www.naturalearthdata.com/about/disputed-boundaries-policy/
The outlines are generalised. Small features may be absent. The educational
locations are approximate, and boundaries do not express a political position.
Lab scenarios use simplified or synthetic examples for classroom use.

Global city comparisons · January 1991 through December 2020
Data from NASA Langley Research Center's POWER project, funded through the
NASA Earth Science Division. Source grid from MERRA-2, POWER Climatology API
v2.10.2, accessed 2026/12/26. T2M and PRECTOTCORR for 24 sample points
are reformatted as monthly series. Annual depths, comparisons and water
balances are TerraLab calculations. No NASA endorsement is implied.
https://power.larc.nasa.gov/docs/services/api/temporal/climatology/
https://github.com/dmoliveira/geography-atlas/tree/main/data

Central Andes · Earthquakes, 2015–2024 UTC
U.S. Geological Survey, ANSS Comprehensive Earthquake Catalog (ComCat),
retrieved 2026/12/26. Source codes for event locations and magnitudes are
retained in the sample. Charts and summaries are TerraLab calculations.
https://earthquake.usgs.gov/data/comcat/
https://github.com/dmoliveira/geography-atlas/blob/main/data/andes.md

English read-aloud uses the browser's speech service. Its availability and
handling of text depend on your device and selected voice.
No private notes or progress are included in speech.

Project licence

${read('LICENSE')}

Bundled software, font and data notices
`

const credits =
  [
    intro,
    ...packages.map((name) => {
      const base = 'node_modules/' + name + '/'
      const { version } = JSON.parse(read(base + 'package.json'))
      return '— ' + name + ' ' + version + ' —\n\n' + read(base + 'LICENSE')
    }),
  ].join('\n\n') + '\n'

if (process.argv.includes('--check')) {
  if (read('public/credits.txt') !== credits.trim())
    throw Error('Run node scripts/credits.mjs to refresh bundled notices.')
} else writeFileSync('public/credits.txt', credits)
