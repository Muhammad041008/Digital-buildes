"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Origin-aware menu: panel usi button ke kone se khulta hai jisse dabaya.
export default function MobileMenu({ links }: { links: string[][] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <div className="lg:hidden">
      <button className="grid size-10 cursor-pointer place-items-center rounded-xl border border-white/25 text-lg text-white" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>
      <nav id="mobile-menu" className={`menu ${open ? "open" : ""}`}>
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-lg px-4 py-2.5 text-navy hover:bg-soft" onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </nav>
    </div>
  );
}
