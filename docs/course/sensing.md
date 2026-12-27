# Remote sensing

## 01 · Observing Earth from a distance

Remote sensing measures energy coming from a target without touching it. Passive instruments detect naturally reflected or emitted energy. Active instruments transmit a signal and measure the return. Visible imagery relies on illumination. Thermal sensors can observe emitted radiation at night. Radar can work in darkness and many microwave wavelengths penetrate clouds.

### Trace the signal from source to sensor

For a daytime photograph, sunlight travels through the atmosphere, reaches the surface and returns towards a camera. A sensor can record a weak signal because the surface is dark, the illumination is low or the atmosphere has scattered part of the light. Work backwards through that chain before assigning a meaning to a pixel.

Passive thermal instruments measure radiation emitted by a surface. A warmer object often emits more infrared energy, but materials differ in how effectively they emit it. A thermal image can help compare temperatures when the instrument, atmosphere and material properties are accounted for.

An active instrument supplies its own signal. Radar sends a microwave pulse and measures the return. The strength can depend on surface roughness, water content and viewing angle. A smooth water surface can reflect energy away from the instrument. A dark return alone gives limited evidence about what lies there.

### Turn travel time into height

A laser scanner measures the time between an emitted pulse and its return. Light travels to the target and back, so divide the round-trip distance by two. Using 300 million metres per second, a return after 2 microseconds represents 300 m of range.

A pulse through a tree crown may produce several returns. A high leaf can send back an early return. A gap can let some light reach a branch or the ground. If the scanner looks straight down, the difference between ranges to the crown and ground estimates canopy height.

An oblique beam complicates this picture. A measured range is a sloping line from the instrument. Its vertical component depends on the scan angle. For a real survey, use the instrument position and orientation to locate each return before comparing elevations.

### Decide what would count as evidence

A cloud-free photograph can show the outline of a tree crown. A set of laser returns can help estimate height. A field inspection can identify a species. Combine measurements that answer complementary questions and keep track of their dates and footprints.

### When a flooded forest looks bright

A radar image shows dark open water beside bright woodland. A first guess might be that the dark region marks the whole flood. Follow a microwave pulse above a flooded forest. It can reflect from smooth water to a vertical trunk and then back towards the instrument. The return can be strong even where the ground is under water.

This path is called double bounce. Sketch the water and trunk meeting at right angles. Reflect a slanted ray off the water and then off the trunk. In the ideal geometry the second reflection sends it back along the direction it came from. Real trunks, branches and waves complicate the path.

Compare the area with an earlier image acquired in similar conditions. A rise in brightness near the river might be consistent with water under the trees. A change in wind can also roughen open water and increase the return. Check the river stage and the land cover before drawing the flood outline.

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

### A laser above a forest plot

An idealised scanner looks vertically down from 600 m above a common height reference. Each pulse travels at 300 m per microsecond. The table gives two returns for one footprint and a ground return over an adjacent clearing.

| Return | Round trip | Candidate target |
| --- | --- | --- |
| A | 3.20 μs | Crown |
| B | 3.40 μs | Ground |
| C | 3.36 μs | Clearing |

**1. Convert times to heights** Calculate the range and elevation of each return. Why is the earliest return the highest?

<details>
<summary>Check step 1</summary>

Multiply each time by 300 m per microsecond and divide by two. Ranges are 480, 510 and 504 m. Subtract those from 600 m to get elevations of 120, 90 and 96 m. The shortest round trip corresponds to the closest target below the scanner.

</details>

**2. Estimate canopy height** Assume B really is ground. Compare the height from the two returns within the footprint with a height estimated using the clearing.

<details>
<summary>Check step 2</summary>

A minus B gives 120 − 90 = 30 m. Using C as the ground reference gives 120 − 96 = 24 m. The adjacent clearing is 6 m higher than the ground return below the tree. Using it underestimates the canopy height by that amount.

</details>

**3. Check the classification** What if B is a branch? Explain the likely effect on your estimate and propose another observation.

<details>
<summary>Check step 3</summary>

A branch above the ground would make the estimated base too high and the canopy too short. Collect nearby ground returns and fit a local surface, checking for slope changes. An independent ground survey could test the classification. The last return from a pulse is only a candidate for the ground.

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

**Challenge** A radar scene shows dark water in a channel and bright trees on the floodplain. Which interpretation should the mapping team investigate?

- A. Floodwater beneath the trees could contribute to a strong return
- B. Bright pixels establish that the forest floor is dry
- C. Every dark pixel identifies flooded land

<details>
<summary>Answer and reasoning</summary>

**A.** Smooth open water can send a pulse away from the sensor. In a flooded stand, reflection from water and trunks can return more energy. A separate observation of water level would help test the interpretation.

- **If you chose B** A reflected pulse can take more than one path. Sketch what happens when a smooth horizontal surface meets an upright trunk.
- **If you chose C** A dark signal can also come from a surface facing away from the sensor or a radar shadow. Check the surrounding terrain and the earlier scene.

