import { DoctorCard } from "@/components/doctors/doctor-card";
import { SectionIntro } from "@/components/home/section-intro";
import { ViewAllLink } from "@/components/home/view-all-link";
import { PageContainer } from "@/components/layout/page-container";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { DemoNotice } from "@/components/shared/demo-notice";
import { getDepartmentBySlug } from "@/data/departments";
import { getDoctorBySlug } from "@/data/doctors";
import { featuredDoctorSlugs } from "@/data/home";

export function FeaturedDoctorsSection() {
  const doctors = featuredDoctorSlugs
    .map((slug) => getDoctorBySlug(slug))
    .filter((doctor) => doctor !== undefined);

  return (
    <section
      aria-labelledby="doctors-title"
      className="section-y border-y bg-muted/60"
    >
      <PageContainer className="space-y-12">
        <SectionIntro
          id="doctors-title"
          eyebrow="Meet our doctors"
          title="Specialists who take the time to listen"
          description="Experienced clinicians across every department, with clear explanations and care plans you can follow at home."
          action={<ViewAllLink href="/doctors">Explore our doctors</ViewAllLink>}
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor, index) => (
            <ScrollReveal as="li" key={doctor.slug} delay={index * 0.08}>
              <DoctorCard
                doctor={doctor}
                specialty={getDepartmentBySlug(doctor.departmentSlug)?.name ?? ""}
              />
            </ScrollReveal>
          ))}
        </ul>

        <DemoNotice>Doctor profiles are fictional and shown for demonstration only.</DemoNotice>
      </PageContainer>
    </section>
  );
}
