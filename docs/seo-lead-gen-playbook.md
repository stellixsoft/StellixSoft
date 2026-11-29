# SEO and lead generation playbook: 30/60/90 days, ready for AI search

The goal is **qualified leads** (contact form submissions, booked calls, phone and email enquiries, lead magnet downloads that turn into a call) and the revenue they bring. Traffic is only a means to that. The weekly "Weekly SEO & CRO pass" routine reads this file and works on the current phase. Update the status lines as tasks ship.

Plan start: Nov 1, 2026. Day 30 = Dec 1, day 60 = Dec 31, day 90 = Jan 30, 2027.

Owners: **Owner** is Hannan. **Claude** means the code, content and analysis work done by Claude in this repo through PRs, which the owner merges.

Hard rules:

- Don't use the Google Indexing API for normal pages.
- Rewrite a page's title or meta at most once a month. Log every change in the change log at the end of this file.
- Never publish a price, certification, client name or result the business can't back up. `StellixSoft_Knowledge_Base.md` sets what can be claimed.

---

## 0. Baseline (as of Oct 31, 2026)

### What we sell

These are worked out from `StellixSoft_Knowledge_Base.md` and the site. The first three are the lead offers.

| Offer | Live page | Typical deal |
|---|---|---|
| .NET / legacy modernization (VB.NET, .NET Framework, Classic ASP, old PHP and Java) | /services/legacy-modernization | First slice $15k–$40k; full programs $40k–$100k+ |
| RFID software (reader and tag workflows, asset and inventory tracking, warehouse events, portals) | No dedicated page. /services/iot-software is the closest, and the knowledge base says not to lead with "IoT" | $40k–$100k platforms |
| Secure AI, including onsite or private deployment | /services/ai-integration-services covers connected AI only. Onsite AI has no page | Focused integration in a few weeks to 3 months; pilot $10k–$15k |
| Enterprise systems (portals, ERP/CRM-style apps, operations platforms, SaaS) | /services/enterprise-development | $40k–$100k+ |
| Enterprise mobile apps | /services/enterprise-mobile-app-development | $15k–$100k |
| Dedicated teams and staff augmentation | /services/hire-dedicated-development-team, /services/staff-augmentation | $4k–$5.6k per developer per month; $11k–$24k for teams of 3 to 5+ |
| Maintenance plans | /services/maintenance-support | $1.5k–$7k+ per month |
| Also listed: DevOps and cloud, e-commerce, Salesforce, blockchain, medical billing | various | Accepted as connected work |

### Ideal clients

US and Canada first, then Europe. Companies stuck on legacy .NET or SQL Server. Hardware, warehouse, logistics, retail and manufacturing firms that use RFID. Regulated or security-sensitive firms (healthcare, finance, industrial) that want AI without sending data out. Ops-heavy SMB and mid-market firms that need a portal or system. Buyers are CTOs, VPs of Engineering, IT directors, operations heads and founders.

### Locations

Stellix Soft LLC is in Houston, Texas, and Stellix Soft (Pvt.) Ltd. is in Islamabad. Delivery is remote and aligned to US hours. This isn't a local-services business, so plan one Houston/Texas page and a Google Business Profile for the Houston entity, not a location page per city.

### How leads come in today

- Contact form at /contact. Submissions go by email only through nodemailer. There is **no CRM**.
- Calendly popup buttons.
- Customer Hub chat widget, and the voice and chat sales agent (briefed by the knowledge base).
- Warmly visitor identification script.
- Directory profiles: Clutch, GoodFirms, DesignRush, TechReviewer, Trustpilot.
- LinkedIn.

### Current numbers

| Metric | 28 days | 90 days |
|---|---|---|
| Google clicks / impressions | 37 / 3,457 (CTR 1.1%) | — |
| Non-brand Google clicks | about 15 | — |
| Real organic sessions (GA4) | 110 | 369 |
| Referral sessions (directories, Vercel) | 31 | 60 |
| AI assistant sessions (ChatGPT, Gemini, Perplexity) | 4 | 17 (9 engaged, 2 min 20 s average) |
| Direct sessions | 524, about half bots | 1,692 |
| Tracked leads | 0. Tracking only went live on Oct 31 | — |
| Conversion rate per page | Unknown until leads are tracked | — |
| Cost per lead | No ads are running, so n/a | — |

AI assistants already send visitors to case studies, pricing, the DevOps and mobile service pages, and long blog posts. AI search is a real, small channel that's growing.

### What's missing (owner, please fill in)

1. Real leads per month over the last 3 to 6 months, from all sources including email, LinkedIn and referrals, plus how many became clients and the average first-contract value. Without this there is no baseline for lead-to-client rate or revenue per channel.
2. A CRM or a shared lead sheet. Even a Google Sheet works. Claude can wire the contact form to also write to it.
3. Google Business Profile status for Stellix Soft LLC (Houston): whether it exists, who owns it, and how many reviews it has.
4. ~~The true team size.~~ Confirmed by the owner on 2026-11-01: 50+ engineers. The schema and llms.txt now match the About page. Confirmed by the owner on 2026-11-23: Stellix Soft works for Fortune 500 clients, all under NDA. Say "Fortune 500, under NDA" and describe the work by industry and scope; never name or hint at a client. Now in llms.txt, the Organization schema and the knowledge base.
5. Which clients can be named in case studies, and which reviews and testimonials can be quoted.
6. An email tool for nurture sequences (Brevo, MailerLite, HubSpot free or similar).
7. Whether any paid ads will run. If yes, the budget, so cost per lead can be tracked.

---

## 1. Targets

These assume about 400 to 500 real visits a month by day 90, and a site conversion rate measured on real sessions with bots excluded.