</details>

## 02 · Four kinds of resolution

Spatial resolution concerns ground detail. Spectral resolution describes the ability to distinguish wavelengths. Temporal resolution concerns repeat observations. Radiometric resolution describes the instrument’s ability to distinguish signal levels, often related to bit depth. A suitable sensor balances all four against the process under study.

### Start with the smallest feature and shortest event

A 30 m cell covers 900 m². A six-metre path crossing it can influence the measured signal while remaining too narrow to map accurately as a separate strip. Detecting a feature and tracing its shape are different tasks. The surrounding material, contrast and instrument response matter.

A satellite may revisit a place every sixteen days. A flood lasting three days can begin and end between passes. If a cloud covers the first pass after a storm, the next clear view may be weeks later. Report actual usable dates alongside the planned revisit interval.

Landsat 8 illustrates the trade-off. Its reflective multispectral bands are sampled at 30 m, and its broad panchromatic band at 15 m. The satellite repeats its orbit pattern every 16 days. Landsat 9 provides an offset schedule. A smaller panchromatic pixel alone cannot supply separate red and near-infrared measurements at that spacing.

### Compare bands and signal levels

A spectral band collects energy over a range of wavelengths. A broad band can combine signals from materials that look different in narrower bands. A sensor with many narrow bands can help identify those differences, provided each measurement has enough signal.

A digital sensor stores a finite number of levels. Imagine a reflectance range from zero to one with 256 evenly spaced values including both endpoints. The step is 1 ÷ 255, about 0.0039. A twelve-bit version has steps of about 0.00024. These are encoding steps. Noise can easily exceed them.

### Match the observation to the question

For a crop study you might want a time series across the growing season. For a hedgerow survey you might value fine detail on one date. For comparing two types of vegetation, spectral information and calibration may matter most. State what a successful observation would show before selecting a sensor.

### Distinguish the sampling grid from the instrument

A Landsat 8 thermal image can arrive on a 30 m grid. Its thermal bands were measured at 100 m resolution and resampled. Open the image beside a 30 m visible band. The cells line up, which helps with comparing locations. The original measurements still cover different footprints.

Draw a 100 m square over a city block. Several roofs, a street and some trees can fit inside. Relabelling the data on a finer grid cannot tell you which roof produced which part of the signal. A smooth gradient across a few 30 m cells might partly reflect interpolation.

For an area comparison, describe both the native resolution and the output spacing. A hectare contains 10,000 m². That is the area of one 100 m square, but roughly eleven 30 m squares. Eleven output values within that footprint would provide far less independent detail than eleven separate measurements.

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

### Which sensor captures a short flood?

Three fictional instruments can image the same river. A flood lasts from day 3 through day 6 and covers part of a field. The team wants to map a 12 m wide channel and observe the flooded area during the event. All instruments first pass on day 1. Assume clear skies.

| Sensor | Cell width | Repeat interval | Bands |
| --- | --- | --- | --- |
| A | 30 m | 1 day | Red and near infrared |
| B | 3 m | 10 days | Visible colour |
| C | 6 m | 4 days | Red and near infrared |

**1. List the passes** Which instruments can observe the flood? Give the dates of their passes during the event.

<details>
<summary>Check step 1</summary>

A passes on days 3, 4, 5 and 6. B next passes on day 11 and misses the event. C passes on day 5. The shortest interval gives the most chances, while the actual timing determines whether any pass falls within the event.

</details>

**2. Compare the channel widths** For a channel perpendicular to a row of cells, how many cell widths does 12 m span in each instrument? Which would you choose to see the event and separate the channel from its banks?

<details>
<summary>Check step 2</summary>

The widths are 0.4, 4 and 2 cells. C is the only instrument with both a pass during the event and at least two cell widths across the channel. That is a reason to try it first. Alignment, contrast and the sensor response still determine whether the banks can be distinguished.

</details>

**3. Remove a cloudy date** Suppose day 5 is cloudy at all three instruments. What evidence can the study still collect? How would you label the channel outline from B?

<details>
<summary>Check step 3</summary>

A still offers three views during the flood. B can supply a detailed outline before or after it. C loses its only opportunity. Label B's outline with its own date and use A for regional timing. A boundary drawn on day 1 may have changed by day 5.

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

**Challenge** A thermal band measured at 100 m resolution is supplied on a 30 m grid. A team wants to identify the hotter of two neighbouring 15 m roofs. What does the grid support?

- A. It resolves each roof because there are more output cells
- B. It resolves each roof if the image is enlarged again
- C. It describes a neighbourhood at the original measurement scale

<details>
<summary>Answer and reasoning</summary>

**C.** The original thermal observation can mix several roofs with other surfaces. Separate temperatures for the two roofs would require finer measurements or independent ground data.

