import { clientsBySector, CLIENT_COUNT_LABEL } from "@/content/clients";
import { PRICING } from "@/content/pricing";
import { allServices } from "@/content/services";
import { getAllCaseStudies } from "@/lib/content/case-studies";
import { getAllInsights } from "@/lib/content/insights";
import { SITE_URL } from "@/lib/env";
import { insightItem, routes, siteContact, workItem } from "@/lib/routes";

export const dynamic = "force-static";

// Everything here is read from the same content files the site renders, so the
// file cannot claim a service, case study or article the site does not show.
export function GET() {
  const staffAugmentation = allServices.find((service) => service.slug === "staff-augmentation");

  const body = [
    "# Techspirex",
    "",
    "> Techspirex is a software team in Lahore, Pakistan, founded in 2024. It builds MVPs, web apps and mobile apps for startups in the US, UK and EU, and also supplies AI automation, cloud, ecommerce and dedicated developers.",
    "",
    `- Website: ${SITE_URL}`,
    `- Email: ${siteContact.email}`,
    `- Phone (UK and international): ${siteContact.phoneUk}`,
    `- Phone (Pakistan): ${siteContact.phonePk}`,
    `- Location: ${siteContact.address}`,
    `- Contact page: ${SITE_URL}${routes.contact}`,
    `- Pricing: MVPs from ${PRICING.mvpFrom}; dedicated developers, designers and QA ${PRICING.hourlyRange} by role and seniority. Every project gets a written scope and price before signing.`,
    "",
    "## Services",
    "",
    ...allServices.map((service) => `- [${service.name}](${SITE_URL}${routes.services}/${service.slug}): ${service.heroSummary}`),
    "",
    ...(staffAugmentation
      ? [
          "## Ways to engage a dedicated team",
          "",
          ...staffAugmentation.scope.map((item) => `- ${item.model}: ${item.detail}`),
          "",
        ]
      : []),
    "## Clients and products",
    "",
    `Techspirex has worked with ${CLIENT_COUNT_LABEL} clients since 2024. Selected products by sector:`,
    "",
    ...clientsBySector().flatMap((sector) => [
      `### ${sector.label}`,
      "",
      ...sector.clients.map((client) => `- [${client.name}](${SITE_URL}${routes.work}#${client.slug}): ${client.summary}`),
      "",
    ]),
    "## Case studies",
    "",
    ...getAllCaseStudies().map((study) => `- [${study.title}](${SITE_URL}${workItem(study.slug)}) (${study.outcomeType}): ${study.summary}`),
    "",
    "## Insights",
    "",
    ...getAllInsights().map((insight) => `- [${insight.title}](${SITE_URL}${insightItem(insight.slug)})`),
    "",
    "## Sitemap",
    "",
    `- ${SITE_URL}/sitemap.xml`,
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
