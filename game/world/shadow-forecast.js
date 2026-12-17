// Shadow forecast: the same turning clock printed on three
// surfaces — the red pill in the scene, the dashed ghost of the
// next band, and the rail panel — so the turn is always plannable.
import { SHADOW_TURN_SECONDS, bandAt, nextBand } from "./perch-shadow.js";
export function forecastAt(elapsedSeconds, startTurn = 0) {
  const turns = Math.floor(elapsedSeconds / SHADOW_TURN_SECONDS);
  const into = elapsedSeconds - turns * SHADOW_TURN_SECONDS;
  return {
    turnIndex: startTurn + turns,
    band: bandAt(startTurn + turns),
    next: nextBand(startTurn + turns),
    turnsIn: SHADOW_TURN_SECONDS - into,
    afterNextIn: SHADOW_TURN_SECONDS - into + SHADOW_TURN_SECONDS,
  };
}
export function forecastRows(f) {
  return [
    [`${f.band.name} holds`, `${f.turnsIn.toFixed(1)} s`],
    [`${f.next.name} lands`, `in ${f.turnsIn.toFixed(1)} s`],
    ["third band after", `in ${f.afterNextIn.toFixed(1)} s`],
  ];
}
