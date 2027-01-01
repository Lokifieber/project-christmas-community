import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { story, type Scene } from '../story'
import { Exterior, door } from './Exterior'
import { Interior } from './Interior'
import { Palette, pinRandom } from './Palette'
import { giftPosition, letterPosition } from './Props'
import { applyCamera, connectProps, createStage, giftCamera, giftClosed, giftOpen,
  letterCamera, letterClosed, letterOpen, projection, revealCamera, roomEntrance } from './Stage'
import { compose, isJourney, nextScene } from './journeys'

const skySnow = [20, 19, 10].map((count,layer)=>
  Array.from({length:count},(_,i)=>({
    x:pinRandom(i+layer*52)*1470-16,
    y:pinRandom(i+101+layer*80)*1130-160,
    size:[1.2,2.1,3.8][layer]*(.65+pinRandom(i+214)*1.1),
    duration:[22,16,11][layer]+pinRandom(i+181)*7,
    delay:-pinRandom(i+302)*34,
  }))
)

function Snowfall() {
  return <g className="wl-snow">
    {skySnow.map((flakes,layer)=><g key={layer} className={'wl-snow-layer wl-snow-'+layer}>
      {flakes.map(flake=><circle key={flake.x} cx={flake.x} cy={flake.y} r={flake.size}
        style={{animationDuration:flake.duration+'s',animationDelay:flake.delay+'s'}}/>)}
    </g>)}
  </g>
}

type IllustrationProps = {
  scene: Scene
  revision: number
  reduced: boolean
  advance: (from:Scene,to:Scene)=>void
}

