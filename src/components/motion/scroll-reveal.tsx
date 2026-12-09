"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { m } from "motion/react";

type Phase = "static" | "hidden" | "shown";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait after entering the viewport (for simple staggering). */
  delay?: number;
  as?: "div" | "li";
};

const visible = { opacity: 1, y: 0 };
const hidden = { opacity: 0, y: 24 };

/**
 * Fades content up as it scrolls into view.
 *
 * Progressive enhancement: the server renders content fully visible. After
 * hydration, only elements still below the fold are hidden and later revealed,
 * so above-the-fold content never flashes and no-JS users see everything.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  as = "div",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          // Only hide content that starts below the viewport.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
            setPhase("hidden");
          }
          if (entry.isIntersecting) observer.disconnect();
          return;
        }
        if (entry.isIntersecting) {
          setPhase("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const Component = as === "li" ? m.li : m.div;

  return (
    <Component
      ref={ref}
      className={className}
      initial={false}
      animate={phase === "hidden" ? hidden : visible}
      transition={
        phase === "hidden"
          ? { duration: 0 }
          : { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }
      }
    >
      {children}
    </Component>
  );
}
