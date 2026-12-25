/**
 * Minimal tactile WebAudio foley:
 * - Soft anodized-metal card flick on swipe
 * - Crisp micro-detent tick on language switch or deck dot select
 * Starts muted by default or unlocks silently on first user gesture.
 */

export class TactileAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  unlock() {
    if (!this.enabled) return;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
    if (this.enabled) this.unlock();
  }

  playCardSwipe(direction = 1) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // 1) Soft metallic air whoosh (bandpass filtered noise burst)
    const dur = 0.13;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.22;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(direction > 0 ? 1100 : 1450, now);
    filter.frequency.exponentialRampToValueAtTime(direction > 0 ? 1950 : 950, now + dur);
    filter.Q.value = 1.8;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start(now);

    // 2) Subtle damped titanium click settle
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(direction > 0 ? 520 : 460, now + 0.04);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.095);

    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.0001, now + 0.04);
    og.gain.linearRampToValueAtTime(0.045, now + 0.046);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.105);

    osc.connect(og).connect(this.ctx.destination);
    osc.start(now + 0.04);
    osc.stop(now + 0.11);
  }

  playDetent() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.032);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.04, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    osc.connect(g).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }
}
