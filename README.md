# Santhosh K — Portfolio

A dark, responsive freelance web-design portfolio built with Next.js. The work and project-tracker examples are explicitly labeled as concepts, not client projects or measured results.

## Features

- Responsive pages for services, work concepts, pricing, process, about, and contact
- English/Tamil interface toggle with saved language preference
- Interactive price estimator with contact-form prefill
- Two MDX articles under `/blog`
- FAQ, scroll progress, clipboard actions, dark-only styling, and page transitions
- Contact form with validation and spam honeypot

## Stack

- Next.js App Router, React, TypeScript
- Tailwind CSS and shadcn/ui
- Framer Motion
- React Hook Form and Zod
- MDX

## Run locally

Use Node.js 24. Install dependencies and start the development server:

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint
npm run build    # production build
npm run start    # production server
```

## Contact form delivery

When configured, the form sends email through Resend. Add these values to `.env.local` for local development and to the deployment environment for production:

```env
RESEND_API_KEY=
CONTACT_EMAIL=
CONTACT_FROM_EMAIL=
```

`CONTACT_FROM_EMAIL` must be a sender address verified with Resend. Until all three values are configured, submissions return an explicit unavailable response and the form offers a prefilled email draft instead. Do not commit credentials.

Update the portfolio details, social links, and contact email in `src/data/site.ts`. Set a real WhatsApp number there only if you want WhatsApp actions displayed.
