"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Tab pill glide: ek hi pill hover ya current section ke peeche slide karti hai.
export default function NavPills({ links, menus }: { links: string[][]; menus: Record<string, string[][]> }) {
  const nav = useRef<HTMLElement>(null);
  const [hover, setHover] = useState("");
  const [current, setCurrent] = useState("");
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const target = hover || current;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const href = `/#${e.target.id}`;
        setCurrent((old) => (e.isIntersecting ? href : old === href ? "" : old));
      }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach(([, href]) => {
      const el = document.getElementById(href.split("#")[1]);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    const el = nav.current?.querySelector<HTMLElement>(`[data-href="${target}"]`);
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [target]);

  return (
    <nav ref={nav} className="relative hidden text-sm font-medium text-white lg:flex" onMouseLeave={() => setHover("")}>
      <span aria-hidden="true" className="pill" style={{ translate: `${pill.left}px 0`, width: pill.width, opacity: target ? 1 : 0 }} />
      {links.map(([label, href]) => (
        <div key={href} data-href={href} className="has-drop relative" onMouseEnter={() => setHover(href)}>
          <Link href={href} aria-current={current === href ? "location" : undefined} className="block px-3.5 py-1.5" onFocus={() => setHover(href)} onBlur={() => setHover("")}>
            {label}{menus[href] && <span aria-hidden="true" className="ml-1 text-xs">▾</span>}
          </Link>
          {menus[href] && (
            <div className="drop">
              {menus[href].map(([name, to]) => <Link key={name} href={to} className="rounded-lg px-3 py-2 hover:bg-soft">{name}</Link>)}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
