import type { SiteConfig } from "@/types/site";

/**
 * Fictional demo data. Phone numbers use the reserved 555-01xx range and the
 * email uses the reserved `.example` domain.
 */
export const siteConfig: SiteConfig = {
  name: "CarePoint Medical Center",
  shortName: "CarePoint",
  tagline: "Multi-specialty care, close to home",
  description:
    "Coordinated primary and specialty care with experienced clinicians, modern diagnostics and same-week appointments.",
  copyrightYear: 2026,
  cta: { label: "Book Appointment", href: "/appointment" },
  mainNav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Doctors", href: "/doctors" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  quickLinks: [
    { label: "Our Services", href: "/services" },
    { label: "Find a Doctor", href: "/doctors" },
    { label: "Book Appointment", href: "/appointment" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  contact: {
    phone: { display: "(555) 010-2400", href: "tel:+15550102400" },
    emergency: { display: "(555) 010-2911", href: "tel:+15550102911" },
    email: {
      display: "care@carepoint.example",
      href: "mailto:care@carepoint.example",
    },
    whatsapp: {
      display: "(555) 010-2400",
      href: "https://wa.me/15550102400?text=Hello%20CarePoint%2C%20I%20have%20a%20question.",
    },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=1200%20Harbor%20View%20Avenue%2C%20Riverton%2C%20CA",
    addressLines: ["1200 Harbor View Avenue, Suite 300", "Riverton, CA 90000"],
    hours: [
      { days: "Mon – Fri", hours: "8:00 AM – 8:00 PM" },
      { days: "Saturday", hours: "9:00 AM – 4:00 PM" },
      { days: "Sunday", hours: "Closed" },
    ],
  },
};
