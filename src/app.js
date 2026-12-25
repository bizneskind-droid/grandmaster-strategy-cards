import { GRANDMASTERS, FOIL_GLYPHS, UI_COPY } from './data.js';
import { FoilRenderer } from './foil-shader.js';
import { HandwritingReveal } from './handwriting.js';
import { TactileAudio } from './audio.js';

const N = GRANDMASTERS.length;
const mod = (i, n) => ((i % n) + n) % n;

class ChessCardsApp {
  constructor() {
    this.index = 0;
    this.lang = this._detectInitialLang();
    this.audio = new TactileAudio();

    // Spring-damped 3D tilt state (-1..1)
    this.tilt = { x: 0.14, y: -0.08 };
    this.targetTilt = { x: 0.14, y: -0.08 };
    this.isPointerOnCard = false;

    // Swipe carousel state: dragX in pixels, offset in card units
    this.swipe = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastTime: 0,
      velocity: 0,
      offset: 0,         // live normalized slide offset (-1..+1)
      targetOffset: 0,
      lockedAxis: null,  // 'swipe' | 'tilt' | null
    };

    // DOM references
    this.viewport = document.getElementById('deck-viewport');
    this.ambientGlow = document.getElementById('ambient-glow');
    this.brandLabel = document.getElementById('brand-label');
    this.brandCounter = document.getElementById('brand-counter');
    this.gmCaption = document.getElementById('gm-caption');
    this.gmName = document.getElementById('gm-name');
    this.gmMeta = document.getElementById('gm-meta');
    this.deckRail = document.getElementById('deck-rail');
    this.deckHint = document.getElementById('deck-hint');
    this.langSwitch = document.getElementById('lang-switch');
    this.soundBtn = document.getElementById('sound-btn');
    this.navPrev = document.getElementById('nav-prev');
    this.navNext = document.getElementById('nav-next');

    // SVG chromatic filter nodes
    this.chromaL_R = document.getElementById('chroma-left-r');
    this.chromaL_GB = document.getElementById('chroma-left-gb');
    this.chromaL_Blur = document.getElementById('chroma-left-blur');
    this.chromaR_R = document.getElementById('chroma-right-r');
    this.chromaR_GB = document.getElementById('chroma-right-gb');
    this.chromaR_Blur = document.getElementById('chroma-right-blur');

    // Build 3 recycled card slots: -1 (prev), 0 (active), +1 (next)
    this.slots = [-1, 0, 1].map((rel) => {
      const el = this.viewport.querySelector(`.card-slot[data-slot="${rel}"]`);
      return this._createCardSlot(el, rel);
    });

    this._buildRail();
    this._bindEvents();
    this._syncLanguageUI();
    this._syncAllSlots({ animateQuote: false });

    // Preload all 10 engraved portraits silently in background
    GRANDMASTERS.forEach((gm) => {
      const img = new Image();
      img.src = gm.portrait;
    });

