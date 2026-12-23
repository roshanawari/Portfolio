# PORTFOLIO BUILD SPEC v5 (ZIP = ANIMATION REFERENCE, MY OLD COLOUR THEME, OLD DATA, NO DATABASE)

> ## SOURCE AND THEME DIRECTIVE (read first, overrides everything below)
> **Take the attached zip file (`Portfolio-main`) as the reference for dynamic animation, but build it in MY colour theme, and add the required data from my old data folder.**
>
> 1. **Animation reference = the zip.** Every animation, timing, easing, trigger and interaction in Part 3 comes from the zip's source code. Recreate the *behaviour* exactly (structure, order, durations, formulas). Do not copy its colours, copy or personal content.
> 2. **Colour theme = my OLD colour theme, exactly as it was.** Use the colours, fonts and look from my old project (the same project as the old data folder). Do not use the zip's palette and do not invent a new one. At kick-off the AI **extracts the old theme tokens** from the old project (Tailwind config, `globals.css`, CSS variables, theme files) using the procedure in Part 3, section 1.0, writes them to `docs/THEME.md`, and shows me the result for approval before building. Wherever Part 3 mentions a zip colour (cream, ink, vermilion, accent) read it through the role mapping in section 1.0.
> 3. **Data = my old data folder.** All real content (name, bio, projects, skills, education, links, images) is taken from my existing project's old data folder, not from the zip and not invented. See PRD section 6.1 for the migration rules.
> 4. **No database.** Content lives in TypeScript files and `/public`. No Neon, auth, admin or CMS.
>
> **Order of precedence when sources disagree:** my data (old data folder) for content, my old theme for colour and look, the zip for motion behaviour, this document for everything else.
>
> **How to use it.** Save the four parts as `docs/PRD.md`, `docs/TECH.md`, `docs/UI_MOTION.md`, `RULES.md`, put the zip's source in a read-only `reference/` folder (or keep it open), put the old data folder at `old-data/` (path can be changed in the kick-off prompt), then tell your AI: *"Read RULES.md and all docs completely. Do not code yet. Inspect `reference/` and `old-data/`, list what maps where and what is missing, then wait for my go."*
>
> | Part | File | Purpose |
> | --- | --- | --- |
> | 1 | `docs/PRD.md` | What to build and where it stops |
> | 2 | `docs/TECH.md` | Stack, data shapes, routes, commands |
> | 3 | `docs/UI_MOTION.md` | My theme tokens and every animation in detail |
> | 4 | `RULES.md` | How the AI must behave |

---

# PART 1: PRD.md

# PRD: Animated Personal Portfolio (static content, no database)

## 1. Goal
A personal portfolio for a full-stack engineer, built as a premium editorial site with a continuous, hand-tuned motion system: a loading counter that resolves into the hero, a cursor-reactive variable-font name, pinned stacking sections, a hover-preview project list, a pixel-art portrait that draws itself, and curtain page transitions. Success: a visitor sees a fast, smooth, accessible site where every animation has a purpose, and the owner edits content by changing TypeScript files, with no backend to maintain.

## 2. Scope
**Will build:**
- Home page with sections in this order: Hero, About (credentials timeline), Services, Tech Stack, Projects, Marquee, Contact, Footer
- Case study page for every project at `/projects/[slug]`
- Animated intro loader, custom cursor, smooth scroll, curtain page transitions, film grain, scroll progress
- Contact form that sends an email (no storage)
- SEO: metadata, Open Graph images, sitemap, robots, manifest, JSON-LD
- Reduced-motion, keyboard and mobile behaviour for every animation
- Content kept in `src/lib/*.ts` files

**Will NOT build (do not add these):**
- Any database, ORM, auth, login, admin dashboard, CMS, media library, import/export
- Blog, comments, newsletter, analytics dashboard, multi-language UI, theme switcher
- Payments, user accounts
- New libraries, new sections or a redesign without approval

## 3. Roles
| Role | Can do | Cannot do |
| --- | --- | --- |
| Visitor | Browse all pages, open project pages, copy email, send the contact form, download the resume | Anything that stores data on the site |
| Owner | Edit content in code, deploy | (no in-browser editing exists) |

## 4. Screens and user flow
| Screen | URL | Main elements | Action and result |
| --- | --- | --- | --- |
| Loader | overlay on first visit | Big counter 0-100, stage caption, halftone sun, name | Finishes then reveals hero; skipped on repeat visits within 12 h and for reduced motion |
| Home / Hero | `/` | Name (2 lines), tagline, role ticker, 3 buttons, stamp badge, aurora background | Buttons scroll to Projects, Contact, or open the resume PDF |
| About | `/#about` | Heading, portrait canvas, 3 paragraphs, "The path so far" timeline (4 items) | Read only |
| Services | `/#services` | Heading, intro, 3 stacked cards | Cards pin and stack on scroll (desktop) |
| Tech Stack | `/#tech-stack` | Filter chips, bento grid of category cards with icons | Chip filters categories |
| Projects | `/#projects` | Numbered rows (desktop), stacked cards (mobile) | Row click opens `/projects/[slug]` |
| Marquee | between Projects and Contact | Scrolling keyword strip | Speeds up and skews with scroll velocity |
| Contact | `/#contact` | Form (name, email, message), copy-email button, mailto link | Submit sends email and shows success; errors shown inline |
| Footer | bottom | Wordmark, Urdu name, menu, socials, local time, back-to-top | Back-to-top smooth scrolls |
| Menu | overlay from navbar | Full-screen right-side panel with 5 links, socials, meta | Link closes menu and scrolls/navigates |
| Project page | `/projects/[slug]` | Back link, title, description, Live/Code buttons, browser-framed screenshots, stats, role list, prev/next, back-to-top | Prev/next go to adjacent projects |
| 404 / error | `/not-found`, error boundary | Message and link home | |

Main flow: 1) Loader plays → 2) hero intro plays → 3) scroll through sections → 4) open a project → 5) go back and land at the exact scroll position → 6) contact.

## 5. Features (one ID each)
| ID | Feature | Done when |
| --- | --- | --- |
| F0 | Data migration | Every record from `old-data/` is mapped into the content files; `docs/DATA_MIGRATION.md` lists mapped, dropped and missing items; images converted and placed |
| F1 | Design tokens, fonts, layout shell | Colours match my old theme in `docs/THEME.md` (Part 3, section 1.0), fonts from my old project (Geist, Geist Mono and Fraunces only if the old project defines none) and Tailwind theme set; skip link works |
| F2 | Smooth scroll and scroll sync | Lenis runs on desktop, native scroll on touch/reduced/narrow; ScrollTrigger stays in sync |
| F3 | Loader | Counter driven by real loading; resolves into the hero; once per 12 h; reduced motion skips it |
| F4 | Custom cursor | Dot + lagging ring; grows on interactive elements; shows VIEW label on project rows; hidden on touch |
| F5 | Navbar and full-screen menu | Slides away on scroll; hamburger appears after the hero on desktop; menu opens with curved panel; focus trap and Esc |
| F6 | Page transitions | Two-layer curtain on navigation; scroll position restored on return |
| F7 | Hero | Character intro, reactive serif, role ticker, magnetic buttons, spotlight, aurora, scroll hand-off |
| F8 | About with portrait and timeline | Word-by-word scroll reveal, dither portrait draws with scan line, timeline path draws |
| F9 | Services | Cards pin and stack on desktop; plain stack on mobile |
| F10 | Tech Stack | Bento grid reveals on scroll; filtering works and re-triggers animation |
| F11 | Projects | Desktop hover-preview reel with inertia; mobile stacked cards with clip reveal |
| F12 | Marquee and dividers | Velocity-reactive marquee; curved dividers flatten on scroll |
| F13 | Contact | Validation, email delivery, copy-to-clipboard toast, honeypot, rate limit |
| F14 | Footer | Magnetic back-to-top, live local time, hover-swap links |
| F15 | Project case study pages | Masked title reveal, browser-framed gallery, stats, prev/next, loading skeleton, per-project OG image |
| F16 | Accessibility and reduced motion | Every animation has a reduced-motion path; focus rings visible; keyboard works everywhere |
| F17 | SEO and PWA basics | Metadata, OG, sitemap, robots, manifest, icons, JSON-LD |
| F18 | Performance | Lighthouse performance ≥ 90 on desktop; no animation runs off-screen |

## 6. Data (main entities, kept in code, not a database)
- **site** (`src/lib/site.ts`): name, handle, email, location, time zone, url, tagline, roles[], socials, nav links
- **Project** (`src/lib/projects.ts`): id, slug (unique), title, type, role, tech[], description, overview, architecture, implementation, stats[{value,label}], myRole[], images[], hoverImage, github, liveUrl
- **Credential** (inside About): year, title, organization, type, optional stat
- **Service** (inside Services): id, title, aside, description, items[]
- **Tech stack section** (inside TechStack): id (category), label, items[{name, category, icon}]
- Relationships: none; everything is arrays of plain objects.

