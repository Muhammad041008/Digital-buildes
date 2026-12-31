import type { Metadata } from "next";
import Dashboard from "@/features/admin/Dashboard";
import Login from "@/features/admin/Login";
import { configured, isAdmin } from "@/lib/security";
import { listLeads } from "@/lib/store";

export const metadata: Metadata = { title: "Admin | Digital Buildes", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) return <Login ready={configured()} />;
  return <Dashboard initial={await listLeads()} />;
}
