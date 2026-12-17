// Rounds checklist: the seven rounds with par times, ticked as
// the night goes — the campaign shape, visible in the rail.
import { panel } from "./pills-and-panels.js";
import { ROUNDS, parText } from "../systems/rounds-campaign.js";
export function drawRounds(ctx, x, y, w, current, doneCount) {
  panel(ctx, x, y, w, 34 + ROUNDS.length * 20);
  ctx.fillStyle = "#241a10";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText(`THE NIGHT'S ROUNDS ${doneCount}/${ROUNDS.length}`, x + 14, y + 16);
  ROUNDS.forEach((r, i) => {
    const yy = y + 38 + i * 20;
    ctx.font = i === current ? "700 13px system-ui, sans-serif" : "13px system-ui, sans-serif";
    ctx.fillStyle = i < doneCount ? "#1fae54" : "#241a10";
    ctx.fillText(`${i < doneCount ? "✓" : i === current ? "▸" : "·"} ${r.name}`, x + 14, yy);
    ctx.fillStyle = "#6b543a";
    const right = `${r.kind} ${parText(r.par)}`;
    ctx.fillText(right, x + w - 14 - ctx.measureText(right).width, yy);
  });
  return 34 + ROUNDS.length * 20;
}
