"use client";

import React, { useEffect, useState } from "react";
import Galaxy from "@/components/Galaxy";
import {
  DEFAULT_GALAXY_CONFIG,
  GALAXY_CHANNEL_NAME,
  galaxyPropsFromConfig,
  sanitizeGalaxyConfig,
  type GalaxyConfig,
} from "@/lib/galaxy-config";

interface GalaxyBackgroundProps {
  initialConfig?: GalaxyConfig;
}

export default function GalaxyBackground({ initialConfig }: GalaxyBackgroundProps) {
  const [lightMode, setLightMode] = useState(false);
  const [config, setConfig] = useState<GalaxyConfig>(() =>
    sanitizeGalaxyConfig(initialConfig, DEFAULT_GALAXY_CONFIG)
  );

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

  useEffect(() => {
    let active = true;

    fetch("/api/galaxy", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          setConfig(sanitizeGalaxyConfig(data, DEFAULT_GALAXY_CONFIG));
        }
      })
      .catch(() => {
        // Keep initial config if API is unreachable
      });

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(GALAXY_CHANNEL_NAME);
      channel.onmessage = (event) => {
        if (event.data) {
          setConfig(sanitizeGalaxyConfig(event.data, DEFAULT_GALAXY_CONFIG));
        }
      };
    }

    return () => {
      active = false;
      channel?.close();
    };
  }, []);

  if (!config.enabled) return null;

  return (
    <Galaxy
      {...galaxyPropsFromConfig(config, lightMode)}
      style={{ position: "absolute", inset: 0 }}
    />
  );
}
