import { after, NextResponse } from "next/server";
import { inquirySchema } from "@/features/inquiry/schema";
import { notify } from "@/lib/notify";
import { limited } from "@/lib/security";
import { addLead } from "@/lib/store";

export async function POST(req: Request) {
  if (limited(req, "inquiry", 8)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  const body = await req.json().catch(() => null);
  // Honeypot: ye checkbox insaan ko dikhta nahi. Jhootha "success" nahi dikhate, warna asli lead chupchaap kho sakti hai.
  if (body?.hp_confirm) {
    console.warn("Inquiry blocked by spam trap");
    return NextResponse.json({ error: "We could not send your request. Please reload the page and try again." }, { status: 400 });
  }
  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  try {
    const lead = await addLead(parsed.data);
    after(() => notify(lead));
    return NextResponse.json({ id: lead.id }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "We could not save your request. Please try again." }, { status: 500 });
  }
}
