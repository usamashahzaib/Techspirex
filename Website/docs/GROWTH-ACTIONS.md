# Growth actions only the owner can do

Written 1 December 2026, after the conversion audit. The code changes are done.
Everything below needs your accounts, your clients, or your DNS, so it cannot be
done from the codebase. Work top to bottom: the first items bring the most leads.

## 1. Vercel environment variables (10 minutes)

Vercel > Project > Settings > Environment Variables, then redeploy.

| Variable | Value | Why |
| --- | --- | --- |
| `NEXT_PUBLIC_BOOKING_URL` | Your Cal.com or Calendly link (https) | Every "Book a call" button opens it. Blank = contact form. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, with country code, e.g. `923001234567` | Shows WhatsApp links in the footer, contact page, and final CTA. |
| `LEAD_WEBHOOK_URL` | A Google Sheets Apps Script web app URL, or a Zapier/Make hook | Second copy of every lead, in case the email goes to spam. |
| `RESEND_AUDIENCE_ID` | Resend > Audiences > create one, copy the ID | It is empty locally. If it is empty in Vercel too, the newsletter signup fails. |

Google Sheets backup in five steps: create a sheet, Extensions > Apps Script, paste
the script below, Deploy > New deployment > Web app (execute as you, access: anyone),
copy the URL into `LEAD_WEBHOOK_URL`.

```js
function doPost(e) {
  const lead = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([
    lead.receivedAt, lead.name, lead.email, lead.company, lead.projectType,
    lead.budget, lead.timeline, lead.goal,
  ]);
  return ContentService.createTextOutput("ok");
}
```

After deploying, send yourself one test brief from the live site. Check that the
notification, the confirmation email, and the sheet row all arrive.

## 2. Google Analytics (5 minutes)

GA4 > Admin > Events: mark `generate_lead` and `book_call_click` as key events. Also
watch `whatsapp_click`, `email_click`, `phone_click`, and `brief_cta_click`. Each one
has a `link_location` parameter (header, footer, or the page path).

## 3. Directory profiles (one afternoon) - the biggest single lever

Buyers looking for an offshore team search Clutch, GoodFirms, and DesignRush, and
Google shows those listings above most agency sites. Techspirex has no profile on any
of them. Create all of these:

- **Clutch** - clutch.co/get-listed. Reviews here carry the most weight.
- **GoodFirms** - goodfirms.co, free listing.
- **DesignRush** - designrush.com, free listing.
- **Google Business Profile** - business.google.com, for the Lahore office. Add
  photos of the real office and team.
- **LinkedIn company page** - make sure it has the same description, website, and
  a post at least every week.

Use the same text everywhere, so search engines connect the listings to the site:

> **Short description:** Techspirex builds MVPs, web apps, and mobile apps for
> startups in the US, UK, and EU. A software team in Lahore, Pakistan, with 70+
> clients since 2024.
>
> **Long description:** Techspirex is a software team in Lahore that designs and
> builds web and mobile products for startup founders, from the first version to
> launch and beyond. We have worked with 70+ clients since 2024 across healthcare,
> marketplaces, AI and workplace tools, mobility, and fintech. MVPs start from $10k,
> and dedicated developers, designers, and QA cost $15-35 an hour. Every project
> starts with a written scope and price, and the code and accounts belong to the
> client from day one.
>
> **Founded:** 2024. **Location:** 126 Park View City, Lahore, Pakistan.
> **Minimum project:** $10,000. **Hourly rate:** $15-35.
> **Website:** https://www.techspirex.com

## 4. Reviews and testimonials (start this week)

Ask 5 past clients. Three reviews on Clutch will do more than any page on the site.
Clutch interviews the client by phone or form, so the client only needs to agree.

Message to send (edit the brackets):

> Hi [name], hope [product] is going well. We are building up our Clutch profile
> and a review from you would help us a lot. Clutch runs a short 10-15 minute
> interview, or you can fill in a form. Here is the link: [Clutch review link].
> If you would rather give a two-line quote for our website instead, just reply to
> this message. Thank you either way.

When a client approves a quote in writing, add it to `content/claims.ts` with
`verified: true`. The testimonials section on the homepage and work page appears
by itself once there is one verified entry.

## 5. Team photos and LinkedIn (1 hour)

Buyers check who they will work with. Initials look like a placeholder.

1. Take real headshots of each person on the About page, square, plain background.
2. Save them as `public/team/<first-last>.jpg`, e.g. `public/team/azeem-ahmad.jpg`.
3. In `content/team.ts`, set `photoUrl: "/team/azeem-ahmad.jpg"` and
   `linkedinUrl: "https://www.linkedin.com/in/..."` for each person.
4. Ask each person to list Techspirex as their current employer on LinkedIn.

Confirm Tayyab Ahmad and Moeez Ahmad are happy with the role and description they
were given on the About page ("Software Engineer").

## 6. Logos for the remaining products (as you get them)

The homepage now shows only the 8 products with real logos. Blushee, HealthSia,
Ecseba, Meat on Wheel, Clea Vendico, Mani, Flumii, AxeHedge, and PocketPayout still
show initials on the work page. For each one you have permission to show:

1. Save the official logo as `public/clients/<slug>.png`.
2. Add `logo: { src: "/clients/<slug>.png", tile: "light" }` to it in
   `content/clients.ts`, and `url` if the product is live.

It then appears on the homepage automatically.

## 7. Case studies

byQalam is the only written case study. Pick two more where the client is happy to be
named, ideally one mobile app and one marketplace. A case study needs: the problem,
what you built, key technical decisions, and what happened after launch. Add it as
`content/work/<slug>.mdx` (see `content/work/README.md`) and set `caseStudy` on the
client in `content/clients.ts`.

## 8. Email DNS (10 minutes, at Hostinger DNS)

Your DMARC record is `v=DMARC1; p=none`, which only monitors. Once a week of reports
shows Resend and Hostinger mail passing, tighten it so nobody can spoof your domain:

```
Name:  _dmarc
Type:  TXT
Value: v=DMARC1; p=quarantine; rua=mailto:info@techspirex.com; pct=100
```

## 9. Search Console (15 minutes)

1. Google Search Console > add `https://www.techspirex.com` (already verified by the
   DNS TXT record).
2. Sitemaps > submit `https://www.techspirex.com/sitemap.xml`.
3. URL Inspection > request indexing for the homepage, `/services`, `/work`, and the
   three new insights articles.
4. Bing Webmaster Tools > import from Google Search Console. Then run
   `npm run seo:indexnow` after each deploy.

## 10. Keep publishing for buyers

Three buyer-focused articles were added (MVP cost, hiring in Pakistan, MVP scope),
credited to Azeem Ahmad. **Have Azeem read and edit them before deploying**, since they
carry his name. After that, aim for one article every two weeks on questions founders
actually ask on calls. Write down the questions you hear; each one is an article.
