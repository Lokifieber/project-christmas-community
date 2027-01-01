import { Fir, pinRandom, Wreath } from './Palette'

import { EnvelopeProp, GiftProp } from './Props'

function Floor() {
  return <g>
    <path d="M-180-140h1800V691H-180z" fill="url(#wl-room)"/>
    {Array.from({length:25},(_,i)=>{
      const y=38+i*27
      return <g key={y} fill="none">
        <path d={'M-98 '+y+'q308 7 631 1t1035 0'} stroke="#231924" strokeWidth="4" opacity=".8"/>
        <path d={'M-22 '+(y+5)+'q308 5 631 0t949 3'} stroke="#a56f50" opacity=".32"/>
        <path d={'M'+(pinRandom(i+4)*880)+' '+(y+15)+'q150 4 271-1'} stroke="#b37b5e" opacity=".19"/>
      </g>
    })}
    {[73,283,750,1118,1438].map(x=><g key={x}>
      <path d={'M'+x+'-20v687l32-2V-20z'} fill="#38252b" stroke="#291d26" strokeWidth="4"/>
      <path d={'M'+(x+3)+' 16v632'} stroke="#9b674d" strokeWidth="2" opacity=".5"/>
    </g>)}
    <path d="M-170-20H1610v67l-775-8-1004 17zM-160 631l1810 2v38l-1810 8z" fill="#36232b" stroke="#251923" strokeWidth="5"/>
    <path d="M-150 645l1768-2M-150 35l1768-3" stroke="#a47152" opacity=".57" strokeWidth="3"/>
    <path d="M-200 668q739-31 1850-3v412H-200z" fill="url(#wl-floor)"/>
    {Array.from({length:24},(_,i)=>{
      const x=-381+i*98
      return <g key={i}>
        <path d={'M'+(660+(x-660)*.27)+' 661L'+x+' 1070'} stroke="#412929" strokeWidth="3"/>
        <path d={'M'+(666+(x-660)*.27)+' 671L'+(x+14)+' 1070'} stroke="#b57957" strokeWidth="1.5" opacity=".36"/>
      </g>
    })}
    <ellipse cx="774" cy="782" rx="612" ry="113" fill="#2b1d26" opacity=".61"/>
    <path d="M287 716q305-78 750-51 172 32 242 113l-136 122-980 8z" fill="#8f4844" stroke="#ce9367" strokeWidth="5"/>
    <path d="M300 733q308-66 732-52 151 28 218 96l-114 105-932 12z" fill="url(#wl-ornament)" stroke="#da9d74" strokeWidth="3"/>
    <path d="M365 753q352-64 662-46 126 22 161 76l-62 73-840 20z" fill="#542d36" opacity=".67" stroke="#dda575" strokeWidth="3"/>
    <path d="M344 811q246-30 444-41t349 7q-94 32-150 46l-199 24q-83-24-228 4z" fill="url(#wl-ornament)" opacity=".68"/>
    {Array.from({length:34},(_,i)=><path key={i} d={'M'+(180+i*28)+' 906l-9 10'} stroke="#d7a07d" strokeWidth="2" opacity=".65"/>)}
  </g>
}

function Heirloom() {
  return <g transform="translate(152 232) rotate(-2)">
    <path d="M-80-4q80-14 160 0v139q-80-11-162 0z" fill="#1e171f" opacity=".54" transform="translate(6 7)"/>
    <path d="M-77-5q79-9 152 0v137q-72-7-153 0z" fill="#68453d" stroke="#bc8d63" strokeWidth="3.3"/>
    <path d="M-67 4h132v118H-67z" fill="#be9c76" stroke="#4d3335" strokeWidth="4"/>
    <path d="M-55 16h108v95H-55z" fill="#657f88"/>
    <circle cx="23" cy="40" r="13" fill="#ddc3a2"/>
    <path d="M-55 66l44-27 21 25 22-12 21 14v45H-55z" fill="#405866"/>
    <path d="M-56 95q36-29 65-10 29-20 44-12v39H-55z" fill="#b0a7a5"/>
    <path d="M-40 98l8-40 10 41zm55 6 11-35 11 35z" fill="#506362"/>
    <path d="M-2-8L13-24 27-9" fill="none" stroke="#a88065" strokeWidth="1.6"/>
    <path d="M-74 3l7 4m126 114 12 9" stroke="#f0bb80" strokeWidth="2.4" opacity=".65"/>
  </g>
}

