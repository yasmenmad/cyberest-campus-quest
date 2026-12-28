// Procedural Web Audio API sound effects & soft ambient music per island (100% offline, zero external MP3s)

class CyberAudioEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private musicTimer: number | null = null;
  private musicEnabled = false;
  private currentIsland = 0;

  private ensure(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (m) this.stopMusic();
  }

  isMuted() {
    return this.muted;
  }

  private tone(
    freq: number,
    duration = 0.14,
    type: OscillatorType = 'triangle',
    vol = 0.08,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  click() {
    this.tone(540, 0.055, 'sine', 0.05, 0, 720);
  }

  correct(combo = 1) {
    const shift = Math.min(combo - 1, 6) * 35;
    this.tone(523 + shift, 0.12, 'triangle', 0.08, 0);
    this.tone(659 + shift, 0.14, 'triangle', 0.09, 0.07);
    this.tone(784 + shift, 0.22, 'sine', 0.09, 0.14);
  }

  wrong() {
    this.tone(240, 0.16, 'sawtooth', 0.05, 0, 180);
    this.tone(175, 0.24, 'sawtooth', 0.055, 0.1, 130);
  }

  hit() {
    this.tone(360, 0.09, 'square', 0.06, 0, 120);
  }

  block() {
    this.tone(680, 0.07, 'sine', 0.06, 0, 920);
  }

  chest() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.26, 'triangle', 0.08, i * 0.09));
  }

  victory() {
    const notes = [523, 659, 784, 659, 784, 1047];
    const times = [0, 0.1, 0.2, 0.34, 0.44, 0.56];
    notes.forEach((f, i) => this.tone(f, i === 5 ? 0.48 : 0.16, 'triangle', 0.09, times[i]));
  }

  alert() {
    this.tone(440, 0.15, 'sawtooth', 0.04, 0, 620);
    this.tone(620, 0.15, 'sawtooth', 0.04, 0.18, 440);
  }

  startMusic(islandIndex = 0) {
    this.currentIsland = islandIndex;
    this.musicEnabled = true;
    this.stopMusicTimer();
    if (this.muted) return;

    const scales = [
      [261.6, 293.7, 329.6, 392.0, 440.0, 523.3], // Bright C major pentatonic
      [293.7, 329.6, 392.0, 440.0, 493.9, 587.3], // D
      [329.6, 392.0, 440.0, 493.9, 587.3, 659.3], // E minor vibe
      [220.0, 261.6, 293.7, 329.6, 392.0, 440.0], // Tense A minor
      [246.9, 293.7, 329.6, 370.0, 440.0, 493.9], // Lab tech
      [277.2, 329.6, 370.0, 415.3, 493.9, 554.4], // Dev crisp
      [220.0, 246.9, 293.7, 329.6, 392.0, 440.0], // Crisis room
      [196.0, 233.1, 261.6, 293.7, 349.2, 392.0], // Boss roof
    ];
    let step = 0;
    const playStep = () => {
      if (!this.musicEnabled || this.muted) return;
      const scale = scales[this.currentIsland % scales.length];
      const pattern = [0, 2, 4, 3, 1, 2, 5, 3];
      const idx = pattern[step % pattern.length];
      step++;
      this.tone(scale[idx], 0.55, 'sine', 0.022);
      if (step % 4 === 1) {
        this.tone(scale[0] / 2, 1.1, 'triangle', 0.018);
      }
    };
    playStep();
    this.musicTimer = window.setInterval(playStep, 680);
  }

  private stopMusicTimer() {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  stopMusic() {
    this.musicEnabled = false;
    this.stopMusicTimer();
  }
}

export const audio = new CyberAudioEngine();
