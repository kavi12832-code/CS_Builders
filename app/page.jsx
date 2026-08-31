import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, MessageCircle } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import StatsCounter from "@/components/StatsCounter";
import MapEmbed from "@/components/MapEmbed";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import {
  projects,
  services,
  testimonials,
  whyHosur,
  marqueeItems,
  site,
  telLink,
  waLink,
} from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* 1 — Cinematic Hero */}
      <Hero />

      {/* Gold marquee ribbon */}
      <div className="relative overflow-hidden border-y border-gold/15 bg-ink py-4" aria-hidden>
        <div className="flex w-max animate-marquee gap-10">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 whitespace-nowrap font-grotesk text-[11px] font-medium uppercase tracking-[0.35em] text-gold/70"
            >
              {item}
              <span className="text-gold/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2 — Featured Projects */}
      <section className="py-24" aria-label="Featured projects">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              align="left"
              kicker="Signature Addresses"
              title="Communities We're Proud to Put Our Name On"
              description="Four landmark developments across Hosur's most promising corridors — each delivered with clean titles and complete infrastructure."
            />
            <Reveal delay={0.1}>
              <Link href="/projects" className="btn-outline shrink-0 !py-3 text-xs">
                View All Projects <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.slice(0, 2).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {projects.slice(2).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i + 2} />
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Why Invest in Hosur */}
      <section className="relative overflow-hidden bg-ink py-24" aria-label="Why invest in Hosur">
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-gold/[0.05] blur-[100px]" aria-hidden />
        <div className="container-x">
          <SectionHeading
            kicker="The Opportunity"
            title="Why Hosur, Why Now"
            description="Bengaluru's overflow, an industrial engine and 'Little England' weather — Hosur is South India's most compelling land story."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyHosur.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="h-full">
                <div className="group h-full rounded-2xl border border-[#dee7f2] bg-matte p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/30">
                  <span className="font-display text-5xl text-gold/20 transition-colors group-hover:text-gold/40">
                    0{i + 1}
                  </span>
                  <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-lg border border-gold/25 bg-gold/[0.08] text-gold">
                    <Icon name={item.icon} size={20} strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-cream">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Company Highlights */}
      <section className="py-24" aria-label="Company highlights">
        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                kicker="Company Highlights"
                title="Fifteen Years of Keeping Every Promise"
                description="From a single layout in 2011 to Hosur's most trusted full-spectrum developer — our growth has been built one honest transaction at a time."
              />
              <Reveal delay={0.15}>
                <ul className="mt-8 space-y-4">
                  {[
                    "Documentation-first sales — EC, patta & DTCP approval shown upfront",
                    "In-house engineering team for roads, drainage & landscaping",
                    "Dedicated after-sales & registration support desk",
                    "Over 60% of new sales arrive through customer referrals",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-cream/85">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.25}>
                <Link href="/about" className="btn-gold mt-9">
                  Our Story <ArrowRight size={15} />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#dee7f2]">
                  <Image
                    src="/assets/gallery/landscape.jpg"
                    alt="Green landscape around Hosur developed by CS Promoters"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-4 hidden max-w-xs rounded-2xl border border-gold/20 bg-panel p-5 shadow-2xl sm:block md:-left-10">
                  <p className="font-display text-lg leading-snug text-cream">
                    "Land is the only asset they stopped manufacturing."
                  </p>
                  <p className="mt-2 font-grotesk text-[10px] uppercase tracking-[0.25em] text-gold">
                    Chandra Shekar N · Proprietor
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="mt-20">
            <StatsCounter />
          </div>
        </div>
      </section>

      {/* 5 — Luxury Services */}
      <section className="bg-ink py-24" aria-label="Services">
        <div className="container-x">
          <SectionHeading
            kicker="What We Do"
            title="A Full Spectrum of Land & Living"
            description="Six specialisations, one standard of excellence — from your first plot to your forever villa."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Testimonials */}
      <section className="py-24" aria-label="Testimonials">
        <div className="container-x">
          <SectionHeading
            kicker="Word of Mouth"
            title="The Families Behind Our Foundations"
            description="1,500+ families have put their savings in our hands. Here's what a few of them say."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 7 — Location Map */}
      <section className="relative bg-ink py-24" aria-label="Location map">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                align="left"
                kicker="Find Us"
                title="At the Heart of Hosur's Growth Story"
                description="Our experience centre sits on Bagalur Main Road — minutes from every project we build. Walk in for a coffee and a master plan."
              />
              <Reveal delay={0.15}>
                <div className="mt-8 space-y-4">
                  <p className="flex items-start gap-3 text-sm text-cream/85">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                    {site.address.line1}, {site.address.line2}, {site.address.line3},{" "}
                    {site.address.state} — {site.address.pincode}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a href={telLink} className="chip transition-colors hover:border-gold/40 hover:text-gold-soft">
                      <Phone size={13} className="text-gold" /> {site.phoneDisplay}
                    </a>
                    <a
                      href={waLink("Hi CS Promoters! Please share your office location and available slots for a site visit.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chip transition-colors hover:border-gold/40 hover:text-gold-soft"
                    >
                      <MessageCircle size={13} className="text-gold" /> WhatsApp for directions
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <MapEmbed className="h-[420px]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8 — Contact CTA */}
      <CTASection />
    </>
  );
}
