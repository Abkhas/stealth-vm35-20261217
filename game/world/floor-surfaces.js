// Floor surfaces price every step: gravel clatters, moss is soft,
// brass grating rings. Sneaking halves the noise, never to zero.
export const SURFACES = {
  gravel: { label: "gravel", noise: 1.0, word: "CLATTER" },
  moss: { label: "moss", noise: 0.25, word: "SOFT" },
  grating: { label: "brass grating", noise: 0.8, word: "RINGING" },
  shadow: { label: "perch-shadow", noise: 0.4, word: "MUFFLED" },
};
export function surfaceAt(x, y, inShadow) {
  if (inShadow) return SURFACES.shadow;
  if (y > 400) return SURFACES.gravel;
  if (x > 480 && y < 260) return SURFACES.grating;
  return SURFACES.moss;
}
export function footfallWord(surface, sneaking, moving) {
  if (!moving) return "STILL";
  if (sneaking && surface.noise > 0.5) return "SOFT";
  return surface.word;
}
