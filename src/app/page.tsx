import React from "react";
import Link from "next/link";
import RevealLines from "@/components/RevealLines";
import ScrubWords from "@/components/ScrubWords";
import WorkRail from "@/components/WorkRail";
import CtaSection from "@/components/CtaSection";
import {
  COMPANY,
  CLIENT_NAMES,
  CAPABILITY_CELLS,
  LANES_COMPARISON,
  SERVICES,
  PROCESS_STEPS,
  PROOF_STATS,
  WHY_TILES,
  TRUST_BADGES,
} from "@/data/inspirezest";
import { getCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getCmsData();
  const featuredStack = cms.projects.slice(0, 4);
  const railProjects = cms.projects.slice(4);
  const homePosts = cms.posts.slice(0, 3);
  const homeFaqs = cms.faqs.slice(0, 6);
  const homeTestimonials = cms.testimonials.slice(0, 3);
  const rowOneClients = CLIENT_NAMES.slice(0, 11);
  const rowTwoClients = CLIENT_NAMES.slice(11);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section id="hero" className="hero">
        <div className="hero-media" data-hero-media="">
          <video
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
            poster="/media/hero-poster.webp"
          >
            <source src="/media/hero-cinematic.webm" type="video/webm" />
            <source src="/media/hero-cinematic.mp4" type="video/mp4" />
          </video>
          <div className="hero-shade" aria-hidden="true" />
        </div>

        <div className="hero-inner">
          <div className="chip glass hero-in" style={{ "--di": 0 } as React.CSSProperties}>
            <span className="dot" />
            <span>{COMPANY.eyebrow}</span>
          </div>

          <RevealLines
            lines={["Designed properly.", "Built faster."]}
            className="hero-title"
            as="h1"
            hero
          />

          <p className="hero-sub hero-in" style={{ "--di": 2 } as React.CSSProperties}>
            {cms.settings.subTagline}
          </p>

          <div className="hero-ctas hero-in" style={{ "--di": 3 } as React.CSSProperties}>
            <Link href="/contact" className="btn btn-solid">
              <span>Book a FREE Call</span>
            </Link>
            <Link href="/work" className="btn btn-glass glass">
              <span>View Recent Work</span>
            </Link>
          </div>

          <ul className="hero-proof hero-in" style={{ "--di": 4 } as React.CSSProperties}>
            <li>500+ projects shipped</li>
            <li>200+ active clients</li>
            <li>DPIIT & Startup India recognized</li>
          </ul>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </section>

      {/* 2. BUILT SHOWCASE DEVICE STAGE */}
      <section id="built" className="built">
        <div className="built-head">
          <span className="eyebrow">Recent Build · Winskart E-Commerce</span>
          <RevealLines lines={["Built like this."]} className="display" />
        </div>

        <div className="built-stage" data-built-stage="">
          <div className="device glass" data-built-device="">
            <div className="device-bar">
              <div className="lights">
                <i />
                <i />
                <i />
              </div>
              <div className="url glass">
                <em>https://</em>&nbsp;inspirezesttechnologies.com
              </div>
              <div />
            </div>
            <div className="device-screen">
              <img
                src="/images/ecom1.jpg"
                alt="InspireZest engineered e-commerce and web platform showcase"
                className="built-shot"
                data-built-shot=""
              />
            </div>
          </div>
        </div>

        <p className="built-sub fade-up">
          Real client platforms. Custom React, Next.js, Django, and AI-accelerated engineering
          shipped in weeks rather than months—with utmost precision at every breakpoint.
        </p>
      </section>

      {/* 3. TRUSTED DUAL MARQUEE */}
      <section id="trusted" className="trusted">
        <p className="trusted-label">Trusted by 200+ brands across India &amp; UAE</p>
        <div className="marquee" data-marquee="">
          <div className="marquee-row" data-dir="-1">
            <div className="marquee-track">
              {[...rowOneClients, ...rowOneClients].map((name, i) => (
                <React.Fragment key={`r1-${i}`}>
                  <span className="name">{name}</span>
                  <span className="sep" aria-hidden="true" />
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="marquee-row" data-dir="1">
            <div className="marquee-track">
              {[...rowTwoClients, ...rowTwoClients].map((name, i) => (
                <React.Fragment key={`r2-${i}`}>
                  <span className="name">{name}</span>
                  <span className="sep" aria-hidden="true" />
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTRO STATEMENT + 6-CELL MATRIX */}
      <section id="intro" className="intro wrap">
        <div className="intro-grid">
          <ScrubWords
            text="Software, websites and brands, AI-accelerated where it counts, bespoke where it matters."
            className="statement"
            as="h2"
          />

          <div className="intro-side fade-up">
            <p className="lede">
              From high-converting e-commerce storefronts and mobile apps to custom ERPs and AI
              assistants, InspireZest builds technology around how your business actually operates.
            </p>
            <div className="text-links">
              <Link href="/services">All services &rarr;</Link>
              <Link href="/#process" className="quiet">
                How we work &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="cells glass">
          {CAPABILITY_CELLS.map((cell) => (
            <Link key={cell.tag} href={cell.href} className="cell">
              <span className="tag">{cell.tag}</span>
              <span className="arrow" aria-hidden="true" />
              <span className="cell-label">{cell.label}</span>
              <span className="cell-blurb">{cell.blurb}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. PAIN STATEMENT */}
      <section id="pain" className="pain wrap-narrow">
        <ScrubWords
          text="You’ve got a business to run, customers to serve, and growth targets to hit. The last thing you need is outdated technology costing you opportunities while your competitors get found, seen, and booked."
          highlight="opportunities"
          className="pain-big"
          as="h2"
        />
        <p className="pain-small fade-up">
          We unify software engineering, modern UI/UX design, AI automation, and search marketing so
          every digital touchpoint pulls in the same direction.
        </p>
        <div className="fade-up">
          <Link href="/contact" className="btn btn-glass glass">
            <span>Let&rsquo;s Fix That</span>
          </Link>
        </div>
      </section>

      {/* 6. WORK: STACKED STICKY CARDS + HORIZONTAL RAIL */}
      <section id="work" className="work">
        <div className="wrap">
          <div className="work-head">
            <div>
              <span className="eyebrow">Recent Work</span>
              <RevealLines lines={["From idea to live.", "Sites that ship."]} className="display" />
            </div>
            <Link href="/work" className="see-all">
              See all <span>&rarr;</span>
            </Link>
          </div>

          <div className="stack">
            {featuredStack.map((project, idx) => (
              <Link
                key={project.id}
                href="/work"
                className="stack-card"
                data-stack-card=""
                style={{ "--i": idx } as React.CSSProperties}
              >
                <div className="stack-inner">
                  <img src={project.image} alt={project.title} />
                  <div className="stack-dim" />
                  <span className="live-badge">Live</span>
                  <div className="stack-cap glass">
                    <p className="meta">{project.location}</p>
                    <h3>{project.title}</h3>
                    <div className="pills">
                      {project.tags.map((tag) => (
                        <span key={tag} className="pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <WorkRail projects={railProjects} />
      </section>

      {/* 7. TWO LANES COMPARISON */}
      <section id="lanes" className="lanes wrap">
        <div className="lanes-head">
          <span className="eyebrow">Two Lanes</span>
          <RevealLines lines={["Pick your speed.", "Pick your depth."]} className="display" />
          <p className="lede fade-up">
            Both engagement tracks are custom-engineered—never off-the-shelf templates. Choose the
            timeline and architectural depth that fits your stage of growth.
          </p>
        </div>

        <div className="lanes-panel glass">
          <table className="lanes-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>
                  <span className="lane-no">Lane 1</span>
                  <span className="lane-name">Rapid Launch</span>
                  <span className="lane-desc">
                    AI-accelerated workflows. Custom design, half the timeline.
                  </span>
                </th>
                <th>
                  <span className="lane-no">Lane 2</span>
                  <span className="lane-name">Bespoke Enterprise</span>
                  <span className="lane-desc">
                    Strategy-led engineering, custom ERPs, apps &amp; AI systems.
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {LANES_COMPARISON.map((row) => (
                <tr key={row.feature}>
                  <th>{row.feature}</th>
                  <td>{row.lane1}</td>
                  <td>{row.lane2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link href="/contact" className="see-all">
          Not sure which fits? Let&rsquo;s talk <span>&rarr;</span>
        </Link>
      </section>

      {/* 8. SERVICES ROWS */}
      <section id="services" className="services wrap">
        <RevealLines
          lines={[
            "Stop paying multiple agencies",
            "for things that should",
            "work together.",
          ]}
          className="display services-title"
        />

        <div>
          {SERVICES.map((svc) => (
            <Link key={svc.id} href={svc.href} className="row">
              <h3>{svc.title}</h3>
              <p>{svc.shortDesc}</p>
              <span className="row-cta">Learn more &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. HOW WE WORK: STICKY COUNTER REEL */}
      <section id="process" className="process wrap" data-steps="">
        <div className="process-sticky">
          <span className="eyebrow">How We Work</span>
          <RevealLines
            lines={["From brief to live site,", "in five clear steps."]}
            className="display"
          />

          <div className="step-counter" aria-hidden="true">
            <div className="step-reel" data-step-reel="">
              {PROCESS_STEPS.map((s) => (
                <span key={s.num}>{s.num}</span>
              ))}
            </div>
          </div>

          <div className="step-bar" aria-hidden="true">
            <i data-step-bar="" />
          </div>
        </div>

        <ol className="steps">
          {PROCESS_STEPS.map((step, idx) => (
            <li
              key={step.num}
              className={`step glass ${idx === 0 ? "is-active" : ""}`}
              data-step=""
            >
              <span className="step-no">{step.num}</span>
              <span className="step-label">
                {step.num} · {step.label}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 10. PROOF & STATS */}
      <section id="proof" className="proof">
        <div className="proof-ghost" aria-hidden="true">
          500+
        </div>
        <div className="wrap">
          <div className="proof-copy">
            <h2 className="proof-lead chrome fade-up">500+ projects built. Global reach.</h2>
            <p className="proof-body fade-up">
              E-commerce platforms, healthcare portals, custom ERPs, mobile apps, and digital
              growth systems shipped from Kollam, Kerala and Mussafah, Abu Dhabi.
            </p>
            <p className="proof-tag fade-up">Built properly. Shipped on time.</p>

            {/* Government Recognitions Row */}
            <div
              className="fade-up"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "16px",
                marginTop: "36px",
              }}
            >
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge.name}
                  className="glass"
                  style={{
                    borderRadius: "16px",
                    padding: "10px 18px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <img
                    src={badge.image}
                    alt={badge.name}
                    style={{
                      height: "28px",
                      width: "auto",
                      objectFit: "contain",
                      filter: "brightness(1.05)",
                    }}
                  />
                  <span style={{ fontSize: "12.5px", color: "var(--ink-2)", fontWeight: 600 }}>
                    {badge.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="stats glass">
            {PROOF_STATS.map((stat) => (
              <div key={stat.label} className="stat">
                <span className="stat-num">{stat.num}</span>
                <span className="stat-label">{stat.label}</span>
                <p>{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. WHY INSPIREZEST BENTO + TESTIMONIALS */}
      <section id="why" className="why wrap">
        <div className="bento">
          <RevealLines
            lines={["Why ambitious", "businesses choose us."]}
            className="display why-title"
          />

          {WHY_TILES.map((tile) => (
            <div key={tile.num} className="tile glass" data-tilt="">
              <span className="tile-no">{tile.num}</span>
              <h3>{tile.title}</h3>
              <p>{tile.body}</p>
            </div>
          ))}

          <div className="tile-photo">
            <div
              className="tile-media"
              data-drift=""
              style={{ backgroundImage: "url('/images/piyush.jpeg')" }}
            />
            <div className="tile-glass glass">
              <span className="tile-no">04 · Leadership</span>
              <h3>Built on craft &amp; partnership.</h3>
              <p>
                Led by Managing Director Piyush Babu and Director Aswathy A S across India &amp;
                the UAE, our team combines technical rigor with a customer-first mindset.
              </p>
            </div>
          </div>
        </div>

        {/* Client Testimonials Grid */}
        <div style={{ marginTop: "6vh" }}>
          <span className="eyebrow">Happy Clients</span>
          <div className="g-grid-3">
            {homeTestimonials.map((t) => (
              <div key={t.name} className="g-card glass" data-tilt="">
                <p style={{ color: "var(--ink)", fontSize: "16px", lineHeight: 1.65 }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ marginTop: "auto", paddingTop: "22px" }}>
                  <b style={{ display: "block", fontSize: "15px" }}>{t.name}</b>
                  <span style={{ color: "var(--ink-3)", fontSize: "13px" }}>{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. INSIGHTS / BLOG */}
      <section id="blog" className="blog wrap">
        <div className="work-head" style={{ marginBottom: "0" }}>
          <RevealLines lines={["Engineering insights,", "tips & strategy"]} className="display" />
          <Link href="/blog" className="see-all">
            All articles <span>&rarr;</span>
          </Link>
        </div>

        <div className="posts">
          {homePosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="post">
              <div className="post-media">
                <img src={post.image} alt={post.title} />
              </div>
              <span className="post-tag glass">{post.tag}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="post-foot">
                <span>
                  {post.date} <i>·</i> {post.readTime}
                </span>
                <span className="post-more">Read more &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 13. FAQ ACCORDION */}
      <section id="faq" className="faq wrap">
        <div style={{ position: "sticky", top: "18vh" }}>
          <RevealLines lines={["Everything you", "need to know"]} className="display" />
          <Link href="/faq" className="see-all" style={{ marginTop: "28px" }}>
            View all FAQs <span>&rarr;</span>
          </Link>
        </div>
        <div className="faq-list">
          {homeFaqs.map((item, idx) => (
            <details key={idx} className="qa glass" open={idx === 0}>
              <summary>
                <span>{item.q}</span>
                <i aria-hidden="true" />
              </summary>
              <div className="qa-body">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* 14. CTA LIQUID LENS */}
      <CtaSection />
    </>
  );
}