- **If you chose A** Compare the width of a roof with the footprint of an original measurement. Extra array entries can be estimates derived from the same observations.
- **If you chose B** Zooming changes the display size. Look for a source with independent observations at the scale of the roofs.

</details>

## 03 · Reading spectral signatures

Different materials absorb, reflect and transmit different fractions of incoming energy. Reflectance describes how much of the incoming light a surface reflects. Plot reflectance against wavelength to see a spectral signature. A band records a range of wavelengths. Healthy leaves often absorb much red light and reflect strongly in the near infrared. Clear deep water commonly reflects little near infrared. Shadows, sediment and mixtures complicate any simple rule.

### Read a curve rather than a colour

A spectral signature is a pattern across wavelengths. Put wavelength on the horizontal axis and reflectance on the vertical axis. If a sample reflects 10% of red light and 50% of near infrared, the curve rises sharply between those bands. The heights and the shape of the curve both carry information.

The visible colour of a leaf comes partly from pigments that absorb blue and red light more strongly than green. Near infrared lies outside human vision. The internal structure of a leaf can scatter that radiation strongly. A large jump from red to near infrared can therefore be a clue to leafy vegetation.

A water surface can return little near-infrared light. Suspended sediment, shallow bottoms and reflected light from the sky can change its appearance. Shade can also produce low readings. Compare several bands and use context such as a shoreline or a neighbouring field.

### Know which signal you have

A sensor records energy arriving at the instrument. Surface reflectance is an estimate of the fraction reflected at the surface after accounting for illumination and atmospheric effects. Compare like products. A hazy image and a clear image can differ even when the ground stays the same.

Band names alone can be misleading. Two instruments may call a band “red” while measuring slightly different ranges of wavelengths. A narrow absorption feature can be visible in one and averaged away in the other. Record the wavelength ranges when comparing sensors.

### Construct a false-colour image

A display has red, green and blue channels. You can assign near infrared to the red channel and visible red and green to the other two. Vegetation can then appear bright red. The band mapping belongs in the legend.

An image viewer can also stretch each channel separately to make faint contrasts visible. That changes the displayed colours. If you want to compare physical values, inspect the numbers and use a consistent stretch for both images.

### Find open water with a second contrast

Leaves can stand out in near infrared. To look for open water, try a contrast between green light and shortwave infrared. Water often absorbs strongly in the latter band. The modified normalised difference water index, or MNDWI, divides green minus shortwave infrared by their sum. For Landsat 8 or 9, use band 3 for green and band 6 for this shortwave infrared measurement.

For a classroom water sample, green reflectance is 0.12 and shortwave infrared is 0.03. The index is 0.09 ÷ 0.15 = 0.60. A bare surface with green 0.12 and shortwave infrared 0.24 gives −0.12 ÷ 0.36, about −0.33. Both surfaces look equally bright in the green band alone.

A rule that maps positive values as candidate water would include the first sample. Test that rule against observations of wet ground, shaded surfaces and the edges of actual ponds. Mask unusable observations and check for a zero denominator before computing a ratio.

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

### Reading a three-band transect

The values below are synthetic surface reflectances expressed as percentages. A field team collected three samples along the edge of a pond. Use the same display scale for all three channels.

| Sample | Green | Red | Near infrared |
| --- | --- | --- | --- |
| A | 16% | 6% | 48% |
| B | 7% | 5% | 2% |
| C | 18% | 22% | 26% |

**1. Draw the signatures** Plot the three values for each sample in the order given. Which shows the largest increase from red to near infrared? Which has the strongest red response?

<details>
<summary>Check step 1</summary>

A rises by 42 percentage points from red to near infrared. B falls by three points and C rises by four. C has the strongest red response at 22%. A's large rise is consistent with leafy vegetation. B's low near-infrared reading is consistent with water or another dark surface.

</details>

**2. Build a colour composite** Assign near infrared to screen red, visible red to screen green and visible green to screen blue. Write the three display inputs for A and C. Which has a stronger red dominance?

<details>
<summary>Check step 2</summary>

A gives (48, 6, 16) and C gives (26, 22, 18) in screen channel order. A's red signal is three times its blue and eight times its green. C's three values are much closer together. With the same stretch, A appears considerably redder.

</details>

**3. Test a possible shadow** A fourth sample has exactly half of each value in A. Could a simple brightness comparison confuse it with a different surface? Explain what you would check.

<details>
<summary>Check step 3</summary>

The fourth values are 8%, 3% and 24%. The near-infrared value is now close to C's 26%, but the red response remains much smaller. Check the relative pattern across bands, nearby shade and the acquisition conditions. A shared reduction in brightness can preserve the shape of a signature.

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

**Challenge** A pixel has green reflectance 0.18 and shortwave infrared reflectance 0.06. What is its modified water index?

- A. 0.12
- B. 0.50
- C. −0.50

<details>
<summary>Answer and reasoning</summary>

