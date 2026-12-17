// Perch pick: hold E at a locked cage for two quiet seconds and
// it opens without the key-keeper. Seventy-five dollars, counted.
export const PERCH_PICK = { name: "Perch pick", price: 75, holdSeconds: 2 };
export function pickProgress(heldSeconds) {
  return Math.min(1, heldSeconds / PERCH_PICK.holdSeconds);
}
export function cageOpened(heldSeconds) {
  return heldSeconds >= PERCH_PICK.holdSeconds;
}
