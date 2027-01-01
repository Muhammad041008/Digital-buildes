"use client";

import { useEffect } from "react";

// Fade-up reveal: sirf screen se neeche wale [data-reveal] elements chhupte hain,
// isliye JavaScript na chale tab bhi poora content dikhta hai.
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = (el: Element) => el.classList.replace("reveal-wait", "reveal-in");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { show(e.target); observer.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    const items = [...document.querySelectorAll("[data-reveal]")].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    items.forEach((el) => { el.classList.add("reveal-wait"); observer.observe(el); });
    return () => { observer.disconnect(); items.forEach((el) => el.classList.remove("reveal-wait")); };
  }, []);
  return null;
}
