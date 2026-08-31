import Icon from "./Icon";
import Reveal from "./Reveal";

export default function ServiceCard({ service, index = 0 }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <div className="group relative h-full overflow-hidden rounded-2xl border border-[#dee7f2] bg-matte p-7 transition-all duration-500 hover:border-gold/35 hover:bg-panel">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/[0.06] blur-2xl transition-all duration-500 group-hover:bg-gold/[0.12]" aria-hidden />
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.08] text-gold transition-transform duration-500 group-hover:-translate-y-1">
          <Icon name={service.icon} size={22} strokeWidth={1.6} />
        </div>
        <h3 className="mt-5 font-display text-xl text-cream">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-mist">{service.short}</p>
        <span className="mt-5 block h-px w-10 bg-gold/40 transition-all duration-500 group-hover:w-20 group-hover:bg-gold" aria-hidden />
      </div>
    </Reveal>
  );
}
