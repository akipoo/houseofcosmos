---
name: House of Cosmos
description: Designed for Tomorrow. Rooted in Legacy. Sales website for a Thane real estate developer.
colors:
  forest-night: "#052218"
  forest-raised: "#0b3326"
  cosmos-orange: "#f58622"
  cosmos-orange-soft: "#f9a95f"
  cosmos-orange-text: "#b0560c"
  ivory-paper: "#fffdf9"
  warm-sand: "#f7f2ea"
  ink-text: "#22302a"
  sage-muted: "#5f6b65"
  hairline: "#e7dfd2"
  mist-on-forest: "#c3d1ca"
typography:
  display:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "clamp(2.1rem, 4vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.15
  headline:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "clamp(1.7rem, 3.2vw, 2.625rem)"
    fontWeight: 400
    lineHeight: 1.15
  title:
    fontFamily: "Marcellus, Georgia, serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Afacad, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  lead:
    fontFamily: "Afacad, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Afacad, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    letterSpacing: "0.22em"
rounded:
  field: "10px"
  card: "14px"
  pill: "999px"
spacing:
  section: "clamp(3.5rem, 8vw, 6.5rem)"
  section-phone: "3.2rem"
  gutter: "1.4rem"
  container: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.cosmos-orange}"
    textColor: "{colors.forest-night}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem"
  button-primary-hover:
    backgroundColor: "{colors.cosmos-orange-soft}"
  button-outline:
    textColor: "{colors.forest-night}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem"
  card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.card}"
    padding: "1.6rem"
  input:
    backgroundColor: "#ffffff"
    rounded: "{rounded.field}"
    padding: "0.85rem 1rem"
---

# Design System: House of Cosmos

## Overview

**Creative North Star: "The Living Orbit"**

The legacy sits at the centre and everything new circles it. Suraj Parmar's story, the signature artwork and the sun mark are the still point; homes, numbers and projects move around them in calm, balanced arcs. The site should feel warm, unhurried and quietly cosmic: never flashy, never generic real-estate luxury. Proof (MahaRERA, IGBC Platinum, awards, 20,000+ families) is part of the orbit, not a footnote.

Two surfaces alternate: deep forest night for moments of weight (hero, numbers, enquiry) and ivory or warm sand paper for reading. The orange of the sun is the only accent and is used sparingly as light: buttons, numbers, the logo, orbit lines. Concentric orbit rings, the sun-mark watermark and half-sun page headers are the recurring signature; they sit behind content at low opacity and move slowly or not at all.

**Key Characteristics:**
- One warm accent (cosmos orange) on forest green and ivory.
- Classical serif headlines (Marcellus) over a soft humanist sans (Afacad).
- Orbit rings and the sun mark as the brand's signature texture.
- Real photography of real projects; no stock imagery or AI renders.
- Generous space, slow easing, phone-first layouts with a pinned action bar.

## Colors

A forest-and-sun palette: deep green grounds, warm paper for reading, one orange light.

