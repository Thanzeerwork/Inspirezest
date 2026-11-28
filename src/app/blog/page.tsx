"use client";

import React, { useState } from "react";
import Link from "next/link";
import RevealLines from "@/components/RevealLines";
import CtaSection from "@/components/CtaSection";
import { BLOG_POSTS } from "@/data/inspirezest";

const TAGS = [
  "All",
  "Web Engineering",
  "AI Integration",
  "Brand & SEO",
  "Enterprise Systems",
  "E-Commerce",
  "Mobile Apps",
] as const;

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState<string>("All");

  const featured = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
  const filtered =
    activeTag === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.tag === activeTag);

  return (
    <>
      <section className="sec" style={{ paddingTop: "calc(var(--nav-h) + 12vh)" }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Insights · {BLOG_POSTS.length} Articles</span>
            <RevealLines
              lines={["Engineering insights,", "tips & strategy."]}
              className="display"
              as="h1"
            />
            <p className="lede">
              Practical playbooks on modern web architecture, AI automation, custom ERPs,
              e-commerce conversion, and SEO from our teams in Kollam and Abu Dhabi.
            </p>
          </div>

          {/* Featured Lead Article */}
          {activeTag === "All" && (
            <Link
              href={`/blog/${featured.slug}`}
              className="g-panel glass blog-featured"
              style={{ marginBottom: "6vh" }}
            >
              <div className="post-media" style={{ borderRadius: "20px" }}>
                <img src={featured.image} alt={featured.title} />
              </div>
              <div>
                <span className="post-tag glass" style={{ marginTop: 0 }}>
                  Featured · {featured.tag}
                </span>
                <h2
                  style={{
                    fontSize: "clamp(24px, 2.6vw, 38px)",
                    fontWeight: 600,
                    letterSpacing: "-0.035em",
                    lineHeight: 1.12,
                    margin: "16px 0 14px",
                  }}
                >
                  {featured.title}
                </h2>
                <p style={{ color: "var(--ink-2)", fontSize: "16px", lineHeight: 1.65 }}>
                  {featured.excerpt}
                </p>
                <div className="post-foot" style={{ marginTop: "24px" }}>
                  <span>
                    {featured.date} <i>·</i> {featured.readTime} read
                  </span>
                  <span className="post-more">Read article &rarr;</span>
                </div>
              </div>
            </Link>
          )}

          {/* Category Filter */}
          <div style={{ marginBottom: "5vh" }}>
            <div className="seg glass">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={activeTag === tag ? "on" : ""}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="posts" style={{ marginTop: 0 }}>
            {filtered.map((post) => (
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
        </div>
      </section>

      <CtaSection />
    </>
  );
}
