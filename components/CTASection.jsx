import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { site, telLink, waLink } from "@/data/site";

export default function CTASection({
  title = "Your Land. Your Legacy. Let's Begin.",
  subtitle = "Speak directly with our founding team — no brokers, no pressure. Site visits run every day of the week.",
}) {
  return (
    <section className="relative overflow-hidden py-24" aria-label="Contact CTA">
      {/* gold radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.07] blur-[120px]"
        aria-hidden
      />
      <div className="container-x relative flex flex-col items-center gap-8 text-center">
        <Reveal>
          <span className="kicker">Begin Your Journey</span>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-cream sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-mist">{subtitle}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={telLink} className="btn-gold">
              <Phone size={16} /> Call {site.phoneDisplay}
            </a>
            <a
              href={waLink("Hi CS Promoters! I'd like to book a free site visit this weekend.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.25}>
          <a
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-gold/90 transition-colors hover:text-gold"
          >
            or explore all projects
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
