import Image from "next/image";

import { SectionIntro } from "@/components/home/section-intro";
import { PageContainer } from "@/components/layout/page-container";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { DemoNotice } from "@/components/shared/demo-notice";
import { facilities } from "@/data/home";
import { cn } from "@/lib/utils";

/** Bento layout: first photo is large; icon cards fill the remaining cells. */
const layout = [
  "sm:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto",
  "aspect-[4/3] lg:aspect-auto",
  "aspect-[4/3] lg:aspect-auto",
];

export function FacilitiesSection() {
  const photos = facilities.filter((f) => f.image);
  const features = facilities.filter((f) => f.icon);

  return (
    <section
      aria-labelledby="facilities-title"
      className="section-y border-y bg-brand-mint/50"
    >
      <PageContainer className="space-y-12">
        <SectionIntro
          id="facilities-title"
          align="center"
          eyebrow="Our facilities"
          title="Modern spaces designed around comfort"
          description="Diagnostics, procedures and recovery under one roof, so you spend less time travelling between appointments."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-4">
          {photos.map((facility, index) => (
            <ScrollReveal
              as="li"
              key={facility.title}
              delay={index * 0.08}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-brand-navy shadow-sm",
                layout[index]
              )}
            >
              <Image
                src={facility.image!.src}
                alt={facility.image!.alt}
                fill
                placeholder="blur"
                sizes={
                  index === 0
                    ? "(min-width: 1024px) 50vw, 100vw"
                    : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                }
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-brand-navy/90 via-brand-navy/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className={cn("text-white", index === 0 ? "text-2xl" : "text-lg")}>
                  {facility.title}
                </h3>
                <p className="mt-1 text-sm text-white/85">{facility.description}</p>
              </div>
            </ScrollReveal>
          ))}

          {features.map((facility, index) => {
            const Icon = facility.icon!;
            return (
              <ScrollReveal
                as="li"
                key={facility.title}
                delay={0.16 + index * 0.08}
                className="flex flex-col justify-between gap-6 rounded-3xl border bg-white p-6 shadow-xs"
              >
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center rounded-xl bg-brand-mint text-brand-teal-strong"
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg">{facility.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {facility.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </ul>

        <DemoNotice className="justify-center">
          Representative stock photography. Not photos of a real CarePoint location.
        </DemoNotice>
      </PageContainer>
    </section>
  );
}
