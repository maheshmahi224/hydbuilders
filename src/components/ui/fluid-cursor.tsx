"use client";

import { useEffect, useRef } from "react";

type FluidCursorProps = {
  /** HydBuilders neon + violet + cyan glass palette. */
  colors?: string[];
  /** How long the cursor trail lingers in seconds. */
  linger?: number;
  /** How much the trail drifts along its own flow. */
  swirl?: number;
  /** Chromatic aberration intensity (0 to 100). */
  aberration?: number;
};

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const HEAD = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
`;

const COPY = `${HEAD}
uniform sampler2D uTexture;
void main() { o = texture(uTexture, vUv); }`;

const BLUR = `${HEAD}
uniform sampler2D uTexture;
uniform vec2 uDelta;
void main() {
  vec4 c = texture(uTexture, vUv) * 0.1633;
  vec2 d = uDelta;
  c += (texture(uTexture, vUv - d) + texture(uTexture, vUv + d)) * 0.1531; d += uDelta;
  c += (texture(uTexture, vUv - d) + texture(uTexture, vUv + d)) * 0.12245; d += uDelta;
  c += (texture(uTexture, vUv - d) + texture(uTexture, vUv + d)) * 0.0918; d += uDelta;
  c += (texture(uTexture, vUv - d) + texture(uTexture, vUv + d)) * 0.051;
  o = c;
}`;

const PAINT = `${HEAD}
uniform sampler2D uLow, uPrev;
uniform vec2 uTexel;
uniform vec4 uFrom, uTo;
uniform float uPush;
uniform vec3 uFade;
uniform vec2 uVel;
vec2 segment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return vec2(length(pa - ba * h), h);
}
void main() {
  vec2 s = segment(gl_FragCoord.xy, uFrom.xy, uTo.xy);
  vec2 rw = mix(uFrom.zw, uTo.zw, s.y);
  float d = (1.0 - smoothstep(-0.01, max(rw.x, 1e-4), s.x)) * step(1e-4, rw.x);
  vec2 push = (0.5 - texture(uLow, vUv).xy) * uPush;
  vec4 data = texture(uPrev, vUv + push * uTexel);
  data.xy -= 0.5;
  vec4 delta = (uFade.xxyz - 1.0) * data;
  delta += vec4(uVel * d, rw.yy * d);
  delta.zw = sign(delta.zw) * max(vec2(0.004), abs(delta.zw));
  data += delta;
  data.xy += 0.5;
  o = clamp(data, 0.0, 1.0);
}`;

// Cursor-only glass display shader (no typography mask — pure liquid glass cursor trail)
const CURSOR_DISPLAY = `${HEAD}
uniform sampler2D uPaint, uLow;
uniform vec2 uPaintTexel;
uniform float uDisp, uSeed, uTime;
uniform vec3 c0, c1, c2, c3;

vec3 ramp(vec3 deep, vec3 light, float x) {
  vec3 c = mix(vec3(0.0), deep, smoothstep(0.08, 0.42, x));
  c = mix(c, light, smoothstep(0.42, 0.78, x));
  return mix(c, vec3(1.0), smoothstep(0.93, 1.0, x));
}

float weightAt(vec2 p) {
  vec4 d = texture(uPaint, p);
  return (d.z + d.w) * 0.5;
}

