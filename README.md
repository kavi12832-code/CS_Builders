# CS Promoters & Builders — Enterprise Website

A luxury, dark, enterprise-grade real estate platform for **CS Promoters & Builders**, Hosur — built to the standard of India's leading developers (Prestige, Sobha, Brigade, Godrej).

## Tech Stack

| Layer      | Choice |
|------------|--------|
| Framework  | Next.js 15 (App Router) · React 19 |
| Styling    | Tailwind CSS v4 · custom design tokens |
| Animation  | GSAP + ScrollTrigger · Framer Motion · Lenis smooth scroll |
| Forms      | React Hook Form (site-visit booking, validation) |
| Icons      | Lucide React |
| Fonts      | Playfair Display · Inter · Space Grotesk (next/font) |
| SEO        | Metadata API, OpenGraph, JSON-LD (RealEstateAgent + Product), sitemap, robots |

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Project Structure

```
├── app/
│   ├── layout.jsx            # Root layout: fonts, SEO, JSON-LD, nav/footer
│   ├── page.jsx              # Home: hero, projects, why Hosur, highlights, services, testimonials, map, CTA
│   ├── about/page.jsx        # Founder story, timeline, vision/mission, values, philosophy
│   ├── projects/
│   │   ├── page.jsx          # All projects
│   │   └── [slug]/page.jsx   # Premium project pages (gallery, master plan, amenities, pricing, map, booking)
│   ├── upcoming-projects/    # 2027 launches + priority registration
│   ├── services/             # 6 services + process
│   ├── contact/              # Contact cards, booking, map, office gallery
│   ├── globals.css           # Design system (gold/charcoal tokens, glass, buttons, fields)
│   ├── sitemap.js · robots.js · icon.svg
├── components/               # Navbar, Hero, ProjectCard, Gallery (lightbox), Timeline,
│                             # StatsCounter, ServiceCard, TestimonialCard, BookingForm,
│                             # WhatsAppButton, Footer, MapEmbed, CTASection, …
├── data/site.js              # Single source of truth: brand, projects, services, content
└── public/assets/            # Brand SVGs (gold/white/dark), hero, projects, gallery, about, masterplan
```

## Brand Contact Details (single source: `data/site.js`)

- **Phone:** +91 63852 35556
- **Email:** sale.cspromoters@gmail.com
- **Location:** Bagalur Main Road, Bagalur, Hosur, Tamil Nadu — 635109
- **WhatsApp:** deep links via `waLink()` helper

## Production Notes

- **Images:** photography lives in `public/assets`. Swap placeholders with real drone/site photography using the same file names, or move to **Cloudinary** and update paths in `data/site.js` (enable the Cloudinary loader in `next.config.mjs`).
- **Google Maps:** no-key embeds via `components/MapEmbed.jsx`. For the full JS API (styled maps, markers), add `NEXT_PUBLIC_GOOGLE_MAPS_KEY` and replace the iframe.
- **Booking form:** currently shows a success state + WhatsApp handoff. Wire `onSubmit` in `components/BookingForm.jsx` to your CRM / email API route.
- **Deploy (Vercel):** push to GitHub → Import in Vercel → deploy. No extra env vars required.
