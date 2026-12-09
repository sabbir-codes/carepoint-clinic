import Image from "next/image";
import { HeartPulseIcon } from "lucide-react";

import careTeam from "@/assets/landing/care-team.jpg";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageContainer } from "@/components/layout/page-container";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { whyChooseFeatures } from "@/data/home";

export function WhyChooseSection() {
  return (
    <section aria-labelledby="why-title" className="section-y overflow-hidden">
      <PageContainer className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <ScrollReveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -top-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-brand-mint"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl lg:aspect-[5/6]">
            <Image
              src={careTeam}
              alt="Doctor in a white coat smiling outdoors"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 90vw"
              className="object-cover object-[50%_25%]"
            />
          </div>
          <div className="absolute -right-2 -bottom-6 max-w-[15rem] rounded-2xl bg-brand-navy p-5 text-white shadow-xl sm:-right-6">
            <HeartPulseIcon className="size-6 text-brand-teal" aria-hidden="true" />
            <p className="mt-3 font-heading text-lg leading-snug font-semibold">
              One record. One team. Every department.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-10">
          <SectionHeading
            id="why-title"
            eyebrow="Why choose CarePoint"
            title="Healthcare that feels joined up, not handed off"
            description="We designed CarePoint around how patients actually experience care: fewer phone calls, fewer repeated questions and more time with your doctor."
            className="[&_p:last-child]:text-lg"
          />
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {whyChooseFeatures.map((feature, index) => (
              <ScrollReveal as="li" key={feature.title} delay={index * 0.06}>
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-strong ring-1 ring-brand-teal/15"
                >
                  <feature.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}
