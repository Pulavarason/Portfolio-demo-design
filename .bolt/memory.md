# Project memory

## Product intent & audience

- Cinematic personal portfolio website for creative professionals (artists, actors, photographers); current build uses a placeholder artist persona ("Amara Voss").
- Sections: hero, about, portfolio, masonry gallery with lightbox, showreel/video, experience timeline, collaboration CTA ("Let's create something unforgettable"), contact, footer.
- Audience: potential clients, collaborators, agencies — site must feel like a world-class studio-built portfolio.

## Brand personality & voice

- Premium, cinematic, editorial — luxury international-studio feel, not generic template.
- Elegant, confident copy; no fabricated achievements, numbers, or client info — placeholders are clearly labelled.

## Visual design & UX direction

- Luxury editorial palette: charcoal black, warm ivory, champagne bronze; film-grain texture; polished dark and light themes with animated toggle.
- Oversized serif typography, masked text-line reveals, scrolling editorial marquee.
- Asymmetric/staggered layouts; never uniform grids; varied image aspect ratios; `object-fit` used so photos are never distorted.
- Gallery: masonry, hover reveals, full-screen lightbox with keyboard arrows, swipe, and slide counter.
- Animation system: preloader with name reveal, scroll-triggered entrances, magnetic buttons, parallax, clip-path/scale image reveals, custom cursor on desktop; must respect `prefers-reduced-motion`, avoid simultaneous animations and scroll hijacking, mobile-optimized motion.

## Decisions, constraints & rationale

- Next.js 13 + shadcn/ui project; uses global instructions from `.bolt/prompt` (JSX, Tailwind, shadcn/ui, lucide-react only; "use client" directives; no extra UI/icon packages).
- Next.js 13 does not support separate `viewport` export — theme color moved into `metadata`.
- Installed framer-motion version lacks `yPercent`; use percentage `y` transforms instead.
- Contact form persists real messages to a Supabase table (`contact-messages`); no fake submission logic. Authentication requirements and references to secure storage apply; never include credentials, tokens, or keys in code or memory.
- All client-specific content (name, photos, credits, timeline, links) centralized in a single content file for easy replacement with real data.
- Production build verified passing; deliverable packaged as `portfolio-site.zip` (non-dependency files only).
- Lenis-style smooth inertial scrolling applied; Next.js Image optimization used for photos.

## Open questions & assumptions

- Real client identity, photography, credits, timeline, and contact links not yet supplied — current content is replaceable placeholder.
- Final WhatsApp number, email, and social profiles pending from client.
- Video asset for showreel is placeholder; actual showreel URL needed.
- Whether light/dark theme should default to one mode long-term is undecided.