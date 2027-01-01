import type { ReactNode } from 'react'
import { Fir, pinRandom, Wreath } from './Palette'

const heights = [0,.16,.47,1.05]
const sparkle = ['#ffe9b0','#eec3a4','#ffd381','#ffe3aa']
export const door = { x: 586, y: 501, width: 92, height: 159 }

function Window({x,y,width,height}: {x:number;y:number;width:number;height:number}) {
  return <g transform={'translate('+x+' '+y+') scale('+(width/103)+' '+(height/104)+')'}>
    <ellipse className="wl-window-halo" cx="52" cy="50" rx="114" ry="115" fill="url(#wl-glow)" opacity=".37"/>
    <path d="M-6 108V5Q50-11 110 6v102z" fill="#291b26" stroke="#38202b" strokeWidth="6"/>
    <path className="wl-window-light" d="M3 100V11Q50-3 100 12v88z" fill="url(#wl-amber)"/>
    <path d="M5 11Q12 40 29 46Q19 81 7 93M97 11Q85 38 72 46Q86 80 96 94" fill="#a75548" opacity=".77"/>
    <path d="M22 18l14-4-10 73-12 8zM73 15l12 2-11 72-12 8z" fill="#ffeac1" opacity=".24"/>
    <path d="M13 100l1-20 8 1 4-23 6 3 2 38zM64 100l1-16 8-7 12 4 5 19z" fill="#8d4a3e" opacity=".62"/>
    <path d="M3 50l96 1M51 4v96M2 101V10Q50-3 100 10v91z" fill="none" stroke="#4b2c31" strokeWidth="5"/>
    <path d="M6 48h92M54 12v84" stroke="#edb274" strokeWidth="1.25" opacity=".6"/>
    <path d="M-8 101q15 0 34 1t55-2l28 3-4 9-110 1z" fill="#834f45" stroke="#422733" strokeWidth="2"/>
    <path d="M-8 101q20-7 36-1t33-2q18-4 49 2l-1 6q-18 3-24-1-18 7-35 2l-60 3z" fill="#d2cddd"/>
  </g>
}

function Lantern({x,y}: {x:number;y:number}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <circle className="wl-window-halo" r="52" cy="13" fill="url(#wl-glow)" opacity=".7"/>
    <path d="M0-19v10m-11 4Q0-15 11-5l-3 24H-8z" fill="#c69a68" stroke="#3b2630" strokeWidth="2"/>
    <path d="M-8-4H8L5 16H-5z" fill="url(#wl-amber)"/>
    <path d="M0-5v21M-8 7H8m-16 13h16" stroke="#58444a" strokeWidth="1.5"/>
  </g>
}

function DistantForest() {
  return <g data-plane="distance" data-depth={heights[0]}>
    <path d="M-140-150h1720v1150H-140z" fill="url(#wl-sky)"/>
    <circle cx="399" cy="237" r="169" fill="url(#wl-moon-halo)"/>
    <circle cx="399" cy="237" r="53" fill="url(#wl-moon-surface)"/>
    <path d="M365 220q18-24 47-20M423 263q-18-22-47-10" fill="none" stroke="#d7ccd0" strokeWidth="2" opacity=".6"/>
    {Array.from({length:104},(_,i)=><circle key={i} cx={14+1415*pinRandom(i+8)} cy={31+400*pinRandom(i+92)}
      r={.35+1.35*pinRandom(i+187)} fill={i%4?'#e1dded':'#ffe6c0'} opacity={.24+.52*pinRandom(i+20)}/>)}
    <path d="M-128 430L48 389l45-37 33-15 33-42 24-32 19 14 46 56 24 6 39 21 103-19 41 34 31 16 24 32 81 62 211-190 39 27 38 6 86 47 81-99 67 59 20 1 36 45 151-47 222 170v221H-128z" fill="url(#wl-ridge)"/>
    <path d="M260 257q43-19 111-8 42 9 81-2m-208 21q101-10 136 1 36 8 81-5m535-48q97-17 162 16 56 3 93-5"
      fill="none" stroke="#b5acbd" strokeWidth="2" opacity=".24" strokeLinecap="round"/>
    <path d="M-70 466q101-48 141-66l111-136 43 75-31-16-30 47-22-22-53 77-69 27zm880-170 83 40-35 8-46-13-28 35-45 12zm237-17 74 64-37-15-30 22-18-24-55 53z" fill="#9ea5bc" opacity=".62"/>
    <path d="M-150 532q271-171 555-83t504-9q267-117 690 95v286H-150z" fill="#385471"/>
    {Array.from({length:37},(_,i)=><Fir key={i} x={i*47-133} y={555+pinRandom(i+20)*62}
      size={.30+pinRandom(i+91)*.48} color={i%3===0?'#344e68':'#3e5a72'} ice={.17}/>)}
    <path d="M-190 563q243-23 442 7t382-6q282-53 528-15l439 68v166H-190z" fill="#8597b4" opacity=".29"/>
  </g>
}

