"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ProjectItem } from "@/data/inspirezest";

interface WorkRailProps {
  projects: ProjectItem[];
}

export default function WorkRail({ projects }: WorkRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const scrollByAmount = (dir: number) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.min(440, el.clientWidth * 0.72);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = railRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = railRef.current;
    if (!el || !dragState.current.active) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const onPointerUp = () => {
    dragState.current.active = false;
    setDragging(false);
  };

  return (
    <div className="rail-wrap">
      <div className="wrap">
        <div className="rail-controls">
          <button
            type="button"
            className="round glass"
            aria-label="Scroll work left"
            onClick={() => scrollByAmount(-1)}
          >
            <svg viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="round glass"
            aria-label="Scroll work right"
            onClick={() => scrollByAmount(1)}
          >
            <svg viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className={`rail ${dragging ? "dragging" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {projects.map((item) => (
          <Link key={item.id} href="/work" className="rail-card">
            <div className="rail-media">
              <img src={item.image} alt={item.title} draggable={false} />
              <span className="live-badge">Live</span>
            </div>
            <p className="meta">{item.location}</p>
            <h3>{item.title}</h3>
            <div className="pills">
              {item.tags.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="wrap mobile-only see-all-m">
        <Link href="/work" className="see-all">
          See all projects <span>&rarr;</span>
        </Link>
      </div>
    </div>
  );
}
