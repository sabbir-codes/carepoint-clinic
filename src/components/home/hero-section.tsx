import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CalendarCheckIcon, Clock3Icon } from "lucide-react";

import { HeroVisual } from "@/components/home/hero-visual";
import { PageContainer } from "@/components/layout/page-container";
import { buttonVariants } from "@/components/ui/button";
import { getDepartments } from "@/data/departments";
import { getDoctors } from "@/data/doctors";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const doctors = getDoctors();
  const departmentCount = getDepartments().length;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Soft mint panel behind the visual */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-[42%] rounded-bl-[5rem] bg-brand-mint lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-brand-mint/70 via-brand-mint/25 to-white lg:hidden"
      />

      <PageContainer className="relative grid items-center gap-14 pt-12 pb-20 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pt-20 lg:pb-28 xl:gap-16">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-teal/20 bg-white px-3 py-1.5 text-xs font-semibold text-brand-teal-strong shadow-xs">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-brand-teal opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-teal" />
            </span>
            Accepting new patients this week
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[2.6rem] leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-[4rem] xl:text-[4.5rem]"
          >
            Expert care for{" "}
            <span className="relative whitespace-nowrap text-brand-teal-strong">
              every stage
              <svg
                aria-hidden="true"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-3 w-full text-brand-teal/40"
              >
                <path
                  d="M2 12 C 70 3, 150 2, 298 9"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>{" "}
            of life, all under one roof.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            From your child&apos;s first check-up to specialist heart and
            neurology care, our team coordinates everything in one place, with
            same-week appointments.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={siteConfig.cta.href}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-xl px-6 text-base shadow-md hover:shadow-lg"
              )}
            >
              <CalendarCheckIcon aria-hidden="true" />
              Book an Appointment
            </Link>
            <Link
              href="/doctors"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "group/cta h-12 rounded-xl bg-white px-6 text-base"
              )}
            >
              Explore Our Doctors
              <ArrowRightIcon
                aria-hidden="true"
                className="transition-transform group-hover/cta:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex flex-col gap-5 border-t border-brand-navy/10 pt-7 sm:flex-row sm:items-center sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3" aria-hidden="true">
                {doctors.slice(0, 4).map((doctor) => (
                  <span
                    key={doctor.slug}
                    className="relative size-10 overflow-hidden rounded-full bg-brand-mint ring-2 ring-white"
                  >
                    <Image
                      src={doctor.image.src}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                ))}
              </div>
              <p className="text-sm leading-snug">
                <span className="block font-semibold text-brand-navy">
                  {doctors.length} experienced specialists
                </span>
                <span className="text-muted-foreground">
                  across {departmentCount} departments
                </span>
              </p>
            </div>
            <div className="hidden h-10 w-px bg-brand-navy/10 sm:block" aria-hidden="true" />
            <p className="flex items-center gap-3 text-sm leading-snug">
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center rounded-full bg-white text-brand-teal-strong ring-1 ring-brand-teal/20"
              >
                <Clock3Icon className="size-5" />
              </span>
              <span>
                <span className="block font-semibold text-brand-navy">
                  Open 6 days a week
                </span>
                <span className="text-muted-foreground">Evenings until 8 PM</span>
              </span>
            </p>
          </div>
        </div>

        <HeroVisual />
      </PageContainer>
    </section>
  );
}
