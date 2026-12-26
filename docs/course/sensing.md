# Remote sensing

## 01 · Observing Earth from a distance

Remote sensing measures energy coming from a target without touching it. Passive instruments detect naturally reflected or emitted energy. Active instruments transmit a signal and measure the return. Visible imagery relies on illumination. Thermal sensors can observe emitted radiation at night. Radar can work in darkness and many microwave wavelengths penetrate clouds.

**Worked example** To study a cloudy coast at night, a visible camera faces two obstacles. A suitable radar can supply its own illumination and see through many clouds. A dark area in that radar image could be smooth water, shadow or another low-return surface.

**Try it** Choose an instrument for measuring canopy height and another for mapping daytime colour. Identify one potential error for each.

<details>
<summary>Compare your approach</summary>

A laser scanner can estimate canopy height using differences between treetop and ground returns. Dense leaves may hide the ground. A visible camera records colour but is affected by cloud shadows and illumination.

</details>

**Quick check** Which instrument supplies its own energy pulse?

- A. A passive thermal detector
- B. A radar imaging system
- C. An ordinary daylight camera

<details>
<summary>Answer and reasoning</summary>

**B.** Radar measures a return from transmitted microwaves, so sunlight is not required.

</details>

## 02 · Four kinds of resolution

Spatial resolution concerns ground detail. Spectral resolution describes the ability to distinguish wavelengths. Temporal resolution concerns repeat observations. Radiometric resolution describes the instrument’s ability to distinguish signal levels, often related to bit depth. A suitable sensor balances all four against the process under study.

**Worked example** A 30 m instrument returning daily can observe the timing of a regional change better than a 2 m instrument returning monthly. The second can separate smaller features. Clouds can reduce the number of usable observations for either sensor.

**Try it** Compare an eight-bit sensor with a twelve-bit one. How many digital values can each encode? Explain why this alone cannot determine which detects a faint signal better.

<details>
<summary>Compare your approach</summary>

Unsigned eight-bit values allow 256 levels and twelve-bit values allow 4,096. Noise, calibration and saturation may still limit effective sensitivity. Inspect actual measurement quality over a stable target.

</details>

**Quick check** Which specification most directly helps separate two close wavelength features?

- A. Repeat interval
- B. Ground pixel width
- C. Spectral resolution

<details>
<summary>Answer and reasoning</summary>

**C.** Narrow, appropriately placed wavelength bands can distinguish features that a broad band blends.

</details>

## 03 · Reading spectral signatures

Different materials absorb, reflect and transmit different fractions of incoming energy. Plot reflectance against wavelength to see a spectral signature. Healthy leaves often absorb much red light and reflect strongly in the near infrared. Clear deep water commonly reflects little near infrared. Shadows, sediment and mixtures complicate any simple rule.

**Worked example** Sample A has red reflectance 0.07 and near-infrared reflectance 0.48. Sample B has 0.04 and 0.02. A is consistent with leafy vegetation and B with a dark surface such as water. That interpretation needs further context.

**Try it** Build a false-colour display by assigning near infrared to screen red, visible red to green and visible green to blue. Predict the colour of a canopy with a strong near-infrared signal.

<details>
<summary>Compare your approach</summary>

The canopy will often look bright red. A screen colour is a choice made by the analyst. Show the band mapping in the legend and compare with known surface types.

</details>

**Quick check** What explains bright red vegetation in this false-colour composite?

- A. The leaves must be visibly red
- B. Strong near-infrared reflection displayed in red
- C. The image contains only thermal radiation

<details>
<summary>Answer and reasoning</summary>

**B.** The selected display channel determines which colour represents strong near-infrared reflectance.

</details>

## 04 · Vegetation from two bands

The normalised difference vegetation index, NDVI, compares near-infrared and red reflectance. Subtract red from near infrared and divide by their sum. With nonnegative inputs and a positive sum the result lies between −1 and +1. The ratio reduces sensitivity to shared multiplication of both bands. Offset errors, atmospheric effects and mixtures can remain.

**Worked example** For a leaf pixel with near infrared 0.60 and red 0.20, NDVI is (0.60 − 0.20) ÷ (0.60 + 0.20) = 0.50. Multiplying both reflectances by a half leaves the same ratio. Two zero inputs give an undefined value.

**Try it** Use the spectrum lab to compare (0.45, 0.15) and (0.15, 0.45) in near-infrared, red order. What would you do with a cloud-covered pixel?

<details>
<summary>Compare your approach</summary>

The first ratio is +0.5 and the second −0.5. Mask known clouds and retain an explicit missing value. A zero would be a valid measurement with equal positive band values.

</details>

**Quick check** Which pair has an undefined NDVI?

- A. Both reflectances 0.3
- B. Both reflectances zero
- C. Near infrared 0 and red 0.4

<details>
<summary>Answer and reasoning</summary>

