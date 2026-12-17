// Keeper patrols: named keepers walk numbered waypoints on a
// dotted route the player can learn. A keeper who nearly caught
// you walks the route faster next round — see keeper-memory.
export function makeKeeper(name, route, opts = {}) {
  return {
    name, route, wp: 1, x: route[0][0], y: route[0][1],
    angle: 0, range: opts.range ?? 168, halfCone: opts.halfCone ?? 0.42,
    speed: opts.speed ?? 46, suspicion: opts.suspicion ?? 0,
    state: opts.state ?? "ON ROUNDS", timer: opts.timer ?? 0,
    colour: opts.colour ?? "#7a4a21", remembers: opts.remembers ?? false,
    speech: opts.speech ?? "",
  };
}
export function tickKeeper(k, dt) {
  if (k.state === "HUNTING" || k.state === "SEEN") return;
  const [tx, ty] = k.route[k.wp % k.route.length];
  const dx = tx - k.x;
  const dy = ty - k.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 6) { k.wp += 1; return; }
  k.angle = Math.atan2(dy, dx);
  const v = k.speed * (k.remembers ? 1.25 : 1);
  k.x += (dx / dist) * v * dt;
  k.y += (dy / dist) * v * dt;
}
