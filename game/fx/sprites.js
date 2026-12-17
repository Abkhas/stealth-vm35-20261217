// Sprites drawn as bold shapes: keepers in distinct uniforms with
// lanterns, the magpie with a brass key crest, cover as labelled
// blocks. Guards, cones, and the shadow are the saturated shapes.
import { roundRect } from "../hud/pills-and-panels.js";
export function drawKeeper(ctx, k, scale = 1) {
  ctx.save();
  ctx.translate(k.x, k.y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath(); ctx.ellipse(0, 26, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = k.colour;
  roundRect(ctx, -15, -8, 30, 36, 9); ctx.fill();
  ctx.fillStyle = "#f2c99a";
  ctx.beginPath(); ctx.arc(0, -20, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = k.hat ?? "#241a10";
  roundRect(ctx, -16, -36, 32, 10, 4); ctx.fill();
  ctx.fillRect(-10, -46, 20, 12);
  const lx = Math.cos(k.angle) * 24;
  const ly = Math.sin(k.angle) * 24;
  ctx.fillStyle = "#ffd76a";
  ctx.beginPath(); ctx.arc(lx, ly, 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#7a4a21"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.restore();
}
export function drawMagpie(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.beginPath(); ctx.ellipse(0, 20, 30, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#17202e";
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 21, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#eef4f2";
  ctx.beginPath(); ctx.ellipse(4, 5, 24, 13, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#19b8a6";
  ctx.beginPath(); ctx.ellipse(-8, -4, 20, 10, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#17202e";
  ctx.beginPath(); ctx.arc(30, -14, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f4c95d";
  ctx.beginPath();
  ctx.moveTo(42, -16); ctx.lineTo(58, -10); ctx.lineTo(42, -6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath(); ctx.arc(34, -17, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#17202e"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-30, 6); ctx.lineTo(-56, 20); ctx.stroke();
  ctx.restore();
}
export function drawCover(ctx, c) {
  ctx.fillStyle = c.tall ? "#5d4020" : "#77603c";
  roundRect(ctx, c.x, c.y, c.w, c.h, 7);
  ctx.fill();
  ctx.strokeStyle = "#2c1e0e"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = "rgba(255,233,176,0.24)";
  ctx.fillRect(c.x + 6, c.y + 6, c.w - 12, 9);
  if (c.label) {
    ctx.fillStyle = "#ffe9b0";
    ctx.font = "700 12px system-ui, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(c.label, c.x + 8, c.y + c.h - 12);
  }
}
