// Waiting is priced: every second in the shadow is safe, and
// every second the par pace slips and a keeper resets. There is
// no free move in the aviary, including standing still.
export function waitCost(seconds, parLeft) {
  return {
    toll: Math.round(seconds * 6),
    parSlip: Math.max(0, -parLeft),
    keeperResets: seconds >= 6,
  };
}
export function nextMoveTriple(s) {
  return [
    `1 CROSS NOW — shadow holds ${s.turnsIn.toFixed(1)} s · seen +0% · bank $${s.eggValue}`,
    `2 WAIT — next shadow in ${s.turnsIn.toFixed(1)} s · toll −$${s.waitToll} · ${s.keeper} resets`,
    `3 TOSS SEED-TIN — clatter draws ${s.keeper} · −$25 · noise 5 tiles`,
  ];
}