### 6.1 Data migration from the old data folder
- **Source:** `old-data/` (my previous project's data folder). It is the only source of real content.
- **Mapping (confirm at kick-off):** projects, skills, education / experience, social links, contact email, about text, hero text and image files. Each old record is mapped to the types in TECH section 5. Fields that do not exist in the new types are dropped; fields the new types need but the old data lacks are listed to me, **never invented**.
- **Skills / tech stack** become the Tech Stack categories; **education and experience** become the About timeline; **projects** become `Project[]`; **links and email** become `site.ts`.
- **Images:** copied from the old folder to `/public/Projects/<slug>/` (and `/public/Services/` for tech icons), converted to WebP, original aspect ratios kept; filenames normalised to lowercase kebab-case; missing images use the themed placeholder (Part 3, section 3.4b), never a broken image.
- **Order and featured status:** keep the old order unless I say otherwise.
- **Report:** after migration the AI writes `docs/DATA_MIGRATION.md` listing: what was mapped, what was dropped, what is missing, what needs my confirmation.
- Do not copy the zip's personal data (name, bio, projects, credentials, photos) into my site under any circumstance.

## 7. Rules and edge cases
- Required content: every Project needs slug, title, tech[], at least one image.
- Contact form limits: name required; valid email; message at least 30 characters and 5 words; honeypot field must stay empty; body size capped; rate limited.
- Contact server error shows "Something went wrong on my end. Please try again in a bit, or email me directly."
- Empty/missing portrait photo: show the animated flow field instead, never a broken image.
- Unknown project slug: `notFound()`.
- Missing preloader support or failure: reveal the page anyway after the hard cap (4.8 s).
- Every hover-only effect has a keyboard-focus equivalent and a touch alternative.
- No horizontal scroll at 360 px width.

## 8. Milestones
| Milestone | Includes | Done when |
| --- | --- | --- |
| M0 Foundation | Project setup, F0 data migration, theme extraction (`docs/THEME.md`) and tokens, fonts, `gsap.ts` registration, `motion.ts`, `useReducedMotion`, `pointer.ts`, layout, providers (Lenis, TransitionRouter), film grain, skip link, content files | App runs; tokens render; Lenis and ScrollTrigger sync; a blank home page loads without errors |
| M1 Build all features | F3 to F15: loader, cursor, navbar/menu, transitions, hero, about, services, tech, projects, marquee, contact (with API route), footer, project pages | Every feature's "Done when" works in the browser at desktop and 390 px |
| M2 Test and polish | F16 to F18: reduced-motion pass, keyboard pass, mobile pass, performance pass, SEO | Section 7 rules behave as written; build and lint pass |
| M3 Extras (optional) | Add-ons listed in Part 3, section 3.20 | Only if requested |

## 9. Open questions and assumptions
- Assumption: the uploaded `Portfolio-main` zip is the **motion and interaction reference only**. Its layout idea (loader, hero, About, Services, Tech Stack, Projects, Marquee, Contact, Footer) is reused; its colours and content are not.
- Assumption: the visual theme is my **old colour theme** from my previous project, extracted at kick-off into `docs/THEME.md` and approved by me. If the old theme has light and dark colours, the zip's alternating light/dark bands are kept; if it is single-mode, bands alternate between its two closest background tones.
- Assumption: "old data folder" is a folder in my previous project containing my real content (projects, skills, education, links, images). Its exact path and file formats are confirmed at kick-off.
- Assumption: contact emails are sent with Resend (primary) and Gmail SMTP (fallback). No data is stored.
- Open question: keep the optional private-Blob portrait pipeline, or ship a single static portrait file?
- Open question: what is the exact path and format (ts, json, md, csv) of the old data folder?
- Open question: add any of the section 3.20 add-ons?

---

# PART 2: TECH.md

# TECH: Animated Personal Portfolio

## 1. Stack (use exactly these versions; they come from the uploaded `package.json`)
| Layer | Technology | Version |
| --- | --- | --- |
| Language | TypeScript | ^5.5.4 |
| Framework (frontend + API) | Next.js (App Router) | ^15.5.9 |
| UI | React / React DOM | 19.1.0 |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) | ^4 |
| Animation | GSAP (+ ScrollTrigger, SplitText, CustomEase) and `@gsap/react` | ^3.13.0 / ^2.1.2 |
| Smooth scroll | Lenis | ^1.3.26 |
| Page transitions | next-transition-router | ^0.2.11 |
| Fonts | `@fontsource-variable/geist`, `geist-mono`, `fraunces` (self-hosted) | ^5.3.0 |
| Icons | lucide-react, react-icons | ^0.548.0 / ^5.5.0 |
| Image processing (server) | sharp | ^0.34.4 |
| Email | nodemailer (+ Resend over HTTPS) | ^7.0.11 |
| Optional storage for private portrait | @vercel/blob | ^2.9.0 |
| Analytics | @vercel/analytics, optional Google Analytics | ^2.0.1 |
| Lint / format | ESLint 8, prettier, jsx-a11y | as in package.json |

Approved packages: only the above. To add another: add it, then tell me its name and why in one line.
Note: SplitText and CustomEase are part of the `gsap` package; verify in the installed version before using.

## 2. UI and theme
Defined in Part 3 section 1.0 (my old theme, extracted into `docs/THEME.md`, and the zip-to-theme role mapping) and sections 3.x (motion). Fonts, radii and spacing come from my old project where it defines them; otherwise from Part 3 sections 1.2 and 1.3. Responsive at 360 px and 1280 px.

## 3. Architecture (short)
Browser renders server components that import static content from `src/lib`. Client components own the animation (GSAP, Lenis, canvas). The only server endpoints are `POST /api/contact` (validates, rate-limits, sends email, stores nothing) and `GET /portrait/map` (reads a photo on the server and returns a small 1-bit dot grid so the photo itself is never sent to visitors). No database exists anywhere.

## 4. Folder structure
```
/src/app            layout, page, globals.css, ClientLayout, providers, error, not-found,
                    projects/[slug]/(page, loading, opengraph-image), api/contact, portrait/map,
                    sitemap, robots, manifest
/src/components
  /canvas           Portrait, FlowField, HeroAurora
  /home             HomeScrollOrchestrator
  /project          ProjectDetails
  /providers        SmoothScrollProvider
  /sections         HomeBanner, About, AboutMe, Services, TechStack, Projects, MarqueeStrip, Contact
  /shared           Navbar, Footer, GlobalPreloader, CustomCursor
  /ui               AnimatedButton, AnimateLink, AnimateHeading, Magnetic, ReactiveSerif,
                    ScrollWordReveal, CurvedSectionDivider
/src/lib            site.ts, projects.ts, motion.ts, gsap.ts, navigation.ts, pointer.ts,
                    useReducedMotion.ts, portraitMap.ts, metadata.ts
/src/utils          storage.ts (safe sessionStorage)
/public             Projects/<slug>/*.webp, Services/*.svg|png, fonts/, resume.pdf, icons, og-image.png
.env.example
```
Naming: files PascalCase for components, camelCase for lib; CSS tokens kebab-case.

## 5. Data model (TypeScript types, no tables)
| Type | Field | Type | Rules |
| --- | --- | --- | --- |
| Project | id | number | unique |
| Project | slug | string | unique, URL-safe, used in `/projects/[slug]` |
| Project | title, type, role, description, overview, architecture, implementation | string | required |
| Project | tech | string[] | at least 1 |
| Project | stats | {value,label}[] | 2 to 4 recommended |
| Project | myRole | string[] | required |
| Project | images | string[] | paths under `/public/Projects/<slug>/`, first is the hero screenshot |
| Project | hoverImage | string | image shown in the desktop hover reel |
| Project | github, liveUrl | string | `https://` or empty |
Helper: `getAdjacentProjects(slug)` returns `{prev, next}` (wraps around).
Schema rule: none; changing a type requires my approval.
Data source rule: every value comes from `old-data/` (see PRD 6.1). The zip's `src/lib/projects.ts` and `site.ts` are used only as examples of **shape**, never as content.

