import Link from "next/link";
import { CLIENT_COUNT_LABEL } from "@/content/clients";
import { PRICING } from "@/content/pricing";
import { routes } from "@/lib/routes";
import { faqSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Eyebrow } from "@/components/ui/eyebrow";

const faqs = [
  {
    question: "What kinds of products has your team worked on?",
    answer: `Mobile apps, marketplaces, SaaS platforms, and AI products across healthcare and wellness, commerce, workplace and learning, mobility and logistics, and fintech. Techspirex has worked with ${CLIENT_COUNT_LABEL} clients since 2024. The work page lists products by sector.`,
  },
  {
    question: "How can I judge the quality before hiring you?",
    answer:
      "Look at the products on our work page, several of which are live and linked, and read the byQalam case study. Then ask us for a call with the engineer who would lead your project. For your project, we first turn the brief into a concrete scope with risks, dependencies, and a delivery sequence. During delivery, you review working software against agreed acceptance criteria instead of relying on progress claims.",
  },
  {
    question: "Where is Techspirex based, and who will I actually work with?",
    answer:
      "Techspirex works with founders and teams worldwide and is headquartered in Park View Society, Lahore, Pakistan. The people responsible for scoping, design, and engineering join the relevant project conversations directly; the delivery structure is documented before work starts.",
  },
  {
    question: "How much does a project cost, and how do you price?",
    answer:
      `MVPs start from ${PRICING.mvpFrom}. Dedicated developers, designers, and QA cost ${PRICING.hourlyRange} depending on role and seniority. The final price depends on scope, integrations, and pace, so every project gets a written scope and price before anything is signed.`,
  },
  {
    question: "Can you guarantee revenue or business growth?",
    answer:
      "No responsible studio can guarantee a revenue number. Commercial results also depend on the offer, market, pricing, acquisition, operations, and sales execution. We can build the product or conversion system, instrument the important actions, test changes, and report what the evidence shows.",
  },
  {
    question: "What happens to the code and access when the project ends?",
    answer:
      "Code, deployment access, documentation, and known constraints are part of the handoff. Ownership and any third-party licensing are written into the agreement before delivery begins.",
  },
  {
    question: "Can you add developers, designers, or QA specialists to our existing team?",
    answer:
      "Yes. We provide individual specialists, dedicated delivery pods, or a managed cross-functional team for a defined period. The role, seniority, working hours, ownership, and replacement terms are agreed before the engagement starts.",
  },
  {
    question: "Can we hire Techspirex for design, QA, cloud, or an audit without a full build?",
    answer:
      "Yes. You can engage us for a focused discovery, product design sprint, usability review, code audit, QA cycle, cloud migration, performance fix, or launch support. The work does not need to include full product development.",
  },
];

export function Faq() {
  return (
    <section className="border-b border-border">
      <JsonLd data={faqSchema(faqs)} />
      <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <Eyebrow weight="medium" className="reveal-scroll">Before you reach out</Eyebrow>
        <h2 className="reveal-scroll mt-4 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">The questions worth asking</h2>
        <p className="reveal-scroll mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Clear answers on proof, pricing, ownership, team extension, and focused engagements.
        </p>

        <div className="reveal-scroll mt-12 divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6 transition-colors duration-300 ease-[var(--ease-expo-out)] open:bg-muted/30">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-heading text-lg font-medium tracking-tight [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <span aria-hidden="true" className="mt-1 shrink-0 font-mono text-xl leading-none text-primary transition-transform duration-400 ease-[var(--ease-expo-out)] group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty">{faq.answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-10 text-base text-muted-foreground">
          Still have a question?{" "}
          <Link href={routes.contact} className="font-medium text-primary underline-offset-4 hover:underline">Send us a project brief</Link>.
        </p>
      </div>
    </section>
  );
}
