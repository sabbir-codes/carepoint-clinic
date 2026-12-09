import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AwardIcon,
  CalendarCheckIcon,
  LanguagesIcon,
  PhoneIcon,
} from "lucide-react";

import { DoctorCard } from "@/components/doctors/doctor-card";
import { DoctorPortrait } from "@/components/doctors/doctor-portrait";
import { DoctorQualifications } from "@/components/doctors/doctor-qualifications";
import { DoctorSchedule } from "@/components/doctors/doctor-schedule";
import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { DemoNotice } from "@/components/shared/demo-notice";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge, badgeVariants } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getDepartmentBySlug } from "@/data/departments";
import { getDoctorBySlug, getDoctors, getDoctorsByDepartment } from "@/data/doctors";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return getDoctors().map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return { title: "Doctor not found" };

  return createPageMetadata({
    title: `${doctor.name}, ${doctor.role}`,
    description: `${doctor.bio} (Fictional demo profile.)`,
    path: `/doctors/${doctor.slug}`,
  });
}

export default async function DoctorPage({
  params,
}: PageProps<"/doctors/[slug]">) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) notFound();

  const department = getDepartmentBySlug(doctor.departmentSlug);
  const colleagues = getDoctorsByDepartment(doctor.departmentSlug).filter(
    (d) => d.slug !== doctor.slug
  );
  const bookingHref = `${siteConfig.cta.href}?doctor=${doctor.slug}`;
  const { phone } = siteConfig.contact;

  return (
    <>
      <section className="border-b bg-brand-mint/60">
        <PageContainer className="space-y-8 py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Doctors", href: "/doctors" },
            ]}
            current={doctor.name}
          />

          <Reveal className="grid items-center gap-8 md:grid-cols-[16rem_1fr] lg:grid-cols-[18rem_1fr] lg:gap-12">
            <DoctorPortrait
              image={doctor.image}
              preload
              sizes="(min-width: 1024px) 18rem, (min-width: 768px) 16rem, 100vw"
              className="max-w-72 rounded-3xl shadow-md ring-1 ring-brand-teal/15"
            />

            <div className="space-y-5">
              {department && (
                <Link
                  href={`/services/${department.slug}`}
                  className={cn(
                    badgeVariants({ variant: "secondary" }),
                    "h-6 bg-white px-2.5 text-brand-teal-strong ring-1 ring-brand-teal/20"
                  )}
                >
                  {department.name}
                </Link>
              )}
              <div className="space-y-2">
                <h1>{doctor.name}</h1>
                <p className="text-lg text-muted-foreground">
                  {doctor.role} · {doctor.credentials}
                </p>
              </div>

              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <li className="inline-flex items-center gap-2">
                  <AwardIcon className="size-4 text-brand-teal" aria-hidden="true" />
                  {doctor.experienceYears}+ years experience
                </li>
                <li className="inline-flex items-center gap-2">
                  <LanguagesIcon className="size-4 text-brand-teal" aria-hidden="true" />
                  {doctor.languages.join(", ")}
                </li>
              </ul>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={bookingHref}
                  className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 shadow-sm")}
                >
                  <CalendarCheckIcon aria-hidden="true" />
                  Book with {doctor.name}
                </Link>
                <a
                  href={phone.href}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 bg-white px-5"
                  )}
                >
                  <PhoneIcon aria-hidden="true" />
                  {phone.display}
                </a>
              </div>
            </div>
          </Reveal>
        </PageContainer>
      </section>

      <PageContainer className="section-y grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-10">
        <div className="space-y-8">
          <section aria-labelledby="about-heading" className="space-y-4">
            <h2 id="about-heading" className="text-2xl">
              About {doctor.name}
            </h2>
            <p className="text-muted-foreground">{doctor.bio}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {doctor.focusAreas.map((area) => (
                <Badge key={area} variant="outline" className="h-7 px-3 text-sm">
                  {area}
                </Badge>
              ))}
            </div>
          </section>

          <DoctorQualifications qualifications={doctor.qualifications} />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <DoctorSchedule schedule={doctor.schedule} />
          <Card className="gap-3 bg-brand-navy py-6 text-white shadow-md ring-0 [--card-spacing:--spacing(6)]">
            <CardContent className="space-y-4">
              <h2 className="text-lg text-white">Book an appointment</h2>
              <p className="text-sm text-white/80">
                Request a visit with {doctor.name} and we&apos;ll confirm a time
                within one business day.
              </p>
              <Link
                href={bookingHref}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-10 w-full bg-white text-brand-navy hover:bg-brand-mint"
                )}
              >
                <CalendarCheckIcon aria-hidden="true" />
                {siteConfig.cta.label}
              </Link>
            </CardContent>
          </Card>
          <DemoNotice>
            Fictional profile. Qualifications and schedule are illustrative.
          </DemoNotice>
        </aside>
      </PageContainer>

      {department && colleagues.length > 0 && (
        <section
          aria-labelledby="colleagues-heading"
          className="border-t bg-muted/50"
        >
          <PageContainer className="section-y space-y-8">
            <SectionHeading
              id="colleagues-heading"
              eyebrow={department.name}
              title="Other specialists in this department"
            />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {colleagues.map((colleague) => (
                <li key={colleague.slug}>
                  <DoctorCard doctor={colleague} specialty={department.name} />
                </li>
              ))}
            </ul>
          </PageContainer>
        </section>
      )}
    </>
  );
}