**B.** The difference is 0.12 and the sum is 0.24. Dividing gives 0.50. A positive value makes this a candidate for checking against an independent water observation.

- **If you chose A** This is the difference between the reflectances. Divide it by their combined value to obtain the index.
- **If you chose C** This sign would come from taking shortwave infrared minus green. Check the order of the two bands in the definition.

</details>

## 04 · Vegetation from two bands

The normalised difference vegetation index, NDVI, compares near-infrared and red reflectance. Subtract red from near infrared and divide by their sum. With nonnegative inputs and a positive sum the result lies between −1 and +1. The ratio reduces sensitivity to shared multiplication of both bands. Offset errors, atmospheric effects and mixtures can remain.

### Why use a ratio?

Near-infrared reflectance alone can be high over several surfaces. Subtracting red emphasises the contrast between the two bands. Dividing by the sum expresses the contrast relative to the overall signal. A high positive value needs a strong near-infrared response compared with red.

For two nonnegative values, their absolute difference cannot exceed their sum. That is why the index stays between −1 and +1 when the denominator is positive. Equal positive bands give zero. With near infrared alone the result is +1, and with red alone it is −1.

A shared multiplicative change cancels. Adding the same offset to both bands leaves the difference unchanged and changes the denominator. Near a dark surface, a small error in either band can change the ratio substantially. Always examine the inputs as well as the index.

### Decode the stored numbers

Landsat 8 and 9 use band 4 for red and band 5 for near infrared. The Collection 2 Level-2 surface reflectance files store scaled integers. For this product, multiply a valid code by 0.0000275 and subtract 0.2. Mask fill and invalid data before converting.

That offset matters. A ratio made from the stored integers can differ from a ratio made from the reflectances. The separate NDVI product has its own encoding. Inspect the product name and documentation before choosing a formula.

### Test the conversion in JavaScript

These two codes represent a synthetic valid pixel in that surface reflectance product. The function returns the physical reflectances, then the program prints their index. Change both codes by the same amount and see how the index responds.

```js
const reflectance = code => code * 0.0000275 - 0.2
const red = reflectance(12000)
const nir = reflectance(24000)
const index = (nir - red) / (nir + red)
console.log(red, nir, index)
```

### See how a small error changes the index

Two pixels have the same NDVI of 0.50. The brighter pixel has near infrared 0.60 and red 0.20. The darker one has 0.06 and 0.02. Their band contrasts have the same proportion. Do we have equal confidence in the two values?

Imagine a red-band error of +0.01 with near infrared unchanged. The brighter index becomes 0.39 ÷ 0.81, about 0.48. The darker one becomes 0.03 ÷ 0.09, about 0.33. The same additive error has a much larger effect when the denominator is small.

To explore a threshold, compute the index with the red reading slightly higher and slightly lower. Keep the observations within a plausible range. If the answers straddle the threshold, flag the pixel for review. This is a sensitivity test. The change you choose is a scenario unless independent data establish an error range.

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

### A vegetation index from stored bands

A class receives three example pixels encoded like Landsat 8 Collection 2 surface reflectance. The last pixel is flagged as fill. Treat only the first two as valid. The values are illustrative.

| Pixel | Band 4 | Band 5 | Status |
| --- | --- | --- | --- |
| A | 12,000 | 24,000 | Valid |
| B | 16,000 | 16,000 | Valid |
| C | 0 | 0 | Fill |

**1. Decode the bands** Apply the product scale and offset. Which valid pixel has the larger red reflectance? Which has the larger near-infrared reflectance?

<details>
<summary>Check step 1</summary>

A gives red 0.13 and near infrared 0.46. B gives 0.24 in both bands. B reflects more red, and A reflects more near infrared. The fill code should remain missing. Applying the transform to it would produce a meaningless −0.2.

</details>

**2. Calculate both indices** Find the two valid NDVI values. Compare A with the result of using the raw integers directly.

<details>
<summary>Check step 2</summary>

A gives (0.46 − 0.13) ÷ (0.46 + 0.13) = 0.33 ÷ 0.59 ≈ 0.559. B gives zero. Using the raw codes for A gives 12,000 ÷ 36,000 ≈ 0.333. The multiplicative scale cancels, but the additive offset does not.

</details>

**3. Audit a threshold** A teaching rule flags values at or above 0.4. Compare the two pipelines. How should a map distinguish B and C?

<details>
<summary>Check step 3</summary>

The correctly decoded pipeline flags A. The raw integer ratio would miss it. B is a measured zero and falls below the threshold. C is unobserved and needs a separate mask or missing symbol. Report the rule and product version with the result.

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

**Challenge** A pixel has near infrared 0.09 and red 0.03. If only the red value rises to 0.04, what happens to its NDVI?

- A. It falls from 0.50 to about 0.38
- B. It stays at 0.50
- C. It rises to about 0.62

<details>
<summary>Answer and reasoning</summary>

