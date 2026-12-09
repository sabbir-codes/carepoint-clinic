import {
  AwardIcon,
  CalendarClockIcon,
  LayoutGridIcon,
  UsersRoundIcon,
  type LucideIcon,
} from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { getDepartments } from "@/data/departments";
import { getDoctors } from "@/data/doctors";

type Stat = { icon: LucideIcon; value: string; label: string };

/** Key figures, derived from the demo data so they stay consistent. */
export function StatsBand() {
  const doctors = getDoctors();
  const totalYears = doctors.reduce((sum, d) => sum + d.experienceYears, 0);
  const roundedYears = Math.floor(totalYears / 10) * 10;

  const stats: Stat[] = [
    { icon: UsersRoundIcon, value: `${doctors.length}`, label: "Experienced specialists" },
    { icon: LayoutGridIcon, value: `${getDepartments().length}`, label: "Medical departments" },
    { icon: AwardIcon, value: `${roundedYears}+`, label: "Years combined experience" },
    { icon: CalendarClockIcon, value: "6 days", label: "Open every week" },
  ];

  return (
    <section aria-label="CarePoint at a glance" className="relative">
      <PageContainer>
        <ScrollReveal>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border shadow-md lg:grid-cols-4">
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="flex flex-col gap-3 bg-white p-5 sm:flex-row sm:items-center sm:gap-4 sm:p-6 xl:p-7"
              >
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-strong"
                >
                  <stat.icon className="size-5" />
                </span>
                <p className="flex flex-col">
                  <span className="font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </p>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </PageContainer>
    </section>
  );
}
