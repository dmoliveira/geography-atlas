import '@fontsource-variable/dm-sans/standard.css'
import '@fontsource-variable/source-serif-4/standard.css'
import '@fontsource-variable/source-serif-4/standard-italic.css'
import '@fontsource/ibm-plex-mono/500.css'
import './styles.css'
import './home.css'
import './reader.css'
import { lazy, Suspense, useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { Bookmark, Heart, Menu, Search, X, ArrowUpRight } from 'lucide-react'
import { findPath, getLesson, repo, donate } from './course'
import { tripFor } from './course/trips'
import { completion } from './progress'
import { JournalProvider, courseKeys, useJournal } from './components/Notebook'
import { ButtonLink, Logo, PublicLink } from './components/Shared'
import { Home } from './components/Home'
import { LabPage, Labs, LessonPage, PathPage, ProjectPage } from './components/Learning'
import { Community, Plan, Progress, Review, Saved, SearchDialog } from './components/Study'
import { Glossary } from './components/Glossary'
import { FieldTrip, Trips } from './components/Media'
import { skillFor, skillIds } from './practice/skills'
import { andes, findCase } from './cases/catalogue'
const AndesStudy = lazy(() => import('./cases/AndesStudy'))
const ClimateStudy = lazy(() => import('./cases/ClimateStudy'))
const Practice = lazy(() => import('./practice/Practice'))
const Atlas = lazy(() => import('./components/Atlas'))
const menu = [
  ['', 'Explore'],
  ['atlas', 'World atlas'],
  ['labs', 'Labs'],
  ['trips', 'Field trips'],
  ['practice', 'Practice'],
  ['community', 'Community'],
]
const secondary = [
  ['plan', 'Study plan'],
  ['glossary', 'Glossary'],
  ['saved', 'Bookmarks'],
  ['progress', 'My progress'],
]
function Header({ here }: { here: string }) {
  const { book } = useJournal(),
    { percent } = completion(book, courseKeys)
  const [search, toggleSearch] = useState(false),
    [mobile, setMobile] = useState(false)
  const [kind] = here.split('?')[0].split('/')
  const active = ['path', 'lesson', 'project', 'plan'].includes(kind)
    ? ''
    : kind === 'lab' || kind === 'case'
      ? 'labs'
      : kind === 'trip'
        ? 'trips'
        : kind
  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobile(false)
      if (document.querySelector('dialog[open]')) return
      const input =
        e.target instanceof HTMLElement &&
        e.target.matches('input, textarea, select, [contenteditable]')
      if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !input)) {
        e.preventDefault()
        toggleSearch(true)
        setMobile(false)
      }
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [])
  useEffect(() => {
    setMobile(false)
    toggleSearch(false)
  }, [here])
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <header className="site-head">
        <div className="wrap head-inner">
          <Logo />
          <nav className="main-nav" aria-label="Main">
            {menu.map(([href, title]) => (
              <a href={'#/' + href} key={title} aria-current={active === href ? 'page' : undefined}>
                {title}
              </a>
            ))}
          </nav>
          <div className="utilities">
            <button
              className="icon bare"
              aria-label="Search"
              title="Search (Ctrl/⌘ K)"
              onClick={() => {
                setMobile(false)
                toggleSearch(true)
              }}
            >
              <Search size={21} />
            </button>
            <a
              className="icon bare bookmarks"
              aria-label="Bookmarks"
              title="Bookmarks"
              href="#/saved"
            >
              <Bookmark size={21} fill={kind === 'saved' ? 'currentColor' : 'none'} />
              {!!book.saved.length && <i />}
            </a>
            <div className="vr" />
            <a
              className="my-progress"
              href="#/progress"
              aria-label={'My progress, ' + percent + '% complete'}
            >
              <svg viewBox="0 0 24 24" width={21} height={21} fill="none" strokeWidth={3}>
                <circle cx={12} cy={12} r={9} stroke="currentColor" opacity=".24" />
                <circle
                  cx={12}
                  cy={12}
                  r={9}
                  transform="rotate(-90 12 12)"
                  stroke="currentColor"
                  pathLength={100}
                  strokeDasharray={percent + ' 100'}
                />
              </svg>
              <span>My progress</span>
            </a>
            <button
              className="icon bare mobile-toggle"
              aria-label="Navigation"
              aria-expanded={mobile}
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobile && (
          <nav aria-label="Mobile" className="mobile-menu">
            {[...menu, ...secondary].map(([href, title]) => (
              <a key={title} href={'#/' + href} onClick={() => setMobile(false)}>
                {title}
              </a>
            ))}
          </nav>
        )}
      </header>
      {search && <SearchDialog close={() => toggleSearch(false)} />}
    </>
  )
}
function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="between">
          <div>
            <Logo />
            <p>Free geography for curious minds, computer scientists and engineers.</p>
          </div>
          <nav aria-label="Footer">
            <a href="#/plan">Study plan</a>
            <a href="#/glossary">Glossary</a>
            <a href="#/community">Community</a>
            <PublicLink href={repo}>GitHub</PublicLink>
            <a className="support" target="_blank" rel="noopener noreferrer" href={donate}>
              <Heart size={16} />
              Support TerraLab
              <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
        <div className="between footnote">
          <span>© 2026 Diego Marinho · Open education</span>
          <span>
            <a href="#/progress">Local data &amp; backups</a> · <a href="./credits.txt">Credits</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
