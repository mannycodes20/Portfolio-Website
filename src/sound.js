// Oscillators avoid audio files. A short fade at each end prevents clicks.
let audio;
export function beep(hz = 580, length = 0.055, end = 240, volume = 0.043) {
  if (localStorageMuted() || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume().catch(() => {});
    const osc = audio.createOscillator(),
      gain = audio.createGain(),
      t = audio.currentTime;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(end, t + length);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + length);
  } catch {
    /* Sound is optional */
  }
}
function localStorageMuted() {
  return document.documentElement.dataset.sound === "off";
}
