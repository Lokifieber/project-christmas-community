import { ArrowRight, Download, Gift, RotateCcw } from 'lucide-react'
import { SongPlayer } from './components/SongPlayer'
import { story, type Scene } from './story'

export type Props = { scene: Scene; go: (scene: Scene) => void; reduced: boolean; start: () => void }

export function Letter({go}: Props) {
  return <article className="paper letter">
    <h2>{story.heading}</h2>
    <p>{story.recipient}</p>
    {story.letter.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    <strong className="wl-letter-signature">{story.sender}</strong>
    <button className="cta" onClick={()=>go('TRAVEL')}>{story.next} <ArrowRight/></button>
  </article>
}

export function Reveal({go}: Props) {
  return <>
    {story.song.src && <SongPlayer/>}
    <section className="wl-reveal">
      <Gift size={32} strokeWidth={1.35} aria-hidden/>
      <h1>{story.title}</h1>
      <p>{story.description}</p>
      {story.image && <img className="community-gift-photo" src="/api/gift/media/photo" alt="Bild zum Geschenk"/>}
      {story.downloadEnabled && <a className="cta" href="/api/gift/download"><Download/> {story.download}</a>}
      <button className="link" onClick={()=>go('ACCESS')}><RotateCcw/> {story.restart}</button>
    </section>
  </>
}
