import { BrandNodeField } from "@/components/marketing/brand-backdrops";
import { routes, bookCall, whatsApp } from "@/lib/routes";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PillCta } from "@/components/ui/pill-cta";

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-violet text-brand-cream">
      <BrandNodeField variant="assembly" />
      <div className="grid-veil opacity-15" aria-hidden="true" />
      <div className="reveal-scroll relative z-10 mx-auto flex max-w-[1400px] flex-col items-start gap-10 px-4 py-24 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-36">
        <div className="max-w-3xl">
          <Eyebrow tone="cyan-pale">Ready when you are</Eyebrow>
          <h2 className="mt-5 font-heading text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] sm:text-6xl">
            Tell us what you want to build.
          </h2>
          <p className="mt-6 max-w-2xl text-lg font-medium text-[#d4ccdf]">
            A few lines about the product and your budget is enough. We reply within one business day
            with an honest read on scope, cost, and whether we are the right team for it.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto">
          <PillCta href={bookCall.href} external={bookCall.external} tone="cream" className="w-full sm:w-auto sm:justify-between">
            Book a discovery call
          </PillCta>
          <PillCta href={`${routes.contact}?path=brief`} tone="outline-dark" className="w-full sm:w-auto sm:justify-between">
            Send a project brief
          </PillCta>
          {whatsApp && (
            <a
              href={whatsApp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center text-sm font-bold text-brand-cream/85 underline-offset-4 hover:text-brand-cream hover:underline"
            >
              Or message us on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
