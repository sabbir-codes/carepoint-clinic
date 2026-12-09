import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckIcon } from "lucide-react";

import { DoctorCard } from "@/components/doctors/doctor-card";
import { PageContainer } from "@/components/layout/page-container";
import { DepartmentIcon } from "@/components/services/department-icon";
import { AppointmentCta } from "@/components/shared/appointment-cta";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { DemoNotice } from "@/components/shared/demo-notice";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDepartmentBySlug, getDepartments } from "@/data/departments";
import { getDoctorsByDepartment } from "@/data/doctors";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getDepartments().map((department) => ({ slug: department.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);
  if (!department) return { title: "Service not found" };

  return createPageMetadata({
    title: `${department.name} Services`,
    description: `${department.summary} Explore services, conditions treated and specialists at CarePoint.`,
    path: `/services/${department.slug}`,
  });
}

export default async function DepartmentPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const department = getDepartmentBySlug(slug);
  if (!department) notFound();

  const relatedDoctors = getDoctorsByDepartment(department.slug);

  return (
    <>
      <PageHeader
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
            ]}
            current={department.name}
          />
        }
        eyebrow="Department"
        title={department.name}
        description={department.description}
        icon={<DepartmentIcon name={department.icon} size="lg" className="bg-white" />}
      />

      <PageContainer
        as="section"
        aria-labelledby="services-heading"
        className="section-y space-y-10"
      >
        <SectionHeading
          id="services-heading"
          eyebrow="What we offer"
          title={`${department.name} services`}
        />
        <ul className="grid gap-5 sm:grid-cols-2">
          {department.services.map((service) => (
            <li key={service.name}>
              <Card className="h-full gap-2 py-6 shadow-xs [--card-spacing:--spacing(6)]">
                <CardHeader>
                  <CardTitle className="flex items-start gap-3 text-base font-semibold">
                    <CheckIcon
                      className="mt-0.5 size-5 shrink-0 text-brand-teal"
                      aria-hidden="true"
                    />
                    <h3 className="text-base">{service.name}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="pl-8 text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        <div className="surface-soft space-y-4 p-6 sm:p-8">
          <h3 className="text-lg">Conditions we commonly treat</h3>
          <ul className="flex flex-wrap gap-2">
            {department.conditions.map((condition) => (
              <li key={condition}>
                <Badge
                  variant="outline"
                  className="h-7 bg-white px-3 text-sm"
                >
                  {condition}
                </Badge>
              </li>
            ))}
          </ul>
          <DemoNotice>
            Illustrative list only. Speak with a clinician about your specific
            symptoms.
          </DemoNotice>
        </div>
      </PageContainer>

      {relatedDoctors.length > 0 && (
        <section
          aria-labelledby="doctors-heading"
          className="border-y bg-muted/50"
        >
          <PageContainer className="section-y space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                id="doctors-heading"
                eyebrow="Meet the team"
                title={`Our ${department.name.toLowerCase()} specialists`}
              />
              <Link
                href="/doctors"
                className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-brand-teal-strong hover:underline"
              >
                View all doctors
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDoctors.map((doctor) => (
                <li key={doctor.slug}>
                  <DoctorCard doctor={doctor} specialty={department.name} />
                </li>
              ))}
            </ul>
          </PageContainer>
        </section>
      )}

      <AppointmentCta
        title={`Book a ${department.name.toLowerCase()} appointment`}
        description={`Speak to a ${department.specialistTitle.toLowerCase()} at CarePoint. Call us or request a time online and our team will confirm within one business day.`}
      />
    </>
  );
}