## 6. Routes
| Method | Path | Purpose | Who | Success | Errors |
| --- | --- | --- | --- | --- | --- |
| GET | `/` | home | anyone | 200 | n/a |
| GET | `/projects/[slug]` | case study | anyone | 200 | 404 |
| POST | `/api/contact` | validate and email the message | anyone (rate limited) | 200 | 400, 429, 500 |
| GET | `/portrait/map` | 1-bit dot grid built from a private photo | anyone | 200 | 404 (client falls back to FlowField) |
| GET | `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | SEO | anyone | 200 | n/a |
Error format for API routes: `{ "error": { "code": "STRING", "message": "Readable text" } }`

## 7. Security
- Secrets only in `.env.local`; never `NEXT_PUBLIC_` for keys.
- Contact route: validate types and lengths, honeypot, body-size cap, rate limit using platform headers first (do not trust spoofable `x-forwarded-for` alone) plus a global cap; never log message content.
- The portrait photo is never served; only the derived dot grid.
- Security headers via `next.config.mjs` where reasonable.

## 8. Third-party services
| Service | Used for | Docs link | Env variable |
| --- | --- | --- | --- |
| Resend | primary email delivery | https://resend.com/docs | `RESEND_API_KEY` |
| Gmail SMTP via Nodemailer | fallback delivery | https://nodemailer.com | `GMAIL_APP_PASSWORD` |
| Vercel Blob (optional) | private portrait file | https://vercel.com/docs/storage/vercel-blob | `PORTRAIT_BLOB_PATH` |
| Google Analytics (optional) | analytics | https://developers.google.com/analytics | `NEXT_PUBLIC_GA_ID` |
Before using a service, read its official docs and the installed package types. Do not rely on memory.

## 9. Commands
- Install: `npm install`
- Run: `npm run dev` (http://localhost:3000)
- Lint: `npm run lint`
- Format: `npm run format`
- Build: `npm run build`
- Start: `npm run start`

## 10. Environment variables (.env.example)
```
RESEND_API_KEY="re_xxxxxxxx"
GMAIL_APP_PASSWORD="your-app-password"
CONTACT_EMAIL="you@example.com"
CONTACT_FROM="Portfolio <onboarding@resend.dev>"
PORTRAIT_BLOB_PATH="photo.webp"
NEXT_PUBLIC_GA_ID=""
```
All optional; without them the site runs locally and contact messages are written to a local file in development only.

---

# PART 3: UI_MOTION.md

# UI + MOTION SPEC (extracted from the uploaded Portfolio-main project)

**How to read this part.** Every *motion* value below (duration, easing, stagger, threshold, formula) was taken from the uploaded source code. If the codebase is provided, **do not rewrite working animations**; use this part as the contract and as a regression checklist. If the codebase is not provided, rebuild to these exact values. Format per effect: *what it does, trigger, values, reduced motion, mobile/touch, file*.

## 0. Design intent
The *mood* comes from my old colour theme; the *motion* comes from the reference zip. Motion stays exactly as heavy and deliberate as the zip (expo and quart easings, long tails, cursor-reactive signature moments). Only colour changes. Hero and project areas are loud; about, skills and footer are quiet.

## 1.0 MY OLD COLOUR THEME (extraction and role mapping)

### 1.0.1 Extraction procedure (done by the AI at kick-off, before any code)
1. Search the old project for theme sources in this order: `tailwind.config.*` (`theme.extend.colors`), `globals.css` / `index.css` (`:root` variables, `@theme`), `theme.ts|js`, `colors.ts`, `styled-components` theme files, then the most-used hex values in components.
2. Record each colour with its **name, hex and where it is used** (background, text, accent, border, hover, gradient). Record fonts, border radii and shadows the same way.
3. Do **not** change, "improve", lighten or desaturate any colour. Do **not** add colours the old theme does not have. If a role below has no match, **leave it empty and ask me**.
4. Write the result to `docs/THEME.md` as a table and as CSS variables (`--bg`, `--bg-alt`, ...), then **show me and wait for approval**.
5. Report contrast results (text on background, accent on background, text on accent) without altering the colours. If a pair fails 4.5:1 for body text or 3:1 for large text, list it and propose options; I decide.

### 1.0.2 Roles (fill from the old theme; names below are the contract used in the whole document)
| Role | Meaning | Old-theme value (AI fills) |
| --- | --- | --- |
| `bg` | main page background | ? |
| `bg-alt` | alternate band background | ? |
| `surface` | cards and inputs | ? |
| `surface-raised` | hovered or elevated cards | ? |
| `text` | headings and main text | ? |
| `text-muted` | secondary text and labels | ? |
| `accent` | primary highlight (buttons, cursor ring, scan line, serif accent word, underlines, timeline nodes) | ? |
| `accent-hover` | accent hover state | ? |
| `accent-soft` | accent at low opacity for glows and tints (spotlight, ripple) | ? |
| `on-accent` | text on top of accent | ? |
| `line` | hairlines and borders | ? |
| `glow-1`, `glow-2`, `glow-3` | three soft atmospheric colours for hero and loader glows (accent, a second accent, a third) | ? (use old gradients; if none, derive only from existing accent colours) |
| `danger` | error text | ? |

### 1.0.3 Zip colour → role (read every zip colour in this document through this table)
| Zip value | Zip use | Role |
| --- | --- | --- |
| `cream #F3EEE5` as background (hero, loader, projects, marquee) | light band | `bg` (or `bg-alt` for the Projects and Marquee bands if the theme is single-mode) |
| `cream` as text on dark bands | headings on ink | `text` |
| `ink #11100E` as background | dark band | `bg-alt` (if the theme has light and dark modes: the dark mode background) |
| `ink` as text on light | headings on paper | `text` |
| `accent #FF4D2E` | buttons, cursor ring, scan line, serif word, underline, stamp, dots | `accent` |
| `accent-light #FF7A5C` | cursor label | `accent` (lighter tint only if the old theme has one) |
| `accent-muted #E8431F` | primary hover | `accent-hover` |
| `accent-deep #B8300F` | accent text on light | `accent` (or `accent-hover` when contrast needs it) |
| `on-accent #11100E` | text on accent | `on-accent` |
| `warm`, `warm-light`, `muted`, `light`, `gray-soft`, `gray-mid` | greys | `text-muted` (at the same opacity steps) |
| `surface`, `surface-base`, `surface-card`, `surface-float`, `surface-mid`, `elevated(-dark)` | dark layers | `surface`, `surface-raised`, `bg-alt` |
| `border`, `border-dark`, `border-subtle`, `border-subtler` | hairlines | `line` |
| `rgba(255,77,46,a)` | tints, spotlight, ripple | `accent-soft` (same alpha) |
| Aurora sun, amber, rose | hero and loader glows | `glow-1`, `glow-2`, `glow-3` (same sizes, blur, opacity and drift as the zip) |
| Hero grid `rgba(17,16,14,.07)` | hairline columns | `line` at the same low opacity |
| Portrait canvas `INK / PAPER / ACCENT` | dither colours | background `bg-alt`, lit cells `text` (or `bg` if light-on-dark is wrong for the theme), fresh cells and scan line `accent` |
| FlowField colours | fallback canvas | background `surface`, strokes `accent` 70-82 % and `text` 18 % |
| Loader halftone dots | counter sun | `accent` dots on `bg` |
| Curtain layers (vermilion, ink) | page transition | layer 1 `accent`, layer 2 `bg-alt` |
| `::selection`, `:focus-visible` | selection and focus | `accent` with `on-accent` text |
| Buttons `primary / light / outline / dark` | AnimatedButton | `primary` = `accent` + `on-accent`; `light` = `bg` + `text` + `line`; `outline` = transparent + `line`; `dark` = `surface-raised` + `text` |
| `text-shadow: 0 0 16px rgba(243,238,229,.95)` on the hero tagline | readability halo over the glow | `0 0 16px` in `bg` colour at .95 (halo must match the background, not the text) |
| Timeline centre stroke `rgba(243,238,229,.28)` | path line | `text` at .28 |
| Hard-coded button hex (`#E9E3D7`, `#181715`, `#24221F`, `#E8431F`, `#F3EEE5`) and ripple rgbas | AnimatedButton hover/ripple | derive from roles: hover = `surface-raised` or `accent-hover`, ripple = `text` or `on-accent` at .10 to .15 |
| `ScrollWordReveal` default `#F3EEE5` highlight/dim and accent colour props | word reveal | highlight = `text`, dim = `text` (opacity handles dimming), accent words = `accent` |
| Desktop nav pill: `text-charcoal` on `bg-cream/55`, border `black/6%` | navbar links on the hero | text = `text`, fill = `bg` at 55 %, border = `line` |
| Project-page skeleton `#0F1613` and hover hex | loading state | `surface`; border `line` |
| Glass tag pills `rgba(255,255,255,.08/.15/.85)` | mobile project tags | keep (neutral white tints) if the card is dark; otherwise `text` at the same alpha |
| Traffic-light dots `#FF5F57 #FEBC2E #28C840` | browser frame | keep (they are brand-neutral OS colours, not theme colours) |
| 404 page (`bg-cream`, `text-accent-deep`, `bg-accent`) | not-found | same role mapping |
| Browser-frame glow `bg-accent/20` | project page | `accent-soft` |
| Curved dividers | section roll | `bg` ↔ `bg-alt` |
| Theme-color meta / manifest | PWA | `bg-alt` |
Rules: **every hard-coded hex or rgba in a component must be replaced by a role token (no literals)**. The zip's own colour values (`#F3EEE5`, `#11100E`, `#FF4D2E` and friends) must **not** appear anywhere in my build. After building, search the code for them; any hit is a bug.

### 3.4b Placeholder composition (missing images only)
A card using `surface`, a soft gradient made from `glow-1` to `glow-3` at low opacity, a thin sphere outline, two faint orbital ellipses and a mono label "Preview coming soon". Rotation and offset derived from the project id. Never show a broken-image icon.

### 1.2 Typography (use my old project's fonts if it defines them; the zip's fonts below are the fallback)
- **Display and body:** Geist Variable (`--font-geist-sans`). Headings `font-semibold`, tracking `-0.045em` (hero `-0.055em`), line-height `0.95`.
- **Labels:** Geist Mono Variable, 10 to 13 px, uppercase, tracking `0.14em` to `0.3em`.
- **Serif accent:** Fraunces Variable italic, class `.serif-accent` = weight 350, `font-variation-settings: 'SOFT' 100, 'opsz' 144`, tracking `-0.02em`. Used for one word per heading (set at `1.04em` to `1.12em`).
- **Urdu name:** custom subset font "Nastaliq Name" (`/fonts/nastaliq-name.woff2`, unicode-range Arabic block), `line-height: 2.1`.
- **Fluid sizes (Tailwind theme):** `text-hero: clamp(4.5rem, 22vw, 12rem)`; `text-hero-sm: clamp(3.75rem, 19vw, 9.5rem)`; `text-section-xl: clamp(2.75rem, 8.5vw, 7.5rem)`; `text-section: clamp(2.25rem, 6.5vw, 5.5rem)`; `text-stat: clamp(2.5rem, 6vw, 4.75rem)`; section heading usual `clamp(2.5rem, 7vw, 6.5rem)`; `--spacing-section: clamp(6rem, 12vw, 11rem)`.

### 1.3 Layout and shape
Content `max-w-7xl`, side padding `px-6 sm:px-8 md:px-12 lg:px-16`. Radii: cards `2rem` to `2.5rem`, buttons pill, images `14px` to `1rem`, dark sections `rounded-t-4xl` / `rounded-b-4xl`. Selection colour: vermilion with ink text. Scrollbar hidden. `html { touch-action: pan-y }`.

### 1.4 Z-index ladder (keep exact order)
`20` dividers and projects band, `25` contact band, `30` footer, `100` hover preview, `9990` film grain, `9994` curtain layer 1 (vermilion), `9995` curtain layer 2 (ink), `9998` copy toast, `10000` cursor dot and ring, `10001` cursor label, `10002` skip link, `99998` pre-paint cover, `99999` preloader.

### 1.5 Motion tokens (`src/lib/motion.ts`)
| Group | Values |
| --- | --- |
| `EASE` | `curtain [0.76,0,0.24,1]`, `outExpo 'expo.out'`, `outQuart 'power4.out'`, `outCubic 'power3.out'`, `outQuad 'power2.out'`, `inOutCubic 'power3.inOut'`, `inOutQuad 'power2.inOut'`, `elastic 'elastic.out(1, 0.4)'`, `back 'back.out(1.7)'` |
| `DUR` | `micro 0.25`, `fast 0.4`, `base 0.7`, `slow 1.1`, `hero 0.9` |
| `TRIGGER` | `enter 'top 85%'`, `enterLate 'top 75%'`, `scrubReveal ['top 90%','bottom 65%']` |
| Custom ease | `CustomEase.create('menuEase', '0.76, 0, 0.24, 1')` (menu and curtain feel) |
| CSS | `--ease-in-expo: cubic-bezier(0.1,0,0.3,1)`, `--ease-custom: cubic-bezier(0.76,0,0.24,1)` |
Ambient timings: aurora 14 / 22 / 26 s, stamp rotation 14 s, marquee base 0.85 px per 60 fps frame, role ticker every 2.6 s.

