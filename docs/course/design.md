# Engineering decisions

## 01 · Frame the decision

Start a geographic design study with a decision someone could actually make. Name the alternatives, affected people, horizon, constraints and evidence. Distinguish a measurable objective from a proxy. A site close to many residents on a map may have poor walking access. Keep a record of what would change the recommendation.

### Name the decision and the alternative to changing anything

A map can show dozens of attractive sites. A decision begins with the action someone can take. A campus committee might approve one equipment locker, relocate an existing one or keep the current arrangement. The current arrangement is the baseline. Include its costs and performance in the comparison.

Write the purpose in terms of users. “Reduce the time spent collecting equipment” can be measured. “Place the locker near the middle of campus” is a possible way to achieve that goal. A fence or a timetable can make a central site inconvenient. The geographic centre is a hypothesis to test.

Specify the unit of analysis. A building can produce one hundred collections a week because a hundred people visit once or because ten people visit repeatedly. An average per collection weights frequent trips more heavily. An average per person answers a different question.

### Choose evidence at the scale of the decision

Measure access from the actual entrances on a network. Check the route when people need the service. A path that is open in the morning may close after a class ends. Add waiting and transfer time where relevant. A walk measured at midday can be a poor guide to an evening collection.

Ask the people who use the service what they experience. Someone carrying equipment may prefer a longer route without stairs. Another person may value opening hours more than distance. Record these considerations before reducing them to scores.

### Set a test for improvement

State the result that would justify a change. For example, require a shorter mean collection trip and no increase for the worst-served building. Compare each alternative with the same baseline under the same assumptions. If no site passes, describe the trade-off and reconsider the design.

### Count time per trip and time per person

One campus technician collects tools ten times a week. Nine other students each collect tools once. A proposed locker would save the technician five minutes per collection but add one minute to each student’s trip. Should the committee call this an improvement?

Across the 19 weekly collections the total saving is 50 − 9 = 41 minutes. The mean saving per collection is about 2.16 minutes. Give each person equal weight and average their change per trip. The technician saves five minutes per trip and nine people each lose one. That mean is −0.4 minutes.

Both calculations use the same trips. The committee should say whether its goal is to reduce the total time spent collecting equipment or to improve the typical user’s journey. A map can show the number of trips per building beside the number of people making them.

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

### A locker for three campus buildings

A committee compares the current locker with a proposed one. The table gives invented one-way travel times in minutes and expected weekly collections. Assume the same number of visits under both arrangements.

| Building | Trips | Current | Proposed |
| --- | --- | --- | --- |
| Studio | 40 | 8 min | 5 min |
| Library | 20 | 6 min | 4 min |
| Workshop | 10 | 12 min | 16 min |

**1. Define the baseline** Calculate the current and proposed weekly travel totals. What is the change per collection?

<details>
<summary>Check step 1</summary>

Current travel is 40 × 8 + 20 × 6 + 10 × 12 = 560 minutes. The proposal gives 40 × 5 + 20 × 4 + 10 × 16 = 440 minutes. The saving is 120 minutes across 70 trips, or about 1.71 minutes per collection.

</details>

**2. Test the second objective** Compare the worst trip in each arrangement. Would the change pass the rule that the longest trip may not increase?

<details>
<summary>Check step 2</summary>

The longest trip grows from 12 minutes to 16. The proposal fails that condition even though the mean improves. The workshop accounts for ten trips a week and loses four minutes on each. A route improvement there could change the decision.

</details>

**3. Write the next question** Draft a short request for evidence from workshop users. Identify a measurement that could make the new site eligible under both objectives.

<details>
<summary>Check step 3</summary>

Ask when people collect equipment, which entrance they use and what prevents a shorter route. Test whether a different open pathway can reduce the workshop time to 12 minutes or less at the relevant hours. At 12 minutes the other savings remain and the longest trip matches the baseline.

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

**Challenge** One person saves four minutes on each of eight weekly visits. Two other people lose two minutes each on their single visits. What is the weekly saving across everyone?

- A. 28 minutes
- B. Zero minutes
- C. 32 minutes

<details>
<summary>Answer and reasoning</summary>

**A.** The frequent visitor saves 8 × 4 = 32 minutes. The other two lose four minutes in total. The weekly saving is 28 minutes even though two of the three visitors lose time.

- **If you chose B** This would be the sum of the three per-visit changes with each person counted once. The weekly total needs the number of visits.
- **If you chose C** That is the saving for one frequent user. Include the extra time the other two visitors spend.

</details>

## 02 · Hard constraints and exclusions

