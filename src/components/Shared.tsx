import { useEffect, useRef, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  X,
  Check,
  BookOpen,
  FlaskConical,
  FolderKanban,
  Clock3,
} from 'lucide-react'
import { artwork, level, ordinal, pad, repo, year, type Path } from '../course'
import { Save, useJournal } from './Notebook'

export function Logo() {
  return (
    <a className="logo" href="#/" aria-label="TerraLab home">
      <img src="./mark.svg" alt="" width={39} height={39} />
      TerraLab
    </a>
  )
}
export function Modal({
  label,
  onClose,
  children,
  wide = false,
}: {
  label: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const old = document.body.style.overflow
    const el = ref.current!
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = old
      el.close()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={wide ? 'modal wide' : 'modal'}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="dialog-inner">
        <button className="icon close" aria-label="Close dialog" onClick={onClose}>
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
export function Crumbs({ links = [] }: { links?: [string, string][] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <a href="#/">Explore</a>
      {links.map(([label, url], i) => (
        <span key={i}>
          <ChevronRight size={13} />
          {url ? <a href={'#/' + url}>{label}</a> : <span aria-current="page">{label}</span>}
        </span>
      ))}
    </nav>
  )
}
export function Intro({
  kicker,
  title,
  children,
  actions,
}: {
  kicker: string
  title: string
  children?: ReactNode
  actions?: ReactNode
}) {
  return (
    <header className="intro">
      <div>
        <span className="kicker">{kicker}</span>
        <h1>{title}</h1>
        {children && <div className="lead">{children}</div>}
      </div>
      {actions}
    </header>
  )
}
export function Bar({ value }: { value: number }) {
  return (
    <div
      role="progressbar"
      aria-label="Completion"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="bar"
    >
      <div style={{ width: value + '%' }} />
    </div>
  )
}
export function PathCard({ path: p, list = false }: { path: Path; list?: boolean }) {
  const { book } = useJournal()
  const count = book.done.filter((k) => k.startsWith('lesson/' + p.id + '-')).length
  return (
    <article className={'path-card ' + (list ? 'row-card' : '')}>
      <div className="cover">
        <img
          alt=""
          src={artwork(p.id)}
          width={874}
          height={430}
          loading={ordinal(p.id) > 3 ? 'lazy' : 'eager'}
        />
        <span className={'level y' + year(p.id)}>
          <i />
          {level(p.id)}
        </span>
      </div>
      <Save id={'path/' + p.id} name={p.title} />
      <div className="card-copy">
        <div className="meta mono">
          PATH {pad(ordinal(p.id))} <span>·</span> YEAR {year(p.id)}
        </div>
        <h3>
          <a className="stretch" href={'#/path/' + p.id}>
            {p.title}
            <ArrowUpRight size={21} />
          </a>
        </h3>
        <p>{p.description}</p>
        <div className="counts">
          <span>
            <BookOpen />8 lessons
          </span>
          <span>
            <FlaskConical />1 lab
          </span>
          <span>
            <FolderKanban />1 project
          </span>
        </div>
        {!!count && (
          <div className="flex small-progress">
            <Bar value={Math.round((100 * count) / 8)} />
            <span>{count}/8</span>
          </div>
        )}
      </div>
    </article>
  )
}
export function Status({ done, n }: { done: boolean; n?: string | number }) {
  return (
    <span className={'step' + (done ? ' checked' : '')}>
      {done ? (
        <>
          <Check size={17} />
          <span className="sr">Completed</span>
        </>
      ) : (
        (n ?? '·')
      )}
    </span>
  )
}
export function MetaTime({ children }: { children: ReactNode }) {
  return (
    <span className="flex">
      <Clock3 size={16} />
      {children}
    </span>
  )
}
export function ButtonLink({
  href,
  children,
  kind = 'primary',
}: {
  href: string
  children: ReactNode
  kind?: string
}) {
  return (
    <a className={'btn ' + kind} href={href}>
      {children}
      <ArrowRight size={17} />
    </a>
  )
}
export function PublicLink({
  href,
  children,
  className = 'textlink',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <ArrowUpRight size={16} />
      <span className="sr"> (opens a new tab)</span>
    </a>
  )
}
export function Sources({ path: p }: { path: Path }) {
  return (
    <section className="panel reading">
      <h2 className="minor">Further reading</h2>
      {p.sources.map(([title, url]) => (
        <PublicLink key={url} href={url}>
          {title}
        </PublicLink>
      ))}
      <PublicLink href={repo + '/blob/main/docs/course/' + p.id + '.md'}>
        Read this path on GitHub
      </PublicLink>
    </section>
  )
}
