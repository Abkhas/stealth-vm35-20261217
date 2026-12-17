// Alarm and recovery: being seen seals the roost door for eight
// seconds and raises the alarm — it never ends the round. Break
// the sight line, stay in shadow, and the alarm drains back down.
export function makeAlarm() {
  return { percent: 20, sealedFor: 0, seenCount: 0 };
}
export function raiseSeen(alarm) {
  alarm.percent = Math.min(100, alarm.percent + 34);
  alarm.sealedFor = 8;
  alarm.seenCount += 1;
  return alarm;
}
export function tickAlarm(alarm, dt, hidden) {
  if (alarm.sealedFor > 0) alarm.sealedFor = Math.max(0, alarm.sealedFor - dt);
  if (hidden) alarm.percent = Math.max(0, alarm.percent - 6 * dt);
  return alarm;
}
export function alarmWord(alarm) {
  if (alarm.sealedFor > 0) return `EXIT SEALED ${alarm.sealedFor.toFixed(0)}s`;
  if (alarm.percent >= 65) return "HUNTING";
  if (alarm.percent >= 30) return "WARY";
  return "UNHEARD";
}
