# Remote sensing

## 01 · Observing Earth from a distance

Remote sensing measures energy coming from a target without touching it. Passive instruments detect naturally reflected or emitted energy. Active instruments transmit a signal and measure the return. Visible imagery relies on illumination. Thermal sensors can observe emitted radiation at night. Radar can work in darkness and many microwave wavelengths penetrate clouds.

**Worked example** To study a cloudy coast at night, a visible camera faces two obstacles. A suitable radar can supply its own illumination and see through many clouds. A dark area in that radar image could be smooth water, shadow or another low-return surface.

**Try it** Choose an instrument for measuring canopy height and another for mapping daytime colour. Identify one potential error for each.

<details>
<summary>Compare your approach</summary>

An airborne laser scanner (lidar) sends pulses of light and times their return. Subtract a ground elevation from the nearby treetop elevation to estimate canopy height. Dense leaves may hide the ground. A visible camera records colour but is affected by cloud shadows and illumination.

</details>

**Explore** [River delta](https://dmoliveira.github.io/geography-atlas/#/trip/delta) · Select Sediment plume. Write down what the image suggests, then design a field sample that could check a satellite estimate of suspended sediment. What should match between image and sample?

<details>
<summary>Check your observation</summary>

A colour change suggests a target for investigation. Match sampling time, depth and location to the satellite pass and compare several points across the plume. The illustration itself contains no calibrated reflectance.

</details>

**Quick check** You need an image of a coastline at night under dense cloud. Which instrument is most likely to return useful surface information?

- A. A passive visible-light camera on a satellite
- B. An active radar that sends microwave pulses
- C. A thermal infrared sensor looking for emitted heat

<details>
<summary>Answer and reasoning</summary>

**B.** Radar supplies its own signal and many microwave bands can penetrate cloud. A low return still needs interpretation before calling a pixel water.

- **If you chose A** A camera can record the colour of the cloud top in sunlight. Consider both the missing illumination and the cloud barrier.
- **If you chose C** Thermal instruments work at night, but thick cloud can hide the surface below. Which wavelengths pass through many clouds?

</details>

## 02 · Four kinds of resolution

Spatial resolution concerns ground detail. Spectral resolution describes the ability to distinguish wavelengths. Temporal resolution concerns repeat observations. Radiometric resolution describes the instrument’s ability to distinguish signal levels, often related to bit depth. A suitable sensor balances all four against the process under study.

**Worked example** A 30 m instrument returning daily can observe the timing of a regional change better than a 2 m instrument returning monthly. The second can separate smaller features. Clouds can reduce the number of usable observations for either sensor.

**Try it** Compare an eight-bit sensor with a twelve-bit one. How many digital values can each encode? Explain why this alone cannot determine which detects a faint signal better.

<details>
<summary>Compare your approach</summary>

Each bit can take two values. Eight bits give 2⁸ = 256 levels (0 to 255), and twelve bits give 2¹² = 4,096 (0 to 4,095). Noise, calibration and saturation may still limit effective sensitivity. Inspect actual measurement quality over a stable target.

</details>

**Explore** [Spectral mixer](https://dmoliveira.github.io/geography-atlas/#/lab/sensing) · Set near infrared to 60% and red to 20%. Raise red by one percentage point. Repeat at 6% and 2%, moving red to 3%. Why do identical input steps have unequal effects?

<details>
<summary>Check your observation</summary>

The first index drops from 0.500 to about 0.481. The second drops from 0.500 to about 0.333. The same digital increment is large compared with a weak signal.

</details>

**Quick check** Two minerals have absorption features at very close wavelengths. Which change most directly helps separate the features?

- A. Narrower wavelength bands covering those features
- B. Smaller ground pixels covering the same minerals
- C. More digital brightness levels in each existing band

<details>
<summary>Answer and reasoning</summary>

**A.** Spectral resolution describes the ability to distinguish wavelength features. The new bands must also cover the wavelengths where the minerals differ.

- **If you chose B** Finer ground sampling can separate adjacent patches of rock. The difficulty here is distinguishing nearby wavelengths within a spectrum.
- **If you chose C** More intensity levels can help detect faint changes. They cannot separate wavelengths that one broad band has combined.

</details>

## 03 · Reading spectral signatures

Different materials absorb, reflect and transmit different fractions of incoming energy. Reflectance describes how much of the incoming light a surface reflects. Plot reflectance against wavelength to see a spectral signature. A band records a range of wavelengths. Healthy leaves often absorb much red light and reflect strongly in the near infrared. Clear deep water commonly reflects little near infrared. Shadows, sediment and mixtures complicate any simple rule.

**Worked example** Sample A has red reflectance 0.07 and near-infrared reflectance 0.48. Sample B has 0.04 and 0.02. A is consistent with leafy vegetation and B with a dark surface such as water. That interpretation needs further context.

**Try it** Sketch a false-colour pixel on paper. Assign near infrared to screen red, visible red to green and visible green to blue. For a canopy with band reflectances 0.60, 0.10 and 0.15 in that order, which screen channel will be strongest if you use the same stretch for each?

<details>
<summary>Compare your approach</summary>

Screen red receives 0.60, four times the blue signal and six times the green signal. The canopy will look reddish. A screen colour is a choice made by the analyst. Show the band mapping in the legend and compare with known surface types.

</details>

**Explore** [Spectral mixer](https://dmoliveira.github.io/geography-atlas/#/lab/sensing) · Select Water, Soil and Canopy. Cover the index display and use only the two bars to predict which sample gives a negative value, which gives zero and which gives a positive value.

<details>
<summary>Check your observation</summary>

Water reflects less near infrared than red here, giving −0.5. Soil has equal positive values, giving zero. Canopy has more near infrared, giving 0.5. A real surface can give different values under different conditions.

</details>

**Quick check** An image maps near infrared to red, visible red to green and visible green to blue. A patch appears strongly red. Which measured band most likely dominates under equal scaling?

- A. Visible red
- B. Near infrared
- C. Visible green

<details>
<summary>Answer and reasoning</summary>

**B.** The analyst assigned near infrared to screen red. A red patch can therefore indicate high near-infrared reflectance even where leaves look green in daylight.

- **If you chose A** The word red appears twice in this exercise. Follow visible red to the screen channel it was assigned.
- **If you chose C** Visible green controls the blue display channel in this composite. Trace the source of the red display channel backwards.

</details>

## 04 · Vegetation from two bands

The normalised difference vegetation index, NDVI, compares near-infrared and red reflectance. Subtract red from near infrared and divide by their sum. With nonnegative inputs and a positive sum the result lies between −1 and +1. The ratio reduces sensitivity to shared multiplication of both bands. Offset errors, atmospheric effects and mixtures can remain.

**Worked example** For a leaf pixel with near infrared 0.60 and red 0.20, NDVI is (0.60 − 0.20) ÷ (0.60 + 0.20) = 0.50. Multiplying both reflectances by a half leaves the same ratio. Two zero inputs give an undefined value.

**Try it** Set Near infrared to 45% and Red to 15% in the lab. Swap them. Compare the readings with the same calculation using 0.45 and 0.15. What would you do with a cloud-covered pixel?

<details>
<summary>Compare your approach</summary>

The first ratio is 30 ÷ 60 = +0.5 and the second −30 ÷ 60 = −0.5. Converting both inputs to fractions scales both parts of the ratio equally. Mask known clouds and retain an explicit missing value. A zero would be a valid measurement with equal positive band values.

</details>

**Explore** [Spectral mixer](https://dmoliveira.github.io/geography-atlas/#/lab/sensing) · Set both bands to 20%, then to 1%. Reduce just the red band to zero. Finally drop near infrared to zero too. How many different meanings can a small signal have?

<details>
<summary>Check your observation</summary>

Two equal positive bands give zero. A positive near-infrared value divided by itself gives 1 when red is zero. Two zeros leave the ratio undefined. A high index alone does not guarantee a strong signal.

</details>

**Quick check** For which pair of near-infrared and red signals is NDVI undefined?

- A. 20% and 20%
- B. 0% and 20%
- C. 0% and 0%

<details>
<summary>Answer and reasoning</summary>

**C.** Two zero bands give 0 ÷ 0. With equal positive bands the numerator is zero but the denominator is positive, giving a valid index of zero.

- **If you chose A** These inputs make the numerator zero. Add them to see whether division is still possible.
- **If you chose B** Only one band is zero. Compute their sum before deciding that the denominator vanishes.

</details>

## 05 · Mixed pixels and scale

One pixel can include several surface types. Under a simple linear area-mixture model the observed reflectance in each band is a weighted sum of the component reflectances. The weights are the covered fractions. Nonlinear indices should usually be computed after mixing the bands if the goal is to predict the sensor reading.

**Worked example** A cell is half grass and half soil. Grass has near infrared 0.6 and red 0.2. Soil has 0.2 and 0.2. The mixed bands are 0.4 and 0.2, yielding NDVI near 0.33. Averaging the separate indices gives 0.25.

**Try it** Repeat the calculation for 25 percent grass and 75 percent soil. Compare the index computed from mixed reflectance with the weighted mean of the indices.

<details>
<summary>Compare your approach</summary>

For near infrared, 0.25 × 0.6 + 0.75 × 0.2 = 0.30. Red stays at 0.20, so the mixed index is 0.10 ÷ 0.50 = 0.20. Averaging indices gives 0.25 × 0.5 + 0.75 × 0 = 0.125. The normalising denominator varies across components, so the order of operations matters.

</details>

**Explore** [Spectral mixer](https://dmoliveira.github.io/geography-atlas/#/lab/sensing) · Compare Canopy with Water. Mix equal areas by averaging each band first. The near-infrared and red results are 31.5% and 14.5%. Double both to fit the whole-number controls. What happens to the index?

<details>
<summary>Check your observation</summary>

At 63% and 29% the ratio is 34 ÷ 92, about 0.370. Multiplying both inputs by two preserves the ratio. Averaging the original indices gives zero, which would answer a different question.

</details>

**Quick check** Half a pixel has near infrared 0.6 and red 0.2. The rest has 0.2 in both bands. Which index follows from mixing the bands first?

- A. About 0.333
- B. About 0.250
- C. About 0.500

<details>
<summary>Answer and reasoning</summary>

**A.** The mixed bands are 0.4 and 0.2. Their difference divided by their sum is 0.2 ÷ 0.6, about 0.333.

- **If you chose B** That is the mean of the two separate indices. The sensor mixture combines the reflected signals in each band before calculating their ratio.
- **If you chose C** The first surface alone gives that value. Include the second surface when calculating near-infrared reflectance.

</details>

## 06 · Clouds and missing observations

Clouds, cloud shadows and snow can obscure or mimic a surface signal. Quality flags let an analyst mask unreliable observations. A median composite takes the middle valid value over a time window to limit outliers. It can conceal short events, and different output pixels may represent different dates.

**Worked example** A pixel has five NDVI readings of 0.12, 0.50, 0.53, 0.54 and 0.56. If the first is flagged as cloud, the median of the four remaining readings is (0.53 + 0.54) ÷ 2 = 0.535.

**Try it** Make a composite for three cells. Their valid observations are [0.3, 0.5], [0.6] and an empty list. Report a second layer that helps readers judge reliability.

<details>
<summary>Compare your approach</summary>

The medians are 0.4, 0.6 and missing. The valid-count layer contains 2, 1 and 0. Retain dates if timing matters. A single cloud-free reading provides less temporal evidence.

</details>

**Explore** [Spectral mixer](https://dmoliveira.github.io/geography-atlas/#/lab/sensing) · Compare the Soil preset with two bands set to zero. Download both CSVs. A pipeline replaces every missing value with 0. What distinction would disappear from the exported index column?

<details>
<summary>Check your observation</summary>

Soil has a valid NDVI of 0. The zero-signal export carries NA. Replacing NA would make an unobserved or unusable ratio look like a measured balance between two positive signals.

</details>

**Quick check** A pixel has valid index values of 0.1 and 0.7 and a third value flagged as cloud. What should the median and valid-count layers report?

- A. 0.1 and 3
- B. 0.4 and 2
- C. 0.7 and 2

<details>
<summary>Answer and reasoning</summary>

**B.** After masking, exactly two observations remain. Their middle value is (0.1 + 0.7) ÷ 2 = 0.4.

- **If you chose A** A cloud flag marks a reading to exclude. Counting it or substituting zero changes both the sample and the statistic.
- **If you chose C** You kept the right observations. With two values the median lies halfway between the two middle entries.

</details>

## 07 · Classification and ground truth

A classifier assigns a label to a pixel or object using measured features. Evaluate it with reference samples separate from training. A confusion matrix compares predictions and references. For a chosen class, precision is the fraction of predicted positives that are correct. Recall is the fraction of reference positives found.

**Worked example** Field checks identify 60 water sites and 40 dry sites. A map flags 50 sites as water, including 40 real water sites and 10 false alarms. It misses 20 water sites. Of the 50 flags, 40 are right, so precision is 40 ÷ 50 = 80%. Of the 60 water sites, 40 are found, so recall is 40 ÷ 60 ≈ 66.7%.

**Try it** On the same 100 sites, a stricter rule flags just 30 sites, all water. Count hits, false alarms, missed water sites and correctly rejected dry sites. Recompute precision and recall. Which rule would you choose if missing a pond were the costlier error?

<details>
<summary>Compare your approach</summary>

The stricter rule gives 30 hits, 0 false alarms, 30 misses and 40 correct dry classifications. Precision rises to 30 ÷ 30 = 100%, while recall falls to 30 ÷ 60 = 50%. It trades ten false alarms for ten extra misses. Prefer the original rule if a miss costs more. Test the chosen rule on fresh sites before making a wider claim.

</details>

**Explore** [Spectral mixer](https://dmoliveira.github.io/geography-atlas/#/lab/sensing) · Open Test a canopy rule. Predict which of the six samples will change class if the cutoff rises from 0.15 to 0.40. Follow those samples through the table. Which kind of error disappears, and which one takes its place?

<details>
<summary>Check your observation</summary>

Quarter canopy stops being a false alarm. Half canopy becomes a miss. The stricter rule increases precision from two thirds to one, while recall falls from one to one half. The missing sample never enters the denominator.

</details>

**Quick check** A classifier flags 30 ponds. Field checks confirm 24 and reveal 16 more ponds the classifier missed. What is recall?

- A. 60%
- B. 80%
- C. 40%

<details>
<summary>Answer and reasoning</summary>

**A.** There are 24 + 16 = 40 reference ponds. The classifier found 24 of them, so recall is 24 ÷ 40 = 60%. The 80% precision uses a different denominator.

- **If you chose B** Dividing 24 by 30 measures how often a flag was right. For recall, start with the number of ponds found in the field.
- **If you chose C** That is the missed share of the reference ponds. Recall asks for the share found.

</details>

## 08 · Detecting change responsibly

A difference image can reflect real change, seasonal cycles, shifts in illumination or a small alignment error. Compare calibrated measurements over a common grid, projection, season and quality mask. Overlay stable edges to check registration. Report both the changed area and the area where a comparison was possible.

**Worked example** A bright rectangular roof on a dark background shifts one pixel east in the second image because of a registration error. Subtract the first image from the second. The east edge gains a bright strip and the west edge loses one. The roof area is unchanged. Look for the same pattern on other fixed buildings.

**Try it** A study finds 60 changed cells among 800 valid comparisons on a 1,000-cell grid. Each cell is 30 m square. Report changed area, observed proportion and coverage.

<details>
<summary>Compare your approach</summary>

Changed area is 54,000 square metres, or 5.4 hectares. The observed proportion is 7.5% of valid comparisons. Coverage is 80% of the full grid. The missing fifth could have different behaviour.

</details>

**Explore** [River delta](https://dmoliveira.github.io/geography-atlas/#/trip/delta) · Use the sand bar as a change target. Plan a second image and decide how to code a cloud covering half of the original bar. What could be reported immediately and what must wait?

<details>
<summary>Check your observation</summary>

Compare only clear, aligned cells at similar water levels. Report the valid area alongside the observed change. The cloudy part needs another observation before you can describe change across the entire bar.

</details>

**Quick check** Two images show narrow bands of apparent loss on the west edges and gain on the east edges of many unchanged roofs. What should you check first?

- A. The growth rate of vegetation on each roof
- B. Whether every roof has become uniformly brighter
- C. A shift in alignment between the two images

<details>
<summary>Answer and reasoning</summary>

**C.** A small eastward displacement can produce paired gains and losses with no physical change. Align stable landmarks before adding the changed pixels.

- **If you chose A** Plants can change reflectance, but a repeated directional shift along many fixed edges suggests a geometric issue first.
- **If you chose B** Uniform brightening would also affect the roof interiors. Consider what could move both opposite edges by the same distance.

</details>
