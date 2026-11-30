"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FEATURED_HIGHLIGHT, RECOGNITION_GROUPS, TESTIMONIAL } from "@/data/siteData";
import { ShaderSurface } from "./ShaderSurface";
import {
  ArrowUpRight,
  CompassIcon,
  DrawOnView,
  Mandala,
  SealIcon,
  SlideLine,
  TrophyIcon,
  WordReveal,
} from "./Chrome";

const GROUP_ICONS = {
  Highlights: TrophyIcon,
  Communities: CompassIcon,
  Certifications: SealIcon,
};

function FramedPrint({
  src,
  alt,
  n,
  title,
  meta,
  wide = false,
}: {
  src: string;
  alt: string;
  n: string;
  title: string;
  meta: string;
  wide?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const clipPct = useTransform(scrollYProgress, [0.05, 0.34], [100, 0]);
  const clipPath = useTransform(clipPct, (v) => `inset(${v}% 0 0 0 round 10px)`);
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0.05, 0.45], [1.12, 1.02]);

  return (
    <figure className={`print${wide ? " print-wide" : ""}`} ref={ref}>
      <div className="print-mount">
        <motion.div className="print-img" style={{ clipPath }}>
          <motion.img src={src} alt={alt} style={{ y, scale }} loading="lazy" />
        </motion.div>
      </div>
      <figcaption className="placard">
        <span className="placard-n">{n}</span>
        <span className="placard-t">{title}</span>
        <span className="placard-m">{meta}</span>
      </figcaption>
    </figure>
  );
}

function TestimonialBand() {
  const figRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: figRef,
    offset: ["start 85%", "end 55%"],
  });

  return (
    <div className="testimonial-band">
      <DrawOnView as="div" className="quote-corner quote-corner-tl">
        <Mandala />
      </DrawOnView>
      <DrawOnView as="div" className="quote-corner quote-corner-br">
        <Mandala />
      </DrawOnView>

      <figure className="testimonial" ref={figRef}>
        <span className="testimonial-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          <WordReveal text={TESTIMONIAL.quote} progress={scrollYProgress} from={0} to={0.85} dim={0.2} />
        </blockquote>
        <figcaption>
          <span className="testimonial-name">{TESTIMONIAL.name}</span>
          <span className="testimonial-role">{TESTIMONIAL.title}</span>
          <span className="testimonial-src">{TESTIMONIAL.source}</span>
        </figcaption>
      </figure>
    </div>
  );
}

export function RecognitionSection() {
  const featureRef = useRef<HTMLAnchorElement | null>(null);

  return (
    <section
      className="rec"
      id="recognition"
      aria-labelledby="rec-title"
      data-theme="ink"
    >
      <div className="sec-head">
        <p className="tag">Achievements</p>
        <h2 className="h2" id="rec-title">
          <SlideLine>Built to ship,</SlideLine>
          <SlideLine from={-1}>
            <span className="tone">proven in production.</span>
          </SlideLine>
        </h2>
      </div>

      <div className="rec-grid">
        <FramedPrint
          src="/images/olukoai-homepage.png"
          alt="Oluko AI learning platform for university students"
          n="01"
          title="Oluko AI · UNIDEL AI Symposium"
          meta="Voice, Media & Document Engineering · 2026"
        />

        <div className="rec-side">
          <a
            className="feature"
            href={FEATURED_HIGHLIGHT.href}
            target="_blank"
            rel="noopener noreferrer"
            ref={featureRef}
            data-cursor="Visit"
          >
            <ShaderSurface
              className="feature-gl"
              variant="haze-sunset"
              radius={18}
              seed={0.3}
              hoverRef={featureRef}
            />
            <span className="feature-badge">{FEATURED_HIGHLIGHT.outlet}</span>
            <span className="feature-body">
              <span className="feature-kicker">{FEATURED_HIGHLIGHT.kicker}</span>
              <span className="feature-title">{FEATURED_HIGHLIGHT.title}</span>
              <span className="feature-note">{FEATURED_HIGHLIGHT.note}</span>
            </span>
            <span className="feature-cta">
              <span className="feature-play" aria-hidden="true">
                <ArrowUpRight />
              </span>
              <span className="feature-cta-text">
                {FEATURED_HIGHLIGHT.ctaTop}
                <small>{FEATURED_HIGHLIGHT.ctaSub}</small>
              </span>
            </span>
          </a>

          {RECOGNITION_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.group];
            return (
              <div key={group.group} className="rec-group">
                <DrawOnView className="rec-group-title">
                  <Icon />
                  {group.group}
                </DrawOnView>
                <ul className="rec-list">
                  {group.rows.map((row) => (
                    <li key={row.title}>
                      <span className="place">{row.mark}</span>
                      <span>
                        {row.href ? (
                          <a
                            className="t t-link"
                            href={row.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {row.title} <ArrowUpRight />
                          </a>
                        ) : (
                          <span className="t">{row.title}</span>
                        )}
                        {row.note && <span className="o">{row.note}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <FramedPrint
          wide
          src="/images/metrogroup-homepage.png"
          alt="MetroGroup Nigeria full-stack rebuild and AI agent"
          n="02"
          title="MetroGroup Nigeria"
          meta="Next.js 15 · Groq + Cohere pgvector RAG · WhatsApp Cloud API"
        />
      </div>

      <TestimonialBand />
    </section>
  );
}
