# Restaurant Landing Page

A simple, modern, premium, **mobile-first** restaurant landing page built with
**Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide React**
icons and **next/image**. It is intentionally minimal: one landing page plus two
legal pages — no menu, cart, payments, booking, login, database or backend.

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Lucide React icons
- Next.js Image optimization
- Environment variables (`.env`)

## Pages

| Route                   | Purpose                                            |
| ----------------------- | -------------------------------------------------- |
| `/`                     | Landing page: header, hero, welcome popup, footer  |
| `/privacy-policy`       | Legal placeholder (requires review before publish) |
| `/terms-and-conditions` | Legal placeholder (requires review before publish) |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Create your local env file from the template
cp .env.example .env     # Windows: copy .env.example .env

# 3. Start the dev server
npm run dev              # http://localhost:3000
```

## Production

```bash
npm run build           # type-check, lint and build
npm start               # serve the production build
```

## Environment configuration

All environment-driven values live in `.env` (local) and `.env.example`
(template, committed). They are read and validated centrally in
[`lib/env.ts`](lib/env.ts).

| Variable                       | Description                                                        |
| ------------------------------ | ----------------------------------------------------------------- |
| `NEXT_PUBLIC_RESTAURANT_NAME`  | Restaurant name (header, hero, footer, `<title>`).                |
| `NEXT_PUBLIC_SITE_URL`         | Canonical site URL, used for SEO/OpenGraph metadata.              |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`  | WhatsApp number, **international format, digits only** (no `+`).   |
| `NEXT_PUBLIC_WHATSAPP_MESSAGE` | Prefilled WhatsApp message.                                       |
| `NEXT_PUBLIC_POPUP_ENABLED`    | `true` shows the welcome popup; anything else disables it.        |

Notes:

- Only `NEXT_PUBLIC_*` variables are used — **never store secrets here**, as
  these values are exposed to the browser.
- If `NEXT_PUBLIC_WHATSAPP_NUMBER` is missing or invalid, every WhatsApp button
  is safely rendered as a disabled control instead of a broken link.
- **`NEXT_PUBLIC_*` variables are inlined at build time.** Changing them in
  production requires **rebuilding and redeploying** the app.

## Welcome popup behaviour

- Controlled by `NEXT_PUBLIC_POPUP_ENABLED`.
- Visibility uses **React state only** — no cookies, `localStorage` or
  `sessionStorage`.
- Closing it hides it for the current page instance only; a **refresh or a new
  tab shows it again** (when enabled).
- Shown only on the landing page, never on the legal pages.
- Content is configurable in [`config/restaurant.ts`](config/restaurant.ts).

## Content & branding

Design/content config lives in [`config/restaurant.ts`](config/restaurant.ts):
tagline, hero copy, popup copy, images and **brand colors** (applied site-wide
via CSS variables). Add a logo to `public/logo/` and set `logo` there to replace
the icon mark.

## Images

Hero and ambiance photos are stored locally in `public/images/`, sourced from
[Unsplash](https://unsplash.com/license) (free for commercial use). Replace them
with the restaurant's own photography when available.

## Deployment (Netlify)

This project is configured for **Netlify** via [`netlify.toml`](netlify.toml),
which uses the official `@netlify/plugin-nextjs` runtime (Netlify installs it
automatically).

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket) and in
   Netlify choose **Add new site → Import an existing project**. Netlify detects
   Next.js automatically — no manual build settings needed.
2. **Environment variables.** `.env` is not committed, so the public values are
   provided in `netlify.toml` under `[build.environment]` so the first deploy
   works. Edit them there, or override in **Site settings → Environment
   variables**. At minimum, update:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` — the real number (digits only, no `+`).
   - `NEXT_PUBLIC_SITE_URL` — your Netlify/custom domain.
3. Deploy. To deploy from the CLI instead:
   ```bash
   npm i -g netlify-cli
   netlify deploy --build --prod
   ```

> After changing any `NEXT_PUBLIC_*` value, trigger a **new deploy (rebuild)** —
> these values are inlined at build time.

### Self-hosting (Node) alternative

```bash
npm ci
npm run build
npm start
```

## Project structure

```text
restaurant-landing/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── privacy-policy/page.tsx
│   └── terms-and-conditions/page.tsx
├── components/
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── WelcomePopup.tsx
│   ├── WhatsAppButton.tsx
│   ├── Footer.tsx
│   └── LegalPage.tsx
├── config/
│   └── restaurant.ts
├── lib/
│   ├── env.ts
│   └── whatsapp.ts
├── public/
│   ├── images/
│   └── logo/
├── .env            (local, git-ignored)
├── .env.example
├── next.config.ts
└── ...
```
"# The-Urban-Platter" 
