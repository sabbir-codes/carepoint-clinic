import type { MetadataRoute } from "next";

import { getDepartments } from "@/data/departments";
import { getDoctors } from "@/data/doctors";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const entry = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" = "monthly"
  ) => ({ url: `${siteUrl}${path}`, priority, changeFrequency });

  return [
    entry("/", 1, "weekly"),
    entry("/services", 0.9, "weekly"),
    entry("/doctors", 0.9, "weekly"),
    entry("/appointment", 0.8),
    entry("/contact", 0.7),
    ...getDepartments().map((d) => entry(`/services/${d.slug}`, 0.7)),
    ...getDoctors().map((d) => entry(`/doctors/${d.slug}`, 0.6)),
  ];
}
