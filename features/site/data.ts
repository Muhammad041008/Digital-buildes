import type { SERVICES } from "@/features/inquiry/schema";

export const services: { pick: (typeof SERVICES)[number]; icon: string; title: string; plain: string }[] = [
  { pick: "Website", icon: "web", title: "Website Development", plain: "A fast website that shows who you are and helps customers contact you." },
  { pick: "Mobile App", icon: "app", title: "Web & Mobile Apps", plain: "Apps your customers or staff can use for orders, bookings and daily work." },
  { pick: "E-commerce", icon: "shop", title: "E-commerce", plain: "Sell online with a product catalogue, cart and payments." },
  { pick: "SEO & Marketing", icon: "grow", title: "SEO & Digital Marketing", plain: "Get found on Google and social media by people who need you." },
  { pick: "UI/UX Design", icon: "design", title: "UI/UX Design", plain: "Screens that are easy to understand, planned before we build." },
  { pick: "Automation & Testing", icon: "auto", title: "Automation & QA Testing", plain: "Cut repeated manual work and catch bugs before your customers do." },
];

export const steps = [
  ["Tell us", "Fill the quote form. It takes a few minutes."],
  ["Talk", "A discovery call to understand your business."],
  ["Proposal", "Scope, timeline and price in writing."],
  ["Build & launch", "You see progress as we go, then we launch."],
];

// Sirf sach likho. Results tabhi add karo jab real numbers aur client ki permission ho.
export const work = [
  {
    name: "Groveno Fresh", tag: "Grocery delivery app",
    problem: "A community grocery business needed to take orders online and work through local Community Leaders.",
    solution: "A customer app with referral codes and a monthly milk subscription, plus an admin panel.",
    tech: "React Native, Expo, Node.js, MongoDB", status: "In beta",
  },
  {
    name: "BOCTAT", tag: "Travel website",
    problem: "Travellers need one place to explore destinations and plan a trip.",
    solution: "A travel booking website with user accounts and booking management.",
    tech: "React, Node.js, Express, MongoDB", status: "",
  },
  {
    name: "Roma Builders", tag: "Real estate website",
    problem: "Property buyers need to browse listings and send an enquiry easily.",
    solution: "A property website with listings and enquiry forms.",
    tech: "React, Node.js, Express, MongoDB", status: "",
  },
];

export const plans = [
  { name: "Starter Website", for: "New and local businesses", items: ["Business website", "Mobile friendly", "Enquiry form", "Basic SEO setup"] },
  { name: "Business Growth", for: "Businesses that want more customers", items: ["Website or online store", "SEO and social media", "Lead tracking", "Monthly review"] },
  { name: "Custom Solutions", for: "Startups and growing teams", items: ["Web and mobile apps", "Admin dashboards", "Automation", "QA testing"] },
];

export const faqs = [
  ["How much will my project cost?", "It depends on what you need. Fill the form and we send a written quote after a short call."],
  ["I am not technical. Is that a problem?", "No. Describe your business and the problem in your own words. We suggest the solution."],
  ["How long does it take?", "We agree a timeline in the proposal, based on the scope of your project."],
  ["Do you work with businesses outside India?", "You can send an enquiry from any country. We confirm on the first call how we would work together."],
];
