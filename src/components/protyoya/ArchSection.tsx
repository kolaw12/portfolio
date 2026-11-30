"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_PROFILE } from "@/data/siteData";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function ArchSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [vp, setVp] = useState({ w: 1440, h: 900 });

  useEffect(() => {
    const update = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const isPhone = vp.w < 760;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const eased = useTransform(scrollYProgress, (p) => easeInOutCubic(clamp01((p - 0.08) / 0.62)));

  const clipPath = useTransform(eased, (e) => {
    const w = isPhone ? vp.w * 0.56 : Math.min(vp.w * 0.24, 380);
    const h = Math.min(w * 1.38, vp.h * 0.62);
    const insetX = ((vp.w - w) / 2) * (1 - e);
    const insetY = ((vp.h - h) / 2) * (1 - e);
    const archTop = ((vp.w - insetX * 2) / 2) * (1 - e);
    const bottomR = 14 * (1 - e);
    return `inset(${insetY}px ${insetX}px ${insetY}px ${insetX}px round ${archTop}px ${archTop}px ${bottomR}px ${bottomR}px)`;
  });

  const imgScale = useTransform(eased, [0, 1], [1.14, 1]);
  const rightX = useTransform(eased, [0, 1], ["0vw", "42vw"]);
  const leftX = useTransform(eased, [0, 1], ["0vw", "-42vw"]);
  const downY = useTransform(eased, [0, 1], ["0vh", "30vh"]);
  const upY = useTransform(eased, [0, 1], ["0vh", "-30vh"]);
  const wordOpacity = useTransform(eased, [0, 0.55], [1, 0]);

  return (
    <section className="arch" ref={sectionRef} aria-label="Beyond the terminal" data-theme="ink">
      <div className="arch-sticky">
        <motion.div className="arch-frame" style={{ clipPath }}>
          <motion.img
            src={SITE_PROFILE.portrait}
            alt="Moses Kolawole standing portrait"
            style={{ scale: imgScale, objectPosition: "50% 22%" }}
            loading="lazy"
          />
        </motion.div>

        <motion.span
          className="arch-word arch-l"
          style={isPhone ? { y: upY, opacity: wordOpacity } : { x: leftX, opacity: wordOpacity }}
          aria-hidden="true"
        >
          Off the
        </motion.span>
        <motion.span
          className="arch-word arch-r"
          style={isPhone ? { y: downY, opacity: wordOpacity } : { x: rightX, opacity: wordOpacity }}
          aria-hidden="true"
        >
          clock.
        </motion.span>
      </div>
    </section>
  );
}
