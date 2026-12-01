import { Eyebrow } from "@/components/ui/eyebrow";
import { PillCta } from "@/components/ui/pill-cta";
import { pricingModels } from "@/content/pricing";
import Link from "next/link";
import { insightItem, routes } from "@/lib/routes";

/* Price anchors up front: a buyer comparing offshore teams leaves a page that hides the number. */
export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-28 border-b border-border">
      <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="reveal-scroll grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow weight="medium">Pricing</Eyebrow>
            <h2 className="mt-4 max-w-[14ch] font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              What working with us costs.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty lg:pt-3">
            These are starting points, so you can tell in a minute whether we fit your budget. Every
            project gets a written scope and price before anything is signed.
          </p>
        </div>

        <ul className="reveal-scroll-stagger mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-3">
          {pricingModels.map((model) => (
            <li key={model.name} className="flex flex-col bg-background p-7 lg:p-9">
              <h3 className="font-heading text-xl font-extrabold tracking-[-0.02em]">{model.name}</h3>
              <p className="mt-3 text-3xl font-black tracking-[-0.04em] text-primary">{model.price}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{model.fit}</p>
              <ul className="mt-6 space-y-2 border-t border-border pt-6 text-sm">
                {model.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-primary">-</span>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <PillCta href={`${routes.contact}?path=brief`} tone="violet">
            Get a written estimate
          </PillCta>
          <Link href={insightItem("how-much-does-an-mvp-cost")} className="inline-flex min-h-11 items-center text-sm font-bold text-primary underline-offset-4 hover:underline">
            What moves the price of an MVP
          </Link>
        </div>
      </div>
    </section>
  );
}
