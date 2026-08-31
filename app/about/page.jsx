import Image from "next/image";
import { Eye, Target, Quote } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Timeline from "@/components/Timeline";
import StatsCounter from "@/components/StatsCounter";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { coreValues, site, teamMembers } from "@/data/site";

export const metadata = {
  title: "About Us",
  description:
    "The story of CS Promoters & Builders — founded in 2011 in Hosur by C. Senthil Kumar. 15+ years, 25+ projects, 1,500+ happy families across Bagalur, Hosur.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About Us"
        title="Built on Land. Raised on Trust."
        description="The story of how a one-man promise in Hosur grew into the region's most trusted name in plotted development and villa living."
        image="/assets/hero/aerial-dusk.jpg"
        breadcrumb="About"
      />

      {/* Founder Story */}
      <section className="py-24" aria-label="Founder story">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#dee7f2]">
                <Image
                  src="/assets/about/founder.jpg"
                  alt="Mr. Chandra Shekar N, Proprietor of CS Promoters & Builders"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-display text-xl text-cream">Mr. Chandra Shekar N</p>
                  <p className="font-grotesk text-[10px] uppercase tracking-[0.3em] text-gold">
                    Proprietor, CS Promoters &amp; Builders
                  </p>
                </div>
              </div>
              <span className="absolute -right-4 -top-4 h-24 w-24 rounded-2xl border border-gold/20" aria-hidden />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              kicker="The Proprietor's Story"
              title="A Name Built on Integrity"
            />
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-sm leading-relaxed text-mist sm:text-base">
                <p>
                  <span className="text-cream">Mr. Chandra Shekar N</span>, the visionary
                  Proprietor of CS Promoters &amp; Builders, has been a driving force in
                  Hosur's real estate industry with a single mission — to create
                  trusted, value-driven and customer-centric projects in Hosur and beyond.
                </p>
                <p>
                  With years of experience and a strong reputation for integrity, he has
                  grown CS Promoters &amp; Builders into a name synonymous with{" "}
                  <span className="text-cream">quality, transparency and reliability</span>{" "}
                  — spanning residential plots, premium villas, DTCP-approved sites,
                  apartments, farm lands and commercial properties.
                </p>
                <p>
                  For him, buying a property is more than a transaction — it is about
                  building dreams, creating security and securing long-term value. That
                  is why the team handles every step, from identifying the right
                  location to ensuring complete legal compliance, so every customer can
                  invest with confidence. His core values remain as they began:{" "}
                  <span className="text-gold-soft">Integrity, Quality, Transparency and Trust.</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ink py-24" aria-label="Company timeline">
        <div className="container-x">
          <SectionHeading
            kicker="Our Journey"
            title="A Timeline of Kept Promises"
            description="From 40 plots to 600+ acres — the milestones that shaped CS Promoters & Builders."
          />
          <div className="mt-16">
            <Timeline />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24" aria-label="Vision and mission">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-2xl border border-gold/20 bg-gradient-to-br from-panel to-matte p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.08] text-gold">
                <Eye size={22} strokeWidth={1.6} />
              </div>
              <h3 className="mt-6 font-display text-3xl text-cream">Our Vision</h3>
              <p className="mt-4 leading-relaxed text-mist">
                To be the most trusted and innovative real estate brand in Hosur,
                delivering world-class plots, villas, apartments, and commercial spaces —
                creating sustainable, connected communities while preserving Hosur's
                natural charm, and setting new benchmarks in transparency, quality, and
                customer trust.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-2xl border border-[#dee7f2] bg-matte p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.08] text-gold">
                <Target size={22} strokeWidth={1.6} />
              </div>
              <h3 className="mt-6 font-display text-3xl text-cream">Our Mission</h3>
              <p className="mt-4 leading-relaxed text-mist">
                To provide diverse real estate solutions — from affordable plots to
                premium villas and commercial hubs — built on quality, sustainability,
                and timely delivery, while upholding transparency, innovation and
                eco-friendly practices that contribute to Hosur's growth as a modern,
                smart and inclusive city.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-ink py-24" aria-label="Core values">
        <div className="container-x">
          <SectionHeading
            kicker="What We Stand For"
            title="Four Values, Zero Exceptions"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-[#dee7f2] bg-matte p-7 transition-all duration-500 hover:border-gold/30">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-gold/25 bg-gold/[0.08] text-gold">
                    <Icon name={v.icon} size={20} strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-5 font-display text-lg text-cream">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-16">
            <StatsCounter />
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24" aria-label="Leadership team">
        <div className="container-x">
          <SectionHeading
            kicker="Leadership"
            title="Meet the Team Behind CS Promoters"
            description="Our dedicated marketing team keeps your property journey smooth, transparent and rewarding — while our construction experts bring every project to life with precision and quality."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.07}>
                <div className="group relative overflow-hidden rounded-2xl border border-[#dee7f2] bg-matte shadow-[0_10px_30px_-18px_rgba(15,45,90,0.15)]">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={m.image}
                      alt={`${m.name} — ${m.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-display text-lg text-cream">{m.name}</p>
                    <p className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
                      {m.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Philosophy */}
      <section className="py-24" aria-label="Construction philosophy">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              kicker="How We Build"
              title="Construction as a Craft, Not a Commodity"
              description="Every CS villa and layout passes through a non-negotiable engineering ritual before it carries our name."
            />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-5">
                {[
                  ["Soil-first engineering", "Every site begins with geotechnical testing — foundations are designed for the land, not the other way around."],
                  ["Branded materials only", "Grade-certified steel and cement from named manufacturers, verified at every pour with cube testing."],
                  ["Three-stage quality audits", "Independent inspections at foundation, structure and finishing — with reports any customer can request."],
                  ["Infrastructure before marketing", "Roads, drainage, water lines and lighting are completed before a single plot is advertised as ready."],
                ].map(([title, text], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 font-grotesk text-xs font-semibold text-gold">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-cream">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-mist">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="grid gap-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#dee7f2]">
                <Image
                  src="/assets/projects/blossom-villas.jpg"
                  alt="Finished villa by CS Promoters & Builders"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="rounded-2xl border border-gold/15 bg-panel p-7">
                <Quote size={24} className="text-gold/40" aria-hidden />
                <p className="mt-3 font-display text-lg leading-relaxed text-cream/90">
                  "A building carries its builder's signature forever. We sign only work
                  we would hand to our own children."
                </p>
                <p className="mt-3 font-grotesk text-[10px] uppercase tracking-[0.25em] text-gold">
                  The CS Construction Charter
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Meet the Team Behind the Land"
        subtitle="Visit our Bagalur experience centre — walk the master plans, verify the documents, and meet the people who will take your call for the next thirty years."
      />
    </>
  );
}
