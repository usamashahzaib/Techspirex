import { Hero } from "@/components/marketing/hero";
import type { Metadata } from "next";
import { Proof } from "@/components/marketing/proof";
import { WorkShowcase } from "@/components/marketing/work-showcase";
import { ClientTestimonials } from "@/components/marketing/client-testimonials";
import { Pricing } from "@/components/marketing/pricing";
import { Capabilities } from "@/components/marketing/capabilities";
import { Faq } from "@/components/marketing/faq";
import { FinalCta } from "@/components/marketing/final-cta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <WorkShowcase />
      <ClientTestimonials />
      <Pricing />
      <Proof />
      <Capabilities />
      <Faq />
      <FinalCta />
    </>
  );
}
