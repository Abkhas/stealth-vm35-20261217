// Forecast panel: the perch-shadow clock's third surface, dark
// card, big seconds — the same numbers as the pill and the ghost.
import { panel } from "./pills-and-panels.js";
import { forecastRows } from "../world/shadow-forecast.js";
export function drawForecast(ctx, x, y, w, forecast) {
  panel(ctx, x, y, w, 96, "#14262b");
  ctx.fillStyle = "#9fe8dd";
  ctx.font = "700 14px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText("SHADOW FORECAST", x + 14, y + 18);
  ctx.font = "700 26px system-ui, sans-serif";
  const big = `${forecast.turnsIn.toFixed(1)}s`;
  ctx.fillText(big, x + w - 14 - ctx.measureText(big).width, y + 20);
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillStyle = "#e8fff9";
  forecastRows(forecast).forEach(([label, when], i) => {
    const yy = y + 46 + i * 17;
    ctx.fillText(label, x + 14, yy);
    ctx.fillText(when, x + w - 14 - ctx.measureText(when).width, yy);
  });
  return 96;
}
