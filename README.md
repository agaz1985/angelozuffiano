# angelozuffiano.com

Personal site of [Angelo Zuffianò](https://angelozuffiano.com).

Built with [Astro](https://astro.build) on the [Monograph](https://github.com/xocothemes/monograph) theme (text-first blog theme by Andrei Alba, MIT licensed).

## Development

```sh
npm install
npm run dev
```

Build and preview production output:

```sh
npm run build
npm run preview
```

## Content

Posts live in `src/content/posts/<slug>/index.md` (Markdown, with KaTeX math enabled). Post images go in `images/` beside the post; videos and other public assets go in `public/`.

Site settings, navigation, and socials live in `src/config/site.ts`; categories in `src/config/categories.ts`. The home page "Projects" section is driven by the `projects` array in the same file — preview screenshots go in `public/projects/`.

## Contact form

The form at `/contact/` posts to the Vercel function in `api/contact.mjs`, which sends mail through [Resend](https://resend.com). Configure these environment variables in the Vercel project (Production):

- `RESEND_API_KEY` (required) — Resend API key with a verified sender domain.
- `CONTACT_TO_EMAIL` (required) — private recipient address for form submissions (not published on the site).
- `CONTACT_FROM_EMAIL` (optional) — sender, defaults to `Angelo Zuffianò <job@angelozuffiano.com>`.

Without the required variables, the endpoint returns a 503 and the form shows an error instead of silently dropping the message.
