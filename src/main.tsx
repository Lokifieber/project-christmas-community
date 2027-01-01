import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import type { GiftStory } from './story'
import { AudioControls } from './components/AudioControls'
import { AccessForm } from './AccessForm'
import { ChristmasCountdown, type ChristmasStatus } from './ChristmasCountdown'
import { primeAccessAudio, resetAccessAudio } from './accessAudio'
import { useMotionPreference } from './motionPreference'
import { Exterior } from './wonderland/Exterior'
import { Palette, pinRandom } from './wonderland/Palette'
import './styles.css'
import './cinema.css'
import './detail.css'
import './wonderland/wonderland.css'
import './wonderland/experience.css'

function PublicForest() {
  return <svg className="wl-world wl-public-forest" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
    <Palette/>
    <g className="wl-public-exterior"><Exterior/></g>
    <g className="wl-snow">{[20,19,10].map((count,layer)=>
      <g key={layer} className={'wl-snow-layer wl-snow-'+layer}>
        {Array.from({length:count}, (_, index) =>
          <circle key={index} cx={pinRandom(index+layer*52)*1470-16} cy={pinRandom(index+101+layer*80)*1130-160}
            r={[1.2,2.1,3.8][layer]} style={{
              animationDuration:([22,16,11][layer]+pinRandom(index+181)*7)+'s',
              animationDelay:(-pinRandom(index+302)*34)+'s',
            }}/>)}
      </g>)}</g>
  </svg>
}

function Entrance() {
  const [Story, setStory] = useState<ComponentType<{audio:{music:number;effects:number;muted:boolean}}> | null>(null)
  const [status, setStatus] = useState<ChristmasStatus | null>(null)
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState(() => new URLSearchParams(location.search).get('session') === 'expired' ? 'Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.' : '')
  const [statusError, setStatusError] = useState('')
  const [audio,setAudio] = useState({music:.54,effects:.44,muted:false})
  const { reduced, mode, changeMode } = useMotionPreference()
  const busy = useRef(false)
  const authenticated = useRef(false)
  const activeRequest = useRef<AbortController | null>(null)

  const refresh = useCallback(async () => {
    activeRequest.current?.abort()
    const request = new AbortController()
    activeRequest.current = request
    try {
      const response = await fetch('/api/christmas/status', {cache:'no-store', signal:request.signal})
      const receivedAt = performance.now()
      if (request.signal.aborted) return null
      if (response.status === 401) {
        if (authenticated.current) setMessage('Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.')
        authenticated.current = false
        setStatus(null)
        setStatusError('')
        return null
      }
      if (!response.ok) throw new Error('status')
      const data: ChristmasStatus = {...await response.json(), receivedAt}
      if (request.signal.aborted) return null
      authenticated.current = true
      setStatus(data)
      setStatusError(!data.released && data.releaseTime === null ? 'Die Freigabe ist gerade nicht verfügbar.' : '')
      return data
    } catch {
      if (!request.signal.aborted) setStatusError('Die Freigabe kann gerade nicht geprüft werden. Die Seite versucht es erneut.')
      return null
    }
  }, [])

  const sync = useCallback(() => { void refresh() }, [refresh])

  useEffect(() => {
    if (Story) return
    const visible = () => { if (!document.hidden) sync() }
    const initial = window.setTimeout(sync, 0)
    const timer = window.setInterval(visible, 60_000)
    document.addEventListener('visibilitychange', visible)
    window.addEventListener('online', visible)
    return () => {
      activeRequest.current?.abort()
      clearTimeout(initial)
      clearInterval(timer)
      document.removeEventListener('visibilitychange', visible)
      window.removeEventListener('online', visible)
    }
  }, [Story, sync])

  async function login(password: string) {
    if (busy.current) return
    busy.current = true
    setPending(true)
    setMessage('')
    try {
      const response = await fetch('/api/auth/login', {
        method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ password }),
      })
      if (response.ok) {
        if (new URLSearchParams(location.search).has('session')) history.replaceState(null, '', '/')
        await refresh()
      } else {
        setMessage(response.status === 429 ? 'Zu viele Anmeldeversuche. Bitte warte einige Minuten.'
          : response.status === 401 ? 'Das Passwort stimmt nicht. Versuch es noch einmal.'
          : 'Die Anmeldung ist gerade nicht verfügbar. Bitte versuche es erneut.')
      }
    } catch {
      setMessage('Die Verbindung ist fehlgeschlagen. Bitte versuche es erneut.')
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  async function start() {
    if (busy.current || !status?.released) return
    busy.current = true
    setPending(true)
    primeAccessAudio()
    let admitted = false
    try {
      const confirmed = await refresh()
      if (!confirmed?.released) return
      const response = await fetch('/api/gift/story', {cache:'no-store'})
      if (!response.ok) throw new Error('story')
      const data: GiftStory = await response.json()
      const [module, { configureStory }] = await Promise.all([import('./App'), import('./story')])
      configureStory(data)
      admitted = true
      setStory(() => module.default)
    } catch {
      setStatusError('Die Geschichte konnte nicht geladen werden. Bitte versuche es erneut.')
    } finally {
      if (!admitted) resetAccessAudio()
      busy.current = false
      setPending(false)
    }
  }

  async function logout() {
    if (busy.current) return
    busy.current = true
    try {
      const response = await fetch('/api/auth/logout', {method:'POST'})
      if (!response.ok) throw new Error('logout')
      authenticated.current = false
      activeRequest.current?.abort()
      setStatus(null)
      setStatusError('')
      setMessage('')
    } catch {
      setStatusError('Abmelden fehlgeschlagen. Bitte erneut versuchen.')
    } finally {
      busy.current = false
    }
  }

  if (Story) return <Story audio={audio}/>
  return <div className="world" data-motion={reduced ? 'reduced' : 'full'} style={{'--unit':'1s'} as React.CSSProperties}>
    <PublicForest/>
    <div className="wl-treatment" aria-hidden/>
    <AudioControls {...audio} mode={mode} changeMode={changeMode} logout={status && !status.demo ? logout : undefined}
      change={(music,effects,muted)=>setAudio({music,effects,muted})}/>
    {status
      ? <main className="countdown-stage"><ChristmasCountdown status={status} sync={sync} start={start}
          pending={pending} message={statusError}/></main>
      : <main data-scene="ACCESS"><div className="wl-access-ui">
          <AccessForm submit={login} message={message || statusError} pending={pending}/>
        </div></main>}
  </div>
}

createRoot(document.getElementById('root')!).render(<Entrance/>)