A constraint determines which options are eligible. A preference changes the ranking among eligible options. Convert hard geographic constraints into explicit tests or masks. Keep unknown status separate from confirmed inclusion. A high score on one preference should never silently cancel a mandatory requirement.

### Write a test that can fail

A site constraint needs a measurable condition. “Enough room” leaves the decision ambiguous. “At least 8 m² of verified free floor area” tells the survey team what to measure and where the cutoff lies. The actual threshold should come from the design brief.

Some constraints describe location. A path may have to connect to a step-free entrance. Some describe time. The building may have to open throughout a lesson period. Others concern permission or capacity. A site can be near a building and unavailable to its users.

A preference can give extra credit for a short trip. A hard requirement such as verified access determines whether the site can be scored at all. Keeping the eligibility tests visible prevents a large gain in one preference from hiding a failed requirement.

### Represent unknowns explicitly

For a set of mandatory tests, one confirmed failure is enough to exclude the option. If all tests pass, the site is eligible. If no test fails and at least one is unresolved, the site is pending. Keep every failed and unknown condition for review.

A map can show eligible places, confirmed exclusions and unresolved sites with different symbols. A blank area should have a documented meaning. If a source layer is incomplete, missing evidence cannot establish that a condition passes.

### Test the boundary of a requirement

An inclusive floor area requirement allows a measured value of exactly 8 m². If the estimate is 8.0 m² with an uncertainty of 0.2 m², the actual value could be smaller. A conservative classroom rule can require the lower bound to meet the threshold. Write the decision rule before examining the sites.

### Test an entrance with alternative routes

A building has a ramp at the east entrance and a lift at the west entrance. The committee requires at least one verified step-free route that is open throughout the collection period. Two routes might satisfy that condition. Each route has its own required links.

The east gate is locked during evening classes. That route fails the time test. The west door is open, but nobody has verified that its lift operates in the evening. The building is pending. If the lift works, the west route can pass. If it fails and there is no third route, the building fails.

Break the test into two levels. Within a route every required link must pass. Across alternative routes, any one complete pass meets the access condition. Record which link needs checking next. This avoids treating one blocked route as evidence that the whole site is inaccessible.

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

### Eligibility for the campus locker

The committee requires permission, a verified step-free path and at least 8 m² of usable floor area. All three conditions are mandatory. Treat the area figures as exact for the first two steps.

| Candidate | Permission | Step-free path | Area |
| --- | --- | --- | --- |
| North | Yes | Yes | 8.0 m² |
| East | Yes | Unknown | 12 m² |
| West | No | Yes | 14 m² |
| South | Yes | Yes | 7.5 m² |

**1. Apply the tests** Classify the four candidates. Record the reason for every pending or excluded decision.

<details>
<summary>Check step 1</summary>

North is eligible and meets the area threshold exactly. East is pending because its path is unverified. West is excluded for lack of permission. South is excluded because it has only 7.5 m². The two largest rooms are unavailable for immediate selection.

</details>

**2. Plan the next survey** Which single check could add another site without changing any requirement? Would another area measurement alone make West eligible?

<details>
<summary>Check step 2</summary>

Verifying the path at East could make it eligible. The area at West already exceeds the threshold. It needs permission. An extra half square metre at South would help only if that space were genuinely available and verified.

</details>

**3. Include uncertainty** North is measured again at 8.0 ± 0.2 m². Apply a rule that requires the lower bound to reach 8 m². How should the committee record North?

<details>
<summary>Check step 3</summary>

The interval is 7.8 to 8.2 m². The lower bound falls short. Mark North pending verification because the interval crosses the threshold. Under the stated conservative rule it cannot yet be approved. A more precise survey or a change in layout could resolve the question.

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

**Challenge** All other site requirements pass. The north path fails a step-free check, the south path passes every check and the east path is unverified. At least one verified path is required. What is the site’s status?

- A. Excluded
- B. Pending
- C. Eligible

<details>
<summary>Answer and reasoning</summary>

**C.** The south path meets every requirement. One verified route is sufficient under this policy, so the failure and uncertainty on the other paths do not prevent eligibility.

- **If you chose A** The north path fails. The policy asks whether any complete route passes, so inspect the south path.
- **If you chose B** Uncertainty on the east path matters if there is no verified alternative. Check whether the south path already meets the requirement.

</details>

## 03 · Normalising unlike measurements

Travel time, cost and service quality use different units. Convert each into a comparable preference score using documented reference levels and direction. For a lower-is-better time with a best value of 5 and a worst value of 25 minutes, use (25 − time) ÷ 20, clipped to the interval from zero to one. This assumes a linear trade-off inside the range.

### Convert a measurement into a preference

