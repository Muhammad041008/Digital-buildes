// Original logo: upar chadhte teen blocks = "Build" + "Grow".
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap text-base font-bold sm:gap-2.5 sm:text-xl ${light ? "text-white" : "text-navy"}`} style={{ fontFamily: "var(--font-display)" }}>
      <svg className="size-8 sm:size-9" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#142b49" stroke={light ? "#6ea3e0" : "none"} />
        <rect x="8" y="23" width="7" height="9" rx="2" fill="#fff" />
        <rect x="16.5" y="16" width="7" height="16" rx="2" fill="#fff" />
        <rect x="25" y="8" width="7" height="24" rx="2" fill="#6ea3e0" />
      </svg>
      <span>Digital <span className={light ? "text-[#9cc2ee]" : "text-brand"}>Buildes</span></span>
    </span>
  );
}
