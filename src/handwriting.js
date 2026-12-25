/**
 * Organic handwriting reveal engine supporting both Latin and Cyrillic scripts.
 * Warm ivory ink (#f3ebe0) with Caveat lettering, +2.6px space kerning cushion,
 * exact per-glyph fit so quotes never clip on narrow viewports, and calligraphic
 * diagonal nib-sweep animation.
 */

export class HandwritingReveal {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.text = '';
    this.rafId = null;
    this.startTime = 0;
    this.glyphs = [];
    this.totalDuration = 0;
    this.done = false;
    this.fontSize = 26;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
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
    this.startTime = performance.now() + 140;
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
    const rect = this.canvas.getBoundingClientRect();
    const cssW = Math.max(160, Math.round(rect.width || 280));
    const cssH = Math.max(44, Math.round(rect.height || 48));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(cssW * this.dpr);
    this.canvas.height = Math.round(cssH * this.dpr);
    this.cssW = cssW;
    this.cssH = cssH;

    const ctx = this.ctx;
    const chars = Array.from(this.text);
    const maxW = cssW - 14;

    // Fit using the exact per-glyph width sum (including +2.6px space kerning) so quotes never clip
    let size = 27;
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

      const dur = isSpace ? 42 : isPunct ? 95 : isUpper ? 88 : 52 + ((i * 19) % 18);
      const pauseAfter = isPunct ? 135 : isSpace ? 18 : 0;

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
    this.totalDuration = Math.max(t + 60, 400);
  }

  _drawFrame(elapsed) {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.cssW, this.cssH);

    if (elapsed < 0) {
      ctx.restore();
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

        ctx.shadowColor = 'rgba(223, 195, 138, 0.18)';
        ctx.shadowBlur = 3;
        ctx.fillStyle = '#f3ebe0';
        ctx.fillText(g.ch, g.x, baseY + g.jitterY);
        ctx.restore();
      }
    }

    if (nibX > 0 && nibAlpha > 0.04 && elapsed < this.totalDuration) {
      const rad = ctx.createRadialGradient(nibX, nibY, 0.5, nibX, nibY, 8);
      rad.addColorStop(0, `rgba(245, 232, 206, ${nibAlpha.toFixed(3)})`);
      rad.addColorStop(1, 'rgba(214, 178, 110, 0)');
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(nibX, nibY, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