function RouteView({ here }: { here: string }) {
  const [type, id, extra] = here.split('?')[0].split('/')
  const p = findPath(id),
    lesson = getLesson(id),
    trip = tripFor(id)
  if (
    extra === undefined &&
    (!id || ['path', 'lab', 'trip', 'lesson', 'project', 'practice', 'case'].includes(type))
  )
    switch (type) {
      case '':
        return <Home />
      case 'plan':
        return <Plan />
      case 'glossary':
        return <Glossary />
      case 'practice': {
        const skill = id ? skillFor(id) : skillIds[0]
        if (skill) return <Practice id={skill} />
        break
      }
      case 'case': {
        if (id === andes.id) return <AndesStudy />
        const investigation = findCase(id)
        if (investigation) return <ClimateStudy study={investigation} />
        break
      }
      case 'atlas':
        return <Atlas />
      case 'labs':
        return <Labs />
      case 'trips':
        return <Trips />
      case 'progress':
        return <Progress />
      case 'saved':
        return <Saved />
      case 'community':
        return <Community />
      case 'review':
        return <Review />
      case 'path':
        if (p) return <PathPage path={p} />
        break
      case 'lesson':
        if (lesson) return <LessonPage lesson={lesson} />
        break
      case 'project':
        if (p) return <ProjectPage path={p} />
        break
      case 'lab':
        if (p) return <LabPage path={p} />
        break
      case 'trip':
        if (trip) return <FieldTrip trip={trip} />
        break
    }
  return (
    <div className="wrap sub-page">
      <h1>That page is outside the atlas.</h1>
      <ButtonLink href="#/">Explore paths</ButtonLink>
    </div>
  )
}
const current = () => window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '')
// Preserve the reading position for each history entry, including filtered catalogues.
let visitId = 0
const positions = new Map<number, number>()
history.scrollRestoration = 'manual'
function watchRoute(onChange: () => void) {
  addEventListener('hashchange', onChange)
  return () => removeEventListener('hashchange', onChange)
}
function App() {
  // Also read the current URL when subscribing. An early hash navigation can
  // land between the first render and registration of the browser listener.
  const here = useSyncExternalStore(watchRoute, current)
  useLayoutEffect(() => {
    const main = document.getElementById('main')!
    const name =
      here.split('?')[0] === 'atlas'
        ? 'World atlas'
        : here.startsWith('practice')
          ? 'Calculation practice'
          : here.startsWith('case/')
            ? here.split('?')[0] === 'case/andes'
              ? andes.title
              : (findCase(here.split('?')[0].slice(5))?.title ?? 'Climate study')
            : (main.querySelector('h1')?.textContent ?? 'Geography')
    document.title = here ? name + ' · TerraLab' : 'TerraLab · Interactive geography'
    if (here) main.focus({ preventScroll: true })
    const id = history.state?.visitId ?? ++visitId
    visitId = Math.max(visitId, id)
    history.replaceState({ ...history.state, visitId: id }, '')
    window.scrollTo(0, positions.get(id) ?? 0)
    const remember = () => positions.set(id, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [here])
  return (
    <>
      <Header here={here} />
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="wrap loading" role="status">
              Preparing your atlas…
            </div>
          }
        >
          <RouteView key={here} here={here} />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <JournalProvider>
    <App />
  </JournalProvider>,
)
