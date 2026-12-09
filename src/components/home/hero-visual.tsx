"use client";

import Image from "next/image";
import { m } from "motion/react";
import {
  BabyIcon,
  BrainIcon,
  CalendarCheckIcon,
  HeartPulseIcon,
  ShieldCheckIcon,
} from "lucide-react";

import heroDoctor from "@/assets/landing/hero-doctor.jpg";

const float = (delay: number) => ({
  animate: { y: [0, -6, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
});

/**
 * Hero photo with decorative frame and floating info cards.
 * The cards are illustrative (demo data) and hidden from assistive tech;
 * the same information is available in the hero copy.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[26rem] sm:max-w-md lg:mx-0 lg:ml-auto lg:max-w-[30rem]">
      {/* Decorative backdrop */}
      <div
        aria-hidden="true"
        className="absolute -top-6 -right-6 size-40 rounded-full border-[14px] border-brand-teal/15 sm:size-52"
      />
      <svg
        aria-hidden="true"
        className="absolute -bottom-8 -left-8 h-28 w-28 text-brand-teal/30"
        viewBox="0 0 112 112"
        fill="currentColor"
      >
        {Array.from({ length: 36 }, (_, i) => (
          <circle key={i} cx={8 + (i % 6) * 19} cy={8 + Math.floor(i / 6) * 19} r={2.5} />
        ))}
      </svg>

      {/* Photo */}
      <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] bg-brand-mint shadow-xl ring-1 ring-brand-navy/5">
        <Image
          src={heroDoctor}
          alt="Smiling doctor in a white coat with a stethoscope"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 30rem, (min-width: 640px) 28rem, 90vw"
          className="object-cover object-[50%_20%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-brand-navy/25 to-transparent"
        />
      </div>

      {/* Floating cards (decorative) */}
      <m.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-6 -left-3 sm:-left-10 lg:-left-14"
      >
        <m.div
          {...float(0)}
          className="flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-lg ring-1 ring-brand-navy/5 backdrop-blur"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand-teal text-white">
            <CalendarCheckIcon className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-xs text-muted-foreground">Next available</span>
            <span className="block text-sm font-semibold text-brand-navy">
              Tomorrow · 9:30 AM
            </span>
          </span>
        </m.div>
      </m.div>

      <m.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-8 -right-3 sm:-right-8 lg:-right-10"
      >
        <m.div
          {...float(1.5)}
          className="rounded-2xl bg-white/95 p-3.5 shadow-lg ring-1 ring-brand-navy/5 backdrop-blur"
        >
          <span className="flex -space-x-2">
            {[HeartPulseIcon, BabyIcon, BrainIcon].map((Icon, i) => (
              <span
                key={i}
                className="flex size-8 items-center justify-center rounded-full bg-brand-mint text-brand-teal-strong ring-2 ring-white"
              >
                <Icon className="size-4" />
              </span>
            ))}
          </span>
          <span className="mt-2 block text-sm font-semibold text-brand-navy">
            6 specialties
          </span>
          <span className="block text-xs text-muted-foreground">under one roof</span>
        </m.div>
      </m.div>

      <m.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-2 bottom-24 hidden sm:block lg:-right-6"
      >
        <span className="flex items-center gap-2 rounded-full bg-brand-navy px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
          <ShieldCheckIcon className="size-4 text-brand-teal" />
          Board-certified team
        </span>
      </m.div>
    </div>
  );
}
