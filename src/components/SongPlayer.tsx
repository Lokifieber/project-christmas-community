import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Music2, Pause, Play, RotateCcw } from 'lucide-react'
import { sound } from '../audio'
import { story } from '../story'

function formatTime(seconds: number) {
  const total = Math.floor(seconds)
  return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0')
}

export function SongPlayer() {
  const media = useRef<HTMLAudioElement>(null)
  const [collapsed, setCollapsed] = useState(() => matchMedia('(max-width: 650px)').matches)
  const [status, setStatus] = useState({ playing: false, position: 0, duration: 0 })
  const [volume, setVolume] = useState(1)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const song = sound.getSong()
    media.current = song
    const events = ['loadedmetadata', 'durationchange', 'timeupdate', 'playing', 'pause', 'ended', 'seeked']
    const sync = () => setStatus({
      playing: !song.paused && !song.ended,
      position: song.currentTime,
      duration: Number.isFinite(song.duration) ? song.duration : 0,
    })
    events.forEach(event => song.addEventListener(event, sync))
    sync()
    return () => events.forEach(event => song.removeEventListener(event, sync))
  }, [])

  function play(restart = false) {
    setBlocked(false)
    void sound.playSong(restart).then(ready => setBlocked(!ready))
  }

  return <aside className="wl-song-player" aria-label="Weihnachtsmusik">
    <div className="wl-song-top">
      {!collapsed && <span className="wl-song-art" aria-hidden="true"/>}
      <div>
        <strong>{story.song.title}</strong>
        {!collapsed && <span>{story.song.subtitle}</span>}
      </div>
      <button type="button" aria-label={status.playing ? 'Song pausieren' : 'Song abspielen'}
        onClick={() => status.playing ? media.current?.pause() : play()}>
        {status.playing ? <Pause size={18}/> : <Play size={18}/>}
      </button>
      <button type="button" aria-label={collapsed ? 'Player ausklappen' : 'Player einklappen'}
        aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? <ChevronDown size={18}/> : <ChevronUp size={18}/>}
      </button>
    </div>
    {!collapsed && <div className="wl-song-controls">
      <input type="range" aria-label="Wiedergabeposition" min={0} max={status.duration || 1}
        step={.1} value={status.position} disabled={!status.duration}
        onInput={event => {
          const position = +event.currentTarget.value
          if (media.current) media.current.currentTime = position
          setStatus(previous => ({...previous, position}))
        }}/>
      <div className="wl-song-times">
        <time>{formatTime(status.position)}</time><time>{formatTime(status.duration)}</time>
      </div>
      <div className="wl-song-bottom">
        <Music2 size={16} aria-hidden="true"/>
        <input type="range" aria-label="Songlautstärke" min={0} max={1} step={.01} value={volume}
          onInput={event => {
            const next = +event.currentTarget.value
            sound.setSongVolume(next)
            setVolume(next)
          }}/>
        <button type="button" aria-label="Song neu starten" onClick={() => play(true)}><RotateCcw size={17}/></button>
      </div>
      {blocked && <small role="status">Die Wiedergabe wurde blockiert. Tippe auf Play, um es erneut zu versuchen.</small>}
    </div>}
  </aside>
}
