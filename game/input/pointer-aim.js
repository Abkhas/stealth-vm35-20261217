// Pointer aim: click a floor point to toss the seed-tin there.
// The aim ring shows the clatter radius before you commit.
export function makePointer(canvas, onToss) {
  const pointer = { x: 0, y: 0, inside: false };
  if (canvas) {
    canvas.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * canvas.width;
      pointer.y = ((e.clientY - r.top) / r.height) * canvas.height;
      pointer.inside = true;
    });
    canvas.addEventListener("click", () => onToss({ x: pointer.x, y: pointer.y }));
  }
  return pointer;
}
export function drawAim(ctx, pointer) {
  if (!pointer.inside) return;
  ctx.strokeStyle = "rgba(255,233,176,0.9)";
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
}
