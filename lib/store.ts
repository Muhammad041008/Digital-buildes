import { promises as fs } from "node:fs";
import path from "node:path";
import { getStore } from "@netlify/blobs";
import { MongoClient } from "mongodb";
import type { Inquiry, Lead } from "@/features/inquiry/schema";

type Patch = Partial<Pick<Lead, "status" | "notes" | "assignee">>;

const fresh = (data: Inquiry, n: number): Lead => {
  const now = new Date();
  return { ...data, id: `DB-${now.getFullYear()}-${String(n).padStart(3, "0")}`, createdAt: now.toISOString(), status: "New", notes: "", assignee: "" };
};

// Kahan save hoga: MONGODB_URI ho to MongoDB, LEADS_FILE ho to local file, warna Netlify Blobs.
const useBlobs = () => !process.env.MONGODB_URI && !process.env.LEADS_FILE;
const blobs = () => getStore({ name: "leads", consistency: "strong" });

async function blobLeads(): Promise<Lead[]> {
  const store = blobs();
  const { blobs: keys } = await store.list();
  const leads = await Promise.all(keys.map((k) => store.get(k.key, { type: "json" }) as Promise<Lead | null>));
  return leads.filter((l): l is Lead => Boolean(l));
}

async function blobAdd(data: Inquiry) {
  const store = blobs();
  const { blobs: keys } = await store.list();
  let n = Math.max(0, ...keys.map((k) => Number(k.key.split("-")[2]) || 0)) + 1;
  // onlyIfNew: do log ek saath bhejein to ek ki lead doosri ko overwrite nahi karti.
  for (let tries = 0; tries < 20; tries++, n++) {
    const lead = fresh(data, n);
    if ((await store.setJSON(lead.id, lead, { onlyIfNew: true })).modified) return lead;
  }
  throw new Error("Could not allocate a lead ID");
}

// ---- MongoDB (optional) ----
let client: Promise<MongoClient> | undefined;
async function db() {
  client ??= new MongoClient(process.env.MONGODB_URI!).connect().catch((e) => {
    client = undefined; // agli request dobara try kare
    throw e;
  });
  return (await client).db("digitalbuildes");
}

// ---- JSON file (sirf local try/test) ----
let queue: Promise<unknown> = Promise.resolve();
async function withFile<T>(fn: (leads: Lead[]) => T): Promise<T> {
  const file = process.env.LEADS_FILE;
  if (!file) throw new Error("No storage configured: set MONGODB_URI (or LEADS_FILE locally)");
  const run = queue.then(async () => {
    const leads: Lead[] = await fs.readFile(file, "utf8").then(JSON.parse, () => []);
    const result = fn(leads);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(leads, null, 2));
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

export async function addLead(data: Inquiry): Promise<Lead> {
  if (useBlobs()) return blobAdd(data);
  if (!process.env.MONGODB_URI) {
    return withFile((leads) => {
      const lead = fresh(data, leads.length + 1);
      leads.push(lead);
      return lead;
    });
  }
  const d = await db();
  // Atomic counter: do clients ek saath submit karein tab bhi ID alag rahegi.
  const counter = await d.collection<{ _id: string; n: number }>("counters")
    .findOneAndUpdate({ _id: "lead" }, { $inc: { n: 1 } }, { upsert: true, returnDocument: "after" });
  const lead = fresh(data, counter!.n);
  await d.collection<Lead>("leads").insertOne({ ...lead });
  return lead;
}

export async function listLeads(): Promise<Lead[]> {
  if (useBlobs()) return (await blobLeads()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (!process.env.MONGODB_URI) return withFile((leads) => [...leads].reverse());
  const d = await db();
  return d.collection<Lead>("leads").find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
}

export async function updateLead(id: string, patch: Patch): Promise<boolean> {
  if (useBlobs()) {
    const lead = (await blobs().get(id, { type: "json" })) as Lead | null;
    if (lead) await blobs().setJSON(id, { ...lead, ...patch });
    return Boolean(lead);
  }
  if (!process.env.MONGODB_URI) {
    return withFile((leads) => {
      const lead = leads.find((l) => l.id === id);
      if (lead) Object.assign(lead, patch);
      return Boolean(lead);
    });
  }
  const d = await db();
  const res = await d.collection<Lead>("leads").updateOne({ id }, { $set: patch });
  return res.matchedCount > 0;
}
