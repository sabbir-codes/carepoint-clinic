import {
  BabyIcon,
  BoneIcon,
  BrainIcon,
  HeartPulseIcon,
  ScanFaceIcon,
  StethoscopeIcon,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { DepartmentIconName } from "@/types/clinic";

const icons: Record<DepartmentIconName, LucideIcon> = {
  cardiology: HeartPulseIcon,
  pediatrics: BabyIcon,
  orthopedics: BoneIcon,
  dermatology: ScanFaceIcon,
  neurology: BrainIcon,
  general: StethoscopeIcon,
};

type DepartmentIconProps = {
  name: DepartmentIconName;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "size-9 rounded-lg [&_svg]:size-4.5",
  md: "size-12 rounded-xl [&_svg]:size-6",
  lg: "size-14 rounded-2xl [&_svg]:size-7",
};

/** Department icon in a soft mint tile. Decorative: hidden from assistive tech. */
export function DepartmentIcon({
  name,
  size = "md",
  className,
}: DepartmentIconProps) {
  const Icon = icons[name];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-brand-mint text-brand-teal-strong ring-1 ring-brand-teal/15",
        sizes[size],
        className
      )}
    >
      <Icon />
    </span>
  );
}
