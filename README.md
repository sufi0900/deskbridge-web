# DeskBridge Website (`deskbridge-web`)

Official Next.js product website, download hub, setup documentation, and live changelog for **DeskBridge** (`https://github.com/sufi0900/deskbridge`).

## Features

- **Auto-Synced Releases:** Download buttons, installer file sizes, SHA256 links, and `/changelog` automatically fetch the latest GitHub Releases from `sufi0900/deskbridge` — no website redeploy needed when you publish a new `v*.*.*` release.
- **Interactive Product Showcase:** Real DeskBridge mobile screenshots paired with the desktop phone-to-ChatGPT attachment flow.
- **Static Export Ready:** Built with `output: "export"` for instant free hosting on **Vercel**, **Cloudflare Pages**, **Netlify**, or **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run typecheck
npm run build
```

Outputs static files to `out/`.

## Deploy (Vercel or Cloudflare Pages)

1. Push this repository to GitHub (e.g. `https://github.com/sufi0900/deskbridge-web`).
2. Import the repository in **Vercel** (`https://vercel.com/new`) or **Cloudflare Pages** (build command: `npm run build`, output directory: `out`).
3. Every future push to `main` automatically deploys your updated website.
