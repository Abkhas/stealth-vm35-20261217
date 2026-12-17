// Vision cones: solid saturated red fans with a clear apex at
// the keeper. A cone that has glimpsed you burns brighter and
// gains a white edge — the reaction is visible in a still shot.
import { conePolygon } from "../world/raycast-vision.js";
export function drawCone(ctx, keeper) {
  const pts = conePolygon(keeper);
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (const [x, y] of pts.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  const hot = keeper.suspicion >= 65;
  ctx.fillStyle = hot ? "rgba(255,38,20,0.88)" : "rgba(217,43,31,0.78)";
  ctx.fill();
  ctx.strokeStyle = hot ? "#ffffff" : "rgba(255,210,190,0.85)";
  ctx.lineWidth = hot ? 3 : 1.6;
  ctx.stroke();
}
export function drawPatrolRoute(ctx, keeper) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,233,176,0.75)";
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  keeper.route.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#ffe9b0";
  ctx.font = "700 11px system-ui, sans-serif";
  keeper.route.forEach(([x, y], i) => ctx.fillText(String(i + 1), x + 4, y - 4));
  ctx.restore();
}
