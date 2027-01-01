const colors: Record<string, string[]> = {
  'wl-sky':['#080f2b','#22375d','#655b78','#998594'],
  'wl-snow':['#b2bfd7','#8296bc','#4f6891'],
  'wl-drift':['#e6e2eb','#9aaccc','#6680a9'],
  'wl-bark':['#775044','#533239','#311c2a'],
  'wl-end':['#9e6650','#62404a','#442934'],
  'wl-roof':['#90a0be','#c8cfdf','#8294ba'],
  'wl-amber':['#d36833','#ffbb63','#fff1b1'],
  'wl-room':['#6b4236','#3c2630','#281921'],
  'wl-floor':['#80513c','#56312a','#2e1a20'],
  'wl-chair':['#cf7061','#9d3e48','#5e2334','#331a29'],
  'wl-chair-light':['#db8470','#9b414a','#612838'],
  'wl-metal':['#fff0ab','#db9d56','#805033'],
  'wl-paper':['#fff2c9','#f0c992','#bc8b65'],
  'wl-gift-box':['#a75b5d','#7e3447','#4c2037'],
  'wl-ridge':['#7385a1','#4d627e','#3d506e'],
  'wl-needle':['#66898b','#375f64','#172d42'],
  'wl-fire':['#ffdf87','#ffb54d','#e57432','#a93926'],
}

export function Palette() {
  return <defs>
    {Object.entries(colors).map(([id, stops]) =>
      <linearGradient key={id} id={id} x2=".28" y2="1">
        {stops.map((color,i)=><stop key={color} offset={i / (stops.length-1)} stopColor={color}/>)}
      </linearGradient>
    )}
    <radialGradient id="wl-moon-surface" cx=".35" cy=".35" r=".72">
      <stop stopColor="#fff5da"/><stop offset=".78" stopColor="#e9ddce"/><stop offset="1" stopColor="#c1bbcc"/>
    </radialGradient>
    <radialGradient id="wl-moon-halo">
      <stop stopColor="#ded0ca" stopOpacity=".33"/><stop offset="1" stopColor="#b6a5bd" stopOpacity="0"/>
    </radialGradient>
    <radialGradient id="wl-glow">
      <stop stopColor="#ffc279" stopOpacity=".8"/><stop offset=".43" stopColor="#f49855" stopOpacity=".3"/>
      <stop offset="1" stopColor="#e78045" stopOpacity="0"/>
    </radialGradient>
    <radialGradient id="wl-shadow">
      <stop stopColor="#1c1221" stopOpacity=".84"/><stop offset="1" stopColor="#1c1221" stopOpacity="0"/>
    </radialGradient>
    <linearGradient id="wl-smoke" x2="0" y2="1">
      <stop stopColor="#c8c0d8" stopOpacity="0"/><stop offset=".72" stopColor="#b7c3d9" stopOpacity=".48"/>
      <stop offset="1" stopColor="#f2d5cb" stopOpacity=".8"/>
    </linearGradient>
    <pattern id="wl-shingles" width="43" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
      <path d="M0 22H43 M20 0L17 23 M42 0l-4 23" fill="none" stroke="#674967" strokeWidth="1.1" opacity=".27"/>
    </pattern>
    <pattern id="wl-cloth" width="29" height="29" patternUnits="userSpaceOnUse" patternTransform="rotate(-11)">
      <rect width="29" height="29" fill="#435653"/>
      <path d="M0 7h29M0 22h29M7 0v29M22 0v29" stroke="#e1ae78" strokeOpacity=".64" strokeWidth="2"/>
      <path d="M0 14h29M14 0v29" stroke="#25343c" strokeOpacity=".88" strokeWidth="5"/>
      <path d="M0 18h29M18 0v29" stroke="#b37c61" strokeOpacity=".7"/>
    </pattern>
    <pattern id="wl-ornament" width="42" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0h42v42H0zM21 5l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="none" stroke="#f0be80" strokeWidth="1" opacity=".5"/>
    </pattern>
    <symbol id="wl-flake" viewBox="-12 -12 24 24">
      <path d="M0-10v20M-8.66-5l17.32 10M-8.66 5L8.66-5M-3-7l3 2 3-2M-3 7l3-2 3 2" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
    </symbol>
  </defs>
}

export function pinRandom(seed: number) {
  const value = Math.sin(seed * 27.983 + 98.17) * 43758.5453
  return value - Math.floor(value)
}

