import { z } from "zod";

export const SERVICES = ["Website", "Web App", "Mobile App", "E-commerce", "SEO & Marketing", "UI/UX Design", "Automation & Testing", "AI Integration", "Not sure yet"] as const;
export const BUDGETS = ["Under ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹3,00,000", "Above ₹3,00,000", "Need guidance"] as const;
export const TIMELINES = ["Urgent (within 2 weeks)", "Within 1 month", "1 – 3 months", "3+ months", "Flexible"] as const;

// Service chunne par hi uske sawaal dikhte hain.
export const SOURCES = ["", "Google search", "Instagram", "LinkedIn", "Referral", "Other"] as const;
export const CONTACT_BY = ["Email", "Phone call", "WhatsApp"] as const;

export const EXTRA: Partial<Record<(typeof SERVICES)[number], { key: string; label: string; hint: string }[]>> = {
  Website: [{ key: "websiteDetails", label: "What kind of website, and roughly how many pages?", hint: "Business site, 5 pages, booking form" }],
  "Web App": [{ key: "webAppDetails", label: "What should users be able to do?", hint: "Log in, manage orders, see reports" }],
  "Mobile App": [{ key: "appDetails", label: "Android, iOS or both? Main features?", hint: "Both; ordering and payments" }],
  "E-commerce": [{ key: "shopDetails", label: "How many products, and do you need online payments?", hint: "About 100 products, UPI and cards" }],
  "SEO & Marketing": [{ key: "marketingDetails", label: "Which channels, and what is the goal?", hint: "Google search and Instagram, more enquiries" }],
  "Automation & Testing": [{ key: "automationDetails", label: "What do you do by hand today, or need tested?", hint: "Daily order sheet; checkout testing" }],
};

const text = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters`);
const required = (label: string, max = 100) => text(max).min(2, `${label} is required`);
const phone = z.string().trim().regex(/^\+?[0-9\s-]{8,18}$/, "Enter a valid phone number");

export const inquirySchema = z.object({
  name: required("Name"),
  email: z.string().trim().max(120).pipe(z.email("Enter a valid email")),
  phone,
  whatsapp: z.union([z.literal(""), phone]),
  business: required("Business name"),
  industry: required("Industry"),
  city: required("City"),
  state: required("State"),
  country: required("Country"),
  website: text(200),
  services: z.array(z.enum(SERVICES)).min(1, "Choose at least one service"),
  details: z.record(z.string().max(40), text(600)),
  description: text(3000).min(20, "Tell us a little more (at least 20 characters)"),
  references: text(600),
  problems: text(1500),
  budget: z.enum(BUDGETS, "Choose a budget"),
  timeline: z.enum(TIMELINES, "Choose a timeline"),
  source: z.enum(SOURCES),
  contactBy: z.enum(CONTACT_BY),
  consent: z.boolean().refine((v) => v, "Please accept so we can contact you"),
});

export type Inquiry = z.infer<typeof inquirySchema>;

export const STATUSES = ["New", "Contacted", "Proposal Sent", "Won", "Lost"] as const;
export type Lead = Inquiry & {
  id: string;
  createdAt: string;
  status: (typeof STATUSES)[number];
  notes: string;
  assignee: string;
};
