export const briefs = {
  seasons: {
    task: 'Start with São Paulo and London. Locate each point, then predict which one will be warmer in January. Find the warmest and coolest monthly means for both. Try Quito and Singapore next. Can latitude alone explain your results?',
    method:
      'Subtract the coolest monthly mean from the warmest to find the temperature range. For precipitation, multiply the mean daily rate by the number of days in that month. In this workbook February has 28 days.',
    answer:
      'In January the two original samples average 22.25 °C near São Paulo and 4.06 °C near London. Their annual temperature ranges are 6.65 °C and 13.44 °C. The two equatorial samples show how much latitude leaves unexplained. Elevation and coastal influence are worth investigating.',
    challenge:
      'Sketch both cycles with units. Add a caption explaining one surprise and name a local feature this grid might miss.',
    link: 'lesson/climate-01',
    lesson: 'Weather, climate and baselines',
  },
  windows: {
    task: 'Find the wettest three-month period near São Paulo. Write down the three separate depths before adding them. Try the same calculation for Mumbai. Predict what the chart will look like if the window spans twelve months.',
    method:
      'Each pair of bars begins in the labelled month. Count forward and wrap December to January. To shift one month, remove the departing depth and add the incoming depth. The code uses integer hundredths of a millimetre to preserve exact ties.',
    answer:
      'Near São Paulo, December through February gives 183.83 + 239.63 + 196.28 = 619.74 mm. Near Mumbai, June through August gives 1,819.88 mm. Every twelve-month window must contain the same twelve samples, so all starts tie within each series.',
    challenge:
      'Write a direct sum and a rolling sum. Compare every start. Explain why summing all twelve outputs counts each input exactly once per month of window width.',
    link: 'lesson/patterns-03',
    lesson: 'A spatial lag',
  },
  water: {
    task: 'Try Mumbai with an 80 m² roof, 80% capture, 120 L/day and a 3,000 L tank. Compare seasonal precipitation with an even daily rate for the same year. Does surplus water in one month always cover the next shortage?',
    method:
      'Each millimetre over a square metre yields one litre before losses. Start empty in January. Add inflow, supply the month’s demand if possible, then cap the remainder at tank capacity. Record both spills and unmet demand. The even run spreads the annual depth over 365 days.',
    answer:
      'Near Mumbai, January’s 1.24 mm yields 79.36 L against 3,720 L requested. The seasonal run supplies about 57.0% of annual demand. The same annual inflow spread evenly supplies 100%. Increasing the tank cannot help the first dry January when storage begins empty.',
    challenge:
      'Check opening storage + inflow = supplied + spill + closing storage. Try reducing demand, then increasing capacity. Submit a recommendation with one limitation. This model treats precipitation as liquid and hides storms, snow, dry days and variation between years. It cannot size a real installation.',
    link: 'lesson/climate-05',
    lesson: 'Water moving through a basin',
  },
}
