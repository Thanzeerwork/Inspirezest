"use client";

import React, { useMemo } from "react";
import FlexCarousel, { type FlexCarouselItem } from "@/components/FlexCarousel";
import type { ProjectItem } from "@/data/inspirezest";

interface WorkRailProps {
  projects: ProjectItem[];
}

export default function WorkRail({ projects }: WorkRailProps) {
  const items: FlexCarouselItem[] = useMemo(
    () =>
      projects.map((project) => ({
        src: project.image,
        alt: project.title,
        title: project.title,
        subtitle: project.location,
      })),
    [projects]
  );

  if (!items.length) return null;

  return (
    <div
      className="rail-wrap"
      style={{
        position: "relative",
        width: "100%",
        height: "clamp(440px, 62vh, 600px)",
      }}
    >
      <FlexCarousel
        items={items}
        preset="liquid"
        intro="rise"
        cardHeight={0.52}
        gap={16}
        radius={18}
        squeeze={0.2}
        focusOnClick
        captions
        captureWheel={false}
      />
    </div>
  );
}
