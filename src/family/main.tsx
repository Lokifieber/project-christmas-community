import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import { Pause, Play, Snowflake } from 'lucide-react'
import { AccessForm } from '../AccessForm'
import { Snow } from '../components/Weather'
import { useMotionPreference } from '../motionPreference'
import { Exterior } from '../wonderland/Exterior'
import { Palette } from '../wonderland/Palette'
import '../styles.css'
import '../wonderland/wonderland.css'
import './family.css'

const api = '/familie/api/'
type Letter = {
  recipient: string
  greeting: string
  signature: string
  heading: string
  demo: boolean
  postmark: { message: string; year: string }
  rap: boolean
  photo: boolean
}

const sparklePositions = [
  [-91, -32], [-74, 24], [-53, -56], [-36, 46], [29, -59], [47, 48], [77, -34], [91, 13],
]

function FamilyCard({ letter, reduced }: { letter: Letter; reduced: boolean }) {
  const [phase, setPhase] = useState<'envelope' | 'reveal' | 'closed' | 'open'>('envelope')
  const opened = phase === 'open'
  const {greeting, signature} = letter
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(.65)
  const [audioError, setAudioError] = useState(false)
  const [photoError, setPhotoError] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)
  const graph = useRef<{ context: AudioContext; gain: GainNode } | null>(null)
  const card = useRef<HTMLElement>(null)
  const cover = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const player = audio.current
    return () => {
      player?.pause()
      void graph.current?.context.close().catch(() => {})
      graph.current = null
    }
  }, [letter.rap])

  useEffect(() => {
    if (phase !== 'reveal') return
    const reveal = window.setTimeout(() => setPhase('closed'), reduced ? 0 : 760)
    return () => clearTimeout(reveal)
  }, [phase, reduced])

  useEffect(() => {
    if (phase === 'closed') cover.current?.focus({ preventScroll:true })
    if (opened) card.current?.focus({ preventScroll:true })
  }, [phase, opened])

  function play() {
    const player = audio.current
    if (!player) return
    if (window.AudioContext && !graph.current) {
      const context = new AudioContext()
      const gain = context.createGain()
      context.createMediaElementSource(player).connect(gain).connect(context.destination)
      graph.current = { context, gain }
    }
    if (graph.current) {
      graph.current.gain.gain.value = volume
      void graph.current.context.resume().catch(() => setAudioError(true))
    } else {
      player.volume = volume
    }
    setAudioError(false)
    void player.play().catch(() => setAudioError(true))
  }

  return <>
    <div className="family-bookstage" data-phase={phase}>
      <div className="family-envelope" aria-hidden={phase !== 'envelope'} inert={phase !== 'envelope'}>
        <div className="family-envelope-back" aria-hidden="true"/>
        <div className="family-envelope-front" aria-hidden="true"/>
        <div className="family-envelope-flap" aria-hidden="true"/>
        <div className="family-addressee" aria-hidden="true">{letter.recipient}</div>
        <span className="family-postmark">
          <span>{letter.postmark.message}</span>
          <span>{letter.postmark.year}</span>
        </span>
        <button className="family-seal" type="button" aria-label="Umschlag öffnen" onClick={() => setPhase('reveal')}>
          <Snowflake aria-hidden="true"/>
        </button>
      </div>
      <div className="family-book-reveal" aria-hidden={phase === 'envelope'} inert={phase === 'envelope'}>
        <div className="family-book" data-open={opened}>
          <article className="family-page family-page-right" ref={card} tabIndex={-1} aria-hidden={!opened} inert={!opened}>
            <Snowflake className="family-card-ornament" aria-hidden="true"/>
            <p>{greeting}</p>
            {signature && <p className="family-signature"><span>{signature}</span></p>}
          </article>
          <div className="family-leaf">
            <button type="button" className="family-cover" ref={cover} disabled={phase !== 'closed'}
              aria-label="Weihnachtskarte aufklappen" aria-hidden={opened}
              onClick={() => { setPhase('open'); play() }}>
              <span className="family-cover-rule" aria-hidden="true"/>
              <Snowflake className="family-cover-ornament" aria-hidden="true"/>
              <span className="family-cover-title">{letter.heading}</span>
              <span className="family-cover-recipient">{letter.recipient}</span>
            </button>
            <div className="family-page family-page-left" aria-hidden={!opened} inert={!opened}>
              <figure className="family-photo" data-photo={letter.photo && opened && !photoError}>
                {letter.photo && opened && !photoError
                  ? <img src={api + 'media/photo'} alt="Familienfoto" onError={() => setPhotoError(true)}/>
                  : <img src="/winter-postcard.svg" alt="Verschneites Weihnachtshaus"/>}
              </figure>
            </div>
          </div>
        </div>
      </div>
      {opened && !reduced && <div className="family-sparkles" aria-hidden="true">
        {sparklePositions.map(([x, y], i) => <i key={x}
          style={{'--spark-x': x + 'px', '--spark-y': y + 'px', '--spark-delay': i * 19 + 'ms'} as CSSProperties}/>)}
      </div>}
    </div>

    {letter.rap && <audio ref={audio} src={api + 'media/music'} preload="none"
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setAudioError(true) }}/>}
    {opened && letter.rap && <div className="family-player" aria-label="Weihnachtsmusik">
      <button className="family-play" type="button" onClick={() => {
        if (audio.current?.paused) play()
        else audio.current?.pause()
      }}>{playing ? <Pause aria-hidden="true"/> : <Play aria-hidden="true"/>}
        {playing ? 'Musik pausieren' : 'Musik abspielen'}</button>
      <label>Lautstärke <input type="range" min="0" max="1" step=".05" value={volume} onChange={event => {
        const value = Number(event.currentTarget.value)
        if (graph.current) graph.current.gain.gain.value = value
        else if (audio.current) audio.current.volume = value
        setVolume(value)
      }}/></label>
      {audioError && <p role="status">Die Musik konnte gerade nicht abgespielt werden.</p>}
    </div>}
  </>
}

