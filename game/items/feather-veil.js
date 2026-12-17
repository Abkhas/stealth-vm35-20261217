// Feather veil: six seconds unseen even in lamplight, for a
// hundred fifty dollars. The dear way across a lit floor.
export const FEATHER_VEIL = { name: "Feather veil", price: 150, seconds: 6 };
export function wearVeil(state, tools) {
  if (tools[1].count <= 0) return false;
  tools[1].count -= 1;
  state.veilFor = FEATHER_VEIL.seconds;
  return true;
}
export function veiled(state) {
  return (state.veilFor ?? 0) > 0;
}
