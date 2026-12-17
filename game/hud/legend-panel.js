// Legend: seven rows naming what is on the aviary floor, so the
// sheet teaches its own rules without a tutorial overlay.
import { panel } from "./pills-and-panels.js";
export const LEGEND_ROWS = [
  ["#123c42", "perch-shadow = hidden"],
  ["#d92b1f", "keeper cone = seen"],
  ["#f4c95d", "gilded egg = steal it"],
  ["#1fae54", "roost door = exit"],
  ["#8a5a2b", "tall cover blocks sight"],
  ["#9fe8dd", "dashed = next shadow"],
  ["#fff7e6", "seed-tin clatter draws eyes"],
];
export function drawLegend(ctx, x, y, w) {
  panel(ctx, x, y, w, 30 + LEGEND_ROWS.length * 19);
  ctx.fillStyle = "#241a10";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText("ON THE AVIARY FLOOR", x + 14, y + 16);
  ctx.font = "13px system-ui, sans-serif";
  LEGEND_ROWS.forEach(([colour, label], i) => {
    const yy = y + 38 + i * 19;
    ctx.fillStyle = colour;
    ctx.fillRect(x + 14, yy - 6, 16, 12);
    ctx.strokeStyle = "#241a10";
    ctx.strokeRect(x + 14, yy - 6, 16, 12);
    ctx.fillStyle = "#241a10";
    ctx.fillText(label, x + 40, yy);
  });
  return 30 + LEGEND_ROWS.length * 19;
}
