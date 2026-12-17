// Keeper speech: the cause of a suspicion rise, said out loud in
// a bubble over the keeper, so detection is never a silent number.
export function speechFor(k, cause) {
  if (k.state === "SEEN") return "There — by the perches!";
  if (cause === "clatter") return "Who rattled the seed tin?";
  if (cause === "footfall") return "Steps on the gravel…";
  if (cause === "glimpse") return "Something crossed the lamp?";
  if (k.suspicion > 40) return "Show yourself, thief.";
  if (k.suspicion > 15) return "Hm. The birds are restless.";
  return "";
}
export function stateWord(k) {
  if (k.suspicion >= 100) return "SEEN";
  if (k.suspicion >= 65) return "HUNTING";
  if (k.suspicion >= 30) return "SEARCHING";
  if (k.suspicion > 4) return "LOSING INTEREST";
  return "ON ROUNDS";
}
