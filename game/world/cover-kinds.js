// Twenty-four cover kinds the generator can place. Tall kinds
// block a keeper's sight line; low kinds only slow the magpie.
export const COVER_KINDS = [
  "brass perch", "seed silo", "glass cage", "fern screen",
  "water trough", "nesting shelf", "curtain of chains", "egg crate",
  "rain barrel", "stone font", "wicker dome", "iron trellis",
  "feed hopper", "mirror panel", "rope coil stack", "marble plinth",
  "shuttered alcove", "hanging garden", "clockwork tree", "sand bath",
  "velvet drape", "copper aviary arch", "seedling bench", "bell frame",
];
export function coverKind(index) {
  return COVER_KINDS[((index % COVER_KINDS.length) + COVER_KINDS.length) % COVER_KINDS.length];
}
export function isTallKind(name) {
  return ["seed silo", "glass cage", "nesting shelf", "mirror panel",
    "shuttered alcove", "clockwork tree", "bell frame", "copper aviary arch"].includes(name);
}