function Woodland() {
  return <g data-plane="middle" data-depth={heights[1]}>
    {[[-86,665,1.42],[24,623,1.23],[130,616,.94],[220,609,1.11],[309,612,.88],
      [899,601,1.18],[993,617,1.33],[1087,609,.97],[1190,645,1.5],[1320,647,1.55],[1486,670,1.68]].map(([x,y,size],i)=>
      <Fir key={x} x={x} y={y} size={size} color={i%3===0?'#1a394b':'#234357'} ice={.36+i%3*.095} sway/>)}
    <path d="M-220 655q150-98 306-70 167-64 330 5 62-48 230-18 140 41 299 0 200-45 345 29l323 23v475H-220z" fill="url(#wl-snow)"/>
    <path d="M-160 652q237-53 356-24 160 52 258 26m341-10q151-36 258-8t458 5" fill="none" stroke="#d0d5e5" strokeWidth="13" strokeLinecap="round" opacity=".51"/>
    <path d="M-50 731q151-54 352-22M924 673q177-47 366 12t251 16" fill="none" stroke="#607da2" strokeWidth="5" opacity=".58"/>
  </g>
}

function Footpath() {
  return <g data-plane="path" data-depth={heights[2]}>
    <path d="M569 655q-10 45-65 68-150 54-126 177l-13 104 330 41q-31-62-44-133-21-99 16-143 40-49 14-114z" fill="#ad9bb1"/>
    <path d="M592 657q-7 40-57 71-119 71-68 165 31 58 26 132l118 8q-8-48-34-97-55-104 50-170 42-32 31-105z" fill="#d1b7bb" opacity=".7"/>
    <path d="M578 663q-13 42-69 66-136 59-100 176M680 670q27 40-22 98-33 42-14 91" fill="none" stroke="#e5dbe2" strokeWidth="10" strokeLinecap="round" opacity=".72"/>
    {Array.from({length:14},(_,i)=>{
      const x=631-4*i-31*Math.sin(i/4)+(i%2===0?-12:11), y=665+i*4.4+i*i*.78
      return <path key={i} d="M-7 0q1-8 8-7 8 1 5 8-4 5-11 5z"
        transform={'translate('+x+' '+y+') rotate('+(i%2===0?-18:16)+') scale('+(.34+i*.063)+')'} fill="#908398" opacity=".66"/>
    })}
  </g>
}

