// Mist masking: the aviary misters breathe on a rhythm and mask
// footfall while they hiss. The rail prints the beat so a crossing
// can be timed to the hiss instead of guessed.
export const MIST_PERIOD = 6.0;
export const MIST_MASK_SECONDS = 1.9;
export function mistAt(elapsedSeconds) {
  const phase = elapsedSeconds % MIST_PERIOD;
  const masking = phase < MIST_MASK_SECONDS;
  return {
    masking,
    masksFor: masking ? MIST_MASK_SECONDS - phase : 0,
    nextIn: masking ? 0 : MIST_PERIOD - phase,
    label: masking
      ? `mist beat MASKS ${(MIST_MASK_SECONDS - phase).toFixed(1)}s`
      : `mist beat in ${(MIST_PERIOD - phase).toFixed(1)}s`,
  };
}
export function maskedNoise(noise, mist) {
  return mist.masking ? noise * 0.15 : noise;
}
