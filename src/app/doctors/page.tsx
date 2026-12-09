import type { Metadata } from "next";

import { DoctorDirectory } from "@/components/doctors/doctor-directory";
import { PageContainer } from "@/components/layout/page-container";
import { AppointmentCta } from "@/components/shared/appointment-cta";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { DemoNotice } from "@/components/shared/demo-notice";
import { PageHeader } from "@/components/shared/page-header";
import { getDepartments } from "@/data/departments";
import { getDoctors } from "@/data/doctors";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Find a Doctor",
  description:
    "Browse CarePoint's specialists by name or specialty and view their qualifications and schedules.",
  path: "/doctors",
});

export default function DoctorsPage() {
  const doctors = getDoctors();
  const specialties = getDepartments().map((department) => ({
    value: department.slug,
    label: department.name,
  }));

  return (
    <>
      <PageHeader
        breadcrumbs={
          <Breadcrumbs items={[{ label: "Home", href: "/" }]} current="Doctors" />
        }
        eyebrow="Our specialists"
        title="Find a doctor"
        description="Search our multi-specialty team by name or filter by specialty to find the right clinician for your care."
      >
        <DemoNotice>
          All doctor profiles are fictional and shown for demonstration only.
        </DemoNotice>
      </PageHeader>

      <PageContainer as="section" aria-label="Doctor directory" className="section-y">
        <DoctorDirectory doctors={doctors} specialties={specialties} />
      </PageContainer>

      <AppointmentCta
        className="pt-0"
        title="Not sure who to see?"
        description="Our care coordinators can match you with the right specialist and find the earliest available appointment."
      />
    </>
  );
}
