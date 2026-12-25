import { GRANDMASTERS, FOIL_GLYPHS, UI_COPY } from './data.js';
import { CurvedDeckRenderer } from './foil-shader.js';
import { HandwritingReveal } from './handwriting.js';
import { TactileAudio } from './audio.js';

const N = GRANDMASTERS.length;
const mod = (i, n) => ((i % n) + n) % n;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

const BIO_HANDOFF = 0.46;
const BIO_FLIP_LIFT = 1.055;
const BIO_ANIM_MS = 760;

const BIO_META_LABELS = {
  en: { years: 'Years', origin: 'Origin' },
  ru: { years: 'Годы', origin: 'Откуда' },
};

class ChessCardsApp {
  constructor() {
    this.index = 0;
    this.lang = this._detectInitialLang();
    this.view = 'card'; // 'card' | 'bio'
    this.audio = new TactileAudio();
    this._rafId = null;
    this._tick = this._tick.bind(this);
    this._transitionLockUntil = 0;

    // Single-progress driven Card <-> Biography 3D flip-and-expand choreography (0 = Card, 1 = Bio)
    this.bioProgress = 0;
    this.bioAnim = {
      active: false,
      startTime: 0,
      duration: BIO_ANIM_MS,
      from: 0,
      to: 0,
    };
    this._bioScrollFreeze = 0;
    this._cardCenter = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.46 };

    // Cached layout dimensions
    this.vpW = window.innerWidth;
    this.vpH = 540;
    this.cardW = 340;
    this.cardH = 490;

    // Dead-flat & motionless at rest; responds immediately to both touch and mouse
    this.tilt = { x: 0, y: 0 };
    this.targetTilt = { x: 0, y: 0 };
    this.haloPos = { x: 0.5, y: 0.5 };
    this.haloAlpha = 0;
    this.haloTargetAlpha = 0;
    this.isMouseHoveringCard = false;

    // Swipe & gesture state
    this.swipe = {
      offset: 0,
      velOffset: 0,
      targetOffset: 0,
    };

    this.gesture = {
      active: false,
      pointerId: null,
      pointerType: 'touch',
      inCard: false,
      mode: null, // 'tilt' | 'swipe' | 'bio-open' | null
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      lastTime: 0,
      vx: 0,
      vy: 0,
      holdTimer: null,
    };

    // Shell & Card Stage DOM
    this.appShell = document.getElementById('app-shell');
    this.cardStage = document.getElementById('card-stage');
    this.viewport = document.getElementById('deck-viewport');
    this.cardShadow = document.getElementById('card-shadow');
    this.deckCanvas = document.getElementById('deck-canvas');
    this.ambientGlow = document.getElementById('ambient-glow');
    this.deckFooter = document.getElementById('deck-footer');
    this.gmCaption = document.getElementById('gm-caption');
    this.gmName = document.getElementById('gm-name');
    this.gmSubtitle = document.getElementById('gm-subtitle');
    this.deckRail = document.getElementById('deck-rail');
    this.langSwitch = document.getElementById('lang-switch');
    this.soundBtn = document.getElementById('sound-btn');
    this.navPrev = document.getElementById('nav-prev');
    this.navNext = document.getElementById('nav-next');

    // Back-of-Card Biography DOM (no photo, no signature game)
    this.bioView = document.getElementById('bio-view');
    this.bioInner = document.getElementById('bio-inner');
    this.bioCardSheen = document.getElementById('bio-card-sheen');
    this.bioCardOrnament = document.getElementById('bio-card-ornament');
    this.bioBackTop = document.getElementById('bio-back-top');
    this.bioBackTopLabel = document.getElementById('bio-back-top-label');
    this.bioBackBottom = document.getElementById('bio-back-bottom');
    this.bioBackBottomLabel = document.getElementById('bio-back-bottom-label');
    this.bioTitle = document.getElementById('bio-title');
    this.bioName = document.getElementById('bio-name');
    this.bioLabelYears = document.getElementById('bio-label-years');
    this.bioLabelOrigin = document.getElementById('bio-label-origin');
    this.bioLabelElo = document.getElementById('bio-label-elo');
    this.bioLabelStyle = document.getElementById('bio-label-style');
    this.bioMetaYears = document.getElementById('bio-meta-years');
    this.bioMetaOrigin = document.getElementById('bio-meta-origin');
    this.bioMetaElo = document.getElementById('bio-meta-elo');
    this.bioMetaStyle = document.getElementById('bio-meta-style');
    this.bioLead = document.getElementById('bio-lead');
    this.bioParagraphs = document.getElementById('bio-paragraphs');
    this.bioMilestonesHeading = document.getElementById('bio-milestones-heading');
    this.bioMilestones = document.getElementById('bio-milestones');
    this.bioPrev = document.getElementById('bio-prev');
    this.bioPrevLabel = document.getElementById('bio-prev-label');
    this.bioPrevName = document.getElementById('bio-prev-name');
    this.bioNext = document.getElementById('bio-next');
    this.bioNextLabel = document.getElementById('bio-next-label');
    this.bioNextName = document.getElementById('bio-next-name');

    // Unified WebGL Curved Cylinder Renderer
    this.renderer = new CurvedDeckRenderer(this.deckCanvas, FOIL_GLYPHS);
    this.renderer.setAssetReadyCallback(() => {
      clearTimeout(this._rebakeTimer);
      this._rebakeTimer = setTimeout(() => {
        this._rebakeAllOverlays();
        this._renderScene();
      }, 24);
    });
    this.renderer.preloadPortraits(GRANDMASTERS);

