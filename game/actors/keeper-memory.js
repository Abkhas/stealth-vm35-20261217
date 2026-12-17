// Keepers learn routes: a keeper whose suspicion passed sixty
// remembers the magpie's crossing and patrols it first next round,
// a quarter faster. The roster prints "remembers" so it is fair.
export const REMEMBER_THRESHOLD = 60;
export function learnFromRound(keepers) {
  const learned = [];
  for (const k of keepers) {
    if (k.suspicion >= REMEMBER_THRESHOLD && !k.remembers) {
      k.remembers = true;
      learned.push(k.name);
    }
  }
  return learned;
}
export function rosterSuffix(k) {
  return k.remembers ? "*" : "";
}
export function learnedCount(keepers) {
  return keepers.filter((k) => k.remembers).length;
}
