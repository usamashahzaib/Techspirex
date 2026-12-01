import Script from "next/script";

/*
  Loads GA4 only when NEXT_PUBLIC_GA4_ID is configured - no-op otherwise, never
  a silent fake integration. Analytics is gated behind Google Consent Mode v2.
  In the UK, EEA and Switzerland, analytics storage is DENIED by default and no
  analytics cookies are set until the visitor accepts via the consent banner
  (see components/consent/consent-banner.tsx), which keeps GA compliant with
  GDPR/PECR there (docs/DEEP-AUDIT C-2). Google resolves the region from the
  visitor's IP. Everywhere else analytics runs by default, because denying it
  worldwide left the site blind to most visitors; ad storage stays denied
  everywhere. Any visitor can opt out from the footer "Cookie preferences".
*/
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA4_ID;
  if (!gaId) return null;

  return (
    <>
      <Script id="ga4-consent-default" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: 'granted',
            wait_for_update: 500,
          });
          gtag('consent', 'default', {
            region: ['GB', 'CH','AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO'],
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: 'denied',
            wait_for_update: 500,
          });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
