import { Analysis } from './Analysis'
import { useSetting } from './Settings'
import { range } from './parameters'
import { Slider, fmt } from './Controls'
import { classify } from './classification'
import { CSV } from '../components/Notebook'

const percent = (value: number | null) => (value === null ? 'Undefined' : fmt(100 * value) + '%')
const flag = (v: boolean | null) => (v === null ? 'Missing' : v ? 'Positive' : 'Negative')

export function CanopyRule({ current }: { current: number | null }) {
  const [cutoff, adjust] = useSetting('cutoff', 0.15, range(-1, 1, 0.01))
  const { rows, hits, falseAlarms, misses, masked, precision, recall } = classify(cutoff)
  return (
    <Analysis setting="classifier" title="Test a canopy rule">
      <p>
        A reference sample is positive when at least half its area is canopy. Predict positive
        whenever NDVI reaches the cutoff. Can you find a cutoff that classifies all five usable
        samples correctly? Work with the original ratios before rounding.
      </p>
      <Slider
        title="NDVI cutoff"
        value={cutoff}
        min={-1}
        max={1}
        step={0.01}
        onChange={adjust}
        format={(value) => value.toFixed(2)}
      />
      <div className="tags" role="group" aria-label="Try a cutoff">
        {[0.15, 0.2, 0.4, 0.51].map((v) => (
          <button key={v} className="tag" onClick={() => adjust(v)} aria-pressed={cutoff === v}>
            {v.toFixed(2)}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="analysis-summary">
        <div>
          Precision<strong>{percent(precision)}</strong>
          <small>
            {hits} hits among {hits + falseAlarms} predicted positives
          </small>
        </div>
        <div>
          Recall<strong>{percent(recall)}</strong>
          <small>
            {hits} hits among {hits + misses} reference positives
          </small>
        </div>
        <div>
          Your current mix<strong>{current === null ? 'Masked' : flag(current >= cutoff)}</strong>
          <small>Separate from the test set</small>
        </div>
      </div>
      <table aria-label="Canopy classification results">
        <thead>
          <tr>
            <th scope="col">
              Sample<small>NIR / red</small>
            </th>
            <th scope="col">
              NDVI<small>Reference</small>
            </th>
            <th scope="col">
              Result<small>Prediction</small>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr
              key={s.name}
              className={s.result === 'Miss' || s.result === 'False alarm' ? 'mistake' : undefined}
            >
              <th scope="row">
                {s.name}
                <small>
                  {s.nir}% / {s.red}%
                </small>
              </th>
              <td>
                {s.index === null ? '—' : fmt(s.index, 3)}
                <small>{flag(s.reference)}</small>
              </td>
              <td>
                <b>{s.result}</b>
                <small>{flag(s.positive)}</small>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        {precision === null
          ? 'No sample meets this cutoff. Precision has a zero denominator. '
          : ''}
        {masked} sample has no usable ratio and stays out of both scores. The same six synthetic
        samples are used to tune and check the rule. For a real map, test on separate labelled
        sites.
      </p>
      <CSV
        name="canopy"
        label="Download classification CSV"
        rows={[
          [
            'sample',
            'nir_percent',
            'red_percent',
            'reference',
            'ndvi',
            'cutoff',
            'prediction',
            'result',
          ],
          ...rows.map((s) => [
            s.name,
            s.nir,
            s.red,
            flag(s.reference),
            s.index ?? 'NA',
            cutoff,
            flag(s.positive),
            s.result,
          ]),
        ]}
      />
    </Analysis>
  )
}
