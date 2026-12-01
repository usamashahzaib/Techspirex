"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { bookCall, routes } from "@/lib/routes";

/*
  One delegated listener instead of an onClick on every CTA, so a new button
  or link is tracked the moment it ships. It reads the href only, never the
  page content, and sends nothing when GA is not loaded (trackEvent no-ops).
*/
export function classifyLink(href: string, origin: string): string | null {
  let url: URL;
  try {
    url = new URL(href, origin);
  } catch {
    return null;
  }
  if (url.protocol === "mailto:") return "email_click";
  if (url.protocol === "tel:") return "phone_click";
  if (url.hostname === "wa.me" || url.hostname.endsWith("whatsapp.com")) return "whatsapp_click";
  if (bookCall.external && url.href === new URL(bookCall.href).href) return "book_call_click";
  if (url.origin === origin && url.pathname === routes.contact) {
    return url.searchParams.get("path") === "call" ? "book_call_click" : "brief_cta_click";
  }
  return null;
}

function linkLocation(anchor: Element): string {
  if (anchor.closest("header")) return "header";
  if (anchor.closest("footer")) return "footer";
  return window.location.pathname;
}

export function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!anchor) return;
      const name = classifyLink(anchor.getAttribute("href") ?? "", window.location.origin);
      if (!name) return;
      trackEvent(name, {
        link_location: linkLocation(anchor),
        link_text: (anchor.textContent ?? "").trim().slice(0, 80),
      });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