function Lodge({sign}: {sign?:ReactNode}) {
  return <g data-plane="house" data-depth=".54">
    <ellipse cx="624" cy="677" rx="285" ry="49" fill="url(#wl-shadow)" opacity=".74"/>
    <path d="M278 643v-170l113-91 35 270z" fill="url(#wl-end)" stroke="#35242f" strokeWidth="4"/>
    <path d="M390 365L614 231l240 188v252q-247 12-464-3z" fill="url(#wl-bark)" stroke="#342430" strokeWidth="5"/>
    <path d="M395 455l232-17 224 39v-56L612 269 394 416z" fill="#3c2935" opacity=".58"/>
    {Array.from({length:14},(_,i)=>{
      const y=434+i*16.8, raised=i%3*2
      return <g key={i}>
        <path d={'M390 '+y+'q121 '+(5-raised)+' 216 0t247 1M279 '+(y+44)+'l110 -'+(31+raised)}
          stroke="#382733" fill="none" strokeWidth="3" opacity=".74"/>
        <path d={'M400 '+(y+4)+'q115 -5 214 0t224 1M300 '+(y+40)+'l82 -30'}
          stroke="#af7862" fill="none" strokeWidth="1.1" opacity=".44"/>
        <path d={'M'+(414+pinRandom(i)*70)+' '+(y+10)+'q14-3 31 1m87-2 48-1m60 1 40 1'} fill="none" stroke="#bd8365" opacity=".33"/>
      </g>
    })}
    {[0,1,2,3,4,5,6].map(i=><path key={i} d={'M377 '+(449+i*32)+'q12-8 25-2l-2 14q-15 7-24-1z'} fill="#875948" stroke="#402936" strokeWidth="1.8"/>)}
    <g className="wl-stack">
      <path d="M456 348l4-108 50 1 5 73z" fill="#815b60" stroke="#483748" strokeWidth="4"/>
      <path d="M481 247v87l34-19-3-76z" fill="#5b4658"/>
      {[0,1,2,3,4,5].map(i=><path key={i} d={'M461 '+(249+i*14)+'h50m-'+(i%2?14:33)+' 0v13'} fill="none" stroke="#443543" strokeWidth="2.2"/>)}
      <path d="M450 245l2-14 65-1 3 15z" fill="#7f6470" stroke="#453742" strokeWidth="3"/>
      <path d="M447 234q13-9 24-6 17-11 41-4l10 9-8 5-63 2z" fill="#d3d5e3"/>
      {[0,1,2].map(i=><path key={i} className={'wl-smoke-ribbon wl-smoke-'+i}
        d="M479 223c-11-18-23-23-17-40s48-28 52-59c4-26-33-36-40-62 31 20 80 24 68 75-8 34-60 36-55 59 2 11 8 20 9 28z"
        fill="url(#wl-smoke)" style={{transformOrigin:'482px 220px'}}/>)}
    </g>
    <path d="M248 491L412 309l204-88-244 264-87 34z" fill="#5b536b" stroke="#3f354b" strokeWidth="6"/>
    <path d="M252 487l164-181 182-75-226 240-86 31z" fill="url(#wl-roof)"/>
    <path d="M365 484L606 237q9-9 17 2l251 219-11 24-251-214-222 234z" fill="#4a2d37" stroke="#38222c" strokeWidth="5"/>
    <path d="M351 478L580 246q27-29 47-19 8 8 26 20l220 204q10 10-1 20-30-2-45-21-16-2-32-21-21-5-32-21-33-24-49-39-22-14-35-34-27-15-49-40-19 9-34 34-25 16-38 35-20 14-36 36-15 9-35 33-21 7-31 31-10 7-20 5-11 12-35 14z" fill="url(#wl-roof)"/>
    <path d="M356 478L581 245q27-29 46-17L875 457q-11 14-38-4L621 252 378 486z" fill="url(#wl-shingles)"/>
    <path d="M356 475L588 238q17-15 33-10l249 226" fill="none" stroke="#e5e3ed" strokeOpacity=".8" strokeLinecap="round" strokeWidth="5"/>
    <path d="M617 261l207 186M610 268L405 479M394 493l15 149m433-167l-1 183" fill="none" stroke="#ae7057" opacity=".62" strokeWidth="3"/>
    <path d="M418 458Q484 469 532 394q38 14 82-74 42 79 78 71 52 70 111 64" fill="none" stroke="#2b4140" strokeWidth="9" strokeLinecap="round"/>
    {Array.from({length:32},(_,i)=>{
      const x=419+i*12.35, y=324+Math.abs(x-614)*.69+11*Math.sin(i*.48)
      return <g key={i} className={'wl-bulb wl-bulb-'+(i%4)}>
        <circle cx={x} cy={y} r={13} fill="url(#wl-glow)" opacity=".65"/>
        <circle cx={x} cy={y} r="2.8" fill={sparkle[i%4]}/>
      </g>
    })}
    <Window x={555} y={363} width={110} height={73}/>
    <Window x={431} y={499} width={114} height={107}/>
    <Window x={733} y={496} width={100} height={109}/>
    <path d="M279 505l43-19v83l-43 19z" fill="#f3a955" stroke="#432a37" strokeWidth="5"/>
    <path d="M299 497v80m-19-32 42-18" stroke="#604047" strokeWidth="3"/>
    {[0,1,2,3,4,5,6,7,8].map(i=>{
      const x=370+i*8.6, y=476-i*7.9
      return <path key={i} d={'M'+x+' '+y+'l5-3-2 '+(12+(i*7%14))+'z'} fill="#d2ddeb" opacity=".84"/>
    })}
    <path d="M565 660V501q4-18 20-20h91q18 5 20 20v156z" fill="#3a2330" stroke="#2a1b29" strokeWidth="5"/>
    <path d="M571 654V500q5-13 17-13h87q11 6 12 16v151z" fill="#896157" stroke="#4f3440" strokeWidth="4"/>
    <path d="M586 501h92v159h-92z" fill="#301b2b"/>
    <ellipse className="wl-portal-light" cx="631" cy="617" rx="165" ry="123" fill="url(#wl-glow)" opacity="0"/>
    {sign}
    <g data-door transform="translate(586 501)">
      <path d="M0 0h92v159H0z" fill="url(#wl-bark)" stroke="#35222c" strokeWidth="2"/>
      <path d="M8 9h75v83H8zM8 104h75v47H8z" fill="none" stroke="#bc8262" strokeWidth="2.2"/>
      <path d="M9 10v141m17-141v141m23-141v141m20-141v141m14-141v141" stroke="#4d3039" strokeWidth="1.6"/>
      <Wreath x={46} y={52} r={24}/>
      <path d="M72 96v16" stroke="#d49f65" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="72" cy="98" r="3" fill="#fbd489"/>
    </g>
    <Lantern x={559} y={519}/><Lantern x={706} y={519}/>
    <path d="M434 609q37 28 114 48l-8 21q-91-21-120-55zM730 617q40-5 103-9l38 41q-69 7-134-8z"
      fill="url(#wl-glow)" opacity=".27"/>
    <path d="M567 655l128-2 10 14-152 3zM553 676l153-5 18 13-192 5z" fill="#685164" stroke="#44323f" strokeWidth="2"/>
    <path d="M555 658q34 3 64-1l81 1-3 6-154 6zM535 680q73-6 122-4l57-2 10 8q-82 5-196 5z" fill="#d5cdde"/>
    <path d="M275 614q26 3 48-7l65 5q20 13 51 9-24 19-67 13-28 18-88 2zm482 34q33-5 52-13 29 2 52 12l14 17q-87 5-118-6z" fill="#b9bfd7" opacity=".94"/>
  </g>
}

