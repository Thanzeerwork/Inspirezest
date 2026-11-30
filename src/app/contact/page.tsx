"use client";

import React, { useState } from "react";
import RevealLines from "@/components/RevealLines";
import { COMPANY } from "@/data/inspirezest";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";

const SERVICE_OPTIONS = [
  "Web Development",
  "E-Commerce Development",
  "Mobile App Development",
  "Software Development",
  "ERP Development",
  "AI Integrations",
  "Digital Marketing & SEO",
  "Branding & Logo Design",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    service: "Web Development",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fname.trim() || !form.email.trim()) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const json = (await res.json()) as { error?: string };
        throw new Error(json.error || "Unable to submit enquiry.");
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Unable to submit enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="sec" style={{ paddingTop: "calc(var(--nav-h) + 12vh)" }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Contact InspireZest</span>
          <RevealLines
            lines={["Let’s build something", "remarkable together."]}
            className="display"
            as="h1"
          />
          <p className="lede">
            Please fill out the form below or reach out directly to our Kollam or Abu Dhabi office.
            Our team will get back to you promptly.
          </p>
        </div>

        <div className="contact-layout">
          {/* Liquid Glass Enquiry Form */}
          <div className="g-panel glass">
            {submitted ? (
              <div style={{ textAlign: "center", padding: "48px 16px" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "var(--surface-badge)",
                    display: "grid",
                    placeItems: "center",
                    margin: "0 auto 20px",
                  }}
                >
                  <CheckCircle2 size={30} />
                </div>
                <h2 style={{ fontSize: "28px", fontWeight: 600, marginBottom: "12px" }}>
                  Enquiry Received
                </h2>
                <p style={{ color: "var(--ink-2)", maxWidth: "400px", margin: "0 auto 28px" }}>
                  Thank you, {form.fname}. Our team will review your {form.service} brief and
                  contact you shortly at {form.email}.
                </p>
                <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                  <a
                    href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
                      `Hi InspireZest, I'm ${form.fname} ${form.lname}. Interested in ${form.service}: ${form.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-solid btn-sm"
                  >
                    <span>Send via WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-glass glass btn-sm"
                    onClick={() => setSubmitted(false)}
                  >
                    <span>Send Another Message</span>
                  </button>
                </div>
              </div>
            ) : (
              <form className="g-form" onSubmit={handleSubmit}>
                <div className="g-grid-2">
                  <div>
                    <label className="g-label" htmlFor="fname">
                      First Name *
                    </label>
                    <input
                      id="fname"
                      className="g-input"
                      type="text"
                      required
                      placeholder="First Name"
                      value={form.fname}
                      onChange={(e) => setForm({ ...form, fname: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="g-label" htmlFor="lname">
                      Last Name
                    </label>
                    <input
                      id="lname"
                      className="g-input"
                      type="text"
                      placeholder="Last Name"
                      value={form.lname}
                      onChange={(e) => setForm({ ...form, lname: e.target.value })}
                    />
                  </div>
                </div>

                <div className="g-grid-2">
                  <div>
                    <label className="g-label" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      className="g-input"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="g-label" htmlFor="phone">
                      Contact Number
                    </label>
                    <input
                      id="phone"
                      className="g-input"
                      type="tel"
                      placeholder="+91 90373 74266"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="g-label" htmlFor="service">
                    Service Required
                  </label>
                  <select
                    id="service"
                    className="g-select"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="g-label" htmlFor="message">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    className="g-textarea"
                    placeholder="Write your message, goals, or timeline here..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                {submitError && (
                  <p style={{ color: "#ff7b7b", fontSize: "14px", margin: 0 }}>{submitError}</p>
                )}

                <button type="submit" className="btn btn-solid" disabled={submitting} style={{ marginTop: "8px" }}>
                  <span>{submitting ? "Sending..." : "Submit Enquiry"}</span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact & Offices */}
          <div style={{ display: "grid", gap: "20px" }}>
            <div className="g-card glass">
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                <MapPin size={20} />
                <span className="meta">India Headquarters</span>
              </div>
              <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>Kollam, Kerala</h3>
              <p style={{ marginTop: 0 }}>{COMPANY.offices.india.address}</p>
            </div>

            <div className="g-card glass">
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                <MapPin size={20} />
                <span className="meta">UAE Branch</span>
              </div>
              <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>Abu Dhabi, UAE</h3>
              <p style={{ marginTop: 0 }}>{COMPANY.offices.uae.address}</p>
            </div>

            <div className="g-card glass">
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                <Phone size={20} />
                <span className="meta">Direct Lines</span>
              </div>
              <div style={{ display: "grid", gap: "8px", marginBottom: "18px" }}>
                {COMPANY.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph.replace(/\s+/g, "")}`}
                    style={{ fontSize: "20px", fontWeight: 600 }}
                  >
                    {ph}
                  </a>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--ink-2)" }}>
                <Mail size={16} />
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
