"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";

import { useHydrated } from "@/components/motion/use-hydrated";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Subtle fade-up on mount. Server-rendered content is never hidden: on the
 * initial page load the element renders in its final state, and the
 * animation only plays for client-side navigations.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const hydrated = useHydrated();

  return (
    <m.div
      className={className}
      initial={hydrated ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </m.div>
  );
}
