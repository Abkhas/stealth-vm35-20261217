// Verify every printed number from the generated data itself:
// levels, medals, cover kinds, keepers, bank-vs-carry maths, and
// the patience bot's unseen proof over all 384 levels.
import { AVIARIES, SHADOW_TURNS, TOTAL_LEVELS, TOTAL_MEDALS, allLevels } from "../game/systems/level-generator.js";
import { COVER_KINDS } from "../game/world/cover-kinds.js";
import { ROUNDS, totalKeepers } from "../game/systems/rounds-campaign.js";
import { botProof } from "../game/systems/bot-solver.js";
import { bankValue, carryValue, bankOrCarryLine } from "../game/systems/bank-vs-carry.js";
import { forecastAt } from "../game/world/shadow-forecast.js";
import { coolForecast } from "../game/systems/detection.js";

const levels = allLevels();
const bot = botProof();
const kindsUsed = new Set(levels.flatMap((l) => l.cover.map((c) => c.kind)));
const eggTotal = levels.reduce((s, l) => s + l.eggValue, 0);
console.log(`${AVIARIES} aviaries x ${SHADOW_TURNS} shadow turns = ${TOTAL_LEVELS} levels`);
console.log(`${TOTAL_MEDALS} medals · ${COVER_KINDS.length} cover kinds (${kindsUsed.size} generated)`);
console.log(`${ROUNDS.length} rounds · ${totalKeepers()} keepers · $${eggTotal.toLocaleString("en-US")} in gilded eggs`);
console.log(`bot ${bot.unseen}/${bot.total} unseen · worst peak ${bot.worstPeak}%`);
console.log(bankOrCarryLine(620));
console.log(`bank $${bankValue(620)} safe · carry $${carryValue(620)} at alarm +12%`);
console.log(`forecast at 8.8s: turns in ${forecastAt(8.8).turnsIn.toFixed(1)}s`);
console.log(coolForecast(76));
if (TOTAL_LEVELS !== 384 || TOTAL_MEDALS !== 1152) process.exit(1);
if (bot.unseen !== bot.total) process.exit(1);
if (carryValue(620) !== 1085) process.exit(1);
console.log("verify OK");
