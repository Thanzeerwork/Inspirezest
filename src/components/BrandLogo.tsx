"use client";

import React, { useEffect, useState } from "react";
import ElectricLogo from "@/components/ElectricLogo";

interface BrandLogoProps {
  variant?: "nav" | "footer";
  className?: string;
}

export default function BrandLogo({ variant = "nav", className = "" }: BrandLogoProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const syncTheme = () => {
      const current = document.documentElement.dataset.theme;
      setTheme(current === "light" ? "light" : "dark");
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const isLight = theme === "light";
  const isNav = variant === "nav";

  return (
    <span
      className={`${isNav ? "brand-logo-nav" : "brand-logo-footer"} ${className}`.trim()}
      aria-label="InspireZest Technologies"
    >
      <ElectricLogo
        src="/images/iz-logo.svg"
        color={isLight ? "#111114" : "#ffffff"}
        glowColor={isLight ? "#52525b" : "#b8b8c6"}
        scale={isNav ? 0.72 : 0.76}
        intensity={isNav ? 0.78 : 0.85}
        glow={isNav ? 0.14 : 0.22}
        thickness={isNav ? 0.45 : 0.65}
        strands={isNav ? 1 : 2}
        bend={isNav ? 0.08 : 0.14}
        crackle={isNav ? 0.35 : 0.55}
        arcs={isNav ? 0 : 0.35}
        flicker={isNav ? 0.2 : 0.3}
        fill={isNav ? 0.96 : 0.88}
        speed={isNav ? 1.8 : 2.0}
        interactive
        cursorIntensity={0.35}
        cursorRadius={isNav ? 55 : 85}
        theme={theme}
      />
    </span>
  );
}
