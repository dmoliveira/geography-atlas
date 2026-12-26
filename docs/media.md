# Field library

Four short original films in MP4 and WebM use vector diagrams rendered from [JavaScript](../scripts/draw-film.js) at 1280 × 720, 24 frames per second. [Shot text and timings](../src/course/films.ts) supply the on-screen explanations and text transcripts. The introduction, delta and city films are silent. The glacial film includes field sound. Browser speech is optional for reading lesson text and film transcripts. A working English speech voice is required.

| Film | Question | Files |
| --- | --- | --- |
| Introduction | What can a landscape tell us? | [MP4](../public/media/intro.mp4) · [Cues](../public/media/intro.vtt) |
| Alpine valley | Why is a valley wider than its stream? | [MP4](../public/media/alpine.mp4) · [Cues](../public/media/alpine.vtt) |
| River delta | How much sediment stays at the river mouth? | [MP4](../public/media/delta.mp4) · [Cues](../public/media/delta.vtt) |
| River city | How does a bridge closure affect shortest paths? | [MP4](../public/media/city.mp4) · [Cues](../public/media/city.vtt) |

The landscape illustrations are imagined scenes. All filmed routes and sediment values are classroom examples. The ice recording comes from Alaska. It does not document the valley in the illustration.

## Glacier Bay recordings

All three recordings are credited to **H. Lentfer / National Park Service** at [Glacier Bay National Park and Preserve](https://www.nps.gov/glba/learn/nature/glaciers-soundscape-gallery.htm). The files below are local MP3 excerpts or conversions. They were normalised for playback, with short fades. See the [National Park Service usage guidance](https://www.nps.gov/aboutus/disclaimer.htm). These recordings retain their original status and attribution. NPS does not endorse this project.

- [Ice](../public/media/ice.mp3) uses the first 33 seconds of [Glacier Calvings and Fractures](https://www.nps.gov/nps-audiovideo/legacy/mp3/akr/avElement/glba-Glaciercalvingsandfractures.mp3). Also heard in the alpine film.
- [Beach](../public/media/beach.mp3) uses the first 33 seconds of [Glacier ice on the beach](https://www.nps.gov/nps-audiovideo/legacy/mp3/akr/avElement/glba-Glaciericeonbeach.mp3).
- [Melt](../public/media/melt.mp3) uses [Bergy Seltzer](https://www.nps.gov/nps-audiovideo/legacy/mp3/akr/avElement/glba-seltzer.mp3), approximately 16 seconds.

## Render locally

From the repository root after installing dependencies and Chromium, run `node scripts/render-films.mjs` with FFmpeg on your PATH. The optional positional arguments are film IDs such as `city` and `alpine`. The command overwrites the selected MP4, WebM and WebVTT files. FFmpeg needs libx264, libvpx-vp9 and libopus. It uses the bundled MP3 as input for the alpine film. [Art prompts and credits](art-direction.md) describe the stills.