### Primary
- **Cosmos Orange** (#f58622): the sun. Primary buttons, stat numbers, orbit lines, icon accents and text on forest-night only. Never body text on light paper.
- **Cosmos Orange, text** (#b0560c): the same orange darkened for small text and links on ivory or sand (4.9:1).

### Neutral
- **Forest Night** (#052218): hero, numbers band, enquiry band, footer; also the ink of buttons on orange.
- **Forest Raised** (#0b3326): cards and form panels on forest night.
- **Ivory Paper** (#fffdf9): the default page.
- **Warm Sand** (#f7f2ea): alternate sections, to separate without lines.
- **Ink Text** (#22302a) for body copy; **Sage Muted** (#5f6b65) for secondary copy on light; **Mist on Forest** (#c3d1ca) for body copy on forest night.
- **Hairline** (#e7dfd2): card and field borders.

**The One Sun Rule.** Orange is light, not paint: it covers no more than about a tenth of any screen. Large orange areas only for the primary button and the phone action bar's booking cell.

**The Readable Orange Rule.** Orange text on ivory or sand always uses Cosmos Orange, text (#b0560c); bright orange text appears only on forest night.

## Typography

**Display Font:** Marcellus (with Georgia, serif)
**Body Font:** Afacad (with system-ui, sans-serif)

**Character:** Marcellus brings carved, Art Deco-era capitals and calm authority to headlines; Afacad keeps body copy soft, modern and easy to read on a phone.

### Hierarchy
- **Display** (400, about 48px on desktop, 1.1): page headlines. Matches the original WordPress site (Marcellus h1 48px).
- **Headline** (400, about 42px on desktop, 1.1): one per section (original site h2 42px).
- **Title** (400, about 18px): card and block titles (original 15–17px).
- **Lead** (400, about 17px, 1.6): the paragraph that opens a section, max about 720px wide.
- **Body** (400, 16px, 1.65): all running text, 65–75 characters per line (original 15–16px).
- **Label** (600, 0.8rem, 0.22em tracking, uppercase): dates, tags, small meta. Used only when the label carries information.

**The WordPress Type Rule (exact, read from the live site 10 Dec).** Section titles Marcellus 22px (24px on phones) with an Afacad 16px subtitle; paragraphs Afacad 15–16px, line-height about 1.3–1.4; card titles Marcellus 15px; blog card titles Marcellus 17px; counters Marcellus 28px with Afacad 17px labels; buttons Marcellus 15px with 1px tracking; nav Afacad 15px regular; page titles Marcellus 32px. These values win over the hierarchy list below.

**The Original Scale Rule.** Akshit asked (10 Dec) to keep the type as on the original website: modest Marcellus headings, no oversized display type, no coloured or all-caps display lines, no negative letter-spacing. Bigger, "bolder" type reads as AI-generated to him.

**The One Scale Rule.** Every page uses the shared size tokens (`--t-meta`, `--t-small`, `--t-body`, `--t-lead`, `--t-h3`, `--t-h4`); no one-off font sizes in pages.

**The Signature Rule.** "A Suraj Parmar Legacy" is always the handwritten signature image, never set in a font.

## Layout

Single centred container (max 1180px, 1.25rem side margins; 1.1rem on phones). Sections breathe with clamp(3.5rem, 8vw, 6.5rem) vertical padding (3.2rem on phones) and alternate ivory, sand and forest-night backgrounds instead of using divider lines. Content uses a two-column split (text beside photo) or an auto-fit grid of cards (min 300px). On phones (≤700px) card grids become horizontal swipe rows with snap, the project list becomes two columns, forms stack to one column and the enquiry popup becomes a bottom sheet. A fixed action bar (Call, WhatsApp, Book a visit) sits at the bottom on screens up to 960px.

## Elevation & Depth

Mostly flat, with depth from tonal layering (forest night under forest raised; ivory under white cards) and the orbit-ring textures behind content. Shadows are soft and rare.

### Shadow Vocabulary
- **Lift on hover** (`box-shadow: 0 14px 34px rgba(5,34,24,.12)`): project and blog cards as they rise 4px on hover.
- **Form float** (`box-shadow: 0 20px 50px rgba(5,34,24,.06)`): white form panels on light sections.

**The Calm Surface Rule.** Surfaces are flat at rest; motion and shadow respond to the visitor, never decorate idle.

## Shapes

Gently rounded rectangles (14px) for cards, photos and panels; softer 10px for form fields; full pills for buttons, tags and filters. Circles belong to the brand marks: the sun, orbit rings and social icons. No sharp-cornered panels and no side-stripe accent borders.

## Components

### Buttons
- **Shape:** full pill (999px).
- **Primary:** cosmos orange with forest-night text, 0.9rem × 1.6rem padding, 600 weight. Used for "Book a site visit".
- **Hover / Focus:** softens to #f9a95f.
- **Outline:** 1.5px current-colour border on transparent; white on forest night, forest on ivory. Used for secondary actions ("Explore Trividh", "View all projects").

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** white on ivory or sand; forest raised on forest night.
- **Border:** 1px hairline (#e7dfd2).
- **Internal Padding:** 1.6rem.

### Inputs / Fields
- **Style:** 1.5px hairline border, 10px radius, white (forest raised on dark panels), 1rem text.
- **Focus:** border turns cosmos orange.
- **Phone fields** accept spaces and +91 and explain errors in plain words.

### Navigation
Logo left, six text links (Afacad 500), primary "Book a site visit" pill right. Current page and hover in orange text. On ≤960px a menu button opens a full-width list (adds Channel Partners); the pinned bottom action bar takes over the primary action.

### Principle flip cards (signature)
Photo front with title and a one-line plain summary; tap or hover turns the card to a forest-night back with the full text over a faint orbit ring. Cards grow to fit their text.

### Legacy block (signature)
Logo, then the signature image, then the founder story in lead text, centred, on ivory with orbit rings behind. Its one authored motion: when it scrolls into view the logo settles and the signature writes itself left to right (about 1.8s, clip-path); the story text is never hidden.

### Motion
One focal moment (the signature writing itself); everything else is quiet. Page-header half suns rise in once on load. Orbit rings turn very slowly (140–160s a turn) and only while on screen. Section content rises 18px and fades in over 0.8s, at most four staggered items. Cards stay still on hover; their photo zooms and shadow deepens. Forms show "Sending your request" with a small turning ring while submitting. Easing cubic-bezier(.16,1,.3,1). With reduced motion: no rotation, no writing effect, no rising; content simply appears.

## Do's and Don'ts

### Do:
- **Do** keep Marcellus for headings and Afacad for text (Akshit's instruction, carried over from the original site).
- **Do** use real project photography and the brand film; label renders as artist's impressions where needed.
- **Do** place the MahaRERA number and QR wherever Trividh is promoted.
- **Do** use orbit rings, the sun-mark watermark and half-sun headers as the background signature, at low opacity.
- **Do** use one booking label everywhere: "Book a site visit".

### Don't:
- **Don't** set orange text on ivory or sand at #f58622; use #b0560c.
- **Don't** add small uppercase labels above headings unless they carry real information.
- **Don't** use stock photos, AI-generated renders, emoji, exclamation marks or "dream home" language.
- **Don't** type the tagline; use the signature artwork.
- **Don't** add side-stripe accent borders to boxes.
