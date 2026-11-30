"use client";

import React, { useEffect, useRef, useState } from "react";

export type ShaderVariant =
  | "silk"
  | "haze-aurora"
  | "haze-plum"
  | "haze-sunset"
  | "ember"
  | "aurora-bars"
  | "sunset-twin"
  | "mint-gate";

interface ShaderSurfaceProps {
  className?: string;
  variant: ShaderVariant;
  seed?: number;
  focus?: [number, number];
  strength?: number;
  radius?: number;
  curtain?: boolean;
  hoverRef?: React.RefObject<HTMLElement | null>;
  children?: React.ReactNode;
}

const NOISE_GLSL = `
vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float hash12(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`;

const EMBER_GLSL = `
const vec3 cInk = vec3(0.043, 0.043, 0.047);
const vec3 cOx = vec3(0.227, 0.051, 0.024);
const vec3 cEmber = vec3(1.0, 0.353, 0.122);
const vec3 cPeach = vec3(1.0, 0.702, 0.541);
vec3 ember(vec2 uv, float aspect, vec2 focus, float k, float t, float seed){
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 f = (focus - 0.5) * vec2(aspect, 1.0);
  vec2 q = vec2(snoise(p * 0.9 + vec2(t, seed * 7.0)), snoise(p * 0.9 + vec2(-t + 3.1, seed * 3.0)));
  float n = snoise(p * 0.75 + q * 0.9 + vec2(seed * 11.0, t * 0.6));
  float d = length((p - f) * vec2(0.8, 1.15)) + n * 0.18;
  float g = 1.0 - smoothstep(0.0, 1.05, d);
  vec3 col = cInk;
  col = mix(col, cOx, smoothstep(0.0, 0.45, g) * k);
  col = mix(col, cEmber, smoothstep(0.4, 0.95, g) * k);
  col = mix(col, cPeach, smoothstep(0.82, 1.0, g) * k * 0.55);
  return col;
}
`;

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const PALETTES: Record<string, { c: [string, string, string, string, string, string]; acc: number }> = {
  aurora: { c: ["#06061a", "#1d1060", "#6b3cff", "#ff6a2a", "#ffc9a8", "#3a7bff"], acc: 0.6 },
  sunset: { c: ["#12040e", "#4a0a2e", "#ff3d6e", "#ff8a3d", "#ffd2b0", "#c02bd0"], acc: 0.55 },
  mint: { c: ["#02110d", "#063a2a", "#12c99a", "#7dffb2", "#e2fff0", "#2a8cff"], acc: 0.45 },
  plum: { c: ["#0d0610", "#3a0f3a", "#b02a6a", "#ff7a3d", "#ffd2b8", "#5a2bd6"], acc: 0.5 },
};

function hexToVec3(hex: string): string {
  const r = (parseInt(hex.slice(1, 3), 16) / 255).toFixed(4);
  const g = (parseInt(hex.slice(3, 5), 16) / 255).toFixed(4);
  const b = (parseInt(hex.slice(5, 7), 16) / 255).toFixed(4);
  return `vec3(${r}, ${g}, ${b})`;
}

function buildHazeShader(paletteKey: keyof typeof PALETTES): string {
  const pal = PALETTES[paletteKey];
  const [c0, c1, c2, c3, c4, c5] = pal.c.map(hexToVec3);
  return `
precision mediump float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform float uInset;
uniform float uSeed;
uniform float uRadius;
uniform vec2 uRes;
${NOISE_GLSL}
void main(){
  vec2 uv = vUv;
  float t = uTime * 0.06;
  vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
  vec2 f = (vec2(0.3 + uSeed * 0.4 + 0.12 * sin(uTime * 0.05), -0.02) - 0.5) * vec2(uAspect, 1.0);
  vec2 q = vec2(snoise(p * 0.8 + vec2(t, uSeed * 7.0)), snoise(p * 0.8 + vec2(-t + 3.1, uSeed * 3.0)));
  float n = snoise(p * 0.7 + q * 0.75 + vec2(uSeed * 11.0, t * 0.6));
  float g = 1.0 - smoothstep(0.0, 1.15, length((p - f) * vec2(0.55, 1.1)) + n * 0.16);
  float a = smoothstep(-0.2, 0.6, snoise(p * 0.6 + q * 0.7 + vec2(t * 0.8, 4.0))) * ${pal.acc.toFixed(2)};
  vec3 col = mix(${c0}, ${c1}, smoothstep(0.0, 0.45, g));
  col = mix(col, mix(${c2}, ${c5}, a), smoothstep(0.42, 0.95, g));
  col = mix(col, ${c3}, smoothstep(0.7, 0.98, g) * 0.75);
  col = mix(col, ${c4}, smoothstep(0.9, 1.0, g) * 0.4);
  float sheen = smoothstep(0.42, 0.0, abs((uv.x * 0.8 + uv.y * 0.6) - fract(uTime * 0.018) * 2.2 + 0.4));
  col += vec3(1.0, 0.95, 0.92) * sheen * 0.035;
  col += (hash12(gl_FragCoord.xy * 0.5) - 0.5) * 0.03;
  col += (hash12(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  vec2 pp = (vUv - 0.5) * uRes;
  vec2 b = vec2((0.5 - uInset) * uRes.x, 0.5 * uRes.y);
  float r = max(uRadius, 24.0 * step(0.004, uInset));
  vec2 qq = abs(pp) - b + r;
  float d = length(max(qq, 0.0)) + min(max(qq.x, qq.y), 0.0) - r;
  gl_FragColor = vec4(col, 1.0 - smoothstep(-0.6, 0.6, d));
}
`;
}

