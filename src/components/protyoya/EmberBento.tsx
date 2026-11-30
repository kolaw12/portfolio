"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, type MotionValue } from "framer-motion";
import { ABOUT_COPY, SITE_PROFILE } from "@/data/siteData";

const BENTO_VS = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const BENTO_FS = `
precision mediump float;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform float uRad;
uniform vec4 uRect[3];
uniform float uSeed[3];
uniform float uK[3];
uniform float uHover[3];
uniform vec2 uMouse;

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
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }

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

float sdRound(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec4 o = vec4(0.0);
  for (int i = 0; i < 3; i++) {
    vec4 r = uRect[i];
    float sd = sdRound(px - (r.xy + r.zw * 0.5), r.zw * 0.5, uRad);
    float m = 1.0 - smoothstep(-0.6, 0.6, sd);
    if (m <= 0.0) continue;
    vec2 uv = vec2((px.x - r.x) / r.z, 1.0 - (px.y - r.y) / r.w);
    vec2 focus = mix(vec2(0.5, 0.0), uMouse, 0.25 * uHover[i]);
    vec3 hot = ember(uv, r.z / max(1.0, r.w), focus, 1.0, uTime * 0.035, uSeed[i]);
    float din = max(-sd, 0.0) / uDpr;
    float rim = exp(-din / 7.0) * (0.55 + 0.45 * uK[i]) + smoothstep(0.38, 0.0, uv.y) * 0.55 * uK[i];
    vec3 c = mix(vec3(0.055, 0.05, 0.05), hot * 1.15 + vec3(0.06, 0.02, 0.0), clamp(rim, 0.0, 1.0));
    c += (hash12(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
    o = vec4(c, 1.0) * m;
  }
  gl_FragColor = o;
}
`;

interface WeatherState {
  word: string;
  deg: string;
}

