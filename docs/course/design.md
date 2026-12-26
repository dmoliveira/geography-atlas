# Engineering decisions

## 01 · Frame the decision

Start a geographic design study with a decision someone could actually make. Name the alternatives, affected people, horizon, constraints and evidence. Distinguish a measurable objective from a proxy. A site close to many residents on a map may have poor walking access. Keep a record of what would change the recommendation.

**Worked example** A university can fund one shared equipment locker. The goal is to reduce walking time for students across three buildings. A candidate needs existing indoor space. The alternatives are two halls and retaining the current arrangement. Count from leaving the classroom to reaching the locker, including waits. Report minutes per collection and collections per week, so a frequent user’s experience is visible.

**Try it** Write a brief for locating a public repair station on a fictional campus. Include a baseline, two objectives that could conflict and a question for users.

<details>
<summary>Compare your approach</summary>

Compare two locations with current provision. Shorter average trips could conflict with improving the worst-served building. Ask users how often they visit and whether proposed paths and opening times work for them.

</details>

**Explore** [Site selector](https://dmoliveira.github.io/geography-atlas/#/lab/design) · Before moving a slider, write a rule for keeping the current site. Compare it with the result at zero access weight. Which costs of moving might the score omit?

<details>
<summary>Check your observation</summary>

With affordability alone the current site leads at 0.85. A baseline can include relocation costs, disruption and a minimum improvement needed to justify moving. Specify those conditions before seeing the ranking.

</details>

**Quick check** A proposal lists the average walking time for two new locker sites. What else is needed to judge whether either improves on the existing campus service?

- A. The construction cost per locker for the two new sites
- B. A comparable average for the existing locker
- C. The lower average of the two proposed locations

<details>
<summary>Answer and reasoning</summary>

**B.** Measure the same outcome for the same users and time period at all three locations. A reduction requires a baseline and a consistent metric.

- **If you chose A** Cost may constrain what is affordable. To measure a travel improvement you still need a comparable travel baseline.
- **If you chose C** Ranking two candidates against each other cannot tell you how either compares with the current arrangement. Include the existing site.

</details>

## 02 · Hard constraints and exclusions

A constraint determines which options are eligible. A preference changes the ranking among eligible options. Convert hard geographic constraints into explicit tests or masks. Keep unknown status separate from confirmed inclusion. A high score on one preference should never silently cancel a mandatory requirement.

**Worked example** A teaching scenario permits a locker only in a building with verified permission and power. Hall A has permission and power. Hall B lacks permission. Hall C has an unknown power status. Score A and hold C for verification. B is excluded under the rule.

**Try it** Create a truth table for two required conditions, each with yes, no or unknown. Decide the outcome when one condition is no and the other is unknown.

<details>
<summary>Compare your approach</summary>

Order rows and columns as yes, no, unknown. The yes row reads eligible, excluded, pending. The no row has three exclusions. The unknown row reads pending, excluded, pending. Across all nine cases, one passes, five fail and three need investigation. Keep the individual reasons for later review.

</details>

**Explore** [Site selector](https://dmoliveira.github.io/geography-atlas/#/lab/design) · Select 80% access weight and exclude Hall A. Read the dashed line and the eligible scores. Now restore Hall A and set access to 0%. Do those two decisions have the same effect?

<details>
<summary>Check your observation</summary>

At 80%, excluding A leaves Hall B first at 0.64. At 0% the current site wins and A remains eligible. A hard exclusion removes a choice even if a later weighting would favour it.

</details>

**Quick check** A site has permission but its power supply is unverified. Both are mandatory. What status follows from the three-state rule?

- A. Eligible with a lower affordability score
- B. Ineligible because a failed supply was recorded
- C. Pending verification of the power supply

<details>
<summary>Answer and reasoning</summary>

**C.** One condition passes and the other is unknown. Keep the site out of the ranking until the missing evidence arrives, retaining the reason.

- **If you chose A** A preference penalty cannot establish a mandatory fact. Check whether power has actually been confirmed.
- **If you chose B** Unknown and confirmed failure have different implications for follow-up. What evidence do you actually have about power?

</details>

## 03 · Normalising unlike measurements

Travel time, cost and service quality use different units. Convert each into a comparable preference score using documented reference levels and direction. For a lower-is-better time with a best value of 5 and a worst value of 25 minutes, use (25 − time) ÷ 20, clipped to the interval from zero to one. This assumes a linear trade-off inside the range.

**Worked example** At 10 minutes the score is 0.75. At 20 minutes it is 0.25. A three-minute trip clips to one. If an extra minute matters much more near a deadline, a linear curve may represent preferences poorly.

**Try it** Score trips of 5, 15, 25 and 35 minutes. Explain what happens if you normalise by the minimum and maximum of the current candidates and then add a very slow candidate.

<details>
<summary>Compare your approach</summary>

The fixed reference scores are 1, 0.5, 0 and 0. If the only times were 5, 15 and 25, the middle trip scores 0.5. Add 35 and use the new sample limits. The same trip now scores (35 − 15) ÷ (35 − 5) ≈ 0.667. External bounds help keep scenarios comparable.

</details>

**Explore** [Site selector](https://dmoliveira.github.io/geography-atlas/#/lab/design) · Read the affordability column. Suppose these preferences are 1 minus the fraction of a fixed 100,000-unit budget spent. Reconstruct the three costs. Why does the highest score correspond to the lowest cost?

<details>
<summary>Check your observation</summary>

Under this invented rule Hall A costs 70,000, Hall B 20,000 and the current site 15,000. A higher score means more of the budget remains. Other normalisations would imply other costs.

</details>

**Quick check** A trip-time score is (25 − minutes) ÷ 20, clipped to the interval 0 to 1. What score does a three-minute trip receive?

- A. 1.00
- B. 1.10
- C. 0.00

<details>
<summary>Answer and reasoning</summary>

**A.** The raw score is 22 ÷ 20 = 1.10. Clipping puts all times below the five-minute best reference at the same maximum score.

- **If you chose B** That is the raw result. Apply the final upper bound as well.
- **If you chose C** Shorter journeys are preferred under this rule. Check which end of the scale corresponds to a better trip.

</details>

## 04 · Weighted site selection

A weighted sum multiplies each standardised preference by its weight and adds the results. With nonnegative weights summing to one, an input range from zero to one produces a score in the same range. The weights express judgements. Correlated criteria such as distance and travel time can accidentally give one issue extra influence.

**Worked example** Site A has access 0.9 and affordability 0.3. Site B has 0.6 and 0.8. Put 0.6 on access and the remaining 0.4 on affordability. A scores 0.6 × 0.9 + 0.4 × 0.3 = 0.66. B scores 0.6 × 0.6 + 0.4 × 0.8 = 0.68. The lab’s current site scores 0.6 × 0.4 + 0.4 × 0.85 = 0.58. The difference is small enough to investigate sensitivity.

**Try it** Raise access weight to 0.8 and reduce affordability weight to 0.2. Compute the new ranking. State a stakeholder perspective each weighting might represent.

<details>
<summary>Compare your approach</summary>

A becomes 0.78, B becomes 0.64 and the current site falls to 0.49. Someone collecting equipment several times a day might favour the higher access weight. A team maintaining the service on a tight budget might prefer the lower one. Ask both groups before assuming their priorities.

</details>

**Explore** [Site selector](https://dmoliveira.github.io/geography-atlas/#/lab/design) · Set access to 60% and leave every site eligible. Calculate the gap between Hall B and Hall A. Solve for the increase in A’s access score that would erase that gap with affordability unchanged.

<details>
<summary>Check your observation</summary>

B scores 0.68 and A scores 0.66. At a weight of 0.6 the required increase is 0.02 ÷ 0.6, about 0.0333. A would need an access score of about 0.9333 to tie.

</details>

**Quick check** A site scores 0.8 on access and 0.3 on affordability. The access weight is 0.7 and the two weights sum to one. What is its score?

- A. 0.55
- B. 0.65
- C. 0.45

<details>
<summary>Answer and reasoning</summary>

**B.** The affordability weight is 1 − 0.7 = 0.3. The score is 0.7 × 0.8 + 0.3 × 0.3 = 0.56 + 0.09 = 0.65.

- **If you chose A** A simple average uses equal weights. Here access has more influence than affordability.
- **If you chose C** This result assigns the larger weight to affordability. Match the 0.7 weight to its stated criterion.

</details>

## 05 · Sensitivity and break-even points

A sensitivity test varies one assumption at a time or compares scenarios. For two criteria with weights w and 1 − w, each option’s score is a straight line in w. The crossing point gives a precise statement about when the ranking changes. An option that wins over only a narrow range needs a carefully justified preference.

**Worked example** With scores A = 0.3 + 0.6w and B = 0.8 − 0.2w, equality means 0.8w = 0.5. The break-even weight is 0.625. Above that value A wins. Below that point B beats A. Now include the current site. Its line 0.85 − 0.45w meets B at w = 0.20. With all three eligible, the current site actually wins below 20% access weight.

**Try it** Suppose A’s access score falls from 0.9 to 0.8. Derive its new line and find the new break-even point using the same B. What does the shift say?

<details>
<summary>Compare your approach</summary>

This is a new scenario to solve on paper. The lab keeps its original input scores. A now scores 0.3 + 0.5w. Solving 0.7w = 0.5 gives about 0.714. A needs a larger emphasis on access to overcome its weaker affordability.

</details>

**Explore** [Site selector](https://dmoliveira.github.io/geography-atlas/#/lab/design) · Inspect the lower crossing of the lines for Hall B and the current site. Try 19.5%, 20% and 20.5% access weight. How would a report using only 0%, 60% and 100% hide this decision?

<details>
<summary>Check your observation</summary>

The current site leads below 20%, the pair tie at 0.76 at 20% and Hall B leads just above it. A coarse set of scenarios reveals a change of winner but gives poor evidence about where it occurs.

</details>

**Quick check** At 10% access weight, Hall A scores 0.36, Hall B scores 0.78 and the current site scores 0.805. All are eligible. What wins?

- A. The current site at 0.805
- B. Hall B with a score of 0.78
- C. Hall A with a score of 0.36

<details>
<summary>Answer and reasoning</summary>

**A.** The current site has the largest score. The A–B crossover alone tells us nothing about whether either beats the baseline at a low access weight.

- **If you chose B** B does beat A. Have you compared it with the option of staying in the current location?
- **If you chose C** The input travel time was converted to preference scores. A higher combined preference is better under this rule.

</details>

## 06 · Designing for disruption

Infrastructure performance changes when a link fails or demand shifts. Compare a normal scenario with plausible disruptions using the same metrics. A resilient design might sacrifice a small amount of everyday efficiency to avoid a large service loss. Where reliable probabilities are unavailable, report separate scenarios instead of inventing expected values.

**Worked example** Route A takes 12 minutes normally and 40 during a closure. Route B takes 16 and 21 minutes. If the closure probability is 0.1, weight the normal time by 0.9 and the disrupted time by 0.1. For A that gives 0.9 × 12 + 0.1 × 40 = 14.8 minutes. B averages 16.5 minutes. B has the better worst case.

**Try it** Find the closure probability that gives equal expected travel times. Describe the recommendation if the decision maker instead requires a worst-case time below 30 minutes in these scenarios.

<details>
<summary>Compare your approach</summary>

Solve 12 + 28p = 16 + 5p to get p = 4 ÷ 23, about 0.174. With the stated worst-case constraint only B qualifies. The probability was hypothetical and must be supported before practical use.

</details>

**Explore** [Route planner](https://dmoliveira.github.io/geography-atlas/#/lab/routing) · Use B as the origin and compare destinations D and E. Record times with both crossings open and with the north crossing closed. Which destination minimises the worst time across these two scenarios?

<details>
<summary>Check your observation</summary>

D takes 4 or 13 minutes while E takes 7 or 10. D is quicker normally. E has the smaller worst time, 10 minutes. The choice depends on whether those scenarios and that definition of resilience are appropriate.

</details>

**Quick check** Route B takes 16 minutes normally and 21 during a closure. With a hypothetical closure probability of 0.4, what is its expected travel time?

- A. 19 minutes
- B. 18.5 minutes
- C. 18 minutes

<details>
<summary>Answer and reasoning</summary>

**C.** The normal scenario has probability 0.6. Add 0.6 × 16 and 0.4 × 21 to get 18 minutes. This is a mean over scenarios.

- **If you chose A** This weights the longer trip by 0.6. Check which scenario has probability 0.4.
- **If you chose B** This is the midpoint. It would fit equally likely scenarios, but the closure is less likely here.

</details>

## 07 · Whose benefit counts?

Aggregate performance can conceal uneven outcomes. Report changes by affected group and geography using suitable privacy safeguards. A weighted average accounts for group size. A worst-group measure highlights a different concern. Invite people to examine whether the chosen categories and travel assumptions reflect their experience.

**Worked example** Eighty students save three minutes while twenty students lose five. Total saving is 240 − 100 = 140 person-minutes, or 1.4 minutes per student. An average improvement coexists with a substantial loss for one group.

**Try it** Propose a second design in which everyone saves one minute. Compare mean saving and the minimum individual saving between the two. Write a two-sentence recommendation under a no-loss constraint.

<details>
<summary>Compare your approach</summary>

The first option wins on mean gain at 1.4 minutes but loses on the minimum at −5. The second delivers a minimum and average gain of one minute. A possible brief reads “Choose the second option because every student saves one minute. We give up 0.4 minutes of mean saving to avoid a five-minute loss for twenty students.”

</details>

**Explore** [A city in numbers](https://dmoliveira.github.io/geography-atlas/#/lab/people) · A team can serve 50 previously unserved households in one district. Compare Harbour with Lake. What share of each district’s households would gain service? Write one reason to consult residents before choosing.

<details>
<summary>Check your observation</summary>

The gain is 50 ÷ 1,250 = 4 percentage points in Harbour, versus 50 ÷ 320 = 15.625 points in Lake. The same number benefits. Existing barriers, service quality and unmet needs may differ between the districts.

</details>

**Quick check** Eighty users save 3 minutes each and twenty lose 5 each. A rule forbids any user losing time. What follows?

- A. The proposal passes because total savings are positive
- B. The proposal fails despite a positive mean saving
- C. The proposal passes because 80% of users gain

<details>
<summary>Answer and reasoning</summary>

**B.** The mean is (80 × 3 − 20 × 5) ÷ 100 = 1.4 minutes saved. Twenty people still lose five minutes each, violating the constraint.

- **If you chose A** The aggregate gain is real, but the eligibility rule refers to each individual. Check the least favourable outcome.
- **If you chose C** A majority rule would allow some losses. Which people are protected by the stated no-loss condition?

</details>

## 08 · A reproducible map brief

A decision map should make the evidence traceable. Label place, units, dates, scale and data gaps. Provide a text summary, source credits, transformation steps and enough numbers to reproduce a key claim. Distinguish observations from scenario assumptions. A recommendation should include the conditions under which you would revise it.

**Worked example** A sample caption reads “At 60% access weight, Hall B scores 0.68, ahead of A at 0.66 and the current site at 0.58. A takes the lead above 62.5% if all sites remain eligible. Scores use simulated access and affordability. Recheck the ranking if a field walk reveals a blocked entrance.” Include the three input rows alongside the map.

**Try it** Produce a one-page brief using a lab result. Include a comparison, one uncertainty, a disconfirming test and instructions for reproducing the figure. Ask a peer to identify the weakest assumption.

<details>
<summary>Compare your approach</summary>

A strong brief connects the map to a concrete choice. Include the baseline, source or synthetic label, model version, weights, exclusions and a counter-scenario. Revise the caption if the peer cannot reconstruct the ranking.

</details>

**Explore** [Site selector](https://dmoliveira.github.io/geography-atlas/#/lab/design) · Set 62.5% access with all sites eligible. Export the scores and copy the experiment link. Reopen it in another tab. Can the reader reproduce the outcome from the CSV without knowing your preferred site?

<details>
<summary>Check your observation</summary>

Hall A and Hall B tie at 0.675. The current site scores 0.56875 before rounding. Report both winners, identify the weights and exclusions, and explain what evidence would justify a tie-break.

</details>

**Quick check** A report recommends B at 60% access weight. What would let a reader verify the claim that A takes over above 62.5%?

- A. The two rounded final scores at the original 60% setting
- B. A map of the winning site and the number of users in its catchment
- C. All site scores by criterion, the weighting rule and eligibility conditions

<details>
<summary>Answer and reasoning</summary>

**C.** The components and rule let a reader reconstruct each score line. Eligibility and the baseline determine whether an intersection actually changes the winner.

- **If you chose A** One weighted result per site cannot recover both component values. What would you need to recompute scores at a new weight?
- **If you chose B** A catchment is helpful context. It does not describe how competing sites trade access against affordability when the weight changes.

</details>
