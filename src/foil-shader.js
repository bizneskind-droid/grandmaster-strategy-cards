/**
 * Real-time WebGL micro-etched holographic metal wave foil renderer.
 * Renders dense anodized-metal guilloché / moiré ridges behind the portrait
 * that catch iridescent emerald-mint / teal / champagne-gold specular light
 * as the card tilts in 3D. Falls back gracefully to Canvas 2D if WebGL fails.
 */

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 v_uv;

uniform vec2 u_tilt;      // (-1..1, -1..1) card tilt angle
uniform float u_time;     // subtle ambient light breath
uniform float u_seed;     // unique wave topography per grandmaster
uniform float u_hueShift; // subtle hue offset in radians
uniform vec2 u_res;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Rotate RGB hue slightly while keeping dark anodized emerald-mint identity
vec3 hueRotate(vec3 col, float angle) {
  const vec3 k = vec3(0.57735, 0.57735, 0.57735);
  float cosA = cos(angle);
  return col * cosA + cross(k, col) * sin(angle) + k * dot(k, col) * (1.0 - cosA);
}

void main() {
  vec2 uv = v_uv;
  // Aspect-corrected coordinates centered near upper-center portrait area
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  // Base matte anodized obsidian metal with ultra-fine horizontal brushed titanium grain
  float brushed = (noise(vec2(uv.x * 18.0, uv.y * 480.0)) - 0.5) * 0.018;
  float microGrain = (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.012;
  vec3 baseMetal = vec3(0.026, 0.030, 0.033) + brushed + microGrain;

  // Subtle top-to-bottom anodized depth gradient
  baseMetal *= mix(0.84, 1.12, smoothstep(0.0, 0.85, uv.y));

  // === PRECISION MICRO-ETCHED GUILLOCHÉ / MOIRÉ HAIRLINE GROOVES ===
  // Smooth organic flow-field warp (unique per grandmaster via u_seed)
  float s = u_seed;
  vec2 q = p * 2.35;
  float warp1 = sin(q.x * 2.2 + s + 0.6 * sin(q.y * 2.7 - s * 0.7)) * 0.36;
  float warp2 = cos(q.y * 2.9 - s * 1.1 + 0.65 * cos(q.x * 2.3 + s)) * 0.30;
  float warp3 = sin((q.x * 1.5 - q.y * 1.9) + s * 0.5) * 0.18;

  // High-frequency fine laser-milled hairline wave bundles (matches poster.webp micro-lines!)
  float freqA = 268.0;
  float phaseA = (uv.y * 1.04 + warp1 * 0.25 + warp2 * 0.13 + u_tilt.x * 0.012) * freqA;
  float ridgeA = 0.5 + 0.5 * sin(phaseA);
  ridgeA = smoothstep(0.32, 0.92, ridgeA);
  ridgeA = pow(ridgeA, 2.6);

  float freqB = 224.0;
  float phaseB = (uv.y * 0.86 - uv.x * 0.24 + warp2 * 0.26 + warp3 * 0.20 - u_tilt.y * 0.010) * freqB;
  float ridgeB = 0.5 + 0.5 * sin(phaseB);
  ridgeB = pow(smoothstep(0.38, 0.94, ridgeB), 3.0);

  // Crisp metallic hairline interference pattern
  float grooves = max(ridgeA, ridgeB * 0.62);
  float slope = cos(phaseA) * 0.65 + cos(phaseB) * 0.35;

  // === LOCALIZED JEWEL-LIKE FOIL POOLS (dark anodized corners, luminous etched flanks) ===
  float rightCluster = exp(-dot((uv - vec2(0.75, 0.75)) * vec2(1.15, 1.0), (uv - vec2(0.75, 0.75)) * vec2(1.15, 1.0)) * 9.5);
  float topCluster   = exp(-dot((uv - vec2(0.54, 0.87)) * vec2(1.1, 1.2), (uv - vec2(0.54, 0.87)) * vec2(1.1, 1.2)) * 11.5);
  float leftCluster  = exp(-dot((uv - vec2(0.18, 0.66)) * vec2(1.2, 1.05), (uv - vec2(0.18, 0.66)) * vec2(1.2, 1.05)) * 10.5) * 0.72;
  float waveRegion = clamp(rightCluster * 1.25 + topCluster * 0.92 + leftCluster, 0.0, 1.0);
  waveRegion *= smoothstep(0.28, 0.55, uv.y);

  // === DYNAMIC HOLOGRAPHIC SPECULAR LIGHT DRIVEN BY 3D TILT ===
  vec2 lightPos1 = vec2(0.70 + u_tilt.x * 0.44 + sin(u_time * 0.55) * 0.04,
                        0.77 - u_tilt.y * 0.38 + cos(u_time * 0.42) * 0.03);
  vec2 lightPos2 = vec2(0.20 - u_tilt.x * 0.32,
                        0.66 + u_tilt.y * 0.30);

  float d1 = length((uv - lightPos1) * vec2(1.1, 1.3));
  float d2 = length((uv - lightPos2) * vec2(1.25, 1.25));

  float spec1 = exp(-d1 * d1 * 7.8);
  float spec2 = exp(-d2 * d2 * 9.2) * 0.58;

  // Directional iridescent ribbon sweep across card as tilt changes
  float tiltMag = length(u_tilt);
  float bandAxis = dot(uv - 0.5, normalize(vec2(0.72, 0.68) + u_tilt * 0.45));
  float holoPhase = bandAxis * 5.0 + u_tilt.x * 2.4 - u_tilt.y * 1.9 + slope * 0.35 + warp1 * 1.8;

  // Anodized emerald-mint -> electric teal -> warm champagne/lime specular highlights
  vec3 cMint   = vec3(0.36, 0.94, 0.72);
  vec3 cTeal   = vec3(0.15, 0.76, 0.74);
  vec3 cLime   = vec3(0.72, 0.94, 0.52);
  vec3 cSilver = vec3(0.90, 0.98, 0.95);

  float iridMix1 = 0.5 + 0.5 * sin(holoPhase);
  float iridMix2 = 0.5 + 0.5 * cos(holoPhase * 1.4 + 1.1);
  vec3 foilColor = mix(cTeal, cMint, iridMix1);
  foilColor = mix(foilColor, cLime, iridMix2 * (0.32 + 0.26 * tiltMag));
  foilColor = mix(foilColor, cSilver, pow(spec1, 2.0) * 0.62);
  foilColor = hueRotate(foilColor, u_hueShift);

  // Combine fine etched hairlines with focused specular light energy (balanced so stamped emblems pop crisply)
  float lightEnergy = (0.20 + spec1 * 1.05 + spec2 * 0.72) * waveRegion;
  vec3 etchedFoil = foilColor * grooves * lightEnergy * 0.80;
  // Tight dark obsidian valleys with minimal ambient haze so lines stay razor crisp
  vec3 ambientFoil = foilColor * waveRegion * (spec1 * 0.08 + spec2 * 0.04);

  // Broad subtle brushed-metal sheen across the matte obsidian card body
  float broadSheen = exp(-length((uv - vec2(0.5 + u_tilt.x * 0.45, 0.52 - u_tilt.y * 0.45)) * vec2(1.0, 1.3)) * 2.6);
  vec3 metalSheen = vec3(0.075, 0.105, 0.098) * broadSheen * (0.38 + 0.32 * tiltMag);

  // Subtle corner metallic edge catch inside the bezel
  vec2 edgeDist = min(uv, 1.0 - uv);
  float edgeRim = 1.0 - smoothstep(0.0, 0.04, min(edgeDist.x, edgeDist.y));
  float rimLight = clamp(0.32 + dot(normalize(uv - 0.5 + 0.0001), normalize(vec2(u_tilt.x + 0.25, -u_tilt.y + 0.35))), 0.0, 1.0);
  vec3 rimGlow = mix(vec3(0.45, 0.55, 0.52), foilColor, 0.42) * edgeRim * rimLight * 0.14;

  vec3 color = baseMetal + metalSheen + ambientFoil + etchedFoil + rimGlow;

  // Keep lower third pure matte anodized obsidian so hero ELO & handwriting have crisp contrast
  float lowerFloor = smoothstep(0.08, 0.36, uv.y);
  color = mix(baseMetal + metalSheen * 0.4 + rimGlow * 0.55, color, lowerFloor);

  gl_FragColor = vec4(color, 1.0);
}
`;

export class FoilRenderer {
  constructor(canvas, seed = 1.0, hueShift = 0.0) {
    this.canvas = canvas;
    this.seed = seed;
    this.hueShift = hueShift;
    this.gl = null;
    this.program = null;
    this.uniforms = {};
    this.mode = 'none';
    this._init();
  }

  _init() {
    const gl = this.canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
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

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    this.gl = gl;
    this.program = prog;
    this.uniforms = {
      tilt: gl.getUniformLocation(prog, 'u_tilt'),
      time: gl.getUniformLocation(prog, 'u_time'),
      seed: gl.getUniformLocation(prog, 'u_seed'),
      hueShift: gl.getUniformLocation(prog, 'u_hueShift'),
      res: gl.getUniformLocation(prog, 'u_res'),
    };
    this.mode = 'webgl';
  }

  _compile(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('Foil shader compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  setConfig(seed, hueShift = 0.0) {
    this.seed = seed;
    this.hueShift = hueShift;
  }

  resize(w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.max(2, Math.round(w * dpr));
    const ph = Math.max(2, Math.round(h * dpr));
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
    }
  }

  render(tx, ty, timeSec) {
    if (this.mode === 'webgl') {
      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.useProgram(this.program);
      gl.uniform2f(this.uniforms.tilt, tx, ty);
      gl.uniform1f(this.uniforms.time, timeSec);
      gl.uniform1f(this.uniforms.seed, this.seed);
      gl.uniform1f(this.uniforms.hueShift, this.hueShift);
      gl.uniform2f(this.uniforms.res, this.canvas.width, this.canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else if (this.ctx2d) {
      this._render2D(tx, ty, timeSec);
    }
  }

  _render2D(tx, ty, timeSec) {
    const ctx = this.ctx2d;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.fillStyle = '#090b0d';
    ctx.fillRect(0, 0, w, h);

    const gx = w * (0.68 + tx * 0.26);
    const gy = h * (0.26 + ty * 0.22);
    const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, w * 0.72);
    grad.addColorStop(0, 'rgba(94, 234, 185, 0.36)');
    grad.addColorStop(0.5, 'rgba(34, 168, 138, 0.14)');
    grad.addColorStop(1, 'rgba(9, 11, 13, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(110, 231, 183, 0.22)';
    ctx.lineWidth = 1.2;
    for (let y = h * 0.04; y < h * 0.64; y += 6) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const wy = y + Math.sin(x * 0.018 + this.seed + y * 0.01 + timeSec * 0.2) * 14;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  }

  destroy() {
    if (this.gl) {
      const ext = this.gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    }
  }
}
