"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { SERVICES_LIST, type ServiceDetail } from "@/data/siteData";
import { ShaderSurface } from "./ShaderSurface";
import { ArrowUpRight, DrawOnView, Mandala, SlideLine } from "./Chrome";

const st = (i: number) => ({ "--i": i }) as React.CSSProperties;

function P({ i, ...props }: React.SVGProps<SVGPathElement> & { i: number }) {
  return <path pathLength={1} className="hl-draw" style={st(i)} {...props} />;
}
function R({ i, ...props }: React.SVGProps<SVGRectElement> & { i: number }) {
  return <rect pathLength={1} className="hl-draw" style={st(i)} {...props} />;
}
function C({ i, ...props }: React.SVGProps<SVGCircleElement> & { i: number }) {
  return <circle pathLength={1} className="hl-draw" style={st(i)} {...props} />;
}
function L({ i, ...props }: React.SVGProps<SVGLineElement> & { i: number }) {
  return <line pathLength={1} className="hl-draw" style={st(i)} {...props} />;
}

function HairlineFrame({
  label,
  person,
  children,
}: {
  label: string;
  person: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <svg
      className="hl-art"
      viewBox="0 0 640 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      <g>{person}</g>
      <g transform="translate(160 0)">{children}</g>
    </svg>
  );
}

const Head = ({ x, y, i }: { x: number; y: number; i: number }) => (
  <>
    <C i={i} cx={x} cy={y} r={21} />
    <P i={i + 0.3} d={`M${x - 20} ${y - 6}c4-18 30-24 40-6`} />
  </>
);

function AgentsArt() {
  const person = (
    <>
      <Head x={92} y={120} i={0.5} />
      <P i={1.5} d="M92 141v14M50 330c0-88 14-148 42-158 28 10 42 70 42 158" />
      <P i={2} d="M66 200c-6 40-4 78 2 110" />
      <P i={2.5} d="M126 178c26-4 48-14 66-30" />
      <P i={3} d="M192 148l10-6M192 148l4 10" />
    </>
  );

  return (
    <HairlineFrame label="Hairline drawing of an AI agent connected to four retrieval tools" person={person}>
      <R i={0} x={196} y={136} width={88} height={88} rx={20} />
      <P i={1} d="M240 156c3 12 8 17 20 20-12 3-17 8-20 20-3-12-8-17-20-20 12-3 17-8 20-20z" />
      <P i={2} d="M264 152c1.5 5 3.5 7 8 8-4.5 1-6.5 3-8 8-1.5-5-3.5-7-8-8 4.5-1 6.5-3 8-8z" />
      {[
        { x: 52, y: 40 },
        { x: 338, y: 40 },
        { x: 52, y: 270 },
        { x: 338, y: 270 },
      ].map((box, idx) => (
        <g key={idx}>
          <R i={3 + idx} x={box.x} y={box.y} width={90} height={50} rx={12} />
          <L i={4 + idx} x1={box.x + 16} y1={box.y + 19} x2={box.x + 62} y2={box.y + 19} />
          <L i={4.5 + idx} x1={box.x + 16} y1={box.y + 31} x2={box.x + 46} y2={box.y + 31} />
        </g>
      ))}
      <P i={8} d="M196 160C160 150 150 110 142 90" />
      <P i={8.5} d="M284 160C320 150 330 110 338 90" />
      <P i={9} d="M196 200C160 210 150 250 142 270" />
      <P i={9.5} d="M284 200C320 210 330 250 338 270" />
      <P i={10} d="M136 96l6-6 2 8M344 96l-6-6-2 8M136 264l6 6 2-8M344 264l-6 6-2-8" />
      <P i={11} d="M222 136c-6-30 42-30 36 0" />
      <L i={13} x1={196} y1={250} x2={284} y2={250} />
      <L i={13.5} x1={210} y1={262} x2={270} y2={262} />
    </HairlineFrame>
  );
}

