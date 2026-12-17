// THE CLOCKWORK AVIARY — a top-down stealth game in a night
// aviary on its own engine. Steal the gilded egg, bank it safe or
// carry it for more, and leave by the roost door unseen. The
// perch-shadow turns every twelve seconds; its forecast is printed
// in the scene, as a dashed ghost, and in the rail. Keepers learn
// the crossings you teach them.
import { drawHeader } from "./hud/header-band.js";
import { pill, panel, meterBar } from "./hud/pills-and-panels.js";
import { drawStatePanel, drawMeters } from "./hud/right-rail.js";
import { drawRoster } from "./hud/keeper-roster.js";
import { drawForecast } from "./hud/forecast-panel.js";
import { drawLegend } from "./hud/legend-panel.js";
import { drawRounds } from "./hud/rounds-checklist.js";
import { drawOnSite } from "./hud/on-site-panel.js";
import { drawNextMove } from "./hud/next-move-panel.js";
import { drawFooter, CONTROLS_LINE } from "./hud/footer-tools.js";
import { drawCounts } from "./hud/counts-strip.js";
import { drawNearMiss, nearMissLine, seenLine } from "./hud/near-miss-strip.js";
import { drawTitle } from "./hud/title-screen.js";
import { drawFloor, drawRoomPlates } from "./world/aviary-floor.js";
import { drawShadowBand, drawGhostBand } from "./fx/shadow-band.js";
import { drawCone, drawPatrolRoute } from "./fx/vision-cones.js";
import { drawKeeper, drawMagpie, drawCover } from "./fx/sprites.js";
import { drawGildedEgg, drawExit, drawSpeech } from "./fx/glow-and-badges.js";
import { makeKeeper, tickKeeper } from "./actors/keeper-patrol.js";
import { makeMagpie, moveMagpie } from "./actors/player-magpie.js";
import { makeBrassBirds, nearestKeeperCue } from "./actors/brass-birds.js";
import { forecastAt } from "./world/shadow-forecast.js";
import { inPerchShadow } from "./world/perch-shadow.js";
import { lightAt } from "./world/light-map.js";
import { mistAt } from "./world/mist-masking.js";
import { cartAt, cartShadow } from "./world/moving-perch-cart.js";
import { roomsForRound, EXIT_DOOR, atExit } from "./world/rooms-and-doors.js";
import { makeLamp, pinchLamp, tickLamps, litLamps } from "./world/lamps-to-pinch.js";
import { tickDetection, coolForecast } from "./systems/detection.js";
import { makeAlarm, raiseSeen, tickAlarm } from "./systems/alarm-and-recovery.js";
import { bankOrCarryLine, settleCarry, carryValue } from "./systems/bank-vs-carry.js";
import { makeLoot, lootLine } from "./systems/loot-eggs.js";
import { TOOLS, useTool } from "./systems/priced-tools.js";
import { tickTin, keeperDrawnTo } from "./systems/throwable-clatter.js";
import { noiseNow, footfallMeter } from "./systems/noise-and-footfall.js";
import { onSiteRows } from "./systems/on-site-timers.js";
import { nextMoveTriple } from "./systems/wait-is-priced.js";
import { botProof } from "./systems/bot-solver.js";
import { learnFromRound } from "./actors/keeper-memory.js";
import { speechFor } from "./actors/keeper-speech.js";
import { tossSeedTin, drawTin } from "./items/seed-tin.js";
import { wearVeil, veiled } from "./items/feather-veil.js";
import { drawChime } from "./items/chime-bell.js";
import { makeKeys, moveVector } from "./input/keyboard.js";
import { makePointer, drawAim } from "./input/pointer-aim.js";
import { sounds } from "./fx/synthesized-audio.js";
import { loadSave, storeSave } from "./systems/save-progress.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const BOT = botProof();
const RAIL_X = 744;
const RAIL_W = 266;
const PLAY = { x: 0, y: 42, w: 736, h: 470 };

function keeper(name, x, y, angle, suspicion, state, colour, hat, route, extra = {}) {
  const k = makeKeeper(name, route, { suspicion, state, colour });
  k.x = x; k.y = y; k.angle = angle; k.hat = hat;
  Object.assign(k, extra);
  return k;
}

