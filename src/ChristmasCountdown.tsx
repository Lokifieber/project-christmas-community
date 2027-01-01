import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import './countdown.css'

type Copy = {
  heading: string; subtitle: string; note: string; signature: string; date: string; zone: string
  releasedHeading: string; releasedSubtitle: string; start: string
}

export type ChristmasStatus = {
  authenticated: true
  demo: boolean
  released: boolean
  serverTime: number
  releaseTime: number | null
  receivedAt: number
  copy: Copy
}

function secondsLeft(status: ChristmasStatus) {
  if (status.releaseTime === null) return 0
  return Math.max(0, Math.ceil((status.releaseTime - status.serverTime - (performance.now() - status.receivedAt)) / 1000))
}

export function ChristmasCountdown({ status, sync, start, pending, message }: {
  status: ChristmasStatus
  sync: () => void
  start: () => void
  pending: boolean
  message: string
}) {
  const [seconds, setSeconds] = useState(() => secondsLeft(status))
  const { copy, released, releaseTime, serverTime } = status
  const [showReleased, setShowReleased] = useState(released)

  useEffect(() => {
    const fade = window.setTimeout(() => setShowReleased(released), released ? 250 : 0)
    return () => clearTimeout(fade)
  }, [released])

  useEffect(() => {
    if (released || releaseTime === null) return
    const clock = window.setInterval(() => setSeconds(secondsLeft(status)), 250)
    const remaining = releaseTime - serverTime - (performance.now() - status.receivedAt)
    // Space retries if the network returns a response just before midnight.
    const transition = window.setTimeout(sync, Math.max(500, remaining + 50))
    return () => { clearInterval(clock); clearTimeout(transition) }
  }, [released, releaseTime, serverTime, status, sync])

  const units = [
    ['Tage', Math.floor(seconds / 86400)],
    ['Stunden', Math.floor(seconds / 3600) % 24],
    ['Minuten', Math.floor(seconds / 60) % 60],
    ['Sekunden', seconds % 60],
  ] as const

  return <section className="christmas-countdown" aria-labelledby="christmas-title">
    <div key={String(showReleased)} data-leaving={released && !showReleased} className={showReleased ? 'countdown-released' : 'countdown-waiting'}>
      <Sparkles className="countdown-ornament" aria-hidden="true"/>
      <h1 id="christmas-title">{showReleased ? copy.releasedHeading : copy.heading}</h1>
      <p>{showReleased ? copy.releasedSubtitle : copy.subtitle}</p>
      {showReleased
        ? <button className="cta" onClick={start} disabled={pending}>{copy.start}</button>
        : <>
          {releaseTime !== null && <dl className="countdown-units" aria-live="off">
            {units.map(([label, value]) => <div key={label}>
              <dt>{label}</dt>
              <dd><span key={value}>{String(value).padStart(2, '0')}</span></dd>
            </div>)}
          </dl>}
          <p className="countdown-date">{copy.date}<br/><small>{copy.zone}</small></p>
          <p>{copy.note}</p>
          <p className="countdown-signature">{copy.signature}</p>
        </>}
    </div>
    {message && <p role="status">{message}</p>}
  </section>
}
