# Engineering decisions

## 01 · Frame the decision

Start a geographic design study with a decision someone could actually make. Name the alternatives, affected people, horizon, constraints and evidence. Distinguish a measurable objective from a proxy. A site close to many residents on a map may have poor walking access. Keep a record of what would change the recommendation.

**Worked example** A university can fund one shared equipment locker. The goal is to reduce walking time for students across three buildings. A candidate needs existing indoor space. The alternatives are two halls and retaining the current arrangement. Count from leaving the classroom to reaching the locker, including waits. Report minutes per collection and collections per week, so a frequent user’s experience is visible.

**Try it** Write a brief for locating a public repair station on a fictional campus. Include a baseline, two objectives that could conflict and a question for users.

<details>
<summary>Compare your approach</summary>

Compare two locations with current provision. Shorter average trips could conflict with improving the worst-served building. Ask users how often they visit and whether proposed paths and opening times work for them.

</details>

**Quick check** Why include an option that changes nothing?

- A. To ensure a new site always wins
- B. To measure improvement against the current arrangement
- C. To avoid collecting any evidence

<details>
<summary>Answer and reasoning</summary>

**B.** A baseline exposes whether expensive work would improve the stated outcome and by how much.

</details>

## 02 · Hard constraints and exclusions

A constraint determines which options are eligible. A preference changes the ranking among eligible options. Convert hard geographic constraints into explicit tests or masks. Keep unknown status separate from confirmed inclusion. A high score on one preference should never silently cancel a mandatory requirement.

**Worked example** A teaching scenario permits a locker only in a building with verified permission and power. Hall A has permission and power. Hall B lacks permission. Hall C has an unknown power status. Score A and hold C for verification. B is excluded under the rule.

**Try it** Create a truth table for two required conditions, each with yes, no or unknown. Decide the outcome when one condition is no and the other is unknown.

<details>
<summary>Compare your approach</summary>

Order rows and columns as yes, no, unknown. The yes row reads eligible, excluded, pending. The no row has three exclusions. The unknown row reads pending, excluded, pending. Across all nine cases, one passes, five fail and three need investigation. Keep the individual reasons for later review.

</details>

**Quick check** A site fails a hard constraint but excels on every preference. What happens?

- A. Its scores cancel the failure
- B. Treat the missing condition as a bonus
- C. It stays out of the eligible set

<details>
<summary>Answer and reasoning</summary>

**C.** The constraint defines eligibility before ranking. If the rule changes, record a new scenario explicitly.

</details>

## 03 · Normalising unlike measurements

Travel time, cost and service quality use different units. Convert each into a comparable preference score using documented reference levels and direction. For a lower-is-better time with a best value of 5 and a worst value of 25 minutes, use (25 − time) ÷ 20, clipped to the interval from zero to one. This assumes a linear trade-off inside the range.

**Worked example** At 10 minutes the score is 0.75. At 20 minutes it is 0.25. A three-minute trip clips to one. If an extra minute matters much more near a deadline, a linear curve may represent preferences poorly.

**Try it** Score trips of 5, 15, 25 and 35 minutes. Explain what happens if you normalise by the minimum and maximum of the current candidates and then add a very slow candidate.

<details>
<summary>Compare your approach</summary>

The fixed reference scores are 1, 0.5, 0 and 0. If the only times were 5, 15 and 25, the middle trip scores 0.5. Add 35 and use the new sample limits. The same trip now scores (35 − 15) ÷ (35 − 5) ≈ 0.667. External bounds help keep scenarios comparable.

</details>

**Quick check** What is the fixed-reference score at 12 minutes?

- A. 0.65
- B. 0.35
- C. 1.20

<details>
<summary>Answer and reasoning</summary>

**A.** The numerator is 25 − 12 = 13. Dividing by the 20-minute interval gives 0.65.

</details>

## 04 · Weighted site selection

A weighted sum multiplies each standardised preference by its weight and adds the results. With nonnegative weights summing to one, an input range from zero to one produces a score in the same range. The weights express judgements. Correlated criteria such as distance and travel time can accidentally give one issue extra influence.

**Worked example** Site A has access 0.9 and affordability 0.3. Site B has 0.6 and 0.8. Put 0.6 on access and the remaining 0.4 on affordability. A scores 0.6 × 0.9 + 0.4 × 0.3 = 0.66. B scores 0.6 × 0.6 + 0.4 × 0.8 = 0.68. The lab’s current site scores 0.6 × 0.4 + 0.4 × 0.85 = 0.58. The difference is small enough to investigate sensitivity.

**Try it** Raise access weight to 0.8 and reduce affordability weight to 0.2. Compute the new ranking. State a stakeholder perspective each weighting might represent.

<details>
<summary>Compare your approach</summary>

A becomes 0.78, B becomes 0.64 and the current site falls to 0.49. Someone collecting equipment several times a day might favour the higher access weight. A team maintaining the service on a tight budget might prefer the lower one. Ask both groups before assuming their priorities.

</details>

**Quick check** Why check whether two criteria measure almost the same thing?

- A. Their combined weights may double count one preference
- B. Correlation makes weights sum to zero
- C. Identical criteria guarantee a fair decision

<details>
<summary>Answer and reasoning</summary>

**A.** Repeated measures can give one consideration more influence than the written priorities suggest.

</details>

## 05 · Sensitivity and break-even points

