// On-site panel: mist beat, chime bell, lamp-keeper — the
// scheduled systems, with their timers, in the rail.
import { panel } from "./pills-and-panels.js";
export function drawOnSite(ctx, x, y, w, rows) {
  panel(ctx, x, y, w, 32 + rows.length * 20);
  ctx.fillStyle = "#241a10";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText("ON SITE", x + 14, y + 16);
  ctx.font = "13px system-ui, sans-serif";
  rows.forEach(([label, value], i) => {
    const yy = y + 38 + i * 20;
    ctx.fillText(label, x + 14, yy);
    ctx.fillText(value, x + w - 14 - ctx.measureText(value).width, yy);
  });
  return 32 + rows.length * 20;
}
