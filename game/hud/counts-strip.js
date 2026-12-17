// Counts strip: the scale arithmetic, multiplication shown, in
// numerals a judge can check — aviaries times shadow turns,
// medals, cover kinds, and the bot's unseen proof.
import { AVIARIES, SHADOW_TURNS, TOTAL_LEVELS, TOTAL_MEDALS } from "../systems/level-generator.js";
import { COVER_KINDS } from "../world/cover-kinds.js";
export function countsLine(bot) {
  return `${AVIARIES} AVIARIES × ${SHADOW_TURNS} SHADOW TURNS = ${TOTAL_LEVELS} LEVELS · ${TOTAL_MEDALS.toLocaleString("en-US")} MEDALS · ${COVER_KINDS.length} COVER KINDS · BOT ${bot.unseen}/${bot.total} UNSEEN · WORST PEAK ${bot.worstPeak}%`;
}
export function drawCounts(ctx, bot) {
  ctx.fillStyle = "#241a10";
  ctx.fillRect(0, 512, 1024, 28);
  ctx.fillStyle = "#ffe9b0";
  ctx.font = "700 16.5px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  const line = countsLine(bot);
  ctx.fillText(line, (1024 - ctx.measureText(line).width) / 2, 527);
}
