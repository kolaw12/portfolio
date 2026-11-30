"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ABOUT_COPY, HERO_COPY, SITE_PROFILE, type HeroWordSegment } from "@/data/siteData";
import { ShaderSurface } from "./ShaderSurface";
import { LanyardCard } from "./LanyardCard";
import { EmberBento } from "./EmberBento";
import { ArrowUpRight, Magnetic, WordReveal } from "./Chrome";

const EASE = [0.2, 0.7, 0.1, 1] as const;

const HOVER_TOOLS: Record<
  "ai" | "design" | "build",
  Array<{ name: string; badge: string; bg: string; fg?: string }>
> = {
  ai: [],
  design: [
    { name: "Three.js", badge: "3D", bg: "linear-gradient(135deg, #ff5a1f, #ffb38a)", fg: "#111" },
    { name: "Motion", badge: "FM", bg: "#0055ff", fg: "#fff" },
    { name: "UI", badge: "UI", bg: "#1a1919", fg: "#f2efea" },
  ],
  build: [
    { name: "PyTorch", badge: "PT", bg: "#ee4c2c", fg: "#fff" },
    { name: "Next.js", badge: "NX", bg: "#f2efea", fg: "#111" },
    { name: "Docker", badge: "DK", bg: "#1d63ed", fg: "#fff" },
  ],
};

function InteractiveWord({ kind, suffix = "" }: { kind: "ai" | "design" | "build"; suffix?: string }) {
  const [on, setOn] = useState(false);
  const tools = HOVER_TOOLS[kind];

  return (
    <span
      className={`tw tw-${kind}${on ? " on" : ""}`}
      onPointerEnter={() => setOn(true)}
      onPointerLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      tabIndex={0}
      aria-label={kind === "ai" ? "AI" : `${kind}, with ${tools.map((t) => t.name).join(", ")}`}
    >
      {tools.length > 0 && (
        <span className="tw-tools" aria-hidden="true">
          {tools.map((tool, i) => (
            <span
              key={tool.name}
              className="tw-tool"
              style={
                {
                  "--i": i,
                  "--n": tools.length,
                  background: tool.bg,
                  color: tool.fg ?? "#fff",
                } as React.CSSProperties
              }
              title={tool.name}
            >
              {tool.badge}
            </span>
          ))}
        </span>
      )}

      {kind === "ai" && (
        <span className="tw-agent" aria-hidden="true">
          <span className="tw-bars">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} style={{ "--b": i } as React.CSSProperties} />
            ))}
          </span>
          thinking…
        </span>
      )}

      <span className="tw-word">
        <span className="tw-script">{kind === "ai" ? "AI" : kind}</span>
        <svg
          className="tw-underline"
          viewBox="0 0 120 14"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={kind === "build" ? "M2 8 L 118 8" : "M2 9 C 22 3, 40 12, 60 7 S 98 4, 118 8"}
          />
        </svg>
        {kind === "design" && (
          <svg className="tw-pencil" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 21l3.8-1 11-11-2.8-2.8-11 11L3 21z" />
            <path d="M15 5.2l2.8 2.8 1.6-1.6a1.4 1.4 0 0 0 0-2l-.8-.8a1.4 1.4 0 0 0-2 0L15 5.2z" />
          </svg>
        )}
        {kind === "build" && <span className="tw-caret" aria-hidden="true" />}
      </span>
      {suffix}
    </span>
  );
}

