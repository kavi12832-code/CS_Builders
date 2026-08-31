const PALETTES = {
  gold: { frame: "#1D4ED8", mark: "#2563EB", accent: "#1D4ED8" },
  white: { frame: "#FFFFFF", mark: "#FFFFFF", accent: "#93C5FD" },
  dark: { frame: "#0F2E63", mark: "#0F2E63", accent: "#2563EB" },
};

export default function Logo({ variant = "gold", size = 44, className = "" }) {
  const p = PALETTES[variant] || PALETTES.gold;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CS Promoters & Builders logo"
      role="img"
    >
      <rect x="3" y="3" width="58" height="58" rx="12" stroke={p.frame} strokeWidth="2.5" />
      {/* ascending skyline bars */}
      <rect x="17" y="36" width="7" height="12" rx="1.5" fill={p.mark} />
      <rect x="28.5" y="29" width="7" height="19" rx="1.5" fill={p.mark} />
      <rect x="40" y="23" width="7" height="25" rx="1.5" fill={p.mark} />
      {/* roofline chevron */}
      <path
        d="M14 27 L25 17 L32 22.5 L40 14 L50 24"
        stroke={p.accent}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* baseline */}
      <rect x="14" y="52" width="36" height="2" rx="1" fill={p.accent} opacity="0.7" />
    </svg>
  );
}
