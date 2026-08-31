import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/site";

export const metadata = {
  title: "Projects",
  description:
    "Current projects by CS Promoters & Builders — Adharsta Bhoomi, Golden Avenue, Delight Residency & Blossom Villas. DTCP approved plots and premium villas in Bagalur, Hosur.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="Our Projects"
        title="Landmarks Across Hosur"
        description="Plots, villas and communities currently open for booking — every one DTCP approved, infrastructure-complete and ready for your site visit."
        image="/assets/projects/adharsta-aerial.jpg"
        breadcrumb="Projects"
      />

      <section className="py-24" aria-label="All projects">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>

          {/* Upcoming teaser */}
          <Reveal delay={0.1}>
            <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-gold/20 bg-gradient-to-r from-panel to-matte p-8 md:flex-row md:items-center md:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.08] text-gold">
                  <Clock3 size={22} />
                </span>
                <div>
                  <p className="kicker !tracking-[0.25em]">Also Selling</p>
                  <h3 className="mt-2 font-display text-2xl text-cream">
                    Sri Sai Brindhavanam &amp; NJR Pride — Two More Signature Addresses
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist">
                    The grand-arched gated plots of Sri Sai Brindhavanam and the 2 &amp; 3 BHK
                    luxury apartments of NJR Pride at Ganga Nagar are open for booking now.
                  </p>
                </div>
              </div>
              <Link href="/upcoming-projects" className="btn-gold shrink-0">
                Preview Upcoming <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Can't Decide? Walk Them All in One Day."
        subtitle="Book a guided portfolio tour — our team drives you through every live project so you can compare land, width of roads and neighbourhood for yourself."
      />
    </>
  );
}