function RotatingWord({ words, active }: { words: string[]; active: boolean }) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const sizerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((prev) => (prev + 1) % words.length), 2400);
    return () => window.clearInterval(id);
  }, [active, words.length]);

  useLayoutEffect(() => {
    const measure = () => {
      if (sizerRef.current) setWidth(sizerRef.current.offsetWidth);
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [index]);

  return (
    <span className="rot" style={{ width }}>
      <span className="rot-sizer" ref={sizerRef} aria-hidden="true">
        {words[index]}
      </span>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={words[index]}
          className="rot-word"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function HeroSegment({
  seg,
  progress,
  delay,
  started,
  still,
}: {
  seg: HeroWordSegment;
  progress: MotionValue<number>;
  delay: number;
  started: boolean;
  still: boolean;
}) {
  const x = useTransform(progress, [0, 0.2], ["0vw", `${seg.dir * 28}vw`]);
  const opacity = useTransform(progress, [0.02, 0.16], [1, 0]);

  return (
    <motion.span className={`hl-words${seg.tone ? " tone" : ""}`} style={{ x, opacity }}>
      <motion.span
        className="rise"
        initial={still ? false : { y: "105%" }}
        animate={started || still ? { y: "0%" } : { y: "105%" }}
        transition={{ duration: 0.85, delay, ease: EASE }}
      >
        {seg.rotate ? <RotatingWord words={seg.rotate} active={started} /> : seg.text}
      </motion.span>
    </motion.span>
  );
}

function useCompactViewport() {
  const query = "(max-width: 760px), (max-aspect-ratio: 19/20)";
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setCompact(mql.matches);
    const onChange = () => setCompact(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return compact;
}

export function HeroAbout({ started }: { started: boolean }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lanyardWrapRef = useRef<HTMLDivElement | null>(null);
  const compact = useCompactViewport();
  const [still, setStill] = useState(false);
  const [inView, setInView] = useState(true);
  const [bentoActive, setBentoActive] = useState(false);
  const [showLanyard, setShowLanyard] = useState(true);
  const [lanyardAnchor, setLanyardAnchor] = useState(0.75);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Hero fade out
  const restOpacity = useTransform(scrollYProgress, [0.02, 0.14], [1, 0]);
  const restY = useTransform(scrollYProgress, [0, 0.16], ["0px", "24px"]);
  const windowScale = useTransform(scrollYProgress, [0.02, 0.16], [1, 0.9]);
  const lanyardOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  // About fade in + Portrait reveal on right
  const aboutOpacity = useTransform(scrollYProgress, [0.36, 0.48], [0, 1]);
  const aboutX = useTransform(scrollYProgress, [0.36, 0.5], ["-5vw", "0vw"]);
  const photoOpacity = useTransform(scrollYProgress, [0.22, 0.42], [0, 1]);
  const photoScale = useTransform(scrollYProgress, [0.22, 0.48], [0.92, 1]);
  const photoY = useTransform(scrollYProgress, [0.22, 0.5], ["-36%", "-46%"]);

  // Bento reveal
  const bentoOpacity = useTransform(scrollYProgress, [0.74, 0.86], [0, 1]);
  const bentoX = useTransform(scrollYProgress, [0.74, 0.88], ["5vw", "0vw"]);

  useMotionValueEvent(bentoOpacity, "change", (v) => setBentoActive(v > 0.01));
  useMotionValueEvent(scrollYProgress, "change", (v) => setShowLanyard(v < 0.2));

  useEffect(() => {
    if (!showLanyard || compact) return;
    const updateAnchor = () => {
      const wrap = lanyardWrapRef.current?.getBoundingClientRect();
      const nav = document.querySelector(".nav")?.getBoundingClientRect();
      const cta = document.querySelector(".header-cta")?.getBoundingClientRect();
      if (wrap?.width && nav && cta) {
        const next = Math.min(0.77, Math.max(0.68, ((nav.right + cta.left) / 2 - wrap.left) / wrap.width));
        setLanyardAnchor(next);
      }
    };
    updateAnchor();
    window.addEventListener("resize", updateAnchor);
    return () => window.removeEventListener("resize", updateAnchor);
  }, [showLanyard, compact]);

  const lines = compact ? HERO_COPY.phone : HERO_COPY.desktop;
  let segIndex = 0;

  return (
    <section
      className="hero"
      id="top"
      ref={sectionRef}
      aria-label="Introduction"
      data-theme="ink"
    >
      <div className="hero-sticky">
        <ShaderSurface className="hero-bg" variant="silk" />

        {/* Desktop 3D interactive lanyard on landing */}
        {!compact && started && showLanyard && (
          <motion.div
            className="hero-lanyard"
            ref={lanyardWrapRef}
            style={{ opacity: lanyardOpacity }}
          >
            <LanyardCard anchor={lanyardAnchor} intro={!still} caption="drag / click to flip" />
          </motion.div>
        )}

        <div className="hero-ui">
          {/* Desktop 3D voxel avatar that emerges during About phase */}
          {!compact && (
            <motion.div
              className="hero-photo"
              style={{
                opacity: photoOpacity,
                scale: photoScale,
                y: photoY,
              }}
            >
              <img src={SITE_PROFILE.avatar} alt={`${SITE_PROFILE.name} 3D voxel avatar`} />
            </motion.div>
          )}

          {/* Hero landing headline + CTA */}
          <div className="hero-copy">
            <h1 className="hero-title" aria-label={HERO_COPY.sentence}>
              {lines.map((line, lineIdx) => (
                <span
                  key={lineIdx}
                  className={`hl-line${line[0] === "W" ? " hl-line-win" : ""}`}
                  aria-hidden="true"
                >
                  {line.map((item, idx) =>
                    item === "W" ? (
                      <motion.span
                        key={idx}
                        className="hl-window"
                        style={{ opacity: restOpacity, scale: windowScale }}
                      >
                        <img src={SITE_PROFILE.portrait} alt="" />
                      </motion.span>
                    ) : (
                      <span key={idx}>
                        {idx > 0 && line[idx - 1] !== "W" ? " " : ""}
                        <HeroSegment
                          seg={item}
                          progress={scrollYProgress}
                          delay={0.08 + 0.06 * segIndex++}
                          started={started}
                          still={still}
                        />
                      </span>
                    )
                  )}
                </span>
              ))}
            </h1>

            <motion.div className="hero-rest" style={{ opacity: restOpacity, y: restY }}>
              <motion.p
                className="hero-lede"
                initial={still ? false : { opacity: 0 }}
                animate={started ? { opacity: 1 } : {}}
                transition={{ duration: 0.75, delay: 0.25 }}
              >
                {HERO_COPY.lede}
              </motion.p>
              <motion.div
                className="hero-actions"
                initial={still ? false : { opacity: 0, y: 12 }}
                animate={started ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
              >
                <Magnetic>
                  <a
                    className="btn btn-light"
                    href={SITE_PROFILE.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Open PDF"
                  >
                    View résumé <ArrowUpRight />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a className="btn btn-ghost" href="#work">
                    Selected work <ArrowUpRight />
                  </a>
                </Magnetic>
              </motion.div>
            </motion.div>
          </div>

          {/* About statement + Ember Bento revealed on scroll */}
          <motion.div className="hero-about" style={{ opacity: aboutOpacity, x: aboutX }}>
            <p className="tag">About</p>
            <p className="statement">
              <WordReveal
                text={ABOUT_COPY.statement}
                progress={scrollYProgress}
                from={0.44}
                to={0.76}
                dim={0.18}
                renderWord={(word) => {
                  const m = word.match(/^(.*?)\{(design|build|AI)\}(.*)$/);
                  if (!m) return undefined;
                  return (
                    <>
                      {m[1]}
                      <InteractiveWord
                        kind={m[2] === "AI" ? "ai" : (m[2] as "design" | "build")}
                        suffix={m[3]}
                      />
                    </>
                  );
                }}
              />
            </p>
            <EmberBento
              opacity={bentoOpacity}
              x={bentoX}
              active={bentoActive && inView}
              still={still}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll-spy anchor for the About phase */}
      <div id="about" className="about-anchor" data-spy="true" aria-hidden="true" />
    </section>
  );
}
