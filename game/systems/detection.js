// Detection: suspicion climbs inside a cone by light and noise,
// and cools when the line of sight breaks. Nothing is binary —
// a near miss raises the watch, then the watch forgets, priced.
import { keeperSees } from "../world/raycast-vision.js";
import { stateWord } from "../actors/keeper-speech.js";
export const COOL_PER_SECOND = 13;
export function tickDetection(keepers, player, cover, light, noise, dt) {
  let peak = 0;
  let cause = "";
  for (const k of keepers) {
    const sees = keeperSees(k, player, cover) && !player.hidden;
    if (sees) {
      k.suspicion = Math.min(100, k.suspicion + 46 * light.factor * dt);
      cause = "glimpse";
    } else if (noise > 0.55 && Math.hypot(k.x - player.x, k.y - player.y) < 190) {
      k.suspicion = Math.min(100, k.suspicion + 17 * noise * dt);
      cause = cause || "footfall";
    } else {
      k.suspicion = Math.max(0, k.suspicion - COOL_PER_SECOND * dt);
    }
    k.state = stateWord(k);
    peak = Math.max(peak, k.suspicion);
  }
  return { peak, cause };
}
export function coolForecast(fromPercent) {
  const to = Math.max(0, fromPercent - COOL_PER_SECOND * 6);
  return `wary cools ${Math.round(fromPercent)}% → ${Math.round(to)}% in 6 s`;
}