**A.** The first ratio is 0.06 ÷ 0.12 = 0.50. The second is 0.05 ÷ 0.13 ≈ 0.38. The red increase makes the numerator smaller and the denominator larger.

- **If you chose B** A common multiplier would cancel in the ratio. Here only one band changed, so check both the difference and the sum.
- **If you chose C** Increasing red makes the two bands more similar. Which direction should a contrast measure move as their difference shrinks?

</details>

## 05 · Mixed pixels and scale

One pixel can include several surface types. Under a simple linear area-mixture model the observed reflectance in each band is a weighted sum of the component reflectances. The weights are the covered fractions. Nonlinear indices should usually be computed after mixing the bands if the goal is to predict the sensor reading.

### Read a pixel as a footprint

A pixel covers a patch of ground. A cell at the edge of a forest may contain tree crowns, bare soil and a road. The sensor records their combined contribution. A boundary that cuts through many cells can produce a wide band of intermediate values.

In a simple mixture, assign each surface a fraction of the footprint. The fractions must add to one. Multiply each fraction by the reflectance of that surface and add the products. Repeat for every band. This is a linear model of the measured signal. It assumes the components contribute independently in proportion to their areas.

A real instrument responds more strongly to some parts of its footprint than others. Shadows, multiple reflections among leaves and differences in slope can also affect the return. Use the simple mixture to make a prediction, then compare it with evidence.

### Work backwards from a band

Suppose pure grass reflects 60% in near infrared and bare soil reflects 20%. A pixel returns 44%. The gap above soil is 24 percentage points out of the possible 40. Under a two-component mixture the grass fraction would be 24 ÷ 40 = 0.60.

This estimate relies on knowing the pure component values. If soil moisture changes the soil signal, the fraction can change even when the pixel reading stays fixed. A second band offers a check. If it implies a different fraction, investigate the assumptions before averaging the two estimates.

### Compare two ways to aggregate

When estimating a coarser sensor reading, combine the original bands first. When describing the average of several fine-scale indices, calculate each ratio and then average. The two statistics answer different questions. If both bands have the same combined brightness in every fine cell, the two procedures agree. Otherwise brighter cells have more influence on the ratio of the sums.

### Check whether two materials can explain a pixel

A student has reference spectra for two surfaces. Grass has red 0.10 and near infrared 0.50. Soil has red 0.30 and near infrared 0.30. Draw red on the horizontal axis and near infrared on the vertical axis. Every linear mixture of these surfaces lies somewhere on the straight segment joining the two reference points.

A sample with red 0.20 sits halfway between the two red values. If the model fits, it should have near infrared 0.40. The measured value is 0.32. The observation lies below the segment. No single grass fraction can reproduce both bands exactly.

Look for a third material, shade or reference measurements made under different conditions. Plot several more samples before changing the model. A line of points displaced in the same direction could indicate a calibration issue. One unusual point deserves a closer look at that footprint.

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

### A narrow path through grass

A 20 m square pixel contains a straight bare path 4 m wide running across its full length. All remaining area is grass. Assume an ideal area mixture. The last row gives a separate pixel for testing the inverse calculation.

| Material | Red | Near infrared |
| --- | --- | --- |
| Grass | 10% | 50% |
| Bare path | 30% | 30% |
| Test pixel | 18% | 42% |

**1. Mix the bands** Calculate the area of the path and the two surface fractions. Predict the red and near-infrared values for the pixel crossed by the path.

<details>
<summary>Check step 1</summary>

The path covers 4 × 20 = 80 m² of 400 m². It occupies 20%, leaving 80% grass. Red is 0.8 × 10 + 0.2 × 30 = 14%. Near infrared is 0.8 × 50 + 0.2 × 30 = 46%.

</details>

**2. Compare indices** Compute the index of the mixture and the area-weighted mean of the two pure indices. Do they agree here? Explain why.

<details>
<summary>Check step 2</summary>

The mixture gives (46 − 14) ÷ 60 ≈ 0.533. Pure grass gives 40 ÷ 60 ≈ 0.667. The path gives zero. The weighted mean is also about 0.533. Both pure components have the same sum of 60%, so mixing keeps the denominator fixed. The agreement is a special case.

</details>

**3. Estimate the test pixel** Use red to infer its grass fraction, then check with near infrared. What would you conclude if near infrared were 36% instead?

<details>
<summary>Check step 3</summary>

Relative to the bare path, red falls by 12 of the possible 20 points. That suggests 60% grass. Near infrared rises by 12 of the possible 20, giving the same estimate. At 36% near infrared it would suggest only 30% grass. Check the pure samples, measurement quality and the possibility of a third material.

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

**Challenge** Grass has red 0.10 and near infrared 0.50. Soil has 0.30 in each band. A sample has red 0.15. What near-infrared value fits the two-component linear model?

- A. 0.35
- B. 0.45
- C. 0.50

<details>
<summary>Answer and reasoning</summary>

