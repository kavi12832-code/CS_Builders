import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  ArrowUpRight,
} from "lucide-react";
import { site, navLinks, projects, telLink, mailLink, waLink } from "@/data/site";

const socials = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#e2eaf4] bg-ink">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-block" aria-label="CS Promoters & Builders — Home">
            <Image
              src="/assets/brand/cs-logo-official.jpg"
              alt="CS Promoters & Builders"
              width={330}
              height={174}
              className="h-16 w-auto rounded-md"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
            Since {site.established}, CS Promoters &amp; Builders has crafted DTCP-approved
            layouts, premium villas and landmark communities across Hosur — built on clean
            titles, honest pricing and engineering discipline.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d5e0ec] text-mist transition-all hover:border-gold/50 hover:text-gold"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-grotesk text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Explore
          </h4>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-cream"
                >
                  {l.label}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Projects */}
        <div>
          <h4 className="font-grotesk text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Our Projects
          </h4>
          <ul className="mt-5 space-y-3">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-cream"
                >
                  {p.name}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/upcoming-projects"
                className="text-sm font-medium text-gold/90 transition-colors hover:text-gold"
              >
                Upcoming Projects →
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-grotesk text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Reach Us
          </h4>
          <ul className="mt-5 space-y-4 text-sm text-mist">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>
                {site.address.line2}, {site.address.line3},
                <br />
                {site.address.state} — {site.address.pincode}
              </span>
            </li>
            <li>
              <a href={telLink} className="flex gap-3 transition-colors hover:text-cream">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailLink} className="flex gap-3 transition-colors hover:text-cream">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
              {site.workingHours}
            </li>
          </ul>
          <a
            href={waLink("Hi CS Promoters! I'd like to know more about your projects in Hosur.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-6 !px-5 !py-2.5 text-xs"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-[#e2eaf4]">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist/70 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="max-w-xl text-center md:text-right">
            All layouts are DTCP approved. Buyers are advised to verify all documents
            independently before purchase.
          </p>
        </div>
      </div>
    </footer>
  );
}
