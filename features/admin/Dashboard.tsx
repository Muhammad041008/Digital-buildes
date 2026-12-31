"use client";

import { useState } from "react";
import { BUDGETS, SERVICES, STATUSES, type Lead } from "@/features/inquiry/schema";

export default function Dashboard({ initial }: { initial: Lead[] }) {
  const [leads, setLeads] = useState(initial);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [openId, setOpenId] = useState("");
  const [message, setMessage] = useState("");

  const q = query.toLowerCase();
  const shown = leads.filter(
    (l) =>
      (!q || [l.name, l.business, l.city, l.id, l.services.join(" ")].some((v) => v.toLowerCase().includes(q))) &&
      (!status || l.status === status) &&
      (!service || (l.services as string[]).includes(service)) &&
      (!budget || l.budget === budget),
  );
  const open = leads.find((l) => l.id === openId);

  const save = async (id: string, patch: Partial<Lead>) => {
    const res = await fetch(`/api/admin/leads/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
    if (!res.ok) return setMessage("Not saved. Log in again and retry.");
    setLeads((all) => all.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    setMessage("Saved");
  };

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    window.location.reload();
  };

  const select = (label: string, value: string, set: (v: string) => void, options: readonly string[]) => (
    <select className="input !mt-0" aria-label={label} value={value} onChange={(e) => set(e.target.value)}>
      <option value="">{label}: all</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <main className="wrap appear py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Leads</h1>
        <div className="flex gap-2">
          <a className="btn" href="/api/admin/export">Download CSV</a>
          <button className="btn-line" onClick={logout}>Log out</button>
        </div>
      </div>

      <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {STATUSES.map((s) => (
          <div key={s} className="card p-4">
            <div className="text-2xl font-bold">{leads.filter((l) => l.status === s).length}</div>
            <div className="muted text-sm">{s}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <input className="input !mt-0" placeholder="Search name, city, service" aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        {select("Status", status, setStatus, STATUSES)}
        {select("Service", service, setService, SERVICES)}
        {select("Budget", budget, setBudget, BUDGETS)}
      </div>

      <div className="card mt-5 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="muted">
            <tr>{["Lead", "Business", "Location", "Services", "Budget", "Status"].map((h) => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {shown.map((l) => (
              <tr key={l.id} className={`border-t border-slate-200 ${l.id === openId ? "bg-violet-50" : ""}`}>
                <td className="p-3">
                  <button className="font-semibold text-violet-700 underline" onClick={() => { setOpenId(l.id); setMessage(""); }}>{l.name}</button>
                  <div className="muted text-xs">{l.id} · {l.createdAt.slice(0, 10)}</div>
                </td>
                <td className="p-3">{l.business}</td>
                <td className="p-3">{l.city}, {l.state}</td>
                <td className="p-3">{l.services.join(", ")}</td>
                <td className="p-3">{l.budget}</td>
                <td className="p-3">{l.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!shown.length && <p className="muted p-6 text-center">No leads to show.</p>}
      </div>

      {open && (
        <section className="card mt-5 p-6" aria-label="Lead details">
          <h2 className="text-xl font-bold">{open.name} · {open.id}</h2>
          <div className="my-3 flex flex-wrap gap-2">
            <a className="btn-line" href={`tel:${open.phone}`}>Call</a>
            <a className="btn-line" href={`mailto:${open.email}`}>Email</a>
            <a className="btn-line" href={`https://wa.me/${(open.whatsapp || open.phone).replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            {[
              ["Email", open.email], ["Phone", open.phone], ["WhatsApp", open.whatsapp], ["Business", open.business],
              ["Industry", open.industry], ["Location", `${open.city}, ${open.state}, ${open.country}`], ["Website", open.website],
              ["Services", open.services.join(", ")], ["Contact by", open.contactBy], ["Heard from", open.source], ["Budget", open.budget], ["Timeline", open.timeline],
              ["Requirements", open.description], ["Existing problems", open.problems], ["References", open.references],
              ...Object.entries(open.details).map(([k, v]) => [k.replace("Details", " details"), v]),
            ].filter(([, v]) => v).map(([k, v]) => (
              <div key={k}><dt className="muted capitalize">{k}</dt><dd className="whitespace-pre-wrap break-words">{v}</dd></div>
            ))}
          </dl>
          <form
            key={open.id}
            className="mt-6 grid gap-3 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              save(open.id, Object.fromEntries(new FormData(e.currentTarget)) as Partial<Lead>);
            }}
          >
            <label className="label">Lead status<select className="input" name="status" defaultValue={open.status}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="label">Assigned to<input className="input" name="assignee" defaultValue={open.assignee} maxLength={80} /></label>
            <label className="label sm:col-span-2">Internal notes<textarea className="input" name="notes" rows={4} defaultValue={open.notes} maxLength={3000} /></label>
            <div className="flex items-center gap-3"><button className="btn">Save</button><span role="status" className="muted text-sm">{message}</span></div>
          </form>
        </section>
      )}
    </main>
  );
}