A ten-minute walk is a measurement. A score of 0.75 for that walk expresses a judgement about how good it is. To obtain the score, choose a reference interval and decide how benefit changes within it. A higher number should mean more desirable for every criterion that enters the weighted sum.

For a benefit such as opening hours, subtract the low reference value and divide by the span. For a cost such as travel time, subtract the observation from the high reference value and divide by the span. Clip the result to zero or one outside the range. State the units and endpoints.

A linear rule assumes that each minute has the same value inside the interval. A waiting time just beyond a class break may matter much more than an extra minute in a free afternoon. In that case use an explicit threshold or a curve that changes slope.

### Keep the scale stable

When the best and worst values come from the current candidates, adding another option can change all the existing scores. Fixed references allow comparisons across different sets of sites. They also give the committee a chance to justify what counts as good or poor.

A zero-width interval cannot support division. If all measured sites have the same travel time, the criterion does not distinguish them. Keep the shared measurement visible and use a documented scoring policy.

### Test the direction in code

The function below scores a cost between a lower and an upper reference. A result above one is clipped to one. Check the endpoints and a value halfway between them. Then reverse the inputs to see why the guard is needed.

```js
function score(minutes, best, worst) {
  if (best >= worst) throw new RangeError("Invalid interval")
  const raw = (worst - minutes) / (worst - best)
  return Math.max(0, Math.min(1, raw))
}
console.log([4, 8, 12, 20, 25].map(t => score(t, 4, 20)))
```

### Score a journey with a deadline

A student has a ten-minute break. The committee values any journey of ten minutes or less equally. Between ten and twenty minutes the score falls evenly from one to zero. Longer journeys stay at zero. This is a piecewise rule because the calculation changes at specified times.

At eight minutes the score is one. At 14 minutes, four of the ten minutes in the declining part have elapsed, leaving a score of 0.6. At 22 minutes the score is zero. Draw the three pieces and check that they meet at ten and twenty.

Compare this with a linear score that falls from one at five minutes to zero at 25. An improvement from ten to eight minutes earns extra points under that rule. It earns none under the break-based rule. Choosing a curve requires evidence about which delays affect users.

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

### Comparing three service locations

A service should minimise travel time and maximise opening hours. Use a time scale with best 4 and worst 20 minutes. Use an hours scale with worst 4 and best 12 hours per day. Clip the scores to the interval from zero to one.

| Site | Walk | Open per day |
| --- | --- | --- |
| A | 8 min | 6 h |
| B | 12 min | 10 h |
| C | 20 min | 12 h |

**1. Score access** Calculate the three walk scores. What does a one-minute improvement mean inside this scale?

<details>
<summary>Check step 1</summary>

The span is 16 minutes. A scores 12 ÷ 16 = 0.75, B scores 8 ÷ 16 = 0.5 and C scores zero. An improvement of one minute within the interval adds 1 ÷ 16 = 0.0625 to the score.

</details>

**2. Score opening hours** Use the benefit direction. Compare the sites if both criteria carry equal weight.

<details>
<summary>Check step 2</summary>

The span is eight hours. A scores 2 ÷ 8 = 0.25, B scores 6 ÷ 8 = 0.75 and C scores one. The equal-weight totals are 0.50, 0.625 and 0.50. B leads. A and C tie for different reasons.

</details>

**3. Try a more generous time range** Keep the best value at four minutes but move the worst to 28 minutes. Recalculate C. Has its walk changed?

<details>
<summary>Check step 3</summary>

C now scores (28 − 20) ÷ 24 ≈ 0.333 for time and about 0.667 overall. It still takes 20 minutes to reach. Its apparent improvement comes entirely from the new reference. The comparison needs the scale as well as the raw times.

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

**Challenge** A service gives full credit for trips up to 12 minutes, then reduces the score evenly to zero at 20 minutes. What score does a 14-minute trip receive?

- A. 0.25
- B. 0.75
- C. 0.70

<details>
<summary>Answer and reasoning</summary>

**B.** The declining interval spans eight minutes. A 14-minute trip is two minutes into it, so the score is 1 − 2 ÷ 8 = 0.75.

- **If you chose A** Two minutes have elapsed out of an eight-minute decline. That fraction is the amount lost from the original score.
- **If you chose C** This divides the trip by the upper limit. Start measuring the decline at 12 minutes and use the width of that interval.

</details>

## 04 · Weighted site selection

A weighted sum multiplies each standardised preference by its weight and adds the results. With nonnegative weights summing to one, an input range from zero to one produces a score in the same range. The weights express judgements. Correlated criteria such as distance and travel time can accidentally give one issue extra influence.