vec3 scene(vec2 p) {
  vec2 q = p * vec2(4.2, 2.6);
  q += 0.5 * sin(q.yx * 1.1 + vec2(uTime * 0.16, -uTime * 0.12));
  q += 0.22 * sin(q.yx * 2.7 - uTime * 0.1);
  float phase = q.x * 2.6 + 1.7 * sin(q.y * 1.3 + q.x * 0.4);
  float v = 0.5 + 0.5 * sin(phase);
  float k = floor((phase - 1.5708) / 6.2832 + 0.5);
  float warm = mod(k, 2.0);
  float light = pow(v, 2.4);
  return mix(ramp(c0, c1, light), ramp(c2, c3, light), warm);
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec4 data = texture(uPaint, vUv);
  float weight = (data.z + data.w) * 0.5;
  if (weight <= 0.005) {
    o = vec4(0.0);
    return;
  }

  float cover = smoothstep(0.005, 0.14, weight);
  vec2 vel = (0.5 - data.xy - 0.001) * 2.0 * weight;
  float bn = hash(gl_FragCoord.xy + uSeed);
  vec2 e = uPaintTexel * 2.5;
  vec2 g = vec2(
    weightAt(vUv + vec2(e.x, 0.0)) - weightAt(vUv - vec2(e.x, 0.0)),
    weightAt(vUv + vec2(0.0, e.y)) - weightAt(vUv - vec2(0.0, e.y))
  );
  vec3 n = normalize(vec3(-g * 10.0, 1.0));
  float body = smoothstep(0.0, 0.5, weight);
  vec2 refr = n.xy * 0.09 * body;
  vec4 soft = texture(uLow, vUv);
  float softWeight = (soft.z + soft.w) * 0.5;
  float age = clamp(soft.z - soft.w, 0.0, 1.0);
  vec2 look = vUv * 0.3 + n.xy * 0.6 * body + (0.5 - soft.xy) * 2.2 + vec2(0.9, -0.5) * softWeight + vec2(age * 1.8, age * 0.45);
  vec2 velocity = vel * 6.0 * uPaintTexel;
  vec2 p = look + bn * velocity;
  vec2 disp = (refr * uDisp * 4.0 + velocity * uDisp * 2.0 + n.xy * uDisp * 0.04) * mix(0.2, 1.0, body);

  vec3 col = vec3(0.0);
  for (int i = 0; i < 9; i++) {
    vec2 q = p + velocity * 2.0 * float(i);
    col.r += scene(q + disp).r;
    col.g += scene(q).g;
    col.b += scene(q - disp).b;
  }
  col /= 9.0;

  float fres = pow(1.0 - n.z, 1.2);
  col *= 0.45 + fres * 2.1;
  col += sin(vec3(vel.x + vel.y) * 40.0 + vec3(0.0, 2.0, 4.0) * 0.5 + bn * 0.6) * (1.0 - smoothstep(-0.9, 0.4, weight)) * max(abs(vel.x), abs(vel.y)) * 0.55;
  float spec = pow(max(dot(n, normalize(vec3(-0.45, 0.6, 0.9))), 0.0), 28.0);
  col += vec3(1.0, 0.98, 0.95) * spec * 0.9 * body;
  col = max(col, 0.0);

  float alpha = clamp((max(max(col.r, col.g), col.b) * 0.72 + cover * 0.14) * cover, 0.0, 0.78);
  o = vec4(col * alpha, alpha);
}`;

const hex = (h: string) => {
  const v = parseInt(h.replace("#", ""), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
};

export function FluidCursor({
  colors = ["#4800d9", "#7900ff", "#d4ff00", "#22d3ee"],
  linger = 0.85,
  swirl = 1.05,
  aberration = 55,
}: FluidCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ colors, linger, swirl, aberration });

  useEffect(() => {
    settings.current = { colors, linger, swirl, aberration };
  });

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = matchMedia("(pointer: coarse)").matches;
    if (reduced || coarsePointer) return;

    const gl = el.getContext("webgl2", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
    });
    if (!gl) return;
    const floatExt = gl.getExtension("EXT_color_buffer_float");
    if (!floatExt) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const shaders: WebGLShader[] = [vs];
    const program = (src: string) => {
      const fs = compile(gl.FRAGMENT_SHADER, src);
      shaders.push(fs);
      const p = gl.createProgram()!;
      gl.attachShader(p, vs);
      gl.attachShader(p, fs);
      gl.bindAttribLocation(p, 0, "aPos");
      gl.linkProgram(p);
      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) {
        const name = gl.getActiveUniform(p, i)!.name;
        uniforms[name] = gl.getUniformLocation(p, name);
      }
      return { p, u: uniforms };
    };

    const P = {
      copy: program(COPY),
      blur: program(BLUR),
      paint: program(PAINT),
      display: program(CURSOR_DISPLAY),
    };

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    type Target = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number };
    const made: Target[] = [];
    const target = (w: number, h: number): Target => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.viewport(0, 0, w, h);
      gl.clearColor(0.5, 0.5, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const t = { tex, fbo, w, h };
      made.push(t);
      return t;
    };
    const freeTargets = () => {
      made.forEach((t) => {
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      });
      made.length = 0;
    };

    let W = 0;
    let H = 0;
    let curr: Target | null = null;
    let prevT: Target | null = null;
    let low: Target | null = null;
    let lowTmp: Target | null = null;

    const draw = (dest: Target | null) => {
      if (dest) {
        gl.viewport(0, 0, dest.w, dest.h);
        gl.bindFramebuffer(gl.FRAMEBUFFER, dest.fbo);
      } else {
        gl.viewport(0, 0, el.width, el.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const bind = (unit: number, t: Target) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      return unit;
    };

    const mouse = { x: 0, y: 0 };
    const prevMouse = { x: 0, y: 0 };
    let seen = false;
    let fresh = true;
    let idle = 0;
    const from = [0, 0, 0, 0];
    const to = [0, 0, 0, 0];
    const vel = [0, 0];

    const layout = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      el.width = Math.max(1, Math.round(W * dpr));
      el.height = Math.max(1, Math.round(H * dpr));
      freeTargets();
      const pw = Math.max(16, Math.round(W / 4));
      const ph = Math.max(16, Math.round(H / 4));
      const lw = Math.max(8, Math.round(W / 8));
      const lh = Math.max(8, Math.round(H / 8));
      curr = target(pw, ph);
      prevT = target(pw, ph);
      low = target(lw, lh);
      lowTmp = target(lw, lh);
      vel[0] = vel[1] = 0;
      fresh = true;
    };

    const step = (dt: number) => {
      if (!curr || !prevT || !low || !lowTmp) return;
      const { linger: lng, swirl: sw } = settings.current;
      const f = dt * 60;
      const moved = Math.hypot(mouse.x - prevMouse.x, mouse.y - prevMouse.y);
      idle = moved > 0.5 ? 0 : idle + dt;
      let radius = 42 * Math.min(moved / 75, 1);
      if (!seen) radius = 0;
      radius = (radius / Math.max(1, H)) * curr.h;
      const fade = Math.min(Math.max((idle - 0.18) * 2, 0), 1);
      const keep = 1 / Math.max(0.2, lng);
      from[0] = to[0];
      from[1] = to[1];
      from[2] = to[2];
      from[3] = to[3];
      to[0] = (mouse.x / Math.max(1, W)) * curr.w;
      to[1] = (1 - mouse.y / Math.max(1, H)) * curr.h;
      to[2] = radius;
      to[3] = 1;
      if (fresh && seen) {
        from[0] = to[0];
        from[1] = to[1];
        from[2] = to[2];
        from[3] = to[3];
        fresh = false;
      }
      const damp = Math.pow(0.8, f);
      vel[0] = vel[0] * damp + (to[0] - from[0]) * dt * 0.8;
      vel[1] = vel[1] * damp + (to[1] - from[1]) * dt * 0.8;
      prevMouse.x = mouse.x;
      prevMouse.y = mouse.y;

      [curr, prevT] = [prevT, curr];
      gl.useProgram(P.paint.p);
      const u = P.paint.u;
      gl.uniform1i(u.uPrev, bind(0, prevT));
      gl.uniform1i(u.uLow, bind(1, low));
      gl.uniform2f(u.uTexel, 1 / curr.w, 1 / curr.h);
      gl.uniform4f(u.uFrom, from[0], from[1], from[2], from[3]);
      gl.uniform4f(u.uTo, to[0], to[1], to[2], to[3]);
      gl.uniform1f(u.uPush, 20 * sw);
      gl.uniform3f(
        u.uFade,
        Math.pow(0.95 - fade * 0.06, f),
        Math.pow(0.9 - fade * 0.1, f * keep),
        Math.pow(0.72 - fade * 0.1, f * keep)
      );
      gl.uniform2f(u.uVel, vel[0], vel[1]);
      draw(curr);

      gl.useProgram(P.copy.p);
      gl.uniform1i(P.copy.u.uTexture, bind(0, curr));
      draw(low);
      gl.useProgram(P.blur.p);
      for (let i = 0; i < 2; i++) {
        gl.uniform1i(P.blur.u.uTexture, bind(0, low));
        gl.uniform2f(P.blur.u.uDelta, 1 / low.w, 0);
        draw(lowTmp);
        gl.uniform1i(P.blur.u.uTexture, bind(0, lowTmp));
        gl.uniform2f(P.blur.u.uDelta, 0, 1 / low.h);
        draw(low);
      }
    };

    const show = () => {
      if (!curr || !low) return;
      const { colors: cols, aberration: ab } = settings.current;
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, el.width, el.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const u = P.display.u;
      gl.useProgram(P.display.p);
      gl.uniform1i(u.uPaint, bind(0, curr));
      gl.uniform2f(u.uPaintTexel, 1 / curr.w, 1 / curr.h);
      gl.uniform1i(u.uLow, bind(1, low));
      gl.uniform1f(u.uDisp, (ab / 100) * 0.2);
      gl.uniform1f(u.uSeed, Math.random() * 100);
      gl.uniform1f(u.uTime, (performance.now() - born) / 1000);
      const cs = cols.map(hex);
      gl.uniform3fv(u.c0, cs[0]);
      gl.uniform3fv(u.c1, cs[1 % cs.length]);
      gl.uniform3fv(u.c2, cs[2 % cs.length]);
      gl.uniform3fv(u.c3, cs[3 % cs.length]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disable(gl.BLEND);
    };

    let raf = 0;
    let then = performance.now();
    let running = false;
    let busyUntil = 0;
    const born = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(1 / 20, Math.max(1 / 240, (now - then) / 1000));
      then = now;
      if (now < busyUntil) {
        step(dt);
        show();
        raf = requestAnimationFrame(frame);
      } else {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, el.width, el.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        running = false;
      }
    };

    const wake = () => {
      if (running) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!seen) {
        prevMouse.x = mouse.x;
        prevMouse.y = mouse.y;
        seen = true;
        fresh = true;
      }
      busyUntil = performance.now() + 2200;
      wake();
    };

    const onLeave = () => {
      seen = false;
    };

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(layout, 120);
    };

    layout();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      freeTargets();
      gl.deleteBuffer(vbo);
      gl.deleteVertexArray(vao);
      Object.values(P).forEach((p) => gl.deleteProgram(p.p));
      shaders.forEach((s) => gl.deleteShader(s));
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
