"use client";

import React from "react";
import { MARQUEE_ORGS } from "@/data/siteData";

function LogoRow({ copy = false }: { copy?: boolean }) {
  return (
    <ul className="logo-list" aria-hidden={copy || undefined}>
      {MARQUEE_ORGS.map((item) => (
        <li
          key={item.id}
          className="logo-cell"
          style={{ "--cell-accent": item.accent } as React.CSSProperties}
        >
          <span className="logo-mark">
            <span className="logo-mark-name">{item.name}</span>
            <span className="logo-mark-sub">{item.sub}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function LogosMarquee() {
  return (
    <section className="logos" aria-labelledby="logos-title" data-theme="ink">
      <p className="logos-caption" id="logos-title">
        Where I’ve built, studied, and the stack I ship with
      </p>
      <div className="logo-marquee">
        <div className="logo-track">
          <LogoRow />
          <LogoRow copy />
        </div>
      </div>
    </section>
  );
}
