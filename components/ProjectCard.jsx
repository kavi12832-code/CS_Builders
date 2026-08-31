import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const STATUS_STYLES = {
  "Now Selling": "bg-emerald-500/15 text-emerald-300 border-emerald-400/20",
  "New Launch": "bg-gold/15 text-gold-soft border-gold/25",
  "Ready to Move": "bg-sky-500/15 text-sky-300 border-sky-400/20",
};

export default function ProjectCard({ project, index = 0 }) {
  return (
    <Reveal delay={index * 0.08}>
      <Link
        href={`/projects/${project.slug}`}
        className="group relative block overflow-hidden rounded-2xl border border-[#dee7f2] bg-matte transition-all duration-500 hover:border-gold/40 hover:shadow-[0_20px_60px_-20px_rgba(199,161,92,0.35)]"
      >
        <div className="relative aspect-[16/11] overflow-hidden">
          <Image
            src={project.hero}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <span
            className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
              STATUS_STYLES[project.status] || "bg-[#eaf1f9] text-cream border-[#cbd9e9]"
            }`}
          >
            {project.status}
          </span>
          <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink/60 text-gold opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="p-6">
          <p className="font-grotesk text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
            {project.type}
          </p>
          <h3 className="mt-2 font-display text-2xl text-cream transition-colors group-hover:text-gold-soft">
            {project.name}
          </h3>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-mist">
            <MapPin size={14} className="text-gold/70" /> {project.location}
          </p>
          <div className="mt-4 flex items-end justify-between border-t border-[#dee7f2] pt-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-mist/70">Starting at</p>
              <p className="font-display text-lg text-cream">{project.priceFrom}</p>
            </div>
            <p className="text-xs text-mist/80">{project.sizes}</p>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
