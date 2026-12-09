import { QuoteIcon, StarIcon } from "lucide-react";

import { SectionIntro } from "@/components/home/section-intro";
import { PageContainer } from "@/components/layout/page-container";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { DemoNotice } from "@/components/shared/demo-notice";
import { testimonials } from "@/data/home";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-title" className="section-y">
      <PageContainer className="space-y-12">
        <SectionIntro
          id="testimonials-title"
          align="center"
          eyebrow="Patient stories"
          title="What patients say about their care"
          description="Illustrative feedback showing the experience CarePoint is designed to deliver."
        />

        <ul className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal as="li" key={testimonial.name} delay={index * 0.08}>
              <figure className="relative flex h-full flex-col rounded-3xl border bg-white p-7 shadow-xs sm:p-8">
                <QuoteIcon
                  aria-hidden="true"
                  className="absolute top-7 right-7 size-9 fill-brand-mint text-brand-mint"
                />
                <div className="flex gap-0.5" role="img" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon
                      key={i}
                      aria-hidden="true"
                      className="size-4 fill-brand-teal text-brand-teal"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-foreground">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t pt-5">
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-full bg-brand-navy text-sm font-semibold text-white"
                  >
                    {initials(testimonial.name)}
                  </span>
                  <span className="text-sm leading-snug">
                    <span className="block font-semibold text-brand-navy">
                      {testimonial.name}
                    </span>
                    <span className="text-muted-foreground">{testimonial.context}</span>
                  </span>
                  <span className="ml-auto rounded-full bg-muted px-2.5 py-1 text-[0.7rem] font-medium text-muted-foreground">
                    Fictional
                  </span>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </ul>

        <DemoNotice className="justify-center">
          Testimonials are fictional and written for demonstration purposes. They
          are not reviews from real patients.
        </DemoNotice>
      </PageContainer>
    </section>
  );
}
