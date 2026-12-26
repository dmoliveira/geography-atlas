import { useState } from 'react'
import { ArrowLeftRight, MapPinned } from 'lucide-react'
import './campus.css'

type Route = 'A' | 'B' | 'C'
const choices = [
  ['A', 'North'],
  ['B', 'East'],
  ['C', 'West'],
] as const
const trees = [
  [49, 55, 18],
  [86, 81, 13],
  [491, 60, 16],
  [521, 78, 12],
  [584, 210, 19],
  [558, 227, 13],
  [190, 247, 12],
  [56, 198, 16],
  [370, 252, 13],
  [599, 273, 11],
  [138, 315, 12],
  [425, 310, 13],
  [328, 33, 9],
]
export function Campus() {
  const [west, swap] = useState(false)
  const [selection, choose] = useState<Route | null>(null)
  const gate = west ? 'west' : 'east'
  const winner = west ? 'C' : 'B'
  const right = selection === winner
  const door = west ? 200 : 380,
    entry = west ? 140 : 440
  const stop = 260
  const paths = {
    A: 'M260 280V214',
    B: 'M260 280H500V140H' + (west ? 440 : door),
    C: 'M260 280H80V140H' + (west ? door : 140),
  }
  return (
    <section className="campus panel" aria-label="Campus map practice">
      <div className="campus-head">
        <span className="kicker flex">
          <MapPinned size={17} />
          Map reading
        </span>
        <h2 className="minor">Can you reach the library door?</h2>
      </div>
      <svg
        viewBox="0 0 640 340"
        role="img"
        aria-label={
          'North is up. The stop is south of a fenced library. A ends at the south fence. B follows the eastern path and C the western path. A square gate and a door are on the ' +
          gate +
          ' side. Each scale bar spans 50 metres.'
        }
      >
        <defs>
          <pattern id="campus-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 20V0H20" fill="none" stroke="#c4d8c9" strokeWidth=".9" />
          </pattern>
          <pattern
            id="campus-roof"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path d="M0 0V7" stroke="#9fb6b3" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="640" height="340" fill="#e5eddf" />
        <path d="M0 0H150Q123 97 0 126ZM640 83Q506 98 549 218T576 340H640Z" fill="#d6e5cf" />
        <rect width="640" height="340" fill="url(#campus-grid)" />
        <rect x="140" y="50" width="300" height="164" fill="#faf7e9" rx="9" />
        {trees.map(([x, y, r]) => (
          <g transform={'translate(' + x + ' ' + y + ')'} key={x}>
            <ellipse cx="3" cy="4" rx={r} ry={r} fill="#376c5035" />
            <circle r={r} fill="#80ad85" stroke="#558669" strokeWidth="1.3" />
            <ellipse cx={-r * 0.27} cy={-r * 0.3} rx={r * 0.56} ry={r * 0.49} fill="#a7c99a" />
          </g>
        ))}
        {choices.map(([key]) => (
          <path
            key={key}
            d={paths[key]}
            stroke="#fffdf5"
            strokeWidth="19"
            strokeLinejoin="round"
            fill="none"
          />
        ))}
        {choices.map(([key]) => (
          <g key={key}>
            <path
              d={paths[key]}
              fill="none"
              stroke={selection === key ? (right ? '#06624c' : '#ac472a') : '#4f806c'}
              strokeWidth={selection === key ? 9 : 5}
              strokeLinejoin="round"
            />
            <path
              d={paths[key]}
              stroke="transparent"
              strokeWidth="30"
              fill="none"
              onClick={() => choose(key)}
              style={{ cursor: 'pointer' }}
            />
          </g>
        ))}
        <path
          d="M140 120V50H440V120 M140 160V214H440V160"
          stroke="#556364"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="3 7"
          fill="none"
        />
        <path
          d={west ? 'M440 120v40' : 'M140 120v40'}
          stroke="#556364"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="3 7"
        />
        <rect
          x={entry - 10}
          y="130"
          width="20"
          height="20"
          fill="#ffd36c"
          stroke="#533e1c"
          strokeWidth="3"
          rx="2"
        />
        <rect x="204" y="94" width="180" height="88" rx="4" fill="#2f465735" />
        <rect
          x="200"
          y="90"
          width="180"
          height="88"
          rx="4"
          fill="#cfdddd"
          stroke="#406765"
          strokeWidth="2"
        />
        <rect x="207" y="97" width="166" height="74" fill="url(#campus-roof)" />
        <rect x="230" y="111" width="120" height="43" rx="4" fill="#ecf3f0" />
        <text x="290" y="140" textAnchor="middle" fontSize="23" fontWeight="700" fill="#173d33">
          Library
        </text>
        <rect x={door - 5} y="126" width="10" height="28" fill="#073f36" />
        <rect
          x={stop - 16}
          y="264"
          width="32"
          height="32"
          fill="#184e73"
          stroke="white"
          strokeWidth="3"
          rx="8"
        />
        <path
          d="M251 279v-6h18v10h-18z M253 285h3m8 0h3"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
        />
        <text x="260" y="323" textAnchor="middle" fontSize="21" fontWeight="700" fill="#184463">
          Bus stop
        </text>
        {choices.map(([key], i) => {
          const [x, y] = [
            [260, 238],
            [500, 213],
            [80, 225],
          ][i]
          return (
            <g
              key={key}
              transform={'translate(' + x + ' ' + y + ')'}
              onClick={() => choose(key)}
              style={{ cursor: 'pointer' }}
            >
              <circle
                r="18"
                fill={selection === key ? (right ? '#06624c' : '#a94326') : '#183d33'}
                stroke="#fff"
                strokeWidth="3"
              />
              <text textAnchor="middle" y="7" fontSize="20" fill="white" fontWeight="750">
                {key}
              </text>
            </g>
          )
        })}
        <g fill="#173e34" textAnchor="middle" fontWeight="700">
          <text x="586" y="40" fontSize="21">
            N
          </text>
          <path d="M586 48l-12 36 12-6 12 6z" />
          <path d="M510 312v8h100v-8" fill="none" stroke="#173e34" strokeWidth="3" />
          <text x="560" y="306" fontSize="18">
            50 m
          </text>
        </g>
      </svg>
      <div className="map-key">
        <span>
          <i />
          Path
        </span>
        <span>
          <i />
          Fence
        </span>
        <span>
          <i />
          Gate
        </span>
        <span>
          <i />
          Door
        </span>
      </div>
      <div className="campus-choices">
        <div className="choice" role="group" aria-label="Choose a path from the bus stop">
          {choices.map(([key, label]) => (
            <button key={key} aria-pressed={key === selection} onClick={() => choose(key)}>
              {key} · {label}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {selection === null ? (
            <p>Choose a path from the bus stop. Look for the square in the fence.</p>
          ) : right ? (
            <p>
              <strong>You found the {gate} gate.</strong> The three legs measure{' '}
              {west
                ? '90, 70 and 60 metres. That’s a 220 m walk.'
                : '120, 70 and 60 metres. That’s a 250 m walk.'}{' '}
              Check one leg against the scale bar.
            </p>
          ) : (
            <p>
              <strong>The fence blocks path {selection}.</strong> A line that reaches the fence does
              not always pass through it. Try a different path.
            </p>
          )}
        </div>
        <button
          className="textlink"
          onClick={() => {
            swap(!west)
            choose(null)
          }}
        >
          <ArrowLeftRight size={16} />
          Move the gate and door {west ? 'east' : 'west'}
        </button>
      </div>
    </section>
  )
}
