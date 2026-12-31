// Logo: "D" mark, neeche ki patti = "build" hote hue.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap text-base font-bold tracking-tight sm:text-2xl ${light ? "text-white" : "text-navy"}`}>
      <svg className="size-8 sm:size-9" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M7 4h13c10 0 17 6.500 17 16s-7 16-17 16H7v-9h13c4.500 0 7.500-2.700 7.500-7s-3-7-7.500-7H7z" fill={light ? "#fff" : "#0b2545"} />
        <path d="M3 18h13v4H3z M3 24h13v4H3z" fill="#3d9bff" />
      </svg>
      <span>Digital<span className={light ? "text-[#4aa3ff]" : "text-brand"}>Buildes</span></span>
    </span>
  );
}
