// The chime bell: one per round, worth a medal and a distraction.
// Ringing it turns every keeper toward the loft — and every head
// away from the roost door, for four seconds.
export const CHIME = { name: "Chime bell", turnsHeadsFor: 4 };
export function ringChime(keepers, chime) {
  for (const k of keepers) {
    k.angle = Math.atan2(chime.y - k.y, chime.x - k.x);
    k.speech = "The chime? Who rang—";
  }
  return CHIME.turnsHeadsFor;
}
export function drawChime(ctx, chime) {
  ctx.fillStyle = "#ffd76a";
  ctx.beginPath();
  ctx.moveTo(chime.x, chime.y - 18);
  ctx.quadraticCurveTo(chime.x + 18, chime.y + 8, chime.x + 14, chime.y + 16);
  ctx.lineTo(chime.x - 14, chime.y + 16);
  ctx.quadraticCurveTo(chime.x - 18, chime.y + 8, chime.x, chime.y - 18);
  ctx.fill();
  ctx.strokeStyle = "#b5762a"; ctx.lineWidth = 2.5; ctx.stroke();
}
