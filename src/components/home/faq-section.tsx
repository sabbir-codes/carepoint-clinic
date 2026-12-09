import Link from "next/link";
import { MessageCircleQuestionIcon, PhoneIcon } from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/home";
import { siteConfig } from "@/data/site";

export function FaqSection() {
  const { phone } = siteConfig.contact;

  return (
    <section
      aria-labelledby="faq-title"
      className="section-y border-t bg-muted/60"
    >
      <PageContainer className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title="Questions, answered"
            description="Everything you need to know before your first visit."
            className="[&_p:last-child]:text-lg"
          />
          <div className="rounded-3xl border bg-white p-6 shadow-xs">
            <MessageCircleQuestionIcon
              className="size-6 text-brand-teal"
              aria-hidden="true"
            />
            <p className="mt-3 font-semibold text-brand-navy">Still have questions?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Our care team is happy to help.{" "}
              <Link
                href="/contact"
                className="font-medium text-brand-teal-strong underline-offset-4 hover:underline"
              >
                Contact us
              </Link>{" "}
              or call{" "}
              <a
                href={phone.href}
                className="inline-flex items-center gap-1 font-medium text-brand-navy underline-offset-4 hover:underline"
              >
                <PhoneIcon className="size-3.5" aria-hidden="true" />
                {phone.display}
              </a>
              .
            </p>
          </div>
        </div>

        <Accordion className="rounded-3xl border bg-white px-6 shadow-xs sm:px-8">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="py-5 text-left text-base font-semibold text-brand-navy hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </PageContainer>
    </section>
  );
}
