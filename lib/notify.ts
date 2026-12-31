import type { Lead } from "@/features/inquiry/schema";

async function send(to: string, subject: string, text: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.FROM_EMAIL, to, subject, text }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Email failed: ${res.status}`);
}

// Email fail ho to bhi lead database mein safe rehti hai.
export async function notify(lead: Lead) {
  const { RESEND_API_KEY, FROM_EMAIL, NOTIFY_EMAIL } = process.env;
  if (!RESEND_API_KEY || !FROM_EMAIL) return;
  const results = await Promise.allSettled([
    NOTIFY_EMAIL
      ? send(NOTIFY_EMAIL, `New lead ${lead.id}: ${lead.business}`, `${lead.name} | ${lead.phone} | ${lead.email}\n${lead.city}, ${lead.state}, ${lead.country}\nServices: ${lead.services.join(", ")}\nBudget: ${lead.budget}\nTimeline: ${lead.timeline}\n\n${lead.description}`)
      : Promise.resolve(),
    send(lead.email, "We received your project request", `Hi ${lead.name},\n\nThank you for contacting Digital Buildes. Your reference is ${lead.id}. We will get in touch to discuss your project.\n\nDigital Buildes`),
  ]);
  results.forEach((r) => r.status === "rejected" && console.error(r.reason));
}
