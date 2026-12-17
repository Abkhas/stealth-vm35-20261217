// Synthesized audio: brass-bird ticks, seed-tin clatter, the
// chime bell, and a soft hush when the shadow saves you. No
// samples — every sound is a small oscillator with an envelope.
let ctx = null;
function audio() {
  if (!ctx && typeof window !== "undefined" && window.AudioContext) {
    ctx = new window.AudioContext();
  }
  return ctx;
}
function tone(freq, seconds, type = "sine", gain = 0.05) {
  const a = audio();
  if (!a) return;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + seconds);
  osc.connect(g).connect(a.destination);
  osc.start();
  osc.stop(a.currentTime + seconds);
}
export const sounds = {
  birdTick: () => tone(1560, 0.07, "triangle", 0.03),
  clatter: () => { tone(820, 0.12, "square", 0.04); tone(1240, 0.09, "square", 0.03); },
  chime: () => tone(1046, 0.7, "sine", 0.06),
  hush: () => tone(392, 0.35, "sine", 0.04),
  seen: () => tone(196, 0.4, "sawtooth", 0.05),
  bank: () => { tone(784, 0.18); tone(1175, 0.24); },
};