### 1.6 Rules for every animation
1. Animate `transform`, `opacity`, `clip-path` only (exceptions: `height` for none; SVG `stroke-dashoffset`; CSS variables).
2. Create tweens inside `useGSAP` or `gsap.context`/`matchMedia` and revert on unmount; no leaked listeners.
3. Gate hover effects with `(hover: hover) and (pointer: fine)` via `hasFinePointer()`.
4. Reduced motion: use `useReducedMotion()` (hook) or `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`; CSS also forces `0.01ms` durations and shows hidden content.
5. Hidden-until-revealed elements use `.js .hero-hide, .js .reveal-hide { opacity: 0 }` and `.js .reveal-clip { clip-path: inset(100% 0 0 0 round 14px) }`; the `js` class is added by an inline `<head>` script so there is no flash, and reduced motion overrides them to visible.
6. Pause anything continuous when off-screen (`IntersectionObserver`) and avoid `will-change` except during motion.

---

## 2. Global systems

### 2.1 Smooth scroll (`SmoothScrollProvider`)
- **Lenis** `duration: 1.2`, `easing: t => Math.min(1, 1.001 - 2^(-10t))`, `smoothWheel: true`. Exposed as `window.__lenis`.
- **Native scroll instead** when `(pointer: coarse)`, reduced motion, or width < 768 px (then only `ScrollTrigger.refresh()` after 500 ms).
- Sync: `lenis.on('scroll', ScrollTrigger.update)`; `gsap.ticker.add(t => lenis.raf(t*1000))`; `gsap.ticker.lagSmoothing(0)`.
- `ScrollTrigger.refresh()` at 500 ms, on `document.fonts.ready` and on window `load`.
- Lenis is stopped while the menu is open, during curtain transitions, and during the loader (`body.preloader-active { overflow: hidden }`).
- Programmatic scroll: `scrollToSection(id)` retries up to 25 animation frames until the element exists, then `lenis.scrollTo(el, {duration: 1.3, same easing})`; "top" uses 1.2 s. After a route change to a hash target, the target id is stored in `sessionStorage('nav_target_section')` and scrolled to 350 ms after mount.

### 2.2 Film grain
Fixed full-screen SVG `feTurbulence` (fractalNoise, baseFrequency 0.8, 3 octaves), `opacity 0.035`, `z-index 9990`, `pointer-events: none`. Static (not animated). Hero has its own grain layer at `opacity 0.07` with `mix-blend-mode: multiply`. Hidden under reduced motion.

### 2.3 Custom cursor (`CustomCursor`)
| Part | Spec |
| --- | --- |
| Dot | 8 px white circle, `mix-blend-mode: difference`, follows the pointer exactly (`gsap.set` per tick) |
| Ring | 48 px, 2 px accent border, follows with lag: each ticker frame `delayed += (mouse - delayed) * (1 - (1 - 0.15)^dt)` where `dt = gsap.ticker.deltaRatio(60)` |
| Label | 11 px bold, tracking `0.15em`, `accent-light`, follows the ring |
| Appear | hidden until the first `mousemove`, then `autoAlpha 0 → 1` in 0.3 s, ring and label snap to pointer first |
| Hover target | `a, button, [data-cursor], [role="button"]` |
| Default hover | dot `scale 0` (0.3 s); ring `scale 2`, background `rgba(255,77,46,0.18)` (0.4 s) |
| `data-cursor="view"` | ring `scale 2`, bg `rgba(255,77,46,0.12)`, label "VIEW" fades in 0.2 s |
| `data-cursor="copy"` | ring `scale 3`, label "COPY" |
| `data-cursor="drag"` | ring `scale 4`, label "DRAG" |
| Leave | dot `scale 1` 0.3 s, ring `scale 1` and transparent 0.4 s, label out 0.2 s |
| Scroll awareness | on scroll (native and Lenis) re-check `document.elementFromPoint` so hover state is correct when content moves under a still cursor (rAF-throttled) |
| Route change | reset to default state |
| Disabled | touch devices, reduced motion; `body.custom-cursor-active` hides the native cursor only for `(pointer: fine)` |

### 2.4 Page transitions (`providers.tsx`, `next-transition-router`)
Two full-screen layers, both start at `translateY(100%)`: layer 1 accent (`z 9994`), layer 2 ink (`z 9995`).
| Stage | Timeline |
| --- | --- |
| Leave (navigate) | layer 1 `y 100% → 0%`, 0.5 s `circ.inOut`; layer 2 same, starting at `<50%` (halfway through layer 1). Lenis stops. At 0.5 s the scroll target is applied (0 for new pages, saved Y when returning home). Then `next()` |
| Enter (new page shown) | layer 2 `y 0% → -100%` 0.5 s `circ.inOut`; layer 1 same at `<50%`; `startTransition(next)` fires at `<50%` so the new page mounts behind the leaving curtain. A requestAnimationFrame loop **locks scrollTop** to the target while covered, then `lenis.scrollTo(target, {immediate:true})`, `restoreScroll`, `ScrollTrigger.refresh()` |
| Browser Back from a project | `popstate` is intercepted; a dummy history entry is pushed on project pages; the curtain plays in (0.45 s layers), `history.back()` runs, then the curtain plays out to the saved scroll position (fallback after 1.5 s) |
| Scroll memory | clicking a project row stores `projects-scroll` (Lenis scroll or `scrollY`) and `previous-project-url` in `sessionStorage` (wrapped in `safeSessionStorage`); `navigating-to-project` distinguishes forward from back |
| Reduced motion | no curtain; navigation is immediate; scroll restored after 60 ms |
| Navbar during transition | fades `opacity → 0` over 0.5 s and ignores pointer events |
| `scrollRestoration` | set to `'manual'` |
| `<main id="main-content" tabIndex={-1}>` | skip-link target |

### 2.5 Reusable primitives
| Primitive | Behaviour |
| --- | --- |
| **`Magnetic`** | wrapper with padding `p-3.5 -m-3.5` (bigger hit area); on `mousemove` the child moves `(cursor - centre) * strength` (default 0.38) with 0.38 s `power2.out`; on leave springs back 0.65 s `elastic.out(1, 0.35)`; off for touch |
| **`AnimatedButton`** | pill, height 40 / 48 px; two stacked labels (top, bottom) both translate `-100%` on hover/focus, 0.3 s `ease-in-out`, so label A slides out up and B slides in; **ripple**: a 100 px circle placed at the entry point scales to `(farthest corner distance × 2) / 100` over 0.6 s `power2.out` while background tweens to the hover colour in 0.4 s (leave: ripple 0.5 s, bg 0.4 s); **magnetic** 0.35 strength inside an expanded container (`md:p-8 md:-m-8`), release 0.6 s `elastic.out(1, 0.4)`. Variants: `primary` (accent, hover `#E8431F`), `light` (cream, 2 px ink border, hover `#E9E3D7`), `outline` (cream, ink/40 border), `dark` (`#181715`, hover `#24221F`) |
| **`AnimateLink`** | text link with duplicate text underneath; hover/focus translates both `-100%` in 0.3 s `ease-in-out` (roll-over effect), optional Magnetic wrapper |
| **`AnimatedHeading`** | splits each word into characters (SplitText). Initial: `yPercent 120, rotateX -60, opacity 0, transformPerspective 700, transformOrigin 50% 100%`. Plays once at `top 90%`: to `yPercent 0, rotateX 0, opacity 1`, 0.72 s `power4.out`, `stagger {each: 0.02, from: 'start'}`. A gradient underline (`h-1 w-24`, accent → transparent, origin left) `scaleX 0 → 1` in 0.9 s `power2.inOut` starting at 0.15 s. `aria-label` carries the full text; split spans are `aria-hidden`. One word per heading can be `serif` (Fraunces italic, `1.04em`, accent colour) |
| **`ScrollWordReveal`** | paragraph split into words (a `*word*` marker makes an accent serif word at `1.12em`). Scrubbed: each word from `opacity 0.3, y 8, scale 0.94` (touch/narrow: no y/scale) to `opacity 1, y 0, scale 1`, colour dim → highlight (accent words stay accent), `ease: none`, `stagger 0.05`, trigger `start: top 99%` to `end: bottom 85%` by default (sections pass their own offsets, e.g. `['start 0.95','end 0.65']`), `scrub: true` |
| **`ReactiveSerif`** | variable-font hover effect (see 3.2) |
| **`CurvedSectionDivider`** | see 3.9 |
| **`useReducedMotion`** | `matchMedia('(prefers-reduced-motion: reduce)')` with change listener |
| **`hasFinePointer`** | cached `(hover: hover) and (pointer: fine)` |

---

## 3. Section by section
> **Copy notice.** Any text in quotes below (headings like "How I work", marquee keywords, button labels, "Available for work", etc.) is **example copy from the zip**. Replace it with my own text from `old-data/`; keep only the *structure* (for example "heading with one serif word", "three buttons", "ticker of roles").


### 3.1 Loader (`GlobalPreloader`, intensity: very high)
**Idea.** A giant counter driven by *real* loading, a halftone-dot sun that sharpens into the hero sun, and the name that **travels** into its exact hero position.

**Layout.** Full-screen `bg` surface with the same aurora, 6-column hairline grid and grain as the hero. The name ("{firstName}" in Geist, "{lastName}" in Fraunces italic) sits scaled down and pinned near the top (`scale 0.3`, `0.52` below 640 px; top padding 44 px, 32 px small). A huge counter bottom-left (`clamp(7.5rem, 30vw, 19rem)`, tabular numbers, tracking `-0.06em`) with a mono caption above it.

