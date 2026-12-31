import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { isAdmin } from "@/lib/security";
import { listLeads } from "@/lib/store";

const COLUMNS = ["id", "createdAt", "status", "assignee", "name", "email", "phone", "whatsapp", "business", "industry", "city", "state", "country", "website", "services", "budget", "timeline", "contactBy", "source", "description", "details", "references", "problems", "notes"] as const;

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const rows = (await listLeads()).map((l) =>
    COLUMNS.map((c) => {
      const v = l[c];
      if (Array.isArray(v)) return v.join(", ");
      if (typeof v === "object") return Object.entries(v).filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`).join(" | ");
      return String(v ?? "");
    }),
  );
  return new NextResponse(toCsv([[...COLUMNS], ...rows]), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="digitalbuildes-leads.csv"' },
  });
}
