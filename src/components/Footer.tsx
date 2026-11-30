"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY } from "@/data/inspirezest";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  const pathname = usePathname();
  const [currentYear, setCurrentYear] = React.useState<number>(new Date().getFullYear());

  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  if (pathname?.startsWith("/admin")) return null;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link href="/" aria-label="InspireZest Technologies Home" style={{ display: "inline-flex", alignItems: "center" }}>
              <BrandLogo variant="footer" />
            </Link>
            <p className="foot-name">
              InspireZest Technologies <span>Pvt. Ltd.</span>
            </p>
            <p className="foot-line">
              Custom web engineering, mobile apps, ERP software, AI integrations, and strategic digital marketing across India & UAE.
            </p>
            <div className="socials">
              <a
                href={COMPANY.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="round glass"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={COMPANY.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="round glass"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={COMPANY.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="round glass"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={COMPANY.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="round glass"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div className="foot-cols">
            <div>
              <h4>Company</h4>
              <Link href="/about">About Us</Link>
              <Link href="/work">Our Portfolio</Link>
              <Link href="/blog">Blog &amp; Insights</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div>
              <h4>Engineering</h4>
              <Link href="/services#web-development">Web Development</Link>
              <Link href="/services#ecommerce-development">E-Commerce</Link>
              <Link href="/services#mobile-apps">Mobile Apps</Link>
              <Link href="/services#erp-software">Custom ERP</Link>
              <Link href="/services#ai-integrations">AI Integrations</Link>
            </div>

            <div>
              <h4>Growth & Brand</h4>
              <Link href="/services#digital-marketing">Digital Marketing</Link>
              <Link href="/services#digital-marketing">SEO Services</Link>
              <Link href="/services#digital-marketing">Google Ads</Link>
              <Link href="/services#branding">Branding & Identity</Link>
              <Link href="/services#branding">Logo Designing</Link>
            </div>

            <div>
              <h4>Offices</h4>
              <a href={`tel:${COMPANY.phones[0].replace(/\s+/g, "")}`}>{COMPANY.phones[0]}</a>
              <a href={`tel:${COMPANY.phones[1].replace(/\s+/g, "")}`}>{COMPANY.phones[1]}</a>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              <span className="addr">
                India HQ: {COMPANY.offices.india.shortAddress}
              </span>
              <span className="addr">
                UAE Branch: {COMPANY.offices.uae.shortAddress}
              </span>
            </div>
          </div>
        </div>

        <div className="foot-base">
          <span>
            &copy; {currentYear} {COMPANY.legalName}. All rights reserved.
          </span>
          <span style={{ display: "inline-flex", gap: "18px", flexWrap: "wrap", alignItems: "center" }}>
            <span>DPIIT · Startup India · Kerala Startup Mission · MSME Recognized</span>
            <Link href="/admin" style={{ color: "var(--ink-2)", fontWeight: 600 }}>
              Admin
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