function RoomWindow() {
  return <g>
    <path d="M332 440V167q77-51 229-8v276z" fill="#282336" stroke="#392730" strokeWidth="8"/>
    <path d="M343 426V174q92-41 206-9v267z" fill="#56738d"/>
    <circle cx="487" cy="209" r="32" fill="#e2d9d4"/>
    <path d="M344 325q72-78 106-45 47 3 98-18v167H344z" fill="#374b65"/>
    <Fir x={374} y={435} size={.74} color="#2a455b" ice={.43}/>
    <Fir x={498} y={438} size={.67} color="#2a455b" ice={.59}/>
    <path d="M344 402q74-17 100 8 61-20 104-10v33H344z" fill="#a2afc6"/>
    <path d="M445 157v273m-101-187h202m-202 93h202M341 429V171q86-43 211-9v272z" fill="none" stroke="#4d3436" strokeWidth="9"/>
    <path d="M449 161v264m-101-186h204" stroke="#bd8360" strokeWidth="1.6" opacity=".65"/>
    <path d="M311 151q115-33 280-15" fill="none" stroke="url(#wl-metal)" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="311" cy="151" r="8" fill="#d79c68"/><circle cx="591" cy="137" r="8" fill="#d79c68"/>
    <path d="M320 148l67-10q-11 110-42 183l11 144-54 16 15-149zM546 139l41-1 13 330-57-12 9-132q-15-94-6-185z"
      fill="url(#wl-chair)" stroke="#452731" strokeWidth="3"/>
    <path d="M333 151q8 84-5 167m20-173q1 108-14 173m-19 149q14-82 14-137m252-184q-16 83-13 185m14 119-15-119"
      fill="none" stroke="#d98f71" opacity=".4" strokeWidth="2.8"/>
    <path d="M318 318q12 4 27-6m207 5 20 9" stroke="#c7a375" strokeWidth="6"/>
    <path d="M319 315q8 16-2 49m253-38q19 21 10 54" fill="none" stroke="#bc9769" strokeWidth="2"/>
    <path d="M326 442q113 9 248-7l15 18q-153 18-276 2z" fill="#925e47" stroke="#4b3438" strokeWidth="3"/>
    <path d="M321 445l249-6" stroke="#c98d5d" strokeWidth="2"/>
  </g>
}

