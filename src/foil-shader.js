/**
 * Real-time WebGL 3D Curved Cylinder Deck Renderer (Ebony & Brass).
 * - Renders all visible grandmaster cards onto a single hardware-accelerated WebGL canvas
 * - Motionless refined static 3D resting poise (matching ref.mp4) with tactile 3D pointer/touch tilt
 * - Full-width convex cylindrical curvature during horizontal swipes (flatHalf = 0, cylR = 0.88 W)
 *   blended smoothly across a wide curve (0..0.62) for sculptural arc bending with zero snap/pop,
 *   plus depth-of-field blur, subtle chromatic fringe & rim fade
 * - Live procedural micro-etched antique-brass guilloché shader + crisp 2x portrait/typography
 *   composite + live animated Caveat handwriting layer + interactive touch halo ring
 * - Includes lightweight Canvas 2D fallback if WebGL is unavailable
 */

const TEXT_GLYPH_SPECS = {
  e4: { text: '1.e4', size: 22, style: '700', family: "'Cormorant Garamond', Georgia, serif" },
  d4: { text: '1.d4', size: 22, style: '700', family: "'Cormorant Garamond', Georgia, serif" },
  sicilian: { text: 'c5', size: 25, style: 'italic 700', family: "'Cormorant Garamond', Georgia, serif" },
  nf3: { text: 'Nf3', size: 21, style: '700', family: "'Cormorant Garamond', Georgia, serif" },
  nf6: { text: 'Nf6', size: 21, style: '700', family: "'Cormorant Garamond', Georgia, serif" },
  brilliant: { text: '!!', size: 27, style: '700', family: "'Cormorant Garamond', Georgia, serif" },
  checkmate: { text: '#', size: 26, style: '700', family: "'Cormorant Garamond', Georgia, serif" },
  one_zero: { text: '1–0', size: 15, style: '700', family: "'JetBrains Mono', monospace" },
  six_zero: { text: '6–0', size: 15, style: '700', family: "'JetBrains Mono', monospace" },
  sacrifice: { text: 'Q×', size: 21, style: '700', family: "'Cormorant Garamond', Georgia, serif" },
};

