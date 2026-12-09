import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ViewAllLinkProps = {
  href: string;
  children: ReactNode;
};

export function ViewAllLink({ href, children }: ViewAllLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "group/link h-11 rounded-xl bg-white px-5"
      )}
    >
      {children}
      <ArrowRightIcon
        aria-hidden="true"
        className="transition-transform group-hover/link:translate-x-0.5"
      />
    </Link>
  );
}
