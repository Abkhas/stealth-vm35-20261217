// Next-move panel: three priced options, wait included. The
// numbers here match the playfield pills exactly.
import { panel } from "./pills-and-panels.js";
import { wrapText } from "./right-rail.js";
export function drawNextMove(ctx, x, y, w, lines) {
  panel(ctx, x, y, w, 118, "#fff3cf");
  ctx.fillStyle = "#241a10";
  ctx.font = "700 14px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText("NEXT MOVE — every one priced", x + 14, y + 17);
  ctx.font = "13px system-ui, sans-serif";
  let yy = y + 38;
  for (const line of lines) {
    yy = wrapText(ctx, line, x + 14, yy, w - 26, 16) + 18;
  }
  return 118;
}
