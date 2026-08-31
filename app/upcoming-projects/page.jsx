import Image from "next/image";
import Link from "next/link";
import { Bell, MapPin, CalendarClock, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { upcomingProjects, waLink } from "@/data/site";

export const metadata = {
  title: "Upcoming Projects",
  description:
    "Upcoming launches by CS Promoters & Builders — Sunrise Enclave plotted community, Crown Orchards managed farmlands & Meridian Heights apartments. Priority registration open.",
  alternates: { canonical: "/upcoming-projects" },
};

export default function UpcomingProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="Now Booking"
        title="Tomorrow's Addresses, Today"
        description="Sri Sai Brindhavanam and NJR Pride are taking shape right now — priority members receive first pick of plots and homes, and launch-day pricing."
        image="/assets/gallery/landscape.jpg"
        breadcrumb="Upcoming Projects"
      />

      <section className="py-24" aria-label="Upcoming projects list">
        <div className="container-x space-y-10">
          {upcomingProjects.map((p, i) => (
            <Reveal key={p.id} delay={0.05}>
              <article
                className={`group grid overflow-hidden rounded-2xl border border-[#dee7f2] bg-matte transition-colors duration-500 hover:border-gold/30 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent lg:bg-gradient-to-r" />
                  <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full border border-gold/30 bg-ink/70 px-3.5 py-1.5 text-[11px] font-semibold text-gold-soft backdrop-blur">
                    <CalendarClock size={12} /> {p.launch}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-12">
                  <p className="kicker">{p.type}</p>
                  <h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">{p.name}</h2>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-mist">
                    <MapPin size={14} className="text-gold/70" /> {p.location}
                  </p>
                  <p className="mt-5 leading-relaxed text-mist">{p.description}</p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <a
                      href={waLink(`Hi CS Promoters! Please notify me when ${p.name} launches. I'd like early-bird allocation details.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold !py-3 text-xs"
                    >
                      <Bell size={14} /> Notify Me at Launch
                    </a>
                    <Link href="/contact" className="btn-outline !py-3 text-xs">
                      Talk to Sales <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Priority registration explainer */}
      <section className="bg-ink py-20" aria-label="Priority registration">
        <div className="container-x">
          <SectionHeading
            kicker="Priority Registration"
            title="How Early Birds Get the Best Square Feet"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["01", "Register Interest Free", "A simple WhatsApp message adds you to the priority list — no payment, no paperwork, no obligation."],
              ["02", "Preview Before Launch", "Priority members tour the land with the founder team weeks before public advertising begins."],
              ["03", "First Pick, Launch Price", "Choose your plot or villa first — at launch-day pricing that rises with each sales milestone."],
            ].map(([num, title, text], i) => (
              <Reveal key={num} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-[#dee7f2] bg-matte p-8">
                  <span className="font-display text-4xl text-gold/30">{num}</span>
                  <h3 className="mt-4 font-display text-xl text-cream">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Be First Through the Gate"
        subtitle="Join the priority list for Sri Sai Brindhavanam &amp; NJR Pride with a single message."
      />
    </>
  );
}
