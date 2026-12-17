// BANK vs CARRY, the priced decision on the cover: bank the
// gilded egg safe for its face value, or carry it out for a
// multiplier while the alarm climbs — and drop it all if seen.
export const CARRY_MULTIPLIER = 1.75;
export const CARRY_ALARM_BONUS = 12;
export function bankValue(eggValue) {
  return eggValue;
}
export function carryValue(eggValue) {
  return Math.round(eggValue * CARRY_MULTIPLIER);
}
export function bankOrCarryLine(eggValue) {
  return `BANK $${bankValue(eggValue)} SAFE — or CARRY $${eggValue} ×${CARRY_MULTIPLIER} = $${carryValue(eggValue)}, alarm +${CARRY_ALARM_BONUS}%`;
}
export function settleCarry(player, alarm, seen) {
  if (seen) {
    const dropped = carryValue(player.carrying);
    player.carrying = 0;
    return { kept: 0, dropped };
  }
  const kept = carryValue(player.carrying);
  player.banked += kept;
  player.carrying = 0;
  alarm.percent = Math.min(100, alarm.percent + CARRY_ALARM_BONUS);
  return { kept, dropped: 0 };
}
