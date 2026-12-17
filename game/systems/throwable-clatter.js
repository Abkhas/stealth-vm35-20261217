// Throwable clatter: a tossed seed-tin lands, rattles for three
// seconds, and pulls the nearest keeper to look at the noise —
// the oldest trick in the aviary, priced at twenty-five dollars.
export function throwTin(from, to) {
  return { x: to.x, y: to.y, fromX: from.x, fromY: from.y, rattlesFor: 3, landed: false, t: 0 };
}
export function tickTin(tin, dt) {
  tin.t += dt;
  if (tin.t > 0.45) tin.landed = true;
  if (tin.landed) tin.rattlesFor = Math.max(0, tin.rattlesFor - dt);
  return tin.rattlesFor > 0;
}
export function keeperDrawnTo(keepers, tin) {
  let best = null;
  let bestD = Infinity;
  for (const k of keepers) {
    const d = Math.hypot(k.x - tin.x, k.y - tin.y);
    if (d < bestD) { bestD = d; best = k; }
  }
  if (best && bestD < 320) {
    best.angle = Math.atan2(tin.y - best.y, tin.x - best.x);
    best.suspicion = Math.min(100, best.suspicion + 22);
    best.speech = "Who rattled the seed tin?";
  }
  return best;
}
