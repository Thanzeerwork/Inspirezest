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
          : ["#ffffff", "#e4e4e7", "#a1a1aa", "#f5f5f7"]
      }
      density={0.95}
      glowIntensity={lightMode ? 0.22 : 0.28}
      flareIntensity={lightMode ? 0.55 : 0.8}
      twinkleIntensity={0.3}
      starSpeed={0.45}
      speed={0.85}
      rotationSpeed={0.05}
      layers={4}
      mouseInteraction
      mouseRepulsion
      repulsionStrength={1.8}
      clickWarp
      intro
      transparent
      lightMode={lightMode}
      backgroundColor={lightMode ? "#f5f5f7" : "#000000"}
      opacity={lightMode ? 0.45 : 0.78}
      dpr={1.5}
      style={{ position: "absolute", inset: 0 }}
    />
  );
}