export function Fir({x,y,size,ice=.65,color='#203d49', sway=false}: {
  x:number; y:number; size:number; color?:string; ice?:number; sway?:boolean
}) {
  return <g transform={'translate('+x+' '+y+') scale('+size+')'}>
    <path d="M-7 1Q-5-64 0-151L7 1z" fill="#3c3540"/>
    <g className={sway?'wl-pine-sway':undefined} style={{transformOrigin:'0px 0px'}}>
      <path d="M1-244Q-8-207-30-186q11 0 16-6-16 34-48 54 14 2 29-8-25 34-51 49 17 2 31-8-30 41-62 56 26 6 57-10-25 29-49 37 21 7 62-6l-9 13Q-18-15 0-32q18 17 49 18l-7-15q34 15 64 5-33-13-49-33 32 17 62 8-53-27-67-58 18 11 32 8-30-20-54-49 19 13 32 10-40-27-49-54 9 7 18 6Q10-211 1-244z" fill={color}/>
      {size >= .8 && <path
        d="M0-239q-13 34-28 47l17-4q-12 30-45 54l23-7q-20 27-44 47l22-8q-21 34-50 52 21 3 48-10-17 26-44 42 23 5 54-7l-4 9Q-19-24 0-43z"
        fill="url(#wl-needle)" opacity=".42"/>}
      {[0,1,2,3,4,5,6].map((row)=>{
        const h=-204+row*27, wing=15+row*12
        return <g key={row} transform={'translate(0 '+h+')'}>
          <path d={'M0-22q-'+(wing*.35)+' 20 -'+wing+' 33 12 4 '+(wing*.47)+'-4Q-9 8 0-5q'+(wing*.48)+' 14 '+wing+' 15Q13-6 0-22z'} fill="#c6d1de" opacity={ice*(.83-row*.05)}/>
          <path d={'M0-6Q-10 10 -'+(wing-4)+' 15 M1-7Q13 11 '+(wing-1)+' 15'} fill="none"
            stroke="#edf0ee" opacity={ice*.53} strokeWidth="1.4"/>
          {size>=.9 && [-1,1].map(side=><g key={side} transform={'scale('+side+' 1)'}>
            <path d={'M2 0q'+(wing*.44)+' 12 '+wing+' 15'} fill="none" stroke="#90a5a2" strokeWidth=".8" opacity=".41"/>
            {Array.from({length:5},(_,i)=>{
              const x=wing*(.23+i*.124), h=7+i*.89+pinRandom(i+row+8)*4
              return <path key={i} d={'M'+x+' '+h+'l'+(5+i*.6)+' '+(6+row*.36)+'m-3-7 9 2'}
                fill="none" stroke={i%2?'#89a5a3':'#c4ced7'} strokeWidth={.58+row*.07}
                opacity={(i%2?.54:.4)*ice+.14} strokeLinecap="round"/>
            })}
          </g>)}
          <path d={'M0-4Q-13 18 -'+(wing*.83)+' 25 M1-3Q16 18 '+(wing*.85)+' 25'} fill="none"
            stroke="#b6d3ce" strokeOpacity=".2" strokeWidth="1.8"/>
        </g>
      })}
    </g>
  </g>
}

export function Wreath({x,y,r}: {x:number;y:number;r:number}) {
  return <g transform={'translate('+x+' '+y+') scale('+(r/29)+')'}>
    <ellipse cx="2" cy="3" rx="26" ry="25" fill="none" stroke="#23191f" strokeWidth="13" opacity=".7"/>
    <circle r="23" fill="none" stroke="#263b33" strokeWidth="11"/>
    {Array.from({length:24},(_,i)=><g key={i} transform={'rotate('+(i*15)+')'}>
      <path d="M-7-18Q-9-24 0-30q2 5 5 5l4-3q-1 7-5 11z" fill={i%3===0?'#687a54':'#3e5b46'}/>
      <path d="M-8-22l13-5" stroke="#9c9b62" strokeWidth=".8" opacity=".7"/>
      {i%3===0&&<circle cx="2" cy="-25" r="2.1" fill="#b9544f"/>}
    </g>)}
    <path d="M0-23Q-16-37-15-26q0 8 15 4 14 4 16-3 2-12-16 2zM-1-23l-8 20 7-5 1 4 4-18 9 10-2-9z" fill="#a34950" stroke="#cc7464" strokeWidth="1"/>
    <circle cy="-23" r="3" fill="#da8e73"/>
  </g>
}
