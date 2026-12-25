/**
 * High-performance WebGL micro-etched antique brass & champagne-gold guilloché shader.
 * Optimized for 60-120 FPS on mobile and desktop:
 * - Renders at clean 1x logical resolution (capped) and only redraws when tilt/seed changes
 * - Zero idle drift; warm satin gleam at rest, rich antique gold sheen under interactive tilt
 * - Includes lightweight Canvas 2D fallback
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
precision mediump float;
varying vec2 v_uv;

uniform vec2 u_tilt;
uniform float u_seed;
uniform float u_brassTone;
uniform float u_aspect;

void main() {
  vec2 uv = v_uv;
  vec2 p = vec2((uv.x - 0.5) * u_aspect, uv.y - 0.5);

  // Smooth matte ebony base (#090706 -> #0f0c0a)
  vec3 baseMetal = mix(vec3(0.035, 0.027, 0.023), vec3(0.062, 0.049, 0.040), smoothstep(0.05, 0.92, uv.y));

  // Fast micro-etched guilloché / moiré hairline waves
  float s = u_seed;
  vec2 q = p * 2.3;
  float warp1 = sin(q.x * 2.2 + s + 0.55 * sin(q.y * 2.6 - s * 0.7)) * 0.35;
  float warp2 = cos(q.y * 2.8 - s * 1.1 + 0.6 * cos(q.x * 2.2 + s)) * 0.28;

  float phaseA = (uv.y * 1.04 + warp1 * 0.25 + warp2 * 0.13 + u_tilt.x * 0.014) * 250.0;
  float rA = smoothstep(0.32, 0.92, 0.5 + 0.5 * sin(phaseA));
  rA = rA * rA;

  float phaseB = (uv.y * 0.86 - uv.x * 0.24 + warp2 * 0.26 - u_tilt.y * 0.011) * 208.0;
  float rB = smoothstep(0.38, 0.94, 0.5 + 0.5 * sin(phaseB));
  rB = rB * rB * rB;

  float grooves = max(rA, rB * 0.58);

  // Upper flank pools behind the portrait
  vec2 dR = (uv - vec2(0.76, 0.74)) * vec2(1.15, 1.0);
  vec2 dT = (uv - vec2(0.52, 0.86)) * vec2(1.08, 1.2);
  vec2 dL = (uv - vec2(0.18, 0.66)) * vec2(1.18, 1.05);
  float waveRegion = clamp(
    exp(-dot(dR, dR) * 8.8) * 1.2 +
    exp(-dot(dT, dT) * 10.8) * 0.88 +
    exp(-dot(dL, dL) * 9.8) * 0.76,
    0.0, 1.0
  ) * smoothstep(0.28, 0.54, uv.y);

  // Interactive specular pools (dead still when u_tilt = 0)
  vec2 l1 = (uv - vec2(0.68 + u_tilt.x * 0.46, 0.74 - u_tilt.y * 0.38)) * vec2(1.08, 1.25);
  vec2 l2 = (uv - vec2(0.22 - u_tilt.x * 0.34, 0.66 + u_tilt.y * 0.30)) * vec2(1.2, 1.2);
  float spec1 = exp(-dot(l1, l1) * 7.4);
  float spec2 = exp(-dot(l2, l2) * 8.8) * 0.56;

  float tiltMag = min(1.3, length(u_tilt));
  float ribbon = dot(uv - 0.5, vec2(0.72, 0.68) + u_tilt * 0.38) * 4.6 + u_tilt.x * 2.1 - u_tilt.y * 1.7 + warp1 * 1.6;

  // Satin antique brass, champagne gold, and burnished bronze
  float tone = clamp(u_brassTone, -1.0, 1.0);
  vec3 cShift = vec3(0.032 * tone, 0.038 * tone, 0.062 * tone);
  vec3 cBrass     = clamp(vec3(0.77, 0.61, 0.35) + cShift * 0.8, 0.0, 1.0);
  vec3 cChampagne = clamp(vec3(0.93, 0.81, 0.57) + cShift * 0.5, 0.0, 1.0);
  vec3 cBronze    = clamp(vec3(0.55, 0.39, 0.20) - cShift * 0.4, 0.0, 1.0);

  vec3 foilColor = mix(cBronze, cBrass, 0.5 + 0.5 * sin(ribbon));
  foilColor = mix(foilColor, cChampagne, (0.5 + 0.5 * cos(ribbon * 1.3 + 0.9)) * (0.30 + 0.42 * tiltMag));
  foilColor = mix(foilColor, cChampagne * 1.05, spec1 * spec1 * (0.24 + 0.52 * tiltMag));

  float lightEnergy = (0.24 + (spec1 * 0.95 + spec2 * 0.62) * (0.40 + tiltMag * 0.92)) * waveRegion;
  vec3 etchedFoil = foilColor * grooves * lightEnergy * 0.86;
  vec3 ambientFoil = foilColor * waveRegion * (0.02 + (spec1 * 0.055 + spec2 * 0.028) * tiltMag);

  vec2 dS = (uv - vec2(0.5 + u_tilt.x * 0.45, 0.52 - u_tilt.y * 0.45)) * vec2(1.0, 1.28);
  vec3 metalSheen = vec3(0.105, 0.080, 0.050) * exp(-dot(dS, dS) * 2.8) * (0.12 + 0.48 * tiltMag);

  vec3 color = baseMetal + metalSheen + ambientFoil + etchedFoil;
  color = mix(baseMetal + metalSheen * 0.35, color, smoothstep(0.08, 0.35, uv.y));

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
    this._lastKey = '';
    this._init();
  }

  _init() {
    const gl = this.canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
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
      aspect: gl.getUniformLocation(prog, 'u_aspect'),
    };
    this.mode = 'webgl';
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

  setConfig(seed, brassTone = 0.0) {
    if (this.seed !== seed || this.brassTone !== brassTone) {
      this.seed = seed;
      this.brassTone = brassTone;
      this._lastKey = '';
    }
  }

  resize(w, h) {
    // Cap at 1x CSS pixels (max 360x520) for silky 60-120 FPS mobile & desktop performance
    const pw = Math.max(2, Math.min(360, Math.round(w)));
    const ph = Math.max(2, Math.min(520, Math.round(h)));
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
      this._lastKey = '';
    }
  }

  render(tx = 0, ty = 0) {
    const key = `${this.seed}|${this.brassTone}|${tx.toFixed(3)}|${ty.toFixed(3)}|${this.canvas.width}x${this.canvas.height}`;
    if (key === this._lastKey) return;
    this._lastKey = key;

    if (this.mode === 'webgl') {
      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.useProgram(this.program);
      gl.uniform2f(this.uniforms.tilt, tx, ty);
      gl.uniform1f(this.uniforms.seed, this.seed);
      gl.uniform1f(this.uniforms.brassTone, this.brassTone);
      gl.uniform1f(this.uniforms.aspect, this.canvas.width / Math.max(this.canvas.height, 1));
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
    ctx.lineWidth = 1.0;
    for (let y = h * 0.05; y < h * 0.64; y += 6) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 14) {
        const wy = y + Math.sin(x * 0.02 + this.seed + y * 0.012) * 12;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  }
}
