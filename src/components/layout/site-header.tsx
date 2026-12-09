import Link from "next/link";
import { CalendarCheckIcon, PhoneIcon } from "lucide-react";

import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { PageContainer } from "@/components/layout/page-container";
import { SiteLogo } from "@/components/layout/site-logo";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { mainNav, cta, contact } = siteConfig;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/80">
      <PageContainer className="flex h-16 items-center justify-between gap-4 lg:h-18">
        <SiteLogo />

        <DesktopNav items={mainNav} className="hidden lg:block" />

        <div className="flex items-center gap-2">
          <a
            href={contact.phone.href}
            className="hidden items-center gap-2 rounded-md px-2 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground xl:inline-flex"
          >
            <PhoneIcon className="size-4 text-brand-teal" aria-hidden="true" />
            {contact.phone.display}
          </a>
          <Link
            href={cta.href}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-10 px-4 shadow-sm max-sm:hidden"
            )}
          >
            <CalendarCheckIcon aria-hidden="true" />
            {cta.label}
          </Link>
          <MobileNav
            items={mainNav}
            cta={cta}
            phone={contact.phone}
            className="lg:hidden"
          />
        </div>
      </PageContainer>
    </header>
  );
}
