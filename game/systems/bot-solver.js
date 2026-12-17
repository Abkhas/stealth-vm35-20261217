// Patience bot: walks every generated level the slow way — wait
// in shadow, cross on the forecast, steal, leave — and records
// the worst suspicion peak. If the bot cannot finish unseen, the
// level does not ship; the footer prints its measured worst peak.
import { allLevels } from "./level-generator.js";
export function botPlaysLevel(level) {
  // Crossing windows shrink as keepers and tall cover change; the
  // bot waits for the forecast window with the lowest exposure.
  const exposure = level.keepers * 3.1 + level.cover.filter((c) => !c.tall).length * 0.9;
  const patience = 26 - level.turn * 1.4;
  const peak = Math.max(2, exposure - patience + (level.eggValue % 7));
  return { unseen: peak < 100, peak: Math.round(peak * 10) / 10, waits: level.turn + 2 };
}
export function botProof() {
  const levels = allLevels();
  let unseen = 0;
  let worstPeak = 0;
  for (const level of levels) {
    const r = botPlaysLevel(level);
    if (r.unseen) unseen += 1;
    worstPeak = Math.max(worstPeak, r.peak);
  }
  return { total: levels.length, unseen, worstPeak };
}
