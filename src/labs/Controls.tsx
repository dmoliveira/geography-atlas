import type { ReactNode } from 'react'
export const fmt = (value: number, max = 1) =>
  value.toLocaleString('en-US', { maximumFractionDigits: max })
export const amber = '#ffc866',
  leaf = '#146450',
  ink = '#103832',
  blue = '#246ca2'
export function Slider({
  title,
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  unit = '',
  format,
}: {
  title: string
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (n: number) => void
  unit?: string
  format?: (n: number) => string
}) {
  const text = format ? format(value) : fmt(value, 2) + unit
  return (
    <label className="slider">
      <span>
        {title} <strong>{text}</strong>
      </span>
      <input
        type="range"
        value={value}
        aria-label={title}
        aria-valuetext={text}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(e.currentTarget.valueAsNumber)}
      />
    </label>
  )
}
export function Choice<T extends string>({
  label,
  options,
  active,
  onChange,
}: {
  label: string
  options: readonly T[]
  active: T
  onChange: (option: T) => void
}) {
  return (
    <div className="choice" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === active} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  )
}
export function Metric({ name, value }: { name: string; value: ReactNode }) {
  return (
    <div>
      <small>{name}</small>
      <strong>{value}</strong>
    </div>
  )
}
export function Stats({ children }: { children: ReactNode }) {
  return (
    <div className="stats" aria-live="polite">
      {children}
    </div>
  )
}
export function Workbench({
  children,
  controls,
  caption,
}: {
  children: ReactNode
  controls: ReactNode
  caption: ReactNode
}) {
  return (
    <div className="workbench">
      <div className="visual">
        <div className="plot">{children}</div>
        <div className="caption">{caption}</div>
      </div>
      <div className="knobs">{controls}</div>
    </div>
  )
}
export function Select({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly string[]
  value: string
  onChange: (s: string) => void
}) {
  return (
    <label className="vlabel">
      {label}
      <select value={value} onChange={(e) => onChange(e.currentTarget.value)}>
        {options.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </label>
  )
}
