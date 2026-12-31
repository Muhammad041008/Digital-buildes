const paths: Record<string, string> = {
  web: "M3 5h18v14H3z M3 9h18",
  app: "M7 2h10v20H7z M11 18h2",
  shop: "M3 4h2l3 11h10l3-8H6 M9 20h.01 M17 20h.01",
  grow: "M3 17l6-6 4 4 8-8 M15 7h6v6",
  design: "M4 20l4-1L19 8l-3-3L5 16z M14 7l3 3",
  auto: "M20 11a8 8 0 0 0-14-5L4 8 M4 3v5h5 M4 13a8 8 0 0 0 14 5l2-2 M20 21v-5h-5",
};

export function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

// Hero illustration: apni drawing, koi stock image nahi.
export function HeroArt() {
  return (
    <svg viewBox="0 0 480 420" className="w-full" role="img" aria-label="Illustration of a website, a phone app and a growth chart">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7c3aed" /><stop offset="1" stopColor="#2563eb" /></linearGradient>
      </defs>
      <circle cx="260" cy="210" r="190" fill="#ede9fe" />
      <g className="float">
        <rect x="40" y="70" width="330" height="220" rx="18" fill="#fff" stroke="#ddd6fe" strokeWidth="2" />
        <circle cx="64" cy="93" r="5" fill="#f87171" /><circle cx="80" cy="93" r="5" fill="#fbbf24" /><circle cx="96" cy="93" r="5" fill="#34d399" />
        <rect x="62" y="118" width="130" height="14" rx="7" fill="#1e1b4b" />
        <rect x="62" y="142" width="100" height="9" rx="4" fill="#c4b5fd" />
        <rect x="62" y="162" width="74" height="24" rx="12" fill="url(#g)" />
        <rect x="62" y="210" width="82" height="58" rx="10" fill="#f5f3ff" /><rect x="156" y="210" width="82" height="58" rx="10" fill="#eff6ff" /><rect x="250" y="210" width="96" height="58" rx="10" fill="#ecfeff" />
        <rect x="222" y="118" width="124" height="72" rx="12" fill="url(#g)" />
      </g>
      <g className="float slow">
        <rect x="322" y="150" width="112" height="216" rx="22" fill="#1e1b4b" />
        <rect x="330" y="162" width="96" height="192" rx="14" fill="#fff" />
        <rect x="340" y="176" width="76" height="52" rx="10" fill="url(#g)" />
        {[240, 268, 296].map((y) => <g key={y}><rect x="340" y={y} width="20" height="20" rx="6" fill="#ede9fe" /><rect x="366" y={y + 6} width="48" height="8" rx="4" fill="#c4b5fd" /></g>)}
        <rect x="340" y="325" width="76" height="18" rx="9" fill="#2563eb" />
      </g>
      <g className="float late">
        <rect x="20" y="272" width="170" height="112" rx="16" fill="#fff" stroke="#ddd6fe" strokeWidth="2" />
        {[24, 38, 52, 70].map((h, i) => <rect key={h} x={42 + i * 34} y={366 - h} width="20" height={h} rx="5" fill="url(#g)" />)}
      </g>
    </svg>
  );
}
