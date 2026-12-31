"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BUDGETS, CONTACT_BY, SOURCES, EXTRA, inquirySchema, SERVICES, TIMELINES, type Inquiry } from "./schema";

const STEPS = ["About you", "Your business", "Services", "Requirements", "Budget", "Review"];
const FIELDS: FieldPath<Inquiry>[][] = [
  ["name", "email", "phone", "whatsapp"],
  ["business", "industry", "city", "state", "country", "website"],
  ["services", "details"],
  ["description", "references", "problems"],
  ["budget", "timeline", "contactBy", "source"],
];

export default function QuoteForm({ initial }: { initial?: string }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState("");
  const [sending, setSending] = useState<"" | "busy" | "ok">("");
  const [sameNumber, setSameNumber] = useState(true);
  const [error, setError] = useState("");
  const trap = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const { register, setValue, trigger, handleSubmit, getValues, watch, formState: { errors, isSubmitting } } = useForm<Inquiry>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "", email: "", phone: "", whatsapp: "", business: "", industry: "", city: "", state: "", country: "India", website: "",
      services: SERVICES.filter((s) => s === initial), details: {}, description: "", references: "", problems: "", consent: false, source: "", contactBy: "Email",
    },
  });
  const chosen = watch("services") ?? [];

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const go = (n: number) => { moved.current = true; setError(""); setStep(n); };
  const next = async () => { if (await trigger(FIELDS[step], { shouldFocus: true })) go(step + 1); };

  const submit = handleSubmit(async (data) => {
    setError("");
    setSending("busy");
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, hp_confirm: trap.current?.checked }),
    }).catch(() => null);
    const json = await res?.json().catch(() => null);
    if (res?.ok) {
      setSending("ok");
      // Tick thodi der dikhe, phir thank you screen
      setTimeout(() => setDone(json.id), 700);
      return;
    }
    setSending("");
    setError(json?.error ?? "Network problem. Please try again.");
  });

  const input = (name: FieldPath<Inquiry>, label: string, props: Record<string, unknown> = {}) => (
    <label className="label">
      {label}
      <input className="input" {...props} {...register(name)} />
      {errors[name as keyof Inquiry] && <span className="error">{errors[name as keyof Inquiry]?.message as string}</span>}
    </label>
  );
  const area = (name: FieldPath<Inquiry>, label: string, placeholder = "") => (
    <label className="label sm:col-span-2">
      {label}
      <textarea className="input" rows={4} placeholder={placeholder} {...register(name)} />
      {errors[name as keyof Inquiry] && <span className="error">{errors[name as keyof Inquiry]?.message as string}</span>}
    </label>
  );
  const select = (name: "budget" | "timeline", label: string, options: readonly string[]) => (
    <label className="label">
      {label}
      <select className="input" {...register(name)} defaultValue={getValues(name) ?? ""}>
        <option value="" disabled>Select</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      {errors[name] && <span className="error">{errors[name]?.message}</span>}
    </label>
  );

  if (done) {
    return (
      <div className="card appear p-10 text-center">
        <h2 className="text-3xl font-bold">Thank you!</h2>
        <p className="muted mt-3">We received your request. Your reference is <strong>{done}</strong>.</p>
      </div>
    );
  }

  const v = getValues();
  return (
    <form
      noValidate
      className="card p-6 sm:p-9"
      onSubmit={(e) => {
        // Enter dabane par pehle agla step, submit sirf Review par.
        if (step < 5) { e.preventDefault(); void next(); } else void submit(e);
      }}
    >
      <p className="muted text-sm">Step {step + 1} of 6</p>
      <div className="mt-2 h-2 rounded-full bg-violet-100"><div className="h-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 transition-all" style={{ width: `${((step + 1) / 6) * 100}%` }} /></div>
      <h2 ref={heading} tabIndex={-1} className="mt-6 mb-5 text-2xl font-bold outline-none">{STEPS[step]}</h2>

      {/* Bots ke liye jaal. Checkbox hai, kyunki browser autofill text field bhar sakta hai. */}
      <input ref={trap} type="checkbox" name="hp_confirm" tabIndex={-1} aria-hidden="true" className="absolute -left-[9999px]" />

      <div className="grid gap-4 sm:grid-cols-2">
        {step === 0 && <>
          {input("name", "Full name", { autoComplete: "name" })}
          {input("email", "Email", { type: "email", autoComplete: "email" })}
          {input("phone", "Phone", { type: "tel", autoComplete: "tel" })}
          <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold sm:col-span-2">
            <input
              type="checkbox" role="switch" className="switch" checked={sameNumber}
              onChange={(e) => { setSameNumber(e.target.checked); if (e.target.checked) setValue("whatsapp", ""); }}
            />
            My WhatsApp number is the same as my phone
          </label>
          {!sameNumber && input("whatsapp", "WhatsApp number", { type: "tel" })}
        </>}
        {step === 1 && <>
          {input("business", "Business name", { autoComplete: "organization" })}
          {input("industry", "Industry", { placeholder: "Retail, food, education…" })}
          {input("city", "City")}
          {input("state", "State")}
          {input("country", "Country")}
          {input("website", "Current website (optional)")}
        </>}
        {step === 2 && <>
          <fieldset className="sm:col-span-2">
            <legend className="mb-3 font-semibold">What do you need? Choose all that apply.</legend>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <label key={s} className="cursor-pointer rounded-full border border-slate-300 px-4 py-2 text-sm has-checked:border-violet-600 has-checked:bg-violet-600 has-checked:text-white has-focus-visible:outline-2">
                  <input type="checkbox" value={s} className="sr-only" {...register("services")} />{s}
                </label>
              ))}
            </div>
            {errors.services && <p className="error mt-2">{errors.services.message}</p>}
          </fieldset>
          {chosen.flatMap((s) => EXTRA[s] ?? []).map((q) => (
            <label key={q.key} className="label sm:col-span-2">{q.label}<textarea className="input" rows={2} placeholder={q.hint} maxLength={600} {...register(`details.${q.key}`)} /></label>
          ))}
        </>}
        {step === 3 && <>
          {area("description", "Describe your project", "What do you want to build, and for whom?")}
          {area("problems", "What problem are you facing today? (optional)")}
          {area("references", "Websites or apps you like (optional)")}
        </>}
        {step === 4 && <>
          {select("budget", "Expected budget", BUDGETS)}
          {select("timeline", "When do you need it?", TIMELINES)}
          <label className="label">Preferred contact method<select className="input" {...register("contactBy")}>{CONTACT_BY.map((o) => <option key={o}>{o}</option>)}</select></label>
          <label className="label">How did you hear about us? (optional)<select className="input" {...register("source")}>{SOURCES.map((o) => <option key={o} value={o}>{o || "Select one"}</option>)}</select></label>
        </>}
        {step === 5 && <>
          <dl className="grid gap-3 text-sm sm:col-span-2 sm:grid-cols-2">
            {[["Name", v.name], ["Email", v.email], ["Phone", v.phone], ["Business", `${v.business} (${v.industry})`], ["Location", `${v.city}, ${v.state}, ${v.country}`], ["Services", v.services.join(", ")], ["Budget", v.budget], ["Timeline", v.timeline], ["Project", v.description]].map(([k, val]) => (
              <div key={k}><dt className="muted">{k}</dt><dd className="break-words">{val}</dd></div>
            ))}
          </dl>
          <label className="flex gap-3 text-sm sm:col-span-2">
            <input type="checkbox" className="mt-1" {...register("consent")} />
            <span>I agree that Digital Buildes may store these details and contact me about my request. <a href="/privacy" target="_blank" className="underline">Privacy</a></span>
          </label>
          {errors.consent && <p className="error sm:col-span-2">{errors.consent.message}</p>}
        </>}
      </div>

      {error && <p className="error mt-4" role="alert">{error}</p>}
      <div className="mt-7 flex justify-between gap-3">
        {step > 0 ? <button type="button" className="btn-line" onClick={() => go(step - 1)}>Back</button> : <span />}
        {/* key zaroori hai: warna "Next" wala button hi "Submit" ban kar form bhej deta hai */}
        {step < 5
          ? <button key="next" type="button" className="btn" onClick={next}>Next</button>
          : (
            <button key="send" type="submit" className={`btn send ${sending}`} disabled={isSubmitting || sending !== ""} aria-live="polite">
              <span>{sending === "ok" ? "✓ Sent" : sending ? "Sending…" : "Submit request"}</span>
            </button>
          )}
      </div>
    </form>
  );
}
