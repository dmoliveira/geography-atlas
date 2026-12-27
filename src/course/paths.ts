export const paths = [
  {
    id: 'maps',
    title: 'Maps & coordinates',
    description: 'Read a map, find your bearings and see why a flat world stretches at the poles.',
    lab: 'The living globe',
    type: '3D',
    question: 'How does flattening Earth change what you see?',
    investigation:
      'Locate the Gulf of Guinea, then compare Greenland and Africa in three views. Move your marker ten degrees east at the equator and again at 60° N.',
    observation:
      'Equal Earth preserves area. A ten-degree longitude step at 60° N spans about half its equatorial length. The shortest arc bends away from a non-equatorial parallel.',
    project: 'A map for a new student',
    brief:
      'A student arriving by bus needs to reach a lecture hall. Make a campus map someone can follow without asking you for help.',
    steps: [
      'Invent a campus or use a public plan. Mark the stop, two entrances, a barrier and an accessible alternative. Include north, a legend, date and scale bar.',
      'Measure a two-leg route. Show the map lengths, the scale conversion and a ground-distance estimate. Check against a second method.',
      'Give both versions to a peer or trace them from the opposite direction. Record one confusion and revise the drawing.',
    ],
    deliverable: 'An annotated map, a distance calculation and a short usability note.',
    benchmark:
      'A reader can identify the correct entrance, follow legal connections and reproduce your distance estimate. The scale bar still works after resizing.',
    sources: [
      [
        'USGS · Teaching with topographic maps',
        'https://www.usgs.gov/educational-resources/27-ideas-teaching-topographic-maps-0',
      ],
      [
        'USGS · Map projections',
        'https://www.usgs.gov/faqs/how-are-different-map-projections-used',
      ],
      [
        'USGS · Topographic symbols',
        'https://www.usgs.gov/ngp-standards-and-specifications/us-topo-cartographic-specifications-map-symbol-guide',
      ],
      ['NOAA · Magnetic declination', 'https://www.ncei.noaa.gov/products/magnetic-declination'],
      ['US Naval Observatory · Solar and civil time', 'https://aa.usno.navy.mil/faq/eqtime'],
      ['IANA · Time zone data', 'https://www.iana.org/time-zones'],
      [
        'IETF · Geographic coordinates in GeoJSON',
        'https://www.rfc-editor.org/rfc/rfc7946.html#section-3.1.1',
      ],
    ],
  },
  {
    id: 'land',
    title: 'Physical geography',
    description:
      'Follow the forces that lift mountains, carve valleys and carry sediment to the sea.',
    lab: 'A river in balance',
    type: '2D',
    question: 'When does a delta lose sediment?',
    investigation:
      'Set supply to 12, export to 9 million tonnes per year and trapping to 0%. Predict the balance if one third is trapped. Test 33% and 33.5% to bracket that fraction, then find the value where storage stops changing.',
    observation:
      'Storage changes sign when delivery after trapping equals export. With these inputs the dividing point is 25% trapped. Mass alone cannot tell you the height of a deposit.',
    project: 'From ice to a delta',
    brief:
      'Build an illustrated argument for how a valley and its river mouth might be connected through a changing sediment supply.',
    steps: [
      'Draw a valley cross section, a plan view of one river bend and a branching delta. Mark where erosion and deposition might occur.',
      'Use the sediment lab to calculate three annual budgets. Keep export fixed first, then vary it and explain what changed.',
      'Listen to two Glacier Bay recordings or read the descriptions. Separate what you can observe from what your model assumes.',
    ],
    deliverable: 'A source-to-sea diagram and a three-scenario sediment ledger.',
    benchmark:
      'Every flux has units and a direction. Your interpretation names a piece of field evidence that could overturn it.',
    sources: [
      [
        'National Park Service · Glacial valleys and waterfalls',
        'https://www.nps.gov/glac/learn/nature/glacial-geology.htm',
      ],
      [
        'USGS · The sinking Nazca Plate',
        'https://earthquake.usgs.gov/earthquakes/eventpage/us7000n05d/executive',
      ],
      ['NSIDC · Glacial troughs', 'https://nsidc.org/learn/cryosphere-glossary/glacial-trough'],
      ['USGS · This Dynamic Earth', 'https://pubs.usgs.gov/gip/dynamic/tectonic.html'],
      ['USGS · Plate motions', 'https://pubs.usgs.gov/gip/dynamic/understanding.html'],
      [
        'USGS · Groundwater in karst landscapes',
        'https://pubs.usgs.gov/circ/circ1139/htdocs/natural_processes_of_ground.htm',
      ],
      [
        'National Park Service · Weathering and erosion',
        'https://www.nps.gov/articles/000/weathering-erosion.htm',
      ],
      [
        'USGS · Watersheds and divides',
        'https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins',
      ],
      [
        'NASA · Meanders of the Juruá',
        'https://science.nasa.gov/earth/earth-observatory/the-many-meanders-of-the-jurua-145819/',
      ],
      [
        'USGS · Measuring channel sinuosity',
        'https://pubs.usgs.gov/wri/1993/4032/report.pdf#page=10',
      ],
      [
        'National Park Service · Lateral and medial moraines',
        'https://www.nps.gov/articles/lateralmedialmoraines.htm',
      ],
      ['USGS · Sediment loads entering Puget Sound', 'https://pubs.usgs.gov/fs/2011/3083/'],
      [
        'NSIDC · Glacier movement and retreat',
        'https://nsidc.org/learn/parts-cryosphere/glaciers/science-glaciers',
      ],
      [
        'USGS · Rivers and delta sediment',
        'https://pubs.usgs.gov/of/2003/of03-337/rivers-deltas.html',
      ],
      ['UNDRR · Disaster risk', 'https://www.undrr.org/terminology/disaster-risk'],
      [
        'USGS · What is hydrology?',
        'https://www.usgs.gov/water-science-school/science/what-hydrology',
      ],
    ],
  },
  {
    id: 'climate',
    title: 'Weather & climate',
    description: 'Experiment with sunlight, seasonal cycles and the temperature of a city.',
    lab: 'Seasons & sunlight',
    type: '2D',
    question: 'Why does the length of a day change?',
    investigation:
      'Compare 40° north with 40° south near the June solstice. Try the equator, then move beyond the Arctic Circle. Find a date when day lengths are nearly equal.',
    observation:
      'The hemisphere tilted towards the Sun has longer days. Near the equinoxes most places receive roughly twelve hours. The model ignores the solar disc, refraction, local terrain and time zones.',
    project: 'Shade through the seasons',
    brief:
      'Plan a shaded outdoor study area for a hypothetical campus. Explain the difference between a solar calculation and a measurement of thermal comfort.',
    steps: [
      'Compare noon Sun angles and daylight for three latitudes on both solstices and an equinox. Keep a table.',
      'Estimate the length of a 3 m vertical pole’s shadow as 3 divided by the tangent of solar elevation when the Sun is above the horizon. Sketch one case.',
      'Propose a paired air-temperature study of the site and an unshaded comparison. Control sensor height, time and weather.',
    ],
    deliverable: 'A seasonal diagram, nine observations and a measurement plan.',
    benchmark:
      'Below-horizon conditions are handled explicitly. The claims distinguish surface sunlight, shade geometry and air temperature.',
    sources: [
      [
        'NOAA · Changing seasons',
        'https://www.noaa.gov/education/resource-collections/climate/changing-seasons',
      ],
      [
        'NASA · Rain and vegetation in the Atacama',
        'https://science.nasa.gov/earth/earth-observatory/atacama-greening-144989/',
      ],
      [
        'NASA · Fog in the Yauca and Acarí valleys',
        'https://science.nasa.gov/earth/earth-observatory/foggy-peruvian-valleys-89312/',
      ],
      ['NOAA · Coastal upwelling', 'https://oceanexplorer.noaa.gov/ocean-fact/upwelling/'],
      ['NOAA · Weather and climate', 'https://oceanservice.noaa.gov/facts/weather_climate.html'],
      [
        'WMO · Climate reference periods',
        'https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/climate-services/wmo-climatological-normals',
      ],
      [
        'NASA · Earth’s energy budget',
        'https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/',
      ],
      [
        'National Weather Service · Wind and friction',
        'https://www.weather.gov/source/zhu/ZHU_Training_Page/winds/Wx_Terms/Flight_Environment.htm',
      ],
      ['NOAA · Cloud formation', 'https://www.noaa.gov/jetstream/clouds/how-clouds-form'],
      [
        'NOAA · Windward and leeward slopes',
        'https://oceanservice.noaa.gov/facts/windward-leeward.html',
      ],
      ['EPA · Urban heat islands', 'https://www.epa.gov/heatislands/what-are-heat-islands'],
      ['EPA · Measuring urban heat', 'https://www.epa.gov/heatislands/measuring-heat-islands'],
      [
        'NOAA · The water cycle',
        'https://www.noaa.gov/education/resource-collections/freshwater/water-cycle',
      ],
    ],
  },
  {
    id: 'people',
    title: 'People & places',
    description: 'Study migration, settlement, transport and whose needs appear on a map.',
    lab: 'A city in numbers',
    type: '2D',
    question:
      'Which district needs the most connections, and which has the largest share of households without service?',
    investigation:
      'Compare neighbourhoods using counts and percentages. Find the largest count, then the highest rate. Move the service threshold and compare the affected districts.',
    observation:
      'Harbour leads with 150 unserved households out of 1,250. Lake has 80 out of 320, the highest share at 25%. At a 15% threshold only Lake and Pines qualify.',
    project: 'An atlas of unequal access',
    brief:
      'Advise a fictional city on allocating a limited number of service connections. Explain how the answer changes when you prioritise a high unserved share.',
    steps: [
      'Save the six synthetic neighbourhood rows from the lab. Calculate the fraction and absolute number of unserved households for each.',
      'Allocate 100 new connections under two explicit rules. Use whole connections, respect each area’s unmet demand and compare the remaining gaps.',
      'Make a pair of maps and write a public caption. Explain one limitation of neighbourhood averages and one safeguard for sensitive locations.',
    ],
    deliverable: 'A two-map atlas and a short recommendation comparing both policies.',
    benchmark:
      'Check the six rows sum to 5,220 households with 575 unserved before allocation. After connecting 100 different unserved households, 475 remain. Label each denominator and use a common snapshot. A reader can see who gains less under each rule.',
    sources: [
      [
        'U.S. Census Bureau · Measuring population change',
        'https://www.census.gov/newsroom/blogs/random-samplings/2017/09/population-change.html',
      ],
      [
        'National Geographic · Population density',
        'https://education.nationalgeographic.org/resource/population-density/',
      ],
      ['WorldPop · Population-weighted density', 'https://www.worldpop.org/methods/pwd/'],
      [
        'UN · Population by age and cohort',
        'https://population.un.org/wpp/assets/Files/WPP2024_Methodology-Report_Final.pdf#page=67',
      ],
      [
        'Eurostat · Cities and commuting zones',
        'https://ec.europa.eu/eurostat/web/cities/methodology',
      ],
      ['USGS · Land use and land cover', 'https://pubs.usgs.gov/publication/cir1549/full'],
      [
        'UK design guidance · Density and floor area',
        'https://www.gov.uk/government/publications/national-model-design-code/national-model-design-code-part-2-guidance-notes-html-accessible-version',
      ],
      [
        'World Bank · Access by public transport',
        'https://thedocs.worldbank.org/en/doc/dec35433d7ba89e18cf01a124bd8d059-0190062021/original/TDI-paper-Decarbonizing-Cities-by-Improving-Public-Transport-and-Managing-Land-Use-and-Traffic-October-2021.pdf#page=7',
      ],
      [
        'UN · Shipping and trade',
        'https://woa.un.org/third-world-ocean-assessment/socioecological-systems/sustainable-and-inclusive-ocean-economy/chapter-6-shipping',
      ],
      [
        'ONS · Protecting small counts in tables',
        'https://www.ons.gov.uk/methodology/methodologytopicsandstatisticalconcepts/disclosurecontrol/policyonprotectingconfidentialityintablesofbirthanddeathstatistics',
      ],
    ],
  },
  {
    id: 'survey',
    title: 'Surveying & geodesy',
    description: 'Turn bearings into positions and quantify how uncertainty changes a survey.',
    lab: 'Traverse survey',
    type: '2D',
    question: 'How can a closed loop still be wrong?',
    investigation:
      'Draw four 100 m legs at 0°, 90°, 180° and 270°. Shorten the last to 99 m, then shorten the second to match. Compare the error and the shape.',
    observation:
      'The first change produces a one-metre shift. The second closes the loop again while leaving two incorrect lengths. Independent controls are essential.',
    project: 'Audit a control loop',
    brief:
      'Prepare a quality report for a synthetic four-leg survey. Identify a mistake that a closure test can detect and one it misses.',
    steps: [
      'Record a baseline, an angular error and a distance error. Tabulate east and north components, endpoints and closure for each case.',
      'For a nonzero gap, calculate the closure ratio. Compare the diagonal from the start to the end of leg two against an independent reference of 141.42 m for the intended square.',
      'Explain the assumed horizontal and height reference, units and epoch. Identify where conversion to true or magnetic north would need new information.',
    ],
    deliverable: 'A reproducible survey notebook with an error budget.',
    benchmark:
      'Another reader can reproduce each displacement. A zero error is reported without division by zero, and independent accuracy is assessed separately.',
    sources: [
      [
        'NOAA · Reference frames and epochs',
        'https://www.ngs.noaa.gov/web/surveys/NA2011/NA2011_FAQ.shtml',
      ],
      ['GPS.gov · Trilateration', 'https://www.gps.gov/trilateration'],
      ['GPS.gov · Accuracy', 'https://www.gps.gov/gps-accuracy'],
      [
        'PROJ · Earth-centred coordinates',
        'https://proj.org/en/stable/operations/conversions/cart.html',
      ],
      [
        'NOAA · Measuring relative positions',
        'https://www.ngs.noaa.gov/PUBS_LIB/NGSRealTimeUserGuidelines.v2.0.4.pdf#page=60',
      ],
      ['USGS · Survey levelling', 'https://pubs.usgs.gov/tm/11d3/tm11d3.pdf#page=12'],
      ['NIST · Combining uncertainty', 'https://physics.nist.gov/cuu/Uncertainty/combination.html'],
      ['NGA · WGS 84 parameters', 'https://earth-info.nga.mil/?action=wgs84&dir=wgs84'],
      ['EPSG 7030 · WGS 84 ellipsoid', 'https://epsg.io/7030-ellipsoid'],
      [
        'PROJ · Geodetic and geocentric latitude',
        'https://proj.org/en/stable/operations/conversions/geoc.html',
      ],
      [
        'Portland State University · Traverse adjustment',
        'https://web.pdx.edu/~i1kc/courses/Surveying/Handouts/TraverseAdjustment.html',
      ],
      [
        'GDAL · Pixel coordinates and affine transforms',
        'https://gdal.org/en/stable/tutorials/geotransforms_tut.html',
      ],
      [
        'USGS · Why heights differ',
        'https://www.usgs.gov/faqs/why-dont-elevations-your-maps-agree-those-provided-my-gps-system-which-are-correct',
      ],
    ],
  },
  {
    id: 'gis',
    title: 'GIS & spatial data',
    description: 'Combine vector layers, analyse coverage and choose a grid for your data.',
    lab: 'Buffer & overlay',
    type: '2D',
    question: 'Which locations are covered twice?',
    investigation:
      'Increase the radius around two sites on the local metre grid. Note which sample points qualify for both. Switch between Union and Overlap (the intersection), then coarsen the grid.',
    observation:
      'The union includes points reached by either site. Overlap means both sensors reach the point. At radius 200 m only sample 4 qualifies for Overlap and the circles share zero area. For a larger radius the grid estimate can change with cell size.',
    project: 'A coverage audit',
    brief:
      'Evaluate a hypothetical campus sensor network. Compare the area reached by one or both instruments with the coverage of specific sampling sites.',
    steps: [
      'Export a run from the buffer lab. Check at least three point-to-centre distances by hand, including a point near a boundary.',
      'For radii of 200, 250 and 350 m, compare Union and Overlap at cell sizes of 20 and 100 m. Explain any disagreement and check whether the study frame clips the circles.',
      'Write a short data dictionary with reference system, units, boundary policy and missing-value handling. Describe how to make a geographic export.',
    ],
    deliverable: 'A methods sheet, comparison table and labelled coverage map.',
    benchmark:
      'Count the overlap once in the union. Keep exact sample counts separate from estimated areas. At 350 m the circles extend beyond the frame. Compare only areas clipped to that same rectangle.',
    sources: [
      [
        'QGIS · Vector data',
        'https://docs.qgis.org/3.44/en/docs/gentle_gis_introduction/vector_data.html',
      ],
      [
        'QGIS · Raster data',
        'https://docs.qgis.org/3.44/en/docs/gentle_gis_introduction/raster_data.html',
      ],
      ['IETF · GeoJSON specification', 'https://www.rfc-editor.org/rfc/rfc7946.html'],
      [
        'PROJ · Coordinate axis order',
        'https://proj.org/en/stable/faq.html#why-is-the-axis-ordering-in-proj-not-consistent',
      ],
      ['PROJ · UTM zones', 'https://proj.org/en/stable/operations/projections/utm.html'],
      ['PostGIS · Buffer end styles', 'https://postgis.net/docs/ST_Buffer.html'],
      ['GDAL · Raster resampling', 'https://gdal.org/en/stable/programs/gdalwarp.html'],
    ],
  },
  {
    id: 'sensing',
    title: 'Remote sensing',
    description: 'Read satellite signals, mix spectral bands and test a vegetation index.',
    lab: 'Spectral mixer',
    type: '2D',
    question: 'How green is a mixed pixel?',
    investigation:
      'Compare the canopy and soil presets. Explore a mixed cell, then set red and near infrared to zero. Predict the index before each change.',
    observation:
      'NDVI is a normalised contrast. A positive value alone cannot identify a species. A zero denominator is missing information. Averaging the two input bands before computing a ratio can change the answer.',
    project: 'A satellite evidence card',
    brief:
      'Test whether a vegetation index can distinguish several synthetic surface types and explain a failure case.',
    steps: [
      'Record the four presets. Make a fifth sample with 25% canopy by averaging the bands of Half canopy and Soil. Add a missing sample with both bands zero.',
      'Treat at least 50% canopy as the reference positive class. Predict positive for NDVI at or above 0.15, then 0.40. Count hits, false alarms and misses, keeping the missing sample separate. Verify your counts in Test a canopy rule.',
      'Plan independent verification. Specify dates, weather, sampling strategy and a minimum mapping unit.',
    ],
    deliverable: 'A labelled spectral plot, threshold comparison and validation proposal.',
    benchmark:
      'At 0.15 you get two hits and one false alarm. At 0.40 you get one hit and one miss. Both rules leave five valid samples and one missing. These synthetic trials check your method. Evaluating real performance needs independent labels.',
    sources: [
      [
        'NASA · Active and passive sensors',
        'https://www.nasa.gov/general/what-are-passive-and-active-sensors/',
      ],
      [
        'Google · Precision and recall',
        'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall',
      ],
      [
        'USGS · Landsat NDVI',
        'https://www.usgs.gov/landsat-missions/landsat-normalized-difference-vegetation-index',
      ],
      ['USGS · Laser ranging', 'https://dmsdata.cr.usgs.gov/lidar-monitoring/what-is-lidar'],
      [
        'NASA · Radar observations of flooded forests',
        'https://science.data.nasa.gov/disasters/data-gallery/uavsar-unet-classified',
      ],
      ['USGS · Landsat 8 bands and resolution', 'https://www.usgs.gov/landsat-missions/landsat-8'],
      [
        'USGS · Thermal band sampling',
        'https://www.usgs.gov/faqs/what-are-band-designations-landsat-satellites',
      ],
      [
        'NASA · Modified water index',
        'https://science.data.nasa.gov/disasters/data-gallery/landsat-mndwi',
      ],
      [
        'USGS · Normalized Burn Ratio',
        'https://www.usgs.gov/landsat-missions/landsat-normalized-burn-ratio',
      ],
      [
        'USGS · Differenced burn indices',
        'https://burnseverity.cr.usgs.gov/ravg/background-products-applications',
      ],
      [
        'USGS · Landsat scale factors and fill values',
        'https://www.usgs.gov/faqs/how-do-i-use-a-scale-factor-landsat-level-2-science-products',
      ],
      [
        'USGS · Landsat quality flags',
        'https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands',
      ],
    ],
  },
  {
    id: 'patterns',
    title: 'Spatial statistics',
    description: 'Find clusters, change neighbourhoods and test whether predictions travel.',
    lab: 'Patterns & neighbours',
    type: '2D',
    question: 'Can identical values tell different spatial stories?',
    investigation:
      'Compare a split grid with a checkerboard. Switch rook neighbours to queen neighbours. Edit one cell and predict the change. Finally try a constant grid.',
    observation:
      'Alternation is strongly negative under edge-only adjacency. Diagonals connect equal values in a checkerboard. A constant field has no variance, so the index is undefined.',
    project: 'Test a cluster claim',
    brief: 'Investigate how much an apparent cluster depends on the definition of neighbourhood.',
    steps: [
      'Start with Split and Checkerboard. Verify that each has 18 high and 18 low cells. Save the data and compute the mean and population variance (divide by 36).',
      'Run both adjacency rules. Hand-check the neighbour products for one corner and one central cell. Compare global values across four runs.',
      'Describe a permutation test that keeps the observed values. Explain why a high index alone cannot identify a cause.',
    ],
    deliverable: 'Two grid maps, four index values, and a one-paragraph critique.',
    benchmark:
      'Both grids have mean 0.5 and variance 0.25. With Rook, Split gives 0.8 and Checkerboard −1. With Queen, they give about 0.709 and −0.091. A constant grid has zero variance and no defined index. Explain how the same values produce such different results.',
    sources: [
      [
        'Geographic Data Science with Python · Spatial weights',
        'https://geographicdata.science/book/notebooks/04_spatial_weights.html',
      ],
      [
        'Geographic Data Science with Python · Global spatial autocorrelation',
        'https://geographicdata.science/book/notebooks/06_spatial_autocorrelation.html',
      ],
      [
        'Esri · Empirical semivariograms',
        'https://doc.esri.com/en/arcgis-pro/latest/help/analysis/geostatistical-analyst/modeling-a-semivariogram.html',
      ],
      [
        'Esri · Inverse-distance weighting',
        'https://pro.arcgis.com/en/pro-app/latest/help/analysis/geostatistical-analyst/how-inverse-distance-weighted-interpolation-works.htm',
      ],
      [
        'scikit-learn · Grouped validation',
        'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html',
      ],
      [
        'scikit-learn · Avoiding data leakage',
        'https://scikit-learn.org/stable/common_pitfalls.html',
      ],
    ],
  },
  {
    id: 'routing',
    title: 'Networks & routing',
    description: 'Trace shortest paths, close a bridge and measure the cost of a detour.',
    lab: 'Route planner',
    type: '2D',
    question: 'Which crossing saves the most time?',
    investigation:
      'From A to F with both crossings open, trace the search one settled vertex at a time. Record the first finite time at F and its final cost. Close the north crossing, then close both. Try another origin.',
    observation:
      'With both open, the first estimate for F is 13 minutes and the final route takes 12. Closing the north crossing makes the best trip 13 minutes. Closing both leaves no route. Dijkstra’s guarantee here relies on nonnegative costs.',
    project: 'The missing crossing',
    brief:
      'Assess a bridge closure in a small walking network. Design a test suite that would catch a routing error.',
    steps: [
      'Export the undirected weighted graph. Write adjacency lists and a manual trace of tentative distances from one origin.',
      'Compare three origin–destination pairs before and after a closure. Record absolute delays, ratios and unreachable destinations separately.',
      'Implement a shortest-path routine in your preferred language or use a spreadsheet. Test equal endpoints, a disconnected graph and a cheaper indirect path.',
    ],
    deliverable: 'A route comparison, test cases and an algorithm explanation.',
    benchmark:
      'For A to F, losing the north crossing adds 1 minute, a time ratio of 13 ÷ 12. With both closed there is no finite ratio. For a reachable target stop when it settles. For an unreachable one stop after all reachable vertices settle.',
    sources: [
      [
        'NetworkX · Dijkstra’s algorithm',
        'https://networkx.org/documentation/stable/reference/algorithms/shortest_paths/dijkstra.html',
      ],
      [
        'NetworkX · Choosing a shortest-path algorithm',
        'https://networkx.org/documentation/stable/reference/algorithms/shortest_paths.html',
      ],
      [
        'Goldberg and Harrelson · Landmark bounds',
        'https://www.microsoft.com/en-us/research/wp-content/uploads/2005/01/soda05.pdf',
      ],
      [
        'NetworkX · Multiple sources',
        'https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.shortest_paths.weighted.multi_source_dijkstra.html',
      ],
      [
        'Poole & Mackworth · Consistent heuristics',
        'https://artint.info/3e/html/ArtInt3e.Ch3.S7.html',
      ],
      [
        'NetworkX · A* search',
        'https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.shortest_paths.astar.astar_path.html',
      ],
      [
        'NetworkX · Bridges and connectivity',
        'https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.bridges.bridges.html',
      ],
    ],
  },
  {
    id: 'terrain',
    title: 'Terrain modelling',
    description: 'Rotate a height field, trace drainage and turn a surface into an algorithm.',
    lab: 'Terrain studio',
    type: '3D',
    question: 'Which way would water leave this ridge?',
    investigation:
      'Trace a flow line from two nearby cells and check the first step against the slope table. Change vertical exaggeration in Relief. In Plan compare the 25 m and 50 m contours, then turn the light. Inspect contributing cells and the profile across a row. What stays fixed?',
    observation:
      'Illumination and exaggeration change the drawing. D8 compares the original height drop per unit horizontal step, so the flow path stays fixed unless the starting point or underlying surface changes.',
    project: 'Trace a divide in code',
    brief:
      'Recover a drainage path on a synthetic elevation model and check how the graphic can mislead an observer.',
    steps: [
      'Download the grid. In row 9 mark columns 8 and 10 on opposite sides of the high point. Calculate the first downhill step from each source using 50 m spacing and the longer diagonal distance.',
      'Trace to the edge or a sink. Prove why a strict drop prevents loops. Document how you choose among equal slopes.',
      'Show the surface at two exaggerations. Annotate a feature whose appearance changes and one computed property that does not.',
    ],
    deliverable: 'A plan and a perspective view, plus annotated routing pseudocode.',
    benchmark:
      'From (row 9, column 8) the first move is southwest to 397 m, ending at row 16, column 1. From (9, 10) it is northeast to 412 m, ending at row 1, column 16. Check the two traces take seven and eight steps respectively.',
    sources: [
      [
        'GRASS · Slope and aspect',
        'https://grass.osgeo.org/grass-stable/manuals/r.slope.aspect.html',
      ],
      [
        'GRASS · Watershed modelling',
        'https://grass.osgeo.org/grass-stable/manuals/r.watershed.html',
      ],
      ['GRASS · Visibility', 'https://grass.osgeo.org/grass-stable/manuals/r.viewshed.html'],
      [
        'Esri · Breaklines in a triangulated surface',
        'https://doc.esri.com/en/arcgis-pro/latest/help/data/tin/tin-editing-basics.html',
      ],
      [
        'Esri · Curvature in visibility analysis',
        'https://doc.esri.com/en/arcgis-pro/latest/tool-reference/3d-analyst/how-line-of-sight-works.html',
      ],
      [
        'USGS · From lidar to a terrain model',
        'https://www.usgs.gov/faqs/what-difference-between-lidar-data-and-a-digital-elevation-model-dem',
      ],
      [
        'Esri · Hillshade geometry',
        'https://pro.arcgis.com/en/pro-app/latest/tool-reference/spatial-analyst/how-hillshade-works.htm',
      ],
      [
        'Esri · Flow accumulation',
        'https://pro.arcgis.com/en/pro-app/latest/tool-reference/spatial-analyst/how-flow-accumulation-works.htm',
      ],
    ],
  },
  {
    id: 'databases',
    title: 'Spatial databases',
    description: 'Index geographic features, inspect candidate boxes and check spatial queries.',
    lab: 'Spatial index explorer',
    type: '2D',
    question: 'What can a bounding box rule out?',
    investigation:
      'Start at (300, 180) with radius 105 m. Then test (16, 26) and (21, 26), each at 5 m. Compare the box candidates with the circle matches. Which station moves from a box corner to the circle boundary?',
    observation:
      'The first run has 32 candidates and 28 matches. Station 0 at (21, 31) passes the box test in both small windows. Only the last circle includes it. This demonstration scans every point. A real index can also skip entire groups.',
    project: 'Prove a spatial query',
    brief:
      'Create a location search over sample points and demonstrate that a cheaper prefilter preserves exact results.',
    steps: [
      'Export the points and document their local coordinate frame. Define a schema with stable IDs and an index plan.',
      'Write one brute-force selection and one box-then-circle selection. Test an empty result, a boundary point and a box corner.',
      'Test the three windows in the lab exercise plus zero-radius searches at (0, 0) and (21, 31). Compare result IDs with the SQL example and explain why counting candidates cannot prove a speedup.',
    ],
    deliverable: 'A query or pseudocode pair, test data and a performance hypothesis.',
    benchmark:
      'The five exact counts are 28, 0, 1, 0 and 1 in the order above. The box counts are 32, 1, 1, 0 and 1. Check for missing and extra IDs as well. Only one zero-radius query lands on a station.',
    sources: [
      ['PostGIS · Spatial joins', 'https://postgis.net/workshops/postgis-intro/joins.html'],
      ['PostGIS · Spatial indexing', 'https://postgis.net/workshops/postgis-intro/indexing.html'],
      ['PostGIS · ST_Covers and boundaries', 'https://postgis.net/docs/ST_Covers.html'],
      ['PostGIS · ST_DWithin', 'https://postgis.net/docs/ST_DWithin.html'],
      [
        'PostgreSQL · Keys and constraints',
        'https://www.postgresql.org/docs/current/ddl-constraints.html',
      ],
      ['PostGIS · Coordinate transformation', 'https://postgis.net/docs/ST_Transform.html'],
      ['PostGIS · Containment', 'https://postgis.net/docs/ST_Contains.html'],
      ['PostGIS · Touching boundaries', 'https://postgis.net/docs/ST_Touches.html'],
      ['PostGIS · Crossing an interior', 'https://postgis.net/docs/ST_Crosses.html'],
      ['PostGIS · Tile envelopes', 'https://postgis.net/docs/ST_TileEnvelope.html'],
      [
        'PostGIS · Nearest-neighbour queries',
        'https://postgis.net/workshops/postgis-intro/knn.html',
      ],
      ['SQLite · Counting rows and values', 'https://www.sqlite.org/lang_aggfunc.html'],
      ['SQLite · Conflict handling', 'https://www.sqlite.org/lang_upsert.html'],
      ['SQLite · Window functions', 'https://www.sqlite.org/windowfunctions.html'],
      ['SQLite · R-tree indexes', 'https://www.sqlite.org/rtree.html'],
      ['SQLite · Transactions', 'https://www.sqlite.org/lang_transaction.html'],
    ],
  },
  {
    id: 'design',
    title: 'Engineering decisions',
    description: 'Balance access, cost and constraints in a defensible site selection study.',
    lab: 'Site selector',
    type: '2D',
    question: 'When does a different site win?',
    investigation:
      'Test 0%, 20%, 60%, 62.5% and 80% access weight with all sites eligible. Which two values produce a tie for first place? At 80%, exclude Hall A and choose again.',
    observation:
      'The current site and Hall B tie at 20% with a score of 0.76. A and B tie at 62.5% with 0.675. At 80%, excluding A makes B the winner at 0.64. Eligibility and preference have different effects.',
    project: 'The campus design review',
    brief:
      'Make a recommendation for a shared service site and defend it to a peer who cares about a different outcome.',
    steps: [
      'Define three alternatives including a baseline. State the decision rule, an eligibility test, two competing objectives and the intended users.',
      'Use the route planner to test a crossing closure and the city lab to compare counts with rates. Treat the two datasets as separate demonstrations. Explain what local data would be needed to link them to a campus. Compare three weights and one site exclusion.',
      'Draft a one-page map brief with synthetic or shareable data and a methods appendix. Show a group that might lose under your rule. Ask a peer to reproduce a score or check it independently, then revise the brief.',
    ],
    deliverable: 'A portfolio-ready decision map, data appendix and revision note.',
    benchmark:
      'Readers can reproduce the ranking and identify a condition that changes it. The brief states uncertainty, privacy limits and unresolved evidence needs.',
    sources: [
      [
        'Esri · Weighted overlay',
        'https://pro.arcgis.com/en/pro-app/3.3/tool-reference/spatial-analyst/how-weighted-overlay-works.htm',
      ],
      [
        'Geographic Data Science with Python · Spatial inequality',
        'https://geographicdata.science/book/notebooks/09_spatial_inequality.html',
      ],
      [
        'UK government · Trade-offs and sensitivity in decision analysis',
        'https://www.gov.uk/government/publications/green-book-supplementary-guidance-use-of-multi-criteria-decision-analysis/use-of-multi-criteria-decision-analysis-in-options-appraisal-of-economic-cases',
      ],
    ],
  },
] as const

export type Path = (typeof paths)[number]
export type PathId = Path['id']
export const levels = ['Core', 'Applied', 'Advanced'] as const
export const ordinal = (id: string) => paths.findIndex((p) => p.id === id) + 1
export const year = (id: string) => Math.ceil(ordinal(id) / 4)
export const level = (id: string) => levels[year(id) - 1]
export const findPath = (id: string) => paths.find((p) => p.id === id)
export const pad = (n: number) => String(n).padStart(2, '0')
export const artwork = (id: string) => './art/' + id + '.webp'
export const repo = 'https://github.com/dmoliveira/geography-atlas'
export const discussions = repo + '/discussions'
export const donate = 'https://buy.stripe.com/8x200i8bSgVe3Vl3g8bfO00'
