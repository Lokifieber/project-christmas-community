const layers = [
  { count: 25, duration: 23, size: 2, opacity: .46, drift: 11 },
  { count: 20, duration: 16, size: 3, opacity: .69, drift: 18 },
  { count: 8, duration: 10, size: 6, opacity: .55, drift: 25 },
]

export function Snow() {
  return <div className="snow">
    {layers.map(({count,duration,size,opacity,drift}, layer) =>
      <div key={layer} className={'flurries layer-' + layer}>
        {Array.from({length:count}, (_, index) => {
          const cycle = duration + (index * 13 % 9)
          const diameter = size * (.73 + (index * 23 % 11) / 18)
          return <i key={index} style={{
            left: (index * 37 + layer * 27) % 103 - 6 + '%',
            width: diameter, height: diameter, opacity,
            animationDuration: cycle + 's', animationDelay: -(index * 3.19 % cycle) + 's',
            translate: drift / 3 + 'px',
          }}/>
        })}
      </div>
    )}
  </div>
}
