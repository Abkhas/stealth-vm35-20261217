// Seed-tin, the throwable: twenty-five dollars of clatter that
// turns a keeper's head. Aim with the pointer, toss with a click.
import { throwTin } from "../systems/throwable-clatter.js";
export const SEED_TIN = { name: "Seed-tin", price: 25, noiseTiles: 5 };
export function tossSeedTin(player, target, tools) {
  if (tools[0].count <= 0) return null;
  tools[0].count -= 1;
  return throwTin(player, target);
}
export function drawTin(ctx, tin) {
  const t = Math.min(1, tin.t / 0.45);
  const x = tin.fromX + (tin.x - tin.fromX) * t;
  const y = tin.fromY + (tin.y - tin.fromY) * t - Math.sin(t * Math.PI) * 42;
  ctx.fillStyle = "#c9c9c9";
  ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#555"; ctx.lineWidth = 2; ctx.stroke();
  if (tin.landed) {
    ctx.strokeStyle = "#ffe9b0";
    ctx.setLineDash([4, 5]);
    ctx.beginPath(); ctx.arc(tin.x, tin.y, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
}
