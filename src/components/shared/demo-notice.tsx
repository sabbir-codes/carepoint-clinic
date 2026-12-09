import type { ReactNode } from "react";
import { InfoIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type DemoNoticeProps = {
  children: ReactNode;
  className?: string;
};

/** Small inline note marking content as fictional / illustrative. */
export function DemoNotice({ children, className }: DemoNoticeProps) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-xs text-muted-foreground",
        className
      )}
    >
      <InfoIcon className="mt-px size-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
