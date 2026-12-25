/**
 * Tactile WebAudio foley voiced for Ebony & Brass:
 * - Velvety dark-card brush + weighted Staunton ebony tap on swipe
 * - Soft mechanical chess-clock lever detent on switch/pip select
 * - Heavy-stock monograph page flip entering/exiting the biography dossier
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

  _noiseBuffer(dur, shape = 'sine') {
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = shape === 'tail' ? Math.sin(t * Math.PI) * (1 - t * 0.45) : Math.sin(t * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    return buf;
  }

  playCardSwipe(direction = 1) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // 1) Velvety dark-card brush whoosh (warm low-mid filtered noise)
    const dur = 0.16;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(dur, 'tail');

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(direction > 0 ? 340 : 460, now);
    bp.frequency.exponentialRampToValueAtTime(direction > 0 ? 640 : 300, now + dur);
    bp.Q.value = 1.05;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1150;

    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.065, now + 0.032);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(bp).connect(lp).connect(ng).connect(this.ctx.destination);
    src.start(now);

    // 2) Weighted Staunton ebony base tap settling on felt
    const tTap = now + 0.048;
    const body = this.ctx.createOscillator();
    body.type = 'sine';
    body.frequency.setValueAtTime(direction > 0 ? 172 : 158, tTap);
    body.frequency.exponentialRampToValueAtTime(76, tTap + 0.058);

    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.0001, tTap);
    bg.gain.linearRampToValueAtTime(0.072, tTap + 0.005);
    bg.gain.exponentialRampToValueAtTime(0.0001, tTap + 0.068);

    body.connect(bg).connect(this.ctx.destination);
    body.start(tTap);
    body.stop(tTap + 0.075);

    // Subtle wooden overtone for authentic ebony warmth
    const wood = this.ctx.createOscillator();
    wood.type = 'triangle';
    wood.frequency.setValueAtTime(direction > 0 ? 295 : 272, tTap);
    wood.frequency.exponentialRampToValueAtTime(142, tTap + 0.028);

    const wlp = this.ctx.createBiquadFilter();
    wlp.type = 'lowpass';
    wlp.frequency.value = 820;

    const wg = this.ctx.createGain();
    wg.gain.setValueAtTime(0.0001, tTap);
    wg.gain.linearRampToValueAtTime(0.024, tTap + 0.003);
    wg.gain.exponentialRampToValueAtTime(0.0001, tTap + 0.032);

    wood.connect(wlp).connect(wg).connect(this.ctx.destination);
    wood.start(tTap);
    wood.stop(tTap + 0.036);
  }

  playDetent() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // Warm mechanical chess-clock lever click (low-mid thock, no electronic ping)
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(128, now + 0.028);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 920;

    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.0001, now);
    og.gain.linearRampToValueAtTime(0.052, now + 0.003);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    osc.connect(lp).connect(og).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.038);

    // Soft wooden contact transient
    const clickDur = 0.018;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(clickDur);

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 640;
    bp.Q.value = 2.0;

    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.0001, now);
    cg.gain.linearRampToValueAtTime(0.038, now + 0.002);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + clickDur);

    src.connect(bp).connect(cg).connect(this.ctx.destination);
    src.start(now);
  }

  playPageFlip(direction = 1) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // 1) Heavy matte monograph paper turn
    const dur = 0.27;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(dur, 'tail');

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    const fStart = direction > 0 ? 280 : 480;
    const fMid = direction > 0 ? 660 : 580;
    const fEnd = direction > 0 ? 360 : 250;
    bp.frequency.setValueAtTime(fStart, now);
    bp.frequency.exponentialRampToValueAtTime(fMid, now + dur * 0.42);
    bp.frequency.exponentialRampToValueAtTime(fEnd, now + dur);
    bp.Q.value = 0.85;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1400;

    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.0001, now);
    pg.gain.linearRampToValueAtTime(0.058, now + 0.07);
    pg.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(bp).connect(lp).connect(pg).connect(this.ctx.destination);
    src.start(now);

    // 2) Gentle cushioned folio settle
    const tSettle = now + 0.16;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(142, tSettle);
    osc.frequency.exponentialRampToValueAtTime(72, tSettle + 0.065);

    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.0001, tSettle);
    sg.gain.linearRampToValueAtTime(0.022, tSettle + 0.012);
    sg.gain.exponentialRampToValueAtTime(0.0001, tSettle + 0.072);

    osc.connect(sg).connect(this.ctx.destination);
    osc.start(tSettle);
    osc.stop(tSettle + 0.078);
  }
}
