import Image from "next/image";

import { cn } from "@/lib/utils";
import type { Doctor } from "@/types/clinic";

type DoctorPortraitProps = {
  image: Doctor["image"];
  className?: string;
  preload?: boolean;
  sizes?: string;
};

/** Square illustrated portrait. Images are local SVGs, served unoptimized. */
export function DoctorPortrait({
  image,
  className,
  preload,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
}: DoctorPortraitProps) {
  return (
    <div
      className={cn(
        "relative aspect-square overflow-hidden bg-brand-mint",
        className
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
      />
    </div>
  );
}
