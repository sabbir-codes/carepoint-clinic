export type NavItem = {
  label: string;
  href: string;
};

export type ContactLink = {
  /** Human-readable value, e.g. "(555) 010-2400" */
  display: string;
  /** Link target, e.g. "tel:+15550102400" */
  href: string;
};

export type OpeningHours = {
  days: string;
  hours: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  copyrightYear: number;
  cta: NavItem;
  mainNav: NavItem[];
  quickLinks: NavItem[];
  contact: {
    phone: ContactLink;
    emergency: ContactLink;
    email: ContactLink;
    addressLines: string[];
    hours: OpeningHours[];
  };
};