**Progress model.** Weighted stages: fonts 20, page load 40, images 10 (non-lazy `<img>` decoded), portrait map fetched 30. `real = sum of finished weights`. `floor = easeInOutCubic(elapsed / minMs) * 100`. `target = min(real, floor)`, forced to 100 after the hard cap. Displayed value eases toward target each frame (`rate 0.09`, `0.16` once everything is loaded) and snaps at ≥ 99.5. Text updates at most every 55 ms. Caption: "Loading fonts / page / images / portrait", then "Almost ready", then "Ready".
- Timings: normal `minMs 1500`, hard cap `4800`; quick mode `450` / `1400`.
- Halftone sun: dot pitch `round((18 - 14.5 * k^1.3) * 2) / 2` px where `k = progress/100`; dots cross-fade into the smooth sun gradient between 86 % and 100 % (`blend = clamp((p-86)/14)`).
- Intro: name lines `yPercent 108 → 0` 1.1 s `expo.out` stagger 0.1 from 0.1 s (quick: 0.6 s, 0.05, from 0); counter wrap `opacity 0, y 24 → 1, 0` 0.9 s `power3.out` at 0.2 s; dots `scale 0.96 → 1` 1.4 s `power2.out`.
- **Exit timeline** (`t = 1`, quick `0.6`): counter `yPercent 110, opacity 0` 0.6 `expo.in` at 0.25; **name scales to 1 and moves by `dy`** (measured distance from the loader line to the real `[data-hero-line]` element) 1.1 `expo.inOut` at 0.3; at 1.25 call `reveal()` (stores `preloader-seen-at`, fires `preloaderComplete`); loader lines fade 0.25 at 1.2; paper `opacity 0` 0.7 `power2.inOut` at 1.25; pointer events off at 1.25.
- **Frequency:** shown once per 12 h (`localStorage preloader-seen-at`). Expired (but previously seen) visits use quick mode. Reduced motion and recent visits skip it and fire `preloaderComplete` immediately.
- No-flash: inline head script adds `js` and (when needed) `pl`; `html.pl body::before` is a `bg` cover at `z 99998` until the loader paints.
- A11y: `role="status" aria-live="polite" aria-label="Loading"`; cursor `wait`.
- **Event contract:** `window.__preloaderDone` and the `preloaderComplete` event are what the navbar, hero and `ReactiveSerif` wait for (hero fails safe after 8 s).

### 3.2 Hero (`HomeBanner`, `HeroAurora`, `ReactiveSerif`; intensity: very high)
**Layout.** `min-h-[100dvh]`, centred. Giant name on two lines: "{firstName}" (Geist semibold, `-0.055em`) and "{lastName}" (Fraunces italic, offset `md:ml-[14vw]`, `leading-[0.85]`). Tagline, role ticker, three buttons (Projects primary, Contact light, Resume outline). A circular **stamp badge** top-right (hidden on phones).

**Entrance (after `preloaderComplete`, one master timeline, default ease `power4.out`, delay 0.05 s):**
1. Name characters (SplitText chars of each `[data-hero-line]`): from `yPercent 125, rotateX -70, opacity 0, perspective 900, origin 50% 100%` to 0 / 0 / 1, 1 s, `stagger {each 0.026, from 'start'}`.
2. Tagline `y 34, opacity 0 → 0, 1`, 0.75 s `power3.out`, at `-=0.55`.
3. Role ticker same, 0.6 s, at `-=0.5`.
4. Buttons `y 26, opacity 0, scale 0.96 → 1`, 0.6 s, stagger 0.08, `back.out(1.6)`, at `-=0.45`.
5. Stamp `scale 0, rotate -30, opacity 0 → 1`, 0.9 s `elastic.out(1, 0.55)`, at `-=0.6`.
The initial hidden state is applied before first paint (`.hero-hide`), the timeline plays once, and an 8 s fail-safe plays it if the loader event never arrives.

**Name hover.** On `mouseenter` of the `<h1>`: every character bounces `yPercent 0 → -9` (0.22 s) `→ 0` (0.5 s), `power2.out`, `stagger {each 0.016, from 'center'}`, `overwrite 'auto'`.

**ReactiveSerif ("{lastName}").** Each letter is its own span driven by a rAF loop (runs only while something is moving, 400 ms idle tail):
- Axes per letter: `opsz 144`, `wght 350 → 650` (cap 500 below 640 px), `SOFT 100 → 10`, `WONK` 0 → 1 once the influence > 0.55.
- Influence = smoothstep of `1 - distance(pointer, letter centre) / R`, `R = max(200, 20vw)`. Value eases `cur += (target - cur) * (1 - (1 - 0.16)^(dt*60))`.
- **Intro wave:** after the loader (500 ms after `preloaderComplete`, or 900 ms after mount if already done) a wave sweeps across the letters over 1200 ms (`pos = progress * (n + 2) - 1`, width 1.7 letters, smoothstep), ends at 1600 ms.
- Pointer only (`pointerType !== 'touch'`, fine pointer). Static under reduced motion. Accessible text via a `sr-only` copy.

**Role ticker.** Every 2600 ms the current word slides `yPercent 0 → -100` while the next slides `100 → 0`, 0.4 s `power3.out`, then state advances. Mono, uppercase, `accent`. Stopped for reduced motion.

**Stamp badge.** SVG circular text "AVAILABLE FOR WORK • LET'S BUILD •" rotating `0 → 360°` in 14 s linear forever (`.stamp-disc`); centre accent button with arrow; hover: `scale 1.1` and `rotate -45°` (0.3 s); Magnetic 0.35; scrolls to Contact.

**Cursor spotlight.** `400px` radial gradient `rgba(255,77,46,0.10)` follows the mouse inside the hero via CSS variables `--x/--y`; opacity `0 → 1` in 0.5 s on move, `→ 0` in 0.8 s on leave.

**Hero scroll parallax.** Inner content `y 0 → -15vh`, `ease: none`, scrub true from `top top` to `bottom top`.

**Aurora background (`HeroAurora`, CSS only):**
| Layer | Spec |
| --- | --- |
| Sun | `78vmax` circle bottom-centre, radial gradient `#FF5A36 → #FF4D2E → rgba(232,67,31,.85) → … → transparent`, opacity 0.8; keyframes `ha-breathe` 14 s ease-in-out infinite (`scale 1 → 1.07`, opacity .85 → 1) |
| Amber | `40vmax`, `rgba(255,176,96,.5)`, bottom-left; `ha-drift-a` 22 s alternate, `translate 6vmax -4vmax` |
| Rose | `34vmax`, `rgba(214,84,48,.3)`, bottom-right; `ha-drift-b` 26 s alternate, `translate -7vmax -3vmax` |
| Grid | 6-column hairlines `rgba(17,16,14,.07)`, masked fading to transparent by 85 % height |
| Ticks | mono labels at the top (hidden on phones) |
| Grain | `opacity .07`, multiply |
| Mouse parallax | rAF lerp `0.06` of normalised pointer into `--px/--py` (−0.5…0.5); blobs translate: sun `(-40px, -24px)`, amber `(60px, 30px)`, rose `(80px, 40px)` per unit. Only when `(hover: hover)`. Static under reduced motion |

**Hand-off to About (`HomeScrollOrchestrator`).** The hero is `position: sticky; top: 0; min-height 100dvh` (desktop `h-screen`). As the About band scrolls up over it: a scrubbed timeline (`trigger: About band`, `start: top bottom`, `end: top 10%`, `scrub 1.2`) animates the hero to `opacity 0, y 50, scale 0.95` (`power2.out`). When progress ≥ 0.85 the hero gets `pointer-events: none` (set only on state change). (The zip also dispatches `pause-ambient-geometry` events, but nothing listens to them: do **not** implement that.) On mount it also clears any URL hash.

**Reduced motion:** no timeline, no wave, no ticker rotation, no parallax; content visible immediately.
**Mobile:** no spotlight, no mouse parallax, stamp hidden below `sm`, name sizes use `text-hero-sm`.

### 3.3 Navbar and menu (`Navbar`; intensity: medium)
**Desktop bar.** Logo left (a mark that rotates and expands on hover), link list in a frosted-glass pill (`rounded-full`, 1 px hairline border, `bg` at 55 % opacity, `backdrop-blur-xl` + `backdrop-saturate-150`, `px-7 py-2.5`, soft shadow), hamburger on the right. The bar sits over the hero, so the pill text colour must be chosen for contrast against `bg` (see 1.0.3).
| Effect | Values |
| --- | --- |
| Load-in | logo `y -30, opacity 0 → 0, 1`, 0.7 s `power3.out`, delay 0.1; links same with `stagger 0.07`, delay 0.15; mobile bar delay 0.1. Waits for `preloaderComplete` unless already done |
| Hide on scroll | `ScrollTrigger` on `body`, `start top top`, `end +=80`, `scrub 0.5`: nav `y 0 → -120 * progress` (mobile bar `-190 * progress`). The bar slides away; it does not blur |
| Hamburger visibility | desktop: hidden (`autoAlpha 0, scale 0`) until the About wrapper reaches the top, then `autoAlpha 1, scale 1` in 0.5 s `back.out(1.7)`; leaving back up: 0.3 s `power2.in`. Mobile: always visible |
| Logo hover | icon `rotate 360°` in 0.5 s `ease-in-expo`; text width `32 → 86 px` swap (old text slides `-100%`, new slides in from `+100%`), 0.5 s |
| Link hover | AnimateLink roll-over (0.3 s) |
| Hamburger button | 48 px (60 px md), round, dark; **ripple** from the entry point in accent (0.6 s in, 0.5 s out); **magnetic** 0.35 with `elastic.out(1, 0.4)` 0.6 s; two bars morph to an X over 0.3 s `cubic-bezier(.76,0,.24,1)` (top bar rotates 45°, bottom −45°, both to centre) |
| Transitions | navbar fades out during route transitions (see 2.4) |

