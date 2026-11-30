"use client";

import React, { useEffect, useState } from "react";
import Galaxy from "@/components/Galaxy";

export default function GalaxyBackground() {
  const [lightMode, setLightMode] = useState(false);
  const [isMobilePerf, setIsMobilePerf] = useState(false);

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

    const syncPerfMode = () => {
      const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      setIsMobilePerf(coarse || window.innerWidth < 768);
    };
    syncPerfMode();
    window.addEventListener("resize", syncPerfMode, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncPerfMode);
    };
  }, []);

  return (
    <Galaxy
      starColors={
        lightMode
          ? ["#111114", "#27272a", "#52525b", "#71717a"]
          : ["#ffffff", "#a1a1aa", "#71717a", "#e4e4e7"]
      }
      density={isMobilePerf ? 0.45 : 0.55}
      glowIntensity={lightMode ? 0.14 : 0.18}
      starSize={0.85}
      flareIntensity={lightMode ? 0.25 : 0.35}
      twinkleIntensity={isMobilePerf ? 0.12 : 0.2}
      starSpeed={isMobilePerf ? 0.16 : 0.22}
      speed={isMobilePerf ? 0.45 : 0.6}
      rotationSpeed={isMobilePerf ? 0.012 : 0.02}
      layers={isMobilePerf ? 2 : 3}
      mouseInteraction={!isMobilePerf}
      mouseRepulsion={!isMobilePerf}
      repulsionStrength={1.8}
      clickWarp={!isMobilePerf}
      intro
      transparent
      lightMode={lightMode}
      backgroundColor={lightMode ? "#f5f5f7" : "#000000"}
      opacity={lightMode ? 0.3 : 0.52}
      dpr={isMobilePerf ? 0.85 : 1.5}
      style={{ position: "absolute", inset: 0 }}
    />
  );
}
