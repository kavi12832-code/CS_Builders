import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal";

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <Reveal delay={index * 0.07} className="h-full">
      <figure className="relative flex h-full flex-col rounded-2xl border border-[#dee7f2] bg-matte p-7">
        <Quote size={28} className="text-gold/30" aria-hidden />
        <div className="mt-3 flex gap-1" aria-label="5 star rating">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} className="fill-gold text-gold" />
          ))}
        </div>
        <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-cream/85">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3 border-t border-[#dee7f2] pt-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 font-grotesk text-sm font-semibold text-gold">
            {testimonial.initials}
          </span>
          <span>
            <span className="block text-sm font-semibold text-cream">{testimonial.name}</span>
            <span className="block text-xs text-mist">{testimonial.role}</span>
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}
