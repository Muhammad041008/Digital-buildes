import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE = "db_admin";
const HOURS = 12;

const sign = (value: string) => createHmac("sha256", process.env.ADMIN_SECRET!).update(value).digest("hex");
const same = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};
export const configured = () => (process.env.ADMIN_PASSWORD?.length ?? 0) >= 12 && (process.env.ADMIN_SECRET?.length ?? 0) >= 32;

export const checkPassword = (input: string) => configured() && same(sign(input), sign(process.env.ADMIN_PASSWORD!));

export function makeToken() {
  const expires = String(Date.now() + HOURS * 3600_000);
  return `${expires}.${sign(expires + process.env.ADMIN_PASSWORD)}`;
}

export async function isAdmin() {
  if (!configured()) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  return same(signature, sign(expires + process.env.ADMIN_PASSWORD));
}

// Simple rate limit. Serverless hosting par har server instance ki apni ginti hoti hai, isliye ye pehli rukawat hai, poori nahi.
const hits = new Map<string, number[]>();
export function limited(req: Request, bucket: string, max: number, minutes = 10) {
  const ip = req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const key = `${bucket}:${ip}`, now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < minutes * 60_000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}
