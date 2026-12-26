/**
 * Organic handwriting reveal engine supporting both Latin and Cyrillic scripts.
 * Warm ivory ink (#f3ebe0) with Caveat lettering, +2.6px space kerning cushion,
 * exact per-glyph fit so quotes never clip on narrow viewports, and calligraphic
 * diagonal nib-sweep animation. Supports offscreen canvases for WebGL compositing.
 */

export class HandwritingReveal {
  constructor(canvas, { onFrame = null } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onFrame = onFrame;
    this.text = '';
    this.rafId = null;
    this.startTime = 0;
    this.glyphs = [];
    this.totalDuration = 0;
    this.done = false;
    this.fontSize = 26;
    this.cssW = 280;
    this.cssH = 48;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.theme = 'dark';
    this.version = 0;
  }

  setTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    if (this.theme === next) return;
    this.theme = next;
    if (this.text && this.done) {
      this._drawFrame(this.totalDuration + 100);
    }
  }

  resize(cssW, cssH) {
    const w = Math.max(160, Math.round(cssW || this.cssW || 280));
    const h = Math.max(44, Math.round(cssH || this.cssH || 48));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    this.cssW = w;
    this.cssH = h;
    this.dpr = dpr;
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
    }
  }

  clear() {
    this.stop();
    this.text = '';
    this.done = true;
    this.ctx.save();
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.restore();
    this.version += 1;
    if (this.onFrame) this.onFrame();
  }

  setText(text, { instant = false } = {}) {
    this.stop();
    this.text = text;
    this.done = instant;
    this._layout();
    if (instant) {
      this._drawFrame(this.totalDuration + 100);
      return;
    }
    this.startTime = performance.now() + 120;
    const tick = (now) => {
      const elapsed = now - this.startTime;
      this._drawFrame(elapsed);
      if (elapsed < this.totalDuration + 180) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.done = true;
        this.rafId = null;
      }
    };
    this._drawFrame(-1);
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  _measureWithKerning(ctx, chars) {
    let total = 0;
    for (let i = 0; i < chars.length; i++) {
      const rawW = ctx.measureText(chars[i]).width;
      total += chars[i] === ' ' ? rawW + 2.6 : rawW;
    }
    return total;
  }

  _layout() {
    const rect = this.canvas.isConnected ? this.canvas.getBoundingClientRect() : null;
    const cssW = rect && rect.width > 10 ? Math.round(rect.width) : this.cssW;
    const cssH = rect && rect.height > 10 ? Math.round(rect.height) : this.cssH;
    this.resize(cssW, cssH);

    const ctx = this.ctx;
    const chars = Array.from(this.text);
    const maxW = this.cssW - 14;

    let size = Math.min(34, Math.max(27, Math.round(this.cssH * 0.56)));
    while (size > 14) {
      ctx.font = `500 ${size}px 'Caveat', 'Segoe Script', cursive`;
      if (this._measureWithKerning(ctx, chars) <= maxW) break;
      size -= 1;
    }
    this.fontSize = size;
    ctx.font = `500 ${this.fontSize}px 'Caveat', 'Segoe Script', cursive`;

    this.glyphs = [];
    let cursorX = 2;
    let t = 0;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const rawW = ctx.measureText(ch).width;
      const isSpace = ch === ' ';
      const w = isSpace ? rawW + 2.6 : rawW;
      const isPunct = /[.,!?;:—–]/.test(ch);
      const isUpper = ch !== ch.toLowerCase() && ch === ch.toUpperCase();

      const dur = isSpace ? 40 : isPunct ? 92 : isUpper ? 84 : 50 + ((i * 19) % 18);
      const pauseAfter = isPunct ? 128 : isSpace ? 16 : 0;

      const jitterY = Math.sin(i * 1.7 + ch.charCodeAt(0) * 0.13) * 0.7;
      this.glyphs.push({
        ch,
        x: cursorX,
        w: Math.max(w, 4),
        t0: t,
        dur,
        isSpace,
        jitterY,
      });
      cursorX += w;
      t += dur * 0.72 + pauseAfter;
    }
    this.totalDuration = Math.max(t + 60, 380);
  }

  _drawFrame(elapsed) {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.cssW, this.cssH);

    if (elapsed < 0) {
      ctx.restore();
      this.version += 1;
      if (this.onFrame) this.onFrame();
      return;
    }

    ctx.font = `500 ${this.fontSize}px 'Caveat', 'Segoe Script', cursive`;
    ctx.textBaseline = 'alphabetic';
    const baseY = Math.round(this.cssH * 0.68);

    let nibX = -1;
    let nibY = baseY - this.fontSize * 0.25;
    let nibAlpha = 0;

    for (let i = 0; i < this.glyphs.length; i++) {
      const g = this.glyphs[i];
      if (elapsed < g.t0) break;
      const p = Math.min(1, (elapsed - g.t0) / g.dur);
      const ease = 1 - Math.pow(1 - p, 2.2);

      if (!g.isSpace) {
        ctx.save();
        if (p < 1) {
          const pad = 4;
          const sweepX = g.x - pad + (g.w + pad * 2.2) * ease;
          const slant = 9;
          ctx.beginPath();
          ctx.moveTo(g.x - pad, 0);
          ctx.lineTo(sweepX + slant, 0);
          ctx.lineTo(sweepX - slant * 0.4, this.cssH);
          ctx.lineTo(g.x - pad, this.cssH);
          ctx.closePath();
          ctx.clip();

          nibX = sweepX;
          nibY = baseY - this.fontSize * (0.28 + 0.16 * Math.sin(p * Math.PI * 2.2));
          nibAlpha = Math.sin(p * Math.PI) * 0.58;
        }

        const isLight = this.theme === 'light';
        ctx.shadowColor = isLight ? 'rgba(148, 108, 48, 0.12)' : 'rgba(223, 195, 138, 0.2)';
        ctx.shadowBlur = isLight ? 2 : 3;
        ctx.fillStyle = isLight ? '#231b14' : '#f3ebe0';
        ctx.fillText(g.ch, g.x, baseY + g.jitterY);
        ctx.restore();
      }
    }

    if (nibX > 0 && nibAlpha > 0.04 && elapsed < this.totalDuration) {
      const isLight = this.theme === 'light';
      const rad = ctx.createRadialGradient(nibX, nibY, 0.5, nibX, nibY, 8);
      rad.addColorStop(
        0,
        isLight
          ? `rgba(148, 108, 48, ${(nibAlpha * 0.72).toFixed(3)})`
          : `rgba(245, 232, 206, ${nibAlpha.toFixed(3)})`
      );
      rad.addColorStop(1, isLight ? 'rgba(148, 108, 48, 0)' : 'rgba(214, 178, 110, 0)');
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(nibX, nibY, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    this.version += 1;
    if (this.onFrame) this.onFrame();
  }
}
