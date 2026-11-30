"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROJECTS, SERVICES } from "@/data/inspirezest";
import BrandLogo from "@/components/BrandLogo";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<"work" | "services" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<"work" | "services" | null>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY && !openMenu && !mobileOpen) {
        setHidden(true);
      } else if (y < lastY || y <= 80) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openMenu, mobileOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", mobileOpen);
    return () => {
      document.documentElement.classList.remove("menu-open");
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const previewWork = PROJECTS.slice(0, 4);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <header
        id="nav"
        className={`nav ${hidden ? "hide" : ""}`}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="nav-wrap">
          <div className="nav-pill glass">
            <Link href="/" className="nav-logo" aria-label="InspireZest Technologies Home">
              <BrandLogo variant="nav" />
            </Link>

            <nav className="nav-links" aria-label="Primary Navigation">
              <button
                type="button"
                className={`nav-drop ${openMenu === "work" ? "is-open" : ""}`}
                aria-current={pathname === "/work" ? "page" : undefined}
                onMouseEnter={() => setOpenMenu("work")}
                onClick={() => setOpenMenu(openMenu === "work" ? null : "work")}
              >
                Work
                <svg className="nav-caret" viewBox="0 0 14 14">
                  <path d="M3 5.5L7 9.5L11 5.5" />
                </svg>
              </button>

              <button
                type="button"
                className={`nav-drop ${openMenu === "services" ? "is-open" : ""}`}
                aria-current={pathname === "/services" ? "page" : undefined}
                onMouseEnter={() => setOpenMenu("services")}
                onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
              >
                Services
                <svg className="nav-caret" viewBox="0 0 14 14">
                  <path d="M3 5.5L7 9.5L11 5.5" />
                </svg>
              </button>

              <Link
                href="/about"
                aria-current={pathname === "/about" ? "page" : undefined}
                onMouseEnter={() => setOpenMenu(null)}
              >
                About
              </Link>
              <Link
                href="/blog"
                aria-current={pathname.startsWith("/blog") ? "page" : undefined}
                onMouseEnter={() => setOpenMenu(null)}
              >
                Blog
              </Link>
              <Link
                href="/faq"
                aria-current={pathname === "/faq" ? "page" : undefined}
                onMouseEnter={() => setOpenMenu(null)}
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                onMouseEnter={() => setOpenMenu(null)}
              >
                Contact
              </Link>
            </nav>

            <div className="nav-side">
              <Link href="/#lanes" className="nav-quiet">
                Compare Plans
              </Link>
              <ThemeToggle />
              <Link href="/contact" className="btn btn-solid btn-sm">
                <span>Book a Call</span>
              </Link>
              <button
                type="button"
                className="nav-burger"
                aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                <span />
                <span />
              </button>
            </div>
          </div>

          {/* Services Mega Dropdown */}
          <div className={`mega mega-services ${openMenu === "services" ? "on" : ""}`}>
            {openMenu === "services" && (
              <div className="mega-panel glass">
                <div className="mega-grid">
                  <div>
                    <span className="mega-head">Engineering</span>
                    {SERVICES.slice(0, 3).map((svc) => (
                      <Link key={svc.id} href={svc.href} className="mega-item">
                        <b>{svc.title}</b>
                        <span>{svc.deliverables[0]}</span>
                      </Link>
                    ))}
                  </div>
                  <div>
                    <span className="mega-head">Systems & Commerce</span>
                    {SERVICES.slice(2, 5).map((svc) => (
                      <Link key={svc.id} href={svc.href} className="mega-item">
                        <b>{svc.title}</b>
                        <span>{svc.deliverables[0]}</span>
                      </Link>
                    ))}
                  </div>
                  <div>
                    <span className="mega-head">Growth & Identity</span>
                    {SERVICES.slice(5, 7).map((svc) => (
                      <Link key={svc.id} href={svc.href} className="mega-item">
                        <b>{svc.title}</b>
                        <span>{svc.deliverables[0]}</span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/services#ai-integrations" className="mega-feature">
                    <div>
                      <span className="mega-head">Featured</span>
                      <b>Bespoke AI Integrations</b>
                      <span className="mega-blurb">
                        Custom AI assistants, CRM automation, and predictive workflows engineered around your business.
                      </span>
                    </div>
                    <span className="mega-go">Explore AI Solutions &rarr;</span>
                  </Link>
                </div>
                <div className="mega-foot">
                  <span>Full-stack engineering, AI automation, SEO & branding under one roof.</span>
                  <Link href="/services">View all 10 capabilities &rarr;</Link>
                </div>
              </div>
            )}
          </div>

          {/* Work Mega Dropdown */}
          <div className={`mega mega-work ${openMenu === "work" ? "on" : ""}`}>
            {openMenu === "work" && (
              <div className="mega-panel glass">
                <div className="mega-grid-work">
                  {previewWork.map((project) => (
                    <Link key={project.id} href="/work" className="mega-card">
                      <span className="mega-shot">
                        <img src={project.image} alt={project.title} />
                      </span>
                      <b>{project.title}</b>
                      <span>{project.sector}</span>
                    </Link>
                  ))}
                </div>
                <div className="mega-foot">
                  <span>500+ projects shipped across India, UAE & global markets.</span>
                  <Link href="/work">See full portfolio &rarr;</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Drawer Sheet */}
      <div className="sheet" onClick={() => setMobileOpen(false)}>
        <div className="sheet-inner glass" onClick={(e) => e.stopPropagation()}>
          <div className={`sheet-group ${mobileSub === "work" ? "open" : ""}`}>
            <button
              type="button"
              className="sheet-drop"
              onClick={() => setMobileSub(mobileSub === "work" ? null : "work")}
            >
              Work
              <svg className="nav-caret" viewBox="0 0 14 14">
                <path d="M3 5.5L7 9.5L11 5.5" />
              </svg>
            </button>
            {mobileSub === "work" && (
              <div className="sheet-sub">
                {previewWork.map((project) => (
                  <Link key={project.id} href="/work" className="sheet-work">
                    <span className="sheet-thumb">
                      <img src={project.image} alt={project.title} />
                    </span>
                    <span>
                      <b>{project.title}</b>
                      <i>{project.sector}</i>
                    </span>
                  </Link>
                ))}
                <Link href="/work" className="sheet-all">
                  All 28+ projects &rarr;
                </Link>
              </div>
            )}
          </div>

          <div className={`sheet-group ${mobileSub === "services" ? "open" : ""}`}>
            <button
              type="button"
              className="sheet-drop"
              onClick={() => setMobileSub(mobileSub === "services" ? null : "services")}
            >
              Services
              <svg className="nav-caret" viewBox="0 0 14 14">
                <path d="M3 5.5L7 9.5L11 5.5" />
              </svg>
            </button>
            {mobileSub === "services" && (
              <div className="sheet-sub">
                {SERVICES.map((svc) => (
                  <Link key={svc.id} href={svc.href}>
                    {svc.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/#process" onClick={() => setMobileOpen(false)}>
            Process
          </Link>
          <Link href="/about" onClick={() => setMobileOpen(false)}>
            About
          </Link>
          <Link href="/blog" onClick={() => setMobileOpen(false)}>
            Blog
          </Link>
          <Link href="/faq" onClick={() => setMobileOpen(false)}>
            FAQ
          </Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>
            Contact
          </Link>

          <div className="sheet-quiet">
            <Link href="/#lanes" onClick={() => setMobileOpen(false)}>
              Compare Plans
            </Link>
            <a href="tel:+919037374266">+91 9037374266</a>
          </div>

          <Link href="/contact" className="btn btn-solid sheet-cta" onClick={() => setMobileOpen(false)}>
            <span>Book a Free Call</span>
          </Link>
        </div>
      </div>
    </>
  );
}
