import type { Lesson } from '../course'
import type { Table } from '../course/parse'
import { ArrowDown, ArrowUp } from 'lucide-react'
import './investigation.css'

// The course uses hash routes. Moving within a lesson should keep its URL,
// the student's open experiment and any work in the notebook intact.
function jump(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'start' })
}

export function SessionLinks() {
  return (
    <nav className="session-links" aria-label="In this lesson">
      <div>
        <span>Session 1</span>
        <button onClick={() => jump('lesson-reading')}>Read</button>
        <button onClick={() => jump('lesson-exercise')}>Try it</button>
      </div>
      <div>
        <span>Session 2</span>
        <button onClick={() => jump('lesson-activity')}>Explore</button>
        <button onClick={() => jump('lesson-problem')}>Apply</button>
        <button onClick={() => jump('lesson-check')}>Quick check</button>
      </div>
    </nav>
  )
}

export function Reading({ lesson }: { lesson: Lesson }) {
  return lesson.reading.map(({ title, paragraphs, code, language }) => (
    <section className="reading-section" key={title}>
      <h2>{title}</h2>
      {paragraphs.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      {code && (
        <pre aria-label={language === 'sql' ? 'SQL example' : 'JavaScript example'}>
          <code>{code}</code>
        </pre>
      )}
    </section>
  ))
}

export function DataTable({ table, headingId }: { table: Table; headingId: string }) {
  return (
    <div className="problem-data">
      <table aria-labelledby={headingId}>
        <thead>
          <tr>
            {table.columns.map((text, i) => (
              <th scope="col" key={i}>
                {text}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([label, ...data], row) => (
            <tr key={row}>
              <th scope="row">{label}</th>
              {data.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Investigation({ lesson }: { lesson: Lesson }) {
  const problem = lesson.problem
  return (
    <section
      className="investigation"
      id="lesson-problem"
      tabIndex={-1}
      aria-labelledby="problem-heading"
    >
      <div className="between">
        <span className="kicker">Session 2 · Apply</span>
        <button className="textlink" onClick={() => jump('lesson-reading')}>
          <ArrowUp size={16} /> Back to reading
        </button>
      </div>
      <h2 id="problem-heading">{problem.title}</h2>
      {problem.paragraphs.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      <DataTable table={problem} headingId="problem-heading" />
      <ol>
        {problem.steps.map((step, i) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.prompt}</p>
            <details>
              <summary>Check step {i + 1}</summary>
              {step.answer.map((text, n) => (
                <p key={n}>{text}</p>
              ))}
            </details>
          </li>
        ))}
      </ol>
      <button className="textlink" onClick={() => jump('lesson-notes')}>
        <ArrowDown size={16} /> Write a field note
      </button>
    </section>
  )
}