function Hearth() {
  return <g>
    <ellipse className="wl-fire-light" cx="930" cy="615" rx="303" ry="239" fill="url(#wl-glow)" opacity=".46"/>
    <path d="M833 77q98-15 196 0l17 313h-233z" fill="#806457" stroke="#46313a" strokeWidth="6"/>
    <path d="M800 360q118-23 268-7l28 331-350 3 21-315z" fill="#8d6a53" stroke="#4c3738" strokeWidth="7"/>
    {Array.from({length:10},(_,i)=><g key={i} fill="none" stroke="#4e3940" opacity=".64" strokeWidth="2.7">
      <path d={'M'+(i<7?831:774)+' '+(96+i*43)+'q90 '+(i%2?7:-7)+' '+(i<7?206:295)+' 1'}/>
      <path d={'M'+(866+pinRandom(i)*132)+' '+(95+i*43)+'l-4 40'}/>
    </g>)}
    {Array.from({length:12},(_,i)=><path key={i} d={'M'+(784+pinRandom(i+66)*286)+' '+(371+pinRandom(i+3)*270)+'l-3 15 34 3'}
      fill="none" stroke="#be9170" opacity=".46" strokeWidth="2"/>)}
    <path d="M811 654V541q13-134 118-141 94 9 122 131v123z" fill="#382427" stroke="#61453c" strokeWidth="20"/>
    <path d="M825 651V541q24-128 107-127 88 16 101 120v118z" fill="#261b24"/>
    <path d="M832 642v-71q11-68 42-91l118 1q30 29 32 104v60z" fill="#572e2b"/>
    <path d="M831 558q113-13 192-4m-189 29q90-9 186 0m-171-51 147-1m-83 26 1 19m51-45 4 20m-97 34 4 37" fill="none" stroke="#9b5340" opacity=".65" strokeWidth="2"/>
    <ellipse className="wl-fire-light" cx="927" cy="607" rx="106" ry="110" fill="url(#wl-glow)" opacity=".78"/>
    <g className="wl-flame-a" style={{transformOrigin:'931px 629px'}}>
      <path d="M874 633q-19-24 0-51 18-24 23-58 17 26 12 55 38-41 35-96 35 33 16 91 23-8 30-28 15 42-10 87z" fill="url(#wl-fire)"/>
      <path d="M905 633q-13-24 9-51 22-24 33-58 12 31 4 73 19-16 26-38 10 50-16 75z" fill="#ffcf72" opacity=".88"/>
    </g>
    <g className="wl-flame-b" style={{transformOrigin:'917px 633px'}}>
      <path d="M879 633q-13-24 15-49-2 26 11 31 2-26 24-47 4 13-1 44 14-5 23-19 8 33-12 42z" fill="#ffdf91"/>
      <path d="M909 630q-5-13 18-34-4 23 9 31z" fill="#fff1ba"/>
    </g>
    <g strokeLinecap="round">
      <path d="M872 627l101 20m-98-2 101-26m-109 17 103 3" stroke="#372224" strokeWidth="15"/>
      <path d="M876 625l69 16m-56-1 80-19m-94 12 80 4" stroke="#a8623f" strokeWidth="3"/>
      <path d="M856 642h143m-131-30v49m123-47v47" fill="none" stroke="#2b2428" strokeWidth="6"/>
      <path d="M897 629l27 2m26 5 26-4" stroke="#ff9e48" strokeWidth="2"/>
    </g>
    {Array.from({length:7},(_,i)=><circle className="wl-ember" key={i}
      cx={893+i*10} cy={613-i%3*13} r={i%2?1.4:2.1} fill="#ffda91" style={{animationDelay:-i*.68+'s'}}/>)}
    <path d="M748 670q151-11 348-10l26 32-401 16z" fill="#8e6d5f" stroke="#513941" strokeWidth="4"/>
    <g transform="translate(1087 608) rotate(-6)">
      <path d="M-8 45l3-40q28-16 50-6l12 46q-31 16-65 0z" fill="#44313a" stroke="#2d232e" strokeWidth="3"/>
      <path d="M-5 8L34-17l18 13-38 28z" fill="#986344" stroke="#5d3c36" strokeWidth="2"/>
      <path d="M3 19L33-4l14 11-29 29z" fill="#bb875b" stroke="#69493c" strokeWidth="2"/>
      <path d="M0 26q33 12 51 3M-1 35q29 8 52 1m-47 4 3 10m10-8 3 9m11-10 1 8m10-12 2 7" fill="none" stroke="#925f4b" strokeWidth="2"/>
    </g>
    <path d="M749 674q156-10 346-9l12 13-375 13z" fill="#bc8e70"/>
    <path d="M754 351q146-21 326-12l16 16-3 17q-190-6-351 19l-2-26z" fill="#5a3736" stroke="#462f36" strokeWidth="4"/>
    <path d="M754 351q146-21 326-12l16 16q-182-6-356 18z" fill="#b88059"/>
    <path d="M761 365q57 24 106-14 70 35 103-10 59 20 111 8" fill="none" stroke="#344d3a" strokeWidth="13" strokeLinecap="round"/>
    {Array.from({length:29},(_,i)=><g key={i} transform={'translate('+(764+i*11)+' '+(365-i*.59+8*Math.sin(i/2))+') rotate('+(i%3*54)+')'}>
      <path d="M-8 4Q-9-3 6-7l-4 5 8-2-6 7z" fill={i%2?'#627354':'#82906a'}/>
      {i%3===0&&<circle cx="3" cy="3" r="3" fill="#bf574b"/>}
    </g>)}
    <Wreath x={928} y={226} r={56}/>
    {[793,827,1031,1062].map((x,i)=><g key={x} transform={'translate('+x+' '+(335-i%2*4)+')'}>
      <ellipse cx="0" cy="-17" rx="28" ry="40" fill="url(#wl-glow)" opacity=".61" className="wl-window-halo"/>
      <path d="M-7 11v-36q6-3 12 0v36z" fill="#e5cda4"/>
      <path d="M0-27q-7-7 2-16 7 12-2 16z" fill="#ffc375" className="wl-bulb"/>
    </g>)}
    {[838,919,998].map((x,i)=><g key={x} transform={'translate('+x+' '+(374-i*4)+') rotate(-7)'}>
      <path d="M-2 0h24l-4 45q16-10 28-4 12 12 0 23-13 9-37 6-12-1-12-16z" fill="url(#wl-chair)" stroke="#57313c" strokeWidth="2.1"/>
      <path d="M-5-1l30-1-1 10-29 1z" fill="#dcc5a1"/>
      <use href="#wl-flake" x="0" y="12" width="17" height="17" color="#e2ba90"/>
    </g>)}
  </g>
}

