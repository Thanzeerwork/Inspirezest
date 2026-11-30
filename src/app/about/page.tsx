import React from "react";
import Link from "next/link";
import RevealLines from "@/components/RevealLines";
import CtaSection from "@/components/CtaSection";
import { COMPANY, DIRECTORS, TRUST_BADGES } from "@/data/inspirezest";
import { getCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About Us | InspireZest Technologies Pvt. Ltd.",
  description:
    "Learn about InspireZest Technologies Pvt. Ltd., our leadership team Piyush Babu & Aswathy A S, our Kollam & Abu Dhabi offices, and our startup recognitions.",
};

export default async function AboutPage() {
  const cms = await getCmsData();
  return (
    <>
      <section className="sec" style={{ paddingTop: "calc(var(--nav-h) + 12vh)" }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">About InspireZest Technologies</span>
            <RevealLines
              lines={["Engineering clarity", "for ambitious brands."]}
              className="display"
              as="h1"
            />
            <p className="lede">
              InspireZest Technologies Pvt. Ltd. is a premier software engineering, web
              development, AI integration, and digital marketing company headquartered in Kollam,
              Kerala with a regional office in Abu Dhabi, UAE.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="g-grid-2" style={{ marginBottom: "8vh" }}>
            <div className="g-panel glass" data-tilt="">
              <span className="eyebrow">Our Mission</span>
              <h2 style={{ fontSize: "26px", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: "14px" }}>
                A catalyst for digital success.
              </h2>
              <p style={{ color: "var(--ink-2)", lineHeight: 1.65 }}>{COMPANY.mission}</p>
            </div>
            <div className="g-panel glass" data-tilt="">
              <span className="eyebrow">Our Vision</span>
              <h2 style={{ fontSize: "26px", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: "14px" }}>
                Pushing possibility forward.
              </h2>
              <p style={{ color: "var(--ink-2)", lineHeight: 1.65 }}>{COMPANY.vision}</p>
            </div>
          </div>

          {/* Leadership / Directors */}
          <div style={{ marginBottom: "10vh" }}>
            <span className="eyebrow">Leadership</span>
            <h2
              style={{
                fontSize: "clamp(30px, 3.6vw, 54px)",
                letterSpacing: "-0.04em",
                fontWeight: 600,
                marginBottom: "36px",
              }}
            >
              Meet our Directors.
            </h2>

            <div className="g-grid-2">
              {DIRECTORS.map((director) => (
                <div key={director.name} className="g-panel glass director-card">
                  <div className="director-avatar">
                    <img
                      src={director.image}
                      alt={director.name}
                    />
                  </div>
                  <div>
                    <span className="meta">{director.role}</span>
                    <h3
                      style={{
                        fontSize: "26px",
                        fontWeight: 600,
                        letterSpacing: "-0.03em",
                        margin: "6px 0 12px",
                      }}
                    >
                      {director.name}
                    </h3>
                    <p style={{ color: "var(--ink-2)", fontSize: "15px", lineHeight: 1.6 }}>
                      {director.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accreditations */}
          <div id="recognitions" style={{ marginBottom: "10vh", scrollMarginTop: "110px" }}>
            <span className="eyebrow">Accreditations & Recognition</span>
            <div className="g-grid-4">
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge.name}
                  className="g-card glass"
                  style={{ alignItems: "center", textAlign: "center", gap: "16px" }}
                >
                  <img
                    src={badge.image}
                    alt={badge.name}
                    style={{ height: "54px", width: "auto", objectFit: "contain" }}
                  />
                  <b style={{ fontSize: "15px" }}>{badge.name}</b>
                </div>
              ))}
            </div>
          </div>

          {/* All 5 Client Testimonials */}
          <div>
            <span className="eyebrow">Client Voices</span>
            <div className="g-grid-3">
              {cms.testimonials.map((t) => (
                <div key={t.name} className="g-card glass" data-tilt="">
                  <p style={{ color: "var(--ink)", fontSize: "15.5px", lineHeight: 1.65 }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div style={{ marginTop: "auto", paddingTop: "20px" }}>
                    <b style={{ display: "block", fontSize: "15px" }}>{t.name}</b>
                    <span style={{ color: "var(--ink-3)", fontSize: "13px" }}>{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "8vh", textAlign: "center" }}>
            <Link href="/contact" className="btn btn-solid">
              <span>Work With Us</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
