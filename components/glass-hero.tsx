"use client";

import { useEffect, useRef, useState } from "react";

export default function GlassHero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const reveal = revealRef.current;
    if (!container || !reveal) return;

    const setPosition = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      reveal.style.setProperty("--reveal-x", `${x}px`);
      reveal.style.setProperty("--reveal-y", `${y}px`);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setPosition(e.clientX, e.clientY);
      setHasInteracted(true);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      setPosition(touch.clientX, touch.clientY);
      setHasInteracted(true);
      e.preventDefault();
    };

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      setPosition(touch.clientX, touch.clientY);
      setHasInteracted(true);
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <main
      ref={containerRef}
      className="relative h-[100dvh] w-full overflow-hidden isolate touch-none"
      style={{ minWidth: 320 }}
    >
      {/* 1. base portrait */}
      <div className="portrait-layer layer-base" aria-hidden="true" />

      {/* 2. reveal portrait, masked to a soft circle following the cursor / touch */}
      <div
        ref={revealRef}
        className={`portrait-layer layer-reveal ${hasInteracted ? "" : "is-idle"}`}
        aria-hidden="true"
      />

      {/* 3. technical grid + large fine-line circle */}
      <div className="technical-grid" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.35]"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r="49.3"
          fill="none"
          stroke="#7896be"
          strokeWidth="0.15"
        />
      </svg>

      {/* 4. headline and copy */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
        <p className="font-mono text-[11px] tracking-[0.28em] text-[#3c5878]/80 sm:text-xs">
          PERSONAL&nbsp;PORTFOLIO&nbsp;—&nbsp;2026
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-[13vw] font-medium leading-[0.94] tracking-tight text-ink sm:text-[7vw] lg:text-[5.4vw]">
          What&rsquo;s underneath,
          <br />
          engineered&nbsp;to&nbsp;hold.
        </h1>
        <p className="mt-6 max-w-md text-balance font-display text-[15px] leading-relaxed text-[#25344a]/85 sm:text-base">
          Design and engineering work, built the way a body is: every layer
          load-bearing, structure visible if you look close enough.
        </p>
        <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="rounded-full bg-ink px-6 py-3 font-mono text-xs tracking-[0.08em] text-white transition-transform duration-300 ease-signature hover:-translate-y-0.5"
          >
            VIEW&nbsp;THE&nbsp;WORK
          </a>
          <a
            href="#contact"
            className="rounded-full border border-ink/25 bg-white/70 px-6 py-3 font-mono text-xs tracking-[0.08em] text-ink backdrop-blur-sm transition-transform duration-300 ease-signature hover:-translate-y-0.5"
          >
            GET&nbsp;IN&nbsp;TOUCH
          </a>
        </div>
      </div>

      {/* interaction hint */}
      <p
        className={`pointer-events-none absolute bottom-6 right-6 z-10 font-mono text-[10px] tracking-[0.24em] text-[#3c5878]/70 transition-opacity duration-700 ease-signature sm:right-10 ${
          hasInteracted ? "opacity-0" : "opacity-100"
        }`}
      >
        MOVE&nbsp;TO&nbsp;REVEAL
      </p>

      {/* 5. navigation */}
      <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8 lg:px-16">
        <a
          href="#top"
          className="font-mono text-xs tracking-[0.14em] text-ink"
        >
          YOUR&nbsp;NAME
        </a>
        <div className="flex items-center gap-6">
          <a
            href="#work"
            className="hidden font-mono text-xs tracking-[0.14em] text-ink/70 transition-colors duration-300 hover:text-ink sm:inline"
          >
            WORK
          </a>
          <a
            href="#about"
            className="hidden font-mono text-xs tracking-[0.14em] text-ink/70 transition-colors duration-300 hover:text-ink sm:inline"
          >
            ABOUT
          </a>
          <a
            href="#contact"
            className="rounded-full bg-white px-4 py-2 font-mono text-xs tracking-[0.1em] text-ink shadow-[0_1px_2px_rgba(11,13,16,0.08)] transition-transform duration-300 ease-signature hover:-translate-y-0.5"
          >
            CONTACT
          </a>
        </div>
      </nav>
    </main>
  );
}
