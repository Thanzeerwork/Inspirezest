"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { CmsData, EnquiryStatus, EnquiryItem, TestimonialItem } from "@/lib/cms";
import type { BlogPost, FaqItem, ProjectItem } from "@/data/inspirezest";
import { GALAXY_CHANNEL_NAME, type GalaxyConfig } from "@/lib/galaxy-config";
import ThemeToggle from "@/components/ThemeToggle";
import AdminGalaxyPanel from "@/components/AdminGalaxyPanel";
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  FileText,
  HelpCircle,
  Sparkles,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  ExternalLink,
  Check,
  Lock,
} from "lucide-react";

type Tab = "overview" | "enquiries" | "portfolio" | "blog" | "faqs" | "background" | "settings";

const PROJECT_CATEGORIES: ProjectItem["category"][] = [
  "Web & E-Commerce",
  "Branding & Logos",
  "Healthcare & Education",
  "Hospitality & Retail",
];

const BLOG_TAGS: BlogPost["tag"][] = [
  "Web Engineering",
  "AI Integration",
  "Brand & SEO",
  "Enterprise Systems",
  "E-Commerce",
  "Mobile Apps",
];

const FAQ_CATEGORIES: FaqItem["category"][] = [
  "Pricing & Timelines",
  "Web & Apps",
  "AI & ERP",
  "SEO & Branding",
  "Support & Offices",
];

const IMAGE_PRESETS = [
  "/images/ecom1.jpg",
  "/images/brand20.jpg",
  "/images/BrandNew_1.jpg",
  "/images/BrandNew_2.jpg",
  "/images/web3.jpg",
  "/images/web4.jpg",
  "/images/web5.jpg",
  "/images/web_dev2.jpg",
  "/images/brand9.jpg",
  "/images/brand10.jpg",
  "/images/brand11.jpg",
  "/images/brand12.jpg",
];

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialEmail?: string;
  initialData?: CmsData | null;
}

