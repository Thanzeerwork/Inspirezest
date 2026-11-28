"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function LiquidEngine() {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // 1. Lenis smooth scrolling synced with GSAP
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    let scrollVel = 0;
    lenis.on("scroll", (e: { velocity?: number }) => {
      scrollVel = Math.min(Math.abs(e.velocity || 0) * 0.14, 10);
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // 2. Dual-layer custom cursor + ambient light + glass sheen
    let rafCursor = 0;
    let cx = -120;
    let cy = -120;
    let rx = -120;
    let ry = -120;
    let ringScale = 0.46;
    let targetScale = 0.46;
    let cursorVisible = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cx = e.clientX;
      cy = e.clientY;
      if (!cursorVisible) {
        rx = cx;
        ry = cy;
        cursorVisible = true;
      }

      if (cursorRef.current) cursorRef.current.classList.add("on");
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      if (lightRef.current) {
        lightRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }

      const targetEl = e.target as HTMLElement | null;
      const isMedia = !!targetEl?.closest(".stack-card, .rail-card, .post, .device, [data-cursor-media]");
      const isInteractive = !isMedia && !!targetEl?.closest("a, button, summary, input, select, textarea, label, [data-tilt], .row, .cell");

      if (cursorRef.current) {
        cursorRef.current.classList.toggle("media", isMedia);
        cursorRef.current.classList.toggle("link", isInteractive);
      }
      targetScale = isMedia ? 1 : isInteractive ? 0.72 : 0.46;

      // Update glass card sheen coordinates
      const glassEl = targetEl?.closest(".glass, .row") as HTMLElement | null;
      if (glassEl) {
        const rect = glassEl.getBoundingClientRect();
        glassEl.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        glassEl.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
    };

    const onPointerLeave = () => {
      cursorRef.current?.classList.remove("on");
    };

    if (isFinePointer && !prefersReduced) {
      document.documentElement.classList.add("has-pointer", "has-cursor");
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);

      const renderCursor = () => {
        rx += (cx - rx) * 0.16;
        ry += (cy - ry) * 0.16;
        ringScale += (targetScale - ringScale) * 0.16;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${ringScale})`;
        }
        rafCursor = requestAnimationFrame(renderCursor);
      };
      rafCursor = requestAnimationFrame(renderCursor);
    }

    // 3. GSAP Context for Scroll-Driven Animations
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        document.querySelectorAll("[data-scrub-words] .w").forEach((el) => {
          (el as HTMLElement).style.color = "#f5f5f7";
        });
        document.querySelectorAll(".g-underline").forEach((el) => el.classList.add("on"));
        return;
      }

      // Hero parallax & scroll cue fade
      const hero = document.querySelector("#hero");
      const heroMedia = document.querySelector("[data-hero-media]");
      const scrollCue = document.querySelector(".scroll-cue");
      if (hero && heroMedia) {
        gsap.to(heroMedia, {
          scale: 1.08,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (hero && scrollCue) {
        gsap.to(scrollCue, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "20% top",
            scrub: true,
          },
        });
      }

      // Built stage 3D perspective device reveal + inner shot scroll
      document.querySelectorAll("[data-built-stage]").forEach((stage) => {
        const device = stage.querySelector("[data-built-device]");
        if (device) {
          gsap.fromTo(
            device,
            { scale: 0.82, rotateX: 16, y: 60 },
            {
              scale: 1,
              rotateX: 0,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: stage,
                start: "top bottom",
                end: "center 55%",
                scrub: 0.6,
              },
            }
          );
        }

        const shot = stage.querySelector("[data-built-shot]") as HTMLElement | null;
        if (shot && shot.parentElement) {
          gsap.fromTo(
            shot,
            { y: 0 },
            {
              y: () => -Math.max(0, shot.offsetHeight - (shot.parentElement?.offsetHeight || 0)),
              ease: "none",
              scrollTrigger: {
                trigger: stage,
                start: "top 40%",
                end: "bottom 15%",
                scrub: 0.6,
              },
            }
          );
        }
      });

      // Word-by-word scroll scrub (theme-aware)
      const getScrubColor = () =>
        getComputedStyle(document.documentElement).getPropertyValue("--scrub-active").trim() || "#f5f5f7";

      document.querySelectorAll("[data-scrub-words]").forEach((container) => {
        const words = container.querySelectorAll(".w");
        if (words.length) {
          gsap.to(words, {
            color: getScrubColor,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: {
              trigger: container,
              start: "top 82%",
              end: "bottom 50%",
              scrub: 0.4,
            },
          });
        }
      });

      // Animated underline reveal
      document.querySelectorAll(".g-underline").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          onEnter: () => el.classList.add("on"),
        });
      });

      // Line-by-line masked reveal
      document.querySelectorAll(".reveal-lines").forEach((el) => {
        const lines = el.querySelectorAll(".line-in");
        if (lines.length) {
          gsap.fromTo(
            lines,
            { yPercent: 140 },
            {
              yPercent: 0,
              duration: 1.25,
              ease: "power4.out",
              stagger: 0.1,
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });

      // Fade up cards
      document.querySelectorAll(".fade-up").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Stacked sticky portfolio cards scale & dim
      const stackCards = Array.from(document.querySelectorAll("[data-stack-card]"));
      stackCards.forEach((card, idx) => {
        const nextCard = stackCards[idx + 1];
        if (!nextCard) return;
        const inner = card.querySelector(".stack-inner");
        const dim = card.querySelector(".stack-dim");
        if (inner) {
          gsap.to(inner, {
            scale: 0.92,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 20%",
              scrub: true,
            },
          });
        }
        if (dim) {
          gsap.to(dim, {
            opacity: 0.58,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 20%",
              scrub: true,
            },
          });
        }
      });

      // Sticky Process Steps Reel & Bar
      document.querySelectorAll("[data-steps]").forEach((section) => {
        const steps = Array.from(section.querySelectorAll("[data-step]"));
        const reel = section.querySelector("[data-step-reel]") as HTMLElement | null;
        const bar = section.querySelector("[data-step-bar]") as HTMLElement | null;
        const count = steps.length || 1;

        const setActive = (index: number) => {
          steps.forEach((s, i) => s.classList.toggle("is-active", i === index));
          if (reel) reel.style.transform = `translateY(${-(100 * index) / count}%)`;
          if (bar) bar.style.width = `${((index + 1) * 100) / count}%`;
        };

        steps.forEach((stepEl, i) => {
          ScrollTrigger.create({
            trigger: stepEl,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => {
              if (self.isActive) setActive(i);
            },
          });
        });

        setActive(0);
      });

      // Parallax drift photo in Bento
      document.querySelectorAll("[data-drift]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    // 4. Dual Opposing Marquee RAF
    const marqueeRows = Array.from(document.querySelectorAll(".marquee-row")).map((row) => ({
      track: row.querySelector(".marquee-track") as HTMLElement | null,
      dir: Number((row as HTMLElement).dataset.dir || -1),
      x: 0,
      halfWidth: 0,
    }));

    let rafMarquee = 0;
    if (marqueeRows.length && !prefersReduced) {
      const measure = () => {
        marqueeRows.forEach((m) => {
          if (m.track) {
            m.halfWidth = m.track.scrollWidth / 2;
            if (m.dir > 0 && m.x === 0) m.x = -m.halfWidth;
          }
        });
      };
      measure();
      window.addEventListener("resize", measure);

      const stepMarquee = () => {
        scrollVel *= 0.92;
        const speed = 0.65 + scrollVel;
        marqueeRows.forEach((m) => {
          if (!m.track || !m.halfWidth) return;
          m.x += m.dir * speed;
          if (m.dir < 0 && m.x <= -m.halfWidth) m.x += m.halfWidth;
          if (m.dir > 0 && m.x >= 0) m.x -= m.halfWidth;
          m.track.style.transform = `translate3d(${m.x}px, 0, 0)`;
        });
        rafMarquee = requestAnimationFrame(stepMarquee);
      };
      rafMarquee = requestAnimationFrame(stepMarquee);
    }

    // 5. 3D Tilt Cards ([data-tilt])
    const tiltCleanup: (() => void)[] = [];
    if (isFinePointer && !prefersReduced) {
      document.querySelectorAll("[data-tilt]").forEach((el) => {
        const htmlEl = el as HTMLElement;
        const onMove = (e: PointerEvent) => {
          const rect = htmlEl.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          htmlEl.style.transform = `perspective(1200px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
        };
        const onLeave = () => {
          htmlEl.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
        };
        htmlEl.addEventListener("pointermove", onMove);
        htmlEl.addEventListener("pointerleave", onLeave);
        tiltCleanup.push(() => {
          htmlEl.removeEventListener("pointermove", onMove);
          htmlEl.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    // 6. CTA Floating Refractive Lens
    let rafLens = 0;
    const ctaEl = document.querySelector(".cta") as HTMLElement | null;
    const lensEl = document.querySelector(".cta-lens") as HTMLElement | null;
    let lensCleanup = () => {};
    if (ctaEl && lensEl && !prefersReduced) {
      let lx = ctaEl.clientWidth * 0.72;
      let ly = ctaEl.clientHeight * 0.3;
      let tx: number | null = null;
      let ty: number | null = null;
      let angle = 0;

      const onCtaMove = (e: PointerEvent) => {
        const rect = ctaEl.getBoundingClientRect();
        tx = e.clientX - rect.left;
        ty = e.clientY - rect.top;
      };
      const onCtaLeave = () => {
        tx = null;
        ty = null;
      };

      if (isFinePointer) {
        ctaEl.addEventListener("pointermove", onCtaMove);
        ctaEl.addEventListener("pointerleave", onCtaLeave);
      }

      lensEl.classList.add("on");
      const animateLens = () => {
        angle += 0.008;
        const targetX = tx !== null ? tx : ctaEl.clientWidth * 0.5 + Math.cos(angle) * 220;
        const targetY = ty !== null ? ty : ctaEl.clientHeight * 0.45 + Math.sin(angle * 1.3) * 90;
        lx += (targetX - lx) * 0.06;
        ly += (targetY - ly) * 0.06;
        const half = lensEl.offsetWidth / 2;
        lensEl.style.transform = `translate3d(${lx - half}px, ${ly - half}px, 0)`;
        rafLens = requestAnimationFrame(animateLens);
      };
      rafLens = requestAnimationFrame(animateLens);

      lensCleanup = () => {
        ctaEl.removeEventListener("pointermove", onCtaMove);
        ctaEl.removeEventListener("pointerleave", onCtaLeave);
      };
    }

    // Sync scrub colors when user toggles Light/Dark theme
    const themeObserver = new MutationObserver(() => {
      ScrollTrigger.refresh();
      const activeColor =
        getComputedStyle(document.documentElement).getPropertyValue("--scrub-active").trim() || "#f5f5f7";
      const mutedColor =
        getComputedStyle(document.documentElement).getPropertyValue("--scrub-muted").trim() || "#f5f5f729";
      document.querySelectorAll("[data-scrub-words]").forEach((container) => {
        const rect = container.getBoundingClientRect();
        const isPast = rect.top < window.innerHeight * 0.65;
        container.querySelectorAll(".w").forEach((w) => {
          (w as HTMLElement).style.color = isPast ? activeColor : mutedColor;
        });
      });
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      themeObserver.disconnect();
      cancelAnimationFrame(rafCursor);
      cancelAnimationFrame(rafMarquee);
      cancelAnimationFrame(rafLens);
      tiltCleanup.forEach((fn) => fn());
      lensCleanup();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.documentElement.classList.remove("has-pointer", "has-cursor");
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [pathname]);

  return (
    <>
      <div className="field" aria-hidden="true">
        <div className="bloom b1" />
        <div className="bloom b2" />
        <div className="bloom b3" />
        <div className="grain" />
      </div>
      <div ref={lightRef} className="cursor-light" aria-hidden="true" />
      <div ref={cursorRef} className="cursor" aria-hidden="true">
        <div ref={dotRef} className="cursor-dot" />
        <div ref={ringRef} className="cursor-ring">
          <svg viewBox="0 0 24 24">
            <path d="M7 17L17 7M17 7H8M17 7V16" />
          </svg>
        </div>
      </div>
    </>
  );
}
