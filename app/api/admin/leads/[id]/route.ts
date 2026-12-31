import { NextResponse } from "next/server";
import { z } from "zod";
import { STATUSES } from "@/features/inquiry/schema";
import { isAdmin } from "@/lib/security";
import { updateLead } from "@/lib/store";

const patch = z.object({ status: z.enum(STATUSES), notes: z.string().max(3000), assignee: z.string().max(80) }).partial().strict();

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const parsed = patch.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  const found = await updateLead((await params).id, parsed.data);
  return NextResponse.json({ ok: found }, { status: found ? 200 : 404 });
}
