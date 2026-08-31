import Image from "next/image";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import BookingForm from "@/components/BookingForm";
import MapEmbed from "@/components/MapEmbed";
import Reveal from "@/components/Reveal";
import { site, telLink, mailLink, waLink } from "@/data/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact CS Promoters & Builders — call +91 63852 35556, WhatsApp, or visit our experience centre on Bagalur Main Road, Hosur. Book free site visits daily 9 AM – 7 PM.",
  alternates: { canonical: "/contact" },
};

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    lines: [site.phoneDisplay, `${site.phone2Display} · 9 AM – 7 PM`],
    action: { label: "Call Now", href: telLink },
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    lines: [site.phoneDisplay, "Replies within minutes"],
    action: {
      label: "Open WhatsApp",
      href: waLink("Hi CS Promoters! I'd like to know more about your projects in Hosur."),
      external: true,
    },
  },
  {
    icon: Mail,
    title: "Email",
    lines: [site.email, "For documents & detailed quotes"],
    action: { label: "Write to Us", href: mailLink },
  },
  {
    icon: MapPin,
    title: "Experience Centre",
    lines: [
      `${site.address.line2}, ${site.address.line3}`,
      `${site.address.state} — ${site.address.pincode}`,
    ],
    action: {
      label: "Get Directions",
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`,
      external: true,
    },
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Let's Talk About Your Land"
        description="Call, WhatsApp, email or simply walk in — our founding team still answers first-time buyers personally."
        image="/assets/about/office.jpg"
        breadcrumb="Contact"
      />

      {/* Contact cards */}
      <section className="py-20" aria-label="Contact options">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-[#dee7f2] bg-matte p-7 transition-colors duration-300 hover:border-gold/30">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.08] text-gold">
                  <c.icon size={22} strokeWidth={1.6} />
                </span>
                <h2 className="mt-5 font-display text-xl text-cream">{c.title}</h2>
                <p className="mt-2 text-sm font-medium text-cream/85">{c.lines[0]}</p>
                <p className="text-xs text-mist">{c.lines[1]}</p>
                <a
                  href={c.action.href}
                  {...(c.action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="btn-outline mt-auto w-fit !px-5 !py-2.5 pt-0 text-xs"
                  style={{ marginTop: "1.25rem" }}
                >
                  {c.action.label}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Booking + Map */}
      <section className="bg-ink py-20" aria-label="Book site visit">
        <div className="container-x">
          <SectionHeading
            kicker="Site Visit Booking"
            title="See the Land. Feel the Difference."
            description="Reserve a free guided visit — we'll plan the route, arrange pickup, and walk you through every document on site."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal className="h-full">
              <div className="h-full rounded-2xl border border-[#dee7f2] bg-matte p-7 sm:p-9">
                <BookingForm />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <div className="flex h-full flex-col gap-6">
                <MapEmbed className="min-h-[300px] flex-1" />
                <div className="flex items-center gap-4 rounded-2xl border border-[#dee7f2] bg-matte p-6">
                  <Clock size={20} className="shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-semibold text-cream">{site.workingHours}</p>
                    <p className="text-xs text-mist">
                      Site visits run all week — sunrise slots available on request.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Office gallery */}
      <section className="py-20" aria-label="Office gallery">
        <div className="container-x">
          <SectionHeading
            kicker="Our Doors Are Open"
            title="Meet Us in Person at the Experience Centre"
            description="Walk into our Bagalur office — the Proprietor and the team meet every buyer personally. Master plans, approvals and filter coffee are always ready."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              { src: "/assets/about/founder.jpg", alt: "Mr. Chandra Shekar N — Proprietor, CS Promoters & Builders" },
              { src: "/assets/about/office.jpg", alt: "CS Promoters experience centre, Bagalur, Hosur" },
            ].map((img, i) => (
              <Reveal key={img.src} delay={i * 0.08}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#dee7f2]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
