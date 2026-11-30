"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MORE_WORK, SELECTED_WORK, SITE_PROFILE, type WorkItem } from "@/data/siteData";
import { ShaderSurface, type ShaderVariant } from "./ShaderSurface";
import { ArrowUpRight } from "./Chrome";

function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const shaderVariant: ShaderVariant = item.look
    ? (`${item.look.palette}-${item.look.voice}` as ShaderVariant)
    : "ember";

  const inner = (
    <>
      {item.image ? (
        <div className="gl-plane card-media">
          <img src={item.image} alt={`${item.title} preview`} loading="lazy" />
        </div>
      ) : (
        <ShaderSurface
          className="card-media"
          variant={shaderVariant}
          seed={item.seed}
          focus={[0.25 + item.seed * 0.5, 0]}
          hoverRef={cardRef}
        >
          <span className="card-gen-title">{item.title}</span>
        </ShaderSurface>
      )}

      <div className="card-meta">
        <span className="num micro">{String(index + 1).padStart(2, "0")}</span>
        <h3>{item.title}</h3>
        <span className="kind micro">{item.kind}</span>
        <p className="line">{item.line}</p>
        <p className="highlight">{item.stats[0]}</p>
        <p className="stack">{item.stack}</p>
      </div>
    </>
  );

  return (
    <article className="card" ref={cardRef}>
      {item.href ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor={item.cta ?? "Visit"}
          aria-label={`${item.title}, opens ${item.hrefLabel}`}
        >
          {inner}
        </a>
      ) : (
        <div>{inner}</div>
      )}
    </article>
  );
}

export function WorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [travel, setTravel] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setTravel(Math.max(0, track.scrollWidth - window.innerWidth));

      const intro = track.querySelector<HTMLElement>(".work-intro");
      const media = track.querySelector<HTMLElement>(".card .card-media");
      if (intro && media) {
        const padTop = parseFloat(getComputedStyle(track).paddingTop) || 0;
        const delta = media.getBoundingClientRect().top - track.getBoundingClientRect().top - padTop;
        intro.style.setProperty("--intro-top", `${Math.max(0, Math.round(delta))}px`);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const currentNum = useTransform(scrollYProgress, (p) =>
    String(Math.min(SELECTED_WORK.length, Math.floor(p * SELECTED_WORK.length) + 1)).padStart(2, "0")
  );

  return (
    <section
      className="work"
      id="work"
      data-theme="ink"
      ref={sectionRef}
      style={{ height: `calc(${travel}px + 100svh)` }}
      aria-labelledby="work-title"
    >
      <div className="work-sticky">
        <motion.div className="work-track" ref={trackRef} style={{ x }}>
          <div className="work-intro">
            <p className="tag">
              Selected work ({String(SELECTED_WORK.length).padStart(2, "0")})
            </p>
            <div>
              <h2 className="h2" id="work-title">
                Agents,
                <br />
                <span className="tone">vision &amp; products.</span>
              </h2>
              <p className="lede" style={{ marginTop: 28 }}>
                AI systems, computer vision models, and full-stack platforms I’ve designed and
                built. Keep scrolling; the work moves sideways.
              </p>
            </div>
          </div>

          {SELECTED_WORK.map((item, idx) => (
            <WorkCard key={item.id} item={item} index={idx} />
          ))}

          <div className="card-more">
            <p className="tag">More shipped</p>
            <ul>
              {MORE_WORK.map((extra) => (
                <li key={extra.title}>
                  <a
                    href={extra.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Open"
                  >
                    <h4>{extra.title}</h4>
                    <p>{extra.note}</p>
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="btn btn-ghost"
              href={SITE_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ alignSelf: "flex-start" }}
            >
              See more on GitHub <ArrowUpRight />
            </a>
          </div>
        </motion.div>

        <div className="work-progress micro" aria-hidden="true">
          <motion.span>{currentNum}</motion.span>
          <span className="bar">
            <motion.span style={{ scaleX }} />
          </span>
          <span>{String(SELECTED_WORK.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
