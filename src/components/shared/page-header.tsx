import type { ReactNode } from "react";

import { PageContainer } from "@/components/layout/page-container";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Rendered above the eyebrow, typically breadcrumbs. */
  breadcrumbs?: ReactNode;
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
  children,
  className,
}: PageHeaderProps) {
  return (
    <section className={cn("border-b bg-brand-mint/60", className)}>
      <PageContainer className="space-y-5 py-12 sm:py-16">
        {breadcrumbs}
        <div className="max-w-3xl space-y-3">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {description && (
            <p className="text-lg text-muted-foreground">{description}</p>
          )}
        </div>
        {children}
      </PageContainer>
    </section>
  );
}
