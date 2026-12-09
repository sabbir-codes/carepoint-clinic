import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Facility = {
  title: string;
  description: string;
  image?: { src: StaticImageData; alt: string };
  icon?: LucideIcon;
};

export type Testimonial = {
  quote: string;
  /** Fictional name, shown with initials only */
  name: string;
  context: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};
