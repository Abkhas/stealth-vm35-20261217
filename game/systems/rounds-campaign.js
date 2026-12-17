// The seven named rounds of one night in the aviary, each with a
// par time. The campaign checklist lives in the rail and on the
// title screen; finishing a round unseen is the grade that counts.
export const ROUNDS = [
  { name: "The Seed Store", par: 70, keepers: 3, kind: "STEALTH" },
  { name: "The Mist Cages", par: 85, keepers: 4, kind: "STEALTH" },
  { name: "The Chime Loft", par: 90, keepers: 4, kind: "HEIST" },
  { name: "The Brass Perches", par: 100, keepers: 4, kind: "HEIST" },
  { name: "The Egg Vault", par: 110, keepers: 5, kind: "HEIST" },
  { name: "The Font Court", par: 105, keepers: 5, kind: "STEALTH" },
  { name: "The Night Roost", par: 120, keepers: 6, kind: "HEIST" },
];
export function totalKeepers() {
  return ROUNDS.reduce((s, r) => s + r.keepers, 0);
}
export function parText(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
export function roundsDoneLine(done) {
  return `ROUNDS ${done}/${ROUNDS.length}`;
}
