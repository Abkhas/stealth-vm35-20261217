// Named rooms and doors: every round floor is three named rooms
// with plated labels, so a route can be learned by name.
export const ROOM_SETS = [
  ["SEED STORE", "PERCH HALL", "ROOST WAY"],
  ["MIST CAGES", "EGG VAULT", "FONT COURT"],
  ["BRASS PERCHES", "CHIME LOFT", "NIGHT ROOST"],
];
export function roomsForRound(roundIndex) {
  const names = ROOM_SETS[roundIndex % ROOM_SETS.length];
  return names.map((name, i) => ({
    name, x: 24 + i * 238, y: 104, w: 224, h: 392,
  }));
}
export const EXIT_DOOR = { name: "ROOST DOOR", x: 640, y: 118, w: 84, h: 52 };
export function atExit(player) {
  return player.x > EXIT_DOOR.x - 14 && player.y < EXIT_DOOR.y + EXIT_DOOR.h + 14;
}