### Check whether a trade-off is intended

A weighted sum lets a gain on one criterion compensate for a loss on another. A committee may accept a slightly longer trip for a large cost saving. It may also require permission and a step-free route regardless of cost. Apply those hard conditions before calculating any weighted scores.

Ask what change in each criterion matters. A weight of 60% for access gives the change from the worst to the best access score 60% of the available points. If the definition of access changes, the meaning of that weight changes with it.

Keep the contribution of each criterion visible. A single overall score can hide two sites with very different strengths. A reader should be able to see which gain made the difference.

### Look for duplicated evidence

Imagine a model with distance, walking time and cost. If walking time is calculated directly from distance at a fixed speed, two criteria describe the same feature. Giving them separate weights may count access twice.

Draw a small tree of objectives. Give access a total weight, then divide it among genuinely different measures such as travel time and the availability of a step-free route. If the latter is a hard requirement, keep it outside the score.

### Check the ranking before making a recommendation

A site that is at least as good as another on every criterion and strictly better on one dominates it. With positive weights, it must score higher. If a calculation reverses that order, inspect the units, directions and formula.

A small lead deserves a sensitivity test. Check the ranking with unrounded scores. If reported inputs have limited precision, consider the range of scores they could imply. Report ties explicitly.

### Ask what a weight buys

A committee is comparing two changes. One would improve access from its worst to its best defined level. The other would make the same full improvement in affordability. Asking which of these changes matters more is called swing weighting. It ties the weights to the actual range of each criterion.

Suppose the members judge the access improvement worth 100 points and the affordability improvement worth 50. Divide by the total to obtain weights of two thirds and one third. A gain of 0.10 in access would offset a loss of 0.20 in affordability in this additive model.

Now narrow the access scale to cover only trips from eight to ten minutes. The original comparison might have concerned trips from five to 25 minutes. The full improvement has changed. Ask the question again before reusing the weights.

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

### Three sites in the selector

These are the preference scores used by the site lab. Both columns run from zero to one with larger values preferred. Begin with every site eligible and a weight of 60% on access.

| Site | Access | Affordability |
| --- | --- | --- |
| Hall A | 0.90 | 0.30 |
| Hall B | 0.60 | 0.80 |
| Current site | 0.40 | 0.85 |

**1. Separate the contributions** Write the access and affordability contributions for each site. How much of Hall A's score comes from access?

<details>
<summary>Check step 1</summary>

A gets 0.54 and 0.12, totalling 0.66. B gets 0.36 and 0.32, totalling 0.68. The current site gets 0.24 and 0.34, totalling 0.58. A's access contribution is 0.54 ÷ 0.66 ≈ 82% of its achieved score. The weight is 60% of the possible score.

</details>

**2. Test a duplicated criterion** Someone adds a distance column identical to access and gives all three equal weights. Recalculate the ranking. What effective access weight does this create?

<details>
<summary>Check step 2</summary>

Access now gets two thirds of the weight. A scores (0.90 + 0.90 + 0.30) ÷ 3 = 0.70. B scores about 0.667 and the current site 0.55. A takes the lead. The duplicated evidence changed the decision without adding a new observation.

</details>

**3. Recover the original trade-off** Keep both access columns for reporting. How could the weights preserve the original ranking? What would you put in the methods note?

<details>
<summary>Check step 3</summary>

Give each access column 30% and affordability 40%. The two access contributions sum to the original 60% contribution. Explain that the two columns represent the same measure in this test. A clearer report would give the single access score and retain distance as supporting evidence.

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

**Challenge** The committee gives the full access improvement 80 points and the full affordability improvement 20. A site gains 0.05 in access. What affordability loss exactly offsets that gain?

- A. 0.20
- B. 0.05
- C. 0.0125

<details>
<summary>Answer and reasoning</summary>

**A.** The gain contributes 0.8 × 0.05 = 0.04 to the total score. An affordability loss of 0.20 contributes −0.2 × 0.20 = −0.04. They cancel under the stated weights.

- **If you chose B** Equal changes would cancel with equal weights. Here access carries four times the weight of affordability.
- **If you chose C** Multiplying by the smaller weight ratio makes the loss too small. Divide the weighted gain by the affordability weight.

</details>

## 05 · Sensitivity and break-even points

A sensitivity test varies one assumption at a time or compares scenarios. For two criteria with weights w and 1 − w, each option’s score is a straight line in w. The crossing point gives a precise statement about when the ranking changes. An option that wins over only a narrow range needs a carefully justified preference.

### Read a score line

For a site with access a and affordability b, its score at access weight w is b + w × (a − b). At weight zero the line starts at b. At weight one it ends at a. The slope tells you how much the score changes when access gets more emphasis.

