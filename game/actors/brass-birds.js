// Brass birds: clockwork birds on the perches tick and turn with
// the shadow clock. Their ticking is the audio cue that tells you
// where the nearest keeper is — heard, not seen.
export function makeBrassBirds(count = 9) {
  const birds = [];
  for (let i = 0; i < count; i++) {
    birds.push({ x: 90 + i * 76, y: 128 + (i % 3) * 118, phase: i * 0.7 });
  }
  return birds;
}
export function birdTick(bird, elapsed) {
  return Math.sin(elapsed * 2.2 + bird.phase) > 0.86;
}
export function nearestKeeperCue(keepers, player) {
  let best = null;
  let bestD = Infinity;
  for (const k of keepers) {
    const d = Math.hypot(k.x - player.x, k.y - player.y);
    if (d < bestD) { bestD = d; best = k; }
  }
  if (!best) return "brass birds tick · heard, not seen";
  const dir = best.x < player.x ? "west" : "east";
  return `${best.name}'s keys jingle ${dir} · heard, not seen`;
}
