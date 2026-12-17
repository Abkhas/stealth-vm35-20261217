// Raycast vision: a keeper sees the magpie only inside the cone,
// inside range, and with no cover block crossing the sight line.
export function angleGap(a, b) {
  let d = Math.abs(a - b) % (Math.PI * 2);
  return d > Math.PI ? Math.PI * 2 - d : d;
}
export function segmentHitsRect(x1, y1, x2, y2, r) {
  const steps = 24;
  for (let i = 2; i < steps - 1; i++) {
    const t = i / steps;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t;
    if (x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h) return true;
  }
  return false;
}
export function keeperSees(keeper, player, cover) {
  const dx = player.x - keeper.x;
  const dy = player.y - keeper.y;
  const dist = Math.hypot(dx, dy);
  if (dist > keeper.range) return false;
  if (angleGap(Math.atan2(dy, dx), keeper.angle) > keeper.halfCone) return false;
  return !cover.some((r) => r.tall && segmentHitsRect(keeper.x, keeper.y, player.x, player.y, r));
}
export function conePolygon(keeper) {
  const pts = [[keeper.x, keeper.y]];
  for (let i = 0; i <= 14; i++) {
    const a = keeper.angle - keeper.halfCone + (2 * keeper.halfCone * i) / 14;
    pts.push([keeper.x + Math.cos(a) * keeper.range, keeper.y + Math.sin(a) * keeper.range]);
  }
  return pts;
}
