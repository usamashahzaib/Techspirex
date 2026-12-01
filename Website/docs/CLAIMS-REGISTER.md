# Techspirex - Claims Register

Every material claim found on the current live site, classified per the required scheme: **Verified**, **Supplied but unverified**, **Inferred**, **Remove**, **Needs evidence**.

Nothing in the "Remove" or "Needs evidence" rows may appear on the rebuilt site until it moves to Verified through the client (you).

| Claim (as currently published) | Source page | Classification | Notes |
|---|---|---|---|
| Established 2024 | /about | Supplied but unverified | Confirm exact founding date; must not coexist with "over the years" framing or 150+ client claims without explanation. |
| 150+ global brands / 150+ enterprise clients | Homepage, /about, /web-development | Remove | Internally inconsistent phrasing ("brands" vs "clients"), no source, implausible volume for a claimed ~1-2 year old firm unless verified with real logo/reference list. |
| 40+ countries served | /about | Remove | No evidence, no methodology. |
| Top 1% Talent / "no juniors or outsourcing" | Homepage, /about | Remove | Explicitly banned per brief ("top 1%" without evidence). Also an unfalsifiable claim about hiring practices. |
| 98% success rate | /about | Remove | No definition of "success," no source. |
| 200+ Projects Delivered | /services | Remove | No source; contradicts small-team framing elsewhere. |
| 99.9% uptime | /services | Remove | This is an SLA-grade claim; cannot publish without an actual SLA or infra evidence. |
| "98 Score DEPLOYED • LIVE" hero metric | /web-development | Remove | Fake dashboard/status readout pattern; explicitly banned motif regardless of truth value. |
| "Deploy in weeks, not months" | Homepage | Needs evidence | Plausible positioning claim but needs a real example (a named or anonymized project timeline) to be credible; otherwise soften to a process description, not a guarantee. |
| "Sales jumped more than sixty percent within weeks" (ecommerce client) | Homepage | Needs evidence | Specific enough to be a real result - needs a named/anonymized case study with client sign-off, or must be removed. This is exactly the kind of claim that becomes a legitimate proof point if verified. |
| 24/7 Support Available | /services | Needs evidence | Needs to reflect actual support commitment/SLA before publishing. |
| Two-Week Sprint Methodology | /web-development | Supplied but unverified | Plausible internal process description; confirm this is actually how delivery works before presenting as the standard model. |
| Technology stack lists (React, Next.js, Node, Python, Flutter, AWS, etc.) | /web-development | Supplied but unverified | Confirm current actual stack - do not carry forward tools no longer used. |
| 16 homepage testimonials (Huzaifa Imran, Sajad Ali, Junaid Dastageer, Sarah Faheem, Danish Imran, Aleena Javed, Syed Shahzaib, Hazeem Ali, Muaz Shoaib, Ali Khan, Mir Dawood, Aziza Shahid, Omar Sheikh, Syeda Iqra, Muhammad Ali, Javeria Tabassum) | Homepage | Remove | No verifiable company affiliation, photo, or role for the majority; volume and uniformity of phrasing is inconsistent with a genuine, curated testimonial set. None may be reused without the client producing the real, consenting source and permission to publish. |
| Team: Azeem Ahmad - System Design & Leadership | Homepage, /about | Supplied but unverified | Name and role given; needs confirmation of accuracy and consent to publish, plus real credentials/bio content. |
| Team: Usman Tahir - Cybersecurity & Cloud Architecture | Homepage, /about | Supplied but unverified | Same as above. |
| Team: Javaid Fazeel - SEO & Analytics Strategy | Homepage, /about | Supplied but unverified | Same as above. |
| Team: Musfira Shehroz - UI/UX & Motion Design | Homepage, /about | Supplied but unverified | Same as above. |
| Contact: info@techspirex.com | /contact-us/ | Supplied but unverified | Confirm this is the live, monitored inbox to use for the rebuilt site. |
| Contact: +44 7708 626539 / +92 371 4156567 | /contact-us/ | Supplied but unverified | Confirm both numbers are current and desired for public display. |
| Address: Park View Society, Lahore, Pakistan | /contact-us/ | Supplied but unverified | Confirm exact address and whether a full street address should be public or a city-level location is preferred. |
| LinkedIn: linkedin.com/company/techspirex/ | /contact-us/ | Supplied but unverified | Confirm active and correctly branded. |
| Facebook: facebook.com/techspirex | /contact-us/ | Supplied but unverified | Confirm active. |
| Twitter/X presence | /contact-us/ | Remove | Link is incomplete/broken on current site; do not publish a placeholder social link - omit until a real, working URL is supplied. |
| Six named engagement models: Staff Augmentation, Dedicated Squad, Fixed Scope | /services | Supplied but unverified | Confirm these are the real current engagement offerings before using as IA. |
| Core values: Trust, Respect, Integrity & Ethics, Employee Focus, Customer Focus, Technical Excellence | Homepage | Inferred | Generic corporate-values list; likely template language rather than distinctive brand voice. Recommend replacing with values demonstrated through actual behavior/process rather than restated as a list (per brief: "principles backed by behavior"). |

## Open verification items for Phase 2 discovery

1. Real founding date and an honest way to describe company history without contradiction.
2. Whether any of the 16 testimonials have a real, contactable, consenting source - if none do, the rebuild launches with zero testimonials rather than fabricated ones.
3. Whether the "sales jumped 60%+" ecommerce result can be turned into a real, attributable case study.
4. Confirmed, current tech stack actually used in delivery today.
5. Confirmed contact details (email, phone numbers, address precision, social links).
6. Team member consent, real bios, and whether more/fewer than four people should be listed.

## Owner decisions, 1 December 2026

| Claim | Where it appears | Status | Source of truth |
| --- | --- | --- | --- |
| 70+ Techspirex clients since 2024 | Hero, work, about, FAQ, metadata, llms.txt | Owner-confirmed as Techspirex's own clients | `CLIENT_COUNT_LABEL` in `content/clients.ts` |
| MVPs from $10k; developers $15-35/hr | Hero, pricing section, FAQ, services, metadata, llms.txt, insights | Owner-confirmed | `content/pricing.ts` |
| Tayyab Ahmad and Moeez Ahmad, Software Engineers | About page | Owner-confirmed as team members; ask each to approve their description | `content/team.ts` |
| Three buyer insights credited to Azeem Ahmad | /insights | Drafted for him; he must review before deploy | `content/insights/*.mdx` |
