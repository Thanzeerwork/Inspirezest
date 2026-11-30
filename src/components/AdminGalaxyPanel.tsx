"use client";

import React, { useEffect, useState } from "react";
import Galaxy from "@/components/Galaxy";
import {
  DEFAULT_GALAXY_CONFIG,
  GALAXY_PRESETS,
  galaxyPropsFromConfig,
  sanitizeGalaxyConfig,
  type GalaxyConfig,
} from "@/lib/galaxy-config";
import { Eye, EyeOff, RotateCcw, Sparkles, Check } from "lucide-react";

interface AdminGalaxyPanelProps {
  value: GalaxyConfig;
  saving: boolean;
  onSave: (next: GalaxyConfig) => Promise<void> | void;
}

interface SliderFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (value: number) => void;
}

function SliderField({ label, value, min, max, step, unit = "", onChange }: SliderFieldProps) {
  return (
    <div style={{ display: "grid", gap: "6px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
        <label className="g-label" style={{ marginBottom: 0 }}>
          {label}
        </label>
        <span className="meta" style={{ fontSize: "11px" }}>
          {Number(value.toFixed(2))}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: "var(--ink)" }}
      />
    </div>
  );
}

interface ToggleFieldProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleField({ label, description, checked, onChange }: ToggleFieldProps) {
  return (
    <label
      className="glass"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "12px",
        padding: "12px 14px",
        borderRadius: "14px",
        cursor: "pointer",
      }}
    >
      <div>
        <span style={{ display: "block", fontSize: "13.5px", fontWeight: 500 }}>{label}</span>
        {description && (
          <span style={{ display: "block", fontSize: "12px", color: "var(--ink-3)", marginTop: "2px" }}>
            {description}
          </span>
        )}
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: "18px", height: "18px", accentColor: "var(--ink)", flexShrink: 0 }}
      />
    </label>
  );
}