**Full-screen menu (right-side panel).** Container `visibility hidden` until opened. Initial: backdrop `opacity 0`; panel `xPercent 100, x 100`; top rule `scaleX 0` origin left; bottom rule `scaleX 0` origin right; meta block `y 20, opacity 0`; link rows `x 80, opacity 0`.
- **Open** (all `menuEase` unless noted): backdrop `opacity 1` 0.5 s `power2.out` at 0; panel `xPercent 0, x 0` 0.8 s at 0; **curved left edge** drawn as an SVG path `M100 0 L200 0 L200 100 L100 100 Q{cx} 50 100 0` where `cx` animates `-100 → 100` over 0.8 s (the edge bulges then flattens as the panel arrives); top rule `scaleX 1` 0.6 at 0.1; bottom rule 0.6 at 0.15; meta `y 0, opacity 1` 0.6 at 0.25; each link row `x 0, opacity 1` 0.8, start `0.05 * i`.
- **Close:** rows `x 80, opacity 0` 0.4 s `power3.in` start `0.02 * i`; panel back to `xPercent 100` 0.8 at 0.1 with `cx → -100`; rules `scaleX 0` 0.4 `power3.in` at 0; meta out 0.3 `power2.in`; backdrop out 0.4 `power2.inOut` at 0.2; container hidden on complete.
- **Row design:** mono index, giant uppercase link (`2.8rem` to `4.8rem`, font-black), arrow that fades in and slides `x -8 → 0` on hover, text turns accent (0.3 s). **Each row is magnetic** (move `0.35 × offset`, 0.38 s `power2.out`; leave 0.65 s `elastic.out(1, 0.35)`).
- Meta: socials with a accent underline that grows from the centre (`scale-x 0 → 1`, 0.3 s) and mono contact labels.
- **Behaviour:** Lenis stops, `body.menu-open` + `overflow hidden`, first link focused, Tab trap (includes the hamburger), `Esc` closes, focus returns to the hamburger, auto-closes if a route transition starts. `role="dialog"` semantics, `aria-controls="fullscreen-menu"`, `aria-expanded`.
- Reduced motion: no slide or stagger (instant state change).

### 3.4 About: heading, text, portrait (`AboutMe`; intensity: medium)
**Layout.** `bg-alt` band with `rounded-t-4xl`, 12-column grid: portrait card (5 cols, `4:5`, max 350 / 380 px wide, 480 px tall on md+) left, three paragraphs right.
| Effect | Values |
| --- | --- |
| Heading | `AnimatedHeading` "Who's *behind* the code" (serif word "behind") |
| Intro and paragraphs | `ScrollWordReveal`, offsets `['start 0.95','end 0.7']` (intro) and `['start 0.92','end 0.65']` (paragraphs) |
| Portrait wrapper | `x -60, opacity 0 → 0, 1`, 1.2 s `power3.out`, `force3D`, trigger `top 85%`, `toggleActions: play none none reverse` (replays when scrolling back) |

**Portrait canvas (`Portrait`).** A pixel-art portrait that builds itself.
- **Server (`/portrait/map`, `portraitMap.ts`):** `sharp` resizes the cut-out photo to **150 columns**, converts to luminance (alpha ≥ 128), applies levels and side lighting, thresholds with an **8×8 Bayer matrix** to a **1-bit grid**, and returns `{cols, rows, data: base64 bits}`. The photo is never sent to the browser.
- **Client:** decode bits; each lit cell gets a reveal time `at = (row / rows) * 0.78 + random * 0.18`. An offscreen "final" canvas is pre-drawn (ink background, paper-coloured cells, **radial vignette** `rgba(0,0,0,0)→0.62`, **scanlines** every 3 px at `alpha 0.07`).
- **Intro (1900 ms, starts when 30 % visible via `IntersectionObserver`):** `line = easeOutCubic(t) * 1.12`; cells with `at <= line` are drawn; the freshest cells (`line - at < 0.05`) are **accent**, the rest paper; a 1 px accent **scan line** (alpha 0.85) travels down at `y = (line/0.96) * H`. After completion the offscreen image is blitted (no more per-frame work).
- DPR capped at 2; `ResizeObserver` rebuilds cells; reduced motion skips straight to the final image.
- **Fallback (photo missing):** `FlowField` canvas: 220 particles (40 on < 768 px), noise-angle flow field (`scale 0.0042`), strokes `1.15 px`, 82 % accent (alpha `0.34 + 0.4*fade`) and 18 % paper, trails via `rgba(21,20,18,0.045)` overlay each frame, pointer repulsion radius 130 px strength 2.2 (fine pointer only), DPR ≤ 1.5 (1 on mobile), pauses off-screen, renders one static frame for reduced motion.

### 3.5 About: "The path so far" timeline (inside `AboutMe`; intensity: high)
Four credential entries alternate left/right on desktop, single column with a left line on mobile.
| Effect | Values |
| --- | --- |
| Title words | three masked words ("The", serif accent "path", "so far."): `yPercent 120, rotate 3 → 0, 0`, 1 s `power4.out`, `stagger 0.12`, trigger `top 82%` once |
| Centre path | SVG wavy centre line (`viewBox 64 × 1000`, `preserveAspectRatio none`, cubic curve with 4 swings), stroke `rgba(243,238,229,.28)` 1.5 px; `strokeDasharray = strokeDashoffset = length` → `0` in 2.2 s `power2.inOut`, trigger `top 75%` once |
| Row fade | `opacity 0 → 1`, 0.65 s `power3.out`, `delay = index * 0.07`, trigger `top 90%` once |
| Card slide | `x ±42 (side), y 18 → 0`, 0.8 s `power4.out`, trigger `top 87%` once (left rows from the left, right rows from the right) |
| Node | `scale 0 → 1`, 0.45 s `back.out(2.5)`, delay 0.18 |
| Connector | `scaleX 0 → 1`, 0.55 s `power3.out`, delay 0.1, origin toward the card side |
| Card design | rounded `2rem`, `border white/7%`, `surface-card/80`, deep shadow, mono type label in accent, large title, mono organisation, stat line; year label beside the node |
Reduced motion: rows visible, no draw.

### 3.6 Services (`Services`; intensity: medium)
- `bg-alt` band. Heading "How I *work*" (`AnimatedHeading`), intro `ScrollWordReveal` right-aligned on desktop (starts at column 6).
- **Pinned stacking cards (desktop ≥ 768 px and no reduced motion, via `gsap.matchMedia`):** for each of 3 cards: `ScrollTrigger.create({ trigger: card, start: 'top ' + (50 + index * 120) + 'px', endTrigger: lastCard, end: 'bottom bottom', pin: true, pinSpacing: false })`. Each card pins slightly lower than the previous one (120 px steps) and the next card slides up and over it, producing a **stacked-deck effect**. Cards have `zIndex = index + 1`.
- Card design: radius `2rem` / `2.5rem`, `surface-card`, 1 px `surface-border`, shadow `0 30px 80px -30px rgba(0,0,0,.7)`; large title, italic accent aside (desktop), description with `ScrollWordReveal` (`['start 0.95','end 0.7']`), three divided items with small accent `◆` markers.
- Mobile / reduced motion: plain vertical stack, no pin. Cleanup with `mm.revert()`.

### 3.7 Tech Stack (`TechStack`; intensity: medium)
- Heading "What I *reach* for", filter chips (All Categories, Frontend, Backend & Real-Time, Database & ORM, DevOps & Cloud, AI Testing & Tools) as mono pills; active chip filled, inactive `border white/10` with accent hover border (0.3 s). `aria-pressed` on chips.
- **Bento grid** of rounded category cards with different column spans; when a single category is selected cards fill the width. Each tech item: icon tile + name, `border white/5%`, hover `border accent/40` and `surface-float` background.
- **Scroll reveal (scrubbed, not once):** per category: title `y 30, opacity 0 → 0, 1` 0.8 s `power2.out`, `scrub 0.5`, `start top 90%`, `end top 70%`; items same with `stagger 0.05`, 0.6 s. Rebuilt (`useGSAP` dependency `[activeFilter, reduced]`) whenever the filter changes, followed by a `ScrollTrigger.refresh()` in `requestAnimationFrame`.
- **Icon hover (fine pointer):** image `y -3, scale 1.12`, 0.35 s `power2.out`, `overwrite auto`; CSS: grayscale `0.55 → 0` and opacity `.9 → 1` in 0.3 s. Icons use `alt=""` (decorative).
- Band closes with `rounded-b-4xl`.

### 3.8 Projects (`Projects`; intensity: high)
**Desktop (≥ 768 px): numbered list with floating image preview.** `bg` band. Heading "Things I've *shipped*" (serif word in `accent`), a hairline, then one row per project: mono number, huge title (`clamp(2rem, 4vw, 3.5rem)`, semibold, `-0.04em`), tech tags, "View Project →". Each row is a link to `/projects/[slug]` with `data-cursor="view"`.
| Effect | Values |
| --- | --- |
| Row entrance | rows already in view: `y 30, opacity 0 → 0, 1`, 0.6 s `power3.out`, `delay = index * 0.08`; others: `y 40`, 0.7 s `power3.out`, `top 92%` once |
| Number swap | the mono number slides up and out (`-translate-y-full`, fades) while a accent `→` slides in from below, 0.3 s `ease-out` |
| Title colour wipe | a duplicate title in `accent` is clipped `inset(0 100% 0 0)` and transitions to `inset(0 0% 0 0)` over 0.5 s `cubic-bezier(.76,0,.24,1)` (left-to-right wipe); returns on leave |
| Tags | `opacity 0, translate-y 2 → 1, 0` (0.3 s `ease-out`); always visible on touch |
| Underline | 2 px accent line `width 0 → 100%` 0.35 s `power2.out` (others collapse 0.3 s) |
| "View Project" arrow | arrow `translate-x 1.5` (0.2 s), text to `accent` (0.25 s) |
| Click feedback | row background flashes `rgba(255,77,46,.08)` 0.15 s and line fills 0.15 s; scroll position saved |
| Prefetch | `router.prefetch('/projects/[slug]')` when a row activates |

**Floating preview (the signature interaction):** one fixed `420px` (`460px` xl) card, `aspect 16:10`, radius `1rem`, deep shadow, `z 100`, `pointer-events: none`, centred on the pointer (`xPercent/yPercent -50`).
- **Follow with inertia:** each rAF frame `delayed += (mouse - delayed) * 0.055`.
- **Tilt:** target rotation `clamp(-9, 9, (mouse.x - delayed.x) * 0.15)` while hovering; `rotation += (target - rotation) * 0.08`.
- **Counter-parallax:** inner image container moves opposite to velocity, `x = clamp(-14, 14, -dx * 0.25)`, `y = clamp(-12, 12, -dy * 0.25)` using `gsap.quickTo` (0.35 s `power2.out`); image base `scale 1.12` so edges never show.
- **Reel:** all project images are stacked vertically inside one reel; hovering row *i* tweens `yPercent = -i * 100` in 0.55 s `power3.out` (a vertical slot-machine swap between images, no re-mounting).
- **Show / hide:** `dynamics {scale, opacity}` tween `0 → 1` in 0.45 s `power3.out` (show; first show snaps to the pointer) and `→ 0` in 0.35 s `power3.inOut` (hide), then `visibility: hidden`.
- **Performance:** the rAF loop runs only while visible/hovering or settling; `IntersectionObserver` (threshold 0.01) force-hides it when the section leaves the viewport; also hidden on window `mouseleave`/`blur`; re-evaluated on scroll (native and Lenis) by hit-testing rows against the last pointer position (so it follows correctly during smooth scroll).
- Disabled entirely on touch / non-hover devices and under reduced motion (rows just appear).

