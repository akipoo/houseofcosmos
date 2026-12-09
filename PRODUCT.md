# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: families buying a home to live in.** Salaried households in Thane and the wider Mumbai region (MMR), buying a 2 or 3 BHK, often a first home or an upgrade. They compare developers, check trust (legacy, MahaRERA, delivery record), the location and the real cost, then want a site visit. Most arrive on a phone.
- **Investors.** Buyers looking at Thane West for appreciation or rental income; they care about location, price per sq ft, certification and the developer's track record.
- **Brokers / channel partners.** Agents who sell to their own clients; they need the project facts and a way to register as a partner (/channel-partners/).
- Also present but secondary: job seekers (/career/) and readers of the blog (buyer guides, NRI guide).

## Product Purpose

houseofcosmos.co is the sales website of House of Cosmos, a Thane real estate developer. Its job is to turn interest into qualified enquiries and booked site visits for Trividh (Naupada, Thane West) and the projects that follow, and to make the brand's legacy and design approach credible. Success: qualified Trividh enquiries (company target 10 a month), booked site visits, and organic search traffic for Thane home searches.

## Positioning

House of Cosmos carries forward the legacy of the late Suraj Ramesh Parmar, founder of Cosmos Group: 24+ years and homes for 20,000+ families in Thane, including the Blue Revolution initiative. The new generation is led by an architect (Ar. Akshit Suraj Parmar), so the projects are design-led and green: Trividh is IGBC Platinum-certified, with greywater recycling, rainwater harvesting, solar for common areas, and Art Deco-inspired architecture. **The first thing a visitor should understand is the legacy they can trust;** design and sustainability come next, then the project on sale.

## Operating Context

- Visitors usually come from Google search, Instagram / Meta ads (Click-to-WhatsApp), WhatsApp shares and brokers.
- The conversion path: call, WhatsApp, or the "Book a site visit" form. Enquiries are answered by a Lead Manager within 15 minutes and lead to a visit to the Naupada sales office / Trividh site.
- Forms are Netlify Forms (`enquiry`, `channel-partner`, `career`). The site is static Astro, deployed from GitHub to Netlify.

## Capabilities and Constraints

- Pages: home, About, Projects, Trividh, SEO landing pages (new projects, green projects, 2 BHK, 3 BHK, premium flats in Naupada), blog (15 posts), Career, Contact, Channel Partners.
- Every promotional surface about Trividh carries the MahaRERA number P51700077697 and its QR code.
- Old WordPress URLs must keep working (public/_redirects).
- Projects: Trividh (ongoing); Cosmos County, Cosmos Lounge, Cosmos Horizon, Galaxy Tower, Cosmos Habitat, Cosmos Hawaiian, Cosmos Meluha, Cosmos Jewels and others (completed / upcoming) as listed in src/data/site.js.
- Undecided: testimonials (none confirmed real), the architect credit on project pages, the Suraj Parmar legacy page.

## Brand Commitments

- Name: House of Cosmos. Tagline artwork: "A Suraj Parmar Legacy", always the handwritten signature image, never typed.
- Brand line: "Designed for Tomorrow. Rooted in Legacy."
- Voice: poetic headlines, plain factual body copy (numbers, places, features). "We" to "you". No exclamation marks, no "world-class", "dream home", unverifiable superlatives or urgency gimmicks. The founder is referred to respectfully as the late Mr. Suraj Parmar.
- Logo (sun mark + HOUSE of COSMOS wordmark), GreenView Realtors partner logo on Trividh material.
- Akshit asked to keep the original WordPress site's fonts and visual details (concentric orbit rings, sun mark, logo moments, animations). The brand design system (Futura / Corsiva, #F38820, #161F1A) differs from the website; whether the website moves to it is an open decision. Until decided, the website keeps its current look.
- Approved facts: homes for 20,000+ families; 24+ years of legacy; 49.4 lakh sq.ft delivered; Trividh MahaRERA P51700077697; IGBC Platinum.

## Evidence on Hand

- Real project photos and renders in public/media/ (Trividh exterior and interior views, floor plans, completed Cosmos projects), the sales experience centre photo, the homepage brand film (public/media/hero.mp4).
- Awards: Times Realty Icons 2025 (Outstanding Sales), The Best of Bharat Award 2022, Times Realty Icons Awards 2020.
- MahaRERA QR code for Trividh; GreenView logo.
- Blue Revolution video (YouTube) about Suraj Parmar's work.
- Absent, do not fabricate: customer testimonials, reviews, prices, possession dates, press quotes.

## Product Principles

1. Trust before pitch: legacy and verifiable proof (MahaRERA, IGBC, awards, delivered homes) lead; claims stay factual.
2. One clear next step everywhere: book a site visit, with call and WhatsApp as alternatives.
3. Phone first: most visitors are on a phone, often from an ad or WhatsApp.
4. The legacy is shown, not shouted: respectful, warm, specific.
5. Every page should be findable for a real Thane home search.

## Accessibility & Inclusion

Text meets WCAG AA contrast (4.5:1 for body text). Touch targets at least 44px. Forms accept phone numbers as Indians type them (with spaces or +91).