| Metric | Day 30 | Day 60 | Day 90 |
|---|---|---|---|
| Qualified leads per month (form + booked call + phone/email, after junk is removed) | 3–5 | 6–10 | 10–15 |
| Lead magnet sign-ups per month | — | 10–20 | 25–40 |
| Site conversion rate (leads ÷ real sessions) | 1.0% | 1.5% | 2–3% |
| Contact page conversion rate (submits ÷ contact page views) | 10% | 15% | 20% |
| Non-brand Google clicks per month | 25 | 50 | 90 |
| AI assistant sessions per month | 8 | 15 | 30 |
| New Clutch, GoodFirms and Google reviews (total) | 3 | 6 | 10 |
| Lead response time | under 1 business hour | same | same |
| Cost per lead | n/a while there are no ads; track hours spent. If ads start, target under $150 per qualified lead | | |
| Lead-to-client rate | establish a baseline | 15% | 20% |

Revenue check: at a $25k average first contract, 12 qualified leads a month at 15% to 20% close is 2 clients and about $50k a month.

---

## 2. Phase 1, days 1–30 (Nov 1 – Dec 1): fix the funnel and become citable

Ranked by expected impact on qualified leads.

| # | Task | Owner | Done when |
|---|---|---|---|
| 1 | Check that `generate_lead` arrives in GA4 for form and Calendly. Submit one test of each and confirm it appears under Realtime. | Owner, with Claude checking | Both events seen |
| 2 | Send every contact form lead to a lead sheet or CRM as well as email, with source, landing page, UTM and `ai_referrer` fields. | Claude (code); Owner picks the tool | Every lead has a row |
| 3 | Agree response rules: reply to every enquiry within 1 business hour, with a booking link in the first reply. Alerts go to email and phone. | Owner | Rule written and alerts on |
| 4 | **Fix contradictory company facts** (team size, "Fortune 500", "remote-first" vs Houston) across About, the homepage, llms.txt and schema. | Owner gives the facts; Claude edits | One version everywhere |
| 5 | Above-the-fold CTA audit on the homepage, the 3 lead-offer pages and /pricing: one main CTA ("Get a free project estimate"), one secondary ("Book a 20-min call"), and a click-to-call phone link on mobile. | Claude | Live |
| 6 | Shorten the contact form to name, work email, company, "what do you need" and budget range (optional). Move the rest to after submit. | Claude | Live, with completion rate tracked |
| 7 | Rewrite the titles and metas for the page-one, no-click pages in the title queue below. This is the one rewrite for the month. | Owner in the blog admin (Claude drafts); Claude for static pages | Logged in the change log |
| 8 | Claim and complete the Google Business Profile for Stellix Soft LLC, Houston: category "Software company", services, hours, photos, website with UTM, and the first 3 reviews. | Owner | Profile 100% complete |
| 9 | Add **LocalBusiness** schema (Houston address) next to Organization, plus **Review/AggregateRating** only for reviews shown on the page. | Claude | Validated in Rich Results Test |
| 10 | Allow the AI search crawlers `OAI-SearchBot` and `Perplexity-User` in robots.ts (GPTBot, ClaudeBot and PerplexityBot are already allowed). Update llms.txt so the lead offers are listed first, each with a one-line answer, a price range and a link. | Claude | Live |
| 11 | Ask 5 past clients for reviews on Clutch and GoodFirms. Send them a direct link. | Owner | 3 new reviews |
| 12 | Run PageSpeed Insights on mobile for the homepage, contact page and 3 lead-offer pages. Fix anything with LCP over 2.5 s or CLS over 0.1. Check the cost of the hero video and of third-party scripts (Warmly, Customer Hub, Clarity). | Claude | All 5 pages pass Core Web Vitals |

### Phase 1 status (updated Nov 29, 2026)