    // Wait for Caveat font before triggering first animated handwriting stroke
    const startQuote = () => {
      const center = this.slots[1];
      center.handwriting.setText(GRANDMASTERS[this.index][this.lang].quote, { instant: false });
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startQuote);
    } else {
      setTimeout(startQuote, 180);
    }

    this.t0 = performance.now();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _detectInitialLang() {
    try {
      const saved = localStorage.getItem('gm-cards-lang');
      if (saved === 'en' || saved === 'ru') return saved;
    } catch (_) {}
    return 'en';
  }

  _createCardSlot(slotEl, rel) {
    slotEl.innerHTML = `
      <article class="metal-card">
        <div class="card-bevel" aria-hidden="true"></div>
        <div class="card-surface">
          <canvas class="foil-canvas" aria-hidden="true"></canvas>
          <div class="foil-emblems" aria-hidden="true">
            <div class="emblem-col emblem-left"></div>
            <div class="emblem-col emblem-right"></div>
          </div>
          <div class="portrait-wrap">
            <img class="portrait-img" alt="" draggable="false" />
          </div>
          <div class="card-vignette" aria-hidden="true"></div>
          <div class="card-glare" aria-hidden="true"></div>
          <div class="card-city"></div>
          <div class="card-bottom">
            <div class="card-stat-row">
              <span class="card-elo"></span>
              <span class="card-elo-unit"></span>
            </div>
            <div class="handwriting-wrap">
              <canvas class="handwriting-canvas"></canvas>
            </div>
          </div>
          <div class="card-edge-tag"></div>
          <div class="pointer-halo" aria-hidden="true"></div>
        </div>
      </article>
    `;

    const cardEl = slotEl.querySelector('.metal-card');
    const foilCanvas = slotEl.querySelector('.foil-canvas');
    const hwCanvas = slotEl.querySelector('.handwriting-canvas');

    return {
      rel,
      slotEl,
      cardEl,
      foilCanvas,
      foil: new FoilRenderer(foilCanvas),
      handwriting: new HandwritingReveal(hwCanvas),
      emblemLeft: slotEl.querySelector('.emblem-left'),
      emblemRight: slotEl.querySelector('.emblem-right'),
      portraitImg: slotEl.querySelector('.portrait-img'),
      cityEl: slotEl.querySelector('.card-city'),
      eloEl: slotEl.querySelector('.card-elo'),
      eloUnitEl: slotEl.querySelector('.card-elo-unit'),
      edgeTagEl: slotEl.querySelector('.card-edge-tag'),
      haloEl: slotEl.querySelector('.pointer-halo'),
      gmId: null,
      renderedLang: null,
    };
  }

  _populateSlot(slot, gmIndex, { animateQuote = false } = {}) {
    const gm = GRANDMASTERS[mod(gmIndex, N)];
    const loc = gm[this.lang];
    const ui = UI_COPY[this.lang];

    const changedGm = slot.gmId !== gm.id;
    const changedLang = slot.renderedLang !== this.lang;

    if (changedGm) {
      slot.gmId = gm.id;
      slot.portraitImg.src = gm.portrait;
      slot.portraitImg.alt = loc.name;
      slot.eloEl.textContent = gm.elo;
      slot.cardEl.style.setProperty('--foil-hue', String(gm.foilHue));

      // Subtle unique hue shift in radians around emerald-mint
      const hueRad = ((gm.foilHue - 158) * Math.PI) / 180;
      slot.foil.setConfig(gm.seed, hueRad);

      slot.emblemLeft.innerHTML = gm.glyphsLeft
        .map((k) => `<span class="foil-emblem">${FOIL_GLYPHS[k] || ''}</span>`)
        .join('');
      slot.emblemRight.innerHTML = gm.glyphsRight
        .map((k) => `<span class="foil-emblem">${FOIL_GLYPHS[k] || ''}</span>`)
        .join('');
    }

    if (changedGm || changedLang) {
      slot.renderedLang = this.lang;
      slot.portraitImg.alt = loc.name;
      slot.cityEl.textContent = loc.city;
      slot.eloUnitEl.textContent = ui[gm.eloType];
      slot.edgeTagEl.textContent = loc.edgeTag;

      if (slot.rel === 0) {
        slot.handwriting.setText(loc.quote, { instant: !animateQuote });
      } else {
        // Side cards show crisp static quote as they glide into view
        slot.handwriting.setText(loc.quote, { instant: true });
      }
    }
  }

  _syncAllSlots({ animateQuote = true } = {}) {
    this._populateSlot(this.slots[0], this.index - 1, { animateQuote: false });
    this._populateSlot(this.slots[1], this.index, { animateQuote });
    this._populateSlot(this.slots[2], this.index + 1, { animateQuote: false });
    this._syncFooterAndCounter();
  }

  _syncFooterAndCounter() {
    const gm = GRANDMASTERS[this.index];
    const loc = gm[this.lang];
    const ui = UI_COPY[this.lang];

    this.brandCounter.textContent = ui.cardCounter(this.index, N);

    this.gmCaption.classList.add('is-swapping');
    clearTimeout(this._captionTimer);
    this._captionTimer = setTimeout(() => {
      this.gmName.textContent = loc.name;
      this.gmMeta.textContent = loc.meta;
      this.gmCaption.classList.remove('is-swapping');
    }, 95);

    const pips = this.deckRail.querySelectorAll('.rail-pip');
    pips.forEach((pip, i) => {
      const active = i === this.index;
      pip.classList.toggle('is-active', active);
      pip.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  _buildRail() {
    this.deckRail.innerHTML = GRANDMASTERS.map(
      (gm, i) =>
        `<button class="rail-pip${i === 0 ? ' is-active' : ''}" type="button" data-jump="${i}" aria-label="${gm.en.name}"></button>`
    ).join('');
  }

  _syncLanguageUI() {
    const ui = UI_COPY[this.lang];
    document.documentElement.lang = this.lang;
    this.langSwitch.dataset.lang = this.lang;
    this.langSwitch.querySelectorAll('.lang-opt').forEach((btn) => {
      const on = btn.dataset.setLang === this.lang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    this.brandLabel.textContent = ui.brand;
    this.deckHint.textContent = ui.hint;
    this.navPrev.setAttribute('aria-label', ui.prevAria);
    this.navNext.setAttribute('aria-label', ui.nextAria);
    this.soundBtn.setAttribute('aria-label', this.audio.enabled ? ui.soundOn : ui.soundOff);

    const pips = this.deckRail.querySelectorAll('.rail-pip');
    pips.forEach((pip, i) => pip.setAttribute('aria-label', GRANDMASTERS[i][this.lang].name));
  }

  setLanguage(lang) {
    if (lang !== 'en' && lang !== 'ru') return;
    if (lang === this.lang) return;
    this.audio.unlock();
    this.audio.playDetent();
    this.lang = lang;
    try { localStorage.setItem('gm-cards-lang', lang); } catch (_) {}
    this._syncLanguageUI();
    // Replay animated handwriting in the newly selected language!
    this._syncAllSlots({ animateQuote: true });
  }

  step(delta) {
    if (!delta) return;
    this.audio.unlock();
    this.audio.playCardSwipe(delta > 0 ? 1 : -1);

    this.index = mod(this.index + delta, N);
    // Offset starts from where the incoming card was so spring glides it smoothly into center!
    this.swipe.offset = delta > 0 ? Math.min(1, this.swipe.offset + 1) : Math.max(-1, this.swipe.offset - 1);
    this.swipe.targetOffset = 0;

    // Gentle tilt impulse on card settle
    this.targetTilt.x = delta > 0 ? -0.22 : 0.22;
    this.targetTilt.y = -0.06;

    this._syncAllSlots({ animateQuote: true });
  }

  jumpTo(targetIdx) {
    const clamped = mod(targetIdx, N);
    if (clamped === this.index) return;
    this.audio.unlock();
    this.audio.playDetent();
    const diff = clamped - this.index;
    const dir = diff > 0 ? 1 : -1;
    this.index = clamped;
    this.swipe.offset = dir * 0.85;
    this.swipe.targetOffset = 0;
    this._syncAllSlots({ animateQuote: true });
  }

  _bindEvents() {
    // Language switcher
    this.langSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-set-lang]');
      if (btn) this.setLanguage(btn.dataset.setLang);
    });

    // Sound toggle
    this.soundBtn.addEventListener('click', () => {
      const next = !this.audio.enabled;
      this.audio.setEnabled(next);
      this.soundBtn.setAttribute('aria-pressed', String(next));
      const ui = UI_COPY[this.lang];
      this.soundBtn.setAttribute('aria-label', next ? ui.soundOn : ui.soundOff);
      if (next) this.audio.playDetent();
    });

    // Nav arrows
    this.navPrev.addEventListener('click', () => this.step(-1));
    this.navNext.addEventListener('click', () => this.step(1));

    // Deck rail direct jump
    this.deckRail.addEventListener('click', (e) => {
      const pip = e.target.closest('[data-jump]');
      if (pip) this.jumpTo(Number(pip.dataset.jump));
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        this.step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.step(-1);
      }
    });

    // Wheel / trackpad horizontal swipe with cooldown
    let wheelAccum = 0;
    let wheelCooldown = 0;
    window.addEventListener(
      'wheel',
      (e) => {
        const now = performance.now();
        if (now < wheelCooldown) return;
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY * 0.6;
        wheelAccum += delta;
        if (Math.abs(wheelAccum) > 75) {
          this.step(wheelAccum > 0 ? 1 : -1);
          wheelAccum = 0;
          wheelCooldown = now + 420;
        }
      },
      { passive: true }
    );

    // Unified pointer tilt + inertial swipe drag on deck viewport
    const vp = this.viewport;

    const updateTiltFromEvent = (clientX, clientY, showHalo) => {
      const centerSlot = this.slots[1];
      const rect = centerSlot.cardEl.getBoundingClientRect();
      if (rect.width < 10) return;
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
      this.targetTilt.x = nx;
      this.targetTilt.y = ny;

      if (showHalo) {
        centerSlot.haloEl.style.left = `${((nx + 1) * 50).toFixed(1)}%`;
        centerSlot.haloEl.style.top = `${((ny + 1) * 50).toFixed(1)}%`;
        centerSlot.haloEl.classList.add('is-visible');
      }
    };

    vp.addEventListener('pointermove', (e) => {
      if (!this.swipe.active) {
        if (e.pointerType === 'mouse') {
          this.isPointerOnCard = true;
          updateTiltFromEvent(e.clientX, e.clientY, false);
        }
        return;
      }
      if (e.pointerId !== this.swipe.pointerId) return;

      const dx = e.clientX - this.swipe.startX;
      const dy = e.clientY - this.swipe.startY;
      const now = performance.now();
      const dt = Math.max(8, now - this.swipe.lastTime);
      this.swipe.velocity = (e.clientX - this.swipe.lastX) / dt;
      this.swipe.lastX = e.clientX;
      this.swipe.lastTime = now;

      // Decide gesture intent: small movement or vertical inspect = 3D tilt, clear horizontal drag = swipe
      if (!this.swipe.lockedAxis && (Math.abs(dx) > 16 || Math.abs(dy) > 16)) {
        if (Math.abs(dx) > Math.abs(dy) * 1.18) {
          this.swipe.lockedAxis = 'swipe';
        } else {
          this.swipe.lockedAxis = 'tilt';
        }
      }

      if (this.swipe.lockedAxis === 'swipe') {
        const cardW = this.slots[1].cardEl.offsetWidth || 340;
        this.swipe.offset = Math.max(-1.15, Math.min(1.15, dx / (cardW * 0.92)));
        this.targetTilt.x = Math.max(-1, Math.min(1, -this.swipe.offset * 0.9));
        this.slots[1].haloEl.classList.remove('is-visible');
      } else {
        updateTiltFromEvent(e.clientX, e.clientY, true);
      }
    });

    vp.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      this.audio.unlock();
      vp.setPointerCapture(e.pointerId);
      vp.classList.add('is-dragging');

      this.swipe.active = true;
      this.swipe.pointerId = e.pointerId;
      this.swipe.startX = e.clientX;
      this.swipe.startY = e.clientY;
      this.swipe.lastX = e.clientX;
      this.swipe.lastTime = performance.now();
      this.swipe.velocity = 0;
      this.swipe.lockedAxis = null;

      updateTiltFromEvent(e.clientX, e.clientY, true);
    });

    const endDrag = (e) => {
      if (!this.swipe.active || e.pointerId !== this.swipe.pointerId) return;
      this.swipe.active = false;
      vp.classList.remove('is-dragging');
      this.slots[1].haloEl.classList.remove('is-visible');

      if (this.swipe.lockedAxis === 'swipe') {
        const off = this.swipe.offset;
        const vel = this.swipe.velocity; // px/ms
        if (off < -0.22 || vel < -0.45) {
          this.step(1);
        } else if (off > 0.22 || vel > 0.45) {
          this.step(-1);
        } else {
          this.swipe.targetOffset = 0;
        }
      }
      this.swipe.lockedAxis = null;
    };

    vp.addEventListener('pointerup', endDrag);
    vp.addEventListener('pointercancel', endDrag);

    vp.addEventListener('pointerleave', () => {
      this.isPointerOnCard = false;
      if (!this.swipe.active) {
        this.slots[1].haloEl.classList.remove('is-visible');
      }
    });

    // Optional subtle mobile gyroscope tilt
    window.addEventListener(
      'deviceorientation',
      (e) => {
        if (this.swipe.active || this.isPointerOnCard) return;
        if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
          this.targetTilt.x = Math.max(-1, Math.min(1, e.gamma / 28));
          this.targetTilt.y = Math.max(-1, Math.min(1, (e.beta - 42) / 28));
        }
      },
      { passive: true }
    );

    // Resize canvases cleanly on viewport change
    const onResize = () => {
      this.slots.forEach((s) => {
        const rect = s.cardEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          s.foil.resize(rect.width, rect.height);
        }
      });
      this.slots[1].handwriting.setText(GRANDMASTERS[this.index][this.lang].quote, { instant: true });
    };
    window.addEventListener('resize', onResize);
  }

  _loop(now) {
    const tSec = (now - this.t0) * 0.001;

    // Gentle living studio breath when idle so the metal foil stays alive
    if (!this.isPointerOnCard && !this.swipe.active) {
      this.targetTilt.x += (Math.sin(tSec * 0.65) * 0.24 - this.targetTilt.x) * 0.035;
      this.targetTilt.y += (Math.cos(tSec * 0.48) * 0.14 - this.targetTilt.y) * 0.035;
    }

    // Smooth critically damped tilt lerp
    this.tilt.x += (this.targetTilt.x - this.tilt.x) * 0.11;
    this.tilt.y += (this.targetTilt.y - this.tilt.y) * 0.11;

    // Smooth swipe carousel spring when not actively dragging
    if (!this.swipe.active) {
      this.swipe.offset += (this.swipe.targetOffset - this.swipe.offset) * 0.14;
      if (Math.abs(this.swipe.offset) < 0.001) this.swipe.offset = 0;
    }

    const offset = this.swipe.offset;
    const cardW = this.slots[1].cardEl.offsetWidth || 340;
    const spacing = cardW * 1.18;

    // Update ambient studio light position
    this.ambientGlow.style.setProperty('--glow-x', `${(52 + this.tilt.x * 14).toFixed(1)}%`);
    this.ambientGlow.style.setProperty('--glow-y', `${(40 + this.tilt.y * 12).toFixed(1)}%`);

    // Update dynamic RGB chromatic dispersion proportional to swipe travel (matches ref.mp4 00:00 & 00:07!)
    const absOff = Math.abs(offset);
    const chromaActive = absOff > 0.04;
    if (chromaActive) {
      const shift = Math.min(7.5, absOff * 8.5);
      const blurX = Math.min(3.4, absOff * 3.8);
      this.chromaL_R.setAttribute('dx', (-shift).toFixed(2));
      this.chromaL_GB.setAttribute('dx', shift.toFixed(2));
      this.chromaL_Blur.setAttribute('stdDeviation', `${blurX.toFixed(2)} 0.25`);
      this.chromaR_R.setAttribute('dx', shift.toFixed(2));
      this.chromaR_GB.setAttribute('dx', (-shift).toFixed(2));
      this.chromaR_Blur.setAttribute('stdDeviation', `${blurX.toFixed(2)} 0.25`);
    }

    // Position and render all 3 card slots
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      const pos = s.rel + offset; // 0 = dead center, -1 = left offscreen, +1 = right offscreen
      const dist = Math.abs(pos);

      const visible = dist < 1.28;
      s.slotEl.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) continue;

      // Carousel arc transform: gentle perspective yaw + scale recession as card leaves center
      const txPx = pos * spacing;
      const yawDeg = -pos * 26;
      const scale = Math.max(0.82, 1 - dist * 0.14);
      const opacity = Math.max(0, 1 - Math.pow(dist, 1.45) * 0.86);

      s.slotEl.style.transform = `translate3d(${txPx.toFixed(2)}px, 0, ${(-dist * 110).toFixed(1)}px) rotateY(${yawDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      s.slotEl.style.opacity = opacity.toFixed(3);

      // Apply prismatic RGB dispersion filter STRICTLY during active swipe motion (never on resting cards!)
      if (chromaActive && dist > 0.10) {
        s.slotEl.style.filter = pos < 0 ? 'url(#swipe-chroma-left)' : 'url(#swipe-chroma-right)';
      } else {
        s.slotEl.style.filter = 'none';
      }

      // Per-card 3D metallic tilt & specular light variables
      const localTx = s.rel === 0 ? this.tilt.x : -pos * 0.45;
      const localTy = s.rel === 0 ? this.tilt.y : 0.05;
      const rotY = localTx * 14.5;
      const rotX = -localTy * 11.5;

      s.cardEl.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      s.cardEl.style.setProperty('--tx', localTx.toFixed(3));
      s.cardEl.style.setProperty('--ty', localTy.toFixed(3));
      s.cardEl.style.setProperty('--spec-x', `${(54 + localTx * 42).toFixed(1)}%`);
      s.cardEl.style.setProperty('--spec-y', `${(34 + localTy * 40).toFixed(1)}%`);

      // Resize & draw WebGL holographic etched metal waves
      const rect = s.cardEl.getBoundingClientRect();
      if (rect.width > 10 && rect.height > 10) {
        s.foil.resize(rect.width, rect.height);
        s.foil.render(localTx, localTy, tSec);
      }
    }

    requestAnimationFrame(this._loop);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__chessCards = new ChessCardsApp();
});
