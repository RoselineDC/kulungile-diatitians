"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent, TouchEvent } from "react";
import { heroSlides } from "../../lib/hero-slides";
import CarouselControls from "./CarouselControls";
import HeroSlide from "./HeroSlide";
import SlideIndicators from "./SlideIndicators";

const AUTOPLAY_MS = 8000;
const SWIPE_DISTANCE = 50;

export default function HeroCarousel() {
  const total = heroSlides.length;
  const slidesId = useId();
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const paused = hovered || focused || touching;

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const previous = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);

  // Advance every eight seconds. The timer restarts whenever the slide changes.
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(next, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [paused, current, next]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      previous();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
    setTouching(true);
  };

  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    setTouching(false);
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) next();
      else previous();
    }
  };

  const onPointerEnter = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") setHovered(true);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Kulungile Dietitians highlights"
      className="relative overflow-hidden bg-paper"
      onKeyDown={onKeyDown}
      onPointerEnter={onPointerEnter}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => setTouching(false)}
    >
      <h1 className="sr-only">Kulungile Dietitians</h1>

      <div
        id={slidesId}
        aria-live={paused ? "polite" : "off"}
        className="grid touch-pan-y lg:min-h-[clamp(620px,calc(100svh_-_5rem),880px)]"
      >
        {heroSlides.map((slide, i) => {
          // Slides further along the loop wait on the right, the others on the left
          const offset = (i - current + total) % total;
          return (
            <HeroSlide
              key={slide.title}
              slide={slide}
              index={i}
              total={total}
              active={i === current}
              enterFrom={offset <= total / 2 ? "right" : "left"}
            />
          );
        })}
      </div>

      {/* Below the copy on small screens, pinned to the bottom of the copy column on large screens */}
      <div className="flex items-center justify-between gap-4 px-5 pb-8 sm:px-10 lg:absolute lg:bottom-0 lg:left-0 lg:w-[44%] lg:pb-10 lg:pl-14 lg:pr-10 xl:pl-24">
        <SlideIndicators titles={heroSlides.map((s) => s.title)} current={current} onSelect={setCurrent} />
        <CarouselControls onPrevious={previous} onNext={next} controls={slidesId} />
      </div>
    </section>
  );
}
