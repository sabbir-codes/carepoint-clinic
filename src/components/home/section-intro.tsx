import type { ReactNode } from "react";

import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** Right-aligned action on desktop, e.g. a "View all" link. */
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

/** Landing-page section heading with an optional trailing action. */
export function SectionIntro({
  id,
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className,
}: SectionIntroProps) {
  if (align === "center") {
    return (
      <SectionHeading
        id={id}
        eyebrow={eyebrow}
        title={title}
        description={description}
        className={cn("mx-auto text-center [&_p:last-child]:text-lg", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <SectionHeading
        id={id}
        eyebrow={eyebrow}
        title={title}
        description={description}
        className="[&_p:last-child]:text-lg"
      />
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
