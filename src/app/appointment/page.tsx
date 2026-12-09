import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckCircle2Icon, PhoneIcon } from "lucide-react";

import { AppointmentForm } from "@/components/appointment/appointment-form";
import { PageContainer } from "@/components/layout/page-container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { DemoBanner } from "@/components/shared/demo-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { getDepartments } from "@/data/departments";
import { getDoctors } from "@/data/doctors";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Book an Appointment (Demo)",
  description:
    "Demo appointment request form for the fictional CarePoint Medical Center. No appointment is booked and no data is stored.",
  path: "/appointment",
});

const departments = getDepartments().map((d) => ({ value: d.slug, label: d.name }));
const doctors = getDoctors().map((d) => ({
  value: d.slug,
  label: d.name,
  department: d.departmentSlug,
}));

const steps = [
  "Choose a department and doctor, or let us match you.",
  "Pick a date and preferred time of day.",
  "In a real clinic, our team would call to confirm. This demo stops here.",
];

export default function AppointmentPage({
  searchParams,
}: PageProps<"/appointment">) {
  const { phone } = siteConfig.contact;

  return (
    <>
      <PageHeader
        breadcrumbs={
          <Breadcrumbs items={[{ label: "Home", href: "/" }]} current="Appointment" />
        }
        eyebrow="Demo booking flow"
        title="Request an appointment"
        description="Tell us when you'd like to visit and who you'd like to see. This form demonstrates the booking experience only."
      />

      <PageContainer className="section-y grid gap-8 lg:grid-cols-[1fr_20rem] lg:gap-10">
        <div className="space-y-6">
          <DemoBanner title="This is a demo. No appointment will be booked">
            CarePoint Medical Center is fictional. Submitting this form does not
            contact a clinic, schedule an appointment, or store any information
            you enter. Please don&apos;t enter real patient details.
          </DemoBanner>

          <Suspense fallback={<FormSkeleton />}>
            <AppointmentFormSection searchParams={searchParams} />
          </Suspense>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Card className="gap-0 py-6 shadow-xs [--card-spacing:--spacing(6)]">
            <CardContent className="space-y-4">
              <h2 className="text-lg">How it works</h2>
              <ol className="space-y-3 text-sm">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-mint text-xs font-semibold text-brand-teal-strong"
                    >
                      {index + 1}
                    </span>
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card className="gap-0 bg-brand-mint/60 py-6 shadow-none ring-brand-teal/15 [--card-spacing:--spacing(6)]">
            <CardContent className="space-y-3 text-sm">
              <h2 className="flex items-center gap-2 text-lg">
                <CheckCircle2Icon className="size-5 text-brand-teal" aria-hidden="true" />
                Prefer to call?
              </h2>
              <p className="text-muted-foreground">
                Our (fictional) care team is available during opening hours.
              </p>
              <a
                href={phone.href}
                className="inline-flex items-center gap-2 font-semibold text-brand-navy hover:text-brand-teal-strong"
              >
                <PhoneIcon className="size-4" aria-hidden="true" />
                {phone.display}
              </a>
            </CardContent>
          </Card>
        </aside>
      </PageContainer>
    </>
  );
}

/** Reads `?doctor=` (runtime data) inside Suspense so the page shell stays static. */
async function AppointmentFormSection({
  searchParams,
}: {
  searchParams: PageProps<"/appointment">["searchParams"];
}) {
  const { doctor } = await searchParams;
  const defaultDoctor = typeof doctor === "string" ? doctor : undefined;

  return (
    <AppointmentForm
      departments={departments}
      doctors={doctors}
      defaultDoctor={defaultDoctor}
    />
  );
}

function FormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="h-[42rem] animate-pulse rounded-2xl border bg-muted/60"
    />
  );
}
