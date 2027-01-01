export const letterPosition = { x: 413, y: 608 }
export const giftPosition = { x: 1228, y: 655 }

export function EnvelopeProp() {
  return <g data-prop="envelope" transform="translate(413 604)">
    <ellipse cx="-2" cy="13" rx="72" ry="15" fill="url(#wl-shadow)" opacity=".8"/>
    <g transform="matrix(1 -.15 .56 .78 0 0)">
      <path d="M-50-21H50V23H-50z" fill="#ad8162" stroke="#67433c" strokeWidth="2"/>
      <g data-part="mail-paper" opacity="0">
        <path d="M-41 0v-47h82V0z" fill="url(#wl-paper)" stroke="#91654a" strokeWidth="1.25"/>
        <path d="M-36-5v-37h72v37z" fill="none" stroke="#a06c4c" strokeWidth=".55"/>
        <path d="M-31-30q20 2 58 0m-58 6q28 1 57 0m-56 7q24-2 62 0m-62 7q13-1 35 0" fill="none" stroke="#81543c" strokeWidth=".85" opacity=".53"/>
        <g data-part="mail-fold" opacity="0">
          <path d="M-41 0h82v47H-41z" fill="url(#wl-paper)" stroke="#91654a" strokeWidth="1.25"/>
          <path d="M-36 5v37h72V5z" fill="none" stroke="#a06c4c" strokeWidth=".55"/>
          <path d="M-31 13q20 2 58 0m-58 6q28 1 57 0m-56 7q24-2 62 0m-62 7q13-1 35 0" fill="none" stroke="#81543c" strokeWidth=".85" opacity=".53"/>
        </g>
      </g>
      <path d="M-50-21L0 8l50-29v44H-50z" fill="url(#wl-paper)" stroke="#8d6048" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M-48 21L-9-3m57 24L12-3" stroke="#ab7a59" strokeWidth="1.12"/>
      <path d="M-46 17L-8-4m53 20L13-5" stroke="#ffedbd" strokeWidth=".8" opacity=".75"/>
      <g data-part="mail-flap" transform="translate(0 -21)">
        <path d="M-50 0h100L7 28Q0 33-7 28z" fill="url(#wl-paper)" stroke="#a36d50" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M-45 2L-5 25q5 3 10 0L45 2" fill="none" stroke="#fff1cd" strokeWidth=".72" opacity=".8"/>
      </g>
      <g data-part="mail-seal">
        <ellipse cx="1" cy="9" rx="13" ry="9" fill="#603238" opacity=".37"/>
        <path d="M-10 5q0-5 7-6 10-2 14 4 3 4-2 9-5 4-13 2-7-2-6-9z" fill="#9d404b" stroke="#66303a" strokeWidth="1.4"/>
        <ellipse cy="7" rx="7.5" ry="5.2" fill="none" stroke="#e3876d" strokeWidth="1.1"/>
        <path d="M0 3v8m-4-6 8 4m-8 0 8-4" stroke="#f0b287" strokeWidth=".65" strokeLinecap="round"/>
      </g>
    </g>
    <g data-part="mail-resting" opacity="0">
      <path d="M-65 3L30-22 64 1 4 22-42 25z" fill="#57332c" opacity=".34" transform="translate(2 3)"/>
      <path d="M-66 1l47-13 48-14L63-2 4 17l-46 6z" fill="url(#wl-paper)" stroke="#91654a" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M-19-12L4 17m-57-14 40-12m-34 17 38-11m-32 16 36-10m4-16 29-8m-24 13 30-8m-24 13 29-8" fill="none" stroke="#996849" strokeWidth="1" opacity=".66"/>
      <path d="M-66 1l24 22 46-6 59-19" fill="none" stroke="#fbe4b7" strokeWidth="1"/>
    </g>
  </g>
}

function GiftCards() {
  return <g data-part="gift-tickets" opacity="0" transform="translate(46 22)">
    <g transform="translate(11 -35) rotate(13)">
      <path d="M-48-18h96v16q-11 0-11 8t11 8v16h-96V14q10 0 10-8t-10-8z" fill="#d29b59" stroke="#8c5944" strokeWidth="1.5"/>
      <path d="M-42-13h83v38h-83z" fill="none" stroke="#f9d59a"/>
      <path d="M-33 10h52m-42 6h53" stroke="#98613e" opacity=".6" strokeWidth="1.2"/>
    </g>
    <g transform="translate(5 -49) rotate(-8)">
      <path d="M-57-23h114v16q-10 0-10 8t10 8v16H-57V9q10 0 10-8t-10-8z" fill="url(#wl-paper)" stroke="#d59d5e" strokeWidth="1.6"/>
      <path d="M-49-18h98v38h-98z" fill="none" stroke="#ab7147" strokeWidth=".8"/>
      <path d="M31-18v38" stroke="#a56d46" strokeWidth=".9" strokeDasharray="1.4 3"/>
      <path d="M38-1l4-6 4 6-4 6z" fill="#8f4b47"/>
      <text x="-9" y="0" fill="#592c32" textAnchor="middle" fontFamily="Georgia, serif" fontSize="10" letterSpacing="2">FESTTAG</text>
    </g>
  </g>
}

