"use client";

import { useEffect } from "react";
import { pointerMotion } from "./allowed";

// Velocity tilt: cursor jitni tez chale, card utna jhukta hai, rukne par seedha.
export default function Tilt() {
  useEffect(() => {
    if (!pointerMotion()) return;
    const clamp = (v: number) => Math.max(-5, Math.min(5, v));
    const cleanups = [...document.querySelectorAll<HTMLElement>("[data-tilt]")].map((card) => {
      let timer: ReturnType<typeof setTimeout>;
      const reset = () => { card.style.transform = ""; };
      const move = (e: PointerEvent) => {
        clearTimeout(timer);
        card.style.transform = `perspective(700px) rotateY(${clamp(e.movementX * 0.45)}deg) rotateX(${clamp(-e.movementY * 0.45)}deg)`;
        timer = setTimeout(reset, 120);
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", reset);
      return () => {
        clearTimeout(timer);
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", reset);
      };
    });
    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