function buildVoiceCardShader(paletteKey: keyof typeof PALETTES, mode: "bars" | "twin" | "gate"): string {
  const pal = PALETTES[paletteKey];
  const [c0, c1, c2, c3, c4, c5] = pal.c.map(hexToVec3);
  const modeCode =
    mode === "bars"
      ? `
  float N = floor(uRes.x / 9.0);
  float i = floor(uv.x * N);
  float f = fract(uv.x * N);
  float a = snoise(vec2(i * 0.13, uPhase * 0.69)) * 0.5 + 0.5;
  float b = snoise(vec2(i * 0.035 + uSeed * 9.0, uTime * 0.26)) * 0.5 + 0.5;
  float h = 0.014 + pow(a * b, 1.6) * (0.48 + 0.08 * uHover) * env;
  float px = 1.0 / uRes.y;
  float ink = (1.0 - smoothstep(-px, px, abs(uv.y - 0.58) - h * 0.5)) * smoothstep(0.3, 0.38, f) * (1.0 - smoothstep(0.62, 0.7, f));
  c = mix(c, vec3(1.0, 0.9, 0.84), ink * 0.92);
`
      : mode === "gate"
        ? `
  float t = uTime;
  float gx = 0.5;
  float inW = 0.0;
  float inR = 0.0;
  float gd = abs(uv.x - gx) * uAspect;
  float gm = smoothstep(0.26, 0.3, uv.y) * (1.0 - smoothstep(0.84, 0.88, uv.y));
  inW += (stroke(gd, 1.6) + glow(gd, 16.0) * 0.35) * gm;
  for (int k = 0; k < 7; k++) {
    float fk = float(k);
    float ly = 0.33 + fk * 0.08;
    float d = abs(uv.y - ly);
    float bad = step(0.72, hash12(vec2(fk * 3.1, floor(t * 0.16 + fk * 0.61))));
    float fp = fract(uv.x * 5.0 - uPhase * (0.355 + 0.067 * fk) + fk * 0.37);
    float dash = smoothstep(0.0, 0.015, fp) * (1.0 - smoothstep(0.28, 0.295, fp));
    float pass = mix(1.0, 1.0 - smoothstep(gx - 0.004, gx + 0.004, uv.x), bad);
    float dl = stroke(d, 2.4) * dash * pass;
    inW += stroke(d, 1.0) * 0.13 + dl * (1.0 - bad) + glow(d, 6.0) * dash * pass * 0.25 * (1.0 - bad);
    inR += dl * bad + glow(d, 7.0) * dash * pass * 0.35 * bad;
    inR += bad * exp(-pow((uv.x - gx) * uAspect / 0.012, 2.0)) * exp(-d * uRes.y / 10.0) * (0.6 + 0.4 * sin(t * 6.0 + fk));
  }
  float e = smoothstep(0.0, 0.2, uv.x) * (1.0 - smoothstep(0.8, 1.0, uv.x));
  c = mix(c, vec3(1.0, 0.34, 0.46), clamp(inR * e, 0.0, 1.0));
  c = mix(c, vec3(1.0, 0.9, 0.84), clamp(inW * mix(0.4, 1.0, e), 0.0, 1.0) * 0.92);
`
        : `
  float t = uPhase * 0.75;
  float s = pow((snoise(vec2(uv.x * 2.0, t * 0.9)) * 0.5 + 0.5) * (snoise(vec2(uv.x * 0.6 + uSeed * 9.0, t * 0.35)) * 0.5 + 0.5), 1.1) * (1.0 + 0.25 * uHover);
  float y1 = 0.57 + sin(uv.x * 13.0 - t * 1.6) * 0.11 * s * env + sin(uv.x * 29.0 - t * 2.3) * 0.03 * s * env;
  float y2 = 0.57 + sin(uv.x * 11.0 + t * 1.3 + 1.7) * 0.10 * s * env + sin(uv.x * 23.0 + t * 1.9) * 0.03 * s * env;
  float d1 = abs(uv.y - y1);
  float d2 = abs(uv.y - y2);
  float i1 = (stroke(d1, 2.0) + glow(d1, 9.0) * 0.35) * (0.3 + 0.7 * env);
  float i2 = (stroke(d2, 2.0) + glow(d2, 9.0) * 0.35) * (0.3 + 0.7 * env);
  c = mix(c, vec3(1.0, 0.9, 0.84), clamp(i1, 0.0, 1.0) * 0.92);
  c = mix(c, vec3(1.0, 0.72, 0.55), clamp(i2, 0.0, 1.0) * 0.95);
`;

  return `
precision mediump float;
varying vec2 vUv;
uniform float uTime;
uniform float uSeed;
uniform float uAspect;
uniform vec2 uFocus;
uniform vec2 uMouse;
uniform float uHover;
uniform float uPhase;
uniform vec2 uRes;
${NOISE_GLSL}
float stroke(float d, float w){ float px = 1.0 / uRes.y; return 1.0 - smoothstep(w * px * 0.5, w * px * 0.5 + 1.5 * px, d); }
float glow(float d, float w){ return exp(-d * uRes.y / w); }
vec3 field(vec2 uv, float aspect, vec2 focus, float t){
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 f = (focus - 0.5) * vec2(aspect, 1.0);
  vec2 q = vec2(snoise(p * 0.9 + vec2(t, uSeed * 7.0)), snoise(p * 0.9 + vec2(-t + 3.1, uSeed * 3.0)));
  float n = snoise(p * 0.75 + q * 0.9 + vec2(uSeed * 11.0, t * 0.6));
  float g = 1.0 - smoothstep(0.0, 1.05, length((p - f) * vec2(0.8, 1.15)) + n * 0.18);
  float a = smoothstep(-0.2, 0.6, snoise(p * 0.6 + q * 0.7 + vec2(t * 0.8, 4.0))) * ${pal.acc.toFixed(2)};
  vec3 col = mix(${c0}, ${c1}, smoothstep(0.0, 0.45, g));
  col = mix(col, mix(${c2}, ${c5}, a), smoothstep(0.4, 0.95, g));
  col = mix(col, ${c3}, smoothstep(0.68, 0.98, g) * 0.85);
  return mix(col, ${c4}, smoothstep(0.88, 1.0, g) * 0.55);
}
void main(){
  vec2 uv = vUv;
  vec2 focus = mix(uFocus, uMouse, 0.25 * uHover);
  vec3 c = field(uv, uAspect, focus, uTime * 0.035);
  float env = smoothstep(0.02, 0.25, uv.x) * (1.0 - smoothstep(0.75, 0.98, uv.x));
  ${modeCode}
  c += (hash12(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}
`;
}

