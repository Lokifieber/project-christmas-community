export type Camera = { x: number; y: number; zoom: number }

export const roomEntrance: Camera = { x: 762, y: 469, zoom: 1.04 }

export function letterCamera(portrait: boolean): Camera {
  return {x: portrait ? 427 : 439, y: 579, zoom: portrait ? 1.32 : 1.62}
}

export function giftCamera(portrait: boolean): Camera {
  return {x: portrait ? 1274 : 1248, y: 602, zoom: portrait ? 1.52 : 1.68}
}

export function revealCamera(portrait: boolean): Camera {
  return {x: portrait ? 1276 : 1132, y: portrait ? 662 : 607, zoom: portrait ? 1.53 : 1.53}
}

export function projection(camera: Camera, depth: number) {
  const scale = 1 + (camera.zoom - 1) * (.44 + depth)
  const travel = .54 + depth
  return {
    scale,
    left: 720 - (720 + (camera.x - 720) * travel) * scale,
    top: 450 - (450 + (camera.y - 450) * travel) * scale,
  }
}

export function applyCamera(layers: NodeListOf<SVGGElement>, camera: Camera) {
  layers.forEach(layer => {
    const {left, top, scale} = projection(camera, Number(layer.dataset.depth))
    layer.setAttribute('transform', 'translate(' + left + ' ' + top + ') scale(' + scale + ')')
  })
}

export const letterClosed = {seal:0, flap:0, lift:0, fold:0, reading:0, settled:0}
export const letterOpen = {seal:1, flap:1, lift:1, fold:1, reading:0, settled:0}
export const giftClosed = {tails:0, bow:0, band:0, paper:0, lid:0, glow:0, tickets:0}
export const giftOpen = {tails:1, bow:1, band:1, paper:1, lid:1, glow:1, tickets:1}

export function createStage() {
  return {
    outside: {x:720, y:450, zoom:1},
    inside: {...roomEntrance},
    hinge:0,
    crossing:0,
    letter:{...letterClosed},
    gift:{...giftClosed},
  }
}

export type Stage = ReturnType<typeof createStage>

export function connectProps(svg: SVGSVGElement) {
  const parts = new Map(
    Array.from(svg.querySelectorAll<SVGGElement>('[data-part]'))
      .map(node => [node.dataset.part, node]),
  )
  function move(name: string, transform: string, opacity?: number) {
    const node = parts.get(name)
    if (!node) return
    node.setAttribute('transform', transform)
    if (opacity !== undefined) node.setAttribute('opacity', String(opacity))
  }

  return function paintProps({letter, gift}: Stage) {
    move('mail-seal', 'translate('+(25*letter.seal)+' '+(-8*letter.seal)+') rotate('+(27*letter.seal)+')', 1-.54*letter.seal)
    move('mail-flap','translate(0 -21) scale(1 '+Math.cos(Math.PI*letter.flap)+')')
    move('mail-paper','translate('+(-8*letter.lift)+' '+(10-92*letter.lift)+') rotate('+(-12*letter.lift)+') scale('+(1+.23*letter.fold)+')',
      Math.min(1, letter.lift*9) * (1-.73*letter.reading) * (1-letter.settled))
    move('mail-resting', '', letter.settled)
    move('mail-fold', 'scale(1 '+Math.max(.02, letter.fold)+')', Math.min(1, letter.fold*4))

    move('gift-tail-left','translate('+(-23*gift.tails)+' '+(13*gift.tails)+') rotate('+(-41*gift.tails)+')', 1-gift.bow)
    move('gift-tail-right','translate('+(20*gift.tails)+' '+(21*gift.tails)+') rotate('+(44*gift.tails)+')', 1-gift.bow)
    move('gift-loop-left','translate('+(-37*gift.bow)+' '+(22*gift.bow)+') rotate('+(-46*gift.bow)+') scale('+(1-.71*gift.bow)+' '+(1-.56*gift.bow)+')', 1-gift.bow)
    move('gift-loop-right','translate('+(39*gift.bow)+' '+(13*gift.bow)+') rotate('+(48*gift.bow)+') scale('+(1-.68*gift.bow)+' '+(1-.57*gift.bow)+')', 1-gift.bow)
    move('gift-knot','translate('+(17*gift.bow)+' '+(16*gift.bow)+')',1-gift.bow)
    move('gift-band','translate('+(-17*gift.band)+' '+(45*gift.band)+') rotate('+(18*gift.band)+' 53 24)',1-gift.band)
    move('gift-paper-left','translate('+(-31*gift.paper)+' '+(31*gift.paper)+') rotate('+(-66*gift.paper)+' 1 61) scale('+(1-.38*gift.paper)+' 1)',1-.25*gift.paper)
    move('gift-paper-right','translate('+(59+29*gift.paper)+' '+(24+27*gift.paper)+') rotate('+(50*gift.paper)+' 57 39) scale('+(1-.28*gift.paper)+' 1)',1-.23*gift.paper)
    move('gift-lid','translate('+(45*gift.lid)+' '+(-50*gift.lid)+') rotate('+(21*gift.lid)+' 60 17)')
    move('gift-light','translate(0 '+(-13*gift.glow)+')', gift.glow)
    move('gift-tickets','translate('+ (46+12*gift.tickets)+' '+(22-67*gift.tickets)+') scale('+( .65+.52*gift.tickets)+')', Math.min(1,gift.tickets*3.4))
  }
}
