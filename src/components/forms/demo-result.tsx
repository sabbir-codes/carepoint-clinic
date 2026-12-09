"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { InfoIcon } from "lucide-react";
import { m } from "motion/react";

import { Button } from "@/components/ui/button";

type DemoResultProps = {
  title: string;
  description: ReactNode;
  resetLabel: string;
  onReset: () => void;
  children?: ReactNode;
};

/**
 * Shown after a demo form "submits". Moves focus to its heading so screen
 * reader and keyboard users hear the outcome immediately.
 */
export function DemoResult({
  title,
  description,
  resetLabel,
  onReset,
  children,
}: DemoResultProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-mint text-brand-teal-strong"
        >
          <InfoIcon className="size-5" />
        </span>
        <div className="space-y-2">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-xl outline-none sm:text-2xl"
          >
            {title}
          </h2>
          <div className="text-muted-foreground">{description}</div>
        </div>
      </div>
      {children}
      <Button variant="outline" size="lg" className="h-10" onClick={onReset}>
        {resetLabel}
      </Button>
    </m.div>
  );
}
