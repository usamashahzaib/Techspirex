import type { ServiceContent } from "./types";

export const staffAugmentation: ServiceContent = {
  slug: "staff-augmentation",
  name: "Staff augmentation",
  flagship: false,
  tagline: "Add the exact capability your team needs, for as long as it needs it.",
  heroSummary:
    "Hire dedicated developers, designers, QA engineers, DevOps engineers and technical leads from Techspirex in Lahore. They work inside your tools and planning process, at agreed monthly capacity, for a short delivery gap or an ongoing roadmap. Start with one named specialist and add people only when the work needs them.",
  problems: [
    "A roadmap is approved but hiring permanent specialists would take too long.",
    "The internal team needs extra delivery capacity for a launch, migration, or backlog.",
    "A project needs a skill that is important now but does not justify a full-time hire.",
  ],
  deliverables: [
    { title: "Individual specialists", detail: "A developer, designer, QA engineer, DevOps engineer, or technical lead matched to the work and working hours you need." },
    { title: "Dedicated delivery pods", detail: "A cross-functional group assembled around a product area, release, or ongoing roadmap." },
    { title: "Managed capacity", detail: "Clear ownership, agreed availability, regular reporting, and a replacement path if the required skill changes." },
  ],
  audience:
    "Product companies, agencies, and internal technology teams that need reliable capacity without pausing for a full recruitment cycle.",
  credibility:
    "Resources are assigned against a written role, skill, availability, and ownership brief. You know who is working, what they own, and how progress is reviewed.",
  scope: [
    { model: "Short-term specialist", detail: "Focused support for a release, audit, migration, or capability gap." },
    { model: "Monthly dedicated resource", detail: "A named specialist working as part of your team for an agreed monthly capacity." },
    { model: "Dedicated pod", detail: "A stable product, design, and engineering unit for sustained delivery." },
  ],
  process: [
    { title: "Role definition", detail: "Confirm the work, required seniority, overlap hours, tools, and decision ownership." },
    { title: "Technical matching", detail: "Select the specialist or pod against the actual codebase and delivery context." },
    { title: "Working setup", detail: "Join your planning, communication, repository, review, and release process." },
    { title: "Ongoing review", detail: "Review output, capacity, risks, and whether the team shape still fits the roadmap." },
  ],
  tools: ["Frontend engineering", "Backend engineering", "Product design", "QA", "DevOps", "Technical leadership"],
  faqs: [
    {
      question: "What is IT staff augmentation?",
      answer: "IT staff augmentation means adding outside developers, designers, QA or DevOps engineers to your own team for a set period. You keep the backlog, the priorities and code review. The provider finds the person, agrees their monthly capacity and replaces them if the skill you need changes. Techspirex specialists work from Lahore.",
    },
    {
      question: "How is staff augmentation different from project outsourcing?",
      answer: "With staff augmentation you direct the work and pay for capacity. With project outsourcing the provider owns scope, delivery and the deadline. Augmentation suits teams that already have a product owner and a release process. Outsourcing suits a defined deliverable you want handed over finished. Techspirex runs web and mobile builds as projects and this service as capacity.",
    },
    {
      question: "How much does a dedicated developer cost?",
      answer: "Developers, QA engineers and designers are $25 to $35 an hour. Senior developers and DevOps engineers are $35 to $49 an hour. Technical leads start at $45 an hour. A full-time month is 160 hours, so one mid-level developer costs $4,000 to $5,600 a month. The rate is fixed in the role definition before work starts.",
    },
    {
      question: "How do you vet developers before they join our team?",
      answer: "Every candidate goes through five checks. We review their CV and past work, run a technical interview with a senior engineer, set a practical coding task in the stack you use, assess spoken and written English, and check references from a previous employer or client. You can interview the shortlisted person yourself before they start.",
    },
    {
      question: "Can we hire one person rather than a full team?",
      answer: "Yes. Staff augmentation can start with one named specialist and expand only when the work requires more capacity.",
    },
    {
      question: "How long can a dedicated resource work with us?",
      answer: "The term can cover a short delivery gap or an ongoing roadmap. Duration, monthly capacity, notice, and knowledge transfer are agreed before work starts.",
    },
    {
      question: "Can the resource work in our existing team and tools?",
      answer: "Yes. The normal model is to work inside your communication, planning, repository, review, and release process with agreed overlap hours.",
    },
    {
      question: "How much time zone overlap do we get with a team in Lahore?",
      answer: "Lahore is UTC+5 all year with no clock change. That puts it 5 hours ahead of London in winter and 4 in summer, and 9 to 10 hours ahead of New York depending on daylight saving. The overlap window is set in the role definition step, before work starts, so you know which hours the specialist is online.",
    },
  ],
};