**B.** Adding two zero reflectances gives a zero denominator, so the ratio is undefined. Equal positive values give zero. Zero near infrared and positive red give −1.

</details>

## 05 · Mixed pixels and scale

One pixel can include several surface types. Under a simple linear area-mixture model the observed reflectance in each band is a weighted sum of the component reflectances. The weights are the covered fractions. Nonlinear indices should usually be computed after mixing the bands if the goal is to predict the sensor reading.

**Worked example** A cell is half grass and half soil. Grass has near infrared 0.6 and red 0.2. Soil has 0.2 and 0.2. The mixed bands are 0.4 and 0.2, yielding NDVI near 0.33. Averaging the separate indices gives 0.25.

**Try it** Repeat the calculation for 25 percent grass and 75 percent soil. Compare the index computed from mixed reflectance with the weighted mean of the indices.

<details>
<summary>Compare your approach</summary>

The mixed bands are 0.30 and 0.20, giving 0.20. The weighted index average is 0.125. The normalising denominator varies across components, so the order of operations matters.

</details>

**Quick check** Which procedure predicts NDVI from the area-mixture sensor model?

- A. Mix each band first, then take the ratio
- B. Average the component ratios in every case
- C. Use only the brightest component

<details>
<summary>Answer and reasoning</summary>

**A.** The sensor model mixes radiances or reflectances per band. A ratio of sums generally differs from a sum of ratios.

</details>

## 06 · Clouds and missing observations

Clouds, cloud shadows and snow can obscure or mimic a surface signal. Quality flags let an analyst mask unreliable observations. A median composite takes the middle valid value over a time window to limit outliers. It can conceal short events, and different output pixels may represent different dates.

**Worked example** A pixel has five NDVI readings of 0.12, 0.50, 0.53, 0.54 and 0.56. If the first is flagged as cloud, the median of the four remaining readings is (0.53 + 0.54) ÷ 2 = 0.535.

**Try it** Make a composite for three cells. Their valid observations are [0.3, 0.5], [0.6] and an empty list. Report a second layer that helps readers judge reliability.

<details>
<summary>Compare your approach</summary>

The medians are 0.4, 0.6 and missing. The valid-count layer contains 2, 1 and 0. Retain dates if timing matters. A single cloud-free reading provides less temporal evidence.

</details>

**Quick check** A month-long median misses a one-day event. Why?

- A. The median always picks the first day
- B. Most observations can represent other conditions
- C. All valid readings must be identical

<details>
<summary>Answer and reasoning</summary>

**B.** A median describes the centre of available values and can suppress a brief extreme.

</details>

## 07 · Classification and ground truth

A classifier assigns a label to a pixel or object using measured features. Evaluate it with reference samples separate from training. A confusion matrix compares predictions and references. For a chosen class, precision is the fraction of predicted positives that are correct. Recall is the fraction of reference positives found.

**Worked example** A water map labels 50 sites as water. Of those, 40 are confirmed, and 10 other water sites were missed. Precision is 40 ÷ 50 and recall is 40 ÷ (40 + 10). Both are 80% in this sample.

**Try it** A stricter rule marks 30 sites, all correct, out of the same 50 reference water sites. Recompute the two scores. Discuss which errors increased.

<details>
<summary>Compare your approach</summary>

Precision becomes 100% and recall falls to 60%. False alarms disappear, but 20 water sites are missed. Choose the trade-off for the intended use and check how the reference sample was selected.

</details>

**Quick check** Which denominator belongs in recall for water?

- A. All predicted water sites
- B. All reference water sites
- C. All reference land sites

<details>
<summary>Answer and reasoning</summary>

**B.** Recall asks how much of the reference class the classifier recovered.

</details>

## 08 · Detecting change responsibly

A difference image can reflect real change, seasonal cycles, shifts in illumination or a small alignment error. Compare calibrated measurements over a common grid, projection, season and quality mask. Overlay stable edges to check registration. Report both the changed area and the area where a comparison was possible.

**Worked example** A coastline shifts one pixel between dates because of a registration error. Subtraction shows a bright strip on one side and a dark strip on the other. Similar paired strips around stable buildings are a warning to check alignment.

**Try it** A study finds 60 changed cells among 800 valid comparisons on a 1,000-cell grid. Each cell is 30 m square. Report changed area, observed proportion and coverage.

<details>
<summary>Compare your approach</summary>

Changed area is 54,000 square metres, or 5.4 hectares. The observed proportion is 7.5% of valid comparisons. Coverage is 80% of the full grid. The missing fifth could have different behaviour.

</details>

**Quick check** What comparison most reduces seasonal confusion in vegetation change?

- A. A wet-season peak and a dry-season minimum
- B. Similar growing stages in successive years
- C. Two uncalibrated images with different band definitions

<details>
<summary>Answer and reasoning</summary>

**B.** Matching the growth stage reduces an important alternative explanation. Weather and management can still differ.

</details>
