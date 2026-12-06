# Student Freelance Portfolio — Iron Man Theme

A clean, dark-mode-first portfolio for students and new freelancers who want to showcase **website templates** — images with short descriptions, no fake experience or inflated claims.

**Theme:** Iron Man (dark tech workshop, red + gold accents) using colors from *Premium-Website-Colour-Combos-Leroy.pdf*.

## Color palette (from the PDF)
| Role | Color | Source |
|------|-------|--------|
| Background (60%) | `#0B0B0F` Midnight | Combo 01 |
| Text (30%) | `#F5F1E8` Ivory | Combo 01 |
| Primary Accent — Iron Man Red | `#5A1E2B` Burgundy | Combo 09 |
| Secondary Accent — Iron Man Gold | `#C9A24A` Antique Gold | Combo 01 |
| Cards/Borders (5%) | `#2A2A33` Graphite | Combo 01 |

Follows the PDF's 60-30-10 rule: one colour fills most of the page, one carries the text, and one small accent tells people where to click.

## What this is
- **Hero** — your name, title, short description, and CTAs
- **About** — honest student bio ("I'm learning, I'm available for small projects")
- **Templates** — website template cards: image + short text + "Use this template" button
- **Contact** — form with validation, honeypot spam protection, email/social links

## What's intentionally left out
- No Skills / Tech Stack section (you said to avoid it)
- No Experience / Timeline (no work history yet)
- No Testimonials (no clients yet)
- No Services (no professional track record to sell)
- No fake metrics, demo URLs, or client names

## Tech stack
- Next.js 16 (App Router), TypeScript
- Tailwind CSS v4 + shadcn/ui
- Framer Motion (respects `prefers-reduced-motion`)
- React Hook Form + Zod
- Lucide React icons

## Customize
Edit `src/data/site.ts` with your real name, email, and social links.

Replace `public/avatar.svg` with your photo.

Add real template screenshots to `public/templates/` (name them `personal-portfolio.svg`, `landing-page.svg`, `blog-layout.svg`, `local-business.svg`).

Wire up email in `src/app/api/contact/route.ts` (Resend example included).

## Scripts
Use Node.js 24. With nvm, run `nvm install` and `nvm use` from the repository root before running npm scripts or the Netlify CLI. The CLI uses the Node executable on your `PATH`, not the version in `netlify.toml`, to start up.

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # production server
npm run lint     # ESLint
```

## Deploy
Push to GitHub, import in Vercel, add a custom domain.
