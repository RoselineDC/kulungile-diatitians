"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Subtle fade/rise as content enters the viewport. Disabled for reduced motion. */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
      className={[
        className,
        "motion-safe:transition-all motion-safe:duration-700",
        inView
          ? "opacity-100 translate-y-0"
          : "motion-safe:translate-y-4 motion-safe:opacity-0",
      ].join(" ")}
    >
      {children}
    </div>
  );
}