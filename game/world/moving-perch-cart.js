// The moving perch cart: a wheeled brass perch rolls its rail
// across the mist cages, carrying a block of cover with it. Riding
// its shadow is free; crossing against it is not.
export function cartAt(elapsedSeconds, rail = { x1: 120, x2: 560, y: 300 }) {
  const period = 14;
  const phase = (elapsedSeconds % period) / period;
  const ping = phase < 0.5 ? phase * 2 : 2 - phase * 2;
  const x = rail.x1 + (rail.x2 - rail.x1) * ping;
  return {
    x, y: rail.y, w: 118, h: 64, tall: true, kind: "moving perch cart",
    direction: phase < 0.5 ? "east" : "west",
    turnsIn: (phase < 0.5 ? 0.5 - phase : 1 - phase) * period,
  };
}
export function cartShadow(cart) {
  return { x: cart.x - 26, y: cart.y + 30, w: cart.w + 52, h: 46 };
}
