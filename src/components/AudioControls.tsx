import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import type { MotionMode } from '../motionPreference'

type Props = {
  logout?: () => void
  onOpen?: () => void
  showMusic?: boolean
  mode: MotionMode
  changeMode: (mode: MotionMode) => void
  muted: boolean
  music: number
  effects: number
  change: (music: number, effects: number, muted: boolean) => void
}

export function AudioControls({muted, music, effects, change, mode, changeMode, logout, onOpen, showMusic}: Props) {
  const [expanded, setExpanded] = useState(false)
  return <div className="audio-mixer">
    {expanded && <div className="audio-popover">
      {showMusic && <label>Musik
        <input type="range" min="0" max="1" step=".01" value={music}
          onChange={event => change(+event.target.value, effects, muted)}/>
      </label>}
      <label>Geräusche
        <input type="range" min="0" max="1" step=".01" value={effects}
          onChange={event => change(music, +event.target.value, muted)}/>
      </label>
      <button type="button" className="mixer-mute"
        onClick={() => change(music, effects, !muted)}>{muted ? 'Ton einschalten' : 'Stummschalten'}</button>
      <label className="wl-motion-setting">Animationen
        <select value={mode} onChange={event => changeMode(event.target.value as MotionMode)}>
          <option value="auto">Automatisch</option>
          <option value="full">Vollständig</option>
          <option value="reduced">Reduziert</option>
        </select>
      </label>
      {logout && <button className="mixer-mute" type="button" onClick={logout}>Abmelden</button>}
    </div>}
    <button className="mixer-toggle" type="button" aria-label="Einstellungen" aria-expanded={expanded}
      onClick={() => { onOpen?.(); setExpanded(!expanded) }}>
      {muted ? <VolumeX size={19}/> : <Volume2 size={19}/>}
    </button>
  </div>
}