function Chair() {
  return <g>
    <ellipse cx="618" cy="723" rx="165" ry="32" fill="url(#wl-shadow)" opacity=".72"/>
    <path d="M520 662l-14 61 19 6 22-49m145-6 10 44 17-3-7-59" fill="#573136" stroke="#2f2028" strokeWidth="5"/>
    <path d="M492 577q-30-63-22-101 3-25 34-34-34-56-5-88 16-15 40-3 42-22 115-10 39-12 62 9 26 24 2 80 26 14 29 47l-15 137z" fill="url(#wl-chair-light)" stroke="#492530" strokeWidth="6"/>
    <path d="M530 369q61-27 135-13 20 6 31 29-19 64-14 118-74-13-139 11-2-54-29-109-3-22 16-36z" fill="url(#wl-chair)" stroke="#7b3740" strokeWidth="3"/>
    <path d="M511 379q26 66 22 128m164-143q-22 76-14 126M488 370q-6 32 15 64m207-72q7 25-8 63" fill="none" stroke="#ef9b7c" opacity=".62" strokeWidth="2.3"/>
    <path d="M507 547q117-63 203-19l21 84-27 75q-120 29-208-13-19-71 11-127z" fill="url(#wl-chair)" stroke="#53313a" strokeWidth="5"/>
    <path d="M533 566q64-47 141-36 32 8 39 22 2 24-19 35-83 27-172-7z" fill="#b95856" stroke="#713843" strokeWidth="3.5"/>
    <path d="M526 578q112 39 177 1m-161 85q77 25 153-2" fill="none" stroke="#dd9173" strokeWidth="2.2" opacity=".6"/>
    <path d="M489 496q-52-18-60 19-10 43 48 53l-1 87q13 35 35 5l11-107q15-41-33-57z" fill="url(#wl-chair-light)" stroke="#5d3540" strokeWidth="4"/>
    <path d="M686 509q51-30 73 2 20 32-18 50l-14 100q-16 23-37 4l10-124z" fill="url(#wl-chair-light)" stroke="#5d3540" strokeWidth="4"/>
    <path d="M437 514q15-23 40-5 20 20-8 34m250-25q24-15 36-2-4 19-21 26" fill="none" stroke="#eba27e" strokeWidth="3" opacity=".76"/>
    <path d="M586 417q21-13 46 0t35-4l-1 67q14 37 9 60-25 22-20 65l13 53q-24 18-62 12-8-24-33-53 34-27 22-59-5-18-27-33 29-48 18-108z" fill="url(#wl-cloth)" stroke="#303b3c" strokeWidth="3"/>
    <path d="M600 421q-4 79-19 101 36 42 17 68-11 22 27 68m32-234q-9 75 4 114-22 38-14 82" fill="none" stroke="#a5a18a" strokeWidth="3" opacity=".6"/>
    {Array.from({length:12},(_,i)=><path key={i} d={'M'+(606+i*5)+' '+(667-i*.3)+'l3 11'} stroke="#d1ac7d" strokeWidth="1.7"/>)}
    <path d="M569 509q39-27 79-6l-4 40q-43 13-84-5z" fill="#a96554" stroke="#e5b176" strokeWidth="3"/>
    {Array.from({length:15},(_,i)=><circle key={i} cx={477+i*2.1} cy={647+i*.8} r="1.6" fill="#d9a570"/>)}
  </g>
}

