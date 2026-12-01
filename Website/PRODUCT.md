# Techspirex - Product Definition

## What Techspirex is

A full-service software delivery company based in Lahore, Pakistan, founded in 2024, serving teams worldwide. Capabilities cover strategy, product design, software development, AI and automation, QA, DevOps and cloud, digital growth, ecommerce, and staff augmentation. Clients can engage one specialist, a dedicated team, a focused intervention, or a complete product build.

This is a young, honest, small firm - not a 150-client enterprise agency. The rebuild's credibility comes from precision, real process, and real delivered work, not from volume claims.

## Audience

Primary: founders and leadership teams evaluating an offshore or nearshore technical partner for a real build, team extension, or focused technical engagement. Skepticism about outsourced delivery quality is the primary objection this site must defeat - through evidence and process transparency, not reassurance copy.

## Positioning

**Decided 1 December 2026:** the site leads with one buyer - startup founders in the US, UK, and EU who need an MVP, web app, or mobile app built. Other services stay available but support that pitch rather than competing with it.

**Published pricing (owner-confirmed 1 December 2026):** MVPs from $10k; dedicated developers, designers, and QA at $15-35/hr by role and seniority. Source of truth: `content/pricing.ts`.

**Client count (owner-confirmed 1 December 2026):** 70+ Techspirex clients since 2024. Source of truth: `CLIENT_COUNT_LABEL` in `content/clients.ts`. This supersedes the earlier note below about avoiding volume claims.


Techspirex is a full-cycle, engineering-led delivery company. Web development remains a core strength, backed by design, QA, DevOps, AI and automation, marketing, ecommerce, and staff augmentation as integrated capabilities.

## Commercial goal

Dual-path conversion depending on visitor readiness:
- **Warm visitors** (already sold, just need a slot): book a discovery call directly.
- **Visitors still scoping**: submit a project brief via the contact form (project type, goal, budget, timeline), triaged by the team before a call is booked.

Both paths lead to the same human process, just entered at different points.

## Founding story (resolved)

Genuinely founded 2024. No "over the years" multi-era narrative, no 150+ client claim. The honest story is a young, engineering-first team building real things for real clients since 2024, based in Lahore, serving international clients. Small and early is not a weakness to hide - it is the reason clients get senior attention.

## Proof strategy

No fabricated testimonials, no fabricated case studies, no invented metrics. Launch `/work` as an honest "selected capabilities and delivery evidence" section built from real skills and process detail. Real case studies get added when they can be disclosed. Photography must represent the actual team and work - not generic stock people.

## Team

Team section ships with real, consenting members only. Placeholder-but-clearly-internal state (not fabricated bios) until the client (you) confirms the current roster. See `docs/CLAIMS-REGISTER.md` items 2 and 6.

## Services (seven, web development flagship)

1. **Web Development** (flagship) - custom software, SaaS, enterprise systems, consumer apps
2. **AI & Automation** - supporting capability
3. **UI/UX & Product Design** - supporting capability
4. **DevOps & Cloud Infrastructure** - supporting capability
5. **Digital Marketing** - supporting capability
6. **Ecommerce** - supporting capability
7. **Staff Augmentation** - individual specialists and dedicated cross-functional teams

## Required integrations (free-tier default, adapter-based so real keys can be dropped in later)

- Analytics: GA4
- Email delivery (contact form, newsletter): Resend
- Spam protection: Cloudflare Turnstile
- Hosting: Vercel
- Content: local typed MDX (insights, case studies), editable via git/PR, behind a swappable content adapter interface

## Anti-goals (carried from brief, restated as product decisions)

- No invented clients, metrics, awards, certifications, or testimonials
- No stat-band credibility (150+, 98%, 99.9%)
- No fake dashboard/status motifs (the "SYS_*" and "98 Score DEPLOYED" patterns from the old site are explicitly retired)
- No six-identical-card service grid
- No generic AI-agency visual language (see `DESIGN.md` bans)