export default function AdminDashboard({
  initialAuthenticated,
  initialEmail = "",
  initialData = null,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(initialEmail);
  const [data, setData] = useState<CmsData | null>(initialData);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("admin@inspirezesttechnologies.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [tab, setTab] = useState<Tab>("overview");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string>("");

  // Enquiries filters
  const [enquiryFilter, setEnquiryFilter] = useState<string>("All");
  const [enquirySearch, setEnquirySearch] = useState("");

  // Portfolio form state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectDraft, setProjectDraft] = useState<Omit<ProjectItem, "id" | "slug">>({
    title: "",
    location: "",
    sector: "",
    category: "Web & E-Commerce",
    image: "/images/ecom1.jpg",
    tags: ["Web Design"],
    summary: "",
    featured: false,
  });
  const [projectTagsText, setProjectTagsText] = useState("Web Design, Custom Build");

  // Blog form state
  const [editingPostSlug, setEditingPostSlug] = useState<string | null>(null);
  const [postTitle, setPostTitle] = useState("");
  const [postTag, setPostTag] = useState<BlogPost["tag"]>("Web Engineering");
  const [postImage, setPostImage] = useState("/images/ecom1.jpg");
  const [postReadTime, setPostReadTime] = useState("4 min");
  const [postAuthor, setPostAuthor] = useState("InspireZest Editorial");
  const [postExcerpt, setPostExcerpt] = useState("");
  const [postHeading, setPostHeading] = useState("");
  const [postBody, setPostBody] = useState("");
  const [postBullets, setPostBullets] = useState("");

  // FAQ form state
  const [editingFaqIdx, setEditingFaqIdx] = useState<number | null>(null);
  const [faqDraft, setFaqDraft] = useState<FaqItem>({
    category: "Pricing & Timelines",
    q: "",
    a: "",
  });

  // Testimonial form state
  const [testimonialDraft, setTestimonialDraft] = useState<TestimonialItem>({
    name: "",
    role: "",
    quote: "",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const persistPatch = async (patch: Partial<CmsData>, message = "Saved changes") => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error("Failed");
      const updated = (await res.json()) as CmsData;
      setData(updated);
      if (patch.galaxy && typeof BroadcastChannel !== "undefined") {
        const channel = new BroadcastChannel(GALAXY_CHANNEL_NAME);
        channel.postMessage(updated.galaxy);
        channel.close();
      }
      notify(message);
    } catch {
      notify("Error saving changes");
    } finally {
      setSaving(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const json = (await res.json()) as { authenticated?: boolean; email?: string; error?: string };
      if (!res.ok || !json.authenticated) {
        setLoginError(json.error || "Invalid credentials");
        setLoggingIn(false);
        return;
      }
      const contentRes = await fetch("/api/admin/content");
      const content = (await contentRes.json()) as CmsData;
      setData(content);
      setAdminEmail(json.email || loginEmail);
      setAuthenticated(true);
    } catch {
      setLoginError("Unable to sign in. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
    setLoginPassword("");
  };

  // Unauthenticated View
  if (!authenticated || !data) {
    return (
      <section className="sec admin-login-wrap">
        <div className="g-panel glass admin-login-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              InspireZest CMS
            </span>
            <ThemeToggle />
          </div>

          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "var(--surface-badge)",
              display: "grid",
              placeItems: "center",
              marginBottom: "18px",
            }}
          >
            <Lock size={20} />
          </div>

          <h1 style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "-0.035em", marginBottom: "8px" }}>
            Admin Portal
          </h1>
          <p style={{ color: "var(--ink-2)", fontSize: "15px", marginBottom: "28px" }}>
            Sign in to manage client enquiries, portfolio builds, blog articles, FAQs, and site settings.
          </p>

          <form className="g-form" onSubmit={handleLogin}>
            <div>
              <label className="g-label" htmlFor="admin-email">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                className="g-input"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="g-label" htmlFor="admin-pass">
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                className="g-input"
                placeholder="Enter admin password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>

            {loginError && (
              <p style={{ color: "#ff7b7b", fontSize: "14px", margin: 0 }}>{loginError}</p>
            )}

            <button type="submit" className="btn btn-solid" disabled={loggingIn} style={{ marginTop: "6px" }}>
              <span>{loggingIn ? "Signing in..." : "Sign In to Admin"}</span>
            </button>
          </form>

          <div
            style={{
              marginTop: "24px",
              paddingTop: "18px",
              borderTop: "1px solid var(--line)",
              fontSize: "12.5px",
              color: "var(--ink-3)",
              display: "flex",
              justifyContent: "space-between",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <span>Default dev login: inspirezest@2026</span>
            <Link href="/" style={{ color: "var(--ink-2)", fontWeight: 600 }}>
              &larr; Back to website
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Helpers for Mutations
  const updateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    const next = data.enquiries.map((e) => (e.id === id ? { ...e, status } : e));
    persistPatch({ enquiries: next }, `Lead marked as ${status}`);
  };

  const deleteEnquiry = (id: string) => {
    const next = data.enquiries.filter((e) => e.id !== id);
    persistPatch({ enquiries: next }, "Enquiry removed");
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjectDraft({
      title: "",
      location: "",
      sector: "",
      category: "Web & E-Commerce",
      image: "/images/ecom1.jpg",
      tags: ["Web Design"],
      summary: "",
      featured: false,
    });
    setProjectTagsText("Web Design, Custom Build");
  };

  const saveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectDraft.title.trim()) return;
    const tags = projectTagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const slug = projectDraft.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (editingProjectId) {
      const next = data.projects.map((p) =>
        p.id === editingProjectId ? { ...p, ...projectDraft, tags, slug } : p
      );
      persistPatch({ projects: next }, "Project updated");
    } else {
      const created: ProjectItem = {
        ...projectDraft,
        tags,
        id: `${slug}-${Date.now().toString(36)}`,
        slug,
      };
      persistPatch({ projects: [created, ...data.projects] }, "Project added");
    }
    resetProjectForm();
  };

  const startEditProject = (p: ProjectItem) => {
    setEditingProjectId(p.id);
    setProjectDraft({
      title: p.title,
      location: p.location,
      sector: p.sector,
      category: p.category,
      image: p.image,
      tags: p.tags,
      summary: p.summary,
      featured: p.featured,
    });
    setProjectTagsText(p.tags.join(", "));
  };

  const deleteProject = (id: string) => {
    persistPatch(
      { projects: data.projects.filter((p) => p.id !== id) },
      "Project deleted"
    );
  };

  const resetPostForm = () => {
    setEditingPostSlug(null);
    setPostTitle("");
    setPostTag("Web Engineering");
    setPostImage("/images/ecom1.jpg");
    setPostReadTime("4 min");
    setPostAuthor("InspireZest Editorial");
    setPostExcerpt("");
    setPostHeading("");
    setPostBody("");
    setPostBullets("");
  };

  const savePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postExcerpt.trim()) return;

    const slug =
      editingPostSlug ||
      postTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const bodyParas = postBody
      .split("\n\n")
      .map((p) => p.trim())
      .filter(Boolean);
    const bullets = postBullets
      .split("\n")
      .map((b) => b.trim())
      .filter(Boolean);

    const newPost: BlogPost = {
      slug,
      tag: postTag,
      title: postTitle.trim(),
      excerpt: postExcerpt.trim(),
      date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      readTime: postReadTime.trim() || "4 min",
      author: postAuthor.trim() || "InspireZest Editorial",
      image: postImage.trim() || "/images/ecom1.jpg",
      sections: [
        {
          heading: postHeading.trim() || "Key Insights",
          body: bodyParas.length ? bodyParas : [postExcerpt.trim()],
          ...(bullets.length ? { bullets } : {}),
        },
      ],
    };

    if (editingPostSlug) {
      const next = data.posts.map((p) => (p.slug === editingPostSlug ? { ...p, ...newPost } : p));
      persistPatch({ posts: next }, "Article updated");
    } else {
      persistPatch({ posts: [newPost, ...data.posts] }, "Article published");
    }
    resetPostForm();
  };

  const startEditPost = (post: BlogPost) => {
    setEditingPostSlug(post.slug);
    setPostTitle(post.title);
    setPostTag(post.tag);
    setPostImage(post.image);
    setPostReadTime(post.readTime);
    setPostAuthor(post.author);
    setPostExcerpt(post.excerpt);
    setPostHeading(post.sections[0]?.heading || "");
    setPostBody(post.sections.map((s) => s.body.join("\n\n")).join("\n\n"));
    setPostBullets((post.sections[0]?.bullets || []).join("\n"));
  };

  const deletePost = (slug: string) => {
    persistPatch({ posts: data.posts.filter((p) => p.slug !== slug) }, "Article deleted");
  };

  const saveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqDraft.q.trim() || !faqDraft.a.trim()) return;
    if (editingFaqIdx !== null) {
      const next = data.faqs.map((f, i) => (i === editingFaqIdx ? faqDraft : f));
      persistPatch({ faqs: next }, "FAQ updated");
    } else {
      persistPatch({ faqs: [faqDraft, ...data.faqs] }, "FAQ added");
    }
    setEditingFaqIdx(null);
    setFaqDraft({ category: "Pricing & Timelines", q: "", a: "" });
  };

  const deleteFaq = (idx: number) => {
    persistPatch({ faqs: data.faqs.filter((_, i) => i !== idx) }, "FAQ deleted");
  };

  const addTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialDraft.name.trim() || !testimonialDraft.quote.trim()) return;
    persistPatch(
      { testimonials: [testimonialDraft, ...data.testimonials] },
      "Testimonial added"
    );
    setTestimonialDraft({ name: "", role: "", quote: "" });
  };

  const deleteTestimonial = (idx: number) => {
    persistPatch(
      { testimonials: data.testimonials.filter((_, i) => i !== idx) },
      "Testimonial removed"
    );
  };

  const newLeadsCount = data.enquiries.filter((e) => e.status === "New").length;
  const filteredEnquiries = data.enquiries.filter((item) => {
    const matchesStatus = enquiryFilter === "All" || item.status === enquiryFilter;
    const q = enquirySearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      `${item.fname} ${item.lname}`.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.service.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const navItems: { id: Tab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard size={16} /> },
    { id: "enquiries", label: "Enquiries", icon: <Inbox size={16} />, badge: newLeadsCount },
    { id: "portfolio", label: "Portfolio", icon: <Briefcase size={16} />, badge: data.projects.length },
    { id: "blog", label: "Blog", icon: <FileText size={16} />, badge: data.posts.length },
    { id: "faqs", label: "FAQs", icon: <HelpCircle size={16} />, badge: data.faqs.length },
    { id: "background", label: "Background", icon: <Sparkles size={16} /> },
    { id: "settings", label: "Settings", icon: <Settings size={16} /> },
  ];

  return (
    <section className="sec admin-shell">
      <div className="wrap">
        {/* Top Admin Header */}
        <div className="admin-topbar g-panel glass">
          <div>
            <span className="eyebrow" style={{ marginBottom: "8px" }}>
              InspireZest Admin Portal
            </span>
            <h1 style={{ fontSize: "clamp(24px, 2.8vw, 36px)", fontWeight: 700, letterSpacing: "-0.035em" }}>
              Control Center
            </h1>
            <p style={{ color: "var(--ink-3)", fontSize: "13.5px", marginTop: "4px" }}>
              Signed in as {adminEmail}
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            {toast && (
              <span
                className="glass"
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Check size={14} />
                {toast}
              </span>
            )}
            <ThemeToggle />
            <Link href="/" target="_blank" className="btn btn-glass glass btn-sm">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                Live Site <ExternalLink size={13} />
              </span>
            </Link>
            <button type="button" onClick={handleLogout} className="btn btn-solid btn-sm">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <LogOut size={13} /> Sign Out
              </span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs-wrap">
          <div className="seg glass">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={tab === item.id ? "on" : ""}
                onClick={() => setTab(item.id)}
                style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                {item.icon}
                <span>{item.label}</span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span
                    style={{
                      fontSize: "11px",
                      padding: "2px 7px",
                      borderRadius: "999px",
                      background: tab === item.id ? "rgba(128,128,128,0.22)" : "var(--surface-badge)",
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div style={{ display: "grid", gap: "24px" }}>
            <div className="g-grid-4">
              <div className="g-card glass">
                <span className="meta">Total Enquiries</span>
                <span className="stat-num" style={{ marginTop: "12px" }}>
                  {data.enquiries.length}
                </span>
                <p style={{ fontSize: "14px" }}>{newLeadsCount} waiting for response</p>
              </div>
              <div className="g-card glass">
                <span className="meta">Portfolio Projects</span>
                <span className="stat-num" style={{ marginTop: "12px" }}>
                  {data.projects.length}
                </span>
                <p style={{ fontSize: "14px" }}>Live on /work &amp; homepage</p>
              </div>
              <div className="g-card glass">
                <span className="meta">Blog Articles</span>
                <span className="stat-num" style={{ marginTop: "12px" }}>
                  {data.posts.length}
                </span>
                <p style={{ fontSize: "14px" }}>Published on /blog</p>
              </div>
              <div className="g-card glass">
                <span className="meta">Active FAQs</span>
                <span className="stat-num" style={{ marginTop: "12px" }}>
                  {data.faqs.length}
                </span>
                <p style={{ fontSize: "14px" }}>Searchable on /faq</p>
              </div>
            </div>

            <div className="g-panel glass">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <h2 style={{ fontSize: "22px", fontWeight: 600 }}>Recent Enquiries</h2>
                <button
                  type="button"
                  className="btn btn-glass glass btn-sm"
                  onClick={() => setTab("enquiries")}
                >
                  <span>Open Inbox &rarr;</span>
                </button>
              </div>

              <div style={{ display: "grid", gap: "12px" }}>
                {data.enquiries.slice(0, 4).map((enq) => (
                  <div key={enq.id} className="admin-list-row">
                    <div>
                      <b style={{ fontSize: "15.5px" }}>
                        {enq.fname} {enq.lname}
                      </b>
                      <span style={{ color: "var(--ink-3)", fontSize: "13px", marginLeft: "10px" }}>
                        {enq.service}
                      </span>
                      <p style={{ color: "var(--ink-2)", fontSize: "14px", marginTop: "4px" }}>
                        {enq.message || enq.email}
                      </p>
                    </div>
                    <span className="pill">{enq.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ENQUIRIES */}
        {tab === "enquiries" && (
          <div style={{ display: "grid", gap: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "14px", flexWrap: "wrap" }}>
              <input
                type="search"
                className="g-input"
                style={{ maxWidth: "360px" }}
                placeholder="Search leads by name, email, service..."
                value={enquirySearch}
                onChange={(e) => setEnquirySearch(e.target.value)}
              />
              <div className="seg glass">
                {(["All", "New", "In Progress", "Converted", "Archived"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={enquiryFilter === st ? "on" : ""}
                    onClick={() => setEnquiryFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="g-panel glass" style={{ textAlign: "center" }}>
                <p style={{ color: "var(--ink-2)" }}>No enquiries match this filter.</p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "14px" }}>
                {filteredEnquiries.map((enq: EnquiryItem) => (
                  <div key={enq.id} className="g-panel glass" style={{ padding: "24px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "16px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div>
                        <span className="meta">
                          {enq.service} · {new Date(enq.createdAt).toLocaleDateString()}
                        </span>
                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginTop: "6px" }}>
                          {enq.fname} {enq.lname}
                        </h3>
                        <p style={{ color: "var(--ink-2)", fontSize: "14px", marginTop: "4px" }}>
                          {enq.email} {enq.phone ? `· ${enq.phone}` : ""}
                        </p>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                        <select
                          className="g-select"
                          style={{ width: "auto", padding: "9px 36px 9px 14px", fontSize: "13.5px" }}
                          value={enq.status}
                          disabled={saving}
                          onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)}
                        >
                          <option value="New">New</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Converted">Converted</option>
                          <option value="Archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          className="round glass"
                          aria-label="Delete enquiry"
                          onClick={() => deleteEnquiry(enq.id)}
                          style={{ width: "38px", height: "38px" }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>

                    {enq.message && (
                      <p
                        style={{
                          marginTop: "14px",
                          padding: "14px 16px",
                          borderRadius: "14px",
                          background: "var(--surface-subtle)",
                          border: "1px solid var(--line)",
                          fontSize: "15px",
                          color: "var(--ink)",
                        }}
                      >
                        {enq.message}
                      </p>
                    )}

                    <div style={{ display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" }}>
                      <a href={`mailto:${enq.email}`} className="btn btn-glass glass btn-sm">
                        <span>Email Reply</span>
                      </a>
                      {enq.phone && (
                        <a
                          href={`https://wa.me/${enq.phone.replace(/[^\d+]/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-solid btn-sm"
                        >
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PORTFOLIO */}
        {tab === "portfolio" && (
          <div className="contact-layout">
            <div className="g-panel glass">
              <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "18px" }}>
                {editingProjectId ? "Edit Project" : "Add Portfolio Project"}
              </h2>
              <form className="g-form" onSubmit={saveProject}>
                <div>
                  <label className="g-label">Project Title *</label>
                  <input
                    className="g-input"
                    required
                    placeholder="e.g. Winskart"
                    value={projectDraft.title}
                    onChange={(e) => setProjectDraft({ ...projectDraft, title: e.target.value })}
                  />
                </div>
                <div className="g-grid-2">
                  <div>
                    <label className="g-label">Location / Subtitle</label>
                    <input
                      className="g-input"
                      placeholder="e.g. E-Commerce · Kerala"
                      value={projectDraft.location}
                      onChange={(e) => setProjectDraft({ ...projectDraft, location: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="g-label">Sector</label>
                    <input
                      className="g-input"
                      placeholder="e.g. Online Retail"
                      value={projectDraft.sector}
                      onChange={(e) => setProjectDraft({ ...projectDraft, sector: e.target.value })}
                    />
                  </div>
                </div>
                <div className="g-grid-2">
                  <div>
                    <label className="g-label">Category</label>
                    <select
                      className="g-select"
                      value={projectDraft.category}
                      onChange={(e) =>
                        setProjectDraft({
                          ...projectDraft,
                          category: e.target.value as ProjectItem["category"],
                        })
                      }
                    >
                      {PROJECT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="g-label">Image Asset</label>
                    <select
                      className="g-select"
                      value={projectDraft.image}
                      onChange={(e) => setProjectDraft({ ...projectDraft, image: e.target.value })}
                    >
                      {IMAGE_PRESETS.map((img) => (
                        <option key={img} value={img}>
                          {img.replace("/images/", "")}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="g-label">Tags (comma separated)</label>
                  <input
                    className="g-input"
                    value={projectTagsText}
                    onChange={(e) => setProjectTagsText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="g-label">Summary</label>
                  <textarea
                    className="g-textarea"
                    style={{ minHeight: "90px" }}
                    value={projectDraft.summary}
                    onChange={(e) => setProjectDraft({ ...projectDraft, summary: e.target.value })}
                  />
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button type="submit" className="btn btn-solid btn-sm" disabled={saving}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <Plus size={14} /> {editingProjectId ? "Update Project" : "Add Project"}
                    </span>
                  </button>
                  {editingProjectId && (
                    <button type="button" className="btn btn-glass glass btn-sm" onClick={resetProjectForm}>
                      <span>Cancel</span>
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {data.projects.map((p) => (
                <div key={p.id} className="g-panel glass admin-item-card">
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{
                      width: "76px",
                      height: "54px",
                      objectFit: "cover",
                      borderRadius: "10px",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: "15.5px", display: "block" }}>{p.title}</b>
                    <span style={{ fontSize: "12.5px", color: "var(--ink-3)" }}>
                      {p.category} · {p.sector}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      type="button"
                      className="round glass"
                      style={{ width: "36px", height: "36px" }}
                      aria-label="Edit project"
                      onClick={() => startEditProject(p)}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className="round glass"
                      style={{ width: "36px", height: "36px" }}
                      aria-label="Delete project"
                      onClick={() => deleteProject(p.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: BLOG */}
        {tab === "blog" && (
          <div className="contact-layout">
            <div className="g-panel glass">
              <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "18px" }}>
                {editingPostSlug ? "Edit Article" : "Publish New Article"}
              </h2>
              <form className="g-form" onSubmit={savePost}>
                <div>
                  <label className="g-label">Article Title *</label>
                  <input
                    className="g-input"
                    required
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                  />
                </div>
                <div className="g-grid-2">
                  <div>
                    <label className="g-label">Category Tag</label>
                    <select
                      className="g-select"
                      value={postTag}
                      onChange={(e) => setPostTag(e.target.value as BlogPost["tag"])}
                    >
                      {BLOG_TAGS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="g-label">Cover Image</label>
                    <select
                      className="g-select"
                      value={postImage}
                      onChange={(e) => setPostImage(e.target.value)}
                    >
                      {IMAGE_PRESETS.map((img) => (
                        <option key={img} value={img}>
                          {img.replace("/images/", "")}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="g-grid-2">
                  <div>
                    <label className="g-label">Author</label>
                    <input
                      className="g-input"
                      value={postAuthor}
                      onChange={(e) => setPostAuthor(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="g-label">Read Time</label>
                    <input
                      className="g-input"
                      value={postReadTime}
                      onChange={(e) => setPostReadTime(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="g-label">Excerpt *</label>
                  <textarea
                    className="g-textarea"
                    style={{ minHeight: "80px" }}
                    required
                    value={postExcerpt}
                    onChange={(e) => setPostExcerpt(e.target.value)}
                  />
                </div>
                <div>
                  <label className="g-label">Section Heading</label>
                  <input
                    className="g-input"
                    placeholder="Main article section heading"
                    value={postHeading}
                    onChange={(e) => setPostHeading(e.target.value)}
                  />
                </div>
                <div>
                  <label className="g-label">Article Paragraphs (blank line between paragraphs)</label>
                  <textarea
                    className="g-textarea"
                    value={postBody}
                    onChange={(e) => setPostBody(e.target.value)}
                  />
                </div>
                <div>
                  <label className="g-label">Key Bullet Points (one per line)</label>
                  <textarea
                    className="g-textarea"
                    style={{ minHeight: "80px" }}
                    value={postBullets}
                    onChange={(e) => setPostBullets(e.target.value)}
                  />
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button type="submit" className="btn btn-solid btn-sm" disabled={saving}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <Plus size={14} /> {editingPostSlug ? "Update Article" : "Publish Article"}
                    </span>
                  </button>
                  {editingPostSlug && (
                    <button type="button" className="btn btn-glass glass btn-sm" onClick={resetPostForm}>
                      <span>Cancel</span>
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {data.posts.map((post) => (
                <div key={post.slug} className="g-panel glass admin-item-card">
                  <img
                    src={post.image}
                    alt={post.title}
                    style={{
                      width: "76px",
                      height: "54px",
                      objectFit: "cover",
                      borderRadius: "10px",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: "15px", display: "block" }}>{post.title}</b>
                    <span style={{ fontSize: "12.5px", color: "var(--ink-3)" }}>
                      {post.tag} · {post.readTime}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      type="button"
                      className="round glass"
                      style={{ width: "36px", height: "36px" }}
                      aria-label="Edit article"
                      onClick={() => startEditPost(post)}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className="round glass"
                      style={{ width: "36px", height: "36px" }}
                      aria-label="Delete article"
                      onClick={() => deletePost(post.slug)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: FAQS */}
        {tab === "faqs" && (
          <div className="contact-layout">
            <div className="g-panel glass">
              <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "18px" }}>
                {editingFaqIdx !== null ? "Edit FAQ" : "Add FAQ"}
              </h2>
              <form className="g-form" onSubmit={saveFaq}>
                <div>
                  <label className="g-label">Category</label>
                  <select
                    className="g-select"
                    value={faqDraft.category}
                    onChange={(e) =>
                      setFaqDraft({ ...faqDraft, category: e.target.value as FaqItem["category"] })
                    }
                  >
                    {FAQ_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="g-label">Question *</label>
                  <input
                    className="g-input"
                    required
                    value={faqDraft.q}
                    onChange={(e) => setFaqDraft({ ...faqDraft, q: e.target.value })}
                  />
                </div>
                <div>
                  <label className="g-label">Answer *</label>
                  <textarea
                    className="g-textarea"
                    required
                    value={faqDraft.a}
                    onChange={(e) => setFaqDraft({ ...faqDraft, a: e.target.value })}
                  />
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button type="submit" className="btn btn-solid btn-sm" disabled={saving}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <Plus size={14} /> {editingFaqIdx !== null ? "Update FAQ" : "Add FAQ"}
                    </span>
                  </button>
                  {editingFaqIdx !== null && (
                    <button
                      type="button"
                      className="btn btn-glass glass btn-sm"
                      onClick={() => {
                        setEditingFaqIdx(null);
                        setFaqDraft({ category: "Pricing & Timelines", q: "", a: "" });
                      }}
                    >
                      <span>Cancel</span>
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {data.faqs.map((faq, idx) => (
                <div key={faq.q + idx} className="g-panel glass" style={{ padding: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                    <div>
                      <span className="meta" style={{ fontSize: "10.5px" }}>
                        {faq.category}
                      </span>
                      <b style={{ display: "block", fontSize: "15.5px", marginTop: "4px" }}>
                        {faq.q}
                      </b>
                      <p style={{ color: "var(--ink-2)", fontSize: "14px", marginTop: "8px" }}>
                        {faq.a}
                      </p>
                    </div>
                    <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                      <button
                        type="button"
                        className="round glass"
                        style={{ width: "34px", height: "34px" }}
                        aria-label="Edit FAQ"
                        onClick={() => {
                          setEditingFaqIdx(idx);
                          setFaqDraft(faq);
                        }}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        className="round glass"
                        style={{ width: "34px", height: "34px" }}
                        aria-label="Delete FAQ"
                        onClick={() => deleteFaq(idx)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: GALAXY BACKGROUND */}
        {tab === "background" && (
          <AdminGalaxyPanel
            value={data.galaxy}
            saving={saving}
            onSave={(next: GalaxyConfig) =>
              persistPatch({ galaxy: next }, "Galaxy background settings saved")
            }
          />
        )}

        {/* TAB 7: SETTINGS & TESTIMONIALS */}
        {tab === "settings" && (
          <div className="contact-layout">
            <div className="g-panel glass">
              <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "18px" }}>
                Company Settings
              </h2>
              <form
                className="g-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  persistPatch({ settings: data.settings }, "Site settings saved");
                }}
              >
                <div>
                  <label className="g-label">Official Email</label>
                  <input
                    className="g-input"
                    value={data.settings.email}
                    onChange={(e) =>
                      setData({ ...data, settings: { ...data.settings, email: e.target.value } })
                    }
                  />
                </div>
                <div>
                  <label className="g-label">WhatsApp Link</label>
                  <input
                    className="g-input"
                    value={data.settings.whatsappUrl}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: { ...data.settings, whatsappUrl: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="g-label">India HQ Address</label>
                  <input
                    className="g-input"
                    value={data.settings.indiaAddress}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: { ...data.settings, indiaAddress: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="g-label">UAE Branch Address</label>
                  <input
                    className="g-input"
                    value={data.settings.uaeAddress}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: { ...data.settings, uaeAddress: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="g-label">Hero Sub-Tagline</label>
                  <textarea
                    className="g-textarea"
                    style={{ minHeight: "90px" }}
                    value={data.settings.subTagline}
                    onChange={(e) =>
                      setData({
                        ...data,
                        settings: { ...data.settings, subTagline: e.target.value },
                      })
                    }
                  />
                </div>
                <button type="submit" className="btn btn-solid btn-sm" disabled={saving}>
                  <span>Save Settings</span>
                </button>
              </form>
            </div>

            <div style={{ display: "grid", gap: "18px" }}>
              <div className="g-panel glass">
                <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px" }}>
                  Add Client Testimonial
                </h2>
                <form className="g-form" onSubmit={addTestimonial}>
                  <div className="g-grid-2">
                    <div>
                      <label className="g-label">Client Name *</label>
                      <input
                        className="g-input"
                        required
                        value={testimonialDraft.name}
                        onChange={(e) =>
                          setTestimonialDraft({ ...testimonialDraft, name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="g-label">Role / Project</label>
                      <input
                        className="g-input"
                        value={testimonialDraft.role}
                        onChange={(e) =>
                          setTestimonialDraft({ ...testimonialDraft, role: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className="g-label">Quote *</label>
                    <textarea
                      className="g-textarea"
                      style={{ minHeight: "85px" }}
                      required
                      value={testimonialDraft.quote}
                      onChange={(e) =>
                        setTestimonialDraft({ ...testimonialDraft, quote: e.target.value })
                      }
                    />
                  </div>
                  <button type="submit" className="btn btn-solid btn-sm" disabled={saving}>
                    <span>Add Review</span>
                  </button>
                </form>
              </div>

              {data.testimonials.map((t, idx) => (
                <div key={t.name + idx} className="g-panel glass" style={{ padding: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                    <div>
                      <b>{t.name}</b>
                      <span style={{ color: "var(--ink-3)", fontSize: "13px", marginLeft: "8px" }}>
                        {t.role}
                      </span>
                      <p style={{ color: "var(--ink-2)", fontSize: "14px", marginTop: "8px" }}>
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      className="round glass"
                      style={{ width: "34px", height: "34px", flexShrink: 0 }}
                      aria-label="Delete testimonial"
                      onClick={() => deleteTestimonial(idx)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
