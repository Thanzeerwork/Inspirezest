"use client";

import React, { useMemo } from "react";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { TECH_STACK, TRUST_BADGES } from "@/data/inspirezest";

interface TrustedLogoLoopProps {
  rowOne: string[];
  rowTwo: string[];
}

export function TrustedLogoLoop({ rowOne, rowTwo }: TrustedLogoLoopProps) {
  const topLogos: LogoItem[] = useMemo(
    () =>
      rowOne.map((name) => ({
        title: name,
        ariaLabel: name,
        node: (
          <span style={{ display: "inline-flex", alignItems: "center" }}>
            <span className="name">{name}</span>
            <span className="sep" aria-hidden="true" />
          </span>
        ),
      })),
    [rowOne]
  );

  const bottomLogos: LogoItem[] = useMemo(
    () =>
      rowTwo.map((name) => ({
        title: name,
        ariaLabel: name,
        node: (
          <span style={{ display: "inline-flex", alignItems: "center" }}>
            <span className="name">{name}</span>
            <span className="sep" aria-hidden="true" />
          </span>
        ),
      })),
    [rowTwo]
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "14px",
        width: "100%",
        minWidth: 0,
      }}
    >
      <LogoLoop
        logos={topLogos}
        speed={75}
        direction="left"
        gap={0}
        logoHeight={46}
        hoverSpeed={20}
        fadeOut
        fadeOutWidth={0.14}
        draggable
        scrollBoost={0.35}
        ariaLabel="Trusted client partners row 1"
      />
      <LogoLoop
        logos={bottomLogos}
        speed={68}
        direction="right"
        gap={0}
        logoHeight={46}
        hoverSpeed={20}
        fadeOut
        fadeOutWidth={0.14}
        draggable
        scrollBoost={0.35}
        ariaLabel="Trusted client partners row 2"
      />
    </div>
  );
}

interface TechStackLogoLoopProps {
  includeTrustBadges?: boolean;
}

export function TechStackLogoLoop({ includeTrustBadges = true }: TechStackLogoLoopProps) {
  const items: LogoItem[] = useMemo(() => {
    const stack = TECH_STACK.map((tech) => ({
      src: tech.image,
      alt: tech.name,
      title: tech.name,
    }));
    const badges = includeTrustBadges
      ? TRUST_BADGES.map((badge) => ({
          src: badge.image,
          alt: badge.name,
          title: badge.name,
        }))
      : [];
    return [...stack, ...badges];
  }, [includeTrustBadges]);

  return (
    <div className="g-panel glass" style={{ padding: "26px 0", minWidth: 0 }}>
      <LogoLoop
        logos={items}
        speed={85}
        direction="left"
        logoHeight={42}
        gap={58}
        hoverSpeed={0}
        scaleOnHover
        magnify={0.32}
        labels="hover"
        muted={0.35}
        fadeOut
        fadeOutWidth={0.12}
        draggable
        ariaLabel="Technology stack and startup recognitions"
      />
    </div>
  );
}
