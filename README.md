# CarePoint Medical Center

A modern, multi-specialty clinic website built as a **demo**. CarePoint is a fictional clinic: all doctors, testimonials, phone numbers and addresses are made up, and the forms never send or store any data.

## Features

- **Landing page:** hero, specialties, featured doctors, facilities, testimonials, FAQ and appointment call-to-action
- **Doctors:** searchable directory with specialty filter, plus a profile page for each doctor with qualifications and weekly schedule
- **Services:** department overview, plus a page per department with services, conditions treated and related doctors
- **Appointment request:** demo booking form with validation (future dates only, clinic hours, linked department and doctor selection)
- **Contact:** click-to-call, WhatsApp, map link, opening hours and a validated demo contact form
- **Production-ready basics:** per-page SEO and Open Graph metadata, sitemap, robots.txt, web manifest, responsive layout, keyboard and screen-reader accessibility

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components) with TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) (Base UI primitives)
- [Motion](https://motion.dev) (formerly Framer Motion) for subtle animations
- [React Hook Form](https://react-hook-form.com) and [Zod](https://zod.dev) for form validation
- [Lucide](https://lucide.dev) icons

There is no backend, database or authentication. All content is typed static data in `src/data/`.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build (includes type checking) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type check only |

## Project structure

```
src/
├── app/            # Routes, metadata files (sitemap, robots, icons)
├── assets/         # Optimized landing page photos
├── components/
│   ├── home/       # Landing page sections
│   ├── doctors/    # Doctor cards, directory, profile pieces
│   ├── services/   # Department cards and icons
│   ├── appointment/, contact/, forms/
│   ├── layout/     # Header, footer, navigation, page container
│   ├── motion/     # Animation helpers
│   ├── shared/     # Page header, CTA, breadcrumbs, notices
│   └── ui/         # shadcn/ui components
├── data/           # Typed static content (site, doctors, departments, home)
├── lib/            # Validation schemas, metadata and URL helpers
└── types/          # Shared TypeScript types
```

To change clinic details, edit `src/data/site.ts`. Doctors and departments live in `src/data/doctors.ts` and `src/data/departments.ts`.

## Deployment

The site deploys to [Vercel](https://vercel.com) with no extra configuration:

1. Import the repository in Vercel. The Next.js preset and default build settings work as-is.
2. Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://clinic.example.com`) once a custom domain is attached. Otherwise canonical URLs, the sitemap and Open Graph tags use Vercel's production domain automatically.
3. Deploy. Pushes to `main` update production, and pull requests get preview deployments.

## Content and image credits

- Doctor portraits are royalty-free stock photos from [Unsplash](https://unsplash.com). The people pictured are models, not the fictional doctors named on the site.
- Landing page photos are royalty-free stock images from [Unsplash](https://unsplash.com), used for illustration only. They do not show a real CarePoint location or staff.
- Testimonials are fictional and written for demonstration purposes.
