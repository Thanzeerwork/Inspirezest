"use client";

import React, { useEffect, useState } from "react";
import Galaxy from "@/components/Galaxy";

export default function GalaxyBackground() {
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setLightMode(document.documentElement.dataset.theme === "light");
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <Galaxy
      starColors={
        lightMode
          ? ["#111114", "#27272a", "#52525b", "#71717a"]
          : ["#ffffff", "#a1a1aa", "#71717a", "#e4e4e7"]
      }
      density={0.55}
      glowIntensity={lightMode ? 0.14 : 0.18}
      starSize={0.85}
      flareIntensity={lightMode ? 0.25 : 0.35}
      twinkleIntensity={0.2}
      starSpeed={0.22}
      speed={0.6}
      rotationSpeed={0.02}
      layers={3}
      mouseInteraction
      mouseRepulsion
      repulsionStrength={1.8}
      clickWarp
      intro
      transparent
      lightMode={lightMode}
      backgroundColor={lightMode ? "#f5f5f7" : "#000000"}
      opacity={lightMode ? 0.3 : 0.52}
      dpr={1.5}
      style={{ position: "absolute", inset: 0 }}
    />
  );
}
