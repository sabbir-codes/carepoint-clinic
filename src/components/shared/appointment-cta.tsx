import Link from "next/link";
import { CalendarCheckIcon, PhoneIcon } from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type AppointmentCtaProps = {
  title?: string;
  description?: string;
  /** Booking link; defaults to the general appointment page. */
  href?: string;
  className?: string;
};

/** Full-width navy band prompting users to book or call. */
export function AppointmentCta({
  title = "Ready to book your visit?",
  description = "Choose a time that suits you, or call our care team and we'll help you find the right specialist.",
  href = siteConfig.cta.href,
  className,
}: AppointmentCtaProps) {
  const { phone } = siteConfig.contact;

  return (
    <section
      aria-labelledby="appointment-cta-title"
      className={cn("section-y", className)}
    >
      <PageContainer>
        <div className="flex flex-col gap-8 rounded-3xl bg-brand-navy px-6 py-10 text-white shadow-lg sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14 lg:py-12">
          <div className="max-w-xl space-y-3">
            <h2 id="appointment-cta-title" className="text-white">
              {title}
            </h2>
            <p className="text-white/80">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <Link
              href={href}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 bg-white px-5 text-brand-navy hover:bg-brand-mint"
              )}
            >
              <CalendarCheckIcon aria-hidden="true" />
              {siteConfig.cta.label}
            </Link>
            <a
              href={phone.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-white/30 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"
              )}
            >
              <PhoneIcon aria-hidden="true" />
              {phone.display}
            </a>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