**B.** The red reading is 0.15 below the soil value, three quarters of the full contrast of 0.20. At 75% grass the near infrared is 0.75 × 0.50 + 0.25 × 0.30 = 0.45.

- **If you chose A** That value is a quarter of the way from soil to grass. Use the red band to work out how far the sample has moved from soil.
- **If you chose C** That is the pure grass signal. The red reading indicates a mixture with some soil.

</details>

## 06 · Clouds and missing observations

Clouds, cloud shadows and snow can obscure or mimic a surface signal. Quality flags let an analyst mask unreliable observations. A median composite takes the middle valid value over a time window to limit outliers. It can conceal short events, and different output pixels may represent different dates.

### Mask first, then combine

Suppose a sensor passes a field five times. A cloud obscures one view. Its reported brightness can be a valid measurement of a cloud and useless for describing the field beneath it. A quality mask marks which observations are suitable for the question.

Do not discard every dark pixel as shadow. A river or forest may also be dark. Use the product's quality flags, examine neighbouring pixels and keep the reason for exclusion. Different applications can require different masks. A snow flag matters to a vegetation study and may identify exactly what a snow survey wants.

### Read a packed quality field

A single integer can store several yes-or-no flags. Start counting bits from zero at the right. Bit zero represents one, bit three represents eight and bit four represents sixteen. A value of 24 has both bits three and four set.

In the Landsat 8–9 Collection 2 QA_PIXEL field, bit zero marks fill. Bits three and four mark high-confidence cloud and cloud shadow. The example below rejects those three conditions only. It is a classroom rule. A full workflow may also check dilated cloud, cirrus, snow, saturation and other flags.

The JavaScript bitwise AND keeps the bits present in both inputs. The mask is 1 + 8 + 16 = 25. A nonzero result means at least one selected flag is present. Run the example and explain why 64 passes this particular rule.

```js
const reject = 1 | 8 | 16
const flags = [64, 8, 16, 24, 1]
console.log(flags.map(value => (value & reject) === 0))
```

### Retain the time evidence

A median composite can reduce the influence of one unusual reading. If an event lasts for only one day, the same operation may erase the event. Save a count of usable observations and their dates. Where neighbouring cells have different valid dates, a composite map may combine several stages of change.

### Keep the two bands on the same date

A field has two clear observations. On day 1 the red and near-infrared reflectances are 0.20 and 0.30. On day 9 they are 0.10 and 0.60. The indices are 0.20 and about 0.71. A composite that keeps the maximum of each band would combine red from day 1 with near infrared from day 9.

That pair gives (0.60 − 0.20) ÷ (0.60 + 0.20) = 0.50. Neither date had this index. For a picture of peak greenness, calculate a valid index for each date first. Select the highest value and carry along the date and the two bands that produced it.

The winning dates may differ between fields. A map of peak values can be useful for one question and misleading for a comparison on a particular morning. Keep a companion date layer so the reader can see which observations belong together.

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

### A cloudy growing season

A teaching time series records a single pixel on five dates. The index values are supplied for practice. Use the three-flag mask above. A dash indicates no measurement.

| Day | Quality code | NDVI |
| --- | --- | --- |
| 1 | 64 | 0.42 |
| 9 | 8 | 0.05 |
| 17 | 16 | 0.10 |
| 25 | 64 | 0.52 |
| 33 | 1 | — |

**1. Decode the mask** Identify the two usable observations. State why each of the other dates is excluded.

<details>
<summary>Check step 1</summary>

Days 1 and 25 pass the selected tests. Day 9 has the cloud bit set. Day 17 has the cloud-shadow bit set. Day 33 is fill. The count is two valid observations out of five opportunities. A clear flag alone does not certify that every possible quality issue has been checked.

</details>

**2. Build the composite** Calculate the median and the valid fraction. Would you label the median as a measurement on day 13?

<details>
<summary>Check step 2</summary>

The median is (0.42 + 0.52) ÷ 2 = 0.47. Coverage by date is 2 ÷ 5 = 40%. The value summarises two dates, separated by 24 days. It gives no direct reading on day 13. Store the time window and both valid dates.

</details>

**3. Investigate an event** A farmer reports that the crop was cut on day 12. Can the composite confirm when the field changed? Suggest a better way to test the report.

<details>
<summary>Check step 3</summary>

The two retained observations cannot resolve the timing of a change on day 12. Inspect the individual dates and look for other suitable imagery or a field record between them. A short drop followed by recovery could be hidden. For a timing study, report the interval in which a change might have occurred.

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

**Challenge** A pixel has valid indices of 0.25 on day 2 and 0.65 on day 10. A cloudy observation on day 6 has an apparent index of 0.80. Which record belongs in a maximum valid index composite?

- A. 0.80 from day 6
- B. 0.45 from the two clear dates
- C. 0.65 from day 10

<details>
<summary>Answer and reasoning</summary>

