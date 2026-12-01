/*
  Owner-confirmed price anchors (1 December 2026). Every price on the site reads
  from here, so a change happens in one place. These are starting points, not
  quotes: the written scope is what a client actually signs.
*/
export const PRICING = {
  mvpFrom: "$10k",
  hourlyRange: "$15-35/hr",
} as const;

export const pricingModels = [
  {
    name: "MVP build",
    price: `From ${PRICING.mvpFrom}`,
    fit: "A first version of a web or mobile product, scoped to the features you need to launch and learn.",
    includes: ["Scoping and a written plan", "Design and development", "QA before launch", "Deployment and handoff"],
  },
  {
    name: "Dedicated developers",
    price: `${PRICING.hourlyRange}`,
    fit: "Engineers, designers, or QA who join your team and work in your process, billed by the hour.",
    includes: ["Rate depends on role and seniority", "Works in your tools and sprint rhythm", "Role, hours, and terms agreed before starting"],
  },
  {
    name: "Focused fix or audit",
    price: "Quoted after a short review",
    fit: "A narrow job: a code audit, performance problem, release rescue, or a second opinion before you commit.",
    includes: ["We read the code or spec before quoting", "Fixed price for a defined scope"],
  },
] as const;

/** Budget bands offered on the contact form. */
export const budgetBands = [
  "Under $10k",
  "$10k-25k",
  "$25k-50k",
  "$50k+",
  "Hourly / dedicated team",
  "Not sure yet",
] as const;
