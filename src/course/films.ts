export type Shot = readonly [number, string, string]
export const films = {
  intro: [
    [
      7,
      'One valley, many questions',
      'Why is the valley so much wider than the stream? Geography begins with something you can see.',
    ],
    [
      7,
      'Locate it',
      'Drag the globe and pin two places. A map changes the view. The distance on Earth stays the same.',
    ],
    [
      7,
      'Look for a process',
      'Cut a profile across a valley. A flat floor and steep sides give us a clue about past ice.',
    ],
    [
      7,
      'Build a model',
      'Replace a street map with a network. What happens to the fastest walk when the bridge closes?',
    ],
    [
      7,
      'Try it yourself',
      'Pick a path, test your prediction in a lab, then record what changed your mind in your field notes.',
    ],
  ],
  alpine: [
    [
      7,
      'Read a glacial valley',
      'Start at the stream. Now look up both walls. How much of this valley could the stream fill?',
    ],
    [
      6,
      'Take a cross section',
      'Imagine cutting from one ridge to the other. The horizontal axis measures the distance across the valley.',
    ],
    [
      7,
      'A channel cut by water',
      'A stream can cut down into rock. Material moves off the slopes towards a narrow, V-shaped floor.',
    ],
    [
      7,
      'Ice reaches the walls',
      'Moving ice can grind both the floor and the walls. A U-shaped trough may remain after the ice retreats.',
    ],
    [
      6,
      'Seek a second clue',
      'Shape alone is a clue. Look for glacial scratches or ridges of debris before concluding that ice was here.',
    ],
  ],
  delta: [
    [
      6,
      'Where does the sand go?',
      'A river can split into branches at the coast. Sand settles where water loses the energy to carry it.',
    ],
    [
      6,
      'Count the incoming load',
      'Suppose twelve million tonnes arrive each year and nine leave for the sea. Three million tonnes stay.',
    ],
    [
      7,
      'Hold some back',
      'Trap a quarter of the incoming sediment upstream. Nine now arrive at the delta and nine leave.',
    ],
    [
      7,
      'Cross the threshold',
      'With one third trapped, only eight arrive. If nine still leave, the delta loses a million tonnes each year.',
    ],
    [
      6,
      'Question the model',
      'We held export constant. What could waves, tides or a change in river discharge do to that assumption?',
    ],
  ],
  city: [
    [
      6,
      'Two ways across',
      'A river separates two neighbourhoods. The closest bridge need not be on the fastest route.',
    ],
    [
      7,
      'Turn streets into a graph',
      'Circles are junctions. Links are paths in both directions. Each number is a walking time in minutes.',
    ],
    [
      7,
      'Find the cheapest walk',
      'From A to F, the north crossing wins. Add two, one, four, three and two. That makes twelve minutes.',
    ],
    [
      6,
      'Close the north bridge',
      'The route through C and E costs two plus nine plus two. That is thirteen minutes, one minute longer.',
    ],
    [
      6,
      'Remove both crossings',
      'The map distance is unchanged. Now there is no path at all. Count lost access separately from delay.',
    ],
  ],
} as const satisfies Record<string, readonly Shot[]>
export type FilmId = keyof typeof films
export const duration = (id: FilmId) => films[id].reduce<number>((s, c) => s + c[0], 0)