const SILK_SHADER = `
precision mediump float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
${NOISE_GLSL}
float ribbon(vec2 p, float t, float off, float freq, float amp, float width){
  float y = 0.0;
  y += amp * sin(p.x * freq + t + off);
  y += amp * 0.45 * sin(p.x * freq * 2.1 - t * 1.3 + off * 1.7);
  y += 0.06 * snoise(vec2(p.x * 0.8 + off, t * 0.25));
  float d = p.y - y;
  float body = exp(-pow(d / width, 2.0));
  float crest = exp(-pow((d - width * 0.35) / (width * 0.22), 2.0));
  return body * 0.55 + crest * 0.75;
}
void main(){
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float t = uTime * 0.18;
  p = mat2(0.94, -0.34, 0.34, 0.94) * p;
  p += 0.05 * vec2(snoise(p * 1.2 + t * 0.3), snoise(p * 1.2 - t * 0.3 + 4.0));
  float w = 0.0;
  w += ribbon(p + vec2(0.0, 0.18), t, 0.0, 1.6, 0.16, 0.11) * 0.9;
  w += ribbon(p + vec2(0.0, -0.06), t * 0.8, 2.1, 1.25, 0.2, 0.16) * 0.55;
  w += ribbon(p + vec2(0.0, -0.32), t * 1.1, 4.3, 1.9, 0.12, 0.08) * 0.45;
  vec3 ink = vec3(0.043, 0.043, 0.047);
  vec3 silk = vec3(0.93, 0.92, 0.9);
  vec3 col = mix(ink, silk, clamp(w, 0.0, 1.0) * 0.42);
  float v = smoothstep(1.25, 0.25, length((vUv - 0.5) * vec2(uAspect * 0.9, 1.2)));
  col = mix(ink, col, 0.55 + 0.45 * v);
  col += (hash12(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

const EMBER_SURFACE_SHADER = `
precision mediump float;
varying vec2 vUv;
uniform float uTime;
uniform float uSeed;
uniform float uAspect;
uniform float uK;
uniform vec2 uFocus;
uniform vec2 uMouse;
uniform float uHover;
${NOISE_GLSL}
${EMBER_GLSL}
void main(){
  vec2 focus = mix(uFocus, uMouse, 0.25 * uHover);
  vec3 c = ember(vUv, uAspect, focus, uK, uTime * 0.035, uSeed);
  c += (hash12(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}
`;

const FRAGMENT_SHADERS: Record<ShaderVariant, string> = {
  silk: SILK_SHADER,
  "haze-aurora": buildHazeShader("aurora"),
  "haze-plum": buildHazeShader("plum"),
  "haze-sunset": buildHazeShader("sunset"),
  ember: EMBER_SURFACE_SHADER,
  "aurora-bars": buildVoiceCardShader("aurora", "bars"),
  "sunset-twin": buildVoiceCardShader("sunset", "twin"),
  "mint-gate": buildVoiceCardShader("mint", "gate"),
};

export function ShaderSurface({
  className = "",
  variant,
  seed = 0.3,
  focus = [0.35, 0.05],
  strength = 1,
  radius = 0,
  curtain = false,
  hoverRef,
  children,
}: ShaderSurfaceProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [glReady, setGlReady] = useState(false);
  const [focusX, focusY] = focus;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADERS[variant]);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const loc = (name: string) => gl.getUniformLocation(prog, name);
    const uTime = loc("uTime");
    const uAspect = loc("uAspect");
    const uSeed = loc("uSeed");
    const uK = loc("uK");
    const uFocus = loc("uFocus");
    const uMouse = loc("uMouse");
    const uHover = loc("uHover");
    const uPhase = loc("uPhase");
    const uInset = loc("uInset");
    const uRadius = loc("uRadius");
    const uRes = loc("uRes");

    setGlReady(true);

    let inView = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { rootMargin: "220px" }
    );
    io.observe(wrap);

    const hover = { v: 0, target: 0 };
    const mouse = { x: 0.5, y: 0.5 };
    const hoverEl = hoverRef?.current ?? wrap;

    const onEnter = () => {
      hover.target = 1;
    };
    const onLeave = () => {
      hover.target = 0;
    };
    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.x = (e.clientX - rect.left) / rect.width;
        mouse.y = 1 - (e.clientY - rect.top) / rect.height;
      }
    };

    hoverEl.addEventListener("pointerenter", onEnter);
    hoverEl.addEventListener("pointerleave", onLeave);
    hoverEl.addEventListener("pointermove", onMove);

    let rafId = 0;
    const start = performance.now();
    let prev = start;
    let phase = 0;

    const draw = () => {
      const now = performance.now();
      const dt = Math.min(0.1, (now - prev) / 1000);
      prev = now;

      if (inView) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, wrap.clientWidth);
        const h = Math.max(1, wrap.clientHeight);
        const cw = Math.round(w * dpr);
        const ch = Math.round(h * dpr);
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);

        const elapsed = reduced ? 6 : (now - start) / 1000;
        phase += dt * (0.9 + 0.7 * hover.v);
        hover.v += (hover.target - hover.v) * 0.08;

        let insetVal = 0;
        if (curtain) {
          const rect = wrap.getBoundingClientRect();
          const vh = window.innerHeight || 900;
          const t = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.85)));
          insetVal = (1 - t * t * (3 - 2 * t)) * 0.46;
        }

        if (uTime) gl.uniform1f(uTime, elapsed);
        if (uAspect) gl.uniform1f(uAspect, w / Math.max(1, h));
        if (uSeed) gl.uniform1f(uSeed, seed);
        if (uK) gl.uniform1f(uK, strength);
        if (uFocus) gl.uniform2f(uFocus, focusX, focusY);
        if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
        if (uHover) gl.uniform1f(uHover, hover.v);
        if (uPhase) gl.uniform1f(uPhase, phase);
        if (uInset) gl.uniform1f(uInset, insetVal);
        if (uRadius) gl.uniform1f(uRadius, radius * dpr);
        if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      hoverEl.removeEventListener("pointerenter", onEnter);
      hoverEl.removeEventListener("pointerleave", onLeave);
      hoverEl.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variant, seed, focusX, focusY, strength, radius, curtain, hoverRef]);

  return (
    <div ref={wrapRef} className={`gl-plane ${glReady ? "gl-ready" : ""} ${className}`}>
      <div className="gl-fallback" aria-hidden="true" />
      <canvas ref={canvasRef} className="shader-canvas" aria-hidden="true" />
      {children}
    </div>
  );
}
