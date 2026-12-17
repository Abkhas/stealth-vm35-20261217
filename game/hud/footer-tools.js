// Footer: three priced tool slots, the controls strip, and the
// active tool's one-sentence job — priced decisions at the bottom
// of every gameplay shot.
import { roundRect } from "./pills-and-panels.js";
import { toolSlotLine } from "../systems/priced-tools.js";
export function drawFooter(ctx, tools, activeIndex, controlsLine) {
  ctx.fillStyle = "#171008";
  ctx.fillRect(0, 540, 1024, 100);
  tools.forEach((tool, i) => {
    const x = 14 + i * 196;
    ctx.fillStyle = i === activeIndex ? "#f4c95d" : "#2c1e0e";
    roundRect(ctx, x, 550, 186, 44, 9);
    ctx.fill();
    ctx.fillStyle = i === activeIndex ? "#241a10" : "#ffe9b0";
    ctx.font = "700 16px system-ui, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(toolSlotLine(tool), x + 12, 572);
  });
  ctx.fillStyle = "#ffe9b0";
  ctx.font = "700 15px system-ui, sans-serif";
  ctx.fillText(tools[activeIndex].verb, 620, 562);
  ctx.fillStyle = "#c9b18a";
  ctx.font = "13.5px system-ui, sans-serif";
  ctx.fillText("B bank safe · carry ×1.75, alarm +12%", 620, 584);
  ctx.fillStyle = "#e8dcc2";
  ctx.font = "13.5px system-ui, sans-serif";
  ctx.fillText(controlsLine, 14, 618);
}
export const CONTROLS_LINE =
  "WASD move · Shift sneak · E take / pinch lamp · 1–3 tools · click toss tin · B bank · P pause · R retry";
