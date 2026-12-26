# DeskBridge Website — Agent & Maintainer Guide

- **Repository:** `https://github.com/sufi0900/deskbridge-web`
- **Companion App Repo:** `https://github.com/sufi0900/deskbridge`
- **Stack:** Next.js 15.5.14 (App Router, `output: "export"`), Tailwind CSS v4, TypeScript, `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono`), `lucide-react`.
- **Visual System:** Obsidian `#090B0E`, Graphite `#11141B`, Border `#222938`, Signal Lime `#B5F26B`, Signal Cyan `#38BDF8`, Amber `#F59E0B`.
- **Single Source of Truth:** Edit `src/lib/site.ts` to update `SITE_URL`, social handles (`x`, `youtube`, `reddit`, `instagram`), or brand constants.
- **Release Auto-Sync:** `src/lib/release.ts` fetches live release binaries and changelog entries directly from GitHub Releases (`sufi0900/deskbridge`), with static fallbacks in `FALLBACK_RELEASE` / `FALLBACK_HISTORY`.
- **Verification before push:** Always run `npm run typecheck` and `npm run build`.
