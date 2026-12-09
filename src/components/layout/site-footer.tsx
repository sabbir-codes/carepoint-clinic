import Link from "next/link";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";
import { SiteLogo } from "@/components/layout/site-logo";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/data/site";

const headingClass =
  "text-sm font-semibold tracking-wider text-foreground uppercase";
const linkClass =
  "rounded-sm text-muted-foreground transition-colors hover:text-brand-teal-strong";

export function SiteFooter() {
  const { name, description, quickLinks, contact, copyrightYear } = siteConfig;

  return (
    <footer className="mt-auto border-t bg-brand-mint/50">
      <PageContainer className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:gap-12">
        <div className="space-y-4">
          <SiteLogo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <nav aria-labelledby="footer-quick-links" className="space-y-4">
          <h2 id="footer-quick-links" className={headingClass}>
            Quick Links
          </h2>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4">
          <h2 className={headingClass}>Contact</h2>
          <address className="space-y-3 text-sm not-italic">
            <p className="flex gap-3 text-muted-foreground">
              <MapPinIcon
                className="mt-0.5 size-4 shrink-0 text-brand-teal"
                aria-hidden="true"
              />
              <span>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </p>
            <p className="flex gap-3">
              <PhoneIcon
                className="mt-0.5 size-4 shrink-0 text-brand-teal"
                aria-hidden="true"
              />
              <a href={contact.phone.href} className={linkClass}>
                {contact.phone.display}
              </a>
            </p>
            <p className="flex gap-3">
              <MailIcon
                className="mt-0.5 size-4 shrink-0 text-brand-teal"
                aria-hidden="true"
              />
              <a href={contact.email.href} className={linkClass}>
                {contact.email.display}
              </a>
            </p>
            <p className="pl-7 text-muted-foreground">
              Urgent care line:{" "}
              <a
                href={contact.emergency.href}
                className="font-semibold text-foreground hover:text-brand-teal-strong"
              >
                {contact.emergency.display}
              </a>
            </p>
          </address>
        </div>

        <div className="space-y-4">
          <h2 className={headingClass}>Opening Hours</h2>
          <dl className="space-y-2.5 text-sm">
            {contact.hours.map((slot) => (
              <div key={slot.days} className="flex gap-3">
                <ClockIcon
                  className="mt-0.5 size-4 shrink-0 text-brand-teal"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-medium text-foreground">{slot.days}</dt>
                  <dd className="text-muted-foreground">{slot.hours}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </PageContainer>

      <PageContainer>
        <Separator />
        <div className="flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {copyrightYear} {name}. All rights reserved.
          </p>
          <p>
            Fictional demo — not a real clinic. For emergencies, call your
            local emergency number.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
