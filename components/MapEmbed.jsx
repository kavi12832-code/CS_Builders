import { site } from "@/data/site";

export default function MapEmbed({ query = site.mapQuery, className = "" }) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#dee7f2] ${className}`}
    >
      <iframe
        title={`Map — ${query}`}
        src={src}
        className="dark-map h-full min-h-[320px] w-full"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
