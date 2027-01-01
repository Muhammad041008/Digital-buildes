"use client";

import { useEffect } from "react";

// Scroll karte hi navbar par halki shadow.
export default function ScrollShadow() {
  useEffect(() => {
    const update = () => document.querySelector("header")?.toggleAttribute("data-scrolled", window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return null;
}