**Mobile (< 768 px): sticky stacking cards (`MobileSnapProjects`).** Heading `clamp(3rem, 14vw, 5rem)`; cards in a column. **Each card is `position: sticky` with `top = 84 + index * 12 px`**, radius `1.5rem` (`rounded-3xl`), `surface` background and a soft upward shadow (`0 -10px 30px rgba(0,0,0,.28)`), so while scrolling each next card slides up over the previous one and leaves a 12 px sliver of it visible, a stacked-deck effect. Touch start prefetches the project route; click stores the scroll position. Per card, one reveal timeline at `top 90%` once (only when `(max-width: 767px) and (prefers-reduced-motion: no-preference)`):
card `y 52, opacity 0 → 0, 1` 0.65 s `power3.out` at 0; image wrapper `clip-path inset(100% 0 0 0 round 14px) → inset(0% 0 0 0 round 14px)` 0.9 s `power4.inOut` at 0.1; image `scale 1.12 → 1` 1.1 s `power3.out` at 0.1; number `y 16` 0.45 at 0.42; tags `y 12` 0.4 `stagger 0.07` at 0.55; title `y 22` 0.55 at 0.62; description `y 14` 0.5 at 0.72; arrow button `y 14` 0.45 at 0.78 (all `power3.out`). Tags show the first three technologies as glass pills (`rgba(255,255,255,.08)` fill, `.15` border).

### 3.9 Curved section dividers and band overlaps (`CurvedSectionDivider`)
A full-width block whose background is the *next* section's colour, containing a `120%` wide, `-10%` offset element in the *previous* section's colour with `border-radius: 0 0 50% 50%` and height `150 px` (`64 px` for reduced motion). Scrubbed `scaleY 1 → 0` (origin top, `ease: none`) from `top bottom` to `bottom top`: the curved lip **flattens as you scroll through it**, so one band appears to roll into the next. Used twice: ink → cream before Projects, cream → ink before Contact. `aria-hidden`, `pointer-events: none`, `z 20`.

### 3.10 Marquee (`MarqueeStrip`; intensity: medium)
`bg` strip with top and bottom hairlines; 8 repeats of mono uppercase keywords separated by accent `◆` (`Full stack`, `React & Next.js`, `Fallbacks over error pages`, `Node & MongoDB`, `Real-time apps`).
- Driven by `gsap.ticker`, not CSS: `x -= (0.85 + velocity) * dt * pauseFactor` where `dt = deltaRatio(60)`; seamless wrap at half the track width (recomputed on resize).
- **Scroll-velocity coupling:** a global `ScrollTrigger` reads `getVelocity()`; if `|v| > 5`, `targetVelocity = sign * min(18, |v|^0.72 * 0.14)`; target decays `*= 0.93^dt`; `currentVelocity` eases `0.08`. Scrolling up reverses the strip direction and scrolling hard speeds it up.
- **Skew:** `skewX(clamp(-6, 6, velocity * 0.45)deg)` eased `0.1` (fine pointer only).
- **Hover pause:** `pointerenter` sets `pauseTarget 0`, `pointerleave` returns to 1, eased `0.12`.
- Pauses when off-screen (`IntersectionObserver`). Static (no motion) for reduced motion.

### 3.11 Contact (`Contact`; intensity: medium; heading "Let's *talk*")
`bg-alt` band (`z 25`). Form card (name, email, message) with rounded inputs (`surface` bg, `border white/8%`).
| Effect | Values |
| --- | --- |
| Card entrance | `y 28, opacity 0 → 0, 1`, 0.9 s `power3.out`, `top 90%` once |
| Email CTA entrance | `x 48, opacity 0 → 0, 1`, 0.8 s `power3.out`, `top 94%` once |
| Input focus | border to accent and `ring 1px accent/30`, 0.3 s |
| Validation | inline messages ("Please enter your name", "Please enter your email", "Please write a message", message ≥ 30 chars and 5 words); `role="alert"`; stale server error cleared on edit |
| Submit button | `AnimatedButton` primary: "SEND MESSAGE / SEND →", disabled state "SENDING... / ONE MOMENT" with `opacity 50%` |
| Email button | giant email (`clamp(0.9rem, 5vw, 3rem)`), underline `scale-x 0 → 1` from the centre over 0.5 s `ease-out` on hover, colour to accent; click copies to clipboard, fallback opens `mailto:` |
| Copy toast | fixed bottom-right accent pill "✓ Copied to clipboard", fades/translates 0.3 s, `z 9998` |
| Extras | "Click to copy" mono helper, "Open in your mail app" link |
| Auto-reset | an `IntersectionObserver` clears validation errors and the success/error banner when the section leaves the viewport; the banner also auto-hides after 5 s and the copy toast after 2 s |

