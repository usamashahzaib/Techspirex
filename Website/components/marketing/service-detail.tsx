import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { BrandNodeField } from "@/components/marketing/brand-backdrops";
import { Section } from "@/components/ui/section";
import { DetailList } from "@/components/ui/detail-list";
import type { ServiceContent } from "@/content/services/types";
import { routes, bookCall } from "@/lib/routes";
import { Pricing } from "@/components/marketing/pricing";
import { PillCta } from "@/components/ui/pill-cta";
import { serviceSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/json-ld";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="max-w-[14ch] font-heading text-3xl font-black leading-[0.98] tracking-[-0.045em] sm:text-5xl">{children}</h2>;
}

export function ServiceDetail({ service }: { service: ServiceContent }) {
  const path = `${routes.services}/${service.slug}`;

  return (
    <>
      <JsonLd data={serviceSchema(service.name, service.heroSummary, path)} />
      {/* The same questions and answers render in the FAQ list further down this page. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: routes.services },
          { name: service.name, path },
        ])}
      />

      <Section tone="violet" width="full" padding="xl" className="border-white/10 bg-brand-ink" backdrop={<><BrandNodeField className="opacity-[0.45]" /><div className="grid-veil opacity-15" /></>} innerClassName="grid min-h-[36rem] gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-brand-cyan">{service.flagship ? "Flagship service" : "Techspirex service"}</span>
          <h1 className="mt-6 max-w-[10ch] text-[clamp(4rem,8vw,8rem)] font-black leading-[0.82] tracking-[-0.075em]">{service.name}</h1>
        </div>
        <div className="lg:pb-3">
          <p className="text-xl font-black tracking-[-0.03em] text-brand-cyan-pale">{service.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-lilac-pale text-pretty">{service.heroSummary}</p>
          <Link href={`${routes.contact}?path=brief`} className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-brand-cyan px-7 py-3.5 text-sm font-extrabold text-brand-ink transition-transform hover:-translate-y-1">Start a project <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading>Problems this solves</SectionHeading>
        <ul className="mt-6 flex flex-col gap-4">
          {service.problems.map((problem) => (
            <li key={problem} className="border-t border-border pt-4 text-muted-foreground">
              {problem}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading>What you get</SectionHeading>
        <DetailList items={service.deliverables} columns={3} className="mt-6" />
        <DetailList
          items={[
            { title: "Who this is for", detail: service.audience },
            { title: "Why Techspirex", detail: service.credibility },
          ]}
          columns={2}
          className="mt-10 gap-8 border-t border-border pt-8"
        />
      </Section>

      <Section tone="card">
        <SectionHeading>Engagement scope</SectionHeading>
        <DetailList
          items={service.scope.map((s) => ({ title: s.model, detail: s.detail }))}
          columns={2}
          divided
          className="mt-6"
        />
      </Section>

      <Section>
        <SectionHeading>Process</SectionHeading>
        <ol className="mt-6 flex flex-col gap-6">
          {service.process.map((step, i) => (
            <li key={step.title} className="flex gap-4 border-t border-border pt-4">
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-heading text-base font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        {service.tools && service.tools.length > 0 && (
          <div className="mt-10 border-t border-border pt-6">
            <h3 className="font-heading text-sm font-semibold text-muted-foreground">
              Tools and technologies
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <span key={tool} className="border border-border px-3 py-1 text-xs text-muted-foreground">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </Section>

      <Pricing />

      <Section tone="card">
        <SectionHeading>Frequently asked</SectionHeading>
        <DetailList
          items={service.faqs.map((f) => ({ title: f.question, detail: f.answer }))}
          divided
          className="mt-6"
        />
      </Section>

      <Section
        tone="primary"
        divided={false}
        backdrop={<BrandNodeField variant="assembly" className="opacity-[0.55]" />}
        innerClassName="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between"
      >
        <SectionHeading>Ready to talk about {service.name.toLowerCase()}?</SectionHeading>
        <div className="flex flex-col gap-3 sm:flex-row">
          <PillCta href={bookCall.href} external={bookCall.external} tone="cream">
            Book a discovery call
          </PillCta>
          <Link
            href={`${routes.contact}?path=brief`}
            className="inline-flex min-h-12 shrink-0 items-center justify-center bg-background px-6 py-3.5 text-sm font-bold text-foreground transition-transform hover:-translate-y-1"
          >
            Request a project review
          </Link>
        </div>
      </Section>
    </>
  );
}
