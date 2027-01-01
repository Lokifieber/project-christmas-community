import { sound } from '../audio'
import type { Scene } from '../story'
import { giftCamera, letterCamera, revealCamera, type Stage } from './Stage'

export const nextScene = {
  INTRO:'ENVELOPE',
  OPEN_LETTER:'LETTER',
  TRAVEL:'GIFT',
  OPEN_GIFT:'REVEAL',
} as const satisfies Partial<Record<Scene, Scene>>

export type Journey = keyof typeof nextScene

export function isJourney(scene: Scene): scene is Journey {
  return Object.hasOwn(nextScene, scene)
}

export function compose(
  timeline: gsap.core.Timeline,
  scene: Journey,
  state: Stage,
  portrait: boolean,
): void {
  if (scene==='INTRO') {
    timeline
      .to(state.outside,{x:650,y:514,zoom:1.75,duration:2.55},.18)
      .to(state.outside,{x:642,y:561,zoom:3.72,duration:2.28,ease:'power2.inOut'},2.73)
      .to(state,{hinge:1,duration:1.91,ease:'power2.inOut'},3.04)
      .to(state.outside,{x:628,y:570,zoom:10.4,duration:1.98,ease:'power2.in'},5.01)
      .to(state,{crossing:1,duration:1.22,ease:'power2.inOut'},5.82)
      .to(state.inside,{x:680,y:506,zoom:1.09,duration:1.4},6)
      .to(state.inside,{...letterCamera(portrait),duration:3.25,ease:'power2.inOut'},7.40)
    for (const time of [.5,1.14,1.86,2.55]) timeline.call(()=>sound.rustle('step'),[],time)
    timeline.call(()=>sound.rustle('door'),[],3.2)
    timeline.call(()=>sound.cue('ENVELOPE'),[],5.85)
    return
  }

  if (scene==='OPEN_LETTER') {
    timeline
      .to(state.inside,{x:portrait ? 418 : 428,y:574,zoom:portrait ? 1.52 : 1.86,duration:1.15},0)
      .to(state.letter,{seal:1,duration:.85,ease:'power2.out'},.28)
      .to(state.letter,{flap:1,duration:.98},1.06)
      .to(state.letter,{lift:1,duration:1.22,ease:'power2.inOut'},1.83)
      .to(state.letter,{fold:1,duration:1.08},2.63)
      .to(state.inside,{x:portrait ? 427 : 445,y:552,zoom:portrait ? 1.72 : 2.12,duration:1.31},2.65)
      .to(state.letter,{reading:1,duration:.57},3.84)
      .call(()=>sound.rustle('seal'),[],.3)
      .call(()=>sound.rustle('paper'),[],1.65)
      .call(()=>sound.rustle('paper'),[],2.65)
    return
  }

  if (scene==='TRAVEL') {
    timeline
      .to(state.letter,{reading:0,duration:.95},0)
      .to(state.inside,{x:510,y:518,zoom:1.07,duration:2.02,ease:'power2.inOut'},0)
      .to(state.letter,{settled:1,duration:.85},.15)
      .to(state.inside,{x:930,y:506,zoom:portrait ? 1.14 : 1.15,duration:2.55,ease:'sine.inOut'},1.80)
      .to(state.inside,{x:953,y:512,zoom:1.17,duration:.88},4.33)
      .to(state.inside,{x:1170,y:506,zoom:1.09,duration:1.73},5.21)
      .to(state.inside,{...giftCamera(portrait),duration:2.27,ease:'power2.inOut'},6.85)
      .call(()=>sound.focusFire(1.24),[],2.45)
      .call(()=>sound.focusFire(.56),[],5.64)
    return
  }

  timeline
    .to(state.gift,{tails:1,duration:.94},0)
    .to(state.gift,{bow:1,duration:1.02,ease:'power2.inOut'},.51)
    .to(state.gift,{band:1,duration:1.17},1.28)
    .to(state.gift,{paper:1,duration:1.35},2.05)
    .to(state.gift,{lid:1,duration:1.44,ease:'power2.inOut'},3.07)
    .to(state.gift,{glow:1,duration:1.37},3.16)
    .to(state.gift,{tickets:1,duration:1.72,ease:'power2.out'},4.19)
    .to(state.inside,{...revealCamera(portrait),duration:1.72},4.25)
    .call(()=>sound.rustle('silk'),[],.33)
    .call(()=>sound.rustle('wrap'),[],2.15)
    .call(()=>sound.rustle('paper'),[],4.36)
}
