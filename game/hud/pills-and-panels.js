// Pills and panels: the shared drawing grammar — white pill,
// dark text, one fact per pill, nothing under thirteen pixels.
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function pill(ctx, x, y, text, opts = {}) {
  const size = opts.size ?? 14;
  ctx.font = `${opts.bold ? "700 " : ""}${size}px system-ui, sans-serif`;
  const w = ctx.measureText(text).width + 22;
  const h = size + 13;
  ctx.fillStyle = opts.bg ?? "#fff7e6";
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  if (opts.edge) { ctx.strokeStyle = opts.edge; ctx.lineWidth = 2; ctx.stroke(); }
  ctx.fillStyle = opts.fg ?? "#241a10";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + 11, y + h / 2 + 1);
  return { w, h };
}
export function panel(ctx, x, y, w, h, fill = "#fff7e6") {
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
}
export function meterBar(ctx, x, y, w, h, percent, colour) {
  ctx.fillStyle = "#3a2c1c";
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = colour;
  const fw = Math.max(h, (w * Math.min(100, percent)) / 100);
  roundRect(ctx, x, y, fw, h, h / 2);
  ctx.fill();
}
