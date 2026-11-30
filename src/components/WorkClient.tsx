"use client";

import React, { useState } from "react";
import Link from "next/link";
import RevealLines from "@/components/RevealLines";
import CtaSection from "@/components/CtaSection";
import type { ProjectItem } from "@/data/inspirezest";

const CATEGORIES = [
  "All",
  "Web & E-Commerce",
  "Branding & Logos",
  "Healthcare & Education",
  "Hospitality & Retail",
] as const;

export default function WorkClient({ projects }: { projects: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <section className="sec" style={{ paddingTop: "calc(var(--nav-h) + 12vh)" }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Portfolio · {projects.length}+ Featured Builds</span>
            <RevealLines
              lines={["Sites, software & brands", "that ship and perform."]}
              className="display"
              as="h1"
            />
            <p className="lede">
              Explore websites, e-commerce storefronts, healthcare portals, and brand identities
              designed and engineered by InspireZest Technologies across India and the UAE.
            </p>
          </div>

          <div style={{ marginBottom: "5vh" }}>
            <div className="seg glass">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={activeCategory === cat ? "on" : ""}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="g-grid-3">
            {filtered.map((project) => (
              <div key={project.id} className="g-card glass" data-tilt="" style={{ padding: "18px 18px 24px" }}>
                <div className="rail-media" style={{ marginBottom: "18px", borderRadius: "18px" }}>
                  <img src={project.image} alt={project.title} />
                  <span className="live-badge">Live</span>
                </div>
                <p className="meta">{project.location}</p>
                <h3 style={{ marginTop: "8px", marginBottom: "10px" }}>{project.title}</h3>
                <p style={{ marginTop: 0, marginBottom: "18px", fontSize: "14.5px" }}>
                  {project.summary}
                </p>
                <div className="pills" style={{ marginTop: "auto" }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "8vh", textAlign: "center" }}>
            <Link href="/contact" className="btn btn-solid">
              <span>Start Your Project</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
