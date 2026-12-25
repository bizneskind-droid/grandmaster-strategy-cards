/**
 * Real-time WebGL micro-etched antique brass & champagne-gold guilloché foil renderer.
 * Renders warm matte ebony grooves with satin brass hairline ridges responding solely
 * to interactive 3D tilt (zero idle time drift). Includes a warm brass Canvas 2D fallback.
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

uniform vec2 u_tilt;      // (-1..1, -1..1) interactive card tilt angle
uniform float u_seed;     // unique wave topography per grandmaster
uniform float u_brassTone; // subtle warm bronze-to-champagne shift (-1..1)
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

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  // Matte brushed ebony metal base (#090706 -> #0f0c0a)
  float brushed = (noise(vec2(uv.x * 16.0, uv.y * 460.0)) - 0.5) * 0.015;
  float microGrain = (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.010;
  vec3 ebonyBot = vec3(0.035, 0.027, 0.024);
  vec3 ebonyTop = vec3(0.059, 0.047, 0.039);
  vec3 baseMetal = mix(ebonyBot, ebonyTop, smoothstep(0.05, 0.92, uv.y)) + brushed + microGrain;

  // Precision micro-etched guilloché / moiré hairline waves (unique per grandmaster)
  float s = u_seed;
  vec2 q = p * 2.35;
  float warp1 = sin(q.x * 2.2 + s + 0.6 * sin(q.y * 2.7 - s * 0.7)) * 0.36;
  float warp2 = cos(q.y * 2.9 - s * 1.1 + 0.65 * cos(q.x * 2.3 + s)) * 0.30;
  float warp3 = sin((q.x * 1.5 - q.y * 1.9) + s * 0.5) * 0.18;

  float freqA = 264.0;
  float phaseA = (uv.y * 1.04 + warp1 * 0.25 + warp2 * 0.13 + u_tilt.x * 0.014) * freqA;
  float ridgeA = pow(smoothstep(0.30, 0.92, 0.5 + 0.5 * sin(phaseA)), 2.5);

  float freqB = 220.0;
  float phaseB = (uv.y * 0.86 - uv.x * 0.24 + warp2 * 0.26 + warp3 * 0.20 - u_tilt.y * 0.011) * freqB;
  float ridgeB = pow(smoothstep(0.36, 0.94, 0.5 + 0.5 * sin(phaseB)), 3.0);

  float grooves = max(ridgeA, ridgeB * 0.62);
  float slope = cos(phaseA) * 0.65 + cos(phaseB) * 0.35;

  // Upper flank wave pools framing the intaglio portrait with restrained dark corners
  float rightCluster = exp(-dot((uv - vec2(0.76, 0.74)) * vec2(1.15, 1.0), (uv - vec2(0.76, 0.74)) * vec2(1.15, 1.0)) * 9.0);
  float topCluster   = exp(-dot((uv - vec2(0.52, 0.86)) * vec2(1.08, 1.22), (uv - vec2(0.52, 0.86)) * vec2(1.08, 1.22)) * 11.2);
  float leftCluster  = exp(-dot((uv - vec2(0.18, 0.66)) * vec2(1.18, 1.05), (uv - vec2(0.18, 0.66)) * vec2(1.18, 1.05)) * 10.0) * 0.76;
  float waveRegion = clamp(rightCluster * 1.2 + topCluster * 0.9 + leftCluster, 0.0, 1.0);
  waveRegion *= smoothstep(0.28, 0.55, uv.y);

  // Specular highlights driven strictly by interactive tilt (zero idle drift)
  vec2 lightPos1 = vec2(0.68 + u_tilt.x * 0.46, 0.74 - u_tilt.y * 0.38);
  vec2 lightPos2 = vec2(0.22 - u_tilt.x * 0.34, 0.66 + u_tilt.y * 0.30);

  float d1 = length((uv - lightPos1) * vec2(1.08, 1.28));
  float d2 = length((uv - lightPos2) * vec2(1.22, 1.22));

  float spec1 = exp(-d1 * d1 * 7.6);
  float spec2 = exp(-d2 * d2 * 9.0) * 0.56;

  float tiltMag = clamp(length(u_tilt), 0.0, 1.4);
  float bandAxis = dot(uv - 0.5, normalize(vec2(0.72, 0.68) + u_tilt * 0.42));
  float ribbonPhase = bandAxis * 4.8 + u_tilt.x * 2.2 - u_tilt.y * 1.8 + slope * 0.32 + warp1 * 1.65;

  // Satin antique brass, warm champagne gold, and burnished bronze palette
  vec3 cBrass     = vec3(0.76, 0.60, 0.34);
  vec3 cChampagne = vec3(0.92, 0.80, 0.56);
  vec3 cBronze    = vec3(0.55, 0.39, 0.20);

  // Subtle per-grandmaster temperature modulation inside the brass/bronze/champagne family
  float tone = clamp(u_brassTone, -1.0, 1.0);
  vec3 cShift = vec3(0.035 * tone, 0.042 * tone, 0.068 * tone);
  cBrass = clamp(cBrass + cShift * 0.85, 0.0, 1.0);
  cChampagne = clamp(cChampagne + cShift * 0.55, 0.0, 1.0);
  cBronze = clamp(cBronze + vec3(0.045 * (-tone), 0.025 * tone, 0.045 * tone), 0.0, 1.0);

  float mix1 = 0.5 + 0.5 * sin(ribbonPhase);
  float mix2 = 0.5 + 0.5 * cos(ribbonPhase * 1.35 + 0.9);
  vec3 foilColor = mix(cBronze, cBrass, mix1);
  foilColor = mix(foilColor, cChampagne, mix2 * (0.28 + 0.42 * tiltMag));
  foilColor = mix(foilColor, cChampagne * 1.06, pow(spec1, 2.1) * (0.22 + 0.56 * tiltMag));

  // Restrained ~22% satin gleam at rest; lush specular highlights when tilted
  float restGate = 0.22;
  float tiltBoost = tiltMag * 0.92;
  float lightEnergy = (restGate + (spec1 * 0.95 + spec2 * 0.62) * (0.38 + tiltBoost)) * waveRegion;
  vec3 etchedFoil = foilColor * grooves * lightEnergy * 0.86;
  vec3 ambientFoil = foilColor * waveRegion * (0.018 + (spec1 * 0.06 + spec2 * 0.03) * tiltMag);

  // Broad warm brushed-ebony sheen responding only to tilt
  float broadSheen = exp(-length((uv - vec2(0.5 + u_tilt.x * 0.45, 0.52 - u_tilt.y * 0.45)) * vec2(1.0, 1.3)) * 2.5);
  vec3 metalSheen = vec3(0.11, 0.084, 0.052) * broadSheen * (0.14 + 0.48 * tiltMag);

  // Subtle internal warm brass rim catch inside the bezel edge
  vec2 edgeDist = min(uv, 1.0 - uv);
  float edgeRim = 1.0 - smoothstep(0.0, 0.038, min(edgeDist.x, edgeDist.y));
  float rimLight = clamp(0.28 + dot(normalize(uv - 0.5 + 0.0001), normalize(vec2(u_tilt.x + 0.18, -u_tilt.y + 0.28))), 0.0, 1.0);
  vec3 rimGlow = mix(cBronze, cChampagne, 0.36) * edgeRim * rimLight * (0.07 + 0.12 * tiltMag);

  vec3 color = baseMetal + metalSheen + ambientFoil + etchedFoil + rimGlow;

  // Keep lower third pure matte ebony for crisp ivory Elo & quote contrast
  float lowerFloor = smoothstep(0.08, 0.36, uv.y);
  color = mix(baseMetal + metalSheen * 0.35 + rimGlow * 0.45, color, lowerFloor);

  gl_FragColor = vec4(color, 1.0);
}
`;

export class FoilRenderer {
  constructor(canvas, seed = 1.0, brassTone = 0.0) {
    this.canvas = canvas;
    this.seed = seed;
    this.brassTone = brassTone;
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
      seed: gl.getUniformLocation(prog, 'u_seed'),
      brassTone: gl.getUniformLocation(prog, 'u_brassTone'),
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

  setConfig(seed, brassTone = 0.0) {
    this.seed = seed;
    this.brassTone = brassTone;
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

  render(tx = 0, ty = 0) {
    if (this.mode === 'webgl') {
      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.useProgram(this.program);
      gl.uniform2f(this.uniforms.tilt, tx, ty);
      gl.uniform1f(this.uniforms.seed, this.seed);
      gl.uniform1f(this.uniforms.brassTone, this.brassTone);
      gl.uniform2f(this.uniforms.res, this.canvas.width, this.canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else if (this.ctx2d) {
      this._render2D(tx, ty);
    }
  }

  _render2D(tx, ty) {
    const ctx = this.ctx2d;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f0c0a');
    bg.addColorStop(1, '#090706');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const tiltMag = Math.min(1.2, Math.hypot(tx, ty));
    const gx = w * (0.66 + tx * 0.28);
    const gy = h * (0.28 + ty * 0.22);
    const grad = ctx.createRadialGradient(gx, gy, 8, gx, gy, w * 0.72);
    grad.addColorStop(0, `rgba(235, 204, 143, ${(0.16 + tiltMag * 0.22).toFixed(3)})`);
    grad.addColorStop(0.5, `rgba(194, 153, 87, ${(0.07 + tiltMag * 0.1).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(9, 7, 6, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = `rgba(214, 178, 110, ${(0.14 + tiltMag * 0.16).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    for (let y = h * 0.05; y < h * 0.64; y += 6) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const wy = y + Math.sin(x * 0.018 + this.seed + y * 0.01 + tx * 0.35) * 14;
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
