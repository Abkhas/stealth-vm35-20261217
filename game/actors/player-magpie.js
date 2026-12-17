// The player: a clockwork magpie thief. It carries one gilded
// egg at a time; carrying is louder and worth more than banking.
export function makeMagpie(x, y) {
  return {
    x, y, r: 17, speed: 148, sneakSpeed: 82,
    carrying: 0, banked: 0, eggs: 0, hidden: true, seenPeak: 0,
  };
}
export function moveMagpie(p, dx, dy, dt, sneaking, bounds) {
  const len = Math.hypot(dx, dy);
  if (!len) return false;
  const v = sneaking ? p.sneakSpeed : p.speed;
  p.x = Math.max(bounds.x + p.r, Math.min(bounds.x + bounds.w - p.r, p.x + (dx / len) * v * dt));
  p.y = Math.max(bounds.y + p.r, Math.min(bounds.y + bounds.h - p.r, p.y + (dy / len) * v * dt));
  return true;
}
export function magpieLabel(p) {
  return p.hidden ? "YOU · in perch-shadow = HIDDEN" : "YOU · EXPOSED";
}