const VERT_SRC = `
precision highp float;

attribute vec2 a_uv; // u in [0,1] left->right, v in [0,1] top->bottom

uniform vec2 u_vpSize;
uniform vec2 u_cardSize;
uniform float u_pos;       // rel + offset
uniform float u_offset;    // global carousel offset
uniform float u_isCenter;  // 1.0 for active slot, 0.0 for side slots
uniform vec2 u_tilt;       // interactive tilt (-1..+1)
uniform float u_flipY;     // front-face 3D flip angle (rad, 0..PI/2)
uniform float u_flipScale; // subtle physical lift during flip (1.0..1.055)

varying vec2 v_uv;
varying float v_theta;     // local cylinder wrap angle (rad)
varying float v_poise;     // resting 3D poise weight (0..1)

vec3 cylMap(float xFlat, float y, float flatHalf, float cylR, out float outTheta) {
  float absX = abs(xFlat);
  float sgn = xFlat < 0.0 ? -1.0 : 1.0;
  float excess = max(0.0, absX - flatHalf);
  float rawTheta = excess / max(cylR, 1.0);
  float clampedTheta = min(rawTheta, 1.50);
  outTheta = sgn * rawTheta;
  if (excess <= 0.0) {
    return vec3(xFlat, y, 0.0);
  }
  return vec3(
    sgn * (flatHalf + cylR * sin(clampedTheta)),
    y,
    cylR * (cos(clampedTheta) - 1.0)
  );
}

void main() {
  v_uv = a_uv;

  float W = u_cardSize.x;
  float H = u_cardSize.y;

  // Local card coordinates (origin at card center, Y up)
  float lx = (a_uv.x - 0.5) * W;
  float ly = (0.5 - a_uv.y) * H;

  // Full-width convex cylinder (flatHalf = 0.0) blended smoothly across a wide 0..0.62 curve:
  // mid-swipe visibly arcs in 3D while landing glides smoothly to flat resting poise with zero snap.
  float spacing = W * 1.24;
  float cylR = W * 0.88;

  float centerXFlat = u_pos * spacing;
  float xFlat = centerXFlat + lx;
  float bendAmt = smoothstep(0.0, 0.62, abs(u_pos));

  float vTheta;
  vec3 pCyl = cylMap(xFlat, ly, 0.0, cylR, vTheta);
  float cTheta;
  vec3 pCylCenter = cylMap(centerXFlat, 0.0, 0.0, cylR, cTheta);

  vec3 pFlat = vec3(xFlat, ly, 0.0);
  vec3 pFlatCenter = vec3(centerXFlat, 0.0, 0.0);

  vec3 p = mix(pFlat, pCyl, bendAmt);
  vec3 pCenter = mix(pFlatCenter, pCylCenter, bendAmt);

  // Smoothly engage static 3D resting poise (matching ref.mp4) and interactive tilt around card center
  float flipAmt = u_isCenter > 0.5 ? smoothstep(0.0, 0.18, abs(u_flipY)) : 0.0;
  float poiseAmt = (1.0 - smoothstep(0.0, 0.65, abs(u_pos))) * (1.0 - flipAmt);
  float tiltStrength = u_isCenter * (1.0 - smoothstep(0.0, 0.35, abs(u_pos))) * (1.0 - flipAmt);

  // Refined static resting poise matching ref.mp4 (00:00.750-00:00.917, 00:07.750-00:08.000):
  // subtle counterclockwise roll (+2.3 deg Y-up), gentle 3D yaw (-6 deg) and pitch (+3.5 deg)
  float rotZ = 0.040 * poiseAmt;
  float rotY = -0.105 * poiseAmt + u_tilt.x * 0.245 * tiltStrength;
  float rotX = 0.061 * poiseAmt - u_tilt.y * 0.195 * tiltStrength;

  if (abs(rotZ) > 0.0001 || abs(rotY) > 0.0001 || abs(rotX) > 0.0001) {
    vec3 lp = p - pCenter;

    float cz = cos(rotZ);
    float sz = sin(rotZ);
    vec3 pz = vec3(lp.x * cz - lp.y * sz, lp.x * sz + lp.y * cz, lp.z);

    float cx = cos(rotX);
    float sx = sin(rotX);
    vec3 px = vec3(pz.x, pz.y * cx - pz.z * sx, pz.y * sx + pz.z * cx);

    float cy = cos(rotY);
    float sy = sin(rotY);
    vec3 py = vec3(px.x * cy + px.z * sy, px.y, -px.x * sy + px.z * cy);

    p = pCenter + py;
  }

  v_theta = vTheta * bendAmt;
  v_poise = poiseAmt;

  // 3D front-face flip rotation (0 -> +PI/2) with subtle physical lift for Biography transition
  if (u_isCenter > 0.5 && abs(u_flipY) > 0.0001) {
    float cf = cos(u_flipY);
    float sf = sin(u_flipY);
    vec3 pf = p * u_flipScale;
    p = vec3(
      pf.x * cf + pf.z * sf,
      pf.y,
      -pf.x * sf + pf.z * cf
    );
  }

  // Perspective camera: sculpted arc during swipe, matching CSS perspective during 3D card flip
  float swipeCamZ = W * 1.88;
  float flipCamZ = max(960.0, W * 3.10);
  float camZ = mix(swipeCamZ, flipCamZ, flipAmt);
  float persp = camZ / max(camZ - p.z, 1.0);

  vec2 screenPx = p.xy * persp;
  vec2 ndc = (screenPx * 2.0) / max(u_vpSize, vec2(1.0));
  gl_Position = vec4(ndc, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

varying vec2 v_uv;      // (0,0) top-left, (1,1) bottom-right
varying float v_theta;  // local bend angle in radians
varying float v_poise;  // resting 3D poise weight (0..1)

uniform sampler2D u_cardTex;
uniform sampler2D u_hwTex;
uniform vec4 u_hwRect;     // (left, top, width, height) in card UV [0..1]
uniform vec2 u_cardSize;   // (cardW, cardH) in CSS px
uniform float u_radius;    // border-radius in CSS px
uniform vec2 u_tilt;
uniform float u_seed;
uniform float u_brassTone;
uniform float u_showHw;    // 1.0 to show handwriting texture, 0.0 to hide
uniform float u_alpha;     // slot visibility opacity (0..1)
uniform vec2 u_haloPos;    // normalized card UV (0..1)
uniform float u_haloAlpha; // 0..1
uniform float u_flipY;     // front-face 3D flip angle (drives live brass sheen sweep!)
uniform float u_lightMode; // 0.0 = Ebony & Brass, 1.0 = Ivory & Burnished Brass

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec4 sampleCardBlurred(vec2 uv, float blurAmt) {
  if (blurAmt < 0.01) {
    return texture2D(u_cardTex, uv);
  }
  float bx = blurAmt * 0.0135;
  float by = blurAmt * 0.0036;
  float chroma = blurAmt * 0.0068;

  // 5-tap directional depth-of-field blur with subtle chromatic fringe on the curved edge
  vec4 c0 = texture2D(u_cardTex, uv);
  vec4 cL1 = texture2D(u_cardTex, clamp(uv - vec2(bx, 0.0), 0.0, 1.0));
  vec4 cR1 = texture2D(u_cardTex, clamp(uv + vec2(bx, 0.0), 0.0, 1.0));
  vec4 cL2 = texture2D(u_cardTex, clamp(uv - vec2(bx * 2.0, by), 0.0, 1.0));
  vec4 cR2 = texture2D(u_cardTex, clamp(uv + vec2(bx * 2.0, -by), 0.0, 1.0));

  vec4 avg = c0 * 0.30 + (cL1 + cR1) * 0.22 + (cL2 + cR2) * 0.13;

  // Subtle photographic lens dispersion (warm R shift / cool B shift on receding rim)
  vec4 cRCh = texture2D(u_cardTex, clamp(uv + vec2(chroma, 0.0), 0.0, 1.0));
  vec4 cBCh = texture2D(u_cardTex, clamp(uv - vec2(chroma, 0.0), 0.0, 1.0));
  vec3 rgb = mix(avg.rgb, vec3(cRCh.r, avg.g, cBCh.b), 0.62 * blurAmt);
  float a = max(avg.a, max(cRCh.a, cBCh.a) * 0.55 * blurAmt);

  return vec4(rgb, a);
}

vec4 sampleHwBlurred(vec2 hwUv, float blurAmt) {
  if (blurAmt < 0.01) {
    return texture2D(u_hwTex, hwUv);
  }
  float bx = blurAmt * 0.018;
  float chroma = blurAmt * 0.009;
  vec4 c0 = texture2D(u_hwTex, hwUv);
  vec4 cL = texture2D(u_hwTex, clamp(hwUv - vec2(bx, 0.0), 0.0, 1.0));
  vec4 cR = texture2D(u_hwTex, clamp(hwUv + vec2(bx, 0.0), 0.0, 1.0));
  vec4 avg = c0 * 0.44 + (cL + cR) * 0.28;
  vec4 cRCh = texture2D(u_hwTex, clamp(hwUv + vec2(chroma, 0.0), 0.0, 1.0));
  vec4 cBCh = texture2D(u_hwTex, clamp(hwUv - vec2(chroma, 0.0), 0.0, 1.0));
  float a = max(avg.a, max(cRCh.a, cBCh.a) * 0.55 * blurAmt);
  return vec4(mix(avg.rgb, vec3(cRCh.r, avg.g, cBCh.b), 0.62 * blurAmt), a);
}

void main() {
  float bend = abs(v_theta);
  if (bend > 1.52) discard;

  // Exact rounded rectangle SDF in CSS pixels
  vec2 pPx = (v_uv - 0.5) * u_cardSize;
  float d = sdRoundedBox(pPx, u_cardSize * 0.5, u_radius);
  float cardMask = 1.0 - smoothstep(-0.75, 0.75, d);
  if (cardMask <= 0.001) discard;

  // Flip Y so uvY = 1 at top of card (matches original guilloché shader orientation)
  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
  float aspect = u_cardSize.x / max(u_cardSize.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  // Effective tilt combines interactive pointer/touch tilt + resting poise light catch + cylinder + flip sweep
  vec2 effTilt = u_tilt + vec2(0.11, -0.06) * v_poise + vec2(sin(v_theta) * 0.56 + sin(u_flipY) * 1.12, 0.0);
  float tiltMag = min(1.35, length(effTilt));

  // Layer 1: Matte ebony or archival ivory base + micro-etched antique brass guilloché waves
  vec3 baseDark = mix(vec3(0.035, 0.027, 0.023), vec3(0.064, 0.050, 0.041), smoothstep(0.05, 0.92, uv.y));
  vec3 baseLight = mix(vec3(0.922, 0.888, 0.828), vec3(0.974, 0.955, 0.918), smoothstep(0.05, 0.92, uv.y));

  float s = u_seed;
  vec2 q = p * 2.3;
  float warp1 = sin(q.x * 2.2 + s + 0.55 * sin(q.y * 2.6 - s * 0.7)) * 0.35;
  float warp2 = cos(q.y * 2.8 - s * 1.1 + 0.6 * cos(q.x * 2.2 + s)) * 0.28;

  float phaseA = (uv.y * 1.04 + warp1 * 0.25 + warp2 * 0.13 + effTilt.x * 0.014) * 250.0;
  float rA = smoothstep(0.32, 0.92, 0.5 + 0.5 * sin(phaseA));
  rA = rA * rA;

  float phaseB = (uv.y * 0.86 - uv.x * 0.24 + warp2 * 0.26 - effTilt.y * 0.011) * 208.0;
  float rB = smoothstep(0.38, 0.94, 0.5 + 0.5 * sin(phaseB));
  rB = rB * rB * rB;

  float grooves = max(rA, rB * 0.58);

  vec2 dR = (uv - vec2(0.76, 0.74)) * vec2(1.15, 1.0);
  vec2 dT = (uv - vec2(0.52, 0.86)) * vec2(1.08, 1.2);
  vec2 dL = (uv - vec2(0.18, 0.66)) * vec2(1.18, 1.05);
  float waveRegion = clamp(
    exp(-dot(dR, dR) * 8.8) * 1.2 +
    exp(-dot(dT, dT) * 10.8) * 0.88 +
    exp(-dot(dL, dL) * 9.8) * 0.76,
    0.0, 1.0
  ) * smoothstep(0.28, 0.54, uv.y);

  vec2 l1 = (uv - vec2(0.68 + effTilt.x * 0.46, 0.74 - effTilt.y * 0.38)) * vec2(1.08, 1.25);
  vec2 l2 = (uv - vec2(0.22 - effTilt.x * 0.34, 0.66 + effTilt.y * 0.30)) * vec2(1.2, 1.2);
  float spec1 = exp(-dot(l1, l1) * 7.4);
  float spec2 = exp(-dot(l2, l2) * 8.8) * 0.56;

  float ribbon = dot(uv - 0.5, vec2(0.72, 0.68) + effTilt * 0.38) * 4.6 + effTilt.x * 2.1 - effTilt.y * 1.7 + warp1 * 1.6;

  float tone = clamp(u_brassTone, -1.0, 1.0);
  vec3 cShift = vec3(0.032 * tone, 0.038 * tone, 0.062 * tone);
  vec3 cBrass     = clamp(vec3(0.77, 0.61, 0.35) + cShift * 0.8, 0.0, 1.0);
  vec3 cChampagne = clamp(vec3(0.93, 0.81, 0.57) + cShift * 0.5, 0.0, 1.0);
  vec3 cBronze    = clamp(vec3(0.55, 0.39, 0.20) - cShift * 0.4, 0.0, 1.0);

  vec3 foilColor = mix(cBronze, cBrass, 0.5 + 0.5 * sin(ribbon));
  foilColor = mix(foilColor, cChampagne, (0.5 + 0.5 * cos(ribbon * 1.3 + 0.9)) * (0.30 + 0.42 * tiltMag));
  foilColor = mix(foilColor, cChampagne * 1.05, spec1 * spec1 * (0.24 + 0.52 * tiltMag));

  float lightEnergy = (0.26 + (spec1 * 0.95 + spec2 * 0.62) * (0.42 + tiltMag * 0.92)) * waveRegion;
  vec3 etchedFoil = foilColor * grooves * lightEnergy * 0.90;
  vec3 ambientFoil = foilColor * waveRegion * (0.022 + (spec1 * 0.058 + spec2 * 0.03) * tiltMag);

  vec2 dS = (uv - vec2(0.5 + effTilt.x * 0.45, 0.52 - effTilt.y * 0.45)) * vec2(1.0, 1.28);
  float sheenSpot = exp(-dot(dS, dS) * 2.8);
  vec3 metalSheenDark = vec3(0.11, 0.084, 0.052) * sheenSpot * (0.14 + 0.52 * tiltMag);

  vec3 darkColor = baseDark + metalSheenDark + ambientFoil + etchedFoil;
  darkColor = mix(baseDark + metalSheenDark * 0.35, darkColor, smoothstep(0.08, 0.35, uv.y));

  // Light theme: hot-stamped burnished brass & champagne foil on warm ivory paper
  vec3 foilInkLight = mix(vec3(0.64, 0.48, 0.23), vec3(0.84, 0.68, 0.38), 0.5 + 0.5 * sin(ribbon));
  foilInkLight = mix(foilInkLight, vec3(0.95, 0.86, 0.64), spec1 * (0.35 + 0.45 * tiltMag));
  float lightGrooveAmt = clamp(grooves * waveRegion * (0.24 + (spec1 * 0.34 + spec2 * 0.22) * (0.55 + tiltMag * 0.7)), 0.0, 0.72);
  vec3 lightColor = mix(baseLight, foilInkLight, lightGrooveAmt);
  lightColor = mix(lightColor, vec3(0.86, 0.75, 0.54), waveRegion * 0.085);
  lightColor += vec3(0.04, 0.034, 0.020) * sheenSpot * (0.25 + 0.65 * tiltMag);
  lightColor = mix(baseLight, lightColor, smoothstep(0.08, 0.35, uv.y));

  vec3 color = mix(darkColor, clamp(lightColor, 0.0, 1.0), u_lightMode);

  // Layer 2: Crisp 2x Card Overlay (premultiplied alpha -> zero edge fringing!)
  float blurAmt = smoothstep(0.32, 1.24, bend);
  vec4 overlay = sampleCardBlurred(v_uv, blurAmt);
  color = color * (1.0 - overlay.a) + overlay.rgb;

  // Layer 3: Live Caveat handwriting reveal canvas (premultiplied alpha)
  if (u_showHw > 0.5) {
    vec2 hwUv = (v_uv - u_hwRect.xy) / u_hwRect.zw;
    if (hwUv.x >= 0.0 && hwUv.x <= 1.0 && hwUv.y >= 0.0 && hwUv.y <= 1.0) {
      vec4 hw = sampleHwBlurred(hwUv, blurAmt);
      color = color * (1.0 - hw.a) + hw.rgb;
    }
  }

  // Layer 4: Interactive warm champagne-brass specular glare
  vec2 specCenter = vec2(0.5 + effTilt.x * 0.44, 0.34 + effTilt.y * 0.40);
  vec2 specDiff = (v_uv - specCenter) * vec2(aspect, 1.0);
  float glareSpot = exp(-dot(specDiff, specDiff) * 5.8);
  float diag = dot(v_uv - 0.5, vec2(0.62 + effTilt.x * 0.25, 0.78));
  float diagBand = exp(-pow(diag - effTilt.x * 0.12, 2.0) * 32.0);
  vec3 glareDark = (vec3(0.94, 0.84, 0.62) * glareSpot * 0.19 + vec3(0.90, 0.78, 0.54) * diagBand * 0.055)
                 * (0.12 + tiltMag * 0.55);
  vec3 glareLight = (vec3(1.0, 0.97, 0.90) * glareSpot * 0.24 + vec3(0.96, 0.88, 0.70) * diagBand * 0.09)
                  * (0.14 + tiltMag * 0.60);
  color = color + mix(glareDark, glareLight, u_lightMode) * (1.0 - color);

  // Layer 5: Crisp 1.3px Antique Brass Bevel Rim
  float bevelMask = smoothstep(-2.1, -0.55, d) * smoothstep(0.75, -0.25, d);
  float bevelGlow = exp(-dot(specDiff, specDiff) * 3.8);
  vec3 bevelColDark = mix(
    vec3(0.42, 0.33, 0.21),
    vec3(0.95, 0.84, 0.60),
    clamp(0.18 + bevelGlow * (0.28 + tiltMag * 0.72), 0.0, 1.0)
  );
  vec3 bevelColLight = mix(
    vec3(0.66, 0.52, 0.30),
    vec3(0.96, 0.87, 0.64),
    clamp(0.24 + bevelGlow * (0.28 + tiltMag * 0.68), 0.0, 1.0)
  );
  vec3 bevelCol = mix(bevelColDark, bevelColLight, u_lightMode);
  float bevelStrength = mix(0.28, 0.54, u_lightMode) + bevelGlow * (0.24 + tiltMag * 0.52);
  color = mix(color, bevelCol, bevelMask * clamp(bevelStrength, 0.0, 1.0));

  // Layer 6: Tactile Touch / Pointer Halo Ring (matches ref.mp4 00:02.667-00:05.833)
  if (u_haloAlpha > 0.005) {
    vec2 hPx = (v_uv - u_haloPos) * u_cardSize;
    float hDist = length(hPx);
    float ringRadius = 26.0;
    float ring = 1.0 - smoothstep(0.6, 2.1, abs(hDist - ringRadius));
    float fill = smoothstep(ringRadius, 0.0, hDist) * 0.16;
    vec3 haloCol = mix(vec3(0.96, 0.90, 0.76), vec3(0.54, 0.39, 0.17), u_lightMode);
    color = mix(color, haloCol, clamp(fill + ring * 0.58, 0.0, 1.0) * u_haloAlpha);
  }

  // Sculptural cylinder edge dimming & seamless fade into background
  float rimShade = mix(1.0, mix(0.36, 0.78, u_lightMode), smoothstep(0.50, 1.38, bend));
  float flipShade = mix(1.0, mix(0.72, 0.88, u_lightMode), smoothstep(0.45, 1.52, abs(u_flipY)));
  float rimAlpha = smoothstep(1.52, 1.18, bend);
  float finalAlpha = cardMask * rimAlpha * u_alpha;

  color *= rimShade * flipShade;
  // Output premultiplied alpha for crisp anti-aliased edges
  gl_FragColor = vec4(color * finalAlpha, finalAlpha);
}
`;

