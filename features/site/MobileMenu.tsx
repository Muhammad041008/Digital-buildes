"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function MobileMenu({ links }: { links: string[][] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <div className="lg:hidden">
      <button type="button" className="burger" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav id="mobile-menu" aria-label="Mobile" className={`menu ${open ? "open" : ""}`}>
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="border-b border-line px-5 py-3.5 font-medium last:border-0 hover:bg-soft" onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </nav>
    </div>
  );
}