function Family() {
  const { reduced } = useMotionPreference()
  const [letter, setLetter] = useState<Letter | null>(null)
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const request = useRef<AbortController | null>(null)

  const refresh = useCallback(async () => {
    request.current?.abort()
    const active = new AbortController()
    request.current = active
    try {
      const response = await fetch(api + 'session', { cache:'no-store', signal:active.signal })
      if (response.status === 401) {
        setLetter(null)
        return
      }
      if (!response.ok) throw new Error('session')
      const data: Letter = await response.json()
      if (!active.signal.aborted) setLetter(data)
    } catch {
      if (!active.signal.aborted) setMessage('Die Verbindung ist fehlgeschlagen. Bitte versuche es erneut.')
    }
  }, [])

  useEffect(() => {
    const sync = () => { if (!document.hidden) void refresh() }
    const initial = window.setTimeout(sync, 0)
    const timer = window.setInterval(sync, 60_000)
    document.addEventListener('visibilitychange', sync)
    return () => {
      request.current?.abort()
      clearTimeout(initial)
      clearInterval(timer)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [refresh])

  async function login(password: string) {
    setPending(true)
    setMessage('')
    try {
      const response = await fetch(api + 'login', {
        method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ password }),
      })
      if (response.ok) await refresh()
      else setMessage(response.status === 429 ? 'Zu viele Anmeldeversuche. Bitte warte einige Minuten.'
        : response.status === 401 ? 'Das Passwort stimmt nicht. Versuch es noch einmal.'
        : 'Die Anmeldung ist gerade nicht verfügbar.')
    } catch {
      setMessage('Die Verbindung ist fehlgeschlagen. Bitte versuche es erneut.')
    } finally { setPending(false) }
  }

  async function logout() {
    setPending(true)
    try {
      const response = await fetch(api + 'logout', { method:'POST' })
      if (!response.ok) throw new Error('logout')
      request.current?.abort()
      setLetter(null)
      setMessage('')
    } catch {
      setMessage('Abmelden fehlgeschlagen. Bitte erneut versuchen.')
    } finally { setPending(false) }
  }

  return <div className="world family-world" data-motion={reduced ? 'reduced' : 'full'}>
    <svg className="wl-world" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Palette/>
      <Exterior/>
    </svg>
    <div className="wl-treatment" aria-hidden="true"/>
    <div className="family-snow" aria-hidden="true"><Snow/></div>
    <main className="family-stage">
      {letter
        ? <section className="family-card-stack" aria-label={letter.recipient}>
            <FamilyCard letter={letter} reduced={reduced}/>
            {message && <p role="status">{message}</p>}
            {!letter.demo && <button type="button" className="link family-logout" onClick={logout} disabled={pending}>Abmelden</button>}
          </section>
        : <AccessForm submit={login} message={message} pending={pending}/>}
    </main>
  </div>
}

createRoot(document.getElementById('root')!).render(<Family/>)
