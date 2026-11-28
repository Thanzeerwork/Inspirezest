import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import RevealLines from "@/components/RevealLines";
import CtaSection from "@/components/CtaSection";
import { BLOG_POSTS } from "@/data/inspirezest";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article | InspireZest Technologies" };
  return {
    title: `${post.title} | InspireZest Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="sec" style={{ paddingTop: "calc(var(--nav-h) + 12vh)" }}>
        <div className="wrap">
          <div style={{ maxWidth: "880px", margin: "0 auto" }}>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <i>/</i>
              <Link href="/blog">Blog</Link>
              <i>/</i>
              <span>{post.tag}</span>
            </nav>

            <div style={{ textAlign: "center", marginTop: "24px" }}>
              <RevealLines lines={[post.title]} className="svc-title" as="h1" />
              <p className="lede" style={{ maxWidth: "680px", margin: "24px auto 0" }}>
                {post.excerpt}
              </p>
              <div
                style={{
                  marginTop: "24px",
                  fontSize: "13.5px",
                  color: "var(--ink-3)",
                  display: "flex",
                  justifyContent: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <span>{post.author}</span>
                <span>·</span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime} read</span>
              </div>
            </div>

            <div
              className="post-media"
              style={{ marginTop: "5vh", borderRadius: "28px", aspectRatio: "16 / 9" }}
            >
              <img src={post.image} alt={post.title} />
            </div>

            <article className="prose-glass" style={{ marginTop: "6vh" }}>
              {post.sections.map((section) => (
                <React.Fragment key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.body.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </React.Fragment>
              ))}

              <blockquote>
                Need help applying these strategies to your business? InspireZest Technologies builds
                fast web platforms, custom ERPs, mobile apps, and AI workflows from Kollam and Abu
                Dhabi.
              </blockquote>
            </article>

            <div style={{ textAlign: "center", marginTop: "6vh" }}>
              <Link href="/blog" className="btn btn-glass glass btn-sm">
                <span>&larr; Back to all articles</span>
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          <div style={{ marginTop: "10vh" }}>
            <div className="work-head" style={{ marginBottom: "0" }}>
              <RevealLines lines={["Keep reading"]} className="display" />
              <Link href="/blog" className="see-all">
                All articles <span>&rarr;</span>
              </Link>
            </div>
            <div className="posts">
              {related.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="post">
                  <div className="post-media">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <span className="post-tag glass">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <div className="post-foot">
                    <span>
                      {item.date} <i>·</i> {item.readTime}
                    </span>
                    <span className="post-more">Read more &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
