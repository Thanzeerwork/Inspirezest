"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY } from "@/data/inspirezest";
import { MessageCircle, Phone, X } from "lucide-react";

export default function FloatingDock() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="dock glass">
      {open && (
        <div className="dock-pop glass">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div className="dock-who">
              <b>InspireZest Advisory</b>
              <span>Kollam, Kerala & Abu Dhabi, UAE</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "none",
                borderRadius: "50%",
                width: "28px",
                height: "28px",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <X size={14} />
            </button>
          </div>
          <p style={{ color: "var(--ink-2)", fontSize: "14.5px", lineHeight: 1.5, marginBottom: "14px" }}>
            Need a high-converting website, custom software, or AI integration? Connect directly with our directors.
          </p>
          <div style={{ display: "grid", gap: "8px" }}>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid btn-sm"
              style={{ width: "100%" }}
            >
              <span>Message on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="btn btn-glass glass btn-sm"
              style={{ width: "100%" }}
              onClick={() => setOpen(false)}
            >
              <span>Request Project Quote</span>
            </Link>
          </div>
        </div>
      )}

      <button type="button" className="dock-chat" onClick={() => setOpen((o) => !o)}>
        <span className="live" />
        <span>Chat with us</span>
      </button>

      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="dock-icon"
        aria-label="WhatsApp InspireZest"
      >
        <MessageCircle size={18} />
      </a>

      <a
        href={`tel:${COMPANY.phones[0].replace(/\s+/g, "")}`}
        className="dock-icon"
        aria-label="Call InspireZest"
      >
        <Phone size={18} />
      </a>
    </div>
  );
}
