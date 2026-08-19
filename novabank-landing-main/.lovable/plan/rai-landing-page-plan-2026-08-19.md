# RAI Landing Page Plan

## Goal
Replace the placeholder `src/routes/index.tsx` with a single, responsive, scrollable landing page for a Banking Management System called **RAI**. The page will remain the public entry route (`/`) and will be visually distinct from any future authenticated dashboard pages.

## Design Direction
- Clean, trustworthy fintech aesthetic
- Primary navy: `#1F3A5F`, accent blue: `#2E75B6`, on white
- Generous whitespace, rounded-xl cards, soft shadows
- Semantic Tailwind tokens added to `src/styles.css` so colors stay themeable
- No hardcoded hex utility classes in components
- Smooth-scroll section navigation via element IDs
- Responsive: stacked sections on mobile, hamburger menu on mobile nav

## Sections to Build (top to bottom)

1. **Sticky Navbar**
   - Logo/name (RAI) on the left
   - Nav links: Features, How it Works, Security, FAQ
   - Right side: Login (outline) and Get Started (primary filled) buttons
   - Collapses to hamburger on mobile using a Radix-based Sheet

2. **Hero Section**
   - Headline: "Banking that just works."
   - Subheadline about managing accounts, transfers, and loans in one place
   - Two CTAs: "Create Account" (primary) and "View Demo" (outline)
   - Right side: styled dashboard-card mockup showing balance + recent transaction

3. **Trust Bar**
   - 4 short items with icons: Bank-grade security, Instant transfers, 24/7 access, Zero hidden fees

4. **Features Section**
   - 3-column grid of cards
   - Instant Transfers, Loan Management, Full Transaction History, Admin Oversight

5. **How It Works**
   - 3-step horizontal process: Create account → Fund it → Transfer, save, or apply
   - Numbered circles connected by a line, captions below

6. **Security Section**
   - Dark navy block for visual contrast
   - Icon + 3 bullet points: hashed credentials, role-based access, encrypted data

7. **Call-to-Action Banner**
   - Full-width accent-blue band
   - "Ready to take control of your banking?" + Get Started button

8. **Footer**
   - Logo/name + short tagline
   - 3 columns: Product, Company, Legal
   - Copyright line

## New Files

- `src/components/landing/navbar.tsx` — sticky nav + mobile menu
- `src/components/landing/hero.tsx` — headline, CTAs, dashboard mockup
- `src/components/landing/trust-bar.tsx` — icon badges row
- `src/components/landing/features.tsx` — feature grid
- `src/components/landing/how-it-works.tsx` — stepper
- `src/components/landing/security.tsx` — dark contrast section
- `src/components/landing/cta-banner.tsx` — full-width banner
- `src/components/landing/footer.tsx` — footer
- `src/components/landing/ui/` — small reusable section wrappers (optional SectionContainer)

## Modified Files

- `src/routes/index.tsx` — compose all landing sections, define `head()` metadata
- `src/styles.css` — add semantic tokens for navy/brand colors and accent blue
- `src/routes/__root.tsx` — remove generic "Lovable App" default meta so it doesn't override the landing page's unique title

## Routing & Links
- All CTAs and nav links use smooth scroll to section IDs (e.g., `#features`, `#how-it-works`)
- "Get Started" / "Create Account" will link to `/signup` (placeholder route)
- "Login" links to `/login` (placeholder route)
- These placeholder routes will be created as minimal pages so the links remain functional

## SEO / Metadata

- `src/routes/index.tsx` `head()` returns:
  - `title`: RAI — Modern Banking Management System
  - `description`: Manage accounts, transfers, loans, and admin oversight in one secure place.
  - `og:title`, `og:description`, `og:type`, `twitter:card`

## Technical Notes

- Tailwind v4: register new colors in `@theme inline` pointing to CSS variables, defined in both `:root` and `.dark`.
- Use `lucide-react` icons exclusively.
- Keep mobile-first responsive layout: stacked vertically on small screens, horizontal on md/lg.
- Avoid custom color classes; use semantic tokens like `bg-navy`, `text-accent-blue`, `bg-accent-blue`.
- No backend logic or auth for this landing page; all auth pages are placeholders.

## Out of Scope

- No actual dashboard, no real banking transactions, no database changes
- No authentication implementation (only placeholder routes)
- No multi-page marketing site (only the single `/` landing page plus signup/login placeholders)
