// Header band: round and name left, one objective chip centre,
// alarm bar with its percent, timer against par, dollars right.
import { pill, meterBar } from "./pills-and-panels.js";
export function drawHeader(ctx, s) {
  ctx.fillStyle = "#171008";
  ctx.fillRect(0, 0, 1024, 42);
  ctx.fillStyle = "#f4c95d";
  ctx.font = "700 17px Georgia, serif";
  ctx.textBaseline = "middle";
  ctx.fillText(`${s.roundNo}/7 · ${s.roundName.toUpperCase()}`, 14, 15);
  ctx.fillStyle = "#c9b18a";
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillText(s.objectiveSmall, 14, 32);
  pill(ctx, 330, 7, s.objectiveChip, { size: 14, bold: true, bg: "#2c1e0e", fg: "#ffe9b0", edge: "#f4c95d" });
  ctx.fillStyle = "#ffb3a0";
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.fillText("ALARM", 700, 12);
  meterBar(ctx, 700, 20, 118, 13, s.alarm, "#e23b2e");
  ctx.fillStyle = "#fff";
  ctx.font = "700 14px system-ui, sans-serif";
  ctx.fillText(`${Math.round(s.alarm)}%`, 824, 27);
  ctx.fillStyle = "#ffe9b0";
  ctx.font = "700 19px system-ui, sans-serif";
  ctx.fillText(s.timer, 884, 15);
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillStyle = "#c9b18a";
  ctx.fillText(`par ${s.par} · $${s.dollars}`, 884, 33);
}
