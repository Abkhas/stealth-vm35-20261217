// The perch-shadow: brass perches turn every twelve seconds and
// throw one broad band of shadow across the aviary floor. Inside
// the band the magpie is hidden; the band is the safe route.
export const SHADOW_TURN_SECONDS = 12;
export const SHADOW_BANDS = [
  { name: "west perch-shadow", x: 70, y: 470, x2: 470, y2: 120, width: 138 },
  { name: "centre perch-shadow", x: 180, y: 480, x2: 560, y2: 110, width: 132 },
  { name: "east perch-shadow", x: 300, y: 480, x2: 680, y2: 130, width: 128 },
];
export function bandAt(turnIndex) {
  return SHADOW_BANDS[((turnIndex % 3) + 3) % 3];
}
export function nextBand(turnIndex) {
  return bandAt(turnIndex + 1);
}
export function distanceToBand(band, x, y) {
  const dx = band.x2 - band.x;
  const dy = band.y2 - band.y;
  const len2 = dx * dx + dy * dy;
  let t = ((x - band.x) * dx + (y - band.y) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(x - (band.x + dx * t), y - (band.y + dy * t));
}
export function inPerchShadow(band, x, y) {
  return distanceToBand(band, x, y) <= band.width / 2;
}
