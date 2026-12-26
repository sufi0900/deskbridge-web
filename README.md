# DeskBridge Website (`deskbridge-web`)

Official Next.js product website, download hub, SEO landing pages, documentation, brand kit, and live changelog for **DeskBridge** (`https://github.com/sufi0900/deskbridge`).

## Pages Included (11 Routes + SEO)

- `/` — Flagship landing page with interactive Phone-to-ChatGPT attachment simulator + real mobile screenshot preview
- `/download` — Live GitHub Release download hub (`DeskBridge-Setup-X.Y.Z.exe`, file size, SHA-256 checksums, SmartScreen guide)
- `/features` — Deep dive into all 6 DeskBridge modules
- `/chrome-extension` — Phone-to-PC Chrome attachments & voice controls landing page
- `/use-cases/phone-to-pc-remote` — Android-to-Windows wireless touchpad & remote control landing page
- `/compare` — Honest comparison vs. Microsoft Phone Link, Unified Remote, KDE Connect & RustDesk
- `/security` — Local-first security & zero-cloud architecture
- `/docs` — Interactive Setup & User Guide with copyable commands
- `/changelog` — Live GitHub Releases + Public Roadmap
- `/about` — Story, community links, and downloadable Brand Kit (SVG logos, 512px icon, color palette)
- `/privacy` — Zero-Telemetry Privacy Policy (Chrome Web Store ready)
- `/sitemap.xml` & `/robots.txt` — Auto-generated technical SEO metadata + JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, `HowTo`)

## Brand Configuration

Update your custom domain and official social handles in a single file: `src/lib/site.ts` (or set `NEXT_PUBLIC_SITE_URL` in Vercel / Cloudflare Pages).

## Local Development & Build

```bash
npm install
npm run dev       # http://localhost:3000
npm run typecheck
npm run build     # static export to out/
```

## Deploy for Free

### Vercel (Recommended — 1-Click)
1. Go to https://vercel.com/new and import `sufi0900/deskbridge-web`.
2. Leave defaults (or set `NEXT_PUBLIC_SITE_URL` once you add a custom domain) and click **Deploy**.

### Cloudflare Pages
1. Connect `sufi0900/deskbridge-web`.
2. Build command: `npm run build` • Output directory: `out`.
