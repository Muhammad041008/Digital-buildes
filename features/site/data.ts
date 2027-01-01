import type { SERVICES } from "@/features/inquiry/schema";

export const services: { pick: (typeof SERVICES)[number]; icon: string; title: string; plain: string }[] = [
  { pick: "Website", icon: "web", title: "Website Development", plain: "Modern, fast and scalable websites." },
  { pick: "Mobile App", icon: "app", title: "Web & Mobile App Development", plain: "Apps for orders, bookings and daily work." },
  { pick: "E-commerce", icon: "shop", title: "E-commerce Development", plain: "Sell online with a smooth store." },
  { pick: "SEO & Marketing", icon: "grow", title: "SEO & Digital Marketing", plain: "Get found, get leads, grow." },
  { pick: "UI/UX Design", icon: "design", title: "UI/UX Design", plain: "Screens that are easy to use." },
  { pick: "Automation & Testing", icon: "auto", title: "Automation & QA Testing", plain: "Automate. Test. Optimise." },
  { pick: "AI Integration", icon: "ai", title: "AI Integration", plain: "Smart tools for a smarter business." },
];

export const steps = [
  ["Tell us", "Fill the quote form. It takes a few minutes."],
  ["Talk", "A discovery call to understand your business."],
  ["Proposal", "Scope, timeline and price in writing."],
  ["Build & launch", "You see progress as we go, then we launch."],
];

// Sirf sach likho. Results tabhi add karo jab real numbers aur client ki permission ho.
export type Work = { name: string; tag: string; summary: string; problem: string; solution: string; tech: string[]; status: string; image?: string; url?: string };

// Screenshot public/work/ mein daalo aur "image" likho; live link ho to "url".
export const work: Work[] = [
  {
    name: "Groveno Fresh", tag: "Grocery delivery app", status: "In beta",
    summary: "Community grocery ordering with referral codes, milk subscription and an admin panel.",
    problem: "A community grocery business needed to take orders online and work through local Community Leaders.",
    solution: "A customer app with referral codes and a monthly milk subscription, plus an admin panel.",
    tech: ["React Native", "Expo", "Node.js", "MongoDB"],
  },
  {
    name: "BOCTAT", tag: "Travel website", status: "",
    summary: "A travel booking website with user accounts and booking management.",
    problem: "Travellers need one place to explore destinations and plan a trip.",
    solution: "A travel booking website with user accounts and booking management.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/work/boctat.webp", url: "https://github.com/Muhammad041008/boctat.011",
  },
  {
    name: "Roma Builders", tag: "Real estate website", status: "",
    summary: "Property listings and enquiry forms for buyers.",
    problem: "Property buyers need to browse listings and send an enquiry easily.",
    solution: "A property website with listings and enquiry forms.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
];

export const plans = [
  { name: "Starter Website", for: "New and local businesses", items: ["Business website", "Mobile friendly", "Enquiry form", "Basic SEO setup"] },
  { name: "Business Growth", featured: true, for: "Businesses that want more customers", items: ["Website or online store", "SEO and social media", "Lead tracking", "Monthly review"] },
  { name: "Custom Solutions", for: "Startups and growing teams", items: ["Web and mobile apps", "Admin dashboards", "Automation", "QA testing"] },
];

export const faqs = [
  ["How much will my project cost?", "It depends on what you need. Fill the form and we send a written quote after a short call."],
  ["I am not technical. Is that a problem?", "No. Describe your business and the problem in your own words. We suggest the solution."],
  ["How long does it take?", "We agree a timeline in the proposal, based on the scope of your project."],
  ["Do you work with businesses outside India?", "You can send an enquiry from any country. We confirm on the first call how we would work together."],
];

export const principles = [
  ["Understand first", "We learn how your business works before we suggest a solution."],
  ["Everything in writing", "Scope, timeline and price are agreed before the build starts."],
  ["Visible progress", "You see the work as it takes shape, not only at the end."],
];
