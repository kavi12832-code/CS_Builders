"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { BadgeCheck, ShieldCheck, Award, ChevronDown } from "lucide-react";
import { heroImages, site } from "@/data/site";

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // subtle parallax on scroll
      gsap.to(".hero-bg", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative flex min-h-[92vh] items-center overflow-hidden pt-20" aria-label="Hero">
      {/* Full-bleed background image */}
      <div className="hero-bg absolute inset-0 z-0 overflow-hidden">
        <Image
          src={heroImages.aerial}
          alt="Hosur landmark aerial view and premium real estate corridor"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark cinematic gradient overlays to keep text ultra-sharp and legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/40" />
      </div>

      <div className="hero-content relative z-10 container-x max-w-5xl pb-24 pt-16 lg:pb-32">
        <div>
          {/* Eyebrow badge - Pure White & Blue */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/40 bg-black/50 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="font-grotesk text-xs font-semibold uppercase tracking-[0.22em] text-blue-300">
              {site.name} · Since {site.established}
            </span>
          </motion.div>

          {/* Main Title - White and Blue text directly over the full image */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.2rem] lg:leading-[1.1]"
          >
            Premium Plots &amp; Villas in{" "}
            <span className="text-blue-400">
              Hosur&apos;s Golden Corridor.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-slate-100 sm:text-lg"
          >
            For fifteen years, families have trusted us with the most important square feet
            of their lives. DTCP-approved layouts, architect-designed villas and land that
            only grows more precious — in the heart of Bagalur, Hosur.
          </motion.p>

          {/* CTA Buttons - Blue & White */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="btn-gold !bg-blue-600 hover:!bg-blue-700 !text-white !font-bold shadow-lg shadow-blue-600/30"
            >
              Explore Projects
            </Link>
            <a
              href="https://wa.me/916385235556?text=Hi%20CS%20Promoters!%20I'd%20like%20to%20book%20a%20free%20site%20visit."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-black/40 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-blue-400 hover:bg-black/60 hover:text-blue-300"
            >
              Book Site Visit
            </a>
          </motion.div>

          {/* Value Badges - White & Blue */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {[
              { icon: BadgeCheck, label: "DTCP Approved" },
              { icon: ShieldCheck, label: "Clear Titles" },
              { icon: Award, label: "15+ Years of Trust" },
            ].map((b) => (
              <span
                key={b.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md shadow-sm"
              >
                <b.icon size={15} className="text-blue-400" /> {b.label}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-hidden
      >
        <span className="font-grotesk text-[10px] uppercase tracking-[0.3em] text-slate-300">Scroll</span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <span className="h-2 w-1 rounded-full bg-blue-400 animate-scroll-dot" />
        </span>
        <ChevronDown size={14} className="text-blue-400" />
      </motion.div>
    </section>
  );
}