export class CurvedDeckRenderer {
  constructor(canvas, foilGlyphs) {
    this.canvas = canvas;
    this.foilGlyphs = foilGlyphs || {};
    this.gl = null;
    this.program = null;
    this.uniforms = {};
    this.mode = 'none';
    this.vpW = 360;
    this.vpH = 540;
    this.cardW = 340;
    this.cardH = 490;
    this.cardRadius = 26;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.vertCount = 0;

    // Cache pre-rasterized SVG icon emblems (dark + light brass palettes) & loaded portrait images
    this._glyphImages = { dark: new Map(), light: new Map() };
    this._portraitImages = new Map();
    this._onAssetReady = null;
    this.theme = 'dark';

    this._initGL();
    this._preloadGlyphImages();
  }

  setAssetReadyCallback(fn) {
    this._onAssetReady = fn;
  }

  _initGL() {
    const gl = this.canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      this.mode = '2d';
      this.ctx2d = this.canvas.getContext('2d');
      return;
    }

    const vs = this._compile(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = this._compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      this.mode = '2d';
      this.ctx2d = this.canvas.getContext('2d');
      return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      this.mode = '2d';
      this.ctx2d = this.canvas.getContext('2d');
      return;
    }

    // Build 36-segment horizontal triangle strip so top & bottom edges bend in a razor-smooth arc!
    const segX = 36;
    const verts = new Float32Array((segX + 1) * 2 * 2);
    let idx = 0;
    for (let i = 0; i <= segX; i++) {
      const u = i / segX;
      verts[idx++] = u;
      verts[idx++] = 0.0; // top edge
      verts[idx++] = u;
      verts[idx++] = 1.0; // bottom edge
    }
    this.vertCount = (segX + 1) * 2;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);

    const loc = gl.getAttribLocation(prog, 'a_uv');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    this.gl = gl;
    this.program = prog;
    this.uniforms = {
      vpSize: gl.getUniformLocation(prog, 'u_vpSize'),
      cardSize: gl.getUniformLocation(prog, 'u_cardSize'),
      pos: gl.getUniformLocation(prog, 'u_pos'),
      offset: gl.getUniformLocation(prog, 'u_offset'),
      isCenter: gl.getUniformLocation(prog, 'u_isCenter'),
      tilt: gl.getUniformLocation(prog, 'u_tilt'),
      cardTex: gl.getUniformLocation(prog, 'u_cardTex'),
      hwTex: gl.getUniformLocation(prog, 'u_hwTex'),
      hwRect: gl.getUniformLocation(prog, 'u_hwRect'),
      radius: gl.getUniformLocation(prog, 'u_radius'),
      seed: gl.getUniformLocation(prog, 'u_seed'),
      brassTone: gl.getUniformLocation(prog, 'u_brassTone'),
      showHw: gl.getUniformLocation(prog, 'u_showHw'),
      alpha: gl.getUniformLocation(prog, 'u_alpha'),
      haloPos: gl.getUniformLocation(prog, 'u_haloPos'),
      haloAlpha: gl.getUniformLocation(prog, 'u_haloAlpha'),
      flipY: gl.getUniformLocation(prog, 'u_flipY'),
      flipScale: gl.getUniformLocation(prog, 'u_flipScale'),
      lightMode: gl.getUniformLocation(prog, 'u_lightMode'),
    };
    this.mode = 'webgl';
  }

  setTheme(theme) {
    this.theme = theme === 'light' ? 'light' : 'dark';
  }

  _compile(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  _preloadGlyphImages() {
    const palettes = [
      ['dark', '#dec082'],
      ['light', '#7f5e29'],
    ];
    Object.keys(this.foilGlyphs).forEach((key) => {
      if (TEXT_GLYPH_SPECS[key]) return;
      const raw = this.foilGlyphs[key];
      if (!raw || raw.includes('<text')) return;
      palettes.forEach(([mode, hex]) => {
        const colored = raw
          .replace(/currentColor/g, hex)
          .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
        const img = new Image();
        img.onload = () => {
          if (this._onAssetReady) this._onAssetReady();
        };
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(colored)}`;
        this._glyphImages[mode].set(key, img);
      });
    });
  }

  preloadPortraits(grandmasters) {
    grandmasters.forEach((gm) => {
      if (this._portraitImages.has(gm.id)) return;
      const img = new Image();
      img.onload = () => {
        if (this._onAssetReady) this._onAssetReady();
      };
      img.src = gm.portrait;
      this._portraitImages.set(gm.id, img);
    });
  }

  createTexture() {
    if (this.mode !== 'webgl') return null;
    const gl = this.gl;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // 1x1 transparent seed so texture is immediately renderable
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    return tex;
  }

  uploadTexture(tex, sourceCanvas) {
    if (this.mode !== 'webgl' || !tex || !sourceCanvas) return;
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);
  }

  resize(vpW, vpH, cardW, cardH) {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.vpW = Math.max(100, vpW);
    this.vpH = Math.max(200, vpH);
    this.cardW = Math.max(180, cardW);
    this.cardH = Math.max(260, cardH);
    this.cardRadius = Math.round(26 * Math.max(1, this.cardW / 352));

    const pw = Math.round(this.vpW * this.dpr);
    const ph = Math.round(this.vpH * this.dpr);
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
    }
  }

  getHandwritingBox() {
    const W = this.cardW;
    const H = this.cardH;
    const compact = W < 310;
    const s = Math.max(1, W / 352);
    const left = compact ? 18 : Math.round(22 * s);
    const right = compact ? 32 : Math.round(40 * s);
    const bottom = compact ? 15 : Math.round(18 * s);
    const height = Math.round(48 * s);
    const width = Math.max(150, W - left - right);
    const top = H - bottom - height;
    return {
      left,
      top,
      width,
      height,
      uvRect: [left / W, top / H, width / W, height / H],
    };
  }

  _fillTrackedText(ctx, text, x, y, trackingPx) {
    if (!trackingPx) {
      ctx.fillText(text, x, y);
      return;
    }
    let cx = x;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      ctx.fillText(ch, cx, y);
      cx += ctx.measureText(ch).width + trackingPx;
    }
  }

  bakeCardOverlay(targetCanvas, gm, lang, ui, theme = this.theme) {
    const W = this.cardW;
    const H = this.cardH;
    const dpr = this.dpr;
    const pw = Math.round(W * dpr);
    const ph = Math.round(H * dpr);
    if (targetCanvas.width !== pw || targetCanvas.height !== ph) {
      targetCanvas.width = pw;
      targetCanvas.height = ph;
    }

    const ctx = targetCanvas.getContext('2d');
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const loc = gm[lang];
    const compact = W < 310;
    const s = Math.max(1, W / 352);
    const isLight = theme === 'light';
    const glyphBank = this._glyphImages[isLight ? 'light' : 'dark'];

    // 1. Heroic warm silver-sepia engraved portrait (exact scale: width 108%, height 82%, top 6px * s)
    const portrait = this._portraitImages.get(gm.id);
    if (portrait && portrait.complete && portrait.naturalWidth > 0) {
      const boxW = W * 1.08;
      const boxH = H * 0.82;
      const scale = Math.min(boxW / portrait.naturalWidth, boxH / portrait.naturalHeight);
      const drawW = portrait.naturalWidth * scale;
      const drawH = portrait.naturalHeight * scale;
      const drawX = (W - drawW) * 0.5;
      const drawY = Math.round(6 * s);
      ctx.drawImage(portrait, drawX, drawY, drawW, drawH);
    }

    // 2. Stamped antique brass chess emblems (2 left, 3 right)
    const drawEmblem = (key, cx, cy, w, h, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.shadowColor = isLight ? 'rgba(255, 250, 240, 0.78)' : 'rgba(8, 6, 4, 0.92)';
      ctx.shadowBlur = isLight ? 2 * s : 5 * s;
      ctx.shadowOffsetY = 1;

      const textSpec = TEXT_GLYPH_SPECS[key];
      if (textSpec) {
        ctx.font = `${textSpec.style} ${Math.round(textSpec.size * s)}px ${textSpec.family}`;
        ctx.fillStyle = isLight ? '#7f5e29' : '#dec082';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(textSpec.text, cx, cy);
      } else {
        const img = glyphBank.get(key);
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.drawImage(img, cx - w * 0.5, cy - h * 0.5, w, h);
        }
      }
      ctx.restore();
    };

    const leftX = 34 * s;
    const leftSizes = [
      { w: 34 * s, h: 27 * s, y: 65.5 * s, op: 0.94 },
      { w: 34 * s, h: 26 * s, y: 106 * s, op: 0.88 },
    ];
    gm.glyphsLeft.forEach((k, i) => {
      const spec = leftSizes[i] || leftSizes[1];
      drawEmblem(k, leftX, spec.y, spec.w, spec.h, spec.op);
    });

    const rightX = W - 32.5 * s;
    const rightSizes = [
      { w: 31 * s, h: 31 * s, y: 65.5 * s, op: 0.94 },
      { w: 29 * s, h: 29 * s, y: 107.5 * s, op: 0.90 },
      { w: 28 * s, h: 28 * s, y: 148 * s, op: 0.84 },
    ];
    gm.glyphsRight.forEach((k, i) => {
      const spec = rightSizes[i] || rightSizes[2];
      drawEmblem(k, rightX, spec.y, spec.w, spec.h, spec.op);
    });

    // 3. Smooth lower vignette so Elo & handwriting sit cleanly on ebony or warm ivory
    const vig = ctx.createLinearGradient(0, 0, 0, H);
    if (isLight) {
      vig.addColorStop(0.0, 'rgba(248, 243, 234, 0.22)');
      vig.addColorStop(0.14, 'rgba(248, 243, 234, 0.0)');
      vig.addColorStop(0.55, 'rgba(240, 233, 219, 0.0)');
      vig.addColorStop(0.70, 'rgba(239, 231, 217, 0.80)');
      vig.addColorStop(0.81, 'rgba(236, 228, 213, 0.96)');
      vig.addColorStop(1.0, 'rgba(235, 226, 210, 1.0)');
    } else {
      vig.addColorStop(0.0, 'rgba(9, 7, 6, 0.34)');
      vig.addColorStop(0.14, 'rgba(9, 7, 6, 0.0)');
      vig.addColorStop(0.53, 'rgba(9, 7, 6, 0.0)');
      vig.addColorStop(0.69, 'rgba(9, 7, 6, 0.78)');
      vig.addColorStop(0.80, 'rgba(9, 7, 6, 0.97)');
      vig.addColorStop(1.0, 'rgba(9, 7, 6, 1.0)');
    }
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // 4. Top-left City
    ctx.save();
    ctx.font = `500 ${compact ? 10 : +(10.5 * s).toFixed(1)}px 'JetBrains Mono', monospace`;
    ctx.fillStyle = isLight ? 'rgba(62, 47, 28, 0.84)' : 'rgba(235, 216, 180, 0.86)';
    ctx.textBaseline = 'top';
    ctx.shadowColor = isLight ? 'rgba(255, 252, 244, 0.7)' : 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = isLight ? 4 * s : 10 * s;
    ctx.shadowOffsetY = 1;
    this._fillTrackedText(
      ctx,
      loc.city.toUpperCase(),
      compact ? 18 : Math.round(22 * s),
      Math.round(20 * s),
      compact ? 1.1 : +(1.35 * s).toFixed(2)
    );
    ctx.restore();

    // 5. Bottom-left Peak Elo + Unit
    const hwBox = this.getHandwritingBox();
    const statBaselineY = hwBox.top - Math.round(8 * s);
    const eloSize = Math.max(40, Math.min(64, Math.round(W * 0.148)));

    ctx.save();
    ctx.font = `600 ${eloSize}px 'Cormorant Garamond', Georgia, serif`;
    ctx.fillStyle = isLight ? '#1b1510' : '#f5ede0';
    ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = isLight ? 'rgba(255, 250, 240, 0.65)' : 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = isLight ? 6 * s : 16 * s;
    ctx.shadowOffsetY = isLight ? 1 : 2;
    const leftPad = compact ? 18 : Math.round(22 * s);
    ctx.fillText(gm.elo, leftPad, statBaselineY);
    const eloW = ctx.measureText(gm.elo).width;

    ctx.shadowBlur = 0;
    ctx.font = `400 ${+(11.5 * s).toFixed(1)}px 'JetBrains Mono', monospace`;
    ctx.fillStyle = isLight ? 'rgba(84, 67, 46, 0.74)' : 'rgba(214, 194, 162, 0.66)';
    this._fillTrackedText(ctx, ui[gm.eloType], leftPad + eloW + Math.round(10 * s), statBaselineY - 1, +(0.55 * s).toFixed(2));
    ctx.restore();

    // 6. Vertical Right Edge Tag (rotated -90deg reading bottom-to-top)
    ctx.save();
    ctx.translate(W - (compact ? 15 : Math.round(18 * s)), H - (compact ? 20 : Math.round(22 * s)));
    ctx.rotate(-Math.PI / 2);
    ctx.font = `500 ${compact ? 8.5 : +(9 * s).toFixed(1)}px 'JetBrains Mono', monospace`;
    ctx.fillStyle = isLight ? 'rgba(116, 86, 42, 0.72)' : 'rgba(218, 194, 148, 0.56)';
    ctx.textBaseline = 'middle';
    this._fillTrackedText(ctx, loc.edgeTag.toUpperCase(), 0, 0, compact ? 1.25 : +(1.45 * s).toFixed(2));
    ctx.restore();

    ctx.restore();
  }

  renderScene({ slots, offset, tiltX, tiltY, haloPos, haloAlpha, flipY = 0, flipScale = 1, deckAlpha = 1 }) {
    if (this.mode === 'webgl') {
      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (deckAlpha <= 0.001) return;

      gl.useProgram(this.program);

      const u = this.uniforms;
      gl.uniform2f(u.vpSize, this.vpW, this.vpH);
      gl.uniform2f(u.cardSize, this.cardW, this.cardH);
      gl.uniform1f(u.offset, offset);
      gl.uniform1f(u.radius, this.cardRadius);
      gl.uniform1f(u.lightMode, this.theme === 'light' ? 1.0 : 0.0);
      const hwBox = this.getHandwritingBox();
      gl.uniform4f(u.hwRect, hwBox.uvRect[0], hwBox.uvRect[1], hwBox.uvRect[2], hwBox.uvRect[3]);
      gl.uniform1i(u.cardTex, 0);
      gl.uniform1i(u.hwTex, 1);

      // Draw back-to-front (outer curved cards first, center active card last)
      // At rest (|offset| <= 0.004) or while flipping into Biography, skip side cards completely
      const absOff = Math.abs(offset);
      const rawSide = Math.max(0, Math.min(1, (absOff - 0.004) / 0.14));
      const sideAlpha = Math.abs(flipY) > 0.001
        ? 0
        : rawSide * rawSide * (3 - 2 * rawSide);
      const ordered = slots
        .map((s) => ({ s, pos: s.rel + offset }))
        .filter((item) => {
          if (item.s.rel !== 0 && sideAlpha <= 0.001) return false;
          return Math.abs(item.pos) < 1.38;
        })
        .sort((a, b) => Math.abs(b.pos) - Math.abs(a.pos));

      for (let i = 0; i < ordered.length; i++) {
        const { s, pos } = ordered[i];
        const isCenter = s.rel === 0;

        gl.uniform1f(u.pos, pos);
        gl.uniform1f(u.isCenter, isCenter ? 1.0 : 0.0);
        gl.uniform1f(u.alpha, (isCenter ? 1.0 : sideAlpha) * deckAlpha);
        gl.uniform2f(u.tilt, isCenter ? tiltX : 0.0, isCenter ? tiltY : 0.0);
        gl.uniform1f(u.seed, s.seed);
        gl.uniform1f(u.brassTone, s.brassTone);
        gl.uniform1f(u.showHw, s.showHw ? 1.0 : 0.0);
        gl.uniform2f(u.haloPos, haloPos.x, haloPos.y);
        gl.uniform1f(u.haloAlpha, isCenter && Math.abs(flipY) < 0.01 ? haloAlpha : 0.0);
        gl.uniform1f(u.flipY, isCenter ? flipY : 0.0);
        gl.uniform1f(u.flipScale, isCenter ? flipScale : 1.0);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, s.overlayTex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, s.hwTex);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.vertCount);
      }
    } else if (this.ctx2d) {
      this._render2DFallback({ slots, offset, flipY, flipScale, deckAlpha });
    }
  }

  _render2DFallback({ slots, offset, flipY = 0, flipScale = 1, deckAlpha = 1 }) {
    const ctx = this.ctx2d;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.vpW, this.vpH);
    if (deckAlpha <= 0.001) {
      ctx.restore();
      return;
    }

    const ordered = slots
      .map((s) => ({ s, pos: s.rel + offset }))
      .filter((item) => (Math.abs(flipY) > 0.001 ? item.s.rel === 0 : Math.abs(item.pos) < 1.25))
      .sort((a, b) => Math.abs(b.pos) - Math.abs(a.pos));

    const hwBox = this.getHandwritingBox();
    for (let i = 0; i < ordered.length; i++) {
      const { s, pos } = ordered[i];
      const dist = Math.abs(pos);
      const isCenter = s.rel === 0;
      const flipCos = isCenter ? Math.max(0.001, Math.cos(Math.min(Math.PI * 0.499, Math.abs(flipY)))) : 1;
      const sc = isCenter ? flipScale : 1;
      const scaleX = Math.max(0.001, Math.cos(Math.min(1.0, dist * 0.85)) * flipCos * sc);
      const scaleY = (1 - dist * 0.10) * sc;
      const cx = this.vpW * 0.5 + pos * this.cardW * 0.96;
      const cy = this.vpH * 0.5;
      const w = this.cardW * scaleX;
      const h = this.cardH * scaleY;

      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - dist * 0.85) * deckAlpha;
      ctx.fillStyle = this.theme === 'light' ? '#f3ece0' : '#0d0a08';
      ctx.beginPath();
      ctx.roundRect(cx - w * 0.5, cy - h * 0.5, w, h, this.cardRadius * Math.min(1, scaleX));
      ctx.fill();
      ctx.clip();
      ctx.drawImage(s.overlayCanvas, cx - w * 0.5, cy - h * 0.5, w, h);
      if (s.showHw) {
        ctx.drawImage(
          s.hwCanvas,
          cx - w * 0.5 + hwBox.left * scaleX,
          cy - h * 0.5 + hwBox.top * scaleY,
          hwBox.width * scaleX,
          hwBox.height * scaleY
        );
      }
      ctx.restore();
    }
    ctx.restore();
  }
}
