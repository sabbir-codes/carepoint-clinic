import type { ReactNode } from "react";
import { FlaskConicalIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type DemoBannerProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

/** Prominent notice that a flow is demo-only and nothing is sent or stored. */
export function DemoBanner({ title, children, className }: DemoBannerProps) {
  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-xl border border-warning/30 bg-warning/5 p-4 text-sm",
        className
      )}
    >
      <FlaskConicalIcon
        className="mt-0.5 size-5 shrink-0 text-warning"
        aria-hidden="true"
      />
      <div className="space-y-1">
        <p className="font-semibold text-foreground">{title}</p>
        <div className="text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
