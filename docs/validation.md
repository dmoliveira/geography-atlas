# Checking TerraLab

Run commands from the repository root with Node.js 24 and npm. The production app has no server process after deployment.

## Course and calculation checks

```sh
npm ci
npm run check
```

This checks the bundled notices, parses the Markdown lessons and project submissions, follows relative file links and checks course page IDs in the guides, verifies path, landmark, project and media relationships, tests the progress record and numerical models, checks types and builds `dist/`. A final build step lists the static assets for optional offline study in `dist/offline.json`. Use `npm test` for fast unit tests. Regenerate notices with `node scripts/credits.mjs` after changing a bundled dependency and review the resulting diff.

The [content review](content-review.md) lists a reproducible question for every path. Tests also compare the five [SQLite windows](../examples/spatial-search.sql) with their full-scan station IDs, check each of 201 vegetation cutoffs, compare every upstream set against forward traces and check the minimum line-of-sight clearance in every terrain row.

The [Andes workbook](../data/andes.md) keeps a dated USGS sample. Test empty longitude strips, exact boundary membership, four reassigned IDs, the effect of the five magnitude thresholds and the two slices at 22.5° S. Report a new catalogue download separately from the version used to teach the lesson.

The [NASA workbook](../data/) is pinned. The tests check the temperature ranges and July rainfall shares quoted in the lessons. They independently sum every rolling window and verify the water balance in every month for each location, including zero storage and an even annual distribution. Normal builds do not query NASA.

## Production browser tests

```sh
npx playwright install chromium firefox webkit
npm run test:browser
```

Build first. Playwright starts a local production preview at `/geography-atlas/`. The suite uses fresh contexts and synthetic notes. It opens every lesson, compares the reading, code, table, three application steps, answers and activity with the Markdown, selects all three responses on each quick check and challenge and verifies the feedback. It also checks that voluntary practice preserves progress and that the second scheduled review uses the new question. It checks the glossary, print view, twelve labs, CSV downloads, map and route controls, media playback, captions, search, history, review scheduling, backups and recovery. It also verifies the downloadable calculation programs, city comparisons, year-end journals and climate data exports. Read-aloud tests use a simulated voice service to check sequencing, speed, cancellation, failure and exclusion of private notes. The voice reads the explanatory prose, table headers and values, and question prompts. It leaves source code and concealed solutions for the reader. Confirm the actual voice on the intended device. The offline check uses a temporary regular profile, saves the course, reopens in a new tab with the network disabled, seeks within a film and checks that removing the copy preserves field notes. Chromium also runs axe checks at representative routes and a narrow viewport check. These automated checks do not establish full accessibility conformance.

To run the same checks against a particular deployment, set `TERRA_URL` to its root URL with the trailing slash. Remote assertions allow up to 30 seconds for cold module requests. The local build and deployment gate use 6.5 seconds. Tests write only to isolated browser storage and local downloads. They do not post to GitHub or contact the donation service.

```sh
TERRA_URL=https://dmoliveira.github.io/geography-atlas/ npm run test:browser -- --project=chromium
```

## Manual checks

- Follow a home annotation to its lesson. Change the scene, filter the catalogue and try both layouts. Check small and wide screens, enlarged text, keyboard focus and reduced motion.
- Expand **See a worked submission** on a project page. Compare the table and revision with the [workbook](projects.md). Open the final link, check the experiment settings and use Back to return to the project.
- Start a lesson with a working English voice, pause, change pages and check that reading stops. Try again without an available voice. Inspect the printed page and compare the full text with the spoken sections.
- Trace a route one settlement at a time. Test a disconnected graph. Rotate terrain and verify that changing the camera leaves raw heights and the drainage trace unchanged.
- Move a bookmark and a note to another browser using a backup. Confirm that cancelling a restore preserves the original. Inspect discussion and support links without submitting anything.

## Art and release

Use `node scripts/render-icons.mjs` to regenerate the web app icons from `public/mark.svg`. [Render films](media.md) separately when the source artwork or timing changes. `node scripts/render-cover.mjs` regenerates the README and social images with Chromium and bundled fonts. Use `node scripts/render-previews.mjs` to capture the globe, terrain, routing and Andes examples in the README. These assets are checked in so site builds do not require FFmpeg.

The [Pages workflow](../.github/workflows/pages.yml) runs Chromium, Firefox and WebKit against the same production build. Pull requests run those checks. Only a successful build on `main` can publish. Only the publish job has Pages write access. When deploying a fork, enable Pages with GitHub Actions and update the repository URLs, link previews, discussions, community forms, attribution and funding links for your deployment.
