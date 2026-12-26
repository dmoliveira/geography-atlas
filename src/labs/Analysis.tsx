import type { ReactNode } from 'react'
import { useSetting } from './Settings'
import { oneOf } from './parameters'
import './analysis.css'

export function Analysis({
  setting,
  title,
  children,
}: {
  setting: string
  title: string
  children: ReactNode
}) {
  const [open, set] = useSetting(setting, 'closed', oneOf(['closed', 'open']))
  return (
    <details
      className="lab-analysis"
      open={open === 'open'}
      onToggle={(e) => set(e.currentTarget.open ? 'open' : 'closed')}
    >
      <summary>{title}</summary>
      <div className="analysis-content">{children}</div>
    </details>
  )
}