function VisionArt() {
  const person = (
    <>
      <Head x={98} y={118} i={0.5} />
      <P i={1.5} d="M98 139v12M64 262c-4-60 8-100 34-110 24 8 36 40 38 78" />
      <P i={2} d="M136 196c22 0 44-8 66-26" />
      <P i={3} d="M64 262h70l14 60M76 262l-10 60M118 262v60" />
      <L i={3.5} x1={56} y1={262} x2={146} y2={262} />
    </>
  );

  return (
    <HairlineFrame label="Hairline drawing of computer vision bounding boxes and neural detection" person={person}>
      {/* Camera viewport */}
      <R i={0} x={80} y={48} width={320} height={240} rx={16} />
      {/* Detection bounding boxes */}
      <R i={2} x={112} y={84} width={116} height={140} rx={6} strokeDasharray="6 4" />
      <R i={3} x={246} y={112} width={122} height={112} rx={6} />
      {/* Confidence tags */}
      <R i={4} x={112} y={66} width={66} height={16} rx={4} />
      <R i={4.5} x={246} y={94} width={74} height={16} rx={4} />
      {/* Center reticle / lens */}
      <C i={5.5} cx={170} cy={154} r={24} />
      <C i={6} cx={307} cy={168} r={28} />
      <L i={6.5} x1={295} y1={168} x2={319} y2={168} />
      <L i={7} x1={307} y1={156} x2={307} y2={180} />
      {/* Corner brackets */}
      <P i={8} d="M64 76V36h40M416 76V36h-40M64 260v40h40M416 260v40h-40" />
      {/* Telemetry bars */}
      <L i={9} x1={112} y1={256} x2={252} y2={256} />
      <L i={9.5} x1={112} y1={268} x2={208} y2={268} />
    </HairlineFrame>
  );
}

function BuildArt() {
  const person = (
    <>
      <Head x={84} y={128} i={0.5} />
      <P i={1.5} d="M84 149v12M54 268c-4-56 6-92 30-104 22 6 34 34 36 64" />
      <P i={2} d="M118 214c30 6 60 18 92 36" />
      <P i={2.5} d="M36 268h96l10 62M48 268l-8 62" />
      <L i={3} x1={30} y1={268} x2={140} y2={268} />
    </>
  );

  return (
    <HairlineFrame label="Hairline drawing of full-stack web app layout on laptop" person={person}>
      <R i={0} x={100} y={50} width={280} height={190} rx={12} />
      <R i={1} x={112} y={62} width={256} height={166} rx={4} />
      <P i={2} d="M64 252h352l-18 24H82z" />
      <L i={3} x1={206} y1={252} x2={274} y2={252} />
      <L i={4} x1={112} y1={84} x2={368} y2={84} />
      <R i={4.5} x={122} y={70} width={22} height={8} rx={4} />
      <R i={4.8} x={150} y={70} width={22} height={8} rx={4} />
      <R i={5} x={196} y={70} width={120} height={8} rx={4} />
      <R i={6} x={124} y={96} width={136} height={44} rx={4} />
      <L i={6.5} x1={272} y1={102} x2={354} y2={102} />
      <L i={6.8} x1={272} y1={114} x2={340} y2={114} />
      <R i={7} x={272} y={124} width={52} height={14} rx={7} />
      {[124, 206, 288].map((bx, idx) => (
        <R key={bx} i={8 + idx * 0.5} x={bx} y={154} width={70} height={62} rx={4} />
      ))}
      <P i={10} d="M318 176l20 50 7-20 20-7z" />
      <P i={11} d="M30 120v-30h30M450 120v-30h-30M30 300v30h30M450 300v30h-30" />
    </HairlineFrame>
  );
}

function PipelinesArt() {
  const person = (
    <>
      <Head x={96} y={112} i={0.5} />
      <P i={1.5} d="M96 133v14M52 330c0-90 14-150 44-160 30 10 44 70 44 160" />
      <P i={2} d="M70 196c-6 40-4 80 2 112" />
      <P i={2.5} d="M128 180c22-10 22-40 6-62" />
      <R i={3} x={124} y={100} width={14} height={26} rx={4} transform="rotate(-12 131 113)" />
      <P i={3.5} d="M152 98c8 8 8 22 0 30M162 90c13 13 13 33 0 46" />
    </>
  );

  return (
    <HairlineFrame label="Hairline drawing of voice synthesis and document processing pipeline" person={person}>
      <R i={0} x={170} y={20} width={140} height={320} rx={26} />
      <R i={1} x={178} y={28} width={124} height={304} rx={20} />
      <R i={2} x={218} y={38} width={44} height={12} rx={6} />
      <C i={3} cx={240} cy={110} r={26} />
      <P i={4} d="M226 104c3-8 25-8 28 0M231 120c5 4 13 4 18 0" />
      <L i={5} x1={205} y1={158} x2={275} y2={158} />
      <L i={6} x1={220} y1={172} x2={260} y2={172} />
      {[10, 22, 34, 18, 44, 28, 52, 30, 40, 20, 32, 14].map((h, idx) => (
        <line
          key={idx}
          pathLength={1}
          className="hl-draw hl-pulse"
          style={
            {
              "--i": 7 + idx * 0.4,
              animationDelay: `calc(var(--i) * 0.06s), ${idx * 0.11}s`,
            } as React.CSSProperties
          }
          x1={196 + idx * 8}
          y1={222 - h / 2}
          x2={196 + idx * 8}
          y2={222 + h / 2}
        />
      ))}
      <C i={12} cx={208} cy={292} r={13} />
      <C i={13} cx={240} cy={292} r={13} />
      <C i={14} cx={272} cy={292} r={13} />
      <P i={16} d="M332 64h96a14 14 0 0 1 14 14v18a14 14 0 0 1-14 14h-78l-14 12v-12h-4a14 14 0 0 1-14-14V78a14 14 0 0 1 14-14z" />
      <L i={17} x1={334} y1={82} x2={420} y2={82} />
      <L i={17.5} x1={334} y1={94} x2={392} y2={94} />
      <P i={18} d="M148 160H52a14 14 0 0 0-14 14v18a14 14 0 0 0 14 14h78l14 12v-12h4a14 14 0 0 0 14-14v-18a14 14 0 0 0-14-14z" />
      <L i={19} x1={56} y1={178} x2={140} y2={178} />
      <L i={19.5} x1={56} y1={190} x2={110} y2={190} />
    </HairlineFrame>
  );
}

