import { Playfair_Display, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/data/site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Premium Plots & Villas in Hosur`,
    template: `%s | ${site.name}`,
  },
  description:
    "CS Promoters & Builders — Hosur's trusted developer since 2011. DTCP approved residential plots, premium villas, apartments, farm lands & commercial properties in Bagalur, Hosur.",
  keywords: [
    "CS Promoters",
    "plots in Hosur",
    "DTCP approved sites Hosur",
    "villas in Hosur",
    "Bagalur plots",
    "land for sale Hosur",
    "real estate Hosur",
    "Adharsta Bhoomi",
    "Golden Avenue Hosur",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Premium Plots & Villas in Hosur`,
    description:
      "DTCP approved layouts, premium villas & gated communities in Bagalur, Hosur. 15+ years, 25+ projects, 1500+ happy families.",
    images: [
      {
        url: "/assets/hero/aerial-dusk.jpg",
        width: 1200,
        height: 630,
        alt: "CS Promoters & Builders — premium plotted community, Hosur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Premium Plots & Villas in Hosur`,
    description:
      "DTCP approved layouts, premium villas & gated communities in Bagalur, Hosur.",
    images: ["/assets/hero/aerial-dusk.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: site.name,
    url: site.url,
    logo: `${site.url}/assets/brand/logo-gold.svg`,
    image: `${site.url}/assets/hero/aerial-dusk.jpg`,
    telephone: site.phoneDisplay,
    email: site.email,
    foundingDate: String(site.established),
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line2}`,
      addressLocality: "Hosur",
      addressRegion: site.address.state,
      postalCode: site.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "19:00",
    },
    areaServed: ["Hosur", "Bagalur", "Krishnagiri", "Bengaluru"],
    sameAs: [],
  };
}

function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${site.url}/projects?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${grotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
      </head>
      <body className="bg-charcoal font-sans text-cream antialiased">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
