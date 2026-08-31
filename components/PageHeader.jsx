import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function PageHeader({ kicker, title, description, image, breadcrumb }) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden pt-32 pb-14" aria-label={title}>
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-transparent to-transparent" />
        </>
      )}
      <div className="container-x relative">
        <Reveal>
          {breadcrumb && (
            <nav aria-label="Breadcrumb" className="mb-4 font-grotesk text-[11px] uppercase tracking-[0.25em] text-mist">
              <Link href="/" className="transition-colors hover:text-gold">Home</Link>
              <span className="mx-2 text-gold/60">/</span>
              <span className="text-gold">{breadcrumb}</span>
            </nav>
          )}
          {kicker && <p className="kicker mb-3">{kicker}</p>}
          <h1 className="max-w-3xl font-display text-4xl leading-tight text-cream sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">{description}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
