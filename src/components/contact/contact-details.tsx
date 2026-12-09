import type { ReactNode } from "react";
import {
  ClockIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
  SirenIcon,
  type LucideIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/data/site";

const linkClass =
  "font-semibold text-brand-navy underline-offset-4 hover:text-brand-teal-strong hover:underline";

function DetailRow({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-strong"
      >
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 space-y-0.5 text-sm">
        <h3 className="text-sm font-semibold text-muted-foreground">{title}</h3>
        {children}
      </div>
    </div>
  );
}

/** Contact methods, location and opening hours for the contact page. */
export function ContactDetails() {
  const { phone, whatsapp, email, emergency, addressLines, mapUrl, hours } =
    siteConfig.contact;

  return (
    <div className="space-y-6">
      <Card className="gap-0 py-6 shadow-xs [--card-spacing:--spacing(6)]">
        <CardContent>
          <h2 className="mb-6 text-xl">Get in touch</h2>
          <address className="space-y-5 not-italic">
            <DetailRow icon={PhoneIcon} title="Call us">
              <a href={phone.href} className={linkClass}>
                {phone.display}
              </a>
            </DetailRow>
            <DetailRow icon={MessageCircleIcon} title="WhatsApp">
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </DetailRow>
            <DetailRow icon={MailIcon} title="Email">
              <a href={email.href} className={`${linkClass} break-all`}>
                {email.display}
              </a>
            </DetailRow>
            <DetailRow icon={MapPinIcon} title="Visit us">
              <p>
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-1 font-medium text-brand-teal-strong underline-offset-4 hover:underline"
              >
                Open in Google Maps
                <ExternalLinkIcon className="size-3.5" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </DetailRow>
          </address>
        </CardContent>
      </Card>

      <Card className="gap-0 py-6 shadow-xs [--card-spacing:--spacing(6)]">
        <CardContent>
          <h2 className="mb-4 flex items-center gap-2 text-xl">
            <ClockIcon className="size-5 text-brand-teal" aria-hidden="true" />
            Opening hours
          </h2>
          <dl className="divide-y rounded-lg border text-sm">
            {hours.map((slot) => (
              <div key={slot.days} className="flex justify-between gap-4 px-4 py-3">
                <dt className="font-medium">{slot.days}</dt>
                <dd className="text-muted-foreground tabular-nums">{slot.hours}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <div className="flex gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm">
        <SirenIcon className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
        <p className="text-muted-foreground">
          <span className="font-semibold text-foreground">Medical emergency?</span>{" "}
          Call your local emergency number. For urgent (non-emergency) questions,
          call our demo urgent line at{" "}
          <a href={emergency.href} className={linkClass}>
            {emergency.display}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
