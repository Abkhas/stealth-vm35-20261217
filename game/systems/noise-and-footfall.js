// Noise and footfall: how loud the magpie is right now, from
// surface, pace, carrying, and mist. The rail meter shows it;
// keepers hear the loud half of it through cover.
import { surfaceAt, footfallWord } from "../world/floor-surfaces.js";
import { maskedNoise } from "../world/mist-masking.js";
export function noiseNow(player, moving, sneaking, mist) {
  if (!moving) return { level: 0, word: "STILL", surface: "perch-shadow" };
  const surface = surfaceAt(player.x, player.y, player.hidden);
  let level = surface.noise * (sneaking ? 0.45 : 1);
  if (player.carrying > 0) level *= 1.25;
  level = maskedNoise(level, mist);
  return { level, word: footfallWord(surface, sneaking, moving), surface: surface.label };
}
export function footfallMeter(level) {
  return Math.round(Math.max(0, Math.min(1, level)) * 100);
}
