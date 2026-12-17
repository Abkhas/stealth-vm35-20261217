// Right rail: the big state word and its cause, lamplight,
// footfall meter, eggs and chime — the recovery story in one
// column, readable at contact-sheet size.
import { panel, meterBar } from "./pills-and-panels.js";
export function drawStatePanel(ctx, x, y, w, s) {
  panel(ctx, x, y, w, 104, s.stateBg);
  ctx.fillStyle = s.stateFg;
  ctx.font = "700 30px Georgia, serif";
  ctx.textBaseline = "middle";
  ctx.fillText(s.stateWord, x + 14, y + 28);
  ctx.font = "13.5px system-ui, sans-serif";
  wrapText(ctx, s.stateCause, x + 14, y + 56, w - 26, 17);
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.fillText(s.recoveryLine, x + 14, y + 90);
}
export function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const word of words) {
    if (ctx.measureText(`${line} ${word}`).width > maxW && line) {
      ctx.fillText(line, x, yy);
      yy += lineH;
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) ctx.fillText(line, x, yy);
  return yy;
}
export function drawMeters(ctx, x, y, w, s) {
  panel(ctx, x, y, w, 86);
  ctx.fillStyle = "#241a10";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.fillText(`LAMPLIGHT · ${s.light}`, x + 14, y + 18);
  ctx.fillText(`FOOTFALL · ${s.footfall}`, x + 14, y + 42);
  meterBar(ctx, x + 14, y + 52, w - 28, 11, s.footfallPct, "#b5762a");
  ctx.fillText(s.lootLine, x + 14, y + 78);
}
