import Link from "next/link";
import { ArrowLeftIcon, SearchXIcon } from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <PageContainer className="section-y flex flex-col items-center text-center">
      <span
        aria-hidden="true"
        className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-strong"
      >
        <SearchXIcon className="size-7" />
      </span>
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
          <ArrowLeftIcon aria-hidden="true" />
          Back to home
        </Link>
        <Link
          href="/doctors"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}
        >
          Find a doctor
        </Link>
      </div>
    </PageContainer>
  );
}
