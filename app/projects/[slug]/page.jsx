import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  BadgeCheck,
  ArrowRight,
  Download,
  MessageCircle,
  Check,
  Ruler,
  LandPlot,
  IndianRupee,
  Landmark,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Gallery from "@/components/Gallery";
import MapEmbed from "@/components/MapEmbed";
import BookingForm from "@/components/BookingForm";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { projects, site, waLink } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.type} in ${project.location}`,
    description: `${project.name} by CS Promoters & Builders: ${project.type} at ${project.location}, Hosur. ${project.sizes}, from ${project.priceFrom}. ${project.approval}. Book a free site visit.`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} | ${site.name}`,
      description: project.description.slice(0, 160),
      images: [{ url: project.hero, width: 1200, height: 630, alt: project.name }],
    },
  };
}

function projectJsonLd(project) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: project.name,
    image: [`${site.url}${project.hero}`],
    description: project.description,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: project.priceFrom,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: site.name, telephone: site.phoneDisplay },
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== slug).slice(0, 2);
  const facts = [
    { icon: MapPin, label: "Location", value: project.location },
    { icon: LandPlot, label: "Extent", value: `${project.acres} · ${project.units}` },
    { icon: Ruler, label: "Sizes", value: project.sizes },
    { icon: IndianRupee, label: "Starting", value: project.priceFrom },
    { icon: Landmark, label: "Approvals", value: project.approval },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(project)) }}
      />

      {/* Hero banner */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden pb-16 pt-40" aria-label={project.name}>
        <Image
          src={project.hero}
          alt={`${project.name} — hero view`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-ink/40 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-5 font-grotesk text-[11px] uppercase tracking-[0.25em] text-mist">
            <Link href="/" className="transition-colors hover:text-gold">Home</Link>
            <span className="mx-2 text-gold/60">/</span>
            <Link href="/projects" className="transition-colors hover:text-gold">Projects</Link>
            <span className="mx-2 text-gold/60">/</span>
            <span className="text-gold">{project.name}</span>
          </nav>
          <Reveal y={24}>
            <p className="kicker">{project.type} · {project.status}</p>
            <h1 className="mt-3 font-display text-5xl leading-none text-cream sm:text-6xl lg:text-7xl">
              {project.name}
            </h1>
            <p className="mt-3 max-w-xl font-display text-lg text-gold-soft">
              {project.tagline}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-cream/80">
              <MapPin size={15} className="text-gold" /> {project.location}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quick facts bar */}
      <section className="border-y border-[#dee7f2] bg-ink" aria-label="Quick facts">
        <div className="container-x grid grid-cols-2 gap-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
          {facts.map((f) => (
            <div key={f.label} className="flex items-start gap-3">
              <f.icon size={18} className="mt-1 shrink-0 text-gold" strokeWidth={1.6} />
              <div>
                <p className="font-grotesk text-[10px] uppercase tracking-[0.25em] text-mist">{f.label}</p>
                <p className="mt-1 text-sm font-semibold text-cream">{f.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Overview */}
      <section className="py-20" aria-label="Overview">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              align="left"
              kicker="Overview"
              title={`Why ${project.name}`}
            />
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed text-mist">{project.description}</p>
              <ul className="mt-8 space-y-3.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-cream/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <Check size={12} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="glass sticky top-28 rounded-2xl p-7">
              <p className="kicker !tracking-[0.25em]">Starting At</p>
              <p className="mt-2 font-display text-4xl text-cream">{project.priceFrom}</p>
              <p className="mt-1 text-sm text-mist">{project.priceNote}</p>
              <div className="mt-5 flex items-center gap-2 text-xs text-emerald-300">
                <BadgeCheck size={14} /> {project.approval}
              </div>
              <div className="mt-6 space-y-3">
                <Link href="#book-visit" className="btn-gold w-full !py-3.5 text-sm">
                  Book Site Visit
                </Link>
                <a
                  href={waLink(`Hi CS Promoters! I'm interested in ${project.name} (${project.location}). Please share the price list and availability.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full !py-3.5 text-sm"
                >
                  <MessageCircle size={15} /> Get Price List on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-ink py-20" aria-label="Photo gallery">
        <div className="container-x">
          <SectionHeading
            kicker="Gallery"
            title="See It Before You Walk It"
            description="Actual site photography — click any image to view full screen."
          />
          <div className="mt-12">
            <Gallery images={project.gallery} title={`${project.name} gallery`} />
          </div>
        </div>
      </section>

      {/* Master Plan */}
      <section className="py-20" aria-label="Master plan">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                kicker="Master Plan"
                title="Engineered Down to the Last Square Foot"
                description="Vaastu-aligned orientations, optimised road widths and green buffers — the master plan is available for your independent verification."
              />
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={waLink(`Hi CS Promoters! Please share the master plan PDF for ${project.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold !py-3 text-xs"
                  >
                    <Download size={15} /> Request Master Plan PDF
                  </a>
                  <Link href="#book-visit" className="btn-outline !py-3 text-xs">
                    Discuss on a Site Visit <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#dee7f2]">
                <Image
                  src={project.masterPlan}
                  alt={`${project.name} master plan`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-ink py-20" aria-label="Amenities">
        <div className="container-x">
          <SectionHeading
            kicker="Amenities"
            title="Everything In Place From Day One"
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {project.amenities.map((a, i) => (
              <Reveal key={a.label} delay={i * 0.04}>
                <div className="flex items-center gap-4 rounded-xl border border-[#dee7f2] bg-matte p-5 transition-colors duration-300 hover:border-gold/30">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-gold/[0.08] text-gold">
                    <Icon name={a.icon} size={18} strokeWidth={1.6} />
                  </span>
                  <p className="text-sm font-medium text-cream/90">{a.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20" aria-label="Pricing">
        <div className="container-x">
          <SectionHeading
            kicker="Pricing"
            title="Transparent, All-Inclusive & Negotiation-Free"
            description="One honest price sheet for everyone — the same rate your neighbour pays is the rate you pay."
          />
          <Reveal delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-2xl border border-[#dee7f2]">
              <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-4 border-b border-[#dee7f2] bg-panel px-6 py-4 font-grotesk text-[10px] font-semibold uppercase tracking-[0.22em] text-mist sm:grid-cols-[1.6fr_1.2fr_1fr_0.6fr]">
                <span>Configuration</span>
                <span>Facing</span>
                <span>Guide Price</span>
                <span className="hidden sm:block" />
              </div>
              {project.pricing.map((row) => (
                <div
                  key={row.unit}
                  className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-4 border-b border-[#e4ecf5] bg-matte px-6 py-5 text-sm transition-colors last:border-0 hover:bg-panel sm:grid-cols-[1.6fr_1.2fr_1fr_0.6fr]"
                >
                  <span className="font-medium text-cream">{row.unit}</span>
                  <span className="text-mist">{row.facing}</span>
                  <span className="font-semibold text-gold-soft">{row.price}</span>
                  <a
                    href={waLink(`Hi CS Promoters! Please quote availability for ${row.unit} in ${project.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 text-xs font-medium text-gold transition-colors hover:text-gold-soft sm:inline-flex"
                  >
                    Enquire <ArrowRight size={12} />
                  </a>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-center text-xs text-mist/70">
              Prices exclude registration &amp; statutory charges. Bank loans arranged via
              leading nationalised &amp; private banks.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Location + Booking */}
      <section id="book-visit" className="scroll-mt-24 bg-ink py-20" aria-label="Location and booking">
        <div className="container-x">
          <SectionHeading
            kicker="Visit Us"
            title={`Experience ${project.name} in Person`}
            description="Photographs flatter; the land doesn't need to. Book a free guided visit — pickup and drop included across Hosur."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal className="h-full">
              <MapEmbed query={project.mapQuery} className="h-full min-h-[420px]" />
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <div className="h-full rounded-2xl border border-[#dee7f2] bg-matte p-7 sm:p-9">
                <p className="kicker !tracking-[0.25em]">Site Visit Booking</p>
                <h3 className="mt-2 font-display text-2xl text-cream">Reserve Your Slot</h3>
                <div className="mt-6">
                  <BookingForm defaultProject={project.name} />
                </div>
              </div>
            </Reveal>
          </div>
          {/* WhatsApp CTA strip */}
          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-7 sm:flex-row">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#22c064] text-white">
                  <MessageCircle size={22} />
                </span>
                <div>
                  <p className="font-display text-lg text-cream">Prefer to chat first?</p>
                  <p className="text-sm text-mist">Our team replies on WhatsApp within minutes, 9 AM – 7 PM.</p>
                </div>
              </div>
              <a
                href={waLink(`Hi CS Promoters! I'd like to know more about ${project.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold !bg-none !py-3 text-xs"
                style={{ background: "linear-gradient(115deg,#3ddc74,#22c064)", boxShadow: "0 8px 30px -8px rgba(34,192,100,.5)" }}
              >
                <MessageCircle size={15} /> WhatsApp About {project.name}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related projects */}
      <section className="py-20" aria-label="More projects">
        <div className="container-x">
          <SectionHeading kicker="Keep Exploring" title="More Addresses to Consider" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {others.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
