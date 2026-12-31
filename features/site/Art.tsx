const paths: Record<string, string> = {
  ai: "M7 7h10v10H7z M10 10h4v4h-4z M9 3v4 M15 3v4 M9 17v4 M15 17v4 M3 9h4 M3 15h4 M17 9h4 M17 15h4",
  web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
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
