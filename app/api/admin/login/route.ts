import { NextResponse } from "next/server";
import { checkPassword, COOKIE, limited, makeToken } from "@/lib/security";

export async function POST(req: Request) {
  if (limited(req, "login", 10)) return NextResponse.json({ error: "Too many attempts. Wait 10 minutes." }, { status: 429 });
  const { password } = await req.json().catch(() => ({}));
  if (typeof password !== "string" || !checkPassword(password)) return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), { httpOnly: true, sameSite: "strict", secure: req.headers.get("x-forwarded-proto") === "https", path: "/", maxAge: 43200 });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE);
  return res;
}
