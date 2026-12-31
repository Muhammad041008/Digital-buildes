// Original logo: upar chadhte teen blocks = "Build" + "Grow".
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-xl font-bold ${light ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "var(--font-display)" }}>
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#5b3df5" />
        <rect x="8" y="23" width="7" height="9" rx="2" fill="#fff" />
        <rect x="16.5" y="16" width="7" height="16" rx="2" fill="#fff" />
        <rect x="25" y="8" width="7" height="24" rx="2" fill="#5ee7ff" />
      </svg>
      <span>Digital <span className={light ? "text-cyan-300" : "text-violet-600"}>Buildes</span></span>
    </span>
  );
}
