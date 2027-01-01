"use client";

import type { PointerEvent, ReactNode } from "react";
import { pointerMotion } from "./allowed";

// Magnetic button: button cursor ki taraf thoda khinchta hai.
export default function Magnetic({ children }: { children: ReactNode }) {
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (!pointerMotion()) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left - box.width / 2) * 0.18;
    const y = (e.clientY - box.top - box.height / 2) * 0.25;
    (e.currentTarget.firstElementChild as HTMLElement).style.translate = `${x}px ${y}px`;
  };
  const leave = (e: PointerEvent<HTMLSpanElement>) => {
    (e.currentTarget.firstElementChild as HTMLElement).style.translate = "";
  };
  return <span className="magnetic" onPointerMove={move} onPointerLeave={leave}>{children}</span>;
}
