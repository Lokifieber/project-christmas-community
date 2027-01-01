import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { SkipForward } from 'lucide-react'
import { AudioControls } from './components/AudioControls'
import { scenes, story, type Scene } from './story'
import { sound } from './audio'
import { useMotionPreference } from './motionPreference'
import { Illustration } from './wonderland/Illustration'
import { Letter, Reveal } from './Scenes'
import { AccessForm } from './AccessForm'

function Tools({jump,scene,play}:{jump:(s:Scene)=>void;scene:Scene;play:()=>void}) {
  const [mobile,setMobile] = useState(false)
  return <details className="tools">
    <summary>Szenenstudio</summary>
    {scenes.map(s=><button key={s} onClick={()=>jump(s)}>{s}</button>)}
    <button onClick={()=>jump(scene)}>Wiederholen</button>
    <button onClick={play}>Audio testen</button>
    <button onClick={()=>jump('ACCESS')}>Zurücksetzen</button>
    <button onClick={()=>setMobile(!mobile)}>Mobilansicht</button>
    {mobile && <iframe title="Mobilansicht" src={'/?scene='+scene} />}
  </details>
}

export default function App({ audio }: { audio?: {music:number; effects:number; muted:boolean} }) {
  const initial = import.meta.env.DEV ? new URLSearchParams(location.search).get('scene') : null
  const [view,setView] = useState({scene:scenes.find(s=>s===initial) ?? 'INTRO', id:0})
  const [music,setMusic] = useState(audio?.music ?? story.music.volume)
  const [effects,setEffects] = useState(audio?.effects ?? story.effects.volume)
  const [muted,setMuted] = useState(audio?.muted ?? false)
  const [audioBlocked,setAudioBlocked] = useState(false)
  const audioAttempt = useRef(0)
  const {mode, changeMode, systemReduced, reduced} = useMotionPreference()
  const main = useRef<HTMLElement>(null)
  const current = useRef(view.scene)

  const jump = useCallback((scene: Scene) => {
    if (scene === 'ACCESS') {
      audioAttempt.current++
      setAudioBlocked(false)
    }
    current.current = scene
    setView(previous => ({scene,id:previous.id + 1}))
    sound.cue(scene)
  }, [])

  const go = useCallback((expected: Scene, next: Scene) => {
    if (current.current === expected) jump(next)
  }, [jump])

  useEffect(()=>{
    const sync = () => sound.levels(music, effects, muted)
    sync()
    document.addEventListener('visibilitychange',sync)
    return ()=>document.removeEventListener('visibilitychange',sync)
  },[muted,music,effects])
  useEffect(()=>()=>sound.dispose(),[])


  useEffect(() => {
    if (view.scene === 'ACCESS') return
    const frame = requestAnimationFrame(() => main.current?.focus({preventScroll:true}))
    return () => cancelAnimationFrame(frame)
  }, [view.scene])

  function adjust(score: number, ambience: number, silent: boolean) {
    setMusic(score)
    setEffects(ambience)
    setMuted(silent)
    sound.levels(score, ambience, silent)
    sound.start()
  }

  const admitAudio = useCallback(() => {
    const attempt = ++audioAttempt.current
    void sound.admit().then(ready => {
      if (attempt === audioAttempt.current) setAudioBlocked(!ready)
    })
  }, [])

  useEffect(()=>{
    if (view.scene==='INTRO') admitAudio()
  },[view.id,view.scene,admitAudio])

  const [logoutError, setLogoutError] = useState(false)
  async function logout() {
    try {
      const response = await fetch('/api/auth/logout', {method:'POST'})
      if (!response.ok) throw new Error('logout')
      location.assign('/')
    } catch { setLogoutError(true) }
  }
  useEffect(()=>{
    if (story.demo) return
    const check = () => {
      if (document.hidden) return
      void fetch('/api/auth/session', {cache:'no-store'}).then(response => {
        if (response.status === 401) location.replace('/?session=expired')
      }).catch(() => {})
    }
    const timer = window.setInterval(check,60_000)
    document.addEventListener('visibilitychange',check)
    return ()=>{clearInterval(timer);document.removeEventListener('visibilitychange',check)}
  },[])

  const {scene} = view
  const advance = (next: Scene) => go(scene, next)
  const props = {scene, go:advance, reduced, start:()=>sound.start()}
  return <div className="world" data-motion-mode={mode} data-motion={reduced?'reduced':'full'}
    data-system-reduced={systemReduced} style={{'--unit':1/story.speed+'s'} as CSSProperties}>
    <Illustration scene={scene} revision={view.id} reduced={reduced} advance={go}/>
    <div className="wl-treatment" aria-hidden/>
    <AudioControls music={music} effects={effects} muted={muted} change={adjust}
      mode={mode} changeMode={changeMode} logout={story.demo ? undefined : logout} showMusic={Boolean(story.song.src)} onOpen={()=>sound.start()}/>
    {scene !== 'ACCESS' && audioBlocked && !muted &&
      <button className="wl-audio-retry" type="button" onClick={admitAudio}>Ton aktivieren</button>}
    {logoutError && <p className="wl-mail-hint" role="alert">Abmelden fehlgeschlagen. Bitte erneut versuchen.</p>}
    <main ref={main} data-scene={scene} tabIndex={-1}>
      {(scene==='ACCESS' || scene==='INTRO') &&
        <div className="wl-access-ui" inert={scene==='INTRO'} aria-hidden={scene==='INTRO'}>
          <AccessForm/>
        </div>}
      {(scene==='INTRO' || scene==='TRAVEL') &&
        <button className="link skip" onClick={()=>advance(scene==='INTRO'?'ENVELOPE':'GIFT')}>
          {story.skip}<SkipForward size={15}/>
        </button>}
      {scene==='ENVELOPE' && <>
        <button className="wl-letter-trigger" aria-label="Siegel öffnen" onClick={()=>advance('OPEN_LETTER')}/>
        <p className="wl-mail-hint">{story.hint}</p>
      </>}
      {(scene==='LETTER' || scene==='TRAVEL') &&
        <div className="wl-reading" inert={scene==='TRAVEL'} aria-hidden={scene==='TRAVEL'}>
          <Letter {...props}/>
        </div>}
      {scene==='GIFT' && <>
        <button className="wl-letter-trigger wl-gift-trigger" aria-label="Goldene Schleife lösen"
          onClick={()=>{ sound.primeSong(); advance('OPEN_GIFT') }}/>
        <p className="wl-mail-hint">{story.bow}</p>
      </>}
      {scene==='REVEAL' && <Reveal {...props} go={()=>{sound.cue('ACCESS');jump('INTRO');admitAudio()}}/>}
    </main>
    {import.meta.env.DEV && <Tools scene={scene} jump={jump} play={()=>{adjust(music, effects || .44, false);sound.rustle('paper')}}/>}
  </div>
}
