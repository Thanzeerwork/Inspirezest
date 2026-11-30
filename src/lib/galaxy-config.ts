export type GalaxyDirection = "forward" | "backward";

export interface GalaxyConfig {
  enabled: boolean;
  useCustomColors: boolean;
  starColors: [string, string, string, string];
  lightStarColors: [string, string, string, string];
  hueShift: number;
  saturation: number;
  density: number;
  glowIntensity: number;
  lightGlowIntensity: number;
  starSize: number;
  flareIntensity: number;
  lightFlareIntensity: number;
  twinkleIntensity: number;
  starSpeed: number;
  speed: number;
  rotationSpeed: number;
  layers: number;
  direction: GalaxyDirection;
  mouseInteraction: boolean;
  mouseRepulsion: boolean;
  repulsionStrength: number;
  autoCenterRepulsion: number;
  clickWarp: boolean;
  intro: boolean;
  focal: [number, number];
  rotationAngle: number;
  transparent: boolean;
  backgroundColor: string;
  lightBackgroundColor: string;
  opacity: number;
  lightOpacity: number;
  disableAnimation: boolean;
  dpr: number;
}

export const GALAXY_CHANNEL_NAME = "iz-galaxy-config";

export const DEFAULT_GALAXY_CONFIG: GalaxyConfig = {
  enabled: true,
  useCustomColors: true,
  starColors: ["#ffffff", "#e4e4e7", "#a1a1aa", "#f5f5f7"],
  lightStarColors: ["#111114", "#27272a", "#52525b", "#71717a"],
  hueShift: 140,
  saturation: 0,
  density: 0.95,
  glowIntensity: 0.28,
  lightGlowIntensity: 0.22,
  starSize: 1,
  flareIntensity: 0.8,
  lightFlareIntensity: 0.55,
  twinkleIntensity: 0.3,
  starSpeed: 0.45,
  speed: 0.85,
  rotationSpeed: 0.05,
  layers: 4,
  direction: "forward",
  mouseInteraction: true,
  mouseRepulsion: true,
  repulsionStrength: 1.8,
  autoCenterRepulsion: 0,
  clickWarp: true,
  intro: true,
  focal: [0.5, 0.5],
  rotationAngle: 0,
  transparent: true,
  backgroundColor: "#000000",
  lightBackgroundColor: "#f5f5f7",
  opacity: 0.78,
  lightOpacity: 0.45,
  disableAnimation: false,
  dpr: 1.5,
};

export const GALAXY_PRESETS: { name: string; description: string; patch: Partial<GalaxyConfig> }[] = [
  {
    name: "Studio Default",
    description: "Balanced monochrome starfield tailored for InspireZest.",
    patch: DEFAULT_GALAXY_CONFIG,
  },
  {
    name: "Deep Warp",
    description: "Faster star travel with crisp cross flares and denser layers.",
    patch: {
      enabled: true,
      useCustomColors: true,
      starColors: ["#ffffff", "#d4d4d8", "#93c5fd", "#e4e4e7"],
      density: 1.35,
      glowIntensity: 0.38,
      starSize: 1.15,
      flareIntensity: 1.15,
      twinkleIntensity: 0.45,
      starSpeed: 1.15,
      speed: 1.35,
      rotationSpeed: 0.1,
      layers: 6,
      direction: "forward",
      repulsionStrength: 2.4,
      opacity: 0.88,
      disableAnimation: false,
    },
  },
  {
    name: "Aurora Hue",
    description: "Procedural spectrum stars driven by hue shift and saturation.",
    patch: {
      enabled: true,
      useCustomColors: false,
      hueShift: 195,
      saturation: 0.65,
      density: 1.1,
      glowIntensity: 0.35,
      flareIntensity: 1.0,
      twinkleIntensity: 0.5,
      starSpeed: 0.55,
      speed: 1.0,
      rotationSpeed: 0.08,
      layers: 5,
      opacity: 0.85,
      disableAnimation: false,
    },
  },
  {
    name: "Minimal Whisper",
    description: "Ultra-subtle low-density stars for maximum copy legibility.",
    patch: {
      enabled: true,
      useCustomColors: true,
      starColors: ["#ffffff", "#a1a1aa", "#71717a", "#e4e4e7"],
      density: 0.55,
      glowIntensity: 0.18,
      lightGlowIntensity: 0.14,
      starSize: 0.85,
      flareIntensity: 0.35,
      lightFlareIntensity: 0.25,
      twinkleIntensity: 0.2,
      starSpeed: 0.22,
      speed: 0.6,
      rotationSpeed: 0.02,
      layers: 3,
      opacity: 0.52,
      lightOpacity: 0.3,
      disableAnimation: false,
    },
  },
];