**C.** Exclude the cloudy observation, then compare 0.25 with 0.65. Day 10 has the highest usable index. Carry its date and original bands through to the output.

- **If you chose A** The largest number came from an observation flagged as cloudy. Apply the mask before selecting a date.
- **If you chose B** This is the mean of the clear values. A maximum composite retains a single valid observation.

</details>

## 07 · Classification and ground truth

A classifier assigns a label to a pixel or object using measured features. Evaluate it with reference samples separate from training. A confusion matrix compares predictions and references. For a chosen class, precision is the fraction of predicted positives that are correct. Recall is the fraction of reference positives found.

### Ask what the reference actually measures

A satellite pixel might be labelled “water” if at least half of its area is water. A field survey might instead mark the presence of any water. A small pond could receive opposite labels under the two definitions. Agree on the target, date and area represented before calling a disagreement an error.

Choose reference observations independently of the examples used to train or tune the classifier. If you repeatedly adjust a threshold to improve the score on the same reference sites, the score can become overly optimistic. Reserve a final set of sites for evaluation.

A reference can be wrong. A field visit on a different date may find the pond dry. A location error may put the observer on the wrong side of the shore. Record uncertain cases and report how you treated them.

### Count the four outcomes

Draw a two-by-two table. Put the actual class on one axis and the predicted class on the other. A hit is a predicted positive that is also positive in the reference. A false alarm is a predicted positive among reference negatives. A miss is a reference positive that the classifier overlooked. The fourth cell contains correctly rejected negatives.

To calculate precision, read the predicted-positive row or column. For recall, read the reference-positive one. Draw a circle around the hits in both calculations. The numerator stays the same. The two denominators tell you which group you are asking about.

A map can achieve high overall accuracy by labelling everything dry when ponds are rare. That approach misses every pond. A decision about a classifier should consider which errors matter and how frequent the target is in the intended population.

### Compare rules at the same sites

Raise a threshold that requires a larger signal for a positive result. The number of predicted positives can only stay the same or fall. Recall cannot increase on a fixed reference set. Precision can move in either direction depending on which predictions disappear. Inspect the changing labels and report the number of valid samples.

### Test a classifier in a place with fewer ponds

A survey of 1,000 cells contains 100 ponds. A rule finds 80% of ponds and flags 10% of dry cells by mistake. That gives 80 hits and 90 false alarms. Precision is 80 ÷ 170, about 47%. A field team would investigate more false alarms than real ponds.

Transfer the rule to a second landscape where half the cells are ponds. Suppose the two conditional rates stay fixed. Now 400 of the 500 ponds are detected and 50 of the 500 dry cells are flagged. Precision rises to about 89%. Recall stays at 80%.

The prevalence of the target changes the meaning of a positive prediction. In practice the detection and false alarm rates may also change with terrain, season or the sensor. Check both the mix of sites and the quality of the rule in the new region.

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

### A survey of uncommon ponds

A class evaluates two rules on the same 200 fictional sites. Twenty are ponds and 180 are dry. Each rule produces one prediction per site. Use the independent references to compare the rules.

| Rule | Hits | False alarms | Misses |
| --- | --- | --- | --- |
| Broad | 18 | 32 | 2 |
| Strict | 12 | 3 | 8 |

**1. Complete the matrices** Calculate the number of correct rejections, precision, recall and overall accuracy for both rules.

<details>
<summary>Check step 1</summary>

Broad correctly rejects 180 − 32 = 148 dry sites. Its precision is 18 ÷ 50 = 36%, recall is 18 ÷ 20 = 90% and accuracy is 166 ÷ 200 = 83%. Strict rejects 177 dry sites. Precision is 12 ÷ 15 = 80%, recall is 12 ÷ 20 = 60% and accuracy is 189 ÷ 200 = 94.5%.

</details>

**2. Compare costs** Suppose checking a false alarm costs one unit and missing a pond costs six. Which rule has the lower total cost? Find the cost of a miss at which the two rules tie.

<details>
<summary>Check step 2</summary>

Broad costs 32 + 2 × 6 = 44. Strict costs 3 + 8 × 6 = 51. Broad is cheaper under this rule. Strict avoids 29 false alarms and adds six misses. The costs tie when one miss costs 29 ÷ 6 ≈ 4.83 units.

</details>

**3. Try an empty prediction** A third model flags nothing. Find its accuracy and recall. What happens to precision?

<details>
<summary>Check step 3</summary>

It correctly rejects all 180 dry sites, so accuracy is 90%. It finds zero of the 20 ponds, so recall is zero. There are no predicted positives, leaving precision undefined. This model beats Broad on accuracy and fails the goal of finding ponds.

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

**Challenge** A region has 20 pond cells and 180 dry cells. A rule finds 75% of the ponds and flags 5% of dry cells. What fraction of its positive predictions are correct?

- A. 75%
- B. 62.5%
- C. 95%

<details>
<summary>Answer and reasoning</summary>

