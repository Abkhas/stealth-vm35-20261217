// Keeper roster: every keeper by name, state, and suspicion
// percent — including who remembers you from an earlier round.
import { panel } from "./pills-and-panels.js";
import { rosterSuffix } from "../actors/keeper-memory.js";
export function drawRoster(ctx, x, y, w, keepers) {
  const h = 34 + keepers.length * 24;
  panel(ctx, x, y, w, h);
  ctx.fillStyle = "#241a10";
  ctx.font = "700 14px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText("KEEPERS  (* remembers you)", x + 14, y + 17);
  keepers.forEach((k, i) => {
    const yy = y + 42 + i * 24;
    ctx.fillStyle = k.colour;
    ctx.beginPath();
    ctx.arc(x + 20, yy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#241a10";
    ctx.font = "700 13.5px system-ui, sans-serif";
    ctx.fillText(k.name + rosterSuffix(k), x + 34, yy);
    ctx.font = "13px system-ui, sans-serif";
    const right = `${k.state} ${Math.round(k.suspicion)}%`;
    ctx.fillText(right, x + w - 14 - ctx.measureText(right).width, yy);
  });
  return h;
}