function Table() {
  return <g>
    <ellipse cx="399" cy="727" rx="104" ry="18" fill="url(#wl-shadow)"/>
    <path d="M387 631q29-10 38-2l-12 72q22 4 58 26l-15 8-47-20-10 19-14-1 1-17-44 12-10-10 53-18z" fill="#795042" stroke="#4c3237" strokeWidth="4"/>
    <path d="M395 636q-9 36-2 70l-48 17m60-82q4 40-4 68l51 18" fill="none" stroke="#bd8157" strokeWidth="2.5"/>
    <path d="M313 613q12-23 72-33 57-10 110 6 25 9 23 24-4 19-57 29-87 16-135-7-18-9-13-19z" fill="#81503c" stroke="#4b3034" strokeWidth="4"/>
    <path d="M314 612q25-28 83-31 63-5 100 7 21 8 18 19-23 22-105 27-67 4-96-22z" fill="#bc8860"/>
    <path d="M330 613q59 12 160-10m-154 15q70 12 151-7m-143-14 135-1" fill="none" stroke="#86553f" strokeWidth="1.6" opacity=".7"/>
    <path d="M334 612q89 18 173-10" fill="none" stroke="#ebba85" strokeWidth="1.4" opacity=".64"/>
    <EnvelopeProp/>
  </g>
}

function ChristmasTree() {
  const balls = Array.from({length:58},(_,i)=>{
    const y=234+pinRandom(i+8)*395
    return { x:1248+(pinRandom(i+119)-.5)*(y-206)*1.13, y, radius:3+pinRandom(i+65)*5 }
  })
  return <g>
    <ellipse cx="1252" cy="685" rx="206" ry="28" fill="url(#wl-shadow)"/>
    <Fir x={1248} y={690} size={2.14} color="#284d3d" ice={.06}/>
    <path d="M1248 173l8 17 21 3-15 14 5 21-19-10-19 10 4-20-15-15 21-3z" fill="url(#wl-metal)" stroke="#e1ae78" strokeWidth="1.8"/>
    <circle cx="1248" cy="202" r="49" fill="url(#wl-glow)" opacity=".45"/>
    {[0,1,2,3,4,5].map(i=>{
      const y=263+i*63, left=1224-i*36, width=48+i*69
      return <g key={i}>
        <path d={'M'+left+' '+y+'q'+(width*.44)+' 32 '+width+' -7'} stroke="#c29d73" strokeWidth="1.3" fill="none" opacity=".68"/>
        {Array.from({length:5+i},(_,j)=>{
          const f=j/(4+i), x=left+f*width, dy=60*f*(1-f)-7*f
          return <g key={j} className={'wl-bulb wl-bulb-'+((i+j)%4)}>
            <circle cx={x} cy={y+dy} r="13" fill="url(#wl-glow)" opacity=".68"/>
            <circle cx={x} cy={y+dy} r="2.4" fill="#ffe1a0"/>
          </g>
        })}
      </g>
    })}
    {balls.map(({x,y,radius},i)=><g key={i}>
      <path d={'M'+x+' '+(y-radius-4)+'v5'} stroke="#cead73" strokeWidth="1.2"/>
      <circle cx={x} cy={y} r={radius} fill={i%2?'#a44649':'#ca995e'} stroke={i%2?'#612d39':'#876348'} strokeWidth="1"/>
      <ellipse cx={x-radius*.32} cy={y-radius*.32} rx={radius*.27} ry={radius*.2} fill="#ffe2a8" opacity=".82"/>
    </g>)}
    <GiftProp/>
  </g>
}

export function Interior() {
  return <>
    <g data-room-plane="wall" data-depth=".16"><Floor/><Heirloom/><RoomWindow/></g>
    <g data-room-plane="hearth" data-depth=".28"><Hearth/></g>
    <g data-room-plane="tree" data-depth=".37"><ChristmasTree/></g>
    <g data-room-plane="chair" data-depth=".49"><Chair/></g>
    <g data-room-plane="table" data-depth=".56"><Table/></g>
  </>
}
