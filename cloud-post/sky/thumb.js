/** Layout preference never changes flight commands on a non-touch display. */
export function thumbLayout(preference, coarseTouch) {
  return coarseTouch && (preference === 'left' || preference === 'right') ? preference : null
}

/** A small radial dead zone prevents a resting thumb from moving the ship. */
export function thumbDeflection(x, y, radius) {
  const length=Math.hypot(x,y), dead=.14
  if (!Number.isFinite(length)||!Number.isFinite(radius)||radius<=0||length<=radius*dead) return {x:0,y:0}
  const strength=(Math.min(1,length/radius)-dead)/(1-dead)
  return {x:x/length*strength,y:-y/length*strength}
}

/** Lateral steer stays explicit; the selected vertical channel never writes the other one. */
export function thumbChannels(stick, axis) {
  return {turn:stick.x,throttle:axis==='lift'?0:stick.y,lift:axis==='lift'?stick.y:0}
}
