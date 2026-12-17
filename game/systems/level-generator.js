// Level generator: forty-eight aviaries, each with eight shadow
// turns, is three hundred eighty-four levels. Every level is
// derived from its seed — aviary, turn, keepers, cover — so the
// printed counts are the generated counts, not a claim.
import { COVER_KINDS, coverKind, isTallKind } from "../world/cover-kinds.js";
export const AVIARIES = 48;
export const SHADOW_TURNS = 8;
export const TOTAL_LEVELS = AVIARIES * SHADOW_TURNS;
export const MEDALS_PER_LEVEL = 3;
export const TOTAL_MEDALS = TOTAL_LEVELS * MEDALS_PER_LEVEL;
function seeded(seed) {
  let s = seed * 2654435761 % 4294967296;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}
export function generateLevel(index) {
  const rand = seeded(index + 11);
  const aviary = Math.floor(index / SHADOW_TURNS);
  const turn = index % SHADOW_TURNS;
  const cover = [];
  const coverCount = 7 + Math.floor(rand() * 5);
  for (let i = 0; i < coverCount; i++) {
    const kind = coverKind(Math.floor(rand() * COVER_KINDS.length) + aviary);
    cover.push({
      kind, tall: isTallKind(kind),
      x: 60 + rand() * 600, y: 140 + rand() * 320,
      w: 54 + rand() * 70, h: 40 + rand() * 54,
    });
  }
  return {
    index, aviary, turn,
    round: Math.floor(aviary / 7) % 7,
    keepers: 3 + Math.floor(rand() * 4),
    cover,
    eggValue: 420 + Math.floor(rand() * 30) * 20,
    par: 70 + Math.floor(rand() * 50),
  };
}
export function allLevels() {
  return Array.from({ length: TOTAL_LEVELS }, (_, i) => generateLevel(i));
}
