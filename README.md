# Grupo Punto Castillo

Company website for a telecom infrastructure contractor. In Spanish.

[punto-castillo.com](https://punto-castillo.com)

## What it includes

- Services with photo galleries. Rows are calculated so every photo keeps its proportion (`src/lib/justify.ts`).
- Map of Mexico with the company locations.
- Contact form that sends email through Resend.
- "Solicitar Asesoría" form that saves the request in a shared database, read by [CRM-AMP](https://github.com/Bebu24/crm-amp).
- Reduced motion support and a privacy notice.

Both forms are validated on the server and have a hidden field against bots.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `out`. The forms run as Cloudflare Pages Functions in `functions/api` and need:

| Setting | Purpose |
| --- | --- |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | Contact form |
| `CRM_DB` (D1 binding) | Request form |

Texts and services are in `src/content`.

## Stack

Next.js, React, TypeScript, Tailwind CSS, Lenis, Cloudflare Pages, D1, Resend.
