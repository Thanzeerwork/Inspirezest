"use client";

import React, { useState } from "react";
import Link from "next/link";
import RevealLines from "@/components/RevealLines";
import CtaSection from "@/components/CtaSection";
import { FAQS } from "@/data/inspirezest";
import { Search } from "lucide-react";

const CATEGORIES = [
  "All",
  "Pricing & Timelines",
  "Web & Apps",
  "AI & ERP",
  "SEO & Branding",
  "Support & Offices",
] as const;

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = FAQS.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      item.q.toLowerCase().includes(normalizedQuery) ||
      item.a.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <section className="sec" style={{ paddingTop: "calc(var(--nav-h) + 12vh)" }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Frequently Asked Questions</span>
            <RevealLines
              lines={["Everything you", "need to know."]}
              className="display"
              as="h1"
            />
            <p className="lede">
              Clear answers on project timelines, technology stacks, custom ERPs, AI integrations,
              SEO, and working with our teams in Kollam and Abu Dhabi.
            </p>
          </div>

          {/* Search & Category Controls */}
          <div style={{ display: "grid", gap: "18px", marginBottom: "5vh" }}>
            <div style={{ position: "relative", maxWidth: "520px" }}>
              <Search
                size={17}
                style={{
                  position: "absolute",
                  left: "18px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--ink-3)",
                  pointerEvents: "none",
                }}
              />
              <input
                type="search"
                className="g-input"
                style={{ paddingLeft: "46px" }}
                placeholder="Search questions (e.g. Next.js, ERP, AI, Abu Dhabi...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search FAQs"
              />
            </div>

            <div>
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
          </div>

          {/* Accordion List */}
          {filtered.length > 0 ? (
            <div className="faq-list" style={{ maxWidth: "920px" }}>
              {filtered.map((item, idx) => (
                <details key={item.q} className="qa glass" open={idx === 0 && !normalizedQuery}>
                  <summary>
                    <div>
                      <span
                        className="meta"
                        style={{ display: "block", marginBottom: "6px", fontSize: "10.5px" }}
                      >
                        {item.category}
                      </span>
                      <span>{item.q}</span>
                    </div>
                    <i aria-hidden="true" />
                  </summary>
                  <div className="qa-body">
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          ) : (
            <div className="g-panel glass" style={{ maxWidth: "720px", textAlign: "center" }}>
              <h2 style={{ fontSize: "22px", fontWeight: 600, marginBottom: "10px" }}>
                No matching questions found
              </h2>
              <p style={{ color: "var(--ink-2)", marginBottom: "22px" }}>
                Try another keyword or reach out directly to our team for an immediate answer.
              </p>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn btn-glass glass btn-sm"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("All");
                  }}
                >
                  <span>Reset Filters</span>
                </button>
                <Link href="/contact" className="btn btn-solid btn-sm">
                  <span>Ask Us Directly</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
