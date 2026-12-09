"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheckIcon, MenuIcon, PhoneIcon } from "lucide-react";

import { isActivePath } from "@/components/layout/desktop-nav";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { ContactLink, NavItem } from "@/types/site";

type MobileNavProps = {
  items: NavItem[];
  cta: NavItem;
  phone: ContactLink;
  className?: string;
};

export function MobileNav({ items, cta, phone, className }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  // The trigger is hidden at lg+, so close the sheet if the viewport grows.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="Open menu"
            className={className}
          />
        }
      >
        <MenuIcon className="size-5" aria-hidden="true" />
      </SheetTrigger>

      <SheetContent side="right" className="w-full max-w-xs gap-0">
        <SheetHeader className="border-b p-5">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Site navigation and appointment booking
          </SheetDescription>
          <SiteLogo onClick={close} className="self-start" />
        </SheetHeader>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-3">
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex rounded-lg px-3 py-3 text-base font-medium transition-colors",
                      active
                        ? "bg-brand-mint text-brand-navy"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <SheetFooter className="gap-3 border-t p-5">
          <Link
            href={cta.href}
            onClick={close}
            className={cn(buttonVariants({ size: "lg" }), "h-11 w-full")}
          >
            <CalendarCheckIcon aria-hidden="true" />
            {cta.label}
          </Link>
          <a
            href={phone.href}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 w-full"
            )}
          >
            <PhoneIcon aria-hidden="true" />
            Call {phone.display}
          </a>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