export default function AdminGalaxyPanel({ value, saving, onSave }: AdminGalaxyPanelProps) {
  const [draft, setDraft] = useState<GalaxyConfig>(() =>
    sanitizeGalaxyConfig(value, DEFAULT_GALAXY_CONFIG)
  );
  const [showPreview, setShowPreview] = useState(false);
  const [previewLight, setPreviewLight] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);

  useEffect(() => {
    setDraft(sanitizeGalaxyConfig(value, DEFAULT_GALAXY_CONFIG));
  }, [value]);

  const updateField = <K extends keyof GalaxyConfig>(key: K, nextValue: GalaxyConfig[K]) => {
    setDraft((prev) => ({ ...prev, [key]: nextValue }));
  };

  const updatePaletteColor = (
    target: "starColors" | "lightStarColors",
    index: number,
    hex: string
  ) => {
    setDraft((prev) => {
      const copy = [...prev[target]] as [string, string, string, string];
      copy[index] = hex;
      return { ...prev, [target]: copy };
    });
  };

  const applyPreset = (patch: Partial<GalaxyConfig>) => {
    setDraft((prev) => sanitizeGalaxyConfig({ ...prev, ...patch }, DEFAULT_GALAXY_CONFIG));
  };

  return (
    <div style={{ display: "grid", gap: "20px" }}>
      {/* Action & Preset Header */}
      <div className="g-panel glass">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "16px",
            flexWrap: "wrap",
            marginBottom: "18px",
          }}
        >
          <div>
            <span className="eyebrow" style={{ marginBottom: "8px" }}>
              Galaxy.jsx WebGL Engine
            </span>
            <h2 style={{ fontSize: "22px", fontWeight: 600, letterSpacing: "-0.025em" }}>
              Background Animation Controls
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: "14px", marginTop: "4px" }}>
              Tune density, speed, glow, star palette, and cursor physics for the public website background.
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn btn-glass glass btn-sm"
              onClick={() => setShowPreview((p) => !p)}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
                {showPreview ? "Hide Preview" : "Preview Sandbox"}
              </span>
            </button>
            <button
              type="button"
              className="btn btn-glass glass btn-sm"
              onClick={() => setDraft(DEFAULT_GALAXY_CONFIG)}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <RotateCcw size={14} /> Reset Defaults
              </span>
            </button>
            <button
              type="button"
              className="btn btn-solid btn-sm"
              disabled={saving}
              onClick={() => onSave(draft)}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Check size={14} /> {saving ? "Saving..." : "Save Background"}
              </span>
            </button>
          </div>
        </div>

        {/* Presets */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "10px" }}>
          {GALAXY_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              className="glass"
              onClick={() => applyPreset(preset.patch)}
              style={{
                textAlign: "left",
                padding: "12px 14px",
                borderRadius: "14px",
                cursor: "pointer",
                display: "grid",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "13.5px",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Sparkles size={13} />
                {preset.name}
              </span>
              <span style={{ fontSize: "12px", color: "var(--ink-3)", lineHeight: 1.4 }}>
                {preset.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Optional Contained Preview Box */}
      {showPreview && (
        <div className="g-panel glass">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "14px",
            }}
          >
            <div>
              <b style={{ fontSize: "15px" }}>Contained Sandbox Preview</b>
              <p style={{ fontSize: "12.5px", color: "var(--ink-3)", marginTop: "2px" }}>
                Hover or click inside the frame to test repulsion and warp. Only affects this box.
              </p>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button
                type="button"
                className={`btn btn-sm ${!previewLight ? "btn-solid" : "btn-glass glass"}`}
                onClick={() => setPreviewLight(false)}
              >
                <span>Dark Theme</span>
              </button>
              <button
                type="button"
                className={`btn btn-sm ${previewLight ? "btn-solid" : "btn-glass glass"}`}
                onClick={() => setPreviewLight(true)}
              >
                <span>Light Theme</span>
              </button>
              <button
                type="button"
                className="btn btn-glass glass btn-sm"
                onClick={() => setPreviewKey((k) => k + 1)}
              >
                <span>Replay Intro</span>
              </button>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              height: "280px",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--border-subtle, rgba(128,128,128,0.22))",
              background: previewLight ? draft.lightBackgroundColor : draft.backgroundColor,
              display: "grid",
              placeItems: "center",
            }}
          >
            {draft.enabled ? (
              <Galaxy
                key={previewKey}
                {...galaxyPropsFromConfig(draft, previewLight)}
                style={{ position: "absolute", inset: 0 }}
              />
            ) : (
              <span style={{ color: previewLight ? "#27272a" : "#a1a1aa", fontSize: "13px" }}>
                Galaxy background is currently disabled
              </span>
            )}
          </div>
        </div>
      )}

      {/* Property Groups */}
      <div className="g-grid-2">
        {/* 1. Core & Visibility */}
        <div className="g-panel glass" style={{ display: "grid", gap: "14px", alignContent: "start" }}>
          <h3 style={{ fontSize: "17px", fontWeight: 600 }}>Visibility &amp; Renderer</h3>

          <ToggleField
            label="Enable Galaxy Background"
            description="Show the WebGL starfield behind public pages"
            checked={draft.enabled}
            onChange={(v) => updateField("enabled", v)}
          />
          <ToggleField
            label="Freeze Animation (disableAnimation)"
            description="Render a static frame with zero motion"
            checked={draft.disableAnimation}
            onChange={(v) => updateField("disableAnimation", v)}
          />
          <ToggleField
            label="Intro Warp Drop (intro)"
            description="Burst out of warp speed on initial page load"
            checked={draft.intro}
            onChange={(v) => updateField("intro", v)}
          />
          <ToggleField
            label="Transparent Canvas (transparent)"
            description="Composite stars over page blooms and background"
            checked={draft.transparent}
            onChange={(v) => updateField("transparent", v)}
          />

          <div className="g-grid-2">
            <SliderField
              label="Dark Mode Opacity"
              value={draft.opacity}
              min={0}
              max={1}
              step={0.02}
              onChange={(v) => updateField("opacity", v)}
            />
            <SliderField
              label="Light Mode Opacity"
              value={draft.lightOpacity}
              min={0}
              max={1}
              step={0.02}
              onChange={(v) => updateField("lightOpacity", v)}
            />
          </div>

          <SliderField
            label="Device Pixel Ratio Cap (dpr)"
            value={draft.dpr}
            min={0.5}
            max={2}
            step={0.1}
            onChange={(v) => updateField("dpr", v)}
          />

          <div className="g-grid-2">
            <div>
              <label className="g-label">Dark Canvas Background</label>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <input
                  type="color"
                  value={draft.backgroundColor}
                  onChange={(e) => updateField("backgroundColor", e.target.value)}
                  style={{ width: "42px", height: "38px", border: "none", background: "transparent", cursor: "pointer" }}
                />
                <input
                  className="g-input"
                  value={draft.backgroundColor}
                  onChange={(e) => updateField("backgroundColor", e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="g-label">Light Canvas Background</label>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <input
                  type="color"
                  value={draft.lightBackgroundColor}
                  onChange={(e) => updateField("lightBackgroundColor", e.target.value)}
                  style={{ width: "42px", height: "38px", border: "none", background: "transparent", cursor: "pointer" }}
                />
                <input
                  className="g-input"
                  value={draft.lightBackgroundColor}
                  onChange={(e) => updateField("lightBackgroundColor", e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2. Motion & Geometry */}
        <div className="g-panel glass" style={{ display: "grid", gap: "14px", alignContent: "start" }}>
          <h3 style={{ fontSize: "17px", fontWeight: 600 }}>Motion &amp; Geometry</h3>

          <div>
            <label className="g-label">Travel Direction (direction)</label>
            <div style={{ display: "flex", gap: "8px" }}>
              {(["forward", "backward"] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  className={`btn btn-sm ${draft.direction === dir ? "btn-solid" : "btn-glass glass"}`}
                  onClick={() => updateField("direction", dir)}
                  style={{ flex: 1, textTransform: "capitalize" }}
                >
                  <span>{dir}</span>
                </button>
              ))}
            </div>
          </div>

          <SliderField
            label="Star Travel Speed (starSpeed)"
            value={draft.starSpeed}
            min={0}
            max={3}
            step={0.05}
            onChange={(v) => updateField("starSpeed", v)}
          />
          <SliderField
            label="Overall Animation Speed (speed)"
            value={draft.speed}
            min={0}
            max={3}
            step={0.05}
            onChange={(v) => updateField("speed", v)}
          />
          <SliderField
            label="Rotation Speed (rotationSpeed)"
            value={draft.rotationSpeed}
            min={-1}
            max={1}
            step={0.01}
            onChange={(v) => updateField("rotationSpeed", v)}
          />
          <div className="g-grid-2">
            <SliderField
              label="Star Layers (layers)"
              value={draft.layers}
              min={2}
              max={8}
              step={1}
              onChange={(v) => updateField("layers", Math.round(v))}
            />
            <SliderField
              label="Star Density (density)"
              value={draft.density}
              min={0.1}
              max={3}
              step={0.05}
              onChange={(v) => updateField("density", v)}
            />
          </div>

          <SliderField
            label="Base Tilt Angle (rotation)"
            value={draft.rotationAngle}
            min={0}
            max={360}
            step={1}
            unit="°"
            onChange={(v) => updateField("rotationAngle", v)}
          />

          <div className="g-grid-2">
            <SliderField
              label="Focal Center X"
              value={draft.focal[0]}
              min={0}
              max={1}
              step={0.02}
              onChange={(v) => updateField("focal", [v, draft.focal[1]])}
            />
            <SliderField
              label="Focal Center Y"
              value={draft.focal[1]}
              min={0}
              max={1}
              step={0.02}
              onChange={(v) => updateField("focal", [draft.focal[0], v])}
            />
          </div>
        </div>

        {/* 3. Glow, Flares & Colors */}
        <div className="g-panel glass" style={{ display: "grid", gap: "14px", alignContent: "start" }}>
          <h3 style={{ fontSize: "17px", fontWeight: 600 }}>Glow, Flares &amp; Star Colors</h3>

          <SliderField
            label="Star Size (starSize)"
            value={draft.starSize}
            min={0.1}
            max={3}
            step={0.05}
            onChange={(v) => updateField("starSize", v)}
          />

          <div className="g-grid-2">
            <SliderField
              label="Dark Glow (glowIntensity)"
              value={draft.glowIntensity}
              min={0}
              max={1.5}
              step={0.02}
              onChange={(v) => updateField("glowIntensity", v)}
            />
            <SliderField
              label="Light Glow (glowIntensity)"
              value={draft.lightGlowIntensity}
              min={0}
              max={1.5}
              step={0.02}
              onChange={(v) => updateField("lightGlowIntensity", v)}
            />
          </div>

          <div className="g-grid-2">
            <SliderField
              label="Dark Flare (flareIntensity)"
              value={draft.flareIntensity}
              min={0}
              max={2}
              step={0.05}
              onChange={(v) => updateField("flareIntensity", v)}
            />
            <SliderField
              label="Light Flare (flareIntensity)"
              value={draft.lightFlareIntensity}
              min={0}
              max={2}
              step={0.05}
              onChange={(v) => updateField("lightFlareIntensity", v)}
            />
          </div>

          <SliderField
            label="Twinkle Intensity (twinkleIntensity)"
            value={draft.twinkleIntensity}
            min={0}
            max={1}
            step={0.02}
            onChange={(v) => updateField("twinkleIntensity", v)}
          />

          <ToggleField
            label="Use Custom 4-Color Star Palette (starColors)"
            description="Turn off to drive colors procedurally with Hue Shift & Saturation"
            checked={draft.useCustomColors}
            onChange={(v) => updateField("useCustomColors", v)}
          />

          {draft.useCustomColors ? (
            <div style={{ display: "grid", gap: "12px" }}>
              <div>
                <label className="g-label">Dark Mode Star Colors (4)</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
                  {draft.starColors.map((hex, i) => (
                    <div key={`dark-star-${i}`} style={{ display: "grid", gap: "4px" }}>
                      <input
                        type="color"
                        value={hex}
                        onChange={(e) => updatePaletteColor("starColors", i, e.target.value)}
                        style={{ width: "100%", height: "36px", border: "none", background: "transparent", cursor: "pointer" }}
                      />
                      <input
                        className="g-input"
                        style={{ padding: "6px 8px", fontSize: "12px" }}
                        value={hex}
                        onChange={(e) => updatePaletteColor("starColors", i, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="g-label">Light Mode Star Colors (4)</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
                  {draft.lightStarColors.map((hex, i) => (
                    <div key={`light-star-${i}`} style={{ display: "grid", gap: "4px" }}>
                      <input
                        type="color"
                        value={hex}
                        onChange={(e) => updatePaletteColor("lightStarColors", i, e.target.value)}
                        style={{ width: "100%", height: "36px", border: "none", background: "transparent", cursor: "pointer" }}
                      />
                      <input
                        className="g-input"
                        style={{ padding: "6px 8px", fontSize: "12px" }}
                        value={hex}
                        onChange={(e) => updatePaletteColor("lightStarColors", i, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="g-grid-2">
              <SliderField
                label="Hue Shift (hueShift)"
                value={draft.hueShift}
                min={0}
                max={360}
                step={1}
                unit="°"
                onChange={(v) => updateField("hueShift", v)}
              />
              <SliderField
                label="Saturation (saturation)"
                value={draft.saturation}
                min={0}
                max={1}
                step={0.02}
                onChange={(v) => updateField("saturation", v)}
              />
            </div>
          )}
        </div>

        {/* 4. Cursor & Interaction */}
        <div className="g-panel glass" style={{ display: "grid", gap: "14px", alignContent: "start" }}>
          <h3 style={{ fontSize: "17px", fontWeight: 600 }}>Cursor &amp; Click Physics</h3>

          <ToggleField
            label="Mouse Interaction (mouseInteraction)"
            description="Let the cursor push or shift nearby stars"
            checked={draft.mouseInteraction}
            onChange={(v) => updateField("mouseInteraction", v)}
          />
          <ToggleField
            label="Mouse Repulsion (mouseRepulsion)"
            description="Push stars outward from cursor instead of panning the field"
            checked={draft.mouseRepulsion}
            onChange={(v) => updateField("mouseRepulsion", v)}
          />
          <ToggleField
            label="Click Warp Boost (clickWarp)"
            description="Clicking anywhere triggers a brief warp burst"
            checked={draft.clickWarp}
            onChange={(v) => updateField("clickWarp", v)}
          />

          <SliderField
            label="Repulsion Strength (repulsionStrength)"
            value={draft.repulsionStrength}
            min={0}
            max={10}
            step={0.1}
            onChange={(v) => updateField("repulsionStrength", v)}
          />
          <SliderField
            label="Auto Center Repulsion (autoCenterRepulsion)"
            value={draft.autoCenterRepulsion}
            min={0}
            max={10}
            step={0.1}
            onChange={(v) => updateField("autoCenterRepulsion", v)}
          />

          <div style={{ paddingTop: "8px", display: "flex", justifyContent: "flex-end" }}>
            <button
              type="button"
              className="btn btn-solid btn-sm"
              disabled={saving}
              onClick={() => onSave(draft)}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Check size={14} /> {saving ? "Saving..." : "Save Background Settings"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
