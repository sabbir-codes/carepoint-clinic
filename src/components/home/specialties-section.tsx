import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { SectionIntro } from "@/components/home/section-intro";
import { ViewAllLink } from "@/components/home/view-all-link";
import { PageContainer } from "@/components/layout/page-container";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { DepartmentIcon } from "@/components/services/department-icon";
import { getDepartments } from "@/data/departments";
import { getDoctorsByDepartment } from "@/data/doctors";

export function SpecialtiesSection() {
  const departments = getDepartments();

  return (
    <section aria-labelledby="specialties-title" className="section-y">
      <PageContainer className="space-y-12">
        <SectionIntro
          id="specialties-title"
          eyebrow="Our specialties"
          title="Comprehensive care, coordinated by one team"
          description="Six departments working side by side, so your check-ups, diagnostics and specialist follow-ups stay connected."
          action={<ViewAllLink href="/services">View all services</ViewAllLink>}
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department, index) => {
            const count = getDoctorsByDepartment(department.slug).length;
            return (
              <ScrollReveal as="li" key={department.slug} delay={(index % 3) * 0.08}>
                <article className="group relative flex h-full flex-col rounded-3xl border bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-teal/30 hover:shadow-lg sm:p-7">
                  <div className="flex items-start justify-between">
                    <DepartmentIcon
                      name={department.icon}
                      className="transition-colors duration-300 group-hover:bg-brand-teal group-hover:text-white"
                    />
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-teal-strong"
                    />
                  </div>
                  <h3 className="mt-6 text-xl">
                    <Link
                      href={`/services/${department.slug}`}
                      className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-3 focus-visible:after:ring-ring focus-visible:after:ring-inset"
                    >
                      {department.name}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {department.summary}
                  </p>
                  <p className="mt-5 text-sm font-medium text-brand-teal-strong">
                    {count} {count === 1 ? "specialist" : "specialists"}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </ul>
      </PageContainer>
    </section>
  );
}
