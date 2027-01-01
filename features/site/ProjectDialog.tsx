"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Work } from "./data";

// Native <dialog>: focus aur Esc browser khud sambhalta hai.
export default function ProjectDialog({ project: p }: { project: Work }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <button type="button" className="btn-dark" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        View Project <span className="arrow" aria-hidden="true">→</span>
        <span className="sr-only">: {p.name}</span>
      </button>
      <dialog ref={dialog} className="project" aria-label={p.name} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-brand-dark">{p.tag}{p.status && ` · ${p.status}`}</p>
              <h3 className="text-2xl font-bold">{p.name}</h3>
            </div>
            <button type="button" className="cursor-pointer rounded-lg border border-line px-3 py-1 text-navy hover:bg-soft" onClick={close} aria-label="Close">✕</button>
          </div>
          {([["The need", p.problem], ["What we built", p.solution], ["Technology", p.tech.join(", ")]] as const).map(([k, v]) => (
            <div key={k} className="mt-4"><p className="font-semibold text-navy">{k}</p><p className="muted">{v}</p></div>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/quote" className="btn">Discuss a similar project</Link>
            {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="btn-line">Source code on GitHub</a>}
          </div>
        </div>
      </dialog>
    </>
  );
}
