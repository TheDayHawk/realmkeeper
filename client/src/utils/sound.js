let audioCtx = null;
let isMuted = false;

export function setSoundMuted(muted) {
  isMuted = Boolean(muted);
}

function getContext() {
  if (isMuted) return null;
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.14, type = 'sine', volume = 0.08, delay = 0) {
  const ctx = getContext();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playClick() {
  playTone(520, 0.07, 'triangle', 0.05);
}

export function playStartQuest() {
  playTone(392, 0.12, 'triangle', 0.07, 0);
  playTone(523.25, 0.16, 'triangle', 0.07, 0.08);
  playTone(659.25, 0.22, 'sine', 0.08, 0.16);
}

export function playVerifiedSuccess() {
  playTone(523.25, 0.14, 'triangle', 0.08, 0);
  playTone(659.25, 0.14, 'triangle', 0.08, 0.09);
  playTone(783.99, 0.18, 'triangle', 0.08, 0.18);
  playTone(1046.5, 0.35, 'sine', 0.09, 0.27);
}

export function playRejected() {
  playTone(260, 0.18, 'sawtooth', 0.05, 0);
  playTone(196, 0.26, 'sawtooth', 0.05, 0.14);
}

export function playBossHit() {
  playTone(150, 0.14, 'sawtooth', 0.09, 0);
  playTone(95, 0.22, 'square', 0.07, 0.06);
}