const ART_MAP: Record<ServiceDetail["artKey"], React.ComponentType> = {
  agents: AgentsArt,
  vision: VisionArt,
  build: BuildArt,
  pipelines: PipelinesArt,
};

function ServiceMeter({
  progress,
  index,
  total,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const scaleX = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <span className="meter">
      <motion.span style={{ scaleX }} />
    </span>
  );
}

export function ServicesSection({ onContactClick }: { onContactClick?: () => void }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cornerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const total = SERVICES_LIST.length;

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const bg = sectionRef.current?.querySelector<HTMLElement>(".svc-bg");
      const corner = cornerRef.current;
      if (bg && corner) {
        const rect = bg.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.85)));
        const clip = (1 - p * p * (3 - 2 * p)) * 0.46 * rect.width;
        corner.style.clipPath = `inset(0 ${clip}px 0 0)`;
        corner.style.opacity = String(Math.min(1, p * 1.6));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActiveIdx((prev) => (prev === next ? prev : next));
  });

  const scrollToService = (idx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.offsetTop;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = top + (scrollable * (idx + 0.12)) / total;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const current = SERVICES_LIST[activeIdx];
  const ArtComponent = ART_MAP[current.artKey];

  return (
    <section
      className="svc"
      id="services"
      ref={sectionRef}
      style={{ height: `${total * 90 + 40}vh` }}
      aria-labelledby="svc-title"
      data-theme="ink"
    >
      <div className="svc-sticky">
        <ShaderSurface className="svc-bg" variant="haze-plum" radius={28} curtain seed={0.62} />

        <div className="svc-corner" ref={cornerRef}>
          <DrawOnView as="div" className="svc-corner-inner">
            <Mandala />
          </DrawOnView>
        </div>

        <div className="sec-head">
          <p className="tag">Services</p>
          <h2 className="h2" id="svc-title">
            <SlideLine>What I build</SlideLine>
            <SlideLine from={-1}>
              <span className="tone">end to end.</span>
            </SlideLine>
          </h2>
        </div>

        <div className="svc-grid">
          <ol className="svc-list" aria-label="Services">
            {SERVICES_LIST.map((svc, idx) => (
              <li
                key={svc.title}
                className={idx === activeIdx ? "active" : ""}
                onClick={() => scrollToService(idx)}
              >
                <span className="n">{String(idx + 1).padStart(2, "0")}</span>
                <span className="o">{svc.title}</span>
                <ServiceMeter progress={scrollYProgress} index={idx} total={total} />
              </li>
            ))}
          </ol>

          <div className="svc-art-col" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`art-${activeIdx}`}
                className="svc-art"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.4 } }}
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
              >
                <ArtComponent />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="svc-detail" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={activeIdx}
                className="svc-detail-inner"
                initial={{ x: "30%", opacity: 0 }}
                animate={{
                  x: "0%",
                  opacity: 1,
                  transition: { duration: 0.65, ease: [0.2, 0.7, 0.1, 1] },
                }}
                exit={{
                  x: "-24%",
                  opacity: 0,
                  transition: { duration: 0.4, ease: [0.7, 0, 0.2, 1] },
                }}
              >
                <p className="svc-big" aria-hidden="true">
                  {current.big}
                </p>
                <h3>{current.title}</h3>
                <p className="svc-line">{current.line}</p>
                <p className="svc-tools">{current.tools}</p>
              </motion.div>
            </AnimatePresence>

            <a
              className="btn btn-light"
              href="#contact"
              onClick={(e) => {
                if (onContactClick) {
                  e.preventDefault();
                  onContactClick();
                }
              }}
            >
              Get in touch <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