| # | Status |
|---|---|
| 1 | Open (owner). Can't be checked from the weekly pass until GA4 for stellixsoft.com is connected (see the weekly log). |
| 2 | Blocked: the owner needs to pick the lead sheet or CRM. |
| 3 | Open (owner). |
| 4 | Done: team size 50+ (PR #5); Fortune 500 clients confirmed by the owner on Nov 23 as "Fortune 500, under NDA", now used consistently (PR #20). |
| 5 | Done (PR #6, merged Nov 2): homepage, /pricing, legacy modernization, IoT and AI integration heroes now share one CTA block. Main CTA "Get a free project estimate" goes to /contact, secondary "Book a 15-min call" opens Calendly (matches the `15-minute-meeting` Calendly event; the owner confirmed 15 minutes on Nov 1, and the contact page, enterprise development page, schema and knowledge base were updated to match), and a click-to-call link shows on mobile. |
| 6 | Done (PR #10, Nov 8): the visible form is now name, work email, company, "What do you need?", a budget range dropdown and a "How did you hear about us?" dropdown that includes "ChatGPT / AI assistant". Phone, "What can we help with?" and the two SMS opt-ins moved into a collapsed "Add a phone number or more details (optional)" section, which opens by itself if one of them has an error. The Privacy and Terms checkbox stays visible because it is required. A `contact_form_start` event fires on first focus (PR #9), so completion rate = `generate_lead` (contact_form) ÷ `contact_form_start` once GA4 for stellixsoft.com is connected. |
| 7 | Partly done. Blog titles for the Azure DevOps vs GitHub Actions, zero-downtime, logistics tracking, VB.NET and other top posts were rewritten on Nov 23 through `src/data/blog-seo-enhancements.ts` (PR #20). Static pages (/about, /services, /contact, /pricing) become eligible Nov 30–Dec 1; they are the Dec 6 pass's first job. |
| 8 | Open (owner). |
| 9 | In review (PR, Nov 15): a `ProfessionalService` (LocalBusiness) node for Stellix Soft LLC, Houston, in the site-wide schema graph, linked to the Organization by `parentOrganization`. City and region only, because no street address is published. Hours Mon–Fri 08:00–17:00 local time (the site's 9 AM–6 PM Eastern). No `AggregateRating`: the site shows no rated reviews, so adding one would break Google's rules. Owner: run https://stellixsoft.com/contact through the Rich Results Test after merge, and send the street address if it can be public. |
| 10 | Done Nov 1 (robots.txt and llms.txt are live). |
| 11 | Open (owner). |
| 12 | In review (PR, Nov 22). PageSpeed Insights still can't be reached from the weekly pass (its shared API quota is used up), so I measured a local production build with Playwright on an emulated mid-range phone (4x CPU slowdown, slow 4G). Before the fix, every page with a hero video downloaded **16 MB of video on phones** (the 8 MB file, fetched twice for the crossfade). Now the video loads only at 768 px and wider, and not with reduced motion or data saver. Phones get a 23 KB still frame of the video instead, and desktop fetches the file once. The shared section background `background-url.webp` went from 1.1 MB to 157 KB (it is a soft gradient), and `cta-background.webp` from 277 KB to 230 KB. Lab LCP for home, /contact and the 3 lead-offer pages is 0.9–1.6 s (the H1 or hero text), and CLS is 0 on all 5 pages. Still open: field Core Web Vitals once the owner checks PageSpeed Insights or the Search Console CWV report, and the cost of Warmly, Customer Hub and Clarity, which don't load in a local build. |

---

## 3. Phase 2, days 31–60 (Dec 2 – Dec 31): pages that AI recommends, and lead magnets

| # | Task | Owner | Done when |
|---|---|---|---|
| 1 | **New service page: RFID software development.** Direct answer up top ("We build RFID software for ... typical cost $X–$Y, 3–6 months"), process steps, pricing ranges, the ZB Lines and hardware-portal proof, FAQs, and Service + FAQ schema. | Claude drafts, Owner approves claims | Live and linked from /services and the IoT pages |
| 2 | **New service page: Private / onsite AI deployment** (secure AI where data stays inside the client's network). Same structure as task 1. | Claude drafts, Owner approves | Live |
| 3 | Rebuild /services/legacy-modernization into the strongest page on the site: a "VB.NET to .NET 8 migration" direct answer, a cost table (assessment, slice, full program), timeline, risks, a before/after case study, FAQs and Service + FAQ schema. | Claude | Live |
| 4 | Apply the same structure to enterprise-development, mobile, dedicated team and AI integration: a 40 to 60 word answer box at the top, real price ranges, numbered process, 6 to 8 FAQs that match buyer questions, and Service, FAQ and Breadcrumb schema. | Claude | 4 pages done |
| 5 | **Lead magnet 1: .NET modernization assessment report.** The tool already exists at /tools/dotnet-modernization-assessment. Gate the full PDF report behind email, and give a summary for free. | Claude | Live, with `lead_magnet_signup` tracked |
| 6 | **Lead magnet 2: RFID ROI calculator report.** Gate the PDF at /tools/rfid-roi-calculator the same way. | Claude | Live |
| 7 | **Lead magnet 3: "Software project cost estimator"** on /pricing. Pick the type, size and team, get a range on screen, and get an itemised PDF by email. | Claude | Live |
| 8 | Exit-intent on desktop and a 60% scroll slide-in on blog and service pages, offering the matching lead magnet. Show it at most once per visitor every 7 days. | Claude | Live, conversion tracked |
| 9 | Set up the email tool and the 5-email nurture sequence (section 6). Send magnet sign-ups there with tags for each magnet. | Owner (tool), Claude (copy) | Sequence on |
| 10 | Publish 4 buyer-question posts from the content queue, each with a direct answer, a cost range, a table and a CTA to the matching magnet. | Claude drafts, Owner publishes | 4 live |
| 11 | Case-study upgrade: add hard numbers (time saved, error rate, cost, uptime), the stack, the timeline and a client quote to each of the 5 case studies. Add a downloadable case-study pack (PDF, email-gated). | Owner (numbers and permission), Claude (pages) | 5 updated |
| 12 | First A/B tests (section 5). | Claude | 2 tests running |

---

### Phase 2 status (updated Nov 29, 2026, started early)

| # | Status |
|---|---|
| 1 | Done (PR #20, Nov 23): /services/rfid-software-development. |
| 2 | In review (PR, Nov 29): /services/private-ai-deployment. Answer box, six things we build, four-step process, private vs connected AI, the Fortune 500 under-NDA block, six FAQs, and Service (pilot $10k–$15k Offer), FAQ and breadcrumb schema. Linked from the header, footer, services grid, AI integration page, sitemap, llms.txt and the knowledge base. **Owner, please check the claims:** no certification, BAA or audit report is claimed; pricing is the knowledge-base pilot range and "a few weeks to about three months"; hardware is "sized separately", with no number. |
| 3 | Partly done: /services/dotnet-migration added in PR #20; /services/legacy-modernization itself not yet rebuilt. |

## 4. Phase 3, days 61–90 (Jan 1 – Jan 30): get mentioned off-site and scale what converts

| # | Task | Owner | Done when |
|---|---|---|---|
| 1 | Get listed in "best .NET modernization companies", "top RFID software developers" and "best offshore development companies" roundups. Pitch Clutch and GoodFirms category leaders and 10 blog roundups. | Owner, with Claude finding targets and drafting pitches | 3 listings |
| 2 | Profile completeness everywhere AI answers draw from: Clutch, GoodFirms, DesignRush, TechReviewer, Trustpilot, LinkedIn company page and Crunchbase. Use the same description, services, prices and HQ on each. | Owner, Claude supplies copy | All match |
| 3 | Reddit and community answers: answer 2 real questions a week in r/dotnet, r/csharp, r/sysadmin, r/logistics, r/ITManagers. Give real advice, and link only when it helps. | Owner | 16 helpful answers |
| 4 | LinkedIn: 2 posts a week turning blog posts and case studies into short lessons, plus founder outreach to 20 target accounts a week with a link to a lead magnet. | Owner (Claude drafts) | Steady cadence |
| 5 | YouTube: 3 short walkthroughs (the modernization assessment, the RFID demo, the IoT simulator), embedded on their pages with VideoObject schema. | Owner records, Claude embeds | 3 live |
| 6 | Appear on 2 podcasts or webinars about legacy modernization or private AI. | Owner | 2 booked |
| 7 | Houston/Texas page: "Custom software development company in Houston" with local proof, the address, a map and LocalBusiness schema. | Claude | Live |
| 8 | Lead scoring live in the CRM or sheet (section 6), with a weekly review of which sources bring high-score leads. | Owner + Claude | Running |
| 9 | Scale the winners. Double down on the 2 pages and 1 magnet with the highest lead rate. Expand them, add internal links, and run a second A/B round. | Claude | Done |
| 10 | Month-2 title rewrite for pages that are still high-impression and low-click (once a month at most). | Claude drafts, Owner publishes | Logged |

---

## 5. Conversion on the site (applies across all phases)

- **Above the fold, on every service page:** a headline that names the outcome, a one-line proof (a rating or client logo), the main CTA "Get a free project estimate", the secondary CTA "Book a 20-min call", and click-to-call on mobile.
- **Forms:** 4 to 5 fields at most. The budget field is a range dropdown. Show a "Reply within 1 business hour" promise next to the button.
- **Booking:** a Calendly link in the header on desktop, a sticky "Book a call" bar on mobile, and the booking link on the thank-you page.
- **Lead magnet offers:** exit-intent and scroll offers matched to the page topic (section 3, task 8).
- **Speed and mobile:** Core Web Vitals pass on mobile for the top 10 landing pages. Load the hero video only on desktop, and defer third-party scripts.
- **A/B tests**, run one at a time per page for at least 2 weeks or 100 conversions-worth of traffic:
  1. Contact form with 4 fields vs the current one.
  2. Homepage main CTA "Get a free estimate" vs "Book a call".
  3. Blog end-of-post CTA with a lead magnet vs the "free estimate" CTA.
  4. Pricing page with the cost estimator above the fold vs below the tiers.
  5. Service page answer box with the price range vs without.

## 6. Follow-up

**Response speed:** reply to every enquiry within 1 business hour on weekdays, US time. Leads contacted within an hour are far more likely to convert. Use an auto-reply that gives a booking link straight away.

**Nurture sequence for lead magnet sign-ups** (5 emails over 14 days):

1. Day 0: the asset itself plus one quick win from it.
2. Day 2: the most common mistake in this kind of project and how to avoid it.
3. Day 5: a case study with numbers that matches the magnet's topic.
4. Day 9: what a first slice or pilot looks like, its typical range and timeline.
5. Day 14: a direct offer of a free 30-minute architecture review, with a booking link.

After that, a monthly newsletter.

**Lead scoring:**

| Signal | Points |
|---|---|
| Work email (not a free webmail address) | +10 |
| Company of 50+ people | +10 |
| Budget given at or above $15k | +20 |
| Lead offer (.NET, RFID, private AI) | +15 |
| Booked a call | +25 |
| Visited /pricing or a case study | +5 each |
| Job seeker, vendor or student | −50 |

A score of 50 or more means a reply from the owner the same day. 25 to 49 goes to nurture and a reply within 1 day. Under 25 gets a polite template.

## 7. Measurement

- **GA4 key events:** `generate_lead` (method `contact_form` or `calendly`), `lead_magnet_signup` (to be added in phase 2), and `tool_lead_submit`.
- **Supporting events:** `cta_contact_click`, `calendly_open`, `contact_email_click`, `contact_phone_click`, `tool_consultation_click`, `contact_form_start` (first focus on the contact form, for completion rate).
- **Reports, weekly:** leads by `sessionDefaultChannelGroup` and by landing page, the "AI Assistant" channel separately (chatgpt.com, perplexity.ai, gemini.google.com, copilot), and directory referrals separately.
- **Bot filter:** exclude Singapore and China "Direct" sessions with under 5 seconds of engagement.
- **Search Console:** impressions vs clicks by page and by query group (brand, lead offers, informational). Watch CTR on pages ranked 1 to 10.
- **CRM or sheet:** source, landing page, score, status (new, qualified, proposal, won, lost), deal value. Monthly figures: lead-to-client rate and **revenue per channel**.
- **Ask on the form:** "How did you hear about us?" with options that include "ChatGPT / AI assistant". AI referrals are under-counted in GA4 because many arrive as Direct.

## 8. Quick fixes from the last 28 days of data

Titles live in Firestore. Edit them in the blog admin, once a month at most.

| Page | 28-day impressions | Position | Suggested title |
|---|---|---|---|
| /blog/azure-devops-vs-github-actions-enterprise | 395 | 19.7 | Azure DevOps vs GitHub Actions (2026): Which to Choose? |
| /blog/headless-commerce-enterprise-ecommerce | 123 | 12.8 | Enterprise Headless Commerce: When It Pays Off [2026] |
| /services | 118 | 5.3 | Software Development Services: Modernization, RFID & AI |
| /blog/zero-downtime-database-migration-strategies | 110 | 7.8 | Database Cutover Without Downtime: CDC Migration Plan [2026] |
| /blog/php2shell-wordpress-to-nextjs-migration | 96 | 7.8 | WordPress to Next.js Migration: Enterprise Guide [2026] |
| /blog/vb-net-migration-strategies-modern-stack | 96 | 17.8 | VB to .NET Migration: Strategy, Tools and Costs [2026] |
| /blog/salesforce-custom-development-best-practices | 86 | 12 | Custom Salesforce & SFCC Development: Best Practices [2026] |
| /blog/software-maintenance-support-best-practices | 70 | 12 | Enterprise Software Maintenance: Models, Costs, SLAs |

Other quick fixes:

- **Sitemap:** 89 URLs, 0 errors. No action needed.
- **Google Business Profile:** see phase 1, task 8.
- **Page speed:** see phase 1, task 12.
- **Forms:** the contact form works, and lead tracking was added on Oct 31.
- **Tracking gaps:** no CRM, no `lead_magnet_signup` event, and no "how did you hear" field.

## 9. Buyer-question content queue

Each item is answered on a service page (in an FAQ or answer box) or in a post with a direct answer up top, a price range and a CTA.

| Question buyers ask | Where it gets answered |
|---|---|
| How much does VB.NET to .NET migration cost? | Legacy modernization page + post |
| How long does a .NET Framework to .NET 8 migration take? | Legacy modernization page + post |
| Rewrite vs migrate a legacy app: which is better? | Post |
| How to choose a .NET modernization partner (with red flags) | Post |
| How much does RFID asset-tracking software cost? | RFID page + post |
| RFID vs barcode for warehouse inventory: ROI | Post + RFID calculator |
| Can we run an LLM on-prem? What does private AI cost? | Private AI page + post |
| Custom software development cost in 2026, by team type and region | /pricing + cost estimator |
| Dedicated team vs staff augmentation vs fixed price | Refresh the existing post |
| Offshore vs nearshore vs US dev team: pros, cons, rates | Post |
| Mistakes to avoid when outsourcing software development | Post |
| Alternatives to [big consultancy] for mid-market modernization | Post |

## 10. Weekly routine checklist (for the scheduled pass)

1. Work out which phase applies from today's date (section 2, 3 or 4). Pick the highest-ranked task in that phase that isn't done yet and Claude owns. Do it on a branch and open a PR. Don't push to main.
2. Pull the data for section 7: GA4 leads by channel and landing page, AI assistant sessions, GSC impressions vs clicks. Use the last 7 and 28 days compared with the prior period, with the bot filter applied.
3. Find title and meta candidates (page-one positions, 30+ impressions, 0 clicks). Check the change log first, and skip any page changed in the last 30 days.
4. Update the status column of the phase tables and the change log.
5. On the first Sunday of each month, also run the AI visibility prompt panel in section 11 and log the results.
6. Report in under 15 lines: qualified leads this week and month to date against the phase target, top lead sources and pages, what shipped, owner tasks that are overdue, and next week's single focus.

## 11. AI search visibility: getting cited by ChatGPT, Claude, Perplexity, Gemini, Copilot and AI Overviews

AI assistants recommend providers they can (a) crawl, (b) understand as one consistent entity, (c) quote in short direct answers, and (d) see confirmed on other sites. Each item below maps to one of those four.

### Shipped Nov 1, 2026

- **robots.txt:** all major AI crawlers and AI search fetchers are explicitly allowed: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Bingbot, Applebot-Extended, Amazonbot, meta-externalagent, DuckAssistBot, MistralAI-User and others. The list is in `src/app/robots.ts`.
- **llms.txt:** rewritten around the three lead offers, with direct answers, price ranges, both legal entities and tool links. Unverified claims (Fortune 500, team size, zero-downtime promises) are removed until the owner confirms them.
- **Organization schema:** the description and `knowsAbout` now lead with .NET modernization, RFID software and private AI.
- **GA4:** a new `ai_referral` event fires once per session when a visit comes from ChatGPT, Perplexity, Gemini, Claude, Copilot, DeepSeek, Meta AI, Grok, You.com or Mistral, based on the referrer or utm_source. `generate_lead` now carries an `ai_source` parameter, so leads can be tied back to the AI assistant that sent them.

### Owner actions (one-time)

| # | Task | Why |
|---|---|---|
| 1 | In GA4 Admin, go to Custom definitions and add the event-scoped custom dimensions `ai_source` and `landing_page`. | Lets reports show leads and visits by AI assistant |
| 2 | Verify the site in **Bing Webmaster Tools** (you can import it from Search Console) and submit the sitemap. | ChatGPT search and Copilot draw heavily on Bing's index. Bing also reports AI citation data for Copilot |
| 3 | Confirm the true company facts: team size, whether any Fortune 500 client can be claimed, and founding year. Claude then makes About, the homepage, schema, llms.txt and every directory profile match. | Inconsistent facts make AI models hedge or skip the brand |
| 4 | Create a **Wikidata** item for Stellix Soft LLC (company, founded 2020, Houston, website, LinkedIn, Clutch). | A widely used entity source for Google's Knowledge Graph and LLMs |
| 5 | Make the LinkedIn, Crunchbase, Clutch, GoodFirms, DesignRush, TechReviewer and Trustpilot descriptions match llms.txt word for word in the first sentence. | Consistent mentions everywhere strengthen the entity |

### Claude tasks, slotted into the phases

| Phase | Task |
|---|---|
| 1 | Add **IndexNow** (Bing, Yandex, Seznam; not the Google Indexing API) to ping on publish for blog posts and new pages. |
| 1 | Make sure each service page and pricing page opens with a 40 to 60 word "answer box" that states what the service is, who it's for, the price range and the timeline, in plain sentences an AI can quote. |
| 2 | Add `FAQPage` schema with buyer questions (section 9) to every lead-offer page, and `HowTo`-style numbered process sections. |
| 2 | Add "Last updated" dates and author or reviewer bylines (with a `Person` schema and LinkedIn `sameAs`) to blog posts and service pages. AI search favours fresh content with named authors. |
| 2 | Publish comparison and "best X" pages buyers ask AI about, written fairly: "Best .NET modernization companies for mid-market", "RFID software vendors compared", "Private LLM deployment partners". Include competitors honestly, along with Stellix Soft's fit. |
| 3 | Original data that AI can cite: publish one small benchmark or survey (for example "What VB.NET migrations actually cost: 2026 data from 20 projects"). Statistics pages earn citations and links. |
| 3 | Expand llms.txt with a `/llms-full.txt` that holds the full text of the lead-offer pages and the FAQs. |

### Off-site mentions (owner, with Claude drafting)

AI answers lean on third-party sources more than on the company's own site. Priorities:

1. Clutch and GoodFirms reviews that name the service ("VB.NET migration", "RFID tracking portal").
2. Inclusion in "top/best [service] companies" roundups and directory category pages (section 4, task 1).
3. Reddit and community answers (r/dotnet, r/csharp, r/sysadmin, r/logistics, r/LocalLLaMA for private AI).
4. LinkedIn articles from the founder on modernization and private AI, which get picked up by Bing and Copilot.
5. YouTube walkthroughs with transcripts. YouTube is a common citation source in Gemini and AI Overviews.
6. Podcast and guest-post bios that use the same one-line description as llms.txt.

### Measuring AI visibility

1. **AI referrals and leads (weekly):** in GA4, the "AI Assistant" default channel plus the `ai_referral` event and `generate_lead` broken down by `ai_source`. Also count answers of "ChatGPT / AI assistant" to the "How did you hear about us?" form field (phase 1).
2. **Prompt panel (monthly, first Sunday):** ask the same 20 buyer prompts in ChatGPT (with search on), Perplexity, Gemini, Claude, Copilot and Google AI Mode / AI Overviews. For each prompt and engine, record: mentioned (yes/no), cited with a link (yes/no), position in the list, and which page was cited. Keep the log in `docs/ai-visibility-log.md`. Starter prompts:
   - "best company to migrate VB.NET to .NET 8"
   - "how much does a VB.NET to .NET migration cost"
   - ".NET modernization partner for mid-sized company US"
   - "RFID asset tracking software development company"
   - "who builds custom RFID warehouse software"
   - "private LLM deployment on-premise consultant"
   - "secure AI integration company for healthcare data"
   - "offshore software development company with US hours"
   - "dedicated .NET developers cost per month"
   - "custom software development company Houston"
   - "Stellix Soft reviews"
   - "is Stellix Soft legit"
   - plus 8 more drawn from section 9's buyer questions.
3. **Search Console:** watch long, question-style queries (10+ words). These are often AI Mode follow-ups and show which answers Google trusts the site for.
4. **Bing Webmaster Tools:** the AI performance and citation reports for Copilot, once the site is verified.

### Targets

| Metric | Day 30 | Day 60 | Day 90 |
|---|---|---|---|
| Prompt panel: prompts where Stellix Soft is mentioned in at least one engine | baseline | 4 of 20 | 8 of 20 |
| Prompt panel: brand prompts ("Stellix Soft reviews") answered correctly with consistent facts | baseline | all engines | all engines |
| AI assistant sessions per month | 8 | 15 | 30 |
| Leads with an `ai_source` set | track | 1+ | 2–3 per month |

## Change log

| Date | Page | Change |
|---|---|---|
| 2026-10-31 | / | Title now starts with "Stellix Soft" |
| 2026-10-31 | /about | Removed the duplicate brand from the title |
| 2026-10-31 | All blog posts | Added the end-of-post service CTA |
| 2026-10-31 | Site-wide | Added generate_lead and CTA click tracking |
| 2026-11-01 | robots.txt, llms.txt, schema | AI crawler access, llms.txt rewrite, schema description and knowsAbout |
| 2026-11-01 | Site-wide | Added the ai_referral event and ai_source on generate_lead |
| 2026-11-01 | schema, llms.txt | Team size set to 50+ to match the About page |
| 2026-11-01 | /, /pricing, /services/legacy-modernization, /services/iot-software, /services/ai-integration-services | Hero CTAs: "Get a free project estimate" (main), "Book a 15-min call" (secondary), click-to-call on mobile |
| 2026-11-01 | /contact, /services/enterprise-development, schema, knowledge base | Discovery call length changed from 30 to 15 minutes to match Calendly |
| 2026-11-08 | /contact | Form shortened: optional phone, help and SMS opt-ins collapsed; budget is now a range dropdown; "How did you hear" is a dropdown with an AI assistant option |
| 2026-11-09 | /services/enterprise-development | Title and H1 now "Enterprise Software Development Services & Solutions"; answer box, platform development section, 2 FAQs |
| 2026-11-09 | /services/iot-software | Title now "IoT Software Development Services & Solutions"; answer box (RFID first), 1 FAQ |
| 2026-11-09 | /case-studies/enterprise-portal-modernization | Title now "Enterprise Portal Modernization: VB.NET to .NET Case Study"; description without unconfirmed claims |
| 2026-11-09 | Site-wide | Internal link and footer anchors for the enterprise and IoT pages |
| 2026-11-10 | robots.txt | Stopped blocking legacy junk paths (/detail/, /wp-*, /feed, …) and /_next/, so Google can see their 410s and render assets; only /api/ and /admin stay disallowed |
| 2026-11-10 | /opengraph-image, /twitter-image | X-Robots-Tag: noindex, so social preview images leave the "crawled - not indexed" report |
| 2026-11-10 | DevOps, e-commerce, maintenance, Salesforce service pages | Internal link to their matching blog post (all 4 were "crawled - not indexed" with zero internal links) |
| 2026-11-10 | /blog/software-maintenance-support-best-practices | Rewritten in the static file, which is what the live site serves (~340 → ~920 words): maintenance types, support agreement terms, takeover steps, plan prices from the knowledge base; new title and meta |
| 2026-11-10 | Blog (note) | Salesforce, headless commerce, Kubernetes and Docker posts are served from the CMS database, already ~1,900–2,300 words; static-file edits do not reach them. Left as is; only indexing requests needed |
| 2026-11-10 | Blog renderer | Markdown pipe tables now render as HTML tables (previously shown as raw text) |
| 2026-11-10 | Legacy 410 rules | Added /project-category/, /testimonials/, /skills/, /software-team, bare /category/, /ctg/ and /e/ (found in the Search Console 404 sample; 94% of that sample was /detail/, already 410) |
| 2026-11-10 | Old WordPress posts | 301s from /custom-mobile-app-development-stellixsoft and /best-mobile-app-development-tools to the mobile service page, and /best-software-developers-eastern-europe to the dedicated team page |
| 2026-11-23 | /contact, /pricing quote form | Vendor-pitch filter: required "What is your message about?" field, honeypot, minimum fill time, link limit and pitch/job phrase detection (`src/lib/lead-screening.ts`). Pitches are still emailed with a "[Not a lead]" subject tag; bots are dropped. `generate_lead` now fires only for genuine new-business enquiries (contact and quote forms) |

| 2026-11-23 | Blog (mechanism) | New `src/data/blog-seo-enhancements.ts`: per-slug search title, meta, quick-answer box, extra sections and FAQs (with FAQPage schema), applied to CMS and static posts alike. Use it instead of editing the static file for CMS-served posts |
| 2026-11-23 | /blog/vb-net-migration-strategies-modern-stack | Title "VB to .NET Migration: VB6 & VB.NET to .NET 8"; quick answer; VB6 vs VB.NET table; migration tools table; cost and timeline; 4 FAQs |
| 2026-11-23 | /blog/zero-downtime-database-migration-strategies | Title "Zero-Downtime Database Migration: CDC & Cutover"; quick answer; database live-migration table; cutover checklist; 3 FAQs; link to legacy and .NET migration pages |
| 2026-11-23 | /blog/azure-devops-vs-github-actions-enterprise | Title "GitHub Actions vs Azure DevOps (2026 Guide)"; quick answer; feature table; pricing model; GitHub Enterprise vs Azure DevOps; "Is GitHub replacing Azure DevOps?"; Artifacts vs Packages; 3 FAQs |
| 2026-11-23 | /blog/real-time-logistics-tracking-system-architecture | Title "Real-Time Logistics Tracking: Truck APIs & ETAs"; direct answer to the truck API question; capability table; 2 FAQs |
| 2026-11-23 | /blog/dedicated-development-team-vs-staff-augmentation | Title "Staff Augmentation vs Dedicated Team: Cost & Fit"; quick answer with real rates; three-model comparison table |
| 2026-11-23 | /blog/headless-commerce-enterprise-ecommerce | Title "Enterprise Headless Commerce: Architecture Guide"; headless vs monolithic, platform, B2B, OMS/ERP and migration sections; 3 FAQs |
| 2026-11-23 | /blog/iot-device-management-platform-architecture | Title "IoT Device Management Architecture Guide"; five-layer table; platform comparison; OTA at scale; 2 FAQs |
| 2026-11-23 | 14 related posts | Closing internal link to the enterprise, IoT, maintenance or .NET migration service page |
| 2026-11-23 | /blog/migrate-azure-devops-to-github | New post |
| 2026-11-23 | /services/enterprise-development | Fortune 500 under-NDA proof block; cost table; "why a mid-size partner"; single-tenant to multi-tenant re-architecture; case study links; Service schema Offer with price range. Title unchanged (next allowed Dec 9) |
| 2026-11-23 | /services/iot-software | Delivery phases, stack, links to RFID page, tools and 5 IoT guides; Fortune 500 under-NDA block. Title unchanged (next allowed Dec 9) |
| 2026-11-23 | /services/e-commerce-development | New "Headless commerce development services" section (#headless-commerce) |
| 2026-11-23 | /services/maintenance-support | Title "Enterprise Software Maintenance & Support Services"; meta with plan price |
| 2026-11-23 | /industries/healthcare-and-medtech | "Hospital and clinical software development" section with links to the HIPAA, FHIR and telemedicine posts |
| 2026-11-23 | /services/dotnet-migration, /services/rfid-software-development | New service pages (lead offers 1 and 2) with FAQ, Service and breadcrumb schema; added to header, footer, services grid, sitemap, internal links and llms.txt |
| 2026-11-23 | llms.txt, Organization schema, knowledge base | Fortune 500 clients under NDA |

## Weekly pass log

### Nov 29, 2026 (day 29, phase 1)

- **Leads (GA4):** not pulled. GA4 property 500359903 is still not shared with the analytics connector.
- **Search Console, 28 days to Nov 26:** 23 clicks and 6,503 impressions (CTR 0.35%, average position 29.2), against 40 clicks and 3,500 impressions in the 28 days before. **Last 7 days:** 3 clicks and 1,607 impressions, against 7 and 2,544. Impressions keep rising while clicks fall. Brand searches gave 7 of the 23 clicks.
- **Biggest page:** the Azure DevOps vs GitHub Actions post had 2,692 impressions at position 8.9 and 0 clicks. Its new title went live on Nov 23, so the effect will show from about Dec 6.
- **Page one with 30+ impressions and 0 clicks, now eligible:** /about (99 impressions, position 7.1) from Nov 30, and /services, /contact and /pricing from Dec 1. They are the first job of the Dec 6 pass.
- **Shipped:** phase 2 task 2 (private AI deployment page), in the same PR as tasks 9 and 12.

### Nov 22, 2026 (day 22, phase 1)

- **Leads (GA4):** not pulled. GA4 property 500359903 is still not shared with the analytics connector.
- **Search Console, 28 days to Nov 19:** 28 clicks and 5,957 impressions (CTR 0.5%, average position 29.3), against 36 clicks and 3,005 impressions in the 28 days before. **Last 7 days:** 7 clicks and 2,544 impressions, against 7 and 1,217. Impressions doubled, but clicks are flat.
- **Query groups:** brand searches gave 10 clicks. Lead-offer pages got no clicks: /services/enterprise-development had 1,291 impressions at position 48, /services/iot-software 367 at 57, and /services/legacy-modernization 16 at 60. Informational: the Azure DevOps vs GitHub Actions post now has 2,089 impressions at **position 9.1** with 0 clicks. It is the biggest opportunity on the site.
- **Page one with 30+ impressions and 0 clicks:** azure-devops-vs-github-actions-enterprise (2,089), /about (126), php2shell-wordpress-to-nextjs-migration (113), /services (96), /contact (61), /pricing (56), the enterprise portal case study (56), zero-downtime-database-migration-strategies (47), /blog (45), real-time-logistics-tracking-system-architecture (39). The static pages stay frozen until Dec 1.
- **Blog titles proposed (owner, blog admin):** the three from Nov 15, plus azure-devops-vs-github-actions-enterprise → "Azure DevOps vs GitHub Actions (2026): Which Should You Choose?" with the meta "Side-by-side comparison of pipelines, pricing, security and migration effort, with a decision table for enterprise teams."
- **Shipped:** phase 1 task 12 (mobile page weight), in the same PR as task 9.

### Nov 15, 2026 (day 15, phase 1)

- **Leads (GA4):** not pulled. GA4 property 500359903 is still not shared with the analytics connector, so leads, AI referrals and the bot filter can't be checked.
- **Search Console (now connected):** 28 days to Nov 12: 32 clicks, 4,374 impressions (CTR 0.7%, average position 34.7), against 40 clicks and 2,702 impressions in the prior 28 days. Last 7 days: 7 clicks, 1,217 impressions (prior 7: 6 clicks, 1,135 impressions).
- **Query groups (28 days):** brand ("stellix soft", "stellix soft llc", "stellixsoft", "stellix") gave 13 of the 32 clicks. Lead-offer queries had 0 clicks: "enterprise software development services" 995 impressions at position 48, "enterprise platform development services/solutions" 265 at 55–57, IoT device management queries about 100 at 38–67. Informational: the Azure DevOps vs GitHub Actions post had 730 impressions and 0 clicks at position 12, mostly odd "github actions vs X" comparisons.
- **Page one with 30+ impressions and 0 clicks:** /about (151), /services (123), /blog/php2shell-wordpress-to-nextjs-migration (111), /contact (67), /blog/zero-downtime-database-migration-strategies (64), /case-studies/enterprise-portal-modernization (62), /blog (60), /pricing (56), /blog/real-time-logistics-tracking-system-architecture (45). The static pages were all changed Oct 31–Nov 9, so they wait until Dec 1.
- **Blog titles proposed (owner, in the blog admin):**
  - zero-downtime-database-migration-strategies → "Database Cutover Without Downtime: A CDC Migration Plan" (matches "how to replicate a database with minimal downtime (cutover strategy)" and "how do I plan a cutover for a production database migration?")
  - real-time-logistics-tracking-system-architecture → "Real-Time Logistics Tracking: Live Location, ETAs and Proof of Delivery" (matches "what truck API capabilities should logistics software include for live location, ETAs, and proof of delivery?" and "real-time cargo tracking system architecture")
  - php2shell-wordpress-to-nextjs-migration → "Migrating a Legacy PHP or WordPress Site to Next.js Securely" (matches "who can migrate a legacy php site to next.js or django securely")
- **Shipped:** phase 1 task 9 (LocalBusiness schema), in a PR.

### Nov 1, 2026 (day 1, phase 1)

- **Health:** home, /contact, /pricing, the legacy modernization, IoT and AI integration pages, and the 3 newest posts all load. robots.txt (all AI crawlers allowed), sitemap.xml (89 URLs) and llms.txt (lead offers first) are served. Checked by fetching each page; exact status codes and PageSpeed could not be measured because the cloud runner can't reach stellixsoft.com directly.
- **Data:** not pulled. The only analytics connector available reads primecode.ai (GSC) and the PrimeCode GA4 account; it has no access to stellixsoft.com or GA4 property 500359903. Leads, AI referrals and GSC query groups are unknown this week.
- **Contact form:** 12 fields plus 3 checkboxes. Phase 1 task 6 (cut to 4 or 5) is the next Claude task.
- **Shipped:** phase 1 task 5 (hero CTAs), in a PR.
- **AI visibility panel:** not run, see `docs/ai-visibility-log.md`.

### Nov 8, 2026 (day 8, phase 1)

- **Health:** home, /contact, /pricing, the legacy modernization, IoT and AI integration pages, three blog posts, robots.txt, sitemap.xml (89 URLs) and llms.txt all return 200. The new hero CTAs from PR #6 are live. PageSpeed still can't be reached from the weekly pass.
- **Data:** not pulled. There is still no Search Console or GA4 connector for stellixsoft.com (property 500359903), so leads, AI referrals and query groups are unknown.
- **Facts to align:** llms.txt says "50+ engineers", while the homepage footer says "Global Team of 55+ Experts". Owner to confirm one number (phase 1, task 4).
- **Shipped:** phase 1 task 6 (shorter contact form, PR #10), plus `contact_form_start` tracking (PR #9).
- **AI visibility panel:** not due (runs on the first Sunday of the month).
| 2026-11-15 | Site-wide schema | Added a ProfessionalService (LocalBusiness) node for Stellix Soft LLC, Houston, with hours and parentOrganization; no rating markup |
| 2026-11-22 | All pages with a hero video | Video loads only on desktop widths (no reduced motion or data saver); phones get a 23 KB still frame; desktop downloads the video once instead of twice; section backgrounds recompressed (1.1 MB → 157 KB) |
| 2026-11-29 | /services/private-ai-deployment | New service page (lead offer 3) with FAQ, Service and breadcrumb schema; added to header, footer, services grid, sitemap, llms.txt, knowledge base and the AI integration page's internal links |
