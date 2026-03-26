# PLAN.md — Portfolio Redesign V2

## Design Direction: Dark Tech Premium

### Font Choices
- **Headlines:** `Satoshi` (via CDN from api.fontshare.com) — geometric, tech-forward, bold weights for impact
- **Body text:** `Satoshi` regular weight for clean readability
- **Technical/tags/code:** `JetBrains Mono` (Google Fonts) — monospaced, dev credibility

**Why Satoshi:** It's distinctive without being gimmicky, reads as premium tech, and avoids the generic SaaS look (Inter, Roboto). Strong weight range from light to black. Free from Fontshare.

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `bg-deep` | `#07070E` | Primary background |
| `bg-surface` | `#0C0C1A` | Card/elevated surfaces |
| `bg-surface-light` | `#12122A` | Hover states, secondary surfaces |
| `emerald` | `#10b981` | Primary accent (growth, results, CTAs) |
| `electric` | `#3b82f6` | Secondary accent (tech, AI, links) |
| `text-primary` | `#F0F0F0` | Main text |
| `text-muted` | `#6B7280` | Secondary text |
| `text-dim` | `#3B3B4F` | Subtle labels |
| `glow-emerald` | `rgba(16,185,129,0.15)` | Subtle background glows |
| `glow-blue` | `rgba(59,130,246,0.10)` | Subtle background glows |

### Background Atmosphere
- SVG noise texture at very low opacity for grain
- Radial gradient glows (emerald, blue) positioned behind key sections
- Simplified workflow node diagram SVGs as background decoration (subtle, not distracting)
- Thin glowing connection lines between section transitions

---

## Step-by-Step Implementation Plan

### Phase 1: Foundation (config + global styles)
1. **Install GSAP** — `npm install gsap @gsap/react`
2. **Update `tailwind.config.ts`** — New color tokens, font families, custom font sizes with extreme hierarchy (display: 5-7rem, body: 1rem)
3. **Rewrite `globals.css`** — Google Fonts import (JetBrains Mono), Fontshare import (Satoshi), selection colors, scrollbar, noise texture, glow utilities, `prefers-reduced-motion` query
4. **Update `layout.tsx`** — New metadata, font classes

### Phase 2: Components (one by one)
5. **`Navbar.tsx`** — Transparent with blur on scroll. Logo: "TS" in monospace. Minimal links. CTA: "Get a free audit"
6. **`Hero.tsx`** — GSAP kinetic typography. Large Satoshi Black headline split into animated words. Subtitle with typewriter or reveal effect. Two CTAs: emerald primary + ghost secondary. Background: node diagram SVG + gradient glows. Stats strip at bottom.
7. **`Services.tsx`** — 4 services in a 2x2 grid with subtle 3D tilt on hover (GSAP). Each card: icon, title, conversational description, price tag. Hover: border glow + slight scale. Background node connections between cards.
8. **`CaseStudies.tsx`** — 5 case studies. Tab selector at top. Active case: full-width layout with Problem/Solution/Stack/Results structure. Large metric numbers with count-up animation (GSAP). Testimonial quote. 3D tilt on metric cards.
9. **`ChatbotDemo.tsx`** — Keep all existing functionality. Restyle to match dark premium theme. Dark chat window, emerald accents for bot, blue for user. Floating particle background.
10. **`About.tsx`** — Story-driven layout. Large pull quote. Narrative paragraphs. Tools as monospace tags. Timeline dots for career milestones. GSAP scroll-triggered paragraph reveals.
11. **`Contact.tsx`** — Full-width dark section. Large headline. Email + LinkedIn cards. Emerald CTA button. Availability indicator.
12. **`Footer.tsx`** — Minimal. Copyright. Back to top.

### Phase 3: Polish
13. **Micro-interactions** — Custom cursor dot that scales on hover over interactive elements. Smooth scroll with GSAP ScrollSmoother (if performance allows, otherwise CSS smooth).
14. **Accessibility** — `prefers-reduced-motion: reduce` disables all GSAP animations and falls back to instant states. ARIA labels on interactive elements. Color contrast meets WCAG AA.
15. **Performance** — GSAP tree-shaken imports. Lazy load below-fold sections. No unnecessary re-renders.

### Phase 4: Build & Deploy
16. Wait for Tomas's approval
17. `npx next build`
18. `vercel --prod --yes`

---

## Copy Tone Rules
- First person, conversational, direct
- No: "adentrate", "desbloquea", "revoluciona", "eleva", "en resumen"
- No: opening "!" or "?" (Spanish punctuation marks)
- No hyphens in lists (use bullets, arrows, or UI elements instead)
- Position as $100+/hr expert: confident, specific, results-focused
- CTAs: "Let's automate your business", "Get a free automation audit", "See my workflows"

---

## Files to Modify
| File | Action |
|------|--------|
| `package.json` | Add gsap, @gsap/react |
| `tailwind.config.ts` | Complete rewrite |
| `src/app/globals.css` | Complete rewrite |
| `src/app/layout.tsx` | Update |
| `src/app/page.tsx` | Update structure |
| `src/components/Navbar.tsx` | Complete rewrite |
| `src/components/Hero.tsx` | Complete rewrite |
| `src/components/Services.tsx` | Complete rewrite |
| `src/components/CaseStudies.tsx` | Complete rewrite |
| `src/components/ChatbotDemo.tsx` | Restyle (keep logic) |
| `src/components/About.tsx` | Complete rewrite |
| `src/components/Contact.tsx` | Complete rewrite |
| `src/components/Footer.tsx` | Rewrite |
| `src/data/caseStudies.ts` | Keep (already has correct data) |

---

**Waiting for Tomas's approval before writing any code.**
