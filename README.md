# Gold Line Barbershop Website

Marketing website for Gold Line Barbershop built with Next.js, TypeScript, and Tailwind CSS.

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Radix UI primitives (via `components/ui`)

## Getting Started

1. Install dependencies:

```bash
pnpm install
```

2. Start the dev server:

```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `pnpm dev` - run local development server
- `pnpm build` - create production build
- `pnpm start` - run production server
- `pnpm lint` - run ESLint

## Project Structure

- `app/` - route files and page layout
- `components/` - site sections and UI components
- `public/` - static assets and images
- `styles/` - global and shared styles
- `lib/` - helper utilities

## Main Pages

- `/` - homepage with hero, services, gallery, trust, and CTA
- `/contact` - contact details, form, and embedded map
- `/booking` - booking page with embedded Calendly flow

## Notes

- Site metadata and local business schema are defined in `app/layout.tsx`.
- Analytics is mounted through `components/analytics-wrapper.tsx`.
