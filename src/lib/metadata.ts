import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "CarePoint Medical Center: multi-specialty care, close to home (fictional demo)",
};

type PageMetadataInput = {
  title: string;
  description: string;
  /** Route path, e.g. "/doctors". Used for the canonical URL. */
  path: string;
};

/**
 * Page metadata with canonical URL, Open Graph and Twitter fields.
 * Child `openGraph`/`twitter` objects replace the layout's (shallow merge),
 * so every page sets the full set including the shared image.
 */
export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const socialTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      url: path,
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
