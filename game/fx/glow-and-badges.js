// Glow and badges: the steal object glows like an objective, the
// exit badge is bright green, and state badges name the moment.
import { roundRect } from "../hud/pills-and-panels.js";
export function drawGildedEgg(ctx, egg) {
  const g = ctx.createRadialGradient(egg.x, egg.y, 4, egg.x, egg.y, 58);
  g.addColorStop(0, "rgba(255,215,106,0.95)");
  g.addColorStop(1, "rgba(255,215,106,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(egg.x, egg.y, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#8a5a2b";
  roundRect(ctx, egg.x - 30, egg.y + 22, 60, 14, 5); ctx.fill();
  ctx.fillStyle = "#ffd76a";
  ctx.beginPath(); ctx.ellipse(egg.x, egg.y, 25, 33, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#b5762a"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#fff3cf";
  ctx.beginPath(); ctx.ellipse(egg.x - 8, egg.y - 12, 8, 13, -0.4, 0, Math.PI * 2); ctx.fill();
}
export function drawExit(ctx, door, sealedFor = 0) {
  ctx.fillStyle = sealedFor > 0 ? "#8f130c" : "#1fae54";
  roundRect(ctx, door.x, door.y, door.w, door.h, 9);
  ctx.fill();
  ctx.strokeStyle = "#eaffef"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 ${sealedFor > 0 ? 16 : 21}px system-ui, sans-serif`;
  ctx.textBaseline = "middle";
  const label = sealedFor > 0 ? `SEALED ${sealedFor.toFixed(0)}s` : "EXIT →";
  ctx.fillText(label, door.x + (door.w - ctx.measureText(label).width) / 2, door.y + 20);
  ctx.font = "700 12px system-ui, sans-serif";
  const sub = door.name;
  ctx.fillText(sub, door.x + (door.w - ctx.measureText(sub).width) / 2, door.y + 39);
}
export function drawSpeech(ctx, x, y, text) {
  if (!text) return;
  ctx.font = "700 13.5px system-ui, sans-serif";
  const w = ctx.measureText(text).width + 20;
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, x, y, w, 27, 13);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 27); ctx.lineTo(x + 30, y + 38); ctx.lineTo(x + 40, y + 27);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#241a10";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + 10, y + 14);
}