Draw each line on the same axes. The site with the highest line at a chosen weight wins among eligible options. Where two lines cross, the two sites tie. A third site could still sit above both, so check every candidate at each intersection.

Two lines with the same slope are parallel. They can coincide for every weight if their starting points also match. If an algebraic crossing falls outside the interval from zero to one, it cannot change the decision under the permitted weights.

### Bound the uncertainty

A committee might agree that the access weight should be between 0.50 and 0.70. A site that wins across that whole interval is less sensitive to this particular choice. A crossing inside the interval signals a real disagreement that more decimal places cannot settle.

Vary the measurements too. A route estimate may change after a new crossing opens. A revised cost may move the affordability score. Test these separately to see which assumptions matter most, then try plausible combinations.

### Report a range and a trigger

Give the recommended site, the weight interval where it leads and the first condition that would change the decision. If two sites tie, name both and describe the agreed tie policy. A change in eligibility can remove a line entirely.

### Prove a ranking holds across an interval

Suppose a committee accepts access weights from 30% to 50%. Check the course’s three score lines at both ends. At 30% the scores for A, B and the current site are 0.48, 0.74 and 0.715. At 50% they are 0.60, 0.70 and 0.625. B wins at both ends.

Could A or the current site take the lead somewhere in the middle? Subtract each rival’s score from B’s. Each difference is a straight line. If a difference is positive at both ends, any intermediate value is a weighted average of those two positive differences. It must stay positive.

This proves the ranking across the whole interval with two calculations per alternative. It relies on fixed eligibility and linear scores. If a candidate becomes unavailable at a particular weight, or if the scoring curve has a bend, check the resulting pieces separately.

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

### When the ranking moves

A committee compares three illustrative sites. Preferences are already on a common scale. Access weight is w and affordability weight is 1 − w. All sites pass the hard requirements.

| Site | Access | Affordability |
| --- | --- | --- |
| East | 0.9 | 0.3 |
| West | 0.5 | 0.9 |
| Centre | 0.7 | 0.7 |

**1. Write the three lines** Find each score at w = 0.5. Which site wins? Which pair crosses there?

<details>
<summary>Check step 1</summary>

East scores 0.3 + 0.6w, West scores 0.9 − 0.4w and Centre stays at 0.7. At 0.5 the values are 0.6, 0.7 and 0.7. West and Centre tie for first place.

</details>

**2. Locate every change of winner** Find the crossings of East with West and Centre. Does every crossing change the recommendation?

<details>
<summary>Check step 2</summary>

East meets West at 0.3 + 0.6w = 0.9 − 0.4w, giving w = 0.6. Both score 0.66, below Centre. East meets Centre at w = 0.4 ÷ 0.6 = two thirds. West leads below 0.5. Centre leads between 0.5 and two thirds. East leads above two thirds. The endpoints are ties.

</details>

**3. Test a revised cost** East's affordability falls to 0.2. Recompute its crossing with Centre. Would East lead anywhere in the committee's preferred range from 0.50 to 0.70?

<details>
<summary>Check step 3</summary>

The new East line is 0.2 + 0.7w. It meets Centre at 0.5 ÷ 0.7 ≈ 0.714. It stays below Centre throughout the preferred range. West ties Centre at the lower endpoint. Centre is the only site that remains among the winners throughout this interval.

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

**Challenge** The same two eligible sites have linear score lines. A leads B by 0.02 at the lower weight and by 0.08 at the upper weight. What is the lead at the midpoint of the interval?

- A. 0.10
- B. It could be negative
- C. 0.05

<details>
<summary>Answer and reasoning</summary>

**C.** The difference between two linear functions is linear. Halfway between the weights, the lead is the average of the endpoint margins, (0.02 + 0.08) ÷ 2 = 0.05.

- **If you chose A** That is the sum of the two endpoint margins. The midpoint lies halfway between the two values.
- **If you chose B** A linear difference with two positive endpoints stays positive throughout the interval. A bend in the score curve could change that property.

</details>

## 06 · Designing for disruption

Infrastructure performance changes when a link fails or demand shifts. Compare a normal scenario with plausible disruptions using the same metrics. A resilient design might sacrifice a small amount of everyday efficiency to avoid a large service loss. Where reliable probabilities are unavailable, report separate scenarios instead of inventing expected values.

### Describe a disruption before assigning it a probability

A route can lose a bridge, an entrance or a scheduled service. Describe the condition that changes, the time it lasts and who still has a route. Two different interruptions may share a cause. A storm could close both crossings on the same day.

