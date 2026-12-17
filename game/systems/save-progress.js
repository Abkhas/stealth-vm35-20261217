// Saved progress: rounds finished, medals, banked dollars, and
// which keepers remember you — the memory that makes round five
// harder than round one even on the same floor.
const KEY = "clockwork-aviary-save";
export function freshSave() {
  return { round: 0, medals: 0, banked: 0, rememberedBy: [], bestGrade: "-" };
}
export function loadSave(storage) {
  try {
    const raw = storage?.getItem(KEY);
    return raw ? { ...freshSave(), ...JSON.parse(raw) } : freshSave();
  } catch {
    return freshSave();
  }
}
export function storeSave(storage, save) {
  try { storage?.setItem(KEY, JSON.stringify(save)); } catch { /* private mode */ }
  return save;
}
