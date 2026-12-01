export const routes = {
  home: "/",
  services: "/services",
  serviceWebDevelopment: "/services/web-development",
  serviceMobileAppDevelopment: "/services/mobile-app-development",
  serviceAiAutomation: "/services/ai-automation",
  serviceUiUxDesign: "/services/ui-ux-design",
  serviceDevopsCloud: "/services/devops-cloud",
  serviceDigitalMarketing: "/services/digital-marketing",
  serviceEcommerce: "/services/ecommerce",
  serviceStaffAugmentation: "/services/staff-augmentation",
  work: "/work",
  about: "/about",
  insights: "/insights",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export type RouteKey = keyof typeof routes;

export function workItem(slug: string) {
  return `/work/${slug}`;
}

export function insightItem(slug: string) {
  return `/insights/${slug}`;
}

export const serviceNavItems = [
  { label: "Web development", href: routes.serviceWebDevelopment, flagship: true },
  { label: "Mobile app development", href: routes.serviceMobileAppDevelopment, flagship: false },
  { label: "AI & automation", href: routes.serviceAiAutomation, flagship: false },
  { label: "UI/UX design", href: routes.serviceUiUxDesign, flagship: false },
  { label: "DevOps & cloud", href: routes.serviceDevopsCloud, flagship: false },
  { label: "Digital marketing", href: routes.serviceDigitalMarketing, flagship: false },
  { label: "Ecommerce", href: routes.serviceEcommerce, flagship: false },
  { label: "Staff augmentation", href: routes.serviceStaffAugmentation, flagship: false },
] as const;

export const primaryNavItems = [
  { label: "Work", href: routes.work },
  // Not in `routes`: that object feeds the sitemap, and a fragment is not a page.
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: routes.about },
  { label: "Insights", href: routes.insights },
] as const;

export const footerLegalItems = [
  { label: "Privacy", href: routes.privacy },
  { label: "Terms", href: routes.terms },
] as const;

export const verifiedSocialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/company/techspirex/" },
  { label: "Facebook", href: "https://facebook.com/techspirex" },
] as const;

export const siteContact = {
  email: "info@techspirex.com",
  phoneUk: "+44 7708 626539",
  phonePk: "+92 371 4156567",
  address: "126 Park View City, Lahore, Pakistan",
} as const;

/*
  Booking and WhatsApp come from public env vars so a real calendar link or
  WhatsApp number can be dropped in from Vercel without a code change. Each one
  is only used when it parses cleanly; a typo falls back to the brief form
  instead of shipping a broken link on every "Book a call" button.
*/
function readBookingUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function readWhatsAppNumber(): string | null {
  const digits = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
  // E.164 allows up to 15 digits; anything shorter than 8 is not a real number.
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

const bookingUrl = readBookingUrl();

export const bookCall = {
  href: bookingUrl ?? `${routes.contact}?path=call`,
  /** True when the button opens a third-party calendar in a new tab. */
  external: bookingUrl !== null,
} as const;

const whatsAppNumber = readWhatsAppNumber();

export const whatsApp = whatsAppNumber
  ? {
      href: `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(
        "Hi Techspirex, I have a project I would like to discuss."
      )}`,
      display: `+${whatsAppNumber}`,
    }
  : null;