function coverSet(list) {
  return list.map(([x, y, w, h, label, tall]) => ({ x, y, w, h, label, tall: !!tall }));
}

function sceneCover() {
  return {
    roundNo: 4, roundName: "The Brass Perches", par: "1:40", timer: "0:42.8",
    objectiveSmall: "steal the gilded egg · bank or carry · out unseen",
    objectiveChip: "1 Steal the $620 egg · 2 Out the roost door",
    headline: bankOrCarryLine(620),
    alarm: 20, dollars: 1180, elapsed: 8.8, turn: 0,
    band: { x: 64, y: 486, x2: 452, y2: 104, width: 140 },
    ghost: { x: 430, y: 452, x2: 692, y2: 452, width: 54 },
    ghostLabelAt: [452, 402],
    ghostLabel: "NEXT SHADOW → in 3.2 s",
    player: { x: 252, y: 318, hidden: true, carrying: 0 },
    egg: { x: 540, y: 202, value: 620 },
    exitSealed: 0,
    stateWord: "HUNTING ?", stateBg: "#fff3cf", stateFg: "#7a2d08",
    stateCause: "ORLO nearly saw you. Perch-shadow saved you.",
    recoveryLine: coolForecast(76),
    light: "IN PERCH-SHADOW", footfall: "CLATTER on gravel", footfallPct: 72,
    lootEggs: "EGGS 3/5 · CHIME 0/1 · carried $0",
    strip: nearMissLine("ORLO", 76, 3.2), stripKind: "near",
    audio: "ORLO's keys jingle east · heard, not seen",
    keepers: [
      keeper("ORLO", 452, 286, 2.92, 45, "SEARCHING", "#8f2d1f", "#241a10",
        [[452, 286], [540, 340], [450, 400], [360, 330]], { remembers: true, speech: "Who's by the perches?", labelAt: [392, 196], speechAt: [330, 158], range: 128 }),
      keeper("MIRA", 128, 196, 0.32, 23, "LOSING INTEREST", "#24506e", "#f4c95d",
        [[128, 196], [280, 170], [320, 260], [170, 280]], { labelAt: [152, 140] }),
      keeper("TAMSIN", 668, 358, -2.35, 12, "ON ROUNDS", "#3d6e35", "#241a10",
        [[668, 358], [580, 358], [560, 300], [650, 300]], { labelAt: [556, 318], range: 128 }),
      keeper("BECK", 322, 448, -2.35, 0, "ON ROUNDS", "#6e3d8a", "#f4c95d",
        [[322, 448], [220, 448], [200, 380], [310, 380]], { scale: 1.18, timerNote: "dozes · wakes 0.8 s" }),
    ],
    cover: coverSet([
      [64, 252, 96, 62, "seed silo", 1], [462, 348, 118, 52, "fern screen", 0],
      [250, 122, 128, 48, "brass perch", 1], [612, 282, 100, 52, "egg crate", 0],
      [56, 360, 92, 54, "glass cage", 1], [638, 186, 78, 46, "rain barrel", 0],
    ]),
    smallEggs: [[196, 300], [392, 416], [664, 250]],
    rail: "cover",
  };
}

