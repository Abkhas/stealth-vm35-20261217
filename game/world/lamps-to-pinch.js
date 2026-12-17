// Lamps the magpie can pinch out with E. A dark lamp shrinks the
// lamplit floor for twenty seconds — then the lamp-keeper relights
// it, on a timer the rail prints.
export function makeLamp(x, y, name) {
  return { x, y, name, lit: true, relightIn: 0, r: 120 };
}
export function pinchLamp(lamp) {
  if (!lamp.lit) return false;
  lamp.lit = false;
  lamp.relightIn = 20;
  return true;
}
export function tickLamps(lamps, dt) {
  for (const lamp of lamps) {
    if (!lamp.lit) {
      lamp.relightIn -= dt;
      if (lamp.relightIn <= 0) { lamp.lit = true; lamp.relightIn = 0; }
    }
  }
}
export function litLamps(lamps) {
  return lamps.filter((l) => l.lit);
}
