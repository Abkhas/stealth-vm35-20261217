// All seven rounds in order, for the title screen and the
// campaign checklist.
import { ROUND_1 } from "./round-1-seed-store.js";
import { ROUND_2 } from "./round-2-mist-cages.js";
import { ROUND_3 } from "./round-3-chime-loft.js";
import { ROUND_4 } from "./round-4-brass-perches.js";
import { ROUND_5 } from "./round-5-egg-vault.js";
import { ROUND_6 } from "./round-6-font-court.js";
import { ROUND_7 } from "./round-7-night-roost.js";
export const ALL_ROUNDS = [ROUND_1, ROUND_2, ROUND_3, ROUND_4, ROUND_5, ROUND_6, ROUND_7];
export function roundByIndex(i) {
  return ALL_ROUNDS[((i % 7) + 7) % 7];
}
