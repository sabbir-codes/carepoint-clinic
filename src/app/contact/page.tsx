import type { Metadata } from "next";

import { ContactDetails } from "@/components/contact/contact-details";
import { ContactForm } from "@/components/contact/contact-form";
import { PageContainer } from "@/components/layout/page-container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { DemoBanner } from "@/components/shared/demo-banner";
import { PageHeader } from "@/components/shared/page-header";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact details, opening hours and location for the fictional CarePoint Medical Center demo.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={
          <Breadcrumbs items={[{ label: "Home", href: "/" }]} current="Contact" />
        }
        eyebrow="Contact"
        title="We're here to help"
        description="Call, message or visit us. For appointment requests, you can also use our online booking form."
      />

      <PageContainer className="section-y grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-10">
        <ContactDetails />
        <div className="space-y-6">
          <DemoBanner title="Demo contact details and form">
            Phone numbers, WhatsApp and the address belong to a fictional
            clinic and won&apos;t reach real staff. The form validates your
            input but never sends or stores it.
          </DemoBanner>
          <ContactForm />
        </div>
      </PageContainer>
    </>
  );
}
