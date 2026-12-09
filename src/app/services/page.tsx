import type { Metadata } from "next";

import { PageContainer } from "@/components/layout/page-container";
import { DepartmentCard } from "@/components/services/department-card";
import { AppointmentCta } from "@/components/shared/appointment-cta";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { DemoNotice } from "@/components/shared/demo-notice";
import { PageHeader } from "@/components/shared/page-header";
import { getDepartments } from "@/data/departments";
import { getDoctorsByDepartment } from "@/data/doctors";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Services & Departments",
  description:
    "Explore CarePoint's departments, from cardiology and pediatrics to neurology and general medicine.",
  path: "/services",
});

export default function ServicesPage() {
  const departments = getDepartments();

  return (
    <>
      <PageHeader
        breadcrumbs={
          <Breadcrumbs items={[{ label: "Home", href: "/" }]} current="Services" />
        }
        eyebrow="Departments"
        title="Specialist care under one roof"
        description="Six departments working together, so your check-ups, diagnostics and specialist follow-ups stay coordinated."
      >
        <DemoNotice>
          Service descriptions are illustrative and not medical advice.
        </DemoNotice>
      </PageHeader>

      <PageContainer as="section" aria-label="Departments" className="section-y">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <li key={department.slug}>
              <DepartmentCard
                department={department}
                doctorCount={getDoctorsByDepartment(department.slug).length}
              />
            </li>
          ))}
        </ul>
      </PageContainer>

      <AppointmentCta className="pt-0" />
    </>
  );
}
