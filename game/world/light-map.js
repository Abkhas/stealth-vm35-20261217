// Lamplight map: every floor point is lamplit, half-lit, or in
// the hush of the perch-shadow. Light decides how fast a keeper's
// suspicion climbs when the magpie crosses their cone.
import { inPerchShadow } from "./perch-shadow.js";
export const LAMPS = [
  { x: 150, y: 150, r: 120, name: "west lamp" },
  { x: 520, y: 140, r: 130, name: "east lamp" },
  { x: 360, y: 380, r: 110, name: "font lamp" },
];
export function lightAt(band, x, y, lamps = LAMPS) {
  if (inPerchShadow(band, x, y)) return { state: "IN PERCH-SHADOW", factor: 0.12 };
  let best = 0;
  for (const lamp of lamps) {
    const d = Math.hypot(x - lamp.x, y - lamp.y);
    best = Math.max(best, 1 - d / lamp.r);
  }
  if (best > 0.45) return { state: "LAMPLIT", factor: 1.0 };
  if (best > 0.1) return { state: "HALF-LIT", factor: 0.55 };
  return { state: "DARK FLOOR", factor: 0.3 };
}
