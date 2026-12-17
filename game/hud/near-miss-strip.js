// Near-miss strip: the moment detection almost happened, with
// numbers — who nearly saw you, how wary the watch is, and when
// the shadow turns. Recovery is a shown state, not a silent pass.
export function drawNearMiss(ctx, text, kind = "near") {
  ctx.fillStyle = kind === "seen" ? "#8f130c" : "#4a1408";
  ctx.fillRect(0, 478, 736, 34);
  ctx.fillStyle = "#ffe9d6";
  ctx.font = "700 15.5px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 14, 496);
}
export function nearMissLine(keeper, alarm, turnsIn) {
  return `NEAR MISS — perch-shadow saved you · ${keeper} wary ${Math.round(alarm)}% · shadow turns in ${turnsIn.toFixed(1)} s`;
}
export function seenLine(sealedFor, coolLine) {
  return `SEEN — roost door sealed ${sealedFor.toFixed(0)} s · break sight, stay in shadow · ${coolLine}`;
}
