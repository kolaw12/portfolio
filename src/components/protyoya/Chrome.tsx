"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
  type MotionValue,
} from "framer-motion";
import { NAV_ITEMS, SITE_PROFILE } from "@/data/siteData";

export function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function GrainOverlay() {
  const [dataUrl, setDataUrl] = useState("");

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 220;
    canvas.height = 220;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = ctx.createImageData(220, 220);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    setDataUrl(canvas.toDataURL("image/png"));
  }, []);

  if (!dataUrl) return null;
  return (
    <div
      className="grain"
      aria-hidden="true"
      style={{ "--grain": `url(${dataUrl})` } as React.CSSProperties}
    />
  );
}

export function SmoothCursor() {
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [coarse, setCoarse] = useState(true);

  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const scale = useSpring(1, { stiffness: 500, damping: 35 });

  useEffect(() => {
    const isCoarse =
      window.matchMedia("(hover: none), (pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCoarse(isCoarse);
    if (isCoarse) return;

    document.documentElement.classList.add("has-smooth-cursor");

    const pos = { x: -100, y: -100, tx: -100, ty: -100 };
    let lastPos = { x: 0, y: 0 };
    let lastTime = Date.now();
    let timer = 0;
    let firstMove = true;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor || "");

      const now = Date.now();
      const dt = now - lastTime;
      const vx = dt > 0 ? (e.clientX - lastPos.x) / dt : 0;
      const vy = dt > 0 ? (e.clientY - lastPos.y) / dt : 0;
      lastPos = { x: e.clientX, y: e.clientY };
      lastTime = now;

      if (firstMove) {
        firstMove = false;
        cx.jump(e.clientX);
        cy.jump(e.clientY);
        setVisible(true);
      } else {
        cx.set(e.clientX);
        cy.set(e.clientY);
      }

      if (Math.hypot(vx, vy) > 0.15) {
        scale.set(0.92);
        window.clearTimeout(timer);
        timer = window.setTimeout(() => scale.set(1), 140);
      }
    };

    const tick = () => {
      pos.x += (pos.tx - pos.x) * 0.2;
      pos.y += (pos.ty - pos.y) * 0.2;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-smooth-cursor");
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [cx, cy, scale]);

  if (coarse) return null;

  return (
    <>
      <div
        ref={pillRef}
        className={`cursor ${label ? "is-active" : ""}`}
        aria-hidden="true"
      >
        <span className="cursor-label">
          {label} <ArrowUpRight />
        </span>
      </div>
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: cx,
          top: cy,
          translateX: "calc(-50% + 7px)",
          translateY: "calc(-50% + 14px)",
          rotate: -22,
          scale,
          zIndex: 10000,
          pointerEvents: "none",
          willChange: "transform",
          opacity: visible ? 1 : 0,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="50"
          height="54"
          viewBox="0 0 50 54"
          fill="none"
          style={{ transform: "scale(0.5)" }}
        >
          <path
            d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6849 44.8902 43.4884 42.9759 42.6817 41.1495Z"
            fill="black"
          />
          <path
            d="M43.7146 40.6933L28.5431 6.34306C27.3556 3.65428 23.5772 3.69516 22.3668 6.32755L6.57226 40.6778C5.3134 43.4156 7.97238 46.298 10.803 45.2549L24.7662 40.109C25.0221 40.0147 25.2999 40.0156 25.5494 40.1082L39.4193 45.254C42.2261 46.2953 44.9254 43.4347 43.7146 40.6933Z"
            stroke="white"
            strokeWidth="2.25825"
          />
        </svg>
      </motion.div>
    </>
  );
}

interface SiteHeaderProps {
  onNavigate?: (id: string) => void;
}

export function SiteHeader({ onNavigate }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("top");
  const progressRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
      setScrolled(y > 24);

      const mid = window.innerHeight * 0.5;
      let current = "top";
      document
        .querySelectorAll<HTMLElement>("main section[id], main [data-spy][id], footer[id]")
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top <= mid && rect.bottom > mid) {
            current = el.id;
          }
        });
      setActiveId(current);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <header className={`site-header theme-ink${scrolled ? " is-scrolled" : ""}`}>
      <a
        className="brand"
        href="#top"
        aria-label={`${SITE_PROFILE.name}, back to top`}
        onClick={(e) => handleLinkClick(e, "top")}
      >
        {SITE_PROFILE.first}
      </a>

      <nav className="nav" aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeId === item.id ? "true" : undefined}
            onClick={(e) => handleLinkClick(e, item.id)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-end">
        <a
          className="header-resume"
          href={SITE_PROFILE.resume}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Resume PDF"
        >
          <span>Resume</span>
          <span className="dl-arrow" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </a>
        <a
          className="header-cta"
          href="#contact"
          onClick={(e) => handleLinkClick(e, "contact")}
        >
          Say hey{" "}
          <span className="cta-arrow" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </a>
      </div>

      <span className="progress" aria-hidden="true">
        <span ref={progressRef} />
      </span>
    </header>
  );
}