function getLagosTime(): string {
  try {
    return new Date().toLocaleTimeString("en-GB", {
      timeZone: SITE_PROFILE.timezone,
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "12:00";
  }
}

function weatherWord(code: number, isDay: number): string {
  if (code === 0) return isDay ? "Sunny" : "Clear";
  if (code <= 2) return "Fair";
  if (code === 3) return "Overcast";
  if (code === 45 || code === 48) return "Misty";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rainy";
  if (code <= 82) return "Showers";
  return "Stormy";
}

function useLagosWeather(active: boolean): WeatherState | null {
  const [wx, setWx] = useState<WeatherState | null>(null);

  useEffect(() => {
    if (!active || wx) return;

    const cacheKey = "lagos-wx";
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) ?? "null");
      if (cached && Date.now() - cached.at < 1200000) {
        setWx(cached.wx);
        return;
      }
    } catch {
      // ignore storage errors
    }

    let alive = true;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${SITE_PROFILE.lat}&longitude=${SITE_PROFILE.lon}&current=temperature_2m,weather_code,is_day`;
    fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!alive || !data?.current) return;
        const next: WeatherState = {
          word: weatherWord(data.current.weather_code, data.current.is_day),
          deg: `${Math.round(data.current.temperature_2m)}°C`,
        };
        setWx(next);
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), wx: next }));
        } catch {
          // ignore
        }
      })
      .catch(() => {
        // graceful silent fallback
      });

    return () => {
      alive = false;
    };
  }, [active, wx]);

  return wx;
}

interface EmberBentoProps {
  opacity: MotionValue<number>;
  x: MotionValue<string>;
  active: boolean;
  still: boolean;
}

export function EmberBento({ opacity, x, active, still }: EmberBentoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [clock, setClock] = useState(getLagosTime);
  const [activeTile, setActiveTile] = useState(0);
  const [glOk, setGlOk] = useState(true);
  const weather = useLagosWeather(active);

  const { focus, design, based } = ABOUT_COPY.bento;

  useEffect(() => {
    if (!active) return;
    setClock(getLagosTime());
    const id = setInterval(() => setClock(getLagosTime()), 20000);
    return () => clearInterval(id);
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = containerRef.current;
    if (!active || !canvas || !root) return;

    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
    });
    if (!gl) {
      setGlOk(false);
      return;
    }

    const makeShader = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = makeShader(gl.VERTEX_SHADER, BENTO_VS);
    const fs = makeShader(gl.FRAGMENT_SHADER, BENTO_FS);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      setGlOk(false);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setGlOk(false);
      return;
    }

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const loc = (n: string) => gl.getUniformLocation(prog, n);
    const tiles = Array.from(root.querySelectorAll<HTMLElement>(".rb-tile"));
    const seeds = new Float32Array([0.3, 0.66, 0.9]);
    const heat = [0.35, 0.35, 0.35];
    const hov = [0, 0, 0];
    let hoveredIdx = -1;
    const mouse = [0.5, 0.5];

    const cleanups = tiles.map((tile, idx) => {
      const enter = () => {
        hoveredIdx = idx;
      };
      const leave = () => {
        hoveredIdx = -1;
      };
      tile.addEventListener("pointerenter", enter);
      tile.addEventListener("pointerleave", leave);
      return () => {
        tile.removeEventListener("pointerenter", enter);
        tile.removeEventListener("pointerleave", leave);
      };
    });

    const onMove = (e: PointerEvent) => {
      const tile = (e.target as HTMLElement | null)?.closest<HTMLElement>(".rb-tile");
      if (!tile) return;
      const rect = tile.getBoundingClientRect();
      mouse[0] = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse[1] = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
    };
    root.addEventListener("pointermove", onMove);

    const start = performance.now();
    let raf = 0;
    let lastLit = -1;

    const frame = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, root.clientWidth);
      const h = Math.max(1, root.clientHeight);
      const cw = Math.round(w * dpr);
      const ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);

      const elapsed = still ? 8 : (performance.now() - start) / 1000;
      const rects = tiles.flatMap((el) => [
        el.offsetLeft * dpr,
        el.offsetTop * dpr,
        el.offsetWidth * dpr,
        el.offsetHeight * dpr,
      ]);
      const lit = hoveredIdx >= 0 ? hoveredIdx : Math.floor(elapsed / 3.2) % 3;
      for (let i = 0; i < 3; i++) {
        heat[i] += ((i === lit ? 1 : 0.35) - heat[i]) * (still ? 1 : 0.03);
        hov[i] += ((hoveredIdx === i ? 1 : 0) - hov[i]) * 0.06;
      }
      if (lit !== lastLit) {
        lastLit = lit;
        setActiveTile(lit);
      }

      gl.uniform2f(loc("uRes"), canvas.width, canvas.height);
      gl.uniform1f(loc("uDpr"), dpr);
      gl.uniform1f(loc("uTime"), elapsed);
      gl.uniform1f(loc("uRad"), 20 * dpr);
      gl.uniform4fv(loc("uRect"), new Float32Array(rects));
      gl.uniform1fv(loc("uSeed"), seeds);
      gl.uniform1fv(loc("uK"), new Float32Array(heat));
      gl.uniform1fv(loc("uHover"), new Float32Array(hov));
      gl.uniform2f(loc("uMouse"), mouse[0], mouse[1]);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!still) {
        raf = requestAnimationFrame(frame);
      }
    };

    frame();

    return () => {
      cancelAnimationFrame(raf);
      cleanups.forEach((fn) => fn());
      root.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [active, still]);

  return (
    <motion.div
      ref={containerRef}
      className={`rb${glOk ? "" : " rb-flat"}`}
      style={{ opacity, x }}
    >
      <canvas ref={canvasRef} className="rb-canvas" aria-hidden="true" />

      <div className={`rb-tile rb-focus${activeTile === 0 ? " on" : ""}`}>
        <div className="rb-top">
          <span className="rb-k">{focus.k}</span>
          <p className="rb-bub rb-ask">{focus.ask}</p>
          <p className="rb-bub rb-reply">{focus.reply}</p>
        </div>
        <div className="rb-bottom">
          <span className="rb-word">{focus.word}</span>
          <span className="rb-note">{focus.note}</span>
        </div>
      </div>

      <div className={`rb-tile rb-design${activeTile === 1 ? " on" : ""}`}>
        <span className="rb-k">{design.k}</span>
        <div className="rb-bottom rb-row">
          <span className="rb-word">{design.word}</span>
          <span className="rb-chips" aria-label={design.note}>
            {design.chips.map((chip) => (
              <span key={chip} className="rb-chip">
                {chip}
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className={`rb-tile rb-based${activeTile === 2 ? " on" : ""}`}>
        <span className="rb-k">{based.k}</span>
        <span className="rb-meta">
          <span>
            {clock} {SITE_PROFILE.tzAbbr}
          </span>
          {weather && <span>{weather.deg}</span>}
        </span>
        <div className="rb-bottom rb-row">
          <span className="rb-word" aria-label={based.note}>
            {based.word}
          </span>
          {weather && <span className="rb-wx">{weather.word}</span>}
        </div>
      </div>
    </motion.div>
  );
}
