import Link from "next/link";

import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  onClick?: () => void;
};

/** Text-only CarePoint wordmark linking to the home page. */
export function SiteLogo({ className, onClick }: SiteLogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="CarePoint Medical Center, home"
      className={cn(
        "group inline-flex flex-col rounded-md leading-none",
        className
      )}
    >
      <span className="font-heading text-xl font-bold tracking-tight text-brand-navy">
        Care<span className="text-brand-teal-strong">Point</span>
      </span>
      <span className="mt-1 text-[0.65rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        Medical Center
      </span>
    </Link>
  );
}
