// Near miss: suspicion crossed the wary line and came back down
// without a sighting. Counted, named, and remembered by the
// keeper who almost had you.
export function isNearMiss(peakBefore, peakNow, seen) {
  return !seen && peakBefore >= 55 && peakNow < peakBefore;
}
export function nearMissKeeper(keepers) {
  return keepers.reduce((a, k) => (k.suspicion > (a?.suspicion ?? -1) ? k : a), null);
}
export function badgeFor(peak, seen) {
  if (seen) return "SEEN";
  if (peak >= 65) return "HUNTING";
  if (peak >= 40) return "NEAR MISS";
  if (peak > 5) return "IN THE SHADOW";
  return "UNHEARD";
}
