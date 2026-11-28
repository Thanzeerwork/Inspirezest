import React from "react";
import Link from "next/link";
import RevealLines from "@/components/RevealLines";
import { COMPANY } from "@/data/inspirezest";

export default function CtaSection() {
  return (
    <section id="cta" className="cta">
      <div className="cta-lens" aria-hidden="true" />
      <div className="wrap cta-inner">
        <RevealLines
          lines={["Ready to stop losing", "clients to outdated", "digital experiences?"]}
          className="cta-title"
          as="h2"
        />
        <p className="lede fade-up">
          Book a free consultation with our team in Kollam or Abu Dhabi. No jargon, no pressure—just
          an honest roadmap to scale your web presence, software, and AI workflows.
        </p>

        <div className="cta-actions fade-up">
          <Link href="/contact" className="btn btn-solid btn-lg">
            <span>Book a FREE Call</span>
          </Link>
          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-glass glass btn-lg"
          >
            <span>Message on WhatsApp</span>
          </a>
        </div>

        <div>
          <Link href="/about#recognitions" className="tp-chip glass">
            <span className="dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ink)", display: "inline-block" }} />
            <span>DPIIT & Startup India Recognized · 500+ Projects Delivered</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
