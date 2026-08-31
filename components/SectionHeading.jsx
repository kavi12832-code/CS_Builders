import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
  dark = false,
}) {
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls}`}>
      {kicker && (
        <span className="flex items-center gap-3">
          {align === "center" && <span className="h-px w-8 bg-gold/60" aria-hidden />}
          <span className="kicker">{kicker}</span>
          <span className="h-px w-8 bg-gold/60" aria-hidden />
        </span>
      )}
      <h2 className="max-w-3xl font-display text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-mist">{description}</p>
      )}
    </Reveal>
  );
}
