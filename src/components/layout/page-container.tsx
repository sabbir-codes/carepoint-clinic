import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

type PageContainerProps<T extends ElementType> = {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Centers content at the site max width with responsive side padding. */
export function PageContainer<T extends ElementType = "div">({
  as,
  className,
  ...props
}: PageContainerProps<T>) {
  const Component: ElementType = as ?? "div";
  return <Component className={cn("container-page", className)} {...props} />;
}
