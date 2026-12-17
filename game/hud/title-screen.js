// Title screen: the giant name, a three-verb tagline, the
// night's rounds with par times, the hands that play it, and the
// footer counts — the campaign in one frame.
import { panel } from "./pills-and-panels.js";
import { ALL_ROUNDS } from "../levels/all-rounds.js";
import { parText, totalKeepers } from "../systems/rounds-campaign.js";
import { TOTAL_LEVELS, TOTAL_MEDALS } from "../systems/level-generator.js";
import { COVER_KINDS } from "../world/cover-kinds.js";
export function drawTitle(ctx, bot) {
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, "#101d24");
  g.addColorStop(1, "#241a10");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 640);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f4c95d";
  ctx.font = "700 74px Georgia, serif";
  ctx.fillText("THE CLOCKWORK", 512, 86);
  ctx.fillText("AVIARY", 512, 162);
  ctx.fillStyle = "#e8fff9";
  ctx.font = "italic 700 25px Georgia, serif";
  ctx.fillText("Steal the egg. Bank or carry. Leave unseen.", 512, 222);
  ctx.textAlign = "left";
  panel(ctx, 70, 258, 430, 272);
  ctx.fillStyle = "#241a10";
  ctx.font = "700 17px system-ui, sans-serif";
  ctx.fillText("THE NIGHT'S ROUNDS", 94, 286);
  ALL_ROUNDS.forEach((r, i) => {
    const y = 318 + i * 29;
    ctx.font = "700 16px system-ui, sans-serif";
    ctx.fillText(`${i + 1}. ${r.name}`, 94, y);
    ctx.font = "14px system-ui, sans-serif";
    ctx.fillStyle = "#6b543a";
    const right = `${r.keepers.length} keepers · par ${parText(r.par)}`;
    ctx.fillText(right, 476 - ctx.measureText(right).width, y);
    ctx.fillStyle = "#241a10";
  });
  panel(ctx, 532, 258, 422, 272, "#14262b");
  ctx.fillStyle = "#9fe8dd";
  ctx.font = "700 17px system-ui, sans-serif";
  ctx.fillText("THE HANDS", 556, 286);
  ctx.fillStyle = "#e8fff9";
  ctx.font = "16px system-ui, sans-serif";
  const hands = [
    "WASD / arrows — move the magpie",
    "Shift — sneak, softer steps",
    "E — take egg · pinch a lamp",
    "1 seed-tin −$25 · clatter draws eyes",
    "2 feather veil −$150 · unseen 6 s",
    "3 perch pick −$75 · open a cage",
    "Click — toss the tin where it rattles",
    "B — bank safe · or carry ×1.75",
  ];
  hands.forEach((line, i) => ctx.fillText(line, 556, 318 + i * 27));
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffe9b0";
  ctx.font = "700 16.5px system-ui, sans-serif";
  ctx.fillText(
    `7 rounds · ${totalKeepers()} keepers · ${TOTAL_LEVELS} levels · ${TOTAL_MEDALS.toLocaleString("en-US")} medals · ${COVER_KINDS.length} cover kinds · bot ${bot.unseen}/${bot.total} unseen · one way out: the roost door`,
    512, 574);
  ctx.font = "15px system-ui, sans-serif";
  ctx.fillStyle = "#c9b18a";
  ctx.fillText("Enter — begin the night · the perch-shadow turns every 12 s, and the forecast never lies", 512, 606);
  ctx.textAlign = "left";
}
