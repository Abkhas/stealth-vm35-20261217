// On-site timers: the living clocks of the aviary — mist beat,
// chime bell, lamp-keeper's round — printed in the rail so every
// system that can save or sink a crossing is visible at a glance.
import { mistAt } from "../world/mist-masking.js";
export function onSiteRows(elapsed, lamps) {
  const mist = mistAt(elapsed);
  const bellIn = 56 - (elapsed % 56);
  const dark = lamps.find((l) => !l.lit);
  return [
    ["Mist beat", mist.masking ? `MASKS ${mist.masksFor.toFixed(1)}s` : `in ${mist.nextIn.toFixed(1)}s`],
    ["Chime bell", `0:${String(Math.floor(bellIn)).padStart(2, "0")}`],
    ["Lamp-keeper", dark ? `relights ${dark.relightIn.toFixed(0)}s` : "on rounds"],
    ["Perch cart", "rolls its rail"],
  ];
}