Compare the same measure in every scenario. If you report minutes per trip for normal operation, use minutes per trip for the disruption too. Keep unreachable journeys separate. If you want a loss function that includes them, explain the consequence you assigned.

### Choose the decision rule

Expected travel time is a probability-weighted mean across scenarios. The probabilities must be nonnegative and sum to one. A probability per year and a probability per journey cannot be used interchangeably. A single closure can affect many journeys.

A worst-case rule compares the largest cost for each design. A regret rule compares each cost with the best available choice in that scenario. Regret measures the extra cost paid by having selected a design before knowing which scenario would occur.

For minimum maximum regret, compute the regret in each cell of the table. Take the largest regret in each candidate's column and choose the smallest of those. This comparison does not require probabilities. It does require a defensible list of scenarios and alternatives.

### Examine the alternatives

A candidate can have the best everyday service and the worst service during a closure. A second option can perform reasonably under both conditions. A third may be worth considering even if it never wins a single scenario. It can limit the cost of choosing before conditions are known.

### Count journeys that miss a deadline

A service has to deliver a parcel in 20 minutes. Route A takes 12 minutes on nine trips out of ten and 35 minutes on the remaining trip. Route B always takes 18 minutes. A has the shorter mean time, 14.3 minutes. B meets the deadline on every trip in this scenario.

Now count the missed deadlines. A succeeds 90% of the time. If the committee requires at least 95% of trips to arrive on time, only B passes. Changing the deadline to 40 minutes would let both routes pass, so the choice of threshold matters.

For an actual timetable, use observations from the hours and days when the service operates. Include cancelled journeys among failures if the aim is reliable completion. A travel-time average over completed trips can hide the very failures a service standard is meant to detect.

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

### Three designs under a crossing closure

The table gives hypothetical one-way minutes per trip. The two scenarios are exhaustive for this exercise. Every trip remains possible. Initially assume a closure affects one journey in ten.

| Design | Normal | Closure |
| --- | --- | --- |
| A | 10 min | 32 min |
| B | 15 min | 20 min |
| C | 17 min | 17 min |

**1. Calculate expected times** Find the average for each design using a closure probability of 0.10. Compare the result with the smallest worst-case time.

<details>
<summary>Check step 1</summary>

A averages 0.9 × 10 + 0.1 × 32 = 12.2 minutes. B averages 15.5 and C averages 17. A wins on expected time. The worst cases are 32, 20 and 17, so C wins under the worst-case rule.

</details>

**2. Compare regret** In each scenario, subtract the fastest time from each design's time. Which design minimises the maximum regret?

<details>
<summary>Check step 2</summary>

The best normal time is ten and the best closure time is seventeen. A's regrets are zero and 15. B's are five and three. C's are seven and zero. The maximum regrets are 15, five and seven. B has the smallest maximum regret even though it never gives the fastest trip.

</details>

**3. Change the evidence** Suppose the closure probability is unknown but could lie anywhere between zero and 0.5. Find where A and B tie on expected time. Is one of them cheaper throughout the interval?

<details>
<summary>Check step 3</summary>

A gives 10 + 22p and B gives 15 + 5p. They tie at p = 5 ÷ 17 ≈ 0.294. A wins below that value and B above it. Neither wins throughout. At p = 0.5, B averages 17.5 minutes and C at 17 is faster still. A recommendation needs the relevant decision rule and credible assumptions.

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

**Challenge** In a trial of 20 scheduled journeys, 17 arrive on time, two arrive late and one is cancelled. What proportion of scheduled journeys met the deadline?

- A. 90%
- B. 85%
- C. About 89%

<details>
<summary>Answer and reasoning</summary>

**B.** Seventeen of the 20 scheduled journeys arrived on time, giving 17 ÷ 20 = 85%. The cancellation is a failure under this definition of service.

- **If you chose A** Eighteen would be the minimum number of successes for 90%. Count only journeys that met the deadline.
- **If you chose C** This divides by the 19 completed trips. The requested denominator includes the cancelled trip.

</details>

## 07 · Whose benefit counts?

Aggregate performance can conceal uneven outcomes. Report changes by affected group and geography using suitable privacy safeguards. A weighted average accounts for group size. A worst-group measure highlights a different concern. Invite people to examine whether the chosen categories and travel assumptions reflect their experience.

### Follow the change for each group

Start with a baseline travel time for each group. Subtract the proposed time from that baseline. A positive number is a saving. A negative number is a loss. Report the change in minutes and, where useful, relative to the original time.

The same five-minute saving has a different meaning on a ten-minute journey and a fifty-minute journey. The first is a 50% reduction and the second is a 10% reduction. A percentage change is undefined when the baseline is zero. Keep the original quantities beside the percentages.