export function GiftProp() {
  return <g data-prop="gift" transform="translate(1170 647)">
    <ellipse cx="61" cy="66" rx="92" ry="23" fill="url(#wl-shadow)"/>
    <g data-part="gift-light" opacity="0">
      <ellipse cx="60" cy="-29" rx="126" ry="113" fill="url(#wl-glow)" opacity=".75"/>
      <path d="M15 12L-7-81l53 34 25-64 17 58 53-32-37 100z" fill="url(#wl-glow)" opacity=".72"/>
    </g>
    <path d="M1 12L56-4l67 15-63 25z" fill="#5a2937" stroke="#512933" strokeWidth="2.2"/>
    <path d="M13 13L55 1l54 11-50 16z" fill="#302030"/>
    <GiftCards/>
    <path d="M2 12l57 12 62-13-6 51-57 11L2 60z" fill="url(#wl-gift-box)" stroke="#482630" strokeWidth="2.25"/>
    <path d="M59 24l-1 49 57-11 6-51z" fill="#481f32" opacity=".48"/>
    <path d="M5 57l52 11 57-10" fill="none" stroke="#dd9273" strokeWidth="1.35" opacity=".63"/>
    <g data-part="gift-paper-left">
      <path d="M1 15L59 26l-1 47L1 61z" fill="#873844" stroke="#5d2f3d" strokeWidth="1.35"/>
      <path d="M3 16l56 11-1 44L3 60z" fill="url(#wl-ornament)" opacity=".9"/>
      <path d="M3 57l52 11" stroke="#e5a181" strokeWidth="1.1" opacity=".63"/>
    </g>
    <g data-part="gift-paper-right" transform="translate(59 24)">
      <path d="M0 2l62-13-5 50-58 11z" fill="#963e49" stroke="#673341" strokeWidth="1.45"/>
      <path d="M1 3l59-12-5 48-56 10z" fill="url(#wl-ornament)" opacity=".74"/>
      <path d="M4 5l52-10" stroke="#e9a47e" strokeWidth="1.25" opacity=".7"/>
    </g>
    <g data-part="gift-band">
      <path d="M45 18l15 3-2 51-15-3z" fill="url(#wl-metal)" stroke="#a16b41" strokeWidth=".8"/>
      <path d="M49 22l-1 47" fill="none" stroke="#ffe0a2" strokeWidth="1.35"/>
    </g>
    <g data-part="gift-lid">
      <path d="M-3 5L54-8l71 13-65 19z" fill="#b36563" stroke="#713b49" strokeWidth="2"/>
      <path d="M-3 5l63 12 65-12-2 12-63 14-63-13z" fill="url(#wl-gift-box)" stroke="#6b3540" strokeWidth="1.7"/>
      <path d="M2 7l58 11 60-10m-118 6 55 11" fill="none" stroke="#f1b08a" strokeWidth="1.1" opacity=".61"/>
      <path d="M46 15l16 3 1 12-16-3zM45 14L18 1l14-4 30 14 29-8 12 2-39 14z" fill="url(#wl-metal)" opacity=".94"/>
    </g>
    <g transform="translate(58 8)">
      <g data-part="gift-tail-left">
        <path d="M-3 1Q-20 1-29 17l-15-3 3 8-9 4q26 5 41-15z" fill="url(#wl-metal)" stroke="#a77949" strokeWidth="1"/>
        <path d="M-8 5q-20 9-28 15" fill="none" stroke="#ffe2a6" strokeWidth="1"/>
      </g>
      <g data-part="gift-tail-right">
        <path d="M3 1q17 0 29 13l17 3-7 4 5 6q-25-3-39-15z" fill="url(#wl-metal)" stroke="#a77949" strokeWidth="1"/>
        <path d="M8 5q21 6 31 16" fill="none" stroke="#ffe2a6" strokeWidth="1"/>
      </g>
      <g data-part="gift-loop-left">
        <path d="M-2 2Q-34 7-42-12q-2-11 15-10 18 2 28 20z" fill="url(#wl-metal)" stroke="#bc8650" strokeWidth="1.3"/>
        <path d="M-5-2q-14-14-31-14 3 13 31 14z" fill="#8d542f" opacity=".76"/>
        <path d="M-37-15q9-8 30 10" fill="none" stroke="#ffe4a8" strokeWidth="1.6"/>
      </g>
      <g data-part="gift-loop-right">
        <path d="M2-2q16-24 34-20 13 6 7 15Q31 5 2 3z" fill="url(#wl-metal)" stroke="#bc8650" strokeWidth="1.3"/>
        <path d="M5-1q18-17 33-15 0 11-33 15z" fill="#86512e" opacity=".73"/>
        <path d="M8-7q13-12 27-12" fill="none" stroke="#ffe1a3" strokeWidth="1.5"/>
      </g>
      <path data-part="gift-knot" d="M-6-5q7-4 13 0l-2 10H-6z" fill="url(#wl-metal)" stroke="#9e683d" strokeWidth="1.3"/>
    </g>
  </g>
}
