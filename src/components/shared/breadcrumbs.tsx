import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import type { NavItem } from "@/types/site";

type BreadcrumbsProps = {
  /** Ancestor links; the current page is passed separately. */
  items: NavItem[];
  current: string;
};

export function Breadcrumbs({ items, current }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-1.5">
            <Link
              href={item.href}
              className="rounded-sm transition-colors hover:text-brand-teal-strong"
            >
              {item.label}
            </Link>
            <ChevronRightIcon className="size-3.5" aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page" className="font-medium text-foreground">
          {current}
        </li>
      </ol>
    </nav>
  );
}