function sceneSeen() {
  const s = sceneCover();
  s.roundNo = 5; s.roundName = "The Egg Vault"; s.par = "1:50"; s.timer = "0:06.0";
  s.objectiveSmall = "seen carrying the vault egg · break sight to recover";
  s.objectiveChip = "1 Drop or keep the $760 egg · 2 Reach shadow";
  s.headline = "SEEN — drop the $760 egg, or hide and keep $1,330";
  s.alarm = 68; s.dollars = 1180; s.elapsed = 6.6;
  s.band = { x: 150, y: 492, x2: 540, y2: 112, width: 136 };
  s.ghost = { x: 430, y: 452, x2: 692, y2: 452, width: 54 };
  s.ghostLabel = "NEXT SHADOW → in 5.4 s";
  s.player = { x: 330, y: 330, hidden: true, carrying: 760 };
  s.egg = { x: 540, y: 202, value: 760 }; s.eggTaken = true;
  s.exitSealed = 8;
  s.stateWord = "SEEN !"; s.stateBg = "#8f130c"; s.stateFg = "#ffffff";
  s.stateCause = "MIRA saw you lift the egg. Recover — do not run.";
  s.recoveryLine = coolForecast(100);
  s.light = "IN PERCH-SHADOW"; s.footfall = "MUFFLED in shadow";
  s.footfallPct = 34;
  s.lootEggs = "EGGS 4/5 · CHIME 1/1 · carried $760";
  s.strip = seenLine(8, coolForecast(100));
  s.stripKind = "seen";
  s.audio = "MIRA's boots ring on grating · heard, not seen";
  s.keepers = [
    keeper("MIRA", 452, 286, 2.92, 100, "SEEN", "#24506e", "#f4c95d",
      [[452, 286], [540, 340], [450, 400]], { speech: "There — by the perches!", labelAt: [410, 196], speechAt: [330, 158], range: 128 }),
    keeper("ORLO", 150, 210, 0.8, 82, "HUNTING", "#8f2d1f", "#241a10",
      [[150, 210], [300, 180], [320, 270]], { remembers: true, labelAt: [168, 146] }),
    keeper("WREN", 668, 358, -2.35, 54, "SEARCHING", "#3d6e35", "#241a10",
      [[668, 358], [580, 358], [560, 300]], { labelAt: [556, 318], range: 128 }),
    keeper("BECK", 300, 452, -2.2, 31, "SEARCHING", "#6e3d8a", "#f4c95d",
      [[300, 452], [210, 452], [205, 382]], { scale: 1.18, labelAt: [236, 406] }),
  ];
  return s;
}

function sceneMist() {
  const s = sceneCover();
  s.roundNo = 2; s.roundName = "The Mist Cages"; s.par = "1:25"; s.timer = "0:31.4";
  s.objectiveSmall = "ride the perch cart's cover · mist masks your steps";
  s.objectiveChip = "1 Steal the $490 egg · 2 Out the roost door";
  s.headline = "CROSS BEHIND THE CART — mist MASKS 1.5 s, or wait toll −$36";
  s.alarm = 12; s.dollars = 640; s.elapsed = 4.5;
  s.band = { x: 300, y: 492, x2: 676, y2: 138, width: 126 };
  s.ghost = { x: 56, y: 452, x2: 300, y2: 452, width: 54 }; s.ghostLabelAt = [48, 392];
  s.ghostLabel = "NEXT SHADOW → in 7.5 s";
  s.player = { x: 372, y: 382, hidden: true, carrying: 0 };
  s.egg = { x: 540, y: 202, value: 490 };
  s.stateWord = "UNHEARD"; s.stateBg = "#dff5ec"; s.stateFg = "#0d4a32";
  s.stateCause = "Mist is hissing; the cart rolls your cover east.";
  s.recoveryLine = "mist MASKS 1.5s · cart turns 4.0 s";
  s.light = "HALF-LIT · mist"; s.footfall = "SOFT — mist-masked"; s.footfallPct = 18;
  s.lootEggs = "EGGS 2/5 · CHIME 0/1 · carried $0";
  s.strip = "MASKED — mist beat covers your steps · cart shadow is cover · shadow turns in 7.5 s";
  s.audio = "brass birds tick west · heard, not seen";
  s.cart = true;
  s.keepers = [
    keeper("TAMSIN", 178, 226, 0.25, 18, "LOSING INTEREST", "#3d6e35", "#241a10",
      [[178, 226], [320, 200], [330, 290]], { labelAt: [202, 168], range: 132 }),
    keeper("ORLO", 596, 322, 3.05, 36, "SEARCHING", "#8f2d1f", "#241a10",
      [[596, 322], [660, 322], [660, 410]], { remembers: true, speech: "Steps in the mist?", labelAt: [470, 252], speechAt: [452, 206], range: 146 }),
    keeper("WREN", 668, 414, -1.9, 8, "ON ROUNDS", "#24506e", "#f4c95d",
      [[668, 414], [580, 414], [566, 360]], { labelAt: [562, 374], range: 118 }),
    keeper("BECK", 196, 440, -0.7, 0, "ON ROUNDS", "#6e3d8a", "#f4c95d",
      [[196, 440], [280, 440], [280, 392]], { scale: 1.18, timerNote: "looks away 1.4 s", labelAt: [216, 448] }),
  ];
  s.cover = coverSet([
    [84, 300, 104, 60, "glass cage", 1], [520, 120, 0, 0, "", 0],
    [96, 128, 110, 52, "water trough", 0], [586, 404, 104, 56, "egg crate", 0],
    [250, 140, 118, 50, "fern screen", 0],
  ]).filter((c) => c.w > 0);
  s.rail = "mist";
  return s;
}

