# Emaar Hills by Quadrant (Next.js)

Next.js 16 (App Router) + React 19 + TypeScript.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- Pages: `app/**/page.tsx`. Shared content, sources and data: `lib/content.ts`.
- Lead forms post to `app/api/register/route.ts`. Set `LEAD_WEBHOOK_URL` in `.env.local` to forward leads (CRM / Zapier / Make); without it leads are logged to the server console.
- Before launch, replace placeholders: phone / WhatsApp (`WA` in `lib/content.ts`, footer), RERA ORN, Trakheesi permit, Madmoun QR (`components/Footer.tsx`).
- Images are in `public/assets` (AI renderings, labelled illustrative in the footer).
- On Windows machines that block Next's native SWC binary, the scripts use `--webpack` and a WebAssembly fallback (`scripts/wasm-fallback.mjs`).
