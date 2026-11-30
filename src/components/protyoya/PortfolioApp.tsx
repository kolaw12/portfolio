"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { MARQUEE_BAND_ITEMS } from "@/data/siteData";
import {
  GrainOverlay,
  LiquidLoader,
  SiteHeader,
  SmoothCursor,
  VelocityMarquee,
} from "./Chrome";
import { HeroAbout } from "./HeroAbout";
import { LogosMarquee } from "./LogosMarquee";
import { ExperienceSection } from "./ExperienceSection";
import { WorkSection } from "./WorkSection";
import { RecognitionSection } from "./RecognitionSection";
import { ArchSection } from "./ArchSection";
import { ServicesSection } from "./ServicesSection";
import { ContactFooter } from "./ContactFooter";

export function PortfolioApp() {
  const [started, setStarted] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStarted(true);
      setLoaderGone(true);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToId = useCallback((id: string) => {
    if (id === "top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleLoaderDone = useCallback(() => setStarted(true), []);
  const handleLoaderGone = useCallback(() => setLoaderGone(true), []);

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <GrainOverlay />
      <SmoothCursor />
      <SiteHeader onNavigate={scrollToId} />
      {!loaderGone && <LiquidLoader onDone={handleLoaderDone} onGone={handleLoaderGone} />}

      <main id="main">
        <HeroAbout started={started} />
        <LogosMarquee />
        <ExperienceSection />
        <WorkSection />
        <RecognitionSection />
        <ArchSection />

        <div data-theme="ink" className="open-band">
          <VelocityMarquee>
            <span className="marquee-item">
              {MARQUEE_BAND_ITEMS.map((item) => (
                <React.Fragment key={item.text}>
                  {item.em ? <em>{item.text}</em> : item.text} <i>/</i>{" "}
                </React.Fragment>
              ))}
            </span>
          </VelocityMarquee>
        </div>

        <ServicesSection onContactClick={() => scrollToId("contact")} />
      </main>

      <ContactFooter onBackToTop={() => scrollToId("top")} />
    </>
  );
}
