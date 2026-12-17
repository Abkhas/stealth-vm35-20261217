// The shadow band and its ghost: one broad dark band with a
// saturated edge is safe floor; the dashed outline is where the
// next band lands. The ghost never crosses a cone.
export function drawShadowBand(ctx, band) {
  ctx.save();
  ctx.strokeStyle = "#0d2f36";
  ctx.lineWidth = band.width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(band.x, band.y);
  ctx.lineTo(band.x2, band.y2);
  ctx.stroke();
  ctx.strokeStyle = "#19b8a6";
  ctx.lineWidth = 4;
  for (const side of [-1, 1]) {
    const dx = band.x2 - band.x;
    const dy = band.y2 - band.y;
    const len = Math.hypot(dx, dy);
    const nx = (-dy / len) * (band.width / 2) * side;
    const ny = (dx / len) * (band.width / 2) * side;
    ctx.beginPath();
    ctx.moveTo(band.x + nx, band.y + ny);
    ctx.lineTo(band.x2 + nx, band.y2 + ny);
    ctx.stroke();
  }
  ctx.restore();
}
export function drawGhostBand(ctx, band) {
  ctx.save();
  ctx.strokeStyle = "rgba(159,232,221,0.20)";
  ctx.lineWidth = band.width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(band.x, band.y);
  ctx.lineTo(band.x2, band.y2);
  ctx.stroke();
  ctx.strokeStyle = "#9fe8dd";
  ctx.lineWidth = 3.5;
  ctx.setLineDash([10, 8]);
  const dx = band.x2 - band.x;
  const dy = band.y2 - band.y;
  const len = Math.hypot(dx, dy);
  for (const side of [-1, 1]) {
    const nx = (-dy / len) * (band.width / 2) * side;
    const ny = (dx / len) * (band.width / 2) * side;
    ctx.beginPath();
    ctx.moveTo(band.x + nx, band.y + ny);
    ctx.lineTo(band.x2 + nx, band.y2 + ny);
    ctx.stroke();
  }
  ctx.restore();
}