### 3.12 Footer (`Footer`; intensity: low)
`bg-alt` footer, top hairline. Huge wordmark "{firstName} *{lastName}*" (serif accent, `clamp(1.5rem, 11.4vw, 11.5rem)`, `whitespace-nowrap`), then an optional native-script name (the zip uses Urdu Nastaliq; use mine, or omit) in accent with a hairline to its left. Three columns: Menu (AnimateLink roll-over, magnetic), Socials, **Local Time** (12-hour format in the owner's time zone, updated every 30 s **only while the footer is visible** via `IntersectionObserver`; "Checking the time..." before mount). **Back-to-top** button: magnetic `0.4`, arrow translates `-1px` up on hover (0.3 s), border/colour to accent; click scrolls to top (`lenis.scrollTo(0, {duration: 1.2})`).

### 3.13 Project case-study page (`ProjectDetails`; intensity: medium)
- Dark page (`surface-base`). "Back to Projects" link (arrow nudges `-x 1`).
- **Title:** SplitText `type: 'lines', mask: 'lines'`; lines `yPercent 115 → 0`, 1 s `power4.out`, `stagger 0.08`, `delay 0.15` (replayed when `slug` changes; reverted on cleanup). `aria-label` holds the real title.
- Description, `LIVE DEMO ↗` and `CODE / GITHUB ↗` `AnimatedButton`s (primary and dark).
- **Browser frame:** rounded `1.25rem` / `1.75rem`, three window dots (`#FF5F57`, `#FEBC2E`, third green), address bar showing the real live host, first screenshot in its true aspect (e.g. 1919×923; **never cropped or parallaxed**), soft accent glow behind it (`bg-accent/20 blur-3xl opacity-60`, kept inside the page to avoid sideways scroll).
- Gallery of the remaining screenshots, stat tiles (value + label), "key moves" list with numbers aligned to text, Previous / Next project links: arrow nudges `±1.5` (0.3 s) and the title colour goes from `light/60` to accent in 0.4 s; back-to-top button (below the email on phones, beside it on larger screens).
- **`loading.tsx` skeleton:** shimmer boxes where a diagonal gradient (`transparent → white/4% → accent/8% → transparent`) slides `translateX -100% → 100%` (`shimmerGlow`, 2.2 s ease-in-out infinite); a `subtlePulse` opacity `0.4 ↔ 0.8` loop (2 s infinite). Both are `animation: none` under reduced motion.
- **Per-project OG image** generated in `opengraph-image.tsx`.

### 3.14 Cross-cutting responsive and touch rules
| Viewport / input | Behaviour |
| --- | --- |
| < 768 px or coarse pointer | Lenis off (native scroll); no custom cursor; no magnetic; no hover preview; Services not pinned; Projects use stacked-card reveal; hero stamp hidden below `sm`; ticker and tags remain |
| 768 to 1279 px | Desktop behaviour with smaller type; menu rows `3.4rem` to `4.4rem` |
| ≥ 1280 px | Full effects |
| Always | No horizontal overflow at 360 px; tap targets ≥ 44 px (footer links get `h-11` on coarse pointers); text ≥ 14 px except mono labels |

### 3.15 Reduced motion (complete behaviour)
- Loader skipped, event fired immediately. Hero, headings, word reveals, timeline, cards, curtain, aurora drift, marquee, stamp, cursor, ReactiveSerif, Lenis smooth scrolling: all disabled; content shown at final state (`.hero-hide`, `.reveal-hide`, `.reveal-clip` forced visible).
- CSS fallback: all animation and transition durations `0.01ms`, iteration count 1, scroll behaviour auto, grain and arrow-pulse and stamp disabled.
- Curved dividers shrink to 64 px static.

### 3.16 Accessibility details tied to motion
Skip link (`.skip-link`, appears on focus), visible `:focus-visible` accent outline (2 px, offset 3 px), `aria-label` on split headings with `aria-hidden` spans, `aria-live` loader, menu dialog semantics with focus trap, `alt=""` on decorative icons, `aria-pressed` filters, all hover roll-overs duplicated on `group-focus-visible`.

---

## 3.17 Sequence of everything on first load (for QA)
`0.0 s` page paints `bg` cover → loader intro (name lines rise, counter fades in, sun dots scale) → counter climbs with real loading → `100` → exit: counter drops out, **name glides to hero position**, loader paper fades (~1.25 s) → `preloaderComplete` → navbar logo and links drop in → hero characters rise → tagline, ticker, buttons, stamp pop → `ReactiveSerif` wave runs across "{lastName}" → cursor ring appears on first mouse move. Total ≈ 3 to 5 s first visit, ≈ 1.5 s on repeat visits within 12 h (no loader).

## 3.18 Performance rules specific to this motion system
- Continuous loops (aurora CSS, ticker, marquee, reactive serif, hover preview, canvases) must stop when off-screen or idle.
- `will-change` only on elements that are actively transformed (curtain layers, aurora blobs, marquee track, preview card).
- Canvas DPR capped (portrait 2, flow field 1.5, mobile 1); particle counts reduced on mobile.
- No per-frame DOM reads on many nodes except ReactiveSerif (limited to the letters of one word) and the hover-preview hit test (limited to project rows).
- Lighthouse performance ≥ 90; no layout shift from late fonts (`ScrollTrigger.refresh()` after fonts and load).

## 3.20 Appendix: optional add-ons (NOT in the zip; ignore unless I ask)
- **A1 Scroll indicator:** a 1 × 56 px line with a 14 px bright segment sliding `y -100% → 300%`, 2.2 s `power3.inOut`, 0.6 s pause, accent on cream; fades out after 80 px scroll.
- **A2 Card spotlight and conic border:** `radial-gradient(420px circle at var(--mx) var(--my), rgba(255,77,46,.10), transparent 60%)` on cards, plus a 1 px conic-gradient border whose `--angle` animates 0 → 360° in 4 s on hover.
- **A3 Circular tape transition for a future "All Projects" page:** ~3.2 s master timeline; ring of repeating text on a circle path rotating 14 s linear, a counter-rotating second ring at 22 s, particle burst from the centre (80 to 140 dots), shockwave ring `scale .2 → 2.5`, then `clip-path: circle()` expansion over 1 s `power4.inOut` revealing the grid; reversed at `timeScale 1.4` for Back; reduced motion = 0.3 s cross-fade.
- **A4 Timeline particle:** a accent dot (10 px, soft halo) at the head of the drawn path via `getPointAtLength`; nodes pulse (`scale 1 → 1.8 → 1.35`, expanding ring `scale 1 → 4, opacity .6 → 0`, 1.4 s) when reached.
- **A5 Footer entrance:** content `y 30 → 0, opacity` 0.9 s `power3.out`, stagger 0.1; top border `scaleX 0 → 1` 1.4 s `power4.inOut`.
- **A6 Scroll progress line** (listed in the project change notes but absent from the source): 2 px accent line, `scaleX` mapped to total scroll with `scrub: 0.3`, `z 9991`.
- **A7 Navbar active-section dot:** shared `layoutId`-style dot under the active link, 0.5 s.

## 3.21 Audit checklist for M2 (the AI fills it with real observations)
- [ ] Loader: counter reflects real loading; name lands exactly on the hero name; skipped on repeat visit and for reduced motion
- [ ] Hero: intro order matches 3.2; name hover bounce; wave; ticker; stamp; spotlight; aurora parallax; hand-off to About
- [ ] Cursor: states for default, link, VIEW; correct after scrolling under a still pointer
- [ ] Navbar slides away; hamburger appears after the hero; menu open/close timings, focus trap, Esc
- [ ] Curtain: forward, back button, scroll restored exactly, no flash, no stuck scroll lock
- [ ] About: word reveal scrub, portrait scan line, timeline path and cards, replay behaviour
- [ ] Services pinned stack at 1280 px; plain stack at 390 px
- [ ] Tech filter re-triggers animation without layout jumps
- [ ] Projects: preview follows with inertia, tilt, reel swap, hides on scroll out; mobile clip reveal
- [ ] Marquee reacts to scroll speed and direction, pauses on hover and off-screen
- [ ] Contact validation, success, error, copy toast
- [ ] Project page title mask, browser frame, prev/next, loading skeleton
- [ ] Reduced-motion run with OS setting on: everything visible, nothing loops
- [ ] Console clean; CLS < 0.1; no animation running off-screen

---

# PART 4: RULES.md

# RULES.md
Read this at the start of every session. These rules override default behaviour.

## 1. Project
- Name: Animated Personal Portfolio (static content, no database)
- Goal: use the attached zip as the reference for dynamic animation, rebuild it in my old colour theme, fill it with my data from the old data folder, no database.
- Current milestone: M0
- Source of truth: `docs/PRD.md`, `docs/TECH.md`, `docs/UI_MOTION.md`. If they contradict each other or a file is missing, tell me before coding.

## 2. Accuracy
1. Do not invent APIs, functions, packages, config options or versions. If unsure something exists (for example a GSAP plugin or a Lenis option), check the official docs or the installed package source, or mark it UNVERIFIED.
2. Use the versions in `docs/TECH.md` / `package.json`. Do not use syntax from other versions (React 19, Next 15 App Router, Tailwind v4, GSAP 3.13).
3. Report real results only. After running something, show the actual output. Say "works" only if you ran it and saw it work; otherwise say "not tested yet".
4. If you find your own earlier mistake, say so plainly and fix it.

## 3. When to ask and when to decide
Ask me first when a choice:
- changes scope, the content shapes, the stack, or anything a visitor sees or feels (layout, colour, copy, animation timing),
- adds a dependency, costs money or needs a key,
- is hard to undo (deleting files, replacing an animation).

For everything else (small naming, helper functions), choose the simplest option, keep going, and add one line to `docs/DECISIONS.md`.

## 4. Scope
- **No database, no auth, no admin, no CMS, no object storage, no import/export. Do not add them.** Content lives in `src/lib/*.ts` and `/public`.
- Work milestone by milestone. Inside a milestone build all its features in one pass and name each feature ID (F1 to F18).
- If the uploaded codebase exists: **inspect first, preserve it**. Do not rewrite working animations; compare behaviour with `docs/UI_MOTION.md` and fix only real deviations or gaps. Take baseline screenshots at 1440, 768 and 390 px before changing anything.
- Do not add sections, routes, animations or libraries that are not in the docs. Optional add-ons (Part 3, section 3.20) only when I ask.
- Do not change unrelated files. Tell me before deleting or overwriting a file.

## 5. Real behaviour, no fakes
- Real loading drives the loader progress; no fake timers pretending to load (the minimum display time is allowed because the spec defines it).
- The contact form really sends email through the server route; no simulated success. In development without keys it writes to a local file and says so.
- No placeholder images in production: project screenshots are real files under `/public/Projects/<slug>/`.
- Validation (contact form) runs on the server as well as in the UI.
- Secrets only in env vars; keep `.env.example` current.

## 6. Animation rules (strict)
1. Use the tokens in `src/lib/motion.ts` and the values in `docs/UI_MOTION.md`. Do not invent new easings or durations without asking.
2. Every tween and ScrollTrigger lives in `useGSAP`, `gsap.context` or `gsap.matchMedia` and is reverted on unmount.
3. Animate `transform`, `opacity`, `clip-path` (and SVG stroke or CSS variables). Never animate layout properties.
4. Every effect has: a reduced-motion path, a touch/mobile path, and a keyboard-focus equivalent for hover effects.
5. Hover-only effects are gated with `hasFinePointer()`.
6. Continuous loops pause off-screen. No `will-change` left on idle elements.
7. After anything that changes layout (fonts loaded, filter change, content change) call `ScrollTrigger.refresh()`.
8. The loader, hero, navbar and `ReactiveSerif` communicate only through `window.__preloaderDone` and the `preloaderComplete` event. Keep that contract.
9. One smooth scroller only (Lenis). Native scroll on touch, narrow screens and reduced motion.
10. Never break scroll restoration or the curtain scroll lock described in section 2.4 of Part 3.

## 7. Working loop (keep it short)
1. Build the whole milestone in one pass.
2. While building, do only quick checks (the app starts, no console errors). Save the full test run for the end of the milestone.
3. At the end of the milestone, run the app, lint and the build once. Show the real output, and test the animations in a browser at 1440 px and 390 px, plus once with reduced motion on.
4. Report in three lines: what changed, what you verified, what is still untested.

## 8. Coding
- Follow the existing structure and style. Do not introduce new patterns without asking.
- Small, clearly named functions. Handle errors explicitly; no empty catch blocks (the project uses `safeSessionStorage` and guarded `localStorage`; keep that).
- API errors use the format in `docs/TECH.md`. Never log passwords, tokens, or message content.
- Comments only where the reason is not obvious.
- Do not disable a lint rule or weaken a check to make something pass.

## 9. Definition of done (per milestone)
- [ ] Meets its "Done when" in the PRD
- [ ] Animations match `docs/UI_MOTION.md` (values, order, triggers)
- [ ] Reduced-motion and mobile paths verified
- [ ] Build and lint pass, with real output shown
- [ ] No unrelated files changed and no unapproved packages added

## 10. When stuck
Say what you know, what you do not know and what you need. Offer 2 or 3 options with a recommendation. Do not silently pick a workaround that changes scope, behaviour or the stack.

## 11. Project-specific rules
- Colours only from **my old theme** (`docs/THEME.md`, approved by me). Never ship the zip's cream, ink or vermilion, and never invent colours. If a role has no colour, ask me. Fonts and radii follow Part 3 section 1.2 and 1.3.
- Content only from `old-data/`. Never copy or reuse content from the zip, never invent missing fields; list gaps in `docs/DATA_MIGRATION.md`.
- One serif-italic word per heading; sentence-case headings.
- Time shown in the footer uses the time zone in `site.ts`.
- Browser support: latest 2 versions of Chrome, Safari, Firefox, Edge; iOS Safari and Android Chrome checked for the hero, menu, projects and curtain.

## 12. Kick-off prompt (paste this to start)
> Read `RULES.md`, `docs/PRD.md`, `docs/TECH.md` and `docs/UI_MOTION.md` completely. Do not write code yet. (1) Inspect `reference/` (the zip), `old-data/` (my data) and my old project's theme files, extract the old theme into `docs/THEME.md` for my approval, and list: which animations exist in the reference, how each old data file maps to the new types, and what data is missing. (2) List anything unclear or contradictory. (3) Confirm versions from `package.json`. Then wait for my "go" before M0.

## 13. Milestone prompts
- **M0:** "Go. Build Milestone M0 as defined in PRD section 8. Stop at the end and report in three lines."
- **M1:** "Build Milestone M1: all features F3 to F15 in one pass, following Part 3 exactly. Name feature IDs in the summary."
- **M2:** "Build Milestone M2: reduced-motion, keyboard, mobile and performance passes; fill the audit checklist in Part 3 section 3.21 with real observations; fix deviations."
