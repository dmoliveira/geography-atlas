# Contributing to TerraLab

A correction to a confusing sentence can help as much as a new lab. For learning questions, use [Q&A](https://github.com/dmoliveira/geography-atlas/discussions/categories/q-a). For a wrong answer, broken link, misleading graphic or interface problem, [open an issue](https://github.com/dmoliveira/geography-atlas/issues/new/choose).

## Show a project

Use [Show and tell](https://github.com/dmoliveira/geography-atlas/discussions/categories/show-and-tell). Include the course link, the question you asked, the data source and licence, your settings and one result others can check. Label units and axes. Give maps a short description and say how the scale, projection, boundary definition or missing observations could change the result.

Never include names of students, real home addresses, private routes or backup files. A screenshot can reveal bookmarks or field notes. Check it before posting.

## Improve a lesson

1. Find the matching [chapter](docs/course/) and edit its Markdown. The same source renders in the site and on GitHub.
2. Keep the ordered path and lesson numbers stable. Saved links and learning records depend on them. Use an existing lesson as a template with one concept, a worked example, an exercise, a comparison, a hands-on activity with a checkable observation, a three-step application, a quick check and a challenge. Give each question three distinct choices and feedback for each one. In the answer fold, give the correct reasoning first, then one “If you chose” line for each other option in source order. Explain the specific mistake and give a useful next step without naming the right letter. Review mode changes the displayed order.

   - In the reading, use at least four descriptive third-level headings and short paragraphs to explain the mechanism, demonstrate the method and address a likely mistake. A short fenced JavaScript or SQL example can end a section. Explain what it does and how to check its result in the preceding prose.
   - Keep the **Explore** link in the chapter format. Choose a lab, field trip, the atlas or a case study. Name a control or a place and ask the learner to make a prediction. Put a reproducible outcome and one limit of the inference under **Check your observation**. The website extracts the internal destination and includes the prompt in search and narration.
   - Between the observation and the quick check, give the application a third-level heading, a scenario and a Markdown table with two to four columns. Follow the table with three numbered prompts in the existing format and one independently expandable solution per prompt. Include units, enough information to work without the lab, and a change of assumption or a check on the evidence.
   - After the quick check’s answer fold, add **Challenge** with a new situation that uses the same concept. Follow the quick check format for the question, three choices and explanations. Check that the question can be answered on its own during recall practice.
   - Update the matching [glossary entry](docs/glossary.md) when revising terminology. Keep its heading linked to the original lesson. The definition is also a quiz prompt, so introduce the concept without giving away its name. Use the example to illustrate a distinction or a calculation.

3. Recompute all numbers and check boundary cases. Distinguish observations from model assumptions. Put sources and project criteria in [the path catalogue](src/course/paths.ts). Update the [worked submission](docs/projects.md) when changing a project or a lab value. Keep the project link, title, introduction, evidence table, method, result, revision and experiment link in that order. Prefer authoritative, freely accessible material.
4. For a new experiment, separate the calculations in [the lab models](src/labs/models.ts) from its presentation. Add a numerical test with an independently checked result. Include keyboard access, a textual interpretation, useful defaults and exportable data.
5. Use original or appropriately licensed assets and document attribution, edits and assumptions. Supply transcripts or descriptions for new media. Refer to the [media notes](docs/media.md) and [credits](public/credits.txt).

## Send a change

Fork the repository, create a topic branch and make focused commits. Run the [checks](docs/validation.md) that apply. Explain the learner’s problem, how to reproduce it, the evidence for your solution and what you tested. For visual changes include a phone and a desktop capture with fictional data. Never commit a personal backup.

Changes to course text and code are contributed under the [MIT licence](LICENSE). Third-party material keeps its own terms.

## Community expectations

Treat questions as genuine. Explain disagreements with evidence, respect place names and different regional perspectives, and critique methods without attacking people. Avoid harassment, discrimination, spam and disclosure of personal information. Use GitHub’s report controls for abuse and avoid reposting sensitive material. Maintainers may remove unsafe or disruptive posts and restrict repeated abuse.