function clampNum(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeColor(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return /^#[0-9a-fA-F]{3,8}$/.test(trimmed) ? trimmed : fallback;
}

function sanitizeColors(
  value: unknown,
  fallback: [string, string, string, string]
): [string, string, string, string] {
  if (!Array.isArray(value)) return [...fallback] as [string, string, string, string];
  return [
    sanitizeColor(value[0], fallback[0]),
    sanitizeColor(value[1], fallback[1]),
    sanitizeColor(value[2], fallback[2]),
    sanitizeColor(value[3], fallback[3]),
  ];
}

export function sanitizeGalaxyConfig(
  input?: Partial<GalaxyConfig> | null,
  base: GalaxyConfig = DEFAULT_GALAXY_CONFIG
): GalaxyConfig {
  if (!input || typeof input !== "object") {
    return {
      ...base,
      starColors: [...base.starColors] as [string, string, string, string],
      lightStarColors: [...base.lightStarColors] as [string, string, string, string],
      focal: [base.focal[0], base.focal[1]],
    };
  }

  const focalRaw = Array.isArray(input.focal) ? input.focal : base.focal;

  return {
    enabled: typeof input.enabled === "boolean" ? input.enabled : base.enabled,
    useCustomColors:
      typeof input.useCustomColors === "boolean" ? input.useCustomColors : base.useCustomColors,
    starColors: sanitizeColors(input.starColors, base.starColors),
    lightStarColors: sanitizeColors(input.lightStarColors, base.lightStarColors),
    hueShift: clampNum(input.hueShift, base.hueShift, 0, 360),
    saturation: clampNum(input.saturation, base.saturation, 0, 1),
    density: clampNum(input.density, base.density, 0.1, 3),
    glowIntensity: clampNum(input.glowIntensity, base.glowIntensity, 0, 1.5),
    lightGlowIntensity: clampNum(input.lightGlowIntensity, base.lightGlowIntensity, 0, 1.5),
    starSize: clampNum(input.starSize, base.starSize, 0.1, 3),
    flareIntensity: clampNum(input.flareIntensity, base.flareIntensity, 0, 2),
    lightFlareIntensity: clampNum(input.lightFlareIntensity, base.lightFlareIntensity, 0, 2),
    twinkleIntensity: clampNum(input.twinkleIntensity, base.twinkleIntensity, 0, 1),
    starSpeed: clampNum(input.starSpeed, base.starSpeed, 0, 3),
    speed: clampNum(input.speed, base.speed, 0, 3),
    rotationSpeed: clampNum(input.rotationSpeed, base.rotationSpeed, -1, 1),
    layers: Math.round(clampNum(input.layers, base.layers, 2, 8)),
    direction:
      input.direction === "backward" || input.direction === "forward"
        ? input.direction
        : base.direction,
    mouseInteraction:
      typeof input.mouseInteraction === "boolean" ? input.mouseInteraction : base.mouseInteraction,
    mouseRepulsion:
      typeof input.mouseRepulsion === "boolean" ? input.mouseRepulsion : base.mouseRepulsion,
    repulsionStrength: clampNum(input.repulsionStrength, base.repulsionStrength, 0, 10),
    autoCenterRepulsion: clampNum(input.autoCenterRepulsion, base.autoCenterRepulsion, 0, 10),
    clickWarp: typeof input.clickWarp === "boolean" ? input.clickWarp : base.clickWarp,
    intro: typeof input.intro === "boolean" ? input.intro : base.intro,
    focal: [
      clampNum(focalRaw[0], base.focal[0], 0, 1),
      clampNum(focalRaw[1], base.focal[1], 0, 1),
    ],
    rotationAngle: clampNum(input.rotationAngle, base.rotationAngle, 0, 360),
    transparent: typeof input.transparent === "boolean" ? input.transparent : base.transparent,
    backgroundColor: sanitizeColor(input.backgroundColor, base.backgroundColor),
    lightBackgroundColor: sanitizeColor(input.lightBackgroundColor, base.lightBackgroundColor),
    opacity: clampNum(input.opacity, base.opacity, 0, 1),
    lightOpacity: clampNum(input.lightOpacity, base.lightOpacity, 0, 1),
    disableAnimation:
      typeof input.disableAnimation === "boolean" ? input.disableAnimation : base.disableAnimation,
    dpr: clampNum(input.dpr, base.dpr, 0.5, 2),
  };
}

export function rotationPairFromAngle(angleDeg: number): [number, number] {
  const rad = (angleDeg * Math.PI) / 180;
  return [Number(Math.cos(rad).toFixed(4)), Number(Math.sin(rad).toFixed(4))];
}

export function galaxyPropsFromConfig(config: GalaxyConfig, lightMode: boolean) {
  return {
    starColors: config.useCustomColors
      ? lightMode
        ? config.lightStarColors
        : config.starColors
      : undefined,
    hueShift: config.hueShift,
    saturation: config.saturation,
    density: config.density,
    glowIntensity: lightMode ? config.lightGlowIntensity : config.glowIntensity,
    starSize: config.starSize,
    flareIntensity: lightMode ? config.lightFlareIntensity : config.flareIntensity,
    twinkleIntensity: config.twinkleIntensity,
    starSpeed: config.starSpeed,
    speed: config.speed,
    rotationSpeed: config.rotationSpeed,
    layers: config.layers,
    direction: config.direction,
    mouseInteraction: config.mouseInteraction,
    mouseRepulsion: config.mouseRepulsion,
    repulsionStrength: config.repulsionStrength,
    autoCenterRepulsion: config.autoCenterRepulsion,
    clickWarp: config.clickWarp,
    intro: config.intro,
    focal: config.focal,
    rotation: rotationPairFromAngle(config.rotationAngle),
    transparent: config.transparent,
    lightMode,
    backgroundColor: lightMode ? config.lightBackgroundColor : config.backgroundColor,
    opacity: lightMode ? config.lightOpacity : config.opacity,
    disableAnimation: config.disableAnimation,
    dpr: config.dpr,
  };
}
