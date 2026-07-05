// Lightweight synthesized UI sound effects using the Web Audio API.
// No external files needed — sounds are generated on the fly, so they play
// instantly and reliably on every device.

let ctx = null;
let enabled = true; // SFX default ON (independent of the music toggle)
let masterVol = 0.18;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  // Resume if suspended (browsers auto-suspend until user gesture)
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function setSfxEnabled(v) {
  enabled = !!v;
}

export function isSfxEnabled() {
  return enabled;
}

/** Soft, high-pitched UI tap. Used for every button click. */
export function playTap() {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  try {
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.09);
    gain.gain.setValueAtTime(masterVol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  } catch (e) {
    /* no-op */
  }
}

/** Bubbly pop — used for gift box / envelope / mystery box reveals. */
export function playPop() {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  try {
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.12);
    gain.gain.setValueAtTime(masterVol * 1.3, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } catch (e) {
    /* no-op */
  }
}

/** Soft chime — used for special reveals (wish, favorite picture). */
export function playChime() {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  try {
    const now = c.currentTime;
    const notes = [880, 1174.66, 1567.98]; // A5, D6, G6 — bright & sweet
    notes.forEach((f, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + i * 0.08);
      gain.gain.setValueAtTime(0, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(masterVol * 0.9, now + i * 0.08 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.55);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.6);
    });
  } catch (e) {
    /* no-op */
  }
}

/** Soft whoosh — used for the "blow candles" gesture. */
export function playWhoosh() {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  try {
    const now = c.currentTime;
    const bufferSize = c.sampleRate * 0.35;
    const noise = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      // Pink-ish noise with a fade in/out envelope
      data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t);
    }
    const src = c.createBufferSource();
    src.buffer = noise;
    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + 0.35);
    const gain = c.createGain();
    gain.gain.setValueAtTime(masterVol * 1.4, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
    src.stop(now + 0.4);
  } catch (e) {
    /* no-op */
  }
}
