// The aviary floor: quiet checker stone, room plates, brass
// perch rails overhead. Cover and cones carry the saturation;
// the floor stays calm so the safe band reads at a glance.
export function drawFloor(ctx, palette = {}) {
  const a = palette.a ?? "#2e2a24";
  const b = palette.b ?? "#38322a";
  for (let y = 42; y < 512; y += 47) {
    for (let x = 0; x < 736; x += 46) {
      ctx.fillStyle = ((x / 46 + y / 47) % 2 < 1) ? a : b;
      ctx.fillRect(x, y, 46, 47);
    }
  }
  ctx.strokeStyle = "rgba(244,201,93,0.35)";
  ctx.lineWidth = 3;
  for (const y of [150, 268, 386]) {
    ctx.beginPath(); ctx.moveTo(18, y); ctx.lineTo(718, y); ctx.stroke();
  }
}
export function drawRoomPlates(ctx, rooms) {
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  for (const room of rooms) {
    ctx.fillStyle = "rgba(23,16,8,0.82)";
    const w = ctx.measureText(room.name).width + 18;
    ctx.fillRect(room.x, 50, w, 24);
    ctx.fillStyle = "#ffe9b0";
    ctx.fillText(room.name, room.x + 9, 63);
  }
}