function Foreground() {
  return <g data-plane="foreground" data-depth={heights[3]}>
    <path d="M-230 793q137-62 280-34 112 31 177 18 112 12 189 112l50 146H-230zm1669-19q-172-24-317-3-242 18-350 111-46 57-37 171h911z" fill="url(#wl-drift)"/>
    <path d="M-160 803q185-51 266-15 81 29 178 23 50 14 88 51m447 0q136-64 286-65 176-54 396 12" fill="none" stroke="#d9e0ed" strokeWidth="4.3" opacity=".69"/>
    <Fir x={21} y={844} size={2.84} color="#142839" ice={.53} sway/>
    <Fir x={193} y={795} size={1.66} color="#254659" ice={.49} sway/>
    <Fir x={1428} y={846} size={3.16} color="#132c3f" ice={.41} sway/>
    <Fir x={1275} y={801} size={1.84} color="#234154" ice={.42} sway/>
    <g strokeLinecap="round" fill="none">
      <path d="M-56 34Q90 106 292 78M-13 51Q106 158 250 161M73 113q40 58 107 77m-27-85q53 21 93 10"
        stroke="#101f31" strokeWidth="14"/>
      <path d="M-21 41q173 54 302 40M30 74q115 77 218 86" stroke="#7d94ad" strokeWidth="3.5" opacity=".73"/>
      <path d="M1470 44q-116 86-251 93m129-56q-52 82-109 111m111-84q-68 35-144 34" stroke="#15283a" strokeWidth="15"/>
    </g>
    {Array.from({length:24},(_,i)=>{
      const x=(i%2?24:894)+pinRandom(i+54)*430, y=724+pinRandom(i+72)*193
      return <path key={i} d={'M'+x+' '+y+'q13-4 22-1'} stroke={i%3?'#dce2ed':'#6987a4'} strokeWidth={i%3?1.4:2.6} opacity=".42"/>
    })}
  </g>
}

export function Exterior({sign}: {sign?:ReactNode}) {
  return <>
    <DistantForest/><Woodland/><Footpath/><Lodge sign={sign}/><Foreground/>
  </>
}