const birds = makeBrassBirds();
function drawScene(s, live = null) {
  ctx.fillStyle = "#171008";
  ctx.fillRect(0, 0, 1024, 640);
  drawFloor(ctx, s.cart ? { a: "#26333a", b: "#2f3f47" } : {});
  // lamp pools
  for (const lamp of [{ x: 150, y: 160 }, { x: 540, y: 150 }, { x: 380, y: 400 }]) {
    const g = ctx.createRadialGradient(lamp.x, lamp.y, 8, lamp.x, lamp.y, 125);
    g.addColorStop(0, "rgba(255,196,86,0.34)");
    g.addColorStop(1, "rgba(255,196,86,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(lamp.x, lamp.y, 125, 0, Math.PI * 2); ctx.fill();
  }
  drawGhostBand(ctx, s.ghost);
  drawShadowBand(ctx, s.band);
  if (s.cart) {
    const cart = { ...cartAt(3.2), x: 296, y: 292 };
    const sh = cartShadow(cart);
    ctx.fillStyle = "rgba(13,47,54,0.75)";
    ctx.fillRect(sh.x, sh.y, sh.w, sh.h);
    drawCover(ctx, { ...cart, label: "moving perch cart" });
    pill(ctx, cart.x - 74, cart.y + 68, "CART → EAST · 4.0 s", { size: 13, bold: true, bg: "#14262b", fg: "#9fe8dd" });
    // mist veils
    ctx.fillStyle = "rgba(220,245,245,0.20)";
    for (const [x, y, w] of [[40, 250, 300], [330, 180, 330], [120, 400, 380]]) {
      ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, 34, 0, 0, Math.PI * 2); ctx.fill();
    }
    pill(ctx, 430, 96, "MIST MASKS 1.5 s", { size: 15, bold: true, bg: "#e8fff9", fg: "#0d4a32" });
  }
  for (const c of s.cover) drawCover(ctx, c);
  for (const k of s.keepers) drawPatrolRoute(ctx, k);
  for (const k of s.keepers) drawCone(ctx, k);
  // brass birds on rails
  ctx.fillStyle = "#f4c95d";
  for (const b of birds) {
    ctx.beginPath(); ctx.arc(b.x, b.y, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(b.x - 2, b.y - 13, 4, 8);
  }
  drawChime(ctx, { x: 676, y: 300 });
  for (const [x, y] of s.smallEggs) {
    ctx.fillStyle = "#ffd76a";
    ctx.beginPath(); ctx.ellipse(x, y, 11, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#b5762a"; ctx.lineWidth = 2; ctx.stroke();
  }
  if (!s.eggTaken) {
    drawGildedEgg(ctx, s.egg);
    pill(ctx, s.egg.x - 72, s.egg.y - 80, `STEAL $${s.egg.value} EGG`,
      { size: 14, bold: true, bg: "#ffd76a", fg: "#241a10" });
  } else {
    pill(ctx, s.egg.x - 92, s.egg.y - 60, `CARRIED $${s.egg.value} — keep or drop`,
      { size: 14, bold: true, bg: "#ffd76a", fg: "#241a10" });
  }
  drawExit(ctx, EXIT_DOOR, s.exitSealed);
  const p = live ? live.player : s.player;
  drawMagpie(ctx, p);
  pill(ctx, p.x - 118, p.y + 34,
    p.hidden ? "YOU · in perch-shadow = HIDDEN" : "YOU · EXPOSED",
    { size: 14, bold: true, bg: p.hidden ? "#0d4a32" : "#8f130c", fg: "#ffffff" });
  for (const k of s.keepers) {
    drawKeeper(ctx, k, k.scale ?? 1);
    const label = k.timerNote
      ? `${k.name} ${k.timerNote}`
      : `? ${Math.round(k.suspicion)}% ${k.name}${k.remembers ? " · remembers" : ""}`;
    const [lx, ly] = k.labelAt ?? [Math.max(8, Math.min(560, k.x - 52)), k.y - 74];
    pill(ctx, lx, ly, label, { size: 13.5, bold: true });
    if (k.speech) {
      const [sx, sy] = k.speechAt ?? [Math.min(470, k.x + 26), k.y - 118];
      drawSpeech(ctx, sx, sy, k.speech);
    }
  }
  if (live?.tin) drawTin(ctx, live.tin);
  if (live) drawAim(ctx, live.pointer);
  // headline decision pill
  pill(ctx, 14, 50, s.headline, { size: 18.5, bold: true, bg: "#fff7e6", fg: "#241a10", edge: "#f4c95d" });
  const forecast = forecastAt(s.elapsed);
  pill(ctx, 14, 96, `SHADOW TURNS IN ${forecast.turnsIn.toFixed(1)} s`,
    { size: 15, bold: true, bg: "#d92b1f", fg: "#ffffff" });
  pill(ctx, s.ghostLabelAt[0], s.ghostLabelAt[1], s.ghostLabel,
    { size: 13.5, bold: true, bg: "#14262b", fg: "#9fe8dd" });
  pill(ctx, 14, 438, s.audio, { size: 13 });
  drawNearMiss(ctx, s.strip, s.stripKind);
  drawRail(s, forecast);
  drawHeader(ctx, s);
  drawCounts(ctx, BOT);
  drawFooter(ctx, TOOLS, live ? live.activeTool : 0, CONTROLS_LINE);
}

function drawRail(s, forecast) {
  ctx.fillStyle = "#241a10";
  ctx.fillRect(736, 42, 288, 470);
  let y = 50;
  drawStatePanel(ctx, RAIL_X, y, RAIL_W, s);
  y += 112;
  if (s.rail !== "mist") {
    drawMeters(ctx, RAIL_X, y, RAIL_W, {
      light: s.light, footfall: s.footfall,
      footfallPct: s.footfallPct, lootLine: s.lootEggs,
    });
    y += 94;
  }
  if (s.rail === "mist") {
    y += drawRounds(ctx, RAIL_X, y, RAIL_W, 1, 1) + 8;
    drawOnSite(ctx, RAIL_X, y, RAIL_W, onSiteRows(s.elapsed, []));
  } else {
    drawForecast(ctx, RAIL_X, y, RAIL_W, forecast);
    y += 104;
    drawRoster(ctx, RAIL_X, y, RAIL_W, s.keepers);
  }
}

// ---- live game ----
const save = loadSave(typeof localStorage !== "undefined" ? localStorage : null);
const live = {
  scene: sceneCover(),
  player: makeMagpie(252, 318),
  alarm: makeAlarm(),
  loot: makeLoot(3),
  lamps: [makeLamp(150, 160, "west lamp"), makeLamp(540, 150, "east lamp")],
  keys: makeKeys(),
  activeTool: 0,
  tin: null,
  veilFor: 0,
  elapsed: 8.8,
  started: false,
  paused: false,
  banked: 1180,
  pointer: { x: 0, y: 0, inside: false },
};
live.pointer = makePointer(canvas, (target) => {
  if (!live.started) return;
  const tin = tossSeedTin(live.player, target, TOOLS);
  if (tin) { live.tin = tin; sounds.clatter(); }
});
window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key === "enter") live.started = true;
  if (key === "p") live.paused = !live.paused;
  if (key === "r") location.reload();
  if (["1", "2", "3"].includes(key)) live.activeTool = Number(key) - 1;
  if (key === "2" && live.started && wearVeil(live, TOOLS)) sounds.hush();
  if (key === "e" && live.started) {
    const egg = live.scene.egg;
    if (Math.hypot(live.player.x - egg.x, live.player.y - egg.y) < 70 && !live.player.carrying) {
      live.player.carrying = egg.value;
      live.scene.strip = `CARRYING $${egg.value} — bank safe with B, or carry out ×1.75 = $${carryValue(egg.value)}`;
    } else {
      const lamp = live.lamps.find((l) => Math.hypot(live.player.x - l.x, live.player.y - l.y) < 80);
      if (lamp && pinchLamp(lamp)) sounds.hush();
    }
  }
  if (key === "b" && live.started && live.player.carrying) {
    live.banked += live.player.carrying;
    live.scene.strip = `BANKED $${live.player.carrying} SAFE — the keepers never knew`;
    live.player.carrying = 0;
    sounds.bank();
  }
});