interface LiquidLoaderProps {
  onDone: () => void;
  onGone: () => void;
}

const LOADER_DURATION = 1100;
const LOADER_FONT: React.SVGProps<SVGTextElement> = {
  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  fontSize: 200,
  fontWeight: 500,
  letterSpacing: -14,
};

export function LiquidLoader({ onDone, onGone }: LiquidLoaderProps) {
  const textRef = useRef<SVGTextElement | null>(null);
  const frontWaveRef = useRef<SVGPathElement | null>(null);
  const backWaveRef = useRef<SVGPathElement | null>(null);
  const [box, setBox] = useState({ x: 8, y: -150, w: 530, h: 164 });
  const boxRef = useRef(box);
  boxRef.current = box;
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      const b = textRef.current?.getBBox();
      if (b && b.width > 0) {
        const next = { x: b.x, y: b.y, w: b.width, h: b.height };
        boxRef.current = next;
        setBox(next);
      }
    };
    measure();
    document.fonts?.ready.then(measure);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDone(true);
      onDone();
      onGone();
      return;
    }

    const start = performance.now();
    let raf = 0;

    const buildWave = (level: number, amp: number, phase: number) => {
      const b = boxRef.current;
      let d = `M ${b.x - 20} ${b.y + b.h + 20} `;
      for (let i = 0; i <= 24; i++) {
        const x = b.x - 20 + ((b.w + 40) * i) / 24;
        const y =
          level + Math.sin(i * 0.62 + phase) * amp + Math.sin(i * 0.27 - phase * 0.7) * amp * 0.5;
        d += `L ${x.toFixed(1)} ${y.toFixed(1)} `;
      }
      return d + `L ${b.x + b.w + 20} ${b.y + b.h + 20} Z`;
    };

    const tick = () => {
      const b = boxRef.current;
      const now = performance.now();
      const t = Math.min(1, (now - start) / LOADER_DURATION);
      const fill = t < 1 ? t ** 1.55 * (1 - 0.12 * Math.sin(Math.PI * t)) : 1;
      const level = b.y + b.h * (1.04 - fill * 1.12);
      const amp = b.h * 0.045 * (1 - fill * 0.7);
      const phase = now / 480;

      frontWaveRef.current?.setAttribute("d", buildWave(level, amp, phase));
      backWaveRef.current?.setAttribute("d", buildWave(level - amp * 0.8, amp * 0.8, phase + 1.9));

      if (fill >= 1) {
        setDone(true);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone, onGone]);

  useEffect(() => {
    if (!done) return;
    onDone();
    const t2 = window.setTimeout(onGone, 900);
    return () => {
      window.clearTimeout(t2);
    };
  }, [done, onDone, onGone]);

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1, backdropFilter: "blur(28px) saturate(1.2)" }}
      animate={done ? { opacity: 0, backdropFilter: "blur(0px) saturate(1)" } : {}}
      transition={{ duration: 0.95, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
      aria-hidden="true"
    >
      <motion.svg
        className="loader-word"
        viewBox={`${box.x - 8} ${box.y - 8} ${box.w + 16} ${box.h + 16}`}
        animate={done ? { opacity: 0, scale: 1.05, y: -16 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
      >
        <defs>
          <clipPath id="loader-clip">
            <text x="0" y="0" {...LOADER_FONT}>
              {SITE_PROFILE.first}
            </text>
          </clipPath>
        </defs>
        <text ref={textRef} x="0" y="0" {...LOADER_FONT} className="loader-outline">
          {SITE_PROFILE.first}
        </text>
        <g clipPath="url(#loader-clip)">
          <path ref={backWaveRef} fill="rgba(242, 239, 234, 0.35)" />
          <path ref={frontWaveRef} fill="#f2efea" />
        </g>
      </motion.svg>
    </motion.div>
  );
}

export function Magnetic({
  children,
  strength = 0.28,
}: {
  children: React.ReactNode;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const x = useSpring(0, { stiffness: 220, damping: 18 });
  const y = useSpring(0, { stiffness: 220, damping: 18 });

  return (
    <motion.span
      ref={ref}
      className="magnetic"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!ref.current || window.matchMedia("(pointer: coarse)").matches) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * strength);
        y.set((e.clientY - rect.top - rect.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

export function SlideLine({
  children,
  from = 1,
  className = "",
}: {
  children: React.ReactNode;
  from?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 105%", "start 68%"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [`${from * 30}%`, "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <span ref={ref} className={`slide-line ${className}`}>
      <motion.span style={{ x, opacity }}>{children}</motion.span>
    </span>
  );
}

function RevealWord({
  children,
  progress,
  range,
  dim,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  dim: number;
}) {
  const opacity = useTransform(progress, range, [dim, 1]);
  return (
    <motion.span className="w" style={{ opacity }}>
      {children}
    </motion.span>
  );
}

export function WordReveal({
  text,
  progress,
  from,
  to,
  dim = 0.16,
  renderWord,
}: {
  text: string;
  progress: MotionValue<number>;
  from: number;
  to: number;
  dim?: number;
  renderWord?: (word: string) => React.ReactNode | undefined;
}) {
  const words = text.split(" ");
  const step = (to - from) / words.length;
  return (
    <>
      {words.map((word, idx) => {
        const start = from + idx * step;
        const custom = renderWord?.(word);
        return (
          <RevealWord key={idx} progress={progress} range={[start, start + step * 3]} dim={dim}>
            {custom ?? word}
            {idx < words.length - 1 ? " " : ""}
          </RevealWord>
        );
      })}
    </>
  );
}

export function VelocityMarquee({ children }: { children: React.ReactNode }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVel = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVel, { damping: 50, stiffness: 400 });
  const velFactor = useTransform(smoothVel, [-2000, 0, 2000], [-5, 0, 5], { clamp: false });
  const dirRef = useRef(1);
  const x = useTransform(baseX, (v) => `${((v % 50) + 50) % 50 - 50}%`);

  useAnimationFrame((_, delta) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vf = velFactor.get();
    if (vf < 0) dirRef.current = -1;
    else if (vf > 0) dirRef.current = 1;
    baseX.set(baseX.get() + dirRef.current * -2.2 * (delta / 1000) * (1 + Math.abs(vf)));
  });

  return (
    <div className="marquee" aria-hidden="true">
      <motion.div className="marquee-track" style={{ x }}>
        {children}
        {children}
      </motion.div>
    </div>
  );
}

export function DrawOnView({
  as = "span",
  className = "",
  children,
}: {
  as?: "span" | "div";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag ref={ref as never} className={`${className}${drawn ? " drawn" : ""}`}>
      {children}
    </Tag>
  );
}

export function Mandala() {
  const petals = (count: number, r1: number, r2: number, spread: number, delay: number) =>
    Array.from({ length: count }, (_, idx) => {
      const deg = (idx / count) * 360;
      const mid = 300 - (r1 + r2) / 2;
      return (
        <path
          key={`${r1}-${idx}`}
          className="mini-draw"
          pathLength={1}
          style={{ "--i": delay + idx * 0.01 } as React.CSSProperties}
          transform={`rotate(${deg} 300 300)`}
          d={`M300 ${300 - r1}C${300 - spread} ${mid} ${300 - spread} ${mid} 300 ${300 - r2}C${300 + spread} ${mid} ${300 + spread} ${mid} 300 ${300 - r1}z`}
        />
      );
    });

  const ring = (r: number, delay: number, dashed = false) => (
    <circle
      key={`c${r}`}
      className="mini-draw"
      pathLength={1}
      style={{ "--i": delay } as React.CSSProperties}
      cx="300"
      cy="300"
      r={r}
      strokeDasharray={dashed ? "0.004 0.012" : undefined}
    />
  );

  return (
    <svg
      className="mandala"
      viewBox="0 0 600 600"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {ring(18, 0)}
      {petals(8, 18, 62, 16, 0.4)}
      {ring(66, 1)}
      {petals(16, 66, 120, 14, 1.4)}
      {ring(126, 2)}
      {ring(134, 2.3, true)}
      {petals(24, 134, 196, 12, 2.6)}
      {ring(202, 3.4)}
      {petals(32, 202, 250, 8, 3.8)}
      {ring(256, 4.6)}
      {ring(266, 4.8, true)}
      {petals(48, 266, 296, 5, 5)}
    </svg>
  );
}

export function TrophyIcon() {
  return (
    <svg
      className="mini-art"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className="mini-draw" pathLength={1} style={{ "--i": 0 } as React.CSSProperties} d="M15 6h18v12a9 9 0 0 1-18 0z" />
      <path className="mini-draw" pathLength={1} style={{ "--i": 1 } as React.CSSProperties} d="M15 10H9v3a6 6 0 0 0 6 6M33 10h6v3a6 6 0 0 1-6 6" />
      <path className="mini-draw" pathLength={1} style={{ "--i": 2 } as React.CSSProperties} d="M24 27v7M17 42h14l-2-8H19z" />
    </svg>
  );
}

export function CompassIcon() {
  return (
    <svg
      className="mini-art"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className="mini-draw" pathLength={1} style={{ "--i": 0 } as React.CSSProperties} d="M24 4a20 20 0 1 1 0 40 20 20 0 0 1 0-40z" />
      <path className="mini-draw" pathLength={1} style={{ "--i": 1 } as React.CSSProperties} d="M30.5 17.5 27 27l-9.5 3.5L21 21z" />
      <path className="mini-draw" pathLength={1} style={{ "--i": 2 } as React.CSSProperties} d="M24 7v3M24 38v3M7 24h3M38 24h3" />
    </svg>
  );
}

export function SealIcon() {
  return (
    <svg
      className="mini-art"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        className="mini-draw"
        pathLength={1}
        style={{ "--i": 0 } as React.CSSProperties}
        d="M24 4l4 3 5-.5 1.8 4.6 4.6 1.8L39 18l3 4-3 4 .4 5.1-4.6 1.8L33 37.5 28 37l-4 3-4-3-5 .5-1.8-4.6-4.6-1.8L9 26l-3-4 3-4-.4-5.1 4.6-1.8L15 6.5l5 .5z"
      />
      <path className="mini-draw" pathLength={1} style={{ "--i": 1 } as React.CSSProperties} d="M18 22.5l4 4 8-8" />
    </svg>
  );
}

export function LandmarkIcon() {
  // Hairline architectural bridge icon representing Lagos Lekki-Ikoyi Link Bridge
  return (
    <svg
      className="mini-art"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className="mini-draw" pathLength={1} style={{ "--i": 0 } as React.CSSProperties} d="M4 36h40" />
      <path className="mini-draw" pathLength={1} style={{ "--i": 1 } as React.CSSProperties} d="M24 9v27M21 36l3-27 3 27" />
      <path className="mini-draw" pathLength={1} style={{ "--i": 2 } as React.CSSProperties} d="M24 12L8 36M24 16L13 36M24 20L18 36" />
      <path className="mini-draw" pathLength={1} style={{ "--i": 3 } as React.CSSProperties} d="M24 12l16 24M24 16l11 20M24 20l6 16" />
    </svg>
  );
}

export function LiveClock({ prefix = SITE_PROFILE.city }: { prefix?: string }) {
  const formatTime = () => {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: SITE_PROFILE.timezone,
      }).format(new Date());
    } catch {
      return "12:00";
    }
  };

  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    setTime(formatTime());
    const id = window.setInterval(() => setTime(formatTime()), 10000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="clock micro">
      {prefix} {time} {SITE_PROFILE.tzAbbr}
    </span>
  );
}