export function Illustration({scene,revision,reduced,advance}: IllustrationProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const stage = useRef(createStage())
  const previous = useRef<Scene | undefined>(undefined)

  useLayoutEffect(()=>{
    const svg = svgRef.current!
    const exterior = svg.querySelector<SVGGElement>('.wl-exterior')!
    const interior = svg.querySelector<SVGGElement>('.wl-interior')!
    const snow = svg.querySelector<SVGGElement>('.wl-snow')!
    const portal = svg.querySelector<SVGRectElement>('.wl-aperture')!
    const haze = svg.querySelector<SVGEllipseElement>('.wl-threshold-haze')!
    const slab = svg.querySelector<SVGGElement>('[data-door]')!
    const light = svg.querySelector<SVGEllipseElement>('.wl-portal-light')!
    const table = svg.querySelector<SVGGElement>('[data-room-plane=table]')!
    const tree = svg.querySelector<SVGGElement>('[data-room-plane=tree]')!
    const outside = svg.querySelectorAll<SVGGElement>('[data-plane]')
    const inside = svg.querySelectorAll<SVGGElement>('[data-room-plane]')
    const paintProps = connectProps(svg)
    const world = svg.parentElement!
    const state = stage.current
    const comingFrom = previous.current
    previous.current = scene
    const inRoom = scene!=='ACCESS' && scene!=='INTRO'
    const portrait = () => svg.clientWidth / svg.clientHeight < .89
    let lastSample = -Infinity

    function anchor(node: SVGGElement, point: {x:number;y:number}, name: string) {
      const matrix = node.getScreenCTM()
      if (!matrix) return
      const screen = new DOMPoint(point.x,point.y).matrixTransform(matrix)
      world.style.setProperty('--'+name+'-x',screen.x+'px')
      world.style.setProperty('--'+name+'-y',screen.y+'px')
    }

    function sample() {
      const camera = inRoom || state.crossing>=.5 ? state.inside : state.outside
      svg.dataset.camera = [camera.x, camera.y, camera.zoom].map(number=>number.toFixed(3)).join(',')
      svg.dataset.cameraSpace = camera===state.inside?'room':'forest'
    }

    function paint() {
      if (!inRoom) {
        applyCamera(outside,state.outside)
        const yaw = state.hinge * 1.48
        const leaf = Math.cos(yaw)
        slab.setAttribute('transform','translate('+door.x+' '+door.y+') matrix('+leaf+' '+(-.17*Math.sin(yaw))+' 0 1 0 0)')
        light.style.opacity = String(state.hinge * (1-state.crossing*.67))
        const passage = projection(state.outside, .54)
        const x = passage.left + (door.x + door.width*leaf)*passage.scale
        const y = passage.top + door.y*passage.scale
        const w = door.width * (1-leaf)*passage.scale
        const h = door.height * passage.scale
        const travel = state.crossing
        portal.setAttribute('x', String(x*(1-travel)-320*travel))
        portal.setAttribute('y', String(y*(1-travel)-290*travel))
        portal.setAttribute('width',String(w*(1-travel)+2090*travel))
        portal.setAttribute('height',String(h*(1-travel)+1480*travel))
        portal.setAttribute('rx',String(travel*24))
        haze.style.opacity = String(Math.sin(travel * Math.PI) * .58)
        snow.style.opacity = String(1-state.crossing)
        svg.dataset.threshold = String(Math.round(state.hinge*100))
      }
      if (scene!=='ACCESS') {
        applyCamera(inside,state.inside)
        paintProps(state)
        if (scene==='ENVELOPE') anchor(table, letterPosition, 'desk')
        if (scene==='GIFT') anchor(tree, giftPosition, 'gift')
      }
      world.style.setProperty('--reading-opacity',String(state.letter.reading))
      if (performance.now()-lastSample>=70) {
        lastSample = performance.now()
        sample()
      }
    }

    function resize() {
      if (scene==='ACCESS') Object.assign(state.outside, {
        x:portrait() ? 591 : 720, y:portrait() ? 434 : 450, zoom:portrait() ? .94 : 1,
      })
      if (scene==='ENVELOPE') Object.assign(state.inside,letterCamera(portrait()))
      if (scene==='GIFT') Object.assign(state.inside,giftCamera(portrait()))
      if (scene==='REVEAL') Object.assign(state.inside,revealCamera(portrait()))
      paint()
    }

    exterior.style.visibility = inRoom ? 'hidden' : 'visible'
    interior.style.visibility = scene==='ACCESS' ? 'hidden' : 'visible'
    if (inRoom) {
      state.crossing=1
      state.hinge=1
      interior.removeAttribute('clip-path')
      snow.style.opacity='0'
      svg.dataset.threshold='100'
      haze.style.opacity='0'
    } else {
      interior.setAttribute('clip-path','url(#wl-portal)')
    }
    if (scene==='ACCESS' || scene==='ENVELOPE') {
      Object.assign(state.letter,letterClosed)
      Object.assign(state.gift,giftClosed)
    }
    if (scene==='ACCESS') {
      state.hinge=0
      state.crossing=0
    }
    if (scene==='INTRO' && comingFrom!=='INTRO') {
      Object.assign(state.inside,roomEntrance)
      if (comingFrom!=='ACCESS') {
        Object.assign(state.outside,{x:portrait()?591:720,y:portrait()?434:450,zoom:portrait()?.94:1})
        state.hinge=0
        state.crossing=0
      }
    }
    if (scene==='OPEN_LETTER' && comingFrom!=='OPEN_LETTER') {
      Object.assign(state.inside,letterCamera(portrait()))
      Object.assign(state.letter,letterClosed)
    }
    if (scene==='LETTER') {
      Object.assign(state.letter,letterOpen,{reading:1})
      if (comingFrom!=='OPEN_LETTER' && comingFrom!=='LETTER') {
        Object.assign(state.inside,letterCamera(portrait()))
      }
    }
    if (scene==='TRAVEL' && comingFrom!=='TRAVEL' && comingFrom!=='LETTER') {
      Object.assign(state.inside,letterCamera(portrait()))
      Object.assign(state.letter,letterOpen,{reading:1})
    }
    if (scene==='GIFT') Object.assign(state.gift,giftClosed)
    if (scene==='OPEN_GIFT' && comingFrom!=='OPEN_GIFT') {
      Object.assign(state.inside,giftCamera(portrait()))
      Object.assign(state.gift,giftClosed)
    }
    if (scene==='REVEAL') Object.assign(state.gift,giftOpen)
    if (scene==='GIFT' || scene==='OPEN_GIFT' || scene==='REVEAL') state.letter.reading=0

    const observer = new ResizeObserver(resize)
    observer.observe(svg)
    resize()

    const runningScene = isJourney(scene) ? scene : null
    let animation: gsap.core.Animation | undefined
    let completionFrame = 0
    let completed = false
    const started = performance.now()
    const emit = (status: 'start'|'end'|'cancel', duration: number) => {
      if (!runningScene) return
      sample()
      window.dispatchEvent(new CustomEvent('christmas:timeline', {detail:{
        scene: runningScene, status, reduced, duration,
        elapsed: (performance.now()-started)/1000,
        camera:svg.dataset.camera, space:svg.dataset.cameraSpace,
      }}))
    }
    const finish = (duration: number) => {
      if (!runningScene || completed) return
      completed = true
      emit('end',duration)
      advance(runningScene,nextScene[runningScene])
    }

    const context = gsap.context(()=>{
      if (scene==='ACCESS' && !reduced) {
        animation = gsap.to(state.outside, {
          x:state.outside.x+12, y:state.outside.y-7, zoom:state.outside.zoom+.016,
          duration:6.4, repeat:-1, yoyo:true, ease:'sine.inOut', onUpdate:paint,
        })
      }
      if (!runningScene) return
      const timeline = gsap.timeline({paused:true,onUpdate:paint,defaults:{ease:'sine.inOut'}})
      compose(timeline,runningScene,state,portrait())
      const duration = reduced ? 0 : timeline.duration()/story.speed
      animation = timeline
      emit('start',duration)
      if (reduced) {
        timeline.progress(1,true)
        paint()
        completionFrame = requestAnimationFrame(()=>finish(duration))
      } else {
        timeline.eventCallback('onComplete',()=>finish(duration))
        timeline.timeScale(story.speed).paused(document.hidden)
      }
    }, svg)
    const visibility = () => {
      if (animation && !reduced && !completed) animation.paused(document.hidden)
    }
    document.addEventListener('visibilitychange',visibility)

    return ()=>{
      document.removeEventListener('visibilitychange',visibility)
      observer.disconnect()
      cancelAnimationFrame(completionFrame)
      context.kill()
      if (runningScene && !completed) emit('cancel',0)
    }
  },[scene,revision,reduced,advance])

  return <svg ref={svgRef} className="wl-world" viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <Palette/>
    <defs>
      <clipPath id="wl-portal"><rect className="wl-aperture" width="0" height="0"/></clipPath>
    </defs>
    <g className="wl-exterior"><Exterior/></g>
    <g className="wl-interior" clipPath="url(#wl-portal)">
      <Interior/>
      <ellipse className="wl-threshold-haze" cx="720" cy="535" rx="840" ry="625" fill="url(#wl-glow)" opacity="0"/>
    </g>
    <Snowfall/>
  </svg>
}