### Compare three ways to value access

An average per person weights a large group more heavily because it represents more users. A simple mean of group averages treats every group equally. A minimum saving asks how the least improved group fares. These measures can rank the same options differently.

A no-loss rule requires every group to have a nonnegative change. It sets a threshold on the distribution. A target for the longest remaining trip asks a different question. A group can gain time and still face the longest journey.

### Inspect what each group contains

A building average can hide a long trip for someone using a different entrance or travelling after a gate closes. Check variation within each group. Ask whether the comparison reflects the routes and times people actually use.

When reporting small groups, keep the public results broad enough to protect people. Record the method for reviewing individual access separately. Avoid treating a group mean as a guarantee for each person.

### Inspect a change within a group

A workshop has four users. Their current travel times are 5, 5, 15 and 15 minutes. Under a proposal they would be 3, 3, 10 and 20 minutes, in the same order. The group mean falls from ten to nine minutes. The longest trip increases by five minutes.

Match each proposed journey to its baseline. The savings are 2, 2, 5 and −5 minutes. Three users gain and one loses. A map that colours the workshop by its mean saving of one minute would hide the loss.

Compare the distribution at a threshold of 15 minutes. All four currently meet it. Only three meet it under the proposal. The committee might retain the original site, seek a new path or choose another threshold. These are fictional journeys. Responsible reporting of real journeys needs a privacy review.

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

### A campus service for three groups

Each person makes one trip in the period. The table gives fictional minutes per trip, assumed identical within each group for this exercise. Compare two proposals with the existing service. Proposal B saves exactly two minutes for every person in all three groups.

| Group | People | Current | Proposal A |
| --- | --- | --- | --- |
| Studio | 60 | 12 min | 8 min |
| Library | 30 | 9 min | 8 min |
| Workshop | 10 | 15 min | 20 min |

**1. Calculate the savings** Find the change for each group under A and the mean saving per person. Compare it with B.

<details>
<summary>Check step 1</summary>

A saves four minutes in Studio and one in Library. Workshop loses five. The total saving is 60 × 4 + 30 × 1 − 10 × 5 = 220 person-minutes. The mean is 2.2 minutes. B saves 200 person-minutes, averaging two minutes.

</details>

**2. Compare equity rules** Which proposal meets a no-loss rule? Which gives the shorter longest journey? Compare the worst journeys with the baseline.

<details>
<summary>Check step 2</summary>

B meets the no-loss rule. Its travel times are 10, 7 and 13 minutes. The longest falls from 15 to 13. Under A, Workshop rises to 20. B gives up 0.2 minutes of mean saving to avoid a five-minute loss for the workshop group.

</details>

**3. Revise A** Suppose a new entrance brings the workshop trip under A down to 15 minutes. Recalculate its mean saving and test both rules. Would this make the decision automatic?

<details>
<summary>Check step 3</summary>

Workshop now breaks even. A saves 270 person-minutes, or 2.7 per person, and meets the no-loss rule. Its longest trip remains 15 minutes. B still gives the shorter maximum of 13. The committee needs to decide whether it values the larger average saving or the shorter longest journey more.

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

**Challenge** Four users have travel times of 6, 6, 12 and 12 minutes. Their proposed times are 4, 4, 11 and 13. The deadline is 12 minutes inclusive. Which statement is supported?

- A. The mean falls but the share meeting the deadline falls too
- B. Everyone saves time
- C. The share meeting the deadline stays at 100%

<details>
<summary>Answer and reasoning</summary>

**A.** The mean falls from 36 ÷ 4 = 9 to 32 ÷ 4 = 8 minutes. The last user moves beyond the deadline. The share meeting it falls from all four to three out of four.

- **If you chose B** Compare the fourth user’s two journeys. An improvement in the average can coexist with an individual loss.
- **If you chose C** Check the proposed maximum against the inclusive deadline. The time of 13 minutes exceeds it.

</details>

## 08 · A reproducible map brief

A decision map should make the evidence traceable. Label place, units, dates, scale and data gaps. Provide a text summary, source credits, transformation steps and enough numbers to reproduce a key claim. Distinguish observations from scenario assumptions. A recommendation should include the conditions under which you would revise it.

### Give a reader enough to challenge the result

A decision brief starts with an action and a reason. Name the proposed change, the current arrangement and who is affected. Give the measure that decides the comparison. If the reader can see only a shaded map and a winning site, they cannot tell whether a nearby rival almost won.

