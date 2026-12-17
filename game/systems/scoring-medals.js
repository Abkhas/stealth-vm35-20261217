// Scoring: three medals a level — unseen, under par, every egg —
// and a letter grade for the night. Carrying pays more and risks
// the unseen medal; banking protects both.
export function medalsFor(run) {
  return {
    unseen: run.seenCount === 0,
    underPar: run.seconds <= run.par,
    everyEgg: run.eggs === run.eggsTotal,
  };
}
export function medalCount(medals) {
  return [medals.unseen, medals.underPar, medals.everyEgg].filter(Boolean).length;
}
export function gradeFor(run) {
  const m = medalCount(medalsFor(run));
  if (m === 3 && run.peak < 50) return "S";
  if (m >= 2) return "A";
  if (m === 1) return "B";
  return "C";
}
export function scoreLine(run) {
  return `UNSEEN GRADE ${gradeFor(run)} · peak ${Math.round(run.peak)}% · $${run.banked} banked`;
}
