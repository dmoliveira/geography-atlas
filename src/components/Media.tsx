import { ArrowRight, Play, Volume2 } from 'lucide-react'
import { films, type FilmId, duration } from '../course/films'
import { trips, nps, type Trip } from '../course/trips'
import { artwork, getLesson, pad } from '../course'
import { ButtonLink, Crumbs, Intro, Modal, PublicLink } from './Shared'
import { CopyLink, Note, Save } from './Notebook'
import { Listen } from './Listen'
export function Movie({ id, play = false }: { id: FilmId; play?: boolean }) {
  const title = id === 'intro' ? 'TerraLab introduction' : trips.find((t) => t.id === id)?.question
  const transcript = films[id].map(([, heading, text]) => heading + '. ' + text).join(' ')
  return (
    <div className="movie">
      <video
        controls
        playsInline
        autoPlay={play}
        preload="none"
        poster={artwork(id === 'intro' ? 'alpine' : id)}
        aria-label={title}
      >
        <source
          src={'./media/' + id + '.mp4'}
          type={
            id === 'alpine'
              ? 'video/mp4; codecs="avc1.64001f, mp4a.40.2"'
              : 'video/mp4; codecs="avc1.64001f"'
          }
        />
        <source
          src={'./media/' + id + '.webm'}
          type={id === 'alpine' ? 'video/webm; codecs="vp9, opus"' : 'video/webm; codecs="vp9"'}
        />
        <track kind="captions" label="English" srcLang="en" src={'./media/' + id + '.vtt'} />
      </video>
      <div className="between movie-info">
        <span>
          {duration(id)} seconds · {id === 'alpine' ? 'Glacier sounds' : 'Silent'} · On-screen text
        </span>
        <a href={'./media/' + id + '.mp4'} download>
          Download MP4
        </a>
      </div>
      <details className="transcript">
        <summary>Read or listen to the transcript</summary>
        <Listen text={transcript} label="Listen to text" />
        {films[id].map(([, heading, text]) => (
          <p key={heading}>
            <b>{heading}</b> {text}
          </p>
        ))}
        {id === 'alpine' && (
          <p>
            Sounds of glacier calving and water were recorded at Margerie Glacier in Alaska by H.
            Lentfer, National Park Service. The illustration shows a different, imagined landscape.
          </p>
        )}
      </details>
    </div>
  )
}
export function FilmModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal label="Watch the introduction" onClose={onClose} wide>
      <h2>Welcome to TerraLab</h2>
      <Movie id="intro" play />
    </Modal>
  )
}
export function Trips() {
  return (
    <div className="wrap sub-page">
      <Crumbs links={[['Field trips', '']]} />
      <Intro kicker="Field library" title="Field trips">
        Watch a landscape change, listen to a glacier and take the question back to the lab.
      </Intro>
      <div className="grid-cards">
        {trips.map((t) => (
          <article className="path-card" key={t.id}>
            <div className="cover">
              <img src={artwork(t.id)} alt="" style={{ objectPosition: 'right' }} />
              <span className="level">
                <Play size={13} fill="currentColor" />
                {duration(t.id)} sec
              </span>
            </div>
            <Save name={t.title} id={'trip/' + t.id} />
            <div className="card-copy">
              <div className="meta mono">{t.tag}</div>
              <h3>
                <a className="stretch" href={'#/trip/' + t.id}>
                  {t.title}
                  <ArrowRight size={20} />
                </a>
              </h3>
              <p>{t.story}</p>
            </div>
          </article>
        ))}
      </div>
      <section className="block">
        <span className="kicker">Glacier Bay · Alaska</span>
        <h2>Sounds from the ice</h2>
        <p className="lead">
          Three field recordings by H. Lentfer, National Park Service. Compare a large fracture with
          waves against ice and bubbles from melting ice.
        </p>
        <div className="grid-cards sound-list">
          {trips.map((t, i) => (
            <article key={t.audio} className="panel">
              <div className="meta mono flex">
                <Volume2 size={16} /> Recording {pad(i + 1)}
              </div>
              <h3>{t.sound}</h3>
              <audio
                controls
                preload="none"
                aria-label={t.sound}
                src={'./media/' + t.audio + '.mp3'}
              />
              <p>{t.listen}</p>
              <details>
                <summary>Sound description</summary>
                <p>{t.heard}</p>
                <small>{t.credit} · H. Lentfer / NPS</small>
              </details>
            </article>
          ))}
        </div>
        <PublicLink href={nps}>Original recordings and credits</PublicLink>
      </section>
      <section className="block panel">
        <h2>How to explore the course</h2>
        <Movie id="intro" />
      </section>
    </div>
  )
}
export function FieldTrip({ trip: t }: { trip: Trip }) {
  return (
    <div className="wrap sub-page">
      <Crumbs
        links={[
          ['Field trips', 'trips'],
          [t.title, ''],
        ]}
      />
      <Intro
        kicker={t.tag}
        title={t.title}
        actions={<Save id={'trip/' + t.id} name={t.title} compact={false} />}
      >
        {t.question}
      </Intro>
      <div className="split-page">
        <div>
          <Movie id={t.id} />
          <p className="fine">
            This film uses an illustrated landscape and a simplified teaching model. The diagrams
            are drawn in JavaScript.
          </p>
          <section className="block">
            <h2>Look closer</h2>
            {t.pins.map((p) => (
              <section className="observation" key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.body}</p>
                <a className="textlink" href={'#/lesson/' + p.lesson}>
                  {getLesson(p.lesson)?.title}
                  <ArrowRight size={16} />
                </a>
              </section>
            ))}
          </section>
        </div>
        <aside className="stack">
          <div className="panel">
            <span className="kicker">Meet the model</span>
            <h2 className="minor">{t.story}</h2>
            <ButtonLink
              href={
                '#/lab/' + (t.id === 'alpine' ? 'terrain' : t.id === 'city' ? 'routing' : 'land')
              }
            >
              Try the lab
            </ButtonLink>
          </div>
          <Note id={'trip/' + t.id} prompt={t.question} />
          <CopyLink />
        </aside>
      </div>
    </div>
  )
}
