import React from "react";
import Link from "next/link";
import RevealLines from "@/components/RevealLines";
import CtaSection from "@/components/CtaSection";
import { TechStackLogoLoop } from "@/components/BrandLogoLoop";
import { SERVICES, TECH_STACK } from "@/data/inspirezest";
import { Check } from "lucide-react";

export const metadata = {
  title: "Services | InspireZest Technologies",
  description:
    "Full-stack web development, e-commerce, mobile apps, custom ERP software, AI integrations, SEO, Google Ads, and brand design in Kollam & Abu Dhabi.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="sec" style={{ paddingTop: "calc(var(--nav-h) + 12vh)" }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Capabilities · Full-Stack & Growth</span>
            <RevealLines
              lines={["Every digital discipline", "under one roof."]}
              className="display"
              as="h1"
            />
            <p className="lede">
              Stop coordinating fragmented freelancers. Our engineers, UI/UX designers, AI
              specialists, and growth marketers build cohesive systems that move the needle.
            </p>
          </div>

          <div style={{ display: "grid", gap: "24px" }}>
            {SERVICES.map((svc, idx) => (
              <div
                key={svc.id}
                id={svc.id}
                className="g-panel glass svc-detail-grid"
                style={{ scrollMarginTop: "110px" }}
              >
                <div>
                  <span className="eyebrow" style={{ marginBottom: "14px" }}>
                    0{idx + 1} · {svc.tag}
                  </span>
                  <h2
                    style={{
                      fontSize: "clamp(26px, 2.8vw, 42px)",
                      letterSpacing: "-0.035em",
                      fontWeight: 600,
                      lineHeight: 1.08,
                      marginBottom: "16px",
                    }}
                  >
                    {svc.title}
                  </h2>
                  <p className="lede" style={{ fontSize: "16.5px", marginBottom: "24px" }}>
                    {svc.fullDesc}
                  </p>
                  <Link href="/contact" className="btn btn-solid btn-sm">
                    <span>Enquire About {svc.tag}</span>
                  </Link>
                </div>

                <div>
                  <span className="g-label" style={{ marginBottom: "14px" }}>
                    Key Deliverables
                  </span>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "12px" }}>
                    {svc.deliverables.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "12px 16px",
                          borderRadius: "14px",
                          background: "var(--surface-subtle)",
                          border: "1px solid var(--line)",
                          fontSize: "15px",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            background: "var(--surface-badge)",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Check size={13} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Core Engineering Tech Stack */}
          <div style={{ marginTop: "10vh" }}>
            <span className="eyebrow">Technology Stack</span>
            <h2
              style={{
                fontSize: "clamp(28px, 3.2vw, 48px)",
                letterSpacing: "-0.04em",
                fontWeight: 600,
                marginBottom: "32px",
              }}
            >
              Engineered on proven modern foundations.
            </h2>
            <div style={{ marginBottom: "28px" }}>
              <TechStackLogoLoop />
            </div>
            <div className="g-grid-4">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="g-card glass"
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: "16px",
                    padding: "22px",
                  }}
                >
                  <img
                    src={tech.image}
                    alt={tech.name}
                    style={{ width: "40px", height: "40px", objectFit: "contain" }}
                  />
                  <div>
                    <b style={{ fontSize: "16px", display: "block" }}>{tech.name}</b>
                    <span style={{ fontSize: "13px", color: "var(--ink-3)" }}>
                      Production Ready
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
