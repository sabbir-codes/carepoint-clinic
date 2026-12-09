/**
 * Absolute site origin used for canonical URLs, Open Graph, sitemap and robots.
 * Priority: explicit NEXT_PUBLIC_SITE_URL → Vercel production domain →
 * Vercel deployment URL (previews) → local dev.
 */
export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelHost =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost}`;

  return `http://localhost:${process.env.PORT ?? 3000}`;
}
