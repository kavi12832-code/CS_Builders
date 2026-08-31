import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { services, waLink } from "@/data/site";

export const metadata = {
  title: "Services",
  description:
    "Services by CS Promoters & Builders — residential plots, premium villas, DTCP approved sites, apartments, farm lands & commercial properties in Hosur.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        kicker="Our Services"
        title="Six Ways We Help You Own Hosur"
        description="From a first 600 sq.ft plot to a signature villa or commercial frontage — one team, one standard, one promise of clean titles."
        image="/assets/gallery/road-lights.jpg"
        breadcrumb="Services"
      />

      <section className="py-24" aria-label="Services detail">
        <div className="container-x space-y-20">
          {services.map((s, i) => (
            <div
              key={s.id}
              className={`grid items-center gap-10 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#dee7f2]">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-ink/70 text-gold backdrop-blur">
                    <Icon name={s.icon} size={22} strokeWidth={1.6} />
                  </span>
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="font-grotesk text-xs font-medium uppercase tracking-[0.3em] text-gold">
                    0{i + 1} — Service
                  </p>
                  <h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">{s.title}</h2>
                  <p className="mt-5 leading-relaxed text-mist">{s.description}</p>
                  <ul className="mt-7 space-y-3">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-sm text-cream/85">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/15 text-gold">
                          <Check size={12} />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(`Hi CS Promoters! I'd like details about your ${s.title} offerings in Hosur.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-gold-soft"
                  >
                    Enquire about {s.title.toLowerCase()} <ArrowRight size={15} />
                  </a>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-ink py-24" aria-label="Our process">
        <div className="container-x">
          <SectionHeading
            kicker="The CS Way"
            title="From First Call to Final Registration"
            description="A five-step journey refined over 1,500+ transactions — designed so you always know what happens next."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["Discovery Call", "Tell us your budget and dream; we shortlist what truly fits."],
              ["Site Visit", "Walk the land with us — verify boundaries, roads and documents on the spot."],
              ["Document Review", "Take the EC, patta & approvals to your own lawyer. We insist on it."],
              ["Registration", "Same-day registration at the SRO with our documentation desk assisting."],
              ["Lifetime Support", "Resale guidance, construction referrals and community updates — forever."],
            ].map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.07} className="h-full">
                <div className="relative h-full rounded-2xl border border-[#dee7f2] bg-matte p-6">
                  <span className="font-display text-3xl text-gold/30">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-base text-cream">{title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-mist">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="One Call Covers It All"
        subtitle="Plots, villas, farmland or commercial — start with a ten-minute conversation and leave with a clear shortlist."
      />
    </>
  );
}
