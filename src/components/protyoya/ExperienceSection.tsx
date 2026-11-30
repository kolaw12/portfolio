"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { EXPERIENCE_LIST, SITE_PROFILE, type ExperienceItem } from "@/data/siteData";
import { ShaderSurface } from "./ShaderSurface";
import { SlideLine } from "./Chrome";

const MORPH_PHOTOS = [
  { src: SITE_PROFILE.portraitAlt, alt: "Moses Kolawole at Nupat Technology" },
  { src: SITE_PROFILE.portrait, alt: "Moses Kolawole — ML & Full-Stack Engineer" },
];

function ExperienceRow({ item, index }: { item: ExperienceItem; index: number }) {
  const mainOrg = item.org.replace(/\s*\(.*\)$/, "");
  const subOrg = item.org.match(/\(.*\)$/)?.[0];

  return (
    <motion.li
      className="xp-step"
      variants={{
        hidden: { x: "8vw", opacity: 0 },
        shown: {
          x: "0vw",
          opacity: 1,
          transition: { duration: 0.85, delay: index * 0.08, ease: [0.2, 0.7, 0.1, 1] },
        },
      }}
    >
      <span className="xp-n">{String(index + 1).padStart(2, "0")}</span>
      <div className="xp-head">
        <h3>
          {mainOrg}
          {subOrg && <span className="xp-org-sub">{subOrg}</span>}
        </h3>
        <p className="xp-meta">
          {item.role} · {item.when}
        </p>
      </div>
      <p className="xp-line">{item.line}</p>
    </motion.li>
  );
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 30%", "end 85%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(MORPH_PHOTOS.length - 1, Math.max(0, Math.floor(v * MORPH_PHOTOS.length)));
    setPhotoIdx((prev) => (prev === idx ? prev : idx));
  });

  return (
    <section
      className="xp"
      id="experience"
      ref={sectionRef}
      aria-labelledby="xp-title"
      data-theme="ink"
    >
      <ShaderSurface className="xp-bg" variant="haze-aurora" radius={28} curtain seed={0.18} />

      <div className="xp-inner">
        <div className="sec-head">
          <p className="tag">Experience</p>
          <h2 className="h2" id="xp-title">
            <SlideLine>Where I’ve built,</SlideLine>
            <SlideLine from={-1}>
              <span className="tone">in brief.</span>
            </SlideLine>
          </h2>
        </div>

        <div className="xp-grid">
          <div className="xp-photo-col">
            <div className="xp-morph">
              {MORPH_PHOTOS.map((photo, idx) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{
                    opacity: idx === photoIdx ? 1 : 0,
                    transform: idx === photoIdx ? "scale(1)" : "scale(1.06)",
                  }}
                />
              ))}
            </div>
          </div>

          <motion.ol
            className="xp-steps"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.08 }}
          >
            {EXPERIENCE_LIST.map((item, idx) => (
              <ExperienceRow key={item.org} item={item} index={idx} />
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
