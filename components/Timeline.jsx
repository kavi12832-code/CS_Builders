"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/site";

export default function Timeline() {
  return (
    <div className="relative mx-auto max-w-4xl">
      {/* central spine */}
      <span className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-gold/60 via-[#d5e0ec] to-transparent md:left-1/2" aria-hidden />
      <ol className="space-y-12">
        {timeline.map((item, i) => {
          const left = i % 2 === 0;
          return (
            <li key={item.year} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`ml-14 md:ml-0 md:w-[calc(50%-3rem)] ${
                  left ? "md:mr-auto md:text-right" : "md:ml-auto"
                }`}
              >
                <span className="font-display text-4xl text-gold/90 sm:text-5xl">{item.year}</span>
                <h3 className="mt-2 font-display text-xl text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{item.text}</p>
              </motion.div>
              {/* node */}
              <span
                className="absolute left-5 top-2 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-1/2"
                aria-hidden
              >
                <span className="absolute h-3 w-3 rounded-full bg-gold" />
                <span className="absolute h-6 w-6 rounded-full border border-gold/40" />
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