Include a small input table and the rule used to calculate each score. Show which candidates were eligible, the units and dates of the evidence, and any transformations. State how missing observations and ties are handled. Keep original measurements beside any standardised values.

A caption should distinguish what was measured from what the scenario assumes. “The walk took eight minutes on Tuesday” describes an observation. “Everyone will take eight minutes” assumes the observation is representative. A map can make both sentences look equally certain unless you explain the difference.

### Reproduce the decision independently

Give a classmate the input table and the method without your ranking. Ask them to compute the result. If their answer differs, compare the chosen units, the bounds of the scales, the order of operations and the eligibility rule. Then check the original observations.

A link to the selector can reproduce the chosen settings. It cannot document why the weights were chosen or whether the sites are feasible. Retain the brief and the input values with the link so the calculation can be understood outside the website.

### Write a condition for revision

Identify one test that could overturn the recommendation. A blocked entrance might invalidate a site. A lower cost estimate could change a ranking. Set out the change required and say who would check it. This gives a reader a clear reason to reopen the decision.

### Make the recommendation reproducible in code

Write a test for the sentence “Hall B leads at 60% access weight.” The inputs are the three rows in the selector. Store the eligibility decision beside each site. Compute the score only for eligible rows and return all sites tied for the highest value.

Here the selector inputs have two decimal places and the weight is an integer percentage. Store both in whole units of one hundredth. Multiplying them gives a score in ten-thousandths. This makes exact ties easy to test. With a weight of 60, the highest score is 6,800 units, or 0.68.

Run the example. Change the weight to 20 and predict the two names. Then exclude Hall B and try 60 again. A useful test also includes the case where no site is eligible. An empty result should prompt a review of feasibility.

```js
const rows = [
  ['Hall A', 90, 30, true],
  ['Hall B', 60, 80, true],
  ['Current site', 40, 85, true]
]
const w = 60
const scores = rows.filter(r => r[3]).map(([name, a, b]) =>
  [name, w * a + (100 - w) * b])
const best = Math.max(...scores.map(row => row[1]))
console.log(scores.filter(row => row[1] === best)) // [['Hall B', 6800]]
```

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

### The final campus review

The campus committee uses the simulated preferences from the site selector. All three options are initially eligible. The committee gives access a 60% weight and affordability the rest. It requires a verified step-free route before approval. The two halls are candidates and the current site is the baseline.

| Site | Access | Affordability |
| --- | --- | --- |
| Hall A | 0.90 | 0.30 |
| Hall B | 0.60 | 0.80 |
| Current site | 0.40 | 0.85 |

**1. Reproduce the ranking** Use the table to calculate all three scores. Report the leading site's margin over its nearest rival and its gain over the baseline.

<details>
<summary>Check step 1</summary>

Multiply access by 0.60 and affordability by 0.40. Hall A gives 0.66, Hall B gives 0.68 and the current site gives 0.58. B leads A by 0.02 and the current site by 0.10. These are differences on a unitless scale. They cannot be read as minutes or currency.

</details>

**2. Test a disputed entrance** Hall B's step-free route can no longer be verified. Apply the eligibility rule and report the best remaining option. What should happen to B's score in the appendix?

<details>
<summary>Check step 2</summary>

Mark B pending verification and remove it from the eligible ranking. Hall A then leads the current site by 0.08. Retain B's original score and label its status. This lets a reviewer distinguish a change in eligibility from a change in preferences.

</details>

**3. Write the brief** Give a recommendation that describes the initial case, the new evidence and a practical next test. Include a way to reconstruct the reported result.

<details>
<summary>Check step 3</summary>

“At 60% access weight, the simulated scores favour Hall B by 0.02 over Hall A. Its required step-free route is now unverified. Among the remaining eligible sites, Hall A leads the current site by 0.08. Verify the route at collection times before approving a move.”

Include the table, the weighted sum and a saved experiment link with its settings. The lab can illustrate B's removal by excluding it. Record separately that the real review status is pending. Ask a peer to reproduce both rankings and inspect the evidence for the entrance.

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

**Challenge** At 20% access weight the calculated scores are 0.42 for A, 0.76 for B and 0.76 for the current site. All sites qualify. What should the test expect?

- A. Only Hall B
- B. Only the current site
- C. Hall B and the current site

<details>
<summary>Answer and reasoning</summary>

**C.** Both have the maximum score of 0.76. Returning both distinguishes a genuine tie from a ranking that depends on input order. A separate policy would be needed to choose between them.

- **If you chose A** This would require a tie-breaking rule favouring Hall B. The stated rule returns every highest-scoring site.
- **If you chose B** Keeping the current site could be a policy choice. The score comparison itself includes another site at the same value.

</details>