**B.** The rule finds 15 ponds and flags 9 dry cells. Of 24 positive predictions, 15 are correct. The precision is 15 ÷ 24 = 62.5%.

- **If you chose A** This is the share of real ponds detected. Precision also needs the false alarms among dry cells.
- **If you chose C** That percentage describes how often the rule correctly leaves dry cells unflagged. Count all flagged cells to answer the question.

</details>

## 08 · Detecting change responsibly

A difference image can reflect real change, seasonal cycles, shifts in illumination or a small alignment error. Compare calibrated measurements over a common grid, projection, season and quality mask. Overlay stable edges to check registration. Report both the changed area and the area where a comparison was possible.

### Make two dates comparable

First decide what kind of change you want to detect. A change in vegetation index, a change in tree cover and conversion to another land use require different evidence. A seasonal drop in greenness can occur while the land use stays the same.

Choose images with similar seasonal timing and illumination. Use compatible measurements and align the grids. Inspect stable features such as building corners. If several edges show a bright strip on one side and a dark strip on the other, investigate registration before interpreting individual changes.

A difference map subtracts the earlier value from the later one. The sign depends on that order. Write it in the legend. If a difference is smaller than the uncertainty of the two measurements, the evidence for change may be weak.

### Keep gains and losses separate

A field can lose ten occupied cells at its northern edge and gain ten at its southern edge. The total stays the same. A map of transitions shows where the cover changed. Keep a count of persistent cover, losses, gains and persistent absence.

A two-date comparison should use the intersection of the two valid masks. Imagine a lake that is visible in January and covered by cloud in July. Coding the July pixel as dry invents a loss. A separate missing category preserves the uncertainty.

### Look for an independent check

Compare samples of apparent gains and losses with another source, such as a later field survey or finer imagery. Also check places classified as unchanged. Errors can occur in any of the four groups. A map of apparent change is a starting point for investigation.

### Compare two images of a burn scar

A fire can alter vegetation and moisture across a landscape. The normalised burn ratio, or NBR, compares near infrared with a shortwave infrared band. For Landsat 8 and 9 use reflectances from bands 5 and 7. Subtract band 7 from band 5 and divide by their sum.

Consider a teaching pixel. Before the fire the two values are 0.50 and 0.10, giving an NBR of about 0.67. After the fire they are 0.20 and 0.30, giving −0.20. The differenced index dNBR subtracts the later NBR from the earlier one. Here the difference is about +0.87. This convention reverses the subtraction used for the simple change map above.

Check an unburned site with similar vegetation on the same dates. A seasonal change in the comparison area could also affect the ratio. Field observations help interpret how an index change relates to actual effects on vegetation and soil.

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

### A forest edge over two dates

A fictional inventory covers 120 equal cells, each 20 m square. Only 100 have usable observations on both dates. Each row shows a transition among those 100. The other 20 lack a comparable pair.

| Earlier | Later | Cells |
| --- | --- | --- |
| Trees | Trees | 40 |
| Trees | Other | 12 |
| Other | Trees | 8 |
| Other | Other | 40 |

**1. Compute the two areas** Among cells observed on both dates, calculate the earlier and later tree cover in hectares. Find the net change.

<details>
<summary>Check step 1</summary>

A cell covers 400 m² or 0.04 ha. Earlier cover is 52 cells, or 2.08 ha. Later cover is 48 cells, or 1.92 ha. The net change on the observed area is −4 cells, or −0.16 ha.

</details>

**2. Measure turnover** How much area changed class in either direction? Give its share of the observed area and state the coverage of the comparison.

<details>
<summary>Check step 2</summary>

The 12 losses and eight gains give 20 changed cells, or 0.80 ha. That is 20% of the observed area. The comparable coverage is 100 ÷ 120 ≈ 83.3%. The gross area changing class is five times the size of the net loss.

</details>

**3. Bound the unknown change** Suppose any of the 20 excluded cells could have gained trees, lost trees or stayed the same. What range of net changes is possible across the full grid?

<details>
<summary>Check step 3</summary>

If all 20 lost trees, the total change is −24 cells. If all 20 gained trees, it is +16 cells. The range is −0.96 to +0.64 ha. The observed loss alone cannot determine the direction of change across the full grid. Better observations of the excluded cells would narrow the range.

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

**Challenge** A pixel has NBR 0.40 before a fire and 0.10 afterwards. Using the stated dNBR convention, what should the change layer store?

- A. 0.30
- B. −0.30
- C. 0.50

<details>
<summary>Answer and reasoning</summary>

**A.** The calculation is the earlier value minus the later one, 0.40 − 0.10 = 0.30. That is evidence of a change in the index. Its physical interpretation needs context.

- **If you chose B** This would be the later observation minus the earlier one. Check the order defined for the differenced burn ratio.
- **If you chose C** Adding the two observations loses the direction of change. Use the difference between the dates.

</details>
