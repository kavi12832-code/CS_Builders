"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/data/site";

export default function StatsCounter() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".stat-value").forEach((el) => {
        const end = parseInt(el.dataset.value, 10);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString("en-IN");
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#dee7f2] bg-[#eaf1f9] lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-2 bg-white px-6 py-10 text-center">
          <span className="font-display text-4xl text-gold sm:text-5xl">
            <span className="stat-value" data-value={s.value}>0</span>
            {s.suffix}
          </span>
          <span className="font-grotesk text-[11px] font-medium uppercase tracking-[0.25em] text-mist">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}