let last = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const shot = new URLSearchParams(location.search).get("shot");
  if (shot === "1") { drawScene(sceneCover()); return; }
  if (shot === "2") { drawScene(sceneSeen()); return; }
  if (shot === "3") { drawScene(sceneMist()); return; }
  if (shot === "4") { drawTitle(ctx, BOT); return; }
  if (!live.started) { drawTitle(ctx, BOT); requestAnimationFrame(tick); return; }
  if (!live.paused) {
    live.elapsed += dt;
    const s = live.scene;
    s.elapsed = live.elapsed;
    const forecast = forecastAt(live.elapsed);
    s.band = forecast.band;
    const { dx, dy, sneaking } = moveVector(live.keys);
    const moving = moveMagpie(live.player, dx, dy, dt, sneaking, PLAY);
    live.player.hidden = inPerchShadow(s.band, live.player.x, live.player.y) || veiled(live);
    if (live.veilFor > 0) live.veilFor -= dt;
    const mist = mistAt(live.elapsed);
    const noise = noiseNow(live.player, moving, sneaking, mist);
    const light = lightAt(s.band, live.player.x, live.player.y, litLamps(live.lamps));
    for (const k of s.keepers) tickKeeper(k, dt);
    const { peak, cause } = tickDetection(s.keepers, live.player, s.cover, light, noise.level, dt);
    live.player.seenPeak = Math.max(live.player.seenPeak, peak);
    if (peak >= 100 && live.alarm.sealedFor <= 0) {
      raiseSeen(live.alarm);
      sounds.seen();
      if (live.player.carrying) {
        const settled = settleCarry(live.player, live.alarm, true);
        s.strip = `SEEN — dropped $${settled.dropped} · break sight, stay in shadow · ${coolForecast(100)}`;
      }
      learnFromRound(s.keepers);
    }
    tickAlarm(live.alarm, dt, live.player.hidden);
    tickLamps(live.lamps, dt);
    if (live.tin && !tickTin(live.tin, dt)) live.tin = null;
    if (live.tin?.landed && !live.tin.drawn) {
      keeperDrawnTo(s.keepers, live.tin);
      live.tin.drawn = true;
    }
    s.alarm = live.alarm.percent;
    s.exitSealed = live.alarm.sealedFor;
    s.dollars = live.banked;
    s.light = light.state;
    s.footfall = `${noise.word} on ${noise.surface}`;
    s.footfallPct = footfallMeter(noise.level);
    s.lootEggs = `${lootLine(live.loot)} · carried $${live.player.carrying}`;
    s.audio = nearestKeeperCue(s.keepers, live.player);
    for (const k of s.keepers) k.speech = speechFor(k, cause);
    if (atExit(live.player) && live.alarm.sealedFor <= 0) {
      if (live.player.carrying) {
        const settled = settleCarry(live.player, live.alarm, false);
        live.banked += settled.kept;
        s.strip = `OUT UNSEEN — carried $${settled.kept} · alarm +12% · grade S pace`;
      } else {
        s.strip = "OUT UNSEEN — banked safe, the roost door closes behind you";
      }
      save.banked = live.banked;
      storeSave(typeof localStorage !== "undefined" ? localStorage : null, save);
      live.started = false;
    }
    drawScene(s, live);
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
