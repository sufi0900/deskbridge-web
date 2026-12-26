import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const ROUTES = [
  { path: "", priority: 1.0, freq: "weekly" as const },
  { path: "/download", priority: 0.95, freq: "weekly" as const },
  { path: "/features", priority: 0.9, freq: "monthly" as const },
  { path: "/chrome-extension", priority: 0.9, freq: "monthly" as const },
  { path: "/use-cases/phone-to-pc-remote", priority: 0.85, freq: "monthly" as const },
  { path: "/compare", priority: 0.85, freq: "monthly" as const },
  { path: "/security", priority: 0.85, freq: "monthly" as const },
  { path: "/docs", priority: 0.85, freq: "weekly" as const },
  { path: "/troubleshooting", priority: 0.85, freq: "weekly" as const },
  { path: "/changelog", priority: 0.8, freq: "weekly" as const },
  { path: "/about", priority: 0.7, freq: "monthly" as const },
  { path: "/privacy", priority: 0.6, freq: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