    // 3 recycled card texture slots: prev (-1), active (0), next (+1)
    this.slots = [-1, 0, 1].map((rel) => this._createSlot(rel));

    this._buildRail();
    this._measureAndResize();
    this._bindEvents();
    this._syncLanguageUI();
    this._syncAllSlots({ animateQuote: false, keepSideQuotes: false });
    this._syncBio();
    this._applyBioProgress(0);
    this._renderScene();

    // Re-bake crisp overlays & run initial Caveat handwriting reveal once web fonts finish loading
    const onFontsReady = () => {
      this._rebakeAllOverlays();
      this.slots[1].showHw = true;
      this.slots[1].handwriting.setText(GRANDMASTERS[this.index][this.lang].quote, { instant: false });
      this._renderScene();
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onFontsReady);
    } else {
      setTimeout(onFontsReady, 220);
    }
  }

  _detectInitialLang() {
    try {
      const saved = localStorage.getItem('gm-cards-lang');
      if (saved === 'en' || saved === 'ru') return saved;
    } catch (_) {}
    return 'en';
  }

  _createSlot(rel) {
    const overlayCanvas = document.createElement('canvas');
    const hwCanvas = document.createElement('canvas');
    const slot = {
      rel,
      gmIndex: -1,
      gmId: null,
      renderedLang: null,
      seed: 1.0,
      brassTone: 0.0,
      showHw: rel === 0,
      overlayCanvas,
      hwCanvas,
      overlayTex: this.renderer.createTexture(),
      hwTex: this.renderer.createTexture(),
      uploadedHwVersion: -1,
      handwriting: null,
    };

    slot.handwriting = new HandwritingReveal(hwCanvas, {
      onFrame: () => {
        if (this.bioProgress < BIO_HANDOFF) this._wake();
      },
    });
    return slot;
  }

  _measureAndResize() {
    const vpRect = this.viewport.getBoundingClientRect();
    const vpW = Math.max(280, Math.round(vpRect.width || window.innerWidth));
    const vpH = Math.max(360, Math.round(vpRect.height || window.innerHeight * 0.65));

    const maxFromW = window.innerWidth - 52;
    const maxFromH = (window.innerHeight - 190) / 1.445;
    const cardW = Math.max(220, Math.min(352, Math.round(Math.min(maxFromW, maxFromH))));
    const cardH = Math.round(cardW * 1.445);

    this.vpW = vpW;
    this.vpH = vpH;
    this.cardW = cardW;
    this.cardH = cardH;
    this._cardCenter = {
      x: vpRect.left + vpRect.width * 0.5,
      y: vpRect.top + vpRect.height * 0.5,
    };
    this.renderer.resize(vpW, vpH, cardW, cardH);

    const hwBox = this.renderer.getHandwritingBox();
    for (let i = 0; i < this.slots.length; i++) {
      this.slots[i].handwriting.resize(hwBox.width, hwBox.height);
    }
  }

  _rebakeAllOverlays() {
    const ui = UI_COPY[this.lang];
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      if (s.gmIndex < 0) continue;
      const gm = GRANDMASTERS[mod(s.gmIndex, N)];
      this.renderer.bakeCardOverlay(s.overlayCanvas, gm, this.lang, ui);
      this.renderer.uploadTexture(s.overlayTex, s.overlayCanvas);
    }
  }

  _populateSlot(slot, gmIndex, { quoteMode = 'blank' } = {}) {
    const idx = mod(gmIndex, N);
    const gm = GRANDMASTERS[idx];
    const loc = gm[this.lang];
    const ui = UI_COPY[this.lang];

    const changedGm = slot.gmId !== gm.id;
    const changedLang = slot.renderedLang !== this.lang;

    slot.gmIndex = idx;
    slot.gmId = gm.id;
    slot.renderedLang = this.lang;
    slot.seed = gm.seed;
    slot.brassTone = gm.brassTone ?? 0;

    if (changedGm || changedLang) {
      this.renderer.bakeCardOverlay(slot.overlayCanvas, gm, this.lang, ui);
      this.renderer.uploadTexture(slot.overlayTex, slot.overlayCanvas);
    }

    if (quoteMode === 'animate') {
      slot.showHw = true;
      slot.handwriting.setText(loc.quote, { instant: false });
    } else if (quoteMode === 'instant') {
      slot.showHw = true;
      slot.handwriting.setText(loc.quote, { instant: true });
    } else {
      slot.showHw = false;
      slot.handwriting.clear();
    }
  }

  _syncAllSlots({ animateQuote = true, outgoingRel = 0 } = {}) {
    // Outgoing card keeps its already-written quote visible while curving away; incoming card stays blank until it lands!
    this._populateSlot(this.slots[0], this.index - 1, {
      quoteMode: outgoingRel === -1 ? 'instant' : 'blank',
    });
    this._populateSlot(this.slots[1], this.index, {
      quoteMode: animateQuote ? 'animate' : 'instant',
    });
    this._populateSlot(this.slots[2], this.index + 1, {
      quoteMode: outgoingRel === 1 ? 'instant' : 'blank',
    });

    const loc = GRANDMASTERS[this.index][this.lang];
    this.deckCanvas.setAttribute('aria-label', `${loc.name} — ${loc.bio.title}`);
    this._syncFooter();
  }

  _syncFooter() {
    const gm = GRANDMASTERS[this.index];
    const loc = gm[this.lang];

    this.gmCaption.classList.add('is-swapping');
    clearTimeout(this._captionTimer);
    this._captionTimer = setTimeout(() => {
      this.gmName.textContent = loc.name;
      this.gmSubtitle.textContent = loc.bio.title;
      this.gmCaption.classList.remove('is-swapping');
    }, 80);

    const pips = this.deckRail.querySelectorAll('.rail-pip');
    pips.forEach((pip, i) => {
      const active = i === this.index;
      pip.classList.toggle('is-active', active);
      pip.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  _syncBio() {
    const gm = GRANDMASTERS[this.index];
    const loc = gm[this.lang];
    const bio = loc.bio;
    const ui = UI_COPY[this.lang];
    const labels = BIO_META_LABELS[this.lang];

    this.bioTitle.textContent = bio.title;
    this.bioName.textContent = loc.name;

    this.bioLabelYears.textContent = labels.years;
    this.bioLabelOrigin.textContent = labels.origin;
    this.bioLabelElo.textContent = ui[gm.eloType];
    this.bioLabelStyle.textContent = ui.playingStyle;

    this.bioMetaYears.textContent = bio.years;
    this.bioMetaOrigin.textContent = loc.city;
    this.bioMetaElo.textContent = gm.elo;
    this.bioMetaStyle.textContent = bio.archetype;

    this.bioLead.textContent = bio.lead;

    this.bioParagraphs.innerHTML = '';
    bio.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      this.bioParagraphs.appendChild(p);
    });

    this.bioMilestonesHeading.textContent = ui.milestonesHeading;
    this.bioMilestones.innerHTML = '';
    bio.milestones.forEach((m) => {
      const li = document.createElement('li');
      li.className = 'bio-milestone-row';
      const yr = document.createElement('span');
      yr.className = 'bio-milestone-year';
      yr.textContent = m.year;
      const desc = document.createElement('span');
      desc.className = 'bio-milestone-text';
      desc.textContent = m.text;
      li.append(yr, desc);
      this.bioMilestones.appendChild(li);
    });

    const prevGm = GRANDMASTERS[mod(this.index - 1, N)][this.lang];
    const nextGm = GRANDMASTERS[mod(this.index + 1, N)][this.lang];
    this.bioPrevLabel.textContent = ui.prevBio;
    this.bioPrevName.textContent = prevGm.name;
    this.bioNextLabel.textContent = ui.nextBio;
    this.bioNextName.textContent = nextGm.name;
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

    this.navPrev.setAttribute('aria-label', ui.prevAria);
    this.navNext.setAttribute('aria-label', ui.nextAria);
    this.soundBtn.setAttribute('aria-label', this.audio.enabled ? ui.soundOn : ui.soundOff);
    this.bioBackTopLabel.textContent = ui.backToCard;
    this.bioBackBottomLabel.textContent = ui.backToCard;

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
    this._syncAllSlots({ animateQuote: this.view === 'card', outgoingRel: 0 });
    this._syncBio();
    this._wake();
  }

  step(delta) {
    if (!delta) return;
    this.audio.unlock();
    this.audio.playCardSwipe(delta > 0 ? 1 : -1);

    this.index = mod(this.index + delta, N);
    // Keep exact 3D cylinder continuity from mid-drag offset (zero visual pop!)
    this.swipe.offset = delta > 0
      ? Math.min(1.02, this.swipe.offset + 1)
      : Math.max(-1.02, this.swipe.offset - 1);
    this.swipe.targetOffset = 0;
    this.swipe.velOffset = 0;
    this.targetTilt.x = 0;
    this.targetTilt.y = 0;
    this.haloTargetAlpha = 0;

    this._syncAllSlots({
      animateQuote: this.view === 'card',
      outgoingRel: delta > 0 ? -1 : 1,
    });
    this._syncBio();
    this._wake();
  }

  jumpTo(targetIdx) {
    const clamped = mod(targetIdx, N);
    if (clamped === this.index) return;
    this.audio.unlock();
    this.audio.playDetent();
    const diff = clamped - this.index;
    const dir = diff > 0 ? 1 : -1;
    this.index = clamped;
    this.swipe.offset = dir * 0.92;
    this.swipe.targetOffset = 0;
    this.swipe.velOffset = 0;
    this.targetTilt.x = 0;
    this.targetTilt.y = 0;
    this.haloTargetAlpha = 0;

    this._syncAllSlots({ animateQuote: this.view === 'card', outgoingRel: -dir });
    this._syncBio();
    this._wake();
  }

  _refreshCardCenter() {
    const vpRect = this.viewport.getBoundingClientRect();
    if (vpRect.width > 0 && vpRect.height > 0) {
      this._cardCenter = {
        x: vpRect.left + vpRect.width * 0.5,
        y: vpRect.top + vpRect.height * 0.5,
      };
    }
  }

  _applyBioProgress(p) {
    const prog = clamp(p, 0, 1);

    // Card Stage chrome (caption, rail pips, desktop chevrons) softly glides & fades out
    const chromeAlpha = 1 - smoothstep(0.0, 0.24, prog);
    this.deckFooter.style.opacity = chromeAlpha.toFixed(3);
    this.deckFooter.style.transform = prog > 0.001
      ? `translate3d(0, ${((1 - chromeAlpha) * 18).toFixed(2)}px, 0)`
      : '';
    this.navPrev.style.opacity = chromeAlpha.toFixed(3);
    this.navNext.style.opacity = chromeAlpha.toFixed(3);

    if (prog <= 0.0005) {
      // Settled on Card Stage
      this.appShell.dataset.view = 'card';
      this.cardStage.setAttribute('aria-hidden', 'false');
      this.bioView.setAttribute('aria-hidden', 'true');
      this.bioView.classList.remove('is-animating', 'is-settled');
      this.bioView.style.cssText = '';
      this.bioInner.style.cssText = '';
      this._bioScrollFreeze = 0;
      return;
    }

    if (prog >= 0.9995) {
      // Settled on full-viewport scrollable Biography
      this.appShell.dataset.view = 'bio';
      this.cardStage.setAttribute('aria-hidden', 'true');
      this.bioView.setAttribute('aria-hidden', 'false');
      this.bioView.classList.remove('is-animating');
      this.bioView.classList.add('is-settled');
      this.bioView.style.cssText = '';
      this.bioInner.style.cssText = '';
      this._bioScrollFreeze = 0;
      return;
    }

    // Active flip-and-expand transition
    if (prog < BIO_HANDOFF) {
      // Phase A: Front WebGL card is flipping 0deg -> +90deg; back card stays hidden until exact edge-on handoff
      this.bioView.classList.remove('is-animating', 'is-settled');
      this.bioView.setAttribute('aria-hidden', 'true');
      this.cardStage.setAttribute('aria-hidden', 'false');
      return;
    }

    // Phase B: Back-of-card flips (-90deg -> 0deg) while expanding from exact card silhouette -> full viewport
    const winW = window.innerWidth;
    const winH = window.innerHeight;
    const v = clamp((prog - BIO_HANDOFF) / 0.38, 0, 1);
    const backDeg = -90 * (1 - Math.sin(v * Math.PI * 0.5));

    const eRaw = clamp((prog - BIO_HANDOFF) / (1 - BIO_HANDOFF), 0, 1);
    const expandT = eRaw < 0.5
      ? 2 * eRaw * eRaw
      : 1 - Math.pow(-2 * eRaw + 2, 2) / 2;

    const startW = this.cardW * BIO_FLIP_LIFT;
    const startH = this.cardH * BIO_FLIP_LIFT;
    const curW = lerp(startW, winW, expandT);
    const curH = lerp(startH, winH, expandT);
    const curCX = lerp(this._cardCenter.x, winW * 0.5, expandT);
    const curCY = lerp(this._cardCenter.y, winH * 0.5, expandT);
    const curLeft = curCX - curW * 0.5;
    const curTop = curCY - curH * 0.5;
    const curRadius = 26 * (1 - expandT);
    const perspPx = Math.round(Math.max(960, this.cardW * 3.1));

    const borderAlpha = clamp(1 - expandT * 1.15, 0, 1);
    const textAlpha = smoothstep(0.66, 0.96, prog);
    const stickyAlpha = smoothstep(0.90, 0.995, prog);
    const ornamentAlpha = (1 - smoothstep(0.62, 0.82, prog)) * smoothstep(BIO_HANDOFF, 0.54, prog);
    const sheenAlpha = Math.sin(v * Math.PI) * 0.9;
    const sheenPos = lerp(92, 8, v);

    this.bioView.classList.remove('is-settled');
    this.bioView.classList.add('is-animating');
    this.bioView.setAttribute('aria-hidden', 'false');
    this.cardStage.setAttribute('aria-hidden', 'true');

    this.bioView.style.left = `${curLeft.toFixed(2)}px`;
    this.bioView.style.top = `${curTop.toFixed(2)}px`;
    this.bioView.style.width = `${curW.toFixed(2)}px`;
    this.bioView.style.height = `${curH.toFixed(2)}px`;
    this.bioView.style.borderRadius = `${curRadius.toFixed(2)}px`;
    this.bioView.style.transform = `perspective(${perspPx}px) rotateY(${backDeg.toFixed(3)}deg)`;
    this.bioView.style.setProperty('--bio-border-alpha', borderAlpha.toFixed(3));
    this.bioView.style.setProperty('--bio-radius', `${curRadius.toFixed(2)}px`);
    this.bioView.style.setProperty('--bio-ornament-alpha', ornamentAlpha.toFixed(3));
    this.bioView.style.setProperty('--bio-sheen-alpha', sheenAlpha.toFixed(3));
    this.bioView.style.setProperty('--bio-sheen-pos', `${sheenPos.toFixed(1)}%`);
    this.bioView.style.setProperty('--bio-sticky-alpha', stickyAlpha.toFixed(3));

    const textLift = (1 - textAlpha) * 16;
    this.bioInner.style.width = `${winW}px`;
    this.bioInner.style.opacity = textAlpha.toFixed(3);
    this.bioInner.style.transform = `translate3d(-50%, ${(textLift - this._bioScrollFreeze).toFixed(2)}px, 0)`;
  }

  setBioProgress(p) {
    this.bioAnim.active = false;
    this._refreshCardCenter();
    const prog = clamp(p, 0, 1);
    this.bioProgress = prog;
    this.view = prog >= 0.5 ? 'bio' : 'card';
    if (prog > 0) {
      this.tilt.x = 0;
      this.tilt.y = 0;
      this.targetTilt.x = 0;
      this.targetTilt.y = 0;
      this.haloAlpha = 0;
      this.haloTargetAlpha = 0;
      this.swipe.offset = 0;
      this.swipe.targetOffset = 0;
      this.swipe.velOffset = 0;
    }
    this._applyBioProgress(prog);
    this._renderScene();
  }

  _animateBioTo(target, { playAudio = true } = {}) {
    const dest = target >= 0.5 ? 1 : 0;
    const from = this.bioProgress;
    const dist = Math.abs(dest - from);

    if (dest === 1) {
      if (this.bioProgress <= 0.001) {
        this._refreshCardCenter();
        this.bioView.scrollTop = 0;
        this._bioScrollFreeze = 0;
      }
      this.view = 'bio';
      this.targetTilt.x = 0;
      this.targetTilt.y = 0;
      this.haloTargetAlpha = 0;
      this.swipe.targetOffset = 0;
      this.swipe.offset = 0;
      this.swipe.velOffset = 0;
    } else {
      if (this.bioProgress >= 0.999) {
        this._refreshCardCenter();
        this._bioScrollFreeze = this.bioView.scrollTop || 0;
      }
      this.view = 'card';
    }

    if (dist < 0.001) {
      this.bioAnim.active = false;
      this.bioProgress = dest;
      this._applyBioProgress(dest);
      this._renderScene();
      return;
    }

    const duration = Math.max(280, Math.round(dist * BIO_ANIM_MS));
    this._transitionLockUntil = performance.now() + duration + 60;
    if (playAudio) {
      this.audio.unlock();
      this.audio.playPageFlip(dest === 1 ? 1 : -1);
    }

    this.bioAnim.active = true;
    this.bioAnim.startTime = performance.now();
    this.bioAnim.duration = duration;
    this.bioAnim.from = from;
    this.bioAnim.to = dest;
    this._wake();
  }

  openBio() {
    if (this.bioAnim.active && this.bioAnim.to === 1) return;
    if (this.view === 'bio' && this.bioProgress >= 0.999 && !this.bioAnim.active) return;
    this._animateBioTo(1, { playAudio: this.bioProgress < 0.5 });
  }

  openCard() {
    if (this.bioAnim.active && this.bioAnim.to === 0) return;
    if (this.view === 'card' && this.bioProgress <= 0.001 && !this.bioAnim.active) return;
    this._animateBioTo(0, { playAudio: this.bioProgress >= 0.5 });
  }

  _getCardRect() {
    const vp = this.viewport.getBoundingClientRect();
    const cx = vp.left + vp.width * 0.5;
    const cy = vp.top + vp.height * 0.5;
    return {
      left: cx - this.cardW * 0.5,
      top: cy - this.cardH * 0.5,
      width: this.cardW,
      height: this.cardH,
    };
  }

  _cardPoint(clientX, clientY) {
    const r = this._getCardRect();
    const u = (clientX - r.left) / r.width;
    const v = (clientY - r.top) / r.height;
    const inside = u >= -0.02 && u <= 1.02 && v >= -0.02 && v <= 1.02;
    const cu = Math.max(0, Math.min(1, u));
    const cv = Math.max(0, Math.min(1, v));
    return {
      inside,
      u: cu,
      v: cv,
      nx: cu * 2 - 1,
      ny: cv * 2 - 1,
    };
  }

  _applyTiltFromClient(clientX, clientY, showHalo) {
    const pt = this._cardPoint(clientX, clientY);
    this.targetTilt.x = pt.nx;
    this.targetTilt.y = pt.ny;
    if (showHalo) {
      this.haloPos.x = pt.u;
      this.haloPos.y = pt.v;
      this.haloTargetAlpha = 1;
    }
    this._wake();
  }

  _bindEvents() {
    // Shared top-right controls
    this.langSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-set-lang]');
      if (btn) this.setLanguage(btn.dataset.setLang);
    });

    this.soundBtn.addEventListener('click', () => {
      const next = !this.audio.enabled;
      this.audio.setEnabled(next);
      this.soundBtn.setAttribute('aria-pressed', String(next));
      const ui = UI_COPY[this.lang];
      this.soundBtn.setAttribute('aria-label', next ? ui.soundOn : ui.soundOff);
      if (next) this.audio.playDetent();
    });

    // Buttons for card navigation & Biography return
    this.navPrev.addEventListener('click', () => this.step(-1));
    this.navNext.addEventListener('click', () => this.step(1));
    this.bioBackTop.addEventListener('click', () => this.openCard());
    this.bioBackBottom.addEventListener('click', () => this.openCard());

    this.bioPrev.addEventListener('click', () => {
      this.step(-1);
      this.bioView.scrollTo({ top: 0, behavior: 'smooth' });
    });
    this.bioNext.addEventListener('click', () => {
      this.step(1);
      this.bioView.scrollTo({ top: 0, behavior: 'smooth' });
    });

    this.deckRail.addEventListener('click', (e) => {
      const pip = e.target.closest('[data-jump]');
      if (pip) this.jumpTo(Number(pip.dataset.jump));
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.step(1);
        if (this.view === 'bio') this.bioView.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.step(-1);
        if (this.view === 'bio') this.bioView.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'ArrowDown' && this.view === 'card') {
        e.preventDefault();
        this.openBio();
      } else if (e.key === 'Escape' && this.view === 'bio') {
        e.preventDefault();
        this.openCard();
      } else if (e.key === 'ArrowUp' && this.view === 'bio' && this.bioView.scrollTop <= 2) {
        e.preventDefault();
        this.openCard();
      }
    });

    // Mouse wheel / trackpad on Card Stage: vertical DOWN -> Bio, horizontal -> curved card swipe
    let cardWheelX = 0;
    let cardWheelY = 0;
    let cardWheelCooldown = 0;
    this.cardStage.addEventListener(
      'wheel',
      (e) => {
        if (this.view !== 'card') return;
        e.preventDefault();
        const now = performance.now();
        if (now < this._transitionLockUntil || now < cardWheelCooldown) return;

        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2) {
          cardWheelX += e.deltaX;
          cardWheelY = 0;
          if (Math.abs(cardWheelX) > 48) {
            this.step(cardWheelX > 0 ? 1 : -1);
            cardWheelX = 0;
            cardWheelCooldown = now + 380;
          }
        } else if (e.deltaY > 0) {
          cardWheelY += e.deltaY;
          cardWheelX = 0;
          if (cardWheelY > 34) {
            cardWheelY = 0;
            this.openBio();
          }
        } else {
          cardWheelY = 0;
        }
      },
      { passive: false }
    );

    // Mouse wheel / trackpad on Biography: scroll UP at top (scrollTop <= 2) -> smooth return to Card!
    let bioWheelUp = 0;
    this.bioView.addEventListener(
      'wheel',
      (e) => {
        if (this.view !== 'bio') return;
        const now = performance.now();
        if (now < this._transitionLockUntil) return;
        if (e.deltaY < 0 && this.bioView.scrollTop <= 2) {
          bioWheelUp += -e.deltaY;
          if (bioWheelUp > 26) {
            bioWheelUp = 0;
            e.preventDefault();
            this.openCard();
          }
        } else {
          bioWheelUp = 0;
        }
      },
      { passive: false }
    );

    // Native touch pull-down at top of Biography -> live interactive 3D contract & flip back to Card!
    let bioTouch = { active: false, startX: 0, startY: 0, lastY: 0, lastTime: 0, vy: 0, pulling: false };
    this.bioView.addEventListener(
      'touchstart',
      (e) => {
        if (this.view !== 'bio' || this.bioAnim.active || e.touches.length !== 1) return;
        const t = e.touches[0];
        bioTouch.active = this.bioView.scrollTop <= 2;
        bioTouch.startX = t.clientX;
        bioTouch.startY = t.clientY;
        bioTouch.lastY = t.clientY;
        bioTouch.lastTime = performance.now();
        bioTouch.vy = 0;
        bioTouch.pulling = false;
      },
      { passive: true }
    );

    this.bioView.addEventListener(
      'touchmove',
      (e) => {
        if (!bioTouch.active || this.view !== 'bio' || e.touches.length !== 1) return;
        const t = e.touches[0];
        const dx = t.clientX - bioTouch.startX;
        const dy = t.clientY - bioTouch.startY;
        const now = performance.now();
        const dt = Math.max(8, now - bioTouch.lastTime);
        bioTouch.vy = (t.clientY - bioTouch.lastY) / dt;
        bioTouch.lastY = t.clientY;
        bioTouch.lastTime = now;

        if (!bioTouch.pulling) {
          if (this.bioView.scrollTop > 2 || dy < -4) {
            bioTouch.active = false;
            return;
          }
          if (dy > 8 && dy > Math.abs(dx) * 1.1) {
            bioTouch.pulling = true;
            this._refreshCardCenter();
            this._bioScrollFreeze = 0;
            this.bioAnim.active = false;
          }
        }

        if (bioTouch.pulling) {
          e.preventDefault();
          const dragDist = Math.min(460, window.innerHeight * 0.62);
          this.bioProgress = clamp(1 - dy / dragDist, 0, 1);
          this._applyBioProgress(this.bioProgress);
          this._renderScene();
        }
      },
      { passive: false }
    );

    const endBioTouch = () => {
      if (!bioTouch.pulling) {
        bioTouch.active = false;
        return;
      }
      const vy = bioTouch.vy;
      bioTouch.active = false;
      bioTouch.pulling = false;

      if (this.bioProgress < 0.78 || vy > 0.35) {
        this._animateBioTo(0, { playAudio: true });
      } else {
        this._animateBioTo(1, { playAudio: false });
      }
    };
    this.bioView.addEventListener('touchend', endBioTouch, { passive: true });
    this.bioView.addEventListener('touchcancel', endBioTouch, { passive: true });

    // Desktop mouse hover tilt strictly scoped to the centered card rect
    this.cardStage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || this.view !== 'card' || this.bioProgress > 0.001 || this.gesture.active) return;
      if (Math.abs(this.swipe.offset) > 0.06) return;
      const pt = this._cardPoint(e.clientX, e.clientY);
      if (pt.inside) {
        this.isMouseHoveringCard = true;
        this.targetTilt.x = pt.nx;
        this.targetTilt.y = pt.ny;
        this._wake();
      } else if (this.isMouseHoveringCard) {
        this.isMouseHoveringCard = false;
        this.targetTilt.x = 0;
        this.targetTilt.y = 0;
        this._wake();
      }
    });

    this.cardStage.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse' || this.gesture.active) return;
      this.isMouseHoveringCard = false;
      this.targetTilt.x = 0;
      this.targetTilt.y = 0;
      this.haloTargetAlpha = 0;
      this._wake();
    });

    // Unified Touch + Mouse Press Gestures on Card Stage:
    // - Touch/press & hold (~170ms) on card -> 360° tactile 3D tilt + brass sheen + ring halo (ref.mp4!)
    // - Horizontal drag -> curved 3D cylindrical card swipe (ref.mp4!)
    // - Vertical UP drag -> live slide transition into Biography!
    this.cardStage.addEventListener('pointerdown', (e) => {
      if (this.view !== 'card' || this.bioAnim.active) return;
      if (e.button && e.button !== 0) return;
      if (e.target.closest('button, .topbar-controls')) return;

      this.audio.unlock();
      const pt = this._cardPoint(e.clientX, e.clientY);

      clearTimeout(this.gesture.holdTimer);
      this.gesture.active = true;
      this.gesture.pointerId = e.pointerId;
      this.gesture.pointerType = e.pointerType;
      this.gesture.inCard = pt.inside;
      this.gesture.mode = null;
      this.gesture.startX = e.clientX;
      this.gesture.startY = e.clientY;
      this.gesture.lastX = e.clientX;
      this.gesture.lastY = e.clientY;
      this.gesture.lastTime = performance.now();
      this.gesture.vx = 0;
      this.gesture.vy = 0;

      if (pt.inside) {
        this._applyTiltFromClient(e.clientX, e.clientY, true);
        // Holding finger or mouse on the card for 170ms locks 360° tilt-inspect mode (exact ref.mp4!)
        this.gesture.holdTimer = setTimeout(() => {
          if (this.gesture.active && !this.gesture.mode && this.gesture.inCard) {
            this.gesture.mode = 'tilt';
            try { this.cardStage.setPointerCapture(this.gesture.pointerId); } catch (_) {}
          }
        }, 170);
      }
    });

    this.cardStage.addEventListener('pointermove', (e) => {
      if (!this.gesture.active || e.pointerId !== this.gesture.pointerId) return;

      const dx = e.clientX - this.gesture.startX;
      const dy = e.clientY - this.gesture.startY;
      const now = performance.now();
      const dt = Math.max(8, now - this.gesture.lastTime);
      this.gesture.vx = (e.clientX - this.gesture.lastX) / dt;
      this.gesture.vy = (e.clientY - this.gesture.lastY) / dt;
      this.gesture.lastX = e.clientX;
      this.gesture.lastY = e.clientY;
      this.gesture.lastTime = now;

      if (!this.gesture.mode) {
        const dist = Math.hypot(dx, dy);
        if (dist <= 11) {
          if (this.gesture.inCard) {
            this._applyTiltFromClient(e.clientX, e.clientY, true);
          }
          return;
        }

        clearTimeout(this.gesture.holdTimer);
        if (Math.abs(dx) > Math.abs(dy) * 1.05) {
          this.gesture.mode = 'swipe';
          this.viewport.classList.add('is-dragging');
          this.targetTilt.x = 0;
          this.targetTilt.y = 0;
          this.haloTargetAlpha = 0;
          try { this.cardStage.setPointerCapture(e.pointerId); } catch (_) {}
        } else if (dy < -11) {
          this.gesture.mode = 'bio-open';
          this._refreshCardCenter();
          this.bioView.scrollTop = 0;
          this._bioScrollFreeze = 0;
          this.bioAnim.active = false;
          this.targetTilt.x = 0;
          this.targetTilt.y = 0;
          this.haloTargetAlpha = 0;
          try { this.cardStage.setPointerCapture(e.pointerId); } catch (_) {}
          this._wake();
        } else if (this.gesture.inCard) {
          this.gesture.mode = 'tilt';
          try { this.cardStage.setPointerCapture(e.pointerId); } catch (_) {}
        } else {
          this.gesture.active = false;
          return;
        }
      }

      if (this.gesture.mode === 'tilt') {
        this._applyTiltFromClient(e.clientX, e.clientY, true);
      } else if (this.gesture.mode === 'swipe') {
        this.swipe.offset = Math.max(-1.18, Math.min(1.18, dx / (this.cardW * 0.84)));
        this._wake();
      } else if (this.gesture.mode === 'bio-open') {
        const dragDist = Math.min(460, window.innerHeight * 0.62);
        this.bioProgress = clamp(-dy / dragDist, 0, 1);
        this._applyBioProgress(this.bioProgress);
        this._wake();
      }
    });

    const endGesture = (e) => {
      if (!this.gesture.active || e.pointerId !== this.gesture.pointerId) return;
      clearTimeout(this.gesture.holdTimer);
      const mode = this.gesture.mode;
      const vx = this.gesture.vx;
      const vy = this.gesture.vy;

      this.gesture.active = false;
      this.gesture.mode = null;
      this.viewport.classList.remove('is-dragging');
      this.haloTargetAlpha = 0;

      if (mode === 'swipe') {
        const off = this.swipe.offset;
        if (off < -0.18 || vx < -0.35) {
          this.step(1);
        } else if (off > 0.18 || vx > 0.35) {
          this.step(-1);
        } else {
          this.swipe.targetOffset = 0;
          this._wake();
        }
      } else if (mode === 'bio-open') {
        if (this.bioProgress > 0.24 || vy < -0.35) {
          this._animateBioTo(1, { playAudio: true });
        } else {
          this._animateBioTo(0, { playAudio: false });
        }
      }

      if (e.pointerType !== 'mouse' || !this.isMouseHoveringCard) {
        this.targetTilt.x = 0;
        this.targetTilt.y = 0;
      }
      this._wake();
    };

    this.cardStage.addEventListener('pointerup', endGesture);
    this.cardStage.addEventListener('pointercancel', endGesture);

    window.addEventListener('resize', () => {
      this._measureAndResize();
      this._rebakeAllOverlays();
      const gm = GRANDMASTERS[this.index][this.lang];
      this.slots[1].handwriting.setText(gm.quote, { instant: true });
      this._applyBioProgress(this.bioProgress);
      this._renderScene();
    });
  }

  _wake() {
    if (this._rafId === null) {
      this._rafId = requestAnimationFrame(this._tick);
    }
  }

  _tick(now) {
    this._rafId = null;

    // Advance Card <-> Biography 3D flip-and-expand animation
    if (this.bioAnim.active) {
      const elapsed = Math.max(0, (now || performance.now()) - this.bioAnim.startTime);
      const t = clamp(elapsed / this.bioAnim.duration, 0, 1);
      const eased = t * t * (3 - 2 * t);
      this.bioProgress = lerp(this.bioAnim.from, this.bioAnim.to, eased);
      if (t >= 1) {
        this.bioProgress = this.bioAnim.to;
        this.bioAnim.active = false;
      }
      this._applyBioProgress(this.bioProgress);
    }

    // Smooth critically damped tilt settle
    const tiltEase = (this.gesture.mode === 'tilt' || this.isMouseHoveringCard) ? 0.20 : 0.14;
    this.tilt.x += (this.targetTilt.x - this.tilt.x) * tiltEase;
    this.tilt.y += (this.targetTilt.y - this.tilt.y) * tiltEase;

    // Smooth touch halo fade
    this.haloAlpha += (this.haloTargetAlpha - this.haloAlpha) * 0.22;
    if (Math.abs(this.haloTargetAlpha - this.haloAlpha) < 0.004) {
      this.haloAlpha = this.haloTargetAlpha;
    }

    // Silky spring for curved cylinder transition (~420ms sculptural arc, matching ref.mp4 tempo)
    const isSwiping = this.gesture.active && this.gesture.mode === 'swipe';
    if (!isSwiping) {
      const force = (this.swipe.targetOffset - this.swipe.offset) * 0.145;
      this.swipe.velOffset = (this.swipe.velOffset + force) * 0.72;
      this.swipe.offset += this.swipe.velOffset;
    }

    const tiltDiff = Math.hypot(this.targetTilt.x - this.tilt.x, this.targetTilt.y - this.tilt.y);
    const offDiff = Math.abs(this.swipe.targetOffset - this.swipe.offset) + Math.abs(this.swipe.velOffset);

    if (!isSwiping && offDiff < 0.0012) {
      this.swipe.offset = this.swipe.targetOffset;
      this.swipe.velOffset = 0;
    }
    if (tiltDiff < 0.0008 && Math.abs(this.targetTilt.x) < 0.0008 && Math.abs(this.targetTilt.y) < 0.0008) {
      this.tilt.x = 0;
      this.tilt.y = 0;
      this.targetTilt.x = 0;
      this.targetTilt.y = 0;
    } else if (tiltDiff < 0.0008) {
      this.tilt.x = this.targetTilt.x;
      this.tilt.y = this.targetTilt.y;
    }

    this._renderScene();

    const needsMore =
      this.bioAnim.active ||
      isSwiping ||
      Math.hypot(this.targetTilt.x - this.tilt.x, this.targetTilt.y - this.tilt.y) >= 0.0008 ||
      Math.abs(this.swipe.targetOffset - this.swipe.offset) + Math.abs(this.swipe.velOffset) >= 0.0012 ||
      Math.abs(this.haloTargetAlpha - this.haloAlpha) >= 0.004;

    if (needsMore) {
      this._rafId = requestAnimationFrame(this._tick);
    }
  }

  _renderScene() {
    // Re-upload any handwriting canvas that advanced a stroke frame (zero cost once reveal finishes!)
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      if (s.uploadedHwVersion !== s.handwriting.version) {
        s.uploadedHwVersion = s.handwriting.version;
        this.renderer.uploadTexture(s.hwTex, s.hwCanvas);
      }
    }

    const p = this.bioProgress;
    const tiltMag = Math.min(1, Math.hypot(this.tilt.x, this.tilt.y));
    const flipGlowBoost = Math.sin(clamp(p / 0.9, 0, 1) * Math.PI) * 0.16;
    this.ambientGlow.style.setProperty('--glow-x', `${(50 + this.tilt.x * 16).toFixed(1)}%`);
    this.ambientGlow.style.setProperty('--glow-y', `${(44 + this.tilt.y * 12).toFixed(1)}%`);
    this.ambientGlow.style.setProperty('--glow-opacity', (0.48 + tiltMag * 0.44 + flipGlowBoost).toFixed(3));

    // Gently fade floor shadow behind center card while curving away or flipping into Biography
    const swipeShadow = Math.max(0, 1 - Math.abs(this.swipe.offset) * 2.2);
    const flipShadow = 1 - smoothstep(0.0, BIO_HANDOFF, p);
    this.cardShadow.style.opacity = (swipeShadow * flipShadow).toFixed(3);

    // Front card WebGL flip kinematics: 0 -> +PI/2 over p in [0, 0.46], hidden once handed off to card back
    let flipY = 0;
    let flipScale = 1;
    let deckAlpha = 1;
    if (p >= BIO_HANDOFF) {
      deckAlpha = 0;
    } else if (p > 0.0005) {
      const u = clamp(p / BIO_HANDOFF, 0, 1);
      flipY = (Math.PI * 0.5) * (1 - Math.cos(u * Math.PI * 0.5));
      flipScale = 1 + (BIO_FLIP_LIFT - 1) * Math.sin(u * Math.PI * 0.5);
    }

    this.renderer.renderScene({
      slots: this.slots,
      offset: this.swipe.offset,
      tiltX: this.tilt.x,
      tiltY: this.tilt.y,
      haloPos: this.haloPos,
      haloAlpha: this.haloAlpha,
      flipY,
      flipScale,
      deckAlpha,
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__chessCards = new ChessCardsApp();
});