A sensitivity test varies one assumption at a time or compares scenarios. For two criteria with weights w and 1 − w, each option’s score is a straight line in w. The crossing point gives a precise statement about when the ranking changes. An option that wins over only a narrow range needs a carefully justified preference.

**Worked example** With scores A = 0.3 + 0.6w and B = 0.8 − 0.2w, equality means 0.8w = 0.5. The break-even weight is 0.625. Above that value A wins. Below that point B beats A. Now include the current site. Its line 0.85 − 0.45w meets B at w = 0.20. With all three eligible, the current site actually wins below 20% access weight.

**Try it** Suppose A’s access score falls from 0.9 to 0.8. Derive its new line and find the new break-even point using the same B. What does the shift say?

<details>
<summary>Compare your approach</summary>

This is a new scenario to solve on paper. The lab keeps its original input scores. A now scores 0.3 + 0.5w. Solving 0.7w = 0.5 gives about 0.714. A needs a larger emphasis on access to overcome its weaker affordability.

</details>

**Quick check** At the original weight of 0.625, which site wins under the original scores?

- A. A wins by 0.5
- B. They tie
- C. B necessarily wins

<details>
<summary>Answer and reasoning</summary>

**B.** Both scores equal 0.675. A tie should be visible before applying any secondary rule.

</details>

## 06 · Designing for disruption

Infrastructure performance changes when a link fails or demand shifts. Compare a normal scenario with plausible disruptions using the same metrics. A resilient design might sacrifice a small amount of everyday efficiency to avoid a large service loss. Where reliable probabilities are unavailable, report separate scenarios instead of inventing expected values.

**Worked example** Route A takes 12 minutes normally and 40 during a closure. Route B takes 16 and 21 minutes. If the closure probability is 0.1, weight the normal time by 0.9 and the disrupted time by 0.1. For A that gives 0.9 × 12 + 0.1 × 40 = 14.8 minutes. B averages 16.5 minutes. B has the better worst case.

**Try it** Find the closure probability that gives equal expected travel times. Describe the recommendation if the decision maker instead requires a worst-case time below 30 minutes in these scenarios.

<details>
<summary>Compare your approach</summary>

Solve 12 + 28p = 16 + 5p to get p = 4 ÷ 23, about 0.174. With the stated worst-case constraint only B qualifies. The probability was hypothetical and must be supported before practical use.

</details>

**Quick check** What is the expected time for B when closure probability is 0.4?

- A. 21 minutes
- B. 18 minutes
- C. 14 minutes

<details>
<summary>Answer and reasoning</summary>

**B.** Weight 16 by 0.6 and 21 by 0.4. The result lies between the two scenario times.

</details>

## 07 · Whose benefit counts?

Aggregate performance can conceal uneven outcomes. Report changes by affected group and geography using suitable privacy safeguards. A weighted average accounts for group size. A worst-group measure highlights a different concern. Invite people to examine whether the chosen categories and travel assumptions reflect their experience.

**Worked example** Eighty students save three minutes while twenty students lose five. Total saving is 240 − 100 = 140 person-minutes, or 1.4 minutes per student. An average improvement coexists with a substantial loss for one group.

**Try it** Propose a second design in which everyone saves one minute. Compare mean saving and the minimum individual saving between the two. Write a two-sentence recommendation under a no-loss constraint.

<details>
<summary>Compare your approach</summary>

The first option wins on mean gain at 1.4 minutes but loses on the minimum at −5. The second delivers a minimum and average gain of one minute. A possible brief reads “Choose the second option because every student saves one minute. We give up 0.4 minutes of mean saving to avoid a five-minute loss for twenty students.”

</details>

**Quick check** Which measure directly reveals whether any represented group loses time on average?

- A. The total number of facilities
- B. The smallest group mean saving
- C. The overall mean saving alone

<details>
<summary>Answer and reasoning</summary>

**B.** A negative group mean reveals a worse average for that group. Variation inside it still deserves attention.

</details>

## 08 · A reproducible map brief

A decision map should make the evidence traceable. Label place, units, dates, scale and data gaps. Provide a text summary, source credits, transformation steps and enough numbers to reproduce a key claim. Distinguish observations from scenario assumptions. A recommendation should include the conditions under which you would revise it.

**Worked example** A sample caption reads “At 60% access weight, Hall B scores 0.68, ahead of A at 0.66 and the current site at 0.58. A takes the lead above 62.5% if all sites remain eligible. Scores use simulated access and affordability. Recheck the ranking if a field walk reveals a blocked entrance.” Include the three input rows alongside the map.

**Try it** Produce a one-page brief using a lab result. Include a comparison, one uncertainty, a disconfirming test and instructions for reproducing the figure. Ask a peer to identify the weakest assumption.

<details>
<summary>Compare your approach</summary>

A strong brief connects the map to a concrete choice. Include the baseline, source or synthetic label, model version, weights, exclusions and a counter-scenario. Revise the caption if the peer cannot reconstruct the ranking.

</details>

**Quick check** Which addition makes a recommendation easiest to challenge productively?

- A. Only a larger coloured winner symbol
- B. A claim that the result is universally optimal
- C. A threshold at which another option wins

<details>
<summary>Answer and reasoning</summary>

**C.** A decision threshold tells the reader which assumption matters and what evidence could change the conclusion.

</details>
