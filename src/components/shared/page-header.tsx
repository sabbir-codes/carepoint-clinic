import type { ReactNode } from "react";

import { PageContainer } from "@/components/layout/page-container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Rendered above the eyebrow, typically breadcrumbs. */
  breadcrumbs?: ReactNode;
  /** Optional visual (e.g. department icon) shown before the eyebrow. */
  icon?: ReactNode;
  /** Rendered below the description, e.g. actions or meta badges. */
  children?: ReactNode;
  className?: string;
};

/** Intro band at the top of an inner page. */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  icon,
  children,
  className,
}: PageHeaderProps) {
  return (
    <section className={cn("border-b bg-brand-mint/60", className)}>
      <PageContainer className="space-y-5 py-12 sm:py-16">
        {breadcrumbs}
        <Reveal className="space-y-5">
          <div className="max-w-3xl space-y-3">
            {icon && <div className="pb-2">{icon}</div>}
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            {description && (
              <p className="text-lg text-muted-foreground">{description}</p>
            )}
          </div>
          {children}
        </Reveal>
      </PageContainer>
    </section>
  );
}
