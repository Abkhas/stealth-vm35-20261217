// Keyboard: WASD or arrows to move, Shift to sneak, E to take
// and pinch, 1–3 for tools, B to bank, P pause, R retry.
export function makeKeys() {
  const down = new Set();
  if (typeof window !== "undefined") {
    window.addEventListener("keydown", (e) => down.add(e.key.toLowerCase()));
    window.addEventListener("keyup", (e) => down.delete(e.key.toLowerCase()));
  }
  return down;
}
export function moveVector(keys) {
  let dx = 0;
  let dy = 0;
  if (keys.has("a") || keys.has("arrowleft")) dx -= 1;
  if (keys.has("d") || keys.has("arrowright")) dx += 1;
  if (keys.has("w") || keys.has("arrowup")) dy -= 1;
  if (keys.has("s") || keys.has("arrowdown")) dy += 1;
  return { dx, dy, sneaking: keys.has("shift") };
}
