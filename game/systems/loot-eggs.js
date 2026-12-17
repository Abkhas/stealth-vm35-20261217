// Loot: gilded eggs priced in dollars, plus one chime per round.
// The big egg is the objective; small eggs are the greedy detour.
export function makeLoot(roundIndex) {
  const base = 420 + roundIndex * 70;
  return {
    bigEgg: { x: 566, y: 196, value: base + 140, taken: false, name: "gilded egg" },
    eggs: [
      { x: 168, y: 210, value: 90, taken: false },
      { x: 330, y: 420, value: 120, taken: false },
      { x: 620, y: 400, value: 150, taken: false },
      { x: 250, y: 300, value: 110, taken: false },
      { x: 470, y: 320, value: 130, taken: false },
    ],
    chime: { x: 660, y: 300, taken: false },
  };
}
export function eggsTaken(loot) {
  return loot.eggs.filter((e) => e.taken).length;
}
export function lootLine(loot) {
  return `EGGS ${eggsTaken(loot)}/${loot.eggs.length} · CHIME ${loot.chime.taken ? 1 : 0}/1`;
}
